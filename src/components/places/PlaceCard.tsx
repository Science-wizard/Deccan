import type { HistoricalPlace } from "../../types/place";
import { CATEGORY_COLORS, CATEGORY_LABELS } from "../../lib/category-styles";
import { formatYearLabel } from "../../lib/historical-utils";

interface Props {
  place: HistoricalPlace;
  isVisibleAtYear: boolean;
  isSelected: boolean;
  onSelect: (place: HistoricalPlace) => void;
}

export default function PlaceCard({ place, isVisibleAtYear, isSelected, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={() => onSelect(place)}
      aria-pressed={isSelected}
      className={`flex w-full items-start gap-2.5 rounded border px-2.5 py-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
        isSelected
          ? "border-gold bg-gold/15"
          : "border-ink/15 bg-parchment-light hover:border-gold/60 hover:bg-parchment"
      }`}
    >
      <span
        aria-hidden
        className="mt-1 inline-block h-2.5 w-2.5 shrink-0 rotate-45 rounded-[2px]"
        style={{ background: CATEGORY_COLORS[place.category] }}
      />
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-2">
          <span className="truncate text-[13px] font-semibold text-ink">{place.name}</span>
          <span className="shrink-0 font-mono text-[10px] font-semibold text-ink/60">
            {formatYearLabel(place)}
          </span>
        </span>
        <span className="mt-0.5 block truncate text-[11px] text-ink/65">
          {CATEGORY_LABELS[place.category]} · {place.neighbourhood}
        </span>
        {!isVisibleAtYear && (
          <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-wider text-gold">
            {place.establishedYear && place.establishedYear > 2026 ? "" : "not yet in this era"}
            {place.validUntil ? " · ended" : ""}
          </span>
        )}
      </span>
    </button>
  );
}
