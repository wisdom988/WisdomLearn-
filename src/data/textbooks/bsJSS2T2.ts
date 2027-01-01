import type {LessonTopic} from '../../types';

export const BS_JSS2_T2_TOPICS: LessonTopic[] = [
  {
    id: 'jss2-basic-science-t2-s1',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'basic-science',
    order: 3,
    title: 'Work, Energy & Power Calculations',
    summary: 'Calculate mechanical work (W = Fd), power (P = W/t), and everyday electricity/lifting problems with clear SI units.',
    readMinutes: 11,
    notes: [
      'Work is done whenever a force moves an object through a distance in the direction of the force: W = F × d.',
      'The SI unit of both work and energy is the joule (J), where 1 J = 1 N·m.',
      'Power is the rate of doing work or transferring energy: P = W / t (SI unit: watt, W; 1 W = 1 J/s).',
      '1 kilowatt (kW) = 1,000 W; 1 kilojoule (kJ) = 1,000 J.',
      'When lifting a mass m vertically by height h, work done against gravity is W = m × g × h (g ≈ 10 N/kg).',
    ],
    introduction:
      'Two workers lifting identical bags of cement to the top of a storey building do the exact same amount of work. Yet the worker who carries the bag up in half the time is twice as powerful! Basic Science connects force, distance, energy, and time through three clean everyday formulas.',
    definitions: [
      { term: 'Work Done', meaning: 'The transfer of energy that occurs when a force moves a body along its line of action (W = F × d).' },
      { term: 'Energy', meaning: 'The ability or capacity to do work, measured in joules (J).' },
      { term: 'Power', meaning: 'The rate at which work is done or energy is consumed per second, measured in watts (W).' },
      { term: 'Joule (J)', meaning: 'The work done when a force of 1 newton moves a body through 1 metre in the force’s direction.' },
      { term: 'Watt (W)', meaning: 'The power developed when 1 joule of work is done every second (1 J/s).' },
    ],
    formulas: [
      { label: 'Work done', expression: 'W = F × d', notes: 'F in newtons (N), d in metres (m), W in joules (J).' },
      { label: 'Work lifting vertically', expression: 'W = m × g × h', notes: 'Use g = 10 N/kg unless told otherwise.' },
      { label: 'Power', expression: 'P = W / t = E / t', notes: 'Convert minutes to seconds before computing watts!' },
      { label: 'Rearranging for time', expression: 't = W / P', notes: 'Finds how long a motor or pump takes to finish a job.' },
    ],
    sections: [
      {
        heading: 'Checking Whether Work Was Actually Done',
        paragraphs: [
          'Pushing a stubborn lorry that never moves transfers ZERO mechanical work (d = 0 ⇒ W = 0 J), even though your muscles feel tired. Lifting a jerrycan of water straight upward does positive work against gravity because force and motion both point up.',
          'Always ensure distance is in metres (divide cm by 100), mass is in kilograms (divide g by 1,000), and time is in seconds (multiply minutes by 60).'
        ],
      },
      {
        heading: 'Comparing Power Ratings in Everyday Life',
        paragraphs: [
          'A water pump rated 1,500 W fills an overhead tank much faster than a 500 W pump because it delivers three times as many joules every second. Likewise, sprinting up stairs develops far more power than strolling up the same stairs slowly—even though total work W = mgh is identical for both.'
        ],
      },
    ],
    typesList: [
      { name: 'Work Against Friction', description: 'Pushing or dragging a crate horizontally across a floor.', example: 'W = horizontal push × distance dragged' },
      { name: 'Work Against Gravity', description: 'Lifting any load vertically upward.', example: 'W = weight (mg) × vertical height (h)' },
      { name: 'Mechanical Power', description: 'Rate of doing physical tasks by people or machines.', example: 'Electric pump lifting borehole water to a tank' },
    ],
    characteristics: [
      'Work and energy are measured in joules (J).',
      'Power is measured in watts (W) or kilowatts (kW).',
      'Zero movement means zero mechanical work.',
      'Shorter time for the same work means higher power.',
      'All three quantities (work, energy, power) are scalars.',
    ],
    advantages: [
      'Helps select properly sized water pumps, generators, and motors.',
      'Lets builders estimate energy needed to hoist materials on site.',
    ],
    disadvantages: [
      'Real engines waste heat to friction, so input power must exceed useful output power.',
      'Unit conversion slips (cm, g, minutes) easily produce wrong answers.',
    ],
    table: {
      title: 'Work, Energy & Power Unit Conversions',
      headers: ['Quantity', 'SI Unit', 'Common Multiple', 'Conversion'],
      rows: [
        ['Work / Energy', 'Joule (J)', 'Kilojoule (kJ)', '1 kJ = 1,000 J'],
        ['Power', 'Watt (W)', 'Kilowatt (kW)', '1 kW = 1,000 W'],
        ['Distance', 'Metre (m)', 'Centimetre (cm)', '1 m = 100 cm'],
        ['Time', 'Second (s)', 'Minute (min)', '1 min = 60 s'],
      ],
    },
    diagram: {
      title: 'Work & Power Formula Triangles',
      ascii:
`      /\\              /\\
     / W\\            / W\\
    /----\\          /----\\
   / F × d\\        / P × t\\
  +--------+      +--------+`,
      description: 'Cover the unknown symbol to read the right equation immediately: W = F × d, F = W / d, d = W / F; and W = P × t, P = W / t, t = W / P.',
    },
    workedExamples: [
      {
        problem: 'A gardener pushes a wheelbarrow with a force of 120 N over a distance of 15 m. Calculate the work done.',
        steps: [
          'Formula: W = F × d.',
          'Substitute: W = 120 N × 15 m = 1,800 J.',
        ],
        answer: '1,800 J (1.8 kJ).',
      },
      {
        problem: 'A 40 kg student climbs a vertical ladder 5 m tall in 10 s (take g = 10 N/kg). Find (a) work done and (b) power developed.',
        steps: [
          'Weight F = m × g = 40 × 10 = 400 N.',
          '(a) W = 400 N × 5 m = 2,000 J.',
          '(b) P = W / t = 2,000 / 10 = 200 W.',
        ],
        answer: '(a) 2,000 J; (b) 200 W.',
      },
      {
        problem: 'How long does a 500 W electric motor take to perform 15,000 J of work?',
        steps: [
          'Rearrange P = W / t to t = W / P.',
          'Substitute: t = 15,000 / 500 = 30 s.',
        ],
        answer: '30 s.',
      },
    ],
    keyPoints: [
      'W = F × d (lifting vertically: W = mgh).',
      'P = W / t; 1 W = 1 J/s; 1 kW = 1,000 W.',
      'Convert g → kg, cm → m, and min → s BEFORE calculating.',
      'No displacement (d = 0) means zero mechanical work.',
    ],
    topicSummary: 'Work multiplies force by distance moved along the force, while power divides work by time taken. Mastering SI units and formula rearrangements solves lifting, pushing, and machine-rating problems accurately.',
    practiceQuestions: [
      { question: 'Write the equations for work done and power, and state their SI units.', answer: 'Work W = F × d (joule, J); Power P = W / t (watt, W).' },
      { question: 'A child pulls a toy wagon with 35 N across 8 m. Calculate the work done.', answer: 'W = 35 × 8 = 280 J.' },
      { question: 'A labourer carries a 25 kg bag of cement up 4 m in 20 s (g = 10 N/kg). Find the work done and power.', answer: 'W = 25 × 10 × 4 = 1,000 J. P = 1,000 / 20 = 50 W.' },
      { question: 'Why is zero mechanical work done when holding a heavy suitcase completely still?', answer: 'Because the distance moved is zero (d = 0), so W = F × 0 = 0 J.' },
      { question: 'Convert 2.4 kW into watts and 3 minutes into seconds.', answer: '2.4 kW = 2,400 W; 3 minutes = 180 s.' },
      { question: 'A 1,000 W pump runs for 2 minutes. How much total energy does it transfer?', answer: 't = 2 × 60 = 120 s; E = P × t = 1,000 × 120 = 120,000 J (120 kJ).' },
    ],
  },
  {
    id: 'jss2-basic-science-t2-s2',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'basic-science',
    order: 4,
    title: 'Kinetic & Potential Energy Shifts',
    summary: 'Compute KE and PE, trace energy transformations in pendulums, dams, and roller coasters, and apply conservation of energy.',
    readMinutes: 11,
    notes: [
      'Kinetic energy (KE) is motion energy: KE = ½mv².',
      'Gravitational potential energy (PE) is height-based stored energy: PE = mgh.',
      'Law of Conservation of Energy: energy cannot be created or destroyed, only changed from one form to another.',
      'In a swinging pendulum: top of swing = max PE / zero KE; lowest middle point = max KE / min PE.',
      'Hydroelectric dams (like Kainji Dam) convert gravitational PE → KE of falling water → electrical energy.',
    ],
    introduction:
      'Pull back a playground swing and let go: it slows to a silent pause at each high peak, then zooms fastest straight through the bottom! Nothing adds or removes magic energy—the swing simply trades stored height energy (PE) back and forth for motion energy (KE) on every single sweep.',
    definitions: [
      { term: 'Kinetic Energy (KE)', meaning: 'Energy possessed by any moving object due to its mass and speed (KE = ½mv²).' },
      { term: 'Potential Energy (PE)', meaning: 'Stored energy possessed by a body due to its elevated position (mgh) or elastic deformation.' },
      { term: 'Mechanical Energy', meaning: 'The combined sum of potential energy and kinetic energy of a body (PE + KE).' },
      { term: 'Energy Transformation', meaning: 'The change of energy from one form (e.g., chemical, gravitational) into another (e.g., kinetic, light, heat).' },
    ],
    formulas: [
      { label: 'Potential energy', expression: 'PE = m × g × h', notes: 'm in kg, g ≈ 10 N/kg, h in m.' },
      { label: 'Kinetic energy', expression: 'KE = ½ × m × v²', notes: 'Square ONLY the velocity v!' },
      { label: 'Ideal fall conversion', expression: 'PE_top = KE_bottom  ⇒  mgh = ½mv²', notes: 'When air drag is ignored, total mechanical energy stays constant.' },
    ],
    sections: [
      {
        heading: 'Energy Shifts in Swings, Mangoes & Dams',
        paragraphs: [
          'At the highest point of a pendulum swing, the bob pauses briefly (v = 0 ⇒ KE = 0) while sitting at maximum height (maximum PE). As it drops through the lowest point, height hits minimum (PE = 0) and speed peaks (maximum KE). Air resistance slowly turns small bits into heat until the swing finally stops.',
          'At Kainji Dam on the River Niger, stored reservoir water has huge gravitational PE. When gates open, water rushes down tunnels (KE), spinning turbines connected to generators that supply clean electrical energy across Nigeria.'
        ],
      },
      {
        heading: 'Everyday Energy Conversion Chains',
        paragraphs: [
          'Energy never vanishes—it changes costumes! A burning torch battery runs chemical → electrical → light + heat. A petrol generator runs chemical → heat → kinetic → electrical. Eating yam and running a race converts chemical energy in food → kinetic energy + body heat.'
        ],
      },
    ],
    typesList: [
      { name: 'Gravitational PE', description: 'Stored by raising an object above the ground.', example: 'Coconut hanging high on a palm tree; dam water' },
      { name: 'Elastic PE', description: 'Stored by stretching or compressing a spring/band.', example: 'Pulled catapult rubber band; wound clock spring' },
      { name: 'Kinetic Energy', description: 'Energy carried by moving mass.', example: 'Kicked football, rushing river, speeding train' },
      { name: 'Wasted Heat/Sound', description: 'Friction turns small amounts of mechanical energy into heat/sound.', example: 'Warm bicycle brakes after stopping' },
    ],
    characteristics: [
      'KE rises fourfold when speed doubles (proportional to v²).',
      'PE rises linearly with height h and mass m.',
      'Total energy before = total energy after every conversion.',
      'In real life, friction drains some mechanical energy into heat and sound.',
      'Both KE and PE are measured in joules (J).',
    ],
    advantages: [
      'Lets engineers harness falling water and wind cleanly for electricity.',
      'Explains vehicle stopping distances (doubling speed quadruples braking energy!).',
    ],
    disadvantages: [
      'Unintended heat loss lowers machine efficiency below 100%.',
      'High-speed driving carries dangerously high kinetic energy during crashes.',
    ],
    table: {
      title: 'Common Devices & Energy Transformations',
      headers: ['Device / Event', 'Input Energy', 'Useful Output Energy'],
      rows: [
        ['Hydroelectric dam', 'Gravitational PE of water', 'Kinetic → Electrical energy'],
        ['Solar panel', 'Light energy (Sun)', 'Electrical energy'],
        ['Electric fan', 'Electrical energy', 'Kinetic energy (moving air)'],
        ['Catapult launching stone', 'Elastic PE', 'Kinetic energy of stone'],
        ['Candle / Kerosene lamp', 'Chemical energy', 'Light + Heat energy'],
      ],
    },
    diagram: {
      title: 'Swinging Pendulum Energy Exchange',
      ascii:
`      |                 |                 |
     /                  |                  \\
   (o) Max PE           |                (o) Max PE
   v = 0, KE = 0        |                v = 0, KE = 0
                        v
                       (o) Lowest point: Min PE, Max KE!`,
      description: 'At both high ends, kinetic energy is zero and potential energy peaks; at the bottom centre, potential energy hits minimum and kinetic energy reaches maximum.',
    },
    workedExamples: [
      {
        problem: 'Calculate the gravitational PE of a 5 kg book placed on a shelf 2.4 m above the floor (g = 10 N/kg).',
        steps: [
          'Formula: PE = m × g × h.',
          'Substitute: PE = 5 × 10 × 2.4 = 120 J.',
        ],
        answer: '120 J.',
      },
      {
        problem: 'Find the kinetic energy of a 3 kg stone thrown at 4 m/s.',
        steps: [
          'Formula: KE = ½ × m × v².',
          'Substitute: KE = 0.5 × 3 × 4² = 1.5 × 16 = 24 J.',
        ],
        answer: '24 J.',
      },
      {
        problem: 'A 1 kg ball drops from a 5 m balcony (g = 10 N/kg). Ignoring air drag, find its speed just before hitting the ground.',
        steps: [
          'Top PE = mgh = 1 × 10 × 5 = 50 J.',
          'Bottom KE = 50 J ⇒ ½ × 1 × v² = 50 ⇒ v² = 100.',
          'Take square root: v = √100 = 10 m/s.',
        ],
        answer: '10 m/s.',
      },
    ],
    keyPoints: [
      'PE = mgh; KE = ½mv² (square v only!).',
      'Conservation: energy changes form, total stays constant.',
      'Pendulum ends = max PE; pendulum middle = max KE.',
      'Doubling vehicle speed multiplies its crash KE by 4!',
    ],
    topicSummary: 'Potential energy (position) and kinetic energy (motion) continually swap roles in pendulums, falling objects, and hydroelectric dams—always obeying the law of conservation of energy.',
    practiceQuestions: [
      { question: 'Define kinetic energy and potential energy.', answer: 'Kinetic energy is energy due to motion (½mv²); potential energy is stored energy due to position or elastic stretch (mgh).' },
      { question: 'Calculate the PE of a 4 kg mango 6 m up a tree (g = 10 N/kg).', answer: 'PE = 4 × 10 × 6 = 240 J.' },
      { question: 'Find the KE of a 10 kg bicycle moving at 3 m/s.', answer: 'KE = ½ × 10 × 3² = 5 × 9 = 45 J.' },
      { question: 'State the energy transformation sequence in a hydroelectric power station like Kainji Dam.', answer: 'Gravitational potential energy → kinetic energy of falling/spinning water → electrical energy.' },
      { question: 'Where in its swing does a simple pendulum have maximum kinetic energy?', answer: 'At its lowest (central equilibrium) point.' },
      { question: 'Why does a real swinging pendulum eventually come to rest?', answer: 'Air resistance and pivot friction gradually convert its mechanical energy into thermal (heat) energy.' },
    ],
  },
  {
    id: 'jss2-basic-science-t2-s3',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'basic-science',
    order: 5,
    title: 'Kinetic Theory of Matter',
    summary: 'Explain particle arrangement and motion in solids, liquids, and gases, and connect temperature to evaporation, diffusion, and state changes.',
    readMinutes: 11,
    notes: [
      'Kinetic theory states all matter is made of tiny invisible particles in constant random motion.',
      'Heating adds kinetic energy so particles vibrate/move faster and spread further apart.',
      'Solids: fixed shape & volume, tightly packed, vibrate in place. Liquids: fixed volume, flow to fit container. Gases: no fixed shape or volume, far apart, easily compressed.',
      'Changes of state: melting, freezing, boiling/evaporation, condensation, and sublimation (solid ↔ gas directly, e.g., camphor/iodine).',
      'Diffusion (spreading of perfume/cooking aroma) proves gas and liquid particles move continuously.',
    ],
    introduction:
      'Open a bottle of perfume in one corner of a classroom and within a minute everyone at the back smells it! Invisible particles are constantly buzzing, bouncing, and sliding around us. The kinetic theory explains why ice is hard, water flows, and air compresses cleanly inside a bicycle pump.',
    definitions: [
      { term: 'Kinetic Theory of Matter', meaning: 'Scientific model explaining that matter consists of tiny particles in constant motion whose speed increases with temperature.' },
      { term: 'Diffusion', meaning: 'The net movement of particles from a region of higher concentration to a region of lower concentration without stirring.' },
      { term: 'Sublimation', meaning: 'Direct change of state from solid to gas (or gas back to solid) without passing through the liquid state.' },
      { term: 'Brownian Motion', meaning: 'Irregular zig-zag movement of visible smoke or pollen specks knocked by invisible fast-moving air/water molecules.' },
      { term: 'Condensation', meaning: 'Change of state from gas/vapour into liquid when cooled.' },
    ],
    formulas: [
      { label: 'State-change ladder', expression: 'Solid  ⇄(melt/freeze)⇄  Liquid  ⇄(boil/condense)⇄  Gas', notes: 'Adding heat moves right; removing heat moves left.' },
    ],
    sections: [
      {
        heading: 'How Particles Behave in the Three States',
        paragraphs: [
          'In solids, strong attractive forces lock particles closely in neat rows so they can only vibrate around fixed positions—explaining why solids keep their rigid shape and resist squashing. In liquids, forces are weaker: particles stay close but slide smoothly past one another, letting water pour and fill any glass.',
          'In gases, forces are practically zero and particles zoom rapidly with huge empty spaces between them—explaining why gases spread out to fill an entire room and compress easily inside gas cylinders.'
        ],
      },
      {
        heading: 'Evidence for Constant Particle Motion',
        paragraphs: [
          'Diffusion proves particles move on their own: potassium permanganate crystals slowly dye an entire beaker of still water purple, and cooking jollof rice scents an entire street. Brownian motion watched through a microscope shows smoke specks jittering erratically as invisible air molecules slam into them from every side.'
        ],
      },
    ],
    typesList: [
      { name: 'Solid', description: 'Tightly packed regular lattice; vibrates in place; fixed shape & volume.', example: 'Ice, iron bar, stone, table salt' },
      { name: 'Liquid', description: 'Close but disordered; particles slide freely; takes container shape.', example: 'Water, palm oil, kerosene, milk' },
      { name: 'Gas', description: 'Widely spaced; fast random zips; compressible; fills any container.', example: 'Air, steam, oxygen, cooking gas (LPG)' },
      { name: 'Subliming Solids', description: 'Skip the liquid phase completely on gentle heating.', example: 'Camphor (mothballs), iodine crystals, dry ice (CO₂)' },
    ],
    characteristics: [
      'Higher temperature always increases average particle kinetic energy (speed).',
      'Only gases compress easily because only gases have wide empty gaps between particles.',
      'Particle size and mass never change during melting, boiling, or freezing—only spacing and motion change.',
      'Diffusion happens fastest in gases, slower in liquids, and virtually not at all in solids.',
      'Sublimation turns camphor straight into protective vapour.',
    ],
    advantages: [
      'Explains gas pressure inside car tyres, aerosol sprays, and LPG cylinders.',
      'Connects temperature, evaporation, diffusion, and thermal expansion under one simple picture.',
    ],
    disadvantages: [
      'Tiny particles cannot be seen directly by eye, requiring indirect evidence (diffusion, Brownian motion).',
      'Overheating sealed gas cylinders skyrockets particle collisions and causes dangerous explosions.',
    ],
    table: {
      title: 'Comparing Solids, Liquids, and Gases',
      headers: ['Property', 'Solid', 'Liquid', 'Gas'],
      rows: [
        ['Particle spacing', 'Very close, regular', 'Close, irregular', 'Very far apart'],
        ['Motion', 'Vibrate in fixed spots', 'Slide past each other', 'Fast random motion'],
        ['Shape & Volume', 'Fixed shape & volume', 'Takes container shape, fixed volume', 'No fixed shape or volume'],
        ['Compressibility', 'Virtually incompressible', 'Virtually incompressible', 'Easily compressed'],
      ],
    },
    diagram: {
      title: 'Particle Arrangement in the Three States',
      ascii:
`   SOLID              LIQUID               GAS
  [•••••]            [• •  •]            [•      •]
  [•••••]            [ • •• ]            [   •    ]
  [•••••]            [•• • •]            [•     • ]
  Fixed rows         Sliding close       Wide random`,
      description: 'Heating weakens particle attractions and widens spacing: tight vibrating solids loosen into flowing liquids and finally spread into fast-moving compressible gases.',
    },
    workedExamples: [
      {
        problem: 'Explain using kinetic theory why air can be pumped tightly into a bicycle tyre, whereas water cannot be squashed much.',
        steps: [
          'Gas particles have huge empty spaces between them, so pushing them closer compresses air easily.',
          'Liquid water particles already touch closely, leaving almost no empty space to squeeze.',
        ],
        answer: 'Gas molecules sit far apart with large spaces that compress easily; liquid particles are already closely packed.',
      },
      {
        problem: 'Why do camphor mothballs placed inside a wardrobe gradually vanish without leaving any wet puddle?',
        steps: [
          'Camphor undergoes sublimation—solid turns directly into gas vapour without melting into liquid.',
          'The vapour then diffuses throughout the wardrobe.',
        ],
        answer: 'Camphor sublimes directly from solid to gas, leaving no liquid behind.',
      },
      {
        problem: 'Predict what happens to the speed of smoke specks under a microscope if the air around them is warmed.',
        steps: [
          'Higher temperature raises the kinetic energy of invisible air molecules.',
          'Faster air molecules collide more violently and frequently with the smoke specks.',
        ],
        answer: 'The smoke specks jitter faster and more energetically due to harder collisions with warmed air molecules.',
      },
    ],
    keyPoints: [
      'All matter consists of tiny moving particles; hotter = faster motion.',
      'Solids vibrate, liquids slide, gases fly far apart randomly.',
      'Gases compress easily; solids and liquids do not.',
      'Diffusion and Brownian motion directly prove kinetic theory.',
    ],
    topicSummary: 'The kinetic theory explains solids, liquids, gases, state changes, diffusion, and gas compression through the spacing, attraction, and constant temperature-driven motion of invisible particles.',
    practiceQuestions: [
      { question: 'State the three core ideas of the kinetic theory of matter.', answer: 'Matter is made of tiny particles, the particles are in constant random motion, and increasing temperature increases their speed (kinetic energy).' },
      { question: 'Explain why solids have a fixed shape while liquids take the shape of their container.', answer: 'Solid particles are strongly attracted and locked vibrating in fixed positions; liquid particles have weaker forces and slide past one another.' },
      { question: 'Define diffusion and give one everyday example.', answer: 'Spontaneous spreading of particles from high to low concentration. Example: perfume or cooking aroma spreading across a room.' },
      { question: 'What is sublimation? Give two examples of substances that sublime.', answer: 'Direct change from solid to gas without becoming liquid. Examples: camphor (naphthalene) and iodine (or dry ice).' },
      { question: 'Explain why gases are easily compressed while solids are not.', answer: 'Gas particles have vast empty spaces between them, whereas solid particles are already tightly packed touching one another.' },
      { question: 'What causes the erratic zig-zag motion of smoke particles in Brownian motion?', answer: 'Continuous uneven collisions from fast-moving, invisible air molecules.' },
    ],
  },
  {
    id: 'jss2-basic-science-t2-s4',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'basic-science',
    order: 6,
    title: 'Thermal Expansion & Uses',
    summary: 'Apply thermal expansion in everyday Nigerian structures—bridges, rails, sagging wires, thermostats, thermometers, and stuck jar lids.',
    readMinutes: 10,
    notes: [
      'When heated, most solids, liquids, and gases expand because particles vibrate faster and push slightly further apart.',
      'On cooling, materials contract back to their original size.',
      'Gases expand most, liquids moderately, and solids least for equal heating.',
      'Expansion gaps on bridges and steel rail joints stop hot-day buckling.',
      'Bimetallic strips bend toward the slower-expanding metal when heated, automatically switching irons and kettles off.',
    ],
    introduction:
      'Have you noticed the toothed metal expansion joints clicking under car tyres across Lagos bridges, or heard tin roofs pop softly as the afternoon sun fades? Engineers plan carefully for expansion so tropical heat never cracks concrete, snaps cables, or derails trains.',
    definitions: [
      { term: 'Thermal Expansion', meaning: 'Increase in size (length, area, or volume) of a substance when its temperature rises.' },
      { term: 'Contraction', meaning: 'Decrease in size of a substance when cooled.' },
      { term: 'Expansion Joint', meaning: 'An intentional gap built between bridge slabs or rail lengths allowing safe expansion in hot weather.' },
      { term: 'Thermostat', meaning: 'A bimetallic control switch that keeps pressing irons, fridges, or water heaters at a steady temperature.' },
    ],
    formulas: [
      { label: 'Expansion ranking', expression: 'Gases  >  Liquids  >  Solids', notes: 'Equal heat raises gas volume dramatically more than steel.' },
    ],
    sections: [
      {
        heading: 'Harmful Effects & Smart Design Solutions',
        paragraphs: [
          'Without small gaps between railway bars or rollers beneath steel bridges, fierce midday expansion would bend rails sideways and crack bridge supports. Overhead power lines are hung slightly loose in daytime so overnight cooling does not snap them taut.',
          'Pouring boiling water abruptly into thick ordinary glass cracks it because the inner face expands while the outer face stays cool. Thin laboratory Pyrex glass solves this because it barely expands at all.'
        ],
      },
      {
        heading: 'Useful Applications Around the Home',
        paragraphs: [
          'Liquid-in-glass thermometers work because mercury or coloured alcohol expands smoothly up a narrow glass capillary tube. Running warm tap water over a tight metal bottle lid expands the metal faster than the glass neck, loosening it instantly. And bimetallic thermostats inside pressing irons prevent clothes from scorching.'
        ],
      },
    ],
    typesList: [
      { name: 'Solid Expansion', description: 'Small length/area growth; strong bending force if blocked.', example: 'Gaps on steel rails and bridge expansion joints' },
      { name: 'Liquid Expansion', description: 'Noticeable volume rise inside tubes.', example: 'Mercury and alcohol thermometers' },
      { name: 'Gas Expansion', description: 'Largest expansion when warmed.', example: 'Warming a dented ping-pong ball in hot water pops it back round' },
    ],
    characteristics: [
      'Expansion is reversible—cooling returns original length.',
      'Mass stays unchanged when expanded, so density lowers slightly.',
      'Different metals expand at different rates (brass > iron).',
      'Water uniquely expands between 4 °C and 0 °C (anomalous expansion).',
    ],
    advantages: [
      'Enables thermometers, automatic thermostats, fire alarms, and shrink-fitting metal rims onto wheels.',
      'Fixes dented table-tennis balls cleanly using warm water.',
    ],
    disadvantages: [
      'Cracks thick glass cups, buckles rails, and snaps tightly strung cold-weather wires.',
      'Burst water pipes occur when trapped water freezes and expands.',
    ],
    table: {
      title: 'Everyday Uses vs Problems of Thermal Expansion',
      headers: ['Situation', 'Useful or Problem?', 'Engineering Action'],
      rows: [
        ['Steel railway tracks in sun', 'Problem (buckling)', 'Leave small expansion gaps at joints'],
        ['Overhead power lines', 'Problem (snapping when cold)', 'String cables slightly sagging/slack'],
        ['Tight metal jam-jar lid', 'Useful', 'Dip lid briefly in hot water to loosen'],
        ['Electric pressing iron', 'Useful', 'Use bimetallic thermostat to auto-cut heat'],
      ],
    },
    diagram: {
      title: 'Expansion Joint Between Two Rail Ends',
      ascii:
`   Cool morning:  [===== Rail A =====]  gap  [===== Rail B =====]
   Hot afternoon: [====== Rail A ======]|[====== Rail B ======]
                        (expands cleanly into gap — NO buckle!)`,
      description: 'Leaving a small air gap between steel bars lets them grow longer safely during hot afternoons without pushing sideways and bending the track.',
    },
    workedExamples: [
      {
        problem: 'Explain how soaking a dented plastic table-tennis ball in hot water pops the dent out smoothly.',
        steps: [
          'Heat passes into the trapped air inside the sealed ball.',
          'Air (a gas) expands strongly when heated.',
          'Increased internal pressure pushes the soft plastic dent right back out.',
        ],
        answer: 'Trapped air inside the ball expands strongly when warmed and pushes the dent outward.',
      },
      {
        problem: 'Why do car tyre pressure warnings recommend checking pressure when tyres are cold rather than straight after a long highway drive?',
        steps: [
          'Friction on the hot road warms the air trapped inside tyres.',
          'Heated air expands, temporarily raising pressure reading above its true cold baseline.',
        ],
        answer: 'Driving warms and expands tyre air, giving a temporarily inflated pressure reading.',
      },
      {
        problem: 'Why must concrete bridges sit on rollers at one end?',
        steps: [
          'Long concrete spans expand noticeably in tropical midday heat.',
          'Rollers allow smooth lengthwise sliding without cracking supporting pillars.',
        ],
        answer: 'To allow the bridge deck to expand and contract freely without cracking the piers.',
      },
    ],
    keyPoints: [
      'Heating expands matter (gases > liquids > solids); cooling contracts it.',
      'Expansion gaps and slack cables prevent structural damage.',
      'Bimetallic strips, thermometers, and jar-lid loosening use expansion constructively.',
      'Density drops slightly on heating because volume grows while mass stays constant.',
    ],
    topicSummary: 'Thermal expansion lengthens solids, swells liquids, and strongly expands gases. Builders prevent buckling with gaps and rollers, while everyday gadgets put expansion to work in thermometers and automatic thermostats.',
    practiceQuestions: [
      { question: 'Why do particles make a solid expand when it is heated?', answer: 'Heating gives particles extra kinetic energy so they vibrate faster and push slightly farther apart, enlarging the solid.' },
      { question: 'Why are small gaps left between concrete slabs on long bridges and pavements?', answer: 'To provide room for expansion during hot weather so the slabs do not buckle or crack.' },
      { question: 'Name two everyday devices that make useful use of thermal expansion.', answer: 'Liquid-in-glass thermometers and bimetallic thermostats inside pressing irons (or fire alarms).' },
      { question: 'Which state of matter expands the most for the same temperature rise?', answer: 'Gases.' },
      { question: 'Why should overhead telephone wires never be pulled tightly straight in hot weather?', answer: 'Because they contract on cold nights and could snap under high tension.' },
      { question: 'How does hot water help open a stubborn metal lid on a glass bottle?', answer: 'Metal expands faster than glass when warmed, widening the lid slightly so it unscrews easily.' },
    ],
  },
  {
    id: 'jss2-basic-science-t2-s5',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'basic-science',
    order: 7,
    title: 'Heat Transfer & Insulation',
    summary: 'Differentiate conduction, convection, and radiation, explain land and sea breezes, and see how vacuum flasks block all three heat-loss paths.',
    readMinutes: 12,
    notes: [
      'Conduction: heat transfer mainly through solids by direct particle-to-particle collisions (metals are best conductors).',
      'Convection: heat transfer in liquids and gases via rising warm fluid and sinking cool fluid currents (cannot occur in solids).',
      'Radiation: heat transfer via invisible infrared waves—needs NO medium (travels straight through vacuum from the Sun!).',
      'Dull black surfaces absorb and emit radiation best; shiny silver/white surfaces reflect radiation best.',
      'A vacuum flask stops ALL three: vacuum stops conduction/convection; silvered walls stop radiation; plastic lid stops evaporation/convection.',
    ],
    introduction:
      'Leave a metal spoon in hot pepper soup and the handle burns your fingers quickly. Boil a pot of water and swirling currents carry heat from the base to the surface. Step into open sunshine and warmth hits your face instantly across 150 million km of empty space! All three pathways explain heat in daily life.',
    definitions: [
      { term: 'Conduction', meaning: 'Transfer of heat through a material (mostly solids) without bulk movement of the material itself.' },
      { term: 'Convection', meaning: 'Transfer of heat in fluids (liquids and gases) by circulation currents caused by density differences.' },
      { term: 'Radiation', meaning: 'Transfer of heat energy by electromagnetic (infrared) waves that require no material medium.' },
      { term: 'Thermal Insulator', meaning: 'A poor conductor of heat (wood, plastic, foam, wool, trapped air) used to slow unwanted heat flow.' },
      { term: 'Convection Current', meaning: 'A circulating loop in which warm, less dense fluid rises and cooler, denser fluid sinks to replace it.' },
    ],
    formulas: [
      { label: 'Sea breeze vs Land breeze', expression: 'Day: cool air blows SEA → LAND | Night: cool air blows LAND → SEA', notes: 'Warm rising air draws in cooler replacement air along the coast.' },
    ],
    sections: [
      {
        heading: 'Conductors, Insulators & Convection Currents',
        paragraphs: [
          'Metals (copper, aluminium, steel) conduct heat swiftly because free electrons zip energy across the solid. That is why cooking pots have metal bases yet wooden or plastic handles so cooks do not burn their hands.',
          'Warm water and warm air expand, become LESS dense, and rise—while cooler, denser fluid sinks underneath. In coastal Nigeria, sand heats far faster than the ocean by day: warm air rises over land and cool sea breezes rush in from the Atlantic. At night sand cools faster, reversing the cycle into a gentle land breeze.'
        ],
      },
      {
        heading: 'How a Vacuum (Thermos) Flask Keeps Tea Piping Hot',
        paragraphs: [
          'A thermos flask cleverly fights all three heat-transfer paths at once: its double-walled glass vessel has a VACUUM pumped between the walls (no particles ⇒ blocks conduction and convection), shiny SILVERED inner coatings (reflects infrared heat ⇒ blocks radiation), and a tight insulating plastic/cork stopper (blocks evaporation and air currents).'
        ],
      },
    ],
    typesList: [
      { name: 'Conduction', description: 'Direct contact transfer; fastest in metals, blocked by wood/air/vacuum.', example: 'Metal spoon warming inside hot tea' },
      { name: 'Convection', description: 'Circular fluid currents; liquids & gases ONLY.', example: 'AC units mounted high; room heaters mounted low; sea breezes' },
      { name: 'Radiation', description: 'Infrared waves; travels through empty vacuum.', example: 'Warmth from the Sun or glowing charcoal grill' },
    ],
    characteristics: [
      'Conduction needs touching particles (best in metals); convection needs fluid; radiation needs NO medium.',
      'Good insulators (blankets, foam coolers, ceilings) work mainly by trapping pockets of STILL AIR.',
      'Air conditioners are fitted HIGH near ceilings because cold air sinks and cools the whole room.',
      'Black matte surfaces are best absorbers & emitters; white shiny surfaces are best reflectors.',
    ],
    advantages: [
      'Double insulation keeps buildings cool in hot weather and ice boxes frozen during transport.',
      'Radiative silver blankets and light-coloured roofing save electricity in Nigeria’s tropical heat.',
    ],
    disadvantages: [
      'Uninsulated zinc roofs radiate intense heat straight into classrooms below.',
      'Black parked cars grow scorching hot compared to white cars in midday sun.',
    ],
    table: {
      title: 'Conduction vs Convection vs Radiation',
      headers: ['Mode', 'Main Medium', 'Mechanism', 'Key Example'],
      rows: [
        ['Conduction', 'Solids (best in metals)', 'Collisions + free electrons', 'Pot base heating food'],
        ['Convection', 'Liquids & Gases', 'Rising warm / sinking cool currents', 'Land & sea breezes; boiling pot'],
        ['Radiation', 'None needed (vacuum OK)', 'Infrared EM waves', 'Sunlight warming Earth'],
      ],
    },
    diagram: {
      title: 'Daytime Sea Breeze (Convection Loop)',
      ascii:
`         <---- Warm air flows out aloft ----
        ^                                   |
   [Warm air rises]                    [Cool air sinks]
    HOT LAND (Sand)   <-- Sea breeze --  COOL SEA`,
      description: 'By day, land heats faster than seawater, pushing warm low-density air upward while cooler sea air rushes inward to replace it.',
    },
    workedExamples: [
      {
        problem: 'Explain why air conditioners are mounted near the ceiling of a room whereas kettle heating elements sit at the bottom.',
        steps: [
          'AC units release COLD, denser air—mounted high so it sinks down across the room while warm air rises up to be cooled.',
          'Heating elements warm water, making it LESS dense—placed low so warm water rises naturally, heating the whole kettle by convection.',
        ],
        answer: 'Cold air sinks (so AC goes high); hot water rises (so heating elements go low) to drive effective convection currents.',
      },
      {
        problem: 'State the exact part of a vacuum flask that blocks (a) conduction/convection, (b) radiation, and (c) evaporation.',
        steps: [
          'Vacuum gap between double glass walls has no particles ⇒ stops conduction & convection.',
          'Shiny silvered surfaces reflect infrared waves back inside ⇒ stops radiation.',
          'Insulating plastic stopper seals the mouth ⇒ stops evaporation and warm rising air.',
        ],
        answer: '(a) Double-wall vacuum gap; (b) Silvered mirror walls; (c) Tight insulating stopper.',
      },
      {
        problem: 'Why do people living in very hot desert regions wear loose white robes instead of tight black clothes?',
        steps: [
          'White surfaces reflect most incoming solar radiation instead of absorbing it.',
          'Loose fit allows air convection currents around the skin to evaporate sweat easily.',
        ],
        answer: 'White reflects radiant sunlight and loose fabric promotes cooling convection and sweat evaporation.',
      },
    ],
    keyPoints: [
      'Conduction = solids (metals best); Convection = fluids (currents); Radiation = infrared waves (works in vacuum!).',
      'Black matte absorbs/emits best; shiny white/silver reflects best.',
      'Vacuum flask defeats all three modes + evaporation.',
      'Trapped still air is an outstanding everyday heat insulator (wool, foam, roofs).',
    ],
    topicSummary: 'Heat moves by conduction through solids, convection currents in fluids, and infrared radiation even across empty space. Controlling these three mechanisms powers cooking utensils, coastal breezes, energy-saving roofs, and vacuum flasks.',
    practiceQuestions: [
      { question: 'Name the three modes of heat transfer and state which one can travel through a vacuum.', answer: 'Conduction, convection, and radiation. Only radiation can travel through a vacuum.' },
      { question: 'Why are cooking pot bases made of metal while their handles are made of wood or plastic?', answer: 'Metals conduct heat quickly into the food; wood and plastic are insulators that keep the handle cool and safe to grip.' },
      { question: 'Explain briefly why a cooling breeze blows from the sea to the land during a sunny afternoon.', answer: 'Land warms faster than the sea, making air above land rise; cooler, denser air from over the sea rushes inward to replace it.' },
      { question: 'Why is a black water tank hotter in midday sun than a silver-painted tank?', answer: 'Dull black surfaces are strong absorbers of thermal radiation, whereas shiny silver surfaces reflect most sunlight away.' },
      { question: 'How does the vacuum gap inside a thermos flask reduce heat loss?', answer: 'Because a vacuum contains no particles, it prevents heat transfer by both conduction and convection.' },
      { question: 'Why does a woollen blanket or foam cooler keep heat from escaping effectively?', answer: 'Both trap tiny pockets of still air, which is an excellent thermal insulator preventing conduction and convection.' },
    ],
  },
  {
    id: 'jss2-basic-science-t2-s6',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'basic-science',
    order: 8,
    title: 'Simple Machines (MA, VR, Efficiency)',
    summary: 'Master Mechanical Advantage, Velocity Ratio, and Efficiency calculations across levers, pulleys, inclined planes, and wheel-and-axle.',
    readMinutes: 12,
    notes: [
      'A simple machine makes work easier by multiplying force, increasing speed, or changing force direction.',
      'Mechanical Advantage: MA = Load / Effort (no unit).',
      'Velocity Ratio: VR = distance moved by effort / distance moved by load (no unit).',
      'Efficiency: η = (MA / VR) × 100% = (Work output / Work input) × 100%.',
      'Real machines are ALWAYS less than 100% efficient because friction and moving machine parts waste energy as heat.',
    ],
    introduction:
      'One person with a crowbar or pulley block can lift a massive engine block that four strong adults could never budge bare-handed! Machines do not magically create extra energy—instead, they let a smaller effort travel a longer distance to hoist a heavy load effortlessly.',
    definitions: [
      { term: 'Simple Machine', meaning: 'A mechanical device requiring a single applied effort to lift a load or make work more convenient.' },
      { term: 'Mechanical Advantage (MA)', meaning: 'The ratio of Load lifted to Effort applied (MA = L / E). Shows how many times force is multiplied.' },
      { term: 'Velocity Ratio (VR)', meaning: 'The ratio of distance moved by Effort to distance moved by Load (VR = d_E / d_L).' },
      { term: 'Efficiency', meaning: 'The percentage of useful work output compared to total work input ((MA / VR) × 100%).' },
      { term: 'Fulcrum (Pivot)', meaning: 'The fixed turning point about which a lever rotates.' },
    ],
    formulas: [
      { label: 'Mechanical Advantage', expression: 'MA = Load / Effort', notes: 'Pure ratio — units cancel out!' },
      { label: 'Velocity Ratio', expression: 'VR = Effort distance / Load distance', notes: 'For a smooth inclined plane: VR = length / height (1 / sin θ). For pulley system: VR = number of supporting rope strands.' },
      { label: 'Efficiency', expression: 'Efficiency = (MA / VR) × 100%', notes: 'Always < 100% in practical machines due to friction.' },
    ],
    sections: [
      {
        heading: 'The Three Classes of Levers (1–2–3 = F–L–E)',
        paragraphs: [
          'Remember the middle component with the shortcut **1–2–3 = F–L–E**: First-class levers put the Fulcrum in the middle (scissors, crowbar, see-saw). Second-class levers put the Load in the middle (wheelbarrow, nutcracker, bottle opener). Third-class levers put the Effort in the middle (tweezers, broom, fishing rod, human forearm).'
        ],
      },
      {
        heading: 'Why No Real Machine Hits 100% Efficiency',
        paragraphs: [
          'Even the best oiled pulley loses part of its effort energy overcoming axle friction and lifting the weight of its own moving pulley blocks. Those wasted joules turn into heat and sound. Lubricating bearings with oil or grease reduces friction and raises efficiency closer to 100%.'
        ],
      },
    ],
    typesList: [
      { name: 'Lever', description: 'Rigid bar turning about a fulcrum (1st, 2nd, or 3rd class).', example: 'Crowbar, wheelbarrow, scissors, tweezers' },
      { name: 'Pulley System', description: 'Grooved wheel(s) carrying a rope; VR = supporting strands.', example: 'Flagpole hoist, crane hook, well bucket pulley' },
      { name: 'Inclined Plane (Ramp)', description: 'Sloping plank trading longer push distance for smaller effort.', example: 'Loading ramp pushing oil drums onto a lorry' },
      { name: 'Wheel & Axle / Screw / Wedge', description: 'Turns small outer handle rotation into strong inner torque or splitting force.', example: 'Windlass water well, car jack screw, axe blade' },
    ],
    characteristics: [
      'MA, VR, and Efficiency ratio have NO units (efficiency is written in %).',
      'In a perfect frictionless machine, MA = VR and Efficiency = 100%.',
      'Lubrication raises MA and efficiency while VR stays fixed by geometry!',
      'A single fixed pulley has VR = 1 (changes direction downward conveniently).',
      'A ramp cuts effort needed, though total work input never drops below Load × height.',
    ],
    advantages: [
      'Allows small human effort to lift heavy building blocks, vehicles, and water.',
      'Simple geometry rules let workers size ramps and pulley blocks fast.',
    ],
    disadvantages: [
      'Friction wastes input effort as heat and wears down gears and ropes.',
      'Multiplying force always demands pulling the effort rope over a longer distance.',
    ],
    table: {
      title: 'Three Classes of Levers (Memory Trick: F–L–E)',
      headers: ['Class', 'In the Middle', 'Everyday Examples'],
      rows: [
        ['1st Class', 'Fulcrum (F)', 'Scissors, crowbar, pliers, see-saw'],
        ['2nd Class', 'Load (L)', 'Wheelbarrow, nutcracker, bottle opener'],
        ['3rd Class', 'Effort (E)', 'Tweezers, fishing rod, broom, human arm'],
      ],
    },
    diagram: {
      title: 'Inclined Plane & 2-Pulley System',
      ascii:
`   Inclined Plane:                     Fixed + Movable Pulley (VR = 2):
          /|                                     [O] Fixed
        /  | height h                            | | Effort (up/down)
      /  L |   VR = length / h                  [O]--[Load]
    /______|                                 (2 strands support load!)`,
      description: 'A ramp boosts VR by making the effort slide along the longer slope; a pulley block splits the load across supporting rope strands.',
    },
    workedExamples: [
      {
        problem: 'A machine lifts a load of 600 N using an effort of 150 N. If its velocity ratio is 5, calculate (a) MA and (b) efficiency.',
        steps: [
          '(a) MA = Load / Effort = 600 / 150 = 4.',
          '(b) Efficiency = (MA / VR) × 100% = (4 / 5) × 100% = 80%.',
        ],
        answer: '(a) MA = 4; (b) Efficiency = 80%.',
      },
      {
        problem: 'A worker rolls a heavy drum up a 6 m long ramp onto a truck bed 1.5 m high. Find the velocity ratio of the ramp.',
        steps: [
          'VR = effort distance (ramp length) / load distance (vertical height).',
          'VR = 6 m / 1.5 m = 4.',
        ],
        answer: 'VR = 4.',
      },
      {
        problem: 'State two ways to raise the efficiency of a creaking pulley system used on a building site.',
        steps: [
          'Oil/grease the pulley axles to cut sliding friction.',
          'Use lighter pulley wheels and smoother, flexible rope to waste less energy lifting the machine itself.',
        ],
        answer: 'Lubricate the axles to reduce friction and use lighter, smoother moving pulley blocks.',
      },
    ],
    keyPoints: [
      'MA = Load / Effort; VR = Effort distance / Load distance; Efficiency = (MA / VR) × 100%.',
      'Lever classes: 1–2–3 = F–L–E (Fulcrum, Load, Effort in the middle!).',
      'Real efficiency is always < 100% because of friction and machine weight.',
      'Oil/grease raises MA and efficiency without changing VR.',
    ],
    topicSummary: 'Simple machines trade larger effort distance for smaller lifting effort across levers, pulleys, ramps, wheels, and screws. MA, VR, and efficiency measure how strongly and cleanly a machine performs real-world work.',
    practiceQuestions: [
      { question: 'Write the formulas for Mechanical Advantage, Velocity Ratio, and Efficiency.', answer: 'MA = Load / Effort; VR = d_effort / d_load; Efficiency = (MA / VR) × 100%.' },
      { question: 'Identify the lever class of: (a) wheelbarrow, (b) scissors, (c) tweezers.', answer: '(a) 2nd class (Load in middle); (b) 1st class (Fulcrum in middle); (c) 3rd class (Effort in middle).' },
      { question: 'A pulley system with VR = 4 requires 100 N of effort to hoist a 300 N crate. Find MA and efficiency.', answer: 'MA = 300 / 100 = 3. Efficiency = (3 / 4) × 100% = 75%.' },
      { question: 'Why is the efficiency of every practical machine less than 100%?', answer: 'Because part of the input work is wasted overcoming friction and lifting the moving parts of the machine itself.' },
      { question: 'Find the VR of an inclined plane 5 m long lifting drums 1 m vertically.', answer: 'VR = 5 / 1 = 5.' },
      { question: 'What happens to a machine’s VR and efficiency when its bearings are oiled?', answer: 'VR stays unchanged (depends only on geometry), while MA and efficiency increase because friction drops.' },
    ],
  },
  {
    id: 'jss2-basic-science-t2-s7',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'basic-science',
    order: 9,
    title: 'Light: Reflection & Refraction',
    summary: 'Apply the laws of reflection in plane mirrors, draw simple periscope paths, and explain refraction, apparent depth, and lenses.',
    readMinutes: 11,
    notes: [
      'Light travels in straight lines in a uniform medium (rectilinear propagation) — causing sharp shadows and eclipses.',
      'Laws of reflection: angle of incidence i = angle of reflection r (both measured from the normal!).',
      'Plane mirror image: virtual, upright, same size, laterally inverted, and same distance behind mirror as object is in front.',
      'Refraction is bending of light across transparent media (air → water/glass bends toward normal).',
      'Periscopes use two 45° plane mirrors; magnifying glasses and cameras use convex lenses.',
    ],
    introduction:
      'Every morning you check your uniform in a plane mirror, and every afternoon sunlight casts crisp shadows behind trees and buildings. Reflection bounces light cleanly off smooth shiny surfaces, while refraction bends light across water and glass to power eyeglasses, pools, and cameras.',
    definitions: [
      { term: 'Reflection', meaning: 'The bouncing back of light rays when they strike a shiny surface such as a mirror.' },
      { term: 'Refraction', meaning: 'The bending of light rays when passing obliquely between transparent media of different optical densities.' },
      { term: 'Lateral Inversion', meaning: 'Left–right reversal of an image seen inside a plane mirror (e.g., AMBULANCE printed backwards on vans).' },
      { term: 'Virtual Image', meaning: 'An upright image formed behind a mirror where rays appear to diverge; it cannot be projected onto a screen.' },
      { term: 'Angle of Incidence (i)', meaning: 'The angle between the incoming ray and the normal line (NOT the mirror surface!).' },
    ],
    formulas: [
      { label: 'Law of reflection', expression: 'i = r', notes: 'Measured from the perpendicular normal line to the mirror surface.' },
      { label: 'Glancing angle check', expression: 'i = 90° - angle with mirror surface', notes: 'Watch out when questions give the angle to the mirror!' },
    ],
    sections: [
      {
        heading: 'Plane Mirror Images & Periscopes',
        paragraphs: [
          'Stand 2 m in front of a bedroom wall mirror and your reflection appears 2 m BEHIND the glass—making the total distance between you and your image 4 m! The image is always upright, identical in size, virtual (cannot appear on a wall screen), and laterally inverted (your right hand looks like your reflection’s left hand).',
          'A simple periscope aligns two plane mirrors facing each other at 45° inside a bent tube, bouncing light straight over walls or out of submarines.'
        ],
      },
      {
        heading: 'Refraction & Everyday Optical Illusions',
        paragraphs: [
          'When light passes obliquely from air into water or glass, it slows down and bends TOWARD the normal. Coming back out into air, it speeds up and bends AWAY from the normal. That simple shift makes straight spoons look kinked inside tea glasses and makes deep swimming pools appear dangerously shallower than they truly are.'
        ],
      },
    ],
    typesList: [
      { name: 'Regular (Specular) Reflection', description: 'Parallel rays reflect neatly off smooth flat mirrors to form clear images.', example: 'Plane bedroom mirror, calm still lake surface' },
      { name: 'Diffuse Reflection', description: 'Rays scatter in all directions off rough matte surfaces (no mirror image).', example: 'Reading printed words on textbook paper' },
      { name: 'Refraction', description: 'Bending caused by speed shift across transparent materials.', example: 'Apparent depth in pools, eyeglasses, bent-straw illusion' },
    ],
    characteristics: [
      'Angle of incidence always equals angle of reflection (i = r).',
      'Plane mirror image distance behind glass = object distance in front.',
      'Plane mirror images are virtual, upright, same size, and laterally inverted.',
      'Air → glass bends toward normal; glass → air bends away from normal.',
      'Shadows prove light travels in straight lines.',
    ],
    advantages: [
      'Reflection powers car rear-view mirrors, periscopes, dentist mirrors, and solar cookers.',
      'Refraction powers cameras, telescopes, microscopes, and corrective spectacles.',
    ],
    disadvantages: [
      'Confusing the surface angle with the normal angle leads to wrong reflection values.',
      'Apparent depth makes rivers look shallower than their true depth.',
    ],
    table: {
      title: 'Reflection vs Refraction',
      headers: ['Feature', 'Reflection', 'Refraction'],
      rows: [
        ['What happens to light?', 'Bounces back into same medium', 'Crosses into new medium and bends'],
        ['Speed change?', 'No speed change', 'Yes — speed changes across boundary'],
        ['Key rule', 'i = r', 'Air→Glass bends toward normal'],
        ['Everyday tool', 'Plane mirror, periscope', 'Eyeglasses, camera lens, prism'],
      ],
    },
    diagram: {
      title: 'Reflection Law & Apparent Bent-Stick Illusion',
      ascii:
`   Reflection:                   Refraction (air → water):
     Ray in   N   Ray out          \\ Air (faster)
         \\    |    /                \\
        i \\   |   / r                +----- surface
           \\  |  /                   | Water (slower, bends
   ================== Mirror         | toward normal N!)`,
      description: 'At a mirror surface, i equals r on either side of the normal N; entering water obliquely slows light down so it bends closer to the normal.',
    },
    workedExamples: [
      {
        problem: 'A light ray strikes a flat mirror at an angle of 35° to the MIRROR SURFACE. Find (a) angle of incidence i and (b) angle between incoming and reflected rays.',
        steps: [
          'Normal meets mirror at 90°, so i = 90° − 35° = 55°.',
          'By law of reflection, r = i = 55°.',
          '(b) Total angle between incident and reflected rays = 55° + 55° = 110°.',
        ],
        answer: '(a) i = 55°; (b) 110°.',
      },
      {
        problem: 'A girl stands 1.5 m in front of a plane mirror. How far is she from her image? If she walks 0.5 m closer, what is the new distance?',
        steps: [
          'Image sits 1.5 m behind glass ⇒ distance between girl and image = 1.5 + 1.5 = 3.0 m.',
          'Walking 0.5 m closer puts her 1.0 m from the mirror ⇒ new distance = 1.0 + 1.0 = 2.0 m.',
        ],
        answer: 'Initially 3.0 m; after moving closer, 2.0 m.',
      },
      {
        problem: 'Why is the word "AMBULANCE" painted backwards across the front bonnet of emergency vans?',
        steps: [
          'Drivers ahead view the ambulance inside their plane rear-view mirror.',
          'Because plane mirrors laterally invert images, backwards lettering reads normally left-to-right.',
        ],
        answer: 'So drivers ahead see the word reading correctly in their laterally inverting rear-view mirrors.',
      },
    ],
    keyPoints: [
      'Always measure i and r from the NORMAL, not the mirror!',
      'Plane mirror image: virtual, upright, same size, laterally inverted, equal distance.',
      'Air → glass/water bends TOWARD normal; back into air bends AWAY.',
      'Periscopes arrange two flat mirrors at 45°.',
    ],
    topicSummary: 'Reflection bounces light cleanly at equal angles (i = r) to form virtual images and power periscopes, while refraction bends light across transparent boundaries to create apparent depth illusions and working lenses.',
    practiceQuestions: [
      { question: 'State the law of reflection.', answer: 'The incident ray, reflected ray, and normal lie in the same plane, and the angle of incidence equals the angle of reflection (i = r).' },
      { question: 'List four properties of the image formed by a plane mirror.', answer: 'Virtual, upright (erect), same size as the object, laterally inverted, and same distance behind the mirror as the object is in front.' },
      { question: 'A ray strikes a flat mirror at 25° to the mirror surface. What is its angle of reflection?', answer: 'i = 90° − 25° = 65°; therefore r = 65°.' },
      { question: 'Define refraction and explain what happens to a light ray travelling obliquely from air into glass.', answer: 'Refraction is the bending of light across different transparent media. Entering glass from air, light slows down and bends toward the normal.' },
      { question: 'At what angle are the two mirrors set inside a simple periscope?', answer: '45° to the vertical tube (parallel to each other).' },
      { question: 'Why does a clear swimming pool appear shallower than it actually is?', answer: 'Light rays from the pool bottom bend away from the normal as they leave water into air, making the eye trace the bottom higher than its real depth.' },
    ],
  },
];
