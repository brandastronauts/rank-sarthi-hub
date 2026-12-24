import type { InfoPageContent } from "../types";

/**
 * Original topic page: method table, three solved problems and practice with
 * answers. Topic list follows the official JEE (Advanced) 2026 syllabus PDF.
 */
export const jeeAdvancedMechanicsAdvanced: InfoPageContent = {
  "url": "/jee/jee-advanced/mechanics-advanced",
  "platform": "jee",
  "slug": "jee-advanced/mechanics-advanced",
  "exam": "JEE Advanced 2026",
  "contentStatus": "draft",
  "title": "Mechanics for JEE Advanced: Methods and Solved Problems",
  "eyebrow": "JEE Advanced chapter",
  "intent": "Choose the right method for Mechanics questions, follow three solved problems and test yourself.",
  "answer": [
    {
      "type": "paragraph",
      "children": [
        {
          "text": "A hard mechanics problem in JEE Advanced is often two easy problems joined together: a collision and then a spring, or a moving wedge and then a constraint. Split the motion into stages and write the law that holds in each one."
        }
      ]
    },
    {
      "type": "paragraph",
      "children": [
        {
          "text": "The three solved problems show this for a wedge that can move, a particle leaving a smooth sphere and two blocks joined through a spring."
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
          "title": "Mechanics topics in the 2026 syllabus",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Kinematics, Newton’s laws, friction and non-inertial frames"
                  }
                ],
                [
                  {
                    "text": "Work, energy, momentum, centre of mass and collisions"
                  }
                ],
                [
                  {
                    "text": "Rigid bodies, gravitation and satellites"
                  }
                ],
                [
                  {
                    "text": "Simple harmonic motion, damped and forced oscillations"
                  }
                ],
                [
                  {
                    "text": "Fluids, surface tension, viscosity and Bernoulli’s theorem"
                  }
                ],
                [
                  {
                    "text": "Waves on strings, sound, beats and the Doppler effect"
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
          "Block on a wedge that can slide",
          "Work in the wedge’s frame with a pseudo-force",
          "Every body in that frame gets the pseudo-force"
        ],
        [
          "Particle may lose contact",
          "Set the normal force to zero and use energy",
          "The surface can only push"
        ],
        [
          "Two bodies and a spring",
          "Centre-of-mass frame with reduced mass",
          "No external horizontal force"
        ],
        [
          "Collision followed by motion",
          "Momentum for the collision, energy only after it",
          "Energy is conserved in the collision only if it is elastic"
        ],
        [
          "Small displacement from equilibrium",
          "Write the restoring force and compare with −kx",
          "The displacement is small enough for the force to be linear"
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
          "title": "1. Block on a movable wedge",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "A block of mass m slides on the smooth 45° face of a wedge of mass 2m. The wedge rests on a smooth floor. Find the acceleration of the wedge."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Let the wedge accelerate at A and let N be the force between block and wedge. For the wedge, N sin45° = 2mA."
                  }
                ],
                [
                  {
                    "text": "In the wedge’s frame the block has a pseudo-force mA. It has no acceleration perpendicular to the face, so N + mA sin45° = mg cos45°."
                  }
                ],
                [
                  {
                    "text": "From the first equation, N = 2√2 mA. Substitute: 2√2 A + A/√2 = g/√2."
                  }
                ],
                [
                  {
                    "text": "Multiply by √2: 4A + A = g, so A = g/5."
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
                  "text": "N is not mg cosθ here. That is true only when the wedge is fixed."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-2",
          "title": "2. Leaving a smooth sphere with a starting speed",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "A particle at the top of a fixed smooth sphere of radius R is given a horizontal speed √(gR/2). At what angle from the vertical does it leave the surface?"
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Energy at angle θ: v² = gR/2 + 2gR(1 − cosθ)."
                  }
                ],
                [
                  {
                    "text": "Along the radius, mg cosθ − N = mv²/R. It leaves when N = 0, so v² = gR cosθ."
                  }
                ],
                [
                  {
                    "text": "Equate: cosθ = ½ + 2 − 2cosθ, so 3cosθ = 5/2."
                  }
                ],
                [
                  {
                    "text": "cosθ = 5/6, and θ ≈ 33.6°."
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
                  "text": "From rest the result is cosθ = 2/3, about 48.2°. A starting speed makes it leave earlier, so 33.6° is sensible. If the speed at the top reaches √(gR), it leaves at once."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-3",
          "title": "3. Maximum compression of a spring",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "A 2 kg block moving at 6 m/s runs into a light spring (k = 300 N/m) fixed to a 4 kg block at rest on a smooth floor. Find the maximum compression."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "At maximum compression both blocks move with the same velocity: 2 × 6 = 6v, so v = 2 m/s."
                  }
                ],
                [
                  {
                    "text": "Initial kinetic energy is ½ × 2 × 36 = 36 J. At common velocity it is ½ × 6 × 4 = 12 J."
                  }
                ],
                [
                  {
                    "text": "The spring stores the difference: ½ × 300 × x² = 24, so x² = 0.16."
                  }
                ],
                [
                  {
                    "text": "x = 0.4 m."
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
                  "text": "Setting all 36 J into the spring gives 0.49 m. That would need both blocks to be at rest, which breaks momentum conservation."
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
          "title": "Common mistakes in Mechanics",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Using energy conservation through an inelastic collision."
                  }
                ],
                [
                  {
                    "text": "Taking friction as μN before checking whether the body slips."
                  }
                ],
                [
                  {
                    "text": "Adding a pseudo-force while also working in the ground frame."
                  }
                ],
                [
                  {
                    "text": "Assuming tension is equal on both sides of a pulley that has mass."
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
          "A uniform chain (M, L) lies on a smooth table with one-quarter hanging over the edge. What work pulls it back on?",
          "MgL/32",
          "Weight Mg/4, centre of mass raised by L/8"
        ],
        [
          "A block of density 800 kg/m³ and height 10 cm floats in water. Find the period of small vertical oscillations (g = 9.8 m/s²).",
          "About 0.57 s",
          "T = 2π√(0.08/9.8), where 0.08 m is the depth submerged"
        ],
        [
          "A satellite orbits at radius 4R. Find its speed as a fraction of the escape speed from the surface.",
          "1/(2√2) ≈ 0.35",
          "v² = gR/4 and vₑ² = 2gR"
        ],
        [
          "A ball is dropped from height h and e = 0.5. What total distance does it travel before it stops?",
          "5h/3",
          "h(1 + e²)/(1 − e²)"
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
      "label": "JEE Physics: Laws Of Motion",
      "url": "/jee/physics/laws-of-motion",
      "relation": "related"
    },
    {
      "label": "JEE Physics: Work Energy Power",
      "url": "/jee/physics/work-energy-power",
      "relation": "related"
    },
    {
      "label": "Rotational Dynamics for JEE Advanced",
      "url": "/jee/jee-advanced/rotational-dynamics",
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
    "title": "Mechanics for JEE Advanced: Solved Problems | Rank Sarthi",
    "description": "Split hard mechanics problems into stages. Solved: a movable wedge, a particle leaving a sphere and a spring collision, with practice answers.",
    "ogType": "article"
  },
  "faqs": [
    {
      "question": "When should I use the centre-of-mass frame?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Use it when two bodies affect only each other, as in a spring or a collision. The energy available for compression is then ½μv², where μ is the reduced mass and v is the relative speed."
            }
          ]
        }
      ]
    },
    {
      "question": "Should I solve in the ground frame or an accelerating frame?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Use the frame where the constraint is simplest. For a block on a moving wedge, the wedge’s frame is easier because the block moves along a fixed slope there."
            }
          ]
        }
      ]
    }
  ]
};
