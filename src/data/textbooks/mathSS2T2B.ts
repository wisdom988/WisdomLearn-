import type { LessonTopic } from '../../types';

export const MATH_SS2_T2B_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-mathematics-t2-s2',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 13,
    title: 'Chord Properties & Secants',
    summary:
      'Intersecting chords inside and outside circles (PA·PB = PC·PD), tangent-secant square theorem PT² = PA·PB, common external/internal tangents between two circles, and circle-centre geometry.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Beyond angles, chords and tangents obey remarkably clean multiplicative length laws whenever two lines slice through a circle. Known collectively as Power of a Point theorems—and proved immediately via equiangular similar triangles—these ratios compute missing chord segments, external secant reaches, and even distance to the Earth’s curved horizon!',
    definitions: [
      {
        term: 'Secant Line',
        meaning:
          'A straight line cutting a circle cleanly at TWO distinct points, unlike a tangent which touches at only one point.'
      },
      {
        term: 'Intersecting Chords (Internal)',
        meaning:
          'When chords AB and CD cross at interior point P, the segment products equal: PA · PB = PC · PD.'
      },
      {
        term: 'External Secant Product Law',
        meaning:
          'When secants PAB and PCD meet outside at external P, WHOLE-times-OUTER products equal: PA · PB = PC · PD.'
      },
      {
        term: 'Tangent–Secant Theorem',
        meaning:
          'When tangent PT and secant PAB meet at external P, tangent squared equals WHOLE secant times OUTER part: PT² = PA · PB.'
      },
      {
        term: 'Direct vs Transverse Common Tangent',
        meaning:
          'A tangent touching two circles with centres C₁, C₂ separation d: Direct keeps both circles on one side (length √[d² − (R − r)²]); Transverse crosses between them (length √[d² − (R + r)²]).'
      }
    ],
    formulas: [
      {
        label: 'Power of a Point (All 3 Cases)',
        expression: 'PA · PB = PC · PD (internal/external)   |   PT² = PA · PB (tangent-secant)',
        notes: 'For external secant P-A-B, PB = PA + AB is the FULL length from P to outer exit B—NEVER use PA · AB!'
      },
      {
        label: 'Common Tangent Between Two Circles',
        expression: 'Direct: L = √[d² − (R − r)²]   |   Transverse: L = √[d² − (R + r)²]',
        notes: 'When circles touch externally, d = R + r so Direct simplifies to L = 2√(Rr)!'
      }
    ],
    sections: [
      {
        heading: 'Internal vs External Secant Products (Avoid the PB Trap!)',
        paragraphs: [
          'For internal chords AB and CD crossing at P, ΔPAC ~ ΔPDB by angles in the same segment + vertically opposite angles, giving PA / PD = PC / PB ⇒ PA · PB = PC · PD. That part is easy.',
          'The #1 student trap occurs when P lies OUTSIDE the circle with secant P–A–B (where A sits closer to P and B sits farther across the circle). The theorem multiplies WHOLE secant PB (= PA + AB) by OUTER stub PA: PT² = PA · PB! For instance, if external stub PA = 4 cm and internal chord AB = 5 cm, the full secant is PB = 4 + 5 = 9 cm, giving tangent PT = √(4 × 9) = √36 = 6 cm (NEVER √(4 × 5)!).'
        ]
      },
      {
        heading: 'Common Tangents to Pulleys and Gear Circles',
        paragraphs: [
          'Mechanics use belts wrapped around two circular pulleys of radii R and r whose centres lie distance d apart. Dropping a parallel line from the smaller centre C₂ perpendicular to the big radius R shifts the belt tangent inward to form a clean right triangle with hypotenuse d and leg (R − r) for direct/open belts, or leg (R + r) for crossed transverse belts.',
          'Special bonus for two circles touching externally (so d = R + r): Direct belt length simplifies beautifully via difference of squares: √[(R + r)² − (R − r)²] = √(4Rr) = 2√(Rr)!'
        ]
      }
    ],
    typesList: [
      {
        name: 'Internal Crossing Chords',
        description: 'Pieces on same chord multiply to match pieces on second chord.',
        example: 'PA=3, PB=8, PC=4 ⇒ PD = 24/4 = 6 cm.'
      },
      {
        name: 'External Tangent-Secant',
        description: 'Tangent² = outer stub × (outer + inner chord).',
        example: 'PT=6, PA=4 ⇒ PB = 36/4 = 9 ⇒ chord AB = 9 − 4 = 5.'
      },
      {
        name: 'Two-Circle Belt / Common Tangent',
        description: 'Pythagoras with hypotenuse d and radius difference/sum.',
        example: 'R=9, r=4 touching externally ⇒ d=13, L = √(13²−5²) = 12.'
      }
    ],
    characteristics: [
      'Both internal and external secant laws follow from equiangular similar triangles',
      'Always measure BOTH segments PA and PB from the shared intersection point P',
      'When two circles touch externally, centre separation d equals R + r; internally, d = R − r',
      'Transverse common tangent ONLY exists when d > R + r (circles do not touch or overlap)'
    ],
    advantages: [
      'PT² = PA · PB skips computing radius or central angles in horizon/tangent lengths',
      'Direct common tangent formula 2√(Rr) checks externally tangent wheels in one step',
      'Similarity proofs work cleanly without coordinates'
    ],
    disadvantages: [
      'Multiplying PA · AB (outer stub × chord) instead of PA · PB (outer stub × FULL secant)!',
      'Adding R + r instead of subtracting R − r inside direct common tangent Pythagoras',
      'Mixing up segments across different chords inside PA · PB = PC · PD'
    ],
    table: {
      title: 'Chord, Secant & Common Tangent Formula Summary',
      headers: ['Geometry Setup', 'Equation', 'Segments Measured From'],
      rows: [
        ['Internal Chords AB ∩ CD at P', 'PA · PB = PC · PD', 'Internal crossing P'],
        ['External Secants PAB & PCD', 'PA · PB = PC · PD', 'External meeting point P (PB = PA+AB)'],
        ['Tangent PT & Secant PAB', 'PT² = PA · PB', 'External point P (PB = PA+AB)'],
        ['Direct Common Tangent', 'L = √[d² − (R − r)²]', 'Centres distance d, radii R > r']
      ]
    },
    diagram: {
      title: 'External Tangent-Secant PT² = PA · PB & Direct Common Tangent',
      ascii: `      T                             Tangent L
     /|\\                        .---------------.
    / | \\                    .-'  R          r  '-.
   P--A--B                  C₁-------- d ---------C₂
  PT² = PA × PB              L² = d² − (R − r)²
  (PB = PA + AB!)`,
      description: 'Left: Tangent PT squared equals outer stub PA times full secant PB. Right: Parallel shift reduces common tangent to right triangle.'
    },
    workedExamples: [
      {
        problem: 'From external point P, tangent PT measures 12 cm, and secant PAB cuts the circle at A and B. If PA = 8 cm, calculate (a) the full length PB and (b) the chord length AB.',
        steps: [
          'Apply Tangent–Secant Theorem: PT² = PA · PB.',
          'Substitute known lengths: 12² = 8 · PB ⇒ 144 = 8 · PB.',
          'Divide by 8: PB = 144 / 8 = 18 cm.',
          'Subtract outer stub PA from full secant PB: AB = PB − PA = 18 − 8 = 10 cm.'
        ],
        answer: '(a) PB = 18 cm; (b) Chord AB = 10 cm.'
      },
      {
        problem: 'Two circles of radii 11 cm and 5 cm have centres 20 cm apart. Calculate the length of (a) a direct common tangent and (b) a transverse common tangent.',
        steps: [
          'Here R = 11 cm, r = 5 cm, centre distance d = 20 cm.',
          '(a) Direct common tangent: L_dir = √[d² − (R − r)²] = √[20² − (11 − 5)²] = √(400 − 36) = √364 ≈ 19.08 cm.',
          '(b) Transverse common tangent: L_trans = √[d² − (R + r)²] = √[20² − (11 + 5)²] = √(400 − 256) = √144 = 12 cm.'
        ],
        answer: '(a) Direct ≈ 19.08 cm; (b) Transverse = 12 cm.'
      }
    ],
    keyPoints: [
      'Both chord intersection segments MUST start at the crossing point P.',
      'For external secant P–A–B, always use full secant PB = PA + AB in PA · PB = PT².',
      'Direct common tangent shrinks radius gap to (R − r); transverse uses (R + r).',
      'Externally tangent circles have d = R + r, making direct tangent length 2√(Rr).',
      'Internal chord law proves cleanly via ΔPAC ~ ΔPDB.'
    ],
    topicSummary:
      'Chord intersection, external secant-tangent laws, and pulley common tangents unify circle similarity with Pythagorean geometry to determine hidden segment lengths and tangent spans.',
    practiceQuestions: [
      {
        question: 'Chords AB and CD intersect inside a circle at X. If AX = 6 cm, XB = 4 cm, and CX = 3 cm, find XD.',
        answer: '8 cm',
        explanation: '6 × 4 = 3 × XD ⇒ XD = 24 / 3 = 8 cm.'
      },
      {
        question: 'A secant PAB has PA = 4 cm and internal chord AB = 12 cm. Find the length of tangent PT from P.',
        answer: '8 cm',
        explanation: 'PB = 4 + 12 = 16 cm; PT² = 4 × 16 = 64 ⇒ PT = 8 cm.'
      },
      {
        question: 'Two circles of radii 9 cm and 4 cm touch each other externally. Find the length of their direct common tangent.',
        answer: '12 cm',
        explanation: 'd = 9 + 4 = 13 cm; L = √(13² − 5²) = 12 cm (or 2√(9×4) = 12).'
      },
      {
        question: 'External secants PAB and PCD meet at P. Given PA = 5 cm, AB = 7 cm, and PC = 6 cm, find CD.',
        answer: '4 cm',
        explanation: 'PB = 12; 5 × 12 = 6 × PD ⇒ PD = 10 cm ⇒ CD = 10 − 6 = 4 cm.'
      },
      {
        question: 'Why must transverse common tangent length formula use d² − (R + r)² instead of d² − (R − r)²?',
        answer: 'Because the tangent crosses between the two centres, offsetting the parallel triangle leg outward by R + r.'
      },
      {
        question: 'If PT = 10 cm and chord AB = 15 cm on secant PAB, find the external stub PA.',
        answer: '5 cm',
        explanation: 'x(x + 15) = 100 ⇒ x² + 15x − 100 = 0 ⇒ (x + 20)(x − 5) = 0 ⇒ PA = 5 cm.'
      }
    ]
  },
  {
    id: 'ss2-mathematics-t2-s3',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 14,
    title: 'Inequalities in Two Variables',
    summary:
      'Graphing linear inequalities y ≤ mx + c and ax + by ≥ c, distinguishing solid vs dashed boundaries, test-point half-plane shading, finding feasible integer lattice points, and Linear Programming maxima/minima.',
    readMinutes: 16,
    notes: [],
    introduction:
      'A bakery owns only 60 kg of flour and 40 kg of sugar daily; a transport manager cannot exceed truck weight or budget limits. Real optimisation requires simultaneous two-variable inequalities forming a shaded Feasible Region on Cartesian graph paper, where every legal solution sits inside or on boundary edges—and the maximum profit or minimum cost ALWAYS hides at one of the sharp polygon corners (vertices)!',
    definitions: [
      {
        term: 'Half-Plane',
        meaning:
          'Either of the two open or closed regions into which a straight boundary line ax + by = c divides the Cartesian xy-plane.'
      },
      {
        term: 'Solid vs Broken (Dashed) Boundary',
        meaning:
          'Use a SOLID line for inclusive ≥ or ≤ (boundary points belong to solution) and a BROKEN/DASHED line for strict > or < (boundary points excluded).'
      },
      {
        term: 'Feasible Region (R)',
        meaning:
          'The polygonal region containing every point (x, y) satisfying ALL stated inequalities simultaneously (often clipped to x ≥ 0, y ≥ 0 in word problems).'
      },
      {
        term: 'Objective Function',
        meaning:
          'A linear quantity such as Profit P = 500x + 300y or Cost C = 4x + 7y to be maximised or minimised over the feasible region.'
      },
      {
        term: 'Integer Lattice Points',
        meaning:
          'Whole-number pairs (x, y) lying inside or on valid solid boundaries of the feasible region (crucial when x and y count whole chairs, buses, or loaves!).'
      }
    ],
    formulas: [
      {
        label: 'Boundary Intercept Sketching',
        expression: 'For ax + by = c: set x = 0 ⇒ y = c/b   and   set y = 0 ⇒ x = c/a',
        notes: 'Quickest two-point plot for every linear inequality line!'
      },
      {
        label: 'Corner-Point (Vertex) Theorem',
        expression: 'Optimum Max / Min of linear P = ax + by ALWAYS occurs at a corner vertex of the feasible polygon',
        notes: 'Evaluate P at EVERY corner vertex of R and compare!'
      }
    ],
    sections: [
      {
        heading: 'Boundary Rules, Test-Point Shading, and WAEC Shading Conventions',
        paragraphs: [
          'Always draw the boundary equation ax + by = c first using intercepts, checking carefully whether it should be SOLID (≤, ≥) or DASHED (<, >). Next, test a clean point NOT sitting on the line—usually the origin (0, 0)! For example, to graph 2x + 3y ≤ 12, substitute (0, 0): 0 ≤ 12 is TRUE, so the valid half-plane lies on the origin side!',
          'READ GRAPH INSTRUCTIONS CAREFULLY: WAEC often instructs "Shade the UNWANTED region and leave the feasible region R unshaded (clean)", while some teachers shade the WANTED region directly! Always label your target feasible polygon clearly with a bold letter "R" and state explicitly in words "Unshaded region R satisfies all inequalities" so graders cannot misread your shading!'
        ]
      },
      {
        heading: 'Solving Linear Programming Maxima & Minima via Vertices',
        paragraphs: [
          'Once feasible polygon R is bounded by axes x ≥ 0, y ≥ 0 and 2–3 slanted lines, find the exact coordinates (x, y) of EVERY corner vertex (solving intersections simultaneously if any crossing falls off-grid).',
          'Suppose Profit P = 200x + 350y has vertices (0, 0), (6, 0), (4, 5), and (0, 7). Plug all four corners in: P(0,0)=0; P(6,0)=1200; P(4,5)=800+1750=2550; P(0,7)=2450. Maximum profit is ₦2,550 occurring at x = 4, y = 5!'
        ]
      }
    ],
    typesList: [
      {
        name: 'Single Half-Plane Inequality',
        description: 'Line + test-point arrow or shaded valid side.',
        example: 'y > x − 2 draws broken line y = x − 2 and keeps upper side.'
      },
      {
        name: 'System of Inequalities Polygon',
        description: '3–5 intersecting lines defining bounded triangle/quadrilateral R.',
        example: 'x ≥ 1, y ≥ 0, x + y ≤ 6, y ≤ 2x.'
      },
      {
        name: 'Linear Programming Optimization',
        description: 'Word constraints → inequalities → vertex table → Max/Min profit or cost.',
        example: 'Minimise transport cost subject to student capacity and vehicle limits.'
      }
    ],
    characteristics: [
      'Solid lines mean ≤ or ≥; Dashed lines mean < or >',
      'Always test (0, 0) unless the boundary line passes right through (0, 0)—in which case test (1, 0) or (0, 1)',
      'If two inequalities include y > mx + c and y ≤ mx + c, keep strict exclusion at corners where dashed meets solid',
      'Reverse inequality sign if multiplying or dividing by a negative number when isolating y!'
    ],
    advantages: [
      'Test-point substitution never fails even when x or y has negative coefficients',
      'Corner-point evaluation avoids testing dozens of interior coordinates',
      'Shading the UNWANTED regions leaves the final feasible polygon R crisp, clean, and easy to read'
    ],
    disadvantages: [
      'Drawing solid lines for strict inequalities (< or >)',
      'Testing (0, 0) when the line itself passes through (0, 0) (like y = 2x)!',
      'Assuming "above the line always means >" when a negative y-coefficient flips the direction (−2y > x − 4 ⇒ y < −½x + 2!)'
    ],
    table: {
      title: 'Two-Variable Inequality Shading & Boundary Reference',
      headers: ['Inequality Sign', 'Boundary Line Style', 'Corner Inclusion', 'Origin Test (0,0) in 3x+2y≥6'],
      rows: [
        ['≥ or ≤', 'Solid continuous line', 'Included in solution', '0 ≥ 6 is FALSE → shade AWAY from origin'],
        ['> or <', 'Broken / Dashed line', 'Excluded from solution', 'If 3x+2y < 6: 0 < 6 TRUE → origin side'],
        ['y ≥ k (horizontal)', 'Solid horizontal through (0, k)', 'Included', 'Keep upper region above y = k'],
        ['x < h (vertical)', 'Dashed vertical through (h, 0)', 'Excluded', 'Keep left region before x = h']
      ]
    },
    diagram: {
      title: 'Bounded Feasible Polygon R (x ≥ 0, y ≥ 0, x + y ≤ 6, y ≤ 4)',
      ascii: `      y ^
      6 |\\        y = 4 (solid)
      4 +---*-------------   <- (2, 4)
        | R |\\
        |   | \\   x + y = 6 (solid)
      0 +---+--*---------> x
        0   2  6  (6, 0)    Vertices of R: (0,0), (6,0), (2,4), (0,4)`,
      description: 'Four solid constraints enclose polygon R with vertices (0,0), (6,0), (2,4), and (0,4) tested inside objective function.'
    },
    workedExamples: [
      {
        problem: 'A small manufacturer makes x chairs and y tables weekly. Each chair takes 2 hours carpentry and 1 hour painting; each table takes 3 hours carpentry and 2 hours painting. Up to 24 carpentry hours and 14 painting hours are available weekly, with x ≥ 2 and y ≥ 0. Write all four inequalities and maximise profit P = 3000x + 5000y.',
        steps: [
          'Carpentry limit: 2x + 3y ≤ 24.',
          'Painting limit: x + 2y ≤ 14.',
          'Minimum production / non-negativity: x ≥ 2 and y ≥ 0.',
          'Find corner vertices of bounded region:',
          '  1. (2, 0) where x = 2 meets y = 0.',
          '  2. (12, 0) check x + 2(0) ≤ 14 (12 ≤ 14 OK) and 2(12) + 0 ≤ 24 ⇒ (12, 0).',
          '  3. Intersection of 2x + 3y = 24 and x + 2y = 14: from x = 14 − 2y ⇒ 2(14 − 2y) + 3y = 24 ⇒ 28 − y = 24 ⇒ y = 4, x = 6 ⇒ (6, 4).',
          '  4. Intersection of x = 2 with x + 2y = 14 gives (2, 6); check 2(2) + 3(6) = 22 ≤ 24 (valid!).',
          'Evaluate Profit P = 3000x + 5000y at each vertex: P(2,0)=6000; P(12,0)=36000; P(6,4)=18000+20000=38000; P(2,6)=6000+30000=36000.'
        ],
        answer: 'Maximum profit is ₦38,000 by producing 6 chairs and 4 tables.'
      },
      {
        problem: 'List all integer pairs (x, y) satisfying x > 0, y > 1, and x + y < 5 simultaneously.',
        steps: [
          'Strict inequalities mean positive integers x ≥ 1 and y ≥ 2, with x + y ≤ 4.',
          'Test y = 2: x + 2 ≤ 4 ⇒ x ∈ {1, 2} → pairs (1, 2), (2, 2).',
          'Test y = 3: x + 3 ≤ 4 ⇒ x ∈ {1} → pair (1, 3).',
          'Test y = 4: x + 4 ≤ 4 ⇒ x ≤ 0 (impossible since x > 0).'
        ],
        answer: '(1, 2), (2, 2), and (1, 3).'
      }
    ],
    keyPoints: [
      'Draw SOLID boundaries for ≤, ≥ and DASHED boundaries for <, >.',
      'Use a test point like (0, 0)—unless the line passes through (0, 0)—to identify the valid half-plane.',
      'Label the feasible region clearly as R and state whether shaded or unshaded represents R.',
      'Maximum and minimum values of any linear objective function occur at polygon vertices.',
      'Check integer lattice points inside boundaries whenever x and y represent discrete objects.'
    ],
    topicSummary:
      'Two-variable inequalities partition the coordinate plane into half-planes whose bounded polygonal intersection supports discrete lattice counting and linear-programming optimisation at corner vertices.',
    practiceQuestions: [
      {
        question: 'Should the line 3x − y = 6 be drawn solid or dashed when graphing 3x − y < 6?',
        answer: 'Dashed (broken line)',
        explanation: 'Strict inequality < excludes points lying directly on 3x − y = 6.'
      },
      {
        question: 'Does the point (2, 5) satisfy the system y ≥ 2x and x + y ≤ 8?',
        answer: 'Yes',
        explanation: '5 ≥ 2(2) = 4 (true) and 2 + 5 = 7 ≤ 8 (true).'
      },
      {
        question: 'Which side of the line y = 3x passes the test for y > 3x: containing (1, 0) or containing (0, 1)?',
        answer: 'Side containing (0, 1)',
        explanation: 'At (0, 1): 1 > 0 is true; at (1, 0): 0 > 3 is false.'
      },
      {
        question: 'Find the maximum value of Z = 4x + 3y over the polygon with corners (0, 0), (5, 0), (3, 4), and (0, 5).',
        answer: '24 (at (3, 4))',
        explanation: 'Z values: 0, 20, 12+12=24, 15 ⇒ max is 24.'
      },
      {
        question: 'A school hires x big buses (50 seats) and y minibuses (20 seats) to carry at least 260 students. Write the seating inequality.',
        answer: '50x + 20y ≥ 260 (or 5x + 2y ≥ 26).'
      },
      {
        question: 'Why can you not use (0, 0) as a test point for the inequality 2x − 5y ≥ 0?',
        answer: 'Because (0, 0) lies directly ON the boundary line 2x − 5y = 0, so it lies in neither half-plane.'
      }
    ]
  },
  {
    id: 'ss2-mathematics-t2-s4',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 15,
    title: 'Trigonometric Graphs (0°–360°)',
    summary:
      'Extending sine, cosine, and tangent across all four CAST quadrants (0°–360°), sketching wave curves with amplitude/period/asymptotes, and solving trig equations graphically and algebraically.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Right-angled triangles restrict angles below 90°, yet rotating radar dishes, AC electricity currents, and ocean tides spin continuously through a full 360° circle! Placing a unit circle inside the Cartesian plane extends sin θ, cos θ, and tan θ across all four quadrants using the CAST sign rule, tracing iconic periodic waves that repeat endlessly and solve multi-root equations like 2 cos x = −1 cleanly.',
    definitions: [
      {
        term: 'CAST Rule (All–Students–Take–Calculus)',
        meaning:
          'Quadrant sign memory aid going anticlockwise 1→2→3→4: Q1 (0°–90°) All +; Q2 (90°–180°) Sine + only; Q3 (180°–270°) Tan + only; Q4 (270°–360°) Cosine + only.'
      },
      {
        term: 'Reference (Associated Acute) Angle α',
        meaning:
          'The acute angle 0° < α < 90° between the rotating terminal ray and the HORIZONTAL x-axis, used to generate all matching values in Q2 (180°−α), Q3 (180°+α), and Q4 (360°−α).'
      },
      {
        term: 'Amplitude',
        meaning:
          'Half the vertical height from trough to peak of a wave; for y = A sin(kx) or A cos(kx), Amplitude = |A|.'
      },
      {
        term: 'Period',
        meaning:
          'The horizontal angle span needed to complete one full repeating cycle: 360° for sin x & cos x; 180° for tan x; and 360°/k for sin(kx).'
      },
      {
        term: 'Vertical Asymptote (tan θ)',
        meaning:
          'Lines θ = 90° and θ = 270° where cos θ = 0, causing tan θ = sin θ / cos θ to shoot toward ±∞ without touching the vertical dashed lines.'
      }
    ],
    formulas: [
      {
        label: 'Four-Quadrant Reduction Formulas',
        expression: 'Q2: 180° − α   |   Q3: 180° + α   |   Q4: 360° − α   (ALWAYS hinge from 180° or 360°!)',
        notes: 'NEVER add/subtract α from 90° or 270° when solving trig equations, or sin swaps to cos!'
      },
      {
        label: 'Amplitude & Period of y = A sin(kx) + c',
        expression: 'Amplitude = |A|   |   Period = 360° / k   |   Range = [c − |A|, c + |A|]',
        notes: 'Example: y = 3 cos(2x) − 1 has Amplitude 3, Period 180°, Range [−4, +2].'
      }
    ],
    sections: [
      {
        heading: 'Using Reference Angles and CAST to Solve 0° ≤ θ ≤ 360° Equations',
        paragraphs: [
          'Never rely solely on a calculator’s single answer—inv sin(−0.5) returns −30°, which is NOT even inside [0°, 360°]! Follow a foolproof 3-step algorithm: (1) Ignore any minus sign first to find the acute reference angle α = trig⁻¹(|value|); (2) Check the original sign (+ or −) against CAST to circle the TWO active quadrants; (3) Convert α cleanly from the horizontal axis using 180° − α (Q2), 180° + α (Q3), or 360° − α (Q4).',
          'For example, solve 2 sin x + √3 = 0 for 0° ≤ x ≤ 360°: sin x = −√3/2. Reference angle α = sin⁻¹(√3/2) = 60°. Where is Sine NEGATIVE? Q3 and Q4! Thus x = 180° + 60° = 240° and x = 360° − 60° = 300°!'
        ]
      },
      {
        heading: 'Plotting Combined Trig Graphs (y = a sin x + b cos x) for WAEC Paper 2',
        paragraphs: [
          'WAEC routinely asks you to evaluate y = 2 sin x − cos x every 30° from 0° to 360°, plot a smooth wave curve, and solve 2 sin x − cos x = 1.5 (draw horizontal line y = 1.5 and read crossing x-values!) or solve 2 sin x = cos x (which is 2 sin x − cos x = 0—simply read where your curve cuts the x-axis!).',
          'Notice how sin x starts at (0°, 0), peaks at (90°, +1), crosses (180°, 0), troughs at (270°, −1), and closes at (360°, 0); whereas cos x starts at its crest (0°, +1), drops through (90°, 0) to trough (180°, −1), rises through (270°, 0), and finishes at (360°, +1). They are identical wave shapes shifted by 90°!'
        ]
      }
    ],
    typesList: [
      {
        name: 'Sine Wave y = sin x',
        description: 'Range [−1, 1], period 360°, odd symmetry through origin (0, 0).',
        example: 'Zeroes at 0°, 180°, 360°; max 1 at 90°; min −1 at 270°.'
      },
      {
        name: 'Cosine Wave y = cos x',
        description: 'Range [−1, 1], period 360°, even symmetry across y-axis.',
        example: 'Max 1 at 0°, 360°; zeroes at 90°, 270°; min −1 at 180°.'
      },
      {
        name: 'Tangent Curve y = tan x',
        description: 'Range (−∞, +∞), period 180°, asymptotes at 90° & 270°.',
        example: 'tan 45° = 1; tan 135° = −1; tan 225° = 1.'
      }
    ],
    characteristics: [
      'sin x and cos x NEVER exceed +1 or drop below −1; tan x has NO maximum or minimum bound',
      'Every non-boundary trig value in [−1, 1] occurs TWICE per 360° cycle',
      'Always compute reference angle α using |value| (positive!) before mapping quadrants',
      'sin(−x) = −sin x; tan(−x) = −tan x; cos(−x) = +cos x'
    ],
    advantages: [
      'Reference angle α + horizontal 180°/360° mapping finds ALL roots in [0°, 360°] without calculator blindspots',
      'One plotted combined graph y = a sin x + b cos x solves multiple equations via horizontal line cuts',
      'Knowing 0°/90°/180°/270°/360° anchor values catches plotting errors immediately'
    ],
    disadvantages: [
      'Typing sin⁻¹(−0.5) and writing −30° when the domain asks for 0° ≤ x ≤ 360°',
      'Adding/subtracting reference angle from vertical 90° or 270° instead of horizontal 180° or 360°',
      'Connecting tangent branches straight across vertical asymptotes 90° and 270°!'
    ],
    table: {
      title: 'The CAST Quadrant Map (0° to 360°)',
      headers: ['Quadrant', 'Angle Span', 'Positive Ratios', 'Conversion from Acute α'],
      rows: [
        ['1st (A)', '0° < θ < 90°', 'ALL (sin, cos, tan)', 'θ = α'],
        ['2nd (S)', '90° < θ < 180°', 'SIN (+), others (−)', 'θ = 180° − α'],
        ['3rd (T)', '180° < θ < 270°', 'TAN (+), others (−)', 'θ = 180° + α'],
        ['4th (C)', '270° < θ < 360°', 'COS (+), others (−)', 'θ = 360° − α']
      ]
    },
    diagram: {
      title: 'Four-Quadrant CAST Rule & One-Cycle Wave Shapes',
      ascii: `         90°                      +1 |  /*\\         sin x starts at 0
      S   |   A   (All +)            | /   \\
   180°---+---0°/360°              0 +/-----\\-----/--> 360°
      T   |   C   (Cos +)            |       \\   /
         270°                     -1 |        \\_/   (90°,1) & (270°,-1)`,
      description: 'CAST fixes quadrant signs anticlockwise while sin x traces one full 360° crest-and-trough cycle.'
    },
    workedExamples: [
      {
        problem: 'Solve 2 cos θ + √2 = 0 for all angles in 0° ≤ θ ≤ 360°.',
        steps: [
          'Isolate cos θ: 2 cos θ = −√2 ⇒ cos θ = −√2 / 2 (or −1/√2).',
          'Find positive acute reference angle: α = cos⁻¹(1/√2) = 45°.',
          'Identify quadrants where cosine is NEGATIVE (not Q1 or Q4!): Q2 and Q3.',
          'Compute Q2 root: θ₁ = 180° − 45° = 135°.',
          'Compute Q3 root: θ₂ = 180° + 45° = 225°.'
        ],
        answer: 'θ = 135° and 225°.'
      },
      {
        problem: 'State the amplitude, period, and minimum/maximum values of y = 4 sin(3x) + 2 for 0° ≤ x ≤ 360°, and find where the first maximum occurs.',
        steps: [
          'Amplitude = |4| = 4.',
          'Period = 360° / 3 = 120° (so 3 full wave cycles fit inside 360°).',
          'Since −1 ≤ sin(3x) ≤ +1: Maximum y = 4(1) + 2 = 6; Minimum y = 4(−1) + 2 = −2.',
          'First maximum happens when 3x = 90° ⇒ x = 30°.'
        ],
        answer: 'Amplitude = 4; Period = 120°; Range [−2, 6]; first max at x = 30°.'
      }
    ],
    keyPoints: [
      'Memorise CAST anticlockwise from Q1: All, Sin, Tan, Cos.',
      'Always find acute α from the POSITIVE magnitude first, then map via 180° ± α or 360° − α.',
      'sin x & cos x repeat every 360° within [−1, 1]; tan x repeats every 180° with vertical asymptotes at 90° and 270°.',
      'Never draw tangent lines straight across vertical asymptotes at 90° or 270°.',
      'For y = A sin(kx) + c, Amplitude = |A| and Period = 360° / k.'
    ],
    topicSummary:
      'Extending trigonometry across 0°–360° unites CAST quadrant signs, periodic wave parameters (amplitude and period), and graphical intersections to solve all multi-quadrant trig equations.',
    practiceQuestions: [
      {
        question: 'Without a calculator, find the exact value of sin 210° + cos 300°.',
        answer: '0',
        explanation: 'sin 210° = −sin 30° = −0.5; cos 300° = +cos 60° = +0.5; sum = 0.'
      },
      {
        question: 'Solve tan x = −1 for 0° ≤ x ≤ 360°.',
        answer: 'x = 135° and 315°',
        explanation: 'α = 45°; tan negative in Q2 (180° − 45°) and Q4 (360° − 45°).'
      },
      {
        question: 'State the period and maximum value of y = 5 cos(2x) − 3.',
        answer: 'Period = 180°; Max value = 2',
        explanation: 'Period = 360°/2 = 180°; max = 5(1) − 3 = 2.'
      },
      {
        question: 'At what two angles in [0°, 360°] is tan θ undefined?',
        answer: '90° and 270°',
        explanation: 'cos θ = 0 at both angles, causing division by zero.'
      },
      {
        question: 'If y = 3 sin x − 2 cos x is plotted, what straight line cuts it to solve 3 sin x − 2 cos x = 1?',
        answer: 'y = 1 (horizontal line).'
      },
      {
        question: 'Solve sin 2θ = ½ for 0° ≤ θ ≤ 180°.',
        answer: 'θ = 15° and 75°',
        explanation: '0° ≤ 2θ ≤ 360° ⇒ 2θ = 30° or 150° ⇒ θ = 15° or 75°.'
      }
    ]
  },
  {
    id: 'ss2-mathematics-t2-s5',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 16,
    title: 'Sine & Cosine Rules Full Mastery',
    summary:
      'Advanced 2D/3D trigonometry applications combining Sine & Cosine Rules with cyclic quadrilaterals, angles of elevation along sloped planes, and proving triangle area/circumradius identities.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Real WAEC Part B geometry questions rarely feature a standalone triangle—instead, two triangles share a common diagonal inside a quadrilateral, or a surveyor measures elevation angles to a tower top from two points that do NOT lie colinearly with the foot! Combining Cosine Rule, Sine Rule, Heron’s/½ab sin C area, and 3D right-triangle pyramids unlocks the highest-mark trigonometry items across WAEC and JAMB.',
    definitions: [
      {
        term: 'Shared-Diagonal Quadrilateral Strategy',
        meaning:
          'Splitting a cyclic or general quadrilateral into two triangles along diagonal BD, solving BD via Cosine Rule in one triangle and transferring it into the second triangle.'
      },
      {
        term: '3D Mast–Ground Triangle Method',
        meaning:
          'Handling a vertical mast OT rising from ground points A and B: compute ground distances OA and OB first in terms of h (h cot α, h cot β), then apply Cosine Rule in horizontal ground ΔOAB!'
      },
      {
        term: 'Ambiguous Case (SSA Two Triangles)',
        meaning:
          'When given sides a, b and acute ∠A with b sin A < a < b, BOTH an acute B₁ and obtuse B₂ = 180° − B₁ form valid distinct triangles!'
      },
      {
        term: 'Circumradius Law (Extended Sine Rule)',
        meaning:
          'The constant ratio a / sin A = b / sin B = c / sin C equals 2R, the diameter of the circle passing through all three vertices A, B, C.'
      }
    ],
    formulas: [
      {
        label: 'Extended Sine Rule (Circumcircle)',
        expression: 'a / sin A = b / sin B = c / sin C = 2R',
        notes: 'Computes circumcircle radius R directly from any one side and its opposite angle!'
      },
      {
        label: '3D Two-Station Tower Ground Law',
        expression: 'OA = h / tan α,   OB = h / tan β   ⇒   AB² = OA² + OB² − 2(OA)(OB) cos ∠AOB',
        notes: 'Works even when station A is South and station B is East or South-East of the tower!'
      }
    ],
    sections: [
      {
        heading: 'Solving Linked Triangles and Cyclic Quadrilaterals',
        paragraphs: [
          'Suppose cyclic quadrilateral ABCD has AB = 6 cm, BC = 8 cm, CD = 7 cm, and ∠ABC = 120°. To find diagonal AC and side AD, solve ΔABC FIRST (SAS ⇒ AC² = 36 + 64 − 96 cos 120° = 148 ⇒ AC = √148 ≈ 12.17 cm). Now pass diagonal AC across into ΔACD, remembering the hidden cyclic gift: ∠ADC = 180° − 120° = 60°!',
          'That one cyclic property gives ∠ADC instantly, letting Sine Rule find ∠CAD and Cosine Rule/angle-sum finish the entire quadrilateral effortlessly.'
        ]
      },
      {
        heading: '3D Surveying with Vertical Towers and Ground Bearings',
        paragraphs: [
          'Suppose vertical pole OT of height h stands at corner O. Point A lies due South (180°) with angle of elevation of T equal to 30°, and point B lies due East (090°) at distance AB = 50 m with elevation of T equal to 45°. Notice triangle ΔAOT and ΔBOT are vertical right triangles, while ΔAOB lies flat on the ground!',
          'Express ground legs in terms of h: OA = h / tan 30° = h√3, and OB = h / tan 45° = h. Since South and East meet at 90°, Pythagoras on the ground gives (h√3)² + h² = 50² ⇒ 3h² + h² = 4h² = 2500 ⇒ h² = 625 ⇒ h = 25 m cleanly without guessing intermediate decimals!'
        ]
      }
    ],
    typesList: [
      {
        name: 'Double-Triangle Quadrilateral',
        description: 'Compute common diagonal via Cosine Rule; apply cyclic/exterior rule to transfer angles.',
        example: 'Cyclic quad with 120° corner passes 60° to opposite triangle.'
      },
      {
        name: 'Two-Triangle SSA Ambiguity',
        description: 'Verify whether obtuse B₂ = 180° − B₁ keeps A + B₂ < 180°.',
        example: 'a=7, b=10, A=30°: sin B = (10×0.5)/7 = 5/7 ⇒ B ≈ 45.6° or 134.4° (both valid!).'
      },
      {
        name: '3D Ground + Vertical Mast',
        description: 'Write horizontal legs as h/tan α and h/tan β, then solve ground triangle.',
        example: 'South 30° & East 45° stations ⇒ (h√3)² + h² = AB².'
      }
    ],
    characteristics: [
      'Always separate 3D problems into flat horizontal ground triangles vs vertical right triangles',
      'Carry exact √surd expressions (like √148 or h√3) across intermediate steps to prevent rounding collapse',
      'Check if opposite angles of a cyclic quad convert obtuse ∠B directly into acute ∠D = 180° − B',
      'Two solutions in SSA exist iff b sin A < a < b'
    ],
    advantages: [
      'Expressing OA = h cot α keeps unknown h algebraic until the final ground equation collapses cleanly',
      'Extended Sine Rule computes circumcircle diameter 2R in one division',
      'Exact surd cancellation eliminates tedious trigonometric table lookups'
    ],
    disadvantages: [
      'Mixing vertical elevation angles directly into horizontal bearing ground triangles!',
      'Using tan 30° × h instead of h / tan 30° for horizontal ground distance from tower',
      'Forgetting to check whether 180° − B still leaves room for angle C (> 0°)'
    ],
    table: {
      title: '3D & Linked-Triangle Strategy Guide',
      headers: ['Problem Structure', 'Key Bridge Variable', 'Recommended Sequence'],
      rows: [
        ['Shared-diagonal quadrilateral', 'Diagonal AC (or BD)', 'Cosine Rule in Triangle 1 → Sine/Cosine Rule in Triangle 2'],
        ['Cyclic quadrilateral lengths', 'Opposite angle 180° − θ', 'Diagonal² equal from BOTH triangles via Cosine Rule!'],
        ['Tower seen from 2 ground points', 'Base distances OA, OB in terms of h', 'OA = h/tan α, OB = h/tan β → Ground Cosine Rule'],
        ['Ambiguous SSA triangle', 'Check b sin A < a < b', 'Test both B₁ and B₂ = 180° − B₁ against A + B < 180°']
      ]
    },
    diagram: {
      title: '3D Vertical Pole OT Viewed from Two Ground Stations A & B',
      ascii: `            T (Top)
           /|\\
          / | \\     Vertical right Δs:  OA = h / tan α
         /  |h \\                        OB = h / tan β
        O---B---\\--> East
       /  \\α β /    Flat Ground ΔOAB solved by Pythagoras or Cosine Rule!
      A (South)`,
      description: 'Splitting vertical height triangles from the flat horizontal ground triangle solves 3D elevation–bearing setups cleanly.'
    },
    workedExamples: [
      {
        problem: 'Vertical radio mast OT of height h stands on level ground. From point A due South of O, the elevation of T is 30°; from point B due East of O, the elevation of T is 60°. If AB = 20 m, calculate the height h of the mast.',
        steps: [
          'In vertical right ΔOAT: tan 30° = h / OA ⇒ OA = h / (1/√3) = h√3.',
          'In vertical right ΔOBT: tan 60° = h / OB ⇒ OB = h / √3.',
          'Ground ΔOAB has ∠AOB = 90° (South meets East perpendicularly!).',
          'Apply Pythagoras on ground ΔOAB: OA² + OB² = AB² ⇒ (h√3)² + (h/√3)² = 20².',
          'Simplify: 3h² + h²/3 = 400 ⇒ (10/3)h² = 400 ⇒ h² = 120.',
          'Take positive root: h = √120 = 2√30 ≈ 10.95 m.'
        ],
        answer: 'h = 2√30 m ≈ 10.95 m.'
      },
      {
        problem: 'In ΔABC, a = 12 cm, ∠A = 30°. Calculate the exact radius R of the circle passing through A, B, and C (circumradius).',
        steps: [
          'Recall the extended Sine Rule identity: a / sin A = 2R.',
          'Substitute a = 12 and sin 30° = 0.5: 12 / 0.5 = 2R ⇒ 24 = 2R.',
          'Divide by 2: R = 12 cm.'
        ],
        answer: 'R = 12 cm.'
      }
    ],
    keyPoints: [
      'Split 3D elevation–bearing scenes cleanly into vertical height triangles and one flat ground triangle.',
      'Ground distance from a tower of height h at elevation α is ALWAYS h / tan α.',
      'In cyclic quads, equating Cosine Rule expressions for the shared diagonal solves cos θ directly!',
      'a / sin A = 2R connects any triangle straight to its circumcircle radius.',
      'Check both acute B and obtuse 180° − B in SSA ambiguous-case questions.'
    ],
    topicSummary:
      'Mastery of Sine and Cosine Rules solves multi-triangle quadrilaterals, ambiguous SSA triangles, circumcircle radii, and 3D ground–elevation surveying problems.',
    practiceQuestions: [
      {
        question: 'In ΔXYZ, x = 8√2 cm and ∠X = 45°. Find the circumradius R of ΔXYZ.',
        answer: '8 cm',
        explanation: '2R = (8√2) / (1/√2) = 16 ⇒ R = 8 cm.'
      },
      {
        question: 'Tower OT has height 15 m. From point P, elevation of T is 45°. How far is P from base O?',
        answer: '15 m',
        explanation: 'OP = 15 / tan 45° = 15 m.'
      },
      {
        question: 'In ΔABC, b = 10, A = 30°, so b sin A = 5. For what range of side a do TWO distinct triangles exist?',
        answer: '5 < a < 10',
        explanation: 'Two SSA triangles form strictly when b sin A < a < b.'
      },
      {
        question: 'A cyclic quad PQRS has PQ = 4, QR = 5, RS = 6, SP = 7. Which pair of opposite angles is supplementary?',
        answer: '∠P + ∠R = 180° and ∠Q + ∠S = 180°.'
      },
      {
        question: 'If ground distance OA = 2h and OB = h meet at 60° at O, express AB in terms of h.',
        answer: 'h√3',
        explanation: 'AB² = (2h)² + h² − 2(2h)(h)cos 60° = 4h² + h² − 2h² = 3h² ⇒ AB = h√3.'
      },
      {
        question: 'Why does Cosine Rule in two opposite triangles of a cyclic quad allow solving ∠Q without knowing the diagonal?',
        answer: 'Because cos(180° − Q) = −cos Q lets you equate the two diagonal-squared formulas and solve for cos Q directly.'
      }
    ]
  }
];
