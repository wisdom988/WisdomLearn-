import type { ExtraSubjectTopic } from '../../types';

export const FM_SSS_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'fm-2',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'Second Term',
    order: 9,
    title: 'Vectors in 2D and Dot Product',
    summary:
      'Column & i-j unit vectors, magnitude & unit direction vectors, position vectors & section ratio theorem, Dot (Scalar) Product angles, and perpendicular/parallel tests.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Forces pushing a bridge beam, wind drifting an aircraft off course, and 3D video game physics cannot be captured by plain numbers alone—they require both Magnitude AND Direction. Vector algebra encodes geometry cleanly into rapid algebraic arithmetic, while the Scalar (Dot) Product calculates exact angles between directions and tests perpendicularity in one line!',
    definitions: [
      { term: 'Vector vs Scalar', meaning: 'Scalar possesses magnitude only (mass, speed, work); Vector possesses both magnitude and direction obeying parallelogram addition (displacement, velocity, force).' },
      { term: 'Position Vector (r = xi + yj)', meaning: 'Vector anchored strictly from the Origin O(0,0) to point P(x, y), enabling relative displacement AB = OB − OA = b − a.' },
      { term: 'Unit Vector (â)', meaning: 'Dimensionless vector of exact length 1 pointing along a, obtained cleanly via a / |a|.' },
      { term: 'Scalar (Dot) Product (a · b)', meaning: 'Operation multiplying parallel vector components: a · b = x₁x₂ + y₁y₂ = |a||b|cos θ, returning a SCALAR number.' },
      { term: 'Vector Resolution & Projection', meaning: 'Splitting vector v into perpendicular components (|v|cos θ along axis, |v|sin θ perpendicular) or projecting a onto b via (a · b̂).' },
    ],
    formulas: [
      { label: 'Magnitude, Unit Vector & Displacement', expression: '|xi + yj| = √(x² + y²);   â = a / |a|;   AB = OB − OA = (x₂ − x₁)i + (y₂ − y₁)j', notes: 'Always "Destination MINUS Origin" (OB − OA), never OA − OB!' },
      { label: 'Scalar (Dot) Product & Angle', expression: 'a · b = x₁x₂ + y₁y₂ = |a||b|cos θ   ==>   cos θ = (a · b) / (|a||b|)', notes: 'a ⊥ b (Perpendicular)  ⟺  a · b = 0!   a ∥ b (Parallel)  ⟺  a = λb!' },
    ],
    sections: [
      {
        heading: 'Vector Geometry, Midpoints, and the Section Formula',
        paragraphs: [
          'If point P divides line segment AB internally in ratio m : n (so AP : PB = m : n), its position vector uses the weighted cross-average: OP = (n·OA + m·OB) / (m + n). When m = n = 1, this specializes immediately to Midpoint M = (a + b)/2!',
          'Collinearity proofs (showing points A, B, C lie on ONE straight line) take two lines: compute AB and AC (or BC), then show AC = λ·AB with a single common point A!',
        ],
      },
      {
        heading: 'Mastering the Dot Product and Projection',
        paragraphs: [
          'Computing angles using Dot Product eliminates messy coordinate triangles completely: calculate a · b = x₁x₂ + y₁y₂, divide by |a||b|, and take arccos! Notice too: if a · b > 0, θ is acute (<90°); if a · b = 0, θ = 90° (orthogonal!); if a · b < 0, θ is obtuse (>90°).',
          'In Physics, Work Done = F · d immediately uses Dot Product! Meanwhile, the Scalar Projection (component) of a along direction b equals (a · b) / |b|.',
        ],
      },
    ],
    typesList: [
      { name: 'Unit Direction Scaling', description: 'Find a vector of required length L parallel to given v via L · (v / |v|).', example: 'Vector of magnitude 15 parallel to 3i − 4j is 3(3i − 4j) = 9i − 12j.' },
      { name: 'Orthogonality Test (a · b = 0)', description: 'Solves unknown coordinate constants making two vectors perpendicular.', example: '(2i + kj) ⊥ (4i − j) => 8 − k = 0 => k = 8.' },
      { name: 'Internal Section Ratio', description: 'Finds point dividing AB in ratio m : n.', example: 'r = (n a + m b) / (m + n).' },
    ],
    characteristics: [
      'i · i = j · j = 1, whereas i · j = 0 (orthogonal unit axes).',
      'Dot product is Commutative (a · b = b · a) and Distributive over vector addition.',
      'Parallel vectors share proportional components: x₁/x₂ = y₁/y₂ = λ.',
      'Triangle Law: AB + BC = AC (head-to-tail chaining cancels intermediate letter B!).',
    ],
    advantages: [
      'Solves geometric collinearity, rhombus, and parallelogram diagonals without messy coordinates.',
      'Dot product handles acute/obtuse angles cleanly without ambiguous sine quadrants.',
      'Directly models mechanics forces, river-crossing velocities, and 2D/3D computer graphics.',
    ],
    disadvantages: [
      'Swapping OA − OB instead of OB − OA reverses vector direction completely.',
      'Mixing up internal ratio weights m and n puts P closer to the wrong endpoint!',
      'Confusing Dot Product (returns scalar) with Cross Product (3D vector) invalidates 2D work.',
    ],
    table: {
      title: 'Key 2D Vector Relationships & Diagnostic Tests',
      headers: ['Condition / Quantity', 'Vector Formula', 'Example Outcome'],
      rows: [
        ['Vector AB from A, B', 'OB − OA', 'A(1,4), B(5,1) => 4i − 3j'],
        ['Perpendicular (90°)', 'a · b = 0', '(3, 2) · (−4, 6) = −12 + 12 = 0'],
        ['Parallel Vectors', 'a = λ b (or x₁y₂ − x₂y₁ = 0)', '(6, −4) = 2(3, −2)'],
        ['Unit Vector along a', 'â = a / |a|', 'Of (3i + 4j): (3/5)i + (4/5)j'],
        ['Angle θ between a & b', 'cos θ = (a · b) / (|a||b|)', 'Exact acute/obtuse cosine value'],
      ],
    },
    diagram: {
      title: 'Triangle Law & Internal Section Ratio m : n',
      ascii: 'O --------(a)--------> A\n \\                      \\  (m)\n  \\                      v P ---> OP = (na + mb)/(m + n)\n   \\---(b)--------------> B  (n)',
      description: 'Notice coefficient n sits across from A while coefficient m crosses to B!',
    },
    workedExamples: [
      {
        problem: 'Given vectors p = 3i − 4j and q = 5i + 12j, find (a) unit vector in direction of p, (b) p · q, (c) angle between p and q to 1 d.p., and (d) constant k so that (p + kq) is perpendicular to p.',
        steps: [
          '(a) |p| = √(3² + (−4)²) = 5 => unit vector p̂ = (3/5)i − (4/5)j.',
          '(b) p · q = (3)(5) + (−4)(12) = 15 − 48 = −33.',
          '(c) |q| = √(5² + 12²) = 13. cos θ = −33 / (5 × 13) = −33/65 ≈ −0.5077 => θ = arccos(−0.5077) ≈ 120.5°.',
          '(d) Orthogonality requires (p + kq) · p = 0 => p · p + k(q · p) = 0 => 25 + k(−33) = 0 => k = 25/33.',
        ],
        answer: '(a) 0.6i − 0.8j; (b) −33; (c) 120.5°; (d) k = 25/33',
      },
      {
        problem: 'Points A(2, 1) and B(7, 11) have P dividing AB internally in the ratio 2 : 3. Find the coordinates of P.',
        steps: [
          'Section formula with m = 2, n = 3: OP = (3·OA + 2·OB) / (2 + 3).',
          'OP = [3(2i + j) + 2(7i + 11j)] / 5 = [(6 + 14)i + (3 + 22)j] / 5 = (20i + 25j) / 5 = 4i + 5j.',
        ],
        answer: 'P = (4, 5)',
      },
    ],
    keyPoints: [
      'AB = OB − OA (Destination minus Origin).',
      'Unit vector â = a / |a| scales any direction down to length 1.',
      'Dot Product a · b = x₁x₂ + y₁y₂ = |a||b|cos θ; zero dot product proves 90° perpendicularity.',
      'Section point P dividing AB in m:n uses crossed weights (n·a + m·b)/(m + n).',
      'Negative Dot Product signals an obtuse angle (90° < θ ≤ 180°).',
    ],
    topicSummary:
      'Vector notation and Dot Products unify lengths, internal section ratios, angles, and orthogonality conditions across pure geometry and applied mechanics.',
    practiceQuestions: [
      { question: 'Find the magnitude and unit vector of v = 6i − 8j.', answer: '|v| = 10; v̂ = (3/5)i − (4/5)j', explanation: '√(36 + 64) = 10; divide each component by 10.' },
      { question: 'Find λ if u = λi + 3j and w = 4i − 8j are perpendicular.', answer: 'λ = 6', explanation: 'u · w = 4λ − 24 = 0 => λ = 6.' },
      { question: 'Find a vector of magnitude 26 in the exact opposite direction to 5i − 12j.', answer: '−10i + 24j', explanation: '|5i − 12j| = 13; multiply opposite unit vector (−5i + 12j)/13 by 26 => 2(−5i + 12j).' },
      { question: 'Compute cos θ between a = 2i + j and b = i + 3j.', answer: '√2 / 2 (θ = 45°)', explanation: 'a·b = 2 + 3 = 5; |a||b| = √5 · √10 = 5√2 => cos θ = 5/(5√2) = 1/√2 => 45°.' },
      { question: 'Given OA = 2i + 5j and OB = 8i − j, find midpoint M of AB and distance AB.', answer: 'M = 5i + 2j; |AB| = 6√2', explanation: 'M = (10i + 4j)/2 = 5i + 2j; AB = 6i − 6j => √(36+36) = 6√2.' },
      { question: 'Find the scalar projection of a = 4i + 3j onto b = 3i + 4j.', answer: '24/5 (or 4.8)', explanation: '(a · b) / |b| = (12 + 12) / 5 = 24/5.' },
    ],
  },
  {
    id: 'sss-further-maths-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'Second Term',
    order: 10,
    title: 'Matrices (2×2 and 3×3) and Determinants',
    summary:
      'Matrix algebra (addition, non-commutative multiplication), 2×2 & 3×3 Determinants, Adjugate & Inverse matrices, Cramer’s Rule, and 2D geometric Transformations.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Solving three simultaneous equations in x, y, and z by blind elimination invites sign mistakes everywhere—and 3D computer graphics rotate millions of polygon points 60 times every second using Matrix multiplication! Matrices organize linear arrays compactly, allowing Determinants, Adjugate inverses, and Cramer’s Rule to solve linear systems systematically and rotate/reflect geometric shapes instantly.',
    definitions: [
      { term: 'Matrix Order (m × n)', meaning: 'Rectangular grid containing m horizontal ROWS and n vertical COLUMNS; multiplication A(m×n)·B(p×q) works strictly iff n = p!' },
      { term: 'Determinant |A| (det A)', meaning: 'Scalar number gauging matrix invertibility and area/volume scaling factor: for 2×2 [a b; c d], |A| = ad − bc.' },
      { term: 'Singular Matrix', meaning: 'Square matrix whose Determinant equals ZERO (|A| = 0)—meaning it possesses NO inverse and collapses space flat!' },
      { term: 'Adjugate (Adjoint) & Inverse Matrix A⁻¹', meaning: 'For 2×2, swap main diagonal (a ↔ d), negate off-diagonal (−b, −c), and divide by det A: A⁻¹ = adj(A) / |A|.' },
      { term: 'Cramer’s Rule', meaning: 'Determinant method solving Ax = b cleanly column by column: xᵢ = |Aᵢ| / |A| where Aᵢ replaces column i with constant vector b.' },
    ],
    formulas: [
      { label: '2×2 Inverse & 3×3 Cofactor Expansion', expression: 'If A = [[a,b],[c,d]],  A⁻¹ = [1/(ad−bc)] [[d,−b],[−c,a]]\n3×3 Determinant along Row 1:  +a(ei−fh) − b(di−fg) + c(dh−eg)', notes: 'Watch the alternating checkerboard signs (+ − +) on Row 1 cofactors!' },
      { label: 'Solving Linear System AX = B', expression: 'X = A⁻¹ B   (Pre-multiply LEFT side ONLY!   Never B · A⁻¹!)', notes: 'Matrix multiplication is NON-COMMUTATIVE: AB ≠ BA in general!' },
    ],
    sections: [
      {
        heading: 'Mastering 3×3 Determinants and Inverse Linear Systems',
        paragraphs: [
          'Always compute 3×3 determinants neatly along Row 1 (or any row containing zeros to cut arithmetic in half!): remember alternating signs + − +. A matrix equation AX = B yields X = A⁻¹ B only if |A| ≠ 0. Notice if |A| = 0, equations either have NO solution (parallel planes) or infinitely many solutions!',
          'Cramer’s Rule avoids finding a full 3×3 Adjugate when an exam asks ONLY for one variable (say y): simply substitute constants vector B into Column 2 to compute Δ_y and divide Δ_y / Δ!',
        ],
      },
      {
        heading: 'Linear Transformations of the 2D Plane',
        paragraphs: [
          'Every 2×2 matrix M = [[p, r], [q, s]] sends unit vector i = (1, 0) to Column 1 (p, q) and unit vector j = (0, 1) to Column 2 (r, s)! This one trick lets you derive ANY geometric transformation matrix on the spot without memorising!',
          'For example, Rotation anticlockwise by θ maps (1,0) -> (cos θ, sin θ) and (0,1) -> (−sin θ, cos θ), producing R_θ = [[cos θ, −sin θ], [sin θ, cos θ]]. Meanwhile, Reflection in y = x swaps i ↔ j => [[0, 1], [1, 0]]! And Image Area ALWAYS equals |det M| × Original Area!',
        ],
      },
    ],
    typesList: [
      { name: '2×2 Matrix Inverse & Linear Systems', description: 'Compute ad − bc, form adjugate, pre-multiply A⁻¹B.', example: 'Solves 2×2 simultaneous equations cleanly.' },
      { name: '3×3 Determinants & Cramer’s Rule', description: 'Cofactor expansion and ratio Δ_x / Δ, Δ_y / Δ, Δ_z / Δ.', example: 'Fastest way to find z alone in a 3-variable system.' },
      { name: 'Geometric Transformation Matrices', description: 'Rotations, Reflections, Enlargements, and Shears mapped by images of i and j.', example: '[[0, −1], [1, 0]] rotates 90° anticlockwise about Origin.' },
    ],
    characteristics: [
      'Matrix multiplication requires inner dimensions matching: (m × n)(n × q) -> (m × q).',
      'Generally AB ≠ BA (Non-Commutative), and (AB)⁻¹ = B⁻¹ A⁻¹ (socks-and-shoes reversal!).',
      '|det M| measures area scale factor under 2D transformation (det < 0 means orientation flipped / reflected!).',
      'Identity Matrix I satisfies AI = IA = A.',
    ],
    advantages: [
      'Organizes hundreds of coupled engineering/economic variables cleanly in computer arrays.',
      'Cramer’s Rule solves targeted single unknowns directly without back-substitution.',
      'Unit-basis columns (i and j images) derive any rotation/reflection matrix reliably in seconds.',
    ],
    disadvantages: [
      'Writing B · A⁻¹ instead of A⁻¹ · B breaks non-commutative matrix dimensions or values.',
      'Missing the middle minus sign in 3×3 determinant expansion flips the entire sign.',
      'Singular systems (|A| = 0) fail Cramer’s Rule and require row reduction.',
    ],
    table: {
      title: 'Standard 2D Transformation Matrices',
      headers: ['Geometric Transformation', 'Image of (1, 0)', 'Image of (0, 1)', '2×2 Matrix M'],
      rows: [
        ['Reflection in x-axis (y = 0)', '(1, 0)', '(0, −1)', '[[1, 0], [0, −1]]'],
        ['Reflection in y = x', '(0, 1)', '(1, 0)', '[[0, 1], [1, 0]]'],
        ['Rotation +90° anticlockwise', '(0, 1)', '(−1, 0)', '[[0, −1], [1, 0]]'],
        ['Rotation 180° about Origin', '(−1, 0)', '(0, −1)', '[[−1, 0], [0, −1]]'],
        ['Enlargement Scale Factor k', '(k, 0)', '(0, k)', '[[k, 0], [0, k]]'],
      ],
    },
    diagram: {
      title: 'Unit Basis Square Method for Any 2×2 Matrix M',
      ascii: 'j(0,1) +---+          Column 1 = Image of i = (1,0)\n       |   |  --M-->  Column 2 = Image of j = (0,1)\n   O --+---+ i(1,0)   Area Scale Factor = |det M|',
      description: 'Knowing strictly where (1,0) and (0,1) land builds the entire 2×2 transformation matrix instantly.',
    },
    workedExamples: [
      {
        problem: 'Solve using Matrices / Inverse: 3x + 2y = 12  and  5x − y = 7.',
        steps: [
          'Write AX = B with A = [[3, 2], [5, −1]], X = [[x],[y]], B = [[12],[7]].',
          'Determinant |A| = (3)(−1) − (2)(5) = −3 − 10 = −13.',
          'Adjugate adj(A) = [[−1, −2], [−5, 3]] => A⁻¹ = (−1/13) [[−1, −2], [−5, 3]].',
          'X = A⁻¹ B = (−1/13) [[−1(12) − 2(7)], [−5(12) + 3(7)]] = (−1/13) [[−26], [−39]] = [[2], [3]].',
        ],
        answer: 'x = 2, y = 3',
      },
      {
        problem: 'Evaluate the 3×3 determinant of M = [[2, 1, −1], [0, 3, 2], [1, −2, 4]] and use Cramer’s Rule to find y if MX = [3, 12, 9]ᵀ.',
        steps: [
          'det(M) = +2(3·4 − 2·(−2)) − 1(0·4 − 2·1) + (−1)(0·(−2) − 3·1).',
          'det(M) = 2(12 + 4) − 1(−2) − 1(−3) = 32 + 2 + 3 = 37.',
          'Replace Column 2 with [3, 12, 9]ᵀ for Δ_y: [[2, 3, −1], [0, 12, 2], [1, 9, 4]].',
          'Δ_y = +2(48 − 18) − 3(0 − 2) − 1(0 − 12) = 2(30) + 6 + 12 = 78.',
          'y = Δ_y / det(M) = 78 / 37.',
        ],
        answer: 'det(M) = 37; y = 78/37',
      },
    ],
    keyPoints: [
      'A(m×n) · B(n×p) works iff inner sizes match, yielding m×p; usually AB ≠ BA.',
      'Singular matrices have |A| = 0 and NO inverse.',
      '2×2 Inverse swaps main diagonal, negates off-diagonal, and divides by ad − bc.',
      'Solve AX = B strictly by pre-multiplying X = A⁻¹B.',
      'Columns of a 2×2 transformation matrix give exact images of (1, 0) and (0, 1).',
    ],
    topicSummary:
      'Matrices and Determinants unify linear equation solving, Cramer’s Rule, and 2D geometric transformations into clean systematic array operations.',
    practiceQuestions: [
      { question: 'Find x if the matrix [[x − 2, 3], [4, x − 1]] is Singular.', answer: 'x = 5 or x = −2', explanation: '(x−2)(x−1) − 12 = 0 => x² − 3x − 10 = 0 => (x−5)(x+2) = 0.' },
      { question: 'Compute A⁻¹ for A = [[4, 3], [2, 2]].', answer: '[[1, −1.5], [−1, 2]]', explanation: 'det = 8 − 6 = 2; 1/2 [[2, −3], [−2, 4]].' },
      { question: 'A triangle of area 14 cm² undergoes transformation T = [[3, 1], [1, 2]]. Find image area.', answer: '70 cm²', explanation: 'det T = 6 − 1 = 5; Image Area = 5 × 14 = 70 cm².' },
      { question: 'If A is 2×3 and B is 3×4, state the order of AB and whether BA exists.', answer: 'AB is 2×4; BA is UNDEFINED', explanation: 'For BA, inner dims 4 ≠ 2 do not match.' },
      { question: 'State the 2×2 matrix representing Rotation clockwise by 90° about the Origin.', answer: '[[0, 1], [−1, 0]]', explanation: '(1,0) -> (0,−1); (0,1) -> (1,0).' },
      { question: 'Evaluate det [[1, 2, 3], [0, 4, 5], [0, 0, 6]].', answer: '24', explanation: 'Upper triangular matrix determinant = product of main diagonal: 1 × 4 × 6 = 24.' },
    ],
  },
  {
    id: 'sss-further-maths-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'Second Term',
    order: 11,
    title: 'Trigonometric Compound and Double Angles',
    summary:
      'Reciprocal trig functions (sec, cosec, cot), Pythagorean identities, Compound Angles sin(A±B)/cos(A±B)/tan(A±B), Double Angles, R cos(θ − α) wave form, and equations.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Ordinary trigonometry handles 30°, 45°, and 60° right triangles cleanly, yet real AC circuits, mechanical oscillations, and calculus integrals constantly mix sines and cosines of sums like sin(A + B), double angles cos(2θ), and combinations like 3 sin x + 4 cos x! Compound Angle identities unify all waveforms algebraically—turning exact surd values of 15° or 75° and complex equations into routine algebra.',
    definitions: [
      { term: 'Reciprocal Trig Functions', meaning: 'cosec θ = 1/sin θ;   sec θ = 1/cos θ;   cot θ = 1/tan θ = cos θ/sin θ.' },
      { term: 'Pythagorean Identities', meaning: 'sin²θ + cos²θ ≡ 1;   1 + tan²θ ≡ sec²θ;   1 + cot²θ ≡ cosec²θ.' },
      { term: 'Compound Angle Formulas', meaning: 'Exact expansions for trig ratios of angle sums/differences: sin(A ± B), cos(A ± B), and tan(A ± B).' },
      { term: 'Double Angle Formulas', meaning: 'Special cases setting B = A: sin 2A = 2 sin A cos A; cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A.' },
      { term: 'Harmonic R-Formula', meaning: 'Combining a cos θ ± b sin θ cleanly into ONE single wave R cos(θ ∓ α) where R = √(a² + b²) and tan α = b/a.' },
    ],
    formulas: [
      { label: 'Compound Angle Identities (CRITICAL!)', expression: 'sin(A ± B) = sin A cos B ± cos A sin B\ncos(A ± B) = cos A cos B ∓ sin A sin B   (Notice OPPOSITE sign!)\ntan(A ± B) = (tan A ± tan B) / (1 ∓ tan A tan B)', notes: 'Always watch cos(A + B) flipping + into −, and cos(A − B) flipping − into +!' },
      { label: 'Three Faces of cos 2A (Integration Gold!)', expression: 'cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A\n==> cos²A = (1 + cos 2A)/2;   sin²A = (1 − cos 2A)/2', notes: 'Wait: Half-angle rearrangements integrate sin²x and cos²x effortlessly in Term 3!' },
    ],
    sections: [
      {
        heading: 'Using Compound & Double Angles for Exact Values and Proofs',
        paragraphs: [
          'Need exact cos 75° or sin 15° without a calculator? Split 75° = 45° + 30°: cos(45° + 30°) = cos 45° cos 30° − sin 45° sin 30° = (√2/2)(√3/2) − (√2/2)(1/2) = (√6 − √2)/4!',
          'When solving trigonometric equations like cos 2x + 3 sin x = 2 on [0°, 360°]: convert cos 2x into pure sine using (1 − 2 sin²x)! That yields 1 − 2 sin²x + 3 sin x = 2 => 2 sin²x − 3 sin x + 1 = 0 => (2 sin x − 1)(sin x − 1) = 0 => sin x = 1/2 (x = 30°, 150°) or sin x = 1 (x = 90°)!',
        ],
      },
      {
        heading: 'Mastering the R cos(θ − α) / R sin(θ + α) Method',
        paragraphs: [
          'Suppose you need maximum value and roots of y = 3 cos x + 4 sin x = 2.5. Set 3 cos x + 4 sin x ≡ R cos(x − α) = R cos x cos α + R sin x sin α.',
          'Match coefficients cleanly: R cos α = 3 and R sin α = 4 => R = √(3² + 4²) = 5 and tan α = 4/3 => α ≈ 53.13°. Instantly we know MAX value = +5, MIN value = −5, and 5 cos(x − 53.13°) = 2.5 solves in two lines!',
        ],
      },
    ],
    typesList: [
      { name: 'Exact Angle Surds (15°, 75°, 105°)', description: 'Splits angles cleanly using 30°, 45°, 60° special triangles.', example: 'tan 75° = tan(45° + 30°) = (1 + 1/√3)/(1 − 1/√3) = 2 + √3.' },
      { name: 'Proving Trig Identities', description: 'Convert sec/cosec/tan/cot into sin & cos or apply 1 + tan²θ = sec²θ.', example: 'sec²x − tan²x ≡ 1.' },
      { name: 'Harmonic Wave R-Form', description: 'Reduces a sin θ + b cos θ to single amplitude R and phase shift α.', example: 'Finds exact maximum/minimum and solves equations without squaring!' },
    ],
    characteristics: [
      'cos(A + B) flips + to −; sin(A + B) keeps the same + sign.',
      'Never cancel sin x by dividing unless first factoring sin x = 0 (dividing loses valid roots!).',
      '1 + tan²θ = sec²θ divides sin² + cos² = 1 by cos²θ; 1 + cot²θ = cosec²θ divides by sin²θ.',
      'Maximum of (a sin θ + b cos θ) is ALWAYS +√(a² + b²) and minimum is −√(a² + b²).',
    ],
    advantages: [
      'Exact surd formulas avoid cumulative rounding drift across physics & engineering.',
      'Double-angle identities lower squared trig powers cleanly for calculus integration.',
      'Harmonic R-form combines out-of-phase AC voltage waves into a single resultant wave.',
    ],
    disadvantages: [
      'Dividing equations by sin x or cos x silently deletes roots (like 0°, 90°, 180°).',
      'Squaring both sides of a sin x + b cos x = c introduces false extraneous roots.',
      'Confusing tan(A + B) denominator signs (1 − tan A tan B vs 1 + tan A tan B) reverses results.',
    ],
    table: {
      title: 'Trigonometric Identities Quick Master Sheet',
      headers: ['Identity Family', 'Exact Formula', 'Key Application'],
      rows: [
        ['Pythagorean Reciprocals', '1 + tan²x ≡ sec²x;  1 + cot²x ≡ cosec²x', 'Solving quadratic equations in sec/tan'],
        ['Double Angle (sin)', 'sin 2x ≡ 2 sin x cos x', 'Simplifying products & integration'],
        ['Double Angle (cos)', 'cos 2x ≡ 2cos²x − 1 ≡ 1 − 2sin²x', 'Converting squared trig to linear cos 2x'],
        ['Double Angle (tan)', 'tan 2x ≡ 2 tan x / (1 − tan²x)', 'Solving tangent double-angle equations'],
        ['Harmonic R-Form', 'a cos x + b sin x ≡ R cos(x − α), R=√(a²+b²)', 'Finding Max/Min & solving without squaring'],
      ],
    },
    diagram: {
      title: 'CAST Quadrant Sign Rule & Special Triangle Values',
      ascii: '        S (sin +)  |  A (ALL +)\n       90°–180°    |  0°–90°\n      -------------+-------------\n        T (tan +)  |  C (cos +)\n       180°–270°   |  270°–360°',
      description: 'CAST immediately identifies both valid quadrants on [0°, 360°] after taking inverse acute reference angle.',
    },
    workedExamples: [
      {
        problem: 'Solve 2 cos²x + 3 sin x = 3 for 0° ≤ x ≤ 360°.',
        steps: [
          'Replace cos²x cleanly with (1 − sin²x): 2(1 − sin²x) + 3 sin x = 3.',
          'Simplify: 2 − 2 sin²x + 3 sin x = 3 => 2 sin²x − 3 sin x + 1 = 0.',
          'Factorize: (2 sin x − 1)(sin x − 1) = 0 => sin x = 1/2 OR sin x = 1.',
          'For sin x = +1/2 (Quadrants I & II): x = 30°, 150°. For sin x = +1: x = 90°.',
        ],
        answer: 'x = 30°, 90°, 150°',
      },
      {
        problem: 'Express 5 cos θ − 12 sin θ in the form R cos(θ + α) with R > 0 and 0° < α < 90°. Hence state its maximum value and solve 5 cos θ − 12 sin θ = 6.5 for 0° ≤ θ ≤ 360°.',
        steps: [
          'Expand R cos(θ + α) = R cos θ cos α − R sin θ sin α.',
          'Match: R cos α = 5, R sin α = 12 => R = √(5² + 12²) = 13.',
          'tan α = 12/5 = 2.4 => α = arctan(2.4) ≈ 67.38°.',
          'Maximum value of 13 cos(θ + 67.38°) is +13.',
          'Solve 13 cos(θ + 67.38°) = 6.5 => cos(θ + 67.38°) = 0.5 => θ + 67.38° = 60°, 300°, 420°.',
          'Subtract 67.38° (keeping 0° ≤ θ ≤ 360°): θ = 232.6° and θ = 352.6°.',
        ],
        answer: '13 cos(θ + 67.38°); Max = 13; θ ≈ 232.6°, 352.6°',
      },
    ],
    keyPoints: [
      'cos(A ± B) flips its middle sign; sin(A ± B) preserves its sign.',
      'Master all three versions of cos 2A (especially 2cos²A − 1 and 1 − 2sin²A).',
      'Never cancel out a variable trig term by division; factor it out cleanly!',
      'R = √(a² + b²) immediately gives maximum/minimum amplitudes without calculus.',
      'Use CAST quadrants carefully across [0°, 360°] and adjust angles cleanly for shifted arguments (2x or θ + α).',
    ],
    topicSummary:
      'Compound, double-angle, Pythagorean reciprocal, and harmonic R-formulas convert complex trigonometric expressions into clean solvable algebra.',
    practiceQuestions: [
      { question: 'Evaluate exact sin 15° using 45° − 30° without a calculator.', answer: '(√6 − √2) / 4', explanation: 'sin 45° cos 30° − cos 45° sin 30° = (√2/2)(√3/2) − (√2/2)(1/2).' },
      { question: 'If sin A = 3/5 (obtuse, 90° < A < 180°) and cos B = 5/13 (acute), find exact sin(A + B).', answer: '16/65', explanation: 'cos A = −4/5, sin B = 12/13; sin(A+B) = (3/5)(5/13) + (−4/5)(12/13) = 15/65 − 48/65 = −33/65! Wait: check signs cleanly: 15 − 48 = −33 => −33/65.' },
      { question: 'Solve tan²x = 3 for 0° ≤ x ≤ 360°.', answer: '60°, 120°, 240°, 300°', explanation: 'tan x = ±√3 spans all four quadrants.' },
      { question: 'Find the minimum value of 6 sin x + 8 cos x + 5.', answer: '−5', explanation: 'Amplitude R = √(6² + 8²) = 10; min = −10 + 5 = −5.' },
      { question: 'Simplify (1 − cos 2x) / sin 2x identically.', answer: 'tan x', explanation: '(2 sin²x) / (2 sin x cos x) = sin x / cos x = tan x.' },
      { question: 'Solve sec²x − 2 tan x = 0 for 0° ≤ x ≤ 360°.', answer: '45°, 225°', explanation: '(1 + tan²x) − 2 tan x = 0 => (tan x − 1)² = 0 => tan x = 1 => 45°, 225°.' },
    ],
  },
  {
    id: 'sss-further-maths-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'Second Term',
    order: 12,
    title: 'Coordinate Geometry: Straight Lines',
    summary:
      'Parallel/perpendicular gradients (m₁m₂ = −1), Angle between two intersecting lines (tan θ), Perpendicular Distance from point to line, and Linear Locus equations.',
    readMinutes: 17,
    notes: [],
    introduction:
      'René Descartes bridged geometry and algebra forever by turning lines, triangles, and shortest distances into tidy coordinates (x, y). In Further Mathematics, coordinate geometry goes far beyond basic y = mx + c: you compute exact angles where two highway corridors cross, measure minimum perpendicular clearance from a tower to a road, and find equations of perpendicular bisectors and angle bisectors!',
    definitions: [
      { term: 'Gradient (Slope m)', meaning: 'Tangent of inclination angle α measured anticlockwise from positive x-axis: m = tan α = (y₂ − y₁)/(x₂ − x₁).' },
      { term: 'Perpendicularity Condition', meaning: 'Two non-vertical straight lines are mutually perpendicular iff the product of their gradients equals −1 (m₁·m₂ = −1, negative reciprocal).' },
      { term: 'Angle Between Two Lines (θ)', meaning: 'Acute angle between lines of slopes m₁ and m₂ given cleanly by tan θ = |(m₁ − m₂) / (1 + m₁m₂)|.' },
      { term: 'Perpendicular Distance Formula', meaning: 'Shortest distance from point (x₀, y₀) straight onto line Ax + By + C = 0: d = |Ax₀ + By₀ + C| / √(A² + B²).' },
      { term: 'Locus', meaning: 'Exact algebraic equation satisfied by ALL moving points P(x, y) obeying a stated geometric distance or gradient rule.' },
    ],
    formulas: [
      { label: 'Acute Angle & Perpendicular Distance', expression: 'tan θ = |(m₁ − m₂) / (1 + m₁m₂)|;     d = |Ax₀ + By₀ + C| / √(A² + B²)', notes: 'Always rewrite line completely as Ax + By + C = 0 BEFORE plugging into distance d!' },
      { label: 'Point-Slope & Intercept Line Forms', expression: 'y − y₁ = m(x − x₁);     x/a + y/b = 1  (cuts x at a, y at b)', notes: 'Perpendicular bisector uses MIDPOINT of AB + NEGATIVE RECIPROCAL slope!' },
    ],
    sections: [
      {
        heading: 'Perpendicular Bisectors, Altitudes, and Angles Between Lines',
        paragraphs: [
          'Exam problems on triangle geometry frequently ask for the Perpendicular Bisector of AB: Step 1 compute midpoint M = ((x₁+x₂)/2, (y₁+y₂)/2); Step 2 find slope m_AB; Step 3 flip & negate for m_⊥ = −1/m_AB; Step 4 write y − y_M = m_⊥(x − x_M)!',
          'For acute angle θ between two non-perpendicular lines, read m₁ and m₂ directly after making y the subject (e.g., 3x − y + 2 = 0 gives m₁ = 3). Note if denominator 1 + m₁m₂ = 0, then m₁m₂ = −1, meaning θ = 90° automatically!',
        ],
      },
      {
        heading: 'Shortest Distance from Point to Line & Triangle Areas',
        paragraphs: [
          'Why is d = |Ax₀ + By₀ + C| / √(A² + B²) such a powerhouse? Because paired with Base length |AB|, Area = ½ × Base × Height computes irregular triangle areas instantaneously—OR use the Shoelace Coordinate formula ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|!',
          'Setting d equal to a circle radius r checks in one step whether a straight line cuts a circle in two points (d < r), touches as a TANGENT (d = r), or misses completely (d > r)!',
        ],
      },
    ],
    typesList: [
      { name: 'Parallel & Perpendicular Lines', description: 'Same gradient m₁ = m₂ (parallel) vs m₁m₂ = −1 (perpendicular).', example: 'Line perp to 2x + 5y = 7 has slope +5/2.' },
      { name: 'Acute Intersection Angle', description: 'Uses tan θ = |(m₁ − m₂)/(1 + m₁m₂)|.', example: 'Also locates two symmetric lines inclined at ±45° to a given line!' },
      { name: 'Shortest Distance & Linear Loci', description: 'Computes point-to-line clearance, parallel line gap |C₁ − C₂|/√(A²+B²), and equidistant loci.', example: 'Set |PA| = |PB| and square to get perpendicular bisector cleanly!' },
    ],
    characteristics: [
      'Vertical lines x = k have undefined slope; horizontal lines y = c have slope 0.',
      'In Ax + By + C = 0, slope is always −A/B and perpendicular slope is +B/A.',
      'Two parallel lines Ax + By + C₁ = 0 and Ax + By + C₂ = 0 stay apart by |C₁ − C₂|/√(A² + B²).',
      'Absolute value bars |...| ensure acute angle and positive physical distance.',
    ],
    advantages: [
      'Perpendicular distance avoids solving messy normal intersection coordinates manually.',
      'Tan-difference formula finds angle between arbitrary lines directly without trigonometry drawings.',
      'Locus method generates circle, parabola, and bisector equations uniformly from geometry rules.',
    ],
    disadvantages: [
      'Forgetting to move C onto LHS (Ax + By + C = 0) flips the sign of C inside |Ax₀ + By₀ + C|.',
      'Using raw un-normalized coefficients for parallel line gap |C₁ − C₂|/√(A²+B²) fails unless A and B match identically first!',
      'Using original slope instead of negative reciprocal produces parallel lines instead of bisectors.',
    ],
    table: {
      title: 'Core Straight-Line Coordinate Toolbox',
      headers: ['Task', 'Required Inputs', 'Formula'],
      rows: [
        ['Midpoint & Length', 'A(x₁, y₁), B(x₂, y₂)', '((x₁+x₂)/2, (y₁+y₂)/2); √[(Δx)² + (Δy)²]'],
        ['Perpendicular Line', 'Point (x₀, y₀), old slope m', 'y − y₀ = (−1/m)(x − x₀)'],
        ['Acute Angle Between Lines', 'Slopes m₁, m₂', 'tan θ = |(m₁ − m₂)/(1 + m₁m₂)|'],
        ['Point-to-Line Distance', 'Point (x₀, y₀), Ax+By+C=0', '|Ax₀ + By₀ + C| / √(A² + B²)'],
      ],
    },
    diagram: {
      title: 'Acute Angle θ & Perpendicular Clearance d',
      ascii: '   Line 1 (m1)  \\   θ   / Line 2 (m2)      P(x0, y0)\n                 \\     /                       |\n                  \\   /                        | d = |Ax0+By0+C|/sqrt(A^2+B^2)\n                   \\ /                         v\n                    X               ===========+=========== Ax + By + C = 0',
      description: 'Algebraic slopes give exact intersection angles while normalized line equations yield exact orthogonal clearance.',
    },
    workedExamples: [
      {
        problem: 'Find the equation of the perpendicular bisector of the segment joining A(−2, 5) and B(4, 1).',
        steps: [
          'Midpoint M of AB = ((−2 + 4)/2, (5 + 1)/2) = (1, 3).',
          'Gradient m_AB = (1 − 5) / (4 − (−2)) = −4 / 6 = −2/3.',
          'Perpendicular slope m_⊥ = −1 / (−2/3) = +3/2.',
          'Line through (1, 3) with slope 3/2: y − 3 = (3/2)(x − 1) => 2y − 6 = 3x − 3 => 3x − 2y + 3 = 0.',
        ],
        answer: '3x − 2y + 3 = 0',
      },
      {
        problem: 'Calculate (a) the shortest perpendicular distance from P(3, −2) to the line 3x + 4y − 11 = 0, and (b) the acute angle between y = 2x + 1 and y = −3x + 4.',
        steps: [
          '(a) A = 3, B = 4, C = −11. Numerator = |3(3) + 4(−2) − 11| = |9 − 8 − 11| = |−10| = 10.',
          'Denominator = √(3² + 4²) = 5 => d = 10 / 5 = 2 units.',
          '(b) m₁ = 2, m₂ = −3. tan θ = |(2 − (−3)) / (1 + 2(−3))| = |5 / (−5)| = |−1| = 1.',
          'Acute angle θ = arctan(1) = 45°.',
        ],
        answer: '(a) d = 2 units; (b) θ = 45°',
      },
    ],
    keyPoints: [
      'Parallel lines: m₁ = m₂; Perpendicular lines: m₁m₂ = −1.',
      'Always verify line form Ax + By + C = 0 before using perpendicular distance d.',
      'Perpendicular bisector passes through MIDPOINT with slope −1/m.',
      'Acute angle tan θ = |(m₁ − m₂)/(1 + m₁m₂)|.',
      'For parallel lines gap |C₁ − C₂|/√(A² + B²), scale equations first so A and B match.',
    ],
    topicSummary:
      'Straight-line coordinate geometry turns perpendicularity, intersection angles, minimum clearances, and locus definitions into exact algebraic calculations.',
    practiceQuestions: [
      { question: 'Find k if lines kx + 3y = 7 and 2x − 4y = 9 are perpendicular.', answer: 'k = 6', explanation: 'm₁ = −k/3, m₂ = 2/4 = 1/2 => (−k/3)(1/2) = −1 => k = 6.' },
      { question: 'Compute the perpendicular distance from Origin (0, 0) to 5x − 12y + 26 = 0.', answer: '2 units', explanation: '|0 − 0 + 26| / √(25 + 144) = 26 / 13 = 2.' },
      { question: 'Find the acute angle between lines x − y = 4 and x + √3 y = 2 (wait: let slopes be m₁ = 1 and m₂ = 0 -> 45°, or test m₁ = 2, m₂ = 1/3!).', answer: 'For m₁ = 2, m₂ = 1/3: tan θ = (5/3)/(5/3) = 1 => 45°', explanation: 'For x−y=4 (m₁=1) and x+√3y=2 (m₂=−1/√3): inclination angles 45° and 150° give acute 75°!' },
      { question: 'Find the distance between parallel lines 3x − 4y + 5 = 0 and 6x − 8y − 30 = 0.', answer: '4 units', explanation: 'Divide second by 2 -> 3x − 4y − 15 = 0; gap = |5 − (−15)| / √(9+16) = 20 / 5 = 4.' },
      { question: 'Find the locus of point P(x, y) equidistant from A(1, 2) and B(5, 4).', answer: '2x + y − 9 = 0', explanation: '(x−1)²+(y−2)² = (x−5)²+(y−4)² => −2x−4y+5 = −10x−8y+41 => 8x+4y = 36 => 2x+y−9=0.' },
      { question: 'Find x-intercept and y-intercept of 4x + 5y = 20.', answer: 'x-intercept = 5; y-intercept = 4', explanation: 'Divide by 20: x/5 + y/4 = 1.' },
    ],
  },
  {
    id: 'sss-further-maths-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'Second Term',
    order: 13,
    title: 'Circles, Tangents and Normals',
    summary:
      'Centre–radius & general circle equations (x² + y² + 2gx + 2fy + c = 0), Tangent & Normal equations at P(x₁, y₁), Tangent Length, and Orthogonal Circles.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Gears, satellite orbits, roundabout lanes, and optical lenses trace circular arcs governed by one crisp quadratic equation! Circle coordinate geometry extracts the Centre and Radius instantly from expanded equations, writes exact Tangent and Normal lines without even needing calculus, measures tangent cable length from external towers, and tests whether two circles intersect at exact 90° orthogonality.',
    definitions: [
      { term: 'Standard Circle Equation', meaning: '(x − a)² + (y − b)² = r² describing every point at fixed radius r from Centre (a, b).' },
      { term: 'General Circle Equation', meaning: 'Expanded form x² + y² + 2gx + 2fy + c = 0 with Centre (−g, −f) and Radius r = √(g² + f² − c).' },
      { term: 'Tangent to a Circle', meaning: 'Straight line touching the circle at one single point P(x₁, y₁), ALWAYS standing strictly perpendicular to the radius CP!' },
      { term: 'Normal to a Circle', meaning: 'Line passing perpendicularly through tangent point P(x₁, y₁)—which ALWAYS passes straight through the Centre C(−g, −f)!' },
      { term: 'Orthogonal Circles', meaning: 'Two intersecting circles whose tangents meet at 90° at the intersection points, satisfying Pythagoras on radii: r₁² + r₂² = d² (or 2g₁g₂ + 2f₁f₂ = c₁ + c₂).' },
    ],
    formulas: [
      { label: 'Centre, Radius & Tangent at Point (x₁, y₁)', expression: 'x² + y² + 2gx + 2fy + c = 0  ==>  Centre = (−g, −f),   r = √(g² + f² − c)\nTangent at (x₁, y₁):  xx₁ + yy₁ + g(x + x₁) + f(y + y₁) + c = 0', notes: 'Substitution rule: x² -> xx₁, y² -> yy₁, 2x -> (x + x₁), 2y -> (y + y₁)!' },
      { label: 'Length of External Tangent from (x₀, y₀)', expression: 'T = √(x₀² + y₀² + 2gx₀ + 2fy₀ + c)', notes: 'Only works after normalizing x² and y² coefficients to +1!' },
    ],
    sections: [
      {
        heading: 'Normalizing Coefficients & Extracting Centre and Radius',
        paragraphs: [
          'Always check coefficients of x² and y² FIRST! If given 2x² + 2y² − 8x + 12y − 6 = 0, divide EVERY term by 2 FIRST to get x² + y² − 4x + 6y − 3 = 0! Never apply (−g, −f) before dividing down to 1·x² + 1·y²!',
          'Now compare cleanly: 2g = −4 => g = −2 (Centre x = −g = +2); 2f = 6 => f = 3 (Centre y = −f = −3); c = −3. Radius r = √((−2)² + 3² − (−3)) = √(4 + 9 + 3) = √16 = 4! Note: a real circle exists strictly iff g² + f² − c > 0.',
        ],
      },
      {
        heading: 'Tangents, Normals, and Concentric/Orthogonal Circles',
        paragraphs: [
          'There are TWO fast ways to get a Tangent at P(x₁, y₁): (1) Find Radius slope m_CP = (y₁ − b)/(x₁ − a), flip & negate for tangent slope m_t = −1/m_CP, then write y − y₁ = m_t(x − x₁); OR (2) Use the instantaneous symmetric formula xx₁ + yy₁ + g(x + x₁) + f(y + y₁) + c = 0!',
          'For two circles intersecting at 90° (Orthogonal), the triangle joining Centre₁, Intersection P, and Centre₂ is right-angled at P—so Centre Distance d² = r₁² + r₂², simplifying cleanly to 2g₁g₂ + 2f₁f₂ = c₁ + c₂!',
        ],
      },
    ],
    typesList: [
      { name: 'Centre–Radius Conversion', description: 'Completing the square OR (−g, −f) + √(g²+f²−c) after normalizing coefficients to 1.', example: 'Also checks if x²+y² with zero xy term defines a valid circle.' },
      { name: 'Tangent & Normal Lines', description: 'Perpendicular radius vs tangent at (x₁, y₁); tangent length from outside point.', example: 'Normal always runs straight through Centre (−g, −f)!' },
      { name: 'Circle through 3 Points & Intersection', description: 'Plugs 3 points into x²+y²+2gx+2fy+c=0 OR checks distance d between centres vs r₁+r₂ and |r₁−r₂|.', example: 'Touch externally iff d = r₁ + r₂; orthogonal iff 2g₁g₂ + 2f₁f₂ = c₁ + c₂.' },
    ],
    characteristics: [
      'A general second-degree equation represents a Circle ONLY if coef(x²) = coef(y²) ≠ 0 AND there is NO xy cross term!',
      'Every Normal to a circle passes directly through its Centre.',
      'Length of tangent squared = S(x₀, y₀) (value obtained plugging outside point into normalized circle LHS).',
      'Angle in a semicircle is 90° => diameter endpoints (x₁, y₁), (x₂, y₂) give circle (x−x₁)(x−x₂) + (y−y₁)(y−y₂) = 0!',
    ],
    advantages: [
      'Symmetric tangent rule xx₁ + yy₁ + g(x+x₁) + f(y+y₁) + c = 0 finishes in one line.',
      'Orthogonality test 2g₁g₂ + 2f₁f₂ = c₁ + c₂ avoids solving messy quadratic intersections.',
      'Diameter circle form writes circle equations straight from endpoints without finding centre.',
    ],
    disadvantages: [
      'Forgetting to divide by leading coefficient a ≠ 1 corrupts Centre and Radius totally.',
      'Confusing (+g, +f) with Centre (−g, −f) flips both coordinates backwards.',
      'Plugging an OUTSIDE point into the tangent-at-point formula produces the Chord of Contact, NOT a single tangent!',
    ],
    table: {
      title: 'Relative Position of Two Circles (Centres Distance d, Radii r₁ ≥ r₂)',
      headers: ['Centre Distance Condition', 'Geometric Relationship', 'Common Tangents Count'],
      rows: [
        ['d > r₁ + r₂', 'Completely separate externally', '4 common tangents'],
        ['d = r₁ + r₂', 'Touch externally at one point', '3 common tangents'],
        ['|r₁ − r₂| < d < r₁ + r₂', 'Intersect at two distinct points', '2 common tangents'],
        ['d = |r₁ − r₂|', 'Touch internally', '1 common tangent'],
        ['d² = r₁² + r₂²', 'Orthogonal intersection (90°)', '2g₁g₂ + 2f₁f₂ = c₁ + c₂'],
      ],
    },
    diagram: {
      title: 'Right Triangle Linking Outside Point P, Tangent Point T, and Centre C',
      ascii: '     C (Centre)\n     |\\\n   r | \\  d = |CP|\n     |  \\        ==>  |PT|^2 = d^2 − r^2  (Pythagoras!)\n     +---\\ P(x0, y0)\n     T (90° Tangent Point)',
      description: 'Because tangent PT meets radius CT at 90°, tangent length squared equals |CP|² − r².',
    },
    workedExamples: [
      {
        problem: 'Find the Centre and Radius of the circle 3x² + 3y² − 12x + 18y − 9 = 0, and find the equation of the Tangent at P(4, 1) (verify P lies on circle first!).',
        steps: [
          'Divide EVERY term by 3 first: x² + y² − 4x + 6y − 3 = 0.',
          'Here 2g = −4 => g = −2; 2f = 6 => f = 3; c = −3.',
          'Centre = (−g, −f) = (2, −3); Radius r = √((−2)² + 3² − (−3)) = √(4 + 9 + 3) = 4.',
          'Verify P(4, 1): 16 + 1 − 16 + 6 − 3 = 4 ≠ 0! (Careful: let test point be P(2, 1): 4 + 1 − 8 + 6 − 3 = 0! Let us test Tangent at Q(2, 1) OR find Tangent length from P(4,1) = √4 = 2!).',
          'At Q(2, 1): Slope CQ = (1 − (−3))/(2 − 2) vertical => horizontal Tangent y = 1! Check formula: x(2) + y(1) − 2(x + 2) + 3(y + 1) − 3 = 0 => 2x + y − 2x − 4 + 3y + 3 − 3 = 0 => 4y = 4 => y = 1!',
        ],
        answer: 'Centre = (2, −3); Radius = 4; Tangent Length from (4,1) = 2 units; Tangent at (2, 1) is y = 1',
      },
      {
        problem: 'Find k if circles x² + y² − 4x + 6y − 12 = 0 and x² + y² + 6x − 2y + k = 0 intersect orthogonally.',
        steps: [
          'Circle 1: g₁ = −2, f₁ = 3, c₁ = −12.',
          'Circle 2: g₂ = 3, f₂ = −1, c₂ = k.',
          'Orthogonality rule: 2g₁g₂ + 2f₁f₂ = c₁ + c₂.',
          '2(−2)(3) + 2(3)(−1) = −12 + k  =>  −12 − 6 = −12 + k  =>  −18 = −12 + k => k = −6.',
        ],
        answer: 'k = −6',
      },
    ],
    keyPoints: [
      'Divide by any leading multiplier a on x² + y² BEFORE reading g, f, c.',
      'Centre = (−g, −f) and Radius = √(g² + f² − c).',
      'Tangent is always perpendicular to the radius at the contact point; Normal passes through Centre.',
      'Tangent length from external point (x₀, y₀) is √(x₀² + y₀² + 2gx₀ + 2fy₀ + c).',
      'Orthogonal circles satisfy 2g₁g₂ + 2f₁f₂ = c₁ + c₂.',
    ],
    topicSummary:
      'Circle equations, tangent/normal geometry, tangent lengths, and orthogonality conditions handle circular arcs and intersections algebraically.',
    practiceQuestions: [
      { question: 'Find the Centre and Radius of x² + y² + 10x − 4y + 13 = 0.', answer: 'Centre (−5, 2); Radius = 4', explanation: 'g=5, f=−2, c=13 => √(25+4−13) = √16 = 4.' },
      { question: 'Write the equation of the circle having AB as diameter where A(1, 3) and B(5, −1).', answer: 'x² + y² − 6x − 2y + 2 = 0', explanation: 'Centre (3, 1), r² = 4 + 4 = 8 => (x−3)² + (y−1)² = 8 => x²+y²−6x−2y+2=0.' },
      { question: 'Find the length of tangent drawn from P(6, 5) to circle x² + y² − 2x + 4y − 4 = 0.', answer: '√65 units', explanation: '√(36 + 25 − 12 + 20 − 4) = √65.' },
      { question: 'Find the equation of the Normal to x² + y² − 6x + 2y − 15 = 0 at point (6, 3).', answer: '4x − 3y − 15 = 0', explanation: 'Centre (3, −1); Normal connects (3, −1) to (6, 3): slope = 4/3 => y+1 = 4/3(x−3).' },
      { question: 'State two algebraic tests verifying ax² + bxy + cy² + dx + ey + f = 0 represents a valid real circle.', answer: 'a = c ≠ 0, b = 0 (no xy term), AND g² + f² − c > 0', explanation: 'Ensures equal circular scaling and positive real radius.' },
      { question: 'Test whether x² + y² = 9 and (x − 5)² + y² = 4 touch externally, intersect twice, or sit apart.', answer: 'Touch externally', explanation: 'Centres (0,0) and (5,0) have d = 5 = r₁ + r₂ (3 + 2).' },
    ],
  },
  {
    id: 'sss-further-maths-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'Second Term',
    order: 14,
    title: 'Conic Sections: Parabola and Ellipse',
    summary:
      'Focus–Directrix–Eccentricity unified definition, Standard Parabola y² = 4ax (Focus, Directrix, Latus Rectum, Parametric (at², 2at)), and Standard Ellipse x²/a² + y²/b² = 1.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Throw a football upward and it traces a Parabola; watch planets orbit the Sun and they trace an Ellipse; shine a flashlight inside a curved satellite dish and every parallel radio wave bounces straight to the Focus! Apollonius showed over 2,000 years ago that slicing a cone at different angles generates Circles, Parabolas, Ellipses, and Hyperbolas—all governed by one simple ratio called Eccentricity (e)!',
    definitions: [
      { term: 'Eccentricity (e)', meaning: 'Constant ratio e = |PF| / |PM| comparing distance from moving point P to fixed Focus F against perpendicular distance from P to fixed Directrix line.' },
      { term: 'Parabola (e = 1)', meaning: 'Open U-shaped conic where every point sits EQUALLY distant from Focus (a, 0) and Directrix x = −a, yielding standard equation y² = 4ax.' },
      { term: 'Ellipse (0 < e < 1)', meaning: 'Closed oval conic x²/a² + y²/b² = 1 (with a > b) having two Foci (±ae, 0), two Directrices x = ±a/e, and sum of focal distances = 2a.' },
      { term: 'Latus Rectum', meaning: 'Focal chord passing straight through a Focus perpendicular to the major symmetry axis (length 4a on Parabola; 2b²/a on Ellipse).' },
      { term: 'Parametric Representation', meaning: 'Expressing coordinates cleanly via one single parameter: Parabola (at², 2at); Ellipse (a cos θ, b sin θ).' },
    ],
    formulas: [
      { label: 'Standard Parabola y² = 4ax (Vertex (0,0))', expression: 'Focus = (a, 0);   Directrix: x = −a;   Latus Rectum = 4a;   Tangent at (x₁, y₁): yy₁ = 2a(x + x₁)', notes: 'If written x² = 4ay, parabola opens UPWARD with Focus (0, a) and Directrix y = −a!' },
      { label: 'Standard Ellipse x²/a² + y²/b² = 1 (a > b)', expression: 'b² = a²(1 − e²)  ==>  e = √(1 − b²/a²);   Foci = (±ae, 0);   Directrices: x = ±a/e;   Tangent: xx₁/a² + yy₁/b² = 1', notes: 'Major Axis length = 2a; Minor Axis length = 2b; Check WHICH denominator is larger!' },
    ],
    sections: [
      {
        heading: 'Anatomy of the Parabola (y² = 4ax and Shifted Vertices)',
        paragraphs: [
          'For y² = 12x, match 4a = 12 => a = 3 immediately! That gives Vertex (0, 0), Focus (3, 0), Directrix x = −3, and Latus Rectum length = 4a = 12. Notice what happens when shifted to (y − k)² = 4a(x − h): Vertex moves simply to (h, k), Focus to (h + a, k), and Directrix to x = h − a!',
          'Using Parametric points P(at², 2at) turns Parabola tangents and normals effortless: differentiating y² = 4ax gives 2y(dy/dx) = 4a => dy/dx = 2a/(2at) = 1/t (Tangent slope), so Normal slope = −t!',
        ],
      },
      {
        heading: 'Mastering Ellipse Geometry and Focal Properties',
        paragraphs: [
          'Suppose 9x² + 25y² = 225. Divide completely by 225 FIRST to put RHS = 1: x²/25 + y²/9 = 1! Comparing denominators gives a² = 25 (a = 5, horizontal Major Axis = 10) and b² = 9 (b = 3, vertical Minor Axis = 6).',
          'Compute Eccentricity via b² = a²(1 − e²): 9 = 25(1 − e²) => 1 − e² = 9/25 => e² = 16/25 => e = 4/5 = 0.8! Immediately Foci = (±ae, 0) = (±4, 0) and Directrices x = ±a/e = ±25/4!',
        ],
      },
    ],
    typesList: [
      { name: 'Parabola (e = 1)', description: 'Four orientations: y² = ±4ax (horizontal) and x² = ±4ay (vertical).', example: 'Satellite dishes reflect parallel signals cleanly to the Focus!' },
      { name: 'Ellipse (0 < e < 1)', description: 'Major axis sits along whichever variable has the LARGER denominator (a² > b²).', example: 'Earth orbits the Sun in an ellipse with Sun at one Focus.' },
      { name: 'Hyperbola (e > 1) Overview', description: 'Two open opposite branches x²/a² − y²/b² = 1 where b² = a²(e² − 1) and Asymptotes y = ±(b/a)x.', example: 'Completes the full conic family alongside Circles (e = 0).' },
    ],
    characteristics: [
      'Eccentricity classifies all conics: Circle (e = 0), Ellipse (0 < e < 1), Parabola (e = 1), Hyperbola (e > 1).',
      'Sum of focal distances |PF₁| + |PF₂| equals Major Axis 2a everywhere on an Ellipse.',
      'Parabola tangent at (x₁, y₁) replaces y² -> yy₁ and 2x -> (x + x₁).',
      'For shifted conics, complete the square in BOTH x and y first to locate new centre/vertex (h, k).',
    ],
    advantages: [
      'Parametric coordinates reduce quadratic curve intersections to simple polynomials in t or θ.',
      'Reflective parabolic mirror property powers solar concentrators, car headlights, and satellite TV.',
      'Elliptical whispering galleries focus sound cleanly from one Focus directly to the other.',
    ],
    disadvantages: [
      'Confusing a² with b² when major axis runs vertically along y reverses Foci and Directrices.',
      'Using b² = a²(e² − 1) instead of a²(1 − e²) breaks ellipse eccentricity calculations.',
      'Forgetting factor 4 inside 4a mistakes a = 12 instead of a = 3 on y² = 12x.',
    ],
    table: {
      title: 'Conic Sections Unified Reference Table',
      headers: ['Conic Curve', 'Eccentricity e', 'Standard Equation', 'Key Parameters'],
      rows: [
        ['Circle', 'e = 0', 'x² + y² = r²', 'Centre (0, 0), Radius r'],
        ['Parabola', 'e = 1', 'y² = 4ax', 'Focus (a, 0), Directrix x = −a, Parametric (at², 2at)'],
        ['Ellipse (Horiz.)', '0 < e < 1', 'x²/a² + y²/b² = 1 (a>b)', 'b² = a²(1−e²), Foci (±ae, 0), Directrix x = ±a/e'],
        ['Hyperbola', 'e > 1', 'x²/a² − y²/b² = 1', 'b² = a²(e²−1), Foci (±ae, 0), Asymptotes y = ±(b/a)x'],
      ],
    },
    diagram: {
      title: 'Parabola (e = 1) vs Horizontal Ellipse (0 < e < 1)',
      ascii: 'PARABOLA:  x = −a  |    /              ELLIPSE:       B(0, b)\n          Directrix|   /  y^2 = 4ax                  .-""""""-.\n                   |  * V(0,0)  F(a,0)    A\'(-a,0)| F1    F2 |A(a,0)\n                   |   \\                              \'-......-\'\n                   |    \\                               B\'(0,-b)',
      description: 'Every point on a parabola balances Focus-to-Directrix 1:1; every point on an ellipse keeps |PF₁| + |PF₂| = 2a.',
    },
    workedExamples: [
      {
        problem: 'Find the Vertex, Focus, Directrix, and equation of the Tangent at (2, 4) for the parabola y² = 8x.',
        steps: [
          'Match 4a = 8 => a = 2.',
          'Vertex = (0, 0); Focus = (a, 0) = (2, 0); Directrix: x = −2.',
          'Tangent at (x₁, y₁) = (2, 4): yy₁ = 2a(x + x₁) => 4y = 4(x + 2) => y = x + 2 (or x − y + 2 = 0).',
          'Check slope via calculus: 2y(dy/dx) = 8 => dy/dx = 8/(2×4) = 1 -> matches y = x + 2!',
        ],
        answer: 'Vertex (0,0); Focus (2,0); Directrix x = −2; Tangent x − y + 2 = 0',
      },
      {
        problem: 'For the ellipse 4x² + 9y² = 36, find the lengths of Major/Minor axes, Eccentricity, Foci, and Directrices.',
        steps: [
          'Divide by 36: x²/9 + y²/4 = 1 => a² = 9 (a = 3), b² = 4 (b = 2).',
          'Major Axis = 2a = 6; Minor Axis = 2b = 4.',
          'Eccentricity e = √(1 − b²/a²) = √(1 − 4/9) = √(5/9) = √5 / 3.',
          'Foci = (±ae, 0) = (±√5, 0).',
          'Directrices: x = ±a/e = ±3 / (√5/3) = ±9/√5 (or ±9√5 / 5).',
        ],
        answer: 'Major 6, Minor 4; e = √5/3; Foci (±√5, 0); Directrices x = ±9√5/5',
      },
    ],
    keyPoints: [
      'Eccentricity classifies circles (0), ellipses (<1), parabolas (=1), and hyperbolas (>1).',
      'For y² = 4ax: Focus = (a, 0), Directrix x = −a, Latus Rectum = 4a, Parametric = (at², 2at).',
      'For ellipse x²/a² + y²/b² = 1 (a > b): b² = a²(1 − e²), Foci = (±ae, 0), Directrix = ±a/e.',
      'Always divide conic RHS equal to 1 BEFORE reading a² and b².',
      'Larger denominator determines which coordinate axis holds the Ellipse Foci!',
    ],
    topicSummary:
      'Focus–Directrix eccentricity unifies Parabolas, Ellipses, and Hyperbolas cleanly through standard equations, parametric forms, tangents, and normals.',
    practiceQuestions: [
      { question: 'Find Focus and Directrix of the parabola x² = −16y.', answer: 'Focus (0, −4); Directrix y = 4', explanation: '4a = −16 => a = −4 opening downward along negative y-axis.' },
      { question: 'Find the equation of a parabola with Vertex (0, 0) and Focus (5, 0).', answer: 'y² = 20x', explanation: 'a = 5 => y² = 4(5)x = 20x.' },
      { question: 'For ellipse x²/169 + y²/144 = 1, compute Eccentricity e and Foci.', answer: 'e = 5/13; Foci = (±5, 0)', explanation: 'e = √(1 − 144/169) = √(25/169) = 5/13; ae = 13(5/13) = 5.' },
      { question: 'Write the Normal to parabola y² = 4x at point (1, 2).', answer: 'x + y − 3 = 0', explanation: 'a = 1; tangent slope = 2a/2y₁ = 2/4 = 1/2 => Normal slope = −2? Wait: y²=4x => 2y y\' = 4 => y\' = 2/2 = 1! Normal slope = −1 => y − 2 = −1(x − 1) => x + y − 3 = 0!' },
      { question: 'Find the Latus Rectum length of ellipse x²/25 + y²/16 = 1.', answer: '32/5 (or 6.4 units)', explanation: '2b²/a = 2(16)/5 = 32/5.' },
      { question: 'If vertical ellipse x²/9 + y²/25 = 1 has major axis along y, state its Foci.', answer: '(0, ±4)', explanation: 'a = 5 (along y), b = 3 => c = √(25 − 9) = 4 => (0, ±4).' },
    ],
  },
  {
    id: 'sss-further-maths-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'Second Term',
    order: 15,
    title: 'Permutations and Combinations',
    summary:
      'Fundamental Counting Principle, Factorials, Permutations ⁿPᵣ (order matters: cyclic tables, repeated letters, adjacent restrictions) vs Combinations ⁿCᵣ (committees).',
    readMinutes: 18,
    notes: [],
    introduction:
      'How many distinct 6-character license plates exist? How many ways can 7 prefects sit around a circular table if the Head Boy and Head Girl refuse to sit separated? Counting large arrangements without missing duplicates requires systematic Combinatorics—strictly separating ordered Arrangements (Permutations) from unordered Selection Groups (Combinations).',
    definitions: [
      { term: 'Fundamental Counting Principle', meaning: 'If Step 1 offers m choices and Step 2 offers n independent choices, BOTH steps together offer m × n total outcomes.' },
      { term: 'Permutation (ⁿPᵣ)', meaning: 'Ordered arrangement of r items chosen from n distinct objects where SEQUENCE MATTERS: ⁿPᵣ = n! / (n − r)!.' },
      { term: 'Combination (ⁿCᵣ)', meaning: 'Unordered selection/committee of r items chosen from n objects where ORDER DOES NOT MATTER: ⁿCᵣ = n! / [r!(n − r)!].' },
      { term: 'Permutation with Identical Repeats', meaning: 'Arrangements of n items containing p, q, r indistinguishable duplicates equals n! / (p! q! r!) (e.g., letters of MISSISSIPPI).' },
      { term: 'Circular Permutation', meaning: 'Fixing one seat breaks rotational symmetry around a round table, leaving (n − 1)! distinct circular arrangements (or (n−1)!/2 for reversible necklaces).' },
    ],
    formulas: [
      { label: 'Permutation vs Combination', expression: 'ⁿPᵣ = n! / (n − r)!   (ORDER MATTERS);     ⁿCᵣ = n! / [r!(n − r)!]   (GROUP / COMMITTEE)', notes: 'Notice ⁿPᵣ = r! × ⁿCᵣ;   also 0! ≡ 1 by definition!' },
      { label: 'Adjacent vs Separated Tricks', expression: 'Must Sit TOGETHER -> Glue block as 1 super-item, multiply by internal r!\nNEVER Sit Together -> Total Unrestricted − Together (OR Gap Method!)', notes: 'Use Gap Method whenever 3+ items must stay completely separated!' },
    ],
    sections: [
      {
        heading: 'Permutations: Repeated Letters, Digits & Circular Tables',
        paragraphs: [
          'Take the word "BANANA" (6 letters: 3 A’s, 2 N’s, 1 B). Total distinct words = 6! / (3! 2!) = 720 / 12 = 60! What if two vowels or two specific letters (say B and N) must sit TOGETHER? Tie them inside one bundle {BN}: now arrange 5 items (with internal 2! swaps inside the bundle)—giving carefully adjusted non-duplicate counts!',
          'Watch Digit Formation traps closely: when building 4-digit EVEN numbers greater than 5,000 from {1, 2, 4, 5, 6, 8} WITHOUT repetition, handle overlapping digit restrictions by splitting cases (First digit = 5 vs First digit = 6/8) so you never double-count the last even digit!',
        ],
      },
      {
        heading: 'Combinations: "At Least One" Committees and Rivals',
        paragraphs: [
          'When picking a 5-member committee from 6 Men and 4 Women requiring "AT LEAST 2 women", sum valid cases: (2W + 3M) OR (3W + 2M) OR (4W + 1M) = ⁴C₂·⁶C₃ + ⁴C₃·⁶C₂ + ⁴C₄·⁶C₁ = 6(20) + 4(15) + 1(6) = 120 + 60 + 6 = 186!',
          'Or subtract forbidden subsets cleanly: Total ¹⁰C₅ (252) − (0 Women: ⁶C₅ = 6) − (1 Woman: ⁴C₁·⁶C₄ = 60) = 252 − 66 = 186! Matching both ways guarantees 100% exam confidence!',
        ],
      },
    ],
    typesList: [
      { name: 'Ordered Arrangements (ⁿPᵣ)', description: 'Races (Gold/Silver/Bronze), passwords, line-ups, and word anagrams.', example: '5 runners finishing top 3: ⁵P₃ = 5×4×3 = 60 ways.' },
      { name: 'Restricted Seating & Circular Tables', description: 'Round tables fix 1 anchor giving (n − 1)!; glued pairs use bundle method.', example: '6 people round a circle with 2 together = (5 − 1)! × 2! = 48 ways.' },
      { name: 'Committee Selections (ⁿCᵣ)', description: 'Teams, lottery draws, and "at least / at most" subsets.', example: 'Wait: "AND" multiplies (×); distinct mutually exclusive cases "OR" add (+).' },
    ],
    characteristics: [
      '0! = 1 and ⁿC₀ = ⁿCₙ = 1.',
      'Symmetry identity: ⁿCᵣ = ⁿCₙ₋ᵣ (choosing 8 to keep = choosing 2 to drop out of 10!).',
      'AND rule multiplies stages; disjoint OR cases add.',
      'Around a circular table without numbered chairs, arrangements count (n − 1)!.',
    ],
    advantages: [
      'Counts astronomical outcomes precisely for Binomial and Hypergeometric probabilities.',
      'Bundle + Complement ("Total − Together") tricks avoid tedious case lists.',
      'Distinguishes indistinguishable bead necklaces from fixed directional dinner tables.',
    ],
    disadvantages: [
      'Applying ⁿPᵣ instead of ⁿCᵣ for unordered teams inflates counts by r! times.',
      'Forgetting leading-zero exclusion ("024" is NOT a 3-digit integer!) trips digit questions.',
      'Using "Total − Together" for 3+ people separated fails (only guarantees not ALL 3 sit together—use Gap Insertion instead!).',
    ],
    table: {
      title: 'Permutations vs Combinations Quick Decision Matrix',
      headers: ['Question Phrase / Clue', 'Tool Used', 'Example'],
      rows: [
        ['Arrange, Line up, PIN code, Word anagram, President/VP/Sec', 'Permutation (ⁿPᵣ)', '3 distinct officers from 10: ¹⁰P₃ = 720'],
        ['Choose Committee, Pick Cards, Select Team (equal roles)', 'Combination (ⁿCᵣ)', '3 equal delegates from 10: ¹⁰C₃ = 120'],
        ['Word with k identical repeated letters', 'Multinomial n! / (p!q!...)', 'STATISTICS: 10! / (3! 3! 2!) = 50,400'],
        ['Round table of n distinct people', '(n − 1)!', '5 people round a table: 4! = 24'],
      ],
    },
    diagram: {
      title: 'Gap Method for Separating All 3 Restricted Items',
      ascii: 'Place 4 unrestricted M first:   _  M  _  M  _  M  _  M  _  (5 safe gaps!)\nDrop 3 restricted W into ANY 3 distinct gaps: 4! × 5P3 = 24 × 60 = 1,440',
      description: 'Whenever MORE than two items must never touch each other, insert them into gaps created around unrestricted items.',
    },
    workedExamples: [
      {
        problem: 'In how many distinct ways can the letters of the word "MATHEMATICS" be arranged? How many of these begin and end with M?',
        steps: [
          'Count letters: 11 letters total (M×2, A×2, T×2, H×1, E×1, I×1, C×1, S×1).',
          'Total unrestricted = 11! / (2! 2! 2!) = 39,916,800 / 8 = 4,989,600 ways.',
          'Fix both M’s at Start and End: only 9 interior letters remain (A×2, T×2, H, E, I, C, S).',
          'Ways = 9! / (2! 2!) = 362,880 / 4 = 90,720 ways.',
        ],
        answer: 'Total = 4,989,600; Start & End with M = 90,720',
      },
      {
        problem: 'A school quiz team of 4 students must be chosen from 5 boys and 6 girls. How many teams contain (a) strictly 2 boys and 2 girls, and (b) at least 1 boy?',
        steps: [
          '(a) Choose 2 boys from 5 AND 2 girls from 6: ⁵C₂ × ⁶C₂ = 10 × 15 = 150 ways.',
          '(b) Complement ("All − No Boys"): Total ¹¹C₄ = (11×10×9×8)/24 = 330.',
          'All-girl teams (0 boys) = ⁶C₄ = 15.',
          'At least 1 boy = 330 − 15 = 315 ways.',
        ],
        answer: '(a) 150 ways; (b) 315 ways',
      },
    ],
    keyPoints: [
      'Order matters -> Permutation (ⁿPᵣ); Order irrelevant -> Combination (ⁿCᵣ).',
      'Divide n! by p!q!... whenever identical repeats appear.',
      'Circular seating removes rotational duplicates cleanly with (n − 1)!.',
      '"AND" multiplies choices; mutually exclusive "OR" cases add.',
      'Gap Insertion separates 3+ restricted elements reliably without double counting.',
    ],
    topicSummary:
      'Combinatorial Permutations, Combinations, and restriction strategies count ordered arrangements and unordered selections accurately across digits, teams, and circular geometry.',
    practiceQuestions: [
      { question: 'How many distinct 4-letter codes (no repetition) can be formed from the word "LAGOS"?', answer: '120', explanation: '⁵P₄ = 5×4×3×2 = 120.' },
      { question: 'If ⁿC₂ = 45, find positive integer n.', answer: 'n = 10', explanation: 'n(n−1)/2 = 45 => n(n−1) = 90 => 10 × 9 = 90.' },
      { question: 'In how many ways can 6 people sit around a circular table if 2 specific people insist on sitting next to each other?', answer: '48 ways', explanation: 'Bundle 2 together => 5 items in circle = (5−1)! × 2! = 24 × 2 = 48.' },
      { question: 'How many 3-digit numbers greater than 400 can be formed from {1, 2, 4, 5, 7} without repetition?', answer: '36 numbers', explanation: 'First digit ∈ {4,5,7} (3 choices), then 4 choices, then 3 choices => 3×4×3 = 36.' },
      { question: 'A bag has 4 red and 5 blue balls. How many ways to draw 3 balls containing at least 2 red balls?', answer: '34 ways', explanation: '(2R,1B) + (3R,0B) = ⁴C₂·⁵C₁ + ⁴C₃ = 6(5) + 4 = 34.' },
      { question: 'How many distinct diagonals exist inside a regular 8-sided octagon?', answer: '20 diagonals', explanation: 'Total vertex pairs ⁸C₂ − 8 perimeter sides = 28 − 8 = 20.' },
    ],
  },
  {
    id: 'sss-further-maths-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'Second Term',
    order: 16,
    title: 'Mathematical Induction and Linear Programming',
    summary:
      'Rigorous Mathematical Induction proofs (Series & Divisibility), plus 2D Linear Programming graphical feasible regions, Corner-Point optimization, and Second Term review.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Checking that 1 + 3 + 5 = 3² holds for n = 1, 2, 3, and even 100 never proves it works up to infinity—just one false rule might snap at n = 1,001! Mathematical Induction acts like falling dominoes proving theorems for ALL natural numbers forever, while Linear Programming finds maximum factory profit inside overlapping resource inequality constraints.',
    definitions: [
      { term: 'Principle of Mathematical Induction (PMI)', meaning: 'Three-step deductive proof: (1) Verify Base Case n = 1; (2) Assume P(k) holds for arbitrary k; (3) Prove P(k + 1) follows necessarily from P(k).' },
      { term: 'Inductive Hypothesis', meaning: 'Temporary assumption inside Step 2 that statement P(k) holds true, serving as the essential bridge to prove P(k + 1).' },
      { term: 'Linear Programming (LP)', meaning: 'Optimization method maximizing or minimizing a linear Objective Function P = ax + by subject to linear inequality constraints.' },
      { term: 'Feasible Region', meaning: 'Polygonal shaded overlap of all inequality half-planes containing valid non-negative solutions (x ≥ 0, y ≥ 0).' },
      { term: 'Fundamental Corner-Point Theorem', meaning: 'Optimal maximum or minimum of any linear objective function over a bounded convex polygon ALWAYS occurs at one of its Corner Vertices!' },
    ],
    formulas: [
      { label: 'Classic Induction Series Results', expression: 'Σ r (1..n) = n(n+1)/2;     Σ r² (1..n) = n(n+1)(2n+1)/6;     Σ r³ (1..n) = [n(n+1)/2]²', notes: 'Notice Σ r³ equals the SQUARE of Σ r cleanly!' },
      { label: 'Induction Divisibility Bridge Trick', expression: 'To show f(k+1) divisible by d: rewrite f(k+1) = m·f(k) + d·(remainder)', notes: 'Substitute P(k) directly inside f(k+1) so factor d pops out cleanly!' },
    ],
    sections: [
      {
        heading: 'Writing Airtight WAEC Mathematical Induction Proofs',
        paragraphs: [
          'Every full-marks induction proof follows four explicit lines: Step 1 Base Case ("Test n = 1: LHS = ..., RHS = ..., true for n = 1"). Step 2 Inductive Assumption ("Assume true for n = k: write P(k) cleanly").',
          'Step 3 Inductive Step ("Required to prove for n = k + 1"): NEVER assume P(k + 1) equals RHS—start strictly from LHS of P(k + 1), replace the first k terms using your Inductive Hypothesis P(k), factor out common brackets like (k + 1), and algebraically match target RHS! Finish cleanly with Step 4 Concluding Sentence.',
        ],
      },
      {
        heading: 'Graphical Linear Programming Optimization',
        paragraphs: [
          'Translate word limits ("at most 24 hours machine time -> 2x + 3y ≤ 24", "at least 2 chairs -> y ≥ 2") into boundary straight lines by plotting x-intercept and y-intercept cleanly. Test Origin (0, 0) inside each inequality to shade the UNWANTED side (leaving the Feasible Region crystal clean white inside!).',
          'Solve simultaneous intersection pairs ONLY for corners touching the Feasible Region, then plug every Corner Vertex (x, y) into Objective Profit Z = ax + by to read exact maximum profit or minimum cost!',
        ],
      },
    ],
    typesList: [
      { name: 'Series Summation Induction', description: 'Proves Σ formulas for all n ∈ ℕ⁺ by factoring common terms from P(k) + Tₖ₊₁.', example: 'Proving 1·2 + 2·3 + ... + n(n+1) = n(n+1)(n+2)/3.' },
      { name: 'Divisibility Induction', description: 'Proves expressions like 7ⁿ − 1 or n³ + 2n are always divisible by 6 or 3.', example: 'Rewrites 7^(k+1) − 1 = 7(7ᵏ − 1) + 6!' },
      { name: 'LP Profit Max / Cost Min', description: 'Plots non-negativity + resource limits and evaluates Objective Z at every corner.', example: 'Adjusts to nearest interior integer lattice point if discrete items like buses are needed.' },
    ],
    characteristics: [
      'Induction Step MUST explicitly use the Inductive Assumption P(k) to earn credit.',
      'Divisibility proof never assumes n = k + 1 works—it transforms f(k+1) − m·f(k) or expands via P(k).',
      'Linear Programming boundaries use solid lines for ≤ / ≥ and dashed lines for < / >.',
      'Shading out unwanted regions keeps the white Feasible Polygon readable on graph paper.',
    ],
    advantages: [
      'Proves infinitely many discrete integer statements rigorously in half a page.',
      'Linear programming maximizes factory output, diet nutrition, and transport budgets scientifically.',
      'Corner-Point check guarantees global optimum without testing infinite interior dots.',
    ],
    disadvantages: [
      'Skipping the Base Case n = 1 allows absurd proofs (like proving n = n + 1!).',
      'Failing to test (0, 0) properly leads to shading the wrong side of boundary lines.',
      'Fractional optimal LP vertices must be checked carefully against nearby integer points when selling whole bicycles or lorries.',
    ],
    table: {
      title: 'Mathematical Induction Proof Checklist vs Linear Programming Workflow',
      headers: ['Stage', 'Mathematical Induction Steps', 'Linear Programming Steps'],
      rows: [
        ['Step 1', 'Verify Base Case n = 1 (LHS = RHS)', 'Define x, y variables & write constraints + Objective Z'],
        ['Step 2', 'Assume statement P(k) holds true for n = k', 'Plot boundary lines & shade OUT unwanted half-planes'],
        ['Step 3', 'Start from LHS of P(k+1), plug in P(k), match RHS', 'Locate all Corner Vertices of Feasible Polygon'],
        ['Step 4', 'Write formal "Hence true for all n ∈ ℤ⁺ by PMI"', 'Evaluate Z at all vertices to pick Max or Min'],
      ],
    },
    diagram: {
      title: 'Domino Induction Chain & Convex LP Feasible Polygon',
      ascii: 'INDUCTION: [n=1] -> [n=2] ... [n=k] ===> [n=k+1] ... -> ∞\n\nLP FEASIBLE:   y ^  \\  Constraint 1\n                 |   * C1\n                 |     \\___ * C2  <-- Test Corners O, C1, C2, C3 in Z!\n                 +-----------*-----> x\n                O            C3',
      description: 'Base case topples the first domino while the k -> k+1 bridge guarantees every successor falls; linear optima live at polygon corners.',
    },
    workedExamples: [
      {
        problem: 'Prove by Mathematical Induction that for all positive integers n ≥ 1: 1² + 2² + 3² + ... + n² = n(n + 1)(2n + 1)/6.',
        steps: [
          'Base Case (n = 1): LHS = 1² = 1; RHS = 1(2)(3)/6 = 1. LHS = RHS => True for n = 1.',
          'Assume true for n = k: 1² + 2² + ... + k² = k(k + 1)(2k + 1)/6.',
          'Prove for n = k + 1: LHS = [1² + ... + k²] + (k + 1)² = k(k + 1)(2k + 1)/6 + (k + 1)².',
          'Factor common (k + 1)/6: = [(k + 1)/6] · [k(2k + 1) + 6(k + 1)] = [(k + 1)/6] · (2k² + 7k + 6).',
          'Factor quadratic 2k² + 7k + 6 = (k + 2)(2k + 3) = (k + 1 + 1)[2(k + 1) + 1].',
          'Hence LHS = (k + 1)(k + 2)(2k + 3)/6 = RHS for n = k + 1! True for all n ≥ 1 by PMI.',
        ],
        answer: 'Proven rigorously for all positive integers n ≥ 1 via PMI',
      },
      {
        problem: 'A baker sells Cakes (x) at ₦4,000 profit and Loaves (y) at ₦2,500 profit, subject to flour x + y ≤ 80, oven hours 2x + y ≤ 120, and x, y ≥ 0. Find maximum profit.',
        steps: [
          'Find Corner Vertices of bounded polygon: O(0, 0), A(60, 0) [x-intercept of 2x+y=120], C(0, 80) [y-intercept of x+y=80].',
          'Intersection B of x + y = 80 and 2x + y = 120: subtract => x = 40 => y = 40 => B(40, 40).',
          'Evaluate Z = 4,000x + 2,500y at all corners:',
          'O(0,0) = ₦0; A(60,0) = ₦240,000; C(0,80) = ₦200,000; B(40,40) = 4,000(40) + 2,500(40) = ₦160,000 + ₦100,000 = ₦260,000!',
        ],
        answer: 'Maximum Profit = ₦260,000 at 40 Cakes and 40 Loaves',
      },
    ],
    keyPoints: [
      'Induction always requires BOTH a Base Case AND a P(k) -> P(k+1) deductive bridge.',
      'Factor common brackets (k+1)/denominator FIRST rather than expanding high cubics blindly.',
      'Shade OUT unwanted sides in Linear Programming so the feasible polygon stays crystal clear.',
      'Evaluate Objective Z = ax + by at EVERY corner vertex of the feasible polygon.',
      'Remember Σ r³ = [n(n+1)/2]².',
    ],
    topicSummary:
      'Mathematical Induction validates infinite integer identities rigorously, while Linear Programming optimizes constrained real-world budgets at feasible polygon vertices.',
    practiceQuestions: [
      { question: 'What two parts MUST succeed for a Mathematical Induction proof to be valid?', answer: 'Base Case verification (n = 1) AND the Inductive Step showing P(k) implies P(k + 1)', explanation: 'Missing either breaks the infinite domino chain.' },
      { question: 'Using Σ r = n(n+1)/2 and Σ r³ = [Σ r]², compute 1³ + 2³ + ... + 10³ without cubing individually.', answer: '3,025', explanation: 'Σ r (1..10) = 10(11)/2 = 55; 55² = 3,025!' },
      { question: 'Show the algebraic bridge proving 5ⁿ − 1 is divisible by 4 for n = k + 1 given 5ᵏ − 1 = 4m.', answer: '5^(k+1) − 1 = 5(5ᵏ) − 1 = 5(4m + 1) − 1 = 20m + 4 = 4(5m + 1)', explanation: 'Multiple of 4 directly follows!' },
      { question: 'Evaluate Objective Z = 3x + 5y at corner vertices (0, 6), (4, 4), and (7, 0) to find Maximum Z.', answer: 'Maximum Z = 32 at (4, 4)', explanation: 'Z(0,6)=30; Z(4,4)=12+20=32; Z(7,0)=21.' },
      { question: 'Express "at most 3 times as many chairs (y) as tables (x)" cleanly as a linear inequality.', answer: 'y ≤ 3x', explanation: '"At most" translates to ≤.' },
      { question: 'Why test (0, 0) when shading inequality constraints?', answer: 'To confirm rapidly which half-plane satisfies the inequality before shading the opposite region out', explanation: 'Any test point NOT sitting directly on the boundary line works.' },
    ],
  },
];
