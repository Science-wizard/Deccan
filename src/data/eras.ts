import type { HistoricalEra } from "../types/era";

/**
 * The six historical periods (README §2). `endYear` of the last era is
 * the present (2026). `approxRadiusKm` is an interpretive radius for the
 * built-up extent around Charminar — a schematic reconstruction for
 * orientation, not an archival boundary (see About).
 */
export const ERAS: HistoricalEra[] = [
  {
    id: "qutb-shahi",
    name: "Qutb Shahi Hyderabad",
    shortName: "Qutb Shahi",
    startYear: 1591,
    endYear: 1687,
    description:
      "The foundation of Hyderabad. Muhammad Quli Qutb Shah establishes the new city on the Musi in 1591 and raises Charminar at its centre; Golconda's court, markets and mosques shape a compact court-city.",
    visualTheme: "#8A6D3B",
    visibleLayers: ["water", "boundaries", "settlements"],
    approxRadiusKm: 2.2,
  },
  {
    id: "asaf-jahi",
    name: "Asaf Jahi Hyderabad",
    shortName: "Asaf Jahi",
    startYear: 1724,
    endYear: 1857,
    description:
      "Hyderabad becomes a princely capital. Under the first Nizams the old city densifies around Charminar while palaces such as Chowmahalla rise to the south — court culture made stone.",
    visualTheme: "#62654B",
    visibleLayers: ["water", "boundaries", "settlements", "infrastructure"],
    approxRadiusKm: 3.6,
  },
  {
    id: "colonial",
    name: "Colonial Hyderabad",
    shortName: "Colonial",
    startYear: 1857,
    endYear: 1947,
    description:
      "A princely state under British paramountcy. The Residency, Secunderabad cantonment, railways and new institutions remake the city; after the 1908 Musi floods, Osman Sagar and Himayat Sagar promise water security.",
    visualTheme: "#5B6B73",
    visibleLayers: ["water", "boundaries", "settlements", "infrastructure"],
    approxRadiusKm: 6.5,
  },
  {
    id: "integration",
    name: "Hyderabad's Integration",
    shortName: "Integration",
    startYear: 1948,
    endYear: 1990,
    description:
      "A princely state joins the Indian Union in 1948. Andhra Pradesh is formed in 1956; secretariat, universities, BHEL and ECIL carry the city well beyond its old walls.",
    visualTheme: "#4F7070",
    visibleLayers: ["water", "boundaries", "settlements", "infrastructure"],
    approxRadiusKm: 11,
  },
  {
    id: "technology",
    name: "Technology Hyderabad",
    shortName: "Technology",
    startYear: 1990,
    endYear: 2017,
    description:
      "Liberalisation turns the rocky scrub of Madhapur into HITEC City. Cyber Towers, then Gachibowli and the Financial District, pull the city's centre of gravity west; the airport moves to Shamshabad.",
    visualTheme: "#3E6B8A",
    visibleLayers: ["water", "boundaries", "settlements", "infrastructure"],
    approxRadiusKm: 16,
  },
  {
    id: "contemporary",
    name: "Contemporary Hyderabad",
    shortName: "Contemporary",
    startYear: 2017,
    endYear: 2026,
    description:
      "A metropolitan region. The Metro stitches the twin-city core from 2017, the Outer Ring Road closes the loop, T-Hub plants a startup flag in HITEC City — and Charminar still anchors it all.",
    visualTheme: "#39382F",
    visibleLayers: ["water", "boundaries", "settlements", "infrastructure"],
    approxRadiusKm: 19,
  },
];

export const MILESTONE_YEARS = [1591, 1724, 1857, 1908, 1948, 1956, 1990, 2000, 2017, 2026] as const;
