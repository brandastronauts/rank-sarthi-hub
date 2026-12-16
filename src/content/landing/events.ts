/**
 * Conversion event contract for campaign landing pages.
 *
 * Rank Sarthi can only observe what happens on this site: the page view and
 * the click. Registration, tests and payment happen on the RankUp sites, so
 * those events must be fired there, from confirmed data. A click that leaves
 * for RankUp is never a registration or a sale.
 */
export const CONVERSION_EVENTS = {
  landing_page_view: { firedBy: "ranksarthi", trigger: "Landing page viewed (once per view)" },
  primary_cta_click: { firedBy: "ranksarthi", trigger: "Main button selected (header, hero, section, final, sticky)" },
  secondary_cta_click: { firedBy: "ranksarthi", trigger: "Secondary button selected" },
  pricing_cta_click: { firedBy: "ranksarthi", trigger: "Button inside the packages section selected" },
  exam_selection: { firedBy: "ranksarthi", trigger: "Exam card selected on the exam chooser" },
  outbound_rankup_click: { firedBy: "ranksarthi", trigger: "Any landing button that leaves for a RankUp site" },
  resource_click: { firedBy: "ranksarthi", trigger: "Free resource link selected" },
  registration_started: { firedBy: "rankup", trigger: "Registration form opened" },
  sign_up: { firedBy: "rankup", trigger: "Account created" },
  verified_registration: {
    firedBy: "rankup",
    trigger: "Account verification completed: the one primary conversion (Google Ads completed registration, Meta CompleteRegistration), once per account",
  },
  mock_test_started: { firedBy: "rankup", trigger: "Assessment started" },
  mock_test_completed: { firedBy: "rankup", trigger: "Assessment submitted" },
  view_item: { firedBy: "rankup", trigger: "Paid plan viewed" },
  begin_checkout: { firedBy: "rankup", trigger: "Checkout started" },
  purchase: { firedBy: "rankup", trigger: "Payment confirmed, with a unique transaction id" },
} as const;
export type ConversionEvent = keyof typeof CONVERSION_EVENTS;
