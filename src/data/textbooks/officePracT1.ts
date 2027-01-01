import type { ExtraSubjectTopic } from '../../types';

export const OFFICE_PRAC_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-office-prac-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-office-prac',
    term: 'First Term',
    order: 1,
    title: 'Office Organization & Layout',
    summary: 'Concept of an Office, Open-Plan vs Closed/Cellular Layouts, Workstations & Workflow Efficiency, Space Planning & Modern Hybrid Offices.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Step inside a cramped bank hall where clerks trek across three noisy staircases just to stamp a receipt—contrast that instantly with a calm, sunlit workspace where documents glide smoothly from desk to desk! **Office Organization & Layout** designs both **who reports to whom** and **where desks, files, and machines sit physically**, cutting wasted steps, boosting team focus, and projecting instant professional trust.',
    definitions: [
      { term: 'Office', meaning: 'Any dedicated administrative room, building, or digital workspace where clerical information is received, processed, recorded, stored, and communicated to guide enterprise decisions.' },
      { term: 'Office Organization', meaning: 'Structured arrangement dividing office tasks cleanly across skilled departments (Accounts, HR, Sales, Records) with clear authority, responsibility, and accountability.' },
      { term: 'Office Layout', meaning: 'Systematic physical placement of desks, partitions, filing cabinets, printers, walkways, lighting, and reception areas inside available floor space for smooth workflow.' },
      { term: 'Open-Plan vs. Closed (Cellular) Office', meaning: 'Open-Plan houses many staff together in one large spacious room (easy supervision & communication); Closed/Cellular places managers or sensitive teams inside walled private rooms (confidentiality & quiet focus!).' },
      { term: 'Landscape / Hybrid Office', meaning: 'Modern flexible open workspace softened with indoor plants, acoustic divider panels, collaborative breakout tables, and enclosed glass meeting pods.' },
    ],
    formulas: [
      { label: 'Straight-Line Workflow Rule', expression: 'Mail Desk  ──▶  Processing Clerk  ──▶  Approving Officer  ──▶  Filing / Dispatch   (ZERO Backtracking!)', notes: 'Circular or crisscrossing paper paths waste hours daily and invite lost files!' },
      { label: 'Smart Office Layout Formula', expression: 'Clean Space Flow  +  Low Noise Glare  +  Right Privacy Separation  =  High Output & Calm Morale', notes: 'Accounts and HR confidential desks belong slightly shielded from loud public waiting lounges!' },
    ],
    sections: [
      {
        heading: 'How Effective Organization & Layout Transform Daily Productivity',
        paragraphs: [
          'Sound **Office Organization** pairs specialized departments cleanly with zero overlapping confusion: **General Administration & Reception** greets guests cleanly; **Accounts & Finance** tracks cash and payroll; **Human Resources** manages hiring and leave; **Registry/Records** maintains clean archives; and **Customer Support/Sales** handles orders swiftly. Meanwhile, **Workflow Layout** arranges desks right along the natural sequence documents travel—placing shared printers centrally rather than beside the Director’s ear, widening aisles cleanly for safe exits, and grouping related teams together!',
        ],
      },
      {
        heading: 'Comparing Open-Plan, Closed Cellular & Landscape Offices',
        paragraphs: [
          'Choosing between **Open-Plan** and **Closed/Cellular** offices balances collaboration against confidentiality! **Open-Plan offices** save wall-construction cash, share air-conditioning and natural windows easily, speed teamwork, and simplify floor supervision—yet suffer distracting phone chatter, zero privacy for sensitive HR/medical calls, and fast spread of seasonal flu! **Closed private rooms** safeguard board secrets, legal deals, and deep concentration—yet consume pricier floor space, separate senior managers from juniors, and cost more to cool and wire.',
          'Today’s best **Landscaped Hybrid Offices** blend both smartly: bright acoustic-panelled open bays for collaborative staff, flanked by quiet glass-walled private rooms for legal, HR, and executive calls!',
        ],
      },
    ],
    typesList: [
      { name: 'Open-Plan Office', description: 'Large unpartitioned floor housing dozens of clerical workstations together.', example: 'Bank customer-service floor or open newsroom.' },
      { name: 'Closed (Cellular / Partitioned) Office', description: 'Individual enclosed rooms separating executives, HR, or confidential accounts staff.', example: 'Hospital Medical Director’s office or Legal Counsel suite.' },
      { name: 'Landscaped / Modular Office', description: 'Biophilic open space zoned with plants, low sound-baffles, and private acoustic phone booths.', example: 'Modern Lagos tech startup or consulting HQ.' },
    ],
    characteristics: [
      'Natural daylight should enter from staff’s side (left for right-handers!) rather than glaring straight into monitor screens.',
      'Shared noisy machines (heavy shredders, photocopiers) sit cleanly in utility alcoves away from phone desks.',
      'Clear 1.2 m+ aisles maintain unobstructed wheelchair and fire-evacuation routes.',
      'Reception sits right at the main public entrance—shielding inner records rooms from wandering visitors.',
    ],
    advantages: [
      'Eliminates wasted walking minutes across departments through straight-line workflow placement.',
      'Open-plan fosters quick cross-team mentoring while cutting partitioning and AC expenses.',
      'Landscaped acoustic zones reduce eye strain, burnout, and clerical mistakes sharply.',
    ],
    disadvantages: [
      'Pure noisy open-plan rooms wreck deep analytical focus for accountants and writers.',
      'Excessive rigid private walls breed isolated department silos and bloated utility bills.',
      'Cramped cluttered aisles create tripping hazards over loose extension cables.',
    ],
    table: {
      title: 'Open-Plan vs. Closed Cellular vs. Landscaped Hybrid Offices',
      headers: ['Feature', 'Open-Plan Office', 'Closed (Cellular) Office', 'Landscaped Hybrid'],
      rows: [
        ['Setup & AC Cost', 'Low (few walls, shared light/AC)', 'High (walls, individual AC units/doors)', 'Moderate (modular acoustic screens)'],
        ['Supervision & Teamwork', 'Fast visual supervision & instant chat', 'Slower; requires formal knocks/emails', 'Balanced; open hubs + enclosed pods'],
        ['Privacy & Confidentiality', 'Low (phones & screens easily overheard)', 'Very High (HR, Legal, Board talks safe)', 'High inside acoustic meeting pods'],
        ['Noise & Distraction', 'High without sound-absorbing carpets', 'Very quiet & focused', 'Controlled with soft panels & greenery'],
      ],
    },
    diagram: {
      title: 'Ideal Straight-Line Office Zoning Plan',
      ascii:
        '  [MAIN DOOR] ─▶ [RECEPTION & WAITING] ─▶ [OPEN CLERICAL BAY (Workflow A→B→C)]\n' +
        '                          │                        │\n' +
        '                          ▼                        ▼\n' +
        '               [GLASS MEETING POD]     [SECURE CLOSED: HR / ACCOUNTS / VAULT!]',
      description: 'Logical floor plan shielding private Accounts/HR rooms deeper inside while positioning Reception cleanly at the front entrance.',
    },
    workedExamples: [
      {
        problem: 'A growing law firm hires 14 clerks plus 2 HR officers inside ONE loud echo-filled concrete hall where clients overhear confidential employee disciplinary calls and accountants complain about printer clatter. Propose a practical Layout fix.',
        steps: [
          'Keep general administrative clerks inside an improved **Open/Landscaped Bay** with carpet tiles and low acoustic panels to cut echo.',
          'Build enclosed **Closed/Glass-Partitioned Rooms** specifically for **HR & Confidential Client Consultations**.',
          'Relocate noisy high-speed printers/shredders into a ventilated side **Equipment Alcove** away from desks.',
        ],
        answer: 'Adopt a Hybrid Layout: enclosed acoustic rooms for HR/Client Counsel + central copy/print alcove + carpeted open administrative bay.',
      },
      {
        problem: 'Why should Reception sit directly adjacent to the building entrance rather than at the back beside the Finance Vault?',
        steps: [
          'Placing Reception upfront intercepts visitors politely upon arrival, enforces sign-in badges, and keeps unauthorized guests out of cash and confidential record zones.',
        ],
        answer: 'Front-door Reception maximizes first impressions, controls visitor security, and stops noisy foot traffic passing inner finance desks.',
      },
    ],
    keyPoints: [
      'An office is the information hub receiving, processing, storing, and communicating data for smart decisions.',
      'Office Organization clarifies roles cleanly across departments; Office Layout arranges physical space along smooth workflows.',
      'Open-Plan saves money and accelerates teamwork; Closed offices protect quiet focus and strict confidentiality.',
      'Landscaped Hybrid offices unite open bays with enclosed meeting/HR pods and sound-muffled printer zones.',
      'Maintain bright non-glare side lighting, unobstructed fire aisles, and front-gate Reception control.',
    ],
    topicSummary: 'Thoughtful Office Organization and Layout align departmental roles with straight-line physical desk placement—balancing open-plan collaboration, enclosed confidentiality, ergonomics, and security.',
    practiceQuestions: [
      { question: 'Define an Office clearly in modern business terms.', answer: 'A physical or digital administrative hub where information is received, processed, recorded, safeguarded, and communicated to guide organizational operations.', explanation: 'Information processing—not merely furniture—defines an office.' },
      { question: 'Compare two advantages and two drawbacks of an Open-Plan Office.', answer: 'Advantages: lower wall/AC cost and faster supervision/team communication; Drawbacks: background noise distraction and weak confidentiality.', explanation: 'Must fit actual job privacy requirements.' },
      { question: 'Which types of office work strictly require Closed (Cellular) private rooms?', answer: 'Human Resources disciplinary/payroll work, Legal counsel, Medical clinics, Executive board negotiations, and high-security Finance.', explanation: 'Protects legal and personal data privacy.' },
      { question: 'What does “Straight-Line Workflow” mean in Office Layout?', answer: 'Arranging desks along the exact order tasks pass from desk to desk so files move smoothly forward without criss-crossing or backtracking.', explanation: 'Saves walking time and drops lost files.' },
      { question: 'How does a Landscaped (Hybrid) Office solve the weaknesses of Open-Plan rooms?', answer: 'Uses acoustic baffles, carpets, indoor plants, separate printer zones, and enclosed glass pods for confidential calls alongside collaborative open bays.', explanation: 'Delivers quiet focus without brick silos.' },
      { question: 'State two essential safety and lighting guidelines when arranging office desks.', answer: 'Keep aisles completely clear of loose cables for emergency exits, and position screens sideways to bright windows to avoid eye glare.', explanation: 'Guards physical safety and vision.' },
    ],
  },
  {
    id: 'sss-office-prac-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-office-prac',
    term: 'First Term',
    order: 2,
    title: 'Functions & Importance of an Office',
    summary: 'Five Core Information Functions of an Office (Receiving, Recording, Processing, Storing, Communicating) Plus Safeguarding Assets & Strategic Decision Support.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Factories roar with machines and farms harvest golden maize—so what value does an “Office” actually produce without moulding a single brick? Just as your brain steers every muscle step, the **Office** acts as the central **nervous system** of every thriving enterprise: capturing external market signals, preserving accurate contracts, computing wages, safeguarding title deeds, and wiring timely instructions across every branch!',
    definitions: [
      { term: 'Primary (Information) Functions', meaning: 'Five universal administrative duties every office performs daily: **Receiving**, **Recording**, **Analyzing/Processing**, **Storing (Filing)**, and **Communicating/Supplying** information.' },
      { term: 'Secondary (Administrative) Functions', meaning: 'Supporting organizational pillars—planning procedures, designing business forms, controlling stationery/equipment, safeguarding physical/financial assets, and coordinating public relations.' },
      { term: 'Information vs. Raw Data', meaning: 'Raw Data = unorganized numbers or daily receipts (`100 invoices`); Information = processed meaningful insights guiding smart action (`May sales rose 18% in Enugu!`).' },
      { term: 'Statutory Records', meaning: 'Legally mandated enterprise documents—CAC incorporation certificates, tax clearances, board minutes, employee contracts—preserved strictly by the office.' },
      { term: 'Decision Support Hub', meaning: 'Role of the office delivering clean, accurate, up-to-date budgets, stock reports, and customer trends straight onto managers’ desks in time to act!' },
    ],
    formulas: [
      { label: 'The Five-Link Office Information Loop', expression: '1. RECEIVE  ──▶  2. RECORD  ──▶  3. PROCESS / ANALYZE  ──▶  4. STORE SAFELY  ──▶  5. COMMUNICATE!', notes: 'Missing Step 4 (Storing) leaves managers blind next quarter; slow Step 5 sends stale news too late!' },
      { label: 'Secondary Shield of the Office', expression: 'Protect Assets & Deeds  +  Standardize Forms  +  Coordinate Departments  +  Manage Public Image', notes: 'Great front offices turn chaotic enterprises into reliable trusted institutions!' },
    ],
    sections: [
      {
        heading: 'Breaking Down the Five Core Information Functions',
        paragraphs: [
          'Every single office—whether a one-desk school bursar room or NNPC headquarters—runs five non-stop information gears: **1. Receiving Information** internally (factory shift logs, store stock-out slips) and externally (customer emails, government tax notices, supplier quotes); **2. Recording Information** accurately onto invoices, ledgers, attendance sheets, and digital CRMs so institutional memory never depends on one clerk’s head; **3. Analyzing & Processing** raw clutter into meaningful summaries (computing Net Profit, sorting overdue debtors, calculating overtime!).',
          'Next comes **4. Storing Information** safely inside indexed physical/cloud archives for rapid 30-second retrieval; and **5. Communicating Information** crisply upward to boards, downward to shop floors, and outward to clients via memos, reports, and polite emails!',
        ],
      },
      {
        heading: 'Secondary Administrative Pillars & Strategic Value to Enterprises',
        paragraphs: [
          'Beyond handling papers and spreadsheets, offices execute indispensable **Secondary Management Functions**: **Safeguarding Assets** (insuring vans, locking land deeds in fireproof safes, tracking asset serial tags), **Controlling Office Costs & Stationery** (stopping needless re-printing waste), **Designing Clear Business Forms** (leave forms, requisition slips), **Coordinating Inter-Departmental Schedules** (making sure Sales doesn’t promise stock Production hasn’t baked yet!), and welcoming investors warmly (**Public Relations**).',
        ],
      },
    ],
    typesList: [
      { name: 'Information Processing Engine', description: 'Receives raw inquiries/bills, logs ledgers, computes reports, files records, and dispatches replies.', example: 'Bursar turning 600 bank tellers into a clean Term Fee Collection summary.' },
      { name: 'Asset & Legal Protection Vault', description: 'Guards statutory CAC registrations, insurance renewals, land C-of-O deeds, and cash controls.', example: 'Renewing warehouse fire insurance 14 days ahead of expiry automatically!' },
      { name: 'Coordination & Control Centre', description: 'Harmonizes Purchases, Production, HR, and Sales timetables cleanly without clashes.', example: 'Synchronizing school exam timetabling, invigilation rosters, and print room copies.' },
    ],
    characteristics: [
      'Office work is service-oriented—it amplifies productivity across farms, factories, hospitals, and stores.',
      'Quality office output must be **Accurate, Timely, Concise, and Confidential**.',
      'Every routine form (leave slip, invoice, order) should carry only essential fields to save clerical minutes.',
      'Information holds ZERO decision value if delivered three weeks after a tender deadline closed!',
    ],
    advantages: [
      'Replaces owner guesswork with crystal-clear daily revenue, debt, and inventory dashboards.',
      'Preserves institutional memory smoothly even when veteran managers retire or travel.',
      'Builds instant external confidence with banks, regulators, and corporate clients.',
    ],
    disadvantages: [
      'Over-bureaucratized “red tape” offices drowning teams in pointless 5-signature forms slow real sales to a crawl!',
      'Hoarding files inside personal unlabelled folders triggers panic whenever one clerk falls sick.',
      'Neglecting statutory renewals (tax/CAC) attracts steep fines despite busy sales.',
    ],
    table: {
      title: 'Primary vs. Secondary Functions of a Modern Office',
      headers: ['Function Category', 'Specific Office Activity', 'Concrete Workplace Example'],
      rows: [
        ['Primary: Receive', 'Gather internal & external notices/orders', 'Logging inbound customer WhatsApp/email bulk rice orders'],
        ['Primary: Record', 'Enter verified logs & accounting ledgers', 'Posting daily fee receipts & visitor registers cleanly'],
        ['Primary: Process', 'Compute, sort, summarize & analyze data', 'Producing weekly regional sales comparison charts'],
        ['Primary: Store', 'Index & safeguard files physically/digitally', 'Archiving signed staff contracts in fireproof HR cloud + cabinet'],
        ['Primary: Communicate', 'Issue reports, letters, invoices & notices', 'Dispatching clean quarterly client statements on Day 1'],
        ['Secondary: Guard Assets', 'Renew insurance, lock deeds, audit stock', 'Maintaining Fixed Asset Register + fireproof deed vault'],
      ],
    },
    diagram: {
      title: 'The Office as Enterprise Nervous System',
      ascii:
        '  [Suppliers / Market / Govt] ──▶ (1. RECEIVE) ──▶ (2. RECORD) ──▶ (3. PROCESS!)\n' +
        '                                                                        │\n' +
        '  [Smart Decisions & Replies!] ◀── (5. COMMUNICATE) ◀── (4. STORE!) ◀───┘',
      description: 'Five-stage information transformation pipeline turning raw external/internal signals into timely executive action.',
    },
    workedExamples: [
      {
        problem: 'A bustling auto-spare-parts warehouse insists it does not need an office or clerical staff because “only mechanics make real money here.” List four immediate operational crises that will hit within 6 months.',
        steps: [
          '1. **Forgotten Receivables**: Credit buyers go untracked without invoices or ledgers.',
          '2. **Expired Legal/Insurance Cover**: Van insurance and tax clearances lapse into heavy fines.',
          '3. **Stockouts & Overbuying**: Mechanics reorder parts already sitting dusty in Corner B.',
          '4. **Customer Disputes**: Zero recorded delivery waybills cause endless warranty arguments.',
        ],
        answer: 'Uncollected debts, regulatory fines, duplicate stock chaos, and lost client trust—proving the office multiplies workshop profitability directly!',
      },
      {
        problem: 'Trace a simple school fee bank deposit through all FIVE Primary Information Functions inside the School Bursar’s Office.',
        steps: [
          '1. Receive: Parent hands over stamped bank pay-in teller.',
          '2. Record: Bursar issues official serialized school receipt and enters Cash Book Dr.',
          '3. Process: Accountant reconciles weekly bank alert and updates unpaid fee arrears list.',
          '4. Store: Carbon copy & teller slip file neatly inside Term 2 Student Folder + spreadsheet.',
          '5. Communicate: Bursar emails Parent fee clearance slip and briefs Principal on weekly collection %!',
        ],
        answer: 'Receive (teller) → Record (receipt/ledger) → Process (arrears balance) → Store (indexed archive) → Communicate (clearance slip + Principal report).',
      },
    ],
    keyPoints: [
      'Every office serves as an organization’s central information brain and coordination hub.',
      'Five Primary Functions: Receiving, Recording, Processing/Analyzing, Storing, and Communicating information.',
      'Secondary Functions protect assets/deeds, design efficient forms, control stationery, and uphold public relations.',
      'Effective office reports turn messy raw data into timely, accurate, concise insights for decisions.',
      'Balance clean documentation against avoiding pointless “red tape” bottlenecks.',
    ],
    topicSummary: 'Far from mere paper-pushing, the office transforms raw operational data across five primary stages while guarding legal compliance, physical assets, inter-departmental harmony, and public reputation.',
    practiceQuestions: [
      { question: 'List the five Primary (Information) Functions of an Office in exact sequence.', answer: 'Receiving, Recording, Analyzing/Processing, Storing, and Communicating information.', explanation: 'Raw inputs become actionable strategic outputs.' },
      { question: 'Distinguish cleanly between Raw Data and Processed Information with one office example.', answer: 'Raw Data is unorganized transaction slips (e.g., 50 daily sales tickets); Information is summarized insight guiding action (e.g., “Enugu branch revenue grew 22% this quarter”).', explanation: 'Processing adds decision value.' },
      { question: 'State three Secondary (Administrative) functions of an office.', answer: 'Safeguarding physical/financial assets & deeds, designing standardized forms, controlling office costs/stationery, and coordinating public relations.', explanation: 'Supports smooth organization-wide governance.' },
      { question: 'Why is “Timeliness” as crucial as “Accuracy” in office communication?', answer: 'Even a 100% accurate cost report delivered AFTER a contract bid deadline fails to help managers win or cut losses.', explanation: 'Late data loses strategic leverage.' },
      { question: 'Give two practical examples of “office red tape” that hurt customer service.', answer: 'Requiring five redundant physical signatures for minor ₦5,000 refunds, or forcing clients to resubmit already verified paper ID forms at three different windows.', explanation: 'Good procedures streamline flow without bloated friction.' },
      { question: 'How does an efficient office protect an enterprise from tax and legal penalties?', answer: 'By maintaining timely CAC filings, accurate VAT/PAYE schedules, valid insurance renewals, and accessible 6+ year audit archives.', explanation: 'Prevents last-minute compliance defaults.' },
    ],
  },
  {
    id: 'sss-office-prac-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-office-prac',
    term: 'First Term',
    order: 3,
    title: 'Centralized vs Decentralized Offices',
    summary: 'Centralization vs Decentralization of Clerical Services (Typing, Filing, Mail, Procurement), Hybrid Balance, Criteria for Choosing & Multi-Branch Trade-Offs.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Should a large 5-floor hospital let **each ward** keep its own photocopier, clerk, and filing cabinet (**Decentralization**)—or gather **all typing, central records, and printing** into ONE specialized Ground-Floor Registry (**Centralization**)? Choosing the wrong structure either floods hallways with expensive idle machines OR forces busy surgeons to walk three floors just to photocopy a prescription!',
    definitions: [
      { term: 'Centralization (of Office Services)', meaning: 'Consolidating common clerical tasks—mailing, central filing, reprographics, procurement, data entry—into ONE specialized central pool serving the entire organization.' },
      { term: 'Decentralization (Departmentalization)', meaning: 'Placing dedicated clerks, scanners, files, and administrative staff directly INSIDE each separate department (Accounts, HR, Sales, Engineering) under that department head.' },
      { term: 'Economies of Scale', meaning: 'Cost per page/task dropping sharply when one central pool shares heavy high-speed machines, bulk paper, and specialized supervisors cleanly.' },
      { term: 'Service Bottleneck', meaning: 'Queue backlog occurring inside overloaded central pools whenever five departments mark urgent printing requests “URGENT” simultaneously!' },
      { term: 'Combined / Hybrid Model', meaning: 'Smart blend centralizing common routine work (incoming mail, bulk printing, main archives) while decentralizing urgent confidential files (HR, Legal, Engineering) right inside departments.' },
    ],
    formulas: [
      { label: 'Centralization Core Advantage Equation', expression: 'Zero Duplicate Machines  +  Uniform Quality Standards  +  Full Staff Workload Balancing  =  Lower Overhead Cost!', notes: 'Instead of 6 half-idle printers costing ₦600k each, buy 1 high-speed networked unit!' },
      { label: 'When to Decentralize Immediately', expression: 'High Confidentiality (HR / Medical / Legal)  OR  Urgent Turnaround  OR  Wide Geographic Branches  ──▶  DECENTRALIZE!', notes: 'Never park private staff medical files or urgent tender bids in a noisy general typing pool!' },
    ],
    sections: [
      {
        heading: 'Weighing Centralization vs. Decentralization Across Real Workplaces',
        paragraphs: [
          'Under **Centralization**, one specialized Records Officer or Reprographics Hub runs standardized templates, uniform indexing, strict mail-logging, and fair vacation cover (nobody panics if one typist falls ill because colleagues share the pool!). Equipment never collects dust in quiet corners, and bulk paper buying slashes stationery unit costs cleanly.',
          'Yet pure Centralization breaks down whenever **specialized jargon, speed, or secrecy** rule: a Legal secretary sitting inside a central pool lacks deep familiarity with contract clauses; urgent Engineering blueprints get stuck behind Marketing flyers in central print queues; and leaving confidential HR salary spreadsheets on public central pools risks painful workplace gossip!',
        ],
      },
      {
        heading: 'Why Most Smart Enterprises Choose a Selective Hybrid Structure',
        paragraphs: [
          'Great office managers refuse extreme dogma—they apply **selective centralization**: keep **Incoming/Outgoing Mail Room, Bulk Procurement, Main Historical Archives, and Central IT Support** centralized at Head Office for maximum cost control and uniform standards; meanwhile embed dedicated **Departmental Assistants** inside Sales, Accounts, HR, and Legal so urgent client quotes, confidential payroll files, and specialized correspondence move at lightning speed!',
        ],
      },
    ],
    typesList: [
      { name: 'Centralized Office Services', description: 'One shared pool handles mail, main records, bulk printing, and reception for all departments.', example: 'University Central Senate Registry storing all graduate academic transcripts safely.' },
      { name: 'Decentralized Departmental Services', description: 'Each functional unit controls its own dedicated clerks, scanners, and active working files.', example: 'Separate branch HR/Sales desks across Abuja, Kano, and Port Harcourt.' },
      { name: 'Hybrid (Core + Embedded) Model', description: 'Centralizes shared utilities/archives while keeping confidential/urgent daily work embedded locally.', example: 'Central Mail/IT Hub + embedded confidential Legal & Finance admins.' },
    ],
    characteristics: [
      'Centralization excels in uniform procedure, balanced peak workloads, and lower capital equipment spend.',
      'Decentralization excels in speed, specialized technical vocabulary, geographic branch autonomy, and tight confidentiality.',
      'Over-centralized registries breed annoying “wait three days for one file!” friction unless SLAs run tight.',
      'Over-decentralized offices breed incompatible filing codes (“Accounts numbers by date, Sales files A–Z!”).',
    ],
    advantages: [
      'Centralization cuts duplicate machinery, pools specialist supervision, and prevents vacation absenteeism bottlenecks.',
      'Decentralization accelerates customer response times and shields sensitive medical/HR/legal documents.',
      'Hybrid balances cost efficiency cleanly against agile departmental speed.',
    ],
    disadvantages: [
      'Rigid centralization frustrates managers waiting behind low-priority print queues across buildings.',
      'Rigid decentralization wastes cash on idle departmental machines and fragments company-wide data.',
      'Remote branch decentralization without central policy audits breeds inconsistent invoice/tax practices.',
    ],
    table: {
      title: 'Centralized vs. Decentralized Office Services Comparison',
      headers: ['Criterion', 'Centralized Pool', 'Decentralized (Departmental)'],
      rows: [
        ['Equipment & Space Cost', 'Low (shared bulk machines & central file room)', 'Higher (duplicate printers/cabinets per unit)'],
        ['Speed on Urgent Specialized Tasks', 'Slower (queue waiting & inter-floor travel)', 'Very Fast (clerk sits beside department head!)'],
        ['Confidentiality', 'Weaker unless tightly sealed', 'Strong (HR/Legal stay inside locked dept bay)'],
        ['Standardization & Cover', 'Uniform standards + easy absent-staff backup', 'Risk of inconsistent styles & solo-clerk absence gaps'],
      ],
    },
    diagram: {
      title: 'Centralized Hub vs. Decentralized Departmental Model',
      ascii:
        '  CENTRALIZED:      [Sales] ─┐                    DECENTRALIZED:  [Sales + Own Clerk]\n' +
        '                    [HR]    ─┼─▶ [CENTRAL POOL]                   [HR + Own Clerk]\n' +
        '                    [Accts] ─┘   (1 Shared Hub!)                  [Accts + Own Clerk]',
      description: 'Structural contrast between one shared clerical pool serving all departments versus dedicated embedded support inside each unit.',
    },
    workedExamples: [
      {
        problem: 'A state-wide microfinance bank operates 8 branches. Should **Customer Loan Files (Active)** and **Staff Disciplinary Records** sit purely in ONE centralized general Head-Office typing pool, or how should they be organized?',
        steps: [
          'Active branch loan files require instant daily retrieval by local branch credit officers—putting 8 branches’ live papers in one Lagos pool stalls loan approvals!',
          'Meanwhile, Staff Disciplinary & Payroll records demand strict HR **confidentiality**—never a public typing pool!',
          'Smart Hybrid: **Decentralize** active branch loan servicing cleanly to Branch Admin desks (with mirrored cloud backup!) + isolate confidential HR inside locked **HR Unit**; **Centralize** bulk stationery purchasing & closed multi-year Head Office archive compliance!',
        ],
        answer: 'Adopt Hybrid: keep active branch loan servicing decentralized locally and HR locked privately, while centralizing bulk procurement, IT security, and long-term Head-Office backups.',
      },
      {
        problem: 'A medium manufacturing company owns 5 separate small slow photocopiers across 5 adjacent offices that constantly run out of different toner cartridges. Recommend an efficient alternative.',
        steps: [
          'Five adjacent offices sit under ONE single roof—travel delay to one central alcove is under 20 seconds!',
          'Replacing 5 mismatched printers with 1–2 networked heavy-duty multifunction printers cuts toner costs, jams, and maintenance bills immediately.',
        ],
        answer: 'Centralize reprographics onto 1–2 shared networked heavy-duty printers centrally placed along the main corridor.',
      },
    ],
    keyPoints: [
      'Centralization pools common services (mail, central archives, bulk print, procurement) into one shared specialist unit.',
      'Decentralization embeds clerks and equipment directly inside specialized or geographically distant departments.',
      'Centralize for lower cost, uniform standards, and absence cover; Decentralize for speed, confidentiality, and specialist skill.',
      'Avoid over-centralization bottlenecks and over-decentralization equipment duplication.',
      'Most well-run organizations thrive on a smart Hybrid structure.',
    ],
    topicSummary: 'Balancing centralization of shared utilities and main archives against decentralization of confidential, specialized, or distant branch offices delivers lean overheads alongside agile service.',
    practiceQuestions: [
      { question: 'Distinguish cleanly between Centralized and Decentralized office services.', answer: 'Centralization gathers shared clerical functions into one central hub; Decentralization stations dedicated clerical staff and files directly inside each functional department.', explanation: 'Trades cost efficiency against departmental speed/privacy.' },
      { question: 'List three clear advantages of centralizing office filing and reprographics.', answer: 'Lower equipment/toner duplication, standardized filing rules, and smoother absence coverage across pooled clerks.', explanation: 'Economies of scale save overheads.' },
      { question: 'Give three situations where Decentralization is clearly superior to Centralization.', answer: 'Highly confidential HR/Legal/Medical files, geographically separated branches, and urgent specialized engineering/client tasks.', explanation: 'Speed and secrecy outweigh minor equipment savings.' },
      { question: 'What hidden organizational headache emerges when a central typing/print pool is chronically under-staffed?', answer: 'Severe priority bottlenecks—every department stamps requests “Urgent,” stalling time-sensitive client bids.', explanation: 'Requires clear service-level turnaround rules.' },
      { question: 'Why should an executive’s confidential disciplinary file NEVER sit inside a central open filing room?', answer: 'To protect legal privacy and prevent sensitive personnel leaks across unauthorized junior pool staff.', explanation: 'Strict need-to-know access applies to HR.' },
      { question: 'Explain what a Hybrid Office Model looks like in practice.', answer: 'Centralizing common mail, bulk procurement, and closed historical archives while embedding specialized confidential admins inside Finance, HR, and Sales.', explanation: 'Captures strengths of both models.' },
    ],
  },
  {
    id: 'sss-office-prac-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-office-prac',
    term: 'First Term',
    order: 4,
    title: 'Organisational Charts & Chain of Command',
    summary: 'Drawing Vertical, Horizontal & Matrix Organograms, Span of Control (Narrow vs Wide), Unity of Command, Delegation vs Accountability & Authority Lines.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Imagine walking into a busy company where nobody knows whether to ask the Sales Manager or Warehouse Supervisor for discount approval—and two bosses give conflicting orders to the same clerk at 9 a.m.! An **Organisational Chart (Organogram)** draws an instant visual X-ray of authority, clarifying the **Chain of Command**, **Span of Control**, and **Line vs. Staff relationships** so every worker knows exactly *who reports to whom*.',
    definitions: [
      { term: 'Organisational Chart (Organogram)', meaning: 'Visual diagram mapping boxes (job titles/departments) connected by solid and dashed lines showing hierarchy, authority channels, and reporting relationships.' },
      { term: 'Chain of Command', meaning: 'Unbroken vertical line of formal authority flowing downward from Managing Director through middle managers down to frontline clerks—carrying orders down and reports back up!' },
      { term: 'Span of Control', meaning: 'Exact number of direct subordinates reporting cleanly to ONE supervisor (**Narrow Span** = few subordinates, tight control; **Wide Span** = many subordinates, flat fast structure).' },
      { term: 'Unity of Command', meaning: 'Classic management principle stating every employee should receive orders from and report directly to **ONE immediate superior**—preventing conflicting instructions!' },
      { term: 'Line vs. Staff Relationship', meaning: 'Line managers hold direct operational command down the main business chain (SOLID line); Staff specialists (Legal, Internal Audit, HR Advisors) advise and support Line managers (**DASHED/DOTTED line**!).' },
    ],
    formulas: [
      { label: 'Tall vs. Flat Span Trade-Off', expression: 'Narrow Span (3–4 reports)  →  Tall Pyramid (Many Layers, Slow Messages)   |   Wide Span (8–12 reports)  →  Flat Chart (Fast Decisions, Risk Overload!)', notes: 'Modern agile firms flatten unnecessary middle layers wherever staff are well-trained!' },
      { label: 'Unbreakable Delegation Triangle', expression: 'Assign Duty  +  Grant Matching Authority  +  Accept Shared Responsibility  (Final ACCOUNTABILITY Stays with Boss!)', notes: 'You can delegate work and authority—you can NEVER delegate away your ultimate leadership accountability!' },
    ],
    sections: [
      {
        heading: 'Reading Solid vs. Dotted Lines, Tall vs. Flat Charts & Delegation',
        paragraphs: [
          'Every box and line on an **Organisational Chart** speaks precise management grammar: boxes on the same horizontal tier hold roughly equal rank (**Scalar Chain**); **solid vertical lines** mark direct **Line Authority**; **horizontal lines** connect peer colleagues coordinating laterally; and **dashed/dotted lines** signify **Staff Advisory** links (e.g., an Internal Auditor advises the Operations Director cleanly without hiring/firing warehouse loaders directly!).',
          'Smart managers know **Delegation** multiplies team capacity—handing routine approvals downward frees senior leaders for strategy while growing junior talent! Yet true delegation obeys parity: **give matching authority alongside responsibility** (never tell a clerk “handle urgent repairs!” while refusing ₦10k petty cash approval!), and remember: if the clerk fails due to poor training, final **Accountability** still rests with the delegating manager!',
        ],
      },
      {
        heading: 'Why Unity of Command Prevents Workplace Paralysis (Matrix Caution)',
        paragraphs: [
          'Violating **Unity of Command** creates instant office stress: if Marketing tells a graphic artist *“Finish the brochure by noon!”* while Finance demands *“Format annual accounts first!”* with zero tie-breaker, conflict erupts! While advanced **Matrix Structures** temporarily pair functional managers and project leads for big engineering builds, everyday offices stay calmer and faster when **ONE direct supervisor** sets clear daily priorities.',
        ],
      },
    ],
    typesList: [
      { name: 'Vertical (Top-Down) Organogram', description: 'Classic pyramid chart placing Board/MD at top cascading down through Heads and Clerks.', example: 'Clear formal hierarchy in banks, ministries, and schools.' },
      { name: 'Horizontal (Left-to-Right) & Circular Charts', description: 'Places CEO at left (or centre circle) radiating outward—softens rigid “superior-inferior” visual feel.', example: 'Creative consulting agencies and collaborative hospitals.' },
      { name: 'Line, Functional & Matrix Structures', description: 'Line = direct vertical command; Functional = grouped by Finance/HR/Sales; Matrix = dual project + functional grid.', example: 'Construction firm assigning an accountant temporarily to Abuja Bridge Project Team.' },
    ],
    characteristics: [
      'Organograms show job **titles/roles** (not merely personal nicknames!) so structure survives staff turnover.',
      'Tall structures (narrow span) slow top-to-bottom communication and inflate salary overheads.',
      'Flat structures (wide span) speed customer responsiveness yet demand self-reliant trained staff.',
      'Dashed lines always represent Advisory/Staff support rather than direct hiring/firing command.',
    ],
    advantages: [
      'Onboards brand-new employees swiftly—one glance clarifies reporting lines and promotion ladders.',
      'Exposes duplicated overlapping jobs or absurd 25-person overloaded Spans of Control.',
      'Empowers junior staff smoothly through clear documented delegation boundaries.',
    ],
    disadvantages: [
      'Rigidly worshiping boxes breeds “not my job!” selfishness across departments.',
      'Organograms age quickly unless HR updates charts after promotions or restructuring.',
      'Fails to capture subtle **informal networks** (e.g., which veteran tea-room clerk actually knows how everything works!).',
    ],
    table: {
      title: 'Narrow Span (Tall) vs. Wide Span (Flat) Organisational Design',
      headers: ['Feature', 'Narrow Span (Tall Structure)', 'Wide Span (Flat Structure)'],
      rows: [
        ['Direct Subordinates per Boss', 'Few (e.g., 3–5 staff)', 'Many (e.g., 8–15 staff)'],
        ['Management Layers', 'Many vertical levels', 'Few lean layers'],
        ['Supervision Style', 'Close detailed oversight (good for trainees)', 'High autonomy & trust (good for pros)'],
        ['Decision & Message Speed', 'Slowed & filtered through layers', 'Fast, direct, cheaper overheads'],
      ],
    },
    diagram: {
      title: 'Standard Line & Staff Organisational Chart',
      ascii:
        '                          [MANAGING DIRECTOR]\n' +
        '                                   │\n' +
        '                   ┌ ─ ─ ─ ─ ─ ─ ─ ┼ (Dotted = Staff Advisory!)\n' +
        '                   ▼               │\n' +
        '           [Legal Advisor]         ├──────────────────────┐\n' +
        '                                   ▼                      ▼\n' +
        '                          [Finance Manager]       [Operations Manager]\n' +
        '                           │            │          │             │\n' +
        '                     [Cashier]    [Book Keeper]  [Storekeeper]  [Drivers]',
      description: 'Clean top-down organogram showing solid Line authority alongside dotted Staff advisory link to Legal Counsel.',
    },
    workedExamples: [
      {
        problem: 'A supermarket expands from 12 to 48 cashiers and stockers, yet the sole Store Manager insists all 48 workers report directly to HIM alone with zero shift supervisors. Identify the structural flaw and propose a clean solution.',
        steps: [
          'Flaw: Over-stretched **Wide Span of Control (48:1)**—one manager cannot train, schedule, or resolve 48 customer/stock issues simultaneously without burnout and errors!',
          'Fix: Introduce **Departmental / Shift Team Leads** (e.g., 1 Head Cashier supervising 16 cashiers; 1 Inventory Lead supervising 16 stockers; 1 Customer Lead), narrowing the Manager’s direct span cleanly to **3–4 capable supervisors**!',
        ],
        answer: 'Excessive 48:1 Span of Control causing bottlenecks; add 3–4 specialized Shift/Unit Supervisors under the Store Manager.',
      },
      {
        problem: 'A Finance Director delegates cheque preparation to an Assistant Accountant yet personally locks away the Petty Cash voucher file and refuses access to Supplier Statements. Which rule of delegation is broken?',
        steps: [
          'Delegation requires matching **Authority & Access** alongside assigned **Duty**.',
          'Assigning reconciliation/cheque preparation while blocking access to underlying bills guarantees delays and resentment.',
        ],
        answer: 'Broken **Parity of Authority & Responsibility**—grant controlled access to required vouchers/statements alongside clear verification limits.',
      },
    ],
    keyPoints: [
      'Organisational charts map formal Chain of Command, horizontal functional units, and Line (solid) vs Staff (dashed) links.',
      'Span of Control measures how many direct reports sit under one supervisor—balancing supervision depth vs flat agility.',
      'Unity of Command ensures every worker answers clearly to ONE primary supervisor rather than conflicting bosses.',
      'Good Delegation pairs clear duty with matching authority—while final Accountability stays with the delegating manager.',
      'Review and update organograms regularly as organizations grow or flatten.',
    ],
    topicSummary: 'Organisational charts clarify authority chains, line-versus-staff roles, optimal spans of control, unity of command, and effective delegation so enterprises act cleanly without overlapping orders or management bottlenecks.',
    practiceQuestions: [
      { question: 'Define an Organisational Chart and state two practical uses.', answer: 'A visual diagram mapping roles, authority lines, and departments; clarifies reporting channels for new hires and exposes awkward spans or duplicate functions.', explanation: 'Blueprint of enterprise structure.' },
      { question: 'What is the difference between a SOLID line and a DOTTED/DASHED line on an organogram?', answer: 'Solid lines mark direct Line authority (command/reporting); Dotted lines represent advisory Staff relationships (e.g., Legal or Audit advice).', explanation: 'Advisors recommend; Line managers execute.' },
      { question: 'Explain “Span of Control” and compare Narrow vs Wide spans.', answer: 'Number of subordinates reporting directly to one manager; Narrow creates tall close supervision, Wide creates flat fast structures requiring skilled independent staff.', explanation: 'Ideal span depends on job complexity and staff maturity.' },
      { question: 'State the principle of “Unity of Command” and one chaos caused when it breaks.', answer: 'Each employee should receive direct orders from only ONE immediate boss; breaking it exposes staff to contradictory deadlines and divided loyalty.', explanation: 'Prevents dual-boss paralysis.' },
      { question: 'Can a manager delegate away final “Accountability” when assigning a task to a subordinate?', answer: 'No—tasks and authority transfer downward, yet final accountability for overall success remains permanently with the manager.', explanation: 'Supports careful coaching and oversight.' },
      { question: 'Why might a small growing firm transition from a flat 15:1 span into two departmental tiers?', answer: 'Because one boss supervising 15 diverse workers runs out of hours for coaching, quality checks, and strategic planning.', explanation: 'Timely supervisor layering restores smooth growth.' },
    ],
  },
  {
    id: 'sss-office-prac-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-office-prac',
    term: 'First Term',
    order: 5,
    title: 'Reception Duties & Visitor Etiquette',
    summary: 'Front-Desk Receptionist Qualities, Screening Walk-In & Appointment Visitors, Visitor Register Logs, Telephone Courtesy, Dealing with Angry Guests & Security.',
    readMinutes: 15,
    notes: [],
    introduction:
      'A visitor forms their permanent first impression of an entire company within **seven seconds** of walking through the glass lobby door—BEFORE ever meeting the Managing Director! The **Receptionist** acts as ambassador, air-traffic controller, and security shield rolled into one: greeting warmly, verifying **Visitor Registers & Badges**, juggling crisp telephone calls, and calming frustrated guests safely without leaking company secrets!',
    definitions: [
      { term: 'Receptionist', meaning: 'Front-desk administrative professional stationed at the public entrance welcoming guests, verifying appointments, logging security passes, and routing inquiries swiftly.' },
      { term: 'Visitor Register / Logbook', meaning: 'Sequential front-desk security ledger recording Visitor Name, Organization, Whom Seeing, Purpose, Phone, Badge No., Time In, and Time Out.' },
      { term: 'Appointment vs. Walk-In (Unscheduled) Caller', meaning: 'Appointment caller booked a confirmed time slot ahead; Walk-In guest arrives unannounced requiring calm screening before interrupting busy executives.' },
      { term: 'Telephone Etiquette', meaning: 'Polite crisp voice habits when answering/transferring calls—picking up within 3 rings, stating organization + name warmly, listening silently, and logging complete **Telephone Message Slips**.' },
      { term: 'Gatekeeping / Diplomatic Screening', meaning: 'Polite firmness shielding executives from persistent unsolicited sales pitches or disruptive drop-ins without offending genuine prospects.' },
    ],
    formulas: [
      { label: '7-Second Warm Lobby Formula', expression: 'Eye Contact + Genuine Smile (within 3 sec!)  +  Crisp Greeting ("Good morning, Welcome to [Firm]!")  +  Prompt Seating / Notification', notes: 'NEVER keep visitors standing ignored while finishing personal WhatsApp chats!' },
      { label: '3-Ring Telephone Standard', expression: 'Answer ≤ 3 Rings  →  "Good afternoon, Zenith Logistics, Ada speaking, how may I help?"  →  Note Name, Number, Message & Time!', notes: 'Always ask permission BEFORE placing callers on Hold (“May I place you on brief hold?”)!' },
    ],
    sections: [
      {
        heading: 'Core Reception Duties, Grooming & Lobby Hospitality',
        paragraphs: [
          'A stellar receptionist blends **impeccable appearance, calm poise, sharp memory, and strict discretion**. Morning duties open 15 minutes early: straighten waiting-room chairs, refresh clean water/magazines, verify the day’s **Executive Appointment Diary**, test lobby intercoms, and unlock the **Visitor Register**. Notice crucial privacy discipline: NEVER let subsequent guests read previous visitors’ private addresses/phone numbers on open paper logs—modern **tear-off visitor pass books** or **digital tablet kiosks** keep each guest confidential!',
          'Always walk first-time guests toward waiting seats politely, escort VIP guests cleanly to meeting rooms, issue visible **Visitor Badges** (collected back upon **Time Out** exit!), and maintain a cheerful tidy desk clear of open snack wrappers or confidential contracts.',
        ],
      },
      {
        heading: 'Handling Walk-Ins, Telephone Calls & Angry Visitors Calmly',
        paragraphs: [
          'How do you screen an **unscheduled Walk-In** politely without slamming doors? Ask: *“Good morning sir! Do you have a scheduled appointment with Mrs. Bello? Let me check her calendar politely right away!”* Never blurt out bluntly *“Oga says he doesn’t want to see sales people!”* or *“He travelled to Abuja alone until Friday!”* (security risk!). Offer an alternative contact person, brochure, or next-day slot smoothly!',
          'When facing an **angry complaining visitor**, **NEVER match shouting with sarcasm**! Listen attentively without interrupting, lower your own vocal tone calmly, validate feelings respectfully (*“I understand how frustrating that delay felt—let me log your invoice number and escalate straight to our Service Head right now”*), and keep safe discreet emergency buzzers nearby if anyone turns physically threatening.',
        ],
      },
    ],
    typesList: [
      { name: 'Appointment Management & Screening', description: 'Cross-checking daily calendars, confirming slots, and filtering walk-in interruptions diplomatically.', example: 'Booking 2 p.m. follow-up for an unscheduled sales rep.' },
      { name: 'Security & Visitor Logging', description: 'Recording Name, Purpose, Host, Time In/Out, Badge ID, and escorting visitors past sensitive doors.', example: 'Collecting Visitor Badge #14 back firmly upon guest exit!' },
      { name: 'Switchboard & Message Slip Taking', description: 'Prompt ≤3-ring answering, smooth warm transfers (announcing caller first!), and detailed call notes.', example: 'Writing Date, Time, Caller Name, Callback No., Urgent Note, and Initials.' },
    ],
    characteristics: [
      'Answer office phones within 3 rings smiling silently (warmth carries clearly in human vocal tone!).',
      'Never leave confidential letters, payroll lists, or passwords face-up on a front reception desk.',
      'Never announce an executive’s empty home or private travel timetable carelessly to strangers.',
      'Always follow up delayed lobby guests every 10 minutes rather than leaving them forgotten in silence.',
    ],
    advantages: [
      'Builds instant brand credibility, warmth, and client confidence from the front entrance.',
      'Blocks burglars, corporate snoops, and random street interruptions from disrupting productive staff.',
      'Prevents missed business deals through crisp accurate callback message slips.',
    ],
    disadvantages: [
      'A moody phone-scrolling receptionist drives high-value prospects straight to rivals within seconds.',
      'Failing to retrieve issued Visitor Badges leaves unauthorized strangers wandering secure back hallways.',
      'Forgetting caller return phone numbers turns expensive leads into wasted dead calls.',
    ],
    table: {
      title: 'Professional Receptionist vs. Unprofessional Front-Desk Errors',
      headers: ['Situation', 'Gold-Standard Reception Etiquette', 'Unprofessional Trap to Avoid'],
      rows: [
        ['Visitor walks in while on phone', 'Smile, eye-contact, gesture softly to seat; wrap call fast', 'Ignore visitor staring blankly for 4 minutes'],
        ['Executive says “No visitors”', '“Mr. Obi is in a scheduled meeting; may I take a message or book 3 p.m.?”', '“He’s sitting inside eating suya and said don’t disturb!”'],
        ['Angry delayed client arrives', 'Stay calm, listen closely, empathize & escalate promptly', 'Snap back defensively or roll eyes in front of lobby'],
        ['Transferring phone call', 'State caller’s name & purpose privately to host FIRST (“warm transfer”)', 'Dump caller blindly onto silent ringing dead extensions'],
      ],
    },
    diagram: {
      title: 'Front-Desk Visitor & Security Flowchart',
      ascii:
        '  [Visitor Arrives] ──(3s Smile & Greet!)──▶ [Check Appointment Diary]\n' +
        '                                                ├── YES ─▶ Log Register + Issue Badge ─▶ Alert Host\n' +
        '                                                └── NO  ─▶ Screen Purpose Politely ─▶ Book Slot / Route!',
      description: 'Logical front-desk greeting and verification pathway protecting security alongside warm hospitality.',
    },
    workedExamples: [
      {
        problem: 'A supplier calls urgently at 11:15 a.m. asking for Procurement Head Mrs. Danjuma, who is currently away on factory inspection until 2:00 p.m. Draft a complete **Telephone Message Slip** and exact polite wording.',
        steps: [
          'Polite answer ≤3 rings: *“Good morning, Apex Foods, Tolu speaking, how may I assist you?”*',
          'Response: *“Mrs. Danjuma is currently on an inspection until 2 p.m. May I take your exact name, phone number, and message so she returns your call promptly, or connect you to her Deputy?”*',
          'Log Telephone Slip: **Date/Time**: 11:15 a.m. | **To**: Mrs. Danjuma | **From**: Mr. B. Okafor (Okafor Packaging) | **Tel**: 0803-xxx-xxxx | **Message**: *Urgent quote needed on 5,000 carton batch before 3 p.m. today.* | **Action**: *Please call back!* | **Taken by**: Tolu.',
        ],
        answer: 'Complete 6-part Telephone Message Slip logged politely with warm alternative offer.',
      },
      {
        problem: 'A guest finishes his meeting and tries to stroll out the front door still wearing clipped Visitor Pass #07. Why must the receptionist intervene gently right away?',
        steps: [
          'Unreturned Visitor Badges can be re-used later to sneak past security undetected AND leave the Visitor Register open without a verified Time-Out exit check during fire evacuations!',
        ],
        answer: 'Politely collect Pass #07 back at the desk and record exact **Time Out** in the Visitor Register immediately.',
      },
    ],
    keyPoints: [
      'The Receptionist serves as both friendly brand ambassador and vigilant front-door security gatekeeper.',
      'Greet walk-ins with eye contact and a warm smile within seconds; answer phones within 3 rings.',
      'Always log Visitor Name, Host, Purpose, Badge #, Time In, and Time Out strictly—never expose prior guests’ private lines.',
      'Screen unscheduled visitors tactfully and calm angry callers with active listening, soft tone, and swift escalation.',
      'Keep Reception desks spotless and free of food wrappers, personal scrolling, or open sensitive documents.',
    ],
    topicSummary: 'Warm hospitality, sharp diplomatic screening, crisp 3-ring telephone etiquette, and strict visitor badge logging transform front-desk reception into an enterprise’s proudest security and service gateway.',
    practiceQuestions: [
      { question: 'List six essential fields recorded inside an Office Visitor Register.', answer: 'Date, Visitor Full Name, Organization, Person Visiting (Host), Purpose/Badge No., and Time In / Time Out.', explanation: 'Supports security tracking and emergency roll calls.' },
      { question: 'State the three key rules of answering a business telephone call professionally.', answer: 'Answer within 3 rings, greet warmly naming company and yourself, and verify/ask permission before placing on hold.', explanation: 'Sets an immediate crisp tone.' },
      { question: 'How should a receptionist respond tactfully when a persistent salesperson demands to see a busy Managing Director unannounced?', answer: 'Stay courteous, ask for business card/purpose, explain the MD is unavailable right now without revealing private itinerary, and offer an appointment or relevant department email.', explanation: 'Protects executive time cleanly without rudeness.' },
      { question: 'What is a “warm transfer” on an office telephone switchboard?', answer: 'Placing the caller politely on brief hold, speaking privately to the receiving officer first to introduce the caller’s name/issue, and then connecting them.', explanation: 'Saves callers from repeating their story thrice.' },
      { question: 'List four vital qualities of an effective receptionist.', answer: 'Pleasant appearance & calm manners, sharp clear diction, strict confidentiality/discretion, and strong organizational memory.', explanation: 'Balances hospitality with security.' },
      { question: 'Why should an angry complaining client NOT be ignored or shouted back at in Reception?', answer: 'Listening calmly de-escalates conflict quickly, shields bystander guests from public drama, and turns recovered complainants into loyal advocates.', explanation: 'Emotional control belongs to trained professionals.' },
    ],
  },
  {
    id: 'sss-office-prac-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-office-prac',
    term: 'First Term',
    order: 6,
    title: 'Incoming & Outgoing Mail Procedures',
    summary: 'Step-by-Step Incoming Mail Handling (Sorting, Opening, Date-Stamping, Cash/Cheque Registering, Distribution) & Outgoing Mail (Dispatch Book, Franking, Courier & Email Etiquette).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Think back before instant WhatsApp—and even today for signed contracts, NIPOST registered parcels, court summons, and physical cheques! Every morning at 8:30 a.m., dozens of envelopes and couriers land at the **Mail Room**. Sloppy opening loses bank cheques into shredders; sloppy outward posting mails confidential contracts into the wrong customer’s envelope! Exact **Incoming & Outgoing Mail Procedures** keep every letter traceable end-to-end.',
    definitions: [
      { term: 'Incoming Mail', meaning: 'All physical letters, invoices, cheques, parcels, and official couriers arriving into the enterprise via postal services, dispatch riders, or hand delivery.' },
      { term: 'Remittance Book (Cash/Cheque Register)', meaning: 'Dedicated security ledger inside the Mail Room recording every cheque, postal order, or cash enclosed inside opened letters BEFORE routing funds straight to the Cashier.' },
      { term: 'Confidential / Personal Mail Rule', meaning: 'Strict rule forbidding Mail Room clerks from opening any envelope stamped **“PRIVATE,” “CONFIDENTIAL,”** or **“PERSONAL”**—routed sealed straight to the named addressee!' },
      { term: 'Franking Machine', meaning: 'Metered postal machine printing official prepaid postage stamps and company logos cleanly onto bulk outgoing envelopes—eliminating loose gummed postage stamps prone to theft!' },
      { term: 'Dispatch Book (Mail Outward Register)', meaning: 'Outbound proof log recording Date, Recipient Address, Ref No., Postage/Courier Cost, and Messenger Sign-off for every outgoing letter or hand-delivered parcel.' },
    ],
    formulas: [
      { label: 'Strict 6-Step Incoming Mail Chain', expression: 'Collect/Receive  →  Sort (Confidential UNOPENED!)  →  Open & Verify Enclosures  →  Date-Stamp  →  Log Register/Remittance  →  Distribute!', notes: 'NEVER throw away a ripped envelope until confirming the letter inside actually has a return address and enclosures match!' },
      { label: 'Zero-Mixup Outgoing Mail Check', expression: 'Sign Letter  +  Verify Enclosures ("Encl.")  +  Match Letter Address to Window/Envelope  +  Weigh & Frank/Courier  +  Log Dispatch Book!', notes: 'Stuffing Client A’s discount letter inside Client B’s envelope breaches confidentiality painfully!' },
    ],
    sections: [
      {
        heading: 'Handling Incoming Mail Safely Without Losing Enclosures or Leaks',
        paragraphs: [
          'Two clerks (for security!) process morning **Incoming Mail** sequentially: **1. Sort First**—pull out envelopes marked **Private, Confidential, Personal**, or addressed exclusively to *HR/Audit* and route them **UNOPENED** straight to the named officer! **2. Open Gently** along the top/side edge with a clean paper knife or electric opener after tapping contents downward (never slice right across an enclosed cheque!). **3. Check Enclosures Immediately**—if a letter says *“Please find enclosed cheque ₦250k”* and none exists, write *“No cheque enclosed”* on the letter immediately and alert the sender!',
          '**4. Stamp Date & Time Received** clearly inside a blank margin (proving legal arrival timing for bids!); **5. Log Cheques/Cash** straight into the **Remittance Register** getting Cashier counter-signature; and **6. Sort into Departmental Pigeon-Holes** for crisp 9:30 a.m. delivery!',
        ],
      },
      {
        heading: 'Outgoing Mail Control: Enclosures, Franking, Courier & Email Discipline',
        paragraphs: [
          'Before sealing outgoing mail in the afternoon: **inspect every executive signature** (unsigned cheques/contracts waste courier fees!), **clip stated Enclosures**, **double-check matching address** (using neat **Window Envelopes** wipes out wrong-envelope mismatches cleanly!), weigh heavy packages accurately, and print metered postage via a **Franking Machine** (saving petty stamp pilferage!).',
          'Log local dispatch-rider packages inside the **Outgoing Dispatch Book** (`Recipient Signature + Date` proves arrival!). Meanwhile, in modern **Digital Email Mail**, enforce identical discipline: clear descriptive Subject lines, polite salutation, **CC vs BCC privacy** (use **BCC** for mass newsletters so 200 clients don’t see each other’s private emails!), and verify **Attachments** BEFORE hitting Send!',
        ],
      },
    ],
    typesList: [
      { name: 'Incoming Mail Controls', description: 'Unopened Confidential sort, careful top-slit opening, enclosure verification, Date Stamp, Remittance Register.', example: 'Catching missing contract signature page right at the Mail Desk!' },
      { name: 'Outgoing Mail & Franking', description: 'Signature check, Window Envelope match, Franking Machine meter, Outgoing Dispatch Register.', example: 'Metering 400 monthly customer statements in ten minutes cleanly.' },
      { name: 'Postal vs Digital Dispatch', description: 'Registered/Speedpost/Private Courier (DHL/GIGL) for legal originals vs Encrypted PDF Email (BCC discipline!).', example: 'Using Registered Courier with tracking receipt for original Land C-of-O copies.' },
    ],
    characteristics: [
      'Envelopes marked “Private” or “Confidential” MUST pass unopened straight to the addressee.',
      'Hold envelopes up briefly or tap contents downward BEFORE slicing open to protect enclosed cheques.',
      'Pin or staple matching letters and envelopes together whenever the letter lacks a printed letterhead address.',
      'Window envelopes fold standardized letters neatly so the inside address shows straight through the transparent cut—impossible to swap envelopes!',
    ],
    advantages: [
      'Date-stamping incoming tenders and notices establishes indisputable legal receipt timestamps.',
      'Franking machines stop loose sticky stamp pilferage and stamp neat corporate branding simultaneously.',
      'Remittance logs and Dispatch signatures eliminate finger-pointing over missing cheques or late deliveries.',
    ],
    disadvantages: [
      'Using “Reply All” or CC instead of BCC on bulk emails leaks confidential customer contact lists publicly!',
      'Tossing envelopes swiftly into waste bins destroys crucial postmark proof or return addresses.',
      'Letting one lone clerk open cash-stuffed mail without a witness risks quiet cheque/cash loss.',
    ],
    table: {
      title: 'Incoming vs. Outgoing Mail Workflow Checklist',
      headers: ['Step', 'Incoming Mail Procedure', 'Outgoing Mail Procedure'],
      rows: [
        ['1', 'Collect at NIPOST bag / Reception desk', 'Collect signed correspondence from trays'],
        ['2', 'Separate “Confidential / Personal” UNOPENED', 'Check executive signatures & stated “Encl.”'],
        ['3', 'Tap down & slit open cleanly; check enclosures', 'Insert neatly into matching or Window Envelope'],
        ['4', 'Stamp Date & Time Received on margin', 'Weigh & stamp via Franking Machine / Courier slip'],
        ['5', 'Log Cheques in Remittance Book → Cashier', 'Record postage & address in Dispatch Book'],
        ['6', 'Distribute to departmental pigeon-holes / folders', 'Deliver to Post Office / Rider & capture sign-off'],
      ],
    },
    diagram: {
      title: 'Dual-Check Mail Room Pipeline',
      ascii:
        '  INBOUND:  [Bag] ─▶ Sort (Keep Private Sealed!) ─▶ Open & Check Encl. ─▶ Date Stamp + Remittance ─▶ Depts!\n' +
        '  OUTBOUND: [Signed + Encl.] ─▶ Window Envelope Match ─▶ Weigh & Frank ─▶ Log Dispatch Book ─▶ Rider/Post!',
      description: 'End-to-end incoming and outgoing mail security flow preventing lost cheques, wrong envelopes, and unlogged deliveries.',
    },
    workedExamples: [
      {
        problem: 'While opening morning mail alone, a junior Mail Clerk finds a crisp envelope marked **“CONFIDENTIAL — FOR HR MANAGER’S EYES ONLY”** plus an open-tray letter missing its stated attached invoice. How should he act on both?',
        steps: [
          'Confidential letter: DO NOT slit open! Log envelope receipt on outside register and hand **sealed straight to the HR Manager** (or her PA).',
          'Missing attachment letter: Stamp current **Date/Time Received**, pencil calmly in corner margin *“Stated invoice not enclosed on opening — signed [Initials/Date]”*, staple envelope safely, and notify the Accounts/Buying department right away!',
        ],
        answer: 'Pass the Confidential envelope strictly UNOPENED to HR; mark “Attachment missing upon opening” with date/initials on the second letter and retain envelope.',
      },
      {
        problem: 'An admin staff sends a newsletter to 120 scholarship applicants putting everyone’s email inside the **“To:”** or **“CC:”** box! Spot the digital mail error and fix it.',
        steps: [
          'Putting 120 private email addresses into “To” or “CC” exposes every applicant’s private email publicly—causing privacy breaches and messy “Reply All” spam chains!',
          'Fix: Put company email in “To:” and place all 120 recipients inside **BCC (Blind Carbon Copy)**!',
        ],
        answer: 'Privacy breach! Always put mass recipients strictly inside **BCC (Blind Carbon Copy)**.',
      },
    ],
    keyPoints: [
      'Route any letter stamped Private, Personal, or Confidential completely UNOPENED to the named recipient.',
      'Check incoming enclosures immediately, stamp receipt Date/Time clearly, and log cheques into the Remittance Book.',
      'Verify executive signatures and attached enclosures BEFORE sealing outgoing envelopes; Window Envelopes eliminate mixups.',
      'Franking machines save time and eliminate pilferage of loose postage stamps; log rider costs in Dispatch Books.',
      'Use BCC cleanly on bulk emails and verify PDF attachments prior to hitting Send.',
    ],
    topicSummary: 'Structured incoming and outgoing mail controls—unopened confidential routing, enclosure verification, remittance logs, window envelopes, franking meters, dispatch registers, and BCC email care—guarantee rapid secure correspondence.',
    practiceQuestions: [
      { question: 'List the six sequential steps of proper Incoming Mail processing.', answer: 'Receive/collect, Sort (separating Private/Confidential unopened), Open carefully & check enclosures, Date-stamp, Log in Mail/Remittance Register, and Distribute to departments.', explanation: 'Protects enclosures and legal timestamps.' },
      { question: 'What must a Mail Clerk NEVER do with an envelope marked “Confidential” or “Personal”?', answer: 'Never slice it open—log the outer arrival and pass it completely sealed directly to the named officer.', explanation: 'Legal and ethical privacy duty.' },
      { question: 'Explain two major advantages of using Window Envelopes for monthly customer bills.', answer: 'Saves re-typing addresses twice onto envelopes AND makes it nearly impossible to stuff Customer A’s invoice into Customer B’s envelope.', explanation: 'Single inside address serves both letter and window.' },
      { question: 'How does a Franking Machine improve outgoing mail administration compared with loose postage stamps?', answer: 'Prints exact prepaid metered postage fast with zero sticky-stamp theft or wasted overpayment.', explanation: 'Tracks total monthly postal budget automatically.' },
      { question: 'Why is keeping a torn incoming envelope temporarily important if the enclosed letter lacks a letterhead address?', answer: 'Because the return address or postmark stamped on the outer envelope may be the ONLY clue identifying the sender and dispatch date!', explanation: 'Staple behind letter when needed.' },
      { question: 'Differentiate between CC and BCC when dispatching an official email.', answer: 'CC (Carbon Copy) reveals recipient emails to everyone on the thread; BCC (Blind Carbon Copy) hides recipient emails privately from one another.', explanation: 'Essential privacy rule for client mailings.' },
    ],
  },
  {
    id: 'sss-office-prac-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-office-prac',
    term: 'First Term',
    order: 7,
    title: 'Office Furniture & Ergonomics',
    summary: 'Selecting Functional Office Furniture (Ergonomic Swivel Chairs, Modular Desks, Fire-Rated Filing Cabinets), Workstation Measurements, Lighting/Ventilation & Preventing RSI.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Spend six straight hours slumped onto a hard wobbling wooden stool facing a low table under a flickering fluorescent tube—your neck burns, eyes sting, wrists throb, and typing errors double by 3 p.m.! **Office Furniture & Ergonomics** isn’t wasteful corporate luxury: choosing adjustable **lumbar chairs**, eye-level **screens**, **glare-free illumination**, and neat **cable management** prevents chronic **Repetitive Strain Injury (RSI)** while boosting daily focus cleanly.',
    definitions: [
      { term: 'Office Ergonomics', meaning: 'Science of fitting desks, chairs, keyboards, lighting, and room airflow comfortably to human body dimensions rather than forcing bodies to contort around bad furniture!' },
      { term: 'RSI (Repetitive Strain Injury)', meaning: 'Painful tendon/nerve inflammation in wrists, forearms, neck, or shoulders (such as Carpal Tunnel Syndrome) caused by awkward repetitive typing, mouse clicking, or bad desk height.' },
      { term: 'Ergonomic Task Chair', meaning: 'Five-star caster office chair featuring adjustable seat height, supportive **lumbar curve backrest**, breathable cushion, and forearm-level armrests.' },
      { term: 'Modular Workstation', meaning: 'Interlocking standardized desk panels, drawers, and cable trays reconfigurable easily when teams expand or reorganize.' },
      { term: 'Fire-Resistant Filing Cabinet', meaning: 'Heavy insulated steel locking cabinet shielding vital contracts, deeds, and master archives from flames, moisture, and pests.' },
    ],
    formulas: [
      { label: 'Golden 90-90-90 Seated Ergonomics Rule', expression: 'Elbows ≈ 90° Flat on Desk  +  Hips ≈ 90–100° Supported at Lumbar  +  Knees ≈ 90° + Feet Flat on Floor (or Footrest!)', notes: 'Top edge of monitor sits right AT or slightly BELOW eye level (~50–70 cm away)—never cranking your neck upward or downward!' },
      { label: '20-20-20 Eye-Strain Saver', expression: 'Every 20 Minutes on Screen  ──▶  Look 20 Feet (6 m) Away Across Room/Window  for  20 Seconds!', notes: 'Relaxes eye focusing muscles instantaneously and stops dry-eye office headaches!' },
    ],
    sections: [
      {
        heading: 'Choosing Durable, Ergonomic Furniture for Real Nigerian Offices',
        paragraphs: [
          'Buying cheap brittle plastic chairs breaks within six months and costs double to replace! Smart procurement evaluates five benchmarks: **1. Durability & Smooth Edges** (rounded desk edges prevent bruised arms and snagged clothes; sturdy powder-coated steel resists humid rust); **2. Adjustability** (pneumatic height levers fit tall 1.85 m clerks and shorter 1.55 m clerks cleanly!); **3. Lumbar & Wrist Alignment** (flat neutral wrists floating gently parallel to keyboards—never bent sharply upward onto hard wooden desk edges!); **4. Integrated Cable Management**; and **5. Locking Fire-Rated Storage** for sensitive cabinets.',
        ],
      },
      {
        heading: 'Controlling Lighting Glare, Noise, Temperature & Workplace Micro-Breaks',
        paragraphs: [
          'Even a million-naira chair fails inside a dark echoing sauna! Arrange desks **perpendicular (sideways) to sunny windows** with sheer blinds so sunlight never bounces white glare off computer glass straight into your retinas or forces backlit squints. Keep thermal comfort near **22–25°C** with cross-ventilation or serviced AC filters, dampen typewriter/printer chatter using acoustic wall felt/carpets, and adopt the **5-minute hourly stand-stretch habit** (walking to collect prints or hydrating) to keep lumbar blood flowing!',
        ],
      },
    ],
    typesList: [
      { name: 'Executive & Ergonomic Task Seating', description: 'Height-adjustable 5-wheel swivel chairs with lumbar curve, tilt lock, and padded armrests.', example: 'Mesh-back chair staying cool during humid afternoons.' },
      { name: 'Desks & Modular Workstations', description: 'Typing/L-shaped stations (~72–75 cm height), reception counters (split seated/standing tier), conference tables.', example: 'L-shaped corner desk giving customer service room for PC + paperwork.' },
      { name: 'Secure Storage Furniture', description: '4-drawer vertical filing cabinets (with anti-tilt interlock!), lateral shelf racks, fireproof safes.', example: 'Anti-tilt mechanism preventing heavy top drawers pulling whole steel cabinet onto clerk!' },
    ],
    characteristics: [
      'A safe vertical steel filing cabinet opens only ONE drawer at a time (**anti-tilt safety lock**) so top-heavy drawers never tip forward onto feet!',
      'Chair seat pan leaves ~2–3 fingers gap behind knees so blood circulates freely without numb calves.',
      'Monitor top bezel aligns horizontally with standing/seated eye height at arm’s length (~50–70 cm).',
      'Always unplug or turn off loose frayed extension cables and route wires cleanly inside floor/desk grommets.',
    ],
    advantages: [
      'Cuts costly neck pain, lower-back absenteeism, and wrist Carpal Tunnel claims dramatically.',
      'Modular standardized desks pack flexibly as teams double without demolishing office floors.',
      'Clean non-glare lighting and acoustic comfort speed accurate typing and proofreading.',
    ],
    disadvantages: [
      'Buying shiny cheap fixed-height stools causes early staff burnout and chronic back aches.',
      'Placing computers directly facing or backing bright unshaded windows produces severe eye glare.',
      'Pulling open two heavy top drawers simultaneously on an unanchored old cabinet risks tipping crush injuries!',
    ],
    table: {
      title: 'Ergonomic Workstation Checklist: Healthy vs. Harmful Setup',
      headers: ['Workstation Part', 'Correct Ergonomic Standard', 'Harmful Setup Causing Injury'],
      rows: [
        ['Chair & Spine', 'Feet flat on floor; knees 90°; backrest hugs lower lumbar', 'Dangling feet; curled forward “C-spine” slump'],
        ['Monitor Height', 'Top of screen at eye level, ~60 cm away, perpendicular to window', 'Laptop flat on knee forcing chin down 45°; blinding window behind'],
        ['Keyboard & Mouse', 'Elbows 90° beside ribs; wrists flat straight neutral', 'Reaching far upward onto high counter twisting wrists sharply'],
        ['Filing Cabinet', 'Bottom-up loading + anti-tilt interlock closing drawers firmly', 'Top drawer stuffed heavy; leaving bottom drawer kicked open in aisle!'],
      ],
    },
    diagram: {
      title: 'Ideal 90-90-90 Ergonomic Desk Posture',
      ascii:
        '       (Eyes level with TOP of screen ~60 cm away!)\n' +
        '           O    ───────▶  [Monitor]\n' +
        '          /|\\  (Elbows 90°, Wrists Straight!)\n' +
        '       [Chair]═╝════[Desk Top ~74cm]\n' +
        '          │  \\___(Hips & Knees 90°)\n' +
        '          │     │\n' +
        '         ═╧═   [Feet Flat on Floor!]',
      description: 'Side-profile alignment keeping cervical spine, lower lumbar, wrists, and knees in zero-strain neutral angles.',
    },
    workedExamples: [
      {
        problem: 'A shorter clerk (1.52 m tall) sits at a tall fixed 76 cm reception desk: when she raises her chair high enough for straight 90° elbows on the keyboard, her heels dangle completely in mid-air! Give ONE zero-cost instant ergonomic fix.',
        steps: [
          'Dangling legs press sharp chair edge under thighs, cutting leg circulation and triggering lower back sag!',
          'Do NOT lower the chair (that twists her wrists painfully upward!).',
          'Simply slide a sturdy flat **footrest** (even a firm wooden block/ream-box support) right beneath her feet so knees rest comfortably at 90° while wrists stay flat at keyboard height!',
        ],
        answer: 'Keep chair height aligned to 90° keyboard elbows and place a firm **ergonomic footrest** squarely under her feet.',
      },
      {
        problem: 'A clerk loads a brand-new 4-drawer steel filing cabinet starting straight into the **TOP** drawer alone while leaving the bottom three empty—then pulls the top drawer open! What physical hazard occurs immediately?',
        steps: [
          'Heavy files packed at chest height with empty drawers below raise the cabinet’s centre of gravity dangerously high.',
          'Sliding the heavy top drawer forward tips the entire cabinet violently face-down onto the clerk!',
          'Fix: Always load heavy files **bottom drawer first**, anchor tall cabinets to walls where needed, and close every drawer before opening the next.',
        ],
        answer: 'Severe tipping crush hazard! Always fill from the bottom drawer upward and open only ONE drawer at a time.',
      },
    ],
    keyPoints: [
      'Ergonomics fits workstations safely to workers—enforcing 90° elbows, neutral straight wrists, lumbar support, and eye-level monitors.',
      'Practice the 20-20-20 visual break and short hourly stretch walks to fight Repetitive Strain Injury (RSI).',
      'Orient screens perpendicular to windows with blinds to kill eye-fatiguing glare.',
      'Load steel filing cabinets from the bottom drawer upward and never leave open drawers protruding into walkways.',
      'Choose durable, rounded-edge, lockable, fire-resistant storage for long-term value.',
    ],
    topicSummary: 'Thoughtful selection and ergonomic arrangement of desks, task chairs, eye-level screens, non-glare lighting, and safe anti-tilt cabinets protects worker bodies from RSI while driving comfortable daily productivity.',
    practiceQuestions: [
      { question: 'Define Office Ergonomics and state its primary goal.', answer: 'Designing and arranging office furniture, tools, lighting, and posture to fit human anatomy safely—maximizing comfort while preventing injury and fatigue.', explanation: 'Adapt the desk to the person, never the reverse.' },
      { question: 'What is Repetitive Strain Injury (RSI), and what two bad desk habits trigger it?', answer: 'Painful nerve/tendon injury in wrists, shoulders, or neck; triggered by bent-upward awkward typing wrists and non-stop hours without stretch breaks.', explanation: 'Carpal tunnel syndrome is a famous example.' },
      { question: 'State the 90-90-90 rule plus ideal monitor height for safe computer posture.', answer: 'Elbows ~90°, hips ~90°, knees ~90° with feet flat; monitor top bezel right at or slightly below horizontal eye level ~50–70 cm away.', explanation: 'Stops forward neck slouch and wrist compression.' },
      { question: 'Explain the “20-20-20 Rule” for office screen users.', answer: 'Every 20 minutes of screen focus, look at an object 20 feet (~6 metres) away for at least 20 seconds.', explanation: 'Relaxes ciliary eye muscles against dry-eye headaches.' },
      { question: 'Why should computer screens sit sideways (perpendicular) to bright windows rather than facing straight toward or away from glass?', answer: 'Facing glass causes blinding backlit squints; backing glass casts bright mirror glare directly onto the monitor glass.', explanation: 'Sideways window alignment cuts glare cleanly.' },
      { question: 'Give two safety rules for operating multi-drawer steel filing cabinets.', answer: 'Load from the bottom drawer upward (heavy base) and never leave more than one drawer pulled open at once (always shut firmly after use!).', explanation: 'Prevents tipping crashes and bruised shins.' },
    ],
  },
  {
    id: 'sss-office-prac-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-office-prac',
    term: 'First Term',
    order: 8,
    title: 'Office Ethics & Confidentiality',
    summary: 'Workplace Integrity, Professional Dress & Punctuality, Protecting Trade Secrets & Data Privacy (NDPA), Zero Bribery/Kickbacks & Reporting Whistleblowing Safely.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Every desk inside an Accounts, HR, Hospital, or Legal office touches raw trust: unmasked bank pins, staff medical diagnoses, secret product recipes, and million-naira tender bids! Skillful typing means nothing if a clerk sells vendor quotes to rivals for a “brown envelope” or gossips about payroll inside commercial buses. **Office Ethics & Confidentiality** anchors the moral spine earning lifelong promotions and spotless institutional trust.',
    definitions: [
      { term: 'Office Ethics (Work Ethic)', meaning: 'Moral principles guiding honest, punctual, respectful, accountable, and corruption-free professional conduct inside workplaces.' },
      { term: 'Confidentiality', meaning: 'Strict legal and moral duty NOT to disclose private client, medical, payroll, HR, or corporate strategic data to unauthorized outsiders—or even unauthorized colleagues!' },
      { term: 'Conflict of Interest', meaning: 'Situation where an employee’s private family or side-business gain clashes with impartial judgment for their employer (e.g., awarding printing contracts silently to a cousin’s overpriced firm!).' },
      { term: 'Bribery & Kickbacks', meaning: 'Illegally offering or accepting cash, gifts, or favours to slant procurement bids, hide shortages, or grant unfair approvals.' },
      { term: 'Data Protection (NDPA 2023) & Clean-Desk Policy', meaning: 'Nigerian Data Protection Act rules safeguarding personal client data lawfully—supported daily by locking PCs (`Win+L`) and clearing papers off desks before leaving!' },
    ],
    formulas: [
      { label: 'Three Tests Before Acting Ethically', expression: '1. Is It Legal?   +   2. Does It Violate Confidentiality / Conflict Rules?   +   3. Would I Be Proud If It Printed on Front-Page News?', notes: 'If you have to hide an act in whispers or secret burner chats, it fails Ethics immediately!' },
      { label: 'Digital Desk Lock Habit', expression: 'Step Away Even 60 Seconds  ──▶  Lock Screen (Win + L / Ctrl+Cmd+Q)  +  Flip Private Files Shut!', notes: 'Unattended unlocked payroll computers invite curious eyes within ten seconds!' },
    ],
    sections: [
      {
        heading: 'Core Pillars of Professional Office Ethics & Anti-Corruption',
        paragraphs: [
          'Outstanding administrators live five visible virtues daily: **1. Punctuality & Reliability** (honouring paid clock-in hours without endless fake errands); **2. Honesty with Company Property** (zero private printing of 300 wedding invites on office toner, zero padded travel receipts, zero petty-cash skimming); **3. Impartial Anti-Bribery** (declaring any vendor gift immediately and recusing yourself transparently whenever a relative bids—eliminating **Conflicts of Interest**!); **4. Respectful Teamwork** (zero bullying, tribal bias, or sexual harassment); and **5. Diligence & Continuous Learning**.',
        ],
      },
      {
        heading: 'Safeguarding Confidentiality, Cyber Hygiene & Safe Whistleblowing',
        paragraphs: [
          'Under **Nigeria’s Data Protection Act (NDPA 2023)**, leaking customer NIN numbers, BVN data, hospital lab records, or employee addresses carries heavy statutory fines alongside instant dismissal! Practical daily defense is effortless: enforce a **Clean-Desk Policy** (lock payroll binders inside drawers overnight!), shred unwanted confidential drafts cleanly (**cross-cut shredders**, never open wastebaskets!), **never stick written passwords onto monitors**, never speak client names loudly in public lifts/buses, and verify suspicious urgent email wire requests by voice phone (**stopping phishing scams**)!',
          'Finally, if an honest clerk spots severe embezzlement or safety cover-ups, ethical **Whistleblowing** escalates verified facts discreetly through formal Audit/Compliance hotlines rather than blackmail.',
        ],
      },
    ],
    typesList: [
      { name: 'Data & Document Confidentiality', description: 'Clean-desk policy, screen locking (`Win+L`), cross-cut shredding, strong unique passwords, BCC emails.', example: 'Refusing gently when a curious friend outside HR asks “How much does Bola earn?”' },
      { name: 'Procurement & Financial Integrity', description: 'Declaring conflicts of interest, rejecting vendor kickbacks, honest expense vouchers.', example: 'Recusing yourself formally from tender scoring when a brother’s logistics company applies.' },
      { name: 'Professional Comportment & Respect', description: 'Punctuality, neat modest dress code, courteous anti-harassment culture, loyal discretion.', example: 'Never disparaging clients or internal struggles across personal social media.' },
    ],
    characteristics: [
      'Confidentiality persists EVEN AFTER leaving or retiring from an employer (**Non-Disclosure duty**)!',
      'Need-to-Know access means an honest IT clerk still has zero right reading HR medical files.',
      'Even a tiny un-declared “thank-you hamper” from a bidder mid-tender creates dangerous Conflict of Interest!',
      'Cross-cut shredders pulverize sensitive bank drafts cleanly compared with easily glued strip-shredders or open trash cans.',
    ],
    advantages: [
      'Builds ironclad personal career reputation attracting senior trust and top promotions.',
      'Protects firms from devastating NDPA data-breach lawsuits, tender protests, and cyber fraud.',
      'Fosters respectful psychologically safe teams free from rumour-mongering and favouritism.',
    ],
    disadvantages: [
      'A single careless leaked medical or banking screenshot triggers criminal prosecution and job loss.',
      'Tolerating small “brown envelope” procurement favours quietly balloons supply prices 30%+!',
      'Gossiping about colleague weaknesses destroys team cooperation overnight.',
    ],
    table: {
      title: 'Workplace Ethical Dilemmas & Right Professional Action',
      headers: ['Real Office Dilemma', 'Wrong Unethical Choice', 'Right Ethical Standard'],
      rows: [
        ['Best friend bids on company printing', 'Secretly WhatsApp rival quotes so friend wins', 'Declare conflict in writing & step off scoring panel!'],
        ['Need to rush for lunch for 5 minutes', 'Leave unlocked HR salary spreadsheet glowing on desk', 'Press `Win + L` screen lock & close file folder cleanly'],
        ['Old printed customer account drafts', 'Crumple straight into open lobby trash bin', 'Feed cleanly through cross-cut confidential shredder'],
        ['Boss asks you to falsify travel fuel receipt', 'Forge ₦40,000 bill to keep half each', 'Politely refuse illegal falsification; log genuine exact receipt'],
      ],
    },
    diagram: {
      title: 'Clean-Desk & Confidentiality Four-Point Lock',
      ascii:
        '  [1. LOCK SCREEN (Win+L)] ──▶ [2. CLEAR PAPER INTO LOCKED DRAWER]\n' +
        '            ▲                                    │\n' +
        '            │                                    ▼\n' +
        '  [4. ZERO PUBLIC BUS/SOCIAL GOSSIP] ◀── [3. SHRED SENSITIVE DRAFTS!]',
      description: 'Four-corner physical and digital protection habit guarding confidential office records daily.',
    },
    workedExamples: [
      {
        problem: 'A purchasing officer’s elder brother submits a tender bid to supply 50 office laptops. Nobody on the board knows they share parents, and the brother actually offered a genuine fair market price! Should the purchasing officer quietly vote for him?',
        steps: [
          'Even if the brother’s price looks competitive, secret family ties create an unmistakable **Conflict of Interest** destroying tender fairness!',
          'Ethical step: **Disclose** the family relationship formally in writing to the Tender Committee IMMEDIATELY and **recuse (excuse)** himself from evaluating or voting—letting neutral colleagues judge strictly on merit!',
        ],
        answer: 'No! Declare the family relationship transparently in writing immediately and step away from evaluation and voting.',
      },
      {
        problem: 'A tired HR assistant grabs lunch leaving an open sheet titled *“2025 Staff Performance Warnings & Salaries”* on her unlocked desk monitor; two passing interns peek and post gossip across a WhatsApp group. Name two broken office controls.',
        steps: [
          '1. Failed **Clean-Desk & Screen-Lock Rule** (must lock screen `Win+L` and shut private folders before walking away even 30 seconds!).',
          '2. Failed **Confidentiality / NDPA Data Privacy** (personal salaries & disciplinary files belong strictly locked to need-to-know HR alone—both assistant AND snooping interns violated workplace confidentiality!).',
        ],
        answer: 'Breach of Clean-Desk/Screen-Lock security and Confidential Personnel Privacy under office ethics and NDPA rules.',
      },
    ],
    keyPoints: [
      'Office ethics blends punctuality, honesty with company time/supplies, zero bribery, and mutual workplace dignity.',
      'Confidentiality shields customer, employee, medical, and trade data on a strict Need-to-Know basis—even after leaving the firm!',
      'Always declare Conflicts of Interest transparently in writing and recuse yourself from conflicted decisions.',
      'Practice Clean-Desk hygiene daily: lock computer screens (`Win+L`), cross-cut shred waste, and avoid sticky-note passwords.',
      'Reject fake expense padding and vendor kickbacks—integrity outperforms quick dirty cash every career year.',
    ],
    topicSummary: 'Uncompromising office ethics—honesty, punctuality, zero bribery, conflict-of-interest disclosure, clean-desk screen locking, and NDPA confidentiality—guards institutional integrity and accelerates honorable careers.',
    practiceQuestions: [
      { question: 'Define “Confidentiality” inside an administrative office and name three sensitive document types.', answer: 'Strict duty not to share privileged business or personal data with unauthorized persons; applies to payroll records, medical/HR files, and confidential tender bids.', explanation: 'Protects legal rights and competitive strategy.' },
      { question: 'What is a “Conflict of Interest,” and what exact two steps resolve it honorably?', answer: 'When private family/financial gain clashes with impartial office duty; resolve via immediate written disclosure plus stepping away (recusal) from that decision.', explanation: 'Transparency protects both officer and company.' },
      { question: 'State three daily Clean-Desk habits protecting digital and paper office data.', answer: 'Locking screen (`Win+L`) whenever leaving desk, locking sensitive papers inside cabinets overnight, and cross-cut shredding unwanted drafts.', explanation: 'Prevents opportunistic snooping.' },
      { question: 'Why is sticking written computer passwords onto monitor corners dangerous?', answer: 'Any visitor, cleaner, or thief glancing at your desk gains instant live access to corporate banks and confidential ledgers.', explanation: 'Use memorized passphrases or secure password managers.' },
      { question: 'Give two examples of minor workplace dishonesty often wrongly excused as “normal.”', answer: 'Stealing office A4 paper/toner for private home printing and inflating taxi/hotel expense receipts.', explanation: 'Small integrity compromises corrode overall ethics.' },
      { question: 'Does an employee’s confidentiality obligation end immediately on their resignation day?', answer: 'No—legal and ethical duties covering trade secrets and private client/staff data remain strictly binding long after resignation.', explanation: 'Standard non-disclosure law.' },
    ],
  },
];
