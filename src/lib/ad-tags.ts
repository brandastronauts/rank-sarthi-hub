import { applySignals, canTrack, onConsentChange, readChoice } from "@/lib/consent";
import { attributionSearch, setClickIdPermission } from "@/lib/acquisition";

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
  host.gtag?.("js", new Date());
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

export function withoutPersonalFields(search: string): string {
  const params = new URLSearchParams(search);
  for (const key of [...params.keys()]) if (PERSONAL_FIELD.test(key)) params.delete(key);
  const out = params.toString();
  return out ? `?${out}` : "";
}

function scrubAddress() {
  const clean = withoutPersonalFields(window.location.search);
  if (clean === window.location.search) return;
  window.history.replaceState(window.history.state, "", window.location.pathname + clean + window.location.hash);
}

async function sync() {
  const allowed = await canTrack("advertising");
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
  if (googleLoaded) window.location.reload();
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
  if (!name || !metaActive || typeof window === "undefined") return false;
  const data: Record<string, string> = {};
  for (const field of META_FIELDS) {
    const value = properties[field];
    if (typeof value === "string") data[field] = value;
  }
  (window as TagWindow).fbq?.("trackCustom", name, data);
  return true;
}
