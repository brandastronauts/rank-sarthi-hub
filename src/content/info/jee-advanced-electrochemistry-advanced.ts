import type { InfoPageContent } from "../types";

/**
 * Original topic page: method table, three solved problems and practice with
 * answers. Topic list follows the official JEE (Advanced) 2026 syllabus PDF.
 */
export const jeeAdvancedElectrochemistryAdvanced: InfoPageContent = {
  "url": "/jee/jee-advanced/electrochemistry-advanced",
  "platform": "jee",
  "slug": "jee-advanced/electrochemistry-advanced",
  "exam": "JEE Advanced 2026",
  "contentStatus": "draft",
  "title": "Electrochemistry for JEE Advanced: Methods and Solved Problems",
  "eyebrow": "JEE Advanced chapter",
  "intent": "Choose the right method for Electrochemistry questions, follow three solved problems and test yourself.",
  "answer": [
    {
      "type": "paragraph",
      "children": [
        {
          "text": "The idea that unlocks most JEE Advanced electrochemistry problems is that electrode potentials do not add, but Gibbs energies do. Multiply by the number of electrons before you combine half-reactions."
        }
      ]
    },
    {
      "type": "paragraph",
      "children": [
        {
          "text": "The solved problems cover the Nernst equation, combining potentials, and electrolysis with a pH change. All values are at 298 K, where 2.303RT/F = 0.0591 V."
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
          "title": "Electrochemistry topics in the 2026 syllabus",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Electrochemical cells and cell reactions"
                  }
                ],
                [
                  {
                    "text": "Standard electrode potentials, the electrochemical series and emf"
                  }
                ],
                [
                  {
                    "text": "Nernst equation and its relation to ΔG"
                  }
                ],
                [
                  {
                    "text": "Faraday’s laws of electrolysis"
                  }
                ],
                [
                  {
                    "text": "Specific, equivalent and molar conductance, Kohlrausch’s law"
                  }
                ],
                [
                  {
                    "text": "Batteries, fuel cells and corrosion"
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
          "Concentrations are not 1 M",
          "Nernst equation with Q from the full cell reaction",
          "n is the electrons in the balanced reaction"
        ],
        [
          "Unknown half-cell from two known ones",
          "Add nE° values, then divide by the new n",
          "The half-reactions add to the one you need"
        ],
        [
          "Current and time are given",
          "Moles of electrons = It/96500, then stoichiometry",
          "Assume 100% efficiency unless told otherwise"
        ],
        [
          "Weak electrolyte",
          "Find Λ°m by Kohlrausch’s law, then α = Λm/Λ°m",
          "Dilute solution"
        ],
        [
          "Find K or Ksp from potentials",
          "log K = nE°/0.0591",
          "Build a cell whose reaction is the one you need"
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
          "title": "1. Nernst equation for a Daniell cell",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Find the emf of Zn | Zn²⁺ (0.1 M) || Cu²⁺ (0.001 M) | Cu. E° of the cell is 1.10 V."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Cell reaction: Zn + Cu²⁺ → Zn²⁺ + Cu, with n = 2."
                  }
                ],
                [
                  {
                    "text": "Q = [Zn²⁺]/[Cu²⁺] = 0.1/0.001 = 100."
                  }
                ],
                [
                  {
                    "text": "E = 1.10 − (0.0591/2) log 100 = 1.10 − 0.0591 = 1.04 V."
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
                  "text": "There is a lot of product ion and little reactant ion, so the emf should be below 1.10 V. If you get 1.16 V, Q is upside down."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-2",
          "title": "2. Combining two electrode potentials",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "E°(Fe³⁺/Fe²⁺) = +0.77 V and E°(Fe²⁺/Fe) = −0.44 V. Find E°(Fe³⁺/Fe)."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Fe³⁺ + e⁻ → Fe²⁺ has ΔG° = −1 × F × 0.77."
                  }
                ],
                [
                  {
                    "text": "Fe²⁺ + 2e⁻ → Fe has ΔG° = −2 × F × (−0.44) = +0.88F."
                  }
                ],
                [
                  {
                    "text": "The sum is +0.11F for Fe³⁺ + 3e⁻ → Fe, and this equals −3FE°."
                  }
                ],
                [
                  {
                    "text": "E° = −0.11/3 ≈ −0.037 V."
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
                  "text": "Adding the potentials gives +0.33 V, which even has the wrong sign."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-3",
          "title": "3. Electrolysis and the change in pH",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "A current of 0.5 A passes for 1930 s through 500 mL of CuSO₄ solution with platinum electrodes. Find the copper deposited and the H⁺ formed."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Charge = 0.5 × 1930 = 965 C, which is 0.01 mol of electrons."
                  }
                ],
                [
                  {
                    "text": "Cathode: Cu²⁺ + 2e⁻ → Cu. This deposits 0.005 mol, or 0.32 g."
                  }
                ],
                [
                  {
                    "text": "Anode: 2H₂O → O₂ + 4H⁺ + 4e⁻. This gives 0.01 mol of H⁺."
                  }
                ],
                [
                  {
                    "text": "The added [H⁺] is 0.01/0.5 = 0.02 M. If you ignore HSO₄⁻ formation, the pH is about 1.7."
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
                  "text": "With copper electrodes, the anode dissolves instead of releasing oxygen, and the pH does not change. Always read what the electrodes are made of."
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
          "title": "Common mistakes in Electrochemistry",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Adding E° values when the number of electrons changes."
                  }
                ],
                [
                  {
                    "text": "Multiplying E° when you multiply a half-reaction. ΔG° scales, E° does not."
                  }
                ],
                [
                  {
                    "text": "Using natural log with 0.0591. That constant goes with log to base 10."
                  }
                ],
                [
                  {
                    "text": "Saying molar conductivity falls on dilution. Conductivity κ falls, but molar conductivity rises."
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
          "E°(Ag⁺/Ag) = 0.799 V and E°(AgCl/Ag) = 0.222 V. Find Ksp of AgCl.",
          "About 1.7 × 10⁻¹⁰",
          "log Ksp = (0.222 − 0.799)/0.0591 = −9.76"
        ],
        [
          "Λ° values are HCl 426, CH₃COONa 91 and NaCl 126 S cm² mol⁻¹. Find Λ° of acetic acid.",
          "391 S cm² mol⁻¹",
          "426 + 91 − 126"
        ],
        [
          "Find the potential of a hydrogen electrode at pH 3 with H₂ at 1 bar.",
          "−0.177 V",
          "E = −0.0591 × pH"
        ],
        [
          "Find ΔG° for a Daniell cell with E° = 1.10 V.",
          "−212 kJ/mol",
          "−2 × 96500 × 1.10"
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
      "label": "JEE Chemistry: Electrochemistry",
      "url": "/jee/chemistry/electrochemistry",
      "relation": "related"
    },
    {
      "label": "JEE Chemistry: Redox Reactions",
      "url": "/jee/chemistry/redox-reactions",
      "relation": "related"
    },
    {
      "label": "Chemical Equilibrium for JEE Advanced",
      "url": "/jee/jee-advanced/chemical-equilibrium-advanced",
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
    "title": "Electrochemistry for JEE Advanced: Solved Problems",
    "description": "Solve a Nernst equation, combine electrode potentials and find pH after electrolysis for JEE Advanced, with practice questions and answers.",
    "ogType": "article"
  },
  "faqs": [
    {
      "question": "Why does E° not change when I double the reaction?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "E° is energy per unit charge. Doubling the reaction doubles both the energy and the charge, so the ratio stays the same. ΔG° does double."
            }
          ]
        }
      ]
    },
    {
      "question": "Which reaction happens first at an electrode?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "At the cathode, usually the one with the higher reduction potential. At the anode, usually the one with the lower reduction potential. Overpotential can change this, as when concentrated NaCl gives chlorine instead of oxygen."
            }
          ]
        }
      ]
    }
  ]
};
