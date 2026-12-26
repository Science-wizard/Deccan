# Deccan


# Deccan
### Hyderabad Across Four Centuries

> A city is never just the place you see today. It is every city that existed before it, layered beneath the present.

**Deccan** is an interactive historical atlas that reconstructs Hyderabad across four centuries, from its founding under the Qutb Shahi dynasty in 1591 to the modern metropolitan landscape.

It is an exploration of history through geography.

Instead of reading disconnected historical articles, users explore a living map of Hyderabad. A century slider transforms the city across different historical periods, revealing how its boundaries, landmarks, waterways, settlements, and infrastructure evolved.

The experience should feel like peeling back the layers of a city.

---

# 1. Product Vision

Build an immersive, interactive historical map of Hyderabad that answers questions such as:

- What did Hyderabad look like in 1591?
- Where was the original city established?
- How did the Qutb Shahi rulers shape Hyderabad?
- What changed when the Asaf Jahi dynasty came to power?
- What was the British Residency, and why was it established?
- How did Hyderabad change after 1948?
- When did HITEC City emerge?
- How did the Metro reshape modern Hyderabad?
- How have Hussain Sagar and the Musi River influenced the city's development?

The central experience is a **historical time slider** that allows users to move between different eras and observe the transformation of the city.

## Core Philosophy

History should not be confined to dates and paragraphs.

It should be spatial, visual, contextual, and explorable.

Every location has a history. Every road has a past. Every neighbourhood exists within a larger historical story.

---

# 2. Historical Timeline

The atlas must support six primary historical periods.

Each period should have its own map configuration, visual identity, historical annotations, and curated locations.

### Era 01 — Qutb Shahi Hyderabad (1591–1687)

**The foundation of Hyderabad.**

Historical context:
- Establishment of Hyderabad by Muhammad Quli Qutb Shah in 1591.
- Construction of Charminar.
- Development of the original urban settlement.
- Expansion of markets and residential quarters.
- Construction and significance of Mecca Masjid.
- The importance of Golconda Fort.
- Development of irrigation infrastructure.
- The relationship between the Musi River and the original city.

Important locations:
- Charminar
- Golconda Fort
- Mecca Masjid
- Chowmahalla Palace (later development; show only where historically appropriate)
- Purana Pul
- Qutb Shahi Tombs
- Hussain Sagar

### Era 02 — Asaf Jahi Hyderabad (1724–1857)

**The emergence of Hyderabad as a princely capital.**

Historical context:
- Establishment of Asaf Jahi rule by Nizam-ul-Mulk.
- Hyderabad under the Nizams.
- Expansion of administrative and residential areas.
- Development of palaces and court culture.
- Evolution of the old city.
- Development of trade and cultural institutions.

Important locations:
- Chowmahalla Palace
- Falaknuma Palace (later development; show only when historically appropriate)
- Purani Haveli
- British Residency
- King Kothi (later development; show only when historically appropriate)
- Charminar
- Golconda Fort

### Era 03 — Colonial Hyderabad (1857–1947)

**The city between princely sovereignty and British influence.**

Historical context:
- British political influence in Hyderabad State.
- The British Residency and its surrounding settlement.
- Development of Secunderabad as a cantonment.
- Railway expansion.
- Modern educational institutions.
- Osman Sagar and Himayat Sagar following the 1908 Musi floods.
- Urban planning and civic infrastructure.
- The development of administrative Hyderabad.

Important locations:
- British Residency (Koti Women's College)
- Secunderabad Clock Tower
- Osmania University
- Hyderabad Railway Station
- Hussain Sagar
- High Court
- Osmania General Hospital
- Public Gardens

### Era 04 — Hyderabad's Integration (1948–1990)

**A princely state becomes part of the Indian Union.**

Historical context:
- Integration of Hyderabad State into the Indian Union in 1948.
- Administrative and political transformation.
- Development of public institutions.
- Expansion of residential neighbourhoods.
- Industrial development.
- Formation of Andhra Pradesh in 1956.
- Growth of educational and scientific institutions.
- Expansion beyond the historical core.

Important locations:
- Secretariat
- Tank Bund
- BHEL
- ECIL
- University of Hyderabad
- Osmania University
- Begumpet Airport
- HITEC City's future development area

### Era 05 — Technology Hyderabad (1990–2017)

**The transformation into a technology and business destination.**

Historical context:
- Economic liberalisation.
- Development of HITEC City.
- Establishment of Cyber Towers.
- Growth of Madhapur and Gachibowli.
- Expansion of the IT industry.
- Development of financial and technology districts.
- Growth of the Outer Ring Road.
- Expansion of the airport infrastructure.

Important locations:
- Cyber Towers
- HITEC City
- Madhapur
- Gachibowli
- Financial District
- Rajiv Gandhi International Airport
- Inorbit Mall
- Genome Valley

### Era 06 — Contemporary Hyderabad (2017–Present)

**A growing metropolitan city.**

Historical context:
- Hyderabad Metro expansion.
- Development of modern infrastructure.
- Expansion of residential and commercial corridors.
- Growth of the western technology corridor.
- New urban infrastructure.
- Changes in transportation and connectivity.
- Evolution of the city's metropolitan boundaries.

Important locations:
- Charminar
- Hussain Sagar
- Hyderabad Metro stations
- HITEC City
- Financial District
- Gachibowli
- Airport
- Outer Ring Road
- T-Hub
- New Secretariat

**Important historical accuracy requirement:**

Do not display a location in an era before it existed.

Every location must have:
- Establishment or construction date.
- Historical period.
- Historical name, where applicable.
- Geographic coordinates.
- Historical description.
- Source references.
- Era visibility configuration.

When exact dates are uncertain, represent uncertainty rather than inventing precision.

---

# 3. Core Features

## 3.1 Interactive Century Slider

This is the primary interaction.

Users should be able to move through Hyderabad's historical timeline.

The slider should support:

- 1591
- 1724
- 1857
- 1908
- 1948
- 1956
- 1990
- 2000
- 2017
- Present

Moving the slider should dynamically update:

1. Historical map layers.
2. Visible landmarks.
3. City boundaries.
4. Water bodies and river configurations.
5. Historical settlements.
6. Roads and transportation infrastructure.
7. Historical descriptions.
8. Period-specific visual styling.

The transition should feel smooth and intentional.

Include:
- Play/pause historical timeline.
- Previous era.
- Next era.
- Current year indicator.
- Era description.
- Timeline milestones.
- Reset to present.

The user should be able to move continuously through time while still having access to important historical milestones.

## 3.2 Historical Map

The map is the heart of Deccan.

Use a map-based interface with multiple independently controlled historical layers.

Layers should include:

**Geography**
- Musi River.
- Hussain Sagar.
- Osman Sagar.
- Himayat Sagar.
- Major lakes and water bodies.

**Urban development**
- Historical city boundaries.
- Residential settlements.
- Markets.
- Administrative districts.
- Cantonment areas.
- Industrial zones.
- Modern IT corridors.

**Infrastructure**
- Historical roads.
- Bridges.
- Railway lines.
- Metro routes.
- Airports.
- Major transportation corridors.

**Architecture**
- Forts.
- Mosques.
- Palaces.
- Colonial buildings.
- Educational institutions.
- Government buildings.

Every layer should be time-aware.

A modern Metro route should not appear in the 1591 map.

A historical landmark should remain visible in later periods if it still exists.

## 3.3 Place Exploration

Approximately 150 hand-curated historical locations.

Every place should have an interactive marker.

Clicking a marker opens a location detail panel.

Each location should contain:

- Name.
- Historical name.
- Construction or establishment year.
- Historical era.
- Category.
- Geographic coordinates.
- Short description.
- Detailed historical background.
- Historical significance.
- Architectural information.
- Historical photographs or illustrations where available.
- Current-day photograph where available.
- References and sources.

Example:

**Charminar**

Established: 1591

Period: Qutb Shahi

Category: Monument / Architecture

Description:

Charminar was commissioned by Muhammad Quli Qutb Shah in 1591 and became the architectural and symbolic centre of the newly established city of Hyderabad.

The monument represents the foundation of Hyderabad's historic urban identity.

The location panel should distinguish documented historical facts from interpretations.

## 3.4 One Place a Day

Inspired by the daily discovery experience of Folio.

Every day, introduce one historically significant location.

The experience should include:

- Featured location.
- Historical photograph.
- Date of establishment.
- Historical period.
- A short historical narrative.
- Why the location matters.
- Its location on the interactive map.
- A deeper exploration button.

The featured place should change daily.

Users should also be able to explore previous daily discoveries.

Avoid making this feature dependent on a backend initially. Use a deterministic date-based selection system.

## 3.5 Historical Search

Implement a global search system.

Users should be able to search by:

- Historical location.
- Monument.
- Dynasty.
- Historical period.
- Neighbourhood.
- Infrastructure.
- Architectural category.
- Historical event.

Examples:

- Charminar
- Qutb Shahi
- British Residency
- Musi River
- Golconda
- Secunderabad
- HITEC City
- Nizam
- Hussain Sagar

Search results should navigate directly to the relevant map location and open its information panel.

## 3.6 Compare Two Eras

An important secondary feature.

Allow users to select two different historical periods and compare Hyderabad.

Example:

1591 vs 2026.

The comparison should highlight:

- Changes in urban boundaries.
- Expansion of settlements.
- Infrastructure development.
- Transportation changes.
- Water body changes.
- Location distribution.
- Growth of the metropolitan region.

Use a split-screen map or synchronized map comparison.

The user should be able to understand how dramatically the city transformed.

---

# 4. Map Engine Architecture

Reuse the existing `BengaluruAtlas` engine pattern from the project ecosystem.

Do not build an entirely unrelated mapping architecture.

Adapt the engine around historical time rather than geographical discovery alone.

The engine should support:

### Temporal Layers

Every geographical feature should have a temporal validity range.

Example:

```ts
interface HistoricalFeature {
  id: string;
  name: string;
  category: string;

  coordinates: [number, number];

  validFrom: number;
  validUntil?: number;

  description: string;

  sources: string[];

  metadata?: Record<string, unknown>;
}
```

A feature should appear only when the selected year falls within its historical validity range.

### Historical Places

```ts
interface HistoricalPlace {
  id: string;

  name: string;
  historicalName?: string;

  coordinates: [number, number];

  establishedYear?: number;
  demolishedYear?: number;

  eraIds: string[];

  category:
    | "monument"
    | "palace"
    | "religious"
    | "infrastructure"
    | "education"
    | "residential"
    | "industrial"
    | "transport"
    | "waterbody"
    | "administrative";

  shortDescription: string;
  historicalDescription: string;

  image?: string;

  sources: HistoricalSource[];
}
```

### Historical Sources

```ts
interface HistoricalSource {
  title: string;
  author?: string;
  publication?: string;
  year?: number;
  url?: string;
}
```

### Historical Eras

```ts
interface HistoricalEra {
  id: string;
  name: string;

  startYear: number;
  endYear: number;

  description: string;

  visualTheme: string;

  visibleLayers: string[];
}
```

### Temporal Engine

Implement a reusable function:

```ts
function getVisibleFeatures(
  features: HistoricalFeature[],
  selectedYear: number
): HistoricalFeature[] {
  return features.filter(feature => {
    return (
      feature.validFrom <= selectedYear &&
      (
        feature.validUntil === undefined ||
        selectedYear <= feature.validUntil
      )
    );
  });
}
```

The actual implementation should also handle uncertain dates, approximate validity ranges, and features that persist across multiple periods.

---

# 5. Visual Design

Deccan should feel like a sophisticated historical research instrument.

Avoid the appearance of a generic tourism website.

### Design Direction

Visual references:
- Historical cartography.
- Archival maps.
- Museum exhibitions.
- Antique geographical illustrations.
- Modern digital atlases.
- Editorial typography.

### Colour Palette

Use an earthy historical palette.

Suggested colours:

- Deep charcoal: `#171714`
- Aged parchment: `#E9DFC9`
- Muted sandstone: `#B69B72`
- Antique gold: `#A98A50`
- Dark olive: `#62654B`
- Faded ink: `#39382F`

The map should have a restrained historical appearance.

Different eras may introduce subtle changes in map styling without sacrificing readability.

### Typography

Use a combination of:

- Elegant serif typography for historical headings.
- Modern sans-serif typography for interface elements.
- Monospaced typography for coordinates, dates, and geographical metadata.

Typography should feel editorial and archival.

### Interface Layout

**Top navigation**
- Deccan identity.
- Explore.
- Timeline.
- Places.
- About.

**Main canvas**
- Interactive historical map.
- Location markers.
- Geographic layers.

**Timeline**
- Fixed bottom timeline.
- Year slider.
- Era indicators.
- Play/pause controls.

**Information panel**
- Opens when a location is selected.
- Displays historical information.
- Includes images and references.

**Layer controls**
- Toggle geographical layers.
- Toggle infrastructure.
- Toggle monuments.
- Toggle settlements.
- Toggle water bodies.

The map must remain the primary visual element.

---

# 6. Recommended Technology Stack

Follow the existing project ecosystem and reuse established dependencies wherever possible.

Suggested stack:

**Frontend**
- Next.js.
- React.
- TypeScript.
- Tailwind CSS.

**Mapping**
- MapLibre GL JS.
- GeoJSON.
- Historical vector layers.
- Custom map styling.

**Animation**
- Framer Motion.
- CSS transitions.
- Map camera animations.

**Data**
- Static TypeScript/JSON datasets initially.
- GeoJSON for geographical boundaries and historical map layers.

**Storage**
- Local storage for user preferences and exploration progress.

**Deployment**
- Vercel or GitHub Pages, depending on framework compatibility.

Do not introduce unnecessary backend infrastructure.

The initial product should work entirely with locally bundled historical data.

---

# 7. Project Structure

Organize the application into reusable components.

```text
deccan/
│
├── public/
│   ├── images/
│   │   ├── monuments/
│   │   ├── historical/
│   │   ├── architecture/
│   │   └── maps/
│   │
│   ├── geojson/
│   │   ├── historical-boundaries/
│   │   ├── rivers/
│   │   ├── lakes/
│   │   ├── roads/
│   │   └── infrastructure/
│   │
│   └── fonts/
│
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── explore/
│   │   ├── places/
│   │   └── about/
│   │
│   ├── components/
│   │   ├── map/
│   │   │   ├── HistoricalMap.tsx
│   │   │   ├── MapControls.tsx
│   │   │   ├── MapMarkers.tsx
│   │   │   ├── MapLayers.tsx
│   │   │   └── MapLegend.tsx
│   │   │
│   │   ├── timeline/
│   │   │   ├── CenturySlider.tsx
│   │   │   ├── EraSelector.tsx
│   │   │   ├── TimelineControls.tsx
│   │   │   └── TimelineMilestones.tsx
│   │   │
│   │   ├── places/
│   │   │   ├── PlaceCard.tsx
│   │   │   ├── PlaceDetail.tsx
│   │   │   ├── PlaceSearch.tsx
│   │   │   └── DailyDiscovery.tsx
│   │   │
│   │   └── comparison/
│   │       └── EraComparison.tsx
│   │
│   ├── data/
│   │   ├── eras.ts
│   │   ├── places.ts
│   │   ├── historical-events.ts
│   │   ├── historical-layers.ts
│   │   └── sources.ts
│   │
│   ├── hooks/
│   │   ├── useHistoricalTime.ts
│   │   ├── useHistoricalLayers.ts
│   │   └── usePlaceSearch.ts
│   │
│   ├── lib/
│   │   ├── temporal-engine.ts
│   │   ├── map-engine.ts
│   │   ├── historical-utils.ts
│   │   └── date-utils.ts
│   │
│   └── types/
│       ├── place.ts
│       ├── era.ts
│       └── historical-feature.ts
│
├── README.md
└── package.json
```

---

# 8. Historical Data Collection

Historical accuracy is fundamental to Deccan.

The application should not become a collection of attractive but fabricated historical maps.

Use reliable historical references.

Suggested research sources:

- Archaeological Survey of India.
- Telangana State Archives.
- Telangana Department of Heritage.
- National Archives of India.
- Hyderabad Metropolitan Development Authority.
- Census of India.
- Historical books and academic publications.
- University research publications.
- Historical maps and archival photographs.

For every curated location:

1. Verify its historical existence.
2. Identify its establishment period.
3. Record its geographical coordinates.
4. Establish its historical significance.
5. Find reliable references.
6. Identify whether the structure still exists.
7. Record uncertainties or conflicting historical accounts.

**Important:** Modern map geometry must not be presented as an authentic historical reconstruction.

When historical geographical boundaries are approximate, clearly label them as interpretive reconstructions.

The same applies to historical river courses, lake boundaries, roads, and settlements.

---

# 9. Initial MVP

Do not attempt to build all 150 locations immediately.

Build a complete working experience with a smaller, carefully researched dataset first.

### Phase 1 — Foundation

- Initialize Next.js.
- Configure TypeScript and Tailwind.
- Set up MapLibre.
- Implement the map engine.
- Create the historical data schema.
- Define six historical eras.
- Implement the temporal engine.

### Phase 2 — Historical Timeline

- Create the century slider.
- Implement year selection.
- Connect selected year to historical layers.
- Add era transitions.
- Add timeline milestones.
- Implement play/pause.

### Phase 3 — Historical Places

Start with approximately 20 carefully researched locations.

Include:
- Charminar.
- Golconda Fort.
- Qutb Shahi Tombs.
- Mecca Masjid.
- Hussain Sagar.
- Chowmahalla Palace.
- Purana Pul.
- British Residency.
- Osmania University.
- Osmania General Hospital.
- Secunderabad Clock Tower.
- Hyderabad Railway Station.
- Tank Bund.
- High Court.
- Cyber Towers.
- HITEC City.
- Gachibowli.
- Financial District.
- Rajiv Gandhi International Airport.
- Hyderabad Metro.

Ensure each location appears only in historically appropriate periods.

### Phase 4 — Historical Layers

- Add the Musi River.
- Add Hussain Sagar.
- Add Osman Sagar.
- Add Himayat Sagar.
- Add historical urban boundaries.
- Add major infrastructure.
- Implement layer visibility controls.

### Phase 5 — Discovery Experience

- Create location detail panels.
- Implement global search.
- Add One Place a Day.
- Add historical photographs.
- Add source references.

### Phase 6 — Advanced Features

- Implement era comparison.
- Add additional historical locations.
- Expand the dataset toward 150 places.
- Improve geographical accuracy.
- Add historical map overlays.
- Optimize transitions and performance.

---

# 10. Performance Requirements

The map should remain responsive when switching between historical periods.

Requirements:

- Avoid reinitializing the map whenever the year changes.
- Update map sources and layers dynamically.
- Keep historical data separate from UI components.
- Load photographs lazily.
- Use clustering when appropriate.
- Avoid rendering unnecessary historical markers.
- Keep GeoJSON datasets optimized.
- Avoid excessive animation.
- Ensure the interface works on desktop and mobile.

The timeline should feel immediate, not like navigating between separate web pages.

---

# 11. Experience Quality

The application should satisfy the following conditions:

- Opening Deccan immediately communicates its historical purpose.
- The map occupies most of the available screen.
- Users can understand the timeline without instructions.
- Moving through time visibly changes the geographical experience.
- Selecting a place reveals meaningful historical context.
- Every historical claim has a traceable source.
- The map distinguishes historical reconstruction from verified geographical data.
- The interface feels like an interactive museum rather than a conventional dashboard.

---

# 12. Definition of Done

The initial version is complete when:

1. The map loads successfully.
2. All six historical periods are accessible.
3. The timeline slider updates the selected year.
4. Historical layers respond to the selected year.
5. Water bodies and the Musi River are represented.
6. At least 20 researched historical places are available.
7. Historical markers open detailed information panels.
8. Search locates places.
9. One Place a Day works.
10. Historical sources are accessible.
11. The application is responsive.
12. The experience runs without requiring a backend.

---

# 13. Instructions to OpenCode

Build Deccan as a polished, production-quality interactive historical atlas.

Before implementation:

1. Inspect the existing project repository.
2. Locate and study the `BengaluruAtlas` implementation.
3. Understand its mapping architecture, data models, components, and reusable utilities.
4. Reuse the existing engine pattern wherever practical.
5. Identify dependencies already available in the project ecosystem.
6. Avoid duplicating existing functionality.

Do not blindly copy BengaluruAtlas.

Adapt its architecture to support temporal geographical data, historical layers, and time-dependent landmarks.

### Implementation priorities

- The interactive map comes first.
- The century slider is the defining interaction.
- Historical accuracy takes precedence over visual decoration.
- Build reusable components.
- Keep historical data independent of presentation.
- Make the experience visually sophisticated.
- Do not use fabricated historical imagery or geographical reconstructions.
- Clearly distinguish verified information from approximations.
- Do not leave major features as nonfunctional placeholders.

Start with a complete working MVP, then progressively expand the historical dataset.

### Final Product

Deccan should make someone look at Hyderabad differently.

When they stand at Charminar, they should understand that they are not simply standing at a monument.

They are standing inside a history that began centuries before them.

**One city. Four centuries. Countless layers.**

*Explore the city beneath the city.*

---

# Implementation (built MVP)

The working application implementing §§9–12 lives in this repository.

**Live site:** https://science-wizard.github.io/Deccan/

**Stack:** Vite + React + TypeScript + Tailwind CSS v4 + MapLibre GL JS
(a static single-page build, matching the sibling atlas projects in this
ecosystem; no backend — all data is bundled locally, preferences persist
in `localStorage`). The brief suggested Next.js; a static SPA was chosen
because the whole experience is one map canvas, and it deploys unchanged
to GitHub Pages from `main` / `docs`.

**Run locally**

```sh
npm install
npm run dev      # development server
npm test         # temporal-engine test suite (vitest)
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

For GitHub Pages: build into `docs/` (`npx vite build --outDir docs`)
and point Pages at `main` / `docs`. The Vite base is relative (`./`), so
the build works under any mount path.

**What's implemented**

- All six eras (§2) with a continuous century slider (1591–present),
  milestone stops (1591, 1724, 1857, 1908, 1948, 1956, 1990, 2000, 2017,
  present), play/pause, previous/next era and reset-to-present (§3.1).
- Temporal engine (`src/lib/temporal-engine.ts`): features and places
  render only inside their validity ranges — e.g. Hyderabad Metro appears
  only from 2017, Begumpet Airport leaves the map after 2008.
- 37 catalogued places (≥ the 20 in §9 Phase 3) with coordinates,
  establishment years (uncertainty flagged as “c.” with dating notes),
  descriptions, significance, sources, and era visibility.
- Time-aware layers (§3.2): Musi River, Hussain Sagar, Osman Sagar,
  Himayat Sagar, Durgam Cheruvu; era city extents (interpretive
  reconstructions, labelled as such); 1874 railway, Tank Bund, Necklace
  Road, Outer Ring Road, Metro lines, airport expressway. Toggleable.
- Place detail panels (§3.3), global historical search (§3.5),
  One Place a Day — deterministic by date, with previous-day browsing
  (§3.4), and split-screen camera-synced era comparison (§3.6).
- Archival visual design per §5 (`#171714`, `#E9DFC9`, `#B69B72`,
  `#A98A50`, `#62654B`, `#39382F`; Fraunces / Inter / JetBrains Mono).

**Data honesty:** coordinates are modern site locations. Boundaries,
shorelines and alignments are schematic reconstructions from the modern
landscape — never presented as archival survey (see the About panel in
the app for per-place dating notes and source institutions).
