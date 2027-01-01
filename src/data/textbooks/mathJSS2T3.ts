import type {LessonTopic} from '../../types';

export const MATH_JSS2_T3_TOPICS: LessonTopic[] = [
  {
    id: 'jss2-mathematics-t3-s1',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 1,
    title: 'Angles in Polygons (Interior/Ext.)',
    summary: 'Calculating sums of interior angles (n − 2) × 180°, exterior angles (always 360°), and finding sides or angles of regular polygons.',
    readMinutes: 12,
    notes: [
      'Sum of **interior angles** of any **n-sided polygon** = **(n − 2) × 180°**.',
      'Sum of **exterior angles** of ANY convex polygon = **ALWAYS 360°**!',
      'At every vertex: **Interior + Exterior = 180°** (angles on a straight line).',
    ],
    introduction:
      'From a **pentagon** (5 sides) and honeycomb **hexagon** (6 sides) to a stop-sign **octagon** (8 sides), every closed straight-sided shape obeys two astonishingly simple angle rules — no protractor needed!',
    definitions: [
      {term: 'Polygon', meaning: 'Closed 2D plane figure bounded by **three or more straight line segments**.'},
      {term: 'Regular Polygon', meaning: 'Polygon whose **all sides AND all angles are equal** (e.g. square, equilateral triangle).'},
      {term: 'Exterior Angle', meaning: 'Angle formed outside a polygon when one side is **extended straight outward**.'},
    ],
    formulas: [
      {label: 'Interior Angle Sum', expression: 'Sum = (n − 2) × 180°', notes: 'For a **regular** polygon, each interior angle = **[(n − 2) × 180°] ÷ n**.'},
      {label: 'Regular Exterior Angle', expression: 'Exterior = 360° / n   |   n = 360° / Exterior', notes: 'FASTEST trick: find **exterior angle first**, then subtract from **180°**!'},
    ],
    sections: [
      {
        heading: 'Why Does Every Polygon Break Into (n − 2) Triangles?',
        paragraphs: [
          'Pick one corner of a quadrilateral (4 sides) and draw diagonals → **2 triangles** (2 × 180° = 360°). Pentagon (5 sides) → **3 triangles** (540°). Hexagon (6 sides) → **4 triangles** (720°). Always **2 fewer triangles than sides**!',
        ],
      },
      {
        heading: 'Fast Way to Find One Interior Angle of a Regular Polygon',
        paragraphs: [
          'For a regular **10-sided decagon**: Exterior = `360° ÷ 10 = 36°`. Interior = `180° − 36° = 144°`. Much quicker and fewer mistakes than `(8 × 180) ÷ 10`!',
        ],
      },
    ],
    typesList: [
      {name: 'Triangle (n = 3)', description: 'Sum = 180°.', example: 'Equilateral: each interior = 60°.'},
      {name: 'Quadrilateral (n = 4)', description: 'Sum = 360°.', example: 'Square: each interior = 90°.'},
      {name: 'Pentagon / Hexagon (n = 5, 6)', description: '540° and 720°.', example: 'Regular hexagon: 120° each.'},
      {name: 'Octagon (n = 8)', description: 'Sum = 1,080°.', example: 'Regular octagon: 135° each.'},
    ],
    characteristics: [
      'Sum of exterior angles is **360° for EVERY convex polygon**, regardless of side count.',
      'Number of sides **n** must always be a **whole number ≥ 3**.',
      'Interior + Exterior = **180°** at each corner.',
    ],
    advantages: [
      'Crucial for tiling floors (tessellations), carpentry, architecture, and BECE/WAEC geometry.',
    ],
    disadvantages: [
      'Using (n − 2)×180° for exterior angles is a frequent exam mix-up.',
    ],
    table: {
      title: 'Regular Polygons Quick Angle Chart',
      headers: ['Polygon', 'Sides (n)', 'Interior Sum', 'Each Exterior', 'Each Interior'],
      rows: [
        ['Pentagon', '5', '540°', '72°', '108°'],
        ['Hexagon', '6', '720°', '60°', '120°'],
        ['Octagon', '8', '1,080°', '45°', '135°'],
        ['Decagon', '10', '1,440°', '36°', '144°'],
      ],
    },
    diagram: {
      title: 'Interior + Exterior Angle at One Vertex',
      ascii:
        '            /\n' +
        '           /  Interior (120°)\n' +
        '          /____________________> extended side\n' +
        '                 |  Exterior (60°)\n' +
        '        Interior + Exterior = 180°  (Straight line!)',
      description: 'Polygon corner extended outward illustrating supplementary interior (120°) and exterior (60°) angles.',
    },
    workedExamples: [
      {
        problem: 'Each interior angle of a regular polygon is 140°. How many sides does the polygon have?',
        steps: [
          'Exterior angle = 180° − 140° = 40°.',
          'n = 360° ÷ Exterior = 360° ÷ 40° = 9 sides.',
        ],
        answer: '9 sides (a nonagon).',
      },
      {
        problem: 'Four angles of a pentagon are 110°, 95°, 120°, and 105°. Find the fifth angle.',
        steps: [
          'Interior sum of pentagon = (5 − 2) × 180° = 540°.',
          'Sum of 4 known angles = 110 + 95 + 120 + 105 = 430°.',
          'Fifth angle = 540° − 430° = 110°.',
        ],
        answer: '110°.',
      },
    ],
    keyPoints: [
      'Interior sum = **(n − 2) × 180°**.',
      'Exterior sum = **ALWAYS 360°**.',
      '**Interior + Exterior = 180°**.',
      'Number of sides: **n = 360° ÷ exterior angle**.',
    ],
    topicSummary: 'Polygon angle problems rely on (n − 2) × 180° for interior sums, a universal 360° exterior sum, and Interior + Exterior = 180° to solve regular and irregular shapes rapidly.',
    practiceQuestions: [
      {question: 'Find the sum of interior angles of a heptagon (7 sides).', answer: '(7 − 2) × 180° = 900°.'},
      {question: 'What is the size of each exterior angle of a regular hexagon?', answer: '360° ÷ 6 = 60°.'},
      {question: 'Each exterior angle of a regular polygon is 30°. How many sides does it have?', answer: '360° ÷ 30° = 12 sides.'},
      {question: 'Find each interior angle of a regular octagon.', answer: 'Ext = 360/8 = 45°; Int = 180° − 45° = 135°.'},
      {question: 'The sum of interior angles of a polygon is 1,260°. Find n.', answer: '1,260/180 = 7 → n − 2 = 7 → n = 9 sides.'},
      {question: 'Can a regular polygon have an exterior angle of 50°? Explain.', answer: 'No, because 360 ÷ 50 = 7.2, which is not a whole number of sides.'},
    ],
  },
  {
    id: 'jss2-mathematics-t3-s2',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 2,
    title: 'Pythagoras’ Theorem',
    summary: 'Finding the hypotenuse or shorter legs of right-angled triangles using a² + b² = c², Pythagorean triples, and ladder/diagonal word problems.',
    readMinutes: 12,
    notes: [
      '**ONLY works for RIGHT-ANGLED triangles** (containing a **90°** angle)!',
      '**c** = **hypotenuse** (longest side, strictly **opposite the 90° box**).',
      'Formula: **c² = a² + b²** (find hypotenuse → **ADD**; find shorter leg → **SUBTRACT**!).',
    ],
    introduction:
      'Builders check perfect square house corners using the **3-4-5 rope trick**, electricians compute diagonal cable runs, and surveyors measure distances across rivers — all powered by **Pythagoras’ Theorem**!',
    definitions: [
      {term: 'Hypotenuse (c)', meaning: 'The **longest side** of a right-angled triangle, lying opposite the right angle.'},
      {term: 'Pythagorean Triple', meaning: 'Three whole numbers satisfying **a² + b² = c²** (e.g. **3-4-5**, **5-12-13**, **8-15-17**).'},
    ],
    formulas: [
      {label: 'Finding Hypotenuse', expression: 'c = √(a² + b²)', notes: 'Always **ADD** squares when finding the longest side!'},
      {label: 'Finding Shorter Side', expression: 'a = √(c² − b²)', notes: 'Always **SUBTRACT** smaller square from hypotenuse square!'},
    ],
    sections: [
      {
        heading: 'How to Never Forget Whether to Add or Subtract',
        paragraphs: [
          'Ask yourself: **"Am I solving for the LONGEST side (opposite 90°)?"** → **YES = ADD**. **NO (shorter leg) = SUBTRACT**. Check that your final hypotenuse is longer than both legs!',
        ],
      },
      {
        heading: 'Scaled Triples Save Huge Exam Time',
        paragraphs: [
          'Notice **6, 8, 10** is simply `2 × (3, 4, 5)`! **9, 12, 15** is `3 × (3, 4, 5)`! **10, 24, 26** is `2 × (5, 12, 13)`!',
        ],
      },
    ],
    typesList: [
      {name: '3, 4, 5 Family', description: '6-8-10, 9-12-15, 12-16-20…', example: 'Right triangle legs 6 cm & 8 cm → hyp = 10 cm.'},
      {name: '5, 12, 13 Family', description: '5² + 12² = 25 + 144 = 169 = 13².', example: 'Scaled: 10, 24, 26.'},
      {name: '7, 24, 25 & 8, 15, 17', description: 'Common WAEC/BECE exam triples.', example: 'Check: 64 + 225 = 289 = 17².'},
    ],
    characteristics: [
      'Always **square first**, then add/subtract, then take **square root** last!',
      'Never confuse `√(a² + b²)` with `a + b`!',
      'Always include length units (**cm, m, km**).',
    ],
    advantages: [
      'Enables accurate construction squaring, navigation diagonals, and 3D height problems.',
    ],
    disadvantages: [
      'Fails completely on non-right-angled triangles (acute or obtuse).',
    ],
    table: {
      title: 'Common Pythagorean Triples to Recognise',
      headers: ['Triple (a, b, c)', 'Check a² + b² = c²', 'Example Multiple (×2)'],
      rows: [
        ['3, 4, 5', '9 + 16 = 25', '6, 8, 10'],
        ['5, 12, 13', '25 + 144 = 169', '10, 24, 26'],
        ['8, 15, 17', '64 + 225 = 289', '16, 30, 34'],
        ['7, 24, 25', '49 + 576 = 625', '14, 48, 50'],
      ],
    },
    diagram: {
      title: 'Right-Angled Triangle Labelling',
      ascii:
        '      |\\\n' +
        '      | \\\n' +
        '    a |  \\  c (Hypotenuse — LONGEST side)\n' +
        '      |   \\\n' +
        '      |_|__\\\n' +
        '        b\n' +
        '    c² = a² + b²   |   a² = c² - b²',
      description: 'Right-angled triangle showing legs a and b meeting at the 90° box opposite hypotenuse c.',
    },
    workedExamples: [
      {
        problem: 'A 13 m ladder leans against a vertical wall with its foot 5 m from the base. How high up the wall does it reach?',
        steps: [
          'Ladder = hypotenuse c = 13 m; base b = 5 m; height = a.',
          'Shorter leg → subtract: a² = 13² − 5² = 169 − 25 = 144.',
          'a = √144 = 12 m.',
        ],
        answer: 'Height = 12 m.',
      },
      {
        problem: 'Find the diagonal length of a rectangular pitch 9 m wide and 12 m long.',
        steps: [
          'Diagonal = hypotenuse c: c² = 9² + 12² = 81 + 144 = 225.',
          'c = √225 = 15 m.',
        ],
        answer: 'Diagonal = 15 m.',
      },
    ],
    keyPoints: [
      'Works **strictly in right-angled triangles**.',
      '**Hypotenuse (longest)**: **c = √(a² + b²)**.',
      '**Shorter side**: **a = √(c² − b²)**.',
      'Memorise **3-4-5, 5-12-13, 8-15-17, 7-24-25**.',
    ],
    topicSummary: 'Pythagoras’ Theorem (a² + b² = c²) links the three sides of any right-angled triangle, letting you find diagonals, heights, and ladder lengths quickly.',
    practiceQuestions: [
      {question: 'Find the hypotenuse of a right triangle with legs 6 cm and 8 cm.', answer: '√(36 + 64) = √100 = 10 cm.'},
      {question: 'Find the missing shorter side if hypotenuse = 25 cm and one leg = 24 cm.', answer: '√(625 − 576) = √49 = 7 cm.'},
      {question: 'Is a triangle with sides 5 cm, 7 cm, 9 cm right-angled? Show proof.', answer: '5² + 7² = 25 + 49 = 74 ≠ 81 (9²) → NO.'},
      {question: 'A ship sails 15 km East then 8 km North. How far is it from its starting port?', answer: '√(225 + 64) = √289 = 17 km.'},
      {question: 'Find the diagonal of a square of side 10 cm (to 1 d.p.).', answer: '√(100 + 100) = √200 ≈ 14.1 cm.'},
      {question: 'A 10 m ladder touches a wall 8 m high. How far is its foot from the wall?', answer: '√(100 − 64) = √36 = 6 m.'},
    ],
  },
  {
    id: 'jss2-mathematics-t3-s3',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 3,
    title: 'Bearings & Scale Drawing Intro',
    summary: 'Compass directions, three-figure bearings measured clockwise from North, back bearings (±180°), and map scale conversions.',
    readMinutes: 13,
    notes: [
      '**Three-figure bearing**: measured **CLOCKWISE from TRUE NORTH**, written with **3 digits** (e.g. **045°**, **090°**, **270°**).',
      'Cardinal points: **N = 000°/360°**, **E = 090°**, **S = 180°**, **W = 270°**.',
      '**Back bearing**: if **θ < 180° → ADD 180°**; if **θ ≥ 180° → SUBTRACT 180°**.',
    ],
    introduction:
      'Air-traffic controllers at Lagos Murtala Muhammed Airport never say "turn slightly right" — they shout **"Fly bearing 065°!"** Learning **bearings and scale drawings** lets you read maps, plan routes, and locate any town precisely.',
    definitions: [
      {term: 'Three-Figure Bearing', meaning: 'Angle turned **clockwise from North**, always formatted as **3 digits** (000°–360°).'},
      {term: 'Back (Reverse) Bearing', meaning: 'Bearing from **B back to A**, differing from the forward bearing by **exactly 180°**.'},
      {term: 'Scale Drawing', meaning: 'Proportional map/plan representing huge real distances accurately on paper (e.g. **1 cm : 5 km**).'},
    ],
    formulas: [
      {label: 'Back Bearing Rule', expression: 'Back = θ + 180° (if θ < 180°)   |   Back = θ − 180° (if θ ≥ 180°)', notes: 'Always draw a **North arrow** at **BOTH** towns A and B!'},
    ],
    sections: [
      {
        heading: 'Always Watch the Word "FROM"',
        paragraphs: [
          '**"Bearing of B FROM A"** means stand at **A**, face **North**, and turn clockwise until pointing straight at **B**. Mixing up "from A" vs "from B" flips the answer by 180°!',
        ],
      },
      {
        heading: 'Using Map Scales Cleanly',
        paragraphs: [
          'If scale is **1 cm to 2 km**, multiply map cm by `2` to get real km, or divide real km by `2` to get drawing length in cm. Always keep **scale units clearly stated**!',
        ],
      },
    ],
    typesList: [
      {name: 'Cardinal Bearings', description: 'N=000°, E=090°, S=180°, W=270°.', example: 'NE = 045°, SE = 135°, SW = 225°, NW = 315°.'},
      {name: 'Scale Ratio', description: 'Written 1 : n in **same units**.', example: '1 : 50,000 means 1 cm = 50,000 cm = 500 m.'},
    ],
    characteristics: [
      'Always write bearings with **three digits** (`070°`, NEVER `70°`!).',
      'Measured strictly **clockwise** from **North**.',
      'Parallel North lines create **co-interior angles summing to 180°**.',
    ],
    advantages: [
      'Essential for aviation, maritime sailing, land surveying, and architectural blueprints.',
    ],
    disadvantages: [
      'Measuring anticlockwise or forgetting leading zeros loses easy marks.',
    ],
    table: {
      title: 'Compass Points vs Three-Figure Bearings',
      headers: ['Compass Point', 'Bearing', 'Opposite (Back Bearing)'],
      rows: [
        ['North (N)', '000° (360°)', '180° (S)'],
        ['North-East (NE)', '045°', '225° (SW)'],
        ['East (E)', '090°', '270° (W)'],
        ['South-East (SE)', '135°', '315° (NW)'],
      ],
    },
    diagram: {
      title: 'Forward & Back Bearing Between A and B',
      ascii:
        '      N                  N\n' +
        '      |  060°            |  240° (060 + 180)\n' +
        '      A----->----------B\n' +
        '        (turn clockwise from N)',
      description: 'Two parallel North arrows showing forward bearing 060° from A to B and reverse bearing 240° from B back to A.',
    },
    workedExamples: [
      {
        problem: 'The bearing of town Q from town P is 115°. Find the bearing of P from Q.',
        steps: [
          '115° is less than 180°, so ADD 180°.',
          'Back bearing = 115° + 180° = 295°.',
        ],
        answer: '295°.',
      },
      {
        problem: 'On a map with scale 1 cm : 5 km, two schools are 4.6 cm apart. Find the actual distance.',
        steps: [
          'Actual distance = 4.6 × 5 km = 23 km.',
        ],
        answer: '23 km.',
      },
    ],
    keyPoints: [
      'Bearings: **3 digits, clockwise, from North** (`045°`, NOT `45°`).',
      'Stand at the place **after "FROM"**!',
      'Back bearing: **±180°**.',
      'Scale: multiply map cm → real distance; divide real distance → map cm.',
    ],
    topicSummary: 'Bearings specify direction as three-figure clockwise angles from North with ±180° back bearings, paired with scale drawings to convert cleanly between paper maps and real distances.',
    practiceQuestions: [
      {question: 'Write the three-figure bearing for South-West (SW).', answer: '225°.'},
      {question: 'Write the three-figure bearing for East.', answer: '090°.'},
      {question: 'The bearing of B from A is 072°. Find the bearing of A from B.', answer: '072° + 180° = 252°.'},
      {question: 'The bearing of Y from X is 310°. Find the bearing of X from Y.', answer: '310° − 180° = 130°.'},
      {question: 'Using scale 1 cm = 4 km, what map length represents 18 km?', answer: '18 ÷ 4 = 4.5 cm.'},
      {question: 'Convert the ratio scale 1 : 100,000 into "1 cm represents __ km".', answer: '100,000 cm = 1,000 m = 1 km → 1 cm represents 1 km.'},
    ],
  },
  {
    id: 'jss2-mathematics-t3-s4',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 4,
    title: 'Areas: Triangles, Parallelograms, Trapezium',
    summary: 'Calculating areas of triangles, parallelograms, rhombuses, and trapezia using perpendicular heights, plus composite shapes.',
    readMinutes: 12,
    notes: [
      'Always multiply by the **PERPENDICULAR height (h)** at **90°** — NEVER the slanted edge!',
      '**Triangle**: **½ × b × h** | **Parallelogram**: **b × h** | **Trapezium**: **½(a + b) × h**.',
      'Area is ALWAYS measured in **square units** (**cm², m², km²**).',
    ],
    introduction:
      'Estimating floor tiles, paint tins, roof sheets, or farmland plots always reduces to breaking tricky fields into **triangles, parallelograms, and trapezia** — let us master every area formula cleanly!',
    definitions: [
      {term: 'Perpendicular Height (h)', meaning: 'Straight vertical distance meeting the **base at 90°**.'},
      {term: 'Trapezium', meaning: 'Four-sided shape with **exactly one pair of parallel sides (a and b)**.'},
      {term: 'Composite Shape', meaning: 'Shape built by **joining or cutting** simple shapes.'},
    ],
    formulas: [
      {label: 'Triangle Area', expression: 'A = ½ × b × h', notes: 'Half of the matching rectangle/parallelogram!'},
      {label: 'Parallelogram Area', expression: 'A = b × h', notes: 'Base × **vertical 90° height**.'},
      {label: 'Trapezium Area', expression: 'A = ½(a + b) × h', notes: 'Average of the **two parallel sides** × height between them!'},
    ],
    sections: [
      {
        heading: 'Finding Missing Height When Area Is Given',
        paragraphs: [
          'For a triangle, double the area first: **h = 2A ÷ b**. For a trapezium, double area and divide by `(a + b)`: **h = 2A ÷ (a + b)**.',
        ],
      },
      {
        heading: 'Splitting Composite Shapes',
        paragraphs: [
          'Divide L-shapes or house fronts into neat **rectangles + triangles**, compute each piece separately, then **add** (or subtract any hollow cutout!).',
        ],
      },
    ],
    typesList: [
      {name: 'Triangle', description: '½ × base × height.', example: 'b = 10, h = 6 → 30 cm².'},
      {name: 'Parallelogram', description: 'base × perpendicular height.', example: 'b = 9, h = 5 → 45 cm².'},
      {name: 'Trapezium', description: '½(a + b) × h.', example: 'a = 6, b = 10, h = 4 → 32 cm².'},
    ],
    characteristics: [
      'Convert mismatched units (e.g., cm vs m) **before** multiplying.',
      'Slanted sides are used for **perimeter**, **never** for area!',
      '1 m² = **10,000 cm²** (NOT 100 cm²!).',
    ],
    advantages: [
      'Directly calculates tiles, roofing, turf, paint, and land area accurately.',
    ],
    disadvantages: [
      'Using the slanted edge instead of the perpendicular height inflates every answer.',
    ],
    table: {
      title: 'Plane Area Formulas Summary',
      headers: ['Shape', 'Area Formula', 'Common Trap to Avoid'],
      rows: [
        ['Triangle', '½ × b × h', 'Forgetting the ½!'],
        ['Parallelogram', 'b × h', 'Using slant side instead of h'],
        ['Trapezium', '½(a + b) × h', 'Adding non-parallel sides'],
        ['Rhombus / Kite', '½ × d₁ × d₂', 'Using side × side'],
      ],
    },
    diagram: {
      title: 'Trapezium Parallel Sides & Perpendicular Height',
      ascii:
        '            a (top parallel)\n' +
        '         .____________.\n' +
        '        /|             \\\n' +
        '       / | h (90°!)     \\\n' +
        '      /__|_______________\\\n' +
        '            b (bottom parallel)\n' +
        '      Area = ½(a + b) × h',
      description: 'Trapezium highlighting parallel sides a and b and the perpendicular height h dropped at 90° between them.',
    },
    workedExamples: [
      {
        problem: 'Find the area of a trapezium whose parallel sides are 12 cm and 18 cm, separated by a height of 7 cm.',
        steps: [
          'A = ½(a + b) × h',
          'A = ½(12 + 18) × 7 = ½(30) × 7 = 15 × 7 = 105 cm².',
        ],
        answer: '105 cm².',
      },
      {
        problem: 'A triangle has area 48 cm² and base 12 cm. Find its perpendicular height.',
        steps: [
          '48 = ½ × 12 × h → 48 = 6h.',
          'h = 48 ÷ 6 = 8 cm.',
        ],
        answer: 'Height = 8 cm.',
      },
    ],
    keyPoints: [
      'Use **perpendicular height (h)** — never the slanted edge!',
      'Triangle: **½bh** | Parallelogram: **bh** | Trapezium: **½(a + b)h**.',
      'Area units are **squared** (**cm², m²**).',
      'Watch **1 m² = 10,000 cm²**.',
    ],
    topicSummary: 'Area formulas for triangles, parallelograms, rhombuses, and trapezia all depend on perpendicular dimensions and combine easily to measure composite real-world surfaces.',
    practiceQuestions: [
      {question: 'Find the area of a triangle with base 14 cm and height 9 cm.', answer: '½ × 14 × 9 = 63 cm².'},
      {question: 'Find the area of a parallelogram with base 15 cm and perpendicular height 8 cm.', answer: '15 × 8 = 120 cm².'},
      {question: 'Find the area of a trapezium with parallel sides 8 m and 14 m and height 5 m.', answer: '½(8 + 14) × 5 = 11 × 5 = 55 m².'},
      {question: 'A rhombus has diagonals 10 cm and 16 cm. Find its area.', answer: '½ × 10 × 16 = 80 cm².'},
      {question: 'A parallelogram has area 96 cm² and base 12 cm. Find its height.', answer: '96 ÷ 12 = 8 cm.'},
      {question: 'Convert 2.5 m² to cm².', answer: '2.5 × 10,000 = 25,000 cm².'},
    ],
  },
  {
    id: 'jss2-mathematics-t3-s5',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 5,
    title: 'Circles: Circumference & Area',
    summary: 'Radius vs diameter, using π = 22/7 or 3.142, circumference C = 2πr, area A = πr², semicircles, and finding radius from circumference/area.',
    readMinutes: 12,
    notes: [
      '**Diameter (d) = 2 × radius (r)**; **radius (r) = d ÷ 2**.',
      '**Circumference** (perimeter): **C = 2πr = πd** (units: **cm, m**).',
      '**Area**: **A = πr²** (units: **cm², m²**). Always check if the question gives **d** or **r**!',
    ],
    introduction:
      'Bicycle tyres, round dining tables, football centre circles, and water tanks all share the magical constant **π (pi ≈ 22/7 ≈ 3.142)** — the exact ratio of any circle’s rim to its width!',
    definitions: [
      {term: 'Radius (r)', meaning: 'Straight line from the **centre** to any point on the rim.'},
      {term: 'Diameter (d)', meaning: 'Chord passing straight **through the centre** (**d = 2r**).'},
      {term: 'Circumference (C)', meaning: 'Total distance **once around** a circle’s outer boundary.'},
    ],
    formulas: [
      {label: 'Circumference', expression: 'C = 2πr  =  πd', notes: 'Use **π = 22/7** when **r** or **d** is a multiple of **7**!'},
      {label: 'Area of Circle', expression: 'A = πr²', notes: 'Square **r FIRST**, then multiply by **π** (NOT `(πr)²`!).'},
    ],
    sections: [
      {
        heading: 'The Semicircle Perimeter Trap!',
        paragraphs: [
          'The **area** of a semicircle is simply **½πr²**. Its **perimeter**, however, is **curved arc + straight diameter** = **πr + 2r** (NEVER forget the flat straight bottom edge!).',
        ],
      },
      {
        heading: 'Rolling Wheels & Distance Covered',
        paragraphs: [
          'In **1 complete turn**, a wheel travels a distance equal to **1 circumference (πd)**. For **N turns**, total distance = **N × πd**!',
        ],
      },
    ],
    typesList: [
      {name: 'Full Circle', description: 'C = 2πr; A = πr².', example: 'r = 7 → C = 44 cm, A = 154 cm².'},
      {name: 'Semicircle', description: 'A = ½πr²; Perimeter = πr + d.', example: 'Half-circle window frame.'},
      {name: 'Annulus (Ring)', description: 'Outer circle minus inner circle.', example: 'A = π(R² − r²).'},
    ],
    characteristics: [
      'Use **r**, NOT **d**, inside **A = πr²**.',
      'Circumference uses plain units (**cm, m**); Area uses squared units (**cm², m²**).',
      'Memorise **r = 7 → C = 44, A = 154** for lightning speed!',
    ],
    advantages: [
      'Essential for wheel revolutions, roundabouts, tank bases, and pizza/cake comparisons.',
    ],
    disadvantages: [
      'Plugging diameter directly into πr² makes the area **4 times too large**!',
    ],
    table: {
      title: 'Fast π = 22/7 Reference Table',
      headers: ['Radius (r)', 'Diameter (d)', 'Circumference (2πr)', 'Area (πr²)'],
      rows: [
        ['7 cm', '14 cm', '44 cm', '154 cm²'],
        ['14 cm', '28 cm', '88 cm', '616 cm²'],
        ['21 cm', '42 cm', '132 cm', '1,386 cm²'],
      ],
    },
    diagram: {
      title: 'Parts of a Circle',
      ascii:
        '            .-------.\n' +
        '         .-' + "'" + '    ^    ' + "'" + '-.\n' +
        '        /       | r     \\   (Circumference C = 2πr)\n' +
        '       |------- o -------|  <-- Diameter d = 2r\n' +
        '        \\               /\n' +
        '         ' + "'" + '-._       _.-' + "'" + '\n' +
        '             ' + "'" + '-------' + "'" + '      Area A = πr²',
      description: 'Circle diagram marking centre o, radius r, full diameter d, outer circumference, and interior area.',
    },
    workedExamples: [
      {
        problem: 'Find the circumference and area of a circular mat of diameter 28 cm (take π = 22/7).',
        steps: [
          'Radius r = 28 ÷ 2 = 14 cm.',
          'Circumference C = πd = (22/7) × 28 = 22 × 4 = 88 cm.',
          'Area A = πr² = (22/7) × 14 × 14 = 22 × 28 = 616 cm².',
        ],
        answer: 'C = 88 cm; A = 616 cm².',
      },
      {
        problem: 'The circumference of a wheel is 132 cm (π = 22/7). Find its radius.',
        steps: [
          '2πr = 132 → 2 × (22/7) × r = 132.',
          '(44/7)r = 132 → r = (132 × 7) ÷ 44 = 3 × 7 = 21 cm.',
        ],
        answer: 'Radius = 21 cm.',
      },
    ],
    keyPoints: [
      '**r = d ÷ 2** — always halve diameter before **A = πr²**!',
      '**C = 2πr = πd** (units: cm/m); **A = πr²** (units: cm²/m²).',
      'Semicircle perimeter = **πr + 2r** (include the straight diameter!).',
      'Memorise **r = 7 → C = 44, A = 154**.',
    ],
    topicSummary: 'Circle calculations hinge on π (22/7 or 3.142), turning radius and diameter into circumference (2πr), area (πr²), semicircle perimeters, and wheel-revolution distances.',
    practiceQuestions: [
      {question: 'Find the circumference of a circle of radius 7 cm (π = 22/7).', answer: '2 × (22/7) × 7 = 44 cm.'},
      {question: 'Find the area of a circle of diameter 14 cm (π = 22/7).', answer: 'r = 7 cm; A = (22/7) × 49 = 154 cm².'},
      {question: 'Find the perimeter of a semicircle of diameter 14 cm (π = 22/7).', answer: 'Curved = 22 cm; + straight 14 cm = 36 cm.'},
      {question: 'A wheel of diameter 70 cm turns 10 times. How far does it travel in metres (π = 22/7)?', answer: '1 turn = (22/7)×70 = 220 cm = 2.2 m; 10 turns = 22 m.'},
      {question: 'A circle has area 616 cm² (π = 22/7). Find its radius.', answer: 'r² = 616 × 7/22 = 196 → r = 14 cm.'},
      {question: 'Use π = 3.14 to find the circumference of a circle of radius 10 cm.', answer: '2 × 3.14 × 10 = 62.8 cm.'},
    ],
  },
  {
    id: 'jss2-mathematics-t3-s6',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 6,
    title: 'Volume & Surface Area: Cylinders/Prisms',
    summary: 'Calculating volume (cross-section × length) and total/curved surface area for cubes, cuboids, triangular prisms, and cylinders, plus litres conversion.',
    readMinutes: 13,
    notes: [
      '**Universal Prism/Cylinder Volume**: **V = Area of cross-section × height/length**.',
      '**Cylinder**: **V = πr²h**; Curved Surface Area = **2πrh**; Closed Total SA = **2πr² + 2πrh**.',
      '**Capacity**: **1,000 cm³ = 1 litre**; **1 m³ = 1,000 litres**.',
    ],
    introduction:
      'How many litres of water fit inside an overhead **cylindrical tank**? How much sheet metal builds a paint tin or roofed **triangular tent**? **Volume and surface area** turn 3D solids into exact real-life measurements!',
    definitions: [
      {term: 'Volume', meaning: '3D space **inside** a solid, measured in **cubic units (cm³, m³)**.'},
      {term: 'Total Surface Area (TSA)', meaning: 'Sum of the areas of **all outer faces** covering a solid (**cm², m²**).'},
      {term: 'Uniform Cross-Section', meaning: 'Same flat shape sliced anywhere along a prism or cylinder.'},
    ],
    formulas: [
      {label: 'Cylinder Formulas', expression: 'V = πr²h   |   CSA = 2πrh   |   Closed TSA = 2πr(r + h)', notes: 'For an **open-top tank**, count only **ONE circular base** (**πr² + 2πrh**)!'},
      {label: 'Triangular Prism Volume', expression: 'V = (½ × b × h_tri) × Length', notes: 'Multiply the triangle face area by the prism length.'},
    ],
    sections: [
      {
        heading: 'Open vs Closed Cylindrical Cans',
        paragraphs: [
          'Always read carefully! A **closed tin** has **2 circles + 1 curved side** (`2πr² + 2πrh`). An **open bucket/tank** has **1 circle + 1 curved side** (`πr² + 2πrh`). A **hollow pipe** has **curved wall only** (`2πrh`)!',
        ],
      },
      {
        heading: 'Converting Cubic Centimetres to Litres',
        paragraphs: [
          'Since **1,000 cm³ = 1 L**, divide cm³ by **1,000** to get litres. A **1 m³** tank holds exactly **1,000 litres**!',
        ],
      },
    ],
    typesList: [
      {name: 'Cuboid / Cube', description: 'V = l × w × h; TSA = 2(lw + lh + wh).', example: 'Shoebox, water crate.'},
      {name: 'Cylinder', description: 'Circular base prism.', example: 'Drum, water tank, milk tin.'},
      {name: 'Triangular Prism', description: 'Triangle cross-section extended by length.', example: 'Camping tent, roof wedge.'},
    ],
    characteristics: [
      'Volume = **cubic** units (`cm³`, `m³`); Surface Area = **square** units (`cm²`, `m²`).',
      'Always match units of **r** and **h** before multiplying.',
      'Check **open vs closed** before computing surface area.',
    ],
    advantages: [
      'Directly measures tank capacity (litres), packaging cardboard, and sheet metal costs.',
    ],
    disadvantages: [
      'Using 2 circular ends on an open bucket or mixing m with cm ruins practical estimates.',
    ],
    table: {
      title: '3D Solid Formulas at a Glance',
      headers: ['Solid', 'Volume (cm³ / m³)', 'Surface Area (cm² / m²)'],
      rows: [
        ['Cube (side s)', 's³', '6s²'],
        ['Cuboid (l, w, h)', 'l × w × h', '2(lw + lh + wh)'],
        ['Cylinder (r, h)', 'πr²h', '2πrh (curved) | +2πr² (closed)'],
        ['Triangular prism', '(½bh) × L', '2 triangles + 3 rectangles'],
      ],
    },
    diagram: {
      title: 'Net of a Cylinder (Unrolled Curved Surface)',
      ascii:
        '       (Circle r)   Area = πr²\n' +
        '     +------------------------+\n' +
        '     |                        | h     Rect Area = 2πr × h\n' +
        '     +------------------------+\n' +
        '          width = 2πr\n' +
        '       (Circle r)   Area = πr²',
      description: 'Unrolled cylinder net showing the curved side opening into a rectangle of width 2πr and height h between two circular caps.',
    },
    workedExamples: [
      {
        problem: 'A closed cylindrical tank has radius 7 cm and height 10 cm (π = 22/7). Find its volume and total surface area.',
        steps: [
          'Volume = πr²h = (22/7) × 7 × 7 × 10 = 154 × 10 = 1,540 cm³ (1.54 L).',
          'TSA = 2πr² + 2πrh = 2(154) + 2(22/7)(7)(10) = 308 + 440 = 748 cm².',
        ],
        answer: 'Volume = 1,540 cm³; TSA = 748 cm².',
      },
    ],
    keyPoints: [
      '**Volume = Cross-section area × length/height** (in **cm³/m³**).',
      'Cylinder: **V = πr²h**; curved = **2πrh**; closed TSA = **2πr² + 2πrh**.',
      '**1,000 cm³ = 1 litre**; **1 m³ = 1,000 litres**.',
      'Check **open vs closed** tanks carefully!',
    ],
    topicSummary: 'Prisms and cylinders share V = cross-section × height, while unrolling their faces yields accurate curved and total surface areas essential for tank capacities and material sizing.',
    practiceQuestions: [
      {question: 'Find the volume of a cube of side 5 cm.', answer: '5³ = 125 cm³.'},
      {question: 'Find the volume of a cylinder of radius 7 cm and height 20 cm (π = 22/7).', answer: '(22/7) × 49 × 20 = 3,080 cm³.'},
      {question: 'Convert 3,080 cm³ to litres.', answer: '3.08 litres.'},
      {question: 'Find the curved surface area of a pipe of radius 7 cm and length 15 cm (π = 22/7).', answer: '2 × (22/7) × 7 × 15 = 660 cm².'},
      {question: 'A triangular prism has triangle base 6 cm, height 4 cm, and prism length 12 cm. Find its volume.', answer: '(½ × 6 × 4) × 12 = 12 × 12 = 144 cm³.'},
      {question: 'How many litres fit in a cuboidal tank 2 m × 1.5 m × 1 m?', answer: 'Volume = 3 m³ = 3,000 litres.'},
    ],
  },
  {
    id: 'jss2-mathematics-t3-s7',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 7,
    title: 'Probability Basics',
    summary: 'The probability scale (0 to 1), theoretical probability P(E) = favourable ÷ total outcomes, complementary events P(not E) = 1 − P(E), and dice/cards/balls.',
    readMinutes: 11,
    notes: [
      '**Probability** measures the **likelihood** of an event on a scale from **0 (impossible)** to **1 (certain)**.',
      'Formula: **P(E) = Number of favourable outcomes ÷ Total equally likely outcomes**.',
      '**P(not E) = 1 − P(E)** (probabilities of all outcomes always sum to **1**!).',
    ],
    introduction:
      'Tossing a fair coin, rolling a Ludo die for a `6`, or drawing a red ball blindly from a bag — **probability** replaces wild guessing with exact fractions, decimals, and percentages!',
    definitions: [
      {term: 'Sample Space', meaning: 'Set of **all possible outcomes** (e.g. fair die = `{1, 2, 3, 4, 5, 6}`).'},
      {term: 'Event', meaning: 'Specific outcome or group of outcomes being tested (e.g. rolling an even number).'},
      {term: 'Complementary Event', meaning: 'The event **"not E"**: **P(E) + P(not E) = 1**.'},
    ],
    formulas: [
      {label: 'Theoretical Probability', expression: 'P(E) = n(E) / n(S)', notes: 'Simplify final fractions to **lowest terms** — NEVER write a probability **> 1** or **< 0**!'},
    ],
    sections: [
      {
        heading: 'Three Formats for Probability Answers',
        paragraphs: [
          'A probability of getting Head on a fair coin can be written as **1/2**, **0.5**, or **50%** — **NEVER** as a ratio like `1:2` in standard exams unless asked for odds!',
        ],
      },
      {
        heading: 'Expected Frequency Over Many Trials',
        paragraphs: [
          'If **P(rain) = 0.2**, over **30 days** you expect rain on roughly **0.2 × 30 = 6 days**.',
        ],
      },
    ],
    typesList: [
      {name: 'Impossible (0)', description: 'Cannot ever happen.', example: 'Rolling a 9 on a standard 1–6 die.'},
      {name: 'Even Chance (0.5)', description: '50–50 likelihood.', example: 'Getting a Head on one fair coin toss.'},
      {name: 'Certain (1)', description: 'Guaranteed to happen.', example: 'Rolling a number less than 7 on a fair die.'},
    ],
    characteristics: [
      '**0 ≤ P(E) ≤ 1** always!',
      'Outcomes must be **equally likely** to use `n(E)/n(S)`.',
      'Reduce fractions completely (e.g., `2/6 → 1/3`).',
    ],
    advantages: [
      'Underpins weather forecasting, insurance, medical trials, sports strategy, and fair games.',
    ],
    disadvantages: [
      'Short streaks (e.g., 3 heads in a row) can fool people into expecting "Tails is due next".',
    ],
    table: {
      title: 'Standard Fair Die (1–6) Probabilities',
      headers: ['Event', 'Favourable', 'Probability'],
      rows: [
        ['Rolling a 4', '{4} → 1', '1/6'],
        ['Rolling an even number', '{2, 4, 6} → 3', '3/6 = 1/2'],
        ['Rolling a number > 4', '{5, 6} → 2', '2/6 = 1/3'],
        ['Rolling a prime number', '{2, 3, 5} → 3', '3/6 = 1/2'],
      ],
    },
    diagram: {
      title: 'The Probability Scale (0 to 1)',
      ascii:
        '   0           0.25         0.5          0.75          1\n' +
        '   |------------|------------|------------|------------|\n' +
        ' Impossible   Unlikely    Even chance   Likely       Certain',
      description: 'Number line from 0 (impossible) through 0.5 (even chance) to 1 (certain).',
    },
    workedExamples: [
      {
        problem: 'A bag holds 4 red, 6 blue, and 2 green balls. Find the probability of picking (a) a blue ball, (b) NOT a red ball.',
        steps: [
          'Total balls = 4 + 6 + 2 = 12.',
          '(a) P(Blue) = 6/12 = 1/2.',
          '(b) P(Red) = 4/12 = 1/3 → P(not Red) = 1 − 1/3 = 2/3.',
        ],
        answer: '(a) 1/2; (b) 2/3.',
      },
    ],
    keyPoints: [
      '**0 ≤ P(E) ≤ 1** — impossible = 0, certain = 1.',
      '**P(E) = favourable ÷ total** (reduce fractions!).',
      '**P(not E) = 1 − P(E)**.',
      'Expected count = **P(E) × number of trials**.',
    ],
    topicSummary: 'Probability quantifies chance from 0 to 1 using favourable divided by total equally likely outcomes, complemented by P(not E) = 1 − P(E) for predictions and games.',
    practiceQuestions: [
      {question: 'A fair die is rolled once. Find the probability of rolling a 5.', answer: '1/6.'},
      {question: 'What is the probability of rolling a multiple of 3 on a fair die?', answer: '{3, 6} → 2/6 = 1/3.'},
      {question: 'The probability of a team winning is 0.65. What is the probability it does NOT win?', answer: '1 − 0.65 = 0.35.'},
      {question: 'A card is picked from 52 playing cards. Find P(Ace).', answer: '4/52 = 1/13.'},
      {question: 'Can a probability equal 1.4? Why?', answer: 'No — probability always lies between 0 (impossible) and 1 (certain).'},
      {question: 'A letter is chosen randomly from "NIGERIA". Find P(vowel).', answer: 'Vowels: I, E, I, A (4) out of 7 → 4/7.'},
    ],
  },
  {
    id: 'jss2-mathematics-t3-s8',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'mathematics',
    order: 8,
    title: 'Statistics: Pie Charts & Bar Graphs',
    summary: 'Calculating sector angles (f/N × 360°), drawing & interpreting pie charts and bar charts, and computing mean, median, mode, and range.',
    readMinutes: 12,
    notes: [
      '**Pie chart sector angle** = **(Category ÷ Total) × 360°** (all angles MUST add to **360°**!).',
      '**Bar chart** bars have **EQUAL widths** and **EVEN gaps** between categories.',
      '**Mean** = sum ÷ count | **Median** = middle (sorted!) | **Mode** = most frequent | **Range** = Max − Min.',
    ],
    introduction:
      'Raw survey lists confuse everyone — turn 60 students’ favourite sports or a family’s monthly budget into a crisp **pie chart** or **bar graph**, and patterns leap straight off the page in one glance!',
    definitions: [
      {term: 'Pie Chart', meaning: 'Circular chart divided into **proportional sectors** summing to **360°**.'},
      {term: 'Bar Chart', meaning: 'Categorical display using **equal-width rectangular bars** whose heights show frequencies.'},
      {term: 'Mean / Median / Mode', meaning: '**Mean** = average; **Median** = sorted middle; **Mode** = highest frequency value.'},
    ],
    formulas: [
      {label: 'Pie Chart Angle', expression: 'Angle = (Frequency / Total) × 360°', notes: 'Reverse: **Frequency = (Angle / 360°) × Total**!'},
      {label: 'Mean & Range', expression: 'Mean = Σx / n   |   Range = Maximum − Minimum', notes: 'ALWAYS **sort data smallest→largest** before finding the **median**!'},
    ],
    sections: [
      {
        heading: 'Checking Your Pie Chart Table Before Drawing',
        paragraphs: [
          'Always compute **all sector angles** in a neat table FIRST, then add the angle column — if it equals **360° exactly**, grab your compass and protractor with confidence!',
        ],
      },
      {
        heading: 'Bar Chart vs Histogram Note',
        paragraphs: [
          'In JSS **bar charts**, categories (yam, rice, beans, plantain) are separated by **equal spaces**, and **both axes plus a clear title** must always be labelled.',
        ],
      },
    ],
    typesList: [
      {name: 'Pie Chart', description: 'Best for showing **shares/parts of a whole**.', example: 'Family monthly budget breakdown.'},
      {name: 'Bar Chart', description: 'Best for **comparing separate categories**.', example: 'Number of passes per subject.'},
      {name: 'Pictogram / Line Graph', description: 'Icons or trends over time.', example: 'Daily rainfall across a week.'},
    ],
    characteristics: [
      'Pie chart angles sum strictly to **360°**.',
      'Bar widths and gaps must be **uniform**.',
      'Every graph needs a **title, clear labels, and consistent scale**.',
    ],
    advantages: [
      'Simplifies large data tables into instant visual insights for schools, businesses, and governments.',
    ],
    disadvantages: [
      'Pie charts become cluttered with too many tiny slices (more than 6–7 categories).',
    ],
    table: {
      title: 'Sample Pie Chart Calculation (Total = 36 Pupils)',
      headers: ['Sport', 'Pupils (f)', 'Calculation', 'Angle'],
      rows: [
        ['Football', '18', '(18/36) × 360°', '180°'],
        ['Athletics', '9', '(9/36) × 360°', '90°'],
        ['Basketball', '6', '(6/36) × 360°', '60°'],
        ['Volleyball', '3', '(3/36) × 360°', '30°'],
      ],
    },
    diagram: {
      title: 'Simple Bar Chart of Favourite Sports',
      ascii:
        '   18 |  [###]\n' +
        '   12 |  [###]\n' +
        '    9 |  [###]   [###]\n' +
        '    6 |  [###]   [###]   [###]\n' +
        '    3 |  [###]   [###]   [###]   [###]\n' +
        '       +--------------------------------\n' +
        '          Foot    Athl    Bask    Voll',
      description: 'Vertical bar chart with equal-width separated bars showing category counts for four school sports.',
    },
    workedExamples: [
      {
        problem: 'In a pie chart representing 120 pupils, the angle for Science Club is 108°. How many pupils belong to Science Club?',
        steps: [
          'Frequency = (Angle ÷ 360°) × Total.',
          'Pupils = (108 ÷ 360) × 120 = 108 ÷ 3 = 36 pupils.',
        ],
        answer: '36 pupils.',
      },
      {
        problem: 'Find the mean, median, mode, and range of: 4, 7, 2, 7, 5.',
        steps: [
          'Sort: 2, 4, 5, 7, 7.',
          'Mean = (2+4+5+7+7) ÷ 5 = 25 ÷ 5 = 5.',
          'Median (middle) = 5; Mode (most frequent) = 7; Range = 7 − 2 = 5.',
        ],
        answer: 'Mean = 5, Median = 5, Mode = 7, Range = 5.',
      },
    ],
    keyPoints: [
      'Pie angle = **(f ÷ N) × 360°**; check total = **360°**.',
      'Reverse pie = **(Angle ÷ 360°) × Total**.',
      'Bar charts require **equal widths, even gaps, title, and labels**.',
      '**Sort data first** before picking the **median**!',
    ],
    topicSummary: 'Statistics summarises data visually with pie charts (360° sector angles) and bar graphs, alongside numerical summaries: mean, median, mode, and range.',
    practiceQuestions: [
      {question: 'In a pie chart for 60 items, what angle represents 15 items?', answer: '(15/60) × 360° = 90°.'},
      {question: 'A sector angle in a survey of 200 people is 72°. How many people does it represent?', answer: '(72/360) × 200 = 40 people.'},
      {question: 'Three angles of a 4-sector pie chart are 120°, 95°, and 85°. Find the fourth angle.', answer: '360° − (120 + 95 + 85) = 60°.'},
      {question: 'Find the median of 8, 3, 11, 5, 9.', answer: 'Sorted: 3, 5, 8, 9, 11 → median = 8.'},
      {question: 'Find the mean and range of 10, 14, 18, 22.', answer: 'Mean = 64/4 = 16; Range = 22 − 10 = 12.'},
      {question: 'State two essential features of a properly drawn bar chart.', answer: 'Title/axis labels and equal-width bars separated by even gaps (plus uniform scale).'},
    ],
  },
];
