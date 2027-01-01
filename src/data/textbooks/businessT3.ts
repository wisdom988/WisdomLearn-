import type {ExtraSubjectTopic} from '../../types';

export const BUSINESS_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-business-t3-s17',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'Third Term',
    order: 17,
    title: 'Consumer Rights & Keyboarding',
    summary: 'Connecting fair consumer redress procedures with accurate touch-typing, home-row mastery, and neat document presentation in modern offices.',
    readMinutes: 9,
    introduction:
      'Running an efficient office means serving buyers honestly while producing crisp letters, receipts, and reports quickly. Combining **consumer-first ethics** with **touch keyboarding** gives students practical skills demanded by every employer.',
    definitions: [
      { term: 'Redress Procedure', meaning: 'The orderly steps a dissatisfied consumer follows—from reporting with a receipt to contacting regulators—to gain a fair solution.' },
      { term: 'Keyboarding', meaning: 'Operating a computer keyboard smoothly and accurately using all fingers to type documents, numbers, and emails.' },
      { term: 'Touch Typing', meaning: 'Typing accurately **without looking down at the keys**, relying on finger muscle memory from the home row.' },
      { term: 'Home Row Keys', meaning: 'Base resting keys: **A S D F** (left hand) and **J K L ;** (right hand), with thumbs resting lightly above the Spacebar.' },
      { term: 'Proofreading', meaning: 'Carefully checking typed documents for spelling, punctuation, figures, and layout mistakes before printing or sending.' },
      { term: 'Words Per Minute (WPM)', meaning: 'Standard typing speed measure equal to total characters typed divided by 5, per minute.' },
    ],
    formulas: [
      { label: 'Net Typing Speed (WPM)', expression: 'Gross WPM  =  (Total Characters ÷ 5) ÷ Minutes', notes: 'Accuracy above 95% always beats fast typing full of spelling errors!' },
    ],
    notes: [
      'Small tactile bumps on keys **F** and **J** guide your index fingers back to the home row without glancing down.',
    ],
    sections: [
      {
        heading: 'Ergonomics and Healthy Keyboard Posture',
        paragraphs: [
          'Sit upright with feet flat on the floor, wrists level (not bent hard on the desk edge), elbows near 90°, and monitor roughly arm’s length away at eye level. Short 5-minute stretch breaks prevent eye strain and wrist soreness.',
        ],
      },
      {
        heading: 'Handling Consumer Complaints Professionally',
        paragraphs: [
          'When customers type polite, factual complaints—stating order date, receipt number, defect, and expected remedy—reputable firms respond rapidly, preserving both **consumer rights** and business goodwill.',
        ],
      },
    ],
    typesList: [
      { name: 'Alphanumeric Keys', description: 'Letters A–Z and digits 0–9 forming regular business text and codes.' },
      { name: 'Function Keys (F1–F12)', description: 'Quick shortcuts for help, renaming, refreshing, or saving.' },
      { name: 'Navigation Keys', description: 'Arrow keys, Home, End, Page Up, and Page Down for smooth cursor movement.' },
      { name: 'Modifier Keys', description: 'Shift, Ctrl, and Alt combined with letters for capitals and shortcuts (Ctrl+S, Ctrl+P).' },
    ],
    characteristics: [
      'Touch typists keep eyes on the source copy or screen.',
      'Consistent rhythm lowers typo rates dramatically.',
      'Clear subject lines and receipt numbers speed up consumer complaint resolution.',
      'Ctrl+S saves work frequently to avoid losing typed pages.',
    ],
    advantages: [
      'Doubles document output speed while cutting wrist fatigue.',
      'Produces neat error-free invoices, letters, and complaint notices.',
      'Builds confidence in digital exams, offices, and online entrepreneurship.',
    ],
    disadvantages: [
      'Hunt-and-peck typing wastes time and strains the neck.',
      'Skipping proofreading sends embarrassing figure errors (e.g., ₦500 vs ₦5,000).',
    ],
    table: {
      title: 'Home Row Finger Placement',
      headers: ['Finger', 'Left Hand Key', 'Right Hand Key'],
      rows: [
        ['Little Finger', 'A', '; (semicolon)'],
        ['Ring Finger', 'S', 'L'],
        ['Middle Finger', 'D', 'K'],
        ['Index Finger', 'F (bump)', 'J (bump)'],
        ['Thumb', 'Spacebar', 'Spacebar'],
      ],
    },
    diagram: {
      title: 'Keyboard Zones & Home Row',
      ascii: '[ Q  W  E  R  T  |  Y  U  I  O  P ]  <- Top row\n[ A* S* D* F* G  |  H  J* K* L* ;*]  <- HOME ROW (*)\n[ Z  X  C  V  B  |  N  M  ,  .  / ]  <- Bottom row\n[        S P A C E B A R          ]  <- Thumbs',
      description: 'Every finger reaches slightly up or down from its starred home-row key and immediately returns home.',
    },
    workedExamples: [
      {
        problem: 'A student types 450 characters accurately in 3 minutes. Calculate their typing speed in WPM.',
        steps: [
          'Convert characters to standard 5-character words: 450 ÷ 5 = **90 words**.',
          'Divide by typing time: 90 ÷ 3 minutes = **30 WPM**.',
        ],
        answer: 'Typing speed = 30 Words Per Minute (WPM).',
      },
    ],
    keyPoints: [
      'Home row keys are A S D F (left) and J K L ; (right).',
      'Always keep receipts and state facts politely when seeking consumer redress.',
      'Accuracy and proofreading always come before raw typing speed.',
    ],
    topicSummary: 'Good keyboarding posture, home-row discipline, and clear complaint writing support efficient, consumer-respecting modern offices.',
    practiceQuestions: [
      { question: 'Which keys hold raised bumps to guide touch typists?', options: ['A and L', 'F and J', 'S and K', 'D and ;'], answer: 'F and J', explanation: 'Index fingers rest on F and J, marked with subtle bumps.' },
      { question: 'Which fingers press the Spacebar?', options: ['Index fingers', 'Little fingers', 'Thumbs', 'Ring fingers'], answer: 'Thumbs', explanation: 'Thumbs sit naturally above the Spacebar.' },
      { question: 'Typing without looking at the keyboard is called:', options: ['Copy typing', 'Touch typing', 'Proofreading', 'Redress'], answer: 'Touch typing', explanation: 'Touch typing relies on muscle memory from the home row.' },
      { question: 'Which shortcut quickly saves a typed document?', options: ['Ctrl + X', 'Ctrl + S', 'Ctrl + P', 'Ctrl + Z'], answer: 'Ctrl + S', explanation: 'Ctrl+S saves current progress immediately.' },
      { question: 'One standard typing word equals how many characters?', options: ['3', '5', '8', '10'], answer: '5', explanation: 'WPM treats every 5 characters (including spaces) as one word.' },
      { question: 'Before mailing a formal consumer complaint letter, always:', options: ['Delete your receipt', 'Proofread dates, amounts, and tone', 'Remove your phone number', 'Shout in all capitals'], answer: 'Proofread dates, amounts, and tone', explanation: 'Proofreading ensures accurate facts and courteous resolution.' },
    ],
  },
  {
    id: 'ng-business-t3-s18',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'Third Term',
    order: 18,
    title: 'Double Entry Bookkeeping Basics',
    summary: 'Practising step-by-step posting of sales, purchases, capital, expenses, and drawings into balanced T-accounts inside the ledger.',
    readMinutes: 10,
    introduction:
      'Knowing the double-entry rule is half the job—now we apply it smoothly to real Nigerian shop transactions! Whether recording **credit sales**, **drawings by the owner**, or **rent payments**, every entry lands cleanly in two matching ledger accounts.',
    definitions: [
      { term: 'Purchases', meaning: 'Goods bought specifically **for resale** (debited as a trading expense, NOT confused with fixed assets like furniture).' },
      { term: 'Sales', meaning: 'Revenue earned from selling trading goods to customers (always **credited**).' },
      { term: 'Drawings', meaning: 'Cash or goods taken out of the business by the owner for **personal family use** (reduces capital, **debited**).' },
      { term: 'Debtor', meaning: 'A customer who bought goods on credit and **owes money** to the business (asset).' },
      { term: 'Creditor', meaning: 'A supplier from whom the business bought on credit and **must pay later** (liability).' },
      { term: 'Balance c/d & b/d', meaning: '**Carried down (c/d)** closes the month on the shorter side; **brought down (b/d)** opens the next month on the larger side.' },
    ],
    formulas: [
      { label: 'Balancing Any T-Account', expression: 'Closing Balance (c/d)  =  Larger Side Total  −  Smaller Side Total', notes: 'After adding c/d, both Debit and Credit columns share the exact same double-underlined total.' },
    ],
    notes: [
      'Remember **DEAD CLIC**: **D**ebit **E**xpenses, **A**ssets, **D**rawings; **C**redit **L**iabilities, **I**ncome, **C**apital!',
    ],
    sections: [
      {
        heading: 'Recording Cash vs Credit Transactions',
        paragraphs: [
          'For a **cash sale**, debit **Cash** and credit **Sales**. For a **credit sale to Musa**, debit **Musa (Debtor)** and credit **Sales**. Later when Musa pays cash, debit **Cash** and credit **Musa**—clearing his debt to zero!',
        ],
      },
      {
        heading: 'Common Student Pitfalls to Avoid',
        paragraphs: [
          'Never debit **Purchases** when buying a delivery motorcycle—debit **Motor Vehicle (Asset)**! Never record owner personal groceries inside shop wages—put them in **Drawings** so business profit stays accurate.',
        ],
      },
    ],
    typesList: [
      { name: 'Asset Purchase Entry', description: 'Dr Asset Account (e.g., Furniture) / Cr Cash, Bank, or Supplier.' },
      { name: 'Credit Purchase Entry', description: 'Dr Purchases / Cr Creditor (supplier name).' },
      { name: 'Credit Sale Entry', description: 'Dr Debtor (customer name) / Cr Sales.' },
      { name: 'Owner Drawings Entry', description: 'Dr Drawings / Cr Cash (or Purchases if taking goods).' },
    ],
    characteristics: [
      'Every transaction mentions date, opposite account name (folio), and amount.',
      'Month-end totals on both sides of balanced T-accounts match exactly.',
      'Debtors carry debit balances; creditors carry credit balances.',
      'DEAD CLIC serves as a fast memory guide for exams.',
    ],
    advantages: [
      'Tracks exact amounts owed by each credit customer and supplier.',
      'Separates business expenses clearly from personal owner spending.',
      'Prepares clean balances ready for the Trial Balance.',
    ],
    disadvantages: [
      'Posting to the wrong account (error of principle) still balances mathematically.',
      'Requires neat handwriting and careful arithmetic.',
    ],
    table: {
      title: 'Quick Double-Entry Posting Guide',
      headers: ['Transaction', 'Account Debited (Dr)', 'Account Credited (Cr)'],
      rows: [
        ['Owner puts cash in business', 'Cash', 'Capital'],
        ['Paid electricity bill by cash', 'Electricity Expense', 'Cash'],
        ['Sold goods on credit to Ada', 'Ada (Debtor)', 'Sales'],
        ['Bought goods on credit from Uche', 'Purchases', 'Uche (Creditor)'],
        ['Owner takes cash for home use', 'Drawings', 'Cash'],
      ],
    },
    diagram: {
      title: 'Clearing a Credit Sale in Two Steps',
      ascii: 'Day 1 (Sale on credit):  Dr Musa ₦20k  |  Cr Sales ₦20k\nDay 9 (Musa pays cash):  Dr Cash ₦20k  |  Cr Musa  ₦20k\n--------------------------------------------------------\nResult: Musa owes ₦0!  Cash up +₦20k, Sales up +₦20k.',
      description: 'The personal debtor account acts as a temporary bridge until payment arrives.',
    },
    workedExamples: [
      {
        problem: 'Post and balance Cash Account: Jan 1 Capital ₦80,000; Jan 4 Cash Sales ₦30,000; Jan 10 Paid Rent ₦18,000; Jan 15 Drawings ₦12,000.',
        steps: [
          'Debit (receipts) side = ₦80,000 + ₦30,000 = **₦110,000**.',
          'Credit (payments) side = ₦18,000 + ₦12,000 = **₦30,000**.',
          'Balance c/d on credit side = ₦110,000 − ₦30,000 = **₦80,000**.',
          'Bring down **Balance b/d = ₦80,000** on the Debit side for Feb 1.',
        ],
        answer: 'Cash balance b/d on Feb 1 = ₦80,000 (Dr).',
      },
    ],
    keyPoints: [
      'Use DEAD CLIC: Debit Expenses, Assets, Drawings; Credit Liabilities, Income, Capital.',
      'Purchases covers goods for resale, not fixed assets like computers.',
      'Balance c/d closes the period; Balance b/d starts the next period.',
    ],
    topicSummary: 'Consistent double-entry posting turns daily cash, credit, and drawings events into clean, balanced ledger accounts.',
    practiceQuestions: [
      { question: 'In the memory aid DEAD CLIC, the second “D” stands for:', options: ['Debtors', 'Drawings', 'Discounts', 'Dividends'], answer: 'Drawings', explanation: 'Debit Expenses, Assets, and Drawings.' },
      { question: 'When goods are sold on credit to Bello, which account is credited?', options: ['Bello', 'Cash', 'Sales', 'Purchases'], answer: 'Sales', explanation: 'Sales income is always credited; Bello (debtor) is debited.' },
      { question: 'A supplier to whom the business owes money is a:', options: ['Debtor', 'Creditor', 'Partner', 'Cashier'], answer: 'Creditor', explanation: 'Creditors represent liabilities payable to suppliers.' },
      { question: 'Cash taken by the owner for personal family use is posted to:', options: ['Wages', 'Drawings', 'Sales', 'Rent'], answer: 'Drawings', explanation: 'Drawings tracks personal withdrawals separately from business expenses.' },
      { question: 'Which entry records buying a delivery van for cash?', options: ['Dr Purchases / Cr Cash', 'Dr Motor Vehicle / Cr Cash', 'Dr Sales / Cr Van', 'Dr Capital / Cr Van'], answer: 'Dr Motor Vehicle / Cr Cash', explanation: 'A van is a fixed asset, not goods meant for resale.' },
      { question: 'If a T-account has Dr ₦50,000 and Cr ₦32,000, the closing balance b/d is:', options: ['₦18,000 Cr', '₦18,000 Dr', '₦82,000 Dr', '₦32,000 Cr'], answer: '₦18,000 Dr', explanation: 'Larger side (Dr) minus smaller side (Cr) = ₦18,000 Dr balance b/d.' },
    ],
  },
  {
    id: 'ng-business-t3-s19',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'Third Term',
    order: 19,
    title: 'Cash Book (Single & Double Column)',
    summary: 'Preparing clean single-column (cash only) and double-column (cash and bank) cash books including contra entries between till and bank.',
    readMinutes: 10,
    introduction:
      'Because cash and bank transactions happen dozens of times every week, accountants combine the **journal and ledger** for money inside one handy book: the **Cash Book**.',
    definitions: [
      { term: 'Cash Book', meaning: 'A book of original entry AND ledger account recording all cash receipts (Debit) and cash payments (Credit).' },
      { term: 'Single-Column Cash Book', meaning: 'Simple cash book with only **one amount column (Cash)** on each side for small cash-only shops.' },
      { term: 'Double-Column Cash Book', meaning: 'Cash book with **two amount columns (Cash and Bank)** on both the Debit and Credit sides.' },
      { term: 'Contra Entry (C)', meaning: 'A transaction moving money strictly **between Cash and Bank** inside the same Cash Book (no other ledger account needed).' },
      { term: 'Bank Overdraft', meaning: 'A **credit balance** in the Bank column showing the firm withdrew more than it held in its current account.' },
      { term: 'Folio Column', meaning: 'Small reference column linking each Cash Book line to the corresponding ledger page (or marked **C** for contra).' },
    ],
    formulas: [
      { label: 'Rule for Contra Entries', expression: 'Deposit Cash into Bank:  Dr Bank,  Cr Cash  |  Withdraw Cash for Office:  Dr Cash,  Cr Bank', notes: 'Mark “C” in both folio columns so you never double-post.' },
    ],
    notes: [
      'A physical **Cash column** can NEVER have a credit closing balance—you cannot spend physical banknotes that do not exist inside the box!',
    ],
    sections: [
      {
        heading: 'Setting Up Columns Neatly',
        paragraphs: [
          'Every side has columns for **Date | Particulars | Folio | Cash (₦) | Bank (₦)**. All inflows—capital, cash sales, cheques received—land on the left (**Dr**); all outflows—cheques issued, rent, cash purchases—land on the right (**Cr**).',
        ],
      },
      {
        heading: 'Balancing Cash and Bank Separately',
        paragraphs: [
          'At month-end, balance the **Cash column** against itself and the **Bank column** against itself. Cash ends with a Debit balance (or zero), whereas Bank may end with either a Debit balance (cash in bank) or a Credit balance (overdraft).',
        ],
      },
    ],
    typesList: [
      { name: 'Single-Column Cash Book', description: 'Tracks physical cash only—ideal for tiny kiosks.' },
      { name: 'Double-Column Cash Book', description: 'Tracks physical cash alongside bank current-account deposits and cheques.' },
      { name: 'Three-Column Cash Book', description: 'Adds a Discounts Allowed (Dr) and Discounts Received (Cr) column.' },
      { name: 'Petty Cash Book', description: 'Handles tiny everyday office expenses separately from the main Cash Book.' },
    ],
    characteristics: [
      'Serves simultaneously as a day book and ledger account.',
      'All receipts are debited; all payments are credited.',
      'Contra entries affect both columns on opposite sides.',
      'Keeps Cash and Bank balances visible at a glance.',
    ],
    advantages: [
      'Eliminates needing separate Cash and Bank ledger pages.',
      'Highlights daily cash on hand to curb theft.',
      'Simplifies monthly bank statement reconciliation.',
    ],
    disadvantages: [
      'Overlooks credit sales and credit purchases (recorded elsewhere).',
      'Crowded columns require careful ruler alignment to avoid posting cash in the bank column.',
    ],
    table: {
      title: 'Double-Column Cash Book Sample Extract',
      headers: ['Date (Dr)', 'Particulars', 'Cash (₦)', 'Bank (₦)', 'Date (Cr)', 'Particulars', 'Cash (₦)', 'Bank (₦)'],
      rows: [
        ['May 1', 'Capital', '50,000', '—', 'May 3', 'Bank (C)', '20,000', '—'],
        ['May 3', 'Cash (C)', '—', '20,000', 'May 5', 'Rent (chq)', '—', '12,000'],
        ['May 6', 'Sales', '15,000', '—', 'May 31', 'Balance c/d', '45,000', '8,000'],
      ],
    },
    diagram: {
      title: 'Contra Entry Flow Between Cash & Bank',
      ascii: 'Depositing ₦20,000 cash into the business bank account:\n   CASH COLUMN  --(₦20,000 Cr)-->  BANK COLUMN (₦20,000 Dr)\n           Folio: C                         Folio: C',
      description: 'Contra entries shuffle money internally without changing the firm’s total cash wealth.',
    },
    workedExamples: [
      {
        problem: 'In June: Balance b/d Cash ₦25,000, Bank ₦60,000. June 4: Withdrew ₦10,000 cash from bank for office. June 8: Paid wages ₦15,000 cash. Find closing Cash and Bank balances.',
        steps: [
          'Contra entry June 4: **Dr Cash +₦10,000**, **Cr Bank −₦10,000**.',
          'Cash closing = ₦25,000 + ₦10,000 − ₦15,000 = **₦20,000 (Dr)**.',
          'Bank closing = ₦60,000 − ₦10,000 = **₦50,000 (Dr)**.',
        ],
        answer: 'Closing balances: Cash = ₦20,000 Dr; Bank = ₦50,000 Dr.',
      },
    ],
    keyPoints: [
      'Cash Book records inflows on Debit side and outflows on Credit side.',
      'Contra entries (C) move money between Cash and Bank inside the same book.',
      'Cash never has a credit balance; only Bank can show an overdraft.',
    ],
    topicSummary: 'Single- and double-column cash books track physical till cash and bank funds cleanly in one combined accounting record.',
    practiceQuestions: [
      { question: 'Which side of the Cash Book records receipts?', options: ['Credit side', 'Debit side', 'Margin', 'Folio column'], answer: 'Debit side', explanation: 'All cash and cheque receipts increase assets, so they are debited.' },
      { question: 'Moving ₦30,000 from the office cash box into the bank is a:', options: ['Loss', 'Contra entry', 'Drawing', 'Discount'], answer: 'Contra entry', explanation: 'Both Cash and Bank columns sit inside the same Cash Book.' },
      { question: 'What letter marks a contra entry inside the folio column?', options: ['B', 'C', 'D', 'X'], answer: 'C', explanation: '“C” stands for contra.' },
      { question: 'Which column is allowed to show an overdraft (credit) balance?', options: ['Cash column', 'Bank column', 'Both', 'Folio column'], answer: 'Bank column', explanation: 'Only a bank current account may grant an overdraft.' },
      { question: 'When a trader withdraws cash from the bank for personal home use, is it a contra entry?', options: ['Yes', 'No — it is Drawings', 'Only on Fridays', 'Always Bank Dr'], answer: 'No — it is Drawings', explanation: 'Cash left the business for personal use, so debit Drawings and credit Bank.' },
      { question: 'A double-column Cash Book contains columns for:', options: ['Cash and Bank', 'Sales and Purchases', 'Debtors and Creditors', 'Profit and Loss'], answer: 'Cash and Bank', explanation: 'Two money columns track Cash and Bank side by side.' },
    ],
  },
  {
    id: 'ng-business-t3-s20',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'Third Term',
    order: 20,
    title: 'Petty Cash Book & Imprest System',
    summary: 'Managing tiny everyday office expenses cleanly through the petty cashier, analysis columns, vouchers, and fixed imprest float reimbursement.',
    readMinutes: 9,
    introduction:
      'Writing a cheque or troubling the main cashier every time the office needs ₦500 postage stamps, soap, or a sachet water pack slows everyone down. The **Petty Cash Book** solves this smoothly using the **Imprest System**.',
    definitions: [
      { term: 'Petty Cash Book', meaning: 'A specialized book recording small, frequent office expenses classified under analytical heading columns.' },
      { term: 'Petty Cashier', meaning: 'Junior clerk authorized to keep a small cash float and pay minor office bills supported by vouchers.' },
      { term: 'Imprest System', meaning: 'A control method giving the petty cashier a fixed starting **float** and reimbursing **exact amount spent** each period to restore that float.' },
      { term: 'Float (Imprest Amount)', meaning: 'The fixed maximum sum kept by the petty cashier at the start of every week or month (e.g., ₦20,000).' },
      { term: 'Petty Cash Voucher', meaning: 'Signed slip stating date, amount, and reason whenever minor cash is handed out.' },
      { term: 'Analysis Columns', meaning: 'Separate expense columns (Postage, Transport, Stationery, Cleaning) making ledger posting effortless.' },
    ],
    formulas: [
      { label: 'Imprest Reimbursement', expression: 'Reimbursement  =  Fixed Float  −  Cash Remaining in Box  (= Total Spent)', notes: 'New period always starts back at the exact fixed float!' },
    ],
    notes: [
      'A strict rule: the petty cashier never pays out cash without a signed **petty cash voucher** (plus receipt where available).',
    ],
    sections: [
      {
        heading: 'How the Imprest System Prevents Theft',
        paragraphs: [
          'At any instant, **cash left in the box + signed vouchers inside the box** must equal the exact **fixed float**. If the main cashier audits unexpectedly and finds a shortfall, discrepancies are spotted immediately.',
        ],
      },
      {
        heading: 'Monthly Posting to Main Ledger',
        paragraphs: [
          'Instead of cluttering the main ledger with 50 tiny taxi fares, accountants post only the **column totals** (e.g., Total Stationery ₦4,200; Total Transport ₦6,500) once at month-end—saving huge time.',
        ],
      },
    ],
    typesList: [
      { name: 'Postage & Courier', description: 'Stamps, local dispatch riders, and envelope mailing fees.' },
      { name: 'Stationery', description: 'Pens, clips, staples, and small receipt pads.' },
      { name: 'Travelling / Transport', description: 'Local bus, okada, or taxi fares for office errands.' },
      { name: 'Cleaning & Sundries', description: 'Detergent, tissues, drinking water, and light bulbs.' },
    ],
    characteristics: [
      'Starts each period with the exact same fixed imprest amount.',
      'Reimbursement equals total verified vouchers spent.',
      'Groups payments cleanly into analysis columns.',
      'Reduces clutter inside the main Cash Book.',
    ],
    advantages: [
      'Relieves the head cashier from handling tiny everyday errands.',
      'Strong built-in fraud check via fixed float + vouchers.',
      'Quickly summarizes spending patterns by expense category.',
    ],
    disadvantages: [
      'Too high a float invites unnecessary small spending.',
      'Lost errand receipts complicate reimbursement audits.',
    ],
    table: {
      title: 'Petty Cash Analysis Column Example (₦)',
      headers: ['Receipts', 'Date', 'Details', 'Total Paid', 'Postage', 'Stationery', 'Transport'],
      rows: [
        ['15,000', 'May 1', 'Float (Cash)', '—', '—', '—', '—'],
        ['—', 'May 3', 'Stamps', '2,000', '2,000', '—', '—'],
        ['—', 'May 7', 'Pens & files', '3,500', '—', '3,500', '—'],
        ['—', 'May 12', 'Errand bus', '1,800', '—', '—', '1,800'],
        ['—', 'May 31', 'Totals Spent', '7,300', '2,000', '3,500', '1,800'],
      ],
    },
    diagram: {
      title: 'Cycle of the Imprest Float',
      ascii: '[Start: ₦15,000 Float] -> [Spend ₦7,300 on Vouchers]\n          ^                             |\n          |                             v\n[Reimburse exact ₦7,300] <-- [Check cash left: ₦7,700]',
      description: 'At the end of every cycle, reimbursement restores the petty cash box precisely back to ₦15,000.',
    },
    workedExamples: [
      {
        problem: 'An office runs a monthly imprest float of ₦25,000. During April the petty cashier spends ₦4,200 on postage, ₦6,800 on stationery, ₦5,500 on transport, and ₦2,500 on cleaning. Find (a) total spent, (b) balance remaining, and (c) reimbursement needed.',
        steps: [
          'Total spent = ₦4,200 + ₦6,800 + ₦5,500 + ₦2,500 = **₦19,000**.',
          'Cash remaining = ₦25,000 − ₦19,000 = **₦6,000**.',
          'Reimbursement to restore float to ₦25,000 = **₦19,000**.',
        ],
        answer: '(a) ₦19,000 spent; (b) ₦6,000 remaining; (c) ₦19,000 reimbursed.',
      },
    ],
    keyPoints: [
      'Petty cash handles small daily office expenses separately from the main Cash Book.',
      'Under the imprest system, reimbursement always equals total spent.',
      'Cash on hand + signed vouchers must always equal the fixed float.',
    ],
    topicSummary: 'The petty cash book and imprest system streamline minor expenses while keeping strict accountability through vouchers and analysis totals.',
    practiceQuestions: [
      { question: 'The fixed starting sum kept by a petty cashier is called the:', options: ['Overdraft', 'Float (Imprest)', 'Dividend', 'Tariff'], answer: 'Float (Imprest)', explanation: 'The fixed imprest float resets to the same value every period.' },
      { question: 'If the float is ₦10,000 and ₦6,400 is spent, how much is reimbursed?', options: ['₦3,600', '₦6,400', '₦10,000', '₦16,400'], answer: '₦6,400', explanation: 'Reimbursement equals exact spending (₦6,400) to restore ₦10,000.' },
      { question: 'Which signed slip proves a minor petty cash payout?', options: ['Waybill', 'Petty cash voucher', 'Invoice', 'Cheque book'], answer: 'Petty cash voucher', explanation: 'Every payout requires a petty cash voucher.' },
      { question: 'Why are analysis columns used in a Petty Cash Book?', options: ['To hide mistakes', 'To group similar expenses for easy monthly ledger totals', 'To raise bank interest', 'To replace receipts'], answer: 'To group similar expenses for easy monthly ledger totals', explanation: 'Grouping avoids cluttering the main ledger with individual tiny sums.' },
      { question: 'At any moment, cash left plus vouchers must equal:', options: ['Zero', 'The fixed float', 'Half of sales', 'Annual rent'], answer: 'The fixed float', explanation: 'This equation immediately exposes shortages or theft.' },
      { question: 'Who handles very small office payments like stamps and soap?', options: ['Petty cashier', 'Auditor', 'Managing Director', 'Customs officer'], answer: 'Petty cashier', explanation: 'The petty cashier manages minor everyday expenses.' },
    ],
  },
  {
    id: 'ng-business-t3-s21',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'Third Term',
    order: 21,
    title: 'Trial Balance Preparation',
    summary: 'Extracting Debit and Credit ledger balances into a Trial Balance to verify arithmetical accuracy before preparing final accounts.',
    readMinutes: 10,
    introduction:
      'Before cooking profit statements at year-end, accountants run a quick math health check called the **Trial Balance**. Listing every ledger balance in Debit and Credit columns immediately shows whether double entries stayed balanced!',
    definitions: [
      { term: 'Trial Balance', meaning: 'A structured list of all Debit and Credit balances extracted from the ledger and Cash Book on a stated date.' },
      { term: 'Arithmetical Accuracy', meaning: 'Verification that total Debits equal total Credits mathematically (no missed single-sided entries or addition slips).' },
      { term: 'Debit Balance', meaning: 'Balances placed in the Debit column: **Assets, Expenses, Purchases, Drawings, Returns Inward, Debtors**.' },
      { term: 'Credit Balance', meaning: 'Balances placed in the Credit column: **Capital, Liabilities, Sales, Income, Returns Outward, Creditors**.' },
      { term: 'Error of Omission', meaning: 'Forgetting to record a transaction completely—the Trial Balance still agrees even though records are incomplete!' },
      { term: 'Suspense Account', meaning: 'Temporary account holding an unexplained Trial Balance difference while accountants locate the error.' },
    ],
    formulas: [
      { label: 'Trial Balance Check', expression: 'Sum of All Debit Balances  =  Sum of All Credit Balances', notes: 'An exact match proves arithmetical balance—NOT necessarily zero hidden errors!' },
    ],
    notes: [
      'A classic exam question: **“Is the Trial Balance an account?”** — **NO!** It is a **list / statement** extracted from accounts.',
    ],
    sections: [
      {
        heading: 'Errors That Do NOT Affect Trial Balance Agreement',
        paragraphs: [
          'Even if Debit equals Credit, six sneaky errors can hide: **Omission** (forgotten entry), **Commission** (wrong customer account), **Principle** (asset posted as expense), **Original Entry** (wrong figure posted on both sides), **Complete Reversal** (Dr/Cr swapped), and **Compensating Errors** (two opposite mistakes cancelling out).',
        ],
      },
      {
        heading: 'Step-by-Step Preparation',
        paragraphs: [
          'Write a clear heading (*Trial Balance as at 31st December, 2026*), make columns for **Account Name | Folio | Dr (₦) | Cr (₦)**, copy each balance into its proper side using **DEAD CLIC**, and total both columns cleanly.',
        ],
      },
    ],
    typesList: [
      { name: 'Assets & Expenses → Dr', description: 'Cash, bank, vehicles, stock, debtors, rent, wages, drawings.' },
      { name: 'Liabilities & Income → Cr', description: 'Capital, bank loan, creditors, sales, commission received.' },
      { name: 'Returns Inward → Dr', description: 'Goods returned BY customers (reduces sales income).' },
      { name: 'Returns Outward → Cr', description: 'Goods returned TO suppliers (reduces purchases expense).' },
    ],
    characteristics: [
      'Prepared on a specific date, usually month-end or year-end.',
      'Not part of the double-entry ledger itself.',
      'Two money columns: Debit (Dr) and Credit (Cr).',
      'Foundation for Trading, Profit & Loss Account and Balance Sheet.',
    ],
    advantages: [
      'Quickly reveals one-sided postings and addition mistakes.',
      'Summarizes dozens of ledger pages onto one readable sheet.',
      'Speeds up drafting of final financial statements.',
    ],
    disadvantages: [
      'Cannot catch omitted entries or swapped Dr/Cr postings.',
      'Requires manual investigation when totals disagree.',
    ],
    table: {
      title: 'Where Items Sit in a Trial Balance',
      headers: ['Item', 'Debit (₦)', 'Credit (₦)'],
      rows: [
        ['Capital', '—', '200,000'],
        ['Purchases', '90,000', '—'],
        ['Sales', '—', '150,000'],
        ['Cash & Bank', '110,000', '—'],
        ['Shop Furniture', '120,000', '—'],
        ['Rent & Wages', '30,000', '—'],
        ['TOTALS', '350,000', '350,000'],
      ],
    },
    diagram: {
      title: 'Extracting Balances into the Trial Balance',
      ascii: '[Ledger Accounts + Cash Book]\n         |\n   (extract b/d balances)\n         v\n[Trial Balance: Dr Total == Cr Total?]\n   Yes -> Prepare Final Accounts!\n   No  -> Check postings & addition!',
      description: 'Every single account closing balance feeds into one unified Debit/Credit check sheet.',
    },
    workedExamples: [
      {
        problem: 'Prepare a Trial Balance check from: Capital ₦120,000; Sales ₦80,000; Purchases ₦65,000; Furniture ₦55,000; Rent ₦15,000; Creditors ₦20,000; Cash ₦85,000.',
        steps: [
          'Debit items (DEAD): Purchases (65,000) + Furniture (55,000) + Rent (15,000) + Cash (85,000) = **₦220,000**.',
          'Credit items (CLIC): Capital (120,000) + Sales (80,000) + Creditors (20,000) = **₦220,000**.',
          'Both sides equal **₦220,000** — arithmetically balanced!',
        ],
        answer: 'Trial Balance agrees at ₦220,000 on both Debit and Credit sides.',
      },
    ],
    keyPoints: [
      'A Trial Balance is a list of balances, NOT a ledger account.',
      'Assets, expenses, purchases, and drawings sit on Debit; capital, liabilities, and sales sit on Credit.',
      'Matching totals prove mathematical balance, though errors like omission can still hide.',
    ],
    topicSummary: 'The Trial Balance checks that Debit and Credit ledger totals agree before financial statements are drawn up.',
    practiceQuestions: [
      { question: 'Which item belongs in the Credit column of a Trial Balance?', options: ['Drawings', 'Furniture', 'Capital', 'Rent paid'], answer: 'Capital', explanation: 'Capital is a credit balance under DEAD CLIC.' },
      { question: 'Which item belongs in the Debit column?', options: ['Sales', 'Creditors', 'Purchases', 'Bank loan'], answer: 'Purchases', explanation: 'Purchases is a trading expense with a debit balance.' },
      { question: 'A Trial Balance is best described as a:', options: ['Journal', 'Statement/list of ledger balances', 'Source document', 'Bank cheque'], answer: 'Statement/list of ledger balances', explanation: 'It summarizes all account balances to test arithmetical accuracy.' },
      { question: 'Forgetting to record a cash sale completely is an:', options: ['Error of omission', 'Error of addition', 'Contra entry', 'Suspense balance'], answer: 'Error of omission', explanation: 'Both sides are skipped, so totals still agree.' },
      { question: 'If Returns Inward appears in a Trial Balance, it goes on the:', options: ['Debit side', 'Credit side', 'Outside totals', 'Petty column'], answer: 'Debit side', explanation: 'Returns inward reduces sales revenue, so it carries a debit balance.' },
      { question: 'When Trial Balance totals match, it guarantees:', options: ['Zero fraud ever', 'Arithmetical balance of debits and credits', 'High profit', 'Zero debt'], answer: 'Arithmetical balance of debits and credits', explanation: 'Agreement confirms equal debit and credit totals.' },
    ],
  },
  {
    id: 'ng-business-t3-s22',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'Third Term',
    order: 22,
    title: 'Trading, Profit & Loss Account',
    summary: 'Calculating Cost of Goods Sold, Gross Profit, and Net Profit cleanly so a business knows its true annual earnings.',
    readMinutes: 10,
    introduction:
      'Every entrepreneur asks one burning question at year-end: **“Did my business actually make a profit?”** The **Trading, Profit and Loss Account** answers this in two neat stages—first **Gross Profit** from buying and selling, then **Net Profit** after paying running expenses.',
    definitions: [
      { term: 'Trading Account', meaning: 'First section comparing Sales against Cost of Goods Sold to find **Gross Profit** (or Gross Loss).' },
      { term: 'Cost of Goods Sold (COGS)', meaning: 'Actual cost of inventory sold during the period: **Opening Stock + Purchases − Closing Stock**.' },
      { term: 'Gross Profit', meaning: 'Profit earned purely from buying and selling goods **before** deducting rent, wages, and utility bills.' },
      { term: 'Profit & Loss Account', meaning: 'Second section deducting operating expenses (and adding extra incomes) to determine final **Net Profit** (or Net Loss).' },
      { term: 'Opening / Closing Stock', meaning: 'Value of unsold goods sitting in the shop at the **start** and **end** of the accounting year.' },
      { term: 'Carriage Inwards', meaning: 'Transport fee paid to bring goods **into** the shop (added to Purchases inside Trading Account).' },
    ],
    formulas: [
      { label: 'Cost of Goods Sold', expression: 'COGS  =  Opening Stock  +  Purchases (+ Carriage Inwards)  −  Closing Stock', notes: 'Deduct Returns Outward from Purchases if given.' },
      { label: 'Gross Profit & Net Profit', expression: 'Gross Profit = Sales − COGS  |  Net Profit = Gross Profit + Other Income − Expenses', notes: 'Subtract Returns Inward from Sales to get Net Sales.' },
    ],
    notes: [
      'Remember **Carriage Inwards** goes in the **Trading Account** (part of buying stock); **Carriage Outwards** (delivery to customers) goes in **Profit & Loss** (selling expense)!',
    ],
    sections: [
      {
        heading: 'Why Gross Profit Differs from Net Profit',
        paragraphs: [
          'A phone seller who buys at ₦80,000 and sells at ₦100,000 earns **₦20,000 Gross Profit**—NOT ₦20,000 take-home! After paying shop rent, light bills, and staff salary, whatever remains is the true **Net Profit**.',
        ],
      },
      {
        heading: 'Interpreting a Loss',
        paragraphs: [
          'If expenses exceed Gross Profit, the business records a **Net Loss**, which **reduces Capital** on the Balance Sheet. Cutting wasteful costs or adjusting selling prices helps turn losses around.',
        ],
      },
    ],
    typesList: [
      { name: 'Trading Account Items', description: 'Sales, returns inward, opening stock, purchases, returns outward, carriage inwards, closing stock.' },
      { name: 'P&L Expense Items', description: 'Rent, salaries, electricity, transport/carriage outwards, advertising, depreciation.' },
      { name: 'P&L Extra Income', description: 'Discounts received, commission received, rent received from sub-letting.' },
      { name: 'Net Profit Transfer', description: 'Added directly to owner Capital inside the Balance Sheet.' },
    ],
    characteristics: [
      'Always prepared **for the year ended** a stated date.',
      'Combines two clean linked stages: Trading then Profit & Loss.',
      'Gross Profit carries straight forward into the Profit & Loss section.',
      'Shows performance over a period of time (unlike a Balance Sheet snapshot).',
    ],
    advantages: [
      'Reveals whether core buying/selling prices give a healthy margin.',
      'Helps owners spot bloated operating bills quickly.',
      'Required by banks, investors, and tax authorities.',
    ],
    disadvantages: [
      'Relies on accurate physical stock counting at year-end.',
      'Paper profit does not always equal physical cash in bank.',
    ],
    table: {
      title: 'Vertical Format Example (₦)',
      headers: ['Line Item', 'Amount (₦)', 'Total (₦)'],
      rows: [
        ['Sales', '', '500,000'],
        ['Less: Opening Stock + Purchases − Closing Stock', '', '(320,000)'],
        ['Gross Profit', '', '180,000'],
        ['Less: Rent (40,000) + Wages (55,000) + Power (15,000)', '', '(110,000)'],
        ['Net Profit', '', '70,000'],
      ],
    },
    diagram: {
      title: 'Two-Step Profit Waterfall',
      ascii: '[Net Sales] - [Cost of Goods Sold]\n        =\n   [GROSS PROFIT] + [Other Income] - [Operating Expenses]\n        =\n    [NET PROFIT] ---> Added to Capital on Balance Sheet',
      description: 'Trading measures product margin; Profit & Loss captures running costs to reveal true earnings.',
    },
    workedExamples: [
      {
        problem: 'Given: Opening Stock ₦30,000; Purchases ₦140,000; Closing Stock ₦20,000; Sales ₦240,000; Rent ₦25,000; Wages ₦35,000. Calculate COGS, Gross Profit, and Net Profit.',
        steps: [
          'COGS = ₦30,000 + ₦140,000 − ₦20,000 = **₦150,000**.',
          'Gross Profit = ₦240,000 − ₦150,000 = **₦90,000**.',
          'Total Expenses = ₦25,000 + ₦35,000 = **₦60,000**.',
          'Net Profit = ₦90,000 − ₦60,000 = **₦30,000**.',
        ],
        answer: 'COGS = ₦150,000; Gross Profit = ₦90,000; Net Profit = ₦30,000.',
      },
    ],
    keyPoints: [
      'COGS = Opening Stock + Purchases − Closing Stock.',
      'Gross Profit = Sales − COGS; Net Profit = Gross Profit − Expenses (+ extra income).',
      'Carriage inwards goes in Trading; carriage outwards goes in Profit & Loss.',
    ],
    topicSummary: 'The Trading, Profit & Loss Account calculates trading margin first and true bottom-line Net Profit after operating expenses.',
    practiceQuestions: [
      { question: 'Gross Profit is calculated as:', options: ['Sales − Expenses', 'Sales − Cost of Goods Sold', 'Assets − Liabilities', 'Cash + Bank'], answer: 'Sales − Cost of Goods Sold', explanation: 'Gross profit measures margin before deducting operating expenses.' },
      { question: 'Opening stock ₦10k + Purchases ₦50k − Closing stock ₦15k equals COGS of:', options: ['₦75,000', '₦45,000', '₦35,000', '₦55,000'], answer: '₦45,000', explanation: '10,000 + 50,000 − 15,000 = ₦45,000.' },
      { question: 'Which fee is added to Purchases in the Trading Account?', options: ['Carriage outwards', 'Carriage inwards', 'Shop rent', 'Staff salary'], answer: 'Carriage inwards', explanation: 'Carriage inwards is the cost of bringing goods into stock.' },
      { question: 'Where is Net Profit transferred?', options: ['Drawings', 'Added to Capital in Balance Sheet', 'Debtors', 'Cash sales'], answer: 'Added to Capital in Balance Sheet', explanation: 'Profit increases the owner’s stake (Capital).' },
      { question: 'If Gross Profit is ₦60,000 and expenses are ₦72,000, the business made a:', options: ['Net Profit of ₦12,000', 'Net Loss of ₦12,000', 'Gross Loss', 'Surplus'], answer: 'Net Loss of ₦12,000', explanation: '60,000 − 72,000 = −₦12,000 (Net Loss).' },
      { question: 'The Trading, Profit & Loss Account covers:', options: ['A single hour', 'A full period/year ended on a stated date', 'Future estimates only', 'Bank loans'], answer: 'A full period/year ended on a stated date', explanation: 'Income statements measure performance across a trading period.' },
    ],
  },
  {
    id: 'ng-business-t3-s23',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'Third Term',
    order: 23,
    title: 'Simple Balance Sheet',
    summary: 'Presenting a business’s financial position on a specific date by grouping fixed assets, current assets, capital, and liabilities so both sides balance.',
    readMinutes: 10,
    introduction:
      'While the Profit & Loss Account acts like a **video** showing earnings across a year, the **Balance Sheet** acts like a **photograph**—capturing everything the business owns and owes on one exact date.',
    definitions: [
      { term: 'Balance Sheet', meaning: 'A financial statement showing **Assets, Capital, and Liabilities** of a business on a specific date (**not** an account).' },
      { term: 'Fixed (Non-Current) Assets', meaning: 'Long-term properties kept for business use lasting over one year (land, buildings, vehicles, furniture).' },
      { term: 'Current Assets', meaning: 'Short-term resources expected to turn into cash within one year (closing stock, debtors, bank, cash).' },
      { term: 'Current Liabilities', meaning: 'Short-term debts payable within one year (creditors, bank overdraft).' },
      { term: 'Long-Term Liabilities', meaning: 'Debts repayable over more than one year (long-term bank loan, mortgage).' },
      { term: 'Working Capital', meaning: 'Money available for day-to-day running: **Current Assets − Current Liabilities**.' },
    ],
    formulas: [
      { label: 'Balance Sheet Equation', expression: 'Total Assets  =  Capital (+ Net Profit − Drawings)  +  Total Liabilities', notes: 'Both halves of the Balance Sheet MUST always be equal!' },
    ],
    notes: [
      'A classic distinction: **Closing Stock** appears in TWO places—deducted inside **Trading Account** AND listed under **Current Assets** on the Balance Sheet.',
    ],
    sections: [
      {
        heading: 'Calculating Closing Capital',
        paragraphs: [
          'Start with **Opening Capital**, **add Net Profit** (or subtract Net Loss), then **subtract Drawings**. This gives the updated owner’s equity at the year-end snapshot date.',
        ],
      },
      {
        heading: 'Checking Liquidity with Working Capital',
        paragraphs: [
          'A shop may own an expensive building yet struggle to pay electricity bills if it runs out of cash! Positive **Working Capital** confirms the firm can comfortably settle short-term creditors as they fall due.',
        ],
      },
    ],
    typesList: [
      { name: 'Fixed Assets', description: 'Land, shop premises, delivery vans, computers, display shelves.' },
      { name: 'Current Assets', description: 'Closing stock, debtors, bank balance, cash in hand.' },
      { name: 'Owner’s Equity (Capital)', description: 'Opening Capital + Net Profit − Drawings.' },
      { name: 'Liabilities', description: 'Long-term loans plus short-term creditors and overdrafts.' },
    ],
    characteristics: [
      'Headed “Balance Sheet **as at** 31st December, …” (exact date).',
      'Assets listed neatly in order of permanence or liquidity.',
      'Not part of the double-entry ledger system.',
      'Total Assets must match Total Capital + Liabilities.',
    ],
    advantages: [
      'Shows true net worth of the business instantly.',
      'Helps banks assess creditworthiness before granting loans.',
      'Alerts owners early to low working capital or rising debt.',
    ],
    disadvantages: [
      'Shows historical cost rather than today’s market selling price.',
      'Leaves out unquantifiable strengths like staff skill and customer loyalty.',
    ],
    table: {
      title: 'Simple Balance Sheet Format (₦)',
      headers: ['Financed By (Capital & Liabilities)', '₦', 'Assets', '₦'],
      rows: [
        ['Opening Capital', '200,000', 'Fixed Assets: Furniture', '140,000'],
        ['Add: Net Profit', '70,000', 'Fixed Assets: Equipment', '60,000'],
        ['Less: Drawings', '(20,000)', 'Current: Closing Stock', '45,000'],
        ['Long-Term Bank Loan', '50,000', 'Current: Debtors', '30,000'],
        ['Creditors', '30,000', 'Current: Cash & Bank', '55,000'],
        ['TOTAL', '330,000', 'TOTAL', '330,000'],
      ],
    },
    diagram: {
      title: 'Balance Sheet Equilibrium',
      ascii: '     [ FIXED + CURRENT ASSETS ]\n                  ==\n  [ CAPITAL (+ Profit - Drawings) + LIABILITIES ]',
      description: 'Every asset owned by the enterprise is funded either by the owner or by outside lenders/creditors.',
    },
    workedExamples: [
      {
        problem: 'A shop has Furniture ₦100,000, Closing Stock ₦40,000, Debtors ₦25,000, Cash ₦15,000, Creditors ₦30,000, and Opening Capital ₦130,000 with Net Profit ₦35,000 and Drawings ₦15,000. Verify that the Balance Sheet balances.',
        steps: [
          'Total Assets = ₦100,000 + ₦40,000 + ₦25,000 + ₦15,000 = **₦180,000**.',
          'Closing Capital = ₦130,000 + ₦35,000 − ₦15,000 = **₦150,000**.',
          'Capital + Liabilities = ₦150,000 + ₦30,000 = **₦180,000**.',
        ],
        answer: 'Yes — both sides equal exactly ₦180,000.',
      },
    ],
    keyPoints: [
      'A Balance Sheet is a snapshot **as at** a specific date.',
      'Closing Capital = Opening Capital + Net Profit − Drawings.',
      'Working Capital = Current Assets − Current Liabilities.',
    ],
    topicSummary: 'The Balance Sheet reports a business’s exact assets, debts, and owner equity in perfect balance on a given date.',
    practiceQuestions: [
      { question: 'Which of the following is a Fixed Asset?', options: ['Closing stock', 'Creditors', 'Delivery van', 'Cash in hand'], answer: 'Delivery van', explanation: 'A delivery van is held for long-term business use over several years.' },
      { question: 'Working Capital is calculated as:', options: ['Fixed − Current Assets', 'Current Assets − Current Liabilities', 'Sales − Purchases', 'Capital + Drawings'], answer: 'Current Assets − Current Liabilities', explanation: 'Working capital measures short-term funds for daily operations.' },
      { question: 'How does Drawings affect Capital on the Balance Sheet?', options: ['Adds to it', 'Reduces (subtracts from) it', 'Doubles it', 'No effect'], answer: 'Reduces (subtracts from) it', explanation: 'Personal withdrawals shrink the owner’s stake in the business.' },
      { question: 'Closing stock appears on the Balance Sheet under:', options: ['Fixed assets', 'Current assets', 'Current liabilities', 'Capital'], answer: 'Current assets', explanation: 'Inventory is expected to be sold for cash within one year.' },
      { question: 'Which heading is correct for a Balance Sheet?', options: ['For the year ended…', 'As at 31st December…', 'Between May and June', 'Daily cash list'], answer: 'As at 31st December…', explanation: 'A Balance Sheet shows financial position at one exact date.' },
      { question: 'If Current Assets = ₦90,000 and Current Liabilities = ₦35,000, Working Capital is:', options: ['₦125,000', '₦55,000', '₦35,000', '₦45,000'], answer: '₦55,000', explanation: '90,000 − 35,000 = ₦55,000.' },
    ],
  },
  {
    id: 'ng-business-t3-s24',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'Third Term',
    order: 24,
    title: 'Filing, Mail Handling & Keyboarding',
    summary: 'Mastering systematic document filing, incoming/outgoing mail registers, and clean business letter keyboarding for smooth office administration.',
    readMinutes: 9,
    introduction:
      'Imagine a customer asking for last year’s warranty invoice—an organized clerk retrieves it in **30 seconds**, while a messy office loses hours searching heaps of paper. Good **filing, mail handling, and letter layout** keep organizations sharp and trustworthy.',
    definitions: [
      { term: 'Filing', meaning: 'Arranging and storing business documents systematically so any record can be found quickly, safely, and intact.' },
      { term: 'Incoming Mail', meaning: 'Letters, invoices, and parcels received by an office from outside senders.' },
      { term: 'Outgoing Mail', meaning: 'Letters and documents dispatched from the office to customers, banks, or suppliers.' },
      { term: 'Mail Register (Inward / Outward)', meaning: 'Bound log book recording date, sender/recipient, reference number, subject, and postage for every piece of mail.' },
      { term: 'Franking / Postage Book', meaning: 'Record controlling stamps used or digital meter credit spent on outgoing mail.' },
      { term: 'Block Style Letter', meaning: 'Modern clean business letter format where every line aligns flush with the **left margin**.' },
    ],
    formulas: [
      { label: 'Golden Qualities of Good Filing', expression: 'Simplicity  +  Accessibility  +  Safety  +  Economy  +  Adaptability', notes: 'Any trained staff member should be able to retrieve a file fast.' },
    ],
    notes: [
      'Always stamp **date received** on incoming mail, record any attached **cheques immediately**, and route confidential envelopes marked *“Private”* unopened to the addressee.',
    ],
    sections: [
      {
        heading: 'Five Main Filing Systems',
        paragraphs: [
          '**Alphabetical** orders folders A–Z (e.g., *Access, Bello, Chidi*); **Numerical** assigns file numbers; **Chronological** sorts strictly by date; **Geographical** groups by state or city; and **Subject Filing** gathers records under topics like *Taxes*, *Staff*, or *Maintenance*.',
        ],
      },
      {
        heading: 'Key Parts of a Typed Business Letter',
        paragraphs: [
          'Include **Sender’s Letterhead**, **Date & Reference**, **Inside Address**, **Salutation** (*Dear Sir/Madam*), **Subject Heading**, clear **Body Paragraphs**, **Complimentary Close** (*Yours faithfully*), **Signature & Designation**, and **Enclosure note (Enc.)** when attaching documents.',
        ],
      },
    ],
    typesList: [
      { name: 'Alphabetical Filing', description: 'Most common A–Z ordering needing no separate index card.' },
      { name: 'Numerical Filing', description: 'Confidential files numbered 1001, 1002 using an index directory.' },
      { name: 'Chronological Filing', description: 'Time-based ordering ideal for daily invoices and receipts.' },
      { name: 'Digital Cloud Filing', description: 'Organized folders on secure drives with clear names like `2026-05-Invoice-104.pdf`.' },
    ],
    characteristics: [
      'Every piece of mail is logged chronologically in the mail register.',
      'Folders carry bold clear labels facing forward.',
      'Outward letters keep one duplicate copy filed safely.',
      'Block-style typed letters look modern, crisp, and balanced.',
    ],
    advantages: [
      'Saves hours spent searching for missing contracts or receipts.',
      'Protects vital files from fire, dampness, and unauthorized eyes.',
      'Presents a polished, trustworthy company image to clients.',
    ],
    disadvantages: [
      'Misfiling a single folder inside the wrong cabinet can lose it temporarily.',
      'Skipping backup copies leaves paper offices vulnerable to loss.',
    ],
    table: {
      title: 'Incoming vs Outgoing Mail Procedure',
      headers: ['Stage', 'Incoming Mail', 'Outgoing Mail'],
      rows: [
        ['Step 1', 'Sort confidential vs open mail', 'Proofread & confirm signature'],
        ['Step 2', 'Open, stamp date & check enclosures', 'Record in Outward Mail Register'],
        ['Step 3', 'Log in Inward Mail Register', 'Fold neatly & address envelope'],
        ['Step 4', 'Route to relevant department', 'Stamp/frank & dispatch promptly'],
      ],
    },
    diagram: {
      title: 'Modern Full-Block Business Letter',
      ascii: '[COMPANY LETTERHEAD]\nDate: 15 May 2026\nRef: ORD/2026/08\nRecipient Address\nDear Sir,\nSUBJECT: ORDER CONFIRMATION\nBody paragraph flush left...\nYours faithfully,\nSignature & Name (Manager)',
      description: 'Every line starts cleanly at the left margin with one blank line separating sections.',
    },
    workedExamples: [
      {
        problem: 'Arrange these customer folders strictly in Alphabetical Filing order: Chukwu Motors, Access Stores, Zenith Agro, Bello Farms, Danladi Tech.',
        steps: [
          'Compare first letters: A, B, C, D, Z.',
          'Order them sequentially from A to Z.',
        ],
        answer: '1. Access Stores, 2. Bello Farms, 3. Chukwu Motors, 4. Danladi Tech, 5. Zenith Agro.',
      },
    ],
    keyPoints: [
      'Good filing is simple, safe, accessible, economical, and expandable.',
      'Stamp incoming mail dates and protect confidential envelopes unopened.',
      'Full-block business letters align all lines cleanly at the left margin.',
    ],
    topicSummary: 'Systematic filing, disciplined mail logs, and neat block-style letter typing keep office records reliable and instantly retrievable.',
    practiceQuestions: [
      { question: 'Arranging client folders A–Z is called:', options: ['Numerical filing', 'Alphabetical filing', 'Chronological filing', 'Geographical filing'], answer: 'Alphabetical filing', explanation: 'Alphabetical filing follows standard A–Z letter sequence.' },
      { question: 'What should a clerk do with an envelope marked “Confidential”?', options: ['Open and read it aloud', 'Forward it unopened to the named recipient', 'Discard it', 'Post it on the wall'], answer: 'Forward it unopened to the named recipient', explanation: 'Private mail must remain sealed until opened by the addressee.' },
      { question: 'Which book logs all letters sent out and their postage cost?', options: ['Sales Journal', 'Outward Mail / Postage Book', 'Trial Balance', 'Petty Cash Voucher'], answer: 'Outward Mail / Postage Book', explanation: 'The outward mail register records outgoing dispatches and stamps.' },
      { question: 'In a full-block business letter, all lines align with the:', options: ['Right margin', 'Left margin', 'Centre of the page', 'Diagonal'], answer: 'Left margin', explanation: 'Full-block layout begins every section neatly on the left margin.' },
      { question: 'Sorting receipts strictly by date order is:', options: ['Subject filing', 'Chronological filing', 'Numerical filing', 'Geographic filing'], answer: 'Chronological filing', explanation: 'Chronological means ordered by time/date.' },
      { question: 'What does “Enc.” at the bottom of a business letter mean?', options: ['End of call', 'Enclosure (an attached document/cheque)', 'Encrypted', 'Emergency'], answer: 'Enclosure (an attached document/cheque)', explanation: 'Enc. alerts both sender and reader that extra items are included.' },
    ],
  },
];
