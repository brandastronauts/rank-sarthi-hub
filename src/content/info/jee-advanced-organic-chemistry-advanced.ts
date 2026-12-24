import type { InfoPageContent } from "../types";

/**
 * Original topic page: method table, three solved problems and practice with
 * answers. Topic list follows the official JEE (Advanced) 2026 syllabus PDF.
 */
export const jeeAdvancedOrganicChemistryAdvanced: InfoPageContent = {
  "url": "/jee/jee-advanced/organic-chemistry-advanced",
  "platform": "jee",
  "slug": "jee-advanced/organic-chemistry-advanced",
  "exam": "JEE Advanced 2026",
  "contentStatus": "draft",
  "title": "Organic Chemistry for JEE Advanced: Methods and Solved Problems",
  "eyebrow": "JEE Advanced chapter",
  "intent": "Choose the right method for Organic Chemistry questions, follow three solved problems and test yourself.",
  "answer": [
    {
      "type": "paragraph",
      "children": [
        {
          "text": "Organic chemistry in JEE Advanced rewards students who follow electrons, not students who memorise the longest reaction list. For each step, ask what the intermediate is, whether a more stable one is close by, and what the reagent does under those conditions."
        }
      ]
    },
    {
      "type": "paragraph",
      "children": [
        {
          "text": "The solved problems cover a rearrangement, finding a structure from test results, and planning the order of steps in a synthesis."
        }
      ]
    }
  ],
  "chips": [
    "Official 2026 syllabus scope",
    "3 solved problems"
  ],
  "meta": [
    {
      "label": "Exam",
      "value": "JEE Advanced"
    }
  ],
  "blocks": [
    {
      "kind": "prose",
      "id": "syllabus",
      "heading": "What the official syllabus covers",
      "concepts": [
        {
          "id": "syllabus-list",
          "title": "Organic Chemistry topics in the 2026 syllabus",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Electronic effects, acidity, basicity, aromaticity and reactive intermediates"
                  }
                ],
                [
                  {
                    "text": "Stereoisomers with up to two stereocentres"
                  }
                ],
                [
                  {
                    "text": "Alkanes, alkenes, alkynes and benzene"
                  }
                ],
                [
                  {
                    "text": "Alkyl halides, alcohols, ethers and phenols"
                  }
                ],
                [
                  {
                    "text": "Aldehydes, ketones, carboxylic acids and amines"
                  }
                ],
                [
                  {
                    "text": "Carbohydrates, amino acids, nucleic acids and polymers"
                  }
                ],
                [
                  {
                    "text": "Detection of elements and functional groups"
                  }
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "kind": "table",
      "id": "choose-method",
      "heading": "Which method fits the question?",
      "columns": [
        "What you see",
        "What to do",
        "Check first"
      ],
      "rows": [
        [
          "A carbocation forms",
          "Look for a hydride or alkyl shift to a more stable cation",
          "The step goes through a free carbocation, such as SN1, E1 or acid addition"
        ],
        [
          "Substitution or elimination",
          "Compare substrate, base strength, solvent and temperature",
          "Strong bulky bases and heat favour elimination"
        ],
        [
          "Molecular formula with test results",
          "Find the degree of unsaturation, then the functional group",
          "Each test must fit the final structure"
        ],
        [
          "Two groups on a benzene ring",
          "Decide which group must be there first to direct the second",
          "Friedel-Crafts reactions fail on strongly deactivated rings"
        ],
        [
          "Order of acidity",
          "Compare the stability of the conjugate bases",
          "Resonance usually matters more than the inductive effect"
        ]
      ]
    },
    {
      "kind": "prose",
      "id": "solved-problems",
      "heading": "Three solved problems",
      "concepts": [
        {
          "id": "solved-1",
          "title": "1. A rearrangement",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Predict the main product when 3-methylbutan-2-ol reacts with concentrated HBr."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Acid protonates the –OH group and water leaves. This gives a secondary carbocation at C2."
                  }
                ],
                [
                  {
                    "text": "The neighbouring C3 carries a hydrogen and two alkyl groups. A hydride shift from C3 to C2 gives a tertiary carbocation."
                  }
                ],
                [
                  {
                    "text": "Br⁻ attacks the tertiary carbon."
                  }
                ],
                [
                  {
                    "text": "The main product is 2-bromo-2-methylbutane."
                  }
                ]
              ],
              "ordered": true
            },
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Check your thinking. ",
                  "bold": true
                },
                {
                  "text": "Without the shift you would write 2-bromo-3-methylbutane. Check for a shift every time a carbocation has a more substituted neighbour."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-2",
          "title": "2. Finding a structure from tests",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Compound A, C₈H₈O, gives an orange precipitate with 2,4-DNP and a yellow precipitate with I₂/NaOH, but does not react with Tollens’ reagent. Reducing A gives B. Heating B with acid gives C, C₈H₈. Identify A, B and C."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Degree of unsaturation = (2 × 8 + 2 − 8)/2 = 5. A benzene ring uses 4 and a C=O uses 1."
                  }
                ],
                [
                  {
                    "text": "2,4-DNP shows a carbonyl group. No Tollens’ reaction means it is a ketone."
                  }
                ],
                [
                  {
                    "text": "The iodoform test shows a CH₃CO– group. So A is acetophenone, C₆H₅COCH₃."
                  }
                ],
                [
                  {
                    "text": "B is 1-phenylethanol and C is styrene, C₆H₅CH=CH₂."
                  }
                ]
              ],
              "ordered": true
            },
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Check your thinking. ",
                  "bold": true
                },
                {
                  "text": "B also gives a positive iodoform test, because it has a CH₃CH(OH)– group. This is a common follow-up question."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-3",
          "title": "3. Order of steps in a synthesis",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Starting from toluene, how would you make (a) 3-nitrobenzoic acid, (b) 4-nitrobenzoic acid?"
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "The –CH₃ group directs to ortho and para positions. The –COOH group directs to meta."
                  }
                ],
                [
                  {
                    "text": "(a) Oxidise first with KMnO₄ to get benzoic acid. Then nitrate to put –NO₂ at the meta position."
                  }
                ],
                [
                  {
                    "text": "(b) Nitrate first to get ortho- and para-nitrotoluene, and separate the para isomer. Then oxidise –CH₃ to –COOH."
                  }
                ]
              ],
              "ordered": true
            },
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Check your thinking. ",
                  "bold": true
                },
                {
                  "text": "The reagents are the same in both routes. Only the order changes, and that decides the product."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "kind": "prose",
      "id": "mistakes",
      "heading": "Mistakes that cost marks",
      "concepts": [
        {
          "id": "mistakes-list",
          "title": "Common mistakes in Organic Chemistry",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Using Markovnikov’s rule for HBr in the presence of peroxide. The effect works for HBr, not for HCl or HI."
                  }
                ],
                [
                  {
                    "text": "Trying SN2 on a tertiary halide."
                  }
                ],
                [
                  {
                    "text": "Running Friedel-Crafts alkylation on nitrobenzene or aniline."
                  }
                ],
                [
                  {
                    "text": "Forgetting that SN2 inverts the configuration, while SN1 gives mostly a racemic mixture."
                  }
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "kind": "table",
      "id": "practice",
      "heading": "Practice questions with answers",
      "intro": "Solve each question on paper before you read the answer.",
      "columns": [
        "Question",
        "Answer",
        "Key step"
      ],
      "rows": [
        [
          "Arrange in decreasing acidity: phenol, ethanol, acetic acid, 4-nitrophenol.",
          "Acetic acid > 4-nitrophenol > phenol > ethanol",
          "Compare how well each anion spreads its charge"
        ],
        [
          "(R)-2-bromooctane reacts with NaOH by SN2. Name the product.",
          "(S)-octan-2-ol",
          "Inversion, with the same priority order of groups"
        ],
        [
          "What forms when a mixture of benzaldehyde and formaldehyde is heated with concentrated NaOH?",
          "Benzyl alcohol and sodium formate",
          "Crossed Cannizzaro; formaldehyde is oxidised"
        ],
        [
          "How would you distinguish aniline from N-methylaniline?",
          "Carbylamine test",
          "Only the primary amine gives the foul-smelling isocyanide"
        ]
      ],
      "note": "These are original Rank Sarthi practice questions, not questions from an official paper."
    }
  ],
  "relatedLinks": [
    {
      "label": "JEE Advanced overview",
      "url": "/jee/jee-advanced",
      "relation": "up"
    },
    {
      "label": "JEE Advanced official syllabus",
      "url": "/jee/jee-advanced/syllabus",
      "relation": "related"
    },
    {
      "label": "JEE Advanced official papers",
      "url": "/jee/jee-advanced/previous-year-papers",
      "relation": "related"
    },
    {
      "label": "JEE Chemistry: Organic Basics",
      "url": "/jee/chemistry/organic-basics",
      "relation": "related"
    },
    {
      "label": "JEE Chemistry: Hydrocarbons",
      "url": "/jee/chemistry/hydrocarbons",
      "relation": "related"
    },
    {
      "label": "Coordination Chemistry for JEE Advanced",
      "url": "/jee/jee-advanced/coordination-chemistry-advanced",
      "relation": "related"
    }
  ],
  "sourceRefs": [
    "jee-advanced-syllabus",
    "jee-advanced-paper-archive"
  ],
  "sourceNote": "The topic list follows the official JEE (Advanced) 2026 syllabus. The practice questions are original.",
  "contributorPolicy": [
    "Written by: UNASSIGNED",
    "Academically reviewed by: UNASSIGNED",
    "Last reviewed: pending human review",
    "Sources checked: visible",
    "Reviewer requirement: JEE Advanced subject faculty"
  ],
  "lastVerified": "24 December 2026",
  "seo": {
    "title": "Organic Chemistry for JEE Advanced: Solved Problems",
    "description": "Follow the electrons: a rearrangement, a structure from test results and a synthesis order, solved for JEE Advanced with practice answers.",
    "ogType": "article"
  },
  "faqs": [
    {
      "question": "Do I need to memorise every named reaction?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Learn the reactions named in the syllabus, with reagent, conditions and product. Then group them by mechanism. Aldol, Cannizzaro and nucleophilic addition are easier to remember when you see what each reagent does to the carbonyl group."
            }
          ]
        }
      ]
    },
    {
      "question": "How do I choose between SN1, SN2, E1 and E2?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Look at the carbon first. Primary usually means SN2 and tertiary rules it out. Then look at the reagent: a strong base favours E2, and a weak nucleophile in a polar protic solvent favours SN1 with some E1."
            }
          ]
        }
      ]
    }
  ]
};
