> [!IMPORTANT]
> Avoid rewriting published git history by force pushing, rebasing, amending,
> or squashing commits that have already been pushed.
>
> Keep the connected branch in a working state.

- Contact enquiries are stored in the contact_enquiries table via a server function (service role only, no client access); all official company details render from src/content/company.ts. Why: no drift in contact/structured data, no public read of personal data.
- Public faculty discovery and attribution must use the filtered public profile collection; direct profile lookup remains separate. Why: profiles can be temporarily hidden without deleting approved records or internal assignments.
- Homepage carousel uses the approved editorial variant of FacultyCard; the About directory retains its existing variant and detailed biographies remain on profile pages. Why: a homepage-only design rollout must preserve unrelated faculty surfaces and content.
- Unapproved editorial faculty design examples stay on an isolated noindex preview route and read existing approved profile records. Why: one-profile review must not alter all public faculty surfaces before approval.
- Faculty discovery includes Biology profiles, but subject-pool membership and page-review assignments remain separately approved. Why: a faculty biography must not imply a syllabus or chapter review occurred.
- Faculty portraits use root-relative public image files, not preview-host asset proxy URLs. Why: custom-domain deployments must serve the genuine portraits without depending on preview infrastructure.
- Rank Sarthi owns acquisition through a referral-safe outbound handoff; each RankUp site owns diagnostics, accounts, results, plans, and payments. Why: marketing must not duplicate product logic it cannot verify.
- NEET commercial surfaces consume one shared offer configuration. Why: approved prices, add-ons, calculations, and terms must stay consistent sitewide.
- The launch-offer ticker, homepage hero button and popup share one provider (src/components/campaign/LaunchOffer.tsx) fed only by the RankUp launch-offer APIs via src/lib/launch-offer.ts; page scope comes from campaignFor (suppressed on commercial, institute and NDA pages) and launchOfferExamsForPath. Why: real places/values only, claim_url used verbatim, no exam-conflicting or NDA promotion until approved.
- All RankUp handoffs go through buildRankUpHandoff with the controlled rs_cta vocabulary; only ONBOARDING_EXAMS get product links (exam pages hand off directly, general pages use the chooser, NDA pages go to NDA resources); contract in docs/rankup-handoff-contract.md. Why: one link rule, and NDARankUp is withheld without touching NDA content.
- Official Physics unit wording and unit-to-route ownership for JEE Main and NEET live only in src/content/physics-units.ts; syllabus maps, hubs and chapter "Official syllabus unit" labels read it. Why: no fuzzy name matching or drift between exams.
- Retired duplicate routes use UrlRecord.redirectTo (301 in the chapter loader, excluded from hubs and sitemaps) instead of deletion. Why: keeps old links working with no 404s.
- Server-side code must be Worker-safe: import cheerio only as "cheerio/slim" and never make loopback HTTP calls to the app's own API from SSR (use createServerFn instead). Why: both crash every page on the published host while working in the preview.
- Public RankUp coupons on /offers come only from the three platform APIs via the cached server function in src/server/public-coupons.ts, validated in src/content/offers/coupons.ts; "Apply" links go through buildRankUpHandoff with rs_cta=offer. Why: coupons stay live without code changes, the shared server IP stays under the API rate limit, and no off-origin redeem link is ever followed.
- Operator-supplied PYQ copies are hosted as CDN assets and mapped only through src/content/resources/pyq-manifest.ts with RANK_SARTHI_HOSTED_COPY provenance. Why: one mapping, and hosted copies are never labelled official NTA.
- Faculty credentials use central AcademicCredential records and shared badges with correctly named supplied artwork; bundle institution logos due to custom-domain CDN 404s. Why: consistent credentials and working logos, without implying endorsement.
- Chapter and info-page records are read only through server functions in src/content/page-content.functions.ts, never imported by route modules. Why: route loaders ship to the browser, and importing the records put ~5 MB of content into every page's JavaScript.
- The browser Supabase auth attacher is not registered in src/start.ts while no server function uses requireSupabaseAuth. Why: it bundled the whole backend client into every page; re-add it with the first protected function.
- Blog posts that must stay reachable but undiscoverable are listed in src/content/blog/visibility.ts (noindex,follow; excluded from listings, related posts, sitemaps, llms.txt). Why: one rule instead of per-surface filters.
- Trailing-slash URLs get a permanent 301 in src/server.ts. Why: canonicals never end in "/" and the router's default is a temporary 307.
- Institutes is one scoped landing page with direct navigation and explicit one-hop legacy/child anchor redirects; its preview record stays noindex until release approval. Why: no duplicate institute content or student journey changes.
- B2B intake uses a validated server function, testable server-only processor and lazy protected storage; structured messages use the existing enquiry table. Activation fails closed until recipient/process verification and deployment approval. Why: no unmonitored leads or production schema changes.
- B2B campaign eligibility imports only the small institute policy module, not page copy. Why: institute copy must not enter every student page's JavaScript bundle.
- Publisher uses a shared lockup/bundled logo and one book catalogue/block; missing covers stay absent. Why: consistent genuine artwork and details.
- Social links use one account list and shared renderer. Why: footer and Contact destinations stay consistent.
- The /presentation showcase is self-contained: scenes, screenshots and feature inventory live in src/content/presentation/*, components in src/components/presentation/*, and it touches no shared site components. Why: the investor showcase must not alter live site journeys or SEO.
- Website tracking scripts belong in the root route head, with dataLayer initialized before the asynchronous container script. Why: every page shares one initialization without navigation duplicates.
