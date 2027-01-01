import type {LessonTopic} from '../../types';

export const PHY_SS2_T3A_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-phy-7',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'physics',
    order: 17,
    title: 'Light: Reflection & Curved Mirrors',
    summary:
      'Laws of reflection, plane mirror images (n = 360/θ − 1), concave vs convex spherical mirrors, mirror equation (1/f = 1/u + 1/v), Real-is-Positive sign convention, and magnification.',
    readMinutes: 19,
    notes: [],
    introduction:
      'A barber’s shaving mirror zooms your face up huge; a car’s side wing mirror shrinks an entire highway into one panoramic frame! Both curve light rays smoothly using exact reflection laws and ONE compact mirror equation: 1/f = 1/u + 1/v!',
    definitions: [
      {term: 'Laws of Reflection', meaning: '1. Incident ray, reflected ray, and normal lie in the same plane. 2. Angle of incidence (i) strictly equals angle of reflection (r).'},
      {term: 'Real Image vs Virtual Image', meaning: 'Real images form where light rays actually meet (can be caught on a screen, inverted!). Virtual images form where rays only appear to diverge behind mirror (cannot be screened, upright!).'},
      {term: 'Principal Focus (F)', meaning: 'Point where rays parallel to the principal axis actually converge (concave) or appear to diverge from (convex).'},
      {term: 'Focal Length (f)', meaning: 'Distance from pole P to focus F; equals HALF the radius of curvature (f = r/2).'},
      {term: 'Linear Magnification (m)', meaning: 'Ratio of image height to object height: m = h_i / h_o = v / u.'},
    ],
    formulas: [
      {label: 'Mirror Equation', expression: '1 / f = 1 / u + 1 / v', notes: 'Real-is-Positive: concave f > 0; convex f < 0!'},
      {label: 'Magnification', expression: 'm = v / u = h_i / h_o', notes: 'Use |v| for image size ratio.'},
      {label: 'Two Inclined Plane Mirrors', expression: 'n = (360° / θ) − 1', notes: 'θ = angle between mirrors.'},
      {label: 'Radius & Focal Length', expression: 'f = r / 2', notes: 'Centre of curvature C = 2F.'},
    ],
    sections: [
      {
        heading: 'Real-Is-Positive Sign Convention (Zero Guesswork!)',
        paragraphs: ['Remember just three clean sign rules:'],
        bullets: [
          'Concave (converging) mirror: f is POSITIVE (+).',
          'Convex (diverging) mirror: f is NEGATIVE (−).',
          'Real object u is POSITIVE (+); Real image v is POSITIVE (+, inverted); Virtual image v is NEGATIVE (−, erect/upright)!',
        ],
      },
      {
        heading: 'Practical Uses of Concave vs Convex Mirrors',
        paragraphs: ['Every reflector picks mirror curvature deliberately:'],
        bullets: [
          'Concave mirror: shaving/dentist makeup mirror (object inside F → erect magnified virtual!), solar cookers, car headlight & torch parabolic reflectors (bulb at F → parallel beam!).',
          'Convex mirror: car rear-view/side mirrors & shop security mirrors (ALWAYS upright, diminished, MUCH wider field of view!).',
        ],
      },
    ],
    typesList: [
      {name: 'Plane Mirror', description: 'Same size, virtual, laterally inverted, v = −u.', example: 'Bathroom mirror, periscope.'},
      {name: 'Concave Mirror (f > 0)', description: 'Real/inverted images outside F; magnified virtual inside F!', example: 'Dentist mirror, solar furnace.'},
      {name: 'Convex Mirror (f < 0)', description: 'Always upright, diminished, virtual — wide field!', example: 'Vehicle side-view mirror.'},
    ],
    characteristics: [
      'Rotating a plane mirror by angle θ rotates the reflected ray by 2θ!',
      'To see your FULL body in a flat plane mirror, the mirror only needs to be HALF your height!',
    ],
    advantages: [
      'Convex mirrors eliminate blind spots on sharp roads; concave parabolic dishes concentrate sunlight cleanly without chromatic aberration.',
    ],
    disadvantages: [
      'Convex car mirrors make approaching cars look smaller and farther away than they really are!',
    ],
    table: {
      title: 'Concave Mirror Image Summary (f = focus, C = 2f)',
      headers: ['Object Position (u)', 'Image Position (v)', 'Nature & Size'],
      rows: [
        ['At infinity', 'At F', 'Real, inverted, tiny point'],
        ['Beyond C (u > 2f)', 'Between F and C', 'Real, inverted, diminished'],
        ['At C (u = 2f)', 'At C (v = 2f)', 'Real, inverted, same size (m = 1)'],
        ['Between F and C', 'Beyond C', 'Real, inverted, magnified'],
        ['Inside F (u < f)', 'Behind mirror (v < 0)', 'Virtual, ERECT, magnified! (shaving!)'],
      ],
    },
    diagram: {
      title: 'Concave Mirror (u < f Shaving Mirror) vs Convex Mirror',
      ascii:
        '   Concave (u < f):             Convex (any u):\n' +
        '     obj  | (mirror)  IMG         obj  | (mirror  img\n' +
        '      ↑   )            ↑           ↑   (           ↑ (tiny, virtual)\n' +
        '   ---+--F--P----------+        ---+---P-----F-----+--',
      description: 'An object placed inside F of a concave mirror forms a magnified upright virtual image behind the mirror; a convex mirror always yields a tiny upright wide-angle virtual image.',
    },
    workedExamples: [
      {
        problem: 'An object 3 cm tall stands 15 cm in front of a concave mirror of focal length 10 cm. Find: (a) image distance v, (b) magnification & image height, and (c) nature of image.',
        steps: [
          'Concave → f = +10 cm, u = +15 cm.',
          '1/v = 1/f − 1/u = 1/10 − 1/15 = (3 − 2)/30 = 1/30 → v = +30 cm.',
          '(b) m = v/u = 30/15 = 2.0 → h_i = 2 × 3 cm = 6.0 cm.',
          '(c) v is positive → REAL, inverted, magnified (2×), formed 30 cm in front of mirror.',
        ],
        answer: '(a) v = +30 cm; (b) m = 2, h_i = 6 cm; (c) Real, inverted, magnified.',
      },
    ],
    keyPoints: [
      '1/f = 1/u + 1/v; f = r/2; Real-is-Positive (convex f < 0!).',
      'Image count in two plane mirrors at angle θ: n = (360/θ) − 1.',
      'Plane mirror minimum height for full body = ½ person height.',
      'Convex mirrors ALWAYS give upright, diminished, virtual images with wide field of view.',
    ],
    topicSummary:
      'Reflection laws and the mirror equation (1/f = 1/u + 1/v) govern plane mirrors, magnifying concave shaving/headlight reflectors, and wide-angle convex rear-view mirrors.',
    practiceQuestions: [
      {question: 'How many images are formed when an object sits between two plane mirrors inclined at 60°?', answer: 'n = (360/60) − 1 = 6 − 1 = 5 images.'},
      {question: 'Why are convex mirrors used as car side-view mirrors instead of plane or concave mirrors?', answer: 'They always form upright images and offer a much wider field of view than flat mirrors.'},
      {question: 'An object sits 10 cm in front of a convex mirror of focal length 10 cm. Find the image position.', answer: 'f = −10, u = +10 → 1/v = −1/10 − 1/10 = −2/10 = −1/5 → v = −5 cm (virtual, behind mirror).'},
      {question: 'If a flat mirror rotates through 15°, through what angle does the reflected ray turn?', answer: '2 × 15° = 30°.'},
      {question: 'What is the minimum height of a vertical flat mirror needed for a 1.8 m tall student to see their full reflection?', answer: '1.8 ÷ 2 = 0.90 m.'},
      {question: 'Where must a torch bulb sit inside a concave reflector to emit a parallel searchlight beam?', answer: 'At the principal focus (F).'},
    ],
  },
  {
    id: 'ss2-phy-8',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'physics',
    order: 18,
    title: 'Refraction, Total Internal Reflection & Lenses',
    summary:
      'Snell’s law (n = sin i / sin r = c/v = real/apparent depth), critical angle & Total Internal Reflection (sin C = 1/n), optical fibres, mirages, prisms, and thin lens equation.',
    readMinutes: 20,
    notes: [],
    introduction:
      'Drop a pencil into a glass of water and it looks snapped in half! Watch a blazing desert highway shimmer like pools of water (mirage), or stream ultra-fast internet across oceans inside hair-thin glass fibres—ALL run on refraction and Total Internal Reflection!',
    definitions: [
      {term: 'Refraction', meaning: 'Bending of a light ray crossing obliquely between two media of different optical densities, caused by a change in light speed.'},
      {term: 'Snell’s Law (Refractive Index n)', meaning: 'Ratio sin i / sin r is constant for a given media pair: n = sin i / sin r = c/v = Real Depth / Apparent Depth.'},
      {term: 'Critical Angle (C)', meaning: 'Angle of incidence in the DENSER medium for which the refracted ray in the rarer medium grazes exactly at 90° along the boundary (sin C = 1/n).'},
      {term: 'Total Internal Reflection (TIR)', meaning: '100% reflection of light back inside a denser medium when: (1) light travels denser → rarer, AND (2) angle of incidence i > critical angle C!'},
      {term: 'Power of a Lens (P)', meaning: 'Reciprocal of focal length IN METRES: P = 1 / f(m) (SI unit: dioptre, D = m⁻¹; converging +, diverging −).'},
    ],
    formulas: [
      {label: 'Snell’s & Depth Laws', expression: 'n = sin i / sin r = c / v = Real Depth / Apparent Depth', notes: 'Glass n ≈ 1.5; Water n ≈ 1.33.'},
      {label: 'Critical Angle', expression: 'sin C = 1 / n', notes: 'Glass: C ≈ 42°; Water: C ≈ 49°; Diamond: C ≈ 24°!'},
      {label: 'Thin Lens Equation', expression: '1 / f = 1 / u + 1 / v', notes: 'Convex lens f > 0; Concave lens f < 0.'},
      {label: 'Lens Power (Dioptres)', expression: 'P (D) = 1 / f (metres)', notes: 'e.g., f = +0.5 m → P = +2.0 D.'},
    ],
    sections: [
      {
        heading: 'Two Mandatory Conditions for Total Internal Reflection (TIR)',
        paragraphs: ['Never miss either condition on WAEC exams:'],
        bullets: [
          '1. Light MUST travel from an optically DENSER medium TOWARD a LESS dense medium (e.g., glass → air, water → air — NEVER air → glass!).',
          '2. Angle of incidence (i) MUST strictly EXCEED the critical angle (i > C)!',
          'Applications: fibre-optic internet & endoscopes, sparkling diamonds (tiny C = 24° traps light inside!), binoculars/submarine prism periscopes (45°–90°–45°), road mirages!',
        ],
      },
      {
        heading: 'Minimum Deviation in a Triangular Glass Prism',
        paragraphs: ['For a prism of refracting angle A and minimum deviation D_m, refractive index obeys: n = sin[(A + D_m)/2] ÷ sin(A/2).'],
      },
    ],
    typesList: [
      {name: 'Convex (Converging) Lens', description: 'Thick centre, f > 0; real images or magnifying glass (u < f).', example: 'Camera, human eye, projector.'},
      {name: 'Concave (Diverging) Lens', description: 'Thin centre, f < 0; always upright diminished virtual.', example: 'Myopia (short-sight) eyeglasses.'},
      {name: 'Optical Fibre', description: 'Core (high n) inside cladding (low n) traps light via TIR.', example: 'Broadband cables & medical endoscopes.'},
    ],
    characteristics: [
      'Moving rare → dense (air → glass): bends TOWARD the normal, slows down, λ shrinks, f unchanged!',
      'Apparent depth is always SHALLOWER than real depth: swimming pools look shallower than they actually are!',
    ],
    advantages: [
      'Prism periscopes reflect 100% of light via TIR with zero ghost double-images unlike silvered mirrors.',
    ],
    disadvantages: [
      'Thick glass lenses show chromatic aberration (rainbow colour fringes) corrected by achromatic doublet lenses.',
    ],
    table: {
      title: 'Refractive Index & Critical Angle of Common Materials',
      headers: ['Medium (to Air)', 'Refractive Index (n)', 'Critical Angle (C)'],
      rows: [
        ['Water', '1.33 (4/3)', '≈ 48.6°'],
        ['Crown Glass', '1.50 (3/2)', '≈ 41.8°'],
        ['Diamond', '2.42', '≈ 24.4° (maximum sparkle!)'],
      ],
    },
    diagram: {
      title: 'Light Ray Crossing Glass → Air: Below C, At C, and TIR (i > C)',
      ascii:
        '   Air (less dense)     /     ________  (r=90° along surface!)   (none!)\n' +
        '   --------------------+------+----------------------------------------\n' +
        '   Glass (denser)     /      /  \\      \\      /\n' +
        '                    i<C    i=C         i>C (100% TIR!)',
      description: 'As incidence angle inside glass rises past 42° (C), refracted light disappears completely and 100% reflects back inside glass.',
    },
    workedExamples: [
      {
        problem: 'A coin sits at the bottom of a swimming pool 2.0 m deep (n_water = 4/3). Find: (a) apparent depth viewed from straight above, (b) critical angle of water (sin⁻¹ 0.75 ≈ 48.6°).',
        steps: [
          '(a) Apparent depth = Real depth ÷ n = 2.0 ÷ (4/3) = 2.0 × 0.75 = 1.50 m.',
          '(b) sin C = 1 ÷ n = 1 ÷ (4/3) = 0.75 → C = sin⁻¹(0.75) = 48.6°.',
        ],
        answer: '(a) Apparent depth = 1.50 m; (b) Critical angle C = 48.6°.',
      },
      {
        problem: 'Find the power in dioptres of a converging lens of focal length 25 cm.',
        steps: [
          'Convert f to metres: 25 cm = 0.25 m.',
          'P = 1 ÷ f = 1 ÷ 0.25 = +4.0 D.',
        ],
        answer: 'P = +4.0 D.',
      },
    ],
    keyPoints: [
      'n = sin i/sin r = c/v = Real Depth / Apparent Depth.',
      'TIR needs BOTH: denser → rarer AND i > C (sin C = 1/n).',
      'Lens power P = 1 / f(m) in dioptres (+ convex, − concave).',
      'Diamond sparkles brilliantly because its tiny C ≈ 24° traps light inside!',
    ],
    topicSummary:
      'Refraction and Total Internal Reflection govern bending speeds, shallow pool depths, mirages, sparkling diamonds, optical-fibre broadband, and image formation across converging and diverging lenses.',
    practiceQuestions: [
      {question: 'State the two conditions essential for Total Internal Reflection to occur.', answer: 'Light travels from a denser to a less dense medium, AND angle of incidence exceeds critical angle (i > C).'},
      {question: 'Why does a clear swimming pool appear shallower than its real depth?', answer: 'Light rays emerging from water into air bend away from the normal; the eye traces them back to a higher virtual apparent position.'},
      {question: 'Calculate the speed of light inside glass of refractive index 1.5 (c = 3.0×10⁸ m/s).', answer: 'v = c/n = (3.0×10⁸)/1.5 = 2.0 × 10⁸ m/s.'},
      {question: 'Explain why triangular prisms are preferred over silvered plane mirrors inside binoculars.', answer: 'Prisms use TIR (nearly 100% reflection) and produce crisp single images with no fading silver coating or double ghost reflection.'},
      {question: 'Find the focal length (in cm) of a diverging lens rated −2.5 D.', answer: 'f = 1/(−2.5) = −0.40 m = −40 cm.'},
      {question: 'Give two major applications of optical fibres.', answer: 'High-speed telecommunication/internet cables and medical endoscopes (keyhole viewing inside the body).'},
    ],
  },
  {
    id: 'ss2-phy-9',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'physics',
    order: 19,
    title: 'Simple Machines & Efficiency',
    summary:
      'Mechanical Advantage (MA = L/E), Velocity Ratio (VR = d_E/d_L), Efficiency (η = MA/VR × 100%), levers (1st/2nd/3rd class), pulleys, inclined plane, wheel & axle, and screw jack.',
    readMinutes: 18,
    notes: [],
    introduction:
      'No human hand can lift a Toyota engine off a chassis bare-handed—yet pull a gentle chain over a block-and-tackle pulley or twist a tiny screw jack, and a single person raises 2 tonnes effortlessly! Machines trade larger distance for smaller effort—never free energy!',
    definitions: [
      {term: 'Simple Machine', meaning: 'A mechanical device allowing a small effort force applied at one point to overcome a much larger load force at another point.'},
      {term: 'Mechanical Advantage (MA)', meaning: 'Ratio of Load overcome to Effort applied: MA = Load / Effort (dimensionless).'},
      {term: 'Velocity Ratio (VR)', meaning: 'Ratio of distance moved by effort to distance moved by load: VR = d_E / d_L (fixed strictly by machine geometry!).'},
      {term: 'Efficiency (η)', meaning: '(Useful Work Output ÷ Work Input) × 100% = (MA / VR) × 100%; ALWAYS < 100% in real machines due to friction!'},
      {term: 'Inclined Plane', meaning: 'Sloped ramp of length l and height h with VR = l / h = 1 / sin θ.'},
    ],
    formulas: [
      {label: 'Mechanical Advantage & VR', expression: 'MA = L / E   |   VR = d_E / d_L', notes: 'Pure ratios (no units!).'},
      {label: 'Efficiency Equation', expression: 'η = (MA / VR) × 100%', notes: 'Ideal machine: MA = VR (η = 100%).'},
      {label: 'Key Machine VRs', expression: 'Ramp: 1/sin θ  |  Wheel & Axle: R/r  |  Screw: 2πr/p', notes: 'Block & tackle: VR = total pulleys!' },
    ],
    sections: [
      {
        heading: 'Three Classes of Levers (Remember: "1–2–3 = F–L–E"!)',
        paragraphs: ['Identify whichever sits in the MIDDLE:'],
        bullets: [
          '1st Class (Fulcrum middle): scissors, pliers, seesaw, crowbar.',
          '2nd Class (Load middle): wheelbarrow, nutcracker, bottle opener (ALWAYS MA > 1!).',
          '3rd Class (Effort middle): human forearm, tweezers, broom, fishing rod (MA < 1 — trades force for SPEED!).',
        ],
      },
      {
        heading: 'Why Real Machine Efficiency Can NEVER Hit 100%',
        paragraphs: ['Every real machine wastes part of input effort overcoming: (1) friction between moving axles/gears/ropes, and (2) lifting the weight of moving pulley blocks and ropes themselves! Lubricating bearings raises efficiency by raising MA — while VR stays completely FIXED by geometry!'],
      },
    ],
    typesList: [
      {name: 'Block & Tackle Pulley', description: 'VR = number of ropes supporting lower block.', example: '4 pulleys → VR = 4.'},
      {name: 'Wheel & Axle', description: 'VR = R (wheel radius) / r (axle radius).', example: 'Car steering wheel, windlass well.'},
      {name: 'Screw Jack', description: 'VR = 2πr / pitch (huge VR!).', example: 'Lifting a car to change a flat tire.'},
    ],
    characteristics: [
      'VR is purely geometric and NEVER changes when lubricated; MA rises with lubrication, boosting efficiency.',
      'As load increases on a pulley system, efficiency actually climbs toward a ceiling because fixed pulley-block weight becomes a smaller fraction of total load!',
    ],
    advantages: [
      'Enables small human forces to hoist engines, draw deep well water, and roll heavy drums up ramps.',
    ],
    disadvantages: [
      'High VR demands pulling long lengths of rope or turning many handle revolutions.',
    ],
    table: {
      title: 'Summary of Simple Machine Velocity Ratios',
      headers: ['Machine', 'VR Formula', 'Example'],
      rows: [
        ['Block & Tackle Pulleys', 'Number of supporting ropes (n)', 'Garage chain hoist'],
        ['Inclined Plane (ramp)', 'l / h = 1 / sin θ', 'Loading ramp onto truck'],
        ['Wheel & Axle', 'R / r', 'Water well windlass'],
        ['Screw Jack', '2πr / p (pitch)', 'Car tire jack (massive VR!)'],
        ['Gears', 'Teeth on driven / Teeth on driver', 'Bicycle & car gearbox'],
      ],
    },
    diagram: {
      title: 'Three Lever Classes (Middle Element Rule: F–L–E)',
      ascii:
        '   1st Class (F mid):   E v ----^---- L v   (scissors, seesaw)\n' +
        '   2nd Class (L mid):   ^ ------L v-- E ^   (wheelbarrow, nutcracker)\n' +
        '   3rd Class (E mid):   ^ --E ^------ L v   (tweezers, human arm)',
      description: 'Checking whether Fulcrum, Load, or Effort sits in the middle identifies every lever class immediately.',
    },
    workedExamples: [
      {
        problem: 'A block-and-tackle pulley system of 4 pulleys lifts a 600 N crate using an effort of 200 N. Calculate: (a) MA, (b) VR, and (c) efficiency.',
        steps: [
          '(a) MA = Load ÷ Effort = 600 ÷ 200 = 3.0.',
          '(b) 4-pulley system → VR = 4.',
          '(c) η = (MA ÷ VR) × 100% = (3.0 ÷ 4) × 100% = 75.0%.',
        ],
        answer: '(a) MA = 3.0; (b) VR = 4; (c) Efficiency = 75.0%.',
      },
      {
        problem: 'A screw jack has pitch 0.5 cm and handle length 35 cm. If its efficiency is 40%, what effort lifts a 4,400 N car? (π = 22/7).',
        steps: [
          'VR = (2πr) ÷ p = (2 × 22/7 × 35) ÷ 0.5 = 220 ÷ 0.5 = 440.',
          'MA = η × VR = 0.40 × 440 = 176.',
          'Effort = Load ÷ MA = 4,400 ÷ 176 = 25.0 N!',
        ],
        answer: 'Effort = 25.0 N (only ~2.5 kg push lifts 440 kg!).',
      },
    ],
    keyPoints: [
      'MA = L/E; VR = d_E/d_L (fixed by geometry!); η = (MA/VR) × 100%.',
      'Real efficiency is always < 100% (friction + weight of moving parts).',
      'Lever classes: 1st = F mid; 2nd = L mid; 3rd = E mid (F–L–E!).',
      'Screw jack VR = 2πr / pitch.',
    ],
    topicSummary:
      'Simple machines multiply force safely by trading effort distance for load resistance (MA ≤ VR), with real efficiency capped below 100% by friction and moving-part weight.',
    practiceQuestions: [
      {question: 'Give two reasons why no real machine can reach 100% efficiency.', answer: 'Energy is wasted overcoming friction between moving parts and lifting the weight of movable parts (e.g., lower pulley block).'},
      {question: 'State the lever class of (a) wheelbarrow, (b) tweezers, and (c) scissors.', answer: '(a) 2nd class (load mid); (b) 3rd class (effort mid); (c) 1st class (fulcrum mid).'},
      {question: 'A 5 m smooth ramp rises 1 m vertically. Find its ideal VR and effort needed to push up 500 N.', answer: 'VR = 5/1 = 5; ideal effort = 500/5 = 100 N.'},
      {question: 'Distinguish between Mechanical Advantage and Velocity Ratio.', answer: 'MA = Load/Effort (affected by friction); VR = effort distance/load distance (depends solely on geometry).'},
      {question: 'A machine has VR = 6 and efficiency 80%. Find its MA and effort needed to lift 960 N.', answer: 'MA = 0.8 × 6 = 4.8 → Effort = 960/4.8 = 200 N.'},
      {question: 'How does lubricating a pulley axle affect MA, VR, and efficiency?', answer: 'MA increases, efficiency increases, and VR remains strictly unchanged.'},
    ],
  },
  {
    id: 'ss2-physics-t3-s1',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'physics',
    order: 20,
    title: 'Reflection & Refraction Mastery',
    summary:
      'Integrated ray-tracing drills for convex and concave lenses, triangular prism dispersion, combined thin-lens focal length, rectangular glass-block lateral displacement, and sign-convention mastery.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Combining mirrors, lenses, glass blocks, and prisms into ONE problem-solving toolkit makes WAEC ray-optics essays feel effortless! Master the three principal rays and every single image question—from magnifying glasses to slide projectors—draws itself in seconds.',
    definitions: [
      {term: 'Lateral Displacement', meaning: 'Perpendicular sideways shift between an incoming ray entering a parallel-sided glass block and the parallel emergent ray exiting the opposite face.'},
      {term: 'Angular Deviation (d)', meaning: 'Total angle by which a glass prism bends an incoming light ray away from its original straight path (minimum when i₁ = e!).'},
      {term: 'Optical Centre (O)', meaning: 'Exact geometric midpoint of a thin lens through which any ray passes completely undeviated.'},
      {term: 'Equivalent Focal Length (Two Contact Lenses)', meaning: 'Combined lens formula: 1/F = 1/f₁ + 1/f₂ (powers simply add: P = P₁ + P₂!).'},
      {term: 'Principal Axis', meaning: 'Straight line joining centres of curvature and passing perpendicularly through the optical centre of a lens.'},
    ],
    formulas: [
      {label: 'Prism Refractive Index', expression: 'n = sin[(A + D_m) / 2] / sin(A / 2)', notes: 'A = prism apex angle; D_m = min deviation.'},
      {label: 'Two Thin Lenses in Contact', expression: '1 / F = 1 / f₁ + 1 / f₂   ⇒   P = P₁ + P₂', notes: 'Watch +/− signs!'},
      {label: 'Lens Equation & Size', expression: '1/f = 1/u + 1/v,   m = v/u', notes: 'Concave lens: f < 0, v < 0 always!'},
    ],
    sections: [
      {
        heading: 'Three Principal Rays for Any Thin Convex Lens',
        paragraphs: ['Draw just ANY two of these three rays to locate any image immediately:'],
        bullets: [
          '1. Parallel ray → refracts straight through far principal focus (F).',
          '2. Centre ray → passes straight through optical centre (O) completely unbent.',
          '3. Focus ray → emerges strictly parallel to the principal axis!',
        ],
      },
      {
        heading: 'Convex Lens Image Positions (Complete Projector → Magnifier Map)',
        paragraphs: ['Move an object closer toward a convex lens and watch the image slide right and grow: at 2F → same size at 2F (photocopier); between F and 2F → magnified real beyond 2F (projector); inside F → HUGE upright virtual image (magnifying glass!).'],
      },
    ],
    typesList: [
      {name: 'Magnifying Glass', description: 'Object inside F (u < f) of convex lens.', example: 'Upright, enlarged, virtual image.'},
      {name: 'Camera / Eye Lens', description: 'Object beyond 2F (u > 2f).', example: 'Diminished, inverted, real on film/retina.'},
      {name: 'Slide Projector', description: 'Object between F and 2F.', example: 'Enlarged, inverted, real on screen.'},
    ],
    characteristics: [
      'A ray entering a parallel-sided glass block emerges strictly PARALLEL to the incident ray (zero angular deviation, only sideways lateral shift!).',
      'Minimum prism deviation happens symmetrically when incident angle equals emergent angle (ray inside prism runs parallel to base!).',
    ],
    advantages: [
      'Combining lenses of opposite sign cancels chromatic distortion in sharp camera optics.',
    ],
    disadvantages: [
      'Mixing up mirror vs lens sign conventions loses easy numerical marks.',
    ],
    table: {
      title: 'Convex Lens Object Position vs Optical Device',
      headers: ['Object Position', 'Image Type & Size', 'Real Optical Device'],
      rows: [
        ['Beyond 2F (u > 2f)', 'Real, inverted, diminished', 'Camera, Human eye'],
        ['At 2F (u = 2f)', 'Real, inverted, SAME size', '1:1 photocopier lens'],
        ['Between F and 2F', 'Real, inverted, MAGNIFIED', 'Cinema / slide projector'],
        ['At F (u = f)', 'At infinity (parallel rays)', 'Spotlight condenser'],
        ['Inside F (u < f)', 'Virtual, ERECT, magnified', 'Simple magnifying glass'],
      ],
    },
    diagram: {
      title: 'Parallel Glass Block Lateral Shift vs Prism Deviation',
      ascii:
        '   Glass Block:                 Triangular Prism:\n' +
        '     \\  (incident)                 /\\   D (deviation)\n' +
        '   [==\\=====]                     /  \\--.\n' +
        '       \\ (bent toward N)         /____\\  \\ (emergent)\n' +
        '        \\ (parallel emergent!)',
      description: 'Parallel glass shifts light sideways without changing final direction; a triangular prism deflects rays permanently toward its thicker base.',
    },
    workedExamples: [
      {
        problem: 'A convex lens (f₁ = +20 cm) is placed tightly in contact with a concave lens (f₂ = −50 cm). Find the combined focal length F and power P.',
        steps: [
          '1/F = 1/20 + 1/(−50) = (5 − 2) / 100 = 3 / 100.',
          'F = 100 ÷ 3 = +33.3 cm (+0.333 m) — still converging!',
          'Power P = 1 ÷ 0.333 = +3.0 D (check: +5.0 D + (−2.0 D) = +3.0 D!).',
        ],
        answer: 'F = +33.3 cm; Power P = +3.0 D.',
      },
    ],
    keyPoints: [
      'Two lenses in contact: P_total = P₁ + P₂ (watch +/− signs!).',
      'Parallel glass block gives lateral shift, ZERO net angular deviation.',
      'Minimum prism deviation occurs when i₁ = e (symmetric path!).',
      'Camera (u > 2f); Projector (f < u < 2f); Magnifying glass (u < f).',
    ],
    topicSummary:
      'Ray-tracing rules, thin-lens combinations (P = P₁ + P₂), lateral glass shifts, and prism minimum-deviation formulas unify all practical optical devices.',
    practiceQuestions: [
      {question: 'Where must an object sit before a convex lens to act as (a) a camera, (b) a projector, and (c) a magnifying glass?', answer: '(a) Beyond 2F; (b) Between F and 2F; (c) Between O and F (inside f).'},
      {question: 'What is the angle between an incident ray and emergent ray exiting a parallel-sided glass block?', answer: '0° (they are strictly parallel, only laterally shifted).'},
      {question: 'Find the power of a +10 cm convex lens paired tightly with a −20 cm concave lens.', answer: '+10 D + (−5 D) = +5.0 D (F = +20 cm).'},
      {question: 'A 60° glass prism gives minimum deviation 30°. Calculate its refractive index n. (sin 45°=0.707, sin 30°=0.5).', answer: 'n = sin(45°)/sin(30°) = 0.707/0.5 = 1.41.'},
      {question: 'Which image type can ALWAYS be caught on a white screen: real or virtual?', answer: 'Real image only.'},
      {question: 'Does a concave (diverging) lens ever form a real magnified image of a real object?', answer: 'No—it always forms an upright, diminished, virtual image.'},
    ],
  },
];
