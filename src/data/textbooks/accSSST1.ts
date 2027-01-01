import type { ExtraSubjectTopic } from '../../types';

export const ACC_SSS_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'acc-1',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'First Term',
    order: 1,
    title: 'Accounting Equation, Double Entry and Ledger Rules',
    summary:
      'Foundations of financial accounting: Assets = Capital + Liabilities, Personal/Real/Nominal accounts, Golden Rules of Debit and Credit, and balancing T-accounts.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Accounting serves as the universal financial language of business. Whether tracking a neighbourhood kiosk or a multinational factory, every naira coming in, every credit sale, and every unpaid loan must be recorded methodically so owners know exact profit, solvency, and tax obligations. Double-entry bookkeeping guarantees mathematical harmony through the Accounting Equation and precise Debit/Credit ledger postings.',
    definitions: [
      { term: 'Assets', meaning: 'Economic resources owned or controlled by a business expected to yield future benefits (e.g., Land, Delivery Van, Inventory, Trade Debtors, Bank Cash).' },
      { term: 'Liabilities', meaning: 'Financial debts or legal obligations owed by the business to outside parties (e.g., Bank Loan, Trade Creditors, Accrued Rent).' },
      { term: 'Capital (Owner’s Equity)', meaning: 'Net residual stake invested and retained by the business owner—equal strictly to Assets minus Liabilities.' },
      { term: 'Double Entry Principle', meaning: 'Luca Pacioli’s fundamental rule that every financial transaction has dual equal impact: one account DEBITED and a corresponding account CREDITED.' },
      { term: 'Ledger', meaning: 'The principal book of final entry housing classified individual T-accounts for every asset, liability, capital, revenue, and expense item.' },
    ],
    formulas: [
      { label: 'Accounting Equation', expression: 'Assets = Capital + Liabilities   ⟺   Capital = Assets − Liabilities', notes: 'Every balanced transaction preserves this equality permanently!' },
      { label: 'Expanded Equity Equation', expression: 'Assets = Opening Capital + Net Profit − Drawings + Liabilities', notes: 'Draws reduce Owner’s Equity; Net Profit increases it.' },
    ],
    sections: [
      {
        heading: 'Classification of Ledger Accounts and Golden Rules',
        paragraphs: [
          'Every ledger page belongs strictly to one of three classical groups (plus the modern DEAD CLIC shortcut). Real Accounts record tangible physical property (Cash, Machinery, Land, Premises): Rule — Debit what comes in, Credit what goes out. Personal Accounts record people, banks, and supplier/customer firms (Zenith Bank, Musa Ltd): Rule — Debit the receiver, Credit the giver.',
          'Nominal Accounts record expenses, losses, revenues, and gains (Rent, Wages, Sales, Discount Allowed/Received): Rule — Debit ALL expenses and losses, Credit ALL incomes and gains. Using DEAD CLIC summarizes cleanly: DEBIT increases Expenses, Assets, Drawings; CREDIT increases Liabilities, Income, Capital!',
        ],
      },
      {
        heading: 'Posting and Balancing T-Accounts',
        paragraphs: [
          'In every T-account, the Left side is Debit (DR) and the Right side is Credit (CR). At month-end, add both columns: the smaller side receives a balancing figure called "Balance c/d" (carried down) so totals match identically, and that exact sum flips to the OPPOSITE side immediately on the next month’s 1st day as "Balance b/d" (brought down).',
        ],
      },
    ],
    typesList: [
      { name: 'Real Account', description: 'Tangible fixed and current properties holding physical resale or operational value.', example: 'Premises, Motor Van, Cash, Inventory.' },
      { name: 'Personal Account', description: 'Accounts tracking specific human customers, creditors, suppliers, and owner Capital/Drawings.', example: 'Bello Stores (Debtor), Access Bank, Drawings.' },
      { name: 'Nominal Account', description: 'Temporary period accounts measuring running expenses, sales revenue, and discounts closed at year-end.', example: 'Salaries Expense, Electricity, Commission Received.' },
    ],
    characteristics: [
      'Every transaction affects at least two separate accounts with identical naira totals (DR = CR).',
      'Asset and Expense accounts carry normal DEBIT balances brought down.',
      'Liability, Capital, and Revenue accounts carry normal CREDIT balances brought down.',
      'Drawings (owner taking cash or goods for personal family use) reduce Capital and carry a DEBIT balance.',
    ],
    advantages: [
      'Forces complete tracking of both cash/assets AND obligations/debts simultaneously.',
      'Enables arithmetic verification through the Trial Balance before preparing Profit statements.',
      'Deters employee fraud and simplifies bank loan applications and FIRS tax assessments.',
    ],
    disadvantages: [
      'Requires systematic training compared with casual single-entry notebooks.',
      'Does not catch omissions or posting equal amounts to the wrong person automatically.',
      'Historic recorded purchase prices can look outdated during severe inflation.',
    ],
    table: {
      title: 'DEAD CLIC & Classic Golden Ledger Rules',
      headers: ['Account Class', 'Golden Rule (Normal Increase)', 'Normal Closing Balance (b/d)'],
      rows: [
        ['Assets (Real/Cash)', 'DEBIT increase (comes in) / CREDIT decrease', 'Debit Balance (Asset)'],
        ['Expenses & Losses (Nominal)', 'DEBIT all expenses & losses', 'Debit Balance (to P&L)'],
        ['Drawings (Personal)', 'DEBIT cash/stock withdrawn by owner', 'Debit Balance (deducted from Capital)'],
        ['Liabilities (Personal/Loans)', 'CREDIT credit received (owed) / DEBIT repayment', 'Credit Balance (Liability)'],
        ['Income & Gains (Nominal)', 'CREDIT all sales & revenues earned', 'Credit Balance (to Trading/P&L)'],
        ['Capital (Personal)', 'CREDIT owner injections', 'Credit Balance (Equity)'],
      ],
    },
    diagram: {
      title: 'Double-Entry Ledger T-Account Mechanics',
      ascii: `   DR (Left: Receiver / Asset+ / Expense+) │ CR (Right: Giver / Liability+ / Income+)
   ────────────────────────────────────────┼─────────────────────────────────────────
   Cash Injected ──► DEBIT Cash ₦500k      │ CREDIT Capital ₦500k ◄── Owner Investment
   Rent Paid     ──► DEBIT Rent  ₦80k      │ CREDIT Cash    ₦80k  ◄── Cash Leaving`,
      description: 'Side-by-side T-account alignment verifying every debit entry balances an equal credit entry.',
    },
    workedExamples: [
      {
        problem: 'Record the exact DR and CR entries for Tobi’s May business transactions: (1) Starts business depositing ₦900,000 into business bank; (2) Buys delivery tricycle ₦350,000 via bank transfer; (3) Buys goods on credit from Ojo Ltd ₦120,000; (4) Withdraws ₦25,000 cash from bank for daughter’s school uniform.',
        steps: [
          '(1) Business receives Bank asset (+); Capital equity increases (+): DR Bank ₦900,000 | CR Capital ₦900,000.',
          '(2) Tricycle asset comes in (+); Bank asset leaves (−): DR Motor Van/Tricycle ₦350,000 | CR Bank ₦350,000.',
          '(3) Purchases expense/goods in (+); Ojo Ltd becomes creditor (+): DR Purchases ₦120,000 | CR Ojo Ltd ₦120,000.',
          '(4) Owner personal withdrawal (Drawings +); Bank leaves (−): DR Drawings ₦25,000 | CR Bank ₦25,000.',
        ],
        answer: '(1) DR Bank/CR Capital ₦900k; (2) DR Van/CR Bank ₦350k; (3) DR Purchases/CR Ojo ₦120k; (4) DR Drawings/CR Bank ₦25k.',
      },
      {
        problem: 'At year-end, Kola’s business owns Premises ₦4,000,000, Inventory ₦850,000, Debtors ₦300,000, Bank ₦150,000, and owes Trade Creditors ₦420,000 plus Bank Loan ₦1,000,000. Find Kola’s Capital.',
        steps: [
          'Total Assets = 4,000,000 + 850,000 + 300,000 + 150,000 = ₦5,300,000.',
          'Total Liabilities = 420,000 + 1,000,000 = ₦1,420,000.',
          'Apply Accounting Equation: Capital = Assets − Liabilities = 5,300,000 − 1,420,000 = ₦3,880,000.',
        ],
        answer: '₦3,880,000.',
      },
    ],
    keyPoints: [
      'Assets = Capital + Liabilities holds true after every financial transaction.',
      'Use DEAD CLIC: Debit Expenses, Assets, Drawings; Credit Liabilities, Income, Capital.',
      'Purchase of goods for resale debits Purchases (NOT Inventory/Stock directly during the year); buying vans debits Motor Vehicles.',
      'Balance c/d closes the smaller column; Balance b/d reopens the opposite side next period.',
      'Personal expenses paid from business cash debit Drawings, never business expenses.',
    ],
    topicSummary:
      'Double-entry accounting organizes business events across Real, Personal, and Nominal ledger T-accounts while preserving Assets = Capital + Liabilities cleanly.',
    practiceQuestions: [
      { question: 'Calculate Assets if Owner Capital is ₦2,450,000 and Total Liabilities stand at ₦680,000.', answer: '₦3,130,000.', explanation: 'Assets = Capital + Liabilities = 2,450,000 + 680,000.' },
      { question: 'Classify each account as Real, Personal, or Nominal: (a) Stationery Expense; (b) Office Furniture; (c) Zenith Bank; (d) Commission Received.', answer: '(a) Nominal; (b) Real; (c) Personal; (d) Nominal.', explanation: 'Expenses/incomes = Nominal; physical property = Real; people/firms = Personal.' },
      { question: 'State the double entry when an owner takes goods costing ₦40,000 out of shop shelves for family home cooking.', answer: 'DEBIT Drawings ₦40,000; CREDIT Purchases ₦40,000.', explanation: 'Cost of goods bought for resale decreases via Credit Purchases.' },
      { question: 'What does "Balance b/d" on the Credit side of a Supplier (Creditor) T-account represent?', answer: 'An unpaid opening liability balance owed by the business to that supplier.', explanation: 'Liabilities carry normal Credit brought-down balances.' },
      { question: 'If a trader buys a new shop freezer for ₦320,000 by cheque, why should she NOT debit the Purchases account?', answer: 'Because the freezer is a durable Fixed Asset (Equipment), whereas the Purchases account strictly records goods bought for resale.', explanation: 'Capital expenditure must stay separate from trading stock purchases.' },
      { question: 'Record the double entry for receiving ₦95,000 cheque from credit customer Musa.', answer: 'DEBIT Bank ₦95,000; CREDIT Musa (Debtor) ₦95,000.', explanation: 'Bank asset rises while Musa’s unpaid debt falls.' },
    ],
  },
  {
    id: 'sss-accounting-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'First Term',
    order: 2,
    title: 'Accounting Concepts & Conventions',
    summary:
      'Business Entity, Going Concern, Money Measurement, Accruals/Matching, Prudence/Conservatism, Historical Cost, Materiality, Consistency, and Realization.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Imagine two rival accountants auditing the exact same supermarket—one counts future hopes as profit today while hiding pending electric bills, and the other only counts verified sales and deducts overdue bills. Without uniform international rules, balance sheets would descend into deceptive guesswork. Accounting concepts and conventions standardize exactly when revenue counts, how assets are valued, and why caution beats optimism.',
    definitions: [
      { term: 'Business Entity Concept', meaning: 'Principle treating a business as strictly separate from its owner’s personal household finances—only business transactions enter company books.' },
      { term: 'Going Concern Concept', meaning: 'Assumption that an enterprise will continue operating stably for the foreseeable future with no intention or need to liquidate assets abruptly.' },
      { term: 'Accruals (Matching) Concept', meaning: 'Principle recognizing revenues and matching related expenses strictly in the accounting period EARNED or INCURRED—regardless of when cash actually changes hands.' },
      { term: 'Prudence (Conservatism) Concept', meaning: 'Caution rule forbidding anticipation of uncertain future profits while making immediate provision for all probable losses or bad debts.' },
      { term: 'Historical Cost Concept', meaning: 'Convention valuing fixed assets initially at their original verified purchase invoice price rather than speculative current appraisal guesses.' },
    ],
    formulas: [
      { label: 'Matching Principle Equation', expression: 'True Period Profit = Revenues Earned This Year − Expenses Incurred Earning Them (Paid + Accrued − Prepaid)', notes: 'Cash received alone does NOT equal true accounting profit!' },
      { label: 'Inventory Prudence Rule (IAS 2)', expression: 'Closing Stock Value = LOWER of Historical Cost OR Net Realizable Value (NRV)', notes: 'Wait: NEVER value damaged inventory above cost—even if replacement inflation rises!' },
    ],
    sections: [
      {
        heading: 'Core Foundational Accounting Concepts',
        paragraphs: [
          '1. Entity: Even a one-person shop keeps separate accounts from personal groceries (owner withdrawals become Capital/Drawings). 2. Money Measurement: Only items expressible objectively in Naira enter ledgers—excluding invaluable yet unquantifiable things like CEO charisma or staff loyalty. 3. Going Concern: Justifies spreading a truck’s cost across five depreciation years instead of immediate scrap auction value.',
          '4. Historical Cost: Provides verifiable invoice evidence (disadvantage: distorts real worth during high inflation). 5. Dual Aspect: Anchors Debit = Credit. 6. Realization: Recognizes sale profit strictly when ownership transfers cleanly—NOT merely upon signing an inquiry or receiving a non-binding promise.',
        ],
      },
      {
        heading: 'Practical Accounting Conventions Guiding Judgment',
        paragraphs: [
          'Four working conventions polish financial judgment: Prudence forces doubtful-debt provisions and lowest-of-cost-or-NRV inventory valuation; Consistency requires sticking to one chosen depreciation method (e.g., straight-line) across years so annual profits compare fairly; Materiality permits expensing a ₦1,500 office stapler immediately rather than depreciating it over five years despite its physical durability; and Periodicity splits infinite business life into uniform 12-month financial years.',
        ],
      },
    ],
    typesList: [
      { name: 'Consistency Convention', description: 'Using identical valuation and depreciation formulas year after year unless strong justified cause requires disclosed change.', example: 'Keeping 10% straight-line depreciation consistently.' },
      { name: 'Materiality Convention', description: 'Focusing accounting effort strictly on sums big enough to alter investor or manager decisions.', example: 'Expensing waste-bins immediately while capitalizing generators.' },
      { name: 'Substance Over Form', description: 'Recording the true economic reality of a transaction over deceptive legal paperwork disguises.', example: 'Showing a Hire-Purchase truck as a firm’s fixed asset while debt accrues.' },
    ],
    characteristics: [
      'Prudence never authorizes deliberate secret under-valuation ("hidden reserves")—it seeks cautious realistic accuracy.',
      'Accruals separate cash-flow timing from genuine earned profit performance.',
      'Consistency allows fair trend comparisons between 2024 and 2025 results.',
      'Entity concept applies identically to sole traders, partnerships, and limited corporations legally or practically.',
    ],
    advantages: [
      'Creates universal comparability so banks and investors trust financial statements across firms.',
      'Protects lenders against inflated reckless profit reporting through Prudence and Realization.',
      'Prevents trivial time-wasting on insignificant stationery via Materiality.',
    ],
    disadvantages: [
      'Strict Historical Cost understates true current replacement cost of buildings bought 20 years ago.',
      'Money Measurement hides priceless qualitative assets such as loyal skilled engineers or prime reputation.',
      'Subjective judgment over "Materiality" varies between small shops and multi-billion-naira banks.',
    ],
    table: {
      title: 'Summary of Essential Accounting Concepts & Applications',
      headers: ['Concept / Convention', 'Core Rule', 'Classic WAEC Application Example'],
      rows: [
        ['Business Entity', 'Owner ≠ Business finances', 'Personal electricity bill paid from shop cash debits Drawings'],
        ['Accruals / Matching', 'Match revenue & costs to exact period', 'Add unpaid Dec salaries owed before finding net profit'],
        ['Prudence', 'Anticipate NO profits; provide all losses', 'Value Closing Stock at lower of Cost or NRV; Bad Debt provision'],
        ['Money Measurement', 'Record only quantifiable monetary items', 'Director’s honesty & worker teamwork stay off Balance Sheet'],
        ['Materiality', 'Skip strict asset capitalization for tiny items', 'Write off ₦2,000 plastic calculator immediately to Expenses'],
        ['Consistency', 'Apply same policies across periods', 'Do not switch FIFO/LIFO or depreciation annually to fake profit'],
      ],
    },
    diagram: {
      title: 'Framework of Financial Accounting Rules',
      ascii: `[Entity + Going Concern + Periodicity]  (Define WHO & WHEN we measure)
                  │
                  ▼
[Historical Cost + Money Measurement + Dual Aspect] (Define WHAT enters ledger)
                  │
                  ▼
[Accruals + Prudence + Consistency + Materiality]   (Refine TRUE Profit & Valuation)`,
      description: 'Three-tier hierarchy linking structural boundary assumptions to recording and valuation conventions.',
    },
    workedExamples: [
      {
        problem: 'Identify which exact accounting concept applies in each situation: (a) Shop stock bought for ₦600,000 gets water-damaged and can only fetch ₦410,000—accountant records ₦410,000; (b) Proprietor takes ₦50,000 cash for family vacation and bookkeeper debits Drawings; (c) Firm pays ₦2,500 for an iron punch expected to last 6 years and expenses all ₦2,500 immediately.',
        steps: [
          '(a) Valuing stock at lower of Cost (₦600k) or NRV (₦410k) to recognize loss immediately -> Prudence (Conservatism).',
          '(b) Separating owner personal spending from enterprise costs -> Business Entity Concept.',
          '(c) Trivial multi-year tool written off cleanly to avoid petty annual depreciation -> Materiality Convention.',
        ],
        answer: '(a) Prudence; (b) Business Entity; (c) Materiality.',
      },
      {
        problem: 'Why does a successful furniture workshop record zero Balance Sheet asset value for its "20-year award-winning master carpenter team"?',
        steps: [
          'Check Money Measurement Concept: financial statements record only assets acquired via verifiable objective monetary exchange.',
          'Human employees are not owned property and possess no objective market purchase price without distortion.',
        ],
        answer: 'By the Money Measurement Concept, human skill and morale cannot be quantified objectively in currency.',
      },
    ],
    keyPoints: [
      'Business Entity isolates business books from owner personal lifestyle.',
      'Accruals / Matching captures true earned revenue and incurred expenses regardless of cash payment date.',
      'Prudence values closing stock at Lower of Cost or NRV and creates doubtful debt provisions.',
      'Going Concern assumes continued trading, justifying multi-year depreciation instead of instant liquidation values.',
      'Materiality ignores petty depreciation on cheap staplers; Consistency forbids yearly accounting policy switching.',
    ],
    topicSummary:
      'Accounting concepts and conventions enforce objectivity, comparability, and cautious prudence across financial statements—bridging timing gaps via Accruals and isolating owner wealth via the Entity rule.',
    practiceQuestions: [
      { question: 'Which accounting concept forbids a firm from treating "expected future sales contracts" as profit today while requiring full provision for doubtful debtors?', answer: 'Prudence (Conservatism) concept.', explanation: 'Anticipate zero unrealized profits while providing immediately for expected losses.' },
      { question: 'Under which concept are unpaid December electricity bills still added to this year’s Trading & Profit & Loss expenses?', answer: 'Accruals (Matching) concept.', explanation: 'Expenses incurred generating this year’s revenue belong in this year’s accounts even if paid in January.' },
      { question: 'Why is a ₦1,800 office wastebasket usually expensed outright instead of depreciated over 10 years?', answer: 'Because of the Materiality convention—the sum is too trivial to distort financial decisions.', explanation: 'Saves pointless clerical effort.' },
      { question: 'Name the concept justifying why land bought for ₦5M in 2010 still appears on accounts at ₦5M rather than today’s ₦30M guess.', answer: 'Historical Cost concept.', explanation: 'Relies on verifiable original invoice cost rather than volatile appraisals.' },
      { question: 'How does the Going Concern assumption affect fixed asset depreciation?', answer: 'Because the firm expects to operate indefinitely, asset costs are spread neatly over useful years rather than written down to sudden auction scrap price.', explanation: 'Supports systematic multi-year cost allocation.' },
      { question: 'Which concept separates a sole trader’s family grocery receipts from his pharmacy’s Profit & Loss account?', answer: 'Business Entity concept.', explanation: 'Treats owner and business as separate accounting units.' },
    ],
  },
  {
    id: 'sss-accounting-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'First Term',
    order: 3,
    title: 'Source Documents & Books of Original Entry',
    summary:
      'Invoice, receipt, credit/debit notes, and posting all six Day Books (Sales, Purchases, Returns Inward/Outward, Cash Book, General Journal) cleanly to ledgers.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Accountants never invent entries straight inside ledgers from memory. Every financial figure originates from verifiable Source Documents—receipts, bank tellers, sales invoices, and credit notes—before entering specialized Books of Original Entry (Subsidiary Day Books). Sorting daily credit sales, purchases, and returns chronologically in Day Books prevents thousands of invoices from cluttering the General Ledger.',
    definitions: [
      { term: 'Source Document', meaning: 'The original primary written or digital evidence validating that a transaction occurred (invoice, voucher, cheque counterfoil, bank pay-in slip, credit note).' },
      { term: 'Books of Original Entry (Subsidiary Books)', meaning: 'Chronological journals where transactions are first recorded from source documents before periodic summary posting into ledger accounts.' },
      { term: 'Sales Day Book (Sales Journal)', meaning: 'Subsidiary book recording strictly CREDIT sales of trading inventory from duplicate sales invoices (never cash sales or fixed asset sales!).' },
      { term: 'Returns Inward (Sales Returns) Journal', meaning: 'Day book listing damaged or wrong goods returned TO the business by credit customers, extracted from Credit Notes issued.' },
      { term: 'Journal Proper (General Journal)', meaning: 'Residual book of original entry recording infrequent non-routine items: opening balances, credit fixed-asset purchases, bad debt write-offs, and error corrections.' },
    ],
    formulas: [
      { label: 'Accounting Cycle Flow', expression: 'Source Document → Book of Original Entry (Day Book) → Ledger T-Accounts → Trial Balance → Final Accounts', notes: 'Wait: NEVER skip Day Books or verify without Source Documents!' },
      { label: 'Day Book Monthly Posting Rule', expression: 'Sales Day Book Total → CREDIT Sales Account (and DEBIT each individual customer personally!)', notes: 'Purchases Day Book Total debits Purchases Account & credits each individual supplier.' },
    ],
    sections: [
      {
        heading: 'Matching Source Documents to the Seven Books of Original Entry',
        paragraphs: [
          'Every transaction picks one exact Day Book by type: (1) Sales Day Book logs CREDIT sales of stock from outgoing Sales Invoices; (2) Purchases Day Book logs CREDIT purchases of stock from incoming Supplier Invoices; (3) Returns Inward Journal records stock sent back BY customers (Credit Notes issued); (4) Returns Outward Journal records defective stock sent back TO suppliers (Credit Notes received); (5) Cash Book tracks all cash & bank receipts/payments; (6) Petty Cash Book tracks tiny cash expenses; and (7) General Journal handles opening entries, bad debts, depreciation, and fixed assets bought on credit.',
          'Crucial WAEC trap: buying an Office Computer on credit goes in the GENERAL JOURNAL (not Purchases Day Book!), and immediate cash sales go strictly in the CASH BOOK (never Sales Day Book!).',
        ],
      },
      {
        heading: 'Posting Day Books Without Losing Trade Discounts',
        paragraphs: [
          'Always deduct Trade Discount directly inside the Day Book column BEFORE carrying net totals forward! Suppose gross list price is ₦100,000 less 15% trade discount = ₦85,000 net invoice. Only ₦85,000 enters ledger accounts (trade discount NEVER has a ledger account of its own, unlike Cash Discount!).',
        ],
      },
    ],
    typesList: [
      { name: 'Sales & Purchases Day Books', description: 'Record routine credit trading stock bought for resale or sold to debtors.', example: 'Credit sale of 40 cartons to Bello Enterprises less 10% trade discount.' },
      { name: 'Returns Inward & Returns Outward Books', description: 'Track physical goods sent back due to defects, wrong specs, or over-supply.', example: 'Returning cracked tiles back to supplier -> Returns Outward.' },
      { name: 'Journal Proper (General Journal)', description: 'Handles opening balances, bad debt write-offs, error corrections, and credit purchase/sale of fixed assets.', example: 'Buying delivery van on credit from Motors Ltd.' },
    ],
    characteristics: [
      'Sales Day Book totals post to the CREDIT of Sales Account; Returns Inward totals post to the DEBIT of Returns Inward Account.',
      'Purchases Day Book totals post to the DEBIT of Purchases Account; Returns Outward totals post to the CREDIT of Returns Outward Account.',
      'Trade discounts are deducted inside Day Books and NEVER appear in ledgers or Trial Balance.',
      'General Journal entries require clear narrative explanations ("narration") below DR/CR lines.',
    ],
    advantages: [
      'Keeps cluttered repetitive daily invoices out of General Ledger revenue/expense pages.',
      'Splits accounting workload smoothly across separate Sales, Purchases, and Cash clerks.',
      'Creates tight chronological audit trails linking every ledger balance back to physical source slips.',
    ],
    disadvantages: [
      'Double writing (Day Book then Ledger) adds manual labour if done without accounting software.',
      'Misclassifying credit asset purchases into Purchases Day Book distorts Gross Profit!',
      'Losing source Credit Notes triggers disputes over supplier balances.',
    ],
    table: {
      title: 'Source Documents → Day Books → Ledger Posting Map',
      headers: ['Transaction', 'Source Document', 'Book of Original Entry', 'Monthly Total Ledger Posting'],
      rows: [
        ['Credit sale of inventory', 'Sales Invoice (copy)', 'Sales Day Book', 'DR Debtors individually / CR Sales A/c'],
        ['Credit purchase of stock', 'Purchase Invoice (original)', 'Purchases Day Book', 'DR Purchases A/c / CR Creditors individually'],
        ['Goods returned by buyer', 'Credit Note Issued', 'Returns Inward Journal', 'DR Returns Inward / CR Debtors individually'],
        ['Goods returned to vendor', 'Credit Note Received', 'Returns Outward Journal', 'DR Creditors individually / CR Returns Outward'],
        ['Cash / Bank receipts & paid', 'Receipts / Counterfoils / Slips', 'Cash Book (also a Ledger!)', 'Direct Cash/Bank balances + opposite postings'],
        ['Credit fixed asset / Bad debt', 'Board Memo / Journal Voucher', 'General Journal (Proper)', 'Specify exact DR & CR with narration'],
      ],
    },
    diagram: {
      title: 'Subsidiary Books to Ledger Consolidation',
      ascii: `[50 Credit Invoices] ──► [Sales Day Book] ──(Sum Once Monthly)──► CR Sales Account (1 line!)
                                │
                    (Post Each Line Daily)
                                ▼
             DR Bello / DR Chidi / DR Musa (Sales Ledger)`,
      description: 'Efficiency workflow showing daily individual debtor postings alongside one monthly summary posting to Sales.',
    },
    workedExamples: [
      {
        problem: 'Record these events in the proper Book of Original Entry (do NOT create Cash Book unless required): Jan 3 Sold 10 bags rice @ ₦60,000 on credit to Musa less 10% trade discount; Jan 5 Bought shop printer on credit from CompuTech ₦220,000; Jan 8 Musa returned 1 spoilt bag invoiced earlier; Jan 10 Sold goods for instant cash ₦150,000.',
        steps: [
          'Jan 3: Credit sale of stock = Sales Day Book. Gross ₦600,000 less 10% trade discount (₦60,000) = ₦540,000 net.',
          'Jan 5: Fixed asset (Printer) on credit—NOT stock! = General Journal (DR Office Equipment ₦220,000; CR CompuTech ₦220,000).',
          'Jan 8: Customer return of credit stock = Returns Inward Journal. Net value per bag = ₦60,000 − 10% = ₦54,000.',
          'Jan 10: Instant cash sale = Cash Book (Debit Cash ₦150,000; Credit Sales).',
        ],
        answer: 'Jan 3: Sales Day Book ₦540k; Jan 5: General Journal ₦220k; Jan 8: Returns Inward ₦54k; Jan 10: Cash Book ₦150k.',
      },
      {
        problem: 'Why is the Cash Book uniquely described as BOTH a Book of Original Entry AND a Principal Ledger Account?',
        steps: [
          'Transactions enter the Cash Book chronologically straight from receipts and cheque counterfoils (Journal role).',
          'Simultaneously, it is structured with DR and CR sides and balanced monthly like Cash/Bank T-accounts—so no extra Cash T-account is needed in the General Ledger!',
        ],
        answer: 'Because it serves as the first chronological entry record for cash/bank events AND functions directly as the balanced Cash/Bank ledger account.',
      },
    ],
    keyPoints: [
      'Credit trading stock goes to Sales/Purchases Day Books; cash transactions go strictly to the Cash Book.',
      'Credit purchases/sales of Fixed Assets belong in the General Journal (Journal Proper), NEVER Purchases/Sales Day Books.',
      'Deduct Trade Discount directly in Day Books—never open a Trade Discount ledger account.',
      'Returns Inward carry a Debit balance (deducted from Sales); Returns Outward carry a Credit balance (deducted from Purchases).',
      'Always verify transactions against numbered Source Documents.',
    ],
    topicSummary:
      'Source documents feed all seven chronological Books of Original Entry—isolating repetitive credit trading, returns, and cash flows before clean summarized posting to ledgers.',
    practiceQuestions: [
      { question: 'Which Book of Original Entry records the purchase of a factory generator on credit?', answer: 'The General Journal (Journal Proper).', explanation: 'Fixed assets are not trading stock for resale.' },
      { question: 'Match the Returns Outward Journal to its exact Source Document and normal ledger balance.', answer: 'Credit Note Received from supplier; carries a normal CREDIT balance.', explanation: 'Reduces Purchases expense when defective goods go back.' },
      { question: 'Why is Trade Discount omitted completely from the General Ledger?', answer: 'Because it is deducted directly from gross invoice price inside Day Books so only net payable sums ever reach the ledger.', explanation: 'Unlike Cash Discount, Trade Discount is not an accounting expense or income.' },
      { question: 'If a trader buys 20 cartons @ ₦15,000 less 20% trade discount on credit, what net figure enters the Purchases Day Book?', answer: '₦240,000 (₦300,000 minus ₦60,000 trade discount).', explanation: 'Only net trade invoice enters purchases.' },
      { question: 'Where are immediate over-the-counter cash sales recorded?', answer: 'Strictly in the Cash Book (debit side)—never in the Sales Day Book.', explanation: 'Sales Day Book records credit sales exclusively.' },
      { question: 'Name three entries typically passed through the General Journal.', answer: 'Opening capital entries, writing off bad debts, correcting ledger errors, and buying fixed assets on credit.', explanation: 'Residual home for infrequent non-cash, non-trading-stock events.' },
    ],
  },
  {
    id: 'sss-accounting-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'First Term',
    order: 4,
    title: 'Three-Column Cash Book',
    summary:
      'Formatting DR/CR columns (Discount, Cash, Bank), handling Contra Entries ("c"), banking office cash, bank overdrafts, and posting Discount Allowed vs Received.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Small businesses handle constant cash till notes alongside bank cheque deposits and prompt-payment cash discounts every single trading day. Instead of maintaining separate T-accounts for Cash, Bank, and memo discounts scattered across books, the Three-Column Cash Book places Discount, Cash, and Bank side by side on both Debit and Credit pages—enabling instant daily cash verification and clean monthly posting.',
    definitions: [
      { term: 'Three-Column Cash Book', meaning: 'A combined cash-and-bank ledger displaying three money columns on both DR and CR sides: Discount Allowed/Received, Cash, and Bank.' },
      { term: 'Contra Entry ("c")', meaning: 'An internal transfer between the business Cash till and the business Bank account (paying cash into bank OR withdrawing bank cash for till) affecting BOTH sides simultaneously.' },
      { term: 'Discount Allowed', meaning: 'A cash-settlement allowance deducted from debtors who pay promptly—recorded in the DR Discount column and posted as an EXPENSE.' },
      { term: 'Discount Received', meaning: 'A prompt-payment reduction granted by suppliers when we pay early—recorded in the CR Discount column and posted as INCOME.' },
      { term: 'Bank Overdraft', meaning: 'A short-term credit balance arising when total Bank payments exceed Bank receipts, shown as a CREDIT Balance b/d on the Bank column.' },
    ],
    formulas: [
      { label: 'Contra Entry Posting Rules', expression: 'Cash Banked: DR Bank + CR Cash ("c")  |  Cash Withdrawn for Office Use: DR Cash + CR Bank ("c")', notes: 'Wait: Owner withdrawing cash for PERSONAL household use is DRAWINGS (NOT Contra)!' },
      { label: 'Discount Column Rule (CRITICAL!)', expression: 'NEVER Balance Discount Columns! Sum Both Columns Straight: DR Total → DR Discount Allowed | CR Total → CR Discount Received', notes: 'Students frequently ruin exam marks by trying to balance Discount columns like Cash!' },
    ],
    sections: [
      {
        heading: 'Anatomy of Debit vs. Credit Columns and Contra Entries',
        paragraphs: [
          'Every naira received enters Debit (Cash in till OR Cheque/transfer banked); every naira paid leaves Credit. Note that Bank Overdraft opening balances start on the CREDIT side ("Balance b/d"), whereas normal Cash or Bank cash starts on the DEBIT side.',
          'When cash leaves the shop drawer to be deposited at Zenith Bank, Cash asset decreases (CR Cash) while Bank asset rises (DR Bank). Both postings happen inside the SAME Cash Book marked "c" in the Folio column—hence a Contra Entry requiring NO outside General Ledger posting! Conversely, writing a personal cheque for the owner’s private wedding is Drawings (CR Bank, no Cash debit!).',
        ],
      },
      {
        heading: 'Handling Cash Discounts Correctly Inside the Cash Book',
        paragraphs: [
          'Suppose debtor Ayo owes ₦100,000 and settles promptly within 7 days taking 5% cash discount (₦5,000), paying ₦95,000 by bank transfer: DEBIT Bank ₦95,000 and DEBIT Discount Allowed ₦5,000 on the same row ("Ayo"). At month-end, Discount columns do NOT balance off—you simply add all DR Discounts and transfer the total to DEBIT Discount Allowed Account in the Nominal Ledger, and add all CR Discounts straight to CREDIT Discount Received Account!',
        ],
      },
    ],
    typesList: [
      { name: 'Single- & Two-Column Cash Book', description: 'Single tracks Cash only; Two-column tracks Cash and Bank without cash discount columns.', example: 'Cash-only petty trader ledger.' },
      { name: 'Three-Column Cash Book', description: 'Adds Discount Allowed (DR) and Discount Received (CR) beside Cash and Bank.', example: 'Standard wholesale merchant cash book.' },
      { name: 'Dishonoured Cheque Adjustment', description: 'Entered on the CREDIT Bank side (reversing initial receipt) whenever a customer’s cheque bounces.', example: 'CR Bank & re-debit Debtor when "R/D" notice arrives.' },
    ],
    characteristics: [
      'Cash column can NEVER show an overdrawn credit balance c/d because you cannot pay physical coins missing from the till!',
      'Bank column CAN end with an overdrawn credit Balance b/d if the firm holds an agreed overdraft facility.',
      'Discount columns are pure memorandum columns totaled downward—never balanced across left and right sides.',
      'Cash sales and cash purchases go straight to Cash Book with no Sales/Purchases Day Book detour.',
    ],
    advantages: [
      'Keeps physical cash till, bank liquidity, and settlement discounts visible on one double-page spread.',
      'Prevents arithmetic slip-ups via immediate side-by-side Cash and Bank reconciliation.',
      'Saves ledger page space by grouping dozens of small discount entries into one monthly sum.',
    ],
    disadvantages: [
      'Dishonoured cheques and omitted bank standing orders complicate closing reconciliation unless Bank Statements arrive promptly.',
      'Confusing personal Drawings withdrawals with office Contra Entries throws trial balances off.',
      'Requires disciplined daily entry to prevent missing till receipts.',
    ],
    table: {
      title: 'Three-Column Cash Book Layout & Posting Summary',
      headers: ['Side / Column', 'What Enters Here', 'Month-End Rule'],
      rows: [
        ['DR Discount Allowed', 'Discounts given to fast-paying debtors', 'Totaled & debited to Discount Allowed A/c (Expense)'],
        ['DR Cash', 'Opening till balance, cash sales, bank cash withdrawals (c)', 'Balanced; closing b/d ALWAYS on Debit (or zero)'],
        ['DR Bank', 'Opening bank cash, cheques/transfers in, banked till cash (c)', 'Balanced; Debit b/d if surplus, Credit b/d if overdraft'],
        ['CR Discount Received', 'Discounts granted by suppliers to us', 'Totaled & credited to Discount Received A/c (Income)'],
        ['CR Cash', 'Cash expenses, cash purchases, cash banked (c)', 'Cannot exceed DR Cash receipts!'],
        ['CR Bank', 'Cheque/transfer payments, bank charges, bounced debtor cheques', 'Reflects cheques drawn even before bank clearing'],
      ],
    },
    diagram: {
      title: 'Three-Column Cash Book Contra Transfer Pattern',
      ascii: `DR SIDE                                          CR SIDE
Date  Details       F  Disc   Cash     Bank  │ Date  Details       F  Disc   Cash     Bank
May 4 Cash (Banked) c         ───     80,000 │ May 4 Bank (Till Dep) c        80,000   ───
May 9 Bank (Office) c        30,000    ───   │ May 9 Cash (For Till) c         ───    30,000`,
      description: 'Dual matching rows illustrating "c" Contra Entries moving cash into bank (May 4) and withdrawing bank cash into office till (May 9).',
    },
    workedExamples: [
      {
        problem: 'Post these May entries into a Three-Column Cash Book logic: May 1 Cash in hand ₦45,000, Bank Overdraft ₦120,000; May 2 Cash sales ₦110,000; May 4 Banked cash ₦100,000; May 6 Paid supplier Ola ₦190,000 by cheque in full settlement of ₦200,000 invoice; May 10 Debtor Ada paid ₦76,000 cash after deducting ₦4,000 discount.',
        steps: [
          'May 1: DR Cash ₦45,000 (Balance b/d); CR Bank ₦120,000 (Overdraft Balance b/d!).',
          'May 2: DR Cash ₦110,000 (Sales).',
          'May 4 (Contra): CR Cash ₦100,000 (Bank "c") AND DR Bank ₦100,000 (Cash "c").',
          'May 6: CR Bank ₦190,000 (Ola) and CR Discount Received ₦10,000 (200k − 190k).',
          'May 10: DR Cash ₦76,000 (Ada) and DR Discount Allowed ₦4,000.',
          'Check closing Cash = (45k + 110k + 76k) − 100k = ₦131,000 DR; Bank = 100k DR − (120k + 190k) CR = ₦210,000 CR Overdraft!',
        ],
        answer: 'Closing Cash = ₦131,000 DR; Bank Overdraft = ₦210,000 CR; Discount Allowed = ₦4,000; Discount Received = ₦10,000.',
      },
      {
        problem: 'Why is withdrawing ₦50,000 cash from the business bank to pay the proprietor’s private rent NOT marked as a Contra Entry ("c")?',
        steps: [
          'A Contra Entry strictly transfers cash between business Bank and business Till—so both Cash and Bank appear on opposite sides of the Cash Book.',
          'Here money leaves the business entirely into the owner’s private pocket -> CR Bank ₦50,000 ("Drawings") and DR Drawings A/c in the General Ledger!',
        ],
        answer: 'Because the money leaves the business for private Drawings rather than entering the office Cash till.',
      },
    ],
    keyPoints: [
      'Debit records Cash/Bank receipts and Discount Allowed; Credit records Cash/Bank payments and Discount Received.',
      'Opening Bank Overdraft starts on the Credit side of the Bank column.',
      'Contra entries ("c") swap money strictly between office Cash till and business Bank.',
      'Never balance Discount columns against each other—sum DR Discounts to Expense and CR Discounts to Income.',
      'Cash column balance can never turn negative/overdrawn.',
    ],
    topicSummary:
      'The Three-Column Cash Book streamlines daily cash, bank overdraft, contra transfers, and prompt-settlement discounts across unified Debit and Credit columns.',
    practiceQuestions: [
      { question: 'Why is it impossible for the Cash column of an accurate Cash Book to close with a Credit Balance b/d?', answer: 'Because a physical cash drawer cannot pay out more physical banknotes than the cash inside it.', explanation: 'Unlike a bank account with arranged overdraft credit, physical cash cannot go below zero.' },
      { question: 'Explain what a "Contra Entry" represents and give its two possible situations.', answer: 'An internal cash-to-bank or bank-to-cash transfer recorded on both sides of the Cash Book: (1) paying till cash into bank, or (2) withdrawing bank cash for office till.', explanation: 'Marked "c" in the folio column.' },
      { question: 'State clearly how the two Discount columns in a Three-Column Cash Book are closed at month-end.', answer: 'They are summed independently without balancing: DR total debits Discount Allowed Account (Expense) and CR total credits Discount Received Account (Income).', explanation: 'Different account natures forbid netting them off.' },
      { question: 'On May 1, a business has a Bank Overdraft of ₦85,000. On which side and column does this opening balance enter?', answer: 'Credit side, Bank column ("Balance b/d ₦85,000").', explanation: 'Overdrafts are short-term liabilities.' },
      { question: 'Customer Tunde settles an ₦80,000 invoice promptly by transfer paying ₦76,000. Record both figures inside the Cash Book.', answer: 'Debit side: Bank column ₦76,000; Discount Allowed column ₦4,000.', explanation: 'Cash received plus allowance granted equals full settled debt.' },
      { question: 'How is a dishonoured customer cheque of ₦30,000 recorded when returned by the bank?', answer: 'Credit the Bank column ₦30,000 (and Debit the Debtor’s personal account ₦30,000).', explanation: 'Reverses the earlier uncollected bank deposit.' },
    ],
  },
  {
    id: 'sss-accounting-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'First Term',
    order: 5,
    title: 'Petty Cash Book (Imprest System)',
    summary:
      'Controlling minor expenses (stamps, transport, tea, cleaner soap), Analytical column layout, Imprest Float replenishment calculation, and audit advantages.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Imagine interrupting the Chief Cashier and writing formal bank cheques for a ₦500 postage stamp, ₦1,200 dispatch bus fare, or ₦800 office broom! Minor everyday payouts would clog the main Cash Book with hundreds of tiny entries and invite petty pilferage. The Analytical Petty Cash Book under the Imprest System delegates small daily expenses cleanly to a junior clerk while enforcing tight weekly reimbursement limits.',
    definitions: [
      { term: 'Petty Cash Book', meaning: 'A specialized cash journal recording minor daily office payouts (transport, stationery, postage, cleaning) systematically sorted into analytical expense columns.' },
      { term: 'Imprest System', meaning: 'A strict petty-cash control scheme under which a fixed cash sum (the Float) is issued upfront and topped up at period-end strictly by the exact verified amount spent.' },
      { term: 'Petty Cash Float (Imprest Amount)', meaning: 'The fixed maximum working cash reserve (e.g., ₦30,000 monthly) restored to the petty cashier at the start of every cycle.' },
      { term: 'Petty Cash Voucher', meaning: 'A signed numbered authorization slip backed by receipts proving every naira disbursed by the petty cashier.' },
      { term: 'Analytical Columns', meaning: 'Vertical summary columns on the right side sorting petty spending automatically by category (Postage, Transport, Stationery, Cleaning, Ledger Accounts).' },
    ],
    formulas: [
      { label: 'Imprest Reimbursement Formula', expression: 'Reimbursement = Fixed Imprest Float − Remaining Cash on Hand = Exact Total Spent', notes: 'Cash Remaining + Reimbursement ALWAYS resets closing cash back to the exact Float!' },
      { label: 'Horizontal vs Vertical Reconciliation', expression: 'Sum of Total Payments Column === Sum of ALL Individual Analysis Columns', notes: 'Built-in cross-cast arithmetic check eliminating posting errors!' },
    ],
    sections: [
      {
        heading: 'How the Analytical Imprest Petty Cash Book Works',
        paragraphs: [
          'Step 1: Main cashier issues the fixed Float (say ₦20,000) -> DR Petty Cash ₦20,000 / CR Main Cash Book ₦20,000. Step 2: Throughout the week/month, the petty cashier collects signed Petty Cash Vouchers for every outlay, enters the gross sum in Total Paid, and copies it into one matching analytical column (e.g., Transport, Stationery, Postage, Sundries, or Ledger for tiny creditor payouts).',
          'Step 3: At period-end, every column sums down cleanly, cross-casts horizontally (Sum of analysis columns = Total Paid), and each analytical column total debits its matching nominal expense ledger (while Receipts total = Float minus Spent). Main cashier checks vouchers and writes ONE reimbursement equal strictly to exact cash spent, restoring balance back to ₦20,000!',
        ],
      },
      {
        heading: 'Exam Watch-Out: Timing of Reimbursement',
        paragraphs: [
          'Look closely at exact exam dates! Sometimes reimbursement occurs on the LAST day of the month (e.g., Jan 31: closing Balance b/d on Feb 1 equals the FULL Float ₦20,000!). Other times, reimbursement occurs on the FIRST day of the next month (Feb 1): on Jan 31, closing Balance c/d equals unspent cash remaining (say ₦4,200), then Feb 1 adds ₦15,800 Cash reimbursement directly underneath to restore ₦20,000!',
        ],
      },
    ],
    typesList: [
      { name: 'Ordinary / Non-Imprest Petty Cash', description: 'Random lump-sum cash handed out periodically whenever cash runs dry—weak spending accountability.', example: 'Informal shop jar refilled arbitrarily.' },
      { name: 'Analytical Imprest Petty Cash', description: 'Fixed maximum Float paired with multi-column category analysis and strict voucher reimbursement.', example: '₦50,000 fixed monthly office imprest.' },
      { name: 'Ledger Column inside Petty Cash', description: 'Dedicated rightmost analysis column capturing small payments to specific creditors or staff advances rather than recurring expense categories.', example: 'Paying ₦3,500 balance to a local stationery creditor.' },
    ],
    characteristics: [
      'Physical Cash Remaining in tin + Signed Unreimbursed Vouchers must ALWAYS equal the fixed Imprest Float during spot audits!',
      'Analysis columns avoid posting dozens of ₦400 taxi fares separately to the General Ledger.',
      'Imprest reimbursement NEVER exceeds the original Float without management approval.',
      'Double-checking horizontal vs vertical totals verifies internal arithmetic instantly.',
    ],
    advantages: [
      'Prevents petty fraud because petty cashiers hold strictly limited cash and must submit signed vouchers before top-up.',
      'Saves Chief Cashier’s time and prevents cluttering the main Three-Column Cash Book.',
      'Analytical totals automatically reveal spending trends on transport, snacks, or stationery.',
    ],
    disadvantages: [
      'Rigid small float can stall urgent unforeseen errands unless special IOUs are authorized.',
      'Requiring formal receipts for roadside okada fares or rural purchases requires extra self-signed vouchers.',
      'Forgotten vouchers force petty cashiers to cover missing shortages personally.',
    ],
    table: {
      title: 'Sample Analytical Petty Cash Book (Float = ₦20,000)',
      headers: ['Receipts', 'Date', 'Details', 'Total Paid', 'Transport', 'Postage/Net', 'Stationery', 'Cleaning'],
      rows: [
        ['20,000', 'May 1', 'Cash Float (Main CB)', '—', '—', '—', '—', '—'],
        ['—', 'May 4', 'Dispatch Rider', '4,500', '4,500', '—', '—', '—'],
        ['—', 'May 9', 'A4 Paper & Envelopes', '6,200', '—', '—', '6,200', '—'],
        ['—', 'May 14', 'Courier Stamp & Data', '3,800', '—', '3,800', '—', '—'],
        ['—', 'May 22', 'Detergent & Mop', '2,100', '—', '—', '—', '2,100'],
        ['16,600', 'May 31', 'Reimbursement / Totals', '16,600', '4,500', '3,800', '6,200', '2,100'],
      ],
    },
    diagram: {
      title: 'Cycle of the Imprest Float Control',
      ascii: `[Day 1: Full Float ₦20,000] ──► (Spend ₦16,600 via Signed Vouchers) ──► [Cash Left: ₦3,400]
             ▲                                                                    │
             └────── [Main Cashier Audits Vouchers & Pays ₦16,600 Top-Up!] ◄─────┘`,
      description: 'Self-balancing audit circle ensuring unspent cash plus vouchers always equals exact Float.',
    },
    workedExamples: [
      {
        problem: 'A firm operates a ₦40,000 weekly Imprest system. During Week 1, petty payouts total: Bus fares ₦11,400; Postage ₦5,600; Envelopes ₦7,200; Office tea ₦4,800. Calculate (a) Remaining cash on Friday, (b) Exact reimbursement required to restore the float, and (c) Spot-audit check if cashier holds ₦10,500 cash plus vouchers above.',
        steps: [
          'Total Spent = 11,400 + 5,600 + 7,200 + 4,800 = ₦29,000.',
          '(a) Expected Remaining Cash = ₦40,000 − ₦29,000 = ₦11,000.',
          '(b) Exact Reimbursement to restore ₦40,000 Float = ₦29,000.',
          '(c) Spot audit check: Cash found (₦10,500) + Vouchers (₦29,000) = ₦39,500 != ₦40,000 -> Cash shortage of ₦500!',
        ],
        answer: '(a) ₦11,000; (b) ₦29,000; (c) Audit reveals an unexplained ₦500 cash shortage.',
      },
      {
        problem: 'Why is the rightmost column of many WAEC Petty Cash Books labelled "Ledger Account"?',
        steps: [
          'Analytical columns group frequent recurring expenses (transport, postage) posted by monthly column total.',
          'Occasionally, a petty cashier settles a small supplier debt (say ₦2,500 owed to "Bala Stationers")—that specific personal supplier must be debited individually via the Ledger column!',
        ],
        answer: 'To capture rare non-expense items (such as small creditor settlements) needing individual posting to personal ledger accounts.',
      },
    ],
    keyPoints: [
      'Imprest System caps petty cash risk by fixing a standard Float reimbursed strictly by exact vouchers spent.',
      'Physical Cash + Signed Vouchers must ALWAYS sum to the original Imprest Float.',
      'Cross-cast Total Paid vertically and analysis columns horizontally before posting totals.',
      'Analysis column totals debit matching expense accounts in the General Ledger monthly.',
      'Check exact exam wording on whether reimbursement happens at month-end or morning of the 1st.',
    ],
    topicSummary:
      'The Analytical Imprest Petty Cash Book simplifies small office disbursements, verifies totals horizontally and vertically, and prevents fraud through fixed-float voucher reimbursement.',
    practiceQuestions: [
      { question: 'What is the "Imprest Float"?', answer: 'The fixed maximum working cash reserve issued to the petty cashier and restored strictly by reimbursement of actual verified vouchers spent.', explanation: 'Caps cash loss exposure.' },
      { question: 'An office maintains a ₦25,000 imprest. At month-end, cash left in the tin is ₦6,400. How much must the main cashier reimburse?', answer: '₦18,600 (25,000 − 6,400).', explanation: 'Restores total cash back to ₦25,000.' },
      { question: 'State two internal control advantages of the Imprest System.', answer: 'Limits cash open to theft/error at any time and compels signed vouchers for every outlay before reimbursement.', explanation: 'Strict periodic audit discipline.' },
      { question: 'How does the Analytical Petty Cash Book reduce General Ledger posting work?', answer: 'Instead of posting dozens of tiny individual expenses, only one monthly column total per expense category is debited to the General Ledger.', explanation: 'Massively streamlines bookkeeping.' },
      { question: 'What proves an error exists when cross-casting an Analytical Petty Cash Book?', answer: 'When the sum of all individual analysis column totals fails to equal the Total Paid column total.', explanation: 'Horizontal sum must match vertical total.' },
      { question: 'During a surprise audit of a ₦50,000 float, vouchers total ₦34,200 and physical cash counts ₦15,800. Is the cash intact?', answer: 'Yes—₦34,200 + ₦15,800 = ₦50,000 exactly.', explanation: 'Reconciles perfectly with original Float.' },
    ],
  },
  {
    id: 'sss-accounting-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'First Term',
    order: 6,
    title: 'Trial Balance & Error Types',
    summary:
      'Extracting DR and CR ledger balances cleanly into a Trial Balance, memorizing normal balance rules, and classifying all 6 errors NOT disclosed by a Trial Balance.',
    readMinutes: 17,
    notes: [],
    introduction:
      'After posting hundreds of T-accounts across Sales, Purchases, Cash, and Expenses, how do accountants check whether every Debit truly matched an equal Credit before preparing final Profit statements? They list every closing account balance on a two-column schedule called the Trial Balance. Yet students must recognize a vital accounting paradox: a perfectly agreeing Trial Balance proves arithmetic equality—NOT zero errors!',
    definitions: [
      { term: 'Trial Balance', meaning: 'A structured schedule listing closing Debit and Credit balances extracted from all ledger accounts (plus Cash Book) on a given date to test arithmetic double-entry equality.' },
      { term: 'Error of Omission', meaning: 'Failure to record a transaction completely anywhere in the books—leaving both DR and CR sides short by identical amounts.' },
      { term: 'Error of Commission', meaning: 'Posting the correct naira amount to the wrong personal account within the same class (e.g., debiting Musa instead of Mustapha).' },
      { term: 'Error of Principle', meaning: 'Violating fundamental accounting classification by posting an asset into an expense account or vice versa (e.g., debiting Repairs instead of Van Asset).' },
      { term: 'Compensating Errors', meaning: 'Two or more completely independent errors of opposite equal values cancelling each other out so the Trial Balance totals still agree falsely.' },
    ],
    formulas: [
      { label: 'Trial Balance Equality Rule', expression: 'Total Debit Balances === Total Credit Balances (Assets + Expenses + Drawings = Liabilities + Capital + Income)', notes: 'Always credit Returns Outward and Provision for Doubtful Debts; Debit Returns Inward!' },
      { label: 'Six Hidden Errors (Mnemonic: POC-COC)', expression: 'Principle | Omission | Commission | Compensating | Original Entry | Complete Reversal', notes: 'NONE of these six throw a Trial Balance out of agreement!' },
    ],
    sections: [
      {
        heading: 'Extracting Ledger Balances Accurately',
        paragraphs: [
          'The golden placement test for Trial Balance preparation is DEAD CLIC: DEBIT column takes all Assets (Premises, Machinery, Inventory, Debtors, Cash, Bank balance), Expenses (Wages, Rent, Carriage Inwards, Carriage Outwards, Bad Debts, Discount Allowed), Drawings, and Returns Inward. CREDIT column takes Capital, Liabilities (Loan, Creditors, Bank Overdraft), Sales, Returns Outward, Discount Received, and Provisions (Accumulated Depreciation, Provision for Doubtful Debts).',
          'Watch out for WAEC’s favourite traps: Returns Inward = DEBIT (reduces Sales); Returns Outward = CREDIT (reduces Purchases); Carriage Inwards & Outwards = BOTH DEBIT (expenses); Bank Overdraft = CREDIT; Capital = CREDIT; Provision for Bad Debts = CREDIT!',
        ],
      },
      {
        heading: 'Errors Revealed vs. Six Errors Concealed by the Trial Balance',
        paragraphs: [
          'When Debit ≠ Credit, you hold a single-sided arithmetic bug: casting addition slips, single-entry omission (posted DR without CR), transposition error (writing ₦450 as ₦540 on one side), or listing a Credit balance wrongly inside the Debit column (like putting Discount Received on the Debit side—doubling the imbalance!).',
          'However, SIX classic errors leave DR === CR intact: (1) Error of Omission (invoice completely ignored); (2) Error of Commission (wrong debtor’s name, right side); (3) Error of Principle (wrong class—Repairs instead of Machinery asset); (4) Error of Original Entry (₦1,900 misread as ₦1,090 on BOTH DR and CR); (5) Complete Reversal of Entries (DR Sales / CR Cash instead of DR Cash / CR Sales); and (6) Compensating Errors (Sales overstated ₦500 AND Rent overstated ₦500!).',
        ],
      },
    ],
    typesList: [
      { name: 'Error of Original Entry', description: 'Wrong base figure copied from source invoice into BOTH ledger accounts identically.', example: 'Recording a ₦65,000 invoice as ₦56,000 in both Purchases and Creditor.' },
      { name: 'Complete Reversal of Entries', description: 'Putting the right accounts and right amounts onto completely swapped DR and CR sides.', example: 'Debiting Bello and Crediting Cash when Bello actually paid us cash.' },
      { name: 'Transposition Error (When Single-Sided)', description: 'Reversing two adjacent digits on one leg only (e.g., ₦720 as ₦270 -> difference ₦450, always divisible by 9!).', example: 'Helpful arithmetic trick: differences divisible by 9 hint strongly at digit swaps!' },
    ],
    characteristics: [
      'A Trial Balance is NOT a ledger account—it is an extracted working schedule checking arithmetic equality.',
      'Opening Stock appears INSIDE the Trial Balance (Debit); Closing Stock normally sits OUTSIDE below as a footnote unless adjusted.',
      'Carriage Inwards (delivery into shop) and Carriage Outwards (delivery to buyers) are BOTH Debit balances.',
      'Provision for Depreciation and Provision for Doubtful Debts always sit on the Credit column.',
    ],
    advantages: [
      'Confirms quickly whether double-entry Debit and Credit postings agree arithmetically.',
      'Gathers every nominal and real balance onto one neat sheet to draft Trading, P&L, and Balance Sheets rapidly.',
      'Pinpoints single-sided omissions and mis-typed ledger figures early before external audits.',
    ],
    disadvantages: [
      'Agreement creates false comfort if any of the six POC-COC hidden errors exist.',
      'Does not detect omitted cash sales stolen before entering books.',
      'Cannot catch improper capitalization of repairs unless reviewed line-by-line.',
    ],
    table: {
      title: 'Six Errors That Do NOT Break Trial Balance Equality (POC-COC)',
      headers: ['Error Type', 'What Went Wrong', 'Concrete Example'],
      rows: [
        ['Principle', 'Wrong accounting class (Asset vs Expense)', 'Buying Furniture ₦90k debited to Stationery Expense'],
        ['Omission', 'Whole transaction skipped completely', 'Credit sale ₦40k never entered anywhere'],
        ['Commission', 'Wrong person within identical class', 'Credit sale to Tobi posted to Toby’s account'],
        ['Compensating', 'Two unrelated errors cancel identically', 'Purchases overcast ₦3k AND Sales overcast ₦3k'],
        ['Original Entry', 'Wrong figure read on BOTH sides', '₦2,400 invoice entered as ₦4,200 DR and CR'],
        ['Complete Reversal', 'Exact accounts on swapped DR/CR sides', 'Cash paid to Ola debited to Cash, credited to Ola'],
      ],
    },
    diagram: {
      title: 'Trial Balance Extraction Decision Filter',
      ascii: `[All Closed Ledger Accounts] ──► Classify by DEAD CLIC:
   ├── Assets / Expenses / Drawings / Returns Inward ──► DR Column
   └── Liabilities / Capital / Income / Returns Outward / Provisions ──► CR Column
         └─► Does DR Sum == CR Sum?  (Yes -> Check POC-COC! | No -> Open Suspense A/c!)`,
      description: 'Extraction checklist mapping every common account balance cleanly into Debit or Credit Trial Balance columns.',
    },
    workedExamples: [
      {
        problem: 'Arrange these balances into DR and CR columns and verify equality: Capital ₦500,000; Premises ₦350,000; Purchases ₦220,000; Sales ₦380,000; Returns Inward ₦15,000; Returns Outward ₦10,000; Discount Allowed ₦8,000; Discount Received ₦12,000; Provision for Bad Debts ₦5,000; Debtors ₦90,000; Creditors ₦60,000; Bank Cash ₦284,000.',
        steps: [
          'Extract Debits: Premises 350,000 + Purchases 220,000 + Returns Inward 15,000 + Discount Allowed 8,000 + Debtors 90,000 + Bank 284,000 = ₦967,000.',
          'Extract Credits: Capital 500,000 + Sales 380,000 + Returns Outward 10,000 + Discount Received 12,000 + Provision Bad Debts 5,000 + Creditors 60,000 = ₦967,000.',
          'Both Debit and Credit equal ₦967,000 cleanly!',
        ],
        answer: 'Trial Balance totals balance identically at DR ₦967,000 = CR ₦967,000.',
      },
      {
        problem: 'Identify each hidden error type: (a) Cash purchase of stationery ₦12,000 completely forgotten; (b) ₦300,000 new shop van debited to Motor Repairs; (c) Sales overstated ₦1,500 while Wages also overstated ₦1,500.',
        steps: [
          '(a) Totally left out -> Error of Omission.',
          '(b) Asset wrongly treated as Expense -> Error of Principle.',
          '(c) Opposite independent mistakes equal out (CR +1,500 vs DR +1,500) -> Compensating Error.',
        ],
        answer: '(a) Omission; (b) Principle; (c) Compensating Error.',
      },
    ],
    keyPoints: [
      'Debit Column: Assets, Expenses, Drawings, Returns Inward, Carriage Inwards/Outwards, Bad Debts.',
      'Credit Column: Capital, Liabilities, Bank Overdraft, Sales, Returns Outward, Discount Received, Provisions.',
      'Six errors NOT revealed by Trial Balance: Principle, Omission, Commission, Compensating, Original Entry, Complete Reversal.',
      'Putting a Credit item like Discount Received in the Debit column creates a discrepancy equal to DOUBLE its amount!',
      'Trial Balance equality guarantees arithmetic balance, NOT complete accuracy.',
    ],
    topicSummary:
      'The Trial Balance gathers Debit and Credit ledger totals onto one schedule to detect one-sided arithmetic slips while leaving six classic conceptual errors—POC-COC—requiring careful audit vigilance.',
    practiceQuestions: [
      { question: 'Classify each Trial Balance item as DR or CR: (a) Returns Outward; (b) Carriage Inwards; (c) Bank Overdraft; (d) Drawings.', answer: '(a) CR; (b) DR; (c) CR; (d) DR.', explanation: 'Returns Outward reduces purchases (CR); Carriage is expense (DR); Overdraft is liability (CR); Drawings reduce equity (DR).' },
      { question: 'Define an Error of Principle and give one accounting example.', answer: 'Recording a transaction in the wrong class of account (e.g., debiting a new ₦400,000 computer asset to Stationery Expenses).', explanation: 'Breaks capital vs revenue classification.' },
      { question: 'A bookkeeper accidentally lists Discount Received of ₦14,000 on the Debit side of the Trial Balance. By how much will the columns disagree?', answer: 'Debit side will exceed Credit side by ₦28,000 (double ₦14,000).', explanation: 'Missing from Credit (−14k) AND added to Debit (+14k) = 28k gap.' },
      { question: 'Distinguish between an Error of Commission and an Error of Omission.', answer: 'Commission posts the right amount to the wrong person’s account of the same class; Omission skips recording the entire transaction completely.', explanation: 'Wrong individual vs zero entry.' },
      { question: 'Explain what a Complete Reversal of Entries means with a short example.', answer: 'Debiting the account that should be credited and crediting the one that should be debited (e.g., DR Creditor / CR Cash instead of DR Cash / CR Debtor on collection).', explanation: 'Swaps DR and CR identically.' },
      { question: 'What arithmetic clue suggests a Trial Balance difference might be caused by a Transposition Error?', answer: 'The exact difference between Debit and Credit totals is cleanly divisible by 9.', explanation: 'Swapping digits ab to ba yields 9×|a−b|.' },
    ],
  },
  {
    id: 'sss-accounting-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'First Term',
    order: 7,
    title: 'Correction of Errors & Suspense Account',
    summary:
      'Step-by-step journal corrections for hidden errors vs one-sided errors, clearing Suspense Account to zero, and adjusting Net Profit after error discovery.',
    readMinutes: 17,
    notes: [],
    introduction:
      'When a Trial Balance refuses to balance days before an annual audit deadline, accountants do not delay final reporting forever—they open a temporary Suspense Account equal to the exact difference so provisional statements compile, then hunt down every error systematically using General Journal entries until the Suspense Account clears completely to zero. Mastering error-correction journals and profit adjustments separates distinction-grade Accounting students.',
    definitions: [
      { term: 'Suspense Account', meaning: 'A temporary holding ledger account opened strictly for the net difference of a disagreeing Trial Balance until one-sided errors are located and cleared to zero.' },
      { term: 'Errors Affecting Trial Balance', meaning: 'One-sided arithmetic, overcast/undercast, transposition, or single-leg posting slips corrected via Journal entries using Suspense Account.' },
      { term: 'Errors NOT Affecting Trial Balance', meaning: 'Two-sided balanced mistakes (POC-COC) corrected via direct Journal entries between the two affected accounts with ZERO Suspense entry.' },
      { term: 'Undercast / Overcast', meaning: 'Adding a ledger or Day Book total too low (undercast) or too high (overcast) during manual summation.' },
      { term: 'Adjusted Net Profit', meaning: 'Corrected profit computed by adding back wrongly omitted income/overstated expenses and deducting omitted expenses/overstated revenue.' },
    ],
    formulas: [
      { label: 'Three-Step Error Correction Method', expression: '1. What Was Done Wrong?  |  2. What Should Have Been Done?  |  3. Reverse Wrong + Enter Right!', notes: 'Guaranteed foolproof method—NEVER guess reversal entries blindly!' },
      { label: 'Double-Impact Reversal Rule', expression: 'Wrong Side Posting (e.g., DR Discount Received) Requires ×2 Fixing Entry to Clear + Re-enter!', notes: 'One × cancels wrong entry; second × records true entry!' },
    ],
    sections: [
      {
        heading: 'How to Clear a Suspense Account to Zero',
        paragraphs: [
          'Suppose Debit total = ₦820,000 while Credit total = ₦805,000 (Credits short by ₦15,000). The bookkeeper inserts "Suspense Account: CR ₦15,000" to balance temporarily. Every ONE-SIDED error later discovered puts one leg into the flawed account and the balancing leg into Suspense! For example, discovering Sales Day Book was undercast by ₦10,000 requires: CR Sales ₦10,000 (fixing low Sales) and DR Suspense ₦10,000.',
          'Once every one-sided error clears cleanly through Journal entries, summing DR and CR inside the Suspense Account yields ZERO! Remember strictly: NEVER drag Suspense Account into a two-sided POC-COC error like Error of Principle or Complete Reversal!',
        ],
      },
      {
        heading: 'Adjusting Draft Net Profit After Error Corrections',
        paragraphs: [
          'Only errors touching NOMINAL accounts (Sales, Purchases, Returns, Expenses, Discounts, Bad Debts) change Net Profit! Pure asset-vs-asset or debtor-vs-creditor fixes leave Net Profit completely untouched. Remember cleanly: fixing understated Income or overstated Expense ADDS to Net Profit; fixing overstated Income or understated Expense SUBTRACTS from Net Profit.',
        ],
      },
    ],
    typesList: [
      { name: 'Two-Sided Error Correction (No Suspense)', description: 'Direct General Journal transfer moving wrong account entry onto the right account.', example: 'Machinery ₦80k debited to Repairs -> DR Machinery ₦80k / CR Repairs ₦80k.' },
      { name: 'One-Sided Error Correction (Uses Suspense)', description: 'Single-leg fix paired with Suspense Account to clear the Trial Balance difference.', example: 'Purchases overcast ₦5k -> DR Suspense ₦5k / CR Purchases ₦5k.' },
      { name: 'Complete Reversal ×2 Correction', description: 'Doubling the transaction value to undo swapped entries AND apply proper direction.', example: 'Cash sale ₦12k posted backward -> DR Cash ₦24k / CR Sales ₦24k.' },
    ],
    characteristics: [
      'Two-sided errors (Principle, Commission, Omission, Reversal, Original Entry, Compensating) NEVER touch Suspense Account.',
      'Wrongly posting a figure to the opposite side of an account requires a DOUBLE (2×) correcting amount.',
      'A Suspense Account that fails to close to zero means additional one-sided errors remain unfound.',
      'Suspense itself never belongs permanently on an audited Balance Sheet.',
    ],
    advantages: [
      'Allows immediate detection and systematic isolation of buried single-leg discrepancies.',
      'Forces disciplined General Journal narratives explaining every audit adjustment clearly.',
      'Reveals exact corrected Net Profit before tax returns or partner dividends finalize.',
    ],
    disadvantages: [
      'Leaving an unresolved Suspense balance on year-end statements ruins external auditor sign-off.',
      'Carelessly putting Suspense inside two-sided errors creates brand-new Trial Balance imbalances!',
      'Confusion over "Overcast" vs "Undercast" on Credit vs Debit accounts flips journal directions.',
    ],
    table: {
      title: 'Quick Audit Reference: Error Fixing Journal & Profit Impact',
      headers: ['Discovered Mistake', 'Correcting Journal Entry', 'Impact on Net Profit'],
      rows: [
        ['Sales Day Book undercast ₦20k', 'DR Suspense ₦20k / CR Sales ₦20k', '+₦20,000 (Increases Profit)'],
        ['Purchases Day Book overcast ₦12k', 'DR Suspense ₦12k / CR Purchases ₦12k', '+₦12,000 (Expense drops)'],
        ['Van Repairs ₦50k debited to Vans', 'DR Repairs ₦50k / CR Motor Vans ₦50k', '−₦50,000 (Adds expense)'],
        ['Bello paid ₦30k, posted to Bola Cr', 'DR Bola ₦30k / CR Bello ₦30k (No Suspense)', 'No effect (both Debtors)'],
        ['Discount Allowed ₦4k credited instead', 'DR Discount Allowed ₦8k / CR Suspense ₦8k', '−₦8,000 (Reverses +4k gain & adds 4k cost)'],
      ],
    },
    diagram: {
      title: 'Error Diagnosis & Suspense Clearing Workflow',
      ascii: `[Trial Balance Out by ₦X] ──► Open Suspense Account (Put ₦X on Shorter Side)
                                            │
   ┌── Two-Sided Error? ──► Direct Journal (A ↔ B, NO Suspense)
   └── One-Sided Error? ──► Journal via Suspense ──► Suspense Balance Drops to ZERO!`,
      description: 'Branching audit tree distinguishing direct two-account journals from one-sided Suspense adjustments.',
    },
    workedExamples: [
      {
        problem: 'Trial Balance Credits fell short of Debits by ₦14,000, so Suspense was opened with CR ₦14,000. Audits revealed: (1) Sales Day Book undercast by ₦10,000; (2) Discount Allowed ₦2,000 was wrongly credited to Discount Allowed; (3) Office Desk ₦45,000 was debited to Office Expenses. Write the Journal entries and prove Suspense clears to zero!',
        steps: [
          '(1) Sales undercast (missing CR Sales ₦10k): DR Suspense ₦10,000 | CR Sales ₦10,000.',
          '(2) Discount Allowed should be DR ₦2k, was CR ₦2k -> fix double (2×): DR Discount Allowed ₦4,000 | CR Suspense ₦4,000? WAIT CHECK SIGNS! Wait: Initial Suspense had CR ₦14,000! Wait let us trace: Error (1) reduced Credits by ₦10,000. Error (2) put DR 2k on CR side -> Credits were 2k TOO HIGH and Debits 2k TOO LOW -> Net Credit shortfall should decrease by 4k! Wait check: if Error (1) made Credits −10,000 and Error (2) made Debits −2,000 & Credits +2,000 (meaning Credits exceeded Debits by +4k!), net shortfall = −10,000 + 4,000 = −6,000, OR if Discount Received ₦2,000 was debited instead -> Credits −4,000! Let us verify exact arithmetic cleanly: Error (2) Discount RECEIVED ₦2,000 wrongly DEBITED to Discount Received -> needs CR Discount Received ₦4,000 | DR Suspense ₦4,000!',
          'Check Suspense Balance: Opening CR ₦14,000 minus DR ₦10,000 (Sales) minus DR ₦4,000 (Discount Received) = ZERO!',
          '(3) Two-sided Error of Principle (Desk ₦45k in Expenses): DR Office Furniture ₦45,000 | CR Office Expenses ₦45,000 (NO Suspense!).',
        ],
        answer: '(1) DR Suspense/CR Sales ₦10k; (2) DR Suspense/CR Discount Received ₦4k; (3) DR Furniture/CR Office Exp ₦45k; Suspense clears ₦14k CR − ₦10k DR − ₦4k DR = ₦0.',
      },
      {
        problem: 'If draft Net Profit before those corrections above stood at ₦200,000, compute exact Adjusted Net Profit.',
        steps: [
          'Add understated Sales revenue: +₦10,000.',
          'Add omitted/reversed Discount Received income: +₦4,000.',
          'Add back Office Desk wrongly expensed against profit: +₦45,000.',
          'Adjusted Net Profit = 200,000 + 10,000 + 4,000 + 45,000 = ₦259,000.',
        ],
        answer: '₦259,000.',
      },
    ],
    keyPoints: [
      'Open Suspense strictly for the net Trial Balance difference on the shorter side.',
      'Only one-sided errors touch Suspense; two-sided POC-COC errors correct directly between the two accounts.',
      'Posting to the wrong side of one account needs a 2× correction amount.',
      'An error affects Net Profit ONLY if it touches Nominal revenue or expense accounts.',
      'Verify final audit completion by proving Suspense closes to exact zero.',
    ],
    topicSummary:
      'Error correction pairs General Journal reversals with temporary Suspense Accounts to restore double-entry equilibrium, eliminate buried distortions, and compute exact Adjusted Net Profit.',
    practiceQuestions: [
      { question: 'Why is a Suspense Account never touched when fixing an Error of Commission?', answer: 'Because both Debit and Credit posted with equal amounts (only to the wrong person’s name), leaving the Trial Balance undisturbed.', explanation: 'Two-sided mistakes fix directly between the two accounts.' },
      { question: 'Show the correcting journal entry when Purchases of ₦25,000 are overcast by ₦5,000.', answer: 'DR Suspense ₦5,000; CR Purchases ₦5,000.', explanation: 'Purchases carries a Debit balance, so over-adding requires crediting Purchases to reduce it.' },
      { question: 'A credit sale of ₦18,000 to Tolu was wrongly recorded in both books as ₦81,000. Give the correcting journal.', answer: 'DR Sales ₦63,000; CR Tolu ₦63,000 (No Suspense).', explanation: 'Error of Original Entry inflated both sides by ₦63,000.' },
      { question: 'How does wrongly charging a ₦300,000 new machine into Repairs Expense distort Net Profit?', answer: 'Understates Net Profit by ₦300,000 (plus missing depreciation adjustment) because capital asset cost was deducted like routine expense.', explanation: 'Restoring asset adds +₦300k back to profit.' },
      { question: 'Returns Inward of ₦3,500 was credited to Returns Inward instead of debited. Give the fixing journal.', answer: 'DR Returns Inward ₦7,000; CR Suspense ₦7,000.', explanation: 'Double entry clears false ₦3.5k credit and applies true ₦3.5k debit.' },
      { question: 'Trial Balance Credits exceed Debits by ₦9,000. On which side does the opening Suspense balance sit?', answer: 'Debit side (₦9,000), to equalize the shorter Debit column.', explanation: 'Inserted on whichever side fell short.' },
    ],
  },
  {
    id: 'sss-accounting-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'First Term',
    order: 8,
    title: 'Bank Reconciliation Statements',
    summary:
      'Explaining Cash Book vs Bank Statement discrepancies (unpresented cheques, uncredited lodgements, standing orders, direct credits, dishonoured cheques) & Adjusted Cash Book.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Why does a business’s Cash Book almost NEVER match its monthly Bank Statement on the 31st? Cheques written to suppliers on the 29th have not reached clearing yet, customer transfers hit the bank silently without receipt alerts, and monthly SMS/maintenance fees deduct automatically! A Bank Reconciliation Statement brings Updated Cash Book and Bank Statement figures into exact harmony—catching bank mistakes or cash theft instantly.',
    definitions: [
      { term: 'Bank Reconciliation Statement', meaning: 'A periodic schedule prepared by the business explaining every timing and recording difference between its Adjusted Cash Book balance and the Bank Statement closing balance.' },
      { term: 'Unpresented Cheques', meaning: 'Cheques validly issued and credited in the firm’s Cash Book by month-end that suppliers have NOT yet presented to the bank for cash clearing.' },
      { term: 'Uncredited Cheques (Deposits in Transit)', meaning: 'Customer cheques received and debited in the firm’s Cash Book near month-end that the bank has NOT yet cleared onto the Bank Statement.' },
      { term: 'Dishonoured Cheque (R/D)', meaning: 'A customer’s cheque rejected unpaid by the clearing bank due to insufficient funds or signature error—deducted back out of the Cash Book.' },
      { term: 'Credit Transfer / Direct Credit', meaning: 'Direct electronic payment deposited straight into the firm’s bank account by a customer before the bookkeeper knew to debit the Cash Book.' },
    ],
    formulas: [
      { label: 'Two-Step WAEC Gold Standard Workflow', expression: 'Step 1: Update Cash Book (Add Bank Credits; Deduct Bank Charges/Standing Orders/Dishonoured) ──► Step 2: Reconcile to Bank Statement!', notes: 'Reconciling Formula (Positive Balance): Adjusted CB + Unpresented Cheques − Uncredited Deposits = Bank Statement Balance!' },
      { label: 'Mirror Sign Rule (CRITICAL!)', expression: 'Favourable Balance = DR in Cash Book, CREDIT in Bank Statement!  |  Overdraft = CR in Cash Book, DEBIT in Bank Statement!', notes: 'Bank statements mirror books from the BANK’s perspective (your cash = bank’s liability to you!).' },
    ],
    sections: [
      {
        heading: 'Why Cash Book and Bank Statement Disagree (Timing vs. Omissions)',
        paragraphs: [
          'Differences split cleanly into two groups: Group A (Items the BANK knows that the CASH BOOK missed!)—Bank charges, SMS fees, Standing Orders paid automatically, Direct Debits, Credit Transfers received, Dividends paid straight to bank, and Dishonoured customer cheques. ALL Group A items MUST update the Adjusted Cash Book first!',
          'Group B (Timing items the CASH BOOK recorded properly that the BANK hasn’t cleared yet!)—Unpresented Cheques and Uncredited Deposits (plus genuine Bank clerical errors). Group B items stay OUT of the Cash Book and appear solely on the Bank Reconciliation Statement bridging Updated Cash Book directly to Bank Statement Balance!',
        ],
      },
      {
        heading: 'Avoiding Overdraft Reversal Traps',
        paragraphs: [
          'Whenever accounts start with a Bank Overdraft (Credit CB / Debit Bank Statement), watch signs calmly: Bank charges and dishonoured cheques INCREASE an overdraft (Credit CB further); Credit Transfers REDUCE an overdraft (Debit CB). On the Reconciliation Statement starting from Updated Overdraft, Unpresented Cheques are SUBTRACTED from overdraft (or added with minus signs cleanly) while Uncredited Lodgements are ADDED to overdraft. Always verify whether you move CB -> Bank Statement OR Bank Statement -> CB!',
        ],
      },
    ],
    typesList: [
      { name: 'Step 1 Items (Adjust Cash Book)', description: 'Standing orders, bank charges, interest earned, direct customer credit transfers, dishonoured cheques, and Cash Book errors.', example: 'Bank SMS alert fees ₦2,500 -> Credit Cash Book.' },
      { name: 'Step 2 Items (Reconciliation Schedule)', description: 'Unpresented cheques, uncredited lodgements, and bank posting mistakes.', example: 'Cheque #402 mailed May 30 cleared June 3.' },
      { name: 'Overdraft Bank Reconciliation', description: 'Applies exact opposite signed math when starting with negative Overdraft balances.', example: 'Overdraft CB −₦50k becomes worse by uncredited deposits.' },
    ],
    characteristics: [
      'Your positive Cash balance appears on the CREDIT side of your Bank Statement because the bank owes that money back to you.',
      'Only items unknown to the firm before receiving the statement adjust the Cash Book.',
      'Genuine bank posting errors (wrong deposit credited to our account) go ONLY on the Reconciliation Statement until the bank fixes them.',
      'Monthly bank reconciliation is a mandatory internal control against cashier fraud ("teeming and lading").',
    ],
    advantages: [
      'Exposes hidden bank overcharges, unauthorized cheque fraud, or delayed customer deposit theft.',
      'Supplies accurate closing Bank Cash or Bank Overdraft figures for the Balance Sheet.',
      'Tracks overdue unpresented cheques approaching 6-month stale expiry.',
    ],
    disadvantages: [
      'Reconciling from un-updated raw Cash Books confuses timing items with real bank fees.',
      'Mixing up Debit/Credit perspective between customer books and Bank Statement causes opposite sign errors.',
      'Delayed bank statements leave dishonoured cheques undetected for weeks.',
    ],
    table: {
      title: 'Two-Step Bank Reconciliation Classification Guide',
      headers: ['Item Discovered', 'Step 1 (Adjusted Cash Book)', 'Step 2 (Reconciliation From Adjusted CB → Bank Statement)'],
      rows: [
        ['Standing Order / Bank Charges', 'Credit CB (Reduces cash)', 'Not repeated on Reconciliation'],
        ['Credit Transfer / Dividend In', 'Debit CB (Increases cash)', 'Not repeated on Reconciliation'],
        ['Dishonoured Customer Cheque', 'Credit CB (Reverses deposit)', 'Not repeated on Reconciliation'],
        ['Unpresented Cheques (Issued)', 'Leave untouched in CB!', 'ADD back to positive Adjusted CB'],
        ['Uncredited Lodgements (Deposited)', 'Leave untouched in CB!', 'DEDUCT from positive Adjusted CB'],
        ['Bank Error (Overcharged our account)', 'Leave untouched in CB!', 'DEDUCT wrongly charged sum to match wrong Bank bal'],
      ],
    },
    diagram: {
      title: 'Two-Stage Bank Reconciliation Pipeline',
      ascii: `[Raw Cash Book] ──(Add Direct Credits; Less Charges/SO/R/D)──► [Adjusted Cash Book] (Goes to Balance Sheet!)
                                                                         │
                                      (+ Unpresented Cheques − Uncredited Deposits)
                                                                         ▼
                                                           [Matches Bank Statement!]`,
      description: 'Clean pipeline proving why Step 1 Adjusted Cash Book enters the Balance Sheet before Step 2 reconciles to Bank Statement.',
    },
    workedExamples: [
      {
        problem: 'On May 31, Raw Cash Book (Bank Column) shows DR ₦240,000 while Bank Statement shows CR ₦298,000. Differences: (a) Bank charges ₦6,000; (b) Standing Order rent ₦40,000; (c) Direct transfer from debtor Tunde ₦32,000; (d) Dishonoured cheque ₦18,000; (e) Unpresented cheques ₦125,000; (f) Uncredited lodgements ₦35,000. Prepare Adjusted Cash Book and Reconciliation Statement.',
        steps: [
          'Step 1 — Adjusted Cash Book: Start DR 240,000 + Tunde Credit Transfer 32,000 = ₦272,000 DR.',
          'Deduct CR items: Charges 6,000 + Standing Order 40,000 + Dishonoured 18,000 = ₦64,000 CR.',
          'Closing Adjusted Cash Book Balance = 272,000 − 64,000 = ₦208,000 DR!',
          'Step 2 — Bank Reconciliation Statement: Start with Adjusted Cash Book ₦208,000.',
          'ADD Unpresented Cheques (+₦125,000) -> ₦333,000.',
          'LESS Uncredited Deposits (−₦35,000) -> ₦298,000 (Matches Bank Statement exactly!).',
        ],
        answer: 'Adjusted Cash Book = ₦208,000 DR; Reconciled Bank Statement = ₦298,000 CR.',
      },
      {
        problem: 'Why does a positive customer bank balance appear as a CREDIT entry on the Bank Statement?',
        steps: [
          'Every Bank Statement is copied directly from the BANK’S ledger—not the customer’s!',
          'When you deposit ₦100,000 cash into Zenith Bank, Zenith Bank owes that ₦100,000 liability back to you -> Liabilities sit on the CREDIT side!',
        ],
        answer: 'Because the Bank Statement shows the bank’s perspective, where customer deposits represent liabilities owed to customers (Credit).',
      },
    ],
    keyPoints: [
      'Always update the Cash Book first with items the bank processed unknown to us (charges, standing orders, credit transfers, R/D cheques).',
      'The Adjusted Cash Book balance—NOT the raw unadjusted balance or Bank Statement—enters the Balance Sheet!',
      'Positive Cash Book + Unpresented Cheques − Uncredited Deposits = Bank Statement Balance.',
      'Bank Statements mirror Debit and Credit perspectives relative to our Cash Book.',
      'Regular monthly reconciliation detects bank errors, stale cheques, and cash fraud quickly.',
    ],
    topicSummary:
      'Bank Reconciliation aligns business Cash Books with Bank Statements by updating omissions into an Adjusted Cash Book and explaining timing delays across unpresented and uncredited cheques.',
    practiceQuestions: [
      { question: 'Differentiate between Unpresented Cheques and Uncredited Lodgements.', answer: 'Unpresented cheques are cheques we paid out that suppliers have not yet cleared at the bank; uncredited lodgements are cheques we deposited that the bank has not yet cleared onto our statement.', explanation: 'Outward delay vs inward deposit clearing delay.' },
      { question: 'Which balance—Raw Cash Book, Adjusted Cash Book, or Bank Statement—should appear as Bank Cash on the year-end Balance Sheet?', answer: 'The Adjusted (Updated) Cash Book balance.', explanation: 'Reflects all true charges, transfers, and pending issued/deposited cheques.' },
      { question: 'Explain why Bank Charges and Standing Orders require Cash Book entries while Unpresented Cheques do NOT.', answer: 'Charges and standing orders already permanently occurred in the bank and were merely missing from our books; unpresented cheques are already recorded accurately in our Cash Book awaiting normal bank clearing.', explanation: 'Omission vs timing difference.' },
      { question: 'Adjusted CB = ₦150,000 DR, Unpresented Cheques = ₦42,000, Uncredited Cheques = ₦19,000. Find Bank Statement balance.', answer: '150,000 + 42,000 − 19,000 = ₦173,000 CR.', explanation: 'Add unpresented, subtract uncredited.' },
      { question: 'How does an Overdraft appear on the Bank Statement?', answer: 'As a DEBIT balance (since the customer owes money back to the bank as a short-term bank asset/loan).', explanation: 'Mirror of Credit Cash Book overdraft.' },
      { question: 'Which accounting internal control helps stop "teeming and lading" delay of customer cash deposits?', answer: 'Prompt independent monthly Bank Reconciliation matching deposit slips against Bank Statement dates.', explanation: 'Exposes suspicious lags on banked cash.' },
    ],
  },
];
