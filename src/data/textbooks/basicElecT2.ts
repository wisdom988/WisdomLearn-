import type { ExtraSubjectTopic } from '../../types';

export const BASIC_ELEC_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-basic-elec-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'Second Term',
    order: 1,
    title: 'Power Supplies & AC Rectification',
    summary: 'DC Power Supplies, Half-Wave Rectification, Full-Wave Bridge Rectification, Ripple Voltage and Filter Capacitors.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Almost all electronic devices require steady Direct Current (DC) power to operate their internal ICs and microprocessors, yet household mains deliver Alternating Current (AC). Converting AC mains into smooth, regulated DC power requires a four-stage power supply: transformer stepping, diode rectification, capacitive smoothing, and voltage regulation.',
    definitions: [
      { term: 'Rectification', meaning: 'The process of converting alternating current (AC) into direct current (DC) using diodes.' },
      { term: 'Half-Wave Rectification', meaning: 'A rectification method passing only one half-cycle of an AC sine wave, blocking the opposite half.' },
      { term: 'Bridge Rectifier', meaning: 'An arrangement of four diodes connected in a bridge configuration providing full-wave rectification.' },
      { term: 'Ripple Voltage', meaning: 'The residual small periodic AC voltage variation remaining on a DC power supply output after filtering.' },
      { term: 'Voltage Regulator', meaning: 'An electronic circuit maintaining a constant stable DC output voltage regardless of load or input fluctuations.' },
    ],
    formulas: [
      { label: 'Bridge Rectifier Output DC Voltage', expression: 'Vdc ≈ Vpk - (2 × Vf)', notes: 'Subtracts forward diode drops of two conducting bridge diodes.' },
      { label: 'Ripple Voltage Estimation', expression: 'Vr ≈ I / (2 × f × C)', notes: 'I is load current, f is frequency, C is filter capacitance.' },
    ],
    sections: [
      {
        heading: 'Half-Wave vs Full-Wave Bridge Rectification',
        paragraphs: [
          'A half-wave rectifier uses a single diode, discarding half of every AC cycle and resulting in pulsating, inefficient DC output with high ripple. A full-wave bridge rectifier utilizes four diodes arranged in a diamond bridge, inverting the negative half-cycles so both halves contribute to DC output.',
          'Bridge rectification doubles ripple frequency and halves maximum voltage ripple, providing a cleaner DC foundation for subsequent filter capacitors.'
        ]
      },
      {
        heading: 'Smoothing Filters & Voltage Regulation',
        paragraphs: [
          'The pulsating DC output from a rectifier is smoothed using large electrolytic filter capacitors that charge up to peak voltage and discharge slowly into the load, flattening the AC ripple.',
          'Integrated circuit voltage regulators (like the 7805 for +5V) clean up remaining ripple and maintain precise voltage stability under varying load currents.'
        ]
      }
    ],
    typesList: [
      { name: 'Half-Wave Rectifiers', description: 'Single-diode rectifiers with low efficiency and high ripple.', example: 'Simple low-cost signal detectors.' },
      { name: 'Full-Wave Bridge Rectifiers', description: 'Four-diode bridge standard for efficient power supply conversion.', example: 'Mobile phone chargers and power adapters.' },
      { name: 'Regulated Power Supplies', description: 'Complete supplies combining transformer, bridge, filter, and IC regulator.', example: 'Laboratory bench DC power supplies.' },
    ],
    characteristics: [
      'Bridge rectifiers utilize four diodes to rectify both halves of the AC cycle.',
      'Filter capacitors smooth pulsating DC into steady voltage rails.',
      'IC regulators like the 78xx series provide fixed 5V, 9V, 12V outputs.',
      'Output ripple decreases as filter capacitance and load resistance increase.',
    ],
    advantages: [
      'Converts standard AC mains into clean DC power required by digital electronics.',
      'Bridge rectification is highly efficient and eliminates center-tapped transformer requirements.',
      'Voltage regulators protect sensitive microcontrollers from over-voltage spikes.',
    ],
    disadvantages: [
      'Two diodes conduct simultaneously in a bridge rectifier, doubling diode forward voltage drops (~1.4V loss).',
      'Large electrolytic filter capacitors add physical bulk and weight.',
      'Rectifier diodes generate high-frequency switching noise without snubber capacitors.',
    ],
    table: {
      title: 'Power Supply Stages and Component Functions',
      headers: ['Power Supply Stage', 'Primary Component', 'Function Performed'],
      rows: [
        ['Step-Down Transformer', 'Iron Core Transformer', 'Steps down 230V AC mains to lower AC voltage (e.g., 12V AC)'],
        ['Rectification', 'Four Diode Bridge', 'Converts AC into pulsating DC'],
        ['Smoothing Filter', 'Electrolytic Capacitor', 'Flattens pulsating DC into low-ripple DC voltage'],
        ['Regulation', '78xx IC Regulator', 'Maintains precise constant DC output voltage'],
      ],
    },
    diagram: {
      title: 'Full-Wave Bridge Rectifier Circuit Schematic',
      ascii:
        '          AC In ──► [ D1 ] ──┬──► + DC Out\n' +
        '                     │       │\n' +
        '          AC In ──► [ D2 ] ──┴──► - DC Out\n' +
        '     (Bridge diodes D3 and D4 complete network)',
      description: 'Four-diode bridge routing AC waveform into continuous unidirectional DC polarity.',
    },
    workedExamples: [
      {
        problem: 'A transformer steps 230V AC down to 12V AC RMS. Calculate the peak secondary voltage (Vpk).',
        steps: [
          'Formula: Vpk = √2 × Vrms ≈ 1.414 × 12V',
          'Calculation: 1.414 × 12 = 16.968 V'
        ],
        answer: 'Peak secondary voltage is approximately **17.0 V**.'
      },
      {
        problem: 'Calculate the estimated DC output voltage of a bridge rectifier connected to a 12V RMS secondary transformer, accounting for two diode drops of 0.7 V each.',
        steps: [
          'Peak voltage Vpk ≈ 17.0 V',
          'Total diode drop = 2 × 0.7V = 1.4V',
          'Vdc = 17.0V - 1.4V = 15.6V'
        ],
        answer: 'Estimated DC output voltage is **15.6 V**.'
      }
    ],
    keyPoints: [
      'Power supplies convert AC mains into regulated DC voltage in four distinct stages.',
      'Full-wave bridge rectifiers use four diodes to convert both halves of an AC cycle into DC.',
      'Electrolytic filter capacitors smooth pulsating DC into steady voltage rails.',
      'Voltage regulators maintain constant output voltage despite load fluctuations.',
    ],
    topicSummary:
      'Understanding AC rectification and power supply stages is essential for building reliable electronic equipment.',
    practiceQuestions: [
      { question: 'How many diodes are required for a full-wave bridge rectifier?', answer: 'Four diodes.', explanation: 'Connected in a bridge configuration.' },
      { question: 'What is the purpose of filter capacitors in a DC power supply?', answer: 'To smooth pulsating rectified DC into a steady voltage with minimal ripple.', explanation: 'Charges on peaks and discharges into load.' },
      { question: 'Calculate Vpk for a 15V RMS AC transformer secondary.', answer: '21.21 V.', explanation: '15 × 1.414 = 21.21 V.' },
      { question: 'What does an IC voltage regulator like the 7805 output?', answer: 'A stable regulated +5 V DC.', explanation: 'Fixed positive voltage regulator.' },
      { question: 'Why is full-wave rectification more efficient than half-wave?', answer: 'It utilizes both halves of the AC cycle, reducing ripple and doubling output frequency.', explanation: 'No wasted half-cycles.' },
      { question: 'What voltage loss occurs across a conducting bridge rectifier?', answer: 'Two diode forward drops (~1.4 V total for silicon).', explanation: 'Two diodes conduct in series each half-cycle.' },
    ],
  },
  {
    id: 'sss-basic-elec-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'Second Term',
    order: 2,
    title: 'Operational Amplifiers (Op-Amps)',
    summary: 'Ideal Op-Amp Characteristics, Inverting Amplifier, Non-Inverting Amplifier, Voltage Follower and Comparator Circuits.',
    readMinutes: 15,
    notes: [],
    introduction:
      'The Operational Amplifier (Op-Amp) is a high-gain electronic voltage amplifier with differential inputs, originally designed to perform mathematical operations (addition, subtraction, integration) in analog computers. Today, op-amps are ubiquitous versatile building blocks used in signal conditioning, audio filters, and comparators.',
    definitions: [
      { term: 'Operational Amplifier (Op-Amp)', meaning: 'A high-gain differential DC voltage amplifier with inverting and non-inverting inputs.' },
      { term: 'Inverting Input (-)', meaning: 'An op-amp input terminal where applied signals are inverted 180 degrees at the output.' },
      { term: 'Non-Inverting Input (+)', meaning: 'An op-amp input terminal where applied signals maintain their phase at the output.' },
      { term: 'Open-Loop Gain (Aol)', meaning: 'The extremely high voltage gain of an op-amp without external feedback (typically > 100,000).' },
      { term: 'Negative Feedback', meaning: 'Feeding a fraction of the output signal back to the inverting input to stabilize gain and linearity.' },
    ],
    formulas: [
      { label: 'Inverting Amplifier Voltage Gain', expression: 'Av = - (Rf / Rin)', notes: 'Gain is determined by ratio of feedback resistor Rf to input resistor Rin.' },
      { label: 'Non-Inverting Amplifier Voltage Gain', expression: 'Av = 1 + (Rf / Rin)', notes: 'Output is in-phase with input signal.' },
    ],
    sections: [
      {
        heading: 'Ideal Op-Amp Characteristics & Golden Rules',
        paragraphs: [
          'An ideal operational amplifier possesses infinite open-loop gain, infinite input impedance (zero input current), and zero output impedance. These ideal traits lead to two golden rules for circuit analysis: (1) The output attempts to make the voltage difference between inputs zero; (2) No current flows into either input terminal.',
          'Real op-amps (such as the classic 741 or TL071) approximate these ideals closely within operating bandwidth limits.'
        ]
      },
      {
        heading: 'Inverting and Non-Inverting Amplifier Configurations',
        paragraphs: [
          'By adding external feedback resistors, engineers set precise, stable voltage gains. In an inverting amplifier, the input signal is fed through Rin to the inverting pin while Rf provides negative feedback, yielding gain Av = -Rf/Rin.',
          'In a non-inverting amplifier, the signal enters the (+) terminal, yielding a gain of Av = 1 + (Rf/Rin) with high input impedance.'
        ]
      }
    ],
    typesList: [
      { name: 'Inverting Amplifiers', description: 'Amplifies and inverts input signals with gain set by resistor ratios.', example: 'Audio mixing desks and summing amplifiers.' },
      { name: 'Non-Inverting Amplifiers', description: 'Provides high input impedance amplification without phase inversion.', example: 'Sensor signal buffers.' },
      { name: 'Voltage Comparators', description: 'Compares two input voltages and switches output HIGH or LOW.', example: 'Thermostats and threshold detectors.' },
    ],
    characteristics: [
      'Infinite input impedance prevents op-amps from loading down connected sensor circuits.',
      'Negative feedback trades massive open-loop gain for stable, precise closed-loop gain.',
      'Voltage followers (buffers) provide a gain of exactly 1 with high input and low output impedance.',
      'Op-amps require dual positive and negative power supply rails (or single supply in modern ICs).',
    ],
    advantages: [
      'Allows precise mathematical scaling, filtering, and amplification of weak signals.',
      'External resistors easily program exact closed-loop voltage gains.',
      'Extremely versatile building block across industrial and consumer electronics.',
    ],
    disadvantages: [
      'Gain-bandwidth product limits high-frequency amplification performance.',
      'Output voltage cannot exceed power supply rail voltages (clipping distortion).',
      'Real op-amps suffer from tiny input offset voltages and input bias currents.',
    ],
    table: {
      title: 'Basic Op-Amp Circuit Configurations and Formulas',
      headers: ['Op-Amp Configuration', 'Voltage Gain Formula (Av)', 'Input Impedance', 'Primary Use'],
      rows: [
        ['Inverting Amplifier', '- (Rf / Rin)', 'Equal to Rin', 'Signal scaling and inversion'],
        ['Non-Inverting Amplifier', '1 + (Rf / Rin)', 'Near Infinite', 'Sensor buffering'],
        ['Voltage Follower (Buffer)', '1 (Unity Gain)', 'Near Infinite', 'Impedance matching'],
        ['Summing Amplifier', '- (Rf / R1, R2, ...)', 'Set by input resistors', 'Audio mixing'],
      ],
    },
    diagram: {
      title: 'Standard Op-Amp Triangular Schematic Symbol',
      ascii:
        '        (-) Inverting Input ──┤ \\\n' +
        '                              │  ├──────► Output\n' +
        '        (+) Non-Inv. Input ──┤ ╱\n' +
        '             (+Vs and -Vs power rails omitted)',
      description: 'Standard triangular operational amplifier symbol with inverting and non-inverting terminals.',
    },
    workedExamples: [
      {
        problem: 'An inverting amplifier uses an input resistor Rin = 10 kΩ and a feedback resistor Rf = 100 kΩ. Calculate the voltage gain (Av).',
        steps: [
          'Formula: Av = - (Rf / Rin)',
          'Substitute: Rf = 100 kΩ, Rin = 10 kΩ',
          'Calculation: Av = - (100 / 10) = -10'
        ],
        answer: 'Voltage gain is **-10** (inverted output magnitude 10x).'
      },
      {
        problem: 'Calculate the voltage gain of a non-inverting amplifier with Rin = 5 kΩ and Rf = 45 kΩ.',
        steps: [
          'Formula: Av = 1 + (Rf / Rin)',
          'Substitute: Rf = 45 kΩ, Rin = 5 kΩ',
          'Calculation: Av = 1 + (45 / 5) = 1 + 9 = 10'
        ],
        answer: 'Voltage gain is **10**.'
      }
    ],
    keyPoints: [
      'Op-amps are high-gain differential DC amplifiers used for analog signal processing.',
      'Golden rules: Infinite input impedance and zero input differential voltage under feedback.',
      'Negative feedback sets precise, stable closed-loop voltage gains using external resistors.',
      'Voltage followers provide unity gain (Av = 1) for impedance matching and buffering.',
    ],
    topicSummary:
      'Mastering op-amp configurations enables engineers to design precise amplifiers, filters, and analog computers.',
    practiceQuestions: [
      { question: 'What is the open-loop voltage gain of an ideal op-amp?', answer: 'Infinite (very high in real ICs, > 100,000).', explanation: 'Maximum amplification capability without feedback.' },
      { question: 'Calculate voltage gain for an inverting op-amp with Rin = 20 kΩ and Rf = 100 kΩ.', answer: '-5.', explanation: 'Av = - (100 / 20) = -5.' },
      { question: 'What is the voltage gain of a unity-gain voltage follower buffer?', answer: '1 (unity gain).', explanation: 'Output equals input exactly.' },
      { question: 'What is the input impedance of an ideal operational amplifier?', answer: 'Infinite (zero input current).', explanation: 'Prevents loading of preceding circuits.' },
      { question: 'Calculate non-inverting gain with Rin = 10 kΩ and Rf = 90 kΩ.', answer: '10.', explanation: 'Av = 1 + (90 / 10) = 1 + 9 = 10.' },
      { question: 'What happens to an op-amp output if it exceeds its power supply rail voltage?', answer: 'It clips (saturates at the rail limit).', explanation: 'Cannot exceed supply limits.' },
    ],
  },
  {
    id: 'sss-basic-elec-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'Second Term',
    order: 3,
    title: 'Digital Electronics & Logic Gates',
    summary: 'Binary Number System, Boolean Logic, AND, OR, NOT, NAND, NOR, XOR Gates and Truth Tables.',
    readMinutes: 15,
    notes: [],
    introduction:
      'While analog electronics deal with continuous signals, digital electronics process information in discrete binary states: 0 (LOW, 0V) and 1 (HIGH, +5V). Logic gates are electronic circuits implementing basic Boolean algebra functions, forming the foundational computational blocks of every computer, smartphone, and microcontroller.',
    definitions: [
      { term: 'Binary System', meaning: 'A base-2 number system using only two digits, 0 and 1, to represent data and logic states.' },
      { term: 'Logic Gate', meaning: 'An electronic circuit with one or more binary inputs and a single binary output based on logical rules.' },
      { term: 'Truth Table', meaning: 'A mathematical table displaying all possible input combinations for a logic circuit and their corresponding outputs.' },
      { term: 'Boolean Algebra', meaning: 'The branch of algebra where variable values are truth values true (1) and false (0).' },
      { term: 'Universal Gate', meaning: 'A logic gate (NAND or NOR) that can be used to construct any other logic function.' },
    ],
    formulas: [
      { label: 'AND Gate Boolean Expression', expression: 'Q = A · B   (Logical AND)', notes: 'Output is HIGH only when both A and B are HIGH.' },
      { label: 'OR Gate Boolean Expression', expression: 'Q = A + B   (Logical OR)', notes: 'Output is HIGH if either A or B (or both) are HIGH.' },
    ],
    sections: [
      {
        heading: 'Fundamental Logic Gates: AND, OR and NOT',
        paragraphs: [
          'The NOT gate (inverter) outputs the logical complement of its input (if input is 0, output is 1). The AND gate outputs 1 only when all inputs are 1. The OR gate outputs 1 if any input is 1.',
          'These three fundamental gates can be combined to evaluate any complex Boolean logic expression or arithmetic operation.'
        ]
      },
      {
        heading: 'Derived & Universal Gates: NAND, NOR and XOR',
        paragraphs: [
          'NAND (NOT-AND) and NOR (NOT-OR) gates are termed universal gates because entire computer processors can be built using solely NAND gates.',
          'The XOR (Exclusive-OR) gate outputs 1 only when inputs are different (one is 0, the other is 1), forming the core of binary addition circuits.'
        ]
      }
    ],
    typesList: [
      { name: 'AND Gates', description: 'Outputs 1 only if all inputs are 1.', example: 'Security interlock systems requiring multiple keys.' },
      { name: 'NAND Gates', description: 'Universal gate outputting inverted AND logic.', example: 'Building universal logic memory latches.' },
      { name: 'XOR Gates', description: 'Outputs 1 when inputs differ.', example: 'Binary half-adders and parity checkers.' },
    ],
    characteristics: [
      'Digital circuits operate between discrete voltage thresholds (e.g., 0V = 0, +5V = 1).',
      'NAND and NOR gates are universal gates capable of replicating any logic function.',
      'NOT gates invert logical states from 0 to 1 and vice versa.',
      'Truth tables list all 2^n possible input permutations for n inputs.',
    ],
    advantages: [
      'Immune to minor analog voltage noise degradation during transmission.',
      'Enables complex computation, data storage, and automated control systems.',
      'Highly scalable using integrated circuit microprocessors.',
    ],
    disadvantages: [
      'Requires power supply regulation to maintain strict logic voltage thresholds.',
      'Switching propagation delays limit maximum operating clock speeds.',
      'Quantization errors occur when converting analog real-world signals to digital.',
    ],
    table: {
      title: 'Logic Gates, Symbols and Truth Table Outputs (Inputs A=0/1, B=0/1)',
      headers: ['Logic Gate', 'Boolean Expression', 'Output when A=1, B=1', 'Output when A=1, B=0'],
      rows: [
        ['AND', 'Q = A · B', '1', '0'],
        ['OR', 'Q = A + B', '1', '1'],
        ['NOT (Input A only)', 'Q = Ā', '0 (for A=1)', '1 (for A=0)'],
        ['NAND', 'Q = A · B (inverted)', '0', '1'],
        ['NOR', 'Q = A + B (inverted)', '0', '0'],
        ['XOR', 'Q = A ⊕ B', '0', '1'],
      ],
    },
    diagram: {
      title: 'AND and OR Gate Schematic Symbols',
      ascii:
        '   A ──┐                 A ──┐\n' +
        '       ├──[ AND ]──► Q       ├──[ OR ]──► Q\n' +
        '   B ──┘                 B ──┘',
      description: 'Standard ANSI schematic symbols for AND (D-shaped) and OR (curved) logic gates.',
    },
    workedExamples: [
      {
        problem: 'Evaluate the output Q of an AND gate where input A = 1 and input B = 0.',
        steps: [
          'AND logic rule: Q = A · B (both inputs must be 1 for output 1)',
          'Substitute: A = 1, B = 0',
          'Calculation: 1 · 0 = 0'
        ],
        answer: 'Output Q is **0** (LOW).'
      },
      {
        problem: 'Evaluate the output Q of an XOR gate where input A = 1 and input B = 1.',
        steps: [
          'XOR logic rule: Output is 1 only when inputs are different',
          'Substitute: A = 1, B = 1 (inputs are identical)',
          'Calculation: Q = 0'
        ],
        answer: 'Output Q is **0**.'
      }
    ],
    keyPoints: [
      'Digital electronics process binary data using 0 and 1 logic states.',
      'Logic gates implement Boolean algebra functions (AND, OR, NOT, NAND, NOR, XOR).',
      'NAND and NOR gates are universal gates capable of constructing any logic circuit.',
      'Truth tables systematically display all possible input and output combinations.',
    ],
    topicSummary:
      'Understanding binary logic and logic gates is the foundational step for digital computing and microcontroller programming.',
    practiceQuestions: [
      { question: 'What is the output of an AND gate when inputs are A=1 and B=1?', answer: '1 (HIGH).', explanation: 'Both inputs must be HIGH for AND output.' },
      { question: 'Why are NAND and NOR gates called universal gates?', answer: 'Because any logic function or gate can be constructed using only NAND or NOR gates.', explanation: 'Universal logic capability.' },
      { question: 'What does an inverter (NOT gate) do to an input of 0?', answer: 'Inverts it to 1.', explanation: 'Logical negation.' },
      { question: 'What is the output of an OR gate when inputs are A=0 and B=1?', answer: '1 (HIGH).', explanation: 'Either input being HIGH gives 1.' },
      { question: 'What does XOR stand for?', answer: 'Exclusive-OR.', explanation: 'Outputs 1 when inputs are different.' },
      { question: 'How many input permutations exist for a logic circuit with 3 inputs (n=3)?', answer: '8 permutations (2³).', explanation: 'Truth table rows from 000 to 111.' },
    ],
  },
  {
    id: 'sss-basic-elec-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'Second Term',
    order: 4,
    title: 'Transformers & Power Distribution',
    summary: 'Mutual Induction, Step-Up and Step-Down Transformers, Turns Ratio, Transformer Losses and Power Transmission.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Transformers are static electromagnetic devices that transfer electrical energy between two or more circuits through electromagnetic induction. Operating exclusively on AC, transformers allow engineers to step voltage up to hundreds of kilovolt levels for lossless long-distance grid transmission and step it down safely for household use.',
    definitions: [
      { term: 'Transformer', meaning: 'A static electrical device transferring AC electrical energy between circuits through mutual induction.' },
      { term: 'Turns Ratio (N)', meaning: 'The ratio of the number of turns in the primary coil to the secondary coil (Np / Ns).' },
      { term: 'Step-Up Transformer', meaning: 'A transformer where secondary voltage exceeds primary voltage, having more turns on the secondary coil.' },
      { term: 'Step-Down Transformer', meaning: 'A transformer where secondary voltage is lower than primary voltage, having more turns on the primary coil.' },
      { term: 'Eddy Currents', meaning: 'Circulating electrical currents induced in transformer iron cores by alternating magnetic fields, causing heat losses.' },
    ],
    formulas: [
      { label: 'Transformer Voltage and Turns Ratio', expression: 'Vp / Vs = Np / Ns = Is / Ip', notes: 'Voltage ratio equals turns ratio; current ratio is inversely proportional.' },
      { label: 'Ideal Transformer Power Conservation', expression: 'Pp = Ps   (Vp × Ip = Vs × Is)', notes: 'Primary electrical power equals secondary power minus core losses.' },
    ],
    sections: [
      {
        heading: 'Transformer Construction & Mutual Induction',
        paragraphs: [
          'A transformer consists of a primary coil and secondary coil wound around a common laminated soft iron core. When AC flows through the primary winding, it creates a fluctuating magnetic flux that cuts across the secondary winding, inducing an alternating voltage via Faraday’s Law.',
          'Core lamination (thin insulated steel sheets stacked together) prevents circulating eddy currents, drastically reducing core heating and energy waste.'
        ]
      },
      {
        heading: 'Turns Ratio & Voltage/Current Calculations',
        paragraphs: [
          'The voltage induced in each winding is directly proportional to its number of turns. If a transformer has 1,000 primary turns and 100 secondary turns (10:1 ratio), a 230V primary input is stepped down to 23V secondary output.',
          'Because ideal power is conserved (VpIp = VsIs), stepping voltage up reduces current proportionally, enabling high-voltage, low-current power transmission over hundreds of kilometers with minimal I²R cable losses.'
        ]
      }
    ],
    typesList: [
      { name: 'Step-Down Transformers', description: 'Reduces high voltage to safe low voltage.', example: 'Mains power adapters and sub-station transformers.' },
      { name: 'Step-Up Transformers', description: 'Increases low voltage to high voltage for grid transmission.', example: 'Power station generator step-up substations.' },
      { name: 'Isolation Transformers', description: '1:1 turns ratio transformer isolating equipment from mains earth.', example: 'Medical and laboratory safety isolation.' },
    ],
    characteristics: [
      'Transformers operate exclusively on alternating current (AC); DC produces static flux with no secondary induction.',
      'Iron cores are laminated to suppress eddy current power losses.',
      'Voltage ratio equals turns ratio (Vp/Vs = Np/Ns).',
      'Current ratio is inversely proportional to voltage ratio to conserve power.',
    ],
    advantages: [
      'Enables efficient long-distance high-voltage power transmission with minimal resistive losses.',
      'Provides electrical isolation between input and output circuits for safety.',
      'No moving parts, ensuring high reliability and long operating lifespan.',
    ],
    disadvantages: [
      'Ineffective with direct current (DC) signals.',
      'Copper wire winding resistance and core hysteresis cause unavoidable thermal losses.',
      'Power transformers can be heavy and bulky due to iron cores and copper wire.',
    ],
    table: {
      title: 'Transformer Formulas and Relationships',
      headers: ['Transformer Property', 'Mathematical Relationship', 'Step-Up Condition', 'Step-Down Condition'],
      rows: [
        ['Turns Ratio (Np/Ns)', 'Vp / Vs', 'Ns > Np (Turns ratio < 1)', 'Ns < Np (Turns ratio > 1)'],
        ['Voltage vs Turns', 'Vs = Vp × (Ns / Np)', 'Secondary voltage > Primary', 'Secondary voltage < Primary'],
        ['Current vs Voltage', 'Is = Ip × (Vp / Vs)', 'Secondary current < Primary', 'Secondary current > Primary'],
        ['Power Conservation', 'Vp × Ip = Vs × Is (Ideal)', 'Pp = Ps', 'Pp = Ps'],
      ],
    },
    diagram: {
      title: 'Transformer Core and Winding Schematic',
      ascii:
        '   Primary AC In ──[ Np Turns ]══[ Iron Core ]══[ Ns Turns ]──► Secondary AC Out',
      description: 'Primary and secondary coils wound on a shared laminated iron core.',
    },
    workedExamples: [
      {
        problem: 'A transformer has 500 primary turns and 50 secondary turns. If 230V AC is applied to the primary, calculate the secondary voltage.',
        steps: [
          'Formula: Vs = Vp × (Ns / Np)',
          'Substitute: Vp = 230V, Np = 500, Ns = 50',
          'Calculation: Vs = 230 × (50 / 500) = 230 × 0.1 = 23 V'
        ],
        answer: 'Secondary voltage is **23 V** (step-down transformer).'
      },
      {
        problem: 'An ideal transformer draws 2 A at 230 V on its primary. If the secondary voltage is 23 V, calculate the secondary current.',
        steps: [
          'Formula: Vp × Ip = Vs × Is',
          'Substitute: Vp = 230V, Ip = 2A, Vs = 23V',
          'Calculation: 230 × 2 = 23 × Is  ==>  460 = 23 × Is  ==>  Is = 460 / 23 = 20 A'
        ],
        answer: 'Secondary current is **20 A**.'
      }
    ],
    keyPoints: [
      'Transformers transfer AC energy between circuits through mutual induction.',
      'Voltage ratio equals turns ratio (Vp/Vs = Np/Ns).',
      'Core lamination minimizes eddy current energy losses.',
      'Step-up transformers increase voltage for efficient long-distance power transmission.',
    ],
    topicSummary:
      'Transformers are indispensable for stepping voltages up and down, enabling efficient national power distribution.',
    practiceQuestions: [
      { question: 'Why do transformers fail to operate on direct current (DC)?', answer: 'DC produces a static magnetic field, preventing changing magnetic flux required for secondary induction.', explanation: 'Faraday’s Law requires changing flux.' },
      { question: 'Calculate secondary voltage if Vp = 240V, Np = 400, and Ns = 100.', answer: '60 V.', explanation: '240 × (100 / 400) = 60 V.' },
      { question: 'What is the purpose of laminating transformer iron cores?', answer: 'To suppress circulating eddy currents and reduce thermal core losses.', explanation: 'Insulated steel layers break current loops.' },
      { question: 'If a transformer steps voltage up by a factor of 10, what happens to secondary current?', answer: 'Current steps down by a factor of 10 (power conservation).', explanation: 'Inversely proportional to voltage ratio.' },
      { question: 'What type of transformer has more turns on the secondary than primary?', answer: 'Step-up transformer.', explanation: 'Ns > Np increases voltage.' },
      { question: 'State the ideal power conservation equation for a transformer.', answer: 'Primary Power equals Secondary Power (Vp × Ip = Vs × Is).', explanation: 'Conservation of energy.' },
    ],
  },
  {
    id: 'sss-basic-elec-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'Second Term',
    order: 5,
    title: 'Electrical Measurements & Instruments',
    summary: 'Permanent Magnet Moving Coil (PMMC) Meter, Moving Iron Meter, Multimeter, Ammeter Shunts and Voltmeter Multipliers.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Accurate measurement of electrical quantities is essential for diagnosing circuits and verifying designs. Measuring instruments like analog PMMC meters, digital multimeters, and oscilloscopes allow technicians to quantify voltage, current, and resistance with high precision.',
    definitions: [
      { term: 'PMMC Meter (Permanent Magnet Moving Coil)', meaning: 'An analog measuring instrument utilizing a coil pivoting in a permanent magnetic field for DC measurement.' },
      { term: 'Ammeter Shunt', meaning: 'A very low-resistance precision resistor placed in parallel with an ammeter to extend its current range.' },
      { term: 'Voltmeter Multiplier', meaning: 'A high-resistance resistor connected in series with a voltmeter movement to extend its voltage range.' },
      { term: 'Digital Multimeter (DMM)', meaning: 'An electronic instrument combining voltmeter, ammeter, and ohmmeter functions with digital LCD display.' },
      { term: 'Loading Effect', meaning: 'The error introduced into a measurement when a meter draws current from the circuit under test.' },
    ],
    formulas: [
      { label: 'Ammeter Shunt Resistance Formula', expression: 'Rsh = (Im × Rm) / (I - Im)', notes: 'Im is meter full-scale current, Rm is meter resistance, I is total target current.' },
      { label: 'Voltmeter Multiplier Resistance', expression: 'Rs = (V / Im) - Rm', notes: 'V is total target voltage range.' },
    ],
    sections: [
      {
        heading: 'PMMC Meter Movements & Range Extension',
        paragraphs: [
          'The Permanent Magnet Moving Coil (PMMC) instrument is the classic analog meter movement operating on the D’Arsonval galvanometer principle. Because PMMC movements are sensitive (often 1 mA full-scale deflection), external resistors must be added to measure larger ranges.',
          'Connecting a low-resistance shunt resistor in parallel creates an ammeter; connecting a high-resistance multiplier resistor in series creates a voltmeter.'
        ]
      },
      {
        heading: 'Digital Multimeters (DMM) & Measurement Precautions',
        paragraphs: [
          'Digital Multimeters use analog-to-digital converters (ADCs) to display electrical values on LCD screens with high input impedance (typically 10 MΩ), eliminating circuit loading errors.',
          'Crucial safety rule: Voltmeters are connected in PARALLEL across components; ammeters must always be connected in SERIES with the circuit load, never across a voltage source.'
        ]
      }
    ],
    typesList: [
      { name: 'Analog PMMC Meters', description: 'Needle-deflection instruments for DC measurements.', example: 'Classic laboratory galvanometer dials.' },
      { name: 'Digital Multimeters (DMM)', description: 'Multi-function digital meters measuring V, I, R, and continuity.', example: 'Standard technician handheld meters.' },
      { name: 'Clamp Meters', description: 'Non-contact AC/DC current measurement via hall-effect transformer jaws.', example: 'Measuring heavy household mains cable current.' },
    ],
    characteristics: [
      'Voltmeters are connected in parallel with high internal resistance to prevent loading.',
      'Ammeters are connected in series with extremely low internal resistance to prevent voltage drop.',
      'Ohmmeters must never be connected to a live energized circuit.',
      'Digital multimeters offer high input impedance (10 MΩ) for accurate voltage readings.',
    ],
    advantages: [
      'DMMs combine multiple test instruments into a single portable handheld device.',
      'High input impedance prevents meters from altering circuit operating states.',
      'Digital displays provide rapid, unambiguous numeric readouts.',
    ],
    disadvantages: [
      'Placing an ammeter in parallel across a voltage source causes an instant short circuit, blowing the meter fuse.',
      'Analog meters suffer from parallax viewing errors if the needle is viewed off-center.',
      'Batteries required in DMMs can drain unexpectedly during field use.',
    ],
    table: {
      title: 'Multimeter Connection Rules and Meter Properties',
      headers: ['Measurement Type', 'Connection in Circuit', 'Internal Meter Resistance', 'Safety Precaution'],
      rows: [
        ['Voltage (Voltmeter)', 'Parallel across load', 'Very High (Ideal: Infinite)', 'Select correct AC/DC range before testing'],
        ['Current (Ammeter)', 'Series in current path', 'Very Low (Ideal: Zero)', 'Never connect ammeter in parallel across voltage'],
        ['Resistance (Ohmmeter)', 'Parallel across unpowered component', 'Internal battery powered', 'Circuit MUST be powered OFF before testing'],
      ],
    },
    diagram: {
      title: 'Voltmeter vs Ammeter Circuit Connection',
      ascii:
        '   +--[ Voltmeter (Parallel) ]--+\n' +
        '   |                            |\n' +
        '  (+)                           ||\n' +
        ' Power ──► [ Ammeter (Series) ] ──[ Resistor Load ]\n' +
        '  (-)',
      description: 'Correct circuit connection showing ammeter in series and voltmeter in parallel.',
    },
    workedExamples: [
      {
        problem: 'A PMMC meter has a full-scale deflection current Im = 1 mA and meter resistance Rm = 50 Ω. Calculate the shunt resistance required to convert it into an ammeter reading up to 1.0 A.',
        steps: [
          'Formula: Rsh = (Im × Rm) / (I - Im)',
          'Substitute: Im = 0.001 A, Rm = 50 Ω, I = 1.0 A',
          'Calculation: Rsh = (0.001 × 50) / (1.0 - 0.001) = 0.05 / 0.999 ≈ 0.05005 Ω'
        ],
        answer: 'Shunt resistance is approximately **0.05 Ω**.'
      },
      {
        problem: 'Why must an ohmmeter never be connected across a live energized circuit?',
        steps: [
          'An ohmmeter works by injecting a small internal battery current into the component and measuring resulting voltage drop.',
          'External mains or DC supply voltage from the live circuit will force heavy current backward into the ohmmeter.',
          'Conclusion: This destroys internal meter circuitry and blows meter protection fuses.'
        ],
        answer: 'External circuit voltage will damage internal ohmmeter circuitry and blow fuses.'
      }
    ],
    keyPoints: [
      'Voltmeters are connected in parallel with high internal resistance.',
      'Ammeters are connected in series with very low internal resistance.',
      'Never connect an ammeter in parallel across a voltage source (causes a direct short circuit).',
      'Always disconnect power before measuring resistance with an ohmmeter.',
    ],
    topicSummary:
      'Mastering electrical measurement rules ensures safe and accurate diagnostics across electronic and electrical systems.',
    practiceQuestions: [
      { question: 'How must a voltmeter be connected in an electrical circuit?', answer: 'In parallel across the component being tested.', explanation: 'Measures potential difference.' },
      { question: 'What happens if an ammeter is incorrectly connected in parallel across a voltage source?', answer: 'It causes an instant short circuit, blowing the meter fuse or damaging wiring.', explanation: 'Near-zero internal resistance.' },
      { question: 'Why must power be turned OFF before measuring resistance with an ohmmeter?', answer: 'External circuit voltage will damage internal meter resistance circuits.', explanation: 'Ohmmeter uses its own internal battery.' },
      { question: 'What resistor is added in parallel to extend an ammeter range?', answer: 'Ammeter shunt resistor.', explanation: 'Bypasses excess current around movement.' },
      { question: 'What is the typical input impedance of a digital multimeter (DMM) voltage range?', answer: '10 MΩ (Very high).', explanation: 'Prevents circuit loading errors.' },
      { question: 'What does PMMC stand for in analog meter movements?', answer: 'Permanent Magnet Moving Coil.', explanation: 'D’Arsonval galvanometer principle.' },
    ],
  },
  {
    id: 'sss-basic-elec-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'Second Term',
    order: 6,
    title: 'Filter Circuits and Frequency Response',
    summary: 'RC Low-Pass Filters, RC High-Pass Filters, Cutoff Frequency (fc), Bode Plots and Resonance in RLC Circuits.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Filters are frequency-selective circuits designed to pass signals within a specific frequency band while attenuating all others. Whether filtering power supply ripple, tuning radio receivers, or processing audio crossovers, understanding RC filters and cutoff frequencies is vital for signal processing.',
    definitions: [
      { term: 'Low-Pass Filter', meaning: 'A filter circuit passing low frequencies unhindered while attenuating frequencies above its cutoff point.' },
      { term: 'High-Pass Filter', meaning: 'A filter circuit passing high frequencies while blocking DC and low frequencies.' },
      { term: 'Cutoff Frequency (fc)', meaning: 'The frequency at which filter output power drops to 50% (-3 dB point relative to passband).' },
      { term: 'Band-Pass Filter', meaning: 'A filter passing a specific band of frequencies between lower and upper cutoff limits.' },
      { term: 'Attenuation', meaning: 'The reduction in signal strength or amplitude as it passes through a circuit.' },
    ],
    formulas: [
      { label: 'RC Cutoff Frequency Formula', expression: 'fc = 1 / (2 × π × R × C)', notes: 'R in ohms, C in farads, fc in hertz.' },
      { label: '-3dB Voltage Attenuation Point', expression: 'Vout = Vin / √2 ≈ 0.707 × Vin', notes: 'Voltage at the cutoff frequency fc.' },
    ],
    sections: [
      {
        heading: 'RC Low-Pass and High-Pass Filter Operation',
        paragraphs: [
          'An RC low-pass filter places a resistor in series and a capacitor in parallel with the output. At low frequencies, capacitor reactance Xc is extremely high (acts as open circuit), passing signal voltage to the output. At high frequencies, Xc drops toward zero, shorting signals to ground.',
          'Swapping resistor and capacitor positions creates a high-pass filter, blocking DC and low frequencies while passing high-frequency AC signals.'
        ]
      },
      {
        heading: 'Cutoff Frequency (-3dB Point) Calculations',
        paragraphs: [
          'The cutoff frequency (fc) marks the boundary where signal voltage drops to 70.7% (-3 dB) of its passband value. This frequency is determined precisely by the RC time constant: fc = 1 / (2πRC).',
          'Bode plots graph filter voltage gain (dB) versus logarithmic frequency, illustrating filter roll-off slopes (-20 dB per decade for single-pole RC filters).'
        ]
      }
    ],
    typesList: [
      { name: 'RC Low-Pass Filters', description: 'Passes DC and low frequencies; blocks high frequencies.', example: 'Power supply ripple smoothing.' },
      { name: 'RC High-Pass Filters', description: 'Passes high frequencies; blocks DC and low frequencies.', example: 'Audio coupling and AC noise blocking.' },
      { name: 'Band-Pass Filters', description: 'Combination passing only a specific frequency window.', example: 'Radio receiver station tuners.' },
    ],
    characteristics: [
      'Low-pass filters block high frequencies using a parallel capacitor.',
      'High-pass filters block low frequencies using a series capacitor.',
      'Cutoff frequency fc occurs when capacitive reactance equals resistance (Xc = R).',
      'Single-pole RC filters exhibit a roll-off slope of -20 dB per decade above cutoff.',
    ],
    advantages: [
      'Inexpensive and simple RC components provide effective frequency selection.',
      'Eliminates unwanted electrical noise and power supply ripple.',
      'Essential for audio crossovers, radio tuning, and instrumentation amplifiers.',
    ],
    disadvantages: [
      'RC filters introduce insertion loss in the passband.',
      'Single-pole filters have gradual roll-off slopes, requiring multi-stage active filters for sharp cutoffs.',
      'Impedance of following stages can load down simple passive filter networks.',
    ],
    table: {
      title: 'RC Filter Types, Component Arrangement and Response',
      headers: ['Filter Type', 'Series Component', 'Shunt (Parallel) Component', 'Frequencies Passed'],
      rows: [
        ['Low-Pass Filter', 'Resistor (R)', 'Capacitor (C) to ground', 'DC up to Cutoff fc'],
        ['High-Pass Filter', 'Capacitor (C)', 'Resistor (R) to ground', 'Frequencies above Cutoff fc'],
        ['Band-Pass Filter', 'LC Series network', 'LC Parallel network', 'Narrow band between f1 and f2'],
        ['Band-Stop (Notch)', 'LC Parallel network', 'LC Series network', 'Rejects specific narrow frequency band'],
      ],
    },
    diagram: {
      title: 'RC Low-Pass Filter Schematic & Frequency Response',
      ascii:
        '   Vin ───[ Resistor R ]──┬─── Vout\n' +
        '                          │\n' +
        '                     [Capacitor C]\n' +
        '                          │\n' +
        '   GND ───────────────────┴─────────',
      description: 'RC low-pass filter circuit showing series resistor and parallel capacitor.',
    },
    workedExamples: [
      {
        problem: 'Calculate the cutoff frequency (fc) of an RC low-pass filter where R = 1.0 kΩ (1,000 Ω) and C = 0.1 µF (0.0000001 F). (Use π ≈ 3.142)',
        steps: [
          'Formula: fc = 1 / (2 × π × R × C)',
          'Substitute: R = 1,000 Ω, C = 10⁻⁷ F',
          'Calculation: fc = 1 / (2 × 3.142 × 1,000 × 0.0000001) = 1 / 0.0006284 ≈ 1,591 Hz (1.59 kHz)'
        ],
        answer: 'Cutoff frequency is approximately **1,591 Hz** (1.59 kHz).'
      },
      {
        problem: 'If an input signal of 10V RMS is applied at the cutoff frequency fc of a low-pass filter, what is the output voltage at the -3dB point?',
        steps: [
          'At the -3dB cutoff frequency, voltage output is 70.7% of input.',
          'Calculation: Vout = 10V × 0.707 = 7.07 V'
        ],
        answer: 'Output voltage at cutoff is **7.07 V**.'
      }
    ],
    keyPoints: [
      'RC low-pass filters pass low frequencies and block high frequencies.',
      'RC high-pass filters pass high frequencies and block DC and low frequencies.',
      'Cutoff frequency fc is the -3dB point where output voltage drops to 70.7% of input.',
      'Cutoff frequency formula is fc = 1 / (2πRC).',
    ],
    topicSummary:
      'Mastering passive RC filters enables engineers to shape frequency spectra, eliminate noise, and process signals accurately.',
    practiceQuestions: [
      { question: 'What is the formula for calculating RC cutoff frequency (fc)?', answer: 'fc = 1 / (2πRC).', explanation: 'Relates resistance and capacitance to frequency.' },
      { question: 'What does the -3dB point represent in filter frequency response?', answer: 'The cutoff frequency where power drops by half and voltage drops to 70.7%.', explanation: 'Standard filter bandwidth limit.' },
      { question: 'How is a low-pass filter constructed using R and C?', answer: 'Resistor in series, capacitor in parallel to ground.', explanation: 'Capacitor shunts high frequencies to ground.' },
      { question: 'What frequencies does a high-pass filter pass unhindered?', answer: 'Frequencies above the cutoff frequency fc.', explanation: 'Blocks DC and low frequencies.' },
      { question: 'What is the roll-off slope of a single-pole RC filter?', answer: '-20 dB per decade.', explanation: 'Standard attenuation rate.' },
      { question: 'What happens to capacitive reactance (Xc) as frequency increases?', answer: 'Reactance decreases (Xc = 1 / 2πfC).', explanation: 'Allows high frequencies to pass through capacitor.' },
    ],
  },
  {
    id: 'sss-basic-elec-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'Second Term',
    order: 7,
    title: 'Thyristors and Power Control',
    summary: 'Silicon Controlled Rectifier (SCR), Triac, Diac, SCR Triggering, Phase Control and Motor Speed/Lighting Dimmer Circuits.',
    readMinutes: 15,
    notes: [],
    introduction:
      'While standard diodes and transistors handle low-to-medium power signals, power electronics rely on thyristors to switch and control massive electrical currents in motor drives, heating controls, and AC power dimmers. The Silicon Controlled Rectifier (SCR) acts as a solid-state latching switch capable of handling hundreds of amperes.',
    definitions: [
      { term: 'Thyristor', meaning: 'A four-layer semiconductor device (PNPN) acting as a bistable solid-state switch.' },
      { term: 'SCR (Silicon Controlled Rectifier)', meaning: 'A unidirectional four-layer thyristor that conducts current from anode to cathode only when triggered at its gate.' },
      { term: 'Triac', meaning: 'A bidirectional thyristor capable of conducting AC current in either direction when triggered.' },
      { term: 'Holding Current (Ih)', meaning: 'The minimum anode current required to keep an SCR latched ON after gate trigger current is removed.' },
      { term: 'Phase Control', meaning: 'A power control method switching an AC waveform ON at a specific phase angle each half-cycle.' },
    ],
    formulas: [
      { label: 'SCR Latching Condition', expression: 'Anode Current (Ia) ≥ Holding Current (Ih)', notes: 'SCR stays latched ON until anode current drops below Ih.' },
      { label: 'RMS Power Control via Triac', expression: 'P_load = V_rms² / R', notes: 'Adjusting conduction angle varies delivered AC load power.' },
    ],
    sections: [
      {
        heading: 'Silicon Controlled Rectifier (SCR) Structure & Latching',
        paragraphs: [
          'An SCR is a four-layer PNPN semiconductor device with three terminals: Anode, Cathode, and Gate. In its normal state, it blocks current in both directions. Applying a brief positive pulse to the Gate triggers the device into rapid conduction from Anode to Cathode.',
          'Once latched ON, removing the gate pulse has no effect; the SCR remains conducting until main Anode current drops below the holding current (Ih) threshold.'
        ]
      },
      {
        heading: 'Triacs, Diacs and AC Phase Control Applications',
        paragraphs: [
          'While SCRs control DC or single-polarity AC, Triacs provide bidirectional AC power control, conducting current in both positive and negative half-cycles when triggered.',
          'Phase control circuits (using a Triac and Diac trigger diode) adjust lamp dimmers and universal motor speed controllers by varying the conduction delay angle every AC half-cycle.'
        ]
      }
    ],
    typesList: [
      { name: 'Silicon Controlled Rectifiers (SCR)', description: 'Unidirectional high-power switching thyristors.', example: 'DC motor speed controls and heavy rectifiers.' },
      { name: 'Triacs', description: 'Bidirectional AC power control switches.', example: 'Household lamp dimmers and AC fan speed regulators.' },
      { name: 'Diacs', description: 'Two-terminal trigger diodes used to fire Triac gates symmetrically.', example: 'Trigger circuits in lamp dimmers.' },
    ],
    characteristics: [
      'SCRs conduct current in one direction only upon receiving a gate trigger pulse.',
      'Once latched ON, SCRs remain conducting until anode current drops below holding current.',
      'Triacs control AC power in both positive and negative half-cycles.',
      'Thyristors handle massive voltage and current ratings compared to standard transistors.',
    ],
    advantages: [
      'Enables high-efficiency solid-state control of heavy AC and DC power loads.',
      'No moving mechanical contacts, eliminating arcing and mechanical wear.',
      'Compact size and low forward voltage drop during conduction.',
    ],
    disadvantages: [
      'Once triggered, gate control is lost until main current drops below holding threshold.',
      'Phase control switching generates high-frequency electromagnetic interference (EMI), requiring suppression filters.',
      'Sensitive to false triggering from voltage transients (dV/dt effects).',
    ],
    table: {
      title: 'Comparison of Thyristor Power Devices',
      headers: ['Thyristor Device', 'Terminals', 'Conduction Direction', 'Primary Application'],
      rows: [
        ['SCR', 'Anode, Cathode, Gate', 'Unidirectional (Anode to Cathode)', 'DC motor drives, heavy rectification'],
        ['Triac', 'Main Terminal 1 & 2, Gate', 'Bidirectional (AC in both directions)', 'AC lamp dimmers, fan speed controllers'],
        ['Diac', 'Anode 1, Anode 2 (2 terminals)', 'Bidirectional trigger switch', 'Triggering Triac gates in phase control'],
        ['GTO (Gate Turn-Off)', 'Anode, Cathode, Gate', 'Unidirectional (Turned OFF via gate)', 'High-power inverters and traction drives'],
      ],
    },
    diagram: {
      title: 'SCR Thyristor Schematic Symbol & Terminals',
      ascii:
        '         Anode (A)\n' +
        '             │\n' +
        '   Gate ──┐  │\n' +
        '          ├──►|─── Cathode (K)\n' +
        '             │',
      description: 'SCR schematic symbol showing Anode, Cathode, and Gate control terminal.',
    },
    workedExamples: [
      {
        problem: 'An SCR has a holding current Ih = 15 mA. If the anode current drops from 50 mA to 10 mA, what happens to the SCR state?',
        steps: [
          'SCR Latching Rule: SCR remains ON only if Anode current ≥ Holding current (Ih).',
          'Current drops to 10 mA, which is below the 15 mA holding threshold.',
          'Result: The SCR unlatches and turns OFF immediately.'
        ],
        answer: 'The SCR turns **OFF** (unlatches) because anode current dropped below the holding threshold.'
      },
      {
        problem: 'Why are Triacs preferred over SCRs for controlling household 230V AC ceiling fan speed?',
        steps: [
          'Household mains supply is Alternating Current (AC) reversing direction 50 times a second.',
          'SCRs only conduct in one direction, requiring two back-to-back devices to handle full AC cycles.',
          'Triacs are bidirectional, conducting AC in both positive and negative half-cycles with a single compact device.'
        ],
        answer: 'Triacs are bidirectional, controlling full AC cycles in both directions natively.'
      }
    ],
    keyPoints: [
      'Thyristors are four-layer semiconductor switches handling heavy power loads.',
      'SCRs conduct unidirectionally when triggered at the gate and latch ON until current drops below holding threshold.',
      'Triacs provide bidirectional AC power control for lamp dimmers and motor speed regulators.',
      'Phase control varies the conduction angle of AC waveforms to regulate delivered load power.',
    ],
    topicSummary:
      'Mastering thyristors and power control allows engineers to regulate heavy electrical machinery and AC power efficiently.',
    practiceQuestions: [
      { question: 'What does SCR stand for?', answer: 'Silicon Controlled Rectifier.', explanation: 'Unidirectional high-power switching thyristor.' },
      { question: 'What happens once an SCR is triggered into conduction by a gate pulse?', answer: 'It latches ON and stays conducting even after the gate pulse is removed.', explanation: 'Maintains conduction until current drops below holding threshold.' },
      { question: 'What is the primary difference between an SCR and a Triac?', answer: 'SCR conducts unidirectionally (DC/one way), while Triac conducts bidirectionally (AC/both ways).', explanation: 'Triac handles full AC cycles.' },
      { question: 'What is holding current (Ih)?', answer: 'The minimum anode current required to keep an SCR latched ON.', explanation: 'Below this, the thyristor turns off.' },
      { question: 'What device is commonly used to trigger Triac gates in lamp dimmers?', answer: 'Diac (trigger diode).', explanation: 'Provides symmetrical breakover triggering.' },
      { question: 'What type of control method do AC lamp dimmers use?', answer: 'Phase control (chopping AC waveform each half-cycle).', explanation: 'Varies conduction angle.' },
    ],
  },
  {
    id: 'sss-basic-elec-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'Second Term',
    order: 8,
    title: 'Sensors, Transducers and Actuators',
    summary: 'Thermocouples, RTDs, LDRs, Piezoelectric Sensors, Relays, Solenoids and Transducer Classification.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Electronic control systems interact with the physical world through sensors, transducers, and actuators. Sensors convert physical quantities (temperature, light, pressure) into electrical signals; transducers translate energy between forms; and actuators convert electrical commands back into physical motion or work.',
    definitions: [
      { term: 'Transducer', meaning: 'A device that converts one form of energy or physical attribute into another (typically electrical).' },
      { term: 'Sensor', meaning: 'A device detecting a physical stimulus and responding with an electrical output signal.' },
      { term: 'Actuator', meaning: 'A component responsible for moving or controlling a mechanism or system using electrical energy.' },
      { term: 'Thermistor', meaning: 'A temperature-sensitive resistor whose resistance changes markedly with temperature variations.' },
      { term: 'LDR (Light Dependent Resistor)', meaning: 'A photoresistor whose resistance decreases as incident light intensity increases.' },
    ],
    formulas: [
      { label: 'Thermistor Resistance Temperature Relationship', expression: 'R(T) = R0 · exp(B · (1/T - 1/T0))', notes: 'Exponential resistance change with absolute temperature T.' },
      { label: 'Relay Coil Power Dissipation', expression: 'P = V² / R_coil', notes: 'Power consumed by relay electromagnetic coil.' },
    ],
    sections: [
      {
        heading: 'Input Sensors: Thermistors, LDRs and Piezoelectric Devices',
        paragraphs: [
          'Sensors monitor environmental parameters. LDRs (Light Dependent Resistors) drop in resistance under bright light, enabling automatic street light controllers. Thermistors provide precise temperature sensing for thermostats and engine management.',
          'Piezoelectric sensors generate electrical charge when subjected to mechanical vibration or pressure, used in knock sensors and acoustic pickups.'
        ]
      },
      {
        heading: 'Output Actuators: Relays, Solenoids and DC Motors',
        paragraphs: [
          'Actuators perform physical work based on electrical commands. Relays use a low-power electromagnet coil to mechanically switch heavy high-voltage contacts, isolating delicate microcontroller pins from mains loads.',
          'Solenoids actuate linear plungers for automatic door locks, valves, and automotive starters, while DC motors convert electrical energy into continuous rotational torque.'
        ]
      }
    ],
    typesList: [
      { name: 'Temperature Sensors', description: 'Thermistors, thermocouples, and RTDs measuring thermal states.', example: 'Digital thermometers and engine coolant sensors.' },
      { name: 'Light Sensors', description: 'LDRs and photodiodes measuring ambient light levels.', example: 'Automatic camera exposure and night lights.' },
      { name: 'Electromagnetic Actuators', description: 'Relays and solenoids switching heavy loads and mechanical valves.', example: 'Automotive starter relays and water valves.' },
    ],
    characteristics: [
      'Sensors convert physical environmental parameters into electrical resistance, voltage, or current.',
      'Relays provide complete electrical isolation between control circuits and heavy load power rails.',
      'NTC thermistors decrease in resistance as temperature rises.',
      'Piezoelectric crystals generate voltage under mechanical stress.',
    ],
    advantages: [
      'Enables automated monitoring and control across industrial and domestic systems.',
      'Relays allow low-power microcontrollers to switch heavy AC/DC power safely.',
      'Solid-state and passive sensors offer high sensitivity and rapid response times.',
    ],
    disadvantages: [
      'Sensors can drift out of calibration over prolonged exposure to harsh environments.',
      'Mechanical relay contacts suffer from wear and pitting over millions of switching cycles.',
      'Transducer signals often require conditioning, amplification, and analog-to-digital conversion.',
    ],
    table: {
      title: 'Common Sensors, Actuators and Their Working Principles',
      headers: ['Device Name', 'Device Type', 'Physical Principle / Operation', 'Typical Application'],
      rows: [
        ['Thermistor (NTC)', 'Sensor', 'Resistance decreases as temperature rises', 'Thermostats, digital fever thermometers'],
        ['LDR (Photoresistor)', 'Sensor', 'Resistance decreases under bright light', 'Automatic street lighting switches'],
        ['Electromagnetic Relay', 'Actuator', 'Electromagnet closes heavy switch contacts', 'Isolating microcontroller from heavy loads'],
        ['Solenoid Valve', 'Actuator', 'Electromagnetic plunger controls fluid flow', 'Washing machine water inlet valves'],
      ],
    },
    diagram: {
      title: 'Microcontroller Controlling Heavy Load via Relay',
      ascii:
        '   MCU Pin (LOW/HIGH) ──► [Transistor Driver] ──► [Relay Coil] ──► [Heavy AC Load]',
      description: 'Microcontroller driving a relay coil safely through a transistor switch.',
    },
    workedExamples: [
      {
        problem: 'A relay coil has a resistance of 100 Ω and operates on a 12 V DC supply. Calculate the coil current and power dissipation.',
        steps: [
          'Coil current I = V / R = 12V / 100 Ω = 0.12 A (120 mA)',
          'Coil power P = V × I = 12V × 0.12A = 1.44 W'
        ],
        answer: 'Coil current is **120 mA** and power dissipation is **1.44 W**.'
      },
      {
        problem: 'Why must an inductive relay coil have a flyback (freewheeling) diode connected across it when driven by a transistor?',
        steps: [
          'When the transistor turns OFF, the relay inductor’s collapsing magnetic field generates a high-voltage back-EMF spike.',
          'This voltage spike can exceed the transistor breakdown rating and destroy it.',
          'A flyback diode safely clamps and dissipates this induced spike harmlessly.'
        ],
        answer: 'To safely clamp and dissipate inductive back-EMF voltage spikes, protecting the switching transistor from destruction.'
      }
    ],
    keyPoints: [
      'Sensors convert physical quantities into electrical signals; actuators convert electrical energy into physical work.',
      'LDRs and thermistors change resistance in response to light and temperature.',
      'Relays use low-power electromagnets to switch heavy electrical loads safely.',
      'Inductive actuator coils require flyback diodes to protect driving transistors from back-EMF spikes.',
    ],
    topicSummary:
      'Understanding sensors, transducers, and actuators enables the design of complete automated electronic control systems.',
    practiceQuestions: [
      { question: 'What is the function of a transducer?', answer: 'To convert one form of energy or physical attribute into another (usually electrical).', explanation: 'Energy conversion device.' },
      { question: 'What happens to the resistance of an NTC thermistor as temperature increases?', answer: 'Resistance decreases.', explanation: 'Negative Temperature Coefficient.' },
      { question: 'Why is a flyback diode connected across a relay coil?', answer: 'To clamp and suppress inductive back-EMF voltage spikes when the coil is switched OFF.', explanation: 'Protects switching transistors.' },
      { question: 'What sensor changes resistance in response to incident light?', answer: 'LDR (Light Dependent Resistor / Photoresistor).', explanation: 'Photoconductive element.' },
      { question: 'What is the primary advantage of using a relay in a circuit?', answer: 'It provides complete electrical isolation between low-power control logic and high-power loads.', explanation: 'Electromagnetic isolation.' },
      { question: 'What physical property does a piezoelectric sensor detect?', answer: 'Mechanical vibration, pressure, or acceleration.', explanation: 'Generates charge under mechanical stress.' },
    ],
  },
];
