import type { InfoPageContent } from "../types";

/**
 * Rewritten 24 December 2026 around what searchers ask ("CPSS/PABT status" on
 * the AFCAT form). Sources: Indian Air Force AFCAT 01/2027 notification
 * (para 3.15 and the CPSS eligibility notes) and UPSC NDA & NA (I) 2027
 * notification (Sec. 3(c) Note 4, Sec. 9, Sec. 10). Data only.
 */
export const ndaPabtTest: InfoPageContent = {
  "url": "/nda/pabt-test",
  "platform": "nda",
  "slug": "pabt-test",
  "exam": "CPSS/PABT",
  "contentStatus": "draft",
  "title": "CPSS/PABT status meaning: what to select in the AFCAT form",
  "eyebrow": "CPSS / PABT guide",
  "intent": "Find out what CPSS/PABT status means, which option to choose, and what a pass or fail means for AFCAT and NDA.",
  "answer": [
    {
      "type": "paragraph",
      "children": [
        {
          "text": "CPSS/PABT status",
          "bold": true
        },
        {
          "text": " asks whether you have already taken the Indian Air Force pilot aptitude test, and with what result. The AFCAT form gives three options: Passed, Failed or Not appeared."
        }
      ]
    },
    {
      "type": "paragraph",
      "children": [
        {
          "text": "If you have never taken the test, select "
        },
        {
          "text": "Not appeared",
          "bold": true
        },
        {
          "text": ". If you have taken it, select the result you were given."
        }
      ]
    },
    {
      "type": "paragraph",
      "children": [
        {
          "text": "CPSS stands for Computerised Pilot Selection System. PABT, the Pilot Aptitude Battery Test, is the older name, so the form shows both."
        }
      ]
    }
  ],
  "chips": [
    "AFCAT 01/2027 form",
    "NDA (I) 2027 rules"
  ],
  "blocks": [
    {
      "kind": "table",
      "id": "which-option-to-select",
      "heading": "Which CPSS/PABT status should you select?",
      "columns": [
        "Your situation",
        "Select",
        "What happens next"
      ],
      "rows": [
        [
          "You have never taken CPSS or PABT",
          "Not appeared",
          "No further CPSS/PABT details are asked for"
        ],
        [
          "You took the test and passed",
          "Passed",
          "Fill in the batch number, date of passing, chest number and Air Force Selection Board"
        ],
        [
          "You took the test and failed",
          "Failed",
          "You are not eligible to apply for the Flying Branch through AFCAT"
        ]
      ],
      "note": "Based on the CPSS/PABT Status field in the Air Force's AFCAT 01/2027 notification. Enter your true result: the Air Force can cancel a candidature if the details are found to be incorrect."
    },
    {
      "kind": "prose",
      "id": "details-if-you-passed",
      "heading": "If you passed: the details the form asks for",
      "concepts": [
        {
          "id": "details-if-you-passed-intro",
          "title": "If you passed: the details the form asks for",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Keep the result details from your earlier selection board visit with you. The form asks for:"
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "CPSS/PABT batch number;"
                  }
                ],
                [
                  {
                    "text": "date of passing, in DD-MM-YYYY format;"
                  }
                ],
                [
                  {
                    "text": "your chest number at that selection board;"
                  }
                ],
                [
                  {
                    "text": "the Air Force Selection Board where you took the test."
                  }
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "kind": "prose",
      "id": "what-is-cpss-and-pabt",
      "heading": "What are CPSS and PABT?",
      "concepts": [
        {
          "id": "what-is-cpss-and-pabt-intro",
          "title": "What are CPSS and PABT?",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "CPSS is the Air Force's test of aptitude for flying. It is given at the Air Force Selection Board to candidates recommended for the Flying Branch, so you do not take it before the written exam or before the interview."
                }
              ]
            },
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "PABT was the earlier pilot aptitude test. Older results still count, which is why forms and notifications write CPSS/PABT together."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "kind": "prose",
      "id": "one-attempt-rule",
      "heading": "Can you take CPSS again?",
      "concepts": [
        {
          "id": "one-attempt-rule-intro",
          "title": "Can you take CPSS again?",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "No. The Air Force describes CPSS as a once-in-a-lifetime test. For NDA, UPSC states that the grade from your first test applies to every later Air Force Selection Board interview."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "kind": "prose",
      "id": "nda-rules-2027",
      "heading": "CPSS rules for NDA (I) 2027",
      "concepts": [
        {
          "id": "nda-rules-2027-intro",
          "title": "CPSS rules for NDA (I) 2027",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "The NDA rules differ from AFCAT in one important way: failing CPSS closes flying, but not every Air Force route."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Candidates who choose the Air Force and clear the SSB take CPSS if they are willing, after giving an undertaking."
                  }
                ],
                [
                  {
                    "text": "Candidates who fail CPSS cannot apply for the Flying Branch, General Duties (Pilot) or Naval Air Arm."
                  }
                ],
                [
                  {
                    "text": "Candidates who failed CPSS/PABT earlier can be considered for Air Force Ground Duty branches if they state their willingness in the exam form."
                  }
                ],
                [
                  {
                    "text": "Candidates not tested because they habitually wear glasses can also be considered for Ground Duty if willing."
                  }
                ]
              ]
            },
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Read the notification for your own cycle before you fill in service preferences, because these rules can change."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "kind": "prose",
      "id": "how-to-prepare",
      "heading": "How to prepare for CPSS",
      "concepts": [
        {
          "id": "how-to-prepare-intro",
          "title": "How to prepare for CPSS",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "The Air Force does not publish a scoring formula or pass mark for CPSS, so treat any claimed cut-off as unofficial. What you can control:"
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "read the call-up instructions carefully;"
                  }
                ],
                [
                  {
                    "text": "arrive rested, and listen to each instruction before you start;"
                  }
                ],
                [
                  {
                    "text": "be comfortable using a computer and following on-screen instructions;"
                  }
                ],
                [
                  {
                    "text": "treat commercial CPSS or PABT simulators as practice aids, not as copies of the real test."
                  }
                ]
              ]
            }
          ]
        }
      ]
    }
  ],
  "relatedLinks": [
    {
      "label": "Air Force Wing",
      "url": "/nda/wings/air-force",
      "relation": "related"
    },
    {
      "label": "SSB Interview Guide",
      "url": "/nda/ssb-interview",
      "relation": "related"
    },
    {
      "label": "Physical Standards",
      "url": "/nda/physical-standards",
      "relation": "related"
    },
    {
      "label": "NDA vs CDS vs AFCAT",
      "url": "/nda/nda-vs-cds-vs-afcat",
      "relation": "related"
    },
    {
      "label": "NDA Selection Process",
      "url": "/nda/selection-process",
      "relation": "related"
    }
  ],
  "sourceRefs": [
    "iaf-afcat-01-2027-notification",
    "upsc-nda-i-2027-notification",
    "iaf-afsb-testing"
  ],
  "sourceNote": "Form options and flying-branch rules come from the Indian Air Force. NDA rules come from UPSC.",
  "contributorPolicy": [
    "Author: UNASSIGNED",
    "Reviewer: UNASSIGNED",
    "Last Reviewed: pending human review",
    "Reviewer Type: Aviation / CPSS reviewer",
    "Evidence Required: Current UPSC and IAF terminology and eligibility consequences; frozen URL retained while visible copy uses CPSS.",
    "Current Evidence State: Official IAF source confirms CPSS terminology and once-in-a-lifetime rule; reviewer unassigned.",
    "Publication Blocker: Aviation/CPSS reviewer and current NDA-notification cross-check.",
    "Refresh Trigger: Every NDA notification cycle and any official CPSS policy change."
  ],
  "lastVerified": "24 December 2026",
  "seo": {
    "title": "CPSS/PABT Status Meaning in AFCAT Form: What to Select",
    "description": "CPSS/PABT status asks if you have taken the Air Force pilot aptitude test. First-time applicants select Not appeared. See each option and the NDA 2027 rules.",
    "ogType": "article"
  },
  "faqs": [
    {
      "question": "What does CPSS/PABT status mean in the AFCAT form?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "It asks whether you have taken the Air Force pilot aptitude test before, and whether you passed or failed. First-time applicants select Not appeared."
            }
          ]
        }
      ]
    },
    {
      "question": "I am applying for AFCAT for the first time. What should I select?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Select Not appeared, unless you have already taken CPSS or PABT through another entry such as NDA, CDS or NCC."
            }
          ]
        }
      ]
    },
    {
      "question": "Is CPSS the same as PABT?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "They serve the same purpose. CPSS is the current computerised test, and PABT is the older one it replaced."
            }
          ]
        }
      ]
    },
    {
      "question": "I failed CPSS. Can I still apply for AFCAT?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "You cannot apply for the Flying Branch. The restriction in the AFCAT notification is on the Flying Branch, so check the Ground Duty eligibility rules in the current notification."
            }
          ]
        }
      ]
    },
    {
      "question": "Do I need CPSS for Ground Duty?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "CPSS is given to candidates recommended for flying. It is not part of Ground Duty selection."
            }
          ]
        }
      ]
    }
  ]
};
