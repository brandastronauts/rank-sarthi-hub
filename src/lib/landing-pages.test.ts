import { describe, expect, it } from "vitest";
import { landingPages } from "@/content/landing/pages";
import { LANDING_PATHS } from "@/content/landing/paths";
import { campaignFor } from "@/content/offers/campaign";
import { getUrl, sitemapUrls } from "@/content/registry";
import { landingDestination } from "@/components/landing/LandingPage";
import { pickAttribution } from "@/lib/acquisition";
import type { LandingCta } from "@/content/landing/types";

const page = (url: string) => {
  const found = landingPages.find((p) => p.url === url);
  if (!found) throw new Error(url);
  return found;
};
const ctas = (p: (typeof landingPages)[number]): LandingCta[] => [
  p.hero.primary, p.hero.secondary, p.final.primary, p.final.secondary, p.sticky,
  ...(p.pricing ? [p.pricing.primary, p.pricing.secondary] : []),
];

describe("campaign landing pages", () => {
  it("has one built, ads-only (noindex) page per landing path, outside the sitemap", () => {
    expect(landingPages.map((p) => p.url).sort()).toEqual([...LANDING_PATHS].sort());
    for (const path of LANDING_PATHS) {
      const record = getUrl(path);
      expect(record?.buildStatus).toBe("built");
      expect(record?.indexation).toBe("noindex");
      expect(sitemapUrls().some((r) => r.url === path)).toBe(false);
    }
  });

  it("never sends NDA visitors to a RankUp sign-up", () => {
    const nda = page("/nda-mock-test");
    for (const cta of ctas(nda)) {
      const d = landingDestination(nda, cta, "hero");
      expect(d.kind).toBe("live");
      if (d.kind === "live") expect(d.href.startsWith("/nda/")).toBe(true);
    }
    expect(nda.pricing).toBeUndefined();
  });

  it("sends JEE and NEET sign-up buttons to their own RankUp site with the button position", () => {
    for (const [url, host] of [["/jee-main-mock-test", "jee"], ["/neet-mock-test", "neet"]] as const) {
      const p = page(url);
      const d = landingDestination(p, p.hero.primary, "hero");
      expect(d.kind).toBe("external");
      if (d.kind !== "external") continue;
      const target = new URL(d.href);
      expect(target.hostname).toContain(host);
      expect(target.searchParams.get("rs_cta")).toBe("hero");
      expect(target.searchParams.get("rs_entry_path")).toBe(url);
    }
  });

  it("shows no invented tests, testimonials or media coverage", () => {
    for (const p of landingPages) {
      expect(p.tests).toEqual([]);
      expect(p.trust.testimonials).toEqual([]);
      expect(p.trust.media).toEqual([]);
    }
  });

  it("has eight to twelve questions on every page", () => {
    for (const p of landingPages) {
      expect(p.faqs.length).toBeGreaterThanOrEqual(8);
      expect(p.faqs.length).toBeLessThanOrEqual(12);
    }
  });

  it("shows no offer pop-up or offer strip on landing pages", () => {
    for (const path of LANDING_PATHS) expect(campaignFor(path)).toEqual({});
  });

  it("keeps campaign parameters and drops everything else", () => {
    expect(pickAttribution("?utm_source=google&gclid=abc&email=a%40b.com&name=x")).toBe("?utm_source=google&gclid=abc");
    expect(pickAttribution("?gbraid=1&wbraid=2&fbclid=3&utm_term=t&utm_content=c&utm_medium=m&utm_campaign=k")).toBe(
      "?gbraid=1&wbraid=2&fbclid=3&utm_term=t&utm_content=c&utm_medium=m&utm_campaign=k",
    );
    expect(pickAttribution("?page=2")).toBe("");
  });
});
