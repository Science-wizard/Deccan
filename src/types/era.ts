export interface HistoricalEra {
  id: string;
  name: string;
  shortName: string;
  startYear: number;
  endYear: number;
  description: string;
  /** Subtle era accent; map boundary tint follows this. */
  visualTheme: string;
  visibleLayers: string[];
  /** Approximate radius (km) of the built-up extent, centred on Charminar.
   *  Interpretive reconstruction — see About / methodology. */
  approxRadiusKm: number;
}
