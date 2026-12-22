import { createServerFn } from "@tanstack/react-start";
import { GA4_MEASUREMENT_ID } from "./ad-tags";

/** A GA web measurement ID is public configuration, not an API credential. */
export const getAnalyticsConfig = createServerFn({ method: "GET" }).handler(() => {
  // The server setting overrides the site's own stream ID.
  const id = process.env["GOOGLE_ANALYTICS_MEASUREMENT_ID"]?.trim() || GA4_MEASUREMENT_ID;
  return { measurementId: /^G-[A-Z0-9]+$/.test(id) ? id : null };
});
