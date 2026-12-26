import { useEffect, useState } from "react";
import type { LayerId } from "../types/historical-feature";

export type LayerToggles = Record<LayerId, boolean>;

const STORAGE_KEY = "deccan.layers.v1";
const DEFAULTS: LayerToggles = { water: true, boundaries: true, infrastructure: true, settlements: true };

function initialLayers(): LayerToggles {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LayerToggles>;
      return { ...DEFAULTS, ...parsed };
    }
  } catch {
    /* fall through */
  }
  return DEFAULTS;
}

/** Layer visibility toggles (README §3.2), persisted locally. */
export function useHistoricalLayers() {
  const [layers, setLayers] = useState<LayerToggles>(initialLayers);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(layers));
    } catch {
      /* ignore */
    }
  }, [layers]);

  const toggleLayer = (id: LayerId) => setLayers((prev) => ({ ...prev, [id]: !prev[id] }));
  return { layers, toggleLayer };
}
