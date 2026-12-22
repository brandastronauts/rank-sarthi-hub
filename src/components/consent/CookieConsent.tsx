import { useCallback, useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link, useRouterState } from "@tanstack/react-router";
import { Switch } from "@/components/ui/switch";
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Purpose } from "@/lib/consent";
import { noteAdRoute, startAdTags } from "@/lib/ad-tags";
import { startGa4, noteGa4Route } from "@/lib/ga4";
import { getAnalyticsConfig } from "@/lib/analytics-config.functions";

const PURPOSES: Purpose[] = ["analytics", "advertising"];
const OPEN_EVENT = "open-cookie-settings";
const POLICY_PATH = "/privacy-policy";

const ROWS: { purpose: Purpose; title: string; text: string }[] = [
  {
    purpose: "analytics",
    title: "Analytics & Performance",
    text: "Measures page visits and clicks on the site so we can improve it. Google Analytics uses cookies after you allow analytics.",
  },
  {
    purpose: "advertising",
    title: "Advertising & Marketing",
    text: "Google and Meta use cookies to measure which advertisements bring students to Rank Sarthi, and carry the advertisement's click reference to the RankUp sign-up page.",
  },
];

const BTN =
  "inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:bg-navy-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
const QUIET =
  "inline-flex min-h-11 items-center justify-center rounded-lg px-3 text-sm font-semibold text-primary underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

/** Permanent "Cookie settings" control for footers and the error pages. */
export function CookieSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      Cookie settings
    </button>
  );
}

function gpc(): boolean {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

type Mode = "hidden" | "banner" | "settings";

export function CookieConsent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [mode, setMode] = useState<Mode>("hidden");
  const [mustAnswer, setMustAnswer] = useState(false);
  const [switches, setSwitches] = useState<Record<Purpose, boolean>>({ analytics: false, advertising: false });
  const [signal, setSignal] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  const check = useCallback(() => {
    void needsAnswer(PURPOSES).then((needed) => {
      setMustAnswer(needed);
      setMode((current) => (needed ? (current === "hidden" ? "banner" : current) : current === "banner" ? "hidden" : current));
    });
  }, []);

  const showSettings = useCallback(() => {
    setSignal(gpc());
    setSwitches({
      analytics: readChoice("analytics") === "granted",
      advertising: readChoice("advertising") === "granted",
    });
    setMode("settings");
  }, []);

  useEffect(() => {
    noteGa4Route(pathname);
    noteAdRoute(pathname);
  }, [pathname]);

  useEffect(() => {
    const stopTags = startAdTags();
    const stopGa4 = startGa4(getAnalyticsConfig);
    check();
    const stopConsent = onConsentChange(check);
    window.addEventListener(OPEN_EVENT, showSettings);
    return () => {
      stopTags();
      stopGa4();
      stopConsent();
      window.removeEventListener(OPEN_EVENT, showSettings);
    };
  }, [check, showSettings]);

  const open = mode !== "hidden";
  // On the policy page the visitor must be able to read before choosing.
  const plain = open && mustAnswer && pathname === POLICY_PATH;

  useEffect(() => {
    if (!plain || !panel.current) return;
    const node = panel.current;
    const pad = () => {
      document.body.style.paddingBottom = `${node.offsetHeight}px`;
    };
    pad();
    const observer = new ResizeObserver(pad);
    observer.observe(node);
    return () => {
      observer.disconnect();
      document.body.style.paddingBottom = "";
    };
  }, [plain, mode]);

  if (!open) return null;

  const answerAll = (choice: "granted" | "denied") => {
    saveChoices({ analytics: choice, advertising: choice });
    setMode("hidden");
  };
  const save = () => {
    saveChoices({
      analytics: switches.analytics ? "granted" : "denied",
      advertising: switches.advertising ? "granted" : "denied",
    });
    setMode("hidden");
  };
  const cancel = () => setMode(mustAnswer ? "banner" : "hidden");

  const body =
    mode === "banner" ? (
      <>
        <h2 id="cookie-title" className="font-display text-lg font-bold text-primary">
          Your privacy choices
        </h2>
        <p id="cookie-text" className="mt-2 text-sm leading-relaxed text-muted-foreground">
          We count visits without identifying you. If you accept, we also measure clicks, and use advertising cookies
          to see which advertisements bring students to Rank Sarthi. This helps us improve the site and measure our
          advertising. Read our{" "}
          <Link to={POLICY_PATH} className="font-semibold text-primary underline underline-offset-4">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" className={BTN} onClick={() => answerAll("denied")}>
            Reject all
          </button>
          <button type="button" className={BTN} onClick={() => answerAll("granted")}>
            Accept all
          </button>
        </div>
        <div className="mt-2 flex justify-center">
          <button type="button" className={QUIET} onClick={showSettings}>
            Cookie settings
          </button>
        </div>
      </>
    ) : (
      <>
        <h2 id="cookie-title" className="font-display text-lg font-bold text-primary">
          Cookie settings
        </h2>
        <p id="cookie-text" className="mt-2 text-sm leading-relaxed text-muted-foreground">
          We count visits without identifying you. Everything below stays off unless you switch it on.
          {signal ? " Your browser's privacy signal applies, so these stay off." : ""}
        </p>
        <ul className="mt-4 divide-y divide-border rounded-xl border border-border">
          <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-4">
            <div className="min-w-0">
              <p className="text-sm font-bold text-primary">Necessary</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Needed for the site to work.</p>
            </div>
            <span className="shrink-0 text-xs font-bold uppercase tracking-wide text-muted-foreground">Always on</span>
          </li>
          {ROWS.map((row) => (
            <li key={row.purpose} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-4">
              <div className="min-w-0">
                <p id={`cookie-${row.purpose}`} className="text-sm font-bold text-primary">
                  {row.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{row.text}</p>
              </div>
              <Switch
                aria-labelledby={`cookie-${row.purpose}`}
                checked={!signal && switches[row.purpose]}
                disabled={signal}
                onCheckedChange={(on) => setSwitches((current) => ({ ...current, [row.purpose]: on }))}
              />
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" className={BTN} onClick={save}>
            Save choices
          </button>
        </div>
        <div className="mt-2 flex justify-center">
          <button type="button" className={QUIET} onClick={cancel}>
            {mustAnswer ? "Back" : "Close without changing"}
          </button>
        </div>
      </>
    );

  if (plain) {
    return (
      <div
        ref={panel}
        role="region"
        aria-labelledby="cookie-title"
        className="fixed inset-x-0 bottom-0 z-[70] max-h-[70vh] overflow-y-auto border-t border-border bg-card p-5 shadow-elevated"
      >
        <div className="mx-auto max-w-xl">{body}</div>
      </div>
    );
  }

  return (
    <Dialog.Root open modal>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-navy-deep/70" />
        <Dialog.Content
          aria-labelledby="cookie-title"
          aria-describedby="cookie-text"
          onEscapeKeyDown={(event) => (mustAnswer ? event.preventDefault() : setMode("hidden"))}
          onPointerDownOutside={(event) => event.preventDefault()}
          onInteractOutside={(event) => event.preventDefault()}
          className="fixed left-1/2 top-1/2 z-[71] max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-elevated focus:outline-hidden"
        >
          <Dialog.Title className="sr-only">Privacy choices</Dialog.Title>
          {body}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
