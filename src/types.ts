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
  sourcePresetId?: string;
  rounds: number;
  stopwatch?: boolean;
  timeCapSeconds?: number;
  preparationSeconds?: number;
  intervals: WorkoutInterval[];
}

export interface WorkoutHistoryEntry {
  id: string;
  workoutName: string;
  workoutId?: string;
  completedAt: string;
  durationSeconds: number;
}

export type WodTimer =
  | { type: "countdown"; durationSeconds: number }
  | { type: "emom"; minutes: number }
  | { type: "stopwatch"; timeCapSeconds?: number }
  | { type: "intervals"; rounds: number; workSeconds: number; restSeconds: number };

export interface Wod {
  id: string;
  name: string;
  description: string;
  format: string;
  bodyParts: string[];
  equipment: string[];
  sourceUrl: string;
  timer: WodTimer | null;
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
