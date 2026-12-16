import { describe, expect, it } from "vitest";
import { buildRankUpHandoff, RANKUP_PATHS, withoutClickIds } from "./acquisition";

describe("RankUp diagnostic handoff", () => {
  it("preserves inbound campaign attribution and adds separate Rank Sarthi fields", () => {
    const url = new URL(buildRankUpHandoff({
      exam: "jee",
      search: "?utm_source=google&utm_campaign=jee_search&gclid=abc123",
      entryPath: "/jee/jee-main?ignored=yes",
      cta: "hero",
    }));

    expect(url.origin).toBe("https://jeerankup.com");
    expect(url.searchParams.get("utm_source")).toBe("google");
    expect(url.searchParams.get("utm_campaign")).toBe("jee_search");
    expect(url.searchParams.get("gclid")).toBe("abc123");
    expect(url.searchParams.get("rs_source")).toBe("ranksarthi");
    expect(url.searchParams.get("rs_exam")).toBe("jee");
    expect(url.searchParams.get("rs_entry_path")).toBe("/jee/jee-main");
    expect(url.searchParams.get("rs_cta")).toBe("hero");
  });

  it("maps each exam to its owned product", () => {
    const origins = (["jee", "neet", "nda"] as const).map((exam) =>
      new URL(buildRankUpHandoff({ exam, entryPath: "/", cta: "final" })).origin,
    );
    expect(origins).toEqual(["https://jeerankup.com", "https://neetrankup.com", "https://ndarankup.com"]);
  });

  it("does not forward personal or unknown query parameters", () => {
    const url = new URL(buildRankUpHandoff({
      exam: "neet",
      search: "?email=student%40example.com&phone=9999999999&name=Student&coupon=private",
      entryPath: "/",
      cta: "mobile_sticky",
    }));
    expect(url.searchParams.has("email")).toBe(false);
    expect(url.searchParams.has("phone")).toBe(false);
    expect(url.searchParams.has("name")).toBe(false);
    expect(url.searchParams.has("coupon")).toBe(false);
  });

  it("normalises rs_cta to the controlled vocabulary", () => {
    const cta = (c: string) => new URL(buildRankUpHandoff({ exam: "jee", entryPath: "/", cta: c })).searchParams.get("rs_cta");
    expect(cta("mobile_sticky")).toBe("sticky");
    expect(cta("final_cta")).toBe("final");
    expect(cta("mobile_menu")).toBe("header");
    expect(cta("pricing")).toBe("pricing");
    expect(cta("anything_else")).toBe("section");
  });

  it("builds coupon redeem links without overwriting the coupon's own fields", () => {
    const url = new URL(buildRankUpHandoff({
      exam: "jee",
      search: "?utm_source=google&utm_term=jee+coupon&gclid=abc123&coupon=OTHER",
      entryPath: "/offers",
      cta: "offer",
      path: "/redeem",
      params: new URLSearchParams("coupon=FIRSTUSER&utm_source=ranksarthi&utm_medium=coupon&utm_campaign=FIRSTUSER&rs_cta=hero"),
    }));

    expect(url.origin + url.pathname).toBe("https://jeerankup.com/redeem");
    expect(url.searchParams.get("coupon")).toBe("FIRSTUSER");
    expect(url.searchParams.get("utm_source")).toBe("ranksarthi");
    expect(url.searchParams.get("utm_campaign")).toBe("FIRSTUSER");
    expect(url.searchParams.get("utm_term")).toBe("jee coupon");
    expect(url.searchParams.get("gclid")).toBe("abc123");
    expect(url.searchParams.get("rs_cta")).toBe("offer");
    expect(url.searchParams.get("rs_entry_path")).toBe("/offers");
  });

  it("keeps Google UTMs intact alongside Rank Sarthi fields", () => {
    const url = buildRankUpHandoff({ exam: "jee", search: "?utm_source=google&utm_campaign=jee_search", entryPath: "/jee", cta: "hero" });
    expect(url).toBe("https://jeerankup.com/signup?utm_source=google&utm_campaign=jee_search&rs_source=ranksarthi&rs_exam=jee&rs_entry_path=%2Fjee&rs_cta=hero");
  });

  it("credits a direct visit to Rank Sarthi in utm fields, by button and page", () => {
    const url = new URL(buildRankUpHandoff({ exam: "neet", entryPath: "/neet/cutoff", cta: "mobile_sticky" }));
    expect(url.searchParams.get("utm_source")).toBe("ranksarthi");
    expect(url.searchParams.get("utm_medium")).toBe("sticky");
    expect(url.searchParams.get("utm_campaign")).toBe("neet-cutoff");

    const home = new URL(buildRankUpHandoff({ exam: "jee", entryPath: "/", cta: "hero" }));
    expect(home.searchParams.get("utm_campaign")).toBe("home");
  });

  it("never mixes Rank Sarthi utm fields into an inbound campaign", () => {
    const url = new URL(buildRankUpHandoff({ exam: "jee", search: "?utm_source=google&gclid=abc", entryPath: "/jee", cta: "hero" }));
    expect(url.searchParams.get("utm_source")).toBe("google");
    expect(url.searchParams.has("utm_medium")).toBe(false);
    expect(url.searchParams.has("utm_campaign")).toBe(false);

    const coupon = new URL(buildRankUpHandoff({
      exam: "jee",
      entryPath: "/offers",
      cta: "offer",
      path: "/redeem",
      params: new URLSearchParams("coupon=FIRSTUSER&utm_source=ranksarthi&utm_medium=coupon&utm_campaign=FIRSTUSER"),
    }));
    expect(coupon.searchParams.get("utm_medium")).toBe("coupon");
    expect(coupon.searchParams.get("utm_campaign")).toBe("FIRSTUSER");
  });

  it("lands start links on signup and log-in links on login, never the RankUp homepage", () => {
    const path = (p?: string) =>
      new URL(buildRankUpHandoff({ exam: "nda", entryPath: "/", cta: "header", ...(p ? { path: p } : {}) })).pathname;
    expect(path()).toBe(RANKUP_PATHS.start);
    expect(path(RANKUP_PATHS.start)).toBe("/signup");
    expect(path(RANKUP_PATHS.login)).toBe("/login");
  });
});


describe("paid campaign attribution on RankUp links", () => {
  const paid = "?utm_source=google&utm_medium=cpc&utm_campaign=jee_dec&utm_content=ad1&utm_term=jee+mock&gclid=G1&gbraid=B1&wbraid=W1&fbclid=F1";

  it("keeps all five utm fields and the click identifiers exactly, with rs_* fields beside them", () => {
    const url = new URL(buildRankUpHandoff({ exam: "jee", search: paid, entryPath: "/jee-main-mock-test", cta: "hero" }));
    expect(url.origin + url.pathname).toBe("https://jeerankup.com/signup");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      utm_source: "google", utm_medium: "cpc", utm_campaign: "jee_dec", utm_content: "ad1", utm_term: "jee mock",
      gclid: "G1", gbraid: "B1", wbraid: "W1", fbclid: "F1",
      rs_source: "ranksarthi", rs_exam: "jee", rs_entry_path: "/jee-main-mock-test", rs_cta: "hero",
    });
  });

  it("never relabels a click-identifier-only or partial-utm ad visit as a Rank Sarthi referral", () => {
    for (const search of ["?gclid=G1", "?fbclid=F1", "?utm_campaign=neet_dec&utm_medium=paid_social"]) {
      const url = new URL(buildRankUpHandoff({ exam: "neet", search, entryPath: "/neet-mock-test", cta: "hero" }));
      expect(url.origin).toBe("https://neetrankup.com");
      expect(url.searchParams.has("utm_source")).toBe(false);
      expect(url.searchParams.get("utm_campaign")).toBe(search.includes("neet_dec") ? "neet_dec" : null);
    }
  });

  it("drops click identifiers without advertising permission but keeps utm fields and never forwards the marker", () => {
    const gated = withoutClickIds(paid);
    const url = new URL(buildRankUpHandoff({ exam: "jee", search: gated, entryPath: "/jee-main-mock-test", cta: "hero" }));
    for (const key of ["gclid", "gbraid", "wbraid", "fbclid", "rs_inbound"]) expect(url.searchParams.has(key)).toBe(false);
    expect(url.searchParams.get("utm_source")).toBe("google");
    expect(url.searchParams.get("utm_term")).toBe("jee mock");

    const clickOnly = new URL(buildRankUpHandoff({ exam: "jee", search: withoutClickIds("?gclid=G1"), entryPath: "/jee-main-mock-test", cta: "hero" }));
    expect(clickOnly.search).toBe("?rs_source=ranksarthi&rs_exam=jee&rs_entry_path=%2Fjee-main-mock-test&rs_cta=hero");
    expect(withoutClickIds("")).toBe("");
  });

  it("still credits a visit with no campaign to Rank Sarthi", () => {
    const url = new URL(buildRankUpHandoff({ exam: "jee", search: "", entryPath: "/jee-main-mock-test", cta: "hero" }));
    expect(url.searchParams.get("utm_source")).toBe("ranksarthi");
  });
});

describe("advertising tags never see personal fields in the address", () => {
  it("removes personal fields and keeps campaign fields", async () => {
    const { withoutPersonalFields } = await import("./ad-tags");
    expect(withoutPersonalFields("?utm_source=google&email=a%40b.com&phone=99&Name=x&gclid=G1&score=120")).toBe(
      "?utm_source=google&gclid=G1",
    );
    expect(withoutPersonalFields("?email=a%40b.com")).toBe("");
  });
});
