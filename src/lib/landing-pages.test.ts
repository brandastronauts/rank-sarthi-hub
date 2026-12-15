import { describe, expect, it } from "vitest";
import { landingPages } from "@/content/landing/pages";
import { LANDING_PATHS } from "@/content/landing/paths";
import { campaignFor } from "@/content/offers/campaign";
import { getUrl, sitemapUrls } from "@/content/registry";
import { landingDestination, mainCta } from "@/components/landing/cta";
import { SAMPLE_REPORT_LABEL } from "@/components/landing/LandingVisuals";
import { pickAttribution } from "@/lib/acquisition";
import type { LandingCta } from "@/content/landing/types";

const page = (url: string) => {
  const found = landingPages.find((p) => p.url === url);
  if (!found) throw new Error(url);
  return found;
};
const ctas = (p: (typeof landingPages)[number]): LandingCta[] => [
  p.hero.primary, p.hero.secondary, p.final.primary, p.final.secondary, p.sticky,
  ...(p.pricing ? [p.pricing.cardCta, p.pricing.secondary] : []),
  ...(p.registration ? [p.registration.cta] : []),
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
      if (d.kind === "live") expect(/^(#|\/nda(\/|$))/.test(d.href)).toBe(true);
    }
    expect(nda.pricing).toBeUndefined();
    expect(nda.diagnostic).toBeUndefined();
  });

  it("keeps the future NDA registration button switched off", () => {
    const nda = page("/nda-mock-test");
    expect(nda.registration?.enabled).toBe(false);
    expect(mainCta(nda, nda.hero.primary)).toBe(nda.hero.primary);
  });

  it("sends each exam card on the free page to its own destination", () => {
    const free = page("/free-mock-tests");
    const hrefs = (free.examCards ?? []).map((card) => {
      const d = landingDestination(free, card.cta, "hero");
      return d.kind === "hidden" || d.kind === "disabled" ? "" : d.href;
    });
    expect(hrefs).toHaveLength(3);
    expect(new URL(hrefs[0] ?? "").hostname).toContain("jee");
    expect(new URL(hrefs[1] ?? "").searchParams.get("rs_exam")).toBe("neet");
    expect(hrefs[2]).toBe("/nda");
  });

  it("hides unconfirmed diagnostic details and tax wording, and never borrows JEE screens for NEET", () => {
    for (const p of landingPages) {
      for (const fact of p.diagnostic?.facts ?? []) expect(fact.verified && !fact.value).toBe(false);
      expect(p.pricing?.taxNote?.confirmed ?? false).toBe(false);
    }
    expect(page("/neet-mock-test").report?.shots).toEqual([]);
    expect(page("/neet-mock-test").hero.visual.type).toBe("report");
    expect(SAMPLE_REPORT_LABEL).toBe("Illustrative Sample Report — Not an Actual Student Result");
  });

  it("uses the approved headlines and main button labels", () => {
    expect(page("/jee-main-mock-test").hero.heading).toBe("Know Where You Stand Before JEE Main 2027");
    expect(page("/jee-main-mock-test").hero.primary.label).toBe("Take My Free JEE Diagnostic");
    expect(page("/neet-mock-test").hero.heading).toBe("Understand Your NEET 2027 Preparation Before Exam Day");
    expect(page("/neet-mock-test").hero.primary.label).toBe("Take My Free NEET Diagnostic");
    expect(page("/nda-mock-test").hero.heading).toBe("Prepare for NDA 2027 with a Clearer Study Strategy");
    expect(page("/nda-mock-test").hero.primary.label).toBe("Explore Free NDA Resources");
    expect(page("/free-mock-tests").hero.heading).toBe("Discover Your Exam Readiness — Start Free");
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

  it("gives every landing page described goal photos and never promises an outcome", () => {
    for (const p of landingPages) {
      const shown = [...(p.hero.photo ? [p.hero.photo] : []), ...(p.examCards ?? []).map((c) => c.photo), ...(p.aspiration?.photos ?? [])];
      expect(shown.length).toBeGreaterThan(0);
      for (const photo of shown) expect(photo.alt.length).toBeGreaterThan(10);
      const words = `${p.hero.photo?.caption ?? ""} ${p.aspiration?.heading ?? ""} ${p.aspiration?.text ?? ""}`;
      expect(/guarantee|assured|will get|selection/i.test(words)).toBe(false);
    }
    expect(page("/nda-mock-test").aspiration?.note).toMatch(/not affiliated/);
  });
});
