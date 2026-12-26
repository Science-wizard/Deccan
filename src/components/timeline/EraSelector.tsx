import { ERAS } from "../../data/eras";
import { PRESENT_YEAR } from "../../lib/temporal-engine";
import type { HistoricalEra } from "../../types/era";

interface Props {
  activeEra: HistoricalEra;
  onSelectEra: (era: HistoricalEra) => void;
}

export default function EraSelector({ activeEra, onSelectEra }: Props) {
  return (
    <div className="flex gap-1 overflow-x-auto pb-0.5 archival-scroll" role="tablist" aria-label="Historical eras">
      {ERAS.map((era, i) => {
        const active = era.id === activeEra.id;
        return (
          <button
            key={era.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelectEra(era)}
            className={`shrink-0 rounded-full border px-2.5 py-1 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
              active
                ? "border-gold bg-gold text-charcoal"
                : "border-parchment/25 text-parchment/80 hover:border-parchment/60 hover:text-parchment"
            }`}
          >
            <span className="font-mono text-[9px] font-semibold uppercase tracking-wider opacity-75">
              Era {String(i + 1).padStart(2, "0")}
            </span>{" "}
            <span className="text-[11px] font-semibold whitespace-nowrap">{era.shortName}</span>{" "}
            <span className="font-mono text-[9px] opacity-75">
              {era.startYear}–{era.endYear >= PRESENT_YEAR ? "Now" : era.endYear}
            </span>
            <span className="sr-only">({era.startYear} to {era.endYear >= PRESENT_YEAR ? "present" : era.endYear})</span>
          </button>
        );
      })}
    </div>
  );
}

export function eraJumpYear(era: HistoricalEra): number {
  return era.endYear >= PRESENT_YEAR ? PRESENT_YEAR : era.startYear;
}
