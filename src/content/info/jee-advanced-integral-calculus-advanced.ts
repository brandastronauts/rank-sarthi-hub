import type { InfoPageContent } from "../types";

/**
 * Original topic page: method table, three solved problems and practice with
 * answers. Topic list follows the official JEE (Advanced) 2026 syllabus PDF.
 */
export const jeeAdvancedIntegralCalculusAdvanced: InfoPageContent = {
  "url": "/jee/jee-advanced/integral-calculus-advanced",
  "platform": "jee",
  "slug": "jee-advanced/integral-calculus-advanced",
  "exam": "JEE Advanced 2026",
  "contentStatus": "draft",
  "title": "Integral Calculus for JEE Advanced: Methods and Solved Problems",
  "eyebrow": "JEE Advanced chapter",
  "intent": "Choose the right method for Integral Calculus questions, follow three solved problems and test yourself.",
  "answer": [
    {
      "type": "paragraph",
      "children": [
        {
          "text": "A definite integral in JEE Advanced usually looks impossible until you use a property. Before you try to find an antiderivative, replace x by a + b − x, check for odd or even symmetry, and look for a derivative hidden in the numerator."
        }
      ]
    },
    {
      "type": "paragraph",
      "children": [
        {
          "text": "The solved problems show the reflection property, a sum that turns into an integral, and an area that is easier to find along the y-axis."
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
          "title": "Integral Calculus topics in the 2026 syllabus",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Antiderivatives of standard functions"
                  }
                ],
                [
                  {
                    "text": "Integration by substitution, by parts and by partial fractions"
                  }
                ],
                [
                  {
                    "text": "Definite integral as the limit of a sum, and its properties"
                  }
                ],
                [
                  {
                    "text": "Fundamental theorem of integral calculus"
                  }
                ],
                [
                  {
                    "text": "Areas bounded by simple curves"
                  }
                ],
                [
                  {
                    "text": "First-order differential equations: separable, homogeneous and linear"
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
          "Limits a and b, awkward integrand",
          "Replace x by a + b − x and add the two forms",
          "The integrand exists on the whole interval"
        ],
        [
          "Limit of a long sum",
          "Write it as (1/n)Σf(r/n), then integrate",
          "r/n must run over a fixed interval"
        ],
        [
          "Integral with x in the limits",
          "Differentiate: f(upper) × upper′ − f(lower) × lower′",
          "f is continuous"
        ],
        [
          "[x] or |x| in the integrand",
          "Split at each point where the rule changes",
          "Include every break point"
        ],
        [
          "Area between curves",
          "Integrate right − left in y, or top − bottom in x",
          "Choose the direction with fewer pieces"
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
          "title": "1. The reflection property",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Evaluate the integral of x sin x/(1 + cos²x) from 0 to π."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Call it I. Replace x by π − x. Then sin x and cos²x stay the same, and x becomes π − x."
                  }
                ],
                [
                  {
                    "text": "Add the two forms: 2I = π∫₀^π sin x/(1 + cos²x) dx."
                  }
                ],
                [
                  {
                    "text": "Put u = cos x. The integral becomes ∫₋₁¹ du/(1 + u²) = π/2."
                  }
                ],
                [
                  {
                    "text": "2I = π²/2, so I = π²/4 ≈ 2.47."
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
                  "text": "The property removes the factor x, which is what blocked a direct substitution. It works because everything else is unchanged by x → π − x."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-2",
          "title": "2. A sum that is really an integral",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Find the limit, as n → ∞, of the sum of n/(n² + r²) for r = 1 to n."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Divide top and bottom by n²: each term is (1/n) × 1/(1 + (r/n)²)."
                  }
                ],
                [
                  {
                    "text": "This is a Riemann sum for f(x) = 1/(1 + x²) with x = r/n."
                  }
                ],
                [
                  {
                    "text": "As r goes from 1 to n, x goes from 0 to 1."
                  }
                ],
                [
                  {
                    "text": "The limit is ∫₀¹ dx/(1 + x²) = π/4."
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
                  "text": "If the sum ran up to 2n, the upper limit would be 2. Always read the limits from r/n."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-3",
          "title": "3. Area along the y-axis",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Find the area enclosed by y² = 4x and y = 2x − 4."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Write both as x in terms of y: x = y²/4 and x = (y + 4)/2."
                  }
                ],
                [
                  {
                    "text": "They meet when y² = 2y + 8, so y = −2 and y = 4."
                  }
                ],
                [
                  {
                    "text": "The line is to the right, so area = ∫₋₂⁴ [(y + 4)/2 − y²/4] dy."
                  }
                ],
                [
                  {
                    "text": "This is [y²/4 + 2y − y³/12] from −2 to 4 = 20/3 + 7/3 = 9 square units."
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
                  "text": "In x you would have to split the region at x = 1, where the lower boundary changes from the parabola to the line."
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
          "title": "Common mistakes in Integral Calculus",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Changing the variable but not the limits."
                  }
                ],
                [
                  {
                    "text": "Taking an integral below the axis as a positive area."
                  }
                ],
                [
                  {
                    "text": "Using the fundamental theorem across a point where the function blows up. The integral of 1/x² from −1 to 1 is not −2."
                  }
                ],
                [
                  {
                    "text": "Leaving out the constant of integration in a differential equation until the last line."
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
          "Evaluate ∫₀² [x²] dx, where [ ] is the greatest integer function.",
          "5 − √2 − √3",
          "Split at 1, √2 and √3"
        ],
        [
          "F(x) = ∫ sin√t dt from 0 to x². Find the limit of F(x)/x³ as x → 0⁺.",
          "2/3",
          "F′(x) = 2x sin x"
        ],
        [
          "Solve dy/dx + y/x = x² with y(1) = 1, x > 0.",
          "y = x³/4 + 3/(4x)",
          "The integrating factor is x"
        ],
        [
          "Find ∫ dx/[x(x⁴ + 1)] for x > 0.",
          "¼ ln[x⁴/(x⁴ + 1)] + C",
          "Multiply top and bottom by x³"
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
      "label": "JEE Mathematics: Integration",
      "url": "/jee/mathematics/integration",
      "relation": "related"
    },
    {
      "label": "JEE Mathematics: Definite Integrals",
      "url": "/jee/mathematics/definite-integrals",
      "relation": "related"
    },
    {
      "label": "Calculus for JEE Advanced",
      "url": "/jee/jee-advanced/calculus-advanced",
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
    "title": "Integral Calculus for JEE Advanced: Solved Problems",
    "description": "Use the reflection property, turn a sum into an integral and find an area along the y-axis. Solved for JEE Advanced with practice answers.",
    "ogType": "article"
  },
  "faqs": [
    {
      "question": "Which property of definite integrals should I try first?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Try replacing x by a + b − x. If the limits are −a and a, check whether the function is odd or even, because an odd function gives zero at once."
            }
          ]
        }
      ]
    },
    {
      "question": "How do I choose between dx and dy for an area?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Sketch the region. Draw a vertical strip and a horizontal strip, and choose the one whose ends stay on the same two curves through the whole region."
            }
          ]
        }
      ]
    }
  ]
};
