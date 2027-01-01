import type { ExtraSubjectTopic } from '../../types';

export const BOOK_KEEPING_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-book-keeping-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'First Term',
    order: 1,
    title: 'Source Documents & Subsidiary Books',
    summary: 'Overview of the Book-Keeping Cycle: Verifying Business Papers (Invoices, Receipts, Credit Notes) and Recording Daily Transactions Chronologically in Books of Prime Entry.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every Naira flowing into a supermarket till or out of a bakery’s bank account starts its journey NOT inside final balance sheets, but on real paper or digital **Source Documents**—invoices, receipts, vouchers, and credit notes! Book-keepers capture those first verified traces chronologically inside **Subsidiary Books (Books of Original Entry)** so nothing gets forgotten, altered, or double-counted before reaching the Ledger.',
    definitions: [
      { term: 'Book Keeping', meaning: 'The systematic, chronological recording of verifiable financial transactions in monetary terms inside books of original entry and ledgers so true profit and financial position can be measured.' },
      { term: 'Source Document', meaning: 'Original physical or electronic evidence proving a business transaction actually occurred—such as a sales invoice, official cash receipt, cheque counterfoil, or petty cash voucher.' },
      { term: 'Subsidiary Book (Day Book)', meaning: 'Specialized book of prime entry grouping similar day-to-day credit or cash transactions before summarized posting to the Ledger (e.g., Sales Day Book, Purchases Day Book, Cash Book).' },
      { term: 'Audit Trail', meaning: 'Unbroken traceable link connecting any final report figure cleanly back through ledger postings and day-book pages straight to its original signed source document.' },
      { term: 'Folio Column', meaning: 'Cross-reference page/account code printed inside journals and ledgers enabling book-keepers to jump swiftly between paired entries.' },
    ],
    formulas: [
      { label: 'Core Book-Keeping Pipeline', expression: 'Source Document  ──▶  Subsidiary Book (Prime Entry)  ──▶  Ledger (Double Entry)  ──▶  Trial Balance  ──▶  Final Accounts', notes: 'Never skip the Source Document check—no document means no verified audit proof!' },
      { label: 'Trade vs. Cash Discount Timing', expression: 'Trade Discount = Deducted RIGHT ON Invoice (Never Entered in Accounts!)   |   Cash Discount = Recorded Only When Settled Early!', notes: 'Books record strictly the net invoice figure after Trade Discount!' },
    ],
    sections: [
      {
        heading: 'Why Subsidiary Books Protect High-Volume Nigerian Businesses',
        paragraphs: [
          'Imagine an Aba wholesale fabric shop making 140 credit sales every market afternoon! Entering every single invoice directly into the General Ledger individually would bloat accounts into unreadable clutter and invite clerical blunders. Instead, **Subsidiary Books** sort routine transactions immediately by family: **Sales Day Book** captures credit sales ONLY, **Purchases Day Book** captures credit goods bought for resale ONLY, **Returns Inwards & Outwards Books** log damaged goods sent back, **Cash Book** handles cash/bank flows, and **General Journal** handles non-routine items!',
          'Even better, division of labour blossoms immediately: one clerk posts credit sales, another reconciles supplier invoices, and at month-end ONLY **one clean monthly total** transfers to Sales Account or Purchases Account—saving hours while keeping crystal-clear audit trails!',
        ],
      },
      {
        heading: 'Seven Classic Subsidiary Books & Their Matching Source Documents',
        paragraphs: [
          'Every prime-entry book pairs strictly with its authoritative source paper: **Sales Day Book ← Outgoing Credit Sales Invoices**; **Purchases Day Book ← Incoming Supplier Invoices**; **Returns Inwards Book ← Credit Notes Issued to Customers**; **Returns Outwards Book ← Credit Notes Received from Suppliers (backed by our Debit Note)**; **Cash Book ← Receipts, Bank Tellers & Cheque Stubs**; **Petty Cash Book ← Signed Petty Cash Vouchers**; and **Journal Proper ← Board Minutes / Asset Purchase Deeds**.',
        ],
      },
    ],
    typesList: [
      { name: 'Credit Goods Day Books', description: 'Sales Day Book, Purchases Day Book, Returns Inwards Book, Returns Outwards Book.', example: 'Strictly credit trades of resale stock—NEVER cash sales or office furniture purchases!' },
      { name: 'Cash & Bank Prime Books', description: 'Single, Two-, Three-Column Cash Books and Imprest Petty Cash Book.', example: 'Functions simultaneously as BOTH Subsidiary Book AND Ledger Cash/Bank accounts!' },
      { name: 'General Journal (Journal Proper)', description: 'Captures credit fixed-asset buys, opening balances, error corrections, and bad-debt write-offs.', example: 'Buying a delivery van on credit from Toyota Nigeria.' },
    ],
    characteristics: [
      'Transactions enter Subsidiary Books strictly in chronological date order BEFORE ledger posting.',
      'Cash Book uniquely wears two hats: both Book of Prime Entry AND part of the Ledger.',
      'Credit fixed-asset purchases (e.g., delivery vans or laptops) go to the Journal Proper—NEVER the Purchases Day Book!',
      'Sequential pre-numbered invoices and vouchers deter secret missing pages or fraud.',
    ],
    advantages: [
      'Relieves the General Ledger of thousands of noisy individual invoice lines.',
      'Enables clear task specialization across accounting clerks with faster error localization.',
      'Preserves indisputable paper/digital evidence (**audit trail**) for tax audits and banks.',
    ],
    disadvantages: [
      'Misclassifying a cash sale inside the Sales Day Book duplicates revenue twice.',
      'Recording a credit office laptop inside Purchases Day Book falsely inflates resale inventory cost.',
      'Losing unstamped loose receipts weakens tax deductions and encourages petty theft.',
    ],
    table: {
      title: 'Mapping All Seven Subsidiary Books to Exact Source Documents',
      headers: ['Subsidiary Book', 'Transactions Captured', 'Authoritative Source Document'],
      rows: [
        ['Sales Day Book', 'Credit sales of goods/stock only', 'Copies of outgoing Sales Invoices'],
        ['Purchases Day Book', 'Credit purchases of goods for resale', 'Incoming Supplier Invoices'],
        ['Returns Inwards Book', 'Goods returned BY credit customers', 'Copies of Credit Notes Issued'],
        ['Returns Outwards Book', 'Goods returned TO credit suppliers', 'Credit Notes Received from Suppliers'],
        ['Cash Book', 'All cash & bank receipts/payments', 'Receipts, Pay-in slips, Cheque counterfoils'],
        ['Petty Cash Book', 'Small daily expenses (stamps, tea, bus)', 'Signed Petty Cash Vouchers'],
        ['General Journal', 'Opening entries, fixed assets on credit, errors', 'Contracts, Board resolutions, Asset invoices'],
      ],
    },
    diagram: {
      title: 'From Transaction Evidence to Trial Balance',
      ascii:
        '  [Invoice / Receipt / Credit Note]  ──▶  [7 Subsidiary Books (Chronological)]\n' +
        '                                                   │ (Individual Dr/Cr + Monthly Totals)\n' +
        '                                                   ▼\n' +
        '  [Income Statement & Balance Sheet]  ◀──  [Trial Balance]  ◀──  [General & Personal Ledgers]',
      description: 'End-to-end flow showing source verification feeding specialized day books before ledger classification.',
    },
    workedExamples: [
      {
        problem: 'A stationery shop buys 200 cartons of exercise books on credit from Apex Paper Mill (₦400,000), sells ₦45,000 pens for immediate cash, and buys a delivery motorcycle on credit from Star Motors (₦950,000). Assign each item to the EXACT Subsidiary Book.',
        steps: [
          '1. 200 cartons of resale exercise books on credit → **Purchases Day Book** (supported by Apex Paper Mill’s invoice).',
          '2. ₦45,000 cash pen sales → **Cash Book** (Debit/Receipt side, NOT Sales Day Book!).',
          '3. Delivery motorcycle on credit (a fixed non-current asset, NOT stock for resale!) → **General Journal (Journal Proper)**.',
        ],
        answer: '(1) Purchases Day Book; (2) Cash Book (Dr); (3) General Journal.',
      },
      {
        problem: 'Goods invoiced to Okoro Stores at ₦100,000 list price carry a 10% Trade Discount. What exact net amount enters the Sales Day Book?',
        steps: [
          'Trade Discount = 10% × ₦100,000 = ₦10,000.',
          'Trade discounts come straight OFF the invoice before posting and NEVER sit in ledger discount accounts.',
        ],
        answer: '₦90,000 net enters the Sales Day Book.',
      },
    ],
    keyPoints: [
      'Book keeping moves strictly from verified Source Documents → Subsidiary Books → Ledgers → Final Accounts.',
      'Credit Day Books record credit trade in resale goods ONLY—never cash deals or fixed assets.',
      'Deduct Trade Discount directly on the invoice; track Cash Discount inside Three-Column Cash Books upon early settlement.',
      'The Cash Book acts simultaneously as Prime Entry Book AND Cash/Bank Ledger account.',
      'Clean folio cross-referencing preserves a rock-solid audit trail.',
    ],
    topicSummary: 'Source documents authenticate every business event chronologically inside seven specialized subsidiary books, protecting businesses against lost entries, misclassified assets, and weak financial audit trails.',
    practiceQuestions: [
      { question: 'Name all seven classic Subsidiary Books of Original Entry.', answer: 'Sales Day Book, Purchases Day Book, Returns Inwards Book, Returns Outwards Book, Cash Book, Petty Cash Book, and General Journal.', explanation: 'Each handles a distinct transaction stream.' },
      { question: 'Which source document backs entries in the Returns Inwards Book?', answer: 'Copies of Credit Notes issued to credit customers returning goods.', explanation: 'A credit note reduces what the customer owes.' },
      { question: 'Why does buying an office printer on credit go to the General Journal instead of Purchases Day Book?', answer: 'Because the printer is a non-current fixed asset for office use, NOT inventory bought for resale.', explanation: 'Purchases Day Book strictly tracks resale goods.' },
      { question: 'State one unique dual feature of the Cash Book.', answer: 'It serves both as a Book of Prime Entry AND directly as the Cash/Bank accounts in the Ledger.', explanation: 'No duplicate Ledger Cash account is needed.' },
      { question: 'How is a 15% Trade Discount treated when entering an invoice in the Sales Day Book?', answer: 'Deducted immediately on the invoice so only the net 85% figure enters the Sales Day Book (no separate ledger entry).', explanation: 'Trade discounts are pricing adjustments, unlike settlement cash discounts.' },
      { question: 'What is an “Audit Trail” in book keeping?', answer: 'The verifiable unbroken chain linking ledger balances back through day-book folios to original signed source documents.', explanation: 'Essential for internal fraud checks and tax audits.' },
    ],
  },
  {
    id: 'sss-book-keeping-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'First Term',
    order: 2,
    title: 'Purpose & Users of Book Keeping',
    summary: 'Distinguishing Book Keeping vs Accounting, Primary Objectives of Keeping Financial Records & Decision Needs of Internal and External Users.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Many skilled Nigerian tailors, vulcanizers, and provision-store owners work twelve exhausting hours daily yet mysteriously run out of restocking cash by December! Why? Mixing till cash with personal pocket money leaves owners blind! **Book Keeping** provides clean factual records revealing whether a venture truly earns profit, who owes money, and what every stakeholder—owners, banks, FIRS tax officers, and investors—needs to decide wisely.',
    definitions: [
      { term: 'Book Keeping vs. Accounting', meaning: 'Book Keeping is the daily mechanical recording & classifying of transactions; Accounting builds higher—analyzing, interpreting, auditing, and reporting financial statements for strategic decisions.' },
      { term: 'Internal Users', meaning: 'Decision-makers operating INSIDE the enterprise—owners/proprietors, boards of directors, managers, and unionized employees.' },
      { term: 'External Users', meaning: 'Interested outside parties relying on published reports—commercial banks/lenders, trade suppliers, customers, government tax authorities (FIRS/LIRS), and prospective investors.' },
      { term: 'Stewardship', meaning: 'Accountability by hired managers proving to owners/shareholders that entrusted business money was spent honestly and productively.' },
      { term: 'Going Concern', meaning: 'Fundamental assumption that a properly recorded business has capacity to keep operating stably into the foreseeable future without forced liquidation.' },
    ],
    formulas: [
      { label: 'Core Financial Purpose Triad', expression: 'True Net Profit (Performance)  +  Net Worth (Position)  +  Cash Flow Control (Liquidity)', notes: 'Profitable paper businesses still collapse if cash runs dry before suppliers get paid!' },
      { label: 'Book Keeping → Accounting Ladder', expression: 'Book Keeper (Accurate Daily Entries → Trial Balance)  ──▶  Accountant (Adjustments, Analysis & Strategic Advice)', notes: 'Garbage book-keeping entries poison even the smartest chartered accountant’s balance sheet!' },
    ],
    sections: [
      {
        heading: 'Six Core Purposes of Systematic Book Keeping',
        paragraphs: [
          'Sound book keeping rescues enterprises from costly guesswork across six vital fronts: **1. Measuring True Profit or Loss** accurately rather than guessing from full cash drawers; **2. Tracking Debtors & Creditors** so forgotten customer debts never slip uncollected; **3. Controlling Theft & Shrinkage** by spotting unexplained cash or inventory leaks promptly; **4. Supporting Tax Compliance** cleanly with **FIRS / State IRS** assessments without arbitrary penalties; **5. Unlocking Bank Credit** using clean historical ledgers when seeking expansion loans; and **6. Enabling Business Valuation** cleanly before admitting partners or selling out!',
        ],
      },
      {
        heading: 'What Different Internal & External Users Check in Financial Records',
        paragraphs: [
          'Every stakeholder reads financial statements with sharp specific questions: **Proprietors & Shareholders** check net return on invested capital; **Managers** compare departmental costs and stock turnover; **Employees** inspect profit stability to negotiate fair wages and pension security; **Banks** inspect liquidity ratios and loan collateral; **Trade Creditors (Suppliers)** check prompt bill-paying ability before granting 60-day credit; and **Tax Authorities** calculate lawful Company Income Tax (**CIT**) and **VAT**.',
        ],
      },
    ],
    typesList: [
      { name: 'Internal Information Users', description: 'Owners, executive managers, department heads, internal auditors, employees.', example: 'Branch manager checking which bakery loaf size yields highest margin.' },
      { name: 'Financial & Trade External Users', description: 'Commercial banks, microfinance lenders, trade creditors, equity investors.', example: 'Bank loan officer reviewing 2-year cash flow before approving a ₦5m tractor loan.' },
      { name: 'Regulatory & Public Users', description: 'FIRS, State Internal Revenue Service, CAC, financial analysts, community.', example: 'FIRS inspector auditing VAT collections against issued sales invoices.' },
    ],
    characteristics: [
      'Book keeping records ONLY transactions measurable reliably in monetary Naira/currency terms.',
      'Good records follow objectivity (verifiable bills, not wishful guesses) and timeliness.',
      'Separating business money strictly from owner personal spending (**Business Entity Concept**) is Step #1.',
      'Small businesses fail far more often from unmonitored drawings/cash chaos than lack of customers.',
    ],
    advantages: [
      'Reveals profitable products cleanly so owners double down on winners and cut money-losing lines.',
      'Stops embarrassing disputes with loyal suppliers and customers over forgotten part-payments.',
      'Qualifies SMEs smoothly for formal CBN/BOI low-interest credit and public contracts.',
    ],
    disadvantages: [
      'Maintaining paper books inconsistently wastes time if totals never reconcile weekly.',
      'Purely historical Naira numbers miss qualitative factors like sudden staff morale drops or loyal customer goodwill.',
      'Inflation can distort historic original machine costs unless adjusted carefully in accounting.',
    ],
    table: {
      title: 'Key Users of Book-Keeping Records & Their Specific Decisions',
      headers: ['User Group', 'Category', 'Primary Question Answered by Records'],
      rows: [
        ['Owner / Shareholders', 'Internal', 'Is my capital growing safely vs safer bank deposits? Can I expand?'],
        ['Managers', 'Internal', 'Which expenses spiked abnormally, and are branches hitting budgets?'],
        ['Employees / Unions', 'Internal', 'Is the employer profitable enough for fair raises and job security?'],
        ['Banks / Lenders', 'External', 'Can this company repay loan principal + interest punctually?'],
        ['Trade Suppliers', 'External', 'Can they settle 30-day credit invoices without defaulting?'],
        ['Tax Officers (FIRS)', 'External', 'Are reported profits, VAT, and PAYE deductions mathematically accurate?'],
      ],
    },
    diagram: {
      title: 'Book Keeping at the Heart of Stakeholder Decisions',
      ascii:
        '                 ┌──▶ [Owners & Managers] (Strategy & Profit)\n' +
        '  [CLEAN LEDGER  ├──▶ [Banks & Suppliers] (Loans & Trade Credit)\n' +
        '    RECORDS!]    ├──▶ [Employees]         (Job & Wage Stability)\n' +
        '                 └──▶ [FIRS & Regulators] (Fair Lawful Tax)',
      description: 'Hub diagram showing how one verified set of book-keeping records feeds distinct decisions for internal and external users.',
    },
    workedExamples: [
      {
        problem: 'A salon owner takes ₦15,000 straight out of the cash drawer daily for family groceries and school fees without recording anything, then blames her stylist when restock shampoo money vanishes. Identify the broken rule and fix.',
        steps: [
          'Broken rule: Violating the **Business Entity Concept** by mixing private owner drawings directly with enterprise till cash unrecorded.',
          'Fix: Open a separate business bank/cash till, pay the owner a fixed weekly wage or record every personal cash withdrawal strictly under **Drawings Account**, and issue receipts daily.',
        ],
        answer: 'Violation of Business Entity separation; record all owner personal cash taken strictly as **Drawings** and separate business vs personal purses.',
      },
      {
        problem: 'Classify each user cleanly as Internal or External and give one thing they inspect: (a) Zenith Bank credit officer, (b) Factory warehouse manager, (c) FIRS tax auditor.',
        steps: [
          '(a) Zenith Bank credit officer = **External** (checks liquidity, collateral, cash-flow loan repayment capacity).',
          '(b) Factory warehouse manager = **Internal** (checks inventory shrinkage, unit costs, supplier lead times).',
          '(c) FIRS tax auditor = **External** (verifies taxable profits and VAT output/input accuracy).',
        ],
        answer: '(a) External — loan repayment capacity; (b) Internal — stock cost control; (c) External — statutory tax accuracy.',
      },
    ],
    keyPoints: [
      'Book keeping systematically records verifiable daily monetary transactions; Accounting interprets and audits them.',
      'Accurate records determine true net profit, guard cash flow, track debtors/creditors, and deter theft.',
      'Internal users (owners, managers, employees) manage operations; External users (banks, suppliers, FIRS, investors) evaluate trust and tax.',
      'Business money must NEVER mingle unrecorded with owner personal pocket spending (**Business Entity Concept**).',
      'Reliable books unlock lower-cost formal SME bank loans.',
    ],
    topicSummary: 'Systematic book keeping separates business finances from personal funds, answers vital profit and liquidity questions, and equips internal managers and external lenders, suppliers, and regulators with trustworthy numbers.',
    practiceQuestions: [
      { question: 'Differentiate clearly between Book Keeping and Accounting.', answer: 'Book Keeping systematically records daily monetary transactions into prime books and ledgers; Accounting designs systems, adjusts statements, audits, and interprets data for strategic decisions.', explanation: 'Book keeping supplies the accurate raw base for accounting.' },
      { question: 'List four practical benefits a Nigerian SME gains by maintaining clean financial books.', answer: 'Knows true profit/loss, tracks customer debtors accurately, prevents staff cash pilferage, and qualifies for formal bank credit/smooth tax filing.', explanation: 'Eliminates blind cash-drawer guesswork.' },
      { question: 'Classify into Internal vs External users: Proprietors, Trade Creditors, Employees, Commercial Banks.', answer: 'Internal: Proprietors, Employees; External: Trade Creditors, Commercial Banks.', explanation: 'Membership inside daily enterprise governance determines classification.' },
      { question: 'Why does a supplier care to check a buyer’s book-keeping ratios before granting credit?', answer: 'To verify whether the buyer holds enough liquid cash/receivables to settle invoices on time rather than defaulting.', explanation: 'Protects suppliers from bad-debt collapse.' },
      { question: 'What is the Business Entity Concept in plain practical terms?', answer: 'Treating the enterprise’s cash, assets, and debts completely separately from the owner’s private household wallet.', explanation: 'Personal cash taken out must be logged as Drawings.' },
      { question: 'Why can non-monetary facts like “kindest cashier smile” not appear directly in ledgers?', answer: 'Under the Money Measurement Concept, accounting records only events expressible objectively in currency terms.', explanation: 'Keeps ledgers verifiable rather than subjective.' },
    ],
  },
  {
    id: 'sss-book-keeping-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'First Term',
    order: 3,
    title: 'Accounting Equation (A = C + L)',
    summary: 'Fundamental Balance Sheet Equation (Assets = Capital + Liabilities), Net Worth Calculation, Effects of Revenues, Expenses & Drawings on Capital.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every Balance Sheet ever printed on Earth—from a roadside kiosk to Dangote Cement—balances down to the very last kobo because of ONE unbreakable mathematical law: **Assets = Capital + Liabilities**! Every single naira of resource inside a business (**Asset**) had to come either from the owner (**Capital**) or from outside lenders and suppliers (**Liabilities**). Watch how every transaction keeps that seesaw locked in permanent balance!',
    definitions: [
      { term: 'Asset', meaning: 'Any economic resource owned and controlled by the business expected to bring future benefit—divided into Non-Current/Fixed Assets (land, delivery van, machinery) and Current Assets (stock, debtors, bank, cash).' },
      { term: 'Capital (Owner’s Equity)', meaning: 'The owner’s residual financial stake invested in the business—rising with fresh capital injections and **Net Profit**, and falling with **Net Loss** or personal **Drawings**.' },
      { term: 'Liability', meaning: 'Present financial obligations owed by the business to outside parties—split into Non-Current (long-term bank loans) and Current Liabilities (trade creditors, bank overdraft, accrued bills).' },
      { term: 'Expanded Accounting Equation', meaning: 'Assets  =  Opening Capital  +  Net Profit (Income − Expenses)  −  Drawings  +  Liabilities.' },
      { term: 'Working Capital', meaning: 'Day-to-day operational liquidity measuring short-term solvency: **Current Assets − Current Liabilities**.' },
    ],
    formulas: [
      { label: 'Classic Accounting Equation', expression: 'Assets (A)  =  Capital (C)  +  Liabilities (L)     ⇒     C  =  A − L     |     L  =  A − C', notes: 'Every dual transaction shifts AT LEAST two elements (or two items on the Asset side) so equality NEVER breaks!' },
      { label: 'Capital Update & Profit Link', expression: 'Closing Capital  =  Opening Capital  +  Additional Capital  +  Profit (or − Loss)  −  Drawings', notes: 'Revenue increases Capital; Expenses and Drawings decrease Capital!' },
    ],
    sections: [
      {
        heading: 'Why Assets Always Equal Capital Plus Liabilities (Dual Aspect)',
        paragraphs: [
          'Suppose Amina starts a tailoring studio with **₦500,000 cash**: Business Assets (Cash) = ₦500,000, and Capital = ₦500,000 (**500k = 500k + 0**). Next she buys a **₦200,000 sewing machine** paying cash: Asset Cash drops to ₦300,000 while Asset Machinery rises ₦200,000 (**300k + 200k = 500k**—total Assets unchanged!). Then she buys **₦100,000 Ankara fabric on credit**: Inventory Asset jumps +₦100,000 while Creditor Liability jumps +₦100,000 (**600k = 500k + 100k**—STILL balanced!).',
          'Notice all **three patterns**: (1) An Asset increases while Capital/Liability increases; (2) An Asset decreases while Liability/Capital decreases (paying a creditor with bank cash!); or (3) One Asset swaps smoothly into another Asset (buying furniture by cheque).',
        ],
      },
      {
        heading: 'How Revenues, Expenses, Drawings & Working Capital Fit In',
        paragraphs: [
          'Whenever Amina stitches dresses for **₦60,000 cash**, Asset Cash rises +₦60,000 and Revenue swells Owner’s Capital by **+₦60,000**! Paying **₦15,000 electricity bill** drops Cash by −₦15,000 and trims Capital by **−₦15,000**. And if Amina withdraws **₦20,000 cash** for personal use (**Drawings**), Asset Cash falls −₦20,000 and Capital falls **−₦20,000** (note: Drawings are NEVER business expenses—they simply return equity to the owner!).',
          'Checking **Working Capital (Current Assets − Current Liabilities)** ensures short-term bills never crush a solvent owner whose cash sits tied up in buildings.',
        ],
      },
    ],
    typesList: [
      { name: 'Non-Current (Fixed) vs. Current Assets', description: 'Held >1 year for operations (Land, Van, Equipment) vs cycling into cash ≤12 months (Inventory, Debtors, Bank, Cash).', example: 'Delivery van = Fixed Asset; Stock of bottled water = Current Asset.' },
      { name: 'Non-Current vs. Current Liabilities', description: 'Debts due >1 year (5-year Mortgage/BOI Loan) vs debts due ≤1 year (Creditors, Bank Overdraft).', example: '30-day unpaid supplier bill = Current Liability.' },
      { name: 'Owner’s Equity Shifts', description: 'Increases via Capital added + Revenues; decreases via Expenses + Drawings.', example: 'Taking goods home for family lunch increases Drawings (drops Capital!).' },
    ],
    characteristics: [
      'A = C + L holds true continuously after EVERY single business transaction—no exceptions.',
      'Revenues raise Capital; Expenses and Drawings lower Capital.',
      'Drawings reduce Owner’s Equity directly on the Capital section rather than inflating Profit & Loss expenses.',
      'Paying off a Trade Creditor shrinks BOTH Assets (Bank/Cash) and Liabilities (Creditors) equally—Capital stays unchanged!',
    ],
    advantages: [
      'Provides an instant arithmetic error-detector across every balance sheet statement.',
      'Lets owners compute hidden missing figures (e.g., Capital = Assets − Liabilities; Profit via Statement of Affairs!).',
      'Explains instinctively why Debit = Credit in double-entry book keeping!',
    ],
    disadvantages: [
      'Pure balance totals do NOT distinguish strong liquid cash from slow dusty unsold inventory without checking Working Capital.',
      'Omitting an accrued expense leaves Assets equal to stated C + L only until creditors demand payment.',
      'Forgetting Drawings understates true business profit or overstates closing equity.',
    ],
    table: {
      title: 'Step-by-Step Impact of 5 Transactions on A = C + L',
      headers: ['Transaction', 'Assets Change', 'Capital Change', 'Liabilities Change', 'Still Balanced?'],
      rows: [
        ['1. Owner invests ₦500k bank', '+₦500k Bank', '+₦500k Capital', '0', '500k = 500k + 0 ✓'],
        ['2. Buys van ₦300k by cheque', '−₦300k Bank, +₦300k Van', '0', '0', '500k = 500k + 0 ✓'],
        ['3. Buys goods ₦80k on credit', '+₦80k Inventory', '0', '+₦80k Creditors', '580k = 500k + 80k ✓'],
        ['4. Pays Creditor ₦50k cash', '−₦50k Cash', '0', '−₦50k Creditors', '530k = 500k + 30k ✓'],
        ['5. Owner takes ₦20k Drawings', '−₦20k Cash', '−₦20k (Drawings)', '0', '510k = 480k + 30k ✓'],
      ],
    },
    diagram: {
      title: 'The Unbreakable Accounting Balance Scale',
      ascii:
        '      [ ASSETS (What We Own & Are Owed) ]       [ CAPITAL (Owner) + LIABILITIES (Outsiders) ]\n' +
        '      ===================================   ===   ===========================================\n' +
        '        Land + Vans + Stock + Bank + Cash    =    Equity + Profit − Drawings  +  Loans + Creditors',
      description: 'Visual seesaw showing total enterprise resources balanced identically against internal owner equity plus external claims.',
    },
    workedExamples: [
      {
        problem: 'Chinedu Traders holds Building ₦4,000,000, Equipment ₦850,000, Inventory ₦600,000, Debtors ₦250,000, Cash at Bank ₦300,000, Trade Creditors ₦420,000, and Bank Loan ₦1,500,000. Calculate (a) Total Assets, (b) Total Liabilities, and (c) Capital.',
        steps: [
          '(a) Total Assets = 4,000,000 + 850,000 + 600,000 + 250,000 + 300,000 = ₦6,000,000.',
          '(b) Total Liabilities = 420,000 + 1,500,000 = ₦1,920,000.',
          '(c) Capital = Assets − Liabilities = 6,000,000 − 1,920,000 = ₦4,080,000.',
        ],
        answer: 'Total Assets = ₦6,000,000; Total Liabilities = ₦1,920,000; Capital = ₦4,080,000.',
      },
      {
        problem: 'A shop began the year with Opening Capital ₦900,000. During the year the owner added ₦150,000 extra cash, took ₦80,000 goods for home use, and ended with Total Assets ₦1,450,000 and Creditors ₦220,000. Find Net Profit for the year!',
        steps: [
          'Closing Capital = Closing Assets − Closing Liabilities = 1,450,000 − 220,000 = ₦1,230,000.',
          'Use Capital Equation: Closing Capital = Opening Capital + Extra Capital + Net Profit − Drawings.',
          '1,230,000 = 900,000 + 150,000 + Net Profit − 80,000 = 970,000 + Net Profit.',
          'Net Profit = 1,230,000 − 970,000 = ₦260,000.',
        ],
        answer: 'Net Profit for the year = ₦260,000.',
      },
    ],
    keyPoints: [
      'The bedrock equation A = C + L balances after every valid business transaction without fail.',
      'Re-arrange seamlessly: C = A − L (Net Worth) and L = A − C.',
      'Assets split into Non-Current (long-term operational) and Current (convertible to cash within 12 months).',
      'Revenues grow Capital; Business Expenses and personal Drawings shrink Capital.',
      'Working Capital (Current Assets − Current Liabilities) safeguards daily short-term bill survival.',
    ],
    topicSummary: 'The Accounting Equation (Assets = Capital + Liabilities) mirrors the dual origin of every resource owned by an enterprise, powering error-free double-entry posting, net worth checks, and incomplete-record profit calculations.',
    practiceQuestions: [
      { question: 'Write the three algebraic forms of the fundamental Accounting Equation.', answer: 'A = C + L; C = A − L; L = A − C.', explanation: 'Relates business resources to owner equity and external debt.' },
      { question: 'If Total Assets = ₦1,800,000 and Owner Capital = ₦1,250,000, calculate Total Liabilities.', answer: '₦550,000 (1,800,000 − 1,250,000).', explanation: 'L = A − C.' },
      { question: 'State the effect on A, C, and L when a business pays off a supplier ₦40,000 by bank transfer.', answer: 'Assets (Bank) decrease by ₦40,000 AND Liabilities (Creditors) decrease by ₦40,000; Capital remains unchanged.', explanation: 'Both sides drop identically.' },
      { question: 'Classify into Asset or Liability: Bank Overdraft, Trade Debtors, Delivery Van, Prepaid Rent.', answer: 'Bank Overdraft = Current Liability; Trade Debtors, Delivery Van, Prepaid Rent = Assets.', explanation: 'Prepaid rent represents future right/benefit still owed to the business.' },
      { question: 'Given Opening Capital ₦500k, Closing Capital ₦680k, Drawings ₦70k, and zero new capital introduced, calculate Net Profit.', answer: '₦250,000 (680k + 70k − 500k).', explanation: 'Adding back owner Drawings reveals total profit generated.' },
      { question: 'How is Working Capital calculated, and why do managers monitor it?', answer: 'Working Capital = Current Assets − Current Liabilities; ensures enough short-term cash/receivables exist to settle near-term bills cleanly.', explanation: 'Prevents illiquid insolvency.' },
    ],
  },
  {
    id: 'sss-book-keeping-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'First Term',
    order: 4,
    title: 'Source Documents & Business Papers',
    summary: 'Inspecting & Preparing Invoices, Pro-Forma Invoices, Cash Receipts, Debit & Credit Notes, Statements of Account, Bank Tellers, Vouchers & Cheque Stubs.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Imagine an auditor stepping into your office asking, “Prove you actually spent ₦380,000 on diesel rather than pocketing the money!” Memory and handshakes fail instantly—only neatly filed, dated, authorized **Source Documents** speak cleanly! Knowing the exact purpose and direction of **Invoices vs Statements**, **Debit Notes vs Credit Notes**, and **Cheque Counterfoils** stops expensive billing errors before cash leaves the bank.',
    definitions: [
      { term: 'Invoice', meaning: 'Commercial credit bill issued by a seller to a buyer specifying exact item quantities, unit prices, Trade Discount, net total owed, payment terms (e.g., E. & O.E.), and VAT.' },
      { term: 'Pro-Forma Invoice', meaning: 'Preliminary quotation invoice sent BEFORE delivery or payment—often for customs clearance or advance cash-before-delivery orders; creates ZERO accounting debt yet!' },
      { term: 'Credit Note vs. Debit Note', meaning: 'Credit Note (often printed red!) reduces a customer’s balance (issued for goods returned, packaging empties, or overcharge); Debit Note asks a seller for a reduction or charges an extra undercharge.' },
      { term: 'Statement of Account', meaning: 'Monthly periodic summary sent by supplier to customer showing opening balance, all invoices, credit notes, payments received, and final net balance due.' },
      { term: 'Receipt & Petty Cash Voucher', meaning: 'Receipt proves immediate cash/transfer settlement; Petty Cash Voucher authorizes minor till cash payout signed by both claimant and supervisor.' },
    ],
    formulas: [
      { label: 'Invoice Net Value Calculation', expression: 'Gross Invoice Value  −  Trade Discount (%)  +  Delivery / VAT (if applicable)  =  Net Invoice Payable', notes: 'Look for “E. & O.E.” (Errors and Omissions Excepted) allowing genuine clerical corrections via Debit/Credit Notes!' },
      { label: 'Credit vs. Debit Note Memory Trick', expression: 'Seller Issues CREDIT Note  ──▶  CREDITS (Reduces) Buyer’s Balance!   |   Buyer Sends DEBIT Note  ──▶  Requests Credit Reduction!', notes: 'Credit Notes ALWAYS enter Returns Books—Debit Notes NEVER make direct final ledger entries until the Credit Note arrives!' },
    ],
    sections: [
      {
        heading: 'Distinguishing Everyday Trade Papers Clearly',
        paragraphs: [
          'New clerks frequently confuse three similar-looking documents: an **Invoice** notifies the buyer of a single completed **credit** delivery (whereas a **Cash Receipt** covers immediate cash settlement and a **Delivery Note / Waybill** lists item counts without prices for lorry drivers & warehouse checkers!). A **Pro-Forma Invoice** looks just like a real invoice yet carries the stamp “PRO-FORMA”—meaning NO goods shipped and NO ledger debt exists yet!',
          'At month-end, the seller mails a **Statement of Account** summarizing every Invoice, Credit Note, and Cheque received so the buyer can cross-check their Purchases Ledger smoothly before transferring payment.',
        ],
      },
      {
        heading: 'Why Credit Notes & Debit Notes Balance Billing Adjustments',
        paragraphs: [
          'Suppose Joy Wholesalers billed Obi Mart **₦120,000** for 10 cartons of milk, yet Obi finds **2 leaking cartons worth ₦24,000** upon unloading and returns them! Obi sends a polite **Debit Note** notifying Joy he is debiting/reducing their supplier account; Joy verifies the damaged cartons and issues a formal **Credit Note for ₦24,000**—which Joy enters into her **Returns Inwards Book** while Obi enters the exact same Credit Note into his **Returns Outwards Book**!',
          'Conversely, if Joy accidentally under-billed Obi **₦10,000 instead of ₦18,000** on a carton, Joy sends a supplementary invoice or **Debit Note for ₦8,000** upward!',
        ],
      },
    ],
    typesList: [
      { name: 'Buying & Credit Billing Docs', description: 'Purchase Order (request), Delivery Note (quantity proof), Sales/Purchase Invoice (credit debt), Pro-Forma Invoice (quote).', example: 'Inspecting Waybill against actual cartons BEFORE signing!' },
      { name: 'Adjustment & Reconciliation Docs', description: 'Credit Note (reduction granted), Debit Note (reduction claimed / undercharge notice), Monthly Statement of Account.', example: 'Red-ink Credit Note reducing customer debt by ₦15,000 for returned empties.' },
      { name: 'Banking & Internal Cash Docs', description: 'Official Receipt, Bank Pay-in Slip (Teller), Cheque & Counterfoil Stub, Petty Cash Voucher.', example: 'Filling cheque stub details BEFORE detaching cheque so Bank book entries never slip!' },
    ],
    characteristics: [
      'A Pro-Forma Invoice NEVER enters the Sales Day Book or Ledger until goods actually ship with a real Invoice.',
      '“E. & O.E.” reserves the issuer’s legal right to amend honest math mistakes afterward.',
      'Credit Notes typically print in distinctive red ink so clerks never mistake them for positive charges!',
      'Cash Receipts belong in the Cash Book—Invoices belong in Credit Day Books.',
    ],
    advantages: [
      'Prevents duplicate payments, unverified petty-cash theft, and customer billing arguments.',
      'Monthly Statements of Account catch misplaced invoices swiftly between supplier and buyer.',
      'Waybill checks at warehouse gates stop paid-for stock from disappearing off delivery vans.',
    ],
    disadvantages: [
      'Mistakenly entering BOTH a Pro-Forma Invoice AND the final Invoice doubles recorded sales falsely!',
      'Forgetting to fill cheque counterfoils leaves unexplained bank deductions at month-end.',
      'Accepting unnumbered handwritten scraps fails VAT and FIRS tax audits completely.',
    ],
    table: {
      title: 'Business Source Documents: Issuer, Direction & Ledger Trigger',
      headers: ['Document', 'Who Issues It?', 'Does It Trigger Ledger Entry?', 'Exact Purpose'],
      rows: [
        ['Sales Invoice', 'Seller → Buyer', 'YES (Sales/Purchases Day Book)', 'Bills buyer for goods delivered on credit'],
        ['Pro-Forma Invoice', 'Seller → Buyer', 'NO (Quote / Customs only!)', 'Shows price before payment/shipment'],
        ['Credit Note', 'Seller → Buyer', 'YES (Returns Inwards/Outwards)', 'Reduces buyer balance for returns/overcharge'],
        ['Debit Note', 'Buyer → Seller (or Seller undercharge)', 'Requests Credit Note (or undercharge add)', 'Claims return deduction or bills extra shortfall'],
        ['Bank Pay-In Slip', 'Depositor → Bank', 'YES (Cash Book Bank Dr)', 'Stamps proof of cash/cheques banked'],
        ['Statement of Account', 'Seller → Buyer (Monthly)', 'NO (Reconciliation summary!)', 'Summarizes monthly transactions & closing debt'],
      ],
    },
    diagram: {
      title: 'Lifecycle of a Credit Purchase & Return Paper Trail',
      ascii:
        '  Buyer: [1. Purchase Order] ──▶ Seller: [2. Waybill + Invoice] ──▶ (Enter Day Books!)\n' +
        '                                                    │\n' +
        '         (Damaged goods!) Buyer: [3. Debit Note] ◀──┘\n' +
        '                                      │\n' +
        '         Seller verifies ─▶ [4. CREDIT NOTE!] ──▶ Both enter Returns Books!\n' +
        '         Month-End ─▶ [5. Statement of Account] ─▶ Buyer sends [6. Cheque/Transfer + Receipt]',
      description: 'Complete six-stage paper cycle linking initial purchase order, credit invoice, return notes, monthly statement, and final receipt.',
    },
    workedExamples: [
      {
        problem: 'Kola Enterprise sends an export Pro-Forma Invoice for ₦1,200,000 to a buyer in Cotonou awaiting advance deposit, then later ships goods on a real Invoice after receiving payment. When should book-keepers enter revenue?',
        steps: [
          'A Pro-Forma Invoice is strictly an advance quotation—zero ownership or legal obligation transferred yet!',
          'Wait until payment arrives (Cash Book Dr) and real goods ship against the finalized Sales Invoice before recognizing revenue.',
        ],
        answer: 'Do NOT record the Pro-Forma Invoice in the books; record cash received in the Cash Book and revenue only upon actual sale/shipment.',
      },
      {
        problem: 'Prepare a clean Credit Invoice summary for 20 bags of cement @ ₦7,500 less 10% Trade Discount + ₦5,000 lorry delivery (zero VAT exempt note).',
        steps: [
          'Gross Goods = 20 × ₦7,500 = ₦150,000.',
          'Less 10% Trade Discount = 0.10 × 150,000 = ₦15,000 → Net Goods = ₦135,000.',
          'Add Delivery Charge = ₦135,000 + ₦5,000 = ₦140,000 Total Net Invoice Payable.',
        ],
        answer: 'Total Net Invoice Payable = ₦140,000 (₦135,000 goods + ₦5,000 delivery).',
      },
    ],
    keyPoints: [
      'Invoices record credit deliveries; Receipts prove immediate cash settlement; Pro-Forma Invoices are non-accounting quotes.',
      'Credit Notes reduce a customer’s debt and feed Returns Inwards / Returns Outwards Books.',
      'Debit Notes claim reductions from suppliers (or notify buyers of extra undercharges).',
      'Statements of Account reconcile monthly balances cleanly without creating duplicate double-entries.',
      'Always fill cheque counterfoils and stamp bank pay-in slips to keep Cash Book trails spotless.',
    ],
    topicSummary: 'Source documents—invoices, receipts, credit/debit notes, statements of account, bank tellers, and vouchers—provide the legal audit foundation ensuring every entry into prime books is truthful and verifiable.',
    practiceQuestions: [
      { question: 'Differentiate sharply between an Invoice and a Pro-Forma Invoice.', answer: 'An Invoice confirms an actual credit sale and triggers ledger entry; a Pro-Forma Invoice is merely a preliminary quote/customs form creating NO debt or book entry.', explanation: 'Recording Pro-Formas creates phantom profit.' },
      { question: 'Why is a Credit Note printed in red ink by many stationery houses?', answer: 'To remind clerks visually that it REDUCES a customer’s balance (returns/overcharge) rather than adding new sales.', explanation: 'Prevents reversing credit/debit directions accidentally.' },
      { question: 'What does the abbreviation “E. & O.E.” mean at the foot of an invoice?', answer: 'Errors and Omissions Excepted—reserving the seller’s legal right to correct honest arithmetic or typing slips afterward.', explanation: 'Protects honest issuers from clerical mistakes.' },
      { question: 'Distinguish between a Waybill (Delivery Note) and a Statement of Account.', answer: 'A Waybill lists quantities delivered for driver/store verification without prices; a Statement summarizes all monthly invoices, credits, payments, and closing balance owed.', explanation: 'One checks physical boxes; one reconciles monthly debt.' },
      { question: 'Which source document proves a small ₦1,500 transport fare paid out of the office petty tin?', answer: 'A signed Petty Cash Voucher attached to any bus ticket.', explanation: 'Prevents undocumented cash leakage.' },
      { question: 'If a customer finds 3 cracked plastic chairs worth ₦18,000 from a ₦90,000 credit delivery and returns them, which two notes exchange hands?', answer: 'Customer sends a Debit Note claiming ₦18,000 reduction; Seller verifies and issues a ₦18,000 Credit Note.', explanation: 'Credit Note triggers both Returns Books.' },
    ],
  },
  {
    id: 'sss-book-keeping-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'First Term',
    order: 5,
    title: 'Sales & Purchases Day Books',
    summary: 'Format, Invoice Calculations (Trade Discount & Carriage), Line-by-Line Personal Debtor/Creditor Postings & Monthly Total Transfers to Sales and Purchases Accounts.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Now let’s write real columns like working accounts clerks! Whenever a trader sells inventory on credit, it lands first inside the **Sales Day Book (Sales Journal)**; whenever inventory is bought for resale on credit, it lands inside the **Purchases Day Book (Purchases Journal)**. Mastering their exact columns, net invoice trade-discount deductions, and dual posting rule—**individual accounts daily, grand monthly total to General Ledger**—eliminates posting mistakes permanently!',
    definitions: [
      { term: 'Sales Day Book (Sales Journal)', meaning: 'Book of prime entry listing ONLY credit sales of trading inventory in chronological order, showing Date, Customer Particulars, Invoice No., Folio, Detail, and Net Total.' },
      { term: 'Purchases Day Book (Purchases Journal)', meaning: 'Book of prime entry listing ONLY credit purchases of goods bought for resale, never cash buys or office fixed assets.' },
      { term: 'Personal Ledger Posting (Daily)', meaning: 'Posting each individual customer invoice immediately to their personal **Debtor Account (Dr)** in the Sales Ledger, or each supplier bill to their **Creditor Account (Cr)** in the Purchases Ledger.' },
      { term: 'Impersonal Ledger Posting (Monthly Total)', meaning: 'Transferring the grand monthly sum ONCE at month-end—Credit **Sales Account** in General Ledger from Sales Day Book total, or Debit **Purchases Account** from Purchases Day Book total!' },
      { term: 'Trade Discount Deduction', meaning: 'Wholesale catalogue percentage reduction subtracted inside the Day Book Detail column so ONLY the true net invoice figure enters the Total column and ledgers.' },
    ],
    formulas: [
      { label: 'Sales Day Book Double-Entry Split', expression: 'DR  Each Customer Account (Individually, Daily!)     |     CR  Sales Account (ONE Monthly Total!)', notes: 'Notice how Debit totals across all customers EXACTLY equal the one Credit to Sales Account!' },
      { label: 'Purchases Day Book Double-Entry Split', expression: 'CR  Each Supplier Account (Individually, Daily!)     |     DR  Purchases Account (ONE Monthly Total!)', notes: 'Suppliers are Creditors (Cr); Purchases are Stock Costs (Dr)!' },
    ],
    sections: [
      {
        heading: 'Constructing & Calculating Net Entries in Day Books',
        paragraphs: [
          'Every Day Book displays six crisp columns: **Date | Particulars (Customer/Supplier & Item Breakdown) | Invoice No. | Folio | Detail (₦) | Total (₦)**. Suppose on May 3, **Bello Hardware** sells **10 bags cement @ ₦7,000 + 20 tins paint @ ₦4,000** on credit to **Dada Builders** less **10% Trade Discount**: inside the Detail column calculate $70,000 + 80,000 = 150,000$, write *Less 10% Trade Discount = 15,000*, and carry **₦135,000** cleanly into the Total column!',
          'Guard the golden boundary ruthlessly: if Bello sells cement for **instant cash** → skip Sales Day Book (goes straight to **Cash Book**!). If Bello buys an **office computer on credit** → skip Purchases Day Book (goes to **General Journal**!).',
        ],
      },
      {
        heading: 'Double-Entry Ledger Posting: Individual vs. Monthly Summary',
        paragraphs: [
          'Why doesn’t a Day Book break Double Entry? Watch carefully: during May, each credit customer (**Dada Builders, Ade Stores, Zaria Construction**) is **Debited individually** in the Sales Ledger on the day goods ship so clerks always know each customer’s exact unpaid balance! Then on **May 31**, the book-keeper adds the Sales Day Book Total column (say **₦485,000**) and posts **ONE single Credit of ₦485,000** to **Sales Account** in the General Ledger—completing exact Debit = Credit balance effortlessly!',
          'Exactly mirrored for credit purchases: **Credit** each individual supplier in the Purchases Ledger daily, and **Debit Purchases Account** once with the monthly grand sum!',
        ],
      },
    ],
    typesList: [
      { name: 'Sales Day Book Stream', description: 'Tracks credit inventory sales → Debits Customers daily + Credits Sales monthly.', example: 'Credit sale of 50 crates malt less 5% trade discount.' },
      { name: 'Purchases Day Book Stream', description: 'Tracks credit inventory buys → Credits Suppliers daily + Debits Purchases monthly.', example: 'Buying 30 bags rice on 30-day credit from Kano Millers.' },
      { name: 'Excluded Transactions (Trap Items!)', description: 'Cash purchases/sales (Cash Book) & Fixed Assets on credit (General Journal).', example: 'Buying a shop delivery van on credit NEVER enters Purchases Day Book!' },
    ],
    characteristics: [
      'Detail column handles item multiplications and Trade Discount subtraction; Total column sums strictly net invoice values.',
      'Customer/Supplier personal names in Particulars help post directly into Sales/Purchases Ledgers.',
      'Cash Discounts NEVER appear inside Sales or Purchases Day Books (they belong solely in Three-Column Cash Books!).',
      'Sum of individual customer Debits ALWAYS matches the single monthly Credit posted to Sales Account.',
    ],
    advantages: [
      'Keeps Sales Account and Purchases Account ultra-clean with just 12 monthly summary lines per year!',
      'Lets owners trace exactly what any single debtor owes immediately from daily personal postings.',
      'Eliminates arithmetic mistakes before Trial Balance extraction.',
    ],
    disadvantages: [
      'Forgetting to subtract Trade Discount inflates sales, profit, and receivable balances falsely.',
      'Letting a credit fixed-asset bill sneak into Purchases Day Book distorts Gross Profit calculations.',
      'Under-casting the Day Book Total column throws the entire Trial Balance out by the casting difference!',
    ],
    table: {
      title: 'Sample Purchases Day Book (Showing Itemized Detail & Trade Discount)',
      headers: ['Date', 'Particulars', 'Inv No.', 'Folio', 'Detail (₦)', 'Total (₦)'],
      rows: [
        ['May 2', 'Kano Mills: 40 bags sugar @ ₦25,000', 'P104', 'PL 1', '1,000,000', ''],
        ['May 2', 'Less 10% Trade Discount', '', '', '(100,000)', '900,000'],
        ['May 9', 'Ogun Oil: 10 drums palm oil @ ₦45,000 (Net)', 'P118', 'PL 2', '', '450,000'],
        ['May 31', 'Total Transferred to Purchases Account (Dr)', '', 'GL 4', '', '1,350,000'],
      ],
    },
    diagram: {
      title: 'Two-Way Posting Flow from Sales Day Book',
      ascii:
        '  [SALES DAY BOOK] ──(Daily Individual)──▶ DR Customer A (₦135k), DR Customer B (₦200k)\n' +
        '                   ──(May 31 Total)──────▶ CR Sales Account in General Ledger (₦335k!)',
      description: 'Dual posting rule demonstrating why summing daily customer debits balances the single month-end credit to Sales.',
    },
    workedExamples: [
      {
        problem: 'Record these May credit events for Ojo Enterprises inside the **Sales Day Book** and state exact Ledger postings:\n• May 4: Sold to Ngozi Mart: 10 cartons biscuits @ ₦6,000, 5 cartons juice @ ₦8,000, less 10% Trade Discount.\n• May 12: Cash sales across counter ₦50,000.\n• May 19: Sold to Musa Traders: 20 bags flour @ ₦15,000 net.\n• May 25: Sold an old unused office desk on credit to Ayo for ₦25,000.',
        steps: [
          'Filter carefully: May 12 (cash sale → Cash Book) and May 25 (used office desk fixed asset → General Journal) are EXCLUDED from Sales Day Book!',
          'May 4 (Ngozi Mart): (10 × 6,000) + (5 × 8,000) = 60,000 + 40,000 = 100,000; less 10% Trade Discount (10,000) = ₦90,000.',
          'May 19 (Musa Traders): 20 × 15,000 = ₦300,000.',
          'Total Sales Day Book = 90,000 + 300,000 = ₦390,000.',
          'Ledger Postings: DR Ngozi Mart ₦90,000; DR Musa Traders ₦300,000 (Sales Ledger); CR Sales Account ₦390,000 (General Ledger).',
        ],
        answer: 'Sales Day Book Total = ₦390,000 (Ngozi ₦90,000 + Musa ₦300,000); excludes cash sales and old office desk.',
      },
      {
        problem: 'If the Purchases Day Book is overcast (added too high) by ₦12,000 on May 31 while individual supplier accounts were credited accurately, will the Trial Balance still agree?',
        steps: [
          'Purchases Account (Dr) receives the wrong monthly total (+₦12,000 too high).',
          'Supplier Accounts (Cr) received exact individual invoice totals.',
          'Total Debits now exceed Total Credits by ₦12,000—breaking Trial Balance agreement immediately!',
        ],
        answer: 'No—Debit side exceeds Credit side by ₦12,000 (an Error of Casting), requiring a ₦12,000 Suspense correction.',
      },
    ],
    keyPoints: [
      'Sales Day Book records credit sales of trading goods ONLY; Purchases Day Book records credit purchases of resale goods ONLY.',
      'Subtract Trade Discounts inside the Detail column before moving net totals to the Total column.',
      'Never include cash transactions or non-current fixed asset purchases inside Sales/Purchases Day Books.',
      'Post Sales Day Book lines individually as DEBITS to Customers, then CREDIT the monthly total once to Sales Account.',
      'Post Purchases Day Book lines individually as CREDITS to Suppliers, then DEBIT the monthly total once to Purchases Account.',
    ],
    topicSummary: 'Sales and Purchases Day Books keep high-volume credit trading tidy—deducting trade discounts cleanly, excluding cash and fixed assets, updating personal customer/supplier balances daily, and transferring one monthly total to the General Ledger.',
    practiceQuestions: [
      { question: 'Which types of transactions belong in the Purchases Day Book, and which two common items MUST stay out?', answer: 'Credit purchases of goods bought strictly for resale belong in; cash purchases (Cash Book) and fixed assets bought on credit (General Journal) stay out.', explanation: 'Protects accuracy of Cost of Goods Sold.' },
      { question: 'Compute net Sales Day Book entry for 12 crates @ ₦5,000 + 8 bags @ ₦10,000 subject to 5% Trade Discount.', answer: 'Gross = 60,000 + 80,000 = 140,000; 5% Trade Discount = 7,000; Net Total = ₦133,000.', explanation: 'Only ₦133,000 posts to customer and Sales accounts.' },
      { question: 'State the exact Dr/Cr ledger postings for the monthly Sales Day Book.', answer: 'Debit each individual customer account daily in the Sales Ledger; Credit Sales Account once at month-end with the grand total.', explanation: 'Maintains complete Double Entry.' },
      { question: 'State the exact Dr/Cr ledger postings for the monthly Purchases Day Book.', answer: 'Credit each individual supplier account daily in the Purchases Ledger; Debit Purchases Account once at month-end with the grand total.', explanation: 'Suppliers are liabilities (Credit); Purchases are costs (Debit).' },
      { question: 'What happens to a Trade Discount vs a Cash Discount inside Day Books?', answer: 'Trade Discounts reduce invoice value directly inside Day Books; Cash Discounts never enter Day Books—they enter Three-Column Cash Books upon early payment.', explanation: 'Different accounting timing and purpose.' },
      { question: 'Which Ledger houses the individual accounts of credit customers vs credit suppliers?', answer: 'Customers reside in the Sales Ledger (Debtors); Suppliers reside in the Purchases Ledger (Creditors); Sales/Purchases totals go to the General Ledger.', explanation: 'Three-ledger division simplifies big shops cleanly.' },
    ],
  },
  {
    id: 'sss-book-keeping-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'First Term',
    order: 6,
    title: 'Returns Inwards & Outwards Books',
    summary: 'Handling Damaged or Wrong-Spec Goods via Credit Notes, Returns Inwards (Sales Returns) & Returns Outwards (Purchases Returns) Journals and Double-Entry Transfers.',
    readMinutes: 15,
    notes: [],
    introduction:
      'What happens when 3 crates of broken bottles or wrong-size school shirts come back to the warehouse? Book-keepers NEVER scribble over original invoices with correction fluid! Instead, clean **Returns Inwards** and **Returns Outwards Day Books** capture every returned consignment transparently against **Credit Notes**, adjusting both customer/supplier balances and true net sales/purchases accurately.',
    definitions: [
      { term: 'Returns Inwards (Sales Returns)', meaning: 'Goods previously sold on credit that customers send BACK to the business due to damage, expiry, defect, or wrong specification—reducing gross revenue.' },
      { term: 'Returns Outwards (Purchases Returns)', meaning: 'Goods previously bought on credit for resale that the business sends BACK to its suppliers—reducing total purchase cost and creditor debt.' },
      { term: 'Returns Inwards Day Book', meaning: 'Subsidiary book recording all customer returns supported by copies of **Credit Notes Issued**.' },
      { term: 'Returns Outwards Day Book', meaning: 'Subsidiary book recording all returns sent back to suppliers supported by **Credit Notes Received** from suppliers.' },
      { term: 'Net Sales & Net Purchases', meaning: 'Net Sales = Gross Sales − Returns Inwards; Net Purchases = Gross Purchases − Returns Outwards.' },
    ],
    formulas: [
      { label: 'Returns Inwards Double-Entry Split', expression: 'CR  Each Returning Customer Account (Daily!)     |     DR  Returns Inwards Account (Monthly Total!)', notes: 'Customer owed us (Dr) → returning goods CREDITS/reduces what they owe! Returns Inwards is a DR contra-revenue!' },
      { label: 'Returns Outwards Double-Entry Split', expression: 'DR  Each Supplier Account (Daily!)     |     CR  Returns Outwards Account (Monthly Total!)', notes: 'We owed supplier (Cr) → sending goods back DEBITS/reduces our debt! Returns Outwards is a CR contra-purchase!' },
    ],
    sections: [
      {
        heading: 'Why Returns Get Their Own Contra-Accounts Instead of Erasing Invoices',
        paragraphs: [
          'Erasing or crossing out an old sales invoice destroys audit trails and hides chronic quality problems! Keeping distinct **Returns Inwards** and **Returns Outwards** accounts exposes high return rates instantly—revealing careless packaging, faulty factory batches, or poor supplier reliability right on the **Trading Account**!',
          'Watch Trade Discounts cleanly on returns too: if a customer originally bought goods at **10% Trade Discount** (paying net 90% per unit), any returned units MUST also reflect that exact **10% Trade Discount** deduction inside the Returns Day Book—otherwise you’d credit back MORE than the customer was originally billed!',
        ],
      },
      {
        heading: 'Reversing Personal Ledger Balances & Reporting in Final Accounts',
        paragraphs: [
          'Direction confusion trips beginners—simply mirror the original entry! Originally a credit sale **Debited** the Customer and **Credited** Sales; therefore, a return **Credits** the Customer (reducing debt) and **Debits Returns Inwards** (reducing revenue). Originally a credit purchase **Credited** the Supplier and **Debited** Purchases; therefore, returning faulty stock **Debits** the Supplier and **Credits Returns Outwards**!',
          'On the Income Statement (Trading section), **Returns Inwards** subtracts straight from Sales (*Net Turnover*), while **Returns Outwards** subtracts straight from Purchases (*Net Purchases*).',
        ],
      },
    ],
    typesList: [
      { name: 'Returns Inwards Journal', description: 'Customer returns; Credits individual Debtors daily + Debits Returns Inwards monthly.', example: 'Ngozi Mart returns 2 smashed biscuit cartons worth ₦10,800 net.' },
      { name: 'Returns Outwards Journal', description: 'Supplier returns; Debits individual Creditors daily + Credits Returns Outwards monthly.', example: 'Shop sends 5 expired flour bags (₦75,000) back to Kano Mills.' },
      { name: 'Cash Refund vs Credit Note Return', description: 'Immediate cash refunds for returned goods go straight to Cash Book Credit (NOT Credit Day Books!).', example: 'Refunding ₦2,000 cash over the counter leaves Cash Book Cr & Returns Inwards Dr.' },
    ],
    characteristics: [
      'Returns Inwards ALWAYS carries a Debit balance (reduces Sales); Returns Outwards ALWAYS carries a Credit balance (reduces Purchases).',
      'Always apply the exact original Trade Discount rate when valuing returned units!',
      'Credit Notes Issued back Returns Inwards; Credit Notes Received back Returns Outwards.',
      'Never include returns of office fixed assets (like a faulty laptop) inside Returns Outwards Book—use General Journal!',
    ],
    advantages: [
      'Tracks exact net turnover and true net purchases cleanly without altering issued invoices.',
      'Highlights defective suppliers quickly if Returns Outwards spikes month after month.',
      'Prevents customers from being over-billed for broken deliveries.',
    ],
    disadvantages: [
      'Forgetting original Trade Discount percentages over-credits customers on returns.',
      'Mixing up Returns Inwards (Dr) vs Returns Outwards (Cr) flips Trial Balance totals by TWICE the amount!',
      'Allowing staff to pocket returned stock without issuing numbered Credit Notes invites inventory theft.',
    ],
    table: {
      title: 'Returns Inwards vs. Returns Outwards Complete Ledger Matrix',
      headers: ['Book', 'Meaning', 'Source Doc', 'Daily Personal Posting', 'Monthly GL Total', 'Trial Balance Side'],
      rows: [
        ['Returns Inwards Book', 'Customers return stock TO us', 'Credit Note Issued', 'Credit Customer Account', 'Debit Returns Inwards', 'DEBIT (Contra-Sales)'],
        ['Returns Outwards Book', 'We return stock TO supplier', 'Credit Note Received', 'Debit Supplier Account', 'Credit Returns Outwards', 'CREDIT (Contra-Purchase)'],
      ],
    },
    diagram: {
      title: 'Mirror Rule: Original Credit Trade vs. Return Posting',
      ascii:
        '  ORIGINAL SALE:     DR Customer      /  CR Sales\n' +
        '  RETURN INWARDS:    CR Customer      /  DR Returns Inwards   (Exact Reverse!)\n\n' +
        '  ORIGINAL PURCHASE: DR Purchases     /  CR Supplier\n' +
        '  RETURN OUTWARDS:   CR Returns Out.  /  DR Supplier          (Exact Reverse!)',
      description: 'Side-by-side reversal check proving why Returns Inwards carries a Debit balance and Returns Outwards carries a Credit balance.',
    },
    workedExamples: [
      {
        problem: 'On May 2, a shop bought 40 bags of sugar @ ₦25,000 less 10% Trade Discount from Kano Mills (net ₦22,500 per bag). On May 6, 4 damp bags are returned to Kano Mills and Credit Note CN-12 arrives. Compute the Returns Outwards Book entry and exact ledger postings.',
        steps: [
          'Gross value of 4 bags = 4 × ₦25,000 = ₦100,000.',
          'MUST deduct the exact original 10% Trade Discount = ₦10,000 → Net Credit Note value = ₦90,000 (matching 4 × ₦22,500!).',
          'Ledger Posting: **DR Kano Mills** ₦90,000 (Purchases Ledger) and **CR Returns Outwards Account** ₦90,000 (General Ledger monthly total).',
        ],
        answer: '₦90,000 net entered in Returns Outwards Book; Debit Kano Mills ₦90,000, Credit Returns Outwards ₦90,000.',
      },
      {
        problem: 'Gross Sales = ₦2,500,000; Returns Inwards = ₦120,000; Gross Purchases = ₦1,600,000; Returns Outwards = ₦85,000. Compute Net Sales and Net Purchases for the Trading Account.',
        steps: [
          'Net Sales = 2,500,000 − 120,000 = ₦2,380,000.',
          'Net Purchases = 1,600,000 − 85,000 = ₦1,515,000.',
        ],
        answer: 'Net Sales = ₦2,380,000; Net Purchases = ₦1,515,000.',
      },
    ],
    keyPoints: [
      'Returns Inwards = Sales Returns (Customer → Us) → Debit Balance subtracting from Sales.',
      'Returns Outwards = Purchases Returns (Us → Supplier) → Credit Balance subtracting from Purchases.',
      'Always deduct the original Trade Discount percentage when valuing returned stock.',
      'Back Returns Inwards with copies of Credit Notes Issued; back Returns Outwards with Credit Notes Received.',
      'Post personal customer/supplier adjustments daily; transfer monthly totals once to General Ledger contra-accounts.',
    ],
    topicSummary: 'Returns Inwards and Returns Outwards Books keep original invoices intact while adjusting customer/supplier ledgers fairly via Credit Notes and computing true Net Sales and Net Purchases cleanly.',
    practiceQuestions: [
      { question: 'Give another common accounting name for Returns Inwards and Returns Outwards.', answer: 'Sales Returns (Returns Inwards) and Purchases Returns (Returns Outwards).', explanation: 'Indicates direction relative to our business warehouse.' },
      { question: 'On which side of a Trial Balance do Returns Inwards and Returns Outwards appear?', answer: 'Returns Inwards = DEBIT side; Returns Outwards = CREDIT side.', explanation: 'They offset Sales (Cr) and Purchases (Dr) respectively.' },
      { question: 'Why MUST Trade Discount be deducted again when recording returned goods?', answer: 'Because the buyer was originally charged only the net discounted price; crediting full gross list price would over-refund them!', explanation: 'Maintains symmetry with original invoice unit cost.' },
      { question: 'State the exact ledger postings for a ₦30,000 credit return from customer Adaeze.', answer: 'Credit Adaeze Account ₦30,000 (Sales Ledger) and Debit Returns Inwards Account ₦30,000 (via monthly GL total).', explanation: 'Reduces debtor balance and reduces net turnover.' },
      { question: 'Which source document supports the Returns Outwards Day Book?', answer: 'Credit Notes Received from suppliers after returning defective stock.', explanation: 'Supplier confirms acceptance of debt deduction.' },
      { question: 'Calculate Net Purchases if Gross Purchases = ₦940,000 and Returns Outwards = ₦45,000.', answer: '₦895,000.', explanation: '940,000 − 45,000 = 895,000.' },
    ],
  },
  {
    id: 'sss-book-keeping-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'First Term',
    order: 7,
    title: 'Single & Two-Column Cash Book',
    summary: 'Cash & Bank Columns Side by Side, Contra Entries ("C" Bank Deposits & Cash Withdrawals), Balancing c/d and b/d & Understanding Bank Overdraft Credits.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Cash is the lifeblood of trade—and the **Cash Book** is its busy heart! Uniquely acting as **BOTH Book of Original Entry AND Cash/Bank Ledger Account**, the **Single-Column Cash Book** tracks physical cash alone, while the **Two-Column Cash Book** tracks **Cash AND Bank** side-by-side—introducing classic **Contra Entries (“C”)** whenever you deposit till cash into the bank or withdraw office cash at an ATM!',
    definitions: [
      { term: 'Single-Column Cash Book', meaning: 'Basic cash ledger with one money column on the Debit (Receipts) side and one on the Credit (Payments) side for small cash-only enterprises.' },
      { term: 'Two-Column Cash Book', meaning: 'Dual-purpose prime book & ledger placing **Cash (₦)** and **Bank (₦)** columns side-by-side on BOTH Debit (left) and Credit (right) sides.' },
      { term: 'Contra Entry (“C”)', meaning: 'Transaction occurring wholly INSIDE the Cash Book involving Cash and Bank together—depositing till cash into Bank (Dr Bank / Cr Cash) OR withdrawing Bank cash for office till (Dr Cash / Cr Bank)—marked **“C”** in Folio!' },
      { term: 'Balance c/d vs. Balance b/d', meaning: 'Balance carried down (c/d) inserted on the shorter column to equalize totals at month-end, then brought down (b/d) on the OPPOSITE side to open next month.' },
      { term: 'Bank Overdraft', meaning: 'Credit balance on the Bank column occurring when a business with bank permission spends MORE cheque/transfer cash than deposited—opening next month as a **Credit Balance b/d**!' },
    ],
    formulas: [
      { label: 'Two-Column Cash BookGolden Rule', expression: 'DEBIT Side (Left) = Money COMING IN (Receipts!)    |    CREDIT Side (Right) = Money GOING OUT (Payments!)', notes: 'Physical Cash NEVER goes negative (Cash balance b/d is ALWAYS Debit or Zero!)—only Bank can go into Credit Overdraft!' },
      { label: 'Both Sides of Contra Entry (“C”)', expression: 'Bank Deposit of Cash:  DR Bank, CR Cash (“C”)   |   Withdraw Cash for Office Till:  DR Cash, CR Bank (“C”)', notes: 'Marked “C” in Folio so you NEVER post it again elsewhere in the Ledger!' },
    ],
    sections: [
      {
        heading: 'How Receipts, Payments & Contra Entries (“C”) Flow cleanly',
        paragraphs: [
          'Think visually inside a Two-Column Cash Book: **Left Side = Debit (Receipts)** with columns `Date | Particulars | Folio | Cash (₦) | Bank (₦)`; **Right Side = Credit (Payments)** with identical columns! Receiving ₦80,000 cash from a customer goes into **Dr Cash**; receiving a ₦250,000 bank transfer goes into **Dr Bank**; paying rent ₦100,000 by cheque goes into **Cr Bank**; buying ₦12,000 stationery cash goes into **Cr Cash**.',
          'Now watch a **Contra Entry**! Suppose you carry **₦150,000 cash** from the shop till and lodge it into the **Zenith Bank** counter: Bank receives (+₦150k → **Dr Bank**, writing *Cash* in Particulars + **“C”** in Folio!) AND the Till pays out (−₦150k → **Cr Cash**, writing *Bank* in Particulars + **“C”** in Folio!). Because BOTH Debit and Credit happened right inside the same Cash Book, **“C”** warns clerks NOT to double-post to any external ledger!',
        ],
      },
      {
        heading: 'Balancing Cash vs. Handling a Bank Overdraft Credit Balance',
        paragraphs: [
          'Notice a crucial difference between Cash and Bank at month-end balancing! You can NEVER pull ₦50,000 physical notes out of an empty cash drawer holding only ₦40,000—so the **Cash column ALWAYS finishes with Debit ≥ Credit (Balance b/d on Debit side)**. By contrast, with bank overdraft authorization, Bank payments on Credit can exceed Bank receipts on Debit!',
          'When Bank Credit exceeds Bank Debit, insert **Balance c/d** on the smaller **Debit Bank** side to balance totals cleanly, then carry **Balance b/d** straight onto the **Credit Bank** side on Day 1 of next month—signalling a Current Liability **Bank Overdraft**!',
        ],
      },
    ],
    typesList: [
      { name: 'Single-Column Cash Book', description: 'One Cash column each side; suits petty micro-shops lacking business bank accounts.', example: 'Market kiosk tracking daily cash sales vs wholesale restocking cash.' },
      { name: 'Two-Column Cash Book', description: 'Cash + Bank columns each side; tracks physical till AND bank transfers + Contra entries.', example: 'Retail store depositing daily sales cash safely into corporate bank account.' },
      { name: 'Personal Cash Drawings vs Office Cash Contra', description: 'Drawing cash for **Office use** = Contra (“C”); Drawing cash for **Owner personal use** = Cr Bank / Dr Drawings (NOT Contra!).', example: 'Crucial exam trap: only *Office Use* bank cash withdrawals are Contra!' },
    ],
    characteristics: [
      'Debit records ALL receipts into Cash or Bank; Credit records ALL payments out of Cash or Bank.',
      'Cheques received and banked immediately go straight into **Dr Bank**; cheques received and kept temporarily in safe sit in **Dr Cash** until banked!',
      'Cash withdrawal for **office till** = Contra (“C”); cash withdrawal for **owner private spending** = Drawings (NO “C”!).',
      'Always enter non-cash entries (Purchases, Sales) into their respective Ledger accounts—EXCEPT Contra entries, which are already complete inside the Cash Book!',
    ],
    advantages: [
      'Shows exact remaining Till Cash and Bank Balance instantly on one spread without flipping ledgers.',
      'Eliminates duplicate Ledger accounts for Cash and Bank.',
      '“C” Folio tags protect double-entry perfection during daily banking.',
    ],
    disadvantages: [
      'Treating owner personal ATM withdrawals as “Office Contra” hides missing equity drawings!',
      'Forgetting dishonoured (“bounced”) customer cheques leaves Bank overstated until Cr reversal.',
      'Lacks discount columns—requiring Three-Column upgrade as soon as early-settlement discounts appear.',
    ],
    table: {
      title: 'Two-Column Cash Book Quick Transaction Map',
      headers: ['Transaction', 'Cash Book Side & Column', 'Particulars Wording', 'Contra “C”?'],
      rows: [
        ['Owner starts business with ₦400k bank', 'DR Bank ₦400,000', 'Capital', 'No'],
        ['Cash sales ₦65,000 banked same day', 'DR Bank ₦65,000', 'Sales', 'No'],
        ['Paid supplier Musa ₦90,000 by cheque', 'CR Bank ₦90,000', 'Musa', 'No'],
        ['Banked ₦50,000 cash from office till', 'DR Bank ₦50k + CR Cash ₦50k', 'Cash (Dr side) / Bank (Cr side)', 'YES (“C”)!'],
        ['Withdrew ₦20,000 bank cash for OFFICE use', 'DR Cash ₦20k + CR Bank ₦20k', 'Bank (Dr side) / Cash (Cr side)', 'YES (“C”)!'],
        ['Withdrew ₦15,000 bank cash for OWNER private use', 'CR Bank ₦15,000 ONLY', 'Drawings', 'NO! (Posts to Drawings!)'],
      ],
    },
    diagram: {
      title: 'Contra Entry (“C”) Cross-Flow Inside Two-Column Cash Book',
      ascii:
        '  DEBIT (Receipts In)                              CREDIT (Payments Out)\n' +
        '  Date | Particulars | F | Cash   | Bank           Date | Particulars | F | Cash   | Bank\n' +
        '  Jun 5| Cash        | C |        | 50,000  ◀────  Jun 5| Bank        | C | 50,000 |\n' +
        '  (Banked ₦50k till cash: Bank receives ₦50k, Till Cash pays out ₦50k — BOTH inside same book!)',
      description: 'Side-by-side Cash Book layout demonstrating how a bank deposit appears simultaneously on Debit Bank and Credit Cash with “C” folio flags.',
    },
    workedExamples: [
      {
        problem: 'Prepare balanced closing figures for Ada’s Two-Column Cash Book for June:\n• Jun 1: Balances b/d: Cash ₦30,000, Bank Overdraft ₦20,000.\n• Jun 4: Cash sales ₦110,000.\n• Jun 6: Paid ₦80,000 of till cash straight into bank.\n• Jun 10: Received cheque ₦140,000 from debtor Kunle and banked immediately.\n• Jun 18: Paid rent by transfer ₦95,000.\n• Jun 25: Withdrew ₦15,000 cash from bank for office till.\n• Jun 28: Owner took ₦10,000 cash from till for personal dinner.',
        steps: [
          'DR Cash = 30,000 (b/d) + 110,000 (Sales) + 15,000 (Bank Contra) = ₦155,000.',
          'CR Cash = 80,000 (Bank Contra) + 10,000 (Drawings) = ₦90,000  ⇒  Cash Balance c/d (Cr) = 155,000 − 90,000 = **₦65,000 DR b/d**.',
          'DR Bank = 80,000 (Cash Contra) + 140,000 (Kunle) = ₦220,000.',
          'CR Bank = 20,000 (Overdraft b/d!) + 95,000 (Rent) + 15,000 (Cash Contra) = ₦130,000  ⇒  Bank Balance c/d = 220,000 − 130,000 = **₦90,000 DR b/d** (overdraft cleared!).',
        ],
        answer: 'Closing Balances on July 1: Cash b/d = ₦65,000 (Debit); Bank b/d = ₦90,000 (Debit, overdraft eliminated!).',
      },
      {
        problem: 'Spot the trap: A trainee clerk marks “C” beside the transaction “Withdrew ₦40,000 from Bank for Owner’s Daughter’s School Fees.” Correct the error.',
        steps: [
          'Owner family spending leaves the business entirely—that is **Drawings**, NOT office till cash!',
          'Cash inside the business drawer did NOT go up by ₦40,000.',
          'Correct entry: **CR Bank ₦40,000** (Particulars: *Drawings*, no “C”) and **DR Drawings Account ₦40,000** in the General Ledger.',
        ],
        answer: 'Remove “C” and Debit Drawings Account ₦40,000; only bank withdrawals for *office till use* are Contra entries.',
      },
    ],
    keyPoints: [
      'Debit side captures ALL cash/bank receipts; Credit side captures ALL cash/bank payments.',
      'Opening Cash balance is ALWAYS Debit (or nil); Bank opening balance can be Debit (positive) OR Credit (Bank Overdraft).',
      'Contra Entries (“C”) cover ONLY cash deposited into Bank OR cash withdrawn from Bank for **Office use**.',
      'Owner private withdrawals from Cash or Bank go to **Drawings Account**, NEVER marked “C”.',
      'Balance Cash and Bank columns separately at month-end carrying c/d opposite to opening b/d.',
    ],
    topicSummary: 'Single and Two-Column Cash Books unify Prime Entry and Ledger tracking for cash and bank—using clear Contra (“C”) links for internal cash/bank transfers and revealing positive bank cash vs overdrafts cleanly.',
    practiceQuestions: [
      { question: 'Why is the Cash Book described as holding a dual role in Book Keeping?', answer: 'It acts simultaneously as a Book of Original Entry AND as the actual Cash and Bank accounts in the Ledger.', explanation: 'Eliminates copying cash entries twice.' },
      { question: 'Define a Contra Entry and give the two classic examples.', answer: 'A transaction affecting Cash and Bank together inside the Cash Book: (1) banking till cash into Bank, and (2) withdrawing Bank cash for office till use.', explanation: 'Tagged “C” in the Folio column.' },
      { question: 'On which side of a Two-Column Cash Book does an opening Bank Overdraft appear?', answer: 'The CREDIT side (Balance b/d in the Bank column).', explanation: 'An overdraft is a short-term bank liability.' },
      { question: 'Why can the Physical Cash column NEVER carry a genuine Credit Balance b/d?', answer: 'You cannot physically spend more paper Naira notes out of a till than were placed inside it.', explanation: 'If Cash Credit exceeds Debit, an entry error occurred!' },
      { question: 'How is withdrawing ₦25,000 from Bank for the owner’s private medical bill recorded?', answer: 'Credit Bank column ₦25,000 (“Drawings”) and Debit Drawings Account ₦25,000 in General Ledger—NO “C” contra!', explanation: 'Money exited the enterprise completely.' },
      { question: 'If Opening Bank = ₦100k Dr, Deposits = ₦320k, Payments = ₦455k, compute Closing Bank balance and classify it.', answer: 'Credit ₦35,000 Bank Overdraft (455k − 420k = 35k Cr b/d).', explanation: 'Payments exceeded total funds by ₦35,000.' },
    ],
  },
  {
    id: 'sss-book-keeping-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'First Term',
    order: 8,
    title: 'Three-Column Cash Book & Discounts',
    summary: 'Cash Discounts (Discount Allowed vs Discount Received), Three-Column Layout, Why Discounts Are Totalled (NOT Balanced!) & Reversing Dishonoured Cheques.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Why do wholesalers tell credit buyers, *“Pay within 10 days and deduct 2% Cash Discount”*? To pull cash smoothly back into the bank early! Extending the Two-Column Cash Book by adding a third narrow **Discount column** on each side builds the **Three-Column Cash Book**—recording **Discount Allowed (Dr)**, **Discount Received (Cr)**, and **Dishonoured Cheques** with crystal clarity!',
    definitions: [
      { term: 'Cash Discount', meaning: 'Conditional percentage reduction off an invoice balance granted specifically to reward **prompt payment** within an agreed credit window (e.g., “2/10, n/30”).' },
      { term: 'Discount Allowed (Debit Column)', meaning: 'Cash discount granted BY our business TO credit customers paying promptly—an **Expense (Debit)** posted monthly to Discount Allowed Account.' },
      { term: 'Discount Received (Credit Column)', meaning: 'Cash discount granted TO our business BY suppliers when we pay bills early—a **Revenue Gain (Credit)** posted monthly to Discount Received Account.' },
      { term: 'Three-Column Cash Book', meaning: 'Cash Book bearing **Discount | Cash | Bank** columns on BOTH Debit and Credit pages.' },
      { term: 'Dishonoured Cheque', meaning: 'Cheque rejected unpaid by a debtor’s bank (insufficient funds, stale date, irregular signature)—reversed by **Crediting Bank** back to the debtor’s account!' },
    ],
    formulas: [
      { label: 'Crucial Discount Totals Rule (NO Balancing!)', expression: 'NEVER Balance Discount Columns c/d!  ──▶  Simply ADD Each Side Total & Transfer Monthly to GL!', notes: 'DR Discount Total → DR Discount Allowed A/c!   |   CR Discount Total → CR Discount Received A/c!' },
      { label: 'Gross Debt Cleared Formula', expression: 'Cash/Cheque Paid  +  Cash Discount Deducted  =  Total Debtor/Creditor Debt Cleared!', notes: 'If Customer owes ₦100,000 and pays ₦95,000 in full settlement after 5% discount: Dr Bank ₦95k, Dr Discount ₦5k!' },
    ],
    sections: [
      {
        heading: 'Three-Column Mechanics & Why Discount Columns Never Balance',
        paragraphs: [
          'Picture the exact layout: **Debit Side** = `Date | Particulars | F | Disc. Allowed (₦) | Cash (₦) | Bank (₦)`; **Credit Side** = `Date | Particulars | F | Disc. Received (₦) | Cash (₦) | Bank (₦)`. Notice why Discounts sit right beside Cash/Bank on the SAME line! When Customer **Amaka** owes ₦200,000 and settles promptly by bank transfer less **5% Cash Discount** (₦10,000), we write ONE neat line on Debit side: *Amaka | SL 3 | Disc: 10,000 | Bank: 190,000*—then post **both ₦190k + ₦10k = ₦200,000 Credit** to Amaka’s account clearing her debt cleanly to zero!',
          'Why NEVER subtract Debit Discount from Credit Discount with “Balance c/d”? Because **Discount Allowed** (an expense we gave customers!) and **Discount Received** (income suppliers gave us!) are **two completely separate accounts**! Simply rule and total each Discount column independently on Month-End: **DR Discount Allowed Account** with the Debit Discount total, and **CR Discount Received Account** with the Credit Discount total!',
        ],
      },
      {
        heading: 'Trade vs. Cash Discounts & Dishonoured Cheques Reversal',
        paragraphs: [
          'Always compute **Trade Discount FIRST** on the invoice, then apply **Cash Discount ONLY on the remaining net balance** if settled inside the early window! Suppose goods list at ₦100,000 less 10% Trade Discount (invoice = ₦90,000), plus 5% Cash Discount for paying within 7 days: Cash Discount = **5% × ₦90,000 = ₦4,500** (NOT 5% of ₦100,000!), leaving **₦85,500** paid!',
          'Finally, if Amaka’s ₦190,000 cheque bounces (**Dishonoured Cheque**), **Credit Bank ₦190,000** (*Amaka — Dishonoured Cheque*) AND **General Journal cancel any ₦10,000 Discount Allowed** (DR Amaka ₦10,000 / CR Discount Allowed ₦10,000)—restoring Amaka’s full ₦200,000 debt!',
        ],
      },
    ],
    typesList: [
      { name: 'Discount Allowed (DR)', description: 'Customer pays us less early-settlement cut; expense reducing net income.', example: 'Debtor owes ₦50,000, pays ₦48,000 cash “in full settlement” → ₦2,000 Disc. Allowed.' },
      { name: 'Discount Received (CR)', description: 'We pay supplier early deducting cut; non-operating gain added after Gross Profit.', example: 'Pay ₦80,000 debt with ₦76,000 cheque → ₦4,000 Disc. Received.' },
      { name: 'Dishonoured Cheque Reversal', description: 'Reverses Bank Dr back out via Bank Cr and cancels forfeited Cash Discount.', example: 'Customer loses prompt-payment discount the moment their cheque bounces!' },
    ],
    characteristics: [
      'Discount Allowed sits on DEBIT side of Cash Book and posts as DEBIT to Discount Allowed Account.',
      'Discount Received sits on CREDIT side of Cash Book and posts as CREDIT to Discount Received Account.',
      'ONLY Cash and Bank columns carry down Closing Balances (c/d → b/d); Discount columns carry NO c/d!',
      'Bounced cheques automatically cancel any linked Cash Discount allowed earlier.',
    ],
    advantages: [
      'Speeds up customer cash inflow dramatically, relieving overdraft interest.',
      'Captures settlement cuts right beside the cheque/cash line—zero extra journal needed per customer.',
      'Separates Expense (Discount Allowed) cleanly from Income (Discount Received) for Income Statement accuracy.',
    ],
    disadvantages: [
      'Balancing off Debit Discount vs Credit Discount nets income against expense illegally, breaking Trial Balance!',
      'Computing Cash Discount off gross list price BEFORE Trade Discount over-discounts cash!',
      'Forgetting to reverse Dishonoured Cheques leaves phantom inflated Bank cash on ledgers.',
    ],
    table: {
      title: 'Trade Discount vs. Cash Discount Complete Contrast',
      headers: ['Feature', 'Trade Discount', 'Cash Discount'],
      rows: [
        ['Purpose', 'Bulk / regular trade pricing cut', 'Incentive for PROMPT bill payment'],
        ['Timing', 'At point of purchase / invoicing', 'Only at point of early cash settlement'],
        ['Cash Book Entry', 'NEVER enters Cash Book!', 'Enters Discount columns of 3-Column Cash Book'],
        ['Ledger Account', 'NO separate ledger account!', 'Discount Allowed (Dr Expense) / Received (Cr Income)'],
      ],
    },
    diagram: {
      title: 'Three-Column Cash Book Month-End Closing Pattern',
      ascii:
        '  DR Side:  Disc. Allowed  |  Cash      |  Bank         CR Side:  Disc. Received |  Cash      |  Bank\n' +
        '            [TOTAL ₦14k!]  |  Bal b/d   |  Bal b/d                [TOTAL ₦9k!]   |  Bal c/d   |  Bal c/d\n' +
        '                 │                                                       │\n' +
        '                 ▼                                                       ▼\n' +
        '      DR Discount Allowed A/c ₦14k                            CR Discount Received A/c ₦9k',
      description: 'Side-by-side summary showing Cash & Bank columns balanced via c/d→b/d while Discount columns simply total straight into their respective General Ledger accounts.',
    },
    workedExamples: [
      {
        problem: 'Customer Tunde owes ₦160,000 and transfers ₦152,000 within 7 days in full settlement; meanwhile we settle creditor Ngozi’s ₦250,000 invoice by cheque deducting 4% Cash Discount. Show exact Three-Column Cash Book entries.',
        steps: [
          'Tunde settlement: Cash Discount Allowed = 160,000 − 152,000 = ₦8,000  →  Enter on **DEBIT side**: *Tunde | Disc. Allowed ₦8,000 | Bank ₦152,000*.',
          'Ngozi settlement: 4% × ₦250,000 = ₦10,000 Discount Received; Cheque paid = 250,000 − 10,000 = ₦240,000  →  Enter on **CREDIT side**: *Ngozi | Disc. Received ₦10,000 | Bank ₦240,000*.',
        ],
        answer: 'DR Tunde: Disc ₦8,000, Bank ₦152,000; CR Ngozi: Disc ₦10,000, Bank ₦240,000.',
      },
      {
        problem: 'Goods with catalogue price ₦200,000 carry 20% Trade Discount and 5% Cash Discount if paid within 10 days. Calculate the exact cheque paid on Day 5 and the Cash Discount recorded.',
        steps: [
          'Step 1 (Trade Discount FIRST): 20% × ₦200,000 = ₦40,000 → Net Invoice Debt = ₦160,000.',
          'Step 2 (Cash Discount on Net Invoice!): 5% × ₦160,000 = ₦8,000 Discount Received.',
          'Step 3 (Cheque Paid): ₦160,000 − ₦8,000 = ₦152,000.',
        ],
        answer: 'Cheque paid = ₦152,000; Cash Discount recorded = ₦8,000.',
      },
    ],
    keyPoints: [
      'Three-Column Cash Book tracks Discount, Cash, and Bank columns side-by-side on both Debit and Credit pages.',
      'Discount Allowed (Debit column) is an expense; Discount Received (Credit column) is an income gain.',
      'NEVER balance Discount columns against each other—sum each column straight to its own General Ledger account!',
      'Always deduct Trade Discount BEFORE calculating any early-payment Cash Discount.',
      'Reverse Dishonoured Cheques on the Bank Credit side and cancel any unearned Cash Discount granted earlier.',
    ],
    topicSummary: 'The Three-Column Cash Book cleanly unifies cash, banking, and prompt-settlement Cash Discounts—totaling Discount Allowed and Discount Received separately while keeping Trade Discounts and bounced cheques cleanly separated.',
    practiceQuestions: [
      { question: 'Why are the two Discount columns in a Three-Column Cash Book totalled rather than balanced off c/d?', answer: 'Because Discount Allowed (Expense) and Discount Received (Income) are two completely different accounts that must NOT be netted against each other.', explanation: 'Netting would violate Income Statement separation and break Trial Balance!' },
      { question: 'On which side of the Income Statement do Discount Allowed and Discount Received appear?', answer: 'Discount Allowed appears under Expenses (debited); Discount Received appears as Add Other Income after Gross Profit (credited).', explanation: 'Mirrors their Debit/Credit Cash Book positions.' },
      { question: 'A debtor owes ₦80,000 and pays ₦74,000 cash in full settlement. State the exact Cash Book entries.', answer: 'Debit side: Debtor Name | Discount Allowed ₦6,000 | Cash ₦74,000.', explanation: 'Total credit posted to debtor = ₦80,000 clearing debt.' },
      { question: 'Catalogue price ₦50,000 carries 10% Trade Discount + 2% Cash Discount for prompt cash. Compute cash paid.', answer: 'After 10% Trade = ₦45,000; 2% Cash Discount on 45,000 = ₦900; Cash Paid = ₦44,100.', explanation: 'Never compute Cash Discount on pre-trade-discount list price.' },
      { question: 'How is a customer’s ₦60,000 Dishonoured Cheque entered in the Three-Column Cash Book?', answer: 'Enter ₦60,000 on the CREDIT Bank column under the customer’s name (plus reverse any disallowed cash discount in General Journal).', explanation: 'Removes uncollected bank deposit and restores customer debt.' },
      { question: 'Which side of a customer’s personal ledger account receives both cash paid AND discount allowed?', answer: 'The CREDIT side of the customer’s account.', explanation: 'Reduces the debtor’s Asset balance.' },
    ],
  },
];
