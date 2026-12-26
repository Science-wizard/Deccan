import { HISTORICAL_EVENTS } from "../../data/historical-events";

interface Props {
  year: number;
  onJumpToYear: (year: number) => void;
}

/** Nearest milestone to the selected year, plus a jumpable strip. */
export default function TimelineMilestones({ year, onJumpToYear }: Props) {
  const nearest = HISTORICAL_EVENTS.reduce((best, ev) =>
    Math.abs(ev.year - year) < Math.abs(best.year - year) ? ev : best,
  HISTORICAL_EVENTS[0]);

  return (
    <div className="flex min-w-0 items-center gap-3">
      <p className="hidden min-w-0 flex-1 truncate text-[11px] leading-snug text-parchment/65 lg:block" title={`${nearest.title} — ${nearest.detail}`}>
        <span className="font-mono font-semibold text-gold">{nearest.year}</span>{" "}
        <span className="font-semibold text-parchment/90">{nearest.title}.</span>{" "}
        <span className="text-parchment/60">{nearest.detail}</span>
      </p>
      <div className="hidden items-center gap-1 md:flex" aria-label="Timeline milestones">
        {HISTORICAL_EVENTS.slice(0, 8).map((ev) => (
          <button
            key={`${ev.year}-${ev.title}`}
            type="button"
            onClick={() => onJumpToYear(ev.year)}
            title={`${ev.year} — ${ev.title}`}
            aria-label={`Jump to ${ev.year}: ${ev.title}`}
            className={`h-1.5 w-1.5 rounded-full transition ${
              Math.abs(ev.year - year) <= 2 ? "bg-gold" : "bg-parchment/35 hover:bg-parchment/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
