import type { InfoPageContent } from "../types";

/**
 * Original topic page: method table, three solved problems and practice with
 * answers. Topic list follows the official JEE (Advanced) 2026 syllabus PDF.
 */
export const jeeAdvancedCoordinateGeometryAdvanced: InfoPageContent = {
  "url": "/jee/jee-advanced/coordinate-geometry-advanced",
  "platform": "jee",
  "slug": "jee-advanced/coordinate-geometry-advanced",
  "exam": "JEE Advanced 2026",
  "contentStatus": "draft",
  "title": "Coordinate Geometry for JEE Advanced: Methods and Solved Problems",
  "eyebrow": "JEE Advanced chapter",
  "intent": "Choose the right method for Coordinate Geometry questions, follow three solved problems and test yourself.",
  "answer": [
    {
      "type": "paragraph",
      "children": [
        {
          "text": "Coordinate geometry in JEE Advanced is about choosing the form of the curve that suits the question. The right parameter or the right standard result can turn a page of algebra into three lines."
        }
      ]
    },
    {
      "type": "paragraph",
      "children": [
        {
          "text": "The solved problems cover a locus on a parabola, a circle through two given points of intersection, and tangents to an ellipse."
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
          "title": "Coordinate Geometry topics in the 2026 syllabus",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Lines: forms, angles, distances, bisectors and concurrency"
                  }
                ],
                [
                  {
                    "text": "Centroid, orthocentre, incentre and circumcentre"
                  }
                ],
                [
                  {
                    "text": "Circles: tangent, normal, chord and intersections"
                  }
                ],
                [
                  {
                    "text": "Parabola, ellipse and hyperbola: foci, directrices and eccentricity"
                  }
                ],
                [
                  {
                    "text": "Tangents and normals to conics"
                  }
                ],
                [
                  {
                    "text": "Locus problems and shift of origin"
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
          "Midpoint of a chord is given",
          "T = S₁",
          "The curve is of second degree"
        ],
        [
          "Curve through the intersection of two curves",
          "S + λL = 0 or S₁ + λS₂ = 0",
          "The two curves really meet"
        ],
        [
          "Tangent with a known slope",
          "Condition on c: a/m, or ±√(a²m² + b²)",
          "The conic is in standard position"
        ],
        [
          "Chord or normal of a parabola",
          "Use the points (at², 2at)",
          "For a focal chord, t₁t₂ = −1"
        ],
        [
          "Two tangents at right angles",
          "Use the director circle or the directrix",
          "For a hyperbola it is real only if a > b"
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
          "title": "1. Midpoints of focal chords",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Find the locus of the midpoints of chords of y² = 4ax that pass through the focus."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Let the midpoint be (h, k). The chord with this midpoint is T = S₁: yk − 2a(x + h) = k² − 4ah."
                  }
                ],
                [
                  {
                    "text": "It passes through the focus (a, 0): −2a(a + h) = k² − 4ah."
                  }
                ],
                [
                  {
                    "text": "So k² = 2ah − 2a² = 2a(h − a)."
                  }
                ],
                [
                  {
                    "text": "The locus is y² = 2a(x − a)."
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
                  "text": "The locus is a parabola with its vertex at the focus and half the latus rectum. The vertex comes from the latus rectum itself, whose midpoint is the focus."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-2",
          "title": "2. Smallest circle through two points",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "The line x + y = 1 cuts the circle x² + y² = 9 at A and B. Find the smallest circle through A and B."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Every circle through A and B has the form x² + y² − 9 + λ(x + y − 1) = 0. Its centre is (−λ/2, −λ/2)."
                  }
                ],
                [
                  {
                    "text": "The smallest one has AB as its diameter, so the centre lies on x + y = 1."
                  }
                ],
                [
                  {
                    "text": "−λ = 1, so λ = −1."
                  }
                ],
                [
                  {
                    "text": "The circle is x² + y² − x − y − 8 = 0, with centre (½, ½) and radius √8.5."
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
                  "text": "Check: the distance from the origin to the line is 1/√2, so half of AB is √(9 − ½) = √8.5. You never have to find A and B."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-3",
          "title": "3. Tangents to an ellipse",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Find the tangents of slope 1 to x²/16 + y²/9 = 1 and the distance between them."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "The tangents are y = mx ± √(a²m² + b²)."
                  }
                ],
                [
                  {
                    "text": "With m = 1, a² = 16 and b² = 9, the constant is ±5."
                  }
                ],
                [
                  {
                    "text": "The tangents are y = x + 5 and y = x − 5."
                  }
                ],
                [
                  {
                    "text": "The distance is 10/√2 = 5√2."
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
                  "text": "Two tangents at right angles to each other meet on x² + y² = 25. The number 25 is a² + b² for this ellipse."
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
          "title": "Common mistakes in Coordinate Geometry",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Using T = 0 for a chord whose midpoint is given. That is the chord of contact or the tangent; the midpoint chord is T = S₁."
                  }
                ],
                [
                  {
                    "text": "Dividing by a variable and losing a line, such as the one through the origin."
                  }
                ],
                [
                  {
                    "text": "Leaving out vertical lines when you write y = mx + c."
                  }
                ],
                [
                  {
                    "text": "Giving a locus in h and k, or leaving out the part of the curve that cannot be reached."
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
          "Find the lines through (2, 3) with equal intercepts on the axes.",
          "x + y = 5 and 3x − 2y = 0",
          "The second has both intercepts zero"
        ],
        [
          "Find the length of the focal chord of y² = 4x with slope 1.",
          "8",
          "4a/sin²θ with θ = 45°"
        ],
        [
          "The normal to y² = 4x at (1, 2) meets the curve again. Where?",
          "(9, −6)",
          "t₂ = −t₁ − 2/t₁ = −3"
        ],
        [
          "Find the eccentricity and foci of x²/9 − y²/16 = 1.",
          "5/3 and (±5, 0)",
          "e² = 1 + 16/9"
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
      "label": "JEE Mathematics: Coordinate Geometry",
      "url": "/jee/mathematics/coordinate-geometry",
      "relation": "related"
    },
    {
      "label": "JEE Mathematics: Conic Sections",
      "url": "/jee/mathematics/conic-sections",
      "relation": "related"
    },
    {
      "label": "Vectors and 3D Geometry for JEE Advanced",
      "url": "/jee/jee-advanced/vectors-3d-advanced",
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
    "title": "Coordinate Geometry for JEE Advanced: Solved Problems",
    "description": "Focal chord midpoints, the smallest circle through two points and ellipse tangents, solved for JEE Advanced with practice answers.",
    "ogType": "article"
  },
  "faqs": [
    {
      "question": "Do I need to remember every tangent formula?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Remember the point form (T = 0), the slope form and the parametric point for each conic. You can derive the rest quickly from these."
            }
          ]
        }
      ]
    },
    {
      "question": "How do I check a locus?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Test one simple position of the moving point. For focal chords of a parabola, the latus rectum is easy: its midpoint is the focus, so the focus must satisfy your answer."
            }
          ]
        }
      ]
    }
  ]
};
