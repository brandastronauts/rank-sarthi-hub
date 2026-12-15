import type { DiagnosticExam } from "@/lib/acquisition";
import type { OfferPackage } from "@/content/types";
import type { LandingPath } from "./paths";

/** Sections after the hero. A page lists the ones it shows, in order. */
export type LandingSectionId =
  | "benefits"
  | "preparation"
  | "tests"
  | "steps"
  | "insights"
  | "faculty"
  | "pricing"
  | "trust"
  | "faq"
  | "final";

export type LandingIcon =
  | "target"
  | "chart"
  | "book"
  | "clock"
  | "layers"
  | "file"
  | "users"
  | "calculator"
  | "compass"
  | "check";

/**
 * A button. "signup" resolves to the exam's RankUp sign-up handoff while that
 * product is open for onboarding, and to the exam's free resources otherwise.
 */
export interface LandingCta {
  label: string;
  action: { type: "signup" } | { type: "page"; url: string } | { type: "anchor"; id: string };
}

export interface LandingShot {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

/** A real assessment supplied by a RankUp feed. Never hand-written. */
export interface LandingFeaturedTest {
  name: string;
  exam: string;
  subject?: string;
  duration?: string;
  questions?: string;
  access: "free" | "paid";
  price?: string;
}

/** Published coverage only; sponsored items are labelled as such. */
export interface LandingMediaItem {
  publication: string;
  title: string;
  url: string;
  sponsored: boolean;
}

export interface LandingTestimonial {
  quote: string;
  name: string;
  /** Written consent and identity verified. */
  verified: true;
}

export interface LandingPageConfig {
  url: LandingPath;
  /** Campaign key used in analytics events. */
  campaign: string;
  exam: DiagnosticExam | null;
  seo: { title: string; description: string };
  hero: {
    eyebrow: string;
    heading: string;
    support: string;
    primary: LandingCta;
    secondary: LandingCta;
    chips: string[];
    shot?: LandingShot;
  };
  /** Enabled sections, in display order. Empty sections hide themselves. */
  sections: LandingSectionId[];
  benefits: { heading: string; items: { icon: LandingIcon; title: string; text: string }[] };
  preparation: { heading: string; intro: string; cards: { title: string; text: string; url: string }[] };
  tests: LandingFeaturedTest[];
  steps: { heading: string; items: { title: string; text: string }[] };
  insights?: { heading: string; intro: string; points: { title: string; text: string }[]; shots: LandingShot[] };
  /** Faculty whose confirmed exam scope mentions this word; omitted hides the section. */
  facultyScope?: string;
  pricing?: {
    heading: string;
    intro: string;
    packages: OfferPackage[];
    note: string;
    primary: LandingCta;
    secondary: LandingCta;
  };
  trust: {
    heading: string;
    points: { title: string; text: string }[];
    media: LandingMediaItem[];
    testimonials: LandingTestimonial[];
  };
  faqs: { q: string; a: string }[];
  final: { heading: string; text: string; primary: LandingCta; secondary: LandingCta };
  sticky: LandingCta;
}
