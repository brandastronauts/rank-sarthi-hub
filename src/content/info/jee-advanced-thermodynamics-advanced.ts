import type { InfoPageContent } from "../types";

/**
 * Original topic page: method table, three solved problems and practice with
 * answers. Topic list follows the official JEE (Advanced) 2026 syllabus PDF.
 */
export const jeeAdvancedThermodynamicsAdvanced: InfoPageContent = {
  "url": "/jee/jee-advanced/thermodynamics-advanced",
  "platform": "jee",
  "slug": "jee-advanced/thermodynamics-advanced",
  "exam": "JEE Advanced 2026",
  "contentStatus": "draft",
  "title": "Thermodynamics for JEE Advanced: Methods and Solved Problems",
  "eyebrow": "JEE Advanced chapter",
  "intent": "Choose the right method for Thermodynamics questions, follow three solved problems and test yourself.",
  "answer": [
    {
      "type": "paragraph",
      "children": [
        {
          "text": "This page covers the Physics part of thermodynamics and heat for JEE Advanced. Most of the harder questions use a graph or a process that is not one of the four standard ones, so you need the first law and PV = nRT more than a list of formulas."
        }
      ]
    },
    {
      "type": "paragraph",
      "children": [
        {
          "text": "Here ΔU = Q − W, where W is the work done by the gas. The solved problems cover a cycle, a straight-line process and a comparison of two expansions."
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
          "title": "Thermodynamics topics in the 2026 syllabus",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Thermal expansion, calorimetry and latent heat"
                  }
                ],
                [
                  {
                    "text": "Conduction in one dimension, convection, radiation and Newton’s law of cooling"
                  }
                ],
                [
                  {
                    "text": "Ideal gases, Cv and Cp for monatomic and diatomic gases"
                  }
                ],
                [
                  {
                    "text": "First law, isothermal and adiabatic processes"
                  }
                ],
                [
                  {
                    "text": "Second law, reversible and irreversible processes, Carnot engine"
                  }
                ],
                [
                  {
                    "text": "Blackbody radiation, Kirchhoff’s, Wien’s and Stefan’s laws"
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
          "Closed cycle on a P–V graph",
          "Work = enclosed area; add Q only for steps where heat enters",
          "Clockwise cycle for an engine"
        ],
        [
          "Process given as P in terms of V",
          "Substitute in PV = nRT and differentiate for maximum T",
          "Fixed amount of gas"
        ],
        [
          "Sudden or free expansion",
          "First law only",
          "PV^γ = constant holds only for a reversible adiabatic process"
        ],
        [
          "Rods joined end to end",
          "Equal heat current, like resistors in series",
          "Steady state and no loss from the sides"
        ],
        [
          "Mixture of gases",
          "Average Cv by moles, then Cp = Cv + R",
          "Never average γ directly"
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
          "title": "1. Efficiency of a rectangular cycle",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "One mole of a monatomic ideal gas goes round the cycle A(P₀, V₀) → B(2P₀, V₀) → C(2P₀, 2V₀) → D(P₀, 2V₀) → A. Find the efficiency."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Net work is the area of the rectangle: P₀V₀."
                  }
                ],
                [
                  {
                    "text": "A → B, constant volume: Q = (3/2)Δ(PV) = 1.5P₀V₀. Heat enters."
                  }
                ],
                [
                  {
                    "text": "B → C, constant pressure: Q = (5/2)Δ(PV) = (5/2)(4 − 2)P₀V₀ = 5P₀V₀. Heat enters."
                  }
                ],
                [
                  {
                    "text": "C → D and D → A both give out heat. So Q(in) = 6.5P₀V₀ and efficiency = 1/6.5 = 2/13 ≈ 15.4%."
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
                  "text": "Dividing by net heat instead of heat absorbed always gives 100%. The temperatures run from T to 4T, so the Carnot limit is 75%, and 15.4% is safely below it."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-2",
          "title": "2. Highest temperature on a straight-line process",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "One mole of an ideal gas follows P = P₀ − bV, where P₀ and b are positive constants. Find the highest temperature it reaches."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Use PV = RT: T = (P₀V − bV²)/R."
                  }
                ],
                [
                  {
                    "text": "dT/dV = (P₀ − 2bV)/R = 0 gives V = P₀/(2b)."
                  }
                ],
                [
                  {
                    "text": "The pressure there is P₀/2."
                  }
                ],
                [
                  {
                    "text": "T(max) = P₀²/(4bR)."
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
                  "text": "The point of highest temperature is not the point where heat stops entering. Heat keeps entering beyond it, until the line touches an adiabatic curve."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-3",
          "title": "3. Two ways to double the volume",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "A diatomic ideal gas at 300 K doubles its volume (a) by reversible adiabatic expansion, (b) by free expansion into a vacuum in an insulated box. Find the final temperature in each case."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "(a) TV^(γ−1) is constant, with γ = 1.4. T = 300 × 2^(−0.4) ≈ 227 K."
                  }
                ],
                [
                  {
                    "text": "(b) No heat enters and no work is done, so ΔU = 0."
                  }
                ],
                [
                  {
                    "text": "For an ideal gas U depends only on T, so T stays at 300 K."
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
                  "text": "Both expansions are adiabatic, since Q = 0 in each. Only the reversible one obeys TV^(γ−1) = constant."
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
          "title": "Common mistakes in Thermodynamics",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Using PV^γ = constant for a sudden or free expansion."
                  }
                ],
                [
                  {
                    "text": "Mixing the two sign conventions. Physics here uses W done by the gas; many Chemistry books use work done on the gas."
                  }
                ],
                [
                  {
                    "text": "Putting Celsius temperatures into gas laws, Carnot efficiency or Stefan’s law."
                  }
                ],
                [
                  {
                    "text": "Calling the slope of a P–V curve the same for isothermal and adiabatic processes. The adiabatic curve is steeper by a factor γ."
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
          "Two equal-sized rods of conductivity k and 2k are joined in series. The free end of the k rod is at 100 °C and the other end is at 0 °C. Find the junction temperature.",
          "33.3 °C",
          "k(100 − T) = 2kT"
        ],
        [
          "A Carnot engine works between 500 K and 300 K and absorbs 1000 J. How much work does it do?",
          "400 J",
          "Efficiency = 1 − 300/500 = 0.4"
        ],
        [
          "A blackbody sphere’s radius is halved and its absolute temperature is doubled. By what factor does its radiated power change?",
          "4",
          "Power ∝ r²T⁴ = ¼ × 16"
        ],
        [
          "2 mol of helium is mixed with 1 mol of nitrogen. Find γ of the mixture.",
          "17/11 ≈ 1.55",
          "Cv = (2 × 1.5R + 2.5R)/3 = 11R/6"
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
      "label": "JEE Physics: Thermodynamics",
      "url": "/jee/physics/thermodynamics",
      "relation": "related"
    },
    {
      "label": "JEE Physics: Thermal Properties",
      "url": "/jee/physics/thermal-properties",
      "relation": "related"
    },
    {
      "label": "Mechanics for JEE Advanced",
      "url": "/jee/jee-advanced/mechanics-advanced",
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
    "title": "Thermodynamics for JEE Advanced: Solved Problems",
    "description": "Solve cycle efficiency, a straight-line P–V process and free expansion for JEE Advanced Physics, with a method table and practice answers.",
    "ogType": "article"
  },
  "faqs": [
    {
      "question": "Is chemical thermodynamics on this page?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "No. Enthalpy, entropy and Gibbs energy are in the Chemistry syllabus. This page covers the Physics topics: heat, gases, the laws of thermodynamics and radiation."
            }
          ]
        }
      ]
    },
    {
      "question": "How do I find where heat changes sign in a process?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Write dQ = nCv dT + P dV in terms of V only, then find where dQ/dV is zero. At that point the process curve touches an adiabatic curve."
            }
          ]
        }
      ]
    }
  ]
};
