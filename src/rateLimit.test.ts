import { describe, expect, it } from "vitest";
import {
  nextRegistrationAttempt,
  REGISTER_MAX_ATTEMPTS,
  REGISTER_WINDOW_MS,
  type RegistrationAttemptState,
} from "../functions/api/rateLimit";

const now = 1_800_000_000_000;

function state(
  failures: number,
  windowStartedAt = now,
  lockedUntil = 0,
): RegistrationAttemptState {
  return { failures, window_started_at: windowStartedAt, locked_until: lockedUntil };
}

describe("registration rate limit", () => {
  it("allows the 240th attempt and blocks the next attempt for 24 hours", () => {
    const lastAllowed = nextRegistrationAttempt(state(239), now);
    expect(lastAllowed.allowed).toBe(true);
    expect(lastAllowed.state.failures).toBe(REGISTER_MAX_ATTEMPTS);

    const firstBlocked = nextRegistrationAttempt(lastAllowed.state, now);
    expect(firstBlocked.allowed).toBe(false);
    expect(firstBlocked.state.locked_until).toBe(now + REGISTER_WINDOW_MS);
  });

  it("expires the counter after 24 hours", () => {
    const expired = nextRegistrationAttempt(state(REGISTER_MAX_ATTEMPTS, now - REGISTER_WINDOW_MS), now);
    expect(expired.allowed).toBe(true);
    expect(expired.state.failures).toBe(1);
    expect(expired.state.window_started_at).toBe(now);
    expect(expired.state.locked_until).toBe(0);
  });

  it("does not keep an old hourly lock from the previous limit policy", () => {
    const oldLock = nextRegistrationAttempt(state(8, now, now + 60 * 60 * 1000), now);
    expect(oldLock.allowed).toBe(true);
    expect(oldLock.state.failures).toBe(9);
    expect(oldLock.state.locked_until).toBe(0);
  });

  it("keeps an active daily lock without extending it", () => {
    const locked = state(REGISTER_MAX_ATTEMPTS + 1, now, now + REGISTER_WINDOW_MS);
    expect(nextRegistrationAttempt(locked, now)).toEqual({
      state: locked,
      allowed: false,
      persist: false,
    });
  });
});
