import type { InfoPageContent } from "../types";

/**
 * /jee/analysis: how to analyse your own JEE paper attempt. Rank Sarthi has no
 * reviewed question-level dataset yet, so no difficulty, weightage or trend
 * claim is made here (freshness record jee-2026-rank-sarthi-analysis-status).
 */
export const jeeAnalysis: InfoPageContent = {
  url: "/jee/analysis",
  platform: "jee",
  slug: "analysis",
  exam: "JEE Main and JEE Advanced",
  title: "JEE Paper Analysis: How to Analyse Your Own Attempt",
  intent: "Learn how to analyse a JEE Main or JEE Advanced paper with the official paper and final answer key.",
  answer: [
    {
      type: "paragraph",
      children: [
        {
          text: "To analyse a JEE paper, use the official question paper and the final answer key, mark your own attempt, and find the first point where each lost question went wrong.",
        },
      ],
    },
    {
      type: "paragraph",
      children: [
        {
          text: "We have not published a difficulty rating or chapter weightage for the 2026 papers. Such claims need every question to be classified and checked first.",
        },
      ],
    },
  ],
  contentStatus: "draft",
  freshness: {
    heading: "Analysis status",
    recordIds: ["jee-2026-rank-sarthi-analysis-status"],
  },
  blocks: [
    {
      kind: "prose",
      id: "how-to-analyse",
      heading: "How to analyse your paper in six steps",
      concepts: [
        {
          id: "how-to-analyse-body",
          title: "How to analyse your paper in six steps",
          body: [
            {
              type: "list",
              ordered: true,
              items: [
                [{ text: "Match the paper exactly: exam, year, session, date, shift and language." }],
                [{ text: "Use the final answer key, not the provisional one. It includes revised answers and dropped questions." }],
                [{ text: "Mark each question as correct, wrong or not attempted." }],
                [{ text: "Write the chapter and the main concept. Some questions need more than one." }],
                [{ text: "For every wrong or skipped question, find the first step that failed." }],
                [{ text: "Choose two or three repeated errors to correct before your next paper." }],
              ],
            },
          ],
        },
      ],
    },
    {
      kind: "table",
      id: "error-types",
      heading: "Name the reason for each lost mark",
      columns: ["Error type", "Ask yourself", "What to do next"],
      rows: [
        ["Knowledge Gap", "Was there a concept I did not know?", "Study the concept, then solve two basic questions"],
        ["Recall Gap", "Did I know it but forget it in the paper?", "Revise with the book closed and test again after a few days"],
        ["Execution Error", "Did calculation, algebra, signs or units go wrong after a correct plan?", "Rework the question line by line and note the step"],
        ["Decision / Selection Error", "Did I pick the wrong method, or spend too long on it?", "Practise choosing a method before calculating"],
        ["Needs Review", "Is the reason still unclear?", "Solve it again without the solution, then decide"],
      ],
      note: "These labels describe your response, not the difficulty of the paper.",
      jump: true,
    },
    {
      kind: "prose",
      id: "reading-coaching-analysis",
      heading: "How to read difficulty and weightage claims",
      concepts: [
        {
          id: "reading-coaching-analysis-body",
          title: "How to read difficulty and weightage claims",
          body: [
            {
              type: "paragraph",
              children: [{ text: "Before you trust an analysis from any website or coaching centre, check:" }],
            },
            {
              type: "list",
              items: [
                [{ text: "which paper and shift it covers;" }],
                [{ text: "whether it uses the final answer key;" }],
                [{ text: "how many questions were counted;" }],
                [{ text: "how questions with two or more chapters were counted." }],
              ],
            },
            {
              type: "paragraph",
              children: [{ text: "One shift does not show a trend. Use the official syllabus to decide what to study." }],
            },
          ],
        },
      ],
    },
  ],
  relatedLinks: [
    { label: "Previous Year Papers", url: "/jee/previous-year-papers", relation: "related", description: "Open the official paper you attempted" },
    { label: "Answer Key", url: "/jee/answer-key", relation: "related", description: "Check the final answer key" },
    { label: "JEE Home", url: "/jee", relation: "up", description: "Return to the JEE hub" },
    { label: "Physics", url: "/jee/physics", relation: "forward", description: "Work on weak Physics chapters" },
    { label: "Chemistry", url: "/jee/chemistry", relation: "forward", description: "Work on weak Chemistry chapters" },
    { label: "Mathematics", url: "/jee/mathematics", relation: "forward", description: "Work on weak Mathematics chapters" },
    { label: "Syllabus", url: "/jee/syllabus", relation: "related", description: "Check which topics are in the syllabus" },
  ],
  faqs: [
    {
      question: "Was the JEE 2026 paper easy or difficult?",
      answer: [
        {
          type: "paragraph",
          children: [{ text: "We do not give a verdict, because we have not published a question-by-question analysis of the 2026 papers." }],
        },
      ],
    },
    {
      question: "Why should I wait for the final answer key?",
      answer: [
        {
          type: "paragraph",
          children: [{ text: "The final key can change an answer or drop a question, and that changes your score and your error list." }],
        },
      ],
    },
    {
      question: "How many errors should I work on at once?",
      answer: [
        {
          type: "paragraph",
          children: [{ text: "Two or three repeated errors are enough. Correct them, then check with fresh questions before you attempt another full paper." }],
        },
      ],
    },
  ],
  sourceRefs: ["nta-jee-main-question-papers", "nta-jee-main-final-key-s2-p1-2026", "jee-advanced-home-2026", "jee-advanced-paper-archive"],
  sourceNote: "Official papers and answer keys come from NTA and the JEE Advanced website.",
  contributorPolicy: [
    "Written by: JEE assessment editor",
    "Academically reviewed by: Subject-specialist reviewers before any derived analysis appears",
    "Sources checked: NTA question-paper and final-key records; official JEE Advanced papers and final keys",
  ],
  lastVerified: "24 December 2026",
  seo: {
    title: "JEE Paper Analysis: How to Analyse Your Attempt",
    description: "Analyse your JEE Main or JEE Advanced paper in six steps using the official paper and final answer key. Find why you lost marks and what to correct first.",
    ogTitle: "How to Analyse Your JEE Paper",
    ogDescription: "Six steps and five error types to turn a JEE paper into your next study plan.",
    ogType: "article",
  },
};
