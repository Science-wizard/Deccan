/**
 * A time-aware geographical feature (README §4).
 * A feature is visible only when the selected year falls inside
 * [validFrom, validUntil]. `validUntil` omitted means it still exists.
 * `approximate` marks interpretive reconstructions (modern geometry is
 * never presented as an authentic historical reconstruction).
 * Coordinates are [longitude, latitude], MapLibre order.
 */
export interface HistoricalFeature {
  id: string;
  name: string;
  category: string;
  coordinates: [number, number];
  validFrom: number;
  validUntil?: number;
  /** Year is approximate / circa — uncertainty is shown, not hidden. */
  approximate?: boolean;
  description: string;
  sources: string[];
  metadata?: Record<string, unknown>;
}

export type LayerId = "water" | "boundaries" | "infrastructure" | "settlements";

export interface HistoricalSource {
  title: string;
  author?: string;
  publication?: string;
  year?: number;
  url?: string;
}
