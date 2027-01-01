import type {LessonTopic} from '../../types';

export const PHY_SS1_T1A_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-phy-1',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'physics',
    order: 1,
    title: 'Fundamental & Derived Quantities, Units and Dimensions',
    summary:
      'The seven SI base quantities, derived physical quantities, dimensional analysis (M, L, T), checking homogeneity of physics equations, and metric prefixes.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every measurement in science—whether timing a 100 m sprint, weighing cooking gas, or calculating rocket thrust—relies on ONE universal language of quantities and SI units. Without agreed units, a bridge blueprint written in centimetres and built in inches collapses instantly!',
    definitions: [
      {term: 'Fundamental Quantity', meaning: 'An independent basic physical quantity that cannot be expressed in terms of other quantities (e.g., length, mass, time, electric current, temperature, luminous intensity, amount of substance).'},
      {term: 'Derived Quantity', meaning: 'A physical quantity obtained by multiplying or dividing fundamental quantities (e.g., speed = length/time, force = mass × acceleration).'},
      {term: 'SI Unit (Système International)', meaning: 'Internationally standardized metric system adopted in science so measurements match identically worldwide (m, kg, s, A, K, mol, cd).'},
      {term: 'Dimension', meaning: 'The mathematical power to which fundamental quantities Mass [M], Length [L], and Time [T] are raised to represent a physical quantity.'},
      {term: 'Principle of Homogeneity', meaning: 'Rule stating that every added, subtracted, or equated term inside a valid physics equation MUST have the exact same dimensions.'},
      {term: 'Metric Prefix', meaning: 'Standard power-of-ten shorthand attached before a unit (e.g., kilo k = 10³, milli m = 10⁻³, micro μ = 10⁻⁶, nano n = 10⁻⁹).'},
    ],
    formulas: [
      {label: 'Velocity Dimension', expression: '[v] = [L]/[T] = LT⁻¹', notes: 'SI unit: m/s (m s⁻¹).'},
      {label: 'Acceleration Dimension', expression: '[a] = LT⁻²', notes: 'SI unit: m/s² (m s⁻²).'},
      {label: 'Force Dimension (F = ma)', expression: '[F] = MLT⁻²', notes: 'SI unit: newton (N = kg·m/s²).'},
      {label: 'Work / Energy Dimension (W = Fs)', expression: '[W] = ML²T⁻²', notes: 'SI unit: joule (J = N·m).'},
    ],
    sections: [
      {
        heading: 'The Seven SI Fundamental Quantities',
        paragraphs: ['All physical laws in mechanics, heat, electricity, and optics build strictly from these seven base units:'],
        bullets: [
          'Length (l): metre (m) [L] | Mass (m): kilogram (kg) [M] | Time (t): second (s) [T].',
          'Electric current (I): ampere (A) | Thermodynamic temperature (T): kelvin (K).',
          'Amount of substance (n): mole (mol) | Luminous intensity (Iᵥ): candela (cd).',
        ],
      },
      {
        heading: 'Three Practical Uses of Dimensional Analysis',
        paragraphs: ['Dimensions let physicists catch algebra mistakes BEFORE touching a calculator:'],
        bullets: [
          '1. Checking equation correctness: if LHS dimensions ≠ RHS dimensions, the formula is GUARANTEED wrong!',
          '2. Deriving relationships: e.g., proving pendulum period T = k√(l/g) from length l and gravity g.',
          '3. Finding units of unknown constants: e.g., Newton’s gravitational constant G has [G] = M⁻¹L³T⁻² → N·m²/kg².',
        ],
      },
    ],
    typesList: [
      {name: 'Fundamental Quantities', description: 'Independent base measures.', example: 'Length (m), Mass (kg), Time (s).'},
      {name: 'Derived Quantities', description: 'Built from base quantities.', example: 'Force (N), Pressure (Pa), Power (W).'},
      {name: 'Dimensionless Quantities', description: 'Pure ratios whose units cancel completely.', example: 'Strain, refractive index, coefficient of friction (μ).'},
    ],
    characteristics: [
      'Pure numbers (like ½, 2π, or sin θ) carry NO dimensions and are ignored during homogeneity checks.',
      'A dimensionally correct equation is NOT automatically numerically exact (e.g., s = ut + 5at² is dimensionally right but misses the ½!).',
    ],
    advantages: [
      'Prevents costly unit-conversion disasters in engineering, aviation, and hospital drug dosing.',
    ],
    disadvantages: [
      'Dimensional analysis cannot reveal dimensionless constants like ½, 2π, or e, nor distinguish vector direction.',
    ],
    table: {
      title: 'Common Derived Quantities, Dimensions & SI Units',
      headers: ['Quantity', 'Formula', 'Dimensions', 'SI Unit'],
      rows: [
        ['Area', 'l × b', 'L²', 'm²'],
        ['Density', 'mass ÷ volume', 'ML⁻³', 'kg/m³'],
        ['Force', 'mass × acceleration', 'MLT⁻²', 'N (kg·m/s²)'],
        ['Pressure', 'force ÷ area', 'ML⁻¹T⁻²', 'Pa (N/m²)'],
        ['Work / Energy', 'force × distance', 'ML²T⁻²', 'J (N·m)'],
        ['Power', 'work ÷ time', 'ML²T⁻³', 'W (J/s)'],
      ],
    },
    diagram: {
      title: 'Building Derived Quantities from Base [M], [L], [T]',
      ascii:
        '   [M]  [L]  [T]\n' +
        '    |    |    |---> Velocity = L T⁻¹ (m/s) ---> Accel = L T⁻² (m/s²)\n' +
        '    |    +-----------------------------------------> x [M] = Force (MLT⁻², N)\n' +
        '    +---> ÷ [L]² = Pressure (ML⁻¹T⁻², Pa)  |  x [L] = Energy (ML²T⁻², J)',
      description: 'Every mechanical unit branches logically from just three fundamental building blocks: Mass [M], Length [L], and Time [T].',
    },
    workedExamples: [
      {
        problem: 'Check whether the equation v² = u² + 2as is dimensionally homogeneous, where u and v are velocities, a is acceleration, and s is displacement.',
        steps: [
          'Find [LHS]: [v²] = (LT⁻¹)² = L²T⁻².',
          'Find [u²]: (LT⁻¹)² = L²T⁻².',
          'Find [2as]: ignore pure number 2 → [a][s] = (LT⁻²)(L) = L²T⁻².',
          'Compare: L²T⁻² = L²T⁻² + L²T⁻² (all three terms match!).',
        ],
        answer: 'Yes, the equation is dimensionally homogeneous (all terms = L²T⁻²).',
      },
      {
        problem: 'Given that F = G m₁m₂ / r², find the dimensions and SI unit of G.',
        steps: [
          'Rearrange: G = F r² / (m₁ m₂).',
          'Substitute dimensions: [G] = (MLT⁻²)(L²) / (M × M) = ML³T⁻² / M².',
          'Simplify: [G] = M⁻¹L³T⁻².',
          'Match SI units: m³/(kg·s²) or N·m²/kg².',
        ],
        answer: '[G] = M⁻¹L³T⁻²; SI unit: N·m² kg⁻² (or m³ kg⁻¹ s⁻²).',
      },
    ],
    keyPoints: [
      'Seven SI base units: m, kg, s, A, K, mol, cd.',
      'Force = MLT⁻² (N); Energy = ML²T⁻² (J); Power = ML²T⁻³ (W); Pressure = ML⁻¹T⁻² (Pa).',
      'Homogeneity requires every added/equated term to share identical dimensions.',
      'Dimensionless constants (½, 2π) cannot be determined by dimensional analysis.',
    ],
    topicSummary:
      'SI base units standardize all physical measurement worldwide, while dimensional analysis verifies equation consistency, derives scaling laws, and reveals exact units of derived constants.',
    practiceQuestions: [
      {question: 'State the SI unit and symbol of (a) electric current, (b) thermodynamic temperature, and (c) luminous intensity.', answer: '(a) ampere (A); (b) kelvin (K); (c) candela (cd).'},
      {question: 'Find the dimensions of momentum (p = mv) and impulse (J = Ft) and state what they prove.', answer: '[p] = MLT⁻¹; [J] = (MLT⁻²)(T) = MLT⁻¹. Identical dimensions confirm impulse equals change in momentum.'},
      {question: 'Convert 72 km/h to m/s and 4.5 g/cm³ to kg/m³.', answer: '72 × (1,000/3,600) = 20 m/s; 4.5 × 1,000 = 4,500 kg/m³.'},
      {question: 'Give one limitation of dimensional analysis.', answer: 'It cannot determine pure dimensionless constants (like ½ or 2π) or confirm whether a vector sign is correct.'},
      {question: 'Find the dimension of frequency (f = 1/T) and name its SI unit.', answer: '[f] = T⁻¹; SI unit: hertz (Hz).'},
      {question: 'Is strain (extension ÷ original length) a fundamental, derived, or dimensionless quantity?', answer: 'Dimensionless quantity (L/L = 1; no unit).'},
    ],
  },
  {
    id: 'ss1-phy-2',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'physics',
    order: 2,
    title: 'Position, Distance, Displacement & Motion',
    summary:
      'Coordinates & frame of reference, distance vs displacement, speed vs velocity, acceleration, uniform vs non-uniform motion, and types of mechanical motion.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Run one full lap around a 400 m athletics track and stop where you began: your smartwatch boasts "400 m covered!", yet your physics teacher smiles and says "Your displacement is ZERO!" Distinguishing total path travelled from straight-line change of position unlocks all of kinematics.',
    definitions: [
      {term: 'Frame of Reference', meaning: 'A fixed coordinate point or background against which an object’s position and motion are observed (e.g., ground, station).'},
      {term: 'Distance (s)', meaning: 'Total actual path length travelled by a body regardless of direction; a scalar quantity (SI unit: m).'},
      {term: 'Displacement', meaning: 'Shortest straight-line distance from start point to end point in a specified direction; a vector quantity (SI unit: m).'},
      {term: 'Speed', meaning: 'Time rate of change of distance travelled (scalar): speed = distance ÷ time (m/s).'},
      {term: 'Velocity', meaning: 'Time rate of change of displacement in a stated direction (vector): v = displacement ÷ time (m/s).'},
      {term: 'Acceleration (a)', meaning: 'Time rate of change of velocity: a = (v − u) ÷ t (m/s²); negative acceleration slowing motion is deceleration (retardation).'},
    ],
    formulas: [
      {label: 'Average Speed', expression: 'v_avg = Total Distance / Total Time', notes: 'Unit: m/s.'},
      {label: 'Average Velocity', expression: 'v = Δs (displacement) / t', notes: 'Unit: m/s (with direction).'},
      {label: 'Acceleration', expression: 'a = (v − u) / t', notes: 'Unit: m/s².'},
    ],
    sections: [
      {
        heading: 'Four Classic Types of Motion',
        paragraphs: ['Everyday objects move in distinct geometric patterns:'],
        bullets: [
          'Translational (rectilinear): entire object shifts from one place to another (e.g., car along a straight highway).',
          'Rotational: object spins around a fixed internal axis (e.g., ceiling-fan blades, spinning Earth).',
          'Oscillatory (vibrational): rapid to-and-fro motion about a mean position (e.g., simple pendulum, guitar string).',
          'Random (Brownian): irregular zigzag motion (e.g., smoke particles bombarded by air molecules).',
        ],
      },
      {
        heading: 'Why Speed Can Be Constant While Velocity Changes!',
        paragraphs: [
          'Because velocity carries BOTH magnitude AND direction, a car rounding a bend at a steady 60 km/h on its speedometer is STILL accelerating—its direction changes continuously! Any change in speed, direction, or both produces acceleration.',
        ],
      },
    ],
    typesList: [
      {name: 'Uniform Velocity', description: 'Equal displacements in equal time intervals (a = 0).', example: 'Train gliding straight at 25 m/s.'},
      {name: 'Uniform Acceleration', description: 'Velocity rises by equal amounts each second.', example: 'Free-falling stone (g ≈ 10 m/s²).'},
      {name: 'Retardation (Deceleration)', description: 'Negative acceleration reducing speed.', example: 'Car braking smoothly to a halt.'},
    ],
    characteristics: [
      'Distance is always ≥ |Displacement|; they are equal ONLY for straight-line motion without reversing.',
      'A round trip returning to the starting point always yields zero displacement and zero average velocity.',
    ],
    advantages: [
      'Coordinate tracking and velocity vectors underpin GPS navigation, radar, and air-traffic control.',
    ],
    disadvantages: [
      'Average speed hides peak instantaneous hazards (e.g., a speeding car stopping briefly for fuel lowers its average!).',
    ],
    table: {
      title: 'Distance vs Displacement & Speed vs Velocity',
      headers: ['Feature', 'Distance / Speed', 'Displacement / Velocity'],
      rows: [
        ['Quantity Type', 'Scalar (magnitude only)', 'Vector (magnitude + direction)'],
        ['Full 400 m Lap', '400 m', '0 m'],
        ['Can Be Negative?', 'Never (≥ 0)', 'Yes (opposite reference direction)'],
        ['SI Unit', 'm / m·s⁻¹', 'm / m·s⁻¹ (with direction)'],
      ],
    },
    diagram: {
      title: 'Right-Angle Walk: Distance vs Displacement',
      ascii:
        '       N\n' +
        '       ^       B (end)\n' +
        '       |      /|\n' +
        '  3 m  |     / | 3 m     Distance = 4 m + 3 m = 7 m\n' +
        '       |    /  |         Displacement = √(4² + 3²) = 5 m NE!\n' +
        '       +---/---+--> E\n' +
        '     A (start) 4 m',
      description: 'Walking 4 m East then 3 m North covers 7 m of path distance but produces only a 5 m straight-line displacement northeast.',
    },
    workedExamples: [
      {
        problem: 'A student walks 40 m East in 10 s, then immediately walks 30 m North in 10 s. Calculate: (a) total distance, (b) average speed, (c) displacement magnitude, and (d) average velocity magnitude.',
        steps: [
          '(a) Total distance = 40 m + 30 m = 70 m.',
          '(b) Total time = 10 s + 10 s = 20 s → Average speed = 70 ÷ 20 = 3.5 m/s.',
          '(c) By Pythagoras: displacement = √(40² + 30²) = √(1,600 + 900) = √2,500 = 50 m (tan θ = 30/40 → 36.9° North of East).',
          '(d) Average velocity = 50 m ÷ 20 s = 2.5 m/s (at 36.9° N of E).',
        ],
        answer: '(a) 70 m; (b) 3.5 m/s; (c) 50 m (36.9° N of E); (d) 2.5 m/s.',
      },
      {
        problem: 'A bus accelerates uniformly from 5 m/s to 25 m/s in 8 s. Find its acceleration.',
        steps: [
          'Given: u = 5 m/s, v = 25 m/s, t = 8 s.',
          'a = (v − u) ÷ t = (25 − 5) ÷ 8 = 20 ÷ 8 = 2.5 m/s².',
        ],
        answer: 'a = 2.5 m/s².',
      },
    ],
    keyPoints: [
      'Distance & speed are scalars; displacement, velocity, and acceleration are vectors.',
      'Displacement = 0 for any closed round trip back to start.',
      'Constant speed on a curved path STILL has non-zero acceleration (direction changes!).',
      'Retardation = negative acceleration (slowing down).',
    ],
    topicSummary:
      'Kinematics separates scalar path distance and speed from directional vector displacement, velocity, and acceleration—classification that governs straight, rotational, oscillatory, and random motions.',
    practiceQuestions: [
      {question: 'State the difference between distance and displacement with one athletics example.', answer: 'Distance is total path length (scalar); displacement is straight-line distance with direction (vector). On a 400 m closed track lap, distance = 400 m but displacement = 0 m.'},
      {question: 'A cyclist travels 120 m East and then 50 m West in 34 s. Calculate (a) average speed and (b) average velocity.', answer: '(a) (120+50)/34 = 170/34 = 5.0 m/s. (b) (120−50)/34 = 70/34 = 2.06 m/s East.'},
      {question: 'A car slows uniformly from 30 m/s to rest in 6 s. Find its deceleration.', answer: 'a = (0 − 30) / 6 = −5.0 m/s² (deceleration = 5.0 m/s²).'},
      {question: 'Classify the motion of (a) a swinging pendulum, (b) spinning fan blades, and (c) smoke specks in air.', answer: '(a) Oscillatory; (b) Rotational; (c) Random (Brownian).'},
      {question: 'Can a body have constant speed and still be accelerating? Explain briefly.', answer: 'Yes—when moving around a curved/circular path, its direction changes continuously, so its velocity changes.'},
      {question: 'State the SI unit and vector/scalar type of acceleration.', answer: 'm/s² (m s⁻²); vector quantity.'},
    ],
  },
  {
    id: 'ss1-phy-3',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'physics',
    order: 3,
    title: 'Scalar & Vector Quantities and Forces',
    summary:
      'Types of forces (contact vs non-contact), mass vs weight (W = mg), static vs kinetic friction, laws of solid friction, and free-body diagrams.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Push a heavy wooden crate across concrete: it stubbornly fights back until your push overcomes static friction, then suddenly glides! Forces pull apples down, hold planets in orbit, keep tires gripping wet asphalt, and stretch rubber bands—every single push or pull obeys clean vector rules.',
    definitions: [
      {term: 'Force (F)', meaning: 'A push or pull that changes or tends to change a body’s state of rest, uniform motion, direction, or shape (vector; SI unit: newton, N).'},
      {term: 'Mass (m)', meaning: 'Quantity of matter contained in a body (scalar; SI unit: kg); stays constant everywhere in the universe.'},
      {term: 'Weight (W)', meaning: 'Gravitational pull acting downward on a body’s mass: W = mg (vector; SI unit: N); varies slightly with location/planet.'},
      {term: 'Friction', meaning: 'Resistive force opposing relative sliding motion between two surfaces in contact (always acts parallel to the contact surface).'},
      {term: 'Limiting Static Friction (Fₛ)', meaning: 'Maximum static friction force just before a resting object begins to slide: Fₛ = μₛ R.'},
      {term: 'Normal Reaction (R)', meaning: 'Perpendicular upward support force exerted by a surface against a resting body (R = mg on horizontal level ground).'},
    ],
    formulas: [
      {label: 'Weight Formula', expression: 'W = m × g', notes: 'Take g ≈ 10 m/s² (or 9.8 m/s²).'},
      {label: 'Coefficient of Friction', expression: 'μ = F / R', notes: 'Dimensionless pure ratio (typically 0 < μ < 1).'},
      {label: 'Newton’s Second Law', expression: 'F_net = m × a', notes: '1 N gives 1 kg mass 1 m/s² acceleration.'},
    ],
    sections: [
      {
        heading: 'Contact Forces vs Non-Contact (Field) Forces',
        paragraphs: ['All forces in nature fall into two physical groups:'],
        bullets: [
          'Contact forces (require physical touch): friction, tension (in ropes), normal reaction, upthrust (in fluids), air drag, elastic spring force.',
          'Non-contact / Field forces (act across empty space): gravitational force, electrostatic force, magnetic force.',
        ],
      },
      {
        heading: 'Laws of Solid Friction & Ways to Reduce It',
        paragraphs: ['Solid sliding friction obeys four classic textbook laws:'],
        bullets: [
          '1. Opposes motion; acts parallel to surfaces in contact.',
          '2. Independent of apparent surface area of contact (for uniform surfaces).',
          '3. Directly proportional to normal reaction R (F = μR).',
          '4. Static limiting friction > dynamic (sliding) friction slightly.',
          'Reducing friction: oil/grease lubrication, ball/roller bearings, polishing surfaces, streamlining aerodynamic shapes, air cushions (hovercraft).',
        ],
      },
    ],
    typesList: [
      {name: 'Static Friction', description: 'Prevents a resting object from starting to slide.', example: 'Parked car holding on a gentle hill.'},
      {name: 'Kinetic / Sliding Friction', description: 'Resists an object already sliding.', example: 'Wooden box dragged across floor.'},
      {name: 'Fluid Drag / Viscosity', description: 'Resists motion through liquids or gases.', example: 'Parachutist reaching terminal velocity.'},
    ],
    characteristics: [
      'Your mass on the Moon equals your mass on Earth, but your weight drops to ~1/6th because g_Moon ≈ 1.6 m/s²!',
      'Coefficient of friction μ is purely dimensionless (N ÷ N cancels!).',
    ],
    advantages: [
      'Friction lets shoes walk without slipping, brakes stop cars, nails hold wood together, and hands grip pens.',
    ],
    disadvantages: [
      'Unwanted friction wastes mechanical energy as heat, wears down engine pistons and shoe soles, and lowers machine efficiency.',
    ],
    table: {
      title: 'Mass vs Weight Comparison',
      headers: ['Property', 'Mass (m)', 'Weight (W = mg)'],
      rows: [
        ['Quantity Type', 'Scalar', 'Vector (downward toward Earth centre)'],
        ['SI Unit', 'kilogram (kg)', 'newton (N)'],
        ['Measuring Instrument', 'Beam / chemical balance', 'Spring balance (calibrated in N)'],
        ['Change with Location', 'Constant everywhere', 'Varies with g (Earth vs Moon)'],
      ],
    },
    diagram: {
      title: 'Free-Body Diagram of a Block Pulled Across a Rough Floor',
      ascii:
        '                 ^ Normal Reaction (R = mg)\n' +
        '                 |\n' +
        '   Friction  <---[  m  ]---> Applied Pull (P)\n' +
        '   (F = μR)      |\n' +
        '                 v Weight (W = mg)',
      description: 'When moving at constant velocity, opposing pairs balance cleanly: R = W vertically and P = F horizontally; if P > F, net force (P − F) = ma accelerates the block right.',
    },
    workedExamples: [
      {
        problem: 'A 20 kg crate rests on a horizontal floor with coefficient of friction μ = 0.25. (a) Find the limiting friction force. (b) Find the acceleration if a horizontal pull of 80 N is applied. (g = 10 m/s²).',
        steps: [
          'Find normal reaction: R = W = mg = 20 × 10 = 200 N.',
          '(a) Friction: F = μR = 0.25 × 200 = 50 N.',
          '(b) Net horizontal force: F_net = P − F = 80 − 50 = 30 N.',
          'Acceleration: a = F_net ÷ m = 30 ÷ 20 = 1.5 m/s².',
        ],
        answer: '(a) F = 50 N; (b) a = 1.5 m/s².',
      },
    ],
    keyPoints: [
      'Mass (kg, scalar, constant) vs Weight (W = mg, N, vector, varies with g).',
      'F = μR; solid friction is independent of surface contact area.',
      'Oil, ball bearings, and streamlining reduce unwanted friction.',
      'Friction is essential for walking, braking, writing, and gripping.',
    ],
    topicSummary:
      'Forces act as contact pushes/pulls or non-contact fields, obeying vector balance and F_net = ma. Separating mass from weight and mastering solid friction (F = μR) lets students analyze everyday motion accurately.',
    practiceQuestions: [
      {question: 'State three differences between mass and weight.', answer: 'Mass is scalar (kg, constant, beam balance); weight is vector (N, varies with g, spring balance).'},
      {question: 'A stone has mass 6 kg. Find its weight on (a) Earth (g = 10 m/s²) and (b) Moon (g = 1.6 m/s²).', answer: '(a) 6 × 10 = 60 N; (b) 6 × 1.6 = 9.6 N.'},
      {question: 'Give three practical ways engineers reduce friction in car engines.', answer: 'Lubrication (motor oil), ball/roller bearings, and smooth polished alloy surfaces.'},
      {question: 'A horizontal force of 45 N pulls a 15 kg box at constant speed. Find μ (g = 10 m/s²).', answer: 'Constant speed → F = 45 N; R = 150 N → μ = 45/150 = 0.30.'},
      {question: 'Why does a car skid faster on wet oiled asphalt than on dry concrete?', answer: 'Water/oil separates tire treads from road roughness, drastically reducing μ and limiting friction.'},
      {question: 'State two contact forces and two non-contact field forces.', answer: 'Contact: friction, tension (or upthrust). Non-contact: gravitational, magnetic (or electrostatic).'},
    ],
  },
  {
    id: 'ss1-physics-t1-s1',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'physics',
    order: 4,
    title: 'Units, Dimensions & Measurements',
    summary:
      'Precision lab instruments: metre rule, vernier caliper (0.01 cm), micrometer screw gauge (0.01 mm), zero error correction, stopwatches, and beam vs spring balances.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Measure a hair’s thickness with a plastic classroom ruler and you fail instantly! Physicists pick the right measuring tool—from metre rules and vernier calipers to micrometer screw gauges—and correct hidden zero errors so laboratory data stays rock-solid.',
    definitions: [
      {term: 'Vernier Caliper', meaning: 'Precision sliding jaw instrument measuring lengths, internal/external diameters, and depths to 0.01 cm (0.1 mm).'},
      {term: 'Micrometer Screw Gauge', meaning: 'Ultra-fine ratchet instrument measuring wire diameters and sheet thicknesses to 0.01 mm (0.001 cm).'},
      {term: 'Least Count (Reading Accuracy)', meaning: 'Smallest subdivision a measuring instrument can read reliably (metre rule = 0.1 cm; vernier = 0.01 cm; micrometer = 0.01 mm).'},
      {term: 'Zero Error', meaning: 'False reading displayed when jaws/anvil close completely on nothing; must be subtracted (with sign!) from every observed reading.'},
      {term: 'Parallax Error', meaning: 'Reading inaccuracy caused by viewing a scale pointer from an angle instead of straight on at eye level.'},
      {term: 'Accuracy vs Precision', meaning: 'Accuracy measures closeness to the true value; precision measures consistency/repeatability among repeated measurements.'},
    ],
    formulas: [
      {label: 'Vernier Caliper Reading', expression: 'Reading = Main Scale (cm) + (Vernier div × 0.01 cm)', notes: 'Apply zero-error correction.'},
      {label: 'Micrometer Reading', expression: 'Reading = Sleeve Scale (mm) + (Thimble div × 0.01 mm)', notes: '1 full thimble turn = 0.5 mm.'},
      {label: 'Zero Error Correction', expression: 'True Reading = Observed Reading − (Zero Error)', notes: 'Subtract positive zero error; add negative!'},
    ],
    sections: [
      {
        heading: 'How to Read Both Instruments Without Mistakes',
        paragraphs: ['Always check zero error FIRST with empty closed jaws:'],
        bullets: [
          'Vernier Caliper: read the main-scale mark just left of the vernier ZERO mark; then find which vernier mark aligns EXACTLY straight with a main-scale line and multiply by 0.01 cm.',
          'Micrometer Screw Gauge: twist using the RATCHET knob (stops over-tightening!); read last visible mm / 0.5 mm mark on the sleeve; add the thimble mark aligned with the horizontal datum line (× 0.01 mm).',
        ],
      },
      {
        heading: 'Significant Figures & Measuring Irregular Volumes',
        paragraphs: [
          'Find the volume of an irregular stone by water displacement inside a measuring cylinder (V = V₂ − V₁), reading the bottom of the water meniscus horizontally to prevent parallax error. Record results matching your instrument’s precision (e.g., 2.40 cm, not 2.4 cm, on a vernier caliper!).',
        ],
      },
    ],
    typesList: [
      {name: 'Metre Rule', description: 'Classroom straight lengths (100 cm).', example: 'Accuracy: ±0.1 cm (1 mm).'},
      {name: 'Vernier Caliper', description: 'Cylinders, test-tube bores, marbles.', example: 'Accuracy: ±0.01 cm (0.1 mm).'},
      {name: 'Micrometer Screw Gauge', description: 'Thin wires, razor blades, paper sheets.', example: 'Accuracy: ±0.01 mm (0.001 cm).'},
    ],
    characteristics: [
      'A micrometer’s ratchet slips with a click once contact is snug—preventing squashing soft copper wire.',
      'Systematic errors (like zero error) bias every reading identically; random errors scatter readings around the mean (reduced by averaging!).',
    ],
    advantages: [
      'Vernier and micrometer tools measure sub-millimetre engineering tolerances reliably without digital batteries.',
    ],
    disadvantages: [
      'Forgetting zero-error sign correction shifts every diameter reading across an entire practical table.',
    ],
    table: {
      title: 'Comparison of Common Physics Length-Measuring Instruments',
      headers: ['Instrument', 'Least Count (Accuracy)', 'Typical Range', 'Best Use'],
      rows: [
        ['Metre Rule', '0.1 cm (1 mm)', '0 – 100 cm', 'Table length, pendulum string'],
        ['Vernier Caliper', '0.01 cm (0.1 mm)', '0 – 15 cm', 'Coin/tube inner & outer diameter'],
        ['Micrometer Screw Gauge', '0.01 mm (0.001 cm)', '0 – 25 mm', 'Thin wire, foil/paper thickness'],
      ],
    },
    diagram: {
      title: 'Reading a Micrometer Screw Gauge Example (5.78 mm)',
      ascii:
        '    Sleeve (mm)        Thimble (×0.01 mm)\n' +
        '   | 0 1 2 3 4 5 |---  30\n' +
        '   |   | | | | | |===  28  <-- datum line aligns at 28\n' +
        '   |           0.5     25\n' +
        '   Reading = 5.5 mm + (28 × 0.01 mm) = 5.78 mm!',
      description: 'Read the last visible whole or half millimetre mark on the sleeve (5.5 mm), then add the coinciding thimble division (0.28 mm) to get 5.78 mm.',
    },
    workedExamples: [
      {
        problem: 'A micrometer screw gauge has a positive zero error of +0.03 mm. When measuring a copper wire, the sleeve shows 2.5 mm and the thimble reads 34. Calculate the true diameter of the wire.',
        steps: [
          'Observed reading = 2.50 mm + (34 × 0.01 mm) = 2.84 mm.',
          'Since zero error is POSITIVE (+0.03 mm), subtract it: True = 2.84 − 0.03 = 2.81 mm.',
        ],
        answer: 'True diameter = 2.81 mm (0.281 cm).',
      },
      {
        problem: 'A vernier caliper reads 3.2 cm on the main scale and the 7th vernier mark aligns. If the caliper has a negative zero error of −0.02 cm, find the corrected reading.',
        steps: [
          'Observed = 3.20 cm + (7 × 0.01 cm) = 3.27 cm.',
          'True = 3.27 − (−0.02) = 3.29 cm.',
        ],
        answer: 'Corrected reading = 3.29 cm.',
      },
    ],
    keyPoints: [
      'Least counts: metre rule 0.1 cm; vernier 0.01 cm; micrometer 0.01 mm.',
      'True reading = Observed − Zero Error (always include sign!).',
      'Read liquid meniscus horizontally at eye level to eliminate parallax error.',
      'Averaging repeated readings reduces random error, NOT systematic zero error.',
    ],
    topicSummary:
      'Selecting the proper instrument (rule, vernier caliper, or micrometer), reading scales without parallax, and applying exact zero-error correction guarantee accurate, repeatable experimental measurements.',
    practiceQuestions: [
      {question: 'State the reading accuracy (least count) of a metre rule, a vernier caliper, and a micrometer screw gauge.', answer: 'Metre rule: 0.1 cm (1 mm); vernier caliper: 0.01 cm (0.1 mm); micrometer: 0.01 mm (0.001 cm).'},
      {question: 'Why is a micrometer screw gauge fitted with a ratchet knob?', answer: 'To ensure uniform, gentle pressure on the object and prevent over-tightening or deforming thin wires.'},
      {question: 'A micrometer reads 4.0 mm on the sleeve and 18 on the thimble, with zero error −0.04 mm. Find the true thickness.', answer: '4.18 − (−0.04) = 4.22 mm.'},
      {question: 'Which single instrument measures the internal diameter of a narrow glass tube accurately?', answer: 'Vernier caliper (using its upper internal jaws).'},
      {question: 'Distinguish between systematic error and random error.', answer: 'Systematic error biases all readings in the same direction (e.g., zero error); random error fluctuates unpredictably and is reduced by averaging.'},
      {question: 'How do you eliminate parallax error when reading a measuring cylinder?', answer: 'Position your eyes straight horizontally at level with the bottom of the liquid meniscus.'},
    ],
  },
];
