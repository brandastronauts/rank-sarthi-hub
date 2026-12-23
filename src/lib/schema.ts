import { absolute, ancestorsOf, getUrl } from "@/content/registry";
import { site } from "@/content/site";
import { getPerson } from "@/content/people";
import { company } from "@/content/company";
import type { UrlRecord } from "@/content/types";

/**
 * JSON-LD builders.
 * Rules: emit only what is visible and factual on the page; author/reviewer
 * properties appear only for real verified people on types that support them.
 */

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: `${site.origin}/`,
    inLanguage: "en-IN",
    description: site.description,
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.legalName,
    url: `${site.origin}/`,
    description: site.tagline,
    email: company.email,
    telephone: company.phoneE164,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: company.phoneE164,
      email: company.email,
    },
  };
}

/** BreadcrumbList for any non-root page, built from the registry parent chain. */
export function breadcrumbSchema(url: string) {
  const record = getUrl(url);
  if (!record || record.url === "/") return undefined;
  const chain: UrlRecord[] = [...ancestorsOf(url), record];
  const home = getUrl("/");
  const items = (home && chain[0]?.url !== "/" ? [home, ...chain] : chain).map((r, i) => {
    const entry: Record<string, unknown> = { "@type": "ListItem", position: i + 1, name: r.name };
    // Only reference URLs that actually resolve; unbuilt ancestors stay name-only.
    if (r.buildStatus === "built") entry["item"] = absolute(r.url);
    return entry;
  });
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items };
}

/** Blog categories are included only when their public hub is live. */
export function blogBreadcrumbSchema(title: string, category: string, url: string) {
  const categoryHub = category === "JEE" ? "https://ranksarthi.com/jee/blog"
    : category === "NEET" ? "https://ranksarthi.com/neet/blog" : undefined;
  const crumbs = [
    { name: "Homepage", item: absolute("/") },
    { name: "Blog", item: absolute("/blog") },
    ...(categoryHub ? [{ name: category, item: categoryHub }] : []),
    { name: title, item: absolute(url) },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, ...crumb })),
  };
}

export function collectionPageSchema(opts: {
  url: string;
  name: string;
  description: string;
  items?: { name: string; url: string }[];
}) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: opts.name,
    description: opts.description,
    url: absolute(opts.url),
    inLanguage: "en-IN",
  };
  if (opts.items?.length) {
    schema["mainEntity"] = {
      "@type": "ItemList",
      itemListElement: opts.items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: absolute(item.url),
      })),
    };
  }
  return schema;
}

export function articleSchema(opts: {
  url: string;
  headline: string;
  description: string;
  published?: string;
  updated?: string;
  image?: string;
  authorId?: string;
  reviewerId?: string;
  /** Byline shown on the page. A shared team byline is an Organization, never a Person. */
  byline?: { name: string; kind?: "person" | "team"; role?: string; profileUrl?: string; avatarUrl?: string };
}) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    mainEntityOfPage: absolute(opts.url),
    inLanguage: "en-IN",
    publisher: { "@type": "Organization", name: site.legalName, url: `${site.origin}/` },
  };
  if (opts.published) schema["datePublished"] = opts.published;
  if (opts.updated) schema["dateModified"] = opts.updated;
  if (opts.image) schema["image"] = opts.image;

  const author = getPerson(opts.authorId);
  if (author) schema["author"] = { "@type": "Person", name: author.name, jobTitle: author.role };
  else if (opts.byline) {
    const { name, kind, role, profileUrl, avatarUrl } = opts.byline;
    schema["author"] = {
      "@type": kind === "team" ? "Organization" : "Person",
      name,
      ...(profileUrl ? { url: absolute(profileUrl) } : {}),
      ...(kind !== "team" && role ? { jobTitle: role } : {}),
      ...(kind !== "team" && avatarUrl?.startsWith("/") ? { image: absolute(avatarUrl) } : {}),
    };
  }

  const reviewer = getPerson(opts.reviewerId);
  if (reviewer) schema["reviewedBy"] = { "@type": "Person", name: reviewer.name, jobTitle: reviewer.role };

  return schema;
}

export function learningResourceSchema(opts: {
  url: string;
  name: string;
  description: string;
  subject: string;
  exam: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: opts.name,
    description: opts.description,
    url: absolute(opts.url),
    inLanguage: "en-IN",
    learningResourceType: "Chapter guide",
    about: opts.subject,
    educationalAlignment: {
      "@type": "AlignmentObject",
      alignmentType: "educationalSubject",
      targetName: opts.exam,
    },
  };
}

/** FAQPage — only ever emitted from questions actually rendered on the page. */
export function faqSchema(items: { q: string; a: string }[]) {
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/**
 * Schema mapping for generic information pages (InfoPageContent).
 * Resource/link-dominated pages are collections; prose-dominated documents are
 * articles. Author/reviewer are never emitted: contributors are UNASSIGNED
 * until human review, so no Person schema is produced.
 */
export function infoPageSchema(opts: {
  url: string;
  title: string;
  description: string;
  blocks?: { kind: string }[];
  relatedLinks?: { label: string; url: string }[];
  lastVerified?: string;
}) {
  const blocks = (opts.blocks ?? []) as { kind: string; items?: { name?: string; label?: string; url: string }[] }[];

  // The established About page remains an AboutPage while its academic-team
  // section is represented as visible page content, not identity schema.
  if (opts.url === "/about") {
    return {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: opts.title,
      description: opts.description,
      url: absolute(opts.url),
      inLanguage: "en-IN",
    };
  }

  // Tool directory: CollectionPage + ItemList of the real tool URLs.
  const grid = blocks
    .filter((b) => b.kind === "tools-grid" && (b.items?.length ?? 0) > 0)
    .sort((a, b) => (b.items?.length ?? 0) - (a.items?.length ?? 0))[0];
  if (grid) {
    return collectionPageSchema({
      url: opts.url,
      name: opts.title,
      description: opts.description,
      items: (grid.items ?? []).map((item) => ({ name: item.name ?? item.label ?? item.url, url: item.url })),
    });
  }

  // Interactive calculator page: plain WebPage. No SoftwareApplication,
  // Product, Offer, Review, AggregateRating or Dataset is ever emitted.
  if (blocks.some((b) => b.kind === "tool")) {
    return {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: opts.title,
      description: opts.description,
      url: absolute(opts.url),
      inLanguage: "en-IN",
    };
  }

  const listy = blocks.filter((b) => b.kind === "resources" || b.kind === "links").length;
  const prose = blocks.filter((b) => b.kind === "prose" || b.kind === "table").length;
  const isCollection = blocks.length === 0 || listy >= prose;

  if (isCollection) {
    return collectionPageSchema({
      url: opts.url,
      name: opts.title,
      description: opts.description,
      ...(opts.relatedLinks
        ? { items: opts.relatedLinks.map((l) => ({ name: l.label, url: l.url })) }
        : {}),
    });
  }

  return articleSchema({
    url: opts.url,
    headline: opts.title,
    description: opts.description,
    ...(opts.lastVerified && /^\d{4}-\d{2}-\d{2}/.test(opts.lastVerified)
      ? { updated: opts.lastVerified }
      : {}),
  });
}
