import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calculator,
  ChartNoAxesColumn,
  Check,
  CircleCheck,
  Clock,
  Compass,
  FileText,
  Layers,
  Phone,
  ShieldCheck,
  Tag,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import { CtaLink } from "@/components/CtaLink";
import { FaqBlock } from "@/components/blocks/FaqBlock";
import { FacultyPhoto } from "@/components/academic/FacultyPhoto";
import { InstitutionLogo } from "@/components/academic/InstitutionCredentialBadge";
import { publicAcademicProfiles } from "@/content/academic-profiles";
import { company } from "@/content/company";
import { destinations } from "@/content/destinations";
import { attributionSearch } from "@/lib/acquisition";
import { emitAcquisitionEvent } from "@/lib/acquisition-analytics";
import type { AcademicProfile } from "@/content/types";
import type {
  LandingIcon,
  LandingPageConfig,
  LandingQa,
  LandingSectionId,
  LandingTheme,
} from "@/content/landing/types";
import {
  Cta,
  GHOST_DARK_BTN,
  GHOST_LIGHT_BTN,
  landingDestination,
  mainCta,
  PRIMARY_BTN,
  trackLandingClick,
} from "./cta";
import { LandingFooter, LandingHeader, StickyCta } from "./LandingChrome";
import {
  AspirationPhoto,
  ExamMotif,
  ProductShot,
  SampleReport,
  SampleReportChip,
} from "./LandingVisuals";

export { landingDestination } from "./cta";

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
  shield: ShieldCheck,
  building: Building2,
  phone: Phone,
  tag: Tag,
};

/** Exam colour for light surfaces (--exam) and its tint for dark ones (--exam-soft). */
const THEME: Record<LandingTheme, CSSProperties> = {
  jee: { "--exam": "var(--jee)", "--exam-soft": "var(--jee-soft)" } as CSSProperties,
  neet: { "--exam": "var(--neet)", "--exam-soft": "var(--neet-soft)" } as CSSProperties,
  nda: { "--exam": "var(--nda-olive)", "--exam-soft": "var(--gold)" } as CSSProperties,
  general: { "--exam": "var(--navy)", "--exam-soft": "var(--gold)" } as CSSProperties,
};

const SECTION = "scroll-mt-20 py-12 sm:py-16 lg:py-20";

function SectionHead({
  eyebrow,
  heading,
  intro,
  dark = false,
}: {
  eyebrow: string;
  heading: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p className={`eyebrow ${dark ? "text-exam-soft" : "text-accent"}`}>{eyebrow}</p>
      <h2
        className={`mt-3 font-display text-[1.75rem] font-bold leading-tight sm:text-4xl ${dark ? "" : "text-primary"}`}
      >
        {heading}
      </h2>
      {intro ? (
        <p
          className={`mt-3 text-base leading-relaxed ${dark ? "text-primary-foreground/75" : "text-muted-foreground"}`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}

/** A resource link on Rank Sarthi; records which resource was opened. */
function ResourceLink({
  config,
  title,
  url,
  className,
  children,
}: {
  config: LandingPageConfig;
  title: string;
  url: string;
  className: string;
  children: ReactNode;
}) {
  const d = destinations.page(title, url);
  if (d.kind !== "live") return null;
  return (
    <span
      className="contents"
      onClickCapture={() =>
        emitAcquisitionEvent("resource_click", {
          landing_page: config.campaign,
          cta_label: title,
          destination_path: url,
          ...(config.exam ? { exam: config.exam } : {}),
        })
      }
    >
      <CtaLink d={d} className={className}>
        {children}
      </CtaLink>
    </span>
  );
}

/** One faculty member per subject first, so the row covers the exam's subjects. */
function facultyFor(scope: string): AcademicProfile[] {
  const matching = publicAcademicProfiles.filter((p) => p.examScope.some((s) => s.includes(scope)));
  const seen = new Set<string>();
  return matching
    .filter((p) => (seen.has(p.subject) ? false : (seen.add(p.subject), true)))
    .slice(0, 3);
}

const ACHIEVEMENTS = ["CSIR-NET/JRF", "GATE", "CSIR-NET", "JEE", "Academic experience"];

function LandingFacultyCard({ profile }: { profile: AcademicProfile }) {
  const primary = profile.credentials?.[0];
  const headline = profile.featuredCredential ?? primary?.value;
  const extra = (profile.credentials ?? [])
    .filter((row) => ACHIEVEMENTS.includes(row.label))
    .map((row) =>
      row.label === "Academic experience" ? `${row.value} of academic experience` : row.value,
    )
    .filter((text) => !headline?.includes(text))
    .slice(0, 2);
  return (
    <article className="grid h-full grid-cols-[6.5rem_minmax(0,1fr)] overflow-hidden rounded-2xl border border-border bg-card shadow-card sm:flex sm:flex-col">
      <div className="bg-secondary sm:h-64">
        <FacultyPhoto profile={profile} contain initialsClassName="text-4xl sm:text-5xl" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <p className="self-start rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
          {profile.subject}
        </p>
        <h3 className="mt-3 font-display text-lg font-bold leading-snug text-primary sm:text-xl">
          {profile.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-ink/80">{profile.title}</p>
        {headline ? (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-exam/20 bg-exam/5 p-3">
            {primary?.institution ? <InstitutionLogo name={primary.institution.name} /> : null}
            <p className="text-sm font-bold leading-snug text-primary">{headline}</p>
          </div>
        ) : null}
        {extra.length ? (
          <ul className="mt-3 space-y-1.5">
            {extra.map((text) => (
              <li key={text} className="flex gap-2 text-sm text-ink/85">
                <Check className="mt-1 size-4 shrink-0 text-exam" aria-hidden="true" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        ) : null}
        <Link
          to="/about/faculty/$slug"
          params={{ slug: profile.slug }}
          aria-label={`View profile: ${profile.name}`}
          className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-4 text-sm font-bold text-primary underline-offset-4 hover:underline"
        >
          View profile <ArrowRight className="size-4 text-accent" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function QaList({ title, items }: { title: string; items: LandingQa[] }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-7">
      <h3 className="font-display text-xl font-bold text-primary">{title}</h3>
      <dl className="mt-4 divide-y divide-border">
        {items.map((item) => {
          const d = item.link ? destinations.page(item.link.label, item.link.url) : null;
          return (
            <div key={item.q} className="py-3.5 first:pt-0 last:pb-0">
              <dt className="text-sm font-bold text-primary">{item.q}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink/80">
                {item.a}{" "}
                {d && d.kind === "live" ? (
                  <CtaLink
                    d={d}
                    className="font-semibold text-primary underline underline-offset-4"
                  />
                ) : null}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

export function LandingPage({ config }: { config: LandingPageConfig }) {
  const viewed = useRef(false);
  useEffect(() => {
    attributionSearch();
    if (viewed.current) return;
    viewed.current = true;
    emitAcquisitionEvent("landing_page_view", {
      landing_page: config.campaign,
      entry_path: config.url,
      ...(config.exam ? { exam: config.exam } : {}),
    });
  }, [config.campaign, config.exam, config.url]);

  const { hero } = config;
  const primary = mainCta(config, hero.primary);
  const midCta = (tone: "light" | "dark" = "light") => (
    <div className="mt-8 flex flex-col items-start gap-2">
      <Cta
        config={config}
        cta={primary}
        position="section"
        role="primary"
        className={`${PRIMARY_BTN} w-full sm:w-auto`}
        arrow
      />
      {tone === "dark" ? null : <p className="text-xs text-muted-foreground">{hero.clickNote}</p>}
    </div>
  );

  const sections: Record<LandingSectionId, () => ReactNode> = {
    trustStrip: () => (
      <section
        key="trustStrip"
        aria-label="Why you can trust Rank Sarthi"
        className="border-b border-border bg-background"
      >
        <ul className="container-page grid grid-cols-2 gap-x-5 gap-y-5 py-6 lg:grid-cols-4 lg:py-7">
          {config.trustStrip.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <li key={item.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-exam/10 text-exam">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold leading-snug text-primary">
                    {item.title}
                  </span>
                  <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                    {item.text}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </section>
    ),

    diagnostic: () => {
      const diag = config.diagnostic;
      if (!diag) return null;
      const facts = diag.facts.filter((f) => f.verified && f.value);
      return (
        <section key="diagnostic" id="benefits" className={`${SECTION} bg-ivory`}>
          <div className="container-page grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
            <div>
              <SectionHead
                eyebrow="The free diagnostic"
                heading={diag.heading}
                intro={diag.intro}
              />
              <dl className="mt-7 divide-y divide-primary/10 border-y border-primary/10">
                {diag.rows.map((row) => (
                  <div
                    key={row.q}
                    className="grid gap-1 py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6"
                  >
                    <dt className="text-sm font-bold text-primary">{row.q}</dt>
                    <dd className="text-sm leading-relaxed text-ink/85 sm:text-base">{row.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <aside className="self-start rounded-2xl bg-navy-gradient p-6 text-primary-foreground shadow-elevated sm:p-8 lg:sticky lg:top-24">
              <p className="eyebrow text-exam-soft">What it costs</p>
              <p className="mt-2 font-display text-6xl font-bold leading-none">Free</p>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">
                You pay only if you later choose a test series.
              </p>
              <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-primary-foreground/60">
                Subjects covered
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {diag.subjects.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-exam-soft/40 bg-exam-soft/10 px-3.5 py-1.5 text-sm font-semibold text-exam-soft"
                  >
                    {s}
                  </li>
                ))}
              </ul>
              {facts.length ? (
                <dl className="mt-5 grid grid-cols-2 gap-3">
                  {facts.map((f) => (
                    <div key={f.label} className="rounded-xl border border-white/15 p-3">
                      <dt className="text-xs text-primary-foreground/60">{f.label}</dt>
                      <dd className="text-base font-bold">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              <div className="mt-7">
                <Cta
                  config={config}
                  cta={primary}
                  position="section"
                  role="primary"
                  className={`${PRIMARY_BTN} w-full`}
                  arrow
                />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-primary-foreground/65">
                {hero.clickNote}
              </p>
            </aside>
          </div>
        </section>
      );
    },

    benefits: () =>
      config.benefits.items.length ? (
        <section key="benefits" id="benefits" className={`${SECTION} bg-ivory`}>
          <div className="container-page">
            <SectionHead eyebrow="What is free" heading={config.benefits.heading} />
            <ul
              className={`mt-8 grid gap-4 sm:grid-cols-2 ${config.benefits.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
            >
              {config.benefits.items.map((item) => {
                const Icon = ICONS[item.icon];
                return (
                  <li
                    key={item.title}
                    className="rounded-2xl border border-border bg-card p-5 shadow-card"
                  >
                    <span className="flex size-11 items-center justify-center rounded-xl bg-exam/10 text-exam">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-primary">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </li>
                );
              })}
            </ul>
            {midCta()}
          </div>
        </section>
      ) : null,

    report: () => {
      const report = config.report;
      if (!report) return null;
      return (
        <section
          key="report"
          id="report"
          className={`${SECTION} relative overflow-hidden bg-navy-gradient text-primary-foreground`}
        >
          <div className="container-page relative grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-14">
            <div>
              <SectionHead
                eyebrow="Your performance report"
                heading={report.heading}
                intro={report.intro}
                dark
              />
              <ul className="mt-7 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {report.points.map((point) => (
                  <li key={point.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                    <CircleCheck className="mt-0.5 size-5 text-exam-soft" aria-hidden="true" />
                    <span>
                      <span className="block text-sm font-bold">{point.title}</span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-primary-foreground/70">
                        {point.text}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              {midCta("dark")}
            </div>
            <SampleReport sample={report.sample} />
          </div>
          {report.shots.length ? (
            <div className="container-page relative mt-10 grid gap-5 md:grid-cols-2 lg:mt-14">
              {report.shots.map((shot) => (
                <ProductShot key={shot.src} shot={shot} />
              ))}
            </div>
          ) : null}
        </section>
      );
    },

    aspiration: () => {
      const a = config.aspiration;
      if (!a?.photos.length) return null;
      const [first] = a.photos;
      const single = a.photos.length === 1 && first;
      return (
        <section key="aspiration" className={`${SECTION} bg-paleblue`}>
          {single ? (
            <div className="container-page grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14">
              <AspirationPhoto photo={single} imgClassName="aspect-[3/2]" />
              <div>
                <SectionHead eyebrow={a.eyebrow} heading={a.heading} intro={a.text} />
                {a.note ? (
                  <p className="mt-4 max-w-xl text-xs leading-relaxed text-muted-foreground">
                    {a.note}
                  </p>
                ) : null}
                {midCta()}
              </div>
            </div>
          ) : (
            <div className="container-page">
              <SectionHead eyebrow={a.eyebrow} heading={a.heading} intro={a.text} />
              <ul className="mt-8 grid gap-4 md:grid-cols-3">
                {a.photos.map((photo) => (
                  <li key={photo.src}>
                    <AspirationPhoto photo={photo} imgClassName="aspect-[3/2] md:aspect-[4/5]">
                      {photo.label ? (
                        <>
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-navy/90 to-transparent"
                          />
                          <figcaption className="absolute inset-x-0 bottom-0 p-5 font-display text-xl font-bold text-white">
                            {photo.label}
                          </figcaption>
                        </>
                      ) : null}
                    </AspirationPhoto>
                  </li>
                ))}
              </ul>
              {a.note ? (
                <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground">
                  {a.note}
                </p>
              ) : null}
              {midCta()}
            </div>
          )}
        </section>
      );
    },

    faculty: () => {
      const faculty = config.facultyScope ? facultyFor(config.facultyScope) : [];
      if (!faculty.length) return null;
      return (
        <section key="faculty" id="faculty" className={`${SECTION} bg-background`}>
          <div className="container-page">
            <SectionHead
              eyebrow="Academic team"
              heading="The faculty behind the subjects"
              intro="Real people, named. Each card shows only qualifications we have verified."
            />
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {faculty.map((profile) => (
                <li key={profile.id}>
                  <LandingFacultyCard profile={profile} />
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Cta
                config={config}
                cta={primary}
                position="section"
                role="primary"
                className={PRIMARY_BTN}
                arrow
              />
              <CtaLink
                d={destinations.page("View all faculty", "/about")}
                className={GHOST_LIGHT_BTN}
              />
            </div>
          </div>
        </section>
      );
    },

    steps: () => (
      <section key="steps" className={`${SECTION} bg-ivory`}>
        <div className="container-page">
          <SectionHead eyebrow="How it works" heading={config.steps.heading} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {config.steps.items.map((step, i) => (
              <li
                key={step.title}
                className="relative rounded-2xl border border-border bg-card p-5 shadow-card"
              >
                <span
                  className="font-display text-4xl font-bold leading-none text-exam"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-bold text-primary">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    ),

    preparation: () => {
      const cards = config.preparation.cards.filter(
        (card) => destinations.page(card.title, card.url).kind === "live",
      );
      if (!cards.length) return null;
      return (
        <section key="preparation" id="preparation" className={`${SECTION} bg-background`}>
          <div className="container-page">
            <SectionHead
              eyebrow="Free resources"
              heading={config.preparation.heading}
              intro={config.preparation.intro}
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {cards.map((card) => (
                <li key={card.url}>
                  <ResourceLink
                    config={config}
                    title={card.title}
                    url={card.url}
                    className="group grid h-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-exam focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span className="min-w-0">
                      <span className="block text-base font-bold text-primary">{card.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                        {card.text}
                      </span>
                    </span>
                    <span className="flex size-9 items-center justify-center rounded-full bg-exam/10 text-exam transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </ResourceLink>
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
        <section key="tests" className={`${SECTION} bg-background`}>
          <div className="container-page">
            <SectionHead eyebrow="Assessments" heading="Featured tests" />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {config.tests.map((test) => (
                <li key={test.name} className="rounded-2xl border border-border bg-card p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-accent">
                    {test.access === "free" ? "Free" : (test.price ?? "Included in a package")}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-primary">{test.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {[test.exam, test.subject, test.duration, test.questions]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null,

    pricing: () => {
      const pricing = config.pricing;
      if (!pricing?.packages.length) return null;
      const n = pricing.packages.length;
      return (
        <section key="pricing" id="pricing" className={`${SECTION} bg-paleblue`}>
          <div className="container-page">
            <SectionHead
              eyebrow="Packages and pricing"
              heading={pricing.heading}
              intro={pricing.intro}
            />
            <ul
              className={`mt-8 grid gap-5 md:grid-cols-2 ${n === 3 ? "lg:grid-cols-3" : "xl:grid-cols-4"}`}
            >
              {pricing.packages.map((pack) => (
                <li
                  key={pack.id}
                  className={`flex h-full flex-col rounded-2xl bg-card p-6 shadow-card ${
                    pack.featured ? "border-2 border-primary" : "border border-border"
                  }`}
                >
                  <div className="md:min-h-6">
                    {pack.badge ? (
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${pack.featured ? "bg-primary text-primary-foreground" : "bg-exam/10 text-primary"}`}
                      >
                        {pack.badge}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-2 break-words font-display text-xl font-bold text-primary md:mt-3">
                    {pack.name}
                  </h3>
                  {pack.bestFor ? (
                    <p className="mt-1 text-sm leading-snug text-muted-foreground">
                      {pack.bestFor}
                    </p>
                  ) : null}
                  <p className="mt-4 font-display text-4xl font-bold leading-none text-primary sm:text-[2.75rem]">
                    {pack.price.startsWith("From ") ? (
                      <>
                        <span className="mb-1 block font-sans text-sm font-semibold text-muted-foreground">
                          From
                        </span>
                        {pack.price.slice(5)}
                      </>
                    ) : (
                      pack.price
                    )}
                  </p>

                  {pack.includes?.length ? (
                    <ul className="mt-5 space-y-2 border-t border-border pt-5">
                      {pack.includes.map((item) => (
                        <li
                          key={item}
                          className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5 text-sm leading-snug text-ink/85"
                        >
                          <Check className="mt-0.5 size-4 text-exam" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {pack.options?.length ? (
                    <dl className="mt-5 space-y-2 border-t border-border pt-5">
                      {pack.options.map((opt) => (
                        <div
                          key={opt.label}
                          className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 rounded-xl bg-muted px-3 py-2.5"
                        >
                          <dt className="text-sm font-semibold text-primary">
                            {opt.label}
                            {opt.detail ? (
                              <span className="block text-xs font-normal text-muted-foreground">
                                {opt.detail}
                              </span>
                            ) : null}
                          </dt>
                          <dd className="text-base font-bold text-primary">{opt.price}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}

                  <div className="mt-auto pt-6">
                    <Cta
                      config={config}
                      cta={pricing.cardCta}
                      position="pricing"
                      role="pricing"
                      className={`${pack.featured ? PRIMARY_BTN : GHOST_LIGHT_BTN} w-full`}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground">
              {pricing.note}
              {pricing.taxNote?.confirmed && pricing.taxNote.text ? ` ${pricing.taxNote.text}` : ""}
            </p>
            <div className="mt-6">
              <Cta
                config={config}
                cta={pricing.secondary}
                position="pricing"
                role="secondary"
                className={`${GHOST_LIGHT_BTN} w-full sm:w-auto`}
              />
            </div>
          </div>
        </section>
      );
    },

    trust: () => {
      const { trust } = config;
      return (
        <section key="trust" className={`${SECTION} bg-background`}>
          <div className="container-page">
            <SectionHead eyebrow="Students and parents" heading={trust.heading} />
            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <QaList title="For students" items={trust.students} />
              <QaList title="For parents" items={trust.parents} />
            </div>
            <div className="mt-5 grid gap-4 rounded-2xl border border-border bg-ivory p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-6">
              <div className="min-w-0">
                <p className="text-sm font-bold text-primary">{company.legalName}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink/80">
                  {company.addressLines.join(" ")}
                </p>
              </div>
              <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-primary">
                <a
                  href={company.phoneHref}
                  className="inline-flex min-h-11 items-center underline underline-offset-4"
                >
                  {company.phoneDisplay}
                </a>
                <a
                  href={`mailto:${company.email}`}
                  className="inline-flex min-h-11 items-center underline underline-offset-4"
                >
                  {company.email}
                </a>
              </p>
            </div>

            {trust.testimonials.length ? (
              <ul className="mt-10 grid gap-4 md:grid-cols-2">
                {trust.testimonials.map((t) => (
                  <li key={t.name} className="rounded-2xl border border-border bg-card p-5">
                    <blockquote className="text-sm leading-relaxed text-ink">{t.quote}</blockquote>
                    <p className="mt-3 text-sm font-bold text-primary">{t.name}</p>
                  </li>
                ))}
              </ul>
            ) : null}

            {/* Media strip: stays hidden until real, published coverage is added. */}
            {trust.media.length ? (
              <div className="mt-10">
                <h3 className="text-base font-bold text-primary">In the media</h3>
                <ul className="mt-3 grid gap-3 md:grid-cols-2">
                  {trust.media.map((item) => (
                    <li
                      key={item.url}
                      className="rounded-2xl border border-border bg-card p-4 text-sm"
                    >
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener"
                        className="font-semibold text-primary underline underline-offset-4"
                      >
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
      <section
        key="final"
        id="landing-final"
        className="relative overflow-hidden bg-navy-gradient py-14 text-primary-foreground sm:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-40 mx-auto size-[34rem] rounded-full bg-exam-soft/15 blur-3xl"
        />
        <div className="container-page relative max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-5xl">
            {config.final.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-primary-foreground/75">
            {config.final.text}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Cta
              config={config}
              cta={mainCta(config, config.final.primary)}
              position="final"
              role="primary"
              className={PRIMARY_BTN}
              arrow
            />
            <Cta
              config={config}
              cta={config.final.secondary}
              position="final"
              role="secondary"
              className={GHOST_DARK_BTN}
            />
          </div>
          <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-primary-foreground/65">
            {hero.clickNote}
          </p>
        </div>
      </section>
    ),
  };

  const visual = hero.visual;
  const wide = visual.type === "exams";
  const heroCard =
    visual.type === "shot" ? (
      <ProductShot shot={visual.shot} eager={!hero.photo} />
    ) : visual.type === "report" && config.report ? (
      hero.photo ? (
        <SampleReportChip sample={config.report.sample} />
      ) : (
        <SampleReport sample={config.report.sample} compact />
      )
    ) : visual.type === "resources" ? (
      <div className="rounded-2xl border border-white/15 bg-card p-5 text-ink shadow-elevated sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-primary">{visual.heading}</h2>
          <span className="rounded-full bg-exam/10 px-3 py-1 text-xs font-bold text-exam">
            {visual.note}
          </span>
        </div>
        <ul className="mt-4 space-y-2.5">
          {visual.items.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <li key={item.url}>
                <ResourceLink
                  config={config}
                  title={item.title}
                  url={item.url}
                  className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border p-3 transition-colors hover:border-exam focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl bg-exam/10 text-exam">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-base font-bold text-primary">{item.title}</span>
                    <span className="block text-sm text-muted-foreground">{item.text}</span>
                  </span>
                  <ArrowRight
                    className="size-4 text-accent transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </ResourceLink>
              </li>
            );
          })}
        </ul>
      </div>
    ) : null;

  return (
    <div className="flex min-h-screen flex-col bg-background" style={THEME[config.theme]}>
      <LandingHeader config={config} />
      <main id="main" className="flex-1">
        <section className="relative overflow-hidden bg-navy-gradient text-primary-foreground">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-grid-faint" />
            <div className="absolute -right-40 -top-32 size-[40rem] rounded-full bg-exam-soft/20 blur-3xl" />
            <ExamMotif theme={config.theme} />
          </div>
          <div
            className={`container-page relative grid gap-9 pb-12 pt-24 lg:gap-14 lg:pb-20 lg:pt-32 ${
              wide ? "" : "lg:grid-cols-[1.05fr_1fr] lg:items-center"
            }`}
          >
            <div className={wide ? "mx-auto max-w-3xl text-center" : ""}>
              <p className={`flex flex-wrap items-center gap-2 ${wide ? "justify-center" : ""}`}>
                <span className="rounded-full border border-exam-soft/45 bg-exam-soft/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-exam-soft">
                  {hero.label}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                  <CircleCheck className="size-3.5 text-success" aria-hidden="true" />
                  {hero.freeTag}
                </span>
              </p>
              <h1 className="mt-4 font-display text-[2rem] font-bold leading-[1.1] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06]">
                {hero.heading}
              </h1>
              <p
                className={`mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg ${wide ? "mx-auto" : ""}`}
              >
                {hero.support}
              </p>
              {wide ? null : (
                <>
                  <div
                    id="landing-hero-cta"
                    className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
                  >
                    <Cta
                      config={config}
                      cta={primary}
                      position="hero"
                      role="primary"
                      className={PRIMARY_BTN}
                      arrow
                    />
                    <Cta
                      config={config}
                      cta={hero.secondary}
                      position="hero"
                      role="secondary"
                      className={GHOST_DARK_BTN}
                    />
                  </div>
                  <p className="mt-3 max-w-xl text-xs leading-relaxed text-primary-foreground/65">
                    {hero.clickNote}
                  </p>
                </>
              )}
              <ul
                className={`mt-6 flex-wrap gap-x-5 gap-y-2 ${wide ? "hidden justify-center sm:flex" : "flex"}`}
              >
                {hero.trust.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-1.5 text-sm font-semibold text-primary-foreground/90"
                  >
                    <Check className="size-4 text-exam-soft" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {visual.type !== "exams" && hero.photo ? (
              <div className="relative">
                <AspirationPhoto
                  photo={hero.photo}
                  eager
                  imgClassName="h-64 object-[50%_15%] sm:h-80 lg:h-[26rem]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-navy via-navy/60 to-transparent"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 px-5 pb-20 sm:px-7 sm:pb-24">
                    <span className="block max-w-sm font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                      {hero.photo.caption}
                    </span>
                  </figcaption>
                </AspirationPhoto>
                <div className="relative -mt-14 px-3 sm:-mt-16 sm:px-6">{heroCard}</div>
              </div>
            ) : (
              heroCard
            )}
            {visual.type === "exams" && config.examCards ? (
              <div id="exam-select" className="scroll-mt-24">
                <ul id="landing-hero-cta" className="grid gap-4 md:grid-cols-3">
                  {config.examCards.map((card) => {
                    const d = landingDestination(config, card.cta, "hero");
                    return (
                      <li
                        key={card.exam}
                        style={THEME[card.theme]}
                        className="flex flex-col overflow-hidden rounded-2xl border-t-4 border-exam bg-card text-ink shadow-elevated"
                      >
                        <img
                          src={card.photo.src}
                          alt={card.photo.alt}
                          width={card.photo.width}
                          height={card.photo.height}
                          decoding="async"
                          className="hidden h-36 w-full object-cover object-[50%_30%] md:block"
                        />
                        <div className="flex flex-1 flex-col p-5 sm:p-6">
                          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 md:block">
                            <img
                              src={card.photo.src}
                              alt=""
                              width={card.photo.width}
                              height={card.photo.height}
                              decoding="async"
                              className="size-14 rounded-xl object-cover object-[50%_30%] md:hidden"
                            />
                            <h2 className="font-display text-2xl font-bold text-primary">
                              {card.name}
                            </h2>
                          </div>
                          <ul className="mt-3 space-y-2">
                            {card.points.map((point) => (
                              <li
                                key={point}
                                className="grid grid-cols-[auto_minmax(0,1fr)] gap-2 text-sm text-ink/85 sm:text-base"
                              >
                                <Check className="mt-1 size-4 text-exam" aria-hidden="true" />
                                {point}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-auto pt-5">
                            <span
                              className="contents"
                              onClickCapture={() =>
                                trackLandingClick(
                                  { ...config, exam: card.exam },
                                  "exam",
                                  "hero",
                                  card.cta,
                                  d,
                                )
                              }
                            >
                              <CtaLink d={d} className={`${PRIMARY_BTN} w-full`}>
                                {card.cta.label}{" "}
                                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                              </CtaLink>
                            </span>
                            <ResourceLink
                              config={{ ...config, exam: card.exam }}
                              title={card.resource.label}
                              url={card.resource.url}
                              className="mt-2 inline-flex min-h-11 w-full items-center justify-center text-sm font-semibold text-primary underline underline-offset-4"
                            >
                              {card.resource.label}
                            </ResourceLink>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <p className="mx-auto mt-4 max-w-2xl text-center text-xs leading-relaxed text-primary-foreground/65">
                  {hero.clickNote}
                </p>
              </div>
            ) : null}
          </div>
        </section>

        {config.sections.map((id) => sections[id]())}
      </main>
      <LandingFooter />
      <StickyCta config={config} />
    </div>
  );
}
