export type IntervalKind = "work" | "rest";

export interface WorkoutInterval {
  id: string;
  kind: IntervalKind;
  label: string;
  seconds: number;
}

export interface Workout {
  id: string;
  name: string;
  rounds: number;
  preparationSeconds?: number;
  intervals: WorkoutInterval[];
}

export interface WorkoutHistoryEntry {
  id: string;
  workoutName: string;
  completedAt: string;
  durationSeconds: number;
}

export interface AppData {
  workouts: Workout[];
  presets: Workout[];
  history: WorkoutHistoryEntry[];
}

export interface Account {
  id: string;
  username: string;
}

export const EMPTY_DATA: AppData = {
  workouts: [],
  presets: [],
  history: [],
};
