import type { LessonTopic } from '../../types';

export const MATH_SS2_T3A_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-math-7',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 17,
    title: 'Linear Inequalities',
    summary:
      'Solving compound one-variable inequalities (a ≤ bx + c < d), absolute-value inequalities |x − a| < r, quadratic inequalities via sign charts/roots, and integer-range constraints.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Real systems operate inside safe tolerance bands: blood pressure cannot fall too low OR surge too high, a lift holds at most 800 kg, and a quadratic profit margin turns positive only between two break-even sales levels. Solving compound one-variable inequalities, absolute-value bands, and quadratic inequalities with sign charts protects against the fatal mistake of dividing by negative numbers without flipping the inequality symbol.',
    definitions: [
      {
        term: 'Compound (Double) Inequality',
        meaning:
          'Two inequalities joined simultaneously as a < bx + c ≤ d, requiring BOTH inequalities to hold at the same time (AND intersection).'
      },
      {
        term: 'Negative Multiplier Flip Rule',
        meaning:
          'Multiplying or dividing every term of an inequality by a negative number REVERSES the inequality direction (< flips to >, ≥ flips to ≤).'
      },
      {
        term: 'Quadratic Inequality',
        meaning:
          'An inequality of the form ax² + bx + c > 0 (or <, ≤, ≥ 0), solved by finding critical roots first and testing intervals or reading a parabola sketch.'
      },
      {
        term: 'Absolute Value Distance Inequality',
        meaning:
          '|x − c| < r expresses all points within distance r of centre c: c − r < x < c + r; whereas |x − c| > r lies outside: x < c − r OR x > c + r.'
      },
      {
        term: 'Integral (Integer) Solution Set',
        meaning:
          'Listing every whole integer inside a boundary interval—distinguishing open endpoints (not included) from closed endpoints (included).'
      }
    ],
    formulas: [
      {
        label: 'Quadratic Inequality Rule (for a > 0, roots α < β)',
        expression: '(x − α)(x − β) < 0 ⇒ α < x < β (Inside!)   |   (x − α)(x − β) > 0 ⇒ x < α or x > β (Outside!)',
        notes: 'Make sure leading x² coefficient a > 0 FIRST before applying the "Less = Inside, GreatOR = Outside" shortcut!'
      },
      {
        label: 'Modulus Interval Rules',
        expression: '|u| ≤ k ⇔ −k ≤ u ≤ k   |   |u| ≥ k ⇔ u ≤ −k or u ≥ k',
        notes: 'For k > 0; |u| < −2 has NO real solution because absolute value is never negative.'
      }
    ],
    sections: [
      {
        heading: 'Compound Inequalities and Integer Range Counting',
        paragraphs: [
          'When solving a double inequality with variables ONLY in the middle—like −7 ≤ 3 − 2x < 11—operate symmetrically on all THREE parts: subtract 3 across (−10 ≤ −2x < 8), then divide by −2 and FLIP BOTH SIGNS IMMEDIATELY: 5 ≥ x > −4, i.e., −4 < x ≤ 5.',
          'Whenever x appears in outer wings too—such as x + 1 < 2x − 3 ≤ x + 7—NEVER try to subtract x unevenly! Split cleanly into TWO separate inequalities joined by AND: (1) x + 1 < 2x − 3 ⇒ x > 4, AND (2) 2x − 3 ≤ x + 7 ⇒ x ≤ 10. Intersecting both yields 4 < x ≤ 10, holding integers {5, 6, 7, 8, 9, 10}.'
        ]
      },
      {
        heading: 'Solving Quadratic Inequalities Without Guessing',
        paragraphs: [
          'To solve x² − 2x − 15 > 0, NEVER factorise blindly to write "x > 5 and x > −3"! Factorise to find the TWO boundary zeroes where the expression switches sign: (x − 5)(x + 3) = 0 ⇒ critical values x = −3 and x = 5.',
          'Because the coefficient of x² is +1 (> 0), the parabola opens upward—dipping BELOW zero between −3 and 5, and sitting ABOVE zero outside −3 and 5! Therefore x² − 2x − 15 > 0 holds strictly outside: x < −3 or x > 5!'
        ]
      }
    ],
    typesList: [
      {
        name: 'Double-Sided Compound Inequality',
        description: 'Split into LHS ≤ Mid AND Mid ≤ RHS whenever x appears outside the middle.',
        example: '2x − 1 < 3x + 2 < 2x + 7 ⇒ −3 < x < 5.'
      },
      {
        name: 'Quadratic Interval Inequality',
        description: 'Find roots α < β, draw upward parabola/sign line, pick inside (<0) or outside (>0).',
        example: 'x² − 9 ≤ 0 ⇒ −3 ≤ x ≤ 3.'
      },
      {
        name: 'Modulus Tolerance Band',
        description: '|x − target| ≤ tolerance traps values symmetrically around target.',
        example: '|x − 5| < 2 ⇒ 3 < x < 7.'
      }
    ],
    characteristics: [
      'Dividing or multiplying by ANY negative number flips < ↔ > and ≤ ↔ ≥',
      'Closed dot ● represents ≤ or ≥; Open ring ○ represents strict < or > on a number line',
      'Quadratic inequalities produce ONE merged interval (α < x < β) OR TWO disjoint rays (x < α or x > β)',
      'NEVER write impossible merged chains like 5 < x < −3 when x < −3 OR x > 5 is meant!'
    ],
    advantages: [
      'Splitting compound x-on-wings inequalities prevents unbalanced variable subtraction',
      'Upward-parabola rule ("Less is Between, GreatOR is Outside") solves every quadratic inequality in seconds',
      'Number-line open/closed dots verify compound AND intersections vs OR unions visually'
    ],
    disadvantages: [
      'Writing "x > 5 or x > −3" from (x − 5)(x + 3) > 0 (ignoring the flipped sign on x + 3 < 0!)',
      'Dividing −2x ≤ 8 by −2 and writing x ≤ −4 instead of flipping to x ≥ −4',
      'Including strict endpoints inside integer lists (e.g., listing 4 inside 4 < x ≤ 7)'
    ],
    table: {
      title: 'Number Line & Interval Notation Guide',
      headers: ['Inequality', 'Endpoint Dot', 'Integer List Example', 'Quadratic Type (a > 0)'],
      rows: [
        ['−2 < x ≤ 2', '○ at −2, ● at 2', '{−1, 0, 1, 2}', 'Closed/Open bounded span'],
        ['(x − 1)(x − 4) < 0', 'Open at 1 and 4', '{2, 3}', 'Strictly BETWEEN roots: 1 < x < 4'],
        ['(x − 1)(x − 4) ≥ 0', 'Closed at 1 and 4', '{..., −1, 0, 1, 4, 5, ...}', 'OUTSIDE rays: x ≤ 1 or x ≥ 4'],
        ['|x − 3| ≤ 2', 'Closed at 1 and 5', '{1, 2, 3, 4, 5}', 'Symmetric band 1 ≤ x ≤ 5']
      ]
    },
    diagram: {
      title: 'Sign-Chart Parabola vs Number Line for x² − x − 6 ≤ 0',
      ascii: `      (+)       |      (-)      |      (+)
  --------------+---------------+--------------->
               -2               3
  Roots: (x + 2)(x - 3) = 0  =>  x = -2, 3
  Since <= 0 wants (-) region WITH boundaries:  ●===========●  =>  -2 <= x <= 3`,
      description: 'Testing one value (e.g., x = 0 gives −6 < 0) confirms the middle segment is negative while both outer rays stay positive.'
    },
    workedExamples: [
      {
        problem: 'Find the range of values of x satisfying the quadratic inequality 6 + x − x² > 0, and list all positive integers inside the range.',
        steps: [
          'Notice the leading x² term is NEGATIVE (−x²)! Multiply both sides by −1 and FLIP > to <:',
          'x² − x − 6 < 0.',
          'Factorise: (x − 3)(x + 2) < 0 ⇒ critical roots are x = −2 and x = 3.',
          'For upward x² − x − 6 < 0, valid region lies strictly BETWEEN the two roots: −2 < x < 3.',
          'Integers inside (−2, 3) are {−1, 0, 1, 2}; strictly POSITIVE integers are {1, 2}.'
        ],
        answer: 'Range: −2 < x < 3; positive integers: {1, 2}.'
      },
      {
        problem: 'Solve the compound inequality 3x − 4 < 5x + 2 ≤ 3x + 10 and show the solution interval.',
        steps: [
          'Split into TWO simultaneous inequalities connected by AND:',
          'Part 1: 3x − 4 < 5x + 2 ⇒ −6 < 2x ⇒ x > −3.',
          'Part 2: 5x + 2 ≤ 3x + 10 ⇒ 2x ≤ 8 ⇒ x ≤ 4.',
          'Combine intersection: −3 < x ≤ 4 (open circle at −3, closed dot at 4).'
        ],
        answer: '−3 < x ≤ 4.'
      }
    ],
    keyPoints: [
      'Multiply/divide by a negative number ⇒ ALWAYS reverse the inequality sign.',
      'Make x² coefficient positive first, then use "Between roots for < 0" and "Outside roots for > 0".',
      'Split compound inequalities whenever the variable appears outside the middle expression.',
      'Use open circle ○ for strict (<, >) and solid dot ● for inclusive (≤, ≥) endpoints.',
      'Never multiply an algebraic inequality by unknown x unless you know x is strictly positive!'
    ],
    topicSummary:
      'Linear, modulus, and quadratic inequalities determine exact bounded or ray solution sets using sign-flip discipline, split-clause intersections, and parabola root intervals.',
    practiceQuestions: [
      {
        question: 'Solve for x: 5 − 3x ≥ 17.',
        answer: 'x ≤ −4',
        explanation: '−3x ≥ 12 ⇒ divide by −3 and flip ≥ to ≤ ⇒ x ≤ −4.'
      },
      {
        question: 'Find the range of values of x for which x² − 5x + 4 ≤ 0.',
        answer: '1 ≤ x ≤ 4',
        explanation: '(x − 1)(x − 4) ≤ 0 ⇒ closed interval between roots 1 and 4.'
      },
      {
        question: 'List all integer values of x satisfying −5 < 2x − 1 ≤ 5.',
        answer: '{−1, 0, 1, 2, 3}',
        explanation: '−4 < 2x ≤ 6 ⇒ −2 < x ≤ 3.'
      },
      {
        question: 'Solve |x − 4| < 3.',
        answer: '1 < x < 7',
        explanation: '−3 < x − 4 < 3 ⇒ add 4 across ⇒ 1 < x < 7.'
      },
      {
        question: 'Solve x² > 16.',
        answer: 'x < −4 or x > 4',
        explanation: '(x − 4)(x + 4) > 0 holds strictly outside [−4, 4].'
      },
      {
        question: 'Why does the inequality −x² + 9 > 0 become x² − 9 < 0 after multiplying by −1?',
        answer: 'Multiplying both sides of an inequality by negative −1 always reverses > into <.'
      }
    ]
  },
  {
    id: 'ss2-math-8',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 18,
    title: 'Statistics: Cumulative Frequency & Ogive',
    summary:
      'Building cumulative frequency tables, plotting smooth S-shaped ogives strictly against Upper Class Boundaries, and reading Median, Quartiles (Q₁, Q₃), Interquartile Range, and Percentiles.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Knowing that a class averaged 62% does not tell a university admissions officer what score separates the top 10% of applicants or the middle half of students. Adding frequencies step by step into a Cumulative Frequency distribution and plotting an S-shaped Ogive against Upper Class Boundaries unlocks every percentile, quartile, and pass-rate threshold instantly across WAEC Paper 2.',
    definitions: [
      {
        term: 'Cumulative Frequency (cf)',
        meaning:
          'Running cumulative total of all observations falling at or below each class interval’s Upper Class Boundary; the last row MUST equal total N = Σf.'
      },
      {
        term: 'Ogive (Cumulative Frequency Curve)',
        meaning:
          'A smooth increasing S-shaped curve plotted with Upper Class Boundaries (UCB) on the x-axis and Cumulative Frequency (cf) on the y-axis, anchored to 0 at the first Lower Class Boundary.'
      },
      {
        term: 'Lower Quartile (Q₁ / 25th Percentile)',
        meaning:
          'The value at cumulative count N/4 (or 0.25N), below which 25% of observations fall.'
      },
      {
        term: 'Median (Q₂ / 50th Percentile)',
        meaning:
          'The value at cumulative count N/2 (or 0.5N), dividing the ordered distribution cleanly in half.'
      },
      {
        term: 'Upper Quartile (Q₃ / 75th Percentile)',
        meaning:
          'The value at cumulative count 3N/4 (or 0.75N), below which 75% of observations fall.'
      },
      {
        term: 'Interquartile & Semi-Interquartile Range',
        meaning:
          'IQR = Q₃ − Q₁ (spread of the middle 50%); Semi-Interquartile Range (Quartile Deviation) = ½(Q₃ − Q₁).'
      }
    ],
    formulas: [
      {
        label: 'Ogive Quartile Positions',
        expression: 'Q₁ at 0.25N   |   Median Q₂ at 0.50N   |   Q₃ at 0.75N   |   Pₖ at (k/100)N',
        notes: 'Use exact N/4, N/2, 3N/4 for continuous grouped ogives; drop vertically from curve to horizontal axis!'
      },
      {
        label: 'Quartile Spread & Algebraic Grouped Median',
        expression: 'IQR = Q₃ − Q₁   |   SIQR = (Q₃ − Q₁)/2   |   Median = LCB + [(N/2 − cf_prev)/f_med] × c',
        notes: 'Interpolation formula computes exact algebraic grouped median whenever graph reading isn’t required.'
      }
    ],
    sections: [
      {
        heading: 'Golden Plotting Rules: Plot Against Upper Class Boundaries—NEVER Midpoints!',
        paragraphs: [
          'The single biggest error in WAEC Ogive questions is plotting cumulative frequency against class midpoints! Think logically: "cumulative frequency ≤ class" counts EVERY score up to the TOP edge (Upper Class Boundary) of that interval! For integer classes 10–19 (f = 5), 20–29 (f = 12), 30–39 (f = 8), always add an anchor point (9.5, 0) at cf = 0, then plot (19.5, 5), (29.5, 17), (39.5, 25).',
          'Draw ONE smooth freehand S-curve passing cleanly through all plotted dots—never use a ruler unless the question explicitly asks for a cumulative frequency POLYGON!'
        ]
      },
      {
        heading: 'Reading Both Directions on the Ogive (Score ↔ Student Count)',
        paragraphs: [
          'WAEC tests TWO reading directions: (1) Vertical → Horizontal: "Estimate the 80th percentile" means go to 0.80 × N on the vertical cf axis, move right horizontally to hit the curve, and drop straight down to read the horizontal score! (2) Horizontal → Vertical: "How many scored MORE than 65?" means go to 65 on the horizontal axis, move up to the curve, read cumulative cf at or below 65, and SUBTRACT from total N (Students > 65 = N − cf(65))!',
          'Read that phrase TWICE every exam: "at most 65" reads cf directly; "MORE than 65" subtracts N − cf(65)!'
        ]
      }
    ],
    typesList: [
      {
        name: 'Table-to-Ogive Plotting',
        description: 'Anchor at (First LCB, 0), plot every (UCB, cf), draw smooth S-curve.',
        example: 'Total N = 80 ⇒ Q₁ at 20, Median at 40, Q₃ at 60.'
      },
      {
        name: 'Pass-Mark / Threshold Count',
        description: 'Read cf at boundary X; pass count (> X) equals N − cf.',
        example: 'If N=100 and cf(50)=34, then 100 − 34 = 66 passed above 50.'
      },
      {
        name: 'Algebraic Median Formula',
        description: 'Linear interpolation inside median class containing N/2.',
        example: 'LCB + [(N/2 − cf_prev)/f_med] × c.'
      }
    ],
    characteristics: [
      'Cumulative frequency ALWAYS stays non-decreasing and ends cleanly at total N',
      'Always plot strictly against UPPER CLASS BOUNDARIES (not limits or midpoints)',
      'Always start the curve at cumulative frequency 0 on the first Lower Class Boundary',
      'Ogive curves monotonically rise from bottom-left to top-right in a smooth S shape'
    ],
    advantages: [
      'One S-curve immediately delivers Median, Q₁, Q₃, IQR, deciles, percentiles, and pass counts',
      'Visual quartile reading avoids repeated grouped interpolation formulas',
      'IQR measures spread completely immune to extreme top/bottom outliers'
    ],
    disadvantages: [
      'Plotting (Midpoint, cf) shifts every quartile left by half a class width (−5 marks in WAEC!)',
      'Forgetting to subtract cf from N when asked "How many scored ABOVE X?"',
      'Omitting the zero anchor point (First LCB, 0), chopping off the bottom tail of the curve'
    ],
    table: {
      title: 'Two-Way Ogive Reading Guide',
      headers: ['Question Prompt', 'Start Axis', 'Reading Action'],
      rows: [
        ['Find Median / Q₁ / Q₃ / k-th Percentile', 'Vertical (cf)', 'Locate (k/100)N on y-axis → curve → drop down to x-axis'],
        ['Find Interquartile Range (IQR)', 'Vertical (cf)', 'Read Q₃ (at 0.75N) and Q₁ (at 0.25N), compute Q₃ − Q₁'],
        ['How many scored ≤ X (at most X)?', 'Horizontal (x)', 'Locate X on x-axis → curve → read cf directly on y-axis'],
        ['How many scored > X (passed / above X)?', 'Horizontal (x)', 'Read cf at X, then subtract: Total N − cf']
      ]
    },
    diagram: {
      title: 'S-Shaped Ogive Structure (N = 80 Students)',
      ascii: `  cf ^
  80 +                 .---*   <- Top at (Max UCB, 80)
  60 +---------------*        Q₃ read down from cf = 0.75(80) = 60
  40 +-----------*   |        Q₂ (Median) read down from cf = 40
  20 +-------*   |   |        Q₁ read down from cf = 20
   0 *---'---+---+---+-----> Upper Class Boundaries (UCB)
     9.5    Q₁  Q₂  Q₃`,
      description: 'Dotted projection lines move horizontally from N/4, N/2, and 3N/4 to the curve and drop vertically to read Q₁, Q₂, and Q₃.'
    },
    workedExamples: [
      {
        problem: 'For 60 candidates, marks are grouped: 1–10 (f=4), 11–20 (f=10), 21–30 (f=22), 31–40 (f=16), 41–50 (f=8). Build the cumulative frequency coordinates and calculate the exact grouped median by formula.',
        steps: [
          'Find continuous Upper Class Boundaries & cf: start at anchor (0.5, 0).',
          'Row 1 (1–10): (10.5, 4); Row 2 (11–20): (20.5, 14); Row 3 (21–30): (30.5, 36); Row 4 (31–40): (40.5, 52); Row 5 (41–50): (50.5, 60).',
          'Median item position = N / 2 = 60 / 2 = 30th candidate.',
          'cf reaches 14 at 20.5 and jumps to 36 at 30.5, so median sits inside class 21–30 (LCB = 20.5, f_med = 22, width c = 10, cf_prev = 14).',
          'Apply interpolation formula: Median = 20.5 + [(30 − 14) / 22] × 10 = 20.5 + (16/22) × 10 = 20.5 + 7.27 = 27.77.'
        ],
        answer: 'Ogive points (0.5,0), (10.5,4), (20.5,14), (30.5,36), (40.5,52), (50.5,60); Median ≈ 27.8.'
      },
      {
        problem: 'From an ogive of N = 120 workers’ wages, Q₁ = ₦32,000, Median = ₦48,000, Q₃ = ₦68,000, and cf at ₦60,000 is 84. Calculate (a) Semi-Interquartile Range and (b) the percentage of workers earning MORE than ₦60,000.',
        steps: [
          '(a) Interquartile Range IQR = Q₃ − Q₁ = 68,000 − 32,000 = ₦36,000.',
          'Semi-Interquartile Range = IQR / 2 = 36,000 / 2 = ₦18,000.',
          '(b) Workers earning ≤ ₦60,000 = 84, so workers earning > ₦60,000 = 120 − 84 = 36.',
          'Percentage earning > ₦60,000 = (36 / 120) × 100% = 30%.'
        ],
        answer: '(a) SIQR = ₦18,000; (b) 30%.'
      }
    ],
    keyPoints: [
      'Always plot cumulative frequency against Upper Class Boundaries, starting at (First LCB, 0).',
      'Final cumulative frequency value MUST equal total sample size N.',
      'Locate Q₁ at N/4, Median Q₂ at N/2, Q₃ at 3N/4, and k-th percentile at (k/100)N.',
      'Interquartile Range = Q₃ − Q₁; Semi-Interquartile Range = ½(Q₃ − Q₁).',
      'Count "above X" as N − cf(X), whereas "at most X" equals cf(X) directly.'
    ],
    topicSummary:
      'Cumulative frequency distributions and smooth ogives plotted on upper class boundaries allow instant graphical and interpolated estimation of quartiles, percentiles, IQR spread, and threshold counts.',
    practiceQuestions: [
      {
        question: 'In a class of 40 students, the frequencies are 3, 7, 15, 11, 4. State the cumulative frequencies.',
        answer: '3, 10, 25, 36, 40',
        explanation: 'Add each class frequency successively onto the running total.'
      },
      {
        question: 'For integer class limits 10–19, 20–29, 30–39, what three x-coordinates hold the cumulative frequencies on an ogive (plus the starting zero)?',
        answer: '(9.5, 0), (19.5, cf₁), (29.5, cf₂), (39.5, cf₃)',
        explanation: 'Plot strictly against Upper Class Boundaries, anchored to 0 at first Lower Class Boundary.'
      },
      {
        question: 'On an ogive with N = 160 items, at what vertical cumulative values do you read Q₁, Median, and the 90th percentile?',
        answer: 'Q₁ at 40; Median at 80; P₉₀ at 144',
        explanation: '0.25×160 = 40; 0.50×160 = 80; 0.90×160 = 144.'
      },
      {
        question: 'If Q₁ = 24 and Q₃ = 52, calculate the Semi-Interquartile Range.',
        answer: '14',
        explanation: 'SIQR = (52 − 24) / 2 = 28 / 2 = 14.'
      },
      {
        question: 'An ogive for 80 applicants shows cumulative frequency 56 at score 70. How many applicants scored MORE than 70?',
        answer: '24 applicants',
        explanation: '80 − 56 = 24.'
      },
      {
        question: 'Why must an ogive curve NEVER turn downward (decrease) as you move left to right?',
        answer: 'Because frequencies are non-negative (≥ 0), so running totals can only stay level or increase.'
      }
    ]
  },
  {
    id: 'ss2-math-9',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 19,
    title: 'Probability',
    summary:
      'Combined independent and dependent events, conditional probability P(A|B), expected frequency n·P(E), two-stage dice/card/urn sampling with and without replacement, and outcome tables.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Quality engineers inspect defective bulbs off assembly lines, actuaries price car insurance, and games test fairness using mathematical expectation and conditional probability. Extending SS1 probability trees, SS2 probability evaluates conditional selections ("given that the first card was an Ace..."), expected win counts over N repeated trials, and multi-condition outcomes from two-dice grids and urns.',
    definitions: [
      {
        term: 'Conditional Probability P(A | B)',
        meaning:
          'Probability that event A occurs GIVEN that event B has already happened: P(A | B) = P(A ∩ B) / P(B) (restricting the sample space strictly to B).'
      },
      {
        term: 'Dependent Events',
        meaning:
          'Two events where occurrence of the first changes the probability of the second—typical of drawing cards or balls WITHOUT replacement.'
      },
      {
        term: 'Expected Frequency (Expectation)',
        meaning:
          'Predicted average number of times event E occurs in N identical trials: E(count) = N × P(E).'
      },
      {
        term: 'Outcome Possibility Space Table',
        meaning:
          'A two-dimensional m × n rectangular grid listing every paired result when tossing two dice, coins, or spinners simultaneously.'
      },
      {
        term: 'Exhaustive Events',
        meaning:
          'A collection of events covering EVERY outcome in the sample space so their union equals S and probabilities sum to at least 1 (exactly 1 if also mutually exclusive).'
      }
    ],
    formulas: [
      {
        label: 'Conditional Probability & General Multiplication',
        expression: 'P(A | B) = P(A ∩ B) / P(B)   ⇒   P(A ∩ B) = P(B) · P(A | B)',
        notes: 'Notice if A and B are independent, P(A | B) = P(A), yielding P(A) · P(B)!'
      },
      {
        label: 'Expected Frequency over N Trials',
        expression: 'Expected Occurrences = N × P(Event)',
        notes: 'Example: Rolling a fair die 300 times gives expected count of "6" = 300 × (1/6) = 50 times.'
      }
    ],
    sections: [
      {
        heading: 'Conditional "Given That" Shrinks the Sample Space',
        paragraphs: [
          'The fastest way to solve a conditional question is to CROSS OUT every outcome forbidden by the "given" condition and count solely within the surviving subset! Suppose one fair die is rolled: what is the probability of rolling a prime number, GIVEN that an odd number occurred? Odd outcomes are {1, 3, 5} (size 3—NOT 6!). Primes inside {1, 3, 5} are {3, 5} (remember 1 is NOT prime!). Thus P(Prime | Odd) = 2/3!',
          'Similarly, in a 2-way classroom table of Boys/Girls vs Science/Arts, "Find the probability a randomly chosen GIRL studies Science" restricts the denominator strictly to total GIRLS—not the entire school!'
        ]
      },
      {
        heading: 'Three-Object Selection and Multi-Draw Combinations Without Replacement',
        paragraphs: [
          'Suppose a committee of 2 students is chosen from 4 girls and 3 boys (7 total). Probability BOTH are girls is (4/7) × (3/6) = 12/42 = 2/7. What is P(at least one girl)? NEVER waste time adding P(GG) + P(GB) + P(BG) unless asked! Flip to complement: P(both boys) = (3/7) × (2/6) = 6/42 = 1/7, so P(at least one girl) = 1 − 1/7 = 6/7!',
          'Always verify complementary shortcut checks: P(0 girls) + P(1 girl) + P(2 girls) = 1/7 + [(4/7)(3/6) + (3/7)(4/6)] + 2/7 = 1/7 + 4/7 + 2/7 = 7/7 = 1!'
        ]
      }
    ],
    typesList: [
      {
        name: '2D Dice / Spinner Grid',
        description: '36-cell table showing sums, products, differences, or maxima.',
        example: 'Product of two dice is prime ⇒ one must be 1 and the other ∈ {2,3,5}: 6/36 = 1/6.'
      },
      {
        name: 'Two-Way Table Conditional Probability',
        description: 'Dividing intersection cell count by stated row or column subtotal.',
        example: 'P(Pass | Attended Revision) = n(Pass ∩ Revision) / n(Revision).'
      },
      {
        name: 'No-Replacement Multi-Draw Tree',
        description: 'At least one = 1 − P(none); exact match sums all matching orderings.',
        example: 'Draw 2 matching socks from 4 red, 2 blue: P(RR) + P(BB).'
      }
    ],
    characteristics: [
      '1 is NOT a prime number (primes start at 2: 2, 3, 5, 7, 11...)',
      'Word "given that" or "if we know" shrinks denominator to the stated sub-group ONLY',
      'Sampling without replacement creates dependent stages where denominator drops by 1 each draw',
      'Expected count N·P(E) predicts long-run average frequency, not an exact guarantee on 6 trials'
    ],
    advantages: [
      'Complement rule 1 − P(none) resolves multi-draw "at least one" questions in two lines',
      '2D grids eliminate double-counting pairs like (2, 5) vs (5, 2) on two distinct dice',
      'Direct subset counting inside "given that" rows prevents conditional formula mix-ups'
    ],
    disadvantages: [
      'Counting 1 as a prime number in dice/number-card probability problems!',
      'Using total population N as denominator when asked conditional probability "if the chosen person is female..."',
      'Counting pair (3, 4) and (4, 3) as only ONE outcome when two dice are rolled simultaneously'
    ],
    table: {
      title: 'Two-Dice Sample Space Benchmarks (36 Outcomes)',
      headers: ['Target Event on Two Fair Dice', 'Favourable Pairs', 'Exact Probability'],
      rows: [
        ['Doublet (both dice equal)', '(1,1),(2,2),(3,3),(4,4),(5,5),(6,6)', '6/36 = 1/6'],
        ['Sum equals 7 (most likely sum)', '(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)', '6/36 = 1/6'],
        ['Sum ≥ 10', '(4,6),(5,5),(6,4),(5,6),(6,5),(6,6)', '6/36 = 1/6'],
        ['Sum is prime (2,3,5,7,11)', '1+2+4+6+2 = 15 pairs', '15/36 = 5/12']
      ]
    },
    diagram: {
      title: 'Conditional Restriction Inside Sample Space S',
      ascii: `  Full Space S (50 students):  Boys=22 (10 Sci, 12 Art) | Girls=28 (14 Sci, 14 Art)
  Ask P(Science | Girl):
    --> Ignore Boys completely! Remaining pool = Girls ONLY (28)
    --> Inside Girls pool, Science count = 14
    ==> P(Science | Girl) = 14 / 28 = 1/2!  (NOT 14 / 50!)`,
      description: 'Conditioning on "Girl" shrinks the denominator from all 50 students down strictly to the 28 girls.'
    },
    workedExamples: [
      {
        problem: 'In a class of 30 students, 18 offer Biology, 12 offer Physics, and 5 offer neither. A student is chosen at random. Find (a) the probability the student offers both subjects, and (b) the probability the student offers Biology GIVEN that the student offers Physics.',
        steps: [
          'Students offering at least one science = 30 − 5 = 25.',
          'Use two-set inclusion: n(B ∩ P) = 18 + 12 − 25 = 5 students offer BOTH.',
          '(a) P(both Biology and Physics) = 5 / 30 = 1/6.',
          '(b) Condition restricts pool strictly to the 12 Physics students!',
          'Among those 12 Physics students, 5 also offer Biology ⇒ P(B | P) = 5 / 12.'
        ],
        answer: '(a) 1/6; (b) 5/12.'
      },
      {
        problem: 'A box contains 5 defective bulbs and 15 good bulbs (20 total). Two bulbs are picked at random without replacement. Find the probability that AT LEAST ONE bulb is good.',
        steps: [
          'Compute opposite complement event first: BOTH picked bulbs are defective.',
          'P(first defective) = 5/20; P(second defective | first defective) = 4/19.',
          'P(both defective) = (5/20) × (4/19) = 20 / 380 = 1/19.',
          'Subtract from 1: P(at least one good) = 1 − 1/19 = 18/19.'
        ],
        answer: '18/19.'
      }
    ],
    keyPoints: [
      'Conditional P(A | B) divides n(A ∩ B) by n(B), NOT total n(S)!',
      '1 is NOT prime—primes start at 2.',
      'Two distinct dice generate 36 ordered pairs where (2, 5) ≠ (5, 2).',
      'Expected count over N trials equals N × P(E).',
      'Always test P(at least one) via 1 − P(none).'
    ],
    topicSummary:
      'SS2 probability deepens multi-stage inference with conditional subspace restriction, 2D pair spaces, expected long-run frequency, and complement efficiency without replacement.',
    practiceQuestions: [
      {
        question: 'A fair die is tossed 180 times. How many times would you expect to see a multiple of 3?',
        answer: '60 times',
        explanation: 'Multiples of 3 are {3, 6} (P = 2/6 = 1/3); 180 × (1/3) = 60.'
      },
      {
        question: 'One die is rolled and lands on an even number. Given this, what is the probability the number is > 2?',
        answer: '2/3',
        explanation: 'Even subset = {2, 4, 6}; outcomes > 2 are {4, 6} ⇒ 2/3.'
      },
      {
        question: 'Two fair dice are thrown. Find the probability of obtaining a total score of 9.',
        answer: '1/9 (4/36)',
        explanation: 'Pairs: (3,6), (4,5), (5,4), (6,3) → 4 out of 36.'
      },
      {
        question: 'Given P(A) = 0.6, P(B) = 0.5, and P(A ∩ B) = 0.3, find P(A | B) and state whether A and B are independent.',
        answer: 'P(A | B) = 0.6; Yes, independent',
        explanation: 'P(A|B) = 0.3/0.5 = 0.6 = P(A) (and 0.6 × 0.5 = 0.3).'
      },
      {
        question: 'A purse holds 3 Naira coins and 4 Kobo coins. Two are drawn without replacement. Find P(both match in type).',
        answer: '3/7 (9/21)',
        explanation: 'P(NN) + P(KK) = (3/7)(2/6) + (4/7)(3/6) = 6/42 + 12/42 = 18/42 = 3/7.'
      },
      {
        question: 'Why does P(Sum ≥ 12) equal 1/36 rather than 1/11 on two fair dice?',
        answer: 'Because the 11 sums 2 through 12 are NOT equally likely—only (6, 6) out of 36 equally likely pairs gives 12.'
      }
    ]
  },
  {
    id: 'ss2-mathematics-t3-s1',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 20,
    title: 'Cumulative Frequency Curve (Ogive)',
    summary:
      'Practical WAEC Paper 2 ogive construction skills: choosing graph scales, plotting (First LCB, 0) through (Max UCB, N), reading deciles/percentiles, and comparing two distributions via ogives.',
    readMinutes: 16,
    notes: [],
    introduction:
      'In SS2 Third Term examinations, statistical graphing questions demand surgical precision on millimeter graph sheets: choosing crisp scales (e.g., 2 cm to 10 units), plotting continuous Upper Class Boundaries against cumulative frequency, deriving percentiles P₁₀ and P₉₀ for 10th-to-90th percentile ranges, and comparing two schools or factories side by side using median and interquartile spread.',
    definitions: [
      {
        term: 'Deciles (D₁ to D₉)',
        meaning:
          'Nine points dividing an ordered distribution into 10 equal 10% bands (e.g., D₃ = 30th percentile at 0.30N; D₅ = Median).'
      },
      {
        term: 'Percentile (Pₖ)',
        meaning:
          'The value below which k% of data falls, read horizontally from cumulative count (k/100)N onto the curve and down to the x-axis.'
      },
      {
        term: '10th–90th Percentile Range',
        meaning:
          'Spread between P₉₀ (at 0.90N) and P₁₀ (at 0.10N): P₉₀ − P₁₀, capturing the middle 80% while ignoring the bottom/top 10% outliers.'
      },
      {
        term: 'Less-Than vs More-Than Ogive',
        meaning:
          'Standard Less-Than Ogive rises from 0 to N against Upper Class Boundaries; reversing to a More-Than Ogive drops from N to 0 against Lower Class Boundaries—crossing right at the Median!'
      },
      {
        term: 'Consistency Comparison (IQR)',
        meaning:
          'Comparing two datasets with similar medians: the group with the SMALLER Interquartile Range (Q₃ − Q₁) is more consistent (less scattered).'
      }
    ],
    formulas: [
      {
        label: 'Decile & Percentile Cumulative Counts',
        expression: 'D_m at (m/10)N   |   P_k at (k/100)N   |   Middle 80% Spread = P₉₀ − P₁₀',
        notes: 'Check ALWAYS that graph paper scale divisions match grid squares cleanly (1, 2, or 5 units per 1 cm—NEVER awkward 3 or 7!).'
      },
      {
        label: 'Grouped Class Restoration from Cumulative Table',
        expression: 'f₁ = cf₁   |   f_i = cf_i − cf_{i−1}   (Undo cumulative sum to recover original f!)',
        notes: 'Common WAEC twist: gives cumulative "Less than 20, Less than 30..." and asks for the ordinary frequency table or mean!'
      }
    ],
    sections: [
      {
        heading: 'Reconstructing Ordinary Frequency Tables from Cumulative Tables',
        paragraphs: [
          'Sometimes WAEC flips the table upside down and gives: "Marks < 10: 3; < 20: 11; < 30: 29; < 40: 44; < 50: 50" and asks: "Find the modal class and mean mark!" Never multiply midpoints directly by 3, 11, 29, 44, 50—those are CUMULATIVE totals!',
          'Recover individual frequencies FIRST by subtracting consecutive rows: 0–10 has f = 3; 10–20 has 11 − 3 = 8; 20–30 has 29 − 11 = 18; 30–40 has 44 − 29 = 15; 40–50 has 50 − 44 = 6. Check sum: 3 + 8 + 18 + 15 + 6 = 50! Now modal class 20–30 (highest individual f = 18) and mean Σ(fx)/50 emerge accurately.'
        ]
      },
      {
        heading: 'Comparing Two Groups and Setting Selection Cut-offs',
        paragraphs: [
          'Suppose Class A and Class B plot ogives on the same axes. If Class A has Median = 64 and IQR = 10 while Class B has Median = 64 and IQR = 22, both have identical typical average (64), yet Class A is far MORE CONSISTENT (tightly clustered) whereas Class B mixes top distinction students with weak failures.',
          'For scholarship cut-offs ("Only the top 15% qualify for a prize"), subtract from 100%: top 15% sits above the 85th percentile (P₈₅)! Multiply 0.85 × N on the cf axis and drop vertically to read the qualifying cut-off score.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Reverse-Extraction Table (< X → f)',
        description: 'Differencing consecutive cf rows recovers f_i = cf_i − cf_{i−1}.',
        example: '<20: 5, <30: 17 ⇒ class 20–30 has frequency 17 − 5 = 12.'
      },
      {
        name: 'Top-Percentage Cut-Off',
        description: '"Top p%" corresponds to cumulative position (100 − p)% × N.',
        example: 'Top 20% of 150 candidates = score at 0.80 × 150 = 120th cf!'
      },
      {
        name: 'Intersecting Less-Than / More-Than Ogives',
        description: 'Rising and falling cumulative curves always cross vertically above the Median.',
        example: 'At crossing point, cf_less = cf_more = N/2.'
      }
    ],
    characteristics: [
      'Always plot scale ticks cleanly at 1, 2, 5, or 10 units per 2 cm (avoid awkward 3 or 7 ratios)',
      'Every "top p%" threshold converts to the (100 − p)th percentile on a Less-Than ogive',
      'Always undo cumulative totals (cf_i − cf_{i−1}) before picking modal class or calculating mean',
      'Smaller IQR indicates tighter consistency between Q₁ and Q₃'
    ],
    advantages: [
      'Undoing cumulative rows reveals true frequencies and modal classes instantly',
      'Percentile mapping translates scholarship quotas ("top 10%") straight to vertical grid lines',
      'Side-by-side ogives visualize both median shift and consistency spread simultaneously'
    ],
    disadvantages: [
      'Multiplying midpoints by cumulative frequencies instead of restored individual frequencies f_i',
      'Reading "Top 10%" at 0.10N (that’s the BOTTOM 10%!) instead of 0.90N!',
      'Using ruler segments instead of one smooth freehand S-curve through plotted UCB points'
    ],
    table: {
      title: 'Percentile Cut-Off & Cumulative Restoration Guide',
      headers: ['Target Exam Prompt', 'Cumulative Height Used', 'Calculation Formula'],
      rows: [
        ['Bottom 25% cut-off (Q₁)', '0.25 × N', 'Read x at cf = N/4'],
        ['Top 20% distinction mark', '0.80 × N', 'Read x at cf = (1 − 0.20)N'],
        ['Middle 80% range', '0.90N and 0.10N', 'Compute P₉₀ − P₁₀'],
        ['Recover f_i from cumulative row', 'Individual row diff', 'f_i = cf_i − cf_{i−1}']
      ]
    },
    diagram: {
      title: 'Top 15% Cut-off vs Bottom 15% on a Less-Than Ogive (N = 200)',
      ascii: `  cf ^
 200 +---------------------*
 170 +---------------*     |  <-- 0.85(200) = 170 => TOP 15% cut-off!
 100 +---------*     |     |  <-- 0.50(200) = 100 => Median
  30 +----*    |     |     |  <-- 0.15(200) =  30 => BOTTOM 15% cut-off
   0 *----+----+-----+-----+--> Marks`,
      description: 'Top 15% sits above the remaining 85% (cf = 170), whereas Bottom 15% sits below cf = 30.'
    },
    workedExamples: [
      {
        problem: 'A cumulative table shows students scoring strictly below boundary x: (<20: 6), (<40: 18), (<60: 42), (<80: 54), (<100: 60). Recover the individual class frequencies, identify the modal class, and find the score required to place in the top 25%.',
        steps: [
          'Undo cumulative totals by subtraction:',
          '  0–20: f = 6;  20–40: f = 18 − 6 = 12;  40–60: f = 42 − 18 = 24;  60–80: f = 54 − 42 = 12;  80–100: f = 60 − 54 = 6.',
          'Verify sum: 6 + 12 + 24 + 12 + 6 = 60 (exact!).',
          'Modal class = 40–60 (highest individual frequency 24).',
          'Top 25% lies above 75% of candidates ⇒ cumulative height = 0.75 × 60 = 45th candidate (Q₃!).',
          '45 lies inside 60–80 (which runs cf 42→54, width 20): P₇₅ ≈ 60 + [(45 − 42)/12] × 20 = 60 + (3/12)×20 = 65.'
        ],
        answer: 'Frequencies: 6, 12, 24, 12, 6; Modal class: 40–60; Top 25% cut-off mark ≈ 65.'
      },
      {
        problem: 'Two production lines pack sugar bags targeting 500 g. Line X shows Median 500 g, Q₁ = 496 g, Q₃ = 504 g; Line Y shows Median 501 g, Q₁ = 485 g, Q₃ = 517 g. Which line is more reliable and why?',
        steps: [
          'Compute IQR for Line X = 504 − 496 = 8 g.',
          'Compute IQR for Line Y = 517 − 485 = 32 g.',
          'Both medians sit right near 500 g, yet Line X’s middle 50% spreads only 8 g versus 32 g for Line Y.'
        ],
        answer: 'Line X is far more reliable/consistent because its Interquartile Range (8 g) is four times smaller than Line Y’s (32 g).'
      }
    ],
    keyPoints: [
      'Always subtract previous cumulative frequency (cf_i − cf_{i−1}) when reconstructing individual class frequencies.',
      '"Top p% pass/qualify" reads from (1 − p/100) × N on a standard Less-Than ogive.',
      '10th–90th percentile range equals P₉₀ − P₁₀.',
      'Smaller Interquartile Range means tighter consistency around the median.',
      'Intersection of Less-Than and More-Than ogives occurs directly above the Median.'
    ],
    topicSummary:
      'Advanced ogive mastery extracts original frequencies from cumulative tables, sets selection cut-offs via top-percentage percentiles, and evaluates group consistency through quartile spread.',
    practiceQuestions: [
      {
        question: 'In a "less than" table, <30 has cf = 15 and <40 has cf = 33. What is the individual frequency of class 30–40?',
        answer: '18',
        explanation: '33 − 15 = 18.'
      },
      {
        question: 'On an ogive of N = 200 students, what cumulative frequency marks the cut-off for the TOP 10%?',
        answer: '180',
        explanation: 'Top 10% corresponds to 90th percentile: 0.90 × 200 = 180.'
      },
      {
        question: 'What fraction of a dataset lies between the 10th percentile and the 90th percentile?',
        answer: '80% (0.80)',
        explanation: '90% − 10% = 80%.'
      },
      {
        question: 'What is the 5th decile (D₅) equal to?',
        answer: 'The Median (Q₂ / 50th percentile).'
      },
      {
        question: 'Team A has IQR = 6 and Team B has IQR = 14 (same median). Which team performs more consistently?',
        answer: 'Team A',
        explanation: 'Smaller IQR indicates less spread around the middle.'
      },
      {
        question: 'If a Less-Than ogive and More-Than ogive for 120 scores intersect at (54, 60), what is the Median score?',
        answer: '54',
        explanation: 'The x-coordinate of intersection at cf = N/2 = 60 gives the Median.'
      }
    ]
  }
];
