# Conversion tracking: Rank Sarthi and the RankUp portals

Status: marketing-site part built in preview (16 Dec 2026). Portal part is a specification for the JeeRankUp / NeetRankUp team; nothing below the "Portal-side change" heading exists yet.

## Who owns what

| Code | Where it lives | State found in the audit |
|------|----------------|--------------------------|
| ranksarthi.com (this project) | this repository | Google tag `GTM-T3WW3M7W` (feeds Google Ads `AW-18636371343`) was loading for every visitor with no consent control. No Meta Pixel, no GA4, no consent banner. |
| jeerankup.com, neetrankup.com | separate Next.js applications, not in this project | `/signup` loads no Google tag, no GTM, no Meta Pixel. No registration can be counted today. |
| ndarankup.com | separate | Onboarding withheld; NDA stays website engagement only. |

IDs supplied by the business (not read from the accounts: neither Google Ads nor Meta is connected to this project):

- Google tag / container: `GTM-T3WW3M7W`
- Google Ads account 254-794-2599, conversion ID `18636371343`
- Action "Rank Sarthi - Completed registration": `send_to = AW-18636371343/fAbrCLrQ-swdEI_rwbZF`
- Meta dataset / Pixel: `1472682541666590` (ad account 1430605555928705)

## Marketing site (built)

### Consent
- `src/lib/consent.ts` stores one answer per purpose (`analytics`, `advertising`); the first `<head>` script sets Google Consent Mode defaults.
- `src/components/consent/CookieConsent.tsx`: "Your privacy choices" dialog with **Reject all** / **Accept all** / **Cookie settings**; permanent "Cookie settings" control in both footers and on the 404 and error pages. On `/privacy-policy` it is a bottom panel so the policy can be read first.
- The visitor is asked wherever a location lookup (`/cdn-cgi/trace`) says consent is required **or the lookup fails**. ranksarthi.com is served by its own nginx host where that lookup returns 404, so on ranksarthi.com every visitor is asked and no advertising tag loads before "Accept".
- Global Privacy Control counts as a refusal. GTM is loaded on every page (root head, after the Consent Mode defaults); a withdrawal reaches its Google tags as a Consent Mode update. The Meta Pixel also loads on every page from the root head before any choice; an explicit refusal or GPC revokes it, and each in-app route change sends one PageView.

### Tags (`src/lib/ad-tags.ts`)
Loaded only when the advertising choice allows it, once per page:
- Google: the existing `gtm.js?id=GTM-T3WW3M7W` (no second Google tag added), loaded from the root head before consent with Consent Mode defaults denied.
- Meta Pixel `1472682541666590`, initialised with empty user data (no advanced matching) and `autoConfig` off (no automatic button/form detection).
- Before either loads, personal-looking query fields (`email`, `phone`, `name`, `dob`, `score`, …) are removed from the address bar so a tag can never read them from the page URL.

### Events sent from the marketing site
| Event | Receiver | Fields | Meaning |
|-------|----------|--------|---------|
| Page view | Google tag (automatic), Meta `PageView` | page URL (personal fields removed), referrer | engagement |
| `landing_page_view` | `dataLayer`; Meta `LandingPageView` only if advertising was already allowed when the page opened | `landing_page`, `entry_path`, `exam` | engagement |
| `primary_cta_click`, `secondary_cta_click`, `pricing_cta_click`, `exam_selection`, `resource_click`, `outbound_rankup_click` | `dataLayer` only | `landing_page`, `cta`, `cta_label`, `exam`, `destination_origin` / `destination_path` | engagement |
| `rankup_handoff` | `dataLayer`; Meta custom event `RankUpOutboundClick` | `exam`, `cta`, `entry_path`, `intent` (`landing_page` when present) | outbound click, **never a registration** |

No `CompleteRegistration`, no Google Ads conversion and no `Purchase` is ever fired from ranksarthi.com.

### Attribution on sign-up links (`buildRankUpHandoff`, `attributionSearch`)
- `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `utm_id` are passed through exactly as they arrived, always.
- `gclid`, `gbraid`, `wbraid`, `fbclid`, `msclkid` are passed and kept (session only) **only when advertising is allowed**.
- `rs_source`, `rs_exam`, `rs_entry_path`, `rs_cta` are always added.
- Fix: Rank Sarthi's own `utm_source=ranksarthi / utm_medium / utm_campaign` labels are now added **only when the visit arrived with no campaign field at all**. Previously a visit carrying only a click identifier (Google auto-tagging) or a partial utm set was relabelled as a Rank Sarthi referral.
- Only allow-listed fields reach `jeerankup.com` / `neetrankup.com`; everything else is dropped. Links work unchanged with no parameters or with tracking declined. New-tab and copy-link routes get the same address as a click.

## Portal-side change (JeeRankUp and NeetRankUp, to be done by the portal team)

Same change in both applications.

### 1. Root layout (`app/layout.tsx`)
- Consent: the portal is a different domain, so the choice made on ranksarthi.com does not carry over. Add the portal's own advertising choice and load the tags below only when it allows them.
- Google tag, once: `https://www.googletagmanager.com/gtag/js?id=AW-18636371343` then `gtag('js', new Date()); gtag('config', 'AW-18636371343');`. Do not also load `GTM-T3WW3M7W` on the portal, or page views are counted twice.
- Meta Pixel, once: `fbq('init', '1472682541666590'); fbq('track', 'PageView');`
- Keep **Enhanced conversions** off in Google Ads (Goals → Settings) and **Automatic advanced matching** off in Meta Events Manager (dataset settings).

### 2. Attribution on arrival (first page load, before any redirect)
Read only these query fields and store them first-party, then save them against the account at sign-up: `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `utm_id`, `rs_source`, `rs_exam`, `rs_entry_path`, `rs_cta`, and, when the portal's advertising choice allows, `gclid`, `gbraid`, `wbraid`, `fbclid`. The Google tag and the Pixel read `gclid` / `fbclid` from the landing URL themselves, so the sign-up page must be the first page loaded with them still in the address.

### 3. Registration — the only primary conversion
Fire in the success handler of the **verification** call (OTP/email verified and account created), using the server's response, never on a route visit, form open, button click or failed attempt.

Server response must include an opaque id and a one-time flag, for example `{ registration_event_id: "reg_<random account uuid>", registration_reported: false }`. The id must not be or contain an email, phone number or name.

```ts
function reportRegistration(eventId: string, exam: "jee" | "neet") {
  const key = `reg_reported_${eventId}`;
  if (localStorage.getItem(key)) return;          // refresh, back, retry
  localStorage.setItem(key, "1");
  gtag("event", "conversion", {
    send_to: "AW-18636371343/fAbrCLrQ-swdEI_rwbZF",
    transaction_id: eventId,                       // Google de-duplicates on this
  });
  fbq("track", "CompleteRegistration", { content_name: exam }, { eventID: eventId });
}
// after verify succeeds and only if !registration_reported:
reportRegistration(res.registration_event_id, exam);
await api.post("/me/registration-reported");      // server flag: never offered again on another device
```
In Google Ads set the action's count to **One**.

### 4. Diagnostic (secondary, not for bidding)
- On the server-confirmed start: `fbq('trackCustom','DiagnosticStart',{exam},{eventID:'ds_<attempt id>'})` and `gtag('event','diagnostic_start',{exam})`.
- On the server-confirmed submit: `DiagnosticComplete` / `diagnostic_complete` with `eventID:'dc_<attempt id>'`.
- No scores, answers or topics in any field.

### 5. Purchase (prepare; switch on only when verifiable)
- Fire only after the payment gateway confirms a captured/settled order to the server (webhook or verified signature), from the order record, not from a "thank you" route.
- Google: needs its own **Purchase** conversion action (a new label; do not reuse the registration label): `gtag('event','conversion',{send_to:'AW-18636371343/<purchase label>', value:<amount paid in INR>, currency:'INR', transaction_id:'<order id>'})`.
- Meta: `fbq('track','Purchase',{value:<amount>,currency:'INR'},{eventID:'<order id>'})`.
- The order id must be the stable internal order id, not a phone number or email.
- Conversions API later: send the same `event_name` and `event_id` from the server so Meta de-duplicates. The access token is a server secret; it must never appear in frontend code. This is a separate, secure configuration step.

### 6. Never
Names, emails, phone numbers, ages, exam scores, answers, in any tag field or URL. NDA: no registration or purchase event until its own sign-up works.

## Test record (16 Dec 2026, preview, automated browser with a desktop Chrome identity)

Tagged URL used: `?utm_source=google&utm_medium=cpc&utm_campaign=test_dec&utm_content=ad1&utm_term=mock+test&gclid=TESTGCLID&fbclid=TESTFBCLID&email=a%40b.com`. The portal was a stub page, so no real account was created.

| Check | JEE `/jee-main-mock-test` | NEET `/neet-mock-test` |
|-------|---------------------------|------------------------|
| Before a choice: requests to Google or Meta | 0 | 0 |
| Declined: requests to Google or Meta for the whole journey | 0 | 0 |
| Declined: destination | `jeerankup.com/signup`, 5 utm kept, rs_* present, no gclid/fbclid/email | `neetrankup.com/signup`, same |
| Accepted: Google tag | loaded once, hits left the browser | loaded once, hits left the browser |
| Accepted: Meta requests (`facebook.com/tr`, id 1472682541666590) | `PageView`, `RankUpOutboundClick` | `PageView`, `RankUpOutboundClick` |
| Accepted: destination | 5 utm + gclid + fbclid + rs_*; email dropped; email absent from Meta requests | same |

Also passed: direct visit (credited to ranksarthi, navigation unchanged); gclid-only visit declined (no click id, not relabelled); choice remembered after refresh; withdrawal (page restarts, no further tag requests, stored click ids removed, utm kept); policy-page panel; 404 page control; 390 px phone.

**Simulated vs received.** These checks show the requests leaving the browser. They do not show receipt: Google Tag Assistant, Meta Test Events and GA4 DebugView were not used (no GA4 property exists, and neither ad account is connected here). Failed sign-up, verified sign-up, refresh and retry on the portals could not be tested because the portals carry no tags yet.
