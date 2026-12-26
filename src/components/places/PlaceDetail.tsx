import type { HistoricalPlace } from "../../types/place";
import { CATEGORY_COLORS, CATEGORY_LABELS } from "../../lib/category-styles";
import { formatYearLabel, eraLabelForYear } from "../../lib/historical-utils";
import { isPlaceVisibleAt } from "../../lib/temporal-engine";
import { ERAS } from "../../data/eras";

interface Props {
  place: HistoricalPlace;
  currentYear: number;
  onClose: () => void;
  onJumpToYear: (year: number) => void;
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3 py-1">
      <dt className="w-24 shrink-0 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink/55 pt-0.5">{label}</dt>
      <dd className="min-w-0 text-[12.5px] leading-relaxed text-ink/90">{children}</dd>
    </div>
  );
}

export default function PlaceDetail({ place, currentYear, onClose, onJumpToYear }: Props) {
  const visibleNow = isPlaceVisibleAt(place, currentYear);
  const [lng, lat] = place.coordinates;
  const placeEras = place.eraIds
    .map((id) => ERAS.find((e) => e.id === id))
    .filter(Boolean);

  return (
    <aside
      aria-label={`Details for ${place.name}`}
      className="rise-in absolute top-3 right-3 bottom-3 z-30 flex w-[min(360px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-md border border-ink/30 bg-parchment-light shadow-2xl"
    >
      <div className="border-b-2 border-gold/70 bg-charcoal px-4 py-3 text-parchment">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-sandstone">
              <span aria-hidden className="inline-block h-2 w-2 rotate-45 rounded-[2px]" style={{ background: CATEGORY_COLORS[place.category] }} />
              {CATEGORY_LABELS[place.category]} · {place.neighbourhood}
            </p>
            <h2 className="mt-1 font-display text-[22px] leading-tight font-semibold">{place.name}</h2>
            {place.historicalName && (
              <p className="font-display text-[13px] italic text-parchment/70">formerly {place.historicalName}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close details for ${place.name}`}
            className="shrink-0 rounded-full border border-parchment/35 p-1.5 text-parchment transition hover:border-gold hover:bg-gold/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <p className="mt-2 font-mono text-[11px] text-parchment/75">
          {formatYearLabel(place)}
          {place.validUntil ? ` – ${place.validUntil}` : ""}
          {" · "}
          {lat.toFixed(4)}° N, {lng.toFixed(4)}° E
        </p>
      </div>

      <div className="archival-scroll flex-1 overflow-y-auto px-4 py-3">
        {!visibleNow && (
          <div className="mb-3 rounded border border-gold/60 bg-gold/10 px-2.5 py-2 text-[11.5px] leading-snug text-ink">
            <span className="font-semibold">
              {place.establishedYear && place.establishedYear > currentYear
                ? `Not yet built in ${currentYear}.`
                : `No longer in this form by ${currentYear}.`}
            </span>{" "}
            This panel is showing the place across time.{" "}
            {place.establishedYear && place.establishedYear > currentYear && (
              <button
                type="button"
                className="font-semibold text-ink underline decoration-gold underline-offset-2 hover:text-gold"
                onClick={() => onJumpToYear(place.establishedYear!)}
              >
                Jump to {place.establishedYear}
              </button>
            )}
            {place.validUntil && currentYear > place.validUntil && (
              <span> It was visible until {place.validUntil}.</span>
            )}
          </div>
        )}

        <p className="font-display text-[15px] leading-relaxed text-ink italic">{place.shortDescription}</p>

        <dl className="mt-3 divide-y divide-ink/10">
          <Row label="Era">
            {placeEras.map((e) => e!.shortName).join(" · ") || eraLabelForYear(place.establishedYear ?? currentYear)}
            <span className="block font-mono text-[10px] text-ink/55">
              {place.eraIds.map((id) => ERAS.find((e) => e.id === id)).filter(Boolean).map((e) => `${e!.startYear}–${e!.endYear >= 2026 ? "present" : e!.endYear}`).join(", ")}
            </span>
          </Row>
          {place.dateNote && <Row label="Dating">{place.dateNote}</Row>}
          <Row label="History">{place.historicalDescription}</Row>
          <Row label="Significance">{place.significance}</Row>
          {place.architecture && <Row label="Architecture">{place.architecture}</Row>}
          <Row label="Today">
            {place.stillExists
              ? "The place still stands / operates at this location."
              : "The original fabric no longer survives at this site."}
            {place.validUntil ? ` Catalogued form ended ${place.validUntil}.` : ""}
          </Row>
        </dl>

        <div className="mt-4 border-t border-ink/15 pt-3">
          <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/55">Sources</h3>
          <ul className="mt-1.5 space-y-1.5">
            {place.sources.map((s, i) => (
              <li key={i} className="text-[11.5px] leading-snug text-ink/80">
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noreferrer" className="font-medium underline decoration-gold/70 underline-offset-2 hover:text-ink">
                    {s.title}
                  </a>
                ) : (
                  <span className="font-medium">{s.title}</span>
                )}
                {s.publication && <span className="block text-[10.5px] text-ink/55">{s.publication}{s.year ? ` (${s.year})` : ""}{s.author ? ` — ${s.author}` : ""}</span>}
              </li>
            ))}
          </ul>
          <p className="mt-3 font-mono text-[9px] leading-relaxed text-ink/45">
            Documented facts and interpretations are distinguished in the text above; approximate dates are marked “c.”. Map geometry is an interpretive reconstruction — see About.
          </p>
        </div>
      </div>
    </aside>
  );
}
