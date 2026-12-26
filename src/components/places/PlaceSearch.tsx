import { useEffect, useRef } from "react";
import type { HistoricalPlace } from "../../types/place";
import { CATEGORY_COLORS } from "../../lib/category-styles";
import { formatYearLabel } from "../../lib/historical-utils";
import { isPlaceVisibleAt } from "../../lib/temporal-engine";

interface Props {
  query: string;
  results: HistoricalPlace[];
  isOpen: boolean;
  currentYear: number;
  onQueryChange: (q: string) => void;
  onOpenChange: (open: boolean) => void;
  onSelect: (place: HistoricalPlace) => void;
}

export default function PlaceSearch({
  query,
  results,
  isOpen,
  currentYear,
  onQueryChange,
  onOpenChange,
  onSelect,
}: Props) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onDocClick = (ev: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(ev.target as Node)) onOpenChange(false);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [onOpenChange]);

  const showDropdown = isOpen && query.trim().length > 0;

  return (
    <div ref={wrapRef} className="relative w-full">
      <label htmlFor="place-search" className="sr-only">
        Search historical places, dynasties, neighbourhoods and categories
      </label>
      <svg viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink/50" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
      </svg>
      <input
        ref={inputRef}
        id="place-search"
        type="search"
        value={query}
        placeholder="Search Charminar, Golconda, Nizam, Musi…"
        autoComplete="off"
        onChange={(e) => {
          onQueryChange(e.target.value);
          onOpenChange(true);
        }}
        onFocus={() => onOpenChange(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && results.length > 0) {
            onSelect(results[0]);
            onOpenChange(false);
          }
          if (e.key === "Escape") {
            onOpenChange(false);
            inputRef.current?.blur();
          }
        }}
        className="h-10 w-full rounded-md border border-ink/25 bg-parchment-light/95 pr-3 pl-9 text-[13px] text-ink shadow-lg outline-none placeholder:text-ink/45 focus:border-gold focus:ring-2 focus:ring-gold/40"
      />
      {showDropdown && (
        <div className="archival-scroll absolute top-full right-0 left-0 z-40 mt-1.5 max-h-72 overflow-y-auto rounded-md border border-ink/25 bg-parchment-light shadow-2xl" role="listbox" aria-label="Search results">
          {results.length === 0 ? (
            <p className="px-3 py-3 text-[12px] text-ink/65">
              No place matches “{query}”. Try a dynasty (Qutb Shahi, Nizam), a neighbourhood (Secunderabad, Madhapur) or a category (palace, waterbody).
            </p>
          ) : (
            <ul>
              {results.slice(0, 10).map((place) => {
                const vis = isPlaceVisibleAt(place, currentYear);
                return (
                  <li key={place.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={false}
                      onClick={() => {
                        onSelect(place);
                        onOpenChange(false);
                      }}
                      className="flex w-full items-center gap-2.5 px-3 py-2 text-left transition hover:bg-gold/12 focus-visible:bg-gold/12 focus-visible:outline-none"
                    >
                      <span aria-hidden className="h-2.5 w-2.5 shrink-0 rotate-45 rounded-[2px]" style={{ background: CATEGORY_COLORS[place.category] }} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13px] font-semibold text-ink">{place.name}</span>
                        <span className="block truncate text-[11px] text-ink/60">
                          {place.neighbourhood}
                          {place.historicalName ? ` · formerly ${place.historicalName}` : ""}
                        </span>
                      </span>
                      <span className="shrink-0 text-right">
                        <span className="block font-mono text-[10px] font-semibold text-ink/70">{formatYearLabel(place)}</span>
                        <span className={`block font-mono text-[9px] uppercase tracking-wider ${vis ? "text-olive" : "text-gold"}`}>
                          {vis ? `in ${currentYear}` : "jump to its era"}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
