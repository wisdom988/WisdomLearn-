import type { LessonTopic } from '../../types';

export const MATH_SS2_T3B_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-mathematics-t3-s2',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 21,
    title: 'Measures of Dispersion (Variance/SD)',
    summary:
      'Calculating Range, Mean Deviation, Variance (s²), and Standard Deviation (s) for ungrouped and grouped datasets using both direct deviation and fast Σfx²/Σf − x̄² computational formulas.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Two students can both average 70% over five tests—one scoring {68, 70, 72, 70, 70} and the other swinging wildly across {30, 100, 40, 90, 90}! Averages alone hide volatility. Measures of dispersion quantify spread: Range tracks extremes, Mean Deviation averages absolute gaps from the mean, and Variance + Standard Deviation square deviations so calculus and science can measure risk and precision reliably.',
    definitions: [
      {
        term: 'Range',
        meaning:
          'Simplest dispersion measure: Highest Value − Lowest Value (plus class-boundary span in grouped tables); highly vulnerable to single outliers.'
      },
      {
        term: 'Mean Deviation (MD)',
        meaning:
          'Average absolute distance from the mean: MD = Σ|x − x̄| / n for ungrouped data or Σf|x − x̄| / Σf for frequency tables (ignoring negative signs).'
      },
      {
        term: 'Variance (σ² or s²)',
        meaning:
          'Mean of squared deviations from the mean: σ² = Σf(x − x̄)² / Σf = [Σ(fx²) / Σf] − x̄², measured in squared units.'
      },
      {
        term: 'Standard Deviation (SD, σ)',
        meaning:
          'The positive square root of Variance: σ = √[Σf(x − x̄)² / Σf] = √[(Σfx² / Σf) − x̄²], restoring the original measurement units.'
      },
      {
        term: 'Uniform Shift / Scaling Property',
        meaning:
          'Adding/subtracting constant k to every score shifts Mean by +k while leaving Variance & SD UNCHANGED! Multiplying every score by c multiplies SD by |c| (and Variance by c²).'
      }
    ],
    formulas: [
      {
        label: 'Mean Deviation',
        expression: 'MD = Σ f|x − x̄| / Σf',
        notes: 'Use absolute value bars |x − x̄| so positive and negative deviations NEVER cancel to zero!'
      },
      {
        label: 'Variance & Standard Deviation (Two Equivalent Forms)',
        expression: 'σ² = Σf(x − x̄)² / Σf   =   [Σ(fx²) / Σf] − (x̄)²   |   σ = √(σ²)',
        notes: 'The shortcut [Σ(fx²)/Σf] − x̄² avoids messy decimal subtractions whenever x̄ is non-integer!'
      },
      {
        label: 'Data Transformation Law',
        expression: 'If y = ax + b:   Mean(y) = a·Mean(x) + b   |   SD(y) = |a|·SD(x)   |   Var(y) = a²·Var(x)',
        notes: 'Adding constant b has ZERO effect on Range, IQR, Mean Deviation, Variance, or SD!'
      }
    ],
    sections: [
      {
        heading: 'Direct Deviation Method vs Computational Shortcut Formula',
        paragraphs: [
          'Why do we have two Variance formulas? When mean x̄ happens to be a neat integer like x̄ = 10, computing (x − x̄)² directly keeps arithmetic tiny (say 1², 2², 3²). However, when x̄ works out to an ugly decimal like 14.37, subtracting 14.37 and squaring every class midpoint invites rounding disasters!',
          'In those messy cases, deploy the computational formula: σ² = (Σfx² / Σf) − x̄²! Notice the two squares stay cleanly separated: compute fx² = x · (fx) (NEVER (fx)²!), sum Σ(fx²), divide by N = Σf, and subtract (x̄)² at the very end, then take square root for Standard Deviation σ.'
        ]
      },
      {
        heading: 'Instant Exam Check: Variance Is NEVER Negative & Shifts Don’t Change SD!',
        paragraphs: [
          'Notice that Σ(x − x̄) WITHOUT absolute bars or squares ALWAYS equals zero identically—that is why we use |x − x̄| (Mean Deviation) or (x − x̄)² (Variance). And because squares can never be negative, if your shortcut subtraction (Σfx²/Σf) − x̄² ever turns negative, STOP—you made an arithmetic mistake (most commonly computing (Σfx)² or (fx)² instead of f·x²)!',
          'Also watch for classic WAEC Paper 1 scaling puzzles: "If every student’s mark in a class is increased by 5 bonus marks, what happens to the Mean and Standard Deviation?" Mean increases by +5, while Standard Deviation remains 100% UNCHANGED because all gaps between students stayed identical!'
        ]
      }
    ],
    typesList: [
      {
        name: 'Range & Interquartile Spread',
        description: 'Fast non-parametric bounds (Max − Min and Q₃ − Q₁).',
        example: 'Dataset {2, 5, 6, 9, 100}: Range = 98 (skewed!), SD tells true cluster.'
      },
      {
        name: 'Mean Deviation',
        description: 'Averages absolute gaps |x − x̄| without squaring.',
        example: 'Scores {2, 4, 6} (x̄=4) ⇒ MD = (2 + 0 + 2)/3 = 4/3.'
      },
      {
        name: 'Variance & Standard Deviation',
        description: 'Root-mean-square spread returning original units.',
        example: 'If Variance = 16 cm², Standard Deviation = 4 cm.'
      }
    ],
    characteristics: [
      'SD = 0 if and only if EVERY observation in the dataset is identical',
      'Variance ≥ 0 always, and Standard Deviation shares the exact units of x (kg, cm, marks)',
      'Adding/subtracting a constant leaves SD, Variance, MD, and Range completely unchanged',
      'Multiplying every value by k scales SD by |k| and Variance by k²'
    ],
    advantages: [
      'Shortcut (Σfx²/Σf) − x̄² avoids decimal subtraction errors when x̄ is irrational/non-terminating',
      'Squaring penalises large outliers smoothly and feeds directly into normal distributions and regression',
      'Transformation law answers bonus-mark/currency-conversion SD questions mentally in 2 seconds'
    ],
    disadvantages: [
      'Squaring both f and x as (fx)² instead of f·x² inside Σ(fx²)! (Remember: x · (fx) = fx²!)',
      'Forgetting to subtract x̄² at the end of (Σfx²/Σf) − x̄², or forgetting the final square root for SD',
      'Forgetting to drop minus signs inside Mean Deviation Σ|x − x̄|, falsely getting MD = 0!'
    ],
    table: {
      title: 'Column Check for Grouped Standard Deviation (f·x² Shortcut)',
      headers: ['Quantity', 'Formula', 'Common Mistake Check'],
      rows: [
        ['Midpoint', 'x = (L + U)/2', 'Do NOT use upper limit'],
        ['fx column', 'f × x', 'Divide Σfx by Σf to find Mean x̄'],
        ['fx² column', 'x × (fx)  [same as f · x²]', 'NEVER compute (fx)²!'],
        ['Variance s²', '(Σfx² / Σf) − (x̄)²', 'Must be ≥ 0; check arithmetic if < 0'],
        ['Standard Dev s', '√(Variance)', 'Same unit as original data x']
      ]
    },
    diagram: {
      title: 'Effect of Adding (+b) vs Multiplying (×a) on Mean & Spread',
      ascii: `  Original Data:   [ *  * *  * ]         Mean = x̄,     SD = s
  Add +5 to all:        [ *  * *  * ]    Mean = x̄ + 5, SD = s    (Shifts only!)
  Multiply ×2 all: [ *   *   *   * ]     Mean = 2x̄,    SD = 2s   (Stretches ×2!)`,
      description: 'Rigidly shifting data moves the mean without changing spread; scaling stretches gaps and multiplies SD by |a|.'
    },
    workedExamples: [
      {
        problem: 'Find the Mean, Mean Deviation, Variance, and Standard Deviation of the numbers 2, 5, 6, 8, 9.',
        steps: [
          'Count n = 5. Sum = 2 + 5 + 6 + 8 + 9 = 30 ⇒ Mean x̄ = 30 / 5 = 6.',
          'Deviations (x − 6): −4, −1, 0, +2, +3.',
          'Absolute deviations |x − 6|: 4, 1, 0, 2, 3 ⇒ Sum = 10 ⇒ Mean Deviation = 10 / 5 = 2.',
          'Squared deviations (x − 6)²: 16, 1, 0, 4, 9 ⇒ Sum = 30.',
          'Variance s² = 30 / 5 = 6.',
          'Standard Deviation s = √6 ≈ 2.45 (to 2 d.p.).'
        ],
        answer: 'Mean = 6; MD = 2; Variance = 6; SD = √6 ≈ 2.45.'
      },
      {
        problem: 'For 10 values, Σx = 70 and Σx² = 650. Calculate the standard deviation, and state the new standard deviation if every original value is multiplied by 3 and increased by 4 (y = 3x + 4).',
        steps: [
          'Mean x̄ = 70 / 10 = 7.',
          'Variance s² = (Σx² / n) − (x̄)² = (650 / 10) − 7² = 65 − 49 = 16.',
          'Original Standard Deviation s = √16 = 4.',
          'Transformation y = 3x + 4: multiplying by 3 multiplies SD by 3, while adding +4 changes SD by 0!',
          'New SD(y) = 3 × 4 = 12 (while new Mean = 3(7) + 4 = 25).'
        ],
        answer: 'Original SD = 4; New SD = 12.'
      }
    ],
    keyPoints: [
      'Mean Deviation averages |x − x̄| (absolute gaps); Variance averages (x − x̄)².',
      'Standard Deviation = √(Variance), restoring the original units of the data.',
      'When x̄ is a messy decimal, use s² = (Σfx²/Σf) − x̄², computing fx² cleanly as x · (fx).',
      'Adding/subtracting a constant shifts Mean only—Variance and SD do NOT change.',
      'Multiplying every value by k multiplies SD by |k| and Variance by k².'
    ],
    topicSummary:
      'Measures of dispersion quantify data spread beyond central averages using range, absolute mean deviation, variance, and standard deviation alongside shift-and-scale invariance rules.',
    practiceQuestions: [
      {
        question: 'Calculate the standard deviation of the dataset 4, 4, 4, 4, 4.',
        answer: '0',
        explanation: 'All values equal the mean 4, so every deviation is 0.'
      },
      {
        question: 'Find the Mean Deviation of 3, 6, 7, 12.',
        answer: '2.5',
        explanation: 'x̄ = 28/4 = 7; |−4|+|−1|+|0|+|5| = 10; MD = 10/4 = 2.5.'
      },
      {
        question: 'If the variance of a distribution is 2.25 kg², what is its standard deviation?',
        answer: '1.5 kg',
        explanation: '√2.25 = 1.5 kg.'
      },
      {
        question: 'A dataset has mean 20 and standard deviation 5. If 10 is added to every observation, state the new mean and new standard deviation.',
        answer: 'New Mean = 30; New SD = 5',
        explanation: 'Shifting shifts the mean by +10 without affecting spread.'
      },
      {
        question: 'For 20 measurements, Σx = 120 and Σx² = 900. Find the variance.',
        answer: '9',
        explanation: 'x̄ = 6; Variance = (900/20) − 6² = 45 − 36 = 9.'
      },
      {
        question: 'Why must Σf(x − x̄)² NEVER be replaced by Σf(x − x̄) when measuring spread?',
        answer: 'Because positive and negative deviations around the mean ALWAYS cancel out to exactly zero.'
      }
    ]
  },
  {
    id: 'ss2-mathematics-t3-s3',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 22,
    title: 'Probability Laws & Venn Diagrams',
    summary:
      'Linking 2-set and 3-set Venn diagram region cardinalities to compound probability P(A ∪ B), "A only" P(A ∩ B′), De Morgan’s complement laws, and conditional checks inside Venn diagrams.',
    readMinutes: 16,
    notes: [],
    introduction:
      'When two or three characteristics overlap—such as students studying Mathematics, Physics, and Chemistry—listing isolated probabilities without drawing a Venn diagram invites double-counting. Mapping region frequencies directly onto a Venn rectangle gives exact numerators for "only A", "neither A nor B", "exactly two subjects", and conditional probabilities inside overlapping rings.',
    definitions: [
      {
        term: 'Probability Space Venn Diagram',
        meaning:
          'A Venn rectangle representing total sample probability 1 (or N students), partitioned into disjoint slices whose values sum strictly to 1 (or N).'
      },
      {
        term: '"A Only" Event (A ∩ B′)',
        meaning:
          'Elements belonging to A but outside B: P(A ∩ B′) = P(A) − P(A ∩ B).'
      },
      {
        term: 'Symmetric Difference (Exclusive OR)',
        meaning:
          'Event that EXACTLY ONE of A or B occurs (not both): P(A only) + P(B only) = P(A) + P(B) − 2P(A ∩ B).'
      },
      {
        term: 'De Morgan’s Probability Laws',
        meaning:
          'P(neither A nor B) = P((A ∪ B)′) = 1 − P(A ∪ B); and P(not BOTH A and B) = P((A ∩ B)′) = 1 − P(A ∩ B).'
      }
    ],
    formulas: [
      {
        label: 'Two-Event Venn Identities',
        expression: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)   |   P(A′ ∩ B′) = 1 − P(A ∪ B)',
        notes: 'For independent events only, substitute P(A ∩ B) = P(A) · P(B).'
      },
      {
        label: 'Exactly One of A or B',
        expression: 'P(exactly one) = P(A ∪ B) − P(A ∩ B) = P(A) + P(B) − 2P(A ∩ B)',
        notes: 'Adds left crescent (A only) + right crescent (B only), excluding middle overlap.'
      }
    ],
    sections: [
      {
        heading: 'Filling 2-Set and 3-Set Probability Venn Diagrams Without Overlap Errors',
        paragraphs: [
          'Whether working in counts (N = 100) or decimals summing to 1.00, ALWAYS fill from the CENTRE OUTWARD! Start at A ∩ B (or A ∩ B ∩ C in 3-set diagrams). Next, subtract the centre from each stated pairwise overlap so "B ∩ C" does NOT get written full-size in the two-way crescent!',
          'For example, if n(M ∩ P) = 12 and n(M ∩ P ∩ C) = 5, the two-only petal "M and P ONLY (not C)" holds 12 − 5 = 7! Once all inner slices are peeled outward cleanly, verify that every slice inside the rectangle adds to total N (or 1).'
        ]
      },
      {
        heading: 'Distinguishing Mutually Exclusive vs Independent Events inside Venn Diagrams',
        paragraphs: [
          'Students frequently confuse "Mutually Exclusive" with "Independent." Visually on a Venn diagram, two MUTUALLY EXCLUSIVE non-empty events do NOT touch at all (A ∩ B = ∅, zero overlap!), making P(A ∩ B) = 0 and P(A ∪ B) = P(A) + P(B).',
          'By contrast, two INDEPENDENT events with P(A) > 0 and P(B) > 0 MUST overlap on the Venn diagram because P(A ∩ B) = P(A) · P(B) > 0! Therefore two positive-probability events CANNOT be both mutually exclusive and independent at the same time!'
        ]
      }
    ],
    typesList: [
      {
        name: 'Two-Circle Probability Map',
        description: 'Four disjoint regions: A only, A∩B, B only, and Neither.',
        example: 'P(A)=0.5, P(B)=0.4, P(neither)=0.2 ⇒ P(A∪B)=0.8 ⇒ P(A∩B)=0.1.'
      },
      {
        name: 'Three-Circle Survey Map',
        description: 'Eight disjoint regions filled from triple intersection x outward.',
        example: '"Exactly two subjects" sums the three 2-way petals minus triple core.'
      },
      {
        name: 'Venn Conditional Extraction',
        description: 'Divide target overlap by entire circle probability of the "given" ring.',
        example: 'P(A | B) = P(A ∩ B) / P(B).'
      }
    ],
    characteristics: [
      'Sum of ALL disjoint regions inside rectangle equals 1 (probability) or N (counts)',
      'Mutually exclusive = separated circles (overlap = 0); Independent = overlapping circles with P(A∩B) = P(A)P(B)',
      'Centre-outward filling prevents counting triple/double overlaps twice',
      'Watch wording: "either A or B" (union A∪B) vs "either A or B, not both" (exclusive OR)'
    ],
    advantages: [
      'Four-region 2-set diagram resolves every De Morgan and conditional probability question instantly',
      'Visual separation clarifies immediately why mutually exclusive events (overlap 0) fail independence when P > 0',
      'Disjoint sums double-check arithmetic before answering multi-part exam prompts'
    ],
    disadvantages: [
      'Writing full n(A) inside "A only" without subtracting n(A ∩ B)',
      'Claiming "mutually exclusive means independent" (false—in fact they are opposites for P > 0!)',
      'Putting n(A ∩ B) directly into 3-set two-way petals without subtracting n(A ∩ B ∩ C)'
    ],
    table: {
      title: 'Mutually Exclusive vs Independent Events Comparison',
      headers: ['Property', 'Mutually Exclusive Events', 'Independent Events'],
      rows: [
        ['Meaning', 'Cannot happen together', 'One does NOT affect chance of other'],
        ['Overlap P(A ∩ B)', 'ALWAYS 0 (circles never touch)', 'P(A) × P(B) (circles MUST overlap if P > 0)'],
        ['Union P(A ∪ B)', 'P(A) + P(B)', 'P(A) + P(B) − P(A)P(B)'],
        ['Conditional P(A | B)', '0', 'P(A) (unchanged!)']
      ]
    },
    diagram: {
      title: 'Disjoint Four-Region Venn Map for P(A)=0.6, P(B)=0.5, P(A∩B)=0.2',
      ascii: `  +---------------------------------------+  U = 1.00
  |   +-----------+                       |
  |   | A only    |   Both   B only       |
  |   |   0.4   +-+---------+             |
  |   |         |0.2|  0.3  |             |
  |   +---------+-+         |             |
  |               +---------+             |
  |     Neither (A∪B)' = 0.1               |
  +---------------------------------------+  Check: 0.4 + 0.2 + 0.3 + 0.1 = 1.00`,
      description: 'Subtracting overlap 0.2 from 0.6 and 0.5 produces disjoint pieces 0.4, 0.2, 0.3, leaving 0.1 outside both circles.'
    },
    workedExamples: [
      {
        problem: 'Two events A and B have P(A) = 0.65, P(B) = 0.45, and P(neither A nor B) = 0.15. Calculate (a) P(A ∪ B), (b) P(A ∩ B), (c) P(only A or only B, not both), and (d) P(A | B).',
        steps: [
          '(a) Since "neither A nor B" sits outside A ∪ B: P(A ∪ B) = 1 − 0.15 = 0.85.',
          '(b) Rearrange Addition Law: P(A ∩ B) = P(A) + P(B) − P(A ∪ B) = 0.65 + 0.45 − 0.85 = 0.25.',
          '(c) "Only A" = 0.65 − 0.25 = 0.40; "Only B" = 0.45 − 0.25 = 0.20; sum = 0.40 + 0.20 = 0.60.',
          '(d) P(A | B) = P(A ∩ B) / P(B) = 0.25 / 0.45 = 5/9 (≈ 0.556).'
        ],
        answer: '(a) 0.85; (b) 0.25; (c) 0.60; (d) 5/9.'
      },
      {
        problem: 'Events X and Y are independent with P(X) = 0.4 and P(Y) = 0.3. Find P(neither X nor Y).',
        steps: [
          'Method 1 (Complement of Union): P(X ∩ Y) = 0.4 × 0.3 = 0.12.',
          'P(X ∪ Y) = 0.4 + 0.3 − 0.12 = 0.58 ⇒ P(neither) = 1 − 0.58 = 0.42.',
          'Method 2 (Independent Complements): Since X and Y are independent, X′ and Y′ are also independent: P(X′ ∩ Y′) = (1 − 0.4)(1 − 0.3) = 0.6 × 0.7 = 0.42!'
        ],
        answer: '0.42.'
      }
    ],
    keyPoints: [
      'Always fill probability Venn diagrams from the innermost overlap outward.',
      'P(neither A nor B) = 1 − P(A ∪ B).',
      'P(exactly one of A, B) = P(A ∪ B) − P(A ∩ B).',
      'Mutually exclusive means P(A ∩ B) = 0; independent means P(A ∩ B) = P(A)·P(B).',
      'When two events are independent, their complements X′ and Y′ are also independent.'
    ],
    topicSummary:
      'Probability Venn diagrams partition sample spaces into disjoint non-overlapping slices, resolving union, complement, exclusive-or, conditional, and independence laws cleanly.',
    practiceQuestions: [
      {
        question: 'If P(A) = 0.5, P(B) = 0.6, and P(A ∩ B) = 0.2, find P(A ∪ B) and P(neither A nor B).',
        answer: 'P(A ∪ B) = 0.9; P(neither) = 0.1',
        explanation: '0.5 + 0.6 − 0.2 = 0.9; 1 − 0.9 = 0.1.'
      },
      {
        question: 'Given P(A) = 0.4 and P(B) = 0.3 for MUTUALLY EXCLUSIVE events, find P(neither A nor B).',
        answer: '0.3',
        explanation: 'P(A ∪ B) = 0.4 + 0.3 = 0.7 ⇒ 1 − 0.7 = 0.3.'
      },
      {
        question: 'Given P(A) = 0.4 and P(B) = 0.3 for INDEPENDENT events, find P(A ∪ B).',
        answer: '0.58',
        explanation: '0.4 + 0.3 − (0.4×0.3) = 0.7 − 0.12 = 0.58.'
      },
      {
        question: 'In a survey, 70% read sports news, 50% read tech news, and everyone reads at least one. What percentage read BOTH?',
        answer: '20%',
        explanation: 'P(S ∪ T) = 100% ⇒ P(S ∩ T) = 70% + 50% − 100% = 20%.'
      },
      {
        question: 'If P(A) = 0.6, P(B) = 0.4, and P(A ∩ B) = 0.24, find P(A only).',
        answer: '0.36',
        explanation: '0.6 − 0.24 = 0.36.'
      },
      {
        question: 'Can two events with P(A) = 0.5 and P(B) = 0.4 ever be BOTH mutually exclusive AND independent?',
        answer: 'No — mutually exclusive forces P(A∩B) = 0, whereas independence forces P(A∩B) = 0.20.'
      }
    ]
  },
  {
    id: 'ss2-mathematics-t3-s4',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 23,
    title: 'Coordinate Geometry (Midpoint/Gradient)',
    summary:
      'Euclidean distance between points, midpoint & ratio-division formulas, slope/gradient m = Δy/Δx, collinearity tests, parallel vs perpendicular gradients (m₁m₂ = −1), and straight-line equations.',
    readMinutes: 16,
    notes: [],
    introduction:
      'René Descartes united algebra and Euclidean geometry on one coordinate grid: every straight road becomes a linear equation y = mx + c, right-angle street corners obey m₁m₂ = −1, and GPS distances become exact square roots. Mastering distance, midpoint, collinearity, and perpendicular bisectors builds the direct launchpad for SS3 calculus tangents and circle geometry.',
    definitions: [
      {
        term: 'Euclidean Distance',
        meaning:
          'Straight-line length joining A(x₁, y₁) to B(x₂, y₂) via Pythagoras: d = √[(x₂ − x₁)² + (y₂ − y₁)²].'
      },
      {
        term: 'Midpoint of a Segment',
        meaning:
          'The exact halfway point between A(x₁, y₁) and B(x₂, y₂): M = ((x₁ + x₂)/2, (y₁ + y₂)/2).'
      },
      {
        term: 'Gradient (Slope, m)',
        meaning:
          'Ratio of vertical rise to horizontal run along a line: m = (y₂ − y₁) / (x₂ − x₁) = tan θ, where θ is the angle with the positive x-axis.'
      },
      {
        term: 'Parallel vs Perpendicular Lines',
        meaning:
          'Non-vertical lines are parallel iff m₁ = m₂, and perpendicular (meeting at 90°) iff m₁ · m₂ = −1 (negative reciprocals: m₂ = −1/m₁).'
      },
      {
        term: 'Perpendicular Bisector',
        meaning:
          'The straight line crossing segment AB cleanly at its MIDPOINT M at a 90° angle (gradient −1/m_AB).'
      },
      {
        term: 'Collinear Points',
        meaning:
          'Three or more points lying on the exact same straight line—proved when gradient m_AB equals gradient m_BC.'
      }
    ],
    formulas: [
      {
        label: 'Distance, Midpoint & Gradient',
        expression: 'd = √[(x₂−x₁)² + (y₂−y₁)²]   |   M = ((x₁+x₂)/2, (y₁+y₂)/2)   |   m = (y₂ − y₁)/(x₂ − x₁)',
        notes: 'Keep point order consistent in m: if numerator does y₂ − y₁, denominator MUST do x₂ − x₁!'
      },
      {
        label: 'Equations of a Straight Line',
        expression: 'y − y₁ = m(x − x₁)   |   y = mx + c   |   x/a + y/b = 1 (intercepts a, b)',
        notes: 'Vertical line through x = k has undefined gradient; horizontal line y = k has gradient m = 0.'
      },
      {
        label: 'Internal Ratio Division (m : n)',
        expression: 'P = ((m x₂ + n x₁)/(m + n),  (m y₂ + n y₁)/(m + n))',
        notes: 'Notice cross-weighting: ratio m near A multiplies the FAR point B(x₂, y₂)!'
      }
    ],
    sections: [
      {
        heading: 'Finding Line Equations, Parallel/Perpendicular Shifts, and Bisectors',
        paragraphs: [
          'Always rearrange any general line ax + by + c = 0 into slope-intercept form y = (−a/b)x − c/b BEFORE reading gradient m—never assume the coefficient of x in 2x + 3y = 6 is the gradient! Dividing by 3 gives y = −(2/3)x + 2, so m = −2/3.',
          'To write the perpendicular bisector of A(1, 2) and B(5, 10): (1) Midpoint M = ((1+5)/2, (2+10)/2) = (3, 6); (2) Segment gradient m_AB = (10 − 2)/(5 − 1) = 8/4 = 2; (3) Perpendicular gradient m_perp = −1/2; (4) Point-slope through M(3, 6): y − 6 = −½(x − 3) ⇒ 2y − 12 = −x + 3 ⇒ x + 2y = 15!'
        ]
      },
      {
        heading: 'Proving Shapes (Right Triangles, Parallelograms, Rhombuses) on the Grid',
        paragraphs: [
          'Geometry proofs in coordinates become effortless calculations: to test whether ΔPQR is right-angled at Q, check m_PQ · m_QR = −1 (faster than squaring three distances!). To find the 4th vertex D of parallelogram ABCD given A, B, C, remember diagonals bisect each other at the SAME midpoint: Midpoint(AC) = Midpoint(BD) ⇒ x_A + x_C = x_B + x_D and y_A + y_C = y_B + y_D!'
        ]
      }
    ],
    typesList: [
      {
        name: 'Slope-Intercept vs General Form',
        description: 'Convert ax + by + c = 0 to y = mx + c to isolate m and y-intercept c.',
        example: '3x − 2y + 8 = 0 ⇒ y = (3/2)x + 4 (m = 3/2, c = 4).'
      },
      {
        name: 'Perpendicular Bisector & Altitude',
        description: 'Uses negative reciprocal m₂ = −1/m₁ passing through midpoint or opposite vertex.',
        example: 'Gradient 3/4 ⇒ perpendicular gradient −4/3.'
      },
      {
        name: 'Internal Ratio Partition',
        description: 'Finds point dividing AB in ratio k : l using cross-weighted coordinates.',
        example: 'Ratio 1:2 from (0,0) to (6,9) lands at (2, 3).'
      }
    ],
    characteristics: [
      'Positive gradient slopes upward left→right; negative gradient slopes downward',
      'Parallel lines share identical m; perpendicular lines satisfy m₁·m₂ = −1 (unless horizontal 0 ⊥ vertical ∞)',
      'Order of subtracting (y₂ − y₁)/(x₂ − x₁) must match between top and bottom',
      'Midpoint of diagonals coincides for every parallelogram, rectangle, rhombus, and square'
    ],
    advantages: [
      'Point-slope formula y − y₁ = m(x − x₁) generates exact equations without solving separately for c first',
      'Diagonal-midpoint shortcut finds the 4th vertex of a parallelogram in one mental addition/subtraction',
      'Gradient comparison proves collinearity far faster than checking d_AB + d_BC = d_AC with messy square roots'
    ],
    disadvantages: [
      'Reading gradient directly from 4x + 2y = 7 as m = 4 instead of −4/2 = −2',
      'Flipping subtraction order into (y₂ − y₁)/(x₁ − x₂), reversing the gradient’s sign!',
      'Using (x₁ − x₂)/2 instead of (x₁ + x₂)/2 for midpoint coordinates'
    ],
    table: {
      title: 'Coordinate Geometry Formula Quick Reference',
      headers: ['Target Property', 'Formula', 'Condition / Check'],
      rows: [
        ['Distance AB', '√[(x₂−x₁)² + (y₂−y₁)²]', 'Always ≥ 0'],
        ['Midpoint AB', '((x₁+x₂)/2, (y₁+y₂)/2)', 'ADD coordinates, divide by 2'],
        ['Gradient m', '(y₂ − y₁)/(x₂ − x₁)', 'm₁ = m₂ (∥); m₁m₂ = −1 (⊥)'],
        ['Line through (x₁, y₁)', 'y − y₁ = m(x − x₁)', 'Clear fractions cleanly into ax + by = c']
      ]
    },
    diagram: {
      title: 'Perpendicular Lines (m₁ · m₂ = −1) & Gradient Rise/Run',
      ascii: `      y ^       /  L₁ (m₁ = 2)
        |      /
        |     *------*  Run = Δx
        |    /\\ 90°  | Rise = Δy
        |   /  \\     +----  m₁ = Δy/Δx
        +-------\\---------> x
                 \\  L₂ (m₂ = -1/2)`,
      description: 'Rotating a gradient triangle 90° swaps rise and run while flipping positive slope into negative slope: m₁m₂ = −1.'
    },
    workedExamples: [
      {
        problem: 'Find the equation of the perpendicular bisector of the line segment joining P(−2, 3) and Q(6, 7), giving your answer in the form ax + by + c = 0.',
        steps: [
          'Midpoint M of PQ = ((−2 + 6)/2, (3 + 7)/2) = (4/2, 10/2) = (2, 5).',
          'Gradient of PQ: m_PQ = (7 − 3) / (6 − (−2)) = 4 / 8 = 1/2.',
          'Perpendicular gradient: m_perp = −1 / (1/2) = −2.',
          'Use point-slope through M(2, 5): y − 5 = −2(x − 2) = −2x + 4.',
          'Rearrange into standard form: 2x + y − 9 = 0.'
        ],
        answer: '2x + y − 9 = 0.'
      },
      {
        problem: 'Given that points A(1, 2), B(3, k), and C(7, 14) are collinear, find the value of k.',
        steps: [
          'Collinear points share identical gradient across any pair: m_AC = m_AB.',
          'Compute m_AC = (14 − 2) / (7 − 1) = 12 / 6 = 2.',
          'Equate to m_AB: (k − 2) / (3 − 1) = 2 ⇒ (k − 2) / 2 = 2.',
          'Multiply by 2: k − 2 = 4 ⇒ k = 6.'
        ],
        answer: 'k = 6.'
      }
    ],
    keyPoints: [
      'Always convert ax + by + c = 0 to y = mx + c before stating gradient m.',
      'Parallel lines have m₁ = m₂; perpendicular lines satisfy m₁·m₂ = −1.',
      'To build a perpendicular bisector, use the MIDPOINT and the NEGATIVE RECIPROCAL gradient.',
      'Test collinearity simply by showing gradient AB = gradient BC.',
      'Midpoint averages coordinates with +, while gradient subtracts with − in matching order.'
    ],
    topicSummary:
      'Coordinate geometry translates lines, segments, collinearity, and right angles into clean algebraic operations via Euclidean distance, midpoint averaging, and slope orthogonality.',
    practiceQuestions: [
      {
        question: 'Find the distance and midpoint between (−1, 4) and (5, −4).',
        answer: 'Distance = 10; Midpoint = (2, 0)',
        explanation: 'd = √[(6)² + (−8)²] = √100 = 10; M = (4/2, 0/2) = (2, 0).'
      },
      {
        question: 'What is the gradient of the line 3x + 4y − 12 = 0?',
        answer: '−3/4',
        explanation: 'y = −(3/4)x + 3 ⇒ m = −3/4.'
      },
      {
        question: 'Write the equation of the line through (2, −3) parallel to y = 4x − 1.',
        answer: 'y = 4x − 11',
        explanation: 'm = 4; y − (−3) = 4(x − 2) ⇒ y + 3 = 4x − 8 ⇒ y = 4x − 11.'
      },
      {
        question: 'If line 2x − ky = 5 is perpendicular to y = 3x + 1, find k.',
        answer: 'k = −6',
        explanation: 'Line 1 gradient = 2/k; perpendicular to 3 means (2/k)(3) = −1 ⇒ k = −6.'
      },
      {
        question: 'Find the acute angle the line y = x + 5 makes with the positive x-axis.',
        answer: '45°',
        explanation: 'tan θ = m = 1 ⇒ θ = 45°.'
      },
      {
        question: 'Three vertices of parallelogram ABCD in order are A(1, 1), B(5, 2), and C(6, 5). Find D.',
        answer: '(2, 4)',
        explanation: 'A + C = B + D ⇒ (1+6 − 5, 1+5 − 2) = (2, 4).'
      }
    ]
  },
  {
    id: 'ss2-mathematics-t3-s5',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 24,
    title: 'Linear Transformation Matrices Intro',
    summary:
      'Representing geometric plane points as 2×1 column vectors, applying 2×2 transformation matrices (reflection, rotation, enlargement, shear), reading unit-square columns i′ & j′, and area scale factor |det M|.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Video games, smartphone screen rotations, and engineering CAD programs move, flip, zoom, and tilt millions of 2D coordinates simultaneously using just four numbers packed inside a 2×2 matrix! Reading how a transformation sends the two unit basis vectors i = (1, 0) and j = (0, 1) immediately builds its exact 2×2 matrix—without cramming dozens of formulas—while its determinant reveals how much area stretches or flips.',
    definitions: [
      {
        term: 'Transformation Matrix M',
        meaning:
          'A 2×2 matrix [[a, b], [c, d]] mapping any point (x, y) cleanly to image (x′, y′) via matrix multiplication M · [x; y] = [ax + by; cx + dy].'
      },
      {
        term: 'Unit Basis Column Trick (i′ and j′)',
        meaning:
          'Because M·[1;0] = first column [a; c] and M·[0;1] = second column [b; d], placing image of (1, 0) in Column 1 and image of (0, 1) in Column 2 builds ANY linear 2×2 matrix instantly!'
      },
      {
        term: 'Area Scale Factor (|det M|)',
        meaning:
          'Under matrix M = [[a, b], [c, d]], any polygon’s area multiplies by |ad − bc|; negative determinant indicates orientation reversal (such as a reflection).'
      },
      {
        term: 'Composite Transformation (B followed by A)',
        meaning:
          'Applying matrix B FIRST and then matrix A multiplies LEFTWARD as A · B (reverse order of English text!), since A(Bv) = (AB)v.'
      },
      {
        term: 'Inverse Transformation (M⁻¹)',
        meaning:
          'The reverse matrix sending image (x′, y′) back to original object (x, y), defined as [1/(ad − bc)] · [[d, −b], [−c, a]] whenever ad − bc ≠ 0.'
      }
    ],
    formulas: [
      {
        label: 'Point Mapping & Determinant Area Law',
        expression: '[x′; y′] = [[a, b], [c, d]] [x; y]   |   Area(Image) = |ad − bc| × Area(Object)',
        notes: 'Every point transforms as a 2×1 COLUMN vector on the right of the 2×2 matrix!'
      },
      {
        label: 'Standard Matrices via Unit Columns',
        expression: 'Reflect x-axis: [[1,0],[0,−1]]  |  Reflect y=x: [[0,1],[1,0]]  |  Rot +90°: [[0,−1],[1,0]]  |  Enlarge k: [[k,0],[0,k]]',
        notes: 'Derive any matrix effortlessly by sketching where (1,0) and (0,1) move!'
      }
    ],
    sections: [
      {
        heading: 'Building Any 2×2 Transformation Matrix From (1, 0) and (0, 1)',
        paragraphs: [
          'Never waste effort cramming eight arbitrary tables of ±1s! Suppose an exam asks for the matrix of a 90° ANTICLOCKWISE rotation about the origin. Sketch (1, 0) on the x-axis: rotating +90° swings it straight up onto the positive y-axis at (0, 1) ⇒ Column 1 is [0; 1]! Next sketch (0, 1) on the y-axis: rotating +90° swings it left onto the negative x-axis at (−1, 0) ⇒ Column 2 is [−1; 0]! Glue both columns together: [[0, −1], [1, 0]]!',
          'That one trick works for reflections across y = −x (i→(0,−1), j→(−1,0) ⇒ [[0, −1], [−1, 0]]), 180° turns ([[−1, 0], [0, −1]]), shears parallel to axes, and enlargements!'
        ]
      },
      {
        heading: 'Composite Matrix Order and Determinant Area Scaling',
        paragraphs: [
          'If transformation T₁ is applied FIRST and T₂ is applied SECOND, a vector p undergoes T₂(T₁p) = (T₂T₁)p. Remember matrix multiplication is NOT commutative (T₂T₁ ≠ T₁T₂ in general)—so put the SECOND transformation on the LEFT!',
          'Meanwhile, suppose triangle ΔABC of area 12 cm² is mapped by M = [[3, 1], [1, 2]]. Without even plotting A, B, or C, compute determinant det M = (3)(2) − (1)(1) = 6 − 1 = 5. Image area is instantly 5 × 12 = 60 cm²! If det M = −4, image area multiplies by |−4| = 4 (never write a negative area—the minus sign simply tells you the shape flipped like a mirror!).'
        ]
      }
    ],
    typesList: [
      {
        name: 'Reflections & Rotations (Isometries)',
        description: 'Preserve shape and area: |det M| = 1 (det = −1 reflection, det = +1 rotation).',
        example: 'Reflect across y-axis: [[−1, 0], [0, 1]] (det = −1).'
      },
      {
        name: 'Enlargement (Scale k)',
        description: 'Stretches all lengths by k and area by k²: [[k, 0], [0, k]].',
        example: 'k = 3 multiplies area by 3² = 9.'
      },
      {
        name: 'Shear & Stretch',
        description: 'Shear slides parallel to an invariant line (area conserved, det = 1); stretch scales one axis only.',
        example: 'Horizontal shear factor 2: [[1, 2], [0, 1]].'
      }
    ],
    characteristics: [
      'Origin (0, 0) ALWAYS remains fixed under every 2×2 linear matrix M',
      'det M = +1 preserves both area and orientation (rotation/shear); det M = −1 flips orientation (reflection)',
      'If det M = 0, the transformation flattens 2D space onto a single line or point (singular/non-invertible)',
      'Always write column 1 = image of (1, 0) and column 2 = image of (0, 1)'
    ],
    advantages: [
      'Unit-column method derives every geometric matrix accurately from a 5-second sketch',
      '|det M| computes transformed areas instantaneously without calculating transformed vertices',
      'Inverse matrix M⁻¹ recovers original coordinates directly from transformed images'
    ],
    disadvantages: [
      'Multiplying composite transformations in English left-to-right order (T₁T₂ instead of T₂T₁)',
      'Reporting negative triangle area when det M < 0 instead of taking |det M|',
      'Swapping image of (1, 0) into Row 1 instead of Column 1!'
    ],
    table: {
      title: 'Quick Matrix Gallery Built from Unit Columns i′ and j′',
      headers: ['Geometric Transformation', 'Image of (1, 0)', 'Image of (0, 1)', '2×2 Matrix'],
      rows: [
        ['Reflection in x-axis (y = 0)', '(1, 0)', '(0, −1)', '[[1, 0], [0, −1]]'],
        ['Reflection in y = x', '(0, 1)', '(1, 0)', '[[0, 1], [1, 0]]'],
        ['Rotation +90° (anticlockwise)', '(0, 1)', '(−1, 0)', '[[0, −1], [1, 0]]'],
        ['Rotation 180° about O', '(−1, 0)', '(0, −1)', '[[−1, 0], [0, −1]]'],
        ['Enlargement scale k about O', '(k, 0)', '(0, k)', '[[k, 0], [0, k]]']
      ]
    },
    diagram: {
      title: 'Building a 2×2 Matrix Visually from Unit Vectors i & j',
      ascii: `      y ^                 Rotate +90°:
    j(0,1)*                    i(1,0) ---> (0, 1)  [Col 1]
        |                      j(0,1) ---> (-1, 0) [Col 2]
  ------+----*---> x
        |   i(1,0)        Matrix = [ 0  -1 ]
                                   [ 1   0 ]`,
      description: 'Tracking where (1,0) and (0,1) land fills the two columns of the 2×2 transformation matrix directly.'
    },
    workedExamples: [
      {
        problem: 'Matrix M = [[2, 1], [−1, 3]] maps ΔABC with vertices A(1, 0), B(3, 2), and C(0, 4) onto ΔA′B′C′. Find (a) the coordinates of B′, and (b) given Area(ΔABC) = 5 units², find Area(ΔA′B′C′).',
        steps: [
          '(a) Multiply M by column vector B = [3; 2]:',
          '  x′ = 2(3) + 1(2) = 6 + 2 = 8.',
          '  y′ = −1(3) + 3(2) = −3 + 6 = 3 ⇒ B′(8, 3).',
          '(b) Compute determinant of M: det M = (2)(3) − (1)(−1) = 6 + 1 = 7.',
          'Multiply original area by |det M|: Area(ΔA′B′C′) = 7 × 5 = 35 square units.'
        ],
        answer: '(a) B′(8, 3); (b) Area(ΔA′B′C′) = 35 sq. units.'
      },
      {
        problem: 'Find the single 2×2 matrix representing a reflection in the x-axis (R) FOLLOWED BY a 90° anticlockwise rotation about the origin (T), and identify what single reflection this composite equals.',
        steps: [
          'R = [[1, 0], [0, −1]] (applied FIRST); T = [[0, −1], [1, 0]] (applied SECOND).',
          'Multiply in reverse written order T · R:',
          '  Row 1 of T × Col 1,2 of R: [0(1)+(−1)(0), 0(0)+(−1)(−1)] = [0, 1].',
          '  Row 2 of T × Col 1,2 of R: [1(1)+0(0), 1(0)+0(−1)] = [1, 0].',
          'Resulting matrix = [[0, 1], [1, 0]], which maps (1,0)→(0,1) and (0,1)→(1,0)—exactly reflection across y = x!'
        ],
        answer: '[[0, 1], [1, 0]] (reflection in the line y = x).'
      }
    ],
    keyPoints: [
      'Column 1 holds the image of (1, 0); Column 2 holds the image of (0, 1).',
      'Transformed area ALWAYS multiplies original area by |det M| = |ad − bc|.',
      '"Transform A followed by B" evaluates as B · A (second transformation on the LEFT).',
      'Every 2×2 matrix fixes the origin (0, 0) invariant.',
      'A zero determinant (det M = 0) collapses areas to zero and has no inverse.'
    ],
    topicSummary:
      'Linear transformation matrices encode plane rotations, reflections, stretches, shears, and compositions compactly in 2×2 arrays whose determinants govern area scaling and invertibility.',
    practiceQuestions: [
      {
        question: 'Find the image of point P(−3, 4) under the matrix [[0, −1], [1, 0]].',
        answer: 'P′(−4, −3)',
        explanation: 'x′ = 0(−3) + (−1)(4) = −4; y′ = 1(−3) + 0(4) = −3 (90° anticlockwise turn).'
      },
      {
        question: 'A square of area 9 cm² is transformed by matrix [[4, 1], [2, 3]]. Find the image area.',
        answer: '90 cm²',
        explanation: 'det = 4(3) − 1(2) = 10 ⇒ Image area = 10 × 9 = 90 cm².'
      },
      {
        question: 'Write down the 2×2 matrix that leaves (1, 0) fixed and sends (0, 1) to (3, 1) (horizontal shear).',
        answer: '[[1, 3], [0, 1]]',
        explanation: 'Place (1, 0) as Column 1 and (3, 1) as Column 2.'
      },
      {
        question: 'If matrix M maps (2, 1) to (5, 7), what must M⁻¹ map (5, 7) to?',
        answer: '(2, 1)',
        explanation: 'The inverse matrix reverses the forward mapping identically.'
      },
      {
        question: 'Matrix A has determinant −3 and transforms a polygon of area 14 cm². What is the new polygon’s area?',
        answer: '42 cm²',
        explanation: '|−3| × 14 = 42 cm² (minus sign indicates flipped orientation, not negative area).'
      },
      {
        question: 'Why does translation by vector (3, −2) NOT have a 2×2 matrix representation?',
        answer: 'Because every 2×2 matrix multiplication maps (0, 0) to (0, 0), whereas translation moves the origin to (3, −2).'
      }
    ]
  }
];
