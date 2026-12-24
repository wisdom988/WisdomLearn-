import type {LessonTopic} from '../types';

export const SS_MATH_TOPICS: LessonTopic[] = [
  // ===================== SS1 FIRST TERM =====================
  {
    id: 'ss1-math-1',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'mathematics',
    order: 1,
    title: 'Number Bases',
    summary: 'Converting between base 10 and other bases, and performing arithmetic operations in various bases.',
    readMinutes: 10,
    definitions: [
      {term: 'Number Base (Radix)', meaning: 'The number of distinct digits used in a counting system. Base 10 uses 0–9; base 2 uses 0 and 1.'},
      {term: 'Place Value', meaning: 'The value of a digit determined by its position in a number, expressed as powers of the base.'},
    ],
    formulas: [
      {label: 'Expanded Form', expression: '(d2 d1 d0)_b = d2·b² + d1·b¹ + d0·b⁰', notes: 'Convert any base b number to base 10.'},
      {label: 'Base 10 to Base b', expression: 'Divide repeatedly by b and read remainders from bottom to top', notes: 'Works for integer parts.'},
    ],
    notes: [
      'In Nigeria, everyday counting uses base 10 (denary), while digital electronics and computers rely on base 2 (binary).',
      'To convert from base x to base y (neither equal to 10), always convert base x to base 10 first, then convert the base 10 result to base y.',
      'During addition or subtraction in base b, whenever a column sum reaches or exceeds b, subtract b (carry 1). When borrowing, borrow a value equal to b, not 10.',
      'In base 16 (hexadecimal), digits above 9 are represented by letters: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.',
    ],
    workedExamples: [
      {
        problem: 'Convert 11011₂ to base 10.',
        steps: [
          'Assign powers of 2 from right to left: 4, 3, 2, 1, 0.',
          'Expand: 1×2⁴ + 1×2³ + 0×2² + 1×2¹ + 1×2⁰.',
          'Evaluate: 16 + 8 + 0 + 2 + 1 = 27.',
        ],
        answer: '27₁₀',
      },
      {
        problem: 'Solve for x: 23ₓ = 1111₂.',
        steps: [
          'Convert 1111₂ to base 10: 1×8 + 1×4 + 1×2 + 1×1 = 15₁₀.',
          'Express 23ₓ in base 10: 2x + 3.',
          'Equate both: 2x + 3 = 15 ⇒ 2x = 12 ⇒ x = 6.',
        ],
        answer: 'x = 6',
      },
    ],
    diagram: {
      title: 'Repeated Division Ladder (27₁₀ to Base 2)',
      ascii: `2 | 27
  +----
2 | 13  R 1  (top)
2 |  6  R 1
2 |  3  R 0
2 |  1  R 1
  |  0  R 1  (bottom)

Read remainders UP ↑ => 11011₂`,
      description: 'Each quotient is divided by the target base until the quotient reaches 0. The last remainder becomes the leftmost (most significant) digit.',
    },
    practiceQuestions: [
      {question: 'Convert 45₁₀ to base 2.', answer: '101101₂', explanation: '45 = 32 + 8 + 4 + 1 = 1×2⁵ + 0×2⁴ + 1×2³ + 1×2² + 0×2¹ + 1×2⁰.'},
      {question: 'Evaluate 1011₂ + 1101₂.', answer: '11000₂', explanation: '11₁₀ + 13₁₀ = 24₁₀ = 16 + 8 = 11000₂.'},
      {question: 'Find x if 34ₓ = 25₁₀.', answer: 'x = 7', explanation: '3x + 4 = 25 ⇒ 3x = 21 ⇒ x = 7.'},
    ],
  },
  {
    id: 'ss1-math-2',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'mathematics',
    order: 2,
    title: 'Indices and Standard Form',
    summary: 'Laws of indices, fractional and negative exponents, exponential equations, and scientific notation.',
    readMinutes: 11,
    definitions: [
      {term: 'Index (Exponent)', meaning: 'The small raised number showing how many times a base is multiplied by itself.'},
      {term: 'Standard Form', meaning: 'Writing a number as A × 10ⁿ where 1 ≤ A < 10 and n is an integer.'},
    ],
    formulas: [
      {label: 'Product Law', expression: 'aᵐ × aⁿ = aᵐ⁺ⁿ'},
      {label: 'Quotient Law', expression: 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ'},
      {label: 'Power Law', expression: '(aᵐ)ⁿ = aᵐⁿ'},
      {label: 'Zero & Negative Index', expression: 'a⁰ = 1,   a⁻ⁿ = 1 / aⁿ'},
      {label: 'Fractional Index', expression: 'a^(m/n) = (ⁿ√a)ᵐ'},
    ],
    notes: [
      'When solving exponential equations, rewrite both sides so they share the same prime base (such as 2, 3, or 5), then equate the exponents.',
      'For numbers greater than 1, the power of 10 in standard form is positive. For positive decimals less than 1, the power of 10 is negative.',
      'Standard form makes very large values (like Nigeria’s population ≈ 2.2 × 10⁸) and very small atomic sizes easy to compare and calculate.',
    ],
    workedExamples: [
      {
        problem: 'Simplify (27 / 8)^(-2/3).',
        steps: [
          'Remove the negative index by inverting the fraction: (8 / 27)^(2/3).',
          'Take the cube root first: (∛8 / ∛27)² = (2 / 3)².',
          'Square numerator and denominator: 4 / 9.',
        ],
        answer: '4/9',
      },
      {
        problem: 'Solve 3^(2x - 1) = 27.',
        steps: [
          'Express 27 as a power of 3: 27 = 3³.',
          'Rewrite equation: 3^(2x - 1) = 3³.',
          'Equate indices: 2x - 1 = 3 ⇒ 2x = 4 ⇒ x = 2.',
        ],
        answer: 'x = 2',
      },
    ],
    diagram: {
      title: 'Standard Form Decimal Shift',
      ascii: `Large number:   4 5 0 0 0 0 .   --> shift 5 places LEFT  ==> 4.5 × 10⁵
                <-----------

Small number:   0 . 0 0 3 2     --> shift 3 places RIGHT ==> 3.2 × 10⁻³
                  --------->`,
      description: 'Counting decimal shifts left yields a positive exponent; shifting right yields a negative exponent so the leading factor stays between 1 and 10.',
    },
    practiceQuestions: [
      {question: 'Write 0.000745 in standard form.', answer: '7.45 × 10⁻⁴', explanation: 'Decimal shifts 4 places to the right.'},
      {question: 'Simplify 16^(3/4) × 2⁻².', answer: '2', explanation: '16^(3/4) = (2⁴)^(3/4) = 2³ = 8. Then 8 × 1/4 = 2.'},
      {question: 'Solve 2^(x+1) = 32.', answer: 'x = 4', explanation: '32 = 2⁵, so x + 1 = 5 ⇒ x = 4.'},
    ],
  },
  {
    id: 'ss1-math-3',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'mathematics',
    order: 3,
    title: 'Logarithms',
    summary: 'Connecting logarithms to indices, laws of logarithms, and using log tables for multiplication, division, and powers.',
    readMinutes: 12,
    definitions: [
      {term: 'Logarithm', meaning: 'The power to which a base must be raised to obtain a given number: if aˣ = N, then logₐ N = x.'},
      {term: 'Characteristic', meaning: 'The integer part of a base-10 logarithm (found from standard form exponent).'},
      {term: 'Mantissa', meaning: 'The positive decimal part of a base-10 logarithm (read from four-figure tables).'},
    ],
    formulas: [
      {label: 'Product Rule', expression: 'log(MN) = log M + log N'},
      {label: 'Quotient Rule', expression: 'log(M/N) = log M − log N'},
      {label: 'Power Rule', expression: 'log(Mᵏ) = k · log M'},
      {label: 'Special Values', expression: 'logₐ a = 1,   logₐ 1 = 0'},
    ],
    notes: [
      'Logarithms convert hard multiplication into addition and division into subtraction—crucial for WAEC Paper 2 table questions.',
      'For a number less than 1 such as 0.025 = 2.5 × 10⁻², the characteristic is written in bar notation as 2̄ (bar 2), meaning −2 plus a positive mantissa.',
      'Always keep bar notation straight: 2̄.3979 means −2 + 0.3979, NOT −2.3979.',
    ],
    workedExamples: [
      {
        problem: 'Evaluate log₂ 32 + log₂ 4 − log₂ 8.',
        steps: [
          'Combine using product and quotient rules: log₂ ((32 × 4) / 8).',
          'Simplify inside: 128 / 8 = 16.',
          'Since 2⁴ = 16, log₂ 16 = 4.',
        ],
        answer: '4',
      },
      {
        problem: 'Find x if log₁₀ (x + 2) = 2.',
        steps: [
          'Convert from logarithmic form to index form: x + 2 = 10².',
          'Evaluate 10² = 100.',
          'Subtract 2: x = 98.',
        ],
        answer: 'x = 98',
      },
    ],
    diagram: {
      title: 'Index ↔ Logarithm Conversion Loop',
      ascii: `  Index form:     base^power = number      e.g.  10³ = 1000
                     |    |      |
                     v    |      v
  Log form:     log_base(number) = power   e.g.  log₁₀(1000) = 3`,
      description: 'The base stays the base; the answer in index form moves inside the logarithm, and the exponent becomes the result.',
    },
    practiceQuestions: [
      {question: 'Simplify log₃ 27 − log₃ 3.', answer: '2', explanation: 'log₃(27/3) = log₃ 9 = 2.'},
      {question: 'State the characteristic of 0.00418.', answer: '3̄ (or −3)', explanation: '0.00418 = 4.18 × 10⁻³, so characteristic is bar 3.'},
      {question: 'Solve logₓ 25 = 2.', answer: 'x = 5', explanation: 'x² = 25 and base x > 0 ⇒ x = 5.'},
    ],
  },
  // ===================== SS1 SECOND TERM =====================
  {
    id: 'ss1-math-4',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 4,
    title: 'Sets and Venn Diagrams',
    summary: 'Set notation, types of sets, union, intersection, complement, and solving 2-set and 3-set word problems.',
    readMinutes: 11,
    definitions: [
      {term: 'Universal Set (𝒰 or ε)', meaning: 'The complete set containing all elements under consideration.'},
      {term: 'Intersection (A ∩ B)', meaning: 'Elements belonging to BOTH set A and set B.'},
      {term: 'Union (A ∪ B)', meaning: 'Elements belonging to A, or B, or both.'},
      {term: 'Complement (A′)', meaning: 'Elements in the universal set that are NOT in set A.'},
    ],
    formulas: [
      {label: 'Two-Set Cardinality', expression: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)'},
      {label: 'Universal Total', expression: 'n(ε) = n(A ∪ B) + n((A ∪ B)′)'},
    ],
    notes: [
      'When drawing a Venn diagram for word problems, ALWAYS fill the innermost intersection first (e.g., A ∩ B or A ∩ B ∩ C).',
      'Then subtract the overlap from each individual set total to find "only A" and "only B".',
      'Check that the sum of all disjoint regions inside the rectangle equals the total number of people or items n(ε).',
    ],
    workedExamples: [
      {
        problem: 'In a class of 40 SS1 students, 25 study Physics, 20 study Chemistry, and 5 study neither. How many study both?',
        steps: [
          'Let x = number studying both Physics and Chemistry.',
          'Physics only = 25 − x; Chemistry only = 20 − x; Neither = 5.',
          'Total: (25 − x) + x + (20 − x) + 5 = 40 ⇒ 50 − x = 40 ⇒ x = 10.',
        ],
        answer: '10 students',
      },
    ],
    diagram: {
      title: 'Two-Set Venn Diagram Regions',
      ascii: `┌─────────────────────────────────┐ ε
│    ┌──────────┐                 │
│    │  A only ┌┼──────────┐      │
│    │         │x│ B only  │      │
│    └─────────┼┘          │      │
│              └───────────┘      │
│        neither: n((A∪B)′)       │
└─────────────────────────────────┘`,
      description: 'The overlapping center x represents A ∩ B. Subtract x from n(A) and n(B) to label the non-overlapping crescent regions.',
    },
    practiceQuestions: [
      {question: 'If A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, find A ∩ B.', answer: '{3, 4}', explanation: 'Elements common to both A and B are 3 and 4.'},
      {question: 'If n(A)=18, n(B)=12, n(A∩B)=5, find n(A∪B).', answer: '25', explanation: '18 + 12 − 5 = 25.'},
      {question: 'What is the complement of an empty set ∅?', answer: 'The universal set ε', explanation: 'Every element in ε is not in ∅.'},
    ],
  },
  {
    id: 'ss1-math-5',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 5,
    title: 'Quadratic Equations',
    summary: 'Factorization, completing the square, quadratic formula, and constructing equations from roots.',
    readMinutes: 12,
    definitions: [
      {term: 'Quadratic Equation', meaning: 'A polynomial equation of degree 2 written in standard form ax² + bx + c = 0 where a ≠ 0.'},
      {term: 'Roots of an Equation', meaning: 'The values of x that satisfy the equation and make the left-hand side equal zero.'},
    ],
    formulas: [
      {label: 'Quadratic Formula', expression: 'x = [−b ± √(b² − 4ac)] / (2a)'},
      {label: 'From Roots α and β', expression: 'x² − (α + β)x + αβ = 0'},
      {label: 'Sum & Product of Roots', expression: 'α + β = −b/a,   αβ = c/a'},
    ],
    notes: [
      'Always rearrange a quadratic equation so that one side equals 0 before factoring or applying the quadratic formula.',
      'The expression D = b² − 4ac is called the discriminant: if D > 0 there are two distinct real roots; D = 0 gives equal roots; D < 0 gives no real roots.',
      'Check word problems carefully—reject negative roots when solving for length, time, or age.',
    ],
    workedExamples: [
      {
        problem: 'Solve 2x² − 5x − 3 = 0 by factorization.',
        steps: [
          'Find two numbers whose product is a·c = 2 × (−3) = −6 and sum is b = −5: they are −6 and +1.',
          'Split the middle term: 2x² − 6x + x − 3 = 0.',
          'Factor by grouping: 2x(x − 3) + 1(x − 3) = 0 ⇒ (2x + 1)(x − 3) = 0.',
          'Set each factor to zero: x = −1/2 or x = 3.',
        ],
        answer: 'x = −1/2 or x = 3',
      },
    ],
    diagram: {
      title: 'Parabola Crossing the x-Axis',
      ascii: `     y
     |  \\           /
     |   \\         /
-----+----*-------*----> x
     |   α        β
     |     \\_____/  (vertex / minimum)`,
      description: 'The roots α and β are the x-intercepts where y = 0. When a > 0, the parabola opens upward like a cup.',
    },
    practiceQuestions: [
      {question: 'Find the roots of x² − 7x + 12 = 0.', answer: 'x = 3 or x = 4', explanation: '(x − 3)(x − 4) = 0.'},
      {question: 'Form the quadratic equation whose roots are −2 and 5.', answer: 'x² − 3x − 10 = 0', explanation: 'Sum = 3, product = −10 ⇒ x² − 3x − 10 = 0.'},
      {question: 'Find the value of k for equal roots in x² + 6x + k = 0.', answer: 'k = 9', explanation: 'b² − 4ac = 0 ⇒ 36 − 4k = 0 ⇒ k = 9.'},
    ],
  },
  {
    id: 'ss1-math-6',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 6,
    title: 'Variation (Direct, Inverse, Joint & Partial)',
    summary: 'Translating proportionality statements into algebraic equations with constants of variation.',
    readMinutes: 10,
    definitions: [
      {term: 'Direct Variation', meaning: 'Two quantities increase or decrease together at a constant ratio: y ∝ x ⇒ y = kx.'},
      {term: 'Inverse Variation', meaning: 'One quantity increases while the other decreases proportionally: y ∝ 1/x ⇒ y = k/x.'},
      {term: 'Partial Variation', meaning: 'A variable equals the sum of a constant part and a varying part: y = a + kx.'},
    ],
    formulas: [
      {label: 'Direct', expression: 'y = kx'},
      {label: 'Inverse', expression: 'y = k / x'},
      {label: 'Joint', expression: 'y = kxz   or   y = kx / z'},
      {label: 'Partial', expression: 'y = c + kx (two constants, solve simultaneously)'},
    ],
    notes: [
      'Every variation problem follows three crisp steps: (1) Replace ∝ with "= k", (2) Substitute given values to find k, (3) Rewrite the law and solve for the unknown.',
      'Partial variation often models real-life Nigerian transport fares or NEPA/electricity bills: a fixed standing charge plus a charge per unit used.',
    ],
    workedExamples: [
      {
        problem: 'If y varies inversely as x² and y = 4 when x = 3, find y when x = 6.',
        steps: [
          'Write the equation: y = k / x².',
          'Substitute y = 4, x = 3: 4 = k / 9 ⇒ k = 36.',
          'Law: y = 36 / x².',
          'When x = 6: y = 36 / 36 = 1.',
        ],
        answer: 'y = 1',
      },
    ],
    diagram: {
      title: 'Direct vs Inverse Graph Shapes',
      ascii: `Direct (y = kx)          Inverse (y = k/x)
   y                        y
   |      /                 | *
   |    /                   |  *
   |  /                     |    *
   +---------> x            |       * * *
  Straight line              +-------------> x
  through origin             Smooth hyperbola`,
      description: 'Direct variation plots as a straight line passing through (0, 0); inverse variation produces a downward curve approaching both axes.',
    },
    practiceQuestions: [
      {question: 'If y ∝ x and y = 15 when x = 3, find y when x = 8.', answer: '40', explanation: 'k = 15/3 = 5, so y = 5 × 8 = 40.'},
      {question: 'If P is partly constant and partly varies as n, write the connecting equation.', answer: 'P = a + bn', explanation: 'a is the fixed constant; b is the proportionality constant.'},
    ],
  },
  // ===================== SS1 THIRD TERM =====================
  {
    id: 'ss1-math-7',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 7,
    title: 'Mensuration (Length, Area & Volume)',
    summary: 'Arc length, area of sectors and segments, surface area and volume of cylinders, cones, spheres, and pyramids.',
    readMinutes: 12,
    definitions: [
      {term: 'Sector', meaning: 'A pie-slice region of a circle bounded by two radii and an arc.'},
      {term: 'Segment', meaning: 'The region bounded by a chord and its corresponding arc.'},
    ],
    formulas: [
      {label: 'Arc Length', expression: 'l = (θ / 360°) × 2πr'},
      {label: 'Area of Sector', expression: 'A = (θ / 360°) × πr²'},
      {label: 'Curved Surface Area of Cone', expression: 'A = πrl,  where l = √(r² + h²)'},
      {label: 'Volume of Cone / Pyramid', expression: 'V = (1/3) × Base Area × h'},
      {label: 'Volume of Sphere', expression: 'V = (4/3)πr³,   TSA = 4πr²'},
    ],
    notes: [
      'Always read whether WAEC specifies π = 22/7 or π = 3.142, and keep all lengths in the same unit (cm or m) before calculating.',
      'When a sector is folded to form a cone, the arc length becomes the circumference of the cone base (2πR), and the sector radius becomes the cone slant height (l).',
    ],
    workedExamples: [
      {
        problem: 'Find the area of a sector of radius 7 cm and angle 120° (take π = 22/7).',
        steps: [
          'Formula: A = (θ/360) × πr².',
          'Substitute: A = (120/360) × (22/7) × 7 × 7.',
          'Simplify: (1/3) × 154 = 51.33 cm².',
        ],
        answer: '51.33 cm² (or 51 1/3 cm²)',
      },
    ],
    diagram: {
      title: 'Circle Sector Anatomy',
      ascii: `         ..---..
      .'    r   /'.
     /         /   \\
    |    O    / θ   |  <-- Arc length l = (θ/360)·2πr
     \\       *-----/
      '.         .'
         ''---''`,
      description: 'Angle θ sits at the center O between two radii of length r. Sector area is proportional to the fraction θ/360 of the full circle.',
    },
    practiceQuestions: [
      {question: 'Find the volume of a cylinder of radius 7 cm and height 10 cm (π = 22/7).', answer: '1,540 cm³', explanation: 'V = πr²h = (22/7) × 49 × 10 = 1540 cm³.'},
      {question: 'A cone has base radius 3 cm and height 4 cm. Find its slant height l.', answer: '5 cm', explanation: 'l = √(3² + 4²) = √25 = 5 cm.'},
    ],
  },
  {
    id: 'ss1-math-8',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 8,
    title: 'Trigonometric Ratios',
    summary: 'SOH CAH TOA ratios, special angles (30°, 45°, 60°), complementary angles, and angles of elevation and depression.',
    readMinutes: 12,
    definitions: [
      {term: 'Angle of Elevation', meaning: 'The upward angle between the horizontal line of sight and an object above the observer.'},
      {term: 'Angle of Depression', meaning: 'The downward angle between the horizontal line of sight and an object below the observer.'},
    ],
    formulas: [
      {label: 'Basic Ratios', expression: 'sin θ = Opp/Hyp,   cos θ = Adj/Hyp,   tan θ = Opp/Adj'},
      {label: 'Quotient Identity', expression: 'tan θ = sin θ / cos θ'},
      {label: 'Pythagorean Identity', expression: 'sin²θ + cos²θ = 1'},
      {label: 'Complementary Rule', expression: 'sin θ = cos(90° − θ)'},
    ],
    notes: [
      'Special angle values to memorize for WAEC Paper 1: sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1, sin 60° = √3/2, cos 30° = √3/2.',
      'Angle of depression from the top of a building equals the angle of elevation from the ground object (alternate interior angles between parallel horizontals).',
    ],
    workedExamples: [
      {
        problem: 'A ladder 10 m long leans against a vertical wall making an angle of 60° with the horizontal ground. How high up the wall does it reach?',
        steps: [
          'Hypotenuse = 10 m; vertical height h is opposite to 60°.',
          'Use sine: sin 60° = h / 10.',
          'h = 10 × (√3 / 2) = 5√3 ≈ 8.66 m.',
        ],
        answer: '5√3 m (≈ 8.66 m)',
      },
    ],
    diagram: {
      title: 'Right-Angled Triangle Reference',
      ascii: `         /|
        / |
  Hyp  /  | Opp (opposite to θ)
      /   |
     /θ___|
      Adj (adjacent to θ)`,
      description: 'The hypotenuse is always opposite the right angle. Always identify the reference angle θ before labelling Opposite and Adjacent.',
    },
    practiceQuestions: [
      {question: 'If sin θ = 3/5 and θ is acute, find tan θ.', answer: '3/4', explanation: 'Adj = √(5² − 3²) = 4, so tan θ = Opp/Adj = 3/4.'},
      {question: 'Find the value of tan 45° + sin 30°.', answer: '1.5 (or 3/2)', explanation: '1 + 0.5 = 1.5.'},
    ],
  },
  {
    id: 'ss1-math-9',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 9,
    title: 'Deductive Proofs & Statistics (Introduction)',
    summary: 'Angle properties of parallel lines, triangles, polygons, and collecting/presenting grouped data with mean, median, and mode.',
    readMinutes: 10,
    definitions: [
      {term: 'Polygon', meaning: 'A closed plane shape bounded by three or more straight sides.'},
      {term: 'Mean (x̄)', meaning: 'The arithmetic average calculated as sum of values divided by total number of values.'},
    ],
    formulas: [
      {label: 'Sum of Interior Angles', expression: 'S = (n − 2) × 180°'},
      {label: 'Exterior Angle (Regular Polygon)', expression: 'ext = 360° / n'},
      {label: 'Mean of Frequency Table', expression: 'x̄ = Σfx / Σf'},
    ],
    notes: [
      'Sum of exterior angles of ANY convex polygon is always 360°, regardless of how many sides it has.',
      'In frequency tables, remember the total number of items is Σf (not the number of rows).',
      'Bar charts have equal gaps between bars; histograms have NO gaps because data is continuous.',
    ],
    workedExamples: [
      {
        problem: 'Find the size of each interior angle of a regular octagon (8 sides).',
        steps: [
          'Exterior angle = 360° / 8 = 45°.',
          'Interior angle = 180° − 45° = 135°.',
        ],
        answer: '135°',
      },
    ],
    diagram: {
      title: 'Parallel Lines Transversal Angles',
      ascii: `      /
  ───*──── line 1    a = c (corresponding)
    / b              a = d (alternate interior)
   /                 b + c = 180° (co-interior)
  *─────── line 2
 /`,
      description: 'Corresponding angles form an F-shape, alternate angles form a Z-shape, and co-interior (allied) angles form a U-shape summing to 180°.',
    },
    practiceQuestions: [
      {question: 'How many sides does a regular polygon with exterior angle 40° have?', answer: '9 sides', explanation: 'n = 360 / 40 = 9.'},
      {question: 'Find the median of 8, 3, 12, 5, 7.', answer: '7', explanation: 'Sort first: 3, 5, 7, 8, 12. Middle value is 7.'},
    ],
  },

  // ===================== SS2 FIRST TERM =====================
  {
    id: 'ss2-math-1',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'mathematics',
    order: 1,
    title: 'Approximations, Errors and Logarithms of Numbers < 1',
    summary: 'Significant figures, decimal places, absolute & percentage errors, and bar-notation log arithmetic.',
    readMinutes: 10,
    definitions: [
      {term: 'Percentage Error', meaning: 'Relative error expressed as a percentage of the true (actual) value.'},
      {term: 'Significant Figures', meaning: 'Digits carrying meaning from the first non-zero digit on the left.'},
    ],
    formulas: [
      {label: 'Percentage Error', expression: '(% Error) = (|Measured − True| / True) × 100%'},
    ],
    notes: [
      'Always divide by the TRUE value (not the measured or estimated value) when computing percentage error.',
      'When dividing a bar logarithm like 2̄.4000 by 3, adjust the negative characteristic so it is exactly divisible by 3: rewrite 2̄.4000 as (3̄ + 1.4000) ÷ 3 = 1̄.4667.',
    ],
    workedExamples: [
      {
        problem: 'A student measures a rod of true length 50 cm as 48 cm. Find the percentage error.',
        steps: [
          'Error = |48 − 50| = 2 cm.',
          'Percentage error = (2 / 50) × 100% = 4%.',
        ],
        answer: '4%',
      },
    ],
    diagram: {
      title: 'Dividing Bar Logarithms Safely',
      ascii: `2̄.4000 ÷ 3  -->  Is -2 divisible by 3? NO.
Adjust: add -1 and +1 => 3̄ + 1.4000
Now divide each part by 3:  3̄/3 = 1̄,  1.4000/3 = 0.4667
Result: 1̄.4667`,
      description: 'Never divide a negative characteristic directly if it leaves a remainder; borrow whole units into the positive mantissa first.',
    },
    practiceQuestions: [
      {question: 'Round 0.04876 to 2 significant figures.', answer: '0.049', explanation: 'First two significant digits are 4 and 8; the next digit 7 rounds 8 up to 9.'},
      {question: 'Calculate 1̄.6 ÷ 2.', answer: '1̄.8', explanation: 'Rewrite as (2̄ + 1.6) ÷ 2 = 1̄.8.'},
    ],
  },
  {
    id: 'ss2-math-2',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'mathematics',
    order: 2,
    title: 'Sequences and Series (AP & GP)',
    summary: 'Arithmetic and geometric progressions, nth term, sum of n terms, and sum to infinity.',
    readMinutes: 12,
    definitions: [
      {term: 'Arithmetic Progression (AP)', meaning: 'A sequence where consecutive terms differ by a constant common difference d.'},
      {term: 'Geometric Progression (GP)', meaning: 'A sequence where each term is multiplied by a constant common ratio r.'},
    ],
    formulas: [
      {label: 'AP nth term', expression: 'Tₙ = a + (n − 1)d'},
      {label: 'AP Sum of n terms', expression: 'Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)'},
      {label: 'GP nth term', expression: 'Tₙ = arⁿ⁻¹'},
      {label: 'GP Sum to Infinity (|r| < 1)', expression: 'S∞ = a / (1 − r)'},
    ],
    notes: [
      'Always identify whether a word problem adds a fixed amount (AP) or multiplies by a constant factor/percentage (GP).',
      'For three consecutive AP terms x, y, z: 2y = x + z. For three consecutive GP terms: y² = xz.',
    ],
    workedExamples: [
      {
        problem: 'Find the 10th term and sum of the first 10 terms of 3, 7, 11, 15, ...',
        steps: [
          'This is an AP with a = 3, d = 7 − 3 = 4, n = 10.',
          'T₁₀ = 3 + (10 − 1)(4) = 3 + 36 = 39.',
          'S₁₀ = (10/2)(3 + 39) = 5 × 42 = 210.',
        ],
        answer: 'T₁₀ = 39, S₁₀ = 210',
      },
    ],
    diagram: {
      title: 'AP vs GP Growth Comparison',
      ascii: `AP (+4):   3  ──+4──>  7  ──+4──> 11  ──+4──> 15   (linear)
GP (×2):   3  ──×2──>  6  ──×2──> 12  ──×2──> 24   (exponential)`,
      description: 'In an AP the step is constant addition (d); in a GP the step is constant multiplication (r).',
    },
    practiceQuestions: [
      {question: 'Find the sum to infinity of 8 + 4 + 2 + 1 + ...', answer: '16', explanation: 'a = 8, r = 1/2 ⇒ S∞ = 8 / (1 − 1/2) = 16.'},
      {question: 'Find the 5th term of the GP 2, 6, 18, ...', answer: '162', explanation: 'a = 2, r = 3 ⇒ T₅ = 2 × 3⁴ = 162.'},
    ],
  },
  {
    id: 'ss2-math-3',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'mathematics',
    order: 3,
    title: 'Simultaneous Linear & Quadratic Equations',
    summary: 'Solving one linear and one quadratic equation simultaneously by substitution, plus graphical solutions.',
    readMinutes: 11,
    definitions: [
      {term: 'Simultaneous System', meaning: 'Two equations solved together to find coordinate pairs (x, y) satisfying both equations at once.'},
    ],
    formulas: [
      {label: 'Substitution Strategy', expression: 'Make y (or x) the subject in the linear equation, then plug into the quadratic.'},
    ],
    notes: [
      'A straight line can intersect a parabola or circle at 2 points (two solutions), touch at 1 point (tangent), or miss it completely.',
      'Always write your final answer as paired coordinates (x₁, y₁) and (x₂, y₂) so x and y values are never mixed up.',
    ],
    workedExamples: [
      {
        problem: 'Solve simultaneously: y = x + 1 and x² + y² = 13.',
        steps: [
          'Substitute y = x + 1 into the circle equation: x² + (x + 1)² = 13.',
          'Expand: x² + x² + 2x + 1 = 13 ⇒ 2x² + 2x − 12 = 0 ⇒ x² + x − 6 = 0.',
          'Factor: (x + 3)(x − 2) = 0 ⇒ x = −3 or x = 2.',
          'Find y: when x = −3, y = −2; when x = 2, y = 3.',
        ],
        answer: '(−3, −2) and (2, 3)',
      },
    ],
    diagram: {
      title: 'Line Intersecting a Curve',
      ascii: `        |   /
     \\  |  * (x₂, y₂)
      \\ | /
  -----\\|/------> x
        * (x₁, y₁)
       /`,
      description: 'Each intersection point represents one (x, y) pair that satisfies both equations simultaneously.',
    },
    practiceQuestions: [
      {question: 'Solve y = 2x and y = x² − 3.', answer: '(−1, −2) and (3, 6)', explanation: 'x² − 2x − 3 = 0 ⇒ (x−3)(x+1) = 0.'},
    ],
  },
  // ===================== SS2 SECOND TERM =====================
  {
    id: 'ss2-math-4',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 4,
    title: 'Circle Theorems',
    summary: 'Angle at center vs circumference, cyclic quadrilaterals, angles in the same segment, and alternate segment theorem.',
    readMinutes: 13,
    definitions: [
      {term: 'Cyclic Quadrilateral', meaning: 'A 4-sided figure whose four vertices all lie on the circumference of the same circle.'},
      {term: 'Tangent', meaning: 'A straight line touching a circle at exactly one point and meeting the radius there at 90°.'},
    ],
    formulas: [
      {label: 'Center Angle', expression: 'Angle at center = 2 × Angle at circumference (same arc)'},
      {label: 'Semicircle Angle', expression: 'Angle in a semicircle = 90°'},
      {label: 'Cyclic Quad', expression: 'Opposite angles sum to 180°'},
      {label: 'Radius–Tangent', expression: '∠ between radius and tangent = 90°'},
    ],
    notes: [
      'Always state the exact theorem reason in brackets beside every step in WAEC geometry proofs.',
      'Angles subtended by the same chord or arc at the circumference in the same segment are equal.',
      'Alternate segment theorem: the angle between a tangent and a chord through the point of contact equals the angle in the alternate segment.',
    ],
    workedExamples: [
      {
        problem: 'In a cyclic quadrilateral ABCD, ∠A = (2x + 10)° and ∠C = (x + 20)°. Find x and ∠A.',
        steps: [
          'Opposite angles of a cyclic quadrilateral are supplementary: ∠A + ∠C = 180°.',
          '(2x + 10) + (x + 20) = 180 ⇒ 3x + 30 = 180 ⇒ 3x = 150 ⇒ x = 50°.',
          'Therefore ∠A = 2(50) + 10 = 110°.',
        ],
        answer: 'x = 50°, ∠A = 110°',
      },
    ],
    diagram: {
      title: 'Key Circle Theorem Patterns',
      ascii: `      A                 Angle AOB = 2 × Angle ACB
    /   \\
   |  O  |   (O = center)
   | / \\ |
   B     C`,
      description: 'The reflex or acute central angle subtended by arc BC is always double the angle standing on the remaining circumference.',
    },
    practiceQuestions: [
      {question: 'An arc subtends 140° at the center. What angle does it subtend at the circumference?', answer: '70°', explanation: 'Half the angle at the center.'},
      {question: 'If ∠P = 78° in cyclic quad PQRS, find ∠R.', answer: '102°', explanation: '180° − 78° = 102°.'},
    ],
  },
  {
    id: 'ss2-math-5',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 5,
    title: 'Sine and Cosine Rules',
    summary: 'Solving non-right-angled triangles for missing sides, angles, and area.',
    readMinutes: 11,
    definitions: [
      {term: 'Sine Rule', meaning: 'Relates each side of any triangle to the sine of its opposite angle.'},
      {term: 'Cosine Rule', meaning: 'Generalizes Pythagoras theorem for any triangle with sides a, b, c.'},
    ],
    formulas: [
      {label: 'Sine Rule', expression: 'a / sin A = b / sin B = c / sin C'},
      {label: 'Cosine Rule (Side)', expression: 'a² = b² + c² − 2bc cos A'},
      {label: 'Cosine Rule (Angle)', expression: 'cos A = (b² + c² − a²) / (2bc)'},
      {label: 'Area of Triangle', expression: 'Area = (1/2)bc sin A'},
    ],
    notes: [
      'Use the Sine Rule when you know an angle and its opposite side (AAS or SSA).',
      'Use the Cosine Rule when you know two sides and the included angle (SAS), or all three sides (SSS).',
    ],
    workedExamples: [
      {
        problem: 'In triangle ABC, b = 6 cm, c = 8 cm, and ∠A = 60°. Find side a.',
        steps: [
          'Two sides and included angle → use Cosine Rule.',
          'a² = 6² + 8² − 2(6)(8) cos 60°.',
          'a² = 36 + 64 − 96(0.5) = 100 − 48 = 52.',
          'a = √52 ≈ 7.21 cm.',
        ],
        answer: '7.21 cm',
      },
    ],
    diagram: {
      title: 'Standard Triangle Labelling',
      ascii: `         A
        / \\
     c /   \\ b
      /     \\
     B───────C
         a`,
      description: 'Side a is always opposite vertex A; side b opposite B; side c opposite C.',
    },
    practiceQuestions: [
      {question: 'Find the area of ΔABC with b = 10 cm, c = 12 cm, ∠A = 30°.', answer: '30 cm²', explanation: '1/2 × 10 × 12 × sin 30° = 60 × 0.5 = 30 cm².'},
    ],
  },
  {
    id: 'ss2-math-6',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 6,
    title: 'Bearings and Distances',
    summary: 'Three-figure bearings from North clockwise and solving navigation problems using trigonometry.',
    readMinutes: 11,
    definitions: [
      {term: 'Three-Figure Bearing', meaning: 'Direction measured clockwise from North (000°) using three digits, e.g., East is 090°, South is 180°.'},
    ],
    formulas: [
      {label: 'Back Bearing Rule', expression: 'If bearing < 180°, add 180°. If ≥ 180°, subtract 180°.'},
    ],
    notes: [
      'Always sketch a fresh North arrow at every turning point before measuring the next bearing.',
      'All North arrows are parallel, so alternate and co-interior angle rules link bearings across towns.',
    ],
    workedExamples: [
      {
        problem: 'If the bearing of Kano from Abuja is 040°, find the bearing of Abuja from Kano.',
        steps: [
          'Bearing is 040°, which is less than 180°.',
          'Add 180°: 040° + 180° = 220°.',
        ],
        answer: '220°',
      },
    ],
    diagram: {
      title: 'Compass & Three-Figure Bearings',
      ascii: `       N (000°)
         |
W (270°)─+─E (090°)
         |
       S (180°)`,
      description: 'Measure clockwise starting from North. Always include leading zeros below 100° (e.g. 045°, not 45°).',
    },
    practiceQuestions: [
      {question: 'Convert South-West (SW) to a three-figure bearing.', answer: '225°', explanation: '180° + 45° = 225°.'},
    ],
  },
  // ===================== SS2 THIRD TERM =====================
  {
    id: 'ss2-math-7',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 7,
    title: 'Linear Inequalities',
    summary: 'Solving one-variable and two-variable inequalities, number lines, and shading feasible regions.',
    readMinutes: 10,
    definitions: [
      {term: 'Linear Inequality', meaning: 'A statement comparing two linear expressions using <, >, ≤, or ≥.'},
    ],
    formulas: [
      {label: 'Sign Flip Rule', expression: 'Multiplying or dividing by a negative number REVERSES the inequality sign.'},
    ],
    notes: [
      'Use an open circle (○) or dashed boundary line for strict inequalities (<, >). Use a solid circle (●) or solid line for ≤ and ≥.',
      'To shade the correct side of a line, test the origin (0, 0) if the line does not pass through it.',
    ],
    workedExamples: [
      {
        problem: 'Solve 5 − 2x ≥ 11.',
        steps: [
          'Subtract 5: −2x ≥ 6.',
          'Divide by −2 and REVERSE the sign: x ≤ −3.',
        ],
        answer: 'x ≤ −3',
      },
    ],
    diagram: {
      title: 'Number Line Representation of x ≤ −3',
      ascii: `<======●──────────────────>
      −3    0    2    4`,
      description: 'The solid dot at −3 includes −3; the bold arrow left covers all smaller real numbers.',
    },
    practiceQuestions: [
      {question: 'Solve 3x − 4 < 8.', answer: 'x < 4', explanation: '3x < 12 ⇒ x < 4.'},
    ],
  },
  {
    id: 'ss2-math-8',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 8,
    title: 'Statistics: Cumulative Frequency & Ogive',
    summary: 'Grouped frequency tables, cumulative frequency curve (ogive), median, quartiles, and percentiles.',
    readMinutes: 11,
    definitions: [
      {term: 'Ogive', meaning: 'A smooth S-shaped graph plotting cumulative frequency against upper class boundaries.'},
      {term: 'Interquartile Range (IQR)', meaning: 'Difference between upper quartile (Q₃) and lower quartile (Q₁): measures spread of the middle 50%.'},
    ],
    formulas: [
      {label: 'Quartile Positions', expression: 'Q₁ at N/4,   Median (Q₂) at N/2,   Q₃ at 3N/4'},
      {label: 'Semi-Interquartile Range', expression: 'SIQR = (Q₃ − Q₁) / 2'},
    ],
    notes: [
      'Always plot cumulative frequency against the UPPER class boundary (e.g., for class 20–29, upper boundary is 29.5).',
      'Start the ogive curve on the x-axis at the lower boundary of the first class (with cumulative frequency 0).',
    ],
    workedExamples: [
      {
        problem: 'In an ogive of N = 80 students, Q₁ = 42 and Q₃ = 68. Find the semi-interquartile range.',
        steps: [
          'IQR = Q₃ − Q₁ = 68 − 42 = 26.',
          'SIQR = 26 / 2 = 13.',
        ],
        answer: '13',
      },
    ],
    diagram: {
      title: 'Ogive (Cumulative Frequency Curve)',
      ascii: `CF ^
 N |             .──*
   |          .─'
N/2| - - - .─'  (drop down to Median)
   |    .─'
 0 *──'───────────────> Upper Class Boundary`,
      description: 'Read horizontally from N/4, N/2, and 3N/4 to the curve, then vertically down to read Q₁, Median, and Q₃.',
    },
    practiceQuestions: [
      {question: 'For N = 60, at what cumulative frequency position is the 3rd quartile Q₃?', answer: '45', explanation: '(3/4) × 60 = 45.'},
    ],
  },
  {
    id: 'ss2-math-9',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 9,
    title: 'Probability',
    summary: 'Theoretical and experimental probability, mutually exclusive and independent events, tree diagrams.',
    readMinutes: 10,
    definitions: [
      {term: 'Probability', meaning: 'Measure of the chance of an event occurring, ranging from 0 (impossible) to 1 (certain).'},
      {term: 'Mutually Exclusive', meaning: 'Events that cannot happen at the same time (e.g. head and tail in one coin toss).'},
    ],
    formulas: [
      {label: 'Basic Probability', expression: 'P(E) = Number of favorable outcomes / Total outcomes'},
      {label: 'Complement', expression: 'P(not E) = 1 − P(E)'},
      {label: 'OR (Mutually Exclusive)', expression: 'P(A or B) = P(A) + P(B)'},
      {label: 'AND (Independent)', expression: 'P(A and B) = P(A) × P(B)'},
    ],
    notes: [
      'Remember: "without replacement" changes the total remaining items for the second pick!',
      'In a probability tree diagram, branches from the same point must always sum to 1.',
    ],
    workedExamples: [
      {
        problem: 'A bag has 3 red and 5 blue balls. Two are drawn without replacement. Find the probability both are red.',
        steps: [
          'First red: 3 / 8.',
          'Second red (2 left out of 7): 2 / 7.',
          'Multiply: (3/8) × (2/7) = 6/56 = 3/28.',
        ],
        answer: '3/28',
      },
    ],
    diagram: {
      title: 'Two-Draw Probability Tree',
      ascii: `        ┌─(2/7)─ R  => 6/56
  ─(3/8)─ R
        └─(5/7)─ B  => 15/56`,
      description: 'Multiply probabilities along a branch for AND events; add final branch outcomes for OR events.',
    },
    practiceQuestions: [
      {question: 'Find the probability of getting an even number on a fair die.', answer: '1/2', explanation: 'Even outcomes {2,4,6} = 3 out of 6.'},
    ],
  },

  // ===================== SS3 FIRST TERM =====================
  {
    id: 'ss3-math-1',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'mathematics',
    order: 1,
    title: 'Surds',
    summary: 'Simplifying square roots of non-squares, arithmetic with surds, conjugates, and rationalizing denominators.',
    readMinutes: 10,
    definitions: [
      {term: 'Surd', meaning: 'An irrational root of a rational number that cannot be simplified exactly to a terminating or repeating decimal.'},
      {term: 'Conjugate', meaning: 'For (a + √b), its conjugate is (a − √b); their product is rational (a² − b).'},
    ],
    formulas: [
      {label: 'Product & Quotient', expression: '√(ab) = √a · √b,   √(a/b) = √a / √b'},
      {label: 'Rationalization', expression: '1 / (a + √b) = (a − √b) / (a² − b)'},
    ],
    notes: [
      'Always pull out the largest perfect square factor (4, 9, 16, 25, 36, 49, ...).',
      'Only like surds (same number under the root) can be added or subtracted directly.',
    ],
    workedExamples: [
      {
        problem: 'Rationalize 6 / (√5 − √2).',
        steps: [
          'Multiply numerator and denominator by conjugate (√5 + √2).',
          'Denominator: (√5)² − (√2)² = 5 − 2 = 3.',
          'Result: 6(√5 + √2) / 3 = 2(√5 + √2).',
        ],
        answer: '2(√5 + √2)',
      },
    ],
    diagram: {
      title: 'Factor Tree for Simplifying √72',
      ascii: `      √72
     /   \\
   √36 × √2  =  6√2`,
      description: 'Splitting out the largest perfect square (36) leaves the smallest irreducible surd (√2).',
    },
    practiceQuestions: [
      {question: 'Simplify √50 + √18 − √8.', answer: '6√2', explanation: '5√2 + 3√2 − 2√2 = 6√2.'},
    ],
  },
  {
    id: 'ss3-math-2',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'mathematics',
    order: 2,
    title: 'Matrices and Determinants',
    summary: 'Matrix addition, subtraction, multiplication, 2×2 determinants, singular matrices, and inverses.',
    readMinutes: 11,
    definitions: [
      {term: 'Matrix', meaning: 'A rectangular array of numbers arranged in rows and columns.'},
      {term: 'Singular Matrix', meaning: 'A square matrix whose determinant equals 0 (it has no inverse).'},
    ],
    formulas: [
      {label: '2×2 Determinant', expression: 'det([[a,b],[c,d]]) = ad − bc'},
      {label: '2×2 Inverse', expression: 'A⁻¹ = [1 / (ad − bc)] · [[d, −b], [−c, a]]'},
    ],
    notes: [
      'Matrix multiplication is NOT commutative: AB ≠ BA in general.',
      'For AB to be defined, the number of columns in A must equal the number of rows in B.',
    ],
    workedExamples: [
      {
        problem: 'Find the determinant of [[4, 3], [2, 5]].',
        steps: [
          'Apply ad − bc = (4)(5) − (3)(2).',
          '= 20 − 6 = 14.',
        ],
        answer: '14',
      },
    ],
    diagram: {
      title: '2×2 Determinant Cross-Product',
      ascii: `  [ a   b ]   Main diagonal:    a × d (+)
  [ c   d ]   Anti-diagonal:    b × c (−)`,
      description: 'Subtract the anti-diagonal product from the main diagonal product.',
    },
    practiceQuestions: [
      {question: 'Find x if [[x, 4], [3, 2]] is singular.', answer: 'x = 6', explanation: '2x − 12 = 0 ⇒ x = 6.'},
    ],
  },
  {
    id: 'ss3-math-3',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'mathematics',
    order: 3,
    title: 'Coordinate Geometry',
    summary: 'Distance between two points, midpoint, gradient, parallel & perpendicular lines, and straight-line equations.',
    readMinutes: 11,
    definitions: [
      {term: 'Gradient (Slope m)', meaning: 'Measure of steepness of a line: vertical rise divided by horizontal run.'},
    ],
    formulas: [
      {label: 'Distance', expression: 'd = √[(x₂ − x₁)² + (y₂ − y₁)²]'},
      {label: 'Midpoint', expression: 'M = ((x₁ + x₂)/2,  (y₁ + y₂)/2)'},
      {label: 'Gradient', expression: 'm = (y₂ − y₁) / (x₂ − x₁)'},
      {label: 'Perpendicular Lines', expression: 'm₁ · m₂ = −1'},
    ],
    notes: [
      'Parallel lines have equal gradients (m₁ = m₂).',
      'Straight line equation: y = mx + c, or point-slope form y − y₁ = m(x − x₁).',
    ],
    workedExamples: [
      {
        problem: 'Find the equation of the line passing through (2, 3) and (4, 7).',
        steps: [
          'Gradient m = (7 − 3)/(4 − 2) = 4/2 = 2.',
          'Substitute (2, 3): y − 3 = 2(x − 2) ⇒ y = 2x − 1.',
        ],
        answer: 'y = 2x − 1',
      },
    ],
    diagram: {
      title: 'Rise Over Run Triangle',
      ascii: `        • (x₂, y₂)
       /|
      / | rise = y₂ − y₁
     /  |
    •───┘
(x₁,y₁)  run = x₂ − x₁`,
      description: 'Gradient equals rise/run; distance is the hypotenuse by Pythagoras theorem.',
    },
    practiceQuestions: [
      {question: 'Find the midpoint of A(−2, 4) and B(6, 10).', answer: '(2, 7)', explanation: '((−2+6)/2, (4+10)/2) = (2, 7).'},
    ],
  },
  // ===================== SS3 SECOND TERM =====================
  {
    id: 'ss3-math-4',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 4,
    title: 'Differentiation (Calculus I)',
    summary: 'Derivatives of polynomials, gradient of a curve at a point, stationary points, and velocity/acceleration.',
    readMinutes: 12,
    definitions: [
      {term: 'Derivative (dy/dx)', meaning: 'Instantaneous rate of change of y with respect to x; the gradient of the tangent line.'},
      {term: 'Stationary Point', meaning: 'A point on a curve where dy/dx = 0 (local maximum, minimum, or inflexion).'},
    ],
    formulas: [
      {label: 'Power Rule', expression: 'd/dx (axⁿ) = anxⁿ⁻¹'},
      {label: 'Constant Rule', expression: 'd/dx (c) = 0'},
      {label: 'Minimum / Maximum Test', expression: 'd²y/dx² > 0 ⇒ Minimum;  d²y/dx² < 0 ⇒ Maximum'},
    ],
    notes: [
      'Multiply the coefficient by the power, then reduce the power by 1.',
      'In kinematics, velocity v = ds/dt and acceleration a = dv/dt = d²s/dt².',
    ],
    workedExamples: [
      {
        problem: 'Differentiate y = 3x³ − 4x² + 5x − 7 and find the gradient at x = 1.',
        steps: [
          'dy/dx = 9x² − 8x + 5.',
          'At x = 1: dy/dx = 9(1) − 8(1) + 5 = 6.',
        ],
        answer: 'dy/dx = 9x² − 8x + 5; gradient = 6',
      },
    ],
    diagram: {
      title: 'Tangent Gradient at Turning Point',
      ascii: `      ___  dy/dx = 0 (maximum)
    /     \\
   /       \\
  +  >0     -  <0`,
      description: 'Slope switches from positive to zero to negative across a local maximum turning point.',
    },
    practiceQuestions: [
      {question: 'Find the turning point of y = x² − 6x + 5.', answer: '(3, −4)', explanation: 'dy/dx = 2x − 6 = 0 ⇒ x = 3; y = 9 − 18 + 5 = −4.'},
    ],
  },
  {
    id: 'ss3-math-5',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 5,
    title: 'Integration (Calculus II)',
    summary: 'Reverse differentiation, indefinite integrals with constant C, definite integrals, and area under a curve.',
    readMinutes: 11,
    definitions: [
      {term: 'Integration', meaning: 'The reverse process of differentiation used to recover original functions and calculate areas under curves.'},
    ],
    formulas: [
      {label: 'Power Rule', expression: '∫ axⁿ dx = [a xⁿ⁺¹ / (n + 1)] + C   (n ≠ −1)'},
      {label: 'Definite Integral', expression: '∫[a to b] f(x)dx = F(b) − F(a)'},
    ],
    notes: [
      'Always include the constant of integration + C for indefinite integrals.',
      'Definite integrals give numerical area values (no + C needed because C cancels out).',
    ],
    workedExamples: [
      {
        problem: 'Evaluate ∫₁³ (2x + 1) dx.',
        steps: [
          'Integrate: [x² + x] from 1 to 3.',
          'Upper limit (3): 3² + 3 = 12.',
          'Lower limit (1): 1² + 1 = 2.',
          'Subtract: 12 − 2 = 10.',
        ],
        answer: '10',
      },
    ],
    diagram: {
      title: 'Area Under Curve y = f(x)',
      ascii: ` y ^       /
   |    /█|
   |  /███|   Shaded area = ∫[a→b] y dx
   +──a───b──> x`,
      description: 'The definite integral adds infinitely thin vertical rectangles between x = a and x = b.',
    },
    practiceQuestions: [
      {question: 'Find ∫ 6x² dx.', answer: '2x³ + C', explanation: '6x³/3 + C = 2x³ + C.'},
    ],
  },
  {
    id: 'ss3-math-6',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 6,
    title: 'Arithmetic of Finance',
    summary: 'Simple interest, compound interest, depreciation, inflation, hire purchase, and Nigerian income tax basics.',
    readMinutes: 10,
    definitions: [
      {term: 'Compound Interest', meaning: 'Interest calculated on both the initial principal and the accumulated interest from previous periods.'},
      {term: 'Depreciation', meaning: 'Loss in value of an asset (such as a car or generator) over time.'},
    ],
    formulas: [
      {label: 'Simple Interest', expression: 'I = (P × R × T) / 100'},
      {label: 'Compound Amount', expression: 'A = P(1 + R/100)ⁿ'},
      {label: 'Depreciation', expression: 'V = P(1 − R/100)ⁿ'},
    ],
    notes: [
      'Compound Interest (CI) = Amount (A) − Principal (P).',
      'Always read whether rate R is per annum and time T is in years or months.',
    ],
    workedExamples: [
      {
        problem: 'Find the compound amount on ₦100,000 invested at 10% per annum for 2 years.',
        steps: [
          'A = 100,000 × (1 + 10/100)² = 100,000 × (1.1)².',
          'A = 100,000 × 1.21 = ₦121,000.',
        ],
        answer: '₦121,000 (Interest = ₦21,000)',
      },
    ],
    diagram: {
      title: 'Compound Growth Year by Year',
      ascii: `Start: ₦100,000 ──(+10%)──> Yr 1: ₦110,000 ──(+10%)──> Yr 2: ₦121,000`,
      description: 'Year 2 interest is earned on ₦110,000, not just the original ₦100,000.',
    },
    practiceQuestions: [
      {question: 'Calculate simple interest on ₦50,000 at 6% for 3 years.', answer: '₦9,000', explanation: '(50000 × 6 × 3) / 100 = 9000.'},
    ],
  },
  // ===================== SS3 THIRD TERM =====================
  {
    id: 'ss3-math-7',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 7,
    title: 'Longitude and Latitude',
    summary: 'Great circles, small circles, angular differences, and calculating distances on the Earth’s surface in km.',
    readMinutes: 12,
    definitions: [
      {term: 'Great Circle', meaning: 'A circle on the Earth’s surface whose center is the Earth’s center (Equator & all lines of longitude).'},
      {term: 'Small Circle', meaning: 'A parallel of latitude other than the Equator; radius is r = R cos α.'},
    ],
    formulas: [
      {label: 'Distance Along Meridian / Equator', expression: 'd = (θ / 360°) × 2πR   (R ≈ 6400 km)'},
      {label: 'Distance Along Latitude α', expression: 'd = (θ / 360°) × 2πR cos α'},
    ],
    notes: [
      'Same hemisphere (both N/N or E/E): subtract angles. Opposite hemispheres (N/S or E/W): add angles.',
      'Nigerian cities like Lagos (~6.5°N, 3.4°E) and Abuja (~9.1°N, 7.4°E) are in the Northern & Eastern hemispheres.',
    ],
    workedExamples: [
      {
        problem: 'Find the distance between A(20°N, 10°E) and B(40°S, 10°E) along the meridian (R = 6400 km, π = 22/7).',
        steps: [
          'Opposite hemispheres (N and S): θ = 20° + 40° = 60°.',
          'd = (60/360) × 2 × (22/7) × 6400.',
          'd ≈ 6,704.8 km.',
        ],
        answer: '6,705 km (nearest km)',
      },
    ],
    diagram: {
      title: 'Earth Latitude Radius Relationship',
      ascii: `         N
      .-'r'-.  <-- small circle at latitude α (r = R cos α)
     /   |   \\
    |────┼────| Equator (radius R = 6400 km)
     \\   |   /
      '-._.-'
         S`,
      description: 'As latitude α increases toward the poles, the circle shrinks by cos α.',
    },
    practiceQuestions: [
      {question: 'Find the angular difference between 35°E and 15°W.', answer: '50°', explanation: 'Opposite hemispheres: 35° + 15° = 50°.'},
    ],
  },
  {
    id: 'ss3-math-8',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 8,
    title: 'Modular Arithmetic',
    summary: 'Clock arithmetic, reducing integers modulo m, addition/multiplication tables, and simple modular equations.',
    readMinutes: 9,
    definitions: [
      {term: 'Modulo m (mod m)', meaning: 'The non-negative remainder left after dividing an integer by a positive modulus m.'},
    ],
    formulas: [
      {label: 'Congruence', expression: 'a ≡ b (mod m) means m divides (a − b)'},
    ],
    notes: [
      'A 12-hour wall clock works in mod 12: 9 o’clock plus 5 hours = 14 ≡ 2 (mod 12).',
      'Always express your final answer in mod m as one of the residues {0, 1, 2, ..., m − 1}.',
    ],
    workedExamples: [
      {
        problem: 'Evaluate 7 × 8 (mod 5).',
        steps: [
          '7 × 8 = 56.',
          'Divide 56 by 5: 56 = 11 × 5 + 1.',
          'Remainder is 1.',
        ],
        answer: '1 (mod 5)',
      },
    ],
    diagram: {
      title: 'Mod 5 Remainder Cycle',
      ascii: `      0
   4     1
     3 2
  Count clockwise: 6 → 1, 7 → 2, 10 → 0`,
      description: 'Numbers wrap back to 0 every time they complete a full circle of size m.',
    },
    practiceQuestions: [
      {question: 'Solve x + 4 ≡ 2 (mod 7).', answer: 'x = 5 (mod 7)', explanation: '5 + 4 = 9 ≡ 2 (mod 7).'},
    ],
  },
  {
    id: 'ss3-math-9',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 9,
    title: 'Logical Reasoning & Measures of Dispersion',
    summary: 'Truth tables, negation, implication, plus variance and standard deviation for WAEC final review.',
    readMinutes: 10,
    definitions: [
      {term: 'Standard Deviation (σ)', meaning: 'Square root of variance; measures how tightly data values cluster around the mean.'},
      {term: 'Biconditional (p ↔ q)', meaning: 'True only when both statements p and q share the exact same truth value.'},
    ],
    formulas: [
      {label: 'Variance', expression: 'σ² = Σ(x − x̄)² / N'},
      {label: 'Standard Deviation', expression: 'σ = √[Σ(x − x̄)² / N]'},
    ],
    notes: [
      'Implication (p ⇒ q) is FALSE only in one case: when p is True and q is False.',
      'A smaller standard deviation means more consistent marks/measurements across students.',
    ],
    workedExamples: [
      {
        problem: 'Find the standard deviation of 2, 4, 6, 8.',
        steps: [
          'Mean x̄ = (2 + 4 + 6 + 8) / 4 = 5.',
          'Squared deviations: (2−5)²=9, (4−5)²=1, (6−5)²=1, (8−5)²=9.',
          'Sum = 20; Variance = 20 / 4 = 5.',
          'SD = √5 ≈ 2.24.',
        ],
        answer: '2.24',
      },
    ],
    diagram: {
      title: 'Implication Truth Table (p ⇒ q)',
      ascii: ` p | q | p ⇒ q
---+---+------
 T | T |   T
 T | F |   F   <-- only False case
 F | T |   T
 F | F |   T`,
      description: 'An implication fails only when a true premise leads to a false conclusion.',
    },
    practiceQuestions: [
      {question: 'State the negation of "All birds can fly".', answer: 'Some birds cannot fly (or Not all birds can fly).', explanation: 'Do not say "No birds can fly".'},
    ],
  },
];
