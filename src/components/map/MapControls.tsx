import type { LayerId } from "../../types/historical-feature";
import type { LayerToggles } from "../../hooks/useHistoricalLayers";

interface Props {
  layers: LayerToggles;
  onToggleLayer: (id: LayerId) => void;
  compareActive: boolean;
  onToggleCompare: () => void;
}

const LAYER_ROWS: { id: LayerId; label: string; hint: string }[] = [
  { id: "water", label: "Water bodies", hint: "Musi, lakes & reservoirs" },
  { id: "boundaries", label: "City extent", hint: "Interpretive era boundary" },
  { id: "infrastructure", label: "Infrastructure", hint: "Rail, metro, ring road" },
  { id: "settlements", label: "Neighbourhoods", hint: "Post-1591 urban quarters" },
];

export default function MapControls({ layers, onToggleLayer, compareActive, onToggleCompare }: Props) {
  return (
    <div className="w-56 rounded-md border border-ink/25 bg-parchment-light/95 p-3 shadow-lg backdrop-blur">
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/60">Historical layers</p>
      <ul className="mt-2 space-y-1.5">
        {LAYER_ROWS.map((row) => (
          <li key={row.id}>
            <label className="flex cursor-pointer items-start gap-2 text-[12px] leading-tight text-ink">
              <input
                type="checkbox"
                checked={layers[row.id]}
                onChange={() => onToggleLayer(row.id)}
                className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#A98A50]"
              />
              <span>
                <span className="font-semibold">{row.label}</span>
                <span className="block text-[10px] font-normal text-ink/60">{row.hint}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onToggleCompare}
        aria-pressed={compareActive}
        className={`mt-3 w-full rounded border px-2.5 py-1.5 text-[12px] font-semibold transition ${
          compareActive
            ? "border-gold bg-gold text-charcoal"
            : "border-ink/40 bg-charcoal text-parchment hover:bg-ink"
        }`}
      >
        {compareActive ? "Close comparison" : "Compare two eras"}
      </button>
      <p className="mt-2 text-[10px] leading-snug text-ink/60">
        Layers are time-aware: nothing appears before it existed.
      </p>
    </div>
  );
}
