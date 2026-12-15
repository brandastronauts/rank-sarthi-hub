import type { ReactNode } from "react";
import type {
  LandingPhoto,
  LandingSampleReport,
  LandingShot,
  LandingTheme,
} from "@/content/landing/types";

export const SAMPLE_REPORT_LABEL = "Illustrative Sample Report — Not an Actual Student Result";

const SEGMENTS = ["bg-exam", "bg-exam/70", "bg-exam/45", "bg-exam/25"];

/**
 * A sample performance report drawn in code. Numbers are illustrative only,
 * and the label saying so is part of the component so it cannot be dropped.
 */
export function SampleReport({
  sample,
  compact = false,
}: {
  sample: LandingSampleReport;
  compact?: boolean;
}) {
  const ring = 2 * Math.PI * 34;
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-card text-ink shadow-elevated">
      <figcaption className="border-b border-gold/40 bg-gold/20 px-4 py-2 text-center text-xs font-bold leading-snug text-primary">
        {SAMPLE_REPORT_LABEL}
      </figcaption>
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Sample score
            </p>
            <p className="mt-1 font-display text-4xl font-bold text-primary sm:text-5xl">
              {sample.score}
              <span className="text-lg font-semibold text-muted-foreground sm:text-xl">
                {" "}
                / {sample.maxScore}
              </span>
            </p>
          </div>
          <div
            className="relative size-24 shrink-0"
            role="img"
            aria-label={`Sample accuracy ${sample.accuracy} percent`}
          >
            <svg viewBox="0 0 80 80" className="size-full -rotate-90" aria-hidden="true">
              <circle cx="40" cy="40" r="34" fill="none" strokeWidth="8" className="stroke-muted" />
              <circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(sample.accuracy / 100) * ring} ${ring}`}
                className="stroke-exam"
              />
            </svg>
            <span className="absolute inset-0 flex flex-col items-center justify-center leading-none">
              <span className="text-base font-bold text-primary sm:text-lg">
                {sample.accuracy}%
              </span>
              <span className="mt-0.5 text-[10px] font-semibold uppercase text-muted-foreground">
                Accuracy
              </span>
            </span>
          </div>
        </div>

        <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Subject-wise marks
        </p>
        <ul className="mt-2 space-y-2.5">
          {sample.subjects.map((s) => (
            <li key={s.name}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-semibold text-primary">{s.name}</span>
                <span className="text-muted-foreground">
                  {s.marks} / {s.max}
                </span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-exam"
                  style={{ width: `${(s.marks / s.max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>

        {compact ? null : (
          <>
            <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Time spent by subject
            </p>
            <div className="mt-2 flex h-3 overflow-hidden rounded-full" aria-hidden="true">
              {sample.timeShare.map((t, i) => (
                <div
                  key={t.name}
                  className={SEGMENTS[i % SEGMENTS.length]}
                  style={{ width: `${t.percent}%` }}
                />
              ))}
            </div>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              {sample.timeShare.map((t, i) => (
                <li key={t.name} className="flex items-center gap-1.5">
                  <span
                    className={`size-2 rounded-full ${SEGMENTS[i % SEGMENTS.length]}`}
                    aria-hidden="true"
                  />
                  {t.name} {t.percent}%
                </li>
              ))}
            </ul>
          </>
        )}

        <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Areas needing more practice
        </p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {sample.focusAreas.map((area) => (
            <li
              key={area}
              className="rounded-full border border-accent/30 bg-accent/5 px-3 py-1 text-xs font-semibold text-primary"
            >
              {area}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

/** The sample report in a few lines, for use over a photo. Keeps the same label. */
export function SampleReportChip({ sample }: { sample: LandingSampleReport }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-card text-ink shadow-elevated">
      <figcaption className="border-b border-gold/40 bg-gold/20 px-4 py-2 text-center text-xs font-bold leading-snug text-primary">
        {SAMPLE_REPORT_LABEL}
      </figcaption>
      <div className="grid gap-4 p-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-6 sm:p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Sample score
          </p>
          <p className="mt-1 font-display text-4xl font-bold leading-none text-primary">
            {sample.score}
            <span className="text-base font-semibold text-muted-foreground">
              {" "}
              / {sample.maxScore}
            </span>
          </p>
          <p className="mt-2 text-sm font-semibold text-exam">{sample.accuracy}% accuracy</p>
        </div>
        <ul className="space-y-2">
          {sample.subjects.map((s) => (
            <li key={s.name}>
              <div className="flex items-baseline justify-between gap-3 text-xs">
                <span className="font-semibold text-primary">{s.name}</span>
                <span className="text-muted-foreground">
                  {s.marks} / {s.max}
                </span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-exam"
                  style={{ width: `${(s.marks / s.max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

export const PHOTO_LABEL = "Representative image";

/** A motivational photo. The "Representative image" label is part of it so it cannot be dropped. */
export function AspirationPhoto({
  photo,
  eager = false,
  imgClassName,
  children,
}: {
  photo: LandingPhoto;
  eager?: boolean;
  imgClassName: string;
  children?: ReactNode;
}) {
  return (
    <figure className="relative overflow-hidden rounded-3xl border border-white/15 bg-navy shadow-elevated">
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        {...(eager ? { fetchPriority: "high" as const } : {})}
        className={`w-full object-cover ${imgClassName}`}
      />
      <span className="absolute right-3 top-3 rounded-full bg-navy/75 px-2.5 py-1 text-[11px] font-semibold text-white">
        {PHOTO_LABEL}
      </span>
      {children}
    </figure>
  );
}

/** A real product screen, cropped and framed. Its caption always says where it is from. */
export function ProductShot({ shot, eager = false }: { shot: LandingShot; eager?: boolean }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-white/15 bg-card shadow-elevated">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-muted px-4 py-2.5">
        <span className="text-sm font-bold text-primary">{shot.title}</span>
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-border" />
          <span className="size-2 rounded-full bg-border" />
          <span className="size-2 rounded-full bg-border" />
        </span>
      </div>
      <img
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        {...(eager ? { fetchPriority: "high" as const } : {})}
        className="h-auto w-full"
      />
      <figcaption className="border-t border-border px-4 py-2 text-xs text-muted-foreground">
        {shot.caption}
      </figcaption>
    </figure>
  );
}

/** Decorative line art behind the hero, one per exam. Purely visual. */
export function ExamMotif({ theme }: { theme: LandingTheme }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 600"
      className="pointer-events-none absolute -right-24 -top-10 size-[38rem] text-exam-soft opacity-[0.16] lg:right-0"
    >
      {theme === "jee" ? (
        <g {...common}>
          <path d="M40 520H560M80 560V60" />
          <path d="M80 480C180 480 220 120 320 120S460 480 560 480" />
          <path
            d="M80 300C140 220 200 220 260 300S380 380 440 300 520 220 560 260"
            strokeDasharray="6 8"
          />
          <circle cx="320" cy="120" r="6" />
          <path d="M320 120V520" strokeDasharray="3 7" />
        </g>
      ) : null}
      {theme === "neet" ? (
        <g {...common}>
          <path d="M120 60C260 140 260 220 120 300S-20 460 120 540" transform="translate(180 0)" />
          <path d="M120 60C-20 140 -20 220 120 300S260 460 120 540" transform="translate(180 0)" />
          {[100, 140, 180, 420, 460, 500].map((y) => (
            <path key={y} d={`M232 ${y}H368`} />
          ))}
          <path d="M470 150l52 30v60l-52 30-52-30v-60z" />
          <path d="M470 270v50M522 240l44 26" />
          <circle cx="110" cy="420" r="46" />
          <circle cx="110" cy="420" r="16" />
        </g>
      ) : null}
      {theme === "nda" ? (
        <g {...common}>
          <circle cx="330" cy="250" r="170" />
          <circle cx="330" cy="250" r="120" strokeDasharray="4 8" />
          <path d="M330 60V440M140 250H520" />
          <path d="M330 110l34 140-34 140-34-140z" />
          <path d="M210 500l120-60 120 60M210 540l120-60 120 60" strokeWidth="3" />
        </g>
      ) : null}
      {theme === "general" ? (
        <g {...common}>
          <circle cx="330" cy="260" r="180" />
          <circle cx="330" cy="260" r="120" />
          <circle cx="330" cy="260" r="60" />
          <path d="M330 40V480M110 260H550" strokeDasharray="4 8" />
        </g>
      ) : null}
    </svg>
  );
}
