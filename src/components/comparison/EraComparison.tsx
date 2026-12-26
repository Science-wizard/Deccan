import { useMemo, useRef, useState } from "react";
import HistoricalMap, { type ControlledView } from "../map/HistoricalMap";
import { ERAS } from "../../data/eras";
import { PLACES } from "../../data/places";
import { LAYER_FEATURES } from "../../data/historical-layers";
import { PRESENT_YEAR, getVisiblePlaces, isVisibleAtYear } from "../../lib/temporal-engine";
import type { HistoricalEra } from "../../types/era";
import type { HistoricalPlace } from "../../types/place";
import type { LayerToggles } from "../../hooks/useHistoricalLayers";

interface Props {
  layers: LayerToggles;
  selectedPlaceId: string | null;
  onSelectPlace: (place: HistoricalPlace) => void;
  onClose: () => void;
}

/** Both sides start from the same city overview so the comparison reads
 *  at a glance, whatever the main map was showing when it was opened. */
const COMPARE_CENTER: [number, number] = [78.455, 17.39];
const COMPARE_ZOOM = 10.5;

function representativeYear(era: HistoricalEra): number {
  return era.endYear >= PRESENT_YEAR ? PRESENT_YEAR : era.startYear;
}

function SideStats({ era }: { era: HistoricalEra }) {
  const year = representativeYear(era);
  const places = getVisiblePlaces(PLACES, year);
  const infra = LAYER_FEATURES.filter(
    (f) => f.layer === "infrastructure" && isVisibleAtYear(f.validFrom, f.validUntil, year),
  );
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 font-mono text-[10px] text-parchment/75">
      <span><b className="text-parchment">{places.length}</b> places</span>
      <span><b className="text-parchment">{infra.length}</b> infrastructure features</span>
      <span>extent ≈ <b className="text-parchment">{era.approxRadiusKm} km</b> radius</span>
      <span className="hidden sm:inline">year shown: <b className="text-gold">{year >= PRESENT_YEAR ? "Present" : year}</b></span>
    </div>
  );
}

export default function EraComparison({ layers, selectedPlaceId, onSelectPlace, onClose }: Props) {
  const [eraA, setEraA] = useState<HistoricalEra>(ERAS[0]);
  const [eraB, setEraB] = useState<HistoricalEra>(ERAS[ERAS.length - 1]);
  const [sync, setSync] = useState<{ center: [number, number]; zoom: number; origin: "A" | "B"; nonce: number } | null>(null);
  const syncNonce = useRef(0);

  const yearA = representativeYear(eraA);
  const yearB = representativeYear(eraB);

  const viewForA: ControlledView | null = useMemo(
    () => (sync && sync.origin === "B" ? { center: sync.center, zoom: sync.zoom, nonce: sync.nonce } : null),
    [sync],
  );
  const viewForB: ControlledView | null = useMemo(
    () => (sync && sync.origin === "A" ? { center: sync.center, zoom: sync.zoom, nonce: sync.nonce } : null),
    [sync],
  );

  const handleView = (origin: "A" | "B") => (center: [number, number], zoom: number) => {
    setSync((prev) => {
      if (
        prev &&
        Math.abs(prev.center[0] - center[0]) < 1e-4 &&
        Math.abs(prev.center[1] - center[1]) < 1e-4 &&
        Math.abs(prev.zoom - zoom) < 0.01
      ) {
        return prev;
      }
      syncNonce.current += 1;
      return { center, zoom, origin, nonce: syncNonce.current };
    });
  };

  const onlyInA = useMemo(() => {
    const inB = new Set(getVisiblePlaces(PLACES, yearB).map((p) => p.id));
    return getVisiblePlaces(PLACES, yearA).filter((p) => !inB.has(p.id)).length;
  }, [yearA, yearB]);
  const onlyInB = useMemo(() => {
    const inA = new Set(getVisiblePlaces(PLACES, yearA).map((p) => p.id));
    return getVisiblePlaces(PLACES, yearB).filter((p) => !inA.has(p.id)).length;
  }, [yearA, yearB]);

  const eraSelect = (value: HistoricalEra, onChange: (e: HistoricalEra) => void, label: string) => (
    <label className="flex items-center gap-2 text-[12px] font-semibold text-parchment">
      {label}
      <select
        value={value.id}
        onChange={(e) => {
          const found = ERAS.find((x) => x.id === e.target.value);
          if (found) onChange(found);
        }}
        className="rounded border border-parchment/35 bg-charcoal px-2 py-1.5 font-sans text-[12px] text-parchment focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        aria-label={`${label} era`}
      >
        {ERAS.map((era) => (
          <option key={era.id} value={era.id}>
            {era.name} ({era.startYear}–{era.endYear >= PRESENT_YEAR ? "present" : era.endYear})
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <div className="absolute inset-0 z-20 flex flex-col overflow-hidden bg-charcoal" role="region" aria-label="Compare two eras">
      <div className="flex flex-wrap items-center gap-3 border-b border-parchment/15 bg-ink px-4 py-2.5">
        <h2 className="font-display text-[16px] font-semibold text-parchment">Compare two eras</h2>
        {eraSelect(eraA, setEraA, "Left")}
        <span className="font-display italic text-gold">vs</span>
        {eraSelect(eraB, setEraB, "Right")}
        <span className="hidden font-mono text-[10px] text-parchment/55 xl:inline">
          {onlyInA} places only in the left era · {onlyInB} only in the right · maps are synced — drag either one
        </span>
        <button
          type="button"
          onClick={onClose}
          className="ml-auto rounded border border-parchment/35 px-3 py-1.5 text-[12px] font-semibold text-parchment transition hover:border-gold hover:bg-gold/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          Back to explore
        </button>
      </div>

      {/* Plain flex halves with absolutely-positioned map wrappers: the
          sized areas are definite from first paint, so neither map has
          to guess its height while the layout settles. */}
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        {([
          { key: "A" as const, era: eraA, year: yearA, view: viewForA },
          { key: "B" as const, era: eraB, year: yearB, view: viewForB },
        ]).map((side) => (
          <section key={side.key} aria-label={`${side.era.name} map`} className="relative min-h-0 min-w-0 flex-1 overflow-hidden border-parchment/15 odd:border-b md:odd:border-r md:odd:border-b-0">
            <div className="absolute inset-0">
              <HistoricalMap
                instanceKey={`compare-${side.key}`}
                year={side.year}
                layers={layers}
                selectedPlaceId={selectedPlaceId}
                onSelectPlace={onSelectPlace}
                flyTarget={null}
                initialCenter={COMPARE_CENTER}
                initialZoom={COMPARE_ZOOM}
                onViewChange={handleView(side.key)}
                controlledView={side.view}
              />
            </div>
            <div className="pointer-events-none absolute top-2 left-2 z-10 max-w-[calc(100%-1rem)] rounded border border-parchment/25 bg-charcoal/90 px-2.5 py-1.5 shadow-lg">
              <p className="font-display text-[14px] leading-tight font-semibold whitespace-nowrap text-parchment">
                <span className="mr-1.5 inline-block h-2.5 w-2.5 align-middle" style={{ background: side.era.visualTheme }} aria-hidden />
                {side.era.shortName}
                <span className="ml-2 font-mono text-[10px] font-normal text-gold">
                  {side.year >= PRESENT_YEAR ? "Present" : side.year} · {side.era.startYear}–{side.era.endYear >= PRESENT_YEAR ? "present" : side.era.endYear}
                </span>
              </p>
            </div>
            <div className="absolute inset-x-0 bottom-0 z-10 border-t border-parchment/15 bg-ink/95 px-3 py-1.5">
              <SideStats era={side.era} />
            </div>
          </section>
        ))}
      </div>
      <p className="truncate border-t border-parchment/15 bg-ink px-4 py-1.5 font-mono text-[9.5px] leading-snug text-parchment/50" title="Left map shows the era's opening year; the present day is shown for Contemporary Hyderabad. City extents are interpretive reconstructions.">
        Each side shows its era&apos;s opening year (present day for Contemporary). Extents are interpretive reconstructions.
      </p>
    </div>
  );
}
