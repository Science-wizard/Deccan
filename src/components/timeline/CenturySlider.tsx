import type { CSSProperties } from "react";
import { MILESTONE_YEARS } from "../../data/eras";
import { MIN_YEAR, PRESENT_YEAR } from "../../lib/temporal-engine";

interface Props {
  year: number;
  onChange: (year: number) => void;
}

export default function CenturySlider({ year, onChange }: Props) {
  const pct = ((year - MIN_YEAR) / (PRESENT_YEAR - MIN_YEAR)) * 100;
  return (
    <div className="min-w-0 flex-1">
      <label htmlFor="century-slider" className="sr-only">
        Historical year slider, 1591 to present. Current year {year}.
      </label>
      <div className="relative">
        <input
          id="century-slider"
          type="range"
          className="century-slider"
          min={MIN_YEAR}
          max={PRESENT_YEAR}
          step={1}
          value={year}
          style={{ "--fill": `${pct}%` } as CSSProperties}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-valuetext={`${year}${year >= PRESENT_YEAR ? ", present" : ""}`}
        />
        {/* milestone ticks */}
        <div className="pointer-events-none absolute inset-x-0 top-[22px] h-3" aria-hidden>
          {MILESTONE_YEARS.map((y) => {
            const left = ((y - MIN_YEAR) / (PRESENT_YEAR - MIN_YEAR)) * 100;
            return (
              <span
                key={y}
                className={`absolute h-1.5 w-px ${y === year ? "bg-gold" : "bg-parchment/40"}`}
                style={{ left: `${left}%` }}
              />
            );
          })}
        </div>
      </div>
      <div className="relative mt-0.5 hidden h-4 sm:block" aria-hidden>
        {MILESTONE_YEARS.map((y) => {
          const left = ((y - MIN_YEAR) / (PRESENT_YEAR - MIN_YEAR)) * 100;
          return (
            <span
              key={y}
              className={`absolute -translate-x-1/2 font-mono text-[9px] whitespace-nowrap ${
                y === year ? "font-semibold text-gold" : "text-parchment/45"
              }`}
              style={{ left: `${left}%` }}
            >
              {y >= PRESENT_YEAR ? "Now" : y}
            </span>
          );
        })}
      </div>
    </div>
  );
}
