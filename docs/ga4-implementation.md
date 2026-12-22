# Rank Sarthi GA4 — preview implementation and deployment checks

18 December 2026. Scope: this marketing website only. No portal, campaign, production deployment or analytics-account setting was changed.

## Setup

- Reads the saved `GOOGLE_ANALYTICS_MEASUREMENT_ID` through a server function. The returned value is a validated public web measurement ID, not an API credential. No secret-bearing .env file is committed.
- Property supplied by the business: 570902254. Property ownership, links and stream settings have not been independently verified.
- Update (owner decision): the supplied gtag.js snippet for `G-HXSCG21B8T` and `AW-18636371343` loads on every page from the root head before consent, under Consent Mode defaults. GA4 sends the first page view itself and the stream's Enhanced measurement counts in-app (history) navigation, so `src/lib/ga4.ts` sends only custom events and stops on an explicit analytics refusal or known minor. `G-HXSCG21B8T` is the code default; `GOOGLE_ANALYTICS_MEASUREMENT_ID` still overrides it.
- Original design (superseded): one direct GA4 `gtag.js` loader after explicit analytics consent; one config with `send_page_view: false`. Existing GTM-T3WW3M7W, AW-18636371343 and Meta 1472682541666590 remain unchanged. GTM was not proven to provide a working API for this new GA4 destination, so the direct loader is intentionally distinct from GTM, not a replacement container.
- Consent is requested everywhere. Analytics permission never grants advertising permission. GPC and known-minor signals block the new measurement. Invalid/expired/future grants do not authorise tags. Both purposes can be withdrawn together with one clean reload.
- GA4 events are explicitly targeted to the GA4 ID and carry `site=ranksarthi`. One page_view per pathname transition, including SPA back/forward; one landing_page_view for the current campaign page. Hash-only and query-only changes do not count as new pages. Page views upon a new grant count the current page; blocked historical clicks are not replayed.
- The existing pipeline forwards primary_cta_click, secondary_cta_click, pricing_cta_click, exam_selection, resource_click, outbound_rankup_click and rankup_handoff. Existing `exam_selected` is mapped to GA4 `exam_selection` without changing other receivers. Landing views are centrally paired with route views so a component mount cannot duplicate them.
- Bounded fields: exam, landing_page, controlled CTA position, entry_path, destination_domain/path and intent. No free-text CTA labels, student identity, emails, phone, ages, scores, answers or arbitrary fields. GA4 page_location/referrer/title are sanitised, with no raw queries/fragments. Approved UTM labels are copied into standard campaign fields. Google signals, personalisation and user-provided data are disabled in site code; ad_user_data/ad_personalization remain denied.
- Functional blog filters/pagination, presentation scene links, calculator prefills and safe in-page anchors are preserved in the address; their query values are never included in explicit GA4 page URLs. Unknown/personal query fields are removed before tag startup. Tags configured independently in GTM must also honour these safe page fields and consent.
- UTM labels remain on portal handoffs; click IDs require advertising permission. A valid current `_gl` is forwarded only with analytics consent and is not stored across pages. Automatic linker decoration is limited to the supplied domains; NDA onboarding remains withheld. No sign_up or purchase event is emitted by this marketing website.

## Known-minor safeguard — client review required

This marketing site has no age-verification flow or authenticated age source. The host can set `window.rankSarthiKnownMinor = true` **before tracking starts** to suppress both analytics and advertising. If it learns this later, it must set the flag and dispatch `consent-change` so loaded tags stop via a clean reload. No age is sent to Google or Meta. This does not identify unknown minors or prove valid guardian consent. The business must review its under-18 policy and provide an approved identification/guardian-consent process; no age form or claim of compliance was added.

## Checks

Browser tests use the running app, the real consent controls, navigation and CTA handlers, with Google/Meta scripts and portal destinations intercepted locally. Thus no synthetic event reaches provider accounts. A script request proves the configured loader is attempted; queued gtag commands prove app dispatch, not Google processing or receipt.

PASS:
- No Google/Meta script requests before a choice or after rejection.
- Analytics-only: one GA4 loader/config/page_view/landing_page_view, no GTM or Meta loader.
- Accept all: one GA4 loader plus the existing GTM and Meta, separate IDs unchanged.
- JEE CTA: one primary_cta_click, outbound_rankup_click and rankup_handoff; correct destination domain and /signup path; UTMs/rs_* preserved, click IDs advertising-gated, `_gl` analytics-gated, email removed.
- Main /diagnostic chooser: one mapped exam_selection and one rankup_handoff.
- NEET -> homepage -> browser Back: three page_view commands and two landing views, still one loader/config.
- Valid blog query remains in the address; explicit analytics page_location contains no query.
- Withdrawal and refresh: no GA4/advertising loaders or GA4 events.
- Known-minor signal and GPC: no tracking loaders or GA4 commands.
- Unit tests cover all requested engagement events, no sign_up/purchase, sanitisation, blocked-event non-replay, delayed configuration after withdrawal, missing config, functional query preservation, valid consent records and linker storage.

## Not verified / mandatory before production

1. In GA4 Admin -> Data streams -> web stream -> Enhanced measurement: disable automatic page views from browser-history changes before using these explicit SPA page views. Disable automatic form interactions, outbound click events and other enhanced measurements not approved here. `send_page_view: false` alone cannot guarantee that the account's enhanced-history setting is off. Documentation: https://developers.google.com/analytics/devguides/collection/ga4/views
2. Confirm GTM contains no second GA4 configuration or page-view sender for this measurement ID. No GTM account access was available. Confirm no second destination/connected tag re-enables unapproved data collection or sends analytics when analytics consent is denied.
3. Confirm Google signals, user-provided data/automatic collection, enhanced conversions and ad personalisation remain off in the relevant Google account settings. Register the `site` event parameter as a custom dimension if it should appear in standard GA4 reports.
4. Review the privacy-policy analytics addition and the minor-consent process above.
5. Prashant must deploy the approved repository changes to the server hosting ranksarthi.com, providing the same measurement-ID environment variable to the server runtime. Nothing was published or deployed here. Portals remain untouched.
6. After approved deployment, use Tag Assistant and GA4 DebugView/Realtime to verify receipt, safe payloads, one page view per route, consent blocking, linked-domain behaviour and absence of duplicate GTM senders. No provider receipt, counted conversion or cross-domain session continuity is claimed by these local tests.

## Source guidance

- GA4 configuration: https://developers.google.com/analytics/devguides/collection/ga4/reference/config
- Google cross-domain linker: https://developers.google.com/tag-platform/devguides/cross-domain
- Existing portal conversion specification remains `docs/rankup-conversion-tracking.md`; this document supersedes its historical statement that GA4 was absent on the marketing website, not its portal instructions.
