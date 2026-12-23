import { academicProfiles, getPublicAcademicProfile } from "@/content/academic-profiles";
import type { BlogPerson } from "@/content/blog/types";
import { company } from "@/content/company";

/**
 * Turns a WordPress byline into the public author record shown on articles.
 *
 * Facts come only from the approved faculty records; nothing is written here
 * about a named person. A byline that matches no public profile falls back to
 * its own WordPress name and biography, without a portrait or credentials.
 * Server-only, so the faculty records stay out of the blog page's JavaScript.
 */

export interface WpAuthor {
  name?: string;
  slug?: string;
  url?: string;
  description?: string;
}

/** Portraits cropped from the approved faculty photographs. */
const AVATAR_SLUGS: ReadonlySet<string> = new Set([
  "adarsh-kumar",
  "aparna-arya",
  "ashutosh-pande",
  "ashwin-m",
  "gandharva-saxena",
  "hardik-agrawal",
  "sachin-garg",
]);

/** The shared editorial byline, plus the CMS admin account, whose login name must never be a public byline. */
const EDITORIAL_WP_SLUGS: ReadonlySet<string> = new Set(["editorial", "ranksarthi_admin"]);

const EDITORIAL_TEAM: BlogPerson = {
  name: "Rank Sarthi Editorial Team",
  kind: "team",
  role: "Editorial team",
  bio: `The Rank Sarthi Editorial Team prepares and maintains preparation guides for JEE, NEET and NDA students and their parents. Send corrections or questions about this article to ${company.email}.`,
  avatarUrl: "/brand/rank-sarthi-logo.png",
  profileUrl: "/about",
  verified: true,
};

const normaliseName = (value: string) => value.toLowerCase().replace(/^(mrs?|ms|dr)\.?\s+/, "").replace(/\s+/g, " ").trim();

function facultySlugFor(author: WpAuthor): string | undefined {
  const fromUrl = /\/about\/faculty\/([a-z0-9-]+)\/?$/.exec(author.url ?? "")?.[1];
  if (fromUrl) return fromUrl;
  const name = normaliseName(author.name ?? "");
  return name ? academicProfiles.find((profile) => normaliseName(profile.name) === name)?.slug : undefined;
}

export function resolveBlogAuthor(author: WpAuthor | undefined): BlogPerson | null {
  if (!author) return null;
  if (author.slug && EDITORIAL_WP_SLUGS.has(author.slug)) return EDITORIAL_TEAM;
  if (!author.name) return null;

  const slug = facultySlugFor(author);
  const profile = slug ? getPublicAcademicProfile(slug) : undefined;
  if (profile) {
    return {
      name: profile.name,
      kind: "person",
      role: profile.title,
      ...(profile.featuredCredential ? { credential: profile.featuredCredential } : {}),
      bio: profile.shortProfile,
      ...(AVATAR_SLUGS.has(profile.slug) ? { avatarUrl: `/faculty/avatars/${profile.slug}.webp` } : {}),
      profileUrl: `/about/faculty/${profile.slug}`,
      verified: true,
    };
  }

  const bio = author.description?.trim();
  return { name: author.name, kind: "person", ...(bio ? { bio } : {}), verified: true };
}
