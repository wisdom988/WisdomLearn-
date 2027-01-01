import type {LessonTopic} from '../../types';

export const PHY_JSS3_T3_TOPICS: LessonTopic[] = [
  {
    id: 'jss3-physics-t3-s1',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'physics',
    order: 1,
    title: 'Electric Power, Cost & House Wiring',
    summary:
      'Calculate electrical power (P = IV), energy in kilowatt-hours (kWh), prepaid meter electricity costs, and colour-coded 3-pin house wiring safety.',
    readMinutes: 11,
    notes: [
      'Electric power P = I × V = I²R = V²/R, measured in watts (W).',
      '1 unit of electricity on a Nigerian prepaid meter = 1 kilowatt-hour (1 kWh = 3.6 × 10⁶ J).',
      'Standard 3-pin plug: Live (brown/red), Neutral (blue/black), Earth (green/yellow).',
      'Always wire switches and fuses into the LIVE wire, never the neutral wire.',
    ],
    introduction:
      'Ever wondered why running an electric iron drains your prepaid meter units far faster than ten LED bulbs? Or why a three-pin plug has a green-and-yellow wire? Calculating electric power and kilowatt-hour bills empowers you to save money and protect your family from electric shock.',
    definitions: [
      {term: 'Electric power (P)', meaning: 'Rate at which an appliance converts electrical energy into heat, light, or motion (W = J/s).'},
      {term: 'Kilowatt-hour (kWh)', meaning: 'Energy used by a 1,000 W (1 kW) appliance running for 1 hour (1 unit on meters).'},
      {term: 'Live wire', meaning: 'High-potential supply conductor (220–240 V AC) delivering current to the appliance.'},
      {term: 'Earth wire', meaning: 'Safety path connecting metal appliance casings directly to the ground to prevent shock.'},
    ],
    formulas: [
      {label: 'Electric power forms', expression: 'P = I × V = I²R = V² / R', notes: 'P in watts (W), I in A, V in V, R in Ω.'},
      {label: 'Electrical energy (joules)', expression: 'E = P × t = I × V × t', notes: 't in seconds gives E in joules (J).'},
      {label: 'Meter units (kWh)', expression: 'Units (kWh) = Power (kW) × Time (hours)', notes: 'Cost = kWh × Tariff per kWh.'},
    ],
    sections: [
      {
        heading: 'Three-Pin Plug Wiring & Colour Codes',
        paragraphs: [
          'Modern IEC standard colours replaced older wiring colours—knowing both ensures safety when inspecting plugs and wall sockets.',
        ],
        bullets: [
          'Live (Brown; old Red): connects via the fuse to the right pin. Carries dangerous voltage.',
          'Neutral (Blue; old Black): connects to the left pin. Completes the return circuit near 0 V.',
          'Earth (Green/Yellow stripe; old Green): connects to the top thick pin. Safely diverts fault current to ground so the fuse blows immediately.',
        ],
      },
      {
        heading: 'Safe Home Electrical Habits',
        paragraphs: [
          'Most electrical fires and electrocutions come from overloaded sockets, damaged insulation, wet hands, or bypassed fuses.',
        ],
        bullets: [
          'Never touch switches or plugs with wet hands (water lowers skin resistance sharply).',
          'Do not plug iron, kettle, and freezer into one cheap extension strip (overheating melts insulation).',
          'Wire switches on the LIVE side so an "OFF" lamp socket is completely dead and safe.',
        ],
      },
    ],
    typesList: [
      {name: 'High-Power Heating Loads', description: 'Convert huge current directly into heat (1,000–3,000 W).', example: 'Electric iron, kettle, cooker, water heater'},
      {name: 'Low-Power Efficient Loads', description: 'Deliver light or electronics cleanly (5–60 W).', example: 'LED bulbs, phone chargers, Wi-Fi router'},
    ],
    characteristics: [
      '1 kW = 1,000 W; 1 kWh = 1,000 × 3,600 = 3,600,000 J (3.6 MJ).',
      'Earth pin is longer than live and neutral pins to open socket shutters and earth first.',
      'Parallel ring-main wiring supplies equal 220–240 V to every room outlet.',
      'Correct fuse rating sits slightly ABOVE normal operating current (e.g., 13 A for 10 A load).',
    ],
    advantages: [
      'Knowing kWh lets households cut monthly electricity bills dramatically.',
      'Earthing plus fuses/circuit breakers prevent fatal shocks and house fires.',
    ],
    disadvantages: [
      'Poor-quality counterfeit cables overheat and spark inside walls.',
      'Bypassing blown fuses with thick copper wire removes all fire protection.',
    ],
    table: {
      title: 'Three-Pin Plug Wiring Guide',
      headers: ['Wire', 'Modern Colour (Old)', 'Pin Position', 'Safety Role'],
      rows: [
        ['Live (L)', 'Brown (Red)', 'Right (via fuse)', 'Supplies high voltage (230 V)'],
        ['Neutral (N)', 'Blue (Black)', 'Left', 'Completes return circuit (~0 V)'],
        ['Earth (E)', 'Green/Yellow (Green)', 'Top (longest pin)', 'Safely grounds metal casing faults'],
      ],
    },
    diagram: {
      title: 'Inside a 3-Pin Plug (Back View)',
      ascii:
        '            [ Earth: Green/Yellow ] (top longest pin)\n' +
        '                     |\n' +
        '   [Neutral: Blue]---+---[ Fuse ]---[Live: Brown]\n' +
        '       (left)                           (right)\n' +
        '               === Cable Grip ===',
      description:
        'The fuse guards strictly the live pin on the right, the neutral returns current on the left, and the green/yellow earth protects the top longest pin.',
    },
    workedExamples: [
      {
        problem: 'A 2 kW electric iron runs for 3 hours a day for 5 days. If electricity costs ₦80 per kWh, find the total bill.',
        steps: [
          'Total time = 3 × 5 = 15 hours.',
          'Units used = Power (kW) × time (h) = 2 × 15 = 30 kWh.',
          'Cost = 30 × ₦80 = ₦2,400.',
        ],
        answer: '₦2,400.',
      },
      {
        problem: 'A 2,300 W kettle works on a 230 V supply. Find the current drawn and choose a suitable fuse from 3 A, 5 A, 13 A.',
        steps: [
          'I = P / V = 2,300 ÷ 230 = 10 A.',
          'Choose the next higher standard fuse rating above 10 A.',
        ],
        answer: 'Current = 10 A; use a 13 A fuse.',
      },
      {
        problem: 'How many joules of energy does a 100 W bulb use in 2 minutes?',
        steps: [
          'Convert time: t = 2 × 60 = 120 s.',
          'E = P × t = 100 × 120 = 12,000 J (12 kJ).',
        ],
        answer: '12,000 J (12 kJ).',
      },
    ],
    keyPoints: [
      'P = IV = I²R = V²/R; Units = kW × hours.',
      '1 kWh = 3.6 MJ.',
      'Live = brown (fuse & switch here); Neutral = blue; Earth = green/yellow.',
      'Choose a fuse rated just above normal operating current.',
      'Switch off and unplug irons and cookers immediately after use.',
    ],
    topicSummary:
      'Electrical power (P = IV) determines current draw and fuse sizing, while kWh calculates meter units and electricity costs. Proper colour-coded 3-pin wiring with live-side fuses and reliable earthing prevents electric shock and fire.',
    practiceQuestions: [
      {question: '1. Find the power of a lamp carrying 0.5 A across 240 V.', answer: 'P = I × V = 0.5 × 240 = 120 W.'},
      {question: '2. How many kWh does five 20 W LED bulbs use in 10 hours?', answer: 'Total power = 100 W = 0.1 kW. Energy = 0.1 × 10 = 1.0 kWh.'},
      {question: '3. Which wire must a room light switch and fuse ALWAYS be connected to?', answer: 'The Live wire.'},
      {question: '4. Give the modern insulation colour of the Earth wire.', answer: 'Green and yellow stripes.'},
      {question: '5. Why is the top Earth pin longer than the Live and Neutral pins?', answer: 'So it enters first to open safety shutters and ground the metal casing before live voltage connects.'},
      {question: '6. Convert 1 kWh into joules.', answer: '1,000 W × 3,600 s = 3,600,000 J (3.6 × 10⁶ J).'},
    ],
  },
  {
    id: 'jss3-physics-t3-s2',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'physics',
    order: 2,
    title: 'Magnetic Fields & Fleming’s Rules',
    summary:
      'Map magnetic field lines around magnets and current-carrying wires, build electromagnets, and apply Fleming’s Left- and Right-Hand Rules.',
    readMinutes: 11,
    notes: [
      'Magnetic field lines run from North (N) to South (S) outside a magnet and never cross.',
      'Like poles repel; unlike poles attract.',
      'Fleming’s Left-Hand Rule (motors): Thumb = Motion/Force, First = Field, Second = Current.',
      'Fleming’s Right-Hand Rule (generators): predicts direction of induced current when wire cuts magnetic flux.',
    ],
    introduction:
      'Every ceiling fan, blender, electric bell, water pump, and hydroelectric generator at Kainji Dam works because electricity and magnetism are tightly linked partners. Fleming’s simple hand rules let you predict immediately which way a motor spins or a generator pushes current.',
    definitions: [
      {term: 'Magnetic field', meaning: 'Region around a magnet or current-carrying wire where magnetic forces can be detected.'},
      {term: 'Electromagnet', meaning: 'Temporary strong magnet made by wrapping a coil (solenoid) around a soft iron core.'},
      {term: 'Motor effect', meaning: 'Force experienced by a current-carrying wire placed across a magnetic field.'},
      {term: 'Electromagnetic induction', meaning: 'Producing an induced voltage/current by moving a wire across magnetic field lines.'},
    ],
    formulas: [
      {label: 'Magnetic force on wire', expression: 'F = B × I × L', notes: 'Stronger field (B), current (I), or wire length (L) increases motor force.'},
    ],
    sections: [
      {
        heading: 'Fleming’s Left-Hand vs Right-Hand Rule',
        paragraphs: [
          'Hold thumb, first finger, and second finger strictly at right angles (90°) to each other. Use the letter cue: First = Field (N→S), SeCond = Current (+→−), ThuMb = Motion/Force.',
        ],
        bullets: [
          'LEFT Hand Rule = MOTORS (Electricity IN → Motion OUT).',
          'RIGHT Hand Rule = GENERATORS (Motion IN → Electricity OUT).',
        ],
      },
      {
        heading: 'Strengthening an Electromagnet',
        paragraphs: [
          'Soft iron is preferred over steel for electromagnets because iron magnetises rapidly when switched ON and loses magnetism immediately when switched OFF—ideal for scrapyard cranes, loudspeakers, relays, and doorbells.',
        ],
        bullets: [
          'Increase number of wire turns on the solenoid.',
          'Increase electric current through the coil.',
          'Insert a soft iron core inside the coil.',
        ],
      },
    ],
    typesList: [
      {name: 'Permanent Magnet', description: 'Made of hard steel; retains magnetism long-term.', example: 'Compass needle, fridge magnet'},
      {name: 'Electromagnet', description: 'Soft iron core + coil; switched ON/OFF electrically.', example: 'Electric bell, crane magnet, MRI scanner'},
    ],
    characteristics: [
      'Field lines point N → S outside magnets and crowd densely at poles where force is strongest.',
      'No two magnetic field lines ever intersect.',
      'Earth acts like a giant magnet guiding navigation compasses.',
      'Induced current grows when moving magnets faster or using stronger magnets/more coil turns.',
    ],
    advantages: [
      'Electric motors convert clean electrical power efficiently into motion.',
      'Electromagnets allow lifting and dropping tonnes of scrap iron with one switch.',
    ],
    disadvantages: [
      'Overheating or dropping permanent magnets weakens their alignment.',
      'Strong stray magnetic fields can interfere with older magnetic cards or compasses.',
    ],
    table: {
      title: 'Fleming’s Two Hand Rules Side by Side',
      headers: ['Rule', 'Device Type', 'Energy Conversion', 'Finger Meanings'],
      rows: [
        ['Left-Hand Rule', 'Electric Motor', 'Electrical → Mechanical', 'Thumb=Motion, First=Field, Second=Current'],
        ['Right-Hand Rule', 'Electric Generator', 'Mechanical → Electrical', 'Thumb=Motion, First=Field, Second=Induced Current'],
      ],
    },
    diagram: {
      title: 'Bar Magnet Magnetic Field Pattern',
      ascii:
        '            .------->-------.\n' +
        '          /   .----->----.    \\\n' +
        '        (   [  N       S  ]    )\n' +
        '          \\   `----->----\'    /\n' +
        '            `------->-------\'\n' +
        '     (Arrows run North ===> South outside)',
      description:
        'Lines emerge from North pole, loop smoothly into South pole, pack tightest at the poles, and never cross one another.',
    },
    workedExamples: [
      {
        problem: 'Explain why soft iron (not steel) is chosen as the core of an electric doorbell electromagnet.',
        steps: [
          'A doorbell hammer must strike and release rapidly as current turns ON and OFF.',
          'Soft iron magnetises strongly with current and demagnetises instantly when current stops.',
          'Steel stays permanently magnetised, jamming the hammer stuck.',
        ],
        answer: 'Soft iron loses magnetism quickly when current switches off, allowing repeated ringing.',
      },
      {
        problem: 'State three ways to make an electromagnet lift heavier iron scraps.',
        steps: [
          '1. Increase the current in the coil.',
          '2. Wind more turns of insulated copper wire around the core.',
          '3. Ensure a solid soft iron core sits inside the coil.',
        ],
        answer: 'More turns, higher current, and a soft iron core.',
      },
      {
        problem: 'Which hand rule predicts the spin direction of a ceiling fan motor?',
        steps: [
          'A fan motor takes electricity IN to create motion OUT.',
          'Motors always use Fleming’s Left-Hand Rule.',
        ],
        answer: 'Fleming’s Left-Hand Rule.',
      },
    ],
    keyPoints: [
      'Magnetic lines run N → S outside and never cross.',
      'Left-Hand = Motor; Right-Hand = Generator.',
      'Soft iron makes temporary electromagnets; steel makes permanent magnets.',
      'Faster magnet motion or more turns increases induced voltage.',
      'Thumb = Motion, First = Field, Second = Current.',
    ],
    topicSummary:
      'Electric currents generate magnetic fields that drive motors and relays, while moving conductors through magnetic fields induces electricity in generators. Fleming’s Left- and Right-Hand Rules connect motion, field direction, and current cleanly.',
    practiceQuestions: [
      {question: '1. In which direction do magnetic field lines point outside a bar magnet?', answer: 'From the North (N) pole to the South (S) pole.'},
      {question: '2. State what each finger represents in Fleming’s Left-Hand Rule.', answer: 'Thumb: Motion/Force; First finger: Magnetic Field (N→S); Second finger: Current (+→−).'},
      {question: '3. Give two everyday uses of electromagnets.', answer: 'Electric bells, scrapyard lifting cranes, loudspeakers, or relays.'},
      {question: '4. Why is soft iron preferred over steel in transformers and doorbells?', answer: 'Soft iron magnetises and demagnetises easily with minimal energy loss.'},
      {question: '5. Which rule applies to an electric generator?', answer: 'Fleming’s Right-Hand Rule.'},
      {question: '6. State two ways to increase the induced current from moving a magnet inside a coil.', answer: 'Move the magnet faster, use a stronger magnet, or add more turns to the coil.'},
    ],
  },
  {
    id: 'jss3-physics-t3-s3',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'physics',
    order: 3,
    title: 'Transformers Intro (Vp/Vs = Np/Ns)',
    summary:
      'Understand step-up and step-down transformers, turns-ratio calculations, laminated soft-iron cores, and high-voltage grid transmission.',
    readMinutes: 10,
    notes: [
      'Transformers change AC voltages ONLY—they cannot work with steady DC!',
      'Turns ratio formula: Vp / Vs = Np / Ns.',
      'Step-up transformer: Ns > Np (Vs > Vp). Step-down transformer: Ns < Np (Vs < Vp).',
      'High-voltage transmission lowers current (P = IV), slashing wasted heat loss (I²R) in grid cables.',
    ],
    introduction:
      'Electricity leaves Kainji or Egbin power stations at thousands of volts, travels across tall steel pylons stretching between Nigerian cities, and steps safely down to 230 V inside neighbourhood substations—and down further to 5 V inside your phone charger! Transformers make that entire journey possible.',
    definitions: [
      {term: 'Transformer', meaning: 'An AC device using mutual electromagnetic induction to step alternating voltage up or down.'},
      {term: 'Step-up transformer', meaning: 'Has more secondary turns than primary turns (Ns > Np), raising output voltage.'},
      {term: 'Step-down transformer', meaning: 'Has fewer secondary turns than primary turns (Ns < Np), lowering output voltage.'},
      {term: 'Laminated core', meaning: 'Thin insulated soft-iron sheets stacked together to cut wasteful eddy-current heating.'},
    ],
    formulas: [
      {label: 'Transformer turns ratio', expression: 'Vp / Vs = Np / Ns', notes: 'p = primary (input), s = secondary (output).'},
      {label: 'Ideal power balance', expression: 'Vp × Ip = Vs × Is', notes: 'Assumes 100% efficiency (no heat losses).'},
      {label: 'Efficiency (%)', expression: 'η = (VsIs / VpIp) × 100%', notes: 'Good transformers exceed 95% efficiency.'},
    ],
    sections: [
      {
        heading: 'Why Transformers Need Alternating Current (AC)',
        paragraphs: [
          'A transformer has two separate coils—primary and secondary—wound on one soft-iron core. AC constantly flips direction, creating a changing magnetic field that induces alternating voltage in the secondary coil. Steady DC creates a fixed magnetic field, inducing ZERO secondary voltage.',
        ],
        bullets: [
          'Step-up at power plants: boosts voltage to 132 kV / 330 kV for long-distance transmission.',
          'Step-down near streets and homes: lowers voltage safely to 230 V (and 5–12 V for chargers/TVs).',
        ],
      },
      {
        heading: 'Cutting Energy Losses in Transformers',
        paragraphs: [
          'Real transformers stay nearly 95–99% efficient thanks to smart engineering choices.',
        ],
        bullets: [
          'Thick copper coils: lower electrical resistance (reduces I²R heat).',
          'Laminated soft-iron core: stops circular eddy currents from heating the metal core.',
          'Soft iron (not steel): reduces magnetic hysteresis loss every AC cycle.',
        ],
      },
    ],
    typesList: [
      {name: 'Step-Up Transformer', description: 'Ns > Np; boosts voltage and lowers current.', example: 'National grid power station output'},
      {name: 'Step-Down Transformer', description: 'Ns < Np; lowers voltage and raises current.', example: 'Street pole transformers, phone chargers'},
    ],
    characteristics: [
      'Works strictly on AC supply (never steady DC).',
      'Frequency of output AC equals frequency of input AC (50 Hz in Nigeria).',
      'If voltage steps UP, current steps DOWN proportionally.',
      'No direct wire connection exists between primary and secondary coils (linked magnetically).',
    ],
    advantages: [
      'Dramatically reduces heat losses across long-distance national power lines.',
      'Adapts mains voltage safely for delicate home electronics.',
    ],
    disadvantages: [
      'Cannot transform DC sources like solar panels or car batteries without an inverter.',
      'Poor cooling or overloading causes hum, oil leaks, and burnt coils.',
    ],
    table: {
      title: 'Step-Up vs Step-Down Transformer',
      headers: ['Feature', 'Step-Up', 'Step-Down'],
      rows: [
        ['Turns comparison', 'Ns > Np', 'Ns < Np'],
        ['Voltage comparison', 'Vs > Vp', 'Vs < Vp'],
        ['Current comparison', 'Is < Ip', 'Is > Ip'],
        ['Typical use', 'Power station → Grid lines', 'Substation → Homes / Chargers'],
      ],
    },
    diagram: {
      title: 'Basic Transformer Construction',
      ascii:
        '      +------[ Laminated Soft-Iron Core ]------+\n' +
        '      |                                        |\n' +
        '  Vp  ) Primary (Np)             Secondary (Ns) (  Vs\n' +
        ' (AC) )  turns                      turns       ( (AC)\n' +
        '      +----------------------------------------+',
      description:
        'Alternating current in the primary coil sends changing magnetic flux around the laminated soft-iron ring, inducing AC voltage Vs across the secondary turns.',
    },
    workedExamples: [
      {
        problem: 'A transformer has 500 primary turns and 50 secondary turns. If 240 V AC enters the primary, find the secondary voltage and type of transformer.',
        steps: [
          'Use Vp / Vs = Np / Ns → 240 / Vs = 500 / 50 = 10.',
          'Vs = 240 ÷ 10 = 24 V.',
          'Since Ns < Np (and Vs < Vp), it is a step-down transformer.',
        ],
        answer: '24 V AC (step-down transformer).',
      },
      {
        problem: 'An ideal transformer steps 20 V up to 200 V. If primary current is 5 A, find secondary current.',
        steps: [
          'Vp × Ip = Vs × Is → 20 × 5 = 200 × Is.',
          '100 = 200 × Is → Is = 0.5 A.',
        ],
        answer: '0.5 A.',
      },
      {
        problem: 'Explain why power stations step voltage up to 330 kV before sending electricity hundreds of kilometres.',
        steps: [
          'For fixed power P = VI, raising voltage lowers current sharply.',
          'Heat wasted in transmission lines is P_loss = I²R.',
          'Smaller current cuts wasted heat dramatically, letting thinner cheaper cables carry more power.',
        ],
        answer: 'High voltage reduces current, slashing I²R heat loss in long transmission cables.',
      },
    ],
    keyPoints: [
      'Transformers work on AC only (never steady DC).',
      'Vp / Vs = Np / Ns.',
      'Step-up raises V and drops I; step-down lowers V and raises I.',
      'Laminated soft-iron cores cut eddy-current losses.',
      'Grid transmission uses high voltage to minimise I²R heating.',
    ],
    topicSummary:
      'Transformers alter AC voltage via electromagnetic induction using Vp/Vs = Np/Ns. Step-up units enable low-loss long-distance grid transmission, while step-down units deliver safe voltages to neighbourhoods and everyday chargers.',
    practiceQuestions: [
      {question: '1. Why will a transformer NOT work on a car battery (DC)?', answer: 'Steady DC produces a constant magnetic field rather than a changing one, so no voltage is induced in the secondary coil.'},
      {question: '2. A transformer has Np = 1,000, Ns = 100, and Vp = 230 V. Calculate Vs.', answer: 'Vs = 230 × (100/1,000) = 23 V.'},
      {question: '3. Is the transformer in Q2 step-up or step-down?', answer: 'Step-down (fewer secondary turns, lower output voltage).'},
      {question: '4. Why is the iron core laminated into thin insulated sheets?', answer: 'To reduce wasteful eddy currents and prevent overheating.'},
      {question: '5. State the formula linking ideal input and output power.', answer: 'Vp × Ip = Vs × Is.'},
      {question: '6. Give one practical reason for stepping electricity up to high voltage on national pylons.', answer: 'It lowers current for the same power, sharply cutting I²R heat lost in long overhead cables.'},
    ],
  },
  {
    id: 'jss3-physics-t3-s4',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'physics',
    order: 4,
    title: 'Diodes, Rectifiers & Safety Fuses',
    summary:
      'Learn how diodes act as one-way valves to turn AC into DC (rectification), how LEDs work, and how fuses and circuit breakers protect lives.',
    readMinutes: 10,
    notes: [
      'A diode is a semiconductor component allowing current to flow in ONE direction only.',
      'Forward bias lets current pass easily; reverse bias blocks current.',
      'Rectification converts alternating current (AC) into direct current (DC).',
      'Fuses melt safely during overload; MCB circuit breakers trip magnetically and can be reset.',
    ],
    introduction:
      'Wall sockets supply alternating current (AC) that flips back and forth 50 times a second, yet your smartphone battery and laptop circuit strictly need steady direct current (DC). Tiny electronic valves called diodes handle that conversion silently, while fuses and circuit breakers stand guard against dangerous short circuits.',
    definitions: [
      {term: 'Diode', meaning: 'A two-terminal semiconductor device (p–n junction) that conducts current in only one direction.'},
      {term: 'Rectification', meaning: 'The process of converting alternating current (AC) into direct current (DC) using diodes.'},
      {term: 'LED (Light-Emitting Diode)', meaning: 'A special diode that emits bright visible light efficiently when forward-biased.'},
      {term: 'Fuse', meaning: 'A thin low-melting-point wire designed to melt and break the circuit if excessive current flows.'},
    ],
    formulas: [
      {label: 'Fuse rating check', expression: 'I_normal = P / V', notes: 'Always pick the next standard fuse rating slightly above I_normal.'},
    ],
    sections: [
      {
        heading: 'Forward Bias vs Reverse Bias & Rectification',
        paragraphs: [
          'Think of a diode like a swinging one-way turnstile at a stadium. Connected positive-to-anode (forward bias), current passes cleanly. Reversed (reverse bias), the diode blocks current flow completely.',
          'Placing one diode in an AC circuit chops off the negative half-cycles (half-wave rectification). Connecting four diodes in a bridge circuit flips negative halves upward for smoother full-wave DC—used inside every phone charger adapter.',
        ],
        bullets: [
          'Semiconductor material: silicon or germanium (doped to form p-type and n-type layers).',
          'LED bulbs use far less power and last years longer than filament bulbs.',
        ],
      },
      {
        heading: 'Fuses vs Miniature Circuit Breakers (MCBs)',
        paragraphs: [
          'Short circuits (bare live wire touching neutral or earth) cause huge sudden current spikes that heat cables red-hot inside walls. Both fuses and MCBs break the live circuit automatically before fire starts.',
        ],
        bullets: [
          'Fuse: cheap single-use thin tin-lead wire; must be replaced after blowing.',
          'MCB (Circuit Breaker): modern electromagnetic switch; trips instantly and simply flips back ON after fixing the fault.',
          'RCD / Earth-leakage breaker: cuts power in milliseconds if current leaks through a person.',
        ],
      },
    ],
    typesList: [
      {name: 'Signal / Rectifier Diode', description: 'One-way valve converting AC to DC.', example: 'Phone charger power supply'},
      {name: 'LED', description: 'Emits efficient light when forward-biased.', example: 'Home LED lamps, indicator lights, traffic signals'},
      {name: 'Cartridge Fuse / MCB', description: 'Safety cut-out limiting dangerous current.', example: '3-pin plugs and house distribution boards'},
    ],
    characteristics: [
      'Diode arrow symbol points in the permitted direction of conventional current.',
      'Half-wave rectification passes only half of each AC cycle; bridge (4-diode) uses both halves.',
      'Always pair an LED with a protective series resistor so excess current does not burn it out.',
      'Fuses protect appliances and wiring by failing intentionally first.',
    ],
    advantages: [
      'Diodes enable compact, affordable DC chargers for every modern device.',
      'MCBs reset cleanly in seconds without hunting for spare fuse wire.',
    ],
    disadvantages: [
      'Blown glass fuses require manual replacement with the exact rating.',
      'Half-wave DC pulses fluctuate unless smoothed with a capacitor.',
    ],
    table: {
      title: 'Comparing Fuses and Circuit Breakers (MCBs)',
      headers: ['Feature', 'Fuse', 'Circuit Breaker (MCB)'],
      rows: [
        ['Operating principle', 'Thin wire melts from I²R heat', 'Electromagnet trips switch open'],
        ['After a fault', 'Must be replaced', 'Reset by flipping switch back ON'],
        ['Speed', 'Slightly slower', 'Very fast response'],
        ['Cost', 'Very cheap', 'Higher initial cost, reusable'],
      ],
    },
    diagram: {
      title: 'Diode Symbol & One-Way Flow',
      ascii:
        '   Anode (+) ----|>|---- Cathode (-)    [Forward bias: CONDUCTS]\n' +
        '   (-) ----------|>|---------- (+)      [Reverse bias: BLOCKED]\n' +
        '\n' +
        '   AC input:  ~/~/~   -->  [Diode]  -->  Pulses:  n_n_n  (DC)',
      description:
        'Current flows easily in the direction of the triangle arrow, blocking reverse current so alternating waves become one-way direct pulses.',
    },
    workedExamples: [
      {
        problem: 'Explain what happens to an LED bulb if connected backward across a DC battery.',
        steps: [
          'Reversing polarity puts the LED in reverse bias.',
          'A diode blocks current in reverse bias.',
          'Therefore no current flows and the LED remains off.',
        ],
        answer: 'It blocks current and does not light up.',
      },
      {
        problem: 'A 1,150 W heater runs on 230 V. Which fuse (3 A, 5 A, 13 A) should protect it?',
        steps: [
          'I = P / V = 1,150 ÷ 230 = 5.0 A.',
          'A 5 A fuse could blow during normal startup; choose the next safe rating above 5 A.',
        ],
        answer: '13 A fuse (note: 5 A sits exactly on the load limit).',
      },
      {
        problem: 'Why should you NEVER replace a blown 5 A fuse with a piece of thick nail or heavy copper wire?',
        steps: [
          'Thick wire has very high melting current.',
          'During a short circuit, room wiring overheats and starts an electrical fire before the nail ever melts.',
        ],
        answer: 'It removes overload protection and creates a severe fire and electrocution hazard.',
      },
    ],
    keyPoints: [
      'Diode conducts in forward bias only (triangle points with current).',
      'Rectification converts AC to DC (4 diodes = full-wave bridge).',
      'LEDs save major electricity compared with filament bulbs.',
      'Fuses melt; MCBs trip and reset cleanly.',
      'Always wire safety fuses on the Live side.',
    ],
    topicSummary:
      'Semiconductor diodes act as one-way valves to rectify mains AC into usable DC for phones and electronics. Fuses and resettable circuit breakers interrupt dangerous overload currents on the live wire to prevent electrical fires.',
    practiceQuestions: [
      {question: '1. State the main function of a semiconductor diode.', answer: 'To allow electric current to flow in one direction only.'},
      {question: '2. What is rectification?', answer: 'Converting alternating current (AC) into direct current (DC) using diodes.'},
      {question: '3. How many diodes are used in a full-wave bridge rectifier?', answer: 'Four diodes.'},
      {question: '4. Give two advantages of an MCB over a traditional wire fuse.', answer: 'It trips faster and can be reset easily by switching back ON without replacing wire.'},
      {question: '5. What does LED stand for?', answer: 'Light-Emitting Diode.'},
      {question: '6. State one reason a fuse must sit inside the Live wire.', answer: 'So when it blows, the appliance is completely disconnected from dangerous high voltage.'},
    ],
  },
  {
    id: 'jss3-physics-t3-s5',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'physics',
    order: 5,
    title: 'Atomic & Nuclear Physics Intro',
    summary:
      'Review atomic structure, isotopes, alpha/beta/gamma radioactive emissions, half-life basics, peaceful uses, and radiation safety.',
    readMinutes: 11,
    notes: [
      'An atom has a tiny dense nucleus (protons + neutrons) orbited by negatively charged electrons.',
      'Atomic number (Z) = protons; Mass number (A) = protons + neutrons.',
      'Alpha (α): helium nucleus, heavily ionising, stopped by paper. Beta (β): fast electron, stopped by aluminium. Gamma (γ): EM wave, stopped by thick lead/concrete.',
      'Half-life is the time taken for half of a radioactive sample to decay.',
    ],
    introduction:
      'Inside the tiny nucleus of every atom sits tremendous energy—millions of times stronger than ordinary chemical burning. When unstable nuclei release excess energy spontaneously (radioactivity), doctors harness it to detect tumours and sterilise equipment, archaeologists date ancient artefacts, and engineers enforce strict lead shielding for safety.',
    definitions: [
      {term: 'Isotopes', meaning: 'Atoms of the same element with equal proton number (Z) but different neutron counts (different A).'},
      {term: 'Radioactivity', meaning: 'Spontaneous, random emission of α, β, or γ radiation from unstable atomic nuclei.'},
      {term: 'Half-life (t½)', meaning: 'Time taken for half of the unstable nuclei (or activity) in a sample to decay.'},
      {term: 'Background radiation', meaning: 'Low-level natural radiation present around us from rocks, cosmic rays, and air.'},
    ],
    formulas: [
      {label: 'Nucleon relation', expression: 'A = Z + N', notes: 'Mass number = protons + neutrons.'},
      {label: 'Half-life remaining', expression: 'N_left = N₀ × (½)ⁿ', notes: 'n = total time ÷ half-life.'},
    ],
    sections: [
      {
        heading: 'Comparing Alpha, Beta and Gamma Radiation',
        paragraphs: [
          'Alpha particles are heavy and doubly positive (+2), so they smash into air atoms fiercely (strong ionisation) but stop within a few centimetres of air or a sheet of paper. Gamma rays have no mass or charge, zip straight through human bodies easily, and require thick lead or concrete to block.',
        ],
        bullets: [
          'α (⁴₂He): stopped by paper / skin; strong ioniser; deflected slightly by magnets.',
          'β (⁰₋₁e): stopped by few mm of aluminium; medium ioniser; deflected sharply opposite α.',
          'γ (EM wave): reduced by thick lead/concrete; weak ioniser; undeflected by electric/magnetic fields.',
        ],
      },
      {
        heading: 'Peaceful Uses & Radiation Protection',
        paragraphs: [
          'Used carefully, radioisotopes save lives and strengthen industry.',
        ],
        bullets: [
          'Medicine: Cobalt-60 gamma therapy destroys cancer cells; tracers image thyroid/blood flow.',
          'Industry: beta gauges control paper/sheet thickness; checking hidden pipe welds for cracks.',
          'Archaeology: Carbon-14 dating estimates ages of ancient fossils and wood artefacts.',
          'Safety rules: handle sources with long tongs, minimise exposure time, keep distance, wear film badges, store inside lead-lined boxes.',
        ],
      },
    ],
    typesList: [
      {name: 'Alpha (α)', description: 'Helium nucleus (2 protons, 2 neutrons); charge +2.', example: 'Smoke detectors (Americium-241)'},
      {name: 'Beta (β)', description: 'High-speed electron emitted from nucleus; charge −1.', example: 'Sheet-thickness factory gauges'},
      {name: 'Gamma (γ)', description: 'High-energy electromagnetic wave; zero mass/charge.', example: 'Sterilising syringes & cancer therapy'},
    ],
    characteristics: [
      'Radioactive decay is random and unaffected by heat, pressure, or chemical bonding.',
      'Neutral atom always has equal numbers of protons and electrons.',
      'Protons = +1, Neutrons = 0, Electrons = −1.',
      'Every half-life cuts remaining radioactive sample exactly in two.',
    ],
    advantages: [
      'Treats cancers accurately without invasive surgery.',
      'Sterilises packaged medical gloves and syringes thoroughly.',
      'Dates ancient Nigerian archaeological finds (like Nok terracotta contexts).',
    ],
    disadvantages: [
      'Uncontrolled exposure damages DNA, causes radiation sickness, burns, or cancer.',
      'Nuclear waste stays dangerously radioactive for thousands of years.',
    ],
    table: {
      title: 'Properties of Alpha, Beta, and Gamma Emissions',
      headers: ['Type', 'Nature & Charge', 'Ionising Power', 'Stopped By'],
      rows: [
        ['Alpha (α)', 'Helium nucleus (+2)', 'Strongest', 'Sheet of paper / skin'],
        ['Beta (β)', 'Fast electron (−1)', 'Moderate', 'Thin aluminium sheet (~5 mm)'],
        ['Gamma (γ)', 'EM wave (0)', 'Weakest', 'Thick lead / concrete'],
      ],
    },
    diagram: {
      title: 'Penetrating Power Comparison',
      ascii:
        '  α --->| Paper\n' +
        '  β -------->| Aluminium\n' +
        '  γ -------------------->| Thick Lead / Concrete',
      description:
        'Heavy charged alpha stops at paper, lighter beta penetrates paper but stops at aluminium, and uncharged gamma penetrates deepest until thick lead absorbs it.',
    },
    workedExamples: [
      {
        problem: 'A sample of iodine-131 has a half-life of 8 days. If 80 g starts, how much remains after 24 days?',
        steps: [
          'Number of half-lives n = 24 ÷ 8 = 3.',
          'Halve 3 times: 80 g → 40 g (8 d) → 20 g (16 d) → 10 g (24 d).',
        ],
        answer: '10 g remains.',
      },
      {
        problem: 'Uranium-238 has atomic number 92. How many neutrons sit inside its nucleus?',
        steps: [
          'Neutrons N = A − Z = 238 − 92 = 146.',
        ],
        answer: '146 neutrons.',
      },
      {
        problem: 'Why is a beta emitter (not alpha) used to monitor thin aluminium foil thickness in a factory?',
        steps: [
          'Alpha is totally blocked by paper/foil so zero reading gets through.',
          'Gamma passes straight through unchanged.',
          'Beta passes partially, so tiny thickness shifts change the detected count clearly.',
        ],
        answer: 'Beta penetration changes sensitively with small changes in foil thickness.',
      },
    ],
    keyPoints: [
      'A = protons + neutrons; isotopes share Z but differ in N.',
      'α = paper; β = aluminium; γ = thick lead/concrete.',
      'Radioactive decay is spontaneous and unaffected by temperature.',
      'Half-life halves the remaining amount every equal interval.',
      'Distance, shielding, and short exposure time ensure radiation safety.',
    ],
    topicSummary:
      'Unstable nuclei spontaneously emit alpha, beta, or gamma radiation with distinct penetrating and ionising powers while decaying steadily by half-lives. Strict lead shielding and safe handling allow huge medical, industrial, and dating benefits.',
    practiceQuestions: [
      {question: '1. Define isotopes.', answer: 'Atoms of the same element having the same number of protons (atomic number) but different numbers of neutrons.'},
      {question: '2. Which radiation type is blocked by a single sheet of paper?', answer: 'Alpha (α) radiation.'},
      {question: '3. Which radiation has zero mass and zero charge?', answer: 'Gamma (γ) radiation.'},
      {question: '4. A 100 g source has a half-life of 5 years. How much remains after 10 years?', answer: 'n = 10/5 = 2 half-lives: 100 → 50 → 25 g.'},
      {question: '5. Give two peaceful uses of radioisotopes.', answer: 'Cancer radiotherapy, sterilising medical equipment, smoke detectors, or carbon-14 dating.'},
      {question: '6. State two safety precautions when handling radioactive samples.', answer: 'Use long tongs (distance), wear lead shielding, minimise exposure time, and store inside lead-lined containers.'},
    ],
  },
  {
    id: 'jss3-physics-t3-s6',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'physics',
    order: 6,
    title: 'Solar Panels & Renewable Physics',
    summary:
      'Explore photovoltaic solar panels, inverters, charge controllers, wind, hydro, and biomass renewable energy solutions tailored for Nigeria.',
    readMinutes: 10,
    notes: [
      'Solar photovoltaic (PV) cells convert sunlight directly into direct current (DC) electricity.',
      'A home solar system needs Panels → Charge Controller → Battery → Inverter (DC to 230 V AC).',
      'Renewable sources replenish naturally: solar, hydro, wind, biomass, geothermal.',
      'Efficiency of energy storage and sunlight intensity govern real-world panel output.',
    ],
    introduction:
      'Nigeria enjoys abundant tropical sunshine year-round—making rooftop solar panels an increasingly vital, quiet, smoke-free alternative to noisy petrol generators. Understanding the physics of solar cells, batteries, and inverters shows how sunlight charges phones, powers schools, and lights entire villages.',
    definitions: [
      {term: 'Renewable energy', meaning: 'Energy from natural sources that replenish faster than they are consumed (sun, wind, flowing water).'},
      {term: 'Photovoltaic (PV) effect', meaning: 'Direct generation of electric voltage/current when sunlight knocks electrons loose inside a semiconductor solar cell.'},
      {term: 'Inverter', meaning: 'Electronic device that converts stored DC battery power into household 230 V AC electricity.'},
      {term: 'Charge controller', meaning: 'Protects batteries from overcharging by solar panels or draining too deeply at night.'},
    ],
    formulas: [
      {label: 'Daily solar energy output', expression: 'E = Panel Power (kW) × Peak Sun Hours × Efficiency', notes: 'Nigeria averages ~4.5–6 peak sun hours daily.'},
      {label: 'Solar panel efficiency', expression: 'η = (Electrical Power Out / Sunlight Power In) × 100%', notes: 'Typical silicon panels convert 18–22%.'},
    ],
    sections: [
      {
        heading: 'How a Home Solar System Works',
        paragraphs: [
          'Sunlight carries tiny energy packets (photons). When photons strike silicon layers inside a solar panel, they free electrons to flow as direct current (DC). Because homes need power at night and AC for fans/TVs, three supporting units complete the setup.',
        ],
        bullets: [
          'Solar panels (roof tilted toward sun): convert light → DC electricity.',
          'Charge controller: regulates safe battery charging current.',
          'Deep-cycle battery bank: stores chemical energy for cloudy hours and nighttime.',
          'Inverter: transforms 12/24/48 V DC into 230 V, 50 Hz AC for sockets.',
        ],
      },
      {
        heading: 'Other Key Renewable Sources',
        paragraphs: [
          'Combining multiple renewables strengthens national grid reliability across seasons.',
        ],
        bullets: [
          'Hydroelectric (e.g., Kainji, Jebba, Shiroro dams): gravitational PE of stored water → spinning turbines.',
          'Wind turbines: kinetic energy of moving air spins blades → generators (best in northern/coastal corridors).',
          'Biomass / Biogas: agricultural waste yields clean cooking methane without deforestation.',
        ],
      },
    ],
    typesList: [
      {name: 'Solar PV', description: 'Direct light-to-DC electricity with zero moving parts.', example: 'Rooftop solar kits, streetlamps'},
      {name: 'Hydroelectricity', description: 'Dam water turns giant turbine generators.', example: 'Kainji & Shiroro dams'},
      {name: 'Wind Energy', description: 'Giant blades extract kinetic energy from wind.', example: 'Katsina wind farm'},
    ],
    characteristics: [
      'Zero fuel cost and zero exhaust smoke during operation.',
      'Modular: start small (lighting/laptops) and expand panels later.',
      'Panel angle and cleaning off Harmattan dust maximise daily harvest.',
      'Batteries store DC; inverters change DC → AC (opposite of rectifiers!).',
    ],
    advantages: [
      'Silent, fume-free alternative to noisy petrol/diesel generators.',
      'Cuts carbon emissions and long-term household fuel bills dramatically.',
      'Ideal for rural clinics, boreholes, and remote schools off the main grid.',
    ],
    disadvantages: [
      'Higher upfront purchase cost for panels and lithium/deep-cycle batteries.',
      'Output drops at night, during heavy rain, or under thick Harmattan dust.',
      'Old lead-acid batteries require proper recycling to avoid lead pollution.',
    ],
    table: {
      title: 'Renewable vs Fossil Fuel Generators',
      headers: ['Feature', 'Solar PV System', 'Petrol / Diesel Generator'],
      rows: [
        ['Energy source', 'Free endless sunlight', 'Non-renewable fuel'],
        ['Noise & smoke', 'Silent, zero toxic fumes', 'Loud; releases CO & CO₂'],
        ['Running cost', 'Very low after install', 'Continuous daily fuel & oil cost'],
        ['Night availability', 'Needs battery bank', 'Runs while fuel lasts'],
      ],
    },
    diagram: {
      title: 'Complete Home Solar PV Setup',
      ascii:
        '  [Sunlight] -> [Solar Panel (DC)] -> [Charge Controller] -> [Battery]\n' +
        '                                                                |\n' +
        '                        [Home AC Lights / TV] <--- [Inverter (DC→AC)]',
      description:
        'Panels capture DC electricity, the controller protects battery health, batteries store energy for night use, and the inverter creates standard 230 V AC.',
    },
    workedExamples: [
      {
        problem: 'A solar array of 0.4 kW (400 W) receives 5 peak sun hours daily at 80% system efficiency. Estimate daily energy generated.',
        steps: [
          'E = 0.4 kW × 5 h × 0.80 = 1.6 kWh per day.',
        ],
        answer: '1.6 kWh/day.',
      },
      {
        problem: 'A 100 W solar panel receives 500 W of sunlight power. Calculate its efficiency.',
        steps: [
          'η = (Output ÷ Input) × 100% = (100 ÷ 500) × 100% = 20%.',
        ],
        answer: '20%.',
      },
      {
        problem: 'Why should Harmattan dust be wiped gently off rooftop solar panels regularly?',
        steps: [
          'Dust blocks incoming photons from hitting silicon cells.',
          'Less light cuts generated current and battery charging sharply.',
        ],
        answer: 'Dust blocks sunlight and significantly reduces electrical power output.',
      },
    ],
    keyPoints: [
      'Solar panels output DC; inverters convert DC to 230 V AC.',
      'Charge controllers prevent battery overcharge and deep discharge.',
      'Typical silicon panel efficiency is roughly 18–22%.',
      'Clean panels free of Harmattan dust harvest maximum sunshine.',
      'Hydro, wind, solar, and biogas reduce CO₂ and generator noise.',
    ],
    topicSummary:
      'Renewable physics converts endless natural flows—sunlight, falling water, wind, and biomass—into clean electricity. Solar PV systems link panels, charge controllers, batteries, and inverters to deliver quiet, fume-free power day and night.',
    practiceQuestions: [
      {question: '1. What type of current do solar panels produce directly?', answer: 'Direct current (DC).'},
      {question: '2. State the job of an inverter in a home solar setup.', answer: 'To convert DC electricity from batteries into 230 V AC electricity for normal household appliances.'},
      {question: '3. Give two examples of renewable energy sources used in Nigeria.', answer: 'Solar energy, hydroelectric power (e.g., Kainji Dam), wind, or biomass/biogas.'},
      {question: '4. Find the daily kWh output of a 1 kW solar system receiving 5 sun hours at 75% efficiency.', answer: 'E = 1 × 5 × 0.75 = 3.75 kWh.'},
      {question: '5. State two environmental advantages of solar power over petrol generators.', answer: 'Zero exhaust fumes/CO poisoning risk, silent operation, and zero CO₂ emissions during use.'},
      {question: '6. What does a charge controller protect?', answer: 'It protects the battery bank from overcharging and over-discharging.'},
    ],
  },
  {
    id: 'jss3-physics-t3-s7',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'physics',
    order: 7,
    title: 'BECE Physics Calculations Review',
    summary:
      'Rapid formula drill covering motion, forces, work, machines, heat, optics, sound, electricity, and transformers with unit traps highlighted.',
    readMinutes: 12,
    notes: [
      'Write the formula FIRST, show unit conversions, substitute cleanly, and include SI units on the final line.',
      'Always convert: km/h → m/s (÷ 3.6); cm → m (÷ 100); g → kg (÷ 1,000); min → s (× 60).',
      'Double-check echo factor (/2), power vs energy (W vs J), and series vs parallel formulas.',
      'Keep diagrams neat with arrows and normal lines marked accurately.',
    ],
    introduction:
      'Calculations earn easy, reliable full marks in BECE Physics once every formula sits comfortably at your fingertips. Use this master calculation drill to check your unit conversions, algebra rearrangement, and multi-step speed before sitting your final exam.',
    definitions: [
      {term: 'SI Unit', meaning: 'Standard International unit ensuring equations stay consistent (m, kg, s, N, J, W, Pa, A, V, Ω, Hz).'},
      {term: 'Scalar quantity', meaning: 'Magnitude only (mass, speed, energy, power, temperature).'},
      {term: 'Vector quantity', meaning: 'Both magnitude and direction (weight, force, velocity, acceleration, displacement).'},
    ],
    formulas: [
      {label: 'Mechanics core', expression: 'v=u+at | F=ma | W=Fd | P=W/t | KE=½mv² | PE=mgh', notes: 'All force in N, distance in m, mass in kg.'},
      {label: 'Machines & Fluids', expression: 'MA=L/E | η=(MA/VR)×100% | F=ke | P=hρg', notes: 'Convert cm → m when needed.'},
      {label: 'Thermal & Waves', expression: 'Q=mcΔθ | Q=mL | v=fλ | d=vt/2 | n=sin i/sin r', notes: 'Echo divides round trip by 2!'},
      {label: 'Electricity & AC', expression: 'V=IR | P=IV | Units=kW×h | Vp/Vs=Np/Ns', notes: 'Series adds R; parallel drops R.'},
    ],
    sections: [
      {
        heading: 'Top Five BECE Calculation Traps',
        paragraphs: [
          'Avoid these classic mistakes that cost students easy credit and distinction grades every year.',
        ],
        bullets: [
          'Trap 1: Forgetting to divide by 2 in echo/sonar questions (d = vt/2).',
          'Trap 2: Using stretched length L instead of extension e = L − L₀ in Hooke’s Law.',
          'Trap 3: Putting focal length in centimetres inside P = 1 / f(m).',
          'Trap 4: Leaving minutes instead of seconds inside P = E / t or E = Pt.',
          'Trap 5: Adding parallel resistors directly instead of using 1/R_T = 1/R₁ + 1/R₂.',
        ],
      },
      {
        heading: 'Checking Answers With Units & Logic',
        paragraphs: [
          'Always glance at your answer and ask "does this make sense?" Efficiency must never exceed 100%, parallel resistance must be smaller than the smallest branch, and real depth must exceed apparent depth.',
        ],
      },
    ],
    typesList: [
      {name: 'Unit Conversion Drills', description: 'g→kg, cm→m, min→s, km/h→m/s, W→kW.', example: '500 g = 0.5 kg; 72 km/h = 20 m/s'},
      {name: 'Formula Rearrangement', description: 'Isolating unknown cleanly before numbers.', example: 't = Q / P; a = (v − u)/t'},
    ],
    characteristics: [
      'Show formula → substitution → answer + unit (GUSS method).',
      'Matching units cancel safely in ratios like MA, VR, and Vp/Vs.',
      'g = 10 m/s² (or 10 N/kg) unless exam paper explicitly states 9.8.',
    ],
    advantages: [
      'Systematic unit checks eliminate silly factor-of-1000 errors.',
      'Builds rapid confidence across all three JSS3 terms.',
    ],
    disadvantages: [
      'Memorising formulas without practising rearrangement fails under exam stress.',
    ],
    table: {
      title: 'Essential JSS3 Physics Unit Conversions',
      headers: ['From', 'To', 'Rule'],
      rows: [
        ['Grams (g)', 'Kilograms (kg)', 'Divide by 1,000'],
        ['Centimetres (cm)', 'Metres (m)', 'Divide by 100'],
        ['Minutes (min)', 'Seconds (s)', 'Multiply by 60'],
        ['km/h', 'm/s', 'Divide by 3.6'],
        ['Watts (W)', 'Kilowatts (kW)', 'Divide by 1,000'],
      ],
    },
    diagram: {
      title: 'Four-Step GUSS Problem Method',
      ascii:
        '  [G] Given (list + convert SI) --> [U] Unknown\n' +
        '                                         |\n' +
        '  [S] Solve + Unit  <-- [S] Substitute into Formula',
      description:
        'Writing Given values, Unknown target, chosen Formula, Substitution, and final boxed answer with units earns maximum method marks.',
    },
    workedExamples: [
      {
        problem: 'A 2 kg stone falls 5 m (g = 10 m/s²). Find its KE just before hitting the ground.',
        steps: [
          'By energy conservation, KE gained = PE lost.',
          'PE = mgh = 2 × 10 × 5 = 100 J.',
        ],
        answer: '100 J.',
      },
      {
        problem: 'A sound wave of 500 Hz has wavelength 0.68 m. How far away is a wall if an echo returns in 1.5 s?',
        steps: [
          'Wave speed v = fλ = 500 × 0.68 = 340 m/s.',
          'Echo distance d = (340 × 1.5) / 2 = 255 m.',
        ],
        answer: '255 m.',
      },
      {
        problem: 'Two 4 Ω resistors are in parallel with a 2 Ω resistor in series across a 12 V supply. Find total current.',
        steps: [
          'Parallel pair: (4 × 4)/(4 + 4) = 2 Ω.',
          'Add series resistor: R_T = 2 + 2 = 4 Ω.',
          'Current I = V / R_T = 12 / 4 = 3 A.',
        ],
        answer: '3 A.',
      },
    ],
    keyPoints: [
      'Always convert to SI units before multiplying or dividing.',
      'Never forget /2 in echoes or subtraction of L₀ in Hooke’s Law.',
      'Efficiency is strictly ≤ 100%.',
      '1 kWh = 1 kW × 1 h = 3.6 MJ.',
      'Check if an answer is physically sensible before moving on.',
    ],
    topicSummary:
      'This calculations review brings every major JSS3 Physics formula, conversion factor, and common exam trap into one reference sheet—equipping students to solve numerical BECE questions accurately and swiftly.',
    practiceQuestions: [
      {question: '1. Find the acceleration of a car going from 10 m/s to 26 m/s in 4 s.', answer: 'a = (26 − 10)/4 = 4 m/s².'},
      {question: '2. What is the power of a machine doing 1,800 J of work in 1 minute?', answer: 't = 60 s; P = 1,800 / 60 = 30 W.'},
      {question: '3. Find pressure under a 500 N foot covering 0.25 m².', answer: 'P = 500 / 0.25 = 2,000 Pa.'},
      {question: '4. Find heat needed to warm 0.5 kg water by 40 °C (c = 4,200).', answer: 'Q = 0.5 × 4,200 × 40 = 84,000 J (84 kJ).'},
      {question: '5. A convex lens has focal length 20 cm. Calculate its power in dioptres.', answer: 'f = 0.2 m; P = 1/0.2 = +5.0 D.'},
      {question: '6. A step-up transformer has Np=200, Ns=1,000, Vp=12 V. Find Vs.', answer: 'Vs = 12 × (1,000/200) = 60 V.'},
    ],
  },
  {
    id: 'jss3-physics-t3-s8',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'physics',
    order: 8,
    title: 'BECE Physics Mock Examination',
    summary:
      'Full BECE-style objective and structured theory mock examination spanning mechanics, thermal physics, optics, waves, electricity, and nuclear intro.',
    readMinutes: 14,
    notes: [
      'Attempt every question honestly on paper before checking the marking-scheme answers.',
      'Give exact SI units, ray arrow directions, and complete formula substitutions.',
      'Allocate time evenly: ~1 min per objective item, ~8 min per structured question.',
      'Revisit any missed chapter from Term 1, 2, or 3 straight away.',
    ],
    introduction:
      'Simulate real BECE exam hall conditions with this comprehensive Physics mock paper. It mirrors the exact style, difficulty, and topic weightings of Nigerian junior secondary examinations so you can test accuracy, speed, and presentation thoroughly.',
    definitions: [
      {term: 'Mock paper', meaning: 'Full-syllabus practice test replicating timing, structure, and marking standards of the real exam.'},
      {term: 'Marking scheme', meaning: 'Examiner guide awarding marks for formulas, units, diagrams, and accurate final answers.'},
    ],
    formulas: [
      {label: 'Key mock reminders', expression: 'v=u+at | F=ma | Q=mcΔθ | V=IR | Vp/Vs=Np/Ns', notes: 'Show units on every final answer.'},
    ],
    sections: [
      {
        heading: 'How to Score Full Marks on Theory Questions',
        paragraphs: [
          'Examiners award credit for clarity. Even when stuck on arithmetic, a correct formula and clear diagram can still win half the marks!',
        ],
        bullets: [
          'Draw light-ray arrows from object to mirror/lens and label F, C, and normal lines.',
          'Write units (N, J, W, Pa, Ω, Hz, V, A, kWh) beside every numerical answer.',
          'In "compare" or "state two differences" questions, always contrast matching properties cleanly.',
        ],
      },
      {
        heading: 'Mock Paper Coverage',
        paragraphs: [
          'Covers Term 1 (Motion, Forces, Work/Energy, Machines, Elasticity, Archimedes, Pressure), Term 2 (Heat, Optics, Sound, EM Spectrum, Ohm’s Law), and Term 3 (Wiring, Magnetism, Transformers, Diodes, Nuclear, Solar).',
        ],
      },
    ],
    typesList: [
      {name: 'Part A: Objective', description: 'Rapid concept recall and one-step calculations.', example: 'Identify which wave travels through vacuum.'},
      {name: 'Part B: Theory & Calculations', description: 'Multi-step derivations, circuit problems, explanations.', example: 'Calculate MA, VR, efficiency and explain energy loss.'},
    ],
    characteristics: [
      'Balanced coverage across all 3 terms of JSS3 Physics.',
      'Realistic difficulty matching national/state BECE papers.',
      'Clear worked solutions serve as instant self-tutoring.',
    ],
    advantages: [
      'Exposes timing bottlenecks and weak topics before exam day.',
      'Builds confidence under realistic pressure.',
    ],
    disadvantages: [
      'Checking answers too early removes genuine exam-readiness feedback.',
    ],
    table: {
      title: 'BECE Physics Mock Scoring Guide',
      headers: ['Score', 'Grade Band', 'Action Plan'],
      rows: [
        ['85–100%', 'Distinction (A)', 'Keep sharp with 15-min daily formula quizzes'],
        ['70–84%', 'Credit (B–C)', 'Drill missed calculations & ray diagrams'],
        ['50–69%', 'Pass (D–E)', 'Re-study Term 2 heat/optics & Term 3 electricity'],
        ['<50%', 'Needs Revision', 'Work carefully through every worked example first'],
      ],
    },
    diagram: {
      title: 'Exam Time Management Plan',
      ascii:
        '  [2 min scan] -> [Easy Objectives] -> [Theory + Diagrams] -> [Hard Calcs] -> [5 min unit check]',
      description:
        'Securing confident questions early leaves maximum calm focus for complex multi-step calculations and final unit verification.',
    },
    workedExamples: [
      {
        problem: 'Theory Q1: A 4-pulley block-and-tackle lifts an 800 N engine with a 250 N effort. Calculate (a) MA, (b) VR, (c) Efficiency.',
        steps: [
          '(a) MA = L / E = 800 / 250 = 3.2.',
          '(b) VR = number of pulleys = 4.',
          '(c) η = (MA / VR) × 100% = (3.2 / 4) × 100% = 80%.',
        ],
        answer: 'MA = 3.2, VR = 4, Efficiency = 80%.',
      },
      {
        problem: 'Theory Q2: A 2 kW water heater runs for 2 hours daily for 10 days. At ₦70/kWh, compute the cost.',
        steps: [
          'Total time = 2 × 10 = 20 h.',
          'Energy = 2 kW × 20 h = 40 kWh.',
          'Cost = 40 × ₦70 = ₦2,800.',
        ],
        answer: '₦2,800.',
      },
      {
        problem: 'Theory Q3: State two differences between alpha and gamma radiations.',
        steps: [
          'Alpha is a positively charged helium nucleus (+2) stopped by paper; strong ioniser.',
          'Gamma is an uncharged electromagnetic wave requiring thick lead to stop; weak ioniser.',
        ],
        answer: 'Alpha: massive (+2), strong ioniser, stopped by paper. Gamma: massless EM wave (0), weak ioniser, stopped by thick lead.',
      },
    ],
    keyPoints: [
      'Always write units beside numerical answers.',
      'Check ray-diagram arrows and circuit meter connections.',
      'Never leave an objective question blank—eliminate clearly wrong choices.',
      'Re-check calculations with quick rounding estimates.',
      'Arrive rested and trust your preparation.',
    ],
    topicSummary:
      'This BECE Physics Mock Examination integrates objective items, multi-step calculations, and structured theory across the entire JSS3 syllabus—complete with step-by-step marking answers for final exam readiness.',
    practiceQuestions: [
      {question: '1. [Obj] Which mirror ALWAYS forms a virtual, upright, diminished image? (A) Plane (B) Concave (C) Convex (D) Parabolic', answer: '(C) Convex mirror.'},
      {question: '2. [Obj] Which device converts DC battery power to 230 V AC? (A) Rectifier (B) Inverter (C) Fuse (D) Ammeter', answer: '(B) Inverter.'},
      {question: '3. [Obj] Two 6 Ω resistors in parallel have equivalent resistance of? (A) 12 Ω (B) 6 Ω (C) 3 Ω (D) 2 Ω', answer: '(C) 3 Ω.'},
      {question: '4. [Theory] State Archimedes’ Principle and explain why a hollow steel ship floats.', answer: 'Upthrust equals weight of displaced fluid. A ship’s hollow air-filled hull lowers its average density below seawater, so it displaces its own weight and floats.'},
      {question: '5. [Theory] Why must transformers operate on AC rather than steady DC?', answer: 'Only changing AC current produces a varying magnetic flux needed to induce voltage in the secondary coil.'},
      {question: '6. [Theory] A stone falls from rest for 4 s (g = 10 m/s²). Calculate its final speed and distance fallen.', answer: 'v = gt = 40 m/s; s = ½gt² = ½ × 10 × 16 = 80 m.'},
    ],
  },
];
