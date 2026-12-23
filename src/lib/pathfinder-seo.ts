import { absolute } from "@/content/registry";
import { PATHFINDER_COPY } from "@/content/pathfinder/copy";
import type { PathfinderLang } from "@/content/pathfinder/data";
import { PATHFINDER_PATHS } from "@/lib/pathfinder";
import { breadcrumbSchema } from "@/lib/schema";
import { buildHead } from "@/lib/seo";

const LOCALE: Record<PathfinderLang, { og: string; tag: string }> = {
  en: { og: "en_IN", tag: "en-IN" },
  hi: { og: "hi_IN", tag: "hi-IN" },
};

/** Self canonical, reciprocal en-IN / hi-IN alternates and x-default English for both Pathfinder pages. */
export function pathfinderHead(lang: PathfinderLang) {
  const copy = PATHFINDER_COPY[lang];
  const url = PATHFINDER_PATHS[lang];
  const other: PathfinderLang = lang === "en" ? "hi" : "en";
  const head = buildHead({
    url,
    title: copy.seoTitle,
    description: copy.seoDescription,
    ogType: "website",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: copy.h1,
        url: absolute(url),
        description: copy.seoDescription,
        inLanguage: LOCALE[lang].tag,
        isAccessibleForFree: true,
        publisher: { "@type": "Organization", name: "Rank Sarthi", url: absolute("/") },
      },
      breadcrumbSchema(url),
    ].filter(Boolean),
  });
  return {
    ...head,
    meta: [
      ...head.meta.filter((entry) => entry["property"] !== "og:locale"),
      { property: "og:locale", content: LOCALE[lang].og },
      { property: "og:locale:alternate", content: LOCALE[other].og },
    ],
    links: [
      ...head.links,
      { rel: "alternate", hrefLang: "en-IN", href: absolute(PATHFINDER_PATHS.en) },
      { rel: "alternate", hrefLang: "hi-IN", href: absolute(PATHFINDER_PATHS.hi) },
      { rel: "alternate", hrefLang: "x-default", href: absolute(PATHFINDER_PATHS.en) },
      // Devanagari glyphs; the Latin fonts stay first in the font tokens.
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap" },
    ],
  };
}
