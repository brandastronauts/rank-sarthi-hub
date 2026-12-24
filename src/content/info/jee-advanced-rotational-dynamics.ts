import type { InfoPageContent } from "../types";

/**
 * Original topic page: method table, three solved problems and practice with
 * answers. Topic list follows the official JEE (Advanced) 2026 syllabus PDF.
 */
export const jeeAdvancedRotationalDynamics: InfoPageContent = {
  "url": "/jee/jee-advanced/rotational-dynamics",
  "platform": "jee",
  "slug": "jee-advanced/rotational-dynamics",
  "exam": "JEE Advanced 2026",
  "contentStatus": "draft",
  "title": "Rotational Dynamics for JEE Advanced: Methods and Solved Problems",
  "eyebrow": "JEE Advanced chapter",
  "intent": "Choose the right method for Rotational Dynamics questions, follow three solved problems and test yourself.",
  "answer": [
    {
      "type": "paragraph",
      "children": [
        {
          "text": "Most JEE Advanced rotation problems are solved by one decision: which point or axis to take torque and angular momentum about. Choose the point where the unknown force acts and that force drops out of the equation."
        }
      ]
    },
    {
      "type": "paragraph",
      "children": [
        {
          "text": "This page shows how to make that choice, then works through a pulled cylinder, a falling rod and a sliding disc in full. If moment of inertia is still new to you, start with the Rotational Motion chapter linked below."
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
          "title": "Rotational Dynamics topics in the 2026 syllabus",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Moment of inertia of uniform bodies, with the parallel and perpendicular axis theorems"
                  }
                ],
                [
                  {
                    "text": "Torque, angular momentum and its conservation"
                  }
                ],
                [
                  {
                    "text": "Rotation about a fixed axis"
                  }
                ],
                [
                  {
                    "text": "Rolling without slipping"
                  }
                ],
                [
                  {
                    "text": "Equilibrium of rigid bodies, and collisions of point masses with rigid bodies"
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
          "Body rolls and friction is unknown",
          "Torque about the contact point",
          "The floor is at rest and the body rolls without slipping"
        ],
        [
          "Rod or disc swings about a hinge",
          "Energy for ω, then Newton’s second law for the hinge force",
          "No friction at the hinge"
        ],
        [
          "Sliding turns into rolling",
          "Angular momentum about a point on the floor",
          "Friction acts along the floor, so it has no torque about that point"
        ],
        [
          "A particle hits a hinged body",
          "Angular momentum about the hinge",
          "The hinge gives an impulse, so linear momentum is not conserved"
        ],
        [
          "Free body is struck off-centre",
          "Impulse for the centre of mass, angular impulse about the centre of mass",
          "No other impulsive force acts"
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
          "title": "1. Cylinder pulled at the top",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "A uniform solid cylinder of mass M and radius R rests on a rough floor. A horizontal force F is applied at its topmost point and it rolls without slipping. Find its acceleration and the friction force."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Take torque about the contact point P. Friction, normal force and weight all pass through P, so only F has a torque: F × 2R."
                  }
                ],
                [
                  {
                    "text": "Moment of inertia about P is MR²/2 + MR² = 3MR²/2."
                  }
                ],
                [
                  {
                    "text": "So F × 2R = (3MR²/2)α, which gives α = 4F/(3MR) and a = αR = 4F/(3M)."
                  }
                ],
                [
                  {
                    "text": "Now use ΣF = Ma for the centre of mass. F + f = M × 4F/(3M), so f = F/3 in the forward direction."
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
                  "text": "Friction acts forward here, in the same direction as F. If you assume that friction always opposes motion, you get the wrong sign."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-2",
          "title": "2. Force on the hinge of a falling rod",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "A uniform rod of mass M and length L is hinged at one end and released from the horizontal position. Find the hinge force when the rod is vertical."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "The centre of mass falls by L/2. Energy gives MgL/2 = ½(ML²/3)ω², so ω² = 3g/L."
                  }
                ],
                [
                  {
                    "text": "In the vertical position the weight passes through the hinge. The torque is zero, so α = 0 and there is no horizontal hinge force."
                  }
                ],
                [
                  {
                    "text": "The centre of mass moves in a circle of radius L/2, so N − Mg = Mω²(L/2) = 3Mg/2."
                  }
                ],
                [
                  {
                    "text": "Therefore N = 5Mg/2, directed upwards."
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
                  "text": "Use the radius of the centre of mass, L/2, for the centripetal term. Using L gives 4Mg, which is a common wrong option."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-3",
          "title": "3. Sliding disc that starts to roll",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "A uniform disc is projected along a rough floor with speed v₀ and no spin. Find its speed when pure rolling begins, and the fraction of kinetic energy lost."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Take angular momentum about a fixed point on the floor. Friction acts along the floor line, so it has no torque about that point."
                  }
                ],
                [
                  {
                    "text": "Initially L = Mv₀R. During rolling, L = MvR + (MR²/2)(v/R) = 3MvR/2."
                  }
                ],
                [
                  {
                    "text": "Equate the two: v = 2v₀/3."
                  }
                ],
                [
                  {
                    "text": "Final kinetic energy is ½Mv² + ½(MR²/2)(v/R)² = ¾Mv² = Mv₀²/3. The initial value is Mv₀²/2, so one-third of the energy is lost."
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
                  "text": "The answer does not depend on the coefficient of friction. Friction decides only how long the change takes."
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
          "title": "Common mistakes in Rotational Dynamics",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Using I about the centre of mass in a torque equation written about another point."
                  }
                ],
                [
                  {
                    "text": "Writing f = μN for rolling. In pure rolling, friction is static and is found from the equations of motion."
                  }
                ],
                [
                  {
                    "text": "Conserving linear momentum when a bullet hits a hinged rod. The hinge applies an external impulse."
                  }
                ],
                [
                  {
                    "text": "Using τ = Iα about an accelerating point that is not the centre of mass, without adding the pseudo-force torque."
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
          "A ring and a disc roll from rest down the same incline. What is the ratio of the ring’s time to the disc’s time?",
          "2/√3 ≈ 1.15",
          "a = g sinθ/(1 + I/MR²), so a is g sinθ/2 for the ring and 2g sinθ/3 for the disc"
        ],
        [
          "A particle of mass m and speed v strikes the free end of a hinged rod (M, L) at right angles and sticks. Find ω.",
          "3mv/[(M + 3m)L]",
          "Conserve angular momentum about the hinge"
        ],
        [
          "What is the least coefficient of friction for a solid sphere to roll down an incline of angle θ without slipping?",
          "(2/7) tanθ",
          "Friction needed is (2/7)Mg sinθ"
        ],
        [
          "A free rod (M, L) on a smooth table gets an impulse J at one end, perpendicular to the rod. Find the velocity of the other end just after.",
          "2J/M, opposite to J",
          "v = J/M and ω = 6J/(ML)"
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
      "label": "JEE Physics: Rotational Motion",
      "url": "/jee/physics/rotational-motion",
      "relation": "related"
    },
    {
      "label": "JEE Physics: Center Of Mass",
      "url": "/jee/physics/center-of-mass",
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
    "title": "Rotational Dynamics for JEE Advanced: Solved Problems",
    "description": "Learn which point to take torque about, then solve a pulled cylinder, a falling rod and a sliding disc. With practice questions and answers.",
    "ogType": "article"
  },
  "faqs": [
    {
      "question": "Which point should I choose for torque?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Start with the point where the unknown force acts. If you also need that force, find the acceleration first and then use Newton’s second law for the centre of mass."
            }
          ]
        }
      ]
    },
    {
      "question": "Does friction do work in pure rolling?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "On a fixed surface, static friction does no work, because the contact point is momentarily at rest. That is why you can use energy conservation for a body rolling down a fixed incline."
            }
          ]
        }
      ]
    }
  ]
};
