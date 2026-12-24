import type { InfoPageContent } from "../types";

/**
 * Original topic page: method table, three solved problems and practice with
 * answers. Topic list follows the official JEE (Advanced) 2026 syllabus PDF.
 */
export const jeeAdvancedProbabilityAdvanced: InfoPageContent = {
  "url": "/jee/jee-advanced/probability-advanced",
  "platform": "jee",
  "slug": "jee-advanced/probability-advanced",
  "exam": "JEE Advanced 2026",
  "contentStatus": "draft",
  "title": "Probability for JEE Advanced: Methods and Solved Problems",
  "eyebrow": "JEE Advanced chapter",
  "intent": "Choose the right method for Probability questions, follow three solved problems and test yourself.",
  "answer": [
    {
      "type": "paragraph",
      "children": [
        {
          "text": "In JEE Advanced probability, the counting is usually easy once the sample space is clear. Most lost marks come from using the wrong one: treating a conditional question as a simple one, or assuming that two events are independent."
        }
      ]
    },
    {
      "type": "paragraph",
      "children": [
        {
          "text": "The solved problems cover Bayes’ theorem, a game that can go on for ever, and random matching with its mean."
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
          "title": "Probability topics in the 2026 syllabus",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Sample space, and addition and multiplication rules"
                  }
                ],
                [
                  {
                    "text": "Conditional probability and independence"
                  }
                ],
                [
                  {
                    "text": "Total probability and Bayes’ theorem"
                  }
                ],
                [
                  {
                    "text": "Counting with permutations and combinations"
                  }
                ],
                [
                  {
                    "text": "Random variables, with mean and variance"
                  }
                ],
                [
                  {
                    "text": "Mean, median, mode, standard deviation and variance of data"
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
          "The result is known and the cause is asked",
          "Bayes’ theorem with a tree or a table",
          "The causes cover all cases and do not overlap"
        ],
        [
          "“At least one”",
          "1 − P(none)",
          "Find P(none) with the correct dependence"
        ],
        [
          "A game that repeats",
          "Write an equation for P after one full round",
          "Each round starts in the same position"
        ],
        [
          "“Given that” in the question",
          "Reduce the sample space first, then count",
          "P(condition) is not zero"
        ],
        [
          "Mean of a count",
          "Add the means of the separate 0–1 variables",
          "Works even if they are not independent"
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
          "title": "1. Finding the cause",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Machines A, B and C make 50%, 30% and 20% of the items. Their defect rates are 2%, 3% and 5%. An item is found defective. What is the probability that C made it?"
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "P(A and defective) = 0.5 × 0.02 = 0.010."
                  }
                ],
                [
                  {
                    "text": "P(B and defective) = 0.3 × 0.03 = 0.009."
                  }
                ],
                [
                  {
                    "text": "P(C and defective) = 0.2 × 0.05 = 0.010."
                  }
                ],
                [
                  {
                    "text": "The total is 0.029, so the answer is 0.010/0.029 = 10/29 ≈ 0.34."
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
                  "text": "C makes the fewest items but causes as many defects as A. The answer is not 5%, which is P(defective given C), the reverse condition."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-2",
          "title": "2. A game with no fixed length",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "A and B take turns to roll a fair die, with A first. The first to roll a six wins. Find the probability that A wins."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Let the answer be p."
                  }
                ],
                [
                  {
                    "text": "A wins at once with probability 1/6."
                  }
                ],
                [
                  {
                    "text": "If both A and B miss (probability 5/6 × 5/6 = 25/36), the game starts again with A."
                  }
                ],
                [
                  {
                    "text": "p = 1/6 + (25/36)p, so (11/36)p = 1/6 and p = 6/11."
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
                  "text": "A should be slightly ahead for going first, and 6/11 is just over one-half. The infinite series (1/6)[1 + 25/36 + …] gives the same value."
                }
              ]
            }
          ]
        },
        {
          "id": "solved-3",
          "title": "3. Letters and envelopes",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Question. ",
                  "bold": true
                },
                {
                  "text": "Four letters are put at random into four addressed envelopes. Find the probability that (a) none is correct, (b) exactly one is correct. Find the mean number of correct letters."
                }
              ]
            },
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "There are 4! = 24 arrangements."
                  }
                ],
                [
                  {
                    "text": "(a) Arrangements with none correct: 24(1 − 1 + 1/2 − 1/6 + 1/24) = 9. Probability = 9/24 = 3/8."
                  }
                ],
                [
                  {
                    "text": "(b) Choose the correct one in 4 ways. The other three must all be wrong, in 2 ways. Probability = 8/24 = 1/3."
                  }
                ],
                [
                  {
                    "text": "Each letter is correct with probability 1/4, so the mean is 4 × 1/4 = 1."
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
                  "text": "Check with the full list: 0, 1, 2 and 4 correct occur in 9, 8, 6 and 1 ways. That adds to 24. Exactly three correct is impossible."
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
          "title": "Common mistakes in Probability",
          "body": [
            {
              "type": "list",
              "items": [
                [
                  {
                    "text": "Mixing up “mutually exclusive” and “independent”. Two exclusive events with non-zero probability are never independent."
                  }
                ],
                [
                  {
                    "text": "Swapping P(A|B) and P(B|A)."
                  }
                ],
                [
                  {
                    "text": "Counting ordered arrangements for the event and unordered ones for the sample space."
                  }
                ],
                [
                  {
                    "text": "Assuming three events are independent because each pair is."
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
          "A and B are independent, P(A) = 0.3 and P(A ∪ B) = 0.65. Find P(B).",
          "0.5",
          "0.65 = 0.3 + 0.7P(B)"
        ],
        [
          "Two dice are rolled and at least one shows a six. Find the probability that the sum is 10 or more.",
          "5/11",
          "There are 11 outcomes with a six; 5 of them work"
        ],
        [
          "Two balls are drawn without replacement from 5 red and 3 blue. Find the probability of exactly one red.",
          "15/28",
          "5 × 3 ÷ C(8, 2)"
        ],
        [
          "The variance of 2, 4, 6, 8, 10 is 8. Each value is multiplied by 3 and 1 is added. Find the new variance.",
          "72",
          "Variance is multiplied by 3²; adding 1 has no effect"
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
      "label": "JEE Mathematics: Probability",
      "url": "/jee/mathematics/probability",
      "relation": "related"
    },
    {
      "label": "JEE Mathematics: Permutations Combinations",
      "url": "/jee/mathematics/permutations-combinations",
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
    "title": "Probability for JEE Advanced: Solved Problems | Rank Sarthi",
    "description": "Bayes’ theorem, a game with no fixed length and random matching, solved step by step for JEE Advanced with practice questions and answers.",
    "ogType": "article"
  },
  "faqs": [
    {
      "question": "When should I use Bayes’ theorem?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Use it when the question gives you an outcome and asks for the probability of a cause. Words such as “it is found to be defective” or “the ball drawn is red” are the usual signs."
            }
          ]
        }
      ]
    },
    {
      "question": "Is statistics part of the JEE Advanced syllabus?",
      "answer": [
        {
          "type": "paragraph",
          "children": [
            {
              "text": "Yes. The 2026 syllabus lists mean, median, mode, mean deviation, standard deviation and variance, along with the mean and variance of a random variable."
            }
          ]
        }
      ]
    }
  ]
};
