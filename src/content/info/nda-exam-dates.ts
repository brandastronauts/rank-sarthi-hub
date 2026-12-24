import type { InfoPageContent } from "../types";

/**
 * Transcribed from the approved Rank Sarthi NDA-B production package
 * (12 September 2026). Data only: no page-specific component, CSS or
 * schema change.
 */
export const ndaExamDates: InfoPageContent = {
  "url": "/nda/exam-dates",
  "platform": "nda",
  "slug": "exam-dates",
  "exam": "NDA & NA 2026",
  "contentStatus": "draft",
  "title": "NDA Exam Dates 2026: NDA I and NDA II Official UPSC Schedule",
  "eyebrow": "Exam dates",
  "intent": "See verified NDA I and NDA II 2026 milestones separately, from notification to result status.",
  "answer": [
    {
      "type": "paragraph",
      "children": [
        {
          "text": "NDA I 2026 and NDA II 2026 are separate UPSC events with separate milestones. NDA I 2026 was held on 12 April 2026, its question papers were published on 13 April 2026 and its written result was published on 8 May 2026. NDA II 2026 has its e-Admit Card published on 3 September 2026 and its examination scheduled for 13 September 2026. The 2026 cutoff, final result and merit are not officially published."
        }
      ]
    }
  ],
  "chips": [
    "UPSC official",
    "Events kept separate",
    "Human review pending"
  ],
  "blocks": [
    {
      "kind": "table",
      "id": "nda-i-2027-dates",
      "heading": "NDA (I) 2027 dates",
      "columns": [
        "Event",
        "Official date"
      ],
      "rows": [
        [
          "Notification published",
          "2 December 2026"
        ],
        [
          "Last date to apply, as printed in the notification",
          "22 December 2026, 6:00 PM"
        ],
        [
          "Written exam",
          "11 April 2027"
        ],
        [
          "Course start",
          "1 January 2028 (159th NDA Course and 121st INAC Course)"
        ]
      ],
      "note": "From the UPSC NDA & NA (I) 2027 notification. Check the UPSC website for any change to the application deadline."
    },
    {
      "kind": "table",
      "id": "nda-i-2026",
      "heading": "NDA I 2026 milestones",
      "columns": [
        "Milestone",
        "Verified date/status"
      ],
      "rows": [
        [
          "Notification",
          "10 Dec 2025"
        ],
        [
          "Application deadline",
          "30 Dec 2025, 6:00 PM"
        ],
        [
          "Examination",
          "12 Apr 2026"
        ],
        [
          "Question papers published",
          "13 Apr 2026"
        ],
        [
          "Written result",
          "8 May 2026"
        ],
        [
          "Written result with names",
          "13 May 2026"
        ],
        [
          "Official 2026 cutoff",
          "Not officially published"
        ],
        [
          "Final result / final merit",
          "Not officially published"
        ]
      ],
      "jump": true,
      "note": "UPSC states in the written-result notice that NDA I 2026 marks and cutoff marks will be uploaded only after the entire examination process is over and the final result has been declared."
    },
    {
      "kind": "table",
      "id": "nda-ii-2026",
      "heading": "NDA II 2026 milestones",
      "columns": [
        "Milestone",
        "Verified date/status"
      ],
      "rows": [
        [
          "Notification",
          "20 May 2026"
        ],
        [
          "Application deadline",
          "11 Jun 2026, 6:00 PM"
        ],
        [
          "Time table uploaded",
          "12 Aug 2026"
        ],
        [
          "e-Admit Card / press note",
          "3 Sep 2026"
        ],
        [
          "Examination",
          "13 Sep 2026"
        ],
        [
          "Question papers",
          "Not officially published as of 12 Sep 2026"
        ],
        [
          "Answer key",
          "Not officially published"
        ],
        [
          "Result",
          "Not officially published"
        ],
        [
          "Cutoff / merit",
          "Not officially published"
        ]
      ],
      "jump": true
    },
    {
      "kind": "prose",
      "id": "exam-day-timing",
      "heading": "Exam-day timing for NDA II 2026",
      "concepts": [
        {
          "id": "timing",
          "title": "Official session timing",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "UPSC's time table and e-Admit Card press note set the following official timings:"
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Mathematics, Code 01: 10:00 AM to 12:30 PM."
                  }
                ],
                [
                  {
                    "text": "General Ability Test, Code 02: 2:00 PM to 4:30 PM."
                  }
                ],
                [
                  {
                    "text": "Entry closes at 9:30 AM for the morning session."
                  }
                ],
                [
                  {
                    "text": "Entry closes at 1:30 PM for the afternoon session."
                  }
                ]
              ]
            }
          ]
        }
      ],
      "jump": true
    },
    {
      "kind": "prose",
      "id": "freshness-rule",
      "heading": "Where these dates come from",
      "concepts": [
        {
          "id": "rule",
          "title": "Where these dates come from",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Dates come only from official UPSC pages and are checked before they appear here. Confirm them on the UPSC website before you make travel or application plans."
                }
              ]
            }
          ]
        }
      ],
      "jump": false
    }
  ],
  "relatedLinks": [
    {
      "label": "NDA Admit Card",
      "url": "/nda/admit-card",
      "relation": "related",
      "description": "Check the official e-Admit Card status"
    },
    {
      "label": "NDA Application Form",
      "url": "/nda/application-form",
      "relation": "related",
      "description": "Check official application window status"
    },
    {
      "label": "NDA Result",
      "url": "/nda/result",
      "relation": "related",
      "description": "Check verified written and final result status"
    },
    {
      "label": "NDA Previous Year Papers",
      "url": "/nda/previous-year-papers",
      "relation": "related",
      "description": "Open official UPSC question papers by year and event"
    },
    {
      "label": "NDA Cutoff",
      "url": "/nda/cutoff",
      "relation": "related",
      "description": "See official qualifying and final-stage marks"
    },
    {
      "label": "NDA Home",
      "url": "/nda",
      "relation": "up",
      "description": "Return to the NDA hub"
    }
  ],
  "sourceRefs": [
    "upsc-nda-i-2027-notification",
    "upsc-nda-i-2026-exam-page",
    "upsc-nda-i-2026-written-result-roll",
    "upsc-nda-exam-page",
    "upsc-nda-ii-2026-time-table",
    "upsc-nda-ii-2026-press-note"
  ],
  "contributorPolicy": [
    "Written by: UNASSIGNED",
    "Academically reviewed by: UNASSIGNED",
    "Last reviewed: pending human review"
  ],
  "lastVerified": "12 September 2026",
  "seo": {
    "title": "NDA Exam Dates 2026 - NDA I & II UPSC Schedule | Rank Sarthi",
    "description": "Check verified NDA I and NDA II 2026 dates from UPSC, including notification, application deadline, e-Admit Card, exam date, question papers and result status.",
    "ogTitle": "NDA Exam Dates 2026 - NDA I & II UPSC Schedule",
    "ogDescription": "Check verified NDA I and NDA II 2026 dates from UPSC, including notification, application deadline, e-Admit Card, exam date, question papers and result status.",
    "ogType": "article"
  },
  "freshness": {
    "heading": "Verified event state",
    "intro": "Each date shows its official source and when we last checked it.",
    "recordIds": [
      "nda-i-2026-cycle-timeline",
      "nda-ii-2026-cycle-timeline"
    ],
    "note": "Automatic source checking never publishes a change automatically."
  },
  "sourceNote": "Authority for every date on this page is UPSC. No future cycle is generated from an annual pattern."
};
