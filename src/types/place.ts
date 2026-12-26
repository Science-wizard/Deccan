import type { HistoricalSource } from "./historical-feature";

export type PlaceCategory =
  | "monument"
  | "palace"
  | "religious"
  | "infrastructure"
  | "education"
  | "residential"
  | "industrial"
  | "transport"
  | "waterbody"
  | "administrative";

/**
 * A curated historical place (README §4). Coordinates are [lng, lat]
 * of the modern site. `validUntil` is set only where the place ceased
 * to function in that role (e.g. Begumpet Airport, closed 2008) — the
 * fabric may still stand; see `stillExists` / description.
 */
export interface HistoricalPlace {
  id: string;
  name: string;
  historicalName?: string;
  /** [longitude, latitude] */
  coordinates: [number, number];
  establishedYear?: number;
  /** Year the place stops being visible in its catalogued form. */
  validUntil?: number;
  demolishedYear?: number;
  /** Set at load time from establishedYear (see data/places.ts). */
  eraIds: string[];
  category: PlaceCategory;
  neighbourhood: string;
  searchTags: string[];
  shortDescription: string;
  historicalDescription: string;
  significance: string;
  architecture?: string;
  /** "c." prefix etc. — uncertainty is represented, never invented away. */
  dateNote?: string;
  approximateDate?: boolean;
  stillExists: boolean;
  image?: string;
  sources: HistoricalSource[];
}
