import { useCallback, useEffect, useRef, useState } from "react";
import { MIN_YEAR, PRESENT_YEAR } from "../lib/temporal-engine";

const STORAGE_KEY = "deccan.year.v1";

function initialYear(): number {
  try {
    const saved = Number(localStorage.getItem(STORAGE_KEY));
    if (Number.isFinite(saved) && saved >= MIN_YEAR && saved <= PRESENT_YEAR) return Math.round(saved);
  } catch {
    /* storage unavailable (privacy mode) — fall through to present */
  }
  return PRESENT_YEAR;
}

/**
 * The century-slider state. `playing` advances the year continuously
 * (about 2.5 years per tick, ~60fps-independent via interval) until it
 * reaches the present, where it stops and un-checks itself. The map is
 * never reinitialised — only filters/markers update.
 */
export function useHistoricalTime() {
  const [year, setYearState] = useState<number>(initialYear);
  const [isPlaying, setIsPlaying] = useState(false);
  const timer = useRef<number | null>(null);

  const setYear = useCallback((y: number) => {
    setYearState(Math.min(PRESENT_YEAR, Math.max(MIN_YEAR, Math.round(y))));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(year));
    } catch {
      /* ignore */
    }
  }, [year]);

  useEffect(() => {
    if (!isPlaying) return;
    timer.current = window.setInterval(() => {
      setYearState((prev) => Math.min(PRESENT_YEAR, prev + 3));
    }, 70);
    return () => {
      if (timer.current !== null) window.clearInterval(timer.current);
    };
  }, [isPlaying]);

  // Stop (and un-check) once the present is reached.
  useEffect(() => {
    if (isPlaying && year >= PRESENT_YEAR) setIsPlaying(false);
  }, [isPlaying, year]);

  const togglePlay = useCallback(() => {
    // Restart from 1591 when pressing play at the present.
    if (!isPlaying && year >= PRESENT_YEAR) setYearState(MIN_YEAR);
    setIsPlaying(!isPlaying);
  }, [isPlaying, year]);

  const stop = useCallback(() => setIsPlaying(false), []);

  return { year, setYear, isPlaying, togglePlay, stop };
}
