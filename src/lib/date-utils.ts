/** Deterministic date helpers for "One Place a Day" (no backend). */

/** Whole days between the Unix epoch and the given local date. */
export function dayNumber(date: Date): number {
  const utc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor(utc / 86_400_000);
}

/** The date `offsetDays` from `base` (negative = past discoveries). */
export function offsetDate(base: Date, offsetDays: number): Date {
  const d = new Date(base);
  d.setDate(d.getDate() + offsetDays);
  return d;
}

/** Deterministically pick an item for a date: same day → same place. */
export function dailyIndex(date: Date, count: number): number {
  if (count <= 0) return 0;
  const n = dayNumber(date);
  return ((n % count) + count) % count;
}

export function formatDayLabel(date: Date): string {
  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
