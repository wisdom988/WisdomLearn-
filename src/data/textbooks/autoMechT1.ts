import type { ExtraSubjectTopic } from '../../types';

export const AUTO_MECH_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-auto-mech-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'First Term',
    order: 1,
    title: 'Introduction to Automobile Technology & Workshop Safety',
    summary: 'Workshop Safety Rules, Hand Tools, Power Tools, Lifting Equipment, Fire Safety & General Overview of Modern Motor Vehicle Systems.',
    readMinutes: 15,
    notes: [],
    introduction:
      'The modern automobile is a complex mobile machine combining mechanical power, electrical circuits, hydraulics, and computer control systems. Working safely inside an automotive workshop requires rigorous discipline, proper personal protective equipment (PPE), and mastery of precision hand and power tools before touching any engine or chassis component.',
    definitions: [
      { term: 'Automobile Technology', meaning: 'The branch of engineering focused on the design, manufacture, operation, maintenance, and repair of motor vehicles.' },
      { term: 'Workshop Safety', meaning: 'Standardized protocols and practices designed to prevent accidents, injuries, and equipment damage while servicing vehicles.' },
      { term: 'Torque Wrench', meaning: 'A precision tightening tool used to apply a specific rotational force (torque) to bolts and nuts, preventing over- or under-tightening.' },
      { term: 'Personal Protective Equipment (PPE)', meaning: 'Safety gear worn by technicians including safety glasses, steel-toe boots, overalls, and gloves.' },
      { term: 'Hydraulic Jack', meaning: 'A fluid-powered lifting device used to raise vehicles securely off the ground for under-chassis service.' },
    ],
    formulas: [
      { label: 'Torque Calculation Principle', expression: 'Torque (τ) = Force (F) × Lever Arm Length (r)', notes: 'Measured in Newton-meters (N·m) or pound-feet (lb-ft).' },
      { label: 'Workshop Safety Compliance Ratio', expression: 'Accident Rate ∝ (Lack of Training + Unsafe Shortcuts)', notes: 'Strict adherence to shop rules reduces workshop injuries to near zero.' },
    ],
    sections: [
      {
        heading: 'Workshop Safety, Fire Prevention & Lifting Procedures',
        paragraphs: [
          'Automotive workshops present multiple hazards: heavy suspended loads, flammable petrol/diesel fuels, live electrical circuits, and high-pressure hydraulic lines. Always position hydraulic vehicle lifts strictly under manufacturer-approved chassis lifting points, and back up every jack with sturdy axle stands before crawling underneath.',
          'Fire safety requires knowing your extinguisher classes: Class B foam or dry powder extinguishers handle fuel and oil fires, while CO₂ extinguishers protect sensitive electrical diagnostic bays. Keep oily rags stored in self-closing metal bins to prevent spontaneous combustion.'
        ]
      },
      {
        heading: 'Hand Tools, Measuring Instruments & Fastener Care',
        paragraphs: [
          'Precision work demands correct tooling. Never use a standard adjustable spanner on high-torque suspension bolts when ring or socket spanners prevent rounding. Calibrated micrometers, vernier calipers, and feeler gauges ensure engine clearances meet exact micro-millimeter tolerances.',
          'Always thread bolts by hand initially to prevent cross-threading, and follow sequence tightening specifications on cylinder heads and manifolds.'
        ]
      }
    ],
    typesList: [
      { name: 'Precision Measuring Tools', description: 'Micrometers, vernier calipers, and dial bore gauges for measuring engine wear.', example: 'Measuring crankshaft journal diameter.' },
      { name: 'Lifting & Supporting Equipment', description: 'Hydraulic floor jacks, two-post lifts, and rigid axle stands.', example: 'Lifting cars safely for brake inspection.' },
      { name: 'Pneumatic & Power Tools', description: 'Impact wrenches, air ratchets, and bench grinders powered by compressed air or electricity.', example: 'Removing stubborn wheel lug nuts instantly.' },
    ],
    characteristics: [
      'Always disconnect the negative battery terminal before performing electrical or starter repairs.',
      'Maintain clean, well-lit, and oil-free workshop floors to eliminate slip and trip hazards.',
      'Inspect lifting slings, chains, and hydraulic seals regularly for signs of wear or leakage.',
      'Use eye protection whenever grinding, drilling, or handling battery electrolyte.',
    ],
    advantages: [
      'Protects technicians from severe crushing, chemical, and electrical injuries.',
      'Ensures accurate vehicle assembly and prevents stripped threads or broken fasteners.',
      'Extends the operating lifespan of expensive workshop diagnostic equipment.',
    ],
    disadvantages: [
      'Strict safety gear and compliance protocols can slow down rushed repair jobs slightly.',
      'High initial capital outlay for certified hydraulic lifts and calibrated precision tools.',
      'Requires ongoing safety training and certification for all apprentice mechanics.',
    ],
    table: {
      title: 'Common Workshop Hand Tools and Their Proper Applications',
      headers: ['Tool Name', 'Primary Function', 'Safety / Operating Rule'],
      rows: [
        ['Torque Wrench', 'Tighten fasteners to precise N·m specification', 'Never use as a standard breaker bar to loosen tight bolts.'],
        ['Feeler Gauge', 'Measure narrow gaps (valve clearance, spark plugs)', 'Keep clean and free from bending or oil grit.'],
        ['Hydraulic Jack', 'Lift vehicle chassis weight', 'Always transfer weight to solid axle stands immediately.'],
        ['Impact Wrench', 'Fast removal of lug nuts and heavy bolts', 'Wear hearing protection and impact-rated sockets.'],
      ],
    },
    diagram: {
      title: 'Workshop Safety Triangle & Lifting Protocol',
      ascii:
        '   [Hydraulic Lift] ──► [Axle Stands Back-up] ──► [Safe Chassis Points]\n' +
        '           │                                           │\n' +
        '     [Wear PPE] ◄────────────────────────────── [No Loose Clothing]',
      description: 'Systematic safety workflow before starting any under-vehicle maintenance task.',
    },
    workedExamples: [
      {
        problem: 'A mechanic applies a force of 150 N using a wrench with a 0.4 m lever arm. Calculate the applied torque (τ).',
        steps: [
          'Identify formula: Torque (τ) = Force (F) × Lever Arm (r)',
          'Substitute values: F = 150 N, r = 0.4 m',
          'Calculate: τ = 150 × 0.4 = 60 N·m'
        ],
        answer: 'Applied torque is **60 N·m**.'
      },
      {
        problem: 'Why is it dangerous to rely solely on a hydraulic floor jack without axle stands when working under a car?',
        steps: [
          'Hydraulic seals can fail suddenly due to fluid bypass, contamination, or valve leakage.',
          'Without mechanical axle stands supporting the chassis, the vehicle would drop instantly, causing fatal crushing injuries.',
          'Conclusion: Always back up hydraulic lifts with solid locking axle stands.'
        ],
        answer: 'Hydraulic seals can fail unexpectedly; axle stands provide a mechanical safety lock against fatal collapse.'
      }
    ],
    keyPoints: [
      'Safety first: Always wear PPE, keep floors clean, and use axle stands with hydraulic lifts.',
      'Use calibrated torque wrenches to prevent stripped threads and gasket blowouts.',
      'Disconnect the negative battery terminal before electrical or engine bay servicing.',
      'Match the correct tool to the job; never abuse precision measuring instruments.',
    ],
    topicSummary:
      'Mastering workshop safety, tool selection, and lifting protocols is the essential first step for any aspiring automotive technician.',
    practiceQuestions: [
      { question: 'What safety device must always back up a hydraulic jack?', answer: 'Solid steel axle stands.', explanation: 'Hydraulic fluid pressure can drop unexpectedly.' },
      { question: 'Why must the negative battery terminal be disconnected before electrical repairs?', answer: 'To prevent accidental short circuits, electrical sparks, and computer module damage.', explanation: 'Completes the ground circuit interruption.' },
      { question: 'What is the unit of measurement for torque?', answer: 'Newton-meter (N·m) or pound-foot (lb-ft).', explanation: 'Force multiplied by lever arm length.' },
      { question: 'What extinguisher class handles burning fuel and petrol?', answer: 'Class B (foam or dry powder).', explanation: 'Water spreads burning liquid fuel.' },
      { question: 'What tool measures spark plug gap clearances?', answer: 'Feeler gauge.', explanation: 'Precision steel blades matching exact thicknesses.' },
      { question: 'Why should bolts be threaded by hand initially?', answer: 'To ensure proper thread alignment and prevent cross-threading damage.', explanation: 'Power tools can force misaligned threads.' },
    ],
  },
  {
    id: 'sss-auto-mech-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'First Term',
    order: 2,
    title: 'Vehicle Classification & Layout Systems',
    summary: 'Vehicle Configurations (FR, FF, RR, 4WD/AWD), Chassis Construction, Body Styles & Major Automotive Subsystems Overview.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Vehicles come in diverse shapes and sizes, from compact hatchbacks to heavy-duty four-wheel-drive trucks. Understanding how engine placement, drivetrain layout (Front-Engine Front-Wheel Drive vs Front-Engine Rear-Wheel Drive), and chassis framing interact dictates how a vehicle handles, steers, and delivers power to the road.',
    definitions: [
      { term: 'Chassis', meaning: 'The foundational skeletal frame of a motor vehicle supporting the engine, drivetrain, suspension, and body.' },
      { term: 'FR Layout (Front-Engine Rear-Wheel Drive)', meaning: 'A drivetrain arrangement where the engine is mounted at the front and drives the rear wheels via a propeller shaft.' },
      { term: 'FF Layout (Front-Engine Front-Wheel Drive)', meaning: 'An arrangement where both the engine and transaxle drive the front wheels directly, maximizing cabin space.' },
      { term: 'Monocoque Body', meaning: 'A vehicle construction style where the body and chassis are integrated into a single unified stress-bearing shell.' },
      { term: 'Powertrain', meaning: 'The collective components generating power and delivering it to the road surface, including engine, transmission, drive shafts, and differentials.' },
    ],
    formulas: [
      { label: 'Weight Distribution Balance', expression: 'Front Axle Weight + Rear Axle Weight = Total Gross Vehicle Weight (GVW)', notes: 'Ideal balance improves cornering stability and braking traction.' },
      { label: 'Power-to-Weight Ratio', expression: 'Power-to-Weight = Engine Horsepower (hp) ÷ Vehicle Weight (kg)', notes: 'Higher ratios yield faster acceleration.' },
    ],
    sections: [
      {
        heading: 'Drivetrain Layouts: FR, FF, MR and 4WD Compared',
        paragraphs: [
          'Engine and drive wheel placement defines vehicle dynamics. Front-Engine Front-Wheel Drive (FF) dominates modern compact cars because it eliminates the bulky central floor tunnel, offering generous passenger legroom and excellent wet-weather traction since the engine weight sits directly over the drive wheels.',
          'Front-Engine Rear-Wheel Drive (FR) remains favored in heavy-duty trucks, luxury sedans, and sports cars because separating steering duties (front) from propulsion duties (rear) improves high-speed balance and weight transfer.'
        ]
      },
      {
        heading: 'Chassis Frames Versus Monocoque Construction',
        paragraphs: [
          'Traditional commercial vehicles and heavy SUVs use a separate ladder-frame chassis where a rigid steel beam skeleton supports a bolted-on body cabin, offering supreme load-bearing strength under twisting off-road loads.',
          'Modern passenger cars use monocoque (unibody) construction where stamped steel body panels are welded together to absorb crash impacts while keeping overall vehicle weight light for superior fuel economy.'
        ]
      }
    ],
    typesList: [
      { name: 'FR Layout', description: 'Front engine, rear-wheel drive via propeller shaft.', example: 'Classic pickup trucks and rear-drive sedans.' },
      { name: 'FF Layout', description: 'Front engine, front-wheel drive via compact transaxle.', example: 'Most modern family hatchbacks and sedans.' },
      { name: 'AWD / 4WD', description: 'All wheels driven simultaneously for rugged off-road traction.', example: 'Jeeps, SUVs, and all-weather rally cars.' },
    ],
    characteristics: [
      'FF layouts save manufacturing weight and floor space by combining transmission and differential into a single transaxle.',
      'Ladder-frame chassis resist bending under heavy freight loads.',
      'Monocoque bodies feature engineered crumple zones designed to deform progressively during collisions.',
      '4WD systems include transfer cases providing high and low gear ranges for off-road crawling.',
    ],
    advantages: [
      'FF configuration provides superior traction on slippery wet or muddy roads.',
      'FR layout balances heavy front engine loads with rear propulsion for sports handling.',
      'Monocoque construction reduces vehicle weight, improving fuel efficiency and agility.',
    ],
    disadvantages: [
      'FF layouts suffer from torque steer and front-tire wear under aggressive acceleration.',
      'FR propeller shafts require central floor tunnels, reducing middle passenger foot space.',
      'Ladder frames are heavier than unibody structures, increasing fuel consumption.',
    ],
    table: {
      title: 'Comparison of Automotive Drivetrain Layouts',
      headers: ['Layout Type', 'Engine Position', 'Drive Wheels', 'Typical Application'],
      rows: [
        ['FF', 'Front Transverse', 'Front Wheels', 'Hatchbacks, compact sedans'],
        ['FR', 'Front Longitudinal', 'Rear Wheels', 'SUVs, heavy trucks, sports cars'],
        ['MR', 'Mid-Engine', 'Rear Wheels', 'High-performance supercars'],
        ['4WD/AWD', 'Front/Middle', 'All Four Wheels', 'Off-road utility vehicles, all-weather cars'],
      ],
    },
    diagram: {
      title: 'FR vs FF Drivetrain Power Flow',
      ascii:
        '  FF: [Engine] ──► [Transaxle] ──► [Front Drive Axle]\n' +
        '  FR: [Engine] ──► [Transmission] ──► [Propeller Shaft] ──► [Rear Differential]',
      description: 'Routing of engine power to drive wheels in Front-Drive vs Rear-Drive configurations.',
    },
    workedExamples: [
      {
        problem: 'A vehicle weighs 1,400 kg with 60% of its weight resting on the front axle and 40% on the rear axle. Calculate the weight on each axle.',
        steps: [
          'Front axle weight = 0.60 × 1,400 kg = 840 kg',
          'Rear axle weight = 0.40 × 1,400 kg = 560 kg',
          'Check total: 840 + 560 = 1,400 kg'
        ],
        answer: 'Front axle carries **840 kg**; rear axle carries **560 kg**.'
      },
      {
        problem: 'Why do most modern compact cars use Front-Engine Front-Wheel Drive (FF) instead of Front-Engine Rear-Wheel Drive (FR)?',
        steps: [
          'FF eliminates the central floor propeller shaft tunnel.',
          'This increases interior passenger cabin and boot space.',
          'Placing engine weight directly over driven wheels improves traction on wet or slippery roads.'
        ],
        answer: 'FF maximizes interior cabin space and improves wet-weather traction by placing engine weight over drive wheels.'
      }
    ],
    keyPoints: [
      'Drivetrain layouts categorize vehicles by engine placement and which wheels receive power.',
      'FF layout places engine and transaxle up front, saving weight and cabin space.',
      'FR layout connects front engine to rear wheels via a driveshaft and differential.',
      'Monocoque unibody construction integrates body and frame for passenger safety and lightweight agility.',
    ],
    topicSummary:
      'Understanding chassis frames and drivetrain layouts (FF, FR, 4WD) reveals how automotive engineers balance traction, interior space, and load capacity.',
    practiceQuestions: [
      { question: 'What does FF stand for in automotive layouts?', answer: 'Front-Engine Front-Wheel Drive.', explanation: 'Engine is at the front and drives front wheels.' },
      { question: 'What is the main advantage of a monocoque body construction?', answer: 'It is lightweight, highly rigid, and integrates safety crumple zones.', explanation: 'Body and chassis form a single unit.' },
      { question: 'Why do heavy commercial trucks use ladder-frame chassis?', answer: 'To withstand heavy twisting loads and freight weights without structural failure.', explanation: 'Rigid steel rail backbone.' },
      { question: 'Which layout connects the transmission to the rear axle via a propeller shaft?', answer: 'FR (Front-Engine Rear-Wheel Drive).', explanation: 'Spans the length of the vehicle.' },
      { question: 'What component combines transmission and differential in an FF car?', answer: 'Transaxle.', explanation: 'Houses both gear sets in one casing.' },
      { question: 'Where is the engine placed in an MR layout?', answer: 'Behind the driver but ahead of the rear axle (Mid-Engine Rear-Drive).', explanation: 'Optimizes weight distribution for sports cars.' },
    ],
  },
  {
    id: 'sss-auto-mech-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'First Term',
    order: 3,
    title: 'Automotive Fasteners, Gaskets & Seals',
    summary: 'Thread Pitch, Bolts & Nuts, Torque Sequences, Gasket Materials, Oil Seals, O-Rings and Preventing Leaks.',
    readMinutes: 14,
    notes: [],
    introduction:
      'A vehicle holds together through thousands of threaded fasteners, gaskets, and oil seals. A single stripped bolt or deteriorated head gasket can cause catastrophic coolant leaks and engine failure. Mastering fastener grades, torque specifications, and sealing materials is fundamental to professional mechanical assembly.',
    definitions: [
      { term: 'Thread Pitch', meaning: 'The linear distance between adjacent threads on a bolt or screw.' },
      { term: 'Gasket', meaning: 'A deformable sealing material compressed between two mating metal surfaces to prevent fluid or gas leakage.' },
      { term: 'Torque-to-Yield (TTY)', meaning: 'Bolts tightened past their elastic limit into plastic deformation, permanently stretching for maximum clamping force.' },
      { term: 'Oil Seal (Radial Shaft Seal)', meaning: 'A flexible elastomeric ring keeping lubricating oil inside rotating shafts while excluding dirt.' },
      { term: 'Threadlocker', meaning: 'An anaerobic liquid adhesive applied to bolt threads to prevent loosening from vibration.' },
    ],
    formulas: [
      { label: 'Bolt Tensile Strength Grade Marking', expression: 'Metric Bolt Grade (e.g., 8.8 or 10.9)   |   Ultimate Tensile Strength = First Digit × 100 MPa', notes: 'Grade 8.8 bolt has an ultimate tensile strength of 800 MPa.' },
      { label: 'Torque Sequence Pattern', expression: 'Spiral or Cross-Pattern Tightening (Center Outward)', notes: 'Prevents warping cylinder heads or intake manifolds.' },
    ],
    sections: [
      {
        heading: 'Threaded Fasteners, Grades & Torque Specifications',
        paragraphs: [
          'Automotive bolts are classified by diameter, length, and tensile strength grade. Metric bolts feature head markings like 8.8, 10.9, or 12.9 indicating strength properties. Always use a calibrated torque wrench and follow manufacturer tightening sequences (usually spiraling outward from the center) when securing cylinder heads to prevent warping delicate aluminum castings.',
          'Never reuse Torque-to-Yield (TTY) head bolts once removed, as their stretched elastic limit means they cannot maintain correct clamping pressure a second time.'
        ]
      },
      {
        heading: 'Gaskets, Sealants and Radial Shaft Seals',
        paragraphs: [
          'Gaskets bridge microscopic surface imperfections between engine blocks, cylinder heads, and oil pans. Materials range from multi-layered steel (MLS) for high-compression cylinder heads to cork and rubber for oil pans.',
          'Radial shaft seals protect rotating crankshaft and camshaft ends, using a spring-loaded rubber lip to retain pressurized oil while excluding grit.'
        ]
      }
    ],
    typesList: [
      { name: 'Multi-Layer Steel (MLS) Gaskets', example: 'Used in high-pressure modern engines between block and head.', description: 'Supreme durability under high cylinder pressures.' },
      { name: 'Anaerobic Threadlockers', example: 'Loctite blue (medium strength) and red (permanent high strength).', description: 'Prevents fastener vibration loosening.' },
      { name: 'Radial Shaft Seals', example: 'Crankshaft front and rear main oil seals.', description: 'Keeps engine oil inside rotating housings.' },
    ],
    characteristics: [
      'Bolt tensile strength increases with higher grade numbers stamped on bolt heads.',
      'Gasket surfaces must be thoroughly cleaned of old gasket material and oil film before new installation.',
      'Threadlockers cure in the absence of air between tight metal threads.',
      'Never overtighten soft copper or aluminum crush washers on oil drain plugs.',
    ],
    advantages: [
      'Properly torqued fasteners and fresh gaskets eliminate costly oil, coolant, and vacuum leaks.',
      'Threadlockers prevent critical suspension and steering bolts from vibrating loose.',
      'MLS gaskets withstand extreme combustion temperatures without degrading.',
    ],
    disadvantages: [
      'Overtightening fasteners strips threads in aluminum blocks or snaps bolt shanks.',
      'Reusing TTY stretch bolts results in gasket failure and blown cylinder heads.',
      'Improper gasket surface scraping scars aluminum mating faces, causing permanent fluid leaks.',
    ],
    table: {
      title: 'Automotive Gasket Types and Applications',
      headers: ['Gasket Type', 'Primary Material', 'Typical Application'],
      rows: [
        ['MLS Gasket', 'Multi-Layer Steel', 'Cylinder Head to Engine Block'],
        ['Cork / Rubber', 'Cork or Nitrile Rubber', 'Valve Cover and Oil Pan Sump'],
        ['Paper / Composite', 'Cellulose / Fiber', 'Water Pump and Thermostat Housing'],
        ['Copper Crush Washer', 'Soft Annealed Copper', 'Oil Drain Plugs and Fuel Banjo Fittings'],
      ],
    },
    diagram: {
      title: 'Cylinder Head Bolt Tightening Sequence (Center Outward)',
      ascii:
        '  [10]  [6]  [2]  [3]  [7]\n' +
        '  [ 9]  [5]  [1]  [4]  [8]',
      description: 'Spiral center-outward torque sequence preventing head casting warpage.',
    },
    workedExamples: [
      {
        problem: 'A metric bolt has a head marking of "10.9". Calculate its approximate ultimate tensile strength in MPa.',
        steps: [
          'Rule for metric grade markings: Multiply the first digit before the decimal by 100.',
          'Calculation: 10 × 100 = 1,000 MPa'
        ],
        answer: 'Ultimate tensile strength is approximately **1,000 MPa**.'
      },
      {
        problem: 'Why must cylinder head bolts be tightened in a specific cross-pattern sequence rather than one side to the other?',
        steps: [
          'Tightening from one end to the other creates uneven clamping pressure.',
          'This warps the cylinder head and engine block mating surfaces, causing immediate head gasket failure and coolant leaks.',
          'A center-outward cross pattern evenly distributes clamping force across the entire gasket.'
        ],
        answer: 'Center-outward cross pattern distributes clamping force evenly, preventing casting warpage and gasket blowouts.'
      }
    ],
    keyPoints: [
      'Fasteners are graded by tensile strength (e.g., 8.8, 10.9) and must be torqued to exact specifications.',
      'Always tighten cylinder heads and manifolds in a center-outward sequence.',
      'Torque-to-Yield (TTY) stretch bolts must never be reused.',
      'Gaskets and oil seals require pristine, oil-free mating surfaces to prevent leaks.',
    ],
    topicSummary:
      'Mastering fastener grades, torque sequences, and gasket selection ensures leak-free, structurally sound vehicle assembly.',
    practiceQuestions: [
      { question: 'What does an 8.8 bolt head marking indicate?', answer: 'Metric fastener tensile strength grade (800 MPa ultimate tensile strength).', explanation: 'First digit multiplied by 100.' },
      { question: 'Why should cylinder head bolts be tightened from the center outward?', answer: 'To evenly distribute clamping force and prevent head warpage.', explanation: 'Avoids uneven stress concentration.' },
      { question: 'What is a Torque-to-Yield (TTY) bolt?', answer: 'A fastener designed to stretch past its elastic limit into plastic deformation during tightening.', explanation: 'Must be replaced once removed.' },
      { question: 'What prevents threaded bolts from vibrating loose under engine vibration?', answer: 'Anaerobic threadlocker (e.g., Loctite) or lock washers.', explanation: 'Locks threads chemically or mechanically.' },
      { question: 'What material are modern high-compression cylinder head gaskets made of?', answer: 'Multi-Layer Steel (MLS).', explanation: 'Withstands extreme combustion pressures.' },
      { question: 'Why must oil drain plug copper crush washers be replaced during oil changes?', answer: 'They deform to seal the drain port and lose their crushing ability upon reuse.', explanation: 'Prevents oil pan leaks.' },
    ],
  },
  {
    id: 'sss-auto-mech-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'First Term',
    order: 4,
    title: 'Hand Tools, Measuring Instruments & Maintenance',
    summary: 'Spanners, Sockets, Screwdrivers, Vernier Calipers, Micrometers, Feeler Gauges and Tool Maintenance Protocols.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Professional automotive service relies on the correct application of hand tools and precision measuring instruments. Misusing a spanner or dropping a calibrated micrometer ruins tolerances and damages vehicle components. Learning proper tool handling, cleaning, and calibration ensures accurate diagnostic work.',
    definitions: [
      { term: 'Micrometer', meaning: 'A precision measuring instrument utilizing a calibrated screw to measure dimensions to thousandths of a millimeter.' },
      { term: 'Vernier Caliper', meaning: 'A versatile measuring tool with main scale and sliding vernier scale for inside, outside, and depth dimensions.' },
      { term: 'Feeler Gauge', meaning: 'A set of hardened steel blades of precise thicknesses used for measuring narrow component gaps.' },
      { term: 'Combination Spanner', meaning: 'A wrench featuring an open-ended jaw on one side and a closed ring (socket) on the other.' },
      { term: 'Socket Set', meaning: 'A collection of interchangeable hexagonal or bi-hex sockets driven by ratchets, breaker bars, and extension bars.' },
    ],
    formulas: [
      { label: 'Micrometer Reading Formula', expression: 'Total Reading = Sleeve Main Scale + Thimble Fractional Scale (+ Vernier Scale if equipped)', notes: 'Typically reads down to 0.01 mm or 0.001 inches.' },
      { label: 'Vernier Caliper Reading', expression: 'Total Reading = Main Scale Fixed Reading + (Vernier Line Coincidence × Least Count)', notes: 'Least count is typically 0.02 mm.' },
    ],
    sections: [
      {
        heading: 'Precision Measuring Instruments: Micrometers & Calipers',
        paragraphs: [
          'Engine rebuilding demands micro-metering. Outside micrometers measure crankshaft journal wear and piston diameters with 0.01 mm accuracy using a precision friction thimble. Vernier calipers measure brake rotor thickness, piston bore diameters, and component depths with equal versatility.',
          'Always clean measuring anvils before use, zero the instrument correctly, and avoid forcing tools onto components to prevent calibration drift.'
        ]
      },
      {
        heading: 'Hand Tool Safety, Selection & Maintenance',
        paragraphs: [
          'Use ring spanners or 6-point sockets whenever possible instead of open-ended wrenches to prevent rounding off rusted fastener heads. Never strike a non-impact wrench with a hammer, and keep all hand tools wiped clean of grease and oil to prevent slipping injuries.',
          'Store tools in organized toolboxes, inspect insulated electrical tools for damaged grips, and check torque wrenches for annual calibration.'
        ]
      }
    ],
    typesList: [
      { name: 'Outside Micrometer', example: 'Measuring crankshaft journal diameters.', description: 'High-precision spindle measuring instrument.' },
      { name: 'Vernier Caliper', example: 'Measuring brake disc thickness and bolt lengths.', description: 'Multi-purpose inside/outside/depth gauge.' },
      { name: 'Feeler Gauge', example: 'Checking valve lash clearance and spark plug gaps.', description: 'Stacked calibrated steel blades.' },
    ],
    characteristics: [
      'Micrometers use a ratcheting thimble to ensure consistent measuring pressure across different operators.',
      'Ring spanners grip all six flat sides of a hexagonal bolt, preventing head rounding.',
      'Feeler gauges must be kept lightly oiled to prevent rust without collecting abrasive grit.',
      'Impact sockets are forged from tough, low-carbon alloy steel designed to flex without shattering.',
    ],
    advantages: [
      'Precision measuring instruments reveal internal engine wear before catastrophic failure occurs.',
      'Correct hand tool selection saves time and prevents damaged fasteners.',
      'Proper tool maintenance ensures decades of reliable service in harsh workshop environments.',
    ],
    disadvantages: [
      'Dropping precision micrometers or calipers instantly ruins their calibration accuracy.',
      'Using worn or incorrect spanner sizes rounds off bolt heads, requiring tedious extraction work.',
      'High replacement cost for calibrated professional-grade measuring instruments.',
    ],
    table: {
      title: 'Precision Tools and Their Least Count Tolerances',
      headers: ['Tool Name', 'Typical Least Count / Accuracy', 'Primary Automotive Use'],
      rows: [
        ['Outside Micrometer', '0.01 mm (or 0.001 mm)', 'Measuring engine bearings and journals'],
        ['Vernier Caliper', '0.02 mm', 'Measuring brake rotors and cylinder bores'],
        ['Feeler Gauge', '0.03 mm to 1.00 mm blades', 'Setting valve clearances and spark plug gaps'],
        ['Dial Indicator', '0.01 mm', 'Measuring crankshaft end-play and brake disc runout'],
      ],
    },
    diagram: {
      title: 'Micrometer Reading Breakdown',
      ascii: [
        '  [Sleeve Main Scale: 25.00 mm] + [Thimble Scale: 0.38 mm] = [Total: 25.38 mm]',
      ].join('\n'),
      description: 'Summing sleeve and thimble readings on an outside micrometer.',
    },
    workedExamples: [
      {
        problem: 'A micrometer sleeve reads 12.00 mm and the thimble aligns at the 34th graduation (0.34 mm). Calculate the total measurement.',
        steps: [
          'Main sleeve scale reading = 12.00 mm',
          'Thimble scale reading = 0.34 mm',
          'Total measurement = 12.00 + 0.34 = 12.34 mm'
        ],
        answer: 'Total measured dimension is **12.34 mm**.'
      },
      {
        problem: 'Why should a 6-point socket be preferred over a 12-point socket when removing a tight, rusted suspension bolt?',
        steps: [
          '6-point sockets grip the flats of a hexagonal bolt head rather than the corners.',
          'This distributes force across a wider surface area, preventing the socket from slipping and rounding off rusted bolt corners.',
          'Conclusion: Always use 6-point sockets for high-torque or rusted fasteners.'
        ],
        answer: '6-point sockets grip bolt flats, preventing rounding on high-torque or rusted fasteners.'
      }
    ],
    keyPoints: [
      'Micrometers and vernier calipers provide high-precision measurements required for engine rebuilding.',
      'Always use ring or 6-point sockets to prevent rounding fastener heads.',
      'Protect precision measuring instruments from drops, dirt, and thermal expansion.',
      'Maintain clean, organized toolboxes and check torque wrenches for calibration regularly.',
    ],
    topicSummary:
      'Mastering precision measuring tools and hand tool protocols ensures accurate mechanical diagnostics and damage-free assembly.',
    practiceQuestions: [
      { question: 'What is the typical least count of a standard metric outside micrometer?', answer: '0.01 mm.', explanation: 'High-precision sleeve and thimble scale.' },
      { question: 'Why is a 6-point socket better than a 12-point socket for tight bolts?', answer: 'It grips bolt flats rather than corners, reducing risk of rounding off.', explanation: 'Wider surface contact area.' },
      { question: 'What tool is used to measure valve clearance (lash)?', answer: 'Feeler gauge.', explanation: 'Calibrated steel blades.' },
      { question: 'How should precision measuring tools be stored?', answer: 'In protective cases, clean, oiled lightly against rust, and un-clamped.', explanation: 'Prevents calibration drift and damage.' },
      { question: 'What is the purpose of the ratchet stop on a micrometer?', answer: 'To ensure consistent measuring pressure without over-tightening.', explanation: 'Applies slip clutch force.' },
      { question: 'What instrument measures small shaft axial play (end-play)?', answer: 'Dial indicator (dial gauge).', explanation: 'Measures small linear deflections.' },
    ],
  },
  {
    id: 'sss-auto-mech-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'First Term',
    order: 5,
    title: 'Power Tools and Garage Equipment',
    summary: 'Air Compressors, Impact Wrenches, Hydraulic Presses, Engine Cranes, Bench Grinders and Garage Service Equipment.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Automotive repair shops rely on heavy garage equipment to handle tasks beyond human physical strength. From compressed-air systems driving pneumatic impact wrenches to hydraulic workshop presses removing stubborn bushings and engine cranes lifting heavy blocks, mastering garage machinery is essential for heavy-duty service.',
    definitions: [
      { term: 'Air Compressor', meaning: 'A machine compressing atmospheric air into high-pressure storage tanks to power pneumatic shop tools.' },
      { term: 'Hydraulic Press', meaning: 'A workshop press using fluid pressure to exert immense tonnage for bending, straightening, and pressing bearings.' },
      { term: 'Engine Crane (Cherry Picker)', meaning: 'A mobile hydraulic lifting crane used to hoist engines out of vehicle engine bays safely.' },
      { term: 'Pneumatic Impact Wrench', meaning: 'An air-powered tool delivering rapid rotational hammer impacts to loosen stubborn nuts and bolts.' },
      { term: 'Parts Washer', meaning: 'A solvent-circulating tank used for cleaning grease and carbon off disassembled engine components.' },
    ],
    formulas: [
      { label: 'Hydraulic Press Force Multiplication', expression: 'Force Output (F₂) = Force Input (F₁) × (Area₂ ÷ Area₁)', notes: 'Pascal’s Law enables massive pressing force from modest hand pumping.' },
      { label: 'Air Compressor Delivery Rate', expression: 'CFM (Cubic Feet per Minute) required ≥ Sum of all simultaneously operated pneumatic tools', notes: 'Ensures compressor maintains air pressure during heavy use.' },
    ],
    sections: [
      {
        heading: 'Compressed Air Systems & Pneumatic Shop Tools',
        paragraphs: [
          'Compressed air is the lifeblood of modern garages, driving impact wrenches, air ratchets, spray guns, and tire inflators. Air compressors draw in air, compress it up to 8–10 bar (120–150 psi), and store it in receiver tanks. Always drain condensed moisture from compressor tanks daily to prevent pneumatic tool corrosion.',
          'Pneumatic impact wrenches speed up teardowns by delivering thousands of high-frequency hammer blows per minute, effortlessly spinning off rusted suspension and wheel fasteners.'
        ]
      },
      {
        heading: 'Heavy Garage Machinery: Hydraulic Presses & Engine Cranes',
        paragraphs: [
          'Pressing wheel bearings, suspension bushings, and gear shafts requires hydraulic shop presses capable of exerting 10 to 50 tons of force. Always wear safety glasses and use steel support blocks when pressing components, as overloaded metal parts can shatter violently.',
          'Engine cranes allow mechanics to hoist heavy iron and aluminum power plants out of engine bays safely when paired with leveler bars and sturdy engine stands.'
        ]
      }
    ],
    typesList: [
      { name: 'Pneumatic Impact Wrenches', example: 'Removing wheel lug nuts and suspension bolts instantly.', description: 'High-torque air-driven hammer tool.' },
      { name: 'Hydraulic Shop Presses', example: 'Pressing out worn wheel bearings and ball joints.', description: 'High-tonnage vertical fluid press.' },
      { name: 'Engine Cranes & Stands', example: 'Hoisting engine blocks for complete overhaul rebuilds.', description: 'Mobile hydraulic lifting and rotating stands.' },
    ],
    characteristics: [
      'Pneumatic tools require daily air-line oiler lubrication to protect internal air motors from wear.',
      'Hydraulic presses generate immense crushing force; keep hands clear of pressing plates.',
      'Engine cranes must never exceed their rated safe working load (SWL) limit.',
      'Parts washers use non-flammable aqueous solvents or safety cleaning fluids to prevent fire hazards.',
    ],
    advantages: [
      'Pneumatic and hydraulic equipment reduces physical fatigue and speeds up heavy repairs.',
      'Hydraulic presses allow precision removal and installation of tight interference-fit bearings.',
      'Engine cranes enable safe handling of heavy powertrain assemblies.',
    ],
    disadvantages: [
      'High initial investment and routine maintenance for air compressors and hydraulic seals.',
      'Pneumatic air lines and hoses present tripping and whipping hazards if ruptured.',
      'Misaligned pressing setups can bend con-rods or shatter steel bearing races dangerously.',
    ],
    table: {
      title: 'Major Garage Equipment and Safety Protocols',
      headers: ['Equipment Name', 'Primary Workshop Task', 'Key Safety Rule'],
      rows: [
        ['Air Compressor', 'Supply compressed air to pneumatic tools', 'Drain tank condensation daily; inspect hoses for bulges.'],
        ['Hydraulic Press', 'Pressing bearings, bushings, and gears', 'Wear safety glasses; use solid steel support blocks.'],
        ['Engine Crane', 'Hoisting engine blocks from vehicles', 'Never exceed SWL; secure load with leveler chains.'],
        ['Bench Grinder', 'Sharpening tools and cleaning metal', 'Always use eye shields and adjust tool rest close to wheel.'],
      ],
    },
    diagram: {
      title: 'Compressed Air Distribution Network',
      ascii:
        '  [Compressor Pump] ──► [Receiver Tank] ──► [Water Trap / Filter] ──► [Oiler] ──► [Air Tools]',
      description: 'Air treatment and distribution flow from compressor to shop floor.',
    },
    workedExamples: [
      {
        problem: 'A hydraulic press has a small pump piston of area 2 cm² and a large pressing ram of area 50 cm². If a force of 200 N is applied to the small piston, calculate the output pressing force.',
        steps: [
          'Pascal’s Law: F₂ = F₁ × (Area₂ ÷ Area₁)',
          'Substitute values: F₁ = 200 N, Area₁ = 2 cm², Area₂ = 50 cm²',
          'Calculation: F₂ = 200 × (50 ÷ 2) = 200 × 25 = 5,000 N'
        ],
        answer: 'Output pressing force is **5,000 N** (5 kN).'
      },
      {
        problem: 'Why is it important to drain water condensation from air compressor tanks daily?',
        steps: [
          'Compressed air holds moisture that condenses inside the receiver tank.',
          'If not drained, liquid water enters air lines, washing internal lubricating oil out of pneumatic tools and causing rust.',
          'Conclusion: Daily draining preserves tool life and prevents airline corrosion.'
        ],
        answer: 'To prevent water entering pneumatic tools, washing out lubricating oil, and causing internal rust.'
      }
    ],
    keyPoints: [
      'Compressed air systems power pneumatic impact wrenches, ratchets, and tire inflators.',
      'Drain moisture from air compressor receiver tanks daily to protect pneumatic tools.',
      'Hydraulic presses exert massive tonnage for pressing bearings and bushings safely.',
      'Always observe Safe Working Load (SWL) limits on engine cranes and lifting equipment.',
    ],
    topicSummary:
      'Heavy garage equipment—air compressors, hydraulic presses, and engine cranes—provides the mechanical advantage necessary for professional automotive service.',
    practiceQuestions: [
      { question: 'What is the primary power source for shop impact wrenches?', answer: 'Compressed air (pneumatic system).', explanation: 'Driven by air compressors.' },
      { question: 'Why must hydraulic press operators wear safety glasses?', answer: 'To protect eyes from shattering metal shards if a bearing or bushing shatters under high pressure.', explanation: 'High brittle steel tension hazard.' },
      { question: 'What law governs hydraulic press force multiplication?', answer: 'Pascal’s Law.', explanation: 'Pressure applied to enclosed fluid is transmitted undiminished.' },
      { question: 'Why should air compressor tanks be drained daily?', answer: 'To remove condensed water, preventing tool rust and internal tank corrosion.', explanation: 'Moisture accumulates during air compression.' },
      { question: 'What equipment is used to hoist an engine block out of a car?', answer: 'Engine crane (cherry picker).', explanation: 'Hydraulic lifting boom.' },
      { question: 'What device cleans grease and carbon off disassembled engine parts?', answer: 'Parts washer (solvent tank).', explanation: 'Circulates cleaning solvent.' },
    ],
  },
  {
    id: 'sss-auto-mech-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'First Term',
    order: 6,
    title: 'Automotive Metallurgy and Materials',
    summary: 'Ferrous and Non-Ferrous Metals, Cast Iron, Carbon Steels, Aluminum Alloys, Plastics, Composites and Heat Treatment Processes.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Automotive engineering is an exercise in materials science. From high-strength alloy steel crankshafts enduring massive torsional impacts to lightweight aluminum cylinder heads shedding heat and copper electrical wiring conducting current, selecting the correct material is vital for durability, safety, and fuel efficiency.',
    definitions: [
      { term: 'Ferrous Metal', meaning: 'A metal containing iron (e.g., cast iron, carbon steel, alloy steel), typically magnetic and susceptible to rust.' },
      { term: 'Non-Ferrous Metal', meaning: 'A metal containing no iron (e.g., aluminum, copper, brass, zinc), highly corrosion-resistant and lightweight.' },
      { term: 'Heat Treatment', meaning: 'Controlled heating and cooling processes (quenching, annealing, tempering) altering metal hardness and toughness.' },
      { term: 'Quenching', meaning: 'Rapid cooling of heated metal in water, oil, or air to lock in high hardness.' },
      { term: 'Tempering', meaning: 'Reheating quenched metal to a specific lower temperature to relieve brittleness and restore toughness.' },
    ],
    formulas: [
      { label: 'Carbon Content Classification', expression: 'Low Carbon (< 0.25% C) | Medium Carbon (0.25–0.6% C) | High Carbon (> 0.6% C)', notes: 'Carbon percentage dictates steel hardness and weldability.' },
      { label: 'Strength-to-Weight Ratio', expression: 'Specific Strength = Ultimate Tensile Strength ÷ Density', notes: 'Aluminum and carbon fiber maximize strength-to-weight ratios.' },
    ],
    sections: [
      {
        heading: 'Ferrous Versus Non-Ferrous Metals in Automotive Construction',
        paragraphs: [
          'Ferrous metals form the heavy-duty backbone of motor vehicles. Grey cast iron is widely used for engine blocks and brake rotors due to its excellent compressive strength, wear resistance, and vibration damping. Carbon and alloy steels (containing chromium, nickel, and molybdenum) are forged into high-stress components like crankshafts, connecting rods, and axle shafts.',
          'Non-ferrous metals like aluminum alloys provide lightweight alternatives for cylinder heads, pistons, intake manifolds, and body panels, significantly reducing vehicle weight to improve fuel economy. Copper is indispensable for electrical wiring, radiator cores, and battery cables.'
        ]
      },
      {
        heading: 'Heat Treatment Processes: Annealing, Quenching and Tempering',
        paragraphs: [
          'Heat treatment alters internal crystalline grain structures to optimize mechanical properties. Annealing softens work-hardened metals, making them ductile for machining. Quenching heats steel above its critical transformation temperature and cools it rapidly in oil or water to achieve extreme hardness (like cutting tools and gear teeth).',
          'Because quenched steel is glass-brittle, it undergoes subsequent tempering—reheating to a controlled lower temperature—to balance hardness with toughness, preventing sudden fracture under shock loads.'
        ]
      }
    ],
    typesList: [
      { name: 'Grey Cast Iron', example: 'Engine cylinder blocks and brake discs.', description: 'High wear resistance and vibration damping.' },
      { name: 'Aluminum Alloys', example: 'Pistons, cylinder heads, and wheel rims.', description: 'Lightweight, excellent thermal conductivity.' },
      { name: 'High-Strength Alloy Steels', example: 'Crankshafts, transmission gears, and axle shafts.', description: 'High tensile strength and fatigue resistance.' },
    ],
    characteristics: [
      'Ferrous metals rust when exposed to moisture and oxygen unless painted, plated, or oiled.',
      'Aluminum forms a thin protective oxide layer preventing deep corrosion.',
      'High-carbon steels can be hardened significantly via heat treatment but are difficult to weld.',
      'Plastics and composites (fiberglass, carbon fiber) reduce weight and resist chemical corrosion.',
    ],
    advantages: [
      'Alloy steels provide exceptional tensile strength and fatigue endurance under cyclic loads.',
      'Aluminum alloys reduce vehicle weight by up to 40% compared to cast iron components.',
      'Heat treatment allows manufacturers to tailor metal hardness and toughness for specific applications.',
    ],
    disadvantages: [
      'Ferrous metals are heavy, increasing vehicle fuel consumption if overused.',
      'Quenched high-carbon steels are brittle and shatter if subjected to sudden impact loads without tempering.',
      'Aluminum expands significantly under heat, requiring precise engine clearance designs.',
    ],
    table: {
      title: 'Common Automotive Materials and Applications',
      headers: ['Material', 'Key Properties', 'Automotive Component Example'],
      rows: [
        ['Grey Cast Iron', 'Wear resistant, vibration damping, castable', 'Engine block, brake discs, clutch pressure plates'],
        ['Aluminum Alloy', 'Lightweight, high thermal conductivity', 'Pistons, cylinder heads, wheels, intake manifolds'],
        ['Alloy Steel (Cr-Mo)', 'High tensile strength, toughness', 'Crankshafts, con-rods, axle shafts, gears'],
        ['Copper', 'High electrical and thermal conductivity', 'Wiring harnesses, radiator fins, motor windings'],
      ],
    },
    diagram: {
      title: 'Heat Treatment Cycle (Quenching & Tempering)',
      ascii:
        '  [Heat to Critical Temp] ──► [Quench in Oil/Water (Hard)] ──► [Temper (Tough)]',
      description: 'The metallurgical heat treatment sequence balancing hardness and toughness.',
    },
    workedExamples: [
      {
        problem: 'Why are engine cylinder blocks made of cast iron or aluminum rather than pure low-carbon steel?',
        steps: [
          'Cast iron offers exceptional wear resistance against sliding pistons, excellent vibration damping, and low cost.',
          'Aluminum offers lightweight properties and superior heat dissipation, reducing overall vehicle weight.',
          'Low-carbon steel lacks the castability, wear resistance, and damping properties required for cylinder bores.'
        ],
        answer: 'Cast iron provides superior wear resistance and damping; aluminum provides lightweight thermal dissipation.'
      },
      {
        problem: 'What is the purpose of tempering quenched high-carbon steel?',
        steps: [
          'Quenching steel makes it extremely hard but also glass-brittle.',
          'Tempering involves reheating the quenched steel to a controlled lower temperature.',
          'This relieves internal stresses, reducing brittleness while retaining high toughness and strength.'
        ],
        answer: 'Tempering relieves brittleness in quenched steel, restoring toughness and impact resistance.'
      }
    ],
    keyPoints: [
      'Ferrous metals contain iron (cast iron, steels); non-ferrous metals do not (aluminum, copper).',
      'Cast iron is prized for engine blocks and brake rotors; alloy steels for crankshafts and gears.',
      'Aluminum alloys reduce vehicle weight and improve thermal conductivity.',
      'Heat treatment (quenching and tempering) customizes steel hardness and toughness.',
    ],
    topicSummary:
      'Automotive metallurgy balances ferrous and non-ferrous materials with specialized heat treatments to achieve optimal strength, weight, and wear resistance.',
    practiceQuestions: [
      { question: 'What is the difference between ferrous and non-ferrous metals?', answer: 'Ferrous metals contain iron; non-ferrous metals contain no iron.', explanation: 'Iron content distinction.' },
      { question: 'Why is grey cast iron widely used for engine cylinder blocks?', answer: 'It offers excellent wear resistance, compressive strength, and vibration damping.', explanation: 'Ideal sliding friction properties.' },
      { question: 'What is the purpose of quenching heated steel?', answer: 'To cool it rapidly and lock in extreme hardness.', explanation: 'Microstructural transformation.' },
      { question: 'Why must quenched steel undergo tempering?', answer: 'To relieve brittleness and restore toughness against impact fracture.', explanation: 'Balances hardness with impact resilience.' },
      { question: 'What non-ferrous metal is universally used for electrical wiring harnesses?', answer: 'Copper.', explanation: 'High electrical conductivity.' },
      { question: 'What is the main advantage of aluminum alloy cylinder heads over cast iron?',     answer: 'Lighter weight and superior thermal conductivity (heat dissipation).', explanation: 'Improves efficiency and cooling.' },
    ],
  },
  {
    id: 'sss-auto-mech-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'First Term',
    order: 7,
    title: 'Vehicle Servicing and Preventive Maintenance',
    summary: 'Scheduled Maintenance Intervals, Fluid Checks, Filter Replacements, Lubrication Points and Pre-Trip Inspections.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Preventive maintenance is the lifeblood of automotive reliability. Regular servicing—changing engine oil, replacing air and fuel filters, inspecting brake pads, and checking fluid levels—prevents minor wear from escalating into expensive mechanical breakdowns. Mastering scheduled maintenance protocols ensures safe, dependable vehicle operation.',
    definitions: [
      { term: 'Preventive Maintenance', meaning: 'Scheduled servicing and inspections performed to keep vehicles in peak operating condition and prevent unexpected failures.' },
      { term: 'Service Interval', meaning: 'The mileage or time duration recommended by manufacturers between routine service operations (e.g., every 5,000 km).' },
      { term: 'FLATOUT Check (FLOC)', meaning: 'Pre-trip inspection protocol checking Fuel, Lights, Oil, Tires, Water (coolant), Outfits (belts), and Controls.' },
      { term: 'Engine Flushing', meaning: 'Circulating chemical cleaning agents through an engine oil system to dissolve accumulated sludge prior to an oil change.' },
      { term: 'Consumables', meaning: 'Vehicle parts replaced regularly during service, including oil filters, air filters, spark plugs, and brake fluid.' },
    ],
    formulas: [
      { label: 'Service Mileage Interval Rule', expression: 'Standard Oil Change Interval = 5,000 km (Mineral) to 10,000+ km (Synthetic)', notes: 'Severe dusty driving conditions (like tropical African dust) require halved service intervals.' },
      { label: 'Tire Tread Wear Limit', expression: 'Legal Minimum Tread Depth = 1.6 mm (Safety Indicator Bars)', notes: 'Worn tires drastically increase hydroplaning risk in wet weather.' },
    ],
    sections: [
      {
        heading: 'Routine Service Operations: Fluids, Filters and Lubrication',
        paragraphs: [
          'Routine service follows structured checklists. Mechanics drain old engine oil while warm, replace the spin-on oil filter, and refill with fresh oil matching manufacturer viscosity specs. Air filters are inspected and blown out or replaced to prevent dust ingestion into cylinders.',
          'Additional service operations include checking automatic transmission fluid (ATF), power steering fluid, brake fluid moisture content, battery electrolyte levels, and greasing chassis suspension pivot joints.'
        ]
      },
      {
        heading: 'Pre-Trip Inspections & Severe Service Operating Conditions',
        paragraphs: [
          'Pre-trip inspections safeguard drivers on long journeys. Technicians and drivers verify tire pressures, inspect brake pedal feel, test all exterior lighting, and check coolant and windshield washer levels.',
          'Operating in severe conditions—such as heavy urban traffic idling, dusty unpaved roads, or towing heavy loads—accelerates oil degradation and filter clogging, necessitating doubled service frequency.'
        ]
      }
    ],
    typesList: [
      { name: 'Minor Service (A Service)', example: 'Engine oil change, filter replacement, fluid top-ups, and multi-point safety inspection.', description: 'Performed every 5,000 km.' },
      { name: 'Major Service (B Service)', example: 'Spark plug replacement, fuel filter, coolant flush, brake fluid flush, and belt inspections.', description: 'Performed every 20,000 to 40,000 km.' },
      { name: 'Pre-Trip Inspection', example: 'Checking tires, lights, fluid levels, and belts before long journeys.', description: 'Daily or pre-journey safety check.' },
    ],
    characteristics: [
      'Fresh engine oil maintains lubricating film strength and suspends microscopic combustion soot.',
      'Brake fluid absorbs atmospheric moisture over time, lowering its boiling point and causing spongy pedal feel.',
      'Tire pressure should always be checked when tires are cold before driving.',
      'Chassis grease fittings (zerk fittings) require regular grease gun lubrication to prevent steering joint wear.',
    ],
    advantages: [
      'Scheduled preventive maintenance extends vehicle lifespan past 300,000+ kilometers.',
      'Fresh oil and clean filters optimize fuel economy and minimize exhaust emissions.',
      'Early detection of worn brake pads or frayed belts prevents dangerous highway breakdowns.',
    ],
    disadvantages: [
      'Neglecting routine oil changes leads to sludge formation, oil starvation, and seized engines.',
      'Deferred maintenance accumulates expensive repair bills that far exceed routine service costs.',
      'Harsh driving environments require increased spending on frequent filter replacements.',
    ],
    table: {
      title: 'Automotive Maintenance Schedule Matrix',
      headers: ['Service Operation', 'Recommended Interval', 'Purpose / Benefit'],
      rows: [
        ['Engine Oil & Filter Change', '5,000 km – 10,000 km', 'Removes combustion contaminants, protects bearings'],
        ['Air Filter Replacement', '15,000 km – 30,000 km', 'Ensures clean airflow, optimizes fuel economy'],
        ['Brake Fluid Flush', 'Every 2 Years', 'Prevents vapor lock and internal brake line corrosion'],
        ['Coolant System Flush', 'Every 40,000 km – 60,000 km', 'Prevents engine overheating and internal radiator scale'],
      ],
    },
    diagram: {
      title: 'Routine Service Inspection Flow',
      ascii:
        '  [Check Fluids] ──► [Replace Filters] ──► [Inspect Brakes/Tires] ──► [Grease Chassis] ──► [Road Test]',
      description: 'Systematic workflow during a comprehensive vehicle service.',
    },
    workedExamples: [
      {
        problem: 'A vehicle operates primarily on dusty unpaved rural roads. Manufacturer manual specifies a 10,000 km oil change interval for normal driving. What adjusted service interval should be followed?',
        steps: [
          'Dusty unpaved roads fall under "Severe Service" operating conditions.',
          'Severe service schedules generally halve normal maintenance intervals to protect engines from abrasive dust ingestion.',
          'Adjusted interval: 10,000 km ÷ 2 = 5,000 km.'
        ],
        answer: 'Halve the interval to **5,000 km** due to severe dust operating conditions.'
      },
      {
        problem: 'Why must brake fluid be flushed and replaced every two years regardless of vehicle mileage?',
        steps: [
          'Brake fluid is hygroscopic, meaning it absorbs moisture from the atmosphere over time.',
          'Water lowers the boiling point of brake fluid, causing "vapor lock" (spongy brakes) during heavy braking.',
          'Conclusion: Routine flushing removes moisture and prevents internal brake line corrosion.'
        ],
        answer: 'Brake fluid absorbs atmospheric moisture, lowering its boiling point and causing spongy brake performance.'
      }
    ],
    keyPoints: [
      'Preventive maintenance schedules prevent minor wear from causing major mechanical breakdowns.',
      'Routine service includes engine oil and filter changes, fluid checks, and multi-point safety inspections.',
      'Severe operating conditions (dust, towing, idling) require halved maintenance intervals.',
      'Brake fluid must be flushed every two years due to moisture absorption (hygroscopic nature).',
    ],
    topicSummary:
      'Regular servicing and preventive maintenance ensure maximum vehicle reliability, fuel efficiency, and safety on the road.',
    practiceQuestions: [
      { question: 'What is the primary purpose of preventive maintenance?', answer: 'To keep vehicles reliable and prevent unexpected mechanical breakdowns.', explanation: 'Proactive component servicing.' },
      { question: 'Why must brake fluid be replaced periodically?', answer: 'It is hygroscopic and absorbs moisture, which lowers its boiling point.', explanation: 'Prevents vapor lock.' },
      { question: 'How do dusty driving conditions affect oil change intervals?', answer: 'They require halved service intervals due to abrasive dust ingestion.', explanation: 'Severe service schedule.' },
      { question: 'What components are replaced during a standard minor service?', answer: 'Engine oil and oil filter (along with fluid top-ups and safety inspection).', explanation: 'Routine fluid maintenance.' },
      { question: 'What is the legal minimum tire tread depth for safety?', answer: '1.6 mm.', explanation: 'Indicated by tread wear indicator bars.' },
      { question: 'Why should tire pressures be checked when tires are cold?', answer: 'Driving heats tires, raising internal air pressure and giving false high readings.', explanation: 'Cold pressure baseline.' },
    ],
  },
  {
    id: 'sss-auto-mech-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'First Term',
    order: 8,
    title: 'Workshop Environmental Safety and Waste Disposal',
    summary: 'Hazardous Automotive Wastes, Used Engine Oil Recycling, Coolant Disposal, Battery Acid Neutralization, Lead-Acid Battery Recycling and Shop Cleanliness.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Automotive workshops generate hazardous waste materials—used engine oil, toxic antifreeze coolant, spent lead-acid batteries, oily rags, and chemical solvents—that pose severe threats to human health and local ecosystems if dumped carelessly. Mastering environmental safety, spill containment, and legal waste recycling is a professional responsibility for every technician.',
    definitions: [
      { term: 'Hazardous Waste', meaning: 'Waste materials possessing toxic, flammable, corrosive, or reactive properties that require specialized disposal.' },
      { term: 'Used Engine Oil Recycling', meaning: 'Processing spent motor oil to remove contaminants so it can be reused as base lubricating oil or fuel.' },
      { term: 'Lead-Acid Battery', meaning: 'A rechargeable electrochemical battery containing lead plates and corrosive sulfuric acid electrolyte.' },
      { term: 'Spill Containment Kit', meaning: 'Absorbent pads, booms, and neutralizing powders kept ready in workshops to clean up accidental chemical spills.' },
      { term: 'Ethylene Glycol', meaning: 'The toxic sweet-tasting chemical base in traditional antifreeze coolant that is lethal if ingested by pets or humans.' },
    ],
    formulas: [
      { label: 'Battery Acid Neutralization', expression: 'Sulfuric Acid (H₂SO₄) + Baking Soda (NaHCO₃) → Sodium Sulfate + Water + Carbon Dioxide (CO₂)', notes: 'Neutralizes spilled battery acid safely before washing away.' },
      { label: 'Environmental Compliance Principle', expression: 'Zero Illegal Dumping = Proper Segregation + Certified Recycler Handover', notes: 'Protects groundwater tables and soil fertility from heavy metal pollution.' },
    ],
    sections: [
      {
        heading: 'Managing Automotive Hazardous Wastes: Oil, Coolant & Solvents',
        paragraphs: [
          'Workshops produce significant fluid waste. Used engine oil must never be poured down drains or onto soil, as a single liter of oil can contaminate millions of liters of fresh groundwater. Store used oil in sealed drums and hand it over to certified recycling refineries.',
          'Spent antifreeze coolant contains toxic ethylene glycol, which attracts animals with its sweet taste but causes fatal kidney failure. Collect coolant in dedicated containers. Parts-washer solvents must be recycled via licensed environmental contractors.'
        ]
      },
      {
        heading: 'Lead-Acid Battery Handling & Spill Neutralization',
        paragraphs: [
          'Lead-acid batteries contain toxic lead and corrosive sulfuric acid. Store spent batteries upright on wooden pallets in well-ventilated areas to prevent hydrogen gas accumulation, and return them to licensed battery recyclers for lead reclamation.',
          'If battery acid spills onto shop floors, neutralize it immediately with sodium bicarbonate (baking soda) or lime powder before absorbing and wiping the area clean with water.'
        ]
      }
    ],
    typesList: [
      { name: 'Used Engine & Gear Oils', example: 'Recycled into re-refined lubricants or industrial burner fuel.', description: 'Major workshop liquid hazardous waste.' },
      { name: 'Lead-Acid Batteries', example: 'Recycled for lead plates and plastic casing recovery.', description: 'Corrosive and heavy metal hazard.' },
      { name: 'Aqueous Parts Washer Solvents', example: 'Biodegradable degreasers replacing toxic petroleum solvents.', description: 'Eco-friendly cleaning chemicals.' },
    ],
    characteristics: [
      'Used engine oil contains heavy metal particulates, unburnt fuel, and carcinogenic combustion byproducts.',
      'Sulfuric acid in batteries burns skin and destroys clothing instantly upon contact.',
      'Oily rags must be stored in self-closing metal pedal bins to prevent spontaneous combustion fires.',
      'Workshops must maintain spill kits containing absorbent materials and neutralizing agents.',
    ],
    advantages: [
      'Proper waste recycling conserves natural resources and prevents toxic groundwater contamination.',
      'Adhering to environmental safety laws protects workshop owners from heavy regulatory fines and lawsuits.',
      'Neutralizing chemical spills promptly prevents slip hazards and skin burns among staff.',
    ],
    disadvantages: [
      'Compliance and certified waste disposal collection services incur recurring business costs.',
      'Storage of large volumes of used oil and batteries requires dedicated fire-safe warehouse space.',
      'Negligence in waste handling leads to severe environmental destruction and ecosystem damage.',
    ],
    table: {
      title: 'Automotive Hazardous Wastes and Proper Disposal Methods',
      headers: ['Waste Material', 'Primary Hazard', 'Approved Disposal / Recycling Method'],
      rows: [
        ['Used Engine Oil', 'Heavy metals, carcinogens, water pollution', 'Store in sealed drums; send to certified used-oil recyclers.'],
        ['Lead-Acid Batteries', 'Lead toxicity, corrosive sulfuric acid', 'Store upright on pallets; return to battery recyclers.'],
        ['Ethylene Glycol Coolant', 'Toxic poisoning if ingested', 'Collect in sealed containers; process via chemical recyclers.'],
        ['Oily Rags & Absorbents', 'Spontaneous combustion fire risk', 'Store in self-closing metal safety bins; professional pickup.'],
      ],
    },
    diagram: {
      title: 'Workshop Hazardous Waste Segregation',
      ascii:
        '  [Used Oil Drum]   [Battery Pallet]   [Coolant Jug]   [Oily Rag Safety Bin]',
      description: 'Dedicated waste storage stations preventing environmental contamination.',
    },
    workedExamples: [
      {
        problem: 'A technician accidentally spills a quantity of corrosive battery acid (sulfuric acid) onto the workshop concrete floor. What immediate chemical step should be taken before cleaning?',
        steps: [
          'Sulfuric acid is highly corrosive and dangerous to wash straight into stormwater drains.',
          'Apply sodium bicarbonate (baking soda) or neutralizing powder liberally over the spill.',
          'Watch for fizzing/bubbling as the acid is neutralized into harmless salts and water, then absorb and clean safely.'
        ],
        answer: 'Apply baking soda (sodium bicarbonate) to neutralize the acid before clean-up and disposal.'
      },
      {
        problem: 'Why is it strictly forbidden to pour used engine oil into soil or municipal storm drains?',
        steps: [
          'Used engine oil contains toxic heavy metals, polycyclic aromatic hydrocarbons, and micro-contaminants.',
          'Pouring oil onto soil or drains contaminates underground aquifers, poisons aquatic life, and destroys soil fertility.',
          'Conclusion: Always collect and send used oil to certified recycling facilities.'
        ],
        answer: 'It contaminates groundwater tables, poisons aquatic ecosystems, and violates environmental protection laws.'
      }
    ],
    keyPoints: [
      'Automotive workshops generate hazardous wastes including used oil, antifreeze, and lead-acid batteries.',
      'Used engine oil must be stored in sealed drums and handed over to certified recyclers.',
      'Neutralize spilled battery acid with baking soda before cleaning.',
      'Store oily rags in self-closing metal safety bins to prevent spontaneous combustion fires.',
    ],
    topicSummary:
      'Environmental safety and hazardous waste management ensure automotive service operations protect local ecosystems, groundwater, and human health.',
    practiceQuestions: [
      { question: 'Why must used engine oil never be dumped into soil or drains?', answer: 'It contaminates groundwater tables and poisons ecosystems with heavy metals.', explanation: 'Severe environmental pollutant.' },
      { question: 'What chemical is used to neutralize spilled battery sulfuric acid?', answer: 'Sodium bicarbonate (baking soda) or lime powder.', explanation: 'Acid-base neutralization reaction.' },
      { question: 'How should oily shop rags be stored to prevent fires?', answer: 'In self-closing metal safety bins.', explanation: 'Prevents spontaneous combustion.' },
      { question: 'What toxic chemical base in antifreeze is lethal if ingested?', answer: 'Ethylene glycol.', explanation: 'Poisonous sweet-tasting alcohol.' },
      { question: 'How should spent lead-acid batteries be stored prior to recycling?', answer: 'Stored upright on wooden pallets in a well-ventilated area.', explanation: 'Prevents acid leaks and hydrogen gas buildup.' },
      { question: 'What agency enforces environmental and pollution standards in Nigeria?', answer: 'NESREA (National Environmental Standards and Regulations Enforcement Agency).', explanation: 'Environmental regulatory body.' },
    ],
  },
];
