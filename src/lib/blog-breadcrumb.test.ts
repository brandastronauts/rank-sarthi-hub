import { describe, expect, it } from "vitest";
import { blogBreadcrumbSchema } from "@/lib/schema";

describe("blog category breadcrumbs", () => {
  it.each([
    ["jee-vs-neet-physics-chemistry", "JEE vs NEET Physics & Chemistry: Where Preparation Overlaps—and Where It Doesn’t"],
    ["jee-main-physics-syllabus-unit-map", "JEE Main Physics Syllabus: Using the Official Unit Map"],
  ])("gives every ListItem a name and item for %s", (slug, title) => {
    const items = blogBreadcrumbSchema(title, "JEE", `/blog/${slug}`).itemListElement;
    expect(items).toHaveLength(4);
    expect(items[2]?.item).toBe("https://ranksarthi.com/jee/blog");
    expect(items[3]?.name).toBe(title);
    expect(items[3]?.item).toBe(`https://ranksarthi.com/blog/${slug}`);
    for (const item of items) {
      expect(item.name).toBeTruthy();
      expect(item.item).toMatch(/^https:\/\//);
    }
  });

  it.each([
    ["JEE", "https://ranksarthi.com/jee/blog"],
    ["NEET", "https://ranksarthi.com/neet/blog"],
  ])("links %s to its live category hub", (category, item) => {
    const schema = blogBreadcrumbSchema("Article", category, "/blog/article");
    expect(schema.itemListElement[2]).toEqual({ "@type": "ListItem", position: 3, name: category, item });
    expect(schema.itemListElement.map((crumb) => crumb.position)).toEqual([1, 2, 3, 4]);
    for (const crumb of schema.itemListElement) {
      expect(crumb.name).toBeTruthy();
      expect(crumb.item).toMatch(/^https:\/\//);
    }
  });

  it("omits NDA without a live hub and renumbers the article", () => {
    const schema = blogBreadcrumbSchema("NDA article", "NDA", "/blog/nda-article");
    expect(schema.itemListElement.map((crumb) => crumb.name)).toEqual(["Homepage", "Blog", "NDA article"]);
    expect(schema.itemListElement.map((crumb) => crumb.position)).toEqual([1, 2, 3]);
    expect(schema.itemListElement.every((crumb) => Boolean(crumb.name && crumb.item))).toBe(true);
  });
});