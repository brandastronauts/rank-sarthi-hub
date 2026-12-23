import { describe, expect, it } from "vitest";
import { PATHFINDER_COPY } from "@/content/pathfinder/copy";
import { PATHFINDER_CLASSES, PATHFINDER_INTERESTS, PATHFINDER_ROWS, UNIVERSAL_READING, type InterestId } from "@/content/pathfinder/data";
import { getUrl, sitemapUrls } from "@/content/registry";
import { PATHFINDER_PATHS, SOURCE_REVIEW, buildRoadmap, classRange, parseSelection } from "@/lib/pathfinder";
import { pathfinderHead } from "@/lib/pathfinder-seo";

const ids = PATHFINDER_INTERESTS.map((interest) => interest.id);

describe("Pathfinder dataset", () => {
  it("keeps all 42 rows and 10 interests with stable ids", () => {
    expect(PATHFINDER_ROWS).toHaveLength(42);
    expect(PATHFINDER_INTERESTS).toHaveLength(10);
    expect(PATHFINDER_ROWS[0]?.id).toBe("pf-01");
    expect(PATHFINDER_ROWS[41]?.id).toBe("pf-42");
    expect(new Set(PATHFINDER_ROWS.map((row) => row.id)).size).toBe(42);
  });

  it("keeps the ten edition-specific page differences", () => {
    const differing = PATHFINDER_ROWS.filter((row) => row.page.en !== row.page.hi);
    expect(differing.map((row) => row.id)).toEqual(["pf-01", "pf-26", "pf-27", "pf-28", "pf-29", "pf-30", "pf-31", "pf-32", "pf-33", "pf-34"]);
    expect(PATHFINDER_ROWS[0]?.page).toEqual({ en: 26, hi: 27 });
    expect(PATHFINDER_ROWS[25]?.page).toEqual({ en: 114, hi: 115 });
    expect(PATHFINDER_ROWS[33]?.page).toEqual({ en: 140, hi: 141 });
  });

  it("gives universal reading as Chapter 3 p14 and Chapter 5 p26 (English) / p27 (Hindi)", () => {
    expect(UNIVERSAL_READING).toEqual([
      { chapter: 3, page: { en: 14, hi: 14 } },
      { chapter: 5, page: { en: 26, hi: 27 } },
    ]);
  });

  it("uses only known classes, known interests and https source links", () => {
    for (const row of PATHFINDER_ROWS) {
      expect(row.classes.length).toBeGreaterThan(0);
      expect(row.classes.every((cls) => PATHFINDER_CLASSES.includes(cls))).toBe(true);
      expect(row.interests.every((interest) => ids.includes(interest))).toBe(true);
      expect(row.source.startsWith("https://")).toBe(true);
      expect(row.title.en && row.title.hi && row.timing.en && row.timing.hi).toBeTruthy();
    }
    expect(Object.keys(SOURCE_REVIEW).every((id) => PATHFINDER_ROWS.some((row) => row.id === id))).toBe(true);
  });
});

describe("Pathfinder roadmap rules", () => {
  it("needs a class and at least one interest", () => {
    expect(buildRoadmap(null, ["maths"])).toBeNull();
    expect(buildRoadmap(10, [])).toBeNull();
  });

  it("matches the dataset for every class and single interest", () => {
    for (const cls of PATHFINDER_CLASSES) {
      for (const interest of ids) {
        const roadmap = buildRoadmap(cls, [interest]);
        const expected = PATHFINDER_ROWS.filter((row) => row.classes.includes(cls) && row.interests.includes(interest)).map((row) => row.id);
        expect(roadmap?.now.map((row) => row.id)).toEqual(expected);
        const nowIds = new Set(expected);
        const nextIds = roadmap?.next.map((row) => row.id) ?? [];
        // Upcoming: next class only, never a row already shown, never repeated.
        expect(nextIds.some((id) => nowIds.has(id))).toBe(false);
        expect(new Set(nextIds).size).toBe(nextIds.length);
        if (cls === 12) {
          expect(roadmap?.nextClass).toBeNull();
          expect(nextIds).toEqual([]);
        } else {
          expect(roadmap?.nextClass).toBe(cls + 1);
          const expectedNext = PATHFINDER_ROWS.filter((row) => row.classes.some((c) => c === cls + 1) && row.interests.includes(interest) && !nowIds.has(row.id)).map((row) => row.id);
          expect(nextIds).toEqual(expectedNext);
        }
      }
    }
  });

  it("treats several interests as OR without duplicates", () => {
    const pair: InterestId[] = ["design", "def"];
    const roadmap = buildRoadmap(12, pair);
    const single = new Set([...(buildRoadmap(12, ["design"])?.now ?? []), ...(buildRoadmap(12, ["def"])?.now ?? [])].map((row) => row.id));
    const got = roadmap?.now.map((row) => row.id) ?? [];
    expect(new Set(got)).toEqual(single);
    expect(new Set(got).size).toBe(got.length);
    // "Choosing a stream" lists every interest, so it appears once for any combination.
    expect(buildRoadmap(10, ids)?.now.filter((row) => row.id === "pf-01")).toHaveLength(1);
  });

  it("returns an empty current list while upcoming entries exist (Class VIII, design)", () => {
    const roadmap = buildRoadmap(8, ["design"]);
    expect(roadmap?.now).toEqual([]);
    expect(buildRoadmap(9, ["design"])?.next.map((row) => row.id)).toEqual(["pf-01", "pf-15", "pf-42"]);
  });

  it("restores only a valid saved selection", () => {
    expect(parseSelection(JSON.stringify({ cls: 11, interests: ["med", "maths", "x"], shown: true, visibleNow: 16, visibleNext: 8 }))).toEqual({
      cls: 11,
      interests: ["maths", "med"],
      shown: true,
      visibleNow: 16,
      visibleNext: 8,
    });
    expect(parseSelection(JSON.stringify({ cls: 7, interests: "med", shown: true })).shown).toBe(false);
    expect(parseSelection("not json").cls).toBeNull();
    expect(parseSelection(null).interests).toEqual([]);
  });

  it("labels classes in each language", () => {
    expect(classRange([8, 9, 10], "en")).toBe("Classes VIII–X");
    expect(classRange([8, 9, 10], "hi")).toBe("क्लास 8–10");
    expect(classRange([12], "en")).toBe("Class XII");
  });
});

describe("Pathfinder pages", () => {
  it("are built, indexable and in the sitemap", () => {
    for (const path of Object.values(PATHFINDER_PATHS)) {
      expect(getUrl(path)?.buildStatus).toBe("built");
      expect(sitemapUrls().some((record) => record.url === path)).toBe(true);
    }
  });

  it("carry self canonicals, reciprocal hreflang and x-default English, with no robots block", () => {
    for (const lang of ["en", "hi"] as const) {
      const head = pathfinderHead(lang);
      const links = head.links as { rel: string; href: string; hrefLang?: string }[];
      expect(links.find((link) => link.rel === "canonical")?.href).toBe(`https://ranksarthi.com${PATHFINDER_PATHS[lang]}`);
      const alternates = Object.fromEntries(links.filter((link) => link.rel === "alternate").map((link) => [link.hrefLang, link.href]));
      expect(alternates).toEqual({
        "en-IN": "https://ranksarthi.com/pathfinder",
        "hi-IN": "https://ranksarthi.com/hi/pathfinder",
        "x-default": "https://ranksarthi.com/pathfinder",
      });
      expect(head.meta.some((entry) => entry["name"] === "robots")).toBe(false);
      expect(head.meta.find((entry) => entry["property"] === "og:locale")?.["content"]).toBe(lang === "hi" ? "hi_IN" : "en_IN");
    }
    expect(pathfinderHead("en").meta[0]).not.toEqual(pathfinderHead("hi").meta[0]);
  });

  it("links only to pages that exist and never promises an outcome", () => {
    for (const lang of ["en", "hi"] as const) {
      const copy = PATHFINDER_COPY[lang];
      for (const link of copy.links) expect(getUrl(link.href)?.buildStatus).toBe("built");
      expect(copy.links.some((link) => /rankup|signup/i.test(link.href))).toBe(false);
      expect(copy.disclaimer.length).toBeGreaterThanOrEqual(4);
    }
    const caution = PATHFINDER_COPY.en.disclaimer.join(" ");
    expect(caution).toContain("not confirmed dates");
    expect(caution).toContain("does not mean you are eligible");
    expect(caution).toContain("nothing here guarantees a scholarship, selection or admission");
    expect(caution).toContain("not affiliated");
  });
});
