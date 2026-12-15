import { absolute } from "@/content/registry";
import { getLandingPage } from "@/content/landing/pages";
import type { LandingPath } from "@/content/landing/paths";
import { breadcrumbSchema } from "@/lib/schema";
import { buildHead } from "@/lib/seo";

/** Head for a campaign landing page; robots follows the URL registry. */
export function landingHead(url: LandingPath) {
  const page = getLandingPage(url);
  return buildHead({
    url,
    title: page.seo.title,
    description: page.seo.description,
    ogType: "website",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: page.hero.heading,
        description: page.seo.description,
        url: absolute(url),
      },
      breadcrumbSchema(url),
    ],
  });
}
