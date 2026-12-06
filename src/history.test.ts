import { describe, expect, it } from "vitest";
import { getHistoryWorkout } from "./history";
import type { Wod, Workout, WorkoutHistoryEntry } from "./types";

const workout: Workout = {
  id: "saved-1",
  name: "My workout",
  rounds: 4,
  intervals: [{ id: "work", kind: "work", label: "Work", seconds: 30 }],
};

const wod: Wod = {
  id: "benchmark",
  name: "Benchmark",
  description: "Run, then stop.",
  format: "For time",
  bodyParts: ["full_body"],
  equipment: [],
  sourceUrl: "https://example.com",
  timer: { type: "stopwatch" },
};

const historyEntry: WorkoutHistoryEntry = {
  id: "history-1",
  workoutName: "My workout",
  completedAt: "2026-12-06T12:00:00.000Z",
  durationSeconds: 120,
};

describe("getHistoryWorkout", () => {
  it("resolves current workouts by their stored ID", () => {
    expect(getHistoryWorkout({ ...historyEntry, workoutId: workout.id }, [workout], [wod]))
      .toBe(workout);
  });

  it("resolves WODs by their generated workout ID", () => {
    expect(getHistoryWorkout({ ...historyEntry, workoutId: "wod-benchmark" }, [], [wod]))
      .toMatchObject({ name: wod.name, stopwatch: true });
  });

  it("uses names for legacy entries and avoids guessing when a saved ID is missing", () => {
    expect(getHistoryWorkout(historyEntry, [workout], [])).toBe(workout);
    expect(getHistoryWorkout({ ...historyEntry, workoutId: "deleted-id" }, [workout], []))
      .toBeNull();
    expect(getHistoryWorkout(historyEntry, [], [])).toBeNull();
  });
});
