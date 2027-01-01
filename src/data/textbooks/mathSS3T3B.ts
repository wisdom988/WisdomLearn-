import type { LessonTopic } from '../../types';

export const MATH_SS3_T3B_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-mathematics-t3-s2',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 21,
    title: 'Constructions & Loci WAEC Drills',
    summary:
      'Compass-and-straightedge constructions (bisectors, 60°/90°/45°/30°/75° angles), triangles and quadrilaterals, inscribed/circumscribed circles, and compound locus regions.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every WAEC Paper II Theory examination awards 12 full marks for a ruler-and-compasses construction and locus question—provided all faint construction arcs stay cleanly visible! Understanding how the four fundamental loci locate exact fence boundaries, radar ranges, and inscribed circles turns geometric drafting into guaranteed marks.',
    definitions: [
      {
        term: 'Locus',
        meaning: 'The exact geometric path or boundary traced by all points satisfying a stated distance or angle condition.',
      },
      {
        term: 'Perpendicular Bisector of AB',
        meaning: 'Locus of points equidistant from two fixed points A and B (cuts AB at 90° through its midpoint).',
      },
      {
        term: 'Angle Bisector of ∠ABC',
        meaning: 'Locus of points equidistant from two intersecting lines AB and BC (splits ∠ABC into two equal halves).',
      },
      {
        term: 'Circle / Parallel Band Loci',
        meaning: 'Equidistant from ONE fixed point P ⇒ circle centred at P; equidistant from ONE straight line AB ⇒ two parallel lines on opposite sides of AB.',
      },
      {
        term: 'Circumcircle vs Incircle',
        meaning: 'Circumcircle passes through all 3 triangle vertices (centre = perpendicular bisectors’ meet); Incircle touches all 3 sides (centre = angle bisectors’ meet).',
      },
    ],
    formulas: [
      {
        label: 'Four Fundamental 2D Loci',
        expression: '1 pt → Circle  |  2 pts → ⊥ Bisector  |  1 line → Parallel pair  |  2 lines → Angle Bisector',
        notes: 'Memorize this 4-item mapping—it solves 100% of WAEC locus intersections!',
      },
      {
        label: 'Compass Angle Chain',
        expression: '60° (equilateral arc) → bisect → 30° → bisect → 15°;   90° (⊥ line) → bisect → 45°;   60° + 15° = 75°',
        notes: 'Combine 90° and 60°/45° cleanly to build 75°, 105°, 120°, 135°, 150° without a protractor!',
      },
      {
        label: 'Inequality Locus Regions',
        expression: '"Nearer to A than B" ⇒ half-plane on A’s side of ⊥ bisector',
        notes: 'Test one clear vertex (like A itself) to be 100% sure which side to shade!',
      },
    ],
    sections: [
      {
        heading: 'Constructing Exact Angles & Inscribed/Circumscribed Circles',
        paragraphs: [
          'Never erase compass arcs in WAEC! To construct 60° at A, swing arc from A crossing AB at P; keeping the EXACT radius, swing from P to cross the first arc at Q; line AQ makes 60°. Extending arc to second cut gives 120°; bisecting 60° gives 30°; bisecting 30° on top of 60° builds 75°, or bisecting 90° and 120° builds 105°.',
          'For a circumcircle, construct perpendicular bisectors of ANY two sides (say AB and BC) meeting at circumcentre O, then set compass radius = OA and sweep through A, B, C. For an incircle, bisect two interior angles to meet at incentre I, drop a perpendicular from I onto side AB at D, and draw circle radius ID touching all three sides.',
        ],
      },
      {
        heading: 'Intersecting Compound Loci & Shaded Inequality Regions',
        paragraphs: [
          'A typical WAEC locus problem draws triangle ABC, then asks for: (i) l₁ equidistant from A and B (perpendicular bisector of AB), (ii) l₂ equidistant from AB and BC (bisector of ∠ABC), and (iii) shade the region inside ΔABC that is nearer to A than B AND within 4 cm of B.',
          'First sketch dashed/solid loci accurately. "Nearer to A than B" selects A’s side of l₁; "within 4 cm of B" selects the interior of circle centre B radius 4 cm. The double-satisfied overlap is shaded neatly inside the triangle.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Equidistant from Two Points (A, B)',
        description: 'Perpendicular bisector of segment AB.',
        example: 'Nearer to A than B ⇒ side containing A.',
      },
      {
        name: 'Equidistant from Two Lines (AB, AC)',
        description: 'Internal bisector of ∠BAC.',
        example: 'Nearer to AB than AC ⇒ sector bordering AB.',
      },
      {
        name: 'Constant Angle Subtended at P (∠APB = 90°)',
        description: 'Circle having AB as diameter (Thales’ theorem).',
        example: 'Every point on semicircle forms a 90° triangle with diameter AB.',
      },
    ],
    characteristics: [
      'Sharp HB pencil + tight compass hinge prevent slipping arcs',
      'Leave ALL intersecting construction arcs clearly visible for full method marks',
      'Drop perpendicular to side FIRST before setting incircle radius',
      'Label every locus line l₁, l₂ and final intersection point X explicitly',
    ],
    advantages: [
      '4-locus rule maps verbal descriptions immediately to ruler-and-compass steps',
      'Method marks are generous when accurate arcs are visible even if final measurement varies ±0.1 cm',
      'Point-testing ("is A itself nearer to A than B?") eliminates shading mistakes',
    ],
    disadvantages: [
      'Using a protractor when asked to "construct using ruler and a pair of compasses only" (zero construction marks!)',
      'Setting incircle radius equal to incentre-to-vertex instead of perpendicular distance to side',
      'Rubbing out construction arcs for "neatness"',
    ],
    table: {
      title: 'The Four Standard Loci Reference',
      headers: ['Verbal Clue', 'Geometric Locus', 'Compass Step'],
      rows: [
        ['Fixed distance r from point P', 'Circle centre P, radius r', 'Sweep radius r around P'],
        ['Equidistant from A and B', 'Perpendicular bisector of AB', 'Equal arcs > ½AB from A & B'],
        ['Equidistant from lines AB & BC', 'Angle bisector of ∠ABC', 'Arc on arms from B, then cross arcs'],
        ['Fixed distance d from line PQ', 'Two lines parallel to PQ at d', 'Construct ⊥ at P & Q, mark d'],
      ],
    },
    diagram: {
      title: 'Perpendicular & Angle Bisector Constructions',
      ascii: `         X                  C /
         │                   /  / (Bisector)
  A ─────┼───── B           /  /
         │                 B──●───── A
         Y                 (Arc cuts arms equal distances from B)`,
      description: 'Crossing arcs locate points equidistant from two points (left) or from two angle arms (right).',
    },
    workedExamples: [
      {
        problem: 'Explain step-by-step how to construct an angle of 105° at point A on ray AB using ruler and compasses only.',
        steps: [
          'Construct a 90° perpendicular ray AT at A using arcs on extended line through A.',
          'From A, swing original arc from AB through AT; mark 60° arc on the 0°-to-AT sweep, and step once more from 60° to locate 120° ray AQ.',
          'Note that 105° sits exactly halfway between 90° and 120° (since (90+120)/2 = 105°)!',
          'Bisect the 30° angle between the 90° ray AT and 120° ray AQ to draw the 105° ray.',
        ],
        answer: 'Bisect between 90° and 120° rays (or construct 60° + 45°).',
      },
      {
        problem: 'In ΔPQR, point T satisfies: (i) equidistant from PQ and PR, and (ii) 5 cm from P. Identify the construction for T.',
        steps: [
          'Condition (i): T lies on the angle bisector of ∠QPR.',
          'Condition (ii): T lies on the circle with centre P and radius 5 cm.',
          'Point T is the intersection where the bisector of ∠QPR cuts the 5 cm circle.',
        ],
        answer: 'Intersection of ∠QPR bisector and circle centre P, radius 5 cm.',
      },
    ],
    keyPoints: [
      'Never erase faint compass construction arcs',
      '1 pt → circle; 2 pts → ⊥ bisector; 1 line → parallels; 2 lines → angle bisector',
      'Incircle radius = perpendicular distance from incentre to ANY side',
      'Circumcircle centre = intersection of two perpendicular bisectors of sides',
      'Test a corner point to confirm which side of an inequality locus to shade',
    ],
    topicSummary:
      'Geometric constructions and loci combine compass-built angles, triangle circles, and intersecting distance rules to locate exact points and shaded regions.',
    practiceQuestions: [
      {
        question: 'What is the locus of all points equidistant from two intersecting roads?',
        answer: 'The pair of perpendicular angle bisectors of the angles between the roads.',
        explanation: 'Equidistant from two intersecting lines defines their angle bisectors.',
      },
      {
        question: 'Which intersection locates the centre of a triangle’s inscribed circle (incircle)?',
        answer: 'Intersection of the internal angle bisectors.',
        explanation: 'The incentre is equidistant from all three sides.',
      },
      {
        question: 'Which two standard compass angles can be bisected together to construct 75°?',
        answer: '60° and 90°',
        explanation: '½(60° + 90°) = 75°.',
      },
      {
        question: 'A treasure lies inside square ABCD nearer to vertex A than B, and within 3 cm of line CD. Name the two boundary loci.',
        answer: 'Perpendicular bisector of AB, and a line parallel to CD at distance 3 cm inside the square.',
        explanation: '2 points → ⊥ bisector; 1 line → parallel line.',
      },
      {
        question: 'What is the locus of P such that ∠APB = 90° for fixed segment AB?',
        answer: 'A circle with AB as diameter (excluding A and B).',
        explanation: 'Angle in a semicircle equals 90°.',
      },
      {
        question: 'To construct 22.5° with ruler and compasses, which angle do you bisect twice?',
        answer: '90° (90° → 45° → 22.5°).',
        explanation: '90° ÷ 4 = 22.5°.',
      },
    ],
  },
  {
    id: 'ss3-mathematics-t3-s3',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 22,
    title: 'Trig Identities & Bearings Review',
    summary:
      'Pythagorean identities (sin²θ + cos²θ = 1), special angles 30°/45°/60°, sine and cosine rules, ambiguous case, 3D elevation triangles, and three-figure bearings.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Trigonometry and bearings account for one of the highest mark shares in WAEC Paper II—spanning acute/obtuse triangle solving, tower elevation in 3D, ship navigation triangles, and exact surd identities. Combining ASTC quadrant signs with Sine/Cosine Rule decision paths eliminates all angle ambiguity.',
    definitions: [
      {
        term: 'Three-Figure Bearing',
        meaning: 'Clockwise angle measured strictly from TRUE NORTH (000°–360°) written with three digits (e.g., 042°, 215°).',
      },
      {
        term: 'Back Bearing (Reverse Bearing)',
        meaning: 'Bearing of A from B given bearing θ of B from A: add 180° if θ < 180°, or subtract 180° if θ ≥ 180°.',
      },
      {
        term: 'Pythagorean Identity',
        meaning: 'sin²θ + cos²θ ≡ 1, yielding 1 + tan²θ ≡ sec²θ and 1 + cot²θ ≡ csc²θ.',
      },
      {
        term: 'Sine Rule',
        meaning: 'a / sin A = b / sin B = c / sin C = 2R (used when an opposite side–angle pair is known).',
      },
      {
        term: 'Cosine Rule',
        meaning: 'a² = b² + c² − 2bc cos A, or cos A = (b² + c² − a²) / (2bc) (used for SAS or SSS triangles).',
      },
    ],
    formulas: [
      {
        label: 'Cosine Rule (Side & Angle Forms)',
        expression: 'a² = b² + c² − 2bc cos A   |   cos A = (b² + c² − a²) / (2bc)',
        notes: 'Angle A > 90° makes cos A NEGATIVE—carefully handle minus × minus = plus!',
      },
      {
        label: 'Trig Area of Any Triangle',
        expression: 'Area = ½ ab sin C',
        notes: 'Requires TWO sides (a, b) and their INCLUDED angle C.',
      },
      {
        label: 'ASTC Quadrant Signs',
        expression: 'Q1 (0°–90°): All +  |  Q2 (90°–180°): Sin +  |  Q3: Tan +  |  Q4: Cos +',
        notes: 'Remember sin(180° − θ) = sin θ, cos(180° − θ) = −cos θ.',
      },
    ],
    sections: [
      {
        heading: 'Choosing Sine Rule vs Cosine Rule & Avoiding Bearing Blunders',
        paragraphs: [
          'Always draw a vertical North arrow at EVERY station mentioned ("from A" ⇒ draw North at A; "from B" ⇒ draw North at B). Alternate interior angles along parallel North lines instantly give inner triangle angles.',
          'Decision shortcut: Do you have a complete side–opposite-angle pair (like side a and angle A)? YES ⇒ use Sine Rule! NO (either 3 sides SSS, or 2 sides + INCLUDED angle SAS) ⇒ use Cosine Rule! Note that Cosine Rule’s sign automatically distinguishes acute from obtuse angles, whereas Sine Rule sin θ = 0.8 could mean θ or (180° − θ).',
        ],
      },
      {
        heading: 'Exact Surd Identities & 3D Elevation Problems',
        paragraphs: [
          'If sin θ = 5/13 and θ is OBTUSE (90° < θ < 180°), sketch the 5–12–13 right triangle in Quadrant II ("Silvers/Sine only +"). Therefore cos θ = −12/13 and tan θ = −5/12! Never drop the negative sign in Q2.',
          'In 3D mast/tower problems, solve the HORIZONTAL ground triangle first (using Sine/Cosine Rule) to find horizontal distance OB from observer to tower base, then use vertical right triangle tan(elevation) = h / OB.',
        ],
      },
    ],
    typesList: [
      {
        name: 'SAS / SSS Navigation Triangle',
        description: 'Two legs and included turn angle solved directly by Cosine Rule.',
        example: 'd² = 8² + 12² − 2(8)(12) cos 120° = 64 + 144 + 96 = 304.',
      },
      {
        name: 'AAS / SSA Triangle',
        description: 'Side and opposite angle solved by Sine Rule.',
        example: 'c / sin C = b / sin B.',
      },
      {
        name: 'Pythagorean Surd Simplification',
        description: 'Using sin²θ + cos²θ = 1 and tan θ = sin θ / cos θ.',
        example: '(1 − cos²θ) / sin θ = sin²θ / sin θ = sin θ.',
      },
    ],
    characteristics: [
      'Bearings always have 3 digits (045°, NOT 45°) measured clockwise from North',
      'Back bearing = θ ± 180°',
      'Cosine rule handles obtuse angles cleanly via negative cos A',
      'Special surd values: sin 30° = ½, cos 30° = √3/2, sin 45° = √2/2, tan 60° = √3',
    ],
    advantages: [
      'North-arrow-at-every-vertex rule removes ambiguity in bearing angles',
      'ASTC + 3-4-5 / 5-12-13 triangles compute exact trig fractions without calculators',
      'Horizontal-then-vertical workflow decomposes any 3D elevation question into simple 2D steps',
    ],
    disadvantages: [
      'Subtracting instead of adding −2bc cos(obtuse) when cos(obtuse) is negative',
      'Using 30° directly instead of drawing North clockwise for N30°W (= 330°) or S20°E (= 160°)',
      'Leaving cos θ positive when told θ is obtuse (90° < θ < 180°)',
    ],
    table: {
      title: 'Exact Special Angles & Compass-to-Bearing Map',
      headers: ['Angle θ', 'sin θ', 'cos θ', 'tan θ'],
      rows: [
        ['30°', '1/2', '√3 / 2', '1 / √3 (√3/3)'],
        ['45°', '√2 / 2', '√2 / 2', '1'],
        ['60°', '√3 / 2', '1/2', '√3'],
        ['120°', '√3 / 2', '−1/2', '−√3'],
      ],
    },
    diagram: {
      title: 'Back Bearing Using Parallel North Lines',
      ascii: `         N                  N
         │                  │
         │ 070°             │   Bearing B from A = 070°
         A ─────────►       B   Alternate angle at B = 70°
           \\               /    Back bearing A from B
            \\             /     = 180° + 70° = 250°`,
      description: 'Parallel North lines at A and B link forward and reverse bearings via alternate angles and +180°.',
    },
    workedExamples: [
      {
        problem: 'If sin x = 3/5 and 90° < x < 180°, evaluate 5 cos x + 4 tan x without tables.',
        steps: [
          'Right triangle legs: opp = 3, hyp = 5 ⇒ adj = √(25 − 9) = 4.',
          'Since x is in Quadrant II (90°–180°), ONLY sin x is positive; cos x and tan x are NEGATIVE.',
          'cos x = −4/5 and tan x = −3/4.',
          'Substitute: 5(−4/5) + 4(−3/4) = −4 + (−3) = −7.',
        ],
        answer: '−7',
      },
      {
        problem: 'A boat sails 8 km from P on bearing 060° to Q, then 10 km on bearing 150° to R. Find the distance PR to 1 d.p.',
        steps: [
          'At Q, back bearing to P is 060° + 180° = 240°.',
          'Bearing to R is 150°, so interior angle ∠PQR = 240° − 150° = 90°!',
          'Triangle PQR is right-angled at Q: PR² = 8² + 10² = 64 + 100 = 164.',
          'PR = √164 ≈ 12.8 km.',
        ],
        answer: '12.8 km',
      },
    ],
    keyPoints: [
      'Always draw a North line at EVERY vertex in bearing problems',
      'Back bearing = θ + 180° (if θ < 180°) or θ − 180° (if θ ≥ 180°)',
      'Quadrant II makes cos θ < 0 and tan θ < 0 while sin θ > 0',
      'Use Cosine Rule for SAS/SSS triangles; Sine Rule when an opposite side–angle pair is given',
      '3D elevation: find base length in horizontal triangle first, then height = base × tan(elev)',
    ],
    topicSummary:
      'Trigonometric identities, quadrant signs, Sine/Cosine Rules, and three-figure bearing geometry solve 2D and 3D navigation and elevation problems.',
    practiceQuestions: [
      {
        question: 'The bearing of B from A is 135°. What is the bearing of A from B?',
        answer: '315°',
        explanation: '135° < 180°, so back bearing = 135° + 180° = 315°.',
      },
      {
        question: 'Simplify (1 − sin²θ) / cos θ.',
        answer: 'cos θ',
        explanation: '1 − sin²θ = cos²θ; cos²θ / cos θ = cos θ.',
      },
      {
        question: 'Convert the compass direction N40°W to a three-figure bearing.',
        answer: '320°',
        explanation: '360° − 40° = 320°.',
      },
      {
        question: 'In ΔABC, a = 6 cm, b = 8 cm, and ∠C = 30°. Find the area of ΔABC.',
        answer: '12 cm²',
        explanation: 'Area = ½ × 6 × 8 × sin 30° = 24 × 0.5 = 12 cm².',
      },
      {
        question: 'Find the exact value of sin²45° + cos²30°.',
        answer: '5/4 (1.25)',
        explanation: '(√2/2)² + (√3/2)² = 2/4 + 3/4 = 5/4.',
      },
      {
        question: 'Two sides of a triangle are 5 cm and 8 cm with included angle 60°. Find the third side.',
        answer: '7 cm',
        explanation: 'c² = 25 + 64 − 2(5)(8)cos 60° = 89 − 40 = 49 ⇒ c = 7 cm.',
      },
    ],
  },
  {
    id: 'ss3-mathematics-t3-s4',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 23,
    title: 'WAEC Paper I Objective Speed Mock',
    summary:
      'High-speed multiple-choice strategies covering number bases, indices, variation, circle theorems, probability, set theory, and elimination shortcuts.',
    readMinutes: 18,
    notes: [],
    introduction:
      'WAEC Paper I tests 50 multiple-choice questions in 90 minutes (under 2 minutes per item), while JAMB gives barely 60 seconds per Maths question. Top scorers pair rock-solid algebra with smart estimation, unit-digit checks, special-value testing, and rapid circle/angle recognition.',
    definitions: [
      {
        term: 'Substitution Shortcut',
        meaning: 'Testing simple numbers (e.g., x = 2 or θ = 30°) to eliminate algebraic or trig options in under 15 seconds.',
      },
      {
        term: 'Last-Digit / Modulo Check',
        meaning: 'Checking final digit or mod-3 / mod-9 value in base conversions or long multiplications before selecting an option.',
      },
      {
        term: 'Dimension / Limit Sanity Check',
        meaning: 'Checking units (length vs area vs volume) or extreme values (n = 1 in sequences) to discard impossible options.',
      },
      {
        term: 'Double-Check Trigger',
        meaning: 'Flagging high-trap signs (e.g., inequality flip when dividing by −k, or 1 − P(None) in probability).',
      },
      {
        term: 'Time Pacing Rule',
        meaning: 'Completing 50 objective items in two passes: Pass 1 (60 min) grabs all rapid 1-minute questions; Pass 2 (25 min) solves multi-step calculations.',
      },
    ],
    formulas: [
      {
        label: 'Indices & Base Quick Identities',
        expression: 'a⁰ = 1  |  a⁻ⁿ = 1/aⁿ  |  (124)₅ = 1(25) + 2(5) + 4 = 39₁₀',
        notes: 'Check base digits MUST all be strictly less than the base!',
      },
      {
        label: 'Variation Quick Ratio',
        expression: 'y ∝ x² ⇒ doubling x multiplies y by 4;  y ∝ 1/x ⇒ doubling x halves y',
        notes: 'Ratio scaling skips solving for k completely in objective questions!',
      },
      {
        label: 'Circle Theorem Core Quartet',
        expression: 'Centre = 2×Circumference  |  Semicircle = 90°  |  Cyclic Opp = 180°  |  Alt Segment = Tangent Angle',
        notes: 'Covers 85% of WAEC Objective geometry diagrams.',
      },
    ],
    sections: [
      {
        heading: 'Algebra, Sequences & Indices Speed Traps',
        paragraphs: [
          'Trap 1: Solving (x − 3)² = 16 by taking only +4 (losing x = −1). Trap 2: Reversing inequality direction—remember −3x > 12 divides by −3 to give x < −4! Trap 3: In AP/GP objective questions, check n = 1 immediately against the first term T₁ to discard wrong nth-term formulas.',
          'When simplifying complex fractions like (x² − 9)/(x² − x − 6), factor difference of two squares first: (x−3)(x+3)/[(x−3)(x+2)] = (x+3)/(x+2)—never cancel individual x² or 9 terms across plus/minus signs!',
        ],
      },
      {
        heading: 'Sets, Probability & Geometry Estimation Strategies',
        paragraphs: [
          'In two-set Venn objectives: n(A ∪ B) = n(A) + n(B) − n(A ∩ B). If 40 students study Maths (25) or Physics (22) and every student offers at least one, overlap = 25 + 22 − 40 = 7 instantly!',
          'In geometry diagrams, check reasonableness: an interior angle of a regular polygon cannot exceed 180° (180°(n−2)/n), and an obtuse chord angle cannot equal an acute inscribed angle. Always confirm whether the question asks for x OR for a multi-step angle like 2x + 10°.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Base & Indices Drill',
        description: 'Convert to base 10 or equate prime-power bases (e.g., 27ˣ = 9^(x+1) ⇒ 3^(3x) = 3^(2x+2)).',
        example: '3x = 2x + 2 ⇒ x = 2.',
      },
      {
        name: 'Ratio Scaling Variation',
        description: 'Bypass constant k when asked for percentage change.',
        example: 'If radius increases 10% (×1.1), area scales ×1.21 (+21%).',
      },
      {
        name: 'Sum-and-Product of Quadratic Roots',
        description: 'α + β = −b/a and αβ = c/a without ever solving the quadratic!',
        example: 'For 2x² − 6x + 5 = 0, α + β = 3 and αβ = 5/2.',
      },
    ],
    characteristics: [
      'Two-pass pacing prevents getting stuck 6 minutes on one hard diagram',
      'Always verify whether question asks for radius OR diameter, x OR (x + y)',
      'Sum of exterior angles of ANY convex polygon is ALWAYS 360°',
      'Never leave any objective bubble blank—no negative marking exists in WAEC/JAMB',
    ],
    advantages: [
      'α + β = −b/a and ratio scaling save 30–60 seconds per question',
      'Test-value checks verify factored algebraic expressions reliably',
      'Modular pacing ensures every easy mark in questions 40–50 is captured',
    ],
    disadvantages: [
      'Forgetting to flip < or > when dividing an inequality by a negative number',
      'Cancelling x² inside (x² + 4)/(x² − 4) instead of factoring',
      'Answering with x when the prompt asked for perimeter or 2x',
    ],
    table: {
      title: '10-Second Objective Check Matrix',
      headers: ['Topic', 'Standard Slow Route', 'Objective Speed Check'],
      rows: [
        ['Polygon Angles', 'Solve (n−2)×180/n = int', 'n = 360° ÷ Exterior Angle!'],
        ['Roots α² + β²', 'Use quadratic formula', '(α + β)² − 2αβ using −b/a, c/a'],
        ['Percent Area Change', 'Pick r = 10, recompute πr²', 'Multiplier² − 1 (1.1² = 1.21 ⇒ +21%)'],
        ['3-Set / 2-Set Overlap', 'Solve x algebraically', 'Total = A + B − Both + Neither'],
      ],
    },
    diagram: {
      title: 'Two-Pass 90-Minute WAEC Objective Pacing',
      ascii: `  0 min ───────────────────────► 60 min ───────────────► 85 min ─────► 90 min
    [ Pass 1: Solve all clear 1-min items ]  [ Pass 2: Hard items ]  [ Review ]
    (Mark uncertain #s cleanly to return without losing tempo)`,
      description: 'Structured pacing protects late easy questions from running out of exam time.',
    },
    workedExamples: [
      {
        problem: 'If 9^(2x − 1) = 27^(x + 1), find x quickly.',
        steps: [
          'Express both bases as powers of 3: (3²)^(2x − 1) = (3³)^(x + 1).',
          'Multiply exponents: 3^(4x − 2) = 3^(3x + 3).',
          'Equate exponents: 4x − 2 = 3x + 3 ⇒ x = 5.',
        ],
        answer: 'x = 5',
      },
      {
        problem: 'If α and β are the roots of x² − 5x + 3 = 0, evaluate α² + β² without solving for x.',
        steps: [
          'α + β = −(−5)/1 = 5;  αβ = 3/1 = 3.',
          'Recall α² + β² = (α + β)² − 2αβ.',
          'Substitute: 5² − 2(3) = 25 − 6 = 19.',
        ],
        answer: '19',
      },
    ],
    keyPoints: [
      'Use n = 360° ÷ Exterior Angle for regular polygons immediately',
      'Flip inequality direction whenever multiplying/dividing by a negative number',
      'α + β = −b/a and αβ = c/a bypass ugly quadratic surd roots',
      'For % scaling, square multiplier for area and cube it for volume',
      'Never cancel terms across + or − signs—factor completely first',
    ],
    topicSummary:
      'Objective speed mastery blends two-pass pacing with polygon exterior rules, α/β symmetric identities, base conversion, and inequality sign discipline.',
    practiceQuestions: [
      {
        question: 'Each interior angle of a regular polygon is 150°. How many sides has it?',
        answer: '12 sides',
        explanation: 'Exterior angle = 180° − 150° = 30°; n = 360°/30° = 12.',
      },
      {
        question: 'Solve the inequality 5 − 2x ≥ 11.',
        answer: 'x ≤ −3',
        explanation: '−2x ≥ 6 ⇒ divide by −2 and flip sign: x ≤ −3.',
      },
      {
        question: 'Convert 10111₂ to base 10.',
        answer: '23',
        explanation: '16 + 0 + 4 + 2 + 1 = 23.',
      },
      {
        question: 'If y varies directly as x², and x increases by 20%, by what % does y increase?',
        answer: '44%',
        explanation: 'Multiplier = 1.2² = 1.44 ⇒ +44% increase.',
      },
      {
        question: 'Find the sum of the roots of 3x² + 12x − 7 = 0.',
        answer: '−4',
        explanation: '−b/a = −12/3 = −4.',
      },
      {
        question: 'In a class of 30 students, 18 play football, 15 play basketball, and 3 play neither. How many play BOTH?',
        answer: '6 students',
        explanation: 'Active = 30 − 3 = 27; Both = 18 + 15 − 27 = 6.',
      },
    ],
  },
  {
    id: 'ss3-mathematics-t3-s5',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 24,
    title: 'WAEC Paper II Theory Full Mock',
    summary:
      'Complete examination craft for WAEC Theory Sections A & B: showing full method marks (M1/A1/B1), significant-figure discipline, proofs, and multi-part problem integration.',
    readMinutes: 20,
    notes: [],
    introduction:
      'In WAEC Paper II Theory (2 hours 30 minutes: all 5 Section A questions plus 5 out of 8 Section B questions), writing only a bare calculator answer earns ZERO method marks and loses nearly 80% of available credit if rounded inconsistently. This capstone chapter demonstrates examiner-grade presentation across algebra, mensuration, circle proofs, and statistics.',
    definitions: [
      {
        term: 'Method Marks (M) & Accuracy Marks (A)',
        meaning: 'M marks reward showing the correct mathematical formula and valid substitution steps; A marks depend strictly on M marks and correct final rounding.',
      },
      {
        term: 'Section A vs Section B Allocation',
        meaning: 'Section A: 5 compulsory short/medium problems (40 marks); Section B: choose 5 out of 8 extended multi-part questions (60 marks).',
      },
      {
        term: 'Intermediate Guard-Digit Rule',
        meaning: 'Keep at least 4–5 significant digits during intermediate steps and round ONLY at the very final answer line.',
      },
      {
        term: 'Geometric Proof Standard',
        meaning: 'Every numerical angle claim in circle geometry or parallel lines MUST state its geometric reason in brackets (e.g., "angles in same segment").',
      },
      {
        term: 'Graph Paper Standards',
        meaning: 'Full-mark WAEC graphs require clear linear scales, labelled axes with units, plotted crosses (×), smooth freehand curves (not ruler zig-zags!), and dotted read-off lines.',
      },
    ],
    formulas: [
      {
        label: 'Section B Selection Heuristic',
        expression: 'Pick your 5 STRONGEST questions in the first 3 minutes before writing!',
        notes: 'Check all parts (a), (b), (c)—do not pick a question solely because part (a) looks easy while (c) carries 8 marks you cannot solve.',
      },
      {
        label: 'Quadratic Formula Exact Layout',
        expression: 'x = [−b ± √(b² − 4ac)] / (2a)',
        notes: 'Write the formula with substituted numbers explicitly to secure M1 before simplifying √(b² − 4ac).',
      },
      {
        label: 'Four-Figure Log Table Layout',
        expression: 'Rule columns: | No. | Log | — show carries & bar characteristics explicitly',
        notes: 'WAEC awards explicit table-reading marks M1 for individual logs even if final antilog slips!',
      },
    ],
    sections: [
      {
        heading: 'How WAEC Examiners Grade Theory Steps & Rounding',
        paragraphs: [
          'Suppose a mensuration problem asks for volume to 3 significant figures using π = 3.142. If intermediate height h = 14.37 cm is rounded prematurely to 14 cm, final volume shifts outside the acceptable tolerance band and loses the A1 mark! Always retain full calculator or 4-s.f. precision mid-solution.',
          'Never leave mixed work unorganized: write neat equation numbers (1) and (2), state "Substitute (1) into (2)", state units (cm², cm³, ₦, km/h) on final lines, and underline the concluding answer clearly.',
        ],
      },
      {
        heading: 'Graph Plotting, Cumulative Frequency & Proof Presentation',
        paragraphs: [
          'When plotting quadratic curves y = ax² + bx + c, always verify the vertex symmetry first—if your table shows a jagged bump, recompute that point immediately! Draw curves freehand in one smooth stroke (never join points with a straight ruler). To solve f(x) = mx + k graphically, rewrite f(x) − mx − k = 0 and explicitly draw the intersecting line!',
          'In geometric proofs ("Prove that ΔABC ≡ ΔPQR" or angle chasing), build two clean lines per step: Statement + (Bracketed Reason), such as "∠ADC = 90° (angle in a semicircle)".',
        ],
      },
    ],
    typesList: [
      {
        name: 'Section A Compulsory Drill',
        description: 'Typically covers Logs/Surds, Inequalities/Algebraic Fractions, Word Linear Equations, Mensuration, and Basic Probability/Stats.',
        example: '8 marks each × 5 = 40 marks.',
      },
      {
        name: 'Section B Extended Modules',
        description: 'Two-part Trigonometry/Bearings, Quadratic/Trig Graph Plotting, Circle Theorem Proof + Riders, Grouped Ogive/SD, Earth Geometry, Transformation/Vectors.',
        example: '12 marks each × 5 = 60 marks.',
      },
      {
        name: 'Bonus Attempt Strategy',
        description: 'Attempt extra Section B questions ONLY if time remains after checking all 5 chosen answers thoroughly.',
        example: 'Examiners score the best 5 Section B attempts.',
      },
    ],
    characteristics: [
      'Show EVERY substitution into formulas before computing on calculator',
      'Retain 4+ decimal places mid-working; round strictly at the final line',
      'Include geometric reasons in parentheses for every circle/angle step',
      'Draw smooth freehand curves through plotted points on WAEC graph sheets',
    ],
    advantages: [
      'Transparent M1/A1 working protects 70–85% of marks even if a tiny arithmetic slip occurs at the end',
      'Strategic Section B scanning avoids hard traps and maximizes points per minute',
      'Units and diagram annotations eliminate silly interpretation mistakes',
    ],
    disadvantages: [
      'Rounding intermediate values too early (e.g., cos 35° ≈ 0.8 instead of 0.8192)',
      'Writing circle-geometry steps without stating theorem reasons',
      'Joining quadratic graph points with ruler straight segments',
    ],
    table: {
      title: 'WAEC Paper II Time & Mark Blueprint (150 Minutes)',
      headers: ['Section', 'Questions', 'Marks', 'Recommended Time'],
      rows: [
        ['Scan & Plan', 'Read all 13 prompts', '0', '5 minutes'],
        ['Section A', 'All 5 compulsory', '40', '50 minutes (10 min each)'],
        ['Section B', 'Best 5 of 8 choices', '60', '80 minutes (16 min each)'],
        ['Final Audit', 'Units, s.f., signs', '—', '15 minutes'],
      ],
    },
    diagram: {
      title: 'Examiner-Grade Circle Geometry Proof Format',
      ascii: `      P
     / \\        Given: AB is diameter; ∠PAB = 38°
    /   \\
   A─────B      Step 1: ∠APB = 90°  (Angle in a semicircle)
      O         Step 2: ∠PBA = 180° − (90° + 38°) = 52° (Sum of Δ)`,
      description: 'Pairing each equation with its bracketed theorem reason guarantees full proof marks.',
    },
    workedExamples: [
      {
        problem: '(Section A Style) Solve 2x² − 5x − 4 = 0, giving your answers correct to 2 decimal places.',
        steps: [
          'Identify a = 2, b = −5, c = −4.',
          'Write quadratic formula: x = [−(−5) ± √((−5)² − 4(2)(−4))] / [2(2)].',
          'Simplify discriminant: 25 − (−32) = 57 ⇒ x = (5 ± √57) / 4.',
          'Evaluate √57 ≈ 7.54983 (keep 5 digits!).',
          'x₁ = (5 + 7.54983)/4 = 12.54983/4 = 3.137... ≈ 3.14.',
          'x₂ = (5 − 7.54983)/4 = −2.54983/4 = −0.637... ≈ −0.64.',
        ],
        answer: 'x = 3.14 or x = −0.64 (to 2 d.p.)',
      },
      {
        problem: '(Section B Style) Using graph y = x² − 2x − 3, state which straight line must be drawn on the SAME axes to solve x² − 4x + 1 = 0.',
        steps: [
          'Align target equation under plotted curve: y = x² − 2x − 3.',
          'Subtract target 0 = x² − 4x + 1 cleanly from y:',
          'y − 0 = (x² − x²) + (−2x − (−4x)) + (−3 − 1) ⇒ y = 2x − 4.',
          'Check: where y = 2x − 4 meets y = x² − 2x − 3, x² − 2x − 3 = 2x − 4 ⇒ x² − 4x + 1 = 0!',
        ],
        answer: 'Draw the straight line y = 2x − 4.',
      },
    ],
    keyPoints: [
      'Show formula + numerical substitution before using your calculator for M1 marks',
      'Keep extra guard digits mid-calculation and round only at the final line',
      'Align target quadratic under plotted y = f(x) and subtract to find the intersecting line',
      'Write geometric theorem reasons in parentheses beside every angle equation',
      'Allocate 50 min to Section A, 80 min to Section B, and 15 min for checking units/s.f.',
    ],
    topicSummary:
      'Paper II theory excellence pairs disciplined Section A/B pacing with explicit method steps, guard-digit accuracy, graph alignment, and reasoned proofs.',
    practiceQuestions: [
      {
        question: 'If y = 2x² + 3x − 5 is plotted, what line must be drawn to solve 2x² + x − 6 = 0?',
        answer: 'y = 2x + 1',
        explanation: 'Subtract (2x² + x − 6 = 0) from y = 2x² + 3x − 5: y = 2x + 1.',
      },
      {
        question: 'Round 0.049682 to (a) 2 significant figures and (b) 3 decimal places.',
        answer: '(a) 0.050   (b) 0.050',
        explanation: '5 and 0 are the first two s.f.; 6 rounds the thousandths digit 9 up to 10.',
      },
      {
        question: 'State the reason why opposite angles of a cyclic quadrilateral sum to 180° in a proof.',
        answer: '(Opposite angles of a cyclic quadrilateral are supplementary)',
        explanation: 'Standard WAEC circle-theorem citation.',
      },
      {
        question: 'In 2x² − 7x + 1 = 0, write the exact numerical discriminant value b² − 4ac.',
        answer: '41',
        explanation: '(−7)² − 4(2)(1) = 49 − 8 = 41.',
      },
      {
        question: 'How many Section B questions should you answer out of 8 in WAEC Paper II?',
        answer: '5 questions',
        explanation: 'Paper II requires all 5 in Section A plus any 5 in Section B.',
      },
      {
        question: 'Why must a negative sign inside (−5)² always appear in brackets before squaring?',
        answer: 'To ensure (−5) × (−5) = +25 rather than calculator −(5²) = −25.',
        explanation: 'Critical M1/A1 protection in quadratic formula substitution.',
      },
    ],
  },
];
