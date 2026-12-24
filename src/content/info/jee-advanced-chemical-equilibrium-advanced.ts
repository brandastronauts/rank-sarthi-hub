import type { InfoPageContent } from "../types";

/**
 * Original topic page: method table, three solved problems and practice with
 * answers. Topic list follows the official JEE (Advanced) 2026 syllabus PDF.
 */
export const jeeAdvancedChemicalEquilibriumAdvanced: InfoPageContent = {
  "url": "/jee/jee-advanced/chemical-equilibrium-advanced",
  "platform": "jee",
  "slug": "jee-advanced/chemical-equilibrium-advanced",
  "exam": "JEE Advanced 2026",
  "contentStatus": "draft",
  "title": "Chemical Equilibrium for JEE Advanced: Methods and Solved Problems",
  "eyebrow": "JEE Advanced chapter",
  "intent": "Choose the right method for Chemical Equilibrium questions, follow three solved problems and test yourself.",
  "answer": [
    {
      "type": "paragraph",
      "children": [
        {
          "text": "In JEE Advanced, equilibrium questions test whether you can set up the right expression before you calculate. Compare Q with K to find the direction, write amounts in moles, then convert to pressure or concentration."
        }
      ]
    },
    {
      "type": "paragraph",
      "children": [
        {
          "text": "This page covers both chemical and ionic equilibrium, with solved problems on dissociation under pressure, a mixture that is not at equilibrium, and an acid during titration."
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
          "title": "Chemical Equilibrium topics in the 2026 syllabus",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Law of mass action, Kp, Kc and the reaction quotient"
                  }
                ],
                [
                  {
                    "text": "ΔG and ΔG° in equilibrium"
                  }
                ],
                [
                  {
                    "text": "Le Chatelier’s principle for concentration, temperature and pressure"
                  }
                ],
                [
                  {
                    "text": "pH, buffers and hydrolysis of salts"
                  }
                ],
                [
                  {
                    "text": "Solubility product and the common ion effect"
                  }
                ],
                [
                  {
                    "text": "Brønsted and Lewis acids and bases"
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
          "Mixture contains reactants and products",
          "Find Q first, then the direction",
          "Use the same units as for K"
        ],
        [
          "Gas dissociates and pressure is given",
          "Use degree of dissociation α and mole fractions",
          "Total moles change with α"
        ],
        [
          "Weak acid partly neutralised",
          "Henderson equation with moles",
          "Both the acid and its salt are present"
        ],
        [
          "Weak acid fully neutralised",
          "Hydrolysis of the salt",
          "Use the new, larger volume"
        ],
        [
          "Sparingly soluble salt with a common ion",
          "Put the common ion concentration into Ksp",
          "The solubility is much smaller than that concentration"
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
          "title": "1. Pressure and degree of dissociation",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "N₂O₄ ⇌ 2NO₂ is 50% dissociated at a total pressure of 1 bar. At the same temperature, what pressure makes it 25% dissociated?"
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "From 1 mole, the amounts are 1 − α and 2α. The total is 1 + α."
                  }
                ],
                [
                  {
                    "text": "Kp = [2αP/(1 + α)]² ÷ [(1 − α)P/(1 + α)] = 4α²P/(1 − α²)."
                  }
                ],
                [
                  {
                    "text": "With α = 0.5 and P = 1: Kp = 1/0.75 = 1.33."
                  }
                ],
                [
                  {
                    "text": "With α = 0.25: 1.33 = 0.25P/0.9375, so P = 5 bar."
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
                  "text": "Higher pressure favours the side with fewer gas molecules, so α should fall. It does. Kp has not changed, because the temperature is the same."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-2",
          "title": "2. A mixture that is not at equilibrium",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "For H₂ + I₂ ⇌ 2HI, Kc = 49. A 1 L vessel holds 1 mol of each of the three gases. Find the equilibrium amounts."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Q = 1²/(1 × 1) = 1, which is less than 49. The reaction goes forward."
                  }
                ],
                [
                  {
                    "text": "Let x mol of H₂ react. (1 + 2x)²/(1 − x)² = 49."
                  }
                ],
                [
                  {
                    "text": "Take the square root: (1 + 2x)/(1 − x) = 7, so x = 2/3."
                  }
                ],
                [
                  {
                    "text": "H₂ = I₂ = 0.33 mol and HI = 2.33 mol."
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
                  "text": "Check: (2.33/0.33)² = 49. Taking the square root works because both sides are perfect squares, so there is no need to solve a quadratic."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-3",
          "title": "3. Two points on one titration",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "100 mL of 0.2 M acetic acid (pKa = 4.74) is titrated with 0.2 M NaOH. Find the pH after adding (a) 50 mL, (b) 100 mL."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "(a) 20 mmol of acid meets 10 mmol of base. This leaves 10 mmol acid and 10 mmol salt."
                  }
                ],
                [
                  {
                    "text": "The mixture is a buffer: pH = 4.74 + log(10/10) = 4.74."
                  }
                ],
                [
                  {
                    "text": "(b) All 20 mmol is now salt, in 200 mL, so its concentration is 0.1 M."
                  }
                ],
                [
                  {
                    "text": "For a salt of a weak acid and strong base, pH = 7 + ½(pKa + log C) = 7 + ½(4.74 − 1) = 8.87."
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
                  "text": "The Henderson equation fails at (b), because there is no free acid left. Using 0.2 M instead of 0.1 M is the other usual slip."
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
          "title": "Common mistakes in Chemical Equilibrium",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Thinking that a catalyst or a change of pressure changes K. Only temperature does."
                  }
                ],
                [
                  {
                    "text": "Saying an inert gas always shifts equilibrium. At constant volume it has no effect."
                  }
                ],
                [
                  {
                    "text": "Leaving pure solids and liquids in the expression for K."
                  }
                ],
                [
                  {
                    "text": "Taking the pH of 10⁻⁸ M HCl as 8. Water’s own H⁺ cannot be ignored there."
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
          "Find ΔG° at 298 K for a reaction with K = 100.",
          "−11.4 kJ/mol",
          "−8.314 × 298 × ln 100"
        ],
        [
          "Ksp of AgCl is 1.8 × 10⁻¹⁰. Find its solubility in 0.1 M NaCl.",
          "1.8 × 10⁻⁹ M",
          "s × 0.1 = Ksp"
        ],
        [
          "PCl₅ ⇌ PCl₃ + Cl₂ is at equilibrium. Argon is added at constant pressure. What happens?",
          "More PCl₅ dissociates",
          "The volume grows, so partial pressures fall"
        ],
        [
          "Find the pH of 10⁻⁸ M HCl at 25 °C.",
          "6.98",
          "Solve [H⁺]² − 10⁻⁸[H⁺] − 10⁻¹⁴ = 0"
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
      "label": "JEE Chemistry: Equilibrium",
      "url": "/jee/chemistry/equilibrium",
      "relation": "related"
    },
    {
      "label": "JEE Chemistry: Ionic Equilibrium",
      "url": "/jee/chemistry/ionic-equilibrium",
      "relation": "related"
    },
    {
      "label": "Electrochemistry for JEE Advanced",
      "url": "/jee/jee-advanced/electrochemistry-advanced",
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
    "title": "Chemical Equilibrium for JEE Advanced: Solved Problems",
    "description": "Solve dissociation under pressure, a mixture not at equilibrium and titration pH for JEE Advanced, with a method table and practice answers.",
    "ogType": "article"
  },
  "faqs": [
    {
      "question": "When can I ignore x in (C − x)?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "When x is small compared with C. A common check is that x is under 5% of C. Work it out, test it, and solve the full quadratic if it fails."
            }
          ]
        }
      ]
    },
    {
      "question": "What is the difference between ΔG and ΔG° at equilibrium?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "At equilibrium ΔG is zero. ΔG° is a fixed value at a given temperature, equal to −RT ln K, and is zero only when K = 1."
            }
          ]
        }
      ]
    }
  ]
};
