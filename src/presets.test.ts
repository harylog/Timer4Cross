import { describe, expect, it } from "vitest";
import { isPresetAdded, togglePresetWorkout } from "./presets";
import type { Workout } from "./types";

const preset: Workout = {
  id: "starter-hiit",
  name: "HIIT — 30 / 15",
  rounds: 8,
  intervals: [
    { id: "work", kind: "work", label: "Praca", seconds: 30 },
    { id: "rest", kind: "rest", label: "Odpoczynek", seconds: 15 },
  ],
};

const newId = () => "copy-1";

describe("preset workouts", () => {
  it("adds a preset once and removes the associated copy on toggle", () => {
    const added = togglePresetWorkout(preset, [], newId);
    expect(added).toHaveLength(1);
    expect(added[0]).toMatchObject({ sourcePresetId: preset.id, name: `${preset.name} — kopia` });
    expect(isPresetAdded(preset, added)).toBe(true);

    expect(togglePresetWorkout(preset, added, newId)).toEqual([]);
  });

  it("recognizes and removes duplicate copies created before preset linking", () => {
    const legacyCopies = [
      { ...preset, id: "legacy-1", name: `${preset.name} — kopia` },
      { ...preset, id: "legacy-2", name: `${preset.name} — kopia` },
    ];
    expect(isPresetAdded(preset, legacyCopies)).toBe(true);
    expect(togglePresetWorkout(preset, legacyCopies, newId)).toEqual([]);
  });
});
