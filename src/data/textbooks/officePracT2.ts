import type { ExtraSubjectTopic } from '../../types';

export const OFFICE_PRAC_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-office-prac-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-office-prac',
    term: 'Second Term',
    order: 9,
    title: 'Filing Systems & Mail Handling',
    summary: 'Linking Incoming/Outgoing Mail Directly into Active Filing Systems: Flat vs Vertical Filing, Lateral/Suspension Storage, Cross-Referencing & Tracer Out-Cards.',
    readMinutes: 16,
    notes: [],
    introduction:
      'What happens to a signed supplier contract or urgent customer complaint letter ten seconds AFTER the Mail Room finishes stamping and routing it? Without disciplined **Filing**, priceless correspondence piles hopelessly in “To-Be-Filed” wire baskets until customers call screaming! Connecting crisp **Mail Handling** straight into structured **Vertical & Lateral Filing** turns chaotic paper mountains into 30-second retrieval.',
    definitions: [
      { term: 'Filing', meaning: 'Systematic arrangement, safe storage, and indexing of processed correspondence, receipts, and records inside folders/cabinets so any item can be retrieved swiftly whenever needed.' },
      { term: 'Horizontal (Flat) vs. Vertical Filing', meaning: 'Horizontal lays documents flat one atop another inside tray boxes (harder to pull bottom sheets!); Vertical stands folders upright on edges inside suspension pockets for instant top-tab reading.' },
      { term: 'Lateral Suspension Filing', meaning: 'Space-saving upright folders hung sideways along narrow shelf rails like library books—exposing ALL side spine labels visibly at once without pulling out heavy drawers!' },
      { term: 'Tracer (Out-Guide / Charge-Out Card)', meaning: 'Bright coloured placeholder card inserted straight into a cabinet slot whenever a file is borrowed—recording Borrower Name, Date Taken, and Return Due Date!' },
      { term: 'Cross-Reference Slip', meaning: 'Bridge sheet placed under alternative subject/name headings pointing straight to a single master folder wherever a document spans two subjects (e.g., an employee’s road-crash hospital bill!).' },
    ],
    formulas: [
      { label: 'Post-Mail Filing Lifecycle', expression: 'Mail Actioned  ──▶  Stamp "FILE" + Initials!  ──▶  Sort Chronologically (Latest on Top!)  ──▶  File Upright + Update Out-Card!', notes: 'NEVER file an unactioned mail piece—always verify the officer wrote “FILE / Actioned” first!' },
      { label: 'Latest-on-Top Rule Inside Every Folder', expression: 'Newest Letter / Reply on TOP of Folder Stack   |   Oldest Initial Letter at BOTTOM!', notes: 'Flipping open the folder cover immediately shows the newest status without rummaging through 50 sheets!' },
    ],
    sections: [
      {
        heading: 'From Actioned Mail Basket to Safe Vertical & Lateral Folders',
        paragraphs: [
          'Every letter leaving an executive’s out-tray needs a crisp green/pen release mark—**“FILE — [Initials]”**—proving the inquiry was actually answered rather than accidentally buried! Next, filing clerks **check staples** (removing fragile rusty pins), repair torn punched edges, write the **File Code** top-right, and punch papers cleanly into **Two-Prong / Spring-Clip Folders** with the **most recent date always sitting on top**.',
          'Compare physical cabinets wisely: **Horizontal (Flat) trays** suit giant rolled architectural blueprints and large legal deeds; **Vertical 4-Drawer Cabinets** hold standard A4 suspension pockets safely behind fire locks; while **Lateral Sliding-Door Shelving** stores nearly **40% more files per square metre** in tight hallways because zero aisle space gets wasted swinging deep drawers open!',
        ],
      },
      {
        heading: 'Stopping Lost Files: Cross-Referencing & Borrower Out-Cards',
        paragraphs: [
          'Two headaches plague busy registries: **double-topic letters** and **vanished borrowed folders**! Solve double-topic letters (e.g., a letter discussing *both* Lagos Fleet Purchase AND Staff Safety Insurance) without wasteful duplicate photocopying by placing the original inside *Fleet Purchase* and dropping a concise **Cross-Reference Sheet** inside *Staff Insurance* pointing straight to the master code!',
          'Solve “Who took the Dangote Contract folder?!” forever with **Tracer Out-Cards**: NOBODY removes any folder without slipping a bright orange Out-Guide showing *Name, Ext., Date Taken* directly into the empty pocket—and registries chase overdue files automatically after 48 hours!',
        ],
      },
    ],
    typesList: [
      { name: 'Vertical & Suspension Filing', description: 'Upright A4 drawers holding hooked manila cradles—top clear tabs pop instantly into view.', example: 'Standard HR employee dossiers inside 4-drawer locking steel cabinets.' },
      { name: 'Lateral Shelf Filing', description: 'Folders hung side-by-side along high open/tambour shelves saving floor aisle clearance.', example: 'Hospital medical record halls holding 20,000+ patient files compactly.' },
      { name: 'Flat / Plan-Chest & Electronic EDMS', description: 'Horizontal flat drawers for giant maps/deeds vs Cloud Document Scanning (PDF OCR search).', example: 'Civil engineering firm pairing flat blueprint chests with indexed cloud scans.' },
    ],
    characteristics: [
      'Never punch holes right through key contract signatures or printed dates—leave generous left punch margins.',
      'Latest correspondence ALWAYS fastens right on top inside chronological folders.',
      'Never overstuff folders past 75% capacity; split neatly into *Vol. I / Vol. II* once thick.',
      'Use bright colour-coded spine tabs (e.g., Red = Finance, Blue = HR, Green = Sales) so a misfiled green folder inside red jumps out visually within one second!',
    ],
    advantages: [
      'Cuts average file-retrieval time from frustrating 40-minute hunts down to under 30 seconds.',
      'Lateral shelving reclaims valuable office floor rent over deep pull-out drawers.',
      'Tracer Out-Cards and Cross-References eliminate lost borrowed files and misfiled multi-topic letters.',
    ],
    disadvantages: [
      'Horizontal flat stacking forces clerks to lift 30 sheets just to inspect older bottom records.',
      'Filing unactioned inbound mail accidentally drops urgent customer complaints into silent oblivion.',
      'Omitting Borrower Out-Cards lets one careless manager hoard vital files inside a locked drawer for months.',
    ],
    table: {
      title: 'Comparing Horizontal, Vertical & Lateral Physical Filing',
      headers: ['Method', 'Folder Orientation', 'Best Suited Documents', 'Space & Retrieval Trade-Off'],
      rows: [
        ['Horizontal (Flat)', 'Stacked flat horizontally', 'Blueprints, maps, fragile oversized deeds', 'Slow bottom retrieval; protects curled large sheets'],
        ['Vertical Cabinet', 'Upright front-to-back inside drawers', 'Active daily A4 office correspondence & HR files', 'Fast top-tab reading; needs deep aisle draw space'],
        ['Lateral Shelving', 'Side-by-side upright on shelf rails', 'High-volume hospitals, law firms, banks', 'Ultra-compact aisle savings; instant spine scan'],
      ],
    },
    diagram: {
      title: 'Tracer Out-Card & Cross-Reference System',
      ascii:
        '  CABINET SLOT:  [File A]  [OUT-GUIDE CARD! Borrowed by: Tunde (Accounts) 14/05]  [File C]\n\n' +
        '  MULTI-TOPIC LETTER:  Original goes to [Fleet File] ◀── Cross-Ref Slip sits in [Insurance File!]',
      description: 'Physical control markers tracking checked-out folders and cross-indexing dual-subject letters without messy photocopies.',
    },
    workedExamples: [
      {
        problem: 'A letter arrives from Zenith Insurers covering BOTH (1) Comprehensive Renewal for Delivery Van KJA-201 and (2) Medical Claim for Driver Musa injured on duty. How should the Registry file ONE original copy safely so neither Motor Fleet nor HR loses it?',
        steps: [
          'Pick the primary subject folder—say **Vehicle Insurance & Fleet (KJA-201)**—and fasten the original stamped letter right on top inside that folder.',
          'Fill a single crisp **Cross-Reference Sheet** (*“Ref: Letter 12/05 from Zenith re: Musa medical claim — Original filed under Fleet/KJA-201”*) and place it straight into **Musa’s HR/Medical File**!',
        ],
        answer: 'File the original under primary **Fleet/Insurance** and place a signed **Cross-Reference Slip** inside **Driver Musa’s HR File**.',
      },
      {
        problem: 'An accounts manager shouts that the 2024 Audit Folder vanished from the cabinet. If the Registry uses Tracer Out-Cards properly, how quickly can they locate it?',
        steps: [
          'Open the exact 2024 Audit Cabinet slot: instead of empty confusing gap, a bright **Tracer Out-Card** sits right there reading *“Taken by: Miss Chidi (External Audit Prep) | Date: 12 Nov | Ext: 204”*!',
        ],
        answer: 'Within 15 seconds straight from the Tracer Out-Card sitting inside the empty folder space!',
      },
    ],
    keyPoints: [
      'Always verify executive “FILE” release sign-off before archiving actioned incoming/outgoing mail.',
      'Place newest dated letters right on TOP inside neat upright folders with clean left punch margins.',
      'Vertical cabinets suit standard active files; Lateral racks save up to 40% space for huge registries; Flat drawers guard large blueprints.',
      'Insert bright Tracer Out-Cards whenever any folder leaves the cabinet, and split bloated folders into Vol. I / Vol. II.',
      'Use Cross-Reference slips for multi-topic letters and colour-coded tabs to expose misfiles instantly.',
    ],
    topicSummary: 'Linking disciplined mail release sign-offs cleanly into Vertical, Lateral, or Flat filing supported by latest-on-top chronology, Cross-Reference slips, colour tabs, and Tracer Out-Cards ensures zero lost corporate correspondence.',
    practiceQuestions: [
      { question: 'Why should clerks NEVER file an incoming letter unless it carries an executive’s “FILE” release mark?', answer: 'Without release initials, an unactioned or unanswered urgent complaint could be accidentally buried before anyone handled it.', explanation: 'Protects customer responsiveness.' },
      { question: 'Compare Vertical Filing vs Lateral Filing in one crisp sentence.', answer: 'Vertical filing arranges upright folders front-to-back inside pull-out drawers, whereas Lateral filing hangs folders side-by-side along compact shelves saving corridor width.', explanation: 'Lateral maximizes tight archive density.' },
      { question: 'Explain the exact role of a Tracer (Out-Guide) Card inside an active filing room.', answer: 'Replaces any borrowed folder temporarily in the cabinet showing Borrower Name, Department, and Date Borrowed so missing files never vanish.', explanation: 'Core registry accountability tool.' },
      { question: 'Where does the newest reply letter go inside a standard chronological office folder?', answer: 'Fastened cleanly right on TOP of earlier correspondence (newest on top, oldest at bottom).', explanation: 'Instant access to latest status.' },
      { question: 'How does a Cross-Reference Sheet prevent duplicate photocopying for a letter touching two departments?', answer: 'Original sits in one primary folder while a one-page Cross-Reference note sits in the second folder pointing straight to the master location.', explanation: 'Saves paper and prevents inconsistent updates.' },
      { question: 'What types of documents specifically require Horizontal (Flat) Plan-Chest storage instead of upright folders?', answer: 'Large architectural blueprints, engineering maps, posters, and fragile historical land parchments that crease if folded or hung.', explanation: 'Keeps large sheets flat and crease-free.' },
    ],
  },
  {
    id: 'sss-office-prac-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-office-prac',
    term: 'Second Term',
    order: 10,
    title: 'Filing Systems & Classification',
    summary: 'Five Core Filing Classifications (Alphabetical, Numerical, Subject, Geographical, Chronological), Alpha-Numeric Hybrids, Advantages & Strict Alphabetizing Rules.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Imagine organizing 5,000 hospital patient files purely by date (**Chronological**) when Mrs. Adebayo walks in forgetting which Tuesday she visited two years ago! Selecting the right **Filing Classification**—**Alphabetical, Numerical, Subject, Geographical, or Chronological**—and obeying rock-solid **alphabetizing rules** (Mac vs Mc, initials, titles like *Dr.* or *Chief*) determines whether a business finds records in ten seconds or ten days!',
    definitions: [
      { term: 'Alphabetical Classification', meaning: 'Arranging files A–Z strictly by customer/company/staff surname or primary name—self-indexing and intuitive for small-to-medium registries.' },
      { term: 'Numerical Classification', meaning: 'Assigning every client, student, or invoice a unique serial number (`0001, 0002…` or Terminal Digit), requiring a fast **A–Z Index Card / Computer Lookup** alongside unlimited neat expansion!' },
      { term: 'Subject Classification', meaning: 'Grouping all documents strictly under logical topic headings (`Training`, `Taxation`, `Fleet Repairs`, `Insurance`) regardless of sender name or date.' },
      { term: 'Geographical & Chronological Classification', meaning: 'Geographical sorts by Region/State/City (Abuja, Kano, Lagos → A–Z); Chronological sorts strictly by Year → Month → Day (ideal inside folders and bank statements!).' },
      { term: 'Alpha-Numeric Classification', meaning: 'Combined smart code pairing letter prefix with serial digits—e.g., `HR-042` or `LAG-108`—delivering both instant category recognition AND crisp numerical expansion!' },
    ],
    formulas: [
      { label: 'Strict Alphabetical Sorting Rules', expression: 'Surname First ("Okafor, Dr. Chidi", IGNORE "Dr./Chief"!)  ·  Nothing Comes Before Something ("Obi" < "Obiora"!)  ·  Hyphens Treat as One Word!', notes: 'Wait: “The Bank of Industry” files under **B** (Bank of Industry, The)—ALWAYS ignore leading “A”, “An”, or “The”!' },
      { label: 'Self-Indexing vs. Indirect Lookup', expression: 'Alphabetical / Subject / Geographical  =  DIRECT Self-Indexing (Zero Extra Card!)   ||   Numerical  =  INDIRECT (Requires A–Z Index Lookup!)', notes: 'Only choose pure Numerical when volume, privacy (medical IDs!), or common duplicate surnames justify keeping an Index!' },
    ],
    sections: [
      {
        heading: 'Comparing the Five Core Filing Classifications Realistically',
        paragraphs: [
          'Every classification shines inside its ideal domain: **Alphabetical** works effortlessly up to a few hundred files (zero separate index card required—anyone knowing A–Z finds *Bello, Amina* cleanly!), yet crumbles in huge Nigerian institutions crammed with 900 *Ibrahims* or *Okafor*s! That’s why universities, banks, and hospitals turn to **Numerical Filing** (`Matric/Account No. 2025/0419`): infinite growth, strict privacy (numbers reveal zero patient names on open shelf spines!), and instant missing-file spot checks—paired cleanly with a digital or card **A–Z Cross-Index**!',
          'Meanwhile, policy directors and project managers love **Subject Filing** (`Procurement`, `Electricity`, `Scholarships`), national distributors with state reps rely on **Geographical Filing** (`North-Central → Abuja → Clients`), and Accounting vouchers/Bank Statements depend cleanly on **Chronological Filing** (`2025 → Nov → Nov 14`).',
        ],
      },
      {
        heading: 'Applying International Alphabetizing Standards Without Ambiguity',
        paragraphs: [
          'Why do messy A–Z cabinets lose files? Because Clerk 1 files *“Prof. A. Adewale”* under **P** while Clerk 2 files *“Adewale, A. (Prof.)”* under **A**! Lock down four crisp rules: **1. Invert personal names cleanly** (`Surname, Given Name, Initial`—titles like *Chief, Dr., Alhaji, Mrs.* drop into trailing parentheses and are **ignored** when sorting!); **2. Ignore leading articles** (*A, An, The* shift to the end—so *The Daily Trust* files under **D**!); **3. Word-by-word “Nothing before something”** (`Ali` precedes `Aliko`; `Abuja Mart` precedes `Abuja-North Co.`); and **4. Spell out symbols/numbers** (*“&”* sorts as **and**, *“7-Up”* sorts as **Seven-Up** unless numeric-first rule fixed!).',
        ],
      },
    ],
    typesList: [
      { name: 'Alphabetical & Geographical', description: 'Direct A–Z by Name or State/Town; effortless self-indexing for small-medium sales/HR lists.', example: 'Kano State Clients (A–Z) inside Northern Sales Drawer.' },
      { name: 'Numerical & Alpha-Numeric', description: 'Serial number IDs (plus Terminal Digit banking splits) paired with computer/card Index; preserves anonymity & huge expansion.', example: 'Student ID `SS2-048` or Hospital Folder `#094821`.' },
      { name: 'Subject & Chronological', description: 'Topic-clustered folders for policy/admin projects + date-ordered filing inside invoices/statements.', example: 'Executive Folder `Board Policies → Staff Training`.' },
    ],
    characteristics: [
      'Alphabetical filing is **Direct (Self-Indexing)**—no secondary lookup card needed.',
      'Numerical filing is **Indirect** (requires looking up Name → Number first), yet guarantees confidentiality and unlimited growth.',
      'Inside almost EVERY folder—whether Numerical, Subject, or Alphabetical—individual pages still sit **Chronologically** (newest on top)!',
      'Terminal-Digit Numerical spreads busy active files evenly across all cabinet bays instead of cramming everyone into the bottom “2025” drawer!',
    ],
    advantages: [
      'Matching classification to document retrieval clues cuts search stress dramatically.',
      'Numerical & Alpha-Numeric hide sensitive hospital/bank names from casual eyes.',
      'Uniform A–Z alphabetizing rules ensure two separate clerks always put *Chief Dr. Musa Bello* in the exact same spot.',
    ],
    disadvantages: [
      'Alphabetical cabinets congest clumsily around high-frequency initials (`A, M, O, S`) in huge populations.',
      'Losing the A–Z lookup index inside a pure Numerical vault strands clerks guessing blind numbers!',
      'Vague overlapping Subject titles (*“Repairs”* vs *“Maintenance”*) split identical files awkwardly across two drawers.',
    ],
    table: {
      title: 'Five Filing Classifications: Best Use, Pros & Watch-Outs',
      headers: ['System', 'Sorted By', 'Direct Self-Index?', 'Ideal Workplace Fit'],
      rows: [
        ['Alphabetical', 'Surname / Company A–Z', 'Yes', 'Small clinics, SME client lists, school staff'],
        ['Numerical', 'Serial / ID Number', 'No (Needs A–Z Index)', 'Banks, large hospitals, universities (privacy + scale)'],
        ['Subject', 'Topic / Theme', 'Yes (with Subject List)', 'Legal policy, engineering projects, ministries'],
        ['Geographical', 'Zone / State / City', 'Yes', 'Regional distributors, logistics, nationwide franchises'],
        ['Chronological', 'Year / Month / Day', 'Yes (Date known)', 'Receipts, bank statements, vouchers, daily logs'],
      ],
    },
    diagram: {
      title: 'Direct Alphabetical vs. Indirect Numerical Retrieval',
      ascii:
        '  ALPHABETICAL (Direct!):    Need "Obi, Ada" ──▶ Straight to Drawer [O] ──▶ Found!\n\n' +
        '  NUMERICAL (Indirect!):     Need "Obi, Ada" ──▶ [A–Z Card Index: #4092!] ──▶ Shelf [4000s] ──▶ Found!',
      description: 'Contrast showing direct A–Z lookup versus two-step indexed retrieval supporting giant private numerical archives.',
    },
    workedExamples: [
      {
        problem: 'Arrange these six messy names into strict **International Alphabetical Filing Order**:\n• The Punch Newspaper\n• Dr. Zainab Danjuma\n• Danjuma & Sons Ltd\n• Aliyu, B.\n• Aliyu-Bello Ventures\n• Alhaji K. Aliyu',
        steps: [
          'Normalize titles/articles & invert personal surnames:',
          '1. `Aliyu, B.` (Nothing before something: *Aliyu, B.* beats *Aliyu, K.*!)',
          '2. `Aliyu, K. (Alhaji)` (Ignore courtesy title *Alhaji*!)',
          '3. `Aliyu-Bello Ventures` (*Aliyu-Bello* follows *Aliyu*.)',
          '4. `Danjuma & Sons Ltd` (*Danjuma* precedes *Danjuma, Z…* or wait: compare **Danjuma, Z.** vs **Danjuma and Sons**—letter-by-letter vs word-by-word: “Danjuma and…” comes BEFORE “Danjuma, Zainab” because **A** beats **Z** cleanly!)',
          '5. `Danjuma, Zainab (Dr.)` (Ignore *Dr.*!)',
          '6. `Punch Newspaper, The` (Ignore leading *The* → **P**!)',
        ],
        answer: '1. Aliyu, B. → 2. Aliyu, K. (Alhaji) → 3. Aliyu-Bello Ventures → 4. Danjuma & Sons Ltd → 5. Danjuma, Zainab (Dr.) → 6. Punch Newspaper, The.',
      },
      {
        problem: 'A national teaching hospital holding 85,000 patient dossiers suffers constant name mix-ups (“Mrs. Fatima Ibrahim #1 vs #14!”) and privacy leaks when patients read strangers’ names on open shelves. Which filing classification solves BOTH problems?',
        steps: [
          '85,000 records crush Alphabetical A–Z queues around common surnames, and visible spine names violate medical confidentiality.',
          'Switch cleanly to **Numerical Filing (Unique Hospital Folder ID)** backed by fast **computer/card Index lookup**.',
        ],
        answer: 'Switch to **Numerical Filing** (with computer/card A–Z cross-index)—eliminating duplicate name errors and concealing patient identities on shelves.',
      },
    ],
    keyPoints: [
      'Choose among Alphabetical, Numerical, Subject, Geographical, Chronological, or Alpha-Numeric based on volume, privacy, and how users search.',
      'Alphabetical, Subject, and Geographical systems are Self-Indexing; Numerical requires a separate Index lookup.',
      'Ignore courtesy titles (Dr., Chief, Alhaji) and leading articles (A, An, The) when alphabetizing names.',
      'Use Numerical IDs wherever confidentiality (medical/bank) or huge recurring surnames exist.',
      'Keep individual pages INSIDE folders stacked chronologically with latest dates on top.',
    ],
    topicSummary: 'Matching filing classifications—Alphabetical, Numerical, Subject, Geographical, Chronological, and Alpha-Numeric—with crisp international indexing rules balances instant retrieval, scalability, and strict privacy.',
    practiceQuestions: [
      { question: 'Name the five major filing classifications and state which one requires an external lookup Index.', answer: 'Alphabetical, Numerical, Subject, Geographical, and Chronological; pure Numerical requires an external A–Z Index card/computer lookup.', explanation: 'Numbers carry no inherent name hint.' },
      { question: 'Why is Numerical Filing preferred over Alphabetical Filing in large banks and teaching hospitals?', answer: 'Supports unlimited file growth cleanly without clumping common surnames AND protects customer/patient confidentiality on physical shelves.', explanation: 'Unique IDs prevent mix-ups between same-name citizens.' },
      { question: 'Invert and sort these four entries alphabetically: Chief Bola Tinubu, The Guardian, Bank of Industry, Prof. A. Tinubu.', answer: 'Bank of Industry → Guardian, The → Tinubu, A. (Prof.) → Tinubu, Bola (Chief).', explanation: 'Ignore leading “The” and professional/traditional titles.' },
      { question: 'What is Alpha-Numeric Filing, and give one practical Nigerian office code example?', answer: 'Combining alphabetical department/region letters with serial numbers; e.g., `ABJ-104` (Abuja client #104) or `FIN-029` (Finance file #29).', explanation: 'Gives both category clarity and tidy numeric growth.' },
      { question: 'Which filing system works best for an agro-dealer managing regional warehouses across 36 States?', answer: 'Geographical Classification (State → City → Customer A–Z).', explanation: 'Aligns directly with regional delivery routes.' },
      { question: 'Give one weakness of Subject Filing and how offices prevent it.', answer: 'Two clerks might choose different topic labels (“Vehicles” vs “Transport”); fix via a written standardized Master Subject Index List.', explanation: 'Shared master vocabulary prevents split folders.' },
    ],
  },
  {
    id: 'sss-office-prac-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-office-prac',
    term: 'Second Term',
    order: 11,
    title: 'Indexing & Record Retention Rules',
    summary: 'Card/Visible Strip/Rotary/Digital Indexing Tools, Electronic Database Search, Active vs Semi-Active vs Dead Archives, Retention Schedules & Secure Disposal.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Filling shelves endlessly without **Indexing** creates a graveyard of lost contracts—and keeping every 1998 lunch receipt forever chokes office floor space! **Indexing** provides lightning pointers straight to exact shelf coordinates, while disciplined **Record Retention & Disposal Schedules** govern cleanly when documents move from active desks → cool semi-active archives → legal permanent vault OR cross-cut shredding!',
    definitions: [
      { term: 'Indexing', meaning: 'Creating systematic pointer lists, visible cards, or searchable electronic metadata tags guiding clerks swiftly to where full records sit inside Numerical, Subject, or Digital archives.' },
      { term: 'Visible Strip / Kardex Index', meaning: 'Overlapping tiered index cards or slim wall-frame strips exposing ONLY the top name/code line of dozens of records simultaneously for split-second visual scanning.' },
      { term: 'Record Retention Schedule', meaning: 'Approved corporate policy specifying exact years different document types must stay kept (**active → inactive archive → final permanent preservation or secure destruction**).' },
      { term: 'Archiving (Dead / Inactive Storage)', meaning: 'Moving rarely referenced historical records out of costly front-office cabinets into labelled off-site/basement archive boxes before statutory retention ends.' },
      { term: 'EDMS (Electronic Document Management)', meaning: 'Software capturing scanned PDFs with Optical Character Recognition (**OCR**), keyword indexing, version locks, and strict user permissions for instant computer search.' },
    ],
    formulas: [
      { label: 'Three-Stage Document Lifecycle', expression: 'ACTIVE (Front Desk, Daily Use!)  ──▶  SEMI-ACTIVE / ARCHIVE (Boxed, Occasional Tax Audit!)  ──▶  DISPOSE (Shred) OR PERMANENT VAULT!', notes: 'Never shred any active tax or litigation document before checking statutory limits!' },
      { label: 'OCR Search Power Rule', expression: 'Scanned Image PDF + OCR Text Layer + Standardized Filename (`2025-06_Zenith_Inv104.pdf`)  =  1-Second Full-Text Search!', notes: 'Random filenames like `scan_0094.pdf` make digital folders just as messy as unlabelled paper boxes!' },
    ],
    sections: [
      {
        heading: 'Mechanical & Electronic Indexing Tools That Speed Retrieval',
        paragraphs: [
          'Paper archives still employ clever physical helpers alongside software: **Vertical Card Indexes** (3×5 inch sorted A–Z drawer cards tracking Numerical customer IDs, phone numbers, and remarks); **Visible Strip / Kardex Hinged Trays** (layered staggered plastic edges exposing 40 names at a single glance—ideal for HR attendance or spare-parts bins!); and **Rotary Wheel Indexes** sitting cleanly on busy reception switchboards!',
          'In modern hybrid offices, **Digital Indexing inside EDMS** beats manual typing hands down: scanning documents with **OCR** lets clerks type *any invoice number, vendor word, or date* and pull the crisp PDF within two seconds—while keeping clean version history and **daily off-site encrypted cloud backups**!',
        ],
      },
      {
        heading: 'Designing Legal Retention Schedules & Secure Confidential Disposal',
        paragraphs: [
          'Should you shred last year’s tax ledger? **NO!** Nigerian tax law (**FIRS / CITA**), labour courts, and company statutes set clear holding periods: keep routine **delivery dockets & minor correspondence ~2–3 years**; keep **financial invoices, bank statements, VAT/PAYE schedules, & employee leave logs 6–7+ years**; keep **Pension/Injury & Tax Audit claims longer**; and **NEVER destroy Permanent Vital Records** (CAC Certificate of Incorporation, Board Minutes, Land C-of-O Title Deeds, Trademark Patents)!',
          'Once a Retention Schedule expires cleanly with **Department Head + Legal Sign-Off**, NEVER toss whole client files into roadside dumps (**dumpster-diving identity theft!**)—destroy paper via **cross-cut shredding or supervised pulping** and wipe/degauss dead hard drives cleanly!',
        ],
      },
    ],
    typesList: [
      { name: 'Physical Indexes (Card / Visible / Wheel)', description: 'Drawer cards, overlapping Kardex strips, and desk rotary wheels supporting numerical files.', example: 'Hospital patient reception desk flipping visible strip cards swiftly.' },
      { name: 'Digital EDMS & Cloud Indexing', description: 'Consistent file naming (`YYYY-MM-DD_Client_Type`), OCR searchable PDFs, role-based access.', example: 'Searching 10 years of legal leases in 0.8 seconds by keyword!' },
      { name: 'Retention Lifecycle Tiers', description: 'Temporary (<3 yrs), Statutory Financial/Tax (6–7+ yrs), Permanent Historical (Forever!).', example: 'Retaining CAC Incorporation Deed permanently inside fireproof vault.' },
    ],
    characteristics: [
      'Consistent filename conventions (`2025-05-14_Apex_Contract.pdf`) prevent chaotic digital desktops.',
      'Hold **Litigation Holds** immediately: freeze ALL scheduled shredding the moment a lawsuit or FIRS audit is threatened!',
      'Active front cabinets stay lean and breathable when semi-active boxes rotate cleanly to archives every January.',
      'Never burn private files in open street fires where half-charred sheets blow into neighbours’ yards!',
    ],
    advantages: [
      'Reclaims costly prime office rent eaten by dusty ten-year-old inactive invoice cartons.',
      'Cuts litigation fines and failed tax audits by preserving statutory records cleanly.',
      'Visible strip & digital OCR indexes slash client callback wait times sharply.',
    ],
    disadvantages: [
      'Prematurely shredding a 4-year-old tax receipt leaves firms defenceless during a 6-year FIRS assessment.',
      'Reckless street disposal of bank statements fuels identity theft and corporate blackmail.',
      'Poor digital folder hygiene (`New Folder (9)/doc_final_v2_FINAL.pdf`) paralyzes digital indexing.',
    ],
    table: {
      title: 'Standard Corporate Record Retention & Disposal Guide',
      headers: ['Document Category', 'Typical Retention Tier', 'Final Action After Expiry'],
      rows: [
        ['Routine Inquiries, Ads, Scratch Notes', '1–2 Years (Temporary)', 'Recycle or shred if sensitive'],
        ['Invoices, Receipts, Cash Books, Bank Statements', '6–7+ Years (Statutory Tax/Audit)', 'Cross-cut shred after formal sign-off'],
        ['Staff Payroll, Leave & HR Contracts (Post-Exit)', '6–10+ Years (Labour/Pension claims)', 'Cross-cut shred confidentially'],
        ['CAC Certificate, Land Deeds, Board Minutes', 'PERMANENT (Lifetime of Enterprise!)', 'Preserve forever in fireproof vault + cloud'],
      ],
    },
    diagram: {
      title: 'Four-Stage Document Lifecycle & Litigation Freeze',
      ascii:
        '  [1. CREATE / RECEIVE] ─▶ [2. ACTIVE DESK (0–12m)] ─▶ [3. ARCHIVE VAULT (1–7 yrs)]\n' +
        '                                                                  │\n' +
        '      ┌── Permanent Deed/CAC? ──▶ VAULT FOREVER!                  ▼\n' +
        '      └── Expired + No Lawsuit Hold? ──▶ [4. LOGGED SIGN-OFF + CROSS-CUT SHRED!]',
      description: 'Controlled lifecycle migrating records from busy active desks through archive vaults to compliant permanent retention or certified shredding.',
    },
    workedExamples: [
      {
        problem: 'During an office cleanout on Jan 5, 2026, a clerk pulls four dusty boxes to shred immediately: (a) 2016 promotional holiday flyers, (b) 2022–2023 tax invoices & bank statements, (c) original Land Certificate of Occupancy (C-of-O) from 2011, and (d) an unresolved 2021 supplier contract currently in court dispute! Which ONE(s) may safely be destroyed?',
        steps: [
          '(a) 2016 promotional flyers (10 yrs old, non-contractual marketing) → **SAFE to dispose/recycle!**',
          '(b) 2022–2023 tax invoices/statements (only 3–4 yrs old—inside 6+ yr statutory FIRS window!) → **DO NOT SHRED!** Move to Semi-Active Archive.',
          '(c) Original Land C-of-O → **PERMANENT** vital property deed! Lock in fireproof safe immediately.',
          '(d) Active court-disputed 2021 contract → **LITIGATION HOLD!** Destroying evidence mid-lawsuit is illegal obstruction!',
        ],
        answer: 'ONLY (a) 2016 promotional flyers may be discarded; archive (b), lock (c) permanently in vault, and freeze (d) under strict Litigation Hold.',
      },
      {
        problem: 'Compare why a busy clinic reception desk chooses a **Visible Strip / Kardex Index** over loose un-tabbed paper lists for looking up 1,500 numerical patient file IDs.',
        steps: [
          'Visible overlapping edges display dozens of patient names + ID numbers simultaneously at one glance—inserting a brand-new patient strip slides cleanly between names without re-typing an entire page!',
        ],
        answer: 'Instant visual scan across dozens of names simultaneously plus easy single-strip insertion whenever new patients register.',
      },
    ],
    keyPoints: [
      'Physical (Card, Visible Kardex, Wheel) and Digital (OCR EDMS) indexes locate stored records within seconds.',
      'Organize files cleanly across Active → Semi-Active Archive → Certified Disposal / Permanent Vault lifecycles.',
      'Retain financial, VAT, payroll, and contract records safely for 6–7+ statutory years; NEVER destroy Permanent Deeds/CAC/Minutes.',
      'Always apply immediate **Litigation Holds** halting disposal whenever audits or disputes arise.',
      'Destroy expired confidential records solely via cross-cut shredding or secure media wiping—never open trash bags.',
    ],
    topicSummary: 'Effective indexing tools paired with disciplined retention schedules reclaim active office floor space, protect statutory tax/legal compliance, preserve permanent vital deeds, and prevent data leaks through secure confidential disposal.',
    practiceQuestions: [
      { question: 'Define Indexing in Records Management and name three physical indexing tools.', answer: 'A pointer system guiding quick retrieval of stored files; examples include Vertical Card Indexes, Visible Strip (Kardex) racks, and Rotary Wheel Indexes.', explanation: 'Essential partner to Numerical and Subject filing.' },
      { question: 'What is OCR in an Electronic Document Management System (EDMS), and why is it valuable?', answer: 'Optical Character Recognition; converts scanned paper images into full-text searchable digital PDFs found instantaneously by keyword.', explanation: 'Turns dumb pictures into searchable data.' },
      { question: 'Why should an office follow a written Record Retention Schedule rather than guessing casually when cleaning cabinets?', answer: 'Prevents premature destruction of 6-year tax/payroll evidence while stopping costly inactive paper clutter from overflowing active space.', explanation: 'Consistent compliance policy.' },
      { question: 'Name three Permanent Records that should NEVER be shredded regardless of age.', answer: 'CAC Certificate of Incorporation, Land/Property Title Deeds (C-of-O), and Signed Board/General Meeting Minutes.', explanation: 'Foundational legal life of the enterprise.' },
      { question: 'What is a “Litigation Hold” in record disposal?', answer: 'An emergency legal freeze halting all scheduled shredding of records connected to any threatened lawsuit or tax investigation.', explanation: 'Destroying active dispute files carries severe court sanctions.' },
      { question: 'State one proper secure disposal rule for expired paper files and old office hard drives.', answer: 'Cross-cut shred/pulp sensitive paper and formally wipe/physically destroy retired hard drives—never dump intact onto open skips.', explanation: 'Blocks corporate identity theft.' },
    ],
  },
  {
    id: 'sss-office-prac-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-office-prac',
    term: 'Second Term',
    order: 12,
    title: 'Office Equipment & Reprographics',
    summary: 'Choosing, Operating & Maintaining Office Machines (Printers, Scanners, Photocopiers, Laminators, Shredders, Franking, Binding) & Preventive Maintenance.',
    readMinutes: 16,
    notes: [],
    introduction:
      'One jammed photocopier 20 minutes before a board meeting or an overheated laminator wrinkling an original certificate turns calm offices upside down! Modern **Office Equipment & Reprographics** speeds printing, scanning, binding, mailing, and shredding tenfold—provided staff match the right machine to each volume task (Laser vs Inkjet vs High-Speed Copier), prevent paper jams cleanly, and maintain equipment safely!',
    definitions: [
      { term: 'Reprographics', meaning: 'All mechanical and digital processes for duplicating, copying, printing, binding, and finishing documents in an office—including photocopiers, laser/inkjet printers, risographs, and scanners.' },
      { term: 'Laser vs. Inkjet Printer', meaning: 'Laser uses static dry powdered toner fused by heat (ultra-fast crisp black/business text, low cost-per-page); Inkjet sprays liquid ink droplets (vivid photo colour, slower speed, prone to dry heads if unused!).' },
      { term: 'Duplexing & Collating (Photocopier)', meaning: 'Duplexing prints cleanly onto BOTH sides of one sheet (halving paper spend!); Collating automatically sorts multi-page handouts (`1-2-3, 1-2-3`) ready for immediate stapling!' },
      { term: 'Preventive Maintenance vs. Breakdown Maintenance', meaning: 'Preventive schedules routine dust-cleaning, roller checks, surge-protection, and servicing BEFORE failure; Breakdown waits reactively until smoke or jam halts work!' },
      { term: 'Binding & Laminating Machines', meaning: 'Finishing tools turning loose printed reports into neat professional booklets (Spiral/Comb/Thermal Binding) or sealing ID cards/notices inside clear protective plastic (**Lamination**).' },
    ],
    formulas: [
      { label: 'Total Cost of Ownership Rule (TCO)', expression: 'True Machine Cost  =  Upfront Price  +  5-Year Ink/Toner Cartridges  +  Paper  +  Servicing & Power!', notes: 'Ultra-cheap ₦60k inkjet printers often bleed ₦400k in tiny pricey ink cartridges—invest in tank/laser units for busy offices!' },
      { label: 'Surge & Shutdown Power Rule', expression: 'Connect Copiers/PCs via AVR Voltage Stabilizer & UPS  +  NEVER Yank Power Plug While Laser Fuser / PC Is Running!', notes: 'Wait for clean software/standby cooldown before throwing wall breakers—power surges fry formatter boards instantly!' },
    ],
    sections: [
      {
        heading: 'Matching Reprographic & Finishing Machines to Real Office Needs',
        paragraphs: [
          'Choosing right saves fortunes: for **high-volume crisp monochrome invoices and memos**, **Monochrome Laser Printers / Multifunction Copiers (MFPs)** sprint at 30–60 pages/minute waterproof against coffee spills! For **heavy exam-paper batches (>500 copies of one sheet)**, digital **Stencil Duplicators (Risographs)** slash cost per page pennies below standard toners! Reserve **Inkjet / EcoTank Photo Printers** for vibrant posters and certificates—and always use **Duplex (double-sided) defaults** plus **Automatic Document Feeders (ADF)** so nobody feeds 40 pages manually one by one onto scanner glass!',
          'Finish formal board packs neatly using **Comb or Spiral Binding**, protect posted wall safety notices via **Lamination** (keeping **Originals** safe FIRST—never laminate an original birth/WAEC certificate that banks/embassies need unsealed!), and clear confidential drafts exclusively via **Cross-Cut Shredders**!',
        ],
      },
      {
        heading: 'Equipment Care, Jam Safety, Buy-vs-Lease & Security Controls',
        paragraphs: [
          'Prevent 80% of copier jams effortlessly: **fan dry reams of paper cleanly before loading** (humidity glues damp sheets together!), keep trays shut from dust, match weight/label settings cleanly, and **NEVER stab metal scissors or screwdrivers inside jammed hot laser fusers** (always turn power OFF first, let rollers cool slightly, pull paper gently along feed direction!).',
          'Smart offices also monitor **Print Quotas/PIN Codes** stopping staff printing 400 personal handouts secretly, maintain **Maintenance Logs**, and weigh **Leasing/Service Contracts vs Outright Buying** whenever giant heavy-duty floor copiers need frequent drum replacements!',
        ],
      },
    ],
    typesList: [
      { name: 'Printing & Copying Gear', description: 'Monochrome Laser, Inkjet/Tank, Multifunction Printer-Scanner-Copiers (MFP), High-Volume Risograph Duplicators.', example: 'Duplex networked MFP serving an entire 15-person accounts bay.' },
      { name: 'Finishing & Security Machines', description: 'Comb/Spiral Binders, Hot Laminators, Guillotine Paper Cutters (keep safety guard down!), Cross-Cut Shredders.', example: 'Binding 25 crisp AGM Board Books neatly in 20 minutes.' },
      { name: 'Mail & Counting Hardware', description: 'Franking Meters, Currency Note Counting & UV Counterfeit Detectors, Date-Time Stamps.', example: 'Running cash deposits swiftly through an automated note counter with UV check!' },
    ],
    characteristics: [
      'Laser printer text resists wet smudging cleanly; dye-inkjet text runs if splashed by rain!',
      'NEVER laminate official original birth certificates, land deeds, or WAEC/degree certificates—embassies often reject laminated originals because embossed security seals become unreadable!',
      'Always clear staples and paperclips BEFORE feeding sheets into shredders or high-speed ADF scanners!',
      'Shredder blades need occasional dedicated shredder-oil sheets and zero overfeeding above rated sheet count.',
    ],
    advantages: [
      'Duplex printing + Print-PIN controls cut office paper and toner waste up to 40–50%.',
      'Multifunction scanner-copiers digitize paper directly to cloud folders cleanly.',
      'Preventive AVR/UPS protection and routine cleaning triple equipment lifespan.',
    ],
    disadvantages: [
      'Cheaper inkjets dry up clogged heads if left idle during holidays—and cost triple per page!',
      'Pulling jammed sheets backward against gears rips delicate pickup sensors.',
      'Forgetting staples inside shredders chips steel cutting teeth permanently.',
    ],
    table: {
      title: 'Selecting the Right Office Reprographic & Finishing Tool',
      headers: ['Office Task', 'Recommended Machine', 'Key Operational Rule'],
      rows: [
        ['Fast 40-page/min black letters & ledgers', 'Laser Printer / MFP', 'Never unplug suddenly; use clean dry fanned A4 paper'],
        ['500+ copies of school exam paper / flyer', 'Digital Duplicator (Risograph)', 'Lowest unit cost for big single-master runs'],
        ['Multi-page board proposal booklet', 'Comb / Spiral Binder', 'Punch clean margins; keep pages neatly aligned'],
        ['Frequently handled ID badge / gate sign', 'Hot Laminator', 'NEVER laminate legal original WAEC/Birth deeds!'],
        ['Retiring confidential salary drafts', 'Cross-Cut Paper Shredder', 'Remove paperclips/staples first; respect max sheet limit'],
      ],
    },
    diagram: {
      title: 'Safe Paper-Jam Clearing & Preventive Care Loop',
      ascii:
        '  [Paper Jam!] ─▶ 1. Power OFF & Cool Fuser! ─▶ 2. Pull Gently Along Feed Path (NO Knives!)\n' +
        '                                                        │\n' +
        '  [Smooth Prints!] ◀── 4. Fan Fresh Dry Paper! ◀── 3. Check Torn Scrap Fragments Cleared!',
      description: 'Four-step safe jam resolution preventing torn laser fuser films and dangerous electric shocks.',
    },
    workedExamples: [
      {
        problem: 'A secondary school Principal needs to print 1,200 copies each of a 4-page exam paper twice a term, plus crisp colour wall posters once a month. Currently the admin uses one tiny home inkjet printer constantly breaking down! Recommend the exact cost-saving equipment upgrade.',
        steps: [
          'Inkjet liquid cartridges cost astronomical Naira per 1,000 exam pages and crawl slowly.',
          'Upgrade to a **High-Speed Monochrome Laser MFP / Digital Duplicator (Risograph)** with **Duplex** for all bulk 1,200-copy exam runs (slashing cost per page & hours drastically!), while keeping one modest **Ink-Tank Colour Printer** strictly for occasional posters!',
        ],
        answer: 'Deploy a Duplex Monochrome Laser/Risograph for bulk exams + one Ink-Tank printer for occasional colour posters, backed by UPS/AVR surge protection.',
      },
      {
        problem: 'A newly hired office assistant proudly runs the Director’s original University Degree Certificate through a hot plastic laminator “to keep it forever shiny!” Explain why this was a serious error.',
        steps: [
          'Hot lamination fuses plastic permanently onto raised embossed university/security seals and watermarks.',
          'Foreign embassies, verification bodies, and banks frequently **reject laminated originals** as unverifiable!',
        ],
        answer: 'Never laminate official original certificates/deeds—slip them inside removable clear plastic document sleeves and laminate ONLY photocopies if needed.',
      },
    ],
    keyPoints: [
      'Choose equipment by Total Cost of Ownership (toner/ink + servicing), not merely low upfront sticker price.',
      'Laser machines deliver fast waterproof text; Ink-tank printers handle colour photos; Risographs dominate huge 500+ copy runs.',
      'Always use Duplex double-sided printing and fan humid paper stacks to slash waste and paper jams.',
      'Power down and clear jammed paper gently along feed paths—never poke metal knives inside live fusers or un-staple late into shredders.',
      'Never laminate official original legal deeds, birth certificates, or academic diplomas—use removable sleeves.',
    ],
    topicSummary: 'Matching reprographic hardware (laser, ink-tank, duplex MFP, shredders, binders) thoughtfully to task volume while practicing surge protection, gentle jam recovery, and preventive servicing maximizes uptime and cuts overhead waste.',
    practiceQuestions: [
      { question: 'Compare a Monochrome Laser Printer vs an Inkjet Printer across speed, running cost, and smudge resistance.', answer: 'Laser is vastly faster, cheaper per black-text page, and waterproof against smudging; Inkjet excels at rich colour photos yet smears wet and dries heads if idle.', explanation: 'Laser dominates text offices.' },
      { question: 'What do “Duplexing” and “Collating” mean on a modern photocopier?', answer: 'Duplexing automatically prints both front and back sides of a sheet; Collating automatically sorts multi-page copies into complete sequential sets (`1-2-3`).', explanation: 'Halves paper spend and manual sorting time.' },
      { question: 'Why should an assistant NEVER feed stapled confidential drafts straight into an office shredder?', answer: 'Steel staples and paperclips chip shredder blades, jam gears, and void warranties.', explanation: 'Always un-staple and honour max sheet limits.' },
      { question: 'State two vital preventive rules protecting office copiers against Nigerian power instability.', answer: 'Route power through proper AVR voltage stabilizers/UPS units and avoid abruptly yanking wall plugs mid-print.', explanation: 'Surges fry logic boards rapidly.' },
      { question: 'Why must original academic certificates and land C-of-O deeds NEVER be heat-laminated?', answer: 'Permanent melted plastic obscures embossed official seals and security textures, causing embassies or employers to reject them.', explanation: 'Use clear non-adhesive sleeves instead.' },
      { question: 'How does factoring Total Cost of Ownership (TCO) prevent wasteful printer purchases?', answer: 'Reveals that cheap upfront inkjet printers often cost far more over 3 years in tiny pricey cartridges than sturdy tank or laser printers.', explanation: 'Smart procurement checks 5-year consumables.' },
    ],
  },
  {
    id: 'sss-office-prac-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-office-prac',
    term: 'Second Term',
    order: 13,
    title: 'Communication: Internal & External',
    summary: '7 Cs of Effective Communication, Internal Channels (Memoranda, Circulars, Staff Notices, Intranet) vs External (Formal Business Letters, Reports, Emails) & Overcoming Barriers.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every missed delivery, angry vendor dispute, or awkward staff conflict usually traces back to ONE broken link: unclear **Communication**! Whether drafting a crisp two-paragraph **Internal Memo** reminding branches of audit dates, formatting a dignified **Formal External Business Letter** on company letterhead, or flattening **Communication Barriers** before panic spreads, mastering business expression turns words into decisive action.',
    definitions: [
      { term: 'Business Communication', meaning: 'Two-way exchange of clear, purposeful information, instructions, inquiries, or feedback within an organization (**Internal**) and with outside stakeholders (**External**) ending with verified mutual understanding.' },
      { term: 'Internal Memorandum (Memo)', meaning: 'Concise informal/semi-formal written message circulating **INSIDE** one organization (`TO | FROM | DATE | SUBJECT` header)—omitting outside addresses, “Dear Sir,” and “Yours faithfully”!' },
      { term: 'Business Letter (External)', meaning: 'Formal correspondence sent **OUTSIDE** the organization on official Letterhead displaying inside recipient address, reference code, polite salutation, structured body, and formal complimentary close.' },
      { term: '7 Cs of Communication', meaning: 'Quality checklist ensuring effective messages: **Clear, Concise, Concrete, Correct, Coherent, Complete, and Courteous**.' },
      { term: 'Barriers to Communication', meaning: 'Obstacles distorting or blocking intended meaning—including technical **jargon**, noisy surroundings, emotional anger, poor timing, **channel overload**, and vague assumptions.' },
    ],
    formulas: [
      { label: 'Formal Business Letter Close Matching Rule', expression: 'Named Salutation ("Dear Mr. Okafor,")  ──▶  "Yours sincerely,"   ||   Unnamed ("Dear Sir/Madam,")  ──▶  "Yours faithfully,"', notes: 'Easy memory: **S**ir/Madam never pairs with **S**incerely (one S only per pair: Sir↔Faithfully; Named↔Sincerely)!' },
      { label: 'Internal Memo 4-Header Skeleton', expression: 'TO: [All Staff / Name]   |   FROM: [Sender Title]   |   DATE: [Day/Mon/Yr]   |   SUBJECT: [Crisp Action Title!]', notes: 'ZERO outside street addresses and ZERO “Yours faithfully”—finish cleanly with sender initials/signature!' },
    ],
    sections: [
      {
        heading: 'Internal vs. External Channels: Memos, Circulars, Letters & Reports',
        paragraphs: [
          'Choose the exact channel matching audience and urgency cleanly: **Internal Communication** moves **Downward** (policies, Circulars, Memos), **Upward** (monthly branch reports, staff suggestions), or **Horizontally** (Sales coordinating stock with Warehouse via intranet/email!). A **Memo** communicates swiftly inside the firm using the tidy `TO / FROM / DATE / SUBJECT` block; a **Circular** delivers ONE identical policy notice simultaneously across multiple staff or external dealers; while a formal **Business Report** investigates facts systematically (`Title → Terms of Reference → Findings → Conclusions → Recommendations`)!',
          '**External Communication** represents your public reputation to clients, banks, regulators, and media through polished **Business Letters** (**Full-Block** modern flush-left layout vs indented traditional), crisp **Business Emails**, official **Press Releases**, and polite **Telephone/Video Calls**.',
        ],
      },
      {
        heading: 'Applying the 7 Cs & Dismantling Workplace Barriers',
        paragraphs: [
          'Before hitting Send on any memo or letter, pass it through the **7 Cs**: is it **Clear** (short active sentences, zero legalese jargon!), **Concise** (cut wordy fluff like *“At this current juncture in time…”* down to *“Now…”*), **Concrete** (exact Naira figures & Tuesday 4 p.m. dates, NOT “soon”!), **Correct** (accurate grammar, names, and sums!), **Coherent** (logical paragraph flow), **Complete** (answers Who, What, When, Where, How!), and **Courteous** (respectful tone even in polite collection reminders!)?',
          'Finally, listen actively for **feedback**: asking the recipient politely to summarize agreed deadlines eliminates silent cultural, language, and status barriers!',
        ],
      },
    ],
    typesList: [
      { name: 'Internal Memo & Notice', description: 'Crisp `TO/FROM/DATE/SUBJECT` intra-firm message or bulletin board circular.', example: 'HR Memo announcing Friday fire-drill schedule across all 3 floors.' },
      { name: 'External Formal Business Letter', description: 'Official letterhead correspondence using Full-Block alignment and matched complimentary close.', example: 'Polite overdue payment reminder or formal supplier tender inquiry.' },
      { name: 'Formal Business Report', description: 'Objective structured investigation ending in actionable recommendations.', example: 'Operations Report analyzing why Enugu delivery times jumped 20%.' },
    ],
    characteristics: [
      'Full-Block modern business letters align EVERY element (Date, Inside Address, Salutation, Paragraphs, Sign-off) cleanly flush-left with double line spaces between paragraphs!',
      'Always keep “Sir ↔ Sincerely” apart: *Dear Sir/Madam → Yours faithfully*; *Dear Mrs. Bello → Yours sincerely*.',
      'Memos NEVER carry “Dear Sir” or outside recipient street addresses.',
      'True communication completes ONLY when the receiver decodes and confirms understanding (**Feedback loop**).',
    ],
    advantages: [
      'Clear written memos and emails prevent forgotten verbal “he said, she said” disputes.',
      'Applying the 7 Cs slashes wasted reply-clarification email threads in half.',
      'Respectful courteous complaint letters preserve long-term customer goodwill even while saying No.',
    ],
    disadvantages: [
      'Relying purely on heavy bureaucratic jargon confuses frontline staff and stalls safety compliance.',
      'Sending angry capital-letter (“ALL CAPS”) emails escalates minor errors into bitter turf wars.',
      'Choosing email over a 2-minute phone call during urgent crises wastes critical rescue minutes.',
    ],
    table: {
      title: 'Internal Memo vs. External Formal Business Letter',
      headers: ['Feature', 'Internal Memorandum (Memo)', 'External Business Letter'],
      rows: [
        ['Audience', 'Employees / Colleagues INSIDE firm', 'Clients, Banks, Vendors, Govt OUTSIDE firm'],
        ['Address Header', 'TO / FROM / DATE / SUBJECT only', 'Letterhead + Date + Ref + Full Recipient Address'],
        ['Salutation', 'None! Straight into message', 'Dear Sir/Madam, or Dear Mr./Ms. [Name],'],
        ['Complimentary Close', 'None (or initials at bottom)', 'Yours faithfully, (unnamed) / Yours sincerely, (named)'],
      ],
    },
    diagram: {
      title: 'Two-Way Communication & Noise-Barrier Model',
      ascii:
        '  [SENDER] ─▶ (Encode 7 Cs!) ─▶ [CHANNEL: Memo / Letter / Call] ─▶ [RECEIVER]\n' +
        '      ▲                                                                │\n' +
        '      └──────────── (FEEDBACK Confirms Meaning Overcame NOISE!) ─────┘',
      description: 'Interactive communication loop highlighting active feedback overcoming physical, semantic, and emotional noise.',
    },
    workedExamples: [
      {
        problem: 'Spot FOUR formatting and 7-Cs errors in this rough draft: *“To Whom It May Concern / Dear Mr. Okon, Pursuant to your aforementioned remittance failure of recent date, pay up NOW before legal fire!” Signed: Yours faithfully, Chief Clerk.”*',
        steps: [
          '1. **Mismatched Salutation/Close**: Named salutation *Dear Mr. Okon* MUST close with **Yours sincerely**, NEVER *Yours faithfully* (and delete redundant *To Whom It May Concern* above Mr. Okon)!',
          '2. **Lack of Concreteness/Completeness**: Zero invoice number, zero exact Naira balance, zero concrete due date!',
          '3. **Zero Courtesy**: Aggressive threat (*“legal fire”*) ruins loyal client ties—replace with calm polite urgency (*“kindly settle Inv #402 of ₦150,000 by May 20…”*).',
          '4. **Jargon/Wordiness**: Swap *“Pursuant to aforementioned remittance failure of recent date”* for plain crisp English!',
        ],
        answer: 'Fix close to **Yours sincerely**, include exact invoice/amount/deadline, remove wordy jargon, and use calm courteous firmness.',
      },
      {
        problem: 'Convert a staff reminder about updating bank details for June payroll into a proper crisp Internal Memo header.',
        steps: [
          'Omit street addresses, “Dear Staff,” and “Yours faithfully.”',
          'Write: **MEMORANDUM** | **TO:** All Staff | **FROM:** Head of Human Resources | **DATE:** 10 June 2025 | **SUBJECT:** Deadline for Updating Bank Details (June Payroll) → state clear deadline & contact email → finish cleanly.',
        ],
        answer: 'Clean 4-field `TO / FROM / DATE / SUBJECT` Memo omitting salutations and external complimentary closes.',
      },
    ],
    keyPoints: [
      'Internal communication (Memos, Circulars, Intranet) stays inside the firm; External (Letters, Reports, Releases) speaks outward.',
      'Memos carry `TO / FROM / DATE / SUBJECT` with no street address, no “Dear Sir,” and no “Yours faithfully.”',
      'Business letters obey exact pairing: *Dear Sir/Madam → Yours faithfully*; *Dear [Name] → Yours sincerely*.',
      'Apply the **7 Cs** (Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous) to every message.',
      'Verify understanding via active **Feedback** so jargon, noise, and assumptions never derail work.',
    ],
    topicSummary: 'Effective internal and external communication pairs the right written/verbal channel—clean TO/FROM/DATE/SUBJECT memos, matched-close business letters, and structured reports—with the 7 Cs and active feedback loops.',
    practiceQuestions: [
      { question: 'List all 7 Cs of effective business communication.', answer: 'Clear, Concise, Concrete, Correct, Coherent, Complete, and Courteous.', explanation: 'Universal audit checklist before sending.' },
      { question: 'State the exact salutation-to-close matching rule in formal English business letters.', answer: 'Dear Sir/Madam → Yours faithfully; Dear Mr./Ms. [Surname] → Yours sincerely.', explanation: 'Never put two S-words (Sir + Sincerely) together.' },
      { question: 'Identify three layout differences between an Internal Memo and an External Business Letter.', answer: 'Memos use TO/FROM/DATE/SUBJECT headers, omit recipient street addresses, and omit “Dear…” salutations and “Yours faithfully/sincerely” closes.', explanation: 'Built for internal speed.' },
      { question: 'Explain “Downward, Upward, and Horizontal” internal communication with one example each.', answer: 'Downward: MD safety policy memo to clerks; Upward: clerk weekly sales report to manager; Horizontal: Accounts coordinating invoice details with Sales.', explanation: 'All three directions keep companies aligned.' },
      { question: 'Give three common Barriers to Communication and one fix for each.', answer: 'Technical jargon (use plain clear words), emotional anger (pause & respond calmly), and physical noise/bad signal (move to quiet line & confirm via email summary).', explanation: 'Feedback confirms message landed intact.' },
      { question: 'What standard sections structure a formal Business Report?', answer: 'Title, Terms of Reference/Introduction, Findings (Facts), Conclusions, and Actionable Recommendations.', explanation: 'Separates raw facts cleanly from opinions.' },
    ],
  },
  {
    id: 'sss-office-prac-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-office-prac',
    term: 'Second Term',
    order: 14,
    title: 'Meetings: Notices, Agenda & Minutes',
    summary: 'Types of Meetings (AGM, Statutory, Board, Committee), Convening Rules (Notice & Quorum), Drafting an Agenda, Roles of Chairman & Secretary, Voting & Writing Crisp Minutes.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Ever sat inside an endless two-hour committee meeting where everyone shouted sideways, nobody kept track of decisions, and zero tasks moved forward two weeks later? Smooth **Business Meetings** run cleanly on clear rules: timely **Notice + Agenda**, verified **Quorum**, fair **Chairman** steering, clear **Motions & Resolutions**, and crisp factual **Minutes** recorded by the **Secretary**!',
    definitions: [
      { term: 'Notice of Meeting & Agenda', meaning: 'Notice formally invites eligible members specifying Date, Time, Venue, and Type of meeting ahead of time; **Agenda** lists the exact numbered sequence of topics to be discussed.' },
      { term: 'Quorum', meaning: 'Minimum mandatory number of eligible voting members required present (under company constitution/by-laws) before a meeting can legally open and pass valid resolutions.' },
      { term: 'Minutes of a Meeting', meaning: 'Official concise permanent past-tense written record summarizing Attendance, Apologies, Resolutions passed, Actions assigned (`Who + When!`), and Closing time—**NOT** word-for-word gossip!' },
      { term: 'Chairman vs. Secretary', meaning: 'Chairman presides impartially, maintains order, guards Agenda timing, and breaks ties with a **Casting Vote** if permitted; Secretary issues Notices, checks Quorum, advises rules, and drafts accurate Minutes.' },
      { term: 'Motion, Amendment & Resolution', meaning: 'A **Motion** is a formal proposal moved for debate (requiring a **Seconder**); once voted on and passed by majority, it becomes a binding **Resolution**!' },
    ],
    formulas: [
      { label: 'Classic Meeting Paper Sequence', expression: 'Notice + Agenda Sent Early  ──▶  Verify Quorum!  ──▶  Approve Last Minutes  ──▶  Debate Motions  ──▶  Sign Approved Minutes!', notes: 'Wait: “Any Other Business (A.O.B.)” NEVER hides giant surprise budgets—use A.O.B. strictly for minor brief announcements!' },
      { label: 'Golden Minutes Tense & Action Rule', expression: 'Past Reported Tense ALWAYS ("It was resolved that…")  +  Action Owner + Clear Deadline!', notes: 'Write impartial third-person outcomes, NEVER emotional he-yelled / she-rolled-her-eyes drama!' },
    ],
    sections: [
      {
        heading: 'Meeting Types, Legal Notice Windows & Essential Roles',
        paragraphs: [
          'Different corporate needs demand distinct meetings: **AGM (Annual General Meeting)** convenes shareholders once yearly under Nigeria’s **CAMA** rules (21 clear days’ notice!) to review audited accounts, approve dividends, and elect directors; **EGM (Extraordinary General Meeting)** handles urgent crises between AGMs; **Board Meetings** steer company strategy monthly/quarterly; while **Ad-Hoc Committee Meetings** solve specific tasks like planning a school Anniversary!',
          'Before any meeting opens, the **Secretary** verifies **Quorum** cleanly (if Quorum is missing after grace waiting time, the Chairman **adjourns** the meeting—never pass illegal minority resolutions!). During heated votes, the Chairman keeps debate focused *strictly through the Chair* and may exercise a second **Casting Vote** solely to break a deadlocked tie!',
        ],
      },
      {
        heading: 'Drafting Crisp Agendas & Professional Action-Driven Minutes',
        paragraphs: [
          'A disciplined **Agenda** follows logical order: **1. Apologies for Absence**; **2. Reading & Adoption of Previous Minutes**; **3. Matters Arising** (checking progress on last meeting’s tasks!); **4. New Main Business Items** (deepest items right while minds sit fresh!); **5. Any Other Business (A.O.B.)**; **6. Date of Next Meeting & Adjournment**.',
          'Meanwhile, great **Minutes** shine in concise third-person past tense: record *Present, Absent with Apologies, Exact Resolution wording* (`“IT WAS RESOLVED THAT the ICT upgrade budget of ₦850,000 be approved; Finance Head to release funds by May 30”`), attach a crisp **Action Column (`Action By | Due Date`)**, and hold blanks strictly until the Chairman signs off next meeting!',
        ],
      },
    ],
    typesList: [
      { name: 'Annual General Meeting (AGM)', description: 'Mandatory annual shareholder assembly reviewing audited financials, dividends, auditors & directors.', example: 'Public company PLC presenting 2025 Annual Report with 21-day notice.' },
      { name: 'Board & Management Committee Meetings', description: 'Periodic executive/departmental planning sessions tracking budgets, HR, and targets.', example: 'Monthly Management Review examining Q2 sales & store costs.' },
      { name: 'Ad-Hoc & Emergency (EGM) Meetings', description: 'Temporary task-force teams OR urgent shareholder assemblies called between AGMs.', example: 'Ad-hoc committee organizing Staff End-of-Year Award Night.' },
    ],
    characteristics: [
      'Notice and Agenda ordinarily go out together cleanly in advance so members arrive prepared with figures.',
      'No binding decision passes legally without a verified **Quorum** present.',
      'Every substantive **Motion** requires a **Proposer** and a **Seconder** before formal vote (unless moved directly by Chair).',
      'Minutes summarize factual outcomes objectively in **past tense**—never transcribe arguments verbatim like court stenographers!',
    ],
    advantages: [
      'Strict Agendas and Chairman timekeeping wrap crisp meetings inside 60 minutes instead of 4-hour rambles.',
      'Signed Minutes create legally admissible proof of corporate decisions for banks and CAC audits.',
      'Listing “Action By + Deadline” beside resolutions guarantees tasks actually happen after everyone leaves the room.',
    ],
    disadvantages: [
      'Passing contracts below **Quorum** exposes resolutions to court invalidation.',
      'Writing vague Minutes (“we talked about AC repairs”) breeds endless excuses next month.',
      'Ambushing big surprise financial proposals under “A.O.B.” frustrates absent stakeholders unfairly.',
    ],
    table: {
      title: 'Key Parliamentary / Business Meeting Terms & Procedures',
      headers: ['Term', 'Meaning in Plain Office Practice', 'Officer Responsible'],
      rows: [
        ['Notice & Agenda', 'Invitation (date/time/venue) + Ordered topic list', 'Secretary (on Chairman’s call)'],
        ['Quorum', 'Minimum valid member count needed to start legally', 'Checked by Secretary / Chairman'],
        ['Matters Arising', 'Progress update on tasks from PREVIOUS Minutes', 'Chairman guides; owners report'],
        ['Motion → Resolution', 'Proposed item seconded & debated → Passed by majority vote!', 'Moved by member; put to vote by Chair'],
        ['Proxy', 'Written authorization letting an absent shareholder send a stand-in voter', 'Verified by Secretary pre-AGM'],
        ['Casting Vote', 'Second tie-breaking vote held by Chairman when votes split 50–50', 'Chairman alone (if constitution grants!)'],
      ],
    },
    diagram: {
      title: 'End-to-End Formal Meeting Lifecycle',
      ascii:
        '  [1. Notice + Agenda] ─▶ [2. Quorum Check] ─▶ [3. Last Minutes & Matters Arising]\n' +
        '                                                         │\n' +
        '  [6. Signed Next Meeting!] ◀── [5. Draft Past-Tense Minutes] ◀── [4. Motions & Votes!]',
      description: 'Six-step governance cycle keeping formal meetings legal, punctual, decisive, and accountable.',
    },
    workedExamples: [
      {
        problem: 'A Cooperative Committee Constitution sets Quorum at **6 members** out of 12. At 10:15 a.m., only 4 members sit inside the room, yet the impatient Treasurer insists they vote immediately to invest ₦1,500,000 in treasury bills! As Company Secretary, advise properly.',
        steps: [
          '4 present falls short of the constitutional Quorum of 6.',
          'Any vote passed without Quorum is legally ultra vires (invalid!) and challenges easily later.',
          'Wait only through any constitution grace period (e.g., 30 minutes); if still <6, formally **adjourn** the meeting to a new notified date without voting on funds!',
        ],
        answer: 'Do NOT allow the vote! Advise the Chairman formally that Quorum (6) is not met, and adjourn respectfully until a quorate sitting.',
      },
      {
        problem: 'Rewrite this messy verbatim chat into crisp formal **Minutes**: *“10:40 am Mrs. Obi stood up mad saying warehouse roof leaks badly on bags, Musa argued contractor cheated them, everyone shouted then voted 7 to 2 to pay Zenith Roofers ₦350,000 before June 10.”*',
        steps: [
          'Strip emotional adjectives (“stood up mad”, “everyone shouted”) and apply neutral third-person past tense.',
          'Write: **Minute 4.2 — Warehouse Roof Repairs:** *Following inspection reports on roof leaks affecting stored stock, it was RESOLVED by a majority vote (7 for, 2 against) that Zenith Roofers be engaged at a cost of ₦350,000 to complete repairs before 10 June. **Action:** Operations Manager / Accounts.*’',
        ],
        answer: 'Objective past-tense Minutes capturing vote count (7–2), exact ₦350,000 resolution, responsible Action Officers, and 10 June deadline cleanly.',
      },
    ],
    keyPoints: [
      'Always issue clear Notice + numbered Agenda well ahead (21 days for CAMA AGMs) so members arrive prepared.',
      'Check **Quorum** before opening; never pass binding resolutions with an inquorate room.',
      'Chairman steers impartial debate cleanly and may use a Casting Vote to break 50–50 ties.',
      'A Motion becomes a Resolution only after being seconded and passed by valid vote.',
      'Record Minutes objectively in third-person past tense highlighting Action Owner + Deadline alongside every resolution.',
    ],
    topicSummary: 'Effective meetings convert scattered discussion into lawful binding progress through advance Notice and Agendas, strict Quorum verification, impartial Chairmanship, clear Motion voting, and concise action-oriented Minutes.',
    practiceQuestions: [
      { question: 'Differentiate cleanly between a Notice of Meeting, an Agenda, and Minutes.', answer: 'Notice announces date/time/venue; Agenda lists topics in order BEFORE meeting; Minutes record attendance, resolutions, and actions AFTER meeting.', explanation: 'Before, During, and After documents.' },
      { question: 'Define “Quorum” and state what happens if a meeting fails to form one.', answer: 'Minimum number of eligible members required to transact valid business; without Quorum, no binding votes pass and the meeting must be adjourned.', explanation: 'Stops small cliques hijacking absent majorities.' },
      { question: 'How does a “Motion” transform into a “Resolution”?', answer: 'A proposed Motion is seconded, debated impartially through the Chair, put to vote, and passes by the required majority.', explanation: 'Resolution creates binding enterprise instruction.' },
      { question: 'Explain a Chairman’s “Casting Vote” vs a Shareholder “Proxy.”', answer: 'Casting Vote is a Chairman’s extra tie-breaker when votes tie equally; Proxy is a written authorization letting an absent member appoint someone else to attend/vote.', explanation: 'Two distinct meeting governance tools.' },
      { question: 'Why should Minutes NEVER include dramatic personal comments or verbatim shouting matches?', answer: 'Minutes act as objective permanent corporate records focusing strictly on facts, key reasoning, exact vote outcomes, and accountable deadlines.', explanation: 'Protects institutional professionalism and legal clarity.' },
      { question: 'What is “Matters Arising” on a formal meeting Agenda?', answer: 'Reviewing status and completion of action points recorded in the previous meeting’s adopted Minutes.', explanation: 'Guarantees accountability between meetings.' },
    ],
  },
  {
    id: 'sss-office-prac-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-office-prac',
    term: 'Second Term',
    order: 15,
    title: 'Travel Arrangements & Itineraries',
    summary: 'Planning Executive Domestic & International Trips: Flights, Hotels, Visas/Yellow Card Health Rules, Drafting Complete Time-Stamped Travel Itineraries & Imprest Float Claims.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Imagine an exhausted Managing Director landing at Abuja airport at 10 p.m. only to discover her hotel booking landed on the WRONG Tuesday, her connecting Uber has no gate pass, and she forgot her Yellow Fever Card before an Accra flight! Organizing crisp **Business Travel Arrangements** and detailed **Travel Itineraries** leaves executives free to focus 100% on sealing deals rather than scrambling around terminal lobbies.',
    definitions: [
      { term: 'Travel Itinerary', meaning: 'Detailed chronological trip schedule uniting exact flight/rail numbers, check-in deadlines, ground transfers, hotel addresses, meeting contacts, and emergency phone numbers onto ONE single clean sheet!' },
      { term: 'Travel Requisition & Approval', meaning: 'Pre-trip authorization form estimating transport, lodging, and per-diem meal allowance signed cleanly by finance BEFORE tickets issue.' },
      { term: 'Per Diem / Travel Advance (Imprest)', meaning: 'Fixed daily subsistence allowance (or cash travel advance) granted for meals/taxis—settled afterward against verified Expense Vouchers & receipts!' },
      { term: 'Visa & International Health Card (Yellow Card)', meaning: 'Official entry stamp from destination embassy plus WHO International Certificate of Vaccination (**Yellow Fever**) required across West African/global borders.' },
      { term: 'Check-In & Baggage Rules', meaning: 'Airline safety windows (commonly 90–120 mins domestic, 3 hrs international before departure) and strict carry-on lithium battery/liquid restrictions.' },
    ],
    formulas: [
      { label: 'Foolproof Itinerary 5-W Pack', expression: 'Exact Departure/Arrival Times + Booking PNR Codes + Hotel Contact + Meeting Host Address/Tel + Emergency Contacts!', notes: 'Always cross-check AM vs PM carefully (`06:30 vs 18:30` using 24-hour clock eliminates midnight flight mix-ups completely!).' },
      { label: 'Post-Trip Expense Reconciliation', expression: 'Travel Advance Given  −  Total Verified Receipts & Per Diem  =  Cash Refunded to Cashier (or Extra Reimbursed)!', notes: 'Clear all travel advances strictly within 48–72 hours of returning!' },
    ],
    sections: [
      {
        heading: 'Executing Domestic & Foreign Executive Trips Step-by-Step',
        paragraphs: [
          'Great secretaries start trip planning **early** with a clean **Travel Checklist**: verify whether an executive’s passport retains **≥6 months validity past return date** (many embassies reject passports with 4 months left!); confirm visa and **WHO Yellow Fever Vaccination Card** well ahead; compare refundable vs non-refundable **flight classes** cleanly; reserve **quiet business-district hotels** near meeting venues (checking Wi-Fi, airport shuttle, and cancellation cutoffs!); and arrange trusted **vetted airport pickup drivers** holding clear signage.',
          'Always hand the travelling executive BOTH a crisp **printed Itinerary folder** (loaded with boarding passes, hotel confirmations, meeting briefs, and embassy emergency numbers) AND a synced **mobile PDF copy** in case cabin bags delay!',
        ],
      },
      {
        heading: 'Writing Unambiguous Itineraries & Settling Travel Expense Claims',
        paragraphs: [
          'Notice how **24-hour time formatting (`14:15`, `23:50`)** rescues executives from embarrassing AM/PM flight disasters! List every leg chronologically (**Day 1: 06:30 Airport Pickup → 08:15 Flight W3-104 LOS–ABJ → 09:30 Check-in Transcorp Hilton → 11:00 Ministry Briefing Rm 3B — Host: Dir. Bala 080x…**), keeping realistic 60–90 minute buffers across busy Nigerian airport traffic so one minor runway delay never wrecks a key pitch!',
          'Upon return, assemble **boarding pass stubs, hotel VAT invoices, and taxi receipts** neatly onto a **Travel Expense Claim Form** reconciling against any pre-trip Travel Advance cleanly inside 3 working days.',
        ],
      },
    ],
    typesList: [
      { name: 'Domestic Air / Road Travel Plan', description: 'Same-day or overnight inter-city flights (e.g., Lagos–Abuja–PHC) with pre-booked airport pickup and traffic buffer.', example: 'Booking first morning flight ahead of 11 a.m. Abuja ministry defence.' },
      { name: 'International Business Trip', description: '6-month valid passport, destination visa/ECOWAS travel docs, Yellow Fever card, travel insurance & foreign currency card.', example: 'Accra / London trade summit dossier with embassy address & roaming SIM.' },
      { name: 'Travel Expense Claim Reconciliation', description: 'Matching post-trip receipts + per diem rates cleanly against travel advance cash.', example: 'Returning ₦35,000 unspent advance with signed hotel VAT invoice to Accounts.' },
    ],
    characteristics: [
      'Always use **24-hour time** (`07:00`, `19:45`) inside itineraries to eliminate AM/PM confusion forever.',
      'Check **Passport ≥ 6 months validity** and **Yellow Card** weeks BEFORE buying non-refundable international tickets!',
      'Book airport-to-meeting buffers generously across unpredictable traffic corridors.',
      'Keep spare battery powerbanks strictly inside **hand cabin luggage**—airlines ban loose lithium banks inside checked belly cargo!',
    ],
    advantages: [
      'Eliminates costly missed flights, double hotel charges, and frantic roadside taxi hunting.',
      'Empowers travelling bosses to review meeting briefs calmly en route rather than hunting addresses.',
      'Clean receipt reconciliations satisfy internal auditors and FIRS tax deductibility smoothly.',
    ],
    disadvantages: [
      'Last-minute same-day ticket purchases double or triple company travel budgets.',
      'Booking cheap faraway hotels in heavy city traffic burns expensive executive hours sitting in gridlock.',
      'Forgetting visa transit rules or expired passports causes humiliating airport boarding denials!',
    ],
    table: {
      title: 'Sample Chronological Executive Travel Itinerary (24-Hour Clock)',
      headers: ['Date / Time', 'Event / Flight / Venue', 'Booking Ref / Driver / Host Contact'],
      rows: [
        ['Tue 06:15', 'Home Pickup → MMA2 Domestic Terminal Lagos', 'Driver: Ibrahim (Toyota Corolla) 080x-xxx-xxxx'],
        ['Tue 08:00', 'Air Peace Flight P4-7120 (LOS → ABV) — Arrive 09:15', 'PNR Ref: X7K9Q2 · Seat 4A · Check-in closes 07:15'],
        ['Tue 09:45', 'Hotel Drop & Freshen: Abuja Continental (Wuse II)', 'Conf #88412 (2 Nights Corporate Prepaid B&B)'],
        ['Tue 11:30', 'Tender Presentation — Federal Secretariat Block C, Rm 402', 'Host: Engr. S. Musa (080x…) · Brief Pack Tab 2'],
        ['Wed 17:00', 'Return Flight P4-7129 (ABV → LOS) — Arrive 18:15', 'PNR Ref: X7K9Q2 · Ibrahim Pickup Gate 2'],
      ],
    },
    diagram: {
      title: 'Four-Phase Executive Trip Lifecycle',
      ascii:
        '  [1. PRE-TRIP CHECKS] (Approval + 6m Passport + Visa/Yellow Card)\n' +
        '          ▼\n' +
        '  [2. BOOKING & BUFFERING] (Flights + Nearby Hotel + Driver + Advance)\n' +
        '          ▼\n' +
        '  [3. 24-HR ITINERARY PACK] (Print + Cloud PDF + Host Numbers)\n' +
        '          ▼\n' +
        '  [4. POST-TRIP CLAIM] (Boarding Stubs + Hotel VAT Invoice ≤ 72 hrs!)',
      description: 'Structured travel administration lifecycle eliminating airport crises and un-vouched cash advances.',
    },
    workedExamples: [
      {
        problem: 'An executive flies out next month to Nairobi for a 4-day conference. When inspecting her Nigerian passport today, the Secretary sees the expiry date is **3.5 months away**! Can she fly smoothly and return cleanly?',
        steps: [
          'Most international immigration laws (including Kenya and Schengen/UK/UAE destinations) enforce the strict **6-Month Passport Validity Rule** from date of arrival/departure!',
          'Airline check-in desks in Lagos will deny boarding straight at the counter even with a printed ticket if less than 6 months remain.',
        ],
        answer: 'NO—flag urgent NIS Passport Renewal IMMEDIATELY (plus verify e-Visa/ETA and WHO Yellow Fever Vaccination Card) BEFORE booking non-refundable international flights!',
      },
      {
        problem: 'An officer took a **₦180,000 Travel Advance** for a 3-day Port Harcourt trip and submits verified receipts: Flight ₦95,000, Hotel ₦60,000, Airport Taxis ₦14,000. Reconcile his claim cleanly.',
        steps: [
          'Total Verified Spend = 95,000 + 60,000 + 14,000 = ₦169,000.',
          'Compare vs Cash Advance (₦180,000): 180,000 − 169,000 = **₦11,000 unspent balance** owed back to Main Cashier!',
        ],
        answer: 'Officer refunds **₦11,000** unspent cash to Cashier against an Official Receipt, and Accounts clears his ₦180k advance.',
      },
    ],
    keyPoints: [
      'Start trip planning early: approve Travel Requisition, verify ≥6-month passport validity, visas, and Yellow Fever Card.',
      'Build unambiguous 24-hour itineraries packing flight PNRs, hotel confirmations, driver contacts, and traffic buffers cleanly.',
      'Provide both printed trip folders and synced mobile PDFs—plus carry powerbanks strictly inside cabin hand luggage.',
      'Choose reliable business-district hotels close to meeting sites rather than saving pennies into hours of gridlock.',
      'Settle post-trip Travel Expense Claims with boarding passes and VAT invoices within 48–72 hours of return.',
    ],
    topicSummary: 'Meticulous travel coordination—verifying passport/visa/health documents early, buffering itineraries in clean 24-hour clocks, securing safe transfers, and settling travel advances promptly—keeps travelling teams punctual and audit-compliant.',
    practiceQuestions: [
      { question: 'Define a Travel Itinerary and list five essential details it must display.', answer: 'A complete chronological trip schedule; includes flight numbers/24-hr times, PNR booking codes, hotel address/ref, ground driver phone, and meeting venue/host contacts.', explanation: 'Eliminates airport confusion cleanly.' },
      { question: 'Why should itineraries strictly use 24-hour clock format (`06:30 / 18:30`) rather than AM/PM?', answer: 'Prevents catastrophic confusion between midnight `12:05 a.m.` and noon `12:05 p.m.` flight departures.', explanation: 'Standard global aviation clock.' },
      { question: 'State the “6-Month Passport Rule” and name one crucial African health certificate checked at airports.', answer: 'Passports typically need at least 6 months validity beyond return dates; WHO Yellow Fever Vaccination Card (Yellow Card).', explanation: 'Airlines refuse boarding without both.' },
      { question: 'Why must spare lithium phone powerbanks sit inside cabin carry-on bags rather than checked belly suitcases?', answer: 'Lithium batteries pose rare thermal fire risk inside unmonitored cargo holds, so aviation rules require cabin carriage only.', explanation: 'Prevents luggage confiscation at screening.' },
      { question: 'Reconcile: Travel Advance = ₦250k; Flight = ₦140k, Hotel = ₦95k, Airport Shuttle = ₦22k.', answer: 'Total valid spend = ₦257,000 → Company reimburses extra **₦7,000** back to traveller upon verified receipts.', explanation: 'Actual spend exceeded advance by ₦7k.' },
      { question: 'What hidden cost arises from booking a cheap hotel 90 minutes across heavy traffic from a conference hall?', answer: 'Missed morning meetings, surging taxi fares, and exhausted executives performing poorly in negotiations.', explanation: 'Proximity often beats cheap nightly rates.' },
    ],
  },
  {
    id: 'sss-office-prac-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-office-prac',
    term: 'Second Term',
    order: 16,
    title: 'Petty Cash & Purchasing Requisitions',
    summary: 'Connecting Internal Office Workflows: Raising Purchase Requisitions (PR), Checking Budgets, Ordering Supplies (LPO) & Running Imprest Petty Cash Vouchers Cleanly.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Think chaos never erupts inside stationery cupboards? When three separate clerks walk independently to buy A4 paper at retail shops—two paying from loose cash drawers without receipts while boxes sit piled unopened in Storeroom B—money evaporates! Linking structured **Purchasing Requisitions (PR)** and **Local Purchase Orders (LPOs)** for bulk supplies cleanly alongside **Imprest Petty Cash Vouchers** for tiny daily errands locks down every Naira!',
    definitions: [
      { term: 'Purchase Requisition (PR)', meaning: 'Internal formal request form raised by a department head or storekeeper asking Procurement to buy specific needed items (`Item, Quantity, Spec, Urgency, Budget Code`).' },
      { term: 'Local Purchase Order (LPO)', meaning: 'Official binding external order sent BY our Procurement Office TO a chosen supplier specifying agreed prices, delivery date, quantity, and terms.' },
      { term: 'Petty Cash Voucher (PCV)', meaning: 'Numbered internal receipt slip authorizing small cash payout from the locked Imprest box—signed cleanly by claimant, approver, and cashier with external till bill clipped!' },
      { term: 'Three-Way Match (Accounts Payable Rule)', meaning: 'Verification check BEFORE paying any bulk supplier invoice: matching **(1) Our LPO + (2) Store Delivery Waybill/GRN + (3) Supplier Invoice** identically for price and quantity!' },
      { term: 'Imprest Cash Float Ceiling', meaning: 'Both the fixed starting cash fund (e.g., ₦40,000) AND the strict **per-transaction maximum limit** (e.g., max ₦10,000 per voucher) stopping big bills from bypassing LPO controls!' },
    ],
    formulas: [
      { label: 'Strict Separation Rule (Big vs. Tiny Spend)', expression: 'Tiny Urgent Spend (≤ ₦10k: Stamps, Taxi, Tea)  ──▶  Imprest Petty Cash Voucher!   ||   Bulk / Asset Spend (> ₦10k: Toner, Paper, Vans)  ──▶  Purchase Requisition → 3 Quotes → LPO!', notes: 'Never split one ₦40k printer-toner invoice into four fake ₦10k petty vouchers to dodge manager sign-off!' },
      { label: 'Golden Three-Way Invoice Match', expression: 'LPO (Did we order it at ₦X?)  ===  GRN / Waybill (Did Store actually count it?)  ===  Supplier Invoice (Pay Now!)', notes: 'Skipping the Storekeeper’s GRN lets crooked vendors bill for ghost boxes never delivered!' },
    ],
    sections: [
      {
        heading: 'From Need to Delivery: Purchase Requisition → Quotations → LPO → Three-Way Match',
        paragraphs: [
          'Notice the clean **segregation of power** inside purchasing: **Step 1**: Department spots low A4 paper → checks Storekeeper first (don’t buy what’s already in Store!) → submits signed **Purchase Requisition (PR)** to Procurement; **Step 2**: Procurement seeks **3 competitive Supplier Quotes** cleanly on fair specification; **Step 3**: Issues numbered **Local Purchase Order (LPO)** to best value vendor; **Step 4**: Storekeeper inspects incoming lorry, counts actual boxes blindly, and signs **Goods Received Note (GRN)**; **Step 5**: Accounts performs **Three-Way Match** (`LPO = GRN = Invoice`) BEFORE releasing bank payment!',
        ],
      },
      {
        heading: 'Controlling Daily Petty Cash Cleanly Without Sloppy Splitting',
        paragraphs: [
          'Meanwhile, real offices still need nimble small cash for courier stamps, NEPA emergency tokens, boardroom biscuits, or dispatch riders! The **Imprest Petty Cashier** keeps cash locked inside a steel tin holding **Cash + Signed Petty Vouchers = Exact Float** always, enforces a strict **single-item cap** (e.g., max ₦10,000—blocking **"voucher splitting"** where staff break ₦32,000 bills into four tiny ₦8k slips to evade LPO approval!), requires original fuel/shop receipts stapled onto every voucher, and submits vouchers cleanly for exact reimbursement!',
        ],
      },
    ],
    typesList: [
      { name: 'Internal Purchase Requisition (PR)', description: 'Department-to-Procurement request form confirming budget need BEFORE contacting external vendors.', example: 'HR raising PR #204 for 15 reams A4 paper and 2 black HP toner cartridges.' },
      { name: 'External Local Purchase Order (LPO)', description: 'Contractual company order sent to chosen supplier with fixed unit prices & delivery address.', example: 'LPO #918 ordering 15 reams @ ₦6,500 net delivery within 48 hrs.' },
      { name: 'Petty Cash Disbursement Control', description: 'Numbered voucher + supervisor initial + attached bus/shop receipt within Imprest Float limit.', example: '₦3,200 dispatch rider fee cleared against stamped courier ticket.' },
    ],
    characteristics: [
      'A Purchase Requisition is strictly **INTERNAL** (never sent directly to outside sellers as an order!); an LPO is strictly **EXTERNAL** to sellers!',
      'Always verify available stock in Store BEFORE raising any external Purchase Requisition.',
      'Reimbursing Petty Cash restores the fixed Float ONLY against audited attached vouchers.',
      'Cancel/stamp paid LPO invoices cleanly so duplicate payments never pass Accounts twice.',
    ],
    advantages: [
      'Three-Way Matching stops phantom invoices, short-weight deliveries, and secret price markups.',
      '3-Quote comparison on PR/LPO orders typically cuts stationery & vendor costs 15–25%.',
      'Per-voucher petty cash caps eliminate silent “voucher splitting” circumvention.',
    ],
    disadvantages: [
      'Excessive multi-week LPO signatures for tiny ₦3,000 emergency fuses freeze office operations unless balanced cleanly with Petty Cash!',
      'Accepting hand-scribbled IOU scraps in petty tins without real receipts invites silent petty theft.',
      'Letting department heads buy directly on credit without Procurement LPOs blows budgets wildly.',
    ],
    table: {
      title: 'Purchase Requisition vs. LPO vs. Petty Cash Voucher',
      headers: ['Document', 'Direction', 'Trigger Threshold', 'Authorized By'],
      rows: [
        ['Purchase Requisition (PR)', 'Internal Dept → Procurement', 'Bulk stock / equipment needs', 'Department Head / Store'],
        ['Local Purchase Order (LPO)', 'Procurement → External Vendor', 'Approved PR + 3 quotes checked', 'Procurement Manager / Finance'],
        ['Goods Received Note (GRN)', 'Receiving Store → Accounts', 'Physical lorry arrival count', 'Storekeeper (Independent!)'],
        ['Petty Cash Voucher (PCV)', 'Staff Claimant → Petty Cashier', 'Minor cash ≤ single voucher cap', 'Office Supervisor + Cashier'],
      ],
    },
    diagram: {
      title: 'Procurement Control & Three-Way Match Chain',
      ascii:
        '  [Dept Raises PR] ─▶ [Procurement 3 Quotes + LPO] ─▶ [Vendor Delivers to Store (GRN)]\n' +
        '                                                              │\n' +
        '  [ACCOUNTS PAYS CHEQUE!] ◀── [3-WAY MATCH: LPO === GRN === VENDOR INVOICE!]',
      description: 'End-to-end corporate procurement chain pairing internal requisitioning cleanly with independent receiving and three-way invoice matching.',
    },
    workedExamples: [
      {
        problem: 'A branch clerk needs ₦36,000 worth of printer paper fast, notices the firm’s Petty Cash maximum single-payout limit is **₦10,000**, and asks the Petty Cashier to issue **four separate ₦9,000 vouchers** dated Monday–Thursday to avoid waiting for the Manager’s LPO sign-off! What must the Petty Cashier say?',
        steps: [
          'Breaking one ₦36,000 bulk purchase into four fake ₦9,000 slips is **Voucher Splitting**—a classic control violation bypassing Procurement quotes and LPO approval!',
          'Refuse politely, advise raising an urgent **Purchase Requisition (PR)** straight to Procurement/Manager for proper **LPO** (or special emergency cheque approval).',
        ],
        answer: 'Refuse the split vouchers! Rejecting Voucher Splitting protects Procurement quote checks; route the ₦36k paper order through an urgent PR → LPO.',
      },
      {
        problem: 'Accounts receives Vendor X’s invoice charging for **50 cartons** of file jackets @ ₦4,000 (₦200,000). Three-Way Match reveals: our LPO ordered 50 cartons @ ₦4,000, BUT the Storekeeper’s signed GRN shows **only 45 good cartons arrived** (5 cartons short-shipped)! How much should Accounts pay today?',
        steps: [
          'Paying full ₦200,000 blindly pays for 5 missing cartons!',
          'Notify Vendor X immediately enclosing Store GRN discrepancy note, request a ₦20,000 **Credit Note** (or balance delivery), and approve payment strictly for the **45 verified cartons (`45 × 4,000 = ₦180,000`)**!',
        ],
        answer: 'Hold ₦200k payment! Pay strictly **₦180,000** for 45 verified cartons per GRN (or request the 5 missing cartons/Credit Note first).',
      },
    ],
    keyPoints: [
      'Purchase Requisitions request items internally; LPOs bind external vendors cleanly after competitive quotes.',
      'Always execute a Three-Way Match (`LPO + Store GRN + Vendor Invoice`) before releasing bank payment.',
      'Use Imprest Petty Cash strictly for low-value urgent office items under signed numbered Vouchers.',
      'Enforce single-voucher maximum limits firmly—never tolerate “voucher splitting” to bypass LPO approvals.',
      'Maintain Cash + Verified Vouchers = Fixed Imprest Float continuously.',
    ],
    topicSummary: 'Combining formal Purchase Requisitions, competitive LPOs, and independent Three-Way Invoice Matching for major supplies alongside capped Imprest Petty Cash Vouchers seals office spend leaks completely.',
    practiceQuestions: [
      { question: 'Differentiate sharply between a Purchase Requisition (PR) and a Local Purchase Order (LPO).', answer: 'A Purchase Requisition is an internal request from a department to Procurement asking for goods; an LPO is an official external contract order issued by Procurement to an outside supplier.', explanation: 'Vendors act on signed LPOs, not internal PRs.' },
      { question: 'Explain the “Three-Way Match” in Accounts Payable and name its three documents.', answer: 'Cross-checking exact price and quantity across (1) our LPO, (2) Storekeeper’s Goods Received Note (GRN), and (3) Supplier’s Invoice before paying.', explanation: 'Stops overbilling and ghost deliveries.' },
      { question: 'What is “Voucher Splitting” in Petty Cash management, and why is it banned?', answer: 'Dividing one larger purchase into multiple small vouchers just under the single-payout ceiling to bypass formal LPO and management approval.', explanation: 'Undermines competitive buying controls.' },
      { question: 'Why should the Storekeeper who counts deliveries onto a GRN NOT be the same officer who selected the supplier on the LPO?', answer: 'Segregation of duties prevents a crooked buyer and supplier colluding to bill for undelivered ghost boxes.', explanation: 'Independent blind receiving protects cash.' },
      { question: 'State two essential details required on every valid Petty Cash Voucher before cash is handed out.', answer: 'Sequential voucher number, exact purpose/amount, claimant signature, supervisor authorization, and external receipt attached.', explanation: 'Supports clean reimbursement audits.' },
      { question: 'How does checking current storeroom balance BEFORE raising a Purchase Requisition save office cash?', answer: 'Prevents buying duplicate boxes of stationery or toner that already sit stocked in storeroom shelves.', explanation: 'Avoids tied-up capital and expiry.' },
    ],
  },
];
