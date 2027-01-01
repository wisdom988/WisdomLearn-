import type { LessonTopic } from '../../types';

export const MATH_SS3_T1A_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-math-1',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'mathematics',
    order: 1,
    title: 'Surds',
    summary:
      'Simplifying irrational roots √(a×b), combining like surds, multiplying brackets, and rationalizing binomial denominators using conjugates.',
    readMinutes: 16,
    notes: [],
    introduction:
      'When solving right triangles like the diagonal of a 1 m × 1 m square tile (√2 m) or an equilateral triangle’s altitude (√3/2 units), decimal approximations lose exactness immediately. Keeping answers as surds preserves 100% algebraic accuracy across engineering formulas, trigonometry (sin 45°, tan 60°), and coordinate geometry.',
    definitions: [
      {
        term: 'Surd',
        meaning: 'An irrational root of a positive rational number that cannot simplify to an exact integer or fraction (e.g., √2, √5, ∛7; √9 = 3 is NOT a surd).',
      },
      {
        term: 'Basic (Simplest) Form of a Surd',
        meaning: 'Written as a√b where a is rational and b has NO perfect square factor other than 1 (e.g., √72 = 6√2).',
      },
      {
        term: 'Like Surds',
        meaning: 'Surds that share the exact same irrational radical part after simplification (e.g., 3√5 and −7√5) and can be added or subtracted.',
      },
      {
        term: 'Conjugate Surds',
        meaning: 'A pair of binomials (a + b√c) and (a − b√c) whose product equals a rational number a² − b²c with zero remaining radicals.',
      },
      {
        term: 'Rationalizing the Denominator',
        meaning: 'Multiplying numerator and denominator by an appropriate surd or conjugate so the denominator becomes a positive integer.',
      },
    ],
    formulas: [
      {
        label: 'Product & Quotient Laws',
        expression: '√(ab) = √a × √b   and   √(a/b) = √a ÷ √b   (a, b > 0)',
        notes: 'Warning: √(a + b) ≠ √a + √b! Never split roots across addition or subtraction.',
      },
      {
        label: 'Conjugate Rationalization',
        expression: '(a + b√c)(a − b√c) = a² − b²c',
        notes: 'Uses difference of two squares to eliminate the square root from the denominator.',
      },
      {
        label: 'Square Root Squaring Identity',
        expression: '(√a)² = a   and   (√a + √b)² = a + 2√(ab) + b',
        notes: 'Always include the middle cross-term 2√(ab) when squaring binomial surds.',
      },
    ],
    sections: [
      {
        heading: 'Reducing to Basic Form & Combining Like Surds',
        paragraphs: [
          'To simplify √N, extract the largest perfect square factor (4, 9, 16, 25, 36, 49, 64, 81, 100...) inside N. For √75, notice 75 = 25 × 3, so √75 = √25 × √3 = 5√3. Similarly, √48 = √(16 × 3) = 4√3, and √12 = √(4 × 3) = 2√3.',
          'Once reduced to basic form, treat the radical like an algebraic variable: 5√3 + 4√3 − 2√3 = (5 + 4 − 2)√3 = 7√3. Unlike surds such as 4√3 + 5√2 cannot merge any further.',
        ],
      },
      {
        heading: 'Rationalizing Monomial and Binomial Denominators',
        paragraphs: [
          'For a single-term denominator like 10 / √5, multiply top and bottom by √5 to get 10√5 / 5 = 2√5. Do not multiply by 2√5 if the denominator is 3√5—just multiplying by √5 suffices: 6 / (3√5) = 6√5 / 15 = 2√5 / 5.',
          'For a binomial denominator such as (4 + √3) / (2 − √3), multiply BOTH numerator and denominator by the conjugate (2 + √3). Denominator becomes 2² − (√3)² = 4 − 3 = 1. Numerator expands via FOIL: 8 + 4√3 + 2√3 + 3 = 11 + 6√3.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Pure Surds',
        description: 'Entire value placed under a single radical sign with coefficient 1.',
        example: '√50, √28 (useful for comparing sizes since √50 > √45).',
      },
      {
        name: 'Mixed Surds',
        description: 'Rational multiplier placed outside an irreducible radical.',
        example: '5√2 = √50, 2√7 = √28.',
      },
      {
        name: 'Binomial Surds',
        description: 'Two-term expressions containing at least one quadratic surd.',
        example: '3 + 2√5 and its conjugate 3 − 2√5.',
      },
    ],
    characteristics: [
      '√a × √a = a whenever a ≥ 0',
      'Equal rational + surd expressions satisfy p + q√r = u + v√r ⇒ p = u and q = v (if √r is irrational)',
      'Every non-zero rationalizing step multiplies by 1 (conjugate over itself) to preserve value',
      'Pure form makes ordering surds trivial (compare radicands directly)',
    ],
    advantages: [
      'Exact representation of triangle sides, trigonometric ratios, and circle chords without rounding loss',
      'Algebraic factorization cancels neatly before any final decimal evaluation',
      'Comparison of coefficients solves quadratic and geometric problems cleanly',
    ],
    disadvantages: [
      'Forgetting the cross-term 2√(ab) when expanding (√a + √b)²',
      'Writing √(9 + 16) = 3 + 4 = 7 instead of √25 = 5',
      'Changing only one sign or multiplying numerator alone during rationalization',
    ],
    table: {
      title: 'Common Surd Conversions & Conjugates',
      headers: ['Expression', 'Factor Split', 'Basic Form', 'Conjugate (for Binomial)'],
      rows: [
        ['√98', '√(49 × 2)', '7√2', 'N/A (monomial)'],
        ['√108', '√(36 × 3)', '6√3', 'N/A (monomial)'],
        ['3√2 − 5', 'Already simplified', '3√2 − 5', '3√2 + 5'],
        ['4 + 2√3', 'Already simplified', '4 + 2√3', '4 − 2√3'],
      ],
    },
    diagram: {
      title: 'Geometric Surds from Standard Triangles',
      ascii: `      /|                       /|
     / | 1                 2  / | √3   (30°-60°-90°)
 √2 /  |                     /  |
   /___|                    /___|
     1                        1
  Isosceles Right:          Equilateral Half:
  hyp = √(1²+1²) = √2       height = √(2²-1²) = √3`,
      description: 'Special right triangles give exact surd lengths √2 and √3 for exact sin, cos, and tan ratios.',
    },
    workedExamples: [
      {
        problem: 'Simplify √75 + 2√48 − 3√12 in basic surd form.',
        steps: [
          'Break each radicand using its largest square factor: √75 = √(25×3) = 5√3.',
          '2√48 = 2 × √(16×3) = 2 × 4√3 = 8√3.',
          '3√12 = 3 × √(4×3) = 3 × 2√3 = 6√3.',
          'Combine like surds: 5√3 + 8√3 − 6√3 = (5 + 8 − 6)√3 = 7√3.',
        ],
        answer: '7√3',
      },
      {
        problem: 'Express (3 + √2) / (5 − 2√2) in the form p + q√2 where p and q are rational.',
        steps: [
          'Conjugate of denominator (5 − 2√2) is (5 + 2√2).',
          'Numerator = (3 + √2)(5 + 2√2) = 15 + 6√2 + 5√2 + 2(2) = 19 + 11√2.',
          'Denominator = 5² − (2√2)² = 25 − 4(2) = 25 − 8 = 17.',
          'Separate terms: 19/17 + (11/17)√2.',
        ],
        answer: '19/17 + (11/17)√2',
      },
    ],
    keyPoints: [
      'Always pull out the LARGEST perfect square factor first',
      'Never distribute square root over + or −: √(a + b) ≠ √a + √b',
      'Only like surds (same simplified radical) combine by addition/subtraction',
      'Rationalize binomial denominators (a − b√c) by multiplying top and bottom by (a + b√c)',
      'When equating a + b√3 = c + d√3, match rational parts (a = c) and coefficients (b = d)',
    ],
    topicSummary:
      'Surds retain exact irrational roots in simplest radical form using product/quotient factoring, like-term combination, and conjugate rationalization.',
    practiceQuestions: [
      {
        question: 'Express √128 − √32 + √18 as a single surd.',
        answer: '7√2',
        explanation: '√128 = 8√2, √32 = 4√2, √18 = 3√2; 8√2 − 4√2 + 3√2 = 7√2.',
      },
      {
        question: 'Evaluate (2√3 + 1)(√3 − 2).',
        answer: '4 − 3√3',
        explanation: '2(3) − 4√3 + √3 − 2 = 6 − 2 − 3√3 = 4 − 3√3.',
      },
      {
        question: 'Rationalize 12 / (2√3).',
        answer: '2√3',
        explanation: '12/(2√3) = 6/√3 = (6√3)/3 = 2√3.',
      },
      {
        question: 'Simplify (1 / (3 − √5)) + (1 / (3 + √5)).',
        answer: '3/2',
        explanation: 'Common denominator = 9 − 5 = 4; numerator = (3 + √5) + (3 − √5) = 6; 6/4 = 3/2.',
      },
      {
        question: 'Given √(45) × √(20) = k, find the integer value of k.',
        answer: '30',
        explanation: '√45 = 3√5 and √20 = 2√5; product = 6 × 5 = 30 (or √900 = 30).',
      },
      {
        question: 'Which is larger: 3√5 or 4√3? Prove algebraically.',
        answer: '4√3',
        explanation: 'Convert both to pure surds: 3√5 = √45 and 4√3 = √48; since 48 > 45, 4√3 > 3√5.',
      },
    ],
  },
  {
    id: 'ss3-math-2',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'mathematics',
    order: 2,
    title: 'Matrices and Determinants',
    summary:
      'Matrix order, addition, scalar and matrix multiplication, determinants, singular matrices, inverses, and solving simultaneous linear equations.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Whenever an engineer models bridge trusses, an accountant tracks multiple store branches across products, or computer graphics rotates 3D characters on screen, rectangular number arrays called matrices organize hundreds of linked equations into compact algebraic operations.',
    definitions: [
      {
        term: 'Matrix & Order',
        meaning: 'A rectangular array of numbers arranged in m horizontal rows and n vertical columns, called an m × n matrix.',
      },
      {
        term: 'Identity Matrix (I)',
        meaning: 'A square matrix with 1s along the main diagonal (top-left to bottom-right) and 0s elsewhere: I = [[1, 0], [0, 1]].',
      },
      {
        term: 'Determinant |A|',
        meaning: 'A single scalar number computed from a square matrix; for 2×2 [[a, b], [c, d]], |A| = ad − bc.',
      },
      {
        term: 'Singular Matrix',
        meaning: 'A square matrix whose determinant equals zero (|A| = 0); it has NO inverse.',
      },
      {
        term: 'Inverse Matrix (A⁻¹)',
        meaning: 'The unique matrix (when |A| ≠ 0) satisfying AA⁻¹ = A⁻¹A = I; for 2×2, A⁻¹ = (1/|A|) [[d, −b], [−c, a]].',
      },
    ],
    formulas: [
      {
        label: '2×2 Determinant',
        expression: '|A| = det[[a, b], [c, d]] = ad − bc',
        notes: 'Leading diagonal (a·d) minus trailing diagonal (b·c).',
      },
      {
        label: '2×2 Matrix Inverse',
        expression: 'A⁻¹ = (1 / (ad − bc)) × [[d, −b], [−c, a]]',
        notes: 'Swap main diagonal elements (a ↔ d), negate off-diagonal elements (b, c), divide by determinant.',
      },
      {
        label: 'Matrix System Solution',
        expression: 'AX = B  ⇒  X = A⁻¹B',
        notes: 'Pre-multiply on the LEFT (matrix multiplication is NOT commutative!).',
      },
    ],
    sections: [
      {
        heading: 'Matrix Compatibility and Row-by-Column Multiplication',
        paragraphs: [
          'Two matrices can be added or subtracted ONLY if they have identical dimensions (m × n). Multiplication AB is defined ONLY when columns of A equal rows of B: an (m × p) matrix times a (p × n) matrix produces an (m × n) result.',
          'Each entry (i, j) of AB multiplies row i of A term-by-term by column j of B and sums the products. Crucially, AB ≠ BA in general! Always preserve left-right multiplication order.',
        ],
      },
      {
        heading: 'Solving Simultaneous Equations Using Matrix Inverses',
        paragraphs: [
          'Any system ax + by = e, cx + dy = f transforms into [[a, b], [c, d]] · [[x], [y]] = [[e], [f]], or AX = B. First find det(A) = ad − bc. If det(A) = 0, lines are parallel or coincident and no unique solution exists.',
          'When det(A) ≠ 0, compute A⁻¹ = (1/det(A))[[d, −b], [−c, a]] and evaluate X = A⁻¹B. Keep the fraction 1/det(A) outside until after multiplying the integer matrix by B to avoid messy fractions mid-calculation!',
        ],
      },
    ],
    typesList: [
      {
        name: 'Zero (Null) Matrix',
        description: 'Every entry equals 0; acts as additive identity (A + 0 = A).',
        example: '[[0, 0], [0, 0]].',
      },
      {
        name: 'Transpose Matrix (Aᵀ)',
        description: 'Rows of A become columns of Aᵀ.',
        example: '[[1, 2], [3, 4]]ᵀ = [[1, 3], [2, 4]].',
      },
      {
        name: 'Non-Singular Square Matrix',
        description: 'n × n matrix with non-zero determinant, guaranteeing unique inverse A⁻¹.',
        example: '[[3, 1], [2, 4]] has |A| = 12 − 2 = 10 ≠ 0.',
      },
    ],
    characteristics: [
      'Matrix addition is commutative (A + B = B + A) and associative',
      'Matrix multiplication is NOT commutative (AB ≠ BA generally)',
      'Order compatibility check: (m × p)(p × n) → inner p must match, outer m × n is output order',
      '(AB)ᵀ = BᵀAᵀ and (AB)⁻¹ = B⁻¹A⁻¹ (reversal rule)',
    ],
    advantages: [
      'Solves systems of multiple linear equations systematically in one unified framework',
      'Detects parallel/inconsistent systems instantly via |A| = 0',
      'Models geometric rotations, reflections, and enlargements concisely',
    ],
    disadvantages: [
      'Reversing A⁻¹B as BA⁻¹ causes dimension mismatch or wrong answers',
      'Forgetting to negate b and c when forming the adjugate of a 2×2 matrix',
      'Using element-by-element multiplication instead of Row × Column dot products',
    ],
    table: {
      title: 'Quick Matrix Operation Checklist',
      headers: ['Operation', 'Condition Required', 'Rule Summary'],
      rows: [
        ['A + B or A − B', 'Same order (m × n)', 'Add/subtract matching positions'],
        ['kA (Scalar)', 'Any order', 'Multiply EVERY entry by k'],
        ['AB', 'Cols(A) = Rows(B)', 'Row i of A · Col j of B'],
        ['A⁻¹ (2×2)', 'Square & |A| ≠ 0', '1/(ad−bc) [[d, −b], [−c, a]]'],
      ],
    },
    diagram: {
      title: 'Row × Column Multiplication Pattern',
      ascii: `  [ a  b ]   [ p  q ]     [ a·p + b·r   a·q + b·s ]
  [ c  d ] × [ r  s ]  =  [ c·p + d·r   c·q + d·s ]

  Top-Left entry = (Row 1 of A) · (Col 1 of B) = a·p + b·r`,
      description: 'Sweep across each row of the left matrix while moving down each column of the right matrix.',
    },
    workedExamples: [
      {
        problem: 'If A = [[2, −1], [4, 3]] and B = [[1, 5], [−2, 0]], find AB and verify whether AB = BA.',
        steps: [
          'AB row 1: (2×1 + (−1)×(−2)) = 4; (2×5 + (−1)×0) = 10.',
          'AB row 2: (4×1 + 3×(−2)) = −2; (4×5 + 3×0) = 20 ⇒ AB = [[4, 10], [−2, 20]].',
          'BA row 1: (1×2 + 5×4) = 22; (1×(−1) + 5×3) = 14.',
          'BA row 2: (−2×2 + 0×4) = −4; (−2×(−1) + 0×3) = 2 ⇒ BA = [[22, 14], [−4, 2]].',
          'Clearly AB ≠ BA.',
        ],
        answer: 'AB = [[4, 10], [−2, 20]]; AB ≠ BA',
      },
      {
        problem: 'Solve 3x + 2y = 12 and 5x + 4y = 22 using the matrix inverse method.',
        steps: [
          'Matrix equation: [[3, 2], [5, 4]] [[x], [y]] = [[12], [22]].',
          '|A| = (3)(4) − (2)(5) = 12 − 10 = 2.',
          'A⁻¹ = (1/2) [[4, −2], [−5, 3]].',
          '[[x], [y]] = (1/2) [[4(12) + (−2)(22)], [−5(12) + 3(22)]] = (1/2) [[48 − 44], [−60 + 66]] = (1/2) [[4], [6]] = [[2], [3]].',
        ],
        answer: 'x = 2, y = 3',
      },
    ],
    keyPoints: [
      'Order is always Rows × Columns',
      'Product AB exists only when inner dimensions match: (m×p)(p×n) → (m×n)',
      'Singular matrix means |A| = 0 and NO inverse exists',
      '2×2 inverse swaps main diagonal (a, d) and negates (b, c), divided by (ad − bc)',
      'Matrix multiplication is non-commutative: always check left vs right order',
    ],
    topicSummary:
      'Matrices organize linear transformations and simultaneous systems algebraically, using determinants to test invertibility and A⁻¹B to solve equations.',
    practiceQuestions: [
      {
        question: 'Find x if the matrix [[x, 6], [2, x−1]] is singular.',
        answer: 'x = 4 or x = −3',
        explanation: 'Determinant = x(x−1) − 12 = 0 ⇒ x² − x − 12 = 0 ⇒ (x−4)(x+3) = 0.',
      },
      {
        question: 'If P is a 3 × 2 matrix and Q is a 2 × 4 matrix, what is the order of PQ?',
        answer: '3 × 4',
        explanation: '(3 × 2)(2 × 4) produces outer dimensions 3 × 4.',
      },
      {
        question: 'Find the inverse of M = [[5, 3], [3, 2]].',
        answer: '[[2, −3], [−3, 5]]',
        explanation: '|M| = 10 − 9 = 1, so M⁻¹ = [[2, −3], [−3, 5]].',
      },
      {
        question: 'Evaluate [[2, −3]] × [[4], [5]].',
        answer: '[−7]',
        explanation: '1×2 times 2×1 yields 1×1: (2×4) + (−3×5) = 8 − 15 = [−7].',
      },
      {
        question: 'What matrix added to [[4, −1], [0, 3]] gives the 2×2 identity matrix I?',
        answer: '[[−3, 1], [0, −2]]',
        explanation: 'I − A = [[1−4, 0−(−1)], [0−0, 1−3]] = [[−3, 1], [0, −2]].',
      },
      {
        question: 'Given A = [[1, 2], [0, −1]], find A².',
        answer: '[[1, 0], [0, 1]] (Identity I)',
        explanation: '[[1,2],[0,-1]][[1,2],[0,-1]] = [[1+0, 2-2], [0+0, 0+1]] = [[1, 0], [0, 1]].',
      },
    ],
  },
  {
    id: 'ss3-math-3',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'mathematics',
    order: 3,
    title: 'Coordinate Geometry',
    summary:
      'Distance and midpoint between two points, gradient, equations of straight lines, parallel and perpendicular slopes, and equations of circles.',
    readMinutes: 17,
    notes: [],
    introduction:
      'René Descartes united algebra and geometry by assigning coordinates (x, y) to every point on a plane. From GPS navigation calculating shortest distances between towers to engineers designing circular arches and road gradients, coordinate geometry turns shapes into clean algebraic equations.',
    definitions: [
      {
        term: 'Gradient (Slope, m)',
        meaning: 'Ratio of vertical rise to horizontal run between two points (x₁, y₁) and (x₂, y₂): m = (y₂ − y₁)/(x₂ − x₁).',
      },
      {
        term: 'Midpoint',
        meaning: 'The exact halfway point between A(x₁, y₁) and B(x₂, y₂), located at ((x₁+x₂)/2, (y₁+y₂)/2).',
      },
      {
        term: 'Parallel & Perpendicular Slopes',
        meaning: 'Parallel lines satisfy m₁ = m₂; perpendicular lines satisfy m₁ × m₂ = −1 (negative reciprocals, except vertical/horizontal pair).',
      },
      {
        term: 'Gradient-Intercept Form',
        meaning: 'Line equation y = mx + c showing gradient m and y-intercept (0, c) directly.',
      },
      {
        term: 'Standard & General Equation of a Circle',
        meaning: 'Centre (a, b) with radius r has equation (x − a)² + (y − b)² = r², expanding to x² + y² + 2gx + 2fy + c = 0 where centre = (−g, −f) and r = √(g² + f² − c).',
      },
    ],
    formulas: [
      {
        label: 'Distance Between Two Points',
        expression: 'd = √[(x₂ − x₁)² + (y₂ − y₁)²]',
        notes: 'Direct application of Pythagoras’ theorem on Δx and Δy.',
      },
      {
        label: 'Point-Slope Line Equation',
        expression: 'y − y₁ = m(x − x₁)',
        notes: 'Best form when given one point and slope (or after finding m from two points).',
      },
      {
        label: 'Angle of Inclination (θ)',
        expression: 'm = tan θ',
        notes: 'θ is measured anticlockwise from the positive x-axis.',
      },
    ],
    sections: [
      {
        heading: 'Equations of Lines, Parallelism and Perpendicularity',
        paragraphs: [
          'To find the perpendicular bisector of segment AB: (1) find midpoint M of AB; (2) calculate gradient m_AB; (3) take negative reciprocal m_⊥ = −1/m_AB; (4) substitute M and m_⊥ into y − y₁ = m_⊥(x − x₁).',
          'For an equation in general form ax + by + c = 0, rearrange to y = (−a/b)x − c/b first before reading off the gradient! Never assume the coefficient of x is the gradient unless y has coefficient 1 on the left-hand side.',
        ],
      },
      {
        heading: 'Finding Centre and Radius of Any Circle',
        paragraphs: [
          'Given x² + y² − 6x + 8y − 11 = 0, compare with x² + y² + 2gx + 2fy + c = 0 (or complete the square): 2g = −6 ⇒ g = −3; 2f = 8 ⇒ f = 4; c = −11.',
          'Therefore centre = (−g, −f) = (3, −4), and radius r = √(g² + f² − c) = √(9 + 16 − (−11)) = √36 = 6 units. Alternatively, completing squares gives (x − 3)² + (y + 4)² = 9 + 16 + 11 = 36.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Horizontal & Vertical Lines',
        description: 'Zero slope (y = k, m = 0) and undefined slope (x = h, parallel to y-axis).',
        example: 'y = 5 is perpendicular to x = −2.',
      },
      {
        name: 'Internal Ratio Division',
        description: 'Point dividing AB in ratio m : n has coordinates ((nx₁+mx₂)/(m+n), (ny₁+my₂)/(m+n)).',
        example: '1:1 gives the ordinary midpoint formula.',
      },
      {
        name: 'Tangent to a Circle',
        description: 'Line touching circle at point P; perpendicular to the radius joining centre C to P.',
        example: 'm_tangent × m_CP = −1.',
      },
    ],
    characteristics: [
      'Positive gradient slopes upward left-to-right; negative slopes downward',
      'Equal gradients + unequal y-intercepts identify distinct parallel lines',
      'Product of slopes = −1 confirms a 90° intersection',
      'Circle equations have equal x² and y² coefficients and NO xy term',
    ],
    advantages: [
      'Proves collinearity (equal gradients with shared point) and right-angled triangles purely numerically',
      'Completing the square reveals circle centre and radius reliably without memorizing 2g/2f signs',
      'Determines exact intersection points by solving line equations simultaneously',
    ],
    disadvantages: [
      'Dividing Δx/Δy instead of Δy/Δx when computing gradient',
      'Reading gradient directly from 3x + 2y = 6 as 3 instead of −3/2',
      'Writing circle centre from x² + y² − 6x + 8y = 0 as (−3, 4) instead of (3, −4)',
    ],
    table: {
      title: 'Key Coordinate Geometry Forms',
      headers: ['Target', 'Formula', 'Inputs Needed'],
      rows: [
        ['Gradient', 'm = (y₂ − y₁)/(x₂ − x₁)', 'Two points'],
        ['Line Equation', 'y − y₁ = m(x − x₁)', 'Point + slope m'],
        ['Perpendicular Slope', 'm₂ = −1/m₁', 'Original slope m₁ ≠ 0'],
        ['Circle Standard', '(x − a)² + (y − b)² = r²', 'Centre (a, b), radius r'],
      ],
    },
    diagram: {
      title: 'Right Triangle Linking Distance & Gradient',
      ascii: `        B(x₂, y₂)
        /|
    d  / | Δy = y₂ − y₁
      /  |
     /___|
  A(x₁, y₁)   Δx = x₂ − x₁
  m = Δy/Δx   |   d = √(Δx² + Δy²)`,
      description: 'Both gradient (slope ratio) and distance (hypotenuse) derive directly from Δx and Δy.',
    },
    workedExamples: [
      {
        problem: 'Find the equation of the line passing through (2, −3) that is perpendicular to 4x − 2y + 7 = 0.',
        steps: [
          'Rearrange given line to y = mx + c: 2y = 4x + 7 ⇒ y = 2x + 7/2, so m₁ = 2.',
          'Perpendicular slope m₂ = −1/m₁ = −1/2.',
          'Use y − y₁ = m₂(x − x₁) with (2, −3): y − (−3) = −1/2(x − 2).',
          'Multiply by 2: 2(y + 3) = −(x − 2) ⇒ 2y + 6 = −x + 2 ⇒ x + 2y + 4 = 0.',
        ],
        answer: 'x + 2y + 4 = 0',
      },
      {
        problem: 'Find the centre and radius of the circle 2x² + 2y² + 8x − 12y − 6 = 0.',
        steps: [
          'First divide the entire equation by 2 so x² and y² coefficients equal 1: x² + y² + 4x − 6y − 3 = 0.',
          'Complete the square: (x + 2)² − 4 + (y − 3)² − 9 − 3 = 0.',
          '(x + 2)² + (y − 3)² = 16 = 4².',
        ],
        answer: 'Centre (−2, 3), Radius = 4 units',
      },
    ],
    keyPoints: [
      'Always isolate y (coefficient +1) before reading gradient m from y = mx + c',
      'Parallel ⇒ m₁ = m₂; Perpendicular ⇒ m₁m₂ = −1',
      'Divide out any coefficient in front of x² and y² before finding a circle’s centre or radius',
      'Circle centre from (x − a)² + (y − b)² = r² is (a, b) with flipped signs inside brackets',
      'Midpoint averages x-values and y-values separately',
    ],
    topicSummary:
      'Coordinate geometry translates lines, distances, perpendicularity, and circles into algebraic equations using slope, midpoint, and completing the square.',
    practiceQuestions: [
      {
        question: 'Find the distance between P(−2, 5) and Q(4, −3).',
        answer: '10 units',
        explanation: '√[(4−(−2))² + (−3−5)²] = √[36 + 64] = √100 = 10.',
      },
      {
        question: 'What is the gradient of the line 3x + 5y = 15?',
        answer: '−3/5',
        explanation: '5y = −3x + 15 ⇒ y = −(3/5)x + 3, so m = −3/5.',
      },
      {
        question: 'Find k if the line joining (1, k) and (4, 7) has gradient 2.',
        answer: 'k = 1',
        explanation: '(7 − k)/(4 − 1) = 2 ⇒ 7 − k = 6 ⇒ k = 1.',
      },
      {
        question: 'Find the angle of inclination of the line y = √3 x − 4.',
        answer: '60°',
        explanation: 'tan θ = m = √3 ⇒ θ = 60°.',
      },
      {
        question: 'Determine the centre and radius of (x − 5)² + (y + 1)² = 49.',
        answer: 'Centre (5, −1), Radius 7',
        explanation: 'Compare directly with (x − a)² + (y − b)² = r².',
      },
      {
        question: 'Find the midpoint of A(−3, 8) and B(7, −2).',
        answer: '(2, 3)',
        explanation: '((−3+7)/2, (8−2)/2) = (4/2, 6/2) = (2, 3).',
      },
    ],
  },
  {
    id: 'ss3-mathematics-t1-s1',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'mathematics',
    order: 4,
    title: 'Matrices & Determinants (2×2 & 3×3)',
    summary:
      'Evaluating 3×3 determinants by cofactor expansion, minor matrices, Cramer’s rule for three-variable linear systems, and linear transformations in the plane.',
    readMinutes: 19,
    notes: [],
    introduction:
      'While 2×2 matrices handle two unknowns cleanly, real WAEC/JAMB advanced questions and engineering simulations routinely involve three coupled variables (x, y, z) or plane geometric transformations. Expanding 3×3 determinants by cofactors and applying Cramer’s Rule unlocks exact solutions without tedious elimination errors.',
    definitions: [
      {
        term: 'Minor (Mᵢⱼ)',
        meaning: 'The 2×2 determinant formed after deleting row i and column j of a 3×3 matrix.',
      },
      {
        term: 'Cofactor (Cᵢⱼ)',
        meaning: 'The signed minor (−1)^(i+j) Mᵢⱼ following the alternating checkerboard sign pattern (+, −, + in row 1).',
      },
      {
        term: '3×3 Determinant',
        meaning: 'Sum of products of elements along any row or column with their corresponding cofactors: a₁₁M₁₁ − a₁₂M₁₂ + a₁₃M₁₃.',
      },
      {
        term: 'Cramer’s Rule',
        meaning: 'Expressing each unknown as a determinant ratio: x = Δₓ/Δ, y = Δᵧ/Δ, z = Δ_z/Δ (for Δ ≠ 0).',
      },
      {
        term: 'Transformation Matrix (T)',
        meaning: 'A 2×2 matrix mapping column vector (x, y) to image (x′, y′) = T(x, y); unit basis vectors i=(1,0) and j=(0,1) map to T’s columns.',
      },
    ],
    formulas: [
      {
        label: 'Row-1 3×3 Determinant Expansion',
        expression: '|A| = a(ei − fh) − b(di − fg) + c(dh − eg)',
        notes: 'For [[a,b,c],[d,e,f],[g,h,i]]. Note the MINUS sign on the middle term b!',
      },
      {
        label: 'Cramer’s Rule Ratios',
        expression: 'x = |Aₓ|/|A|,   y = |Aᵧ|/|A|,   z = |A_z|/|A|',
        notes: 'Form Aₓ by replacing column 1 of coefficient matrix A with the constant RHS vector.',
      },
      {
        label: 'Area Scaling Under Linear Transformation',
        expression: 'Area(Image) = |det(T)| × Area(Object)',
        notes: 'Negative determinant means orientation reversed (reflection).',
      },
    ],
    sections: [
      {
        heading: 'Expanding 3×3 Determinants & Choosing Zero-Rich Rows',
        paragraphs: [
          'The sign pattern of cofactors in a 3×3 matrix is [[+, −, +], [−, +, −], [+, −, +]]. Expanding along Row 1 multiplies each entry by +1, −1, +1 respectively times the 2×2 sub-determinant left after crossing out its row and column.',
          'Smart exam strategy: you may expand along ANY row or column with matching checkerboard signs! Picking a row or column containing one or two ZEROS cuts your 2×2 sub-determinants by one-third or two-thirds.',
        ],
      },
      {
        heading: 'Cramer’s Rule & 2×2 Transformation Matrices',
        paragraphs: [
          'For x + 2y − z = 3, 2x − y + z = 5, x + y + z = 6: coefficient matrix A = [[1, 2, −1], [2, −1, 1], [1, 1, 1]]. If |A| ≠ 0, replacing column 1 with [3, 5, 6]ᵀ gives |Aₓ|, so x = |Aₓ|/|A| directly without finding a 3×3 inverse.',
          'In geometry, any transformation’s 2×2 matrix is built immediately from images of (1, 0) (Column 1) and (0, 1) (Column 2). For example, 90° anticlockwise rotation maps (1,0)→(0,1) and (0,1)→(−1,0), yielding [[0, −1], [1, 0]].',
        ],
      },
    ],
    typesList: [
      {
        name: 'Triangular Matrix',
        description: 'All entries below (or above) main diagonal are zero; determinant equals product of diagonal entries.',
        example: 'det[[3, 5, 2], [0, 4, 7], [0, 0, −2]] = 3 × 4 × (−2) = −24.',
      },
      {
        name: 'Reflection Matrices',
        description: 'Determinant equals −1; reflects points across axes or y = x.',
        example: 'Reflection in y = x is [[0, 1], [1, 0]], det = −1.',
      },
      {
        name: 'Rotation Matrix R(θ)',
        description: 'Anticlockwise rotation by angle θ about origin with determinant +1.',
        example: '[[cos θ, −sin θ], [sin θ, cos θ]].',
      },
    ],
    characteristics: [
      'Swapping any two rows or columns multiplies the determinant by −1',
      'Identical or proportional rows/columns automatically make determinant = 0',
      'det(AB) = det(A) × det(B) and det(Aᵀ) = det(A)',
      'Multiplying one row by k scales the determinant by k (scaling entire 3×3 matrix by k multiplies det by k³)',
    ],
    advantages: [
      'Cramer’s rule finds one specific unknown (say z alone) without solving for x and y',
      'Checkerboard cofactor signs work uniformly along any row or column',
      'Basis-vector column trick derives any geometric transformation matrix in 10 seconds',
    ],
    disadvantages: [
      'Omitting the minus sign on the middle term (−b) during Row-1 expansion',
      'Confusing kA determinant scaling: |kA| = kⁿ|A|, NOT k|A|',
      'Applying Cramer’s Rule blindly when Δ = 0 (division by zero!)',
    ],
    table: {
      title: 'Standard 2D Transformation Matrices',
      headers: ['Transformation', 'Image of (1,0)', 'Image of (0,1)', 'Matrix T'],
      rows: [
        ['Reflection in x-axis', '(1, 0)', '(0, −1)', '[[1, 0], [0, −1]]'],
        ['Reflection in y = x', '(0, 1)', '(1, 0)', '[[0, 1], [1, 0]]'],
        ['90° Anticlockwise', '(0, 1)', '(−1, 0)', '[[0, −1], [1, 0]]'],
        ['Enlargement scale k', '(k, 0)', '(0, k)', '[[k, 0], [0, k]]'],
      ],
    },
    diagram: {
      title: 'Checkerboard Cofactor Signs for 3×3 Matrix',
      ascii: `  | +   -   + |
  | -   +   - |   For entry (1,2): cross out Row 1 & Col 2
  | +   -   + |   and attach '-' before its 2×2 minor.`,
      description: 'Alternating sign matrix determines the exact sign prefixed to every minor during cofactor expansion.',
    },
    workedExamples: [
      {
        problem: 'Evaluate the determinant of A = [[2, 1, 3], [0, 4, −1], [5, 2, 1]].',
        steps: [
          'Expand along Column 1 (contains a zero, saving one minor!): signs are +, −, +.',
          'det(A) = +2 × det[[4, −1], [2, 1]] − 0 × M₂₁ + 5 × det[[1, 3], [4, −1]].',
          'First minor: (4)(1) − (−1)(2) = 4 + 2 = 6.',
          'Third minor: (1)(−1) − (3)(4) = −1 − 12 = −13.',
          'det(A) = 2(6) + 5(−13) = 12 − 65 = −53.',
        ],
        answer: '−53',
      },
      {
        problem: 'Use Cramer’s Rule to find y in: 2x + y = 7 and 3x − 2y = 0.',
        steps: [
          'Coefficient determinant Δ = det[[2, 1], [3, −2]] = −4 − 3 = −7.',
          'Replace column 2 (y-column) with constants [7, 0]ᵀ: Δᵧ = det[[2, 7], [3, 0]] = 0 − 21 = −21.',
          'y = Δᵧ / Δ = −21 / (−7) = 3.',
        ],
        answer: 'y = 3',
      },
    ],
    keyPoints: [
      'Cofactor signs alternate: + − + in row 1',
      'Always expand along a row or column containing zeros when possible',
      'In Cramer’s rule, Δ ≠ 0 is mandatory for a unique solution',
      '|det(T)| equals the area scale factor of a 2D linear transformation',
      'Determinant of a triangular matrix equals the product of its main diagonal',
    ],
    topicSummary:
      'Cofactor expansion computes 3×3 determinants cleanly, enabling Cramer’s Rule for multi-variable systems and determinant-based area scaling for plane transformations.',
    practiceQuestions: [
      {
        question: 'Evaluate det[[1, 0, 2], [3, 4, 5], [0, 2, 1]].',
        answer: '6',
        explanation: 'Expanding along Row 1: 1(4 − 10) − 0 + 2(6 − 0) = −6 + 12 = 6.',
      },
      {
        question: 'If A is a 3×3 matrix with |A| = 5, find |2A|.',
        answer: '40',
        explanation: '|kA| = k³|A| for 3×3 ⇒ 2³ × 5 = 8 × 5 = 40.',
      },
      {
        question: 'Find the image of P(3, −2) under [[0, −1], [1, 0]].',
        answer: '(2, 3)',
        explanation: '[[0, −1], [1, 0]] [[3], [−2]] = [[2], [3]].',
      },
      {
        question: 'Using Cramer’s rule, find x in 4x − y = 10 and 2x + y = 8.',
        answer: 'x = 3',
        explanation: 'Δ = 4 + 2 = 6; Δₓ = 10(1) − (−1)(8) = 18; x = 18/6 = 3.',
      },
      {
        question: 'A triangle of area 12 cm² undergoes transformation T = [[3, 1], [1, 2]]. Find the image area.',
        answer: '60 cm²',
        explanation: 'det(T) = 6 − 1 = 5; Image Area = 5 × 12 = 60 cm².',
      },
      {
        question: 'Evaluate det[[4, 2, 7], [0, 5, 9], [0, 0, −3]].',
        answer: '−60',
        explanation: 'Upper triangular matrix: determinant = product of diagonal = 4 × 5 × (−3) = −60.',
      },
    ],
  },
];
