import type { ExtraSubjectTopic } from '../../types';

export const ELECTRICAL_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-electrical-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'First Term',
    order: 1,
    title: 'Introduction to Electrical Installation & Workshop Safety',
    summary: 'Workshop Safety Rules, Personal Protective Equipment (PPE), Shock Prevention, First Aid for Electric Shock and Fire Classes.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Electrical installation and maintenance involves working with potentially lethal voltages and heavy power distribution networks. Mastery of workshop safety protocols, shock prevention, PPE compliance, and emergency first aid is the mandatory first requirement for every electrical technician.',
    definitions: [
      { term: 'Electrical Installation', meaning: 'The fixing and wiring of electrical equipment, cables, and accessories in domestic, commercial, or industrial buildings.' },
      { term: 'Personal Protective Equipment (PPE)', meaning: 'Safety gear worn by technicians including insulated gloves, safety boots, safety glasses, and flame-retardant overalls.' },
      { term: 'Electric Shock', meaning: 'The physiological trauma caused when electric current passes through the human body.' },
      { term: 'Isolation', meaning: 'The complete disconnection of electrical equipment from all energy sources prior to carrying out maintenance.' },
      { term: 'Class C Fire', meaning: 'Electrical fires involving energized electrical equipment where water must never be used.' },
    ],
    formulas: [
      { label: 'Safe Working Voltage Limit', expression: 'Extra Low Voltage (ELV) ≤ 50V AC or 120V DC', notes: 'Reduces risk of severe electric shock in wet areas.' },
      { label: 'Insulation Resistance Testing Voltage', expression: 'Test Voltage = 500V DC (for 230V/400V circuits)', notes: 'Verifies insulation integrity without damaging cables.' },
    ],
    sections: [
      {
        heading: 'Workshop Safety, Safe Isolation & PPE Protocols',
        paragraphs: [
          'Before touching any electrical circuit, technicians must execute Safe Isolation: switch off, lock off, tag out (LOTO), and prove dead using a calibrated voltage indicator. Never rely on a wall switch alone.',
          'Always wear insulated rubber gloves and rubber-soled safety boots. Inspect all insulated hand tools regularly for cracks or cuts in the protective grip coating.'
        ]
      },
      {
        heading: 'Electric Shock First Aid & Electrical Fire Prevention',
        paragraphs: [
          'If a victim suffers electric shock, never touch them directly while they are connected to the live source; switch off the power immediately or use a dry wooden broom handle to push them away.',
          'For electrical fires (Class C), use CO₂ or dry powder fire extinguishers. Never use water extinguishers on live electrical panels, as water conducts electricity and causes fatal electrocution.'
        ]
      }
    ],
    typesList: [
      { name: 'Insulated Hand Tools', description: 'VDE-certified screwdrivers and pliers rated for 1,000V AC protection.', example: 'Insulated electrician pliers.' },
      { name: 'Voltage Indicators', description: 'Two-pole voltage testers and proving units for proving dead.', example: 'Multimeters and voltage pens.' },
      { name: 'Fire Extinguishers', description: 'CO₂ and dry powder extinguishers for electrical panel fires.', example: 'Carbon dioxide cylinders.' },
    ],
    characteristics: [
      'Always prove dead using a calibrated voltage indicator before starting electrical work.',
      'Wear 1,000V VDE-rated insulated hand tools and rubber safety footwear.',
      'Never use water on live electrical fires (Class C).',
      'Keep workshop floors dry, clean, and free from tripping hazards or dangling cords.',
    ],
    advantages: [
      'Eliminates fatal electric shock and severe arc-flash injuries.',
      'Prevents accidental equipment energization during maintenance via LOTO protocols.',
      'Ensures compliance with national electrical wiring safety codes.',
    ],
    disadvantages: [
      'Strict adherence to safe isolation procedures can add setup time to urgent repair jobs.',
      'Specialized VDE insulated tools and calibration units carry higher initial costs.',
      'Complacency remains a constant hazard among experienced technicians.',
    ],
    table: {
      title: 'Fire Extinguisher Classes and Suitable Applications',
      headers: ['Class', 'Fire Type / Fuel Source', 'Suitable Extinguisher', 'Unsuitable Agent'],
      rows: [
        ['Class A', 'Solid combustibles (wood, paper, cloth)', 'Water, Foam, Dry Powder', 'None'],
        ['Class B', 'Flammable liquids (petrol, oil, paint)', 'CO2, Foam, Dry Powder', 'Water jet'],
        ['Class C', 'Energized electrical equipment', 'CO2, Dry Powder', 'Water, Foam'],
        ['Class D', 'Combustible metals (magnesium, sodium)', 'Specialized Metal Powders', 'Water, CO2'],
      ],
    },
    diagram: {
      title: 'Safe Isolation Procedure (Lock Out / Tag Out)',
      ascii:
        '   [1. Turn Off] ──► [2. Lock Out Circuit Breaker] ──► [3. Tag Out Warning] ──► [4. Prove Dead with Tester]',
      description: 'Step-by-step safe isolation protocol before commencing electrical maintenance.',
    },
    workedExamples: [
      {
        problem: 'Why must water never be used to extinguish a fire involving energized electrical switchboards?',
        steps: [
          'Water (especially tap water containing dissolved minerals) is a good conductor of electricity.',
          'Directing a water stream onto live switchboards creates an immediate conductive path back to the user, causing fatal electrocution.',
          'Conclusion: Always use CO₂ or dry powder extinguishers.'
        ],
        answer: 'Water conducts electricity, creating a fatal electrical path back to the user.'
      },
      {
        problem: 'What voltage is recommended for testing insulation resistance on standard 230V domestic cables?',
        steps: [
          'Standard testing protocol specifies a DC test voltage that exceeds normal operating voltage without breaking down healthy insulation.',
          'For 230V/400V circuits, a 500V DC insulation tester is applied.'
        ],
        answer: '500V DC.'
      }
    ],
    keyPoints: [
      'Always execute safe isolation (Switch off, Lock out, Tag out, Prove dead) before electrical work.',
      'Wear VDE-rated 1,000V insulated tools and PPE.',
      'Use CO₂ or dry powder extinguishers for Class C electrical fires; never use water.',
      'Treat all circuits as live until proven dead with a calibrated tester.',
    ],
    topicSummary:
      'Mastering workshop safety, safe isolation, and PPE protocols is the mandatory foundation for all electrical installation work.',
    practiceQuestions: [
      { question: 'What is the first step in the safe isolation procedure?', answer: 'Switch off the electrical supply.', explanation: 'Disconnect energy source.' },
      { question: 'What extinguisher type must be used on live electrical fires?', answer: 'CO₂ (Carbon Dioxide) or Dry Powder.', explanation: 'Non-conductive extinguishing agents.' },
      { question: 'What does VDE rating on electrician screwdrivers signify?', answer: 'Certified insulation protection up to 1,000V AC.', explanation: 'Tested safety hand tools.' },
      { question: 'Why must water never be sprayed on electrical panel fires?', answer: 'Water conducts electricity and can cause fatal electrocution.', explanation: 'Creates conductive path to operator.' },
      { question: 'What instrument proves a circuit is dead before starting work?', answer: 'Calibrated two-pole voltage indicator and proving unit.', explanation: 'Verifies test equipment operation.' },
      { question: 'What classification applies to electrical equipment fires?', answer: 'Class C.', explanation: 'Energized electrical fires.' },
    ],
  },
  {
    id: 'sss-electrical-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'First Term',
    order: 2,
    title: 'Electrical Hand and Power Tools',
    summary: 'Electric Drills, Conduit Benders, Wire Strippers, Crimping Tools, Cable Cutters and Tool Maintenance.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Professional electrical installation requires specialized hand and power tools designed for cutting cables, stripping insulation, bending steel or PVC conduits, and driving fasteners. Proper tool selection ensures clean, compliant workmanship and prevents damage to cables and accessories.',
    definitions: [
      { term: 'Conduit Bender', meaning: 'A specialized hand tool used to bend metallic or PVC electrical conduits to precise angles.' },
      { term: 'Wire Stripper', meaning: 'A precision tool used to remove insulation jackets from electrical conductors without nicking the copper strands.' },
      { term: 'Crimping Tool', meaning: 'A mechanical tool used to deform metal wire terminals securely onto stripped cable ends.' },
      { term: 'Hole Saw', meaning: 'A circular saw attachment used with power drills to cut large knock-out holes in distribution boxes.' },
      { term: 'Fish Tape (Snake)', meaning: 'A flexible spring-steel wire used to pull electrical cables through enclosed conduits.' },
    ],
    formulas: [
      { label: 'Conduit Bend Radius Rule', expression: 'Minimum Bend Radius ≥ 6 × Conduit Diameter', notes: 'Prevents cable jamming and insulation damage during pulling.' },
      { label: 'Stripping Length Rule', expression: 'Stripping Length = Terminal Barrel Depth (typically 8–12 mm)', notes: 'Ensures zero exposed bare copper outside terminal blocks.' },
    ],
    sections: [
      {
        heading: 'Cable Preparation, Stripping & Crimping Tools',
        paragraphs: [
          'Preparing cables properly is vital for low-resistance termination. Use calibrated wire strippers to remove PVC insulation cleanly without nicking individual copper strands, which reduces current-carrying capacity.',
          'When terminating flexible stranded wires into screw terminals or distribution blocks, always crimp insulated or bootlace ferrule terminals securely using a ratcheting crimping tool to prevent stray strands causing short circuits.'
        ]
      },
      {
        heading: 'Conduit Bending & Cable Pulling Equipment',
        paragraphs: [
          'Surface and concealed wiring installations require rigid steel or PVC conduits to protect cables. Manual conduit benders form smooth 90° bends without kinking or collapsing the pipe walls.',
          'When drawing multiple insulated conductors through long conduits, feed fish tapes (snakes) through first, attach cables securely with pulling grips and lubricant, and pull smoothly without exceeding cable tension limits.'
        ]
      }
    ],
    typesList: [
      { name: 'Automatic Wire Strippers', description: 'Precision spring-loaded tools stripping PVC jackets instantly.', example: 'Stripping 1.5mm² and 2.5mm² solid copper wires.' },
      { name: 'Ratcheting Crimping Tools', description: 'Ensures uniform high-pressure crimping on wire terminals.', example: 'Attaching bootlace ferrules to stranded wires.' },
      { name: 'Conduit Benders', description: 'Manual or hydraulic benders for metallic and PVC pipes.', example: 'Bending 20mm galvanized steel conduit.' },
    ],
    characteristics: [
      'Wire strippers must be adjusted correctly to avoid nicking or scoring copper conductors.',
      'Ratchet crimpers ensure complete crimp cycles before releasing terminal grips.',
      'Conduit benders maintain internal pipe geometry without flattening bends.',
      'Insulated grips on hand tools must be inspected for cracks or damage.',
    ],
    advantages: [
      'Ensures neat, professional, and code-compliant electrical installations.',
      'Bootlace ferrules and crimps prevent stray strands from causing short circuits.',
      'Fish tapes and conduit benders simplify concealed cable routing through walls.',
    ],
    disadvantages: [
      'Using dull or incorrect cutting tools damages wire strands and insulation.',
      'Manual conduit bending requires physical strength and technique practice.',
      'High replacement cost for professional-grade ratcheting crimpers and hydraulic benders.',
    ],
    table: {
      title: 'Electrical Tools and Their Specific Applications',
      headers: ['Tool Name', 'Primary Function', 'Correct Operating Practice'],
      rows: [
        ['Wire Stripper', 'Remove PVC insulation jacket', 'Match correct slot size; avoid nicking copper strands.'],
        ['Ratchet Crimper', 'Crimp bootlace ferrule onto wire', 'Compress fully until ratchet releases automatically.'],
        ['Conduit Bender', 'Form smooth 90° bends in pipe', 'Apply steady foot pressure; maintain minimum radius.'],
        ['Fish Tape (Snake)', 'Pull cables through installed conduit', 'Push gently; avoid forcing around tight blocked corners.'],
      ],
    },
    diagram: {
      title: 'Conduit 90-Degree Bend and Minimum Radius',
      ascii:
        '   [Straight Conduit] ──╮\n' +
        '                       │ 90° Smooth Bend (Radius ≥ 6 × diameter)\n' +
        '                       ╰── [Straight Conduit]',
      description: 'Smooth 90° conduit bend allowing effortless cable pulling.',
    },
    workedExamples: [
      {
        problem: 'Why is nicking a copper wire strand with a dull wire stripper dangerous?',
        steps: [
          'A nicked copper conductor has a reduced cross-sectional area at that point.',
          'This increases electrical resistance, causing localized overheating and potential cable failure under heavy load.',
          'Conclusion: Always use sharp, correctly adjusted wire strippers.'
        ],
        answer: 'Nicking reduces conductor cross-section, increasing resistance and causing dangerous localized overheating.'
      },
      {
        problem: 'What is the purpose of crimping a bootlace ferrule onto flexible stranded wire before inserting it into a screw terminal?',
        steps: [
          'Flexible stranded wire strands tend to spread and fray when tightened under screw terminals.',
          'Crimping a metal bootlace ferrule binds all strands together into a solid pin.',
          'Conclusion: Prevents stray loose strands from causing short circuits between adjacent terminals.'
        ],
        answer: 'Binds fine strands together, preventing stray loose strands from causing short circuits in terminals.'
      }
    ],
    keyPoints: [
      'Use precision wire strippers to remove insulation without nicking copper conductors.',
      'Crimp bootlace ferrules onto stranded wires before terminal insertion.',
      'Conduit benders form smooth bends without kinking or damaging internal walls.',
      'Inspect insulated hand tools regularly for safety and grip integrity.',
    ],
    topicSummary:
      'Mastering electrical hand and power tools ensures clean, professional, and compliant installation workmanship.',
    practiceQuestions: [
      { question: 'What is the hazard of nicking copper wire with wire strippers?', answer: 'Reduces cross-sectional area, increasing resistance and causing localized overheating.', explanation: 'Weakens conductor carrying capacity.' },
      { question: 'What tool draws cables through enclosed conduits?', answer: 'Fish tape (snake) and pulling grip.', explanation: 'Flexible spring-steel wire.' },
      { question: 'Why are bootlace ferrules crimped onto stranded wire ends?', answer: 'To bind fine strands together and prevent stray strands causing short circuits in screw terminals.', explanation: 'Secures stranded wire terminations.' },
      { question: 'What is the minimum recommended bend radius for electrical conduit?', answer: 'At least 6 times the external diameter of the conduit.', explanation: 'Prevents cable jamming and damage.' },
      { question: 'What tool forms precise bends in metallic or PVC conduits?', answer: 'Conduit bender.', explanation: 'Manual or hydraulic pipe bender.' },
      { question: 'Why must wire stripper blade slots match conductor size?', answer: 'To cut only the insulation jacket without touching or scoring the inner copper.', explanation: 'Prevents conductor damage.' },
    ],
  },
  {
    id: 'sss-electrical-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'First Term',
    order: 3,
    title: 'Cables, Conductors and Wiring Systems',
    summary: 'Copper vs Aluminum Conductors, PVC Insulated Cables, Armoured Cables, Current-Carrying Capacity and Voltage Drop Calculations.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Cables are the lifelines of electrical installations, safely conveying electrical energy from source to load. Selecting correct conductor sizes, insulation materials, and mechanical armouring is vital to prevent overheating, voltage drop, and electrical fires in domestic and industrial buildings.',
    definitions: [
      { term: 'Conductor', meaning: 'A metallic wire (copper or aluminum) providing a low-resistance path for electric current.' },
      { term: 'Insulation', meaning: 'Non-conductive material (PVC, XLPE) covering conductors to prevent electrical leakage.' },
      { term: 'Armoured Cable', meaning: 'A robust cable wrapped in galvanized steel wire armor for mechanical protection against physical damage.' },
      { term: 'Voltage Drop', meaning: 'The reduction in voltage in a circuit between source and load due to cable conductor resistance.' },
      { term: 'Current-Carrying Capacity', meaning: 'The maximum continuous current a cable can conduct without exceeding its temperature rating.' },
    ],
    formulas: [
      { label: 'Voltage Drop Calculation (Single Phase)', expression: 'Vd = (2 × L × I × mV/A/m) / 1,000', notes: 'L is length in meters, I is current in amperes, mV/A/m is cable tabulated voltage drop.' },
      { label: 'Maximum Permissible Voltage Drop', expression: 'Voltage Drop ≤ 4% of Nominal Supply Voltage (e.g., ≤ 9.2V for 230V)', notes: 'IEE / IET wiring regulation limit.' },
    ],
    sections: [
      {
        heading: 'Conductor Materials & Cable Construction',
        paragraphs: [
          'Copper is the premier electrical conductor due to its high conductivity, ductility, and resistance to corrosion. Aluminum is lighter and cheaper but requires larger cross-sectional areas and anti-oxidant paste at terminations.',
          'Cables consist of the conductor, insulation (PVC or XLPE for high temperatures), bedding, metallic armor (for underground burial), and a tough outer PVC sheath.'
        ]
      },
      {
        heading: 'Current-Carrying Capacity & Voltage Drop Limits',
        paragraphs: [
          'Selecting cable size depends on three factors: current-carrying capacity (preventing overheating), maximum permissible voltage drop (ensuring appliances receive adequate voltage), and short-circuit fault thermal withstand.',
          'Wiring regulations dictate that voltage drop from consumer unit to any socket or light point must not exceed 4% of nominal supply voltage.'
        ]
      }
    ],
    typesList: [
      { name: 'Twin and Earth (T&E) PVC Cables', description: 'Standard flat domestic wiring cables with bare earth conductor.', example: 'Concealed socket and lighting circuit wiring.' },
      { name: 'Steel Wire Armoured (SWA) Cables', description: 'Rugged armoured cables for direct underground burial and industrial plants.', example: 'Sub-main feeds between buildings.' },
      { name: 'Flexible Cords', description: 'Multi-stranded flexible copper conductors for appliance connections.', example: 'Pendant light and portable appliance cords.' },
    ],
    characteristics: [
      'Copper offers higher conductivity and mechanical strength than aluminum for identical cross-section.',
      'XLPE insulation withstands higher operating temperatures (90°C) than standard PVC (70°C).',
      'SWA cables feature galvanized steel wire armor protecting against mechanical digging damage.',
      'Cable resistance increases with length and decreases with cross-sectional area.',
    ],
    advantages: [
      'Armoured cables withstand severe underground and industrial mechanical stresses.',
      'Properly sized cables prevent excessive voltage drop and thermal fires.',
      'Color-coded insulation (Brown=Live, Blue=Neutral, Green/Yellow=Earth) ensures safe installation.',
    ],
    disadvantages: [
      'Undersized cables overheat under heavy loads, degrading insulation and causing fires.',
      'Armoured cables are heavy, rigid, and require specialized cable glands for termination.',
      'Copper price fluctuations impact overall installation material budgets.',
    ],
    table: {
      title: 'Standard Cable Colors and Circuit Functions (IET Regulations)',
      headers: ['Cable / Core Color', 'Circuit Function', 'Standard Voltage Level'],
      rows: [
        ['Brown', 'Live (Phase)', '230V AC'],
        ['Blue', 'Neutral', '0V (Return path)'],
        ['Green / Yellow', 'Protective Earth (PE)', '0V (Chassis safety ground)'],
        ['Black / Grey', 'Phase 2 / Phase 3 (Three-Phase)', '400V AC Line-to-Line'],
      ],
    },
    diagram: {
      title: 'Steel Wire Armoured (SWA) Cable Layer Cross-Section',
      ascii:
        '   [Conductor] ──► [XLPE Insulation] ──► [Bedding] ──► [Steel Wire Armour] ──► [Outer PVC Sheath]',
      description: 'Layered construction of an SWA underground power cable.',
    },
    workedExamples: [
      {
        problem: 'Calculate the maximum allowable voltage drop for a 230V AC domestic electrical supply according to the 4% IET regulation limit.',
        steps: [
          'Formula: Maximum Voltage Drop = 4% of Nominal Voltage',
          'Calculation: 0.04 × 230V = 9.2 V'
        ],
        answer: 'Maximum allowable voltage drop is **9.2 V**.'
      },
      {
        problem: 'A 2.5 mm² copper cable carries 15 A over a distance of 20 meters. Given a voltage drop factor of 18 mV/A/m, calculate the total voltage drop.',
        steps: [
          'Formula: Vd = (2 × L × I × mV/A/m) / 1,000',
          'Substitute: L = 20m, I = 15A, factor = 18 mV/A/m',
          'Calculation: Vd = (2 × 20 × 15 × 18) / 1,000 = 10,800 / 1,000 = 10.8 V'
        ],
        answer: 'Total voltage drop is **10.8 V** (exceeds 9.2V limit; larger cable size required).'
      }
    ],
    keyPoints: [
      'Copper is the premier conductor material due to high conductivity and mechanical strength.',
      'Cable selection must account for current-carrying capacity, voltage drop, and fault thermal withstand.',
      'Standard IET core colors: Brown (Live), Blue (Neutral), Green/Yellow (Earth).',
      'Steel Wire Armoured (SWA) cables protect against underground mechanical damage.',
    ],
    topicSummary:
      'Understanding cable types, sizing, and voltage drop calculations ensures safe, compliant electrical distribution.',
    practiceQuestions: [
      { question: 'What is the standard IET color code for a Phase (Live) conductor in a 230V circuit?', answer: 'Brown.', explanation: 'Blue is Neutral; Green/Yellow is Earth.' },
      { question: 'What is the maximum allowable voltage drop for a 230V circuit under IET regulations?', answer: '4% of nominal voltage (9.2 V).', explanation: 'Ensures appliances receive adequate operating voltage.' },
      { question: 'Why is steel wire armour used in SWA cables?', answer: 'To provide mechanical protection against physical damage during underground burial.', explanation: 'Withstands digging and crushing forces.' },
      { question: 'What is the maximum operating temperature of standard PVC cable insulation?', answer: '70°C (XLPE handles up to 90°C).', explanation: 'Thermal insulation limit.' },
      { question: 'What formula calculates single-phase voltage drop?', answer: 'Vd = (2 × L × I × mV/A/m) / 1,000.', explanation: 'Accounts for length, current, and tabulated resistance.' },
      { question: 'Why is copper preferred over aluminum for most building wiring?', answer: 'Higher electrical conductivity, greater ductility, and resistance to oxidation.', explanation: 'Superior metallic properties.' },
    ],
  },
  {
    id: 'sss-electrical-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'First Term',
    order: 4,
    title: 'Wiring Systems and Accessories',
    summary: 'Surface Wiring, Conduit Wiring, Trunking, Switch Sockets, Junction Boxes, Ceiling Roses and Accessory Mounting.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Electrical wiring systems dictate how cables are routed safely throughout a building. From surface clip-in PVC casing to concealed steel conduit and trunking systems, selecting the appropriate wiring method depends on building architecture, mechanical protection requirements, and aesthetic considerations.',
    definitions: [
      { term: 'Surface Wiring', meaning: 'A wiring system where cables are clipped directly to walls or run inside surface-mounted PVC casing/trunking.' },
      { term: 'Conduit Wiring', meaning: 'A wiring system where insulated conductors are drawn through protective steel or PVC pipes.' },
      { term: 'Trunking', meaning: 'A rectangular cross-section enclosure with a removable lid used for routing multiple cables.' },
      { term: 'Spur Circuit', meaning: 'A branch circuit connected off a ring final circuit supplying additional socket outlets.' },
      { term: 'Consumer Unit', meaning: 'The main distribution board containing circuit breakers (MCBs) and residual current devices (RCDs).' },
    ],
    formulas: [
      { label: 'Ring Final Circuit Floor Area Limit', expression: 'Maximum Floor Area Served = 100 m² (for 2.5 mm² cable ring)', notes: 'Standard domestic socket ring final circuit rule.' },
      { label: 'Trunking Fill Capacity Rule', expression: 'Cable Cross-Sectional Area Sum ≤ 45% of Trunking Internal Area', notes: 'Prevents cable overheating and pulling damage.' },
    ],
    sections: [
      {
        heading: 'Wiring Systems: Surface, Conduit and Trunking',
        paragraphs: [
          'Surface PVC casing (surface wiring) is fast and inexpensive for domestic refurbishments, concealing cables neatly in clipped plastic channels. Conduit wiring (surface or concealed in walls) provides superior mechanical protection and allows easy rewiring by pulling new cables through pipes.',
          'Trunking is widely used in commercial offices and industrial plants to route large bundles of power and data cables cleanly along walls and ceilings.'
        ]
      },
      {
        heading: 'Wiring Accessories: Switches, Sockets and Consumer Units',
        paragraphs: [
          'Wiring accessories include 13A switched socket outlets, one-way and two-way lighting switches, ceiling roses, and fused connection units. All accessories must be securely fixed to flush or surface mounting boxes.',
          'The consumer unit serves as the central distribution hub, housing incoming mains isolators, RCDs for shock protection, and individual MCBs protecting lighting and socket circuits.'
        ]
      }
    ],
    typesList: [
      { name: 'Surface PVC Casing / Trunking', description: 'Plastic channels routing cables neatly on wall surfaces.', example: 'Domestic surface wiring upgrades.' },
      { name: 'Steel / PVC Conduit Systems', description: 'Enclosed pipes protecting conductors mechanically.', example: 'Concealed brick wall and industrial wiring.' },
      { name: 'Ring Final Circuits', description: 'Loop wiring configuration where both cable ends return to the consumer unit.', example: 'Standard 13A domestic socket outlets.' },
    ],
    characteristics: [
      'Conduit systems provide maximum mechanical protection and allow future cable replacement.',
      'Trunking systems accommodate large bundles of power and data cables in commercial buildings.',
      'Ring final circuits allow 2.5 mm² cables to feed up to 100 m² floor areas safely.',
      'Consumer units house incoming breakers, RCDs, and distribution MCBs.',
    ],
    advantages: [
      'Conduit wiring protects cables from nails, dampness, and physical damage.',
      'Trunking allows rapid access for adding or modifying cables in offices.',
      'Ring final circuits share current load across two paths, allowing smaller cable sizes.',
    ],
    disadvantages: [
      'Concealed conduit wiring requires chasing brick walls and replastering, increasing labor costs.',
      'Surface casing can be aesthetically intrusive if not installed straight and level.',
      'Overfilling trunking or conduit causes dangerous cable overheating.',
    ],
    table: {
      title: 'Comparison of Electrical Wiring Systems',
      headers: ['Wiring System', 'Mechanical Protection', 'Ease of Rewiring', 'Typical Application'],
      rows: [
        ['Surface PVC Casing', 'Low / Moderate', 'Easy (snap-off lid)', 'Domestic surface renovations'],
        ['Concealed PVC/Steel Conduit', 'High', 'Moderate (pulling cables)', 'Permanent brick-built homes'],
        ['Cable Trunking', 'Moderate', 'Very Easy (removable lid)', 'Commercial offices, laboratories'],
        ['Direct Buried SWA', 'Very High (Armoured)', 'Difficult (excavation required)', 'Outdoor sub-main supplies'],
      ],
    },
    diagram: {
      title: 'Ring Final Circuit Wiring Topology',
      ascii:
        '   Consumer Unit ──► [Socket 1] ──► [Socket 2] ──► [Socket 3] ──► Consumer Unit\n' +
        '   (Ring configuration returns both cable ends back to protective MCB)',
      description: 'Loop topology of a standard 13A socket ring final circuit.',
    },
    workedExamples: [
      {
        problem: 'What is the maximum floor area served by a standard 2.5 mm² ring final circuit supplying 13A sockets under IET wiring regulations?',
        steps: [
          'IET wiring regulations specify standard floor area limits for ring final circuits to prevent overloading.',
          'For a 2.5 mm² copper cable ring, the maximum floor area is 100 m².'
        ],
        answer: '100 m².'
      },
      {
        problem: 'Why is trunking fill capacity restricted to a maximum of 45% of its internal cross-sectional area?',
        steps: [
          'Packing too many cables tightly inside trunking traps heat generated by current flow.',
          'Excessive heat degrades PVC cable insulation and causes thermal breakdown.',
          'Conclusion: Limiting fill capacity to 45% allows adequate air circulation and heat dissipation.'
        ],
        answer: 'To allow adequate air circulation and prevent dangerous thermal cable overheating.'
      }
    ],
    keyPoints: [
      'Wiring systems include surface casing, concealed conduit, trunking, and armoured cabling.',
      'Conduit wiring provides excellent mechanical protection and rewiring flexibility.',
      'Ring final circuits share current loads across two paths, enabling efficient socket wiring.',
      'Consumer units house main isolators, RCDs, and distribution MCBs safely.',
    ],
    topicSummary:
      'Mastering wiring systems and accessory installation ensures safe, code-compliant building electrical infrastructure.',
    practiceQuestions: [
      { question: 'What is the main advantage of conduit wiring over surface casing?', answer: 'Superior mechanical protection against physical damage, nails, and moisture.', explanation: 'Enclosed steel or PVC pipes.' },
      { question: 'What is the maximum floor area served by a 2.5 mm² socket ring final circuit?', answer: '100 m².', explanation: 'Standard IET domestic wiring limit.' },
      { question: 'Why is trunking fill capacity limited to 45%?', answer: 'To prevent heat accumulation and cable overheating.', explanation: 'Ensures adequate air ventilation.' },
      { question: 'What device serves as the central distribution hub in a building installation?', answer: 'Consumer unit (distribution board).', explanation: 'Houses MCBs and RCDs.' },
      { question: 'What is a ring final circuit?', answer: 'A circuit where both ends of the cable loop start and return to the consumer unit.', explanation: 'Shares current across two paths.' },
      { question: 'Where is steel conduit typically preferred over PVC conduit?', answer: 'In industrial plants or areas requiring high mechanical impact resistance and earth continuity.', explanation: 'Robust metallic shielding.' },
    ],
  },
  {
    id: 'sss-electrical-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'First Term',
    order: 5,
    title: 'Earthing and Lightning Protection Systems',
    summary: 'Protective Earth (PE), Earth Electrodes, Earth Pit Resistance, Earth Fault Loop Impedance and Lightning Protection Masts.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Earthing is the creation of a low-resistance conductive path from non-current-carrying metal parts of an electrical installation directly to the general mass of the earth. Combined with lightning protection systems, proper earthing safely dissipates fault currents and atmospheric lightning strikes, preventing electrocution and structural fires.',
    definitions: [
      { term: 'Protective Earth (PE)', meaning: 'A conductive wire connecting exposed metal parts of electrical appliances to earth potential.' },
      { term: 'Earth Electrode', meaning: 'A metal rod, plate, or copper tape driven deep into the soil to establish electrical contact with the earth.' },
      { term: 'Earth Fault Loop Impedance (Zs)', meaning: 'The total impedance of the complete fault current loop during an earth fault.' },
      { term: 'Earth Resistance Tester', meaning: 'A specialized instrument used to measure earth pit resistance in ohms using the fall-of-potential method.' },
      { term: 'Lightning Protection System (LPS)', meaning: 'A network of air termination rods, down-conductors, and earth electrodes protecting buildings from lightning strikes.' },
    ],
    formulas: [
      { label: 'Max Earth Fault Loop Impedance', expression: 'Zs ≤ Uo / Ia', notes: 'Uo is nominal voltage to earth (230V), Ia is operating current of protective device.' },
      { label: 'Ohm’s Law Earth Fault Current', expression: 'Ifault = Vphase / (R_line + R_earth)', notes: 'Low earth resistance ensures high fault current, tripping MCB instantly.' },
    ],
    sections: [
      {
        heading: 'Earth Electrodes, Earth Pits & Soil Resistance',
        paragraphs: [
          'An earth installation typically utilizes copper-bonded steel earth rods driven 2 to 3 meters deep into moist soil inside an inspection earth pit. Soil resistivity depends heavily on moisture and mineral content; dry sandy soils require chemical soil-conditioning backfill to lower earth resistance.',
          'Wiring regulations specify maximum earth resistance limits (typically below 10 Ω for domestic, and below 1 Ω for sensitive telecommunication installations).'
        ]
      },
      {
        heading: 'Earth Fault Loop Impedance & Lightning Protection',
        paragraphs: [
          'Earth Fault Loop Impedance (Zs) measures the total resistance/impedance of the path taken by fault current from the phase conductor through the metal chassis and back via the earth wire to the transformer neutral.',
          'Lightning protection systems use copper air termination masts on building rooftops connected via heavy-duty down-conductors to dedicated earth electrodes, safely channeling millions of volts harmlessly into the earth.'
        ]
      }
    ],
    typesList: [
      { name: 'Copper-Bonded Earth Rods', description: 'Steel rods coated in thick molecular copper driven into soil.', example: 'Standard domestic earth pits.' },
      { name: 'Earth Resistance Testers', description: 'Four-terminal test instruments measuring soil earth pit resistance.', example: 'Fall-of-potential earth testing.' },
      { name: 'Lightning Air Terminals (Faraday Rods)', description: 'Rooftop copper spikes intercepting direct lightning strikes.', example: 'Skyscraper lightning protection masts.' },
    ],
    characteristics: [
      'Earth pit resistance must be kept as low as possible (typically < 10 Ω).',
      'Low earth impedance ensures high fault currents, tripping protective MCBs or fuses instantly.',
      'Lightning protection systems safely channel atmospheric lightning energy harmlessly into deep soil.',
      'Earth resistance is measured using the fall-of-potential method with spike probes.',
    ],
    advantages: [
      'Protects human operators from fatal electric shock during insulation breakdown faults.',
      'Safely dissipates dangerous lightning surges into the ground.',
      'Stabilizes system voltage relative to earth potential.',
    ],
    disadvantages: [
      'Dry sandy soils exhibit high electrical resistance, requiring multiple coupled rods or chemical treatment.',
      'Earth electrodes corrode over time due to soil moisture and electrolytic chemical reactions.',
      'Earth testing requires specialized four-terminal test instruments and temporary ground spikes.',
    ],
    table: {
      title: 'Maximum Acceptable Earth Resistance Limits',
      headers: ['Installation Type', 'Maximum Earth Resistance (Ω)', 'Primary Purpose'],
      rows: [
        ['Domestic Residential', '< 10 Ω (preferably < 5 Ω)', 'Shock protection, tripping RCDs/MCBs'],
        ['Commercial Buildings', '< 5 Ω', 'Equipment protection and power stability'],
        ['Telecommunications / Data Centers', '< 1 Ω', 'Signal reference grounding, noise prevention'],
        ['Lightning Protection System', '< 10 Ω', 'Safe dissipation of high-voltage lightning surges'],
      ],
    },
    diagram: {
      title: 'Fall-of-Potential Earth Resistance Testing Method',
      ascii:
        '   [Earth Pit Under Test] ──(Current Spike PCG)── [Current Stake C] \n' +
        '                         └──(Potential Spike P)── [Voltage Stake P]',
      description: 'Three-point fall-of-potential method for measuring earth electrode resistance.',
    },
    workedExamples: [
      {
        problem: 'An earth fault occurs on a 230V circuit protected by a 30A MCB. Calculate the maximum allowable earth fault loop impedance (Zs) to ensure the breaker trips.',
        steps: [
          'Formula: Zs ≤ Uo / Ia',
          'Substitute: Uo = 230V, Ia = 30A (tripping current)',
          'Calculation: Zs ≤ 230 / 30 = 7.66 Ω'
        ],
        answer: 'Maximum allowable earth fault loop impedance is **7.66 Ω**.'
      },
      {
        problem: 'Why must soil around an earth electrode be kept moist or treated with conductive backfill?',
        steps: [
          'Dry soil has high electrical resistivity, resulting in high earth pit resistance.',
          'High resistance prevents adequate fault current flow, failing to trip MCBs during insulation failures.',
          'Conclusion: Moisture and chemical backfill lower soil resistivity, ensuring a low-resistance earth path.'
        ],
        answer: 'To lower soil resistivity and maintain a low-resistance earth path for fault clearance.'
      }
    ],
    keyPoints: [
      'Earthing establishes a low-resistance conductive path to earth for safety and fault clearance.',
      'Earth electrode resistance must be kept low (typically < 10 Ω for domestic installations).',
      'Earth Fault Loop Impedance (Zs) must be low enough to ensure protective devices trip instantly.',
      'Lightning protection systems channel atmospheric surges harmlessly into deep soil.',
    ],
    topicSummary:
      'Mastering earthing systems and lightning protection ensures building electrical safety and surge survivability.',
    practiceQuestions: [
      { question: 'What is the primary purpose of an electrical earthing system?', answer: 'To provide a low-resistance path to earth for fault currents, ensuring protective devices trip safely.', explanation: 'Prevents chassis from becoming live.' },
      { question: 'What instrument measures earth pit resistance?', answer: 'Earth resistance tester (using fall-of-potential method).', explanation: 'Four-terminal resistance meter.' },
      { question: 'What is the typical maximum earth resistance limit for domestic installations?', answer: 'Less than 10 Ω (preferably < 5 Ω).', explanation: 'Ensures rapid protective device operation.' },
      { question: 'What does Zs stand for in electrical installation testing?', answer: 'Earth Fault Loop Impedance.', explanation: 'Total resistance of fault current path.' },
      { question: 'How do lightning protection systems protect structures?', answer: 'By intercepting strikes with rooftop air terminals and channeling them via down-conductors to earth electrodes.', explanation: 'Safe high-voltage dissipation.' },
      { question: 'What causes high earth pit resistance in sandy or rocky soils?', answer: 'High soil electrical resistivity due to lack of moisture and minerals.', explanation: 'Requires chemical backfill or deeper rods.' },
    ],
  },
  {
    id: 'sss-electrical-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'First Term',
    order: 6,
    title: 'Testing and Inspection of Electrical Installations',
    summary: 'Initial Verification, Continuity Testing, Insulation Resistance Testing, Polarity Testing, Earth Fault Loop Impedance and RCD Testing.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Before any newly installed or altered electrical installation is energized and handed over to a client, rigorous statutory testing and inspection must be performed. Initial verification ensures the installation complies with wiring regulations, guarantees user safety, and certifies that no hidden faults exist.',
    definitions: [
      { term: 'Initial Verification', meaning: 'The statutory testing and inspection process performed on a newly completed electrical installation before energization.' },
      { term: 'Continuity Testing', meaning: 'Verifying that protective earth and ring circuit conductors are unbroken and possess low electrical resistance.' },
      { term: 'Insulation Resistance Test', meaning: 'Testing electrical resistance between live conductors and earth using a 500V DC megohmmeter.' },
      { term: 'Polarity Test', meaning: 'Confirming that single-pole switches and fuses are correctly connected in the live (phase) conductor only.' },
      { term: 'RCD Test (Residual Current Device)', meaning: 'Measuring the exact tripping time of an RCD under simulated fault current conditions.' },
    ],
    formulas: [
      { label: 'Minimum Insulation Resistance Limit', expression: 'Insulation Resistance ≥ 1.0 MΩ (at 500V DC test voltage)', notes: 'IEE / IET wiring regulation minimum.' },
      { label: 'RCD Trip Time Limit (at 5× In)', expression: 'Trip Time ≤ 40 milliseconds', notes: 'Ensures human survival against electrocution.' },
    ],
    sections: [
      {
        heading: 'Sequence of Electrical Tests (Dead Testing)',
        paragraphs: [
          'Statutory testing follows a strict sequence performed on dead (unpowered) circuits: (1) Continuity of protective conductors (R1+R2); (2) Continuity of ring final circuit conductors; (3) Insulation resistance testing between live conductors and earth at 500V DC; (4) Polarity testing ensuring switches break the phase line.',
          'Insulation resistance must read at least 1.0 MΩ; lower readings indicate degraded insulation or moisture ingress.'
        ]
      },
      {
        heading: 'Live Testing & RCD Trip Time Verification',
        paragraphs: [
          'Once dead tests pass, the installation is energized to perform live tests: (1) Earth Fault Loop Impedance (Zs) testing; (2) Prospective Fault Current (PFC) testing; (3) RCD trip time testing at 1x and 5x rated residual current.',
          'A standard 30mA RCD must trip within 300ms at rated current (1x) and within 40ms at 5x rated current to protect against fatal cardiac arrest.'
        ]
      }
    ],
    typesList: [
      { name: 'Multifunctional Installation Testers', description: 'All-in-one digital meters performing continuity, insulation, loop, and RCD tests.', example: 'Fluke and Megger multifunction testers.' },
      { name: 'Insulation Megohmmeters', description: 'High-voltage DC resistance testers checking cable insulation integrity.', example: '500V DC insulation resistance testers.' },
      { name: 'RCD Trip Testers', description: 'Injected fault current timers verifying Residual Current Device tripping speed.', example: '30mA RCD trip speed testers.' },
    ],
    characteristics: [
      'Dead tests (continuity, insulation, polarity) must be completed before energizing circuits.',
      'Insulation resistance must be at least 1.0 MΩ when tested at 500V DC.',
      'Polarity testing confirms single-pole switches break the live phase wire, never the neutral.',
      'RCD trip times must comply with safety limits (≤ 40 ms at 5x rating).',
    ],
    advantages: [
      'Guarantees building electrical safety and compliance with statutory wiring regulations.',
      'Detects hidden wiring errors, loose terminals, and damaged cable insulation before fires occur.',
      'Provides legal certification and sign-off for insurance and occupancy permits.',
    ],
    disadvantages: [
      'Testing requires expensive, calibrated professional multi-functional electrical instruments.',
      'High DC insulation test voltages can damage sensitive electronic equipment if left connected.',
      'Thorough testing of large industrial installations is time-consuming.',
    ],
    table: {
      title: 'Mandatory Electrical Testing Sequence and Limits',
      headers: ['Test Name', 'Test Condition', 'Minimum / Maximum Acceptable Limit', 'Purpose'],
      rows: [
        ['Continuity (R1+R2)', 'Dead (Unpowered)', '< 1.0 Ω (depends on length)', 'Verify earth path integrity'],
        ['Insulation Resistance', 'Dead (500V DC)', '≥ 1.0 MΩ', 'Detect cable insulation breakdown'],
        ['Polarity Test', 'Dead (Unpowered)', 'Correct (Switches in Live)', 'Ensure switches break phase line'],
        ['Earth Loop Impedance (Zs)', 'Live (Energized)', 'Within maximum tabulated Zs limit', 'Ensure protective devices trip on fault'],
        ['RCD Trip Time', 'Live (Energized)', '≤ 300 ms (at 1x) / ≤ 40 ms (at 5x)', 'Verify electrocution shock protection'],
      ],
    },
    diagram: {
      title: 'Mandatory Electrical Testing Sequence Flowchart',
      ascii:
        '   [1. Continuity] ──► [2. Insulation Resistance] ──► [3. Polarity] ──► [4. Energize] ──► [5. Loop & RCD Tests]',
      description: 'Mandatory sequence of dead tests followed by live tests during initial verification.',
    },
    workedExamples: [
      {
        problem: 'An insulation resistance test between live conductors and earth yields a reading of 0.4 MΩ at 500V DC. Does this pass or fail IET wiring regulations?',
        steps: [
          'IET wiring regulations specify a minimum acceptable insulation resistance limit of 1.0 MΩ.',
          'The measured reading of 0.4 MΩ is well below the 1.0 MΩ minimum threshold.',
          'Conclusion: The test fails, indicating moisture or damaged cable insulation.'
        ],
        answer: 'Fails regulation limit (minimum is 1.0 MΩ; 0.4 MΩ indicates damaged insulation or moisture).'
      },
      {
        problem: 'Why must a polarity test confirm that single-pole lighting switches are installed in the live (phase) conductor?',
        steps: [
          'If a switch were mistakenly wired into the neutral conductor, the light bulb fitting would remain permanently live at 230V even when switched OFF.',
          'A user changing a light bulb would risk fatal electric shock.',
          'Conclusion: Switches must always break the live phase wire.'
        ],
        answer: 'To ensure light fittings are not left live at 230V when switched OFF, preventing electrocution during bulb replacement.'
      }
    ],
    keyPoints: [
      'Initial verification requires a strict sequence of dead tests before live energization.',
      'Insulation resistance must read at least 1.0 MΩ when tested at 500V DC.',
      'Polarity testing confirms single-pole switches break the live phase wire only.',
      'RCD trip times must verify rapid disconnection to prevent fatal shock.',
    ],
    topicSummary:
      'Statutory testing and inspection verify that electrical installations comply with safety codes and protect building occupants.',
    practiceQuestions: [
      { question: 'What is the minimum acceptable insulation resistance for a domestic circuit tested at 500V DC?', answer: '1.0 MΩ.', explanation: 'IET wiring regulation statutory minimum.' },
      { question: 'Why must dead tests (continuity and insulation) be completed before energizing an installation?', answer: 'To ensure no dangerous short-circuits or insulation faults exist before applying power.', explanation: 'Prevents arc-flash and electrocution hazards.' },
      { question: 'What does a polarity test verify in a lighting circuit?', answer: 'That single-pole switches and fuses are connected in the live (phase) conductor only.', explanation: 'Ensures lamp is dead when switched off.' },
      { question: 'What is the maximum allowable trip time for a 30mA RCD at 5x rated current?', answer: '40 milliseconds.', explanation: 'Protects human heart against fatal fibrillation.' },
      { question: 'What instrument measures insulation resistance?', answer: 'High-voltage DC megohmmeter (insulation resistance tester).', explanation: 'Applies 500V DC test voltage.' },
      { question: 'What does R1+R2 continuity testing measure?', answer: 'The combined resistance of the phase conductor (R1) and protective earth conductor (R2).', explanation: 'Verifies earth fault path integrity.' },
    ],
  },
  {
    id: 'sss-electrical-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'First Term',
    order: 7,
    title: 'Illumination and Lighting Installations',
    summary: 'Luminous Flux, Illuminance, Lighting Schemes, Incandescent, Fluorescent, LED Lamps, Two-Way and Intermediate Switching.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Lighting installations provide artificial illumination for interior and exterior spaces, combining aesthetic design with energy efficiency. Electricians must understand lighting parameters (lumens, lux), lamp technologies (LED, fluorescent), and advanced control circuits including one-way, two-way, and intermediate switching.',
    definitions: [
      { term: 'Luminous Flux (Φ)', meaning: 'The total quantity of light energy emitted by a light source per second, measured in lumens (lm).' },
      { term: 'Illuminance (E)', meaning: 'The luminous flux incident per unit area on a surface, measured in lux (lx or lm/m²).' },
      { term: 'Two-Way Switching', meaning: 'A lighting control circuit allowing a lamp to be controlled independently from two separate locations.' },
      { term: 'Intermediate Switching', meaning: 'A lighting control circuit allowing a lamp to be controlled from three or more locations.' },
      { term: 'Efficacy', meaning: 'The luminous efficiency of a light source measured in lumens per watt (lm/W).' },
    ],
    formulas: [
      { label: 'Illuminance Formula', expression: 'E = Φ / A', notes: 'E in lux, Φ in lumens, A in square meters.' },
      { label: 'Inverse Square Law of Illumination', expression: 'E = I / d²', notes: 'Illuminance E is inversely proportional to square of distance d from source.' },
    ],
    sections: [
      {
        heading: 'Lighting Parameters & Lamp Technologies',
        paragraphs: [
          'Lighting design relies on luminous flux (lumens) and illuminance (lux). Task lighting requires high lux levels (e.g., 500 lux for offices and drafting), while corridors require lower levels.',
          'Lamp technologies have evolved from inefficient incandescent bulbs to fluorescent tubes and modern high-efficacy Light Emitting Diodes (LEDs), which achieve 90–120 lm/W and last over 25,000 hours.'
        ]
      },
      {
        heading: 'Lighting Control Circuits: Two-Way and Intermediate Switching',
        paragraphs: [
          'Domestic staircases and long hallways require multi-location switching. Two-way switching uses two 2-way changeover switches to control a lamp from two positions (top and bottom of stairs).',
          'Controlling a light from three or more positions requires inserting an intermediate switch (a 4-terminal cross-over switch) between the two 2-way switches.'
        ]
      }
    ],
    typesList: [
      { name: 'LED Lamps', description: 'Highly efficient semiconductor solid-state lighting.', example: 'Domestic and commercial LED downlights.' },
      { name: 'Fluorescent Tubes', description: 'Gas-discharge tube lighting requiring ballasts and starters.', example: 'Office and workshop ceiling lighting.' },
      { name: 'Two-Way Switching Circuits', description: 'Controls a lamp from two independent locations using changeover switches.', example: 'Staircases and bedroom doors.' },
    ],
    characteristics: [
      'LED lamps offer superior efficacy (90–120 lm/W) and long operational lifespans.',
      'Two-way switching uses two 3-terminal changeover switches connected by twin live traveler wires.',
      'Intermediate switches act as cross-over switches inserted between two-way switches for 3+ location control.',
      'Illuminance is measured in lux (lumens per square meter).',
    ],
    advantages: [
      'LED lighting drastically reduces electrical energy consumption and carbon footprints.',
      'Two-way and intermediate switching provide convenient lighting control in multi-entrance rooms.',
      'High luminous efficacy maximizes visual comfort and productivity.',
    ],
    disadvantages: [
      'Fluorescent tubes contain toxic mercury vapor requiring special hazardous waste disposal.',
      'Complex multi-way wiring circuits require careful terminal identification to prevent short circuits.',
      'Low-quality LED lamps suffer from flickering and premature driver failure.',
    ],
    table: {
      title: 'Recommended Illuminance Levels for Various Spaces',
      headers: ['Location / Activity', 'Recommended Illuminance (Lux)', 'Typical Lamp Type'],
      rows: [
        ['Corridors / Stairwells', '100 lux', 'LED bulkhead fittings'],
        ['General Living / Bedrooms', '150 - 200 lux', 'Warm white LED lamps'],
        ['General Offices / Classrooms', '300 - 500 lux', 'LED panel lights'],
        ['Detailed Assembly / Drafting', '750 - 1,000 lux', 'Task-oriented LED desk lamps'],
      ],
    },
    diagram: {
      title: 'Two-Way Lighting Circuit Wiring Schematic',
      ascii:
        '   Live ──[Common] [Switch 1] ──(Traveler 1)── [Switch 2] [Common] ──► Lamp ──► Neutral\n' +
        '               └─(Traveler 2)┘',
      description: 'Two-way switching circuit using two 3-terminal changeover switches and traveler wires.',
    },
    workedExamples: [
      {
        problem: 'A 2,000 lumen lamp illuminates a room floor area of 20 m². Calculate the average illuminance (E) in lux.',
        steps: [
          'Formula: E = Φ / A',
          'Substitute: Φ = 2,000 lumens, A = 20 m²',
          'Calculation: E = 2,000 / 20 = 100 lux'
        ],
        answer: 'Average illuminance is **100 lux**.'
      },
      {
        problem: 'What switch type must be inserted between two 2-way switches to control a lamp from three separate locations?',
        steps: [
          'Controlling a light from three positions requires a 2-way switch at each end and an intermediate switch in the middle.',
          'An intermediate switch is a 4-terminal cross-over switch.'
        ],
        answer: 'An intermediate switch (4-terminal cross-over switch).'
      }
    ],
    keyPoints: [
      'Luminous flux is measured in lumens; illuminance on a surface is measured in lux.',
      'LED lamps provide high luminous efficacy (90–120 lm/W) and long operational life.',
      'Two-way switching controls a lamp from two locations using changeover switches.',
      'Intermediate switching enables lighting control from three or more locations.',
    ],
    topicSummary:
      'Mastering lighting parameters, lamp technologies, and multi-way switching circuits ensures efficient illumination design.',
    practiceQuestions: [
      { question: 'What unit measures illuminance on a surface?', answer: 'Lux (lx or lumens per square meter).', explanation: 'Luminous flux per unit area.' },
      { question: 'What switch type is required to control a single lamp from three different locations?', answer: 'An intermediate switch inserted between two 2-way switches.', explanation: '4-terminal cross-over switching.' },
      { question: 'What is the typical luminous efficacy of modern LED lamps?', answer: '90 to 120 lumens per watt (lm/W).', explanation: 'High energy efficiency.' },
      { question: 'What is luminous flux measured in?', answer: 'Lumens (lm).', explanation: 'Total light emitted per second.' },
      { question: 'How many terminals does a standard 2-way changeover switch have?', answer: 'Three terminals (Common, L1, L2).', explanation: 'Traveler switching configuration.' },
      { question: 'Why are fluorescent tubes classified as hazardous waste?', answer: 'They contain toxic mercury vapor requiring specialized recycling.', explanation: 'Environmental disposal regulation.' },
    ],
  },
  {
    id: 'sss-electrical-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-electrical',
    term: 'First Term',
    order: 8,
    title: 'Motors and Motor Control Circuits',
    summary: 'DC Motors, AC Induction Motors, Squirrel Cage Rotors, Direct-On-Line (DOL) Starters, Star-Delta Starters and Overload Protection.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Electric motors consume the vast majority of industrial electrical energy, converting electrical power into mechanical torque. Electricians must understand motor construction, starting currents, and control circuits—including Direct-On-Line (DOL) and Star-Delta starters—to operate and protect heavy motors safely.',
    definitions: [
      { term: 'AC Induction Motor', meaning: 'An electric motor where power is supplied to the stator, inducing rotor current magnetically.' },
      { term: 'Squirrel Cage Rotor', meaning: 'A cylindrical rotor with embedded conductive bars shorted at both ends by metal rings.' },
      { term: 'DOL Starter (Direct-On-Line)', meaning: 'A motor starter applying full mains voltage directly to the motor windings for starting.' },
      { term: 'Star-Delta Starter', meaning: 'A motor starter reducing starting current by initially connecting windings in Star, then switching to Delta.' },
      { term: 'Thermal Overload Relay', meaning: 'A protective device using bimetallic strips to disconnect motor power if excessive operating current flows.' },
    ],
    formulas: [
      { label: 'DOL Starting Current', expression: 'Starting Current (Ist) = 5 to 8 × Full Load Current (IFL)', notes: 'High starting surge requires robust circuit protection.' },
      { label: 'Star-Delta Current Reduction', expression: 'Star Starting Current ≈ 1/3 of Direct DOL Starting Current', notes: 'Reduces mechanical shock and voltage sags on supply grid.' },
    ],
    sections: [
      {
        heading: 'AC Induction Motors & Squirrel Cage Construction',
        paragraphs: [
          'AC induction motors are the workhorses of industry due to their ruggedness and simplicity. A rotating magnetic field (RMF) generated in the stator induces currents in the squirrel cage rotor, producing mechanical rotation.',
          'Because motors draw 5 to 8 times their full load current during startup, specialized starters are required to prevent severe voltage sags on the electrical supply grid.'
        ]
      },
      {
        heading: 'Motor Starters: DOL and Star-Delta Control Circuits',
        paragraphs: [
          'Direct-On-Line (DOL) starters apply full mains voltage directly to small motors (typically < 4 kW), using contactors and thermal overload relays for protection.',
          'For larger motors (≥ 5.5 kW), Star-Delta starters connect motor windings in Star configuration during startup (reducing voltage across each winding by 1/√3 and current to 1/3), then switch to Delta once the motor reaches speed.'
        ]
      }
    ],
    typesList: [
      { name: 'Direct-On-Line (DOL) Starters', description: 'Simple contactor starters for small-to-medium motors (< 4 kW).', example: 'Workshop exhaust fans and pumps.' },
      { name: 'Star-Delta Starters', description: 'Reduces starting current surge for large industrial motors.', example: 'Large industrial compressors and conveyor belts.' },
      { name: 'Thermal Overload Relays', description: 'Protects motor windings against prolonged overcurrent and phase loss.', example: 'Motor control center protection.' },
    ],
    characteristics: [
      'Induction motors draw 5 to 8 times full load current during direct startup.',
      'Star-Delta starters reduce starting current surges to approximately 1/3 of DOL levels.',
      'Thermal overload relays protect motor windings by tripping contactors during persistent overloads.',
      'Squirrel cage rotors feature robust aluminum or copper bars shorted by end rings.',
    ],
    advantages: [
      'AC induction motors are highly reliable, rugged, and require minimal maintenance.',
      'Star-Delta starting prevents severe voltage sags and mechanical shock on heavy machinery.',
      'Thermal overloads prevent costly motor burnouts from jammed shafts or phase loss.',
    ],
    disadvantages: [
      'DOL starting causes severe voltage sags on weak electrical supply grids.',
      'Star-Delta starting provides lower starting torque (approx. 1/3 of normal torque during start phase).',
      'Contactors and motor control panels require periodic inspection for burned contacts.',
    ],
    table: {
      title: 'Comparison of Motor Starting Methods',
      headers: ['Starting Method', 'Motor Size Range', 'Starting Current (% of IFL)', 'Starting Torque (% of Full Load)'],
      rows: [
        ['Direct-On-Line (DOL)', 'Small (< 4 kW)', '500% - 800%', '100% (Maximum torque)'],
        ['Star-Delta Starter', 'Medium / Large (≥ 5.5 kW)', '150% - 260% (1/3 of DOL)', '33% (Reduced starting torque)'],
        ['Soft Starter', 'Variable industrial', '200% - 400% (Adjustable)', 'Adjustable smooth torque ramp'],
        ['VFD (Inverter Drive)', 'All sizes', '100% - 150%', '100% (Full control from 0Hz to nominal)'],
      ],
    },
    diagram: {
      title: 'Direct-On-Line (DOL) Starter Control and Power Circuit',
      ascii:
        '   [Mains] ──► [MCB] ──► [Contactor (KM1)] ──► [Thermal Overload] ──► [3-Phase Motor]\n' +
        '                             ▲\n' +
        '   (Push Button Start/Stop Control Circuit energizes Contactor coil KM1)',
      description: 'Power routing through contactor and thermal overload relay to 3-phase motor.',
    },
    workedExamples: [
      {
        problem: 'An industrial 3-phase motor has a Full Load Current (IFL) of 10 A. Calculate its estimated Direct-On-Line (DOL) starting current surge.',
        steps: [
          'DOL starting current multiplier = 5 to 8 times IFL (assume factor of 6 for estimation).',
          'Calculation: 6 × 10 A = 60 A'
        ],
        answer: 'Estimated starting current surge is **60 A**.'
      },
      {
        problem: 'Why is a Star-Delta starter used for large industrial motors rather than a simple DOL starter?',
        steps: [
          'Large motors starting directly (DOL) draw 5 to 8 times their full load current, causing severe voltage sags on the supply grid and mechanical stress on shafts.',
          'Star-Delta starting reduces starting current to 1/3 during the initial star phase, protecting the grid and machinery.',
          'Conclusion: Protects supply grid from voltage sags and reduces mechanical stress.'
        ],
        answer: 'To reduce high starting current surges and prevent severe supply voltage sags.'
      }
    ],
    keyPoints: [
      'AC induction motors draw 5 to 8 times full load current during direct startup.',
      'DOL starters suit small motors (< 4 kW); Star-Delta starters reduce starting current for larger motors.',
      'Thermal overload relays protect motor windings from persistent overcurrent and phase loss.',
      'Squirrel cage rotors provide rugged, maintenance-free industrial operation.',
    ],
    topicSummary:
      'Mastering motor control circuits, DOL starters, and Star-Delta systems ensures safe and efficient industrial motor operation.',
    practiceQuestions: [
      { question: 'What multiple of full load current does a DOL starter typically draw during startup?', answer: '5 to 8 times full load current.', explanation: 'High starting current surge.' },
      { question: 'What is the primary purpose of a Star-Delta motor starter?', answer: 'To reduce high starting current surges and prevent electrical grid voltage sags.', explanation: 'Cuts starting current to 1/3.' },
      { question: 'What protective device prevents motor burnouts from prolonged overloads?', answer: 'Thermal overload relay.', explanation: 'Bimetallic strips trip control contactor.' },
      { question: 'What is the most common type of rotor used in industrial 3-phase induction motors?', answer: 'Squirrel cage rotor.', explanation: 'Rugged bars shorted by end rings.' },
      { question: 'Why is a DOL starter restricted to smaller motors (typically < 4 kW)?', answer: 'To prevent large voltage sags on the power distribution grid caused by high starting current.', explanation: 'Grid capacity limits.' },
      { question: 'What happens to motor winding voltage when switched from Star to Delta in a Star-Delta starter?', answer: 'Winding voltage increases by a factor of √3 (from phase voltage to full line voltage).', explanation: 'Full running configuration.' },
    ],
  },
];
