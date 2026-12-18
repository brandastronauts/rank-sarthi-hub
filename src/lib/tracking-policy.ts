import { readChoice, type Purpose } from "./consent";

/** The host may suppress tracking for known minors without sending age or identity. */
export function knownMinor(): boolean {
  return typeof window !== "undefined" &&
    (window as Window & { rankSarthiKnownMinor?: boolean }).rankSarthiKnownMinor === true;
}
export function trackingAllowed(purpose: Purpose): boolean {
  return typeof window !== "undefined" && !knownMinor() && readChoice(purpose) === "granted";
}
let reloadRequested = false;
/** Both purposes can be withdrawn together: request only one clean navigation. */
export function reloadTrackingPage() {
  if (reloadRequested) return;
  reloadRequested = true;
  window.location.reload();
}
/** UTM labels/click IDs must not become a vehicle for personal data. */
export function safeAttributionValue(value: string): boolean {
  return value.length <= 256 && !/[@\r\n]|\d{8,}/.test(value) && !/%(?:40|0a|0d)/i.test(value);
}

export function ensureGoogleStarted() {
  const host = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
  const started = host.dataLayer?.some((entry) => entry && typeof entry === "object" && (entry as Record<number, unknown>)[0] === "js");
  if (!started) host.gtag?.("js", new Date());
}
/** No queries, fragments, user paths or unbounded identifiers in analytics. */
export function safeTrackingPath(raw: string): string {
  const path = raw.split(/[?#]/)[0] ?? "/";
  if (path.length > 180 || !/^\/[a-z0-9/-]*$/i.test(path) || /\d{6}|(?:user|student|account|profile|token|password)s?(?:\/|$)/i.test(path)) return "/";
  const root = path.split("/")[1] ?? "";
  return ["", "jee", "neet", "nda", "blog", "about", "contact", "offers", "diagnostic", "signup", "login", "redeem", "privacy-policy", "terms", "refund-policy", "data-deletion", "jee-main-mock-test", "neet-mock-test", "nda-mock-test", "free-mock-tests", "for-institutes", "presentation"].includes(root) ? path : "/";
}
export function safeTrackingUrl(raw: string): string {
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    if (!["ranksarthi.com", "www.ranksarthi.com", "jeerankup.com", "neetrankup.com", "ndarankup.com", "localhost"].includes(url.hostname) && !url.hostname.endsWith(".lovable.app")) return "";
    return url.origin + safeTrackingPath(url.pathname);
  } catch { return ""; }
}
export const GA4_EVENTS = ["landing_page_view", "primary_cta_click", "secondary_cta_click", "pricing_cta_click", "exam_selection", "resource_click", "outbound_rankup_click", "rankup_handoff"] as const;
const LANDINGS = ["jee-main-mock-test", "neet-mock-test", "nda-mock-test", "free-mock-tests"];
const CTAS = ["header", "hero", "sticky", "section", "final", "pricing", "offer"];
export function safeGa4Fields(properties: Record<string, unknown>): Record<string, string> {
  const data: Record<string, string> = { site: "ranksarthi" };
  for (const [key, values] of [["exam", ["jee", "neet", "nda"]], ["landing_page", LANDINGS], ["cta", CTAS], ["intent", ["start", "login"]]] as const) {
    const value = properties[key];
    if (typeof value === "string" && (values as readonly string[]).includes(value)) data[key] = value;
  }
  for (const field of ["entry_path", "destination_path"] as const) {
    const value = properties[field];
    if (typeof value === "string") data[field] = safeTrackingPath(value);
  }
  if (typeof properties["destination_origin"] === "string") {
    const clean = safeTrackingUrl(properties["destination_origin"]);
    if (clean) data["destination_domain"] = new URL(clean).hostname;
  }
  return data;
}
export function landingForPath(path: string): Record<string, string> | null {
  const landing = path.slice(1);
  if (!LANDINGS.includes(landing)) return null;
  const exam = landing.startsWith("jee-") ? "jee" : landing.startsWith("neet-") ? "neet" : landing.startsWith("nda-") ? "nda" : null;
  return { landing_page: landing, ...(exam ? { exam } : {}) };
}
