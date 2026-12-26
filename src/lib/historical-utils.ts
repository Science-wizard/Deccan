import type { HistoricalPlace } from "../types/place";
import { eraForYear, isPlaceVisibleAt } from "./temporal-engine";
import { ERAS } from "../data/eras";

/** "1591" or "c. 1750" when the date is approximate. */
export function formatYearLabel(place: Pick<HistoricalPlace, "establishedYear" | "dateNote" | "approximateDate">): string {
  if (place.establishedYear === undefined) return "Date uncertain";
  return `${place.approximateDate ? "c. " : ""}${place.establishedYear}`;
}

/**
 * Word-prefix match across every searchable field: each query token must
 * be a prefix of some word in the place's text. Plain substring matching
 * produces false hits ("hitec" inside "architectural").
 */
export function placeMatchesQuery(place: HistoricalPlace, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const eraNames = place.eraIds
    .map((id) => ERAS.find((e) => e.id === id))
    .filter(Boolean)
    .flatMap((e) => [e!.name, e!.shortName, `${e!.startYear}`]);
  const words = [
    place.name,
    place.historicalName ?? "",
    place.neighbourhood,
    place.category,
    place.shortDescription,
    place.historicalDescription,
    place.significance,
    place.architecture ?? "",
    String(place.establishedYear ?? ""),
    ...place.searchTags,
    ...eraNames,
  ]
    .join(" ")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  return q
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .every((token) => words.some((w) => w.startsWith(token)));
}

export function searchPlaces(places: HistoricalPlace[], query: string): HistoricalPlace[] {
  const q = query.trim();
  if (!q) return [];
  // Exact-ish name matches first, then the rest, preserving dataset order.
  const matches = places.filter((p) => placeMatchesQuery(p, q));
  const nameHits = matches.filter(
    (p) => p.name.toLowerCase().includes(q.toLowerCase()) || (p.historicalName ?? "").toLowerCase().includes(q.toLowerCase()),
  );
  const rest = matches.filter((p) => !nameHits.includes(p));
  return [...nameHits, ...rest];
}

/**
 * When navigating to a place from search/daily/places list, pick a year
 * in which it exists: keep the current year if valid, otherwise jump to
 * its establishment year (clamped into the timeline).
 */
export function yearToReveal(place: HistoricalPlace, currentYear: number): number {
  if (isPlaceVisibleAt(place, currentYear)) return currentYear;
  const from = place.establishedYear ?? currentYear;
  return Math.min(2026, Math.max(1591, from));
}

export function eraLabelForYear(year: number): string {
  const era = eraForYear(year);
  return `${era.shortName} · ${era.startYear}–${era.endYear >= 2026 ? "Present" : era.endYear}`;
}
