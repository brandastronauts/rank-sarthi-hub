import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
const state = vi.hoisted(() => ({ analytics: "denied", advertising: "denied", listeners: [] as (() => void)[] }));
vi.mock("./consent", () => ({
  readChoice: (p: "analytics" | "advertising") => state[p],
  canTrack: async (p: "analytics" | "advertising") => state[p] === "granted",
  applySignals: vi.fn(),
  onConsentChange: (listener: () => void) => { state.listeners.push(listener); return () => { state.listeners = state.listeners.filter((x) => x !== listener); }; },
}));
const commands: unknown[][] = [];
const scripts: { src?: string; dataset: Record<string, string> }[] = [];
let host: { location: URL & { reload: ReturnType<typeof vi.fn> }; gtag: (...args: unknown[]) => void; dataLayer: unknown[][]; rankSarthiKnownMinor?: boolean; sessionStorage: Storage };
beforeEach(() => {
  vi.resetModules(); state.analytics = "denied"; state.advertising = "denied"; state.listeners = []; commands.length = 0; scripts.length = 0;
  const storage = new Map<string, string>();
  host = { location: Object.assign(new URL("https://ranksarthi.com/jee-main-mock-test?email=student%40example.com"), { reload: vi.fn() }),
    gtag: (...args) => { commands.push(args); }, dataLayer: commands,
    sessionStorage: { getItem: (k) => storage.get(k) ?? null, setItem: (k, v) => { storage.set(k, v); } } as Storage };
  vi.stubGlobal("window", host);
  Object.assign(host, { history: { state: null, replaceState: (_state: unknown, _title: string, path: string) => { const clean = new URL(path, host.location.origin); host.location.href = clean.href; } } });
  vi.stubGlobal("document", { referrer: "https://ranksarthi.com/about?phone=9999999999", querySelector: () => scripts[0] ?? null,
    createElement: () => ({ dataset: {} }), head: { appendChild: (s: typeof scripts[number]) => scripts.push(s) } });
});
afterEach(() => vi.unstubAllGlobals());
const events = (name: string) => commands.filter((a) => a[0] === "event" && a[1] === name);
async function start() {
  const ga = await import("./ga4"); ga.noteGa4Route("/jee-main-mock-test");
  ga.startGa4(async () => ({ measurementId: "G-TESTONLY" }));
  return ga;
}
describe("consent-gated GA4", () => {
  it("rejects without loading or queuing events", async () => {
    const ga = await start(); expect(ga.sendGa4Engagement("rankup_handoff", { exam: "jee" })).toBe(false);
    expect(scripts).toHaveLength(0); expect(events("page_view")).toHaveLength(0);
  });
  it("supports analytics-only consent and one config/initial page/landing view", async () => {
    state.analytics = "granted"; const ga = await start();
    await vi.waitFor(() => expect(scripts).toHaveLength(1));
    ga.noteGa4Route("/jee-main-mock-test");
    ga.startGa4(async () => ({ measurementId: "G-TESTONLY" }));
    expect(commands.filter((a) => a[0] === "config")).toHaveLength(1);
    expect(events("page_view")).toHaveLength(0); expect(events("landing_page_view")).toHaveLength(1);
    expect(commands.find((a) => a[0] === "config")?.[2]).toMatchObject({ send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, user_id: null, user_data: null });
    expect(scripts[0]?.src).toContain("/gtag/js?");
  });
  it("leaves page views to Google and sends landing events once per actual route change", async () => {
    state.analytics = "granted"; const ga = await start(); await vi.waitFor(() => expect(scripts).toHaveLength(1));
    host.location.pathname = "/about"; ga.noteGa4Route("/about"); ga.noteGa4Route("/about");
    host.location.pathname = "/jee-main-mock-test"; ga.noteGa4Route("/jee-main-mock-test");
    expect(events("page_view")).toHaveLength(0); expect(events("landing_page_view")).toHaveLength(2);
  });
  it("sends every requested engagement event with only bounded nonpersonal fields", async () => {
    state.analytics = "granted"; const ga = await start(); await vi.waitFor(() => expect(scripts).toHaveLength(1));
    const { GA4_EVENTS } = await import("./tracking-policy");
    for (const event of GA4_EVENTS.filter((e) => e !== "landing_page_view")) {
      expect(ga.sendGa4Engagement(event, { exam: "jee", cta: "hero", landing_page: "jee-main-mock-test", intent: "start", destination_origin: "https://jeerankup.com", destination_path: "/signup?email=secret", email: "student@example.com", score: 180, cta_label: "private name" })).toBe(true);
      expect(events(event)[0]?.[2]).toMatchObject({ site: "ranksarthi", destination_domain: "jeerankup.com", destination_path: "/signup", page_location: "https://ranksarthi.com/jee-main-mock-test", page_referrer: "https://ranksarthi.com/about" });
      expect(JSON.stringify(events(event))).not.toMatch(/student@|secret|private name|score|phone=/);
    }
    expect(ga.sendGa4Engagement("sign_up", {})).toBe(false); expect(ga.sendGa4Engagement("purchase", {})).toBe(false);
  });
  it("blocks known minors even with granted choices", async () => {
    state.analytics = "granted"; state.advertising = "granted"; host.rankSarthiKnownMinor = true;
    const ga = await start(); expect(scripts).toHaveLength(0); expect(ga.sendGa4Engagement("rankup_handoff", {})).toBe(false);
  });
  it("withdrawal immediately blocks sends and disables GA", async () => {
    state.analytics = "granted"; const ga = await start(); await vi.waitFor(() => expect(scripts).toHaveLength(1));
    state.analytics = "denied"; for (const listener of state.listeners) listener();
    expect(ga.sendGa4Engagement("rankup_handoff", {})).toBe(false);
    expect((host as unknown as Record<string, unknown>)["ga-disable-G-TESTONLY"]).toBe(true);
  });
  it("measures before any choice, under Consent Mode", async () => {
    (state as Record<string, unknown>)["analytics"] = null; const ga = await start(); await vi.waitFor(() => expect(scripts).toHaveLength(1));
    expect(events("landing_page_view")).toHaveLength(1); expect(ga.sendGa4Engagement("primary_cta_click", { cta: "hero" })).toBe(true);
  });
  it("does not replay clicks made before consent or after withdrawal", async () => {
    const ga = await start(); ga.sendGa4Engagement("primary_cta_click", { cta: "hero" });
    state.analytics = "granted"; for (const listener of state.listeners) listener(); await vi.waitFor(() => expect(scripts).toHaveLength(1));
    expect(events("primary_cta_click")).toHaveLength(0); expect(events("landing_page_view")).toHaveLength(1);
  });
  it("maps existing non-GA exam_selected producers to GA4 exam_selection", async () => {
    state.analytics = "granted"; const ga = await start(); await vi.waitFor(() => expect(scripts).toHaveLength(1));
    expect(ga.sendGa4Engagement("exam_selected", { exam: "neet", cta: "hero" })).toBe(true);
    expect(events("exam_selection")).toHaveLength(1); expect(events("exam_selected")).toHaveLength(0);
  });
  it("rechecks consent after delayed configuration", async () => {
    state.analytics = "granted"; const ga = await import("./ga4"); ga.noteGa4Route("/jee-main-mock-test");
    let resolve!: (v: { measurementId: string }) => void;
    ga.startGa4(() => new Promise((r) => { resolve = r; }));
    state.analytics = "denied"; resolve({ measurementId: "G-TESTONLY" }); await Promise.resolve(); await Promise.resolve();
    expect(scripts).toHaveLength(0);
  });
  it("does not load when measurement configuration is unavailable", async () => {
    state.analytics = "granted"; const ga = await import("./ga4"); ga.noteGa4Route("/about");
    ga.startGa4(async () => ({ measurementId: null })); await Promise.resolve(); await Promise.resolve();
    expect(scripts).toHaveLength(0);
  });
  it("preserves a safe current linker only with analytics consent, never in storage", async () => {
    const acq = await import("./acquisition"); host.location.search = "?utm_source=google&gclid=abc&_gl=1*abc*_ga*123";
    acq.setClickIdPermission(false); expect(acq.attributionSearch()).not.toContain("_gl");
    acq.setAnalyticsLinkerPermission(true); const search = acq.attributionSearch(); expect(search).toContain("_gl="); expect(search).not.toContain("gclid=");
    const url = new URL(acq.buildRankUpHandoff({ exam: "jee", search, entryPath: "/", cta: "hero" }));
    expect(url.searchParams.get("_gl")).toBe("1*abc*_ga*123"); expect(host.sessionStorage.getItem("rs-attribution")).not.toContain("_gl");
    host.location.search = ""; expect(acq.attributionSearch()).not.toContain("_gl");
  });
});
