import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import { CookieConsent, CookieSettingsButton } from "@/components/consent/CookieConsent";
import { GA4_MEASUREMENT_ID, GOOGLE_ADS_ID, GOOGLE_TAG_ID, META_PIXEL_ID } from "@/lib/ad-tags";

/** Google Consent Mode defaults; must stay the first script in the head. */
const CONSENT_DEFAULTS = "window.consentAskEverywhere = true;\nwindow.dataLayer = window.dataLayer || [];\nfunction gtag() {\n  dataLayer.push(arguments);\n}\nvar outsideConsentRegions = window.consentAskEverywhere === true ? \"denied\" : \"granted\";\ngtag(\"consent\", \"default\", {\n  analytics_storage: outsideConsentRegions,\n  ad_storage: outsideConsentRegions,\n  ad_user_data: outsideConsentRegions,\n  ad_personalization: outsideConsentRegions,\n});\ngtag(\"consent\", \"default\", {\n  analytics_storage: \"denied\",\n  ad_storage: \"denied\",\n  ad_user_data: \"denied\",\n  ad_personalization: \"denied\",\n  wait_for_update: 500,\n  region:\n    \"AT,BE,BG,HR,CY,CZ,DK,EE,FI,FR,DE,GR,HU,IE,IT,LV,LT,LU,MT,NL,PL,PT,RO,SK,SI,ES,SE,IS,LI,NO,GB,CH,RE,GP,MQ,GF,YT,MF,AX,CA-QC\".split(\n      \",\",\n    ),\n});\n(function () {\n  var signals = {\n    analytics: [\"analytics_storage\"],\n    advertising: [\"ad_storage\", \"ad_user_data\", \"ad_personalization\"],\n  };\n  for (var purpose in signals) {\n    var choice = null;\n    try {\n      var saved = JSON.parse(localStorage.getItem(\"cookie_consent_\" + purpose) || \"null\");\n      if (\n        saved && typeof saved.at === \"number\" && Number.isFinite(saved.at) && saved.at > 0 && saved.at <= Date.now() &&\n        (saved.choice === \"denied\" || (saved.choice === \"granted\" && Date.now() - saved.at < 365 * 86400000))\n      ) {\n        choice = saved.choice;\n      }\n    } catch (e) {}\n    if (navigator.globalPrivacyControl === true) choice = \"denied\";\n    if (!choice) continue;\n    var update = {};\n    signals[purpose].forEach(function (signal) {\n      update[signal] = signal === \"ad_user_data\" || signal === \"ad_personalization\" ? \"denied\" : choice;\n    });\n    gtag(\"consent\", \"update\", update);\n  }\n})();\n";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
        <CookieSettingsButton className="mt-6 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground" />
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: import("@tanstack/react-router").ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
        <CookieSettingsButton className="mt-6 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground" />
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Consent Mode defaults first, then Google Tag Manager and the Meta Pixel on every page. GTM's
    // Google tags follow the consent signals; an explicit refusal revokes the Pixel (src/lib/ad-tags.ts).
    scripts: [{ children: CONSENT_DEFAULTS }, { children: GTM_SNIPPET }, { children: GTAG_SNIPPET }, { children: META_PIXEL_SNIPPET }],
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Rank Sarthi | AI Mock Tests for JEE, NEET & NDA" },
      {
        name: "description",
        content:
          "India's AI-powered mock test platform for JEE, NEET & NDA. Get diagnosis, not just scores. Start free.",
      },
      { name: "author", content: "Rank Sarthi" },
      { property: "og:site_name", content: "Rank Sarthi" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

/** Standard Google Tag Manager loader, placed right after the Consent Mode defaults. */
// Head scripts re-run on in-app navigation, so each snippet guards itself to run once per page load.
const GTM_SNIPPET = `if(!window.__rsGtm){window.__rsGtm=true;(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.dataset.googleTag='';j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GOOGLE_TAG_ID}');}`;

/**
 * Supplied Google tag (gtag.js) for GA4 and Google Ads. GA4 sends the first page view itself and the
 * stream's Enhanced measurement counts in-app navigation; src/lib/ga4.ts adds only custom events.
 */
const GTAG_SNIPPET = `if(!window.__rsGtag){window.__rsGtag=true;(function(d){var j=d.createElement('script');j.async=true;j.dataset.rsGa4='';j.src='https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}';d.head.appendChild(j);})(document);
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());
gtag('config','${GA4_MEASUREMENT_ID}',{allow_google_signals:false,allow_ad_personalization_signals:false});
gtag('config','${GOOGLE_ADS_ID}');}`;

/**
 * Supplied Meta Pixel code. A saved refusal or Global Privacy Control revokes it before the first
 * PageView; automatic button/form detection stays off so no form data reaches Meta.
 */
const META_PIXEL_SNIPPET = `if(!window.__rsPixel){window.__rsPixel=true;
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
(function(){var refused=navigator.globalPrivacyControl===true;try{var saved=JSON.parse(localStorage.getItem('cookie_consent_advertising')||'null');if(saved&&saved.choice==='denied')refused=true;}catch(e){}if(refused)fbq('consent','revoke');})();
fbq('set','autoConfig',false,'${META_PIXEL_ID}');
fbq('init','${META_PIXEL_ID}');
fbq('track','PageView');}`;

function RootShell({ children }: { children: ReactNode }) {
  // Hindi pages live under /hi; every other page is English.
  const hindi = useRouterState({ select: (state) => state.location.pathname === "/hi" || state.location.pathname.startsWith("/hi/") });
  return (
    <html lang={hindi ? "hi" : "en"}>
      <head>
        <HeadContent />
      </head>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GOOGLE_TAG_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
        {/* One hydrated wrapper, so the privacy dialog can hide the page behind it. */}
        <div className="contents">{children}</div>
        <CookieConsent />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
