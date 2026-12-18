import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { readChoice, saveChoices } from "./consent";
const storage = new Map<string, string>();
const gtag = vi.fn();
beforeEach(() => {
  storage.clear(); gtag.mockClear();
  vi.stubGlobal("localStorage", { getItem: (k: string) => storage.get(k) ?? null, setItem: (k: string, v: string) => { storage.set(k, v); } });
  vi.stubGlobal("navigator", { globalPrivacyControl: false });
  vi.stubGlobal("window", { gtag, dispatchEvent: vi.fn() });
});
afterEach(() => vi.unstubAllGlobals());
describe("valid tracking consent", () => {
  it("requires a valid unexpired timestamp, rejecting malformed or future grants", () => {
    for (const at of ["now", null, Date.now() + 86400000, 0, Date.now() - 366 * 86400000]) {
      storage.set("cookie_consent_analytics", JSON.stringify({ choice: "granted", at }));
      expect(readChoice("analytics")).toBeNull();
    }
    storage.set("cookie_consent_analytics", JSON.stringify({ choice: "granted", at: Date.now() }));
    expect(readChoice("analytics")).toBe("granted");
  });
  it("treats Global Privacy Control as rejection even over a saved grant", () => {
    storage.set("cookie_consent_analytics", JSON.stringify({ choice: "granted", at: Date.now() }));
    vi.stubGlobal("navigator", { globalPrivacyControl: true });
    expect(readChoice("analytics")).toBe("denied");
  });
  it("keeps advertising measurement separate and denies matching/personalization", () => {
    saveChoices({ advertising: "granted" });
    expect(readChoice("analytics")).toBeNull();
    expect(gtag).toHaveBeenCalledWith("consent", "update", { ad_storage: "granted", ad_user_data: "denied", ad_personalization: "denied" });
  });
});
