import type { DiagnosticExam } from "@/lib/acquisition";
import type { OfferPackage } from "@/content/types";
import type { LandingPath } from "./paths";

/** Sections after the hero. A page lists the ones it shows, in order. */
export type LandingSectionId =
  | "trustStrip"
  | "diagnostic"
  | "benefits"
  | "report"
  | "aspiration"
  | "faculty"
  | "steps"
  | "preparation"
  | "tests"
  | "pricing"
  | "trust"
  | "faq"
  | "final";

/** Visual personality. Colours and the hero motif follow it. */
export type LandingTheme = "jee" | "neet" | "nda" | "general";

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
  | "check"
  | "shield"
  | "building"
  | "phone"
  | "tag";

/**
 * A button. "signup" resolves to the exam's RankUp sign-up handoff while that
 * product is open for onboarding, and to the exam's free resources otherwise.
 * The exam defaults to the page's exam; the exam chooser names it per card.
 */
export interface LandingCta {
  label: string;
  action: { type: "signup"; exam?: DiagnosticExam } | { type: "page"; url: string } | { type: "anchor"; id: string };
}

/**
 * A motivational photograph of a doctor, engineer or cadet. These are
 * representative images, never Rank Sarthi students or results, and the
 * page always labels them as such.
 */
export interface LandingPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface LandingShot {
  src: string;
  alt: string;
  /** Short heading shown above the crop. */
  title: string;
  caption: string;
  width: number;
  height: number;
}

/**
 * Illustrative numbers for the sample report. They demonstrate the layout of
 * a report only and are always shown with the "not an actual result" label.
 */
export interface LandingSampleReport {
  score: number;
  maxScore: number;
  accuracy: number;
  subjects: { name: string; marks: number; max: number }[];
  /** Share of total time per subject, in percent. */
  timeShare: { name: string; percent: number }[];
  focusAreas: string[];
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

export interface LandingExamCard {
  theme: Exclude<LandingTheme, "general">;
  exam: DiagnosticExam;
  name: string;
  points: string[];
  cta: LandingCta;
  resource: { label: string; url: string };
  photo: LandingPhoto;
}

export interface LandingQa {
  q: string;
  a: string;
  link?: { label: string; url: string };
}

export interface LandingPageConfig {
  url: LandingPath;
  /** Campaign key used in analytics events. */
  campaign: string;
  exam: DiagnosticExam | null;
  theme: LandingTheme;
  /** Short exam name shown beside the logo. */
  examLabel: string;
  /** Short label for the header button; it performs the same action as the sticky button. */
  headerCta: string;
  seo: { title: string; description: string };
  hero: {
    label: string;
    /** What is free, in a few words. */
    freeTag: string;
    heading: string;
    support: string;
    primary: LandingCta;
    secondary: LandingCta;
    /** One line saying what happens after the main button. */
    clickNote: string;
    /** Two to four verified trust points. */
    trust: string[];
    /** Photo behind the hero card, with one short line of encouragement. */
    photo?: LandingPhoto & { caption: string };
    visual:
      | { type: "shot"; shot: LandingShot }
      | { type: "report" }
      | { type: "resources"; heading: string; note: string; items: { icon: LandingIcon; title: string; text: string; url: string }[] }
      | { type: "exams" };
  };
  /** Exam chooser cards, shown inside the hero. */
  examCards?: LandingExamCard[];
  /** Enabled sections, in display order. Empty sections hide themselves. */
  sections: LandingSectionId[];
  trustStrip: { icon: LandingIcon; title: string; text: string }[];
  /** The free diagnostic, explained. Only for exams whose RankUp site offers one. */
  diagnostic?: {
    heading: string;
    intro: string;
    subjects: string[];
    rows: { q: string; a: string }[];
    /** Details such as question count or duration. Shown only once verified. */
    facts: { label: string; value: string; verified: boolean }[];
  };
  benefits: { heading: string; items: { icon: LandingIcon; title: string; text: string }[] };
  preparation: { heading: string; intro: string; cards: { title: string; text: string; url: string }[] };
  tests: LandingFeaturedTest[];
  steps: { heading: string; items: { title: string; text: string }[] };
  report?: {
    heading: string;
    intro: string;
    points: { title: string; text: string }[];
    sample: LandingSampleReport;
    /** Real product screens only, from this exam's own RankUp site. */
    shots: LandingShot[];
  };
  /** Why the student is preparing: photos of the goal, with no promise of an outcome. */
  aspiration?: {
    eyebrow: string;
    heading: string;
    text: string;
    /** Extra line under the photos, such as a no-affiliation statement. */
    note?: string;
    photos: (LandingPhoto & { label?: string })[];
  };
  /** Faculty whose confirmed exam scope mentions this word; omitted hides the section. */
  facultyScope?: string;
  pricing?: {
    heading: string;
    intro: string;
    packages: OfferPackage[];
    note: string;
    /** Tax wording. Shown only once management confirms it. */
    taxNote?: { text: string; confirmed: boolean };
    cardCta: LandingCta;
    secondary: LandingCta;
  };
  trust: {
    heading: string;
    students: LandingQa[];
    parents: LandingQa[];
    media: LandingMediaItem[];
    testimonials: LandingTestimonial[];
  };
  faqs: { q: string; a: string }[];
  final: { heading: string; text: string; primary: LandingCta; secondary: LandingCta };
  sticky: LandingCta;
  /**
   * Future sign-up button for an exam whose RankUp site is not yet open.
   * It replaces the main button only when enabled here AND onboarding is open.
   */
  registration?: { enabled: boolean; cta: LandingCta };
}
