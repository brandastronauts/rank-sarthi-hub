import { platformOrigins } from "@/content/site";
import { safeAttributionValue } from "./tracking-policy";

export type DiagnosticExam = "jee" | "neet" | "nda";

const ATTRIBUTION_KEYS = new Set([
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_id",
  "gclid",
  "gbraid",
  "wbraid",
  "msclkid",
  "fbclid",
]);

/** Advertising click identifiers: forwarded and kept only with advertising permission. */
const CLICK_ID_KEYS = new Set(["gclid", "gbraid", "wbraid", "msclkid", "fbclid"]);

/**
 * Internal marker, never forwarded: the visit arrived from a campaign whose
 * click identifier was withheld, so it must not be relabelled as a Rank
 * Sarthi referral.
 */
const INBOUND_MARKER = "rs_inbound";

/** Controlled rs_cta vocabulary shared with the RankUp team. */
export const RS_CTA_VALUES = ["header", "hero", "sticky", "section", "final", "pricing", "offer"] as const;
export type RsCta = (typeof RS_CTA_VALUES)[number];

const CTA_ALIASES: Record<string, RsCta> = {
  mobile_menu: "header",
  mobile_sticky: "sticky",
  final_cta: "final",
  diagnostic_page: "section",
};

/** RankUp pages a handoff lands on; the same paths exist on all three sites. */
export const RANKUP_PATHS = { start: "/signup", login: "/login" } as const;
export type RankUpIntent = keyof typeof RANKUP_PATHS;

/** Primary student CTA wording, used by every main conversion button. */
export const PRIMARY_CTA_LABEL = "Rank Up My Score with Sarthi";

/**
 * RankUp products currently open for student onboarding. NDARankUp is
 * temporarily withheld by the product team: NDA stays an exam category with
 * all its content, but no signup, login or offer link points at it.
 */
export const ONBOARDING_EXAMS = ["jee", "neet"] as const satisfies readonly DiagnosticExam[];
export function isOnboardingOpen(exam: DiagnosticExam): boolean {
  return (ONBOARDING_EXAMS as readonly string[]).includes(exam);
}

/** Where NDA visitors are sent while NDARankUp onboarding is withheld. */
export const NDA_RESOURCES_PATH = "/nda/previous-year-papers";

/** Exam a page belongs to, from its path ("/jee/physics" → "jee"); null for general pages. */
export function examForPath(pathname: string): DiagnosticExam | null {
  const first = pathname.split("/")[1];
  return first === "jee" || first === "neet" || first === "nda" ? first : null;
}

export function normaliseCta(cta: string): RsCta {
  if ((RS_CTA_VALUES as readonly string[]).includes(cta)) return cta as RsCta;
  return CTA_ALIASES[cta] ?? "section";
}

export function buildRankUpHandoff({
  exam,
  search = "",
  entryPath,
  cta,
  path = RANKUP_PATHS.start,
  params,
}: {
  exam: DiagnosticExam;
  search?: string;
  entryPath: string;
  cta: string;
  /** Path on the RankUp origin: signup (default), login, or "/redeem" for coupon links. */
  path?: string;
  /** Fields the RankUp destination itself defines (coupon links); never overwritten. */
  params?: URLSearchParams;
}): string {
  const destination = new URL(platformOrigins[exam]);
  if (path.startsWith("/") && !path.startsWith("//")) destination.pathname = path;
  const inbound = new URLSearchParams(search);

  const fixed = new Set<string>();
  for (const [key, value] of params ?? []) {
    if (key.startsWith("rs_")) continue;
    destination.searchParams.set(key, value);
    fixed.add(key);
  }
  for (const [key, value] of inbound) {
    if (ATTRIBUTION_KEYS.has(key) && value && safeAttributionValue(value) && !fixed.has(key))
      destination.searchParams.set(key, value);
  }
  const linker = inbound.get("_gl");
  if (linker && validLinker(linker)) destination.searchParams.set("_gl", linker);

  const entry = normaliseEntryPath(entryPath);
  const rsCta = normaliseCta(cta);
  const inboundCampaign =
    inbound.get(INBOUND_MARKER) === "1" || [...inbound].some(([key, value]) => ATTRIBUTION_KEYS.has(key) && !!value);

  // RankUp records attribution from utm_* only. Only a visit that arrived with
  // no campaign of its own is credited to Rank Sarthi, by button and page. An
  // inbound campaign (an ad, a coupon link) is never mixed with or replaced by
  // ours, even when it carries only a click identifier or a partial utm set.
  if (!destination.searchParams.has("utm_source") && !inboundCampaign) {
    destination.searchParams.set("utm_source", "ranksarthi");
    if (!destination.searchParams.has("utm_medium")) destination.searchParams.set("utm_medium", rsCta);
    if (!destination.searchParams.has("utm_campaign")) destination.searchParams.set("utm_campaign", campaignFor(entry));
  }

  destination.searchParams.set("rs_source", "ranksarthi");
  destination.searchParams.set("rs_exam", exam);
  destination.searchParams.set("rs_entry_path", entry);
  destination.searchParams.set("rs_cta", rsCta);
  return destination.toString();
}

function normaliseEntryPath(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return "/";
  return path.split("?")[0]?.split("#")[0] || "/";
}

/** "/" → "home", "/jee/physics" → "jee-physics": readable in RankUp's reports. */
function campaignFor(entryPath: string): string {
  return entryPath.replace(/^\/+|\/+$/g, "").replace(/\//g, "-") || "home";
}

/** Campaign parameters only, as a query string ("" when there are none). */
export function pickAttribution(search: string): string {
  const kept = new URLSearchParams();
  for (const [key, value] of new URLSearchParams(search)) {
    if ((ATTRIBUTION_KEYS.has(key) || key === INBOUND_MARKER) && value && safeAttributionValue(value)) kept.set(key, value);
  }
  const out = kept.toString();
  return out ? `?${out}` : "";
}

const ATTRIBUTION_STORE_KEY = "rs-attribution";

let clickIdsAllowed = false;
let analyticsLinkerAllowed = false;
export function setAnalyticsLinkerPermission(allowed: boolean) { analyticsLinkerAllowed = allowed; }
function validLinker(value: string): boolean { return value.length <= 2048 && /^[a-z0-9_*.-]+$/i.test(value); }
/** Set from the visitor's advertising choice (src/lib/ad-tags.ts). Off until allowed. */
export function setClickIdPermission(allowed: boolean) {
  clickIdsAllowed = allowed;
}

/** Drops click identifiers, leaving the marker that a campaign was present. */
export function withoutClickIds(search: string): string {
  const kept = new URLSearchParams();
  let any = false;
  for (const [key, value] of new URLSearchParams(search)) {
    if (key === INBOUND_MARKER || !value) continue;
    any = true;
    if (!CLICK_ID_KEYS.has(key)) kept.set(key, value);
  }
  if (!any) return "";
  kept.set(INBOUND_MARKER, "1");
  return `?${kept.toString()}`;
}

/**
 * Campaign parameters for a handoff: the current address when it carries any,
 * otherwise the ones this visit arrived with. utm fields always travel; click
 * identifiers travel and are kept only with advertising permission. Held for
 * the browser session only, and never holds personal information.
 */
export function attributionSearch(): string {
  if (typeof window === "undefined") return "";
  const linker = new URLSearchParams(window.location.search).get("_gl");
  // Page-local linker only: never persist it or replay one from another route.
  const withLinker = (search: string) => {
    if (!analyticsLinkerAllowed || !linker || !validLinker(linker)) return search;
    const params = new URLSearchParams(search);
    params.set("_gl", linker);
    return `?${params.toString()}`;
  };
  const gate = (search: string) => (clickIdsAllowed || !search ? search : withoutClickIds(search));
  const current = gate(pickAttribution(window.location.search));
  try {
    if (current) {
      window.sessionStorage.setItem(ATTRIBUTION_STORE_KEY, current);
      return withLinker(current);
    }
    const stored = window.sessionStorage.getItem(ATTRIBUTION_STORE_KEY) ?? "";
    const allowed = gate(stored);
    if (allowed !== stored) window.sessionStorage.setItem(ATTRIBUTION_STORE_KEY, allowed);
    return withLinker(allowed);
  } catch {
    return withLinker(current);
  }
}
