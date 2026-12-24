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
    for (const page of allUrls().filter(
      (r) => r.parent === "/jee/jee-advanced" && isIndexable(r),
    )) {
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
    expect(sectionLinks("/neet/physics/waves", [first!.url]).map((l) => l.url)).not.toContain(
      first!.url,
    );
  });
});

describe("student-facing copy", () => {
  const NOTES =
    /\bfrozen (rank sarthi|route|url|architecture)|\bSME\b|reviewer (gate|sign-off)|INDEX_READY|before (indexation|publication)|must not invent|information-gain|(this|the) (page|route|umbrella) (should|must|owns)\b|this route\b|rank sarthi (should|must)\b|[A-Z]{4,}_[A-Z]{4,}|\[(REAL PERSON|VERSION|DATE)\]|\bnoindex\b/;
  // Redirected bridge pages: never rendered.
  const RETIRED = new Set(["neet-chemistry-structure-of-atom.ts", "neet-physics-gravitation-2.ts"]);
  it("never tells visitors that content is unreviewed or waiting for approval", () => {
    const DOUBT =
      /verification pending|source[- ]pending|pending (reviewed|verified|final|review)|pending review|review (is|remains) pending|after (final )?academic (review|verification|confirmation)|for academic review|show approved information only|does not mean that person has reviewed|human review pending/i;
    const found: string[] = [];
    for (const dir of ["chapters", "info", "subjects", "syllabus", "resources", "offers"]) {
      for (const file of readdirSync(`src/content/${dir}`)) {
        if (!file.endsWith(".ts") || RETIRED.has(file)) continue;
        readFileSync(`src/content/${dir}/${file}`, "utf8")
          .split("\n")
          .forEach((line, i) => {
            if (
              DOUBT.test(line) &&
              !/reviewed by:|Last [Rr]eviewed|Reviewer|Written by|Fact-checked|Minimum qualification|^\s*(\*|\/\/|\/\*)/.test(
                line,
              )
            )
              found.push(`${file}:${i + 1} ${line.trim().slice(0, 140)}`);
          });
      }
    }
    expect(found).toEqual([]);
  });
  it("keeps author, reviewer and draft notes out of page data, which is sent to the browser", () => {
    const NOTE =
      /\b(contributorPolicy|contentStatus|contentFlags)\b|["'`](written by|academically reviewed by|last reviewed|draft|author|reviewer)\s*:|human review pending|reviewer requirement/i;
    const found: string[] = [];
    for (const dir of ["chapters", "info", "subjects", "syllabus", "resources", "offers"]) {
      for (const file of readdirSync(`src/content/${dir}`)) {
        if (!file.endsWith(".ts")) continue;
        const code = readFileSync(`src/content/${dir}/${file}`, "utf8").replace(
          /\/\*[\s\S]*?\*\//g,
          "",
        );
        if (NOTE.test(code)) found.push(`${dir}/${file}`);
      }
    }
    expect(found).toEqual([]);
  });
  it("opens every chapter with a line for the student, not an instruction to the writer", () => {
    const dir = "src/content/chapters";
    const found = readdirSync(dir)
      .filter((file) => !RETIRED.has(file))
      .filter((file) =>
        /"?canonicalIntent"?:\s*"(Own|Teach|Serve|Provide|Preserve|Retain|Merge|Keep|Create) /.test(
          readFileSync(`${dir}/${file}`, "utf8"),
        ),
      );
    expect(found).toEqual([]);
  });
  it.each(["info", "chapters", "subjects", "syllabus"])(
    "has no production notes in %s pages",
    (folder) => {
      const dir = `src/content/${folder}`;
      const found: string[] = [];
      for (const file of readdirSync(dir)) {
        if (RETIRED.has(file)) continue;
        readFileSync(`${dir}/${file}`, "utf8")
          .split("\n")
          .forEach((line, i) => {
            if (
              /^\s*"?(text|title|heading|intent|canonicalIntent|note|intro|description|caption)"?:/.test(
                line,
              ) &&
              NOTES.test(line)
            )
              found.push(`${file}:${i + 1} ${line.trim().slice(0, 140)}`);
          });
      }
      expect(found).toEqual([]);
    },
  );
});
