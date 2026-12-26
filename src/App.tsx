import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import HistoricalMap, { type FlyTarget } from "./components/map/HistoricalMap";
import MapControls from "./components/map/MapControls";
import MapLegend from "./components/map/MapLegend";
import CenturySlider from "./components/timeline/CenturySlider";
import EraSelector, { eraJumpYear } from "./components/timeline/EraSelector";
import TimelineControls from "./components/timeline/TimelineControls";
import TimelineMilestones from "./components/timeline/TimelineMilestones";
import PlaceDetail from "./components/places/PlaceDetail";
import PlaceCard from "./components/places/PlaceCard";
import PlaceSearch from "./components/places/PlaceSearch";
import DailyDiscovery from "./components/places/DailyDiscovery";
import EraComparison from "./components/comparison/EraComparison";
import { useHistoricalTime } from "./hooks/useHistoricalTime";
import { useHistoricalLayers } from "./hooks/useHistoricalLayers";
import { usePlaceSearch } from "./hooks/usePlaceSearch";
import { PLACES, placeById } from "./data/places";
import { ERAS } from "./data/eras";
import { HISTORICAL_EVENTS } from "./data/historical-events";
import {
  PRESENT_YEAR,
  eraForYear,
  getVisiblePlaces,
  isPlaceVisibleAt,
  nextEra,
  previousEra,
} from "./lib/temporal-engine";
import { yearToReveal } from "./lib/historical-utils";
import { dailyIndex, offsetDate } from "./lib/date-utils";
import { HYDERABAD_CENTER } from "./lib/map-engine";
import type { HistoricalPlace } from "./types/place";

const SELECTED_KEY = "deccan.selected.v1";

function initialSelectedId(): string | null {
  try {
    const id = localStorage.getItem(SELECTED_KEY);
    if (id && placeById(id)) return id;
  } catch {
    /* ignore */
  }
  return null;
}

export default function App() {
  const { year, setYear, isPlaying, togglePlay, stop } = useHistoricalTime();
  const { layers, toggleLayer } = useHistoricalLayers();
  const search = usePlaceSearch();

  const [selectedId, setSelectedId] = useState<string | null>(initialSelectedId);
  const [flyTarget, setFlyTarget] = useState<FlyTarget | null>(null);
  const flyNonce = useRef(0);
  const [compareOpen, setCompareOpen] = useState(false);
  const [placesOpen, setPlacesOpen] = useState(false);
  const [showAllPlaces, setShowAllPlaces] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [controlsOpen, setControlsOpen] = useState(() => typeof window === "undefined" || window.innerWidth >= 900);
  const [dailyOffset, setDailyOffset] = useState(0);
  const [timelineFlash, setTimelineFlash] = useState(0);
  const [view, setView] = useState<{ center: [number, number]; zoom: number }>({
    center: HYDERABAD_CENTER,
    zoom: 10.5,
  });

  const era = eraForYear(year);
  const selectedPlace: HistoricalPlace | null = selectedId ? (placeById(selectedId) ?? null) : null;
  const visibleNow = useMemo(() => getVisiblePlaces(PLACES, year), [year]);
  const dailyPlace = useMemo(() => {
    const date = offsetDate(new Date(), dailyOffset);
    return PLACES[dailyIndex(date, PLACES.length)];
  }, [dailyOffset]);
  const dailyDate = offsetDate(new Date(), dailyOffset);

  useEffect(() => {
    try {
      if (selectedId) localStorage.setItem(SELECTED_KEY, selectedId);
      else localStorage.removeItem(SELECTED_KEY);
    } catch {
      /* ignore */
    }
  }, [selectedId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (aboutOpen) setAboutOpen(false);
        else if (placesOpen) setPlacesOpen(false);
        else if (selectedId) setSelectedId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aboutOpen, placesOpen, selectedId]);

  /** Select a place; optionally jump the timeline to an era where it
   *  exists and fly the camera to it (search / daily / list behaviour). */
  const selectPlace = useCallback(
    (place: HistoricalPlace, opts: { fly?: boolean; reveal?: boolean } = {}) => {
      stop();
      if (opts.reveal) setYear(yearToReveal(place, year));
      setSelectedId(place.id);
      if (opts.fly) {
        flyNonce.current += 1;
        setFlyTarget({ placeId: place.id, nonce: flyNonce.current });
      }
    },
    [setYear, stop, year],
  );

  const handleMapSelect = useCallback(
    (place: HistoricalPlace) => selectPlace(place, { fly: false, reveal: false }),
    [selectPlace],
  );

  const goHome = useCallback(() => {
    stop();
    setCompareOpen(false);
    setPlacesOpen(false);
    setAboutOpen(false);
    setSelectedId(null);
    setYear(PRESENT_YEAR);
    flyNonce.current += 1;
    setFlyTarget({ placeId: "__home", nonce: flyNonce.current });
  }, [setYear, stop]);

  const focusTimeline = useCallback(() => {
    setTimelineFlash((n) => n + 1);
    document.getElementById("century-slider")?.focus({ preventScroll: true });
  }, []);

  const jumpToYear = useCallback(
    (y: number) => {
      stop();
      setYear(y);
    },
    [setYear, stop],
  );

  const placesForList = useMemo(() => {
    const list = showAllPlaces ? [...PLACES] : [...PLACES.filter((p) => isPlaceVisibleAt(p, year))];
    return list.sort((a, b) => (a.establishedYear ?? 9999) - (b.establishedYear ?? 9999));
  }, [showAllPlaces, year]);

  const navBtn = (active: boolean) =>
    `rounded-full px-3 py-1.5 text-[13px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
      active ? "bg-gold text-charcoal" : "text-parchment/80 hover:bg-parchment/10 hover:text-parchment"
    }`;

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-charcoal">
      {/* ================= Header ================= */}
      <header className="z-40 flex h-14 shrink-0 items-center gap-3 border-b border-parchment/15 bg-charcoal px-3 text-parchment sm:px-5">
        <button type="button" onClick={goHome} className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded" aria-label="Deccan — back to the present-day map">
          <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full border-2 border-gold">
            <svg viewBox="0 0 36 36" className="h-5 w-5" fill="none" stroke="#A98A50" strokeWidth="1.6" aria-hidden>
              <circle cx="18" cy="18" r="12" />
              <path d="M18 6v24M6 18h24" strokeWidth="1.2" />
              <circle cx="18" cy="18" r="2.5" fill="#A98A50" stroke="none" />
            </svg>
          </span>
          <span className="text-left leading-none">
            <span className="block font-display text-[19px] font-bold tracking-tight">Deccan</span>
            <span className="mt-0.5 hidden font-mono text-[8.5px] uppercase tracking-[0.22em] text-parchment/55 sm:block">
              Hyderabad · four centuries
            </span>
          </span>
        </button>

        <nav aria-label="Primary" className="ml-auto flex items-center gap-1">
          <button type="button" className={navBtn(!compareOpen && !placesOpen && !aboutOpen)} onClick={goHome}>
            Explore
          </button>
          <button type="button" className={navBtn(false)} onClick={focusTimeline}>
            Timeline
          </button>
          <button
            type="button"
            className={navBtn(placesOpen)}
            aria-pressed={placesOpen}
            onClick={() => {
              setPlacesOpen((v) => !v);
              setAboutOpen(false);
            }}
          >
            Places
          </button>
          <button
            type="button"
            className={navBtn(aboutOpen)}
            aria-pressed={aboutOpen}
            onClick={() => {
              setAboutOpen((v) => !v);
              setPlacesOpen(false);
            }}
          >
            About
          </button>
        </nav>
        <span className="ml-2 hidden font-mono text-[10px] text-parchment/45 xl:block" aria-hidden>
          1591 — present
        </span>
      </header>

      {/* ================= Main canvas ================= */}
      <main className="relative min-h-0 flex-1 bg-parchment">
        <HistoricalMap
          year={year}
          layers={layers}
          selectedPlaceId={selectedId}
          onSelectPlace={handleMapSelect}
          flyTarget={flyTarget}
          initialCenter={view.center}
          initialZoom={view.zoom}
          onViewChange={(center, zoom) => setView({ center, zoom })}
        />

        {compareOpen && (
          <EraComparison
            layers={layers}
            selectedPlaceId={selectedId}
            onSelectPlace={(p) => selectPlace(p, { fly: false, reveal: false })}
            onClose={() => setCompareOpen(false)}
          />
        )}

        {/* Left column: search + daily / places list */}
        {!compareOpen && (
          <div className="pointer-events-none absolute top-3 left-3 z-20 flex max-h-[calc(100%-1.5rem)] w-[min(330px,calc(100vw-1.5rem))] flex-col gap-2.5">
            <div className="pointer-events-auto">
              <PlaceSearch
                query={search.query}
                results={search.results}
                isOpen={search.isOpen}
                currentYear={year}
                onQueryChange={search.setQuery}
                onOpenChange={search.setIsOpen}
                onSelect={(p) => selectPlace(p, { fly: true, reveal: true })}
              />
            </div>

            {placesOpen ? (
              <section
                aria-label="All places"
                className="pointer-events-auto flex min-h-0 flex-1 flex-col overflow-hidden rounded-md border border-ink/25 bg-parchment-light/97 shadow-lg backdrop-blur"
              >
                <div className="flex items-center justify-between gap-2 border-b border-ink/15 px-3 py-2">
                  <h2 className="text-[13px] font-bold text-ink">
                    Places <span className="font-mono text-[10px] font-normal text-ink/55">({placesForList.length} of {PLACES.length})</span>
                  </h2>
                  <label className="flex cursor-pointer items-center gap-1.5 text-[11px] font-medium text-ink/75">
                    <input
                      type="checkbox"
                      checked={showAllPlaces}
                      onChange={(e) => setShowAllPlaces(e.target.checked)}
                      className="h-3.5 w-3.5 accent-[#A98A50]"
                    />
                    All eras
                  </label>
                </div>
                <p className="px-3 pt-2 text-[11px] leading-snug text-ink/60">
                  {showAllPlaces
                    ? "Every catalogued place. Selecting one jumps the timeline to a year when it existed."
                    : `Visible in ${year} (${visibleNow.length} places). Tick “All eras” to browse the full catalogue.`}
                </p>
                <div className="archival-scroll min-h-0 flex-1 space-y-1.5 overflow-y-auto p-2.5">
                  {placesForList.map((place) => (
                    <PlaceCard
                      key={place.id}
                      place={place}
                      isVisibleAtYear={isPlaceVisibleAt(place, year)}
                      isSelected={place.id === selectedId}
                      onSelect={(p) => selectPlace(p, { fly: true, reveal: true })}
                    />
                  ))}
                </div>
              </section>
            ) : (
              <div className="pointer-events-auto hidden lg:block">
                <DailyDiscovery
                  place={dailyPlace}
                  date={dailyDate}
                  offsetDays={dailyOffset}
                  onOffsetChange={setDailyOffset}
                  onExplore={(p) => selectPlace(p, { fly: true, reveal: true })}
                />
              </div>
            )}
          </div>
        )}

        {/* Right controls */}
        {!compareOpen && (
          <div className="absolute top-3 right-3 z-20 flex flex-col items-end gap-2">
            <button
              type="button"
              onClick={() => setControlsOpen((v) => !v)}
              aria-expanded={controlsOpen}
              className="rounded-md border border-ink/25 bg-parchment-light/95 px-3 py-1.5 font-mono text-[11px] font-semibold text-ink shadow-lg backdrop-blur transition hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {controlsOpen ? "Layers ▴" : "Layers ▾"}
            </button>
            {controlsOpen && (
              <div className="flex flex-col gap-2">
                <MapControls
                  layers={layers}
                  onToggleLayer={toggleLayer}
                  compareActive={compareOpen}
                  onToggleCompare={() => setCompareOpen((v) => !v)}
                />
                <div className="hidden md:block">
                  <MapLegend />
                </div>
              </div>
            )}
          </div>
        )}

        {selectedPlace && (
          <PlaceDetail
            place={selectedPlace}
            currentYear={year}
            onClose={() => setSelectedId(null)}
            onJumpToYear={(y) => jumpToYear(y)}
          />
        )}

        {/* Era caption (bottom-left above timeline) */}
        {!compareOpen && (
          <div className="pointer-events-none absolute bottom-3 left-3 z-10 hidden max-w-sm md:block" aria-hidden>
            <p className="rounded border border-ink/20 bg-parchment-light/85 px-2.5 py-1.5 font-mono text-[10px] leading-snug text-ink/70 shadow backdrop-blur">
              <span className="font-semibold text-ink">{era.shortName}</span> · {era.startYear}–{era.endYear >= PRESENT_YEAR ? "present" : era.endYear}
              {" · "}{visibleNow.length} places shown in {year}
            </p>
          </div>
        )}
      </main>

      {/* ================= Timeline ================= */}
      <footer
        key={`timeline-${timelineFlash}`}
        className={`z-30 shrink-0 border-t-2 bg-charcoal text-parchment ${timelineFlash > 0 ? "timeline-flash" : ""}`}
        style={{ borderTopColor: era.visualTheme }}
        aria-label="Historical timeline"
      >
        <div className="px-3 pt-2 sm:px-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <TimelineControls
              isPlaying={isPlaying}
              onTogglePlay={togglePlay}
              onPreviousEra={() => jumpToYear(previousEra(year).startYear >= PRESENT_YEAR ? PRESENT_YEAR : previousEra(year).startYear)}
              onNextEra={() => jumpToYear(eraJumpYear(nextEra(year)))}
              onResetPresent={() => jumpToYear(PRESENT_YEAR)}
            />
            <div className="flex items-baseline gap-2.5" aria-live="polite">
              <span className="font-display text-[26px] leading-none font-bold text-parchment tabular-nums">
                {year >= PRESENT_YEAR ? "Present" : year}
              </span>
              <span className="hidden font-mono text-[10px] text-parchment/50 sm:inline tabular-nums">{year}</span>
              <span className="border-l border-parchment/20 pl-2.5">
                <span className="block font-display text-[14px] leading-tight font-semibold" style={{ color: era.visualTheme === "#39382F" ? "#E9DFC9" : undefined }}>
                  <span className="text-gold">{era.name}</span>
                </span>
                <span className="block font-mono text-[9px] uppercase tracking-wider text-parchment/55">
                  {era.startYear} – {era.endYear >= PRESENT_YEAR ? "Present" : era.endYear} · {visibleNow.length} places
                </span>
              </span>
            </div>
          </div>

          <div className="mt-1.5">
            <EraSelector activeEra={era} onSelectEra={(e) => jumpToYear(eraJumpYear(e))} />
          </div>

          <div className="mt-1.5 flex items-start gap-4">
            <CenturySlider year={year} onChange={(y) => { stop(); setYear(y); }} />
          </div>

          <div className="flex items-center gap-4 pb-2">
            <p className="hidden min-w-0 flex-[2] truncate text-[11px] leading-snug text-parchment/60 md:block" title={era.description}>
              {era.description}
            </p>
            <div className="min-w-0 flex-1 md:flex-[3]">
              <TimelineMilestones year={year} onJumpToYear={jumpToYear} />
            </div>
          </div>
        </div>
      </footer>

      {/* ================= About ================= */}
      {aboutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3" role="dialog" aria-modal="true" aria-labelledby="about-title">
          <button type="button" aria-label="Close about" className="absolute inset-0 bg-charcoal/70" onClick={() => setAboutOpen(false)} />
          <div className="archival-scroll rise-in relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-md border border-gold/50 bg-parchment-light shadow-2xl">
            <div className="sticky top-0 flex items-start justify-between border-b-2 border-gold/70 bg-charcoal px-5 py-3.5 text-parchment">
              <div>
                <h2 id="about-title" className="font-display text-[22px] font-semibold">About Deccan</h2>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-parchment/60">One city · Four centuries · Countless layers</p>
              </div>
              <button
                type="button"
                onClick={() => setAboutOpen(false)}
                aria-label="Close about panel"
                className="rounded-full border border-parchment/35 p-1.5 transition hover:border-gold hover:bg-gold/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="space-y-4 px-5 py-4 text-[13.5px] leading-relaxed text-ink/90">
              <p>
                <strong>Deccan</strong> reconstructs Hyderabad across four centuries — from its founding under
                Muhammad Quli Qutb Shah in <strong>1591</strong> to the contemporary metropolis — as a living map.
                Drag the century slider and the city transforms: boundaries swell, the Musi and its reservoirs
                appear, railways and then the Metro arrive, and places emerge only in the years they existed.
              </p>

              <section>
                <h3 className="font-display text-[16px] font-semibold text-ink">How to explore</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-5">
                  <li><b>Timeline</b> — scrub continuously from 1591 to the present, press play, or jump era to era. Ten milestones (1591, 1724, 1857, 1908, 1948, 1956, 1990, 2000, 2017, present) are marked on the slider.</li>
                  <li><b>Markers</b> — {PLACES.length} catalogued places, each visible only within its documented lifetime. Click one for its history, significance, architecture and sources.</li>
                  <li><b>Search</b> — by place, historical name, dynasty, era, neighbourhood or category (“Nizam”, “Secunderabad”, “waterbody”). Selecting a result jumps the timeline to a year when the place exists.</li>
                  <li><b>One Place a Day</b> — a deterministic daily discovery (no backend); step back through previous days.</li>
                  <li><b>Compare two eras</b> — split-screen, camera-synced maps (e.g. 1591 vs the present) with place and infrastructure counts.</li>
                </ul>
              </section>

              <section>
                <h3 className="font-display text-[16px] font-semibold text-ink">Historical accuracy &amp; its limits</h3>
                <p className="mt-1.5">
                  Places carry an establishment year, era visibility, a dating note and source references
                  (Archaeological Survey of India, Telangana State Archives &amp; Heritage Department, HMDA,
                  Census of India). Where dates are uncertain they are marked “c.” with an explanation rather
                  than false precision — e.g. Golconda&apos;s pre-Qutb Shahi origins, or Madhapur&apos;s gradual 1990s transformation.
                </p>
                <p className="mt-2 rounded border border-gold/60 bg-gold/10 px-3 py-2 text-[12.5px]">
                  <b>Interpretive reconstructions:</b> city-boundary circles, lake shorelines, the Musi&apos;s course
                  and transport alignments are schematic aids drawn from the modern landscape. They are{" "}
                  <i>not</i> archival survey reconstructions and are labelled as such on the map and in the legend.
                  Base-map tiles are modern (CARTO/OSM) and serve only as a geographic reference.
                </p>
                <p className="mt-2">
                  Coordinates are the modern site locations of each place. Begumpet Airport is shown only while it
                  operated as Hyderabad&apos;s airport (1930s–2008): a place can leave the map as well as join it.
                </p>
              </section>

              <section>
                <h3 className="font-display text-[16px] font-semibold text-ink">The six eras</h3>
                <ul className="mt-1.5 space-y-1.5">
                  {ERAS.map((e, i) => (
                    <li key={e.id} className="flex gap-2.5">
                      <span aria-hidden className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-[2px]" style={{ background: e.visualTheme }} />
                      <span>
                        <b>Era {String(i + 1).padStart(2, "0")} — {e.name}</b>{" "}
                        <span className="font-mono text-[11px] text-ink/60">({e.startYear}–{e.endYear >= PRESENT_YEAR ? "present" : e.endYear})</span>
                        <span className="block text-[12.5px] text-ink/75">{e.description}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="font-display text-[16px] font-semibold text-ink">Milestones</h3>
                <ul className="mt-1.5 grid gap-x-4 gap-y-1 sm:grid-cols-2">
                  {HISTORICAL_EVENTS.map((ev) => (
                    <li key={`${ev.year}-${ev.title}`} className="text-[12.5px]">
                      <span className="font-mono font-semibold text-gold">{ev.year}</span> — <b>{ev.title}.</b>{" "}
                      <span className="text-ink/70">{ev.detail}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="border-t border-ink/15 pt-3 font-mono text-[10.5px] leading-relaxed text-ink/60">
                <p>
                  Live site:{" "}
                  <a
                    href="https://science-wizard.github.io/Deccan/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-gold underline decoration-gold/60 underline-offset-2 hover:text-ink"
                  >
                    science-wizard.github.io/Deccan
                  </a>
                  <br />
                  Source:{" "}
                  <a
                    href="https://github.com/Science-wizard/Deccan"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-gold underline decoration-gold/60 underline-offset-2 hover:text-ink"
                  >
                    github.com/Science-wizard/Deccan
                  </a>
                </p>
                <p className="mt-2">
                  Built with React, TypeScript, Tailwind CSS and MapLibre GL. No backend: data is bundled locally;
                  only your timeline year, layer choices and last-viewed place are kept in this browser
                  (localStorage). Map © OpenStreetMap contributors, © CARTO.
                </p>
                <p className="mt-1">Explore the city beneath the city.</p>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
