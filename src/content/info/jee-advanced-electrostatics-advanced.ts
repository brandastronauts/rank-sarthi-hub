import type { InfoPageContent } from "../types";

/**
 * Original topic page: method table, three solved problems and practice with
 * answers. Topic list follows the official JEE (Advanced) 2026 syllabus PDF.
 */
export const jeeAdvancedElectrostaticsAdvanced: InfoPageContent = {
  "url": "/jee/jee-advanced/electrostatics-advanced",
  "platform": "jee",
  "slug": "jee-advanced/electrostatics-advanced",
  "exam": "JEE Advanced 2026",
  "contentStatus": "draft",
  "title": "Electrostatics for JEE Advanced: Methods and Solved Problems",
  "eyebrow": "JEE Advanced chapter",
  "intent": "Choose the right method for Electrostatics questions, follow three solved problems and test yourself.",
  "answer": [
    {
      "type": "paragraph",
      "children": [
        {
          "text": "JEE Advanced electrostatics questions are usually about what stays constant. In a capacitor it is either charge or voltage. On an earthed conductor it is potential. Decide that first and the algebra becomes short."
        }
      ]
    },
    {
      "type": "paragraph",
      "children": [
        {
          "text": "The solved problems below cover an earthed shell, a dielectric with and without the battery, and a charged sphere with a cavity. Revise the Electrostatics and Capacitance chapters first if the basic formulas are not secure."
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
          "title": "Electrostatics topics in the 2026 syllabus",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Coulomb’s law, electric field and potential"
                  }
                ],
                [
                  {
                    "text": "Potential energy of point charges and of a dipole in a uniform field"
                  }
                ],
                [
                  {
                    "text": "Flux and Gauss’s law for a long wire, an infinite sheet and a thin spherical shell"
                  }
                ],
                [
                  {
                    "text": "Parallel plate capacitors, with and without a dielectric"
                  }
                ],
                [
                  {
                    "text": "Capacitors in series and parallel, and energy stored"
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
          "A conductor is earthed",
          "Set its total potential to zero, counting every charge",
          "Earthed means V = 0. It does not mean charge = 0"
        ],
        [
          "Dielectric inserted, battery removed",
          "Charge is constant. Use U = Q²/2C",
          "The plates are isolated"
        ],
        [
          "Dielectric inserted, battery connected",
          "Voltage is constant. Use U = ½CV²",
          "The battery also does work, equal to VΔQ"
        ],
        [
          "Sphere or sheet with a hole",
          "Superpose a full body and an oppositely charged piece",
          "Charge density is uniform"
        ],
        [
          "Speed of a released charge",
          "Energy conservation with potential",
          "Only electrostatic force does work"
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
          "title": "1. Earthed inner shell",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Two concentric conducting shells have radii a and 2a. The outer shell carries charge Q and the inner shell is earthed. Find the charge on the inner shell and the potential of the outer shell."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Let the inner shell have charge q. Its potential is kq/a + kQ/(2a)."
                  }
                ],
                [
                  {
                    "text": "Earthing makes this zero, so q = −Q/2."
                  }
                ],
                [
                  {
                    "text": "The outer shell’s potential is k(Q + q)/(2a) = k(Q/2)/(2a) = kQ/(4a)."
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
                  "text": "The outer charge produces a potential inside it even though its field there is zero. Leaving out that term gives q = 0, which is wrong."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-2",
          "title": "2. Dielectric with and without the battery",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "A 2 μF capacitor is charged to 100 V. A slab with K = 4 fills the gap. Find the stored energy if the battery is (a) removed first, (b) kept connected."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "At the start, Q = 200 μC and U = ½ × 2 × 10⁻⁶ × 100² = 10 mJ. With the slab, C = 8 μF."
                  }
                ],
                [
                  {
                    "text": "(a) Charge stays at 200 μC. V = 200/8 = 25 V and U = ½ × 8 × 10⁻⁶ × 25² = 2.5 mJ."
                  }
                ],
                [
                  {
                    "text": "(b) Voltage stays at 100 V. Q = 800 μC and U = ½ × 8 × 10⁻⁶ × 100² = 40 mJ."
                  }
                ],
                [
                  {
                    "text": "In (b) the battery supplies 600 μC at 100 V, which is 60 mJ. Stored energy rises by 30 mJ. If the slab goes in slowly, the other 30 mJ is work done by the field on the slab."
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
                  "text": "The energy falls in one case and rises in the other. The slab is pulled in both times."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-3",
          "title": "3. Field inside a cavity",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "A sphere has uniform charge density ρ. A spherical cavity is cut inside it, with its centre at displacement d from the centre of the sphere. Find the field inside the cavity."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Treat the body as a full sphere of density ρ plus a small sphere of density −ρ at the cavity."
                  }
                ],
                [
                  {
                    "text": "At a point r from the big centre, the full sphere gives E₁ = ρr/(3ε₀)."
                  }
                ],
                [
                  {
                    "text": "The same point is at r − d from the cavity centre, so the small sphere gives E₂ = −ρ(r − d)/(3ε₀)."
                  }
                ],
                [
                  {
                    "text": "Add them: E = ρd/(3ε₀). It is the same at every point in the cavity."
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
                  "text": "When d = 0 the field is zero, which matches a uniformly charged thick shell. Gauss’s law alone cannot give this answer, because the cavity is off-centre."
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
          "title": "Common mistakes in Electrostatics",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Taking an earthed conductor to be uncharged."
                  }
                ],
                [
                  {
                    "text": "Using Gauss’s law to find E when there is no symmetry. The law is still true, but it does not give E directly."
                  }
                ],
                [
                  {
                    "text": "Using U = ½CV² when charge is the fixed quantity, and forgetting that V has changed."
                  }
                ],
                [
                  {
                    "text": "Adding potentials as vectors, or fields as numbers."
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
          "A charge q sits at one corner of a cube. What is the total flux through the cube?",
          "q/(8ε₀)",
          "Eight such cubes surround the charge"
        ],
        [
          "A 2 μF capacitor at 100 V is joined to an uncharged 3 μF capacitor. Find the common voltage and the energy lost.",
          "40 V and 6 mJ",
          "Charge 200 μC is shared by 5 μF; energy goes from 10 mJ to 4 mJ"
        ],
        [
          "What work turns a dipole p from stable to unstable equilibrium in a field E?",
          "2pE",
          "U changes from −pE to +pE"
        ],
        [
          "A charge q (mass m) is nudged along the axis from the centre of a fixed ring of radius R and like charge Q. Find its speed very far away.",
          "√(2kQq/(mR))",
          "The potential at the centre is kQ/R"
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
      "label": "JEE Physics: Electrostatics",
      "url": "/jee/physics/electrostatics",
      "relation": "related"
    },
    {
      "label": "JEE Physics: Capacitance",
      "url": "/jee/physics/capacitance",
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
    "title": "Electrostatics for JEE Advanced: Solved Problems",
    "description": "Decide what stays constant, then solve an earthed shell, a dielectric with and without the battery, and a cavity. With practice answers.",
    "ogType": "article"
  },
  "faqs": [
    {
      "question": "Why is the field inside a conductor zero but the potential is not?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "The field depends on how the potential changes. Inside a conductor in equilibrium the potential is the same everywhere, so the field is zero, but that constant value need not be zero."
            }
          ]
        }
      ]
    },
    {
      "question": "How do I know if charge or voltage is constant?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "If the capacitor stays connected to the battery, voltage is constant. If it is disconnected before the change, charge is constant."
            }
          ]
        }
      ]
    }
  ]
};
