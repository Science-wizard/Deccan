import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import { PLACES } from "../../data/places";
import { buildHistoricalGeoJSON, HYDERABAD_CENTER } from "../../lib/map-engine";
import { CATEGORY_COLORS, markerGroupForCategory } from "../../lib/category-styles";
import { eraForYear, isPlaceVisibleAt, yearFilterExpression } from "../../lib/temporal-engine";
import type { HistoricalPlace } from "../../types/place";
import type { LayerToggles } from "../../hooks/useHistoricalLayers";

export interface FlyTarget {
  placeId: string;
  nonce: number;
}

export interface ControlledView {
  center: [number, number];
  zoom: number;
  nonce: number;
}

interface Props {
  year: number;
  layers: LayerToggles;
  selectedPlaceId: string | null;
  onSelectPlace: (place: HistoricalPlace) => void;
  flyTarget: FlyTarget | null;
  initialCenter?: [number, number];
  initialZoom?: number;
  /** Fired on moveend (used to remember the view + to sync compare maps). */
  onViewChange?: (center: [number, number], zoom: number) => void;
  /** When set (comparison mode), jump to this view on change. */
  controlledView?: ControlledView | null;
  /** Stable id prefix so compare maps don't share DOM-marker state. */
  instanceKey?: string;
}

const BASE_STYLE = "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json";
const GEOJSON = buildHistoricalGeoJSON();

const LAYER_IDS = {
  boundaryFill: "deccan-boundary-fill",
  boundaryLine: "deccan-boundary-line",
  lakeFill: "deccan-lakes",
  lakeLine: "deccan-lakes-outline",
  river: "deccan-river",
  infraGeneral: "deccan-infra-general",
  infraRail: "deccan-infra-rail",
  infraMetro: "deccan-infra-metro",
  infraRing: "deccan-infra-ring",
} as const;

function kindFilter(yearFilter: unknown, kind: string): unknown[] {
  return ["all", yearFilter, ["==", ["get", "kind"], kind]];
}

export default function HistoricalMap({
  year,
  layers,
  selectedPlaceId,
  onSelectPlace,
  flyTarget,
  initialCenter,
  initialZoom,
  onViewChange,
  controlledView,
  instanceKey = "main",
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<Map<string, maplibregl.Marker>>(new Map());
  const selectRef = useRef(onSelectPlace);
  selectRef.current = onSelectPlace;
  const viewChangeRef = useRef(onViewChange);
  viewChangeRef.current = onViewChange;
  const readyRef = useRef(false);

  /* ---- create the map exactly once ------------------------------------ */
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = new maplibregl.Map({
      container: containerRef.current,
      style: BASE_STYLE,
      center: initialCenter ?? HYDERABAD_CENTER,
      zoom: initialZoom ?? 11,
      attributionControl: { compact: true },
      maxBounds: [
        [77.9, 17.05],
        [79.05, 17.72],
      ],
    });
    mapRef.current = map;
    // Compare maps mount inside a grid whose row height settles after
    // creation; keep the canvas matched to the container at all times.
    const resizeObserver = new ResizeObserver(() => map.resize());
    resizeObserver.observe(containerRef.current);
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: false }), "bottom-right");
    map.addControl(new maplibregl.ScaleControl({ unit: "metric" }), "bottom-left");

    map.on("load", () => {
      // Layout may have settled after construction (e.g. compare grid):
      // reconcile the canvas size once, on the next frame.
      requestAnimationFrame(() => map.resize());
      map.addSource("deccan-water", { type: "geojson", data: GEOJSON.water });
      map.addSource("deccan-infra", { type: "geojson", data: GEOJSON.infrastructure });
      map.addSource("deccan-boundaries", { type: "geojson", data: GEOJSON.boundaries });

      map.addLayer({
        id: LAYER_IDS.boundaryFill,
        type: "fill",
        source: "deccan-boundaries",
        paint: { "fill-color": ["get", "color"], "fill-opacity": 0.09 },
      });
      map.addLayer({
        id: LAYER_IDS.boundaryLine,
        type: "line",
        source: "deccan-boundaries",
        layout: { "line-cap": "round" },
        paint: {
          "line-color": ["get", "color"],
          "line-width": 2,
          "line-dasharray": [3, 2],
          "line-opacity": 0.9,
        },
      });
      map.addLayer({
        id: LAYER_IDS.lakeFill,
        type: "fill",
        source: "deccan-water",
        filter: ["==", ["get", "kind"], "lake"] as unknown as maplibregl.ExpressionSpecification,
        paint: { "fill-color": "#7FA3AD", "fill-opacity": 0.42 },
      });
      map.addLayer({
        id: LAYER_IDS.lakeLine,
        type: "line",
        source: "deccan-water",
        filter: ["==", ["get", "kind"], "lake"] as unknown as maplibregl.ExpressionSpecification,
        paint: { "line-color": "#5E8794", "line-width": 1.2, "line-opacity": 0.8 },
      });
      map.addLayer({
        id: LAYER_IDS.river,
        type: "line",
        source: "deccan-water",
        filter: ["==", ["get", "kind"], "river"] as unknown as maplibregl.ExpressionSpecification,
        layout: { "line-cap": "round" },
        paint: { "line-color": "#5E8794", "line-width": 3, "line-opacity": 0.85 },
      });
      map.addLayer({
        id: LAYER_IDS.infraRail,
        type: "line",
        source: "deccan-infra",
        layout: { "line-cap": "round" },
        paint: { "line-color": "#39382F", "line-width": 2.2 },
      });
      map.addLayer({
        id: LAYER_IDS.infraGeneral,
        type: "line",
        source: "deccan-infra",
        layout: { "line-cap": "round" },
        paint: { "line-color": "#6B7A80", "line-width": 2 },
      });
      map.addLayer({
        id: LAYER_IDS.infraMetro,
        type: "line",
        source: "deccan-infra",
        layout: { "line-cap": "round" },
        paint: { "line-color": "#A98A50", "line-width": 2.6 },
      });
      map.addLayer({
        id: LAYER_IDS.infraRing,
        type: "line",
        source: "deccan-infra",
        layout: { "line-cap": "round" },
        paint: { "line-color": "#62654B", "line-width": 2.4, "line-dasharray": [5, 3] },
      });

      // DOM markers for every place (visibility toggled by year below).
      for (const place of PLACES) {
        const el = document.createElement("button");
        el.type = "button";
        el.className = "deccan-marker";
        el.dataset.placeId = place.id;
        el.dataset.instance = instanceKey;
        // MapLibre's Marker stamps its own aria-label ("Map marker") on the
        // element it is given, so the place name is (re)set after creation below.
        el.style.position = "relative";
        const dot = document.createElement("span");
        dot.className = "deccan-marker__dot";
        dot.style.setProperty("--marker-color", CATEGORY_COLORS[place.category]);
        const label = document.createElement("span");
        label.className = "deccan-marker__label";
        label.textContent = place.name;
        el.append(dot, label);
        el.addEventListener("click", (ev) => {
          ev.stopPropagation();
          selectRef.current(place);
        });
        const marker = new maplibregl.Marker({ element: el, anchor: "bottom" })
          .setLngLat(place.coordinates)
          .addTo(map);
        el.setAttribute("aria-label", `${place.name}${place.establishedYear ? ` (${place.establishedYear})` : ""}`);
        markersRef.current.set(place.id, marker);
      }
      readyRef.current = true;
      applyTemporalState(map, year, layers, selectedPlaceId);
    });

    const handleMoveEnd = () => {
      const c = map.getCenter();
      viewChangeRef.current?.([c.lng, c.lat], map.getZoom());
    };
    map.on("moveend", handleMoveEnd);

    return () => {
      resizeObserver.disconnect();
      for (const marker of markersRef.current.values()) marker.remove();
      markersRef.current.clear();
      readyRef.current = false;
      map.remove();
      mapRef.current = null;
    };
    // Initialise once; later years only update filters/markers (README §10).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---- temporal state: filters + marker visibility --------------------- */
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !readyRef.current) return;
    applyTemporalState(map, year, layers, selectedPlaceId);
  }, [year, layers, selectedPlaceId]);

  /* ---- fly to a place when asked (search / daily / list) --------------- */
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !flyTarget) return;
    if (flyTarget.placeId === "__home") {
      map.flyTo({ center: HYDERABAD_CENTER, zoom: 11, duration: 1200, essential: true });
      return;
    }
    const place = PLACES.find((p) => p.id === flyTarget.placeId);
    if (!place) return;
    map.flyTo({ center: place.coordinates, zoom: Math.max(map.getZoom(), 13), duration: 1300, essential: true });
  }, [flyTarget]);

  /* ---- controlled view (comparison sync) -------------------------------- */
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !controlledView) return;
    const c = map.getCenter();
    const dLat = Math.abs(c.lat - controlledView.center[1]);
    const dLng = Math.abs(c.lng - controlledView.center[0]);
    if (dLat > 1e-4 || dLng > 1e-4 || Math.abs(map.getZoom() - controlledView.zoom) > 0.01) {
      map.jumpTo({ center: controlledView.center, zoom: controlledView.zoom });
    }
  }, [controlledView]);

  // Inline positioning is deliberate: MapLibre stamps `position: relative`
  // on any container whose inline position is unset, which would break the
  // inset-0 sizing in compare mode (containers would lock to their
  // first-paint height). An inline absolute position is respected by it.
  return (
    <div
      ref={containerRef}
      className="absolute inset-0"
      style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0 }}
      aria-label={`Historical map of Hyderabad, ${year}`}
    />
  );
}

function applyTemporalState(map: maplibregl.Map, year: number, layers: LayerToggles, selectedPlaceId: string | null) {
  const yf = yearFilterExpression(year) as maplibregl.ExpressionSpecification;
  const era = eraForYear(year);
  const setFilter = (id: string, filter: unknown[]) => {
    if (map.getLayer(id)) map.setFilter(id, filter as maplibregl.ExpressionSpecification);
  };
  const setVisible = (ids: string[], on: boolean) => {
    for (const id of ids) {
      if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", on ? "visible" : "none");
    }
  };

  setFilter(LAYER_IDS.boundaryFill, ["==", ["get", "eraId"], era.id]);
  setFilter(LAYER_IDS.boundaryLine, ["==", ["get", "eraId"], era.id]);
  setFilter(LAYER_IDS.lakeFill, kindFilter(yf, "lake"));
  setFilter(LAYER_IDS.lakeLine, kindFilter(yf, "lake"));
  setFilter(LAYER_IDS.river, kindFilter(yf, "river"));
  setFilter(LAYER_IDS.infraRail, kindFilter(yf, "rail"));
  setFilter(LAYER_IDS.infraGeneral, kindFilter(yf, "road"));
  setFilter(LAYER_IDS.infraMetro, kindFilter(yf, "metro"));
  setFilter(LAYER_IDS.infraRing, kindFilter(yf, "ring"));

  setVisible([LAYER_IDS.lakeFill, LAYER_IDS.lakeLine, LAYER_IDS.river], layers.water);
  setVisible([LAYER_IDS.boundaryFill, LAYER_IDS.boundaryLine], layers.boundaries);
  setVisible(
    [LAYER_IDS.infraGeneral, LAYER_IDS.infraRail, LAYER_IDS.infraMetro, LAYER_IDS.infraRing],
    layers.infrastructure,
  );

  // Markers: visible only in their years and when their layer group is on.
  const container = map.getContainer();
  container.querySelectorAll<HTMLButtonElement>(".deccan-marker").forEach((el) => {
    const place = PLACES.find((p) => p.id === el.dataset.placeId);
    if (!place) return;
    const group = markerGroupForCategory(place.category);
    const groupOn =
      group === "water" ? layers.water :
      group === "infrastructure" ? layers.infrastructure :
      group === "settlements" ? layers.settlements : true;
    const temporal = isPlaceVisibleAt(place, year);
    const isSelected = place.id === selectedPlaceId;
    el.style.display = temporal && groupOn ? "" : "none";
    el.dataset.selected = isSelected ? "true" : "false";
    el.tabIndex = temporal && groupOn ? 0 : -1;
  });
}

export { LAYER_IDS };
