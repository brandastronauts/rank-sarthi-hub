import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { CtaLink } from "@/components/CtaLink";
import { company } from "@/content/company";
import { destinations } from "@/content/destinations";
import { site } from "@/content/site";
import { attributionSearch, buildRankUpHandoff, isOnboardingOpen, RANKUP_PATHS } from "@/lib/acquisition";
import { emitAcquisitionEvent } from "@/lib/acquisition-analytics";
import type { LandingPageConfig, LandingSectionId } from "@/content/landing/types";
import { COMPACT_BTN, Cta, mainCta, PRIMARY_BTN } from "./cta";
import { CookieSettingsButton } from "@/components/consent/CookieConsent";

const NAV: { section: LandingSectionId; id: string; label: string }[] = [
  { section: "diagnostic", id: "benefits", label: "Benefits" },
  { section: "benefits", id: "benefits", label: "Benefits" },
  { section: "preparation", id: "preparation", label: "Resources" },
  { section: "faculty", id: "faculty", label: "Faculty" },
  { section: "pricing", id: "pricing", label: "Pricing" },
  { section: "faq", id: "faq", label: "FAQ" },
];

/** In-page links for the sections this page actually shows, in page order. */
export function landingNav(config: LandingPageConfig) {
  const shown = (s: LandingSectionId) =>
    config.sections.includes(s) &&
    (s !== "benefits" || config.benefits.items.length > 0) &&
    (s !== "diagnostic" || !!config.diagnostic) &&
    (s !== "pricing" || !!config.pricing?.packages.length) &&
    (s !== "faculty" || !!config.facultyScope);
  const seen = new Set<string>();
  return NAV.filter((n) => shown(n.section) && !seen.has(n.id) && seen.add(n.id))
    .sort((a, b) => config.sections.indexOf(a.section) - config.sections.indexOf(b.section))
    .slice(0, 4);
}

function StudentLogin({ config }: { config: LandingPageConfig }) {
  const exam = config.exam;
  if (!exam || !isOnboardingOpen(exam)) return null;
  const build = (search: string) =>
    buildRankUpHandoff({ exam, search, entryPath: config.url, cta: "header", path: RANKUP_PATHS.login });
  return (
    <a
      href={build("")}
      className="hidden min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-primary-foreground/85 hover:bg-white/10 hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:inline-flex"
      onAuxClick={(event) => {
        event.currentTarget.href = build(attributionSearch());
      }}
      onContextMenu={(event) => {
        event.currentTarget.href = build(attributionSearch());
      }}
      onClick={(event) => {
        event.currentTarget.href = build(attributionSearch());
        emitAcquisitionEvent("rankup_handoff", {
          exam,
          entry_path: config.url,
          cta: "header",
          intent: "login",
          destination_origin: new URL(event.currentTarget.href).origin,
        });
      }}
    >
      Student login
    </a>
  );
}

/** Campaign header: logo, exam, a few in-page links, login and the one main action. */
export function LandingHeader({ config }: { config: LandingPageConfig }) {
  const nav = landingNav(config);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-navy-deep/95 text-primary-foreground backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-bold focus:text-primary"
      >
        Skip to content
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <Link to="/" aria-label="Rank Sarthi home" className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
            <BrandLogo height={40} mobileHeight={34} surface="dark" priority />
          </Link>
          <span className="hidden truncate border-l border-white/20 pl-3 text-sm font-bold text-exam-soft min-[480px]:block">
            {config.examLabel}
          </span>
        </div>
        {nav.length ? (
          <nav aria-label="On this page" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-primary-foreground/85 hover:bg-white/10 hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        <div className="flex shrink-0 items-center gap-1.5">
          <StudentLogin config={config} />
          <Cta config={config} cta={{ ...mainCta(config, config.sticky), label: config.headerCta }} position="header" role="primary" className={COMPACT_BTN} />
        </div>
      </div>
    </header>
  );
}

/** Short footer: who we are, how to reach us and the policies. Nothing else. */
export function LandingFooter() {
  const links = [
    destinations.page("About Rank Sarthi", "/about"),
    destinations.page("Contact", "/contact"),
    destinations.page("Privacy Policy", "/privacy-policy"),
    destinations.page("Terms", "/terms"),
    destinations.page("Refund Policy", "/refund-policy"),
    destinations.page("Data Deletion", "/data-deletion"),
  ];
  return (
    <footer className="bg-navy-deep pb-28 pt-12 text-primary-foreground md:pb-12">
      <div className="container-page grid gap-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <BrandLogo height={48} mobileHeight={44} surface="dark" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/75">
            Preparation resources and assessments for JEE, NEET and NDA aspirants.
          </p>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-gold">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/90">
            <li>
              <a href={company.phoneHref} className="inline-flex min-h-8 items-center gap-2 hover:text-gold">
                <Phone className="size-4 shrink-0 text-gold" aria-hidden="true" /> {company.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="inline-flex min-h-8 items-center gap-2 hover:text-gold">
                <Mail className="size-4 shrink-0 text-gold" aria-hidden="true" /> {company.email}
              </a>
            </li>
            <li className="flex gap-2">
              <MapPin className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" />
              <address className="not-italic leading-relaxed">{company.addressLines.join(" ")}</address>
            </li>
          </ul>
        </div>
        <nav aria-label="Company and policies">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gold">Company and policies</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-sm md:grid-cols-1">
            {links.map((d, i) => (
              <li key={i}>
                <CtaLink d={d} className="inline-flex min-h-8 items-center text-primary-foreground/90 hover:text-gold" />
              </li>
            ))}
            <li>
              <CookieSettingsButton className="inline-flex min-h-8 items-center text-primary-foreground/90 hover:text-gold" />
            </li>
          </ul>
        </nav>
      </div>
      <div className="container-page mt-10 border-t border-white/10 pt-6">
        <p className="text-sm text-primary-foreground/70">
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

/**
 * Mobile-only bottom button. It appears once the hero buttons scroll away and
 * steps aside at the closing section, so it never covers a button or the footer.
 */
export function StickyCta({ config }: { config: LandingPageConfig }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const hero = document.getElementById("landing-hero-cta");
      const final = document.getElementById("landing-final");
      const pastHero = hero ? hero.getBoundingClientRect().bottom < 0 : false;
      const atFinal = final ? final.getBoundingClientRect().top < window.innerHeight : false;
      setVisible(pastHero && !atFinal);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!visible) return null;
  return (
    <div
      role="region"
      aria-label="Quick action"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy-deep/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden"
    >
      <Cta config={config} cta={mainCta(config, config.sticky)} position="sticky" role="primary" className={`${PRIMARY_BTN} w-full`} arrow />
    </div>
  );
}
