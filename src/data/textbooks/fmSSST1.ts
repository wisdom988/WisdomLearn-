import type { ExtraSubjectTopic } from '../../types';

export const FM_SSS_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'fm-1',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'First Term',
    order: 1,
    title: 'Set Theory, Mapping and Binary Operations',
    summary:
      'Algebra of sets, 3-circle Venn diagrams, Functions & Injective/Surjective/Bijective Mappings, Composite/Inverse functions, and Binary Operation tables (Identity, Inverse, Closure).',
    readMinutes: 19,
    notes: [],
    introduction:
      'Further Mathematics sharpens ordinary high-school algebra into rigorous abstract structures used by software engineers, cryptographers, and physicists. Before tackling polynomials or calculus, every Further Maths student masters three foundational pillars: classifying logical collections cleanly (Set Theory), linking inputs to outputs precisely (Mappings & Functions), and inventing custom arithmetic rules (Binary Operations).',
    definitions: [
      { term: 'Universal Set & Complement (A′)', meaning: 'Complete domain set U under study; A′ contains every element of U NOT belonging to subset A.' },
      { term: 'De Morgan’s Laws', meaning: 'Set dual identities: (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.' },
      { term: 'Injective (One-to-One) vs Surjective (Onto) Mapping', meaning: 'Injective maps distinct domain inputs to distinct codomain outputs; Surjective hits EVERY codomain element (Range = Codomain); Bijective satisfies BOTH so an Inverse exists.' },
      { term: 'Composite Function (f ∘ g)(x)', meaning: 'Sequential mapping f(g(x)) applying inner function g first, then outer function f onto the result.' },
      { term: 'Binary Operation (*)', meaning: 'Rule combining any two elements a, b from a set S to produce a unique result a * b—characterized by Closure, Commutativity, Associativity, Identity (e), and Inverse (a⁻¹).' },
    ],
    formulas: [
      { label: 'Three-Set Inclusion–Exclusion Principle', expression: 'n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C)', notes: 'Always fill the innermost triple intersection x = n(A∩B∩C) FIRST inside Venn diagrams!' },
      { label: 'Identity & Inverse for Binary Operation *', expression: 'Identity e: a * e = e * a = a;   Inverse a⁻¹: a * a⁻¹ = a⁻¹ * a = e', notes: 'Find Identity e FIRST before attempting to solve for Inverse a⁻¹!' },
    ],
    sections: [
      {
        heading: 'Three-Circle Venn Diagrams and Domain/Range Restrictions',
        paragraphs: [
          'When solving 3-subject survey problems (say Maths, Physics, Further Maths), NEVER double-count "Physics and Maths" if the prompt says "15 offer BOTH Maths and Physics" rather than "ONLY Maths and Physics". Represent the triple overlap by x, subtract x cleanly from each twin overlap ("a − x"), and subtract all slices inside each full circle before equating Total = n(U).',
          'For functions f(x), exclude values dividing by ZERO from the Domain (e.g., f(x) = 3/(2x − 6) excludes x = 3) and exclude negative inputs under even square roots √(x − 2) (requires x ≥ 2).',
        ],
      },
      {
        heading: 'Testing Binary Operations Step-by-Step',
        paragraphs: [
          'Suppose a * b = a + b + 2ab over real numbers ℝ. Commutative test checks whether a * b = b * a (here b + a + 2ba matches!). Associative test checks whether (a * b) * c = a * (b * c).',
          'To find Identity e: solve a * e = a => a + e + 2ae = a => e(1 + 2a) = 0 => e = 0! To find Inverse a⁻¹: solve a * a⁻¹ = e (0) => a + a⁻¹ + 2aa⁻¹ = 0 => a⁻¹(1 + 2a) = −a => a⁻¹ = −a / (1 + 2a), undefined ONLY at a = −1/2!',
        ],
      },
    ],
    typesList: [
      { name: 'One-to-One (Injective) Function', description: 'Passes the Horizontal Line Test: f(x₁) = f(x₂) implies x₁ = x₂.', example: 'f(x) = 3x − 5 on ℝ (whereas x² fails on ℝ!).' },
      { name: 'Composite & Inverse Functions', description: 'Order matters: generally f(g(x)) ≠ g(f(x)). Inverse f⁻¹ swaps x and y.', example: 'If f(x) = 2x + 3, then f⁻¹(x) = (x − 3)/2.' },
      { name: 'Finite Cayley Operation Tables', description: 'Grid displaying x * y on small modular sets (e.g., mod 5).', example: 'Commutative tables appear symmetric across the main top-left to bottom-right diagonal!' },
    ],
    characteristics: [
      'A function exists ONLY if every domain element maps to exactly ONE codomain image.',
      'Only Bijective (both 1-to-1 and Onto) mappings possess a well-defined Inverse function.',
      'An Identity element e must be constant—independent of the chosen operand a.',
      'In Cayley tables, diagonal symmetry instantly proves Commutativity.',
    ],
    advantages: [
      'Set logic prevents overlaps in probability, statistics, and database SQL queries.',
      'Function composition models multi-stage physics transformations and programming pipelines.',
      'Binary operation axioms form the bedrock of abstract algebra (Groups & Cryptography).',
    ],
    disadvantages: [
      'Reversing composite order (g∘f vs f∘g) is a classic algebraic error trap.',
      'Forgetting domain exclusions (division by zero on inverses) invalidates solutions.',
      'Confusing "A and B ONLY" with "A and B total" corrupts 3-set Venn equations.',
    ],
    table: {
      title: 'Binary Operation Axioms Summary for S under *',
      headers: ['Property', 'Algebraic Condition', 'How to Test Quickly'],
      rows: [
        ['Closure', 'a * b ∈ S for all a, b ∈ S', 'Check if division/negatives escape set S'],
        ['Commutativity', 'a * b = b * a', 'Swap a and b in formula; check equality'],
        ['Associativity', '(a * b) * c = a * (b * c)', 'Expand LHS and RHS completely separately'],
        ['Identity (e)', 'a * e = e * a = a', 'Solve for e; verify e has NO "a" inside it'],
        ['Inverse (a⁻¹)', 'a * a⁻¹ = e', 'Substitute solved e first, then isolate a⁻¹'],
      ],
    },
    diagram: {
      title: 'Injective vs Bijective Mapping Arrow Diagrams',
      ascii: 'Domain X -> Codomain Y (BIJECTIVE)      Composite Chain:\n   1  --------->  a                    x ---> [ g ] ---> g(x) ---> [ f ] ---> f(g(x))\n   2  --------->  b                    Inverse f⁻¹ reverses every arrow cleanly!',
      description: 'Bijective mappings pair elements strictly one-for-one with no leftover codomain elements, guaranteeing invertibility.',
    },
    workedExamples: [
      {
        problem: 'Given f(x) = 3x − 2 and g(x) = (x + 1)/4 for x ∈ ℝ, find (a) f(g(x)), (b) g(f(x)), and (c) (f ∘ g)⁻¹(x).',
        steps: [
          '(a) f(g(x)) = 3[(x + 1)/4] − 2 = (3x + 3 − 8)/4 = (3x − 5)/4.',
          '(b) g(f(x)) = [(3x − 2) + 1]/4 = (3x − 1)/4 (Notice f∘g ≠ g∘f!).',
          '(c) Let y = (3x − 5)/4 => 4y = 3x − 5 => 3x = 4y + 5 => x = (4y + 5)/3.',
          'Swap variables back: (f ∘ g)⁻¹(x) = (4x + 5)/3.',
        ],
        answer: 'f(g(x)) = (3x−5)/4; g(f(x)) = (3x−1)/4; (f∘g)⁻¹(x) = (4x+5)/3',
      },
      {
        problem: 'A binary operation * on ℝ is defined by a * b = a + b − ab. (a) Find the identity element e. (b) Find the inverse of x, stating any excluded value of x.',
        steps: [
          '(a) Solve a * e = a => a + e − ae = a => e(1 − a) = 0 => e = 0 (Verify: 0 * a = 0 + a − 0 = a).',
          '(b) Solve x * x⁻¹ = e (0) => x + x⁻¹ − x·x⁻¹ = 0 => x⁻¹(1 − x) = −x.',
          'Divide by (1 − x): x⁻¹ = −x / (1 − x) = x / (x − 1), valid provided x ≠ 1 (no inverse exists for x = 1!).',
        ],
        answer: 'Identity e = 0; Inverse x⁻¹ = x / (x − 1) for x ≠ 1',
      },
    ],
    keyPoints: [
      'Start 3-set Venn diagrams from the innermost triple intersection x outward.',
      'De Morgan: (A∪B)′ = A′∩B′ and (A∩B)′ = A′∪B′.',
      'A function possesses an inverse ONLY if it is Bijective (1-to-1 and Onto).',
      '(f ∘ g)(x) applies g first, then f; usually f∘g ≠ g∘f.',
      'Always solve Binary Identity e before solving Inverse a⁻¹.',
    ],
    topicSummary:
      'Set logic, bijective/composite mappings, and binary operation axioms build the exact structural reasoning behind advanced algebra and computer science.',
    practiceQuestions: [
      { question: 'In a class of 50 students, 30 take Biology, 25 take Chemistry, and 5 take neither. How many take BOTH?', answer: '10 students', explanation: '30 + 25 − x + 5 = 50 => 60 − x = 50 => x = 10.' },
      { question: 'If f(x) = (2x + 1)/(x − 3), state the excluded domain value and find f⁻¹(x).', answer: 'x ≠ 3; f⁻¹(x) = (3x + 1)/(x − 2) for x ≠ 2', explanation: 'y(x−3) = 2x+1 => x(y−2) = 3y+1 => f⁻¹(x) = (3x+1)/(x−2).' },
      { question: 'Define a * b = 2a + b on integers ℤ. Is * Commutative? Is * Associative?', answer: 'Neither Commutative nor Associative', explanation: '1*2 = 4 ≠ 2*1 = 5; (1*2)*3 = 4*3 = 11 ≠ 1*(2*3) = 1*7 = 9.' },
      { question: 'Given a ⊗ b = ab / 3 on positive reals ℝ⁺, find the identity element e and inverse of 6.', answer: 'e = 3; 6⁻¹ = 3/2 (or 1.5)', explanation: 'a·e/3 = a => e = 3; 6·6⁻¹/3 = 3 => 6⁻¹ = 9/6 = 1.5.' },
      { question: 'If g(x) = x² + 1 and h(x) = 2x − 3, evaluate g(h(2)).', answer: '2', explanation: 'h(2) = 2(2) − 3 = 1; g(1) = 1² + 1 = 2.' },
      { question: 'Simplify (A′ ∩ B) ∪ (A ∩ B) using set laws.', answer: 'B', explanation: 'Factor B: (A′ ∪ A) ∩ B = U ∩ B = B.' },
    ],
  },
  {
    id: 'sss-further-maths-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'First Term',
    order: 2,
    title: 'Indices, Surds and Logarithms',
    summary:
      'Fractional/negative index equations, conjugate surd rationalization, and advanced Laws of Logarithms including Change of Base problems.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Exact science rarely works with tidy integers: triangles yield √2 and √3, bacterial growth climbs exponentially as 2ᵗ, and earthquake Richter scales compress trillions via logarithms. Further Mathematics elevates indices, irrational surds, and logarithms into rapid algebraic tools capable of solving quadratic-in-disguise index equations and multi-base logarithmic identities cleanly without a calculator.',
    definitions: [
      { term: 'Indices (Exponents)', meaning: 'Superscript power notation aⁿ indicating repeated multiplication—extended to negative reciprocals a⁻ⁿ = 1/aⁿ and fractional roots a^(m/n) = (ⁿ√a)ᵐ.' },
      { term: 'Surd', meaning: 'Irrational root of a rational number that cannot simplify cleanly into a whole fraction (e.g., √2, 3√5, √7), kept exact rather than rounded decimals.' },
      { term: 'Conjugate Surd Pair', meaning: 'Twin binomial surds (a + √b) and (a − √b) whose product cancels all square roots cleanly via Difference of Two Squares: a² − b!' },
      { term: 'Logarithm', meaning: 'Inverse of exponentiation: log_a(N) = x means aˣ = N (valid for base a > 0, a ≠ 1, and argument N > 0).' },
      { term: 'Change of Base Law', meaning: 'Formula converting any unfamiliar base b to base c: log_b(x) = log_c(x) / log_c(b), giving the shortcut log_b(a) = 1 / log_a(b).' },
    ],
    formulas: [
      { label: 'Core Laws of Logarithms', expression: 'log(MN) = log M + log N;   log(M/N) = log M − log N;   log(Mᵏ) = k·log M;   log_a(a) = 1;   log_a(1) = 0', notes: 'Wait: log(M + N) CANNOT split into log M + log N!' },
      { label: 'Surd Conjugation & Quadratic Indices', expression: '1/(p√a + q√b)  ×  (p√a − q√b)/(p√a − q√b) = (p√a − q√b)/(p²a − q²b)', notes: 'Always rationalize EVERY denominator completely in final answers!' },
    ],
    sections: [
      {
        heading: 'Solving Disguised Quadratic Indicial Equations',
        paragraphs: [
          'Equations like 2^(2x+1) − 9(2ˣ) + 4 = 0 intimidate students until using laws of powers cleanly: rewrite 2^(2x+1) as 2¹ · (2ˣ)² = 2y² (letting y = 2ˣ > 0)!',
          'Solving 2y² − 9y + 4 = 0 factors cleanly into (2y − 1)(y − 4) = 0, giving y = 1/2 (= 2⁻¹ => x = −1) or y = 4 (= 2² => x = 2). Remember: ALWAYS reject negative y roots because aˣ > 0 for every real x!',
        ],
      },
      {
        heading: 'Surd Simplification and Change-of-Base Logarithms',
        paragraphs: [
          'Split composite radicals by pulling out the LARGEST perfect square factor: √75 − √27 + √12 = 5√3 − 3√3 + 2√3 = 4√3. To rationalize denominators like (3 + √2)/(2 − √2), multiply top AND bottom by conjugate (2 + √2), turning the denominator into rational 4 − 2 = 2!',
          'In Change-of-Base questions like log_x(9) + log_3(x) = 3, convert log_x(9) = 2 / log_3(x) first, let u = log_3(x), and solve the resulting quadratic!',
        ],
      },
    ],
    typesList: [
      { name: 'Indicial Equations', description: 'Same-base equating (aᶠ = aᵍ => f = g) and hidden quadratic substitution y = aˣ.', example: '3^(2x) − 10(3ˣ) + 9 = 0 yields x = 0 or x = 2.' },
      { name: 'Rationalized Surds & Square Roots of Surds', description: 'Expressing √(p + 2√q) cleanly as √m + √n where m + n = p and mn = q.', example: '√(7 + 4√3) = √(7 + 2√12) = √4 + √3 = 2 + √3!' },
      { name: 'Logarithmic Identities', description: 'Product, Quotient, Power, and Change-of-Base equations checking extraneous roots (>0).', example: 'Reject x ≤ 0 inside log(x)!' },
    ],
    characteristics: [
      'a⁰ = 1 for every nonzero base a; 0⁰ is indeterminate.',
      'Domain of log_a(x) demands strictly x > 0 (logarithms of negative numbers or 0 do not exist in ℝ).',
      '(a√b + c√d)(a√b − c√d) always rationalizes cleanly to a²b − c²d.',
      'Reciprocal base identity: log_b(a) · log_a(b) = 1.',
    ],
    advantages: [
      'Keeps trigonometry and geometry roots (like sin 60° = √3/2) 100% exact without rounding error.',
      'Logarithms convert explosive exponential growth curves into straight lines (y = mx + c).',
      'Powers and logs compress astronomy scales, decibels, and pH chemistry seamlessly.',
    ],
    disadvantages: [
      'Forgetting to reject negative values inside log arguments produces invalid extraneous answers.',
      'Illegal splitting like √(a² + b²) ≠ a + b or log(a + b) ≠ log a + log b traps careless students.',
      'Unrationalized surds lose method marks in WAEC Paper 2.',
    ],
    table: {
      title: 'Common Algebraic Traps vs Exact Rules',
      headers: ['Common Trap (WRONG!)', 'Exact Correct Law', 'Quick Numerical Proof'],
      rows: [
        ['√(a + b) = √a + √b', 'Cannot split across + / −', '√(9 + 16) = √25 = 5 ≠ 3 + 4 = 7'],
        ['log(x + y) = log x + log y', 'log(xy) = log x + log y', 'log(100) = log(10×10) = 1+1 = 2'],
        ['(x²)³ = x⁵', '(x²)³ = x^(2×3) = x⁶', '(2²)³ = 4³ = 64 = 2⁶ ≠ 2⁵'],
        ['x⁻² = −x²', 'x⁻² = 1 / x²', '2⁻² = 1/4 ≠ −4'],
      ],
    },
    diagram: {
      title: 'Exponential <-> Logarithmic Inverse Mirror',
      ascii: 'Exponential:  y = bˣ   <===>   Logarithm:  x = log_b(y)\n   Example:  3⁴ = 81   <===>   log₃(81) = 4',
      description: 'Base b remains identical in both forms; the exponent becomes the logarithm output.',
    },
    workedExamples: [
      {
        problem: 'Solve cleanly: 3^(2x+1) − 28(3ˣ) + 9 = 0.',
        steps: [
          'Rewrite 3^(2x+1) = 3¹ · (3ˣ)² = 3(3ˣ)².',
          'Let y = 3ˣ (noting y > 0): 3y² − 28y + 9 = 0.',
          'Factorize cleanly: (3y − 1)(y − 9) = 0 => y = 1/3 or y = 9.',
          'Back-substitute y = 3ˣ: 3ˣ = 3⁻¹ => x = −1;   3ˣ = 3² => x = 2.',
        ],
        answer: 'x = −1 or x = 2',
      },
      {
        problem: 'Simplify completely without decimals: (4 + √3)/(2 − √3) − √48.',
        steps: [
          'Rationalize first term by multiplying top and bottom by conjugate (2 + √3):',
          'Numerator = (4 + √3)(2 + √3) = 8 + 4√3 + 2√3 + 3 = 11 + 6√3.',
          'Denominator = 2² − (√3)² = 4 − 3 = 1.',
          'Simplify √48 = √(16 × 3) = 4√3.',
          'Subtract: (11 + 6√3) − 4√3 = 11 + 2√3.',
        ],
        answer: '11 + 2√3',
      },
    ],
    keyPoints: [
      'Use y = aˣ to convert multi-term indicial equations into standard quadratics.',
      'Rationalize surd denominators using conjugates (p − √q).',
      'Change of Base: log_b(x) = log_c(x) / log_c(b), and log_b(a) = 1 / log_a(b).',
      'Always test logarithmic roots back in the original equation so arguments stay strictly > 0.',
      'Pull largest perfect square out of √N before adding like surds.',
    ],
    topicSummary:
      'Mastery of exponent substitutions, conjugate surd algebra, and change-of-base logarithms unlocks exact solutions across equations, series, and calculus.',
    practiceQuestions: [
      { question: 'Solve 2^(2x) − 12(2ˣ) + 32 = 0.', answer: 'x = 2 or x = 3', explanation: 'Let y = 2ˣ: y² − 12y + 32 = 0 => (y−4)(y−8) = 0 => y = 4 or 8 => x = 2, 3.' },
      { question: 'Express (6 − √5)/(3 + √5) in the form a + b√5 where a, b are rational.', answer: '(23 − 9√5)/4  (i.e. 23/4 − 9/4 √5)', explanation: 'Multiply by (3 − √5): (18 − 9√5 + 5)/(9 − 5) = (23 − 9√5)/4.' },
      { question: 'Solve log₃(x) + log₃(x − 8) = 2.', answer: 'x = 9 (reject x = −1)', explanation: 'log₃[x(x−8)] = 2 => x² − 8x = 9 => (x−9)(x+1) = 0. x = −1 fails domain x > 0.' },
      { question: 'Evaluate log₂(5) × log₅(8) cleanly.', answer: '3', explanation: 'Change of base: (ln 5 / ln 2) × (ln 8 / ln 5) = log₂(8) = 3.' },
      { question: 'Evaluate (27/8)^(-2/3).', answer: '4/9', explanation: 'Flip negative power: (8/27)^(2/3) = (2/3)² = 4/9.' },
      { question: 'Find positive √(11 − 2√30) in exact surd form √m − √n.', answer: '√6 − √5', explanation: '6 + 5 = 11 and 6 × 5 = 30; since 6 > 5, positive root is √6 − √5.' },
    ],
  },
  {
    id: 'sss-further-maths-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'First Term',
    order: 3,
    title: 'Exponential and Logarithmic Equations',
    summary:
      'Solving non-matching base exponentials via logs, simultaneous exponential/log systems, linearizing power/exponential laws (y = axⁿ and y = abˣ), and decay models.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Real laboratory curves rarely fit tidy straight lines: radioactive isotopes decay as N = N₀e⁻ᵏᵗ, compound bank interest climbs exponentially, and orbital periods obey Kepler power laws T = kRⁿ. Taking logarithms turns curved exponential and power laws straight—letting engineers extract exact growth rates from straight-line gradients and solve equations where bases refuse to match!',
    definitions: [
      { term: 'Transcendental Exponential Equation', meaning: 'Equation where unknowns sit in exponents with coprime bases (e.g., 3ˣ⁺¹ = 5ˣ) requiring logarithms on both sides to bring exponents down.' },
      { term: 'Natural Logarithm (ln x)', meaning: 'Logarithm to Euler’s constant base e ≈ 2.71828, written log_e(x) or ln(x), central to continuous compounding and calculus.' },
      { term: 'Linearizing Transformation', meaning: 'Applying log₁₀ or ln to convert curved formulas (y = axⁿ or y = abˣ) into straight-line form Y = mX + c.' },
      { term: 'Doubling Time & Half-Life', meaning: 'Constant time required for an exponential quantity to double (2 = bᵗ) or halve (0.5 = e⁻ᵏᵗ).' },
      { term: 'Change-of-Base Quadratic Log System', meaning: 'Simultaneous equations combining differing bases or products like log_y(x) and xy = k solved by substitution.' },
    ],
    formulas: [
      { label: 'Two Classic Linearizations (y = mx + c)', expression: '1. Power Law y = a·xⁿ  ==>  log y = n·log x + log a   (Plot log y vs log x; Slope = n, Intercept = log a)\n2. Exponential y = a·bˣ ==>  log y = (log b)·x + log a  (Plot log y vs x; Slope = log b, Intercept = log a)', notes: 'Check WHICH variables sit on the X-axis! x stays un-logged in y = abˣ!' },
      { label: 'Coprime Base Exponent Solver', expression: 'a^(f(x)) = b^(g(x))   ==>   f(x)·log(a) = g(x)·log(b)', notes: 'Group all x-terms together and factor cleanly!' },
    ],
    sections: [
      {
        heading: 'Solving Mixed-Base Exponential & Logarithmic Systems',
        paragraphs: [
          'Suppose 5^(2x − 1) = 3^(x + 2). Neither 5 nor 3 shares a common integer base—so take log₁₀ (or ln) across BOTH sides: (2x − 1)log 5 = (x + 2)log 3. Expand brackets cleanly: 2x log 5 − log 5 = x log 3 + 2 log 3, collect x on the left, and isolate x = (2 log 3 + log 5) / (2 log 5 − log 3)!',
          'For simultaneous pairs like 2ˣ · 4ʸ = 128 and log₂(x) + log₂(y) = 1, reduce the first to common base 2 (x + 2y = 7) and combine logs on the second (xy = 2), then solve cleanly by quadratic substitution!',
        ],
      },
      {
        heading: 'Reducing Non-Linear Scientific Laws to Straight Lines',
        paragraphs: [
          'Experimental physicists love straight lines because slopes and y-intercepts measure constants cleanly! For y = kxⁿ, log₁₀ y = n log₁₀ x + log₁₀ k: plotting Y = log₁₀ y vertically against X = log₁₀ x horizontally gives straight line gradient m = n and y-intercept c = log₁₀ k (so k = 10ᶜ!).',
          'By contrast, for compound decay y = A e⁻ᵏˣ, plotting ln y vertically against plain x horizontally yields gradient m = −k and y-intercept c = ln A (so A = eᶜ)!',
        ],
      },
    ],
    typesList: [
      { name: 'Coprime Base Exponentials', description: 'Apply log₁₀ or ln to drop exponents into linear algebra.', example: '2ˣ = 7 => x = log 7 / log 2 ≈ 2.807.' },
      { name: 'Simultaneous Log-Index Systems', description: 'Convert indices to linear equations and combine logs into products.', example: 'log_x(y) + log_y(x) = 5/2 solves via u + 1/u = 5/2.' },
      { name: 'Log-Linear Graph Calibration', description: 'Transforms curved empirical data tables into Y = mX + c.', example: 'Extracts experimental exponents n and growth bases b.' },
    ],
    characteristics: [
      'Taking logs preserves inequalities ONLY when base > 1 (for base < 1 like 0.5, inequality flips!).',
      'In y = abˣ, plot log y against x (semi-log); in y = axⁿ, plot log y against log x (log-log).',
      'Exponential growth curves explode faster than any polynomial as x -> ∞.',
      'Always retain exact log fractions until final calculator decimal rounding.',
    ],
    advantages: [
      'Linearization turns noisy lab curves into measurable straight-line gradients.',
      'Solves exact compound-interest investment years and half-life timelines cleanly.',
      'Simultaneous base conversions unite exponentiation and algebra seamlessly.',
    ],
    disadvantages: [
      'Confusing semi-log (against x) with log-log (against log x) ruins intercept constants.',
      'Logs cannot handle zero or negative y-measurements in physical data.',
      'Rounding intermediate logs too early introduces severe final exponent drift.',
    ],
    table: {
      title: 'Linearizing Laws into Y = mX + c',
      headers: ['Non-Linear Curve', 'Logarithmic Form', 'Plot Axes (Y vs X)', 'Slope (m) & Intercept (c)'],
      rows: [
        ['y = a·xⁿ (Power Law)', 'log y = n·log x + log a', 'log y vs log x', 'm = n;   c = log a (=> a = 10ᶜ)'],
        ['y = a·bˣ (Exponential)', 'log y = (log b)·x + log a', 'log y vs x', 'm = log b (=> b = 10ᵐ);   c = log a'],
        ['y = A·e^(kx) (Natural)', 'ln y = kx + ln A', 'ln y vs x', 'm = k;   c = ln A (=> A = eᶜ)'],
      ],
    },
    diagram: {
      title: 'Curved Exponential y = abˣ Transformed to Straight Semi-Log Line',
      ascii: '   y ^         /               log y ^      /\n     |        / (Curved)             |     /  Slope = log b\n     |     __/                       |    /   Intercept = log a\n     +-----------> x                 +-------------> x',
      description: 'Taking log y flattens exponential acceleration into a constant straight-line gradient.',
    },
    workedExamples: [
      {
        problem: 'Solve 2^(x + 1) = 3^(2x − 1), leaving your answer in exact logarithms and to 3 significant figures.',
        steps: [
          'Take common log₁₀ on both sides: (x + 1)log 2 = (2x − 1)log 3.',
          'Expand: x log 2 + log 2 = 2x log 3 − log 3.',
          'Collect x terms: log 2 + log 3 = x(2 log 3 − log 2)  =>  log 6 = x log(9/2).',
          'Exact answer: x = (log 2 + log 3) / (2 log 3 − log 2) = log 6 / log 4.5 ≈ 0.7782 / 0.6532 ≈ 1.19.',
        ],
        answer: 'x = log(6) / log(4.5) ≈ 1.19 (3 s.f.)',
      },
      {
        problem: 'Solve the simultaneous system: 3ˣ · 9ʸ = 27  and  log₂(y + 1) − log₂(x) = 1.',
        steps: [
          'From Equation 1: 3ˣ · (3²)ʸ = 3³ => x + 2y = 3.',
          'From Equation 2: log₂[(y + 1)/x] = 1 => (y + 1)/x = 2¹ = 2 => y + 1 = 2x => x = (y + 1)/2.',
          'Substitute into Eq 1: (y + 1)/2 + 2y = 3 => y + 1 + 4y = 6 => 5y = 5 => y = 1.',
          'Find x = (1 + 1)/2 = 1. (Check: x=1 > 0 and y+1=2 > 0 valid!).',
        ],
        answer: 'x = 1, y = 1',
      },
    ],
    keyPoints: [
      'Take log₁₀ or ln on both sides whenever bases cannot match.',
      'Semi-log plot (log y vs x) linearizes y = abˣ with slope log b.',
      'Log-log plot (log y vs log x) linearizes y = axⁿ with slope n.',
      'Reject solutions producing x ≤ 0 inside any log(x) term.',
      'Use u = log_b(x) substitution for equations mixing log_x(b) and log_b(x).',
    ],
    topicSummary:
      'Exponential and logarithmic equations unify growth/decay modelling, mixed-base systems, and graphical straight-line reduction across pure and applied mathematics.',
    practiceQuestions: [
      { question: 'Solve 5ˣ = 20 correct to 2 decimal places (given log₁₀ 2 = 0.3010).', answer: 'x ≈ 1.86', explanation: 'x = log 20 / log 5 = (1 + 0.3010) / (1 − 0.3010) = 1.3010 / 0.6990 ≈ 1.86.' },
      { question: 'If P = 500(1.08)ᵗ represents a savings account, in how many years does P reach ₦1,000?', answer: 't = log 2 / log 1.08 ≈ 9.01 years', explanation: '1.08ᵗ = 2 => t = ln 2 / ln 1.08 ≈ 9.01 years.' },
      { question: 'When log₁₀ y is plotted against log₁₀ x for y = kxⁿ, the straight line has slope −2 and y-intercept 0.6990. Find k and n.', answer: 'n = −2, k ≈ 5', explanation: 'Slope directly gives n = −2; log₁₀ k = 0.6990 => k ≈ 10^0.6990 ≈ 5.' },
      { question: 'Solve log₂(x) + 4 log_x(2) = 5.', answer: 'x = 2 or x = 16', explanation: 'Let u = log₂(x): u + 4/u = 5 => u² − 5u + 4 = 0 => u = 1, 4 => x = 2¹, 2⁴.' },
      { question: 'What vertical and horizontal variables convert y = A bˣ into straight-line form?', answer: 'Plot log y vertically against x horizontally', explanation: 'log y = (log b)x + log A.' },
      { question: 'Solve 4ˣ = 8^(x − 2) cleanly without logs.', answer: 'x = 6', explanation: '(2²)ˣ = (2³)^(x−2) => 2x = 3x − 6 => x = 6.' },
    ],
  },
  {
    id: 'sss-further-maths-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'First Term',
    order: 4,
    title: 'Polynomials, Remainder and Factor Theorems',
    summary:
      'Long division & synthetic division of polynomials, Remainder Theorem, Factor Theorem, factorizing cubic/quartic polynomials, and solving unknown coefficients.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Factorizing quadratics like x² − 5x + 6 takes seconds, yet facing a towering cubic like 2x³ − 3x² − 11x + 6 stops elementary guesswork cold. Polynomial algebra equips you with systematic Long Division alongside two crystal-sharp shortcuts—the Remainder Theorem and Factor Theorem—capable of extracting hidden linear factors and solving simultaneous unknown polynomial coefficients instantaneously.',
    definitions: [
      { term: 'Polynomial P(x) of Degree n', meaning: 'Algebraic sum aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ... + a₁x + a₀ involving ONLY non-negative integer powers of x with aₙ ≠ 0.' },
      { term: 'Remainder Theorem', meaning: 'When polynomial P(x) is divided by linear divisor (ax − b), the constant remainder equals P(b/a) immediately without long division!' },
      { term: 'Factor Theorem', meaning: 'Special case of Remainder Theorem: (ax − b) divides P(x) EXACTLY (is a factor!) if and only if P(b/a) = 0.' },
      { term: 'Division Identity', meaning: 'P(x) ≡ D(x)·Q(x) + R(x), where Remainder R(x) always has strictly lower degree than Divisor D(x).' },
      { term: 'Rational Root Candidates', meaning: 'For integer polynomial P(x), any rational root p/q satisfies: p divides constant term a₀ and q divides leading coefficient aₙ.' },
    ],
    formulas: [
      { label: 'Remainder & Linear Divisor Rule', expression: 'P(x) ÷ (ax − b)   ==>   Remainder = P(b/a);   Factor iff P(b/a) = 0', notes: 'Wait: For (x + 2), substitute x = −2 (NOT +2)!' },
      { label: 'Quadratic Divisor Remainder Form', expression: 'P(x) ÷ (x − α)(x − β)   ==>   Remainder R(x) = px + q   where R(α) = P(α) and R(β) = P(β)', notes: 'When dividing by a QUADRATIC, remainder can be linear (px + q), NOT just a constant!' },
    ],
    sections: [
      {
        heading: 'Using Factor Theorem to Crack Cubics and Quartics',
        paragraphs: [
          'Suppose P(x) = 2x³ + 3x² − 8x + 3. Test small integer factors of constant +3 (±1, ±3): P(1) = 2 + 3 − 8 + 3 = 0! Instantly, (x − 1) is an exact factor.',
          'Now use polynomial Long Division (or quick coefficient matching: 2x³ + 3x² − 8x + 3 = (x − 1)(2x² + bx − 3), matching x² terms 3 = b − 2 => b = 5!) to obtain quadratic quotient 2x² + 5x − 3 = (2x − 1)(x + 3). Complete factorization: (x − 1)(2x − 1)(x + 3)!',
        ],
      },
      {
        heading: 'Solving Unknown Coefficients & Quadratic Divisors',
        paragraphs: [
          'Exam questions frequently plant two unknowns inside P(x) = x³ + px² + qx − 6—telling you (x − 1) leaves remainder −12 while (x + 2) is a factor. Applying Remainder/Factor Theorem yields two clean linear equations: P(1) = −12 => p + q = −7, and P(−2) = 0 => 4p − 2q = 14.',
          'When asked for the remainder upon dividing P(x) by a QUADRATIC (x − 1)(x + 2), ALWAYS write Remainder = Ax + B and evaluate P(1) = A + B and P(−2) = −2A + B!',
        ],
      },
    ],
    typesList: [
      { name: 'Polynomial Operations & Division', description: 'Adding, multiplying, comparing identical coefficients, and long division.', example: 'Place 0x² placeholders for missing powers during division!' },
      { name: 'Linear Remainder & Factor', description: 'Instant evaluation P(b/a) to find remainders or factorize cubics.', example: '(2x − 3) factor test evaluates P(3/2).' },
      { name: 'Quadratic Divisor Remainder', description: 'Sets R(x) = Ax + B matching two remainder points P(α) and P(β).', example: 'Never assume remainder is a pure constant when divisor has degree 2!' },
    ],
    characteristics: [
      'Polynomial powers must be whole numbers 0, 1, 2, 3... (1/x or √x are NOT polynomials!).',
      'Always insert zero placeholders (e.g., + 0x²) when performing polynomial long division.',
      'Number of real roots cannot exceed polynomial degree n.',
      'If two polynomials are identical for all x, corresponding coefficients of xⁿ, xⁿ⁻¹... match identically.',
    ],
    advantages: [
      'Remainder Theorem finds remainders in 5 seconds instead of error-prone long division.',
      'Factor Theorem unlocks exact roots of higher-degree engineering equations.',
      'Quadratic matching coefficients check division answers instantaneously.',
    ],
    disadvantages: [
      'Sign errors substituting −c into (x + c) remain the single commonest student slip.',
      'Some cubics have only irrational or complex roots unfindable by integer trial.',
      'Omitting linear term Ax when dividing by a quadratic causes total error.',
    ],
    table: {
      title: 'Divisor Degree vs Remainder Form',
      headers: ['Divisor D(x)', 'Divisor Degree', 'Maximum Remainder Form R(x)', 'Test Root(s)'],
      rows: [
        ['(x − a)', '1 (Linear)', 'Constant R', 'Evaluate P(a)'],
        ['(ax + b)', '1 (Linear)', 'Constant R', 'Evaluate P(−b/a)'],
        ['(x − α)(x − β)', '2 (Quadratic)', 'Linear Ax + B', 'Solve Aα+B=P(α), Aβ+B=P(β)'],
      ],
    },
    diagram: {
      title: '3-Step Cubic Factorization Workflow',
      ascii: 'P(x) = cubic ---> [1. Trial P(r) = 0 -> Find (x − r)]\n             ---> [2. Divide P(x) ÷ (x − r) -> Quadratic Q(x)]\n             ---> [3. Factor Q(x) -> Complete (x−r)(ax+b)(cx+d)]',
      description: 'Find one root via Factor Theorem, deflate degree by division, and factor the remaining quadratic cleanly.',
    },
    workedExamples: [
      {
        problem: 'Given P(x) = 2x³ + px² + qx + 6 is exactly divisible by (x + 1) and leaves remainder 12 when divided by (x − 2). Find p and q, then factorize P(x) completely.',
        steps: [
          'Factor (x + 1) => P(−1) = 0: 2(−1) + p(1) − q + 6 = 0 => p − q = −4  (Eq 1).',
          'Divisor (x − 2) leaves 12 => P(2) = 12: 2(8) + 4p + 2q + 6 = 12 => 4p + 2q = −10 => 2p + q = −5  (Eq 2).',
          'Add Eq 1 + Eq 2: 3p = −9 => p = −3; substitute back: −3 − q = −4 => q = 1.',
          'Divide P(x) = 2x³ − 3x² + x + 6 by (x + 1): Quotient = 2x² − 5x + 6? Check (−1): −2−3−1+6 = 0 yes! Wait: 2x³ − 3x² + x + 6 = (x + 1)(2x² − 5x + 6). Wait discriminant of 2x²−5x+6 = 25 − 48 < 0! Wait: check P(2) on 2x³ − 3x² + x + 6 = 16 − 12 + 2 + 6 = 12! Quotient is 2x² − 5x + 6 (irreducible over ℝ, or real root x = −1 only).',
        ],
        answer: 'p = −3, q = 1; P(x) = (x + 1)(2x² − 5x + 6)',
      },
      {
        problem: 'Factorize completely over integers: f(x) = x³ − 6x² + 11x − 6.',
        steps: [
          'Try x = 1: f(1) = 1 − 6 + 11 − 6 = 0 => (x − 1) is a factor.',
          'Divide by (x − 1) via coefficient matching: (x − 1)(x² − 5x + 6).',
          'Factor quadratic: x² − 5x + 6 = (x − 2)(x − 3).',
        ],
        answer: 'f(x) = (x − 1)(x − 2)(x − 3)',
      },
    ],
    keyPoints: [
      'Remainder upon dividing P(x) by (ax − b) equals P(b/a).',
      '(ax − b) is an exact factor of P(x) iff P(b/a) = 0.',
      'Always insert 0-coefficient placeholders for missing x terms during Long Division.',
      'Remainder dividing by a quadratic takes the form Ax + B.',
      'Coefficient comparison quickly extracts quadratic quotients after finding one linear factor.',
    ],
    topicSummary:
      'Polynomial division alongside the Remainder and Factor Theorems unlocks higher-degree equations, linear factors, and multi-parameter coefficient problems.',
    practiceQuestions: [
      { question: 'Find the remainder when 3x³ − 4x² + 5x − 7 is divided by (x − 2).', answer: '11', explanation: 'P(2) = 3(8) − 4(4) + 5(2) − 7 = 24 − 16 + 10 − 7 = 11.' },
      { question: 'Find k if (2x + 1) is an exact factor of 4x³ + kx² − 5x − 3.', answer: 'k = −4? Check: P(−1/2) = 4(−1/8) + k(1/4) − 5(−1/2) − 3 = −0.5 + k/4 + 2.5 − 3 = k/4 − 1 = 0 => k = 4!', explanation: 'Setting P(−1/2) = 0 gives k/4 = 1 => k = 4.' },
      { question: 'Factorize completely: x³ + 2x² − 5x − 6.', answer: '(x + 1)(x − 2)(x + 3)', explanation: 'P(−1) = −1+2+5−6 = 0; quotient x² + x − 6 = (x + 3)(x − 2).' },
      { question: 'A polynomial P(x) leaves remainder 5 when divided by (x − 1) and remainder 11 when divided by (x − 3). Find the remainder upon dividing P(x) by (x − 1)(x − 3).', answer: '3x + 2', explanation: 'Set R(x) = Ax + B: A + B = 5 and 3A + B = 11 => 2A = 6 => A = 3, B = 2.' },
      { question: 'Why is 2x³ + 4√x − 1 NOT considered a polynomial?', answer: 'Contains fractional exponent x^(1/2) inside √x', explanation: 'Polynomials allow strictly whole non-negative powers.' },
      { question: 'Solve 2x³ − 5x² − 4x + 3 = 0 completely.', answer: 'x = −1, x = 1/2, x = 3', explanation: 'P(−1) = −2−5+4+3 = 0 => (x + 1)(2x² − 7x + 3) = (x + 1)(2x − 1)(x − 3) = 0.' },
    ],
  },
  {
    id: 'sss-further-maths-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'First Term',
    order: 5,
    title: 'Binomial Expansion (Positive Index)',
    summary:
      'Pascal’s Triangle, Combinations ⁿCᵣ formula, expanding (a + b)ⁿ cleanly, isolating specific r-th terms / xᵏ coefficients, and rapid decimal approximations.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Multiplying (2x − 3)⁶ out by hand bracket-by-bracket would fill an entire page and invite dozens of arithmetic slips. Blaise Pascal and Isaac Newton uncovered an astonishingly symmetrical shortcut: the Binomial Theorem predicts every coefficient in (a + b)ⁿ directly via Combinations ⁿCᵣ, letting you pluck the exact coefficient of x⁴ or estimate (1.002)⁸ to 5 decimal places in thirty seconds!',
    definitions: [
      { term: 'Binomial Expression', meaning: 'Algebraic expression containing strictly two unlike terms connected by + or −, raised to power n: (a + b)ⁿ.' },
      { term: 'Pascal’s Triangle', meaning: 'Triangular number array where every interior entry equals the sum of the two numbers directly above it, giving coefficients of (a+b)ⁿ for small n.' },
      { term: 'Binomial Coefficient (ⁿCᵣ)', meaning: 'Combination count n! / [r!(n − r)!] giving the exact multiplier on the (r + 1)-th term.' },
      { term: 'General Term Formula (Tᵣ₊₁)', meaning: 'Formula Tᵣ₊₁ = ⁿCᵣ · aⁿ⁻ʳ · bʳ directly computing any single term without expanding the whole series.' },
      { term: 'Term Independent of x', meaning: 'Constant term inside expansions like (2x + 1/x²)⁶ whose resulting x-exponent equals x⁰ = 1.' },
    ],
    formulas: [
      { label: 'Binomial Theorem (Positive Integer n)', expression: '(a + b)ⁿ = Σ ⁿCᵣ · aⁿ⁻ʳ · bʳ   from r = 0 to n   (yielding n + 1 total terms)', notes: 'Notice powers of a + powers of b ALWAYS sum to n in every single term!' },
      { label: 'General (r + 1)-th Term Formula', expression: 'Tᵣ₊₁ = ⁿCᵣ · aⁿ⁻ʳ · bʳ', notes: 'CRITICAL: The 4th term uses r = 3 (NOT r = 4!), because counting starts at r = 0!' },
    ],
    sections: [
      {
        heading: 'Expanding Alternating Signs and Fractional-x Terms',
        paragraphs: [
          'Always enclose negative terms and coefficients inside parentheses BEFORE applying exponents! In (2x − 3y)⁴, write b = (−3y) cleanly: ⁴C₀(2x)⁴ + ⁴C₁(2x)³(−3y) + ⁴C₂(2x)²(−3y)² + ⁴C₃(2x)(−3y)³ + ⁴C₄(−3y)⁴ = 16x⁴ − 96x³y + 216x²y² − 216xy³ + 81y⁴.',
          'When asked ONLY for the coefficient of x³ or the constant term independent of x inside (x² − 2/x)⁹, write the General Term Tᵣ₊₁ = ⁹Cᵣ (x²)⁹⁻ʳ (−2x⁻¹)ʳ = ⁹Cᵣ (−2)ʳ · x^(18 − 3r), set 18 − 3r = desired exponent (e.g., 0 => r = 6!), and plug r in cleanly!',
        ],
      },
      {
        heading: 'High-Precision Numerical Approximations',
        paragraphs: [
          'To estimate (1.02)⁵ or (0.99)⁶ without calculators, rewrite 1.02 = 1 + 0.02 (or 0.99 = 1 − 0.01) and expand the first 3 or 4 terms until successive terms drop well below the required decimal accuracy!',
          'Similarly, questions like "Expand (1 + 2x)⁵ up to x³ and use it to estimate (1.04)⁵" match 1 + 2x = 1.04 => 2x = 0.04 => x = 0.02!',
        ],
      },
    ],
    typesList: [
      { name: 'Full Expansion (Small n)', description: 'Pascal row or ⁿCᵣ listing all n + 1 terms.', example: 'n = 5 has 6 terms with symmetric Pascal weights 1, 5, 10, 10, 5, 1.' },
      { name: 'General Term Tᵣ₊₁ Extraction', description: 'Isolates a single required xᵏ or constant term in large n expansions.', example: 'Constant term of (x + 1/x)⁶ is ⁶C₃ = 20.' },
      { name: 'Decimal Power Approximation', description: 'Truncates (1 + δ)ⁿ for tiny |δ| ≪ 1 after x³.', example: '(1.003)¹⁰ ≈ 1 + 10(0.003) + 45(0.000009) = 1.0304.' },
    ],
    characteristics: [
      '(a + b)ⁿ always contains exactly (n + 1) terms for positive integer n.',
      'Binomial coefficients mirror symmetrically: ⁿCᵣ = ⁿCₙ₋ᵣ.',
      'Sum of all coefficients in (1 + 1)ⁿ = 2ⁿ; alternating sum in (1 − 1)ⁿ = 0.',
      'Sign alternates (+, −, +, −...) whenever expanding (a − b)ⁿ.',
    ],
    advantages: [
      'Saves immense multiplication time and eliminates messy bracket errors.',
      'Extracts exact high-order coefficients needed for probability distributions (Binomial probabilities!).',
      'Produces ultra-accurate manual decimal powers in seconds.',
    ],
    disadvantages: [
      'Shifting index (Term 5 = r=4, not r=5) trips hasty students.',
      'Positive-integer formula breaks down for negative/fractional powers unless converted into infinite (1 + x)ⁿ series.',
      'Omitting brackets around (2x)³ or (−3)ʳ corrupts numerical multipliers.',
    ],
    table: {
      title: 'Pascal’s Triangle Rows 0 to 6',
      headers: ['Power n', 'Row Coefficients (ⁿCᵣ)', 'Total Terms (n + 1)', 'Row Sum (2ⁿ)'],
      rows: [
        ['n = 0', '1', '1', '1'],
        ['n = 1', '1, 1', '2', '2'],
        ['n = 2', '1, 2, 1', '3', '4'],
        ['n = 3', '1, 3, 3, 1', '4', '8'],
        ['n = 4', '1, 4, 6, 4, 1', '5', '16'],
        ['n = 5', '1, 5, 10, 10, 5, 1', '6', '32'],
        ['n = 6', '1, 6, 15, 20, 15, 6, 1', '7', '64'],
      ],
    },
    diagram: {
      title: 'Anatomy of General Term Tᵣ₊₁ = ⁿCᵣ · aⁿ⁻ʳ · bʳ',
      ascii: '   [Term Index r+1]   [Combination Weight]   [Falling Power of a]   [Rising Power of b]\n        T_(r+1)    =        nCr           ×       a^(n-r)         ×        b^r',
      description: 'As r climbs 0 -> n, powers of a step downward from n to 0 while powers of b step upward from 0 to n.',
    },
    workedExamples: [
      {
        problem: 'Find the Term Independent of x (constant term) in the expansion of (x² − 2/x)⁶.',
        steps: [
          'General Term: Tᵣ₊₁ = ⁶Cᵣ · (x²)⁶⁻ʳ · (−2x⁻¹)ʳ.',
          'Separate numbers and x-powers: ⁶Cᵣ · (−2)ʳ · x^(12 − 2r − r) = ⁶Cᵣ (−2)ʳ · x^(12 − 3r).',
          'For constant term independent of x, set exponent to 0: 12 − 3r = 0 => 3r = 12 => r = 4.',
          'Evaluate at r = 4: ⁶C₄ · (−2)⁴ = 15 × 16 = 240.',
        ],
        answer: 'Constant Term = 240 (the 5th term)',
      },
      {
        problem: 'Expand (1 + 2x)⁵ in ascending powers of x up to x³. Use your expansion to estimate (1.02)⁵ to 4 decimal places.',
        steps: [
          '(1 + 2x)⁵ = 1 + 5(2x) + 10(2x)² + 10(2x)³ + ... = 1 + 10x + 40x² + 80x³ + ...',
          'Match 1 + 2x = 1.02 => 2x = 0.02 => x = 0.01.',
          'Substitute x = 0.01: 1 + 10(0.01) + 40(0.0001) + 80(0.000001) = 1 + 0.1 + 0.004 + 0.00008 = 1.10408.',
          'Round to 4 decimal places: 1.1041.',
        ],
        answer: '1 + 10x + 40x² + 80x³; (1.02)⁵ ≈ 1.1041',
      },
    ],
    keyPoints: [
      'Every term inside (a + b)ⁿ keeps exponents summing to n.',
      'The k-th term uses r = k − 1 inside Tᵣ₊₁ = ⁿCᵣ · aⁿ⁻ʳ · bʳ.',
      'Enclose negative signs and numerical coefficients inside brackets before raising powers.',
      'Constant term independent of x sets total power of x equal to 0.',
      'Small-δ approximations drop higher terms cleanly once smaller than required decimal precision.',
    ],
    topicSummary:
      'The Binomial Theorem combines Pascal’s symmetric weights and combinatorial terms to expand powers, isolate specific coefficients, and approximate decimals effortlessly.',
    practiceQuestions: [
      { question: 'How many terms appear in the full simplified expansion of (3x − 2y)⁸?', answer: '9 terms', explanation: 'Always (n + 1) = 8 + 1 = 9 terms.' },
      { question: 'Find the coefficient of x³ in the expansion of (2 − x)⁵.', answer: '−40', explanation: '⁵C₃ (2)² (−x)³ = 10 × 4 × (−1) x³ = −40x³.' },
      { question: 'Find the 4th term in ascending powers of x of (1 + 3x)⁶.', answer: '540x³', explanation: '4th term uses r = 3: ⁶C₃ (1)³ (3x)³ = 20 × 27x³ = 540x³.' },
      { question: 'Determine the constant term independent of x in (2x + 1/(2x²))⁶.', answer: '15 (Wait: check x^(6−r−2r) = x^(6−3r) => r=2 => ⁶C₂ · 2⁴ · (1/2)² = 15 × 16 × 1/4 = 60!)', explanation: '6−3r=0 => r=2; 15 × 2⁴ × (1/2)² = 15 × 4 = 60.' },
      { question: 'Use the first three terms of (1 − x)⁶ to approximate (0.98)⁶.', answer: '0.886', explanation: '1 − 6(0.02) + 15(0.0004) = 1 − 0.12 + 0.006 = 0.886.' },
      { question: 'Compute the sum of ALL coefficients in (2x − 1)⁷.', answer: '1 (Wait: put x = 1 => (2(1) − 1)⁷ = 1⁷ = 1!)', explanation: 'Setting every variable equal to 1 always sums all expansion coefficients.' },
    ],
  },
  {
    id: 'sss-further-maths-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'First Term',
    order: 6,
    title: 'Sequences, Series and AP/GP',
    summary:
      'Arithmetic Progressions (AP), Geometric Progressions (GP), Arithmetic & Geometric Means, Sum to Infinity (|r| < 1), Recurring Decimals, and Sigma Σ notation.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Savings deposits growing by a fixed monthly bonus follow an Arithmetic Progression; compound bank interest, bouncing rubber balls, and bacterial colonies follow Geometric Progressions. Further Mathematics equips you with exact n-th term and partial-sum formulas—and reveals the remarkable magic of Convergent Infinite Series where adding infinitely many shrinking fractions still sums to a finite exact number!',
    definitions: [
      { term: 'Arithmetic Progression (AP)', meaning: 'Sequence where consecutive terms differ by a fixed Common Difference d (e.g., 5, 9, 13, 17... with d = +4).' },
      { term: 'Geometric Progression (GP)', meaning: 'Sequence where each term multiplies the previous term by a constant Common Ratio r (e.g., 3, 6, 12, 24... with r = 2).' },
      { term: 'Sum to Infinity (S_∞)', meaning: 'Exact limiting sum a / (1 − r) of an unending GP valid strictly when |r| < 1 (−1 < r < 1).' },
      { term: 'Arithmetic vs Geometric Mean', meaning: 'Between positive p and q: Arithmetic Mean = (p + q)/2; Geometric Mean = √(pq).' },
      { term: 'Linear Recurrence Relation', meaning: 'Rule defining each term from predecessors (e.g., Uₙ₊₁ = 2Uₙ − 1 with U₁ = 3).' },
    ],
    formulas: [
      { label: 'Arithmetic Progression (AP) Formulas', expression: 'Tₙ = a + (n − 1)d;     Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)', notes: 'Common Difference d = Tₙ − Tₙ₋₁;   also Tₙ = Sₙ − Sₙ₋₁!' },
      { label: 'Geometric Progression (GP) Formulas', expression: 'Tₙ = a·rⁿ⁻¹;     Sₙ = a(1 − rⁿ)/(1 − r) = a(rⁿ − 1)/(r − 1);     S_∞ = a/(1 − r) for |r| < 1', notes: 'Wait: Check Convergence condition |r| < 1 BEFORE using S_∞!' },
    ],
    sections: [
      {
        heading: 'Mastering Simultaneous AP/GP Equations and Tₙ = Sₙ − Sₙ₋₁',
        paragraphs: [
          'Two terms cleanly fix any AP or GP! For example, "3rd term of GP is 12 and 6th term is 96" immediately sets ar² = 12 and ar⁵ = 96; dividing Eq 2 ÷ Eq 1 cancels a instantly: r³ = 8 => r = 2 => a = 3!',
          'Note an ultra-useful shortcut: if given a sum formula Sₙ = 3n² + 2n directly, you recover ANY term without guessing via Tₙ = Sₙ − Sₙ₋₁! Thus T₁ = S₁ = 5, and T₅ = S₅ − S₄ = (75 + 10) − (48 + 8) = 85 − 56 = 29 (confirming AP with a = 5, d = 6!).',
        ],
      },
      {
        heading: 'Infinite Series Convergence and Recurring Decimals',
        paragraphs: [
          'Whenever |r| < 1, successive terms shrink toward zero fast enough that rⁿ -> 0 as n -> ∞, collapsing Sₙ into S_∞ = a / (1 − r). This immediately converts recurring decimals like 0.454545... into exact fractions: 0.45 + 0.0045 + 0.000045 + ... has a = 45/100 and r = 1/100 => S_∞ = (45/100) ÷ (99/100) = 45/99 = 5/11!',
          'It also solves Physics bouncing-ball distance problems effortlessly (remember: each bounce goes UP AND DOWN twice after the first initial drop!).',
        ],
      },
    ],
    typesList: [
      { name: 'Arithmetic Progression (Linear)', description: 'Constant additive step d between adjacent terms.', example: 'Salary raising ₦10,000 every year.' },
      { name: 'Geometric Progression (Exponential)', description: 'Constant multiplicative factor r between adjacent terms.', example: 'Machine depreciating 15% annually (r = 0.85).' },
      { name: 'Convergent Infinite GP', description: 'Unbounded terms whose partial sums converge tightly to a/(1 − r) iff −1 < r < 1.', example: 'Zeno’s series 1/2 + 1/4 + 1/8 + ... = 1.' },
    ],
    characteristics: [
      'Three consecutive AP terms (x, y, z) obey 2y = x + z.',
      'Three consecutive GP terms (x, y, z) obey y² = xz.',
      'Geometric series diverges to ±∞ whenever |r| ≥ 1 (never apply S_∞ if |r| ≥ 1!).',
      'Total terms in Sigma sum Σ from k = p to q equals (q − p + 1).',
    ],
    advantages: [
      'Transforms repetitive multi-decade loan/investment schedules into one-line closed formulas.',
      'Converts infinite repeating decimals cleanly into exact rational fractions.',
      'Connects discrete sequences smoothly to Calculus limits and Power Series.',
    ],
    disadvantages: [
      'Using S_∞ carelessly when |r| ≥ 1 produces nonsensical negative sums (e.g., 1+2+4+... ≠ −1!).',
      'Forgetting double path (up + down) on bouncing-ball distance halves bounce totals.',
      'Confusing Tₙ (n-th term) with Sₙ (sum of n terms) breaks word problems.',
    ],
    table: {
      title: 'AP vs GP Formula Reference',
      headers: ['Quantity', 'Arithmetic Progression (AP)', 'Geometric Progression (GP)'],
      rows: [
        ['Consecutive Test', 'T₂ − T₁ = T₃ − T₂ = d', 'T₂ / T₁ = T₃ / T₂ = r'],
        ['n-th Term (Tₙ)', 'a + (n − 1)d', 'a · rⁿ⁻¹'],
        ['Mean of p & q', '(p + q) / 2', '±√(pq)'],
        ['Finite Sum (Sₙ)', '(n/2)[2a + (n − 1)d]', 'a(1 − rⁿ) / (1 − r)'],
        ['Infinite Sum (S_∞)', 'Diverges (unless a = d = 0)', 'a / (1 − r) strictly for |r| < 1'],
      ],
    },
    diagram: {
      title: 'Divergence vs Convergence of Geometric Sequences',
      ascii: 'r = 2  (|r|>1):  2 -> 4 -> 8 -> 16 ...  (Explodes -> DIVERGENT)\nr = 1/2 (|r|<1): 2 -> 1 -> 0.5 -> 0.25 -> 0 (Shrinks -> CONVERGENT to 4)',
      description: 'Only when ratio |r| sits strictly inside (−1, 1) do successive powers shrink to zero for a finite infinite sum.',
    },
    workedExamples: [
      {
        problem: 'In a Geometric Progression, the 2nd term is 6 and the Sum to Infinity is 27. Find the possible values of the Common Ratio r and First Term a.',
        steps: [
          'Equations: (1) ar = 6 => a = 6/r;   (2) a / (1 − r) = 27 (provided |r| < 1).',
          'Substitute a = 6/r into (2): 6 / [r(1 − r)] = 27 => 27r(1 − r) = 6 => 9r − 9r² = 2.',
          'Rearrange: 9r² − 9r + 2 = 0 => (3r − 1)(3r − 2) = 0 => r = 1/3 or r = 2/3.',
          'Check BOTH satisfy |r| < 1 cleanly! If r = 1/3 => a = 18; if r = 2/3 => a = 9.',
        ],
        answer: '(a = 18, r = 1/3) OR (a = 9, r = 2/3)',
      },
      {
        problem: 'The sum of the first n terms of a sequence is Sₙ = 2n² + 3n. Find T₁, T₂, and a clean expression for the n-th term Tₙ.',
        steps: [
          'T₁ = S₁ = 2(1)² + 3(1) = 5.',
          'S₂ = 2(2)² + 3(2) = 14 => T₂ = S₂ − S₁ = 14 − 5 = 9.',
          'General Tₙ = Sₙ − Sₙ₋₁ = (2n² + 3n) − [2(n − 1)² + 3(n − 1)] = (2n² + 3n) − (2n² − n − 1) = 4n + 1.',
          'Check: T₁ = 4(1)+1 = 5, T₂ = 4(2)+1 = 9 (AP with a = 5, d = 4!).',
        ],
        answer: 'T₁ = 5, T₂ = 9, Tₙ = 4n + 1',
      },
    ],
    keyPoints: [
      'AP adds constant d; GP multiplies constant r.',
      'Only GPs with |r| < 1 converge to S_∞ = a / (1 − r).',
      'Always derive Tₙ from Sₙ via Tₙ = Sₙ − Sₙ₋₁.',
      'Consecutive AP terms give 2y = x + z; consecutive GP terms give y² = xz.',
      'Express recurring decimals cleanly as infinite GPs to convert into exact fractions.',
    ],
    topicSummary:
      'Arithmetic and Geometric sequences model linear and exponential patterns, connecting partial sums, means, and infinite series convergence.',
    practiceQuestions: [
      { question: 'The 5th term of an AP is 17 and the 9th term is 33. Find the 20th term.', answer: '77', explanation: '4d = 16 => d = 4; a = 17 − 16 = 1; T₂₀ = 1 + 19(4) = 77.' },
      { question: 'For what values of x does the infinite geometric series 1 + (x − 2) + (x − 2)² + ... converge?', answer: '1 < x < 3', explanation: '|x − 2| < 1 => −1 < x − 2 < 1 => 1 < x < 3.' },
      { question: 'Express the recurring decimal 0.272727... as a simplified fraction using Sum to Infinity.', answer: '3/11', explanation: 'a = 27/100, r = 1/100 => S_∞ = (27/100)/(99/100) = 27/99 = 3/11.' },
      { question: 'If x + 1, x + 3, and x + 7 are three consecutive terms of a GP, find x and the common ratio.', answer: 'x = 1, r = 2', explanation: '(x+3)² = (x+1)(x+7) => x²+6x+9 = x²+8x+7 => 2x = 2 => x = 1; terms 2, 4, 8 (r = 2).' },
      { question: 'Evaluate Σ (from k = 1 to 20) of (3k − 2).', answer: '590', explanation: 'AP: a = 1, l = 58, n = 20 => S₂₀ = (20/2)(1 + 58) = 10 × 59 = 590.' },
      { question: 'A rubber ball drops from 12 m and bounces back 2/3 of each drop height indefinitely. Find total vertical distance travelled.', answer: '60 metres', explanation: 'Down drops: 12 + 8 + 16/3 + ... = 12/(1 − 2/3) = 36 m; Up bounces: 8/(1 − 2/3) = 24 m; Total = 60 m.' },
    ],
  },
  {
    id: 'sss-further-maths-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'First Term',
    order: 7,
    title: 'Quadratic Equations and Root Properties',
    summary:
      'Vieta’s Symmetric Functions of Roots (α + β, αβ), forming new quadratics from modified roots, Discriminant b² − 4ac conditions, and Quadratic Inequalities.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Suppose a parabola 3x² − 7x + 5 = 0 has messy irrational roots α and β—yet an exam asks you to build a brand-new quadratic whose roots are α² and β², or 1/α and 1/β! Rather than grinding ugly square-root surds through Vieta’s formulas directly, Further Mathematics uses Symmetric Functions of Roots to bypass computing α and β altogether!',
    definitions: [
      { term: 'Sum & Product of Roots (Vieta’s Formulas)', meaning: 'For ax² + bx + c = 0 with roots α, β: α + β = −b/a and αβ = c/a.' },
      { term: 'Discriminant (Δ)', meaning: 'Quantity b² − 4ac inside the quadratic formula determining whether roots are Real & Distinct (> 0), Real & Equal (= 0), or Complex/Non-Real (< 0).' },
      { term: 'Symmetric Expression', meaning: 'Algebraic formula in α and β unchanged if α and β swap—always rewriteable purely in terms of S = (α + β) and P = αβ!' },
      { term: 'Completing the Square Vertex Form', meaning: 'Expressing ax² + bx + c as a(x + h)² + k to read maximum/minimum value k directly.' },
      { term: 'Quadratic Inequality', meaning: 'Inequality ax² + bx + c > 0 (or < 0) solved strictly by finding critical roots and testing curve sign above/below the x-axis.' },
    ],
    formulas: [
      { label: 'Essential Symmetric Root Identities', expression: 'α² + β² = (α + β)² − 2αβ\nα³ + β³ = (α + β)³ − 3αβ(α + β)\n(α − β)² = (α + β)² − 4αβ', notes: 'Wait: Memorize α² + β² AND α³ + β³ cold—they save endless expansion time!' },
      { label: 'Constructing a New Quadratic from Given Roots', expression: 'x² − (Sum of New Roots)x + (Product of New Roots) = 0', notes: 'Clear fractions at the end by multiplying by LCD for integer coefficients!' },
    ],
    sections: [
      {
        heading: 'Transforming Equations via Symmetric Functions of Roots',
        paragraphs: [
          'Given 2x² − 5x + 4 = 0 with roots α, β: instantly record α + β = 5/2 and αβ = 4/2 = 2. Now suppose we need the equation with roots α/β and β/α!',
          'Compute New Sum = α/β + β/α = (α² + β²)/(αβ) = [(α + β)² − 2αβ]/(αβ) = (25/4 − 4)/2 = (9/4)/2 = 9/8. Compute New Product = (α/β)(β/α) = 1. Assemble x² − (9/8)x + 1 = 0 => 8x² − 9x + 8 = 0—never once solving for α or β!',
        ],
      },
      {
        heading: 'Discriminant Tangency Tests and Quadratic Inequalities',
        paragraphs: [
          'Whenever a straight line y = mx + c touches a parabola y = ax² + bx + k as a TANGENT, equating them produces ONE repeated double root—meaning Discriminant Δ = 0! If a curve "lies strictly above the x-axis for all real x", its parabola opens upward (a > 0) AND has NO real x-intercepts (Δ < 0)!',
          'For quadratic inequalities like 2x² − 5x − 3 < 0 => (2x + 1)(x − 3) < 0: sketch the upright U-parabola crossing −1/2 and 3; values below zero sit strictly INSIDE (−1/2 < x < 3), whereas > 0 splits OUTSIDE (x < −1/2 OR x > 3)!',
        ],
      },
    ],
    typesList: [
      { name: 'Root Transformation Problems', description: 'Find new equation for (α+1, β+1), (α², β²), or (1/α, 1/β).', example: 'Shortcut for 1/α, 1/β: simply reverse coefficients cx² + bx + a = 0!' },
      { name: 'Discriminant Parameter Ranges', description: 'Find values of k for real roots (Δ ≥ 0), tangent lines (Δ = 0), or non-real roots (Δ < 0).', example: 'Always test Δ = b² − 4ac cleanly.' },
      { name: 'Quadratic Inequalities & Maxima/Minima', description: 'Critical-point sign charts + Completing-the-square optimization.', example: 'U-shape (<0 inside roots, >0 outside roots).' },
    ],
    characteristics: [
      'Sum of roots is −b/a (watch the NEGATIVE sign!); Product is +c/a.',
      'For U-shaped parabolas (a > 0), ax² + bx + c > 0 holds everywhere iff a > 0 AND b² − 4ac < 0.',
      'Never multiply or divide an inequality by an unknown variable x whose sign could be negative!',
      'Tangent intersection between line and curve guarantees b² − 4ac = 0.',
    ],
    advantages: [
      'Symmetric root algebra avoids messy square roots completely.',
      'Completing the square instantly yields vertex (h, k) without calculus.',
      'Sign-chart sketches eliminate broken inequality splitting.',
    ],
    disadvantages: [
      'Dropping the minus sign on α + β = −b/a breaks every downstream sum and product.',
      'Writing x < −1/2 AND x > 3 (impossible!) instead of OR ruins >0 inequalities.',
      'Forgetting a > 0 alongside Δ < 0 misses inverted downward parabolas.',
    ],
    table: {
      title: 'Discriminant Δ = b² − 4ac Geometric Interpretation',
      headers: ['Discriminant Value', 'Nature of Roots', 'Graph of y = ax² + bx + c (a > 0)'],
      rows: [
        ['b² − 4ac > 0', 'Two distinct REAL roots', 'Crosses x-axis at two separate points'],
        ['b² − 4ac = 0', 'Two equal REAL roots (Double Root)', 'Sits tangent to x-axis at its exact vertex'],
        ['b² − 4ac < 0', 'Two complex conjugate (Non-Real) roots', 'Hovers completely above x-axis (never touches)'],
      ],
    },
    diagram: {
      title: 'U-Parabola Sign Chart for (x + 1)(x − 3)',
      ascii: '   + + +     |           |     + + +\n  -----------o-----------o-----------> x\n            −1   − − −   3',
      description: 'An upright quadratic sits below the x-axis (negative) strictly between roots −1 and 3, and positive outside both.',
    },
    workedExamples: [
      {
        problem: 'If α and β are the roots of 2x² − 6x + 3 = 0, find the quadratic equation whose roots are (α + 1/β) and (β + 1/α).',
        steps: [
          'From 2x² − 6x + 3 = 0: α + β = −(−6)/2 = 3, and αβ = 3/2.',
          'New Sum S = α + 1/β + β + 1/α = (α + β) + (α + β)/(αβ) = 3 + 3 ÷ (3/2) = 3 + 2 = 5.',
          'New Product P = (α + 1/β)(β + 1/α) = αβ + 1 + 1 + 1/(αβ) = 3/2 + 2 + 2/3 = 25/6.',
          'Form equation x² − 5x + 25/6 = 0 => multiply by 6: 6x² − 30x + 25 = 0.',
        ],
        answer: '6x² − 30x + 25 = 0',
      },
      {
        problem: 'Find the range of values of k for which the quadratic equation kx² + (k + 3)x + 4 = 0 has NO real roots (for k ≠ 0).',
        steps: [
          'Condition for NO real roots: Discriminant Δ = b² − 4ac < 0.',
          '(k + 3)² − 4(k)(4) < 0  =>  k² + 6k + 9 − 16k < 0  =>  k² − 10k + 9 < 0.',
          'Factorize cleanly: (k − 1)(k − 9) < 0.',
          'Since coefficient of k² is +1 (>0), parabola is negative STRICTLY between roots 1 and 9.',
        ],
        answer: '1 < k < 9',
      },
    ],
    keyPoints: [
      'α + β = −b/a and αβ = c/a for ax² + bx + c = 0.',
      'α² + β² = (α + β)² − 2αβ and α³ + β³ = (α + β)³ − 3αβ(α + β).',
      'New quadratic = x² − (New Sum)x + (New Product) = 0.',
      'Discriminant Δ = 0 marks repeated/tangent roots; Δ < 0 marks no real roots.',
      'Always solve quadratic inequalities by factoring and testing outside vs inside root intervals.',
    ],
    topicSummary:
      'Vieta’s symmetric functions, discriminant tests, and parabolic sign charts handle modified roots, tangency parameters, and quadratic inequalities algebraically.',
    practiceQuestions: [
      { question: 'If α, β are roots of 3x² + 5x − 2 = 0, evaluate α² + β² cleanly.', answer: '37/9', explanation: 'α+β = −5/3, αβ = −2/3 => (−5/3)² − 2(−2/3) = 25/9 + 12/9 = 37/9.' },
      { question: 'Form an integer quadratic equation whose roots are 1/α and 1/β given α, β solve 5x² − 7x + 2 = 0.', answer: '2x² − 7x + 5 = 0', explanation: 'Sum = 7/2, Product = 5/2 => x² − (7/2)x + 5/2 = 0 => 2x² − 7x + 5 = 0.' },
      { question: 'Solve the inequality x² − 2x − 15 ≥ 0.', answer: 'x ≤ −3 or x ≥ 5', explanation: '(x − 5)(x + 3) ≥ 0 takes outside intervals.' },
      { question: 'Find p if the line y = 2x + p is tangent to the curve y = x² − 4x + 7.', answer: 'p = −2', explanation: 'x² − 6x + (7 − p) = 0; Δ = 36 − 4(7 − p) = 0 => 7 − p = 9 => p = −2.' },
      { question: 'Find the minimum value of f(x) = 2x² − 12x + 23 and the x where it occurs.', answer: 'Minimum value 5 at x = 3', explanation: '2(x − 3)² + 5 gives minimum 5 when x = 3.' },
      { question: 'Evaluate α³ + β³ if α + β = 4 and αβ = 3.', answer: '28', explanation: '4³ − 3(3)(4) = 64 − 36 = 28.' },
    ],
  },
  {
    id: 'sss-further-maths-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'First Term',
    order: 8,
    title: 'Partial Fractions Decomposition',
    summary:
      'Splitting rational algebraic fractions into Partial Fractions across Distinct Linear, Repeated Linear, Irreducible Quadratic denominators, and Improper Polynomial Long Division.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Adding 2/(x − 1) + 3/(x + 4) into one single fraction (5x + 5)/(x² + 3x − 4) is easy—but Calculus integration and Binomial infinite series constantly force you to run that trick IN REVERSE! Partial Fractions tear complex rational functions back into simple elementary building blocks ready for instant integration, logarithmic summation, and series expansion.',
    definitions: [
      { term: 'Proper Rational Fraction', meaning: 'Fraction P(x)/Q(x) where the numerator degree is STRICTLY LESS than the denominator degree (deg P < deg Q).' },
      { term: 'Improper Rational Fraction', meaning: 'Fraction P(x)/Q(x) where deg P ≥ deg Q—which MUST undergo Polynomial Long Division FIRST before splitting the proper remainder!' },
      { term: 'Distinct Linear Factors', meaning: 'Denominator factors like (x − a)(x − b) splitting cleanly into A/(x − a) + B/(x − b).' },
      { term: 'Repeated Linear Factor', meaning: 'Denominator containing (x − a)² or (x − a)³—requiring EVERY escalating power: A/(x − a) + B/(x − a)² (+ C/(x − a)³).' },
      { term: 'Irreducible Quadratic Factor', meaning: 'Unfactorable quadratic (ax² + bx + c) inside denominator—requiring a LINEAR numerator (Bx + C)/(ax² + bx + c)!' },
    ],
    formulas: [
      { label: 'Three Standard Partial Fraction Templates', expression: '1. Distinct Linear: A/(x − a) + B/(x − b)\n2. Repeated Square: A/(x − a) + B/(x − a)²\n3. Unfactorable Quadratic: A/(x − a) + (Bx + C)/(x² + px + q)', notes: 'NEVER use mere constant B over an irreducible quadratic x² + k!' },
      { label: 'Cover-Up Shortcut Rule (Distinct Linear)', expression: 'To find A over (x − a): cover (x − a) in denominator and evaluate remainder at x = a!', notes: 'Solves distinct linear constants in 3 seconds flat!' },
    ],
    sections: [
      {
        heading: 'Three Clean Cases Plus the Crucial Improper-Fraction Trap',
        paragraphs: [
          'BEFORE writing a single letter A or B, ALWAYS compare Numerator Degree vs Denominator Degree! If faced with (2x² + 5x − 1)/[(x − 1)(x + 2)], degree 2 equals degree 2 (Improper!). Divide Numerator by expanded Denominator (x² + x − 2) FIRST: 2 + (3x + 3)/[(x − 1)(x + 2)], and ONLY split the proper remainder!',
          'Once proper: clear denominators completely by multiplying across by Q(x). Solve quick constants by substituting roots (e.g., x = 1, x = −2) AND finish remaining coefficients (needed in Repeated Linear and Irreducible Quadratic cases) by equating matching powers of x² and x!',
        ],
      },
      {
        heading: 'Why Repeated Squares Need BOTH Powers and Quadratics Need Bx + C',
        paragraphs: [
          'Writing only A/(x − 2)² for 5x / [(x + 1)(x − 2)²] fails because 1/(x − 2) could secretly sit inside the combined numerator! Including BOTH B/(x − 2) and C/(x − 2)² supplies exact degrees of freedom matching three denominator roots.',
          'Similarly, (x² + 4) has NO real roots to factor further—so its numerator takes linear form (Bx + C)/(x² + 4), solved cleanly via substituting x = a for the linear part and comparing x² and x coefficients!',
        ],
      },
    ],
    typesList: [
      { name: 'Case 1: Distinct Linear Factors', description: 'Non-repeating linear brackets solved fastest via root substitution / Heaviside Cover-Up.', example: '7/[(x−1)(x+6)] = 1/(x−1) − 1/(x+6).' },
      { name: 'Case 2: Repeated Linear Factors', description: 'Includes A/(x−r) + B/(x−r)² + ... solved by root sub + coefficient matching.', example: '(3x + 1)/(x + 1)² = 3/(x + 1) − 2/(x + 1)².' },
      { name: 'Case 3 & 4: Irreducible Quadratic & Improper', description: 'Uses (Bx + C)/(x² + k), and Long Division when Top Degree ≥ Bottom Degree.', example: 'x²/(x² − 1) = 1 + 1/(2(x − 1)) − 1/(2(x + 1)).' },
    ],
    characteristics: [
      'Total number of unknown constants (A, B, C...) ALWAYS equals the full degree of the denominator Q(x).',
      'Always check deg(Top) < deg(Bottom) BEFORE applying A, B, C templates.',
      'Combining root substitution with x² coefficient matching cuts algebra steps by half.',
      'Wait: Factor the denominator completely FIRST if written unfactored like (x² − 9) or (x³ − x)!',
    ],
    advantages: [
      'Converts impossible rational integrals straight into elementary ln|x − a| and arctan(x) integrals!',
      'Enables Binomial infinite series expansion of rational functions.',
      'Simplifies telescoping sum series cleanly (Method of Differences!).',
    ],
    disadvantages: [
      'Skipping Long Division on improper fractions (deg P ≥ deg Q) yields completely wrong answers.',
      'Omitting B/(x − a) beside C/(x − a)² causes inconsistent equations.',
      'Factoring errors on (x² − 4) left unsplit as quadratic yield messy unsimplified constants.',
    ],
    table: {
      title: 'Partial Fraction Setup Master Guide',
      headers: ['Proper Denominator Factor Form', 'Exact Partial Fraction Template', 'Degree Check'],
      rows: [
        ['(x − a)(x + b)', 'A/(x − a) + B/(x + b)', '2 unknowns (Deg 2)'],
        ['(x − a)²', 'A/(x − a) + B/(x − a)²', '2 unknowns (Deg 2)'],
        ['(x − a)(x + b)²', 'A/(x − a) + B/(x + b) + C/(x + b)²', '3 unknowns (Deg 3)'],
        ['(x − a)(x² + c)', 'A/(x − a) + (Bx + C)/(x² + c)', '3 unknowns (Deg 3)'],
        ['Top Deg ≥ Bottom Deg', 'Divide first: Quotient + Remainder/Q(x)', 'Must do BEFORE splitting!'],
      ],
    },
    diagram: {
      title: 'Decision Flowchart Before Splitting P(x) / Q(x)',
      ascii: '[P(x)/Q(x)] --> Is deg(P) >= deg(Q)? --YES--> [Long Division First -> Q + Rem/Q(x)]\n                      |\n                     NO (Proper Fraction)\n                      v\n     [Factor Q(x) completely -> Pick Template -> Solve A, B, C by Roots + Coefficients]',
      description: 'Degree check and full denominator factorization always precede writing template constants.',
    },
    workedExamples: [
      {
        problem: 'Decompose into Partial Fractions: (5x² − 2x + 5) / [(x − 1)(x² + 4)].',
        steps: [
          'Check degrees: Top deg 2 < Bottom deg 3 (Proper!). Notice (x² + 4) is irreducible over ℝ.',
          'Write identity: (5x² − 2x + 5) = A(x² + 4) + (Bx + C)(x − 1).',
          'Substitute x = 1: 5 − 2 + 5 = A(5) + 0 => 8 = 5A => A = 8/5.',
          'Equate x² coefficients: 5 = A + B => B = 5 − 8/5 = 17/5.',
          'Substitute x = 0 (constant terms): 5 = 4A − C => C = 4(8/5) − 5 = 32/5 − 25/5 = 7/5.',
        ],
        answer: '8/[5(x − 1)] + (17x + 7)/[5(x² + 4)]',
      },
      {
        problem: 'Express (3x² + 2x − 1) / [(x − 1)(x + 2)] in Partial Fractions (Notice IMPROPER!).',
        steps: [
          'Expand denominator: (x − 1)(x + 2) = x² + x − 2. Top deg 2 = Bottom deg 2 => Improper!',
          'Long Division: (3x² + 2x − 1) ÷ (x² + x − 2) gives Quotient = 3, Remainder = (3x² + 2x − 1) − 3(x² + x − 2) = −x + 5.',
          'So expression = 3 + (5 − x) / [(x − 1)(x + 2)].',
          'Split (5 − x)/[(x − 1)(x + 2)] = A/(x − 1) + B/(x + 2):',
          'Put x = 1: 4 = 3A => A = 4/3; put x = −2: 7 = −3B => B = −7/3.',
        ],
        answer: '3 + 4/[3(x − 1)] − 7/[3(x + 2)]',
      },
    ],
    keyPoints: [
      'Always divide out Improper fractions (deg Top ≥ deg Bottom) BEFORE decomposing.',
      'Factor denominator Q(x) completely (e.g., split x² − 1 into (x − 1)(x + 1)) first.',
      'Repeated linear (x − r)² needs BOTH A/(x − r) AND B/(x − r)².',
      'Irreducible quadratic (x² + k) needs LINEAR numerator (Bx + C)/(x² + k).',
      'Verify final partial fractions quickly by plugging a test number like x = 0 or x = 3.',
    ],
    topicSummary:
      'Partial Fractions break complicated rational expressions into clean elementary linear and quadratic terms indispensable for telescoping series, binomial expansions, and integration.',
    practiceQuestions: [
      { question: 'Decompose (7x + 1) / [(x − 1)(x + 3)] into Partial Fractions.', answer: '2/(x − 1) + 5/(x + 3)', explanation: 'At x=1: 8 = 4A => A=2; at x=−3: −20 = −4B => B=5.' },
      { question: 'Write the correct partial fraction template (without solving) for (3x + 2) / [x(x − 1)²(x² + 5)].', answer: 'A/x + B/(x − 1) + C/(x − 1)² + (Dx + E)/(x² + 5)', explanation: '5 constants match degree 5 denominator cleanly.' },
      { question: 'Decompose (2x + 7) / (x + 2)² cleanly.', answer: '2/(x + 2) + 3/(x + 2)²', explanation: '2x+7 = A(x+2) + B => A=2; 2(2)+B=7 => B=3.' },
      { question: 'First step required before applying Partial Fractions to (x³ + 4) / (x² − 4)?', answer: 'Polynomial Long Division giving Quotient x + Remainder (4x + 4)/(x² − 4)', explanation: 'Top degree 3 ≥ Bottom degree 2 (Improper!).' },
      { question: 'Use partial fractions to evaluate the telescoping sum Σ (r = 1 to 10) of 1/[r(r + 1)].', answer: '10/11', explanation: '1/r − 1/(r+1) cancels middle terms: 1 − 1/11 = 10/11.' },
      { question: 'Decompose (4x − 1) / (x² − 1) cleanly.', answer: '3/[2(x − 1)] + 5/[2(x + 1)]', explanation: 'Factor (x−1)(x+1): x=1 => 3=2A (A=3/2); x=−1 => −5=−2B (B=5/2).' },
    ],
  },
];
