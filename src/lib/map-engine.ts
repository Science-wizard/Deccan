import type { Feature, FeatureCollection, LineString, Polygon } from "geojson";
import { ERAS } from "../data/eras";
import { LAYER_FEATURES, type LayerFeatureDef } from "../data/historical-layers";

export const HYDERABAD_CENTER: [number, number] = [78.45, 17.395];
export const CHARMINAR: [number, number] = [78.4747, 17.3616];
const OPEN_ENDED = 9999;

type Props = Record<string, string | number | boolean | null>;

function ellipseRing(
  center: [number, number],
  radiusKmNS: number,
  radiusKmEW: number,
  rotateDeg = 0,
  points = 40,
): [number, number][] {
  const [lng, lat] = center;
  const dLat = radiusKmNS / 111;
  const dLng = radiusKmEW / (111 * Math.cos((lat * Math.PI) / 180));
  const rot = (rotateDeg * Math.PI) / 180;
  const ring: [number, number][] = [];
  for (let i = 0; i <= points; i++) {
    const t = (i / points) * Math.PI * 2;
    const x = Math.cos(t) * dLng;
    const y = Math.sin(t) * dLat;
    ring.push([lng + x * Math.cos(rot) - y * Math.sin(rot), lat + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  return ring;
}

function circleRing(center: [number, number], radiusKm: number, points = 56): [number, number][] {
  return ellipseRing(center, radiusKm, radiusKm, 0, points);
}

function toProps(def: LayerFeatureDef): Props {
  return {
    id: def.id,
    name: def.name,
    kind: def.kind,
    layer: def.layer,
    validFrom: def.validFrom,
    validUntil: def.validUntil ?? OPEN_ENDED,
    approximate: def.approximate ? 1 : 0,
  };
}

/** Simplified, interpretive-reconstruction geometries. Coordinates are
 *  approximate modern alignments — see About / methodology. */
const LINE_GEOMETRY: Record<string, [number, number][]> = {
  "musi-river": [
    [78.275, 17.328], [78.325, 17.342], [78.375, 17.353], [78.425, 17.364],
    [78.455, 17.371], [78.485, 17.374], [78.525, 17.37], [78.575, 17.358], [78.625, 17.353],
  ],
  "railway-1874": [
    [78.5, 17.4433], [78.485, 17.432], [78.476, 17.412], [78.471, 17.396], [78.4669, 17.3806],
  ],
  "tank-bund-road": [
    [78.471, 17.407], [78.475, 17.416], [78.4775, 17.428],
  ],
  "necklace-road-line": [
    [78.472, 17.406], [78.461, 17.415], [78.452, 17.425], [78.455, 17.436], [78.466, 17.444],
  ],
  "metro-red": [
    [78.36, 17.492], [78.39, 17.483], [78.416, 17.466], [78.447, 17.437],
    [78.461, 17.413], [78.467, 17.381], [78.491, 17.378], [78.52, 17.364], [78.549, 17.345],
  ],
  "metro-blue": [
    [78.535, 17.391], [78.556, 17.408], [78.535, 17.427], [78.518, 17.44],
    [78.503, 17.445], [78.49, 17.443], [78.475, 17.446], [78.462, 17.45],
    [78.447, 17.437], [78.424, 17.437], [78.402, 17.443], [78.383, 17.439], [78.356, 17.431],
  ],
  "airport-link": [
    [78.449, 17.381], [78.447, 17.34], [78.44, 17.29], [78.429, 17.2403],
  ],
};

const LAKE_GEOMETRY: Record<string, [number, number][]> = {
  // Semi-axes sized to roughly match real surface areas (schematic).
  "hussain-sagar-lake": ellipseRing([78.475, 17.425], 1.85, 1.3, -24),
  "osman-sagar-lake": ellipseRing([78.283, 17.373], 1.55, 1.95, 18),
  "himayat-sagar-lake": ellipseRing([78.35, 17.331], 1.35, 1.75, 10),
  "durgam-cheruvu": ellipseRing([78.378, 17.4315], 0.55, 0.32, 28),
};

export interface HistoricalGeoJSON {
  water: FeatureCollection<Polygon | LineString, Props>;
  infrastructure: FeatureCollection<LineString, Props>;
  boundaries: FeatureCollection<Polygon, Props>;
}

export function buildHistoricalGeoJSON(): HistoricalGeoJSON {
  const waterFeats: Feature<Polygon | LineString, Props>[] = [];
  const infraFeats: Feature<LineString, Props>[] = [];

  for (const def of LAYER_FEATURES) {
    const props = toProps(def);
    if (def.kind === "lake") {
      waterFeats.push({ type: "Feature", id: def.id, properties: props, geometry: { type: "Polygon", coordinates: [LAKE_GEOMETRY[def.id]] } });
    } else if (def.kind === "river") {
      waterFeats.push({ type: "Feature", id: def.id, properties: props, geometry: { type: "LineString", coordinates: LINE_GEOMETRY[def.id] } });
    } else if (def.kind === "ring") {
      const ring = circleRing([78.45, 17.385], 21.5);
      infraFeats.push({ type: "Feature", id: def.id, properties: props, geometry: { type: "LineString", coordinates: ring } });
    } else {
      infraFeats.push({ type: "Feature", id: def.id, properties: props, geometry: { type: "LineString", coordinates: LINE_GEOMETRY[def.id] } });
    }
  }

  const boundaryFeats: Feature<Polygon, Props>[] = ERAS.map((era) => ({
    type: "Feature",
    id: `boundary-${era.id}`,
    properties: {
      id: `boundary-${era.id}`,
      name: `${era.name} extent (interpretive)`,
      eraId: era.id,
      validFrom: era.startYear,
      validUntil: era.endYear >= 2026 ? OPEN_ENDED : era.endYear,
      approximate: 1,
      color: era.visualTheme,
    },
    geometry: { type: "Polygon", coordinates: [circleRing(CHARMINAR, era.approxRadiusKm)] },
  }));

  return {
    water: { type: "FeatureCollection", features: waterFeats },
    infrastructure: { type: "FeatureCollection", features: infraFeats },
    boundaries: { type: "FeatureCollection", features: boundaryFeats },
  };
}

/** Metro lines are dashed gold; rail is a solid dark line; roads thinner steel. */
export function infraKindColor(kind: string): string {
  switch (kind) {
    case "metro":
      return "#A98A50";
    case "rail":
      return "#39382F";
    case "ring":
      return "#62654B";
    default:
      return "#6B7A80";
  }
}
