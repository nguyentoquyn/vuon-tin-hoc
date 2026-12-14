// Day numbers are local calendar days (see dayIndex in lessonSchedule).
// Stage 0 is a missed or deferred card. Stages 1–6 follow successful recalls.
const intervals = [1, 3, 7, 14, 30, 60] as const;
export type Schedule = { stage: number; due: number; last: number };

export function validSchedule(value: unknown): value is Schedule {
  if (!value || typeof value !== "object") return false;
  const { stage, due, last } = value as Schedule;
  if (
    !Number.isInteger(stage) || stage < 0 || stage > intervals.length ||
    !Number.isSafeInteger(due) || !Number.isSafeInteger(last) ||
    last < 0 || due > 100_000
  ) return false;
  const gap = due - last;
  return stage === 0 ? gap === 0 || gap === 1 : gap === intervals[stage - 1];
}

export function scheduleAfter(
  prev: Schedule | undefined,
  rating: "miss" | "remember" | "later",
  today: number,
): Schedule {
  if (rating === "miss") return { stage: 0, last: today, due: today };
  if (rating === "later") return { stage: 0, last: today, due: today + 1 };

  // Retrying a miss today is useful. Repeating an already successful
  // recall before the due day must not lengthen its interval.
  if (prev && today < prev.due) return prev;
  const stage = Math.min((prev?.stage ?? 0) + 1, intervals.length);
  return { stage, last: today, due: today + intervals[stage - 1] };
}
