import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { allUrls, getUrl, isIndexable } from "@/content/registry";
import { pyqAssets } from "@/content/resources/pyq-manifest";
import { sectionLinks } from "@/content/section-links";

describe("hosted question papers", () => {
  it("every manifest paper is a real PDF shipped with the site", () => {
    expect(pyqAssets).toHaveLength(27);
    for (const asset of pyqAssets) {
      const file = `public${asset.href}`;
      expect(existsSync(file), file).toBe(true);
      expect(readFileSync(file).subarray(0, 5).toString(), file).toBe("%PDF-");
    }
  });
});

describe("internal links", () => {
  it("keeps the blog home indexable", () => {
    expect(isIndexable(getUrl("/blog"))).toBe(true);
  });

  it("gives neighbouring pages in a section links to each other, never to itself or a hidden page", () => {
    const inbound = new Map<string, number>();
    for (const page of allUrls().filter((r) => r.parent === "/jee/jee-advanced" && isIndexable(r))) {
      const links = sectionLinks(page.url);
      expect(links).toHaveLength(6);
      for (const link of links) {
        expect(link.url).not.toBe(page.url);
        expect(isIndexable(getUrl(link.url))).toBe(true);
        inbound.set(link.url, (inbound.get(link.url) ?? 0) + 1);
      }
    }
    expect(Math.min(...inbound.values())).toBe(6);
  });

  it("skips pages that are already linked", () => {
    const [first] = sectionLinks("/neet/physics/waves");
    expect(first).toBeDefined();
    expect(sectionLinks("/neet/physics/waves", [first!.url]).map((l) => l.url)).not.toContain(first!.url);
  });
});

describe("student-facing copy", () => {
  const NOTES =
    /this route owns|frozen (rank sarthi )?(url|route)|reviewer gate|INDEX_READY|REVIEW_REQUIRED|_BLOCKED"|before indexation|must not invent|information-gain asset|(this|the) page should (explain|link|display|teach)|rank sarthi (should|must)( not| never)? (display|say|turn|tell|reproduce)/i;
  // The NEET syllabus and NCERT mapping pages still need a faculty rewrite.
  const PENDING = new Set(["neet-syllabus-biology.ts", "neet-syllabus-chemistry.ts", "neet-syllabus-physics.ts", "neet-ncert-mapping.ts"]);
  it("has no production notes on NDA, JEE or general information pages", () => {
    const dir = "src/content/info";
    const found: string[] = [];
    for (const file of readdirSync(dir)) {
      if (PENDING.has(file)) continue;
      readFileSync(`${dir}/${file}`, "utf8").split("\n").forEach((line, i) => {
        if (/^\s*"?(text|title|heading|intent|note|intro|description)"?:/.test(line) && NOTES.test(line)) found.push(`${file}:${i + 1} ${line.trim().slice(0, 120)}`);
      });
    }
    expect(found).toEqual([]);
  });
});
