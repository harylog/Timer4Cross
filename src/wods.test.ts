import { describe, expect, it } from "vitest";
import { filterWods, toWodWorkout } from "./wods";
import type { Wod } from "./types";

const wods: Wod[] = [
  {
    id: "intervals",
    name: "Rower",
    description: "Pięć interwałów",
    format: "Interwały",
    bodyParts: ["legs", "cardio"],
    equipment: ["air_bike"],
    sourceUrl: "https://example.com/rower",
    timer: { type: "intervals", rounds: 5, workSeconds: 120, restSeconds: 120 },
  },
  {
    id: "amrap",
    name: "Zegar",
    description: "Praca przez określony czas",
    format: "AMRAP",
    bodyParts: ["full_body"],
    equipment: ["none"],
    sourceUrl: "https://example.com/zegar",
    timer: { type: "countdown", durationSeconds: 600 },
  },
  {
    id: "manual",
    name: "Na czas",
    description: "Bez limitu czasu",
    format: "Na czas",
    bodyParts: ["legs"],
    equipment: ["barbell"],
    sourceUrl: "https://example.com/na-czas",
    timer: null,
  },
  {
    id: "emom",
    name: "Każda minuta",
    description: "Powtarzaj serię co minutę",
    format: "EMOM",
    bodyParts: ["full_body"],
    equipment: ["pullup_bar"],
    sourceUrl: "https://example.com/emom",
    timer: { type: "emom", minutes: 30 },
  },
  {
    id: "stopwatch",
    name: "Rundy na czas",
    description: "Kilka serii do wykonania",
    format: "Na czas",
    bodyParts: ["full_body"],
    equipment: ["kettlebell"],
    sourceUrl: "https://example.com/stopwatch",
    timer: { type: "stopwatch", timeCapSeconds: 720 },
  },
];

describe("WOD helpers", () => {
  it("filters by body part and equipment together", () => {
    expect(filterWods(wods, "legs", "air_bike").map((wod) => wod.id)).toEqual(["intervals"]);
    expect(filterWods(wods, "all", "barbell").map((wod) => wod.id)).toEqual(["manual"]);
  });

  it("creates matching timers for timed formats and skips untimed WODs", () => {
    expect(toWodWorkout(wods[0])).toMatchObject({
      preparationSeconds: 10,
      rounds: 5,
      intervals: [
        { kind: "work", seconds: 120 },
        { kind: "rest", seconds: 120 },
      ],
    });
    expect(toWodWorkout(wods[1])).toMatchObject({
      preparationSeconds: 10,
      rounds: 1,
      intervals: [{ kind: "work", seconds: 600 }],
    });
    expect(toWodWorkout(wods[2])).toBeNull();
    expect(toWodWorkout(wods[3])).toMatchObject({
      preparationSeconds: 10,
      rounds: 30,
      intervals: [{ kind: "work", seconds: 60 }],
    });
    expect(toWodWorkout(wods[4])).toMatchObject({
      preparationSeconds: 10,
      stopwatch: true,
      timeCapSeconds: 720,
    });
  });
});
