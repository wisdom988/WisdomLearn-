import type { LessonTopic } from '../../types';

export const MATH_SS1_T3A_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-mathematics-t2-s5',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 16,
    title: 'Bearing & Elevation Problems',
    summary:
      'Interpreting three-figure and compass bearings, drawing North-South reference axes, finding back bearings, and solving angles of elevation and depression with right-angled trigonometry.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Pilots landing at Murtala Muhammed Airport, ship captains navigating Lagos Harbour, and civil surveyors laying roads all specify direction clockwise from True North using three-figure bearings. Together with angles of elevation (looking upward) and angles of depression (looking downward), bearing diagrams turn real-world heights, distances, and multi-leg journeys into solvable triangles.',
    definitions: [
      {
        term: 'Three-Figure Bearing',
        meaning:
          'Direction measured clockwise from True North (000°) and always written with three digits from 000° to 360°, e.g., East is 090° and South-West is 225°.'
      },
      {
        term: 'Compass Bearing',
        meaning:
          'Direction measured acutely east or west from either North or South, written as N θ° E, N θ° W, S θ° E, or S θ° W (where 0° < θ < 90°).'
      },
      {
        term: 'Back Bearing (Reverse Bearing)',
        meaning:
          'The bearing of point A from point B when the bearing of B from A is θ: add 180° if θ < 180°, or subtract 180° if θ ≥ 180°.'
      },
      {
        term: 'Angle of Elevation',
        meaning:
          'The acute angle measured upward from the observer’s horizontal line of sight to an elevated object such as a mast or cliff top.'
      },
      {
        term: 'Angle of Depression',
        meaning:
          'The acute angle measured downward from a higher observer’s horizontal line of sight to a lower object; equals the angle of elevation from below by alternate angles.'
      },
      {
        term: 'Cardinal & Intercardinal Points',
        meaning:
          'Primary directions N (000°), E (090°), S (180°), W (270°) and mid-quadrants NE (045°), SE (135°), SW (225°), NW (315°).'
      }
    ],
    formulas: [
      {
        label: 'Back Bearing Rule',
        expression: 'Bearing(A from B) = θ + 180° (if θ < 180°)  |  θ − 180° (if θ ≥ 180°)',
        notes: 'Valid because parallel North lines create alternate/co-interior angles summing to 180°.'
      },
      {
        label: 'Elevation / Depression Trig',
        expression: 'tan θ = Vertical Height (h) / Horizontal Distance (d)',
        notes: 'Use alternate interior angles to place depression angle inside the ground triangle.'
      },
      {
        label: 'Pythagorean & Right-Angle Resultant',
        expression: 'Distance = √(ΔEast² + ΔNorth²)   when two legs meet at 90°',
        notes: 'Check if |θ₂ − θ₁| = 90° or 270° to spot hidden right-angled triangles.'
      }
    ],
    sections: [
      {
        heading: 'Sketching Bearing Diagrams Correctly',
        paragraphs: [
          'Never solve a bearing question purely in your head. At EVERY turning point, draw a fresh vertical North arrow pointing straight up, label 000° at the top, and trace clockwise until you reach the stated angle. When the phrasing says "the bearing of Q from P", stand at P (draw the North line at P) and turn clockwise toward Q.',
          'Parallel North lines drawn at P and Q immediately unlock geometry: alternate interior angles are equal, and co-interior angles sum to 180°. That is why if Q is on a bearing of 065° from P, the West-to-North angle at Q reveals P is on a bearing of 065° + 180° = 245° from Q.'
        ]
      },
      {
        heading: 'Angles of Elevation and Depression in Two-Point Problems',
        paragraphs: [
          'The angle of elevation of tower top T from point A equals the angle of depression of A from T because both horizontal lines of sight are parallel. Never confuse the angle with the VERTICAL tower wall—elevation and depression ALWAYS hug the HORIZONTAL.',
          'When two observers A and B on level ground view the same tower height h at angles α and β, write d₁ = h / tan α and d₂ = h / tan β, then add (if opposite sides of the tower) or subtract (if same side) to match their ground separation.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Three-Figure Navigation Bearing',
        description: 'Clockwise angle 000°–360° from North using leading zeros.',
        example: 'N 35° W equals 360° − 35° = 325°.'
      },
      {
        name: 'Right-Angled Journey Triangle',
        description: 'Two legs differing by 90° solved via Pythagoras and tan⁻¹.',
        example: 'Sail East 12 km (090°) then North 5 km (000°) ⇒ 13 km from start.'
      },
      {
        name: 'Elevation & Depression Tower Problem',
        description: 'Vertical mast/building measured from two horizontal distances.',
        example: 'Looking up at 30° from 40 m away ⇒ height = 40 tan 30° ≈ 23.09 m.'
      }
    ],
    characteristics: [
      'True bearings ALWAYS start at North (000°) and sweep CLOCKWISE',
      'Three-figure notation ALWAYS writes three digits (e.g., 042°, never 42°)',
      'Angle of depression from top = angle of elevation from bottom (alternate angles)',
      'Opposite bearings always differ by exactly 180°'
    ],
    advantages: [
      'Drawing vertical North arrows at every vertex prevents sign and quadrant mistakes',
      'Converting S 40° E to 180° − 40° = 140° unifies compass and three-figure bearings cleanly',
      'Right-angled trigonometry turns heights impossible to climb into fast tangent ratios'
    ],
    disadvantages: [
      'Drawing the angle from East or anticlockwise from North ruins the entire triangle',
      'Placing an angle of depression against the vertical tower wall instead of the horizontal line',
      'Forgetting whether two observers stand on the same side or opposite sides of a flagpole'
    ],
    table: {
      title: 'Compass Bearing ↔ Three-Figure Bearing Conversion Guide',
      headers: ['Compass Quadrant', 'Formula from θ', 'Compass Example', 'Three-Figure Bearing'],
      rows: [
        ['N θ° E (1st Quad)', 'θ', 'N 38° E', '038°'],
        ['S θ° E (2nd Quad)', '180° − θ', 'S 52° E', '128°'],
        ['S θ° W (3rd Quad)', '180° + θ', 'S 25° W', '205°'],
        ['N θ° W (4th Quad)', '360° − θ', 'N 40° W', '320°']
      ]
    },
    diagram: {
      title: 'Three-Figure Bearing vs Elevation/Depression Geometry',
      ascii: `  Bearing of B from A = 060°      Tower T (angle of depression = θ)
        N                                 +-----------------> Horizontal
        |  60°                           /| \\ θ (alternate!)
        | / B                           / |
        A/                       Tower h /  |
         \\                              / θ |  (elevation = θ)
    Back bearing of A from B = 240°    A----+------------------ Ground`,
      description: 'At A, North is 000° clockwise to B; alternate angles link depression at T with elevation at A.'
    },
    workedExamples: [
      {
        problem: 'A boat sails 15 km on a bearing of 050° from port P to buoy Q, then 20 km on a bearing of 140° from Q to island R. Calculate (a) the distance PR and (b) the bearing of R from P to the nearest degree.',
        steps: [
          'Draw North at P and trace 050° clockwise to Q. Back bearing of P from Q = 050° + 180° = 230°.',
          'At Q, North is 000°, R is at 140° clockwise, and P is at 230° clockwise.',
          'Angle PQR = 230° − 140° = 90° (a right angle at Q!).',
          'Apply Pythagoras in right ΔPQR: PR = √(15² + 20²) = √(225 + 400) = √625 = 25 km.',
          'Find angle QPR: tan(QPR) = opposite/adjacent = 20 / 15 = 1.3333 ⇒ QPR ≈ 53.13°.',
          'Bearing of R from P = 050° + 53.13° = 103.13° ≈ 103°.'
        ],
        answer: '(a) PR = 25 km; (b) Bearing of R from P ≈ 103°.'
      },
      {
        problem: 'From the top of a 60 m cliff, the angles of depression of two boats directly out at sea (on the same line) are 30° and 45°. Find the distance between the boats (leave in surd form and decimal using √3 ≈ 1.732).',
        steps: [
          'Let cliff foot be C, nearer boat be B (angle 45°), farther boat be A (angle 30°).',
          'By alternate angles, elevation from B = 45° and from A = 30°.',
          'In ΔTCB: tan 45° = 60 / CB ⇒ CB = 60 / 1 = 60 m.',
          'In ΔTCA: tan 30° = 60 / CA ⇒ CA = 60 / (1/√3) = 60√3 m ≈ 60 × 1.732 = 103.92 m.',
          'Distance AB = CA − CB = 60√3 − 60 = 60(√3 − 1) m ≈ 43.92 m.'
        ],
        answer: '60(√3 − 1) m ≈ 43.92 m.'
      }
    ],
    keyPoints: [
      'Always read "of Q from P" by placing the North pole at P (the word after "from").',
      'Always write three-figure bearings with three digits, e.g., 008°, 075°, 312°.',
      'Back bearing reverses direction by adding or subtracting 180°.',
      'Angle of elevation upward equals angle of depression downward along the same sightline.',
      'Check consecutive leg bearings first—their interior angle often turns out to be 90°!'
    ],
    topicSummary:
      'Bearing and elevation problems combine parallel North lines, clockwise angular measurement, alternate horizontal sightlines, and right-angled trigonometry to solve real spatial navigation and height tasks.',
    practiceQuestions: [
      {
        question: 'If the bearing of town Y from town X is 072°, find the bearing of X from Y.',
        answer: '252°',
        explanation: 'Since 072° < 180°, add 180°: 072° + 180° = 252°.'
      },
      {
        question: 'Convert the compass bearing S 35° W to a three-figure bearing.',
        answer: '215°',
        explanation: 'In the SW quadrant, add θ to 180°: 180° + 35° = 215°.'
      },
      {
        question: 'Convert the three-figure bearing 318° to a compass bearing.',
        answer: 'N 42° W',
        explanation: '360° − 318° = 42° west of North ⇒ N 42° W.'
      },
      {
        question: 'A boy stands 24 m from a tree and sees its top at an angle of elevation of 45°. If his eye level is 1.6 m above the ground, find the tree’s height.',
        answer: '25.6 m',
        explanation: 'Height above eye level = 24 tan 45° = 24 m; add eye height 1.6 m ⇒ 25.6 m.'
      },
      {
        question: 'An aeroplane flies 60 km due East, then 80 km due South. How far is it from its starting point?',
        answer: '100 km',
        explanation: 'East and South meet at 90°, so √(60² + 80²) = √10000 = 100 km.'
      },
      {
        question: 'Why does the angle of depression from a lighthouse equal the angle of elevation from a ship?',
        answer: 'Because both horizontal lines of sight are parallel, making them alternate interior angles.'
      }
    ]
  },
  {
    id: 'ss1-math-7',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 17,
    title: 'Mensuration (Length, Area & Volume)',
    summary:
      'Calculating arc lengths, perimeters and areas of sectors, segments, trapeziums and composite plane figures, plus total surface area and volume of cylinders and prisms.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Mensuration turns geometry into practical measurement: civil engineers compute asphalt area on curved road bends, manufacturers size cylindrical storage tanks in litres, and roofers estimate sheet metal needed for pitched gables. Every plane perimeter/area formula and solid prism/cylinder formula connects logically via cross-sectional base area multiplied by perpendicular height or perimeter multiplied by length.',
    definitions: [
      {
        term: 'Mensuration',
        meaning:
          'The branch of mathematics devoted to calculating geometric lengths, perimeters, surface areas, and volumes of 2D shapes and 3D solids.'
      },
      {
        term: 'Uniform Cross-Section (Prism)',
        meaning:
          'A solid whose parallel slices cut perpendicular to its length all have identical shape and area (e.g., cuboid, triangular prism, circular cylinder).'
      },
      {
        term: 'Curved Surface Area (CSA)',
        meaning:
          'The lateral area of a curved solid excluding its flat circular ends; for a closed cylinder of radius r and height h, CSA = 2πrh.'
      },
      {
        term: 'Total Surface Area (TSA)',
        meaning:
          'Sum of every outer exposed face of a solid; for a closed cylinder, TSA = 2πrh + 2πr² = 2πr(h + r), whereas an open-top cylinder uses 2πrh + πr².'
      },
      {
        term: 'Capacity vs Volume',
        meaning:
          'Volume is space occupied in cubic units (cm³, m³), whereas capacity is liquid volume held inside a vessel (1 litre = 1,000 cm³; 1 m³ = 1,000 litres).'
      },
      {
        term: 'Annulus (Circular Ring)',
        meaning:
          'The flat washer region between concentric circles of outer radius R and inner radius r, whose area is π(R² − r²).'
      }
    ],
    formulas: [
      {
        label: 'Plane Shapes: Triangle & Trapezium',
        expression: 'Area(Δ) = ½bh = ½ab sin C = √[s(s−a)(s−b)(s−c)]   |   Area(Trapezium) = ½(a + b)h',
        notes: 'For Heron’s formula, semi-perimeter s = (a + b + c)/2.'
      },
      {
        label: 'Uniform Prism & Closed Cylinder',
        expression: 'V = Base Area × h   |   Cylinder V = πr²h   |   Cylinder TSA = 2πr(h + r)',
        notes: 'For hollow pipe of outer radius R and inner radius r: V = π(R² − r²)h.'
      },
      {
        label: 'Unit Conversions (Area & Volume)',
        expression: '1 m² = 10,000 cm²   |   1 m³ = 1,000,000 cm³ = 1,000 litres   |   1 L = 1,000 cm³',
        notes: 'Square the length conversion factor for area; cube it for volume!'
      }
    ],
    sections: [
      {
        heading: 'Composite Plane Figures, Hollow Pipes, and Open vs Closed Vessels',
        paragraphs: [
          'Exam questions rarely hand you a bare rectangle—they glue semicircles onto rectangles (running tracks) or bore circular holes out of brass plates. Always decompose composite shapes cleanly: add outward wings or subtract internal cut-outs, and check perimeters carefully so shared interior glue lines are NOT counted!',
          'Similarly, read every cylinder question twice for clues like "open at one end" (cooking pot/bucket: TSA = 2πrh + πr²) versus "open at both ends" (drainage pipe: CSA = 2πrh only) versus "closed at both ends" (tin can: TSA = 2πrh + 2πr²).'
        ]
      },
      {
        heading: 'Conservation of Volume When Melting and Recasting',
        paragraphs: [
          'When a metal bar, wax block, or water tank transfers contents into new moulds without waste, VOLUME IS CONSERVED (V_before = V_after), even though surface area changes completely.',
          'For example, melting a solid rectangular lead block 22 cm × 14 cm × 9 cm into cylindrical bullets or a cylinder of radius 7 cm sets π(7²)h = 22 × 14 × 9. Cancel π = 22/7 cleanly before multiplying huge numbers: (22/7)(49)h = 154h = 22 × 14 × 9 ⇒ h = (22 × 14 × 9)/154 = 18 cm.'
        ]
      }
    ],
    typesList: [
      {
        name: '2D Composite Figures',
        description: 'Joined or cut plane areas using Hero’s, trapezium, or sector pieces.',
        example: 'Athletic track = rectangle + 2 semicircles (= 1 full circle).'
      },
      {
        name: 'Right Prisms & Cylinders',
        description: 'Uniform cross-section swept along length h.',
        example: 'Triangular prism tank, hexagonal bar, circular drum.'
      },
      {
        name: 'Hollow Cylindrical Tubes',
        description: 'Concentric outer cylinder minus concentric inner bore.',
        example: 'Metal pipe shell volume = π(R² − r²)L.'
      }
    ],
    characteristics: [
      'Perimeter sums ONLY outer exposed boundary edges—never internal construction lines',
      'Volume scales as cube of length (k³), while area scales as square (k²)',
      'Melting/pouring preserves Volume, never Surface Area',
      'Open-top drums drop one πr² end from closed cylinder TSA'
    ],
    advantages: [
      'V = Cross-Section Area × Length solves cuboids, L-beams, and cylinders under one principle',
      'Cancelling π = 22/7 early keeps manual calculations clean without rounding errors',
      '1,000 cm³ = 1 litre links geometry immediately to household tanks and containers'
    ],
    disadvantages: [
      'Confusing diameter d with radius r = d/2 multiplies area/volume by 4 or 8!',
      'Using 1 m³ = 100 cm³ instead of 100³ = 1,000,000 cm³',
      'Adding shared inner seams into perimeter of composite plane figures'
    ],
    table: {
      title: 'Essential 2D & Uniform 3D Mensuration Formulas',
      headers: ['Shape / Solid', 'Perimeter / Surface Area', 'Area / Volume Formula'],
      rows: [
        ['Trapezium (parallel a, b)', 'Sum of all 4 outer sides', 'Area = ½(a + b)h'],
        ['Rhombus (diagonals d₁, d₂)', '4 × side', 'Area = ½ d₁ d₂'],
        ['Right Prism', '2(Base Area) + Base Perimeter × L', 'Volume = Base Area × L'],
        ['Closed Cylinder', 'TSA = 2πrh + 2πr²', 'Volume = πr²h'],
        ['Open-Top Drum', 'TSA = 2πrh + πr²', 'Capacity (L) = πr²h(cm³) ÷ 1000']
      ]
    },
    diagram: {
      title: 'Unrolling a Cylinder into Its Net',
      ascii: `      ___ r ___         Circle End: Area = πr²
     (_________)
     |         |   ==>  Unrolled Curved Wall = Rectangle of width (2πr) × height h
   h |         |        Area of Wall (CSA) = 2πr × h
     |_________|
     (_________)        Circle End: Area = πr²   ==> TSA = 2πrh + 2πr²`,
      description: 'Cutting a cylinder vertically unrolls the curved surface into a rectangle whose length matches the circular circumference 2πr.'
    },
    workedExamples: [
      {
        problem: 'A closed cylindrical oil drum has radius 35 cm and height 1.2 m. Taking π = 22/7, find (a) its total surface area in m² and (b) its capacity in litres.',
        steps: [
          'Convert dimensions consistently: r = 35 cm = 0.35 m (or keep cm: h = 120 cm). Let us use cm first.',
          'Curved Surface Area = 2πrh = 2 × (22/7) × 35 × 120 = 26,400 cm².',
          'Two circular ends = 2πr² = 2 × (22/7) × 35 × 35 = 7,700 cm².',
          'Total Surface Area = 26,400 + 7,700 = 34,100 cm² = 34,100 ÷ 10,000 = 3.41 m².',
          'Volume = πr²h = (22/7) × 35 × 35 × 120 = 462,000 cm³.',
          'Capacity in litres = 462,000 ÷ 1,000 = 462 litres.'
        ],
        answer: '(a) TSA = 3.41 m²; (b) Capacity = 462 litres.'
      },
      {
        problem: 'A metal pipe 2 m long has an external diameter of 10 cm and thickness 1 cm. Calculate the volume of metal used (π = 3.142).',
        steps: [
          'Length L = 2 m = 200 cm.',
          'External radius R = 10 / 2 = 5 cm.',
          'Internal radius r = R − thickness = 5 − 1 = 4 cm.',
          'Cross-sectional ring area = π(R² − r²) = 3.142 × (25 − 16) = 3.142 × 9 = 28.278 cm².',
          'Volume of metal = 28.278 × 200 = 5,655.6 cm³.'
        ],
        answer: '5,655.6 cm³.'
      }
    ],
    keyPoints: [
      'Always halve stated diameters immediately to get r before squaring.',
      'For open-top vessels, include only ONE πr² base; for hollow pipes, compute π(R² − r²)L.',
      '1,000 cm³ equals 1 litre, and 1 m³ equals 1,000 litres.',
      'Melting and recasting solid objects keeps total volume constant.',
      'Convert all lengths to the same unit before multiplying!'
    ],
    topicSummary:
      'Mensuration systematically measures plane perimeters, composite areas, uniform prism cross-sections, cylindrical surface areas, and liquid capacities by unifying base geometry with perpendicular depth.',
    practiceQuestions: [
      {
        question: 'Find the area of a trapezium with parallel sides 10 cm and 16 cm and perpendicular height 7 cm.',
        answer: '91 cm²',
        explanation: 'Area = ½(10 + 16)(7) = 13 × 7 = 91 cm².'
      },
      {
        question: 'Calculate the volume of a triangular prism of length 20 cm whose triangular end has base 8 cm and height 5 cm.',
        answer: '400 cm³',
        explanation: 'Base area = ½(8)(5) = 20 cm²; Volume = 20 × 20 = 400 cm³.'
      },
      {
        question: 'A cylinder of radius 7 cm holds 1,540 cm³ of water. Find the depth of water (π = 22/7).',
        answer: '10 cm',
        explanation: '(22/7)(49)h = 154h = 1540 ⇒ h = 10 cm.'
      },
      {
        question: 'How many litres of petrol fill a rectangular tank measuring 2 m × 1.5 m × 0.8 m?',
        answer: '2,400 litres',
        explanation: 'Volume = 2.4 m³; multiply by 1,000 = 2,400 litres.'
      },
      {
        question: 'Find the curved surface area of an open cylinder of diameter 14 cm and height 15 cm (π = 22/7).',
        answer: '660 cm²',
        explanation: 'r = 7 cm; CSA = 2(22/7)(7)(15) = 660 cm².'
      },
      {
        question: 'If all edge lengths of a cuboid are doubled, by what factor does its volume increase?',
        answer: '8 times (2³)',
        explanation: 'Doubling length, width, and height multiplies volume by 2 × 2 × 2 = 8.'
      }
    ]
  },
  {
    id: 'ss1-math-8',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 18,
    title: 'Trigonometric Ratios',
    summary:
      'Sine, cosine, tangent, and their reciprocals in right-angled triangles, exact special angles (30°, 45°, 60°), complementary angle identities, and trigonometric tables.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Whether two ladders lean at different heights or two engineers build roofs in Kano and Tokyo, any two right-angled triangles sharing the same acute angle θ are mathematically similar—meaning the ratio between any pair of sides stays 100% fixed regardless of overall size. Trigonometry names those three ratios (sine, cosine, tangent), giving us exact values for 30°, 45°, and 60° and unlocking heights, slopes, and wave geometry.',
    definitions: [
      {
        term: 'Hypotenuse (H)',
        meaning:
          'The longest side of a right-angled triangle, always lying directly opposite the 90° angle.'
      },
      {
        term: 'Opposite (O) vs Adjacent (A)',
        meaning:
          'Relative to acute angle θ: the Opposite side faces straight across from θ, while the Adjacent side touches θ alongside the hypotenuse.'
      },
      {
        term: 'Primary Trig Ratios (SOH-CAH-TOA)',
        meaning:
          'sin θ = Opposite / Hypotenuse; cos θ = Adjacent / Hypotenuse; tan θ = Opposite / Adjacent = sin θ / cos θ.'
      },
      {
        term: 'Reciprocal Ratios (cosec, sec, cot)',
        meaning:
          'cosec θ = 1 / sin θ (H/O); sec θ = 1 / cos θ (H/A); cot θ = 1 / tan θ (A/O).'
      },
      {
        term: 'Pythagorean Identity',
        meaning:
          'The universal identity sin²θ + cos²θ = 1, derived directly from dividing O² + A² = H² by H².'
      },
      {
        term: 'Complementary Angle Identity',
        meaning:
          'Since the two acute angles of a right triangle sum to 90°, sin θ = cos(90° − θ) and cos θ = sin(90° − θ).'
      }
    ],
    formulas: [
      {
        label: 'SOH-CAH-TOA Ratios',
        expression: 'sin θ = O/H   |   cos θ = A/H   |   tan θ = O/A = sin θ / cos θ',
        notes: 'Valid inside any right-angled triangle for acute 0° < θ < 90°.'
      },
      {
        label: 'Fundamental Trig Identities',
        expression: 'sin²θ + cos²θ = 1   |   sin θ = cos(90° − θ)',
        notes: 'Given sin θ = p/q as a fraction, draw a right triangle to read cos θ and tan θ directly without tables!'
      },
      {
        label: 'Special Exact Angles',
        expression: 'sin 30° = cos 60° = ½   |   sin 45° = cos 45° = 1/√2 = √2/2   |   sin 60° = cos 30° = √3/2',
        notes: 'Derived from an equilateral triangle of side 2 and an isosceles right triangle of legs 1.'
      }
    ],
    sections: [
      {
        heading: 'Labelling Triangle Sides and Reading Exact Special Angles',
        paragraphs: [
          'Always identify the Hypotenuse first (across from 90°). Next, place your finger on the active angle θ: the side across the triangle is Opposite, and the non-hypotenuse side touching your finger is Adjacent. If the question switches focus to the other acute angle (90° − θ), Opposite and Adjacent swap roles immediately!',
          'WAEC Paper 1 and JAMB prohibit calculators and log tables during special-angle questions. Memorise both seed triangles instead of cramming raw decimals: cutting an equilateral triangle of sides 2-2-2 down its altitude leaves legs 1, √3, and hypotenuse 2 with angles 30° and 60°; cutting a unit square diagonally leaves legs 1, 1, and hypotenuse √2 with angle 45°.'
        ]
      },
      {
        heading: 'Finding Missing Trig Ratios via Reference Right Triangles',
        paragraphs: [
          'Whenever WAEC states "If sin θ = 5/13 and 0° < θ < 90°, find tan θ + cos θ", do NOT compute inverse sine decimals! Sketch a right triangle with Opposite = 5 and Hypotenuse = 13, apply Pythagoras to get Adjacent = √(13² − 5²) = 12, then read cos θ = 12/13 and tan θ = 5/12 with exact fractional precision.',
          'Similarly, solve equations like sin(2x + 10°) = cos 32° by turning cos 32° into sin(90° − 32°) = sin 58°, giving 2x + 10° = 58° ⇒ x = 24°.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Primary Ratio Computation',
        description: 'Solving side length or acute angle given two elements of a right triangle.',
        example: 'Ladder 10 m at 60° to ground reaches height 10 sin 60° = 5√3 m.'
      },
      {
        name: 'Exact Surd Calculations',
        description: 'Evaluating 30°, 45°, 60° expressions cleanly without tables.',
        example: 'tan 60° · sin 30° = √3 · (1/2) = √3 / 2.'
      },
      {
        name: 'Pythagorean Triangle Method',
        description: 'Deriving two unknown ratios cleanly from one exact fractional ratio.',
        example: 'tan θ = 3/4 ⇒ 3-4-5 triangle ⇒ sin θ = 3/5, cos θ = 4/5.'
      }
    ],
    characteristics: [
      'For acute angles 0° < θ < 90°, sin θ and cos θ ALWAYS lie strictly between 0 and 1',
      'As θ rises from 0° to 90°, sin θ and tan θ increase while cos θ decreases',
      'tan 45° = 1 exactly because Opposite = Adjacent in an isosceles right triangle',
      'Dividing sin θ by cos θ cancels Hypotenuse to yield O/A = tan θ'
    ],
    advantages: [
      'Special triangles generate 30°, 45°, and 60° values in seconds without memorisation',
      'Pythagorean reference triangles give exact rational or surd fractions free of rounding error',
      'Complementary rule sin θ = cos(90° − θ) links both co-functions effortlessly'
    ],
    disadvantages: [
      'Swapping Opposite and Adjacent when switching corners inside the same triangle',
      'Subtracting squares wrong when finding a leg: a = √(H² − b²), NEVER √(H² + b²)',
      'Writing sin(A + B) = sin A + sin B (completely invalid—sin is a function, not a multiplier!)'
    ],
    table: {
      title: 'Exact Trigonometric Values for Standard Angles (0° to 90°)',
      headers: ['Angle θ', 'sin θ', 'cos θ', 'tan θ'],
      rows: [
        ['0°', '0', '1', '0'],
        ['30°', '1/2', '√3 / 2', '1 / √3 (or √3/3)'],
        ['45°', '1 / √2 (or √2/2)', '1 / √2 (or √2/2)', '1'],
        ['60°', '√3 / 2', '1/2', '√3'],
        ['90°', '1', '0', 'Undefined']
      ]
    },
    diagram: {
      title: 'Two Seed Triangles for All Special Angles',
      ascii: `      /|                   |\\
     / |                   | \\  2
  1 /  |                 √3|  \\
   /45°|                   |60°\\
  +----+   (45°-45°-90°)   +----+  (30°-60°-90°)
    1                        1
  H = √2                 Top angle = 30°`,
      description: 'An isosceles right triangle (legs 1, 1, hyp √2) gives 45°, while half an equilateral triangle (legs 1, √3, hyp 2) gives 30° and 60°.'
    },
    workedExamples: [
      {
        problem: 'If cos θ = 8/17 and 0° < θ < 90°, evaluate (tan θ − sin θ) / cos θ as an exact fraction.',
        steps: [
          'Draw right triangle with Adjacent = 8 and Hypotenuse = 17.',
          'Find Opposite by Pythagoras: O = √(17² − 8²) = √(289 − 64) = √225 = 15.',
          'Read ratios: sin θ = 15/17 and tan θ = 15/8.',
          'Compute numerator: tan θ − sin θ = 15/8 − 15/17 = (255 − 120)/136 = 135/136.',
          'Divide by cos θ = 8/17: (135/136) × (17/8) = 135 / (8 × 8) = 135 / 64.'
        ],
        answer: '135 / 64 (or 2 ⁷/₆₄).'
      },
      {
        problem: 'Without using tables, evaluate (tan 60° − tan 30°) / (1 + tan 60° · tan 30°).',
        steps: [
          'Substitute exact surd values: tan 60° = √3 and tan 30° = 1/√3.',
          'Numerator: √3 − 1/√3 = (3 − 1)/√3 = 2/√3.',
          'Denominator: 1 + √3(1/√3) = 1 + 1 = 2.',
          'Divide: (2/√3) ÷ 2 = 1/√3 = √3 / 3.'
        ],
        answer: '1/√3 (or √3 / 3).'
      }
    ],
    keyPoints: [
      'Always fix Hypotenuse opposite 90° before locating Opposite and Adjacent relative to θ.',
      'SOH-CAH-TOA: sin = O/H, cos = A/H, tan = O/A.',
      'Memorise the two seed triangles (1-1-√2 and 1-√3-2) for 30°, 45°, and 60°.',
      'Convert fractional ratio problems into right triangles via Pythagoras rather than decimals.',
      'sin x = cos y implies x + y = 90° for acute angles.'
    ],
    topicSummary:
      'Trigonometric ratios relate acute angles of right-angled triangles to exact side ratios via SOH-CAH-TOA, seed surd triangles, Pythagorean triplets, and complementary identities.',
    practiceQuestions: [
      {
        question: 'If sin θ = 3/5 (acute), find the exact value of cos θ + tan θ.',
        answer: '31/20 (1.55)',
        explanation: '3-4-5 triangle gives cos θ = 4/5 and tan θ = 3/4; 4/5 + 3/4 = 31/20.'
      },
      {
        question: 'Find x if sin(3x − 15°) = cos(2x + 5°) for acute angles.',
        answer: 'x = 20°',
        explanation: 'Complementary angles sum to 90°: (3x − 15) + (2x + 5) = 90 ⇒ 5x − 10 = 90 ⇒ x = 20°.'
      },
      {
        question: 'Evaluate sin²30° + cos²30° without tables.',
        answer: '1',
        explanation: '(1/2)² + (√3/2)² = 1/4 + 3/4 = 1.'
      },
      {
        question: 'A 12 m ladder rests against a wall at 60° to the horizontal ground. How far is the foot of the ladder from the wall?',
        answer: '6 m',
        explanation: 'Distance = 12 cos 60° = 12 × 0.5 = 6 m.'
      },
      {
        question: 'Write sec 45° as an exact surd.',
        answer: '√2',
        explanation: 'sec 45° = 1 / cos 45° = 1 / (1/√2) = √2.'
      },
      {
        question: 'Why does tan 90° fail to exist?',
        answer: 'Because cos 90° = 0 and division by zero in sin 90° / cos 90° is undefined.'
      }
    ]
  },
  {
    id: 'ss1-math-9',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 19,
    title: 'Deductive Proofs & Statistics (Introduction)',
    summary:
      'Formal geometric proof structure using parallel lines, triangle angle-sum and exterior angle theorems, congruent triangles (SSS, SAS, ASA, RHS), plus introductory statistical averages (mean, median, mode).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Mathematics asks not only "What is the answer?" but "How can you PROVE it holds for EVERY triangle ever drawn?" Deductive geometric proofs connect stated axioms step by step with valid reasons (never guessing from looks!), while introductory statistics compresses large raw class scores into clean central summaries—mean, median, and mode—for evidence-based decisions.',
    definitions: [
      {
        term: 'Deductive Proof',
        meaning:
          'A logical chain starting from Given assumptions, progressing through justified geometric statements (Given → Required to Prove → Construction → Proof), to establish a theorem universally.'
      },
      {
        term: 'Congruent Triangles (≅)',
        meaning:
          'Two triangles having identical shape AND exact same size, proved by SSS, SAS, ASA/AAS, or RHS tests.'
      },
      {
        term: 'Exterior Angle of a Triangle',
        meaning:
          'The angle formed when one side of a triangle is extended straight; it ALWAYS equals the sum of the two opposite interior angles.'
      },
      {
        term: 'Arithmetic Mean (x̄)',
        meaning:
          'The sum of all data values divided by their total count: x̄ = (Σx)/n or (Σfx)/(Σf).'
      },
      {
        term: 'Median',
        meaning:
          'The middle value after arranging data strictly in ascending (or descending) order; if n is even, the mean of the two middle values.'
      },
      {
        term: 'Mode',
        meaning:
          'The observation appearing with the highest frequency in a dataset; a dataset can be unimodal, bimodal, or have no mode.'
      }
    ],
    formulas: [
      {
        label: 'Polygon Interior Angle Sum',
        expression: 'Sum = (n − 2) × 180°   |   Exterior Angle Sum = 360° (always!)',
        notes: 'For any regular n-gon, each exterior angle = 360°/n and each interior = 180° − ext.'
      },
      {
        label: 'Central Tendency Formulas',
        expression: 'Mean x̄ = Σ(fx) / Σf   |   Median Position = (n + 1)/2 th value',
        notes: 'Remember to multiply each value x by its frequency f before summing!'
      }
    ],
    sections: [
      {
        heading: 'Writing Rigorous WAEC Geometric Proofs',
        paragraphs: [
          'Every formal proof follows four crisp headings: (1) GIVEN (state facts from the question/diagram); (2) TO PROVE (target equation or congruence); (3) CONSTRUCTION (optional dashed auxiliary lines, such as extending a side or drawing a line parallel to the base); and (4) PROOF (every equality MUST carry a bracketed reason such as "alternate angles, AB ∥ CD" or "sum of angles on a straight line = 180°").',
          'To prove a triangle’s interior angles sum to 180°, draw a line through the top vertex C parallel to base AB. By alternate interior angles with sides AC and BC as transversals, the left outer angle equals ∠A and the right outer angle equals ∠B. Together with ∠C they lie on a straight line, proving ∠A + ∠B + ∠C = 180°.'
        ]
      },
      {
        heading: 'Ungrouped Data Averages and Combined-Mean Calculations',
        paragraphs: [
          'In WAEC, mean problems test weighted combinations rather than trivial lists. If a class of 20 boys averages 65% and 30 girls average 75%, NEVER average (65 + 75)/2 = 70%! Weight by group size: Total marks = 20(65) + 30(75) = 1300 + 2250 = 3550; Combined mean = 3550 / 50 = 71%.',
          'Always sort numbers from smallest to largest before picking the median. When a question reads "2, 5, x, 9, 12 arranged in ascending order have median 7", check count n = 5 (middle is 3rd value), or if n = 6 average the 3rd and 4th.'
        ]
      }
    ],
    typesList: [
      {
        name: 'SSS, SAS, ASA/AAS, RHS Tests',
        description: 'Four valid tests establishing triangle congruence.',
        example: 'SSA ("angle outside") and AAA do NOT prove congruence!'
      },
      {
        name: 'Regular Polygon Angle Rules',
        description: 'Equal sides and equal interior/exterior angles.',
        example: 'Regular octagon (n = 8) has exterior angle 360°/8 = 45°, interior = 135°.'
      },
      {
        name: 'Frequency Table Averages',
        description: 'Discrete values x weighted by count f.',
        example: 'Locate highest f for mode; sum f to find median rank (Σf + 1)/2.'
      }
    ],
    characteristics: [
      'Every proof statement requires a named geometric justification in parentheses',
      'Congruence requires exact vertex matching order (ΔABC ≅ ΔDEF means A↔D, B↔E, C↔F)',
      'Median is unaffected by extreme outliers, whereas Mean shifts toward extreme values',
      'Sum of ALL exterior angles of any convex polygon equals 360° regardless of sides n'
    ],
    advantages: [
      'Exterior angle = 360°/n solves regular polygon side counts in one division step',
      'Four-step proof structure prevents circular reasoning in WAEC theory papers',
      'Weighted totals Σx = n·x̄ handle combined groups and missing-score problems seamlessly'
    ],
    disadvantages: [
      'Assuming two sides look equal from a rough sketch without geometric proof',
      'Claiming AAA proves congruence (it proves SIMILARITY only, not equal size!)',
      'Forgetting to arrange raw scores in order before selecting the middle number as median'
    ],
    table: {
      title: 'Mean vs Median vs Mode Summary Comparison',
      headers: ['Measure', 'How Calculated', 'Best Used When', 'Sensitivity to Outliers'],
      rows: [
        ['Mean (x̄)', 'Σ(fx) / Σf', 'Symmetric numeric scores, physics labs', 'High (pulled by extreme scores)'],
        ['Median', 'Middle value of ordered list', 'House prices, skewed wages', 'Low (resistant to extremes)'],
        ['Mode', 'Most frequent value', 'Shoe sizes, survey categories', 'None']
      ]
    },
    diagram: {
      title: 'Proof of Triangle Angle Sum (Parallel Line Through Apex)',
      ascii: `      D --------- C --------- E    (DE parallel to AB)
        \\  a*   / \\   b*  /
         \\     / c \\     /         * a* = a (Alternate angles)
          \\   /     \\   /          * b* = b (Alternate angles)
           \\ /a     b\\ /           * Straight line DCE => a + c + b = 180°
            A---------B`,
      description: 'Drawing auxiliary line DE parallel to AB transfers base angles a and b up to C onto a single 180° straight angle.'
    },
    workedExamples: [
      {
        problem: 'Each interior angle of a regular polygon is 150°. Find the number of sides and the sum of its interior angles.',
        steps: [
          'Find one exterior angle first: Exterior = 180° − 150° = 30°.',
          'Since exterior angles sum to 360°: n = 360° / 30° = 12 sides (dodecagon).',
          'Sum of interior angles = (n − 2) × 180° = (12 − 2) × 180° = 10 × 180° = 1,800°.'
        ],
        answer: '12 sides; sum of interior angles = 1,800°.'
      },
      {
        problem: 'The marks of 6 students are 4, 7, x, 9, 10, 12. If their mean mark is 8, find x and hence find the median mark.',
        steps: [
          'Sum of all 6 marks = 6 × 8 = 48.',
          'Add known marks: 4 + 7 + 9 + 10 + 12 = 42.',
          'Solve for x: 42 + x = 48 ⇒ x = 6.',
          'Sort all 6 marks cleanly: 4, 6, 7, 9, 10, 12.',
          'Since n = 6 is even, median = average of 3rd and 4th marks = (7 + 9) / 2 = 8.'
        ],
        answer: 'x = 6; median = 8.'
      }
    ],
    keyPoints: [
      'Always state valid bracketed reasons at every line of a geometric proof.',
      'Triangle congruence tests are SSS, SAS, ASA/AAS, and RHS (never AAA or SSA).',
      'Regular polygon trick: Exterior angle = 180° − Interior angle, and n = 360° / Exterior.',
      'Total score = Number of items × Mean solves missing-item and combined-class questions.',
      'Sort data from smallest to largest before finding the median.'
    ],
    topicSummary:
      'Deductive proofs establish universal geometric truths from parallel-line axioms and congruence criteria, while ungrouped central-tendency statistics summarise raw observations using weighted means, ordered medians, and modal frequencies.',
    practiceQuestions: [
      {
        question: 'If the interior angles of a triangle are in ratio 2 : 3 : 4, find the largest angle.',
        answer: '80°',
        explanation: 'Total parts = 9 ⇒ 1 part = 180°/9 = 20°; largest = 4 × 20° = 80°.'
      },
      {
        question: 'A regular polygon has 9 sides (nonagon). Calculate one interior angle.',
        answer: '140°',
        explanation: 'Exterior angle = 360°/9 = 40°; Interior = 180° − 40° = 140°.'
      },
      {
        question: 'Name the four valid congruence tests for two triangles.',
        answer: 'SSS, SAS, ASA (or AAS), and RHS.'
      },
      {
        question: 'The scores on a die rolled 5 times are 3, 6, 2, 6, 3. Find the mean, median, and modes.',
        answer: 'Mean = 4; Median = 3; Modes = 3 and 6 (bimodal)',
        explanation: 'Ordered: 2, 3, 3, 6, 6. Sum = 20 ⇒ mean = 4; 3rd item = 3; 3 and 6 tie twice.'
      },
      {
        question: 'The mean of 5 numbers is 14. When a 6th number is added, the mean rises to 16. Find the 6th number.',
        answer: '26',
        explanation: 'Old sum = 5 × 14 = 70; New sum = 6 × 16 = 96; 6th number = 96 − 70 = 26.'
      },
      {
        question: 'In ΔPQR, side QR is extended to S. If ∠P = 48° and ∠PRS = 115°, find ∠Q.',
        answer: '67°',
        explanation: 'Exterior angle PRS = ∠P + ∠Q ⇒ 115° = 48° + ∠Q ⇒ ∠Q = 67°.'
      }
    ]
  },
  {
    id: 'ss1-mathematics-t3-s1',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 20,
    title: 'Surface Area & Volume of Cones/Pyramids',
    summary:
      'Connecting circular sectors to hollow cones (r, h, l), applying Pythagoras l² = r² + h², and computing lateral/total surface area and volume V = ⅓ × Base Area × h for right cones and square/rectangular pyramids.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Unlike prisms and cylinders whose walls rise straight up from base to top, pyramids and circular cones taper sharply inward to a single point (apex)—so every pyramid or cone holds exactly ONE-THIRD the volume of a prism or cylinder sharing the same base area and vertical height. Forming a cone directly by curling a paper sector reveals why curved surface area is πrl and why slant height l differs critically from vertical height h.',
    definitions: [
      {
        term: 'Right Circular Cone',
        meaning:
          'A tapered 3D solid formed from a circular base whose apex lies vertically above the centre of the circle, defined by base radius r, vertical height h, and slant height l.'
      },
      {
        term: 'Slant Height (l)',
        meaning:
          'The sloping straight distance along the outer wall from the apex down to the circular edge (cone) or midpoint of a base edge (pyramid), ALWAYS larger than vertical height h.'
      },
      {
        term: 'Right Pyramid',
        meaning:
          'A polyhedron with a polygonal base (square, rectangle, or triangle) whose triangular faces meet at a single apex directly above the base centre.'
      },
      {
        term: 'Sector-to-Cone Conversion',
        meaning:
          'Folding a circle sector of radius L and central angle θ brings both straight edges together so sector radius becomes cone slant height (l = L) and sector arc length becomes base circumference (2πr = (θ/360°)×2πL).'
      },
      {
        term: 'Curved Surface Area of a Cone',
        meaning:
          'The sloping lateral area πrl, derived directly from sector area = ½ × arc × radius = ½(2πr)(l) = πrl.'
      }
    ],
    formulas: [
      {
        label: 'Cone Pythagorean Link',
        expression: 'l² = r² + h²   (Always use vertical h for Volume, slant l for Surface Area!)',
        notes: 'l > h and l > r always in a right cone.'
      },
      {
        label: 'Cone Area & Volume',
        expression: 'CSA = πrl   |   Closed TSA = πr(l + r)   |   Volume = ⅓ πr²h',
        notes: 'Open party hat or funnel drops the circular base πr².'
      },
      {
        label: 'Pyramid Volume & Sector Fold',
        expression: 'V_pyramid = ⅓ × Base Area × h   |   Sector Fold: r = (θ / 360°) × L',
        notes: 'For square pyramid of base b, diagonal = b√2 so half-diagonal = (b√2)/2 links slant EDGE s² = h² + (b√2/2)².'
      }
    ],
    sections: [
      {
        heading: 'Distinguishing Vertical Height h, Face Slant Height, and Edge Slant Length',
        paragraphs: [
          'In a cone, only one right triangle exists: vertical height h and base radius r meet at 90° to give slant height l = √(r² + h²). Watch out when a question gives vertical height h = 12 cm and radius r = 5 cm and asks for Curved Surface Area: compute l = √(5² + 12²) = 13 cm FIRST, then evaluate πrl = π(5)(13) = 65π cm².',
          'In a square-based pyramid of side b, there are TWO different right triangles inside: (1) from base centre to the MIDPOINT of a base edge (distance = b/2) rises to face slant height l_face = √(h² + (b/2)²), used for lateral triangle face area 4 × (½ b · l_face); and (2) from base centre to a CORNER vertex (distance = half-diagonal = ½√(b² + b²) = b√2/2) rises to the sloping edge e = √(h² + b²/2).'
        ]
      },
      {
        heading: 'Rolling a Sector into a Cone (Classic WAEC Question)',
        paragraphs: [
          'When a paper sector of radius R and central angle θ is folded edge-to-edge into a conical cup, two quantities transfer instantaneously without losing a millimetre: (1) the sector’s straight radius R becomes the cone’s SLANT height l (NOT base radius r!), and (2) the sector’s curved arc length (θ/360°)×2πR becomes the cone base’s circumference 2πr.',
          'Equating 2πr = (θ/360°)×2πR cancels 2π immediately on both sides, yielding the golden shortcut: r / R = θ / 360°, i.e., r = (θ/360°)l. Once r and l are known, find vertical height h = √(l² − r²) and compute cone volume V = ⅓πr²h!'
        ]
      }
    ],
    typesList: [
      {
        name: 'Right Circular Cone',
        description: 'Tapered circular base solid with CSA = πrl and V = ⅓πr²h.',
        example: 'Traffic cone, ice-cream cone, grain funnel.'
      },
      {
        name: 'Square / Rectangular Pyramid',
        description: 'Polygonal base with 4 slanted triangular faces meeting at apex.',
        example: 'Base 6×6 cm, h = 4 cm ⇒ V = ⅓(36)(4) = 48 cm³.'
      },
      {
        name: 'Sector-Folded Cone',
        description: 'Sector radius becomes l; sector angle/360° gives ratio r/l.',
        example: 'Semicircular sheet (θ = 180°, R = 14) folds into cone with l = 14, r = 7.'
      }
    ],
    characteristics: [
      'A cone or pyramid always holds ⅓ the volume of a cylinder or prism with equal base & height',
      'Sector radius BEFORE folding = slant height l AFTER folding (r = θ/360° × l)',
      'Volume ALWAYS requires perpendicular vertical height h; CSA ALWAYS uses slant height l',
      'Slant edge of a pyramid is longer than the slant height of its triangular face'
    ],
    advantages: [
      'Ratio r / l = θ / 360° solves folded sector radii in one mental step',
      'Formula V = ⅓(Base Area)h handles triangular, square, rectangular, and circular bases identically',
      'Pythagorean triples (3-4-5, 5-12-13, 8-15-17) appear frequently in WAEC cone dimensions'
    ],
    disadvantages: [
      'Setting sector radius R equal to base radius r instead of slant height l after folding',
      'Plugging slant height l directly into V = ⅓πr²h instead of finding vertical height h first',
      'Adding a base πr² to open party hats or conical funnels'
    ],
    table: {
      title: 'Prism/Cylinder vs Pyramid/Cone Formula Comparison',
      headers: ['Property', 'Cylinder / Prism', 'Cone / Pyramid'],
      rows: [
        ['Shape along height', 'Uniform parallel walls', 'Tapers linearly to apex'],
        ['Volume Formula', 'Base Area × h', '⅓ × Base Area × h'],
        ['Lateral Surface', 'Base Perimeter × h (2πrh)', '½ Base Perimeter × l (πrl for cone)'],
        ['Height Used in Volume', 'Perpendicular h', 'Perpendicular h (NOT slant l!)']
      ]
    },
    diagram: {
      title: 'Folding a Sector (Radius l, Angle θ) into a Right Cone',
      ascii: `        Sector (Radius = l)                  Resulting Cone
          _.-""""-._                             /\\
       .-'    l     '-.                         /  \\  l = slant height
      /  \\ θ  Arc   /  \\        fold           / h| \\
     (----\\--------/----)     =======>        /___|__\\  r = (θ/360)l
     Arc = (θ/360)×2πl = 2πr                  <- r ->   l² = r² + h²`,
      description: 'Curling a sector brings its two straight radii l together as the cone slant height while its arc curls into base circumference 2πr.'
    },
    workedExamples: [
      {
        problem: 'A sector of a circle of radius 15 cm and angle 216° is folded to form an open cone. Taking π = 3.142, calculate (a) the base radius r of the cone, (b) its vertical height h, and (c) its capacity in cm³.',
        steps: [
          'Sector radius becomes slant height: l = 15 cm.',
          'Equate arc length to base circumference: 2πr = (216/360) × 2π(15) ⇒ r = (3/5) × 15 = 9 cm.',
          'Find vertical height via Pythagoras: h = √(l² − r²) = √(15² − 9²) = √(225 − 81) = √144 = 12 cm.',
          'Calculate volume: V = ⅓ π r² h = (1/3) × 3.142 × 9² × 12 = 3.142 × 81 × 4 = 3.142 × 324 ≈ 1,018.01 cm³.'
        ],
        answer: '(a) r = 9 cm; (b) h = 12 cm; (c) Capacity ≈ 1,018.0 cm³.'
      },
      {
        problem: 'A right square-based pyramid has base edge 10 cm and vertical height 12 cm. Find (a) its volume and (b) its total surface area.',
        steps: [
          'Base area = 10 × 10 = 100 cm².',
          'Volume = ⅓ × Base Area × h = ⅓ × 100 × 12 = 400 cm³.',
          'Distance from square centre to edge midpoint = 10 / 2 = 5 cm.',
          'Face slant height l_face = √(12² + 5²) = √169 = 13 cm.',
          'Area of 4 congruent triangular faces = 4 × (½ × 10 × 13) = 260 cm².',
          'Total Surface Area = Base + 4 Triangles = 100 + 260 = 360 cm².'
        ],
        answer: '(a) Volume = 400 cm³; (b) TSA = 360 cm².'
      }
    ],
    keyPoints: [
      'Always use vertical height h for Volume (V = ⅓ × Base Area × h) and slant height l for Surface Area.',
      'In a right cone, l² = r² + h² connects all three dimensions cleanly.',
      'Folding a sector of radius l and angle θ gives a cone of slant height l and base radius r = (θ/360°)l.',
      'A closed cone adds πr² to CSA (πrl); an open cone has only CSA = πrl.',
      'For a pyramid, compute face slant height from h and half the base edge (b/2).'
    ],
    topicSummary:
      'Cones and pyramids taper from a polygonal or circular base to an apex, carrying one-third of a prism’s volume while linking slant and vertical heights through right-angled triangles and folded circular sectors.',
    practiceQuestions: [
      {
        question: 'Calculate the volume of a cone of base radius 7 cm and vertical height 15 cm (π = 22/7).',
        answer: '770 cm³',
        explanation: 'V = ⅓ × (22/7) × 7 × 7 × 15 = 22 × 7 × 5 = 770 cm³.'
      },
      {
        question: 'Find the total surface area of a closed solid cone of radius 6 cm and vertical height 8 cm (leave in terms of π).',
        answer: '96π cm²',
        explanation: 'l = √(6² + 8²) = 10 cm; TSA = πr(l + r) = π(6)(10 + 6) = 96π cm².'
      },
      {
        question: 'A semicircular sheet of metal of radius 20 cm is folded into a cone. Find the base radius of the cone.',
        answer: '10 cm',
        explanation: 'θ = 180°, l = 20 ⇒ r = (180/360) × 20 = 10 cm.'
      },
      {
        question: 'A rectangular pyramid has base 9 cm by 8 cm and vertical height 10 cm. Find its volume.',
        answer: '240 cm³',
        explanation: 'Base area = 72 cm²; V = ⅓ × 72 × 10 = 240 cm³.'
      },
      {
        question: 'A cone has volume 308 cm³ and height 6 cm. Find its radius (π = 22/7).',
        answer: '7 cm',
        explanation: '⅓ × (22/7) × r² × 6 = (44/7)r² = 308 ⇒ r² = 49 ⇒ r = 7 cm.'
      },
      {
        question: 'What fraction of a cylinder’s volume is a cone with the exact same base radius and vertical height?',
        answer: '1/3 (one-third).'
      }
    ]
  }
];
