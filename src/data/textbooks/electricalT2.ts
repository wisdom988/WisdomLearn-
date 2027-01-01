import type { ExtraSubjectTopic } from '../../types';

export const ELECTRICAL_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-electrical-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'Second Term',
    order: 1,
    title: 'Domestic Lighting and Power Distribution',
    summary: 'Consumer Unit Distribution, Lighting Radial Circuits, Socket Ring Final Circuits, Spur Connections and Protective Devices.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Domestic electrical installations require meticulous planning and adherence to wiring regulations to ensure safe distribution of power from the consumer unit to lighting points and socket outlets throughout a residential building.',
    definitions: [
      { term: 'Radial Circuit', meaning: 'A circuit where power radiates from the distribution board to a series of loads and terminates at the final point.' },
      { term: 'Ring Final Circuit', meaning: 'A circuit where both ends of live, neutral, and earth conductors connect back to the consumer unit, forming a closed loop.' },
      { term: 'Consumer Unit', meaning: 'The main domestic distribution board housing main switches, RCDs, and distribution MCBs.' },
      { term: 'Fused Spur', meaning: 'A connection off a ring circuit containing its own fuse to protect lower-current fixed appliances.' },
      { term: 'Spur', meaning: 'A branch circuit connected off a ring final circuit supplying single or multiple socket outlets.' },
    ],
    formulas: [
      { label: 'Ring Final Circuit Cable Capacity Rule', expression: '2.5 mm² Copper Cable Ring supports up to 32A MCB', notes: 'Current flows two ways around the ring.' },
      { label: 'Lighting Radial Circuit Protection', expression: '1.5 mm² Copper Cable Radial protected by 6A or 10A MCB', notes: 'Standard domestic lighting circuit specification.' },
    ],
    sections: [
      {
        heading: 'Consumer Unit Layout & Protection Devices',
        paragraphs: [
          'The consumer unit serves as the heart of domestic distribution. Incoming mains enter via a double-pole main isolator switch, passing through Residual Current Devices (RCDs) for earth leakage shock protection before feeding individual Miniature Circuit Breakers (MCBs) protecting lighting radials and socket rings.',
          'RCDs monitor current balance between live and neutral, tripping within milliseconds if current leaks to earth.'
        ]
      },
      {
        heading: 'Lighting Radials Versus Socket Ring Final Circuits',
        paragraphs: [
          'Lighting circuits are typically wired as radials using 1.5 mm² PVC cables protected by 6A or 10A MCBs. Socket outlet circuits are wired as ring final circuits using 2.5 mm² cables protected by 32A MCBs, allowing two current paths to each socket.',
          'Spurs connected off ring circuits must be carefully calculated so unfused spurs supply only one single or double socket outlet.'
        ]
      }
    ],
    typesList: [
      { name: 'Lighting Radial Circuits', description: '1.5 mm² cable radials protected by 6A/10A MCBs.', example: 'Ceiling pendant and wall light circuits.' },
      { name: 'Socket Ring Final Circuits', description: '2.5 mm² closed-loop cable protected by 32A MCBs.', example: 'Living room and bedroom 13A socket outlets.' },
      { name: 'Cooker / Shower Radials', description: 'Heavy-duty 6 mm² or 10 mm² radials for high-power appliances.', example: 'Electric cookers and instantaneous water heaters.' },
    ],
    characteristics: [
      'Lighting radials use 1.5 mm² cables protected by 6A or 10A MCBs.',
      'Socket ring final circuits use 2.5 mm² cables protected by 32A MCBs.',
      'RCDs provide life-saving shock protection by detecting earth leakage currents.',
      'Cookers and showers require dedicated heavy-duty radial circuits.',
    ],
    advantages: [
      'Ring final circuits allow smaller 2.5 mm² cables to supply heavy socket loads by sharing current.',
      'Consumer units provide clear circuit isolation and grouped protective device coordination.',
      'RCD protection prevents fatal electric shock across domestic socket outlets.',
    ],
    disadvantages: [
      'Breaking a ring conductor converts it into two overloaded radials if not detected.',
      'Incorrect cable sizing causes dangerous thermal overheating under heavy appliance loads.',
      'Fault finding on ring circuits requires specialized end-to-end resistance testing.',
    ],
    table: {
      title: 'Standard Domestic Circuit Specifications (IET Regulations)',
      headers: ['Circuit Type', 'Cable Size (mm²)', 'Protective Device (MCB)', 'Maximum Load / Area'],
      rows: [
        ['Lighting Radial', '1.5 mm²', '6A or 10A MCB', 'Lighting points per radial'],
        ['Socket Ring Final', '2.5 mm²', '32A MCB', '100 m² floor area'],
        ['Socket Radial', '4.0 mm²', '20A / 32A MCB', 'Kitchen appliance radials'],
        ['Electric Cooker', '6.0 mm² or 10 mm²', '32A / 40A / 45A MCB', 'Dedicated cooker control unit'],
      ],
    },
    diagram: {
      title: 'Consumer Unit Distribution Architecture',
      ascii:
        '   [Mains In] ──► [Main Isolator] ──► [RCD 30mA] ──┬──► [6A MCB (Lighting)]\n' +
        '                                                  ├──► [32A MCB (Sockets)]\n' +
        '                                                  └──► [40A MCB (Cooker)]',
      description: 'Incoming mains distribution through isolator, RCD, and individual circuit MCBs.',
    },
    workedExamples: [
      {
        problem: 'Why is a 2.5 mm² cable in a ring final circuit permitted to carry up to 32A even though its standard tabulated current capacity is lower?',
        steps: [
          'In a ring final circuit, current travels from the consumer unit to the socket via two separate parallel paths around the ring.',
          'The total load current is shared between both legs of the loop.',
          'Conclusion: Parallel current sharing allows a 32A MCB protection rating.'
        ],
        answer: 'Current divides into two parallel paths around the ring loop, sharing the total load.'
      },
      {
        problem: 'What size MCB protects a standard domestic lighting radial wired with 1.5 mm² copper cable?',
        steps: [
          'Standard domestic lighting loads are low-power.',
          '1.5 mm² copper cable in lighting radials is protected by a 6A or 10A MCB.'
        ],
        answer: '6A or 10A MCB.'
      }
    ],
    keyPoints: [
      'Consumer units distribute power via main isolators, RCDs, and distribution MCBs.',
      'Lighting radials use 1.5 mm² cables protected by 6A/10A MCBs.',
      'Socket ring final circuits use 2.5 mm² cables protected by 32A MCBs.',
      'High-power appliances like cookers require dedicated heavy-duty radial circuits.',
    ],
    topicSummary:
      'Mastering domestic lighting and power distribution ensures safe, code-compliant residential electrical installations.',
    practiceQuestions: [
      { question: 'What cable size and MCB rating protect a standard domestic socket ring final circuit?', answer: '2.5 mm² cable protected by a 32A MCB.', explanation: 'Standard ring final circuit specification.' },
      { question: 'What cable size and MCB rating protect a domestic lighting radial?', answer: '1.5 mm² cable protected by a 6A or 10A MCB.', explanation: 'Standard lighting circuit specification.' },
      { question: 'What is the function of an RCD in a consumer unit?', answer: 'To monitor live and neutral current balance, tripping instantly on earth leakage to prevent electrocution.', explanation: 'Life-saving shock protection.' },
      { question: 'Why can a 2.5 mm² ring circuit handle a 32A load?', answer: 'Because current divides into two parallel paths around the closed loop.', explanation: 'Current sharing reduces leg loading.' },
      { question: 'What circuit type is required for an electric cooker or shower?', answer: 'Dedicated heavy-duty radial circuit (e.g., 6 mm² or 10 mm² cable).', explanation: 'High-power appliance load.' },
      { question: 'What device serves as the main incoming switch in a domestic consumer unit?', answer: 'Double-pole main isolator switch.', explanation: 'Isolates entire installation.' },
    ],
  },
  {
    id: 'sss-electrical-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'Second Term',
    order: 2,
    title: 'Commercial and Industrial Installations',
    summary: 'Three-Phase Distribution, Sub-Mains, Busbar Trunking, Power Factor Correction and Industrial Switchgear.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Commercial buildings and industrial plants demand heavy-duty electrical distribution systems capable of powering large machinery, HVAC systems, and extensive lighting grids. Understanding three-phase power, sub-mains distribution, busbar trunking, and power factor correction is essential for industrial electricians.',
    definitions: [
      { term: 'Three-Phase Power', meaning: 'An AC power distribution system utilizing three live conductors carrying sinusoidal voltages 120 degrees out of phase.' },
      { term: 'Sub-Main', meaning: 'A heavy-duty cable feeding power from the main distribution switchboard to a secondary sub-distribution board.' },
      { term: 'Busbar Trunking (Busway)', meaning: 'An enclosed metallic housing containing rigid copper or aluminum busbars for heavy current distribution.' },
      { term: 'Power Factor (cos φ)', meaning: 'The ratio of real power (kW) to apparent power (kVA) in an AC electrical circuit.' },
      { term: 'Power Factor Correction', meaning: 'Installing capacitor banks to neutralize inductive reactive power and raise power factor closer to 1.0.' },
    ],
    formulas: [
      { label: 'Three-Phase Power Formula', expression: 'P = √3 × Vl × Il × cos φ', notes: 'Vl is line voltage (400V), Il is line current, cos φ is power factor.' },
      { label: 'Apparent Power', expression: 'S = √3 × Vl × Il   (measured in kVA)', notes: 'Combines real power (kW) and reactive power (kVAR).' },
    ],
    sections: [
      {
        heading: 'Three-Phase Distribution & Sub-Mains Systems',
        paragraphs: [
          'Industrial plants utilize three-phase 400V AC distribution (L1, L2, L3, Neutral, and Earth) to power heavy motors and high-load equipment efficiently. Main switchboards distribute power via heavy-duty sub-mains cables or busbar trunking systems to floor distribution boards.',
          'Busbar trunking replaces massive cable bundles with rigid copper busbars enclosed in robust steel ducting, allowing plug-in tap-off units for flexible machinery connections.'
        ]
      },
      {
        heading: 'Inductive Loads & Power Factor Correction',
        paragraphs: [
          'Industrial motors and transformers are inductive loads that cause current to lag behind voltage, lowering the Power Factor (cos φ). A low power factor increases apparent power (kVA), causing utility companies to levy financial penalties and requiring oversized cables.',
          'Installing automated capacitor banks parallel to the load injects capacitive leading reactive power, correcting the power factor back toward 1.0.'
        ]
      }
    ],
    typesList: [
      { name: 'Three-Phase 400V Distribution', description: 'Four-wire/five-wire systems powering heavy industrial loads.', example: 'Factory motor assembly lines.' },
      { name: 'Busbar Trunking Systems', description: 'Rigid enclosed copper busbars for high-current distribution.', example: 'Commercial skyscraper riser electrical shafts.' },
      { name: 'Power Factor Correction Banks', description: 'Automatic capacitor switching banks improving electrical efficiency.', example: 'Industrial substation power factor correction.' },
    ],
    characteristics: [
      'Three-phase systems deliver 400V line-to-line and 230V line-to-neutral.',
      'Busbar trunking systems provide high-current distribution with flexible plug-in tap-off boxes.',
      'Inductive motor loads lower power factor, increasing apparent power losses.',
      'Capacitor banks correct power factor, eliminating utility penalties and freeing up cable capacity.',
    ],
    advantages: [
      'Three-phase power provides constant, smooth power delivery for heavy industrial motors.',
      'Busbar trunking handles massive currents compactly without messy cable bundles.',
      'Power factor correction reduces energy bills and increases available transformer capacity.',
    ],
    disadvantages: [
      'Industrial switchgear and three-phase installations carry high installation and equipment costs.',
      'Phase imbalance across L1, L2, and L3 causes neutral current overloading and transformer heating.',
      'Capacitor banks require periodic maintenance and controller calibration.',
    ],
    table: {
      title: 'Comparison of Single-Phase and Three-Phase Power',
      headers: ['Parameter', 'Single-Phase (Domestic)', 'Three-Phase (Industrial)'],
      rows: [
        ['Conductors', 'Live, Neutral, Earth (3 wires)', 'Three Lives (L1,L2,L3), Neutral, Earth (5 wires)'],
        ['Voltage (Nigeria)', '230V AC (Line to Neutral)', '400V AC (Line to Line) / 230V (Line to Neutral)'],
        ['Motor Capability', 'Small single-phase motors (< 2 kW)', 'Heavy industrial 3-phase induction motors'],
        ['Power Delivery', 'Pulsating power cycle', 'Continuous balanced power delivery'],
      ],
    },
    diagram: {
      title: 'Three-Phase 120° Sine Wave Phase Separation',
      ascii:
        '   Voltage ──┬─────── L1 (0°)\n' +
        '             │     / \\\n' +
        '             │    /   \\       L2 (120° offset)\n' +
        '             │   /     \\    /\n' +
        '             └──/───────\\--/──► Time\n' +
        '                         \\/\n' +
        '                          L3 (240° offset)',
      description: 'Three sinusoidal voltage waveforms separated by 120 electrical degrees.',
    },
    workedExamples: [
      {
        problem: 'A 3-phase industrial motor operates on a 400V line voltage, drawing 25A line current at a power factor of 0.85. Calculate real power (P) in kW. (Use √3 ≈ 1.732)',
        steps: [
          'Formula: P = √3 × Vl × Il × cos φ',
          'Substitute: √3 = 1.732, Vl = 400V, Il = 25A, cos φ = 0.85',
          'Calculation: P = 1.732 × 400 × 25 × 0.85 = 14,722 W ≈ 14.72 kW'
        ],
        answer: 'Real power is approximately **14.72 kW**.'
      },
      {
        problem: 'Why do industrial motor loads cause a low power factor, and how is it corrected?',
        steps: [
          'Motors are inductive, causing current to lag behind voltage and generating reactive power (kVAR).',
          'This increases apparent power (kVA) and cable heating.',
          'Correction: Automatic capacitor banks are installed in parallel to supply leading reactive power, raising power factor toward 1.0.'
        ],
        answer: 'Motors create inductive lag; parallel capacitor banks inject leading reactive power to correct it.'
      }
    ],
    keyPoints: [
      'Three-phase systems deliver balanced 400V power for heavy industrial machinery.',
      'Busbar trunking systems distribute high current efficiently in commercial and industrial plants.',
      'Inductive motor loads lower power factor, increasing apparent power losses.',
      'Power factor correction capacitor banks eliminate utility penalties and increase system capacity.',
    ],
    topicSummary:
      'Understanding three-phase distribution and power factor correction is essential for commercial and industrial electrical engineering.',
    practiceQuestions: [
      { question: 'What is the line-to-line voltage of a standard three-phase AC supply in Nigeria?', answer: '400V AC.', explanation: 'Line-to-neutral is 230V AC.' },
      { question: 'What does a low power factor in an industrial plant indicate?', answer: 'High inductive reactive power caused by uncorrected motors and transformers.', explanation: 'Lagging current increases kVA demand.' },
      { question: 'How is a low industrial power factor corrected?', answer: 'By installing parallel capacitor banks to inject leading reactive power.', explanation: 'Neutralizes inductive lag.' },
      { question: 'What is busbar trunking (busway)?', answer: 'Enclosed metallic ducting containing rigid copper busbars for high-current power distribution.', explanation: 'Alternative to massive cable bundles.' },
      { question: 'State the formula for 3-phase real power (P).', answer: 'P = √3 × Vl × Il × cos φ.', explanation: 'Incorporates line voltage, current, and power factor.' },
      { question: 'What phase angle separates the three live conductors in a 3-phase system?', answer: '120 electrical degrees.', explanation: 'Symmetrical 3-phase balance.' },
    ],
  },
  {
    id: 'sss-electrical-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'Second Term',
    order: 3,
    title: 'Earthing Systems (TN-S, TN-C-S and TT)',
    summary: 'Earthing System Classifications, TN-S, TN-C-S (PME), TT Systems, Protective Multiple Earthing and Fault Loop Paths.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Electricity supply authorities classify earthing systems based on how the source neutral and consumer installation chassis are connected to earth. Understanding TN-S, TN-C-S (Protective Multiple Earthing), and TT earthing systems is vital for ensuring fault currents clear rapidly and protecting users from electric shock.',
    definitions: [
      { term: 'TN-S System', meaning: 'An earthing system where separate neutral (N) and protective earth (PE) conductors run all the way from the transformer.' },
      { term: 'TN-C-S System (PME)', meaning: 'An earthing system combining neutral and earth into a single conductor (PEN) on the supply side, split at the consumer unit.' },
      { term: 'TT System', meaning: 'An earthing system where the supply has no earth conductor provided; the consumer relies on a local earth electrode.' },
      { term: 'PME (Protective Multiple Earthing)', meaning: 'A TN-C-S distribution method where the combined PEN conductor is earthed repeatedly along the supply network.' },
      { term: 'Fault Loop Impedance', meaning: 'The total impedance of the circuit path followed by fault current from phase conductor back to transformer neutral.' },
    ],
    formulas: [
      { label: 'TN-C-S Fault Loop Path', expression: 'Fault Path: Phase ➔ Chassis ➔ Combined PEN Conductor ➔ Transformer Neutral', notes: 'Low impedance ensures rapid protective device tripping.' },
      { label: 'TT System Fault Loop Path', expression: 'Fault Path: Phase ➔ Chassis ➔ Local Earth Rod ➔ General Earth Mass ➔ Transformer Earth Rod', notes: 'Requires RCD protection due to higher earth resistance.' },
    ],
    sections: [
      {
        heading: 'Classification of Earthing Systems: TN-S, TN-C-S and TT',
        paragraphs: [
          'International standards classify earthing systems using letters: First letter (T = direct connection to Earth, I = isolated); Second letter (S = separate neutral and earth, C = combined neutral and earth); Additional letters (S = separate).',
          'In a TN-S system, separate lead-sheathed earth wires run from the substation. In TN-C-S (PME), the supply utility combines neutral and earth into a single Protective Earth Neutral (PEN) conductor up to the consumer unit. In TT systems, no earth wire is provided by the supplier; the customer must install a certified local earth rod.'
        ]
      },
      {
        heading: 'Fault Clearance & RCD Requirements in TT Systems',
        paragraphs: [
          'TN systems feature very low earth loop impedance because of metallic earth return paths, ensuring MCBs trip instantly during faults.',
          'TT systems rely on local soil earth rods, which inherently exhibit higher resistance than metallic cable sheaths. Consequently, TT installations mandatorily require Residual Current Devices (RCDs) to ensure rapid disconnection during earth faults.'
        ]
      }
    ],
    typesList: [
      { name: 'TN-S Systems', description: 'Separate neutral and protective earth conductors from transformer.', example: 'Underground cable supplies with lead earth sheaths.' },
      { name: 'TN-C-S (PME) Systems', description: 'Combined neutral/earth supply split at consumer unit.', example: 'Standard modern UK and Nigerian urban electricity supplies.' },
      { name: 'TT Systems', description: 'Local consumer earth electrode with no utility earth wire.', example: 'Rural overhead pole-mounted transformer supplies.' },
    ],
    characteristics: [
      'TN-S provides separate neutral and earth conductors throughout the supply network.',
      'TN-C-S (PME) combines neutral and earth into a single PEN conductor on the supply side.',
      'TT systems rely entirely on a local consumer earth electrode and mandatorily require RCD protection.',
      'Low loop impedance in TN systems guarantees instant MCB fault clearance.',
    ],
    advantages: [
      'TN-C-S provides a very low-impedance earth path, ensuring rapid protective device operation.',
      'TN-S eliminates neutral-to-earth circulating fault risks via dedicated separate earth wires.',
      'TT systems remain safe and viable in rural areas where utility earth wires are unavailable.',
    ],
    disadvantages: [
      'TN-C-S (PME) presents a theoretical shock hazard if the utility combined PEN conductor breaks upstream.',
      'TT systems exhibit higher earth loop resistance, requiring sensitive RCD protection.',
      'Installation type dictates specific testing and bonding requirements.',
    ],
    table: {
      title: 'Comparison of Earthing System Types (TN-S, TN-C-S, TT)',
      headers: ['Earthing System', 'Supply Earth Provision', 'Earth Loop Impedance', 'Mandatory Protection'],
      rows: [
        ['TN-S', 'Separate Earth wire from transformer', 'Low', 'MCBs / Fuses'],
        ['TN-C-S (PME)', 'Combined Neutral & Earth (PEN)', 'Very Low', 'MCBs / Fuses'],
        ['TT', 'No utility earth; local earth rod only', 'Higher (depends on soil)', 'Mandatory RCD protection'],
      ],
    },
    diagram: {
      title: 'TN-C-S (PME) vs TT Earthing Configurations',
      ascii:
        '   TN-C-S: [Substation PEN] ──► [Split at Consumer Unit: Neutral & Earth]\n' +
        '   TT:     [Substation Live/Neutral] ──► [Local Consumer Earth Rod (No utility earth)]',
      description: 'Structural difference between utility combined PEN (TN-C-S) and local earth rod (TT) systems.',
    },
    workedExamples: [
      {
        problem: 'Why do TT earthing systems mandatorily require Residual Current Devices (RCDs)?',
        steps: [
          'TT systems rely on local soil earth rods rather than metallic utility cable sheaths.',
          'Soil earth resistance is inherently higher, limiting fault current magnitude so that standard MCBs might not trip quickly enough.',
          'Conclusion: Sensitive RCDs (e.g., 30mA) trip rapidly on small earth leakage currents, ensuring safety.'
        ],
        answer: 'Soil earth resistance is higher, limiting fault current so RCDs are mandatory for rapid trip safety.'
      },
      {
        problem: 'What do the letters in "TN-C-S" stand for in earthing classifications?',
        steps: [
          'T = Terra (Direct connection to Earth)',
          'N = Neutral (Connection of exposed conductive parts to supply neutral)',
          'C-S = Combined then Separated (Combined PEN conductor on supply, separated into PE and N at consumer unit).'
        ],
        answer: 'Terra, Neutral, Combined-Separated.'
      }
    ],
    keyPoints: [
      'Earthing systems are classified as TN-S, TN-C-S (PME), or TT based on supply and earth connections.',
      'TN-S uses separate neutral and earth conductors throughout.',
      'TN-C-S (PME) combines neutral and earth on the supply side, splitting at the consumer unit.',
      'TT systems rely on local earth electrodes and mandatorily require RCD protection.',
    ],
    topicSummary:
      'Understanding earthing system classifications ensures correct installation design and shock protection compliance.',
    practiceQuestions: [
      { question: 'What do the letters "TN-S" signify in earthing systems?', answer: 'Terra-Neutral, Separate (separate neutral and earth conductors).', explanation: 'Utility provides separate earth wire.' },
      { question: 'What is the key characteristic of a TT earthing system?', answer: 'No earth wire is provided by the utility supplier; the consumer relies entirely on a local earth electrode.', explanation: 'Local earth rod installation.' },
      { question: 'Why are RCDs mandatory in TT earthing installations?', answer: 'Because local earth loop resistance is higher, requiring sensitive RCDs to trip rapidly on earth leakage.', explanation: 'Compensates for higher soil earth resistance.' },
      { question: 'What does PME stand for in TN-C-S distribution systems?', answer: 'Protective Multiple Earthing.', explanation: 'Combined PEN conductor earthed repeatedly.' },
      { question: 'Which earthing system combines neutral and earth into a single conductor on the supply side?', answer: 'TN-C-S (PME).', explanation: 'PEN conductor split at consumer unit.' },
      { question: 'What does the first letter "T" represent in IEC earthing codes?', answer: 'Terra (Direct electrical connection to Earth).', explanation: 'Earth electrode connection.' },
    ],
  },
  {
    id: 'sss-electrical-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'Second Term',
    order: 4,
    title: 'Switchgear and Protection Devices',
    summary: 'HRC Fuses, Miniature Circuit Breakers (MCBs), Moulded Case Circuit Breakers (MCCBs), Air Circuit Breakers (ACBs) and Discrimination.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Switchgear encompasses central disconnect switches, fuses, and circuit breakers that protect electrical power systems from overloads and short circuits. Proper discrimination (selective coordination) ensures that only the protective device closest to the fault trips, keeping the rest of the electrical installation powered.',
    definitions: [
      { term: 'Switchgear', meaning: 'The combination of electrical disconnect switches, fuses, and circuit breakers used to control and protect electrical equipment.' },
      { term: 'HRC Fuse (High Rupturing Capacity)', meaning: 'A robust cartridge fuse capable of safely interrupting massive short-circuit currents without exploding.' },
      { term: 'MCCB (Moulded Case Circuit Breaker)', meaning: 'A heavy-duty circuit breaker protecting industrial circuits carrying currents from 100A up to 2500A.' },
      { term: 'Discrimination (Selectivity)', meaning: 'The coordination of protective devices so that only the device immediately upstream of a fault trips.' },
      { term: 'Breaking Capacity', meaning: 'The maximum short-circuit current a circuit breaker or fuse can safely interrupt without destruction.' },
    ],
    formulas: [
      { label: 'Short-Circuit Fault Current', expression: 'Isc = Vline / Z_loop', notes: 'High short-circuit currents require switchgear with high breaking capacity.' },
      { label: 'Discrimination Ratio Rule', expression: 'Upstream Device Rating ≥ 2 × Downstream Device Rating', notes: 'Ensures selective tripping coordination.' },
    ],
    sections: [
      {
        heading: 'Protective Devices: HRC Fuses, MCBs, MCCBs and ACBs',
        paragraphs: [
          'High Rupturing Capacity (HRC) fuses contain pure silver fuse elements embedded in silica sand inside a ceramic body, safely extinguishing massive short-circuit arcs.',
          'Miniature Circuit Breakers (MCBs) provide thermal and magnetic trip protection for domestic circuits. For heavier industrial currents, Moulded Case Circuit Breakers (MCCBs) and Air Circuit Breakers (ACBs) provide adjustable trip units and massive short-circuit breaking capacities (up to 100 kA).'
        ]
      },
      {
        heading: 'Circuit Discrimination (Selectivity)',
        paragraphs: [
          'Discrimination ensures that if a fault occurs on a final circuit, only the local MCB protecting that circuit trips, while the sub-main MCCB and main incoming ACB remain closed.',
          'Achieving discrimination requires careful coordination of time-current characteristic curves between upstream and downstream protective devices.'
        ]
      }
    ],
    typesList: [
      { name: 'HRC Cartridge Fuses', description: 'High-speed short-circuit protection for industrial switchboards.', example: 'Main incoming distribution board fuses.' },
      { name: 'Miniature Circuit Breakers (MCBs)', description: 'Thermal-magnetic resettable breakers for 6A to 63A circuits.', example: 'Consumer unit circuit protection.' },
      { name: 'Air Circuit Breakers (ACBs)', description: 'Heavy-duty main incoming industrial breakers (> 1000A).', example: 'Substation main incoming switchboards.' },
    ],
    characteristics: [
      'HRC fuses safely interrupt massive short-circuit currents using silica sand arc quenching.',
      'MCBs provide thermal overload (bimetallic strip) and magnetic short-circuit (solenoid) tripping.',
      'Discrimination ensures only the protective device closest to the fault opens.',
      'Breaking capacity must exceed prospective short-circuit current (PSCC) at the installation point.',
    ],
    advantages: [
      'Protects heavy electrical infrastructure and prevents catastrophic switchboard explosions.',
      'Resettable circuit breakers restore power rapidly after minor overloads.',
      'Discrimination prevents whole-building blackouts from a single localized circuit fault.',
    ],
    disadvantages: [
      'HRC fuses must be physically replaced after blowing.',
      'Industrial MCCBs and ACBs require periodic calibration and trip-curve testing.',
      'Poor discrimination coordination causes unnecessary main switchboard tripping during minor faults.',
    ],
    table: {
      title: 'Comparison of Circuit Protection Switchgear',
      headers: ['Protection Device', 'Current Range', 'Breaking Capacity', 'Typical Application'],
      rows: [
        ['HRC Fuse', '2A - 800A', 'Up to 100 kA', 'Industrial sub-mains and motor backups'],
        ['MCB (Type B/C/D)', '0.5A - 125A', '6 kA - 15 kA', 'Domestic and commercial distribution boards'],
        ['MCCB', '100A - 2,500A', '25 kA - 85 kA', 'Commercial building main panels'],
        ['ACB', '800A - 6,300A', 'Up to 150 kA', 'Substation main incoming switchgear'],
      ],
    },
    diagram: {
      title: 'Protective Device Discrimination Hierarchy',
      ascii:
        '   [Main ACB (1000A)] ──► [Sub-Main MCCB (250A)] ──► [Final MCB (32A)] ──► [Fault]\n' +
        '   (Only Final MCB trips; upstream MCCB and ACB remain closed due to discrimination)',
      description: 'Hierarchical selective coordination ensuring only the local circuit breaker trips.',
    },
    workedExamples: [
      {
        problem: 'What is the purpose of circuit discrimination (selectivity) in electrical distribution?',
        steps: [
          'Discrimination coordinates protective devices so that only the breaker immediately upstream of a fault trips.',
          'This confines power loss to the faulted circuit, keeping the rest of the building powered.',
          'Conclusion: Prevents whole-building blackouts.'
        ],
        answer: 'To ensure only the local protective device trips during a fault, preventing whole-building blackouts.'
      },
      {
        problem: 'Why are HRC fuses filled with pure silica sand?',
        steps: [
          'When a heavy short-circuit blows an HRC fuse, an intense electrical arc forms.',
          'The silica sand absorbs arc thermal energy rapidly, cooling and extinguishing the arc before it can explode the ceramic cartridge.',
          'Conclusion: Provides high rupturing capacity (HRC).'
        ],
        answer: 'To absorb thermal energy and rapidly extinguish short-circuit electrical arcs.'
      }
    ],
    keyPoints: [
      'Switchgear includes disconnect switches, fuses, and circuit breakers protecting electrical systems.',
      'HRC fuses safely interrupt massive short-circuit currents using silica sand arc quenching.',
      'MCBs, MCCBs, and ACBs provide scalable thermal-magnetic protection across commercial and industrial plants.',
      'Discrimination ensures selective tripping, isolating only the faulted circuit.',
    ],
    topicSummary:
      'Mastering switchgear selection and discrimination ensures selective fault clearance and continuous power reliability.',
    practiceQuestions: [
      { question: 'What does HRC stand for in fuse technology?', answer: 'High Rupturing Capacity.', explanation: 'Safely interrupts massive short-circuit currents.' },
      { question: 'What is circuit discrimination (selectivity)?', answer: 'Coordinating protective devices so only the device closest to the fault trips.', explanation: 'Prevents whole-building blackouts.' },
      { question: 'What dual mechanisms trigger a Miniature Circuit Breaker (MCB)?', answer: 'Bimetallic strip (thermal overload) and electromagnetic solenoid (magnetic short-circuit).', explanation: 'Dual-action trip mechanism.' },
      { question: 'What is the breaking capacity of a protective device?', answer: 'The maximum short-circuit current the device can safely interrupt without destruction.', explanation: 'Must exceed prospective fault current.' },
      { question: 'What heavy-duty circuit breaker protects industrial circuits up to 2500A?', answer: 'Moulded Case Circuit Breaker (MCCB).', explanation: 'Industrial distribution protection.' },
      { question: 'Why is silica sand packed inside HRC fuse cartridges?', answer: 'To absorb arc energy and extinguish short-circuit electrical arcs rapidly.', explanation: 'Arc quenching medium.' },
    ],
  },
  {
    id: 'sss-electrical-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'Second Term',
    order: 5,
    title: 'Electrical Building Services & Automation',
    summary: 'Building Management Systems (BMS), Smart Home Automation, Lighting Control, HVAC Interfacing and Energy Metering.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Modern buildings integrate advanced electrical services and automation to optimize energy consumption, enhance security, and maximize occupant comfort. Building Management Systems (BMS) and smart home protocols coordinate lighting, HVAC, access control, and energy metering through centralized digital networks.',
    definitions: [
      { term: 'BMS (Building Management System)', meaning: 'A computer-based control system installed in buildings to monitor and control mechanical and electrical equipment.' },
      { term: 'Smart Home Automation', meaning: 'The automatic control of household appliances, lighting, heating, and security via digital smartphone or sensor networks.' },
      { term: 'HVAC', meaning: 'Heating, Ventilation, and Air Conditioning systems controlling indoor climate and air quality.' },
      { term: 'Smart Energy Meter', meaning: 'An electronic meter recording electricity consumption in real-time and communicating data back to utility providers.' },
      { term: 'KNX / DALI', meaning: 'Standardized international communication protocols for building automation and digital lighting control.' },
    ],
    formulas: [
      { label: 'Energy Consumption Calculation', expression: 'Energy (kWh) = Power (kW) × Time (hours)', notes: 'Used by smart meters to calculate billing.' },
      { label: 'HVAC Energy Efficiency Ratio (EER)', expression: 'EER = Cooling Output (BTU/hr) / Electrical Power Input (Watts)', notes: 'Higher EER indicates greater air conditioning efficiency.' },
    ],
    sections: [
      {
        heading: 'Building Management Systems (BMS) & HVAC Integration',
        paragraphs: [
          'Commercial buildings rely on Building Management Systems (BMS) to centralize control of HVAC chillers, ventilation fans, fire alarms, and security access. Sensors monitor occupancy and temperature, automatically adjusting airflow and lighting to minimize energy waste.',
          'Digital protocols like DALI (Digital Addressable Lighting Interface) allow individual dimming and monitoring of every lighting fixture in a commercial tower.'
        ]
      },
      {
        heading: 'Smart Home Automation & Energy Metering',
        paragraphs: [
          'Residential automation utilizes smart switches, wireless mesh networks (Zigbee, Wi-Fi, Z-Wave), and voice assistants to automate lighting, motorized curtains, and smart thermostats.',
          'Smart energy meters provide real-time consumption data, helping homeowners track high-energy appliances and optimize power usage during peak tariff hours.'
        ]
      }
    ],
    typesList: [
      { name: 'Building Management Systems (BMS)', description: 'Centralized commercial HVAC and electrical supervisory computers.', example: 'Skyscraper climate and security control rooms.' },
      { name: 'DALI Lighting Networks', description: 'Digital addressable lighting control protocols.', example: 'Commercial office automated dimming systems.' },
      { name: 'Smart Home Hubs', description: 'Wireless IoT automation controllers.', example: 'Voice-controlled domestic smart switches and thermostats.' },
    ],
    characteristics: [
      'BMS platforms integrate HVAC, lighting, security, and fire alarm systems onto a single dashboard.',
      'DALI protocols allow individual addressing and two-way status reporting for every lighting fixture.',
      'Smart meters record energy consumption in real-time, communicating data to utility servers.',
      'Automated scheduling and occupancy sensors eliminate energy waste in unoccupied rooms.',
    ],
    advantages: [
      'Reduces building energy consumption and operating carbon emissions significantly.',
      'Enhances occupant comfort through automated climate and lighting adjustments.',
      'Provides remote monitoring and automated fault diagnostics for facility managers.',
    ],
    disadvantages: [
      'High initial capital cost for BMS hardware, sensors, and software programming.',
      'Cybersecurity vulnerabilities if smart building networks connect to insecure external internet lines.',
      'Requires specialized technicians for system commissioning and maintenance.',
    ],
    table: {
      title: 'Building Automation Protocols and Applications',
      headers: ['Automation Protocol', 'Medium / Network Type', 'Primary Application'],
      rows: [
        ['DALI', '2-wire digital bus', 'Commercial digital lighting control and dimming'],
        ['KNX', 'Twisted pair bus / IP', 'Commercial and high-end residential building automation'],
        ['Zigbee / Z-Wave', 'Wireless mesh radio', 'Smart home wireless sensors and lighting switches'],
        ['BACnet', 'Ethernet / RS-485', 'Commercial HVAC and building management integration'],
      ],
    },
    diagram: {
      title: 'BMS Centralized Building Integration Architecture',
      ascii:
        '   [Sensors & Meters] ──► [BMS Controller / PLC] ──► [HVAC / Lighting / Security Actuators]\n' +
        '                                  │\n' +
        '                           [Cloud Dashboard / Facility Manager PC]',
      description: 'Centralized supervisory control of building electrical and mechanical services.',
    },
    workedExamples: [
      {
        problem: 'A commercial air conditioning unit consumes 5 kW of electrical power and operates for 10 hours a day. Calculate daily energy consumption in kWh.',
        steps: [
          'Formula: Energy (kWh) = Power (kW) × Time (hours)',
          'Substitute: Power = 5 kW, Time = 10 hours',
          'Calculation: 5 kW × 10 hours = 50 kWh'
        ],
        answer: 'Daily energy consumption is **50 kWh**.'
      },
      {
        problem: 'What is the primary benefit of DALI (Digital Addressable Lighting Interface) over traditional relay switching?',
        steps: [
          'Traditional switching turns entire lighting circuits ON or OFF simultaneously.',
          'DALI assigns a digital address to every individual light fixture, allowing independent dimming, grouping, and fault reporting.',
          'Conclusion: Provides precise individual lighting control and energy savings.'
        ],
        answer: 'Allows individual digital addressing, dimming, and status reporting for every lighting fixture.'
      }
    ],
    keyPoints: [
      'Building Management Systems (BMS) centralize commercial HVAC, lighting, and security control.',
      'DALI and KNX are standardized digital protocols for building automation and lighting control.',
      'Smart home automation utilizes wireless mesh networks for domestic convenience and energy savings.',
      'Smart energy meters provide real-time consumption data to optimize power management.',
    ],
    topicSummary:
      'Mastering building services and automation enables electricians to integrate smart, energy-efficient electrical systems.',
    practiceQuestions: [
      { question: 'What does BMS stand for in commercial building services?', answer: 'Building Management System.', explanation: 'Centralized supervisory control system.' },
      { question: 'What is DALI used for in commercial electrical installations?', answer: 'Digital addressable lighting control and dimming for individual light fixtures.', explanation: '2-wire digital lighting bus.' },
      { question: 'How do occupancy sensors save building energy?', answer: 'By automatically switching off lighting and adjusting HVAC when rooms are unoccupied.', explanation: 'Eliminates unnecessary energy waste.' },
      { question: 'What wireless technologies are commonly used in smart home automation?', answer: 'Zigbee, Z-Wave, and Wi-Fi mesh networks.', explanation: 'Low-power wireless IoT protocols.' },
      { question: 'What formula calculates electrical energy consumption in kilowatt-hours (kWh)?', answer: 'Energy (kWh) = Power (kW) × Time (hours).', explanation: 'Standard billing energy equation.' },
      { question: 'What is the main advantage of smart energy meters over traditional electromechanical meters?', answer: 'They record real-time consumption data and communicate automatically with utility providers.', explanation: 'Digital automated metering.' },
    ],
  },
  {
    id: 'sss-electrical-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'Second Term',
    order: 6,
    title: 'Standby Power and Generator Systems',
    summary: 'Backup Generators, Automatic Transfer Switches (ATS), Synchronizing Panels, UPS Systems and Generator Sizing.',
    readMinutes: 15,
    notes: [],
    introduction:
      'With frequent electrical grid instability, standby power systems are critical for hospitals, data centers, banks, and commercial buildings. Backup diesel generators coupled with Automatic Transfer Switches (ATS) and Uninterruptible Power Supplies (UPS) ensure uninterrupted power continuity during grid failures.',
    definitions: [
      { term: 'Standby Generator', meaning: 'A backup diesel or gas generator providing emergency electrical power during grid outages.' },
      { term: 'ATS (Automatic Transfer Switch)', meaning: 'An intelligent switching device that automatically transfers building load from grid power to standby generator during outages.' },
      { term: 'UPS (Uninterruptible Power Supply)', meaning: 'An electrical apparatus providing emergency battery backup power instantaneously if the main power source fails.' },
      { term: 'Synchronizing Panel', meaning: 'Switchgear used to match generator voltage, frequency, and phase angle before paralleling multiple generators.' },
      { term: 'Base Load', meaning: 'The minimum continuous electrical power demand required by a facility.' },
    ],
    formulas: [
      { label: 'Generator Sizing Rule', expression: 'Generator kVA ≥ (Total Connected Load kVA × Starting Surge Factor) / Power Factor', notes: 'Accounts for motor starting current surges.' },
      { label: 'UPS Backup Time Estimation', expression: 'Backup Time (Hours) = (Battery Capacity (Ah) × Voltage (V)) / Load Power (Watts)', notes: 'Approximates runtime during outages.' },
    ],
    sections: [
      {
        heading: 'Standby Generators & Automatic Transfer Switches (ATS)',
        paragraphs: [
          'When the utility grid fails, an Automatic Transfer Switch (ATS) detects the voltage loss within seconds, sends a start signal to the standby diesel generator, and switches building loads from the grid to the generator once voltage and frequency stabilize.',
          'When utility grid power returns and stabilizes, the ATS transfers the load back to the grid and runs the generator on a cool-down cycle before shutting down.'
        ]
      },
      {
        heading: 'Uninterruptible Power Supplies (UPS) & Data Center Protection',
        paragraphs: [
          'Because diesel generators take 10 to 15 seconds to start and synchronize, sensitive computers and medical equipment require an Uninterruptible Power Supply (UPS) to bridge the gap instantly without microsecond power interruptions.',
          'Online double-conversion UPS systems continuously rectify AC mains to DC and invert it back to clean AC, providing absolute isolation from grid surges and sags.'
        ]
      }
    ],
    typesList: [
      { name: 'Diesel Standby Generators', description: 'Heavy-duty internal combustion backup generators.', example: 'Hospital and telecommunication tower emergency power.' },
      { name: 'Automatic Transfer Switches (ATS)', description: 'Intelligent motorized contactor switches transferring loads.', example: 'Commercial building sub-main switchboards.' },
      { name: 'Online Double-Conversion UPS', description: 'Zero-transfer-time battery backup power systems.', example: 'Data center server racks and ICU medical equipment.' },
    ],
    characteristics: [
      'ATS units monitor grid voltage and automatically start backup generators during outages.',
      'UPS systems provide zero-transfer-time battery backup to bridge the gap before generators start.',
      'Generator sizing must account for heavy motor starting current surges.',
      'Synchronizing panels allow multiple generators to run in parallel to share massive loads.',
    ],
    advantages: [
      'Ensures zero downtime for critical facilities during utility grid blackouts.',
      'Protects sensitive IT and medical hardware from voltage sags, surges, and spikes.',
      'Fully automated operation requires no manual intervention during emergencies.',
    ],
    disadvantages: [
      'Diesel generators require routine fuel polishing, oil changes, and weekly exercise runs.',
      'High initial capital outlay for commercial generators, ATS switchgear, and UPS battery banks.',
      'Acoustic enclosures and exhaust ventilation require careful mechanical engineering design.',
    ],
    table: {
      title: 'Comparison of Standby Power Technologies',
      headers: ['Standby Technology', 'Response / Transfer Time', 'Primary Energy Source', 'Typical Application'],
      rows: [
        ['Standby Diesel Generator', '10 - 15 seconds', 'Diesel fuel tank', 'Whole-building emergency backup power'],
        ['Automatic Transfer Switch (ATS)', '1 - 3 seconds', 'Motorized electrical switching', 'Switching between grid and generator'],
        ['Online UPS (Double Conversion)', '0 seconds (Instantaneous)', 'Rechargeable battery bank', 'Data center servers, hospital ICU equipment'],
        ['Solar Inverter with Battery', 'Instantaneous', 'Solar PV + Lithium Battery', 'Domestic and small office backup'],
      ],
    },
    diagram: {
      title: 'Grid to Generator Automatic Transfer Switch (ATS) Wiring',
      ascii:
        '   [Utility Grid] ──┐\n' +
        '                    ├──► [ATS Controller & Switch] ──► [Building Loads]\n' +
        '   [Diesel Gen]   ──┘\n' +
        '   (ATS senses grid failure, starts generator, and switches loads automatically)',
      description: 'Automatic transfer switch routing power from utility grid or standby generator to building loads.',
    },
    workedExamples: [
      {
        problem: 'A data center load requires 20 kW at a power factor of 0.8. Calculate the minimum generator kVA rating required.',
        steps: [
          'Apparent Power S (kVA) = Real Power (kW) / Power Factor (cos φ)',
          'Substitute: Real Power = 20 kW, cos φ = 0.8',
          'Calculation: S = 20 / 0.8 = 25 kVA (Apply safety surge factor of 1.25 for motor/server startup: 25 × 1.25 = 31.25 kVA)'
        ],
        answer: 'Recommended generator rating is at least **31.25 kVA**.'
      },
      {
        problem: 'Why is an online double-conversion UPS required for hospital surgical equipment alongside a diesel generator?',
        steps: [
          'A diesel generator takes 10 to 15 seconds to start and synchronize during a blackout.',
          'Surgical equipment cannot tolerate even a 1-second power interruption.',
          'Conclusion: An online UPS provides instant, zero-transfer-time backup power while the generator starts.'
        ],
        answer: 'To provide instantaneous zero-transfer backup power during the 10-second gap before the diesel generator starts.'
      }
    ],
    keyPoints: [
      'Standby generators provide emergency backup power during utility grid failures.',
      'Automatic Transfer Switches (ATS) switch building loads from grid to generator automatically.',
      'Uninterruptible Power Supplies (UPS) provide instant zero-transfer battery backup.',
      'Generator sizing must account for heavy starting current surges and power factor.',
    ],
    topicSummary:
      'Mastering standby power systems, ATS units, and UPS installations ensures uninterrupted power continuity for critical infrastructure.',
    practiceQuestions: [
      { question: 'What is the primary function of an Automatic Transfer Switch (ATS)?', answer: 'To automatically transfer building load from utility grid to standby generator during a power outage.', explanation: 'Automated source switching.' },
      { question: 'Why is an online UPS required alongside a standby diesel generator?', answer: 'To provide instantaneous zero-transfer battery backup during the 10-second gap before the generator starts.', explanation: 'Prevents microsecond power interruptions.' },
      { question: 'What factor must be accounted for when sizing a standby generator for motor loads?', answer: 'Starting current surge (5 to 8 times full load current) and power factor.', explanation: 'Prevents generator overload tripping.' },
      { question: 'What does UPS stand for in electrical backup systems?', answer: 'Uninterruptible Power Supply.', explanation: 'Instantaneous battery backup.' },
      { question: 'What fuel do commercial building standby emergency generators typically consume?', answer: 'Diesel fuel.', explanation: 'Reliable internal combustion fuel.' },
      { question: 'What switchgear is required to run multiple backup generators in parallel?', answer: 'Synchronizing panel.', explanation: 'Matches voltage, frequency, and phase angle.' },
    ],
  },
  {
    id: 'sss-electrical-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'Second Term',
    order: 7,
    title: 'Renewable Energy Integration in Electrical Installations',
    summary: 'Solar PV Grid-Tied Systems, Hybrid Inverters, Net Metering, Battery Storage Banks and Microgrids.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Modern electrical installations increasingly integrate renewable energy sources—predominantly photovoltaic (PV) solar power—into domestic and commercial distribution boards. Electricians must understand grid-tied inverters, hybrid energy storage systems, net metering, and safe interconnection protocols.',
    definitions: [
      { term: 'Grid-Tied Solar System', meaning: 'A solar PV installation connected directly to the utility electrical grid without battery storage.' },
      { term: 'Hybrid Inverter', meaning: 'An advanced inverter managing power flow simultaneously between solar panels, battery storage, and the utility grid.' },
      { term: 'Net Metering', meaning: 'A billing mechanism allowing solar system owners to export excess generated electricity back to the utility grid for credit.' },
      { term: 'Microgrid', meaning: 'A localized grouping of electricity generation, energy storage, and loads operating independently or connected to the main grid.' },
      { term: 'Anti-Islanding', meaning: 'A mandatory safety feature ensuring grid-tied inverters shut down instantly if utility mains power fails.' },
    ],
    formulas: [
      { label: 'Grid Feed-In Net Power', expression: 'P_net = P_solar_generation - P_building_load', notes: 'Positive value exports to grid; negative value imports from grid.' },
      { label: 'Inverter Sizing Ratio (DC/AC)', expression: 'DC Solar Array Rating ≤ 1.2 × AC Inverter Rating', notes: 'Optimizes inverter loading efficiency.' },
    ],
    sections: [
      {
        heading: 'Grid-Tied Versus Hybrid Solar Installations',
        paragraphs: [
          'Grid-tied solar systems feed solar DC power through an inverter directly into the building distribution board, offsetting utility consumption. Any surplus energy can be exported back to the grid via net metering.',
          'Hybrid systems combine solar panels, hybrid inverters, and lithium battery banks, providing both grid-tied bill savings and uninterrupted backup power during utility blackouts.'
        ]
      },
      {
        heading: 'Anti-Islanding Safety & Interconnection Protocols',
        paragraphs: [
          'Anti-islanding is a critical safety requirement for all grid-tied inverters. If the utility grid fails, the inverter must disconnect within milliseconds; otherwise, it would continue energizing local distribution lines, risking the lives of utility linesmen repairing downed cables.',
          'Electricians must install dedicated AC isolators, bidirectional generation meters, and certified protective relays when interconnecting solar systems to building switchboards.'
        ]
      }
    ],
    typesList: [
      { name: 'Grid-Tied Solar Inverters', description: 'Synchronized inverters exporting solar power to the grid.', example: 'Commercial rooftop net-metered solar arrays.' },
      { name: 'Hybrid Energy Storage Inverters', description: 'Manages solar generation, batteries, and grid import/export.', example: 'Modern residential backup solar systems.' },
      { name: 'Anti-Islanding Protection Relays', description: 'Disconnects solar generation instantly upon grid failure.', example: 'Mandatory grid-interconnection switchgear.' },
    ],
    characteristics: [
      'Grid-tied inverters synchronize their AC output frequency and phase angle with the utility grid.',
      'Anti-islanding protection shuts down solar inverters instantly during utility power outages.',
      'Hybrid inverters manage simultaneous power flow between solar panels, battery banks, and the grid.',
      'Net metering records exported electricity, crediting owners on utility bills.',
    ],
    advantages: [
      'Significantly reduces electricity bills by generating on-site renewable energy.',
      'Hybrid systems provide seamless backup power during frequent grid blackouts.',
      'Contributes to global carbon emission reduction and sustainable energy goals.',
    ],
    disadvantages: [
      'Pure grid-tied systems shut down during blackouts unless equipped with battery backup.',
      'High initial capital investment for premium hybrid inverters and lithium battery storage.',
      'Stringent utility interconnection approval processes and inspection requirements.',
    ],
    table: {
      title: 'Comparison of Solar PV System Configurations',
      headers: ['System Configuration', 'Battery Storage', 'Grid Connection', 'Operation During Blackout'],
      rows: [
        ['Pure Grid-Tied', 'None', 'Connected', 'Shuts down (Anti-islanding safety)'],
        ['Off-Grid (Standalone)', 'Required (Large bank)', 'Disconnected', 'Continues operating normally'],
        ['Hybrid Solar System', 'Required (Battery bank)', 'Connected', 'Switches to battery backup instantly'],
      ],
    },
    diagram: {
      title: 'Hybrid Solar Inverter Installation Topology',
      ascii:
        '   [Solar Array] ──► [Hybrid Inverter] ──┬──► [Lithium Battery Bank]\n' +
        '                           │             ├──► [Consumer Unit / Home Loads]\n' +
        '                           └──(Grid)─────┴──► [Utility Meter & Grid]',
      description: 'Power distribution topology in a hybrid solar energy storage installation.',
    },
    workedExamples: [
      {
        problem: 'What is anti-islanding, and why is it mandatory for grid-tied solar inverters?',
        steps: [
          'If utility grid power fails, utility linesmen work on cables assuming they are dead.',
          'If a grid-tied solar inverter kept feeding power into the dead grid ("islanded"), it would electrocute utility workers.',
          'Anti-islanding safety circuits detect grid failure and disconnect the inverter within milliseconds.'
        ],
        answer: 'An automatic safety feature disconnecting the inverter during grid failure to protect utility linesmen from electrocution.'
      },
      {
        problem: 'A hybrid inverter supplies 4 kW of power to a home while the solar panels generate 6 kW. What happens to the surplus 2 kW?',
        steps: [
          'Home load = 4 kW; Solar generation = 6 kW.',
          'Surplus power = 6 kW - 4 kW = 2 kW.',
          'Result: The 2 kW surplus power charges the battery bank or is exported to the utility grid via net metering.'
        ],
        answer: 'The surplus 2 kW charges the battery bank or is exported to the grid.'
      }
    ],
    keyPoints: [
      'Grid-tied solar systems connect directly to the utility grid, while hybrid systems include battery storage.',
      'Anti-islanding protection is a mandatory safety feature disconnecting inverters during grid failures.',
      'Net metering allows owners to export excess solar electricity back to the grid for billing credits.',
      'Hybrid inverters intelligently manage power flow between solar panels, batteries, and utility mains.',
    ],
    topicSummary:
      'Mastering renewable energy integration ensures safe, compliant interconnection of solar PV systems into electrical installations.',
    practiceQuestions: [
      { question: 'What is anti-islanding in grid-tied solar installations?', answer: 'A mandatory safety mechanism that shuts down the solar inverter instantly if the utility grid fails.', explanation: 'Protects linesmen from electrocution.' },
      { question: 'What is the key difference between a grid-tied solar system and a hybrid system?', answer: 'Hybrid systems include battery storage for backup power during blackouts, while pure grid-tied systems do not.', explanation: 'Battery energy storage inclusion.' },
      { question: 'What is net metering?', answer: 'A billing mechanism allowing solar owners to export excess electricity back to the grid for credits.', explanation: 'Bidirectional utility billing.' },
      { question: 'What happens to a pure grid-tied solar system during a utility grid blackout?', answer: 'It shuts down automatically for anti-islanding safety.', explanation: 'Cannot power a dead grid.' },
      { question: 'What device manages simultaneous power flow between solar panels, batteries, and the grid?', answer: 'Hybrid inverter.', explanation: 'Intelligent multi-port power manager.' },
      { question: 'Why must grid-tied inverters synchronize with the utility grid?', answer: 'To match AC frequency and phase angle before exporting power into distribution lines.', explanation: 'Grid synchronization requirement.' },
    ],
  },
  {
    id: 'sss-electrical-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'Second Term',
    order: 8,
    title: 'Estimating, Costing and Electrical Contracts',
    summary: 'Bill of Quantities (BOQ), Material Estimating, Labor Costing, Tender Documentation and Electrical Contracting Regulations.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Successful electrical contracting requires precise estimating and costing skills. Before commencing any installation project, contractors must calculate material quantities, labor hours, overheads, and profit margins to compile a competitive Bill of Quantities (BOQ) and professional tender quotation.',
    definitions: [
      { term: 'Bill of Quantities (BOQ)', meaning: 'A comprehensive document itemizing all materials, equipment, and labor required to complete an electrical project.' },
      { term: 'Tender Quotation', meaning: 'A formal contractor’s offer detailing the exact cost and terms for executing a specified electrical project.' },
      { term: 'Overhead Costs', meaning: 'Indirect business expenses not tied to a specific project (rent, insurance, transport, tools).' },
      { term: 'Profit Margin', meaning: 'The percentage markup added to total project costs to ensure commercial profitability.' },
      { term: 'Specification Document', meaning: 'A detailed engineering document outlining technical standards, cable sizes, and accessory brands required.' },
    ],
    formulas: [
      { label: 'Total Tender Quotation Price', expression: 'Total Price = Material Costs + Labor Costs + Overheads + Profit Margin', notes: 'Standard electrical contracting pricing formula.' },
      { label: 'Contingency Allowance', expression: 'Contingency = Direct Cost × 5% to 10%', notes: 'Buffers against unforeseen material price fluctuations or site delays.' },
    ],
    sections: [
      {
        heading: 'Bill of Quantities (BOQ) & Material Take-Off',
        paragraphs: [
          'Estimating begins with a detailed material take-off (MTO) from architectural and electrical floor plans. Contractors quantify every cable drum, conduit length, consumer unit, MCB, switch, and socket outlet required.',
          'Accurate material take-offs prevent costly on-site shortages or excessive leftover stock, ensuring competitive pricing.'
        ]
      },
      {
        heading: 'Labor Costing, Overheads and Tender Quotations',
        paragraphs: [
          'Labor costs are calculated by estimating total working hours required by electricians and apprentices, multiplied by hourly labor rates plus insurance and welfare expenses.',
          'Contractors add indirect overhead costs and a commercial profit margin (typically 10% to 20%) to produce a formal, professional tender quotation.'
        ]
      }
    ],
    typesList: [
      { name: 'Bill of Quantities (BOQ)', description: 'Itemized material and labor pricing schedule.', example: 'Commercial building electrical tender document.' },
      { name: 'Material Take-Off (MTO)', description: 'Quantity takeoff from architectural drawings.', example: 'Counting lighting points and socket drops.' },
      { name: 'Formal Tender Quotations', description: 'Commercial pricing bids submitted to clients.', example: 'Competitive electrical contractor bids.' },
    ],
    characteristics: [
      'BOQ itemizes every material, accessory, and labor hour required for project execution.',
      'Labor costs factor in technician hourly rates, estimated installation hours, and crew size.',
      'Overheads include indirect business expenses like transport, insurance, and tool depreciation.',
      'Profit margins ensure commercial viability and business growth.',
    ],
    advantages: [
      'Accurate estimating prevents financial losses and ensures profitable project execution.',
      'Detailed BOQs provide clear contractual transparency between client and electrical contractor.',
      'Professional tenders enhance business reputation and win competitive contracts.',
    ],
    disadvantages: [
      'Underestimating labor hours or material price inflation leads to severe project financial losses.',
      'Detailed take-offs from complex architectural drawings are time-consuming.',
      'Fierce market competition can force contractors to cut margins uncomfortably thin.',
    ],
    table: {
      title: 'Typical Electrical Project Cost Breakdown Structure',
      headers: ['Cost Category', 'Description of Expenses', 'Typical Percentage of Total Bid'],
      rows: [
        ['Direct Materials', 'Cables, conduits, consumer units, switches, sockets', '40% - 50%'],
        ['Direct Labor', 'Electrician wages, supervisor rates, installation hours', '25% - 35%'],
        ['Indirect Overheads', 'Transport, insurance, tool wear, permits', '10% - 15%'],
        ['Profit Margin & Contingency', 'Business profit markup and unexpected price buffer', '10% - 20%'],
      ],
    },
    diagram: {
      title: 'Electrical Estimating and Tender Workflow',
      ascii:
        '   [Drawings] ──► [Material Take-Off (BOQ)] ──► [Labor Costing] ──► [Add Overheads & Profit] ──► [Tender Bid]',
      description: 'Sequential workflow from architectural drawings to final contractor tender quotation.',
    },
    workedExamples: [
      {
        problem: 'An electrical contractor calculates direct material costs at ₦1,500,000 and direct labor costs at ₦1,000,000. Overheads are 15% of direct costs, and the desired profit margin is 20% of total cost. Calculate the final tender quotation price.',
        steps: [
          'Direct Costs = Materials (₦1,500,000) + Labor (₦1,000,000) = ₦2,500,000',
          'Overheads = 15% of ₦2,500,000 = ₦375,000',
          'Total Cost = Direct Costs + Overheads = ₦2,500,000 + ₦375,000 = ₦2,875,000',
          'Profit Margin = 20% of ₦2,875,000 = ₦575,000',
          'Final Tender Price = Total Cost + Profit = ₦2,875,000 + ₦575,000 = ₦3,450,000'
        ],
        answer: 'Final tender quotation price is **₦3,450,000**.'
      },
      {
        problem: 'What is the purpose of a Bill of Quantities (BOQ) in an electrical contracting project?',
        steps: [
          'A BOQ provides a transparent, itemized schedule of every material, cable length, and labor requirement.',
          'It allows clients to compare competing contractor bids accurately and gives electricians a clear procurement roadmap.',
          'Conclusion: Ensures transparency and precise material budgeting.'
        ],
        answer: 'To provide an itemized schedule of all materials and labor, ensuring transparent budgeting and competitive bidding.'
      }
    ],
    keyPoints: [
      'Estimating requires precise material take-offs from architectural and electrical drawings.',
      'Bill of Quantities (BOQ) itemizes all materials, accessories, and labor hours required.',
      'Tender quotations combine material costs, labor wages, overheads, and profit margins.',
      'Accurate cost estimation is essential for commercial profitability in electrical contracting.',
    ],
    topicSummary:
      'Mastering estimating, costing, and BOQ compilation ensures commercial viability and professional electrical contracting success.',
    practiceQuestions: [
      { question: 'What is a Bill of Quantities (BOQ) in electrical contracting?', answer: 'An itemized schedule detailing all materials, equipment, and labor required for a project.', explanation: 'Comprehensive project pricing document.' },
      { question: 'What components make up a professional electrical tender quotation?', answer: 'Direct material costs, direct labor wages, indirect overheads, and profit margin.', explanation: 'Total commercial pricing structure.' },
      { question: 'What is the purpose of a material take-off (MTO)?', answer: 'To quantify every cable, conduit, and accessory required from architectural drawings.', explanation: 'Accurate material quantity calculation.' },
      { question: 'What are indirect overhead costs in electrical contracting?', answer: 'Business expenses not tied directly to a single project, such as transport, office rent, and insurance.', explanation: 'General operating expenses.' },
      { question: 'Why is a contingency allowance added to electrical estimates?', answer: 'To buffer against unforeseen material price inflation or on-site installation delays.', explanation: 'Risk mitigation buffer.' },
      { question: 'Who prepares the specification document detailing required cable sizes and accessory brands?', answer: 'The electrical engineer or consultant.', explanation: 'Technical compliance standard.' },
    ],
  },
];
