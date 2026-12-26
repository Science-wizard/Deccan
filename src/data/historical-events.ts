export interface HistoricalEvent {
  year: number;
  title: string;
  detail: string;
}

/** Timeline milestones shown under the slider (README §3.1). */
export const HISTORICAL_EVENTS: HistoricalEvent[] = [
  { year: 1591, title: "Hyderabad founded", detail: "Muhammad Quli Qutb Shah establishes Hyderabad; Charminar rises at its centre." },
  { year: 1687, title: "Mughal annexation", detail: "Aurangzeb takes Golconda; Qutb Shahi rule ends." },
  { year: 1724, title: "Asaf Jah becomes Nizam", detail: "Chin Qilich Khan founds the Asaf Jahi dynasty." },
  { year: 1806, title: "Secunderabad established", detail: "A firman of Sikandar Jah founds the British cantonment city north of Hussain Sagar." },
  { year: 1857, title: "Mutiny & Residency era", detail: "British influence deepens around the Residency at Koti." },
  { year: 1908, title: "The great Musi floods", detail: "Floods devastate riverside Hyderabad; Osman Sagar and Himayat Sagar follow." },
  { year: 1917, title: "Osmania University", detail: "The seventh Nizam founds Osmania University." },
  { year: 1948, title: "Integration", detail: "Hyderabad State joins the Indian Union after Operation Polo." },
  { year: 1956, title: "Andhra Pradesh formed", detail: "Hyderabad becomes the capital of the new Telugu state." },
  { year: 1991, title: "Liberalisation", detail: "Economic reform opens the way for HITEC City." },
  { year: 1998, title: "HITEC City inaugurated", detail: "Cyber Towers opens in Madhapur." },
  { year: 2008, title: "New airport at Shamshabad", detail: "Rajiv Gandhi International Airport opens; Begumpet closes to scheduled flights." },
  { year: 2017, title: "Metro opens", detail: "Hyderabad Metro's first corridor carries its first passengers." },
  { year: 2023, title: "New Secretariat", detail: "The Telangana Secretariat complex is inaugurated on the Hussain Sagar shore." },
];
