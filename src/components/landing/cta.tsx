import { ArrowRight } from "lucide-react";
import { CtaLink } from "@/components/CtaLink";
import { destinations, type Destination } from "@/content/destinations";
import { buildRankUpHandoff, isOnboardingOpen, type RsCta } from "@/lib/acquisition";
import { emitAcquisitionEvent, type AcquisitionEvent } from "@/lib/acquisition-analytics";
import type { LandingCta, LandingPageConfig } from "@/content/landing/types";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
export const PRIMARY_BTN = `btn-press inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 text-center text-base font-bold leading-tight text-accent-foreground sm:whitespace-nowrap shadow-elevated hover:bg-red-hover ${FOCUS}`;
export const COMPACT_BTN = `btn-press inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-center text-sm font-bold leading-tight text-accent-foreground hover:bg-red-hover ${FOCUS}`;
export const GHOST_DARK_BTN = `btn-press inline-flex min-h-14 items-center justify-center rounded-xl border border-white/35 px-6 py-4 text-center text-base font-bold leading-tight text-primary-foreground sm:whitespace-nowrap hover:bg-white/10 ${FOCUS}`;
export const GHOST_LIGHT_BTN = `btn-press inline-flex min-h-14 items-center justify-center rounded-xl border border-primary/25 px-6 py-4 text-center text-base font-bold leading-tight text-primary sm:whitespace-nowrap hover:bg-primary/5 ${FOCUS}`;

/** Where a landing button leads, following the site-wide handoff rules. */
export function landingDestination(config: LandingPageConfig, cta: LandingCta, position: RsCta): Destination {
  if (cta.action.type === "anchor") return { kind: "live", href: `#${cta.action.id}`, label: cta.label };
  if (cta.action.type === "page") return destinations.page(cta.label, cta.action.url);
  const exam = cta.action.exam ?? config.exam;
  if (!exam) return destinations.page(cta.label, "/diagnostic");
  if (!isOnboardingOpen(exam)) return destinations.diagnostic(cta.label, exam);
  return {
    kind: "external",
    href: buildRankUpHandoff({ exam, entryPath: config.url, cta: position }),
    label: cta.label,
    handoff: { exam, cta: position },
  };
}

/**
 * The page's one main action. A future sign-up button replaces it only when
 * the page enables it and that exam's RankUp site is open for onboarding.
 */
export function mainCta(config: LandingPageConfig, fallback: LandingCta): LandingCta {
  const reg = config.registration;
  return reg?.enabled && config.exam && isOnboardingOpen(config.exam) ? reg.cta : fallback;
}

export type CtaRole = "primary" | "secondary" | "pricing" | "exam";
const ROLE_EVENT: Record<CtaRole, AcquisitionEvent> = {
  primary: "primary_cta_click",
  secondary: "secondary_cta_click",
  pricing: "pricing_cta_click",
  exam: "exam_selection",
};

/** One event per click for the button's role, plus one when it leaves for RankUp. */
export function trackLandingClick(config: LandingPageConfig, role: CtaRole, position: RsCta, cta: LandingCta, d: Destination) {
  const exam = (cta.action.type === "signup" ? cta.action.exam : undefined) ?? config.exam;
  const target = d.kind === "external" ? new URL(d.href) : null;
  const base = { landing_page: config.campaign, cta: position, cta_label: cta.label, ...(exam ? { exam } : {}), ...(target ? { destination_origin: target.origin, destination_path: target.pathname } : {}) };
  emitAcquisitionEvent(ROLE_EVENT[role], base);
  if (d.kind === "external" && d.handoff) {
    emitAcquisitionEvent("outbound_rankup_click", { ...base, destination_origin: new URL(d.href).origin });
  }
}

export function Cta({
  config,
  cta,
  position,
  role,
  className,
  arrow = false,
}: {
  config: LandingPageConfig;
  cta: LandingCta;
  position: RsCta;
  role: CtaRole;
  className: string;
  arrow?: boolean;
}) {
  const d = landingDestination(config, cta, position);
  if (d.kind === "hidden") return null;
  return (
    <span className="contents" onClickCapture={() => trackLandingClick(config, role, position, cta, d)}>
      <CtaLink d={d} className={className}>
        {cta.label}
        {arrow ? <ArrowRight className="size-4 shrink-0" aria-hidden="true" /> : null}
      </CtaLink>
    </span>
  );
}
