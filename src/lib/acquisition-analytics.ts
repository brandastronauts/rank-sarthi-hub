import type { DiagnosticExam, RankUpIntent } from "./acquisition";
import { sendAdEngagement } from "./ad-tags";
import { sendGa4Engagement } from "./ga4";

export type AcquisitionEvent =
  | "homepage_view"
  | "diagnostic_cta_click"
  | "exam_chooser_view"
  | "exam_selected"
  | "rankup_handoff"
  | "landing_page_view"
  | "primary_cta_click"
  | "secondary_cta_click"
  | "pricing_cta_click"
  | "exam_selection"
  | "outbound_rankup_click"
  | "resource_click";

export type AcquisitionProperties = {
  exam?: DiagnosticExam;
  entry_path?: string;
  cta?: string;
  intent?: RankUpIntent;
  destination_origin?: string;
  /** Campaign landing page key and button, for landing-page events. */
  landing_page?: string;
  cta_label?: string;
  /** Rank Sarthi path a resource link opens. */
  destination_path?: string;
};

type AnalyticsWindow = Window & {
  dataLayer?: Array<Record<string, unknown>>;
  analytics?: { track?: (event: string, properties?: Record<string, unknown>) => void };
};

/** Instrumentation only: safely emits when the host has configured a receiver. */
export function emitAcquisitionEvent(event: AcquisitionEvent, properties: AcquisitionProperties = {}): boolean {
  if (typeof window === "undefined") return false;
  const host = window as AnalyticsWindow;
  const payload = { event, ...properties };
  let emitted = false;

  if (Array.isArray(host.dataLayer)) {
    host.dataLayer.push(payload);
    emitted = true;
  }
  if (typeof host.analytics?.track === "function") {
    host.analytics.track(event, properties);
    emitted = true;
  }
  // Advertising receives engagement only, and only with the visitor's permission.
  if (sendAdEngagement(event, properties)) emitted = true;
  if (sendGa4Engagement(event, properties)) emitted = true;
  return emitted;
}