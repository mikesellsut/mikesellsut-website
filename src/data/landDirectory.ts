import directoryJson from "./landDirectory.json";

export interface LandDirectoryEntry {
  category: string;
  county: string;
  name: string;
  phone: string;
  website: string;
  source_url: string;
  last_verified: string;
  notes: string;
}

export type DirectorySectionId = "A" | "B" | "C";

export interface DirectoryGroup {
  id: string;
  title: string;
  entries: LandDirectoryEntry[];
}

export const landDirectory: LandDirectoryEntry[] = directoryJson as LandDirectoryEntry[];

if (landDirectory.length !== 74) {
  throw new Error(`landDirectory must contain exactly 74 verified entries, found ${landDirectory.length}`);
}

const LICENSE_LOOKUP_NAMES = new Set([
  "Utah DWR - Licensed Well Drillers & Pump Installers list (state license lookup)",
  "Utah DEQ Division of Water Quality - Onsite Wastewater Program (certified professionals, rules)",
  "Utah DOPL - License Lookup & Verification (surveyors, contractors, real estate)",
]);

const SECTION_B_CATEGORIES = new Set([
  "Well driller",
  "Septic designer/installer",
  "Land surveyor",
  "Land surveyor / engineer",
  "Solar installer",
  "Title company",
]);

const SECTION_A_GROUPS: { id: string; title: string; match: (category: string) => boolean }[] = [
  { id: "county-planning", title: "County planning/zoning", match: (c) => c.includes("planning/zoning") && !c.startsWith("City") },
  { id: "county-building", title: "County building", match: (c) => c.includes("County building") || c === "County building; planning/zoning" },
  { id: "county-recorder", title: "County recorder", match: (c) => c === "County recorder" },
  { id: "county-roads", title: "County roads", match: (c) => c === "County roads" },
  { id: "public-health", title: "Public health / septic", match: (c) => c === "Public health / septic" },
  { id: "state-water", title: "State water rights", match: (c) => c === "State water rights" },
  { id: "state-environmental", title: "State environmental", match: (c) => c === "State environmental" },
  { id: "state-roads", title: "State roads / UDOT", match: (c) => c.startsWith("State roads") },
  { id: "electric", title: "Electric utility", match: (c) => c === "Electric utility" },
  { id: "irrigation", title: "Irrigation company", match: (c) => c === "Irrigation company" },
  { id: "city-planning", title: "City planning/building", match: (c) => c === "City planning/building" },
];

const SECTION_B_GROUPS: { id: string; title: string; match: (category: string) => boolean }[] = [
  { id: "well-drillers", title: "Well drillers", match: (c) => c === "Well driller" },
  { id: "septic-pros", title: "Septic designers/installers", match: (c) => c === "Septic designer/installer" },
  { id: "surveyors", title: "Land surveyors", match: (c) => c === "Land surveyor" || c === "Land surveyor / engineer" },
  { id: "solar", title: "Solar installers", match: (c) => c === "Solar installer" },
  { id: "title", title: "Title companies", match: (c) => c === "Title company" },
];

export function sectionForEntry(entry: LandDirectoryEntry): DirectorySectionId {
  if (LICENSE_LOOKUP_NAMES.has(entry.name) || entry.category === "State license lookup") return "C";
  if (SECTION_B_CATEGORIES.has(entry.category)) return "B";
  return "A";
}

function grouped(entries: LandDirectoryEntry[], groups: { id: string; title: string; match: (category: string) => boolean }[]): DirectoryGroup[] {
  const used = new Set<LandDirectoryEntry>();
  const result: DirectoryGroup[] = [];
  for (const group of groups) {
    const matched = entries.filter((entry) => group.match(entry.category) && !used.has(entry));
    matched.forEach((entry) => used.add(entry));
    if (matched.length > 0) result.push({ id: group.id, title: group.title, entries: matched });
  }
  const leftover = entries.filter((entry) => !used.has(entry));
  if (leftover.length > 0) {
    result.push({ id: "other", title: "Other offices", entries: leftover });
  }
  return result;
}

export const sectionAEntries = landDirectory.filter((entry) => sectionForEntry(entry) === "A");
export const sectionBEntries = landDirectory.filter((entry) => sectionForEntry(entry) === "B");
export const sectionCEntries = landDirectory.filter((entry) => sectionForEntry(entry) === "C");

export const sectionAGroups = grouped(sectionAEntries, SECTION_A_GROUPS);
export const sectionBGroups = grouped(sectionBEntries, SECTION_B_GROUPS);

export function countyTokens(county: string): string[] {
  return county
    .split(";")
    .map((part) => part.trim().toLowerCase())
    .filter(Boolean);
}

export function isStatewide(entry: LandDirectoryEntry): boolean {
  const county = entry.county.toLowerCase();
  return county.includes("statewide") || county.startsWith("all");
}

export function matchesCountyFilter(entry: LandDirectoryEntry, filter: string): boolean {
  if (filter === "all") return true;
  if (filter === "statewide") return isStatewide(entry);
  if (isStatewide(entry)) return true;
  return countyTokens(entry.county).some((token) => token.includes(filter));
}

export function displayCounty(county: string): string {
  return county
    .replace(/\s*\([^)]*(?:needs verification|per own site|listed by Sanpete County)[^)]*\)/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export function displayNotes(notes: string): string {
  return notes
    .replace(/Utah County \(Mapleton, Springville, Spanish Fork, Provo\)/g, "Utah County")
    .replace(/\b(Santaquin|Payson|Spanish Fork|Salem)\b/g, "")
    .replace(/[^.]*\b(?:needs verification|fetched page|command-line fetch|browser-style fetch|as of fetch|own website not verified|not copied here|Google review stars|cut off in the state PDF|Street address not shown)[^.]*\.?/gi, "")
    .replace(/\s{2,}/g, " ")
    .replace(/\s+\./g, ".")
    .trim();
}

export function sameUrl(a: string, b: string): boolean {
  const normalize = (value: string) => value.replace(/\/+$/, "").toLowerCase();
  return Boolean(a) && Boolean(b) && normalize(a) === normalize(b);
}

export function firstTelephone(phone: string): string | undefined {
  const match = phone.match(/\+?1?[-.\s]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
  return match ? match[0] : undefined;
}

export function formatVerifiedDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}
