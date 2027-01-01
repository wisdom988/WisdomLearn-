import type { LessonTopic } from '../../types';

export const MATH_SS2_T1A_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-math-1',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'mathematics',
    order: 1,
    title: 'Approximations, Errors and Logarithms of Numbers < 1',
    summary:
      'Rounding to decimal places and significant figures, computing absolute and percentage error bounds, and operating with bar-notation logarithms (3̄, 2̄, 1̄) for powers and roots of decimals.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every physical tape measure, digital scale, or laboratory burette carries unavoidable rounding tolerance—knowing whether a 2% measurement error is harmless or fatal separates safe engineering from bridge failure. Simultaneously, calculating roots of tiny decimals such as (0.0485)^(1/3) or dividing 0.0072 by 0.84 by logarithm tables demands bar-notation arithmetic where negative integer characteristics never corrupt positive decimal mantissas.',
    definitions: [
      {
        term: 'Significant Figures (s.f.)',
        meaning:
          'Meaningful digits expressing measurement precision, counting from the FIRST non-zero digit on the left (e.g., 0.004070 has 4 significant figures: 4, 0, 7, 0).'
      },
      {
        term: 'Absolute Error (Δ)',
        meaning:
          'The difference between a measured/approximated value A and the exact true value T: |A − T|; for a measurement rounded to nearest unit u, maximum error is ±½u.'
      },
      {
        term: 'Relative & Percentage Error',
        meaning:
          'Relative Error = Absolute Error ÷ True Value; Percentage Error = (|Approx − True| ÷ True) × 100% (using exact value in the denominator unless max tolerance is sought).'
      },
      {
        term: 'Bounds of Measurement',
        meaning:
          'The interval [Measured − ½u, Measured + ½u) containing all true values that round to a stated number.'
      },
      {
        term: 'Bar Notation (Characteristic < 0)',
        meaning:
          'Writing negative integer part of log₁₀(N) for 0 < N < 1 with a bar overhead—e.g. log₁₀(0.025) = 2̄.3979 = −2 + 0.3979—keeping the mantissa strictly positive.'
      }
    ],
    formulas: [
      {
        label: 'Percentage Error',
        expression: '% Error = (|Measured − Exact| / Exact) × 100%',
        notes: 'Divide strictly by Exact/True value (NOT Measured value)!'
      },
      {
        label: 'Division of Bar Logarithms',
        expression: '(n̄.mmmm) ÷ k : split n̄ into a multiple of k − positive remainder!',
        notes: 'Example: 2̄.5640 ÷ 3 = (3̄ + 1.5640) ÷ 3 = 1̄.5213!'
      }
    ],
    sections: [
      {
        heading: 'Percentage Error and Upper/Lower Measurement Bounds',
        paragraphs: [
          'If a ribbon of exact length 1.25 m is recorded as 1.3 m (to 1 d.p.), the absolute error is |1.3 − 1.25| = 0.05 m, and percentage error = (0.05 / 1.25) × 100% = 4%. Notice that the TRUE value 1.25 sits in the denominator!',
          'When a rectangle’s sides are measured to the nearest cm as 8 cm and 5 cm, the true length lies in [7.5, 8.5) cm and true width in [4.5, 5.5) cm. Maximum area uses upper bounds (8.5 × 5.5 = 46.75 cm²), whereas maximum DIFFERENCE or QUOTIENT pairs Upper of first with Lower of second (Max − Min).'
        ]
      },
      {
        heading: 'Arithmetic with Bar Notation (Adding, Subtracting, Dividing)',
        paragraphs: [
          'In 2̄.7400, the 2̄ means −2 while .7400 means +0.7400. When adding 2̄.7400 + 1̄.6200, add fractional mantissas first: 0.7400 + 0.6200 = +1.3600 (carry +1!). Now add integer characteristics: −2 + (−1) + (+1 carry) = −2 = 2̄, giving 2̄.3600.',
          'When subtracting 2̄.3100 − 1̄.8500, borrow +1 from 2̄ so 2̄ becomes 3̄ (since −3 + 1 = −2!): (3̄ + 1.3100) − 1̄.8500 = 2̄.4600. When dividing 4̄.6800 by 3 (to find cube root!), 3 does not divide 4̄ evenly, so rewrite −4 = −6 + 2 ⇒ (6̄ + 2.6800) ÷ 3 = 2̄.8933.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Decimal Places vs Significant Figures',
        description: 'Decimal places count digits AFTER the dot; sig figs start at the FIRST non-zero digit.',
        example: '0.03052 = 0.031 (2 s.f.) vs 0.03 (2 d.p.).'
      },
      {
        name: 'Interval Error Bounds',
        description: '±0.5 × smallest stated precision unit around measured quantity.',
        example: 'Nearest 0.1 kg gives tolerance ±0.05 kg.'
      },
      {
        name: 'Bar-Logarithm Powers & Roots',
        description: 'Separating negative integer characteristic from positive decimal mantissa.',
        example: '³√(0.064) = 0.4 ⇒ log = 2̄.8062 ÷ 3 = (3̄ + 1.8062)/3 = 1̄.6021 ⇒ 0.4.'
      }
    ],
    characteristics: [
      'Mantissa in four-figure log tables is ALWAYS positive (0.0000 to 0.9999)',
      'Trailing zeros after a decimal point ARE significant (e.g., 4.200 has 4 s.f.)',
      'Leading zeros before the first non-zero digit are NEVER significant (0.0052 has 2 s.f.)',
      'When dividing a negative characteristic by k, adjust down to the next multiple of k'
    ],
    advantages: [
      'Bar notation handles tiny decimals cleanly in log-table computations without sign confusion',
      'Bounds arithmetic guarantees safe engineering worst-case tolerances',
      'Significant figures preserve relative accuracy across huge and microscopic scales'
    ],
    disadvantages: [
      'Dividing 2̄.4000 by 2? Easy (1̄.2000). Dividing 1̄.4000 by 2 mistakenly as 0̄.7000—WRONG! Must write (2̄ + 1.4000)/2 = 1̄.7000!',
      'Using measured value instead of true value as denominator in percentage error',
      'Writing 0.00384 to 2 s.f. as 0.00 (counting leading zeros!)'
    ],
    table: {
      title: 'Bar-Logarithm Operation Rules',
      headers: ['Operation', 'Example', 'Key Technique', 'Result'],
      rows: [
        ['Addition', '2̄.85 + 1̄.40', 'Mantissa sum 1.25 carries +1 to (−2 + −1)', '2̄.25'],
        ['Subtraction', '3̄.20 − 1̄.75', 'Borrow +1 from 3̄ (3̄ becomes 4̄)', '3̄.45 (4̄−1̄ = 3̄)'],
        ['Multiplication', '2̄.72 × 3', '3 × 0.72 = +2.16; 3(−2) + 2 = −4', '4̄.16'],
        ['Division (Cube Root)', '1̄.56 ÷ 3', 'Rewrite as (3̄ + 2.56) ÷ 3', '1̄.8533']
      ]
    },
    diagram: {
      title: 'Adjusting Negative Characteristics Before Division',
      ascii: `  Compute (1̄.6200) ÷ 3  -->  3 does NOT divide -1 evenly!
  Step 1: Go down to next multiple of 3:  -1 = -3 + 2
  Step 2: Attach +2 cleanly to mantissa:  3̄ + 2.6200
  Step 3: Divide both parts independently:
          3̄ ÷ 3 = 1̄    and    2.6200 ÷ 3 = 0.8733   ==>  1̄.8733`,
      description: 'Borrowing down to a clean multiple of divisor k keeps the negative characteristic integer while turning the remaining decimal positive.'
    },
    workedExamples: [
      {
        problem: 'A boy measured the length of a desk as 1.14 m instead of its exact length 1.20 m. Calculate his percentage error.',
        steps: [
          'Absolute error = |1.14 − 1.20| = 0.06 m.',
          'Exact true value = 1.20 m.',
          'Percentage error = (0.06 / 1.20) × 100% = (1 / 20) × 100% = 5%.'
        ],
        answer: '5%.'
      },
      {
        problem: 'Given that log₁₀(0.0512) = 2̄.7093, evaluate log₁₀[³√(0.0512)] without tables and state the characteristic of the answer.',
        steps: [
          'Cube root means divide logarithm by 3: (2̄.7093) ÷ 3.',
          'Since 3 does not divide −2 cleanly, adjust −2 = −3 + 1: 3̄ + 1.7093.',
          'Divide term by term: 3̄ ÷ 3 = 1̄, and 1.7093 ÷ 3 = 0.5698.',
          'Combine: 1̄.5698 (characteristic = 1̄, meaning answer lies between 0.1 and 1).'
        ],
        answer: '1̄.5698 (characteristic 1̄, corresponding to ~0.371).'
      }
    ],
    keyPoints: [
      'Significant figures begin counting strictly at the first non-zero digit from the left.',
      'Percentage Error divides |Approx − Exact| by the Exact value, never the approximate one.',
      'For a value rounded to unit u, true bounds span [x − ½u, x + ½u).',
      'Bar notation separates negative integer power of 10 from positive mantissa.',
      'Always rewrite n̄ into (multiple of k) + positive carry BEFORE dividing a bar logarithm by k.'
    ],
    topicSummary:
      'Approximations and error bounds control measurement tolerance safely, while bar-notation logarithm arithmetic enables accurate powers and roots of positive decimals less than 1.',
    practiceQuestions: [
      {
        question: 'Round 0.004968 to (a) 2 significant figures and (b) 3 decimal places.',
        answer: '(a) 0.0050; (b) 0.005',
        explanation: 'First non-zero digit is 4; next is 9 followed by 6 ⇒ rounds 49 up to 50.'
      },
      {
        question: 'A bag of rice is weighed as 50 kg to the nearest kg. State its minimum and maximum possible actual weights.',
        answer: '49.5 kg ≤ weight < 50.5 kg',
        explanation: 'Tolerance is ±0.5 kg around 50 kg.'
      },
      {
        question: 'A student writes 22/7 for π ≈ 3.1416. Taking π = 3.1416 as exact, find the percentage error to 2 s.f.',
        answer: '0.040% (approx. 0.04%)',
        explanation: '22/7 ≈ 3.14286; |3.14286 − 3.1416| / 3.1416 × 100 ≈ 0.040%.'
      },
      {
        question: 'Evaluate 2̄.8412 + 3̄.5190 in bar notation.',
        answer: '4̄.3602',
        explanation: '0.8412 + 0.5190 = 1.3602 (+1 carry); −2 + (−3) + 1 = −4 = 4̄.'
      },
      {
        question: 'Divide 2̄.4810 by 4 in bar notation.',
        answer: '1̄.62025 (or 1̄.6203)',
        explanation: 'Write 2̄.4810 = 4̄ + 2.4810; divide by 4 ⇒ 1̄ + 0.62025.'
      },
      {
        question: 'Write the characteristic of log₁₀(0.00083).',
        answer: '4̄ (bar 4)',
        explanation: '0.00083 = 8.3 × 10⁻⁴ ⇒ characteristic = −4 = 4̄.'
      }
    ]
  },
  {
    id: 'ss2-math-2',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'mathematics',
    order: 2,
    title: 'Sequences and Series (AP & GP)',
    summary:
      'Advanced Arithmetic and Geometric Progressions, inserting arithmetic/geometric means, deriving sum Sₙ and sum-to-infinity S_∞ = a/(1 − r) for |r| < 1, and recurring decimal conversion.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Building on SS1 sequences, SS2 series tackle finite and infinite summation: finding how many terms must be added to reach a target savings total, deriving why an infinite bouncing ball travels a finite total distance when |r| < 1, and converting repeating decimals like 0.272727... cleanly into exact fractions using sum to infinity.',
    definitions: [
      {
        term: 'Convergent Geometric Series',
        meaning:
          'An infinite GP whose common ratio satisfies −1 < r < 1 (|r| < 1), causing terms rⁿ → 0 so partial sums approach a finite limit S_∞.'
      },
      {
        term: 'Sum to Infinity (S_∞)',
        meaning:
          'The exact limiting value a / (1 − r) approached by a + ar + ar² + ... whenever |r| < 1.'
      },
      {
        term: 'Inserting k Arithmetic Means',
        meaning:
          'Placing k numbers between a and b so all k + 2 numbers form an AP; common difference is d = (b − a) / (k + 1).'
      },
      {
        term: 'Inserting k Geometric Means',
        meaning:
          'Placing k numbers between a and b so all k + 2 numbers form a GP; common ratio satisfies r^(k + 1) = b / a.'
      },
      {
        term: 'Recovery of Tₙ from Sₙ',
        meaning:
          'Using the difference between consecutive partial sums: Tₙ = Sₙ − Sₙ₋₁ for n ≥ 2 (and T₁ = S₁).'
      }
    ],
    formulas: [
      {
        label: 'AP Full Formula Pair',
        expression: 'Tₙ = a + (n − 1)d   |   Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)',
        notes: 'Use Sₙ = (n/2)(a + l) whenever first term a and last term l are directly known.'
      },
      {
        label: 'GP Finite Sum & Sum to Infinity',
        expression: 'Sₙ = a(1 − rⁿ)/(1 − r)   |   S_∞ = a / (1 − r)  strictly when |r| < 1',
        notes: 'If |r| ≥ 1 (with a ≠ 0), the infinite geometric series diverges and S_∞ does NOT exist.'
      },
      {
        label: 'Term from Partial Sum Formula',
        expression: 'Tₙ = Sₙ − Sₙ₋₁   (with T₁ = S₁)',
        notes: 'Generates any term directly if given Sₙ = 3n² + 2n without guessing a and d!'
      }
    ],
    sections: [
      {
        heading: 'Inserting Multiple Means and Solving Sₙ Quadratic Equations',
        paragraphs: [
          'Inserting 4 arithmetic means between 7 and 32 creates a 6-term AP where T₁ = 7 and T₆ = 32. Thus 7 + 5d = 32 ⇒ d = 5, yielding the four inserted means 12, 17, 22, 27. Notice dividing by (k + 1)—NEVER k—keeps spacing exact!',
          'When asked "How many terms of 3 + 7 + 11 + ... are needed for the sum to exceed 200?", set Sₙ = (n/2)[6 + 4(n − 1)] = n(2n + 1) > 200 ⇒ 2n² + n − 200 > 0. Reject any negative or non-integer root and pick the smallest integer n satisfying the inequality.'
        ]
      },
      {
        heading: 'Infinite Series Convergence and Recurring Decimals',
        paragraphs: [
          'Why does 1 + 1/2 + 1/4 + 1/8 + ... equal 2? Because in Sₙ = a(1 − rⁿ)/(1 − r), raising a proper fraction |r| < 1 to huge powers drives rⁿ → 0, leaving S_∞ = a/(1 − r) = 1 / (1 − 1/2) = 2.',
          'You can convert any repeating decimal into an exact fraction with S_∞: write 0.363636... = 0.36 + 0.0036 + 0.000036 + ... Here a = 0.36 and r = 0.01 (|r| < 1), so S_∞ = 0.36 / (1 − 0.01) = 0.36 / 0.99 = 36 / 99 = 4 / 11!'
        ]
      }
    ],
    typesList: [
      {
        name: 'Inserted Means Problems',
        description: 'k inserted terms create k + 2 total terms with step index k + 1.',
        example: '3 GMs between 2 and 32: r⁴ = 32/2 = 16 ⇒ r = ±2.'
      },
      {
        name: 'Sum-to-Infinity Physical Applications',
        description: 'Rebounding balls, decaying pendulums, recurring decimals.',
        example: 'Ball dropped 10 m rebounding 3/4: H + 2·H·r/(1−r) total travel.'
      },
      {
        name: 'Sₙ-Given Recovery',
        description: 'Extracting a, d, or T₅ from an algebraic Sₙ polynomial.',
        example: 'Sₙ = 2n² + n ⇒ T₁ = S₁ = 3, S₂ = 10 ⇒ T₂ = 7 ⇒ d = 4.'
      }
    ],
    characteristics: [
      'Sum to infinity exists ONLY when −1 < r < 1 (strictly less than 1 in magnitude)',
      'Inserting k means creates (k + 1) intervals between endpoints a and b',
      'Sₙ of every AP is ALWAYS a quadratic in n with zero constant term (pn² + qn)',
      'Number of terms n MUST be a positive whole number'
    ],
    advantages: [
      'Tₙ = Sₙ − Sₙ₋₁ extracts individual terms cleanly from any partial-sum rule',
      'S_∞ = a/(1 − r) resolves infinite sums and repeating decimals in two lines',
      '(n/2)(a + l) simplifies finite AP sums immediately when last term l is known'
    ],
    disadvantages: [
      'Using S_∞ = a/(1 − r) when r = 2 (invalid because |r| ≥ 1 diverges!)',
      'Dividing (b − a) by k instead of (k + 1) when inserting k arithmetic means',
      'Forgetting the initial drop height vs double up-and-down bounce travel on ball problems'
    ],
    table: {
      title: 'SS2 Series Reference Checklist',
      headers: ['Problem Goal', 'Formula / Method', 'Critical Condition'],
      rows: [
        ['Find nth term from Sₙ', 'Tₙ = Sₙ − Sₙ₋₁', 'Use T₁ = S₁ for n = 1'],
        ['Insert k Arithmetic Means', 'd = (b − a) / (k + 1)', 'Total terms = k + 2'],
        ['Insert k Geometric Means', 'r^(k+1) = b / a', 'Watch ± roots if k + 1 is even'],
        ['Infinite Geometric Sum', 'S_∞ = a / (1 − r)', 'Must verify |r| < 1']
      ]
    },
    diagram: {
      title: 'Convergence of S_∞ = 1 + 1/2 + 1/4 + 1/8 + ... = 2',
      ascii: `  |======== 1 ========|=== 1/2 ===|==1/4==|=1/8=|..|
  0                   1          1.5     1.75  1.875 2.0
  Every remaining gap halves cleanly, approaching limit 2 without ever crossing it!`,
      description: 'Visualising geometric shrinking when |r| < 1 shows how infinitely many positive pieces pack inside a finite upper limit.'
    },
    workedExamples: [
      {
        problem: 'The sum to infinity of a geometric progression is 24, and the sum of the first two terms is 18. Given that all terms are positive, find the first term a and common ratio r.',
        steps: [
          'From sum to infinity: a / (1 − r) = 24 ⇒ a = 24(1 − r).',
          'From first two terms: a + ar = 18 ⇒ a(1 + r) = 18.',
          'Substitute a = 24(1 − r): 24(1 − r)(1 + r) = 18.',
          'Simplify: 24(1 − r²) = 18 ⇒ 1 − r² = 18/24 = 3/4 ⇒ r² = 1/4 ⇒ r = ±1/2.',
          'Since all terms are positive, r = +1/2 (valid since |r| < 1).',
          'Find a = 24(1 − 1/2) = 12.'
        ],
        answer: 'a = 12, r = 1/2.'
      },
      {
        problem: 'Given that Sₙ = 3n² − n for an arithmetic series, find (a) T₁, (b) T₅, and (c) the common difference d.',
        steps: [
          'T₁ = S₁ = 3(1)² − 1 = 2.',
          'To get T₅ directly: S₅ = 3(25) − 5 = 70; S₄ = 3(16) − 4 = 44.',
          'T₅ = S₅ − S₄ = 70 − 44 = 26.',
          'Also S₂ = 3(4) − 2 = 10 ⇒ T₂ = 10 − 2 = 8 ⇒ d = T₂ − T₁ = 8 − 2 = 6.'
        ],
        answer: '(a) T₁ = 2; (b) T₅ = 26; (c) d = 6.'
      }
    ],
    keyPoints: [
      'Sum to infinity S_∞ = a / (1 − r) holds strictly for −1 < r < 1.',
      'Inserting k means between a and b creates (k + 1) steps.',
      'Always use Tₙ = Sₙ − Sₙ₋₁ when partial sum formula Sₙ is given.',
      'Convert recurring decimals by splitting repeating blocks into an infinite GP.',
      'AP problems needing n from Sₙ reduce to quadratics—reject negative or fractional n.'
    ],
    topicSummary:
      'SS2 sequences and series extend AP and GP manipulation to multi-mean insertion, Sₙ term recovery, quadratic count bounds, and convergent infinite series S_∞ = a/(1 − r).',
    practiceQuestions: [
      {
        question: 'Find the sum to infinity of the series 12 + 4 + 4/3 + 4/9 + ...',
        answer: '18',
        explanation: 'a = 12, r = 1/3 ⇒ S_∞ = 12 / (1 − 1/3) = 12 / (2/3) = 18.'
      },
      {
        question: 'Express 0.454545... as a simplified fraction using an infinite GP.',
        answer: '5/11',
        explanation: 'a = 0.45, r = 0.01 ⇒ S_∞ = 0.45 / 0.99 = 45/99 = 5/11.'
      },
      {
        question: 'Insert 3 arithmetic means between 6 and 26.',
        answer: '11, 16, 21',
        explanation: 'd = (26 − 6) / (3 + 1) = 20/4 = 5.'
      },
      {
        question: 'If the sum of n terms of an AP is n² + 4n, find the 10th term.',
        answer: '23',
        explanation: 'S₁₀ = 100 + 40 = 140; S₉ = 81 + 36 = 117 ⇒ T₁₀ = 140 − 117 = 23.'
      },
      {
        question: 'Find the common ratio of a convergent GP if S_∞ = 16 and the first term is 12.',
        answer: 'r = 1/4',
        explanation: '12 / (1 − r) = 16 ⇒ 1 − r = 3/4 ⇒ r = 1/4.'
      },
      {
        question: 'Why does the infinite series 2 − 2 + 2 − 2 + ... NOT converge to a sum to infinity?',
        answer: 'Because r = −1 does not satisfy |r| < 1; its partial sums oscillate forever between 2 and 0.'
      }
    ]
  },
  {
    id: 'ss2-math-3',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'mathematics',
    order: 3,
    title: 'Simultaneous Linear & Quadratic Equations',
    summary:
      'Solving paired linear-quadratic systems algebraically by linear substitution, logarithmic/exponential systems, symmetric systems (x + y, xy), and graphical curve-line intersections.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Whenever a straight flight path crosses a parabolic projectile curve or a perimeter constraint 2x + 2y = 26 pairs with an area constraint xy = 40, one linear equation meets one quadratic equation. Because elimination cannot cancel x² against x directly, substitution from the linear line into the curve turns the system cleanly into a single solvable quadratic whose zero, one, or two solutions show tangency or crossing points.',
    definitions: [
      {
        term: 'Linear–Quadratic System',
        meaning:
          'A pair of simultaneous equations where one equation has degree 1 (straight line) and the second has degree 2 (parabola, circle, or hyperbola).'
      },
      {
        term: 'Substitution Method',
        meaning:
          'Rearranging the linear equation to isolate whichever variable has coefficient ±1, substituting into the quadratic, and back-substituting EACH root into the linear equation.'
      },
      {
        term: 'Point of Tangency',
        meaning:
          'The special geometric case where Δ = b² − 4ac = 0, yielding exactly one repeated ordered pair (x, y) where the straight line grazes the curve.'
      },
      {
        term: 'Symmetric System (x + y, xy)',
        meaning:
          'Pairs like x + y = S and xy = P solved effortlessly by linking (x − y)² = (x + y)² − 4xy or forming t² − St + P = 0.'
      },
      {
        term: 'Exponential / Log Simultaneous System',
        meaning:
          'Systems like 2ˣ · 4ʸ = 16 and 3ˣ / 9ʸ = 27 converted into simultaneous linear equations by matching prime bases or taking logarithms.'
      }
    ],
    formulas: [
      {
        label: 'Symmetric Identity Shortcut',
        expression: '(x − y)² = (x + y)² − 4xy   |   x² + y² = (x + y)² − 2xy',
        notes: 'Solves perimeter/area or sum/product word puzzles fast without messy quadratic substitutions!'
      },
      {
        label: 'Curve–Line Discriminant Check',
        expression: 'Δ = b² − 4ac :  > 0 (2 points),  = 0 (tangent, 1 point),  < 0 (no real intersection)',
        notes: 'Tested heavily in SS2/SS3 coordinate and tangent problems.'
      }
    ],
    sections: [
      {
        heading: 'Core Substitution Workflow and Paired Solution Format',
        paragraphs: [
          'Always pick the LINEAR equation to isolate a variable—never attempt to solve for √y from the quadratic! Choose whichever variable has coefficient 1 or −1 (for instance, from 2x − y = 3 isolate y = 2x − 3 rather than dividing by 2 to create fractions x = (y + 3)/2).',
          'After solving the resulting quadratic for x₁ and x₂, plug BOTH values back into the LINEAR equation to pair (x₁, y₁) and (x₂, y₂). Never back-substitute into the quadratic equation (squaring introduces spurious extra roots!), and NEVER mix x₁ with y₂!'
        ]
      },
      {
        heading: 'Word Problems and Symmetric Algebra Systems',
        paragraphs: [
          'Suppose a rectangle has perimeter 34 cm and diagonal 13 cm: then 2(L + W) = 34 ⇒ L + W = 17, and L² + W² = 13² = 169. Apply the identity (L + W)² = L² + W² + 2LW ⇒ 17² = 169 + 2LW ⇒ 289 − 169 = 2LW ⇒ LW = 60.',
          'Now L + W = 17 and LW = 60 immediately yield numbers multiplying to 60 and adding to 17: 12 cm and 5 cm! Mastering algebraic identities turns tedious substitution into effortless three-line arithmetic.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Line & Parabola / Circle System',
        description: 'Linear variable substituted into quadratic curve.',
        example: 'y = x + 1 and x² + y² = 25 ⇒ (3, 4) and (−4, −3).'
      },
      {
        name: 'Hyperbolic Product System (xy = k)',
        description: 'Isolate y = k/x or use (x + y)² − 4xy.',
        example: 'x − y = 3, xy = 28 ⇒ (7, 4) and (−4, −7).'
      },
      {
        name: 'Indicial / Logarithmic Pair',
        description: 'Reduce bases to primes first to uncover hidden linear equations.',
        example: '2ˣ⁺ʸ = 32 ⇒ x + y = 5.'
      }
    ],
    characteristics: [
      'A linear-quadratic system has at most TWO real intersection pairs (x, y)',
      'Back-substitution MUST go into the linear equation, never the quadratic equation',
      'Always present final answers as matched pairs: (x₁, y₁) and (x₂, y₂)',
      'Symmetric systems produce swapped coordinate pairs like (3, 5) and (5, 3)'
    ],
    advantages: [
      'Eliminating a coefficient-1 linear variable avoids messy algebraic fractions',
      'Identities like (x − y)² = (x + y)² − 4xy bypass discriminant expansion on rectangle/number puzzles',
      'Discriminant Δ instantly reveals tangency without even solving the roots'
    ],
    disadvantages: [
      'Writing x = 3, −4 and y = 4, −3 without explicitly pairing (3, 4) and (−4, −3)',
      'Back-substituting x into x² + y² = 25 and picking the wrong ±y sign',
      'Making expansion sign slips inside (3 − 2x)² = 9 − 12x + 4x² (forgetting middle term −12x!)'
    ],
    table: {
      title: 'Choosing the Smartest Strategy by System Type',
      headers: ['Given Pair Pattern', 'Best Technique', 'Example'],
      rows: [
        ['Linear + Circle/Quadratic', 'Isolate coefficient-1 variable from linear', 'x − y = 2, x² + y² = 20'],
        ['Sum & Product (x + y, xy)', 'Use (x − y)² = (x + y)² − 4xy', 'x + y = 9, xy = 14'],
        ['Squares & Product (x²+y², xy)', 'Add/subtract 2xy to build (x ± y)²', 'x² + y² = 25, xy = 12'],
        ['Exponents in x, y', 'Match prime bases to create linear pair', '3^(2x−y) = 27, 2^(x+y) = 8']
      ]
    },
    diagram: {
      title: 'Three Geometric Outcomes of a Line Meeting a Parabola',
      ascii: `      y   \\  |  /           \\ | /              \\ | /
           \\*|*/  2 roots    \\|/  1 tangent     \\|/   0 real roots
            \\|/   (Δ > 0)    -*-  (Δ = 0)        |    (Δ < 0)
        -----+------        --*--            ----+----
                          Line grazes       Line misses curve`,
      description: 'The quadratic discriminant b² − 4ac governs whether the line cuts twice, grazes tangentially once, or misses entirely.'
    },
    workedExamples: [
      {
        problem: 'Solve simultaneously: 2x − y = 1 and 2x² + y² = 17.',
        steps: [
          'Isolate y cleanly from the linear equation (coefficient −1): y = 2x − 1.',
          'Substitute into the quadratic equation: 2x² + (2x − 1)² = 17.',
          'Expand carefully: 2x² + (4x² − 4x + 1) = 17 ⇒ 6x² − 4x − 16 = 0.',
          'Divide through by 2: 3x² − 2x − 8 = 0.',
          'Factorise: (3x + 4)(x − 2) = 0 ⇒ x = −4/3 or x = 2.',
          'Back-substitute into y = 2x − 1: when x = 2, y = 4 − 1 = 3; when x = −4/3, y = −8/3 − 1 = −11/3.'
        ],
        answer: '(2, 3) and (−4/3, −11/3).'
      },
      {
        problem: 'Find the value of k for which the line y = 2x + k is a tangent to the parabola y = x² − 4x + 7.',
        steps: [
          'Equate y expressions: x² − 4x + 7 = 2x + k.',
          'Rearrange into standard quadratic form: x² − 6x + (7 − k) = 0.',
          'Tangency requires exactly ONE repeated root, so discriminant b² − 4ac = 0.',
          'Plug in a = 1, b = −6, c = 7 − k: (−6)² − 4(1)(7 − k) = 0.',
          'Evaluate: 36 − 28 + 4k = 0 ⇒ 8 + 4k = 0 ⇒ k = −2.'
        ],
        answer: 'k = −2.'
      }
    ],
    keyPoints: [
      'Always isolate a linear variable—never a squared one—for substitution.',
      'Expand binomials (ax ± b)² carefully keeping the 2ab middle term.',
      'Back-substitute roots ONLY into the linear equation so (x, y) pairs never pick up false signs.',
      'Present solutions explicitly as matched ordered pairs (x₁, y₁) and (x₂, y₂).',
      'Tangency between a line and a quadratic always means b² − 4ac = 0.'
    ],
    topicSummary:
      'Simultaneous linear-quadratic systems resolve curve-line intersections, algebraic word problems, and tangency conditions cleanly through linear substitution, quadratic factorisation, and discriminant checks.',
    practiceQuestions: [
      {
        question: 'Solve: y = x + 3 and y = x² + 1.',
        answer: '(2, 5) and (−1, 2)',
        explanation: 'x² + 1 = x + 3 ⇒ x² − x − 2 = 0 ⇒ (x − 2)(x + 1) = 0.'
      },
      {
        question: 'Solve the symmetric system x + y = 8 and xy = 15.',
        answer: '(5, 3) and (3, 5)',
        explanation: 'Numbers summing to 8 with product 15 satisfy t² − 8t + 15 = 0.'
      },
      {
        question: 'If x² + y² = 29 and x − y = 3, find xy.',
        answer: '10',
        explanation: '(x − y)² = x² + y² − 2xy ⇒ 9 = 29 − 2xy ⇒ 2xy = 20 ⇒ xy = 10.'
      },
      {
        question: 'Solve simultaneously: 2^(x + y) = 32 and 3^(x − y) = 9.',
        answer: '(3.5, 1.5) or (7/2, 3/2)',
        explanation: 'x + y = 5 and x − y = 2 ⇒ 2x = 7 ⇒ x = 3.5, y = 1.5.'
      },
      {
        question: 'Find c if y = x + c touches the curve y = x² − 3x + 5 at a single point.',
        answer: 'c = 1',
        explanation: 'x² − 4x + (5 − c) = 0 ⇒ 16 − 4(5 − c) = 0 ⇒ 4c = 4 ⇒ c = 1.'
      },
      {
        question: 'Why should you avoid back-substituting x into x² + y² = 25 instead of the linear equation x + y = 7?',
        answer: 'Squaring inside x² + y² = 25 produces ±y, one of which fails to satisfy x + y = 7.'
      }
    ]
  },
  {
    id: 'ss2-mathematics-t1-s1',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'mathematics',
    order: 4,
    title: 'Logarithms Without Tables',
    summary:
      'Evaluating exact logarithmic expressions mentally via index conversion, condensing multi-term log sums/differences, change-of-base identity, and solving logarithmic equations with domain checks.',
    readMinutes: 15,
    notes: [],
    introduction:
      'In WAEC Paper 1 and JAMB UTME, calculators and four-figure log tables are banned—yet examiners routinely test expressions such as log₂(1/8) + log₃(81) − log₅(√5) or equations like log₂(x − 1) + log₂(x + 1) = 3. By rewriting composite numbers into prime powers, condensing logs using product/quotient/power rules, and discarding negative extraneous roots outside the log domain, you can evaluate non-table logarithms accurately in seconds.',
    definitions: [
      {
        term: 'Exact Logarithm',
        meaning:
          'A rational logarithm value log_b(N) computable mentally because N is a clean integer, reciprocal, or fractional power of b.'
      },
      {
        term: 'Logarithm Domain Constraint',
        meaning:
          'Inside log_b(u), the argument u MUST be strictly positive (u > 0) and the base b must satisfy b > 0, b ≠ 1.'
      },
      {
        term: 'Change-of-Base Formula',
        meaning:
          'Rewriting a logarithm from base a into any convenient new base c: log_a(b) = log_c(b) / log_c(a), giving the reciprocal identity log_a(b) = 1 / log_b(a).'
      },
      {
        term: 'Power-of-Base Law',
        meaning:
          'Moving powers out of BOTH the argument and the base: log_(aⁿ)(bᵐ) = (m/n) · log_a(b).'
      },
      {
        term: 'Hidden Constant Conversion',
        meaning:
          'Replacing a bare integer k inside a base-b equation with k · log_b(b) = log_b(bᵏ) before dropping logs on both sides.'
      }
    ],
    formulas: [
      {
        label: 'Three Core Simplification Laws',
        expression: 'log_b(MN) = log_b M + log_b N  |  log_b(M/N) = log_b M − log_b N  |  log_b(Mᵏ) = k log_b M',
        notes: 'Apply Power Law FIRST in reverse (k log M → log Mᵏ) before combining sums/differences!'
      },
      {
        label: 'Change-of-Base & Reciprocal Rule',
        expression: 'log_a(b) = log_c(b) / log_c(a)   |   log_a(b) · log_b(a) = 1',
        notes: 'Also b^(log_b X) = X identically.'
      },
      {
        label: 'Base-10 Quick Values',
        expression: 'log₁₀ 2 ≈ 0.3010  |  log₁₀ 5 = log₁₀(10/2) = 1 − log₁₀ 2   |  log₁₀(0.5) = −log₁₀ 2',
        notes: 'Given log₁₀ 2 and log₁₀ 3, every number built from 2, 3, 5, and 10 follows without tables!'
      }
    ],
    sections: [
      {
        heading: 'Prime-Power Method and Solving Logarithmic Equations',
        paragraphs: [
          'To evaluate log₈(32) without tables, write both 8 and 32 in prime base 2, or set log₈(32) = x ⇒ 8ˣ = 32 ⇒ 2³ˣ = 2⁵ ⇒ 3x = 5 ⇒ x = 5/3! That prime-base conversion works even on ugly fractions like log_(1/9)(27) = x ⇒ 3⁻²ˣ = 3³ ⇒ x = −3/2.',
          'When solving an equation like log₁₀(x + 3) + log₁₀(x) = 1, combine the left side into a SINGLE log first: log₁₀[x(x + 3)] = log₁₀(10¹), drop logs: x² + 3x = 10 ⇒ (x + 5)(x − 2) = 0 ⇒ x = −5 or 2. ALWAYS test each root back inside the ORIGINAL logarithms: x = −5 makes log₁₀(−5) undefined, so ONLY x = 2 survives!'
        ]
      },
      {
        heading: 'Deriving Values from Given Logs (Using log 2 and log 3 to Build log 5!)',
        paragraphs: [
          'A favourite JAMB puzzle gives log₁₀ 2 = 0.3010 and log₁₀ 3 = 0.4771 and asks for log₁₀ 5 or log₁₀ 45! Never get stuck because 5 wasn’t provided: rewrite 5 = 10 / 2! Then log₁₀ 5 = log₁₀ 10 − log₁₀ 2 = 1 − 0.3010 = 0.6990!',
          'Similarly, 45 = 9 × 5 = 3² × (10 / 2), so log₁₀ 45 = 2 log₁₀ 3 + 1 − log₁₀ 2 = 2(0.4771) + 0.6990 = 1.6532. Factoring numbers into 2, 3, and 10 unlocks dozens of values immediately.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Exponential Equivalence',
        description: 'Set unknown log equal to x and rewrite as baseˣ = number.',
        example: 'log₄(1/64) = x ⇒ 4ˣ = 4⁻³ ⇒ x = −3.'
      },
      {
        name: 'Logarithmic Equation + Domain Rejection',
        description: 'Combine logs into log(LHS) = log(RHS), solve, then discard arguments ≤ 0.',
        example: 'log(x) + log(x − 3) = log 4 ⇒ x = 4 (reject x = −1).'
      },
      {
        name: 'Given-Log Decomposition',
        description: 'Rewrite targets using 5 = 10/2, roots as fractional powers, and products of given primes.',
        example: 'log √12 = ½(2 log 2 + log 3).'
      }
    ],
    characteristics: [
      'Cannot combine logs with different bases unless Change-of-Base unifies them first',
      'Always pull multiplier coefficients INTO exponents before merging additions/subtractions',
      'Replace bare integer constants like 2 with log_b(b²) before cancelling "log_b"',
      'Every candidate solution MUST leave all original log arguments strictly > 0'
    ],
    advantages: [
      'Writing 5 = 10/2 computes log 5 instantly whenever only log 2 is supplied',
      'Setting log_a(b) = x turns unfamiliar bases like base 8 or base 1/2 into easy index equations',
      'Change-of-base identity collapses chains like log₂ 3 · log₃ 8 directly to log₂ 8 = 3'
    ],
    disadvantages: [
      'Inventing false rules: log(A + B) is NOT log A + log B, and (log A)/(log B) is NOT log(A − B)!',
      'Accepting negative solutions like x = −5 in log(x) + log(x + 3) = 1 without domain testing',
      'Dropping "log" term-by-term across log A + log B = 1 to falsely write A + B = 10'
    ],
    table: {
      title: 'Valid vs Illegal Logarithm Manipulations',
      headers: ['Expression', 'TRUE Rule', 'FALSE Trap to Avoid'],
      rows: [
        ['log(A · B)', 'log A + log B', '(log A) · (log B)'],
        ['log(A / B)', 'log A − log B', '(log A) / (log B)'],
        ['log(A + B)', 'Cannot be split!', 'log A + log B'],
        ['k · log M', 'log(Mᵏ)', 'log(k · M)']
      ]
    },
    diagram: {
      title: 'Four-Step Flowchart for Logarithmic Equations',
      ascii: `  [1. Move multipliers inside as powers]  (2 log x -> log x²)
                       |
  [2. Combine each side to ONE single log] (log A - log B -> log(A/B); k -> log(bᵏ))
                       |
  [3. Equate arguments & solve algebra]    (drop matching log_b on both sides)
                       |
  [4. Domain check inside ORIGINAL logs]   (reject any root making inside <= 0!)`,
      description: 'Following these four steps eliminates extraneous roots and illegal term-by-term log cancellation.'
    },
    workedExamples: [
      {
        problem: 'Without using tables, simplify (log₁₀ 8 + log₁₀ 125) / (log₁₀ 25 + log₁₀ 4).',
        steps: [
          'Combine numerator using Product Rule: log₁₀(8 × 125) = log₁₀(1000) = log₁₀(10³) = 3.',
          'Combine denominator using Product Rule: log₁₀(25 × 4) = log₁₀(100) = log₁₀(10²) = 2.',
          'Divide numerator by denominator: 3 / 2 = 1.5.'
        ],
        answer: '3/2 (or 1.5).'
      },
      {
        problem: 'Solve for x: log₃(x + 2) + log₃(x − 4) = 3.',
        steps: [
          'Domain check requirement: x + 2 > 0 and x − 4 > 0 ⇒ x > 4.',
          'Combine LHS: log₃[(x + 2)(x − 4)] = 3.',
          'Convert 3 to base-3 log (or index form): (x + 2)(x − 4) = 3³ = 27.',
          'Expand: x² − 2x − 8 = 27 ⇒ x² − 2x − 35 = 0.',
          'Factorise: (x − 7)(x + 5) = 0 ⇒ x = 7 or x = −5.',
          'Reject x = −5 because x − 4 = −9 ≤ 0. Accept x = 7 (since 7 + 2 = 9 > 0 and 7 − 4 = 3 > 0).'
        ],
        answer: 'x = 7 only.'
      }
    ],
    keyPoints: [
      'Move numerical coefficients inside as powers BEFORE combining logs.',
      'log_b(b) = 1 and log_b(1) = 0 for every valid base b > 0, b ≠ 1.',
      'Never cancel "log" across a plus/minus sign—condense both sides to a single log first.',
      'Always substitute solutions back into original log arguments to reject values ≤ 0.',
      'Use 5 = 10/2 and log_a(b) = log_c(b)/log_c(a) when values or bases are missing.'
    ],
    topicSummary:
      'Table-free logarithm evaluation turns unfamiliar expressions into clean powers and condensed products, relying on prime-base equivalence, 5 = 10/2 tricks, change-of-base, and strict positivity domain verification.',
    practiceQuestions: [
      {
        question: 'Evaluate log₂(64) − log₃(1/27) + log₅(1) without tables.',
        answer: '9',
        explanation: '6 − (−3) + 0 = 9.'
      },
      {
        question: 'Simplify (log 27 − log 8) / (log 3 − log 2).',
        answer: '3',
        explanation: 'log(27/8) = log[(3/2)³] = 3 log(3/2); dividing by log(3/2) yields 3.'
      },
      {
        question: 'Given log₁₀ 2 = 0.3010 and log₁₀ 3 = 0.4771, find log₁₀ 1.5 without tables.',
        answer: '0.1761',
        explanation: '1.5 = 3/2 ⇒ log₁₀ 3 − log₁₀ 2 = 0.4771 − 0.3010 = 0.1761.'
      },
      {
        question: 'Solve log₂(x) + log₂(x − 2) = 3.',
        answer: 'x = 4 (reject x = −2)',
        explanation: 'x(x − 2) = 8 ⇒ x² − 2x − 8 = 0 ⇒ (x − 4)(x + 2) = 0; domain x > 2.'
      },
      {
        question: 'Evaluate log₉(27).',
        answer: '3/2',
        explanation: '9ˣ = 27 ⇒ 3²ˣ = 3³ ⇒ x = 3/2.'
      },
      {
        question: 'Simplify log₃(5) × log₅(81).',
        answer: '4',
        explanation: 'By change of base, (ln 5/ln 3)(ln 81/ln 5) = log₃(81) = 4.'
      }
    ]
  }
];
