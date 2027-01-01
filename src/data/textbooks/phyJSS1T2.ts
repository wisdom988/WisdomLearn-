import type {LessonTopic} from '../../types';

export const PHY_JSS1_T2_TOPICS: LessonTopic[] = [
  {
    id: 'jss1-physics-t2-s1',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'physics',
    order: 1,
    title: 'Meaning & Types of Force',
    summary: 'Understanding force as a push or pull measured in newtons, effects of force on objects, and contact vs non-contact forces.',
    readMinutes: 12,
    notes: [
      'A **force** is a **push, pull, or twist** that changes or tries to change an object’s **motion, speed, direction, or shape**.',
      'SI unit of force is the **newton (N)**, measured with a **spring balance (forcemeter)**.',
      'Two broad groups: **Contact forces** (touching) and **Non-contact forces** (act at a distance).',
    ],
    introduction:
      'Every time you kick a football, pull a bucket from a well, slam car brakes, or watch a mango drop from a tree, a **force** is acting. Force is the invisible cause behind every start, stop, turn, stretch, and squash in our universe.',
    definitions: [
      {term: 'Force', meaning: 'A **push or pull** exerted by one body on another, measured in **newtons (N)**.'},
      {term: 'Contact Force', meaning: 'A force requiring **direct physical contact** between two objects (e.g. friction, tension, push).'},
      {term: 'Non-Contact Force', meaning: 'A force that acts **across empty space without touching** (e.g. gravity, magnetism, electrostatic force).'},
    ],
    formulas: [
      {label: 'Weight (Gravitational Force)', expression: 'W = m × g', notes: 'Where **W** = weight (N), **m** = mass (kg), **g ≈ 10 N/kg** (or 9.8 N/kg) near Earth’s surface.'},
    ],
    sections: [
      {
        heading: 'Five Effects of a Force',
        paragraphs: [
          'A force can (1) make a stationary object start moving, (2) speed up a moving object, (3) slow down or stop a moving object, (4) change the direction of motion, and (5) change the size or shape of an object (like squeezing clay or stretching a rubber band).',
        ],
        bullets: [
          '**Start**: Kicking a resting football.',
          '**Stop / Slow**: Catching a cricket ball or applying bicycle brakes.',
          '**Direction**: Heading a ball towards the goalpost.',
          '**Shape**: Crushing an empty plastic bottle.',
        ],
      },
      {
        heading: 'Measuring Force with a Spring Balance',
        paragraphs: [
          'A spring balance uses Hooke’s principle: the greater the pull on the hook, the longer the internal spring stretches along a calibrated scale marked in **newtons (N)**.',
        ],
      },
    ],
    typesList: [
      {name: 'Muscular Force', description: 'Contact force produced by living muscles.', example: 'Pushing a wheelbarrow, lifting a school bag.'},
      {name: 'Frictional Force', description: 'Contact force opposing sliding motion.', example: 'Car tyres gripping tarred road.'},
      {name: 'Gravitational Force', description: 'Non-contact pull toward Earth’s centre.', example: 'Raindrops and ripe oranges falling downward.'},
      {name: 'Magnetic & Electrostatic', description: 'Non-contact attraction or repulsion.', example: 'Magnet pulling iron nails; rubbed comb lifting paper bits.'},
    ],
    characteristics: [
      'Force has both **magnitude (size)** and **direction** — it is a **vector quantity**.',
      'Forces always act in pairs (action and reaction).',
      '1 newton (N) is roughly the weight of a small **100 g** apple or packet of sugar.',
    ],
    advantages: [
      'Forces enable walking, transport, lifting loads, writing, and keeping planets orbiting the Sun.',
    ],
    disadvantages: [
      'Uncontrolled or excessive forces cause collisions, bone fractures, structural collapse, and soil erosion.',
    ],
    table: {
      title: 'Contact vs Non-Contact Forces',
      headers: ['Feature', 'Contact Forces', 'Non-Contact Forces'],
      rows: [
        ['Touching required?', 'Yes — objects must touch', 'No — acts across a gap/space'],
        ['Examples', 'Push, pull, friction, tension, upthrust', 'Gravity, magnetic, electrostatic'],
        ['Measuring tool', 'Spring balance / force gauge', 'Spring balance / calibrated sensor'],
        ['Everyday scenario', 'Opening a heavy classroom door', 'Compass needle pointing North'],
      ],
    },
    diagram: {
      title: 'Classification of Common Forces',
      ascii:
        '                 FORCES (measured in Newtons, N)\n' +
        '                          |\n' +
        '         +----------------+----------------+\n' +
        '         |                                 |\n' +
        '   CONTACT FORCES                  NON-CONTACT FORCES\n' +
        '   (Must touch)                    (Act at a distance)\n' +
        '  - Push / Pull                   - Gravitational (Earth)\n' +
        '  - Friction                      - Magnetic (N / S poles)\n' +
        '  - Tension (rope)                - Electrostatic (+ / -)\n' +
        '  - Upthrust (water)',
      description: 'Tree diagram splitting all forces into contact forces (requiring direct touch) and non-contact field forces acting across space.',
    },
    workedExamples: [
      {
        problem: 'Calculate the weight (gravitational force) of a 4.5 kg sack of garri on Earth (take g = 10 N/kg).',
        steps: [
          'Formula: W = m × g',
          'Substitute m = 4.5 kg and g = 10 N/kg.',
          'W = 4.5 × 10 = 45 N.',
        ],
        answer: 'Weight = 45 N (acting vertically downward).',
      },
      {
        problem: 'Classify each force as contact or non-contact: (a) a magnet picking up steel pins, (b) brakes stopping a bus, (c) a rope pulling a bucket of water.',
        steps: [
          '(a) Magnet acts across an air gap without touching → Non-contact.',
          '(b) Brake pads press directly against the wheel rim/disc → Contact.',
          '(c) Rope physically pulls on the bucket handle → Contact.',
        ],
        answer: '(a) Non-contact (magnetic); (b) Contact (friction); (c) Contact (tension).',
      },
    ],
    keyPoints: [
      'Force = push or pull measured in **newtons (N)** using a **spring balance**.',
      'Forces change speed, direction, motion state, or shape.',
      'Weight (N) = mass (kg) × 10 N/kg on Earth.',
      'Contact: friction, tension, push; Non-contact: gravity, magnetism, electrostatic.',
    ],
    topicSummary: 'Forces are pushes or pulls measured in newtons that alter motion or shape. They fall into contact forces (requiring touch) and non-contact forces (gravity, magnetism, electrostatics) that act across space.',
    practiceQuestions: [
      {question: 'Define force and state its SI unit and measuring instrument.', answer: 'A force is a push or pull that changes or tends to change motion or shape. Its SI unit is the newton (N), measured with a spring balance.'},
      {question: 'List four effects a force can produce on an object.', answer: 'Start a stationary object moving, stop/slow a moving object, change direction of motion, and change shape or size.'},
      {question: 'State two examples of non-contact forces.', answer: 'Gravitational force and magnetic force (also electrostatic force).'},
      {question: 'Find the weight of a 12 kg gas cylinder on Earth (g = 10 N/kg).', answer: 'W = m × g = 12 × 10 = 120 N.'},
      {question: 'Explain the difference between contact and non-contact forces.', answer: 'Contact forces require direct physical touching between bodies, whereas non-contact forces act across empty space or air.'},
      {question: 'What force opposes the motion of a wooden crate pushed across a concrete floor?', answer: 'Frictional force (a contact force).'},
    ],
  },
  {
    id: 'jss1-physics-t2-s2',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'physics',
    order: 2,
    title: 'Balanced & Unbalanced Forces',
    summary: 'Calculating resultant (net) force, distinguishing equilibrium (balanced) from accelerating (unbalanced) motion, and tug-of-war examples.',
    readMinutes: 11,
    notes: [
      'The **resultant (net) force** is the single overall force obtained by combining all forces acting on an object.',
      '**Balanced forces**: Net force = **0 N** → object stays at rest OR keeps moving at **constant speed in a straight line**.',
      '**Unbalanced forces**: Net force ≠ **0 N** → object **accelerates, slows down, or turns** in the direction of the net force.',
    ],
    introduction:
      'In a lively inter-house tug-of-war, both teams pull hard, yet sometimes the rope does not budge an inch! Why? Because equal and opposite pulls cancel out. Learning how to add and subtract forces lets you predict exactly whether any object stays still or shoots forward.',
    definitions: [
      {term: 'Resultant (Net) Force', meaning: 'The **single combined force** that has the same effect as all individual forces acting together.'},
      {term: 'Balanced Forces', meaning: 'Equal and opposite forces giving a **resultant force of 0 N** (equilibrium).'},
      {term: 'Unbalanced Forces', meaning: 'Unequal forces producing a **non-zero resultant force** that changes motion.'},
    ],
    formulas: [
      {label: 'Same Direction Forces', expression: 'F_net = F1 + F2', notes: 'Add forces pulling or pushing along the **same line and same direction**.'},
      {label: 'Opposite Direction Forces', expression: 'F_net = F_larger − F_smaller', notes: 'Subtract opposite forces; direction follows the **larger force**.'},
    ],
    sections: [
      {
        heading: 'Equilibrium Does Not Always Mean Stationary',
        paragraphs: [
          'A book resting on a desk has balanced forces (weight down = desk support up), so it stays still. Equally, a bus cruising smoothly on a straight highway at **constant 80 km/h** also has balanced forces: engine thrust forward equals air drag plus road friction backward!',
        ],
      },
      {
        heading: 'What Unbalanced Forces Do',
        paragraphs: [
          'When engine thrust exceeds friction, the bus speeds up. When brakes create backward force larger than forward push, the bus slows down. In both cases, the net force is **non-zero**.',
        ],
      },
    ],
    typesList: [
      {name: 'Stationary Equilibrium', description: 'Balanced forces keep speed at 0 m/s.', example: 'Hanging ceiling fan supported by rod tension.'},
      {name: 'Dynamic Equilibrium', description: 'Balanced forces maintain constant velocity.', example: 'Parachutist falling at steady terminal speed.'},
      {name: 'Accelerating (Unbalanced)', description: 'Forward force > opposing drag.', example: 'Sprinter bursting out of starting blocks.'},
    ],
    characteristics: [
      'Always state both the **size (N)** and the **direction** (left, right, up, down) of a resultant force.',
      'Zero net force causes **no change** in motion.',
      'Greater unbalanced force produces **larger acceleration**.',
    ],
    advantages: [
      'Balanced forces keep bridges, chairs, buildings, and hanging signs safe and steady.',
      'Unbalanced forces allow planes to take off, vehicles to accelerate, and athletes to jump.',
    ],
    disadvantages: [
      'Unexpected unbalanced loads cause walls to tilt, shelves to collapse, and cars to skid.',
    ],
    table: {
      title: 'Comparison: Balanced vs Unbalanced Forces',
      headers: ['Property', 'Balanced Forces', 'Unbalanced Forces'],
      rows: [
        ['Resultant (net) force', '0 N', 'Greater than 0 N'],
        ['Object at rest', 'Remains at rest', 'Starts moving in net force direction'],
        ['Object already moving', 'Keeps constant speed & direction', 'Speeds up, slows down, or turns'],
        ['Everyday example', 'Tug-of-war tie (500 N vs 500 N)', 'Winning team pulling (650 N vs 500 N)'],
      ],
    },
    diagram: {
      title: 'Resultant Force in Opposite Directions',
      ascii:
        '  BALANCED (Tie):     <-- 400 N [  BOX  ] 400 N -->   F_net = 0 N (No change)\n\n' +
        '  UNBALANCED (Win):   <-- 300 N [  BOX  ] 550 N -->   F_net = 250 N RIGHT\n\n' +
        '  SAME DIRECTION:               [  BOX  ] 200 N + 150 N -->  F_net = 350 N RIGHT',
      description: 'Free-body diagrams comparing balanced opposite pulls, unbalanced opposite pulls, and two forces acting in the same direction.',
    },
    workedExamples: [
      {
        problem: 'In a tug-of-war, Team A pulls left with 820 N and Team B pulls right with 950 N. Find the resultant force and direction.',
        steps: [
          'Forces act in opposite directions → subtract smaller from larger.',
          'F_net = 950 − 820 = 130 N.',
          'Team B’s force is larger, so direction is to the right.',
        ],
        answer: 'Resultant force = 130 N to the right (unbalanced).',
      },
      {
        problem: 'A 50 N textbook rests flat on a table. What upward support force does the table exert?',
        steps: [
          'The book is stationary → forces are balanced (F_net = 0 N).',
          'Upward normal force = Downward weight.',
        ],
        answer: 'Upward support force = 50 N.',
      },
    ],
    keyPoints: [
      'Same direction → **add**; opposite directions → **subtract**.',
      'Balanced forces: **F_net = 0 N** (at rest OR constant speed straight line).',
      'Unbalanced forces: **F_net ≠ 0 N** (speed or direction changes).',
      'Always include **unit (N)** and **direction** in resultant force answers.',
    ],
    topicSummary: 'Resultant force combines all pushes and pulls acting along a line. Balanced forces (0 N) keep objects in equilibrium, while unbalanced forces change speed or direction.',
    practiceQuestions: [
      {question: 'Define resultant force.', answer: 'It is the single combined force that produces the same effect as all individual forces acting on an object.'},
      {question: 'Two pupils push a cupboard right with 120 N and 180 N. What is the resultant force?', answer: '120 + 180 = 300 N to the right.'},
      {question: 'What happens to a moving bicycle when all forces on it become balanced?', answer: 'It continues moving at the same constant speed in a straight line.'},
      {question: 'A car engine pushes forward with 4,000 N while total drag is 1,500 N. Find the net force.', answer: '4,000 − 1,500 = 2,500 N forward.'},
      {question: 'A 250 N crate hangs motionless from a rope. State the tension in the rope.', answer: '250 N upward (balanced with weight).'},
      {question: 'Are forces balanced or unbalanced when a football slows down rolling across grass?', answer: 'Unbalanced, because backward friction exceeds any forward force.'},
    ],
  },
  {
    id: 'jss1-physics-t2-s3',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'physics',
    order: 3,
    title: 'Friction: Uses & Reduction',
    summary: 'Understanding friction between sliding surfaces, factors affecting it, helpful everyday uses, unwanted wear/heat, and reduction methods.',
    readMinutes: 12,
    notes: [
      '**Friction** is a contact force that **opposes motion** (or attempted motion) between two surfaces in contact.',
      'It is caused by microscopic **bumps and ridges** interlocking between surfaces.',
      'Friction depends on **surface roughness** and **pressing force (weight)** — it produces **heat** and **wear**.',
    ],
    introduction:
      'Try walking across a freshly oiled tiled floor and you instantly appreciate **friction**! Without friction, you could neither take a single step nor hold a biro nor stop a moving bus. Yet in engines and bicycle chains, too much friction wastes fuel and wears steel down.',
    definitions: [
      {term: 'Friction', meaning: 'A contact force acting **opposite to the direction of motion**, resisting sliding between surfaces.'},
      {term: 'Lubrication', meaning: 'Applying **oil or grease** between moving surfaces to separate microscopic ridges and reduce friction.'},
      {term: 'Streamlining', meaning: 'Shaping moving objects smoothly (like fish or aeroplanes) to reduce **air/water drag (fluid friction)**.'},
    ],
    formulas: [
      {label: 'Direction Rule', expression: 'Friction  <---  [ Object moving ---> ]', notes: 'Kinetic friction always points **strictly opposite** to sliding velocity.'},
    ],
    sections: [
      {
        heading: 'Factors That Increase Friction',
        paragraphs: [
          'Rougher surfaces (sandpaper, tarmac, gravel) interlock more deeply than smooth surfaces (glass, ice, polished tiles), creating higher friction. Increasing the weight pressing two surfaces together also squeezes ridges tighter, raising friction.',
        ],
      },
      {
        heading: 'Methods of Reducing Unwanted Friction',
        paragraphs: [
          'Engineers keep machines cool and efficient by smoothing/polishing contacts, applying **lubricants (oil/grease)**, placing **ball bearings/rollers** (turning sliding into rolling), and **streamlining** cars, trains, and aircraft.',
        ],
      },
    ],
    typesList: [
      {name: 'Static Friction', description: 'Prevents a resting object from starting to slide.', example: 'Heavy wardrobe resisting your first gentle push.'},
      {name: 'Sliding Friction', description: 'Acts when two solid surfaces rub past each other.', example: 'Braking bicycle rubber pad on metal rim.'},
      {name: 'Rolling Friction', description: 'Much smaller resistance from wheels or bearings.', example: 'Suitcase wheels rolling smoothly on airport tiles.'},
      {name: 'Fluid Friction (Drag)', description: 'Resistance through air or water.', example: 'Wind pushing against a fast cyclist.'},
    ],
    characteristics: [
      'Always acts **parallel** to the touching surfaces and **opposite** to motion.',
      'Converts kinetic energy into **thermal energy (heat)**.',
      'Rolling friction is much smaller than sliding friction.',
    ],
    advantages: [
      'Lets humans walk, tyres grip roads, brakes stop vehicles, pencils write on paper, nails stay inside wood, and matches strike light.',
    ],
    disadvantages: [
      'Causes **wear and tear** on shoe soles, tyres, and engine gears; wastes fuel/energy; generates **excessive heat** causing machines to seize.',
    ],
    table: {
      title: 'Ways to Increase vs Reduce Friction',
      headers: ['Goal', 'Method', 'Practical Example'],
      rows: [
        ['Increase friction', 'Add grooves / treads', 'Car tyres, football boot studs'],
        ['Increase friction', 'Use rough materials', 'Brake pads, sand on slippery stairs'],
        ['Reduce friction', 'Lubricate with oil/grease', 'Bicycle chain, sewing machine, car engine'],
        ['Reduce friction', 'Use ball bearings / wheels', 'Ceiling fans, wheelbarrows, skateboards'],
        ['Reduce fluid drag', 'Streamlined shape', 'Aeroplane nose, racing car body, canoe'],
      ],
    },
    diagram: {
      title: 'Microscopic View of Surfaces & Lubrication',
      ascii:
        '  DRY ROUGH SURFACES (High friction):        LUBRICATED (Low friction):\n' +
        '    /\\/\\/\\/\\/\\/\\/\\/\\/\\    --> Motion           /\\/\\/\\/\\/\\/\\/\\/\\/\\  -->\n' +
        '    \\/\\/\\/\\/\\/\\/\\/\\/\\/                         === oil film ====\n' +
        '   Ridges lock & generate heat                 \\/\\/\\/\\/\\/\\/\\/\\/\\/',
      description: 'Side-by-side zoomed sketch showing microscopic bumps locking on dry surfaces versus floating smoothly across an oil film.',
    },
    workedExamples: [
      {
        problem: 'Explain why a mechanic puts grease inside a bicycle wheel hub and why the bicycle still needs rubber treads on its tyres.',
        steps: [
          'Inside the wheel hub, metal parts rub rapidly — grease reduces friction to prevent heat, wear, and hard pedalling.',
          'On the road, tyre treads increase friction to prevent skidding, especially in the rain.',
        ],
        answer: 'Hub needs LOW friction (grease) for smooth spinning; tyres need HIGH friction (treads) for safe road grip.',
      },
    ],
    keyPoints: [
      'Friction **opposes motion** and depends on roughness and pressing weight.',
      'Essential for walking, gripping, writing, knots, and vehicle braking.',
      'Disadvantages: heat, energy loss, and wearing down of parts.',
      'Reduce with **oil/grease, polishing, wheels/ball bearings, and streamlining**.',
    ],
    topicSummary: 'Friction is a contact force opposing motion caused by surface roughness. Though indispensable for walking, writing, and braking, unwanted friction causes heat and wear and is reduced using lubricants, bearings, polishing, and streamlining.',
    practiceQuestions: [
      {question: 'What is friction?', answer: 'Friction is a contact force that opposes sliding or attempted motion between two touching surfaces.'},
      {question: 'State two factors that affect the size of friction between solid surfaces.', answer: 'The roughness/nature of the surfaces and the weight (normal force) pressing them together.'},
      {question: 'Give three useful applications of friction in daily life.', answer: 'Walking without slipping, writing with pencil/pen on paper, and vehicle brakes stopping cars safely.'},
      {question: 'State two disadvantages of friction in machines.', answer: 'It wastes energy as heat and causes wear and tear on moving metal parts.'},
      {question: 'Why are ball bearings fitted inside electric fan axles?', answer: 'To replace large sliding friction with much smaller rolling friction so the fan spins easily and quietly.'},
      {question: 'How does streamlining reduce fuel consumption in aeroplanes?', answer: 'A smooth tapered shape parts the air easily, lowering air resistance (fluid drag) so engines use less fuel.'},
    ],
  },
  {
    id: 'jss1-physics-t2-s4',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'physics',
    order: 4,
    title: 'Speed & Average Speed',
    summary: 'Calculating speed, distance, and time using the DST triangle, converting km/h to m/s, and interpreting constant vs changing speed.',
    readMinutes: 13,
    notes: [
      '**Speed** measures **how fast** an object covers distance: **Speed = Distance ÷ Time**.',
      'SI unit of speed is **metres per second (m/s)**; everyday transport uses **km/h**.',
      '**1 m/s = 3.6 km/h** (divide km/h by **3.6** to get m/s; multiply m/s by **3.6** to get km/h).',
    ],
    introduction:
      'When a bus travels 180 km from Lagos to Ore in 3 hours, it speeds up in towns and slows at speed bumps — yet its **average speed** tells you the overall steady rate of the journey (60 km/h). Speed calculations are used in athletics, road safety, aviation, and weather tracking.',
    definitions: [
      {term: 'Speed', meaning: 'Distance travelled per unit **time** (scalar quantity, SI unit **m/s**).'},
      {term: 'Average Speed', meaning: '**Total distance** covered divided by **total time** taken (including rests if asked).'},
      {term: 'Uniform (Constant) Speed', meaning: 'Covering **equal distances** in **equal intervals of time**.'},
    ],
    formulas: [
      {label: 'Speed Equation', expression: 'v = d / t', notes: '**v** = speed (m/s or km/h), **d** = distance (m or km), **t** = time (s or h).'},
      {label: 'Rearrangements', expression: 'd = v × t    |    t = d / v', notes: 'Always match units: metres with seconds, or kilometres with hours!'},
      {label: 'Unit Conversion', expression: 'km/h ÷ 3.6 = m/s   |   m/s × 3.6 = km/h', notes: 'Since 1 km = 1,000 m and 1 h = 3,600 s.'},
    ],
    sections: [
      {
        heading: 'Using the DST Formula Triangle',
        paragraphs: [
          'Cover the letter you want to find: cover **d** to get **v × t**; cover **v** to get **d ÷ t**; cover **t** to get **d ÷ v**. Remember never to mix minutes with km/h — convert **30 minutes = 0.5 h** first!',
        ],
      },
      {
        heading: 'Speedometer vs Average Speed',
        paragraphs: [
          'A car’s dashboard speedometer displays **instantaneous speed** (speed at that exact second). Average speed summarises the whole trip from start to finish.',
        ],
      },
    ],
    typesList: [
      {name: 'Uniform Speed', description: 'Steady pace without slowing or speeding.', example: 'Car on cruise control covering 20 m every second.'},
      {name: 'Non-Uniform Speed', description: 'Changing pace during the trip.', example: 'Okada navigating busy market traffic.'},
      {name: 'Average Speed', description: 'Total distance ÷ total elapsed time.', example: '240 km trip taking 4 h → 60 km/h average.'},
    ],
    characteristics: [
      'Speed is a **scalar** (magnitude only, no direction needed).',
      'Always convert units **before** dividing or multiplying.',
      'Higher speed in a shorter time covers the same distance faster.',
    ],
    advantages: [
      'Speed limits save lives by keeping vehicle stopping distances manageable.',
    ],
    disadvantages: [
      'Excessive speed drastically lengthens braking distance and multiplies crash energy.',
    ],
    table: {
      title: 'Typical Speeds in m/s and km/h',
      headers: ['Moving Object', 'Speed in m/s', 'Speed in km/h'],
      rows: [
        ['Walking person', '1.5 m/s', '5.4 km/h'],
        ['Cycling student', '5 m/s', '18 km/h'],
        ['100 m Olympic sprinter', '10 m/s', '36 km/h'],
        ['Highway bus', '25 m/s', '90 km/h'],
        ['Commercial jet', '250 m/s', '900 km/h'],
      ],
    },
    diagram: {
      title: 'Speed-Distance-Time (DST) Triangle',
      ascii:
        '            /\\\n' +
        '           /  \\\n' +
        '          / d  \\\n' +
        '         /------\\\n' +
        '        / v  | t \\\n' +
        '       /_____|____\\\n' +
        '  v = d / t   |   d = v × t   |   t = d / v',
      description: 'Formula triangle placing Distance (d) at the top and Speed (v) and Time (t) at the base.',
    },
    workedExamples: [
      {
        problem: 'A runner completes a 400 m race in 50 seconds. Calculate her average speed in m/s and km/h.',
        steps: [
          'v = d / t = 400 m ÷ 50 s = 8 m/s.',
          'Convert to km/h: 8 × 3.6 = 28.8 km/h.',
        ],
        answer: '8 m/s (or 28.8 km/h).',
      },
      {
        problem: 'A train travels at 72 km/h for 2 hours 30 minutes. Find the distance covered.',
        steps: [
          'Convert time to hours: 2 h 30 min = 2.5 h.',
          'd = v × t = 72 × 2.5 = 180 km.',
        ],
        answer: 'Distance = 180 km.',
      },
      {
        problem: 'Convert 108 km/h into m/s.',
        steps: [
          'Divide by 3.6: 108 ÷ 3.6 = 30 m/s.',
          'Check: (108 × 1000) ÷ 3600 = 108000 ÷ 3600 = 30 m/s.',
        ],
        answer: '30 m/s.',
      },
    ],
    keyPoints: [
      '**Speed = Distance ÷ Time** (SI unit: **m/s**).',
      '**Average speed = Total distance ÷ Total time**.',
      '**km/h → m/s**: divide by **3.6**; **m/s → km/h**: multiply by **3.6**.',
      'Convert minutes to hours or seconds before computing.',
    ],
    topicSummary: 'Speed measures distance covered per unit time (v = d/t), with SI unit m/s. Average speed divides total distance by total time, while matching units (m/s or km/h) prevents calculation errors.',
    practiceQuestions: [
      {question: 'State the SI unit of speed and its formula.', answer: 'Metre per second (m/s); Speed = Distance ÷ Time.'},
      {question: 'A cyclist rides 600 m in 40 s. Find his speed.', answer: '600 ÷ 40 = 15 m/s.'},
      {question: 'How far does a bus moving at 80 km/h travel in 1.5 hours?', answer: 'd = 80 × 1.5 = 120 km.'},
      {question: 'How long does it take to walk 3,000 m at 2 m/s?', answer: 't = 3000 ÷ 2 = 1,500 s (25 minutes).'},
      {question: 'Convert 54 km/h to m/s.', answer: '54 ÷ 3.6 = 15 m/s.'},
      {question: 'A pupil runs 100 m in 15 s, rests 5 s, then walks 60 m in 20 s. Find average speed.', answer: 'Total distance = 160 m; Total time = 40 s; Average speed = 160 ÷ 40 = 4 m/s.'},
    ],
  },
  {
    id: 'jss1-physics-t2-s5',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'physics',
    order: 5,
    title: 'Work Done Calculations',
    summary: 'Scientific definition of mechanical work (force × distance in direction of force), joule unit, zero-work cases, and lifting problems.',
    readMinutes: 12,
    notes: [
      'In Physics, **work is done** ONLY when a force makes an object **move in the direction of the force**.',
      'Formula: **Work Done (W) = Force (F) × Distance (d)**.',
      'SI unit of work is the **joule (J)**, where **1 J = 1 N·m**; **1 kJ = 1,000 J**.',
    ],
    introduction:
      'In everyday English, reading a textbook or straining to push a concrete wall feels like "hard work". In Physics, however, if nothing moves, **zero mechanical work** is done! Let us learn the exact scientific rule and master lifting and pushing calculations.',
    definitions: [
      {term: 'Mechanical Work', meaning: 'Product of **force** and **distance moved in the direction of the force**.'},
      {term: 'Joule (J)', meaning: 'Work done when a force of **1 newton** moves an object **1 metre** in the force’s direction.'},
      {term: 'Kilojoule (kJ)', meaning: 'Larger unit equal to **1,000 joules** (used for food and heavy lifting).'},
    ],
    formulas: [
      {label: 'Work Done', expression: 'W = F × d', notes: '**W** in joules (J), **F** in newtons (N), **d** in metres (m).'},
      {label: 'Lifting Vertically', expression: 'W = Weight × height = m × g × h', notes: 'Convert mass (kg) to weight (N) using **g = 10 N/kg** first.'},
    ],
    sections: [
      {
        heading: 'When Is Work Done Equal to Zero?',
        paragraphs: [
          'Two famous zero-work cases confuse students: (1) Pushing hard against an **immovable wall** (d = 0 m → W = 0 J). (2) Walking forward on level ground while carrying a **tray on your head** (your upward support force is at 90° to horizontal movement, so that force does 0 J of work on the tray!).',
        ],
      },
      {
        heading: 'Lifting a Load Against Gravity',
        paragraphs: [
          'Whenever you lift a bucket up from a well or carry bricks upstairs, you must apply an upward force equal to the load’s **weight (m × g)** through the **vertical height (h)**.',
        ],
      },
    ],
    typesList: [
      {name: 'Positive Mechanical Work', description: 'Object moves in the exact direction of force.', example: 'Pushing a trolley forward across a shop.'},
      {name: 'Work Against Gravity', description: 'Lifting a mass upward through height h.', example: 'Hoisting cement bags to a roof.'},
      {name: 'Zero Work (d = 0 or 90°)', description: 'No displacement along the line of force.', example: 'Standing still holding a heavy suitcase.'},
    ],
    characteristics: [
      'Work is a **scalar quantity** (same unit, **joules**, as energy!).',
      'Always convert centimetres (cm) to **metres (m)** before multiplying.',
      'Doing work transfers energy from one store to another.',
    ],
    advantages: [
      'Calculating work tells engineers how much fuel or electricity cranes, lifts, and pumps require.',
    ],
    disadvantages: [
      'Extra work must be done to overcome friction on rough ramps and rusty machines.',
    ],
    table: {
      title: 'Is Work Done in Physics?',
      headers: ['Activity', 'Moves in force direction?', 'Work Done?'],
      rows: [
        ['Pushing a wheelbarrow 10 m forward', 'Yes', 'YES (W = F × d)'],
        ['Pushing hard on a brick wall for 1 hour', 'No (d = 0)', 'NO (0 J)'],
        ['Lifting a 20 N bucket 4 m upward', 'Yes (upward)', 'YES (80 J)'],
        ['Sitting still reading notes', 'No', 'NO (0 J)'],
      ],
    },
    diagram: {
      title: 'Visualising Work Done vs Zero Work',
      ascii:
        '  WORK DONE:       F = 50 N ---> [ CRATE ] ---> d = 4 m   =>  W = 50 × 4 = 200 J\n\n' +
        '  ZERO WORK:       F = 500 N --> | WALL | (d = 0 m)       =>  W = 500 × 0 = 0 J\n\n' +
        '  LIFTING:         ^ h = 3 m\n' +
        '                   |   [ 40 N bag ]                       =>  W = 40 × 3 = 120 J',
      description: 'Three scenarios comparing horizontal work done, zero work against a solid wall, and vertical lifting work against gravity.',
    },
    workedExamples: [
      {
        problem: 'A worker pushes a sack of rice with a steady force of 150 N across a distance of 8 m. Calculate the work done.',
        steps: [
          'Formula: W = F × d',
          'W = 150 N × 8 m = 1,200 J.',
          'In kilojoules: 1,200 ÷ 1,000 = 1.2 kJ.',
        ],
        answer: 'Work done = 1,200 J (or 1.2 kJ).',
      },
      {
        problem: 'A student lifts a 5 kg school bag vertically onto a table 80 cm high (g = 10 N/kg). Find the work done.',
        steps: [
          'Convert height: 80 cm = 0.8 m.',
          'Weight F = m × g = 5 × 10 = 50 N.',
          'W = F × d = 50 × 0.8 = 40 J.',
        ],
        answer: 'Work done = 40 J.',
      },
    ],
    keyPoints: [
      '**W = F × d** (in **joules, J**); **1 kJ = 1,000 J**.',
      'Convert **cm → m** and **mass (kg) → weight (N)** before calculating.',
      'No movement in the force’s direction = **zero work done**.',
      'Work done equals the **energy transferred**.',
    ],
    topicSummary: 'Mechanical work (W = F × d) is measured in joules and occurs only when a force moves an object along its direction. Lifting work uses weight × height, while zero movement produces zero work.',
    practiceQuestions: [
      {question: 'Define the joule.', answer: 'One joule is the work done when a force of 1 newton moves an object through a distance of 1 metre in the direction of the force.'},
      {question: 'A boy pulls a cart with 60 N over 12 m. Calculate the work done.', answer: 'W = 60 × 12 = 720 J.'},
      {question: 'Why does pushing a rigid concrete wall do zero work in Physics?', answer: 'Because the wall does not move (distance d = 0 m), so W = F × 0 = 0 J.'},
      {question: 'Find the work done lifting a 3 kg water bottle vertically by 2 m (g = 10 N/kg).', answer: 'F = 3 × 10 = 30 N; W = 30 × 2 = 60 J.'},
      {question: 'If 450 J of work pushes a box 9 m, what force was applied?', answer: 'F = W ÷ d = 450 ÷ 9 = 50 N.'},
      {question: 'Convert 2,500 J into kilojoules.', answer: '2,500 ÷ 1,000 = 2.5 kJ.'},
    ],
  },
  {
    id: 'jss1-physics-t2-s6',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'physics',
    order: 6,
    title: 'Energy Forms & Transformations',
    summary: 'Defining energy as capacity to do work, major forms (kinetic, potential, heat, light, sound, electrical, chemical), and law of conservation.',
    readMinutes: 13,
    notes: [
      '**Energy** is the **ability (capacity) to do work**, measured in **joules (J)**.',
      'Major forms: **Kinetic, Potential (gravitational & elastic), Chemical, Heat/Thermal, Light, Sound, Electrical, Nuclear**.',
      '**Law of Conservation of Energy**: Energy **cannot be created or destroyed** — it only **changes from one form to another**.',
    ],
    introduction:
      'From the yam porridge that fuels your morning walk to sunlight warming Lagos beaches and rushing water spinning Kainji Dam turbines, every single action in nature is powered by **energy** changing costumes!',
    definitions: [
      {term: 'Energy', meaning: 'The **capacity to do work** or cause change; SI unit is the **joule (J)**.'},
      {term: 'Kinetic Energy (KE)', meaning: 'Energy possessed by any **moving object** (car, wind, flowing river).'},
      {term: 'Potential Energy (PE)', meaning: '**Stored energy** due to position (height) or shape (stretched spring/bow).'},
      {term: 'Energy Transformation', meaning: 'Conversion of energy from **one form into another** without losing any total amount.'},
    ],
    formulas: [
      {label: 'Conservation Rule', expression: 'Total Energy Before  =  Total Energy After', notes: 'Some energy may spread out as **wasted heat or sound**, never destroyed!'},
      {label: 'Gravitational Potential Energy', expression: 'PE = m × g × h', notes: 'Higher height **h** or heavier mass **m** stores more PE (in **J**).'},
    ],
    sections: [
      {
        heading: 'Tracing Energy Chains in Everyday Devices',
        paragraphs: [
          'Every appliance is really an **energy converter**. Inside a simple torch, stored **chemical** energy in batteries becomes **electrical** energy in the wire, then **light** (useful) plus **heat** (wasted) in the bulb.',
        ],
        bullets: [
          '**Electric fan**: Electrical → Kinetic + Sound + Heat.',
          '**Human running**: Chemical (food) → Kinetic + Heat.',
          '**Kainji Hydro Dam**: Gravitational PE → Kinetic (water) → Electrical.',
          '**Solar panel**: Light (radiant) → Electrical.',
        ],
      },
      {
        heading: 'Renewable vs Non-Renewable Sources',
        paragraphs: [
          'Nigeria taps **renewable sources** (hydro, solar, wind, biomass) that replenish naturally, alongside **non-renewable fossil fuels** (crude oil, natural gas, coal) that take millions of years to form and will eventually run out.',
        ],
      },
    ],
    typesList: [
      {name: 'Kinetic & Potential', description: 'Mechanical energy of motion or stored height/stretch.', example: 'Falling mango; drawn bowstring.'},
      {name: 'Chemical Energy', description: 'Stored inside food, batteries, petrol, firewood.', example: 'Jollof rice, car petrol tank.'},
      {name: 'Electrical & Light', description: 'Power carried by currents and electromagnetic waves.', example: 'Ceiling lamps, solar panels, lightning.'},
      {name: 'Thermal & Sound', description: 'Heat from vibrating particles; waves in air.', example: 'Pressing iron, talking drum.'},
    ],
    characteristics: [
      'Same SI unit as work: **joule (J)**.',
      'Total energy in an isolated system stays **strictly constant**.',
      'Unwanted friction almost always converts some useful energy into **heat**.',
    ],
    advantages: [
      'Renewable energy (solar, hydro, wind) cuts air pollution and never runs out.',
    ],
    disadvantages: [
      'Burning fossil fuels releases greenhouse gases causing climate change and smoke.',
    ],
    table: {
      title: 'Energy Transformations in Familiar Devices',
      headers: ['Device / Event', 'Input Energy', 'Main Useful Output', 'Wasted Output'],
      rows: [
        ['Torchlight', 'Chemical (battery)', 'Light', 'Heat'],
        ['Gas cooker', 'Chemical (gas)', 'Heat', 'Light / stray heat'],
        ['Electric blender', 'Electrical', 'Kinetic', 'Sound + heat'],
        ['Loudspeaker', 'Electrical', 'Sound', 'Small heat'],
        ['Car engine', 'Chemical (petrol)', 'Kinetic', 'Heat + sound'],
      ],
    },
    diagram: {
      title: 'Energy Chain in a Hydroelectric Power Station',
      ascii:
        '  [ Water high in Dam ] --> [ Rushing water ] --> [ Spinning Turbine ] --> [ Generator ]\n' +
        '   Gravitational PE           Kinetic energy         Kinetic energy        Electrical\n' +
        '                                                                            (+ heat/sound)',
      description: 'Flowchart illustrating how stored potential energy in raised reservoir water becomes electrical energy through a turbine and generator.',
    },
    workedExamples: [
      {
        problem: 'A 2 kg mango hangs 5 m above the ground (g = 10 N/kg). Calculate its gravitational potential energy.',
        steps: [
          'Formula: PE = m × g × h',
          'Substitute m = 2 kg, g = 10 N/kg, h = 5 m.',
          'PE = 2 × 10 × 5 = 100 J.',
        ],
        answer: 'Potential energy = 100 J.',
      },
      {
        problem: 'Write the energy transformation when you strike a matchstick to light a kerosene lamp.',
        steps: [
          'Muscular/kinetic motion rubs the match head against the rough strip.',
          'Friction generates heat, igniting chemical energy inside the match.',
        ],
        answer: 'Chemical (body) → Kinetic → Heat + Chemical (match) → Light + Heat.',
      },
    ],
    keyPoints: [
      '**Energy** = capacity to do work (SI unit: **joule, J**).',
      '**Law of Conservation**: never created or destroyed, only **transformed**.',
      '**PE = m × g × h** (stored height energy); **KE** = motion energy.',
      'In real devices, wasted energy usually escapes as **heat and sound**.',
    ],
    topicSummary: 'Energy is the capacity to do work measured in joules. It exists in mechanical, chemical, thermal, light, sound, and electrical forms, obeying conservation by transforming rather than vanishing.',
    practiceQuestions: [
      {question: 'State the Law of Conservation of Energy.', answer: 'Energy cannot be created or destroyed; it can only be transformed from one form into another.'},
      {question: 'Distinguish between kinetic energy and potential energy.', answer: 'Kinetic energy is energy of motion, whereas potential energy is stored energy due to position (height) or shape.'},
      {question: 'State the main energy transformation inside an electric pressing iron.', answer: 'Electrical energy → Heat (thermal) energy.'},
      {question: 'Calculate the gravitational PE of a 4 kg brick placed on a ledge 3 m high (g = 10 N/kg).', answer: 'PE = 4 × 10 × 3 = 120 J.'},
      {question: 'Name two renewable and two non-renewable energy sources.', answer: 'Renewable: solar, hydro (or wind). Non-renewable: crude oil, natural gas (or coal).'},
      {question: 'Why does a bouncing rubber ball eventually stop bouncing?', answer: 'On each bounce, part of its kinetic energy turns into heat and sound energy until none remains for upward motion.'},
    ],
  },
  {
    id: 'jss1-physics-t2-s7',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'physics',
    order: 7,
    title: 'Simple Machines Intro',
    summary: 'Understanding how simple machines make work easier, the 6 classical types, three classes of levers, and basic Mechanical Advantage.',
    readMinutes: 13,
    notes: [
      'A **simple machine** is a basic device that makes work **easier, faster, or more convenient** by changing force **size or direction**.',
      'The **6 simple machines**: **Lever, Pulley, Inclined plane, Wheel & axle, Wedge, Screw**.',
      '**Mechanical Advantage (MA) = Load ÷ Effort** (no unit — it is a ratio!).',
    ],
    introduction:
      'Can a single student lift a heavy car tyre off the road or split a thick log with bare hands? Almost impossible! Yet with a jack, crowbar, axe, or ramp — all **simple machines** — ordinary human effort accomplishes extraordinary jobs.',
    definitions: [
      {term: 'Load (L)', meaning: 'The **heavy resistance force** moved by the machine (measured in **N**).'},
      {term: 'Effort (E)', meaning: 'The **push or pull** applied by the user (measured in **N**).'},
      {term: 'Mechanical Advantage (MA)', meaning: 'Ratio **Load ÷ Effort** showing how many times a machine multiplies your force.'},
      {term: 'Fulcrum (Pivot)', meaning: 'The **fixed turning point** of a lever.'},
    ],
    formulas: [
      {label: 'Mechanical Advantage', expression: 'MA = Load / Effort  =  L / E', notes: 'No unit! If **MA > 1**, the machine multiplies your force (less effort needed).'},
    ],
    sections: [
      {
        heading: 'The Three Classes of Levers (Remember FLE!)',
        paragraphs: [
          'Use the memory aid **1-2-3 → F-L-E** to remember what sits in the **MIDDLE**:',
        ],
        bullets: [
          '**1st Class**: **F**ulcrum in the middle (scissors, seesaw, crowbar, pliers).',
          '**2nd Class**: **L**oad in the middle (wheelbarrow, nutcracker, bottle opener).',
          '**3rd Class**: **E**ffort in the middle (human forearm, sugar tongs, broom, tweezers).',
        ],
      },
      {
        heading: 'Machines Do Not Create Free Energy',
        paragraphs: [
          'A ramp makes rolling a drum easier (smaller effort), but you must push it over a **longer distance**. Machines trade force for distance — they never reduce the ideal total work required!',
        ],
      },
    ],
    typesList: [
      {name: 'Lever', description: 'Rigid bar rotating around a fulcrum.', example: 'Crowbar, scissors, wheelbarrow.'},
      {name: 'Pulley', description: 'Grooved wheel guiding a rope to lift loads.', example: 'Flagpole hoist, well pulley, crane.'},
      {name: 'Inclined Plane', description: 'Sloping ramp reducing lifting effort.', example: 'Wheelchair ramp, loading plank.'},
      {name: 'Wheel & Axle / Wedge / Screw', description: 'Rotary or angled force multipliers.', example: 'Doorknob, axe blade, car jack screw.'},
    ],
    characteristics: [
      'Changes magnitude of force, direction of force, or speed of motion.',
      'Real machines have **friction**, so extra effort is always needed.',
      '**MA** has **no unit** because N ÷ N cancels out.',
    ],
    advantages: [
      'Reduces physical strain, improves safety, and enables humans to lift or split massive objects.',
    ],
    disadvantages: [
      'Friction wastes energy; smaller effort usually requires moving through a longer distance.',
    ],
    table: {
      title: 'The Six Simple Machines & Examples',
      headers: ['Simple Machine', 'How It Helps', 'Everyday Nigerian Example'],
      rows: [
        ['Lever', 'Multiplies force or speed around pivot', 'Crowbar, wheelbarrow, broom'],
        ['Pulley', 'Changes pull direction / reduces effort', 'Water well rope & wheel, flagpole'],
        ['Inclined plane', 'Spreads lifting over longer slope', 'Ramp for drums/wheelchairs'],
        ['Wheel & axle', 'Turns small rim force into big axle torque', 'Steering wheel, bicycle pedal, tap'],
        ['Wedge', 'Focuses force on sharp edge to split', 'Axe, cutlass, knife, chisel'],
        ['Screw', 'Spiral inclined plane holding firmly', 'Wood screw, bottle cap, car jack'],
      ],
    },
    diagram: {
      title: 'Three Classes of Levers (F-L-E in the Middle)',
      ascii:
        '  1st CLASS (F mid):   [E v] ------- ^ ------- [L v]   (Scissors, Crowbar)\n' +
        '                                   Fulcrum\n' +
        '  2nd CLASS (L mid):   ^ -------- [L v] -------- [^ E]   (Wheelbarrow, Nutcracker)\n' +
        '                    Fulcrum\n' +
        '  3rd CLASS (E mid):   ^ -------- [^ E] -------- [L v]   (Tweezers, Forearm, Broom)\n' +
        '                    Fulcrum',
      description: 'Schematic lever bars showing the middle component for Class 1 (Fulcrum), Class 2 (Load), and Class 3 (Effort).',
    },
    workedExamples: [
      {
        problem: 'A wheelbarrow lets a mason lift a 600 N load of cement using only 150 N of effort. Calculate its Mechanical Advantage.',
        steps: [
          'Formula: MA = Load ÷ Effort',
          'MA = 600 N ÷ 150 N = 4.',
        ],
        answer: 'Mechanical Advantage = 4 (no unit).',
      },
      {
        problem: 'Classify (a) bottle opener, (b) pair of scissors, and (c) kitchen tongs into lever classes.',
        steps: [
          '(a) Bottle opener: Load (cap) lies between fulcrum and effort → 2nd class.',
          '(b) Scissors: Fulcrum (screw pivot) lies in the middle → 1st class.',
          '(c) Tongs: Effort (fingers) presses in the middle → 3rd class.',
        ],
        answer: '(a) 2nd class; (b) 1st class; (c) 3rd class.',
      },
    ],
    keyPoints: [
      'Six simple machines: **lever, pulley, inclined plane, wheel & axle, wedge, screw**.',
      '**1-2-3 → F-L-E** names the middle part of each lever class.',
      '**MA = Load ÷ Effort** (pure ratio, **no unit**).',
      'Machines make work easier/faster — they never create free energy.',
    ],
    topicSummary: 'Simple machines reduce effort or change force direction across six families: levers, pulleys, inclined planes, wheels/axles, wedges, and screws. Lever classes follow F-L-E, and MA = Load ÷ Effort measures force multiplication.',
    practiceQuestions: [
      {question: 'Name the six classical types of simple machines.', answer: 'Lever, pulley, inclined plane, wheel and axle, wedge, and screw.'},
      {question: 'What does MA stand for and why does it have no unit?', answer: 'Mechanical Advantage = Load ÷ Effort. Both forces are in newtons, so N ÷ N cancels out.'},
      {question: 'A pulley lifts a 400 N load with an effort of 200 N. Find the MA.', answer: 'MA = 400 ÷ 200 = 2.'},
      {question: 'State the difference between a 1st class and a 2nd class lever.', answer: 'In a 1st class lever the fulcrum is in the middle; in a 2nd class lever the load is in the middle.'},
      {question: 'Give two everyday examples of a wedge.', answer: 'Axe and knife (also cutlass or chisel).'},
      {question: 'How does an inclined plane help load heavy drums onto a lorry?', answer: 'It lets you roll the drum using a smaller force over a longer sloping distance instead of lifting straight up.'},
    ],
  },
  {
    id: 'jss1-physics-t2-s8',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'physics',
    order: 8,
    title: 'Power Basics (Work / Time)',
    summary: 'Defining power as the rate of doing work or transferring energy, watt & kilowatt units, and step-by-step stair-climbing calculations.',
    readMinutes: 12,
    notes: [
      '**Power** is the **rate of doing work** (or rate of transferring energy) — how *quickly* work happens.',
      'Formula: **Power (P) = Work Done (W) ÷ Time (t)**.',
      'SI unit of power is the **watt (W)**: **1 W = 1 J/s**; **1 kilowatt (kW) = 1,000 W**.',
    ],
    introduction:
      'Two students of equal weight climb the exact same staircase to the top floor: Emeka runs up in **10 seconds**, while Tunde walks slowly in **30 seconds**. Both do the **same work**, yet Emeka develops **three times more power** because he did it three times faster!',
    definitions: [
      {term: 'Power (P)', meaning: '**Work done (or energy transferred) per unit time**.'},
      {term: 'Watt (W)', meaning: 'Power when **1 joule** of work is done in **1 second** (**1 W = 1 J/s**).'},
      {term: 'Kilowatt (kW)', meaning: '**1,000 watts** — used for electric irons, generators, and water pumps.'},
    ],
    formulas: [
      {label: 'Power Formula', expression: 'P = W / t  =  E / t', notes: '**P** in watts (W), **W/E** in joules (J), **t** in seconds (s).'},
      {label: 'Climbing / Lifting Power', expression: 'P = (m × g × h) / t', notes: 'Convert minutes to seconds (**× 60**) before dividing!'},
    ],
    sections: [
      {
        heading: 'Comparing Everyday Appliance Power Ratings',
        paragraphs: [
          'Every electrical appliance carries a wattage label showing how many joules of electrical energy it uses **every second**. An LED bulb needs only **10 W**, whereas a pressing iron uses **1,200 W (1.2 kW)** — 120 times faster energy consumption!',
        ],
      },
      {
        heading: 'Common Exam Traps to Avoid',
        paragraphs: [
          'Always convert **time into seconds** (never divide by minutes when calculating watts) and **kilojoules into joules** (× 1,000) before applying **P = W / t**.',
        ],
      },
    ],
    typesList: [
      {name: 'Mechanical Power', description: 'Rate of lifting, pushing, or turning machines.', example: 'Crane hoisting iron rods; student sprinting upstairs.'},
      {name: 'Electrical Power', description: 'Rate an appliance converts electrical energy.', example: '100 W fan, 2,000 W electric kettle.'},
      {name: 'Horsepower (hp)', description: 'Older motor unit: **1 hp ≈ 746 W**.', example: '1.5 hp water pump or car engine rating.'},
    ],
    characteristics: [
      'Higher power = **same work in less time**, OR **more work in the same time**.',
      'Power is a **scalar quantity**.',
      '1 megawatt (MW) = **1,000,000 W** (used for Kainji and Egbin power stations).',
    ],
    advantages: [
      'Power ratings help households pick energy-saving bulbs and right-sized solar inverters/generators.',
    ],
    disadvantages: [
      'High-wattage appliances draw large currents, raising electricity bills and risking overloaded sockets.',
    ],
    table: {
      title: 'Typical Power Ratings',
      headers: ['Appliance / Action', 'Power (W)', 'Power (kW)'],
      rows: [
        ['LED light bulb', '10 W', '0.01 kW'],
        ['Ceiling fan', '75 W', '0.075 kW'],
        ['Healthy student running stairs', '400 W', '0.4 kW'],
        ['Electric pressing iron', '1,200 W', '1.2 kW'],
        ['Electric water kettle', '2,000 W', '2.0 kW'],
      ],
    },
    diagram: {
      title: 'Power-Work-Time Triangle',
      ascii:
        '             /\\\n' +
        '            / W \\\n' +
        '           /-----\\\n' +
        '          / P | t \\\n' +
        '         /____|____\\\n' +
        '  P = W / t   |   W = P × t   |   t = W / P\n' +
        '  (Units: W = J / s)',
      description: 'Formula triangle relating Work done (W in J), Power (P in W), and Time (t in s).',
    },
    workedExamples: [
      {
        problem: 'A crane does 24,000 J of work lifting blocks in 8 seconds. Calculate its power output.',
        steps: [
          'Formula: P = W ÷ t',
          'P = 24,000 J ÷ 8 s = 3,000 W.',
          'Convert to kW: 3,000 ÷ 1,000 = 3 kW.',
        ],
        answer: 'Power = 3,000 W (or 3 kW).',
      },
      {
        problem: 'A 50 kg girl runs up stairs of total vertical height 4 m in 10 seconds (g = 10 N/kg). Find her power.',
        steps: [
          'Weight F = m × g = 50 × 10 = 500 N.',
          'Work W = F × h = 500 × 4 = 2,000 J.',
          'Power P = W ÷ t = 2,000 ÷ 10 = 200 W.',
        ],
        answer: 'Power = 200 W.',
      },
    ],
    keyPoints: [
      '**Power = Work Done ÷ Time** (SI unit: **watt, W = J/s**).',
      '**1 kW = 1,000 W**; **1 MW = 1,000,000 W**.',
      'Convert **minutes → seconds** and **kJ → J** before dividing.',
      'Same work in **less time** produces **greater power**.',
    ],
    topicSummary: 'Power measures how quickly work is done or energy is used (P = W/t), measured in watts (1 J/s). Comparing power ratings guides efficient appliance and generator choices.',
    practiceQuestions: [
      {question: 'Define power and state its SI unit.', answer: 'Power is the rate of doing work (or transferring energy). Its SI unit is the watt (W), equal to 1 joule per second.'},
      {question: 'A motor transfers 1,800 J of energy in 30 s. Find its power.', answer: 'P = 1,800 ÷ 30 = 60 W.'},
      {question: 'Convert 2.5 kW into watts.', answer: '2.5 × 1,000 = 2,500 W.'},
      {question: 'How much energy does a 100 W bulb use in 2 minutes?', answer: 't = 2 × 60 = 120 s; W = P × t = 100 × 120 = 12,000 J (12 kJ).'},
      {question: 'Two boys lift identical 20 kg bags up 3 m. Boy A takes 6 s, Boy B takes 12 s. Who develops more power?', answer: 'Boy A (twice the power), because he does the same 600 J of work in half the time.'},
      {question: 'Calculate the power of a pump that lifts 60 kg of water up 10 m in 1 minute (g = 10 N/kg).', answer: 'W = 60 × 10 × 10 = 6,000 J; t = 60 s; P = 6,000 ÷ 60 = 100 W.'},
    ],
  },
];
