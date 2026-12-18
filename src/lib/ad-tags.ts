import { applySignals, canTrack, onConsentChange, readChoice } from "@/lib/consent";
import { attributionSearch, setClickIdPermission } from "@/lib/acquisition";
import { ensureGoogleStarted, reloadTrackingPage, safeAttributionValue, safeTrackingUrl, trackingAllowed } from "./tracking-policy";

/**
 * Advertising tags for the marketing site. Nothing here loads until the
 * visitor's advertising choice allows it. Registrations, diagnostics and
 * purchases are never reported from this site: they happen on the RankUp
 * sites (docs/rankup-conversion-tracking.md).
 */
export const GOOGLE_TAG_ID = "GTM-T3WW3M7W";
export const GOOGLE_ADS_ID = "AW-18636371343";
export const META_PIXEL_ID = "1472682541666590";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: unknown;
  loaded: boolean;
  version: string;
};
type TagWindow = Window & { gtag?: (...args: unknown[]) => void; fbq?: Fbq; _fbq?: Fbq };

let googleLoaded = false;
let metaActive = false;

function loadGoogleTag() {
  if (googleLoaded || document.querySelector("script[data-google-tag]")) return;
  googleLoaded = true;
  const host = window as TagWindow;
  host.gtag?.("set", "developer_id.dZjgwMW", true);
  host.gtag?.("set", { page_location: safeTrackingUrl(window.location.href), page_referrer: safeTrackingUrl(document.referrer), allow_ad_personalization_signals: false, allow_google_signals: false, user_data: null });
  ensureGoogleStarted();
  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`;
  script.async = true;
  script.dataset["googleTag"] = "";
  document.head.appendChild(script);
}

function loadMetaPixel() {
  const host = window as TagWindow;
  if (host.fbq) {
    host.fbq("consent", "grant");
    metaActive = true;
    return;
  }
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  host.fbq = fbq;
  if (!host._fbq) host._fbq = fbq;
  const script = document.createElement("script");
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  script.async = true;
  document.head.appendChild(script);
  // No automatic button or form detection, and no customer matching data.
  fbq("set", "autoConfig", false, META_PIXEL_ID);
  fbq("init", META_PIXEL_ID, {}, { agent: "lovable" });
  fbq("track", "PageView");
  metaActive = true;
}

/** Query fields that could identify a student; removed from the address before any tag can read it. */
const PERSONAL_FIELD = /^(e-?mail|phone|mobile|tel|whatsapp|name|first_?name|last_?name|full_?name|dob|age|score|marks|rank|answers?|password|token|otp)$/i;
const SAFE_QUERY = /^(utm_(source|medium|campaign|term|content|id)|gclid|gbraid|wbraid|msclkid|fbclid|_gl)$/;

function functionalQuery(path: string, key: string, value: string): boolean {
  if (path === "/blog" || path === "/blog/") {
    if (key === "page") return /^\d{1,5}$/.test(value) && Number(value) > 0;
    if (key === "category") return ["JEE", "NEET", "NDA", "Exam Updates", "Preparation Strategy", "Study Resources"].includes(value);
    if (key === "tag") return /^[a-z0-9 -]{1,80}$/i.test(value) && safeAttributionValue(value);
  }
  if (path === "/presentation" && key === "scene") return /^\d{1,2}$/.test(value) && Number(value) >= 1 && Number(value) <= 21;
  if (/calculator|predictor|^\/tools/.test(path)) return /^(target|correct|wrong|incorrect|unattempted|bonus|attempts|total|attempted|goal|completed|days|rest|mcorrect|mwrong|munanswered|gcorrect|gwrong|gunanswered)$/.test(key) && /^\d{1,4}(\.\d{1,2})?$/.test(value);
  return false;
}

export function withoutPersonalFields(search: string, pathname = "/"): string {
  const params = new URLSearchParams(search);
  for (const [key, value] of [...params]) {
    if (functionalQuery(pathname, key, value)) continue;
    const unsafeValue = key === "_gl" ? value.length > 2048 || !/^[a-z0-9_*.-]+$/i.test(value) : !safeAttributionValue(value);
    if (PERSONAL_FIELD.test(key) || !SAFE_QUERY.test(key) || unsafeValue) params.delete(key);
  }
  const out = params.toString();
  return out ? `?${out}` : "";
}

export function scrubAddress() {
  const clean = withoutPersonalFields(window.location.search, window.location.pathname);
  if (clean === window.location.search) return;
  const hash = /^#[a-z0-9_-]{1,80}$/i.test(window.location.hash) ? window.location.hash : "";
  window.history.replaceState(window.history.state, "", window.location.pathname + clean + hash);
}

async function sync() {
  const allowed = (await canTrack("advertising")) && trackingAllowed("advertising");
  setClickIdPermission(allowed);
  attributionSearch();
  if (allowed) {
    scrubAddress();
    if (readChoice("advertising") === null) applySignals("advertising", "granted");
    loadGoogleTag();
    loadMetaPixel();
    return;
  }
  if (metaActive) {
    (window as TagWindow).fbq?.("consent", "revoke");
    metaActive = false;
  }
  // A loaded Google tag keeps running in this page, so a withdrawal starts a clean one.
  if (googleLoaded) reloadTrackingPage();
}

/** Starts the tags when allowed and follows later changes; returns the unsubscribe. */
export function startAdTags(): () => void {
  void sync();
  return onConsentChange(() => void sync());
}

/** Engagement events Meta receives from this site. Never a registration or a sale. */
const META_ENGAGEMENT: Record<string, string> = {
  landing_page_view: "LandingPageView",
  rankup_handoff: "RankUpOutboundClick",
};
const META_FIELDS = ["exam", "cta", "entry_path", "landing_page", "intent"] as const;

export function sendAdEngagement(event: string, properties: Record<string, unknown>): boolean {
  const name = META_ENGAGEMENT[event];
  if (!name || !metaActive || typeof window === "undefined" || !trackingAllowed("advertising")) return false;
  const data: Record<string, string> = {};
  for (const field of META_FIELDS) {
    const value = properties[field];
    if (typeof value === "string") data[field] = value;
  }
  (window as TagWindow).fbq?.("trackCustom", name, data);
  return true;
}
