import { describe, expect, it } from "vitest";
import { safeGa4Fields, safeTrackingPath, safeTrackingUrl, safeAttributionValue } from "./tracking-policy";
describe("GA4 privacy fields", () => {
  it("drops query strings, fragments, sensitive paths and unknown referrers", () => {
    expect(safeTrackingUrl("https://ranksarthi.com/jee?email=student%40example.com#phone")).toBe("https://ranksarthi.com/jee");
    expect(safeTrackingPath("/student/jane-doe")).toBe("/");
    expect(safeTrackingPath("/about/1234567890")).toBe("/");
    expect(safeTrackingUrl("https://example.org/?token=secret")).toBe("");
  });
  it("rejects free-text fields masquerading as bounded exam and CTA values", () => {
    expect(safeGa4Fields({ exam: "student@example.com", cta: "Student Name", landing_page: "private", age: 17, score: 99, intent: "purchase" })).toEqual({ site: "ranksarthi" });
  });
  it("rejects personal data in attribution values", () => {
    expect(safeAttributionValue("student@example.com")).toBe(false);
    expect(safeAttributionValue("9999999999")).toBe(false);
    expect(safeAttributionValue("jee search 2027")).toBe(true);
  });
  it("preserves validated functional links without adding them to analytics URLs", async () => {
    const { withoutPersonalFields } = await import("./ad-tags");
    expect(withoutPersonalFields("?page=2&category=JEE&tag=physics&email=a%40b.com", "/blog")).toBe("?page=2&category=JEE&tag=physics");
    expect(withoutPersonalFields("?scene=11", "/presentation")).toBe("?scene=11");
    expect(withoutPersonalFields("?_gl=student%40example.com")).toBe("");
    expect(withoutPersonalFields("?correct=10&wrong=2&email=a%40b.com", "/jee/score-calculator")).toBe("?correct=10&wrong=2");
    expect(safeTrackingUrl("https://ranksarthi.com/jee/score-calculator?correct=10&wrong=2")).toBe("https://ranksarthi.com/jee/score-calculator");
  });
});
