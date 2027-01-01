import type {LessonTopic} from '../../types';

export const PHY_JSS3_T1_TOPICS: LessonTopic[] = [
  {
    id: 'jss3-physics-t1-s1',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'physics',
    order: 2,
    title: 'Equations of Uniform Motion',
    summary:
      'Apply the four kinematic equations to solve straight-line constant-acceleration problems, braking distances, and vertical free fall.',
    readMinutes: 11,
    notes: [
      'Uniform acceleration means velocity changes by equal amounts in equal time intervals.',
      'Use symbols u (initial velocity), v (final velocity), a (acceleration), t (time), and s (displacement).',
      'Objects starting from rest have u = 0; objects coming to a stop have v = 0.',
      'Deceleration (retardation) carries a negative sign for acceleration (a < 0).',
    ],
    introduction:
      'Whether calculating how long a danfo bus needs to brake before a zebra crossing in Lagos or predicting how fast a dropped mango hits the ground, physicists rely on the equations of uniformly accelerated motion. Once you master choosing the right equation and keeping units in m, s, m/s, and m/s², motion problems become clean and predictable.',
    definitions: [
      {term: 'Displacement (s)', meaning: 'Distance moved in a specified direction, measured in metres (m).'},
      {term: 'Uniform acceleration (a)', meaning: 'Constant rate of change of velocity per second, measured in m/s².'},
      {term: 'Retardation (deceleration)', meaning: 'Negative acceleration when an object slows down uniformly.'},
      {term: 'Free fall', meaning: 'Vertical motion under gravity alone (g ≈ 10 m/s² or 9.8 m/s²), neglecting air resistance.'},
    ],
    formulas: [
      {label: 'First equation (no s)', expression: 'v = u + at', notes: 'Links velocity, acceleration, and time.'},
      {label: 'Second equation (no v)', expression: 's = ut + ½at²', notes: 'Finds displacement from start.'},
      {label: 'Third equation (no t)', expression: 'v² = u² + 2as', notes: 'Ideal when time is not given.'},
      {label: 'Average velocity form', expression: 's = ½(u + v)t', notes: 'Useful when acceleration is unknown.'},
    ],
    sections: [
      {
        heading: 'Choosing the Right Equation Quickly',
        paragraphs: [
          'Every uniform-motion problem mentions three known quantities and asks for one unknown—leaving one of the five variables (u, v, a, t, s) completely out. Always list what you know first, convert km/h to m/s (divide by 3.6), and pick the formula that excludes the unused variable.',
        ],
        bullets: [
          'Missing s → use v = u + at.',
          'Missing v → use s = ut + ½at².',
          'Missing t → use v² = u² + 2as.',
          'Missing a → use s = ½(u + v)t.',
        ],
      },
      {
        heading: 'Vertical Motion Under Gravity',
        paragraphs: [
          'Near Earth’s surface, falling bodies accelerate downward at g ≈ 10 m/s² (for BECE calculations). Take the upward direction as positive when throwing upward (so a = −g, and at maximum height v = 0), or downward as positive when simply dropping an object (so u = 0 and a = +g).',
        ],
        bullets: [
          'At maximum height of a vertical throw, instantaneous velocity is 0 m/s, yet acceleration is still 10 m/s² downward.',
          'Time to rise equals time to fall back to the same level (ignoring air drag).',
        ],
      },
    ],
    typesList: [
      {name: 'Horizontal Uniform Acceleration', description: 'Cars, trains, and runners speeding up or braking evenly.', example: 'A car accelerates from 0 to 20 m/s in 5 s.'},
      {name: 'Deceleration to Rest', description: 'Braking motion where v = 0 and a is negative.', example: 'Brakes stop a lorry over 40 m.'},
      {name: 'Free Fall Under Gravity', description: 'Vertical drop or throw with constant acceleration g ≈ 10 m/s².', example: 'A stone dropped from a 20 m tower.'},
    ],
    characteristics: [
      'Valid ONLY when acceleration is constant throughout the motion.',
      'Velocity–time graph is a straight line whose gradient equals acceleration.',
      'Area under a velocity–time graph equals total displacement (s).',
      'SI units must match before substituting (convert km/h → m/s via ÷ 3.6).',
    ],
    advantages: [
      'Allows engineers to design safe road braking zones and airport runways.',
      'Predicts projectile heights and travel times accurately.',
      'Turns complex motion words into concise algebraic relationships.',
    ],
    disadvantages: [
      'Simple equations ignore air resistance and variable engine thrust.',
      'Sign errors (+ vs −) quickly ruin vertical throw calculations if directions are mixed.',
    ],
    table: {
      title: 'Quick Selection Guide for Equations of Motion',
      headers: ['Equation', 'Variables Used', 'Missing Variable', 'Typical Clue Words'],
      rows: [
        ['v = u + at', 'u, v, a, t', 's', '"What speed after t seconds?"'],
        ['s = ut + ½at²', 'u, a, t, s', 'v', '"How far in t seconds?"'],
        ['v² = u² + 2as', 'u, v, a, s', 't', '"Stopping distance / no time given"'],
        ['s = ½(u + v)t', 'u, v, t, s', 'a', '"Accelerates evenly from u to v in t s"'],
      ],
    },
    diagram: {
      title: 'Velocity–Time Graph for Uniform Acceleration',
      ascii:
        ' v (m/s) |\n' +
        '       v |              /|\n' +
        '         |            /  |\n' +
        '       u |----------/    |   Area = s = ut + ½at²\n' +
        '         |  rect   |     |   Gradient = (v - u) / t = a\n' +
        '         +---------------+- Time (s)\n' +
        '         0               t',
      description:
        'The slope of the straight v–t line gives constant acceleration, while the shaded trapezium area underneath equals displacement.',
    },
    workedExamples: [
      {
        problem: 'A car starts from rest and accelerates uniformly at 4 m/s² for 5 s. Find (a) its final velocity and (b) distance covered.',
        steps: [
          'List knowns: u = 0 m/s, a = 4 m/s², t = 5 s.',
          '(a) v = u + at = 0 + (4 × 5) = 20 m/s.',
          '(b) s = ut + ½at² = 0 + ½ × 4 × 5² = 2 × 25 = 50 m.',
        ],
        answer: '(a) 20 m/s; (b) 50 m.',
      },
      {
        problem: 'A bus moving at 20 m/s brakes uniformly at −4 m/s² until it stops. Find the stopping distance.',
        steps: [
          'Knowns: u = 20 m/s, v = 0 m/s, a = −4 m/s² (time missing).',
          'Use v² = u² + 2as → 0² = 20² + 2(−4)s.',
          '0 = 400 − 8s → 8s = 400 → s = 50 m.',
        ],
        answer: '50 m.',
      },
      {
        problem: 'A ball is dropped from rest off a roof 20 m high (g = 10 m/s²). How long does it take to hit the ground?',
        steps: [
          'Knowns: u = 0, a = g = 10 m/s², s = 20 m.',
          'Use s = ut + ½gt² → 20 = 0 + ½(10)t².',
          '20 = 5t² → t² = 4 → t = 2 s.',
        ],
        answer: '2 seconds.',
      },
    ],
    keyPoints: [
      'List u, v, a, t, s before selecting an equation.',
      'Convert km/h to m/s by dividing by 3.6.',
      'Braking to rest means v = 0 and a is negative.',
      'Gradient of v–t graph = acceleration; area under v–t graph = displacement.',
      'Use g = 10 m/s² for standard BECE vertical fall calculations unless told otherwise.',
    ],
    topicSummary:
      'The four equations of uniform motion link u, v, a, t, and s under constant acceleration, including braking and free fall. Listing known variables first guarantees the right formula and prevents sign or unit errors.',
    practiceQuestions: [
      {question: '1. Convert 72 km/h into m/s.', answer: '72 ÷ 3.6 = 20 m/s.'},
      {question: '2. A cyclist accelerates uniformly from 2 m/s to 10 m/s in 4 s. Find her acceleration.', answer: 'a = (v − u)/t = (10 − 2)/4 = 2 m/s².'},
      {question: '3. How far does a sprinter run starting from rest at 3 m/s² for 4 s?', answer: 's = 0 + ½(3)(4²) = 1.5 × 16 = 24 m.'},
      {question: '4. What is the velocity of a stone at the very top of its upward flight?', answer: '0 m/s (instantaneously at rest before falling back).'},
      {question: '5. A stone falls freely from rest for 3 s (g = 10 m/s²). Find its final speed.', answer: 'v = u + gt = 0 + 10 × 3 = 30 m/s.'},
      {question: '6. What does the area under a velocity–time graph represent?', answer: 'Total displacement (distance travelled in a given direction).'},
    ],
  },
  {
    id: 'jss3-physics-t1-s2',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'physics',
    order: 3,
    title: 'Force, Mass, Weight & Friction',
    summary:
      'Distinguish mass from weight, apply F = ma, and understand how friction opposes motion with both useful and wasteful effects.',
    readMinutes: 10,
    notes: [
      'Force is a push or pull measured in newtons (N) that can change speed, direction, or shape.',
      'Mass (kg) stays constant everywhere; weight (N) = mg varies with gravity.',
      'Newton’s second law connects net force, mass, and acceleration: F = ma.',
      'Friction opposes relative motion between surfaces in contact and generates heat.',
    ],
    introduction:
      'Why can you walk safely without slipping on concrete yet slide awkwardly on a wet tile floor? Why does a loaded lorry need longer distance to stop than a bicycle? Force, mass, weight, and friction govern every push, pull, brake, and footstep in everyday life.',
    definitions: [
      {term: 'Force', meaning: 'An influence (push or pull) capable of changing an object’s velocity or shape; SI unit is newton (N).'},
      {term: 'Mass (m)', meaning: 'The quantity of matter in a body; scalar measured in kilograms (kg), constant everywhere.'},
      {term: 'Weight (W)', meaning: 'The gravitational pull on a body (W = mg); vector measured in newtons (N).'},
      {term: 'Friction', meaning: 'A contact force opposing the sliding motion of one surface over another.'},
    ],
    formulas: [
      {label: 'Weight formula', expression: 'W = m × g', notes: 'On Earth g ≈ 10 N/kg (or 10 m/s²); Moon g ≈ 1.6 N/kg.'},
      {label: 'Newton’s Second Law', expression: 'F_net = m × a', notes: '1 N = 1 kg·m/s².'},
      {label: 'Coefficient of friction (intro)', expression: 'μ = F_friction / R', notes: 'R is the normal reaction force pressing surfaces together.'},
    ],
    sections: [
      {
        heading: 'Newton’s Laws & Mass vs Weight',
        paragraphs: [
          'By Newton’s first law (inertia), a body stays at rest or moves at constant velocity unless a net unbalanced force acts on it. That is why passengers jerk forward when a bus brakes suddenly—and why seatbelts save lives.',
          'Mass is measured on a beam balance (same on Earth and Moon). Weight is measured on a spring balance in newtons and changes slightly with altitude or strongly on other planets.',
        ],
        bullets: [
          'Contact forces: friction, tension, normal reaction, upthrust, air drag.',
          'Field (non-contact) forces: gravitational, electrostatic, magnetic forces.',
        ],
      },
      {
        heading: 'Reducing and Increasing Friction',
        paragraphs: [
          'Friction arises from microscopic roughness interlocking between surfaces. Engineers intentionally reduce friction inside engines while increasing it on tyres, stairs, and shoe soles.',
        ],
        bullets: [
          'To reduce friction: lubrication (oil/grease), ball bearings, rollers, smooth polishing, streamlining.',
          'To increase friction: tread patterns on car tyres, rubber shoe soles, sand on slippery tracks, brake pads.',
        ],
      },
    ],
    typesList: [
      {name: 'Static Friction', description: 'Holds an object at rest until enough push breaks it free.', example: 'A heavy desk refusing to budge initially'},
      {name: 'Dynamic (Sliding) Friction', description: 'Opposes motion while an object is already sliding.', example: 'Dragging a crate across a cement floor'},
      {name: 'Fluid Drag', description: 'Resistance experienced moving through air or water.', example: 'Air slowing down a speeding cyclist'},
    ],
    characteristics: [
      'Balanced forces (F_net = 0) produce zero acceleration (rest or constant speed).',
      'Weight always points straight downward toward Earth’s centre.',
      'Friction acts parallel to the contact surface and opposite to motion.',
      'Streamlined shapes cut air and water resistance cleanly.',
    ],
    advantages: [
      'Friction lets shoes grip the floor, tyres turn corners, and brakes stop vehicles.',
      'Enables nails to stay in wood, knots to hold, and chalk to write on boards.',
    ],
    disadvantages: [
      'Wears away tyres, engine pistons, brake pads, and shoe soles.',
      'Converts useful kinetic energy into wasted heat and noise.',
      'Lowers mechanical efficiency of machines unless lubricated.',
    ],
    table: {
      title: 'Mass vs Weight Comparison',
      headers: ['Property', 'Mass', 'Weight'],
      rows: [
        ['Meaning', 'Amount of matter in a body', 'Gravitational force pulling on a body'],
        ['SI Unit', 'Kilogram (kg)', 'Newton (N)'],
        ['Quantity type', 'Scalar (magnitude only)', 'Vector (downward direction)'],
        ['Measuring tool', 'Beam / chemical balance', 'Spring balance'],
        ['Earth vs Moon', 'Unchanged everywhere', 'About 6× smaller on the Moon'],
      ],
    },
    diagram: {
      title: 'Forces Acting on a Block Pulled Across a Floor',
      ascii:
        '                 ^ Normal Reaction (R)\n' +
        '                 |\n' +
        ' Friction (f) <--+--- [ Block (m) ] ---> Applied Push (F)\n' +
        '                 |\n' +
        '                 v Weight (W = mg)',
      description:
        'Vertically R balances W. Horizontally, net accelerating force equals F − f. When F = f, the block slides at constant velocity.',
    },
    workedExamples: [
      {
        problem: 'Find the weight of a 65 kg student on Earth (g = 10 N/kg) and on the Moon (g = 1.6 N/kg).',
        steps: [
          'Earth: W = m × g = 65 × 10 = 650 N.',
          'Moon: W = 65 × 1.6 = 104 N (mass remains 65 kg).',
        ],
        answer: '650 N on Earth; 104 N on the Moon.',
      },
      {
        problem: 'A 12 N push acts on a 3 kg box experiencing 3 N of friction. Find the box’s acceleration.',
        steps: [
          'Net force F_net = 12 N − 3 N = 9 N.',
          'Recall a = F_net ÷ m.',
          'Substitute: a = 9 ÷ 3 = 3 m/s².',
        ],
        answer: '3 m/s².',
      },
      {
        problem: 'A 1,000 kg car accelerates from rest at 2 m/s². What net forward force does the engine exert?',
        steps: [
          'Use F = m × a.',
          'Substitute: F = 1,000 × 2 = 2,000 N.',
        ],
        answer: '2,000 N.',
      },
    ],
    keyPoints: [
      'W = mg; mass stays fixed in kg while weight changes with gravity in N.',
      'Net force = ma drives acceleration; zero net force means constant velocity.',
      'Friction opposes motion, wastes energy as heat, yet makes walking and braking possible.',
      'Lubricants and ball bearings reduce unwanted machine friction.',
      'Treaded tyres and rough soles increase grip safely.',
    ],
    topicSummary:
      'Force changes motion according to F = ma. Mass measures matter in kg while weight measures gravitational pull in N. Friction is essential for gripping and braking, though engineers minimise wasteful wear using lubrication, rollers, and ball bearings.',
    practiceQuestions: [
      {question: '1. State the SI unit of force and the instrument used to measure weight.', answer: 'Newton (N); measured with a spring balance.'},
      {question: '2. What is the weight of a 15 kg sack of rice on Earth (g = 10 N/kg)?', answer: 'W = 15 × 10 = 150 N.'},
      {question: '3. Give two ways to reduce friction inside a bicycle axle.', answer: 'Apply lubricating oil/grease and fit steel ball bearings.'},
      {question: '4. Find the acceleration when a net force of 25 N pushes a 5 kg mass.', answer: 'a = F/m = 25/5 = 5 m/s².'},
      {question: '5. State two benefits of friction in everyday life.', answer: 'Walking without slipping and stopping bicycles or cars with brakes (also writing with a pen or holding objects).'},
      {question: '6. Does an astronaut’s mass change when travelling to the Moon?', answer: 'No; mass stays identical everywhere—only weight decreases because lunar gravity is weaker.'},
    ],
  },
  {
    id: 'jss3-physics-t1-s3',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'physics',
    order: 4,
    title: 'Work, Energy, Power & Efficiency',
    summary:
      'Calculate mechanical work, kinetic and potential energy, power ratings in watts, and percentage efficiency of devices.',
    readMinutes: 11,
    notes: [
      'Work done = Force × distance moved in the direction of the force (W = F × d), in joules (J).',
      'Potential energy PE = mgh; Kinetic energy KE = ½mv².',
      'Power = Work done ÷ time taken (P = W/t), measured in watts (W).',
      'Efficiency = (Useful output ÷ Total input) × 100%; always less than 100% in real machines.',
    ],
    introduction:
      'Carrying a heavy bucket upstairs, charging a phone battery, running a water pump at a borehole, or watching a waterfall spin Kainji Dam turbines—every process involves energy transfer, work done, and power. Knowing efficiency tells us how much paid energy actually does useful jobs versus leaking away as waste heat.',
    definitions: [
      {term: 'Work', meaning: 'Energy transferred when a force moves a body through a distance in the force’s direction (J).'},
      {term: 'Energy', meaning: 'The capacity to do work, measured in joules (J); conserved in all closed transfers.'},
      {term: 'Power', meaning: 'The rate at which work is done or energy is transferred (1 watt = 1 J/s).'},
      {term: 'Efficiency', meaning: 'Percentage ratio of useful energy/power output to total energy/power input.'},
    ],
    formulas: [
      {label: 'Mechanical Work', expression: 'W = F × d', notes: '1 J = 1 N·m. Zero work if object does not move.'},
      {label: 'Gravitational Potential Energy', expression: 'PE = mgh', notes: 'm in kg, g ≈ 10 m/s², h in m.'},
      {label: 'Kinetic Energy', expression: 'KE = ½mv²', notes: 'Doubling speed quadruples kinetic energy!'},
      {label: 'Power', expression: 'P = W / t  (also E / t)', notes: '1 kW = 1,000 W; 1 hp ≈ 746 W.'},
      {label: 'Efficiency (%)', expression: 'η = (Useful Output / Total Input) × 100%', notes: 'No unit (percentage).'},
    ],
    sections: [
      {
        heading: 'Conservation of Mechanical Energy',
        paragraphs: [
          'Energy can never be created or destroyed—only transformed from one form to another. When a mango hangs on a branch, it stores gravitational potential energy (PE). As it falls, PE converts smoothly into kinetic energy (KE) so that total mechanical energy (PE + KE) stays constant if air drag is ignored.',
        ],
        bullets: [
          'At Kainji Hydroelectric Dam: gravitational PE of water → KE → generator electrical energy.',
          'In a torch battery: chemical energy → electrical energy → light + heat.',
          'Pushing hard against a rigid brick wall that never moves does ZERO physics work because d = 0.',
        ],
      },
      {
        heading: 'Power and Efficiency',
        paragraphs: [
          'Two students lifting the same bag of cement to the same shelf do equal work, but the student who does it in half the time generates twice the power. Real engines and bulbs never reach 100% efficiency because friction, sound, and resistance turn part of the input into unwanted heat.',
        ],
        bullets: [
          'LED bulbs are far more efficient than old filament bulbs because less electricity becomes waste heat.',
          'Lubricating engines raises efficiency by reducing frictional heat loss.',
        ],
      },
    ],
    typesList: [
      {name: 'Kinetic Energy (KE)', description: 'Energy possessed due to motion.', example: 'Moving car, flowing river, wind'},
      {name: 'Potential Energy (PE)', description: 'Stored energy due to height or elastic stretch.', example: 'Raised tank water, wound spring'},
      {name: 'Chemical / Electrical / Thermal', description: 'Non-mechanical everyday energy stores.', example: 'Petrol, batteries, solar heat'},
    ],
    characteristics: [
      'Work, KE, and PE all share the same SI unit: joule (J).',
      'Power measures speed of energy use in watts (W = J/s).',
      'Efficiency is strictly less than 100% for real physical devices.',
      'Doubling mass doubles KE, while doubling speed multiplies KE by 4.',
    ],
    advantages: [
      'High-efficiency appliances save electricity bills and generator fuel.',
      'Energy conservation lets engineers calculate water speed at dam turbines effortlessly.',
    ],
    disadvantages: [
      'Friction and electrical resistance continuously drain useful work into waste heat.',
      'High-power equipment draws large currents and requires thick safe wiring.',
    ],
    table: {
      title: 'Summary of Work, Energy, Power & Efficiency',
      headers: ['Quantity', 'Formula', 'SI Unit', 'Key Concept'],
      rows: [
        ['Work (W)', 'F × d', 'Joule (J)', 'Force × parallel distance'],
        ['Potential Energy (PE)', 'mgh', 'Joule (J)', 'Stored height energy'],
        ['Kinetic Energy (KE)', '½mv²', 'Joule (J)', 'Motion energy (∝ v²)'],
        ['Power (P)', 'W / t', 'Watt (W)', 'Work per second'],
        ['Efficiency (η)', '(Out / In) × 100%', '%', 'Useful share of input'],
      ],
    },
    diagram: {
      title: 'Energy Transformation of a Falling Ball',
      ascii:
        '  Top (h max):    [PE = 100 J, KE = 0 J]   (Total = 100 J)\n' +
        '                          |\n' +
        '  Halfway (h/2):  [PE = 50 J,  KE = 50 J]  (Total = 100 J)\n' +
        '                          |\n' +
        '  Just hits:      [PE = 0 J,   KE = 100 J] (Total = 100 J)',
      description:
        'Ignoring air resistance, potential energy drops steadily as kinetic energy rises so their sum stays 100 J at every point.',
    },
    workedExamples: [
      {
        problem: 'A boy of mass 50 kg runs up stairs of vertical height 4 m in 8 s (g = 10 m/s²). Calculate (a) work done and (b) power developed.',
        steps: [
          'Force lifted = weight = m × g = 50 × 10 = 500 N.',
          '(a) Work done W = F × h = 500 × 4 = 2,000 J.',
          '(b) Power P = W / t = 2,000 ÷ 8 = 250 W.',
        ],
        answer: '(a) 2,000 J; (b) 250 W.',
      },
      {
        problem: 'Calculate the kinetic energy of a 4 kg object moving at 5 m/s.',
        steps: [
          'Use KE = ½mv².',
          'Substitute: KE = ½ × 4 × 5² = 2 × 25 = 50 J.',
        ],
        answer: '50 J.',
      },
      {
        problem: 'An electric motor uses 500 J of electrical energy to lift a crate with 350 J of useful work. Find its efficiency.',
        steps: [
          'Efficiency = (Useful Output ÷ Total Input) × 100%.',
          'Substitute: (350 ÷ 500) × 100% = 0.70 × 100% = 70%.',
        ],
        answer: '70%.',
      },
    ],
    keyPoints: [
      'Zero distance moved = zero mechanical work done.',
      'Doubling speed quadruples kinetic energy (v²).',
      '1 kilowatt (kW) = 1,000 watts (W).',
      'Total energy is always conserved; "lost" energy becomes heat or sound.',
      'Efficiency is always less than 100% in practical devices.',
    ],
    topicSummary:
      'Work (F×d), potential energy (mgh), and kinetic energy (½mv²) are measured in joules, power (W/t) measures rate in watts, and percentage efficiency reveals how much input energy delivers useful work rather than waste heat.',
    practiceQuestions: [
      {question: '1. Calculate the work done pushing a trolley with 40 N over 6 m.', answer: 'W = 40 × 6 = 240 J.'},
      {question: '2. Find the potential energy of a 2 kg book resting on a shelf 3 m high (g = 10 m/s²).', answer: 'PE = 2 × 10 × 3 = 60 J.'},
      {question: '3. State the law of conservation of energy.', answer: 'Energy can neither be created nor destroyed, only transformed from one form into another.'},
      {question: '4. A pump does 6,000 J of work in 20 s. What is its power?', answer: 'P = 6,000 ÷ 20 = 300 W.'},
      {question: '5. Why is a petrol engine never 100% efficient?', answer: 'Some input energy is wasted as heat (friction and exhaust) and sound instead of driving the wheels.'},
      {question: '6. A lamp takes 80 J electrical energy and outputs 20 J light. Calculate its efficiency.', answer: 'Efficiency = (20/80) × 100% = 25%.'},
    ],
  },
  {
    id: 'jss3-physics-t1-s4',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'physics',
    order: 5,
    title: 'Machines: Lever, Pulley, Screw, Wheel',
    summary:
      'Master mechanical advantage, velocity ratio, and efficiency across levers, pulley systems, inclined planes, screws, and wheel-and-axle.',
    readMinutes: 11,
    notes: [
      'A simple machine multiplies applied effort or changes its direction to make work easier.',
      'Mechanical Advantage (MA) = Load / Effort.',
      'Velocity Ratio (VR) = Effort distance / Load distance.',
      'Efficiency (η) = (MA / VR) × 100%.',
    ],
    introduction:
      'A single person cannot lift a car engine bare-handed, yet with a block-and-tackle pulley or a long crowbar lever they raise it steadily. Simple machines never reduce total work required—in fact friction adds a little—but they trade a longer easy pull for a huge lifting force.',
    definitions: [
      {term: 'Simple machine', meaning: 'A device that lets a smaller effort overcome a larger load or changes the direction of force.'},
      {term: 'Mechanical Advantage (MA)', meaning: 'Ratio of Load overcome to Effort applied (MA = L / E); has no unit.'},
      {term: 'Velocity Ratio (VR)', meaning: 'Ratio of distance moved by effort to distance moved by load (VR = d_E / d_L).'},
      {term: 'Fulcrum (pivot)', meaning: 'The fixed turning point about which a lever rotates.'},
    ],
    formulas: [
      {label: 'Mechanical Advantage', expression: 'MA = Load (L) / Effort (E)', notes: 'Dimensionless ratio.'},
      {label: 'Velocity Ratio', expression: 'VR = d_E / d_L', notes: 'For pulleys, VR = number of supporting ropes / pulleys.'},
      {label: 'Efficiency from MA & VR', expression: 'η = (MA / VR) × 100%', notes: 'Always ≤ 100%; for ideal machine MA = VR.'},
      {label: 'Wheel & Axle VR', expression: 'VR = R / r', notes: 'R = wheel radius, r = axle radius.'},
      {label: 'Inclined Plane VR', expression: 'VR = l / h = 1 / sin θ', notes: 'l = slope length, h = vertical height.'},
    ],
    sections: [
      {
        heading: 'Three Classes of Levers (PLE Memory Rule)',
        paragraphs: [
          'Remember what sits in the MIDDLE using F-L-E (First: Fulcrum, Second: Load, Third: Effort).',
        ],
        bullets: [
          '1st Class (Fulcrum middle): scissors, seesaw, crowbar, claw hammer, pliers.',
          '2nd Class (Load middle): wheelbarrow, nutcracker, bottle opener (MA > 1 always).',
          '3rd Class (Effort middle): broom, tweezers, fishing rod, human forearm (speed/range multiplier, MA < 1).',
        ],
      },
      {
        heading: 'Pulleys, Screws and Wheel-and-Axle',
        paragraphs: [
          'A single fixed pulley only reverses effort direction (VR = 1). Combining movable pulleys in a block-and-tackle multiplies force so VR equals the number of rope sections supporting the lower block.',
          'A screw acts like a spiral inclined plane wrapped around a cylinder (VR = 2πr / pitch), while a car steering wheel or well windlass works as a wheel-and-axle.',
        ],
        bullets: [
          'Oiling axles and pulleys cuts friction and pushes MA closer to VR (higher efficiency).',
          'Machines with η < 100% still save human strain because effort is much smaller than load.',
        ],
      },
    ],
    typesList: [
      {name: 'Lever', description: 'Rigid bar pivoting on a fulcrum.', example: 'Wheelbarrow, crowbar, scissors'},
      {name: 'Pulley System', description: 'Grooved wheels with rope for vertical lifting.', example: 'Crane hook, borehole hand pulley'},
      {name: 'Inclined Plane / Screw', description: 'Sloping ramp or spiral thread reducing effort.', example: 'Loading ramp, car jack screw'},
      {name: 'Wheel and Axle', description: 'Large wheel rigidly linked to small axle.', example: 'Steering wheel, screwdriver, windlass'},
    ],
    characteristics: [
      'VR depends purely on geometry/design—it does NOT change with friction.',
      'MA decreases when friction wastes effort force.',
      'No machine has efficiency above 100% because of friction and moving machine parts.',
      'A gentle ramp (long l, small h) has a large VR and needs less pushing force.',
    ],
    advantages: [
      'Enables lifting heavy loads like construction blocks and engines with modest effort.',
      'Reverses pull direction so workers can pull downward using body weight.',
    ],
    disadvantages: [
      'Requires pulling effort through a much longer distance.',
      'Friction wastes energy as heat and causes rope/gear wear.',
    ],
    table: {
      title: 'Velocity Ratio of Common Simple Machines',
      headers: ['Machine', 'VR Formula', 'Example'],
      rows: [
        ['Single fixed pulley', 'VR = 1', 'Flagpole hoist'],
        ['Block & tackle (n pulleys)', 'VR = n', '4-pulley engine hoist (VR = 4)'],
        ['Inclined plane', 'VR = l / h', '6 m ramp rising 1.5 m (VR = 4)'],
        ['Wheel & axle', 'VR = R / r', 'Well windlass (R = 20 cm, r = 5 cm → VR = 4)'],
        ['Screw jack', 'VR = 2πr / p', 'Lifting car to change flat tyre'],
      ],
    },
    diagram: {
      title: 'The Three Classes of Levers',
      ascii:
        ' 1st Class:  [L]------^------[E]   (Fulcrum in middle: crowbar)\n' +
        ' 2nd Class:  ^-------[L]-----[E]   (Load in middle: wheelbarrow)\n' +
        ' 3rd Class:  ^-------[E]-----[L]   (Effort in middle: broom)',
      description:
        'Identify any lever class immediately by spotting which component—Fulcrum (^), Load (L), or Effort (E)—lies between the other two.',
    },
    workedExamples: [
      {
        problem: 'A 4-pulley block-and-tackle raises a 600 N load using an effort of 200 N. Find MA, VR, and efficiency.',
        steps: [
          'MA = Load / Effort = 600 / 200 = 3.',
          'VR = number of pulleys = 4.',
          'Efficiency = (MA / VR) × 100% = (3 / 4) × 100% = 75%.',
        ],
        answer: 'MA = 3, VR = 4, Efficiency = 75%.',
      },
      {
        problem: 'A worker pushes a drum up a 5 m plank onto a lorry bed 1 m high. What is the VR? If efficiency is 80%, find MA.',
        steps: [
          'VR = l / h = 5 / 1 = 5.',
          'η = (MA / VR) × 100% → 80 = (MA / 5) × 100.',
          'MA = 0.80 × 5 = 4.',
        ],
        answer: 'VR = 5; MA = 4.',
      },
      {
        problem: 'A wheel-and-axle has wheel radius 30 cm and axle radius 6 cm. Find its velocity ratio.',
        steps: [
          'VR = R / r = 30 cm / 6 cm = 5.',
        ],
        answer: 'VR = 5.',
      },
    ],
    keyPoints: [
      'MA = L/E; VR = d_E/d_L; η = (MA/VR) × 100%.',
      'Use F-L-E to identify 1st, 2nd, and 3rd class levers.',
      'VR is fixed by geometry; friction lowers MA and efficiency.',
      'Lubrication and lighter moving pulley blocks boost efficiency.',
      'A machine never reduces total work required—it reduces effort force.',
    ],
    topicSummary:
      'Simple machines—levers, pulleys, inclined planes, screws, and wheel-and-axle—allow modest efforts to handle large loads. Calculating MA, VR, and efficiency reveals how geometry amplifies force and how friction trims performance.',
    practiceQuestions: [
      {question: '1. Define mechanical advantage.', answer: 'The ratio of the load lifted to the effort applied (MA = L / E).'},
      {question: '2. Classify these levers: wheelbarrow, scissors, broom.', answer: 'Wheelbarrow: 2nd class; Scissors: 1st class; Broom: 3rd class.'},
      {question: '3. Find the effort needed by a machine with MA = 4 to raise a 320 N load.', answer: 'E = L / MA = 320 / 4 = 80 N.'},
      {question: '4. What is the VR of a single movable pulley?', answer: 'VR = 2 (two rope segments support the load).'},
      {question: '5. Why is the efficiency of a real pulley always under 100%?', answer: 'Part of the effort must overcome friction in the pulley axles and lift the weight of the lower movable block.'},
      {question: '6. A ramp 8 m long lifts cargo 2 m high. Find its VR.', answer: 'VR = l / h = 8 / 2 = 4.'},
    ],
  },
  {
    id: 'jss3-physics-t1-s5',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'physics',
    order: 6,
    title: 'Elasticity & Hooke’s Law Intro',
    summary:
      'Explore stretching springs and rubber bands, Hooke’s Law (F = ke), spring constant, and the elastic limit.',
    readMinutes: 10,
    notes: [
      'Elasticity is the ability of a material to regain its original shape when the deforming force is removed.',
      'Hooke’s Law: extension (e) is directly proportional to applied force (F), provided elastic limit is not exceeded.',
      'Formula: F = k × e, where k is the spring constant (N/m).',
      'Beyond the elastic limit, a spring stays permanently stretched (plastic deformation).',
    ],
    introduction:
      'When you hang a yam on a market spring scale, step onto a bathroom scale, or bounce a motorbike over a pothole using shock absorbers, elasticity is at work. Robert Hooke discovered the simple linear law governing springs, making accurate force measurement possible.',
    definitions: [
      {term: 'Elasticity', meaning: 'Property of a solid that returns it to its original length/shape after removing the stretching force.'},
      {term: 'Extension (e)', meaning: 'Increase in length: e = new length − original unstretched length.'},
      {term: 'Spring constant (k)', meaning: 'Force needed to produce unit extension (k = F / e), measured in N/m; indicates stiffness.'},
      {term: 'Elastic limit', meaning: 'Maximum force beyond which a stretched material will not return to its original length.'},
    ],
    formulas: [
      {label: 'Hooke’s Law', expression: 'F = k × e', notes: 'F in N, k in N/m (or N/cm), e in m (or cm).'},
      {label: 'Extension calculation', expression: 'e = L − L₀', notes: 'L = stretched length, L₀ = natural original length.'},
      {label: 'Spring constant', expression: 'k = F / e', notes: 'Equals the gradient of the linear F–e graph.'},
    ],
    sections: [
      {
        heading: 'Force–Extension Graph',
        paragraphs: [
          'If you plot force F against extension e for a spiral steel spring, you get a straight line through the origin up to the limit of proportionality. The slope of that straight line equals the spring constant k—a stiffer spring has a steeper slope.',
          'Adding heavier weights beyond the elastic limit bends the graph flat, and removing the weights leaves a permanent bend (plastic deformation). Eventually the wire reaches its breaking point.',
        ],
        bullets: [
          'Always subtract original length L₀ before applying F = ke!',
          'Rubber bands stretch elastically too, though their graph is curved rather than strictly straight.',
        ],
      },
      {
        heading: 'Uses of Elasticity',
        paragraphs: [
          'Elastic materials absorb shocks, store safe mechanical energy, and measure forces reliably.',
        ],
        bullets: [
          'Spring balances (newton metres) measure weight linearly.',
          'Car and motorcycle shock-absorber springs cushion road bumps.',
          'Clockwork springs, catapults, mattresses, and bowstrings.',
        ],
      },
    ],
    typesList: [
      {name: 'Elastic Material', description: 'Regains original size when released.', example: 'Steel spring, rubber band'},
      {name: 'Plastic Material', description: 'Stays permanently deformed after pressing/stretching.', example: 'Wet clay, putty, over-stretched wire'},
      {name: 'Brittle Material', description: 'Snaps suddenly with little bending.', example: 'Glass, chalk, dry biscuit'},
    ],
    characteristics: [
      'Direct proportion: doubling force doubles extension (inside elastic limit).',
      'Stiffer springs have larger spring constants (k).',
      'Linear F–e line passes through the origin (0, 0).',
      'Work stored in a stretched spring increases sharply with extension.',
    ],
    advantages: [
      'Enables linear easy-to-read scales on spring balances.',
      'Protects vehicles and passengers via smooth suspension cushioning.',
    ],
    disadvantages: [
      'Overloading a spring scale ruins its calibration permanently.',
      'Fatigue from millions of bends can eventually snap metal springs.',
    ],
    table: {
      title: 'Elastic vs Plastic Behaviour',
      headers: ['Feature', 'Elastic Deformation', 'Plastic Deformation'],
      rows: [
        ['After removing force', 'Returns to original length', 'Remains permanently stretched'],
        ['Hooke’s Law', 'Obeyed up to proportionality limit', 'Not obeyed'],
        ['Graph shape', 'Straight line through origin', 'Curved / flattened line'],
        ['Example', 'Lightly stretched spring', 'Overloaded bent wire / clay'],
      ],
    },
    diagram: {
      title: 'Force vs Extension Graph for a Steel Spring',
      ascii:
        ' Force (N) |\n' +
        '           |              .---- breaking\n' +
        '           |           . /   (plastic region)\n' +
        '           |          * Elastic limit\n' +
        '           |        /     Slope = k = F / e\n' +
        '           |      / (linear: F ∝ e)\n' +
        '           +-------------------- Extension e (cm)',
      description:
        'The straight origin segment obeys Hooke’s Law. Beyond the elastic limit, the spring stretches permanently and can eventually snap.',
    },
    workedExamples: [
      {
        problem: 'A spring of original length 10 cm stretches to 14 cm when a 8 N weight hangs from it. Find (a) extension, (b) spring constant, and (c) new length under a 12 N weight.',
        steps: [
          '(a) e = 14 − 10 = 4 cm.',
          '(b) k = F / e = 8 / 4 = 2 N/cm (or 200 N/m).',
          '(c) For 12 N: e = F / k = 12 / 2 = 6 cm → New length = 10 + 6 = 16 cm.',
        ],
        answer: '(a) 4 cm; (b) 2 N/cm (200 N/m); (c) 16 cm.',
      },
      {
        problem: 'A spring has k = 50 N/m. What force is needed to stretch it by 0.2 m?',
        steps: [
          'Use F = k × e.',
          'F = 50 × 0.2 = 10 N.',
        ],
        answer: '10 N.',
      },
      {
        problem: 'Why should a trader NOT hang a 20 kg sack on a 10 kg spring scale?',
        steps: [
          'A 20 kg sack exerts ~200 N, far above the scale’s elastic limit.',
          'The spring becomes permanently stretched (plastic deformation).',
          'It will give wrong readings forever afterward.',
        ],
        answer: 'It exceeds the elastic limit and permanently damages the spring calibration.',
      },
    ],
    keyPoints: [
      'Extension = stretched length − original length.',
      'Hooke’s Law holds only up to the elastic limit.',
      'k = F / e measures spring stiffness in N/m.',
      'Steeper F–e line means a stiffer spring.',
      'Permanent stretching marks plastic deformation.',
    ],
    topicSummary:
      'Hooke’s Law states that within the elastic limit, extension is directly proportional to applied force (F = ke). Exceeding the elastic limit causes permanent plastic deformation and ruins spring scales.',
    practiceQuestions: [
      {question: '1. State Hooke’s Law.', answer: 'The extension of an elastic material is directly proportional to the applied force, provided the elastic limit is not exceeded.'},
      {question: '2. A 15 cm spring stretches to 18 cm under 6 N. Calculate its spring constant in N/cm.', answer: 'e = 3 cm; k = 6 / 3 = 2 N/cm.'},
      {question: '3. Convert 4 N/cm into N/m.', answer: '4 N per 0.01 m = 400 N/m.'},
      {question: '4. What is the elastic limit?', answer: 'The maximum load or force beyond which a body fails to return to its original length when unloaded.'},
      {question: '5. Give two practical uses of springs.', answer: 'Shock absorbers in cars/motorcycles and spring balances for weighing goods.'},
      {question: '6. If 5 N stretches a spring by 2 cm, what extension does 15 N cause (within elastic limit)?', answer: '3 × force gives 3 × extension = 6 cm.'},
    ],
  },
  {
    id: 'jss3-physics-t1-s6',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'physics',
    order: 7,
    title: 'Archimedes’ Principle & Floating',
    summary:
      'Understand upthrust, Archimedes’ Principle, the Law of Flotation, density comparisons, and how steel ships stay afloat.',
    readMinutes: 11,
    notes: [
      'Upthrust (buoyancy) is the upward push exerted by a fluid on an immersed object.',
      'Archimedes’ Principle: Upthrust equals the weight of fluid displaced by the body.',
      'Apparent weight = Real weight in air − Upthrust.',
      'An object floats if its average density is less than (or equal to) the fluid’s density.',
    ],
    introduction:
      'How can a tiny iron nail sink straight to the bottom of a bucket while a giant steel ship carrying thousands of tonnes floats proudly on the Lagos Lagoon? Archimedes answered that puzzle over 2,200 years ago by comparing upward buoyancy (upthrust) to displaced fluid weight.',
    definitions: [
      {term: 'Upthrust (Buoyant force)', meaning: 'The upward force exerted by a liquid or gas on any object placed inside it.'},
      {term: 'Archimedes’ Principle', meaning: 'A body wholly or partly immersed in a fluid experiences an upthrust equal to the weight of fluid it displaces.'},
      {term: 'Law of Flotation', meaning: 'A floating body displaces its own total weight of the fluid in which it floats.'},
      {term: 'Relative density', meaning: 'Ratio of a substance’s density to water’s density (no unit).'},
    ],
    formulas: [
      {label: 'Upthrust', expression: 'U = W_air − W_liquid = Weight of fluid displaced', notes: 'Measured in newtons (N).'},
      {label: 'Density', expression: 'ρ = Mass / Volume', notes: 'kg/m³ or g/cm³. Water = 1.0 g/cm³ = 1,000 kg/m³.'},
      {label: 'Relative density (by Archimedes)', expression: 'RD = W_air / (W_air − W_water)', notes: 'Quick method to find density of an irregular stone.'},
    ],
    sections: [
      {
        heading: 'Sinking vs Floating Conditions',
        paragraphs: [
          'Two vertical forces compete on any object in water: downward weight (W) and upward upthrust (U).',
        ],
        bullets: [
          'If W > U (object denser than water): object SINKS (e.g., iron nail, stone).',
          'If W = U (average density ≤ water): object FLOATS (e.g., wood, hollow steel ship).',
          'If U > W when submerged: object rises up until it floats partly above the surface (e.g., cork, balloon).',
        ],
      },
      {
        heading: 'Why Steel Ships Float & Submarines Dive',
        paragraphs: [
          'A solid steel block is nearly 8× denser than water and sinks immediately. Shipbuilders shape steel into a huge hollow hull filled with air, making the ship’s OVERALL average density much lower than seawater so it displaces a huge weight of water and floats.',
          'Submarines control their depth using ballast tanks: pumping water IN raises average density so they sink; blowing air IN pushes water out so they rise.',
        ],
        bullets: [
          'Plimsoll lines painted on ship hulls prevent dangerous overloading in fresh vs salty water.',
          'Hydrometers float higher in denser liquids (like car battery acid or palm oil brine).',
        ],
      },
    ],
    typesList: [
      {name: 'Steel Ship', description: 'Hollow air-filled hull lowers overall average density below seawater.', example: 'Cargo ships at Apapa Port'},
      {name: 'Submarine', description: 'Adjusts ballast water to sink, hover, or surface.', example: 'Naval exploration vessels'},
      {name: 'Hydrometer', description: 'Weighted floating glass tube measuring liquid density.', example: 'Testing battery acid or milk'},
    ],
    characteristics: [
      'Upthrust increases with fluid density (floating feels easier in salty seawater than fresh river water).',
      'Objects weigh less underwater only apparently—gravity has not changed.',
      'A floating object always displaces fluid equal to its entire weight.',
      'Ships ride slightly lower when sailing from salty ocean water into fresh river water.',
    ],
    advantages: [
      'Explains safe ship loading (Plimsoll line) and submarine depth control.',
      'Allows easy density measurement of irregularly shaped solids like rocks.',
    ],
    disadvantages: [
      'Overloading a canoe or ferry reduces freeboard and causes capsizing.',
      'Air balloons pop if pushed too high where external pressure drops.',
    ],
    table: {
      title: 'Weight vs Upthrust Outcomes',
      headers: ['Condition', 'Density Comparison', 'Motion'],
      rows: [
        ['W > U', 'ρ_object > ρ_fluid', 'Sinks to bottom'],
        ['W = U', 'ρ_object = ρ_fluid', 'Suspended inside fluid'],
        ['U > W (when submerged)', 'ρ_object < ρ_fluid', 'Rises and floats at surface'],
      ],
    },
    diagram: {
      title: 'Forces on a Floating Ship',
      ascii:
        '           +---------+\n' +
        '           |  SHIP   |  --> Hollow hull traps AIR\n' +
        '    ~~~~~~~|_________|~~~~~~ Water surface\n' +
        '             ^     |\n' +
        '     Upthrust|     | Weight (W = U)\n' +
        '         (U)       v',
      description:
        'A floating ship settles until the weight of displaced water equals the ship’s full weight (including cargo).',
    },
    workedExamples: [
      {
        problem: 'A stone weighs 12 N in air and 8 N when fully submerged in water. Find (a) upthrust and (b) relative density of the stone.',
        steps: [
          '(a) Upthrust U = W_air − W_water = 12 − 8 = 4 N.',
          '(b) RD = W_air / U = 12 / 4 = 3.0 (density = 3,000 kg/m³ or 3 g/cm³).',
        ],
        answer: '(a) 4 N; (b) Relative density = 3.0.',
      },
      {
        problem: 'A wooden log of weight 250 N floats steadily on a river. What weight of water does it displace?',
        steps: [
          'Apply the Law of Flotation: floating object displaces its own weight of fluid.',
        ],
        answer: '250 N of water.',
      },
      {
        problem: 'Why does a swimmer float slightly higher in the Atlantic Ocean than in a freshwater swimming pool?',
        steps: [
          'Dissolved salt increases seawater density above freshwater density.',
          'Denser water produces the same upthrust using a smaller displaced volume.',
        ],
        answer: 'Seawater is denser than freshwater, so less body volume needs to be submerged to balance weight.',
      },
    ],
    keyPoints: [
      'Upthrust = W_air − W_liquid = weight of displaced fluid.',
      'Floating body displaces its own weight of liquid.',
      'Hollow hull drops a ship’s average density below water’s density.',
      'Plimsoll line prevents ship overloading across different water densities.',
      'RD = W_air / (W_air − W_water).',
    ],
    topicSummary:
      'Archimedes’ Principle states that upthrust equals the weight of displaced fluid. Whether objects sink, hover, or float depends on average density versus fluid density—the principle behind steel ships, submarines, Plimsoll lines, and hydrometers.',
    practiceQuestions: [
      {question: '1. State Archimedes’ Principle.', answer: 'A body wholly or partly immersed in a fluid experiences an upthrust equal to the weight of fluid it displaces.'},
      {question: '2. A block weighs 30 N in air and 24 N in water. Find the upthrust.', answer: 'U = 30 − 24 = 6 N.'},
      {question: '3. Calculate the relative density of the block in Q2.', answer: 'RD = 30 / 6 = 5.0.'},
      {question: '4. Explain briefly why an iron ship floats while an iron nail sinks.', answer: 'The ship’s hollow hull encloses air, making its average density less than water; the solid nail is denser than water.'},
      {question: '5. State the Law of Flotation.', answer: 'A floating body displaces its own weight of the fluid in which it floats.'},
      {question: '6. How does a submarine submerge underwater?', answer: 'It takes seawater into its ballast tanks, increasing its total weight and average density above water.'},
    ],
  },
  {
    id: 'jss3-physics-t1-s7',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'physics',
    order: 8,
    title: 'Pressure in Fluids & Hydraulic Press',
    summary:
      'Calculate solid and liquid pressure (P = F/A and P = hρg), atmospheric pressure, and force multiplication using Pascal’s hydraulic press.',
    readMinutes: 11,
    notes: [
      'Solid pressure P = F / A, measured in pascals (Pa = N/m²).',
      'Liquid pressure P = h × ρ × g increases with depth and fluid density, independent of container shape.',
      'Pascal’s Principle: pressure applied to an enclosed liquid transmits equally in all directions.',
      'Hydraulic presses and car brakes multiply force using F₁/A₁ = F₂/A₂.',
    ],
    introduction:
      'Why does a sharp knife slice yam effortlessly while a blunt one crushes it? Why are hydroelectric dam walls thickest at the bottom? And how can a driver stop a heavy SUV with a light tap on the brake pedal? Pressure in solids and fluids explains all three.',
    definitions: [
      {term: 'Pressure (P)', meaning: 'Normal force acting per unit surface area (P = F / A), measured in Pa (N/m²).'},
      {term: 'Fluid pressure', meaning: 'Pressure exerted by a liquid or gas due to the weight of fluid above (P = hρg).'},
      {term: 'Pascal’s Principle', meaning: 'Pressure exerted on a confined incompressible liquid is transmitted undiminished in every direction.'},
      {term: 'Atmospheric pressure', meaning: 'Pressure exerted by Earth’s blanket of air (~101,325 Pa or 760 mmHg at sea level).'},
    ],
    formulas: [
      {label: 'Pressure in solids', expression: 'P = F / A', notes: 'Smaller area → greater pressure.'},
      {label: 'Liquid pressure', expression: 'P = h × ρ × g', notes: 'h = depth (m), ρ = density (kg/m³), g = 10 m/s².'},
      {label: 'Hydraulic Press (Pascal)', expression: 'F₁ / A₁ = F₂ / A₂', notes: 'Small input force over small area lifts huge load over large area.'},
    ],
    sections: [
      {
        heading: 'Depth and Dam Design',
        paragraphs: [
          'In a liquid, pressure acts equally in all directions at the same depth and depends ONLY on depth (h), density (ρ), and gravity (g)—never on the width or shape of the tank.',
          'Because water pressure grows rapidly with depth, concrete dams like Kainji are engineered with very thick wide bases to withstand massive horizontal water force near the riverbed.',
        ],
        bullets: [
          'High pressure applications (small area): sharp knives, drawing pins, sewing needles, stiletto heels.',
          'Low pressure applications (large area): wide tractor tyres, foundation footings, camel feet, broad backpack straps.',
        ],
      },
      {
        heading: 'How a Hydraulic Car Lift & Brake Work',
        paragraphs: [
          'Liquids are virtually incompressible. Pushing a small force F₁ onto a narrow piston of area A₁ creates pressure P = F₁/A₁. That exact same pressure pushes up on a wide piston of area A₂, generating a magnified lifting force F₂ = P × A₂.',
        ],
        bullets: [
          'Used in car braking systems, garage hydraulic lifts, barber chairs, and excavator arms.',
          'Air bubbles trapped in brake fluid ruin braking because air compresses easily instead of transmitting pressure.',
        ],
      },
    ],
    typesList: [
      {name: 'Sharp Cutting Tool', description: 'Concentrates force onto a tiny edge area for high pressure.', example: 'Kitchen knife, chisel, nail'},
      {name: 'Wide Support Base', description: 'Spreads force over wide area to stop sinking.', example: 'Building foundations, bulldozer tracks'},
      {name: 'Hydraulic Machine', description: 'Liquid-filled connected cylinders multiplying force.', example: 'Hydraulic car jack, disc brakes'},
    ],
    characteristics: [
      '1 pascal = 1 newton per square metre (1 N/m²).',
      'Liquid pressure increases linearly with depth (P ∝ h).',
      'At any single depth in a connected tank, liquid rises to the same horizontal level.',
      'Atmospheric pressure decreases as you climb higher up a mountain.',
    ],
    advantages: [
      'Hydraulics lift multi-tonne trucks smoothly with compact oil cylinders.',
      'Siphons, drinking straws, and syringes rely cleanly on atmospheric pressure.',
    ],
    disadvantages: [
      'Oil leaks or trapped air weaken hydraulic brake reliability dangerously.',
      'Deep underwater dives require strong suits to resist crushing water pressure.',
    ],
    table: {
      title: 'High Pressure vs Low Pressure Design',
      headers: ['Goal', 'Contact Area', 'Effect', 'Examples'],
      rows: [
        ['High pressure', 'Very small', 'Cuts / pierces easily', 'Knife edge, needle tip, nail point'],
        ['Low pressure', 'Very large', 'Prevents sinking / injury', 'Wide lorry tyres, house foundations, straps'],
      ],
    },
    diagram: {
      title: 'Pascal’s Hydraulic Press',
      ascii:
        '     F₁ (down)                           F₂ (up - huge load)\n' +
        '        |                                    ^\n' +
        '      [===] small area A₁                 [=========] large area A₂\n' +
        '        |  liquid transmits equal P          |\n' +
        '        +------------------------------------+\n' +
        '               (F₁ / A₁ = F₂ / A₂)',
      description:
        'Equal fluid pressure throughout the sealed oil turns a gentle push on the narrow piston into a powerful lift on the wide piston.',
    },
    workedExamples: [
      {
        problem: 'A box weighing 400 N rests on an area of 2 m². Find the pressure exerted.',
        steps: [
          'Use P = F / A = 400 N ÷ 2 m² = 200 Pa.',
        ],
        answer: '200 Pa (N/m²).',
      },
      {
        problem: 'Find the water pressure at the bottom of a swimming pool 3 m deep (ρ = 1,000 kg/m³, g = 10 m/s²).',
        steps: [
          'Use P = h × ρ × g.',
          'Substitute: P = 3 × 1,000 × 10 = 30,000 Pa (30 kPa).',
        ],
        answer: '30,000 Pa (30 kPa).',
      },
      {
        problem: 'In a hydraulic lift, A₁ = 5 cm², A₂ = 50 cm², and input force F₁ = 40 N. Find output force F₂.',
        steps: [
          'Use F₁ / A₁ = F₂ / A₂ (matching cm² units cancel cleanly).',
          '40 / 5 = F₂ / 50 → 8 = F₂ / 50.',
          'F₂ = 8 × 50 = 400 N.',
        ],
        answer: '400 N.',
      },
    ],
    keyPoints: [
      'P = F/A: sharp edges raise pressure; wide bases lower pressure.',
      'P = hρg: dam walls must be thickest at the bottom.',
      'Pascal’s Principle multiplies force via F₁/A₁ = F₂/A₂.',
      'Always bleed air bubbles out of hydraulic brake pipes.',
      'Standard atmospheric pressure supports a ~760 mm column of mercury.',
    ],
    topicSummary:
      'Pressure measures force per unit area (Pa). In liquids it rises linearly with depth (hρg), explaining thick dam bases and equal levels in connected vessels. Pascal’s Principle allows hydraulic jacks and car brakes to multiply small efforts into giant forces.',
    practiceQuestions: [
      {question: '1. Why do schoolbags have wide padded straps instead of thin strings?', answer: 'Wide straps spread weight over a larger area, reducing pressure on the shoulders.'},
      {question: '2. Calculate the pressure from a 600 N force over 0.5 m².', answer: 'P = 600 / 0.5 = 1,200 Pa.'},
      {question: '3. Why is the wall of a water dam thicker near the base than at the top?', answer: 'Water pressure (P = hρg) increases with depth, so the base endures the largest horizontal force.'},
      {question: '4. Find liquid pressure 5 m deep in oil of density 800 kg/m³ (g = 10 m/s²).', answer: 'P = 5 × 800 × 10 = 40,000 Pa (40 kPa).'},
      {question: '5. State Pascal’s Principle.', answer: 'Pressure applied to any point of an enclosed incompressible liquid is transmitted equally in all directions.'},
      {question: '6. In a hydraulic press, A₁ = 2 cm², A₂ = 20 cm², F₁ = 30 N. Find F₂.', answer: 'F₂ = F₁ × (A₂/A₁) = 30 × (20/2) = 300 N.'},
    ],
  },
];
