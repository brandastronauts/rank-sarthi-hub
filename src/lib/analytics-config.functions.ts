import { createServerFn } from "@tanstack/react-start";

/** A GA web measurement ID is public configuration, not an API credential. */
export const getAnalyticsConfig = createServerFn({ method: "GET" }).handler(() => {
  const id = process.env["GOOGLE_ANALYTICS_MEASUREMENT_ID"]?.trim() ?? "";
  return { measurementId: /^G-[A-Z0-9]+$/.test(id) ? id : null };
});
