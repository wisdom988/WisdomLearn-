import type {LessonTopic} from '../../types';

export const PHY_SS1_T1B_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-physics-t1-s2',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'physics',
    order: 5,
    title: 'Scalars, Vectors & Resolution',
    summary:
      'Vector representation, parallelogram & triangle laws of vector addition, perpendicular resultant (Pythagoras + tan θ), and resolving any inclined vector into horizontal (F cos θ) and vertical (F sin θ) components.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Two tugboats pulling a massive cargo ship at an angle do NOT simply add 50 kN + 50 kN = 100 kN! Their diagonal pulls partially cancel sideways and combine forward. Mastering vector addition and resolution lets you split ANY slanted force or velocity into two effortless perpendicular pieces!',
    definitions: [
      {term: 'Scalar Quantity', meaning: 'Physical quantity completely described by magnitude (size + unit) alone (e.g., mass, time, temperature, speed, work, energy).'},
      {term: 'Vector Quantity', meaning: 'Physical quantity having BOTH magnitude AND specified direction (e.g., force, velocity, displacement, acceleration, momentum, weight).'},
      {term: 'Resultant Vector (R)', meaning: 'Single equivalent vector producing the exact same physical effect as two or more vectors acting together.'},
      {term: 'Equilibrant Vector', meaning: 'A vector equal in magnitude but strictly opposite in direction to the resultant—restoring static equilibrium.'},
      {term: 'Parallelogram Law of Vectors', meaning: 'If two vectors starting at a point form adjacent sides of a parallelogram, the diagonal from that point represents their resultant in magnitude and direction.'},
      {term: 'Resolution of a Vector', meaning: 'Splitting a single inclined vector into two mutually perpendicular components (Fx = F cos θ, Fy = F sin θ) without changing its effect.'},
    ],
    formulas: [
      {label: 'Perpendicular Resultant', expression: 'R = √(Fx² + Fy²),   tan θ = Fy / Fx', notes: 'θ measured from Fx axis.'},
      {label: 'Cosine Rule Resultant (angle θ)', expression: 'R² = A² + B² + 2AB cos θ', notes: 'Use +2AB cos θ for tail-to-tail angle θ!'},
      {label: 'Vector Components', expression: 'Fx = F cos θ,   Fy = F sin θ', notes: 'θ measured from the horizontal axis.'},
    ],
    sections: [
      {
        heading: 'Adding Two Vectors: Special Cases to Know Instantly',
        paragraphs: ['Save massive exam time by recognizing these four instant cases:'],
        bullets: [
          'Same direction (θ = 0°): R = A + B (maximum possible resultant!).',
          'Opposite direction (θ = 180°): R = |A − B| (minimum possible resultant!).',
          'Right angle (θ = 90°): R = √(A² + B²), direction tan θ = B/A.',
          'Any angle θ (tail-to-tail): R = √(A² + B² + 2AB cos θ).',
        ],
      },
      {
        heading: 'Adding Three or More Vectors (Resolution Method)',
        paragraphs: ['When 3 or more forces pull on a ring, follow three crisp steps:'],
        bullets: [
          '1. Resolve every slanted vector into x (horizontal) and y (vertical) parts (use +/− signs for right/left and up/down!).',
          '2. Sum all x parts → ΣFx; sum all y parts → ΣFy.',
          '3. Recombine: R = √[(ΣFx)² + (ΣFy)²] and θ = tan⁻¹(|ΣFy| / |ΣFx|).',
        ],
      },
    ],
    typesList: [
      {name: 'Collinear Vectors', description: 'Act along the same straight line (0° or 180°).', example: 'Tug-of-war ropes.'},
      {name: 'Concurrent Vectors', description: 'Pass through one common point.', example: 'Hanging traffic lamp supported by 2 cables.'},
      {name: 'Perpendicular Components', description: 'Horizontal & vertical projections.', example: 'Lawnmower push F cos θ (moves forward), F sin θ (presses ground).'},
    ],
    characteristics: [
      'A lawnmower is harder to push than pull because the downward vertical push component (F sin θ) increases normal reaction R and friction, whereas pulling UP lifts R and cuts friction!',
      'Angle θ ALWAYS belongs to the component ADJACENT to θ (cos θ); the component OPPOSITE θ gets sin θ.',
    ],
    advantages: [
      'Vector resolution replaces messy ruler-and-protractor scale drawings with exact trigonometric precision.',
    ],
    disadvantages: [
      'Swapping sin θ and cos θ or dropping a minus sign on a leftward/downward component corrupts the entire resultant.',
    ],
    table: {
      title: 'Quick Classification: Common Scalars vs Vectors',
      headers: ['Scalars (Size Only)', 'Vectors (Size + Direction)'],
      rows: [
        ['Distance (m)', 'Displacement (m)'],
        ['Speed (m/s)', 'Velocity (m/s)'],
        ['Mass (kg)', 'Weight (N) / Force (N)'],
        ['Work / Energy / Power (J, W)', 'Momentum / Impulse (N·s)'],
        ['Temperature / Time (K, s)', 'Acceleration / Field Strength (m/s², N/kg)'],
      ],
    },
    diagram: {
      title: 'Resolving an Inclined Force F Into Rectangular Components',
      ascii:
        '         ^ y\n' +
        '         |         /  Force F\n' +
        '   Fy =  |       /|\n' +
        '  F sinθ |     /  |\n' +
        '         |   /    |\n' +
        '         +-(θ)----+---> x\n' +
        '          Fx = F cosθ',
      description: 'An inclined force F splits cleanly into an adjacent horizontal pull (F cos θ) and an opposite vertical lift (F sin θ).',
    },
    workedExamples: [
      {
        problem: 'A boy pulls a wooden sled along flat ground with a rope force of 100 N inclined at 37° above the horizontal. Calculate: (a) horizontal pulling force, (b) upward lifting force. (cos 37° = 0.8, sin 37° = 0.6).',
        steps: [
          '(a) Horizontal component: Fx = F cos 37° = 100 × 0.8 = 80 N.',
          '(b) Vertical component: Fy = F sin 37° = 100 × 0.6 = 60 N.',
          'Check: √(80² + 60²) = √(6,400 + 3,600) = √10,000 = 100 N (exact!).',
        ],
        answer: '(a) Fx = 80 N; (b) Fy = 60 N upward.',
      },
      {
        problem: 'Two forces of 6 N and 8 N act at a point with angle 60° between them. Calculate the magnitude of their resultant (cos 60° = 0.5).',
        steps: [
          'Use R² = A² + B² + 2AB cos θ.',
          'R² = 6² + 8² + 2(6)(8)(0.5) = 36 + 64 + 48 = 148.',
          'R = √148 ≈ 12.17 N.',
        ],
        answer: 'R ≈ 12.2 N.',
      },
    ],
    keyPoints: [
      'Max resultant = A + B (0°); Min resultant = |A − B| (180°).',
      'Perpendicular: R = √(A² + B²), tan θ = B/A.',
      'Adjacent side gets cos θ; opposite side gets sin θ.',
      'Equilibrant = same magnitude as resultant, strictly opposite direction.',
    ],
    topicSummary:
      'Vector addition (parallelogram, Pythagoras, cosine law) and perpendicular resolution (F cos θ, F sin θ) let physicists combine and analyze any number of inclined forces, velocities, or displacements accurately.',
    practiceQuestions: [
      {question: 'Two forces of 12 N and 5 N act at a point. State their (a) maximum, (b) minimum, and (c) right-angle resultant.', answer: '(a) 17 N; (b) 7 N; (c) √(12²+5²) = 13 N.'},
      {question: 'Why is it easier to PULL a heavy garden roller across grass than to PUSH it along the same slanted handle?', answer: 'Pulling adds an upward vertical component reducing normal reaction R and friction; pushing adds a downward component increasing R and friction.'},
      {question: 'Resolve a 50 N force acting at 60° to the horizontal into horizontal and vertical components. (cos 60°=0.5, sin 60°=0.866).', answer: 'Fx = 25 N; Fy = 43.3 N.'},
      {question: 'Can three forces of 3 N, 4 N, and 10 N keep a body in equilibrium? Explain.', answer: 'No. The maximum sum of 3 N + 4 N = 7 N is smaller than 10 N, so they cannot cancel out.'},
      {question: 'Define the equilibrant of a system of forces.', answer: 'The single force equal in magnitude and strictly opposite in direction to the resultant force, keeping the object in equilibrium.'},
      {question: 'Sort these into scalars and vectors: energy, impulse, momentum, power, displacement.', answer: 'Scalars: energy, power. Vectors: impulse, momentum, displacement.'},
    ],
  },
  {
    id: 'ss1-physics-t1-s3',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'physics',
    order: 6,
    title: 'Distance-Time & Velocity-Time Graphs',
    summary:
      'Interpreting slope (gradient) and area under motion graphs: uniform velocity, acceleration, deceleration, rest, and total distance covered from multi-stage v–t trapeziums.',
    readMinutes: 17,
    notes: [],
    introduction:
      'A single velocity–time graph tells the ENTIRE story of a car journey in one glance—where it roared off from traffic lights, cruised steadily on the highway, slammed the brakes, and even how many exact metres it travelled (just find the area under the line!).',
    definitions: [
      {term: 'Gradient (Slope) of s–t Graph', meaning: 'Rise ÷ run (Δs/Δt) on a distance/displacement–time graph equals the object’s VELOCITY.'},
      {term: 'Gradient (Slope) of v–t Graph', meaning: 'Rise ÷ run (Δv/Δt) on a velocity–time graph equals the object’s ACCELERATION (negative slope = deceleration!).'},
      {term: 'Area Under v–t Graph', meaning: 'Total geometric area bounded between the velocity–time curve and the time axis equals total DISTANCE (or displacement) travelled.'},
      {term: 'Horizontal Line on v–t Graph', meaning: 'Represents constant (uniform) velocity with ZERO acceleration—NOT rest (unless v = 0 on the x-axis!).'},
      {term: 'Horizontal Line on s–t Graph', meaning: 'Represents a stationary object AT REST (zero slope → zero velocity).'},
    ],
    formulas: [
      {label: 'Slope of v–t Graph (Accel)', expression: 'a = (v₂ − v₁) / (t₂ − t₁)', notes: 'Unit: m/s².'},
      {label: 'Area of Trapezium (Distance)', expression: 's = ½(a + b) × h', notes: 'a, b = parallel times; h = max velocity.'},
      {label: 'Area of Triangle', expression: 's = ½ × base × height', notes: 'Accelerating or braking stage.'},
    ],
    sections: [
      {
        heading: 'Two Golden Rules That Decode Every Motion Graph',
        paragraphs: ['Never confuse a horizontal line on an s–t graph with a horizontal line on a v–t graph!'],
        bullets: [
          'On an s–t (distance–time) graph: flat = REST (v = 0); straight slanted = steady speed; curving upward = accelerating.',
          'On a v–t (velocity–time) graph: flat above zero = steady speed (a = 0); slanted upward = uniform acceleration; slanted downward = uniform deceleration; touching x-axis = stopped!',
        ],
      },
      {
        heading: 'Step-by-Step Trapezium Shortcut for 3-Stage Journeys',
        paragraphs: ['Most WAEC motion graphs accelerate from 0 → cruise flat → brake back to 0, forming one neat trapezium! Calculate total distance using s = ½(bottom total time + top cruise time) × peak velocity — or sum Rectangle + 2 Triangles!'],
      },
    ],
    typesList: [
      {name: 'Triangle v–t Stage', description: 'Starts from rest & accelerates, or brakes to zero.', example: 'Area = ½ × b × h.'},
      {name: 'Rectangle v–t Stage', description: 'Constant cruise velocity.', example: 'Area = v × Δt.'},
      {name: 'Trapezium v–t Profile', description: 'Accel + Cruise + Decel combined.', example: 'Area = ½(sum of parallel bases) × v_max.'},
    ],
    characteristics: [
      'A steeper upward slope means higher speed (on s–t) or greater acceleration (on v–t).',
      'Negative velocity below the time axis on a v–t graph means the object reversed direction.',
    ],
    advantages: [
      'Visual graphs turn complex multi-stage journeys into effortless triangle/rectangle geometry.',
    ],
    disadvantages: [
      'Reading "slope" when asked for "area" (or mixing up s–t and v–t axes!) is the #1 graph-exam blunder.',
    ],
    table: {
      title: 'Instant Comparison: s–t Graph vs v–t Graph',
      headers: ['Graph Feature', 'Displacement–Time (s–t)', 'Velocity–Time (v–t)'],
      rows: [
        ['Horizontal Line (y > 0)', 'Stationary / At rest (v = 0)', 'Constant velocity (a = 0)'],
        ['Straight Upward Slant', 'Uniform velocity', 'Uniform acceleration'],
        ['Straight Downward Slant', 'Returning backward (constant v)', 'Uniform deceleration (retardation)'],
        ['Gradient (Slope)', 'Velocity (m/s)', 'Acceleration (m/s²)'],
        ['Area Under Graph', '(No simple physical meaning)', 'Total distance / displacement (m)'],
      ],
    },
    diagram: {
      title: 'Classic 3-Stage Velocity–Time Graph (Trapezium)',
      ascii:
        '   v (m/s)\n' +
        '    20 |        /-----------\\\n' +
        '       |       /  (cruise)   \\\n' +
        '       |  acc /      B        \\ dec\n' +
        '     0 +-----/-------+---------+------> t (s)\n' +
        '       0     5      15        25',
      description: 'Accelerates 0→20 m/s in 5 s (a = 4 m/s²), cruises 10 s at 20 m/s, then brakes to rest in 10 s (a = −2 m/s²); total distance = ½(25 + 10) × 20 = 350 m.',
    },
    workedExamples: [
      {
        problem: 'Using the graph above (0→20 m/s in 5 s, constant 20 m/s from 5 s to 15 s, stops at 25 s), compute: (a) acceleration in first 5 s, (b) retardation in last 10 s, and (c) total distance.',
        steps: [
          '(a) Acceleration = slope = (20 − 0) ÷ (5 − 0) = 4.0 m/s².',
          '(b) Last stage slope = (0 − 20) ÷ (25 − 15) = −2.0 m/s² → retardation = 2.0 m/s².',
          '(c) Total distance = trapezium area = ½(25 + 10) × 20 = ½(35) × 20 = 350 m.',
          'Cross-check by pieces: (½×5×20) + (10×20) + (½×10×20) = 50 + 200 + 100 = 350 m!',
        ],
        answer: '(a) 4.0 m/s²; (b) 2.0 m/s² retardation; (c) 350 m.',
      },
    ],
    keyPoints: [
      'Always read the vertical axis label FIRST (s vs v)!',
      'Slope of s–t = velocity; Slope of v–t = acceleration.',
      'Area under v–t = total distance/displacement (in metres!).',
      'Trapezium area = ½(total time + cruise time) × maximum velocity.',
    ],
    topicSummary:
      'Motion graphs turn journeys into crisp visual geometry: slopes expose rates of change (velocity on s–t, acceleration on v–t), while areas beneath v–t graphs directly deliver total distance travelled.',
    practiceQuestions: [
      {question: 'What physical quantity does (a) the gradient of a v–t graph and (b) the area under a v–t graph represent?', answer: '(a) Acceleration (m/s²); (b) Distance/displacement (m).'},
      {question: 'A horizontal straight line sits at v = 12 m/s on a v–t graph for 8 s. Find its acceleration and distance covered.', answer: 'Acceleration = 0 m/s²; Distance = 12 × 8 = 96 m.'},
      {question: 'What does a flat horizontal line mean on a displacement–time graph?', answer: 'The object is stationary (at rest; velocity = 0).'},
      {question: 'A train starts from rest, accelerates uniformly to 30 m/s in 10 s, then brakes uniformly to rest in 20 s. Find total distance.', answer: 'Triangle area = ½ × (10 + 20) × 30 = 450 m.'},
      {question: 'How do you recognize deceleration (retardation) on a v–t graph?', answer: 'A downward-sloping line (negative gradient) approaching the time axis.'},
      {question: 'Find the average speed for the train in Q4 above.', answer: 'Total distance ÷ total time = 450 ÷ 30 = 15 m/s.'},
    ],
  },
  {
    id: 'ss1-physics-t1-s4',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'physics',
    order: 7,
    title: 'Rectilinear Motion Equations',
    summary:
      'The four SUVAT equations for uniformly accelerated straight-line motion, vertical motion under gravity (g ≈ 10 m/s²), free fall, and maximum height/flight time.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Drop a coin from a tall balcony or fire a tennis ball straight up—how high will it soar and how fast will it strike the ground? Four compact equations called SUVAT solve EVERY constant-acceleration motion question in physics—including gravity free-fall!',
    definitions: [
      {term: 'Rectilinear Motion', meaning: 'Motion strictly along a straight line.'},
      {term: 'SUVAT Symbols', meaning: 's = displacement (m), u = initial velocity (m/s), v = final velocity (m/s), a = constant acceleration (m/s²), t = time (s).'},
      {term: 'Free Fall', meaning: 'Motion solely under Earth’s gravitational pull with negligible air resistance (constant a = g ≈ 9.8 or 10 m/s² downward).'},
      {term: 'Maximum Height (H)', meaning: 'Peak vertical point reached by an upward-thrown body where instantaneous velocity momentarily drops to v = 0 m/s!'},
      {term: 'Stopping Distance', meaning: 'Total distance covered while braking smoothly down to v = 0 m/s under uniform retardation.'},
    ],
    formulas: [
      {label: '1st Equation (no s)', expression: 'v = u + at', notes: 'Links v, u, a, t.'},
      {label: '2nd Equation (no v)', expression: 's = ut + ½at²', notes: 'Key for free fall (u = 0 → s = ½gt²)!'},
      {label: '3rd Equation (no t)', expression: 'v² = u² + 2as', notes: 'Key for braking & max height (H = u²/2g)!'},
      {label: 'Average Velocity Formula (no a)', expression: 's = ½(u + v)t', notes: 'Only valid for constant acceleration!'},
    ],
    sections: [
      {
        heading: 'How to Pick the Exact Right SUVAT Equation in 3 Seconds',
        paragraphs: ['List your 3 KNOWN letters and 1 WANTED letter—whichever letter is COMPLETELY MISSING picks your formula instantly!'],
        bullets: [
          'Missing s → use v = u + at.',
          'Missing v → use s = ut + ½at².',
          'Missing t → use v² = u² + 2as.',
          'Missing a → use s = ½(u + v)t.',
          'Hidden clues in word problems: "starts from rest" → u = 0; "comes to rest" or "at maximum height" → v = 0; "dropped" → u = 0, a = +g!',
        ],
      },
      {
        heading: 'Sign Convention for Vertical Gravity Problems',
        paragraphs: ['Pick UP as positive (+) when throwing upward: then g = −10 m/s² (pulls downward!). When simply DROPPING downward, pick DOWN as positive: u = 0, g = +10 m/s²! Consistency prevents EVERY sign error.'],
      },
    ],
    typesList: [
      {name: 'Horizontal Uniform Acceleration', description: 'Cars, sprinters, planes taking off.', example: 'a = +value (speeding up), −value (braking).'},
      {name: 'Downward Free Fall', description: 'Object dropped from rest.', example: 'u = 0, a = +g, s = ½gt².'},
      {name: 'Upward Throw', description: 'Ball thrown vertically up.', example: 'At top v = 0, a = −g, t_up = u/g, T_total = 2u/g.'},
    ],
    characteristics: [
      'SUVAT equations hold STRICTLY when acceleration (a) is CONSTANT; never use them if acceleration varies!',
      'Time up equals time down for symmetric vertical throws ignoring air drag.',
      'Doubling initial speed (u) multiplies braking distance AND maximum height by 4 (s ∝ u²)!',
    ],
    advantages: [
      'Solves launch speed, cliff height, braking distance, and impact speed cleanly without drawing graphs.',
    ],
    disadvantages: [
      'Ignoring air resistance overestimates true height and impact speed for light feathers or parachutes.',
    ],
    table: {
      title: 'SUVAT Equation Selection Matrix',
      headers: ['Equation', 'Missing Variable', 'Classic Exam Trigger'],
      rows: [
        ['v = u + at', 's', 'Find speed after time t or time to stop'],
        ['s = ut + ½at²', 'v', 'Height dropped in time t (s = ½gt²)'],
        ['v² = u² + 2as', 't', 'No time given! Braking distance or max height'],
        ['s = ½(u + v)t', 'a', 'Find distance knowing u, v, and t only'],
      ],
    },
    diagram: {
      title: 'Vertical Upward Throw Symmetry (g = 10 m/s²)',
      ascii:
        '            o  <-- Peak H = u²/(2g): v = 0 m/s, a = -10 m/s²!\n' +
        '           ^ \\\n' +
        '    t_up  /   \\  t_down (= t_up)\n' +
        '         /     \\\n' +
        '        o       v  <-- Returns at same speed (-u)!',
      description: 'At peak height velocity hits zero momentarily, while gravity STILL acts downward at 10 m/s² throughout the entire flight.',
    },
    workedExamples: [
      {
        problem: 'A stone is thrown vertically upward with initial velocity 25 m/s. Find: (a) maximum height reached, (b) time to reach the top, and (c) total time in the air. (g = 10 m/s²).',
        steps: [
          'Take upward as positive: u = +25 m/s, v = 0 (at top), a = −10 m/s².',
          '(a) Missing t → v² = u² + 2as → 0 = 25² + 2(−10)H → 20H = 625 → H = 31.25 m.',
          '(b) Missing s → v = u + at → 0 = 25 − 10t → t = 2.5 s.',
          '(c) Total flight time = 2 × 2.5 s = 5.0 s.',
        ],
        answer: '(a) 31.25 m; (b) 2.5 s; (c) 5.0 s.',
      },
      {
        problem: 'A car moving at 20 m/s brakes uniformly to a halt over a distance of 50 m. Find its deceleration.',
        steps: [
          'Given: u = 20 m/s, v = 0, s = 50 m. Missing t → v² = u² + 2as.',
          '0 = 400 + 2a(50) → 100a = −400 → a = −4.0 m/s².',
        ],
        answer: 'Deceleration = 4.0 m/s² (a = −4.0 m/s²).',
      },
    ],
    keyPoints: [
      'Always pick the equation missing the variable NOT mentioned in the problem.',
      '"Starts from rest" → u = 0; "stops / max height" → v = 0.',
      'Gravity STILL equals 10 m/s² downward even at peak height where v = 0!',
      'Braking distance scales as u² (twice the speed = 4× stopping distance!).',
    ],
    topicSummary:
      'The four SUVAT equations unify all constant-acceleration horizontal and vertical free-fall motion—turning distance, time, velocity, and gravity problems into fast algebraic solutions.',
    practiceQuestions: [
      {question: 'A stone falls from rest from a bridge and strikes water after 3 s. Find the bridge height and impact speed (g = 10 m/s²).', answer: 's = ½(10)(3²) = 45 m; v = 10 × 3 = 30 m/s.'},
      {question: 'What is the acceleration of a ball at the EXACT instant it pauses at maximum height?', answer: '10 m/s² downward (gravity never switches off!).'},
      {question: 'A sprinter accelerates uniformly from rest at 2 m/s² to reach 10 m/s. Find the distance covered.', answer: 'v² = u² + 2as → 100 = 0 + 4s → s = 25 m.'},
      {question: 'If a car doubles its highway speed from 15 m/s to 30 m/s, by what factor does its minimum braking distance increase?', answer: '4 times (since s = u²/2a ∝ u²).'},
      {question: 'A ball thrown straight up takes 4 s total to return to the thrower’s hand. Find its launch speed (g = 10 m/s²).', answer: 't_up = 2 s → 0 = u − 10(2) → u = 20 m/s.'},
      {question: 'When are SUVAT equations NOT valid to apply?', answer: 'Whenever acceleration is non-uniform (changing with time or speed, e.g., strong air drag).'},
    ],
  },
  {
    id: 'ss1-physics-t1-s5',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'physics',
    order: 8,
    title: 'Circular Motion Intro',
    summary:
      'Period (T), frequency (f), angular velocity (ω = 2πf), linear speed (v = ωr), centripetal acceleration (a = v²/r), centripetal force (F = mv²/r), and everyday banking/orbit examples.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Whirl a bucket of water smoothly over your head on a string—not a single drop spills! Why? Because the inward tension pulls the bucket constantly toward the centre, bending its straight-line inertia into a crisp circle!',
    definitions: [
      {term: 'Uniform Circular Motion', meaning: 'Motion along a circular path at constant linear speed while velocity direction changes continuously.'},
      {term: 'Angular Velocity (ω)', meaning: 'Rate of change of angular displacement around the centre: ω = θ/t = 2πf (SI unit: rad/s).'},
      {term: 'Period (T)', meaning: 'Time taken to complete one full circular revolution (s): T = 1/f.'},
      {term: 'Frequency (f)', meaning: 'Number of complete revolutions per second: f = 1/T (SI unit: hertz, Hz = rev/s).'},
      {term: 'Centripetal Acceleration (a_c)', meaning: 'Inward acceleration directed strictly toward the circle’s centre keeping velocity curved: a_c = v²/r = ω²r.'},
      {term: 'Centripetal Force (F_c)', meaning: 'Net inward force required to maintain circular motion: F_c = mv²/r = mω²r (NOT a new force—supplied by tension, gravity, or friction!).'},
    ],
    formulas: [
      {label: 'Linear ↔ Angular Speed', expression: 'v = ωr = 2πr / T = 2πrf', notes: 'r = radius (m); v in m/s.'},
      {label: 'Centripetal Acceleration', expression: 'a_c = v² / r = ω²r', notes: 'Always directed toward centre!'},
      {label: 'Centripetal Force', expression: 'F_c = mv² / r = mω²r', notes: 'SI unit: newton (N).'},
    ],
    sections: [
      {
        heading: 'What Actually Supplies Centripetal Force in Real Life?',
        paragraphs: ['Remember: centripetal force is a JOB, not a magic extra force! Something physical always provides it:'],
        bullets: [
          'Stone whirled on a string → string TENSION provides F_c.',
          'Car rounding a flat bend → sideways road FRICTION provides F_c (banking a road lets normal reaction help!).',
          'Moon/satellite orbiting Earth → GRAVITATIONAL pull provides F_c.',
          'Electron orbiting nucleus → ELECTROSTATIC attraction provides F_c.',
        ],
      },
      {
        heading: 'Why Does a Snapped String Fly Off Tangentially (NOT Outward)?',
        paragraphs: ['If the string breaks at any instant, Newton’s First Law takes over instantly: zero inward force remains, so the stone flies straight along the TANGENT to the circle at that exact release point!'],
      },
    ],
    typesList: [
      {name: 'Horizontal Circle', description: 'Steady radius, constant tension/speed.', example: 'Car on flat roundabout, conical pendulum.'},
      {name: 'Vertical Circle', description: 'Tension peaks at bottom, drops at top.', example: 'Loop-the-loop roller coaster, water bucket swing.'},
      {name: 'Orbital Motion', description: 'Gravity provides centripetal pull.', example: 'Planets around Sun, communication satellites.'},
    ],
    characteristics: [
      'Notice the work done BY centripetal force is always ZERO (force is strictly perpendicular 90° to displacement/velocity)!',
      'Doubling speed quadruples the required centripetal force (F_c ∝ v²)—why speeding around sharp highway bends causes skids!',
    ],
    advantages: [
      'Centrifuges spin rapidly to separate blood plasma from red cells; banked curves keep expressways safe at high speeds.',
    ],
    disadvantages: [
      'Excessive speed on wet unbanked curves overwhelms tire friction, causing vehicles to skid off tangentially.',
    ],
    table: {
      title: 'Linear Motion vs Angular (Circular) Quantities',
      headers: ['Linear Quantity', 'Symbol / Unit', 'Angular Equivalent', 'Link Formula'],
      rows: [
        ['Displacement', 's (m)', 'Angle θ (rad)', 's = rθ'],
        ['Velocity', 'v (m/s)', 'Angular velocity ω (rad/s)', 'v = rω'],
        ['Period / Freq', '—', 'T (s) / f (Hz)', 'ω = 2πf = 2π/T'],
        ['Force', 'F = ma (N)', 'Centripetal F_c (N)', 'F_c = mv²/r = mω²r'],
      ],
    },
    diagram: {
      title: 'Velocity (Tangential) vs Centripetal Force (Inward) Vectors',
      ascii:
        '            v (tangent) --->\n' +
        '                o\n' +
        '              / | \\\n' +
        '             |  v  |     F_c & a_c ALWAYS point\n' +
        '             |  •  |     straight to centre (90° to v!)\n' +
        '              \\   /\n' +
        '                ^',
      description: 'Velocity points straight along the tangent at every instant while centripetal acceleration and force pull strictly inward at 90°.',
    },
    workedExamples: [
      {
        problem: 'A 0.5 kg stone whirls in a horizontal circle of radius 0.8 m at a steady speed of 4 m/s. Calculate: (a) angular velocity ω, (b) centripetal acceleration, and (c) string tension.',
        steps: [
          '(a) ω = v ÷ r = 4 ÷ 0.8 = 5.0 rad/s.',
          '(b) a_c = v² ÷ r = 16 ÷ 0.8 = 20 m/s² (toward centre).',
          '(c) F_c = m a_c = 0.5 × 20 = 10 N (supplied by string tension).',
        ],
        answer: '(a) ω = 5.0 rad/s; (b) a_c = 20 m/s²; (c) Tension = 10 N.',
      },
    ],
    keyPoints: [
      'v = ωr = 2πrf; ω = 2π/T (in rad/s).',
      'Centripetal force F_c = mv²/r = mω²r points strictly INWARD toward the centre.',
      'Centripetal force does ZERO work (perpendicular to motion!).',
      'If the string snaps, the object flies along the TANGENT.',
    ],
    topicSummary:
      'Circular motion connects angular velocity (ω = 2πf) to tangential speed (v = ωr) via inward centripetal acceleration (v²/r) and force (mv²/r), supplied in nature by tension, friction, gravity, or electric fields.',
    practiceQuestions: [
      {question: 'Convert 120 revolutions per minute (rpm) to frequency (Hz) and angular velocity (rad/s). (π = 3.14).', answer: 'f = 120 ÷ 60 = 2.0 Hz; ω = 2πf = 2 × 3.14 × 2 = 12.56 rad/s.'},
      {question: 'Explain why a car rounding a flat curve at constant speed is accelerating.', answer: 'Its direction of motion changes continuously, so its velocity vector changes continuously.'},
      {question: 'Calculate the centripetal force needed to keep a 1,000 kg car on a 50 m radius curve at 10 m/s.', answer: 'F_c = (1,000 × 10²) ÷ 50 = 2,000 N.'},
      {question: 'Why does centripetal force perform zero mechanical work on a satellite?', answer: 'Because the force acts at 90° perpendicular to the satellite’s instantaneous displacement (cos 90° = 0).'},
      {question: 'If the string holding a whirling rubber bung suddenly snaps, in what path does the bung move initially?', answer: 'Straight along the tangent to the circle at the point of release.'},
      {question: 'Why are highway bends tilted (banked) inward?', answer: 'Banking tilts the normal reaction inward so a component helps road friction provide centripetal force safely at higher speeds.'},
    ],
  },
];
