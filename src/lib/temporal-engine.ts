import type { HistoricalFeature } from "../types/historical-feature";
import type { HistoricalPlace } from "../types/place";
import { ERAS } from "../data/eras";
import type { HistoricalEra } from "../types/era";

/** Last year on the timeline — "Present". */
export const PRESENT_YEAR = 2026;
export const MIN_YEAR = 1591;

/**
 * Core temporal filter (README §4): a feature/place is visible only when
 * the selected year lies within its validity range. Places use
 * establishedYear as validFrom; features carry their own range.
 */
export function isVisibleAtYear(
  validFrom: number,
  validUntil: number | undefined,
  selectedYear: number,
): boolean {
  return validFrom <= selectedYear && (validUntil === undefined || selectedYear <= validUntil);
}

export function getVisibleFeatures(
  features: HistoricalFeature[],
  selectedYear: number,
): HistoricalFeature[] {
  return features.filter((f) => isVisibleAtYear(f.validFrom, f.validUntil, selectedYear));
}

export function placeValidFrom(place: HistoricalPlace): number {
  return place.establishedYear ?? MIN_YEAR;
}

export function getVisiblePlaces(
  places: HistoricalPlace[],
  selectedYear: number,
): HistoricalPlace[] {
  return places.filter((p) =>
    isVisibleAtYear(placeValidFrom(p), p.validUntil ?? p.demolishedYear, selectedYear),
  );
}

export function isPlaceVisibleAt(place: HistoricalPlace, year: number): boolean {
  return isVisibleAtYear(placeValidFrom(place), place.validUntil ?? place.demolishedYear, year);
}

/**
 * Era intervals as published share boundary years (e.g. Technology ends
 * 2017, Contemporary begins 2017). Treat them as half-open at the right
 * edge — [startYear, nextEra.startYear) — so a boundary year belongs to
 * the era that begins in it (1857 → Colonial, 2017 → Contemporary).
 */
function effectiveEndYear(index: number): number {
  return index + 1 < ERAS.length ? ERAS[index + 1].startYear - 1 : ERAS[index].endYear;
}

/** The era containing `year` (clamped to the timeline bounds). */
export function eraForYear(year: number): HistoricalEra {
  const y = Math.min(PRESENT_YEAR, Math.max(MIN_YEAR, year));
  const idx = ERAS.findIndex((e, i) => y >= e.startYear && y <= effectiveEndYear(i));
  if (idx >= 0) return ERAS[idx];
  return y < ERAS[0].startYear ? ERAS[0] : ERAS[ERAS.length - 1];
}

/** Every era a feature spanning [from, until] touches. */
export function eraIdsForRange(from: number, until?: number): string[] {
  const end = until ?? PRESENT_YEAR;
  return ERAS.filter((e, i) => from <= effectiveEndYear(i) && end >= e.startYear).map((e) => e.id);
}

export function nextEra(year: number): HistoricalEra {
  const era = eraForYear(year);
  const idx = ERAS.indexOf(era);
  return ERAS[Math.min(ERAS.length - 1, idx + 1)];
}

export function previousEra(year: number): HistoricalEra {
  const era = eraForYear(year);
  const idx = ERAS.indexOf(era);
  return ERAS[Math.max(0, idx - 1)];
}

/** MapLibre filter expression: show a GeoJSON feature only in its years.
 *  GeoJSON carries `validUntil: 9999` when open-ended, so the expression
 *  stays simple and numeric. */
export function yearFilterExpression(year: number): unknown[] {
  return [
    "all",
    ["<=", ["to-number", ["get", "validFrom"]], year],
    [">=", ["to-number", ["get", "validUntil"]], year],
  ];
}
