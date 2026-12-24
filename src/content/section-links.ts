import { allUrls, getUrl, isIndexable, normalise } from "./registry";
import type { LinkContract, UrlRecord } from "./types";

/**
 * Neighbouring pages in the same registry section, for the "More in ..." rail.
 *
 * Each page links to the next few indexable siblings in registry (syllabus)
 * order, wrapping round, so every page also receives that many links. Before
 * this, 73 sitemap pages had two or fewer internal links and Google had left
 * many of them uncrawled. Pages already linked on the page are skipped.
 */
const SECTIONS_WITH_LINKS = new Set(["jee", "neet", "nda"]);

function siblings(record: UrlRecord): UrlRecord[] {
  return allUrls().filter((r) => r.parent === record.parent && !r.redirectTo && isIndexable(r));
}

export function sectionLinks(url: string, alreadyLinked: string[] = [], count = 6): LinkContract[] {
  const record = getUrl(url);
  if (!record?.parent) return [];
  if (!SECTIONS_WITH_LINKS.has(record.platform) && record.parent !== "/tools") return [];
  const pool = siblings(record);
  if (pool.length < 2) return [];
  const skip = new Set([normalise(url), ...alreadyLinked.map(normalise)]);
  const at = pool.findIndex((r) => r.url === record.url);
  const links: LinkContract[] = [];
  for (let step = 1; step <= pool.length && links.length < count; step += 1) {
    const next = pool[(at + step + pool.length) % pool.length];
    if (!next || skip.has(next.url)) continue;
    skip.add(next.url);
    links.push({ label: next.name, url: next.url, relation: "related" });
  }
  return links;
}

/** "More JEE Physics pages", built from the parent page's registry name. */
export function sectionLinksHeading(url: string): string {
  const parent = getUrl(getUrl(url)?.parent ?? "");
  if (!parent) return "More in this section";
  if (parent.url === "/tools") return "More free tools";
  const exam = parent.platform === "main" ? "" : parent.platform.toUpperCase();
  const name = parent.name
    .replace(/\s+(Hub|Home|Overview)$/, "")
    .replace(/^Maths$/, "Mathematics")
    .replace(/^PYQ$/, "previous year paper");
  return `More ${name.startsWith(exam) ? name : `${exam} ${name}`.trim()} pages`;
}
