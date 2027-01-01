import type { ExtraSubjectTopic } from '../../types';

export const ACC_SSS_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'acc-2',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'Second Term',
    order: 9,
    title: 'Trading, Profit and Loss Account and Balance Sheet',
    summary:
      'Preparing the Trading Account to compute Gross Profit, Profit and Loss Account for Net Profit, and the Balance Sheet proving Assets = Capital + Liabilities.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Every sole trader must periodically know two decisive facts: how much profit or loss the enterprise earned during the accounting year, and what its financial worth looks like at the closing date. Together, the Trading, Profit and Loss Account (Statement of Profit or Loss) and the Balance Sheet (Statement of Financial Position) transform raw Trial Balance figures into clear decision-ready financial reports.',
    definitions: [
      { term: 'Gross Profit', meaning: 'Excess of Net Sales Revenue over Cost of Goods Sold earned strictly from buying and selling merchandise before operating expenses.' },
      { term: 'Cost of Goods Sold (COGS)', meaning: 'Opening Inventory plus Net Purchases (Purchases + Carriage Inwards − Returns Outwards) minus Closing Inventory.' },
      { term: 'Net Profit', meaning: 'Final bottom-line profit left after adding other income (Discount Received, Rent Received) to Gross Profit and deducting all operating expenses.' },
      { term: 'Balance Sheet', meaning: 'A structured statement of Assets, Liabilities, and Owner’s Capital at a specific point in time—not a ledger account.' },
      { term: 'Working Capital', meaning: 'Short-term liquidity cushion computed as Current Assets minus Current Liabilities.' },
    ],
    formulas: [
      { label: 'Gross Profit & Cost of Goods Sold', expression: 'Gross Profit = Net Sales − (Opening Stock + Net Purchases + Carriage Inwards − Closing Stock)', notes: 'Carriage Inwards adds to Purchases; Carriage Outwards is an operating expense.' },
      { label: 'Net Profit & Closing Capital', expression: 'Net Profit = Gross Profit + Other Income − Expenses;   Closing Capital = Opening Capital + Net Profit − Drawings', notes: 'Working Capital = Current Assets − Current Liabilities.' },
    ],
    sections: [
      {
        heading: 'Vertical vs T-Account Income Statements',
        paragraphs: [
          'The Trading section compares Net Sales (Sales minus Sales Returns/Returns Inwards) against Cost of Goods Sold. Note carefully: Closing Stock appears TWICE in final accounts—once deducted inside Cost of Goods Sold (Income Statement) and once under Current Assets on the Balance Sheet because it sits outside the Trial Balance as a physical count.',
          'The Profit and Loss section takes Gross Profit, adds ancillary revenues such as Commission Received or Discount Received, and deducts Rent, Salaries, Electricity, Carriage Outwards, Advertising, and Depreciation to arrive at Net Profit.',
        ],
      },
      {
        heading: 'Presenting the Balance Sheet in Order of Permanence vs Liquidity',
        paragraphs: [
          'Fixed (Non-Current) Assets such as Land, Premises, Machinery, and Motor Vehicles appear at Net Book Value (Cost minus Accumulated Depreciation). Current Assets follow in order of convertibility or permanence: Closing Stock, Debtors, Bank, Cash.',
          'On the Financed By side, Opening Capital increases by Net Profit and shrinks by Drawings, then Current Liabilities (Creditors, Bank Overdraft) and Long-Term Liabilities complete the balance.',
        ],
      },
    ],
    typesList: [
      { name: 'Trading Account', description: 'First section isolating trading margin (Gross Profit or Gross Loss) strictly from merchandise turnover.', example: 'Net Sales ₦850,000 − COGS ₦520,000 = Gross Profit ₦330,000.' },
      { name: 'Profit and Loss Account', description: 'Second section matching Gross Profit plus other incomes against administrative, selling, and finance overheads.', example: 'Gross Profit ₦330,000 − Expenses ₦190,000 = Net Profit ₦140,000.' },
      { name: 'Balance Sheet', description: 'Snapshot listing Non-Current Assets, Working Capital, Long-Term Loans, and Net Capital.', example: 'Total Net Assets ₦1,450,000 = Financed By ₦1,450,000.' },
    ],
    characteristics: [
      'Nominal accounts close permanently into the Trading, Profit and Loss Account at year-end.',
      'Real and Personal account balances carry forward onto the Balance Sheet.',
      'Returns Inwards always reduce Sales; Returns Outwards always reduce Purchases.',
      'Total Assets must equal Capital plus Liabilities to the exact naira.',
    ],
    advantages: [
      'Reveals whether poor profitability stems from low mark-up (Trading) or bloated overheads (P&L).',
      'Supplies audited income proofs required by banks, investors, and tax authorities.',
      'Shows Working Capital safety so owners avoid running out of cash to pay suppliers.',
    ],
    disadvantages: [
      'Historical cost Balance Sheets omit current market inflation on old land and buildings.',
      'Excludes non-financial strengths such as brand goodwill and staff loyalty unless purchased.',
      'Closing inventory valuation errors distort profits across two consecutive accounting years.',
    ],
    table: {
      title: 'Classification of Final Account Items',
      headers: ['Account Item', 'Trial Balance Side', 'Final Account Destination', 'Effect on Profit / Capital'],
      rows: [
        ['Carriage Inwards', 'Debit', 'Trading Account (+ Purchases)', 'Increases COGS, lowers Gross Profit'],
        ['Carriage Outwards', 'Debit', 'Profit & Loss Expense', 'Lowers Net Profit'],
        ['Returns Inwards', 'Debit', 'Trading Account (− Sales)', 'Reduces Net Sales'],
        ['Closing Stock (Note)', 'Outside Trial Balance', 'Trading (− COGS) & Current Asset', 'Raises Gross Profit & Net Assets'],
        ['Drawings', 'Debit', 'Balance Sheet (− Capital)', 'Reduces Owner’s Equity only'],
      ],
    },
    diagram: {
      title: 'Flow from Trial Balance to Final Accounts',
      ascii: 'Trial Balance --> Trading Account (Gross Profit) --> P&L Account (Net Profit)\n                                                            |\nReal & Personal Balances + Net Profit − Drawings ---> Balance Sheet (Assets = Equity + Liab.)',
      description: 'Nominal income and expense lines empty into Trading and P&L to find Net Profit, which then updates Capital on the Balance Sheet alongside Real Assets and Personal Liabilities.',
    },
    workedExamples: [
      {
        problem: 'From the figures: Sales ₦620,000, Sales Returns ₦20,000, Opening Stock ₦80,000, Purchases ₦390,000, Purchases Returns ₦15,000, Carriage Inwards ₦25,000, Closing Stock ₦100,000. Compute Net Sales, Cost of Goods Sold, and Gross Profit.',
        steps: [
          'Net Sales = Sales − Sales Returns = ₦620,000 − ₦20,000 = ₦600,000.',
          'Net Purchases = Purchases − Purchases Returns + Carriage Inwards = ₦390,000 − ₦15,000 + ₦25,000 = ₦400,000.',
          'Cost of Goods Available for Sale = Opening Stock + Net Purchases = ₦80,000 + ₦400,000 = ₦480,000.',
          'Cost of Goods Sold = ₦480,000 − Closing Stock ₦100,000 = ₦380,000.',
          'Gross Profit = ₦600,000 − ₦380,000 = ₦220,000.',
        ],
        answer: 'Net Sales = ₦600,000; COGS = ₦380,000; Gross Profit = ₦220,000',
      },
      {
        problem: 'Continuing above: Gross Profit ₦220,000, Discount Received ₦12,000, Rent ₦45,000, Salaries ₦82,000, Carriage Outwards ₦15,000. Opening Capital was ₦500,000 and Drawings ₦30,000. Find Net Profit and Closing Capital.',
        steps: [
          'Total Income = ₦220,000 + ₦12,000 = ₦232,000.',
          'Total Expenses = ₦45,000 + ₦82,000 + ₦15,000 = ₦142,000.',
          'Net Profit = ₦232,000 − ₦142,000 = ₦90,000.',
          'Closing Capital = ₦500,000 + ₦90,000 − ₦30,000 = ₦560,000.',
        ],
        answer: 'Net Profit = ₦90,000; Closing Capital = ₦560,000',
      },
    ],
    keyPoints: [
      'Carriage Inwards belongs in the Trading Account; Carriage Outwards belongs in Profit & Loss.',
      'Returns Inwards deduct from Sales; Returns Outwards deduct from Purchases.',
      'Closing Stock never enters P&L expenses; it reduces COGS and increases Current Assets.',
      'Drawings NEVER reduce Net Profit—they deduct from Capital on the Balance Sheet.',
      'Working Capital = Current Assets − Current Liabilities.',
    ],
    topicSummary:
      'Final accounts close nominal items through Trading (Gross Profit) and Profit & Loss (Net Profit) before presenting Closing Capital, Assets, and Liabilities in a balanced Balance Sheet.',
    practiceQuestions: [
      { question: 'Calculate Gross Profit when Net Sales = ₦950,000, Opening Stock = ₦120,000, Net Purchases = ₦610,000, Closing Stock = ₦140,000.', answer: '₦360,000', explanation: 'COGS = 120,000 + 610,000 − 140,000 = 590,000; Gross Profit = 950,000 − 590,000 = ₦360,000.' },
      { question: 'Where do Carriage Inwards and Carriage Outwards appear respectively?', answer: 'Trading Account (added to Purchases) and Profit & Loss Account (expense)', explanation: 'Bringing goods in is part of inventory purchase cost; delivering to buyers is a selling expense.' },
      { question: 'Why is Closing Stock recorded twice in final accounts?', answer: 'Because it is an adjustment outside the Trial Balance', explanation: 'Dual entry credits Trading (reduces COGS) and debits Balance Sheet Current Assets.' },
      { question: 'Find Working Capital if Current Assets = ₦380,000 and Current Liabilities = ₦145,000.', answer: '₦235,000', explanation: 'Working Capital = 380,000 − 145,000 = ₦235,000.' },
      { question: 'If Opening Capital = ₦700,000, Net Loss = ₦40,000, Drawings = ₦25,000, calculate Closing Capital.', answer: '₦635,000', explanation: '700,000 − 40,000 − 25,000 = ₦635,000.' },
      { question: 'Which side of the Balance Sheet lists Bank Overdraft?', answer: 'Current Liabilities', explanation: 'Bank overdrafts are short-term repayable obligations due within one year.' },
    ],
  },
  {
    id: 'sss-accounting-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'Second Term',
    order: 10,
    title: 'Final Accounts of a Sole Trader',
    summary:
      'Preparing comprehensive multi-item sole trader final statements incorporating returns, bad debts, carriage, discounts, and Balance Sheet grouping.',
    readMinutes: 18,
    notes: [],
    introduction:
      'A sole trader owns and operates a business personally without corporate separation from household liability. Preparing complete WAEC-grade sole trader final accounts tests accurate sorting of Trial Balance items—distinguishing Discount Allowed from Discount Received, Bank Overdraft from Bank Deposit, and Capital Expenditure from Revenue Expenditure—before assembling vertical or horizontal statements.',
    definitions: [
      { term: 'Sole Proprietorship', meaning: 'One-person business entity where the owner contributes all equity, enjoys full net profit, and bears unlimited liability.' },
      { term: 'Discount Allowed', meaning: 'Cash reduction granted to credit customers for prompt settlement—treated as a Profit & Loss expense.' },
      { term: 'Discount Received', meaning: 'Cash reduction earned from suppliers for early payment—treated as other income in Profit & Loss.' },
      { term: 'Bad Debts', meaning: 'Uncollectible trade receivables formally written off as a Profit & Loss expense.' },
      { term: 'Capital Employed', meaning: 'Total long-term funds utilized by the enterprise, equal to Fixed Assets plus Working Capital.' },
    ],
    formulas: [
      { label: 'Capital Employed', expression: 'Capital Employed = Non-Current Assets + Working Capital = Owner’s Equity + Non-Current Liabilities', notes: 'Vertical Balance Sheets emphasize Total Assets less Current Liabilities.' },
      { label: 'Goods Taken by Owner', expression: 'Purchases (−) Cost of Goods Drawn;   Drawings (+) Cost of Goods Drawn', notes: 'Always recorded at cost price, never selling price.' },
    ],
    sections: [
      {
        heading: 'Handling Special Sole Trader Adjustments',
        paragraphs: [
          'Sole traders frequently withdraw stock goods for family consumption. Rather than recording a fake sale, accountants deduct the cost price of withdrawn goods from Purchases (or credit Purchases) and add that same amount to Drawings under Capital.',
          'Similarly, Bad Debts written off during the year appear as an operating expense, while Bad Debts Recovered (a previously written-off customer unexpectedly paying) enter Profit & Loss as Miscellaneous Income.',
        ],
      },
      {
        heading: 'Asset and Liability Ordering Standards',
        paragraphs: [
          'Fixed Assets are ordered from longest life to shortest: Freehold Land & Buildings, Plant & Machinery, Furniture & Fittings, Motor Vehicles. Current Assets move from least liquid to most liquid: Stock, Debtors, Prepayments, Bank, Cash.',
          'Watch carefully for Bank Overdraft: when Bank carries a Credit balance in the Trial Balance, it is NOT a Current Asset—it must sit inside Current Liabilities alongside Trade Creditors and Accrued Expenses.',
        ],
      },
    ],
    typesList: [
      { name: 'Trading Section', description: 'Tracks Net Turnover and Cost of Sales including stock withdrawals adjustment.', example: 'Purchases adjusted down by ₦12,000 owner stock drawings.' },
      { name: 'Income & Overhead Section', description: 'Separates Discount Allowed, Bad Debts, Rent, and Insurance from Discount Received.', example: 'Rent + Insurance + Bad Debts deducted from Gross Profit + Discount Received.' },
      { name: 'Statement of Financial Position', description: 'Groups Non-Current Assets, Current Assets, Current Liabilities, and Financed By cleanly.', example: 'Net Current Assets added to Non-Current Assets.' },
    ],
    characteristics: [
      'No Corporation Tax or Directors’ Remuneration appears because the sole trader is taxed personally.',
      'Owner’s salary taken from the business counts as Drawings, not a P&L business expense.',
      'All Trial Balance items appear ONCE; footnotes appear TWICE.',
      'Net Profit flows directly to Owner’s Equity.',
    ],
    advantages: [
      'Simple vertical presentation highlights Gross Margin, Operating Margin, and Working Capital clearly.',
      'Separates owner personal drawings from legitimate store overheads.',
      'Reveals exact liquidity health before requesting bank credit.',
    ],
    disadvantages: [
      'Mixing personal household bills with business expenses requires careful adjustment.',
      'Relies heavily on accurate physical stocktaking at year-end.',
      'Unlimited liability means business creditors can claim personal assets if insolvent.',
    ],
    table: {
      title: 'Common WAEC Traps in Sole Trader Trial Balances',
      headers: ['Item', 'Debit or Credit', 'Correct Treatment', 'Common Trap to Avoid'],
      rows: [
        ['Discount Allowed', 'Debit', 'P&L Expense', 'Confusing with Trade Discount'],
        ['Discount Received', 'Credit', 'P&L Other Income', 'Deducting from Purchases'],
        ['Owner’s Salary / Drawings', 'Debit', 'Deduct from Capital', 'Charging inside P&L Expenses'],
        ['Bank Overdraft', 'Credit', 'Current Liability', 'Listing under Current Assets'],
        ['Goods Taken for Own Use', 'Adjustment Note', 'Deduct from Purchases; add to Drawings', 'Adding to Sales revenue'],
      ],
    },
    diagram: {
      title: 'Vertical Balance Sheet Architecture',
      ascii: 'NON-CURRENT ASSETS (Cost − Accum. Depr. = NBV)\n+ CURRENT ASSETS (Stock + Debtors + Bank)\n− CURRENT LIABILITIES (Creditors + Overdraft)\n= NET ASSETS (Capital Employed)\n---------------------------------------------\nFINANCED BY: Opening Capital + Net Profit − Drawings + Long-Term Loan',
      description: 'Vertical presentation reconciles Net Assets directly against Financed By so Working Capital is immediately visible.',
    },
    workedExamples: [
      {
        problem: 'Kemi Traders had Opening Stock ₦60,000, Purchases ₦410,000, Goods taken by Kemi for personal family use ₦15,000, Carriage Inwards ₦10,000, Closing Stock ₦75,000, and Sales ₦560,000. Compute Gross Profit.',
        steps: [
          'Adjusted Purchases = ₦410,000 − ₦15,000 (goods drawn) = ₦395,000.',
          'Add Carriage Inwards = ₦395,000 + ₦10,000 = ₦405,000.',
          'Cost of Goods Sold = ₦60,000 + ₦405,000 − ₦75,000 = ₦390,000.',
          'Gross Profit = ₦560,000 − ₦390,000 = ₦170,000.',
        ],
        answer: 'Gross Profit = ₦170,000 (and Drawings increases by ₦15,000)',
      },
      {
        problem: 'From Kemi’s Balance Sheet: Premises ₦800,000, Equipment ₦200,000, Stock ₦75,000, Debtors ₦65,000, Creditors ₦50,000, Bank Overdraft ₦30,000, Long-Term Loan ₦260,000. Calculate Working Capital and Owner’s Closing Capital.',
        steps: [
          'Non-Current Assets = ₦800,000 + ₦200,000 = ₦1,000,000.',
          'Current Assets = ₦75,000 + ₦65,000 = ₦140,000.',
          'Current Liabilities = ₦50,000 + ₦30,000 = ₦80,000.',
          'Working Capital = ₦140,000 − ₦80,000 = ₦60,000.',
          'Total Net Assets = ₦1,000,000 + ₦60,000 = ₦1,060,000.',
          'Owner’s Closing Capital = Total Net Assets − Long-Term Loan = ₦1,060,000 − ₦260,000 = ₦800,000.',
        ],
        answer: 'Working Capital = ₦60,000; Owner’s Closing Capital = ₦800,000',
      },
    ],
    keyPoints: [
      'Stock withdrawn by the sole trader deducts from Purchases and adds to Drawings.',
      'Trial Balance Credit on Bank means Bank Overdraft (Current Liability).',
      'Discount Allowed is Debit (expense); Discount Received is Credit (income).',
      'Owner’s drawings never affect Gross Profit or Net Profit.',
      'Capital Employed = Non-Current Assets + Working Capital.',
    ],
    topicSummary:
      'Sole trader final accounts align adjusted merchandise costs, operating overheads, and owner equity cleanly while respecting duality on every year-end note.',
    practiceQuestions: [
      { question: 'How are goods costing ₦18,000 taken by the sole trader for family use treated?', answer: 'Deducted from Purchases and added to Drawings', explanation: 'Prevents overstating COGS and keeps personal consumption inside Drawings.' },
      { question: 'On which side of the Trial Balance is Discount Received placed?', answer: 'Credit side', explanation: 'Discounts earned from suppliers represent income/gains.' },
      { question: 'Calculate Capital Employed if Fixed Assets = ₦900,000, Current Assets = ₦220,000, Current Liabilities = ₦110,000.', answer: '₦1,010,000', explanation: 'Working Capital = 110,000; Capital Employed = 900,000 + 110,000 = ₦1,010,000.' },
      { question: 'If a Trial Balance lists "Bank ₦45,000 (Cr)", how is it classified on the Balance Sheet?', answer: 'Current Liability (Bank Overdraft)', explanation: 'A credit bank balance in our cash book means we owe the bank.' },
      { question: 'Why is a salary paid to the sole trader excluded from P&L expenses?', answer: 'Because the owner and business are legally one; owner withdrawals are Drawings', explanation: 'Treating owner withdrawals as expense would artificially depress taxable business profit.' },
      { question: 'What happens to Net Profit if Bad Debts of ₦14,000 are written off?', answer: 'Net Profit decreases by ₦14,000 (and Debtors decrease by ₦14,000)', explanation: 'Bad debts are an operating expense matched against P&L.' },
    ],
  },
  {
    id: 'sss-accounting-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'Second Term',
    order: 11,
    title: 'Year-End Adjustments: Accruals and Prepayments',
    summary:
      'Applying the Accruals (Matching) Concept to adjust expenses and revenues for owing, prepaid, unearned, and receivable amounts at year-end.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Cash rarely enters or leaves a business neatly on 31st December for every exact twelve-month expense or revenue. December’s NEPA/PHCN electricity bill arrives in January, while annual shop rent or fire insurance paid in October covers nine months into next year. Accrual and prepayment adjustments ensure the Profit and Loss Account charges strictly twelve months of genuine usage.',
    definitions: [
      { term: 'Accrual (Owing Expense)', meaning: 'An expense incurred during the accounting period that remains unpaid at year-end—added to P&L expense and shown as a Current Liability.' },
      { term: 'Prepayment (Prepaid Expense)', meaning: 'Cash paid during the year covering a future accounting period—deducted from P&L expense and shown as a Current Asset.' },
      { term: 'Accrued Income (Income Receivable)', meaning: 'Revenue already earned (e.g., sub-tenant rent or bond interest) not yet collected in cash—added to P&L income and shown as a Current Asset.' },
      { term: 'Unearned Income (Income Received in Advance)', meaning: 'Cash collected from clients before delivering service—deducted from P&L income and shown as a Current Liability.' },
      { term: 'Matching Concept', meaning: 'Fundamental rule requiring expenses incurred in generating revenue to be matched in the exact same accounting year regardless of cash timing.' },
    ],
    formulas: [
      { label: 'Adjusted Expense for P&L', expression: 'P&L Expense = Cash Paid − Opening Accrual + Closing Accrual + Opening Prepayment − Closing Prepayment', notes: 'Opening balances reverse; Closing balances adjust into this year!' },
      { label: 'Provision for Doubtful Debts', expression: 'Required Provision = % × (Trade Debtors − Bad Debts);   Increase = Expense, Decrease = Income', notes: 'Only the CHANGE in provision hits P&L; total closing provision deducts from Debtors.' },
    ],
    sections: [
      {
        heading: 'Four-Quadrant Accruals and Prepayments Grid',
        paragraphs: [
          'Always apply the dual test on every year-end adjustment note. For Expenses Owing (Accrual), we consumed the service this year so P&L Expense INCREASES (+), and because we still owe money on 31st December, Balance Sheet Current Liabilities INCREASE.',
          'For Prepaid Expenses (e.g., insurance covering up to 31st March next year), 3 months belong to next year so P&L Expense DECREASES (−), and the unused benefit sits on the Balance Sheet under Current Assets.',
        ],
      },
      {
        heading: 'Provision for Doubtful Debts and Bad Debts Recovered',
        paragraphs: [
          'Prudence forbids overstating Debtors when past history shows roughly 5% fail to pay. Step 1: Write off confirmed Bad Debts completely against P&L and subtract them from Debtors FIRST. Step 2: Multiply the remaining Good Debtors by the provision rate.',
          'Step 3: Compare the new required provision against last year’s provision. If the provision rises (say ₦8,000 to ₦11,000), charge ONLY the ₦3,000 increase to P&L expenses. If it falls, credit the reduction as P&L income!',
        ],
      },
    ],
    typesList: [
      { name: 'Accrued Expense', description: 'Unpaid year-end bill added to expense and listed under Current Liabilities.', example: 'Salaries owing ₦45,000 on 31 Dec.' },
      { name: 'Prepaid Expense', description: 'Advance payment subtracted from expense and listed under Current Assets.', example: 'Rates prepaid ₦18,000 for next quarter.' },
      { name: 'Doubtful Debt Provision', description: 'Prudent percentage allowance reducing net collectible Debtors.', example: '5% of remaining Debtors ₦200,000 = ₦10,000.' },
    ],
    characteristics: [
      'Every closing adjustment affects both the Income Statement and the Balance Sheet.',
      'Opening Accrual (brought down Credit) reduces this year’s cash payment to isolate current usage.',
      'Opening Prepayment (brought down Debit) adds to this year’s usage.',
      'Bad Debts always subtract from Trade Debtors before calculating percentage Doubtful Debt provision.',
    ],
    advantages: [
      'Prevents managers from delaying bill payments just to make year-end profits look artificially higher.',
      'Complies with IFRS/IAS matching and prudence principles.',
      'Presents realistic Net Realizable Value of Trade Receivables.',
    ],
    disadvantages: [
      'Doubtful debt percentages require subjective estimation rather than exact certainty.',
      'Requires extra reversing entries at the start of the new financial year.',
      'Cash Profit and Accounting Profit diverge noticeably when receivables grow rapidly.',
    ],
    table: {
      title: 'Year-End Adjustment Dual Effect Matrix',
      headers: ['Adjustment Type', 'Income Statement (P&L)', 'Balance Sheet Classification'],
      rows: [
        ['Expense Accrued (Owing)', 'ADD to Expense', 'Current Liability'],
        ['Expense Prepaid (Advance)', 'SUBTRACT from Expense', 'Current Asset'],
        ['Income Accrued (Receivable)', 'ADD to Revenue', 'Current Asset'],
        ['Income Received in Advance', 'SUBTRACT from Revenue', 'Current Liability'],
        ['Increase in Doubtful Debt Provision', 'Charge Increase as Expense', 'Deduct Total Closing Provision from Debtors'],
      ],
    },
    diagram: {
      title: 'Expense Ledger T-Account with Opening & Closing Adjustments',
      ascii: 'DR  Rent & Rates Account  CR\n-----------------------------------------------\nJan 1 Prepaid b/d   15,000 | Jan 1 Accrued b/d  10,000\nBank Paid in Year  120,000 | Dec 31 P&L (bal)  133,000\nDec 31 Accrued c/d  18,000 | Dec 31 Prepaid c/d 10,000\nTotal              153,000 | Total             153,000',
      description: 'Prepayments sit as Debit balances b/d and c/d (assets); Accruals sit as Credit balances b/d and c/d (liabilities). The balancing figure transfers straight to Profit & Loss.',
    },
    workedExamples: [
      {
        problem: 'During 2025, a firm paid Electricity ₦92,000. On 1 Jan 2025, Electricity Accrued was ₦12,000. On 31 Dec 2025, Electricity Accrued was ₦19,000. Compute the P&L Electricity Expense and Balance Sheet entry.',
        steps: [
          'Formula: P&L Expense = Cash Paid − Opening Accrual + Closing Accrual.',
          'P&L Expense = ₦92,000 − ₦12,000 + ₦19,000 = ₦99,000.',
          'Balance Sheet on 31 Dec 2025 shows Current Liability: Electricity Accrued = ₦19,000.',
        ],
        answer: 'P&L Expense = ₦99,000; Current Liability = ₦19,000',
      },
      {
        problem: 'Trade Debtors stand at ₦310,000. Further Bad Debts of ₦10,000 must be written off. Provision for Doubtful Debts is maintained at 5% of good debtors; existing provision b/d was ₦12,000. Show P&L charges and Balance Sheet Debtors.',
        steps: [
          'Bad Debts written off = ₦10,000 (P&L Expense).',
          'Remaining Good Debtors = ₦310,000 − ₦10,000 = ₦300,000.',
          'New Provision required = 5% × ₦300,000 = ₦15,000.',
          'Increase in Provision = ₦15,000 − ₦12,000 = ₦3,000 (P&L Expense). Total P&L bad debt cost = ₦10,000 + ₦3,000 = ₦13,000.',
          'Balance Sheet Current Assets: Debtors ₦300,000 − Provision ₦15,000 = ₦285,000.',
        ],
        answer: 'P&L Charges: Bad Debts ₦10,000 + Increase in Provision ₦3,000; Net Debtors = ₦285,000',
      },
    ],
    keyPoints: [
      'Closing Accrual ADDS to expense and becomes a Current Liability.',
      'Closing Prepayment SUBTRACTS from expense and becomes a Current Asset.',
      'Unearned Revenue (Income in advance) is a Current Liability, not an asset.',
      'Deduct extra Bad Debts BEFORE computing percentage Doubtful Debt provision.',
      'Only the increase or decrease in provision enters Profit & Loss.',
    ],
    topicSummary:
      'Accruals, prepayments, and doubtful debt provisions align financial statements strictly with earned revenues, matched expenses, and prudent asset values.',
    practiceQuestions: [
      { question: 'Insurance paid is ₦120,000 for 12 months starting 1 April 2025. Financial year ends 31 December 2025. Find Insurance Expense and Prepayment.', answer: 'Expense ₦90,000; Prepayment ₦30,000', explanation: 'April–Dec is 9 months (9/12 × 120,000 = 90,000); Jan–Mar next year (3 months = ₦30,000) is prepaid.' },
      { question: 'Why is Income Received in Advance classified as a Current Liability?', answer: 'The business owes the service or refund to the customer', explanation: 'Until goods or services are delivered, advance cash is an obligation.' },
      { question: 'If Opening Provision for Doubtful Debts is ₦18,000 and Closing Provision needed is ₦14,000, how does the ₦4,000 difference hit P&L?', answer: 'Credited as P&L Other Income (+₦4,000)', explanation: 'A reduction in provision releases previously expensed profit back to income.' },
      { question: 'Salaries paid = ₦420,000; Opening Prepaid = ₦20,000; Closing Accrued = ₦35,000. Find P&L Salaries.', answer: '₦475,000', explanation: '420,000 + 20,000 + 35,000 = ₦475,000.' },
      { question: 'Which accounting concept requires adjusting accrued utility bills before reporting profit?', answer: 'Accruals (Matching) Concept', explanation: 'Expenses belong in the period benefits were consumed, regardless of payment date.' },
      { question: 'Debtors = ₦205,000; Additional Bad Debts = ₦5,000; Provision = 4%. Compute Net Balance Sheet Debtors.', answer: '₦192,000', explanation: 'Good Debtors = 200,000; Provision = 4% × 200,000 = 8,000; Net Debtors = ₦192,000.' },
    ],
  },
  {
    id: 'sss-accounting-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'Second Term',
    order: 12,
    title: 'Depreciation (Straight-Line and Reducing Balance)',
    summary:
      'Understanding causes of fixed asset depreciation, computing annual charges via Straight-Line and Reducing Balance methods, and asset disposal accounts.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Delivery vans, factory generators, and laptops do not last forever—from the moment they enter service, physical wear, rust, and technological obsolescence steadily consume their economic value. Charging the entire cost of a ₦5,000,000 truck to Year 1 would crush Year 1 profit while making Years 2–5 look artificially cheap. Depreciation spreads asset cost fairly across every year of useful service.',
    definitions: [
      { term: 'Depreciation', meaning: 'Systematic allocation of the depreciable cost of a tangible non-current asset over its estimated useful economic life.' },
      { term: 'Residual (Scrap) Value', meaning: 'Estimated net cash amount expected from selling or scrapping the asset at the end of its useful life.' },
      { term: 'Net Book Value (NBV)', meaning: 'Historical Cost of the asset minus total Accumulated Depreciation charged to date (NBV = Cost − Accum. Depr.).' },
      { term: 'Accumulated Depreciation', meaning: 'Cumulative contra-asset account summing every annual depreciation charge since purchase.' },
      { term: 'Asset Disposal Account', meaning: 'Temporary nominal clearing account comparing Disposal Proceeds against Net Book Value to isolate Profit or Loss on sale.' },
    ],
    formulas: [
      { label: 'Straight-Line Method', expression: 'Annual Depreciation = (Original Cost − Scrap Value) ÷ Useful Life (years)   OR   Rate% × Original Cost', notes: 'Constant equal naira charge every full year.' },
      { label: 'Reducing (Diminishing) Balance', expression: 'Annual Depreciation = Rate% × Current Net Book Value (Cost − Prior Accum. Depr.)', notes: 'Charge starts high in Year 1 and falls every year as NBV declines.' },
    ],
    sections: [
      {
        heading: 'Comparing Straight-Line and Reducing Balance Behaviour',
        paragraphs: [
          'Under Straight-Line depreciation, equal wear produces equal charges—ideal for buildings, office furniture, and leases whose utility stays steady across time. Under Reducing Balance, annual charges are heavier in early years when efficiency is peak and repairs are minimal, tapering down in later years as repair bills climb—ideal for vehicles and heavy plant.',
          'Crucially, Profit & Loss receives ONLY the current year’s depreciation charge (Dr P&L, Cr Provision for Depreciation), while the Balance Sheet deducts TOTAL Accumulated Depreciation from Original Cost.',
        ],
      },
      {
        heading: 'Four-Step Fixed Asset Disposal Ledger Routine',
        paragraphs: [
          'Whenever an asset is sold or traded in, close its original cost out of the Asset Account into Asset Disposal (Dr Disposal, Cr Asset at Cost). Next, clear ALL accumulated depreciation on THAT specific item (Dr Provision for Depreciation, Cr Disposal).',
          'Third, record cash/cheque proceeds received (Dr Bank/Cash, Cr Disposal). Finally, the balancing plug inside the Disposal Account reveals Profit on Disposal (if Credit > Debit, transferred to P&L Income) or Loss on Disposal (if Debit > Credit, charged to P&L Expense).',
        ],
      },
    ],
    typesList: [
      { name: 'Straight-Line Method', description: 'Applies fixed percentage to Original Cost (less scrap) yielding identical annual charges.', example: '₦1,000,000 cost, ₦100,000 scrap, 5 yrs = ₦180,000/yr.' },
      { name: 'Reducing Balance Method', description: 'Applies fixed percentage to diminishing Net Book Value each year.', example: '20% of ₦1,000,000 = ₦200k Yr 1; 20% of ₦800,000 = ₦160k Yr 2.' },
      { name: 'Revaluation Method', description: 'Used for loose tools/crates: Opening Value + Purchases − Closing Valuation = Depreciation.', example: 'Tools: ₦40k + ₦15k − ₦42k = ₦13k charge.' },
    ],
    characteristics: [
      'Depreciation is a non-cash accounting expense—it lowers Profit without paying out Bank cash.',
      'Freehold Land normally does NOT depreciate because it has indefinite useful life (except quarries/mines).',
      'Reducing Balance never mathematically hits zero as long as percentage < 100%.',
      'Time apportionment (months held ÷ 12) applies when assets are bought mid-year unless policy states full year.',
    ],
    advantages: [
      'Matches multi-year asset consumption smoothly against multi-year sales revenue.',
      'Prevents asset overstatement on the Balance Sheet (Prudence concept).',
      'Retains internal funds inside the business instead of overpaying dividends or tax.',
    ],
    disadvantages: [
      'Relies on estimates of lifespan and scrap value that may later prove inaccurate.',
      'Historical cost depreciation falls short of inflated modern replacement prices.',
      'Different methods allow two identical firms to report slightly different net profits.',
    ],
    table: {
      title: 'Straight-Line vs Reducing Balance Comparison',
      headers: ['Feature', 'Straight-Line Method', 'Reducing Balance Method'],
      rows: [
        ['Calculation Base', 'Original Cost (− Scrap)', 'Net Book Value (Cost − Accum. Depr.)'],
        ['Annual Charge Trend', 'Constant every year', 'Highest in Year 1, falls yearly'],
        ['Net Book Value at Life End', 'Equals exact Scrap Value (or ₦0)', 'Approaches scrap value asymptotically'],
        ['Best Suited Assets', 'Buildings, Furniture, Patents', 'Vehicles, Computers, Industrial Machines'],
      ],
    },
    diagram: {
      title: 'Annual Charge Profile Over 4 Years',
      ascii: 'Charge (₦)\n  ^  [Reducing Balance]  \\        /--- Straight-Line (Flat)\n  |                       \\______/\n  +-----------------------------------> Years 1  2  3  4',
      description: 'Straight-Line traces a horizontal flat charge; Reducing Balance slopes downward as NBV decreases.',
    },
    workedExamples: [
      {
        problem: 'A machine costs ₦500,000 with estimated scrap value ₦50,000 and useful life 5 years. Compare Year 1 and Year 2 depreciation under (a) Straight-Line and (b) 20% Reducing Balance.',
        steps: [
          '(a) Straight-Line = (₦500,000 − ₦50,000) ÷ 5 = ₦450,000 ÷ 5 = ₦90,000 per year in BOTH Year 1 and Year 2.',
          '(b) Reducing Balance Year 1 = 20% × ₦500,000 = ₦100,000. NBV end Yr 1 = ₦400,000.',
          'Reducing Balance Year 2 = 20% × ₦400,000 = ₦80,000. NBV end Yr 2 = ₦320,000.',
        ],
        answer: 'Straight-Line: Yr 1 = ₦90,000, Yr 2 = ₦90,000; Reducing: Yr 1 = ₦100,000, Yr 2 = ₦80,000',
      },
      {
        problem: 'A delivery van costing ₦1,200,000 with Accumulated Depreciation of ₦700,000 was sold for ₦580,000 cheque. Compute Profit or Loss on Disposal.',
        steps: [
          'Net Book Value at disposal = Original Cost − Accumulated Depreciation = ₦1,200,000 − ₦700,000 = ₦500,000.',
          'Compare Proceeds ₦580,000 vs NBV ₦500,000.',
          'Since Proceeds > NBV: Profit on Disposal = ₦580,000 − ₦500,000 = ₦80,000 (Credited to P&L).',
        ],
        answer: 'Profit on Disposal = ₦80,000',
      },
    ],
    keyPoints: [
      'Physical wear, obsolescence, effluxion of time, and depletion cause depreciation.',
      'Annual depreciation hits P&L Expense; Accumulated depreciation deducts from Asset Cost on Balance Sheet.',
      'Profit/Loss on Disposal = Sale Proceeds − Net Book Value.',
      'Freehold Land generally is not depreciated.',
      'Reducing Balance combines fairly with rising repair expenses in later years.',
    ],
    topicSummary:
      'Depreciation converts capital expenditure into realistic annual cost through Straight-Line, Reducing Balance, or Revaluation, with Asset Disposal accounts capturing exact sale gains or losses.',
    practiceQuestions: [
      { question: 'Calculate annual straight-line depreciation on a generator costing ₦840,000, scrap value ₦40,000, life 8 years.', answer: '₦100,000', explanation: '(840,000 − 40,000) ÷ 8 = ₦100,000.' },
      { question: 'A vehicle costs ₦2,000,000 and depreciates at 25% reducing balance. Find Net Book Value after 2 full years.', answer: '₦1,125,000', explanation: 'Yr 1 Depr = 500,000 -> NBV 1,500,000. Yr 2 Depr = 375,000 -> NBV = ₦1,125,000.' },
      { question: 'Equipment costing ₦400,000 with ₦260,000 accumulated depreciation sells for ₦115,000. Profit or Loss?', answer: 'Loss of ₦25,000', explanation: 'NBV = 140,000; Proceeds 115,000 − 140,000 = −₦25,000 Loss.' },
      { question: 'Name three causes of depreciation.', answer: 'Wear and tear, obsolescence, passage of time (or depletion)', explanation: 'Assets lose value physically, technologically, or contractually.' },
      { question: 'Does charging depreciation reduce the firm’s bank balance directly?', answer: 'No, depreciation is a non-cash book entry', explanation: 'Cash left when the asset was originally purchased.' },
      { question: 'Loose tools valued ₦32,000 at start, bought ₦18,000, valued ₦39,000 at end. Compute depreciation.', answer: '₦11,000', explanation: '32,000 + 18,000 − 39,000 = ₦11,000.' },
    ],
  },
  {
    id: 'sss-accounting-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'Second Term',
    order: 13,
    title: 'Control Accounts (Sales and Purchases Ledgers)',
    summary:
      'Constructing Sales Ledger (Debtors) and Purchases Ledger (Creditors) Control Accounts to detect ledger errors, handle contra entries, and speed up Trial Balances.',
    readMinutes: 17,
    notes: [],
    introduction:
      'A supermarket wholesaler may maintain 800 individual customer accounts inside the Sales Ledger and 250 supplier accounts inside the Purchases Ledger. If the Trial Balance fails to agree by ₦4,500, checking over 1,000 personal accounts blindly would waste days. Control Accounts create a single summary Total Debtors account and Total Creditors account in the General Ledger to localize errors fast.',
    definitions: [
      { term: 'Sales Ledger Control Account (Total Debtors)', meaning: 'Summary General Ledger account recording total credit sales, receipts, returns inwards, bad debts, and dishonoured cheques to verify individual Sales Ledger balances.' },
      { term: 'Purchases Ledger Control Account (Total Creditors)', meaning: 'Summary General Ledger account tracking total credit purchases, payments, returns outwards, and discounts received to cross-check Purchases Ledger totals.' },
      { term: 'Contra Entry (Set-Off)', meaning: 'Offsetting a mutual balance when the exact same party is simultaneously our customer AND our supplier—using the LOWER of the two balances.' },
      { term: 'Dishonoured Cheque', meaning: 'A customer’s cheque rejected by the bank (insufficient funds or irregular signature), reversing the receipt by DEBITING Total Debtors again.' },
      { term: 'Interest Charged on Overdue Account', meaning: 'Penalty interest added to a slow-paying debtor’s balance (DEBIT Total Debtors).' },
    ],
    formulas: [
      { label: 'Sales Ledger Control (Debtor Summary)', expression: 'Opening Debtors + Credit Sales + Dishonoured Cheques + Interest Charged − Cash/Cheques Received − Discount Allowed − Returns Inwards − Bad Debts − Contra = Closing Debtors', notes: 'Cash Sales NEVER enter Sales Ledger Control Account!' },
      { label: 'Purchases Ledger Control (Creditor Summary)', expression: 'Opening Creditors + Credit Purchases − Cash/Cheques Paid − Discount Received − Returns Outwards − Contra = Closing Creditors', notes: 'Cash Purchases NEVER enter Purchases Ledger Control Account!' },
    ],
    sections: [
      {
        heading: 'Sources of Entries and Exclusions',
        paragraphs: [
          'Notice a golden rule: Control Accounts summarize CREDIT transactions only—posted from total columns of Day Books (Sales Journal, Purchases Journal, Returns Journals) and Cash Book columns, NEVER from individual customer ledger pages (which would defeat the independent check!).',
          'Therefore, exclude Cash Sales, Cash Purchases, Trade Discounts (already stripped on invoices), and Provision for Doubtful Debts (Wait: Bad Debts WRITTEN OFF enter Sales Control; Provision for Doubtful Debts NEVER enters Sales Ledger Control Account!).',
        ],
      },
      {
        heading: 'Contra Settlements and Credit Balances in Sales Ledger',
        paragraphs: [
          'If Obi Ltd owes us ₦50,000 in Sales Ledger while we owe Obi Ltd ₦35,000 in Purchases Ledger, both parties agree to net out ₦35,000 (the smaller balance). The Contra entry is CREDITED in Sales Ledger Control and DEBITED in Purchases Ledger Control, leaving Obi owing net ₦15,000.',
          'Occasionally, a customer overpays or returns goods after settling—creating a minority CREDIT balance b/d inside the Sales Ledger alongside the normal large Debit balance.',
        ],
      },
    ],
    typesList: [
      { name: 'Sales Ledger Control Account', description: 'Tracks aggregate receivables; normal balance brought down is DEBIT.', example: 'Used to find missing Credit Sales in Incomplete Records.' },
      { name: 'Purchases Ledger Control Account', description: 'Tracks aggregate payables; normal balance brought down is CREDIT.', example: 'Used to verify total supplier claims before Balance Sheet sign-off.' },
      { name: 'Set-Off / Contra Adjustment', description: 'Clears overlapping customer-supplier debts using the smaller mutual figure.', example: 'Dr Purchases Control ₦20k, Cr Sales Control ₦20k.' },
    ],
    characteristics: [
      'Data comes directly from Books of Original Entry (Day Books & Cash Book), preserving independence.',
      'Dishonoured cheques reverse bank receipts by DEBITING Total Debtors.',
      'Cash refunds to customers who overpaid DEBIT Total Debtors.',
      'Allows immediate Trial Balance preparation without waiting for hundreds of personal ledger checks.',
    ],
    advantages: [
      'Pinpoints exactly which subsidiary ledger contains posting or casting arithmetic errors.',
      'Acts as an internal fraud check—ledger clerks cannot alter Control totals without detection.',
      'Instantly reports Total Trade Debtors and Total Trade Creditors to management.',
    ],
    disadvantages: [
      'Does NOT detect compensating errors or complete omissions from Day Books.',
      'Reconciling discrepancies between Control balance and Schedule of Debtors still requires careful error tracing.',
      'Cash transactions omitted from Day Books bypass control checks.',
    ],
    table: {
      title: 'Posting Guide: Sales Ledger Control vs Purchases Ledger Control',
      headers: ['Item', 'Sales Ledger Control (Debtors)', 'Purchases Ledger Control (Creditors)'],
      rows: [
        ['Credit Sales / Credit Purchases', 'DEBIT (+)', 'CREDIT (+)'],
        ['Cash / Cheques Paid or Received', 'CREDIT (−)', 'DEBIT (−)'],
        ['Returns Inwards / Outwards', 'CREDIT (−)', 'DEBIT (−)'],
        ['Discounts Allowed / Received', 'CREDIT (−)', 'DEBIT (−)'],
        ['Bad Debts Written Off', 'CREDIT (−)', 'Not Applicable'],
        ['Provision for Doubtful Debts', 'EXCLUDED', 'EXCLUDED'],
        ['Dishonoured Cheques', 'DEBIT (+) Debtors', 'CREDIT (+) Creditors (if our cheque bounced)'],
        ['Contra (Set-Off)', 'CREDIT (−)', 'DEBIT (−)'],
      ],
    },
    diagram: {
      title: 'Independent Double Verification Loop',
      ascii: 'Day Books & Cash Book Totals ---> [Control Account Balance]\n                                           ==  (Must Agree!)\nIndividual Invoices ----------> [Sum of Personal Ledger Balances]',
      description: 'Because Control Accounts take totals directly from Books of Original Entry while personal ledgers post line by line, matching balances prove posting accuracy.',
    },
    workedExamples: [
      {
        problem: 'Prepare Closing Debtors from Sales Ledger Control data: Opening Debtors ₦150,000, Credit Sales ₦480,000, Cash Sales ₦90,000, Cash from Debtors ₦410,000, Returns Inwards ₦15,000, Discount Allowed ₦10,000, Bad Debts ₦8,000, Dishonoured Cheque ₦12,000, Provision for Doubtful Debts ₦9,000.',
        steps: [
          'Exclude Cash Sales (₦90,000) and Provision for Doubtful Debts (₦9,000)—neither enters Sales Ledger Control.',
          'Debit Total = Opening Debtors ₦150,000 + Credit Sales ₦480,000 + Dishonoured Cheque ₦12,000 = ₦642,000.',
          'Credit Total = Cash Received ₦410,000 + Returns Inwards ₦15,000 + Discount Allowed ₦10,000 + Bad Debts ₦8,000 = ₦443,000.',
          'Closing Debtors Balance c/d = ₦642,000 − ₦443,000 = ₦199,000 (Debit b/d).',
        ],
        answer: 'Closing Sales Ledger Control Balance = ₦199,000',
      },
      {
        problem: 'Opening Creditors ₦95,000, Credit Purchases ₦320,000, Cash Paid to Suppliers ₦265,000, Discount Received ₦7,500, Returns Outwards ₦12,500, Contra Set-Off ₦14,000. Find Closing Creditors.',
        steps: [
          'Credit Total = Opening Creditors ₦95,000 + Credit Purchases ₦320,000 = ₦415,000.',
          'Debit Total = Cash Paid ₦265,000 + Discount Received ₦7,500 + Returns Outwards ₦12,500 + Contra ₦14,000 = ₦299,000.',
          'Closing Creditors Balance c/d = ₦415,000 − ₦299,000 = ₦116,000 (Credit b/d).',
        ],
        answer: 'Closing Purchases Ledger Control Balance = ₦116,000',
      },
    ],
    keyPoints: [
      'Cash Sales, Cash Purchases, and Doubtful Debt Provisions NEVER enter Control Accounts.',
      'Bad Debts WRITTEN OFF enter Sales Ledger Control on the Credit side.',
      'Dishonoured Cheques from customers are DEBITED back into Sales Ledger Control.',
      'Set-off (Contra) Credits Sales Ledger Control and Debits Purchases Ledger Control.',
      'Always build Control Accounts from Day Book totals, not individual customer pages.',
    ],
    topicSummary:
      'Sales and Purchases Ledger Control Accounts summarize credit books independently to catch posting errors early, reconcile contra set-offs, and establish clean Total Debtors and Creditors.',
    practiceQuestions: [
      { question: 'Why is Provision for Doubtful Debts omitted from the Sales Ledger Control Account?', answer: 'It is a General Ledger estimate, not a customer transaction recorded in Day Books', explanation: 'Individual customer balances remain at full collectible face value until actually written off as bad debts.' },
      { question: 'Where is a Dishonoured Customer Cheque entered in the Sales Ledger Control Account?', answer: 'Debit side', explanation: 'Reverses the cancelled payment so the customer owes the business once again.' },
      { question: 'Calculate Closing Debtors: Opening ₦80k, Credit Sales ₦250k, Receipts ₦210k, Discount Allowed ₦5k, Contra ₦10k.', answer: '₦105,000', explanation: '(80k + 250k) − (210k + 5k + 10k) = ₦105,000.' },
      { question: 'If Ada is a debtor for ₦40,000 and a creditor for ₦28,000, what amount is used for the Contra entry?', answer: '₦28,000', explanation: 'Only the lower overlapping sum can be cancelled.' },
      { question: 'Name two items excluded from a Purchases Ledger Control Account.', answer: 'Cash Purchases and Trade Discounts', explanation: 'Cash purchases go straight to Cash Book/Purchases; trade discounts never enter books.' },
      { question: 'What is the primary purpose of Control Accounts?', answer: 'To locate errors quickly within subsidiary ledgers and deter fraud', explanation: 'Self-balancing totals isolate mistakes between General, Sales, and Purchases Ledgers.' },
    ],
  },
  {
    id: 'sss-accounting-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'Second Term',
    order: 14,
    title: 'Incomplete Records and Single Entry',
    summary:
      'Computing profit from Statement of Affairs comparisons and reconstructing missing Sales, Purchases, and Cash balances using Control Accounts and mark-up ratios.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Millions of market traders, mechanics, and tailoring shops keep only a notebook of debtor IOUs, a bank passbook, and a bundle of supplier receipts—never maintaining formal double-entry ledgers. Worse still, fire or flood can destroy half a firm’s records. Incomplete Records accounting reconstructs missing figures logically to prepare full Trading, Profit and Loss Statements.',
    definitions: [
      { term: 'Single Entry System', meaning: 'Informal record-keeping where only cash movements and personal customer/supplier balances are noted without full dual Nominal accounts.' },
      { term: 'Statement of Affairs', meaning: 'A Balance-Sheet-style listing of Assets minus Liabilities at a specific date used when proper double-entry Capital is unknown.' },
      { term: 'Mark-Up', meaning: 'Gross Profit expressed as a fraction or percentage of Cost of Goods Sold (GP ÷ Cost).' },
      { term: 'Margin', meaning: 'Gross Profit expressed as a fraction or percentage of Selling Price / Net Sales (GP ÷ Sales).' },
      { term: 'Cash Takings / Stolen Cash', meaning: 'Missing cash balance deduced as the balancing figure in a reconstructed Cash/Bank Summary.' },
    ],
    formulas: [
      { label: 'Net Worth Method (Statement of Affairs)', expression: 'Net Profit = Closing Capital − Opening Capital + Drawings − Additional Capital Introduced', notes: 'Compare Closing Net Worth against Opening Net Worth.' },
      { label: 'Mark-Up & Margin Bridge', expression: 'If Mark-Up = 1/n of Cost  ==>  Margin = 1/(n + 1) of Sales   (e.g., 25% [1/4] Mark-Up = 20% [1/5] Margin)', notes: 'Always convert Mark-Up ↔ Margin cleanly before solving COGS or Sales!' },
    ],
    sections: [
      {
        heading: 'Method 1: Statement of Affairs (Capital Comparison)',
        paragraphs: [
          'When no details of Sales, Purchases, or individual Expenses exist, list all Assets minus Liabilities at 1st January to get Opening Capital, and list all Assets minus Liabilities at 31st December to get Closing Capital.',
          'Remember the logic of equity: Closing Capital exceeds Opening Capital because Net Profit and Additional Capital pushed it up, while Drawings pulled it down. Therefore: Profit = Closing Capital − Opening Capital + Drawings − New Capital.',
        ],
      },
      {
        heading: 'Method 2: Reconstructing Missing Ledgers (WAEC 4-Step Pipeline)',
        paragraphs: [
          'When the trader asks for a full Trading, Profit and Loss Account despite missing Sales or Purchases totals, follow four steps strictly: (1) Prepare Opening Statement of Affairs to get Opening Capital; (2) Reconstruct Sales Ledger Control to find Credit Sales, and Purchases Ledger Control to find Credit Purchases.',
          '(3) Build a Cash/Bank Summary to uncover missing Cash Sales, Cash Takings, or Closing Cash; (4) If Purchases or Sales remain missing, apply Mark-Up or Margin ratios on Cost of Goods Sold!',
        ],
      },
    ],
    typesList: [
      { name: 'Pure Statement of Affairs', description: 'Finds overall Net Profit via Opening and Closing Net Worth only.', example: 'Cannot show Gross Profit or Sales breakdown.' },
      { name: 'Full Conversion Method', description: 'Reconstructs Control Accounts, Cash Book, and Mark-Up to produce full Trading & P&L.', example: 'Yields complete Trading Account and Balance Sheet.' },
      { name: 'Stock Loss Estimation', description: 'Uses normal Gross Profit Margin to compute Opening/Closing stock destroyed by fire.', example: 'Deducts salvageable undamaged goods to value insurance claim.' },
    ],
    characteristics: [
      'Relies on Control Accounts in reverse to solve unknown Credit Sales or Credit Purchases.',
      'Converts Mark-Up (%) on Cost cleanly into Margin (%) on Sales (and vice versa).',
      'Reconciles Opening Cash + Receipts − Payments = Closing Cash (or cash drawings).',
      'Opening Capital MUST equal Opening Assets minus Opening Liabilities.',
    ],
    advantages: [
      'Allows small informal traders to file credible tax returns and loan applications retroactively.',
      'Estimates exact fire or burglary inventory losses for insurance claims.',
      'Exposes unexplained cash shortages or staff pilferage.',
    ],
    disadvantages: [
      'Time-consuming reconstruction prone to omission errors if receipts were lost.',
      'Pure Capital Comparison hides whether low profit came from poor mark-up or theft.',
      'Provides weak internal audit trails compared with continuous double entry.',
    ],
    table: {
      title: 'Standard Mark-Up to Margin Conversion Table',
      headers: ['Mark-Up (% on Cost)', 'Fraction on Cost', 'Equivalent Margin on Sales', 'Margin (% on Sales)'],
      rows: [
        ['20%', '1/5', '1/6', '16.67%'],
        ['25%', '1/4', '1/5', '20%'],
        ['33⅓%', '1/3', '1/4', '25%'],
        ['50%', '1/2', '1/3', '33⅓%'],
        ['100%', '1/1', '1/2', '50%'],
      ],
    },
    diagram: {
      title: 'Missing Figures Reconstruction Pipeline',
      ascii: 'Assets − Liabilities (Jan 1) ----------> Opening Capital\nDebtors Control (Receipts + End Bal) --> Credit Sales\nCreditors Control (Payments + End Bal) -> Credit Purchases\nCash Book Balancing -------------------> Cash Drawings / Cash Sales\n      \\---> Full Trading, P&L & Balance Sheet',
      description: 'Each partial summary unlocks one missing anchor until every final account line is known.',
    },
    workedExamples: [
      {
        problem: 'Bola started 2025 with Assets ₦420,000 and Liabilities ₦90,000. At 31 Dec 2025, Assets totaled ₦580,000 and Liabilities ₦110,000. During 2025, Bola withdrew ₦75,000 cash and injected ₦40,000 new capital. Find Net Profit.',
        steps: [
          'Opening Capital = ₦420,000 − ₦90,000 = ₦330,000.',
          'Closing Capital = ₦580,000 − ₦110,000 = ₦470,000.',
          'Net Profit = Closing Capital ₦470,000 − Opening Capital ₦330,000 + Drawings ₦75,000 − New Capital ₦40,000.',
          'Net Profit = ₦140,000 + ₦75,000 − ₦40,000 = ₦175,000.',
        ],
        answer: 'Net Profit = ₦175,000',
      },
      {
        problem: 'Total Sales are ₦500,000 and the trader prices goods at a standard 25% Mark-Up on Cost. Opening Stock = ₦70,000, Closing Stock = ₦90,000. Find Gross Profit, COGS, and Purchases.',
        steps: [
          'Convert Mark-Up 25% (1/4 of Cost) to Margin = 1/(4 + 1) = 1/5 = 20% of Sales.',
          'Gross Profit = 20% × ₦500,000 = ₦100,000.',
          'Cost of Goods Sold = Sales − Gross Profit = ₦500,000 − ₦100,000 = ₦400,000.',
          'Since COGS = Opening Stock + Purchases − Closing Stock: ₦400,000 = ₦70,000 + Purchases − ₦90,000.',
          'Purchases = ₦400,000 − ₦70,000 + ₦90,000 = ₦420,000.',
        ],
        answer: 'Gross Profit = ₦100,000; COGS = ₦400,000; Purchases = ₦420,000',
      },
    ],
    keyPoints: [
      'Profit = Closing Capital − Opening Capital + Drawings − Additional Capital.',
      'Mark-Up 1/n on Cost equals Margin 1/(n+1) on Sales.',
      'Sales Ledger Control solves unknown Credit Sales; Purchases Control solves Credit Purchases.',
      'Cash Sales plus Credit Sales equal Total Turnover.',
      'Statement of Affairs uses the Balance Sheet equation without a Trial Balance.',
    ],
    topicSummary:
      'Incomplete Records accounting uses Statements of Affairs, reverse Control Accounts, Cash summaries, and Mark-Up/Margin ratios to recover profit and financial position cleanly.',
    practiceQuestions: [
      { question: 'Opening Capital ₦250k, Closing Capital ₦340k, Drawings ₦30k, Extra Capital ₦50k. Find Net Profit.', answer: '₦70,000', explanation: '340k − 250k + 30k − 50k = ₦70,000.' },
      { question: 'If a trader applies a 50% Mark-Up on Cost, what percentage Gross Profit Margin is earned on Sales?', answer: '33⅓% (or 1/3)', explanation: '50% = 1/2 on Cost => 1/(2+1) = 1/3 = 33⅓% on Sales.' },
      { question: 'Opening Debtors ₦40k, Cash received from debtors ₦180k, Closing Debtors ₦55k. Find Credit Sales.', answer: '₦195,000', explanation: '180k + 55k − 40k = ₦195,000.' },
      { question: 'Why is a Statement of Affairs not called a Balance Sheet?', answer: 'It is compiled from estimates/inventories rather than a balanced double-entry Trial Balance', explanation: 'Capital is derived as a residual plug instead of balanced ledger equity.' },
      { question: 'Goods costing ₦240,000 sell at a 20% Margin on Sales. Compute Total Sales.', answer: '₦300,000', explanation: 'Cost = 80% of Sales => Sales = 240,000 ÷ 0.80 = ₦300,000.' },
      { question: 'How do you find missing Cash Stolen if Cash Opening + Cash Sales = ₦150k, Bankings + Cash Expenses = ₦118k, Closing Cash Count = ₦12k?', answer: '₦20,000', explanation: 'Expected Cash = 150k − 118k = 32k; Actual 12k => Missing = ₦20,000.' },
    ],
  },
  {
    id: 'sss-accounting-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'Second Term',
    order: 15,
    title: 'Manufacturing Accounts',
    summary:
      'Separating Direct Prime Cost, Factory Overheads, and Work-in-Progress to calculate Production Cost of Goods Completed prior to Trading Account transfer.',
    readMinutes: 18,
    notes: [],
    introduction:
      'A retail store buys ready-made bread and sells it unchanged, so its Trading Account simply lists Purchases. By contrast, a flour mill, shoe factory, or plastic bottle plant buys raw materials, pays factory machinists, runs heavy diesel generators, and keeps half-finished items on the assembly line. Manufacturing Accounts isolate true Production Cost before finished goods enter the retail Trading Account.',
    definitions: [
      { term: 'Direct Materials', meaning: 'Raw inputs consumed directly in making the physical product (e.g., leather for shoes, cocoa for chocolate), adjusted for opening/closing raw stock and carriage inwards.' },
      { term: 'Direct Labour (Manufacturing Wages)', meaning: 'Wages paid strictly to hands-on factory operatives fabricating goods on the shop floor.' },
      { term: 'Direct Expenses (Royalties)', meaning: 'Identifiable unit charges per output batch such as patent royalties or special machine hire.' },
      { term: 'Prime Cost', meaning: 'Sum of all three direct inputs: Raw Materials Consumed + Direct Labour + Direct Expenses.' },
      { term: 'Factory Overheads', meaning: 'Indirect production costs incurred inside the plant—factory rent, factory power, supervisor salaries, and factory machinery depreciation.' },
    ],
    formulas: [
      { label: 'Prime Cost', expression: 'Prime Cost = Raw Materials Consumed + Direct Labour + Direct Expenses', notes: 'Materials Consumed = Opening Raw Stock + Purchases + Carriage Inwards − Returns Outwards − Closing Raw Stock.' },
      { label: 'Production Cost of Completed Goods', expression: 'Production Cost = Prime Cost + Factory Overheads + Opening Work-in-Progress − Closing Work-in-Progress', notes: 'Replaces "Purchases" inside the Trading Account!' },
    ],
    sections: [
      {
        heading: 'Three-Inventory Structure in Manufacturing',
        paragraphs: [
          'Unlike wholesalers who count only ONE stock (Finished Goods), factories maintain THREE distinct inventories on 31st December: (1) Raw Materials Stock (adjusted inside Prime Cost), (2) Work-in-Progress / WIP (semi-finished goods adjusted after Factory Overheads), and (3) Finished Goods Stock (placed inside the Trading Account!).',
          'All THREE closing inventories sit together as Current Assets on the Balance Sheet!',
        ],
      },
      {
        heading: 'Apportioning Shared Overheads and Unrealized Profit on Stock',
        paragraphs: [
          'Rent, electricity, and insurance often cover both the Factory floor and the Head Office. Split them exactly by exam ratio (e.g., 3/4 Factory Overhead in Manufacturing Account; 1/4 Office Expense in Profit & Loss).',
          'Occasionally, a factory transfers goods to Trading at "Factory Cost + 20% Mark-Up" to measure Factory Profit. At year-end, unsold Finished Goods still sitting in the warehouse contain fake internal profit—so deduct Closing Provision for Unrealized Profit from P&L Net Profit AND from Closing Finished Goods on the Balance Sheet!',
        ],
      },
    ],
    typesList: [
      { name: 'Prime Cost Section', description: 'Direct Materials Consumed + Direct Factory Wages + Direct Royalties.', example: '₦450k materials + ₦220k labour + ₦30k royalties = ₦700k Prime Cost.' },
      { name: 'Factory Overhead Section', description: 'Indirect factory expenses added before adjusting WIP.', example: 'Plant depreciation, factory supervisor pay, factory electricity.' },
      { name: 'Manufacturing Profit Transfer', description: 'Optional transfer at Market Value creating Factory Profit credited to P&L (net of Unrealized Profit provision).', example: 'Cost ₦800k transferred at ₦960k gives ₦160k Factory Profit.' },
    ],
    characteristics: [
      'Office salaries, sales commissions, and delivery van expenses NEVER enter the Manufacturing Account.',
      'Production Cost of Finished Goods transfers out of Manufacturing Credit into Trading Debit.',
      'All three closing stocks (Raw, WIP, Finished) appear under Balance Sheet Current Assets.',
      'Prime Cost + Factory Overheads = Total Factory Cost before WIP adjustment.',
    ],
    advantages: [
      'Reveals exact unit manufacturing cost so management knows whether making beats outsourcing.',
      'Separates factory production efficiency from retail selling performance.',
      'Controls waste across raw material storage and indirect plant overheads.',
    ],
    disadvantages: [
      'Requires accurate stock valuation across three stages including subjective WIP percentage completion.',
      'Overhead allocation ratios between factory and office involve estimation.',
      'Unrealized profit adjustments add complexity when factories price above cost.',
    ],
    table: {
      title: 'Cost Allocation: Manufacturing Account vs Profit & Loss',
      headers: ['Cost Item', 'Account Destination', 'Exact Sub-Section'],
      rows: [
        ['Raw Materials & Carriage Inwards', 'Manufacturing Account', 'Prime Cost (Direct Materials Consumed)'],
        ['Factory Operatives Wages', 'Manufacturing Account', 'Prime Cost (Direct Labour)'],
        ['Patent Royalties Paid per Unit', 'Manufacturing Account', 'Prime Cost (Direct Expense)'],
        ['Factory Supervisor Salary & Plant Depr.', 'Manufacturing Account', 'Factory Overheads'],
        ['Salesperson Salary & Delivery Van Depr.', 'Profit & Loss Account', 'Selling & Distribution Expense'],
        ['Office Rent & Audit Fees', 'Profit & Loss Account', 'Administrative Expense'],
      ],
    },
    diagram: {
      title: 'Three-Stage Manufacturing Flow',
      ascii: '[Raw Materials Consumed + Direct Labour + Royalties = PRIME COST]\n                              +\n                     [Factory Overheads]\n                              +\n                 [Opening WIP − Closing WIP]\n                              =\n       [PRODUCTION COST] ---> Trading Account (replaces Purchases)',
      description: 'Costs accumulate sequentially from Direct Prime Cost through Factory Overheads and WIP into the Trading Account.',
    },
    workedExamples: [
      {
        problem: 'Raw Materials: Opening ₦50,000, Purchases ₦310,000, Carriage Inwards ₦15,000, Closing ₦65,000. Direct Labour ₦180,000, Royalties ₦20,000. Factory Overheads: Power ₦45,000, Supervisor ₦60,000, Plant Depreciation ₦35,000. WIP: Opening ₦28,000, Closing ₦18,000. Compute Prime Cost and Production Cost.',
        steps: [
          'Raw Materials Consumed = ₦50,000 + ₦310,000 + ₦15,000 − ₦65,000 = ₦310,000.',
          'Prime Cost = ₦310,000 + ₦180,000 + ₦20,000 = ₦510,000.',
          'Total Factory Overheads = ₦45,000 + ₦60,000 + ₦35,000 = ₦140,000.',
          'Total Factory Cost = ₦510,000 + ₦140,000 = ₦650,000.',
          'Production Cost = ₦650,000 + Opening WIP ₦28,000 − Closing WIP ₦18,000 = ₦660,000.',
        ],
        answer: 'Prime Cost = ₦510,000; Production Cost = ₦660,000',
      },
      {
        problem: 'Using Production Cost ₦660,000 above, Finished Goods Opening = ₦80,000, Closing = ₦95,000, Sales = ₦900,000. Compute Gross Profit.',
        steps: [
          'Cost of Goods Sold = Opening Finished Stock ₦80,000 + Production Cost ₦660,000 − Closing Finished Stock ₦95,000 = ₦645,000.',
          'Gross Profit = Sales ₦900,000 − COGS ₦645,000 = ₦255,000.',
        ],
        answer: 'Gross Profit = ₦255,000',
      },
    ],
    keyPoints: [
      'Prime Cost = Direct Materials Consumed + Direct Labour + Direct Expenses.',
      'Production Cost = Prime Cost + Factory Overheads + Opening WIP − Closing WIP.',
      'Office and selling expenses stay OUT of the Manufacturing Account.',
      'All three closing inventories (Raw Materials, WIP, Finished Goods) sit under Current Assets.',
      'Unrealized profit in unsold finished stock deducts from both P&L Net Profit and Closing Stock.',
    ],
    topicSummary:
      'Manufacturing Accounts trace Direct Prime Cost, Factory Overheads, and Work-in-Progress cleanly to determine true Production Cost before computing Trading Gross Profit.',
    practiceQuestions: [
      { question: 'Define Prime Cost with its three component elements.', answer: 'Direct Materials Consumed + Direct Labour + Direct Expenses', explanation: 'Costs directly traceable to physical units produced.' },
      { question: 'Where do Factory Power and Delivery Van Depreciation appear respectively?', answer: 'Manufacturing Account (Factory Overhead) and Profit & Loss (Selling Expense)', explanation: 'Factory power runs machines; delivery vans transport finished goods to buyers.' },
      { question: 'Prime Cost = ₦420,000, Factory Overheads = ₦130,000, Opening WIP = ₦25,000, Closing WIP = ₦35,000. Compute Production Cost.', answer: '₦540,000', explanation: '420,000 + 130,000 + 25,000 − 35,000 = ₦540,000.' },
      { question: 'Which three inventory figures appear on a manufacturer’s Balance Sheet?', answer: 'Closing Raw Materials, Closing Work-in-Progress, and Closing Finished Goods', explanation: 'All unsold/unconsumed stock assets belong under Current Assets.' },
      { question: 'What replaces "Purchases" inside a manufacturer’s Trading Account?', answer: 'Cost of Production (or Transfer Value of Completed Goods)', explanation: 'The factory supplies finished goods to the sales department instead of external suppliers.' },
      { question: 'If Factory transfers cost ₦500,000 at 20% mark-up and 10% of output remains unsold, compute Unrealized Profit.', answer: '₦10,000', explanation: 'Factory Profit = 20% × 500,000 = ₦100,000; 10% unsold = ₦10,000 unrealized profit.' },
    ],
  },
  {
    id: 'sss-accounting-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'Second Term',
    order: 16,
    title: 'Non-Profit Accounts (Receipts and Payments)',
    summary:
      'Accounting for clubs, churches, and charities: Receipts and Payments Account, Subscriptions Ledger, Income & Expenditure Account, Bar Trading, and Accumulated Fund.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Sports clubs, alumni associations, churches, and community charities do not exist to enrich shareholders—their members pay annual subscriptions and hold fundraisers purely to sustain facilities and community services. Because their goal is service rather than profit, non-profit organizations use specialized terminology: Surplus instead of Net Profit, Deficit instead of Net Loss, and Accumulated Fund instead of Owner’s Capital.',
    definitions: [
      { term: 'Receipts and Payments Account', meaning: 'A simple summary of all CASH and BANK inflows and outflows for the year—mixing capital and revenue items identically to a Cash Book.' },
      { term: 'Income and Expenditure Account', meaning: 'Equivalent to a Profit & Loss Account built on the ACCRUALS basis, showing revenue incomes vs revenue expenses to reveal Surplus or Deficit.' },
      { term: 'Accumulated Fund', meaning: 'The non-profit equivalent of Opening Capital—computed as Opening Total Assets minus Opening Total Liabilities.' },
      { term: 'Subscriptions', meaning: 'Periodic membership dues forming the primary revenue stream, adjusted carefully for members in arrears and members paid in advance.' },
      { term: 'Life Membership / Entrance Fees', meaning: 'Long-term or one-off joining fees often spread over several years or credited directly to the Accumulated Fund per club constitution.' },
    ],
    formulas: [
      { label: 'Accumulated Fund', expression: 'Opening Accumulated Fund = Opening Club Assets − Opening Club Liabilities', notes: 'Wait—check Opening Subscriptions in Arrears (Asset) vs Opening Subscriptions in Advance (Liability)!' },
      { label: 'Subscriptions Revenue for Income & Expenditure', expression: 'I&E Subscriptions = Cash Received − Opening Arrears + Closing Arrears + Opening Advance − Closing Advance', notes: 'Arrears = Asset (Debtor); Advance = Liability (Creditor).' },
    ],
    sections: [
      {
        heading: 'Receipts & Payments vs Income & Expenditure',
        paragraphs: [
          'Spot the four critical differences! Receipts & Payments includes Opening & Closing Cash/Bank balances AND Capital items (buying club furniture, selling old sports equipment), whereas Income & Expenditure EXCLUDES cash balances and Capital purchases, while ADDING non-cash Depreciation, Accruals, and Subscription adjustments.',
          'When a club runs a refreshment Bar or Café, prepare a mini Bar Trading Account (Bar Sales − Cost of Bar Goods − Bar Steward Wages) first, then transfer ONLY Bar Profit into the Income & Expenditure Account!',
        ],
      },
      {
        heading: 'Mastering the Subscriptions T-Account',
        paragraphs: [
          'Treat Subscriptions in Arrears exactly like Debtors (Opening Debit b/d, Closing Credit c/d carried to Current Assets) and Subscriptions in Advance exactly like Unearned Income (Opening Credit b/d, Closing Debit c/d carried to Current Liabilities).',
          'Cash banked during the year credits the Subscriptions Account; the final balancing figure transfers cleanly to the Income & Expenditure Account. Note: if past arrears are declared irrecoverable, write them off as an expense or deduct from receivables.',
        ],
      },
    ],
    typesList: [
      { name: 'Receipts & Payments Account', description: 'Cash-basis summary tracking actual naira banked and paid out.', example: 'Includes ₦250,000 cash spent buying new gym weights.' },
      { name: 'Bar / Refreshment Trading', description: 'Isolates net profit from secondary club catering operations.', example: 'Bar Sales ₦180k − COGS ₦105k − Wages ₦25k = ₦50k Bar Profit.' },
      { name: 'Income & Expenditure Account', description: 'Accrual-basis revenue statement yielding Surplus or Deficit.', example: 'Surplus ₦64,000 adds to Accumulated Fund on Balance Sheet.' },
    ],
    characteristics: [
      'Uses "Surplus" (Excess of Income over Expenditure) instead of Net Profit.',
      'Uses "Deficit" (Excess of Expenditure over Income) instead of Net Loss.',
      'Accumulated Fund replaces Owner’s Equity and cannot be withdrawn as Drawings.',
      'Donations specifically earmarked (e.g., Building Fund) go straight to Balance Sheet Reserves unless general.',
    ],
    advantages: [
      'Prevents club treasurers from overspending based on misleading cash balances alone.',
      'Tracks unpaid member subscriptions systematically via arrears records.',
      'Demonstrates transparent stewardship to donors, trustees, and members.',
    ],
    disadvantages: [
      'Volunteer treasurers sometimes omit accrual adjustments if untrained.',
      'Deciding whether entrance fees and donations are capital or revenue requires policy rules.',
      'Old club trophies or donated grounds are tricky to value on Balance Sheets.',
    ],
    table: {
      title: 'Trading Business vs Non-Profit Organization Terminology',
      headers: ['Commercial Sole Trader', 'Non-Profit Club / Society'],
      rows: [
        ['Cash Book Summary', 'Receipts and Payments Account'],
        ['Profit and Loss Account', 'Income and Expenditure Account'],
        ['Net Profit / Net Loss', 'Surplus / Deficit'],
        ['Capital', 'Accumulated Fund'],
        ['Sales Revenue', 'Subscriptions, Donations & Bar Profit'],
      ],
    },
    diagram: {
      title: 'Subscriptions Account Balancing Flow',
      ascii: 'DR  Subscriptions Account  CR\n-----------------------------------------------\nArrears b/d (Asset)  12k | Advance b/d (Liab.)   8k\nIncome & Exp (BAL)  146k | Cash Received (R&P) 140k\nAdvance c/d (Liab.)  10k | Arrears c/d (Asset)  20k\nTotal               168k | Total               168k',
      description: 'Opening Arrears sit Debit; Opening Advance sits Credit. Balancing yields exact Income & Expenditure subscription revenue.',
    },
    workedExamples: [
      {
        problem: 'Eagle Sports Club received ₦320,000 cash subscriptions in 2025. Subscriptions in Arrears: 1 Jan ₦25,000, 31 Dec ₦38,000. Subscriptions in Advance: 1 Jan ₦15,000, 31 Dec ₦22,000. Calculate Subscription Income for 2025 and Balance Sheet entries.',
        steps: [
          'Income = Cash Received − Opening Arrears + Closing Arrears + Opening Advance − Closing Advance.',
          'Income = ₦320,000 − ₦25,000 + ₦38,000 + ₦15,000 − ₦22,000 = ₦326,000.',
          'Balance Sheet 31 Dec 2025: Current Asset (Subscriptions in Arrears) = ₦38,000; Current Liability (Subscriptions in Advance) = ₦22,000.',
        ],
        answer: 'I&E Subscriptions = ₦326,000; Current Asset = ₦38,000; Current Liability = ₦22,000',
      },
      {
        problem: 'On 1 Jan 2025, Hope Charity owned Clubhouse ₦1,500,000, Equipment ₦300,000, Cash ₦85,000, Subscriptions in Arrears ₦25,000, and owed Electricity ₦18,000 and Subscriptions in Advance ₦15,000. Compute Opening Accumulated Fund.',
        steps: [
          'Opening Assets = ₦1,500,000 + ₦300,000 + ₦85,000 + ₦25,000 = ₦1,910,000.',
          'Opening Liabilities = ₦18,000 + ₦15,000 = ₦33,000.',
          'Opening Accumulated Fund = ₦1,910,000 − ₦33,000 = ₦1,877,000.',
        ],
        answer: 'Opening Accumulated Fund = ₦1,877,000',
      },
    ],
    keyPoints: [
      'Receipts & Payments uses Cash basis; Income & Expenditure uses Accruals basis.',
      'Capital equipment purchases appear in Receipts & Payments, NEVER in Income & Expenditure.',
      'Subscriptions in Arrears = Current Asset; Subscriptions in Advance = Current Liability.',
      'Opening Accumulated Fund = Opening Assets − Opening Liabilities.',
      'Surplus increases Accumulated Fund; Deficit decreases it.',
    ],
    topicSummary:
      'Non-profit accounting bridges cash Receipts and Payments into accrual-based Income and Expenditure statements via Subscriptions adjustments and Accumulated Fund tracking.',
    practiceQuestions: [
      { question: 'Why is the purchase of a ₦400,000 club lawnmower omitted from the Income and Expenditure Account?', answer: 'It is Capital Expenditure', explanation: 'Only annual depreciation on the lawnmower enters Income & Expenditure; the cost sits on the Balance Sheet.' },
      { question: 'Cash subscriptions received = ₦190,000; Closing Arrears = ₦24,000; Closing Advance = ₦14,000 (no opening balances). Find I&E Subscriptions.', answer: '₦200,000', explanation: '190,000 + 24,000 − 14,000 = ₦200,000.' },
      { question: 'How are Opening Subscriptions in Arrears treated when computing Opening Accumulated Fund?', answer: 'Included as an Opening Asset', explanation: 'Unpaid member dues owed to the club are collectible assets.' },
      { question: 'What term replaces "Net Loss" in a non-profit organization?', answer: 'Deficit (or Excess of Expenditure over Income)', explanation: 'Clubs report Surpluses or Deficits rather than commercial profits.' },
      { question: 'Bar Sales = ₦240,000, Bar Purchases = ₦145,000, Opening Bar Stock = ₦20,000, Closing Bar Stock = ₦25,000, Barman Wages = ₦30,000. Compute Bar Profit.', answer: '₦70,000', explanation: 'COGS = 20k + 145k − 25k = 140k; Bar Profit = 240k − 140k − 30k = ₦70,000.' },
      { question: 'Which financial statement contains Depreciation in a club’s accounts?', answer: 'Income and Expenditure Account', explanation: 'Depreciation is a non-cash accrual charge excluded from Receipts and Payments.' },
    ],
  },
];
