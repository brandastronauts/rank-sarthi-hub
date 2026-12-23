import {
  PATHFINDER_CLASSES,
  PATHFINDER_INTERESTS,
  PATHFINDER_ROWS,
  type InterestId,
  type PathfinderClass,
  type PathfinderLang,
  type PathfinderRow,
} from "@/content/pathfinder/data";

export const PATHFINDER_PATHS: Record<PathfinderLang, string> = { en: "/pathfinder", hi: "/hi/pathfinder" };
export const PATHFINDER_PAGE_SIZE = 8;
export const PATHFINDER_STORAGE_KEY = "rs-pathfinder";

const INTEREST_IDS: readonly string[] = PATHFINDER_INTERESTS.map((interest) => interest.id);

export function isPathfinderClass(value: unknown): value is PathfinderClass {
  return typeof value === "number" && (PATHFINDER_CLASSES as readonly number[]).includes(value);
}
export function isInterestId(value: unknown): value is InterestId {
  return typeof value === "string" && INTEREST_IDS.includes(value);
}

export interface Roadmap {
  /** Rows listed for the selected class that match ANY selected interest, in source order. */
  now: PathfinderRow[];
  /** Rows listed for the next class only, never repeating a row already in `now`. Empty for Class XII. */
  next: PathfinderRow[];
  nextClass: PathfinderClass | null;
}

/** A roadmap needs a class and at least one interest; anything else returns null. */
export function buildRoadmap(cls: PathfinderClass | null, interests: readonly InterestId[]): Roadmap | null {
  if (cls === null || interests.length === 0) return null;
  const matches = (row: PathfinderRow) => row.interests.some((interest) => interests.includes(interest));
  const now = PATHFINDER_ROWS.filter((row) => row.classes.includes(cls) && matches(row));
  const following = cls + 1;
  const nextClass = isPathfinderClass(following) ? following : null;
  const shown = new Set(now.map((row) => row.id));
  const next = nextClass === null ? [] : PATHFINDER_ROWS.filter((row) => row.classes.includes(nextClass) && matches(row) && !shown.has(row.id));
  return { now, next, nextClass };
}

export interface PathfinderSelection {
  cls: PathfinderClass | null;
  interests: InterestId[];
  shown: boolean;
  visibleNow: number;
  visibleNext: number;
}

export const EMPTY_SELECTION: PathfinderSelection = { cls: null, interests: [], shown: false, visibleNow: PATHFINDER_PAGE_SIZE, visibleNext: PATHFINDER_PAGE_SIZE };

/** Reads the tab-only saved selection; anything malformed falls back to an empty selection. */
export function parseSelection(raw: string | null): PathfinderSelection {
  if (!raw) return EMPTY_SELECTION;
  try {
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== "object") return EMPTY_SELECTION;
    const record = data as Record<string, unknown>;
    const cls = isPathfinderClass(record["cls"]) ? record["cls"] : null;
    const listed = Array.isArray(record["interests"]) ? record["interests"].filter(isInterestId) : [];
    const interests = INTEREST_IDS.filter((id): id is InterestId => listed.some((item) => item === id));
    const count = (value: unknown) => (typeof value === "number" && Number.isInteger(value) && value >= PATHFINDER_PAGE_SIZE && value <= 200 ? value : PATHFINDER_PAGE_SIZE);
    return {
      cls,
      interests,
      shown: record["shown"] === true && cls !== null && interests.length > 0,
      visibleNow: count(record["visibleNow"]),
      visibleNext: count(record["visibleNext"]),
    };
  } catch {
    return EMPTY_SELECTION;
  }
}

export const CLASS_ROMAN: Record<PathfinderClass, string> = { 8: "VIII", 9: "IX", 10: "X", 11: "XI", 12: "XII" };
export function classLabel(cls: PathfinderClass, lang: PathfinderLang): string {
  return lang === "hi" ? `क्लास ${cls}` : `Class ${CLASS_ROMAN[cls]}`;
}
/** "Classes VIII–X" for a contiguous run, otherwise a comma list. */
export function classRange(classes: readonly PathfinderClass[], lang: PathfinderLang): string {
  const first = classes[0];
  const last = classes[classes.length - 1];
  if (first === undefined || last === undefined) return "";
  if (classes.length === 1) return classLabel(first, lang);
  const contiguous = last - first === classes.length - 1;
  const show = (cls: PathfinderClass) => (lang === "hi" ? String(cls) : CLASS_ROMAN[cls]);
  const body = contiguous ? `${show(first)}–${show(last)}` : classes.map(show).join(", ");
  return lang === "hi" ? `क्लास ${body}` : `Classes ${body}`;
}

export function sourceHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/**
 * Source links awaiting academic review (docs/pathfinder-source-review.md).
 * "partial": the entry names several bodies or regions and the supplied link covers one of them.
 * "general": the supplied link is a general site, not specific to the entry.
 */
export const SOURCE_REVIEW: Readonly<Record<string, "partial" | "general">> = {
  "pf-01": "general",
  "pf-06": "partial",
  "pf-14": "partial",
  "pf-17": "partial",
  "pf-19": "partial",
  "pf-20": "partial",
  "pf-21": "partial",
  "pf-23": "partial",
  "pf-24": "partial",
  "pf-25": "partial",
  "pf-26": "partial",
  "pf-28": "partial",
  "pf-29": "partial",
  "pf-30": "partial",
  "pf-31": "partial",
  "pf-32": "partial",
  "pf-34": "partial",
  "pf-35": "partial",
  "pf-36": "partial",
  "pf-37": "partial",
  "pf-38": "partial",
  "pf-39": "partial",
  "pf-41": "partial",
  "pf-42": "general",
};
