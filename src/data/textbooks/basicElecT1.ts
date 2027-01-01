import type { ExtraSubjectTopic } from '../../types';

export const BASIC_ELEC_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-basic-elec-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'First Term',
    order: 1,
    title: 'Fundamentals of Electricity & Atomic Structure',
    summary: 'Structure of the Atom, Free Electrons, Electric Charge, Current, Voltage, Resistance and Ohm’s Law Principles.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Electricity is the flow of electric charge through a conductor. At the subatomic level, all matter is composed of atoms containing protons, neutrons, and electrons. Valence electrons in the outermost shell can break free when subjected to an electromotive force, creating an electric current. Understanding these fundamental particles and laws is the gateway to all electronics.',
    definitions: [
      { term: 'Electric Current (I)', meaning: 'The rate of flow of electric charge past a given point in a circuit, measured in amperes (A).' },
      { term: 'Voltage (V / EMF)', meaning: 'The electrical potential difference driving charge carriers through a circuit, measured in volts (V).' },
      { term: 'Electrical Resistance (R)', meaning: 'The opposition offered by a material to the flow of electric current, measured in ohms (Ω).' },
      { term: 'Free Electron', meaning: 'An electron in the outermost valence shell loosely bound to its nucleus, capable of moving freely under an electric field.' },
      { term: 'Ohm’s Law', meaning: 'The physical law stating that current through a conductor between two points is directly proportional to voltage and inversely proportional to resistance.' },
    ],
    formulas: [
      { label: 'Ohm’s Law Formula', expression: 'V = I × R   (or I = V / R, R = V / I)', notes: 'V is voltage in volts, I is current in amperes, R is resistance in ohms.' },
      { label: 'Electric Current Definition', expression: 'I = Q / t', notes: 'Q is charge in coulombs, t is time in seconds.' },
    ],
    sections: [
      {
        heading: 'Atomic Structure & Charge Carriers in Conductors',
        paragraphs: [
          'All elements consist of atoms with a dense nucleus of protons and neutrons surrounded by orbiting electrons. In conductors such as copper, aluminum, and silver, valence electrons are weakly bound and drift randomly between atoms. When a voltage source is applied across the conductor, these free electrons drift toward the positive terminal, constituting an electric current.',
          'Insulators such as glass, rubber, and porcelain have tightly bound electrons that resist movement, effectively blocking current flow. Semiconductors like silicon occupy a middle ground, serving as the foundation for modern diodes and transistors.'
        ]
      },
      {
        heading: 'Voltage, Current and Resistance Relationships (Ohm’s Law)',
        paragraphs: [
          'Georg Simon Ohm discovered that doubling the voltage across a constant resistor doubles the current, while doubling the resistance halves the current. This linear relationship is expressed mathematically as V = I × R.',
          'Power dissipation in a resistor is calculated by Joule’s Law (P = I²R or P = V × I), ensuring circuit components do not overheat and fail.'
        ]
      }
    ],
    typesList: [
      { name: 'Conductors', description: 'Materials offering very low resistance enabling easy electron flow.', example: 'Copper and aluminum wires.' },
      { name: 'Insulators', description: 'Materials with extremely high resistance blocking electrical leakage.', example: 'Rubber, PVC insulation, and glass.' },
      { name: 'Semiconductors', description: 'Materials whose conductivity can be controlled via doping and temperature.', example: 'Silicon and germanium.' },
    ],
    characteristics: [
      'Current flows from positive to negative (conventional current) while electrons flow from negative to positive.',
      'Resistance increases with conductor length and decreases with cross-sectional area.',
      'Voltage acts as electrical pressure pushing electrons through a closed circuit.',
      'Closed loops are required for continuous current flow; any break stops current instantly.',
    ],
    advantages: [
      'Enables rapid transmission of energy and signals over long distances.',
      'Allows precise mathematical calculation and design of electrical networks using Ohm’s Law.',
      'Forms the foundational basis for lighting, computing, and communications.',
    ],
    disadvantages: [
      'Electric shock hazards exist when handling live circuits without insulation.',
      'Resistive heating causes energy losses in power transmission lines.',
      'Static electricity buildup can damage sensitive semiconductor components.',
    ],
    table: {
      title: 'Electrical Quantities, Units and Symbols',
      headers: ['Quantity', 'Symbol', 'SI Unit', 'Measuring Instrument'],
      rows: [
        ['Voltage', 'V (or E)', 'Volt (V)', 'Voltmeter'],
        ['Current', 'I', 'Ampere (A)', 'Ammeter'],
        ['Resistance', 'R', 'Ohm (Ω)', 'Ohmmeter / Multimeter'],
        ['Power', 'P', 'Watt (W)', 'Wattmeter'],
      ],
    },
    diagram: {
      title: 'Simple Closed DC Circuit & Ohm’s Law Triangle',
      ascii:
        '   +-------[ V ]-------+\n' +
        '   |                   |\n' +
        '  [+]                  ||\n' +
        ' Battery               Resistor (R)\n' +
        '  [-]                  ||\n' +
        '   |                   |\n' +
        '   +-----> [ I ] ------+',
      description: 'Basic closed loop showing voltage source, resistor load, and current flow direction.',
    },
    workedExamples: [
      {
        problem: 'A circuit has a resistance of 50 Ω connected across a 12 V battery. Calculate the current flowing through the circuit.',
        steps: [
          'Identify formula from Ohm’s Law: I = V / R',
          'Substitute values: V = 12 V, R = 50 Ω',
          'Calculate: I = 12 / 50 = 0.24 A (or 240 mA)'
        ],
        answer: 'Current flowing is **0.24 A** (240 mA).'
      },
      {
        problem: 'Calculate the voltage required to drive 0.5 A through a 220 Ω resistor.',
        steps: [
          'Identify formula: V = I × R',
          'Substitute values: I = 0.5 A, R = 220 Ω',
          'Calculate: V = 0.5 × 220 = 110 V'
        ],
        answer: 'Required voltage is **110 V**.'
      }
    ],
    keyPoints: [
      'Electric current is the rate of flow of free electrons through a conductor.',
      'Ohm’s Law (V = I × R) relates voltage, current, and resistance in electrical circuits.',
      'Conductors allow easy current flow, while insulators block it.',
      'Power dissipation is calculated as P = V × I or P = I²R.',
    ],
    topicSummary:
      'Mastering atomic structure, charge carriers, and Ohm’s Law provides the foundational knowledge required for analyzing all electronic circuits.',
    practiceQuestions: [
      { question: 'What is the SI unit of electrical resistance?', answer: 'Ohm (Ω).', explanation: 'Named after Georg Simon Ohm.' },
      { question: 'State Ohm’s Law equation relating V, I, and R.', answer: 'V = I × R.', explanation: 'Voltage equals current multiplied by resistance.' },
      { question: 'What type of material has loosely bound valence electrons?', answer: 'Conductor (e.g., copper).', explanation: 'Allows free electron drift.' },
      { question: 'Calculate current when V = 24 V and R = 120 Ω.', answer: '0.2 A (or 200 mA).', explanation: 'I = 24 / 120 = 0.2 A.' },
      { question: 'What instrument measures electrical current?', answer: 'Ammeter.', explanation: 'Connected in series with the load.' },
      { question: 'Which subatomic particle carries negative charge?', answer: 'Electron.', explanation: 'Orbits the atomic nucleus.' },
    ],
  },
  {
    id: 'sss-basic-elec-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'First Term',
    order: 2,
    title: 'Resistors & Color Coding',
    summary: 'Fixed Resistors, Variable Resistors, Carbon Film, Wirewound Resistors, Resistor Color Code Calculation and Wattage Ratings.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Resistors are passive electronic components designed to introduce specific electrical resistance into a circuit, limiting current flow and dividing voltages. Because many resistors are too small to print numbers on directly, manufacturers use a standardized color band system to denote ohmic value and tolerance.',
    definitions: [
      { term: 'Resistor', meaning: 'A passive two-terminal electrical component that implements electrical resistance as a circuit element.' },
      { term: 'Resistor Color Code', meaning: 'A system of colored bands painted on axial lead resistors indicating resistance value and tolerance percentage.' },
      { term: 'Tolerance', meaning: 'The allowable percentage variation from the nominal stated resistance value.' },
      { term: 'Carbon Film Resistor', meaning: 'A fixed resistor formed by depositing a carbon film on an insulating ceramic rod.' },
      { term: 'Potentiometer', meaning: 'A three-terminal variable resistor with a rotating or sliding wiper used as an adjustable voltage divider.' },
    ],
    formulas: [
      { label: '4-Band Resistor Value Calculation', expression: 'Value = (Band 1 × 10 + Band 2) × 10^(Band 3)', notes: 'Band 4 indicates tolerance (Gold = ±5%, Silver = ±10%).' },
      { label: 'Resistor Power Rating (Joule’s Law)', expression: 'P = I²R = V² / R', notes: 'Exceeding power wattage rating causes resistor to overheat and burn.' },
    ],
    sections: [
      {
        heading: 'Types of Resistors & Construction',
        paragraphs: [
          'Resistors are broadly classified into fixed and variable types. Fixed resistors include carbon film, metal film, and wirewound resistors capable of handling high power dissipation. Carbon film resistors are common in low-power consumer electronics.',
          'Variable resistors include potentiometers (volume controls) and presets, allowing adjustable resistance in tuning circuits and analog sensors.'
        ]
      },
      {
        heading: 'Reading the Resistor Color Code',
        paragraphs: [
          'The standard 4-band color code uses mnemonic phrases (like "Bad Boys Run Faster But Yellow Goes Beyond Golden") to remember digit values from 0 to 9: Black(0), Brown(1), Red(2), Orange(3), Yellow(4), Green(5), Blue(6), Violet(7), Grey(8), White(9).',
          'Band 1 is the first digit, Band 2 is the second digit, Band 3 is the multiplier (power of ten), and Band 4 is tolerance (Gold ±5%, Silver ±10%, None ±20%).'
        ]
      }
    ],
    typesList: [
      { name: 'Carbon Film Resistors', description: 'General purpose low-cost resistors for hobbyist and consumer circuits.', example: '1/4 watt resistors on breadboards.' },
      { name: 'Wirewound Resistors', description: 'High-power resistors made by winding resistance wire around a ceramic core.', example: 'Power supplies and motor speed controls.' },
      { name: 'Potentiometers', description: 'Adjustable three-terminal resistors acting as voltage dividers.', example: 'Audio volume knobs.' },
    ],
    characteristics: [
      'Resistor color bands are read starting from the band closest to the lead wire.',
      'Power ratings (1/4W, 1/2W, 1W, 5W) dictate physical size rather than resistance value.',
      'Wirewound resistors can handle high operating temperatures without burning out.',
      'Tolerance bands specify manufacturing precision limits.',
    ],
    advantages: [
      'Inexpensive and highly reliable passive circuit components.',
      'Color coding allows rapid visual identification of resistance values without meters.',
      'Available in standard E-series values across wide resistance ranges.',
    ],
    disadvantages: [
      'Resistance values drift slightly with temperature fluctuations.',
      'Exceeding wattage rating causes permanent thermal destruction.',
      'Standard color codes can be difficult to read on miniature surface-mount resistors.',
    ],
    table: {
      title: 'Resistor Color Code Digit Values',
      headers: ['Color', 'Digit Value', 'Multiplier', 'Tolerance'],
      rows: [
        ['Black', '0', '×1', '-'],
        ['Brown', '1', '×10', '±1% (F)'],
        ['Red', '2', '×100', '±2% (G)'],
        ['Gold/Silver', '-', '×0.1 / ×0.01', '±5% (J) / ±10% (K)'],
      ],
    },
    diagram: {
      title: '4-Band Resistor Color Decoding Layout',
      ascii:
        '   ===| [Brown(1)][Black(0)][Red(×100)][Gold(±5%)] |===',
      description: 'Example: Brown-Black-Red-Gold = 1,000 Ω (1 kΩ) with ±5% tolerance.',
    },
    workedExamples: [
      {
        problem: 'Determine the resistance value of a 4-band resistor with bands: Yellow (4), Violet (2), Orange (×1,000), Gold (±5%).',
        steps: [
          'Band 1 (Yellow) = 4',
          'Band 2 (Violet) = 7',
          'Base value = 47',
          'Multiplier (Orange) = ×1,000 (10³)',
          'Calculation: 47 × 1,000 = 47,000 Ω (47 kΩ) with ±5% tolerance'
        ],
        answer: 'Resistance is **47 kΩ ±5%**.'
      },
      {
        problem: 'Calculate the maximum allowable resistance for a 100 Ω resistor with a ±10% tolerance.',
        steps: [
          'Tolerance amount = 10% of 100 Ω = 10 Ω',
          'Maximum resistance = Nominal + Tolerance = 100 + 10 = 110 Ω'
        ],
        answer: 'Maximum allowable resistance is **110 Ω**.'
      }
    ],
    keyPoints: [
      'Resistors limit current and divide voltages in electronic circuits.',
      'Color codes indicate digit values, multipliers, and manufacturing tolerance.',
      'Power rating (wattage) determines how much heat the resistor can safely dissipate.',
      'Potentiometers are variable resistors used for adjustable control functions.',
    ],
    topicSummary:
      'Understanding resistor types, wattage ratings, and the 4-band color code enables accurate circuit design and component identification.',
    practiceQuestions: [
      { question: 'What does the third band on a 4-band resistor represent?', answer: 'Multiplier (power of ten).', explanation: 'Multiplies the first two digits.' },
      { question: 'What color represents digit 0 in the color code?', answer: 'Black.', explanation: 'Black is 0, Brown is 1, Red is 2.' },
      { question: 'What does a Gold tolerance band signify?', answer: '±5% tolerance.', explanation: 'Silver is ±10%.' },
      { question: 'What is the value of a resistor coded Red-Red-Brown-Gold?', answer: '220 Ω ±5%.', explanation: '2, 2, ×10 = 220 Ω.' },
      { question: 'What resistor type uses resistance wire wound around a ceramic core?', answer: 'Wirewound resistor.', explanation: 'Designed for high power handling.' },
      { question: 'What happens if a resistor is operated above its wattage rating?', answer: 'It overheats, smokes, and burns out open-circuit.', explanation: 'Exceeds thermal dissipation limit.' },
    ],
  },
  {
    id: 'sss-basic-elec-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'First Term',
    order: 3,
    title: 'Series and Parallel DC Circuits',
    summary: 'Series Resistor Networks, Parallel Resistor Networks, Equivalent Resistance, Voltage Divider Rule and Current Divider Rule.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Electronic circuits combine multiple components in two fundamental arrangements: series and parallel. In a series circuit, current has a single path through all components. In a parallel circuit, current branches into multiple alternative paths. Analyzing equivalent resistance and voltage/current distribution is essential for circuit troubleshooting.',
    definitions: [
      { term: 'Series Circuit', meaning: 'A circuit configuration where components are connected end-to-end along a single current path.' },
      { term: 'Parallel Circuit', meaning: 'A circuit configuration where components are connected across common nodes sharing the same voltage.' },
      { term: 'Equivalent Resistance (Req)', meaning: 'The single total resistance that can replace a combined network of resistors in a circuit.' },
      { term: 'Voltage Divider', meaning: 'A series resistor circuit used to output a fraction of the total input voltage.' },
      { term: 'Node', meaning: 'A junction point in a circuit where two or more circuit components meet.' },
    ],
    formulas: [
      { label: 'Series Equivalent Resistance', expression: 'Req = R₁ + R₂ + R₃ + ... + Rn', notes: 'Total resistance is the sum of all individual resistances.' },
      { label: 'Parallel Equivalent Resistance (Two Resistors)', expression: 'Req = (R₁ × R₂) / (R₁ + R₂)', notes: 'Reciprocal formula applies for 3 or more: 1/Req = 1/R₁ + 1/R₂ + ...' },
    ],
    sections: [
      {
        heading: 'Series Resistor Networks & Voltage Division',
        paragraphs: [
          'In a series circuit, the same current flows through every resistor. Total equivalent resistance is simply the sum of all individual resistances (Req = R₁ + R₂ + R₃).',
          'Voltage drops across series resistors in direct proportion to their resistance values (Voltage Divider Rule: Vx = Vtotal × (Rx / Req)), making series circuits useful for biasing transistors and scaling sensor signals.'
        ]
      },
      {
        heading: 'Parallel Resistor Networks & Current Division',
        paragraphs: [
          'In a parallel circuit, every component experiences the exact same source voltage. Total equivalent resistance is always smaller than the smallest individual parallel branch resistor.',
          'Total circuit current is the sum of individual branch currents (Kirchhoff’s Current Law), which divide inversely proportional to branch resistance.'
        ]
      }
    ],
    typesList: [
      { name: 'Series Networks', description: 'Single path for current; single component failure opens the entire circuit.', example: 'Old string Christmas tree lights.' },
      { name: 'Parallel Networks', description: 'Multiple branch paths; independent operation of individual loads.', example: 'Household electrical socket wiring.' },
      { name: 'Series-Parallel Combination', description: 'Complex networks combining both series and parallel sub-branches.', example: 'Complex motherboard power distribution.' },
    ],
    characteristics: [
      'Series total resistance is always greater than any individual resistor.',
      'Parallel total resistance is always smaller than the smallest branch resistor.',
      'In parallel, if one branch opens, other branches continue operating normally.',
      'Sum of voltage drops across series components equals total applied source voltage (Kirchhoff’s Voltage Law).',
    ],
    advantages: [
      'Series circuits allow simple voltage division without active voltage regulators.',
      'Parallel circuits ensure all loads receive full source voltage independently.',
      'Fault isolation is straightforward when analyzing node voltages and branch currents.',
    ],
    disadvantages: [
      'In a series circuit, a single open-circuit fault disables the entire chain.',
      'Parallel circuits draw more total current as additional branches are added.',
      'Calculating equivalent resistance for mixed series-parallel networks requires systematic reduction.',
    ],
    table: {
      title: 'Comparison of Series and Parallel DC Circuits',
      headers: ['Circuit Property', 'Series Circuit', 'Parallel Circuit'],
      rows: [
        ['Current Flow', 'Same through all components', 'Splits among branches'],
        ['Voltage Drop', 'Divides across components', 'Same across all branches'],
        ['Equivalent Resistance', 'Increases (Req = R₁ + R₂ + ...)', 'Decreases (1/Req = 1/R₁ + 1/R₂ + ...)'],
        ['Fault Impact', 'Open breaks entire circuit', 'Open affects only that branch'],
      ],
    },
    diagram: {
      title: 'Series vs Parallel Resistor Connections',
      ascii:
        '  Series:  ───[ R₁ ]───[ R₂ ]───\n' +
        '               +──[ R₁ ]──+\n' +
        '  Parallel: ───┤          ├───\n' +
        '               +──[ R₂ ]──+',
      description: 'Topological difference between series end-to-end and parallel node-to-node wiring.',
    },
    workedExamples: [
      {
        problem: 'Three resistors of 10 Ω, 20 Ω, and 30 Ω are connected in series across a 60 V DC supply. Calculate total equivalent resistance and total current.',
        steps: [
          'Series Req = R₁ + R₂ + R₃ = 10 + 20 + 30 = 60 Ω',
          'Total current I = V / Req = 60 V / 60 Ω = 1.0 A'
        ],
        answer: 'Equivalent resistance is **60 Ω** and total current is **1.0 A**.'
      },
      {
        problem: 'Two resistors of 30 Ω and 60 Ω are connected in parallel. Calculate their equivalent resistance.',
        steps: [
          'Formula: Req = (R₁ × R₂) / (R₁ + R₂)',
          'Substitute: (30 × 60) / (30 + 60) = 1,800 / 90 = 20 Ω'
        ],
        answer: 'Equivalent parallel resistance is **20 Ω**.'
      }
    ],
    keyPoints: [
      'Series equivalent resistance is the sum of all individual resistances.',
      'Parallel equivalent resistance is calculated using reciprocals, and is always smaller than the smallest branch.',
      'Series circuits share current and divide voltage.',
      'Parallel circuits share voltage and divide current.',
    ],
    topicSummary:
      'Mastering series and parallel circuit analysis allows technicians to calculate equivalent resistance, voltage drops, and branch currents accurately.',
    practiceQuestions: [
      { question: 'Calculate total resistance of 15 Ω, 25 Ω, and 10 Ω in series.', answer: '50 Ω.', explanation: 'Req = 15 + 25 + 10 = 50 Ω.' },
      { question: 'What is true about voltage across parallel branches?', answer: 'Voltage is identical across every parallel branch.', explanation: 'Connected across the same common nodes.' },
      { question: 'Calculate parallel Req for two 100 Ω resistors.', answer: '50 Ω.', explanation: '(100 × 100) / (100 + 100) = 10,000 / 200 = 50 Ω.' },
      { question: 'What happens to total parallel resistance when more branches are added?', answer: 'Total resistance decreases.', explanation: 'Additional current paths reduce opposition.' },
      { question: 'State Kirchhoff’s Voltage Law (KVL).', answer: 'The algebraic sum of all voltages around any closed loop in a circuit equals zero.', explanation: 'Conservation of energy in loops.' },
      { question: 'In a series circuit, if one resistor burns open, what happens to current?', answer: 'Current drops to zero (stops completely).', explanation: 'Path is broken.' },
    ],
  },
  {
    id: 'sss-basic-elec-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'First Term',
    order: 4,
    title: 'Electromagnetism and Inductors',
    summary: 'Magnetic Fields around Conductors, Solenoids, Electromagnetic Induction, Faraday’s Law, Lenz’s Law and Inductor Construction.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Electricity and magnetism are two closely linked manifestations of electromagnetic force. Passing electric current through a wire generates a surrounding magnetic field, while moving a magnetic field across a coil induces voltage. Inductors harness this principle to store energy in magnetic fields, forming filters and transformers.',
    definitions: [
      { term: 'Electromagnetism', meaning: 'The production of a magnetic field by electric current flowing through a conductor.' },
      { term: 'Inductor', meaning: 'A passive electronic component (coil) that stores electrical energy in a magnetic field when current flows through it.' },
      { term: 'Inductance (L)', meaning: 'The property whereby an inductor opposes changes in electric current, measured in henries (H).' },
      { term: 'Faraday’s Law of Induction', meaning: 'The law stating that a voltage is induced in a circuit whenever it is exposed to a changing magnetic flux.' },
      { term: 'Lenz’s Law', meaning: 'The principle stating that an induced current flows in a direction such that its magnetic field opposes the change producing it.' },
    ],
    formulas: [
      { label: 'Induced EMF (Faraday’s Law)', expression: 'E = -N × (ΔΦ / Δt)', notes: 'N is number of turns, ΔΦ/Δt is rate of change of magnetic flux.' },
      { label: 'Inductive Reactance', expression: 'X_L = 2πfL', notes: 'Resistance-like opposition of an inductor to AC frequency f.' },
    ],
    sections: [
      {
        heading: 'Magnetic Fields, Solenoids & Electromagnets',
        paragraphs: [
          'When current flows through a straight conductor, concentric magnetic field lines form around it (Right-Hand Grip Rule). Wrapping insulated wire into a tightly coiled helix creates a solenoid, concentrating magnetic flux lines inside the core to form a powerful electromagnet.',
          'Inserting a soft iron core into the solenoid multiplies magnetic flux density significantly, enabling relays, electric doorbells, and transformer cores.'
        ]
      },
      {
        heading: 'Electromagnetic Induction & Inductor Operation',
        paragraphs: [
          'Michael Faraday discovered that moving a magnet through a wire coil induces an electric current. The magnitude of induced voltage depends on the number of coil turns and the speed of magnetic flux change.',
          'Inductors resist sudden changes in current due to self-induction. When current increases, the expanding magnetic field induces a back-EMF opposing the increase; when current drops, collapsing fields sustain the current.'
        ]
      }
    ],
    typesList: [
      { name: 'Air Core Inductors', description: 'Coils wound on non-magnetic plastic or ceramic formers.', example: 'High-frequency radio tuning circuits.' },
      { name: 'Iron Core Inductors', description: 'Coils wound on laminated soft iron cores for high inductance.', example: 'Power supply filter chokes.' },
      { name: 'Toroidal Inductors', description: 'Coils wound on donut-shaped magnetic cores containing flux leakage.', example: 'Switch-mode power supplies.' },
    ],
    characteristics: [
      'Inductors block AC signals while passing DC signals freely.',
      'Inductance increases with number of coil turns, core permeability, and cross-sectional area.',
      'Induced back-EMF opposes changes in current according to Lenz’s Law.',
      'Electromagnets retain magnetic fields only while current is flowing through them.',
    ],
    advantages: [
      'Essential for energy storage in switch-mode power supplies and DC-DC converters.',
      'Enables transformer voltage transformation without direct electrical contact.',
      'Provides effective filtering of high-frequency electrical noise.',
    ],
    disadvantages: [
      'Real inductors possess internal DC copper wire resistance causing thermal losses.',
      'Bulky physical size at low frequencies compared to solid-state components.',
      'Prone to electromagnetic interference (EMI) coupling into neighboring circuits.',
    ],
    table: {
      title: 'Electromagnetic Quantities and Units',
      headers: ['Quantity', 'Symbol', 'SI Unit', 'Description'],
      rows: [
        ['Magnetic Flux', 'Φ', 'Weber (Wb)', 'Total magnetic field lines passing through a surface'],
        ['Magnetic Flux Density', 'B', 'Tesla (T)', 'Magnetic flux per unit area'],
        ['Inductance', 'L', 'Henry (H)', 'Property opposing change in current'],
        ['Magnetomotive Force', 'MMF', 'Ampere-turn (A)', 'Magnetic pressure driving flux through core'],
      ],
    },
    diagram: {
      title: 'Solenoid Electromagnet & Magnetic Field Lines',
      ascii:
        '   (+) ──► [====] ──► (-)\n' +
        '          (  S  N  )\n' +
        '         ( Magnetic )\n' +
        '          (  Flux  )',
      description: 'Magnetic flux lines and North/South poles generated by a current-carrying solenoid coil.',
    },
    workedExamples: [
      {
        problem: 'An inductor has an inductance of 50 mH (0.05 H). If current through it changes at a rate of 200 A/s, calculate the induced back-EMF.',
        steps: [
          'Formula: E = -L × (ΔI / Δt)',
          'Substitute: L = 0.05 H, ΔI/Δt = 200 A/s',
          'Calculation: E = 0.05 × 200 = 10 V'
        ],
        answer: 'Induced back-EMF is **10 V**.'
      },
      {
        problem: 'Calculate the inductive reactance (X_L) of a 10 mH inductor at a frequency of 50 Hz. (Use π ≈ 3.142)',
        steps: [
          'Formula: X_L = 2 × π × f × L',
          'Substitute: f = 50 Hz, L = 0.010 H',
          'Calculation: 2 × 3.142 × 50 × 0.010 = 3.142 Ω'
        ],
        answer: 'Inductive reactance is **3.142 Ω**.'
      }
    ],
    keyPoints: [
      'Electric current flowing through a conductor creates a surrounding magnetic field.',
      'Inductors store electrical energy in magnetic fields and oppose sudden current changes.',
      'Faraday’s Law governs voltage induction via changing magnetic flux.',
      'Lenz’s Law ensures induced electromagnetic forces oppose the original change.',
    ],
    topicSummary:
      'Electromagnetism and induction form the working principles behind transformers, inductors, motors, and relays.',
    practiceQuestions: [
      { question: 'What unit measures inductance?', answer: 'Henry (H).', explanation: 'Named after Joseph Henry.' },
      { question: 'What law states that induced current opposes the change producing it?', answer: 'Lenz’s Law.', explanation: 'Accounts for the negative sign in Faraday’s Law.' },
      { question: 'What happens to inductive reactance as AC frequency increases?', answer: 'Reactance increases proportionally (X_L = 2πfL).', explanation: 'Higher frequency opposes current more.' },
      { question: 'What core material is placed inside a solenoid to maximize magnetic strength?', answer: 'Soft iron core.', explanation: 'High magnetic permeability.' },
      { question: 'How do inductors behave in a DC steady-state circuit?', answer: 'As a simple short circuit (pure wire resistance).', explanation: 'No changing magnetic flux once DC is steady.' },
      { question: 'What rule determines magnetic field direction around a current-carrying wire?', answer: 'Right-Hand Grip Rule.', explanation: 'Thumb points in current direction.' },
    ],
  },
  {
    id: 'sss-basic-elec-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'First Term',
    order: 5,
    title: 'Capacitance and Capacitors',
    summary: 'Electrostatic Fields, Capacitor Construction, Dielectric Materials, RC Time Constants and Energy Storage in Capacitors.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Capacitors are passive electronic components that store electrical energy electrostatically in an electric field between two conductive plates separated by an insulating dielectric. Capacitors block DC while passing AC signals, making them indispensable in power supply filtering, timing oscillators, and tuning circuits.',
    definitions: [
      { term: 'Capacitance (C)', meaning: 'The ability of a capacitor to store electric charge per unit voltage, measured in farads (F).' },
      { term: 'Dielectric', meaning: 'An insulating material placed between capacitor conductive plates to increase charge storage capacity.' },
      { term: 'RC Time Constant (τ)', meaning: 'The time required to charge a capacitor through a resistor to ~63.2% of full supply voltage (τ = R × C).' },
      { term: 'Electrolytic Capacitor', meaning: 'A polarized capacitor offering high capacitance values using an electrolyte liquid paste.' },
      { term: 'Displacement Current', meaning: 'The apparent current flowing through a capacitor dielectric during charging/discharging phases.' },
    ],
    formulas: [
      { label: 'Capacitance Formula', expression: 'C = Q / V', notes: 'C in farads, Q in coulombs, V in volts.' },
      { label: 'RC Time Constant', expression: 'τ = R × C', notes: 'R in ohms, C in farads, τ in seconds.' },
    ],
    sections: [
      {
        heading: 'Capacitor Construction & Dielectric Properties',
        paragraphs: [
          'A capacitor consists of two metal conductive plates separated by a dielectric insulator such as ceramic, polyester film, mica, or aluminum oxide. The capacitance value increases with plate surface area and dielectric permittivity, and decreases with distance between plates.',
          'Electrolytic capacitors are polarized and must be connected with correct polarity (+ and - terminals); reversing polarity causes internal gas buildup and rupture.'
        ]
      },
      {
        heading: 'RC Charging & Discharging Characteristics',
        paragraphs: [
          'When a DC voltage is applied to an RC network, the capacitor charges exponentially, reaching 99.3% full charge after approximately 5 time constants (5τ).',
          'Capacitors block steady DC current once fully charged, acting as open circuits, but pass high-frequency AC ripple currents freely.'
        ]
      }
    ],
    typesList: [
      { name: 'Ceramic Disc Capacitors', description: 'Non-polarized high-frequency capacitors for decoupling and filtering.', example: 'RF bypass capacitors on IC power pins.' },
      { name: 'Electrolytic Capacitors', description: 'Polarized high-capacitance components for power supply smoothing.', example: 'Main filter capacitors in DC power supplies.' },
      { name: 'Film Capacitors', description: 'Plastic film dielectric capacitors offering low leakage and high precision.', example: 'Audio crossover and timing circuits.' },
    ],
    characteristics: [
      'Capacitors block DC while allowing AC to pass (reactance Xc = 1 / 2πfC).',
      'Electrolytic capacitors possess strict polarity markings and must never be connected to AC or reversed DC.',
      'Equivalent capacitance in parallel adds directly (Cp = C₁ + C₂ + ...).',
      'Equivalent capacitance in series combines reciprocals (1/Cs = 1/C₁ + 1/C₂ + ...).',
    ],
    advantages: [
      'Stores electrical energy without chemical reaction degradation.',
      'Essential for smoothing rectified AC voltage into clean DC power rails.',
      'Blocks DC blocking coupling between amplifier audio stages.',
    ],
    disadvantages: [
      'Electrolytic capacitors dry out and degrade over prolonged high-temperature operation.',
      'Reverse polarity on electrolytic capacitors causes explosive failure.',
      'Real capacitors suffer from small leakage currents through dielectric materials.',
    ],
    table: {
      title: 'Capacitor Types and Typical Applications',
      headers: ['Capacitor Type', 'Polarity', 'Typical Capacitance Range', 'Primary Application'],
      rows: [
        ['Ceramic Disc', 'Non-Polarized', '1 pF to 1 µF', 'High-frequency decoupling, RF tuning'],
        ['Electrolytic', 'Polarized', '1 µF to 10,000 µF', 'Power supply filtering, audio decoupling'],
        ['Tantalum', 'Polarized', '0.1 µF to 330 µF', 'Compact high-stability electronics'],
        ['Polyester Film', 'Non-Polarized', '0.001 µF to 10 µF', 'Audio crossovers, timing oscillators'],
      ],
    },
    diagram: {
      title: 'RC Charging Curve Voltage vs Time',
      ascii:
        '   Vmax ───┐\n' +
        '        ╱  │\n' +
        '      ╱    │ (63.2% at 1τ)\n' +
        '    ╱      │\n' +
        '  +────────┴───────► Time (t = RC)',
      description: 'Exponential voltage rise across capacitor charging through resistor R.',
    },
    workedExamples: [
      {
        problem: 'A 10 µF capacitor is charged through a 100 kΩ resistor. Calculate the RC time constant (τ).',
        steps: [
          'Formula: τ = R × C',
          'Convert units: R = 100 × 10³ Ω, C = 10 × 10⁻⁶ F',
          'Calculation: τ = (100,000) × (0.000010) = 1.0 second'
        ],
        answer: 'RC time constant is **1.0 second**.'
      },
      {
        problem: 'Calculate the total capacitance when three capacitors of 10 µF, 20 µF, and 30 µF are connected in parallel.',
        steps: [
          'Parallel formula: Cp = C₁ + C₂ + C₃',
          'Calculation: 10 + 20 + 30 = 60 µF'
        ],
        answer: 'Total parallel capacitance is **60 µF**.'
      }
    ],
    keyPoints: [
      'Capacitors store electrical energy electrostatically in an electric field.',
      'Capacitance is measured in farads (F) and depends on plate area and dielectric.',
      'Electrolytic capacitors are polarized and must be connected correctly.',
      'RC time constant (τ = R × C) determines charging and discharging speed.',
    ],
    topicSummary:
      'Understanding capacitance, dielectric properties, and RC time constants is vital for designing power supply filters, timing circuits, and filters.',
    practiceQuestions: [
      { question: 'What is the SI unit of capacitance?', answer: 'Farad (F).', explanation: 'Named after Michael Faraday.' },
      { question: 'What happens to electrolytic capacitors if connected with reversed polarity?', answer: 'They overheat, vent gas, and can explode.', explanation: 'Chemical breakdown of dielectric oxide layer.' },
      { question: 'Calculate time constant τ when R = 10 kΩ and C = 100 µF.', answer: '1.0 second.', explanation: '10,000 Ω × 0.000100 F = 1.0 s.' },
      { question: 'How do capacitors behave in DC steady-state circuits?', answer: 'As an open circuit (blocks DC).', explanation: 'Dielectric blocks continuous electron flow.' },
      { question: 'What formula gives total capacitance for capacitors in parallel?', answer: 'Cp = C₁ + C₂ + C₃ ...', explanation: 'Adds directly.' },
      { question: 'What is the insulating material between capacitor plates called?', answer: 'Dielectric.', explanation: 'Increases charge storage capacity.' },
    ],
  },
  {
    id: 'sss-basic-elec-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'First Term',
    order: 6,
    title: 'Alternating Current (AC) Fundamentals',
    summary: 'Sinusoidal Waveforms, Peak Value, RMS Value, Frequency, Period, Phase Angle and AC Generation Principles.',
    readMinutes: 15,
    notes: [],
    introduction:
      'While direct current (DC) flows in one constant direction, alternating current (AC) periodically reverses direction and changes magnitude sinusoidally. AC is the universal standard for electrical power generation and distribution because it can be easily stepped up and down using transformers for long-distance transmission.',
    definitions: [
      { term: 'Alternating Current (AC)', meaning: 'An electric current that reverses direction periodically, typically in a sinusoidal waveform.' },
      { term: 'Frequency (f)', meaning: 'The number of complete AC cycles per second, measured in hertz (Hz).' },
      { term: 'RMS Value (Root Mean Square)', meaning: 'The equivalent DC value that produces the same heating power in a resistor as the AC waveform.' },
      { term: 'Peak Value (Vpk)', meaning: 'The maximum instantaneous voltage or current reached during an AC cycle.' },
      { term: 'Period (T)', meaning: 'The time required to complete one full AC cycle, measured in seconds (T = 1 / f).' },
    ],
    formulas: [
      { label: 'RMS Voltage Calculation', expression: 'Vrms = Vpk × 0.707   (or Vpk / √2)', notes: 'Standard household 230V AC has a peak voltage of ~325V.' },
      { label: 'Frequency and Period Relationship', expression: 'f = 1 / T   and   T = 1 / f', notes: 'Standard Nigerian electrical grid frequency is f = 50 Hz (T = 0.02 s).' },
    ],
    sections: [
      {
        heading: 'Sinusoidal Waveforms, Frequency & Period',
        paragraphs: [
          'AC generation relies on rotating a wire loop inside a magnetic field (alternator), producing a sinusoidal voltage wave described by v(t) = Vpk sin(2πft).',
          'In Nigeria, the national grid operates at a standard frequency of 50 Hz, meaning the voltage completes 50 full cycles every second with a period of 20 milliseconds.'
        ]
      },
      {
        heading: 'Peak vs Root Mean Square (RMS) Values',
        paragraphs: [
          'Because AC voltage fluctuates continuously between positive and peak negative values, electrical engineers use Root Mean Square (RMS) values to quantify effective power delivery.',
          'Household mains voltage stated as 230V RMS actually swings between peak positive +325V and peak negative -325V every cycle.'
        ]
      }
    ],
    typesList: [
      { name: 'Sinusoidal AC', description: 'Smooth sine wave generated by rotating alternators.', example: 'Mains electrical power grid.' },
      { name: 'Square Wave AC', description: 'Rapidly switching rectangular voltage pulses.', example: 'Digital clock signals and inverter outputs.' },
      { name: 'Triangular / Sawtooth Wave', description: 'Linear ramp-up and sharp reset waveforms.', example: 'Oscilloscope timebase sweep circuits.' },
    ],
    characteristics: [
      'AC reverses direction periodically, unlike unidirectional DC.',
      'RMS voltage equals 0.707 times the peak voltage.',
      'Transformers operate exclusively on AC because changing magnetic flux is required for induction.',
      'Frequency is measured in hertz (cycles per second).',
    ],
    advantages: [
      'Easily stepped up to high voltages for low-loss long-distance transmission.',
      'Can be converted easily to DC using rectifiers and transformers.',
      'Powers AC induction motors efficiently without commutators or brushes.',
    ],
    disadvantages: [
      'Capacitive and inductive reactance cause phase shifts and reactive power losses.',
      'High-voltage AC transmission lines present severe safety and insulation challenges.',
      'Skin effect causes high-frequency AC to travel only on outer wire surfaces.',
    ],
    table: {
      title: 'AC Waveform Parameters and Formulas',
      headers: ['Parameter', 'Symbol', 'Mathematical Formula', 'Standard Value (Nigeria)'],
      rows: [
        ['Frequency', 'f', '1 / T', '50 Hz'],
        ['Period', 'T', '1 / f', '0.02 seconds (20 ms)'],
        ['RMS Voltage', 'Vrms', '0.707 × Vpk', '230 V'],
        ['Peak Voltage', 'Vpk', '√2 × Vrms ≈ 1.414 × Vrms', '325 V'],
      ],
    },
    diagram: {
      title: 'Sinusoidal AC Waveform Cycle',
      ascii:
        '   Vpk + ───     / \\     / \\\n' +
        '       0 ───┼───/───\\───/───► Time (t)\n' +
        '   -Vpk  ───   \\ /     \\ /\n' +
        '               T/2      T',
      description: 'Sinusoidal AC waveform showing positive peak, negative peak, and period T.',
    },
    workedExamples: [
      {
        problem: 'A household AC outlet provides a peak voltage of 325 V. Calculate the RMS voltage.',
        steps: [
          'Formula: Vrms = Vpk × 0.707',
          'Substitute: Vpk = 325 V',
          'Calculation: 325 × 0.707 = 229.775 V ≈ 230 V'
        ],
        answer: 'RMS voltage is approximately **230 V**.'
      },
      {
        problem: 'Calculate the period (T) of an AC signal operating at a frequency of 50 Hz.',
        steps: [
          'Formula: T = 1 / f',
          'Substitute: f = 50 Hz',
          'Calculation: T = 1 / 50 = 0.02 seconds (20 milliseconds)'
        ],
        answer: 'Period is **0.02 seconds** (20 ms).'
      }
    ],
    keyPoints: [
      'Alternating current periodically reverses direction and varies sinusoidally.',
      'RMS value represents the effective heating power of an AC waveform.',
      'Standard Nigerian electrical grid frequency is 50 Hz.',
      'Transformers operate on AC because changing magnetic flux is necessary for induction.',
    ],
    topicSummary:
      'Mastering AC sinusoidal waveforms, frequency, period, and RMS calculations is essential for understanding power distribution and electronics.',
    practiceQuestions: [
      { question: 'What is the standard frequency of the Nigerian electrical power grid?', answer: '50 Hz.', explanation: 'Completes 50 cycles per second.' },
      { question: 'Calculate RMS voltage if peak voltage is 340 V.', answer: '240.38 V.', explanation: '340 × 0.707 = 240.38 V.' },
      { question: 'What is the period (T) of a 100 Hz AC signal?', answer: '0.01 seconds (10 ms).', explanation: 'T = 1 / 100 = 0.01 s.' },
      { question: 'Why do transformers require alternating current (AC)?', answer: 'Transformers require changing magnetic flux, which only AC provides.', explanation: 'DC produces static flux with no secondary induction.' },
      { question: 'What does RMS stand for in AC electrical systems?', answer: 'Root Mean Square.', explanation: 'Effective heating equivalent to DC.' },
      { question: 'How is peak voltage calculated from RMS voltage?', answer: 'Vpk = √2 × Vrms (approx 1.414 × Vrms).', explanation: 'Inverse of RMS factor 0.707.' },
    ],
  },
  {
    id: 'sss-basic-elec-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'First Term',
    order: 7,
    title: 'Semiconductor Physics & Diodes',
    summary: 'Intrinsic Semiconductors, Doping, P-Type and N-Type Silicon, P-N Junction, Forward and Reverse Biasing, Diode Characteristics.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Semiconductors form the bedrock of all modern microelectronics. Pure silicon is a poor conductor, but introducing trace impurity atoms (doping) creates P-type and N-type semiconductor materials. Joining them creates a P-N junction diode, a one-way valve for electric current essential for rectification and logic gates.',
    definitions: [
      { term: 'Semiconductor', meaning: 'A material with electrical conductivity between that of a conductor and an insulator (e.g., silicon).' },
      { term: 'Doping', meaning: 'The intentional addition of impurity atoms to a pure semiconductor to alter its electrical conductivity.' },
      { term: 'P-N Junction', meaning: 'The boundary interface between P-type and N-type semiconductor materials forming a diode.' },
      { term: 'Forward Bias', meaning: 'Voltage polarity applied across a diode that allows current to flow freely.' },
      { term: 'Depletion Region', meaning: 'An insulating zone around the P-N junction stripped of mobile charge carriers.' },
    ],
    formulas: [
      { label: 'Silicon Diode Forward Voltage Drop', expression: 'Vf ≈ 0.7 V   (Germanium Vf ≈ 0.3 V)', notes: 'Voltage barrier that must be overcome for conduction.' },
      { label: 'Diode Current Equation (Shockley)', expression: 'Id = Is (e^(Vd / nVt) - 1)', notes: 'Governs exponential exponential diode current response.' },
    ],
    sections: [
      {
        heading: 'Semiconductor Doping: P-Type and N-Type Silicon',
        paragraphs: [
          'Pure intrinsic silicon has four valence electrons forming covalent bonds. Doping silicon with group V elements (like phosphorus) adds free electrons, creating N-type material. Doping with group III elements (like boron) creates electron deficiencies called "holes", forming P-type material.',
          'When P-type and N-type silicon are joined, electrons and holes combine at the interface, forming an internal electric field and a depleted barrier zone.'
        ]
      },
      {
        heading: 'Diode Biasing & Rectification Principles',
        paragraphs: [
          'Applying a positive voltage to the P-side and negative to the N-side (Forward Bias) narrows the depletion region and allows heavy current flow once the 0.7V threshold is exceeded.',
          'Reversing polarity (Reverse Bias) widens the depletion layer, blocking current flow except for a tiny leakage current until breakdown voltage is reached.'
        ]
      }
    ],
    typesList: [
      { name: 'Silicon Rectifier Diodes', description: 'Standard diodes for converting AC to DC power.', example: '1N4007 power diodes.' },
      { name: 'Zener Diodes', description: 'Designed to operate continuously in reverse breakdown for voltage regulation.', example: '5.1V voltage reference circuits.' },
      { name: 'Light Emitting Diodes (LEDs)', description: 'Semiconductor diodes emitting photons when forward-biased.', example: 'Indicator lights and digital displays.' },
    ],
    characteristics: [
      'Diodes conduct current in only one direction (anode to cathode).',
      'Silicon diodes exhibit a constant forward voltage drop of approximately 0.7 V.',
      'Zener diodes maintain stable voltage across their terminals during reverse breakdown.',
      'LEDs emit monochromatic light with forward drops ranging from 1.8V to 3.3V.',
    ],
    advantages: [
      'Enables efficient AC-to-DC power supply rectification.',
      'Solid-state construction provides high reliability and long operating lifespan.',
      'Extremely fast switching speeds compared to mechanical switches.',
    ],
    disadvantages: [
      'Exceeding maximum reverse voltage destroys the diode via avalanche breakdown.',
      'Forward voltage drop causes minor power dissipation losses (P = Vf × I).',
      'Temperature sensitivity alters diode leakage and forward threshold characteristics.',
    ],
    table: {
      title: 'Common Diode Types and Applications',
      headers: ['Diode Type', 'Symbol / Behavior', 'Forward Drop (Vf)', 'Primary Application'],
      rows: [
        ['Silicon Rectifier', 'One-way conduction', '0.7 V', 'AC to DC power supply rectification'],
        ['Zener Diode', 'Regulates in reverse breakdown', '0.7 V (fwd) / Vz (rev)', 'Voltage stabilization and reference'],
        ['LED', 'Emits light when forward biased', '1.8 V - 3.3 V', 'Optical indicators and illumination'],
        ['Schottky Diode', 'Fast switching, low drop', '0.3 V', 'High-frequency switching power supplies'],
      ],
    },
    diagram: {
      title: 'P-N Junction Diode Symbol & Forward Bias',
      ascii:
        '   Anode (+) ──►|─── Cathode (-)\n' +
        '     [P-Type] | [N-Type]\n' +
        '          Depletion Region',
      description: 'Diode schematic symbol showing Anode triangle pointing toward Cathode bar.',
    },
    workedExamples: [
      {
        problem: 'A silicon diode with a forward voltage drop of 0.7 V is connected in series with a 330 Ω resistor across a 5 V DC supply. Calculate circuit current.',
        steps: [
          'Voltage across resistor = Supply Voltage - Diode Drop = 5.0V - 0.7V = 4.3V',
          'Current I = Voltage across resistor / Resistance = 4.3V / 330 Ω',
          'Calculation: 4.3 / 330 = 0.01303 A ≈ 13.0 mA'
        ],
        answer: 'Circuit current is approximately **13.0 mA**.'
      },
      {
        problem: 'What is the purpose of doping pure silicon with boron or phosphorus?',
        steps: [
          'Pure silicon is a poor conductor with tightly bound covalent bonds.',
          'Doping introduces charge carriers (free electrons in N-type, holes in P-type).',
          'This drastically increases semiconductor conductivity, enabling diode and transistor fabrication.'
        ],
        answer: 'To introduce free charge carriers (electrons and holes) and control semiconductor electrical conductivity.'
      }
    ],
    keyPoints: [
      'Semiconductors like silicon are doped to create P-type (holes) and N-type (electrons) materials.',
      'A P-N junction diode acts as a one-way valve for electric current.',
      'Silicon diodes have a forward voltage drop of approximately 0.7 V.',
      'Zener diodes are engineered for stable voltage regulation in reverse breakdown.',
    ],
    topicSummary:
      'Understanding semiconductor doping, P-N junctions, and diode characteristics is the foundation of electronic circuit design.',
    practiceQuestions: [
      { question: 'What is the typical forward voltage drop of a standard silicon diode?', answer: '0.7 V.', explanation: 'Barrier potential for silicon PN junction.' },
      { question: 'What type of silicon is created by doping with group V elements like phosphorus?', answer: 'N-type silicon.', explanation: 'Adds excess free electrons.' },
      { question: 'How does a Zener diode operate in a circuit?', answer: 'It is operated in reverse breakdown to regulate stable voltage.', explanation: 'Holds constant voltage across terminals.' },
      { question: 'What region surrounds a PN junction, stripped of mobile charge carriers?', answer: 'Depletion region.', explanation: 'Insulating barrier zone.' },
      { question: 'Which diode terminal is connected to the positive supply during forward bias?', answer: 'Anode.', explanation: 'Triangle points toward cathode.' },
      { question: 'What semiconductor element emits photons when forward-biased?', answer: 'Light Emitting Diode (LED).', explanation: 'Electroluminescence upon recombination.' },
    ],
  },
  {
    id: 'sss-basic-elec-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'First Term',
    order: 8,
    title: 'Transistors & Amplification Basics',
    summary: 'Bipolar Junction Transistors (BJT), NPN and PNP Transistors, Base, Collector, Emitter, Biasing and Transistor as a Switch/Amplifier.',
    readMinutes: 15,
    notes: [],
    introduction:
      'The invention of the transistor revolutionized human technology, replacing bulky vacuum tubes with solid-state switches and amplifiers. Bipolar Junction Transistors (BJTs) use a small base current to control a much larger collector-to-emitter current, enabling signal amplification and digital logic switching.',
    definitions: [
      { term: 'Transistor', meaning: 'A semiconductor device used to amplify or switch electrical signals and power.' },
      { term: 'BJT (Bipolar Junction Transistor)', meaning: 'A three-terminal semiconductor device consisting of two P-N junctions (NPN or PNP).' },
      { term: 'Base (B)', meaning: 'The thin central control terminal of a BJT regulating collector current.' },
      { term: 'Collector (C)', meaning: 'The heavily doped terminal receiving the main current flow through the transistor.' },
      { term: 'Current Gain (β / hFE)', meaning: 'The ratio of collector current to base current (Ic / Ib) in a BJT.' },
    ],
    formulas: [
      { label: 'Transistor Current Relationship', expression: 'Ie = Ib + Ic', notes: 'Emitter current equals base current plus collector current.' },
      { label: 'DC Current Gain (Beta)', expression: 'β = Ic / Ib', notes: 'Typically ranges from 50 to 300 in small-signal NPN transistors.' },
    ],
    sections: [
      {
        heading: 'BJT Structure: NPN and PNP Transistors',
        paragraphs: [
          'A Bipolar Junction Transistor consists of three alternating semiconductor layers forming two junctions: NPN (Negative-Positive-Negative) or PNP (Positive-Negative-Positive). The three terminals are Emitter (E), Base (B), and Collector (C).',
          'NPN transistors are most common in positive supply circuits; a small positive current injected into the Base allows a large current to flow from Collector to Emitter.'
        ]
      },
      {
        heading: 'Transistor Operating Modes: Switch & Amplifier',
        paragraphs: [
          'In digital switching, a transistor operates in two states: Cutoff (fully OFF, zero collector current) and Saturation (fully ON, maximum collector current acting as a closed switch).',
          'In analog amplification, the transistor operates in the Active region, where a fluctuating audio or sensor signal on the Base produces a faithful, magnified replica at the Collector output.'
        ]
      }
    ],
    typesList: [
      { name: 'NPN Transistors', description: 'Common NPN bipolar transistors requiring positive base drive.', example: '2N2222 and BC547 transistors.' },
      { name: 'PNP Transistors', description: 'Complementary bipolar transistors requiring negative base drive.', example: 'BC557 transistors.' },
      { name: 'Darlington Pairs', description: 'Two cascaded transistors providing ultra-high current gain.', example: 'TIP120 power switching transistors.' },
    ],
    characteristics: [
      'Transistors act as current-controlled valves (BJTs) or voltage-controlled switches (MOSFETs).',
      'Base-Emitter junction exhibits a forward diode drop of approximately 0.7 V.',
      'Collector current is beta (β) times larger than base current.',
      'In saturation mode, collector-emitter voltage drops to near zero (~0.2V).',
    ],
    advantages: [
      'Enables high-gain voltage and power signal amplification.',
      'Operates as a lightning-fast electronic switch with no moving mechanical contacts.',
      'Extremely compact, reliable, and inexpensive solid-state construction.',
    ],
    disadvantages: [
      'Thermal runaway can occur if collector current heats the silicon junction unchecked.',
      'Requires precise resistor biasing to set quiescent operating points in amplifiers.',
      'Sensitive to electrostatic discharge (ESD) damage.',
    ],
    table: {
      title: 'Transistor Operating Regions and States',
      headers: ['Operating Region', 'Base-Emitter Junction', 'Base-Collector Junction', 'Primary Circuit Function'],
      rows: [
        ['Cutoff', 'Reverse / Off', 'Reverse', 'Open switch (zero current)'],
        ['Saturation', 'Forward / On', 'Forward', 'Closed switch (maximum current)'],
        ['Active', 'Forward', 'Reverse', 'Linear signal amplification'],
        ['Breakdown', 'Over-voltage', 'Over-voltage', 'Component destruction region'],
      ],
    },
    diagram: {
      title: 'NPN Transistor Schematic Symbol & Currents',
      ascii:
        '         Collector (C)\n' +
        '              │\n' +
        '   Base (B) ──┤  /\n' +
        '              │ ╱\n' +
        '         Emitter (E) ──► (Current out)',
      description: 'NPN BJT symbol showing arrow pointing outward on Emitter terminal.',
    },
    workedExamples: [
      {
        problem: 'An NPN transistor has a DC current gain (β) of 100. If the base current (Ib) is 50 µA (0.05 mA), calculate the collector current (Ic).',
        steps: [
          'Formula: Ic = β × Ib',
          'Substitute: β = 100, Ib = 0.05 mA',
          'Calculation: Ic = 100 × 0.05 = 5.0 mA'
        ],
        answer: 'Collector current is **5.0 mA**.'
      },
      {
        problem: 'Calculate the emitter current (Ie) if base current is 0.2 mA and collector current is 19.8 mA.',
        steps: [
          'Formula: Ie = Ib + Ic',
          'Substitute: Ib = 0.2 mA, Ic = 19.8 mA',
          'Calculation: Ie = 0.2 + 19.8 = 20.0 mA'
        ],
        answer: 'Emitter current is **20.0 mA**.'
      }
    ],
    keyPoints: [
      'Bipolar Junction Transistors (BJTs) have three terminals: Base, Collector, and Emitter.',
      'A small base current controls a much larger collector current (current gain β).',
      'Transistors operate as electronic switches in cutoff/saturation or as linear amplifiers in the active region.',
      'NPN and PNP are the two complementary types of BJT transistors.',
    ],
    topicSummary:
      'Transistors are the fundamental building blocks of modern electronics, enabling signal amplification and digital logic switching.',
    practiceQuestions: [
      { question: 'What are the three terminals of a BJT transistor?', answer: 'Base, Collector, and Emitter.', explanation: 'Three semiconductor layers.' },
      { question: 'Calculate collector current (Ic) if β = 150 and Ib = 20 µA.', answer: '3.0 mA.', explanation: '150 × 0.020 mA = 3.0 mA.' },
      { question: 'In which operating region does a transistor act as a closed switch?', answer: 'Saturation region.', explanation: 'Maximum collector current, Vce near zero.' },
      { question: 'What is the forward voltage drop of the base-emitter junction in a silicon BJT?', answer: 'Approximately 0.7 V.', explanation: 'Standard PN silicon diode drop.' },
      { question: 'What does beta (β) represent in transistor specifications?', answer: 'DC current gain (Ic / Ib).', explanation: 'Ratio of collector current to base current.' },
      { question: 'What is the relationship between Emitter, Base, and Collector currents?', answer: 'Ie = Ib + Ic.', explanation: 'Kirchhoff’s current law at transistor nodes.' },
    ],
  },
];
