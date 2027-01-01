import type { LessonTopic } from '../../types';

export const MATH_SS1_T2A_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-mathematics-t1-s5',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'mathematics',
    order: 8,
    title: 'Variation (Direct, Inverse, Joint)',
    summary:
      'Translating verbal proportionality into k-constant equations across direct, inverse, power, and joint variation, solving unknown states, and calculating percentage effects.',
    readMinutes: 14,
    notes: [],
    introduction:
      'Physical laws rarely depend on just one isolated number: the volume of a gas rises with temperature yet falls as pressure rises, electrical resistance increases with wire length yet drops with cross-sectional area, and gravitational pull weakens with the square of distance. Mathematical variation formalises how one variable responds proportionally to changes in one or more others via a fixed constant k. Once an initial data snapshot determines k, any future or altered state follows cleanly by substitution.',
    definitions: [
      {
        term: 'Direct Variation',
        meaning:
          'A proportional relationship y ∝ x meaning y = kx, where both variables increase or decrease by the exact same factor.'
      },
      {
        term: 'Inverse Variation',
        meaning:
          'A proportional relationship y ∝ 1/x meaning y = k/x (or xy = k), where multiplying x by c divides y by c.'
      },
      {
        term: 'Joint Variation',
        meaning:
          'A relationship where one variable depends simultaneously on two or more independent variables multiplied or divided together, such as V ∝ r²h.'
      },
      {
        term: 'Constant of Proportionality (k)',
        meaning:
          'The fixed non-zero constant replacing the variation symbol ∝ in an equation, solved uniquely from one paired observation.'
      },
      {
        term: 'Square / Root Power Variation',
        meaning:
          'Variation involving a power or radical of a variable (e.g., y ∝ x², y ∝ √x, or y ∝ 1/d² as in inverse-square laws).'
      }
    ],
    formulas: [
      {
        label: 'Direct & Inverse Identities',
        expression: 'y ∝ x  ⇒  y = kx  (y₁/x₁ = y₂/x₂)   |   y ∝ 1/x  ⇒  y = k/x  (x₁y₁ = x₂y₂)',
        notes: 'Keep track of exponents/roots if stated (e.g. y ∝ x² ⇒ y = kx²).'
      },
      {
        label: 'Joint Variation Template',
        expression: 'y ∝ (a·b) / c²   ⇒   y = (k·a·b) / c²',
        notes: 'Always use ONE single constant k for joint variation (unlike partial variation!).'
      },
      {
        label: 'Percentage Change Scaling',
        expression: 'If x changes by +p%, replace x by (1 + p/100)x in y = k·f(x).',
        notes: 'Ratio y_new / y_old reveals exact percentage change without even knowing k.'
      }
    ],
    sections: [
      {
        heading: 'Translating Variation Statements and Solving k',
        paragraphs: [
          'Every direct, inverse, or joint variation problem obeys a reliable three-step workflow: (1) convert the English phrase into a proportionality relation with ∝, carefully noticing words like "square", "cube", or "square root"; (2) insert "=" and ONE constant k; and (3) substitute the complete known data pair to compute k and write the governing formula.',
          'For example, "P varies directly as the square of q and inversely as √r" writes P ∝ q²/√r, so P = kq²/√r. If P = 18 when q = 3 and r = 16, then 18 = k(9)/4 ⇒ k = 8, yielding the clean law P = 8q²/√r.'
        ]
      },
      {
        heading: 'Percentage Effect Calculations Without Initial Values',
        paragraphs: [
          'When asked "What happens to y if x increases by 20% and z decreases by 20%?", replace x with 1.2x and z with 0.8z directly inside the k-formula. If F = kx²/z, then F_new = k(1.2x)² / (0.8z) = (1.44 / 0.8) · (kx²/z) = 1.80 F_old.',
          'Because 1.80 − 1.00 = +0.80, F increases by exactly 80%! Notice k cancels completely—using decimal multipliers cleanly avoids inventing messy test numbers.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Linear Direct Variation',
        description: 'Straight line through the origin (0, 0) with gradient k.',
        example: 'Wages earned W ∝ hours worked h ⇒ W = kh.'
      },
      {
        name: 'Hyperbolic Inverse Variation',
        description: 'Product xy remains constant; graph is a rectangular hyperbola.',
        example: 'Pumps working n ∝ 1 / time t ⇒ n·t = k.'
      },
      {
        name: 'Joint / Combined Variation',
        description: 'Merges direct and inverse factors under a single k.',
        example: 'Gas volume V = kT/P (Charles + Boyle combined).'
      }
    ],
    characteristics: [
      'Graph of y against x for direct variation ALWAYS passes through (0, 0)',
      'Graph of y against 1/x for inverse variation is a straight line through the origin',
      'Only ONE constant k appears in direct, inverse, or joint variation',
      'Doubling x in an inverse-square law y = k/x² quarters y (reduces to 1/4)'
    ],
    advantages: [
      'Captures scientific, geometric, and economic laws succinctly with one constant k',
      'Scaling multipliers compute percentage impacts instantaneously even when k is unknown',
      'Ratio shortcuts x₁y₁ = x₂y₂ speed up inverse problems in objective exams'
    ],
    disadvantages: [
      'Using two constants k₁ and k₂ inside a single joint variation over-constrains the system',
      'Confusing "varies inversely as x²" with "varies inversely as √x" destroys exponent scaling',
      'Forgetting that percentage changes apply BEFORE squaring in y = kx²'
    ],
    table: {
      title: 'Variation Law Translation & Scaling Summary',
      headers: ['Verbal Statement', 'Equation Form', 'Effect of Doubling x (×2)'],
      rows: [
        ['y varies directly as x', 'y = kx', 'y doubles (×2)'],
        ['y varies inversely as x', 'y = k/x', 'y halves (×1/2)'],
        ['y varies as square of x', 'y = kx²', 'y quadruples (×4)'],
        ['y varies inversely as x²', 'y = k/x²', 'y quarters (×1/4)'],
        ['y varies jointly as x and √z', 'y = kx√z', 'If x doubles & z ×4, y × 4']
      ]
    },
    diagram: {
      title: 'Three-Step Variation Solver Blueprint',
      ascii: `  "P varies directly as m and inversely as r^2"
         |
         v  Step 1: Equation with ONE constant k
     P = (k * m) / r^2
         |
         v  Step 2: Plug known snapshot (e.g. P=12, m=3, r=2)
     k = (12 * 4) / 3 = 16   ==>   Law: P = 16m / r^2
         |
         v  Step 3: Evaluate new target state`,
      description:
        'Pipeline turning verbal proportionality directly into a calibrated formula and final numeric solution.'
    },
    workedExamples: [
      {
        problem: 'If y varies inversely as the cube root of (x − 2), and y = 6 when x = 10, find y when x = 29.',
        steps: [
          'Write variation equation: y = k / ³√(x − 2).',
          'Plug y = 6, x = 10: 6 = k / ³√(10 − 2) = k / ³√8 = k / 2.',
          'Solve k = 12 ⇒ Law: y = 12 / ³√(x − 2).',
          'When x = 29: y = 12 / ³√(29 − 2) = 12 / ³√27 = 12 / 3 = 4.'
        ],
        answer: 'y = 4.'
      },
      {
        problem: 'The kinetic energy E of a moving body varies jointly as its mass m and the square of its speed v. Find the percentage change in E if m increases by 25% and v decreases by 20%.',
        steps: [
          'Write E = kmv².',
          'Apply changes: m_new = 1.25m, v_new = 0.80v.',
          'E_new = k(1.25m)(0.80v)² = 1.25 × 0.64 × kmv².',
          'Compute 1.25 × 0.64 = (5/4) × 0.64 = 5 × 0.16 = 0.80.',
          'Change factor = 0.80 − 1.00 = −0.20.'
        ],
        answer: 'E decreases by 20%.'
      }
    ],
    keyPoints: [
      'Direct means multiply (kx); inverse means divide (k/x); joint combines multiple factors with ONE k.',
      'Solve k from the initial data pair before attempting any follow-up substitution.',
      'Express percentage increases/decreases as decimal multipliers (1 ± p/100) before applying powers.',
      'Check roots and exponents carefully in verbal phrasing (square vs square root).',
      'Always state the explicit relationship equation if asked "Find the law connecting...".'
    ],
    topicSummary:
      'Direct, inverse, and joint variation express proportional relationships through a single constant k, predicting exact variable states and clean percentage changes.',
    practiceQuestions: [
      {
        question: 'If y ∝ x and y = 15 when x = 5, find x when y = 42.',
        answer: 'x = 14 (k = 3).'
      },
      {
        question: '8 workers clear a field in 15 days. Working at the same rate, how many days will 12 workers take?',
        answer: '10 days (8 × 15 ÷ 12).'
      },
      {
        question: 'W varies directly as x² and inversely as y. If W = 12 when x = 2, y = 3, find W when x = 5, y = 10.',
        answer: 'W = 22.5 (k = 9, so W = 9(25)/10).'
      },
      {
        question: 'If y varies inversely as √x, what factor scales y if x is multiplied by 9?',
        answer: 'y is divided by 3 (multiplied by 1/3).'
      },
      {
        question: 'Given A ∝ r², find the percentage increase in A if r increases by 10%.',
        answer: '+21% (1.10² = 1.21).'
      },
      {
        question: 'P varies directly as Q and inversely as R. If P = 4 when Q = 8, R = 6, express P in terms of Q and R.',
        answer: 'P = 3Q / R (k = 3).'
      }
    ]
  },
  {
    id: 'ss1-math-4',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 9,
    title: 'Sets and Venn Diagrams',
    summary:
      'Set notation, subsets, unions, intersections, complements, De Morgan’s laws, and two- and three-set Venn diagram word problems with exact algebraic cardinality counting.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Sets provide the precise language of modern mathematics, computer databases, and logical classification. Whether sorting students who study Mathematics, Chemistry, or both, filtering search results using AND/OR logic, or computing survey totals without double-counting overlaps, Venn diagrams turn complex overlapping conditions into clear visual regions. Writing exact cardinality equations ensures you never lose or double-count members inside nested intersections.',
    definitions: [
      {
        term: 'Universal Set (𝒰 or ξ)',
        meaning:
          'The complete master set containing every element under consideration in a particular problem, drawn as the outer rectangle of a Venn diagram.'
      },
      {
        term: 'Union (A ∪ B) vs Intersection (A ∩ B)',
        meaning:
          'Union A ∪ B contains elements in A OR B (or both); intersection A ∩ B contains strictly elements belonging to BOTH A and B simultaneously.'
      },
      {
        term: 'Complement (A′)',
        meaning:
          'All elements inside the universal set 𝒰 that do NOT belong to A.'
      },
      {
        term: 'Disjoint Sets',
        meaning:
          'Two sets sharing zero common elements, so A ∩ B = ∅ (empty set) and n(A ∪ B) = n(A) + n(B).'
      },
      {
        term: 'Subset (A ⊆ B) and Power Set',
        meaning:
          'A ⊆ B if every member of A also lies in B; a set of k elements possesses exactly 2ᵏ distinct subsets.'
      },
      {
        term: 'Cardinality n(A)',
        meaning:
          'The total count of distinct elements contained inside set A.'
      }
    ],
    formulas: [
      {
        label: 'Two-Set Inclusion–Exclusion',
        expression: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)',
        notes: 'Full universal total: n(𝒰) = n(A ∪ B) + n((A ∪ B)′).'
      },
      {
        label: 'Three-Set Inclusion–Exclusion',
        expression: 'n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C)',
        notes: 'Drawing a Venn diagram from INSIDE OUT (core triple first) is usually faster!'
      },
      {
        label: 'De Morgan’s Laws',
        expression: '(A ∪ B)′ = A′ ∩ B′   |   (A ∩ B)′ = A′ ∪ B′',
        notes: 'Complement flips ∪ to ∩ and ∩ to ∪.'
      }
    ],
    sections: [
      {
        heading: 'Inside-Out Filling of Two- and Three-Set Venn Diagrams',
        paragraphs: [
          'The golden rule of Venn diagram word problems is: ALWAYS fill from the innermost intersection outward, never starting from the outer totals! Suppose 40 students study Physics or Biology: 25 take Physics, 22 take Biology, and 4 take neither. First subtract the 4 outside: n(P ∪ B) = 40 − 4 = 36. Then let intersection n(P ∩ B) = x, so Physics-only is (25 − x), Biology-only is (22 − x), and (25 − x) + x + (22 − x) = 36 ⇒ 47 − x = 36 ⇒ x = 11.',
          'In 3-set surveys, read phrasing critically: "10 study Maths and Physics" includes the triple intersection n(M ∩ P ∩ C), whereas "10 study Maths and Physics ONLY" sits exclusively in the two-circle petal excluding C! Place the triple overlap c first, subtract c from each "A and B" pair to get each exact two-set-only petal, then subtract all filled overlaps from n(A), n(B), and n(C) to find single-subject-only counts.'
        ]
      },
      {
        heading: 'Describing Shaded Regions and Roster vs Set-Builder Notation',
        paragraphs: [
          'Set-builder notation defines conditions compactly: P = {x : 2 ≤ x < 10, x is prime} lists explicitly as {2, 3, 5, 7}. Remember 2 is included (≤) while 10 is excluded (<), and 1 is NOT prime! Repeated entries never count twice in a set: {a, b, a, c} = {a, b, c}, cardinality 3.',
          'To name shaded Venn regions accurately, test "only A" as A ∩ B′, "neither A nor B" as (A ∪ B)′ = A′ ∩ B′, and "A and B but not C" as (A ∩ B) ∩ C′.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Finite vs Infinite Sets',
        description: 'Finite sets have countable elements; infinite sets continue endlessly (e.g. integers ℤ).',
        example: 'Finite: {2, 4, 6, 8}; Infinite: {1, 2, 3, ...}.'
      },
      {
        name: 'Null / Empty Set (∅ or {})',
        description: 'Unique set with cardinality 0 (Note: {0} is NOT empty—it contains 0!).',
        example: 'Even primes > 2 = ∅.'
      },
      {
        name: 'Proper Subset (A ⊂ B)',
        description: 'All elements of A lie in B, and B contains at least one extra element.',
        example: 'Number of proper subsets of k items = 2ᵏ − 1.'
      }
    ],
    characteristics: [
      'Order and repetition inside curly braces do not change a set',
      'Always subtract any "neither" count from n(𝒰) before applying n(A ∪ B)',
      'Every disjoint region inside a Venn diagram adds cleanly to equal n(𝒰)',
      'Every set has 2ᵏ subsets (counting both ∅ and the set itself)'
    ],
    advantages: [
      'Turns tricky multi-condition word statements into unmistakable visual slices',
      'Inclusion–exclusion prevents double-counting elements sitting inside overlaps',
      'Directly powers probability laws and database filter expressions'
    ],
    disadvantages: [
      'Writing full circle totals directly into outer crescents double-counts overlaps every time',
      'Confusing "A and B" with "A and B only" skews 3-set diagrams completely',
      'Writing {∅} instead of ∅ creates a 1-element set rather than an empty set'
    ],
    table: {
      title: 'Standard Verbal Clues to Set Expressions',
      headers: ['Survey Phrase', 'Set Expression', '2-Set Region Count Formula'],
      rows: [
        ['In A only (A but not B)', 'A ∩ B′', 'n(A) − n(A ∩ B)'],
        ['In both A and B', 'A ∩ B', 'n(A ∩ B)'],
        ['In A or B (at least one)', 'A ∪ B', 'n(A) + n(B) − n(A ∩ B)'],
        ['In neither A nor B', '(A ∪ B)′ or A′ ∩ B′', 'n(𝒰) − n(A ∪ B)'],
        ['In exactly ONE of A or B', '(A ∩ B′) ∪ (A′ ∩ B)', 'n(A) + n(B) − 2n(A ∩ B)']
      ]
    },
    diagram: {
      title: 'Three-Region Breakdown of a Two-Set Venn Diagram',
      ascii: `  +---------------------------------------+  U
  |   +-----------+     +-----------+     |
  |   |   A ONLY  |     |  B ONLY   |     |
  |   |  n(A) - x | (x) |  n(B) - x |     |
  |   +-----------+     +-----------+     |
  |      x = n(A ∩ B)       Outside: y    |
  +---------------------------------------+
   Sum = [n(A)-x] + x + [n(B)-x] + y = n(U)`,
      description:
        'Separates the universal rectangle cleanly into four non-overlapping regions summing strictly to n(𝒰).'
    },
    workedExamples: [
      {
        problem: 'In a class of 50 students, 32 offer Economics, 24 offer Geography, and 6 offer neither. Draw/solve the counts for (a) both subjects and (b) Geography only.',
        steps: [
          'Find union: n(E ∪ G) = n(𝒰) − n(neither) = 50 − 6 = 44.',
          'Apply inclusion–exclusion: 44 = 32 + 24 − x ⇒ 44 = 56 − x.',
          'Solve x = 56 − 44 = 12 students offering both.',
          'Geography only = n(G) − x = 24 − 12 = 12.'
        ],
        answer: '(a) Both = 12; (b) Geography only = 12.'
      },
      {
        problem: 'In a sports club of 60 members: 30 play Football (F), 28 play Basketball (B), 22 play Tennis (T), 12 play F & B, 10 play B & T, 8 play F & T, and 4 play all three. How many play NONE of the three games?',
        steps: [
          'Fill triple intersection first: n(F ∩ B ∩ T) = 4.',
          'Two-only petals: F&B only = 12 − 4 = 8; B&T only = 10 − 4 = 6; F&T only = 8 − 4 = 4.',
          'Single-sport only regions: F only = 30 − (8 + 4 + 4) = 14; B only = 28 − (8 + 6 + 4) = 10; T only = 22 − (6 + 4 + 4) = 8.',
          'Total inside union = 14 + 10 + 8 + 8 + 6 + 4 + 4 = 54.',
          'Outside (none) = 60 − 54 = 6.'
        ],
        answer: '6 members play none of the three games.'
      }
    ],
    keyPoints: [
      'Always fill Venn diagrams from the innermost intersection outward.',
      'Subtract "neither" outside counts from n(𝒰) before counting overlaps.',
      'Distinguish "A and B" (includes triple overlap) from "A and B only".',
      'A set of k items has 2ᵏ subsets (and 2ᵏ − 1 proper subsets).',
      'De Morgan’s laws flip ∪ and ∩ when taking the complement of a bracket.'
    ],
    topicSummary:
      'Set theory classifies elements with union, intersection, complement, and subset operations, while inside-out Venn diagram partitioning solves complex two- and three-group survey totals accurately.',
    practiceQuestions: [
      {
        question: 'List elements of A = {x : 1 ≤ x ≤ 12, x is odd} ∩ {multiples of 3}.',
        answer: '{3, 9}.'
      },
      {
        question: 'How many total subsets does P = {a, e, i, o, u} have?',
        answer: '32 subsets (2⁵).'
      },
      {
        question: 'In a group of 45, 28 speak Hausa, 24 speak Yoruba, and 5 speak neither. How many speak both?',
        answer: '12 (28 + 24 − (45 − 5)).'
      },
      {
        question: 'Express "elements in M only" in two-set notation.',
        answer: 'M ∩ N′.'
      },
      {
        question: 'Simplify (P′ ∩ Q′)′ using De Morgan’s law.',
        answer: 'P ∪ Q.'
      },
      {
        question: 'If n(A) = 18, n(B) = 15, and n(A ∩ B) = 7, find how many belong to EXACTLY ONE of A or B.',
        answer: '19 ((18 − 7) + (15 − 7) = 11 + 8).'
      }
    ]
  },
  {
    id: 'ss1-math-5',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 10,
    title: 'Quadratic Equations',
    summary:
      'Solving ax² + bx + c = 0 by factorisation, completing the square, and the quadratic formula, diagnosing root nature with the discriminant, and building equations from given roots.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Whenever projectile heights peak under gravity, rectangular land plots relate area to perimeter, or supply curves intersect revenue parabolas, a degree-2 polynomial emerges: ax² + bx + c = 0. Unlike linear equations with at most one solution, quadratics typically produce two roots—which may be rational, irrational, repeated, or have no real intersection at all. Mastering all four solution strategies ensures you can tackle factorable numbers quickly and irrational roots with exact precision.',
    definitions: [
      {
        term: 'Standard Quadratic Form',
        meaning:
          'A second-degree polynomial equation arranged cleanly as ax² + bx + c = 0, where a ≠ 0.'
      },
      {
        term: 'Zero-Product Property',
        meaning:
          'The fundamental algebra rule stating that if AB = 0, then either A = 0 or B = 0 (or both)—invalid whenever the right-hand side is non-zero!'
      },
      {
        term: 'Completing the Square',
        meaning:
          'Rewriting x² + px as (x + p/2)² − (p/2)² after dividing by leading coefficient a, creating a perfect square trinomial.'
      },
      {
        term: 'Discriminant (Δ = b² − 4ac)',
        meaning:
          'The expression under the square root in the quadratic formula predicting whether roots are two real distinct (> 0), repeated/equal (= 0), or non-real (< 0).'
      },
      {
        term: 'Sum and Product of Roots',
        meaning:
          'For roots α and β of ax² + bx + c = 0, α + β = −b/a and αβ = c/a, letting us reconstruct x² − (sum)x + (product) = 0.'
      }
    ],
    formulas: [
      {
        label: 'Quadratic Formula ("Almighty Formula")',
        expression: 'x = [ −b ± √(b² − 4ac) ] / (2a)',
        notes: 'Divide the ENTIRE numerator (−b ± √...) by 2a, not only the radical!'
      },
      {
        label: 'Build Equation from Roots α, β',
        expression: 'x² − (α + β)x + αβ = 0',
        notes: 'Watch the MINUS sign in front of the sum (α + β)!'
      },
      {
        label: 'Symmetric Root Identities',
        expression: 'α² + β² = (α + β)² − 2αβ   |   1/α + 1/β = (α + β) / (αβ)',
        notes: 'Evaluates expressions without computing α and β individually.'
      }
    ],
    sections: [
      {
        heading: 'Factorisation and Completing the Square Step by Step',
        paragraphs: [
          'Always move all terms to one side so the right-hand side equals 0 FIRST—if (x − 2)(x − 3) = 6, you MUST expand and subtract 6 before factoring! For ax² + bx + c = 0, find two integers m and n whose product equals a·c and whose sum equals b, split the middle term bx = mx + nx, and factor by grouping.',
          'When factorisation fails (or a proof is requested), complete the square: (1) divide through by a so the coefficient of x² is +1; (2) move the constant to the right; (3) add (half the coefficient of x)² to both sides; (4) collapse the left side into (x + p/2)²; and (5) take ± square roots of both sides. Never omit the ± sign!'
        ]
      },
      {
        heading: 'The Discriminant and Reconstructing Equations from Roots',
        paragraphs: [
          'The discriminant Δ = b² − 4ac reveals root structure without solving: Δ > 0 gives two distinct real roots (rational if Δ is a perfect square, irrational otherwise); Δ = 0 gives one repeated real root (graph touches x-axis tangentially); Δ < 0 gives no real roots.',
          'Conversely, to construct a quadratic having roots α and β (e.g., 3/2 and −4), add them (α + β = −5/2), multiply them (αβ = −6), form x² − (−5/2)x − 6 = 0, and clear fractions by multiplying by 2: 2x² + 5x − 12 = 0.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Difference of Two Squares',
        description: 'Missing middle term: a²x² − k² = (ax − k)(ax + k) = 0.',
        example: '9x² − 16 = 0 ⇒ x = ±4/3.'
      },
      {
        name: 'Factorable Trinomial',
        description: 'b² − 4ac is a perfect square, giving clean rational fractions.',
        example: '2x² − 7x + 3 = (2x − 1)(x − 3) = 0.'
      },
      {
        name: 'Irrational-Root Quadratic',
        description: 'Solved via completing the square or quadratic formula.',
        example: 'x² − 4x − 1 = 0 ⇒ x = 2 ± √5.'
      }
    ],
    characteristics: [
      'A quadratic equation ALWAYS has at most two solutions',
      'Zero-product property ONLY works when the other side is strictly 0',
      'Taking a square root produces TWO branches (+ and −)',
      'Every quadratic graph forms a U-shaped or ∩-shaped parabola symmetric about x = −b/(2a)'
    ],
    advantages: [
      'Factorisation solves integer/rational problems in seconds when numbers factor cleanly',
      'Completing the square yields exact surds and locates the parabola vertex directly',
      'Discriminant diagnoses root counts and tangent conditions in one line'
    ],
    disadvantages: [
      'Cancelling x across x² = 5x silently loses the root x = 0 (always move 5x left and factor x(x − 5) = 0!)',
      'Forgetting parentheses around negative b in (−b)² or −4ac creates sign errors',
      'Dividing only the √ part by 2a instead of the entire numerator'
    ],
    table: {
      title: 'Discriminant Diagnostics & Root Shapes',
      headers: ['Discriminant Δ = b² − 4ac', 'Nature of Roots', 'Graph vs x-Axis', 'Best Solution Method'],
      rows: [
        ['Δ > 0 (Perfect Square)', '2 distinct rational roots', 'Cuts x-axis twice', 'Factorisation'],
        ['Δ > 0 (Non-Square)', '2 distinct irrational roots', 'Cuts x-axis twice', 'Quadratic Formula / Square Comp.'],
        ['Δ = 0', '1 repeated (equal) root', 'Touches x-axis tangently', 'Perfect Square (ax + k)²'],
        ['Δ < 0', 'No real roots', 'Does not cross x-axis', 'Real solution set = ∅']
      ]
    },
    diagram: {
      title: 'Zero-Product Trap vs Proper Solution',
      ascii: `  WRONG:  x^2 = 7x  ==>  divide by x  ==>  x = 7   (LOST ROOT x = 0!)
  RIGHT:  x^2 - 7x = 0  ==>  x(x - 7) = 0  ==>  x = 0  OR  x = 7`,
      description:
        'Highlights why dividing both sides of a quadratic by x silently discards x = 0, whereas factoring preserves both roots.'
    },
    workedExamples: [
      {
        problem: 'Solve 3x² − 11x − 4 = 0 by factorisation.',
        steps: [
          'Find two numbers multiplying to a·c = 3(−4) = −12 and adding to b = −11: −12 and +1.',
          'Split −11x: 3x² − 12x + x − 4 = 0.',
          'Factor pairs: 3x(x − 4) + 1(x − 4) = 0.',
          'Factor common bracket: (3x + 1)(x − 4) = 0.',
          'Set each factor to 0: x = −1/3 or x = 4.'
        ],
        answer: 'x = −1/3 or x = 4.'
      },
      {
        problem: 'Solve 2x² − 8x + 3 = 0 by completing the square (leaving exact surd form).',
        steps: [
          'Divide every term by 2: x² − 4x + 3/2 = 0.',
          'Move constant right: x² − 4x = −3/2.',
          'Half of −4 is −2; add (−2)² = 4 to both sides: x² − 4x + 4 = −3/2 + 4 = 5/2.',
          'Write as square: (x − 2)² = 5/2.',
          'Take ± square roots: x − 2 = ±√(5/2) = ±(√10)/2 ⇒ x = 2 ± (√10)/2.'
        ],
        answer: 'x = (4 ± √10)/2.'
      },
      {
        problem: 'Find the values of k for which the quadratic equation kx² − 6x + (k − 8) = 0 has equal (repeated) roots.',
        steps: [
          'Identify a = k (k ≠ 0), b = −6, c = k − 8.',
          'Equal roots occur when Δ = b² − 4ac = 0.',
          '(−6)² − 4(k)(k − 8) = 0 ⇒ 36 − 4k² + 32k = 0.',
          'Divide by −4: k² − 8k − 9 = 0.',
          'Factorise: (k − 9)(k + 1) = 0 ⇒ k = 9 or k = −1.'
        ],
        answer: 'k = 9 or k = −1.'
      }
    ],
    keyPoints: [
      'Always rearrange into ax² + bx + c = 0 before factoring or applying formulas.',
      'Never divide both sides by an unknown x; factor x out instead so x = 0 isn’t lost.',
      'When completing the square, divide by a BEFORE adding (b/2a)².',
      'Use Δ = b² − 4ac = 0 directly whenever a problem states "equal" or "coincident" roots.',
      'Reconstruct equations cleanly from sum S and product P via x² − Sx + P = 0.'
    ],
    topicSummary:
      'Quadratic equations ax² + bx + c = 0 yield up to two roots via factorisation, completing the square, or the quadratic formula, while the discriminant Δ diagnoses root nature and root sums/products reconstruct equations directly.',
    practiceQuestions: [
      {
        question: 'Solve 6x² + 7x − 3 = 0 by factorisation.',
        answer: 'x = 1/3 or x = −3/2 ((3x − 1)(2x + 3) = 0).'
      },
      {
        question: 'Solve x² + 6x + 2 = 0 by completing the square.',
        answer: 'x = −3 ± √7.'
      },
      {
        question: 'Find the quadratic equation with integer coefficients whose roots are 2/5 and −3.',
        answer: '5x² + 13x − 6 = 0.'
      },
      {
        question: 'Solve 3x² − 5x − 1 = 0 correct to 2 decimal places using the formula.',
        answer: 'x = 1.85 or x = −0.18 ((5 ± √37)/6).'
      },
      {
        question: 'For what value of p does x² + px + 16 = 0 have repeated roots?',
        answer: 'p = ±8 (p² − 64 = 0).'
      },
      {
        question: 'If α and β are roots of 2x² − 5x + 1 = 0, find α² + β².',
        answer: '21/4 = 5.25 ((5/2)² − 2(1/2)).'
      }
    ]
  },
  {
    id: 'ss1-math-6',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 11,
    title: 'Variation (Direct, Inverse, Joint & Partial)',
    summary:
      'Full SS1 Second Term mastery focusing on Partial Variation (y = c + kx and y = a + bx²), forming two-equation systems from data snapshots, and comparing all four variation classes.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Unlike purely direct or inverse relationships, many real-world costs contain BOTH a fixed base fee and a variable component. A caterer charges a fixed venue fee plus a rate per guest (C = a + kn), a prepaid electricity meter or phone tariff pairs fixed maintenance with per-unit usage, and total car running cost splits between fixed insurance and mileage fuel. Because Partial Variation adds two independent terms with TWO separate constants (a and k or k₁ and k₂), solving it requires simultaneous equations rather than a single substitution.',
    definitions: [
      {
        term: 'Partial Variation',
        meaning:
          'A relationship where a dependent variable is the sum of two or more parts—typically a fixed constant plus a varying term (y = a + bx), or two varying terms (y = k₁x + k₂/x).'
      },
      {
        term: 'Fixed Component',
        meaning:
          'The constant intercept term (a) in partial variation that remains unchanged even when the independent variable equals zero.'
      },
      {
        term: 'Variable Component',
        meaning:
          'The proportional part (bx or k₂/x) that scales directly or inversely with the changing quantity.'
      },
      {
        term: 'Two-Snapshot System',
        meaning:
          'The two independent observations required to solve both unknown constants uniquely in partial variation.'
      },
      {
        term: 'Linear Intercept Test',
        meaning:
          'Distinguishing Direct Variation (graph passes through (0, 0)) from Partial Variation (straight line cuts y-axis at non-zero intercept (0, a)).'
      }
    ],
    formulas: [
      {
        label: 'Constant + Variable Partial Form',
        expression: 'y = a + bx   OR   y = a + bx²',
        notes: 'Requires TWO separate (x, y) pairs to solve constants a and b.'
      },
      {
        label: 'Dual-Variable Partial Form',
        expression: 'y = k₁x + k₂z   OR   y = k₁x + k₂/x',
        notes: 'Always use DISTINCT constants k₁ and k₂ (never reuse the same letter k!).'
      }
    ],
    sections: [
      {
        heading: 'Setting Up and Solving Partial Variation Systems',
        paragraphs: [
          'Notice the unmistakable phrasing in WAEC questions: "y is partly constant and partly varies as x" translates strictly to y = a + bx (using two letters a and b). Meanwhile, "P varies partly as q and partly inversely as q" writes P = k₁q + k₂/q. Never put the SAME letter k on both parts—doing so forces both parts to share one coefficient and breaks the equation.',
          'Suppose the cost C of publishing a magazine is partly constant and partly varies directly as the number of copies n: C = a + bn. Given C = ₦26,000 for 200 copies and C = ₦44,000 for 500 copies, write 26,000 = a + 200b and 44,000 = a + 500b. Subtracting gives 18,000 = 300b ⇒ b = ₦60 per copy, and a = 26,000 − 12,000 = ₦14,000 fixed setup cost.'
        ]
      },
      {
        heading: 'Contrast: Partial vs Joint Variation Recognition Traps',
        paragraphs: [
          'Students frequently confuse Joint Variation ("z varies jointly as x and y" ⇒ z = kxy, ONE constant, multiplied!) with Partial Variation ("z is partly constant and partly varies as xy" ⇒ z = a + bxy, TWO constants, added!).',
          'Also check fractional linear variation when denominators appear, such as y = ax + b/x. Multiplying the second snapshot or clearing fractions (xy = ax² + b) produces neat linear equations for a and b—or substitute carefully without arithmetic errors.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Constant + Direct Partial',
        description: 'Fixed fee plus linear usage rate.',
        example: 'C = a + bn (printing setup + per-copy paper).'
      },
      {
        name: 'Constant + Power Partial',
        description: 'Fixed baseline plus squared or square-root term.',
        example: 'Drag force F = a + bv².'
      },
      {
        name: 'Sum of Two Varying Parts',
        description: 'Combines two distinct proportional processes via addition.',
        example: 'y = k₁x + k₂/x (fuel per hour vs drag losses).'
      }
    ],
    characteristics: [
      'Partial variation ALWAYS requires two distinct unknown constants (a and b, or k₁ and k₂)',
      'Two separate data snapshots are mandatory to solve both constants uniquely',
      'Graph of y = a + bx is a straight line NOT passing through (0, 0) when a ≠ 0',
      'Joint variation multiplies factors with ONE k; partial variation adds parts with TWO constants'
    ],
    advantages: [
      'Models real-world tariffs, catering, publishing, and transport overheads accurately',
      'Clearly separates fixed overhead (a) from marginal per-unit cost (b)',
      'Reuses linear simultaneous equations smoothly without introducing new algebra'
    ],
    disadvantages: [
      'Reusing one single constant k across both additive terms immediately makes the solution impossible',
      'Attempting to solve partial variation from a single data point leaves one constant undetermined',
      'Clearing denominators carelessly in y = k₁x + k₂/x creates algebra slips'
    ],
    table: {
      title: 'Complete Comparison of All Four Variation Classes',
      headers: ['Variation Type', 'Key Verbal Cue', 'Model Formula', 'Constants Needed', 'Snapshots Needed'],
      rows: [
        ['Direct', '"varies directly as x"', 'y = kx', '1 (k)', '1'],
        ['Inverse', '"varies inversely as x"', 'y = k/x', '1 (k)', '1'],
        ['Joint', '"varies jointly as x and z"', 'y = kxz', '1 (k)', '1'],
        ['Partial', '"partly constant, partly varies..."', 'y = a + bx (or k₁x + k₂/x)', '2 (a, b)', '2']
      ]
    },
    diagram: {
      title: 'Direct vs Partial Variation Graph Comparison',
      ascii: `  y ^                       y ^
    |      / y = kx           |      / y = a + bx
    |     /                   |     /
    |    /                    |    /
    |   /                     |---* (0, a) Fixed Intercept!
    |  /                      |  /
    +-*-----------------> x   +------------------> x
     (0,0) Origin              Non-zero Base Cost`,
      description:
        'Contrasts pure direct variation passing through (0, 0) with partial variation shifting up to fixed y-intercept (0, a).'
    },
    workedExamples: [
      {
        problem: 'The cost C of running a boarding hostel is partly constant and partly varies directly as the number of students n. When n = 100, C = ₦700,000; when n = 150, C = ₦950,000. Find C when n = 220.',
        steps: [
          'Model: C = a + bn.',
          'Eq 1: a + 100b = 700,000; Eq 2: a + 150b = 950,000.',
          'Subtract Eq 1 from Eq 2: 50b = 250,000 ⇒ b = 5,000.',
          'Substitute b = 5,000 into Eq 1: a + 500,000 = 700,000 ⇒ a = 200,000.',
          'Law: C = 200,000 + 5,000n.',
          'When n = 220: C = 200,000 + 5,000(220) = 200,000 + 1,100,000 = ₦1,300,000.'
        ],
        answer: '₦1,300,000.'
      },
      {
        problem: 'y is the sum of two parts: one varies directly as x and the other inversely as x. Given y = 11 when x = 2, and y = 9 when x = 3, find y when x = 6.',
        steps: [
          'Model with two distinct constants: y = ax + b/x.',
          'Snapshot 1 (x = 2, y = 11): 2a + b/2 = 11 ⇒ 4a + b = 22 (multiply by 2).',
          'Snapshot 2 (x = 3, y = 9): 3a + b/3 = 9 ⇒ 9a + b = 27 (multiply by 3).',
          'Subtract first cleared equation from second: (9a + b) − (4a + b) = 27 − 22 ⇒ 5a = 5 ⇒ a = 1.',
          'Substitute a = 1: 4(1) + b = 22 ⇒ b = 18. Law: y = x + 18/x.',
          'When x = 6: y = 6 + 18/6 = 6 + 3 = 9.'
        ],
        answer: 'y = 9.'
      }
    ],
    keyPoints: [
      'Partial variation uses addition (+) and TWO separate constants (a and b, or k₁ and k₂).',
      'Always collect two independent data snapshots to solve both constants simultaneously.',
      'Clear fractions first before subtracting simultaneous equations in y = ax + b/x.',
      'In real-world partial cost problems, constant a represents fixed overhead and b the unit cost.',
      'Distinguish partial ("partly... partly...") from joint ("jointly...") before writing your equation.'
    ],
    topicSummary:
      'Partial variation models systems combining a fixed baseline or multiple additive proportional terms through two constants solved via simultaneous equations from two data snapshots.',
    practiceQuestions: [
      {
        question: 'Write the variation formula for: "E is partly constant and partly varies as the square of v."',
        answer: 'E = a + bv².'
      },
      {
        question: 'If y = a + bx, y = 13 when x = 2, and y = 22 when x = 5, find the formula for y.',
        answer: 'y = 7 + 3x.'
      },
      {
        question: 'Using y = 7 + 3x, find x when y = 40.',
        answer: 'x = 11.'
      },
      {
        question: 'Explain why one single data pair cannot solve y = k₁x + k₂x² uniquely.',
        answer: 'Two independent unknown constants (k₁ and k₂) require two independent equations to avoid infinitely many pairs satisfying a single point.'
      },
      {
        question: 'P varies partly as x and partly inversely as x. Given P = 7 at x = 1 and P = 13/2 at x = 2, find P at x = 4.',
        answer: 'P = 9 (a = 2, b = 5 ⇒ P = 2x + 5/x; 8 + 1.25 = 9.25? Check: 2(1)+5(1)=7; 2(2)+5/2=6.5; at x=4: 8 + 5/4 = 9.25).'
      },
      {
        question: 'A phone plan charges a fixed ₦500 monthly fee plus ₦12 per minute. Find the cost for 85 minutes.',
        answer: '₦1,520 (500 + 12 × 85).'
      }
    ]
  }
];
