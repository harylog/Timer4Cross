import { nextRegistrationAttempt } from "./rateLimit";

interface Env {
  DB: D1Database;
}

interface UserRow {
  id: string;
  username: string;
  username_normalized: string;
  pin_hash: string;
  pin_salt: string;
}

interface AccountRow {
  id: string;
  username: string;
}

const SESSION_COOKIE = "timer4cross_session";
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_MAX_FAILURES = 5;
const PIN_ITERATIONS = 100_000;
const DUMMY_SALT = "7f2c9a8d1b3e5f60718293a4b5c6d7e8";

function jsonResponse(body: unknown, status = 200, headers?: HeadersInit): Response {
  const responseHeaders = new Headers(headers);
  responseHeaders.set("Content-Type", "application/json; charset=utf-8");
  responseHeaders.set("Cache-Control", "no-store");
  return new Response(JSON.stringify(body), { status, headers: responseHeaders });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function readJson(request: Request): Promise<unknown> {
  const contentLength = Number(request.headers.get("Content-Length") ?? "0");
  if (contentLength > 100_000) throw new RequestError("Treść żądania jest zbyt duża.", 413);
  const text = await request.text();
  if (text.length > 100_000) throw new RequestError("Treść żądania jest zbyt duża.", 413);
  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new RequestError("Nieprawidłowy format danych.", 400);
  }
}

class RequestError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
    this.name = "RequestError";
  }
}

class RegistrationStepError extends Error {
  constructor(
    readonly step: string,
    readonly originalError: unknown,
  ) {
    super(`Registration failed during ${step}`);
    this.name = "RegistrationStepError";
  }
}

function getErrorName(error: unknown): string {
  if (isRecord(error) && typeof error.name === "string") return error.name;
  return error instanceof Error ? error.name : "ThrownValue";
}

function getErrorMessage(error: unknown): string {
  if (isRecord(error) && typeof error.message === "string") return error.message;
  if (typeof error === "string") return error;
  return error instanceof Error ? error.message : String(error);
}

function registrationFailureReason(error: unknown): string {
  const message = getErrorMessage(error);
  const patterns: Array<[RegExp, string]> = [
    [/no such table:\s*([A-Za-z0-9_]+)/i, "missing-table"],
    [/no such column:\s*([A-Za-z0-9_]+)/i, "missing-column"],
    [/UNIQUE constraint failed:\s*([A-Za-z0-9_.,]+)/i, "unique-constraint"],
    [/NOT NULL constraint failed:\s*([A-Za-z0-9_.]+)/i, "not-null-constraint"],
    [/FOREIGN KEY constraint failed/i, "foreign-key-constraint"],
    [/datatype mismatch/i, "datatype-mismatch"],
  ];

  for (const [pattern, code] of patterns) {
    const match = message.match(pattern);
    if (match) return match[1] ? `${code}:${match[1]}` : code;
  }
  if (message.includes("SQLITE_ERROR") || message.includes("D1_ERROR")) return "database-error";
  const errorName = getErrorName(error);
  if (errorName !== "Error") {
    const name = errorName.replace(/[^A-Za-z]/g, "").slice(0, 40);
    return name ? `crypto-${name}` : "internal-error";
  }
  return "internal-error";
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function fromHex(value: string): Uint8Array {
  const bytes = new Uint8Array(value.length / 2);
  for (let index = 0; index < bytes.length; index += 1) {
    bytes[index] = Number.parseInt(value.slice(index * 2, index * 2 + 2), 16);
  }
  return bytes;
}

async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return toHex(new Uint8Array(digest));
}

async function derivePinHash(pin: string, salt: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(pin),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: fromHex(salt),
      iterations: PIN_ITERATIONS,
      hash: "SHA-256",
    },
    key,
    256,
  );
  return toHex(new Uint8Array(bits));
}

function constantTimeEqual(left: string, right: string): boolean {
  const leftBytes = fromHex(left);
  const rightBytes = fromHex(right);
  if (leftBytes.length !== rightBytes.length) return false;
  let mismatch = 0;
  for (let index = 0; index < leftBytes.length; index += 1) {
    mismatch |= leftBytes[index] ^ rightBytes[index];
  }
  return mismatch === 0;
}

function randomHex(byteCount: number): string {
  const bytes = new Uint8Array(byteCount);
  crypto.getRandomValues(bytes);
  return toHex(bytes);
}

function randomToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function accountCookie(token: string): string {
  return `${SESSION_COOKIE}=${token}; Path=/; Max-Age=${SESSION_TTL_MS / 1000}; HttpOnly; Secure; SameSite=Lax`;
}

function expiredCookie(): string {
  return `${SESSION_COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;
}

function cookieValue(request: Request, name: string): string | null {
  const cookieHeader = request.headers.get("Cookie");
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(";")) {
    const [key, ...valueParts] = part.trim().split("=");
    if (key === name) return valueParts.join("=");
  }
  return null;
}

async function issueSession(db: D1Database, userId: string): Promise<{ token: string; expiresAt: number }> {
  const token = randomToken();
  const expiresAt = Date.now() + SESSION_TTL_MS;
  await db.prepare("DELETE FROM sessions WHERE expires_at <= ?").bind(Date.now()).run();
  await db
    .prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)")
    .bind(await sha256(token), userId, expiresAt)
    .run();
  return { token, expiresAt };
}

async function authenticatedAccount(db: D1Database, request: Request): Promise<AccountRow | null> {
  const token = cookieValue(request, SESSION_COOKIE);
  if (!token) return null;
  const row = await db
    .prepare(
      `SELECT users.id, users.username
       FROM sessions JOIN users ON users.id = sessions.user_id
       WHERE sessions.token_hash = ? AND sessions.expires_at > ?`,
    )
    .bind(await sha256(token), Date.now())
    .first<AccountRow>();
  return row;
}

async function checkLocked(db: D1Database, key: string, now: number): Promise<boolean> {
  const row = await db
    .prepare("SELECT window_started_at, locked_until FROM auth_attempts WHERE bucket_key = ?")
    .bind(key)
    .first<{ window_started_at: number; locked_until: number }>();
  if (!row) return false;
  if (row.window_started_at + LOGIN_WINDOW_MS <= now && row.locked_until <= now) {
    await db.prepare("DELETE FROM auth_attempts WHERE bucket_key = ?").bind(key).run();
    return false;
  }
  return row.locked_until > now;
}

async function recordLoginFailure(db: D1Database, key: string, now: number): Promise<void> {
  const row = await db
    .prepare("SELECT failures, window_started_at FROM auth_attempts WHERE bucket_key = ?")
    .bind(key)
    .first<{ failures: number; window_started_at: number }>();
  const inWindow = row !== null && row.window_started_at + LOGIN_WINDOW_MS > now;
  const failures = inWindow ? row.failures + 1 : 1;
  const windowStartedAt = inWindow ? row.window_started_at : now;
  const lockedUntil = failures >= LOGIN_MAX_FAILURES ? now + LOGIN_WINDOW_MS : 0;
  await db
    .prepare(
      `INSERT INTO auth_attempts (bucket_key, failures, window_started_at, locked_until)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(bucket_key) DO UPDATE SET
         failures = excluded.failures,
         window_started_at = excluded.window_started_at,
         locked_until = excluded.locked_until`,
    )
    .bind(key, failures, windowStartedAt, lockedUntil)
    .run();
}

async function consumeRegistrationAttempt(db: D1Database, key: string, now: number): Promise<boolean> {
  const row = await db
    .prepare("SELECT failures, window_started_at, locked_until FROM auth_attempts WHERE bucket_key = ?")
    .bind(key)
    .first<{ failures: number; window_started_at: number; locked_until: number }>();
  const nextAttempt = nextRegistrationAttempt(row, now);
  if (!nextAttempt.persist) return false;
  await db
    .prepare(
      `INSERT INTO auth_attempts (bucket_key, failures, window_started_at, locked_until)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(bucket_key) DO UPDATE SET
         failures = excluded.failures,
         window_started_at = excluded.window_started_at,
         locked_until = excluded.locked_until`,
    )
    .bind(
      key,
      nextAttempt.state.failures,
      nextAttempt.state.window_started_at,
      nextAttempt.state.locked_until,
    )
    .run();
  return nextAttempt.allowed;
}

function validUsername(value: unknown): value is string {
  return typeof value === "string" && /^[A-Za-z0-9_-]{3,24}$/.test(value);
}

function validPin(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}$/.test(value);
}

async function register(request: Request, env: Env): Promise<Response> {
  const body = await readJson(request);
  if (!isRecord(body) || !validUsername(body.username) || !validPin(body.pin)) {
    return jsonResponse({ error: "Podaj nazwę (3–24 znaki: litery, cyfry, _ lub -) i 4-cyfrowy PIN." }, 400);
  }
  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  const registrationKey = `register:${await sha256(ip)}`;
  const now = Date.now();
  let allowed: boolean;
  try {
    allowed = await consumeRegistrationAttempt(env.DB, registrationKey, now);
  } catch (error) {
    throw new RegistrationStepError("rate-limit", error);
  }
  if (!allowed) {
    return jsonResponse({ error: "Limit tworzenia kont został osiągnięty. Spróbuj ponownie później." }, 429);
  }

  const username = body.username.trim();
  const normalized = username.toLowerCase();
  const userId = crypto.randomUUID();
  const salt = randomHex(16);
  let pinHash: string;
  try {
    pinHash = await derivePinHash(body.pin, salt);
  } catch (error) {
    throw new RegistrationStepError("pin-hash", error);
  }
  let inserted: D1Result;
  try {
    inserted = await env.DB
      .prepare(
        `INSERT INTO users (id, username, username_normalized, pin_hash, pin_salt, created_at)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(username_normalized) DO NOTHING`,
      )
      .bind(userId, username, normalized, pinHash, salt, now)
      .run();
  } catch (error) {
    throw new RegistrationStepError("user-insert", error);
  }
  if (!inserted.meta.changes) {
    return jsonResponse({ error: "Ta nazwa użytkownika jest już zajęta." }, 409);
  }

  try {
    await env.DB.prepare("INSERT INTO app_data (user_id, content_json, updated_at) VALUES (?, ?, ?)")
      .bind(userId, JSON.stringify({ workouts: [], presets: [], history: [] }), now)
      .run();
  } catch (error) {
    throw new RegistrationStepError("account-data-insert", error);
  }
  let session: { token: string; expiresAt: number };
  try {
    session = await issueSession(env.DB, userId);
  } catch (error) {
    throw new RegistrationStepError("session-create", error);
  }
  return jsonResponse(
    { account: { id: userId, username } },
    201,
    { "Set-Cookie": accountCookie(session.token) },
  );
}

async function login(request: Request, env: Env): Promise<Response> {
  const body = await readJson(request);
  if (!isRecord(body) || !validUsername(body.username) || !validPin(body.pin)) {
    return jsonResponse({ error: "Nazwa użytkownika lub PIN jest nieprawidłowy." }, 400);
  }
  const normalized = body.username.toLowerCase();
  const attemptKey = `login:${normalized}`;
  const now = Date.now();
  if (await checkLocked(env.DB, attemptKey, now)) {
    return jsonResponse({ error: "Za dużo nieudanych prób. Spróbuj ponownie za 15 minut." }, 429);
  }

  const user = await env.DB
    .prepare("SELECT id, username, username_normalized, pin_hash, pin_salt FROM users WHERE username_normalized = ?")
    .bind(normalized)
    .first<UserRow>();
  const candidateHash = await derivePinHash(body.pin, user?.pin_salt ?? DUMMY_SALT);
  const isValid = user !== null && constantTimeEqual(candidateHash, user.pin_hash);
  if (!user || !isValid) {
    await recordLoginFailure(env.DB, attemptKey, now);
    return jsonResponse({ error: "Nazwa użytkownika lub PIN jest nieprawidłowy." }, 401);
  }

  await env.DB.prepare("DELETE FROM auth_attempts WHERE bucket_key = ?").bind(attemptKey).run();
  const session = await issueSession(env.DB, user.id);
  return jsonResponse(
    { account: { id: user.id, username: user.username } },
    200,
    { "Set-Cookie": accountCookie(session.token) },
  );
}

function validInterval(value: unknown): boolean {
  return isRecord(value) &&
    typeof value.id === "string" && value.id.length <= 64 &&
    (value.kind === "work" || value.kind === "rest") &&
    typeof value.label === "string" && value.label.length <= 60 &&
    Number.isInteger(value.seconds) && Number(value.seconds) >= 1 && Number(value.seconds) <= 3600;
}

function validWorkout(value: unknown): boolean {
  return isRecord(value) &&
    typeof value.id === "string" && value.id.length <= 64 &&
    typeof value.name === "string" && value.name.trim().length > 0 && value.name.length <= 60 &&
    (value.sourcePresetId === undefined ||
      (typeof value.sourcePresetId === "string" && value.sourcePresetId.length <= 64)) &&
    Number.isInteger(value.rounds) && Number(value.rounds) >= 1 && Number(value.rounds) <= 50 &&
    (value.preparationSeconds === undefined ||
      (Number.isInteger(value.preparationSeconds) && Number(value.preparationSeconds) >= 1 && Number(value.preparationSeconds) <= 3600)) &&
    Array.isArray(value.intervals) && value.intervals.length >= 1 && value.intervals.length <= 20 &&
    value.intervals.every(validInterval);
}

function validHistoryEntry(value: unknown): boolean {
  return isRecord(value) &&
    typeof value.id === "string" && value.id.length <= 64 &&
    typeof value.workoutName === "string" && value.workoutName.length >= 1 && value.workoutName.length <= 60 &&
    (value.workoutId === undefined || (typeof value.workoutId === "string" && value.workoutId.length <= 64)) &&
    typeof value.completedAt === "string" && Number.isFinite(Date.parse(value.completedAt)) &&
    Number.isInteger(value.durationSeconds) && Number(value.durationSeconds) >= 0 && Number(value.durationSeconds) <= 24 * 60 * 60;
}

function validAppData(value: unknown): value is { workouts: unknown[]; presets: unknown[]; history: unknown[] } {
  return isRecord(value) &&
    Array.isArray(value.workouts) && value.workouts.length <= 100 && value.workouts.every(validWorkout) &&
    Array.isArray(value.presets) && value.presets.length <= 100 && value.presets.every(validWorkout) &&
    Array.isArray(value.history) && value.history.length <= 500 && value.history.every(validHistoryEntry);
}

async function routeRequest(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method.toUpperCase();

  if (path === "/api/wods" && method === "GET") {
    const result = await env.DB.prepare(
      `SELECT id, name, description, format, body_parts_json, equipment_json, source_url, timer_json
       FROM wod_catalog ORDER BY id`,
    ).all<{
      id: string;
      name: string;
      description: string;
      format: string;
      body_parts_json: string;
      equipment_json: string;
      source_url: string;
      timer_json: string | null;
    }>();
    return jsonResponse({
      wods: result.results.map((row) => ({
        id: row.id,
        name: row.name,
        description: row.description,
        format: row.format,
        bodyParts: JSON.parse(row.body_parts_json) as string[],
        equipment: JSON.parse(row.equipment_json) as string[],
        sourceUrl: row.source_url,
        timer: row.timer_json ? JSON.parse(row.timer_json) as unknown : null,
      })),
    });
  }

  if (path === "/api/auth/register" && method === "POST") return register(request, env);
  if (path === "/api/auth/login" && method === "POST") return login(request, env);

  if (path === "/api/auth/logout" && method === "POST") {
    const token = cookieValue(request, SESSION_COOKIE);
    if (token) {
      await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha256(token)).run();
    }
    return jsonResponse({ ok: true }, 200, { "Set-Cookie": expiredCookie() });
  }

  if (path === "/api/auth/me" && method === "GET") {
    const account = await authenticatedAccount(env.DB, request);
    return account ? jsonResponse({ account }) : jsonResponse({ error: "Zaloguj się, aby kontynuować." }, 401);
  }

  if (path === "/api/data" && (method === "GET" || method === "PUT")) {
    const account = await authenticatedAccount(env.DB, request);
    if (!account) return jsonResponse({ error: "Sesja wygasła. Zaloguj się ponownie." }, 401);

    if (method === "GET") {
      const row = await env.DB
        .prepare("SELECT content_json, updated_at FROM app_data WHERE user_id = ?")
        .bind(account.id)
        .first<{ content_json: string; updated_at: number }>();
      if (!row) return jsonResponse({ error: "Nie znaleziono danych konta." }, 404);
      return jsonResponse({ data: JSON.parse(row.content_json) as unknown, updatedAt: row.updated_at });
    }

    const body = await readJson(request);
    if (!isRecord(body) || !validAppData(body.data)) {
      return jsonResponse({ error: "Dane treningu mają nieprawidłowy format lub przekraczają dozwolony zakres." }, 400);
    }
    const content = JSON.stringify(body.data);
    if (new TextEncoder().encode(content).byteLength > 100_000) {
      return jsonResponse({ error: "Dane treningów przekraczają maksymalny rozmiar." }, 413);
    }
    const updatedAt = Date.now();
    await env.DB
      .prepare(
        `INSERT INTO app_data (user_id, content_json, updated_at) VALUES (?, ?, ?)
         ON CONFLICT(user_id) DO UPDATE SET content_json = excluded.content_json, updated_at = excluded.updated_at`,
      )
      .bind(account.id, content, updatedAt)
      .run();
    return jsonResponse({ updatedAt });
  }

  return jsonResponse({ error: "Nie znaleziono endpointu." }, 404);
}

export const onRequest: PagesFunction<Env> = async ({ request, env }) => {
  try {
    if (!env.DB) {
      return jsonResponse(
        { error: "Brak powiązania bazy D1 o nazwie DB. Skonfiguruj binding DB w ustawieniach projektu Pages." },
        503,
      );
    }
    return await routeRequest(request, env);
  } catch (error) {
    if (error instanceof RequestError) {
      return jsonResponse({ error: error.message }, error.status);
    }
    if (error instanceof RegistrationStepError) {
      const requestId = crypto.randomUUID();
      const reason = registrationFailureReason(error.originalError);
      const cryptoDetails =
        error.step === "pin-hash"
          ? `${getErrorName(error.originalError)}: ${getErrorMessage(error.originalError)}`
              .replace(/[\r\n]/g, " ")
              .slice(0, 160)
          : "";
      console.error("Timer4Cross registration failed", {
        requestId,
        step: error.step,
        reason,
        error: error.originalError,
      });
      return jsonResponse(
        {
          error: `Rejestracja nie powiodła się (${error.step}; ${reason})${cryptoDetails ? `: ${cryptoDetails}` : ""}. Kod: ${requestId}`,
        },
        500,
        { "X-Request-ID": requestId },
      );
    }
    console.error("Timer4Cross API request failed", error);
    return jsonResponse({ error: "Wystąpił błąd serwera. Spróbuj ponownie." }, 500);
  }
};
