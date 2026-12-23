import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CalendarClock, Check, ExternalLink, GraduationCap, Languages, Pencil, Printer, RotateCcw, Compass, Calculator, Cog, Code2, HeartPulse, FlaskConical, Palette, Plane, BriefcaseBusiness, Globe2, HelpCircle, ShieldCheck, Route, ChevronDown, Users } from "lucide-react";
import students from "@/assets/pathfinder/students.webp.asset.json";
import studentsSmall from "@/assets/pathfinder/students-small.webp.asset.json";
import { PageFrame } from "@/components/shell/PageFrame";
import { CtaLink } from "@/components/CtaLink";
import { destinations } from "@/content/destinations";
import { PATHFINDER_COPY, type PathfinderCopy } from "@/content/pathfinder/copy";
import {
  PATHFINDER_CLASSES,
  PATHFINDER_INTERESTS,
  PATHFINDER_ROWS,
  UNIVERSAL_READING,
  type InterestId,
  type PathfinderClass,
  type PathfinderLang,
  type PathfinderRow,
} from "@/content/pathfinder/data";
import {
  EMPTY_SELECTION,
  PATHFINDER_PAGE_SIZE,
  PATHFINDER_PATHS,
  PATHFINDER_STORAGE_KEY,
  SOURCE_REVIEW,
  buildRoadmap,
  classLabel,
  classRange,
  parseSelection,
  sourceHost,
  type PathfinderSelection,
} from "@/lib/pathfinder";

/**
 * Pathfinder — one component for /pathfinder (English) and /hi/pathfinder (Hindi).
 * The class and interests live in component state and tab-only session storage: never in the
 * address, never in an analytics call.
 */
export function PathfinderPage({ lang }: { lang: PathfinderLang }) {
  const copy = PATHFINDER_COPY[lang];
  const url = PATHFINDER_PATHS[lang];
  return (
    <PageFrame frame="F2" url={url} masthead={<Hero copy={copy} lang={lang} />}>
      <div data-pathfinder lang={lang} className={`pf-content space-y-10 md:space-y-14 ${lang === "hi" ? "leading-[1.75]" : ""}`}>
        <Tool copy={copy} lang={lang} />
        <HowItWorks copy={copy} />
        <Family copy={copy} />
        <AllEntries copy={copy} lang={lang} />
        <Faq copy={copy} />
        <InternalLinks copy={copy} />
      </div>
    </PageFrame>
  );
}

const interestIcons: Record<InterestId, typeof BookOpen> = {
  maths: Calculator, engg: Cog, code: Code2, med: HeartPulse, res: FlaskConical,
  design: Palette, def: Plane, biz: BriefcaseBusiness, abroad: Globe2, unsure: HelpCircle,
};

function Hero({ copy, lang }: { copy: PathfinderCopy; lang: PathfinderLang }) {
  const other: PathfinderLang = lang === "en" ? "hi" : "en";
  return (
    <section data-pathfinder lang={lang} className="pf-hero border-b border-border bg-ivory print:border-0 print:bg-transparent">
      <div className="container-page py-6 md:py-8">
        <div className="pf-hero-top mb-4 flex items-center justify-between gap-3 print:hidden">
          <p className="eyebrow flex items-center gap-2 text-accent"><Compass className="size-4" aria-hidden="true" />{copy.eyebrow}</p>
          <Link to={PATHFINDER_PATHS[other]} hrefLang={other === "hi" ? "hi-IN" : "en-IN"} lang={other}
            aria-label={copy.switchAria} data-testid="pathfinder-language-switch" className={quietButton}>
            <Languages className="size-4 shrink-0" aria-hidden="true" /><span aria-hidden="true">{copy.switchLabel}</span>
          </Link>
        </div>
        <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
          <div className="min-w-0">
            <h1 className={`max-w-3xl font-bold tracking-tight text-primary ${lang === "hi" ? "text-3xl leading-[1.4] lg:text-[2.65rem]" : "text-3xl leading-[1.15] lg:text-[2.85rem]"}`}>{copy.h1}</h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/80 print:hidden">{copy.heroIntro}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3 print:hidden">
              <a href="#pathfinder-tool" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-accent px-5 py-3 text-base font-bold text-accent-foreground hover:bg-red-hover focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2">
                {copy.heroCta}<ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <span className="flex items-center gap-2 text-sm font-medium text-primary"><ShieldCheck className="size-4 shrink-0" aria-hidden="true" />{copy.freeFact}</span>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary/75 print:hidden"><BookOpen className="size-4 shrink-0" aria-hidden="true" />{copy.opportunityFact}</p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground print:hidden">{copy.privacyNote}</p>
          </div>
          <figure className="pf-photo min-w-0 overflow-hidden rounded-2xl border border-primary/10 bg-secondary print:hidden">
            <img src={students.url} srcSet={`${studentsSmall.url} 640w, ${students.url} 1200w`} sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1280px) 43vw, 520px"
              width={1200} height={900} fetchPriority="high" alt={copy.photoAlt} className="h-full w-full object-cover" />
            <figcaption className="bg-primary px-4 py-2 text-xs font-medium text-primary-foreground">{copy.photoLabel}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

const choiceBase =
  "pf-choice relative flex min-h-16 cursor-pointer items-center gap-3 rounded-xl border-2 bg-card px-4 py-3 text-left text-sm font-semibold transition-colors motion-reduce:transition-none has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2";
const choiceOff = "border-border text-foreground/85 hover:border-primary/40 hover:bg-secondary/50";
const choiceOn = "border-primary bg-secondary text-primary";

function Tool({ copy, lang }: { copy: PathfinderCopy; lang: PathfinderLang }) {
  const [selection, setSelection] = useState<PathfinderSelection>(EMPTY_SELECTION);
  const [restored, setRestored] = useState(false);
  const [error, setError] = useState<"class" | "interest" | null>(null);
  const formRef = useRef<HTMLHeadingElement>(null);
  const resultsRef = useRef<HTMLHeadingElement>(null);
  const focusResults = useRef(false);

  // The saved selection is read after hydration so the server and first client render agree.
  useEffect(() => {
    try {
      setSelection(parseSelection(window.sessionStorage.getItem(PATHFINDER_STORAGE_KEY)));
    } catch {
      /* storage blocked: the tool still works for this page view */
    }
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      window.sessionStorage.setItem(PATHFINDER_STORAGE_KEY, JSON.stringify(selection));
    } catch {
      /* storage blocked */
    }
  }, [restored, selection]);

  const { cls, interests, shown } = selection;
  const roadmap = useMemo(() => (shown ? buildRoadmap(cls, interests) : null), [shown, cls, interests]);

  useEffect(() => {
    if (!focusResults.current || !roadmap) return;
    focusResults.current = false;
    moveTo(resultsRef.current);
  }, [roadmap]);

  const pickClass = (value: PathfinderClass) => {
    setError(null);
    setSelection((current) => ({ ...current, cls: value, visibleNow: PATHFINDER_PAGE_SIZE, visibleNext: PATHFINDER_PAGE_SIZE }));
  };
  const toggleInterest = (id: InterestId) => {
    setError(null);
    setSelection((current) => {
      const picked = current.interests.includes(id) ? current.interests.filter((item) => item !== id) : [...current.interests, id];
      // Keep the dataset order, so both languages list interests the same way.
      const ordered = PATHFINDER_INTERESTS.map((interest) => interest.id).filter((item) => picked.includes(item));
      return { ...current, interests: ordered, shown: current.shown && ordered.length > 0, visibleNow: PATHFINDER_PAGE_SIZE, visibleNext: PATHFINDER_PAGE_SIZE };
    });
  };
  const submit = () => {
    if (cls === null) return setError("class");
    if (interests.length === 0) return setError("interest");
    setError(null);
    focusResults.current = true;
    setSelection((current) => ({ ...current, shown: true }));
    // Already showing: the effect above will not re-run, so move focus now.
    if (shown) moveTo(resultsRef.current);
  };
  const reset = () => {
    setError(null);
    setSelection(EMPTY_SELECTION);
    moveTo(formRef.current);
  };

  const interestNames = PATHFINDER_INTERESTS.filter((interest) => interests.includes(interest.id)).map((interest) => interest[lang]);

  return (
    <section aria-labelledby="pathfinder-tool" className="scroll-mt-40">
      <div className="pf-builder rounded-2xl border border-primary/15 bg-card p-4 sm:p-7 print:hidden">
        <div className="mb-5 flex items-center gap-3"><span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Route className="size-6" aria-hidden="true" /></span><p className="eyebrow text-accent">{copy.builderEyebrow}</p></div>
        <h2 id="pathfinder-tool" ref={formRef} tabIndex={-1} className="scroll-mt-40 text-2xl font-bold text-primary focus-visible:outline-hidden md:text-3xl">
          {copy.toolHeading}
        </h2>
        <form
          noValidate
          className="mt-6 space-y-6"
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
        >
          <ol className="pf-progress grid grid-cols-3 gap-2 border-b border-border pb-5" aria-label={copy.progressLabel}>
            {[copy.classStep, copy.interestsStep, copy.roadmapStep].map((label, index) => {
              const complete = index === 0 ? cls !== null : index === 1 ? interests.length > 0 : shown;
              return <li key={label} className="flex min-w-0 flex-col gap-2 text-sm font-semibold text-primary sm:flex-row sm:items-center"><span className={`flex size-8 shrink-0 items-center justify-center rounded-full ${complete ? "bg-primary text-primary-foreground" : "bg-secondary text-primary"}`} aria-hidden="true">{complete ? <Check className="size-4" /> : index + 1}</span><span>{label}</span></li>;
            })}
          </ol>
          <fieldset aria-describedby={error === "class" ? "pathfinder-error" : undefined}>
            <legend className="w-full">
              <span className="mt-1.5 block text-lg font-bold text-primary">{copy.classLegend}</span>
              <span className="mt-1 block text-sm font-normal text-muted-foreground">{copy.classHint}</span>
            </legend>
            <div className="mt-4 grid grid-cols-2 gap-2.5 min-[480px]:grid-cols-5">
              {PATHFINDER_CLASSES.map((value) => (
                <label key={value} className={`${choiceBase} pf-class justify-center ${cls === value ? choiceOn : choiceOff}`}>
                  <input type="radio" name="pathfinder-class" value={value} checked={cls === value} onChange={() => pickClass(value)} className="sr-only" />
                  <span>{classLabel(value, lang)}</span>
                  {cls === value ? <Check className="size-4 shrink-0" aria-hidden="true" /> : null}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset aria-describedby={error === "interest" ? "pathfinder-error" : undefined}>
            <legend className="w-full">
              <span className="mt-1.5 block text-lg font-bold text-primary">{copy.interestLegend}</span>
              <span className="mt-1 block text-sm font-normal text-muted-foreground">{copy.interestHint}</span>
            </legend>
            <p className="mt-3 text-sm font-semibold text-accent" aria-live="polite" data-testid="pathfinder-selected-count">{copy.selectedCount(interests.length)}</p>
            <div className="mt-3 grid gap-3 min-[560px]:grid-cols-2 lg:grid-cols-3">
              {PATHFINDER_INTERESTS.map((interest) => {
                const on = interests.includes(interest.id);
                const Icon = interestIcons[interest.id];
                return (
                  <label key={interest.id} className={`${choiceBase} ${on ? choiceOn : choiceOff}`}>
                    <input type="checkbox" name="pathfinder-interest" value={interest.id} checked={on} onChange={() => toggleInterest(interest.id)} className="sr-only" />
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary" aria-hidden="true"><Icon className="size-5" /></span>
                    <span className="min-w-0 flex-1">{interest[lang]}</span>
                    <span className={`flex size-5 shrink-0 items-center justify-center rounded border ${on ? "border-primary bg-primary text-primary-foreground" : "border-primary/40"}`} aria-hidden="true">
                      {on ? <Check className="size-3.5" strokeWidth={3} /> : null}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div>
            <p className="flex items-center gap-2 text-sm font-medium text-primary"><ShieldCheck className="size-4" aria-hidden="true" />{copy.freeFact}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-accent px-6 py-3 text-base font-bold text-accent-foreground transition-colors hover:bg-red-hover focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none"
              >
                {copy.submit}
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
              {cls !== null || interests.length > 0 ? (
                <button type="button" onClick={reset} className={quietButton}>
                  <RotateCcw className="size-4" aria-hidden="true" />
                  {copy.reset}
                </button>
              ) : null}
            </div>
            <p id="pathfinder-error" role="alert" className="mt-3 min-h-6 text-sm font-semibold text-accent">
              {error === "class" ? copy.needClass : error === "interest" ? copy.needInterest : ""}
            </p>
          </div>
        </form>
      </div>

      {roadmap && cls !== null ? (
        <div className="pf-results mt-8 rounded-2xl border border-primary/15 bg-secondary/40 p-4 sm:p-7 print:mt-0 print:border-0 print:bg-transparent print:p-0" data-testid="pathfinder-results">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="eyebrow mb-2 text-accent">{copy.roadmapStep}</p>
              <h2 ref={resultsRef} tabIndex={-1} className="scroll-mt-40 text-2xl font-bold text-primary focus-visible:outline-hidden md:text-3xl">
                {copy.resultsHeading}
              </h2>
              <p className="mt-1.5 text-sm font-medium text-foreground/80" data-testid="pathfinder-summary">
                {copy.summary(classLabel(cls, lang), interestNames.join(", "))}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 print:hidden">
              <button type="button" onClick={() => moveTo(formRef.current)} className={quietButton}>
                <Pencil className="size-4" aria-hidden="true" />
                {copy.edit}
              </button>
              <button type="button" onClick={reset} className={quietButton}>
                <RotateCcw className="size-4" aria-hidden="true" />
                {copy.reset}
              </button>
              <button type="button" onClick={() => window.print()} className={quietButton}>
                <Printer className="size-4" aria-hidden="true" />
                {copy.print}
              </button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3" data-testid="pathfinder-counts">
            <div className="rounded-xl border border-gold/40 bg-ivory p-4"><strong className="block text-3xl text-primary">{roadmap.now.length}</strong><span className="text-sm font-semibold text-primary">{copy.exploreNow}</span></div>
            <div className="rounded-xl border border-primary/15 bg-secondary p-4"><strong className="block text-3xl text-primary">{roadmap.next.length}</strong><span className="text-sm font-semibold text-primary">{copy.comingNext}</span></div>
          </div>
          <section className="pf-now mt-7" aria-labelledby="pathfinder-now" data-testid="pathfinder-now">
            <p className="eyebrow mb-2 text-accent">{copy.exploreNow}</p>
            <h3 id="pathfinder-now" className="text-xl font-bold text-primary">
              {copy.nowHeading(classLabel(cls, lang))}
            </h3>
            {roadmap.now.length > 0 ? (
              <>
                <p className="mt-1 text-sm text-muted-foreground">{copy.nowCount(roadmap.now.length)}</p>
                <CardList
                  rows={roadmap.now}
                  visible={selection.visibleNow}
                  onMore={() => setSelection((current) => ({ ...current, visibleNow: current.visibleNow + PATHFINDER_PAGE_SIZE }))}
                  copy={copy}
                  lang={lang}
                  interests={interests}
                />
              </>
            ) : (
              <p className="mt-3 rounded-lg border border-dashed border-primary/30 bg-card p-4 text-sm leading-relaxed text-foreground/85" data-testid="pathfinder-empty">
                {roadmap.nextClass !== null && roadmap.next.length > 0
                  ? copy.emptyWithNext(classLabel(cls, lang), classLabel(roadmap.nextClass, lang))
                  : copy.emptyNoNext(classLabel(cls, lang))}
              </p>
            )}
          </section>

          {roadmap.nextClass !== null && roadmap.next.length > 0 ? (
            <section className="pf-next mt-8 border-t border-primary/15 pt-6" aria-labelledby="pathfinder-next" data-testid="pathfinder-next">
              <p className="eyebrow mb-2 text-primary">{copy.comingNext}</p>
              <h3 id="pathfinder-next" className="text-xl font-bold text-primary">
                {copy.nextHeading(classLabel(roadmap.nextClass, lang))}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{copy.nextIntro(classLabel(roadmap.nextClass, lang))}</p>
              <CardList
                rows={roadmap.next}
                visible={selection.visibleNext}
                onMore={() => setSelection((current) => ({ ...current, visibleNext: current.visibleNext + PATHFINDER_PAGE_SIZE }))}
                copy={copy}
                lang={lang}
                interests={interests}
              />
            </section>
          ) : null}

          <section className="mt-8 rounded-xl border border-gold/40 bg-ivory p-4 sm:p-5 print:break-inside-avoid" aria-labelledby="pathfinder-universal">
            <h3 id="pathfinder-universal" className="flex items-center gap-2 text-lg font-bold text-primary">
              <BookOpen className="size-5 shrink-0 text-accent" aria-hidden="true" />
              {copy.universalHeading}
            </h3>
            <p className="mt-1.5 text-sm text-foreground/80">{copy.universalBody}</p>
            <ul className="mt-3 space-y-1 text-sm font-semibold text-primary" data-testid="pathfinder-universal">
              {UNIVERSAL_READING.map((item) => (
                <li key={item.chapter}>{copy.guideRef(item.chapter, item.page[lang])}</li>
              ))}
            </ul>
          </section>

          <Disclaimer copy={copy} className="mt-6" />
        </div>
      ) : (
        <Disclaimer copy={copy} className="mt-2 print:hidden" />
      )}
    </section>
  );
}

const quietButton =
  "inline-flex min-h-11 items-center gap-2 rounded-lg border border-primary/25 bg-card px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary/60 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring motion-reduce:transition-none";

function moveTo(target: HTMLElement | null) {
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  target.focus({ preventScroll: true });
}

function CardList({
  rows,
  visible,
  onMore,
  copy,
  lang,
  interests,
}: {
  rows: PathfinderRow[];
  visible: number;
  onMore: () => void;
  copy: PathfinderCopy;
  lang: PathfinderLang;
  interests: readonly InterestId[];
}) {
  const remaining = rows.length - visible;
  return (
    <>
      <ul className="mt-4 grid gap-3 md:grid-cols-2 print:block">
        {rows.map((row, index) => (
          // Rows beyond the current page stay in the document so a printed roadmap is complete.
          <li key={row.id} data-row={row.id} className={index < visible ? "print:mb-3" : "hidden print:mb-3 print:block"}>
            <Card row={row} copy={copy} lang={lang} interests={interests} />
          </li>
        ))}
      </ul>
      {remaining > 0 ? (
        <button type="button" onClick={onMore} className={`${quietButton} mt-4 print:hidden`} data-testid="pathfinder-more">
          {copy.showMore(Math.min(remaining, PATHFINDER_PAGE_SIZE))}
        </button>
      ) : null}
    </>
  );
}

function Card({ row, copy, lang, interests }: { row: PathfinderRow; copy: PathfinderCopy; lang: PathfinderLang; interests: readonly InterestId[] }) {
  const host = sourceHost(row.source);
  const title = row.title[lang];
  const matched = PATHFINDER_INTERESTS.filter((interest) => interests.includes(interest.id) && row.interests.includes(interest.id));
  const review = SOURCE_REVIEW[row.id];
  const timing = row.timing[lang];
  return (
    <article className="pf-result-card flex h-full flex-col rounded-xl border border-border bg-card p-4 sm:p-5 print:break-inside-avoid print:p-3">
      <div className="flex items-start gap-3"><span className="pf-category flex size-10 shrink-0 items-center justify-center rounded-xl bg-ivory text-accent" aria-hidden="true">{(() => { const Icon = interestIcons[matched[0]?.id ?? row.interests[0] ?? "unsure"]; return <Icon className="size-5" />; })()}</span>
      <h4 className="min-w-0 text-base font-bold leading-snug text-primary sm:text-lg">{title}</h4></div>
      <dl className="mt-3 flex-1 space-y-2.5 text-sm">
        <Fact icon={GraduationCap} label={copy.listedFor} value={classRange(row.classes, lang)} />
        <Fact icon={CalendarClock} label={copy.timing} value={timing === "-" ? copy.noTiming : timing} />
        <div className="rounded-lg border border-gold/25 bg-ivory px-3 py-2.5"><Fact icon={BookOpen} label={copy.guide} value={copy.guideRef(row.chapter, row.page[lang])} /></div>
        {matched.length > 0 ? (
          <div className="print:hidden">
            <dt className="text-xs font-semibold text-muted-foreground">{copy.matched}</dt>
            <dd className="mt-1 flex flex-wrap gap-1.5">
              {matched.map((interest) => (
                <span key={interest.id} className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                  {interest[lang]}
                </span>
              ))}
            </dd>
          </div>
        ) : null}
      </dl>
      <div className="mt-4 border-t border-border pt-3">
        <a
          href={row.source}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.sourceAria(title, host)}
          className="inline-flex min-h-11 items-center gap-1.5 break-all rounded text-sm font-bold text-accent underline-offset-4 hover:underline focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
        >
          {copy.sourceLink(host)}
          <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
        </a>
        {review ? <p className="text-xs leading-relaxed text-muted-foreground">{review === "partial" ? copy.sourcePartial : copy.sourceGeneral}</p> : null}
      </div>
    </article>
  );
}

function Fact({ icon: Icon, label, value }: { icon: typeof BookOpen; label: string; value: string }) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2.5">
      <Icon className="mt-0.5 size-4 text-primary/60" aria-hidden="true" />
      <div className="min-w-0">
        <dt className="text-xs font-semibold text-muted-foreground">{label}</dt>
        <dd className="font-medium text-foreground">{value}</dd>
      </div>
    </div>
  );
}

function Disclaimer({ copy, className = "" }: { copy: PathfinderCopy; className?: string }) {
  return (
    <aside className={`rounded-xl border border-gold/50 bg-ivory p-4 sm:p-5 print:break-inside-avoid ${className}`} aria-labelledby="pathfinder-disclaimer">
      <h3 id="pathfinder-disclaimer" className="text-base font-bold text-primary">
        {copy.disclaimerHeading}
      </h3>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-foreground/85">
        {copy.disclaimer.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </aside>
  );
}

function HowItWorks({ copy }: { copy: PathfinderCopy }) {
  return (
    <section aria-labelledby="pathfinder-how" className="print:hidden">
      <h2 id="pathfinder-how" className="text-2xl font-bold text-primary md:text-3xl">
        {copy.howHeading}
      </h2>
      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {copy.how.map((item, index) => (
          <li key={item.title} className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between"><span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary" aria-hidden="true">{(() => { const Icon = [GraduationCap, Compass, Route][index] ?? Route; return <Icon className="size-6" />; })()}</span><span className="text-sm font-bold text-accent" aria-hidden="true">0{index + 1}</span></div>
            <h3 className="mt-3 text-lg font-bold text-primary">{item.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Family({ copy }: { copy: PathfinderCopy }) {
  return (
    <section aria-labelledby="pathfinder-family" className="rounded-2xl border border-primary/10 bg-secondary p-5 sm:p-7 print:hidden">
      <h2 id="pathfinder-family" className="text-2xl font-bold text-primary md:text-3xl">
        <Users className="mb-3 size-7 text-primary" aria-hidden="true" />{copy.familyHeading}
      </h2>
      <div className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2">
        {copy.family.map((item) => (
          <div key={item.title} className="border-l-2 border-gold pl-4">
            <h3 className="text-lg font-bold text-primary">{item.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AllEntries({ copy, lang }: { copy: PathfinderCopy; lang: PathfinderLang }) {
  return (
    <section aria-labelledby="pathfinder-all" className="print:hidden">
      <h2 id="pathfinder-all" className="text-2xl font-bold text-primary md:text-3xl">
        {copy.allHeading}
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/80">{copy.allIntro}</p>
      <details className="mt-4 rounded-xl border border-border bg-card">
        <summary className="cursor-pointer rounded-xl px-4 py-3.5 text-sm font-bold text-primary focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring">
          {copy.allSummary}
        </summary>
        <ul className="divide-y divide-border border-t border-border">
          {PATHFINDER_ROWS.map((row) => (
            <li key={row.id} className="grid gap-x-4 gap-y-0.5 px-4 py-3 text-sm sm:grid-cols-[minmax(0,1fr)_auto]">
              <span className="min-w-0 font-semibold text-primary">{row.title[lang]}</span>
              <span className="text-muted-foreground sm:text-right">
                {classRange(row.classes, lang)}
                {row.timing[lang] === "-" ? "" : ` · ${row.timing[lang]}`}
              </span>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}

function Faq({ copy }: { copy: PathfinderCopy }) {
  return (
    <section aria-labelledby="pathfinder-faq" className="print:hidden">
      <h2 id="pathfinder-faq" className="text-2xl font-bold text-primary md:text-3xl">
        {copy.faqHeading}
      </h2>
      <div className="mt-5 space-y-3">
        {copy.faq.map((item) => (
          <details key={item.q} className="group rounded-xl border border-border bg-card open:border-primary/25 open:bg-secondary/40">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 rounded-xl p-4 text-base font-bold text-primary focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring">
              <span>{item.q}</span><ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
            </summary>
            <p className="px-4 pb-5 text-sm leading-relaxed text-foreground/80">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function InternalLinks({ copy }: { copy: PathfinderCopy }) {
  return (
    <section aria-labelledby="pathfinder-links" className="print:hidden">
      <h2 id="pathfinder-links" className="text-2xl font-bold text-primary md:text-3xl">
        {copy.linksHeading}
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/80">{copy.linksIntro}</p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {copy.links.map((link) => (
          <li key={link.href}>
            <CtaLink
              d={destinations.page(link.label, link.href)}
              className="group flex h-full flex-col rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring motion-reduce:transition-none"
            >
              <span className="flex items-center gap-1.5 text-base font-bold text-primary">
                {link.label}
                <ArrowRight className="size-4 shrink-0 text-accent" aria-hidden="true" />
              </span>
              <span className="mt-1 text-sm leading-relaxed text-muted-foreground">{link.body}</span>
            </CtaLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
