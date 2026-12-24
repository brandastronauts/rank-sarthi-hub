import type { InfoPageContent } from "@/content/types";

/**
 * NEET Chemistry syllabus and route ownership, transcribed from the accepted
 * C01 production package (10 September 2026), record C01-01.
 */
export const neetSyllabusChemistry: InfoPageContent = {
  "url": "/neet/syllabus/chemistry",
  "platform": "neet",
  "slug": "chemistry",
  "exam": "NEET (UG)",
  "title": "NEET Chemistry Syllabus 2026: Official 20 Units and Rank Sarthi Route Map",
  "eyebrow": "NEET · Syllabus · Chemistry",
  "intent": "See the 20 official NEET UG 2026 Chemistry units and find the matching Rank Sarthi page for each topic.",
  "answer": [
    {
      "type": "paragraph",
      "children": [
        {
          "text": "The official NEET UG 2026 Chemistry syllabus contains 20 units across Physical, Inorganic and Organic Chemistry. Rank Sarthi covers them through its own topic pages, so the names do not always match. The table below shows which pages match the current syllabus and which are only background reading."
        }
      ]
    }
  ],
  "contentStatus": "verified",
  "chips": [
    "Official NEET UG 2026 Chemistry units",
    "30 registered Chemistry routes reconciled",
    "No unsupported weightage"
  ],
  "blocks": [
    {
      "kind": "prose",
      "id": "chemistry-syl-p1",
      "heading": "Official 2026 Chemistry structure",
      "concepts": [
        {
          "id": "chemistry-syl-c1",
          "title": "Official 2026 Chemistry structure",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "The official syllabus has 20 units. Units 1 to 8 are Physical Chemistry, Units 9 to 12 are Inorganic Chemistry, and Units 13 to 20 cover Organic Chemistry and practical chemistry."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "kind": "prose",
      "id": "chemistry-syl-p2",
      "heading": "The status does not show how popular a topic is",
      "concepts": [
        {
          "id": "chemistry-syl-c2",
          "title": "The status does not show how popular a topic is",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Current Official Scope means the topic is a unit or topic in the current syllabus. Partial Or Merged Scope means the page covers part of a larger official unit, or uses a different name from the official heading. Historical Or Not Currently Listed means the topic is not a separate unit in the current syllabus, so use it for background reading."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "kind": "prose",
      "id": "chemistry-syl-p3",
      "heading": "Topics no longer listed separately",
      "concepts": [
        {
          "id": "chemistry-syl-c3",
          "title": "Topics no longer listed separately",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "The following dedicated chapter pages are not official 2026 Chemistry units: Solid State, Surface Chemistry, s-Block Elements, States of Matter, Environmental Chemistry, Chemistry in Everyday Life, and Polymers. Some concepts from an old chapter may still appear inside another current unit or practical chemistry. That does not restore the old chapter as a current official unit."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "kind": "prose",
      "id": "chemistry-syl-p4",
      "heading": "Split current units",
      "concepts": [
        {
          "id": "chemistry-syl-c4",
          "title": "Split current units",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "On Rank Sarthi, Unit 7 is split into Redox Reactions and Electrochemistry. Unit 6 is split between the Equilibrium and Ionic Equilibrium pages. Unit 17 is split across Alcohols/Phenols/Ethers, Aldehydes/Ketones and Carboxylic Acids."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "kind": "table",
      "id": "chemistry-route-ownership",
      "heading": "All Chemistry topics and their syllabus units",
      "columns": [
        "Page",
        "Status",
        "Official 2026 relationship",
        "What it covers"
      ],
      "rows": [
        [
          "organic-​chemistry",
          "Contextual Umbrella",
          "Units 13-19",
          "Overview of the current Organic Chemistry units."
        ],
        [
          "chemical-​bonding",
          "Current Official Scope",
          "Unit 3",
          "Covers the full Chemical Bonding and Molecular Structure unit despite shorter route label."
        ],
        [
          "thermodynamics",
          "Current Official Scope",
          "Unit 4",
          "Covers Chemical Thermodynamics."
        ],
        [
          "equilibrium",
          "Current Official Scope",
          "Unit 6",
          "Main page for physical and chemical equilibrium plus the relationship to ionic equilibrium."
        ],
        [
          "atomic-​structure",
          "Current Official Scope",
          "Unit 2",
          "Main page for this topic for official Atomic Structure."
        ],
        [
          "chemical-​kinetics",
          "Current Official Scope",
          "Unit 8",
          "Covers Chemical Kinetics."
        ],
        [
          "electrochemistry",
          "Partial Or Merged Scope",
          "Unit 7",
          "Topic page from Redox Reactions and Electrochemistry; covers electrochemical portion only."
        ],
        [
          "coordination-​compounds",
          "Current Official Scope",
          "Unit 12",
          "Covers Co-ordination Compounds."
        ],
        [
          "p-​block-​elements",
          "Current Official Scope",
          "Unit 10",
          "Covers the current general Group 13-18 trends scope, not encyclopaedic compound chemistry."
        ],
        [
          "d-​and-​f-​block-​elements",
          "Current Official Scope",
          "Unit 11",
          "Covers first-row transition trends, K2Cr2O7, KMnO4, lanthanoids and actinoids at current depth."
        ],
        [
          "hydrocarbons",
          "Current Official Scope",
          "Unit 15",
          "Current official Organic Chemistry unit."
        ],
        [
          "haloalkanes-​haloarenes",
          "Partial Or Merged Scope",
          "Unit 16",
          "Editorial/NCERT naming for the current unit Organic Compounds Containing Halogens."
        ],
        [
          "alcohols-​phenols-​ethers",
          "Partial Or Merged Scope",
          "Unit 17",
          "Topic page from Organic Compounds Containing Oxygen."
        ],
        [
          "aldehydes-​ketones",
          "Partial Or Merged Scope",
          "Unit 17",
          "Topic page from Organic Compounds Containing Oxygen."
        ],
        [
          "carboxylic-​acids",
          "Partial Or Merged Scope",
          "Unit 17",
          "Topic page from Organic Compounds Containing Oxygen."
        ],
        [
          "amines",
          "Partial Or Merged Scope",
          "Unit 18",
          "Topic page within Organic Compounds Containing Nitrogen; unit also includes diazonium salts."
        ],
        [
          "biomolecules",
          "Current Official Scope",
          "Unit 19",
          "Covers Biomolecules."
        ],
        [
          "polymers",
          "Historical Or Not Currently Listed",
          "Not a 2026 Chemistry unit",
          "Dedicated Polymers unit is not listed in the official 2026 Chemistry syllabus."
        ],
        [
          "solutions",
          "Current Official Scope",
          "Unit 5",
          "Covers Solutions."
        ],
        [
          "solid-​state",
          "Historical Or Not Currently Listed",
          "Not a 2026 Chemistry unit",
          "Dedicated Solid State unit is not listed in the official 2026 Chemistry syllabus."
        ],
        [
          "surface-​chemistry",
          "Historical Or Not Currently Listed",
          "Not a 2026 Chemistry unit",
          "Dedicated Surface Chemistry unit is not listed; practical Unit 20 still mentions sol preparation."
        ],
        [
          "redox-​reactions",
          "Partial Or Merged Scope",
          "Unit 7",
          "Topic page from Redox Reactions and Electrochemistry; covers oxidation/reduction and balancing."
        ],
        [
          "s-​block-​elements",
          "Historical Or Not Currently Listed",
          "Not a dedicated 2026 Chemistry unit",
          "s-block appears as a periodic-table block in Unit 9, but dedicated s-block chemistry is not listed."
        ],
        [
          "states-​of-​matter",
          "Historical Or Not Currently Listed",
          "Not a 2026 Chemistry unit",
          "Dedicated States of Matter unit is not listed in the official 2026 Chemistry syllabus."
        ],
        [
          "periodic-​classification",
          "Current Official Scope",
          "Unit 9",
          "Editorial short name for Classification of Elements and Periodicity in Properties."
        ],
        [
          "some-​basic-​concepts",
          "Current Official Scope",
          "Unit 1",
          "Covers Some Basic Concepts in Chemistry."
        ],
        [
          "ionic-​equilibrium",
          "Partial Or Merged Scope",
          "Unit 6",
          "Focused child of Equilibrium for acid-base, buffer, hydrolysis and solubility depth."
        ],
        [
          "environmental-​chemistry",
          "Historical Or Not Currently Listed",
          "Not a 2026 Chemistry unit",
          "Dedicated Environmental Chemistry unit is not listed; specific environmental effects may occur inside current organic scope."
        ],
        [
          "chemistry-​everyday-​life",
          "Historical Or Not Currently Listed",
          "Not a 2026 Chemistry unit",
          "Dedicated Chemistry in Everyday Life unit is not listed in the official 2026 Chemistry syllabus."
        ],
        [
          "structure-​of-​atom",
          "See Atomic Structure",
          "Overlaps Unit 2",
          "See Atomic Structure."
        ]
      ],
      "note": "Statuses are editorial classifications against the official 2026 syllabus, not replacements for official wording."
    }
  ],
  "faqs": [
    {
      "question": "How many official Chemistry units are in NEET UG 2026?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Twenty."
            }
          ]
        }
      ]
    },
    {
      "question": "Does Rank Sarthi have 30 official Chemistry units?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "No. Rank Sarthi has 30 topic pages, and the official syllabus has 20 units."
            }
          ]
        }
      ]
    },
    {
      "question": "Is Solid State a dedicated NEET UG 2026 Chemistry unit?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "No. The page is preserved but the dedicated unit is not listed in the official 2026 Chemistry syllabus."
            }
          ]
        }
      ]
    },
    {
      "question": "Why are Redox Reactions and Electrochemistry separate pages?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "They are focused editorial owners of two parts of official Unit 7."
            }
          ]
        }
      ]
    }
  ],
  "sourceRefs": [
    "ncert-chemistry-11-contents",
    "ncert-chemistry-12-contents",
    "nmc-neet-ug-2026-syllabus",
    "nta-neet-documents",
    "nta-neet-portal"
  ],
  "sourceNote": "Official scope is taken from the NEET (UG) 2026 syllabus and official NTA documents; concept structure follows current NCERT contents.",
  "contributorPolicy": [
    "Written by: UNASSIGNED",
    "Academically reviewed by: UNASSIGNED",
    "Last reviewed: pending human review",
    "Sources checked: visible"
  ],
  "lastVerified": "10 September 2026",
  "seo": {
    "title": "NEET Chemistry Syllabus 2026: 20 Official Units & Topics | Rank Sarthi",
    "description": "View the official 20-unit NEET UG 2026 Chemistry syllabus and find the matching Rank Sarthi page for each topic.",
    "ogTitle": "NEET Chemistry Syllabus 2026: 20 Official Units & Topics | Rank Sarthi",
    "ogDescription": "View the official 20-unit NEET UG 2026 Chemistry syllabus and find the matching Rank Sarthi page for each topic.",
    "ogType": "website"
  }
};
