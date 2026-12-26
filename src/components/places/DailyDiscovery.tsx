import type { HistoricalPlace } from "../../types/place";
import { formatDayLabel } from "../../lib/date-utils";
import { formatYearLabel } from "../../lib/historical-utils";
import { CATEGORY_COLORS, CATEGORY_LABELS } from "../../lib/category-styles";

interface Props {
  place: HistoricalPlace;
  date: Date;
  offsetDays: number;
  onOffsetChange: (offset: number) => void;
  onExplore: (place: HistoricalPlace) => void;
}

/** "One Place a Day" (README §3.4) — deterministic by date, no backend. */
export default function DailyDiscovery({ place, date, offsetDays, onOffsetChange, onExplore }: Props) {
  return (
    <section aria-label="One place a day" className="rounded-md border border-ink/25 bg-charcoal/95 text-parchment shadow-lg backdrop-blur">
      <div className="flex items-center justify-between gap-2 border-b border-parchment/15 px-3.5 py-2">
        <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-sandstone">
          One place a day
        </h2>
        <span className="font-mono text-[10px] text-parchment/60">{formatDayLabel(date)}</span>
      </div>
      <div className="px-3.5 py-3">
        <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-parchment/60">
          <span aria-hidden className="inline-block h-2 w-2 rotate-45 rounded-[2px]" style={{ background: CATEGORY_COLORS[place.category] }} />
          {CATEGORY_LABELS[place.category]} · {formatYearLabel(place)} · {place.neighbourhood}
        </p>
        <h3 className="mt-1 font-display text-[19px] leading-tight font-semibold">{place.name}</h3>
        <p className="mt-1.5 line-clamp-3 text-[12px] leading-relaxed text-parchment/80">{place.shortDescription}</p>
        <p className="mt-1.5 text-[12px] leading-relaxed text-parchment/70">
          <span className="font-semibold text-sandstone">Why it matters: </span>
          {place.significance}
        </p>
        <div className="mt-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onExplore(place)}
            className="rounded bg-gold px-3 py-1.5 text-[12px] font-bold text-charcoal transition hover:bg-sandstone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-parchment"
          >
            Explore on the map
          </button>
          <span className="ml-auto flex items-center gap-1" aria-label="Browse previous discoveries">
            <button
              type="button"
              onClick={() => onOffsetChange(offsetDays - 1)}
              className="rounded border border-parchment/30 px-2 py-1 font-mono text-[11px] transition hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              title="Previous day's discovery"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => onOffsetChange(0)}
              disabled={offsetDays === 0}
              className="rounded border border-parchment/30 px-2 py-1 font-mono text-[11px] transition hover:border-gold hover:text-gold disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              title="Today's discovery"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => onOffsetChange(offsetDays + 1)}
              disabled={offsetDays >= 0}
              className="rounded border border-parchment/30 px-2 py-1 font-mono text-[11px] transition hover:border-gold hover:text-gold disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              title="Next day"
            >
              →
            </button>
          </span>
        </div>
        {offsetDays !== 0 && (
          <p className="mt-1.5 font-mono text-[9px] text-parchment/45">
            {Math.abs(offsetDays)} day{Math.abs(offsetDays) === 1 ? "" : "s"} ago
          </p>
        )}
      </div>
    </section>
  );
}
