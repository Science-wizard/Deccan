import type { PlaceCategory } from "../types/place";

export const CATEGORY_COLORS: Record<PlaceCategory, string> = {
  monument: "#A98A50",
  palace: "#8C5B70",
  religious: "#62654B",
  infrastructure: "#6B7A80",
  education: "#3E6B8A",
  residential: "#B69B72",
  industrial: "#7A5C3E",
  transport: "#4F7070",
  waterbody: "#6E99A8",
  administrative: "#39382F",
};

export const CATEGORY_LABELS: Record<PlaceCategory, string> = {
  monument: "Monument",
  palace: "Palace",
  religious: "Religious",
  infrastructure: "Infrastructure",
  education: "Education",
  residential: "Neighbourhood",
  industrial: "Industrial / science",
  transport: "Transport",
  waterbody: "Waterbody",
  administrative: "Administrative",
};

export function markerGroupForCategory(category: PlaceCategory): "water" | "infrastructure" | "settlements" | "places" {
  if (category === "waterbody") return "water";
  if (category === "transport" || category === "infrastructure") return "infrastructure";
  if (category === "residential") return "settlements";
  return "places";
}
