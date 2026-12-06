import type { Account, AppData, Wod } from "./types";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });
  const body: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      typeof body === "object" &&
      body !== null &&
      "error" in body &&
      typeof body.error === "string"
        ? body.error
        : "Nie udało się połączyć z serwerem.";
    throw new ApiError(message, response.status);
  }

  return body as T;
}

export const api = {
  async currentAccount(): Promise<Account | null> {
    try {
      const result = await request<{ account: Account }>("/api/auth/me");
      return result.account;
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) return null;
      throw error;
    }
  },

  signIn(username: string, pin: string, create: boolean): Promise<{ account: Account }> {
    return request(`/api/auth/${create ? "register" : "login"}`, {
      method: "POST",
      body: JSON.stringify({ username, pin }),
    });
  },

  signOut(): Promise<{ ok: boolean }> {
    return request("/api/auth/logout", { method: "POST" });
  },

  getData(): Promise<{ data: AppData }> {
    return request("/api/data");
  },

  getWods(): Promise<{ wods: Wod[] }> {
    return request("/api/wods");
  },

  saveData(data: AppData): Promise<{ updatedAt: number }> {
    return request("/api/data", {
      method: "PUT",
      body: JSON.stringify({ data }),
    });
  },
};
