import type { ExtraSubjectTopic } from '../../types';

export const BOOK_KEEPING_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-book-keeping-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'Second Term',
    order: 9,
    title: 'Three-Column Cash Book & Petty Cash',
    summary: 'Connecting Three-Column Banking with Analytical Imprest Petty Cash Books: Setting the Float, Reimbursements, Voucher Checks & Columnar Analysis Posting.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Think how ridiculous it would look writing a signed company cheque just for ₦400 postage stamps or ₦1,200 dispatch bus fare! Smart offices protect their main **Three-Column Cash Book** from petty clutter using an **Analytical Petty Cash Book** operated strictly on the **Imprest System**—handing a junior cashier a fixed cash float topped up back to the exact float at every period end!',
    definitions: [
      { term: 'Petty Cash Book', meaning: 'Subsidiary cash book and ledger recording frequent small-value office expenses (stationery, transport, tea, postage) across grouped analytical columns.' },
      { term: 'Imprest System (Fixed Float)', meaning: 'Cash-control discipline starting a Petty Cashier with a fixed Float (e.g., ₦50,000), reimbursing ONLY the exact cash spent against signed vouchers at period end to restore the exact starting Float!' },
      { term: 'Reimbursement (Top-Up)', meaning: 'Cash/cheque transferred from the Main Cash Book back to the Petty Cashier equal strictly to total verified vouchers spent—creating a Contra-style transfer!' },
      { term: 'Analytical Expenditure Columns', meaning: 'Vertical summary columns inside the Petty Cash Book sorting vouchers by expense head (Postage, Transport, Stationery, Cleaning, Sundries, Ledger).' },
      { term: 'Petty Cash Voucher', meaning: 'Sequential pre-numbered authorization slip stating date, amount, purpose, claimant signature, and manager approval before tiny cash leaves the locked petty box.' },
    ],
    formulas: [
      { label: 'Imprest Float Reconciliation Formula', expression: 'Cash Remaining Inside Petty Tin  +  Signed Un-Reimbursed Vouchers  =  Fixed Imprest Float ALWAYS!', notes: 'If Float = ₦50,000 and vouchers sum to ₦38,400, locked tin MUST hold exactly ₦11,600 cash!' },
      { label: 'Three-Column vs. Petty Cash Reimbursement', expression: 'Main Cash Book CR Cash/Bank (Reimbursement)  ──▶  Petty Cash Book DR Receipts (Restores Exact Float!)', notes: 'Never write out arbitrary ₦50,000 top-ups every month—ONLY top up the exact amount spent!' },
    ],
    sections: [
      {
        heading: 'Operating the Imprest Petty Cash System Cleanly',
        paragraphs: [
          'Suppose management fixes a weekly **Imprest Float of ₦30,000** on April 1: the main cashier credits Cash/Bank **₦30,000** (*Petty Cash*) and the Petty Cashier debits **Receipts ₦30,000**. During Week 1, small expenses total **₦22,500** across bus fares, stamps, biros, and detergent—leaving **₦7,500** crisp cash inside the locked box! On Saturday, the supervisor verifies receipts totalling ₦22,500 and issues a reimbursement of **EXACTLY ₦22,500**, restoring the tin cleanly back to **₦30,000** (`7,500 + 22,500 = 30,000`) for Monday morning!',
          'Why is Imprest genius? Because the Petty Cashier can NEVER silently hoard growing cash surpluses—every missing Naira exposes immediately when counting cash + signed vouchers against the fixed ₦30,000 float!',
        ],
      },
      {
        heading: 'Analytical Column Posting from Petty Cash to General Ledger',
        paragraphs: [
          'To spare the Main Ledger hundreds of ₦500 lines, the Petty Cash Book spreads credit payouts horizontally into **Analytical Columns**: `Postage | Travelling | Stationery | Office Sundries | Ledger Account`! At month-end, ONLY the **column totals** (e.g., Total Travelling = ₦18,500; Total Stationery = ₦9,200) post cleanly as **Debits** to Travelling Expense and Stationery Expense in the General Ledger! Notice how the special final column (**Ledger Account**) handles rare tiny payments to a small trade creditor directly.',
        ],
      },
    ],
    typesList: [
      { name: 'Analytical Imprest Petty Cash', description: 'Fixed recurring Float + categorized vertical expense columns + exact spent reimbursement.', example: 'Monthly ₦40k float restored precisely via ₦31,600 cheque against audited vouchers.' },
      { name: 'Non-Imprest Arbitrary Float', description: 'Handing irregular round-sum top-ups whenever tin looks low (weak accountability!).', example: 'Prone to cash build-up or unspotted petty shortages—avoided in strong firms!' },
      { name: 'Three-Column Integration', description: 'Main Three-Column Cash Book writes ONE Credit line for the Petty Float/Reimbursement—zero clutter!', example: 'CR Bank ₦31,600 (*Petty Cash*) cleans 45 small taxi & stamp receipts off main bank sheets.' },
    ],
    characteristics: [
      'Sum of remaining physical cash + valid signed vouchers ALWAYS equals the fixed Imprest Float.',
      'Reimbursement ALWAYS equals exact verified expenditure spent, NEVER the original gross float again (unless raising the float permanently!).',
      'Cross-casting check: Sum of Total Paid column MUST equal sum of all Analytical Expense columns + Ledger column!',
      'Maximum single-voucher limit prevents managers slipping big vendor bills through petty cash.',
    ],
    advantages: [
      'Keeps the Main Three-Column Cash Book sleek, uncluttered, and easy to reconcile with Bank Statements.',
      'Built-in float ceiling (`Cash + Vouchers = Float`) blocks hidden petty-cash pilferage instantly.',
      'Trains junior accounts clerks cleanly on vouching, grouping expenses, and cross-casting.',
    ],
    disadvantages: [
      'Setting the Float too low forces repeated mid-week reimbursements; setting it too high invites idle temptation.',
      'Staff failing to attach bus receipts or café bills create unverified “missing voucher” gaps.',
      'Failing to cross-cast analytical columns causes Trial Balance discrepancies at month-end.',
    ],
    table: {
      title: 'Analytical Petty Cash Book Cross-Casting Sample (Float = ₦20,000)',
      headers: ['Receipts (₦)', 'Date', 'Particulars', 'Total Paid', 'Travel', 'Postage', 'Stationery'],
      rows: [
        ['20,000', 'Jul 1', 'Bank (Opening Float)', '', '', '', ''],
        ['', 'Jul 2', 'Courier stamps & envelopes', '3,500', '', '3,500', ''],
        ['', 'Jul 4', 'Dispatch rider fare + pens', '6,200', '4,000', '', '2,200'],
        ['', 'Jul 6', 'Print paper + bus fare', '4,800', '1,800', '', '3,000'],
        ['', 'Jul 7', 'Totals Spent & Posted (DR GL)', '14,500', '5,800', '3,500', '5,200'],
        ['14,500', 'Jul 7', 'Bank Reimbursement (Restores ₦20k!)', 'Bal c/d 5,500', 'Check:', '5,800 + 3,500 + 5,200 =', '14,500 ✓'],
      ],
    },
    diagram: {
      title: 'The Self-Checking Imprest Loop',
      ascii:
        '  [Main Cash Book (3-Col)] ──(Pays Float ₦20k)──▶ [Petty Tin Holds ₦20k]\n' +
        '            ▲                                                │ (Spends ₦14.5k via Vouchers)\n' +
        '            └──(Audits ₦14.5k Vouchers & Reimburses ₦14.5k!)─┴─▶ [Tin Back at ₦20,000!]',
      description: 'Closed-loop Imprest cycle guaranteeing petty box cash plus verified receipts always equals the authorized Float.',
    },
    workedExamples: [
      {
        problem: 'A school sets a monthly Imprest Float of ₦50,000 on Sept 1. During September, the Petty Cashier spends: Transport ₦16,400, Postage ₦5,100, Stationery ₦11,300, Cleaning ₦8,200, and buys tea ₦2,500. Compute: (a) Total Spent, (b) Cash Remaining Sept 30, (c) Exact Reimbursement Cheque on Oct 1, and (d) GL Ledger entries.',
        steps: [
          '(a) Total Spent = 16,400 + 5,100 + 11,300 + 8,200 + 2,500 = ₦43,500.',
          '(b) Cash Remaining Sept 30 = Float − Spent = 50,000 − 43,500 = ₦6,500 (Balance c/d → Oct 1 b/d).',
          '(c) Oct 1 Reimbursement Cheque = EXACTLY amount spent = **₦43,500** (`6,500 + 43,500 = 50,000` restored!).',
          '(d) General Ledger: DR Transport ₦16.4k, DR Postage ₦5.1k, DR Stationery ₦11.3k, DR Cleaning ₦8.2k, DR Staff Welfare/Tea ₦2.5k; Main Cash Book CR Bank ₦43,500.',
        ],
        answer: 'Total Spent = ₦43,500; Closing Balance = ₦6,500; Oct 1 Reimbursement = ₦43,500.',
      },
      {
        problem: 'During an unannounced spot audit of a ₦30,000 Imprest Tin, the auditor counts ₦9,200 cash and valid signed vouchers totalling ₦19,500. Spot the variance immediately!',
        steps: [
          'Cash + Vouchers = 9,200 + 19,500 = ₦28,700.',
          'Compare against fixed Imprest Float ₦30,000: 30,000 − 28,700 = **₦1,300 Cash Shortage** missing/unaccounted!',
        ],
        answer: '₦1,300 unexplained petty cash shortage—investigate unrecorded bus voucher or cashier deficit immediately.',
      },
    ],
    keyPoints: [
      'Imprest Petty Cash keeps small cash receipts off the main Three-Column Cash Book cleanly.',
      'Reimbursement ALWAYS equals exact verified total spent—restoring the box back to the fixed Float.',
      'Spot audit proof: Remaining Cash + Valid Vouchers MUST equal Fixed Imprest Float.',
      'Cross-cast Totals: Sum of Total Paid column must match sum of all Analytical columns.',
      'Post analytical column totals once monthly as DEBITS to expense accounts in the General Ledger.',
    ],
    topicSummary: 'Combining Three-Column Cash Books for main banking with an Analytical Imprest Petty Cash Book locks down small daily disbursements, simplifies General Ledger expense posting, and deters cash leakage.',
    practiceQuestions: [
      { question: 'Define the Imprest System of Petty Cash clearly.', answer: 'A system granting a fixed cash Float initially and reimbursing ONLY the exact verified amount spent at period-end so starting cash always restores to the exact Float.', explanation: 'Guarantees automatic periodic cash audit.' },
      { question: 'If Imprest Float = ₦45,000 and month-end vouchers total ₦36,800, what cash must sit inside the box and what cheque restores the Float?', answer: 'Remaining cash = ₦8,200; Reimbursement cheque = ₦36,800.', explanation: '8,200 + 36,800 = 45,000.' },
      { question: 'Why is cross-casting essential at the bottom of an Analytical Petty Cash Book?', answer: 'Verifies that the sum of individual category column totals matches the Total Paid column exactly before posting to General Ledger.', explanation: 'Catches horizontal entry slips instantly.' },
      { question: 'How are Main Three-Column Cash Book and Petty Cash Book linked on reimbursement day?', answer: 'Main Cash Book CREDITS Bank/Cash (*Petty Cash*) while Petty Cash Book DEBITS Receipts with that identical reimbursement amount.', explanation: 'Transfers funds safely from bank to petty tin.' },
      { question: 'Which General Ledger entry posts from the “Stationery ₦7,400” column total at month-end?', answer: 'DEBIT Stationery Account ₦7,400 in the General Ledger.', explanation: 'All expense accounts carry Debit balances.' },
      { question: 'List three items typically settled via Petty Cash rather than Three-Column bank transfers.', answer: 'Postage stamps, local courier dispatch fares, tea/cleaning soap, or emergency biros/envelopes.', explanation: 'Low-value frequent items.' },
    ],
  },
  {
    id: 'sss-book-keeping-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'Second Term',
    order: 10,
    title: 'Double Entry Rules & T-Accounts',
    summary: 'Golden Principle of Double Entry, Account Classification (Personal, Real, Nominal), T-Account Debit/Credit Rules & Tracing Receiving vs Giving Sides.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Luca Pacioli’s 1494 **Double-Entry Book Keeping** remains the single cleanest invention in business history! Why? Because every commercial act has **two equal mirror sides**: one account **receives value (Debit)** while another **gives value (Credit)**. Master the three classic **Golden Rules of Debit and Credit** across **Personal, Real, and Nominal accounts**, and you will never guess which side of a T-account gets the Naira again!',
    definitions: [
      { term: 'Double-Entry Principle', meaning: 'Universal accounting law stating that every financial transaction affects at least two accounts equally—requiring one total DEBIT entry and one matching equal CREDIT entry.' },
      { term: 'T-Account', meaning: 'Standard ledger account shape shaped like a capital “T”, placing **DEBIT (Dr)** on the LEFT side and **CREDIT (Cr)** on the RIGHT side.' },
      { term: 'Personal Accounts', meaning: 'Accounts belonging to named individuals, partnerships, companies, and institutions (Debtors, Creditors, Capital, Drawings, Bank).' },
      { term: 'Real Accounts', meaning: 'Accounts representing tangible physical properties and possessions owned by the firm—Land, Buildings, Machinery, Delivery Vans, Cash, Inventory.' },
      { term: 'Nominal Accounts', meaning: 'Impersonal accounts recording temporary revenues, expenses, losses, and gains—Sales, Purchases, Rent, Salaries, Electricity, Discount Allowed/Received.' },
    ],
    formulas: [
      { label: 'The Three Classic Golden Rules (Memorize Forever!)', expression: 'PERSONAL: Dr Receiver, Cr Giver   |   REAL: Dr What Comes In, Cr What Goes Out   |   NOMINAL: Dr Expenses/Losses, Cr Incomes/Gains', notes: 'Or use modern DEAD CLIC: DEBIT = Expenses, Assets, Drawings  |  CREDIT = Liabilities, Income, Capital!' },
      { label: 'D.E.A.D. – C.L.I.C. Shortcut', expression: 'Normal DR Balances: Expenses, Assets, Drawings   ||   Normal CR Balances: Liabilities, Income, Capital', notes: 'Both Classic Golden Rules AND DEAD CLIC always produce 100% identical Dr/Cr postings!' },
    ],
    sections: [
      {
        heading: 'Using Both Golden Rules & DEAD CLIC to Crack Any Transaction',
        paragraphs: [
          'Take ANY business transaction—split it into two accounts first, identify each account type, then apply **DEAD CLIC** or the **Golden Rules**: suppose **Emeka pays Rent ₦120,000 by Bank transfer**. Account 1 = **Rent** (Nominal Expense → *Debit all expenses*, **D**EAD → **DR Rent ₦120,000**!). Account 2 = **Bank** (Asset/Personal Giver → *Credit what goes out / Giver*, Asset going down → **CR Bank ₦120,000**!).',
          'Try a trickier one: **Sold goods ₦95,000 on credit to Tolu**. Account 1 = **Tolu** (Personal Receiver → *Debit Receiver*, Asset Debtor up → **DR Tolu ₦95,000**!). Account 2 = **Sales** (Nominal Revenue → *Credit all Incomes*, CLI**C** → **CR Sales ₦95,000**!). Notice how **never** writing “Cash” when the word *credit* appears keeps your ledger crystal accurate!',
        ],
      },
      {
        heading: 'Anatomy of a Proper T-Account & Folio Discipline',
        paragraphs: [
          'A clean ledger T-account shows four neat sub-columns on each half: `Date | Particulars | Folio | Amount (₦)`. Notice the sacred **Cross-Name Particulars Rule**: inside **Rent Account**, NEVER write the word *“Rent”* in Particulars—write the **CORRESPONDING opposite account name** (*Bank* or *Cash*)! That way any reader standing inside Rent Account immediately sees *how* rent was paid!',
          'Similarly, inside Capital Account on Day 1 when owner puts ₦500,000 into Bank, write *Bank* on the **Credit side** of Capital Account (and write *Capital* on the **Debit side** of Bank Cash Book!).',
        ],
      },
    ],
    typesList: [
      { name: 'Personal Accounts', description: 'Debtors (Customers), Creditors (Suppliers), Capital, Drawings, Bank.', example: 'DR Receiver / CR Giver (e.g., DR Debtor Chidi when selling on credit!).' },
      { name: 'Real (Asset) Accounts', description: 'Land, Premises, Furniture, Motor Vehicles, Cash, Inventory.', example: 'DR Asset Coming In / CR Asset Going Out (e.g., DR Motor Van ₦2m / CR Bank ₦2m).' },
      { name: 'Nominal Accounts', description: 'Expenses (Wages, Rent, Purchases, Disc. Allowed) & Incomes (Sales, Commission, Disc. Received).', example: 'DR Expenses / CR Incomes (cleared at year-end to Income Statement!).' },
    ],
    characteristics: [
      'DEBIT always means LEFT side of the T-account; CREDIT always means RIGHT side—neither means “good” or “bad”!',
      'Every transaction writes the OPPOSITE matching account name inside Particulars.',
      'Real and Personal accounts carry closing balances forward into next year’s Balance Sheet; Nominal accounts close cleanly into Trading & Profit & Loss!',
      'Total Naira debited across all accounts in a transaction MUST equal total Naira credited.',
    ],
    advantages: [
      'Makes undetected missing one-sided slips virtually impossible once Trial Balance runs.',
      'Captures BOTH sides cleanly: what we spent cash on AND where cash left from.',
      'Provides standardized universal financial language across global businesses.',
    ],
    disadvantages: [
      'Confusing bank terminology (“Credit alert in your personal bank statement”) with business Cash Book Debits confuses beginners until mastered!',
      'Posting an expense correctly on Debit yet to the WRONG expense head passes Trial Balance undetected (**Error of Commission/Principle**).',
      'Skipping the Folio cross-link slows troubleshooting during audits.',
    ],
    table: {
      title: 'D.E.A.D. – C.L.I.C. & Classic Rules Master Cheat Sheet',
      headers: ['Account Family', 'Increase Means…', 'Decrease Means…', 'Normal Closing Balance'],
      rows: [
        ['Assets (Cash, Van, Stock, Debtors)', 'DEBIT (+)', 'CREDIT (−)', 'DEBIT'],
        ['Expenses & Purchases (Rent, Wages)', 'DEBIT (+)', 'CREDIT (−)', 'DEBIT'],
        ['Drawings (Owner Private Cash/Stock)', 'DEBIT (+)', 'CREDIT (−)', 'DEBIT'],
        ['Liabilities (Creditors, Loans, Overdraft)', 'CREDIT (+)', 'DEBIT (−)', 'CREDIT'],
        ['Income / Revenue (Sales, Fees, Disc. Rec.)', 'CREDIT (+)', 'DEBIT (−)', 'CREDIT'],
        ['Capital (Owner Equity)', 'CREDIT (+)', 'DEBIT (−)', 'CREDIT'],
      ],
    },
    diagram: {
      title: 'Anatomy of Cross-Referenced T-Accounts',
      ascii:
        '       DR              CASH / BANK A/C              CR        DR               RENT EXPENSE A/C              CR\n' +
        '  ──────────────┬──────────────────────────                 ──────────────┬──────────────────────────\n' +
        '  Jan 1 Capital │ 500,000   Jan 5 Rent │ 40,000             Jan 5 Bank    │ 40,000\n' +
        '  (Opposite A/c name inside Particulars always!)            (Matches Cr side of Bank!)',
      description: 'Clean twin T-accounts showing equal opposite entries with cross-referenced Particulars wording.',
    },
    workedExamples: [
      {
        problem: 'Apply Double Entry (state Exact Account Debited & Credited) for 4 classic transactions:\n1. Owner puts ₦800,000 into business Bank.\n2. Bought shop shelves ₦150,000 paying by transfer.\n3. Paid electricity bill ₦22,000 cash.\n4. Settled supplier Musa ₦90,000 by cheque.',
        steps: [
          '1. Bank Asset IN (+) → **DR Bank ₦800,000**; Owner Capital UP (+) → **CR Capital ₦800,000**.',
          '2. Furniture/Shelves Real Asset IN (+) → **DR Furniture & Fittings ₦150,000**; Bank Asset OUT (−) → **CR Bank ₦150,000**.',
          '3. Electricity Nominal Expense (+) → **DR Electricity Expense ₦22,000**; Cash Real Asset OUT (−) → **CR Cash ₦22,000**.',
          '4. Supplier Musa Personal Receiver (Liability drops!) → **DR Musa (Creditor) ₦90,000**; Bank Asset OUT (−) → **CR Bank ₦90,000**.',
        ],
        answer: '(1) Dr Bank / Cr Capital; (2) Dr Furniture / Cr Bank; (3) Dr Electricity / Cr Cash; (4) Dr Musa / Cr Bank.',
      },
      {
        problem: 'Why does your personal bank SMS say “Credit Alert +₦50,000” when money lands in your bank, whereas your own business Cash Book DEBITS Bank ₦50,000?',
        steps: [
          'Your commercial bank holds YOUR deposited money as a **Liability** owed back to you—so in the *bank’s* own books, your customer account goes up on the **Credit** side!',
          'Conversely, inside *your* business’s books, money in Bank is **your Asset**—and Assets increase on the **Debit** side!',
        ],
        answer: 'To the bank, your deposit is a Liability (Credit); to your business, cash at bank is an Asset (Debit)—they are exact mirror perspectives!',
      },
    ],
    keyPoints: [
      'Every transaction triggers equal Debit (left) and Credit (right) T-account entries.',
      'Golden Rules: Personal (Dr Receiver, Cr Giver); Real (Dr Comes In, Cr Goes Out); Nominal (Dr Expenses, Cr Incomes).',
      'DEAD CLIC locks directions instantly: Debit Expenses, Assets, Drawings; Credit Liabilities, Income, Capital.',
      'Always write the OPPOSITE paired account name inside a T-account’s Particulars column.',
      'Assets/Personal accounts carry forward into Balance Sheets; Nominal accounts close into Profit & Loss.',
    ],
    topicSummary: 'Double Entry pairs Personal, Real, and Nominal T-accounts smoothly via Golden Rules and DEAD CLIC so every increase in Assets, Expenses, or Equity balances reliably across ledgers.',
    practiceQuestions: [
      { question: 'State the three classic Golden Rules of Double Entry across Personal, Real, and Nominal accounts.', answer: 'Personal: Debit Receiver, Credit Giver; Real: Debit What Comes In, Credit What Goes Out; Nominal: Debit All Expenses/Losses, Credit All Incomes/Gains.', explanation: 'Universal foundation of ledger posting.' },
      { question: 'Expand the mnemonic DEAD CLIC cleanly.', answer: 'DEBIT balances = Expenses, Assets, Drawings; CREDIT balances = Liabilities, Income, Capital.', explanation: 'Fast accuracy check for every trial balance line.' },
      { question: 'Classify into Personal, Real, or Nominal: Delivery Van, Wages, Zenith Bank, Sales, Abuja Suppliers Ltd.', answer: 'Delivery Van = Real; Wages & Sales = Nominal; Zenith Bank & Abuja Suppliers Ltd = Personal.', explanation: 'Companies/banks/persons are Personal; physical property is Real; expenses/revenues are Nominal.' },
      { question: 'Write the Double Entry when owner takes ₦18,000 of shop goods home for family consumption.', answer: 'DEBIT Drawings Account ₦18,000; CREDIT Purchases Account ₦18,000 (not Sales, at cost!).', explanation: 'Owner took cost stock out—never recognize fake sales profit on yourself!' },
      { question: 'Inside Wages Account, what word is written in Particulars when wages are paid in Cash?', answer: '“Cash” (on the Debit side of Wages Account)—never “Wages”!', explanation: 'Particulars names the opposite double-entry account.' },
      { question: 'Why is a business’s Bank overdraft listed as a Credit balance while normal Bank cash is Debit?', answer: 'Normal Bank funds are an Asset (Debit); an Overdraft is money owed to the bank, making it a Liability (Credit).', explanation: 'Assets = Dr; Liabilities = Cr.' },
    ],
  },
  {
    id: 'sss-book-keeping-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'Second Term',
    order: 11,
    title: 'General Journal Entries',
    summary: 'Format & Uses of the Journal Proper: Opening Balances, Credit Purchases/Sales of Fixed Assets, Bad Debt Write-Offs, Owner Stock Drawings, Narrations & Closing Transfers.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Not every accounting entry arrives neatly on a cash slip or routine merchandise invoice! How do you record opening balances on Day 1, buy a ₦4 million delivery van on credit from a motor dealer, write off a bankrupt customer’s bad debt, or fix a clerical posting slip? Every non-routine transaction steps politely through the **General Journal (Journal Proper)**—with crystal **Narrations** explaining *why* before touching the Ledger!',
    definitions: [
      { term: 'General Journal (Journal Proper)', meaning: 'Book of original entry capturing all non-routine accounting entries that do not fit inside the specialized Cash, Sales, Purchases, or Returns Day Books.' },
      { term: 'Narration', meaning: 'Brief concise plain-English explanation printed cleanly right beneath every Journal entry explaining *why* the Debit and Credit occurred (for auditors and future clerks!).' },
      { term: 'Opening Journal Entry', meaning: 'Day-1 journal listing all opening Assets (Dr) and opening Liabilities (Cr), whose difference establishes Opening **Capital** (`C = A − L`).' },
      { term: 'Bad Debt Write-Off', meaning: 'Removing an irrecoverable debtor balance completely as an expense once hope of payment vanishes (DR Bad Debts / CR Customer Name).' },
      { term: 'Compound Journal Entry', meaning: 'Single Journal entry uniting two or more Debits and/or Credits cleanly where combined Dr totals equal combined Cr totals.' },
    ],
    formulas: [
      { label: 'Journal Layout & Alignment Rule', expression: 'DR Account Name (Flush Left) ── Debit (₦)   /   CR Account Name (Indented Slightly Right) ── Credit (₦)   +   (Narration)', notes: 'Debit line ALWAYS sits above Credit line; Credit line indents slightly for instant visual clarity!' },
      { label: 'Opening Entry Capital Proof', expression: 'Sum of All Opening Assets (DR)  −  Sum of All Opening Liabilities (CR)  =  Opening Capital (CR!)', notes: 'Closing the opening entry balances Dr Assets identically against Cr Liabilities + Cr Capital!' },
    ],
    sections: [
      {
        heading: 'Six Classic Uses of the General Journal in Working Accounting',
        paragraphs: [
          'Remember: routine merchandise goes to Day Books and cash goes to Cash Books—the **General Journal** handles six classic jobs: **1. Opening Entries** bringing assets, liabilities, and capital onto fresh books; **2. Buying or Selling Fixed Assets on Credit** (e.g., *DR Office Laptop / CR Slot Systems Ltd*—NEVER Purchases Day Book!); **3. Owner Drawings of Goods** at cost (*DR Drawings / CR Purchases*); **4. Writing Off Irrecoverable Bad Debts** (*DR Bad Debts / CR Customer*); **5. Depreciation & Year-End Closing Transfers** to Income Statement; and **6. Correction of Accounting Errors**!',
        ],
      },
      {
        heading: 'Writing Spotless Narrations & Avoiding Common Journal Errors',
        paragraphs: [
          'Think of **Narrations** like legal signatures underneath every journal entry—without `(Being purchase of delivery van on credit from Globe Motors, Inv #88)`, an auditor reading six months later sees mysterious unexplained numbers! Always check three discipline rules: place **DR entries first flush left**, **indent CR entries slightly** (often prefixed with “To” in older texts or plain indented modern style), **balance Dr = Cr** on EVERY entry, and **keep non-routine fixed assets strictly inside Journal Proper**!',
        ],
      },
    ],
    typesList: [
      { name: 'Opening Capital Entry', description: 'Establishes Day-1 Assets (Dr) = Liabilities + Capital (Cr) when setting up books.', example: 'Premises ₦3m + Stock ₦500k + Cash ₦200k − Creditor ₦400k = Capital ₦3.3m.' },
      { name: 'Non-Cash Asset / Bad Debt Entries', description: 'Credit fixed-asset deals, bad-debt write-offs, interest charged on overdue debtors.', example: 'DR Bad Debts ₦45k / CR Bankrupt Customer ₦45k (Being write-off approved).' },
      { name: 'Year-End Adjusting & Closing Entries', description: 'Depreciation charges, accruals/prepayments, and transferring Nominal balances to Trading & P&L.', example: 'DR Trading Account / CR Opening Inventory.' },
    ],
    characteristics: [
      'Debit accounts always appear first; Credit accounts follow slightly indented.',
      'A clear bracketed **Narration** immediately concludes every individual transaction block.',
      'Total Debits equal Total Credits inside EVERY single Journal entry before moving to the next.',
      'Never route ordinary cash receipts or credit resale stock invoices through the Journal Proper.',
    ],
    advantages: [
      'Documents complex multi-line entries (**compound entries**) transparently with clear explanations.',
      'Prevents asset purchases and error adjustments from sneaking unrecorded straight into ledgers.',
      'Supports internal auditors verifying board authorization behind bad-debt write-offs.',
    ],
    disadvantages: [
      'Entering routine 100-a-day cash/credit sales individually in the Journal wastes colossal clerical time.',
      'Omitting narrations leaves future accountants guessing the true history of asset adjustments.',
      'Transposing Debit and Credit lines inside a journal correction doubles the very error being fixed!',
    ],
    table: {
      title: 'Six Classic General Journal Entries with Standard Narrations',
      headers: ['Event', 'Debit Entry (DR)', 'Credit Entry (CR)', 'Short Narration'],
      rows: [
        ['Bought computer on credit from Byte Ltd', 'Office Equipment', 'Byte Ltd (Creditor)', '(Being credit purchase of computer for office use)'],
        ['Owner took ₦15k stock for home dinner', 'Drawings', 'Purchases', '(Being inventory withdrawn by owner at cost)'],
        ['Customer Emeka declared bankrupt (₦20k)', 'Bad Debts', 'Emeka (Debtor)', '(Being irrecoverable debt written off)'],
        ['Charged overdue debtor ₦3k interest', 'Debtor Name', 'Interest Receivable', '(Being overdue account interest billed)'],
        ['Annual van depreciation ₦120k', 'Depreciation Expense', 'Accum. Depr. — Van', '(Being annual wear charge @ 20% cost)'],
      ],
    },
    diagram: {
      title: 'Standard General Journal Format Template',
      ascii:
        '  Date   | Particulars                                   | F   | Debit (₦) | Credit (₦)\n' +
        '  ───────┼───────────────────────────────────────────────┼─────┼───────────┼───────────\n' +
        '  Aug 12 | Motor Van (Fixed Asset)                       | GL  | 3,500,000 |\n' +
        '         |     Globe Motors Ltd (Credit Vendor)          | PL  |           | 3,500,000\n' +
        '         | (Being van bought on 60-day credit, Inv #412) |     |           |',
      description: 'Clean columnar Journal layout showing flush-left Debit, indented Credit, Folio links, and explanatory Narration.',
    },
    workedExamples: [
      {
        problem: 'On Oct 1, Zaki Traders opens proper double-entry books with: Shop Building ₦5,000,000, Inventory ₦800,000, Bank Cash ₦450,000, Debtor Musa ₦150,000, and Creditor Kano Supplies ₦600,000. Journalize the Opening Entry.',
        steps: [
          'List all opening Assets as Debits: Building 5,000,000 + Inventory 800,000 + Bank 450,000 + Debtor Musa 150,000 = ₦6,400,000.',
          'List opening Liabilities as Credits: Creditor Kano Supplies = ₦600,000.',
          'Solve Opening Capital (Balancing Credit) = 6,400,000 − 600,000 = **₦5,800,000**.',
        ],
        answer: 'DR Building ₦5m, Inventory ₦800k, Bank ₦450k, Musa ₦150k (= ₦6.4m); CR Kano Supplies ₦600k, CR Capital ₦5,800,000 (= ₦6.4m). (Narration: Being opening balances on Oct 1.)',
      },
      {
        problem: 'Sold an old unused store generator (book cost ₦120,000, disposed at book value for simplicity here) on credit to Mr. Obi for ₦120,000. Should this enter the Sales Day Book or General Journal?',
        steps: [
          'The generator is a retired Fixed Asset—NOT trading stock!',
          'Recording it in Sales Day Book would wrongly inflate trading turnover.',
          'Record inside General Journal: **DR Mr. Obi ₦120,000 / CR Generator Disposal (Asset) ₦120,000** (Narration: Being credit sale of old office generator).',
        ],
        answer: 'General Journal! DR Mr. Obi ₦120,000 / CR Generator Disposal ₦120,000.',
      },
    ],
    keyPoints: [
      'General Journal handles non-routine items excluded from specialized Cash and Merchandise Day Books.',
      'Always enter Debits first, indent Credits slightly right, check Dr = Cr, and append a crisp bracketed Narration.',
      'Opening Journal entries compute missing Opening Capital cleanly as Total Assets minus Total Liabilities.',
      'Credit fixed-asset buys/sales, bad-debt write-offs, stock drawings, and error corrections all originate here.',
      'Never post routine cash sales or inventory bills through the Journal Proper.',
    ],
    topicSummary: 'The General Journal documents non-routine business entries—opening capital balances, fixed assets on credit, bad-debt write-offs, stock drawings, and closing adjustments—complete with explanatory Narrations.',
    practiceQuestions: [
      { question: 'State four specific types of transactions that MUST enter the General Journal rather than other Day Books.', answer: 'Opening balances, credit purchase/sale of fixed assets, writing off bad debts, and error corrections (or owner drawings of stock/closing transfers).', explanation: 'None fit Cash or Merchandise Day Books.' },
      { question: 'What is a “Narration” in the General Journal, and why is it mandatory?', answer: 'A brief explanatory note placed right underneath the Dr/Cr lines stating the exact reason and proof for the entry.', explanation: 'Vital for audit transparency.' },
      { question: 'Journalize: Owner withdraws ₦25,000 worth of trade goods at cost for family celebration.', answer: 'DR Drawings ₦25,000 / CR Purchases ₦25,000 (Being goods taken by owner at cost).', explanation: 'Reduces cost of goods available for sale.' },
      { question: 'Compute Opening Capital if Assets = Land ₦2m + Stock ₦400k + Cash ₦100k and Liabilities = Loan ₦600k + Creditor ₦150k.', answer: '₦1,750,000 (Total Assets ₦2,500,000 − Total Liabilities ₦750,000).', explanation: 'Balanced Opening Journal credit.' },
      { question: 'Why is buying a delivery van on credit NOT entered in the Purchases Day Book?', answer: 'Because a delivery van is a non-current fixed asset for long-term use, whereas Purchases Day Book holds only goods meant for resale.', explanation: 'Prevents distorting trading gross profit.' },
      { question: 'How is an irrecoverable ₦18,000 debt owed by customer Ada written off via General Journal?', answer: 'DR Bad Debts Account ₦18,000 / CR Ada Account ₦18,000 (Being irrecoverable balance written off).', explanation: 'Closes Ada’s balance to zero and recognizes expense.' },
    ],
  },
  {
    id: 'sss-book-keeping-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'Second Term',
    order: 12,
    title: 'Balancing Off Ledger Accounts',
    summary: 'Step-by-Step Five-Step Ledger Closing Procedure, Interpreting Debit vs Credit Balances (c/d & b/d), Real/Personal vs Nominal Closures & Three-Column Running Balance Ledgers.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Filling pages with scattered debits and credits inside T-accounts helps nobody until you **balance off** cleanly at month- or year-end to find the exact net remainder! Learning the disciplined **Five-Step Balancing Ritual**—and knowing immediately whether a closing balance belongs to an Asset, Liability, Income, or Expense—bridges daily ledger entries straight into the **Trial Balance**.',
    definitions: [
      { term: 'Balancing Off an Account', meaning: 'Comparing total Debit side against total Credit side at period-end and inserting the exact difference (**Balance c/d**) on the lighter side so both totals match equally.' },
      { term: 'Balance Carried Down (c/d)', meaning: 'Temporary closing balancing figure placed on the SHORTER side above ruled double underlines to bring Debit and Credit column totals equal.' },
      { term: 'Balance Brought Down (b/d)', meaning: 'True opening balance carried onto the OPPOSITE side immediately below the double rule on Day 1 of the new period—defining whether the account is truly a Debit or Credit balance!' },
      { term: 'Closed Account (Nil Balance)', meaning: 'Account whose Debit total already equals Credit total cleanly—leaving zero balance to carry forward (e.g., a customer who paid in full!).' },
      { term: 'Running Balance (3-Column) Ledger', meaning: 'Modern computerized/bank ledger format listing `Debit | Credit | Running Balance` horizontally after every transaction rather than waiting until month-end to sum T-sides.' },
    ],
    formulas: [
      { label: 'Five-Step Ledger Balancing Ritual', expression: '1. Sum Both Sides Separately → 2. Find Larger Total → 3. Insert Bal c/d on Shorter Side → 4. Rule Double Lines Across IDENTICAL Totals → 5. Bring Bal b/d Down on OPPOSITE Side!', notes: 'CRITICAL: The **b/d side** (NOT the c/d side!) tells you whether it is a Debit or Credit balance in the Trial Balance!' },
      { label: 'Closing Real & Personal vs. Nominal Accounts', expression: 'Assets/Liabilities/Capital = Bal c/d → b/d (Next Period!)   |   Sales/Purchases/Wages = Transfer to Trading & P&L!', notes: 'Month-end Trial Balance normally carries c/d→b/d across all accounts before year-end Final Accounts clear Nominal ones!' },
    ],
    sections: [
      {
        heading: 'How to Execute & Read Closing Balances Without Ever Flipping Sides',
        paragraphs: [
          'Here is the #1 beginner trap in Book Keeping: suppose **Sales Account** has credits summing **₦450,000** and zero debits. To balance both sides visually, you write **Balance c/d ₦450,000** on the **Debit (empty)** side so both sides total ₦450,000! Yet **Sales is NOT a Debit balance**—when you step below the double lines onto Day 1 of the new month, **Balance b/d ₦450,000 drops straight onto the CREDIT side**! Always read your **b/d** side for the Trial Balance!',
          'Even cleaner: check logically! Why did Sales land on **Credit b/d**? Because Credit side (₦450k) was bigger than Debit side (₦0) by ₦450k! Same for **Customer Obi**: Obi bought ₦100k (Dr) and paid ₦70k (Cr) → larger side is Debit by ₦30k → `c/d ₦30k` sits on Credit, so **`b/d ₦30k` lands on DEBIT** (meaning Obi still owes us Asset ₦30,000!).',
        ],
      },
      {
        heading: 'T-Account Closing vs. Modern Three-Column Running Ledgers',
        paragraphs: [
          'Manual WAEC/NECO ledgers emphasize clean T-accounts with matching parallel double underlines sitting on the **exact same horizontal line** across left and right sides (never stagger double underlines unevenly!). Modern accounting software and commercial banks prefer **Three-Column Running Balance** (`Dr | Cr | Balance (Dr/Cr)`), updating the balance live after every single voucher so credit controllers spot customer credit limits instantaneously mid-month!',
        ],
      },
    ],
    typesList: [
      { name: 'Net Debit Balance (Dr > Cr)', description: 'Assets, Debtors, Purchases, Expenses, Drawings—b/d lands on LEFT (Debit).', example: 'Equipment, Cash, Returns Inwards, Salaries.' },
      { name: 'Net Credit Balance (Cr > Dr)', description: 'Liabilities, Creditors, Capital, Sales, Incomes—b/d lands on RIGHT (Credit).', example: 'Trade Suppliers, Bank Overdraft, Discount Received.' },
      { name: 'Self-Balanced / Settled (Dr = Cr)', description: 'Equal totals on both sides; simply rule double underlines with zero b/d needed.', example: 'Customer settled full invoice + discount leaving ₦0 debt.' },
    ],
    characteristics: [
      'Both closing total boxes sit on the EXACT same horizontal row even if one side has fewer lines.',
      'Balance c/d always sits on the smaller side ABOVE the totals; Balance b/d always sits on the larger side BELOW the totals.',
      'Double underlines (`===`) close the finished period permanently like a gate.',
      'Single-entry accounts with only ONE number still balance cleanly if closed at period-end—or carry straight to Trial Balance.',
    ],
    advantages: [
      'Distills messy pages of 50 transactions into ONE crisp opening Balance b/d figure.',
      'Running Balance 3-column layouts prevent accidental customer over-credit mid-month.',
      'Identifies fully settled zero-balance accounts cleanly at a glance.',
    ],
    disadvantages: [
      'Reading `Balance c/d` instead of `Balance b/d` flips Asset Debits into fake Credits inside the Trial Balance!',
      'Staggering total rows unevenly makes ledgers sloppy and error-prone during extraction.',
      'Adding numbers wrongly during step 1 creates subtle Trial Balance imbalances.',
    ],
    table: {
      title: 'Quick Check: Where Does Balance b/d Land?',
      headers: ['Account Example', 'DR Total', 'CR Total', 'Bal c/d Placed On…', 'Bal b/d Lands On… (Meaning)'],
      rows: [
        ['Debtor Ada', '₦180,000', '₦115,000', 'Credit (₦65,000)', 'DEBIT ₦65,000 (Ada owes us Asset)'],
        ['Creditor Musa', '₦90,000', '₦210,000', 'Debit (₦120,000)', 'CREDIT ₦120,000 (We owe Liability)'],
        ['Rent Expense', '₦150,000', '₦0', 'Credit (₦150,000)', 'DEBIT ₦150,000 (Nominal Expense)'],
        ['Customer Chidi', '₦75,000', '₦75,000', 'None needed!', 'NIL (Settled cleanly!)'],
      ],
    },
    diagram: {
      title: 'Correct T-Account Closing Geometry (Even Total Lines!)',
      ascii:
        '       DR             ADEBAYO (DEBTOR) A/C             CR\n' +
        '  ─────────────────────┬─────────────────────────────────\n' +
        '  May 2  Sales  80,000 │ May 14 Bank             50,000\n' +
        '  May 9  Sales  40,000 │ May 14 Disc. Allowed     5,000\n' +
        '                       │ May 31 Balance c/d      65,000\n' +
        '               ═══════ │                        ═══════\n' +
        '               120,000 │                        120,000\n' +
        '               ═══════ │                        ═══════\n' +
        '  Jun 1 Bal b/d 65,000 │   <── TRUE DEBIT BALANCE! (Trial Balance!)',
      description: 'Precision T-account balancing showing even horizontal totals, Balance c/d above double lines, and true Balance b/d below.',
    },
    workedExamples: [
      {
        problem: 'Balance off Creditor **Lagos Packaging Ltd** for July:\n• Jul 1: Balance b/d (credit) ₦85,000.\n• Jul 6: Bought cartons on credit ₦140,000.\n• Jul 11: Returned defective cartons ₦15,000.\n• Jul 22: Paid by cheque ₦120,000 and received ₦5,000 Cash Discount.',
        steps: [
          'CREDIT side (what we owed + new goods): 85,000 (b/d) + 140,000 (Purchases) = ₦225,000.',
          'DEBIT side (returns + paid + discount): 15,000 (Returns Outwards) + 120,000 (Bank) + 5,000 (Disc. Rec.) = ₦140,000.',
          'Larger side = Credit (₦225,000). Insert **Jul 31 Balance c/d = 225,000 − 140,000 = ₦85,000** on Debit side.',
          'Rule identical totals ₦225,000; bring **Aug 1 Balance b/d = ₦85,000** onto the **CREDIT** side!',
        ],
        answer: 'Closing Balance on Aug 1 = **₦85,000 CREDIT b/d** (remaining creditor liability owed to Lagos Packaging Ltd).',
      },
      {
        problem: 'Convert the exact Lagos Packaging events above into a Three-Column Running Balance row sequence.',
        steps: [
          'Jul 1 Balance b/d: Bal = ₦85,000 Cr.',
          'Jul 6 Purchases +Cr ₦140,000 → Bal = ₦225,000 Cr.',
          'Jul 11 Returns Outwards Dr ₦15,000 → Bal = ₦210,000 Cr.',
          'Jul 22 Bank Dr ₦120,000 + Disc. Rec Dr ₦5,000 → Bal = ₦85,000 Cr.',
        ],
        answer: 'Running balance tracks debt live step-by-step down to exact ₦85,000 Cr closing debt.',
      },
    ],
    keyPoints: [
      'Always sum both T-account halves first, insert Balance c/d on the lighter side, rule identical totals on the same row, and bring Balance b/d to the OPPOSITE side.',
      'The Balance b/d side—NEVER the c/d side—tells you whether an account goes to Debit or Credit in the Trial Balance.',
      'Debtors, Assets, Expenses, and Drawings yield Debit b/d balances; Creditors, Liabilities, Capital, and Incomes yield Credit b/d balances.',
      'Zero-difference accounts close smoothly with double rules without carrying any b/d balance forward.',
      'Modern Three-Column Running Ledgers compute live net balances after every entry.',
    ],
    topicSummary: 'Balancing off ledger accounts converts raw chronological entries into verified opening balances (c/d → b/d) across T-accounts and three-column running ledgers ready for Trial Balance extraction.',
    practiceQuestions: [
      { question: 'List the five sequential steps to balance off a T-account cleanly.', answer: '1. Total both sides separately; 2. Identify the larger total; 3. Insert Balance c/d on the shorter side; 4. Rule matching totals on the same horizontal level; 5. Bring Balance b/d below on the opposite (larger) side.', explanation: 'Guarantees neat uniform closing.' },
      { question: 'If Balance c/d appears on the Debit side of Motor Expenses Account, is it a Debit or Credit balance?', answer: 'Wait—check! Wait: Motor Expenses (Dr ₦50k, Cr ₦0) places c/d on CREDIT so b/d lands on DEBIT! If c/d ever sat on Debit, b/d would land on Credit (e.g. a Liability/Income)!', explanation: 'Always follow Balance b/d, NOT Balance c/d!' },
      { question: 'What does a Credit Balance b/d on a customer’s (normally Debtor) account indicate?', answer: 'The customer overpaid or returned excess goods—so the business now temporarily owes that customer money!', explanation: 'Appears among Current Liabilities or reduces net debtors.' },
      { question: 'How does a Closed (Settled) account look at month-end balancing?', answer: 'Debit total and Credit total already agree identically; rule double lines neatly under both totals with zero c/d or b/d.', explanation: 'No outstanding balance moves forward.' },
      { question: 'Why should double closing underlines sit on the exact same horizontal line on both sides of a T-account?', answer: 'Prevents misreading lines and keeps manual ledgers visually structured and tamper-evident.', explanation: 'Diagonal blank space prevents sneaky post-closing insertions.' },
      { question: 'Given Debtor Obi: Opening Dr ₦40k, Credit Sales ₦95k, Cash Paid ₦60k, Returns Inwards ₦10k. Find Obi’s Closing Balance b/d.', answer: '₦65,000 DEBIT b/d ((40k + 95k) − (60k + 10k) = 135k − 70k).', explanation: 'Obi still owes ₦65,000.' },
    ],
  },
  {
    id: 'sss-book-keeping-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'Second Term',
    order: 13,
    title: 'Preparing the Trial Balance',
    summary: 'Purpose & Format of the Trial Balance, Extracting Ledger Balances Using DEAD CLIC, Plus Limitations (6 Types of Errors NOT Revealed by Agreement!).',
    readMinutes: 16,
    notes: [],
    introduction:
      'After posting hundreds of invoices, cash slips, and journal adjustments across dozens of ledger pages, how do accountants check whether every Debit truly met an equal Credit before drafting final financial statements? By extracting a **Trial Balance**! Yet even when Total Debits equal Total Credits down to the last kobo, six sneaky hidden errors can STILL fool an unguarded Trial Balance!',
    definitions: [
      { term: 'Trial Balance', meaning: 'Two-column schedule (Debit | Credit) listing the closing Balance b/d (or totals) of EVERY active ledger account on a specific date to verify arithmetical Double-Entry equality.' },
      { term: 'Arithmetical Accuracy', meaning: 'Confirmation that total Naira posted on Debit sides across all ledgers matches total Naira posted on Credit sides—NOT proof that zero errors exist!' },
      { term: 'Error of Omission', meaning: 'Completely leaving BOTH Debit and Credit sides of an entire transaction unrecorded anywhere in the books.' },
      { term: 'Error of Principle', meaning: 'Recording a transaction in the wrong CLASS of account (e.g., treating capital Equipment repair/purchase as Revenue Expense, or vice versa)—Trial Balance STILL agrees!' },
      { term: 'Compensating Errors', meaning: 'Two unrelated arithmetic mistakes on opposite sides that cancel each other out cleanly by pure coincidence (e.g., +₦5,000 Dr error cancelling +₦5,000 Cr error).' },
    ],
    formulas: [
      { label: 'Trial Balance Column Assignment (DEAD CLIC)', expression: 'DEBIT Column = Assets + Expenses + Drawings + Returns Inwards + Disc. Allowed   ||   CREDIT Column = Liabilities + Capital + Sales/Incomes + Returns Outwards + Disc. Received', notes: 'Wait: WATCH Bank Overdraft (Credit!) and Closing Inventory (usually NOT inside the Trial Balance unless extracted after COGS adjustment—Opening Inventory sits inside!).' },
      { label: '6 Undetected Trial Balance Errors (C.O.P.C.O.R.)', expression: 'Commission · Omission · Principle · Compensating · Original Entry · Complete Reversal!', notes: 'Memorize COPCOR! Every exam asks which errors keep Debit = Credit intact despite wrong numbers!' },
    ],
    sections: [
      {
        heading: 'Extracting & Formatting a Clean Trial Balance',
        paragraphs: [
          'Title every schedule cleanly: **“Trial Balance of [Business Name] as at [Exact Date]”** (it is a snapshot at a date, NEVER “for the year ended”!). Walk systematically through the Cash Book (Cash b/d → Dr; Bank b/d → Dr unless Overdraft Cr!; Discount Allowed → Dr; Discount Received → Cr), Sales Ledger (Total Debtors → Dr), Purchases Ledger (Total Creditors → Cr), and General Ledger using **DEAD CLIC**!',
          'Special watch-outs that catch SSS students cleanly: **1. Opening Inventory** goes onto **Debit**, whereas **Closing Inventory** usually sits as an outside footnote below (until Trading Account transfers it); **2. Carriage Inwards** = Debit (cost of bringing stock in); **3. Carriage Outwards** = ALSO Debit (delivery expense to customers—don’t flip it to Credit just because of “Outwards”!); **4. Drawings** = Debit; **5. Returns Inwards** = Debit; **6. Returns Outwards** = Credit!',
        ],
      },
      {
        heading: 'Why Agreement Never Proves Perfection: The Six Hidden Errors (COPCOR)',
        paragraphs: [
          'When Total Debits = Total Credits, celebrate only **arithmetical double-entry equality**—NOT total perfection! Six famous error types keep Debit = Credit completely unshaken: **1. Omission** (forgot a ₦50k receipt completely); **2. Commission** (debited *Kola* instead of *Kalu*—both Personal Debtors!); **3. Principle** (debited *Motor Expenses* instead of *Motor Van Asset*—wrong account class!); **4. Original Entry** (entered ₦64,000 instead of ₦46,000 into Sales Day Book—both Customer & Sales get ₦64k!); **5. Complete Reversal** (credited Cash and debited Sales on a cash sale!); and **6. Compensating Errors** (Sales overcast ₦1,000 offsetting Rent overcast ₦1,000!).',
        ],
      },
    ],
    typesList: [
      { name: 'Errors Trial Balance CATCHES', description: 'Single-sided posting slips, transposition on ONE side only (₦89 vs ₦98), overcast/undercast Day Book totals, omitted Cash Book balance.', example: 'Debiting Rent ₦54,000 while crediting Cash ₦45,000 leaves TB off by ₦9,000!' },
      { name: 'Errors Trial Balance MISSES (COPCOR)', description: 'Commission, Omission, Principle, Compensating, Original Entry, Complete Reversal.', example: 'Debiting Premises Repairs instead of New Extension Building (Error of Principle).' },
      { name: 'Trial Balance As Suspicion Check', description: 'Difference divisible evenly by 9 often hints at a single-side digit transposition (like 72 vs 27 = 45 ÷ 9 = 5)!', example: 'Dividing TB difference by 2 quickly spots an item placed on the wrong column!' },
    ],
    characteristics: [
      'Both Carriage Inwards and Carriage Outwards sit strictly on the DEBIT column (both are business expenses!).',
      'Returns Outwards sits on CREDIT; Carriage Outwards sits on DEBIT—never confuse the two!',
      'A Trial Balance lists Opening Inventory (Dr), NOT year-end Closing Inventory (which appears as a note for Final Accounts).',
      'If columns still refuse to agree at deadline, a temporary **Suspense Account** holds the difference pending investigation.',
    ],
    advantages: [
      'Confirms rapidly across hundreds of pages that every Debit equalled a Credit.',
      'Gathers every account balance onto ONE handy summary sheet ready for Trading, P&L, and Balance Sheet drafting.',
      'Exposed differences localize single-side errors via “÷ 2” and “÷ 9” detective checks swiftly.',
    ],
    disadvantages: [
      'Fools inexperienced clerks into assuming agreement guarantees zero wrong accounts or fraud.',
      'Cannot catch complete omitted invoices or Revenue vs Capital misclassifications (Principle errors).',
      'Manual extraction mistakes (copying a Dr onto Cr column) create false breaks even when ledgers are healthy.',
    ],
    table: {
      title: 'Tricky Trial Balance Items & Exact Column Placement',
      headers: ['Account Item', 'Trial Balance Column', 'Why?'],
      rows: [
        ['Opening Inventory (Stock)', 'DEBIT', 'Asset held at start consumed into Cost of Sales'],
        ['Carriage Inwards / Outwards', 'DEBIT (Both!)', 'Both are Expenses (one in Trading, one in P&L)'],
        ['Returns Inwards / Outwards', 'DR (Inwards) / CR (Outwards)', 'Inwards reduces Sales (Dr); Outwards reduces Purchases (Cr)'],
        ['Discount Allowed / Received', 'DR (Allowed) / CR (Received)', 'Allowed is Expense (Dr); Received is Income (Cr)'],
        ['Bank Overdraft', 'CREDIT', 'Short-term Liability owed to commercial bank'],
        ['Provision for Doubtful Debts', 'CREDIT', 'Contra-Asset reducing gross Trade Debtors'],
      ],
    },
    diagram: {
      title: 'Trial Balance Extraction Funnel',
      ascii:
        '  [Cash Book (Cash/Bank/Disc)] + [Personal Ledgers (Debtors/Creditors)] + [General Ledger]\n' +
        '                                         │ (Extract Balance b/d!)\n' +
        '                                         ▼\n' +
        '                     TRIAL BALANCE (DR Total  ===  CR Total?)\n' +
        '                      ├── NO  ──▶ Single-side / Cast / Transposition Error!\n' +
        '                      └── YES ──▶ Arithmetical Balance OK (Still audit for COPCOR!)',
      description: 'Workflow moving ledger balances into balanced Trial Balance columns while flagging COPCOR limitations.',
    },
    workedExamples: [
      {
        problem: 'Extract a balanced Trial Balance as at Dec 31 from these unsorted figures (derive missing Capital if balanced, or verify totals): Sales ₦900k, Purchases ₦520k, Opening Inventory ₦80k, Rent ₦60k, Premises ₦700k, Debtors ₦140k, Creditors ₦110k, Bank Cash ₦90k, Drawings ₦50k, Returns Inwards ₦20k, Returns Outwards ₦30k, Capital ₦620k.',
        steps: [
          'Assign DEBITS (DEAD + Returns In): Purchases 520 + Opening Inv 80 + Rent 60 + Premises 700 + Debtors 140 + Bank 90 + Drawings 50 + Returns In 20 = **₦1,660,000**.',
          'Assign CREDITS (CLIC + Returns Out): Sales 900 + Creditors 110 + Returns Out 30 + Capital 620 = **₦1,660,000**.',
          'Verify equality: Total DR ₦1,660,000 === Total CR ₦1,660,000 ✓!',
        ],
        answer: 'Total Debit = ₦1,660,000; Total Credit = ₦1,660,000 (Balanced cleanly!).',
      },
      {
        problem: 'A clerk buys new shop shelving ₦75,000 by cheque and posts DR Shop Repairs Expense ₦75,000 / CR Bank ₦75,000. Will the Trial Balance disagree, and what exact error occurred?',
        steps: [
          'Both Debit (₦75k) and Credit (₦75k) posted identically—so the Trial Balance **WILL STILL AGREE**!',
          'However, classifying a long-term Fixed Asset (Capital Expenditure) as an immediate Revenue Repair Expense violates accounting classification (**Error of Principle**).',
        ],
        answer: 'Trial Balance STILL AGREES; this is an **Error of Principle** (understating Fixed Assets and Net Profit by ₦75,000!).',
      },
    ],
    keyPoints: [
      'The Trial Balance checks arithmetical Debit = Credit equality on a stated snapshot date.',
      'Use DEAD CLIC cleanly—and remember BOTH Carriage Inwards and Carriage Outwards sit on DEBIT.',
      'Returns Inwards = Debit; Returns Outwards = Credit; Bank Overdraft = Credit; Opening Inventory = Debit.',
      'Agreement proves arithmetical equality ONLY—never proves absence of COPCOR errors!',
      'Six hidden errors (Commission, Omission, Principle, Compensating, Original Entry, Complete Reversal) leave Trial Balance equal.',
    ],
    topicSummary: 'Extracting ledger balances into a Trial Balance confirms double-entry equality before preparing final accounts, though auditors must still hunt the six COPCOR error types that do not break balance equality.',
    practiceQuestions: [
      { question: 'State the exact primary purpose of preparing a Trial Balance.', answer: 'To test the arithmetical accuracy of double-entry ledger postings on a given date and gather balances cleanly for Final Accounts.', explanation: 'Agreement confirms equal Debits and Credits.' },
      { question: 'Name all six classes of errors NOT revealed by a Trial Balance.', answer: 'Error of Omission, Commission, Principle, Original Entry, Complete Reversal of Entries, and Compensating Errors (COPCOR).', explanation: 'Each keeps Debit total equal to Credit total.' },
      { question: 'On which side of a Trial Balance do Carriage Inwards, Carriage Outwards, and Returns Outwards appear?', answer: 'Carriage Inwards = DEBIT; Carriage Outwards = DEBIT; Returns Outwards = CREDIT.', explanation: 'Carriages are expenses; Returns Outwards offsets Purchases.' },
      { question: 'Why is Closing Inventory normally omitted from the main Trial Balance columns?', answer: 'Because physical stocktake occurs AFTER period-end closing and enters Trading Account directly via year-end closing adjustment.', explanation: 'Wait: Opening Inventory stays inside the Debit column.' },
      { question: 'Identify the exact error type: Cash paid to supplier Musa ₦40,000 was debited to Musa’s brother *Mustapha* instead.', answer: 'Error of Commission (right side and right class—Personal Creditor—wrong individual name).', explanation: 'Trial Balance stays balanced!' },
      { question: 'If a Trial Balance Debit total exceeds Credit by ₦18,000, what two quick mental division tests help hunt the cause?', answer: 'Divide by 2 (₦9,000 item entered on Debit instead of Credit!) and check divisibility by 9 (digit transposition on one side, e.g., ₦64k vs ₦46k!).', explanation: 'Classic speedy clerical diagnostics.' },
    ],
  },
  {
    id: 'sss-book-keeping-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'Second Term',
    order: 14,
    title: 'Bank Reconciliation Statements',
    summary: 'Why Cash Book Bank Column Differs from Bank Statement, Timing Differences (Unpresented Cheques, Uncredited Lodgements), Direct Debits/Credits, Updating the Cash Book & Reconciliation Format.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Pick up your company’s monthly **Bank Statement** and glance at your own **Cash Book Bank balance**—they almost NEVER show the exact same Naira figure on Day 30! Does someone owe an apology for theft? Usually no! Timing lags (**cheques you issued haven’t cleared yet**, **late Friday lodgements sit in transit**) plus **SMS bank charges or direct customer transfers** explain nearly every cent once you build a clean **Bank Reconciliation Statement**!',
    definitions: [
      { term: 'Bank Reconciliation Statement (BRS)', meaning: 'Monthly internal control schedule reconciling the Adjusted Cash Book Bank balance against the Bank Statement closing balance by explaining legitimate timing gaps and bank errors.' },
      { term: 'Unpresented Cheques', meaning: 'Cheques written and credited in our Cash Book that payees have NOT yet taken to the bank to clear—so the Bank Statement has not deducted them yet!' },
      { term: 'Uncredited Cheques / Bank Lodgements', meaning: 'Cheques or cash deposited and debited in our Cash Book near month-end that the bank has NOT yet cleared onto our Bank Statement!' },
      { term: 'Standing Order vs. Direct Debit / Credit Transfer', meaning: 'Standing Order = fixed recurring auto-payment we set; Direct Debit = authorized variable bill pull (e.g., electricity); Credit Transfer = customer paying straight into our bank silently before telling us!' },
      { term: 'Dishonoured Cheque (NSF)', meaning: 'Deposited customer cheque returned unpaid by the clearing bank—requiring immediate reduction (Cr) inside our Updated Cash Book!' },
    ],
    formulas: [
      { label: 'Two-Step Master Method (Never Fails!)', expression: 'STEP 1: Update Cash Book (Add Direct Credits/Interest; Deduct Bank Charges, Standing Orders, Dishonoured Cheques)  ──▶  STEP 2: Reconcile Adjusted Cash Book to Bank Statement!', notes: 'Memorize Step 2 when starting from positive Adjusted Cash Book: **ADD Unpresented Cheques  −  LESS Uncredited Lodgements = Bank Statement Balance!**' },
      { label: 'Reversing Logic (Starting From Bank Statement)', expression: 'Bank Statement Balance  +  Uncredited Lodgements  −  Unpresented Cheques  =  Adjusted Cash Book Balance!', notes: 'Notice how both paths meet identically at the true reconciled cash position!' },
    ],
    sections: [
      {
        heading: 'Step 1: Adjusting the Cash Book for Bank-Originated Items',
        paragraphs: [
          'Remember earlier why your Bank Statement looks flipped? Banks treat your positive cash as a Liability (**Credit = Money In**, **Debit = Money Out**), opposite to your Cash Book! Before blaming timing lags, gather every valid item appearing ONLY on the Bank Statement so far and update your **Adjusted Cash Book** first: **DEBIT (Add)** unknown customer **Direct Credit Transfers**, **Dividend Receipts**, and **Bank Interest Received**; **CREDIT (Subtract)** **Bank Charges / SMS Fees**, **Standing Orders**, **Direct Debits**, and any **Dishonoured Cheques**!',
          'Any genuine clerical mistake committed inside **OUR OWN Cash Book** (e.g., entering a ₦35,000 cheque paid as ₦53,000) ALSO gets fixed right inside **Step 1 Adjusted Cash Book**!',
        ],
      },
      {
        heading: 'Step 2: Explaining Timing Gaps in the Bank Reconciliation Statement',
        paragraphs: [
          'Once Step 1 produces your true **Adjusted Cash Book Balance** (which goes straight onto the Balance Sheet!), ONLY genuine **timing differences** (plus rare actual bank mistakes) enter Step 2’s **Bank Reconciliation Statement**: why does the bank hold MORE than our Adjusted Cash Book? Because **Unpresented Cheques** we wrote already came off our Cash Book yet haven’t left the bank (**ADD Unpresented Cheques**)! Why does the bank hold LESS? Because **Uncredited Lodgements** we already banked haven’t cleared onto the statement yet (**LESS Uncredited Lodgements**)!',
        ],
      },
    ],
    typesList: [
      { name: 'Update Inside Cash Book (Step 1)', description: 'Bank charges, standing orders, direct debits, customer direct transfers, dividends, dishonoured cheques, our own CB errors.', example: 'Bank deducted ₦4,500 COT/SMS fee → Credit Cash Book ₦4,500!' },
      { name: 'Put ONLY in BRS (Step 2)', description: 'Unpresented cheques, Uncredited lodgements/deposits, genuine bank clearing mistakes.', example: 'Cheque #108 for ₦60k paid to supplier on Dec 30 not cleared by Dec 31 → Add Unpresented.' },
      { name: 'Bank Overdraft Sign Flip Care', description: 'When Cash Book starts in **Overdraft (Cr)**, Adding Unpresented reduces overdraft while Uncredited increases overdraft—track signs with care!', example: 'Always test sign intuitively: “Does this leave MORE or LESS cash at the bank?”' },
    ],
    characteristics: [
      'True Cash at Bank reported on the year-end Balance Sheet is the **Adjusted Cash Book Balance** (after Step 1), NOT the raw Bank Statement!',
      'Unpresented Cheques and Uncredited Deposits NEVER enter the Cash Book again (they are ALREADY there!).',
      'Stale cheques uncashed >6 months typically get cancelled back into Cash Book Debit.',
      'Reconciling monthly catches unauthorized forged cheques or fake bank fees swiftly.',
    ],
    advantages: [
      'Exposes bank errors, duplicate debit fees, and internal cheque fraud promptly.',
      'Eliminates dishonoured customer cheques before further credit ships.',
      'Gives managers accurate spendable cash rather than false unpresented-cheque illusions.',
    ],
    disadvantages: [
      'Putting Unpresented Cheques into Step 1 Cash Book creates duplicate entries and breaks ledgers!',
      'Confusing Debit/Credit labels on Bank Statements causes reversed signs by beginners.',
      'Skipping monthly reconciliations lets small recurring unauthorized standing orders bleed cash for years.',
    ],
    table: {
      title: 'Where Does Every BRS Item Go? (Step 1 vs. Step 2)',
      headers: ['Item Discovered on Statement / Check', 'Step 1 (Adjusted Cash Book)', 'Step 2 (BRS from Positive Adjusted CB)'],
      rows: [
        ['Bank Commission / SMS Charges', 'CREDIT Cash Book (−)', 'Do NOT repeat in Step 2'],
        ['Direct Customer Credit Transfer / Dividend', 'DEBIT Cash Book (+)', 'Do NOT repeat in Step 2'],
        ['Standing Order / Direct Debit', 'CREDIT Cash Book (−)', 'Do NOT repeat in Step 2'],
        ['Dishonoured Customer Cheque', 'CREDIT Cash Book (−)', 'Do NOT repeat in Step 2'],
        ['Unpresented Cheques (Issued by us)', 'Already in CB!', 'ADD (+) Unpresented Cheques'],
        ['Uncredited Lodgements (Banked by us)', 'Already in CB!', 'LESS (−) Uncredited Lodgements'],
      ],
    },
    diagram: {
      title: 'Two-Step Bank Reconciliation Bridge',
      ascii:
        '  [Raw Cash Book] ──(+ Transfers/Interest, − Bank Fees/Standing Orders/NSF)──▶ [ADJUSTED CASH BOOK!]\n' +
        '                                                                                   │\n' +
        '                     (+ Unpresented Cheques, − Uncredited Deposits) ◀──────────────┘\n' +
        '                                         │\n' +
        '                                         ▼\n' +
        '                              [BANK STATEMENT BALANCE! ✓]',
      description: 'Sequential workflow separating Cash Book updates cleanly from pure bank-statement timing reconciliations.',
    },
    workedExamples: [
      {
        problem: 'On June 30, Okoro’s Cash Book shows a Debit Bank balance of ₦420,000, while his Bank Statement shows ₦502,500 Credit. Investigation reveals: (a) Bank charges ₦7,500 omitted from CB; (b) Customer Ade transferred ₦65,000 direct to bank unnoticed; (c) Unpresented cheques total ₦115,000; (d) Bank lodgement of ₦90,000 on June 30 wasn’t credited by bank yet. Prepare Adjusted Cash Book & BRS.',
        steps: [
          'STEP 1 — Adjusted Cash Book: Start Dr ₦420,000 + Add Direct Credit (Ade) ₦65,000 = ₦485,000; Less Bank Charges ₦7,500 = **Adjusted Cash Book Dr = ₦477,500**.',
          'STEP 2 — Bank Reconciliation Statement: Start Adjusted CB = ₦477,500 + ADD Unpresented Cheques ₦115,000 (= ₦592,500) − LESS Uncredited Lodgement ₦90,000 = **₦502,500**!',
          'Matches Bank Statement (₦502,500) to the exact Naira!',
        ],
        answer: 'Adjusted Cash Book Balance = ₦477,500 (Dr); Reconciled Bank Statement Balance = ₦502,500 ✓.',
      },
      {
        problem: 'A bank accidentally debited Company X’s account for ₦30,000 belonging to Company Y. Should Company X credit its Cash Book for ₦30,000?',
        steps: [
          'NO! Company X did NOT make any error and did NOT spend ₦30,000—the bank made the mistake!',
          'Never corrupt your clean Cash Book with bank mistakes: deduct ₦30,000 inside **Step 2 BRS** (“Less Bank Error to be Reversed”) while notifying the bank manager immediately.',
        ],
        answer: 'Do NOT alter Cash Book; show on the BRS as a temporary bank error adjustment and demand bank reversal.',
      },
    ],
    keyPoints: [
      'Always split Bank Reconciliation into Step 1 (Update Cash Book for omitted real items) and Step 2 (Timing gaps in BRS).',
      'On a Bank Statement, Credits add your funds and Debits deduct your funds (mirror of your Cash Book).',
      'Adjusted Cash Book absorbs Bank Charges, Standing Orders, Direct Credits, Dividends, and Dishonoured Cheques.',
      'Step 2 BRS reconciles positive Adjusted CB by Adding Unpresented Cheques and Subtracting Uncredited Lodgements.',
      'Always report the Adjusted Cash Book balance—NOT the raw Bank Statement balance—on the Balance Sheet.',
    ],
    topicSummary: 'Monthly Bank Reconciliation updates the Cash Book for direct bank items and reconciles remaining Unpresented Cheques and Uncredited Lodgements—protecting businesses against unspotted bank fees, bounced cheques, and fraud.',
    practiceQuestions: [
      { question: 'Why does a positive balance appear as “Debit” in our Cash Book yet “Credit” on our Bank Statement?', answer: 'To us, bank cash is an Asset (Debit); to the bank holding our money, it is a Liability owed back to us (Credit).', explanation: 'Exact dual perspectives.' },
      { question: 'Define Unpresented Cheques vs. Uncredited Lodgements.', answer: 'Unpresented = cheques we paid out not yet cashed at bank; Uncredited = cheques/cash we deposited not yet cleared onto statement.', explanation: 'Both are temporary timing lags already inside our Cash Book.' },
      { question: 'List four items discovered on a Bank Statement that MUST update the Cash Book first.', answer: 'Bank charges/SMS fees, Standing Orders/Direct Debits, Customer Direct Credit Transfers, and Dishonoured Cheques.', explanation: 'Genuine cash events unknown until statement arrived.' },
      { question: 'Starting from a positive Adjusted Cash Book balance of ₦200k with ₦40k Unpresented Cheques and ₦25k Uncredited Deposits, find the Bank Statement balance.', answer: '₦215,000 (200,000 + 40,000 − 25,000).', explanation: 'Add unpresented; deduct uncredited.' },
      { question: 'Why should an obvious bank-statement clerical mistake NEVER be entered into our Cash Book?', answer: 'Because our own records are accurate; altering our Cash Book hides the bank’s mistake rather than reconciling it on the BRS pending correction.', explanation: 'Report to bank for refund.' },
      { question: 'Which exact bank figure goes onto the year-end Balance Sheet Current Assets?', answer: 'The Adjusted Cash Book Bank balance.', explanation: 'Reflects true business cash inclusive of deposits in transit and deductions.' },
    ],
  },
  {
    id: 'sss-book-keeping-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'Second Term',
    order: 15,
    title: 'Trading Account & Gross Profit',
    summary: 'Measuring Trading Margin: Net Sales, Net Purchases + Carriage Inwards, Cost of Goods Sold (COGS), Closing Stock Valuation & Margin vs Mark-Up Ratios.',
    readMinutes: 17,
    notes: [],
    introduction:
      'A retailer buys 100 sacks of beans for ₦4,000,000 and sells them for ₦5,200,000—yet rent, staff salaries, and diesel still wait to be paid! Before examining shop overheads, book-keepers prepare the **Trading Account** to isolate **Gross Profit** (pure buying-and-selling profit!). Mastering **Cost of Goods Sold (COGS)**, **Carriage Inwards**, and **Mark-up vs. Margin** turns trading numbers into crisp business strategy.',
    definitions: [
      { term: 'Trading Account', meaning: 'First section of a business’s Income Statement matching **Net Sales (Turnover)** directly against **Cost of Goods Sold (COGS)** to determine **Gross Profit** (or Gross Loss).' },
      { term: 'Cost of Goods Sold (COGS)', meaning: 'Exact cost of ONLY the units actually sold during the period: `Opening Stock + Net Purchases + Carriage Inwards − Closing Stock`.' },
      { term: 'Gross Profit', meaning: 'Surplus of Net Sales revenue over the Cost of Goods Sold (`Gross Profit = Net Sales − COGS`), BEFORE deducting selling and administrative expenses.' },
      { term: 'Carriage Inwards vs. Carriage Outwards', meaning: 'Carriage Inwards = transport cost paid bringing stock INTO the warehouse (**Added to Purchases in Trading A/c!**); Carriage Outwards = delivery cost to customers (**Expense in P&L ONLY!**).' },
      { term: 'Mark-Up vs. Margin', meaning: 'Mark-Up expresses Gross Profit as a fraction/percentage of **Cost (COGS)**; Margin expresses Gross Profit as a fraction/percentage of **Selling Price (Net Sales)**!' },
    ],
    formulas: [
      { label: 'Core Trading Account Equations', expression: 'Net Sales = Sales − Returns Inwards   |   COGS = Opening Stock + (Purchases − Returns Out + Carriage In) − Closing Stock   |   Gross Profit = Net Sales − COGS', notes: 'Wait: Closing Inventory is NEVER added to COGS—it is SUBTRACTED because unsold stock stays on shelf as Current Asset!' },
      { label: 'Mark-Up ↔ Margin Fast Fraction Rule', expression: 'Mark-Up = 1 / n  (on Cost)   ⟺   Margin = 1 / (n + 1)  (on Sales)!   (e.g., 25% = 1/4 Mark-Up ⟺ 20% = 1/5 Margin!)', notes: 'Always verify denominator carefully: Mark-Up divides by COST; Margin divides by SALES!' },
    ],
    sections: [
      {
        heading: 'Constructing the Trading Account Step-by-Step',
        paragraphs: [
          'Every Trading Account runs strictly **“for the year ended [Date]”** (because profit measures flow across 12 months, unlike Balance Sheets!). Start at the top with **Sales** less **Returns Inwards** = **Net Sales (Turnover)**. Next assemble **Cost of Goods Sold**: start with **Opening Inventory** (leftover stock from last year), add **Purchases** less **Returns Outwards**, add **Carriage Inwards** (shipping/customs duty paid bringing stock home!) = **Cost of Goods Available for Sale**, then **SUBTRACT Closing Inventory** (counted Dec 31 and valued at *Lower of Cost and Net Realisable Value*!).',
          'Subtract COGS from Net Sales: positive difference = **Gross Profit** (transferred straight down as top line of the **Profit & Loss Account**!). Keep **Carriage Outwards, Wages/Salaries, and Rent** firmly OUT of the Trading Account—they belong in Profit & Loss next!',
        ],
      },
      {
        heading: 'Valuing Inventory Safely & Converting Mark-Up / Margin',
        paragraphs: [
          'Under the **Prudence (Conservatism) Concept**, Closing Inventory is ALWAYS valued at the **Lower of Cost or Net Realisable Value (NRV = Selling price minus completion/selling costs)**: if flood-damaged shoes cost ₦10,000 yet will only fetch ₦6,000 clear, value them at **₦6,000** rather than boasting paper profits on ruined stock!',
          'Retailers also check pricing health via **Gross Profit Margin** (`GP ÷ Net Sales × 100%`) vs **Mark-Up** (`GP ÷ COGS × 100%`). Notice the sleek relationship: if Cost = ₦100 and Profit = ₦25 (Selling = ₦125), Mark-Up = **25/100 = 25% (1/4)** whereas Margin = **25/125 = 20% (1/5)**!',
        ],
      },
    ],
    typesList: [
      { name: 'Vertical Trading Statement Format', description: 'Modern readable top-to-bottom column style (Turnover → Less COGS → Gross Profit).', example: 'Clean universal WAEC/ICAN presentation format.' },
      { name: 'Horizontal T-Account Trading Format', description: 'Traditional Debit side (Opening Stock + Net Purchases + Carriage In + Gross Profit c/d) vs Credit side (Net Sales + Closing Stock).', example: 'Shows visually why Closing Stock sits on Credit side!' },
      { name: 'Prudence Inventory Valuation (LCNRV)', description: 'Lower of original Cost and Net Realisable Value—recognizes stock losses immediately, never unrealized profits.', example: 'Obsolete fashion garments marked down immediately.' },
    ],
    characteristics: [
      'Carriage Inwards increases Cost of Purchases inside the Trading Account; Carriage Outwards is an operating selling expense in P&L.',
      'Opening Stock adds to Cost of Goods Available; Closing Stock subtracts from Cost of Goods Available (and becomes Current Asset on Balance Sheet!).',
      'Owner drawings of goods at cost deduct from Purchases (lowering COGS) BEFORE closing Trading Account!',
      'Rate of Inventory Turnover = `COGS ÷ Average Stock`, measuring how many times shelves clear per year.',
    ],
    advantages: [
      'Separates pure buying/pricing profit (**Gross Profit**) cleanly from administrative overhead control.',
      'Exposes supplier price creep or pilferage swiftly whenever Gross Profit Margin drops unexpectedly.',
      'Lower-of-Cost-or-NRV prevents overstating profit using unsellable spoiled inventory.',
    ],
    disadvantages: [
      'Miscounting Closing Inventory by ₦50,000 automatically misstates Gross Profit AND Net Profit by ₦50,000!',
      'Omitting Return Outwards or adding Closing Stock instead of subtracting ruins COGS completely.',
      'Confusing Mark-Up (on Cost) with Margin (on Sales) leads shopkeepers to under-price stock fatally.',
    ],
    table: {
      title: 'Step-by-Step Vertical Trading Account Walkthrough (₦)',
      headers: ['Line Item', 'Workings (₦)', 'Main Column (₦)'],
      rows: [
        ['Sales', '', '1,500,000'],
        ['Less: Returns Inwards', '', '(40,000)'],
        ['Net Sales (Turnover)', '', '1,460,000'],
        ['Opening Inventory', '120,000', ''],
        ['Add: Purchases (₦920k) − Returns Out (₦20k) + Carriage In (₦30k)', '930,000', ''],
        ['Cost of Goods Available for Sale', '1,050,000', ''],
        ['Less: Closing Inventory', '(150,000)', ''],
        ['Cost of Goods Sold (COGS)', '', '(900,000)'],
        ['GROSS PROFIT (c/d to P&L)', '', '560,000'],
      ],
    },
    diagram: {
      title: 'Trading Account Margin vs. Mark-Up Bridge',
      ascii:
        '  [Net Sales ₦1,460k]  −  [COGS ₦900k]  =  [GROSS PROFIT ₦560k]\n' +
        '       │                      │\n' +
        '  Margin = GP ÷ Sales    Mark-Up = GP ÷ COGS\n' +
        '         = 38.4%               = 62.2%',
      description: 'Clean formula bridge linking Net Sales, COGS, Gross Profit, Margin, and Mark-Up on one page.',
    },
    workedExamples: [
      {
        problem: 'From the following annual records of **Kano Agro Stores**, prepare the Trading Account section and compute Gross Profit:\n• Sales ₦2,400,000 · Returns Inwards ₦60,000\n• Opening Stock ₦250,000 · Closing Stock ₦310,000\n• Purchases ₦1,620,000 · Returns Outwards ₦40,000\n• Carriage Inwards ₦50,000 · Carriage Outwards ₦35,000.',
        steps: [
          'EXCLUDE Carriage Outwards (₦35,000)—it is a selling expense in P&L, NOT Trading Account!',
          'Net Sales = 2,400,000 − 60,000 = ₦2,340,000.',
          'Net Purchases + Carriage In = (1,620,000 − 40,000) + 50,000 = ₦1,630,000.',
          'Goods Available = 250,000 + 1,630,000 = ₦1,880,000.',
          'Less Closing Stock ₦310,000 → COGS = 1,880,000 − 310,000 = ₦1,570,000.',
          'Gross Profit = 2,340,000 − 1,570,000 = **₦770,000**.',
        ],
        answer: 'Net Sales = ₦2,340,000; COGS = ₦1,570,000; **Gross Profit = ₦770,000** (Carriage Outwards excluded to P&L).',
      },
      {
        problem: 'A shop uses a uniform **25% Mark-Up on Cost** across all items. Sales for the year total ₦1,000,000. Compute Gross Profit and COGS quickly using the fraction rule!',
        steps: [
          '25% Mark-Up = 1/4 on Cost  ⇒  Convert straight to Margin on Sales = 1 / (4 + 1) = **1/5 (20%) on Sales**!',
          'Gross Profit = 20% × ₦1,000,000 = ₦200,000.',
          'Check COGS = 1,000,000 − 200,000 = ₦800,000 (and indeed 25% × 800,000 = ₦200,000 ✓!).',
        ],
        answer: 'Gross Profit = ₦200,000; COGS = ₦800,000.',
      },
    ],
    keyPoints: [
      'Trading Account measures pure Gross Profit (`Net Sales − COGS`) before general operating expenses.',
      'COGS = Opening Stock + (Purchases − Returns Outwards + Carriage Inwards) − Closing Stock.',
      'Carriage Inwards belongs in Trading Account; Carriage Outwards belongs in Profit & Loss Account.',
      'Closing Inventory is valued at the Lower of Cost and Net Realisable Value (Prudence Concept).',
      'Convert Mark-Up (1/n) cleanly to Margin (1/(n+1)) so you never divide by the wrong denominator.',
    ],
    topicSummary: 'The Trading Account isolates Net Sales, Net Purchases plus Carriage Inwards, and Closing Stock deductions to reveal Gross Profit—pairing cleanly with Margin, Mark-Up, and prudent stock valuation.',
    practiceQuestions: [
      { question: 'Write the exact mathematical formula for Cost of Goods Sold (COGS).', answer: 'COGS = Opening Inventory + Purchases − Returns Outwards + Carriage Inwards − Closing Inventory.', explanation: 'Isolates cost of units actually delivered to customers.' },
      { question: 'Why does Carriage Inwards enter the Trading Account while Carriage Outwards enters Profit & Loss?', answer: 'Carriage Inwards is part of acquiring inventory onto shelves (cost of purchases); Carriage Outwards is an operating selling/distribution expense after purchase.', explanation: 'Separates gross trading margin from delivery expenses.' },
      { question: 'A bag of rice cost ₦65,000, got damp, and can now sell net for only ₦52,000. At what value should it enter Closing Inventory?', answer: '₦52,000 (Lower of Cost ₦65k and Net Realisable Value ₦52k).', explanation: 'Prudence Concept avoids overstating closing stock asset.' },
      { question: 'Convert a 33⅓% (1/3) Mark-Up on Cost directly into Gross Profit Margin on Sales.', answer: '25% (1/4) Margin on Sales (1 / (3 + 1) = 1/4).', explanation: 'If Cost = 3 and Profit = 1, Sales = 4, so Profit/Sales = 1/4.' },
      { question: 'Compute Gross Profit if Net Sales = ₦800k, Opening Stock = ₦100k, Net Purchases = ₦500k, Closing Stock = ₦140k.', answer: '₦340,000 (COGS = 100 + 500 − 140 = 460k; GP = 800 − 460 = 340k).', explanation: 'Exact subtraction of unsold stock.' },
      { question: 'What happens to reported Gross Profit if Closing Inventory is accidentally overstated by ₦20,000?', answer: 'COGS is understated by ₦20,000, causing Gross Profit (and Net Profit!) to be OVERSTATED by ₦20,000.', explanation: 'Closing Stock moves profit upward one-for-one.' },
    ],
  },
  {
    id: 'sss-book-keeping-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'Second Term',
    order: 16,
    title: 'Profit & Loss Account & Net Profit',
    summary: 'Complete Income Statement Assembly: Adding Non-Trading Income (Discount Received, Rent Received) to Gross Profit, Deducting Operating Expenses, Net Profit & Balance Sheet Equity Transfer.',
    readMinutes: 17,
    notes: [],
    introduction:
      'High Gross Profit alone never buys a new house! Plenty of flashy shops brag of massive 40% sales margins—only to get crushed at December by soaring generator fuel, staff payroll, store rent, and bank interest! The **Profit & Loss (P&L) Account** takes **Gross Profit** from the Trading Account, adds extra non-trading **Incomes**, subtracts every **Operating Expense**, and delivers the ultimate verdict: true **Net Profit** (or **Net Loss**)!',
    definitions: [
      { term: 'Profit & Loss Account (P&L)', meaning: 'Second section of the Income Statement starting with Gross Profit b/d, adding ancillary incomes, and deducting selling, administrative, and financial expenses to reveal **Net Profit**.' },
      { term: 'Other Income (Non-Trading Revenue)', meaning: 'Ancillary revenues earned outside core stock sales—Discount Received, Rent Sublet Received, Commission Earned, Bank Deposit Interest.' },
      { term: 'Operating Expenses', meaning: 'Recurring overheads required to run operations—Wages & Salaries, Rent & Rates, Electricity, Insurance, Carriage Outwards, Advertising, Bad Debts, Depreciation.' },
      { term: 'Net Profit (Bottom Line)', meaning: 'True final earnings remaining after ALL operating costs are deducted (`Gross Profit + Other Income − Total Expenses`); increases Owner’s Capital on the Balance Sheet!' },
      { term: 'Capital vs. Revenue Expenditure', meaning: 'Capital Expenditure buys/improves long-term Fixed Assets (>1 yr → Balance Sheet!); Revenue Expenditure covers day-to-day running/repairs (≤1 yr → Profit & Loss Expense!).' },
    ],
    formulas: [
      { label: 'Profit & Loss Core Equation', expression: 'Net Profit  =  Gross Profit  +  Other Incomes (e.g., Disc. Received)  −  All Operating Expenses', notes: 'Wait: Drawings NEVER enter P&L! Drawings are personal capital withdrawals deducted ONLY on the Balance Sheet Capital section!' },
      { label: 'Net Profit → Balance Sheet Link', expression: 'Closing Capital (Balance Sheet)  =  Opening Capital  +  Net Profit (or − Net Loss)  −  Drawings', notes: 'Net Profit flows straight from P&L bottom line into Balance Sheet equity—locking all three reports together!' },
    ],
    sections: [
      {
        heading: 'Assembling the Combined Trading & Profit & Loss Account Cleanly',
        paragraphs: [
          'Modern accounting combines Trading and P&L seamlessly into one unified **Statement of Profit or Loss (Trading & Profit & Loss Account) for the Year Ended [Date]**. Directly below **Gross Profit b/d**, add **Other Operating Incomes** (`Discount Received`, `Commission Received`, `Rent Sublet Received`, `Decrease in Bad Debt Provision`). Next list and total every **Expense**: `Salaries & Wages`, `Rent & Rates`, `Carriage Outwards`, `Discount Allowed`, `Insurance`, `Telephone & Internet`, `Repairs & Maintenance`, `Bank Interest`, `Bad Debts`, and `Depreciation`!',
          'Subtract Total Expenses from Total Gross Income: if positive → **Net Profit** (carried onto Owner’s Capital!); if negative → **Net Loss** (subtracted from Owner’s Capital!).',
        ],
      },
      {
        heading: 'Four Classic Expense Classification Traps to Guard Against',
        paragraphs: [
          'Exams and audits test four sharp boundary traps continuously: **1. Carriage Inwards vs Outwards** (Inwards = Trading COGS; Outwards = P&L Expense); **2. Discount Allowed vs Received** (Allowed = P&L Expense; Received = Add Other Income); **3. Owner’s Drawings** (NEVER an Expense in P&L—deduct ONLY after Net Profit inside Capital on Balance Sheet!); and **4. Capital vs Revenue Expenditure** (buying a brand-new ₦2m cold-room freezer goes onto Balance Sheet Fixed Assets, whereas paying ₦30k to fix its thermostat goes into P&L Repairs!).',
        ],
      },
    ],
    typesList: [
      { name: 'Selling & Distribution Overheads', description: 'Costs directly linked to delivering/promoting sales: Carriage Outwards, Sales Commissions, Advertising, Van Fuel.', example: '₦45,000 radio ad + ₦35,000 Carriage Outwards.' },
      { name: 'Administrative & Establishment Costs', description: 'Office & shop running costs: Rent, Salaries, Lighting, Stationery, Audit Fees, Insurance.', example: '₦300,000 shop rent + ₦480,000 clerk wages.' },
      { name: 'Financial & Non-Cash Charges', description: 'Loan interest, Bank Charges, Discount Allowed, Bad Debts, Asset Depreciation.', example: '₦20,000 irrecoverable customer debt + ₦100,000 van depreciation.' },
    ],
    characteristics: [
      'Both Net Profit and Gross Profit ratios (`Net Profit ÷ Net Sales × 100%`) measure overhead efficiency!',
      'Wages & Salaries always go in P&L—unless labelled specifically “Factory Manufacturing Direct Wages” in factory accounts.',
      'Owner drawings of cash or goods NEVER reduce Net Profit inside the P&L.',
      'Income Statement covers a TIME SPAN (“for the year ended 31 Dec”), whereas Balance Sheet covers ONE POINT (“as at 31 Dec”).',
    ],
    advantages: [
      'Exposes silent profit-eating overheads like excessive diesel or runaway discounts immediately.',
      'Measures true return on owner equity before deciding business expansion or tax liability.',
      'Clean comparison between Gross Profit % and Net Profit % diagnoses pricing vs cost problems accurately.',
    ],
    disadvantages: [
      'Treating a ₦500k fixed asset machine as an Expense destroys current year Net Profit unfairly (**Error of Principle**).',
      'Counting owner personal salaries/drawings as P&L business expense hides true enterprise return.',
      'Ignoring non-cash Depreciation exaggerates true sustainable Net Profit falsely.',
    ],
    table: {
      title: 'Sorting Accounts: Trading vs. P&L vs. Balance Sheet',
      headers: ['Account Item', 'Destination Statement', 'Exact Role (Add / Deduct)'],
      rows: [
        ['Carriage Inwards', 'Trading Account', 'Added to Net Purchases inside COGS'],
        ['Carriage Outwards', 'Profit & Loss', 'Operating Expense deducted from Gross Profit'],
        ['Discount Received', 'Profit & Loss', 'Added as Other Income to Gross Profit'],
        ['Discount Allowed', 'Profit & Loss', 'Operating Expense deducted in P&L'],
        ['Owner Drawings', 'Balance Sheet ONLY!', 'Deducted from (Opening Capital + Net Profit)'],
        ['Closing Inventory', 'Trading A/c AND Balance Sheet', 'Subtracted from COGS AND listed as Current Asset!'],
      ],
    },
    diagram: {
      title: 'Income Statement Waterfall to Net Worth',
      ascii:
        '  Net Sales ──(− COGS)──▶ GROSS PROFIT ──(+ Other Income)──(− Expenses)──▶ NET PROFIT!\n' +
        '                                                                                │\n' +
        '                                                                                ▼\n' +
        '                            BALANCE SHEET: Opening Capital + Net Profit − Drawings = Closing Capital!',
      description: 'Unified financial pipeline connecting Gross Profit through Operating Expenses down to Net Profit and final Balance Sheet equity.',
    },
    workedExamples: [
      {
        problem: 'Continuing **Kano Agro Stores** (Gross Profit b/d = **₦770,000**), assemble the **Profit & Loss section** and Balance Sheet Capital update:\n• Discount Received ₦25,000 · Rent Income ₦40,000\n• Carriage Outwards ₦35,000 · Salaries & Wages ₦280,000\n• Shop Rent ₦120,000 · Discount Allowed ₦15,000 · Electricity ₦45,000 · Bad Debts ₦20,000\n• Opening Capital ₦1,200,000 · Owner Drawings ₦90,000.',
        steps: [
          'Gross Income = Gross Profit 770,000 + Discount Received 25,000 + Rent Income 40,000 = ₦835,000.',
          'Total Expenses = Carriage Outwards 35,000 + Salaries 280,000 + Shop Rent 120,000 + Disc. Allowed 15,000 + Electricity 45,000 + Bad Debts 20,000 = ₦515,000.',
          'Net Profit = 835,000 − 515,000 = **₦320,000** (note: Drawings ₦90k stays OUT of P&L!).',
          'Balance Sheet Closing Capital = 1,200,000 + 320,000 − 90,000 = **₦1,430,000**.',
        ],
        answer: '**Net Profit = ₦320,000**; Closing Balance Sheet Capital = **₦1,430,000**.',
      },
      {
        problem: 'A café reports huge Gross Profit of ₦900,000 (45% Margin on ₦2,000,000 Sales) yet Net Profit plunges to just ₦40,000 (2%!). Diagnose what happened.',
        steps: [
          'Gross Margin (45%) shows stock markup and supplier buying prices are super healthy!',
          'The 43-percentage-point collapse (`₦900k → ₦40k`) happened inside **P&L Operating Expenses (₦860k)**—oversized rent, excess payroll, generator fuel waste, or heavy bad debts!',
        ],
        answer: 'Buying/pricing margin is healthy (45%), so problem lies strictly in excessive P&L operating overheads (₦860k)—audit rent, payroll, diesel, and wastage.',
      },
    ],
    keyPoints: [
      'Profit & Loss starts with Gross Profit, adds Other Income (Discount Received, Rent Received), and deducts Operating Expenses to find Net Profit.',
      'Exclude Owner Drawings completely from P&L expenses—deduct them strictly on the Balance Sheet Capital section.',
      'Keep Capital Expenditure (buying/upgrading long-life Fixed Assets) on the Balance Sheet rather than distorting annual P&L expenses.',
      'Comparing Gross Profit Margin against Net Profit Margin pinpoints whether trouble sits in stock buying/pricing OR overhead waste.',
      'Net Profit increases Owner Equity (`Closing Capital = Opening + Net Profit − Drawings`).',
    ],
    topicSummary: 'The Profit & Loss Account combines Gross Profit with ancillary incomes and strips away operating overheads—delivering the definitive Net Profit that flows straight into Owner’s Capital on the Balance Sheet.',
    practiceQuestions: [
      { question: 'Write the exact formula connecting Gross Profit, Other Income, Expenses, and Net Profit.', answer: 'Net Profit = Gross Profit + Other Incomes − Total Operating Expenses.', explanation: 'Isolates bottom-line owner earnings.' },
      { question: 'Give three examples of Non-Trading Income added beneath Gross Profit in the P&L.', answer: 'Discount Received, Rent Received from subletting, and Commission Earned (or Decrease in Provision for Doubtful Debts).', explanation: 'Incomes outside regular stock sales.' },
      { question: 'Why MUST Owner Drawings never be deducted as an Expense inside the Profit & Loss Account?', answer: 'Drawings are private returns of equity to the proprietor—not business operational costs; deducting them would artificially shrink true Net Profit.', explanation: 'Deduct strictly inside Balance Sheet Capital.' },
      { question: 'Distinguish Capital Expenditure from Revenue Expenditure with one shop example each.', answer: 'Capital Expenditure acquires/upgrades long-term Assets >1 year (e.g., buying a delivery van → Balance Sheet); Revenue Expenditure covers daily running/repairs ≤1 year (e.g., van petrol/oil service → P&L).', explanation: 'Separating both keeps annual profits fair.' },
      { question: 'If Gross Profit = ₦640k, Discount Received = ₦18k, Expenses = ₦490k, and Drawings = ₦60k, find Net Profit.', answer: '₦168,000 (640k + 18k − 490k; Drawings ignored in P&L!).', explanation: 'Net Profit ignores Drawings.' },
      { question: 'What exact change occurs to Balance Sheet Closing Capital if a firm suffers a Net Loss of ₦45,000?', answer: 'Net Loss SUBTRACTS ₦45,000 from Opening Capital (alongside any Drawings).', explanation: 'Losses erode owner net worth.' },
    ],
  },
];
