import type { LessonTopic } from '../../types';

export const MATH_SS3_T3A_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-math-7',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 17,
    title: 'Longitude and Latitude',
    summary:
      'Advanced Earth-surface navigation: two-leg journeys along meridians and parallels, nautical miles and knots, inverse latitude/longitude lookup, and time zones.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Building on spherical geometry basics, advanced WAEC navigation problems link North–South meridian paths with East–West parallel legs, express speeds in knots (nautical miles per hour), and work backward from curved distances to determine unknown latitudes or longitudes.',
    definitions: [
      {
        term: 'Great-Circle Arc',
        meaning: 'Shortest surface curve connecting two points on Earth, lying on a circle of full Earth radius R = 6,400 km.',
      },
      {
        term: 'One Nautical Mile (1 nm)',
        meaning: 'Arc length subtending 1 minute (1/60°) along a great circle (≈ 1.852 km), so 1° on a great circle = 60 nm.',
      },
      {
        term: 'Reverse Latitude Calculation',
        meaning: 'Solving cos θ = (360° × D) / (2πRα) when surface distance D and longitude difference α are known.',
      },
      {
        term: 'Reverse Longitude Shift',
        meaning: 'Finding arrival longitude after travelling distance D due East or West along latitude θ.',
      },
      {
        term: 'International Date Line (180°)',
        meaning: 'Meridian opposite Greenwich where 180°E meets 180°W; crossing changes calendar date by one day.',
      },
    ],
    formulas: [
      {
        label: 'Nautical Mile Shortcut',
        expression: 'D_nm = 60 × α° (Meridian/Equator)   |   D_nm = 60 × α° × cos θ (Parallel θ)',
        notes: '1 knot = 1 nm/h; eliminates π and R when speeds are given in knots!',
      },
      {
        label: 'Solving Unknown Latitude θ',
        expression: 'cos θ = (360° × D) / (α × 2πR)',
        notes: 'Check 0 ≤ cos θ ≤ 1, then take arccos.',
      },
      {
        label: 'Average Speed on Multi-Leg Trip',
        expression: 'Average Speed = (D₁ + D₂) ÷ (t₁ + t₂)',
        notes: 'Never average two leg speeds directly!',
      },
    ],
    sections: [
      {
        heading: 'Two-Leg Earth Journeys & Reverse Coordinate Questions',
        paragraphs: [
          'Suppose a plane flies due North from P(15°S, 20°E) to Q(45°N, 20°E), then due East to R(45°N, 60°E). Leg 1 moves along meridian 20°E through α₁ = 15 + 45 = 60° using radius R. Leg 2 moves along parallel 45°N through α₂ = 60 − 20 = 40° using radius R cos 45°.',
          'Conversely, if a ship sails D km due West from A(30°N, 25°E), first solve (α/360)2π(6400 cos 30°) = D for α°, then subtract α° from 25°E—crossing 0° into West longitude (α − 25)°W whenever α > 25°.',
        ],
      },
      {
        heading: 'Time Zones Across 0° GMT',
        paragraphs: [
          'Earth rotates 360° in 24 hours, making 15° = 1 hour (4 minutes per degree). Moving East adds time ("East Gain Add"); moving West subtracts time.',
          'Between Lagos (3°E) at 13:00 and New York (75°W), angular difference = 75° + 3° = 78° West = 5 hrs 12 min behind, so New York local time is 07:48.',
        ],
      },
    ],
    typesList: [
      {
        name: 'North–South then East–West Trip',
        description: 'Combines Great Circle distance (R) with Small Circle distance (R cos θ).',
        example: 'Total D = D_meridian + D_parallel.',
      },
      {
        name: 'Unknown Latitude Lookup',
        description: 'Computes cos θ from parallel distance D before taking cos⁻¹.',
        example: 'cos θ = 0.5000 ⇒ θ = 60°.',
      },
      {
        name: 'Nautical Mile / Knot Problems',
        description: 'Uses 1° great-circle arc = 60 nm directly.',
        example: '10° along Equator = 600 nm.',
      },
    ],
    characteristics: [
      'Opposite hemispheres ADD (N+S, E+W); same side SUBTRACT',
      'Cross-0° westward travel subtracts E° first, placing remainder in West',
      'Average speed divides total distance by total flight time',
      '1 knot = 1 nautical mile per hour = 60 nm per degree of great circle',
    ],
    advantages: [
      'D_nm = 60α cos θ bypasses π and R whenever knots/nm appear',
      'Number-line sketch around 0° prevents East/West sign errors',
      'Exact formulas invert cleanly for unknown angles',
    ],
    disadvantages: [
      'Averaging two speeds as ½(v₁ + v₂) instead of Total D ÷ Total t',
      'Reporting "−10°E" instead of "10°W"',
      'Omitting cos θ in parallel-arc reverse questions',
    ],
    table: {
      title: 'Reverse Coordinate Formula Reference',
      headers: ['Unknown', 'Given Parallel Distance D', 'Key Step'],
      rows: [
        ['Latitude θ', 'Δlong = α, D known', 'cos θ = 360D / (2πRα)'],
        ['Angular Δlong α', 'Latitude θ, D known', 'α = 360D / (2πR cos θ)'],
        ['Distance in nm', 'Angle α, Latitude θ', '60 × α × cos θ nm'],
        ['Time Shift Δt', 'Δlong in degrees', 'Δlong × 4 minutes'],
      ],
    },
    diagram: {
      title: 'Crossing Greenwich (0°) Moving Westward',
      ascii: `  ◄────────── West (Subtract) ──────────
  ...  20°W   10°W    0°    10°E   20°E   30°E
               ▲                    ▲
             Target B            Start A (25°E)
  Move 40° West from 25°E: crosses 0° after 25°, lands at 15°W!`,
      description: 'Number-line view across 0° GMT prevents wrong-hemisphere errors when crossing Greenwich.',
    },
    workedExamples: [
      {
        problem: 'Two towns X(θ°N, 20°W) and Y(θ°N, 40°E) are 3,352 km apart along latitude θ°N. Taking R = 6,400 km and π = 3.142, find θ to the nearest degree.',
        steps: [
          'Opposite sides of Greenwich: α = 20° + 40° = 60°.',
          'Parallel distance: (60 / 360) × 2 × 3.142 × 6,400 × cos θ = 3,352.',
          '6,702.93 cos θ = 3,352 ⇒ cos θ ≈ 0.5001.',
          'θ = cos⁻¹(0.5001) ≈ 60°.',
        ],
        answer: '60°N',
      },
      {
        problem: 'A ship sails 1,200 nm due East along latitude 60°S starting at (60°S, 10°W). Find its new longitude.',
        steps: [
          '1,200 = 60 × α × cos 60° = 60 × α × 0.5 = 30α.',
          'α = 1,200 / 30 = 40° Eastward.',
          'From 10°W, moving 40° East crosses 0° after 10° and reaches 30°E.',
        ],
        answer: '30°E',
      },
    ],
    keyPoints: [
      'Great-circle arc in nm = 60α°; parallel arc = 60α° cos θ',
      'Cross-0° moves subtract up to 0° then flip hemisphere',
      'Average speed = Total Distance ÷ Total Time',
      'Reverse latitude solves cos θ directly from arc formula',
      '15° longitude = 1 hour (4 min/degree)',
    ],
    topicSummary:
      'Advanced Earth navigation solves multi-leg paths, nautical-mile speeds, cross-meridian shifts, and inverse latitude/longitude calculations.',
    practiceQuestions: [
      {
        question: 'How many nautical miles equal a 12° arc along the Equator?',
        answer: '720 nm',
        explanation: '60 × 12 = 720 nm.',
      },
      {
        question: 'A ship leaves (0°, 18°E) and sails 30° due West. Find its new longitude.',
        answer: '12°W',
        explanation: '18° East − 30° West crosses 0° by 12° to 12°W.',
      },
      {
        question: 'Find the time difference between 42°E and 18°E.',
        answer: '1 hour 36 minutes',
        explanation: '24° × 4 min = 96 min = 1 hr 36 min.',
      },
      {
        question: 'Two cities on 60°N are 90° apart in longitude. Find distance in nautical miles.',
        answer: '2,700 nm',
        explanation: '60 × 90 × cos 60° = 2,700 nm.',
      },
      {
        question: 'If cos θ = 0.7071 along a northern parallel, what is θ?',
        answer: '45°N',
        explanation: 'cos 45° ≈ 0.7071.',
      },
      {
        question: 'A jet flies 3,000 km in 4 hours and 2,400 km in 5 hours. Find average speed.',
        answer: '600 km/h',
        explanation: '5,400 ÷ 9 = 600 km/h.',
      },
    ],
  },
  {
    id: 'ss3-math-8',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 18,
    title: 'Modular Arithmetic',
    summary:
      'Clock arithmetic, congruence modulo m (a ≡ b mod m), modular operation tables, negative remainders, and solving linear congruences.',
    readMinutes: 16,
    notes: [],
    introduction:
      'On a 12-hour wristwatch, 10 o’clock plus 5 hours wraps neatly around to 3 o’clock rather than 15 o’clock. Modular arithmetic formalizes this remainder wrap-around, powering calendar predictions, ISBN error codes, and modern internet encryption.',
    definitions: [
      {
        term: 'Congruence Modulo m (a ≡ b (mod m))',
        meaning: 'Integers a and b leave the same non-negative remainder upon division by positive integer m.',
      },
      {
        term: 'Residue Classes (mod m)',
        meaning: 'Finite remainder set {0, 1, 2, ..., m − 1}.',
      },
      {
        term: 'Addition & Multiplication Tables (⊕, ⊗)',
        meaning: 'Tables showing (a + b) mod m or (a × b) mod m over residue elements.',
      },
      {
        term: 'Additive Inverse (mod m)',
        meaning: 'Element summing with a to 0 mod m (namely m − a for 0 < a < m).',
      },
      {
        term: 'Multiplicative Inverse (a⁻¹ mod m)',
        meaning: 'Element x satisfying ax ≡ 1 (mod m), existing iff gcd(a, m) = 1.',
      },
    ],
    formulas: [
      {
        label: 'Division Remainder Rule',
        expression: 'a = q·m + r   ⇒   a ≡ r (mod m)   (0 ≤ r < m)',
        notes: 'Keep r positive for negatives: add multiples of m until 0 ≤ r < m.',
      },
      {
        label: 'Modular Reduction Law',
        expression: '(a × b) mod m = [(a mod m) × (b mod m)] mod m',
        notes: 'Reduce large numbers BEFORE multiplying!',
      },
      {
        label: 'Linear Congruence',
        expression: 'ax ≡ b (mod m)',
        notes: 'Add multiples of m to b until a divides (b + km) cleanly.',
      },
    ],
    sections: [
      {
        heading: 'Negative Numbers and Large Products Modulo m',
        paragraphs: [
          'For −23 (mod 5), keep adding modulus 5 until inside {0,1,2,3,4}: −23 + 25 = 2, so −23 ≡ 2 (mod 5).',
          'For 29 × 43 (mod 6), reduce first: 29 ≡ 5 and 43 ≡ 1, so 29 × 43 ≡ 5 × 1 = 5 (mod 6).',
        ],
      },
      {
        heading: 'Solving Modular Equations & Calendar Day Shifts',
        paragraphs: [
          'To solve 3x ≡ 4 (mod 7), add multiples of 7 to RHS (4, 11, 18): 3 divides 18, giving x ≡ 6 (mod 7).',
          'Weekdays operate mod 7: 100 days after Wednesday (3) is 100 ≡ 2 (mod 7) ⇒ Friday.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Modular Addition Table (⊕₅)',
        description: 'Cyclically shifted rows over {0,1,2,3,4}.',
        example: '3 ⊕ 4 = 2 (mod 5).',
      },
      {
        name: 'Modular Multiplication Table (⊗₆)',
        description: 'Composite modulus allows zero divisors like 2 ⊗ 3 = 0 (mod 6).',
        example: '4 ⊗ 5 = 2 (mod 6).',
      },
      {
        name: 'Prime Modulus (⊗₅, ⊗₇)',
        description: 'Every non-zero element has a unique inverse.',
        example: '3⁻¹ ≡ 5 (mod 7).',
      },
    ],
    characteristics: [
      'Final residues lie strictly in {0, 1, ..., m − 1}',
      'Addition and multiplication mod m are commutative and associative',
      '12-hour clock uses mod 12; weekdays use mod 7',
      'Do not cancel c in cx ≡ cy (mod m) unless gcd(c, m) = 1',
    ],
    advantages: [
      'Reduces giant powers/calendars to single-digit mental math',
      'Adding m to RHS solves linear congruences quickly',
      'Symmetric operation tables self-verify entries',
    ],
    disadvantages: [
      'Leaving negative remainder −2 instead of adding m to get +3 (mod 5)',
      'Dividing 2x ≡ 4 (mod 6) by 2 carelessly (missing x ≡ 5)',
      'Multiplying before reducing modulo m',
    ],
    table: {
      title: 'Multiplication Table (⊗₅) on {1, 2, 3, 4}',
      headers: ['⊗₅', '1', '2', '3', '4'],
      rows: [
        ['1', '1', '2', '3', '4'],
        ['2', '2', '4', '1', '3'],
        ['3', '3', '1', '4', '2'],
        ['4', '4', '3', '2', '1'],
      ],
    },
    diagram: {
      title: 'Clock-Cycle Wrap Around Mod 5',
      ascii: `         0
      4     1     +7 steps from 2:
                  2 → 3 → 4 → 0 → 1 → 2 → 3 → 4
       3   2      (2 + 7 = 9 ≡ 4 (mod 5))`,
      description: 'Each full loop adds zero net change modulo m.',
    },
    workedExamples: [
      {
        problem: 'Evaluate (29 × 43) − 17 in modulo 6.',
        steps: [
          'Reduce mod 6: 29 ≡ 5, 43 ≡ 1, 17 ≡ 5.',
          '(5 × 1) − 5 = 0 (mod 6).',
        ],
        answer: '0 (mod 6)',
      },
      {
        problem: 'Solve 4x + 3 ≡ 1 (mod 7) for smallest positive x.',
        steps: [
          '4x ≡ −2 ≡ 5 (mod 7).',
          'Add 7 to 5: 4x ≡ 12 (mod 7) ⇒ x ≡ 3 (mod 7).',
        ],
        answer: 'x = 3 (mod 7)',
      },
    ],
    keyPoints: [
      'Final residues must belong to {0, 1, ..., m − 1}',
      'Reduce numbers mod m before multiplying',
      'Keep adding m to negatives until positive',
      'Add multiples of m to b until a divides cleanly',
      'Weekdays wrap mod 7; 12-hour clock wraps mod 12',
    ],
    topicSummary:
      'Modular arithmetic organizes integer remainders modulo m to solve congruences, tables, powers, and clock/calendar problems.',
    practiceQuestions: [
      {
        question: 'Simplify 53 (mod 8).',
        answer: '5 (mod 8)',
        explanation: '53 = 6(8) + 5 ⇒ 5.',
      },
      {
        question: 'Express −19 in modulo 4.',
        answer: '1 (mod 4)',
        explanation: '−19 + 20 = 1 (mod 4).',
      },
      {
        question: 'Solve 2x ≡ 3 (mod 5).',
        answer: 'x ≡ 4 (mod 5)',
        explanation: '2x ≡ 8 ⇒ x ≡ 4 (mod 5).',
      },
      {
        question: 'Evaluate 6 ⊗ 4 (mod 7).',
        answer: '3',
        explanation: '24 = 3(7) + 3 ≡ 3 (mod 7).',
      },
      {
        question: 'If today is Monday, what day is 50 days later?',
        answer: 'Tuesday',
        explanation: '50 ≡ 1 (mod 7) ⇒ Monday + 1 day = Tuesday.',
      },
      {
        question: 'Find the multiplicative inverse of 3 modulo 10.',
        answer: '7',
        explanation: '3 × 7 = 21 ≡ 1 (mod 10).',
      },
    ],
  },
  {
    id: 'ss3-math-9',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 19,
    title: 'Logical Reasoning & Measures of Dispersion',
    summary:
      'Logical connectives, converse/inverse/contrapositive validity, and range, mean deviation, variance, and standard deviation.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Two essential WAEC reasoning tools close the core syllabus: Logical Reasoning tests validity of "if–then" arguments via contrapositives and Euler diagrams, while Measures of Dispersion measure how tightly or widely numerical scores spread around the mean.',
    definitions: [
      {
        term: 'Simple vs Compound Statement',
        meaning: 'Simple statements carry one unambiguous True/False value; compound ones link via ∧, ∨, ⇒, ⇔.',
      },
      {
        term: 'Implication (p ⇒ q) & Contrapositive (¬q ⇒ ¬p)',
        meaning: 'p ⇒ q is false ONLY for T ⇒ F and is always equivalent to ¬q ⇒ ¬p.',
      },
      {
        term: 'Range & Mean Deviation (MD)',
        meaning: 'Range = Max − Min; MD = Σf|x − x̄| / Σf using absolute deviations.',
      },
      {
        term: 'Variance (σ²)',
        meaning: 'Mean squared deviation Σf(x − x̄)² / Σf = (Σfx² / Σf) − x̄².',
      },
      {
        term: 'Standard Deviation (σ)',
        meaning: 'Positive square root of variance, measuring spread in original units.',
      },
    ],
    formulas: [
      {
        label: 'Mean Deviation (Grouped)',
        expression: 'MD = Σf|x − x̄| / Σf',
        notes: 'Absolute bars |...| prevent positive and negative differences from cancelling to zero.',
      },
      {
        label: 'Standard Deviation (Grouped)',
        expression: 'σ = √[ (Σfx² / Σf) − x̄² ]',
        notes: 'Always σ ≥ MD for any dataset.',
      },
      {
        label: 'Implication Variants',
        expression: 'Converse: q ⇒ p   |   Inverse: ¬p ⇒ ¬q   |   Contrapositive: ¬q ⇒ ¬p',
        notes: 'Only Contrapositive matches p ⇒ q in truth value!',
      },
    ],
    sections: [
      {
        heading: 'Converse vs Contrapositive & Euler Syllogisms',
        paragraphs: [
          'True statement "If triangle is equilateral (p), then it is isosceles (q)" has a FALSE converse (q ⇒ p) yet a TRUE contrapositive ("If not isosceles, then not equilateral").',
          'Nested Euler circles "All S inside R, All R inside Q" validate "All S are Q" while exposing "All Q are S" as invalid.',
        ],
      },
      {
        heading: 'Range, Mean Deviation & Standard Deviation',
        paragraphs: [
          'Range checks extremes only; Mean Deviation weights all scores via |x − x̄|; Standard Deviation squares deviations before averaging and taking √.',
          'For 4, 7, 7, 10, 12: x̄ = 8, |x−8| sums to 12 ⇒ MD = 2.4; (x−8)² sums to 38 ⇒ σ = √(38/5) ≈ 2.76.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Negation (¬p)',
        description: 'Flips True/False ("All X are Y" negates to "Some X are not Y").',
        example: 'Negation of "All pass" is "At least one fails".',
      },
      {
        name: 'Interquartile Range',
        description: 'Q₃ − Q₁ captures middle 50% spread safely.',
        example: 'Ignores extreme outliers.',
      },
      {
        name: 'Standard Deviation',
        description: 'Algebraic spread benchmark paired with mean.',
        example: 'Smaller σ ⇒ tighter consistency.',
      },
    ],
    characteristics: [
      'Questions and commands are NOT logical statements',
      'p ⇒ q is false strictly when p = T and q = F',
      'Constant datasets (5, 5, 5) have Range = MD = σ = 0',
      'Smaller σ means greater consistency',
    ],
    advantages: [
      'Contrapositive rule identifies valid equivalents quickly',
      'Euler diagrams reveal subset fallacies visually',
      'Standard deviation evaluates reliability across experiments',
    ],
    disadvantages: [
      'Confusing converse with contrapositive',
      'Negating "All" as "None" instead of "Some ... not"',
      'Omitting absolute bars in Σ|x − x̄| (signed deviations sum to 0!)',
    ],
    table: {
      title: 'Truth Value Summary of Connectives',
      headers: ['p', 'q', 'p ∧ q', 'p ∨ q', 'p ⇒ q', 'p ⇔ q'],
      rows: [
        ['T', 'T', 'T', 'T', 'T', 'T'],
        ['T', 'F', 'F', 'T', 'F', 'F'],
        ['F', 'T', 'F', 'T', 'T', 'F'],
        ['F', 'F', 'F', 'F', 'T', 'T'],
      ],
    },
    diagram: {
      title: 'Euler Circles for Valid Syllogism',
      ascii: `  ┌──────────────────────────┐
  │ Q (Quadrilaterals)       │
  │   ┌──────────────────┐   │
  │   │ R (Rectangles)   │   │
  │   │   ┌──────────┐   │   │
  │   │   │ S (Sq.)  │   │   │
  │   │   └──────────┘   │   │
  │   └──────────────────┘   │
  └──────────────────────────┘`,
      description: 'Every inner circle member belongs to all enclosing circles automatically.',
    },
    workedExamples: [
      {
        problem: 'State converse, inverse, and contrapositive of "If it rains (p), the match stops (q)."',
        steps: [
          'Converse: q ⇒ p ("If match stops, it rained").',
          'Inverse: ¬p ⇒ ¬q ("If no rain, match does not stop").',
          'Contrapositive: ¬q ⇒ ¬p ("If match does not stop, it did not rain") — equivalent!',
        ],
        answer: 'Contrapositive ¬q ⇒ ¬p is equivalent.',
      },
      {
        problem: 'Find the Mean Deviation of 3, 5, 7, 9, 11.',
        steps: [
          'Mean x̄ = 35/5 = 7.',
          '|x − 7| = 4, 2, 0, 2, 4 (sum = 12).',
          'MD = 12/5 = 2.4.',
        ],
        answer: '2.4',
      },
    ],
    keyPoints: [
      'p ⇒ q is logically equivalent ONLY to ¬q ⇒ ¬p',
      'T ⇒ F is the sole False row for implication',
      'MD requires absolute bars |x − x̄|',
      'σ = √[(Σfx²/Σf) − x̄²]',
      'Negation of "All" is "Some ... not"',
    ],
    topicSummary:
      'Logical reasoning tests implications and contrapositives while dispersion measures (range, MD, variance, σ) quantify score consistency.',
    practiceQuestions: [
      {
        question: 'Which is NOT a statement: "2+5=8", "Close the door", or "Abuja is in Nigeria"?',
        answer: 'Close the door',
        explanation: 'Commands lack a truth value.',
      },
      {
        question: 'Find truth value of p ⇒ q when p = F and q = F.',
        answer: 'True',
        explanation: 'F ⇒ F evaluates to True.',
      },
      {
        question: 'Find range and MD of 10, 12, 14.',
        answer: 'Range = 4, MD = 4/3',
        explanation: 'Mean = 12; |−2|+0+|2| = 4; 4/3.',
      },
      {
        question: 'Negate: "Some students passed."',
        answer: 'No student passed.',
        explanation: 'Negating "some" yields "none".',
      },
      {
        question: 'Find the variance of 4, 4, 8, 8.',
        answer: '4',
        explanation: 'Mean = 6; deviations ±2 squared = 4 each; average = 4.',
      },
      {
        question: 'School A has σ = 4.2, School B has σ = 11.8 (same mean). Which is more consistent?',
        answer: 'School A',
        explanation: 'Smaller σ indicates tighter clustering around mean.',
      },
    ],
  },
  {
    id: 'ss3-mathematics-t3-s1',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 20,
    title: 'Logical Reasoning & Truth Tables',
    summary:
      'Multi-variable truth tables, De Morgan’s laws, tautologies and contradictions, biconditional identities, and deductive arguments.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Truth tables evaluate every possible True/False assignment systematically, proving De Morgan’s laws, testing tautologies, and certifying whether deductive reasoning chains hold rigorously.',
    definitions: [
      {
        term: 'Tautology',
        meaning: 'Compound proposition that is TRUE in every row of its truth table (e.g., p ∨ ¬p).',
      },
      {
        term: 'Contradiction',
        meaning: 'Compound proposition that is FALSE in every row (e.g., p ∧ ¬p).',
      },
      {
        term: 'Contingency',
        meaning: 'Proposition containing both True and False outcomes.',
      },
      {
        term: 'Logical Equivalence (P ≡ Q)',
        meaning: 'Two expressions sharing identical truth columns across all rows.',
      },
      {
        term: 'De Morgan’s Laws',
        meaning: '¬(p ∧ q) ≡ ¬p ∨ ¬q and ¬(p ∨ q) ≡ ¬p ∧ ¬q.',
      },
    ],
    formulas: [
      {
        label: 'Implication Disjunction Identity',
        expression: 'p ⇒ q ≡ ¬p ∨ q',
        notes: 'Negating p ⇒ q yields p ∧ ¬q.',
      },
      {
        label: 'De Morgan’s Laws',
        expression: '¬(p ∧ q) ≡ ¬p ∨ ¬q   |   ¬(p ∨ q) ≡ ¬p ∧ ¬q',
        notes: 'Flip ∧ ↔ ∨ when distributing ¬.',
      },
      {
        label: 'Biconditional Expansion',
        expression: 'p ⇔ q ≡ (p ⇒ q) ∧ (q ⇒ p)',
        notes: 'True iff p and q have identical truth values.',
      },
    ],
    sections: [
      {
        heading: 'Building 4-Row & 8-Row Truth Tables',
        paragraphs: [
          'For 2 variables, list (T,T), (T,F), (F,T), (F,F); for 3 variables, list 2³ = 8 rows.',
          'Both p ⇒ q and ¬p ∨ q produce column (T, F, T, T), proving p ⇒ q ≡ ¬p ∨ q.',
        ],
      },
      {
        heading: 'Testing Argument Validity (Modus Ponens & Tollens)',
        paragraphs: [
          'Modus Ponens (p ⇒ q, p ⊢ q) and Modus Tollens (p ⇒ q, ¬q ⊢ ¬p) are valid tautological deductions.',
          'Affirming the consequent (p ⇒ q, q ⊢ p) and denying the antecedent (p ⇒ q, ¬p ⊢ ¬q) are formal fallacies.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Tautology',
        description: 'All-True truth column.',
        example: '[p ∧ (p ⇒ q)] ⇒ q.',
      },
      {
        name: 'De Morgan Negation',
        description: 'Rewrites negated AND/OR statements accurately.',
        example: '¬(p ∧ q) ≡ ¬p ∨ ¬q.',
      },
      {
        name: 'Modus Tollens',
        description: 'Deduces ¬p from p ⇒ q and ¬q.',
        example: 'Valid contrapositive deduction.',
      },
    ],
    characteristics: [
      'n variables yield 2ⁿ truth-table rows',
      'Operator precedence: ¬ tightest, then ∧/∨, then ⇒, then ⇔',
      'Negation of p ⇒ q is p ∧ ¬q',
      'P ≡ Q iff P ⇔ Q is a tautology',
    ],
    advantages: [
      'Zero guesswork in testing logical equivalences',
      'De Morgan simplifies complex negations cleanly',
      'Exposes invalid argument leaps immediately',
    ],
    disadvantages: [
      'Forgetting to flip ∧ ↔ ∨ under ¬',
      'Negating p ⇒ q as ¬p ⇒ ¬q instead of p ∧ ¬q',
      'Treating F ⇒ T as False',
    ],
    table: {
      title: 'Valid & Invalid Argument Forms',
      headers: ['Rule', 'Premises', 'Conclusion', 'Validity'],
      rows: [
        ['Modus Ponens', 'p ⇒ q, p', 'q', 'VALID'],
        ['Modus Tollens', 'p ⇒ q, ¬q', '¬p', 'VALID'],
        ['Chain Syllogism', 'p ⇒ q, q ⇒ r', 'p ⇒ r', 'VALID'],
        ['Affirming Consequent', 'p ⇒ q, q', 'p', 'FALLACY'],
      ],
    },
    diagram: {
      title: 'Truth Table Proof of (p ⇒ q) ≡ (¬p ∨ q)',
      ascii: `  p  q | ¬p | ¬p ∨ q | p ⇒ q
  ─────┼────┼────────┼──────
  T  T |  F |   T    |   T
  T  F |  F |   F    |   F
  F  T |  T |   T    |   T
  F  F |  T |   T    |   T`,
      description: 'Identical truth columns confirm equivalence.',
    },
    workedExamples: [
      {
        problem: 'Negate: "Kemi studies hard AND passes Mathematics."',
        steps: [
          'Negate (p ∧ q) using De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q.',
          'Translate: "Kemi does not study hard OR she does not pass Mathematics."',
        ],
        answer: 'Kemi does not study hard or she does not pass Mathematics.',
      },
      {
        problem: 'Classify (p ∧ q) ⇒ p.',
        steps: [
          '(T,T)→T; (T,F)→T; (F,T)→T; (F,F)→T.',
          'Every row is True.',
        ],
        answer: 'Tautology',
      },
    ],
    keyPoints: [
      'Tautology = all T; Contradiction = all F; Contingency = mixed',
      'De Morgan flips ∧ ↔ ∨ when negating brackets',
      'Negation of p ⇒ q is p ∧ ¬q',
      'Modus Ponens & Modus Tollens are valid',
      'n variables require 2ⁿ rows',
    ],
    topicSummary:
      'Truth tables, De Morgan’s laws, tautology tests, and valid deductive rules formalize exact mathematical logic.',
    practiceQuestions: [
      {
        question: 'How many rows are needed for 3 logical variables p, q, r?',
        answer: '8 rows',
        explanation: '2³ = 8 rows.',
      },
      {
        question: 'Simplify ¬(¬p ∨ q).',
        answer: 'p ∧ ¬q',
        explanation: 'De Morgan: ¬(¬p) ∧ ¬q = p ∧ ¬q.',
      },
      {
        question: 'Classify (p ∧ ¬p).',
        answer: 'Contradiction',
        explanation: 'Always False in every row.',
      },
      {
        question: '"If sunny, we play; we did not play." Valid deduction?',
        answer: 'It is not sunny.',
        explanation: 'Modus Tollens: p ⇒ q and ¬q yields ¬p.',
      },
      {
        question: 'Evaluate p ⇔ q when p = F, q = F.',
        answer: 'True',
        explanation: 'Matching truth values make biconditional True.',
      },
      {
        question: 'Evaluate (p ∨ q) ∧ ¬q when p = T, q = F.',
        answer: 'True',
        explanation: '(T ∨ F) ∧ T = T ∧ T = T.',
      },
    ],
  },
];
