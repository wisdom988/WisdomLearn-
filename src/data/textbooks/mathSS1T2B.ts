import type { LessonTopic } from '../../types';

export const MATH_SS1_T2B_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-mathematics-t2-s1',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 12,
    title: 'Change of Subject of Formula',
    summary:
      'Isolating target variables algebraically across fractions, powers, square roots, and repeated appearances using inverse operations and factoring.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Science and finance formulas typically express one convenient output variable on the left—such as A = P(1 + R/100)ⁿ or the pendulum period T = 2π√(L/g). However, laboratory scientists frequently measure T and need to calculate g, or measure curved cone area and need to isolate slant height or radius. Changing the subject of a formula reverses operations systematically from outermost to innermost, factoring whenever the target letter appears in multiple terms.',
    definitions: [
      {
        term: 'Subject of a Formula',
        meaning:
          'The single variable standing completely alone on one side of the equation with coefficient +1, appearing NOWHERE on the opposite side.'
      },
      {
        term: 'Inverse Operation',
        meaning:
          'An algebraic step that undoes another: subtraction undoes addition, division undoes multiplication, squaring undoes square roots, and taking roots undoes powers.'
      },
      {
        term: 'Clearing Denominators',
        meaning:
          'Multiplying every term on both sides by the Least Common Multiple (LCM) of all denominators to turn fractional equations into flat polynomial lines.'
      },
      {
        term: 'Factoring Out the Target',
        meaning:
          'Collecting all terms containing the desired subject onto one side and pulling it outside a single bracket, e.g., tx − px = k ⇒ x(t − p) = k.'
      },
      {
        term: 'Constraint Check',
        meaning:
          'Ensuring any denominator formed during division cannot vanish (≠ 0) and recording ± when taking even roots unless physical quantities are strictly positive.'
      }
    ],
    formulas: [
      {
        label: 'Golden Subject Rules',
        expression: 'Target Letter ALONE on Left | Positive Coefficient 1 | Zero Copies on Right',
        notes: 'Leaving x = (2y + x)/3 is NOT a completed subject change!'
      },
      {
        label: 'Five-Step Isolation Ladder',
        expression: 'Clear Roots → Clear Fractions → Expand Brackets → Collect Target Terms → Factor & Divide',
        notes: 'Follow in strict order when target appears inside fractions or radicals.'
      }
    ],
    sections: [
      {
        heading: 'Handling Roots, Fractions, and Repeated Occurrences',
        paragraphs: [
          'Two golden errors ruin formula rearrangements: (1) trying to strip something trapped under a square root without squaring the ENTIRE opposite side first, and (2) forgetting to factor when the target appears twice. For example, to make L the subject of T = 2π√(L/g), divide by 2π FIRST to isolate the radical: T/(2π) = √(L/g), square both sides cleanly: T²/(4π²) = L/g, and multiply by g: L = (gT²)/(4π²).',
          'When the target letter x sits both inside a numerator and a denominator—such as y = (ax + b)/(cx − d)—cross-multiply immediately: y(cx − d) = ax + b, expand: cxy − dy = ax + b, collect all x-terms left and non-x-terms right: cxy − ax = b + dy, factor x out: x(cy − a) = b + dy, and divide: x = (b + dy)/(cy − a).'
        ]
      },
      {
        heading: 'Reciprocal Formulas and Numeric Substitution',
        paragraphs: [
          'Optics and parallel-circuit formulas frequently appear as reciprocals: 1/f = 1/u + 1/v. To make f the subject, combine the right side over a common denominator FIRST: 1/f = (v + u)/(uv), then invert both sides cleanly: f = uv / (u + v). Warning: inverting term-by-term to write f = u + v is completely false!',
          'Similarly, to isolate u from 1/f = 1/u + 1/v, move 1/v first: 1/u = 1/f − 1/v = (v − f)/(fv), then invert: u = fv / (v − f).'
        ]
      }
    ],
    typesList: [
      {
        name: 'Linear Isolation',
        description: 'Move additive terms, then divide by multiplier.',
        example: 'v = u + at ⇒ a = (v − u)/t.'
      },
      {
        name: 'Radical / Power Isolation',
        description: 'Isolate root/power first, then square or take nth root of whole side.',
        example: 'V = (1/3)πr²h ⇒ r = √[3V / (πh)] (r > 0).'
      },
      {
        name: 'Multi-Occurrence Factoring',
        description: 'Cross-multiply, expand, gather target left, factor once, divide.',
        example: 'p = (x + 2)/(x − 1) ⇒ x = (p + 2)/(p − 1).'
      }
    ],
    characteristics: [
      'A valid subject never reappears inside its own formula expression',
      'Squaring or taking a root applies to the ENTIRE side—never term by term',
      'Sum of reciprocals 1/a + 1/b cannot invert individually without combining first',
      'Every step preserves equality by operating symmetrically on both sides'
    ],
    advantages: [
      'Eliminates needing to memorise separate rearranged versions of physics and geometry laws',
      'Factoring collapses duplicated target variables cleanly into one ratio',
      'Immediate substitution after rearranging gives cleaner accuracy in WAEC calculations'
    ],
    disadvantages: [
      'Writing √(a + b) = √a + √b destroys radical isolation',
      'Forgetting parentheses around denominator binomials causes incomplete cancellation',
      'Inverting 1/f = 1/u + 1/v as f = u + v is a very common conceptual blunder'
    ],
    table: {
      title: 'Classic Physics & Geometry Rearrangements',
      headers: ['Original Formula', 'Target Variable', 'Key First Step', 'Final Rearranged Formula'],
      rows: [
        ['A = ½(a + b)h', 'b', 'Multiply both sides by 2, divide by h', 'b = (2A/h) − a = (2A − ah)/h'],
        ['E = ½mv²', 'v (v > 0)', 'Multiply by 2, divide by m, take √', 'v = √(2E / m)'],
        ['1/R = 1/R₁ + 1/R₂', 'R', 'Combine right side over R₁R₂, invert', 'R = (R₁R₂)/(R₁ + R₂)'],
        ['S = n/2 [2a + (n−1)d]', 'd', 'Multiply by 2/n, subtract 2a', 'd = (2S/n − 2a)/(n − 1) = (2S − 2an)/(n(n−1))']
      ]
    },
    diagram: {
      title: 'Solving Repeated Target Inside a Fraction',
      ascii: `  Target: Make x subject of   y = (3x - 1) / (x + 4)
         |
         v  1. Cross-multiply:     y(x + 4) = 3x - 1
         |
         v  2. Expand brackets:    xy + 4y  = 3x - 1
         |
         v  3. Collect x left:     xy - 3x  = -1 - 4y   (or 4y + 1 = 3x - xy)
         |
         v  4. Factor x:           x(3 - y) = 4y + 1
         |
         v  5. Divide:             x = (4y + 1) / (3 - y)`,
      description:
        'Five-step factoring sequence handling a variable that appears in both numerator and denominator.'
    },
    workedExamples: [
      {
        problem: 'Make r the subject of the sphere/cone energy formula: K = 4π²r² / (T² − r²), assuming r > 0.',
        steps: [
          'Cross-multiply to clear the denominator: K(T² − r²) = 4π²r².',
          'Expand: KT² − Kr² = 4π²r².',
          'Move Kr² right so all r² terms sit together with positive signs: KT² = 4π²r² + Kr².',
          'Factor r² out: KT² = r²(4π² + K).',
          'Divide and take positive square root: r = √[ KT² / (4π² + K) ] = T√[ K / (4π² + K) ].'
        ],
        answer: 'r = T√[K / (4π² + K)].'
      },
      {
        problem: 'Make u the subject of 1/f = 1/u + 1/v, then find u when f = 12 and v = 30.',
        steps: [
          'Isolate 1/u: 1/u = 1/f − 1/v.',
          'Combine over common denominator fv: 1/u = (v − f)/(fv).',
          'Invert both sides: u = fv / (v − f).',
          'Substitute f = 12, v = 30: u = (12 × 30) / (30 − 12) = 360 / 18 = 20.'
        ],
        answer: 'u = fv / (v − f); when f = 12, v = 30, u = 20.'
      }
    ],
    keyPoints: [
      'A completed subject stands alone on one side with coefficient +1 and zero occurrences on the other.',
      'Isolate radicals before squaring the ENTIRE opposite side.',
      'Always combine fractions over a single common denominator before inverting reciprocals.',
      'When the target appears in multiple terms, expand, group all target terms together, factor once, and divide.',
      'Check physical sign assumptions when taking even roots (± vs positive root).'
    ],
    topicSummary:
      'Changing the subject of a formula reverses arithmetic operations cleanly—clearing radicals and denominators, collecting repeated occurrences, factoring once, and dividing symmetrically.',
    practiceQuestions: [
      {
        question: 'Make u the subject of v² = u² + 2as.',
        answer: 'u = ±√(v² − 2as).'
      },
      {
        question: 'Make x the subject of y = (2x + 5) / (x − 3).',
        answer: 'x = (3y + 5) / (y − 2).'
      },
      {
        question: 'Make g the subject of T = 2π√(L/g).',
        answer: 'g = 4π²L / T².'
      },
      {
        question: 'Given A = P(1 + r/100)², make r the subject (P, r > 0).',
        answer: 'r = 100[√(A/P) − 1].'
      },
      {
        question: 'Make R₂ the subject of 1/R = 1/R₁ + 1/R₂.',
        answer: 'R₂ = (R·R₁) / (R₁ − R).'
      },
      {
        question: 'If s = ½(u + v)t, make v the subject and find v when s = 90, u = 8, t = 6.',
        answer: 'v = (2s/t) − u; v = (180/6) − 8 = 22.'
      }
    ]
  },
  {
    id: 'ss1-mathematics-t2-s2',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 13,
    title: 'Simultaneous Linear & Quadratic',
    summary:
      'Solving paired linear equations (elimination/substitution) and mixed linear–quadratic systems algebraically to find intersecting lines, curves, and matched coordinate pairs.',
    readMinutes: 15,
    notes: [],
    introduction:
      'A single equation in two unknowns—like x + y = 7—has infinitely many solutions along a straight line. Adding a second independent condition, whether another straight line or a curved circle/parabola, pins down exact intersection coordinates! While two straight lines usually intersect at one unique point (x, y), a straight line slicing across a parabola or circle can intersect at two distinct points, graze at one tangent point, or miss completely.',
    definitions: [
      {
        term: 'Simultaneous Linear System',
        meaning:
          'Two first-degree equations in two unknowns whose single common solution (x, y) represents the intersection point of two lines.'
      },
      {
        term: 'Elimination Method',
        meaning:
          'Scaling one or both linear equations so a variable shares equal magnitude coefficients, then adding or subtracting to cancel that variable.'
      },
      {
        term: 'Substitution Method',
        meaning:
          'Isolating one variable explicitly from the simpler (linear) equation and substituting it into the second (linear or quadratic) equation.'
      },
      {
        term: 'Linear–Quadratic System',
        meaning:
          'A coupled pair combining one degree-1 linear equation and one degree-2 quadratic equation, solved strictly by substitution.'
      },
      {
        term: 'Ordered Pair Pairing',
        meaning:
          'Matching each solved xᵢ strictly with its corresponding yᵢ from the linear equation—never cross-mixing x₁ with y₂!'
      }
    ],
    formulas: [
      {
        label: 'SSS Elimination Sign Guide',
        expression: 'Same Signs on matched variable → SUBTRACT equations  |  Different Signs → ADD equations',
        notes: 'Apply sign change to EVERY term on the subtracted row!'
      },
      {
        label: 'Mixed System Engine',
        expression: 'Linear Eq (isolate y or x) → Substitute into Quadratic Eq → Solve 1-Var Quadratic → Back-substitute into Linear Eq',
        notes: 'Always back-substitute into the LINEAR equation to avoid extraneous quadratic signs.'
      }
    ],
    sections: [
      {
        heading: 'Linear Elimination vs Substitution Precision',
        paragraphs: [
          'For two linear equations like 3x + 2y = 16 and 2x − 5y = −2, elimination shines whenever no coefficient equals ±1: multiply the first by 5 and second by 2 to match y-coefficients (+10y and −10y). Since signs differ, ADD the scaled rows cleanly: (15x + 10y) + (4x − 10y) = 80 + (−4) ⇒ 19x = 76 ⇒ x = 4, then 3(4) + 2y = 16 ⇒ y = 2.',
          'Special linear cases can occur: if both variables cancel leaving 0 = 5 (false), the lines are parallel with NO solution; if they leave 0 = 0 (identity), both equations represent the same line with infinitely many solutions.'
        ]
      },
      {
        heading: 'Solving Linear–Quadratic Intersections Properly',
        paragraphs: [
          'Elimination CANNOT cleanly clear a linear equation against x² + y² = 25—ALWAYS use substitution from the linear equation! Pick whichever variable in the linear equation has coefficient ±1 (so you avoid fractions). For example, given x − y = 1 and x² + y² = 25, isolate x = y + 1 (or y = x − 1), substitute into the circle equation: (y + 1)² + y² = 25 ⇒ 2y² + 2y + 1 = 25 ⇒ 2y² + 2y − 24 = 0 ⇒ y² + y − 12 = 0.',
          'Solving gives y = 3 or y = −4. Plug EACH into x = y + 1 separately: when y = 3, x = 4 ⇒ (4, 3); when y = −4, x = −3 ⇒ (−3, −4). Always write solutions as clearly paired coordinates—never scramble them.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Linear–Linear Unique Intersection',
        description: 'Two non-parallel lines meeting at exactly one point (x, y).',
        example: 'x + y = 10, x − y = 4 ⇒ (7, 3).'
      },
      {
        name: 'Line Intersecting Circle / Curve',
        description: 'Yields 0, 1 (tangent), or 2 real intersection pairs.',
        example: 'y = x − 1 and x² + y² = 25 ⇒ (4, 3) and (−3, −4).'
      },
      {
        name: 'Product–Sum Symmetry Systems',
        description: 'Given x + y = S and xy = P, substitute y = S − x into xy = P.',
        example: 'x + y = 9, xy = 20 ⇒ (4, 5) and (5, 4).'
      }
    ],
    characteristics: [
      'Mixed linear–quadratic systems MUST be solved by substitution from the linear equation',
      'Always expand substituted binomials completely using (a ± b)² = a² ± 2ab + b²',
      'Back-substitute into the LINEAR equation to match each root to one unique partner',
      'State solutions as matched coordinate pairs (x₁, y₁) and (x₂, y₂)'
    ],
    advantages: [
      'Solves real geometry intersections (perimeter + diagonal/area constraints) effortlessly',
      'Elimination avoids messy fractions on arbitrary linear coefficients',
      'Checking both final pairs in the quadratic verifies 100% arithmetic accuracy'
    ],
    disadvantages: [
      'Forgetting to multiply the right-hand constant when scaling an equation breaks elimination',
      'Back-substituting into the quadratic (e.g., x² = 16 ⇒ ±4) creates fake extra pairs',
      'Squaring x − y = 1 termwise as x² − y² = 1 ruins linear–quadratic substitution'
    ],
    table: {
      title: 'Choosing Between Elimination & Substitution',
      headers: ['System Type', 'Best Method', 'Key Reason'],
      rows: [
        ['3x + 4y = 18, 5x − 2y = 4', 'Elimination', 'No variable has coefficient ±1; avoids fractions'],
        ['y = 2x − 3, 4x + 3y = 11', 'Substitution', 'y is already isolated explicitly'],
        ['x + 2y = 7, x² + xy = 12', 'Substitution (from linear)', 'Only method bridging degree-1 and degree-2 terms'],
        ['2/x + 3/y = 11, 5/x − 2/y = −1', 'Let u = 1/x, v = 1/y', 'Turns reciprocal system into simple linear elimination']
      ]
    },
    diagram: {
      title: 'Three Geometric Outcomes of a Line & Curve System',
      ascii: `   [Δ > 0: Secant]       [Δ = 0: Tangent]      [Δ < 0: Miss]
        *  /                    *                  /
      / * /                   *   *               /   * *
     * / *                   *     *             /   *   *
      * *                      * * *                /  * *
   (2 Paired Points)       (1 Repeated Pt)     (No Real Solutions)`,
      description:
        'Connects the discriminant of the substituted quadratic directly to whether the line cuts twice, touches once, or misses the curve.'
    },
    workedExamples: [
      {
        problem: 'Solve the linear–quadratic system: 2x − y = 3 and x² − xy + 2y = 4.',
        steps: [
          'Isolate y cleanly from the linear equation: y = 2x − 3.',
          'Substitute into the quadratic: x² − x(2x − 3) + 2(2x − 3) = 4.',
          'Expand carefully: x² − 2x² + 3x + 4x − 6 = 4.',
          'Combine like terms: −x² + 7x − 10 = 0 ⇒ multiply by −1: x² − 7x + 10 = 0.',
          'Factorise: (x − 2)(x − 5) = 0 ⇒ x = 2 or x = 5.',
          'Back-substitute into y = 2x − 3: when x = 2, y = 1; when x = 5, y = 7.'
        ],
        answer: '(2, 1) and (5, 7).'
      },
      {
        problem: 'Solve simultaneously: 3x + 4y = 18 and 5x − 2y = 4.',
        steps: [
          'Multiply the second equation by 2 so y-coefficients become +4y and −4y: 10x − 4y = 8.',
          'Add to the first equation: (3x + 4y) + (10x − 4y) = 18 + 8 ⇒ 13x = 26 ⇒ x = 2.',
          'Substitute x = 2 into 3x + 4y = 18: 6 + 4y = 18 ⇒ 4y = 12 ⇒ y = 3.'
        ],
        answer: 'x = 2, y = 3.'
      }
    ],
    keyPoints: [
      'Use substitution from the linear equation in every linear–quadratic system.',
      'Avoid dividing to isolate a variable with coefficient ≠ ±1 if the other variable is clean.',
      'Back-substitute into the LINEAR equation so every root gets its single exact partner.',
      'Express solutions cleanly as ordered pairs (x₁, y₁) and (x₂, y₂).',
      'Always verify both pairs in the original quadratic equation.'
    ],
    topicSummary:
      'Simultaneous systems find exact shared coordinates between equations using linear elimination or substitution, with mixed linear–quadratic pairs handled cleanly via linear substitution and ordered back-pairing.',
    practiceQuestions: [
      {
        question: 'Solve 3x + 2y = 19 and 5x − 2y = 5.',
        answer: 'x = 3, y = 5.'
      },
      {
        question: 'Solve y = x + 1 and y = x² − 2x − 3.',
        answer: '(−1, 0) and (4, 5).'
      },
      {
        question: 'The perimeter of a rectangle is 22 cm and its area is 24 cm². Find its dimensions.',
        answer: '8 cm by 3 cm (x + y = 11, xy = 24).'
      },
      {
        question: 'Solve x − 2y = 1 and x² + y² = 10.',
        answer: '(3, 1) and (−13/5, −9/5).'
      },
      {
        question: 'Using u = 1/x and v = 1/y, solve 2/x + 1/y = 7 and 3/x − 2/y = 0.',
        answer: 'x = 1/2, y = 1/3 (u = 2, v = 3).'
      },
      {
        question: 'Why must you back-substitute into the linear equation rather than x² + y² = 25?',
        answer: 'Substituting into x² + y² = 25 introduces spurious ± values that fail to satisfy the linear constraint.'
      }
    ]
  },
  {
    id: 'ss1-mathematics-t2-s3',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 14,
    title: 'Linear Inequalities & Regions',
    summary:
      'Solving single and compound linear inequalities on number lines, inequality sign-reversal rules, and shading feasible solution regions in the Cartesian plane.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Real-world decisions rarely insist on exact equality: a lift carries AT MOST 600 kg (w ≤ 600), a university cut-off admits scores ABOVE 200 (s ≥ 200), and a factory schedules quantities within warehouse and budget limits simultaneously. Inequalities express ranges of valid values on a number line or feasible polygonal regions in two dimensions. Remembering one crucial sign flip—multiplying or dividing by a negative number reverses the inequality—protects every single inequality solution.',
    definitions: [
      {
        term: 'Linear Inequality',
        meaning:
          'A first-degree comparison using <, >, ≤, or ≥ instead of =, typically satisfied by an infinite interval of numbers rather than a single value.'
      },
      {
        term: 'Strict vs Inclusive Boundary',
        meaning:
          'Strict inequalities (<, >) exclude boundary values (open circle ○ on a number line; dashed line - - - on a graph), whereas inclusive ones (≤, ≥) include them (solid dot ●; solid line —).'
      },
      {
        term: 'Sign-Reversal Law',
        meaning:
          'Multiplying or dividing both sides of an inequality by ANY negative number reverses its direction (< flips to >, ≤ flips to ≥).'
      },
      {
        term: 'Compound Inequality',
        meaning:
          'Two inequalities combined simultaneously (e.g., −3 < 2x + 1 ≤ 9) satisfied by all x meeting BOTH bounds at once.'
      },
      {
        term: 'Feasible (Solution) Region',
        meaning:
          'The unshaded or highlighted overlap in the Cartesian plane satisfying all simultaneous linear inequalities simultaneously.'
      }
    ],
    formulas: [
      {
        label: 'Sign Flip Trigger',
        expression: 'If a < b and c < 0  ⇒  a·c > b·c  and  a/c > b/c',
        notes: 'Adding or subtracting negative numbers does NOT flip the sign—only × or ÷ by negative!'
      },
      {
        label: 'Compound Splitter',
        expression: 'L < M ≤ R  ⟺  (L < M)  AND  (M ≤ R)',
        notes: 'Split into two separate inequalities whenever x appears in outer terms too!'
      },
      {
        label: 'Origin Half-Plane Test',
        expression: 'Plug (0, 0) into ax + by ≤ c (provided line misses (0, 0))',
        notes: 'If true, (0, 0) lies INSIDE the wanted region; if false, the wanted region lies on the opposite side.'
      }
    ],
    sections: [
      {
        heading: 'One-Variable & Compound Inequalities Without Sign Errors',
        paragraphs: [
          'Two safe techniques eliminate negative-coefficient blunders: either remember to flip < ↔ > whenever dividing by −k, OR always move the x-terms toward whichever side makes the coefficient positive! For 5 − 3x ≥ 17, subtracting 5 gives −3x ≥ 12; dividing by −3 reverses the sign to give x ≤ −4. Alternatively, moving −3x right yields 5 − 17 ≥ 3x ⇒ −12 ≥ 3x ⇒ −4 ≥ x (same result: x ≤ −4!).',
          'When solving compound inequalities containing x solely in the middle (like −4 ≤ 2x + 2 < 10), operate symmetrically across all three sections: subtract 2 everywhere (−6 ≤ 2x < 8), then divide by +2 (−3 ≤ x < 4). However, if x appears in the outer ends too (e.g., x − 1 < 2x + 3 ≤ 3x + 5), ALWAYS split into two separate inequalities and take the overlap (intersection) of their ranges.'
        ]
      },
      {
        heading: 'Graphing 2D Linear Inequalities and Feasible Regions',
        paragraphs: [
          'To graph ax + by ≤ c in the x–y plane: (1) draw the boundary line ax + by = c using two easy intercepts (x = 0 and y = 0)—make it SOLID for ≤/≥ and DASHED for </>; (2) test a clear off-line point such as (0, 0) inside the original inequality; and (3) shade consistently according to your diagram’s key.',
          'WAEC examinations most often ask you to shade the UNWANTED side so that the final valid feasible region stands out clean and unshaded in the middle (labelled R). Always read the vertical/horizontal prompt instruction carefully so you know whether the shaded or unshaded region is required, and check corner integer coordinates strictly inside solid vs dashed walls.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Single-Variable Interval',
        description: 'Ray or closed/open segment plotted on a 1D number line.',
        example: 'x ≥ −2 uses solid dot at −2 arrowing right.'
      },
      {
        name: 'Compound Bound',
        description: 'Double-bounded interval written a < x ≤ b.',
        example: 'Integers in −2 < x ≤ 2 are {−1, 0, 1, 2}.'
      },
      {
        name: '2D Half-Plane & Feasible Polygon',
        description: 'Simultaneous inequalities bounding an optimal region R.',
        example: 'x ≥ 0, y ≥ 0, x + y ≤ 6 bounds a right triangle.'
      }
    ],
    characteristics: [
      'Solid boundaries (● / —) belong to the solution set; open/dashed boundaries (○ / - - -) do not',
      'Multiplying or dividing by negative numbers flips inequality orientation immediately',
      'Always test a single point like (0, 0) rather than assuming "< means shade below" (false when y has a negative coefficient!)',
      'Compound bounds with variable endpoints must be split into two AND conditions'
    ],
    advantages: [
      'Number lines make counting valid integer solutions immediate and error-free',
      'Test-point method handles negative y coefficients like 2x − 3y > 6 reliably',
      'Feasible regions directly launch SS2/SS3 linear programming optimisation'
    ],
    disadvantages: [
      'Forgetting to flip ≥ to ≤ when dividing by −2 gives the exact wrong half of the number line',
      'Guessing "above = greater than" fails whenever y’s coefficient is negative',
      'Including an open endpoint on < or > alters integer solution counts by 1'
    ],
    table: {
      title: 'Inequality Notation, Boundaries & Integer Checks',
      headers: ['Symbol', 'Verbal Equivalent', '1D Number Line Marker', '2D Graph Line', 'Includes Boundary?'],
      rows: [
        ['<', 'strictly less than / fewer than', 'Open circle ○', 'Dashed line (- - -)', 'No'],
        ['>', 'strictly greater than / more than', 'Open circle ○', 'Dashed line (- - -)', 'No'],
        ['≤', 'at most / not more than / maximum', 'Solid dot ●', 'Solid line (———)', 'Yes'],
        ['≥', 'at least / not less than / minimum', 'Solid dot ●', 'Solid line (———)', 'Yes']
      ]
    },
    diagram: {
      title: 'Number Line Conventions & Boundary Logic',
      ascii: `  Solve -2 <= x < 3:
     <----o===========*-----------o-------->
         -3  -2      -1   0   1   2   3   4
          [Solid at -2]         [Open at 3]
   Valid integers in interval: { -2, -1, 0, 1, 2 }  (3 is EXCLUDED!)`,
      description:
        'Shows how solid ● vs open ○ markers precisely bound inclusive and strict endpoints on a number line.'
    },
    workedExamples: [
      {
        problem: 'Solve the inequality (2x − 1)/3 − (x + 4)/2 ≤ 1 and state the greatest integer satisfying it.',
        steps: [
          'Multiply every term by +6 (LCM of 3 and 2; positive so sign stays):',
          '2(2x − 1) − 3(x + 4) ≤ 6.',
          'Expand carefully watching the −3 sign: 4x − 2 − 3x − 12 ≤ 6.',
          'Combine like terms: x − 14 ≤ 6.',
          'Add 14 to both sides: x ≤ 20. Wait—that is super clean! Greatest integer ≤ 20 is 20.'
        ],
        answer: 'x ≤ 20 (greatest integer is 20).'
      },
      {
        problem: 'Find the range of integers satisfying 3x − 2 ≤ 2x + 5 < 4x + 1.',
        steps: [
          'Split because x appears on all three sides:',
          'Left pair: 3x − 2 ≤ 2x + 5 ⇒ x ≤ 7.',
          'Right pair: 2x + 5 < 4x + 1 ⇒ 4 < 2x ⇒ x > 2.',
          'Combine BOTH conditions: 2 < x ≤ 7.',
          'List integers strictly greater than 2 up to 7.'
        ],
        answer: '2 < x ≤ 7; integers are {3, 4, 5, 6, 7}.'
      }
    ],
    keyPoints: [
      'Reverse the inequality symbol ONLY when multiplying or dividing by a negative number.',
      'Use dashed lines for < / > and solid lines for ≤ / ≥.',
      'Test (0, 0) (if not on the line) inside the original inequality instead of guessing "above/below".',
      'Always split compound inequalities when variables appear outside the middle term.',
      'Double-check whether strict endpoints (< or >) are excluded when listing integers.'
    ],
    topicSummary:
      'Linear inequalities describe ordered number-line intervals and 2D half-planes governed by sign-reversal rules under negative scaling, strict vs inclusive boundaries, and test-point shading.',
    practiceQuestions: [
      {
        question: 'Solve 7 − 4x < 23.',
        answer: 'x > −4 (−4x < 16 reverses upon ÷ −4).'
      },
      {
        question: 'Find all integer values of x satisfying −5 < 2x − 1 ≤ 5.',
        answer: '{−1, 0, 1, 2, 3} (from −2 < x ≤ 3).'
      },
      {
        question: 'Does the point (2, 1) satisfy 3x − 4y > 5?',
        answer: 'No (3(2) − 4(1) = 2, which is not > 5).'
      },
      {
        question: 'Describe the boundary line and valid side of x + 2y ≤ 6.',
        answer: 'Solid line through (6, 0) and (0, 3); valid region is the half-plane containing (0, 0).'
      },
      {
        question: 'Solve (3 − 2x)/5 ≥ −1.',
        answer: 'x ≤ 4 (3 − 2x ≥ −5 ⇒ −2x ≥ −8).'
      },
      {
        question: 'Write a single inequality representing "at least 18 years old and strictly under 35 years".',
        answer: '18 ≤ a < 35.'
      }
    ]
  },
  {
    id: 'ss1-mathematics-t2-s4',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 15,
    title: 'Chord & Arc Properties of Circles',
    summary:
      'Calculating chord lengths, perpendicular bisectors from the centre, arc lengths, sector areas, and segment areas using exact degree ratios and Pythagoras’ theorem.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Circles possess perfect rotational symmetry: draw any straight line segment connecting two points on a circle—a chord—and dropping a perpendicular from the centre splits that chord cleanly into two equal halves, forming twin right-angled triangles with the radius as hypotenuse! Meanwhile, cutting a slice between two radii creates a sector whose arc length and area match the fraction θ/360° of the entire circle. These core chord and arc mechanics underpin civil engineering arches, gear wheels, and SS2 Circle Theorems.',
    definitions: [
      {
        term: 'Chord and Diameter',
        meaning:
          'A chord is a line segment joining two points on a circle’s circumference; a diameter is the longest possible chord, passing directly through the centre (d = 2r).'
      },
      {
        term: 'Perpendicular Bisector Property',
        meaning:
          'A straight line drawn from the centre of a circle perpendicular to a chord always bisects that chord (cuts it into two equal halves).'
      },
      {
        term: 'Arc (Minor & Major)',
        meaning:
          'A curved piece of the circumference bounded by two points; minor arc subtends angle θ < 180°, while major arc subtends 360° − θ.'
      },
      {
        term: 'Sector of a Circle',
        meaning:
          'A wedge-shaped region enclosed by two radii and an arc, whose area is (θ/360°) × πr².'
      },
      {
        term: 'Segment of a Circle',
        meaning:
          'The region sliced off between a chord and its subtended arc, whose minor area equals Area(Sector) − Area(Triangle).'
      }
    ],
    formulas: [
      {
        label: 'Chord Length ↔ Centre Distance',
        expression: 'r² = d² + (c / 2)²   ⇒   c = 2√(r² − d²)',
        notes: 'r = radius, d = perpendicular distance from centre to chord, c = full chord length.'
      },
      {
        label: 'Arc Length & Perimeter of Sector',
        expression: 'Arc L = (θ / 360°) × 2πr   |   Sector Perimeter = L + 2r',
        notes: 'Never forget the two straight radii (+ 2r) in sector perimeter!'
      },
      {
        label: 'Sector Area & Minor Segment Area',
        expression: 'Area(Sector) = (θ / 360°) × πr²   |   Area(Segment) = (θ/360°)πr² − ½r² sin θ',
        notes: 'For major segment, add triangle area to major sector (or subtract minor segment from πr²).'
      }
    ],
    sections: [
      {
        heading: 'Pythagoras in Chord–Centre Problems',
        paragraphs: [
          'Three linked theorems govern chords: (1) the perpendicular from the centre to a chord bisects the chord; (2) the line joining the centre to the midpoint of a chord is perpendicular to the chord; and (3) equal chords are equidistant from the centre (and the longer a chord, the closer it sits to the centre).',
          'To find the distance between two parallel chords of lengths 16 cm and 12 cm inside a circle of radius 10 cm, compute each chord’s distance from the centre via half-chords: d₁ = √(10² − 8²) = 6 cm, and d₂ = √(10² − 6²) = 8 cm. Notice there are TWO valid geometries: if the chords lie on the SAME side of the centre, distance apart = 8 − 6 = 2 cm; if on OPPOSITE sides, distance = 8 + 6 = 14 cm!'
        ]
      },
      {
        heading: 'Arcs, Sectors, and Segments Without Rounding Slips',
        paragraphs: [
          'Every arc or sector calculation simply multiplies the full circumference 2πr or full area πr² by the angle fraction θ/360°. Take special care when a problem asks for the PERIMETER of a sector or segment: a sector has two straight radii plus the curved arc (2r + L), whereas a segment’s perimeter equals the straight chord c plus the curved arc L.',
          'For minor segment area, subtract the isosceles triangle formed by the two radii and the chord: Area(ΔOAB) = ½r² sin θ. Thus for θ = 90° and r = 14 cm (using π = 22/7), Sector = (1/4)(22/7)(196) = 154 cm², Triangle = ½(196)(sin 90°) = 98 cm², leaving Minor Segment = 154 − 98 = 56 cm².'
        ]
      }
    ],
    typesList: [
      {
        name: 'Single-Chord Right Triangle',
        description: 'Links radius r, perpendicular distance d, and half-chord c/2 via Pythagoras.',
        example: 'r = 13, d = 5 ⇒ c/2 = 12 ⇒ chord = 24 cm.'
      },
      {
        name: 'Parallel Chords (Same / Opposite Sides)',
        description: 'Distances d₁ and d₂ either subtract (same side) or add (opposite sides).',
        example: 'd₁ = 6, d₂ = 8 ⇒ 2 cm or 14 cm apart.'
      },
      {
        name: 'Sector & Segment Regions',
        description: 'Fractional circle slice minus central triangle ½r² sin θ for segments.',
        example: 'Semi-circle is a sector with θ = 180°.'
      }
    ],
    characteristics: [
      'Radius always forms the hypotenuse when connecting centre to chord endpoint',
      'Half the chord (c/2)—NOT the full chord c—sits inside the right-angled triangle',
      'Two parallel chords have two possible separation distances unless side-of-centre is specified',
      'Equal chords subtend equal central angles and cut equal arcs'
    ],
    advantages: [
      'Reduces curved chord geometry immediately to simple Pythagorean triples (3-4-5, 5-12-13, 8-15-17)',
      'Fraction θ/360° handles arcs, sectors, and cone-net conversions cleanly',
      '½r² sin θ computes triangle area for any central angle θ even without drawing an altitude'
    ],
    disadvantages: [
      'Plugging full chord length c instead of c/2 into Pythagoras causes immediate failure',
      'Omitting the two straight radii (+ 2r) when finding sector perimeter',
      'Assuming parallel chords must lie on opposite sides when the question asks for "both cases"'
    ],
    table: {
      title: 'Sector vs Minor Segment Essential Distinctions',
      headers: ['Quantity', 'Sector Formula', 'Minor Segment Formula'],
      rows: [
        ['Boundary Shapes', '2 straight radii + 1 arc', '1 straight chord + 1 arc'],
        ['Perimeter', '2r + (θ/360°)×2πr', '2r sin(θ/2) + (θ/360°)×2πr'],
        ['Area', '(θ/360°)×πr²', '(θ/360°)×πr² − ½r² sin θ']
      ]
    },
    diagram: {
      title: 'Right-Triangle Symmetry of a Bisected Chord',
      ascii: `              O (Centre)
             /|\\
          r / |d\\ r
           /  |  \\
     A----*---+---*----B   (Chord AB of total length c)
         <c/2> <c/2>
       OM perpendicular to AB  ==>  AM = MB = c/2`,
      description:
        'Illustrates the perpendicular OM bisecting chord AB so radius r is the hypotenuse of right triangle OMA.'
    },
    workedExamples: [
      {
        problem: 'A chord of length 24 cm is drawn in a circle of radius 15 cm. Calculate its perpendicular distance from the centre, and find the length of a second chord that lies 12 cm from the centre.',
        steps: [
          'Half-chord of first chord = 24 / 2 = 12 cm.',
          'Use Pythagoras: d₁ = √(15² − 12²) = √(225 − 144) = √81 = 9 cm.',
          'For second chord at d₂ = 12 cm: half-chord = √(15² − 12²) = √81 = 9 cm.',
          'Double the half-chord: full length c₂ = 2 × 9 = 18 cm.'
        ],
        answer: 'Distance = 9 cm; second chord length = 18 cm.'
      },
      {
        problem: 'A chord subtends an angle of 120° at the centre of a circle of radius 21 cm. Taking π = 22/7 and √3 ≈ 1.732, find (a) minor arc length and (b) area of the minor segment.',
        steps: [
          'Arc length L = (120/360) × 2 × (22/7) × 21 = (1/3) × 132 = 44 cm.',
          'Sector area = (120/360) × (22/7) × 21 × 21 = (1/3) × 1386 = 462 cm².',
          'Triangle area = ½ × r² × sin 120° = ½ × 441 × (√3 / 2) ≈ 220.5 × 0.866 = 190.95 cm².',
          'Minor segment area = 462 − 190.95 = 271.05 cm².'
        ],
        answer: '(a) 44 cm; (b) 271.05 cm² (to 2 d.p.).'
      }
    ],
    keyPoints: [
      'Always halve the chord length (c/2) before applying Pythagoras with radius r as hypotenuse.',
      'Check whether two parallel chords lie on the same side (|d₂ − d₁|) or opposite sides (d₂ + d₁) of the centre.',
      'Sector Perimeter = Arc Length + 2r; never omit the 2r radii.',
      'Minor Segment Area = Sector Area − ½r² sin θ.',
      'Equal chords sit at equal perpendicular distances from the circle’s centre.'
    ],
    topicSummary:
      'Chord and arc properties unite Pythagorean symmetry of centre-bisected chords with θ/360° circle fractions for computing chord distances, parallel separations, arc lengths, sector perimeters, and segment areas.',
    practiceQuestions: [
      {
        question: 'A chord 16 cm long is 6 cm from the centre of a circle. Find the circle’s radius.',
        answer: '10 cm (√(8² + 6²)).'
      },
      {
        question: 'Calculate the length of an arc subtending 72° in a circle of radius 35 cm (π = 22/7).',
        answer: '44 cm ((72/360) × 2 × 22/7 × 35).'
      },
      {
        question: 'Find the perimeter of a 60° sector of radius 21 cm (π = 22/7).',
        answer: '64 cm (Arc = 22 cm, plus 2 × 21 = 42 cm).'
      },
      {
        question: 'Two parallel chords of lengths 10 cm and 24 cm sit on opposite sides of the centre of a circle of radius 13 cm. Find the distance between them.',
        answer: '17 cm (d₁ = 12, d₂ = 5; 12 + 5).'
      },
      {
        question: 'Find the area of a minor segment cut off by a chord subtending 90° in a circle of radius 7 cm (π = 22/7).',
        answer: '14 cm² (Sector = 38.5 cm², Triangle = 24.5 cm²).'
      },
      {
        question: 'What fraction of a circle’s area is a sector of central angle 135°?',
        answer: '3/8 (135/360).'
      }
    ]
  }
];
