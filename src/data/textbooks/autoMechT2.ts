import type { ExtraSubjectTopic } from '../../types';

export const AUTO_MECH_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-auto-mech-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'Second Term',
    order: 9,
    title: 'Internal Combustion Engine Fundamentals & Cycles',
    summary: 'Engine Classification, Four-Stroke Cycle (Otto & Diesel), Two-Stroke Operation, Valve Timing & Engine Terminology (Bore, Stroke, Compression Ratio).',
    readMinutes: 16,
    notes: [],
    introduction:
      'The internal combustion engine is the thermal heart of conventional motor vehicles, converting chemical energy from fuel combustion into mechanical rotational power. Mastering the four-stroke cycle—Intake, Compression, Power, and Exhaust—alongside engine terminology like bore, stroke, and compression ratio unlocks all subsequent mechanical diagnostics.',
    definitions: [
      { term: 'Internal Combustion Engine (ICE)', meaning: 'An engine where fuel is burned inside a combustion chamber with an oxidizer, releasing high-pressure gases to push a piston.' },
      { term: 'Bore', meaning: 'The internal diameter of an engine cylinder wall.' },
      { term: 'Stroke', meaning: 'The linear distance travelled by a piston between Top Dead Center (TDC) and Bottom Dead Center (BDC).' },
      { term: 'Compression Ratio', meaning: 'The ratio of cylinder volume when the piston is at BDC compared to when it is at TDC.' },
      { term: 'TDC and BDC', meaning: 'Top Dead Center (highest piston position) and Bottom Dead Center (lowest piston position).' },
    ],
    formulas: [
      { label: 'Engine Swept Volume (Displacement)', expression: 'Displacement (V) = (π / 4) × Bore² × Stroke × Number of Cylinders', notes: 'Expressed in cubic centimeters (cc) or liters (L).' },
      { label: 'Compression Ratio Formula', expression: 'Compression Ratio (r) = (Swept Volume + Clearance Volume) ÷ Clearance Volume', notes: 'Typical petrol engines range from 9:1 to 12:1.' },
    ],
    sections: [
      {
        heading: 'The Four-Stroke Cycle: Otto (Petrol) vs Diesel',
        paragraphs: [
          'In a four-stroke petrol engine, the piston completes four distinct movements (two full crankshaft revolutions) per power cycle: (1) **Intake Stroke**: Piston descends, drawing in air-fuel mixture through the open inlet valve; (2) **Compression Stroke**: Piston ascends, compressing the mixture while valves close; (3) **Power Stroke**: Spark plug ignites compressed gases, driving the piston down forcefully; (4) **Exhaust Stroke**: Piston ascends, pushing burnt gases out through the open exhaust valve.',
          'Diesel engines operate similarly but compress pure air intensely until air temperature exceeds diesel auto-ignition point, whereupon diesel fuel is injected directly, self-igniting without spark plugs.'
        ]
      },
      {
        heading: 'Engine Terminology: Bore, Stroke and Compression Ratio',
        paragraphs: [
          'Engine geometry dictates performance. A "square" engine has equal bore and stroke, while an "undersquare" engine has a longer stroke for high low-end torque (common in trucks). Compression ratio directly affects thermal efficiency; higher compression extracts more energy from fuel but requires higher octane ratings to prevent destructive pre-ignition (knocking).'
        ]
      }
    ],
    typesList: [
      { name: 'Four-Stroke Petrol (Otto Cycle)', description: 'Spark ignition, air-fuel mixture drawn in intake.', example: 'Standard passenger car engines.' },
      { name: 'Four-Stroke Diesel Cycle', description: 'Compression ignition, air-only intake with direct fuel injection.', example: 'Heavy trucks, diesel SUVs.' },
      { name: 'Two-Stroke Engine', description: 'Completes power cycle in one crankshaft revolution using port scavenging.', example: 'Motorcycles, lawnmowers, marine outboards.' },
    ],
    characteristics: [
      'Four-stroke engines require two complete crankshaft rotations (720°) for every single power stroke per cylinder.',
      'Diesel engines operate at much higher compression ratios (15:1 to 22:1) than petrol engines.',
      'Valve timing ensures valves open and close precisely relative to piston position.',
      'Flywheels store rotational energy during power strokes to smooth out idle rotation between strokes.',
    ],
    advantages: [
      'Four-stroke engines offer superior fuel efficiency, lower emissions, and refined quiet operation.',
      'High compression ratios in diesel engines deliver massive torque for hauling heavy loads.',
      'Reliable lubrication systems separate oil from combustion chambers in four-stroke designs.',
    ],
    disadvantages: [
      'Mechanical complexity with camshafts, timing belts, and multiple valves per cylinder.',
      'Higher manufacturing costs compared to simpler two-stroke or electric motors.',
      'Thermal losses through exhaust and cooling systems limit maximum thermal efficiency.',
    ],
    table: {
      title: 'Four-Stroke Otto Cycle vs Diesel Cycle Comparison',
      headers: ['Feature', 'Petrol (Otto) Engine', 'Diesel Engine'],
      rows: [
        ['Ignition Source', 'Electric Spark Plug', 'Compression Heat (Self-Ignition)'],
        ['Intake Charge', 'Air + Fuel Mixture', 'Air Only'],
        ['Compression Ratio', '9:1 to 12:1', '15:1 to 22:1'],
        ['Fuel Delivery', 'Carburetor or Port/Direct Fuel Injection', 'High-Pressure Diesel Fuel Injector'],
      ],
    },
    diagram: {
      title: 'Four-Stroke Cycle Sequence',
      ascii:
        '  [1. Intake Down] ──► [2. Compression Up] ──► [3. Power Boom!] ──► [4. Exhaust Up]',
      description: 'The sequential piston movements in a 4-stroke internal combustion engine.',
    },
    workedExamples: [
      {
        problem: 'Calculate the swept volume of a single cylinder with a bore of 80 mm (8 cm) and a stroke of 90 mm (9 cm). (Use π ≈ 3.1416)',
        steps: [
          'Convert dimensions to cm: Bore = 8.0 cm, Stroke = 9.0 cm',
          'Formula: V = (π / 4) × Bore² × Stroke',
          'V = (3.1416 / 4) × (8.0)² × 9.0',
          'V = 0.7854 × 64 × 9.0 = 452.39 cc'
        ],
        answer: 'Cylinder displacement is approximately **452.4 cc**.'
      },
      {
        problem: 'Explain why diesel engines do not require spark plugs.',
        steps: [
          'Diesel engines compress pure air at a very high compression ratio (up to 22:1).',
          'High compression heats the air inside the cylinder well beyond the auto-ignition temperature of diesel fuel.',
          'When diesel is injected into this superheated air, it ignites spontaneously.'
        ],
        answer: 'High compression heats air to auto-ignition temperature, causing injected diesel fuel to ignite spontaneously.'
      }
    ],
    keyPoints: [
      'The four-stroke cycle consists of Intake, Compression, Power, and Exhaust strokes.',
      'Petrol engines use spark plugs to ignite air-fuel mixtures; diesel engines rely on heat of compression.',
      'Engine displacement depends on cylinder bore, stroke length, and cylinder count.',
      'Higher compression ratios improve thermal efficiency but demand higher fuel octane ratings.',
    ],
    topicSummary:
      'Internal combustion engines convert chemical energy into mechanical rotation through the four-stroke cycle, distinguishing between spark-ignition petrol and compression-ignition diesel designs.',
    practiceQuestions: [
      { question: 'What are the four strokes of an internal combustion engine in correct order?', answer: 'Intake, Compression, Power, Exhaust.', explanation: 'The repeating sequence of operation.' },
      { question: 'What ignites the fuel in a diesel engine?', answer: 'Heat generated by high compression of air.', explanation: 'Compression ignition.' },
      { question: 'How many crankshaft revolutions occur during one complete 4-stroke cycle?', answer: 'Two full revolutions (720°).', explanation: 'Piston goes up and down twice.' },
      { question: 'What does BDC stand for?', answer: 'Bottom Dead Center.', explanation: 'Lowest downward position of the piston.' },
      { question: 'What is bore in engine terminology?', answer: 'The internal diameter of the cylinder.', explanation: 'Measured across the cylinder bore.' },
      { question: 'Why are diesel compression ratios higher than petrol ratios?', answer: 'To heat compressed air sufficiently to ignite diesel fuel without a spark plug.', explanation: 'Compression ignition requirement.' },
    ],
  },
  {
    id: 'sss-auto-mech-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'Second Term',
    order: 10,
    title: 'Engine Main Components & Construction',
    summary: 'Cylinder Block, Crankcase, Piston & Piston Rings, Connecting Rod, Crankshaft, Flywheel, Cylinder Head & Valve Train Mechanisms.',
    readMinutes: 16,
    notes: [],
    introduction:
      'An engine is an intricate assembly of moving metal components operating under extreme heat, pressure, and friction. Understanding the construction and metallurgy of the cylinder block, pistons, connecting rods, crankshaft, and valve train reveals how reciprocating linear motion is transformed into smooth rotational power.',
    definitions: [
      { term: 'Cylinder Block', meaning: 'The solid metal casting containing the cylinders, cooling jackets, and crankcase housing.' },
      { term: 'Piston', meaning: 'A cylindrical component reciprocating inside the cylinder, transmitting combustion gas pressure down to the connecting rod.' },
      { term: 'Connecting Rod (Con-rod)', meaning: 'The link connecting the piston wrist pin to the crankshaft journal.' },
      { term: 'Crankshaft', meaning: 'The main rotating shaft that converts reciprocating piston movement into rotational torque.' },
      { term: 'Camshaft', meaning: 'A rotating shaft featuring eccentric lobes that open and close engine intake and exhaust valves at precise intervals.' },
    ],
    formulas: [
      { label: 'Piston Speed Calculation', expression: 'Mean Piston Speed = (2 × Stroke × Engine RPM) ÷ 60', notes: 'Expressed in meters per second (m/s).' },
      { label: 'Crankshaft Throw Radius', expression: 'Crank Throw = Stroke ÷ 2', notes: 'Defines the leverage radius converting linear piston thrust into rotation.' },
    ],
    sections: [
      {
        heading: 'Lower Engine Assembly: Block, Pistons, Con-rods & Crankshaft',
        paragraphs: [
          'The cylinder block forms the rigid structural backbone of the engine, typically cast from grey cast iron or lightweight aluminum alloy with cast-iron cylinder liners. Inside each cylinder, an aluminum-alloy piston fitted with compression and oil-control rings slides up and down, sealing combustion gases.',
          'The piston transfers force through a hardened wrist pin to the connecting rod, which drives the offset crank journals of the crankshaft. The heavy steel crankshaft spins on precision main bearings supported by the crankcase, carrying a balanced flywheel that smooths out power delivery.'
        ]
      },
      {
        heading: 'Upper Engine Assembly: Cylinder Head & Valve Trains',
        paragraphs: [
          'Bolted securely atop the cylinder block via a heat-resistant head gasket, the cylinder head houses the combustion chambers, spark/glow plugs, and intake/exhaust valves. Overhead Camshaft (OHC) systems drive valves directly or via rocker arms, ensuring optimal breathing efficiency across varying engine speeds.'
        ]
      }
    ],
    typesList: [
      { name: 'Piston Rings', example: 'Compression rings (gas seal) and oil control rings (scraping excess oil).', description: 'Essential for sealing combustion chambers.' },
      { name: 'Valve Train Configurations', example: 'OHV (Pushrod), SOHC (Single Overhead Cam), DOHC (Dual Overhead Cam).', description: 'Methods of actuating engine valves.' },
      { name: 'Engine Blocks', example: 'Inline, V-type, and Flat (Boxer) cylinder arrangements.', description: 'Geometric layout of cylinders.' },
    ],
    characteristics: [
      'Pistons feature oil control rings to prevent engine lubricating oil from entering combustion chambers.',
      'Crankshaft journals are precision-ground and hardened to withstand immense continuous impact loads.',
      'Cylinder head gaskets must withstand high combustion pressures and extreme thermal cycling.',
      'Timing belts or chains synchronize crankshaft rotation with camshaft rotation precisely.',
    ],
    advantages: [
      'Lightweight aluminum cylinder blocks improve vehicle handling and fuel economy.',
      'DOHC valve trains allow multi-valve designs (4+ valves per cylinder) for superior high-RPM breathing.',
      'Precision main and big-end bearings utilize hydrodynamic oil films to prevent metal-to-metal friction.',
    ],
    disadvantages: [
      'Engine overheating can warp aluminum cylinder heads, blowing head gaskets.',
      'Timing belt failure on interference engines causes valves to collide with pistons, resulting in catastrophic damage.',
      'Complex multi-valve assemblies require strict maintenance and oil change intervals.',
    ],
    table: {
      title: 'Major Engine Components and Their Functions',
      headers: ['Component', 'Material', 'Primary Function'],
      rows: [
        ['Cylinder Block', 'Cast Iron / Aluminum', 'Houses cylinders, cooling passages, and crank bearings'],
        ['Piston', 'Aluminum Alloy', 'Transfers combustion force to connecting rod'],
        ['Crankshaft', 'Forged Alloy Steel', 'Converts reciprocating piston motion to rotation'],
        ['Camshaft', 'Chilled Cast Iron / Steel', 'Controls opening and closing timing of valves'],
      ],
    },
    diagram: {
      title: 'Power Transmission Linkage',
      ascii:
        '  [Piston] ──(Wrist Pin)──► [Connecting Rod] ──(Crank Journal)──► [Crankshaft Rotation]',
      description: 'The mechanical linkage translating linear combustion thrust into rotational torque.',
    },
    workedExamples: [
      {
        problem: 'Calculate the mean piston speed of an engine with a stroke of 88 mm (0.088 m) operating at 3,000 RPM.',
        steps: [
          'Formula: Mean Piston Speed = (2 × Stroke × RPM) ÷ 60',
          'Substitute values: Stroke = 0.088 m, RPM = 3,000',
          'Numerator: 2 × 0.088 × 3,000 = 528',
          'Divide by 60: 528 ÷ 60 = 8.8 m/s'
        ],
        answer: 'Mean piston speed is **8.8 m/s**.'
      },
      {
        problem: 'What is the purpose of piston rings on an automotive piston?',
        steps: [
          'Compression rings seal the gap between piston and cylinder wall, preventing combustion gases from escaping into the crankcase.',
          'Oil control rings scrape excess lubricating oil off cylinder walls, returning it to the sump to prevent smoking and high oil consumption.'
        ],
        answer: 'Piston rings seal high-pressure combustion gases (compression rings) and regulate cylinder wall lubrication (oil rings).'
      }
    ],
    keyPoints: [
      'The cylinder block forms the rigid structural foundation housing pistons, cylinders, and crankshaft.',
      'Pistons transmit linear combustion force through connecting rods to turn the crankshaft.',
      'Camshafts control valve timing, dictating when air-fuel enters and exhaust exits.',
      'Piston rings maintain gas seals and control oil film thickness on cylinder walls.',
    ],
    topicSummary:
      'Engine construction relies on robust metallurgy and precision machining across the cylinder block, pistons, crankshaft, and valve train to convert thermal explosions into reliable mechanical rotation.',
    practiceQuestions: [
      { question: 'What converts linear piston motion into rotational torque?', answer: 'Crankshaft.', explanation: 'Connected via connecting rods.' },
      { question: 'What is the function of piston compression rings?', answer: 'To seal combustion gases and prevent blow-by into the crankcase.', explanation: 'Maintains cylinder pressure.' },
      { question: 'What drives the camshaft in a modern engine?', answer: 'Timing belt or timing chain connected to the crankshaft.', explanation: 'Maintains strict 2:1 crankshaft-to-camshaft gear ratio.' },
      { question: 'What material are most modern automotive pistons made of?', answer: 'Aluminum alloy.', explanation: 'Lightweight with good thermal conductivity.' },
      { question: 'What is the purpose of the cylinder head gasket?', answer: 'To seal the joint between cylinder block and cylinder head, preventing coolant, oil, and gas leaks.', explanation: 'Withstands extreme thermal and pressure loads.' },
      { question: 'What is an interference engine?', answer: 'An engine design where open valves occupy space swept by pistons; timing belt failure causes mechanical collision.', explanation: 'Requires timely belt replacement.' },
    ],
  },
  {
    id: 'sss-auto-mech-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'Second Term',
    order: 11,
    title: 'Valve Train Mechanisms and Timing',
    summary: 'OHV, SOHC, DOHC layouts, Valve Clearances, Hydraulic Lifters, Timing Belts/Chains and Valve Overlap.',
    readMinutes: 15,
    notes: [],
    introduction:
      'The valve train dictates how efficiently an engine breathes. Controlling when intake and exhaust valves open and close relative to piston position requires precise synchronization between crankshaft and camshaft. Mastering valve clearances, timing mechanisms, and overhead cam layouts is essential for engine tuning and repair.',
    definitions: [
      { term: 'Valve Clearance (Lash)', meaning: 'The small mechanical gap between the rocker arm and valve stem to allow for thermal expansion.' },
      { term: 'Valve Overlap', meaning: 'The brief period at the end of the exhaust stroke and start of the intake stroke when both valves are partially open.' },
      { term: 'Hydraulic Lifter (Lash Adjuster)', meaning: 'A self-adjusting component using engine oil pressure to maintain zero valve clearance automatically.' },
      { term: 'Overhead Camshaft (OHC)', meaning: 'A valve train design where the camshaft is mounted directly in the cylinder head above the valves.' },
      { term: 'Interference Engine', meaning: 'An engine design where pistons and valves share combustion chamber space, risking collision if timing fails.' },
    ],
    formulas: [
      { label: 'Crankshaft to Camshaft Gear Ratio', expression: 'Crankshaft Speed = 2 × Camshaft Speed (2:1 Ratio)', notes: 'Camshaft turns at half crankshaft speed in a four-stroke engine.' },
      { label: 'Valve Overlap Duration', expression: 'Overlap = Intake Opening Angle + Exhaust Closing Angle (relative to TDC)', notes: 'Improves high-RPM scavenging efficiency.' },
    ],
    sections: [
      {
        heading: 'Valve Train Layouts: OHV, SOHC and DOHC',
        paragraphs: [
          'Valve train architecture has evolved from Pushrod (OHV) designs where a block-mounted camshaft operates pushrods and rocker arms, to modern Single Overhead Cam (SOHC) and Dual Overhead Cam (DOHC) layouts. DOHC arrangements allow multi-valve configurations (four or five valves per cylinder), optimizing airflow and combustion efficiency at high RPMs.',
          'Precise synchronization is maintained by toothed timing belts, roller chains, or gear trains. Neglecting timing belt replacement intervals on interference engines leads to catastrophic valve-to-piston collisions.'
        ]
      },
      {
        heading: 'Valve Clearance and Hydraulic Lash Adjusters',
        paragraphs: [
          'As engines heat up, metal components expand. Solid mechanical lifters require precise valve clearance (lash) settings using feeler gauges to prevent valves from remaining slightly open when hot, which would burn valve faces and cause compression loss.',
          'Modern engines utilize hydraulic lifters energized by engine oil pressure to take up all mechanical lash automatically, ensuring quiet, maintenance-free operation.'
        ]
      }
    ],
    typesList: [
      { name: 'OHV (Pushrod) Engines', example: 'Traditional American V8s and heavy-duty industrial engines.', description: 'Block-mounted cam with pushrods.' },
      { name: 'SOHC Engines', example: 'Single camshaft operating both intake and exhaust valves per bank.', description: 'Simple overhead cam configuration.' },
      { name: 'DOHC Engines', example: 'Dual cams per cylinder bank (one for intake, one for exhaust).', description: 'High-performance multi-valve engines.' },
    ],
    characteristics: [
      'Camshafts rotate at exactly half the speed of the crankshaft in four-stroke engines.',
      'Hydraulic lifters eliminate manual valve lash adjustments using engine oil pressure.',
      'Interference engines require strict adherence to timing belt replacement intervals.',
      'Valve springs ensure rapid, positive valve closure, preventing valve float at high RPMs.',
    ],
    advantages: [
      'DOHC multi-valve designs allow superior engine breathing and higher power outputs.',
      'Hydraulic lash adjusters provide quiet, zero-maintenance valve train operation.',
      'Overhead cam designs reduce reciprocating mass compared to pushrod rocker linkages.',
    ],
    disadvantages: [
      'Timing belt failure on interference engines results in severe engine damage.',
      'DOHC cylinder heads are wider, taller, and more complex to service than pushrod designs.',
      'Hydraulic lifters can stick or tick if engine oil becomes sludged or aerated.',
    ],
    table: {
      title: 'Valve Train Types and Characteristics',
      headers: ['Type', 'Cam Location', 'Pros', 'Cons'],
      rows: [
        ['OHV (Pushrod)', 'Inside Engine Block', 'Compact engine width, durable', 'Heavy pushrods limit high RPMs'],
        ['SOHC', 'Cylinder Head', 'Fewer moving parts than OHV', 'Limited multi-valve packaging'],
        ['DOHC', 'Cylinder Head', 'Optimal multi-valve breathing', 'Wider head, complex timing drive'],
      ],
    },
    diagram: {
      title: 'Crank-to-Cam Timing Ratio',
      ascii:
        '  [Crankshaft Gear (2 Rotations)] ──(Timing Belt)──► [Camshaft Gear (1 Rotation)]',
      description: 'The 2:1 rotational speed ratio between crankshaft and camshaft.',
    },
    workedExamples: [
      {
        problem: 'An engine crankshaft rotates at 4,000 RPM. What is the rotational speed of its camshaft?',
        steps: [
          'In a four-stroke engine, the camshaft turns at half the speed of the crankshaft (2:1 ratio).',
          'Camshaft RPM = Crankshaft RPM ÷ 2',
          'Calculation: 4,000 ÷ 2 = 2,000 RPM'
        ],
        answer: 'Camshaft rotational speed is **2,000 RPM**.'
      },
      {
        problem: 'What is valve float, and what causes it at high engine RPMs?',
        steps: [
          'Valve float occurs when engine valves fail to close rapidly enough, bouncing off or failing to follow the camshaft profile at high RPM.',
          'It is caused by weak or broken valve springs unable to overcome high reciprocating inertia at elevated speeds.',
          'Conclusion: Results in severe power loss and potential valve-to-piston contact.'
        ],
        answer: 'Valve float is caused by weak valve springs unable to close valves quickly at high RPM.'
      }
    ],
    keyPoints: [
      'Camshafts rotate at half crankshaft speed in four-stroke engines (2:1 ratio).',
      'DOHC designs allow multi-valve layouts for optimal airflow and high-RPM power.',
      'Solid lifters require manual clearance adjustment; hydraulic lifters adjust automatically.',
      'Timing belt failure on interference engines causes catastrophic mechanical damage.',
    ],
    topicSummary:
      'Valve train mechanisms (OHV, SOHC, DOHC) synchronize crankshaft and camshaft rotation to optimize engine breathing and performance.',
    practiceQuestions: [
      { question: 'What is the rotational speed ratio between crankshaft and camshaft in a four-stroke engine?', answer: '2:1 (Crankshaft turns twice as fast as camshaft).', explanation: 'Cam turns once per power cycle.' },
      { question: 'What is valve clearance (lash), and why is it needed on solid lifters?', answer: 'The gap between rocker and valve stem, allowing for thermal expansion when hot.', explanation: 'Prevents valves remaining open.' },
      { question: 'What happens if a timing belt snaps on an interference engine?', answer: 'Valves collide with pistons, causing severe mechanical damage.', explanation: 'Pistons and valves share space.' },
      { question: 'What does DOHC stand for?', answer: 'Dual Overhead Camshaft.', explanation: 'Two cams per cylinder bank.' },
      { question: 'What prevents valve float at high engine RPM?', answer: 'Strong, resilient valve springs.', explanation: 'Ensures positive valve closure.' },
      { question: 'What is valve overlap?', answer: 'The period when both intake and exhaust valves are open simultaneously.', explanation: 'Aids cylinder scavenging.' },
    ],
  },
  {
    id: 'sss-auto-mech-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'Second Term',
    order: 12,
    title: 'Clutch Systems & Manual Transmissions',
    summary: 'Clutch Assembly Components, Operation, Gear Ratios, Synchromesh Units, Manual Transaxles and Drivetrain Torque Multiplication.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Power generated by the engine must be transmitted to the wheels smoothly and selectively. The clutch disconnects the engine from the transmission for seamless gear shifting and stationary idling, while manual transmissions use gear ratios to multiply torque and adjust vehicle speed. Mastering clutches and gearboxes is core to drivetrain mechanics.',
    definitions: [
      { term: 'Clutch', meaning: 'A friction coupling connecting or disconnecting engine crankshaft torque to the transmission input shaft.' },
      { term: 'Flywheel', meaning: 'A heavy rotating steel disc bolted to the crankshaft storing rotational energy and providing a friction surface for the clutch.' },
      { term: 'Clutch Disc (Friction Disc)', meaning: 'A disc faced with high-friction material clamped between flywheel and pressure plate.' },
      { term: 'Gear Ratio', meaning: 'The ratio of rotational speeds between driving and driven gears, determining torque multiplication.' },
      { term: 'Synchromesh', meaning: 'A cone-clutch mechanism synchronizing gear speeds before engagement to prevent gear clashing.' },
    ],
    formulas: [
      { label: 'Gear Ratio Calculation', expression: 'Gear Ratio (GR) = Number of Teeth on Driven Gear ÷ Number of Teeth on Driving Gear', notes: 'Higher ratios multiply torque while reducing output speed.' },
      { label: 'Transmission Speed Output', expression: 'Output RPM = Input RPM ÷ Gear Ratio', notes: 'Overdrive ratios (GR < 1:1) increase output speed.' },
    ],
    sections: [
      {
        heading: 'Clutch System Operation & Components',
        paragraphs: [
          'The manual clutch assembly consists of the flywheel, clutch disc, pressure plate, and release (throw-out) bearing. When the driver depresses the clutch pedal, the release bearing pushes against the pressure plate diaphragm spring, clamping force is released, and engine torque is interrupted.',
          'Releasing the clutch pedal allows the pressure plate springs to clamp the friction disc firmly against the spinning flywheel, smoothly transferring power to the transmission input shaft via friction.'
        ]
      },
      {
        heading: 'Manual Transmission Gear Ratios & Synchromesh Operation',
        paragraphs: [
          'Manual gearboxes use gear pairs of varying sizes to multiply torque. Low gears (1st gear) use a small driving gear turning a large driven gear, multiplying torque for hill climbing from a standstill at the expense of vehicle speed. High gears (Overdrive) reverse this ratio for fuel-efficient cruising.',
          'Synchromesh units use friction cones to match the speeds of gears before dog clutches engage them, ensuring silent, clash-free gear shifting.'
        ]
      }
    ],
    typesList: [
      { name: 'Single-Plate Dry Clutch', example: 'Standard passenger car manual transmission clutch.', description: 'Friction disc clamped between flywheel and pressure plate.' },
      { name: 'Synchromesh Manual Gearbox', example: 'Constant-mesh sliding collar transmission with synchronizers.', description: 'Standard manual automotive transmission.' },
      { name: 'Transaxle', example: 'Combines transmission and differential into a single housing.', description: 'Used in front-wheel-drive vehicles.' },
    ],
    characteristics: [
      'Clutch slip occurs if friction disc facings wear thin or oil contaminates the flywheel surface.',
      'Synchromesh brass blocker rings equalize gear speeds before positive dog teeth engage.',
      'Low gear ratios multiply torque; high overdrive ratios maximize cruising fuel economy.',
      'Gearbox oil lubricates gear teeth, bearings, and synchromesh cones under splash and pressure.',
    ],
    advantages: [
      'Manual transmissions offer direct mechanical connection, high efficiency, and driver engagement.',
      'Clutch assemblies provide smooth, progressive power engagement from rest.',
      'Gear ratio selection allows drivers to match engine powerbands to hill climbs and heavy loads.',
    ],
    disadvantages: [
      'Riding the clutch causes rapid friction disc wear and thermal glazing.',
      'Manual gear shifting in heavy stop-and-go city traffic causes driver fatigue.',
      'Incorrect gear selection can over-rev or stall the engine.',
    ],
    table: {
      title: 'Manual Transmission Gear Ratio Behavior',
      headers: ['Gear Level', 'Gear Ratio (Driven:Driving)', 'Torque Output', 'Vehicle Speed'],
      rows: [
        ['1st Gear', 'High (e.g., 3.5:1)', 'Maximum Torque', 'Low Speed'],
        ['2nd / 3rd Gear', 'Medium (e.g., 2.0:1 / 1.4:1)', 'Moderate Torque', 'Moderate Speed'],
        ['Top Gear (1:1)', '1.0:1', 'Equal Torque', 'High Speed'],
        ['Overdrive', 'Low (e.g., 0.8:1)', 'Reduced Torque', 'Cruising Speed'],
      ],
    },
    diagram: {
      title: 'Clutch Power Transfer Path',
      ascii:
        '  [Crankshaft] ──► [Flywheel] ──(Friction Clamp)──► [Clutch Disc] ──► [Transmission Input Shaft]',
      description: 'Power flow from engine flywheel through clutch disc to transmission.',
    },
    workedExamples: [
      {
        problem: 'A driving gear has 20 teeth and meshes with a driven gear of 60 teeth. Calculate the gear ratio and determine if torque is multiplied or reduced.',
        steps: [
          'Formula: Gear Ratio = Driven Teeth ÷ Driving Teeth',
          'Calculation: Ratio = 60 ÷ 20 = 3:1',
          'Interpretation: Output speed is reduced to 1/3, but output torque is multiplied by 3.'
        ],
        answer: 'Gear ratio is **3:1**; torque is multiplied 3 times.'
      },
      {
        problem: 'What causes clutch slip during hard acceleration, and how is it diagnosed?',
        steps: [
          'Clutch slip happens when friction disc facings are worn out, oil-contaminated, or pressure plate spring tension is weak.',
          'Diagnostic symptom: Engine RPM surges upward rapidly without a corresponding increase in vehicle speed when accelerating in high gear.'
        ],
        answer: 'Worn friction facings or oil contamination cause engine RPM to flare without increasing vehicle speed.'
      }
    ],
    keyPoints: [
      'The clutch couples and decouples engine torque from the transmission for starting and shifting.',
      'Manual transmissions use gear pairs to multiply torque for acceleration and hill climbing.',
      'Synchromesh units synchronize gear speeds before engagement to prevent clashing.',
      'Overdrive gear ratios reduce engine RPM during highway cruising to save fuel.',
    ],
    topicSummary:
      'Clutch systems and manual transmissions give drivers selective control over torque multiplication and power transfer from engine to wheels.',
    practiceQuestions: [
      { question: 'What is the primary function of an automotive clutch?', answer: 'To connect and disconnect engine torque to the transmission input shaft.', explanation: 'Enables smooth gear shifting and idling.' },
      { question: 'What happens when a driving gear with 15 teeth turns a driven gear with 45 teeth?', answer: 'Torque is multiplied by 3, and speed is reduced by 3.', explanation: '3:1 gear ratio.' },
      { question: 'What is the purpose of the synchromesh mechanism in a manual gearbox?', answer: 'To equalize speeds of mating gears before engagement, preventing clashing.', explanation: 'Cone clutch synchronization.' },
      { question: 'What causes clutch slip?', answer: 'Worn friction disc facings, weak pressure plate springs, or oil contamination.', explanation: 'Loss of clamping friction.' },
      { question: 'What is an overdrive gear ratio?', answer: 'A gear ratio where output speed is faster than input speed (ratio less than 1:1).', explanation: 'Optimized for highway cruising.' },
      { question: 'What component pushes against the pressure plate diaphragm spring when the clutch pedal is depressed?', answer: 'Release (throw-out) bearing.', explanation: 'Translates pedal movement to spinning pressure plate.' },
    ],
  },
  {
    id: 'sss-auto-mech-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'Second Term',
    order: 13,
    title: 'Automatic Transmissions & Torque Converters',
    summary: 'Torque Converter Operation (Impeller, Turbine, Stator), Planetary Gear Sets, Hydraulic Control Valves, CVT and Dual-Clutch Transmissions.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Automatic transmissions relieve drivers from manual clutch operation and gear shifting by utilizing hydraulic fluid dynamics and planetary gear sets to change ratios automatically. From hydraulic torque converters to Continuously Variable Transmissions (CVTs) and Dual-Clutch Transmissions (DCTs), modern automatics deliver seamless power transfer.',
    definitions: [
      { term: 'Torque Converter', meaning: 'A fluid coupling using an impeller, turbine, and stator to transmit engine torque hydraulically while multiplying torque at stall.' },
      { term: 'Planetary Gear Set', meaning: 'An epicyclic gear train consisting of a sun gear, planet gears, planet carrier, and ring gear providing multiple gear ratios.' },
      { term: 'Lock-Up Clutch', meaning: 'A mechanical clutch inside the torque converter locking impeller and turbine together at cruising speed to eliminate slip.' },
      { term: 'CVT (Continuously Variable Transmission)', meaning: 'A belt-and-pulley transmission providing infinite gear ratios without fixed step gears.' },
      { term: 'Valve Body', meaning: 'The hydraulic control center directing ATF fluid pressure to clutches and bands.' },
    ],
    formulas: [
      { label: 'Torque Multiplication at Stall', expression: 'Max Torque Multiplication ≈ 2:0 to 2:5 : 1 (at zero turbine speed)', notes: 'Provides powerful launch acceleration from a standstill.' },
      { label: 'Planetary Gear Ratio (Sun & Ring)', expression: 'Output Speed = (Sun RPM × Teeth_Sun + Ring RPM × Teeth_Ring) ÷ (Teeth_Sun + Teeth_Ring)', notes: 'Determines gear reduction or overdrive depending on which member is held.' },
    ],
    sections: [
      {
        heading: 'Torque Converter Mechanics & Fluid Dynamics',
        paragraphs: [
          'The torque converter connects the engine to an automatic transmission hydraulically. The engine-driven **impeller** (pump) flings Automatic Transmission Fluid (ATF) against the **turbine** (connected to transmission input), causing it to spin. A central **stator** redirects returning fluid oil against the impeller blades, multiplying torque nearly 2.5 times when accelerating from a dead stop.',
          'At highway cruising speeds, a mechanical lock-up clutch engages to lock impeller and turbine rigidly together, eliminating hydraulic slip and boosting fuel efficiency.'
        ]
      },
      {
        heading: 'Planetary Gear Sets & Hydraulic Control Systems',
        paragraphs: [
          'Unlike manual gearboxes with sliding gears, automatic transmissions use planetary gear sets. By holding different members (sun gear, ring gear, or planet carrier) stationary using hydraulic clutch packs and brake bands, various gear ratios, reverse, and park are achieved smoothly under load.',
          'Modern electronic control units (TCUs) monitor vehicle speed, throttle position, and load, commanding solenoid valves in the valve body to shift gears with lightning speed.'
        ]
      }
    ],
    typesList: [
      { name: 'Hydraulic Automatic Transmission', example: 'Traditional planetary gear box controlled by hydraulic valve body.', description: 'Smooth stepped gear changes.' },
      { name: 'Continuously Variable Transmission (CVT)', example: 'Steel push-belt running between variable-width conical pulleys.', description: 'Infinite gear ratios for maximum fuel efficiency.' },
      { name: 'Dual-Clutch Transmission (DCT)', example: 'Two automated clutches pre-selecting odd and even gears.', description: 'Lightning-fast sports car shifting.' },
    ],
    characteristics: [
      'Torque converters multiply engine torque hydraulically when starting from a standstill.',
      'Planetary gear sets provide multiple forward ratios and reverse within a compact cylindrical casing.',
      'Automatic Transmission Fluid (ATF) lubricates gears, operates hydraulic clutches, and cools the transmission.',
      'CVTs maintain engines at peak thermal efficiency RPM during acceleration.',
    ],
    advantages: [
      'Automatic transmissions eliminate driver fatigue in heavy stop-and-go urban traffic.',
      'Torque converters absorb torsional vibrations, protecting drivetrain components from shock loads.',
      'Modern DCTs and CVTs offer faster shift times and superior fuel economy compared to old 3-speed automatics.',
    ],
    disadvantages: [
      'Hydraulic slip in torque converters reduces overall powertrain mechanical efficiency.',
      'Automatic transmissions are complex, expensive to repair, and require meticulous ATF fluid maintenance.',
      'Overheating towing loads can boil ATF, destroying internal rubber seals and clutch facings.',
    ],
    table: {
      title: 'Comparison of Automatic Transmission Types',
      headers: ['Transmission Type', 'Operating Principle', 'Pros', 'Cons'],
      rows: [
        ['Planetary Automatic', 'Torque converter + hydraulic planetary gear sets', 'Smooth, highly durable', 'Slight hydraulic slip loss'],
        ['CVT', 'Variable conical pulleys and steel push-belt', 'Infinite ratios, high fuel economy', 'Sluggish feel under hard acceleration'],
        ['DCT (Dual-Clutch)', 'Twin clutches pre-selecting dual gear shafts', 'Lightning-fast shifts, sporty', 'Complex mechatronics, costly repair'],
      ],
    },
    diagram: {
      title: 'Torque Converter Internal Flow Path',
      ascii:
        '  [Impeller (Pump)] ──(ATF Fluid Flow)──► [Turbine] ──(Redirected via Stator)──► [Impeller]',
      description: 'Hydraulic power circulation inside a torque converter.',
    },
    workedExamples: [
      {
        problem: 'Explain the function of the stator inside a hydraulic torque converter.',
        steps: [
          'When fluid leaves the turbine, it strikes the back of the impeller blades, which would brake engine rotation.',
          'The one-way clutch-mounted stator catches this returning fluid and redirects it smoothly forward into the direction of impeller rotation.',
          'This redirection multiplies output torque up to 2.5 times at stall.'
        ],
        answer: 'The stator redirects returning fluid into the impeller rotation direction, multiplying torque.'
      },
      {
        problem: 'What is "torque converter stall speed"?',
        steps: [
          'Stall speed is the maximum engine RPM achievable when holding the brakes firmly with the transmission in gear and full throttle applied.',
          'It indicates torque converter health and engine low-end power output.'
        ],
        answer: 'Maximum engine RPM reached at full throttle with brakes locked and transmission in gear.'
      }
    ],
    keyPoints: [
      'Torque converters use an impeller, turbine, and stator to transmit and multiply torque hydraulically.',
      'Planetary gear sets provide compact gear reduction, overdrive, and reverse ratios.',
      'Lock-up clutches eliminate hydraulic slip at cruising speed to improve fuel economy.',
      'CVTs use variable pulleys and steel belts to provide infinite gear ratios.',
    ],
    topicSummary:
      'Automatic transmissions use fluid dynamics in torque converters and planetary gear trains to shift gears seamlessly without driver intervention.',
    practiceQuestions: [
      { question: 'What are the three main components of a torque converter?', answer: 'Impeller (pump), Turbine, and Stator.', explanation: 'Hydraulic fluid coupling assembly.' },
      { question: 'What is the function of the stator in a torque converter?', answer: 'To redirect returning fluid into the impeller, multiplying torque.', explanation: 'Mounted on a one-way clutch.' },
      { question: 'What type of gear train is used in traditional automatic transmissions?', answer: 'Planetary (epicyclic) gear sets.', explanation: 'Sun, planet gears, carrier, and ring gear.' },
      { question: 'Why does a torque converter feature a lock-up clutch?', answer: 'To eliminate hydraulic slip at highway cruising speeds, improving fuel economy.', explanation: 'Mechanical coupling.' },
      { question: 'How does a CVT (Continuously Variable Transmission) change ratios?', answer: 'Using variable-width conical pulleys and a steel push-belt.', explanation: 'Provides infinite ratios.' },
      { question: 'What fluid lubricates, cools, and operates hydraulic clutches in an automatic transmission?', answer: 'ATF (Automatic Transmission Fluid).', explanation: 'Specialized hydraulic oil.' },
    ],
  },
  {
    id: 'sss-auto-mech-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'Second Term',
    order: 14,
    title: 'Automotive Lubrication & Cooling Systems',
    summary: 'Engine Oil Viscosity (SAE ratings), Oil Pumps, Filtration, Liquid Cooling Circuits, Thermostats, Radiators & Preventing Overheating.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Internal combustion engines generate intense friction and thermal energy. Without effective lubrication and cooling, moving metal parts would weld together within minutes from extreme heat. Mastering oil circulation systems and pressurized liquid cooling circuits is vital for maintaining engine health and longevity.',
    definitions: [
      { term: 'Viscosity', meaning: 'A fluid’s resistance to flow; in engine oils, designated by SAE ratings (e.g., SAE 5W-30).' },
      { term: 'Full-Flow Oil Filter', meaning: 'A filtration unit passing 100% of the oil pump output before oil reaches engine bearings.' },
      { term: 'Thermostat', meaning: 'A temperature-sensitive valve regulating coolant flow between engine block and radiator.' },
      { term: 'Water Pump', meaning: 'A centrifugal pump driven by the crankshaft that circulates coolant continuously through engine jackets and radiator.' },
      { term: 'Radiator', meaning: 'A heat exchanger transferring thermal energy from hot engine coolant to ambient airflow.' },
    ],
    formulas: [
      { label: 'Heat Rejection Ratio', expression: 'Fuel Energy Input = Useful Power (30%) + Cooling Loss (30%) + Exhaust Loss (35%) + Friction (5%)', notes: 'Cooling and lubrication systems manage over 65% of total thermal energy.' },
      { label: 'Oil Pressure Specification', expression: 'Normal Operating Oil Pressure ≈ 200 – 400 kPa (30 – 60 psi) at running speed', notes: 'Low oil pressure indicates bearing wear or pump failure.' },
    ],
    sections: [
      {
        heading: 'Lubrication System Operation & Oil Classification',
        paragraphs: [
          'Engine oil performs five critical duties: lubricating sliding metal surfaces, cleaning carbon deposits, sealing piston rings, cooling internal components, and cushioning against shock loads. An oil pump draws oil from the oil pan sump through a pickup screen, pushes it through a full-flow filter, and routes it under pressure to main bearings, camshaft journals, and valve lifters.',
          'Multi-grade oils (like SAE 10W-40) maintain stable viscosity across wide temperature swings, flowing easily during cold winter starts while retaining protective film strength at hot operating temperatures.'
        ]
      },
      {
        heading: 'Cooling System Operation: Water Pumps, Thermostats & Radiators',
        paragraphs: [
          'Liquid cooling systems maintain optimum operating temperatures (typically 85°C–95°C). The water pump forces coolant through internal block jackets where it absorbs combustion heat. When cold, the thermostat remains closed, forcing coolant to bypass the radiator so the engine warms up rapidly.',
          'Once operating temperature is reached, the thermostat opens, directing hot coolant to the radiator core where ambient air and electric cooling fans dissipate heat into the atmosphere.'
        ]
      }
    ],
    typesList: [
      { name: 'Lubrication Systems', example: 'Splash system, pressure feed system, and dry-sump racing systems.', description: 'Methods of supplying oil to moving engine parts.' },
      { name: 'Cooling Systems', example: 'Air-cooled (cooling fins) and liquid-cooled (radiator and antifreeze).', description: 'Methods of managing engine thermal output.' },
      { name: 'Multi-grade Engine Oils', example: 'SAE 5W-30, SAE 15W-40 synthetic and mineral oils.', description: 'Viscosity-stable lubricants for modern engines.' },
    ],
    characteristics: [
      'Oil pressure warning lights indicate dangerously low oil pressure requiring immediate engine shutdown.',
      'Antifreeze (ethylene glycol) raises coolant boiling point and prevents winter freezing and internal corrosion.',
      'Pressure radiator caps raise system boiling point by maintaining 100–150 kPa system pressure.',
      'Oil filters include bypass relief valves to ensure lubrication even if the filter element becomes clogged.',
    ],
    advantages: [
      'Pressure lubrication prevents metal-to-metal contact, extending engine bearing lifespan indefinitely.',
      'Pressurized cooling prevents localized boiling and cracked cylinder heads.',
      'Thermostats ensure engines reach efficient operating temperatures quickly, reducing emissions and wear.',
    ],
    disadvantages: [
      'Cooling system leaks can cause rapid overheating and catastrophic engine seizure.',
      'Neglected oil changes lead to sludge buildup, oil starvation, and bearing failure.',
      'Failed thermostats stuck in closed positions cause immediate engine boiling and overheating.',
    ],
    table: {
      title: 'Cooling and Lubrication Component Troubleshooting',
      headers: ['Component', 'Common Failure', 'Diagnostic Symptom'],
      rows: [
        ['Thermostat', 'Stuck Closed', 'Rapid overheating while radiator remains cool'],
        ['Water Pump', 'Impaling / Seal Leak', 'Coolant puddles under engine, whining noise, overheating'],
        ['Oil Pump / Pickup', 'Clogged screen / Wear', 'Low oil pressure warning light glowing at idle'],
        ['Radiator Core', 'Clogged fins / External leaks', 'Gradual engine temperature creep in traffic'],
      ],
    },
    diagram: {
      title: 'Cooling Circuit Flow Diagram',
      ascii:
        '  [Engine Jackets] ──► [Thermostat Open] ──► [Radiator Upper Tank] ──► [Core Tubes] ──► [Water Pump]',
      description: 'Coolant circulation path during normal warm operating conditions.',
    },
    workedExamples: [
      {
        problem: 'An engine overheats rapidly and the upper radiator hose is cold while the engine block is boiling hot. What is the most likely faulty component?',
        steps: [
          'The upper hose remains cold because hot coolant is not reaching the radiator.',
          'This indicates the thermostat is stuck in the closed position, blocking coolant flow to the radiator core.',
          'Action: Replace the thermostat.'
        ],
        answer: 'Thermostat is stuck in the closed position.'
      },
      {
        problem: 'Explain what the numbers in an oil rating like "SAE 10W-40" signify.',
        steps: [
          'The "10W" (Winter) rating indicates the oil’s low-temperature flow viscosity for cold morning cranking.',
          'The "40" rating indicates high-temperature viscosity stability at 100°C running temperature.',
          'Multi-grade formulation prevents oil from thinning out excessively when hot.'
        ],
        answer: '10W indicates cold-start flow viscosity, and 40 indicates high-temperature operating film strength.'
      }
    ],
    keyPoints: [
      'Lubrication systems reduce friction, clean debris, and cushion engine bearings using pressurized oil.',
      'SAE multi-grade oils maintain stable viscosity across cold starts and hot running temperatures.',
      'Cooling systems use water pumps, thermostats, and radiators to maintain ideal engine operating temperatures.',
      'Radiator pressure caps raise the boiling point of coolant to prevent boil-over during heavy loads.',
    ],
    topicSummary:
      'Engine survival depends on lubrication systems preventing metal friction and cooling systems regulating thermal energy via thermostats and radiators.',
    practiceQuestions: [
      { question: 'What is the primary function of an engine thermostat?', answer: 'To regulate coolant flow and maintain optimum engine operating temperature.', explanation: 'Opens when engine warms up.' },
      { question: 'What do the numbers in SAE 20W-50 oil represent?', answer: 'Cold-temperature viscosity (20W) and high-temperature viscosity (50).', explanation: 'Multi-grade oil classification.' },
      { question: 'Why does a pressurized radiator cap prevent boiling?', answer: 'Higher pressure increases the boiling point of the coolant liquid.', explanation: 'Raises boiling threshold above standard 100°C.' },
      { question: 'What component pumps oil through engine bearings and galleries?', answer: 'Oil pump (driven by crankshaft or camshaft).', explanation: 'Generates oil pressure.' },
      { question: 'What causes milky brown engine oil on the dipstick?', answer: 'Coolant leaking into the oil via a blown head gasket or cracked block.', explanation: 'Oil and water emulsion.' },
      { question: 'What is the function of the oil filter bypass valve?', answer: 'To allow oil to continue flowing to engine bearings if the filter element becomes clogged.', explanation: 'Prevents oil starvation.' },
    ],
  },
  {
    id: 'sss-auto-mech-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'Second Term',
    order: 15,
    title: 'Fuel Systems & Carburetion vs Fuel Injection',
    summary: 'Fuel Delivery Circuits, Carburetor Operating Principles, Petrol Port Injection (EFI), Common Rail Diesel Injection (CRDI) & Turbocharging.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Fuel systems deliver a precise, atomized mixture of fuel and air to engine combustion chambers across fluctuating speeds and loads. From traditional carburetors to modern computer-controlled Electronic Fuel Injection (EFI) and high-pressure Common Rail Diesel systems (CRDI), mastering fuel delivery is key to understanding modern vehicle efficiency and emissions.',
    definitions: [
      { term: 'Carburetor', meaning: 'A mechanical device mixing air and petrol in correct proportions using intake vacuum and venturi suction.' },
      { term: 'Electronic Fuel Injection (EFI)', meaning: 'A computer-controlled system spraying pressurized fuel directly into intake ports or combustion chambers.' },
      { term: 'Venturi', meaning: 'A narrowed constriction in an air intake tract increasing air velocity and reducing pressure to draw in fuel.' },
      { term: 'Common Rail Diesel Injection (CRDI)', meaning: 'A high-pressure diesel injection system maintaining a common fuel accumulator rail supplying electronically controlled injectors.' },
      { term: 'Turbocharger', meaning: 'A forced induction device driven by exhaust gases compressing intake air to boost engine power.' },
    ],
    formulas: [
      { label: 'Stoichiometric Air-Fuel Ratio (Petrol)', expression: 'Ideal Air-Fuel Ratio = 14.7 : 1 by weight', notes: '14.7 grams of air to 1 gram of petrol for complete combustion.' },
      { label: 'Volumetric Efficiency', expression: 'Volumetric Efficiency = (Actual Air Volume Drawn ÷ Cylinder Displacement) × 100%', notes: 'Turbochargers push volumetric efficiency above 100%.' },
    ],
    sections: [
      {
        heading: 'Carburetion Principles vs Electronic Fuel Injection (EFI)',
        paragraphs: [
          'Traditional carburetors rely on Bernoulli’s principle: fast-moving intake air passing through a venturi creates low pressure (suction) that draws liquid petrol out of a float bowl, atomizing it into the airstream. While simple and mechanical, carburetors struggle to maintain precise air-fuel ratios during rapid acceleration or varying altitudes.',
          'Electronic Fuel Injection (EFI) replaces carburetors with electronic injectors controlled by an Engine Control Unit (ECU). Sensors monitoring engine temperature, throttle position, oxygen content, and RPM calculate precise fuel injection pulses, optimizing power, fuel economy, and exhaust emissions.'
        ]
      },
      {
        heading: 'Diesel Fuel Systems: Common Rail Injection (CRDI) & Turbocharging',
        paragraphs: [
          'Modern diesel engines use Common Rail systems where a high-pressure pump pressurizes diesel up to 2,000+ bar inside a shared accumulator rail. Piezoelectric or solenoid injectors deliver multiple micro-injections per combustion cycle, ensuring quiet combustion and clean emissions.',
          'Turbochargers harness waste exhaust energy to spin a turbine wheel connected to a compressor, forcing dense air into cylinders to dramatically boost power output without increasing engine displacement.'
        ]
      }
    ],
    typesList: [
      { name: 'Port Fuel Injection (PFI)', example: 'Injectors spray fuel into intake ports just behind intake valves.', description: 'Common in older multi-point petrol engines.' },
      { name: 'Gasoline Direct Injection (GDI)', example: 'Fuel injected directly into combustion chambers at high pressure.', description: 'Maximizes thermal efficiency and power.' },
      { name: 'Common Rail Diesel (CRDI)', example: 'High-pressure accumulator rail supplying piezo diesel injectors.', description: 'Standard in modern clean diesel vehicles.' },
    ],
    characteristics: [
      'EFI systems adjust fuel delivery dynamically for cold starts, high altitude, and heavy acceleration.',
      'Stoichiometric ratio of 14.7:1 ensures complete petrol combustion, allowing catalytic converters to clean exhaust gases.',
      'Turbochargers require intercoolers to cool compressed intake air, increasing air density and oxygen content.',
      'Diesel fuel filters feature water separators to protect high-pressure injection pumps from moisture damage.',
    ],
    advantages: [
      'EFI delivers precise fuel metering, smoother idling, and superior fuel economy compared to carburetors.',
      'Turbocharging extracts high power output from smaller, lightweight engine displacements.',
      'CRDI diesel systems eliminate traditional diesel smoke and noise while delivering massive torque.',
    ],
    disadvantages: [
      'EFI and CRDI electronic components are expensive to diagnose and replace if damaged.',
      'High-pressure fuel systems demand pristine fuel cleanliness; contaminated fuel ruins delicate injectors.',
      'Turbocharged engines require cool-down idle periods to protect turbo bearings from oil coking.',
    ],
    table: {
      title: 'Carburetor vs Electronic Fuel Injection (EFI) Comparison',
      headers: ['Feature', 'Carburetor', 'Electronic Fuel Injection (EFI)'],
      rows: [
        ['Metering Control', 'Mechanical venturi vacuum suction', 'Computer-controlled electronic injector pulses'],
        ['Cold Starting', 'Requires manual choke valve', 'Automatic ECU cold-start enrichment'],
        ['Emissions & Economy', 'Less precise; higher emissions', 'Optimized via oxygen sensors and catalytic converters'],
        ['Diagnostic Complexity', 'Simple mechanical adjustments', 'Requires electronic OBD scan tools'],
      ],
    },
    diagram: {
      title: 'EFI System Sensor & ECU Feedback Loop',
      ascii:
        '  [Sensors (MAF, O₂, Temp)] ──► [Engine Control Unit (ECU)] ──► [Fuel Injectors & Spark]',
      description: 'Computerized feedback loop adjusting fuel delivery in real-time.',
    },
    workedExamples: [
      {
        problem: 'What is the ideal stoichiometric air-fuel ratio for burning petrol, and what does it mean?',
        steps: [
          'The stoichiometric ratio is 14.7 : 1 by weight.',
          'This means for every 1 gram of petrol burned completely, 14.7 grams of air are required.',
          'It ensures complete combustion without unburnt fuel or excess oxygen.'
        ],
        answer: '14.7:1 ratio means 14.7 grams of air for every 1 gram of petrol.'
      },
      {
        problem: 'Why do turbocharged engines use intercoolers (charge air coolers)?',
        steps: [
          'Compressing air inside a turbocharger heats it up, making it less dense.',
          'An intercooler passes hot compressed air through a heat exchanger to cool it down.',
          'Cooler air is denser, containing more oxygen per cubic centimeter, which increases engine power.'
        ],
        answer: 'Intercoolers cool compressed air to increase air density and oxygen content for combustion.'
      }
    ],
    keyPoints: [
      'Carburetors mix air and fuel mechanically using venturi vacuum suction.',
      'Electronic Fuel Injection (EFI) uses computer sensors and injectors for precise fuel metering.',
      'Stoichiometric air-fuel ratio for petrol is 14.7:1 for complete combustion.',
      'Common Rail Diesel Injection (CRDI) and turbocharging maximize diesel power and efficiency.',
    ],
    topicSummary:
      'Fuel delivery has evolved from mechanical carburetors to computer-controlled EFI and high-pressure CRDI systems, maximizing power and minimizing emissions.',
    practiceQuestions: [
      { question: 'What is the ideal air-fuel ratio for petrol combustion?', answer: '14.7:1.', explanation: 'Stoichiometric ratio.' },
      { question: 'How does a carburetor draw fuel into the airstream?', answer: 'Using venturi vacuum suction.', explanation: 'Bernoulli’s principle.' },
      { question: 'What controls fuel injection timing and duration in an EFI engine?', answer: 'Engine Control Unit (ECU).', explanation: 'Computer processor.' },
      { question: 'What is the purpose of a turbocharger?', answer: 'To force compressed air into cylinders, boosting engine power.', explanation: 'Forced induction using exhaust energy.' },
      { question: 'Why are diesel common rail injection pressures extremely high?', answer: 'To atomize diesel finely for clean, efficient combustion.', explanation: 'Exceeds 2,000 bar in modern systems.' },
      { question: 'What component cools compressed air coming out of a turbocharger?', answer: 'Intercooler (charge air cooler).', explanation: 'Increases air density.' },
    ],
  },
  {
    id: 'sss-auto-mech-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'Second Term',
    order: 16,
    title: 'Driveshafts, Differentials & Final Drive Systems',
    summary: 'Propeller shafts, universal joints, constant velocity (CV) joints, open and limited-slip differentials, axle types, and final drive ratios.',
    readMinutes: 15,
    notes: [
      'A differential allows the outer drive wheel to rotate faster than the inner wheel when turning a corner.',
      'Front-wheel-drive vehicles use CV joints inside rubber boots to transmit torque smoothly through sharp steering angles.',
    ],
    introduction:
      'After the gearbox modifies engine speed and torque, the final drive system must deliver that rotational power efficiently to the road wheels. On rear-wheel-drive trucks and cars this involves a tubular propeller shaft, universal joints, and a rear differential; on front-wheel-drive vehicles it relies on transaxles, half-shafts, and constant velocity (CV) joints. Understanding final drive mechanics prevents driveline vibration, tire scrub, and premature axle failure.',
    definitions: [
      { term: 'Propeller Shaft (Driveshaft)', meaning: 'A hollow steel or aluminium tube transmitting torque from a front gearbox to a rear differential.' },
      { term: 'Universal Joint (U-Joint)', meaning: 'A cross-shaped mechanical coupling allowing torque transfer between shafts meeting at a variable angle.' },
      { term: 'Constant Velocity (CV) Joint', meaning: 'A flexible ball-or-tripod joint delivering smooth rotational speed through wide steering and suspension angles.' },
      { term: 'Differential', meaning: 'A bevel-gear assembly splitting torque to two drive wheels while allowing them to turn at different speeds during cornering.' },
      { term: 'Final Drive Ratio', meaning: 'The fixed gear reduction ratio between the ring gear (crown wheel) and the drive pinion gear inside the differential.' },
      { term: 'Limited-Slip Differential (LSD)', meaning: 'A differential designed to restrict excessive spin on a low-traction wheel and send usable torque to the wheel with grip.' },
    ],
    formulas: [
      { label: 'Final Drive Ratio', expression: 'FDR = Number of teeth on Crown Wheel / Number of teeth on Pinion Gear', notes: 'Higher numerical ratio increases wheel torque and acceleration.' },
      { label: 'Differential Wheel Speed Rule', expression: '2 × N_crown = N_left + N_right', notes: 'The average speed of the two drive wheels always equals crown-wheel speed.' },
    ],
    sections: [
      {
        heading: 'Propeller Shafts, Slip Yokes & Joints',
        paragraphs: [
          'As a vehicle travels over bumps, the rear axle rises and falls relative to the rigidly mounted gearbox. A propeller shaft uses a sliding slip yoke to accommodate length changes and two universal joints to absorb angular deflection.',
          'Because a single Hooke-type universal joint causes slight speed fluctuations when angled, shafts use two U-joints phased in the same plane to cancel vibration. Front-wheel-drive cars replace U-joints with CV joints protected by grease-filled rubber boots that must be inspected regularly for tears.',
        ],
      },
      {
        heading: 'Open vs. Limited-Slip Differentials & Axles',
        paragraphs: [
          'During a turn, the outside wheel travels a longer arc than the inside wheel. An open differential lets planet (spider) gears spin on their cross-pin so both wheels turn smoothly without tire scrubbing. However, if one wheel sits on mud or ice, an open differential sends equal (very low) torque to both wheels, leaving the vehicle stuck.',
          'Limited-slip and locking differentials solve this by mechanically coupling the two axle shafts when wheel-speed difference exceeds a safe limit. Drive axles are classified as semi-floating, three-quarter floating, or full-floating depending on whether the shaft carries vehicle weight as well as torque.',
        ],
      },
    ],
    typesList: [
      { name: 'Open Differential', description: 'Standard bevel-gear unit allowing smooth cornering speed differences on dry roads.' },
      { name: 'Limited-Slip Differential (LSD)', description: 'Uses clutch packs, viscous fluid, or helical gears to transfer torque to the gripping wheel.' },
      { name: 'Locking Differential', description: 'Mechanically locks left and right axles together for severe off-road recovery.' },
      { name: 'Full-Floating Axle', description: 'Heavy-duty truck axle where hub bearings support vehicle weight and the shaft transmits torque only.' },
    ],
    characteristics: [
      'Hollow driveshafts maximize torsional stiffness while minimizing rotating mass and whirling vibration.',
      'Hypoid crown-and-pinion gears operate quietly below the axle centerline, requiring extreme-pressure (EP) GL-5 gear oil.',
      'Precise pinion preload and gear backlash prevent howling noise and premature tooth pitting.',
    ],
    advantages: [
      'Eliminates tire scrubbing and axle wind-up during tight cornering maneuvers.',
      'Multiplies engine torque for hill climbing and heavy load hauling.',
      'Modern CV half-shafts pack cleanly inside compact front-wheel-drive engine bays.',
    ],
    disadvantages: [
      'Open differentials lose propulsion when a single drive wheel slips on mud or loose sand.',
      'Torn CV boots leak grease and admit grit, rapidly destroying the joint.',
      'Imbalanced driveshafts cause severe body vibration at highway speeds.',
    ],
    table: {
      title: 'Comparison of Drive Axle Mounting Designs',
      headers: ['Axle Type', 'Load Carried by Shaft', 'Common Application', 'Repair Convenience'],
      rows: [
        ['Semi-Floating', 'Torque + vehicle weight + cornering side force', 'Passenger cars & light vans', 'Wheel comes off if shaft snaps'],
        ['Three-Quarter Floating', 'Torque + cornering force (housing takes weight)', 'Medium SUVs & pickups', 'Improved safety margin'],
        ['Full-Floating', 'Driving torque only', 'Heavy trucks & commercial buses', 'Shaft removable without jacking wheel'],
      ],
    },
    diagram: {
      title: 'Rear-Wheel-Drive Final Drive Power Flow',
      ascii:
        '[Gearbox Output] ──► [U-Joint] ──► [Propeller Shaft] ──► [U-Joint] ──► [Pinion Gear]\n' +
        '                                                                             │\n' +
        '                      [Left Axle] ◄── [Differential Cage] ◄── [Crown Wheel] ──┘\n' +
        '                                            │\n' +
        '                                      [Right Axle]',
      description: 'Torque flows from the gearbox through phased U-joints and the hypoid crown-and-pinion to split between left and right axles.',
    },
    workedExamples: [
      {
        problem: 'A rear differential has a crown wheel with 41 teeth and a drive pinion with 10 teeth. Calculate the final drive ratio and determine pinion revolutions needed for 1 full wheel revolution on a straight road.',
        steps: [
          'Formula: Final Drive Ratio = Crown Wheel Teeth / Pinion Teeth.',
          'Substitute: FDR = 41 / 10 = 4.10.',
          'Since both wheels turn straight at crown speed, the pinion turns 4.10 times for 1 full revolution of the crown wheel and road wheels.',
        ],
        answer: '4.10 : 1 (the pinion makes 4.10 revolutions per wheel turn).',
      },
      {
        problem: 'A truck enters a turn with its differential crown wheel rotating at 200 rpm. If the inner right wheel drops to 170 rpm, calculate the rotational speed of the outer left wheel.',
        steps: [
          'Formula: 2 × N_crown = N_left + N_right.',
          'Substitute: 2 × 200 = N_left + 170 → 400 = N_left + 170.',
          'Solve: N_left = 400 − 170 = 230 rpm.',
        ],
        answer: '230 rpm.',
      },
    ],
    keyPoints: [
      'A differential lets inner and outer drive wheels spin at different speeds during cornering.',
      'Average wheel speed always equals crown-wheel speed: (N_left + N_right) / 2 = N_crown.',
      'Hypoid bevel gears demand EP GL-5 gear oil to resist extreme sliding tooth pressure.',
      'Always inspect CV rubber boots for cracks and grease spray during routine servicing.',
    ],
    topicSummary:
      'Driveshafts, joints, differentials, and axles form the final torque link between gearbox and tires, providing smooth cornering speed splits and durable torque multiplication.',
    practiceQuestions: [
      {
        question: 'Why is a differential necessary on a vehicle with two driven wheels?',
        options: ['To slow down the engine on hills', 'To let the outer wheel rotate faster than the inner wheel during turns', 'To pump brake fluid', 'To charge the alternator'],
        answer: 'To let the outer wheel rotate faster than the inner wheel during turns',
        explanation: 'The outer wheel covers a longer curved path when cornering.',
      },
      {
        question: 'Which joint is typically housed inside a flexible pleated rubber boot on front-wheel-drive half-shafts?',
        options: ['Leaf spring shackle', 'Constant Velocity (CV) joint', 'Timing sprocket', 'Piston ring'],
        answer: 'Constant Velocity (CV) joint',
        explanation: 'CV joints maintain smooth speed across wide steering angles.',
      },
      {
        question: 'A crown wheel has 39 teeth and its pinion has 13 teeth. What is the final drive ratio?',
        options: ['2.0 : 1', '3.0 : 1', '4.5 : 1', '13.0 : 1'],
        answer: '3.0 : 1',
        explanation: '39 / 13 = 3.0.',
      },
      {
        question: 'If the crown wheel turns at 180 rpm and the left wheel is held stationary (0 rpm), how fast does the right wheel spin?',
        options: ['90 rpm', '180 rpm', '360 rpm', '0 rpm'],
        answer: '360 rpm',
        explanation: '2 × 180 = 0 + N_right → N_right = 360 rpm.',
      },
      {
        question: 'Which drive axle design is used on heavy commercial trucks because the axle shaft carries driving torque only?',
        options: ['Semi-floating axle', 'Full-floating axle', 'Quarter-floating axle', 'Dead stub axle'],
        answer: 'Full-floating axle',
        explanation: 'Wheel hub bearings carry vehicle weight on full-floating axles.',
      },
      {
        question: 'Why do hypoid differential gears require GL-5 Extreme Pressure (EP) gear oil?',
        options: ['They run at zero load', 'High sliding contact pressure between offset teeth would wipe away ordinary oil', 'It cools the radiator', 'It lowers tyre pressure'],
        answer: 'High sliding contact pressure between offset teeth would wipe away ordinary oil',
        explanation: 'EP additives prevent metal-to-metal welding on hypoid teeth.',
      },
    ],
  },
];
