import type { LessonTopic } from '../../types';

export const MATH_SS3_T2B_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-mathematics-t2-s2',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 13,
    title: 'Maxima, Minima & Rate of Change',
    summary:
      'Stationary points, first- and second-derivative tests for maxima, minima and inflexion points, applied optimization, and connected rates of change.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Every factory wants to minimize tin needed to enclose a 1-litre can, every farmer wants the widest rectangular pen from 100 m of fencing, and every physicist tracks how fast an inflating balloon’s volume grows relative to its radius. These real-world problems are solved directly by setting dy/dx = 0 and using connected rates of change.',
    definitions: [
      {
        term: 'Stationary (Turning) Point',
        meaning: 'A point on y = f(x) where the curve flattens horizontally: dy/dx = 0.',
      },
      {
        term: 'Local Maximum',
        meaning: 'A peak where dy/dx = 0 and changes from + to −, OR where second derivative d²y/dx² < 0.',
      },
      {
        term: 'Local Minimum',
        meaning: 'A trough where dy/dx = 0 and changes from − to +, OR where second derivative d²y/dx² > 0.',
      },
      {
        term: 'Point of Inflexion',
        meaning: 'A stationary point where dy/dx = 0 and keeps the same sign on both sides (or d²y/dx² = 0 with concavity changing sign).',
      },
      {
        term: 'Connected Rates of Change',
        meaning: 'Chain-rule rate formula linking two changing rates through geometry: dV/dt = (dV/dr) × (dr/dt).',
      },
    ],
    formulas: [
      {
        label: 'Second Derivative Classification Test',
        expression: 'At dy/dx = 0:  d²y/dx² < 0 ⇒ Maximum  |  d²y/dx² > 0 ⇒ Minimum',
        notes: 'If d²y/dx² = 0, MUST check sign change of dy/dx slightly left & right of x₀!',
      },
      {
        label: 'Connected Rates Chain Rule',
        expression: 'dy/dt = (dy/dx) × (dx/dt)',
        notes: 'Let units guide you: (cm³/s) = (cm³/cm) × (cm/s).',
      },
      {
        label: 'Kinematics Calculus Bridge',
        expression: 'v = ds/dt   and   a = dv/dt = d²s/dt²',
        notes: 'Particle is instantaneously at rest when velocity v = 0.',
      },
    ],
    sections: [
      {
        heading: 'Finding & Classifying Turning Points and Applied Optimization',
        paragraphs: [
          'Three clean steps find all turning points of y = 2x³ − 3x² − 12x + 5: (1) Set dy/dx = 6x² − 6x − 12 = 0 ⇒ x² − x − 2 = 0 ⇒ x = 2 or x = −1. (2) Find matching y-values: at x = 2, y = −15; at x = −1, y = 12. (3) Compute d²y/dx² = 12x − 6: at x = 2, d²y/dx² = 18 > 0 (Minimum (2, −15)); at x = −1, d²y/dx² = −18 < 0 (Maximum (−1, 12)).',
          'In word optimization (e.g., open box or perimeter-area fences), first use the fixed constraint (perimeter = 100 m) to express ONE variable in terms of the other, write the target quantity A(x) solely in x, then solve dA/dx = 0.',
        ],
      },
      {
        heading: 'Connected Rates of Change & Small Incremental Changes',
        paragraphs: [
          'If a spherical balloon is inflated at 40 cm³/s (dV/dt = 40), how fast is its radius r growing when r = 5 cm? Write V = (4/3)πr³, differentiate w.r.t. r: dV/dr = 4πr². Then dV/dt = (dV/dr)(dr/dt) ⇒ 40 = 4π(5²)(dr/dt) ⇒ dr/dt = 40/(100π) = 2/(5π) cm/s.',
          'For small changes δx near x, δy ≈ (dy/dx) × δx estimates measurement impact quickly (linear approximation).',
        ],
      },
    ],
    typesList: [
      {
        name: 'Pure Curve Turning Points',
        description: 'Solving dy/dx = 0 and testing concavity via d²y/dx².',
        example: 'y = x² − 6x + 2 has minimum at (3, −7).',
      },
      {
        name: 'Geometric Optimization',
        description: 'Eliminating second variable using perimeter/volume constraint before differentiating.',
        example: 'Max area of 20 m wire rectangle occurs as a 5 m × 5 m square.',
      },
      {
        name: 'Related Time Rates',
        description: 'Water level rising in a tank or shadow lengthening.',
        example: 'dh/dt = (dh/dV)(dV/dt).',
      },
    ],
    characteristics: [
      'Maximum corresponds to NEGATIVE second derivative (concave down ∩); Minimum corresponds to POSITIVE d²y/dx² (concave up ∪)',
      'Always answer BOTH coordinates (x, y) if asked for the "turning point" rather than just x',
      'For open-top vs closed boxes/cans, check carefully which faces appear in Surface Area',
      'Never conclude "inflexion" solely from d²y/dx² = 0 without checking sign change (e.g. y = x⁴ has a minimum at x = 0!)',
    ],
    advantages: [
      'Solves industrial cost-minimization and volume-maximization algebraically',
      'Second-derivative test avoids clumsy sign tables in 95% of WAEC polynomials',
      'Kinematics acceleration/velocity links verify answers physically',
    ],
    disadvantages: [
      'Reversing the sign rule (thinking d²y/dx² > 0 means maximum because "positive = big")',
      'Differentiating a surface area containing both r and h without substituting h(r) first',
      'Stopping after finding x instead of answering the actual minimum/maximum VALUE asked',
    ],
    table: {
      title: 'Stationary Point Classification Matrix',
      headers: ['Point Type', 'dy/dx', 'd²y/dx²', 'Slope Left → Right'],
      rows: [
        ['Maximum', '0', '< 0 (Negative)', '+ → 0 → −'],
        ['Minimum', '0', '> 0 (Positive)', '− → 0 → +'],
        ['Inflexion (Stationary)', '0', '0 (sign changes)', '+ → 0 → + or − → 0 → −'],
      ],
    },
    diagram: {
      title: 'Curve Concavity & Stationary Points',
      ascii: `      Max (-1, 12)        dy/dx = 0, d²y/dx² < 0 (∩)
         ●
        / \\         + slope before, - slope after
       /   \\
            \\     /
             \\   /        dy/dx = 0, d²y/dx² > 0 (∪)
              ●
         Min (2, -15)`,
      description: 'Slope changes + to − across a maximum peak and − to + across a minimum valley.',
    },
    workedExamples: [
      {
        problem: 'A farmer has 80 m of fencing to enclose a rectangular plot bordered on one side by a straight river wall (needing no fence). Find the maximum possible area.',
        steps: [
          'Let width perpendicular to river be x m (two sides) and parallel length be y m: 2x + y = 80 ⇒ y = 80 − 2x.',
          'Area A(x) = x·y = x(80 − 2x) = 80x − 2x².',
          'Set dA/dx = 80 − 4x = 0 ⇒ x = 20 m.',
          'Check d²A/dx² = −4 < 0 (confirms Maximum!).',
          'Corresponding length y = 80 − 40 = 40 m; Max Area = 20 × 40 = 800 m².',
        ],
        answer: '800 m² (dimensions 20 m × 40 m)',
      },
      {
        problem: 'The area of a circular oil slick grows at 12π cm²/s. Find the rate of increase of its radius when r = 3 cm.',
        steps: [
          'A = πr² ⇒ dA/dr = 2πr.',
          'Use chain rule: dA/dt = (dA/dr) × (dr/dt) ⇒ 12π = 2π(3) × (dr/dt).',
          '12π = 6π (dr/dt) ⇒ dr/dt = 2 cm/s.',
        ],
        answer: '2 cm/s',
      },
    ],
    keyPoints: [
      'Stationary points occur strictly where dy/dx = 0',
      'd²y/dx² < 0 indicates a Maximum; d²y/dx² > 0 indicates a Minimum',
      'Eliminate extra variables using constraints BEFORE differentiating optimization equations',
      'Connected rates chain rule: dV/dt = (dV/dr)(dr/dt)',
      'Instantaneous rest in kinematics means velocity v = ds/dt = 0',
    ],
    topicSummary:
      'Setting first derivatives to zero and testing concavity via second derivatives solves stationary-point curves, optimization design, kinematics, and related rates.',
    practiceQuestions: [
      {
        question: 'Find the minimum value of y = x² − 8x + 21.',
        answer: '5 (at x = 4)',
        explanation: 'dy/dx = 2x − 8 = 0 ⇒ x = 4; d²y/dx² = 2 > 0; y_min = 16 − 32 + 21 = 5.',
      },
      {
        question: 'Find the turning points of y = x³ − 3x + 4 and identify which is minimum.',
        answer: '(−1, 6) max and (1, 2) min',
        explanation: '3x² − 3 = 0 ⇒ x = ±1; d²y/dx² = 6x is +6 (>0) at x = 1 ⇒ (1, 2) is minimum.',
      },
      {
        question: 'A square’s side increases at 0.5 cm/s. Find the rate of area increase when side = 6 cm.',
        answer: '6 cm²/s',
        explanation: 'A = x² ⇒ dA/dx = 2x; dA/dt = 2(6)(0.5) = 6 cm²/s.',
      },
      {
        question: 'Divide 24 into two positive numbers whose product is a maximum.',
        answer: '12 and 12',
        explanation: 'P = x(24 − x) = 24x − x² ⇒ dP/dx = 24 − 2x = 0 ⇒ x = 12, y = 12.',
      },
      {
        question: 'A particle moves s = t³ − 6t² + 9t metres. Find time(s) when velocity is zero.',
        answer: 't = 1 s and t = 3 s',
        explanation: 'v = ds/dt = 3t² − 12t + 9 = 0 ⇒ t² − 4t + 3 = 0 ⇒ (t−1)(t−3) = 0.',
      },
      {
        question: 'Using δy ≈ (dy/dx)δx, approximate √(25.2) − √25.',
        answer: '0.02',
        explanation: 'y = √x, dy/dx = 1/(2√x) = 1/10 at x = 25; δy ≈ 0.1 × 0.2 = 0.02.',
      },
    ],
  },
  {
    id: 'ss3-mathematics-t2-s3',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 14,
    title: 'Integration & Area Under Curves',
    summary:
      'Areas above and below the x-axis, areas bounded between two curves, volumes of solids of revolution around axes, and trapezium rule numerical estimation.',
    readMinutes: 18,
    notes: [],
    introduction:
      'When civil engineers cut a parabolic road embankment or a machinist lathes a curved brass nozzle, exact area and volume depend on definite integration. Understanding how curves behave above vs below the x-axis—and how intersecting curves bound regions—turns shaded WAEC diagrams into exact integrals.',
    definitions: [
      {
        term: 'Signed vs Geometric Area',
        meaning: 'Regions ABOVE the x-axis integrate positively; regions BELOW integrate negatively—total geometric area splits at x-intercepts and takes absolute values.',
      },
      {
        term: 'Area Between Two Curves',
        meaning: '∫ₐᵇ (y_upper − y_lower) dx between intersection points x = a and x = b.',
      },
      {
        term: 'Volume of Revolution (about x-axis)',
        meaning: 'Solid spun 360° around the x-axis from x = a to x = b: V = π ∫ₐᵇ y² dx.',
      },
      {
        term: 'Volume of Revolution (about y-axis)',
        meaning: 'Solid spun 360° around the y-axis from y = c to y = d: V = π ∫_cᵈ x² dy.',
      },
      {
        term: 'Trapezium Rule',
        meaning: 'Approximating ∫ₐᵇ y dx using n equal strips of width h = (b−a)/n: Area ≈ (h/2)[y₀ + 2(y₁ + ... + yₙ₋₁) + yₙ].',
      },
    ],
    formulas: [
      {
        label: 'Area Between Upper & Lower Curves',
        expression: 'Area = ∫ₐᵇ [f(x) − g(x)] dx',
        notes: 'Find limits a, b first by solving f(x) = g(x)!',
      },
      {
        label: 'Volume Around x-axis',
        expression: 'V_x = π ∫ₐᵇ y² dx',
        notes: 'Remember to SQUARE y and multiply by π!',
      },
      {
        label: 'Trapezium Numerical Rule',
        expression: 'Area ≈ (h / 2) [ First + Last + 2 × (Rest of Ordinates) ]',
        notes: 'n strips require (n + 1) ordinates y₀, y₁, ..., yₙ.',
      },
    ],
    sections: [
      {
        heading: 'Splitting Integrals Across x-Intercepts & Curve Intersections',
        paragraphs: [
          'If you evaluate ∫₀² (x² − 1) dx directly as one piece, you get [x³/3 − x]₀² = (8/3 − 2) − 0 = +2/3, which is NET signed area (negative below axis cancels part of positive above axis!). For TOTAL enclosed area between x = 0 and x = 2, first find where curve crosses x-axis: x² − 1 = 0 ⇒ x = 1. Integrate [0, 1] (take |−2/3| = 2/3) PLUS [1, 2] (4/3) = 2 square units.',
          'Between two curves (e.g., line y = x + 2 and parabola y = x²), set x² = x + 2 ⇒ x² − x − 2 = 0 ⇒ x = −1, 2. Since the line lies above the parabola on [−1, 2], Area = ∫₋₁² [(x + 2) − x²] dx.',
        ],
      },
      {
        heading: 'Solids of Revolution & Trapezium Rule',
        paragraphs: [
          'Rotating y = x + 1 from x = 0 to x = 2 about the x-axis sweeps a frustum of a cone: V = π ∫₀² (x + 1)² dx = π [(x+1)³/3]₀² = π(27/3 − 1/3) = (26/3)π cubic units.',
          'For curves too complex for elementary integration (like √(1 + x³)), divide [a, b] into n equal intervals h = (b − a)/n and apply (h/2)[y₀ + yₙ + 2(y₁ + ... + yₙ₋₁)]. Concave-up curves give slight overestimates; concave-down give underestimates.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Single Curve Above x-axis',
        description: 'Direct definite integral ∫ₐᵇ y dx.',
        example: '∫₀³ x² dx = 9.',
      },
      {
        name: 'Area Bounded by Two Curves',
        description: 'Subtract lower function from upper function between intersection limits.',
        example: '∫₋₁² (x + 2 − x²) dx = 9/2.',
      },
      {
        name: 'Disk Volume of Revolution',
        description: 'Sums cylindrical disks πy² dx along axis of spin.',
        example: 'Spinning y = r from 0 to h gives V = πr²h (cylinder!).',
      },
    ],
    characteristics: [
      'Always sketch or test a midpoint to confirm which curve is on TOP before subtracting',
      'Total geometric area splits at every x-axis crossing and adds positive magnitudes',
      'Volume of revolution ALWAYS squares the radius function (y² dx or x² dy) and multiplies by π',
      'Trapezium rule strip count n is 1 LESS than the number of tabulated y-values',
    ],
    advantages: [
      'Definite integration handles curved boundaries impossible for triangle/circle formulas',
      'Intersection-point limits require no visual guessing of region widths',
      'Trapezium rule evaluates experimental table data cleanly without needing an algebraic formula',
    ],
    disadvantages: [
      'Integrating across an x-intercept blindly when asked for "total shaded area"',
      'Forgetting π or forgetting to square y in V = π ∫ y² dx',
      'Using number of ordinates instead of number of strips n when finding h = (b − a)/n',
    ],
    table: {
      title: 'Geometric Integral Applications',
      headers: ['Target Quantity', 'Axis / Bounds', 'Exact Integral'],
      rows: [
        ['Area under y = f(x) ≥ 0', 'x = a to b', '∫ₐᵇ f(x) dx'],
        ['Area between f(x) ≥ g(x)', 'Intersections a, b', '∫ₐᵇ (f(x) − g(x)) dx'],
        ['Volume spun about x-axis', 'x = a to b', 'π ∫ₐᵇ y² dx'],
        ['Volume spun about y-axis', 'y = c to d', 'π ∫_cᵈ x² dy'],
      ],
    },
    diagram: {
      title: 'Area Between Upper Curve & Lower Parabola',
      ascii: `      y ^     /  y = x + 2 (upper)
        |   ●───────────────● (2, 4)
        |  / \\     Area    /
  (-1,1)●/     \\_________/   y = x² (lower)
    ────┴───────┴───────────► x
       -1       0        2`,
      description: 'Between intersection points x = −1 and x = 2, integrating (upper − lower) gives exact enclosed area.',
    },
    workedExamples: [
      {
        problem: 'Find the area enclosed between the curve y = x² and the line y = x + 2.',
        steps: [
          'Find intersections: x² = x + 2 ⇒ x² − x − 2 = 0 ⇒ (x − 2)(x + 1) = 0 ⇒ x = −1, 2.',
          'Test midpoint x = 0: line = 2, parabola = 0 ⇒ line is UPPER curve.',
          'Area = ∫₋₁² (x + 2 − x²) dx = [½x² + 2x − ⅓x³]₋₁².',
          'At x = 2: 2 + 4 − 8/3 = 10/3. At x = −1: ½ − 2 + ⅓ = −7/6.',
          'Area = 10/3 − (−7/6) = 20/6 + 7/6 = 27/6 = 9/2 = 4.5 sq. units.',
        ],
        answer: '4.5 square units (9/2)',
      },
      {
        problem: 'The region bounded by y = √x, the x-axis, x = 1, and x = 4 is rotated 360° about the x-axis. Find the volume formed in terms of π.',
        steps: [
          'Apply V = π ∫₁⁴ y² dx with y = √x ⇒ y² = x.',
          'V = π ∫₁⁴ x dx = π [½x²]₁⁴.',
          'V = π (½(16) − ½(1)) = π(8 − 0.5) = 7.5π (or 15π/2) cubic units.',
        ],
        answer: '7.5π cubic units',
      },
    ],
    keyPoints: [
      'Take absolute values separately for portions above and below the x-axis',
      'For area between two curves, solve f(x) = g(x) to find exact limits a and b',
      'Volume around x-axis: V = π ∫ y² dx (square y, multiply by π)',
      'Trapezium rule uses h = (b − a)/n and (h/2)[y₀ + yₙ + 2(middle sum)]',
      'Always label units as "square units" for area and "cubic units" for volume',
    ],
    topicSummary:
      'Definite integrals compute signed and enclosed areas between curves, volumes of solids of revolution, and trapezium-rule approximations.',
    practiceQuestions: [
      {
        question: 'Find the area bounded by y = 3x², the x-axis, and lines x = 1 and x = 3.',
        answer: '26 sq. units',
        explanation: '∫₁³ 3x² dx = [x³]₁³ = 27 − 1 = 26.',
      },
      {
        question: 'Find the total geometric area between y = x − 2, the x-axis, x = 0, and x = 4.',
        answer: '4 sq. units',
        explanation: 'Crosses x-axis at x = 2: |∫₀² (x−2)dx| + ∫₂⁴ (x−2)dx = |−2| + 2 = 4.',
      },
      {
        question: 'The line y = 2x from x = 0 to x = 3 is rotated around the x-axis. Find the volume.',
        answer: '36π cubic units',
        explanation: 'V = π ∫₀³ (2x)² dx = π ∫₀³ 4x² dx = π [(4/3)x³]₀³ = 36π.',
      },
      {
        question: 'Find the area enclosed by y = 4x − x² and the x-axis.',
        answer: '32/3 sq. units',
        explanation: 'Intercepts x = 0, 4: [2x² − x³/3]₀⁴ = 32 − 64/3 = 32/3.',
      },
      {
        question: 'Using 4 strips on [0, 4] with y values 1, 2, 4, 7, 11, estimate ∫₀⁴ y dx by the trapezium rule.',
        answer: '19',
        explanation: 'h = 1; Area ≈ ½[1 + 11 + 2(2 + 4 + 7)] = ½[12 + 26] = 19.',
      },
      {
        question: 'Find the x-limits where y = x² and y = 2x intersect.',
        answer: 'x = 0 and x = 2',
        explanation: 'x² = 2x ⇒ x(x − 2) = 0 ⇒ x = 0, 2.',
      },
    ],
  },
  {
    id: 'ss3-mathematics-t2-s4',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 15,
    title: 'Vectors, Geometry & Translations',
    summary:
      'Column and i,j vectors, magnitude and direction angle, unit vectors, position vectors, midpoint/ratio vector proofs, and plane translations.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Wind pushing an aircraft, forces acting on a crane boom, and computer sprites sliding across a 2D map all combine BOTH magnitude (size) and direction. Vectors replace tedious compass scale drawings with crisp column arithmetic and elegant geometric proofs of collinearity and midpoint properties.',
    definitions: [
      {
        term: 'Vector vs Scalar',
        meaning: 'A vector possesses both magnitude and direction (displacement, velocity, force); a scalar has magnitude only (mass, speed, distance).',
      },
      {
        term: 'Position Vector (OP = p)',
        meaning: 'Vector from the fixed origin O to point P(x, y), written (x, y)ᵀ or xi + yj.',
      },
      {
        term: 'Displacement Vector AB',
        meaning: 'Head minus tail rule: AB = OB − OA = b − a.',
      },
      {
        term: 'Magnitude & Unit Vector',
        meaning: 'Magnitude |v| = √(x² + y²); unit vector in the same direction is v̂ = v / |v| (length 1).',
      },
      {
        term: 'Parallel & Collinear Vectors',
        meaning: 'Vectors u and v are parallel iff u = kv (k ≠ 0); points A, B, C are collinear iff AB = k·BC (sharing point B).',
      },
    ],
    formulas: [
      {
        label: 'Head-Minus-Tail Vector',
        expression: 'AB = OB − OA = (x_B − x_A)i + (y_B − y_A)j',
        notes: 'Always Destination (B) MINUS Origin (A)!',
      },
      {
        label: 'Magnitude & Bearing/Direction',
        expression: '|v| = √(x² + y²)   |   tan α = |y / x|',
        notes: 'Sketch quadrant to convert acute angle α into standard direction or 3-digit bearing.',
      },
      {
        label: 'Scalar (Dot) Product & Angle',
        expression: 'a · b = x₁x₂ + y₁y₂ = |a||b| cos θ',
        notes: 'Two non-zero vectors are perpendicular iff a · b = 0!',
      },
    ],
    sections: [
      {
        heading: 'Vector Algebra, Unit Vectors and Dot Product Orthogonality',
        paragraphs: [
          'Adding/subtracting column vectors works component-by-component: (3, −2)ᵀ + 2(−1, 4)ᵀ = (3 − 2, −2 + 8)ᵀ = (1, 6)ᵀ. A vector of length 15 in the direction of u = (3, 4)ᵀ first shrinks u to a unit vector û = (1/5)(3, 4)ᵀ, then scales by 15 ⇒ (9, 12)ᵀ.',
          'To test perpendicularity quickly without trigonometry, compute dot product a·b = x₁x₂ + y₁y₂. Thus a = 4i − 3j and b = 6i + 8j satisfy 4(6) + (−3)(8) = 24 − 24 = 0, proving they meet at exactly 90°.',
        ],
      },
      {
        heading: 'Geometric Vector Proofs & Plane Translations',
        paragraphs: [
          'In triangle OAB where OA = a, OB = b, and M is the midpoint of AB, OM = a + ½AB = a + ½(b − a) = ½(a + b). Showing two vectors in a quadrilateral satisfy PQ = ½AC and SR = ½AC simultaneously proves PQRS is a parallelogram!',
          'A plane translation T = (h, k)ᵀ shifts every point P(x, y) to P′(x + h, y + k). Unlike rotations or reflections, translations preserve size, shape, and orientation cleanly.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Zero Vector (0)',
        description: 'Zero magnitude and arbitrary direction; returned when a closed triangle loop sums AB + BC + CA = 0.',
        example: 'Round-trip displacement equals 0.',
      },
      {
        name: 'Unit Basis Vectors (i, j)',
        description: 'Orthogonal unit steps along +x (1,0)ᵀ and +y (0,1)ᵀ.',
        example: '−5i + 2j = (−5, 2)ᵀ.',
      },
      {
        name: 'Resultant Vector',
        description: 'Single vector sum of concurrent forces or sequential journeys.',
        example: 'R = F₁ + F₂.',
      },
    ],
    characteristics: [
      'AB = −BA (reversing arrow reverses signs)',
      'Triangle Law: AB + BC = AC whenever intermediate letter B matches',
      'Equal column vectors represent identical length and parallel direction regardless of starting point',
      'a · b = 0 for non-zero vectors proves perpendicularity',
    ],
    advantages: [
      'Replaces complicated coordinate equations with direct position-vector arithmetic',
      'Head-minus-tail (OB − OA) gives exact displacement without plotting graph paper',
      'Dot product detects right angles in two lines of multiplication',
    ],
    disadvantages: [
      'Computing AB as OA − OB instead of OB − OA (points the wrong way!)',
      'Ignoring minus signs when squaring components inside |v| = √(x² + (−y)²)',
      'Confusing column vector (3, −2)ᵀ with fraction 3/(−2)',
    ],
    table: {
      title: 'Core Vector Operations',
      headers: ['Task', 'Formula', 'Output Type'],
      rows: [
        ['Vector A to B', 'OB − OA', 'Column vector'],
        ['Magnitude |v|', '√(x² + y²)', 'Non-negative scalar'],
        ['Unit Vector v̂', 'v / |v|', 'Vector of length 1'],
        ['Dot Product a·b', 'x₁x₂ + y₁y₂', 'Scalar (0 ⇒ 90°)'],
      ],
    },
    diagram: {
      title: 'Triangle Law & Position Vector Subtraction',
      ascii: `         B
        / ^
       /  │ AB = b − a
    b /   │
     /    │
    O─────► A
       a        (OA + AB = OB  ==>  AB = OB − OA)`,
      description: 'Travelling from O to A then A to B equals moving directly from O to B.',
    },
    workedExamples: [
      {
        problem: 'Given P(2, −1) and Q(8, 7), find (a) vector PQ, (b) magnitude |PQ|, and (c) the unit vector in the direction of PQ.',
        steps: [
          '(a) PQ = OQ − OP = (8 − 2, 7 − (−1))ᵀ = (6, 8)ᵀ = 6i + 8j.',
          '(b) |PQ| = √(6² + 8²) = √(36 + 64) = √100 = 10.',
          '(c) Unit vector = PQ / |PQ| = (1/10)(6i + 8j) = 0.6i + 0.8j (or 3/5 i + 4/5 j).',
        ],
        answer: '(a) 6i + 8j   (b) 10   (c) (3/5)i + (4/5)j',
      },
      {
        problem: 'Find k if vectors u = 3i + kj and v = 4i − 6j are perpendicular.',
        steps: [
          'For perpendicular non-zero vectors, u · v = 0.',
          '(3)(4) + (k)(−6) = 0 ⇒ 12 − 6k = 0 ⇒ k = 2.',
        ],
        answer: 'k = 2',
      },
    ],
    keyPoints: [
      'AB = OB − OA (Destination minus Origin)',
      'Triangle law: XY + YZ = XZ',
      'Unit vector = vector divided by its magnitude √(x² + y²)',
      'Vectors u and v are parallel if u = kv, and perpendicular if u·v = 0',
      'Translation by (h, k)ᵀ adds (h, k) directly to every point’s coordinates',
    ],
    topicSummary:
      'Vector algebra combines column arithmetic, unit scaling, dot-product orthogonality, and position-vector ratios to solve plane geometry and translations.',
    practiceQuestions: [
      {
        question: 'If a = (4, −3)ᵀ and b = (−1, 5)ᵀ, find 2a − b.',
        answer: '(9, −11)ᵀ',
        explanation: '(8, −6)ᵀ − (−1, 5)ᵀ = (9, −11)ᵀ.',
      },
      {
        question: 'Find the magnitude of v = −5i + 12j.',
        answer: '13',
        explanation: '√((−5)² + 12²) = √(25 + 144) = √169 = 13.',
      },
      {
        question: 'Point A(1, 4) undergoes translation T = (−3, 2)ᵀ. Find image A′.',
        answer: '(−2, 6)',
        explanation: '(1 − 3, 4 + 2) = (−2, 6).',
      },
      {
        question: 'Simplify AB + BC − DC in a single closed expression.',
        answer: 'AD',
        explanation: 'AB + BC = AC; AC − DC = AC + CD = AD.',
      },
      {
        question: 'Find p if (p, 6)ᵀ is parallel to (2, −3)ᵀ.',
        answer: 'p = −4',
        explanation: 'Scale factor k = 6/(−3) = −2, so p = −2 × 2 = −4.',
      },
      {
        question: 'A and B have position vectors 2i − j and 6i + 7j. Find position vector of midpoint M of AB.',
        answer: '4i + 3j',
        explanation: '½[(2i−j) + (6i+7j)] = ½(8i + 6j) = 4i + 3j.',
      },
    ],
  },
  {
    id: 'ss3-mathematics-t2-s5',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 16,
    title: 'Probability & Statistics Synthesis',
    summary:
      'Grouped frequency mean/variance/standard deviation, ogives and percentiles, conditional probability trees, and independent vs mutually exclusive events.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Paper II Section B of WAEC virtually always includes either a grouped-data histogram/cumulative-frequency ogive question or a compound probability tree without replacement. Unifying measures of spread (standard deviation) with probability trees prepares you for every statistical and random-event scenario.',
    definitions: [
      {
        term: 'Cumulative Frequency Curve (Ogive)',
        meaning: 'Smooth S-shaped curve plotting cumulative frequency against UPPER class boundaries to estimate median (Q₂), quartiles (Q₁, Q₃), and percentiles.',
      },
      {
        term: 'Semi-Interquartile Range',
        meaning: 'Half the spread of the middle 50% of data: ½(Q₃ − Q₁).',
      },
      {
        term: 'Variance (σ²) & Standard Deviation (σ)',
        meaning: 'Mean squared deviation from the mean: σ² = [Σf(x − x̄)²]/Σf = (Σfx²/Σf) − x̄², and σ = √σ².',
      },
      {
        term: 'Mutually Exclusive vs Independent Events',
        meaning: 'Mutually exclusive events cannot happen together (P(A∩B) = 0, so P(A∪B) = P(A)+P(B)); Independent events satisfy P(A∩B) = P(A)·P(B).',
      },
      {
        term: 'Conditional Probability P(A|B)',
        meaning: 'Probability of A given B has occurred: P(A ∩ B) / P(B); governs "without replacement" tree branches.',
      },
    ],
    formulas: [
      {
        label: 'Grouped Standard Deviation Shortcut',
        expression: 'σ = √[ (Σfx² / Σf) − x̄² ]',
        notes: 'Usually much faster than subtracting decimal x̄ from every midpoint!',
      },
      {
        label: 'General Addition Law',
        expression: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
        notes: 'Subtract intersection so double-counted overlap is removed.',
      },
      {
        label: 'Complementary At-Least-One Rule',
        expression: 'P(At least one) = 1 − P(None)',
        notes: 'Saves 3–4 separate branch additions in WAEC probability!',
      },
    ],
    sections: [
      {
        heading: 'Ogive Plotting, Quartiles & Histogram Frequency Density',
        paragraphs: [
          'Always plot Cumulative Frequency against UPPER CLASS BOUNDARIES (not midpoints, and not integer class limits!). For classes 1–5, 6–10, 11–15, upper boundaries are 5.5, 10.5, 15.5, starting from cumulative frequency 0 at lower boundary 0.5.',
          'Read Median Q₂ at N/2, Lower Quartile Q₁ at N/4, Upper Quartile Q₃ at 3N/4. Meanwhile, if a histogram has UNEQUAL class widths, vertical bar height MUST equal Frequency Density = Frequency ÷ Class Width, not raw frequency.',
        ],
      },
      {
        heading: 'Tree Diagrams Without Replacement & Conditional Branches',
        paragraphs: [
          'Suppose a bag holds 5 Red and 3 Blue balls, and two are drawn WITHOUT replacement. Branch 1 gives P(R₁) = 5/8, P(B₁) = 3/8. After removing one ball, denominator shrinks to 7! If Red was drawn first, Branch 2 has P(R₂|R₁) = 4/7 and P(B₂|R₁) = 3/7.',
          'Multiply along a path for AND; add distinct winning paths for OR. To find P(same colour), add P(RR) + P(BB) = (5/8)(4/7) + (3/8)(2/7) = 20/56 + 6/56 = 26/56 = 13/28.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Ogive (Cumulative Frequency)',
        description: 'Plots ≤ upper boundaries to find Q₁, Q₂, Q₃, and pass percentages.',
        example: 'Median reads across at N/2 on vertical axis.',
      },
      {
        name: 'Grouped Dispersion Table',
        description: 'Columns: Class, x (mid), f, fx, fx² to compute x̄ and σ cleanly.',
        example: 'σ² = (Σfx²/Σf) − x̄².',
      },
      {
        name: 'Without-Replacement Tree',
        description: 'Both numerator (for same colour) and total denominator drop by 1 after first draw.',
        example: 'P(different colours) = 1 − P(same colour).',
      },
    ],
    characteristics: [
      'Sum of probabilities on branches leaving ANY single node must equal 1',
      'Standard deviation σ ≥ 0 always; σ = 0 iff every value in the dataset is identical',
      'Adding constant k to every score increases mean by k but leaves standard deviation UNCHANGED',
      'Multiplying every score by k scales both mean and standard deviation by |k|',
    ],
    advantages: [
      'Shortcut σ = √[(Σfx²/Σf) − x̄²] avoids decimal subtraction errors',
      '1 − P(None) collapses multi-branch "at least one" problems into one product',
      'Frequency density ensures unequal-width histograms depict area accurately',
    ],
    disadvantages: [
      'Plotting ogive against class midpoints instead of upper class boundaries',
      'Leaving denominator as 8 instead of 7 on second draw "without replacement"',
      'Thinking mutually exclusive events are independent (opposite: if P(A), P(B) > 0, mutually exclusive implies P(A∩B)=0 ≠ P(A)P(B)!)',
    ],
    table: {
      title: 'Statistics Plots & Coordinates Rules',
      headers: ['Graph Type', 'Horizontal Axis', 'Vertical Axis'],
      rows: [
        ['Histogram (Equal widths)', 'Class Boundaries', 'Frequency'],
        ['Histogram (Unequal widths)', 'Class Boundaries', 'Freq ÷ Class Width'],
        ['Frequency Polygon', 'Class Midpoints', 'Frequency'],
        ['Ogive (Cum. Freq.)', 'Upper Class Boundaries', 'Cumulative Frequency'],
      ],
    },
    diagram: {
      title: 'Probability Tree (5 Red, 3 Blue — No Replacement)',
      ascii: `              4/7 R  ──► RR = (5/8)(4/7) = 20/56
        5/8 R ┤
       /      3/7 B  ──► RB = (5/8)(3/7) = 15/56
  Start
       \\      5/7 R  ──► BR = (3/8)(5/7) = 15/56
        3/8 B ┤
              2/7 B  ──► BB = (3/8)(2/7) =  6/56  (Total = 56/56 = 1)`,
      description: 'Every pair of child branches sums to 1, and all leaf outcomes sum to 1.',
    },
    workedExamples: [
      {
        problem: 'For the scores 2, 4, 6, 8, 10, find the mean and standard deviation.',
        steps: [
          'Mean x̄ = (2 + 4 + 6 + 8 + 10) / 5 = 30 / 5 = 6.',
          'Deviations (x − 6): −4, −2, 0, +2, +4; squared: 16, 4, 0, 4, 16 (Sum = 40).',
          'Variance σ² = 40 / 5 = 8.',
          'Standard deviation σ = √8 = 2√2 ≈ 2.83.',
        ],
        answer: 'Mean = 6, Standard Deviation = √8 ≈ 2.83',
      },
      {
        problem: 'A box contains 4 green and 6 yellow pens. Two pens are picked at random without replacement. Find the probability that at least one is green.',
        steps: [
          'Use complement rule: P(at least 1 green) = 1 − P(both yellow).',
          'P(both yellow) = (6/10) × (5/9) = 30/90 = 1/3.',
          'P(at least 1 green) = 1 − 1/3 = 2/3.',
        ],
        answer: '2/3',
      },
    ],
    keyPoints: [
      'Plot ogives against UPPER class boundaries, starting at 0 on lower boundary of first class',
      'Standard deviation σ = √[(Σfx²/Σf) − x̄²]; shifting data by +k leaves σ unchanged',
      'P(A∪B) = P(A) + P(B) − P(A∩B); independent events satisfy P(A∩B) = P(A)P(B)',
      'Always reduce both remaining count and total by 1 for "without replacement"',
      'Use 1 − P(None) whenever asked for "at least one"',
    ],
    topicSummary:
      'Grouped dispersion (variance, σ, ogive quartiles) and conditional/independent probability trees equip students for every WAEC statistics and probability section.',
    practiceQuestions: [
      {
        question: 'If the variance of a dataset is 12.25, what is its standard deviation?',
        answer: '3.5',
        explanation: 'σ = √12.25 = 3.5.',
      },
      {
        question: 'Every mark in a class test (mean 54, s.d. 8) is increased by 5 bonus marks. Find the new mean and s.d.',
        answer: 'Mean = 59, s.d. = 8',
        explanation: 'Adding a constant shifts mean (+5) but does not alter spread (s.d. stays 8).',
      },
      {
        question: 'In a class of 50 students, Q₁ = 38 and Q₃ = 64. Find the semi-interquartile range.',
        answer: '13',
        explanation: '½(64 − 38) = ½(26) = 13.',
      },
      {
        question: 'Given P(A) = 0.4, P(B) = 0.5, and A, B are independent, find P(A ∪ B).',
        answer: '0.7',
        explanation: 'P(A∩B) = 0.4×0.5 = 0.2; P(A∪B) = 0.4 + 0.5 − 0.2 = 0.7.',
      },
      {
        question: 'The probability a seed germinates is 3/4. Three seeds are planted. Find P(all fail to germinate).',
        answer: '1/64',
        explanation: 'P(fail) = 1/4; (1/4)³ = 1/64.',
      },
      {
        question: 'Find the upper class boundary of the class interval 20 – 29.',
        answer: '29.5',
        explanation: 'Upper boundary sits halfway between 29 and 30 at 29.5.',
      },
    ],
  },
];
