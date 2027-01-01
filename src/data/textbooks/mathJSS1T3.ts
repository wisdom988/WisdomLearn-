import type {LessonTopic} from '../../types';

export const MATH_JSS1_T3_TOPICS: LessonTopic[] = [
  {
    id: 'jss1-mathematics-t3-s1',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 1,
    title: 'Plane Shapes & Properties',
    summary: 'Classifying triangles, quadrilaterals, circles, polygons, lines of symmetry, and key side/angle properties of flat 2D shapes.',
    readMinutes: 12,
    notes: [
      'A **plane shape** is completely flat (**2D** — length and width only, zero thickness).',
      'Angles inside **ANY triangle add up to `180°`**; inside **ANY quadrilateral add up to `360°`**!',
    ],
    introduction:
      'Look around your classroom: rectangular blackboards, circular wall clocks, triangular set-squares, and hexagonal tiles! Knowing **exact properties of plane shapes** unlocks perimeter, area, symmetry, and geometry proofs.',
    definitions: [
      {term: 'Polygon', meaning: 'Closed flat figure bounded by **3 or more straight line segments** (regular = all sides & angles equal).'},
      {term: 'Line of Symmetry', meaning: 'Fold line dividing a shape into two **identical mirror-image halves**.'},
      {term: 'Diameter vs Radius', meaning: '**Radius (r)** runs centre→edge; **Diameter (d = 2r)** crosses straight across through the centre.'},
      {term: 'Diagonal', meaning: 'Line joining two **non-adjacent** vertices of a polygon.'},
    ],
    formulas: [
      {label: 'Interior Angle Sums', expression: 'Triangle = 180°   |   Quadrilateral = 360°   |   n-gon = (n − 2) × 180°', notes: 'Pentagon (`5` sides) = `540°`; Hexagon (`6` sides) = `720°`.'},
    ],
    sections: [
      {
        heading: 'Three Classic Triangles by Sides',
        paragraphs: [
          '**Equilateral**: 3 equal sides, 3 angles of `60°`, 3 symmetry lines. **Isosceles**: 2 equal sides, 2 equal base angles, 1 symmetry line. **Scalene**: 3 unequal sides, 3 unequal angles, 0 symmetry lines.',
        ],
      },
      {
        heading: 'Distinguishing Special Quadrilaterals',
        paragraphs: [
          'A **square** is a super-shape (4 equal sides + 4 right angles). A **rhombus** is a tilted square (4 equal sides, opposite angles equal). A **parallelogram** has 2 pairs of parallel sides; a **trapezium** has **1 pair** of parallel sides.',
        ],
      },
    ],
    typesList: [
      {name: 'Square / Rectangle', description: 'All four angles equal 90°.', example: '4 / 2 lines of symmetry.'},
      {name: 'Rhombus / Parallelogram', description: 'Opposite sides parallel & equal.', example: 'Diamond kite / leaning rectangle.'},
      {name: 'Circle', description: 'Infinite lines of symmetry through centre.', example: 'Coin, bicycle wheel.'},
    ],
    characteristics: [
      'A **chord** joins two points on a circle circumference; the longest chord is the **diameter**.',
      'A **pentagon** has 5 sides, **hexagon** 6, **heptagon** 7, **octagon** 8.',
      'Every square qualifies as both a rectangle AND a rhombus.',
    ],
    advantages: [
      'Knowing shape symmetry speeds architectural, art, and area calculations dramatically.',
    ],
    disadvantages: [
      'Confusing a parallelogram (2 symmetry? NO — **0 lines of symmetry**!) with a rectangle is a classic exam trap.',
    ],
    table: {
      title: 'Quadrilateral Symmetry & Side Properties',
      headers: ['Shape', 'Equal Sides', 'All 90°?', 'Lines of Symmetry'],
      rows: [
        ['Square', 'All 4', 'YES', '4'],
        ['Rectangle', 'Opposite pairs', 'YES', '2'],
        ['Rhombus', 'All 4', 'NO', '2'],
        ['Parallelogram', 'Opposite pairs', 'NO', '0'],
        ['Kite', '2 adjacent pairs', 'NO', '1'],
      ],
    },
    diagram: {
      title: 'Circle Anatomy Labels',
      ascii: '          . - - - .\n       /    r |     \\   d = 2r (Diameter)\n      |-------+------|  (Circumference = boundary)\n       \\   Chord    /\n          \' - - - \'',
      description: 'Every radius from the centre to the circumference has the exact same length.',
    },
    workedExamples: [
      {
        problem: 'Two angles of an isosceles triangle are equal, and the third (vertex) angle measures `40°`. Find each base angle.',
        steps: [
          'Angle sum of triangle = `180°`.',
          'Sum of two equal base angles = `180° − 40° = 140°`.',
          'Each base angle = `140° ÷ 2 = 70°`.',
        ],
        answer: '70° each.',
      },
    ],
    keyPoints: [
      'Triangle angle sum = `180°`; quadrilateral = `360°`.',
      'Equilateral = 3 lines of symmetry; parallelogram = **0** lines of symmetry.',
      'Diameter = `2 × radius` and is the circle’s longest chord.',
      'Pentagon (5), Hexagon (6), Heptagon (7), Octagon (8).',
    ],
    topicSummary: 'Plane shapes are defined cleanly by side counts, parallel pairs, right angles, and lines of symmetry.',
    practiceQuestions: [
      {question: 'How many lines of symmetry does a rectangle have versus a parallelogram?', answer: 'Rectangle: 2 lines. Parallelogram: 0 lines.'},
      {question: 'Calculate the third angle of a triangle whose other two angles are 65° and 48°.', answer: '180 − (65 + 48) = 67°.'},
      {question: 'State the difference between a rhombus and a square.', answer: 'Both have 4 equal sides, but a square has four 90° right angles whereas a rhombus does not necessarily have 90° angles.'},
      {question: 'Find the diameter of a circle whose radius is 7.5 cm.', answer: 'd = 2 × 7.5 = 15 cm.'},
      {question: 'Name polygons with 5, 6, and 8 sides respectively.', answer: 'Pentagon (5), Hexagon (6), Octagon (8).'},
      {question: 'Three angles of a quadrilateral are 85°, 95°, and 110°. Find the fourth angle.', answer: '360 − (85 + 95 + 110) = 70°.'},
    ],
  },
  {
    id: 'jss1-mathematics-t3-s2',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 2,
    title: 'Perimeter of Plane Shapes',
    summary: 'Calculating outer boundary lengths of squares, rectangles, triangles, compound L-shapes, and circle circumferences (`πd` / `2πr`).',
    readMinutes: 12,
    notes: [
      '**Perimeter** = total distance **ALL the way AROUND** the outside boundary (unit: **`cm, m, km`** — NEVER `cm²`!).',
      'Always find **missing edges** on compound L-shapes before adding!',
    ],
    introduction:
      'Want to fence a school farm, hem a square handkerchief, or measure the metal rim of a bicycle tyre? You need **perimeter** — the exact length of the outer fence around any flat shape!',
    definitions: [
      {term: 'Perimeter', meaning: 'Sum of lengths of all outer edges enclosing a 2D figure.'},
      {term: 'Circumference (C)', meaning: 'Special perimeter name for a **circle** (`C = πd = 2πr`).'},
      {term: 'Pi (π)', meaning: 'Constant ratio of circumference to diameter (`π ≈ 22/7` or `3.14`).'},
    ],
    formulas: [
      {label: 'Standard Perimeter Formulas', expression: 'Square: 4s  |  Rectangle: 2(L+W)  |  Triangle: a+b+c  |  Circle: 2πr = πd', notes: 'Use `π = 22/7` whenever `r` or `d` is a **multiple of 7**!'},
    ],
    sections: [
      {
        heading: 'Compound Shapes Tip',
        paragraphs: [
          'Trace carefully around the **outer rim only** — NEVER add dashed internal divider lines! Vertical opposite edges must balance (`left total = right total`), and horizontal opposite edges must balance (`top total = bottom total`).',
        ],
      },
    ],
    typesList: [
      {name: 'Regular Polygon', description: 'Number of sides × side length (`n × s`).', example: 'Regular hexagon side 5 cm → 30 cm.'},
      {name: 'Semicircle Perimeter', description: 'Curved half-circle PLUS straight diameter (`πr + 2r`)!', example: 'Huge exam trap!'},
    ],
    characteristics: [
      'Perimeter carries **1D linear units** (`mm, cm, m, km`).',
      'Double-check whether units match across all sides before adding.',
      'For a semicircle, do NOT forget the straight flat base edge (`+ d`)!',
    ],
    advantages: [
      'Gives exact wire, ribbon, fencing, and running-track measurements.',
    ],
    disadvantages: [
      'Accidentally dropping one side on an L-shape leaves the fence short.',
    ],
    table: {
      title: 'Quick Perimeter Formula Sheet',
      headers: ['Shape', 'Formula'],
      rows: [
        ['Square (side s)', 'P = 4s'],
        ['Rectangle (L, W)', 'P = 2(L + W)'],
        ['Circle (radius r)', 'C = 2πr (= πd)'],
        ['Semicircle (closed)', 'P = πr + d'],
      ],
    },
    diagram: {
      title: 'Closed Semicircle Perimeter = Curved + Flat Edge',
      ascii: '       . - - - .\n     /           \\   Curved = πr\n    |-------------+  Flat   = 2r (diameter)\n          d = 2r',
      description: 'Always add the diameter `d` if the semicircle is closed along the bottom.',
    },
    workedExamples: [
      {
        problem: 'Calculate the circumference of a circular plate of radius `14 cm` (take `π = 22/7`).',
        steps: [
          '`C = 2πr = 2 × (22/7) × 14`.',
          'Cancel `14 ÷ 7 = 2` → `C = 2 × 22 × 2 = 88 cm`.',
        ],
        answer: '88 cm.',
      },
    ],
    keyPoints: [
      'Perimeter adds ONLY outer boundary sides.',
      'Use linear units (`cm, m`), never squared units.',
      'Pick `π = 22/7` for multiples of 7; `3.14` otherwise.',
      'Closed semicircle perimeter = `πr + d`.',
    ],
    topicSummary: 'Tracing outer boundaries and applying `2(L+W)` or `2πr` computes exact fencing and rim lengths.',
    practiceQuestions: [
      {question: 'Find the perimeter of a square of side 9.5 cm.', answer: '4 × 9.5 = 38 cm.'},
      {question: 'Find the perimeter of a rectangle 12 m long and 7 m wide.', answer: '2(12 + 7) = 38 m.'},
      {question: 'A wire bends into a square of side 11 cm. Find the radius if rebent into a circle (π = 22/7).', answer: 'P = 44 cm = 2×(22/7)×r → r = 7 cm.'},
      {question: 'Calculate the perimeter of an equilateral triangle of side 8 cm.', answer: '3 × 8 = 24 cm.'},
      {question: 'Find the circumference of a wheel of diameter 70 cm (π = 22/7).', answer: 'C = (22/7) × 70 = 220 cm.'},
      {question: 'A rectangle has perimeter 50 cm and length 15 cm. Find its width.', answer: '2(15 + W) = 50 → 15 + W = 25 → W = 10 cm.'},
    ],
  },
  {
    id: 'jss1-mathematics-t3-s3',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 3,
    title: 'Area of Plane Shapes',
    summary: 'Finding exact surface area of squares, rectangles, triangles, parallelograms, trapeziums, circles, and composite shapes in squared units.',
    readMinutes: 13,
    notes: [
      '**Area** measures the **flat space INSIDE** a shape — always write **squared units (`cm², m², km²`)**!',
      'Height **`h`** inside triangle/parallelogram/trapezium formulas MUST be the **perpendicular (`90°`) height**, NEVER a slanted side!',
    ],
    introduction:
      'Need to know how many floor tiles fit in a bedroom, how much paint covers a wall, or how big a rice plot is? You need **area** — counting exact `1 × 1` unit squares packed smoothly inside the boundary.',
    definitions: [
      {term: 'Area', meaning: 'Amount of flat 2D surface enclosed inside a closed shape (units: `mm², cm², m², hectares`).'},
      {term: 'Perpendicular Height (h)', meaning: 'Shortest vertical distance meeting the base at a **`90°` right angle**.'},
      {term: 'Hectare (ha)', meaning: 'Land area unit equal to **`10,000 m²`** (`100 m × 100 m`).'},
    ],
    formulas: [
      {label: 'Master 2D Area Bank', expression: 'Rect: L×W  |  Tri: ½bh  |  Parall: b×h  |  Trap: ½(a+b)h  |  Circle: πr²', notes: 'Convert `diameter → radius (r = d/2)` BEFORE squaring in `πr²`!'},
    ],
    sections: [
      {
        heading: 'Composite Area Strategy (Split or Subtract)',
        paragraphs: [
          'Break awkward L-shapes into two tidy **rectangles**, find each area, and **add**. For **shaded borders/frames**, compute **`Outer Area − Inner Unshaded Area`**!',
        ],
      },
    ],
    typesList: [
      {name: 'Addition Method', description: 'Slice compound shape into simple parts and sum.', example: 'L-shape = 2 rectangles.'},
      {name: 'Subtraction Method', description: 'Full rectangle minus cut-out hole/path.', example: 'Garden path border.'},
    ],
    characteristics: [
      '`1 m² = 100 × 100 = 10,000 cm²` (NOT `100 cm²`!).',
      'Doubling a square’s side multiplies its area by **`4×` (`2²`)**.',
      'Slant edges are distractions for area unless converted using Pythagoras later.',
    ],
    advantages: [
      'Provides exact quantities for tiling, flooring, roofing, painting, and fertiliser dosing.',
    ],
    disadvantages: [
      'Plugging diameter instead of radius into `πr²` makes the answer **4× too big**!',
    ],
    table: {
      title: 'Area Formula Quick Sheet',
      headers: ['Shape', 'Formula', 'Key Check'],
      rows: [
        ['Square', 's²', 's × s'],
        ['Rectangle', 'L × W', 'Same units!'],
        ['Triangle', '½ × b × h', '90° height h'],
        ['Parallelogram', 'b × h', 'NOT slant side'],
        ['Trapezium', '½(a + b) × h', 'a, b = parallel sides'],
        ['Circle', 'πr²', 'Halve d first!'],
      ],
    },
    diagram: {
      title: 'Triangle = Exact Half of Enclosing Rectangle',
      ascii: '  +------------+   Rectangle area = b × h\n  |          / |   Shaded triangle = ½ × b × h!\n  |________/___|\n        b',
      description: 'Every triangle covers exactly half the area of its matching base×height parallelogram/rectangle.',
    },
    workedExamples: [
      {
        problem: 'Find the area of a trapezium with parallel sides `8 cm` and `12 cm` and perpendicular height `5 cm`.',
        steps: [
          'Formula: `A = ½(a + b) × h`.',
          'Substitute: `A = ½(8 + 12) × 5 = ½(20) × 5`.',
          'Evaluate: `10 × 5 = 50 cm²`.',
        ],
        answer: '50 cm².',
      },
    ],
    keyPoints: [
      'Always use **squared units** (`cm², m²`) for area.',
      'Use **perpendicular `90°` height**, never slanted sides.',
      'Halve diameter to radius before computing `πr²`.',
      'Use Outer − Inner subtraction for borders and frames.',
    ],
    topicSummary: 'Standard area formulas and split/subtract tactics measure exact surface coverage for tiles, paint, and farmland.',
    practiceQuestions: [
      {question: 'Find the area of a rectangle 14 cm by 9 cm.', answer: '14 × 9 = 126 cm².'},
      {question: 'Find the area of a triangle of base 10 cm and perpendicular height 7 cm.', answer: '½ × 10 × 7 = 35 cm².'},
      {question: 'Find the area of a parallelogram with base 11 m and perpendicular height 6 m.', answer: '11 × 6 = 66 m².'},
      {question: 'Find the area of a circle of diameter 14 cm (π = 22/7).', answer: 'r = 7 cm → A = (22/7)×7×7 = 154 cm².'},
      {question: 'A rectangular room 6 m × 4 m has a square carpet of side 3 m inside. Find the uncovered floor area.', answer: '24 − 9 = 15 m².'},
      {question: 'A triangle has area 40 cm² and base 8 cm. Find its perpendicular height.', answer: '½(8)(h) = 40 → 4h = 40 → h = 10 cm.'},
    ],
  },
  {
    id: 'jss1-mathematics-t3-s4',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 4,
    title: 'Volume of Cubes & Cuboids',
    summary: 'Calculating 3D capacity/volume (`s³`, `L×W×H`), total surface area, edge/face/vertex counts, and litres-to-cm³ conversions.',
    readMinutes: 12,
    notes: [
      '**Volume** uses **cubic units (`cm³, m³`)**; **`1 litre = 1,000 cm³`**, **`1 m³ = 1,000 litres`**!',
      'Every cube and cuboid has **6 faces, 12 edges, and 8 vertices** (`V + F − E = 2`).',
    ],
    introduction:
      'Water tanks, classroom chalk boxes, shipping containers, and dice occupy **three dimensions** (length, width, height). Calculating **volume** tells you exactly how much water, sand, or goods fit inside!',
    definitions: [
      {term: 'Volume', meaning: 'Amount of 3D space enclosed inside a solid object (`mm³, cm³, m³`).'},
      {term: 'Cube', meaning: '3D box whose **6 faces are all identical squares** (`L = W = H = s`).'},
      {term: 'Cuboid (Rectangular Prism)', meaning: '3D box with **6 rectangular faces** where opposite faces match identically.'},
    ],
    formulas: [
      {label: 'Volume & Surface Area', expression: 'Cube: V = s³, TSA = 6s²   |   Cuboid: V = L×W×H, TSA = 2(LW + LH + WH)', notes: 'For an **open-top tank**, subtract one `L×W` lid face from TSA!'},
    ],
    sections: [
      {
        heading: 'Finding a Missing Dimension From Volume',
        paragraphs: [
          'If a water tank holds `120 m³` with length `6 m` and width `4 m`, depth `H = Volume ÷ (L × W) = 120 ÷ 24 = 5 m`!',
        ],
      },
    ],
    typesList: [
      {name: 'Cube', description: 'All 12 edges equal (`s`).', example: 'Sugar cube, die.'},
      {name: 'Cuboid', description: 'L, W, H may differ.', example: 'Brick, textbook, container.'},
    ],
    characteristics: [
      'A `10 cm × 10 cm × 10 cm` cube holds exactly **`1,000 cm³ = 1 litre`**.',
      'Doubling a cube’s side multiplies its volume by **`8×` (`2³`)**!',
      'Match all three units before multiplying.',
    ],
    advantages: [
      'Links geometric tank dimensions directly to litre capacity.',
    ],
    disadvantages: [
      'Mixing `m` with `cm` produces million-fold errors (`1 m³ = 1,000,000 cm³`!).',
    ],
    table: {
      title: 'Cube vs Cuboid Quick Table',
      headers: ['Property', 'Cube', 'Cuboid'],
      rows: [
        ['Faces / Edges / Vertices', '6 / 12 / 8', '6 / 12 / 8'],
        ['Volume', 's³', 'L × W × H'],
        ['Total Surface Area', '6s²', '2(LW + LH + WH)'],
      ],
    },
    diagram: {
      title: '3D Cuboid Box Dimensions',
      ascii: '       +-----------+\n      /           /|\n     +-----------+ | H (Height)\n     |           | +\n     |           |/ W (Width)\n     +-----------+\n           L (Length)',
      description: 'Multiplying Length × Width × Height counts unit cubes packed inside the box.',
    },
    workedExamples: [
      {
        problem: 'A rectangular tank measures `50 cm × 40 cm × 30 cm`. Calculate its capacity in **litres**.',
        steps: [
          'Volume in `cm³` = `50 × 40 × 30 = 60,000 cm³`.',
          'Convert to litres (`1 L = 1,000 cm³`): `60,000 ÷ 1,000 = 60 litres`.',
        ],
        answer: '60 litres.',
      },
    ],
    keyPoints: [
      'Cube & cuboid both have 6 faces, 12 edges, 8 vertices.',
      'Volume units are cubic (`cm³, m³`); `1,000 cm³ = 1 L`.',
      'Divide volume by `(L × W)` to find unknown height.',
      'Remember `TSA` excludes the lid when calculating open tanks.',
    ],
    topicSummary: 'Multiplying three matching dimensions computes exact box volumes, tank capacities in litres, and wrapping surface areas.',
    practiceQuestions: [
      {question: 'Find the volume and total surface area of a cube of side 5 cm.', answer: 'V = 5³ = 125 cm³. TSA = 6×25 = 150 cm².'},
      {question: 'Find the volume of a cuboid measuring 8 cm × 5 cm × 4 cm.', answer: '8 × 5 × 4 = 160 cm³.'},
      {question: 'How many litres of water fill a tank measuring 2 m × 1 m × 1.5 m?', answer: 'V = 3 m³ × 1,000 = 3,000 litres.'},
      {question: 'A cuboid of volume 180 cm³ has length 9 cm and width 5 cm. Find its height.', answer: '180 / (9×5) = 180 / 45 = 4 cm.'},
      {question: 'State the number of faces, edges, and vertices on a brick.', answer: '6 faces, 12 edges, 8 vertices.'},
      {question: 'How many small 2 cm cubes fit inside a large 6 cm cube?', answer: '(6³) / (2³) = 216 / 8 = 27 small cubes.'},
    ],
  },
  {
    id: 'jss1-mathematics-t3-s5',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 5,
    title: 'Angles & Measurement',
    summary: 'Classifying acute, right, obtuse, straight, and reflex angles, reading protractors, complementary/supplementary pairs, and angles at a point.',
    readMinutes: 12,
    notes: [
      '**Complementary** = sum **`90°`** (*Corner*). **Supplementary** = sum **`180°`** (*Straight line*). **Full turn** = **`360°`**!',
      'Always read the **protractor scale starting from `0°`** on the arm you aligned!',
    ],
    introduction:
      'Roof slopes, football kicks, compass bearings, and clock hands all rotate through **angles** measured in **degrees (`°`)**. Knowing exact angle types and pair rules lets you solve missing angles without even picking up a protractor!',
    definitions: [
      {term: 'Acute / Obtuse / Reflex', meaning: '**Acute**: `< 90°`. **Obtuse**: `90° < θ < 180°`. **Reflex**: `180° < θ < 360°`.'},
      {term: 'Complementary Angles', meaning: 'Two angles adding cleanly to **`90°`**.'},
      {term: 'Supplementary Angles', meaning: 'Two angles on a straight line adding cleanly to **`180°`**.'},
      {term: 'Vertically Opposite Angles', meaning: 'Opposite angles formed by two crossing straight lines — **ALWAYS EQUAL**!'},
    ],
    formulas: [
      {label: 'Angle Sum Rules', expression: 'Straight Line = 180°   |   Around a Point = 360°   |   Right Angle = 90°', notes: 'A clock hand moves `30°` every hour (`360° ÷ 12`).'},
    ],
    sections: [
      {
        heading: 'Reading a Protractor Accurately',
        paragraphs: [
          'Place the **crosshair centre** directly on the **vertex** and match one baseline strictly to **`0°`**. Decide mentally whether the angle looks **acute (<90°)** or **obtuse (>90°)** before reading the number so you never read the wrong inner/outer scale!',
        ],
      },
    ],
    typesList: [
      {name: 'Acute', description: 'Sharp corner (`0° < θ < 90°`).', example: '45°.'},
      {name: 'Right', description: 'Square corner (`90°`).', example: 'Doorframe.'},
      {name: 'Obtuse', description: 'Wide corner (`90° < θ < 180°`).', example: '125°.'},
      {name: 'Reflex', description: 'Past straight line (`180° < θ < 360°`).', example: '270°.'},
    ],
    characteristics: [
      'A straight line holds exactly **`180°`** (two right angles).',
      'Four right angles pack cleanly around any point (`4 × 90° = 360°`).',
      'State clear one-line geometry **reasons** alongside every calculated angle.',
    ],
    advantages: [
      'Allows instant calculation of unknown turns in construction, navigation, and proofs.',
    ],
    disadvantages: [
      'Reading the opposite protractor scale gives `180° − θ` (classic slip!).',
    ],
    table: {
      title: 'Angle Type Quick Classification',
      headers: ['Angle Size', 'Name'],
      rows: [
        ['1° – 89°', 'Acute'],
        ['90°', 'Right angle'],
        ['91° – 179°', 'Obtuse'],
        ['180°', 'Straight angle'],
        ['181° – 359°', 'Reflex'],
      ],
    },
    diagram: {
      title: 'Vertically Opposite Angles (X-Crossing)',
      ascii: '       \\  a  /\n     b  \\   /  b    =>  a = a   and   b = b  (Vertically opposite!)\n       /  a  \\          a + b = 180° (Straight line!)',
      description: 'Two intersecting lines produce two equal pairs of opposite angles.',
    },
    workedExamples: [
      {
        problem: 'Three angles meeting around a point measure `115°`, `85°`, and `x`. Find `x` and classify it.',
        steps: [
          'Sum around a point = `360°`.',
          '`115° + 85° + x = 360°` → `200° + x = 360°`.',
          '`x = 160°` (between 90° and 180° → **obtuse angle**).',
        ],
        answer: 'x = 160° (obtuse).',
      },
    ],
    keyPoints: [
      'Complementary = `90°`; Supplementary = `180°`; Point = `360°`.',
      'Vertically opposite angles are equal.',
      'Check visually whether an angle is acute or obtuse before reading a protractor.',
      'Clock hour spaces equal `30°` each.',
    ],
    topicSummary: 'Angle classifications, protractor alignment, and 90°/180°/360° rules solve geometric turns cleanly.',
    practiceQuestions: [
      {question: 'Classify each angle: 38°, 142°, 90°, 245°.', answer: 'Acute, obtuse, right, reflex.'},
      {question: 'Find the complement of 54° and the supplement of 54°.', answer: 'Complement = 36°; Supplement = 126°.'},
      {question: 'Two angles on a straight line measure 68° and y. Find y.', answer: 'y = 180 − 68 = 112°.'},
      {question: 'What angle separates the hour and minute hands of a clock at 4:00?', answer: '4 × 30° = 120°.'},
      {question: 'Two lines intersect forming an angle of 72°. State the other three angles.', answer: '72°, 108°, 108°.'},
      {question: 'Find x if 2x and 3x are complementary angles.', answer: '5x = 90° → x = 18°.'},
    ],
  },
  {
    id: 'jss1-mathematics-t3-s6',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 6,
    title: 'Parallel Lines & Transversals',
    summary: 'Identifying and solving corresponding (F), alternate (Z), and co-interior (C/U) angles created when a transversal crosses parallel lines.',
    readMinutes: 12,
    notes: [
      '**F-shape = Corresponding (EQUAL)** | **Z-shape = Alternate (EQUAL)** | **C/U-shape = Co-interior (SUM = `180°`)**!',
      'These rules apply **ONLY when the two lines carry parallel arrows (`>>`)**!',
    ],
    introduction:
      'Railway tracks, notebook rulings, and window louvres form **parallel lines** that never meet. Whenever a slanted stick (**transversal**) cuts across them, magic **equal and supplementary angle patterns** appear instantly!',
    definitions: [
      {term: 'Parallel Lines (`∥`)', meaning: 'Lines staying the **exact same perpendicular distance apart**, never meeting even extended infinitely.'},
      {term: 'Transversal', meaning: 'Straight line cutting across two or more other lines.'},
      {term: 'Corresponding Angles (F)', meaning: 'Angles in **matching corner positions** on parallel lines (**equal**).'},
      {term: 'Alternate Angles (Z)', meaning: 'Angles on **opposite sides** inside parallel lines (**equal**).'},
      {term: 'Co-interior / Allied Angles (C)', meaning: 'Angles on the **same side** between parallel lines (**add up to `180°`**).'},
    ],
    formulas: [
      {label: 'F–Z–C Parallel Memory Key', expression: 'Corresponding (F): a = b  |  Alternate (Z): a = b  |  Co-interior (C): a + b = 180°', notes: 'Always write the **exact angle-rule reason** beside your answer!'},
    ],
    sections: [
      {
        heading: 'Fast Sanity Check With Acute vs Obtuse',
        paragraphs: [
          'A transversal crossing parallel lines produces **only TWO angle sizes total**: four identical acute angles and four identical obtuse angles (adding to `180°`). Spot visually whether your target angle matches the acute or obtuse set!',
        ],
      },
    ],
    typesList: [
      {name: 'Corresponding (F-Angles)', description: 'Same position at both intersections; equal.', example: 'Top-right matches top-right.'},
      {name: 'Alternate Interior (Z-Angles)', description: 'Opposite sides inside parallel strip; equal.', example: 'Sharp Z corners.'},
      {name: 'Co-interior (C-Angles)', description: 'Same side inside strip; sum = 180°.', example: 'Not equal unless 90°!'},
    ],
    characteristics: [
      'Arrows (`>` or `>>`) mark parallel lines in exam diagrams.',
      'Combining F/Z/C with straight-line (`180°`) and vertically opposite solves every figure.',
      'Never assume lines are parallel just because they *look* flat — check arrows!',
    ],
    advantages: [
      'Deduces hidden engineering and map angles rapidly with zero measuring tools.',
    ],
    disadvantages: [
      'Treating co-interior (C) angles as equal instead of supplementary (`180°`) is the top geometry slip.',
    ],
    table: {
      title: 'Parallel Line Angle Rules Summary',
      headers: ['Pattern Letter', 'Formal Name', 'Relationship'],
      rows: [
        ['F', 'Corresponding angles', 'Equal (a = b)'],
        ['Z', 'Alternate angles', 'Equal (a = b)'],
        ['C / U', 'Co-interior (allied)', 'Sum = 180° (a + b = 180°)'],
        ['X', 'Vertically opposite', 'Equal (a = b)'],
      ],
    },
    diagram: {
      title: 'Transversal Cutting Parallel Lines',
      ascii: '  ----- > ---- a / b -----\n                /   (Parallel lines!)\n  ----- > --- c / d ------\n\n  b = d (Corresponding F) | b = c (Alternate Z) | a + c = 180° (Co-interior C)',
      description: 'Corresponding, alternate, and co-interior angles lock all eight corners from just one known angle.',
    },
    workedExamples: [
      {
        problem: 'A transversal cuts two parallel lines. One interior angle is `65°`. Find (a) its alternate angle, (b) its co-interior partner.',
        steps: [
          '(a) Alternate (Z) angles are equal → **`65°`**.',
          '(b) Co-interior (C) angles add to `180°` → `180° − 65° =` **`115°`**.',
        ],
        answer: '(a) 65°; (b) 115°.',
      },
    ],
    keyPoints: [
      'Corresponding (F) and Alternate (Z) angles are **equal**.',
      'Co-interior (C) angles **sum to `180°`**.',
      'Check for parallel arrow markers (`>`) first.',
      'Always quote the named geometric reason for marks.',
    ],
    topicSummary: 'The F, Z, and C transversal rules unlock every angle along parallel lines accurately.',
    practiceQuestions: [
      {question: 'Two parallel lines cut by a transversal give a corresponding angle of 58°. What is its partner?', answer: '58° (corresponding angles are equal).'},
      {question: 'Find the co-interior angle paired with 124° between parallel lines.', answer: '180 − 124 = 56°.'},
      {question: 'An alternate angle measures 3x and its partner measures 105°. Solve for x.', answer: '3x = 105 → x = 35°.'},
      {question: 'Two co-interior angles measure x and (2x + 30°). Find both angles.', answer: '3x + 30 = 180 → x = 50°; angles are 50° and 130°.'},
      {question: 'Why are two lines NOT guaranteed parallel if two crossing angles look roughly equal?', answer: 'Diagrams are not drawn to scale; parallel rules hold only when arrow marks or exact equal F/Z angles are given.'},
      {question: 'If one of the 8 angles formed by a transversal on parallel lines is 40°, list the only two angle sizes present.', answer: '40° (four acute) and 140° (four obtuse).'},
    ],
  },
  {
    id: 'jss1-mathematics-t3-s7',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 7,
    title: 'Data Collection & Tally Charts',
    summary: 'Collecting raw data, building clean frequency tally tables (bundles of 5), reading pictograms and bar charts accurately.',
    readMinutes: 11,
    notes: [
      'Always cross every **5th tally mark diagonally** (`卌` = 5) so bundles count instantly in fives!',
      'Confirm the **sum of frequencies** equals the **total raw data count**!',
    ],
    introduction:
      'Schools track attendance, hospitals track malaria cases, and businesses track bestselling snacks — all starting by turning messy **raw data lists** into neat **tally charts, frequency tables, and bar charts**!',
    definitions: [
      {term: 'Raw Data', meaning: 'Unorganised list of original observations or numbers straight from a survey.'},
      {term: 'Tally Marks', meaning: 'Quick counting strokes grouped in **fives (`||||/` = 5)**.'},
      {term: 'Frequency (f)', meaning: 'Total count of how many times a specific value or category appears.'},
      {term: 'Bar Chart', meaning: 'Graph using equal-width separated rectangular bars whose heights match frequency.'},
    ],
    formulas: [
      {label: 'Total Observations Check', expression: 'Total Data Count N = Σf (Sum of all frequencies)', notes: 'If `Σf ≠ N`, one observation was missed or double-counted!'},
    ],
    sections: [
      {
        heading: 'Rules for Neat Exam Bar Charts',
        paragraphs: [
          '1) Give a clear **title**. 2) Label both axes. 3) Keep bars **equal width** with **equal gaps** between them. 4) Choose a tidy vertical scale (`1, 2, 5, 10` per unit) starting at **`0`**!',
        ],
      },
    ],
    typesList: [
      {name: 'Frequency Table', description: 'Category | Tally | Frequency columns.', example: 'Shoe sizes in JSS1.'},
      {name: 'Pictogram', description: 'Uses repeated icon symbols + mandatory **Key**.', example: '1 ball = 2 students.'},
      {name: 'Bar Chart', description: 'Separated vertical/horizontal bars.', example: 'Favourite subjects.'},
    ],
    characteristics: [
      'Always include a **Key** on every pictogram.',
      'Strike out each raw item lightly as you tally it to avoid skipping values.',
      'Sum of frequencies must always equal total surveyed items.',
    ],
    advantages: [
      'Turns confusing pages of survey replies into instant visual patterns.',
    ],
    disadvantages: [
      'Missing a pictogram key renders the entire chart unreadable.',
    ],
    table: {
      title: 'Sample Frequency Table (Favourite Fruit)',
      headers: ['Fruit', 'Tally', 'Frequency (f)'],
      rows: [
        ['Mango', '||||/  ||', '7'],
        ['Orange', '||||/', '5'],
        ['Banana', '||||/  |||', '8'],
        ['Total', '—', '20'],
      ],
    },
    diagram: {
      title: 'Simple Bar Chart Sketch',
      ascii: '  Freq |\n    8  |                [###]\n    6  |    [###]       [###]\n    4  |    [###] [###] [###]\n    2  |    [###] [###] [###]\n    0  +-------------------------\n           Mango  Org   Banana',
      description: 'Equal bar widths and clean gaps highlight the tallest category immediately.',
    },
    workedExamples: [
      {
        problem: 'Test scores (out of 5) for 10 students are: `3, 5, 4, 3, 2, 5, 3, 4, 3, 5`. Organise into a frequency table and check the total.',
        steps: [
          'Score `2`: appears `1` time (`f=1`). Score `3`: `4` times (`f=4`).',
          'Score `4`: `2` times (`f=2`). Score `5`: `3` times (`f=3`).',
          'Check sum: `1 + 4 + 2 + 3 = 10` matches 10 students ✓!',
        ],
        answer: 'Frequencies: 2→1, 3→4, 4→2, 5→3 (Total = 10).',
      },
    ],
    keyPoints: [
      'Bundle tally marks in fives (`||||/`).',
      'Always verify `Σf = total raw count`.',
      'Bar charts keep equal widths, equal gaps, and start at `0`.',
      'Pictograms always require a clear Key.',
    ],
    topicSummary: 'Tally charts, frequency tables, pictograms, and bar charts organise raw surveys into crisp visual insight.',
    practiceQuestions: [
      {question: 'Why are tally marks crossed diagonally on every fifth stroke?', answer: 'Grouping into fives lets you count totals quickly and accurately by skip-counting (5, 10, 15...).'},
      {question: 'A pictogram key states "1 book icon = 4 students". How many students do 3½ icons represent?', answer: '3.5 × 4 = 14 students.'},
      {question: 'Frequencies of colours in a survey are Red=6, Blue=9, Green=5. How many students were surveyed?', answer: '6 + 9 + 5 = 20 students.'},
      {question: 'State two essential features that every drawn bar chart must include.', answer: 'Descriptive title, labelled axes with uniform scale starting at 0, equal bar widths, and even spacing gaps.'},
      {question: 'From the raw list: 4, 2, 4, 1, 4, 2, 3, 4 — find the frequency of 4.', answer: '4 appears 4 times (f = 4).'},
      {question: 'How can you catch a missing data value right after completing a tally table?', answer: 'Check whether the sum of the frequency column equals the total number of raw items listed.'},
    ],
  },
  {
    id: 'jss1-mathematics-t3-s8',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 8,
    title: 'Mean, Median & Mode Intro',
    summary: 'Computing mean, median, mode, and range from raw data sets and choosing the best average for everyday comparisons.',
    readMinutes: 12,
    notes: [
      '**Mean** = Sum ÷ Count | **Median** = **Middle after sorting!** | **Mode** = **Most frequent** | **Range** = **Highest − Lowest**!',
      'ALWAYS sort data from **smallest to largest** BEFORE hunting for the median!',
    ],
    introduction:
      'When two classes compare exam results, one single summary number helps everyone judge performance fairly. **Mean, median, and mode** measure the *centre*, while **range** measures the *spread*!',
    definitions: [
      {term: 'Mean', meaning: 'Arithmetic average: **`Sum of all values ÷ Number of values`**.'},
      {term: 'Median', meaning: 'Exact **middle value** once data is arranged in ascending/descending order.'},
      {term: 'Mode', meaning: 'Value appearing **most frequently** (data can have 1 mode, 2 bimodal, or none).'},
      {term: 'Range', meaning: 'Spread of data: **`Largest value − Smallest value`**.'},
    ],
    formulas: [
      {label: 'Four Core Statistics', expression: 'Mean = Σx / n   |   Median = middle (or avg of 2 middle)   |   Range = Max − Min', notes: 'For an **even count `n`**, average the **two middle numbers**!'},
    ],
    sections: [
      {
        heading: 'Spotting When Mean Gets Fooled by Outliers',
        paragraphs: [
          'If 4 workers earn `₦50k` and 1 boss earns `₦1,000k`, the **mean** looks high (`₦240k`), hiding reality! The **median (`₦50k`)** gives the truest typical worker wage.',
        ],
      },
    ],
    typesList: [
      {name: 'Mean', description: 'Uses every single data value.', example: 'Class average score.'},
      {name: 'Median', description: 'Ignores extreme outliers.', example: 'Typical household income.'},
      {name: 'Mode', description: 'Works even on non-number categories!', example: 'Most popular shoe size.'},
    ],
    characteristics: [
      'Range is a measure of **spread**, NOT an average!',
      'Sorting data first finds median, range, and mode simultaneously.',
      'Mean does not have to appear inside the original data list.',
    ],
    advantages: [
      'Summarises large data lists into one fast digestible number.',
    ],
    disadvantages: [
      'Forgetting to sort numbers before picking the middle ruins the median completely.',
    ],
    table: {
      title: 'Quick Comparison of Averages & Spread',
      headers: ['Measure', 'How to Find', 'Memory Word'],
      rows: [
        ['Mean', 'Add all ÷ count', 'Fair share'],
        ['Median', 'Sort → middle value', 'Middle'],
        ['Mode', 'Most repeated item', 'Most'],
        ['Range', 'Max − Min', 'Spread'],
      ],
    },
    diagram: {
      title: 'Finding Median for Odd vs Even Counts',
      ascii: '  Odd  (5): 2, 4, [6], 8, 9      => Median = 6\n  Even (6): 2, 4, [6, 8], 9, 10  => Median = (6+8)/2 = 7',
      description: 'Always arrange in ascending order first before crossing ends inward.',
    },
    workedExamples: [
      {
        problem: 'Find the mean, median, mode, and range of: `7, 3, 9, 5, 7, 11`.',
        steps: [
          'Sort ascending: **`3, 5, 7, 7, 9, 11`** (`n = 6`).',
          'Mean: `(3+5+7+7+9+11) / 6 = 42 / 6 = 7`.',
          'Median: average of 3rd & 4th (`7` and `7`) = **`7`**.',
          'Mode = **`7`** (appears twice). Range = `11 − 3 =` **`8`**.',
        ],
        answer: 'Mean = 7, Median = 7, Mode = 7, Range = 8.',
      },
    ],
    keyPoints: [
      'Always sort ascending before finding the median.',
      'Average the two middle numbers when `n` is even.',
      'Mode works on text categories like favourite colours too.',
      'Range (`Max − Min`) measures spread, not average.',
    ],
    topicSummary: 'Mean, median, mode, and range turn raw data sets into accurate centre and spread summaries.',
    practiceQuestions: [
      {question: 'Find the mean of 8, 12, 15, 9, and 16.', answer: '60 / 5 = 12.'},
      {question: 'Find the median of 14, 5, 9, 20, 11.', answer: 'Sorted: 5, 9, 11, 14, 20 → Median = 11.'},
      {question: 'Find the median of 4, 8, 10, 14.', answer: '(8 + 10) / 2 = 9.'},
      {question: 'Find the mode and range of 6, 3, 8, 6, 9, 2, 6, 4.', answer: 'Mode = 6; Range = 9 − 2 = 7.'},
      {question: 'The mean of 4 numbers is 10. Three of them are 8, 12, and 7. Find the fourth number.', answer: 'Total = 4 × 10 = 40. Fourth = 40 − (8+12+7) = 13.'},
      {question: 'Which average is best for finding the most popular dress size stocked in a boutique?', answer: 'Mode (shows the single most frequently bought size).'},
    ],
  },
];
