import type { ExtraSubjectTopic } from '../../types';

export const ICT_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-ict-t1-s1',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'First Term',
    order: 1,
    title: 'History & Generations of Computers',
    summary:
      'Early mechanical counting aids (Abacus, Pascaline, Babbage Analytical Engine) through the Five Electronic Computer Generations (Vacuum Tubes to AI/ULSI).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Before smartphones fit inside school pockets, a single electronic computer filled an entire hot room, weighed thirty tonnes, and burned out thousands of glowing glass tubes every week! Tracing computing history—from wooden beads on an Abacus and Charles Babbage’s brass gears down to billion-transistor microchips—shows how every leap made machines smaller, cooler, cheaper, and vastly smarter.',
    definitions: [
      { term: 'Abacus', meaning: 'Ancient frame of sliding beads on rods used across Mesopotamia, China, and Africa for fast addition, subtraction, multiplication, and division.' },
      { term: 'Charles Babbage', meaning: '19th-century English mathematician ("Father of the Computer") who designed the Difference Engine and programmable Analytical Engine.' },
      { term: 'Ada Lovelace', meaning: 'First computer programmer in history, who wrote step-by-step Bernoulli number algorithms for Babbage’s Analytical Engine.' },
      { term: 'Vacuum Tube (Thermionic Valve)', meaning: 'Fragile glass electronic switch powering First-Generation computers (ENIAC, UNIVAC); hot, bulky, and power-hungry.' },
      { term: 'Microprocessor (VLSI)', meaning: 'Single silicon chip packing millions to billions of microscopic transistors, launching Fourth-Generation personal computers.' },
    ],
    formulas: [
      { label: 'Evolution Law Across Generations', expression: 'Size Decreases  +  Heat Decreases  +  Cost Drops  ==>  Speed & Memory Skyrocket', notes: 'Moore’s Law observed transistor counts on microchips doubling roughly every two years for decades!' },
      { label: '5-Generation Hardware Chain', expression: '1st Vacuum Tubes -> 2nd Transistors -> 3rd Integrated Circuits (IC) -> 4th Microprocessors (VLSI) -> 5th AI & ULSI/Parallel', notes: 'Wait: Always pair EACH generation with BOTH its hardware technology and a named example!' },
    ],
    sections: [
      {
        heading: 'Pre-Electronic Mechanical Computing Milestones',
        paragraphs: [
          'Long before electricity, humans built physical aids to fight arithmetic mistakes: Napier’s Bones (1617) simplified multiplication, Blaise Pascal’s Pascaline (1642) added numbers via linked gear wheels, and Gottfried Leibniz upgraded gears for multiplication.',
          'In the 1830s, Charles Babbage conceived the Analytical Engine featuring a "Mill" (CPU), "Store" (Memory), and punched-card input/output—establishing the exact logical blueprint still inside modern laptops, while Ada Lovelace proved machines could manipulate symbols beyond raw arithmetic.',
        ],
      },
      {
        heading: 'Five Electronic Computer Generations (1940s to Present)',
        paragraphs: [
          'First Generation (1940s–1956) computers like ENIAC and UNIVAC-1 relied on vacuum tubes, punched cards, and raw machine binary language—requiring massive air-conditioning. Second Generation (1956–1963) replaced glass tubes with solid-state Transistors invented at Bell Labs, introducing magnetic tape and early COBOL/FORTRAN languages.',
          'Third Generation (1964–1971, e.g., IBM System/360) miniaturized transistors onto Integrated Circuits (ICs) with keyboards and monitors. Fourth Generation (1971–present, e.g., Apple II, IBM PC, laptops) squeezed full CPUs onto VLSI Microprocessors. Fifth Generation focuses on ULSI parallel processing, quantum research, voice recognition, and Artificial Intelligence.',
        ],
      },
    ],
    typesList: [
      { name: 'Manual / Mechanical Aids', description: 'Hand-driven beads, slide rules, and geared calculators (Abacus, Pascaline).', example: 'No electricity or stored RAM memory.' },
      { name: 'Electro-Mechanical Computers', description: 'Relays & punched cards (Herman Hollerith’s 1890 census machine, Harvard Mark I).', example: 'Hollerith’s company later grew into IBM.' },
      { name: 'Electronic Stored-Program Generations', description: '1st through 5th electronic architectures running John von Neumann’s stored-program model.', example: 'ENIAC -> IBM 7090 -> IBM 360 -> Modern PC -> AI Cloud.' },
    ],
    characteristics: [
      'Each hardware leap slashed physical footprint while cutting electrical power per operation.',
      'Programming languages evolved from binary 0s/1s to assembly mnemonics to readable high-level English-like syntax.',
      'Storage progressed from punched paper cards to magnetic drums, hard disks, and solid-state SSD flash.',
      'Fifth-generation devices process natural speech, vision, and complex neural patterns.',
    ],
    advantages: [
      'Modern microchips deliver millions of times ENIAC’s speed inside affordable school tablets.',
      'High-level software languages let teenagers build apps without memorizing raw machine binary.',
      'Compact energy-efficient processors run hours on slim rechargeable batteries.',
    ],
    disadvantages: [
      'Rapid silicon obsolescence creates toxic electronic waste (e-waste) when old devices are dumped carelessly.',
      'Early generations failed within hours due to fragile overheating glass valves.',
      'Heavy AI compute clusters still consume enormous data-centre electricity and cooling water.',
    ],
    table: {
      title: 'Five Electronic Computer Generations Compared',
      headers: ['Generation', 'Core Hardware', 'Software / Language', 'Landmark Examples'],
      rows: [
        ['First (1940s–1956)', 'Vacuum Tubes & Magnetic Drums', 'Machine Language (Binary)', 'ENIAC, EDVAC, UNIVAC-1'],
        ['Second (1956–1963)', 'Transistors & Magnetic Core', 'Assembly, FORTRAN, COBOL', 'IBM 7090, CDC 1604'],
        ['Third (1964–1971)', 'Integrated Circuits (ICs)', 'High-Level + Early OS (Time-Sharing)', 'IBM System/360, PDP-8'],
        ['Fourth (1971–Present)', 'VLSI Microprocessors', 'GUI, C, Python, SQL, Office', 'Intel 4004, IBM PC, Apple Mac'],
        ['Fifth (Present–Future)', 'ULSI, Parallel GPUs, AI / Quantum', 'Natural Language & Neural AI', 'AI Clusters, Smart Assistants'],
      ],
    },
    diagram: {
      title: 'Miniaturization Ladder from 1945 to Today',
      ascii: `[1st Gen: Room-Size ENIAC (18,000 Vacuum Tubes)]\n          |\n[2nd Gen: Cabinet Transistor Mainframe]\n          |\n[3rd Gen: Desk IC Minicomputer]\n          |\n[4th Gen: VLSI Desktop/Laptop] --> [5th Gen: Pocket AI Smartphone]`,
      description: 'Shrinking switches from hand-sized glass bulbs to nanometer silicon gates packed roomfuls of logic onto fingernail chips.',
    },
    workedExamples: [
      {
        problem: 'An engineering museum displays a computer using hundreds of tiny silicon ICs, keyboard input, CRT monitor, and running an early operating system. Identify its generation and the two generations immediately before and after it.',
        steps: [
          'Step 1: Integrated Circuits (ICs) combined with keyboards, monitors, and early OS time-sharing are hallmark traits of the THIRD Generation (1964–1971).',
          'Step 2: Immediately before 3rd Gen came 2nd Gen (Transistors); immediately after came 4th Gen (VLSI Microprocessors).',
        ],
        answer: 'Third Generation (Integrated Circuits); preceded by 2nd Gen (Transistors) and followed by 4th Gen (Microprocessors).',
      },
      {
        problem: 'ENIAC (1946) performed roughly 5,000 additions per second while a modest modern 4th/5th-gen laptop executes 5,000,000,000 instructions per second. How many times faster is the laptop?',
        steps: [
          'Step 1: Compute ratio = 5,000,000,000 / 5,000.',
          'Step 2: Divide out 5,000 = 1,000,000 times faster (and fits inside a backpack instead of a 167-m² hall!).',
        ],
        answer: '1,000,000 times (one million times) faster per second.',
      },
    ],
    keyPoints: [
      'Charles Babbage designed the Analytical Engine (blueprint for CPU/memory); Ada Lovelace wrote its first algorithm.',
      '1st Gen used Vacuum Tubes; 2nd Gen used Transistors; 3rd Gen used Integrated Circuits (ICs).',
      '4th Gen introduced VLSI Microprocessors powering desktop PCs, laptops, and smartphones.',
      '5th Gen advances ULSI, parallel processing, natural speech, and Artificial Intelligence.',
      'Each generation drastically shrank size, heat, and cost while multiplying speed and reliability.',
    ],
    topicSummary:
      'Computing evolved from mechanical counting aids through vacuum tubes, transistors, and integrated circuits into today’s ultra-fast microprocessor and AI systems.',
    practiceQuestions: [
      { question: 'Why are Charles Babbage and Ada Lovelace honoured in computing history?', answer: 'Babbage designed the programmable Analytical Engine (with Mill & Store), while Ada Lovelace authored the first published computer algorithm.', explanation: 'Their concepts anticipated modern stored-program CPUs and software.' },
      { question: 'Name the defining electronic component of First, Second, Third, and Fourth Generation computers.', answer: '1st: Vacuum Tubes; 2nd: Transistors; 3rd: Integrated Circuits (ICs); 4th: VLSI Microprocessors.', explanation: 'Silicon miniaturization drove every generational shift.' },
      { question: 'State two disadvantages of First-Generation computers compared with Second-Generation models.', answer: 'Huge room-sized dimensions and excessive heat causing frequent tube burnouts and massive power bills.', explanation: 'Solid-state transistors cut size, cooling needs, and failure rates sharply.' },
      { question: 'What contribution did Herman Hollerith make using punched cards?', answer: 'He built electro-mechanical tabulating machines that processed the 1890 US Census rapidly, founding the forerunner of IBM.', explanation: 'Punched cards standardized automated data input for decades.' },
      { question: 'Give two features characterizing Fifth-Generation computing systems.', answer: 'Artificial Intelligence / natural-language reasoning and massive ULSI parallel processing.', explanation: 'Systems learn patterns and converse in speech rather than rigid commands alone.' },
      { question: 'Calculate how many hours ENIAC (5,000 ops/s) would take to match what a modern chip (10^9 ops/s) finishes in 1 second.', answer: '(1,000,000,000 / 5,000) = 200,000 seconds ≈ 55.56 hours (over 2.3 non-stop days!).', explanation: 'Modern microprocessors condense multi-day 1940s runs into a single second.' },
    ],
  },
  {
    id: 'ng-ict-t1-s2',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'First Term',
    order: 2,
    title: 'Classification of Computers',
    summary:
      'Classifying computers by Type of Data Handled (Analogue, Digital, Hybrid), Physical Size & Power (Supercomputer, Mainframe, Mini, Microcomputer), and Purpose.',
    readMinutes: 16,
    notes: [],
    introduction:
      'A weather forecasting centre tracking Atlantic hurricanes, a bank clearing millions of ATM transfers simultaneously, a hospital ECG heart monitor, and the phone in your hand are ALL computers—yet wildly different inside! Classifying computers by signal type, processing scale, and intended purpose helps engineers and buyers pick the exact tool for each job.',
    definitions: [
      { term: 'Analogue Computer', meaning: 'Machine measuring continuous physical quantities—voltage, temperature, speed, pressure—like a car speedometer or classic mercury thermometer.' },
      { term: 'Digital Computer', meaning: 'Machine processing discrete binary digits (0 and 1) to calculate, store files, and run apps with high exact precision.' },
      { term: 'Hybrid Computer', meaning: 'Combined system pairing analogue sensor input with digital processing/display—like ICU patient monitors or oil-refinery control panels.' },
      { term: 'Supercomputer', meaning: 'Fastest, largest multimillion-dollar multi-processor system performing trillions of calculations per second (FLOPS) for climate, nuclear, or AI simulation.' },
      { term: 'Microcomputer', meaning: 'Single-user personal computer built around a microprocessor chip—desktops, laptops, tablets, and smartphones.' },
    ],
    formulas: [
      { label: 'Three Classification Axes', expression: 'Computers  =  By Signal (Analogue/Digital/Hybrid)  |  By Size (Micro/Mini/Mainframe/Super)  |  By Purpose (General/Special)', notes: 'Wait: Never confuse "Mainframe" (huge multi-user banking/airline servers) with "Supercomputer" (extreme scientific/AI crunching)!' },
      { label: 'Analogue-Digital Bridge', expression: 'Physical World (Continuous)  --ADC Sensor-->  [Digital Binary 0/1 CPU]  --DAC-->  Actuator/Screen', notes: 'ADC = Analogue-to-Digital Converter; DAC = Digital-to-Analogue Converter (e.g., speaker audio!).' },
    ],
    sections: [
      {
        heading: 'Classification by Data Type (Analogue, Digital, Hybrid) and Purpose',
        paragraphs: [
          'Analogue computers handle smooth, unbroken physical signals continuously—great for measuring fuel flow or needle voltmeters, though limited in decimal precision. Digital computers convert text, images, and numbers into exact discrete binary bits (0s and 1s), delivering exact repeatable arithmetic.',
          'Hybrid computers combine the best of both: hospital Intensive Care Units capture continuous analogue heartbeats and convert them digitally onto clear patient screens! By purpose, General-Purpose computers (laptops) switch between essays, music, and coding, whereas Special-Purpose systems (ATM boards, washing-machine timers, traffic controllers) run one dedicated task reliably.',
        ],
      },
      {
        heading: 'Classification by Size and Processing Power',
        paragraphs: [
          'From smallest to mightiest: (1) Microcomputers serve one user at home or school (desktops, laptops, tablets, smartphones); (2) Minicomputers / Mid-range Servers serve medium university labs or 50–500 office terminals; (3) Mainframes handle tens of thousands of simultaneous bank transactions, tax portals, or airline reservations with rock-solid uptime.',
          'At the apex sit Supercomputers—warehouse-scale clusters executing quadrillions of floating-point operations per second (PetaFLOPS/ExaFLOPS) for Nimeth/ECMWF weather models, drug discovery, and aerospace aerodynamics.',
        ],
      },
    ],
    typesList: [
      { name: 'Microcomputers', description: 'Personal microprocessor devices: Desktops, Laptops, Tablets, Smartphones.', example: 'Used for school essays, coding, browsing.' },
      { name: 'Mainframe Computers', description: 'High-throughput enterprise servers handling massive concurrent I/O & banking.', example: 'Core banking & national ID databases.' },
      { name: 'Supercomputers', description: 'Ultra-parallel scientific number-crunchers measured in FLOPS.', example: 'Global weather modelling, genomics, AI training.' },
    ],
    characteristics: [
      'Digital systems work strictly with discrete binary pulses (ON/OFF, 1/0).',
      'Analogue needles move smoothly without stepped digits.',
      'Supercomputers prioritize raw math speed; Mainframes prioritize simultaneous user reliability.',
      'Embedded special-purpose chips hide inside microwaves, ATMs, and smart cars.',
    ],
    advantages: [
      'Microcomputers bring affordable word processing and coding into every classroom.',
      'Mainframes safeguard massive banking transactions continuously 24/7 with backup redundancy.',
      'Hybrid hospital machines pair instant vital-sign sensing with alarm precision.',
    ],
    disadvantages: [
      'Supercomputers and mainframes demand millions of dollars and specialized liquid/air cooling.',
      'Analogue devices lack internal memory to store large files or edit documents.',
      'Special-purpose embedded boards cannot simply install unrelated everyday apps.',
    ],
    table: {
      title: 'Computers Classified by Size & Power',
      headers: ['Class', 'Typical Users', 'Primary Strength', 'Real-World Application'],
      rows: [
        ['Microcomputer', '1 user at a time', 'Low cost, portability, versatility', 'School study, graphic design, office spreadsheets'],
        ['Minicomputer / Midrange Server', '10 to ~500 users', 'Departmental database sharing', 'Hospital records, college lab servers'],
        ['Mainframe', 'Thousands concurrently', 'Massive I/O reliability & uptime', 'Commercial banking, airline ticketing, JAMB/WAEC hubs'],
        ['Supercomputer', 'Specialized research teams', 'Maximum math calculations/sec (FLOPS)', 'Cyclone weather prediction, aerospace & nuclear physics'],
      ],
    },
    diagram: {
      title: 'Three Orthogonal Computer Classification Axes',
      ascii: `         [SIGNAL TYPE]               [SCALE / POWER]              [PURPOSE]\n     Analogue | Digital | Hybrid   Micro < Mini < Mainframe < Super   General vs Special`,
      description: 'Every real-world machine sits along all three axes—e.g., an iPad is Digital + Microcomputer + General-Purpose; a fuel pump meter is Hybrid + Embedded + Special-Purpose.',
    },
    workedExamples: [
      {
        problem: 'Classify (a) an ATM cash dispenser and (b) an automated hospital blood-pressure/ECG monitor across Purpose and Data Type.',
        steps: [
          'Step 1 (ATM): Dedicated strictly to banking dispense/balance tasks -> Special-Purpose; handles exact digital card PINs and currency balances -> Digital.',
          'Step 2 (Hospital ECG/BP Monitor): Built strictly for patient vital monitoring -> Special-Purpose; senses continuous analogue pulse waves then displays digital numeric BPM -> Hybrid.',
        ],
        answer: '(a) ATM: Special-Purpose Digital; (b) ICU ECG Monitor: Special-Purpose Hybrid.',
      },
      {
        problem: 'A major Nigerian bank needs 99.999% reliable processing for 40 million customer ATM/POS withdrawals daily, while NIMET needs to simulate 10-day West African monsoon storm physics. Assign Mainframe vs Supercomputer correctly.',
        steps: [
          'Step 1: Banking involves millions of rapid concurrent database reads/writes requiring unbreakable transaction integrity -> Mainframe.',
          'Step 2: Atmospheric fluid-dynamics forecasting solves trillions of 3D grid differential equations rapidly -> Supercomputer.',
        ],
        answer: 'Bank -> Mainframe; NIMET Storm Simulation -> Supercomputer.',
      },
    ],
    keyPoints: [
      'Computers classify by Data Type (Analogue, Digital, Hybrid), Size (Micro, Mini, Mainframe, Super), and Purpose (General, Special).',
      'Digital computers process discrete binary 0s and 1s with exact memory storage.',
      'Hybrid computers bridge physical analogue measurements with digital readout and alarms.',
      'Mainframes excel at massive concurrent transactions; Supercomputers excel at extreme math speed.',
      'Microcomputers (laptops, tablets, phones) dominate personal and school computing.',
    ],
    topicSummary:
      'Classifying computers by signal type, scale, and purpose clarifies why an ICU sensor, bank mainframe, school laptop, and weather supercomputer each excel at distinct tasks.',
    practiceQuestions: [
      { question: 'Differentiate analogue and digital computers with one example each.', answer: 'Analogue computers measure continuous physical variables (e.g., car speedometer); digital computers process discrete binary 0/1 digits (e.g., laptop).', explanation: 'Digital systems store and compute exact values without continuous gauge drift.' },
      { question: 'Why is an Intensive Care Unit heart monitor classified as a hybrid computer?', answer: 'It senses continuous analogue electrical/pressure body signals and converts them into exact digital numbers and alarms.', explanation: 'Hybrid machines unify sensor responsiveness with digital accuracy.' },
      { question: 'Compare a mainframe computer and a supercomputer by primary workload.', answer: 'Mainframes prioritize massive concurrent database/banking transactions reliably; supercomputers maximize mathematical speed (FLOPS) for simulations.', explanation: 'Different architectures optimize I/O throughput vs raw floating-point arithmetic.' },
      { question: 'Distinguish general-purpose from special-purpose computers.', answer: 'General-purpose systems run diverse installable software (PCs/phones); special-purpose systems execute one hardwired control task (washing-machine/traffic timer).', explanation: 'Versatility trades off against single-purpose cost simplicity.' },
      { question: 'List four sub-types of microcomputers commonly used by students.', answer: 'Desktop PC, laptop/notebook, tablet computer, and smartphone.', explanation: 'All rely on single-chip microprocessors.' },
      { question: 'Which unit converts continuous microphone voice waves into digital binary files inside a laptop?', answer: 'An Analogue-to-Digital Converter (ADC) on the sound hardware.', explanation: 'Speakers reverse the process using a Digital-to-Analogue Converter (DAC).' },
    ],
  },
  {
    id: 'ng-ict-t1-s3',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'First Term',
    order: 3,
    title: 'Hardware: Input, Output & CPU',
    summary:
      'Tangible hardware components, Input devices (keyboard, mouse, scanner, MICR, OCR, biometric), Output devices (monitors, printers, plotters), and CPU internals (ALU, CU, Registers).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Everything you can physically touch, lift, plug in, or dust inside and around a computer system is Hardware! Every smooth keystroke entering text, every split-second arithmetic step inside the silicon brain (CPU), and every crisp result printed on paper follows the classic IPO cycle: Input -> Processing -> Output.',
    definitions: [
      { term: 'Computer Hardware', meaning: 'Physical electronic, mechanical, and magnetic parts of a computer system—from keyboard and monitor down to motherboard and CPU chip.' },
      { term: 'Input Device', meaning: 'Peripheral translating human commands, sound, barcodes, or images into binary signals for the CPU (e.g., keyboard, mouse, scanner, webcam, microphone).' },
      { term: 'Output Device', meaning: 'Peripheral translating processed binary data back into human-readable visuals, printouts, or audio (e.g., LED monitor, inkjet/laser printer, speaker, plotter).' },
      { term: 'CPU (Central Processing Unit)', meaning: 'The microprocessor "brain" inside the system unit fetching, decoding, and executing program instructions via ALU, Control Unit, and Registers.' },
      { term: 'Motherboard', meaning: 'Main printed circuit board connecting CPU, RAM slots, power supply, storage drives, and external ports along copper data buses.' },
    ],
    formulas: [
      { label: 'Three Sub-Units Inside the CPU', expression: 'CPU  =  Control Unit (CU)  +  Arithmetic & Logic Unit (ALU)  +  Registers (Ultra-Fast Cache)', notes: 'Wait: Clock speed in GHz (e.g. 3.2 GHz = 3.2 billion cycles/sec) paces how rapidly the CU coordinates instructions!' },
      { label: 'Fetch-Decode-Execute Cycle', expression: 'Fetch Instruction from RAM  -->  CU Decodes Meaning  -->  ALU Computes  -->  Write Result Back', notes: 'Repeats billions of times per second while your device is powered on!' },
    ],
    sections: [
      {
        heading: 'Inside the Brain: ALU, Control Unit, and Registers',
        paragraphs: [
          'The Control Unit (CU) acts like a traffic police commander—it does NOT calculate sums itself, but fetches instructions from RAM, decodes them, and directs signals between keyboard, memory, ALU, and display.',
          'The Arithmetic and Logic Unit (ALU) performs actual addition, subtraction, multiplication, division, and logical comparisons (>, <, =, AND, OR). Tiny built-in Registers hold the active numbers and instruction address immediately on-chip for zero-wait access.',
        ],
      },
      {
        heading: 'Specialized Input & Output Devices (Softcopy vs Hardcopy)',
        paragraphs: [
          'Beyond keyboards and mice, retail supermarkets use Barcode Readers, JAMB/WAEC marking centres use OMR (Optical Mark Recognition) to grade shaded objective sheets rapidly, and banks use MICR (Magnetic Ink Character Recognition) on cheque bottoms.',
          'Output divides cleanly into Softcopy (temporary display/audio on LED monitors, projectors, speakers) and Hardcopy (permanent paper output via Impact Dot-Matrix printers for multi-copy receipts, quiet high-speed Laser/Inkjet printers, or wide architectural Plotters).',
        ],
      },
    ],
    typesList: [
      { name: 'Automated Scanning Inputs', description: 'OMR (WAEC/JAMB bubble sheets), OCR (editable scanned text), MICR (bank cheques), Barcode/QR scanners.', example: 'Cuts manual typing errors dramatically.' },
      { name: 'Softcopy Output Devices', description: 'Monitors (LCD/LED/OLED), multimedia projectors, speakers, headphones.', example: 'Instant update without wasting paper.' },
      { name: 'Hardcopy Printers & Plotters', description: 'Impact (Dot-Matrix) vs Non-Impact (Inkjet colour photo, Laser high-speed office, Plotter blueprints).', example: 'Laser printers use dry toner powder & heat fuser.' },
    ],
    characteristics: [
      'Touchscreens act as dual Input + Output hardware simultaneously.',
      'ALU executes math and comparisons; CU only directs coordination and timing.',
      'Impact printers strike carbon ribbons noisily (great for multi-ply receipts); Non-impact printers stay quiet.',
      'CPU speed depends on clock rate (GHz), core count, and on-chip cache size.',
    ],
    advantages: [
      'OMR scanners grade tens of thousands of objective exam sheets objectively in minutes.',
      'Laser printers produce smudge-free water-resistant office text very cheaply per page.',
      'Dual-core/octa-core CPUs smoothly multitask video calls alongside spreadsheets.',
    ],
    disadvantages: [
      'Dusty heat and unstable voltage spikes fry unprotected motherboards and power supplies.',
      'Cheap inkjet cartridges dry up if left idle for weeks.',
      'Impact dot-matrix printers cannot print crisp glossy colour photographs.',
    ],
    table: {
      title: 'Impact vs Non-Impact Printers Compared',
      headers: ['Feature', 'Impact (Dot-Matrix)', 'Inkjet (Non-Impact)', 'Laser (Non-Impact)'],
      rows: [
        ['Mechanism', 'Metal pins hammer ink ribbon against paper', 'Nozzles spray liquid ink droplets', 'Laser charges drum; fuser melts dry toner'],
        ['Noise & Speed', 'Loud, relatively slow', 'Quiet, moderate speed', 'Quiet, very fast batch pages'],
        ['Multi-Copy Carbon Forms', 'YES (physical strike prints duplicates)', 'NO', 'NO'],
        ['Best Use Case', 'Bank tellers, warehouse multi-ply invoices', 'Home photos & colour school charts', 'Schools, offices, sharp bulk documents'],
      ],
    },
    diagram: {
      title: 'Von Neumann Hardware Flow Inside a PC',
      ascii: `                 +-----[Control Unit (CU)]-----+\n                 |    (Coordinates Signals)    |\n[INPUT] ---> [PRIMARY MEMORY (RAM)] <---> [ALU + Registers]\n                 |                             \n                 +---> [OUTPUT: Monitor / Printer]\n                 ^---- [SECONDARY STORAGE: SSD / HDD]`,
      description: 'Inputs load into RAM, the CU fetches instructions for the ALU to compute, and results go to Output displays or persistent SSD storage.',
    },
    workedExamples: [
      {
        problem: 'Match the right specialized input/output device to: (a) grading 1.8 million shaded JAMB/WAEC objective sheets; (b) printing crisp 200-page textbook handouts quickly; (c) printing A1 architectural building plans.',
        steps: [
          '(a) Shaded pencil/ink bubbles on standard forms -> OMR (Optical Mark Recognition) scanner.',
          '(b) High-speed crisp monochrome batch text -> Laser Printer.',
          '(c) Oversized wide engineering blueprints -> Plotter.',
        ],
        answer: '(a) OMR Scanner; (b) Laser Printer; (c) Plotter.',
      },
      {
        problem: 'A spreadsheet executes TOTAL = PRICE * QTY where PRICE = 250 and QTY = 12. Identify what the Control Unit does vs what the ALU and Registers do.',
        steps: [
          'Step 1 (Control Unit): Fetches the multiplication instruction from RAM and commands values 250 and 12 into CPU registers.',
          'Step 2 (Registers): Hold operands 250 and 12 and receive temporary product.',
          'Step 3 (ALU): Computes 250 × 12 = 3000.',
        ],
        answer: 'CU fetches/directs, Registers temporarily hold 250/12/3000, and ALU executes the multiplication 3000.',
      },
    ],
    keyPoints: [
      'Hardware covers all tangible components divided into Input, CPU, Memory/Storage, and Output.',
      'CPU comprises the Control Unit (director), ALU (math & logic worker), and Registers (high-speed local holders).',
      'Specialized inputs like OMR, OCR, MICR, and barcode scanners cut typing delays.',
      'Softcopy (monitors/projectors) is temporary; hardcopy (printers/plotters) is permanent on paper.',
      'A UPS (Uninterruptible Power Supply) and surge protector shield sensitive motherboards from grid spikes.',
    ],
    topicSummary:
      'Input devices capture real-world data, the CPU (CU + ALU + Registers) processes binary instructions at billions of cycles per second, and output peripherals present useful softcopy or hardcopy results.',
    practiceQuestions: [
      { question: 'Name the three functional sub-units of a CPU and state one duty of each.', answer: 'Control Unit (fetches/decodes instructions & directs signals), ALU (performs math & logic comparisons), and Registers (ultra-fast temporary on-chip data holders).', explanation: 'Together they execute the Fetch-Decode-Execute cycle continuously.' },
      { question: 'Distinguish softcopy output from hardcopy output with two examples each.', answer: 'Softcopy is non-permanent electronic display/audio (monitor, projector); hardcopy is permanent printed output (laser printer, plotter).', explanation: 'Softcopy saves paper during editing; hardcopy provides signed records.' },
      { question: 'Explain the specific difference between OMR, OCR, and MICR.', answer: 'OMR detects shaded pencil marks (exam forms); OCR reads printed text into editable characters; MICR decodes magnetized cheque numbers.', explanation: 'Each targets a distinct high-volume real-world form.' },
      { question: 'Why do supermarkets still use dot-matrix or thermal printers instead of laser printers at cashier tills?', answer: 'Thermal/dot-matrix printers handle narrow continuous roll receipts and carbon duplicate slips cheaply and reliably.', explanation: 'Impact printers specifically handle multi-ply carbon invoices.' },
      { question: 'Give two examples of dual Input/Output hardware devices.', answer: 'Touchscreen displays and interactive smartboards (or USB flash drives / network modems as I/O interfaces).', explanation: 'A smartphone touchscreen displays visuals while sensing finger taps simultaneously.' },
      { question: 'State one practical hardware step protecting a school desktop computer against Nigerian power surges.', answer: 'Connect the CPU and monitor through a quality voltage stabilizer and battery UPS.', explanation: 'Prevents sudden blackouts from frying motherboards or corrupting open files.' },
    ],
  },
  {
    id: 'ng-ict-t1-s4',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'First Term',
    order: 4,
    title: 'Primary vs Secondary Storage',
    summary:
      'Volatile RAM vs non-volatile ROM firmware, CPU cache, magnetic HDDs, flash SSDs, USB drives, optical CD/DVD discs, and cloud backup hierarchy.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Have you ever lost two hours of unsaved essay typing when NEPA took the light—yet your downloaded music files stayed completely safe after rebooting? That everyday shock reveals the fundamental divide between fast, volatile Primary Memory (RAM) working beside the CPU and permanent, non-volatile Secondary Storage (SSD/HDD) guarding files when power drops.',
    definitions: [
      { term: 'Primary Memory (Main Memory)', meaning: 'Internal fast semiconductor chips accessed directly by the CPU—primarily RAM (workspace) and ROM (boot instructions).' },
      { term: 'RAM (Random Access Memory)', meaning: 'Volatile read/write working memory holding active operating system and open apps; clears completely once electrical power shuts off.' },
      { term: 'ROM (Read-Only Memory)', meaning: 'Non-volatile permanent chip storing startup BIOS/UEFI firmware needed to test hardware and load the OS on boot.' },
      { term: 'Secondary Storage', meaning: 'Non-volatile permanent mass storage (SSD, HDD, USB flash, SD card, DVD) keeping documents, photos, and software safely across power-offs.' },
      { term: 'Volatility', meaning: 'Property whereby memory loses all stored binary contents instantaneously the moment electrical power is interrupted.' },
    ],
    formulas: [
      { label: 'Storage Speed & Cost Pyramid', expression: 'Registers (Fastest/Smallest) -> Cache -> RAM -> NVMe SSD -> Mechanical HDD -> Optical/Tape (Slowest/Cheapest per GB)', notes: 'Wait: Moving UP increases speed & cost per gigabyte; moving DOWN increases storage capacity & permanence!' },
      { label: '3-2-1 Backup Rule', expression: '3 Copies of Data  across  2 Different Media Types (e.g. Laptop SSD + External USB)  +  1 Off-Site/Cloud Copy', notes: 'Never keep your sole copy of an important thesis or business ledger on one fragile flash drive!' },
    ],
    sections: [
      {
        heading: 'RAM, ROM, and Cache Inside Primary Memory',
        paragraphs: [
          'Think of RAM like a carpenter’s workbench: the wider your RAM (e.g., 8 GB or 16 GB instead of 2 GB), the more apps, browser tabs, and graphics you spread open simultaneously without lagging. Yet when lights go out, anything left unsaved on the workbench disappears because RAM is volatile.',
          'ROM works like the carpenter’s permanent wall plaque: factory-written BIOS/UEFI code wakes up first when you press Power, runs POST (Power-On Self Test) on keyboard and RAM, and points the CPU toward the Operating System on secondary storage. Tiny SRAM Cache sits right inside the CPU to bridge RAM speed gaps.',
        ],
      },
      {
        heading: 'Magnetic, Optical, Solid-State, and Cloud Secondary Media',
        paragraphs: [
          'Hard Disk Drives (HDDs) record binary bits magnetically onto spinning metal platters with moving read/write arms—offering huge multi-terabyte capacity cheaply, though vulnerable to drop shocks. Solid-State Drives (SSDs) and USB Flash drives use zero moving parts (NAND flash chips), booting laptops in 10 seconds silently.',
          'Optical discs (CD ~700 MB, DVD ~4.7 GB, Blu-ray ~25+ GB) read microscopic laser pits for software/media archives, while Cloud Storage saves encrypted backups on remote internet servers.',
        ],
      },
    ],
    typesList: [
      { name: 'Magnetic Storage', description: 'Internal/External HDDs & archival magnetic tape.', example: '1 TB – 10 TB high-capacity archive at low cost per GB.' },
      { name: 'Solid-State Flash Storage', description: 'NVMe/SATA SSDs, SD memory cards, USB pen drives.', example: 'Fast, shock-resistant, silent, no spinning platters.' },
      { name: 'Optical Storage', description: 'CD-ROM/CD-RW, DVD-R, Blu-ray discs read via laser beam.', example: 'Good read-only distribution; scratches easily.' },
    ],
    characteristics: [
      'RAM is volatile (loses data on power-off); ROM and Secondary Storage are non-volatile.',
      'CPU directly accesses Registers, Cache, and RAM; Secondary files must load INTO RAM before running.',
      'SSDs run roughly 5× to 30× faster than mechanical HDDs with better drop resistance.',
      'ROM variants include PROM, EPROM (UV-erasable), and EEPROM/Flash (used for modern BIOS updates).',
    ],
    advantages: [
      'High RAM allows smooth multitasking across heavy browsers and video/photo editors.',
      'SSDs eliminate mechanical head crashes inside bumped school backpacks.',
      'USB flash and Cloud backups protect thesis/WAEC projects against laptop theft or fire.',
    ],
    disadvantages: [
      'Power cuts erase unsaved work sitting exclusively in volatile RAM.',
      'Cheap counterfeit USB drives corrupt files unexpectedly.',
      'Mechanical HDD platters fail physically if laptops drop while powered on.',
    ],
    table: {
      title: 'Primary Memory (RAM & ROM) vs Secondary Storage',
      headers: ['Property', 'RAM (Primary)', 'ROM (Primary)', 'SSD / HDD (Secondary)'],
      rows: [
        ['Volatility', 'Volatile (erases on off)', 'Non-Volatile (permanent)', 'Non-Volatile (permanent)'],
        ['Access Speed', 'Ultra-fast (nanoseconds)', 'Fast (read startup)', 'Slower than RAM (milliseconds/µs)'],
        ['Read / Write', 'Read & Write freely', 'Mainly Read-Only (BIOS)', 'Read & Write freely'],
        ['Typical Size', '4 GB – 64 GB', 'Few Megabytes (MB)', '256 GB – 8 TB+'],
        ['Main Role', 'Active workspace for running apps', 'Startup firmware (POST/Boot)', 'Long-term OS, apps & user files'],
      ],
    },
    diagram: {
      title: 'Computer Memory Hierarchy Pyramid',
      ascii: `           /\\          CPU Registers (Bytes, Sub-nanosecond)\n          /__\\         L1/L2/L3 Cache (MB, Fast SRAM)\n         /____\\        Primary RAM (8-32 GB, Volatile)\n        /______\\       Flash SSD / HDD (256 GB - 4 TB, Permanent)\n       /________\\      Optical / Cloud Archive (Unlimited Backup)`,
      description: 'As you descend the pyramid, speed per bit decreases while storage volume and cost-efficiency rise sharply.',
    },
    workedExamples: [
      {
        problem: 'Bola typed 4 pages in MS Word without pressing Ctrl+S. NEPA cut power, and upon reboot MS Word showed only 1 blank page—even though her saved song folder remained intact. Explain clearly using RAM vs Secondary Storage.',
        steps: [
          'Step 1: While typing, MS Word held the newly typed pages inside fast, VOLATILE RAM.',
          'Step 2: Because she did not click Save (Ctrl+S), those bytes were never written to her NON-VOLATILE SSD/HDD.',
          'Step 3: Her earlier MP3 songs were already written onto permanent secondary storage, so blackouts cannot erase them.',
        ],
        answer: 'Unsaved typing stayed solely in volatile RAM and vanished at blackout; previously saved songs survived safely on non-volatile secondary storage.',
      },
      {
        problem: 'A school principal can afford only 512 GB SSDs vs 1 TB mechanical HDDs for student laptops carried daily in backpacks. Which protects against shock damage and boosts boot speed?',
        steps: [
          'Step 1: Student laptops carried daily experience drops and bumps—spinning HDD magnetic platters risk instant head crashes.',
          'Step 2: Solid-State Drives (SSDs) contain no moving mechanical parts and boot Windows/Linux several times faster.',
        ],
        answer: 'Choose the 512 GB SSD for durability against drops, silent low power, and rapid boot speed.',
      },
    ],
    keyPoints: [
      'Primary Memory includes volatile RAM (active workspace) and non-volatile ROM (boot BIOS).',
      'Secondary Storage (SSD, HDD, USB, SD, Optical) holds OS, programs, and files permanently.',
      'CPU runs programs only after loading them from slow Secondary Storage into fast RAM.',
      'SSDs outperform mechanical HDDs in speed, shock toughness, and battery efficiency.',
      'Always press Ctrl+S frequently and keep redundant external/cloud backups.',
    ],
    topicSummary:
      'Understanding the speed-volatility trade-off between Primary Memory (RAM/ROM) and Secondary Storage (SSD/HDD/Optical) explains how computers run software smoothly while keeping files safe forever.',
    practiceQuestions: [
      { question: 'Differentiate RAM from ROM across volatility, capacity, and primary function.', answer: 'RAM is large (GBs), volatile read/write active workspace; ROM is tiny (MBs), non-volatile read-only memory holding boot firmware.', explanation: 'RAM clears at shutdown; ROM keeps BIOS startup instructions ready.' },
      { question: 'Why cannot a computer rely ONLY on RAM without an SSD or HDD?', answer: 'RAM loses everything upon power-off and costs far too much per gigabyte to hold terabytes of permanent files.', explanation: 'Non-volatile secondary storage preserves files across reboots cheaply.' },
      { question: 'Explain why SSDs are generally superior to mechanical HDDs inside student laptops.', answer: 'SSDs have zero moving parts (resisting drops/bumps), consume less battery, and boot/load apps dramatically faster.', explanation: 'Mechanical platters scratch if jarred while spinning.' },
      { question: 'What happens during the Power-On Self Test (POST) stored inside ROM?', answer: 'ROM firmware checks that CPU, RAM, keyboard, and storage respond cleanly before loading the Operating System.', explanation: 'If RAM is missing, POST emits error beeps.' },
      { question: 'Name one magnetic, one optical, and one solid-state secondary storage medium.', answer: 'Magnetic: Hard Disk Drive (HDD); Optical: DVD-R / CD; Solid-State: USB Flash Drive / NVMe SSD.', explanation: 'Each stores binary 0s and 1s using distinct physical principles.' },
      { question: 'State the 3-2-1 backup principle for safeguarding vital school projects.', answer: 'Maintain 3 copies across 2 different storage types with at least 1 remote/off-site or cloud copy.', explanation: 'Protects data against accidental deletion, theft, and hardware failure simultaneously.' },
    ],
  },
  {
    id: 'ng-ict-t1-s5',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'First Term',
    order: 5,
    title: 'Software: System vs Application',
    summary:
      'Intangible software vs hardware, System Software (Operating Systems, Utility programs, Device Drivers, Translators) vs General & Bespoke Application Software.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Without software, the world’s costliest microprocessor is nothing more than an expensive silicon paperweight! Software supplies the invisible instructions transforming blank metal and silicon circuits into smart tools that write letters, balance payrolls, edit music, or control hospital scanners—cleanly organized into foundational System Software and user-facing Application Software.',
    definitions: [
      { term: 'Computer Software', meaning: 'Intangible set of coded instructions, programs, and associated documentation telling computer hardware exactly what tasks to perform.' },
      { term: 'System Software', meaning: 'Low-level programs managing hardware resources, running peripheral drivers, maintaining disks, and hosting application platforms (OS, Utilities, Translators).' },
      { term: 'Operating System (OS)', meaning: 'Core system software bridging hardware and user—managing CPU scheduling, RAM allocation, file systems, and UI (e.g., Windows, Linux, Android, macOS).' },
      { term: 'Application Software', meaning: 'Programs built directly for human end-user productivity, creativity, or enterprise work (Word processors, Spreadsheets, Browsers, School Portals).' },
      { term: 'Device Driver', meaning: 'Small translator program enabling the Operating System to communicate cleanly with a specific printer, graphics card, or Wi-Fi adapter.' },
    ],
    formulas: [
      { label: 'Layered Computing Stack', expression: 'Human User  <-->  Application Software  <-->  Operating System & Drivers  <-->  Physical Hardware', notes: 'Wait: Application programs NEVER talk directly to raw hardware on modern PCs; the OS arbitrates safety and fairness!' },
      { label: '3 Language Translators', expression: 'Assembler (Assembly -> Machine)  |  Compiler (Whole Program -> Machine)  |  Interpreter (Line-by-Line Execution)', notes: 'Compilers catch whole-file syntax errors and run fastest afterward; Interpreters (like Python) test line by line!' },
    ],
    sections: [
      {
        heading: 'Four Pillars of System Software',
        paragraphs: [
          'System Software works quietly behind the curtain across four specialized categories: (1) Operating Systems (Windows 11, Ubuntu Linux, Android, iOS) orchestrating memory and apps; (2) Device Drivers pairing printers, sound chips, and webcams with the OS; (3) Language Translators (Compilers, Interpreters, Assemblers) converting human-written code into 0/1 CPU instructions; and (4) Utility Software.',
          'Utility software keeps your PC healthy: Antivirus scanners block malware, Disk Cleanup / Defragmenters tidy storage, File Compression tools (ZIP/RAR) shrink email attachments, and Backup utilities safeguard folders.',
        ],
      },
      {
        heading: 'Off-the-Shelf vs Bespoke Application Software & Licensing',
        paragraphs: [
          'Application software splits into Off-the-Shelf packages (ready-made mass tools like MS Word, Excel, CorelDRAW, Chrome) and Custom / Bespoke software coded specifically for one institution (e.g., a Nigerian university’s bespoke biometric exam-result portal).',
          'Know software distribution models: Proprietary commercial software (sold via paid license, closed source), Open-Source software (free legal source code modifiable by anyone, like Linux, LibreOffice, Python), and Freeware/Shareware.',
        ],
      },
    ],
    typesList: [
      { name: 'System Software', description: 'Operating Systems, Device Drivers, Compilers/Interpreters, and Antivirus/Backup Utilities.', example: 'Windows, Linux, macOS, WinRAR, GCC.' },
      { name: 'General-Purpose Apps', description: 'Off-the-shelf horizontal suites serving students, banks, and offices.', example: 'MS Word, Excel, Google Chrome, VLC.' },
      { name: 'Bespoke / Special Apps', description: 'Custom software engineered specifically for one company or hospital workflow.', example: 'Custom school fee & result portal.' },
    ],
    characteristics: [
      'Hardware cannot perform meaningful tasks without an Operating System booting it.',
      'Compilers translate an entire source program into standalone fast machine executable (.exe) once.',
      'Interpreters translate and execute source lines one by one, easing student debugging.',
      'Open-source software grants freedom to inspect, fix, and redistribute source code.',
    ],
    advantages: [
      'Off-the-shelf software is cheap, widely documented, and ready to install in minutes.',
      'Open-source suites (Linux, LibreOffice) save Nigerian schools millions in licensing fees.',
      'Bespoke software fits an organization’s unique tax/grading rules precisely.',
    ],
    disadvantages: [
      'Bespoke software takes months to build and costs far more upfront than off-the-shelf tools.',
      'Pirated cracked software frequently injects hidden ransomware and keyloggers.',
      'Incompatible OS drivers prevent old printers from working smoothly after major updates.',
    ],
    table: {
      title: 'Compiler vs Interpreter Compared',
      headers: ['Feature', 'Compiler (e.g., C / C++)', 'Interpreter (e.g., Python)'],
      rows: [
        ['Translation Method', 'Translates entire program at once before execution', 'Translates & executes one statement line at a time'],
        ['Execution Speed', 'Very fast standalone binary after compilation', 'Slower during run due to live translation'],
        ['Error Reporting', 'Lists all syntax errors together after full scan', 'Stops immediately at first syntax error encountered'],
        ['Memory / Output', 'Produces separate machine-code executable file', 'Needs interpreter present every time program runs'],
      ],
    },
    diagram: {
      title: 'Hardware-to-User Software Onion Model',
      ascii: `  +-----------------------------------------+\n  |  USER (Student, Accountant, Designer)   |\n  |   +---------------------------------+   |\n  |   | APPLICATIONS (Word, Excel, Web) |   |\n  |   |   +-------------------------+   |   |\n  |   |   | SYSTEM (OS + Utilities) |   |   |\n  |   |   |   +-----------------+   |   |   |\n  |   |   |   | HARDWARE (CPU)  |   |   |   |\n  +-----------------------------------------+`,
      description: 'System software shields applications from raw hardware wiring while letting users focus cleanly on productive tasks.',
    },
    workedExamples: [
      {
        problem: 'Classify each item strictly as OS, Utility, Translator, or Application: (a) Ubuntu Linux, (b) LibreOffice Calc spreadsheet, (c) Windows Defender Antivirus, (d) Python Interpreter.',
        steps: [
          '(a) Ubuntu Linux -> Operating System (System Software managing CPU/files/UI).',
          '(b) LibreOffice Calc -> Application Software (spreadsheet productivity tool).',
          '(c) Windows Defender Antivirus -> Utility Software (System security maintenance).',
          '(d) Python Interpreter -> Language Translator (System Software converting code line by line).',
        ],
        answer: '(a) OS; (b) Application; (c) Utility; (d) Language Translator.',
      },
      {
        problem: 'A newly opened secondary school needs (1) an app to type weekly notices and (2) an online portal matching their unique 3-term continuous assessment weighting and house points. Advise clearly.',
        steps: [
          'Step 1: Typing notices is standard everywhere—buying or using free off-the-shelf MS Word / LibreOffice Writer avoids costly custom coding.',
          'Step 2: Unique school grading weights and house badges match Custom/Bespoke software (or configurable school SaaS).',
        ],
        answer: 'Use Off-the-Shelf word processor for notices; use Bespoke software tailored for unique grading & house rules.',
      },
    ],
    keyPoints: [
      'Software supplies intangible coded instructions bringing physical hardware to life.',
      'System Software comprises Operating Systems, Device Drivers, Utilities, and Language Translators.',
      'Application Software performs user tasks—either Off-the-Shelf (mass market) or Bespoke (custom).',
      'Compilers translate whole files before running; Interpreters translate line by line.',
      'Prefer licensed or legal Open-Source software rather than virus-laden pirated cracks.',
    ],
    topicSummary:
      'System software (OS, drivers, utilities, translators) operates and protects hardware underneath so off-the-shelf and bespoke application programs serve users reliably.',
    practiceQuestions: [
      { question: 'Define software and explain the core difference between system and application software.', answer: 'Software is coded computer instructions; system software manages hardware and runs the machine, while application software solves user tasks like typing or accounting.', explanation: 'System software provides the platform on which apps run.' },
      { question: 'List four duties performed by an Operating System.', answer: 'Memory (RAM) management, CPU process scheduling, file/folder organization, and hardware/user interface management.', explanation: 'Without an OS, applications cannot safely share CPU or disk.' },
      { question: 'Distinguish off-the-shelf software from bespoke software with examples.', answer: 'Off-the-shelf is mass-produced ready software (MS Excel); bespoke is custom-coded for one organization (custom hospital/university portal).', explanation: 'Bespoke gives exact fit at higher cost and build time.' },
      { question: 'Give two differences between a compiler and an interpreter.', answer: 'Compilers translate whole programs into standalone machine executables for fast runs; interpreters execute line by line, halting immediately at errors.', explanation: 'C uses compilers; Python typically uses an interpreter.' },
      { question: 'Name three examples of utility software and state each role.', answer: 'Antivirus (blocks malware), File Compression/ZIP (shrinks storage/attachments), and Backup utility (saves duplicate recovery copies).', explanation: 'Utilities keep hardware clean, fast, and safe.' },
      { question: 'Why is a device driver needed after plugging in a new laser printer?', answer: 'It translates generic OS print commands into the exact hardware control codes understood by that specific printer model.', explanation: 'No matching driver means the OS cannot drive the printer properly.' },
    ],
  },
  {
    id: 'ng-ict-t1-s6',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'First Term',
    order: 6,
    title: 'Number Systems & Binary Intro',
    summary:
      'Decimal (Base 10), Binary (Base 2), Octal (Base 8), and Hexadecimal (Base 16) representations, plus step-by-step Base 10 <-> Base 2 <-> Base 16 conversions and binary addition.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Deep inside every processor, silicon switches only know two clean physical electrical states: LOW voltage (0) and HIGH voltage (1)—never 2 through 9! Yet on screen you see rich Naira budgets, RGB colours, and essays because ICT engineers master Base 2 (Binary), compact Base 8 (Octal), and Base 16 (Hexadecimal) translations behind the scenes.',
    definitions: [
      { term: 'Decimal (Base 10)', meaning: 'Everyday human counting system using ten digits 0–9 with place-value weights 1, 10, 100, 1000 (powers of 10).' },
      { term: 'Binary (Base 2)', meaning: 'Fundamental computer language using only two bits (0 and 1) with place-value weights 1, 2, 4, 8, 16, 32, 64, 128.' },
      { term: 'Octal (Base 8)', meaning: 'Shorthand base using digits 0–7 where each octal digit cleanly compacts exactly 3 binary bits.' },
      { term: 'Hexadecimal (Base 16)', meaning: 'Compact programmer/colour base using digits 0–9 plus letters A(10), B(11), C(12), D(13), E(14), F(15), representing 4 bits (one nibble) per digit.' },
      { term: 'ASCII / Unicode', meaning: 'Standardized numeric encoding tables mapping human keyboard letters and emojis into binary codes (e.g., capital "A" = 65 = 01000001).' },
    ],
    formulas: [
      { label: '8-Bit Binary Place Weights', expression: '128   64   32   16   8   4   2   1    (2^7 down to 2^0)', notes: 'Wait: Max unsigned 8-bit integer = 11111111_2 = 255 (= 2^8 - 1), yielding 256 possible states (0..255)!' },
      { label: 'Hexadecimal Letter Values', expression: 'A = 10  |  B = 11  |  C = 12  |  D = 13  |  E = 14  |  F = 15', notes: '4 binary bits = 1 hex digit; 8 bits (1 byte) = 2 hex digits (e.g. FF_16 = 255_10)!' },
    ],
    sections: [
      {
        heading: 'Converting Decimal <-> Binary Fluently',
        paragraphs: [
          'To convert a Decimal number to Binary, divide repeatedly by 2 and record every remainder (0 or 1), then read the remainders upward from bottom (Most Significant Bit) to top (Least Significant Bit). Alternatively, subtract descending powers of 2 (128, 64, 32, 16, 8, 4, 2, 1) putting 1 wherever a weight fits.',
          'To convert Binary back to Decimal, multiply each 1-bit by its power-of-2 column weight and sum them up! For instance, 10110_2 = 16 + 0 + 4 + 2 + 0 = 22_10.',
        ],
      },
      {
        heading: 'Why Programmers Love Hexadecimal & Binary Arithmetic',
        paragraphs: [
          'Reading 32 long binary bits like 1111111100001101 causes eye strain—so Hexadecimal packs every 4-bit nibble into one crisp character (FF0D). Web designers use #008751 (Green) for Nigeria’s flag RGB hex code, and memory addresses display cleanly in hex.',
          'Binary addition follows four effortless rules: 0 + 0 = 0; 0 + 1 = 1; 1 + 0 = 1; 1 + 1 = 10 (write 0, carry 1); and 1 + 1 + 1 = 11 (write 1, carry 1).',
        ],
      },
    ],
    typesList: [
      { name: 'Base 2 (Binary)', description: 'Hardware transistor ON/OFF representation (0, 1).', example: '13_10 = 1101_2' },
      { name: 'Base 8 (Octal)', description: '3-bit grouping shorthand (0–7), e.g., Unix file permissions (chmod 755).', example: '111 101_2 = 75_8' },
      { name: 'Base 16 (Hexadecimal)', description: '4-bit grouping shorthand (0–9, A–F) for RAM & web RGB colours.', example: '1111 1010_2 = FA_16' },
    ],
    characteristics: [
      'A base-B system uses strictly digits 0 up to (B - 1).',
      'Rightmost digit is the Least Significant Bit (LSB); leftmost is the Most Significant Bit (MSB).',
      'Even numbers in binary always end in 0; odd numbers always end in 1.',
      'Doubling any binary number simply appends one 0 on the right (left bit-shift).',
    ],
    advantages: [
      'Two voltage levels (0/1) make electronic chips ultra-reliable even with slight electrical noise.',
      'Hexadecimal compresses binary RAM addresses and MAC IDs cleanly by 4×.',
      'ASCII/Unicode allow universal English, Yoruba, Hausa, Igbo, and symbol exchange globally.',
    ],
    disadvantages: [
      'Raw binary strings grow inconveniently long for humans to read without hex compression.',
      'Fixed-width arithmetic overflows if sums exceed available bit capacity.',
      'Decimal fractions like 0.1 cannot terminate cleanly in finite binary floating-point!',
    ],
    table: {
      title: 'Decimal, Binary (4-Bit), and Hexadecimal Equivalence Table',
      headers: ['Decimal (10)', 'Binary (2)', 'Hex (16)', 'Decimal (10)', 'Binary (2)', 'Hex (16)'],
      rows: [
        ['0', '0000', '0', '8', '1000', '8'],
        ['5', '0101', '5', '10', '1010', 'A'],
        ['7', '0111', '7', '12', '1100', 'C'],
        ['9', '1001', '9', '15', '1111', 'F'],
      ],
    },
    diagram: {
      title: 'Repeated Division by 2 Method (Example: 43_10 -> Binary)',
      ascii: `2 | 43\n2 | 21  rem 1  (LSB)\n2 | 10  rem 1\n2 |  5  rem 0\n2 |  2  rem 1\n2 |  1  rem 0\n     0  rem 1  (MSB)   Read UPWARDS ==>  101011_2\nCheck: 32 + 0 + 8 + 0 + 2 + 1 = 43!`,
      description: 'Dividing repeatedly by 2 and reading remainders bottom-to-top guarantees exact Base-10 to Base-2 conversion.',
    },
    workedExamples: [
      {
        problem: 'Convert decimal 181 into (a) 8-bit Binary and (b) Hexadecimal.',
        steps: [
          'Step 1 (Powers of 2 check): 128 + 32 + 16 + 4 + 1 = 181 (64=0, 8=0, 2=0).',
          'Step 2 (Write 8 bits): 10110101_2.',
          'Step 3 (Group into 4-bit nibbles for Hex): 1011 | 0101.',
          'Step 4 (Evaluate nibbles): 1011_2 = 8+2+1 = 11 = B; 0101_2 = 4+1 = 5.',
        ],
        answer: '(a) 10110101_2; (b) B5_16.',
      },
      {
        problem: 'Add binary numbers 10110_2 + 01111_2 and verify your answer in Decimal.',
        steps: [
          'Bit 0 (1s): 0 + 1 = 1 (carry 0).',
          'Bit 1 (2s): 1 + 1 = 10 -> write 0, carry 1.',
          'Bit 2 (4s): 1 + 1 + carry 1 = 11 -> write 1, carry 1.',
          'Bit 3 (8s): 0 + 1 + carry 1 = 10 -> write 0, carry 1.',
          'Bit 4 (16s): 1 + 0 + carry 1 = 10 -> write 0, carry 1 into 32s column -> 100101_2.',
          'Decimal Check: 22 + 15 = 37; 32 + 4 + 1 = 37!',
        ],
        answer: '100101_2 (= 37_10).',
      },
    ],
    keyPoints: [
      'Computers execute strictly in Base 2 (Binary: 0 and 1) matching electronic OFF/ON voltages.',
      'Repeated division by 2 (reading remainders upward) converts Decimal to Binary cleanly.',
      'Hexadecimal (0–9, A–F) encodes 4 binary bits per digit, making memory addresses and colours compact.',
      'Binary 1 + 1 equals 10_2 (write 0, carry 1); 1 + 1 + 1 equals 11_2 (write 1, carry 1).',
      'ASCII and Unicode map keyboard letters and characters into standardized numeric bit patterns.',
    ],
    topicSummary:
      'Mastering Base 10, Base 2 (Binary), Base 8 (Octal), and Base 16 (Hexadecimal) reveals how digital silicon represents numbers, text, and colours with rock-solid accuracy.',
    practiceQuestions: [
      { question: 'Convert decimal 75 into binary and hexadecimal.', answer: '75_10 = 64 + 8 + 2 + 1 = 01001011_2 = 4B_16.', explanation: 'Grouping 0100 and 1011 yields 4 and 11 (B).' },
      { question: 'Convert binary 1101101_2 into decimal.', answer: '64 + 32 + 0 + 8 + 4 + 0 + 1 = 109_10.', explanation: 'Multiply each 1-bit by its power of 2.' },
      { question: 'Why do computer engineers use binary instead of base-10 inside microchips?', answer: 'Two distinct voltage states (ON/OFF) tolerate electrical noise cleanly and simplify logic-gate circuits compared with ten fragile voltage tiers.', explanation: 'Binary transistors switch reliably billions of times per second.' },
      { question: 'Convert hexadecimal 3E_16 into binary and decimal.', answer: '3 = 0011, E(14) = 1110 -> 00111110_2; Decimal = (3 × 16) + 14 = 62_10.', explanation: 'Each hex place represents 4 binary bits or powers of 16.' },
      { question: 'Compute the binary sum 1101_2 + 1011_2 and check in decimal.', answer: '1101 + 1011 = 11000_2 (Check: 13 + 11 = 24_10).', explanation: 'Carry propagates cleanly leftward whenever column sum reaches 2.' },
      { question: 'What is the maximum decimal number represented by 6 unsigned binary bits?', answer: '2^6 - 1 = 63 (from 111111_2 = 32+16+8+4+2+1).', explanation: '6 bits give 64 combinations numbered 0 through 63.' },
    ],
  },
  {
    id: 'ng-ict-t1-s7',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'First Term',
    order: 7,
    title: 'Computer Ethics & Lab Safety',
    summary:
      'Responsible lab behaviour, electrical/ergonomic safety (RSI, eye strain, posture, fire prevention), Ten Commandments of Computer Ethics, copyright vs plagiarism.',
    readMinutes: 15,
    notes: [],
    introduction:
      'A school computer room houses expensive power supplies, fragile monitors, and students’ irreplaceable project files—meaning careless liquid spills, tangled floor cables, or pirated USB sticks can destroy whole labs in seconds! Combining physical lab safety with strict digital ethics protects both human health and honest intellectual creation.',
    definitions: [
      { term: 'Computer Ethics', meaning: 'Moral standards governing honest use of digital tools—respecting privacy, copyright, truthful data, and zero hacking or cyberbullying.' },
      { term: 'Ergonomics', meaning: 'Science of fitting chairs, desks, lighting, and monitor angles to human anatomy so long screen sessions avoid back, neck, and wrist injuries.' },
      { term: 'RSI (Repetitive Strain Injury)', meaning: 'Painful nerve/tendon inflammation in wrists and fingers (like Carpal Tunnel Syndrome) caused by awkward repetitive typing without breaks.' },
      { term: 'Software Piracy', meaning: 'Illegal copying, cracking, or commercial distribution of copyrighted software without paying for or holding rightful license permission.' },
      { term: 'Plagiarism', meaning: 'Dishonestly copying another person’s online essay, code, or artwork and submitting it as your own original creation without citation.' },
    ],
    formulas: [
      { label: '20-20-20 Eye Protection Rule', expression: 'Every 20 Minutes  -->  Look 20 Feet Away  -->  For 20 Seconds', notes: 'Wait: Resting eye focus far away prevents Computer Vision Syndrome, dry eyes, and afternoon headaches!' },
      { label: 'Clean Lab Shutdown Routine', expression: 'Save Files -> Close Open Apps -> OS Shut Down -> Wait for Screen Dark -> Switch Off UPS/Socket', notes: 'Never yank the wall plug directly while Windows/Linux is writing system files!' },
    ],
    sections: [
      {
        heading: 'Physical, Electrical, and Ergonomic Lab Safety',
        paragraphs: [
          'Strict computer laboratory rules ban all water bottles, soft drinks, and crumbs beside keyboards: liquid causes instantaneous motherboard short-circuits, while crumbs jam keys and draw ants. Keep surge protectors dry, never overload daisy-chained multi-sockets, and keep CO2 fire extinguishers (NOT water!) ready near electrical racks.',
          'For human ergonomics: adjust chair height so feet rest flat on the floor, elbows bend near 90°, top edge of the monitor aligns just below eye level at arm’s length, and follow the 20-20-20 blink/focus rule regularly.',
        ],
      },
      {
        heading: 'Digital Ethics, Copyright, and Cyber Respect',
        paragraphs: [
          'Drawn from the Computer Ethics Institute’s "Ten Commandments": never use a computer to harm others, never snoop inside another student’s folder or email, never steal software or plagiarize essays, never bear false digital witness (fake news), and always respect creative copyright.',
          'Instead of downloading virus-laced cracked apps, cite your academic research sources honestly and choose verified legal open-source tools.',
        ],
      },
    ],
    typesList: [
      { name: 'Hardware & Power Safety', description: 'Surge protectors, UPS battery backup, anti-static dust covers, CO2 extinguisher.', example: 'No liquids or food inside the lab.' },
      { name: 'Human Ergonomic Health', description: 'Lumbar chair support, neutral flat wrists, glare-free lighting, 20-20-20 breaks.', example: 'Prevents RSI and chronic neck stiffness.' },
      { name: 'Ethical Digital Conduct', description: 'Honest citations, licensed/open-source apps, respectful online speech.', example: 'Zero snooping, piracy, or cyberbullying.' },
    ],
    characteristics: [
      'Electrical fires MUST be fought with CO2 or dry-powder extinguishers—never water.',
      'Neutral flat wrist posture prevents Carpal Tunnel Repetitive Strain Injury.',
      'Always log out of personal school/email accounts on shared lab PCs before leaving.',
      'Cite online authors cleanly; copy-pasting whole Wikipedia paragraphs equals plagiarism.',
    ],
    advantages: [
      'Proper UPS shutdowns prevent corrupted hard drives and triple equipment lifespan.',
      'Good ergonomic chairs keep students alert without backaches or blurry eyes.',
      'Ethical labs foster mutual trust where shared files remain safe from tampering.',
    ],
    disadvantages: [
      'Slouching over glowing screens in dark rooms induces severe eye fatigue and insomnia.',
      'Pirated cracked software routinely sneaks ransomware onto entire school LANs.',
      'Pulling wall plugs abruptly wrecks operating systems during background updates.',
    ],
    table: {
      title: 'Lab Hazard vs Preventive Action',
      headers: ['Hazard / Risk', 'Harm Caused', 'Mandatory Lab Rule'],
      rows: [
        ['Drinks / Snacks on desk', 'Short-circuits, ruined keyboards, pests', 'Zero food or liquids allowed inside computer lab'],
        ['Tripping power cords', 'Physical falls & slammed laptops', 'Route cables along wall trunking / under desk guards'],
        ['Improper hard plug-pull', 'Corrupted OS & lost project files', 'Always use OS Start -> Shut Down before wall switch'],
        ['Marathon non-stop staring', 'Dry blurred eyes & wrist RSI', 'Apply 20-20-20 rule, blink often, keep 90° posture'],
      ],
    },
    diagram: {
      title: 'Correct Ergonomic Lab Workstation',
      ascii: `      [Eyes] -----> [Top of Monitor: Arm's Length, Anti-Glare]\n        |\n   [Back Upright]    [Elbows 90° -> Flat Wrists on Keyboard]\n        |\n   [Feet Flat on Floor / Footrest]`,
      description: 'Neutral neck, supported lower back, relaxed 90° elbows, and arm’s-length monitor distance minimize physical strain.',
    },
    workedExamples: [
      {
        problem: 'A spark and acrid smoke suddenly rise from a wall extension socket under Desk 4 during ICT practicals. State the safe sequence of actions—and what MUST NOT be thrown on it.',
        steps: [
          'Step 1: Alert the teacher immediately and clear students calmly away from Desk 4.',
          'Step 2: Isolate power at the main wall distribution breaker if safe without touching wet/melted cords.',
          'Step 3: Use ONLY a CO2 or Dry Chemical Powder fire extinguisher—NEVER throw water because water conducts live electricity and causes fatal electrocution!',
        ],
        answer: 'Evacuate calmly, trip main breaker safely, and use a CO2/dry-powder extinguisher—never water.',
      },
      {
        problem: 'Kemi copies 3 paragraphs word-for-word from an online tech blog into her term project without quotation marks or attribution. What error occurred and how does she fix it?',
        steps: [
          'Step 1: Submitting another author’s exact words without citation constitutes PLAGIARISM.',
          'Step 2: Fix by reading the blog to understand the idea, rewriting cleanly in her own original words, AND listing the blog author/URL cleanly in References.',
        ],
        answer: 'Unattributed verbatim copying is plagiarism; paraphrase in original sentences and cite the source in References.',
      },
    ],
    keyPoints: [
      'Food, drinks, dust, and daisy-chained wet power strips must never enter computer labs.',
      'Always use CO2 or dry-powder extinguishers—never water—on electrical equipment fires.',
      'Ergonomic 90° posture, arm’s-length monitors, and the 20-20-20 eye rule prevent RSI and strain.',
      'Shut down operating systems properly before switching off UPS/wall sockets.',
      'Respect privacy, intellectual copyright, and original honest citations online.',
    ],
    topicSummary:
      'Disciplined lab safety protects hardware and student health, while strong computer ethics keep school networks lawful, honest, and respectful.',
    practiceQuestions: [
      { question: 'Why is water strictly forbidden both on lab desks and for fighting computer lab fires?', answer: 'Spills short-circuit motherboards instantly, and water conducts high-voltage electricity—risking severe electrocution on live electrical fires.', explanation: 'Use CO2 or dry-powder extinguishers exclusively on electrical fires.' },
      { question: 'State the 20-20-20 ergonomic eye-safety rule.', answer: 'Every 20 minutes of screen work, look at an object at least 20 feet away for 20 seconds.', explanation: 'Relaxes eye focusing muscles and encourages natural blinking.' },
      { question: 'Distinguish software piracy from academic plagiarism.', answer: 'Software piracy illegally copies/cracks commercial apps without license; plagiarism dishonestly passes someone else’s writing/work off as your own.', explanation: 'Both breach ethical and intellectual property standards.' },
      { question: 'Give three ergonomic posture rules preventing backache and RSI.', answer: 'Sit upright with feet flat, bend elbows near 90° keeping wrists flat, and place monitor top slightly below eye level at arm’s length.', explanation: 'Proper alignment removes repetitive neck and tendon stress.' },
      { question: 'State three rules from the Computer Ethics principles for students.', answer: 'Do not use computers to harm/bully others, do not snoop in others’ files, and do not copy proprietary software illegally.', explanation: 'Integrity matters digitally just as offline.' },
      { question: 'Why must shared school lab users sign out of email and learning portals before leaving?', answer: 'Staying signed in exposes personal grades, passwords, and private messages to the next student at that desk.', explanation: 'Always click Sign Out and close private browser sessions.' },
    ],
  },
  {
    id: 'ng-ict-t1-s8',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'First Term',
    order: 8,
    title: 'Basic Keyboarding & Shortcuts',
    summary:
      'QWERTY home-row touch-typing finger placement, functional key groups (Alphanumeric, Modifier, Function F1–F12, Navigation), and productivity shortcuts (Ctrl+C/V/X/Z/S/A/F/P).',
    readMinutes: 15,
    notes: [],
    introduction:
      'Hunting slowly across keys with two index fingers turns a simple two-page report into a frustrating evening chore! Mastering touch-typing home-row positions plus twenty crisp keyboard shortcuts (Ctrl+C, Ctrl+V, Ctrl+Z, Alt+Tab, Ctrl+S) effortlessly doubles typing speed and gives every student fluent command over any desktop or laptop.',
    definitions: [
      { term: 'QWERTY Layout', meaning: 'Standard English keyboard layout named after its top-left six letter keys (Q-W-E-R-T-Y), standardized across computers globally.' },
      { term: 'Home Row Keys', meaning: 'Center resting keys where eight fingers anchor naturally: Left hand A-S-D-F and Right hand J-K-L-; (with tactile bumps on F and J!).' },
      { term: 'Touch Typing', meaning: 'Typing rapidly and accurately using muscle memory across all ten fingers without looking down at the keyboard.' },
      { term: 'Modifier Keys', meaning: 'Keys held in combination with other keys to trigger special commands or capitals: Shift, Ctrl (Control), Alt (Alternate), and Windows/Cmd.' },
      { term: 'Clipboard', meaning: 'Temporary RAM buffer holding text, files, or images copied (Ctrl+C) or cut (Ctrl+X) until pasted (Ctrl+V).' },
    ],
    formulas: [
      { label: 'Essential Big-6 Editing Shortcuts', expression: 'Ctrl+S (Save) | Ctrl+C (Copy) | Ctrl+X (Cut) | Ctrl+V (Paste) | Ctrl+Z (Undo) | Ctrl+A (Select All)', notes: 'Wait: Press Ctrl+Y to REDO an action you accidentally undid with Ctrl+Z!' },
      { label: 'Net Words Per Minute (WPM)', expression: 'Gross WPM = (Total Characters / 5) / Minutes   ;   Net WPM = Gross WPM - (Uncorrected Errors / Minutes)', notes: 'One standard word averages 5 characters including spaces—accuracy always beats messy fast guessing!' },
    ],
    sections: [
      {
        heading: 'Keyboard Functional Zones and Home-Row Finger Mapping',
        paragraphs: [
          'Every standard desktop keyboard divides into five logical zones: (1) Alphanumeric keys (A–Z, 0–9, punctuation); (2) Modifier keys (Shift, Caps Lock, Ctrl, Alt); (3) Function keys F1–F12 along the top (F1 = Help, F2 = Rename, F5 = Refresh); (4) Navigation/Editing cluster (Arrows, Home, End, Page Up/Down, Delete, Backspace); and (5) Right-side Numeric Keypad (Num Lock toggles numbers vs arrows).',
          'Notice the tiny raised ridges molded onto the F and J keys! Resting your left index finger on F and right index finger on J—with thumbs hovering gently over the Spacebar—lets your eyes stay focused straight on the screen.',
        ],
      },
      {
        heading: 'High-Leverage Shortcuts and Navigation Keys',
        paragraphs: [
          'Distinguish Backspace (erases one character TO THE LEFT of the cursor) from Delete (erases TO THE RIGHT of the cursor). Holding Shift while pressing Left/Right arrows highlights clean selections without reaching for a mouse!',
          'Practice these daily essentials: Ctrl+F (Find word), Ctrl+P (Print), Ctrl+B / I / U (Bold, Italic, Underline), Alt+Tab (Switch cleanly between open windows), and Win+D (Show Desktop immediately).',
        ],
      },
    ],
    typesList: [
      { name: 'Clipboard & File Shortcuts', description: 'Ctrl+C, Ctrl+X, Ctrl+V, Ctrl+Z, Ctrl+S, Ctrl+P, Ctrl+N.', example: 'Saves minutes of repetitive mouse menu clicks.' },
      { name: 'Text Selection & Formatting', description: 'Ctrl+A (Select All), Ctrl+B/I/U, Shift+Arrows.', example: 'Clean instant document styling.' },
      { name: 'System & Window Navigation', description: 'Alt+Tab (Switch apps), Ctrl+F (Find), F5 (Refresh), Win+L (Lock screen).', example: 'Win+L secures your station instantly when stepping away.' },
    ],
    characteristics: [
      'Tactile bumps on F and J allow blind finger re-centering in darkness.',
      'Left/Right thumbs operate the Spacebar exclusively.',
      'Backspace deletes left of cursor; Delete removes right of cursor.',
      'Shift + Letter gives temporary single uppercase; Caps Lock locks all letters uppercase.',
    ],
    advantages: [
      'Touch-typing reaches 45–80 WPM—three times faster than two-finger pecking.',
      'Keyboard shortcuts prevent constant wrist travel between keyboard and mouse (cutting RSI).',
      'Instant Ctrl+S reflexes rescue essays before unexpected power cuts.',
    ],
    disadvantages: [
      'Accidentally hitting Insert can overwrite adjacent words unexpectedly ("Overtype mode").',
      'Leaving Caps Lock ON turns polite emails into angry-looking ALL CAPS shouting.',
      'Rushing speed without accuracy drops Net WPM through tedious error corrections.',
    ],
    table: {
      title: 'Must-Know Universal Keyboard Shortcuts',
      headers: ['Shortcut', 'Action Performed', 'Practical Student Scenario'],
      rows: [
        ['Ctrl + S', 'Save current document', 'Press every 5 minutes to protect files in RAM'],
        ['Ctrl + C / X / V', 'Copy / Cut (Move) / Paste', 'Move a paragraph cleanly without retyping'],
        ['Ctrl + Z / Y', 'Undo / Redo last action', 'Rescue accidentally deleted paragraph instantaneously'],
        ['Ctrl + F', 'Find text in page/doc', 'Jump straight to a keyword inside a 40-page PDF'],
        ['Alt + Tab', 'Switch open windows', 'Flip cleanly from browser research back to Word'],
        ['Win + L', 'Lock user screen', 'Protect shared lab desktop before walking to printer'],
      ],
    },
    diagram: {
      title: 'Home-Row Finger Anchor Map',
      ascii: `Left Hand:  [Pinky: A] [Ring: S] [Middle: D] [Index: F*]   [Thumb -> SPACE]\nRight Hand: [Thumb -> SPACE]   [Index: J*] [Middle: K] [Ring: L] [Pinky: ;]\n                        (* = Raised Tactile Ridge)`,
      description: 'Rest eight fingertips lightly along A-S-D-F and J-K-L-; using raised bumps on F and J to anchor without glancing down.',
    },
    workedExamples: [
      {
        problem: 'A student types 750 total characters (including spaces) in 3 minutes with 6 uncorrected typos. Compute (a) Gross WPM and (b) Net WPM.',
        steps: [
          'Step 1 (Standard Words): 750 characters / 5 chars per word = 150 gross words.',
          'Step 2 (Gross WPM): 150 words / 3 minutes = 50 Gross WPM.',
          'Step 3 (Net WPM): 50 - (6 errors / 3 minutes) = 50 - 2 = 48 Net WPM.',
        ],
        answer: 'Gross Speed = 50 WPM; Net Speed = 48 WPM (strong accurate school typing!).',
      },
      {
        problem: 'You typed "ICT is hard" with the cursor blinking right after "hard", realized you want "ICT is awesome" instead, and want to save immediately. Give the fastest clean key sequence.',
        steps: [
          'Step 1: Press Backspace 4 times (or Ctrl + Backspace once to erase the whole previous word "hard"!).',
          'Step 2: Type "awesome".',
          'Step 3: Press Ctrl + S to commit changes cleanly to SSD/HDD.',
        ],
        answer: 'Ctrl + Backspace -> type "awesome" -> Ctrl + S.',
      },
    ],
    keyPoints: [
      'Home-row fingers rest on A-S-D-F (left) and J-K-L-; (right) guided by bumps on F and J.',
      'Backspace deletes left of cursor; Delete erases right of cursor.',
      'Master Ctrl+S (Save), Ctrl+C/X/V (Copy/Cut/Paste), Ctrl+Z (Undo), Ctrl+F (Find), and Alt+Tab.',
      'Touch-typing uses muscle memory without looking down, raising accuracy and Net WPM.',
      'Hit Win+L whenever stepping away from any public or shared lab workstation.',
    ],
    topicSummary:
      'Disciplined ten-finger home-row placement paired with essential keyboard shortcuts boosts typing speed, accuracy, and daily productivity across every school subject.',
    practiceQuestions: [
      { question: 'Name all eight Home Row keys and explain the role of the tiny bumps on F and J.', answer: 'A-S-D-F (left hand) and J-K-L-; (right hand); bumps on F and J let index fingers find center position by touch without looking down.', explanation: 'Builds fast eyes-on-screen touch typing.' },
      { question: 'Distinguish the Backspace key from the Delete key.', answer: 'Backspace erases characters to the LEFT of the cursor; Delete erases characters to the RIGHT of the cursor (or selected files).', explanation: 'Knowing both eliminates needless arrow clicking.' },
      { question: 'Explain the exact difference between Ctrl+C and Ctrl+X before pressing Ctrl+V.', answer: 'Ctrl+C duplicates the selection leaving the original intact; Ctrl+X moves/removes the original from its source upon pasting.', explanation: 'Both place content temporarily on the RAM clipboard.' },
      { question: 'If you accidentally delete a vital table in MS Word, which shortcut restores it immediately?', answer: 'Ctrl + Z (Undo).', explanation: 'Hold Ctrl+Z immediately rather than retyping lost sections.' },
      { question: 'Calculate Net WPM if a pupil types 1,000 characters in 4 minutes with 8 uncorrected errors.', answer: 'Gross = (1000/5)/4 = 50 WPM; Net = 50 - (8/4) = 48 Net WPM.', explanation: 'Accuracy matters because penalties deduct directly per minute.' },
      { question: 'What do Alt+Tab and Ctrl+F perform?', answer: 'Alt+Tab switches rapidly between open application windows; Ctrl+F opens the Find box to locate text inside pages/documents.', explanation: 'Essential time-savers during research and coding.' },
    ],
  },
];
