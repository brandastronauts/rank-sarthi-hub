import type { InfoPageContent } from "../types";

/**
 * Original topic page: method table, three solved problems and practice with
 * answers. Topic list follows the official JEE (Advanced) 2026 syllabus PDF.
 */
export const jeeAdvancedCoordinationChemistryAdvanced: InfoPageContent = {
  "url": "/jee/jee-advanced/coordination-chemistry-advanced",
  "platform": "jee",
  "slug": "jee-advanced/coordination-chemistry-advanced",
  "exam": "JEE Advanced 2026",
  "contentStatus": "draft",
  "title": "Coordination Chemistry for JEE Advanced: Methods and Solved Problems",
  "eyebrow": "JEE Advanced chapter",
  "intent": "Choose the right method for Coordination Chemistry questions, follow three solved problems and test yourself.",
  "answer": [
    {
      "type": "paragraph",
      "children": [
        {
          "text": "Almost every JEE Advanced question on complexes starts with the same three steps: oxidation state of the metal, number of d electrons, and whether the ligand is strong or weak. Magnetism, hybridisation and colour follow from those."
        }
      ]
    },
    {
      "type": "paragraph",
      "children": [
        {
          "text": "The solved problems use this chain to compare two iron complexes, find a formula from a silver nitrate test, and turn an absorption wavelength into a splitting energy."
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
          "title": "Coordination Chemistry topics in the 2026 syllabus",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Werner’s theory and nomenclature"
                  }
                ],
                [
                  {
                    "text": "Cis-trans and ionisation isomerism"
                  }
                ],
                [
                  {
                    "text": "Linear, tetrahedral, square planar and octahedral geometry with hybridisation"
                  }
                ],
                [
                  {
                    "text": "Valence bond theory and crystal field theory"
                  }
                ],
                [
                  {
                    "text": "Spin-only magnetism, colour and the spectrochemical series"
                  }
                ],
                [
                  {
                    "text": "Stability, applications and metal carbonyls"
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
          "Magnetic moment is asked",
          "Oxidation state → dⁿ → strong or weak field → unpaired electrons",
          "μ = √(n(n + 2)) counts spin only"
        ],
        [
          "Formula from precipitation data",
          "Ions outside the bracket react; ligands inside do not",
          "Coordination number is usually 6 for Co(III) and Cr(III)"
        ],
        [
          "Four ligands around the metal",
          "Decide between tetrahedral and square planar",
          "Strong field d⁸ is usually square planar; so is Pt(II)"
        ],
        [
          "Colour or wavelength is given",
          "Δ = hc/λ for the light absorbed",
          "The colour you see is complementary to the one absorbed"
        ],
        [
          "Isomers are asked",
          "Count cis-trans, then swap ions in and out of the bracket",
          "Swapping must keep the overall formula the same"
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
          "title": "1. Two iron(III) complexes",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Compare [Fe(CN)₆]³⁻ and [FeF₆]³⁻ for unpaired electrons, magnetic moment and hybridisation."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "In both, iron is +3, so it is d⁵."
                  }
                ],
                [
                  {
                    "text": "CN⁻ is a strong field ligand. The electrons pair up as t₂g⁵, leaving 1 unpaired electron. μ = √3 = 1.73 BM and the hybridisation is d²sp³ (inner orbital)."
                  }
                ],
                [
                  {
                    "text": "F⁻ is a weak field ligand. The arrangement is t₂g³e_g², with 5 unpaired electrons. μ = √35 = 5.92 BM and the hybridisation is sp³d² (outer orbital)."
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
                  "text": "The metal ion is the same in both. The ligand alone changes the magnetic moment. An inner orbital complex is not always diamagnetic, as the first one shows."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-2",
          "title": "2. Formula from a silver nitrate test",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "CoCl₃·4NH₃ gives only 1 mole of AgCl per mole with excess AgNO₃. Write its formula and count its geometrical isomers."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "One chloride is outside the bracket, so two chlorides are ligands."
                  }
                ],
                [
                  {
                    "text": "The formula is [Co(NH₃)₄Cl₂]Cl."
                  }
                ],
                [
                  {
                    "text": "Coordination number: 4 + 2 = 6, as expected for cobalt(III)."
                  }
                ],
                [
                  {
                    "text": "An octahedral MA₄B₂ complex has 2 geometrical isomers, cis and trans."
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
                  "text": "Its name is tetraamminedichloridocobalt(III) chloride. Ligands go in alphabetical order, and the prefixes tetra and di are ignored when you order them."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-3",
          "title": "3. Splitting energy from colour",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "[Ti(H₂O)₆]³⁺ absorbs most strongly near 498 nm. Find Δₒ in kJ/mol and the crystal field stabilisation energy."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Δₒ = N_A hc/λ = 0.1196 J m mol⁻¹ ÷ (498 × 10⁻⁹ m)."
                  }
                ],
                [
                  {
                    "text": "Δₒ ≈ 2.40 × 10⁵ J/mol = 240 kJ/mol."
                  }
                ],
                [
                  {
                    "text": "Ti³⁺ is d¹, so the electron is in t₂g and the CFSE is −0.4Δₒ."
                  }
                ],
                [
                  {
                    "text": "CFSE ≈ −96 kJ/mol."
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
                  "text": "The ion absorbs blue-green light and looks purple. Ti⁴⁺ is d⁰, so it has no d–d transition and its compounds are often colourless."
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
          "title": "Common mistakes in Coordination Chemistry",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Treating the charge on the complex as the oxidation state of the metal."
                  }
                ],
                [
                  {
                    "text": "Using strong field pairing for tetrahedral complexes. Δₜ is only about 4/9 of Δₒ, so they are almost always high spin."
                  }
                ],
                [
                  {
                    "text": "Counting chloride ligands as free chloride in a precipitation test."
                  }
                ],
                [
                  {
                    "text": "Naming the metal in an anionic complex without the -ate ending."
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
          "Find the unpaired electrons in [Ni(CN)₄]²⁻ and [NiCl₄]²⁻.",
          "0 and 2",
          "Square planar strong field d⁸; tetrahedral weak field d⁸"
        ],
        [
          "Which has the higher magnetic moment, [Co(NH₃)₆]³⁺ or [CoF₆]³⁻?",
          "[CoF₆]³⁻, 4.90 BM",
          "4 unpaired electrons against 0"
        ],
        [
          "What are the oxidation state, hybridisation and magnetism of Ni(CO)₄?",
          "0, sp³, diamagnetic",
          "The 4s electrons move into 3d, giving 3d¹⁰"
        ],
        [
          "Write a test that separates [Co(NH₃)₅Br]SO₄ from [Co(NH₃)₅SO₄]Br.",
          "BaCl₂ gives a white precipitate only with the first",
          "They are ionisation isomers, so only one has free SO₄²⁻"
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
      "label": "JEE Chemistry: Coordination Compounds",
      "url": "/jee/chemistry/coordination-compounds",
      "relation": "related"
    },
    {
      "label": "Organic Chemistry for JEE Advanced",
      "url": "/jee/jee-advanced/organic-chemistry-advanced",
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
    "title": "Coordination Chemistry for JEE Advanced: Solved Problems",
    "description": "Go from oxidation state to magnetism, formula and colour. Three solved JEE Advanced problems on complexes, with practice answers.",
    "ogType": "article"
  },
  "faqs": [
    {
      "question": "How do I know if a ligand is strong or weak?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Learn the main order of the spectrochemical series: I⁻ < Br⁻ < Cl⁻ < F⁻ < H₂O < NH₃ < en < CN⁻ < CO. Then check the metal too, because a higher oxidation state gives a larger splitting. H₂O is weak with Fe³⁺, but [Co(H₂O)₆]³⁺ is low spin."
            }
          ]
        }
      ]
    },
    {
      "question": "Is valence bond theory enough?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "It explains shape and magnetism, but not colour or the size of the splitting. The syllabus lists both valence bond theory and crystal field theory, so prepare both."
            }
          ]
        }
      ]
    }
  ]
};
