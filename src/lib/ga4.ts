import { onConsentChange, readChoice } from "./consent";
import { attributionSearch, setAnalyticsLinkerPermission } from "./acquisition";
import { scrubAddress } from "./ad-tags";
import { GA4_EVENTS, ensureGoogleStarted, knownMinor, landingForPath, safeGa4Fields, safeTrackingPath, safeTrackingUrl, trackingAllowed } from "./tracking-policy";

type Host = Window & { gtag?: (...args: unknown[]) => void };
let measurementId: string | null = null;
let configured = false;
let active = false;
let route = "";
let lastViewedRoute = "";
let previousLocation = "";
let pending: Promise<void> | null = null;
function command(...args: unknown[]) { (window as Host).gtag?.(...args); }
/**
 * GA4 loads on every page from the root head and runs under Consent Mode before a choice, like GTM.
 * Only an explicit analytics refusal or a known minor stops it.
 */
function measuring(): boolean {
  return typeof window !== "undefined" && !knownMinor() && readChoice("analytics") !== "denied";
}
function locationFields() {
  // Keep approved campaign labels without putting the raw query in page_location.
  const campaign: Record<string, string> = {};
  const inbound = new URLSearchParams(attributionSearch());
  for (const [utm, field] of [["utm_source", "campaign_source"], ["utm_medium", "campaign_medium"], ["utm_campaign", "campaign_name"], ["utm_content", "campaign_content"], ["utm_term", "campaign_term"], ["utm_id", "campaign_id"]] as const) {
    const value = inbound.get(utm);
    if (value) campaign[field] = value;
  }
  return {
    ...campaign,
    page_location: window.location.origin + safeTrackingPath(window.location.pathname),
    page_referrer: previousLocation || safeTrackingUrl(document.referrer),
    // Never read potentially personalised document titles.
    page_title: `Rank Sarthi ${safeTrackingPath(window.location.pathname)}`,
  };
}
function send(event: string, properties: Record<string, unknown> = {}) {
  if (!active || !measurementId || !measuring()) return false;
  command("event", event, { ...safeGa4Fields(properties), ...locationFields(), send_to: measurementId });
  return true;
}
/**
 * Page views come from Google itself: the head gtag config sends the first one and the stream's
 * Enhanced measurement sends one per in-app (history) navigation. Sending them here as well
 * counted every page twice. This adds only the landing-page event.
 */
function viewRoute() {
  if (!active || !route || route === lastViewedRoute || !measuring()) return;
  lastViewedRoute = route;
  const landing = landingForPath(route);
  if (landing) send("landing_page_view", { ...landing, entry_path: route });
}
export function noteGa4Route(pathname: string) {
  if (pathname === route) return;
  if (route) previousLocation = window.location.origin + safeTrackingPath(route);
  route = pathname;
  if (configured) command("set", locationFields());
  viewRoute();
}
/** No blocked clicks are queued/replayed. The current page is counted on grant. */
export function startGa4(getConfig: () => Promise<{ measurementId: string | null }>): () => void {
  let disposed = false;
  const sync = async () => {
    // Cross-domain linker ids travel only with an explicit analytics grant.
    setAnalyticsLinkerPermission(trackingAllowed("analytics"));
    if (!measuring()) {
      active = false;
      if (measurementId) (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = true;
      return;
    }
    if (!measurementId) {
      pending ??= getConfig().then((config) => { measurementId = config.measurementId; }).catch(() => {}).finally(() => { pending = null; });
      await pending;
    }
    if (disposed || !measuring() || !measurementId) return;
    scrubAddress();
    (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = false;
    if (!configured) {
      configured = true;
      command("set", "developer_id.dZjgwMW", true);
      ensureGoogleStarted();
      command("set", { ...locationFields(), allow_google_signals: false, allow_ad_personalization_signals: false, ads_data_redaction: true, user_data: null });
      command("set", "linker", { domains: ["ranksarthi.com", "jeerankup.com", "neetrankup.com", "ndarankup.com"] });
      command("config", measurementId, {
        send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
        allow_enhanced_conversions: false, user_id: null, user_data: null, ...locationFields(),
      });
      // GTM alone does not prove this separate destination has a working gtag loader.
      if (!document.querySelector("script[data-rs-ga4]")) {
        const script = document.createElement("script");
        script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
        script.async = true;
        script.dataset["rsGa4"] = "";
        document.head.appendChild(script);
      }
    }
    active = true;
    viewRoute();
  };
  void sync();
  const stop = onConsentChange(() => void sync());
  return () => { disposed = true; stop(); };
}
export function sendGa4Engagement(event: string, properties: Record<string, unknown>): boolean {
  if (event === "exam_selected") event = "exam_selection";
  // Landing views belong to the explicit route view, not a replay of mounting.
  if (event === "landing_page_view" || !(GA4_EVENTS as readonly string[]).includes(event)) return false;
  return send(event, properties);
}
