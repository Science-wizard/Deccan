import { CATEGORY_COLORS, CATEGORY_LABELS } from "../../lib/category-styles";
import type { PlaceCategory } from "../../types/place";

const LEGEND_CATEGORIES: PlaceCategory[] = [
  "monument",
  "palace",
  "religious",
  "education",
  "administrative",
  "industrial",
  "transport",
  "infrastructure",
  "residential",
  "waterbody",
];

export default function MapLegend() {
  return (
    <div className="rounded-md border border-ink/25 bg-parchment-light/95 p-3 shadow-lg backdrop-blur">
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/60">Legend</p>
      <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
        {LEGEND_CATEGORIES.map((c) => (
          <li key={c} className="flex items-center gap-1.5 text-[11px] text-ink/85">
            <span
              aria-hidden
              className="inline-block h-2.5 w-2.5 shrink-0 rotate-45 rounded-[2px] border border-parchment-light"
              style={{ background: CATEGORY_COLORS[c] }}
            />
            {CATEGORY_LABELS[c]}
          </li>
        ))}
      </ul>
      <div className="mt-2.5 space-y-0.5 border-t border-ink/15 pt-2 text-[10px] leading-snug text-ink/65">
        <p><span className="mr-1 inline-block h-0 w-4 align-middle border-t-2 border-dashed border-gold" /> City extent (interpretive)</p>
        <p><span className="mr-1 inline-block h-0.5 w-4 align-middle bg-water" /> Musi &amp; lakes (interpretive)</p>
        <p><span className="mr-1 inline-block h-0.5 w-4 align-middle bg-gold" /> Metro / transport lines</p>
        <p className="pt-1 font-mono">Boundaries &amp; shorelines are schematic reconstructions, not archival survey.</p>
      </div>
    </div>
  );
}
