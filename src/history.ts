import { toWodWorkout } from "./wods";
import type { Wod, Workout, WorkoutHistoryEntry } from "./types";

export function getHistoryWorkout(
  entry: WorkoutHistoryEntry,
  availableWorkouts: Workout[],
  wods: Wod[],
): Workout | null {
  if (entry.workoutId) {
    const savedWorkout = availableWorkouts.find((workout) => workout.id === entry.workoutId);
    if (savedWorkout) return savedWorkout;

    const wod = wods.find((item) => `wod-${item.id}` === entry.workoutId);
    return wod ? toWodWorkout(wod) : null;
  }

  const savedWorkout = availableWorkouts.find((workout) => workout.name === entry.workoutName);
  if (savedWorkout) return savedWorkout;

  const wod = wods.find((item) => item.name === entry.workoutName);
  return wod ? toWodWorkout(wod) : null;
}
