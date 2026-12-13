// Treat review dates as calendar days in the learner's current timezone.
// UTC arithmetic on local date parts avoids 23/25 hour DST boundaries.
const dayMs = 86_400_000;
const intervals = [1, 3, 7, 14, 30];
type Review = { due: number; stage: number };

export function dayIndex(date: Date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / dayMs;
}
export function scheduleReview(previous: Review | null, today: number): Review {
  if (previous && today < previous.due) return previous;
  const stage = previous
    ? Math.min(previous.stage + 1, intervals.length - 1)
    : 0;
  return { stage, due: today + intervals[stage] };
}
export function parseReview(raw: string | null | undefined): Review | null {
  if (!raw) return null;
  try {
    const r = JSON.parse(raw);
    return Number.isInteger(r?.due) &&
      r.due > 0 &&
      r.due <= 100000 &&
      Number.isInteger(r.stage) &&
      r.stage >= 0 &&
      r.stage < intervals.length
      ? r
      : null;
  } catch {
    return null;
  }
}
export function reviewLabel(due: number, today: number) {
  if (due <= today)
    return due === today ? "Đến lịch ôn hôm nay" : "Đã đến lịch ôn";
  if (due === today + 1) return "Ôn vào ngày mai";
  const date = new Date(due * dayMs);
  return "Ôn ngày " + date.getUTCDate() + "/" + (date.getUTCMonth() + 1);
}
export function reviewQueue(
  rows: { slug: string; state: string; review: Review | null }[],
  today: number,
) {
  return rows
    .flatMap(({ slug, state, review }) => {
      if (state === "later") return [{ slug, due: 0 }];
      if (state === "done" && review && review.due <= today)
        return [{ slug, due: review.due }];
      return [];
    })
    .sort((a, b) => a.due - b.due || a.slug.localeCompare(b.slug));
}
