import type {ExtraSubjectTopic} from '../../types';

export const BUSINESS_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-business-t1-s1',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'First Term',
    order: 1,
    title: 'Introduction to Business & Office',
    summary: 'Connecting everyday Nigerian commerce, office teamwork, career paths, and how Business Studies equips students for jobs and entrepreneurship.',
    readMinutes: 9,
    introduction:
      'Every bright pharmacy, bank, supermarket, online delivery app, and school runs smoothly behind the scenes thanks to **Business Studies**! From tracking Naira inside ledgers to greeting clients warmly inside offices, these skills unlock careers everywhere.',
    definitions: [
      { term: 'Business', meaning: 'Any lawful organized activity producing or buying/selling goods and services to satisfy human needs for fair **profit**.' },
      { term: 'Business Studies', meaning: 'Integrated JSS subject blending **Office Practice, Commerce, Bookkeeping, Shorthand/Keyboarding, and Consumer Rights**!' },
      { term: 'Goods vs Services', meaning: '**Goods** = physical items you touch (rice, shoes, phone). **Services** = useful actions (teaching, healthcare, haircuts, banking!).' },
      { term: 'Office', meaning: 'Organized room or workspace where business records, letters, calls, planning, and accounts are managed.' },
      { term: 'Profit', meaning: 'Reward left when total sales revenue exceeds all expenses (**Sales − Costs**).' },
      { term: 'Career Opportunities', meaning: 'Accountant, banker, secretary, sales manager, entrepreneur, logistics officer, auditor, receptionist, marketer!' },
    ],
    formulas: [
      { label: 'Core Five Branches of Business Studies', expression: 'Office Practice  +  Commerce  +  Bookkeeping  +  Keyboarding  +  Consumer Rights', notes: 'Mastering all five turns students into confident employees OR smart business founders!' },
    ],
    notes: [
      'A classic distinction: **illegal scams or theft** are NOT business—true business must be **lawful** and create genuine value for buyers!',
    ],
    sections: [
      {
        heading: 'How Business Serves Every Nigerian Community',
        paragraphs: [
          'Businesses turn raw cocoa into chocolate, connect farmers to city tables, provide safe mobile transfers, pay salaries feeding families, and generate taxes building roads, hospitals, and schools!',
        ],
      },
      {
        heading: 'Why Students Should Start Learning Early',
        paragraphs: [
          'Even doctors, engineers, and musicians must manage budgets, write neat emails, sign fair contracts, and protect consumer rights—Business Studies serves **every single career**!',
        ],
      },
    ],
    typesList: [
      { name: 'Goods-Based Businesses', description: 'Supermarkets, bakeries, farms, phone shops.' },
      { name: 'Service-Based Businesses', description: 'Banks, schools, salons, clinics, transport firms.' },
      { name: 'Office Hub', description: 'Coordinates mail, records, payroll, and client inquiries.' },
    ],
    characteristics: [
      'Involves risk, planning, teamwork, honest records, and customer satisfaction.',
      'Uses both physical brick-and-mortar shops AND modern digital online stores.',
    ],
    advantages: [
      'Opens wide career options across banking, tech, trade, and self-employment.',
    ],
    disadvantages: [
      'Poor record-keeping and rude office service quickly drive loyal customers away.',
    ],
    table: {
      title: 'Five Core Components of Business Studies',
      headers: ['Component', 'Main Skill Learned'],
      rows: [
        ['Office Practice', 'Filing, mail handling, telephone courtesy, layouts'],
        ['Commerce', 'Trade, banking, insurance, transport, warehousing'],
        ['Bookkeeping', 'Recording money in/out, ledgers, trial balance'],
        ['Keyboarding', 'Fast neat typing & professional document formatting'],
        ['Consumer Education', 'Spotting fakes, rights, receipts & smart spending'],
      ],
    },
    diagram: {
      title: 'How a Business Creates Value',
      ascii:
        '   Inputs (Capital/Staff) ─► [Business + Office] ─► Goods & Services ─► Happy Buyers!',
      description: 'Satisfying genuine human needs honestly earns sustainable profit.',
    },
    workedExamples: [
      {
        problem: 'Classify each business below as providing **GOODS**, **SERVICES**, or **BOTH**: (a) Barbing salon, (b) Rice miller selling 50 kg bags, (c) Restaurant cooking and serving dine-in meals.',
        steps: [
          '(a) Barbing salon → **Service** (skilled haircut action).',
          '(b) Rice miller → **Goods** (tangible bags of rice).',
          '(c) Restaurant → **Both** (physical meal + warm hospitality service!).',
        ],
        answer: '(a) Service, (b) Goods, (c) Both.',
      },
    ],
    keyPoints: [
      'Business means lawful value-creating activity supplying goods or services for profit.',
      'Business Studies combines Office Practice, Commerce, Bookkeeping, Keyboarding, and Consumer Rights.',
      'An office acts as the brain coordinating records, mail, finance, and customer care.',
    ],
    topicSummary: 'Business Studies equips students with office, trade, bookkeeping, and consumer skills vital for careers and entrepreneurship.',
    practiceQuestions: [
      { question: 'Which of these best defines a true **BUSINESS**?', options: ['Any secret illegal scam', 'Lawful organized activity supplying goods/services to satisfy needs for profit', 'Giving away money blindly', 'Skipping school'], answer: 'Lawful organized activity supplying goods/services to satisfy needs for profit', explanation: 'Must be lawful, organized, and value-adding.' },
      { question: 'Which component of Business Studies teaches recording cash sales, ledgers, and trial balances?', options: ['Keyboarding', 'Bookkeeping', 'Geography', 'Drama'], answer: 'Bookkeeping', explanation: 'Tracks every Naira accurately.' },
      { question: 'A dental clinic, commercial bank, and barbing salon mainly sell:', options: ['Raw minerals', 'Services', 'Heavy trucks', 'Rice bags'], answer: 'Services', explanation: 'Useful intangible actions solving customer needs.' },
      { question: 'Which room serves as the nerve-centre managing records, phone calls, accounts, and mail inside a firm?', options: ['Storeroom only', 'The Office', 'Car park', 'Canteen'], answer: 'The Office', explanation: 'Coordinates information across departments.' },
      { question: 'Money remaining after ALL business costs are subtracted from total sales revenue is called:', options: ['Debt', 'Loss', 'Profit', 'Tax'], answer: 'Profit', explanation: 'Profit = Sales − Total Costs.' },
      { question: 'Which of these is a direct career pathway linked closely to Business Studies?', options: ['Volcano scientist', 'Accountant, banker, or office administrator', 'Astronaut only', 'Forest hunter'], answer: 'Accountant, banker, or office administrator', explanation: 'High-demand careers across every Nigerian sector.' },
    ],
  },
  {
    id: 'ng-business-t1-s2',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'First Term',
    order: 2,
    title: 'Introduction to Business Studies',
    summary: 'Deepening the objectives of Business Studies, smart economic decision-making, role of bookkeeping/commerce/ICT, and workplace attitude.',
    readMinutes: 9,
    introduction:
      'Why do some shops flourish across ten branches while others close after six months? Usually **smart business education**: knowing customers, pricing cleanly, recording every Naira, and communicating politely!',
    definitions: [
      { term: 'Commerce', meaning: 'All activities bridging goods smoothly from factories/farms to final consumers (**Trade + Aids to Trade**).' },
      { term: 'Bookkeeping', meaning: 'Systematic day-to-day recording of financial transactions inside journals, cash books, and ledgers.' },
      { term: 'Keyboarding', meaning: 'Typing letters, memos, and invoices rapidly and neatly using proper touch-typing finger posture.' },
      { term: 'Office Practice', meaning: 'Managing filing cabinets, incoming/outgoing mail, reception visitors, and office machines cleanly.' },
      { term: 'Consumer', meaning: 'Final end-user purchasing items for personal/household enjoyment.' },
      { term: 'Economic Problem', meaning: 'Human wants are unlimited while time and money (**resources**) are limited—forcing wise choice!' },
    ],
    formulas: [
      { label: 'Core Commerce Equation', expression: 'Commerce = Trade (Buying & Selling)  +  Aids to Trade (Banks, Insurance, Transport...)', notes: 'Without banking, transport, and insurance, large-scale trade would freeze instantly!' },
    ],
    notes: [
      'A classic career advantage: pairing **strong Business Studies** with **modern Excel/ICT typing** makes you immediately hireable right after school!',
    ],
    sections: [
      {
        heading: 'Key Goals of Business Studies in Nigeria',
        paragraphs: [
          '1) Build practical **vocational employability skills**. 2) Teach smart **money & saving habits**. 3) Promote **honesty, punctuality, and consumer awareness**. 4) Prepare future Nigerian **entrepreneurs**.',
        ],
      },
      {
        heading: 'Traditional vs Modern Automated Offices',
        paragraphs: [
          'Manual typewriters and dusty ledgers have transformed into **laptops, accounting spreadsheets, barcode scanners, cloud filing, and instant email/WhatsApp Business**—making speed and digital accuracy essential!',
        ],
      },
    ],
    typesList: [
      { name: 'Trade', description: 'Exchanging goods/services for money locally or abroad.' },
      { name: 'Aids to Trade', description: 'Banking, insurance, advertising, warehousing, transport, communication.' },
      { name: 'Clerical Skills', description: 'Filing, typing, phone etiquette, cash receipts.' },
    ],
    characteristics: [
      'Practical subject focusing heavily on real-life accuracy and neat presentation.',
      'Links mathematics, English communication, and civic honesty tightly together.',
    ],
    advantages: [
      'Prepares students both for formal bank/company jobs AND profitable independent ventures.',
    ],
    disadvantages: [
      'Skipping basic bookkeeping leads to guessing profits and collapsing businesses.',
    ],
    table: {
      title: 'Manual vs Modern Electronic Office',
      headers: ['Task', 'Old Manual Tool', 'Modern Business Tool'],
      rows: [
        ['Typing Letters', 'Typewriter + carbon paper', 'Computer + MS Word / Google Docs'],
        ['Accounts', 'Paper ledger + pen', 'Spreadsheet / Accounting app'],
        ['Sending Messages', 'Slow postal mail', 'Email, SMS, instant messaging'],
        ['Storing Records', 'Giant metal filing cabinets', 'Indexed cloud / backup drives'],
      ],
    },
    diagram: {
      title: 'Goals of Business Studies',
      ascii:
        '   Business Studies ─► Smart Consumer + Skilled Worker + Honest Entrepreneur!',
      description: 'Three lifetime payoffs begin right inside JSS classrooms.',
    },
    workedExamples: [
      {
        problem: 'Explain clearly why a student who plans to become an **architect** or **pharmacist** STILL benefits hugely from Business Studies.',
        steps: [
          'Opening a private pharmacy or design studio requires keeping **accurate cash books**, paying staff, issuing receipts, marketing fairly, and banking safely.',
          'Without business literacy, even brilliant professionals go bankrupt from poor pricing or theft!',
        ],
        answer: 'Every profession eventually manages budgets, clients, invoices, and taxes.',
      },
    ],
    keyPoints: [
      'Commerce equals Trade plus Aids to Trade (banking, transport, insurance, etc.).',
      'Core skills include neat keyboarding, accurate bookkeeping, filing, and consumer wisdom.',
      'Modern ICT tools speed office accuracy dramatically—pair Business Studies with computer skills.',
    ],
    topicSummary: 'Business Studies turns limited resources into organized opportunity across offices, trade, bookkeeping, and digital skills.',
    practiceQuestions: [
      { question: 'Which classic formula correctly defines **COMMERCE**?', options: ['Production − Profit', 'Trade + Aids to Trade', 'Goods − Money', 'Taxes + Loans'], answer: 'Trade + Aids to Trade', explanation: 'Supporting services make buying/selling flow smoothly.' },
      { question: 'Why must Business Studies teach **keyboarding** in today’s Nigerian economy?', options: ['Makes noise', 'Modern offices type invoices, emails, and reports rapidly on computers', 'Replaces reading', 'Draws buildings'], answer: 'Modern offices type invoices, emails, and reports rapidly on computers', explanation: 'Essential everyday workplace skill.' },
      { question: 'The basic economic problem requiring wise budgeting is that:', options: ['Money is infinite', 'Human wants are unlimited while time and money are scarce', 'Shops stay closed', 'Nobody works'], answer: 'Human wants are unlimited while time and money are scarce', explanation: 'Forces smart prioritizing of needs.' },
      { question: 'Which modern tool has largely replaced heavy paper carbon-copy typewriters inside offices?', options: ['Stone tablets', 'Computers with word-processing & spreadsheet software', 'Wooden chalk', 'Smoke signals'], answer: 'Computers with word-processing & spreadsheet software', explanation: 'Faster edits, backups, and crisp sharing.' },
      { question: 'Day-to-day recording of sales, purchases, and cash inside orderly accounts is called:', options: ['Marketing', 'Bookkeeping', 'Warehousing', 'Insurance'], answer: 'Bookkeeping', explanation: 'Reveals true profit and prevents silent loss.' },
      { question: 'Which of these is a clear **non-office** direct aid supporting trade between Lagos ports and Kano markets?', options: ['Transport & warehousing', 'Sleeping', 'Drawing cartoons', 'Watching TV'], answer: 'Transport & warehousing', explanation: 'Bridges distance and time cleanly.' },
    ],
  },
  {
    id: 'ng-business-t1-s3',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'First Term',
    order: 3,
    title: 'The Office: Functions & Layout',
    summary: 'Six core office functions, small vs large offices, open-plan vs cellular (closed) office layouts, receptionist duties, and clean safe ergonomics.',
    readMinutes: 9,
    introduction:
      'Walk into a busy bank or university registry: reception smiles politely, files line neat racks, invoices print briskly, and managers confer behind glass walls! Every well-planned **office layout** boosts teamwork, privacy, and speed.',
    definitions: [
      { term: 'Office', meaning: 'Organized workspace dedicated to receiving, recording, processing, storing, and sharing business information.' },
      { term: 'Six Core Office Functions', meaning: '**Receiving, Recording, Processing/Analyzing, Storing/Filing, Safeguarding, and Giving/Sending Information**!' },
      { term: 'Open-Plan Office', meaning: 'One wide shared hall with low partitions—easy supervision, bright teamwork, cheaper rent, **higher noise**!' },
      { term: 'Cellular / Closed Office', meaning: 'Separate walled private rooms—quiet focus and confidential meetings (HR/lawyers/CEO!), **more costly**.' },
      { term: 'Receptionist', meaning: 'Warm first-impression greeter welcoming visitors, logging entry books, and directing calls politely.' },
      { term: 'Clerical Staff', meaning: 'Assistants handling typing, filing, mail sorting, photocopying, and basic data records.' },
    ],
    formulas: [
      { label: 'Core Office Information Flow', expression: 'Receive  →  Record  →  Process  →  Store Safely  →  Communicate Clearly!', notes: 'Think of the office as the **central nervous system** connecting every worker and customer!' },
    ],
    notes: [
      'A classic **reception tip**: keep a clean **Visitor’s Book** logging Name, Time In, Purpose, Who to See, and Time Out—boosts building security immediately!',
    ],
    sections: [
      {
        heading: 'Small vs Large Office',
        paragraphs: [
          'A **small office** (corner pharmacy, salon, tailors) puts owner, accounts, and filing inside one modest room—friendly and cheap! A **large office** (banks, ministries, telecom HQs) separates floors into specialized departments.',
        ],
      },
      {
        heading: 'Safety & Comfort Inside Offices',
        paragraphs: [
          'Proper bright lighting prevents eye strain, ergonomic upright chairs protect spines, tucked-away floor cables prevent nasty trips, and clear fire-exit doors keep staff safe!',
        ],
      },
    ],
    typesList: [
      { name: 'Open-Plan Layout', description: 'Shared wide hall; great communication & sunlight.' },
      { name: 'Cellular (Closed) Layout', description: 'Private rooms; high confidentiality & quiet focus.' },
      { name: 'Reception Zone', description: 'Clean welcoming lobby reflecting company image.' },
    ],
    characteristics: [
      'Store private staff salaries and medical files inside **locked fire-safe cabinets**.',
      'Place frequently used printers/copiers centrally along walking aisles.',
    ],
    advantages: [
      'Well-arranged layouts trim wasted walking steps and speed up customer service.',
    ],
    disadvantages: [
      'Noisy crowded open halls distract accountants handling delicate figures.',
    ],
    table: {
      title: 'Open-Plan vs Cellular (Closed) Office',
      headers: ['Feature', 'Open-Plan Office', 'Cellular (Closed) Office'],
      rows: [
        ['Privacy / Confidentiality', 'Low (overheard talks)', 'High (ideal for HR / Legal / CEO)'],
        ['Supervision & Teamwork', 'Very easy', 'Slower across closed doors'],
        ['Noise Level', 'Higher distraction', 'Quiet calm concentration'],
        ['Space & Cooling Cost', 'Lower / efficient AC', 'Higher walls & separate ACs'],
      ],
    },
    diagram: {
      title: 'Ideal Office Workflow Layout',
      ascii:
        '   [Entrance] ─► [Reception] ─► [Open Work Hall] ─► [Private Manager/HR Room]',
      description: 'Public visitors stop calmly at reception while confidential meetings stay quiet inside.',
    },
    workedExamples: [
      {
        problem: 'Choose the BEST office layout (**Open-Plan** vs **Cellular**) for: (a) A bank HR officer discussing private staff salaries, (b) A lively customer-call support team sharing quick updates.',
        steps: [
          '(a) Sensitive confidential discussion → **Cellular (closed) office**.',
          '(b) Rapid team collaboration & easy supervision → **Open-plan office**.',
        ],
        answer: '(a) Cellular  |  (b) Open-plan.',
      },
    ],
    keyPoints: [
      'Offices receive, record, process, store, safeguard, and send information.',
      'Open-plan boosts teamwork/supervision; cellular protects quiet focus and privacy.',
      'Receptionists shape the company’s very first impression politely and securely.',
    ],
    topicSummary: 'Efficient layouts, core information handling, and welcoming receptions power calm productive offices.',
    practiceQuestions: [
      { question: 'Which office layout features separate enclosed rooms ideal for confidential HR interviews and accounting?', options: ['Open-plan hall', 'Cellular / closed office', 'Warehouse yard', 'Car park'], answer: 'Cellular / closed office', explanation: 'Protects privacy and reduces distracting noise.' },
      { question: 'Who serves as the welcoming "first impression" greeting visitors, logging entry books, and routing phone calls?', options: ['Driver', 'Receptionist', 'Watchman only', 'Cook'], answer: 'Receptionist', explanation: 'Sets warm professional tone immediately.' },
      { question: 'Which of these is a clear ADVANTAGE of an **open-plan** office layout?', options: ['Total soundproof privacy', 'Easy team communication, natural light, and simple supervision', 'Zero people talking', 'Most walls built'], answer: 'Easy team communication, natural light, and simple supervision', explanation: 'Saves space and cooling costs too.' },
      { question: 'Which core office function protects confidential payroll files and contracts inside locked fireproof cabinets?', options: ['Cooking', 'Safeguarding & storing information', 'Advertising', 'Selling goods'], answer: 'Safeguarding & storing information', explanation: 'Guards vital company records against loss or theft.' },
      { question: 'Why should trailing printer and computer power cables be tied neatly away from office walkways?', options: ['Faster Wi-Fi', 'Prevents dangerous tripping falls and ripped plugs', 'Saves ink', 'Cools chairs'], answer: 'Prevents dangerous tripping falls and ripped plugs', explanation: 'Basic safe office ergonomics.' },
      { question: 'A smart office keeps which security record right at the reception desk logging guests entering and leaving?', options: ['Shopping list', 'Visitor’s logbook', 'Cartoon album', 'Exam paper'], answer: 'Visitor’s logbook', explanation: 'Tracks name, time, host, and visit purpose cleanly.' },
    ],
  },
  {
    id: 'ng-business-t1-s4',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'First Term',
    order: 4,
    title: 'Departments in a Business Firm',
    summary: 'Roles of key departments (Administration, Personnel/HR, Accounts/Finance, Sales/Marketing, Purchasing, Production, Transport) and teamwork.',
    readMinutes: 9,
    introduction:
      'Just like your body needs **heart, lungs, hands, and brain** working in sync, medium and large Nigerian companies split duties cleanly across **specialized departments** so nobody drops the ball!',
    definitions: [
      { term: 'Administration Department', meaning: 'Overall management hub setting policies, coordinating departments, handling mail, and legal compliance.' },
      { term: 'Personnel / HR (Human Resources)', meaning: 'Recruits qualified staff, trains workers, manages leave, promotions, discipline, and staff welfare!' },
      { term: 'Accounts / Finance Department', meaning: 'Collects sales cash, pays salaries & bills, tracks budgets, keeps ledgers, and audits profit.' },
      { term: 'Sales & Marketing Department', meaning: 'Researches customer needs, advertises products, negotiates deals, and drives revenue growth!' },
      { term: 'Purchasing (Procurement)', meaning: 'Sources quality raw materials and office supplies at the **best honest price**.' },
      { term: 'Production & Logistics', meaning: '**Production** manufactures goods cleanly; **Transport/Logistics** delivers orders safely on time!' },
    ],
    formulas: [
      { label: 'Core Inter-Department Supply Flow', expression: 'Purchasing ─► Production ─► Marketing/Sales ─► Logistics ─► Accounts (Collects Cash!)', notes: 'If **Purchasing** buys cheap rotten materials, **Sales** loses angry buyers immediately!' },
    ],
    notes: [
      'Even a giant factory dies if departments fight in silos—**every single department shares ONE common goal: happy customers + fair sustainable profit!**',
    ],
    sections: [
      {
        heading: 'How Departments Support Each Other',
        paragraphs: [
          '**HR** hires a great salesperson → **Purchasing** stocks raw paper → **Production** prints notebooks → **Sales** markets them to schools → **Transport** delivers cleanly → **Accounts** records payment and pays salaries!',
        ],
      },
      {
        heading: 'One-Person vs Multi-Department Firms',
        paragraphs: [
          'In a tiny kiosk, ONE owner wears all hats (buyer, cashier, marketer, cleaner). As sales expand into 20–500 workers, splitting departments creates speed, expertise, and **internal fraud checks**!',
        ],
      },
    ],
    typesList: [
      { name: 'HR / Personnel', description: 'Hiring, training, appraisals, welfare, discipline.' },
      { name: 'Accounts / Finance', description: 'Payroll, invoices, banking, profit & loss reports.' },
      { name: 'Sales & Purchasing', description: 'Buying supplies right (Purchasing) & selling right (Sales).' },
    ],
    characteristics: [
      'Specialization boosts speed because experts master focused daily tasks.',
      'Clear **segregation of duties** (buyer ≠ cashier ≠ auditor) stops internal theft!',
    ],
    advantages: [
      'Smoother workflow, clearer accountability, and faster scaling across multiple Nigerian branches.',
    ],
    disadvantages: [
      'Poor inter-department communication triggers late orders or stockouts.',
    ],
    table: {
      title: 'Key Business Departments Quick Reference',
      headers: ['Department', 'Primary Responsibility'],
      rows: [
        ['Administration', 'Overall planning, policy, records, coordination'],
        ['Human Resources (HR)', 'Recruiting, training, welfare, staff discipline'],
        ['Accounts / Finance', 'Salaries, cashbooks, budgets, payments, tax'],
        ['Purchasing', 'Buying quality raw materials at best fair price'],
        ['Production', 'Making goods safely to quality standards'],
        ['Sales / Marketing', 'Promotion, pricing, customer service & sales'],
      ],
    },
    diagram: {
      title: 'Smooth Inter-Department Teamwork',
      ascii:
        '            [ Admin / General Management ]\n' +
        '       ┌─────────┼─────────┼─────────┐\n' +
        '     [HR]   [Accounts] [Purchase→Prod] [Sales→Delivery]',
      description: 'Every specialist department links seamlessly to delight the customer.',
    },
    workedExamples: [
      {
        problem: 'Identify WHICH department should handle each issue: (a) Interviewing a new cashier, (b) Investigating missing ₦50,000 from petty cash, (c) Finding a cheaper supplier for flour sacks.',
        steps: [
          '(a) Recruiting & interviewing staff → **Human Resources (Personnel)**.',
          '(b) Financial tracking & cash checks → **Accounts / Finance**.',
          '(c) Sourcing quality supplies at best price → **Purchasing (Procurement)**.',
        ],
        answer: '(a) HR, (b) Accounts/Finance, (c) Purchasing.',
      },
    ],
    keyPoints: [
      'Departments divide work into specialist teams boosting speed and fraud checks.',
      'Know HR (people), Accounts (money), Purchasing (buying), Production (making), Sales (revenue).',
      'Strong teamwork and clear communication unite every department around customers.',
    ],
    topicSummary: 'Specialized cooperating departments keep medium and large businesses accurate, honest, and customer-focused.',
    practiceQuestions: [
      { question: 'Which department recruits, trains, promotes, and cares for staff welfare inside a company?', options: ['Production', 'Personnel / Human Resources (HR)', 'Purchasing', 'Transport'], answer: 'Personnel / Human Resources (HR)', explanation: 'Manages the company’s most valuable asset: its people.' },
      { question: 'Which department prepares staff monthly salaries, pays utility bills, and tracks profit/loss?', options: ['Accounts / Finance', 'Reception', 'Packaging', 'Security'], answer: 'Accounts / Finance', explanation: 'Guards every Naira entering and leaving.' },
      { question: 'Sourcing reliable suppliers for raw sugar, packaging bags, and office stationery is the job of:', options: ['Purchasing / Procurement', 'HR', 'Sales only', 'Cleaning'], answer: 'Purchasing / Procurement', explanation: 'Balances quality, delivery speed, and fair cost.' },
      { question: 'Advertising a new fruit drink on radio and building relationships with supermarkets belongs to:', options: ['Maintenance', 'Sales & Marketing', 'Audit', 'Accounts'], answer: 'Sales & Marketing', explanation: 'Connects products persuasively to buyers.' },
      { question: 'Why is it wise for large firms to separate Purchasing, Cash Payment, and Auditing into different teams?', options: ['Slower paperwork', 'Internal fraud checks prevent one person stealing unseen', 'Wastes desks', 'More coffee'], answer: 'Internal fraud checks prevent one person stealing unseen', explanation: 'Segregation of duties protects company funds.' },
      { question: 'Which department oversees overall company policy and coordinates harmony among all other teams?', options: ['Administration / Management', 'Loading bay', 'Canteen', 'Gatehouse'], answer: 'Administration / Management', explanation: 'Provides central leadership direction.' },
    ],
  },
  {
    id: 'ng-business-t1-s5',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'First Term',
    order: 5,
    title: 'Honesty, Ethics & Punctuality at Work',
    summary: 'Core workplace virtues (honesty, integrity, punctuality, regularity, devotion to duty, confidentiality, fair play) and why character beats talent alone.',
    readMinutes: 9,
    introduction:
      'Brilliant typing speed gets you hired **once**—**honesty, punctuality, and unbreakable trustworthiness** get you promoted into leadership! Character builds priceless reputations that money can never buy.',
    definitions: [
      { term: 'Honesty / Integrity', meaning: 'Being truthful in cash, time, and words—refusing bribes, fraud, padding receipts, or stealing office pens!' },
      { term: 'Punctuality', meaning: 'Arriving **before or strictly on time** for school, meetings, shift starts, and client deadlines!' },
      { term: 'Regularity', meaning: 'Showing up consistently every working day rather than making frequent lazy excuses.' },
      { term: 'Devotion to Duty', meaning: 'Working diligently with genuine care even when the boss steps out of the room!' },
      { term: 'Fair Play & Justice', meaning: 'Treating EVERY customer and coworker politely regardless of tribe, gender, or clothing.' },
      { term: 'Confidentiality', meaning: 'Keeping company secrets, customer bank info, and private HR records strictly protected.' },
    ],
    formulas: [
      { label: 'Classic Workplace Trust Equation', expression: 'Skill  +  Punctuality  +  Integrity  =  Unstoppable Career Trust & Promotion!', notes: 'Managers happily train an honest punctual learner—nobody trusts a brilliant dishonest cheat!' },
    ],
    notes: [
      'A classic **cost of dishonesty**: stealing **₦5,000** today can get a worker fired permanently—forfeiting **millions in future salaries** and ruining reference letters forever!',
    ],
    sections: [
      {
        heading: 'Rewards of Uprightness & Punctuality',
        paragraphs: [
          'Prompt promotions & salary raises, glowing employer references, loyal repeat customers, peaceful stress-free sleep at night, and zero fear of surprise audits!',
        ],
      },
      {
        heading: 'Dangers of "African Time" Excuses',
        paragraphs: [
          'Arriving 45 minutes late wastes busy clients’ days, cancels international deals, and signals *"I don’t respect your time."* Set alarms 15 minutes early and plan smoothly around Lagos/Abuja traffic!',
        ],
      },
    ],
    typesList: [
      { name: 'Truthfulness & Anti-Fraud', description: 'Exact honest change, real receipts, zero padded claims.' },
      { name: 'Punctuality & Regularity', description: 'Early arrivals, met deadlines, reliable attendance.' },
      { name: 'Confidentiality', description: 'Never leaking client PINs, salaries, or private emails.' },
    ],
    characteristics: [
      'Dress neatly, speak politely, and accept constructive corrections humbly.',
      'Own mistakes swiftly instead of blaming innocent teammates.',
    ],
    advantages: [
      'Companies hand top cash keys and leadership titles strictly to people with proven integrity.',
    ],
    disadvantages: [
      'Bribery, laziness, and gossip destroy team morale and sink businesses fast.',
    ],
    table: {
      title: 'Ethical Worker vs Unethical Worker',
      headers: ['Situation', 'Poor Habit', 'Ethical Standard'],
      rows: [
        ['Boss drops extra change', 'Keep secretly', 'Return exact amount right away'],
        ['Shift begins at 8:00 AM', 'Stroll in at 8:40 AM', 'Arrive calmly by 7:50 AM'],
        ['Customer calls complaint', 'Hang up / shout back', 'Listen calmly & solve fairly'],
        ['Private payroll paper seen', 'Snap photo & gossip', 'Protect confidentiality silently'],
      ],
    },
    diagram: {
      title: 'Virtues That Power Promotion',
      ascii:
        '   [Honesty] + [Punctuality] + [Devotion] + [Fair Play] ─► Lifelong Respect & Success!',
      description: 'Character turns ordinary skills into extraordinary trusted leadership.',
    },
    workedExamples: [
      {
        problem: 'A busy supplier accidentally writes **10 cartons** on your receipt instead of **12 cartons** delivered, saving your shop ₦40,000 silently. What should an honest purchasing clerk do?',
        steps: [
          'Point out the honest counting error politely right away and pay for ALL 12 cartons received!',
          'Honesty builds rock-solid supplier trust—next shortage, that supplier prioritizes YOU first!',
        ],
        answer: 'Report the under-charge honestly and settle the exact amount for 12 cartons.',
      },
    ],
    keyPoints: [
      'Integrity means refusing bribes, padding receipts, or stealing even small items.',
      'Punctuality and regularity build respect far louder than big excuses.',
      'Devotion to duty works steadily even without constant boss supervision.',
    ],
    topicSummary: 'Honesty, punctuality, confidentiality, and diligent duty transform capable staff into deeply trusted leaders.',
    practiceQuestions: [
      { question: 'Arriving strictly BEFORE or ON time for work, class, and appointments shows:', options: ['Regularity only', 'Punctuality', 'Confidentiality', 'Fair play'], answer: 'Punctuality', explanation: 'Respects everyone else’s precious time.' },
      { question: 'Working faithfully and neatly even when your manager travels out of town shows:', options: ['Bribery', 'Devotion to duty', 'Laziness', 'Tribalism'], answer: 'Devotion to duty', explanation: 'Internal character drives excellence.' },
      { question: 'Why does a cashier keeping an accidentally overpaid ₦10,000 actually hurt their own future?', options: ['Zero downside', 'Destroys trust, risks firing, legal arrest, and ruins lifelong job references', 'Wins promotion', 'Makes shop richer'], answer: 'Destroys trust, risks firing, legal arrest, and ruins lifelong job references', explanation: 'Honesty is far more valuable long-term.' },
      { question: 'Refusing to leak customer phone numbers, bank balances, or staff salaries obeys:', options: ['Confidentiality', 'Gossip', 'Advertising', 'Bookkeeping'], answer: 'Confidentiality', explanation: 'Core duty inside banks, hospitals, and offices.' },
      { question: 'Which Nigerian workplace habit wastes huge business time and costs clients?', options: ['Setting early alarms', 'Excusing chronic lateness as "African time"', 'Preparing notes beforehand', 'Meeting deadlines'], answer: 'Excusing chronic lateness as "African time"', explanation: 'Professionals respect exact schedules.' },
      { question: 'Serving a plainly dressed customer with the EXACT same polite smile as a rich VIP shows:', options: ['Fair play & equal respect', 'Dishonesty', 'Pride', 'Fear'], answer: 'Fair play & equal respect', explanation: 'Every buyer deserves dignity.' },
    ],
  },
  {
    id: 'ng-business-t1-s6',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'First Term',
    order: 6,
    title: 'Occupation Types (Primary–Tertiary)',
    summary: 'Classifying jobs across Primary (extractive/farming), Secondary (manufacturing/construction), and Tertiary (direct & commercial services) with Nigerian examples.',
    readMinutes: 9,
    introduction:
      'From cocoa farmers in Ondo and seamstresses in Aba to pilots flying out of Abuja, every honest Nigerian job fits neatly inside **three economic sectors**: **Primary, Secondary, and Tertiary**!',
    definitions: [
      { term: 'Occupation', meaning: 'Any lawful productive work a person engages in regularly to earn a living.' },
      { term: 'Primary Occupation (Extractive)', meaning: 'Pulling raw gifts straight from **earth, sea, or forests**: farming, fishing, mining, crude oil drilling, lumbering.' },
      { term: 'Secondary Occupation (Manufacturing & Construction)', meaning: 'Transforming raw materials into **finished goods or structures**: baking, weaving, car assembly, road/house building!' },
      { term: 'Tertiary Occupation (Services)', meaning: 'Delivering **direct or commercial services**: banking, teaching, nursing, trading, transport, software, hairdressing!' },
      { term: 'Direct vs Indirect Services', meaning: '**Direct** = paid personally by citizens (barbers, private doctors); **Indirect** = paid by government taxes (police, public teachers!).' },
      { term: 'Interdependence', meaning: 'Every sector feeds the next: farmers grow wheat → bakers make bread → shops & drivers deliver!' },
    ],
    formulas: [
      { label: 'Classic Three-Stage Job Chain', expression: 'PRIMARY (Extract Raw)  ─►  SECONDARY (Make Goods)  ─►  TERTIARY (Sell / Serve!)', notes: 'Example: **Cocoa tree (Primary) → Chocolate bar factory (Secondary) → Supermarket cashier (Tertiary)!**' },
    ],
    notes: [
      'Watch **construction workers** (masons, roof carpenters, bridge engineers): they belong strictly inside **SECONDARY** occupations because they transform cement/wood/steel into buildings!',
    ],
    sections: [
      {
        heading: 'Factors Guiding Career Choice',
        paragraphs: [
          'Personal talent & passion, school training/education, health suitability, honest earnings potential, and real community demand!',
        ],
      },
      {
        heading: 'Growing Nigeria’s Secondary & Tech Sectors',
        paragraphs: [
          'Exporting raw crude oil or cocoa beans alone earns LESS—processing locally (**Secondary manufacturing!**) and adding digital **Tertiary services** multiplies jobs and national wealth dramatically!',
        ],
      },
    ],
    typesList: [
      { name: 'Primary (Extractive)', description: 'Farming, fishing, mining, quarrying, forestry, oil drilling.' },
      { name: 'Secondary (Industry)', description: 'Textile mills, cement factories, bakeries, carpentry, construction.' },
      { name: 'Tertiary (Services)', description: 'Teachers, doctors, bankers, lawyers, drivers, traders, ICT.' },
    ],
    characteristics: [
      'All lawful honest occupations deserve dignity and respect.',
      'Modern economies grow richest when **all three sectors** thrive smoothly together.',
    ],
    advantages: [
      'Understanding sectors helps students see the full value chain from soil straight to customer.',
    ],
    disadvantages: [
      'Relying only on exporting raw primary oil leaves an economy exposed to price crashes.',
    ],
    table: {
      title: 'Three Occupation Sectors Compared',
      headers: ['Sector', 'Action', 'Nigerian Examples'],
      rows: [
        ['Primary', 'Extracts raw nature', 'Yam farmer, fisherman, coal/oil miner'],
        ['Secondary', 'Processes / builds', 'Baker, Aba shoemaker, bricklayer, tailor'],
        ['Tertiary', 'Provides service/trade', 'Nurse, teacher, banker, trader, pilot'],
      ],
    },
    diagram: {
      title: 'From Raw Cotton to School Shirt',
      ascii:
        '   Cotton Farm (Primary) ─► Textile Mill (Secondary) ─► Uniform Shop (Tertiary)!',
      description: 'Value and jobs multiply smoothly at every forward stage.',
    },
    workedExamples: [
      {
        problem: 'Trace a simple loaf of Nigerian bread across **Primary**, **Secondary**, and **Tertiary** occupations.',
        steps: [
          '**Primary**: Farmer harvests wheat/cassava & oil palm.',
          '**Secondary**: Flour mill grinds grain + Bakery mixes and bakes loaves.',
          '**Tertiary**: Delivery van driver & supermarket cashier sell warm bread to families!',
        ],
        answer: 'Farmer (Primary) → Baker/Miller (Secondary) → Driver/Cashier (Tertiary).',
      },
    ],
    keyPoints: [
      'Primary extracts raw gifts; Secondary manufactures/builds; Tertiary provides services & trade.',
      'Every honest lawful occupation carries dignity and feeds society.',
      'Adding local Secondary manufacturing boosts Nigeria’s earnings beyond raw exports.',
    ],
    topicSummary: 'Primary, Secondary, and Tertiary occupations form one interconnected chain feeding jobs and daily goods nationwide.',
    practiceQuestions: [
      { question: 'Which occupation sector extracts raw natural resources straight from land, forests, or seas?', options: ['Primary (extractive)', 'Secondary', 'Tertiary', 'Digital only'], answer: 'Primary (extractive)', explanation: 'Includes farming, fishing, mining, and lumbering.' },
      { question: 'A skilled tailor sewing shirts, a baker making bread, and a mason building houses belong to:', options: ['Primary', 'Secondary (manufacturing & construction)', 'Tertiary', 'Mining'], answer: 'Secondary (manufacturing & construction)', explanation: 'Turns raw inputs into finished useful products.' },
      { question: 'Which group consists ENTIRELY of **Tertiary** service occupations?', options: ['Farmer, miner, fisher', 'Doctor, banker, teacher, bus driver', 'Bricklayer, welder, baker', 'Timber cutter, oil driller'], answer: 'Doctor, banker, teacher, bus driver', explanation: 'All provide valuable services rather than raw extraction.' },
      { question: 'Why does Nigeria earn MORE wealth processing raw cocoa into chocolate locally rather than exporting raw beans?', options: ['Less jobs', 'Secondary manufacturing adds higher value and creates local factory jobs', 'Ruins cocoa', 'Zero buyers'], answer: 'Secondary manufacturing adds higher value and creates local factory jobs', explanation: 'Value-addition builds stronger economies.' },
      { question: 'A **public school teacher** or **Nigeria Police officer** paid through government taxes provides:', options: ['Primary raw material', 'Indirect public service', 'Extractive mining', 'Manufacturing'], answer: 'Indirect public service', explanation: 'Citizens enjoy the service funded collectively by taxes.' },
      { question: 'Catching fresh catfish inside the River Niger belongs strictly to which sector?', options: ['Primary', 'Secondary', 'Tertiary', 'Banking'], answer: 'Primary', explanation: 'Harvests natural aquatic resources.' },
    ],
  },
  {
    id: 'ng-business-t1-s7',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'First Term',
    order: 7,
    title: 'Production & Factors of Production',
    summary: 'Defining production (utility), the 4 factors of production (Land, Labour, Capital, Entrepreneur), and their exact rewards (Rent, Wages, Interest, Profit).',
    readMinutes: 10,
    introduction:
      'Making a single bottle of zobo, building a house, or teaching a class requires **four essential ingredients** working side by side! Economists call them the **Four Factors of Production**—and every single one earns a specific **reward**!',
    definitions: [
      { term: 'Production', meaning: 'Creating **utility** (usefulness) by turning inputs into goods and services satisfying human wants.' },
      { term: 'Land', meaning: '**ALL natural gifts** on/under earth: farmland, soil, rivers, forests, sunlight, crude oil, minerals! *(Reward: **RENT**)*' },
      { term: 'Labour', meaning: 'All **human physical and mental effort** put into production: teachers, engineers, farmers, masons! *(Reward: **WAGES / SALARIES**)*' },
      { term: 'Capital', meaning: 'Man-made wealth used to make MORE wealth: **machines, tools, factories, tractors, money invested**! *(Reward: **INTEREST**)*' },
      { term: 'Entrepreneur', meaning: 'Creative risk-taker organizing Land, Labour, and Capital smoothly to launch a business! *(Reward: **PROFIT**)*' },
      { term: 'Utility', meaning: 'Satisfaction or usefulness a consumer gets from goods (changing shape, place, or time adds utility!).' },
    ],
    formulas: [
      { label: 'Unforgettable Factors → Rewards Table', expression: 'Land → RENT  |  Labour → WAGES  |  Capital → INTEREST  |  Entrepreneur → PROFIT!', notes: 'Guaranteed BECE/WAEC favourite—memorize all **4 pairs** cold!' },
    ],
    notes: [
      'Watch **common exam trick**: in economics, **crude oil under the sea, sunlight, and River Niger fish** ALL count as **LAND** (free gifts of nature!), not Capital!',
    ],
    sections: [
      {
        heading: 'Is Production Finished at the Factory Gate?',
        paragraphs: [
          'NO! A pair of shoes sitting locked inside an Aba factory has zero use yet! **Production is ONLY complete when goods reach the FINAL CONSUMER**—so drivers, warehouses, and cashiers all contribute real production!',
        ],
      },
      {
        heading: 'Why the Entrepreneur Earns Profit (or Bears Loss!)',
        paragraphs: [
          'Landlords take Rent, workers take Wages, banks take Interest even if sales dip—ONLY the **Entrepreneur** bears the **risk** of failure and earns whatever **Profit** remains!',
        ],
      },
    ],
    typesList: [
      { name: 'Land (Nature)', description: 'Fixed supply, immobile, free gift — earns RENT.' },
      { name: 'Labour (Human)', description: 'Skilled/unskilled effort — earns WAGES / SALARIES.' },
      { name: 'Capital (Tools/Funds)', description: 'Machines, vehicles, buildings, cash — earns INTEREST.' },
      { name: 'Entrepreneur (Organizer)', description: 'Decision-maker & risk-bearer — earns PROFIT.' },
    ],
    characteristics: [
      'Land is totally **fixed in supply** and cannot be picked up and moved.',
      'Trained educated **skilled labour** earns far higher wages than raw unskilled labour.',
    ],
    advantages: [
      'Combining all four factors efficiently cuts waste and produces abundant affordable goods.',
    ],
    disadvantages: [
      'Missing even one factor (e.g., great idea + land but zero working capital) stalls businesses.',
    ],
    table: {
      title: 'The Four Factors of Production & Rewards',
      headers: ['Factor', 'Meaning', 'Exact Reward', 'Nigerian Example'],
      rows: [
        ['Land', 'Free gifts of nature', 'Rent', 'Farmland, crude oil, rivers, sun'],
        ['Labour', 'Human physical/mental work', 'Wages / Salaries', 'Nurse, carpenter, developer'],
        ['Capital', 'Man-made productive tools/cash', 'Interest', 'Sewing machine, tractor, oven'],
        ['Entrepreneur', 'Risk-taking organizer', 'Profit', 'Bakery founder / CEO'],
      ],
    },
    diagram: {
      title: 'Entrepreneur Uniting All Factors',
      ascii:
        '   [Land] + [Labour] + [Capital] ──► [ ENTREPRENEUR ] ──► Goods & Services!',
      description: 'The entrepreneur coordinates resources, bears risk, and seeks sustainable profit.',
    },
    workedExamples: [
      {
        problem: 'In a thriving **bread bakery**, identify ONE clear example of each of the 4 factors of production.',
        steps: [
          '**Land**: water from the ground, wheat, plot the bakery sits on.',
          '**Labour**: bakers kneading dough, cashier, delivery driver.',
          '**Capital**: electric oven, mixing machine, stainless trays, delivery van.',
          '**Entrepreneur**: bakery owner who risked savings to launch and manage it!',
        ],
        answer: 'Plot/water (Land), baker (Labour), oven/van (Capital), founder (Entrepreneur).',
      },
    ],
    keyPoints: [
      'Production creates utility and ends ONLY when goods reach the final consumer.',
      'Memorize: Land→Rent, Labour→Wages, Capital→Interest, Entrepreneur→Profit.',
      'Crude oil, rivers, minerals, and sunlight are ALL classed as LAND in economics.',
    ],
    topicSummary: 'Uniting Land, Labour, Capital, and Entrepreneurship produces real utility ending cleanly with the consumer.',
    practiceQuestions: [
      { question: 'What is the economic reward paid to the **ENTREPRENEUR** for organizing production and bearing risk?', options: ['Rent', 'Wages', 'Interest', 'Profit'], answer: 'Profit', explanation: 'Entrepreneur earns profit (or bears loss!).' },
      { question: 'Which factor of production receives **INTEREST** as its economic reward?', options: ['Land', 'Labour', 'Capital', 'Entrepreneur'], answer: 'Capital', explanation: 'Paid to owners/lenders of machines and investment funds.' },
      { question: 'In Business Studies, **crude oil underground, River Niger, and farmland** are ALL classified as:', options: ['Capital', 'Labour', 'Land', 'Services'], answer: 'Land', explanation: 'All free gifts of nature.' },
      { question: 'A bakery’s commercial **electric oven, flour mixer, and delivery van** represent which factor?', options: ['Land', 'Capital', 'Labour', 'Rent'], answer: 'Capital', explanation: 'Man-made wealth used to produce more goods.' },
      { question: 'When is **PRODUCTION** truly considered complete in Business Studies?', options: ['When raw seed is planted', 'When machines switch ON', 'When goods finally reach the hands of the final consumer', 'Inside the warehouse'], answer: 'When goods finally reach the hands of the final consumer', explanation: 'Goods gain full utility only when used.' },
      { question: 'Match the reward **RENT** correctly to its exact factor of production:', options: ['Labour', 'Land', 'Capital', 'Entrepreneur'], answer: 'Land', explanation: 'Land→Rent; Labour→Wages; Capital→Interest; Entrepreneur→Profit.' },
    ],
  },
  {
    id: 'ng-business-t1-s8',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'First Term',
    order: 8,
    title: 'Aids to Trade Overview',
    summary: 'Six vital services powering smooth local and global commerce: Banking, Insurance, Transport, Warehousing, Communication, and Advertising.',
    readMinutes: 9,
    introduction:
      'Imagine running a Lagos supermarket with **NO bank transfers, NO delivery trucks, NO storeroom, NO phone, NO insurance, and NO signboards**—impossible! Those **six invisible helpers** are the **Aids to Trade**.',
    definitions: [
      { term: 'Aids to Trade', meaning: 'Six essential support services removing barriers of **finance, risk, distance, time, info, and awareness** so trade flows!' },
      { term: 'Banking', meaning: 'Solves **finance & payment** barrier—safekeeping cash, transfers, ATM/POS, business loans.' },
      { term: 'Insurance', meaning: 'Solves **risk** barrier—pooling premiums to compensate fire, flood, theft, or motor crashes!' },
      { term: 'Transport', meaning: 'Solves **distance** barrier—moving goods safely from farms/factories straight to distant markets.' },
      { term: 'Warehousing', meaning: 'Solves **time** barrier—storing seasonal goods safely until buyers need them (steady prices!).' },
      { term: 'Communication & Advertising', meaning: '**Communication** links buyer/seller orders; **Advertising** informs buyers products exist!' },
    ],
    formulas: [
      { label: 'Classic Six Barriers Solved by Aids to Trade', expression: 'Money=Bank | Risk=Insurance | Distance=Transport | Time=Warehouse | Info=Comm | Awareness=Ads', notes: 'Easy guaranteed BECE essay structure—learn the exact **barrier each aid removes**!' },
    ],
    notes: [
      '**Tourism** is sometimes added as a 7th aid—welcoming travellers who spend money at hotels, airlines, and craft markets!',
    ],
    sections: [
      {
        heading: 'Why Warehousing Stabilizes Nigerian Food Prices',
        paragraphs: [
          'Without clean dry **warehouses & cold stores**, excess harvest rice/yams would rot in October and vanish by March sending prices skyrocketing! Storage releases steady stock all year.',
        ],
      },
      {
        heading: 'Truthful Advertising vs False Claims',
        paragraphs: [
          'Good advertising informs buyers accurately about new prices, uses, and phone numbers—deceptive fake ads break trust and invite **FCCPC** fines!',
        ],
      },
    ],
    typesList: [
      { name: 'Banking & Insurance', description: 'Money transfers, loans, and financial risk protection.' },
      { name: 'Transport & Warehousing', description: 'Moving goods across space and storing across time.' },
      { name: 'Communication & Advertising', description: 'Fast order coordination and persuasive buyer awareness.' },
    ],
    characteristics: [
      'Aids to trade belong inside **Tertiary** service occupations.',
      'All six operate together behind even one tiny bottle of water you buy!',
    ],
    advantages: [
      'Turns isolated village stalls into bustling nationwide and export enterprises.',
    ],
    disadvantages: [
      'Unreliable roads or uninsured market fires devastate small traders quickly.',
    ],
    table: {
      title: 'Six Aids to Trade & Barriers Removed',
      headers: ['Aid to Trade', 'Problem / Barrier Solved', 'Everyday Nigerian Example'],
      rows: [
        ['Banking', 'Lack of funds / cash safety', 'POS, bank transfer, SME loan'],
        ['Insurance', 'Risk of sudden loss/fire', 'Market fire/auto insurance policy'],
        ['Transport', 'Distance between farm & buyer', 'Cargo truck, rail, ship'],
        ['Warehousing', 'Time gap (seasonal storage)', 'Grain silo, cold room'],
        ['Communication', 'Slow information exchange', 'GSM calls, email, order chats'],
        ['Advertising', 'Buyer ignorance of goods', 'Radio jingle, billboard, social ad'],
      ],
    },
    diagram: {
      title: 'Six Pillars Supporting Trade',
      ascii:
        '   [Bank]  [Insurance]  [Transport]\n' +
        '      └───►  [  TRADE  ]  ◄───┘\n' +
        '   [Warehouse] [Comm]   [Advertising]',
      description: 'Trade collapses without these six essential tertiary services.',
    },
    workedExamples: [
      {
        problem: 'A fire destroys an insured cloth trader’s shop worth ₦2,000,000, while another trader stores surplus harvest rice safely until April. Name the **exact Aid to Trade** helping each trader.',
        steps: [
          'Recovering financial loss from sudden fire → **Insurance**.',
          'Storing seasonal harvest rice safely across months → **Warehousing**.',
        ],
        answer: 'First trader: **Insurance**  |  Second trader: **Warehousing**.',
      },
    ],
    keyPoints: [
      'Six core Aids to Trade: Banking, Insurance, Transport, Warehousing, Communication, Advertising.',
      'Each removes a specific barrier: cash, risk, distance, time, info, awareness.',
      'Warehousing steadies seasonal prices; insurance protects traders from sudden ruin.',
    ],
    topicSummary: 'Banking, insurance, transport, warehousing, communication, and advertising keep local and global trade flowing effortlessly.',
    practiceQuestions: [
      { question: 'Which Aid to Trade specifically removes the barrier of **TIME** by keeping seasonal harvests safe until needed?', options: ['Advertising', 'Warehousing', 'Banking', 'Insurance'], answer: 'Warehousing', explanation: 'Stabilizes year-round food supply and prices.' },
      { question: 'Which Aid to Trade protects a trader financially if sudden fire or theft wipes out their shop?', options: ['Insurance', 'Transport', 'Advertising', 'Communication'], answer: 'Insurance', explanation: 'Spreads sudden financial risk safely.' },
      { question: 'A bank issuing a safe POS terminal and business loan provides which Aid to Trade?', options: ['Warehousing', 'Banking', 'Transport', 'Advertising'], answer: 'Banking', explanation: 'Removes cash-safety and finance hurdles.' },
      { question: 'Which barrier is removed primarily by **TRANSPORT** (trucks, rail, ships, planes)?', options: ['Risk', 'Distance / space between producer and buyer', 'Lack of ads', 'Fire'], answer: 'Distance / space between producer and buyer', explanation: 'Connects factories and farms swiftly to distant markets.' },
      { question: 'Radio jingles, crisp shop signboards, and online product posts telling buyers a new biscuit exists represent:', options: ['Warehousing', 'Advertising', 'Insurance', 'Banking'], answer: 'Advertising', explanation: 'Creates customer awareness and demand.' },
      { question: 'Together, **Trade + Aids to Trade** make up the entire field of:', options: ['Mining', 'Commerce', 'Agriculture', 'Carpentry'], answer: 'Commerce', explanation: 'Core foundational formula of Business Studies.' },
    ],
  },
];
