import type { ChapterContent } from "@/content/types";

/**
 * Limits and Continuity — T06 production content.
 *
 * Evidence discipline:
 * - No weightage, trend or PYQ-count claims.
 * - No named contributor; author/reviewer remain unassigned pending review.
 * - contentStatus stays "draft" until academic review is recorded.
 * - Main 2026 Unit 7 explicitly includes limits and continuity, but does not
 *   name L'Hospital rule or the intermediate value property. Advanced 2026
 *   explicitly includes limit/continuity algebra, L'Hospital rule, continuity
 *   of composites and the intermediate value property. This boundary is kept
 *   explicit and never flattened into generic "Main and Advanced" wording.
 */
export const jeeMathematicsLimitsContinuity: ChapterContent = {
  exam: "JEE",
  platform: "jee",
  subject: "Mathematics",
  subjectSlug: "mathematics",
  chapter: "Limits and Continuity",
  slug: "limits-continuity",
  url: "/jee/mathematics/limits-continuity",
  canonicalIntent:
    "Understand one-sided and two-sided limits, resolve indeterminate forms with valid methods, and test continuity by distinguishing the function value from the value approached near the point.",

  heroChips: [
    "Main 2026: limits and continuity are explicit",
    "Advanced 2026 adds L'Hospital rule and the intermediate value property",
    "No invented weightage, question counts or trend percentages",
  ],

  directAnswer: [
    {
      type: "paragraph",
      children: [
        {
          text: "A limit describes what f(x) approaches as x approaches a point; it does not require f(a) to equal that value or even to be defined.",
        },
      ],
    },
    {
      type: "paragraph",
      children: [
        {
          text: "A two-sided real limit exists only when the left-hand and right-hand limits exist and are equal. A function is continuous at a when f(a) is defined and lim[x->a]f(x)=f(a).",
        },
      ],
    },
    {
      type: "note",
      tone: "caution",
      children: [
        {
          text: "JEE Main 2026 Unit 7 explicitly includes limits and continuity, but does not explicitly name L'Hospital rule or the intermediate value property. Both are explicit in JEE Advanced 2026. Keep this boundary separate; do not present Advanced-only tools as Main scope.",
        },
      ],
    },
    {
      type: "note",
      tone: "info",
      children: [
        {
          text: "This page does not publish invented weightage, expected question counts or trend percentages.",
        },
      ],
    },
  ],

  prerequisites: [
    {
      label: "Functions",
      url: "/jee/mathematics/functions",
      relation: "prerequisite",
      description: "Domain and graph reading are needed before evaluating limits and continuity.",
    },
    {
      label: "Trigonometry",
      url: "/jee/mathematics/trigonometry",
      relation: "prerequisite",
      description: "Radian-based trigonometric functions underlie the standard trig limits.",
    },
    {
      label: "JEE Mathematics",
      url: "/jee/mathematics",
      relation: "up",
      description: "Subject hub for the Mathematics chapter set.",
    },
  ],

  syllabusMapping: {
    unit: "Limits and Continuity",
    topics: [
      "One-sided and two-sided limits",
      "Limit algebra for sums, differences, products and quotients",
      "Standard trigonometric, exponential and logarithmic limits",
      "Continuity at a point",
      "L'Hospital rule (Advanced explicit)",
      "Intermediate value property (Advanced explicit)",
    ],
    syllabusUrl: "/jee/syllabus/mathematics",
  },

  conceptBlocks: [
    {
      id: "function-value-vs-limit",
      title: "1. Separate the function value from the limit",
      keyIdea: "A limit does not require f(a) to equal that value or even to be defined.",
      body: [
        {
          type: "paragraph",
          children: [
            {
              text: "A limit describes what f(x) approaches as x approaches a point. It does not require f(a) to equal that value or even to be defined at all.",
            },
          ],
        },
      ],
    },
    {
      id: "two-sided-existence",
      title: "2. Check two-sided existence before computing",
      keyIdea: "A two-sided real limit exists only when the left-hand and right-hand limits exist and are equal.",
      body: [
        {
          type: "paragraph",
          children: [
            {
              text: "For piecewise or absolute-value functions especially, check the left-hand limit and right-hand limit separately before claiming the two-sided limit exists.",
            },
          ],
        },
      ],
    },
    {
      id: "substitution-diagnostic",
      title: "3. Use direct substitution only as a diagnostic",
      keyIdea: "Substitution finishes the limit only in a continuous algebraic context; an indeterminate form requires transformation first.",
      body: [
        {
          type: "paragraph",
          children: [
            {
              text: "Try substitution first. If it produces an ordinary finite value in a continuous algebraic context, that may finish the limit. If it produces 0/0, infinity/infinity or another indeterminate form, transform the expression before computing.",
            },
          ],
        },
      ],
    },
    {
      id: "continuity-three-value",
      title: "4. Test continuity with three separate values",
      keyIdea: "Continuity at a requires f(a) defined and lim[x->a]f(x)=f(a).",
      body: [
        {
          type: "paragraph",
          children: [
            {
              text: "Continuity is established by checking the function value, the left-hand limit and the right-hand limit as three separate quantities and confirming all three agree.",
            },
          ],
        },
      ],
    },
    {
      id: "lhospital-conditions",
      title: "5. Verify L'Hospital hypotheses before applying it (Advanced)",
      keyIdea: "L'Hospital rule applies only to an eligible 0/0 or infinity/infinity limit under its stated hypotheses.",
      body: [
        {
          type: "paragraph",
          children: [
            {
              text: "L'Hospital rule replaces f/g by f'/g' for a valid 0/0 or infinity/infinity limit, provided the functions are differentiable on an appropriate deleted neighbourhood, the denominator derivative is nonzero there where required, the original form is eligible, and the derivative quotient has a limit under the theorem conditions. It is not an explicit JEE Main 2026 bullet.",
            },
          ],
        },
      ],
    },
    {
      id: "intermediate-value-property",
      title: "6. Apply the intermediate value property only on continuous closed intervals (Advanced)",
      keyIdea: "If f is continuous on [a,b] and N lies between f(a) and f(b), some c in [a,b] satisfies f(c)=N.",
      body: [
        {
          type: "paragraph",
          children: [
            {
              text: "The intermediate value property requires real continuity on a closed interval. It is explicit in JEE Advanced 2026 and is not usable for discontinuous functions.",
            },
          ],
        },
      ],
    },
  ],

  tables: [
    {
      id: "chapter-snapshot",
      slot: "scope",
      heading: "What this chapter contains and why it matters",
      columns: ["Question", "Direct answer"],
      rows: [
        [
          "What is the chapter about?",
          "One-sided and two-sided limits, indeterminate-form resolution, and continuity tests that separate the function value from the value approached near a point.",
        ],
        [
          "What is the central method choice?",
          "Domain, then a direct-substitution diagnostic, then a one-sided/existence check, then transform an indeterminate form, then compute, then compare with the function value.",
        ],
        [
          "Where do most mistakes begin?",
          "Calling 0/0 the value of a limit, assuming the limit equals f(a), and using L'Hospital rule as though it were explicit JEE Main 2026 scope.",
        ],
        [
          "What should come before this chapter?",
          "Functions, domain and graphs, and trigonometric functions in radians.",
        ],
        [
          "What comes after it?",
          "Differentiation builds directly on the limit definition of the derivative.",
        ],
      ],
      note: "The official JEE documents define content scope. They do not publish chapter weightage, so none is asserted here.",
    },
    {
      id: "official-syllabus",
      jump: true,
      slot: "scope",
      heading: "Official JEE syllabus mapping for Limits and Continuity",
      columns: ["Concept group", "JEE Main 2026", "JEE Advanced 2026", "Preparation note"],
      rows: [
        [
          "Limits and continuity",
          "Explicitly included in Unit 7.",
          "Explicitly includes limit and continuity algebra for sums, differences, products and quotients.",
          "Both authorities require reliable one-sided and two-sided limit reasoning.",
        ],
        [
          "L'Hospital rule",
          "Not explicitly named.",
          "Explicitly included.",
          "Treat as an Advanced-explicit tool; verify hypotheses before use.",
        ],
        [
          "Intermediate value property",
          "Not explicitly named.",
          "Explicitly included for continuous functions on closed intervals.",
          "Do not present as explicit Main 2026 scope.",
        ],
      ],
      note: "JEE Main 2026 and JEE Advanced 2026 are independent authorities.",
    },
    {
      id: "object-definitions",
      jump: true,
      slot: "concepts",
      heading: "Mathematical object definitions",
      columns: ["Object", "Meaning"],
      rows: [
        ["Left-hand limit", "Value approached as x->a through values less than a."],
        ["Right-hand limit", "Value approached as x->a through values greater than a."],
        ["Two-sided limit", "Common value when left and right limits agree."],
        ["Function value", "Actual defined value f(a)."],
        ["Indeterminate form", "A form such as 0/0 that does not determine the limit by itself."],
        ["Continuity at a", "f(a) defined and limit exists with lim[x->a]f(x)=f(a)."],
        ["Removable discontinuity", "Limit exists but the function value is missing or differs from the limit."],
      ],
    },
    {
      id: "method-selector",
      jump: true,
      slot: "concepts",
      heading: "Method selector",
      intro: "Match the limit or continuity signal to the correct first method.",
      columns: ["Signal", "First method", "Required check"],
      rows: [
        ["Substitution gives ordinary finite value", "Finish if the function is continuous there", "Continuity at that point"],
        ["0/0 rational algebra", "Factor/cancel for the punctured expression, then limit", "Cancellation valid only away from the cancelled zero"],
        ["Radicals", "Rationalise when conjugates expose cancellation", "Domain of the radical"],
        ["Trig near zero", "Standard radian limits and identities", "Radian mode, not degrees"],
        ["Piecewise function", "Left/right limits", "Both sides computed separately"],
        ["Advanced eligible 0/0 or infinity/infinity", "L'Hospital only after condition check", "Differentiability and denominator-derivative conditions"],
        ["Continuity parameter", "Set LHL, RHL and function value equal", "All three values compared"],
      ],
    },
    {
      id: "formula-theorem-records",
      jump: true,
      slot: "formulas",
      heading: "Formula and theorem records with conditions",
      columns: ["Record", "Statement", "Conditions", "Common trap"],
      rows: [
        ["Two-sided existence", "lim[x->a]f(x)=L iff LHL=RHL=L", "Both one-sided limits in the real sense exist", "Checking only one side"],
        ["Sum law", "lim(f+g)=limf+limg", "Both component limits exist", "Applying when a component has no relevant limit"],
        ["Product law", "lim(fg)=(limf)(limg)", "Component limits exist", "Treating 0·infinity as determined"],
        ["Quotient law", "lim(f/g)=limf/limg", "Component limits exist and limg≠0", "Dividing by limiting zero"],
        ["Core trig limit", "lim[x->0] sinx/x=1", "x in radians", "Using degrees"],
        ["Tangent limit", "lim[x->0] tanx/x=1", "radians; tan defined near 0", "Ignoring cosine denominator"],
        ["Cosine limit", "lim[x->0](1-cosx)/x²=1/2", "radians", "Memorising wrong factor"],
        ["Exponential limit", "lim[x->0](e^x-1)/x=1", "real x", "Replacing e with arbitrary base without factor"],
        ["Logarithmic limit", "lim[x->0] ln(1+x)/x=1", "approach inside 1+x>0", "Ignoring log domain"],
        ["Continuity criterion", "LHL=RHL=f(a)", "f defined at a", "Equating limit existence with continuity"],
        ["Advanced L'Hospital", "Replace f/g by f'/g' for a valid 0/0 or infinity/infinity limit", "Functions differentiable on an appropriate deleted neighbourhood; denominator derivative nonzero there where required; original form eligible; derivative quotient has a limit under the theorem conditions", "Applying to 0·infinity, infinity-infinity or ordinary finite ratios without transformation"],
        ["Advanced intermediate value property", "If f is continuous on [a,b] and N lies between f(a) and f(b), then some c in [a,b] satisfies f(c)=N", "Real continuity on closed interval", "Using for discontinuous functions"],
      ],
      note: "Advanced records are explicit JEE Advanced 2026 scope, not JEE Main 2026 scope.",
    },
  ],

  sections: [
    {
      id: "worked-continuity-parameter",
      slot: "concepts",
      heading: "Worked reasoning: solving for a continuity parameter",
      jump: true,
      concepts: [
        {
          id: "continuity-parameter-example",
          title: "Factor before taking the limit, then match the function value",
          body: [
            {
              type: "paragraph",
              children: [
                {
                  text: "Let f(x)=(x²-1)/(x-1) for x≠1, and f(1)=k. Find k for continuity at x=1.",
                },
              ],
            },
            {
              type: "paragraph",
              children: [
                {
                  text: "Direct substitution into the fraction gives 0/0, so it is indeterminate. Factor for x≠1: (x²-1)/(x-1)=(x-1)(x+1)/(x-1)=x+1. Therefore lim[x->1]f(x)=2.",
                },
              ],
            },
            {
              type: "paragraph",
              children: [
                {
                  text: "Continuity requires f(1)=2, so k=2. Validity check: LHL=RHL=2 and the repaired function value is also 2.",
                },
              ],
            },
          ],
        },
      ],
    },
    /* Approved limits domain-before-cancellation diagnostic add-on (9 December 2026): original practice
     * questions, not PYQs. */
    {
      "id": "jee-limits-domain-cancellation-diagnostic",
      "slot": "practice",
      "heading": "JEE limits: check the domain before you cancel",
      "jump": true,
      "concepts": [
        {
          "id": "jee-limits-domain-cancellation-diagnostic-intro",
          "title": "",
          "body": [
            {
              "type": "figure",
              "src": "/images/editorial/jee-limits/jee-limits-domain-before-cancellation-hero.webp",
              "alt": "A drafting ruler has a gap that blocks a marker, a metaphor for an excluded point in a function.",
              "width": 1200,
              "height": 675
            },
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Cancelling a factor can tell you what a function approaches near a missing point. It cannot add that point back to the original function. The habit to practise is simple: "
                },
                {
                  "text": "write the original domain, simplify only where the original formula exists, and answer the exact question asked.",
                  "bold": true
                },
                {
                  "text": " A limit, a function value and a derivative are different requests."
                }
              ]
            },
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "The NTA JEE Main 2027 syllabus, Mathematics Unit 7",
                  "href": "https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/20261024683680768.pdf"
                },
                {
                  "text": " includes limits, continuity and differentiability. These are original practice problems, not previous-year questions or predictions."
                }
              ]
            }
          ]
        },
        {
          "id": "jee-limits-domain-cancellation-diagnostic-1-a-line-with-a-hole",
          "title": "1. A line with a hole",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Let f(x) = (x² − 9)/(x − 3). Give its domain, f(3), and its limit as x approaches 3."
                }
              ]
            },
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Answer:",
                  "bold": true
                },
                {
                  "text": " All real x except 3; f(3) is undefined; the limit is 6."
                }
              ]
            },
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Factoring gives (x−3)(x+3)/(x−3) = x+3 "
                },
                {
                  "text": "for x ≠ 3",
                  "bold": true
                },
                {
                  "text": ". Values close to 3 approach 6, so the graph has a hole at (3,6). The time to write “undefined” is when the question asks about f(3), not when it asks about the limit. To define a continuous extension, supply a new value f(3) = 6 explicitly. The original quotient remains undefined there."
                }
              ]
            },
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Check your miss:",
                  "bold": true
                },
                {
                  "text": " If you put f(3)=6, you changed the domain without permission. If you said the limit does not exist, you confused the point with its neighbourhood."
                }
              ]
            },
            {
              "type": "figure",
              "src": "/images/editorial/jee-limits/jee-limits-domain-before-cancellation-visual-1.webp",
              "alt": "Line y equals x plus 3, with an open circle at x equals 3 and y equals 6.",
              "width": 1200,
              "height": 675
            }
          ]
        },
        {
          "id": "jee-limits-domain-cancellation-diagnostic-2-one-cancellation-does-not-remove-every-exclude",
          "title": "2. One cancellation does not remove every excluded point",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Consider g(x) = (x² − 4)/(x−2)². Evaluate the left- and right-hand limits at 2."
                }
              ]
            },
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Answer:",
                  "bold": true
                },
                {
                  "text": " The left-hand limit is −∞ and the right-hand limit is +∞; there is no common two-sided limit."
                }
              ]
            },
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Factor the numerator. One copy of (x−2) cancels, giving (x+2)/(x−2) for x≠2. Near 2, x+2 is positive. On the left, the remaining denominator is negative and close to zero. On the right, it is positive and close to zero. The sign comparison matters more here than the fact that g(2) is undefined. A hole and a vertical asymptote can both exclude a point, but they describe very different nearby values."
                }
              ]
            },
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Check your miss:",
                  "bold": true
                },
                {
                  "text": " If you got 4, you cancelled two denominator factors against one numerator factor. If you got +∞ on both sides, you remembered the squared denominator but forgot the sign of the numerator."
                }
              ]
            }
          ]
        },
        {
          "id": "jee-limits-domain-cancellation-diagnostic-3-a-continuous-patch-need-not-be-differentiable",
          "title": "3. A continuous patch need not be differentiable",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "For x≠1, define h(x) = (x−1)|x−1|/(x−1). At x=1, define h(1)=k. Which k makes the function continuous? Is it differentiable there?"
                }
              ]
            },
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Answer:",
                  "bold": true
                },
                {
                  "text": " k=0 makes it continuous; it is not differentiable at 1."
                }
              ]
            },
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Off the excluded point, h(x)=|x−1|, with limit 0. Hence continuity requires k=0. With this patch, the difference quotient at 1 becomes |s|/s for nonzero s. The left-hand slope is −1, the right-hand slope is +1. The slopes do not agree. The patch closes the point; it does not remove the corner."
                }
              ]
            },
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Check your miss:",
                  "bold": true
                },
                {
                  "text": " If you picked k=0 and assumed a derivative exists, use the two one-sided slopes. If you tried to plug s=0 into the difference quotient, remember that the derivative comes from a limit through nearby nonzero increments."
                }
              ]
            },
            {
              "type": "figure",
              "src": "/images/editorial/jee-limits/jee-limits-domain-before-cancellation-visual-2.webp",
              "alt": "A filled corner at (1,0) joins a descending line with slope minus one and an ascending line with slope plus one.",
              "width": 1200,
              "height": 675
            }
          ]
        },
        {
          "id": "jee-limits-domain-cancellation-diagnostic-retest-what-can-you-repair",
          "title": "Retest: What can you repair?",
          "body": [
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Let r(x)=(x²−1)/(x−1) for x≠1 and r(1)=7. Is r continuous at 1? Is there a value that would make it differentiable there?"
                }
              ]
            },
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Answer:",
                  "bold": true
                },
                {
                  "text": " It is not continuous because the nearby expression x+1 approaches 2, not 7. Defining r(1)=2 makes the whole function exactly x+1, so it is differentiable with derivative 1. For k=7, the difference quotient is 1−5/s, and no finite derivative exists. A removable hole or a misplaced point can sometimes be repaired all the way to differentiability. A corner cannot be repaired just by moving one point."
                }
              ]
            },
            {
              "type": "paragraph",
              "children": [
                {
                  "text": "Before submitting an answer, write one of three labels beside your result: "
                },
                {
                  "text": "formula value",
                  "bold": true
                },
                {
                  "text": ", "
                },
                {
                  "text": "limit",
                  "bold": true
                },
                {
                  "text": ", or "
                },
                {
                  "text": "derivative",
                  "bold": true
                },
                {
                  "text": ". If the question asks for two of them, write two separate lines."
                }
              ]
            }
          ]
        }
      ]
    },
  ],

  mistakes: [
    {
      id: "zero-over-zero-as-value",
      mistake: "Calling 0/0 the value of a limit.",
      why: [{ type: "paragraph", children: [{ text: "0/0 is an indeterminate form, not a computed value; it signals that transformation is required." }] }],
      fix: [{ type: "paragraph", children: [{ text: "Transform the expression by factoring, rationalising or another valid method before computing the limit." }] }],
      errorType: "knowledge-gap",
    },
    {
      id: "limit-equals-function-value",
      mistake: "Assuming the limit equals f(a).",
      why: [{ type: "paragraph", children: [{ text: "A limit does not require f(a) to equal that value or even to be defined." }] }],
      fix: [{ type: "paragraph", children: [{ text: "Check f(a), the left-hand limit and the right-hand limit as three separate quantities." }] }],
      errorType: "knowledge-gap",
    },
    {
      id: "cancellation-domain-error",
      mistake: "Cancelling a factor without remembering that cancellation is valid only away from the cancelled zero.",
      why: [{ type: "paragraph", children: [{ text: "The simplified expression and the original expression differ exactly at the cancelled point." }] }],
      fix: [{ type: "paragraph", children: [{ text: "Cancel only for the punctured expression, then take the limit of the simplified form." }] }],
      errorType: "execution-error",
    },
    {
      id: "ignoring-one-sided-limits",
      mistake: "Ignoring one-sided limits for piecewise or absolute-value functions.",
      why: [{ type: "paragraph", children: [{ text: "A two-sided limit exists only when both one-sided limits exist and agree." }] }],
      fix: [{ type: "paragraph", children: [{ text: "Compute the left-hand and right-hand limits separately before claiming the two-sided limit exists." }] }],
      errorType: "decision-error",
    },
    {
      id: "degree-based-trig-limits",
      mistake: "Using degree-based reasoning for standard trigonometric small-angle limits.",
      why: [{ type: "paragraph", children: [{ text: "The standard trig limits such as lim[x->0] sinx/x=1 require x in radians." }] }],
      fix: [{ type: "paragraph", children: [{ text: "Confirm the angle is in radians before applying a standard trig limit." }] }],
      errorType: "execution-error",
    },
    {
      id: "lhospital-as-main-scope",
      mistake: "Using L'Hospital rule in Main preparation as though it were an explicit Main 2026 bullet.",
      why: [{ type: "paragraph", children: [{ text: "L'Hospital rule is explicit in JEE Advanced 2026 but is not explicitly named in JEE Main 2026 Unit 7." }] }],
      fix: [{ type: "paragraph", children: [{ text: "Check the official-syllabus mapping table on this page before treating L'Hospital as Main-scope." }] }],
      errorType: "knowledge-gap",
    },
    {
      id: "lhospital-noneligible-form",
      mistake: "Using L'Hospital rule on a noneligible form without transformation.",
      why: [{ type: "paragraph", children: [{ text: "L'Hospital rule applies to an eligible 0/0 or infinity/infinity limit under its stated hypotheses, not to 0·infinity or infinity-infinity directly." }] }],
      fix: [{ type: "paragraph", children: [{ text: "Verify the indeterminate form and every hypothesis before applying L'Hospital rule." }] }],
      errorType: "decision-error",
    },
    {
      id: "continuity-implies-differentiability",
      mistake: "Assuming continuity implies differentiability.",
      why: [{ type: "paragraph", children: [{ text: "Continuity and differentiability are separate properties; continuity does not by itself guarantee differentiability." }] }],
      fix: [{ type: "paragraph", children: [{ text: "Check the derivative definition separately before claiming differentiability from continuity alone." }] }],
      errorType: "knowledge-gap",
    },
  ],

  relatedChapters: [
    {
      label: "Functions",
      url: "/jee/mathematics/functions",
      relation: "prerequisite",
      description: "Domain and graph reading are needed before evaluating limits and continuity.",
    },
    {
      label: "Trigonometry",
      url: "/jee/mathematics/trigonometry",
      relation: "prerequisite",
      description: "Radian-based trigonometric functions underlie the standard trig limits.",
    },
    {
      label: "Calculus",
      url: "/jee/mathematics/calculus",
      relation: "related",
      description: "Lateral overview connecting limits, continuity, differentiation and integration.",
    },
    {
      label: "Differentiation",
      url: "/jee/mathematics/differentiation",
      relation: "forward",
      description: "The derivative is defined as a limit of a difference quotient.",
    },
  ],

  links: [
    {
      label: "JEE Mathematics",
      url: "/jee/mathematics",
      relation: "up",
      description: "Subject hub for the Mathematics chapter set.",
    },
    {
      label: "Maths Syllabus",
      url: "/jee/syllabus/mathematics",
      relation: "up",
      description: "Official syllabus mapping for Mathematics.",
    },
  ],

  faqs: [
    {
      question: "What does 0/0 mean in a limit?",
      answer: [
        {
          type: "paragraph",
          children: [{ text: "It is an indeterminate form that does not determine the limit by itself; the expression must be transformed, for example by factoring or rationalising, before the limit can be computed." }],
        },
      ],
    },
    {
      question: "When does a two-sided limit exist?",
      answer: [
        {
          type: "paragraph",
          children: [{ text: "Only when the left-hand limit and the right-hand limit both exist and are equal." }],
        },
      ],
    },
    {
      question: "What three conditions define continuity at a point?",
      answer: [
        {
          type: "paragraph",
          children: [{ text: "f(a) must be defined, the limit as x approaches a must exist, and that limit must equal f(a)." }],
        },
      ],
    },
    {
      question: "Is L'Hospital rule explicit in JEE Main 2026?",
      answer: [
        {
          type: "paragraph",
          children: [{ text: "No. JEE Main 2026 Unit 7 does not explicitly name L'Hospital rule. It is explicit in JEE Advanced 2026." }],
        },
      ],
    },
    {
      question: "When can L'Hospital rule be used in Advanced?",
      answer: [
        {
          type: "paragraph",
          children: [{ text: "Only for an eligible 0/0 or infinity/infinity limit, after verifying differentiability on an appropriate deleted neighbourhood and the other stated hypotheses." }],
        },
      ],
    },
  ],

  sources: ["nta-jee-syllabus", "jee-advanced-syllabus", "ncert-math-exemplar-11-limits"],
  sourceNote:
    "Radian-based trig limits, quotient denominator conditions, one-sided existence and L'Hospital hypotheses must be checked against source before publication. Do not publish counts or trends.",
  contributorPolicy: [
    "Written by: unassigned. Ideal author type: Calculus/Mathematical Analysis educator.",
    "Academically reviewed by: unassigned. Reviewer specialisation: standard limits, radian conditions, quotient denominators, one-sided existence, continuity, L'Hospital hypotheses, intermediate value property statement and official scope labels. Minimum qualification: postgraduate degree in Mathematics or Applied Mathematics.",
    "Review scope: standard limits, radian conditions, quotient denominators, one-sided existence, continuity, L'Hospital hypotheses, IVP statement, links, metadata, and schema-content match.",
  ],

  contentStatus: "draft",

  meta: {
    title: "Limits and Continuity for JEE 2026: Methods and Conditions",
    description:
      "Learn one-sided limits, indeterminate forms, standard limits, continuity tests and Advanced L'Hospital conditions without confusing limits with function values.",
    ogTitle: "Limits and Continuity for JEE 2026",
    ogDescription: "Existence conditions, standard limits, continuity tests and Main vs Advanced scope for L'Hospital rule and the intermediate value property.",
    ogType: "article",
  },
};
