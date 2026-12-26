import { useMemo, useState } from "react";
import { PLACES } from "../data/places";
import { searchPlaces } from "../lib/historical-utils";

/** Global historical search state (README §3.5). */
export function usePlaceSearch() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const results = useMemo(() => searchPlaces(PLACES, query), [query]);

  const clear = () => {
    setQuery("");
    setIsOpen(false);
  };

  return { query, setQuery, isOpen, setIsOpen, results, clear };
}
