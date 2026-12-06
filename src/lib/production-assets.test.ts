import { describe, expect, it } from "vitest";
import { getAcademicProfile } from "@/content/academic-profiles";
import { getUrl } from "@/content/registry";
import { getPlatform } from "@/content/platforms";

describe("Production faculty image delivery", () => {
  it("serves Pallavi's genuine portrait from the current origin", () => {
    expect(getAcademicProfile("pallavi")?.photo).toBe("/images/pallavi-biology-zoology-expert-rank-sarthi.png");
  });
  it("serves Aparna Arya's genuine portrait from the current origin", () => {
    expect(getAcademicProfile("aparna-arya")?.photo).toBe("/images/aparna-arya-biology-zoology-faculty-rank-sarthi.png");
  });
});

describe("NDA practice discovery", () => {
  it("does not offer an unavailable mock-test destination", () => {
    const unavailable = ["", "nda", "mock-tests"].join("/");
    const nda = getPlatform("nda");
    expect(nda).toBeDefined();
    expect(getUrl(unavailable)).toBeUndefined();
    expect(nda?.taskGroups?.flatMap((group) => group.links.map((link) => link.url))).not.toContain(unavailable);
    expect(nda?.relatedUrls).not.toContain(unavailable);
  });
});