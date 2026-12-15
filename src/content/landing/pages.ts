import insightsCrop from "@/assets/landing/jee-insights.webp";
import weakTopicsCrop from "@/assets/landing/jee-weak-topics.webp";
import bySubjectCrop from "@/assets/landing/jee-by-subject.webp";
import jeeEngineer from "@/assets/landing/jee-engineer.webp";
import jeeEngineerCard from "@/assets/landing/jee-engineer-card.webp";
import jeeLab from "@/assets/landing/jee-lab.webp";
import neetDoctor from "@/assets/landing/neet-doctor.webp";
import neetDoctorCard from "@/assets/landing/neet-doctor-card.webp";
import neetRounds from "@/assets/landing/neet-rounds.webp";
import ndaCadet from "@/assets/landing/nda-cadet.webp";
import ndaCadetCard from "@/assets/landing/nda-cadet-card.webp";
import ndaMorningRun from "@/assets/landing/nda-morning-run.webp";
import { jeeTestSeriesPackages, jeeTestSeriesTerms } from "@/content/offers/jee-test-series";
import { neetAnalysisAreas, neetTestSeriesPackages } from "@/content/offers/neet-test-series";
import { company } from "@/content/company";
import type { LandingPath } from "./paths";
import type { LandingCta, LandingPageConfig, LandingPhoto, LandingQa, LandingShot } from "./types";

/**
 * Campaign landing pages. One shared component renders every page from the
 * record below; a new campaign page is a new record plus a route file.
 *
 * Rules: nothing here may be invented. Featured tests, media coverage and
 * testimonials stay empty (and their sections hidden) until real data exists.
 * Prices come only from the approved offer records.
 */

/** Exam year shown in headings. Change it here only. */
export const EXAM_YEAR = { jee: "2027", neet: "2027", nda: "2027" } as const;

/** Real JeeRankUp screens, cropped to the part worth reading. JEE page only. */
const jeeShots = {
  insights: {
    src: insightsCrop,
    alt: "JeeRankUp insights after a test, listing topics that need improvement and recommendations",
    title: "Insights after a test",
    caption: "Real screen from the JeeRankUp student portal",
    width: 800,
    height: 410,
  },
  bySubject: {
    src: bySubjectCrop,
    alt: "JeeRankUp result tabs and the subject-wise breakdown for Mathematics, Physics and Chemistry",
    title: "Subject-wise marks",
    caption: "Real screen from the JeeRankUp student portal",
    width: 720,
    height: 293,
  },
  weakTopics: {
    src: weakTopicsCrop,
    alt: "JeeRankUp dashboard list of weak topics by subject",
    title: "Weak topics on your dashboard",
    caption: "Real screen from the JeeRankUp student portal",
    width: 720,
    height: 268,
  },
} satisfies Record<string, LandingShot>;

/**
 * Representative photographs of the goal each exam leads to. They were created
 * for these pages and show no real student, result, institution or insignia.
 */
const photos = {
  engineer: { src: jeeEngineer, alt: "A young engineer standing beside a robotic arm in an engineering lab", width: 880, height: 1100 },
  engineerCard: { src: jeeEngineerCard, alt: "A young engineer in an engineering lab", width: 640, height: 400 },
  lab: { src: jeeLab, alt: "Three engineering students assembling a drone prototype at a lab workbench", width: 1320, height: 880 },
  doctor: { src: neetDoctor, alt: "A young doctor in a white coat with a stethoscope in a hospital corridor", width: 880, height: 1100 },
  doctorCard: { src: neetDoctorCard, alt: "A young doctor in a white coat", width: 640, height: 400 },
  rounds: { src: neetRounds, alt: "Three young doctors in white coats walking through a hospital corridor", width: 1320, height: 880 },
  cadet: { src: ndaCadet, alt: "A young man in plain olive training clothes standing on a training ground at sunrise", width: 880, height: 1100 },
  cadetCard: { src: ndaCadetCard, alt: "A young man in plain olive training clothes at sunrise", width: 640, height: 400 },
  morningRun: { src: ndaMorningRun, alt: "Young men and women on a morning training run at sunrise", width: 1320, height: 880 },
} satisfies Record<string, LandingPhoto>;

const signup = (label: string): LandingCta => ({ label, action: { type: "signup" } });
const page = (label: string, url: string): LandingCta => ({ label, action: { type: "page", url } });
const anchor = (label: string, id: string): LandingCta => ({ label, action: { type: "anchor", id } });

const support = `You can call ${company.phoneDisplay} or write to ${company.email}, or use the Contact page.`;

const companyStrip = {
  icon: "building",
  title: "A registered company",
  text: `${company.legalName}, ${company.locality}.`,
} as const;
const contactStrip = {
  icon: "phone",
  title: "A team you can reach",
  text: `${company.phoneDisplay} · ${company.email}`,
} as const;
const policyStrip = {
  icon: "shield",
  title: "Published policies",
  text: "Privacy, Terms and Refund policies, in full.",
} as const;

const parentBase: LandingQa[] = [
  {
    q: "Who is behind the academic content?",
    a: "Named subject faculty. Each profile lists only the qualifications we have verified.",
    link: { label: "Meet the faculty", url: "/about" },
  },
  {
    q: "How can we contact the organisation?",
    a: `Call ${company.phoneDisplay} or write to ${company.email}.`,
    link: { label: "Contact page", url: "/contact" },
  },
  {
    q: "What are the applicable policies?",
    a: "Our Privacy Policy, Terms and Refund Policy are published in full and linked at the foot of this page.",
    link: { label: "Refund Policy", url: "/refund-policy" },
  },
];

function examTrust(site: string, provides: string): LandingPageConfig["trust"] {
  return {
    heading: "Straight answers for students and parents",
    students: [
      { q: "How can this help me understand my preparation?", a: `The free diagnostic on ${site} shows where you are losing marks, so you know what to work on next.` },
      { q: "Can I start without paying?", a: "Yes. Signing up and taking the diagnostic is free. You pay only if you choose a test series." },
      { q: "What resources are available?", a: "The syllabus pages, previous-year papers and calculators on Rank Sarthi are free to use." },
      { q: "What should I do next?", a: "Take the diagnostic, read your result, then decide whether a test series fits your plan." },
    ],
    parents: [
      parentBase[0]!,
      { q: "What does the platform actually provide?", a: provides },
      { q: "What are the available prices?", a: `Every package and its price is listed on this page. The price you pay is the one shown at checkout on ${site}.` },
      parentBase[1]!,
      parentBase[2]!,
    ],
    media: [],
    testimonials: [],
  };
}

const nda: LandingPageConfig = {
  url: "/nda-mock-test",
  campaign: "nda-mock-test",
  exam: "nda",
  theme: "nda",
  examLabel: "NDA",
  headerCta: "Free NDA Resources",
  seo: {
    title: `NDA ${EXAM_YEAR.nda} Preparation: Free Papers, Syllabus & Practice | Rank Sarthi`,
    description:
      "Prepare for the NDA written exam with Rank Sarthi's free previous-year papers, Mathematics and GAT syllabus, score calculator and preparation roadmap.",
  },
  hero: {
    label: "NDA · Mathematics & General Ability Test",
    freeTag: "Free resources",
    heading: `Prepare for NDA ${EXAM_YEAR.nda} with a Clearer Study Strategy`,
    support: "Explore previous-year papers, the examination syllabus, preparation resources and score calculation tools.",
    primary: anchor("Explore Free NDA Resources", "preparation"),
    secondary: page("Practise NDA Previous-Year Papers", "/nda/previous-year-papers"),
    clickNote: "Everything opens here on Rank Sarthi. No account is needed.",
    trust: ["Free to read and use", "No account needed", "Paper sources stated"],
    photo: { ...photos.cadet, caption: "The uniform is earned one paper at a time." },
    visual: {
      type: "resources",
      heading: "Your NDA written-exam kit",
      note: "Free on Rank Sarthi",
      items: [
        { icon: "file", title: "Previous-year papers", text: "Question papers and answer keys", url: "/nda/previous-year-papers" },
        { icon: "book", title: "Syllabus", text: "Mathematics and GAT, topic by topic", url: "/nda/syllabus" },
        { icon: "calculator", title: "Score calculator", text: "Negative marking applied for you", url: "/nda/score-calculator" },
        { icon: "compass", title: "Preparation roadmap", text: "Plan your written-exam preparation", url: "/nda/preparation-roadmap" },
      ],
    },
  },
  sections: ["trustStrip", "aspiration", "preparation", "steps", "benefits", "tests", "trust", "faq", "final"],
  aspiration: {
    eyebrow: "Why you are preparing",
    heading: "You are not studying for a paper. You are preparing to serve.",
    text: "The written exam is the first gate. Previous-year papers, the syllabus and a score calculator help you see where you stand in Mathematics and the General Ability Test before exam day.",
    note: "Rank Sarthi is an independent preparation website. It is not affiliated with or endorsed by UPSC or the armed forces.",
    photos: [photos.morningRun],
  },
  trustStrip: [
    { icon: "file", title: "Sources stated", text: "Each paper shows where it comes from." },
    policyStrip,
    companyStrip,
    contactStrip,
  ],
  benefits: {
    heading: "What you can do here, free",
    items: [
      { icon: "file", title: "Practise real papers", text: "NDA question papers and answer keys gathered in one place." },
      { icon: "calculator", title: "Mark your attempt", text: "Work out your marks from a practice paper, with negative marking applied." },
      { icon: "layers", title: "Look beyond the written exam", text: "Guides to the selection process, SSB interview and physical standards." },
    ],
  },
  preparation: {
    heading: "Free NDA resources, subject by subject",
    intro: "Each card opens the matching Rank Sarthi resource.",
    cards: [
      { title: "Previous-year papers", text: "Past NDA papers for full-length practice.", url: "/nda/previous-year-papers" },
      { title: "Mathematics syllabus", text: "Algebra, trigonometry, calculus, vectors, statistics and more.", url: "/nda/syllabus/mathematics" },
      { title: "General Ability Test syllabus", text: "The full GAT paper: English and General Knowledge.", url: "/nda/syllabus/gat" },
      { title: "English syllabus", text: "Grammar, vocabulary and comprehension for GAT Part A.", url: "/nda/syllabus/english" },
      { title: "General Knowledge", text: "Science, history, geography, polity and current affairs.", url: "/nda/syllabus/general-knowledge" },
      { title: "Score calculator", text: "Check your marks after a practice paper.", url: "/nda/score-calculator" },
    ],
  },
  tests: [],
  steps: {
    heading: "A simple way to use these resources",
    items: [
      { title: "Read the syllabus", text: "See exactly what Mathematics and GAT cover." },
      { title: "Attempt a previous-year paper", text: "Practise a full paper in exam conditions." },
      { title: "Calculate your score", text: "Use the score calculator to mark your attempt." },
      { title: "Revise weak topics", text: "Go back to the subject pages for the topics you missed." },
    ],
  },
  trust: {
    heading: "Straight answers for students and parents",
    students: [
      { q: "How can this help me understand my preparation?", a: "Attempt a previous-year paper, mark it with the score calculator and see which topics cost you marks." },
      { q: "Can I start without paying?", a: "Yes. All NDA resources on Rank Sarthi are free, and no account is needed." },
      { q: "What resources are available?", a: "Previous-year papers, the Mathematics and GAT syllabus, a score calculator and preparation guides." },
      { q: "What should I do next?", a: "Read the syllabus, attempt one paper, then revise the topics you missed." },
    ],
    parents: [
      parentBase[0]!,
      { q: "What does the platform actually provide?", a: "For NDA, free study resources only. There is no NDA sign-up, test series or paid package at present." },
      { q: "What are the available prices?", a: "Nothing is charged for the NDA resources on Rank Sarthi." },
      parentBase[1]!,
      parentBase[2]!,
    ],
    media: [],
    testimonials: [],
  },
  faqs: [
    { q: "Is there an NDA mock test series on Rank Sarthi?", a: "Not at present. Rank Sarthi currently offers free NDA resources: previous-year papers, the syllabus, a score calculator and preparation guides. Sign-up for NDARankUp is not currently offered." },
    { q: "Do I need to register to use the NDA resources?", a: "No. The NDA papers, syllabus pages, calculator and guides on Rank Sarthi are open to read without an account." },
    { q: "Are the NDA resources free?", a: "Yes. All NDA resources on Rank Sarthi are free." },
    { q: "Is Rank Sarthi connected to UPSC or the armed forces?", a: "No. Rank Sarthi is an independent preparation website. It is not affiliated with or endorsed by UPSC or any government body, and it does not guarantee selection." },
    { q: "Which subjects does the NDA written exam cover?", a: "The written exam has two papers: Mathematics, and the General Ability Test, which covers English and General Knowledge. The syllabus pages list the topics in each." },
    { q: "Where can I find previous-year NDA papers?", a: "On the NDA previous-year papers page, which lists the papers and answer keys we host or link to, with their source stated." },
    { q: "How do I check my score on a practice paper?", a: "Use the NDA score calculator. Enter your correct and incorrect answers and it applies the marking scheme for you." },
    { q: "When is the next NDA exam?", a: "Exam dates are set by UPSC. Our NDA exam dates page shows the dates we have verified against UPSC notices; please confirm against the official notification before you apply." },
    { q: "Can I use Rank Sarthi on my phone?", a: "Yes. Rank Sarthi is a website, so it opens in the browser on a phone, tablet or computer with nothing to install." },
    { q: "How do I get help?", a: support },
  ],
  final: {
    heading: "Take the Next Step in Your NDA Preparation",
    text: "Start with a previous-year paper, then use the syllabus to plan what to revise.",
    primary: page("Explore Free NDA Resources", "/nda"),
    secondary: page("See the Preparation Roadmap", "/nda/preparation-roadmap"),
  },
  sticky: anchor("Explore Free NDA Resources", "preparation"),
  // Ready for the day NDARankUp opens: set enabled to true once onboarding is open.
  registration: { enabled: false, cta: signup("Register on NDARankUp") },
};

const jee: LandingPageConfig = {
  url: "/jee-main-mock-test",
  campaign: "jee-main-mock-test",
  exam: "jee",
  theme: "jee",
  examLabel: "JEE Main & Advanced",
  headerCta: "Free JEE Diagnostic",
  seo: {
    title: "JEE Main Free Diagnostic & Test Series | Rank Sarthi",
    description:
      "Take the free diagnostic on JeeRankUp to see where you stand in Physics, Chemistry and Mathematics, then explore JEE Main test series packages with a performance report after every test.",
  },
  hero: {
    label: "JEE Main & Advanced",
    freeTag: "Free diagnostic",
    heading: `Know Where You Stand Before JEE Main ${EXAM_YEAR.jee}`,
    support:
      "Understand your preparation across Physics, Chemistry and Mathematics through a free diagnostic assessment and explore relevant test-series options.",
    primary: signup("Take My Free JEE Diagnostic"),
    secondary: anchor("Explore JEE Test Series", "pricing"),
    clickNote: "Free to start. The button opens JeeRankUp, the JEE site run by Rank Sarthi, where you create your account.",
    trust: ["Named subject faculty", "Prices shown upfront", "Published refund policy"],
    photo: { ...photos.engineer, caption: "The engineer you want to be starts with an honest baseline." },
    visual: { type: "shot", shot: jeeShots.insights },
  },
  aspiration: {
    eyebrow: "Why you are preparing",
    heading: "You are not studying for a mock test. You are studying to build things.",
    text: "No test can promise a seat, and we will not either. What a diagnostic can do is show where your marks are going today, so the hours you put in move you closer to the campus and the work you want.",
    photos: [photos.lab],
  },
  sections: ["trustStrip", "diagnostic", "report", "aspiration", "faculty", "steps", "preparation", "tests", "pricing", "trust", "faq", "final"],
  trustStrip: [
    { icon: "users", title: "Named subject faculty", text: "Physics, Chemistry and Mathematics, with stated qualifications." },
    { icon: "tag", title: "Prices shown upfront", text: "Every package and its price is on this page." },
    policyStrip,
    companyStrip,
  ],
  diagnostic: {
    heading: "Your free JEE diagnostic, explained",
    intro: "One starting assessment, so your next weeks of practice go where they matter.",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    rows: [
      { q: "What is it?", a: "A starting assessment on JeeRankUp that shows where you are losing marks." },
      { q: "Who is it for?", a: "JEE Main and JEE Advanced aspirants who want to know where they stand before choosing what to practise." },
      { q: "How do I access it?", a: "Select the button, create your account on JeeRankUp and start the diagnostic." },
      { q: "What do I see afterwards?", a: "Where your marks were lost, so you can see which subjects and topics need attention." },
      { q: "How does it help me plan?", a: "Use it to decide what to practise next, and whether a test series fits your plan." },
    ],
    // Not confirmed by the RankUp team yet, so not shown.
    facts: [
      { label: "Questions", value: "", verified: false },
      { label: "Duration", value: "", verified: false },
    ],
  },
  benefits: { heading: "", items: [] },
  preparation: {
    heading: "Free JEE resources on Rank Sarthi",
    intro: "Useful whether or not you take a test series.",
    cards: [
      { title: "Physics", text: "Chapters mapped to the official JEE Main syllabus units.", url: "/jee/physics" },
      { title: "Chemistry", text: "Physical, organic and inorganic chemistry chapters.", url: "/jee/chemistry" },
      { title: "Mathematics", text: "Chapter-wise coverage of the JEE Mathematics syllabus.", url: "/jee/mathematics" },
      { title: "Chapter-wise syllabus", text: "The full JEE syllabus with every chapter listed.", url: "/jee/syllabus" },
      { title: "Previous-year papers", text: "Past JEE papers for exam-style practice.", url: "/jee/previous-year-papers" },
    ],
  },
  tests: [],
  steps: {
    heading: "From this page to your result",
    items: [
      { title: "Select the button", text: "It opens JeeRankUp, the JEE site run by Rank Sarthi." },
      { title: "Create your account", text: "Sign up on JeeRankUp." },
      { title: "Take the free diagnostic", text: "Attempt it across Physics, Chemistry and Mathematics." },
      { title: "Decide what comes next", text: "Read your result, then practise or choose a test series." },
    ],
  },
  report: {
    heading: "See where your marks are going",
    intro: "After every test on JeeRankUp you get a performance report. The sample shows the kind of view; the screens below it are real.",
    points: [
      { title: "Score and subject-wise marks", text: "Your score, split across Physics, Chemistry and Mathematics." },
      { title: "Review and solutions", text: "Go back through each question with its solution." },
      { title: "Insight and strategy reports", text: "Strengths and areas to improve after each test." },
      { title: "Downloadable report", text: "Keep it, or share it with a parent." },
    ],
    sample: {
      score: 168,
      maxScore: 300,
      accuracy: 71,
      subjects: [
        { name: "Physics", marks: 52, max: 100 },
        { name: "Chemistry", marks: 64, max: 100 },
        { name: "Mathematics", marks: 52, max: 100 },
      ],
      timeShare: [
        { name: "Physics", percent: 34 },
        { name: "Chemistry", percent: 27 },
        { name: "Mathematics", percent: 39 },
      ],
      focusAreas: ["Rotational Motion", "Chemical Bonding", "Definite Integrals"],
    },
    shots: [jeeShots.bySubject, jeeShots.weakTopics],
  },
  facultyScope: "JEE",
  pricing: {
    heading: "JEE test series packages",
    intro: "Current inaugural-offer packages. You enrol and pay on JeeRankUp after creating your account.",
    packages: jeeTestSeriesPackages,
    note: jeeTestSeriesTerms,
    taxNote: { text: "", confirmed: false },
    cardCta: signup("Start on JeeRankUp"),
    secondary: page("See Full Package Details", "/jee/mock-tests"),
  },
  trust: examTrust(
    "JeeRankUp",
    "Online part tests, full tests and previous-year papers in computer-based mode, with a performance report after each test.",
  ),
  faqs: [
    { q: "How do I register?", a: "Select any main button on this page. It opens JeeRankUp, the JEE site run by Rank Sarthi, where you create your account." },
    { q: "What can I do for free?", a: "You can sign up and take the free diagnostic on JeeRankUp. Rank Sarthi's syllabus pages, previous-year papers and calculators are also free." },
    { q: "Is there a free full-length mock test?", a: "The free option is the diagnostic. Full tests and part tests are part of the test series packages listed on this page." },
    { q: "Which tests are in the JEE test series?", a: "The Complete JEE Bundle includes 10 JEE Main part tests, 10 JEE Main full tests, 10 JEE Advanced part tests and 5 JEE Advanced full tests, plus JEE Main 2025 and 2026 papers in CBT mode. Other packages are listed in the pricing section." },
    { q: "How much does it cost?", a: "The packages and their current inaugural prices are shown in the pricing section of this page. The price you pay is the one shown at checkout on JeeRankUp." },
    { q: "Does it cover JEE Advanced as well?", a: "Yes. JeeRankUp supports both JEE Main and JEE Advanced, and the Complete JEE Bundle includes tests for both." },
    { q: "What does the performance report show?", a: "After a test you can see your score, a subject-wise breakdown, a review of each question with solutions, and insight and strategy reports. You can also download the report." },
    { q: "Can I use it on my phone?", a: "JeeRankUp is a website, so it opens in a browser with nothing to install. As the real exam is taken on a computer, a laptop or desktop gives the closest practice." },
    { q: "Where do I pay, and is there a refund policy?", a: "Payment is made at checkout on JeeRankUp. Our Refund Policy is published on Rank Sarthi and linked at the foot of this page." },
    { q: "Are there coupon codes?", a: "Current public coupon codes are listed on the Rank Sarthi Offers page." },
    { q: "When is JEE Main?", a: "Dates are set by the National Testing Agency. Our JEE exam dates page shows the dates we have verified; please confirm against the official NTA notice." },
    { q: "How do I get help?", a: support },
  ],
  final: {
    heading: "Find Out Where You Stand in JEE",
    text: "Start with the free diagnostic. Choose a test series only if it fits your plan.",
    primary: signup("Take My Free JEE Diagnostic"),
    secondary: anchor("Explore JEE Test Series", "pricing"),
  },
  sticky: signup("Take My Free JEE Diagnostic"),
};

const neet: LandingPageConfig = {
  url: "/neet-mock-test",
  campaign: "neet-mock-test",
  exam: "neet",
  theme: "neet",
  examLabel: "NEET UG",
  headerCta: "Free NEET Diagnostic",
  seo: {
    title: "NEET UG Free Diagnostic & Test Series | Rank Sarthi",
    description:
      "Take the free diagnostic on NeetRankUp to assess Physics, Chemistry and Biology, then explore NEET test series packages with analysis across Physics, Chemistry, Botany and Zoology.",
  },
  hero: {
    label: "NEET UG",
    freeTag: "Free diagnostic",
    heading: `Understand Your NEET ${EXAM_YEAR.neet} Preparation Before Exam Day`,
    support:
      "Assess your preparation across Physics, Chemistry and Biology and discover where more focused practice could help.",
    primary: signup("Take My Free NEET Diagnostic"),
    secondary: anchor("Explore NEET Test Series", "pricing"),
    clickNote: "Free to start. The button opens NeetRankUp, the NEET site run by Rank Sarthi, where you create your account.",
    trust: ["Named subject faculty", "Prices shown upfront", "Published refund policy"],
    photo: { ...photos.doctor, caption: "The white coat starts with knowing where you stand." },
    visual: { type: "report" },
  },
  aspiration: {
    eyebrow: "Why you are preparing",
    heading: "You are not studying for a score. You are studying to be a doctor.",
    text: "No test can promise a seat, and we will not either. What a diagnostic can do is show where your marks are going today, so the hours you put in move you closer to the white coat.",
    photos: [photos.rounds],
  },
  sections: ["trustStrip", "diagnostic", "report", "aspiration", "faculty", "steps", "preparation", "tests", "pricing", "trust", "faq", "final"],
  trustStrip: [
    { icon: "users", title: "Named subject faculty", text: "Physics, Chemistry and Biology, with stated qualifications." },
    { icon: "tag", title: "Prices shown upfront", text: "Every package and its price is on this page." },
    policyStrip,
    companyStrip,
  ],
  diagnostic: {
    heading: "Your free NEET diagnostic, explained",
    intro: "One starting assessment, so your next weeks of practice go where they matter.",
    subjects: ["Physics", "Chemistry", "Biology"],
    rows: [
      { q: "What is it?", a: "A starting assessment on NeetRankUp that shows where you are losing marks." },
      { q: "Who is it for?", a: "NEET UG aspirants who want to know where they stand before choosing what to practise." },
      { q: "How do I access it?", a: "Select the button, create your account on NeetRankUp and start the diagnostic." },
      { q: "What do I see afterwards?", a: "Where your marks were lost, so you can see which subjects and topics need attention." },
      { q: "How does it help me plan?", a: "Use it to decide what to practise next, and whether a test series fits your plan." },
    ],
    // Not confirmed by the RankUp team yet, so not shown.
    facts: [
      { label: "Questions", value: "", verified: false },
      { label: "Duration", value: "", verified: false },
    ],
  },
  benefits: { heading: "", items: [] },
  preparation: {
    heading: "Free NEET resources on Rank Sarthi",
    intro: "Useful whether or not you take a test series.",
    cards: [
      { title: "Biology", text: "Botany and Zoology chapters for NEET UG.", url: "/neet/biology" },
      { title: "Physics", text: "Chapters mapped to the official NEET syllabus units.", url: "/neet/physics" },
      { title: "Chemistry", text: "Physical, organic and inorganic chemistry chapters.", url: "/neet/chemistry" },
      { title: "NCERT mapping", text: "How the NEET syllabus maps to NCERT.", url: "/neet/ncert-mapping" },
      { title: "Previous-year papers", text: "Past NEET papers for exam-style practice.", url: "/neet/previous-year-papers" },
    ],
  },
  tests: [],
  steps: {
    heading: "From this page to your result",
    items: [
      { title: "Select the button", text: "It opens NeetRankUp, the NEET site run by Rank Sarthi." },
      { title: "Create your account", text: "Sign up on NeetRankUp." },
      { title: "Take the free diagnostic", text: "Attempt it across Physics, Chemistry and Biology." },
      { title: "Decide what comes next", text: "Read your result, then practise or choose a test series." },
    ],
  },
  report: {
    heading: "What your analysis covers",
    intro: "Each paper you attempt in a NEET package is followed by an analysis in these areas. The sample shows the kind of view, not real results.",
    points: neetAnalysisAreas.map(([title, text]) => ({ title, text })),
    sample: {
      score: 468,
      maxScore: 720,
      accuracy: 74,
      subjects: [
        { name: "Physics", marks: 108, max: 180 },
        { name: "Chemistry", marks: 124, max: 180 },
        { name: "Botany", marks: 120, max: 180 },
        { name: "Zoology", marks: 116, max: 180 },
      ],
      timeShare: [
        { name: "Physics", percent: 32 },
        { name: "Chemistry", percent: 24 },
        { name: "Botany", percent: 21 },
        { name: "Zoology", percent: 23 },
      ],
      focusAreas: ["Human Physiology", "Thermodynamics", "Plant Kingdom"],
    },
    // NeetRankUp screenshots have not been supplied; JeeRankUp screens are never shown here.
    shots: [],
  },
  facultyScope: "NEET",
  pricing: {
    heading: "NEET test series packages",
    intro: "Current inaugural-offer packages. You enrol and pay on NeetRankUp after creating your account.",
    packages: neetTestSeriesPackages,
    note: "Prices shown are the approved inaugural offer prices. The final price and terms are those shown at checkout on NeetRankUp.",
    taxNote: { text: "", confirmed: false },
    cardCta: signup("Start on NeetRankUp"),
    secondary: page("Compare NEET Plans", "/neet/pricing"),
  },
  trust: examTrust(
    "NeetRankUp",
    "NEET practice in computer-based mode, with an analysis of every paper across Physics, Chemistry, Botany and Zoology.",
  ),
  faqs: [
    { q: "How do I register?", a: "Select any main button on this page. It opens NeetRankUp, the NEET site run by Rank Sarthi, where you create your account." },
    { q: "What can I do for free?", a: "You can sign up and take the free diagnostic on NeetRankUp. Rank Sarthi's syllabus pages, previous-year papers and score calculator are also free." },
    { q: "Is there a free full-length mock test?", a: "The free option is the diagnostic. Full tests and part tests are part of the test series packages listed on this page." },
    { q: "Which tests are in the NEET test series?", a: "The NEET Test Series includes 10 part tests, 10 full tests and the last 15 years of NEET papers. NEET Starter includes 5 full tests and the last 3 years of NEET papers. Full details are in the pricing section." },
    { q: "How much does it cost?", a: "NEET Starter is ₹499, NEET Test Series is ₹1,599 and the Complete NEET Bundle is ₹3,000, as inaugural offer prices. The price you pay is the one shown at checkout on NeetRankUp." },
    { q: "Can I add more tests to the Starter package?", a: "Yes. Additional eligible tests are ₹50 each." },
    { q: "What does the analysis show?", a: "Overall and subject-wise performance across Physics, Chemistry, Botany and Zoology, accuracy, time management, strong and weak chapters, attempt strategy and topics to practise more." },
    { q: "Can I use it on my phone?", a: "NeetRankUp is a website, so it opens in a browser with nothing to install." },
    { q: "Where do I pay, and is there a refund policy?", a: "Payment is made at checkout on NeetRankUp. Our Refund Policy is published on Rank Sarthi and linked at the foot of this page." },
    { q: "Are there coupon codes?", a: "Current public coupon codes are listed on the Rank Sarthi Offers page." },
    { q: "When is NEET UG?", a: "Dates are set by the National Testing Agency. Our NEET exam dates page shows the dates we have verified; please confirm against the official NTA notice." },
    { q: "How do I get help?", a: support },
  ],
  final: {
    heading: "Find Out Where You Stand in NEET",
    text: "Start with the free diagnostic. Choose a package only if it fits how you want to practise.",
    primary: signup("Take My Free NEET Diagnostic"),
    secondary: anchor("Explore NEET Test Series", "pricing"),
  },
  sticky: signup("Take My Free NEET Diagnostic"),
};

const free: LandingPageConfig = {
  url: "/free-mock-tests",
  campaign: "free-mock-tests",
  exam: null,
  theme: "general",
  examLabel: "JEE · NEET · NDA",
  headerCta: "Choose Your Exam",
  seo: {
    title: "Free Diagnostic, Papers & Tools for JEE, NEET and NDA | Rank Sarthi",
    description:
      "Start free with Rank Sarthi: take the free diagnostic for JEE or NEET on Rank Up, and use free previous-year papers, syllabus pages and calculators for JEE, NEET and NDA.",
  },
  hero: {
    label: "JEE Main & Advanced · NEET UG · NDA",
    freeTag: "Start free",
    heading: "Discover Your Exam Readiness — Start Free",
    support: "Choose your examination and explore the free diagnostic assessments and preparation resources available to you.",
    primary: anchor("Choose Your Exam", "exam-select"),
    secondary: anchor("Browse Free Resources", "preparation"),
    clickNote: "JEE and NEET diagnostics open on JeeRankUp and NeetRankUp, the sites run by Rank Sarthi. NDA resources open here.",
    trust: ["Named subject faculty", "Published policies", "Paper sources stated"],
    visual: { type: "exams" },
  },
  examCards: [
    {
      theme: "jee",
      exam: "jee",
      name: "JEE Main & Advanced",
      points: ["Free diagnostic assessment", "JEE preparation resources"],
      cta: { label: "Start JEE Diagnostic", action: { type: "signup", exam: "jee" } },
      resource: { label: "JEE resources", url: "/jee" },
      photo: photos.engineerCard,
    },
    {
      theme: "neet",
      exam: "neet",
      name: "NEET UG",
      points: ["Free diagnostic assessment", "NEET preparation resources"],
      cta: { label: "Start NEET Diagnostic", action: { type: "signup", exam: "neet" } },
      resource: { label: "NEET resources", url: "/neet" },
      photo: photos.doctorCard,
    },
    {
      theme: "nda",
      exam: "nda",
      name: "NDA",
      points: ["Free previous-year papers", "Syllabus and preparation resources"],
      cta: page("Explore NDA Resources", "/nda"),
      resource: { label: "NDA previous-year papers", url: "/nda/previous-year-papers" },
      photo: photos.cadetCard,
    },
  ],
  sections: ["trustStrip", "benefits", "aspiration", "preparation", "tests", "steps", "trust", "faq", "final"],
  aspiration: {
    eyebrow: "Why you are preparing",
    heading: "Engineer. Doctor. Officer. Choose the one you are working towards.",
    text: "Whichever you choose, the first step is the same: find out where you stand today, then put your hours where they count.",
    note: "Rank Sarthi is an independent preparation website. It is not affiliated with or endorsed by NTA, UPSC or the armed forces.",
    photos: [
      { ...photos.lab, label: "JEE Main & Advanced" },
      { ...photos.rounds, label: "NEET UG" },
      { ...photos.morningRun, label: "NDA" },
    ],
  },
  trustStrip: [
    { icon: "users", title: "Named subject faculty", text: "Profiles list verified qualifications only." },
    policyStrip,
    companyStrip,
    contactStrip,
  ],
  benefits: {
    heading: "What you can use for free",
    items: [
      { icon: "target", title: "Free diagnostic", text: "For JEE and NEET, on JeeRankUp and NeetRankUp after you sign up." },
      { icon: "file", title: "Previous-year papers", text: "Past papers for JEE, NEET and NDA, with their source stated." },
      { icon: "book", title: "Syllabus pages", text: "The syllabus for each exam, broken down by subject and chapter." },
      { icon: "calculator", title: "Calculators", text: "Score, accuracy, negative-marking and study-time calculators." },
    ],
  },
  preparation: {
    heading: "Free resources by exam",
    intro: "Each card opens the matching Rank Sarthi page.",
    cards: [
      { title: "JEE previous-year papers", text: "Past JEE papers for exam-style practice.", url: "/jee/previous-year-papers" },
      { title: "NEET previous-year papers", text: "Past NEET papers for exam-style practice.", url: "/neet/previous-year-papers" },
      { title: "NDA previous-year papers", text: "Past NDA papers and answer keys.", url: "/nda/previous-year-papers" },
      { title: "JEE syllabus", text: "Physics, Chemistry and Mathematics, chapter by chapter.", url: "/jee/syllabus" },
      { title: "NEET syllabus", text: "Physics, Chemistry and Biology, chapter by chapter.", url: "/neet/syllabus" },
      { title: "Free tools", text: "Score, accuracy and study-planning calculators.", url: "/tools" },
    ],
  },
  tests: [],
  steps: {
    heading: "How to start",
    items: [
      { title: "Choose your exam", text: "JEE or NEET for the diagnostic; NDA for free resources." },
      { title: "Create your account", text: "JEE and NEET students sign up on the matching Rank Up site." },
      { title: "Take the free diagnostic", text: "See where you stand before you plan your practice." },
      { title: "Keep practising", text: "Use the free papers and tools, or choose a test series." },
    ],
  },
  trust: {
    heading: "Straight answers for students and parents",
    students: [
      { q: "How can this help me understand my preparation?", a: "For JEE and NEET, the free diagnostic shows where you are losing marks. For NDA, practise a past paper and mark it with the score calculator." },
      { q: "Can I start without paying?", a: "Yes. The diagnostic and every resource listed on this page are free." },
      { q: "What resources are available?", a: "Syllabus pages, previous-year papers, calculators and guides for JEE, NEET and NDA." },
      { q: "What should I do next?", a: "Choose your exam above to begin." },
    ],
    parents: [
      parentBase[0]!,
      { q: "What does the platform actually provide?", a: "Free study resources on Rank Sarthi, and online tests with performance reports on JeeRankUp and NeetRankUp." },
      { q: "What are the available prices?", a: "JEE and NEET test series packages and their prices are listed on the JEE and NEET test series pages." },
      parentBase[1]!,
      parentBase[2]!,
    ],
    media: [],
    testimonials: [],
  },
  faqs: [
    { q: "What is free on Rank Sarthi?", a: "The syllabus pages, previous-year papers, calculators and guides on Rank Sarthi are free. JEE and NEET students can also take a free diagnostic on JeeRankUp or NeetRankUp after signing up." },
    { q: "Do I need an account?", a: "Not for the resources on Rank Sarthi. You need an account on JeeRankUp or NeetRankUp to take the diagnostic." },
    { q: "Is there a free option for NDA?", a: "Yes. All NDA resources on Rank Sarthi are free: previous-year papers, the syllabus, a score calculator and preparation guides. NDARankUp sign-up is not currently offered." },
    { q: "What is the diagnostic?", a: "It is a starting assessment on JeeRankUp or NeetRankUp that shows where you are losing marks, so you know what to work on next." },
    { q: "Is there a free full-length mock test?", a: "The free option is the diagnostic. Full tests and part tests are part of the JEE and NEET test series packages." },
    { q: "What are the paid options?", a: "JEE and NEET test series packages, with their prices, are listed on the JEE and NEET test series pages." },
    { q: "Are there coupon codes?", a: "Current public coupon codes are listed on the Rank Sarthi Offers page." },
    { q: "Can I use it on my phone?", a: "Yes. Rank Sarthi and the Rank Up sites are websites, so they open in a browser with nothing to install." },
    { q: "How do I get help?", a: support },
  ],
  final: {
    heading: "Find Out Where You Stand",
    text: "Choose your exam to begin.",
    primary: anchor("Choose Your Exam", "exam-select"),
    secondary: page("Explore Free Tools", "/tools"),
  },
  sticky: anchor("Choose Your Exam", "exam-select"),
};

export const landingPages: readonly LandingPageConfig[] = [nda, jee, neet, free];

export function getLandingPage(url: LandingPath): LandingPageConfig {
  const found = landingPages.find((p) => p.url === url);
  if (!found) throw new Error(`Unknown landing page: ${url}`);
  return found;
}
