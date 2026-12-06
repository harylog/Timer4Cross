import type { Wod, Workout } from "./types";
import { withPreparation } from "./timer";

export const bodyPartLabels: Record<string, string> = {
  general: "Ogólne",
  full_body: "Całe ciało",
  legs: "Nogi",
  upper_body: "Górna część ciała",
  core: "Brzuch i core",
  cardio: "Kondycja",
};

export const equipmentLabels: Record<string, string> = {
  air_bike: "Rower powietrzny",
  rower: "Ergometr wioślarski",
  barbell: "Sztanga",
  dumbbells: "Hantle",
  kettlebell: "Kettlebell",
  pullup_bar: "Drążek",
  jump_rope: "Skakanka",
  rope: "Lina",
  wall: "Ściana",
  running: "Bieg / bieżnia",
  box: "Skrzynia",
  bike: "Rower stacjonarny",
  medicine_ball: "Piłka lekarska",
};

export function toWodWorkout(wod: Wod): Workout | null {
  if (!wod.timer) return null;

  const interval = (seconds: number, label: string) => ({
    id: `${wod.id}-${label}`,
    kind: "work" as const,
    label,
    seconds,
  });

  if (wod.timer.type === "countdown") {
    return withPreparation({
      id: `wod-${wod.id}`,
      name: wod.name,
      rounds: 1,
      intervals: [interval(wod.timer.durationSeconds, "WOD")],
    });
  }

  if (wod.timer.type === "emom") {
    return withPreparation({
      id: `wod-${wod.id}`,
      name: wod.name,
      rounds: wod.timer.minutes,
      intervals: [interval(60, "Minuta")],
    });
  }

  if (wod.timer.type === "stopwatch") {
    return withPreparation({
      id: `wod-${wod.id}`,
      name: wod.name,
      rounds: 1,
      stopwatch: true,
      ...(wod.timer.timeCapSeconds ? { timeCapSeconds: wod.timer.timeCapSeconds } : {}),
      intervals: [interval(1, "Czas")],
    });
  }

  return withPreparation({
    id: `wod-${wod.id}`,
    name: wod.name,
    rounds: wod.timer.rounds,
    intervals: [
      interval(wod.timer.workSeconds, "Praca"),
      {
        id: `${wod.id}-odpoczynek`,
        kind: "rest",
        label: "Odpoczynek",
        seconds: wod.timer.restSeconds,
      },
    ],
  });
}

export function filterWods(
  wods: Wod[],
  bodyPart: string,
  equipment: string,
): Wod[] {
  return wods.filter((wod) =>
    (bodyPart === "all" || wod.bodyParts.includes(bodyPart)) &&
    (equipment === "all" || wod.equipment.includes(equipment)),
  );
}
