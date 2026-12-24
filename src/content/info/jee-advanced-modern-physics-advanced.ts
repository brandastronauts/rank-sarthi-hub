import type { InfoPageContent } from "../types";

/**
 * Original topic page: method table, three solved problems and practice with
 * answers. Topic list follows the official JEE (Advanced) 2026 syllabus PDF.
 */
export const jeeAdvancedModernPhysicsAdvanced: InfoPageContent = {
  "url": "/jee/jee-advanced/modern-physics-advanced",
  "platform": "jee",
  "slug": "jee-advanced/modern-physics-advanced",
  "exam": "JEE Advanced 2026",
  "contentStatus": "draft",
  "title": "Modern Physics for JEE Advanced: Methods and Solved Problems",
  "eyebrow": "JEE Advanced chapter",
  "intent": "Choose the right method for Modern Physics questions, follow three solved problems and test yourself.",
  "answer": [
    {
      "type": "paragraph",
      "children": [
        {
          "text": "Modern physics questions in JEE Advanced are short, but they mix ideas: a transition in one atom ejects an electron from a metal, or a nucleus decays while it is being produced. Keep energies in eV and wavelengths in nm and most of the arithmetic disappears."
        }
      ]
    },
    {
      "type": "paragraph",
      "children": [
        {
          "text": "A useful shortcut is E (eV) ≈ 1240/λ (nm). The solved problems use it for the photoelectric effect and a hydrogen-like ion, and then treat radioactive production."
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
          "title": "Modern Physics topics in the 2026 syllabus",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Photoelectric effect and de Broglie wavelength"
                  }
                ],
                [
                  {
                    "text": "Bohr’s theory of hydrogen-like atoms"
                  }
                ],
                [
                  {
                    "text": "Characteristic and continuous X-rays, Moseley’s law"
                  }
                ],
                [
                  {
                    "text": "Alpha, beta and gamma radiation"
                  }
                ],
                [
                  {
                    "text": "Radioactive decay law, half-life and mean life"
                  }
                ],
                [
                  {
                    "text": "Binding energy, fission and fusion"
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
          "Light falls on a metal",
          "Kmax = 1240/λ − φ, in eV with λ in nm",
          "The photon energy must be greater than φ"
        ],
        [
          "One-electron ion",
          "E = −13.6Z²/n² eV",
          "Only one electron, such as H, He⁺ or Li²⁺"
        ],
        [
          "Particle accelerated through V",
          "λ = h/√(2mqV)",
          "Speed much less than that of light"
        ],
        [
          "Characteristic X-ray line",
          "√ν = a(Z − b), with b ≈ 1 for Kα",
          "Compare the same line of different elements"
        ],
        [
          "Nuclide made and decaying together",
          "dN/dt = R − λN",
          "The production rate R is constant"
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
          "title": "1. Changing the wavelength and the intensity",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Light of wavelength 400 nm falls on a metal with work function 2.0 eV. Find the stopping potential. What changes if (a) the intensity is doubled, (b) the wavelength becomes 300 nm?"
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Photon energy is 1240/400 = 3.10 eV, so Kmax = 1.10 eV and the stopping potential is 1.10 V."
                  }
                ],
                [
                  {
                    "text": "(a) More photons arrive, each with the same energy. Saturation current doubles and the stopping potential stays at 1.10 V."
                  }
                ],
                [
                  {
                    "text": "(b) Photon energy is 1240/300 ≈ 4.13 eV, so the stopping potential becomes about 2.13 V."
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
                  "text": "The wavelength fell by a quarter but the stopping potential nearly doubled. Stopping potential is not proportional to frequency, because φ is subtracted."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-2",
          "title": "2. A transition in He⁺",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Find the wavelength emitted when He⁺ goes from n = 4 to n = 2. Which hydrogen transition gives the same photon?"
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "E = 13.6 × 2² × (1/2² − 1/4²) = 54.4 × 3/16 = 10.2 eV."
                  }
                ],
                [
                  {
                    "text": "λ = 1240/10.2 ≈ 121.6 nm, which is ultraviolet."
                  }
                ],
                [
                  {
                    "text": "For hydrogen, 10.2 eV is the n = 2 to n = 1 transition."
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
                  "text": "In general, a level nZ of the ion matches level n of hydrogen. Here n = 4 and 2 with Z = 2 match n = 2 and 1."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-3",
          "title": "3. Producing a radioactive nuclide",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "A reactor makes a nuclide at a constant rate R, starting from none. Its half-life is T. When does the number of nuclei reach 75% of its maximum?"
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "dN/dt = R − λN, so N = (R/λ)(1 − e^(−λt))."
                  }
                ],
                [
                  {
                    "text": "The maximum is R/λ, reached when production equals decay."
                  }
                ],
                [
                  {
                    "text": "Set 1 − e^(−λt) = 3/4, so e^(−λt) = 1/4."
                  }
                ],
                [
                  {
                    "text": "This takes two half-lives: t = 2T."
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
                  "text": "The amount still missing halves every half-life: 50%, then 25%. That gives the answer without calculus."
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
          "title": "Common mistakes in Modern Physics",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Saying that higher intensity gives faster photoelectrons."
                  }
                ],
                [
                  {
                    "text": "Using the hydrogen energy formula for an atom with more than one electron."
                  }
                ],
                [
                  {
                    "text": "Confusing the cut-off wavelength of X-rays, which depends on tube voltage, with characteristic lines, which depend on the target."
                  }
                ],
                [
                  {
                    "text": "Subtracting binding energy per nucleon instead of total binding energy."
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
          "Find the shortest wavelength from an X-ray tube at 40 kV.",
          "0.031 nm",
          "1240/40000"
        ],
        [
          "Find the ratio of Kα frequencies for Z = 31 and Z = 21, taking b = 1.",
          "2.25",
          "(30/20)²"
        ],
        [
          "A proton and an alpha particle are accelerated through the same voltage. Find λ(proton)/λ(alpha).",
          "2√2 ≈ 2.83",
          "λ ∝ 1/√(mq)"
        ],
        [
          "Two deuterons fuse to form helium-4. Take binding energy per nucleon as 1.1 MeV and 7.1 MeV. Find the energy released.",
          "24 MeV",
          "4 × 7.1 − 4 × 1.1"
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
      "label": "JEE Physics: Modern Physics",
      "url": "/jee/physics/modern-physics",
      "relation": "related"
    },
    {
      "label": "JEE Physics: Dual Nature Of Matter",
      "url": "/jee/physics/dual-nature-of-matter",
      "relation": "related"
    },
    {
      "label": "JEE Physics: Atoms And Nuclei",
      "url": "/jee/physics/atoms-and-nuclei",
      "relation": "related"
    },
    {
      "label": "Electrostatics for JEE Advanced",
      "url": "/jee/jee-advanced/electrostatics-advanced",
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
    "title": "Modern Physics for JEE Advanced: Solved Problems",
    "description": "Use E = 1240/λ to solve photoelectric, He⁺ transition and radioactive production problems for JEE Advanced, with practice answers.",
    "ogType": "article"
  },
  "faqs": [
    {
      "question": "Can I use E = 1240/λ in the exam?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Yes. It is hc expressed in eV nm. If the paper gives its own values of h, c and e, or a value of hc, use those."
            }
          ]
        }
      ]
    },
    {
      "question": "Is the Bohr model valid for all atoms?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "No. It works for one-electron systems such as H, He⁺ and Li²⁺. For X-ray lines of heavier atoms, Moseley’s law uses a corrected charge (Z − b) instead."
            }
          ]
        }
      ]
    }
  ]
};
