import type { LessonTopic } from '../../types';

export const MATH_SS2_T2A_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-math-4',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 9,
    title: 'Circle Theorems',
    summary:
      'All core Euclidean circle theorems: angle at centre = 2× angle at circumference, semicircle 90°, angles in same segment, cyclic quadrilaterals, and alternate segment tangent theorem.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Almost every WAEC Paper 2 geometry problem features a circle criss-crossed by chords, diameters, cyclic quadrilaterals, and tangents—and marks depend as much on stating the EXACT geometric theorem reason as on finding x = 42°. Circle theorems connect central angles, peripheral arcs, right-angled diameters, and tangent lines into fast angle-chasing networks.',
    definitions: [
      {
        term: 'Angle at Centre Theorem',
        meaning:
          'The angle subtended by an arc at the centre of a circle is ALWAYS TWICE the angle subtended by the same arc at any point on the remaining circumference (∠AOB = 2∠ACB).'
      },
      {
        term: 'Angle in a Semicircle',
        meaning:
          'Any inscribed angle subtended across a diameter measures strictly 90° (a right angle), since half of the 180° straight diameter is 90°.'
      },
      {
        term: 'Angles in the Same Segment',
        meaning:
          'All inscribed angles standing on the same arc and sitting on the same side of its chord are equal.'
      },
      {
        term: 'Cyclic Quadrilateral',
        meaning:
          'A four-sided polygon whose all four vertices lie strictly ON the circle’s circumference; opposite interior angles ALWAYS sum to 180°.'
      },
      {
        term: 'Exterior Angle of Cyclic Quad',
        meaning:
          'Extending one side of a cyclic quadrilateral forms an exterior angle ALWAYS equal to the opposite interior angle.'
      },
      {
        term: 'Alternate Segment Theorem',
        meaning:
          'The acute/obtuse angle between a tangent and a chord drawn from the point of contact equals the inscribed angle sitting in the opposite (alternate) segment of that chord.'
      }
    ],
    formulas: [
      {
        label: 'Centre & Cyclic Identities',
        expression: '∠Centre = 2 × ∠Circumference   |   Cyclic Opp Angles: A + C = 180°',
        notes: 'Check whether an angle faces the MINOR or MAJOR arc when applying 2θ!'
      },
      {
        label: 'Tangent–Radius & Equal Tangents',
        expression: 'Tangent ⊥ Radius (90°) at contact   |   Tangents from external P: PA = PB',
        notes: 'Creates congruent right triangles ΔPAO ≅ ΔPBO sharing hypotenuse PO.'
      }
    ],
    sections: [
      {
        heading: 'Mastering Angle-Chasing Patterns Without Missing Hidden Radii',
        paragraphs: [
          'The #1 hidden trick in WAEC circle questions is the ISOSCELES RADIANS TRIANGLE: whenever two lines run from centre O to points A and B on the circumference, OA = OB = radius, forcing base angles ∠OAB = ∠OBA automatically—even when the diagram never marks tick symbols!',
          'Similarly, look immediately for a line passing through centre O: that diameter automatically creates a 90° corner opposite it at the circumference. Be alert when checking cyclic quadrilaterals: all FOUR vertices must touch the circumference! If one vertex sits at centre O instead of the perimeter, OABC is NOT a cyclic quadrilateral, so opposite angles do NOT sum to 180°!'
        ]
      },
      {
        heading: 'Tangents and the Alternate Segment Shortcut',
        paragraphs: [
          'At any tangent point T, the radius OT meets the tangent at exactly 90°. From an external point P outside the circle, the two tangents PT and PS are ALWAYS equal in length (PT = PS), forming an isosceles triangle ΔPTS and bisecting ∠TPS along PO.',
          'For the Alternate Segment Theorem: place your pencil along the chord TA inside the angle between tangent PT and chord TA. The region tucked inside that tangent-chord angle is the near segment; the angle sitting over on the FAR side facing chord TA equals the tangent-chord angle!'
        ]
      }
    ],
    typesList: [
      {
        name: 'Centre–Circumference & Reflex Arc',
        description: 'Major arc central angle is 360° − 2θ when vertex flips to opposite arc.',
        example: 'Reflex ∠AOC = 220° ⇒ acute/obtuse ∠ABC on minor arc = 110°.'
      },
      {
        name: 'Cyclic Quadrilateral Rules',
        description: 'Opp angles = 180° and Ext angle = Opp Interior angle.',
        example: 'If ∠PQR = 108°, then opposite ∠PSR = 72°.'
      },
      {
        name: 'Tangent–Chord / Two-Tangent Kit',
        description: 'Right angle to radius + alternate segment + equal external lengths.',
        example: 'PA = PB ⇒ base angles in ΔPAB equal (180° − ∠APB)/2.'
      }
    ],
    characteristics: [
      'Two radii from O to circumference ALWAYS form an isosceles triangle',
      'Four vertices MUST all sit ON the circumference to form a cyclic quadrilateral',
      'Any diameter subtends strictly 90° everywhere on the circumference',
      'Equal chords subtend equal angles at both centre and circumference'
    ],
    advantages: [
      'Every angle step writes cleanly with a one-line named theorem reason',
      'Spotting radii triangles and 90° diameter corners breaks complex webs open immediately',
      'Alternate segment theorem connects tangents straight into inscribed triangle angles'
    ],
    disadvantages: [
      'Treating a kite touching the centre O (arrow-head OABC) as a cyclic quadrilateral',
      'Applying ∠centre = 2∠circumference to the wrong arc when chord cuts off major vs minor segments',
      'Stating numeric answers in WAEC theory without the geometric reason word-for-word'
    ],
    table: {
      title: 'The Seven Essential Circle Theorems Reference',
      headers: ['#', 'Theorem Name', 'Key Angle Equation'],
      rows: [
        ['1', 'Angle at Centre vs Circumference', '∠Centre = 2 × ∠Circumference (same arc)'],
        ['2', 'Angle in a Semicircle', 'Inscribed angle across diameter = 90°'],
        ['3', 'Angles in Same Segment', '∠ADB = ∠ACB (same side of chord AB)'],
        ['4', 'Opposite Angles of Cyclic Quad', '∠A + ∠C = 180°; ∠B + ∠D = 180°'],
        ['5', 'Exterior Angle of Cyclic Quad', 'Ext ∠ = Opposite Interior ∠'],
        ['6', 'Radius ⊥ Tangent & Equal Tangents', '∠OTP = 90°; PA = PB from external P'],
        ['7', 'Alternate Segment Theorem', '∠ between tangent & chord = ∠ in opposite segment']
      ]
    },
    diagram: {
      title: 'Centre-Circumference (2θ) & Alternate Segment Visuals',
      ascii: `         C (θ)                        C
        / \\                          / \\  <-- angle θ in alternate segment
       /   \\                        /   \\
      |  O  |  Centre (2θ)         A-----B
       \\   /                     /   θ     \\  <-- angle between chord & tangent
      A-----B               Tangent --------T--------`,
      description: 'Left: inscribed C is half central O on arc AB. Right: tangent-chord angle equals inscribed angle facing chord TB.'
    },
    workedExamples: [
      {
        problem: 'Points A, B, C, D lie on a circle with centre O, and diameter AOC passes through O. If ∠CAD = 34° and ∠BAC = 28°, calculate (a) ∠ACD, (b) ∠ABC, and (c) ∠BCD.',
        steps: [
          'Since AC is a diameter, angles in a semicircle give ∠ADC = 90° and ∠ABC = 90°.',
          'In ΔADC: ∠ACD = 180° − 90° − 34° = 56° (angle sum of triangle).',
          'Check ∠BAD = ∠BAC + ∠CAD = 28° + 34° = 62°.',
          'Since ABCD is a cyclic quadrilateral, opposite angles sum to 180°: ∠BCD = 180° − ∠BAD = 180° − 62° = 118°.',
          'Alternatively, in ΔABC: ∠BCA = 180° − 90° − 28° = 62°, so ∠BCD = 62° + 56° = 118° (matches!).'
        ],
        answer: '(a) ∠ACD = 56°; (b) ∠ABC = 90°; (c) ∠BCD = 118°.'
      },
      {
        problem: 'Tangents PA and PB touch a circle of centre O at A and B. If ∠APB = 50°, find (a) ∠PAB, (b) ∠AOB, and (c) ∠ACB where C sits on the major arc AB.',
        steps: [
          'Tangents from external P are equal (PA = PB), so ΔPAB is isosceles: ∠PAB = (180° − 50°)/2 = 65°.',
          'At A and B, tangent ⊥ radius (90° each). In quadrilateral PAOB: ∠AOB = 360° − 90° − 90° − 50° = 130°.',
          'Angle at centre = 2 × angle at circumference: ∠ACB = ½ ∠AOB = ½(130°) = 65° (also matches alternate segment ∠PAB!).'
        ],
        answer: '(a) 65°; (b) 130°; (c) 65°.'
      }
    ],
    keyPoints: [
      'Spot diameters (90°) and radii (isosceles triangles OA = OB) on the diagram first.',
      '∠Centre = 2∠Circumference ONLY when both angles face the SAME arc.',
      'Opposite angles of a cyclic quad sum to 180° ONLY when all 4 vertices lie on the circle.',
      'Two tangents from an external point have equal length and form 90° with radii to contact points.',
      'Always state the theorem reason beside every line in WAEC geometry solutions.'
    ],
    topicSummary:
      'Circle theorems connect diameters, central arcs, cyclic quadrilaterals, and tangents through seven precise angular laws that solve complex geometric webs cleanly.',
    practiceQuestions: [
      {
        question: 'In a cyclic quadrilateral PQRS, ∠P = 3x and ∠R = 2x + 30°. Find x and ∠P.',
        answer: 'x = 30°; ∠P = 90°',
        explanation: 'Opposite angles sum to 180°: 3x + 2x + 30° = 180° ⇒ 5x = 150° ⇒ x = 30°.'
      },
      {
        question: 'Chord AB subtends 116° at centre O of a circle. Find the angle it subtends at point C on the major arc.',
        answer: '58°',
        explanation: '½ × 116° = 58°.'
      },
      {
        question: 'Point D lies on the MINOR arc AB of that same circle (central angle 116°). Find ∠ADB.',
        answer: '122°',
        explanation: 'ACBD is cyclic, so ∠ADB = 180° − 58° = 122° (or half of reflex 244°).'
      },
      {
        question: 'A tangent touches a circle at T, and chord TQ makes 48° with the tangent. Find the angle subtended by TQ in the alternate segment.',
        answer: '48°',
        explanation: 'Direct application of Alternate Segment Theorem.'
      },
      {
        question: 'AB is a diameter of a circle and C lies on the circumference with ∠CAB = 37°. Find ∠CBA.',
        answer: '53°',
        explanation: '∠ACB = 90° (semicircle), so ∠CBA = 90° − 37° = 53°.'
      },
      {
        question: 'If O is the centre and P, Q, R sit on the circle, why is ∠P + ∠QOR NOT equal to 180° in general?',
        answer: 'Because O is at the centre, not on the circumference, so PQOR is not a cyclic quadrilateral.'
      }
    ]
  },
  {
    id: 'ss2-math-5',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 10,
    title: 'Sine and Cosine Rules',
    summary:
      'Solving oblique (non-right-angled) triangles via Sine Rule a/sin A = b/sin B = c/sin C (including ambiguous obtuse case), Cosine Rule a² = b² + c² − 2bc cos A, and triangle area ½ab sin C.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Right-angled SOH-CAH-TOA breaks down the moment a surveyor’s triangle has angles 64°, 71°, and 45°, or a ship turns through 115°. The Sine Rule and Cosine Rule generalise trigonometry to EVERY flat triangle—letting you compute missing lengths and obtuse angles accurately when given two sides + included angle (SAS), three sides (SSS), or two angles + any side (AAS/ASA).',
    definitions: [
      {
        term: 'Oblique Triangle',
        meaning:
          'Any triangle containing NO 90° angle (either all-acute or having one obtuse angle > 90°), solved by Sine and Cosine Rules.'
      },
      {
        term: 'Sine Rule',
        meaning:
          'Side-to-sine proportionality valid in every triangle: a / sin A = b / sin B = c / sin C = 2R (where R is circumradius).'
      },
      {
        term: 'Cosine Rule (Side & Angle Forms)',
        meaning:
          'Generalised Pythagoras a² = b² + c² − 2bc cos A, rearranged for angle A as cos A = (b² + c² − a²) / (2bc).'
      },
      {
        term: 'Included Angle (SAS)',
        meaning:
          'The angle tucked strictly BETWEEN two known sides (e.g., sides b and c with angle A between them).'
      },
      {
        term: 'Obtuse Angle Cosine Sign',
        meaning:
          'Because cos(180° − θ) = −cos θ, finding a NEGATIVE cosine immediately guarantees the angle is obtuse (> 90°), e.g., cos A = −0.5 ⇒ A = 120°!'
      }
    ],
    formulas: [
      {
        label: 'Sine Rule',
        expression: 'a / sin A = b / sin B = c / sin C   (or sin A / a = sin B / b)',
        notes: 'Requires at least ONE complete opposite side-and-angle pair (e.g., side a and angle A).'
      },
      {
        label: 'Cosine Rule (Side & Angle)',
        expression: 'a² = b² + c² − 2bc cos A   |   cos A = (b² + c² − a²) / (2bc)',
        notes: 'Remember cos A > 0 means acute; cos A < 0 means obtuse (180° − cos⁻¹|val|)!'
      },
      {
        label: 'Area of Any Triangle',
        expression: 'Area = ½ ab sin C = ½ bc sin A = ½ ac sin B',
        notes: 'Uses two sides and the angle strictly BETWEEN them!'
      }
    ],
    sections: [
      {
        heading: 'Choosing Instantly Between Sine Rule and Cosine Rule',
        paragraphs: [
          'Ask ONE question first: "Do I know ANY side together with the angle directly opposite it?" If YES (and I have one more angle or side), fire the SINE RULE immediately—put the UNKNOWN quantity in the numerator so one multiplication solves it.',
          'If NO opposite side–angle pair exists, only two setups are possible: SAS (two sides + included angle between them) or SSS (all three sides). Both belong strictly to the COSINE RULE! Notice that in a² = b² + c² − 2bc cos A, whenever A is obtuse (say 120°), cos 120° = −cos 60° = −0.5 turns −2bc(−0.5) into PLUS +bc—never drop that double negative!'
        ]
      },
      {
        heading: 'Finding Largest Angles and Navigating the Ambiguous Case',
        paragraphs: [
          'When given all three sides (SSS, e.g., 5 cm, 7 cm, 9 cm), the LARGEST angle ALWAYS sits opposite the LONGEST side (9 cm). Solving cos C = (5² + 7² − 9²)/(2×5×7) = (25 + 49 − 81)/70 = −7/70 = −0.1 tells you immediately C = 180° − cos⁻¹(0.1) ≈ 95.7° (obtuse!).',
          'Using Cosine Rule to find an angle is safer than Sine Rule because sin θ gives the same positive value for acute θ and obtuse (180° − θ), hiding whether a triangle angle could be obtuse unless checked against angle sums!'
        ]
      }
    ],
    typesList: [
      {
        name: 'AAS / ASA Case (Sine Rule)',
        description: 'Subtract two known angles from 180° to get the third, then pair opposites.',
        example: 'A=40°, B=65°, a=8 ⇒ c via C = 75°.'
      },
      {
        name: 'SAS Case (Cosine Rule for Side)',
        description: 'Find missing opposite side using a² = b² + c² − 2bc cos A.',
        example: 'b=6, c=10, A=120° ⇒ a² = 36 + 100 − 120(−0.5) = 196 ⇒ a = 14.'
      },
      {
        name: 'SSS Case (Cosine Rule for Angle)',
        description: 'Solve cos A = (b² + c² − a²)/(2bc); negative means obtuse.',
        example: 'Sides 3, 5, 7 ⇒ largest angle cos⁻¹(−1/2) = 120°.'
      }
    ],
    characteristics: [
      'Longest side ALWAYS faces largest angle; shortest side ALWAYS faces smallest angle',
      'Negative cos value uniquely detects an obtuse angle without ambiguity',
      'sin(180° − θ) = +sin θ, whereas cos(180° − θ) = −cos θ',
      'Triangle inequality check: sum of any two sides MUST exceed third side before solving'
    ],
    advantages: [
      'Cosine Rule handles all SAS and SSS bearings triangles smoothly',
      'Sine Rule solves AAS and SSA distances in two clean cross-multiplication steps',
      'Area = ½ab sin C computes triangle areas without drawing perpendicular altitudes'
    ],
    disadvantages: [
      'Computing b² + c² − 2bc cos A as (b² + c² − 2bc) × cos A (violating BODMAS order of operations!)',
      'Writing cos 120° = +0.5 instead of −0.5, collapsing obtuse sides too small',
      'Using Sine Rule blindly on an obtuse angle without checking 180° − θ'
    ],
    table: {
      title: 'Sine Rule vs Cosine Rule Decision Table',
      headers: ['Known Information', 'Rule to Use', 'Exact Target Formula'],
      rows: [
        ['2 Angles + 1 Side (AAS/ASA)', 'Sine Rule', 'Find 3rd angle (180° − sum), then a = b sin A / sin B'],
        ['2 Sides + Opp Angle (SSA)', 'Sine Rule', 'sin B = b sin A / a (check obtuse 180° − B)'],
        ['2 Sides + Included Angle (SAS)', 'Cosine Rule', 'a = √(b² + c² − 2bc cos A)'],
        ['All 3 Sides (SSS)', 'Cosine Rule', 'cos A = (b² + c² − a²) / (2bc)']
      ]
    },
    diagram: {
      title: 'Standard Triangle Labelling & SAS vs AAS Visual',
      ascii: `         A                      Side a sits opposite vertex A
        / \\                     Side b sits opposite vertex B
     c /   \\ b                  Side c sits opposite vertex C
      /     \\
     B-------C                  SAS: know b, c & angle A => Cosine Rule
         a                      AAS: know A, B & side a  => Sine Rule`,
      description: 'Opposite sides carry the matching lowercase letter of their vertex angle; SAS lacks any opposite pair so requires Cosine Rule.'
    },
    workedExamples: [
      {
        problem: 'In ΔABC, AB = 8 cm, AC = 5 cm, and ∠BAC = 120°. Calculate (a) the exact length BC and (b) the exact area of ΔABC in surd form.',
        steps: [
          'Known sides are c = AB = 8, b = AC = 5, with included angle A = 120° (SAS ⇒ Cosine Rule).',
          'Apply Cosine Rule for side a = BC: a² = b² + c² − 2bc cos A = 5² + 8² − 2(5)(8) cos 120°.',
          'Recall exact value cos 120° = −cos 60° = −1/2.',
          'Evaluate carefully respecting BODMAS: a² = 25 + 64 − 80(−1/2) = 89 + 40 = 129 ⇒ BC = √129 cm (≈ 11.36 cm).',
          'Area = ½ b c sin A = ½(5)(8) sin 120° = 20 × (√3 / 2) = 10√3 cm² (≈ 17.32 cm²).'
        ],
        answer: '(a) BC = √129 cm (≈ 11.36 cm); (b) Area = 10√3 cm² (≈ 17.32 cm²).'
      },
      {
        problem: 'A triangle has sides 7 cm, 8 cm, and 13 cm. Find the exact measure of its largest angle.',
        steps: [
          'Largest angle θ sits opposite the longest side 13 cm.',
          'Apply Cosine Rule for angle: cos θ = (7² + 8² − 13²) / (2 × 7 × 8).',
          'Compute numerator: 49 + 64 − 169 = 113 − 169 = −56.',
          'Compute denominator: 2 × 56 = 112.',
          'Divide: cos θ = −56 / 112 = −1/2.',
          'Since cos 60° = +1/2, negative cosine places θ in 2nd quadrant: θ = 180° − 60° = 120°.'
        ],
        answer: '120°.'
      }
    ],
    keyPoints: [
      'Lowercase side letter always sits strictly opposite matching uppercase angle.',
      'Use Sine Rule when you have at least ONE complete opposite side-angle pair.',
      'Use Cosine Rule for SAS (2 sides + included angle) or SSS (all 3 sides).',
      'Watch BODMAS in a² = b² + c² − 2bc cos A: multiply 2bc cos A FIRST before subtracting from b² + c²!',
      'cos(obtuse θ) is negative, whereas sin(obtuse θ) stays positive.'
    ],
    topicSummary:
      'The Sine and Cosine Rules extend right-triangle trigonometry to every scalene or obtuse triangle, computing exact lengths, angles, and areas across AAS, SSA, SAS, and SSS configurations.',
    practiceQuestions: [
      {
        question: 'In ΔPQR, p = 10 cm, q = 10√3 cm, and ∠P = 30°. Find the possible values of acute ∠Q using the Sine Rule.',
        answer: '60° (or 120° if obtuse)',
        explanation: 'sin Q / (10√3) = sin 30° / 10 ⇒ sin Q = √3 / 2 ⇒ Q = 60° (or 120°, since 30° + 120° < 180°!).'
      },
      {
        question: 'Find the third side of a triangle with sides 5 cm and 8 cm and included angle 60°.',
        answer: '7 cm',
        explanation: 'a² = 25 + 64 − 2(5)(8)(0.5) = 89 − 40 = 49 ⇒ a = 7 cm.'
      },
      {
        question: 'Calculate the area of ΔXYZ where XY = 12 cm, XZ = 9 cm, and ∠YXZ = 30°.',
        answer: '27 cm²',
        explanation: '½(12)(9) sin 30° = 54 × 0.5 = 27 cm².'
      },
      {
        question: 'A triangle has sides 3 cm, 5 cm, and 7 cm. Find its largest angle.',
        answer: '120°',
        explanation: 'cos θ = (9 + 25 − 49)/(2×3×5) = −15/30 = −1/2 ⇒ θ = 120°.'
      },
      {
        question: 'In ΔABC, ∠A = 70°, ∠B = 50°, and c = 10 cm. Express side a in terms of sines.',
        answer: 'a = (10 sin 70°) / sin 60°',
        explanation: '∠C = 180° − 70° − 50° = 60°; a / sin 70° = 10 / sin 60°.'
      },
      {
        question: 'Why must you NEVER subtract (b² + c² − 2bc) before multiplying by cos A?',
        answer: 'Because multiplication 2bc cos A has higher precedence than subtraction under BODMAS.'
      }
    ]
  },
  {
    id: 'ss2-math-6',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 11,
    title: 'Bearings and Distances',
    summary:
      'Solving multi-leg non-right-angled bearing journeys with parallel North lines, alternate/co-interior angles, Cosine Rule distances, and Sine Rule return bearings.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Real navigation journeys seldom make neat 90° turns: a cargo vessel sails 40 km on 055° and turns onto 130° for 55 km, or two aircraft depart Kano Airport on bearings 035° and 145°. Combining parallel-North interior angles with SS2 Cosine and Sine Rules solves ANY multi-leg bearing distance, return bearing, or closest-approach distance cleanly to WAEC Paper 2 precision.',
    definitions: [
      {
        term: 'Interior Triangle Angle at Turning Vertex',
        meaning:
          'At intermediate point B reached on bearing θ₁ from A and left on bearing θ₂ toward C, draw North at B: back-bearing to A = θ₁ ± 180°, so ∠ABC is the smaller positive difference between back-bearing and θ₂.'
      },
      {
        term: 'Bearing Displacement Diagram',
        meaning:
          'A scaled rough sketch marking vertical North arrows at EVERY vertex (A, B, C) so parallel-line Z-angles and C-angles transfer cleanly.'
      },
      {
        term: 'Return Bearing Calculation',
        meaning:
          'Using the Sine Rule to find the acute triangle angle α at start A (or end C), then adding/subtracting α relative to the known initial bearing.'
      },
      {
        term: 'Closest Approach (Due East / Shortest Distance)',
        meaning:
          'The perpendicular height h from a fixed lighthouse/port dropped at 90° onto a ship’s linear bearing path, found via h = AC sin ∠CAB.'
      }
    ],
    formulas: [
      {
        label: 'Turning Vertex Angle Method',
        expression: 'θ_back = (θ₁ + 180°) mod 360°   ⇒   ∠ABC = min(|θ_back − θ₂|, 360° − |θ_back − θ₂|)',
        notes: 'Always verify on your drawn diagram which side of B holds the acute/obtuse interior triangle corner!'
      },
      {
        label: 'Two-Leg Non-Right Solution Chain',
        expression: '1. Find ∠B → 2. Cosine Rule for side b (AC) → 3. Sine Rule for ∠BAC → 4. Add/Subtract to North line',
        notes: 'Do NOT round intermediate side b too tightly—keep 4–5 significant figures before Sine Rule!'
      }
    ],
    sections: [
      {
        heading: 'The 4-Step WAEC Paper 2 Bearing Algorithm',
        paragraphs: [
          'Every SS2 bearing theory problem worth 10–12 marks follows four clean beats: (1) Sketch clearly with vertical N lines at EVERY point A, B, C. Label given distances and clockwise angles; (2) Find the interior angle at the turning point B using alternate angles (Z-rule) or co-interior angles (sum 180°); (3) Since you now know TWO legs AB, BC and the INCLUDED angle ∠B (SAS!), compute distance AC using the COSINE RULE; (4) Use the SINE RULE inside ΔABC to find ∠BAC (or ∠BCA), then rotate relative to North to write the required three-figure bearing.',
          'Always write a quick sanity check at step 4: if point C clearly lies east/south-east of point A on your drawing, your final bearing MUST land between 090° and 180°, never 280°!'
        ]
      },
      {
        heading: 'Handling Shortest Distance and "How Far East/North?" Prompts',
        paragraphs: [
          'WAEC often appends a final 3-mark twist: "How far North is C from A?" or "Find the shortest distance from village A to road BC." Look straight at the right-angled triangles hugged against your North/East axes: if C lies at distance d from A on bearing θ (say 108°), the East shift is d sin(180° − 108°) or d cos 18°, while the South shift is d sin 18°.',
          'Meanwhile, the shortest distance from A to track BC is ALWAYS the perpendicular altitude from A onto line BC—simply Area = ½(AB)(BC) sin B = ½(BC)(h) ⇒ h = AB sin B!'
        ]
      }
    ],
    typesList: [
      {
        name: 'Single-Turn Journey (A → B → C)',
        description: 'Two legs at arbitrary bearings forming SAS triangle.',
        example: 'P→Q 30 km (040°), Q→R 40 km (150°) ⇒ ∠PQR = 220° − 150° = 70°.'
      },
      {
        name: 'Diverging Dual Paths (A → B, A → C)',
        description: 'Two boats leave same port A simultaneously.',
        example: '∠BAC = difference between the two bearings at A directly!'
      },
      {
        name: 'Perpendicular Closest Approach',
        description: 'Shortest distance from point to bearing course via right-angled sin.',
        example: 'Distance from lighthouse A to leg BC = AB sin ∠ABC.'
      }
    ],
    characteristics: [
      'Every North line on the diagram is mutually parallel',
      'Alternate angles transfer bearing θ₁ directly downward/upward between A and B',
      'Keeping extra decimal precision on side AC prevents drift in Sine Rule angle',
      'Bearing of A from C ALWAYS equals (Bearing of C from A) ± 180°'
    ],
    advantages: [
      'Uniform 4-step structure turns intimidating 12-mark WAEC bearing problems into mechanical steps',
      'Co-interior (180° − θ) and alternate checks confirm ∠B instantly before any Cosine Rule arithmetic',
      'Triangle altitude shortcut AB sin B avoids redoing Cosine Rule for closest-distance follow-ups'
    ],
    disadvantages: [
      'Measuring bearing anticlockwise or from East instead of clockwise from North',
      'Confusing "bearing of P from Q" (stand at Q) with "bearing of Q from P" (stand at P)',
      'Rounding intermediate distance AC to 1 d.p. before plugging into sin ∠A, distorting the bearing by 1–2°'
    ],
    table: {
      title: 'Step-by-Step Bearing Problem Checklist',
      headers: ['Stage', 'Action', 'Common Trap Check'],
      rows: [
        ['1. Diagram', 'Draw vertical North arrow at A, B, and C', 'Measure ALL bearings clockwise from North'],
        ['2. Interior ∠', 'Back-bearing at turning point minus outgoing bearing', 'Verify visually whether angle looks acute or obtuse'],
        ['3. Distance', 'Apply Cosine Rule: b² = a² + c² − 2ac cos B', 'Watch negative sign if ∠B > 90°!'],
        ['4. Bearing', 'Use Sine Rule for ∠BAC; add/subtract from 065°/etc.', 'Format output with 3 digits, e.g., 084°']
      ]
    },
    diagram: {
      title: 'Transferring Bearings at Turning Point B (050° then 160°)',
      ascii: `              N₁              N₂
              |               | 160°
              |               B---.
              |  50°         /|    \\
              | /           / |α=50°\\  => ∠ABC = 50° + (180°−160°) = 70°!
              A            A  |β=20° C
                             S`,
      description: 'At B, back-south angle α = 50° (alternate to A’s 050°) and co-interior β = 180° − 160° = 20° combine cleanly to ∠ABC = 70°.'
    },
    workedExamples: [
      {
        problem: 'A ship sails 12 km from harbour P to buoy Q on a bearing of 060°, and then sails 16 km from Q to port R on a bearing of 180° (due South). Taking cos 60° = 0.5 and sin 60° ≈ 0.866, calculate (a) distance PR and (b) the bearing of R from P to the nearest degree.',
        steps: [
          'Draw North at P and Q. PQ runs at 060°; QR runs straight South (180°).',
          'Since PQ runs at 060° from North, alternate angle between PQ and the Southward line QR at Q is ∠PQR = 60°!',
          '(Verify with back-bearing: P from Q = 060° + 180° = 240°; 240° − 180° = 60° — matches!)',
          'Apply Cosine Rule in ΔPQR: PR² = 12² + 16² − 2(12)(16) cos 60° = 144 + 256 − 384(0.5) = 400 − 192 = 208.',
          'Take square root: PR = √208 ≈ 14.422 km.',
          'Use Sine Rule for ∠QPR: sin(∠QPR) / 16 = sin 60° / 14.422 ⇒ sin(∠QPR) = (16 × 0.866) / 14.422 ≈ 0.9608 ⇒ ∠QPR ≈ 73.9° (let’s check: opposite side 16 > PR 14.422! Wait: is ∠QPR < 90° or > 90°? Check angle R: 12 < 14.422 ⇒ R is acute: sin R = 12 × 0.866 / 14.422 = 0.7206 ⇒ R ≈ 46.1°, so ∠QPR = 180° − 60° − 46.1° = 73.9° — acute!).',
          'Bearing of R from P = 060° + 73.9° = 133.9° ≈ 134°.'
        ],
        answer: '(a) PR ≈ 14.42 km; (b) Bearing of R from P ≈ 134°.'
      },
      {
        problem: 'Two hikers leave camp O at the same time: Ade walks 6 km on bearing 030° to A, while Bola walks 10 km on bearing 150° to B. Calculate exact distance AB.',
        steps: [
          'Both bearings share origin O, so angle between paths is directly ∠AOB = 150° − 30° = 120°.',
          'Apply Cosine Rule: AB² = 6² + 10² − 2(6)(10) cos 120° = 36 + 100 − 120(−0.5) = 136 + 60 = 196.',
          'Take square root: AB = √196 = 14 km.'
        ],
        answer: 'AB = 14 km.'
      }
    ],
    keyPoints: [
      'Always use the back-bearing or alternate+co-interior angles at the turning vertex to find ∠B.',
      'When solving Sine Rule inside a bearing triangle, solve for the angle opposite the SHORTER side first so obtuse ambiguity can NEVER fool you!',
      'Keep at least 4–5 significant digits in intermediate distance b before computing Sine Rule angles.',
      'Check visually whether the final position lies East/West/North/South to confirm quadrant.',
      'Shortest distance from a point to a leg equals adjacent side × sin(included angle).'
    ],
    topicSummary:
      'Multi-leg bearings combine parallel-North angular transfers with Cosine and Sine Rules (solving smaller angles first to dodge obtuse ambiguity) to locate distances, return bearings, and closest approaches.',
    practiceQuestions: [
      {
        question: 'A cyclist rides on bearing 045° to B, then turns onto bearing 135° to C. Find interior ∠ABC.',
        answer: '90°',
        explanation: 'Back-bearing from B to A is 225°; 225° − 135° = 90°.'
      },
      {
        question: 'Two planes leave airport O simultaneously on bearings 042° and 102° at 300 km/h and 500 km/h. How far apart are they after 1 hour?',
        answer: '√190,000 ≈ 435.9 km',
        explanation: 'Angle between = 60°; d² = 300² + 500² − 2(300)(500)(0.5) = 90000 + 250000 − 150000 = 190000.'
      },
      {
        question: 'Why is it safest in Sine Rule bearing steps to calculate the angle opposite the SHORTER side first?',
        answer: 'Because the angle opposite a shorter side CANNOT be obtuse, eliminating the 180° − θ ambiguity.'
      },
      {
        question: 'If village P is on a bearing of 295° from town Q, what is the bearing of Q from P?',
        answer: '115°',
        explanation: '295° − 180° = 115°.'
      },
      {
        question: 'A boat sails 10 km on bearing 090° (due East) then 10 km on bearing 150°. Calculate exact distance from start.',
        answer: '10√3 ≈ 17.32 km',
        explanation: 'Back-bearing = 270°, interior angle = 270° − 150° = 120°; d² = 100 + 100 − 200(−0.5) = 300.'
      },
      {
        question: 'Find how far East a runner travels when running 20 km on bearing 030°.',
        answer: '10 km East',
        explanation: 'East displacement = 20 sin 30° = 20 × 0.5 = 10 km.'
      }
    ]
  },
  {
    id: 'ss2-mathematics-t2-s1',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 12,
    title: 'Circle Theorems Full Proofs',
    summary:
      'Deductive step-by-step proofs of the major Euclidean circle theorems: angle at centre = 2× angle at circumference, cyclic quad opposite angles = 180°, tangent ⊥ radius, and alternate segment theorem.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Calculating numeric angles only answers half of WAEC Paper 2 Part B—the other half routinely awards 6–8 full marks for writing the formal deductive proof of why angle at centre equals twice angle at circumference or why opposite angles of a cyclic quadrilateral sum to 180°. Understanding the exact auxiliary constructions (radii and diameters) transforms theorem proofs from rote memorisation into natural logic.',
    definitions: [
      {
        term: 'Theorem Proof Structure',
        meaning:
          'Standard four-stage WAEC proof format: Given → To Prove → Construction (auxiliary radii/diameters) → Stepwise Proof with geometric reasons.'
      },
      {
        term: 'Exterior Angle of Isosceles Radius Triangle',
        meaning:
          'Drawing radius CO extended past O creates two isosceles triangles (ΔOAC and ΔOBC) whose exterior angles equal 2x and 2y directly!'
      },
      {
        term: 'Concyclic Points',
        meaning:
          'Four or more points lying on the same circle; proved either when opposite angles sum to 180° or when one segment subtends equal angles at two points on the same side.'
      },
      {
        term: 'Perpendicularity Proof by Contradiction',
        meaning:
          'Assuming tangent is not perpendicular to OT drops a shorter perpendicular OQ to the tangent, placing Q inside the circle—contradicting the single-contact definition of a tangent!'
      }
    ],
    formulas: [
      {
        label: 'Proof 1 (Centre = 2× Circumference)',
        expression: 'Draw diameter COD ⇒ ext ∠AOD = 2x, ext ∠BOD = 2y ⇒ ∠AOB = 2(x + y) = 2∠ACB',
        notes: 'Handles acute, reflex, and cross-over cases identically (use subtraction 2x − 2y for cross-over!).'
      },
      {
        label: 'Proof 2 (Cyclic Quad Opp Angles)',
        expression: 'Join radii OA, OC ⇒ ∠AOC_minor = 2D and ∠AOC_reflex = 2B ⇒ 2B + 2D = 360° ⇒ B + D = 180°',
        notes: 'Relies directly on Proof 1—just three algebraic lines once radii are drawn!'
      }
    ],
    sections: [
      {
        heading: 'Proof A: Angle at Centre = 2× Angle at Circumference & Cyclic Quad Corollary',
        paragraphs: [
          'Given circle centre O with A, B, C on circumference: draw auxiliary line CO and extend it straight past O to point D. Because OA = OC = OB (all radii!), ΔOAC and ΔOBC are isosceles. Let ∠OAC = ∠OCA = x and ∠OBC = ∠OCB = y.',
          'By exterior angle of a triangle equals sum of two opposite interior angles: ∠AOD = x + x = 2x, and ∠BOD = y + y = 2y. Adding both gives ∠AOB = 2x + 2y = 2(x + y) = 2∠ACB! To prove opposite angles B and D of cyclic quad ABCD sum to 180°, immediately join OA and OC to O: minor ∠AOC = 2∠ADC and reflex ∠AOC = 2∠ABC. Since angles around point O sum to 360°, 2∠ABC + 2∠ADC = 360° ⇒ ∠ABC + ∠ADC = 180°!'
        ]
      },
      {
        heading: 'Proof B: Alternate Segment Theorem Using a Diameter at Contact Point',
        paragraphs: [
          'Given tangent PT touching circle at T and chord TA: draw auxiliary diameter TD through centre O, and join DA. Because TD is a diameter, angle in a semicircle makes ∠TAD = 90°; and tangent ⊥ radius makes ∠PTD = 90°.',
          'Now compare both right angles: in ΔTAD, ∠TDA = 90° − ∠ATD. Meanwhile at tangent T, ∠PTA = 90° − ∠ATD! Therefore ∠PTA = ∠TDA! Finally, for ANY point B sitting in the alternate segment on arc TA, angles in the same segment equal ∠TDA, proving ∠PTA = ∠TBA universally!'
        ]
      }
    ],
    typesList: [
      {
        name: 'Centre–Circumference Proof (All 3 Cases)',
        description: 'Handles O inside ∠ACB (add 2x + 2y), O on arm (one isosceles Δ), and O outside (subtract 2y − 2x).',
        example: 'Extension diameter COD works cleanly in every diagram.'
      },
      {
        name: 'Cyclic Quadrilateral Converse',
        description: 'Proving four vertices lie on a circle by verifying A + C = 180° or same-segment equality.',
        example: 'Quadrilateral with ∠P = 90° and ∠R = 90° is ALWAYS cyclic with QS as diameter!'
      },
      {
        name: 'Alternate Segment Diameter Proof',
        description: 'Bridges 90° tangent-radius with 90° semicircle triangle via shared angle ∠ATD.',
        example: '∠PTA = 90° − ∠ATD = ∠TDA = ∠TBA.'
      }
    ],
    characteristics: [
      'Drawing auxiliary radii (or a diameter through vertex/contact point) unlocks EVERY circle proof',
      'Always state "(radii of same circle)" immediately when setting base angles equal',
      'Opposite angles summing to 180° proves points are concyclic (converse theorem)',
      'Order of letters in "Given... To Prove... Construction... Proof..." earns full structure marks'
    ],
    advantages: [
      'Every proof reduces to 4–6 clean lines built directly from isosceles triangles and 90° semicircles',
      'Proving Centre = 2× Circumference immediately yields Semicircle = 90° and Cyclic Quad = 180° in 2 lines',
      'Converse theorems let you construct circles around right-angled engineering linkages'
    ],
    disadvantages: [
      'Skipping the Construction line (leaving examiners wondering where line COD or radius OA came from)',
      'Assuming base angles are equal without stating "OA = OC (radii)"',
      'Using numeric examples (e.g., testing 30° and 60°) instead of general algebraic variables x and y'
    ],
    table: {
      title: 'Circle Theorem Proofs Construction Cheat Sheet',
      headers: ['Theorem to Prove', 'Essential Construction Line', 'Key Engine Used'],
      rows: [
        ['∠Centre = 2∠Circumference', 'Join vertex C through O to D', 'Radii isosceles Δ + Exterior ∠ = sum opp int'],
        ['Cyclic Quad A + C = 180°', 'Join B and D to centre O (OB, OD)', '2∠A + 2∠C = 360° (angles at point O)'],
        ['Angles in Same Segment Equal', 'Join A and B to centre O (OA, OB)', 'Both equal ½ ∠AOB (angle at centre)'],
        ['Alternate Segment Theorem', 'Draw diameter TD from contact T', '∠PTD = 90° (tan⊥rad) and ∠TAD = 90° (semicircle)']
      ]
    },
    diagram: {
      title: 'Construction COD Proving ∠AOB = 2∠ACB',
      ascii: `            C
           /|\\
         x/ | \\y     Construction: Draw CO and extend to D
         /  O  \\     OA = OC = OB (radii)
        / 2x|2y \\    => ∠AOD = 2x, ∠BOD = 2y (ext ∠ of Δ)
       A----D----B   => ∠AOB = 2(x + y) = 2∠ACB`,
      description: 'Splitting ∠ACB into x + y via diameter COD creates two isosceles radii triangles whose exterior angles double x and y.'
    },
    workedExamples: [
      {
        problem: 'Prove formally that angles in the same segment of a circle are equal (∠ACB = ∠ADB).',
        steps: [
          'Given: Circle with centre O and points A, B, C, D on circumference with C and D on the same side of chord AB.',
          'To Prove: ∠ACB = ∠ADB.',
          'Construction: Join centre O to A and B (draw radii OA and OB).',
          'Proof: ∠AOB = 2∠ACB (angle at centre = 2× angle at circumference on arc AB).',
          'Also, ∠AOB = 2∠ADB (angle at centre = 2× angle at circumference on same arc AB).',
          'Therefore 2∠ACB = 2∠ADB ⇒ dividing by 2 gives ∠ACB = ∠ADB. Q.E.D.'
        ],
        answer: 'Formal 4-step proof established via central angle ∠AOB.'
      },
      {
        problem: 'Prove that the exterior angle ∠CBE of cyclic quadrilateral ABCD equals the opposite interior angle ∠ADC.',
        steps: [
          'Given: Cyclic quadrilateral ABCD with side AB extended to E.',
          'To Prove: ∠CBE = ∠ADC.',
          'Proof: ∠CBA + ∠ADC = 180° (opposite angles of a cyclic quadrilateral are supplementary).',
          'Also ∠CBA + ∠CBE = 180° (angles on a straight line ABE).',
          'Equate both: ∠CBA + ∠CBE = ∠CBA + ∠ADC.',
          'Subtract ∠CBA from both sides: ∠CBE = ∠ADC. Q.E.D.'
        ],
        answer: 'Formal algebraic proof via straight-line supplementarity.'
      }
    ],
    keyPoints: [
      'Always use general letters (x, y) — NEVER substitute specific numbers inside a general theorem proof.',
      'Begin every formal proof with Given, To Prove, Construction, and Proof headings.',
      'Write "(radii)" whenever claiming OA = OB = OC inside your proof.',
      'Memorise the four single-line constructions: COD, OA/OC, and diameter TD.',
      'Concyclic proofs check either Opp Angles = 180° or Same-Segment equality.'
    ],
    topicSummary:
      'Formal circle theorem proofs systematically deduce universal geometric laws using minimal auxiliary constructions (radii and diameters), isosceles symmetry, and exterior-angle axioms.',
    practiceQuestions: [
      {
        question: 'Why must you NEVER write x = 40° inside a general WAEC "Prove that..." theorem question?',
        answer: 'A numeric value proves only one special case, whereas a formal proof must hold for EVERY circle and angle using algebraic variables x and y.'
      },
      {
        question: 'In proving ∠AOB = 2∠ACB, what geometric fact makes ∠OAC = ∠OCA?',
        answer: 'OA = OC because both are radii of the same circle, making ΔOAC isosceles.'
      },
      {
        question: 'In proving the Alternate Segment Theorem, what construction is drawn from the point of tangency T?',
        answer: 'A diameter TD passing through centre O (forming both 90° tangent-radius and 90° semicircle angles).'
      },
      {
        question: 'A quadrilateral WXYZ has ∠W = 82°, ∠X = 95°, ∠Y = 98°, ∠Z = 85°. Is WXYZ cyclic? Give a reason.',
        answer: 'Yes, because opposite angles sum to 180° (82° + 98° = 180° and 95° + 85° = 180°).'
      },
      {
        question: 'Use the Centre-Circumference theorem in two lines to prove that any angle in a semicircle equals 90°.',
        answer: 'A diameter AB forms a 180° straight angle at centre O; hence ∠ACB = ½(180°) = 90°.'
      },
      {
        question: 'If ∠ADB = ∠ACB on the same side of segment AB, what geometric property do points A, B, C, D satisfy?',
        answer: 'They are concyclic (all four lie on a common circle).'
      }
    ]
  }
];
