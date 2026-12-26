import type { HistoricalSource } from "../types/historical-feature";

/**
 * Shared reference works cited across places. Individual places also
 * carry their own source entries. These institutions are the research
 * base named in README §8; entries are bibliographic, not invented
 * deep links.
 */
export const ASI_HYDERABAD: HistoricalSource = {
  title: "Archaeological Survey of India — Hyderabad Circle, list of protected monuments",
  publication: "Archaeological Survey of India",
  url: "https://asi.nic.in",
};

export const TS_ARCHIVES: HistoricalSource = {
  title: "Telangana State Archives — records of Hyderabad State",
  publication: "Government of Telangana",
};

export const TS_HERITAGE: HistoricalSource = {
  title: "Department of Heritage, Government of Telangana",
  publication: "Government of Telangana",
};

export const HMDA: HistoricalSource = {
  title: "Hyderabad Metropolitan Development Authority — city history & planning reports",
  publication: "HMDA, Government of Telangana",
  url: "https://hmda.gov.in",
};

export const TS_TOURISM: HistoricalSource = {
  title: "Telangana Tourism — monument histories",
  publication: "Telangana Tourism Development Corporation",
  url: "https://www.telanganatourism.gov.in",
};

export const CENSUS_INDIA: HistoricalSource = {
  title: "Census of India — Hyderabad district / city reports",
  publication: "Registrar General & Census Commissioner, India",
};
