import type { InfoPageContent } from "../types";

/**
 * Original topic page: method table, three solved problems and practice with
 * answers. Topic list follows the official JEE (Advanced) 2026 syllabus PDF.
 */
export const jeeAdvancedComplexNumbersAdvanced: InfoPageContent = {
  "url": "/jee/jee-advanced/complex-numbers-advanced",
  "platform": "jee",
  "slug": "jee-advanced/complex-numbers-advanced",
  "exam": "JEE Advanced 2026",
  "contentStatus": "draft",
  "title": "Complex Numbers for JEE Advanced: Methods and Solved Problems",
  "eyebrow": "JEE Advanced chapter",
  "intent": "Choose the right method for Complex Numbers questions, follow three solved problems and test yourself.",
  "answer": [
    {
      "type": "paragraph",
      "children": [
        {
          "text": "You can read a complex number as a point, as a vector or as a rotation. JEE Advanced questions are often long in algebra and short in geometry, so draw the picture before you put z = x + iy."
        }
      ]
    },
    {
      "type": "paragraph",
      "children": [
        {
          "text": "The solved problems cover a locus, the greatest and least value of |z|, and the cube roots of unity. The practice set also includes quadratic equations."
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
          "title": "Complex Numbers topics in the 2026 syllabus",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Conjugate, modulus, argument and polar form"
                  }
                ],
                [
                  {
                    "text": "Triangle inequality"
                  }
                ],
                [
                  {
                    "text": "Cube roots of unity"
                  }
                ],
                [
                  {
                    "text": "Geometric interpretation of complex numbers"
                  }
                ],
                [
                  {
                    "text": "Quadratic equations with real coefficients"
                  }
                ],
                [
                  {
                    "text": "Relations between roots and coefficients, and symmetric functions of roots"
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
          "|z − a| = k|z − b|, k ≠ 1",
          "It is a circle. Square both sides to find it",
          "k > 0. For k = 1 it is the perpendicular bisector"
        ],
        [
          "Greatest or least |z|",
          "Distance from the origin to the centre, plus or minus the radius",
          "For the least value, the origin is outside the circle"
        ],
        [
          "Rotation by an angle θ",
          "Multiply by cosθ + i sinθ",
          "Rotation is about the origin; shift first if it is not"
        ],
        [
          "Powers of ω",
          "Use 1 + ω + ω² = 0 and ω³ = 1",
          "ω is not equal to 1"
        ],
        [
          "“Purely real” or “purely imaginary”",
          "Use w = w̄ or w = −w̄",
          "w is defined; for imaginary, check that w ≠ 0"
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
          "title": "1. A locus",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Find the curve given by |z − 1| = 2|z + 1|."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Put z = x + iy and square: (x − 1)² + y² = 4[(x + 1)² + y²]."
                  }
                ],
                [
                  {
                    "text": "Simplify: 3x² + 3y² + 10x + 3 = 0."
                  }
                ],
                [
                  {
                    "text": "Divide by 3 and complete the square: (x + 5/3)² + y² = 25/9 − 1 = 16/9."
                  }
                ],
                [
                  {
                    "text": "It is a circle with centre −5/3 and radius 4/3."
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
                  "text": "The circle cuts the real axis at −3 and −1/3. Check −3: |−4| = 4 and 2|−2| = 4. The curve lies around −1, which is the nearer point."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-2",
          "title": "2. Greatest and least modulus",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "If |z − 3 − 4i| = 2, find the greatest and least values of |z|, and the z that gives the greatest."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "z lies on a circle with centre 3 + 4i and radius 2. The centre is 5 units from the origin."
                  }
                ],
                [
                  {
                    "text": "The greatest |z| is 5 + 2 = 7 and the least is 5 − 2 = 3."
                  }
                ],
                [
                  {
                    "text": "Both lie on the line from the origin through the centre."
                  }
                ],
                [
                  {
                    "text": "The greatest is at z = 7 × (3 + 4i)/5 = (21 + 28i)/5."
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
                  "text": "This is the triangle inequality in a picture. If the radius were 6, the origin would be inside the circle and the least value would be 6 − 5 = 1."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-3",
          "title": "3. Cube roots of unity",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "If ω is a complex cube root of unity, find (1 − ω + ω²)⁵ + (1 + ω − ω²)⁵."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "1 + ω² = −ω, so the first bracket is −2ω."
                  }
                ],
                [
                  {
                    "text": "1 + ω = −ω², so the second bracket is −2ω²."
                  }
                ],
                [
                  {
                    "text": "The sum is −32ω⁵ − 32ω¹⁰ = −32(ω² + ω)."
                  }
                ],
                [
                  {
                    "text": "ω² + ω = −1, so the value is 32."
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
                  "text": "The two terms are conjugates of each other, so the answer had to be real."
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
          "title": "Common mistakes in Complex Numbers",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Writing arg z = tan⁻¹(y/x) in every quadrant."
                  }
                ],
                [
                  {
                    "text": "Writing √a√b = √(ab) when both a and b are negative."
                  }
                ],
                [
                  {
                    "text": "Assuming complex roots come in conjugate pairs when the coefficients are not real."
                  }
                ],
                [
                  {
                    "text": "Comparing complex numbers with < or >. Only their moduli can be compared."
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
          "2 + 3i is a root of x² + px + q = 0, with p and q real. Find p and q.",
          "p = −4, q = 13",
          "The other root is 2 − 3i"
        ],
        [
          "α and β are the roots of x² − 5x + 3 = 0. Find α³ + β³.",
          "80",
          "5³ − 3 × 3 × 5"
        ],
        [
          "Find the principal argument of (1 + i)/(1 − √3i).",
          "105° (7π/12)",
          "45° − (−60°)"
        ],
        [
          "Find the area of the triangle with vertices z, iz and z + iz.",
          "½|z|²",
          "The three points and the origin form a square"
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
      "label": "JEE Mathematics: Complex Numbers",
      "url": "/jee/mathematics/complex-numbers",
      "relation": "related"
    },
    {
      "label": "JEE Mathematics: Quadratic Equations",
      "url": "/jee/mathematics/quadratic-equations",
      "relation": "related"
    },
    {
      "label": "Coordinate Geometry for JEE Advanced",
      "url": "/jee/jee-advanced/coordinate-geometry-advanced",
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
    "title": "Complex Numbers for JEE Advanced: Solved Problems",
    "description": "A locus, the greatest and least |z| and cube roots of unity, solved with geometry for JEE Advanced. Includes practice questions and answers.",
    "ogType": "article"
  },
  "faqs": [
    {
      "question": "When should I avoid z = x + iy?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Avoid it when the question is about distances, angles or rotation. Use it when you need the equation of a curve, as in a locus problem."
            }
          ]
        }
      ]
    },
    {
      "question": "What is the quickest way to find the range of |z|?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Find the centre and radius of the circle and measure the centre’s distance from the origin. Add and subtract the radius, and check whether the origin is inside the circle."
            }
          ]
        }
      ]
    }
  ]
};
