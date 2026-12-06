import { withPreparation } from "./timer";
import type { Workout } from "./types";

function presetCopyName(preset: Workout): string {
  return `${preset.name.slice(0, 52)} — kopia`;
}

export function isPresetAdded(preset: Workout, workouts: Workout[]): boolean {
  return workouts.some((workout) =>
    workout.sourcePresetId === preset.id ||
    (!workout.sourcePresetId && workout.name === presetCopyName(preset))
  );
}

export function togglePresetWorkout(preset: Workout, workouts: Workout[], newId: () => string): Workout[] {
  if (isPresetAdded(preset, workouts)) {
    return workouts.filter((workout) =>
      workout.sourcePresetId !== preset.id &&
      (workout.sourcePresetId || workout.name !== presetCopyName(preset))
    );
  }

  return [{
    ...withPreparation(preset),
    id: newId(),
    name: presetCopyName(preset),
    sourcePresetId: preset.id,
  }, ...workouts];
}
