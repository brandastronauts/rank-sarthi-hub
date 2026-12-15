import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ChartNoAxesColumn,
  CircleCheck,
  Clock,
  Compass,
  FileText,
  Layers,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import { PageFrame } from "@/components/shell/PageFrame";
import { Breadcrumbs } from "@/components/shell/Breadcrumbs";
import { CtaLink } from "@/components/CtaLink";
import { FaqBlock } from "@/components/blocks/FaqBlock";
import { OfferPackages } from "@/components/blocks/OfferPackages";
import { FacultyCard } from "@/components/academic/FacultyCard";
import { publicAcademicProfiles } from "@/content/academic-profiles";
import { destinations, type Destination } from "@/content/destinations";
import { attributionSearch, buildRankUpHandoff, isOnboardingOpen, type RsCta } from "@/lib/acquisition";
import { emitAcquisitionEvent } from "@/lib/acquisition-analytics";
import type { AcademicProfile } from "@/content/types";
import type {
  LandingCta,
  LandingIcon,
  LandingPageConfig,
  LandingSectionId,
  LandingShot,
} from "@/content/landing/types";

const ICONS: Record<LandingIcon, LucideIcon> = {
  target: Target,
  chart: ChartNoAxesColumn,
  book: BookOpen,
  clock: Clock,
  layers: Layers,
  file: FileText,
  users: Users,
  calculator: Calculator,
  compass: Compass,
  check: CircleCheck,
};

const PRIMARY_BTN =
  "btn-press inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent px-7 py-3.5 text-sm font-bold text-accent-foreground shadow-elevated";
const GHOST_DARK_BTN =
  "btn-press inline-flex min-h-12 items-center justify-center rounded-lg border border-white/30 px-7 py-3.5 text-sm font-bold text-primary-foreground hover:bg-white/10";
const GHOST_LIGHT_BTN =
  "btn-press inline-flex min-h-12 items-center justify-center rounded-lg border border-primary/25 px-7 py-3.5 text-sm font-bold text-primary hover:bg-primary/5";

/** Where a landing button leads, following the site-wide handoff rules. */
export function landingDestination(config: LandingPageConfig, cta: LandingCta, position: RsCta): Destination {
  if (cta.action.type === "anchor") return { kind: "live", href: `#${cta.action.id}`, label: cta.label };
  if (cta.action.type === "page") return destinations.page(cta.label, cta.action.url);
  if (!config.exam) return destinations.page(cta.label, "/diagnostic");
  if (!isOnboardingOpen(config.exam)) return destinations.diagnostic(cta.label, config.exam);
  return {
    kind: "external",
    href: buildRankUpHandoff({ exam: config.exam, entryPath: config.url, cta: position }),
    label: cta.label,
    handoff: { exam: config.exam, cta: position },
  };
}

function Cta({
  config,
  cta,
  position,
  className,
  arrow = false,
}: {
  config: LandingPageConfig;
  cta: LandingCta;
  position: RsCta;
  className: string;
  arrow?: boolean;
}) {
  const d = landingDestination(config, cta, position);
  if (d.kind === "hidden") return null;
  return (
    <span
      className="contents"
      onClickCapture={() =>
        emitAcquisitionEvent("cta_click", {
          landing_page: config.campaign,
          cta: position,
          cta_label: cta.label,
          ...(config.exam ? { exam: config.exam } : {}),
        })
      }
    >
      <CtaLink d={d} className={className}>
        {cta.label}
        {arrow ? <ArrowRight className="size-4" aria-hidden="true" /> : null}
      </CtaLink>
    </span>
  );
}

function Shot({ shot, eager = false }: { shot: LandingShot; eager?: boolean }) {
  return (
    <figure>
      <img
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        {...(eager ? { fetchPriority: "high" as const } : {})}
        className="h-auto w-full rounded-xl border border-white/15 bg-white shadow-elevated"
      />
      <figcaption className="mt-2 text-xs opacity-70">{shot.caption}</figcaption>
    </figure>
  );
}

function SectionHead({ eyebrow, heading, intro }: { eyebrow: string; heading: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow text-accent">{eyebrow}</p>
      <h2 className="mt-3 text-display-md text-primary">{heading}</h2>
      {intro ? <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{intro}</p> : null}
    </div>
  );
}

/** One faculty member per subject first, so the row covers the exam's subjects. */
function facultyFor(scope: string): AcademicProfile[] {
  const matching = publicAcademicProfiles.filter((p) => p.examScope.some((s) => s.includes(scope)));
  const seen = new Set<string>();
  const lead = matching.filter((p) => (seen.has(p.subject) ? false : (seen.add(p.subject), true)));
  return lead.slice(0, 3);
}

export function LandingPage({ config }: { config: LandingPageConfig }) {
  useEffect(() => {
    attributionSearch();
    emitAcquisitionEvent("landing_page_view", {
      landing_page: config.campaign,
      entry_path: config.url,
      ...(config.exam ? { exam: config.exam } : {}),
    });
  }, [config.campaign, config.exam, config.url]);

  const sections: Record<LandingSectionId, () => ReactNode> = {
    benefits: () =>
      config.benefits.items.length ? (
        <section key="benefits" className="bg-background py-12 sm:py-20">
          <div className="container-page">
            <SectionHead eyebrow="Why Rank Sarthi" heading={config.benefits.heading} />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {config.benefits.items.map((item) => {
                const Icon = ICONS[item.icon];
                return (
                  <li key={item.title} className="rounded-xl border border-border bg-card p-5 shadow-card">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-primary/5 text-accent">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-primary">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ) : null,

    preparation: () => {
      const cards = config.preparation.cards
        .map((card) => ({ card, d: destinations.page(card.title, card.url) }))
        .filter(({ d }) => d.kind === "live");
      if (!cards.length) return null;
      return (
        <section key="preparation" id="preparation" className="scroll-mt-24 bg-ivory py-12 sm:py-20">
          <div className="container-page">
            <SectionHead eyebrow="What to prepare" heading={config.preparation.heading} intro={config.preparation.intro} />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cards.map(({ card }) => (
                <li key={card.url}>
                  <Link
                    to={card.url}
                    className="group flex h-full items-start justify-between gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-accent/60"
                  >
                    <span className="min-w-0">
                      <span className="block text-base font-bold text-primary">{card.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{card.text}</span>
                    </span>
                    <ArrowRight className="mt-1 size-4 shrink-0 text-accent transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    },

    // Shown only when a RankUp feed supplies real, published assessments.
    tests: () =>
      config.tests.length ? (
        <section key="tests" className="bg-background py-12 sm:py-20">
          <div className="container-page">
            <SectionHead eyebrow="Assessments" heading="Featured tests" />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {config.tests.map((test) => (
                <li key={test.name} className="rounded-xl border border-border bg-card p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-accent">
                    {test.access === "free" ? "Free" : (test.price ?? "Included in a package")}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-primary">{test.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {[test.exam, test.subject, test.duration, test.questions].filter(Boolean).join(" · ")}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null,

    steps: () => (
      <section key="steps" className="bg-background py-12 sm:py-20">
        <div className="container-page">
          <SectionHead eyebrow="How it works" heading={config.steps.heading} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {config.steps.items.map((step, i) => (
              <li key={step.title} className="rounded-xl border border-border bg-ivory p-5">
                <span
                  className="flex size-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 text-base font-bold text-primary">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    ),

    insights: () => {
      const insights = config.insights;
      if (!insights) return null;
      return (
        <section key="insights" className="bg-navy-gradient py-12 text-primary-foreground sm:py-20">
          <div className={`container-page grid gap-10 ${insights.shots.length ? "lg:grid-cols-2 lg:items-start" : ""}`}>
            <div>
              <p className="eyebrow text-gold">Performance insights</p>
              <h2 className="mt-3 text-display-md">{insights.heading}</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/70 sm:text-base">{insights.intro}</p>
              <dl className={`mt-7 grid gap-x-8 gap-y-5 ${insights.shots.length ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
                {insights.points.map((point) => (
                  <div key={point.title} className="border-t border-white/15 pt-4">
                    <dt className="text-sm font-bold">{point.title}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-primary-foreground/70">{point.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            {insights.shots.length ? (
              <div className="grid gap-6">
                {insights.shots.map((shot) => (
                  <Shot key={shot.src} shot={shot} />
                ))}
              </div>
            ) : null}
          </div>
        </section>
      );
    },

    faculty: () => {
      const faculty = config.facultyScope ? facultyFor(config.facultyScope) : [];
      if (!faculty.length) return null;
      return (
        <section key="faculty" className="bg-ivory py-12 sm:py-20">
          <div className="container-page">
            <SectionHead
              eyebrow="Academic experts"
              heading="The faculty behind the subjects"
              intro="Profiles list verified qualifications only."
            />
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {faculty.map((profile) => (
                <li key={profile.id}>
                  <FacultyCard profile={profile} />
                </li>
              ))}
            </ul>
            <CtaLink
              d={destinations.page("View all faculty", "/about")}
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary underline-offset-4 hover:underline"
            >
              View all faculty <ArrowRight className="size-4 text-accent" aria-hidden="true" />
            </CtaLink>
          </div>
        </section>
      );
    },

    pricing: () => {
      const pricing = config.pricing;
      if (!pricing?.packages.length) return null;
      return (
        <section key="pricing" id="pricing" className="scroll-mt-24 bg-background py-12 sm:py-20">
          <div className="container-page">
            <p className="eyebrow text-accent">Packages and pricing</p>
            <div className="mt-3">
              <OfferPackages heading={pricing.heading} intro={pricing.intro} packages={pricing.packages} note={pricing.note} />
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Cta config={config} cta={pricing.primary} position="pricing" className={PRIMARY_BTN} arrow />
              <Cta config={config} cta={pricing.secondary} position="pricing" className={GHOST_LIGHT_BTN} />
            </div>
          </div>
        </section>
      );
    },

    trust: () => {
      const { trust } = config;
      return (
        <section key="trust" className="bg-ivory py-12 sm:py-20">
          <div className="container-page">
            <SectionHead eyebrow="Trust" heading={trust.heading} />
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {trust.points.map((point) => (
                <li key={point.title} className="rounded-xl border border-border bg-card p-5">
                  <h3 className="text-base font-bold text-primary">{point.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{point.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-primary">
              <CtaLink d={destinations.page("About Rank Sarthi", "/about")} className="underline underline-offset-4" />
              <Link to="/privacy-policy" className="underline underline-offset-4">Privacy Policy</Link>
              <Link to="/refund-policy" className="underline underline-offset-4">Refund Policy</Link>
              <Link to="/contact" className="underline underline-offset-4">Contact</Link>
            </p>

            {trust.testimonials.length ? (
              <ul className="mt-10 grid gap-4 md:grid-cols-2">
                {trust.testimonials.map((t) => (
                  <li key={t.name} className="rounded-xl border border-border bg-card p-5">
                    <blockquote className="text-sm leading-relaxed text-ink">{t.quote}</blockquote>
                    <p className="mt-3 text-sm font-bold text-primary">{t.name}</p>
                  </li>
                ))}
              </ul>
            ) : null}

            {trust.media.length ? (
              <div className="mt-10">
                <h3 className="text-base font-bold text-primary">In the media</h3>
                <ul className="mt-3 grid gap-3 md:grid-cols-2">
                  {trust.media.map((item) => (
                    <li key={item.url} className="rounded-xl border border-border bg-card p-4 text-sm">
                      <a href={item.url} target="_blank" rel="noopener" className="font-semibold text-primary underline underline-offset-4">
                        {item.title}
                      </a>
                      <p className="mt-1 text-muted-foreground">
                        {item.publication}
                        {item.sponsored ? " · Sponsored feature" : ""}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>
      );
    },

    faq: () => <FaqBlock key="faq" items={config.faqs} heading="Your questions, answered." />,

    final: () => (
      <section key="final" id="landing-final" className="bg-navy-gradient py-14 text-primary-foreground sm:py-20">
        <div className="container-page max-w-3xl text-center">
          <h2 className="text-display-lg">{config.final.heading}</h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-primary-foreground/70">{config.final.text}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Cta config={config} cta={config.final.primary} position="final" className={PRIMARY_BTN} arrow />
            <Cta config={config} cta={config.final.secondary} position="final" className={GHOST_DARK_BTN} />
          </div>
        </div>
      </section>
    ),
  };

  const { hero } = config;

  return (
    <PageFrame frame="F1" url={config.url} heroBackdrop>
      <section className="relative overflow-hidden bg-navy-gradient text-primary-foreground">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-grid-faint" />
          <div className="absolute -left-24 bottom-0 size-[24rem] rounded-full bg-gold/10 blur-3xl" />
        </div>
        <div className="container-page relative pb-14 pt-28 lg:pb-20 lg:pt-32">
          <div className="text-primary-foreground/70">
            <Breadcrumbs url={config.url} tone="dark" />
          </div>
          <div className={`grid gap-10 ${hero.shot ? "lg:grid-cols-[1fr_1.05fr] lg:items-center" : ""}`}>
            <div className={hero.shot ? "" : "max-w-3xl"}>
              <p className="eyebrow text-gold">{hero.eyebrow}</p>
              <h1 className="mt-4 text-display-xl">{hero.heading}</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/75">{hero.support}</p>
              <div id="landing-hero-cta" className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Cta config={config} cta={hero.primary} position="hero" className={PRIMARY_BTN} arrow />
                <Cta config={config} cta={hero.secondary} position="hero" className={GHOST_DARK_BTN} />
              </div>
              {hero.chips.length ? (
                <ul className="mt-7 flex flex-wrap gap-2">
                  {hero.chips.map((chip) => (
                    <li key={chip} className="rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold text-gold">
                      {chip}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            {hero.shot ? <Shot shot={hero.shot} eager /> : null}
          </div>
        </div>
      </section>

      {config.sections.map((id) => sections[id]())}

      <StickyCta config={config} />
    </PageFrame>
  );
}

/**
 * Mobile-only bottom button. It appears once the hero buttons scroll away and
 * steps aside at the closing section, so it never covers a button or the footer.
 */
function StickyCta({ config }: { config: LandingPageConfig }) {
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
      <Cta config={config} cta={config.sticky} position="sticky" className={`${PRIMARY_BTN} w-full`} arrow />
    </div>
  );
}
