/**
 * Conversion event contract for campaign landing pages.
 *
 * Rank Sarthi can only observe what happens on this site: the page view and
 * the button click. Registration, tests and payment happen on the RankUp
 * sites, so those events must be fired there, from confirmed data.
 */
export const CONVERSION_EVENTS = {
  landing_page_view: { firedBy: "ranksarthi", trigger: "Landing page viewed" },
  cta_click: { firedBy: "ranksarthi", trigger: "Primary or secondary button selected" },
  registration_started: { firedBy: "rankup", trigger: "Registration form opened" },
  sign_up: { firedBy: "rankup", trigger: "Account created" },
  verified_registration: { firedBy: "rankup", trigger: "Account verification completed" },
  mock_test_started: { firedBy: "rankup", trigger: "Assessment started" },
  mock_test_completed: { firedBy: "rankup", trigger: "Assessment submitted" },
  view_item: { firedBy: "rankup", trigger: "Paid plan viewed" },
  begin_checkout: { firedBy: "rankup", trigger: "Checkout started" },
  purchase: { firedBy: "rankup", trigger: "Payment confirmed, with a unique transaction id" },
} as const;
export type ConversionEvent = keyof typeof CONVERSION_EVENTS;
