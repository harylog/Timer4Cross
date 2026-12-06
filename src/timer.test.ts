import { describe, expect, it } from "vitest";
import {
  DEFAULT_PREPARATION_SECONDS,
  formatTime,
  getNextStep,
  withPreparation,
  workoutDuration,
} from "./timer";
import type { Workout } from "./types";

const workout: Workout = {
  id: "sample",
  name: "Próba",
  rounds: 2,
  intervals: [
    { id: "work", kind: "work", label: "Praca", seconds: 20 },
    { id: "rest", kind: "rest", label: "Odpoczynek", seconds: 10 },
  ],
};

describe("timer helpers", () => {
  it("advances through intervals and begins the next round", () => {
    expect(getNextStep(workout, 0, 1)).toEqual({ kind: "next", intervalIndex: 1, round: 1 });
    expect(getNextStep(workout, 1, 1)).toEqual({ kind: "next", intervalIndex: 0, round: 2 });
  });

  it("completes after the last interval of the last round", () => {
    expect(getNextStep(workout, 1, 2)).toEqual({ kind: "complete" });
  });

  it("formats time and totals workout duration", () => {
    expect(formatTime(125)).toBe("02:05");
    expect(formatTime(-3)).toBe("00:00");
    expect(workoutDuration(workout)).toBe(60);
    expect(workoutDuration({ ...workout, preparationSeconds: 12 })).toBe(72);
  });

  it("adds the standard preparation phase to presets", () => {
    expect(withPreparation(workout).preparationSeconds).toBe(DEFAULT_PREPARATION_SECONDS);
    expect(withPreparation({ ...workout, preparationSeconds: 5 }).preparationSeconds)
      .toBe(DEFAULT_PREPARATION_SECONDS);
  });
});
