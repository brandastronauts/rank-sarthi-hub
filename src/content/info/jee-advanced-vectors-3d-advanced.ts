import type { InfoPageContent } from "../types";

/**
 * Original topic page: method table, three solved problems and practice with
 * answers. Topic list follows the official JEE (Advanced) 2026 syllabus PDF.
 */
export const jeeAdvancedVectors3dAdvanced: InfoPageContent = {
  "url": "/jee/jee-advanced/vectors-3d-advanced",
  "platform": "jee",
  "slug": "jee-advanced/vectors-3d-advanced",
  "exam": "JEE Advanced 2026",
  "contentStatus": "draft",
  "title": "Vectors and 3D Geometry for JEE Advanced: Methods and Solved Problems",
  "eyebrow": "JEE Advanced chapter",
  "intent": "Choose the right method for vectors and 3D geometry questions, follow three solved problems and test yourself.",
  "answer": [
    {
      "type": "paragraph",
      "children": [
        {
          "text": "Vectors and 3D geometry are the same topic in two notations. A dot product measures an angle or a projection, a cross product gives a normal or an area, and the scalar triple product gives a volume or tests whether things are coplanar."
        }
      ]
    },
    {
      "type": "paragraph",
      "children": [
        {
          "text": "The solved problems use each of these once: the distance between skew lines, the image of a point in a plane, and an equation built on the vector triple product."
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
          "title": "Vectors and 3D Geometry topics in the 2026 syllabus",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Addition, scalar multiplication, dot and cross products"
                  }
                ],
                [
                  {
                    "text": "Scalar and vector triple products and their geometric meaning"
                  }
                ],
                [
                  {
                    "text": "Direction cosines and direction ratios"
                  }
                ],
                [
                  {
                    "text": "Lines in space, skew lines and shortest distance"
                  }
                ],
                [
                  {
                    "text": "Planes, distance of a point from a plane, coplanar lines"
                  }
                ],
                [
                  {
                    "text": "Angles between lines, between planes, and between a line and a plane"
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
          "Two lines that do not meet",
          "Distance = |(a₂ − a₁)·(b₁ × b₂)| ÷ |b₁ × b₂|",
          "The lines are not parallel"
        ],
        [
          "Image or foot of a point",
          "Move along the plane’s normal by a parameter t",
          "The foot is halfway to the image"
        ],
        [
          "Are they coplanar?",
          "Set the scalar triple product to zero",
          "Use three vectors from a common point"
        ],
        [
          "Expression a × (b × c)",
          "Expand as (a·c)b − (a·b)c",
          "Mind the brackets; it is not associative"
        ],
        [
          "Line and plane",
          "sinθ = |b·n| ÷ (|b||n|)",
          "Use sine, because n is perpendicular to the plane"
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
          "title": "1. Shortest distance between skew lines",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Find the shortest distance between r = (1, 2, 3) + λ(2, 3, 4) and r = (2, 4, 5) + μ(3, 4, 5)."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "b₁ × b₂ = (3×5 − 4×4, 4×3 − 2×5, 2×4 − 3×3) = (−1, 2, −1). Its length is √6."
                  }
                ],
                [
                  {
                    "text": "a₂ − a₁ = (1, 2, 2)."
                  }
                ],
                [
                  {
                    "text": "The dot product is −1 + 4 − 2 = 1."
                  }
                ],
                [
                  {
                    "text": "Distance = 1/√6 ≈ 0.41."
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
                  "text": "The dot product is not zero, so the lines really are skew. If it were zero they would meet."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-2",
          "title": "2. Image of a point in a plane",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Find the image of (1, 3, 4) in the plane 2x − y + z + 3 = 0."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "A general point on the normal through (1, 3, 4) is (1 + 2t, 3 − t, 4 + t)."
                  }
                ],
                [
                  {
                    "text": "Put it in the plane: 2 + 4t − 3 + t + 4 + t + 3 = 0, so 6t + 6 = 0 and t = −1."
                  }
                ],
                [
                  {
                    "text": "This is the foot: (−1, 4, 3)."
                  }
                ],
                [
                  {
                    "text": "The image is at t = −2: (−3, 5, 2)."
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
                  "text": "Check: the midpoint of (1, 3, 4) and (−3, 5, 2) is (−1, 4, 3), and it lies on the plane."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-3",
          "title": "3. Using the vector triple product",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "a, b and c are unit vectors, b and c are not parallel, and a × (b × c) = (b + c)/√2. Find the angle between a and b."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Expand: (a·c)b − (a·b)c = b/√2 + c/√2."
                  }
                ],
                [
                  {
                    "text": "b and c are not parallel, so the coefficients must match."
                  }
                ],
                [
                  {
                    "text": "a·c = 1/√2 and a·b = −1/√2."
                  }
                ],
                [
                  {
                    "text": "The angle between a and b is 135°, and between a and c it is 45°."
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
                  "text": "The minus sign in the expansion is what makes the angle obtuse. You can match coefficients only because b and c are not parallel."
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
          "title": "Common mistakes in vectors and 3D geometry",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Using cosine for the angle between a line and a plane."
                  }
                ],
                [
                  {
                    "text": "Cancelling a in a·b = a·c. It only means a is perpendicular to b − c, or one of them is zero."
                  }
                ],
                [
                  {
                    "text": "Using direction ratios as direction cosines without dividing by the length."
                  }
                ],
                [
                  {
                    "text": "Using the skew-line formula for parallel lines, where the cross product is zero."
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
          "Find λ so that (1, 1, 1), (1, 2, 3) and (λ, 1, 2) are coplanar vectors.",
          "0",
          "The determinant equals λ"
        ],
        [
          "a, b, c are unit vectors with a + b + c = 0. Find a·b + b·c + c·a.",
          "−3/2",
          "Square the sum"
        ],
        [
          "Find the angle between the line with direction (1, 2, 2) and the plane 2x + y + 2z = 5.",
          "sin⁻¹(8/9)",
          "b·n = 8 and both lengths are 3"
        ],
        [
          "Find the volume of the tetrahedron with vertices (0,0,0), (1,0,0), (0,2,0), (0,0,3).",
          "1",
          "One-sixth of the scalar triple product"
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
      "label": "JEE Mathematics: Vectors",
      "url": "/jee/mathematics/vectors",
      "relation": "related"
    },
    {
      "label": "JEE Mathematics: 3D Geometry",
      "url": "/jee/mathematics/3d-geometry",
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
    "title": "Vectors and 3D Geometry for JEE Advanced: Solved Problems",
    "description": "Skew-line distance, the image of a point in a plane and the vector triple product, solved step by step for JEE Advanced with practice answers.",
    "ogType": "article"
  },
  "faqs": [
    {
      "question": "Are planes in the JEE Advanced syllabus?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Yes. The 2026 syllabus lists the equation of a plane, the distance of a point from a plane and angles with planes."
            }
          ]
        }
      ]
    },
    {
      "question": "Should I use vectors or coordinates in 3D problems?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Set up with vectors, because the geometry is easier to see. Then calculate with coordinates. For a distance or a coplanarity test this usually takes one cross product and one dot product."
            }
          ]
        }
      ]
    }
  ]
};
