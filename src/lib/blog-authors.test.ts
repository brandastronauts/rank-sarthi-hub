import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getAcademicProfile } from "@/content/academic-profiles";
import { articleSchema } from "@/lib/schema";
import { resolveBlogAuthor } from "@/server/blog-authors";

const wp = (slug: string, name: string, faculty?: string) => ({
  slug,
  name,
  ...(faculty ? { url: `https://ranksarthi.com/about/faculty/${faculty}` } : {}),
});

describe("blog authors", () => {
  it.each([
    ["adarsh", "Adarsh Kumar", "adarsh-kumar"],
    ["aparna", "Aparna Arya", "aparna-arya"],
    ["gandharva", "Kumar Gandharva Saxena", "gandharva-saxena"],
    ["sachin", "Sachin Garg", "sachin-garg"],
  ])("gives %s the approved faculty biography, portrait and profile", (slug, name, faculty) => {
    const profile = getAcademicProfile(faculty)!;
    for (const author of [resolveBlogAuthor(wp(slug, name, faculty)), resolveBlogAuthor(wp(slug, name))]) {
      expect(author).toMatchObject({ kind: "person", name: profile.name, bio: profile.shortProfile, credential: profile.featuredCredential, profileUrl: `/about/faculty/${faculty}` });
      expect(existsSync(`public${author!.avatarUrl}`)).toBe(true);
    }
  });

  it("shows the editorial team, never the CMS login name", () => {
    for (const slug of ["editorial", "ranksarthi_admin"]) {
      expect(resolveBlogAuthor(wp(slug, slug))).toMatchObject({ kind: "team", name: "Rank Sarthi Editorial Team" });
    }
  });

  it("never exposes a hidden faculty profile or invents details for an unknown author", () => {
    expect(resolveBlogAuthor(wp("prabhat", "Prabhat Kumar", "prabhat-kumar"))).toEqual({ name: "Prabhat Kumar", kind: "person", verified: true });
    expect(resolveBlogAuthor(wp("guest", "Guest Writer"))).toEqual({ name: "Guest Writer", kind: "person", verified: true });
    expect(resolveBlogAuthor(undefined)).toBeNull();
  });

  it("marks up a person as Person and the team as Organization", () => {
    const schema = (author: ReturnType<typeof resolveBlogAuthor>) => articleSchema({ url: "/blog/x", headline: "x", description: "x", byline: author! })["author"];
    expect(schema(resolveBlogAuthor(wp("sachin", "Sachin Garg")))).toMatchObject({ "@type": "Person", name: "Sachin Garg", url: "https://ranksarthi.com/about/faculty/sachin-garg" });
    expect(schema(resolveBlogAuthor(wp("editorial", "x")))).toMatchObject({ "@type": "Organization", name: "Rank Sarthi Editorial Team" });
  });
});
