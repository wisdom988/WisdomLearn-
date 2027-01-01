import type { ExtraSubjectTopic } from '../../types';

export const ELECTRICAL_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-electrical-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'Third Term',
    order: 1,
    title: 'Fault Diagnosis and Rectification in Electrical Installations',
    summary: 'Systematic Fault Finding, Open Circuits, Short Circuits, Earth Faults, Insulation Breakdown and Diagnostic Instruments.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Fault diagnosis is the systematic process of locating and rectifying malfunctions in electrical installations. Electricians must apply logical troubleshooting methodologies—using multimeters, insulation resistance testers, and continuity meters—to identify open circuits, short circuits, and dangerous earth faults safely.',
    definitions: [
      { term: 'Fault Diagnosis', meaning: 'The systematic investigation and localization of electrical malfunctions or failures within an installation.' },
      { term: 'Earth Fault', meaning: 'An accidental electrical contact between a live conductor and the protective earth or metal frame.' },
      { term: 'Insulation Breakdown', meaning: 'The degradation of cable insulation allowing leakage current or short-circuits to occur.' },
      { term: 'Megohmmeter', meaning: 'A high-voltage DC resistance tester used to measure insulation resistance in megaohms.' },
      { term: 'Half-Split Method', meaning: 'A diagnostic testing strategy that isolates faults by testing the midpoint of a circuit.' },
    ],
    formulas: [
      { label: 'Ohm’s Law Fault Tracing', expression: 'Fault Resistance = Measured Voltage Drop / Measured Fault Current', notes: 'Diagnoses high-resistance joints.' },
      { label: 'Insulation Resistance Pass Threshold', expression: 'Insulation Resistance ≥ 1.0 MΩ (Tested at 500V DC)', notes: 'Below this indicates insulation degradation or moisture.' },
    ],
    sections: [
      {
        heading: 'Systematic Fault-Finding Methodologies',
        paragraphs: [
          'Effective troubleshooting starts with gathering symptoms: ask the client what failed and check for tripped MCBs or RCDs. Perform dead tests using a digital multimeter (DMM) to test for continuity and isolation.',
          'Use the Half-Split Method on complex radial circuits: test the midpoint junction to divide the search space in half, rapidly isolating the faulty section.'
        ]
      },
      {
        heading: 'Common Electrical Faults & Rectification',
        paragraphs: [
          'Open-circuit faults (broken wires, blown fuses) result in zero current and infinite resistance. Short-circuit faults (melted insulation, crossed wires) draw excessive current, blowing fuses instantly.',
          'Earth faults occur when live conductors touch earthed metal casings, tripping 30mA RCDs immediately to prevent electrocution.'
        ]
      }
    ],
    typesList: [
      { name: 'Open-Circuit Faults', description: 'Broken conductors interrupting current flow.', example: 'Loose terminal screws and broken cable strands.' },
      { name: 'Short-Circuit Faults', description: 'Low-resistance contact between live and neutral/earth.', example: 'Melted insulation and bridged copper traces.' },
      { name: 'Earth Faults', description: 'Leakage current flowing from live to protective earth.', example: 'Moisture inside outdoor waterproof sockets.' },
    ],
    characteristics: [
      'Open circuits show infinite resistance (OL) and zero current flow.',
      'Short circuits show near-zero resistance, blowing fuses and tripping MCBs.',
      'Earth faults trigger 30mA RCDs instantly to protect against electrocution.',
      'Systematic testing prevents guesswork and ensures safe restoration of power.',
    ],
    advantages: [
      'Reduces troubleshooting repair time and prevents unnecessary component replacement.',
      'Ensures safe restoration of power without fire or shock hazards.',
      'Builds technician competence in complex fault isolation.',
    ],
    disadvantages: [
      'Intermittent faults caused by thermal expansion can be difficult to replicate.',
      'Working on live troubleshooting requires rigorous PPE and insulated tooling.',
      'Lack of as-built electrical drawings complicates commercial fault tracing.',
    ],
    table: {
      title: 'Electrical Fault Types, Symptoms and Diagnostic Procedures',
      headers: ['Fault Type', 'Circuit Symptom', 'DMM Test Result', 'Rectification Action'],
      rows: [
        ['Open Circuit', 'Appliance dead, zero current', 'Infinite resistance (OL)', 'Trace broken wire; retighten loose terminal screws'],
        ['Short Circuit', 'MCB trips instantly / Fuse blows', 'Near-zero resistance (0 Ω)', 'Locate fused conductors; replace damaged cable section'],
        ['Earth Fault', 'RCD trips immediately upon power-up', 'Low resistance live-to-earth', 'Check for moisture, damaged insulation, or pinched cables'],
        ['High-Resistance Joint', 'Overheating switch / Dim lighting', 'Measurable resistance across joint', 'Clean terminal contacts; recrimp and retighten securely'],
      ],
    },
    diagram: {
      title: 'Half-Split Troubleshooting Method Flowchart',
      ascii:
        '   [Source] ──► [Test Point A (Midpoint)] ──► [Load]\n' +
        '                ├── If OK: Fault is in second half\n' +
        '                └── If Bad: Fault is in first half',
      description: 'Half-split diagnostic strategy for rapid circuit fault localization.',
    },
    workedExamples: [
      {
        problem: 'An RCD trips instantly every time a socket circuit is energized. What type of fault is indicated, and how should it be tested?',
        steps: [
          'RCD tripping upon energization indicates an earth leakage fault (live or neutral touching earth).',
          'Testing: Isolate the circuit, disconnect loads, and perform an insulation resistance test using a 500V DC megohmmeter between live conductors and earth.',
          'A reading below 1.0 MΩ pinpoints the insulation fault.'
        ],
        answer: 'Indicates an earth leakage fault; test using a 500V DC insulation resistance tester.'
      },
      {
        problem: 'A ceiling light fails to switch ON, but the circuit MCB is not tripped. Using a DMM, what initial test should be performed?',
        steps: [
          'Non-tripped MCB with dead light points to an open-circuit fault.',
          'Testing: Isolate power (safe isolation), then use a DMM on continuity mode to check continuity of live and neutral conductors from switch to lamp holder.'
        ],
        answer: 'Perform a dead continuity test to check for an open-circuit break in the live or neutral conductor.'
      }
    ],
    keyPoints: [
      'Fault diagnosis is a systematic process of locating and rectifying electrical malfunctions.',
      'Open circuits show infinite resistance; short-circuits show near-zero resistance and trip MCBs.',
      'Earth faults trigger RCDs instantly and are diagnosed using 500V DC insulation testers.',
      'The Half-Split Method accelerates fault tracing on long radial circuits.',
    ],
    topicSummary:
      'Mastering fault diagnosis and rectification ensures safe, rapid restoration of power in electrical installations.',
    practiceQuestions: [
      { question: 'What does an open-circuit fault indicate on a DMM continuity test?', answer: 'Infinite resistance (OL), indicating a broken wire or loose terminal.', explanation: 'Incomplete conductive path.' },
      { question: 'What fault causes an RCD to trip instantly upon circuit energization?', answer: 'An earth fault (leakage between live/neutral and protective earth).', explanation: 'Imbalance triggers 30mA RCD.' },
      { question: 'What instrument tests cable insulation degradation at 500V DC?', answer: 'High-voltage insulation megohmmeter.', explanation: 'Measures megaohm resistance.' },
      { question: 'What is the Half-Split method in troubleshooting?', answer: 'Testing the midpoint of a circuit to determine which half contains the fault.', explanation: 'Cuts search space in half.' },
      { question: 'What causes a short-circuit fault?', answer: 'A low-resistance connection between live and neutral/earth conductors.', explanation: 'Causes excessive current and trips breaker.' },
      { question: 'Why might a loose terminal screw cause overheating?', answer: 'It creates a high-resistance joint that generates heat under load (P = I²R).', explanation: 'High resistance at contact point.' },
    ],
  },
  {
    id: 'sss-electrical-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'Third Term',
    order: 2,
    title: 'Special Installations and Hazardous Locations (Ex)',
    summary: 'Hazardous Areas, ATEX Classifications, Intrinsic Safety, Splashproof Bathrooms (IP Codes) and Explosion-Proof Equipment.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Certain environments—such as petroleum refineries, grain silos, chemical plants, and domestic bathrooms—present extreme hazards where electrical sparks can ignite explosive gases, dust, or moisture. Understanding ATEX classifications, Intrinsic Safety, and Ingress Protection (IP) ratings is vital for safe installation design.',
    definitions: [
      { term: 'Hazardous Area', meaning: 'An area where potentially explosive atmospheres (gases, vapors, dusts) exist or may exist.' },
      { term: 'Intrinsic Safety (Ex i)', meaning: 'A protection technique where electrical energy in circuits is restricted below levels capable of causing ignition.' },
      { term: 'IP Rating (Ingress Protection)', meaning: 'A standardized code (e.g., IP65) rating enclosure protection against solid dust (first digit) and liquids (second digit).' },
      { term: 'ATEX Directive', meaning: 'European Union directives regulating equipment and protective systems intended for use in explosive atmospheres.' },
      { term: 'Zone Classification', meaning: 'Categorizing hazardous locations based on the frequency and duration of explosive atmospheres.' },
    ],
    formulas: [
      { label: 'IP Code Meaning (e.g., IP65)', expression: 'Digit 6 = Dust-tight (Complete protection against contact) | Digit 5 = Protected against water jets', notes: 'Higher digits indicate superior environmental sealing.' },
      { label: 'Intrinsic Safety Energy Limit', expression: 'Energy Storage (Inductance/Capacitance) < Ignition Spark Threshold', notes: 'Prevents sparking arcs in explosive gases.' },
    ],
    sections: [
      {
        heading: 'Hazardous Area Classifications, ATEX & Intrinsic Safety',
        paragraphs: [
          'Hazardous locations are zoned by explosion risk: Zone 0 (explosive gas present continuously); Zone 1 (explosive gas present frequently during normal operation); Zone 2 (explosive gas present only under abnormal failure conditions).',
          'Intrinsically safe (Ex i) circuits limit electrical voltage and current so low that any resulting spark or thermal effect lacks sufficient energy to ignite surrounding explosive gases.'
        ]
      },
      {
        heading: 'Ingress Protection (IP Codes) in Special Locations (Bathrooms)',
        paragraphs: [
          'Domestic bathrooms are divided into zones based on water splash risks (Zone 0 inside bathtub; Zone 1 directly above bath; Zone 2 splash zone). Electrical accessories in these zones require strict IP ratings (e.g., IP44 or IP65 splashproof covers) and mandatory 30mA RCD protection.',
          'IP ratings use two digits: first digit (0–6) for dust; second digit (0–8) for moisture.'
        ]
      }
    ],
    typesList: [
      { name: 'Intrinsically Safe Circuits (Ex i)', description: 'Low-energy circuits incapable of producing ignition sparks.', example: 'Petrochemical plant instrumentation sensors.' },
      { name: 'Flameproof Enclosures (Ex d)', description: 'Robust enclosures containing and cooling internal explosions.', example: 'Explosion-proof motor junction boxes.' },
      { name: 'Splashproof IP65 Accessories', description: 'Dust-tight and water-jet-protected electrical enclosures.', example: 'Outdoor waterproof sockets and bathroom fittings.' },
    ],
    characteristics: [
      'Hazardous zones are classified as Zone 0, 1, or 2 for gases, and Zone 20, 21, or 22 for combustible dusts.',
      'Intrinsically safe circuits restrict electrical energy below explosive ignition thresholds.',
      'IP65 enclosures are dust-tight and protected against low-pressure water jets.',
      'Domestic bathrooms require specialized IP-rated accessories and RCD protection.',
    ],
    advantages: [
      'Prevents catastrophic explosions and fires in petrochemical and industrial plants.',
      'Ensures safe electrical operation in wet domestic environments like bathrooms and swimming pools.',
      'Provides standardized global compliance for hazardous area equipment.',
    ],
    disadvantages: [
      'Specialized explosion-proof (Ex d) and intrinsically safe equipment carry high capital costs.',
      'Installation errors (e.g., leaving an explosion-proof cover bolt loose) compromise entire safety ratings.',
      'Stringent inspection and maintenance documentation requirements.',
    ],
    table: {
      title: 'Ingress Protection (IP) Code Meaning and Ratings',
      headers: ['First Digit (Solids / Dust)', 'Protection Level', 'Second Digit (Liquids / Water)', 'Protection Level'],
      rows: [
        ['IP5x', 'Dust-protected (limited ingress)', 'IPx4', 'Protected against splashing water from any direction'],
        ['IP6x', 'Dust-tight (no ingress)', 'IPx5', 'Protected against water jets from any direction'],
        ['-', '-', 'IPx7', 'Protected against temporary water immersion'],
        ['-', '-', 'IPx8', 'Protected against continuous submersion under pressure'],
      ],
    },
    diagram: {
      title: 'Domestic Bathroom Electrical Zones',
      ascii:
        '   [Zone 0: Inside Bath] ──► [Zone 1: Above Bath] ──► [Zone 2: 0.6m Splash Zone]\n' +
        '   (Requires IPX7 in Zone 0, IPX4 in Zone 1/2, plus mandatory 30mA RCD protection)',
      description: 'Zonal classification of domestic bathroom spaces dictating IP rating requirements.',
    },
    workedExamples: [
      {
        problem: 'An outdoor waterproof socket outlet is rated IP65. Explain what the digits "6" and "5" signify.',
        steps: [
          'First digit (6): Dust-tight (complete protection against dust ingress and accidental contact).',
          'Second digit (5): Protected against water jets projected by a nozzle from any direction.'
        ],
        answer: 'Digit 6 means dust-tight; Digit 5 means protected against water jets.'
      },
      {
        problem: 'Why are standard domestic plug sockets prohibited directly inside a wet bathtub (Zone 0)?',
        steps: [
          'Water is a strong electrical conductor, and human body resistance drops drastically when wet.',
          'Plugging appliances into Zone 0 creates an immediate fatal electrocution path.',
          'Conclusion: Prohibited by wiring regulations; only low-voltage SELV (e.g., 12V shaver sockets) are permitted outside zones.'
        ],
        answer: 'Presents an immediate fatal electrocution hazard due to water conductivity and wet skin body resistance.'
      }
    ],
    keyPoints: [
      'Hazardous areas with explosive gases or dusts are classified into Zones 0, 1, and 2.',
      'Intrinsically safe (Ex i) circuits restrict electrical energy below ignition spark thresholds.',
      'IP ratings specify enclosure protection against dust (first digit) and moisture (second digit).',
      'Domestic bathrooms require specialized IP-rated accessories and mandatory 30mA RCD protection.',
    ],
    topicSummary:
      'Mastering hazardous location classifications and IP ingress ratings ensures safety in explosive and wet environments.',
    practiceQuestions: [
      { question: 'What does an IP65 rating signify for an electrical enclosure?', answer: 'Dust-tight (digit 6) and protected against water jets (digit 5).', explanation: 'Standard outdoor weather rating.' },
      { question: 'What is an intrinsically safe (Ex i) electrical circuit?', answer: 'A circuit where electrical energy is restricted below levels capable of causing gas ignition.', explanation: 'Low energy explosion prevention.' },
      { question: 'How are hazardous explosive gas atmospheres classified?', answer: 'Into Zones 0, 1, and 2 based on frequency of occurrence.', explanation: 'ATEX zone classification.' },
      { question: 'What mandatory protection is required for electrical circuits in domestic bathrooms?', answer: '30mA RCD protection and appropriate IP-rated enclosures.', explanation: 'Shock protection in wet locations.' },
      { question: 'What does the second digit in an IP rating represent?', answer: 'Protection against liquids and moisture ingress.', explanation: 'Water resistance scale 0 to 8.' },
      { question: 'Why are standard 230V socket outlets prohibited inside bathroom Zone 0?', answer: 'Presents an immediate fatal electrocution hazard if water enters the live terminals.', explanation: 'Extreme wet shock risk.' },
    ],
  },
  {
    id: 'sss-electrical-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'Third Term',
    order: 3,
    title: 'Energy Efficiency and Green Building Electrical Design',
    summary: 'Energy Efficiency Directives, LED Lighting Retrofits, Variable Frequency Drives (VFDs), Power Factor Optimization and Smart Metering.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Global energy demands and climate change imperatives have elevated energy efficiency to a primary consideration in electrical installation design. Electricians and engineers design green buildings utilizing LED lighting retrofits, Variable Frequency Drives (VFDs) for motor control, power factor optimization, and smart energy management.',
    definitions: [
      { term: 'Energy Efficiency', meaning: 'Using less energy to provide the same level of electrical performance or service.' },
      { term: 'VFD (Variable Frequency Drive)', meaning: 'An electronic motor controller that varies AC motor speed by adjusting output frequency and voltage.' },
      { term: 'Green Building', meaning: 'A building designed, constructed, and operated to reduce overall environmental impact and energy consumption.' },
      { term: 'Energy Audit', meaning: 'An inspection and analysis of energy use in a building to identify efficiency improvement opportunities.' },
      { term: 'Standby Power Loss', meaning: 'Electric power consumed by appliances while switched off or in standby mode (phantom load).' },
    ],
    formulas: [
      { label: 'VFD Energy Savings Law (Affinity Law)', expression: 'Power ∝ (Speed)³', notes: 'Halting fan/pump speed by 20% reduces motor power consumption by nearly 50%.' },
      { label: 'LED Retrofit Energy Savings', expression: 'Savings (%) = ((Old Incandescent Wattage - LED Wattage) / Old Wattage) × 100', notes: 'Typically yields 80% to 90% lighting energy reduction.' },
    ],
    sections: [
      {
        heading: 'Variable Frequency Drives (VFDs) & Motor Energy Optimization',
        paragraphs: [
          'Electric motors consume over 40% of global electricity. Traditional HVAC fans and pumps run at constant full speed, wasting massive amounts of energy when throttled by mechanical dampers or valves.',
          'Variable Frequency Drives (VFDs) adjust motor speed smoothly to match actual demand. According to pump/fan affinity laws, reducing motor speed by 20% cuts electrical power consumption by nearly 50%.'
        ]
      },
      {
        heading: 'Lighting Retrofits, Smart Controls & Energy Audits',
        paragraphs: [
          'Replacing legacy fluorescent and incandescent lighting with smart LED systems integrated with daylight harvesting and occupancy sensors slashes commercial lighting energy consumption by up to 80%.',
          'Conducting comprehensive electrical energy audits identifies phantom loads, uncorrected power factors, and inefficient machinery schedules, ensuring buildings achieve green certification standards.'
        ]
      }
    ],
    typesList: [
      { name: 'Variable Frequency Drives (VFDs)', description: 'Electronic AC motor speed controllers for pumps and fans.', example: 'Commercial HVAC chiller water pump control.' },
      { name: 'Smart Lighting Control Systems', description: 'Daylight harvesting and motion-sensing LED automation.', example: 'Automated office tower lighting grids.' },
      { name: 'Power Factor Correction Banks', description: 'Automatic capacitor switching eliminating reactive power losses.', example: 'Industrial plant substation power optimization.' },
    ],
    characteristics: [
      'VFDs vary AC motor speed by converting mains AC to DC and inverting it back at adjustable frequencies.',
      'Fan and pump power consumption drops cubically with reduced rotational speed (Affinity Laws).',
      'LED retrofits reduce lighting energy consumption by 80% to 90% compared to incandescent sources.',
      'Occupancy sensors and daylight harvesting eliminate wasted illumination in empty rooms.'
    ],
    advantages: [
      'Dramatically reduces building electricity bills and operational carbon emissions.',
      'VFDs eliminate mechanical shock and water hammer in industrial pumping systems.',
      'Extends equipment operating lifespans through smooth, controlled soft-starting.',
    ],
    disadvantages: [
      'High initial capital outlay for VFDs, smart lighting sensors, and automated control systems.',
      'VFD switching harmonics can cause electromagnetic interference (EMI) requiring output filters.',
      'Requires skilled electrical engineers for commissioning and parameter programming.',
    ],
    table: {
      title: 'Energy Efficiency Technologies and Savings Potential',
      headers: ['Energy Efficiency Technology', 'Operating Principle', 'Typical Energy Savings'],
      rows: [
        ['LED Lighting Retrofit', 'High-efficacy semiconductor illumination', '80% - 90% reduction in lighting load'],
        ['Variable Frequency Drives (VFDs)', 'Adjusts motor speed to match fluid demand', '30% - 50% reduction in HVAC pump/fan power'],
        ['Power Factor Correction', 'Injects capacitive reactive power', 'Eliminates utility reactive power penalties'],
        ['Occupancy & Daylight Sensors', 'Switches off lights in empty or bright rooms', '25% - 40% lighting energy savings'],
      ],
    },
    diagram: {
      title: 'VFD Harmonic and Frequency Conversion Block Diagram',
      ascii:
        '   [3-Phase AC Mains] ──► [Rectifier (AC to DC)] ──► [DC Bus] ──► [Inverter (PWM AC)] ──► [AC Motor]',
      description: 'Internal stages of a Variable Frequency Drive (VFD) converting AC to DC and back to adjustable AC.',
    },
    workedExamples: [
      {
        problem: 'An industrial ventilation fan is driven by a 15 kW motor running at full speed. If a VFD reduces the fan speed by 20% (to 80% of normal speed), calculate the new power consumption using the affinity law (Power ∝ Speed³).',
        steps: [
          'Speed ratio = 0.80',
          'Power ratio = (Speed ratio)³ = (0.80)³ = 0.512',
          'New Power = Original Power × 0.512 = 15 kW × 0.512 = 7.68 kW'
        ],
        answer: 'New power consumption drops to **7.68 kW** (a 48.8% energy savings).'
      },
      {
        problem: 'Why do VFDs save massive amounts of energy when applied to centrifugal pumps compared to throttling flow with a mechanical valve?',
        steps: [
          'Mechanical valve throttling forces the motor to run at 100% full speed against a blocked output, wasting energy.',
          'A VFD actually slows the motor down to match required fluid flow.',
          'Conclusion: Slowing the motor down leverages cubic affinity laws, slashing electrical consumption.'
        ],
        answer: 'Slowing the motor down avoids mechanical valve restriction losses, slashing power consumption cubically.'
      }
    ],
    keyPoints: [
      'Energy efficiency in electrical design reduces operating costs and carbon footprints.',
      'Variable Frequency Drives (VFDs) adjust motor speeds, yielding massive cubic energy savings on fans and pumps.',
      'LED lighting retrofits and smart occupancy sensors reduce lighting loads by up to 90%.',
      'Power factor correction eliminates reactive power losses and utility penalties.',
    ],
    topicSummary:
      'Mastering energy efficiency and green building electrical design ensures sustainable, cost-effective engineering solutions.',
    practiceQuestions: [
      { question: 'What is the primary function of a Variable Frequency Drive (VFD)?', answer: 'To control AC motor speed by adjusting output frequency and voltage.', explanation: 'Adjustable motor speed control.' },
      { question: 'What affinity law governs power consumption reduction in VFD-driven fans and pumps?', answer: 'Power is proportional to the cube of speed (Power ∝ Speed³).', explanation: 'Cubic energy reduction.' },
      { question: 'What percentage of lighting energy savings do LED retrofits typically achieve?', answer: '80% to 90% reduction.', explanation: 'High luminous efficacy.' },
      { question: 'What is a standby power loss (phantom load)?', answer: 'Electricity consumed by appliances while switched off or in standby mode.', explanation: 'Unnecessary idle power draw.' },
      { question: 'What benefit does power factor correction provide in industrial plants?', answer: 'Eliminates utility reactive power penalties and frees up cable thermal capacity.', explanation: 'Improves electrical system efficiency.' },
      { question: 'What is an electrical energy audit?', answer: 'An inspection and analysis of building energy use to identify efficiency improvement opportunities.', explanation: 'Energy saving assessment.' },
    ],
  },
  {
    id: 'sss-electrical-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'Third Term',
    order: 4,
    title: 'Testing and Commissioning of Electrical Installations',
    summary: 'Commissioning Procedures, Functional Testing, Documentation, As-Built Drawings, Operation Manuals and Handover.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Commissioning is the final comprehensive phase of an electrical installation project where all circuits, switchboards, motors, and automation systems are systematically tested, energized, and tuned to operate in full accordance with engineering specifications and statutory safety codes before client handover.',
    definitions: [
      { term: 'Commissioning', meaning: 'The systematic process of testing, verifying, and tuning an electrical installation to ensure it operates per design specifications.' },
      { term: 'Functional Testing', meaning: 'Testing operational controls, interlocks, alarms, and automation sequences under simulated operating conditions.' },
      { term: 'As-Built Drawings', meaning: 'Updated engineering drawings reflecting exact on-site wiring modifications made during construction.' },
      { term: 'Operation and Maintenance (O&M) Manual', meaning: 'Comprehensive documentation provided to the client containing equipment manuals, test certificates, and maintenance schedules.' },
      { term: 'Handover', meaning: 'The formal process of transferring completed, certified electrical installation ownership over to the client.' },
    ],
    formulas: [
      { label: 'Commissioning Punch List Resolution', expression: 'Final Handover Approval = 100% Defect Rectification', notes: 'All snag list items must be cleared before client sign-off.' },
      { label: 'Voltage Regulation Verification', expression: 'No-Load Voltage - Full-Load Voltage ≤ 5%', notes: 'Confirms transformer and cable regulation limits.' },
    ],
    sections: [
      {
        heading: 'Commissioning Procedures & Functional Testing',
        paragraphs: [
          'Commissioning bridges installation and occupancy. Following successful dead and live electrical testing (continuity, insulation, loop impedance, RCD tests), engineers perform functional testing.',
          'Functional testing exercises every switch, emergency stop, motor starter interlock, and BMS automation sequence under real operating loads to verify correct system behavior.'
        ]
      },
      {
        heading: 'Documentation, As-Built Drawings & Client Handover',
        paragraphs: [
          'A professional handover requires rigorous documentation: signed electrical test certificates, updated As-Built CAD drawings reflecting any on-site routing changes, equipment warranty cards, and detailed Operation and Maintenance (O&M) manuals.',
          'Client training ensures facility managers understand switchboard isolation procedures, fuse replacements, and routine maintenance schedules.'
        ]
      }
    ],
    typesList: [
      { name: 'Functional Performance Testing', description: 'Testing operational sequences and interlocks under load.', example: 'Testing emergency generator ATS switchover.' },
      { name: 'As-Built Documentation', description: 'Updated CAD drawings reflecting exact on-site routing.', example: 'Final electrical distribution schematics.' },
      { name: 'O&M Manuals', description: 'Comprehensive client handover manuals.', example: 'Warranties, test certificates, and maintenance schedules.' },
    ],
    characteristics: [
      'Commissioning verifies that all electrical systems operate in full compliance with design briefs.',
      'Functional testing exercises emergency stops, motor interlocks, and automated control sequences.',
      'As-Built drawings record exact on-site wiring modifications made during construction.',
      'O&M manuals provide clients with essential maintenance schedules and test certificates.',
    ],
    advantages: [
      'Ensures trouble-free operation and eliminates hidden defects prior to building occupancy.',
      'Provides legal compliance certification and warranty validity for building owners.',
      'As-Built documentation simplifies future maintenance and troubleshooting work.',
    ],
    disadvantages: [
      'Rushing commissioning phases can leave undiscovered faults that cause post-occupancy failures.',
      'Coordinating multi-trade functional testing requires careful scheduling.',
      'Incomplete O&M documentation frustrates facility management teams.',
    ],
    table: {
      title: 'Electrical Project Handover Checklist',
      headers: ['Handover Deliverable', 'Responsible Party', 'Purpose / Description'],
      rows: [
        ['Electrical Installation Certificate (EIC)', 'Qualified Electrician / Tester', 'Statutory safety test certification'],
        ['As-Built CAD Drawings', 'Electrical Engineer / Contractor', 'Exact record of on-site cable and switch routes'],
        ['O&M Manuals', 'Contractor / Project Manager', 'Equipment manuals, warranties, and maintenance logs'],
        ['Client Training Log', 'Commissioning Engineer', 'Training facility staff on switchboard operation and isolation'],
      ],
    },
    diagram: {
      title: 'Project Completion to Handover Workflow',
      ascii:
        '   [Installation Complete] ──► [Dead & Live Testing] ──► [Functional Tuning] ──► [O&M Documentation] ──► [Client Handover]',
      description: 'Sequential workflow from physical installation completion to formal client handover.',
    },
    workedExamples: [
      {
        problem: 'What is the purpose of As-Built drawings during project commissioning and handover?',
        steps: [
          'During construction, electricians often make minor routing adjustments to cables or conduit runs to clear structural obstacles.',
          'As-Built drawings update the original engineering schematics to reflect these exact on-site changes.',
          'Conclusion: Provides facility managers with an accurate map for future maintenance and expansions.'
        ],
        answer: 'To provide an accurate record of exact on-site wiring routes and modifications for future maintenance.'
      },
      {
        problem: 'What documents must be included in the Operation and Maintenance (O&M) manual handed over to a client?',
        steps: [
          'O&M manuals include statutory electrical test certificates, As-Built drawings, equipment manufacturer datasheets, warranty cards, and scheduled maintenance logs.'
        ],
        answer: 'Test certificates, As-Built drawings, equipment datasheets, warranties, and maintenance schedules.'
      }
    ],
    keyPoints: [
      'Commissioning is the final verification and tuning phase prior to client handover.',
      'Functional testing exercises all operational controls, alarms, and automation interlocks under load.',
      'As-Built drawings record exact on-site wiring modifications made during construction.',
      'O&M manuals and test certificates provide clients with complete operational documentation.',
    ],
    topicSummary:
      'Mastering testing and commissioning ensures installations are safe, fully functional, and properly documented for handover.',
    practiceQuestions: [
      { question: 'What is the primary objective of electrical commissioning?', answer: 'To systematically test, verify, and tune all installations to ensure safe, compliant operation prior to handover.', explanation: 'Final verification phase.' },
      { question: 'What are As-Built drawings?', answer: 'Updated engineering drawings reflecting exact on-site wiring and routing modifications made during construction.', explanation: 'Accurate installation record.' },
      { question: 'What is included in an Operation and Maintenance (O&M) manual?', answer: 'Test certificates, As-Built drawings, equipment datasheets, warranties, and maintenance schedules.', explanation: 'Complete client handover documentation.' },
      { question: 'What testing is performed after dead electrical tests are successfully completed?', answer: 'Functional testing and live electrical tests (loop impedance, RCD trip times).', explanation: 'Operational verification under load.' },
      { question: 'Why is client training an essential part of project handover?', answer: 'To ensure facility staff understand safe switchboard isolation, reset procedures, and routine maintenance.', explanation: 'Safe ongoing operation.' },
      { question: 'What must be cleared before a project receives final client handover approval?', answer: 'All commissioning punch list (snag list) defects.', explanation: 'Zero-defect handover requirement.' },
    ],
  },
  {
    id: 'sss-electrical-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'Third Term',
    order: 5,
    title: 'Professional Ethics, Statutory Regulations & Codes',
    summary: 'National Wiring Regulations, IET / IEE Standards, Contractor Licensing, Professional Ethics and Statutory Compliance.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Electrical contracting is a regulated profession governed by strict national wiring codes, statutory regulations, and professional ethics. Electricians carry a legal and moral responsibility to execute installations that protect human life, property, and public safety.',
    definitions: [
      { term: 'Wiring Regulations', meaning: 'Statutory national codes (e.g., IET BS 7671 or Nigerian Electricity Management Services Agency codes) governing electrical installations.' },
      { term: 'Statutory Compliance', meaning: 'Adhering strictly to legally binding government laws, codes, and safety standards.' },
      { term: 'Professional Ethics', meaning: 'Moral principles guiding electrical contractors regarding honesty, competence, safety, and client confidentiality.' },
      { term: 'Contractor Licensing', meaning: 'Government or regulatory certification authorizing qualified individuals or firms to execute electrical contracting.' },
      { term: 'Negligence', meaning: 'Failure to exercise reasonable professional care, resulting in injury, property damage, or safety violations.' },
    ],
    formulas: [
      { label: 'Legal Liability Rule', expression: 'Contractor Liability = Proof of Negligence + Injury / Property Damage', notes: 'Uncertified substandard wiring incurs severe criminal and civil penalties.' },
      { label: 'Regulatory Compliance Standard', expression: 'Installation Design ≥ National Wiring Code Minimum Standards', notes: 'Mandatory statutory baseline.' },
    ],
    sections: [
      {
        heading: 'National Wiring Regulations & Statutory Compliance',
        paragraphs: [
          'Electrical installations must comply with national wiring regulations (such as IET BS 7671 standards or NEMSA guidelines in Nigeria). These codes specify mandatory cable sizing, earthing arrangements, RCD protection, and testing protocols.',
          'Non-compliant installations void insurance policies, fail municipal building inspections, and pose extreme electrocution and fire hazards.'
        ]
      },
      {
        heading: 'Professional Ethics, Contractor Licensing & Accountability',
        paragraphs: [
          'Electrical contractors must maintain valid professional licenses, insurance coverage, and calibrated test equipment. Ethical practice forbids cutting corners on cable sizes, skipping statutory tests, or signing off unverified work.',
          'Placing profit above safety violates professional ethics and carries severe legal, civil, and criminal liability in the event of electrical accidents.'
        ]
      }
    ],
    typesList: [
      { name: 'National Wiring Regulations (BS 7671 / NEMSA)', description: 'Statutory electrical installation safety codes.', example: 'Mandatory building electrical standards.' },
      { name: 'Professional Contractor Licenses', description: 'Government or regulatory certification authorizing electrical work.', example: 'Licensed electrical contractor permits.' },
      { name: 'Statutory Test Certificates', description: 'Legal compliance sign-off documents.', example: 'Electrical Installation Certificates (EIC).' },
    ],
    characteristics: [
      'Wiring regulations establish mandatory safety baselines for cable sizing, earthing, and protection.',
      'Contractors must hold valid professional licenses and liability insurance.',
      'Ethical practice demands honesty, technical competence, and uncompromising safety standards.',
      'Substandard uncertified wiring carries severe civil and criminal legal liability.',
    ],
    advantages: [
      'Protects human life, building occupants, and property from electrical fires and electrocution.',
      'Ensures legal compliance, insurance validity, and occupancy permit approvals.',
      'Enhances industry reputation and client trust in professional electrical contractors.',
    ],
    disadvantages: [
      'Failure to keep abreast of regular code updates can result in non-compliant installations.',
      'Operating without proper licensing or insurance incurs heavy regulatory fines and imprisonment.',
      'Enforcing strict regulatory standards can increase initial project material costs.',
    ],
    table: {
      title: 'Key Regulatory Bodies and Standards in Electrical Engineering',
      headers: ['Country / Region', 'Regulatory Body', 'Primary Wiring Standard / Code'],
      rows: [
        ['Nigeria', 'NEMSA (Nigerian Electricity Management Services Agency)', 'Nigerian Electricity Supply Regulations / IET Standards'],
        ['United Kingdom', 'IET (Institution of Engineering and Technology)', 'BS 7671 (IET Wiring Regulations)'],
        ['United States', 'NFPA (National Fire Protection Association)', 'NEC (National Electrical Code - NFPA 70)'],
        ['International', 'IEC (International Electrotechnical Commission)', 'IEC 60364 (Low-voltage electrical installations)'],
      ],
    },
    diagram: {
      title: 'Professional Responsibility and Safety Hierarchy',
      ascii:
        '   [Statutory Regulations] ──► [National Wiring Codes] ──► [Professional Ethics] ──► [Safe Installation]',
      description: 'Hierarchical framework guiding professional electrical contracting and safety compliance.',
    },
    workedExamples: [
      {
        problem: 'What are the consequences for an electrical contractor who installs substandard, uncertified wiring that subsequently causes an electrical fire?',
        steps: [
          'Installing non-compliant wiring breaches statutory building regulations and professional duty of care.',
          'Consequences: Revocation of contractor license, heavy financial civil damages, invalidation of insurance claims, and potential criminal prosecution for negligence.'
        ],
        answer: 'Revocation of license, civil damages liability, insurance invalidation, and potential criminal prosecution.'
      },
      {
        problem: 'Why do national wiring regulations undergo periodic updates and revisions?',
        steps: [
          'Technology evolves rapidly with the introduction of new equipment, solar PV systems, EV chargers, and advanced protection devices.',
          'Periodic updates incorporate new safety insights, international IEC standards, and green building requirements.',
          'Conclusion: Ensures regulations remain aligned with modern technological safety demands.'
        ],
        answer: 'To incorporate new safety insights, modern technologies (EV chargers, solar PV), and international IEC standards.'
      }
    ],
    keyPoints: [
      'Electrical contracting is governed by strict national wiring regulations and statutory codes.',
      'Contractors must hold valid professional licenses, liability insurance, and calibrated test gear.',
      'Professional ethics demands uncompromising commitment to human safety over cost-cutting.',
      'Substandard uncertified wiring carries severe legal, civil, and criminal liability.',
    ],
    topicSummary:
      'Mastering professional ethics and statutory wiring regulations ensures legal compliance, safety, and professional accountability.',
    practiceQuestions: [
      { question: 'What body regulates electrical installation standards in Nigeria?', answer: 'NEMSA (Nigerian Electricity Management Services Agency).', explanation: 'National electrical enforcement agency.' },
      { question: 'What is BS 7671 in the United Kingdom?', answer: 'The IET Wiring Regulations (national electrical installation safety standard).', explanation: 'British standard wiring code.' },
      { question: 'What are the legal consequences of installing uncertified substandard electrical wiring resulting in injury?', answer: 'Civil damages liability, license revocation, insurance invalidation, and criminal negligence prosecution.', explanation: 'Severe legal and professional liability.' },
      { question: 'Why must electrical contractors carry professional liability insurance?', answer: 'To cover financial damages arising from accidental property damage or wiring failures.', explanation: 'Risk protection.' },
      { question: 'What do professional ethics demand of an electrical contractor when a client requests cost-cutting by using undersized cables?', answer: 'Refuse the request firmly, explaining the severe fire and safety hazards of non-compliant wiring.', explanation: 'Safety supersedes client cost-cutting.' },
      { question: 'What international organization publishes global low-voltage electrical installation standards (IEC 60364)?', answer: 'IEC (International Electrotechnical Commission).', explanation: 'Global standardization body.' },
    ],
  },
  {
    id: 'sss-electrical-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'Third Term',
    order: 6,
    title: 'Electric Vehicles (EV) Charging Infrastructure',
    summary: 'EV Charging Modes (Mode 1 to 4), AC Level 1/2 Charging, DC Fast Charging, Type 2 Connectors and EVSE Installation.',
    readMinutes: 15,
    notes: [],
    introduction:
      'The global transition toward Electric Vehicles (EVs) has created a booming demand for Electric Vehicle Supply Equipment (EVSE) installation in residential homes, commercial car parks, and highway service stations. Electricians must understand EV charging modes, AC versus DC fast chargers, RCD protection, and grid load management.',
    definitions: [
      { term: 'EVSE (Electric Vehicle Supply Equipment)', meaning: 'The specialized equipment supplying electrical energy for recharging plug-in electric vehicles.' },
      { term: 'Type 2 Connector', meaning: 'The European standard multi-pin connector used for AC Level 2 electric vehicle charging.' },
      { term: 'DC Fast Charging (Mode 4)', meaning: 'High-power direct current charging bypassing vehicle onboard chargers to deliver rapid energy directly to EV batteries.' },
      { term: 'Type B RCD', meaning: 'A specialized residual current device required for EV chargers to detect both AC leakage and smooth DC residual fault currents.' },
      { term: 'Smart EV Charging', meaning: 'Charging technology that adjusts power delivery based on real-time grid capacity and home electricity demand.' },
    ],
    formulas: [
      { label: 'EV Charging Time Calculation', expression: 'Charging Time (Hours) = Battery Capacity (kWh) / Charger Power (kW)', notes: 'Estimates total recharge duration.' },
      { label: 'Dedicated EV Circuit Sizing', expression: 'Continuous Load Capacity ≥ Charger Amperage Rating × 1.25', notes: 'Prevents overheating on continuous high-current draws.' },
    ],
    sections: [
      {
        heading: 'EV Charging Modes & AC Level 1/2 vs DC Fast Charging',
        paragraphs: [
          'EV charging is classified into modes: Mode 2 uses standard domestic sockets with in-cable control boxes (slow); Mode 3 uses dedicated AC wallbox chargers (3.7 kW to 22 kW); Mode 4 uses massive DC fast chargers (50 kW to 350 kW+) bypassing vehicle rectifiers for rapid highway recharging.',
          'Residential and commercial installations predominantly install Mode 3 AC wallboxes using Type 2 connectors.'
        ]
      },
      {
        heading: 'EVSE Installation Safety, Type B RCDs & Load Management',
        paragraphs: [
          'Installing EV chargers requires dedicated radial circuits from the consumer unit using properly sized copper cables (e.g., 6 mm² or 10 mm²). Because EV charging draws high currents continuously for hours, thermal management is critical.',
          'Wiring regulations require Type B RCD protection because EV battery rectifiers can introduce smooth DC residual fault currents that blind standard Type AC or Type A RCDs.'
        ]
      }
    ],
    typesList: [
      { name: 'Mode 3 AC Wallbox Chargers', description: 'Dedicated residential and commercial 7kW–22kW AC chargers.', example: 'Home garage EV charging points.' },
      { name: 'Mode 4 DC Fast Chargers', description: 'High-power 50kW–350kW rapid DC highway chargers.', example: 'Commercial fuel station EV hubs.' },
      { name: 'Type B RCDs', description: 'Specialized residual current devices detecting DC fault leaks.', example: 'Mandatory EV charger consumer unit protection.' },
    ],
    characteristics: [
      'Mode 3 AC wallboxes deliver 7 kW (single-phase) to 22 kW (three-phase) AC power.',
      'Mode 4 DC fast chargers deliver 50 kW to 350 kW directly to vehicle battery packs.',
      'EV chargers require dedicated radial circuits sized for continuous heavy current loads.',
      'Type B RCD protection is mandatory to detect smooth DC residual fault currents.',
    ],
    advantages: [
      'Enables convenient overnight home charging and rapid commercial highway recharging.',
      'Smart chargers schedule charging during off-peak night hours to lower electricity bills.',
      'Supports global decarbonization of the transport sector.',
    ],
    disadvantages: [
      'High electrical load can overload domestic consumer units if not properly load-managed.',
      'Mandatory Type B RCDs and heavy dedicated cabling increase installation costs.',
      'Inadequate existing building supply capacity may require utility service upgrades.',
    ],
    table: {
      title: 'EV Charging Modes and Power Ratings',
      headers: ['Charging Mode', 'Power Output', 'Location Type', 'Typical Recharge Time'],
      rows: [
        ['Mode 2 (Slow AC)', '2.3 kW - 3.7 kW', 'Domestic socket (emergency)', '12 - 24 hours'],
        ['Mode 3 (Fast AC Wallbox)', '7 kW (1-phase) to 22 kW (3-phase)', 'Home, Workplace, Car parks', '4 - 8 hours'],
        ['Mode 4 (Rapid DC Fast Charger)', '50 kW - 350 kW+', 'Highway service stations', '20 - 45 minutes'],
      ],
    },
    diagram: {
      title: 'Dedicated EV Wallbox Consumer Unit Connection',
      ascii:
        '   [Consumer Unit] ──► [Type B RCD & Dedicated MCB] ──► [6mm² / 10mm² Cable] ──► [Mode 3 EV Wallbox]',
      description: 'Dedicated radial circuit routing power through Type B RCD to EV wallbox.',
    },
    workedExamples: [
      {
        problem: 'An electric vehicle has a battery capacity of 60 kWh. How long will it take to recharge from empty using a 7.4 kW Mode 3 AC home wallbox?',
        steps: [
          'Formula: Charging Time (Hours) = Battery Capacity (kWh) / Charger Power (kW)',
          'Substitute: Capacity = 60 kWh, Power = 7.4 kW',
          'Calculation: 60 / 7.4 ≈ 8.1 hours'
        ],
        answer: 'Estimated recharge time is approximately **8.1 hours** (overnight charging).'
      },
      {
        problem: 'Why are standard Type AC or Type A RCDs unsuitable for protecting EV charging circuits, requiring Type B RCDs instead?',
        steps: [
          'EV onboard chargers incorporate AC-to-DC rectifiers that can generate smooth DC residual fault currents.',
          'Standard Type AC and Type A RCDs can become magnetically saturated and blinded by DC residual currents, failing to trip during an earth fault.',
          'Type B RCDs are engineered to detect AC, pulsating DC, and smooth DC residual currents.'
        ],
        answer: 'To prevent DC fault currents from blinding standard RCDs, ensuring safety against smooth DC leakage.'
      }
    ],
    keyPoints: [
      'EV charging infrastructure includes AC wallboxes (Modes 2/3) and DC fast chargers (Mode 4).',
      'EV chargers require dedicated radial circuits sized for continuous heavy current loads.',
      'Type B RCD protection is mandatory to detect smooth DC residual fault currents.',
      'Smart chargers enable off-peak charging and dynamic home load management.',
    ],
    topicSummary:
      'Mastering EV charging infrastructure installation ensures safe, compliant deployment of electric vehicle supply equipment.',
    practiceQuestions: [
      { question: 'What type of RCD protection is mandatory for EV charging circuits to detect smooth DC fault leaks?', answer: 'Type B RCD.', explanation: 'Detects AC, pulsating DC, and smooth DC residual currents.' },
      { question: 'What is the standard power output of a residential single-phase Mode 3 AC EV wallbox?', answer: '7.4 kW.', explanation: 'Standard domestic fast charging rate.' },
      { question: 'How do Mode 4 DC fast chargers differ from Mode 3 AC chargers?', answer: 'Mode 4 delivers high-power DC directly to the battery, bypassing the vehicle onboard charger.', explanation: 'Rapid highway DC recharging.' },
      { question: 'Estimate recharge time for a 40 kWh EV battery using a 22 kW 3-phase AC charger.', answer: 'Approximately 1.8 hours.', explanation: '40 / 22 = 1.8 hours.' },
      { question: 'What connector is the European standard for AC Level 2 electric vehicle charging?', answer: 'Type 2 connector.', explanation: 'Standard multi-pin AC plug.' },
      { question: 'Why must EV charger circuits be wired as dedicated radials using heavy cables?', answer: 'To safely handle continuous high-current draws over multi-hour charging sessions without overheating.', explanation: 'Continuous continuous load thermal rating.' },
    ],
  },
  {
    id: 'sss-electrical-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'Third Term',
    order: 7,
    title: 'Smart Grids, Home Automation & IoT Integration',
    summary: 'Smart Grids, Internet of Things (IoT), Zigbee, Z-Wave, Smart Lighting, Energy Harvesting and Home Automation Hubs.',
    readMinutes: 15,
    notes: [],
    introduction:
      'The electrical grid is undergoing a digital revolution, transforming from a one-way analog power delivery system into an interactive "Smart Grid." Integrated with Internet of Things (IoT) sensors, smart home automation hubs, and bidirectional communication, modern electrical installations offer unprecedented energy management and automation capabilities.',
    definitions: [
      { term: 'Smart Grid', meaning: 'An electricity supply network utilizing digital communications and automation to monitor and react to local changes in energy demand.' },
      { term: 'IoT (Internet of Things)', meaning: 'The network of physical objects embedded with sensors and software for connecting and exchanging data over the internet.' },
      { term: 'Zigbee / Z-Wave', meaning: 'Low-power wireless mesh communication protocols used extensively in smart home automation.' },
      { term: 'Home Automation Hub', meaning: 'A centralized hardware controller coordinating smart switches, sensors, and voice assistants.' },
      { term: 'Demand Response', meaning: 'A smart grid program encouraging consumers to reduce electricity usage during peak demand hours.' },
    ],
    formulas: [
      { label: 'Wireless Mesh Node Range', expression: 'Range ∝ Output Power / Obstruction Attenuation', notes: 'Mesh routing extends coverage across large buildings.' },
      { label: 'Smart Meter Data Transmission Rate', expression: 'Interval = 15 to 30 minutes (Real-time consumption logging)', notes: 'Enables dynamic pricing tariffs.' },
    ],
    sections: [
      {
        heading: 'Smart Grids & Demand Response Integration',
        paragraphs: [
          'Smart grids use digital meters, automated substations, and two-way communication links to balance power generation and consumption dynamically. During peak grid load periods, Demand Response programs signal smart EV chargers and heat pumps to pause or reduce power draw, preventing blackouts.',
          'Consumers benefit from dynamic time-of-use (TOU) electricity tariffs, paying lower rates during off-peak night hours.'
        ]
      },
      {
        heading: 'Smart Home Automation & IoT Protocols',
        paragraphs: [
          'Modern electrical installations integrate IoT smart switches, motion sensors, and automated climate controllers communicating via wireless mesh protocols like Zigbee and Z-Wave or wired KNX buses.',
          'Smart hubs link lighting, security cameras, and motorized shutters into unified automated scenes triggered by occupancy, time of day, or smartphone voice commands.'
        ]
      }
    ],
    typesList: [
      { name: 'Zigbee & Z-Wave Mesh Networks', description: 'Low-power wireless automation protocols.', example: 'Smart lighting switches and wireless sensors.' },
      { name: 'Smart Home Hubs', description: 'Centralized voice and app-controlled automation processors.', example: 'Apple HomeKit, Google Home, and Amazon Alexa hubs.' },
      { name: 'Smart Energy Meters', description: 'Bidirectional utility meters logging real-time consumption.', example: 'Advanced metering infrastructure (AMI) smart meters.' },
    ],
    characteristics: [
      'Smart grids use digital communications to balance power generation and demand dynamically.',
      'Zigbee and Z-Wave protocols form self-healing wireless mesh networks for home automation.',
      'Demand response programs enable utilities to incentivize consumers to reduce peak power usage.',
      'Smart home hubs coordinate lighting, HVAC, and security into unified automated routines.',
    ],
    advantages: [
      'Optimizes energy consumption, lowering utility bills and carbon footprints.',
      'Enhances home security and remote convenience via smartphone applications.',
      'Improves overall electrical grid stability and reliability through automated load balancing.',
    ],
    disadvantages: [
      'Cybersecurity risks and privacy concerns regarding connected smart home and grid data.',
      'Interoperability challenges between disparate IoT manufacturers and communication standards.',
      'Higher initial installation cost for smart switches, hubs, and motorized controls.',
    ],
    table: {
      title: 'Comparison of Smart Home Wireless Protocols',
      headers: ['Protocol', 'Frequency Band', 'Topology', 'Typical Range'],
      rows: [
        ['Wi-Fi', '2.4 GHz / 5 GHz', 'Star (Router-centric)', '30 - 50 meters'],
        ['Zigbee', '2.4 GHz', 'Mesh (Self-healing)', '10 - 20 meters (extended by mesh)'],
        ['Z-Wave', '868 MHz / 908 MHz', 'Mesh (Low interference band)', '30 - 100 meters'],
        ['Bluetooth LE', '2.4 GHz', 'Star / Mesh', '10 meters'],
      ],
    },
    diagram: {
      title: 'Smart Home IoT Ecosystem Architecture',
      ascii:
        '   [Smart Sensors & Switches] ──(Zigbee/Z-Wave)──► [Smart Home Hub] ──► [Cloud / Smartphone App]\n' +
        '                                                         │\n' +
        '                                                         └──► [Smart Appliances / EV Charger]',
      description: 'Communication topology linking wireless sensors through smart hub to cloud and app control.',
    },
    workedExamples: [
      {
        problem: 'What is the key advantage of a wireless mesh network (like Zigbee) over a star network (like Wi-Fi) in smart home automation?',
        steps: [
          'In a star network, every smart device connects directly to the central router; if a device is out of range, it fails to connect.',
          'In a mesh network, every mains-powered smart switch acts as a repeater, relaying data packets from distant devices across the house.',
          'Conclusion: Extends network coverage and reliability across large buildings.'
        ],
        answer: 'Mains-powered nodes act as repeaters, extending wireless coverage and reliability across large buildings.'
      },
      {
        problem: 'How does a smart grid Demand Response program help prevent blackouts during peak summer heatwaves?',
        steps: [
          'During extreme heatwaves, air conditioning loads push grid power demand to maximum capacity.',
          'Demand Response automatically signals smart appliances (like EV chargers and pool pumps) to temporarily pause or reduce power draw.',
          'Conclusion: Reduces peak demand, preventing grid overload and blackouts.'
        ],
        answer: 'Automatically reduces non-critical load (EV chargers, water heaters) during peak hours to prevent grid overloads.'
      }
    ],
    keyPoints: [
      'Smart grids utilize digital communications to monitor and balance electrical generation and demand.',
      'IoT smart home automation coordinates lighting, security, and HVAC via wireless mesh protocols.',
      'Zigbee and Z-Wave provide robust low-power wireless mesh connectivity for smart switches and sensors.',
      'Demand response programs incentivize consumers to shift energy use away from peak grid hours.',
    ],
    topicSummary:
      'Mastering smart grids and IoT automation equips electricians for the digital future of electrical installations.',
    practiceQuestions: [
      { question: 'What is a Smart Grid?', answer: 'An electricity supply network using digital communications and automation to monitor and react to energy demand.', explanation: 'Interactive digital power grid.' },
      { question: 'What wireless protocols form self-healing mesh networks for smart home automation?', answer: 'Zigbee and Z-Wave.', explanation: 'Low-power mesh communication standards.' },
      { question: 'What is Demand Response in smart electrical networks?', answer: 'A program allowing utilities or smart controllers to reduce non-critical electrical loads during peak grid hours.', explanation: 'Peak load balancing.' },
      { question: 'What is the primary benefit of a wireless mesh network over a star network?', answer: 'Devices act as repeaters, extending range and reliability across large buildings.', explanation: 'Self-healing signal relay.' },
      { question: 'What device coordinates smart switches, voice assistants, and automated routines in a smart home?', answer: 'Smart home automation hub.', explanation: 'Centralized controller.' },
      { question: 'What are time-of-use (TOU) electricity tariffs designed to encourage?', answer: 'Shifting electricity consumption to off-peak night hours when rates are lower.', explanation: 'Grid load balancing incentive.' },
    ],
  },
  {
    id: 'sss-electrical-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'Third Term',
    order: 8,
    title: 'Final Capstone Project & Installation Review',
    summary: 'Comprehensive Electrical Design, Domestic & Industrial Installation Integration, Testing Protocols and Engineering Review.',
    readMinutes: 15,
    notes: [],
    introduction:
      'The final capstone project integrates every theoretical principle, wiring technique, safety standard, and testing protocol mastered throughout the Electrical Installation curriculum. Students demonstrate professional competence by designing, wiring, inspecting, and commissioning a complete multi-zone electrical installation.',
    definitions: [
      { term: 'Capstone Project', meaning: 'A comprehensive culminating engineering project demonstrating mastery of all course learning objectives.' },
      { term: 'Installation Integration', meaning: 'Combining lighting, power circuits, motor controls, earthing, and renewable energy into a unified electrical system.' },
      { term: 'Engineering Review', meaning: 'A rigorous evaluation of design calculations, circuit diagrams, and compliance with wiring regulations.' },
      { term: 'Final Verification', meaning: 'Executing the complete mandatory sequence of dead and live tests before electrical sign-off.' },
      { term: 'Professional Competence', meaning: 'The demonstrated ability to execute electrical installation work safely, accurately, and to statutory standards.' },
    ],
    formulas: [
      { label: 'Comprehensive System Design Check', expression: 'Safety Compliance + Regulatory Adherence + Operational Reliability = 100% Pass', notes: 'Mandatory capstone grading criteria.' },
      { label: 'Total Load Diversity Calculation', expression: 'Maximum Demand = Sum of Individual Loads × Diversity Factor', notes: 'Optimizes main switchgear and cable sizing.' },
    ],
    sections: [
      {
        heading: 'Capstone Project Design & System Integration',
        paragraphs: [
          'The capstone project requires designing a complete electrical installation for a modern commercial-residential building, including three-phase incoming supply, consumer unit distribution, ring final socket circuits, two-way lighting, motor control starters, and a grid-tied solar PV hybrid system.',
          'Students compile detailed circuit schematics, load calculations, cable sizing schedules, and Bill of Quantities (BOQ) cost estimations.'
        ]
      },
      {
        heading: 'Physical Installation, Statutory Testing & Final Review',
        paragraphs: [
          'Students physically assemble the installation adhering to strict wiring codes, conduit bending standards, and PPE safety protocols. Following installation, they execute the mandatory sequence of dead and live tests (continuity, insulation, loop impedance, RCD tripping).',
          'The project concludes with a formal engineering review, compilation of O&M manuals, and simulated client handover.'
        ]
      }
    ],
    typesList: [
      { name: 'Comprehensive Circuit Schematics', description: 'Complete architectural and electrical distribution drawings.', example: 'Multi-floor building wiring blueprints.' },
      { name: 'Physical Installation Board', description: 'Wired distribution board with consumer unit, MCBs, and RCDs.', example: 'Mounted training installation rig.' },
      { name: 'Statutory Test Documentation', description: 'Completed electrical installation test certificates.', example: 'Signed dead and live test record sheets.' },
    ],
    characteristics: [
      'Capstone projects integrate lighting, power, motor control, earthing, and solar PV systems.',
      'Requires precise engineering calculations for cable sizing, voltage drop, and diversity.',
      'Mandatory execution of statutory dead and live testing sequences prior to sign-off.',
      'Compilation of professional O&M manuals and As-Built documentation.',
    ],
    advantages: [
      'Demonstrates absolute professional competence and readiness for industry practice.',
      'Bridges theoretical classroom engineering with practical hands-on installation skills.',
      'Builds rigorous adherence to safety standards and statutory wiring regulations.',
    ],
    disadvantages: [
      'Demands meticulous planning and time management to complete complex multi-system designs.',
      'Requires access to specialized electrical testing instruments and installation hardware.',
      'Zero tolerance for wiring errors or non-compliant safety practices.',
    ],
    table: {
      title: 'Capstone Project Evaluation Criteria',
      headers: ['Evaluation Category', 'Key Assessment Focus', 'Standard Required'],
      rows: [
        ['Design & Calculations', 'Cable sizing, voltage drop, load diversity, BOQ', '100% mathematical accuracy per IET codes'],
        ['Installation Workmanship', 'Conduit bending, neat wiring, termination security', 'Professional commercial standard'],
        ['Safety & Compliance', 'Safe isolation, PPE adherence, earthing integrity', 'Zero safety violations'],
        ['Testing & Commissioning', 'Continuity, insulation, loop, RCD, functional test', 'All test results within regulatory limits'],
      ],
    },
    diagram: {
      title: 'Comprehensive Capstone Installation Architecture',
      ascii:
        '   [3-Phase Supply] ──► [Main Switchboard & ATS] ──┬──► [Lighting & Socket Circuits]\n' +
        '                                                  ├──► [Motor Control Starters]\n' +
        '                                                  └──► [Hybrid Solar Inverter & Batteries]',
      description: 'Integrated architecture of the comprehensive electrical capstone installation project.',
    },
    workedExamples: [
      {
        problem: 'During the final capstone testing phase, an insulation resistance test yields 0.5 MΩ on a newly wired socket circuit. What action must the student take?',
        steps: [
          'The IET wiring regulation minimum acceptable insulation resistance limit is 1.0 MΩ.',
          'A reading of 0.5 MΩ fails the test, indicating pinched cable insulation, moisture, or a trapped screw.',
          'Action: Isolate the circuit, inspect all junction boxes and socket terminations, locate and rectify the fault, and re-test until ≥ 1.0 MΩ is achieved.'
        ],
        answer: 'Isolate circuit, locate and rectify insulation damage or moisture, and re-test until passing (≥ 1.0 MΩ).'
      },
      {
        problem: 'Why is load diversity applied when calculating total maximum demand for a large building consumer unit?',
        steps: [
          'Calculating maximum demand by simply adding the full rated wattage of every appliance simultaneously results in massively oversized, expensive cables and switchgear.',
          'In reality, not all lights, cookers, and heaters operate at 100% capacity simultaneously.',
          'Diversity factors apply statistical allowances, optimizing cable and breaker sizing safely and economically.'
        ],
        answer: 'Not all electrical loads operate simultaneously; diversity optimizes cable and breaker sizing safely and economically.'
      }
    ],
    keyPoints: [
      'The capstone project integrates all electrical installation, safety, and testing competencies.',
      'Requires rigorous engineering calculations for cable sizing, voltage drop, and load diversity.',
      'Mandatory execution of statutory dead and live testing sequences ensures full compliance.',
      'Culminates in professional documentation, O&M manuals, and client handover simulation.',
    ],
    topicSummary:
      'The capstone project serves as the professional pinnacle of the Electrical Installation curriculum, certifying complete engineering competence.',
    practiceQuestions: [
      { question: 'What is the primary purpose of an electrical engineering capstone project?', answer: 'To demonstrate comprehensive mastery of all electrical installation, design, safety, and testing skills.', explanation: 'Culminating practical competence proof.' },
      { question: 'Why is a diversity factor applied when calculating building maximum demand?', answer: 'Because all electrical appliances do not operate at 100% capacity simultaneously, optimizing switchgear sizing.', explanation: 'Realistic load profiling.' },
      { question: 'What must be done if an insulation resistance test fails during final verification?', answer: 'Isolate the circuit, locate and rectify the insulation fault, and re-test until passing (≥ 1.0 MΩ).', explanation: 'Mandatory defect rectification.' },
      { question: 'What statutory testing sequence must be completed before energizing a capstone installation?', answer: 'Full sequence of dead tests (continuity, insulation resistance, polarity) followed by live tests.', explanation: 'Safe verification protocol.' },
      { question: 'What documentation concludes a professional electrical installation project?', answer: 'Test certificates, As-Built drawings, and O&M handover manuals.', explanation: 'Complete statutory documentation.' },
      { question: 'What standard governs electrical installation safety and compliance in professional practice?', answer: 'National wiring regulations (e.g., IET BS 7671 or NEMSA standards).', explanation: 'Statutory compliance baseline.' },
    ],
  },
];
