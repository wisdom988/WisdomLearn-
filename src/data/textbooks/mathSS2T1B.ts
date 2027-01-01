import type { LessonTopic } from '../../types';

export const MATH_SS2_T1B_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-mathematics-t1-s2',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'mathematics',
    order: 5,
    title: 'Quadratic Graphs & Roots',
    summary:
      'Plotting parabolas y = ax² + bx + c accurately, reading axis of symmetry x = −b/(2a), maximum/minimum turning values, and solving modified quadratic equations graphically by intersecting y = mx + k.',
    readMinutes: 17,
    notes: [],
    introduction:
      'A quadratic equation looks purely algebraic until plotted on graph paper, where y = ax² + bx + c traces a smooth U-shaped or arch-shaped parabola mirroring water fountains and suspension bridge cables. WAEC Paper 2 awards heavy marks for reading vertex coordinates, intervals where y > 0 or y increases, and most importantly subtracting an original plotted curve from a new equation to draw the EXACT straight line whose crossing gives new roots.',
    definitions: [
      {
        term: 'Parabola',
        meaning:
          'The symmetric curved graph of y = ax² + bx + c (a ≠ 0), opening upward (cup, minimum) when a > 0 and downward (cap, maximum) when a < 0.'
      },
      {
        term: 'Axis of Symmetry',
        meaning:
          'The vertical mirror line x = −b / (2a) splitting the parabola into two identical halves.'
      },
      {
        term: 'Vertex (Turning Point)',
        meaning:
          'The lowest minimum point (when a > 0) or highest maximum point (when a < 0) sitting at x = −b/(2a).'
      },
      {
        term: 'Roots (Zeroes) of the Equation',
        meaning:
          'The x-coordinates where the curve crosses the x-axis (where y = 0), corresponding to real solutions of ax² + bx + c = 0.'
      },
      {
        term: 'Graphical Line-Subtraction Method',
        meaning:
          'Subtracting a target equation 0 = Ax² + Bx + C from the already-plotted y = ax² + bx + c (after matching x² coefficients) to discover the straight line y = mx + k to overlay on the same grid.'
      }
    ],
    formulas: [
      {
        label: 'Vertex & Symmetry Coordinates',
        expression: 'x_vertex = −b / (2a)   |   y_vertex = c − b² / (4a)',
        notes: 'Also matches completing the square: a(x − h)² + k has vertex (h, k).'
      },
      {
        label: 'Discriminant Root Count',
        expression: 'Δ = b² − 4ac :  > 0 (cuts x-axis twice),  = 0 (touches once),  < 0 (never touches x-axis)',
        notes: 'When a > 0 and Δ < 0, the entire parabola floats strictly above the x-axis (y > 0 always).'
      }
    ],
    sections: [
      {
        heading: 'Constructing Clean Tables, Choosing Scales, and Smooth Plotting',
        paragraphs: [
          'Always compute terms row by row inside your table of values (row for x, row for ax², row for bx, row for c, then sum vertically into y) so minus-sign blunders vanish—especially when squaring negative x, since (−3)² = +9, NEVER −9! Notice also that in y = ax² + bx + c, moving away from the vertex produces identical y values symmetrically on left and right.',
          'Never draw pointy zigzag corners with a ruler at the bottom or top of a parabola! Sketch a smooth rounded U-turn through the minimum or maximum point using one fluid pencil stroke.'
        ]
      },
      {
        heading: 'Solving a New Equation Using Your Existing Curve',
        paragraphs: [
          'This is WAEC’s #1 graph test: suppose you already plotted y = 2x² − 3x − 5 and the follow-up asks: "Use your graph to solve 2x² − 5x − 2 = 0." Do NOT draw a second parabola! Align the two expressions so x² matches, then subtract:',
          'From y = 2x² − 3x − 5 subtract 0 = 2x² − 5x − 2 to eliminate x² completely: y − 0 = (2x² − 2x²) + (−3x − (−5x)) + (−5 − (−2)) ⇒ y = 2x − 3! Simply plot two points of the straight line y = 2x − 3 on the SAME graph; the x-coordinates where the line meets your curve solve 2x² − 5x − 2 = 0!'
        ]
      }
    ],
    typesList: [
      {
        name: 'Cup Parabola (a > 0)',
        description: 'Opens upward with a global minimum at x = −b/(2a).',
        example: 'y = x² − 4x + 3 has minimum (2, −1).'
      },
      {
        name: 'Arch / Cap Parabola (a < 0)',
        description: 'Opens downward with a global maximum at x = −b/(2a).',
        example: 'y = 6 + x − x² peaks at x = 0.5, y = 6.25.'
      },
      {
        name: 'Line–Curve Intersection Solver',
        description: 'Overlays y = mx + k onto plotted curve y = ax² + bx + c.',
        example: 'Roots of ax² + bx + c = mx + k are x-values of intersection.'
      }
    ],
    characteristics: [
      'Sign of a fixes orientation (+ opens up ∪; − opens down ∩)',
      'y-intercept always sits cleanly at (0, c)',
      'Axis of symmetry x = −b/(2a) bisects any horizontal chord across the parabola',
      'Equal y-values sit at equal horizontal distances left and right of the vertex'
    ],
    advantages: [
      'Row-by-row calculation tables catch negative-squaring errors instantly',
      'Line subtraction reuses one plotted curve to solve multiple modified equations',
      'Symmetry x = (x₁ + x₂)/2 reads the turning point immediately from any pair of roots'
    ],
    disadvantages: [
      'Evaluating −x² when x = −3 as +9 instead of −(9) = −9!',
      'Using a ruler to connect parabolic points into jagged straight segments',
      'Adding instead of subtracting the new equation from plotted y = ax² + bx + c'
    ],
    table: {
      title: 'Interpreting Quadratic Graph Features for WAEC Questions',
      headers: ['Exam Question Prompt', 'Graph Action Required'],
      rows: [
        ['Solve ax² + bx + c = 0', 'Read x-intercepts where curve crosses y = 0'],
        ['Solve ax² + bx + c = k (constant)', 'Draw horizontal line y = k; read x at crossings'],
        ['Solve ax² + px + q = 0 from curve y', 'Subtract target from y to get line y = mx + d; read crossing x'],
        ['Range of x where y < 0 (or y ≥ k)', 'Read x-interval where curve dips below line y = 0 (or sits on/above y = k)'],
        ['Least / Greatest value of y', 'Read y-coordinate at the curve’s turning vertex']
      ]
    },
    diagram: {
      title: 'Key Landmarks of a Quadratic Graph y = x² − 2x − 3',
      ascii: `      y ^
    5   | *             *      Axis of symmetry: x = 1
        |  \\           /
        |---*---------*---- y = 0  => Roots: x = -1 and x = 3
   -3   |    \\   *   /  y-intercept (0, -3)
   -4   |     '--*--'   Minimum Vertex (1, -4)
        +----------------- x ->`,
      description: 'Roots (-1, 0) and (3, 0) average cleanly to symmetry line x = 1, dropping to minimum y = -4.'
    },
    workedExamples: [
      {
        problem: 'Find algebraically the axis of symmetry, turning point, and intercepts of y = 5 + 4x − x², and determine the straight line needed on the same graph to solve x² − 2x − 8 = 0.',
        steps: [
          'Reorder standard coefficients: y = −x² + 4x + 5, so a = −1, b = 4, c = 5 (arch opening DOWNWARD since a < 0).',
          'Axis of symmetry: x = −b / (2a) = −4 / (2 × −1) = +2.',
          'Maximum y at x = 2: y = 5 + 4(2) − 2² = 5 + 8 − 4 = 9 ⇒ Maximum vertex (2, 9).',
          'y-intercept: (0, 5). x-intercepts (y = 0): x² − 4x − 5 = 0 ⇒ (x − 5)(x + 1) = 0 ⇒ x = −1 and x = 5.',
          'To solve x² − 2x − 8 = 0, negate so x² matches −x² in y: 0 = −x² + 2x + 8.',
          'Subtract 0 = −x² + 2x + 8 from y = −x² + 4x + 5: y = (4x − 2x) + (5 − 8) = 2x − 3.'
        ],
        answer: 'Symmetry x = 2; max (2, 9); intercepts (0, 5), (−1, 0), (5, 0); intersecting line y = 2x − 3.'
      },
      {
        problem: 'A quadratic curve passes through (−2, 0), (4, 0), and (0, −8). Find its exact equation in the form y = ax² + bx + c and its minimum value.',
        steps: [
          'Use the two x-intercepts to write factored form: y = a(x + 2)(x − 4).',
          'Plug in (0, −8): −8 = a(2)(−4) = −8a ⇒ a = 1.',
          'Expand: y = (x + 2)(x − 4) = x² − 2x − 8.',
          'Midpoint of roots gives vertex x = (−2 + 4)/2 = 1; minimum y = 1² − 2(1) − 8 = −9.'
        ],
        answer: 'y = x² − 2x − 8; minimum value = −9.'
      }
    ],
    keyPoints: [
      'a > 0 gives a cup parabola (minimum); a < 0 gives a cap parabola (maximum).',
      'Axis of symmetry lies always at x = −b/(2a), exactly halfway between the two roots.',
      'Build tables row by row so negative-x substitutions like −(−3)² = −9 never lose sign.',
      'To reuse a curve for another quadratic equation, match x² terms and subtract to get linear y = mx + k.',
      'Inequality intervals like y < 0 read the span of x between the two crossing roots.'
    ],
    topicSummary:
      'Quadratic graphs map algebraic equations onto symmetric parabolas whose vertex, axis of symmetry, and straight-line intersections visually solve modified equations and quadratic inequalities.',
    practiceQuestions: [
      {
        question: 'State whether y = 7 − 3x − 2x² has a maximum or minimum point and find its x-coordinate.',
        answer: 'Maximum at x = −3/4 (−0.75)',
        explanation: 'a = −2 < 0 ⇒ maximum; x = −(−3)/(2×−2) = −3/4.'
      },
      {
        question: 'What straight line should be drawn on the graph of y = x² − 4x + 1 to solve x² − 6x + 5 = 0?',
        answer: 'y = 2x − 4',
        explanation: 'Subtract (0 = x² − 6x + 5) from (y = x² − 4x + 1) ⇒ y = 2x − 4.'
      },
      {
        question: 'A parabola cuts the x-axis at x = −3 and x = 7. What is the equation of its axis of symmetry?',
        answer: 'x = 2',
        explanation: 'Average of roots: (−3 + 7)/2 = 2.'
      },
      {
        question: 'Complete the value of y = −x² + 5x − 2 when x = −2.',
        answer: 'y = −16',
        explanation: '−(−2)² + 5(−2) − 2 = −4 − 10 − 2 = −16.'
      },
      {
        question: 'Find the minimum value of y = 2(x − 3)² + 5.',
        answer: '5 (occurring at x = 3)',
        explanation: 'Since (x − 3)² ≥ 0, minimum occurs when squared bracket is 0.'
      },
      {
        question: 'What geometric property tells you x² + 4x + 9 = 0 has NO real roots?',
        answer: 'Discriminant 16 − 36 = −20 < 0, so the upward parabola stays entirely above the x-axis.'
      }
    ]
  },
  {
    id: 'ss2-mathematics-t1-s3',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'mathematics',
    order: 6,
    title: 'Simultaneous Linear-Quadratic Systems',
    summary:
      'Advanced linear-quadratic and mixed two-variable systems including reciprocal substitution u = 1/x, geometric intersection of circles and lines, and multi-condition word models.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Beyond basic line-parabola pairs, SS2 examinations introduce hidden linear-quadratic systems: equations with variables in denominators (2/x + 3/y = 7), circles cut by chords, and digit/rate word problems where two speeds or investments interlock nonlinearly. Smart substitution choices—such as setting u = 1/x, v = 1/y or eliminating squared terms between two circles—reduce scary algebra into routine two-line systems.',
    definitions: [
      {
        term: 'Reciprocal Substitution',
        meaning:
          'Replacing 1/x by u and 1/y by v in fractional systems so equations become purely linear before inverting back x = 1/u, y = 1/v.'
      },
      {
        term: 'Chord Intersection of Line & Circle',
        meaning:
          'Solving a linear line ax + by = c simultaneously with a circle x² + y² = r² to compute the exact endpoint coordinates and chord length d = √[(x₂ − x₁)² + (y₂ − y₁)²].'
      },
      {
        term: 'Difference-of-Two-Squares System',
        meaning:
          'Systems pairing x² − y² = k with x ± y = m, simplified immediately via (x − y)(x + y) = k!'
      },
      {
        term: 'Extraneous Division Root',
        meaning:
          'A candidate value (like x = 0) that must be rejected when variables originally sit inside a denominator.'
      }
    ],
    formulas: [
      {
        label: 'Chord Length from Intersections',
        expression: 'Chord AB = √[(x₂ − x₁)² + (y₂ − y₁)²]   |   Midpoint M = ((x₁+x₂)/2, (y₁+y₂)/2)',
        notes: 'Pairs naturally with Vieta shortcuts without always computing radicals!'
      },
      {
        label: 'Sum-and-Difference Squared Identity',
        expression: 'x² − y² = (x − y)(x + y)   ⇒   if x + y = m, then x − y = (x² − y²) / m',
        notes: 'Turns nonlinear x² − y² = 21, x + y = 7 instantly into linear pair x + y = 7, x − y = 3!'
      }
    ],
    sections: [
      {
        heading: 'Fractional & Difference-of-Squares Shortcuts',
        paragraphs: [
          'Suppose a question gives 3/x − 2/y = 4 and 2/x + 5/y = 9. NEVER clear denominators by multiplying both sides by xy first unless needed—that introduces messy xy cross-terms! Simply let u = 1/x and v = 1/y, turning it into 3u − 2v = 4 and 2u + 5v = 9. Solving gives u = 2, v = 1, so x = 1/2 and y = 1.',
          'What if one equation is x² − y² = 45 and the other is x − y = 5? Factor immediately: (x − y)(x + y) = 45 ⇒ 5(x + y) = 45 ⇒ x + y = 9! Now pair x + y = 9 with x − y = 5: adding gives 2x = 14 ⇒ x = 7, y = 2!'
        ]
      },
      {
        heading: 'Solving Journey and Work-Rate Nonlinear Models',
        paragraphs: [
          'Word problems involving constant speed over fixed distance D produce reciprocal equations: Time = D / v. If travelling 120 km at speed v takes 1 hour less when speed increases by 10 km/h, write 120/v − 120/(v + 10) = 1. Clear fractions cleanly by multiplying by v(v + 10): 120(v + 10) − 120v = v² + 10v ⇒ v² + 10v − 1200 = 0 ⇒ (v + 40)(v − 30) = 0, giving physical speed v = 30 km/h.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Linear–Circle Chord System',
        description: 'Finds intersection points and midpoint/length of chord across x² + y² = r².',
        example: 'x + y = 7 and x² + y² = 25 ⇒ (3, 4) and (4, 3).'
      },
      {
        name: 'Reciprocal 1/x, 1/y System',
        description: 'Substitutes u = 1/x, v = 1/y to keep equations purely linear.',
        example: '1/x + 1/y = 5/6 and x + y = 5 ⇒ (2, 3) and (3, 2).'
      },
      {
        name: 'Factorable Quadratic System',
        description: 'Factors x² − y² or homogenised quadratics first.',
        example: 'x² − y² = 24, x − y = 4 ⇒ x + y = 6 ⇒ (5, 1).'
      }
    ],
    characteristics: [
      'Factoring x² − y² before substituting saves 5+ lines of expansion',
      'Reciprocal systems forbid x = 0 or y = 0 strictly',
      'Multiplying fractions by LCM clears denominators cleanly in one step',
      'Physical word models must discard negative speeds, negative lengths, or negative time'
    ],
    advantages: [
      'Setting u = 1/x, v = 1/y avoids quadratic xy cross-product terms completely',
      'Midpoint of two intersection roots lies automatically on the perpendicular bisector through circle centre',
      'Factorisation turns difference-of-squares pairs into trivial two-number puzzles'
    ],
    disadvantages: [
      'Stopping at u = 2, v = 1 and forgetting the final inversion x = 1/u = 1/2!',
      'Multiplying fractional equations by xy when unnecessary and creating quadratic clutter',
      'Keeping negative speed roots inside travel/pipe-rate word problems'
    ],
    table: {
      title: 'Algebraic Shortcuts for Mixed Two-Variable Systems',
      headers: ['System Form', 'Optimal First Move', 'Key Pitfall'],
      rows: [
        ['a/x + b/y = c, d/x + e/y = f', 'Set u = 1/x, v = 1/y', 'Forgetting to invert back at the end'],
        ['x² − y² = k, x + y = m', 'Factor LHS ⇒ x − y = k/m', 'Expanding (m − y)² needlessly'],
        ['1/x + 1/y = k, xy = p', 'Rewrite LHS as (x + y)/(xy) = k', 'Confusing 1/(x+y) with 1/x + 1/y'],
        ['Line cuts circle x² + y² = r²', 'Substitute linear variable, compute chord', 'Dropping middle term in (c − mx)²']
      ]
    },
    diagram: {
      title: 'Chord Intersection: Line x + y = 7 Cutting Circle x² + y² = 25',
      ascii: `        y ^
      5   |   . * (3, 4)    Circle radius = 5
          | .     \\ * (4, 3)
      0---+---------*--------> x
          |        /  5      Line x + y = 7 passes through (3,4) & (4,3)
                           Chord length = √[(4-3)² + (3-4)²] = √2`,
      description: 'Solving simultaneously locates the two points where the line crosses the circle so Euclidean distance computes exact chord length.'
    },
    workedExamples: [
      {
        problem: 'Solve simultaneously: x² − y² = 33 and x + y = 11.',
        steps: [
          'Factorise difference of two squares: (x − y)(x + y) = 33.',
          'Substitute known sum x + y = 11: 11(x − y) = 33 ⇒ x − y = 3.',
          'Add linear pair (x + y = 11) and (x − y = 3): 2x = 14 ⇒ x = 7.',
          'Find y: 7 + y = 11 ⇒ y = 4.'
        ],
        answer: '(7, 4).'
      },
      {
        problem: 'The line 2x − y = 2 intersects the circle x² + y² = 52 at points P and Q. Find the coordinates of P and Q, and hence the midpoint of chord PQ.',
        steps: [
          'From linear equation: y = 2x − 2.',
          'Substitute into circle: x² + (2x − 2)² = 52 ⇒ x² + 4x² − 8x + 4 = 52.',
          'Collect terms: 5x² − 8x − 48 = 0.',
          'Factorise (5 × −48 = −240; −20 × 12 = −240, −20 + 12 = −8): (5x + 12)(x − 4) = 0 ⇒ x = 4 or x = −12/5.',
          'Pair y = 2x − 2: at x = 4, y = 6 ⇒ (4, 6); at x = −12/5, y = −24/5 − 2 = −34/5 ⇒ (−12/5, −34/5).',
          'Midpoint M = ((4 − 2.4)/2, (6 − 6.8)/2) = (0.8, −0.4) or (4/5, −2/5).'
        ],
        answer: 'Intersections (4, 6) and (−12/5, −34/5); Midpoint (4/5, −2/5).'
      }
    ],
    keyPoints: [
      'Factorise x² − y² = (x − y)(x + y) immediately whenever one linear sum/difference is given.',
      'Use u = 1/x, v = 1/y for linear systems in reciprocals, remembering to invert back cleanly.',
      'Every non-tangent circle-line intersection produces two ordered pairs forming a chord.',
      'In physical word models, test roots against positivity and non-zero denominator constraints.',
      'Back-substitute only into the simpler linear equation to keep pairs matched.'
    ],
    topicSummary:
      'Advanced linear-quadratic systems leverage reciprocal substitution, difference-of-two-squares factoring, and circle-chord geometry to solve multi-variable algebraic and applied rate models cleanly.',
    practiceQuestions: [
      {
        question: 'Solve: x² − y² = 27 and x − y = 3.',
        answer: '(6, 3)',
        explanation: 'x + y = 27/3 = 9; solving x + y = 9 and x − y = 3 yields x = 6, y = 3.'
      },
      {
        question: 'Solve: 4/x + 3/y = 11 and 2/x − 3/y = 1.',
        answer: '(1/2, 1)',
        explanation: 'Adding gives 6/x = 12 ⇒ x = 1/2; substituting back gives 8 + 3/y = 11 ⇒ 3/y = 3 ⇒ y = 1.'
      },
      {
        question: 'If 1/x + 1/y = 7/12 and x + y = 7, find both pairs (x, y).',
        answer: '(3, 4) and (4, 3)',
        explanation: '(x + y)/(xy) = 7/(xy) = 7/12 ⇒ xy = 12; numbers adding to 7 with product 12 are 3 and 4.'
      },
      {
        question: 'Find the length of the chord cut off on y = x by the circle x² + y² = 18.',
        answer: '6√2 units',
        explanation: '2x² = 18 ⇒ x = ±3 ⇒ points (3, 3) and (−3, −3); distance = √(6² + 6²) = √72 = 6√2.'
      },
      {
        question: 'Solve: xy = 12 and 2x + y = 10.',
        answer: '(2, 6) and (3, 4)',
        explanation: 'y = 10 − 2x ⇒ x(10 − 2x) = 12 ⇒ x² − 5x + 6 = 0 ⇒ x = 2 or 3.'
      },
      {
        question: 'Why must x ≠ 0 in the equation 5/x + 2y = 9?',
        answer: 'Because division by zero is mathematically undefined.'
      }
    ]
  },
  {
    id: 'ss2-mathematics-t1-s4',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'mathematics',
    order: 7,
    title: 'Algebraic Fractions & Undefined Values',
    summary:
      'Factorising and reducing rational algebraic expressions, finding LCM of polynomial denominators, adding/subtracting/dividing fractions, and identifying zero vs undefined fraction values.',
    readMinutes: 15,
    notes: [],
    introduction:
      'An algebraic fraction such as (x² − 9)/(x² − x − 6) behaves like an arithmetic fraction with one vital addition: because you can NEVER divide by zero, specific x-values make the denominator vanish and blow up the fraction ("undefined"). Knowing when a fraction equals zero (numerator = 0 while denominator ≠ 0) versus undefined (denominator = 0), and factoring BEFORE adding or cancelling, prevents the classic blunder of illegal term-by-term cancellation.',
    definitions: [
      {
        term: 'Algebraic Fraction (Rational Expression)',
        meaning:
          'A quotient P(x) / Q(x) of two polynomials where the denominator polynomial Q(x) is not identically zero.'
      },
      {
        term: 'Undefined Value',
        meaning:
          'Any value of x that makes the denominator equal zero (Q(x) = 0), rendering P(x)/Q(x) meaningless.'
      },
      {
        term: 'Zero of a Fraction',
        meaning:
          'Any value of x making the numerator zero (P(x) = 0) while the denominator stays non-zero (Q(x) ≠ 0).'
      },
      {
        term: 'Algebraic LCM',
        meaning:
          'The lowest common multiple formed by factoring every denominator completely first and multiplying each distinct factor at its highest exponent.'
      },
      {
        term: 'Sign Flip Identity (b − a)',
        meaning:
          'Reversing a subtraction reverses its sign: (b − a) = −(a − b), so (x − 3)/(3 − x) = −1 (for x ≠ 3).'
      }
    ],
    formulas: [
      {
        label: 'Zero vs Undefined Test',
        expression: 'Fraction P(x)/Q(x) = 0 ⇔ P(x) = 0 (and Q ≠ 0)   |   Undefined ⇔ Q(x) = 0',
        notes: 'Check denominator FIRST—even if numerator is 0, 0/0 is indeterminate/undefined!'
      },
      {
        label: 'Simplification Golden Rule',
        expression: 'Factor Numerator & Denominator COMPLETELY → Cancel ENTIRE Common Factors Only',
        notes: 'NEVER cancel added/subtracted terms inside (x + 3)/(x + 5)!'
      }
    ],
    sections: [
      {
        heading: 'Zero vs Undefined Values & Common Denominators',
        paragraphs: [
          'WAEC Paper 1 opens almost every algebra section with: "For what values of x is (x − 2)/(x² − 5x + 6) undefined?" Ignore the numerator initially and factor the denominator: x² − 5x + 6 = (x − 2)(x − 3) = 0 ⇒ x = 2 or x = 3! Even though (x − 2) appears on top too, substituting x = 2 into the ORIGINAL expression produces 0/0, which is still undefined!',
          'When adding or subtracting fractions like 3/(x − 2) − 5/(x² − 4), ALWAYS factor every denominator first: x² − 4 = (x − 2)(x + 2). Notice the LCM is simply (x − 2)(x + 2)—NOT (x − 2)(x² − 4), which bloats the algebra unnecessarily!'
        ]
      },
      {
        heading: 'Avoiding Illegal Cancellation and Sign Errors',
        paragraphs: [
          'Only FACTORS (multiplied pieces) cancel across a fraction bar—NEVER terms joined by + or −! For instance, (x² + 5)/(x² + 2) CANNOT cancel x², and (x + 4)/4 is NOT x + 1.',
          'Whenever you add or subtract a fraction with a negative sign in front, wrap the incoming numerator in parentheses! In [3/(x − 1)] − [(x + 4)/(x − 1)], subtracting the whole numerator yields [3 − (x + 4)]/(x − 1) = (3 − x − 4)/(x − 1) = (−x − 1)/(x − 1). Dropping brackets leaves 3 − x + 4 = 7 − x (wrong!).'
        ]
      }
    ],
    typesList: [
      {
        name: 'Undefined Value Screening',
        description: 'Set original denominator = 0 and solve for excluded x-roots.',
        example: '(x+1)/(x²−9) undefined at x = 3 and x = −3.'
      },
      {
        name: 'Factor-and-Cancel Reduction',
        description: 'Use common factor, difference of squares, or trinomial factoring first.',
        example: '(x² − 16)/(2x − 8) = (x−4)(x+4)/[2(x−4)] = (x+4)/2.'
      },
      {
        name: 'Single-Fraction Condensation',
        description: 'Build common LCM denominator, expand carefully, combine like terms, check final factors.',
        example: '1/(x − 1) + 1/(1 − x) = 1/(x − 1) − 1/(x − 1) = 0.'
      }
    ],
    characteristics: [
      'Factor ALL denominators before picking the LCM',
      'Wrap subtracted numerators in parentheses to distribute the minus sign cleanly',
      'Sign-flip rule: (a − b)/(b − a) = −1 always when a ≠ b',
      'Keep denominator in factored form at the end in case a new common factor emerges on top'
    ],
    advantages: [
      'Factoring denominators first cuts LCM degree dramatically',
      'Recognising (3 − x) = −(x − 3) turns messy subtraction into instant cancellation',
      'Solving P(x)/Q(x) equations discards any extraneous root making Q(x) = 0'
    ],
    disadvantages: [
      'Cancelling x² out of (x² + 3)/x² (illegal because + breaks multiplication!)',
      'Writing 5/(x−2) − (x+1)/(x−2) = (5 − x + 1)/(x−2) (forgetting minus distributes to +1!)',
      'Forgetting that cancellation simplifies formula domain everywhere EXCEPT at cancelled roots (0/0)'
    ],
    table: {
      title: 'Fraction Reduction & Sign-Flip Quick Checks',
      headers: ['Expression', 'Correct Simplified Form', 'Illegal Trap'],
      rows: [
        ['(x² − 25)/(x − 5)', 'x + 5 (for x ≠ 5)', 'Cancelling x² with x to get x + 5 wrong'],
        ['(2 − x)/(x − 2)', '−1 (for x ≠ 2)', 'Writing +1'],
        ['(2x + 6)/2', 'x + 3', 'Dividing only 2x by 2 to write x + 6'],
        ['1/a + 1/b', '(a + b)/(ab)', '1 / (a + b) (NEVER add denominators!)']
      ]
    },
    diagram: {
      title: 'Why Cancelling Across "+" Fails — Numeric Proof',
      ascii: `  Test x = 2 in  (x + 4) / 4:
    True evaluation:     (2 + 4) / 4 = 6 / 4 = 1.5
    Illegal cancel 4s:   x + 1 = 2 + 1 = 3.0  (WRONG!)
  Rule: You can ONLY cancel if 4 multiplies the WHOLE top: 4(x + 1) / 4 = x + 1!`,
      description: 'Testing a concrete integer immediately exposes illegal addition-bar cancellation.'
    },
    workedExamples: [
      {
        problem: 'For what values of x is the fraction (2x + 6) / (x² − x − 12) (a) undefined and (b) equal to zero?',
        steps: [
          'Factor denominator: x² − x − 12 = (x − 4)(x + 3).',
          '(a) Undefined when denominator = 0: (x − 4)(x + 3) = 0 ⇒ x = 4 or x = −3.',
          '(b) Equal to zero when numerator = 0 AND denominator ≠ 0: 2x + 6 = 0 ⇒ x = −3.',
          'Wait! Check x = −3 in denominator: (−3)² − (−3) − 12 = 9 + 3 − 12 = 0!',
          'Since x = −3 makes BOTH numerator and denominator zero (0/0 is undefined!), there is NO value of x making the fraction zero!'
        ],
        answer: '(a) Undefined at x = 4 and x = −3; (b) Never equal to zero (no real value of x).'
      },
      {
        problem: 'Express as a single simplified fraction: [3 / (x² − 9)] − [2 / (x² + 5x + 6)].',
        steps: [
          'Factor both denominators: x² − 9 = (x − 3)(x + 3); x² + 5x + 6 = (x + 2)(x + 3).',
          'Smallest shared LCM = (x − 3)(x + 3)(x + 2).',
          'Rewrite over LCM: [3(x + 2) − 2(x − 3)] / [(x − 3)(x + 3)(x + 2)].',
          'Expand numerator carefully: 3x + 6 − 2x + 6 = x + 12.',
          'No factor of (x + 12) matches denominator factors, so leave cleanly factored.'
        ],
        answer: '(x + 12) / [(x − 3)(x + 3)(x + 2)].'
      }
    ],
    keyPoints: [
      'A fraction is undefined whenever its original denominator equals zero.',
      'A fraction equals zero ONLY when numerator = 0 AND denominator ≠ 0.',
      'Factor numerators and denominators completely before cancelling shared factors or forming LCMs.',
      'Always protect subtracted numerators with brackets.',
      'Remember (b − a) = −(a − b) cleanly flips reversed linear factors.'
    ],
    topicSummary:
      'Algebraic fraction mastery pairs complete polynomial factorisation for clean LCM condensation and cancellation with strict domain checks separating zero values from undefined denominators.',
    practiceQuestions: [
      {
        question: 'Find all values of x for which (x − 1) / (2x² + 5x − 3) is undefined.',
        answer: 'x = 1/2 and x = −3',
        explanation: '2x² + 5x − 3 = (2x − 1)(x + 3) = 0.'
      },
      {
        question: 'Simplify (x² − 4x − 5) / (x² − 25).',
        answer: '(x + 1) / (x + 5)  (x ≠ ±5)',
        explanation: 'Numerator = (x − 5)(x + 1); Denominator = (x − 5)(x + 5); cancel (x − 5).'
      },
      {
        question: 'Combine 2/(x − 4) + 3/(4 − x) into a single fraction.',
        answer: '−1 / (x − 4)  or  1 / (4 − x)',
        explanation: '3/(4 − x) = −3/(x − 4), so 2/(x − 4) − 3/(x − 4) = −1/(x − 4).'
      },
      {
        question: 'Solve for x: (2x − 1)/3 − (x + 2)/4 = 1.',
        answer: 'x = 22/5 (4.4)',
        explanation: 'Multiply by 12: 4(2x − 1) − 3(x + 2) = 12 ⇒ 8x − 4 − 3x − 6 = 12 ⇒ 5x = 22.'
      },
      {
        question: 'For what value of x is (3x − 12)/(x + 5) equal to zero?',
        answer: 'x = 4',
        explanation: '3x − 12 = 0 ⇒ x = 4 (and denominator 4 + 5 = 9 ≠ 0).'
      },
      {
        question: 'Why is cancelling x in (x + 3)/(x + 7) mathematically invalid?',
        answer: 'Because x is an added term, not a common multiplicative factor of both numerator and denominator.'
      }
    ]
  },
  {
    id: 'ss2-mathematics-t1-s5',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'mathematics',
    order: 8,
    title: 'Sequence Problems (AP & GP Sums)',
    summary:
      'Mixed AP–GP hybrid problems, consecutive terms forming both AP and GP, word problems on compound depreciation/growth and linear installments, and finding sum bounds.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Examiners test true mastery not when you plug numbers into one isolated AP formula, but when an AP and a GP collide inside the same puzzle—such as three numbers in an AP whose selected terms turn into a GP, an employee’s annual salary rising steadily by ₦120,000 while a savings account multiplies by 1.08 yearly, or solving "find the least n such that Sₙ > 500." Mastering combined progression equations closes Term 1 cleanly.',
    definitions: [
      {
        term: 'Mixed AP–GP Problem',
        meaning:
          'A question linking an Arithmetic Progression and Geometric Progression—most commonly where specific terms T₁, T₄, T₇ of an AP form three consecutive terms of a GP.'
      },
      {
        term: 'Three-Term Symmetric AP Setup',
        meaning:
          'Writing three consecutive AP terms as (a − d), a, (a + d) so adding them cancels d immediately: Sum = 3a!'
      },
      {
        term: 'Three-Term Symmetric GP Setup',
        meaning:
          'Writing three consecutive GP terms as (a/r), a, (ar) so multiplying them cancels r immediately: Product = a³!'
      },
      {
        term: 'Compound Growth / Depreciation Model',
        meaning:
          'Repeated annual percentage rise (+p%) or drop (−p%) forming a GP with ratio r = 1 ± p/100: Value after n years = P · rⁿ.'
      }
    ],
    formulas: [
      {
        label: 'Three-Term Symmetric Choices',
        expression: 'AP Sum & Product: (a − d), a, (a + d)   |   GP Sum & Product: (a/r), a, (ar)',
        notes: 'Instant shortcut whenever BOTH sum and product of three terms are given!'
      },
      {
        label: 'Cross-Link Equation',
        expression: 'If Tₚ, T_q, T_s of an AP form a GP, then (T_q)² = Tₚ · T_s',
        notes: 'Substitute T_k = a + (k − 1)d and solve the linear ratio between a and d!'
      }
    ],
    sections: [
      {
        heading: 'Mixed AP–GP Conversion Strategy',
        paragraphs: [
          'Suppose the 2nd, 4th, and 7th terms of a non-constant AP form the first three terms of a GP. Write the AP terms cleanly: T₂ = a + d, T₄ = a + 3d, T₇ = a + 6d. Because these three sit consecutively in a GP, their middle square equals the outer product: (a + 3d)² = (a + d)(a + 6d).',
          'Expand both sides: a² + 6ad + 9d² = a² + 7ad + 6d². Notice a² cancels right away! Moving terms yields 3d² = ad ⇒ d(3d − a) = 0. Since the AP is non-constant (d ≠ 0), a = 3d! Plugging a = 3d back gives GP terms 4d, 6d, 9d, revealing the exact GP common ratio r = 6d / 4d = 3/2!'
        ]
      },
      {
        heading: 'Symmetric 3-Term Models and Inequality Thresholds',
        paragraphs: [
          'When told "the sum of three consecutive terms of a GP is 26 and their product is 216", avoid a + ar + ar² = 26 and a³r³ = 216 if you prefer speed—use a/r, a, ar! Product = (a/r)(a)(ar) = a³ = 216 ⇒ a = 6 immediately! Then 6/r + 6 + 6r = 26 ⇒ 6/r + 6r = 20 ⇒ 3r² − 10r + 3 = 0 ⇒ (3r − 1)(r − 3) = 0, yielding terms 2, 6, 18!',
          'For salary/savings sums or bounce counts requiring Sₙ > Target, solve by logarithms when rⁿ appears: e.g., 2ⁿ > 500 ⇒ n log 2 > log 500 ⇒ n > 2.699 / 0.3010 ≈ 8.97, so pick integer n = 9.'
        ]
      }
    ],
    typesList: [
      {
        name: 'AP Terms Forming a GP',
        description: 'Apply y² = xz on AP formulas a + (k−1)d with non-zero d cancellation.',
        example: 'T₂, T₄, T₇ of AP ⇒ r = (a+3d)/(a+d) = 3/2.'
      },
      {
        name: 'Symmetric 3-Number AP / GP',
        description: 'Middle term extracted cleanly from sum (AP) or product (GP).',
        example: '3 AP terms sum to 24 ⇒ middle term a = 8.'
      },
      {
        name: 'Installment & Loan Repayment AP',
        description: 'Fixed monthly reduction forms decreasing AP summed via Sₙ.',
        example: 'Repay ₦10k, ₦9.5k, ₦9k... ⇒ d = −500.'
      }
    ],
    characteristics: [
      'a² always cancels when equating (a + pd)² = (a + qd)(a + sd) in AP-to-GP puzzles',
      'Non-constant progression guarantees d ≠ 0 and r ≠ 1',
      'Always round UP to the next whole integer when finding least n for Sₙ > Threshold',
      'Watch whether depreciation takes value AFTER n years (P·rⁿ) vs Tₙ in a 1-indexed sequence (a·rⁿ⁻¹)'
    ],
    advantages: [
      'Symmetric representation cuts 3-variable algebra down to one simple quadratic',
      'Ratio cancellation (6d)/(4d) computes GP r without needing numeric values of a and d',
      'Logarithms solve exponential threshold counts n cleanly to exact integers'
    ],
    disadvantages: [
      'Accepting d = 0 when question specifies three DISTINCT or non-constant AP terms',
      'Confusing "after 4 years" compound value P(1 + r)⁴ with 4th term of a sequence P(1 + r)³',
      'Reversing GP product setup to leave extra variables instead of cancelling r'
    ],
    table: {
      title: 'AP vs GP Real-World & Exam Pattern Map',
      headers: ['Real-World Clues', 'Progression Type', 'Key Parameter'],
      rows: [
        ['Fixed constant Naira increment each month', 'Arithmetic (AP)', 'd = constant amount added'],
        ['Fixed percentage compound growth/depreciation', 'Geometric (GP)', 'r = 1 ± p/100'],
        ['Sum & product of 3 consecutive AP terms', 'Symmetric AP', '(a − d), a, (a + d)'],
        ['Sum & product of 3 consecutive GP terms', 'Symmetric GP', 'a/r, a, ar']
      ]
    },
    diagram: {
      title: 'Solving Mixed AP-to-GP Cross-Links',
      ascii: `  AP Terms:  T₂ = a+d     T₄ = a+3d     T₇ = a+6d
                 \\           |            /
                  v          v           v
  GP Condition:  (Middle)² = First × Last
                 (a + 3d)² = (a + d)(a + 6d)
                 => a² cancels! => a = 3d => r = (3d+3d)/(3d+d) = 3/2`,
      description: 'Squaring the middle term and multiplying the outer terms cancels a² cleanly to reveal the ratio between a and d.'
    },
    workedExamples: [
      {
        problem: 'Three numbers form an AP whose sum is 21. If their product is 315, find the three numbers.',
        steps: [
          'Let the three consecutive AP terms be (a − d), a, (a + d).',
          'Sum = (a − d) + a + (a + d) = 3a = 21 ⇒ a = 7 immediately!',
          'Product = (7 − d)(7)(7 + d) = 315.',
          'Divide by 7: (7 − d)(7 + d) = 45 ⇒ 49 − d² = 45 ⇒ d² = 4 ⇒ d = ±2.',
          'The three numbers are 5, 7, 9 (or 9, 7, 5 if d = −2).'
        ],
        answer: '5, 7, and 9.'
      },
      {
        problem: 'A geometric progression has first term a = 5 and common ratio r = 2. Find the least number of terms n whose sum exceeds 600.',
        steps: [
          'Use finite GP sum formula: Sₙ = 5(2ⁿ − 1) / (2 − 1) = 5(2ⁿ − 1).',
          'Require Sₙ > 600: 5(2ⁿ − 1) > 600 ⇒ 2ⁿ − 1 > 120 ⇒ 2ⁿ > 121.',
          'Check powers of 2: 2⁶ = 64 (too small), 2⁷ = 128 (> 121!).',
          'Verify S₆ = 5(63) = 315, whereas S₇ = 5(127) = 635 > 600.'
        ],
        answer: 'n = 7 terms.'
      }
    ],
    keyPoints: [
      'Use (a − d), a, (a + d) for 3-term AP sum/product problems; use a/r, a, ar for 3-term GP.',
      'When distinct AP terms form a GP, apply (T_mid)² = T_left · T_right and reject d = 0.',
      'Always verify threshold inequality Sₙ > Target with integers n − 1 and n.',
      'Percentage increase/decrease per year builds a GP with multiplier 1 ± p/100.',
      'Distinguish Sₙ (total accumulated across n periods) from Tₙ (value in period n alone).'
    ],
    topicSummary:
      'Mixed progression mastery unites symmetric AP/GP triplets, cross-sequence ratio links, logarithmic sum thresholds, and real-world financial/growth series.',
    practiceQuestions: [
      {
        question: 'Three consecutive terms of an AP sum to 30. What is the middle term?',
        answer: '10',
        explanation: '(a − d) + a + (a + d) = 3a = 30 ⇒ a = 10.'
      },
      {
        question: 'Three consecutive terms of a GP have product 1,000. Find the middle term.',
        answer: '10',
        explanation: '(a/r)(a)(ar) = a³ = 1000 ⇒ a = 10.'
      },
      {
        question: 'The 1st, 3rd, and 6th terms of a non-constant AP form a GP. Find the common ratio r of the GP.',
        answer: 'r = 3/2 (1.5)',
        explanation: '(a + 2d)² = a(a + 5d) ⇒ 4ad + 4d² = 5ad ⇒ a = 4d ⇒ T₃/T₁ = 6d/4d = 3/2.'
      },
      {
        question: 'A machine worth ₦500,000 depreciates by 10% each year. Find its value after 2 years.',
        answer: '₦405,000',
        explanation: '500,000 × (0.9)² = 500,000 × 0.81 = ₦405,000.'
      },
      {
        question: 'Find the smallest number of terms of 4 + 8 + 16 + ... whose sum exceeds 250.',
        answer: '6 terms',
        explanation: 'Sₙ = 4(2ⁿ − 1) > 250 ⇒ 2ⁿ > 63.5 ⇒ 2⁶ = 64 ⇒ n = 6 (S₆ = 252).'
      },
      {
        question: 'If x + 1, 2x + 1, 4x + 3 are three consecutive terms of a GP, find x.',
        answer: 'x = −2 or x = −1/2? Wait: solve (2x+1)² = (x+1)(4x+3) ⇒ 4x²+4x+1 = 4x²+7x+3 ⇒ 3x = −2 ⇒ x = −2/3',
        explanation: '4x² cancels; 4x + 1 = 7x + 3 ⇒ −2 = 3x ⇒ x = −2/3 (terms 1/3, −1/3, 1/3 with r = −1).'
      }
    ]
  }
];
