export const REGISTER_WINDOW_MS = 24 * 60 * 60 * 1000;
export const REGISTER_MAX_ATTEMPTS = 240;

export interface RegistrationAttemptState {
  failures: number;
  window_started_at: number;
  locked_until: number;
}

export function nextRegistrationAttempt(
  previous: RegistrationAttemptState | null,
  now: number,
): { state: RegistrationAttemptState; allowed: boolean; persist: boolean } {
  if (
    previous !== null &&
    previous.failures >= REGISTER_MAX_ATTEMPTS &&
    previous.locked_until > now
  ) {
    return { state: previous, allowed: false, persist: false };
  }

  const inWindow =
    previous !== null && previous.window_started_at + REGISTER_WINDOW_MS > now;
  const failures = inWindow ? previous.failures + 1 : 1;
  const windowStartedAt = inWindow ? previous.window_started_at : now;
  const lockedUntil = failures > REGISTER_MAX_ATTEMPTS ? now + REGISTER_WINDOW_MS : 0;

  return {
    state: {
      failures,
      window_started_at: windowStartedAt,
      locked_until: lockedUntil,
    },
    allowed: failures <= REGISTER_MAX_ATTEMPTS,
    persist: true,
  };
}
