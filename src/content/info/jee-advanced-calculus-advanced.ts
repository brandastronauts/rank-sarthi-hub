import type { InfoPageContent } from "../types";

/**
 * Original topic page: method table, three solved problems and practice with
 * answers. Topic list follows the official JEE (Advanced) 2026 syllabus PDF.
 */
export const jeeAdvancedCalculusAdvanced: InfoPageContent = {
  "url": "/jee/jee-advanced/calculus-advanced",
  "platform": "jee",
  "slug": "jee-advanced/calculus-advanced",
  "exam": "JEE Advanced 2026",
  "contentStatus": "draft",
  "title": "Calculus for JEE Advanced: Methods and Solved Problems",
  "eyebrow": "JEE Advanced chapter",
  "intent": "Choose the right method for Calculus questions, follow three solved problems and test yourself.",
  "answer": [
    {
      "type": "paragraph",
      "children": [
        {
          "text": "This page covers the differential side of calculus for JEE Advanced: limits, continuity, derivatives, mean value theorems and maxima and minima. Integration has its own Integral Calculus page, linked below."
        }
      ]
    },
    {
      "type": "paragraph",
      "children": [
        {
          "text": "The harder questions rarely ask you to differentiate something long. They ask what a derivative tells you: how many roots an equation has, whether a point exists, or where a function changes direction."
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
          "title": "Calculus topics in the 2026 syllabus",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Limits, L’Hôpital’s rule and continuity, including composite functions"
                  }
                ],
                [
                  {
                    "text": "Intermediate value property"
                  }
                ],
                [
                  {
                    "text": "Derivatives of standard, inverse, composite and implicit functions"
                  }
                ],
                [
                  {
                    "text": "Tangents, normals, increasing and decreasing functions"
                  }
                ],
                [
                  {
                    "text": "Maxima and minima"
                  }
                ],
                [
                  {
                    "text": "Rolle’s theorem and Lagrange’s mean value theorem"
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
          "Limit with unknown constants",
          "Expand near the point and cancel the lower powers",
          "The limit must be finite"
        ],
        [
          "Number of real roots",
          "Find turning points and compare the signs of the values there",
          "The function is continuous"
        ],
        [
          "“Show that some c exists”",
          "Build a helper function and use Rolle’s theorem",
          "Continuous on [a, b], differentiable on (a, b), equal end values"
        ],
        [
          "Absolute values or [x]",
          "Split the domain, then check each joining point",
          "Test left and right derivatives separately"
        ],
        [
          "Compare two numbers such as eᵖ and pᵉ",
          "Study one function, such as (ln x)/x, and see where it increases",
          "Both numbers lie in the part you studied"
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
          "title": "1. Finding constants from a limit",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Find a and b so that the limit of (sin x + ax + bx³)/x⁵ as x → 0 is finite. Find the limit."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Near 0, sin x = x − x³/6 + x⁵/120 − …"
                  }
                ],
                [
                  {
                    "text": "The numerator is (1 + a)x + (b − 1/6)x³ + x⁵/120 − …"
                  }
                ],
                [
                  {
                    "text": "For a finite limit the x and x³ terms must vanish, so a = −1 and b = 1/6."
                  }
                ],
                [
                  {
                    "text": "The limit is 1/120."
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
                  "text": "L’Hôpital’s rule also works, but it needs five rounds, and you must confirm the 0/0 form each time to find a and b."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-2",
          "title": "2. Counting real roots",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "For which values of k does x³ − 3x + k = 0 have three different real roots?"
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Let f(x) = x³ − 3x + k. Then f′(x) = 3(x² − 1), which is zero at x = −1 and x = 1."
                  }
                ],
                [
                  {
                    "text": "The local maximum is f(−1) = k + 2. The local minimum is f(1) = k − 2."
                  }
                ],
                [
                  {
                    "text": "A cubic has three different real roots only when these two values have opposite signs."
                  }
                ],
                [
                  {
                    "text": "(k + 2)(k − 2) < 0, so −2 < k < 2."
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
                  "text": "At k = ±2 the curve touches the x-axis. There are then only two different roots, one of them repeated, so the end points are not included."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-3",
          "title": "3. Proving that a point exists",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "f is differentiable on [0, 1] with f(0) = 0 and f(1) = 1. Show that f′(c) = 2c for some c in (0, 1)."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Write the condition as f′(c) − 2c = 0. This is the derivative of g(x) = f(x) − x²."
                  }
                ],
                [
                  {
                    "text": "g is continuous on [0, 1] and differentiable on (0, 1), because f and x² are."
                  }
                ],
                [
                  {
                    "text": "g(0) = 0 and g(1) = 1 − 1 = 0."
                  }
                ],
                [
                  {
                    "text": "By Rolle’s theorem, g′(c) = 0 for some c in (0, 1), so f′(c) = 2c."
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
                  "text": "Integrate the condition you want to prove. That gives you the helper function almost every time."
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
          "title": "Common mistakes in Calculus",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Using L’Hôpital’s rule when the form is not 0/0 or ∞/∞."
                  }
                ],
                [
                  {
                    "text": "Calling every point with f′(x) = 0 a maximum or minimum. For x³ at 0 it is neither."
                  }
                ],
                [
                  {
                    "text": "Forgetting end points and points where f′ does not exist when finding the greatest value."
                  }
                ],
                [
                  {
                    "text": "Assuming a continuous function is differentiable."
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
          "Find k so that f(x) = (1 − cos 2x)/x² for x ≠ 0, f(0) = k, is continuous at 0.",
          "2",
          "1 − cos 2x = 2 sin²x"
        ],
        [
          "Which is larger, e^π or π^e?",
          "e^π",
          "(ln x)/x has its maximum at x = e"
        ],
        [
          "Find dy/dx at (1, 2) on x² + xy + y² = 7.",
          "−4/5",
          "y′ = −(2x + y)/(x + 2y)"
        ],
        [
          "Find the largest area of a rectangle inside a semicircle of radius R, with one side on the diameter.",
          "R²",
          "Take the corner at angle θ; area = R² sin 2θ"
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
      "label": "JEE Mathematics: Calculus",
      "url": "/jee/mathematics/calculus",
      "relation": "related"
    },
    {
      "label": "JEE Mathematics: Limits Continuity",
      "url": "/jee/mathematics/limits-continuity",
      "relation": "related"
    },
    {
      "label": "Integral Calculus for JEE Advanced",
      "url": "/jee/jee-advanced/integral-calculus-advanced",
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
    "title": "Calculus for JEE Advanced: Solved Problems | Rank Sarthi",
    "description": "Limits with unknown constants, counting real roots and Rolle’s theorem proofs, solved step by step for JEE Advanced with practice answers.",
    "ogType": "article"
  },
  "faqs": [
    {
      "question": "Can I use series expansions in JEE Advanced?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "The answer is what matters in this paper, so a correct expansion is a safe way to work out a limit. The syllabus itself lists L’Hôpital’s rule, so practise both methods and use one to check the other."
            }
          ]
        }
      ]
    },
    {
      "question": "When is a point where f′ = 0 not an extremum?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "When f′ does not change sign there. Check the sign of f′ on both sides. This works even when the second derivative is zero."
            }
          ]
        }
      ]
    }
  ]
};
