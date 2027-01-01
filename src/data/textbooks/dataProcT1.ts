import type { ExtraSubjectTopic } from '../../types';

export const DATA_PROC_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-data-proc-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'First Term',
    order: 1,
    title: 'History & Evolution of Data Processing',
    summary:
      'Generations of computing from tallies, Abacus, Napier’s Bones, Pascaline, Babbage’s Analytical Engine & Hollerith punched cards through 1st–5th electronic generations (Vacuum Tubes -> Transistors -> ICs -> Microprocessors -> AI).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Before banking apps cleared transfers in milliseconds or JAMB marked hundreds of thousands of CBT scripts instantly, humans counted cattle with pebbles, tallied taxes on notched sticks, and spent seven years manually crunching one US Census! Tracing computing from the Abacus and Babbage’s Analytical Engine to modern microprocessors reveals how speed, accuracy, and miniaturisation exploded across five generations.',
    definitions: [
      { term: 'Abacus & Napier’s Bones', meaning: 'Early manual calculating aids: the Abacus slides beads on rods for fast arithmetic; John Napier’s ivory rods (1617) simplified multiplication and division using lattice tables.' },
      { term: 'Analytical Engine (Charles Babbage)', meaning: '1837 mechanical programmable blueprint featuring a Mill (CPU), Store (Memory), and punched-card input—earning Babbage the title "Father of the Computer" (with Ada Lovelace as first programmer!).' },
      { term: 'Hollerith Tabulating Machine', meaning: '1890 electro-mechanical punched-card sorter invented by Herman Hollerith that slashed the US census from 7+ years down to ~6 weeks—later evolving into IBM.' },
      { term: 'Vacuum Tube vs Transistor', meaning: '1st-Generation glass valves (hot, bulky, fragile, used in ENIAC/UNIVAC) replaced in 2nd Generation (1950s) by tiny solid-state Transistors invented at Bell Labs.' },
      { term: 'Integrated Circuit (IC) & Microprocessor (VLSI)', meaning: '3rd-Gen ICs packed hundreds of transistors onto one silicon chip; 4th-Gen VLSI microprocessors put an entire CPU onto a fingernail-sized chip (Intel 4004 onward).' },
    ],
    formulas: [
      { label: 'Computing Generation Core Hardware Progression', expression: '1st Gen (1940s): Vacuum Tubes  ─▶  2nd Gen (1950s): Transistors  ─▶  3rd Gen (1960s): ICs\n  ─▶  4th Gen (1970s–Now): VLSI Microprocessors  ─▶  5th Gen: AI, Neural Chips & Quantum Research', notes: 'Every generation grew dramatically smaller, cooler, cheaper, and millions of times faster!' },
      { label: 'Early Computing Pioneers Trio', expression: 'Pascal (Pascaline +/−)  │  Babbage (Analytical Engine)  │  Ada Lovelace (First Algorithm)', notes: 'Classic WAEC Data Processing Paper 1 & 2 factual questions.' },
    ],
    sections: [
      {
        heading: 'Mechanical & Electro-Mechanical Computing Era',
        paragraphs: [
          'Pre-electronic tools evolved from fingers and clay tally bones to the Babylonian/Chinese Abacus, Napier’s Bones (1617), William Oughtred’s Slide Rule (1622), and Blaise Pascal’s 1642 Pascaline—a geared brass wheel adding machine built to help his tax-collector father. Gottfried Leibniz upgraded gears to handle multiplication cleanly via the Stepped Reckoner.',
          'In the 1830s, Charles Babbage designed both the Difference Engine (for error-free math tables) and the programmable Analytical Engine featuring separate Store (memory), Mill (ALU), and Jacquard-inspired punched cards. Ada Lovelace wrote step-by-step instructions for Bernoulli numbers, pioneering loops and software algorithms long before electricity ran circuits.',
        ],
      },
      {
        heading: 'Five Electronic Generations & Nigerian Modern Adoption',
        paragraphs: [
          'Electronic computing surged during the 1940s with ENIAC and UNIVAC I (1st Gen, Vacuum Tubes—room-sized, glowing hot, programmed in raw binary 0s and 1s). Transistors (2nd Gen) shrunk room machines into office cabinets running FORTRAN and COBOL. Integrated Circuits (3rd Gen) enabled keyboards, monitors, and multitasking OSs.',
          '4th-Generation VLSI microprocessors launched personal desktops (IBM PC, Apple), laptops, and smartphones used daily across Nigerian banks, WAEC e-registration hubs, and fintech apps—now merging rapidly into 5th-Generation artificial intelligence, voice assistants, and parallel neural accelerators.',
        ],
      },
    ],
    typesList: [
      { name: 'Manual / Mechanical Devices', description: 'Abacus, Napier’s Bones, Slide Rule, Pascaline, Leibniz Calculator.', example: 'No electricity required; powered strictly by human hand cranking/sliding.' },
      { name: 'Electro-Mechanical Pioneers', description: 'Hollerith Punched Card Tabulator, Harvard Mark I.', example: 'Combined electric relays with mechanical counters and card readers.' },
      { name: 'Electronic Generations (1st–5th)', description: 'Vacuum Tubes -> Transistors -> ICs -> Microprocessors -> AI/Parallel Systems.', example: 'Smartphones today hold more computing power than all 1969 Apollo moon computers combined!' },
    ],
    characteristics: [
      'Physical size, heat output, power consumption, and failure rate dropped sharply from Gen 1 to Gen 4.',
      'Processing speed jumped from milliseconds (Gen 1) to microseconds (Gen 2) to nanoseconds/picoseconds (Gen 3–4).',
      'Babbage’s Store-and-Mill layout matches modern RAM-and-CPU Von Neumann architecture remarkably closely.',
      'Languages shifted from raw Machine Binary (Gen 1) -> Assembly (Gen 2) -> High-Level C/Python/SQL (Gen 3–4).',
    ],
    advantages: [
      'Microprocessors made powerful computing affordable for schools, hospitals, and small Nigerian shops.',
      'Automated card and electronic tabulators eliminated human clerical counting fatigue.',
      'Modern 4th/5th-Gen networks connect millions instantaneously across mobile cloud systems.',
    ],
    disadvantages: [
      '1st-Generation vacuum tubes burned out constantly, drew megawatts of power, and demanded giant air-conditioners.',
      'Rapid hardware upgrades create toxic electronic waste (e-waste) when old devices are dumped carelessly.',
      'Over-reliance on automated systems leaves organizations vulnerable during blackouts or cyber incidents.',
    ],
    table: {
      title: 'Five Generations of Electronic Computers',
      headers: ['Generation', 'Key Hardware Component', 'Primary Language', 'Representative Examples'],
      rows: [
        ['First (1940–1956)', 'Vacuum Tubes & Magnetic Drums', 'Machine Language (Binary)', 'ENIAC, EDVAC, UNIVAC I'],
        ['Second (1956–1963)', 'Transistors & Magnetic Core', 'Assembly, early FORTRAN/COBOL', 'IBM 1401, IBM 7090'],
        ['Third (1964–1971)', 'Integrated Circuits (ICs)', 'High-level BASIC, Pascal, C', 'IBM System/360, PDP-8'],
        ['Fourth (1971–Present)', 'Microprocessors (VLSI Silicon)', 'Python, Java, SQL, GUI OS', 'IBM PC, Apple Mac, Laptops, Phones'],
        ['Fifth (Present & Beyond)', 'ULSI, Parallel GPU/TPUs, AI', 'Natural Language / Neural Models', 'AI Systems, Cloud Supercomputers'],
      ],
    },
    diagram: {
      title: 'Computing Hardware Miniaturisation Timeline',
      ascii:
        '[Abacus/Pascaline] ─▶ [Hollerith Cards] ─▶ [1st: Room-Sized ENIAC Vacuum Tubes]\n' +
        '                                                         │\n' +
        '  [5th: Cloud AI & Neural Chips] ◀─ [4th: Pocket VLSI] ◀─ [3rd: ICs] ◀─ [2nd: Transistors]',
      description: 'Each hardware breakthrough shrunk logic switches by orders of magnitude while boosting speed and reliability.',
    },
    workedExamples: [
      {
        problem: 'Match each computing landmark to its inventor or generation: (a) Pascaline, (b) Analytical Engine, (c) First Computer Algorithm, (d) Transistor computers, (e) Integrated Circuits.',
        steps: [
          '(a) Pascaline -> Blaise Pascal (1642 mechanical adder).',
          '(b) Analytical Engine -> Charles Babbage (1837 programmable blueprint).',
          '(c) First Computer Algorithm -> Lady Ada Lovelace.',
          '(d) Transistor computers -> Second Generation (1956–1963).',
          '(e) Integrated Circuits -> Third Generation (1964–1971).',
        ],
        answer: '(a) Pascal, (b) Babbage, (c) Ada Lovelace, (d) 2nd Generation, (e) 3rd Generation.',
      },
      {
        problem: 'Contrast First-Generation computers with Fourth-Generation computers across four concrete criteria.',
        steps: [
          'Switching Component: Vacuum tubes vs VLSI Microprocessors.',
          'Size & Power: Filled entire rooms with massive heat vs fits inside pockets/desks on low battery power.',
          'Programming: Binary 0s/1s via patch cables vs high-level Python/Java and graphical touchscreens.',
          'Speed & Reliability: Slow milliseconds with frequent tube blowouts vs billions of operations per second reliably.',
        ],
        answer: 'Microprocessors shrank room-hot vacuum machines into silent, ultra-fast pocket devices running high-level software.',
      },
    ],
    keyPoints: [
      'Early mechanical calculators evolved from Abacus and Napier’s Bones to Pascaline, Babbage’s Analytical Engine, and Hollerith tabulators.',
      'Charles Babbage designed programmable general-purpose architecture; Ada Lovelace authored the first computer algorithm.',
      'Electronic generations progressed clearly: Vacuum Tubes (1st) -> Transistors (2nd) -> ICs (3rd) -> VLSI Microprocessors (4th) -> AI/ULSI (5th).',
      'Herman Hollerith’s 1890 census card machine proved automatic electromechanical processing at national scale.',
      'Each hardware generation brought exponentially higher speed alongside lower cost, heat, and physical footprint.',
    ],
    topicSummary:
      'Understanding historical calculating devices and the five electronic computer generations highlights how hardware breakthroughs birthed modern digital data processing.',
    practiceQuestions: [
      { question: 'Who is honoured as the "Father of the Computer", and what two engines did he design?', answer: 'Charles Babbage; he designed the Difference Engine and the programmable Analytical Engine.', explanation: 'His Store and Mill anticipated modern memory and CPU.' },
      { question: 'State the core hardware component that defined (a) 2nd Generation and (b) 3rd Generation computers.', answer: '(a) Transistors; (b) Integrated Circuits (ICs).', explanation: 'Each replaced bulky hot predecessors on silicon.' },
      { question: 'Name the pioneer who invented the 1890 census punched-card tabulator that founded IBM’s ancestor.', answer: 'Herman Hollerith.', explanation: 'His tabulator processed millions of US census cards in weeks.' },
      { question: 'Mention three major drawbacks of 1st-Generation vacuum-tube computers like ENIAC.', answer: 'Massive physical room footprint, extreme heat generation causing frequent tube burnout, and huge electricity consumption.', explanation: 'Plus tedious binary reprogramming.' },
      { question: 'Who wrote the world’s first published computer algorithm for the Analytical Engine?', answer: 'Lady Ada Lovelace.', explanation: 'She envisioned general symbol manipulation beyond mere arithmetic.' },
      { question: 'Give two examples of 5th-Generation computing technologies active today.', answer: 'Artificial intelligence neural accelerators (GPUs/TPUs) and natural-language voice/vision inference engines.', explanation: 'Built around massive parallel processing and machine learning.' },
    ],
  },
  {
    id: 'sss-data-proc-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'First Term',
    order: 2,
    title: 'Data vs Information Cycle',
    summary:
      'Distinguishing raw unorganized Data from meaningful Information, qualities of good information, the full Data Processing Cycle (Collection -> Preparation -> Input -> Processing -> Storage -> Output), and GIGO.',
    readMinutes: 15,
    notes: [],
    introduction:
      'A teacher’s desk covered in 1,200 loose, unordered exam scripts scores means nothing to a Principal until processed into class averages, pass percentages, and ranked broadsheets! Transforming raw, fragmented Data into accurate, timely Information drives every payroll, hospital folder, JAMB score portal, and POS receipt in Nigeria—and breaks instantly under the rule of GIGO ("Garbage In, Garbage Out").',
    definitions: [
      { term: 'Data', meaning: 'Raw, unorganized facts, figures, symbols, text, or measurements waiting to be processed into meaning (e.g., "42, 78, Ada, SS2" isolated).' },
      { term: 'Information', meaning: 'Processed, structured, meaningful data organized in context to guide human decisions (e.g., "Ada scored 78% and topped SS2 Biology!").' },
      { term: 'Data Processing Cycle', meaning: 'Six-stage sequence converting raw facts into usable decisions: Collection -> Preparation/Verification -> Input -> Processing -> Output -> Storage/Feedback.' },
      { term: 'GIGO (Garbage In, Garbage Out)', meaning: 'Fundamental computing law stating that flawed, typed-wrong, or incomplete raw input ALWAYS produces useless or wrong computer output—no matter how fast the CPU!' },
      { term: 'Data Validation vs Verification', meaning: 'VALIDATION is automatic software checking (e.g., age must be 10–25, email must hold "@"); VERIFICATION is human/double-entry checking against the original paper form.' },
    ],
    formulas: [
      { label: 'Core Data Transformation Equation', expression: 'Raw Data  ──(+ Context + Sorting/Calculation Processing)──▶  Actionable Information!', notes: 'Adding context turns plain number "39.5" into "High Fever Warning: 39.5 °C".' },
      { label: 'Information Quality Checklist ("ACR-TC")', expression: 'Accurate • Complete • Relevant • Timely • Cost-Effective (Easy to Understand)', notes: 'Accurate data arriving 6 months late loses strategic usefulness!' },
    ],
    sections: [
      {
        heading: 'From Raw Facts to High-Value Information',
        paragraphs: [
          'Data on its own ("0803..., 14, 92, Lagos") answers zero practical questions. Only when cleaned, sorted, filtered, aggregated, or computed does data crystallize into Information ("Top 5 Lagos branches grew revenue 14% to ₦92M"). Note that one stage’s Information often becomes the next stage’s raw Data—daily POS receipts summarize into hourly branch totals, which feed upward into yearly corporate tax audits!',
          'Good information satisfies strict tests: Accuracy (error-free digits), Timeliness (delivered before the decision deadline closes), Completeness (no omitted students or unpaid invoices), Relevance (tailored to the recipient without fluff), and Cost-Effectiveness (collecting data must never cost more than the insight saves).',
        ],
      },
      {
        heading: 'Stages of the Data Processing Cycle & Processing Methods',
        paragraphs: [
          'Every real-world workflow obeys six clean steps: (1) Collection (capturing exam marks, biometrics, barcode scans); (2) Preparation & Coding (sorting, checking blanks, assigning student IDs); (3) Input (keying, scanning, or uploading cleanly); (4) Processing (sorting, searching, calculating totals, classifying); (5) Output (printing report cards, SMS alerts, charts); and (6) Storage & Feedback (saving encrypted cloud/disk records and fixing errors).',
          'Organizations choose three processing styles: Manual (pen/ledger—cheap yet slow and error-prone), Mechanical (typewriter/calculator), and Electronic Data Processing EDP (Batch Processing like monthly salaries; Online Real-Time Processing like instant ATM/bank transfers where balances update immediately!).',
        ],
      },
    ],
    typesList: [
      { name: 'Manual vs Mechanical vs Electronic', description: 'Hand ledger vs desktop adding machine vs computer/cloud processing.', example: 'Electronic EDP processes millions of payroll records reliably in seconds.' },
      { name: 'Batch Processing', description: 'Accumulating transactions over hours/days and processing all together in one off-peak run.', example: 'Monthly school payroll or electricity billing.' },
      { name: 'Real-Time / Interactive Processing', description: 'Processing every input immediately within milliseconds so outputs update live.', example: 'ATM cash withdrawal, flight seat booking, POS debit alert!' },
    ],
    characteristics: [
      'Data is raw input; Information is meaningful processed output ready for action.',
      'Computers obey GIGO strictly—fast processors multiply wrong input mistakes rapidly if validation fails.',
      'Real-time processing prevents double-selling (two passengers cannot book the exact same airplane seat!).',
      'Information loses decision value rapidly when late ("untimely") or buried inside irrelevant clutter.',
    ],
    advantages: [
      'Electronic processing handles massive national datasets (NIMC, BVN, WAEC) with extreme consistency.',
      'Validation rules block typos like February 30th or negative ages at the keyboard.',
      'Real-time ATM/POS processing verifies live bank balances before handing out cash.',
    ],
    disadvantages: [
      'Blind trust in computer printouts ignores GIGO mistakes from faulty source forms.',
      'Unsecured stored records create massive privacy leak risks.',
      'Power cuts or broken networks freeze online real-time retail counters.',
    ],
    table: {
      title: 'Data vs Information Direct Comparison',
      headers: ['Feature', 'Raw Data', 'Processed Information'],
      rows: [
        ['Meaning', 'Unorganized facts without context', 'Structured, meaningful facts answering questions'],
        ['Cycle Role', 'Input entered into the computer', 'Output delivered to decision makers'],
        ['Dependency', 'Exists independently of decisions', 'Derived strictly by processing raw data'],
        ['Decision Value', 'Low—cannot guide action alone', 'High—guides grades, loans, medical treatment'],
        ['Nigeria Example', '104, 152, 89, 211 (unlabelled digits)', 'Average daily clinic visits rose 18% to 139 patients'],
      ],
    },
    diagram: {
      title: 'The Six-Stage Electronic Data Processing Cycle',
      ascii:
        '[1. Collection] ─▶ [2. Preparation/Coding] ─▶ [3. Input (Validation)] ─▶ [4. Processing (CPU)]\n' +
        '       ▲                                                                        │\n' +
        '       └───────── [6. Storage & Feedback Loop] ◀──── [5. Meaningful Output] ────┘',
      description: 'Storage saves processed records securely while feedback flags input errors before repeating the cycle.',
    },
    workedExamples: [
      {
        problem: 'Identify the exact Data Processing Cycle stage illustrated by each action: (a) Scanning JAMB OMR bubble sheets, (b) Calculating class grade averages in Excel, (c) Printing a student’s terminal report card, (d) Backing up grades onto an encrypted external drive.',
        steps: [
          '(a) Scanning OMR sheets -> Input stage (entering prepared raw exam answers into machine memory).',
          '(b) Calculating averages -> Processing stage (arithmetic computation on stored inputs).',
          '(c) Printing report card -> Output stage (presenting formatted meaningful information).',
          '(d) Encrypted external drive backup -> Storage stage (retaining records safely for future retrieval).',
        ],
        answer: '(a) Input, (b) Processing, (c) Output, (d) Storage.',
      },
      {
        problem: 'A cashier mistypes "₦50,000" instead of "₦5,000" for a textbook sale, and the computer software dutifully adds ₦50,000 to daily sales. What computing principle does this illustrate, and what validation rule could catch it?',
        steps: [
          'Principle: GIGO (Garbage In, Garbage Out)—the computer worked accurately on bad human input!',
          'Validation Fix: Range Check / Price Lookup (linking barcode directly to master item price table ₦5,000 rather than free manual typing, plus flagging unusual qty > 20).',
        ],
        answer: 'Demonstrates GIGO; prevented cleanly using barcode lookup tables and range-check validation.',
      },
    ],
    keyPoints: [
      'Data = raw unorganized facts; Information = processed, meaningful, context-rich facts guiding decisions.',
      'Quality information must be Accurate, Complete, Relevant, Timely, and Cost-Effective.',
      'The Data Processing Cycle runs: Collection -> Preparation -> Input -> Processing -> Output -> Storage.',
      'GIGO means wrong or unvalidated inputs ALWAYS produce untrustworthy outputs.',
      'Use Batch processing for periodic bulk payrolls and Real-Time processing for ATMs, POS, and seat reservations.',
    ],
    topicSummary:
      'Transforming raw facts through validated collection, input, electronic processing, and structured output underpins all reliable modern information systems.',
    practiceQuestions: [
      { question: 'Differentiate briefly between Data and Information using one original school example.', answer: 'Data are isolated numbers like "72, 65, 80, Musa"; Information is "Musa averaged 72.3% across three Science exams, ranking 4th in SS2."', explanation: 'Processing adds context, sorting, and computation.' },
      { question: 'List all six stages of the Data Processing Cycle in order.', answer: 'Collection -> Preparation -> Input -> Processing -> Output -> Storage.', explanation: 'Often closed by a feedback verification loop.' },
      { question: 'Explain the acronym GIGO with a practical banking or school example.', answer: 'Garbage In, Garbage Out: entering an incorrect account digit or mistyped exam score makes the computer output wrong balances or wrong grades automatically.', explanation: 'Software precision cannot repair dirty input.' },
      { question: 'State any four qualities of good information.', answer: 'Accuracy, Timeliness, Completeness, and Relevance (plus Understandability / Cost-Effectiveness).', explanation: 'All five support effective management choices.' },
      { question: 'Compare Batch Processing and Real-Time Processing with one example each.', answer: 'Batch collects transactions and runs them together later (e.g., monthly salaries); Real-time processes each event immediately (e.g., ATM cash withdrawal).', explanation: 'Real-time keeps live balances current.' },
      { question: 'Distinguish between Data Validation and Data Verification.', answer: 'Validation uses automated software rules (range/format checks) to reject impossible values; Verification checks accuracy by comparing entered data against original source forms (e.g., double keying).', explanation: 'Validation checks format/range; verification confirms truth.' },
    ],
  },
  {
    id: 'sss-data-proc-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'First Term',
    order: 3,
    title: 'Number Systems & Binary Logic',
    summary:
      'Binary (Base 2), Octal (Base 8), Decimal (Base 10), and Hexadecimal (Base 16) number conversions, Bits/Bytes/KB/MB/GB hierarchy, ASCII/Unicode text encoding, and basic Logic Gates (AND, OR, NOT).',
    readMinutes: 18,
    notes: [],
    introduction:
      'Inside every smartphone processor, there are NO English words, NO decimal naira digits, and NO photographs—only billions of microscopic transistor switches snapping cleanly ON (1) or OFF (0)! Understanding Binary, Octal, and Hexadecimal number systems plus basic Boolean Logic Gates explains both how machines store text/images and how CPUs calculate instantaneously.',
    definitions: [
      { term: 'Bit & Byte (Nibble / Word)', meaning: 'A BIT (Binary Digit) is a single 0 or 1; 4 bits = 1 Nibble; 8 bits = 1 Byte (stores one ASCII character like "A"); 1,024 Bytes = 1 KB.' },
      { term: 'Binary (Base 2) vs Decimal (Base 10)', meaning: 'Decimal uses ten symbols (0–9) suited to human fingers; Binary uses strictly two digits (0, 1) matching ON/OFF electrical voltage states.' },
      { term: 'Hexadecimal (Base 16)', meaning: 'Compact programmer number system using sixteen symbols: 0–9 and A–F (representing 10–15); every 1 Hex digit represents EXACTLY 4 binary bits cleanly (e.g., 1111₂ = F₁₆)!' },
      { term: 'ASCII & Unicode', meaning: 'Character encoding tables mapping human symbols to binary integers: ASCII maps 128 basic English codes (e.g., "A" = 65 = 01000001₂), while Unicode maps 140,000+ global scripts including Yoruba, Igbo, Hausa diacritics & emojis!' },
      { term: 'Logic Gate (AND, OR, NOT)', meaning: 'Electronic circuit performing Boolean decisions on binary inputs: AND outputs 1 only if ALL inputs are 1; OR outputs 1 if ANY input is 1; NOT inverts 1 to 0 and 0 to 1.' },
    ],
    formulas: [
      { label: 'Storage Unit Multipliers', expression: '1 Byte = 8 bits  |  1 KB = 1,024 Bytes  |  1 MB = 1,024 KB  |  1 GB = 1,024 MB  |  1 TB = 1,024 GB', notes: 'IEC binary prefixes (KiB/MiB/GiB) use powers of 2¹⁰ = 1,024 cleanly.' },
      { label: 'Base Conversion Rules', expression: 'Decimal ──▶ Binary/Octal/Hex: Divide repeatedly by Base, reading REMAINDERS BOTTOM-TO-TOP!\nBinary/Octal/Hex ──▶ Decimal: Multiply each digit by (Base ^ position) and sum!', notes: '4-bit nibble shortcut: 8-4-2-1 weights convert binary <-> hexadecimal effortlessly!' },
    ],
    sections: [
      {
        heading: 'Converting Between Decimal, Binary, Octal & Hexadecimal',
        paragraphs: [
          'Human decimals expand in powers of 10 (10⁰=1, 10¹=10, 10²=100), whereas Binary expands in powers of 2 (1, 2, 4, 8, 16, 32, 64, 128). To convert 45₁₀ into Binary, divide 45 repeatedly by 2 noting remainders: 45÷2=22 r1, 22÷2=11 r0, 11÷2=5 r1, 5÷2=2 r1, 2÷2=1 r0, 1÷2=0 r1. Reading upwards gives 101101₂ (Proof: 32 + 8 + 4 + 1 = 45!).',
          'Because writing 32-bit addresses like 1100101011111110₂ hurts human eyes, engineers group every 4 bits right-to-left into Hexadecimal (0–9, A=10, B=11, C=12, D=13, E=14, F=15) or every 3 bits into Octal (0–7). Thus 1100 1010 1111 1110₂ snaps effortlessly into CAFE₁₆—just four crisp symbols!',
        ],
      },
      {
        heading: 'Text Encoding & Boolean Logic Gates Inside the CPU',
        paragraphs: [
          'Computers turn letters into integers cleanly via standardized tables: uppercase "A" sits at ASCII decimal 65 (01000001₂), lowercase "a" at 97 (notice +32 bit flip!), and digits "0"–"9" at 48–57. Because ASCII lacks Yoruba tone dots (ẹ, ọ, ṣ) or Hausa hooks (ɓ, ɗ, ƙ), modern phones rely on UTF-8 Unicode across the entire web!',
          'Inside the CPU Arithmetic Logic Unit (ALU), billions of Logic Gates evaluate binary conditions instantaneously: an AND gate behaves like two switches wired in SERIES (both must close to light the bulb), an OR gate behaves like switches in PARALLEL (either closes the circuit), and a NOT inverter flips 1 -> 0 and 0 -> 1.',
        ],
      },
    ],
    typesList: [
      { name: 'Four Standard Number Bases', description: 'Binary (Base 2), Octal (Base 8), Decimal (Base 10), Hexadecimal (Base 16).', example: 'Web colours like #FF0000 (pure red) use 2 Hex digits per RGB channel!' },
      { name: 'Text Character Encodings', description: '7-bit ASCII (128 English chars), Extended ASCII (256), Unicode UTF-8 (all global languages).', example: 'UTF-8 preserves Nigerian indigenous letters cleanly on phones and browsers.' },
      { name: 'Basic & Universal Logic Gates', description: 'AND, OR, NOT (basic); NAND & NOR (universal gates capable of building ANY circuit!).', example: 'NAND flash inside USB drives and SSDs derives straight from NAND logic.' },
    ],
    characteristics: [
      'Repeated division by target base (reading remainders bottom-up) converts Decimal to ANY base.',
      'Binary-to-Hexadecimal converts cleanly in exact 4-bit nibbles using weights 8-4-2-1.',
      'An AND gate outputs 1 ONLY when ALL inputs equal 1; an OR gate outputs 0 ONLY when ALL inputs equal 0.',
      '1 Byte (8 bits) holds numbers from 0 to 255 (2⁸ = 256 possible binary combinations).',
    ],
    advantages: [
      'Two-state binary voltage (High/Low) resists electrical noise far better than fragile 10-level voltage wires.',
      'Hexadecimal compresses long 32-bit or 64-bit memory/MAC addresses into readable short strings.',
      'Unicode ensures cross-border apps display African, Arabic, Chinese, and Latin text uniformly.',
    ],
    disadvantages: [
      'Long binary bitstrings are tedious for humans to read without Octal or Hex grouping.',
      'Legacy 7-bit ASCII software corrupts diacritics and local Nigerian letters into question marks ("?").',
      'Exceeding fixed bit sizes (e.g., 8-bit max 255) triggers integer overflow bugs unless checked.',
    ],
    table: {
      title: 'Binary, Decimal & Hexadecimal Quick Alignment (0–15)',
      headers: ['Decimal (Base 10)', '4-Bit Binary (Base 2)', 'Hexadecimal (Base 16)', 'ASCII / Hex Usage Example'],
      rows: [
        ['0 – 9', '0000 – 1001', '0 – 9', 'Standard numeric digits'],
        ['10', '1010', 'A', '1010₂ = 8 + 2 = 10₁₀ = A₁₆'],
        ['12', '1100', 'C', '1100₂ = 8 + 4 = 12₁₀ = C₁₆'],
        ['15', '1111', 'F', 'Max single nibble (4 bits all ON)'],
        ['255', '1111 1111', 'FF', 'Max 1-Byte integer (white/full RGB channel)'],
      ],
    },
    diagram: {
      title: 'Truth Tables for Basic Logic Gates (Inputs A, B)',
      ascii:
        '   A   B │ A AND B │ A OR B │ NOT A\n' +
        '  ───────┼─────────┼────────┼──────\n' +
        '   0   0 │    0    │   0    │   1\n' +
        '   0   1 │    0    │   1    │   1\n' +
        '   1   0 │    0    │   1    │   0\n' +
        '   1   1 │    1    │   1    │   0',
      description: 'Every computer decision from calculators to video decoders builds directly out of truth-table combinations.',
    },
    workedExamples: [
      {
        problem: 'Convert decimal 197₁₀ into (a) Binary and (b) Hexadecimal, and verify your Hex answer back to Decimal.',
        steps: [
          'Divide 197 repeatedly by 2: 197÷2=98 r1; 98÷2=49 r0; 49÷2=24 r1; 24÷2=12 r0; 12÷2=6 r0; 6÷2=3 r0; 3÷2=1 r1; 1÷2=0 r1.',
          'Read remainders bottom-up: 11000101₂ (Verify: 128 + 64 + 4 + 1 = 197!).',
          'Group into 4-bit nibbles for Hex: [1100] [0101].',
          'Convert nibbles (8-4-2-1): 1100 = 8+4 = 12 (C); 0101 = 4+1 = 5  ──▶  C5₁₆!',
          'Verify Hex -> Dec: (12 × 16¹) + (5 × 16⁰) = 192 + 5 = 197₁₀.',
        ],
        answer: 'Binary = 11000101₂; Hexadecimal = C5₁₆.',
      },
      {
        problem: 'A smart farm water pump turns ON (1) if the Soil Moisture is Dry (D=1) AND either the Solar Battery is Charged (B=1) OR the Backup Switch is ON (S=1). Write the Boolean expression and evaluate when D=1, B=0, S=1.',
        steps: [
          'Boolean Expression: Pump = D AND (B OR S).',
          'Substitute D=1, B=0, S=1: First inside brackets (B OR S) = (0 OR 1) = 1.',
          'Then D AND 1 = (1 AND 1) = 1 (Pump turns ON cleanly!).',
        ],
        answer: 'Pump = D · (B + S); evaluates to 1 (Pump ON).',
      },
    ],
    keyPoints: [
      'Computers store and calculate everything as binary bits (0 and 1); 8 bits form 1 Byte.',
      'Repeated division by 2, 8, or 16 (reading remainders upwards) converts Decimal into Binary, Octal, or Hex.',
      'Grouping 4 binary bits converts rapidly into compact Hexadecimal (0–9, A–F).',
      'ASCII encodes English text in 7–8 bits; Unicode UTF-8 encodes all world scripts including Nigerian tone letters.',
      'AND, OR, and NOT logic gates form the fundamental switching building blocks of digital CPUs.',
    ],
    topicSummary:
      'Number-base conversions, storage hierarchies, text encoding, and Boolean logic gates bridge human instructions with binary electronic hardware.',
    practiceQuestions: [
      { question: 'Convert 77₁₀ into Binary (Base 2).', answer: '1001101₂', explanation: '64 + 8 + 4 + 1 = 77.' },
      { question: 'Convert the binary byte 10111110₂ directly into Hexadecimal.', answer: 'BE₁₆', explanation: '1011 = 11 = B; 1110 = 14 = E.' },
      { question: 'How many bytes are contained in 2 Kilobytes (2 KB)?', answer: '2,048 Bytes (16,384 bits).', explanation: '2 × 1,024 Bytes = 2,048 Bytes.' },
      { question: 'Why is Unicode UTF-8 preferred over 7-bit ASCII for modern Nigerian web apps?', answer: '7-bit ASCII supports only 128 English symbols, whereas Unicode encodes Yoruba, Igbo, Hausa hooked/dotted characters, and global emojis.', explanation: 'Prevents character corruption.' },
      { question: 'Complete the output of an AND gate and an OR gate when inputs are A=1 and B=0.', answer: 'A AND B = 0; A OR B = 1.', explanation: 'AND requires both 1s; OR needs only one 1.' },
      { question: 'Convert Hexadecimal 3A₁₆ to Decimal (Base 10).', answer: '58₁₀', explanation: '(3 × 16) + 10 = 48 + 10 = 58.' },
    ],
  },
  {
    id: 'sss-data-proc-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'First Term',
    order: 4,
    title: 'Types & Sources of Data',
    summary:
      'Primary vs Secondary data sources, Qualitative vs Quantitative (Discrete & Continuous), Structured vs Unstructured formats, data capture tools (OMR, OCR, MICR, Barcode/QR, Biometrics), and sampling bias checks.',
    readMinutes: 15,
    notes: [],
    introduction:
      'A sleek dashboard means nothing if built on sloppy data! Should a clinic use Primary patient interviews or Secondary census tables? Is heart rate Discrete or Continuous? Why does JAMB rely on Optical Mark Recognition (OMR) while banks clear paper cheques with Magnetic Ink (MICR)? Knowing exact data types, sources, and automated capture devices eliminates manual keying bottlenecks.',
    definitions: [
      { term: 'Primary vs Secondary Data', meaning: 'PRIMARY data is freshly collected firsthand for the current study (surveys, lab sensors, interviews); SECONDARY data already exists from prior collectors (NBS reports, World Bank tables, company ledgers).' },
      { term: 'Qualitative vs Quantitative Data', meaning: 'QUALITATIVE describes non-numeric traits/categories (gender, state of origin, eye colour); QUANTITATIVE measures numeric quantities (exam marks, salary, height).' },
      { term: 'Discrete vs Continuous Data', meaning: 'DISCRETE quantitative data takes countable whole values only (4 children, 28 desks); CONTINUOUS takes any fractional measurement on a scale (58.4 kg, 37.2 °C).' },
      { term: 'Structured vs Unstructured Data', meaning: 'STRUCTURED data fits neat rows and columns inside spreadsheets/SQL tables; UNSTRUCTURED data has no fixed grid (voice notes, CCTV videos, WhatsApp chats, raw PDFs).' },
      { term: 'OMR, OCR & MICR Scanners', meaning: 'OMR reads shaded exam bubbles (JAMB/WAEC); OCR turns scanned page text into editable Word letters; MICR reads magnetic iron-oxide account numbers printed along cheque bottoms!' },
    ],
    formulas: [
      { label: 'Data Capture Speed & Accuracy Hierarchy', expression: 'Manual Keyboard (~1–3% error rate)  <<  Barcode / QR / OMR / RFID (<0.01% error rate!)', notes: 'Direct machine capture cuts cashier and exam-marking errors almost to zero!' },
      { label: 'Data Type Quick Classifier', expression: 'Words/Labels ─▶ Qualitative  │  Whole Counts ─▶ Discrete  │  Measured Scales ─▶ Continuous', notes: 'Wait: ID codes like "0803..." are labels (Qualitative), NOT numbers you add or average!' },
    ],
    sections: [
      {
        heading: 'Choosing Primary vs Secondary Data & Avoiding Bias',
        paragraphs: [
          'Collecting Primary data directly via questionnaires, observation checklists, biometric sensors, or focus groups gives researchers 100% control over current facts—though it costs more time and money. Using Secondary data from the National Bureau of Statistics (NBS), Central Bank of Nigeria (CBN) bulletins, or school past registers saves months immediately, provided you verify when the data was gathered and whether sample definitions still match.',
          'Remember: biased data ruins analytics quietly ("Sampling Bias"). Polling only smartphone owners on social media omits rural farmers without data plans, distorting national election or poverty insights cleanly unless stratified field sampling reaches every demographic!',
        ],
      },
      {
        heading: 'Automated Data Capture Devices Across Everyday Life',
        paragraphs: [
          'Typing millions of bank cheques or product prices by keyboard would stall commerce immediately. Supermarkets swipe UPC/EAN Barcodes and QR Codes; examination boards run 10,000 OMR sheets per hour past optical sensors; Nigerian banks inspect cheque routing digits with MICR readers unaffected by ink smudges or coffee stamps; and NIMC/BVN centres capture fingerprints and irises via Biometric scanners.',
          'Even modern smartphones mix Structured logs (GPS lat/long, call duration seconds, battery %) with Unstructured media (camera JPEGs, voice memos), feeding diverse analytical pipelines.',
        ],
      },
    ],
    typesList: [
      { name: 'Numeric Quantitative Split', description: 'Discrete counts (students present, goals scored) vs Continuous measurements (height, rainfall mm, latency ms).', example: 'Never say "24.5 students"—counts are discrete!' },
      { name: 'Automated Capture Sensors', description: 'Barcode/QR scanners, OMR exam readers, OCR document scanners, MICR bank readers, RFID tags.', example: 'RFID toll tags scan passing highway trucks without stopping!' },
      { name: 'Data Structure Formats', description: 'Structured (SQL/CSV), Semi-Structured (JSON/XML tags), Unstructured (video/audio/photos).', example: 'JSON payloads carry API responses smoothly across web apps.' },
    ],
    characteristics: [
      'Phone numbers, NINs, and BVN codes look numeric yet behave as Qualitative identifiers—averaging NINs makes zero sense!',
      'Primary data reflects today’s exact reality; Secondary data offers cheap historical trends yet needs freshness checks.',
      'MICR magnetic ink remains readable even if a bank teller scribbles over the bottom of a cheque.',
      'OMR senses light reflection off shaded pencil ovals—not human handwriting.',
    ],
    advantages: [
      'Automated barcode/OMR/biometric capture cuts human typing mistakes by over 99%.',
      'Secondary official archives let analysts compare multi-decade economic trends instantly.',
      'Semi-structured JSON bridges rigid SQL tables with flexible mobile apps cleanly.',
    ],
    disadvantages: [
      'Primary field surveys demand heavy enumerator pay, transport, and data cleaning.',
      'OCR accuracy drops sharply on messy cursive handwriting or blurry low-res scans.',
      'Secondary data from biased internet blogs introduces silent falsehoods into reports.',
    ],
    table: {
      title: 'Automated Data Capture Technologies Comparison',
      headers: ['Device / Tech', 'What It Reads', 'Real-World Application', 'Standout Advantage'],
      rows: [
        ['OMR (Optical Mark)', 'Dark pencil/pen marks inside grid ovals', 'WAEC, JAMB, election surveys', 'Grades thousands of scripts per hour accurately'],
        ['OCR (Optical Char)', 'Printed/typed character shapes', 'Passport reading, digitizing old books', 'Converts flat paper scans into editable Word text'],
        ['MICR (Magnetic Ink)', 'Magnetized iron-oxide font characters', 'Bank clearing cheques', 'Forgery-resistant; reads through dirt/stamps'],
        ['Barcode / QR Reader', 'Black-white bar widths / 2D pixel squares', 'Supermarket POS, NAFDAC verification, URLs', 'Instant pricing lookup & QR links directly by phone'],
        ['Biometrics', 'Fingerprints, iris, facial geometry', 'BVN, NIN enrolment, staff timeclocks', 'Cannot be forgotten or lent like passwords!'],
      ],
    },
    diagram: {
      title: 'Classification Tree of Real-World Data',
      ascii:
        '                        [DATA TYPES]\n' +
        '              ╱                              ╲\n' +
        '             ▼                                ▼\n' +
        '    [Qualitative (Categories)]      [Quantitative (Numbers)]\n' +
        '    e.g., State, Gender, NIN         ╱                    ╲\n' +
        '                                    ▼                      ▼\n' +
        '                         [Discrete (Counts)]     [Continuous (Measured)]\n' +
        '                         e.g., 42 Students       e.g., 64.8 kg, 36.7 °C',
      description: 'Choosing correct charts and database column types starts by classifying data accurately along this tree.',
    },
    workedExamples: [
      {
        problem: 'Classify each dataset as (1) Primary/Secondary AND (2) Qualitative / Quantitative Discrete / Quantitative Continuous: (a) Nurse measuring a patient’s live temperature as 38.4 °C; (b) Economist downloading 2023 NBS inflation % table; (c) Counting 38 pupils inside SS1A; (d) Recording each pupil’s blood group (A, B, AB, O).',
        steps: [
          '(a) Nurse’s live thermometer -> Primary data + Quantitative Continuous (decimal temperature scale).',
          '(b) Downloaded NBS table -> Secondary data + Quantitative Continuous (% rate).',
          '(c) Counting 38 pupils -> Primary data + Quantitative Discrete (whole countable humans).',
          '(d) Blood groups -> Primary data + Qualitative (categorical labels).',
        ],
        answer: '(a) Primary/Continuous; (b) Secondary/Continuous; (c) Primary/Discrete; (d) Primary/Qualitative.',
      },
      {
        problem: 'Recommend the best automatic input technology for: (1) Grading 1.8 million JAMB multiple-choice papers overnight, (2) Checking authenticity on clearing bank cheques, and (3) Scanning a 300-page printed constitution into Microsoft Word.',
        steps: [
          '(1) JAMB multiple-choice -> OMR (Optical Mark Recognition).',
          '(2) Bank cheques -> MICR (Magnetic Ink Character Recognition).',
          '(3) Printed book into editable Word -> OCR (Optical Character Recognition).',
        ],
        answer: '(1) OMR, (2) MICR, (3) OCR.',
      },
    ],
    keyPoints: [
      'Primary data is gathered fresh firsthand; Secondary data reuses existing archives, bulletins, or records.',
      'Qualitative describes categories/labels; Quantitative splits into whole Discrete counts and measured Continuous scales.',
      'Structured tables store fixed rows/columns while Unstructured data holds videos, audio, and free documents.',
      'OMR reads shaded test ovals, OCR converts printed text scans, MICR clears magnetized cheques, and Barcodes/QR speed checkout.',
      'Check sample source, date, and potential bias before trusting any secondary dataset.',
    ],
    topicSummary:
      'Selecting accurate primary/secondary sources, distinguishing qualitative/discrete/continuous data, and deploying OMR, OCR, MICR, or biometric capture guarantees trustworthy inputs.',
    practiceQuestions: [
      { question: 'Give two differences between Primary Data and Secondary Data.', answer: 'Primary data is collected firsthand for the current task (fresh & tailored yet costly); Secondary data was gathered earlier by someone else (cheap & quick yet may be outdated).', explanation: 'Always check secondary publication dates.' },
      { question: 'Classify each as Discrete or Continuous: (i) Shoe sizes/weights in grams, (ii) Number of desktop PCs in a lab.', answer: '(i) Weight in grams = Continuous; (ii) Number of desktop PCs = Discrete.', explanation: 'Counts are whole discrete integers; weights measure continuously.' },
      { question: 'Why is a phone number like "08031234567" treated as Qualitative text rather than a Quantitative number in databases?', answer: 'Because phone digits act strictly as a contact identifier label—leading zero "0" matters and adding or averaging two phone numbers is meaningless.', explanation: 'Same applies to NIN, BVN, and matric numbers.' },
      { question: 'Distinguish OMR from OCR in document scanning.', answer: 'OMR detects only dark mark positions inside pre-printed boxes/ovals (exam sheets), while OCR recognizes actual letter/number shapes to build editable text.', explanation: 'OCR turns paper pages into searchable documents.' },
      { question: 'Explain one major security/accuracy reason why Nigerian banks print cheque account digits in MICR ink.', answer: 'Special magnetized iron-oxide ink resists easy forgery and remains machine-readable even when scribbled over or stamped.', explanation: 'Enables fast automated cheque clearing.' },
      { question: 'Give two examples each of Structured Data and Unstructured Data.', answer: 'Structured: Excel student score sheet, SQL bank ledger. Unstructured: WhatsApp voice note, CCTV camera video.', explanation: 'Structured fits neat tabular schemas cleanly.' },
    ],
  },
  {
    id: 'sss-data-proc-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'First Term',
    order: 5,
    title: 'Operating Systems & File Management',
    summary:
      'Functions of an Operating System (resource/CPU/memory/device/file/security management), OS types (Batch, Real-Time, Multi-tasking, Embedded, Network), CLI vs GUI, and hierarchical folder/path management + backups.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Without an Operating System (OS), expensive RAM, SSD drives, printers, and CPUs sit inert like dead bricks—apps wouldn’t even know how to draw a single letter on screen or save a homework file! Windows, Linux, Android, macOS, and iOS quietly juggle processor slices, guard user passwords, drive printers, and organize thousands of documents neatly inside hierarchical folders.',
    definitions: [
      { term: 'Operating System (OS)', meaning: 'Core system software acting as manager/intermediary between computer hardware and user applications (e.g., Windows 11, Ubuntu Linux, Android, macOS).' },
      { term: 'Multitasking vs Time-Sharing', meaning: 'MULTITASKING lets one user run Spotify, Chrome, and Excel concurrently by rapidly slicing CPU time; TIME-SHARING lets dozens of users share one powerful server simultaneously.' },
      { term: 'GUI vs CLI', meaning: 'GUI (Graphical User Interface) interacts via icons, windows, mice, and touchscreens; CLI (Command Line Interface) operates via typed text commands (Terminal, Bash, CMD) giving sysadmins blazing automation speed!' },
      { term: 'File Path & File Extension', meaning: 'PATH tracks exact directory location (e.g., C:\\School\\SS2\\notes.docx); EXTENSION (.docx, .xlsx, .png, .pdf, .exe) tells the OS which application opens the file.' },
      { term: 'Device Driver & Utility Software', meaning: 'A DRIVER translates OS instructions for specific hardware (printer/GPU); UTILITIES maintain system health (antivirus, disk defragmenter, file compressor ZIP, backup tools).' },
    ],
    formulas: [
      { label: 'Core Operating System Functions ("PM-FDS")', expression: '1. Processor (CPU) Scheduling  |  2. Memory (RAM) Allocation  |  3. File & Folder Management\n4. Device/Driver I/O Control  |  5. Security, Logins & User Interface (GUI/CLI)', notes: 'Mnemonic PM-FDS covers every classic OS exam question cleanly!' },
      { label: '3-2-1 Backup Golden Rule', expression: '3 Copies of Data  │  2 Different Media Types (e.g., SSD + External/USB)  │  1 Off-Site Copy (Cloud)', notes: 'Protects schools and businesses completely against ransomware, fire, or theft!' },
    ],
    sections: [
      {
        heading: 'How the Operating System Juggles Hardware & Apps',
        paragraphs: [
          'When you power on a laptop, firmware (BIOS/UEFI) runs POST (Power-On Self-Test) checks and boots the OS kernel into RAM. Instantly, the OS schedules CPU milliseconds across background music, browser tabs, and Word windows so nothing freezes; assigns protected RAM regions so one crashing app does not crash everything else; and communicates with printers or webcams through small Device Drivers.',
          'Operating Systems fit distinct workloads: Single-User Single-Tasking (tiny microwave controllers), Multi-Tasking Desktops/Phones (Windows, Android, Ubuntu), Multi-User Servers (Linux Ubuntu Server, Windows Server), and Real-Time Operating Systems (RTOS—split-second guaranteed responses inside car airbags, hospital ICU monitors, and aircraft autopilots!).',
        ],
      },
      {
        heading: 'Clean File Management, Extensions & Naming Hygiene',
        paragraphs: [
          'Dumping 500 loose files onto the Desktop destroys productivity and risks permanent loss. Hierarchical directory trees nest Root Drive (C:\\) -> Top Folders (Academic, Finance) -> Subfolders (2026_Term1) -> Descriptive Filenames (WAEC_DataProc_Notes_v2.pdf). Avoid cryptic names like "doc1_final_final2.docx" or illegal Windows symbols (< > : " / \\ | ? *).',
          'Know key file extensions cleanly: .docx (Word), .xlsx (Excel spreadsheet), .pptx (PowerPoint), .pdf (portable fixed-layout doc), .csv (comma-separated data table), .jpg/.png (images), .mp4 (video), and .exe/.apk (executable programs—NEVER open untrusted .exe email attachments!).',
        ],
      },
    ],
    typesList: [
      { name: 'Desktop & Mobile OS Leaders', description: 'Microsoft Windows, macOS, GNU/Linux (Ubuntu/Fedora), Google Android, Apple iOS.', example: 'Linux powers >95% of internet cloud servers and supercomputers thanks to open stability.' },
      { name: 'Real-Time OS (RTOS)', description: 'Deterministic millisecond guarantees where missing a deadline means failure.', example: 'Anti-lock car brakes (ABS), factory robots, pacemakers.' },
      { name: 'File System Utilities', description: 'ZIP compression, Disk Cleanup, Task Manager, CheckDisk, Ransomware/Antivirus Guard.', example: 'ZIP compression packs multiple school files smaller for fast WhatsApp/email sending.' },
    ],
    characteristics: [
      'System software (OS + utilities + drivers) manages the machine; Application software (Word, Chrome) serves user tasks.',
      'Linux paths use forward slashes (/home/ada/docs); Windows paths use drive letters & backslashes (C:\\Users\\Ada).',
      'Deleting a file moves it to Recycle Bin/Trash temporarily; Shift+Delete (or emptying Trash) unlinks disk pointers.',
      'Always keep file extensions visible so malware disguised as "Invoice.pdf.exe" stands out immediately!',
    ],
    advantages: [
      'GUI desktops let beginners print, browse, and organize folders effortlessly without memorizing commands.',
      'CLI terminal scripts automate renaming or backing up 10,000 server logs in two seconds.',
      'Multitasking OS virtual memory lets large apps run smoothly even when physical RAM fills.',
    ],
    disadvantages: [
      'Graphic GUIs consume more RAM and CPU overhead than lightweight headless Linux CLIs.',
      'Proprietary OS licences cost recurring fees unless switching to open-source Linux.',
      'Fragmented mechanical HDDs slow down over months without periodic maintenance/SSD upgrades.',
    ],
    table: {
      title: 'GUI vs CLI Interface & Common File Extensions',
      headers: ['Dimension / Extension', 'Details & Meaning', 'Primary Strength / Opening Program'],
      rows: [
        ['GUI (Windows / Android)', 'Icons, windows, menus, pointer/touch', 'Beginner-friendly; intuitive visual workflows'],
        ['CLI (Bash / PowerShell)', 'Text-only prompt commands', 'Ultra-fast scripting, remote SSH control, minimal RAM'],
        ['.pdf vs .docx', 'Portable fixed layout vs editable Word file', 'PDF preserves exact layout across all phones; DOCX edits'],
        ['.xlsx vs .csv', 'Formatted multi-sheet workbook vs plain comma text', 'CSV imports cleanly into ANY database/Python tool'],
        ['.exe / .apk', 'Windows installer / Android app package', 'Runs executable machine code—scan carefully for malware!'],
      ],
    },
    diagram: {
      title: 'Hierarchical Tree Directory & File Path',
      ascii:
        '  C:\\  (Root Directory)\n' +
        '  ├── Documents\\\n' +
        '  │     ├── School_2026\\\n' +
        '  │     │     ├── DataProc_T1.pdf     ──▶ Path: C:\\Documents\\School_2026\\DataProc_T1.pdf\n' +
        '  │     │     └── Scores.xlsx\n' +
        '  │     └── Budgets\\\n' +
        '  └── Backups\\',
      description: 'Logical tree folders isolate school projects, finances, and backups cleanly for fast search and synchronization.',
    },
    workedExamples: [
      {
        problem: 'A secretary saves a payroll list as "JanPayroll.xlsx" inside the "2026" folder, which lives inside "Finance" on drive D:. Write the full Windows file path, identify the file extension, and explain why saving ONLY on drive D: breaks the 3-2-1 backup rule.',
        steps: [
          'Full Windows File Path: D:\\Finance\\2026\\JanPayroll.xlsx.',
          'Extension: .xlsx (Microsoft Excel spreadsheet workbook).',
          'Backup Flaw: Keeping only ONE local copy on D: leaves zero defense if the laptop SSD fails, is stolen, or catches ransomware—violating 3 copies / 2 media / 1 off-site cloud backup!',
        ],
        answer: 'Path: D:\\Finance\\2026\\JanPayroll.xlsx; extension .xlsx; needs second USB/external drive plus off-site encrypted cloud backup.',
      },
      {
        problem: 'List five core management roles performed continuously by an Operating System.',
        steps: [
          '1. Processor (CPU) scheduling across active apps.',
          '2. Memory (RAM) allocation and isolation.',
          '3. File & hierarchical directory management on disks.',
          '4. Device driver & peripheral I/O coordination (printer, keyboard, Wi-Fi).',
          '5. Security access control (user logins, permissions) and GUI/CLI presentation.',
        ],
        answer: 'CPU scheduling, RAM management, File management, Device I/O control, and Security/UI.',
      },
    ],
    keyPoints: [
      'The Operating System manages CPU, RAM, Files, Devices, Security, and User Interface between hardware and apps.',
      'OS types span Single-user, Multi-tasking, Multi-user servers, Embedded, and split-second Real-Time OS (RTOS).',
      'GUI empowers easy visual use; CLI empowers high-speed server administration and batch automation.',
      'Inspect file extensions (.pdf, .docx, .xlsx, .csv, .exe) carefully to match apps and spot disguised malware.',
      'Protect important school and business folders using descriptive naming trees and the 3-2-1 backup rule.',
    ],
    topicSummary:
      'Understanding Operating System resource orchestration, CLI/GUI trade-offs, clean directory trees, file extensions, and backups keeps workstations fast, organized, and safe.',
    practiceQuestions: [
      { question: 'Define an Operating System and name two desktop and two mobile examples.', answer: 'System software managing computer hardware and running user apps; Desktop: Windows, Ubuntu Linux (or macOS); Mobile: Android, iOS.', explanation: 'Bridges apps and physical hardware.' },
      { question: 'State two key advantages of a Command Line Interface (CLI) over a Graphical User Interface (GUI).', answer: 'Consumes far less RAM/bandwidth and lets skilled admins automate repetitive bulk tasks cleanly with short scripts.', explanation: 'Essential for remote cloud servers.' },
      { question: 'What do the file extensions .csv, .pdf, and .png represent?', answer: '.csv = Comma-Separated Values data table; .pdf = Portable Document Format; .png = Portable Network Graphics lossless image.', explanation: 'Tells the OS which viewer/editor to launch.' },
      { question: 'Explain the role of a Device Driver and what happens when a new printer lacks one.', answer: 'A driver translates standard OS print commands into the printer’s specific hardware signals; without it, the OS cannot control the printer.', explanation: 'Hardware appears unrecognized or prints garbage.' },
      { question: 'Summarize the 3-2-1 backup strategy in plain terms.', answer: 'Keep at least 3 total copies of data, on 2 different storage media (e.g., laptop SSD + external USB), with 1 copy stored off-site (cloud).', explanation: 'Survives both theft and ransomware.' },
      { question: 'Where is a Real-Time Operating System (RTOS) mandatory instead of standard Windows?', answer: 'Time-critical embedded control like car airbag deployment, hospital ventilators, and aircraft flight control.', explanation: 'Delivers deterministic millisecond response deadlines.' },
    ],
  },
  {
    id: 'sss-data-proc-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'First Term',
    order: 6,
    title: 'Word Processing & Office Productivity',
    summary:
      'Word processors (MS Word, LibreOffice Writer, Google Docs), formatting hierarchy, Styles & automatic Table of Contents, Headers/Footers, Mail Merge, Track Changes, and keyboard productivity shortcuts.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Typing an entire 40-page WAEC project manual letter-by-letter using spaces to centre titles and manually typing page numbers onto a Table of Contents turns every tiny edit into hours of painful re-typing! Mastering professional Word Processing—Styles, Page Breaks, Tables, Mail Merge, Track Changes, and keyboard shortcuts—produces crisp, publication-grade business letters and reports in minutes.',
    definitions: [
      { term: 'Word Processor', meaning: 'Application software designed for creating, editing, formatting, reviewing, and printing text-rich documents (e.g., Microsoft Word, Google Docs, LibreOffice Writer).' },
      { term: 'Word Wrap vs Hard Return', meaning: 'Word Wrap automatically flows text down to the next line at the margin—never press ENTER mid-paragraph; press ENTER ONLY to start a true new paragraph!' },
      { term: 'Document Styles (Heading 1, Normal)', meaning: 'Reusable formatting templates uniting font, spacing, and hierarchy—allowing instant global restyling AND one-click automatic Table of Contents generation!' },
      { term: 'Mail Merge', meaning: 'Powerful automation linking ONE standard letter/certificate template (Main Document) with a student/customer spreadsheet list (Data Source) to auto-generate 500 personalized letters instantly!' },
      { term: 'Header & Footer', meaning: 'Repeating top and bottom margin zones across pages holding document titles, school crests, dates, or auto-incrementing page numbers.' },
    ],
    formulas: [
      { label: 'Essential Productivity Shortcut Pack', expression: 'Ctrl+C Copy │ Ctrl+X Cut │ Ctrl+V Paste │ Ctrl+Z Undo │ Ctrl+S Save │ Ctrl+B/I/U Bold/Italic/Underline\nCtrl+F Find │ Ctrl+H Find & Replace │ Ctrl+Enter Page Break │ Ctrl+P Print', notes: 'Learning keyboard shortcuts doubles office typing speed immediately!' },
      { label: 'Mail Merge Core Equation', expression: 'Form Letter Template (with <<Merge Fields>>) + Excel/CSV List = Personalized Batch Output!', notes: 'Zero manual re-typing of 500 names or exam fees!' },
    ],
    sections: [
      {
        heading: 'Clean Document Structure vs Amateur Typing Habits',
        paragraphs: [
          'Spot an amateur Word document instantly: multiple blank ENTER presses pushing a chapter down instead of Ctrl+Enter Page Breaks, Spaces used instead of Center/Right Alignment or Tabs, and manual bold headings instead of real Heading 1 / Heading 2 Styles. When you apply real Styles consistently, one click inserts a hyperlinked Table of Contents whose page numbers update automatically whenever paragraphs move!',
          'Similarly, professional layouts separate sections cleanly using Section Breaks (allowing Portrait pages for essays alongside a Landscape page for a wide financial table inside ONE file!), apply uniform 1.15–1.5 line spacing, run Spell/Grammar checks carefully (never blindly—spelling "form" instead of "from" beats red squiggles!), and export final sharable files as PDF so fonts never shift across computers.',
        ],
      },
      {
        heading: 'Collaboration (Track Changes) & Mail Merge Automation',
        paragraphs: [
          'When principals, editors, or team members revise contracts or research papers, turning on Track Changes records every insertion and deletion in colour alongside margin Comments—letting the author Accept or Reject each edit transparently instead of emailing conflicting "Essay_v5_bello.docx" clones.',
          'For school fee reminders, parent newsletters, or award certificates, Mail Merge connects a Main Document containing placeholders like «Parent_Name» and «Balance_Due» directly to an Excel roster—producing hundreds of accurate individualized PDFs or printed envelopes cleanly in seconds.',
        ],
      },
    ],
    typesList: [
      { name: 'Desktop vs Cloud Word Processors', description: 'Microsoft Word / LibreOffice Writer (offline full-featured) vs Google Docs (live co-editing).', example: 'Google Docs saves continuously to cloud and lets multiple students edit simultaneously.' },
      { name: 'Alignment Modes', description: 'Left (default letters), Center (titles), Right (dates/numbers), Justified (clean newspaper/textbook edges).', example: 'Justified paragraphs align neatly against both left and right margins.' },
      { name: 'Merge Output Destinations', description: 'Individual printed letters, personalized email blasts, or address labels/envelopes.', example: 'Generates 300 graduation certificates accurately from one Excel sheet.' },
    ],
    characteristics: [
      'Always use Ctrl+Enter Page Breaks instead of hitting Enter 15 times to push headings onto a new page.',
      'Heading Styles drive Navigation Panes and auto-updating Tables of Contents.',
      'Save drafts locally AND in cloud/PDF before submitting final official letters.',
      'Find & Replace (Ctrl+H) swaps outdated dates, names, or double spaces across 100 pages instantaneously.',
    ],
    advantages: [
      'Re-editing paragraphs requires zero re-typing of earlier clean pages unlike typewriters.',
      'Mail Merge eliminates tedious copy-paste name typos across bulk school circulars.',
      'Track Changes and Comments create clear accountable audit trails during group projects.',
    ],
    disadvantages: [
      'Proprietary .docx layouts sometimes shift subtly when opened in older mismatched software unless exported as PDF.',
      'Blindly trusting Spellcheck misses real English homophones ("their/there", "weather/whether").',
      'Heavy unresized photos bloat Word files past email attachment caps.',
    ],
    table: {
      title: 'Word Processing Tools & Professional Purposes',
      headers: ['Feature / Tool', 'What It Automates', 'Amateur Mistake It Prevents'],
      rows: [
        ['Ctrl+Enter (Page Break)', 'Starts next section cleanly on top of new page', 'Using 10 blank Enter lines that break when text shifts'],
        ['Heading Styles + TOC', 'Formats headings + auto-generates Table of Contents', 'Manually typing wrong page numbers inside TOC'],
        ['Mail Merge', 'Injects spreadsheet rows into letter templates', 'Hand-typing 400 parent fee bills individually'],
        ['Track Changes', 'Highlights edits & author margin notes', 'Overwriting teammates’ paragraphs untracked'],
        ['Export to PDF', 'Locks exact fonts, margins, and pagination', 'Broken tables when opened on phones or cybercafé PCs'],
      ],
    },
    diagram: {
      title: 'How Mail Merge Generates 500 Letters Automatically',
      ascii:
        '  [Data Source: Excel Table]            [Main Template Document]\n' +
        '  Name      │ Class │ Balance           "Dear <<Name>> in <<Class>>,\n' +
        '  Ada Obi   │ SS2   │ ₦12,000    ───▶    Please clear balance: <<Balance>>"\n' +
        '  Musa Bala │ SS1   │ ₦8,500                      │\n' +
        '                                                  ▼\n' +
        '                         [Merged Output: Letter 1 (Ada), Letter 2 (Musa)...]',
      description: 'Combining one template with structured tabular records produces error-free personalized batches instantly.',
    },
    workedExamples: [
      {
        problem: 'A school bursar needs to send personalized fee reminder letters to 420 parents whose names, student classes, and balances sit in "Fees2026.xlsx". Name the Word feature required, list the two input files, and describe the four workflow steps.',
        steps: [
          'Feature Required: Mail Merge.',
          'Two Inputs: (1) Main Document (standard reminder letter in Word); (2) Data Source (Fees2026.xlsx spreadsheet).',
          'Workflow: 1) Write main template letter; 2) Select Recipients -> link Fees2026.xlsx; 3) Insert <<Parent_Name>>, <<Class>>, and <<Balance>> merge fields; 4) Preview Results to check alignment, then Finish & Merge to Print/PDF.',
        ],
        answer: 'Use Mail Merge linking the Word template to Fees2026.xlsx via inserted merge fields, preview, and merge all 420 letters.',
      },
      {
        problem: 'Why should an author insert a Page Break (Ctrl+Enter) instead of pressing Enter ten times before Chapter 2, and why export final submissions as PDF?',
        steps: [
          'Page Break advantage: If you later add or delete lines in Chapter 1, Chapter 2 stays locked neatly at the very top of a fresh page instead of sliding halfway down!',
          'PDF advantage: PDF embeds layout and fonts permanently so printers, phones, and different Word versions display identical pages.',
        ],
        answer: 'Page Breaks keep chapters locked cleanly to page tops during edits, while PDF freezes fonts and formatting universally.',
      },
    ],
    keyPoints: [
      'Word processors provide editing, formatting, tables, spellcheck, collaboration, and PDF export.',
      'Use Heading Styles + Page Breaks + Word Wrap cleanly instead of blank lines and manual spaces.',
      'Mail Merge joins one template letter with an Excel/CSV recipient list to personalize hundreds of outputs fast.',
      'Track Changes logs every revision for clean editorial approval; Find & Replace (Ctrl+H) fixes bulk terms fast.',
      'Export final official documents to PDF to guarantee identical layout across every screen and printer.',
    ],
    topicSummary:
      'Commanding Styles, Page Breaks, Mail Merge, Track Changes, and keyboard shortcuts turns word processors into rapid, professional publishing engines.',
    practiceQuestions: [
      { question: 'Define Mail Merge and give two practical examples outside schools.', answer: 'Automated blending of one template document with a tabular data source to generate individualized documents; e.g., company payroll slips, event invitation badges, or bank statements.', explanation: 'Eliminates repetitive manual typing.' },
      { question: 'What is "Word Wrap", and when should a typist press the Enter key?', answer: 'Automatic wrapping of words onto the next line at the right margin; press Enter ONLY when ending a paragraph or list item.', explanation: 'Lets text reflow smoothly when margins change.' },
      { question: 'Give the exact keyboard shortcuts for: (a) Undo, (b) Find & Replace, (c) Save, (d) Insert Page Break.', answer: '(a) Ctrl+Z, (b) Ctrl+H, (c) Ctrl+S, (d) Ctrl+Enter.', explanation: 'Core Windows/Word productivity bindings.' },
      { question: 'Name two benefits of applying built-in Heading 1 / Heading 2 Styles across a long project report.', answer: 'Enables one-click auto-updating Table of Contents and ensures fast global font/colour consistency across all chapters.', explanation: 'Plus collapsible outline navigation.' },
      { question: 'Why might Spellcheck still let a wrong word slip into an official letter?', answer: 'Because Spellcheck does not flag correctly spelled words used in the wrong grammatical context (e.g., "their" vs "there", "manager" vs "manger").', explanation: 'Human proofreading remains indispensable.' },
      { question: 'How does Track Changes help two co-authors editing the same contract?', answer: 'Records every addition, deletion, and margin comment by author so both parties review and selectively accept or reject changes safely.', explanation: 'Prevents silent overwrites.' },
    ],
  },
  {
    id: 'sss-data-proc-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'First Term',
    order: 7,
    title: 'Spreadsheets & Data Analysis',
    summary:
      'Worksheet anatomy (Workbooks, Rows, Columns, Cell Addresses & Ranges), Relative vs Absolute ($A$1) referencing, core Excel functions (SUM, AVERAGE, MAX, MIN, COUNT, IF, VLOOKUP), sorting/filtering, and Chart selection.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every accountant, school exam officer, inventory keeper, and data analyst relies daily on electronic spreadsheets (Microsoft Excel, Google Sheets, LibreOffice Calc)! Unlike static calculators, one well-written formula (=SUM, =AVERAGE, =IF, =VLOOKUP) recalculates an entire 500-student broadsheet or monthly profit ledger instantaneously the moment a single score changes!',
    definitions: [
      { term: 'Cell, Cell Address & Range', meaning: 'Intersection of Column (letter, e.g., B) and Row (number, e.g., 5) forming Cell Address B5; a Range spans a rectangular block written with a colon (e.g., B2:B25).' },
      { term: 'Formula vs Function', meaning: 'Every expression begins with "=": a FORMULA uses manual arithmetic operators (=B2+B3*0.1), whereas a FUNCTION uses a built-in keyword command (=SUM(B2:B20), =AVERAGE(C2:C20)).' },
      { term: 'Relative vs Absolute Reference ($)', meaning: 'RELATIVE reference (B2) adjusts automatically when copied down rows (B3, B4...); ABSOLUTE reference ($D$1) locks row/column firmly with dollar signs so VAT % or exchange rates NEVER shift during AutoFill!' },
      { term: 'Conditional =IF Function', meaning: 'Logical test returning one value if TRUE and another if FALSE: =IF(Score>=50, "PASS", "FAIL").' },
      { term: 'Chart Types (Bar, Line, Pie)', meaning: 'Visual summary diagrams: Bar/Column compares categories; Line tracks trends across time; Pie displays parts/percentages of ONE 100% whole!' },
    ],
    formulas: [
      { label: 'Essential WAEC / Industry Excel Functions', expression: '=SUM(B2:B10)       =AVERAGE(B2:B10)       =MAX(B2:B10)       =MIN(B2:B10)\n=COUNT(B2:B10)     =IF(D2>=50,"PASS","FAIL")     =VLOOKUP(A2, $F$2:$G$10, 2, FALSE)', notes: 'ALWAYS start every formula or function with an equals sign (=), or Excel treats it as plain text!' },
      { label: 'Operator Precedence (BODMAS/PEMDAS)', expression: 'Parentheses ()  ──▶  Exponents ^  ──▶  Multiply * & Divide /  ──▶  Add + & Subtract −', notes: '=A1+B1/2 divides B1 first unless written =(A1+B1)/2!' },
    ],
    sections: [
      {
        heading: 'Mastering Cell References, Formulas & Functions',
        paragraphs: [
          'Spreadsheet power hinges on dynamic cell coordinates rather than hardcoded numbers: writing =B2*C2 (Quantity × Unit Price) instead of =5*200 means editing Quantity updates Total instantly! Dragging the small square Fill Handle copies that formula down 1,000 rows automatically (Relative Referencing).',
          'However, when multiplying 100 product prices by ONE shared tax cell sitting at $F$1 (7.5% VAT), forgetting dollar signs shifts F1 downward into empty F2, F3, producing zeros! Locking $F$1 (Absolute Reference—press F4 on PC!) keeps every single row multiplying cleanly by the exact tax cell.',
        ],
      },
      {
        heading: 'Sorting, Filtering, Error Codes & Choosing the Right Chart',
        paragraphs: [
          'Spreadsheets transform chaotic tables cleanly: Sort ranks students highest-to-lowest average; AutoFilter isolates only "SS2" or "Balance > 0" rows without deleting anything; and Conditional Formatting highlights failing scores (<40) automatically in red. Know classic Excel errors too: #DIV/0! (dividing by zero), #VALUE! (adding text to numbers), #NAME? (misspelled function name like =AVRG), and #### (column simply too narrow to display the number—widen the column!).',
          'Match charts thoughtfully to story: use a Line Chart for monthly rainfall or exchange-rate time trends, a Column/Bar Chart to compare subject scores across classes, and a Pie Chart strictly for fractional shares summing to 100% (max 5–6 slices).',
        ],
      },
    ],
    typesList: [
      { name: 'Statistical & Math Functions', description: 'SUM, AVERAGE, COUNT, COUNTA (non-blank text+numbers), MAX, MIN, ROUND.', example: 'COUNT counts numbers only; COUNTA counts both names and numbers!' },
      { name: 'Logical & Lookup Functions', description: 'IF, COUNTIF, SUMIF, VLOOKUP / XLOOKUP.', example: '=COUNTIF(E2:E40, "PASS") counts passing students instantly!' },
      { name: 'Common Error Messages', description: '#### (narrow column), #DIV/0! (zero divisor), #NAME? (typo), #REF! (deleted linked cell).', example: 'Double-clicking the column divider fixes #### immediately.' },
    ],
    characteristics: [
      'Every formula and built-in function MUST begin with "=".',
      'Colon (:) denotes a contiguous range (A1:A10); comma (,) separates discrete arguments.',
      'Lock constant tax rates, pass marks, or conversion factors with $ ($A$1) before dragging AutoFill.',
      'Numbers align RIGHT by default while text labels align LEFT—helping spot stray text digits fast!',
    ],
    advantages: [
      'Zero re-calculation errors once clean formulas replace manual pocket calculators.',
      '"What-If" analysis immediately previews how a 10% feed hike impacts annual net profit.',
      'Clean Sort, Filter, PivotTables, and Charts make executive reports crystal clear.',
    ],
    disadvantages: [
      'Silent formula reference bugs (omitted $ lock or truncated SUM range) cause massive financial mistakes if unchecked.',
      'Not built for huge multi-million-row multi-user concurrency compared with relational SQL databases.',
      'Accidentally sorting ONE single column without expanding selection scrambles names against wrong scores!',
    ],
    table: {
      title: 'Excel Function & Error Code Quick Reference',
      headers: ['Syntax / Code', 'Meaning / Behavior', 'Typical School or Shop Example'],
      rows: [
        ['=SUM(C2:C15)', 'Adds all numeric values in range', 'Total monthly sales revenue'],
        ['=AVERAGE(D2:D30)', 'Arithmetic mean ignoring blank cells', 'Class Biology test mean score'],
        ['=IF(E2>=45,"Pass","Fail")', 'Branches output via logical condition', 'Automatic student promotion check'],
        ['#DIV/0!', 'Formula divides by 0 or blank cell', 'Wrap inside =IFERROR(..., 0) safely'],
        ['####', 'Column width too narrow for number/date', 'Drag column header boundary wider'],
      ],
    },
    diagram: {
      title: 'Spreadsheet Worksheet Layout & $ Lock Behavior',
      ascii:
        '      │     A     │     B     │     C     │         D         │     E (VAT=7.5%)\n' +
        '  ────┼───────────┼───────────┼───────────┼───────────────────┼──────────────────\n' +
        '   1  │ Item      │ Price     │ Qty       │ Net (=B2*C2)      │ Tax (=D2*$E$1)  [Locked $E$1!]\n' +
        '   2  │ Book      │ 1500      │ 4         │ 6000              │ 450\n' +
        '   3  │ Pen       │ 200       │ 10        │ 2000              │ 150             (Still uses $E$1!)',
      description: 'Relative cells D2->D3 advance down rows cleanly while absolute $E$1 stays pinned on the shared tax cell.',
    },
    workedExamples: [
      {
        problem: 'In an Excel sheet: B2=40 (Test) and C2=45 (Exam). Cell $F$1 holds the pass mark 50. Write formulas in: (a) D2 for Total Score, (b) E2 returning "PASS" or "FAIL" using absolute pass mark, and (c) D15 to find the highest Total across D2:D14.',
        steps: [
          '(a) Cell D2 Total: =B2+C2 (or =SUM(B2:C2)), which evaluates to 85.',
          '(b) Cell E2 Result: =IF(D2>=$F$1, "PASS", "FAIL"). Locking $F$1 ensures AutoFill works cleanly down to E14!',
          '(c) Cell D15 Highest Total: =MAX(D2:D14).',
        ],
        answer: '(a) =SUM(B2:C2); (b) =IF(D2>=$F$1,"PASS","FAIL"); (c) =MAX(D2:D14).',
      },
      {
        problem: 'A manager drags =B2*E1 down a price table and cells below show 0! Explain why and fix the formula, plus diagnose a neighbour column printing "####".',
        steps: [
          'Why 0 appeared: E1 was relative, so row 3 became =B3*E2 (multiplying by blank cell E2 = 0!).',
          'Fix: Lock the shared rate cell as =B2*$E$1 before dragging down.',
          '"####" Fix: Numbers are intact, simply widen the column width to fit all digits!',
        ],
        answer: 'Fix relative drift with =B2*$E$1; widen the column to clear "####".',
      },
    ],
    keyPoints: [
      'A spreadsheet workbook holds worksheets built from columns (A, B...), rows (1, 2...), cells (B4), and ranges (B4:B20).',
      'Always open formulas with "=" and remember parentheses () when controlling BODMAS order.',
      'Use Relative references (B2) to advance across rows and Absolute $ references ($E$1) to lock shared constants.',
      'Core functions SUM, AVERAGE, MAX, MIN, COUNT, IF, and VLOOKUP handle 90% of practical data tasks.',
      'Match charts cleanly: Line for time trends, Bar/Column for category comparisons, Pie for percentage shares.',
    ],
    topicSummary:
      'Spreadsheet formulas, $ absolute locking, conditional functions, error troubleshooting, and matched charts deliver fast, reliable quantitative analysis.',
    practiceQuestions: [
      { question: 'Write an Excel function to compute the average of cells C4 through C28.', answer: '=AVERAGE(C4:C28)', explanation: 'Begins with = and uses colon range syntax.' },
      { question: 'Distinguish cleanly between Relative Cell Reference (A2) and Absolute Cell Reference ($A$2).', answer: 'A2 changes row/column automatically when copied to another cell; $A$2 remains strictly locked onto cell A2 everywhere.', explanation: 'Essential when multiplying rows by one fixed tax/exchange cell.' },
      { question: 'What causes #DIV/0! and #NAME? errors in spreadsheets?', answer: '#DIV/0! occurs when dividing by zero or an empty cell; #NAME? occurs when a function name or cell label is misspelled.', explanation: 'Double-check spelling like AVERAGE vs AVRG.' },
      { question: 'Which chart type suits (a) monthly rainfall across 12 months and (b) market share percentages of 4 telecom brands?', answer: '(a) Line chart (time series); (b) Pie chart (percentage parts of one 100% total).', explanation: 'Line highlights continuous temporal rise/fall cleanly.' },
      { question: 'Write an =IF formula in F2 that gives "10% Bonus" if sales in E2 exceed 100,000, otherwise "Standard".', answer: '=IF(E2>100000, "10% Bonus", "Standard")', explanation: 'Follows =IF(condition, value_if_true, value_if_false).' },
      { question: 'Why is sorting just one isolated column inside a multi-column grade sheet dangerous?', answer: 'Sorting one column alone rearranges scores without moving student names alongside them, permanently mismatching students’ marks!', explanation: 'Always select the entire table header-to-bottom first.' },
    ],
  },
  {
    id: 'sss-data-proc-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'First Term',
    order: 8,
    title: 'Presentation Graphics Design',
    summary:
      'Presentation software (PowerPoint, Google Slides, Canva), slide layouts & Master Slides, typography/contrast rules (6×6 Rule), embedded charts/multimedia, subtle Transitions vs Animations, and confident delivery habits.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Have you ever sat bored in a hall squinting at a PowerPoint slide packed wall-to-wall with tiny paragraphs in neon yellow over white while the presenter turns their back reading every word aloud? Bad slides ruin brilliant research! Clean Presentation Graphics Design turns dense data into crisp visual slides—combining Master Slide templates, high-contrast typography, matched charts, and restrained transitions so audiences stay glued to YOUR voice.',
    definitions: [
      { term: 'Presentation Software', meaning: 'Applications used to assemble visual slide decks combining text, diagrams, charts, audio, and transitions for live talks (e.g., MS PowerPoint, Google Slides, Apple Keynote).' },
      { term: 'Slide Master', meaning: 'Parent blueprint slide controlling shared fonts, colour themes, school/company logos, and footers across EVERY slide automatically—edit once, update 50 slides instantaneously!' },
      { term: 'Transition vs Animation', meaning: 'TRANSITION controls how one entire SLIDE swaps to the next (e.g., Fade, Push); ANIMATION controls how individual ELEMENTS (bullets, charts) appear or move inside a single slide!' },
      { term: '6×6 Rule (Visual Economy)', meaning: 'Design guideline keeping slides clean: maximum ~6 concise bullet lines per slide and ~6 words per bullet—never full prose paragraphs!' },
      { term: 'Speaker Notes & Presenter View', meaning: 'Private script notes hidden below each slide—visible strictly on the speaker’s laptop screen during projection, keeping public slides clean while guiding the presenter.' },
    ],
    formulas: [
      { label: 'Readable Hall Typography Rule', expression: 'Title ≥ 32–44 pt Bold  │  Body Bullets ≥ 24–28 pt  │  Contrast: Dark-on-Light OR White-on-Deep-Navy', notes: 'Wait-tested rule: step back 2 metres from your laptop—if text blurs, the back row in a hall CANNOT read it!' },
      { label: 'Transition vs Animation Distinction', expression: 'Slide-to-Slide Change = TRANSITION  │  Object-on-Slide Motion = ANIMATION', notes: 'Classic exam comparison question—never mix them up!' },
    ],
    sections: [
      {
        heading: 'Visual Hierarchy, Contrast & Avoiding Slide Overload',
        paragraphs: [
          'Your slides support your speech—they are NOT a printed textbook! Replacing walls of 12-point prose with short scannable phrases (6×6 Rule), one clear chart or photo per slide, and generous blank whitespace gives listeners immediate clarity while forcing their attention onto your spoken explanations.',
          'Before presenting, apply a clean Slide Master with maximum 2 font families (clean sans-serif like Calibri/Inter/Segoe UI works best on projectors), test dark-text-on-light or bright-white-on-dark contrast, and store detailed stats or full scripts strictly inside Speaker Notes instead of cluttering the screen.',
        ],
      },
      {
        heading: 'Purposeful Charts, Transitions & Reliable Delivery',
        paragraphs: [
          'Use subtle, consistent Transitions (simple Fade or Wipe across the whole deck) rather than dizzying checkerboard spirals on every click! Animate complex diagrams stepwise ("Appear one bullet at a time") ONLY to prevent listeners from reading ahead before you explain point one.',
          'Always carry both an editable .pptx AND an offline PDF export onto a flash drive (plus cloud backup), arrive early to check projector cable resolution (16:9 widescreen vs 4:3), and face your audience rather than talking at the whiteboard screen!',
        ],
      },
    ],
    typesList: [
      { name: 'Standard Slide Layouts', description: 'Title Slide, Title + Content, Two Content Comparison, Blank Canvas, Picture + Caption.', example: 'Two Content frames compare "Manual vs Digital Processing" cleanly side-by-side.' },
      { name: 'Presentation View Modes', description: 'Normal View (edit), Slide Sorter (drag-reorder grid), Notes Page, Slide Show (F5 full screen).', example: 'F5 launches from Slide 1; Shift+F5 launches from your current slide!' },
      { name: 'Visual Restraint Dos & Don’ts', description: 'Short headlines, readable >24 pt type, high contrast, one cohesive icon/chart style.', example: 'Avoid rainbow fonts, clashing clipart, or spinning laser text animations.' },
    ],
    characteristics: [
      'Master Slide edits cascade uniform logos, fonts, and page numbers automatically across the whole presentation.',
      'Transitions sit BETWEEN slides; Animations operate ON objects inside one slide.',
      'Presenter View shows current slide, next slide preview, timer, and private Speaker Notes simultaneously.',
      'High contrast between background and text matters ten times more on dim classroom projectors than bright laptops!',
    ],
    advantages: [
      'Visual charts, photos, and crisp diagrams boost audience memory retention dramatically over dry speech.',
      'Slide Master ensures brand consistency across team-built slide decks.',
      'Non-linear hyperlinks/action buttons turn decks into interactive kiosks or quizzes.',
    ],
    disadvantages: [
      'Reading verbatim off crowded "Death-by-PowerPoint" slides loses audience eye contact immediately.',
      'Excessive bouncing sound effects and video clips bloat files and distract from core arguments.',
      'Custom desktop fonts disappear on strange hall computers unless embedded or backed up as PDF.',
    ],
    table: {
      title: 'Slide Design: Effective Practice vs Common Pitfalls',
      headers: ['Design Element', 'Weak / Cluttered Slide', 'Clean High-Impact Slide'],
      rows: [
        ['Text Density', 'Full 150-word copied paragraph in 14 pt', '4 crisp bullets ≤ 6 words each in 26 pt + Speaker Notes'],
        ['Colour Contrast', 'Yellow text over photo / red on blue', 'Crisp Charcoal on Cream OR White on Deep Navy'],
        ['Motion Effects', 'Spinning letters & loud swoosh chimes', 'Clean uniform Fade transition + quiet Appear bullets'],
        ['Data Display', 'Huge 12-column tiny Excel paste', 'Simplified 4-bar chart highlighting key growth takeaway'],
        ['Branding Setup', 'Manually pasting school logo onto 30 slides', 'Inserted ONCE inside Slide Master header/footer'],
      ],
    },
    diagram: {
      title: 'Presenter View Dual-Screen Architecture',
      ascii:
        ' [PROJECTOR SCREEN (Audience Sees)]        [PRESENTER LAPTOP (Speaker Sees)]\n' +
        ' ┌─────────────────────────────────┐      ┌─────────────────────┬──────────────┐\n' +
        ' │    CLEAN SLIDE 4 CONTENT        │      │  Current Slide 4    │  Next Slide  │\n' +
        ' │    • Big Title (36 pt)          │      ├─────────────────────┴──────────────┤\n' +
        ' │    • Clear Chart / 4 Bullets    │      │  Timer: 04:12 │ Private Speaker    │\n' +
        ' └─────────────────────────────────┘      │  Notes script hidden from crowd!   │\n' +
        '                                          └────────────────────────────────────┘',
      description: 'Presenter View keeps detailed talking points and upcoming slides visible privately while projecting uncluttered visuals.',
    },
    workedExamples: [
      {
        problem: 'A student builds a 25-slide biology seminar deck, then her teacher asks her to place the school logo at the top-right corner and switch every heading from Arial to Calibri. Explain the fastest single-edit method and distinguish Transition from Animation for her deck.',
        steps: [
          'Fastest Global Edit: Open View -> Slide Master, select the top parent master slide, paste the school logo once in the top-right corner, set heading font to Calibri, and Close Master View—all 25 slides update immediately!',
          'Transition vs Animation: Use a subtle Fade Slide Transition cleanly between Slide 1 -> Slide 2, and use simple Appear Animation on Slide 5 bullets so each food-chain level reveals only as she speaks.',
        ],
        answer: 'Edit the parent Slide Master once to update all 25 slides automatically; Transitions switch slides while Animations reveal objects inside a slide.',
      },
      {
        problem: 'Identify three design faults if Slide 3 displays a 140-word copied paragraph in 14 pt light green text over a busy garden photograph.',
        steps: [
          '1. Text Overload: Violates the 6×6 rule—audiences read slowly instead of listening.',
          '2. Tiny Font Size: 14 pt vanishes past row 3 in any classroom or hall (minimum body ≥ 24 pt).',
          '3. Terrible Contrast: Light green letters vanish against bright patchy photograph leaves.',
        ],
        answer: 'Violates 6×6 density, uses unreadable 14 pt text, and suffers severe low-contrast clutter over a busy photo.',
      },
    ],
    keyPoints: [
      'Presentation tools (PowerPoint, Google Slides) turn outlines and data into visual slides backing live talks.',
      'Slide Master enforces consistent logos, colour palettes, and typography across entire decks from one edit.',
      'Obey the 6×6 Rule, keep body text ≥ 24 pt, and verify high colour contrast for projector clarity.',
      'Transitions animate swaps BETWEEN slides; Animations control elements ON a single slide.',
      'Store full scripts inside Speaker Notes, carry PDF backups, and speak to your audience—never the wall!',
    ],
    topicSummary:
      'Effective presentation design pairs Slide Master consistency, high-contrast scannable layouts, concise data charts, and restrained transitions with confident audience engagement.',
    practiceQuestions: [
      { question: 'Distinguish sharply between a Slide Transition and an Object Animation.', answer: 'A Transition controls the visual effect moving from one whole slide to the next; an Animation controls how individual text bullets, shapes, or charts move inside a single slide.', explanation: 'Keep both subtle and purposeful.' },
      { question: 'Explain the purpose of the Slide Master in PowerPoint.', answer: 'It acts as a central template slide where changing logos, background colours, or heading fonts updates every connected slide across the deck instantaneously.', explanation: 'Saves repetitive slide-by-slide manual edits.' },
      { question: 'State the 6×6 Rule in presentation slide design.', answer: 'Keep each slide clean with roughly a maximum of 6 bullets and ~6 concise words per bullet.', explanation: 'Leaves breathing space and stops audiences from reading essays.' },
      { question: 'What keyboard shortcut starts Slide Show mode from (a) Slide 1 and (b) the current slide?', answer: '(a) F5 starts from Slide 1; (b) Shift+F5 starts from the currently selected slide.', explanation: 'Quick presenter shortcut during live QA jumps.' },
      { question: 'How does Presenter View help a speaker without cluttering what the audience sees?', answer: 'It displays private Speaker Notes, elapsed timer, and the upcoming slide on the presenter’s laptop while projecting only clean visual slides to the crowd.', explanation: 'Eliminates reading paper cue cards or crowding slides.' },
      { question: 'Why should speakers always back up a .pptx file as a .pdf before a live talk?', answer: 'PDF preserves exact layout and fonts cleanly even if the venue computer runs incompatible software or lacks custom fonts.', explanation: 'Plus avoids catastrophic last-minute slide scramble.' },
    ],
  },
];
