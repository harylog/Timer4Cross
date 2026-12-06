import type { Workout } from "./types";

export const DEFAULT_PREPARATION_SECONDS = 10;

export type TimerStep =
  | { kind: "next"; intervalIndex: number; round: number }
  | { kind: "complete" };

export function withPreparation(workout: Workout): Workout {
  return { ...workout, preparationSeconds: DEFAULT_PREPARATION_SECONDS };
}

export function getNextStep(
  workout: Workout,
  intervalIndex: number,
  round: number,
): TimerStep {
  if (intervalIndex + 1 < workout.intervals.length) {
    return { kind: "next", intervalIndex: intervalIndex + 1, round };
  }

  if (round < workout.rounds) {
    return { kind: "next", intervalIndex: 0, round: round + 1 };
  }

  return { kind: "complete" };
}

export function formatTime(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function workoutDuration(workout: Workout): number {
  return (workout.preparationSeconds ?? 0) +
    workout.rounds * workout.intervals.reduce((sum, interval) => sum + interval.seconds, 0);
}
