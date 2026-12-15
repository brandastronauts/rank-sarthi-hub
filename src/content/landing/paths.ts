/**
 * Campaign landing page paths. Kept in its own tiny module so campaign
 * scoping can import it without pulling landing copy into every page.
 */
export const LANDING_PATHS = [
  "/nda-mock-test",
  "/jee-main-mock-test",
  "/neet-mock-test",
  "/free-mock-tests",
] as const;
export type LandingPath = (typeof LANDING_PATHS)[number];
