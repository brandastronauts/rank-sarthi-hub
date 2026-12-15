import dashboardShot from "@/assets/presentation/screens/stud-student-dashbaord-1.webp";
import performanceShot from "@/assets/presentation/screens/stud-performance-report-of-test.webp";
import insightShot from "@/assets/presentation/screens/stud-ai-insight-report-of-individual-test.webp";
import { jeeTestSeriesPackages, jeeTestSeriesTerms } from "@/content/offers/jee-test-series";
import { neetAnalysisAreas, neetTestSeriesPackages } from "@/content/offers/neet-test-series";
import { company } from "@/content/company";
import type { LandingPath } from "./paths";
import type { LandingCta, LandingPageConfig, LandingShot } from "./types";

/**
 * Campaign landing pages. One shared component renders every page from the
 * record below; a new campaign page is a new record plus a route file.
 *
 * Rules: nothing here may be invented. Featured tests, media coverage and
 * testimonials stay empty (and their sections hidden) until real data exists.
 * Prices come only from the approved offer records.
 */

const SHOT = { width: 1872, height: 928 } as const;
const jeeShots = {
  dashboard: {
    src: dashboardShot,
    alt: "JeeRankUp student dashboard showing tests and recent performance",
    caption: "Student dashboard on JeeRankUp",
    ...SHOT,
  },
  performance: {
    src: performanceShot,
    alt: "JeeRankUp performance report for one test, with score and subject-wise breakdown",
    caption: "Performance report for a single test",
    ...SHOT,
  },
  insight: {
    src: insightShot,
    alt: "JeeRankUp insight report listing strengths and areas to improve after a test",
    caption: "Insight report after a test",
    ...SHOT,
  },
} satisfies Record<string, LandingShot>;

const signup = (label: string): LandingCta => ({ label, action: { type: "signup" } });
const page = (label: string, url: string): LandingCta => ({ label, action: { type: "page", url } });

const support = `You can call ${company.phoneDisplay} or write to ${company.email}, or use the Contact page.`;

const parentPoints = [
  {
    title: "Named faculty, stated qualifications",
    text: "Every faculty profile lists the qualifications we have verified, and nothing else.",
  },
  {
    title: "Clear policies",
    text: "Our Privacy Policy, Terms and Refund Policy are published in full and linked from every page.",
  },
  {
    title: "A real team to talk to",
    text: `Parents and students can reach Rank Sarthi on ${company.phoneDisplay} or at ${company.email}.`,
  },
];

const nda: LandingPageConfig = {
  url: "/nda-mock-test",
  campaign: "nda-mock-test",
  exam: "nda",
  seo: {
    title: "NDA 2027 Preparation: Free Papers, Syllabus & Practice | Rank Sarthi",
    description:
      "Prepare for the NDA written exam with Rank Sarthi's free previous-year papers, Mathematics and GAT syllabus, score calculator and preparation roadmap.",
  },
  hero: {
    eyebrow: "NDA · Mathematics and General Ability Test",
    heading: "Prepare Smarter for NDA 2027",
    support:
      "Practise with previous-year NDA papers, check your preparation against the Mathematics and GAT syllabus, and find the areas that need more work, all free on Rank Sarthi.",
    primary: page("Practise Previous-Year Papers", "/nda/previous-year-papers"),
    secondary: page("View NDA Syllabus", "/nda/syllabus"),
    chips: ["Mathematics", "General Ability Test", "Free to use"],
  },
  sections: ["benefits", "preparation", "tests", "steps", "trust", "faq", "final"],
  benefits: {
    heading: "Why prepare for NDA with Rank Sarthi?",
    items: [
      { icon: "file", title: "Previous-year papers", text: "NDA question papers and answer keys gathered in one place for exam-style practice." },
      { icon: "book", title: "Syllabus, paper by paper", text: "The Mathematics and GAT syllabus broken down by subject and topic." },
      { icon: "calculator", title: "Score calculator", text: "Work out your marks from a practice paper, with negative marking applied." },
      { icon: "compass", title: "A preparation roadmap", text: "A structured guide to planning your written-exam preparation." },
      { icon: "layers", title: "Beyond the written exam", text: "Guides to the selection process, SSB interview and physical standards." },
      { icon: "check", title: "Free and open", text: "All NDA resources on Rank Sarthi are free to read and use. No account is needed." },
    ],
  },
  preparation: {
    heading: "NDA preparation, subject by subject",
    intro: "Each card opens the matching Rank Sarthi resource.",
    cards: [
      { title: "Mathematics", text: "Algebra, trigonometry, calculus, vectors, statistics and more.", url: "/nda/mathematics" },
      { title: "General Ability Test", text: "The full GAT paper: English and General Knowledge.", url: "/nda/gat" },
      { title: "English", text: "Grammar, vocabulary and comprehension for GAT Part A.", url: "/nda/gat/english" },
      { title: "General Knowledge", text: "Science, history, geography, polity and current affairs.", url: "/nda/syllabus/general-knowledge" },
      { title: "Previous-year papers", text: "Past NDA papers for full-length practice.", url: "/nda/previous-year-papers" },
      { title: "Score calculator", text: "Check your marks after a practice paper.", url: "/nda/score-calculator" },
    ],
  },
  tests: [],
  steps: {
    heading: "How to use Rank Sarthi for NDA",
    items: [
      { title: "Read the syllabus", text: "See exactly what Mathematics and GAT cover." },
      { title: "Attempt a previous-year paper", text: "Practise a full paper in exam conditions." },
      { title: "Calculate your score", text: "Use the score calculator to mark your attempt." },
      { title: "Revise weak topics", text: "Go back to the subject pages for the topics you missed." },
    ],
  },
  trust: { heading: "For students and parents", points: parentPoints, media: [], testimonials: [] },
  faqs: [
    { q: "Is there an NDA mock test series on Rank Sarthi?", a: "Not at present. Rank Sarthi currently offers free NDA resources: previous-year papers, the syllabus, a score calculator and preparation guides. Sign-up for NDARankUp is not currently offered." },
    { q: "Do I need to register to use the NDA resources?", a: "No. The NDA papers, syllabus pages, calculator and guides on Rank Sarthi are open to read without an account." },
    { q: "Are the NDA resources free?", a: "Yes. All NDA resources on Rank Sarthi are free." },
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
    primary: page("Practise Previous-Year Papers", "/nda/previous-year-papers"),
    secondary: page("See the Preparation Roadmap", "/nda/preparation-roadmap"),
  },
  sticky: page("Practise NDA Papers", "/nda/previous-year-papers"),
};

const jee: LandingPageConfig = {
  url: "/jee-main-mock-test",
  campaign: "jee-main-mock-test",
  exam: "jee",
  seo: {
    title: "JEE Main Mock Tests & Test Series | Rank Sarthi",
    description:
      "Take the free diagnostic on JeeRankUp, then practise with JEE Main part tests, full tests and previous-year papers in CBT mode, with a performance report after every test.",
  },
  hero: {
    eyebrow: "JEE Main & Advanced · JeeRankUp by Rank Sarthi",
    heading: "Turn Your JEE Main Preparation into Measurable Progress",
    support:
      "Practise with part tests, full tests and previous-year papers in computer-based mode, and get a performance report after every test that shows where your marks are going.",
    primary: signup("Take the Free Diagnostic"),
    secondary: page("Explore JEE Test Series", "/jee/mock-tests"),
    chips: ["Physics", "Chemistry", "Mathematics"],
    shot: jeeShots.dashboard,
  },
  sections: ["benefits", "preparation", "tests", "steps", "insights", "faculty", "pricing", "trust", "faq", "final"],
  benefits: {
    heading: "Why JEE aspirants use Rank Sarthi",
    items: [
      { icon: "target", title: "Exam-style tests", text: "Part tests and full tests for JEE Main and JEE Advanced, taken online." },
      { icon: "file", title: "Previous-year papers in CBT mode", text: "Attempt past JEE Main papers on screen, the way the real exam is taken." },
      { icon: "chart", title: "A report after every test", text: "See your score, your subject-wise breakdown and the questions you missed." },
      { icon: "compass", title: "Insight and strategy reports", text: "Each test comes with a summary of strengths and areas to improve." },
      { icon: "layers", title: "Build your own test", text: "Create a self-test from the subjects and chapters you choose." },
      { icon: "users", title: "Subject faculty", text: "Physics, Chemistry and Mathematics faculty with stated qualifications." },
    ],
  },
  preparation: {
    heading: "JEE preparation, subject by subject",
    intro: "Each card opens the matching Rank Sarthi page.",
    cards: [
      { title: "Physics", text: "Chapters mapped to the official JEE Main syllabus units.", url: "/jee/physics" },
      { title: "Chemistry", text: "Physical, organic and inorganic chemistry chapters.", url: "/jee/chemistry" },
      { title: "Mathematics", text: "Chapter-wise coverage of the JEE Mathematics syllabus.", url: "/jee/mathematics" },
      { title: "Chapter-wise syllabus", text: "The full JEE syllabus with every chapter listed.", url: "/jee/syllabus" },
      { title: "Part tests and full tests", text: "What each JEE test series package includes.", url: "/jee/mock-tests" },
      { title: "Previous-year papers", text: "Past JEE papers for exam-style practice.", url: "/jee/previous-year-papers" },
    ],
  },
  tests: [],
  steps: {
    heading: "How it works",
    items: [
      { title: "Create your account", text: "Sign up on JeeRankUp, the JEE site run by Rank Sarthi." },
      { title: "Take the free diagnostic", text: "Start with a diagnostic to see where you stand." },
      { title: "Attempt tests", text: "Take the tests included in the package you choose." },
      { title: "Review your report", text: "Read your performance report and decide what to practise next." },
    ],
  },
  insights: {
    heading: "See where your marks are going",
    intro: "These are real screens from the JeeRankUp student portal.",
    points: [
      { title: "Test scores", text: "Your score for each test, with past attempts kept together." },
      { title: "Subject-wise analysis", text: "Performance split across Physics, Chemistry and Mathematics." },
      { title: "Review and solutions", text: "Go back through each question with its solution." },
      { title: "Strengths and areas to improve", text: "An insight report and a strategy report after each test." },
      { title: "Progress across tests", text: "An overall analytics view across all the tests you have attempted." },
      { title: "Downloadable report", text: "Download your performance report to keep or share with a parent." },
    ],
    shots: [jeeShots.performance, jeeShots.insight],
  },
  facultyScope: "JEE",
  pricing: {
    heading: "JEE test series packages",
    intro: "Current inaugural-offer packages. You enrol and pay on JeeRankUp after creating your account.",
    packages: jeeTestSeriesPackages,
    note: jeeTestSeriesTerms,
    primary: signup("Sign Up on JeeRankUp"),
    secondary: page("See Full Package Details", "/jee/mock-tests"),
  },
  trust: { heading: "For students and parents", points: parentPoints, media: [], testimonials: [] },
  faqs: [
    { q: "How do I register?", a: "Select any sign-up button on this page. It opens JeeRankUp, the JEE site run by Rank Sarthi, where you create your account." },
    { q: "What can I do for free?", a: "You can sign up and take the free diagnostic on JeeRankUp. Rank Sarthi's syllabus pages, previous-year papers and calculators are also free." },
    { q: "Which tests are in the JEE test series?", a: "The Complete JEE Bundle includes 10 JEE Main part tests, 10 JEE Main full tests, 10 JEE Advanced part tests and 5 JEE Advanced full tests, plus JEE Main 2025 and 2026 papers in CBT mode. Other packages are listed in the pricing section." },
    { q: "How much does it cost?", a: "The packages and their current inaugural prices are shown in the pricing section of this page. The price you pay is the one shown at checkout on JeeRankUp." },
    { q: "Does it cover JEE Advanced as well?", a: "Yes. JeeRankUp supports both JEE Main and JEE Advanced, and the Complete JEE Bundle includes tests for both." },
    { q: "What does the performance report show?", a: "After a test you can see your score, a subject-wise breakdown, a review of each question with solutions, and insight and strategy reports. You can also download the report." },
    { q: "Can I use it on my phone?", a: "JeeRankUp is a website, so it opens in a browser with nothing to install. As the real exam is taken on a computer, a laptop or desktop gives the closest practice." },
    { q: "Where do I pay, and is there a refund policy?", a: "Payment is made at checkout on JeeRankUp. Our Refund Policy is published on Rank Sarthi and linked in the footer of every page." },
    { q: "Are there coupon codes?", a: "Current public coupon codes are listed on the Rank Sarthi Offers page." },
    { q: "When is JEE Main?", a: "Dates are set by the National Testing Agency. Our JEE exam dates page shows the dates we have verified; please confirm against the official NTA notice." },
    { q: "How do I get help?", a: support },
  ],
  final: {
    heading: "Take the Next Step in Your JEE Preparation",
    text: "Start with the free diagnostic, then choose the test series that fits your target.",
    primary: signup("Take the Free Diagnostic"),
    secondary: page("Explore JEE Test Series", "/jee/mock-tests"),
  },
  sticky: signup("Take the Free Diagnostic"),
};

const neet: LandingPageConfig = {
  url: "/neet-mock-test",
  campaign: "neet-mock-test",
  exam: "neet",
  seo: {
    title: "NEET UG Mock Tests & Test Series | Rank Sarthi",
    description:
      "Take the free diagnostic on NeetRankUp, then practise with NEET part tests, full tests and previous NEET papers in CBT mode, with analysis across Physics, Chemistry, Botany and Zoology.",
  },
  hero: {
    eyebrow: "NEET UG · NeetRankUp by Rank Sarthi",
    heading: "Build Confidence for NEET UG 2027",
    support:
      "Assess your preparation across Physics, Chemistry and Biology with part tests, full tests and previous NEET papers, and see which chapters need more practice.",
    primary: signup("Take the Free Diagnostic"),
    secondary: page("Explore NEET Test Series", "/neet/mock-tests"),
    chips: ["Physics", "Chemistry", "Botany", "Zoology"],
  },
  sections: ["benefits", "preparation", "tests", "steps", "insights", "faculty", "pricing", "trust", "faq", "final"],
  benefits: {
    heading: "Why NEET aspirants use Rank Sarthi",
    items: [
      { icon: "target", title: "Exam-style practice", text: "NEET UG practice in computer-based mode." },
      { icon: "chart", title: "Paper-wise analysis", text: "A performance analysis for every paper you attempt." },
      { icon: "layers", title: "Four-subject review", text: "Review across Physics, Chemistry, Botany and Zoology." },
      { icon: "compass", title: "Chapter and topic view", text: "Strengths and improvement areas by chapter and topic." },
      { icon: "clock", title: "Accuracy and time guidance", text: "Guidance on accuracy, speed and how you allocate time." },
      { icon: "book", title: "Practice where you need it", text: "Online chapter and topic practice where your package includes it." },
    ],
  },
  preparation: {
    heading: "NEET preparation, subject by subject",
    intro: "Each card opens the matching Rank Sarthi page.",
    cards: [
      { title: "Biology", text: "Botany and Zoology chapters for NEET UG.", url: "/neet/biology" },
      { title: "Physics", text: "Chapters mapped to the official NEET syllabus units.", url: "/neet/physics" },
      { title: "Chemistry", text: "Physical, organic and inorganic chemistry chapters.", url: "/neet/chemistry" },
      { title: "NCERT mapping", text: "How the NEET syllabus maps to NCERT.", url: "/neet/ncert-mapping" },
      { title: "Part tests and full tests", text: "What each NEET test series package includes.", url: "/neet/mock-tests" },
      { title: "Previous-year papers", text: "Past NEET papers for exam-style practice.", url: "/neet/previous-year-papers" },
    ],
  },
  tests: [],
  steps: {
    heading: "How it works",
    items: [
      { title: "Create your account", text: "Sign up on NeetRankUp, the NEET site run by Rank Sarthi." },
      { title: "Take the free diagnostic", text: "Start with a diagnostic to see where you stand." },
      { title: "Attempt tests", text: "Take the tests included in the package you choose." },
      { title: "Review and practise", text: "Study the analysis, practise weak areas and retest." },
    ],
  },
  insights: {
    heading: "What your analysis covers",
    intro: "Each paper you attempt is followed by an analysis in these areas.",
    points: neetAnalysisAreas.map(([title, text]) => ({ title, text })),
    shots: [],
  },
  facultyScope: "NEET",
  pricing: {
    heading: "NEET test series packages",
    intro: "Current inaugural-offer packages. You enrol and pay on NeetRankUp after creating your account.",
    packages: neetTestSeriesPackages,
    note: "Prices shown are the approved inaugural offer prices. The final price and terms are those shown at checkout on NeetRankUp.",
    primary: signup("Sign Up on NeetRankUp"),
    secondary: page("Compare NEET Plans", "/neet/pricing"),
  },
  trust: { heading: "For students and parents", points: parentPoints, media: [], testimonials: [] },
  faqs: [
    { q: "How do I register?", a: "Select any sign-up button on this page. It opens NeetRankUp, the NEET site run by Rank Sarthi, where you create your account." },
    { q: "What can I do for free?", a: "You can sign up and take the free diagnostic on NeetRankUp. Rank Sarthi's syllabus pages, previous-year papers and score calculator are also free." },
    { q: "Which tests are in the NEET test series?", a: "The NEET Test Series includes 10 part tests, 10 full tests and the last 15 years of NEET papers. NEET Starter includes 5 full tests and the last 3 years of NEET papers. Full details are in the pricing section." },
    { q: "How much does it cost?", a: "NEET Starter is ₹499, NEET Test Series is ₹1,599 and the Complete NEET Bundle is ₹3,000, as inaugural offer prices. The price you pay is the one shown at checkout on NeetRankUp." },
    { q: "Can I add more tests to the Starter package?", a: "Yes. Additional eligible tests are ₹50 each." },
    { q: "What does the analysis show?", a: "Overall and subject-wise performance across Physics, Chemistry, Botany and Zoology, accuracy, time management, strong and weak chapters, attempt strategy and topics to practise more." },
    { q: "Can I use it on my phone?", a: "NeetRankUp is a website, so it opens in a browser with nothing to install." },
    { q: "Where do I pay, and is there a refund policy?", a: "Payment is made at checkout on NeetRankUp. Our Refund Policy is published on Rank Sarthi and linked in the footer of every page." },
    { q: "Are there coupon codes?", a: "Current public coupon codes are listed on the Rank Sarthi Offers page." },
    { q: "When is NEET UG?", a: "Dates are set by the National Testing Agency. Our NEET exam dates page shows the dates we have verified; please confirm against the official NTA notice." },
    { q: "How do I get help?", a: support },
  ],
  final: {
    heading: "Take the Next Step in Your NEET Preparation",
    text: "Start with the free diagnostic, then choose the package that fits how you want to practise.",
    primary: signup("Take the Free Diagnostic"),
    secondary: page("Explore NEET Test Series", "/neet/mock-tests"),
  },
  sticky: signup("Take the Free Diagnostic"),
};

const free: LandingPageConfig = {
  url: "/free-mock-tests",
  campaign: "free-mock-tests",
  exam: null,
  seo: {
    title: "Free Diagnostic, Papers & Tools for JEE, NEET and NDA | Rank Sarthi",
    description:
      "Start free with Rank Sarthi: take the free diagnostic for JEE or NEET on Rank Up, and use free previous-year papers, syllabus pages and calculators for JEE, NEET and NDA.",
  },
  hero: {
    eyebrow: "JEE Main & Advanced · NEET UG · NDA",
    heading: "Start Your Preparation Free",
    support:
      "Take the free diagnostic for JEE or NEET on Rank Up to see where you are losing marks, and use Rank Sarthi's free papers, syllabus pages and calculators for JEE, NEET and NDA.",
    primary: page("Choose Your Exam", "/diagnostic"),
    secondary: { label: "Browse Free Resources", action: { type: "anchor", id: "preparation" } },
    chips: ["Free diagnostic", "Previous-year papers", "Calculators"],
  },
  sections: ["benefits", "preparation", "tests", "steps", "trust", "faq", "final"],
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
  trust: { heading: "For students and parents", points: parentPoints, media: [], testimonials: [] },
  faqs: [
    { q: "What is free on Rank Sarthi?", a: "The syllabus pages, previous-year papers, calculators and guides on Rank Sarthi are free. JEE and NEET students can also take a free diagnostic on JeeRankUp or NeetRankUp after signing up." },
    { q: "Do I need an account?", a: "Not for the resources on Rank Sarthi. You need an account on JeeRankUp or NeetRankUp to take the diagnostic." },
    { q: "Is there a free option for NDA?", a: "Yes. All NDA resources on Rank Sarthi are free: previous-year papers, the syllabus, a score calculator and preparation guides. NDARankUp sign-up is not currently offered." },
    { q: "What is the diagnostic?", a: "It is a starting assessment on JeeRankUp or NeetRankUp that shows where you are losing marks, so you know what to work on next." },
    { q: "What are the paid options?", a: "JEE and NEET test series packages, with their prices, are listed on the JEE and NEET test series pages." },
    { q: "Are there coupon codes?", a: "Current public coupon codes are listed on the Rank Sarthi Offers page." },
    { q: "Can I use it on my phone?", a: "Yes. Rank Sarthi and the Rank Up sites are websites, so they open in a browser with nothing to install." },
    { q: "How do I get help?", a: support },
  ],
  final: {
    heading: "Find Out Where You Stand",
    text: "Choose your exam to begin.",
    primary: page("Choose Your Exam", "/diagnostic"),
    secondary: page("Explore Free Tools", "/tools"),
  },
  sticky: page("Choose Your Exam", "/diagnostic"),
};

export const landingPages: readonly LandingPageConfig[] = [nda, jee, neet, free];

export function getLandingPage(url: LandingPath): LandingPageConfig {
  const found = landingPages.find((p) => p.url === url);
  if (!found) throw new Error(`Unknown landing page: ${url}`);
  return found;
}
