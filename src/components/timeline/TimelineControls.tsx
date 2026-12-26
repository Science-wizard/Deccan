interface Props {
  isPlaying: boolean;
  onTogglePlay: () => void;
  onPreviousEra: () => void;
  onNextEra: () => void;
  onResetPresent: () => void;
}

const btn =
  "inline-flex h-9 w-9 items-center justify-center rounded-full border border-parchment/35 text-parchment transition hover:border-gold hover:bg-gold/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold";

export default function TimelineControls({ isPlaying, onTogglePlay, onPreviousEra, onNextEra, onResetPresent }: Props) {
  return (
    <div className="flex items-center gap-1.5" role="group" aria-label="Timeline controls">
      <button
        type="button"
        className={btn}
        onClick={onPreviousEra}
        aria-label="Previous era"
        title="Previous era"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
          <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        type="button"
        className={`${btn} ${isPlaying ? "border-gold bg-gold text-charcoal" : ""}`}
        onClick={onTogglePlay}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Pause timeline" : "Play timeline from 1591"}
        title={isPlaying ? "Pause" : "Play the centuries"}
      >
        {isPlaying ? (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-4 w-4 translate-x-px" fill="currentColor" aria-hidden>
            <path d="M7 4.5v15l13-7.5-13-7.5z" />
          </svg>
        )}
      </button>
      <button type="button" className={btn} onClick={onNextEra} aria-label="Next era" title="Next era">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
          <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        type="button"
        onClick={onResetPresent}
        className="ml-1 h-9 rounded-full border border-parchment/35 px-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-parchment transition hover:border-gold hover:bg-gold/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        title="Reset to the present"
      >
        Present
      </button>
    </div>
  );
}
