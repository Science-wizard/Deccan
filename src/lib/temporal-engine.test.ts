import { describe, expect, it } from "vitest";
import {
  eraForYear,
  eraIdsForRange,
  getVisibleFeatures,
  getVisiblePlaces,
  isPlaceVisibleAt,
} from "./temporal-engine";
import { dailyIndex, offsetDate } from "./date-utils";
import { searchPlaces, yearToReveal } from "./historical-utils";
import { PLACES, placeById } from "../data/places";
import { ERAS } from "../data/eras";
import { buildHistoricalGeoJSON } from "./map-engine";
import type { HistoricalFeature } from "../types/historical-feature";

const feature = (from: number, until?: number): HistoricalFeature => ({
  id: `f-${from}-${until ?? "open"}`,
  name: "test",
  category: "test",
  coordinates: [78.47, 17.36],
  validFrom: from,
  validUntil: until,
  description: "",
  sources: [],
});

describe("getVisibleFeatures", () => {
  it("shows features only inside [validFrom, validUntil]", () => {
    const features = [feature(1591), feature(1998), feature(1930, 2008)];
    expect(getVisibleFeatures(features, 1591).map((f) => f.id)).toEqual(["f-1591-open", "f-1930-2008"].filter((id) => id !== "f-1930-2008"));
    expect(getVisibleFeatures(features, 1998)).toHaveLength(3);
    expect(getVisibleFeatures(features, 2009).map((f) => f.id)).toContain("f-1998-open");
    expect(getVisibleFeatures(features, 2009).map((f) => f.id)).not.toContain("f-1930-2008");
  });
});

describe("places are never shown before they existed", () => {
  it("catalogues at least 20 researched places, each sourced and dated", () => {
    expect(PLACES.length).toBeGreaterThanOrEqual(60);
    for (const p of PLACES) {
      expect(p.establishedYear, p.id).toBeTypeOf("number");
      expect(p.sources.length, p.id).toBeGreaterThanOrEqual(1);
      expect(p.coordinates[0]).toBeGreaterThan(77.9);
      expect(p.coordinates[0]).toBeLessThan(79.1);
      expect(p.coordinates[1]).toBeGreaterThan(17.0);
      expect(p.coordinates[1]).toBeLessThan(17.8);
      expect(p.eraIds.length, p.id).toBeGreaterThanOrEqual(1);
    }
  });

  it("Charminar is present from 1591; HITEC City is not", () => {
    const charminar = placeById("charminar")!;
    const hitec = placeById("hitec-city")!;
    expect(isPlaceVisibleAt(charminar, 1591)).toBe(true);
    expect(isPlaceVisibleAt(hitec, 1591)).toBe(false);
    expect(isPlaceVisibleAt(hitec, 1997)).toBe(false);
    expect(isPlaceVisibleAt(hitec, 1998)).toBe(true);
    const y1591 = getVisiblePlaces(PLACES, 1591);
    expect(y1591.some((p) => p.id === "charminar")).toBe(true);
    expect(y1591.some((p) => p.id === "hyderabad-metro")).toBe(false);
    expect(getVisiblePlaces(PLACES, 2026).some((p) => p.id === "hyderabad-metro")).toBe(true);
  });

  it("a place can leave the map (Begumpet Airport ends in 2008)", () => {
    const begumpet = placeById("begumpet-airport")!;
    expect(isPlaceVisibleAt(begumpet, 2007)).toBe(true);
    expect(isPlaceVisibleAt(begumpet, 2009)).toBe(false);
    expect(isPlaceVisibleAt(placeById("rgia-airport")!, 2008)).toBe(true);
  });

  it("modern Hyderabad places appear only in their own era", () => {
    // Buddha Statue (1992), IKEA (2018), Durgam Cheruvu bridge (2020), Birla Mandir (1976)
    expect(isPlaceVisibleAt(placeById("buddha-statue")!, 1991)).toBe(false);
    expect(isPlaceVisibleAt(placeById("buddha-statue")!, 1992)).toBe(true);
    expect(isPlaceVisibleAt(placeById("ikea-hyderabad")!, 2017)).toBe(false);
    expect(isPlaceVisibleAt(placeById("ikea-hyderabad")!, 2018)).toBe(true);
    expect(isPlaceVisibleAt(placeById("durgam-cheruvu-bridge")!, 2019)).toBe(false);
    expect(isPlaceVisibleAt(placeById("durgam-cheruvu-bridge")!, 2020)).toBe(true);
    expect(isPlaceVisibleAt(placeById("birla-mandir")!, 1975)).toBe(false);
    expect(isPlaceVisibleAt(placeById("birla-mandir")!, 1976)).toBe(true);
    expect(isPlaceVisibleAt(placeById("iiit-hyderabad")!, 1998)).toBe(true);
    // Unique ids across the whole catalogue
    expect(new Set(PLACES.map((p) => p.id)).size).toBe(PLACES.length);
  });

  it("pre-1591 places (Golconda, Hussain Sagar) are already visible in 1591", () => {
    expect(isPlaceVisibleAt(placeById("golconda-fort")!, 1591)).toBe(true);
    expect(isPlaceVisibleAt(placeById("hussain-sagar")!, 1591)).toBe(true);
  });
});

describe("eras", () => {
  it("defines six eras covering 1591 to the present", () => {
    expect(ERAS).toHaveLength(6);
    expect(ERAS[0].startYear).toBe(1591);
    expect(ERAS[ERAS.length - 1].endYear).toBeGreaterThanOrEqual(2026);
  });

  it("maps boundary years to the right era and clamps outliers", () => {
    expect(eraForYear(1591).id).toBe("qutb-shahi");
    expect(eraForYear(1687).id).toBe("qutb-shahi");
    expect(eraForYear(1724).id).toBe("asaf-jahi");
    expect(eraForYear(1908).id).toBe("colonial");
    // Shared boundary years belong to the era that begins in them.
    expect(eraForYear(1857).id).toBe("colonial");
    expect(eraForYear(2017).id).toBe("contemporary");
    expect(eraForYear(1990).id).toBe("technology");
    expect(eraForYear(1591).startYear).toBeLessThanOrEqual(eraForYear(3000).startYear);
    expect(eraForYear(10_000).id).toBe("contemporary");
    expect(eraForYear(1200).id).toBe("qutb-shahi");
  });

  it("derives every era a long-lived place touches", () => {
    expect(eraIdsForRange(1591)).toHaveLength(6);
    expect(eraIdsForRange(2017)).toEqual(["contemporary"]);
  });
});

describe("One Place a Day is deterministic", () => {
  it("same date always yields the same index; consecutive days differ", () => {
    const d = new Date(2026, 11, 26);
    expect(dailyIndex(d, PLACES.length)).toBe(dailyIndex(new Date(d), PLACES.length));
    expect(dailyIndex(offsetDate(d, 1), PLACES.length)).not.toBe(dailyIndex(d, PLACES.length));
    expect(dailyIndex(offsetDate(d, -30), PLACES.length)).toBeGreaterThanOrEqual(0);
  });
});

describe("search & reveal", () => {
  it("finds places by name, dynasty and neighbourhood", () => {
    expect(searchPlaces(PLACES, "Charminar")[0].id).toBe("charminar");
    expect(searchPlaces(PLACES, "Qutb Shahi").some((p) => p.id === "charminar")).toBe(true);
    expect(searchPlaces(PLACES, "Secunderabad").some((p) => p.id === "secunderabad-clock-tower")).toBe(true);
    expect(searchPlaces(PLACES, "HITEC").some((p) => p.id === "hitec-city")).toBe(true);
    // Word-prefix matching: "hitec" must not match "architectural" (Charminar).
    expect(searchPlaces(PLACES, "HITEC City").some((p) => p.id === "charminar")).toBe(false);
    expect(searchPlaces(PLACES, "HITEC City").some((p) => p.id === "hitec-city")).toBe(true);
    expect(searchPlaces(PLACES, "Golconda").some((p) => p.id === "golconda-fort")).toBe(true);
    expect(searchPlaces(PLACES, "")).toEqual([]);
    expect(searchPlaces(PLACES, "zzzznope")).toEqual([]);
  });

  it("yearToReveal keeps a valid year, otherwise jumps to establishment", () => {
    const hitec = placeById("hitec-city")!;
    expect(yearToReveal(hitec, 1591)).toBe(1998);
    expect(yearToReveal(hitec, 2026)).toBe(2026);
    expect(yearToReveal(placeById("charminar")!, 2026)).toBe(2026);
  });
});

describe("map engine geojson", () => {
  it("builds six era boundaries with growing extents", () => {
    const gj = buildHistoricalGeoJSON();
    expect(gj.boundaries.features).toHaveLength(6);
    const radii = ERAS.map((e) => e.approxRadiusKm);
    expect([...radii].sort((a, b) => a - b)).toEqual(radii);
    // Metro lines never valid before 2017; Musi always present.
    const metro = gj.infrastructure.features.filter((f) => f.properties.kind === "metro");
    expect(metro.length).toBeGreaterThanOrEqual(2);
    for (const f of metro) expect(Number(f.properties.validFrom)).toBeGreaterThanOrEqual(2017);
    const river = gj.water.features.find((f) => f.properties.kind === "river");
    expect(river).toBeDefined();
    expect(Number(river!.properties.validFrom)).toBeLessThanOrEqual(1591);
    const lakes = gj.water.features.filter((f) => f.properties.kind === "lake");
    expect(lakes.map((f) => f.id)).toContain("hussain-sagar-lake");
    expect(lakes.map((f) => f.id)).toContain("osman-sagar-lake");
  });
});
