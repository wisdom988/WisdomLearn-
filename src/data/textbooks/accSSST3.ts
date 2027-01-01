import type { ExtraSubjectTopic } from '../../types';

export const ACC_SSS_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'acc-3',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'Third Term',
    order: 17,
    title: 'Depreciation, Bad Debts and Bank Reconciliation Revision',
    summary:
      'Consolidating asset depreciation methods, doubtful debt provisions, and full Bank Reconciliation adjustments linking Cash Book and Bank Statements.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Third Term opens with the core trio of year-end and monthly controls tested heavily across WAEC and NECO Paper 2: fixed asset depreciation, bad debt estimation, and Bank Reconciliation Statements. Mastering how an Adjusted Cash Book interacts with unpresented cheques and uncredited lodgements prevents hidden bank frauds and guarantees clean Balance Sheet cash figures.',
    definitions: [
      { term: 'Bank Reconciliation Statement', meaning: 'A schedule reconciling the difference between the firm’s Adjusted Cash Book bank balance and the monthly Bank Statement balance.' },
      { term: 'Unpresented Cheques', meaning: 'Cheques written and credited in our Cash Book to suppliers that those suppliers have not yet paid into the bank—added back when starting from Cash Book.' },
      { term: 'Uncredited Cheques (Lodgements in Transit)', meaning: 'Customer cheques received and debited in our Cash Book that the clearing house has not yet credited on the Bank Statement—deducted when starting from Cash Book.' },
      { term: 'Standing Order / Direct Debit', meaning: 'Automatic payments made directly by the bank (rent, insurance, loan repayment) appearing on the Bank Statement before our Cash Book.' },
      { term: 'Credit Transfer (Giro)', meaning: 'Funds paid straight into our bank account electronically by a customer, requiring a Debit entry in our Adjusted Cash Book.' },
    ],
    formulas: [
      { label: 'Adjusted Cash Book Rule', expression: 'Adjusted Cash Book = Unadjusted Cash Book + Credit Transfers + Dividends − Bank Charges − Standing Orders − Dishonoured Cheques', notes: 'Fix Cash Book errors and bank-initiated entries BEFORE reconciling!' },
      { label: 'Reconciliation (Starting from Adjusted Cash Book)', expression: 'Bank Statement Balance = Adjusted Cash Book Balance + Unpresented Cheques − Uncredited Lodgements', notes: 'Reverse the signs if starting from an Overdrawn balance OR starting from the Bank Statement!' },
    ],
    sections: [
      {
        heading: 'Two-Step Bank Reconciliation Protocol',
        paragraphs: [
          'Always separate Cash Book updates from Bank timing differences! Step 1 compares the Cash Book against the Bank Statement to spot items ONLY the bank already knows (SMS alerts/bank charges, standing orders, direct credits, dishonoured cheques, and Cash Book casting mistakes). Record those in the Adjusted Cash Book.',
          'Step 2 lists timing differences the bank has NOT yet processed (Unpresented Cheques and Uncredited Lodgements) inside the Bank Reconciliation Statement to bridge the Adjusted Cash Book directly to the Bank Statement balance.',
        ],
      },
      {
        heading: 'Reconciling Overdrafts and Integrating Year-End Adjustments',
        paragraphs: [
          'Be alert to signs on Overdraft balances: an Adjusted Cash Book Credit balance means an Overdraft (negative bank cash). Adding Unpresented Cheques REDUCES an overdraft, while Uncredited Lodgements—which decrease a positive balance—Wait: actually Uncredited Lodgements ADD money to reduce an overdraft if starting from Bank Statement, or increase negative gap if starting from Cash Book!',
          'Even simpler: always convert Overdrafts to NEGATIVE numbers! Using signed arithmetic: Bank Statement = Adjusted Cash Book + Unpresented − Uncredited ALWAYS holds true whether balances are positive or negative!',
        ],
      },
    ],
    typesList: [
      { name: 'Adjusted Cash Book Items', description: 'Bank charges, standing orders, credit transfers, interest received, dishonoured cheques, and Cash Book errors.', example: 'Credit Adjusted Cash Book for ₦4,500 bank charges.' },
      { name: 'Timing Differences (Reconciliation)', description: 'Unpresented cheques and uncredited lodgements awaiting clearing.', example: 'Cheque #402 for ₦65,000 issued 30 Dec not cleared until Jan 4.' },
      { name: 'Integrated Asset & Debt Checks', description: 'Ensuring dishonoured cheques reverse Cash Book AND debit Debtors Control simultaneously.', example: 'Restores customer debt while removing phantom bank cash.' },
    ],
    characteristics: [
      'The Balance Sheet reports the ADJUSTED CASH BOOK balance, never the raw Bank Statement figure.',
      'Timing differences NEVER enter the Adjusted Cash Book.',
      'Using signed positive/negative numbers eliminates overdraft sign confusion.',
      'Monthly reconciliations detect unauthorized withdrawals or clerical bank errors swiftly.',
    ],
    advantages: [
      'Prevents bouncing cheques caused by overestimating actual cleared bank funds.',
      'Detects duplicate bank charges, forged cheques, or delayed cashier lodgements immediately.',
      'Keeps Bad Debts and Dishonoured Cheques synchronized across Cash Book and Sales Ledger.',
    ],
    disadvantages: [
      'Stale unpresented cheques older than 6 months must be cancelled and written back.',
      'High-volume POS and transfer businesses require automated daily bank feed matching.',
      'Omitted customer references on direct bank transfers delay debtor identification.',
    ],
    table: {
      title: 'Action Matrix: Adjusted Cash Book vs Reconciliation Statement',
      headers: ['Discrepancy Item', 'Where Processed', 'Effect on Positive Cash Balance'],
      rows: [
        ['Bank Charges & Cheque Book Fee', 'Adjusted Cash Book (CR)', 'Decreases Cash Book'],
        ['Standing Order Paid by Bank', 'Adjusted Cash Book (CR)', 'Decreases Cash Book'],
        ['Customer Credit Transfer Received', 'Adjusted Cash Book (DR)', 'Increases Cash Book'],
        ['Dishonoured Customer Cheque', 'Adjusted Cash Book (CR)', 'Decreases Cash Book (and Debits Debtor)'],
        ['Unpresented Cheques', 'Reconciliation Statement', 'Added to Adjusted Cash Book'],
        ['Uncredited Lodgements', 'Reconciliation Statement', 'Subtracted from Adjusted Cash Book'],
      ],
    },
    diagram: {
      title: 'Two-Stage Bank Reconciliation Pipeline',
      ascii: '[Raw Cash Book] +/- Bank-Only Items & Errors --> [Adjusted Cash Book (Balance Sheet)]\n                                                          |\n                  + Unpresented − Uncredited ------------>+---> [Bank Statement Balance]',
      description: 'First update the Cash Book for permanent bank entries; second bridge timing gaps to match the Bank Statement.',
    },
    workedExamples: [
      {
        problem: 'Cash Book (Bank) shows ₦145,000 (Dr). Bank Statement shows Bank Charges ₦5,000, Standing Order ₦25,000, Credit Transfer ₦40,000, Dishonoured Cheque ₦15,000. Unpresented Cheques = ₦52,000; Uncredited Lodgements = ₦37,000. Find Adjusted Cash Book and Bank Statement balance.',
        steps: [
          'Adjusted Cash Book = ₦145,000 + ₦40,000 (Credit Transfer) − ₦5,000 − ₦25,000 − ₦15,000 = ₦140,000 (Dr).',
          'Reconciliation Statement starting from Adjusted Cash Book = +₦140,000.',
          'Add Unpresented Cheques (+₦52,000) = ₦192,000.',
          'Less Uncredited Lodgements (−₦37,000) = ₦155,000.',
        ],
        answer: 'Adjusted Cash Book = ₦140,000; Bank Statement Balance = ₦155,000',
      },
      {
        problem: 'Using signed arithmetic for an Overdraft: Adjusted Cash Book shows Bank Overdraft of ₦60,000 (i.e., −₦60,000). Unpresented Cheques = ₦25,000; Uncredited Lodgements = ₦18,000. Find Bank Statement balance.',
        steps: [
          'Apply formula: Bank Statement = Adjusted Cash Book + Unpresented − Uncredited.',
          'Bank Statement = −₦60,000 + ₦25,000 − ₦18,000 = −₦53,000.',
          'Since negative, Bank Statement shows an Overdraft of ₦53,000.',
        ],
        answer: 'Bank Statement Balance = ₦53,000 Overdraft',
      },
    ],
    keyPoints: [
      'Always enter Credit Transfers, Bank Charges, Standing Orders, and Dishonoured Cheques into the Adjusted Cash Book first.',
      'Only Unpresented Cheques, Uncredited Lodgements, and Bank Errors belong in the Reconciliation Statement.',
      'Balance Sheet Current Assets (or Current Liabilities if overdrawn) use the Adjusted Cash Book balance.',
      'Bank Statement = Adjusted Cash Book + Unpresented − Uncredited (using negative signs for overdrafts).',
      'Dishonoured cheques credit Cash Book and debit Customer Account.',
    ],
    topicSummary:
      'Bank reconciliations isolate Adjusted Cash Book corrections before matching Unpresented and Uncredited timing items cleanly alongside monthly depreciation and debt controls.',
    practiceQuestions: [
      { question: 'Which cash figure goes onto the year-end Balance Sheet: Unadjusted Cash Book, Adjusted Cash Book, or Bank Statement?', answer: 'Adjusted Cash Book balance', explanation: 'It reflects all valid cleared transactions plus genuine timing items in transit.' },
      { question: 'Cash Book shows ₦90,000; Bank charges ₦3,000 and dividend received ₦13,000 are omitted. Find Adjusted Cash Book.', answer: '₦100,000', explanation: '90,000 + 13,000 − 3,000 = ₦100,000.' },
      { question: 'Adjusted Cash Book = ₦210,000; Unpresented Cheques = ₦45,000; Uncredited Lodgements = ₦60,000. Find Bank Statement balance.', answer: '₦195,000', explanation: '210,000 + 45,000 − 60,000 = ₦195,000.' },
      { question: 'Why is an Unpresented Cheque NOT entered in the Adjusted Cash Book?', answer: 'Because the firm already recorded it when writing and signing the cheque', explanation: 'Only the bank is waiting to process it.' },
      { question: 'If the Bank Statement shows a Credit Balance of ₦80,000, is the firm in funds or overdrawn?', answer: 'In funds (Positive Bank Balance)', explanation: 'From the bank’s perspective, our deposit is a liability owed to us, so Credit = Positive funds!' },
      { question: 'Calculate depreciation if a ₦600,000 van loses 20% reducing balance in Year 1 and 20% in Year 2.', answer: 'Yr 1 = ₦120,000; Yr 2 = ₦96,000', explanation: '20% × 600k = 120k (NBV 480k); 20% × 480k = 96k.' },
    ],
  },
  {
    id: 'sss-accounting-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'Third Term',
    order: 18,
    title: 'Admission and Dissolution of Partnerships',
    summary:
      'Partnership Appropriation Accounts, Fixed vs Fluctuating Capitals, Goodwill adjustment on partner admission, Revaluation Accounts, and Garner v. Murray dissolution.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Two doctors opening a clinic or three engineers forming a consultancy pool capital, expertise, and workload under the Partnership Act 1890 (or modern partnership deeds). Accounting for partnerships requires dividing Net Profit fairly via the Appropriation Account—honouring interest on capital, partner salaries, and interest on drawings—before adjusting Capitals cleanly when a new partner joins or the partnership dissolves.',
    definitions: [
      { term: 'Partnership Appropriation Account', meaning: 'Statement following Profit & Loss that distributes Net Profit among partners after charging Interest on Drawings and crediting Partner Salaries and Interest on Capital.' },
      { term: 'Current Account', meaning: 'Floating partner account holding ongoing profit shares, salaries, and drawings when Fixed Capital Accounts are maintained.' },
      { term: 'Goodwill', meaning: 'Intangible reputation value exceeding net tangible assets, shared among existing partners in their OLD profit-sharing ratio upon admitting a newcomer.' },
      { term: 'Revaluation Account', meaning: 'Adjustment account recording increases or decreases in asset values when partnership membership changes—gains credit Old Partners in Old Ratio.' },
      { term: 'Realization Account', meaning: 'Dissolution clearing account closing all non-cash assets, recording sale proceeds, paying realization expenses and liabilities, and transferring final profit/loss to Capitals.' },
    ],
    formulas: [
      { label: 'Divisible Partnership Profit', expression: 'Residual Profit = Net Profit + Interest on Drawings − Interest on Capital − Partner Salaries', notes: 'Interest on Partner LOAN (5% if no deed) is a P&L expense BEFORE Appropriation!' },
      { label: 'Partnership Act Default Rules (No Deed)', expression: 'Equal Profit/Loss Split;  0% Interest on Capital;  0% Partner Salaries;  0% Interest on Drawings;  5% Interest on Partner Loans', notes: 'Classic WAEC theory and calculation rule!' },
    ],
    sections: [
      {
        heading: 'Fixed Capital + Current Accounts vs Fluctuating Capitals',
        paragraphs: [
          'Most Nigerian accounting firms keep Partner Capital Accounts fixed at contributed sums and route annual Interest on Capital (+), Salaries (+), Residual Profit (+), Drawings (−), and Interest on Drawings (−) through separate Partner Current Accounts. Note carefully: Partner Loan Interest enters Current Account Credit (if unpaid) after first reducing P&L Net Profit!',
          'Watch the order in Appropriation: Net Profit FIRST increases by Interest on Drawings (which penalizes early cash withdrawals), then Partner Salaries and Interest on Capital deduct before splitting the remainder by agreed ratios (e.g., 3:2:1).',
        ],
      },
      {
        heading: 'Goodwill & Revaluation on Admission vs Realization on Dissolution',
        paragraphs: [
          'When Partner C joins A and B: Step 1 revalues Premises/Stock through Revaluation Account (Gains Credited to A & B in Old Ratio). Step 2 values Goodwill (Dr Goodwill, Cr A & B in Old Ratio) and, if Goodwill is not kept on books, immediately writes it off against A, B, and C in the NEW Ratio (Dr Capitals, Cr Goodwill)!',
          'When dissolving completely, transfer all assets EXCEPT Bank/Cash to Debit of Realization Account. Credit sale proceeds and discounts received from creditors; debit dissolution expenses; transfer Realization Profit/Loss to Capitals in profit ratio before settling final cash via Bank Account (which must close cleanly to ZERO!).',
        ],
      },
    ],
    typesList: [
      { name: 'Profit & Loss Appropriation', description: 'Distributes Net Profit fairly according to partnership deed terms.', example: 'Interest on Capital 10% + Partner Salary + 2:1 Residual Split.' },
      { name: 'Partner Admission & Goodwill', description: 'Protects original partners’ built-up reputation via Revaluation and Goodwill credits.', example: 'Goodwill ₦90,000 shared 2:1 old, written off 2:1:1 new.' },
      { name: 'Dissolution & Realization', description: 'Liquidates non-cash assets, pays external creditors first, partner loans second, capital balances last.', example: 'Bank Account totals match final partner cash payouts to ₦0.' },
    ],
    characteristics: [
      'Interest on Partner Loan is an OPERATING expense in P&L—never an Appropriation.',
      'Goodwill created on admission shares strictly in OLD profit-sharing ratio.',
      'Under Garner v. Murray (when an insolvent partner cannot cover negative capital), solvent partners share the deficiency in ratio of their last agreed CAPITALS (not profit ratio).',
      'On dissolution, Cash/Bank never enters the Realization Account.',
    ],
    advantages: [
      'Interest on Capital and Salaries fairly reward unequal cash or time contributions.',
      'Revaluation ensures incoming partners pay fair current value rather than outdated book costs.',
      'Fixed Capital + Current Accounts highlight whether partners are overdrawing profits.',
    ],
    disadvantages: [
      'Valuation of Goodwill is subjective and frequently sparks disputes on retirement.',
      'General partners face unlimited joint and several liability for firm debts.',
      'Dissolution forces forced-sale asset discounts and job losses.',
    ],
    table: {
      title: 'Partnership Account Treatment Summary',
      headers: ['Item', 'P&L vs Appropriation', 'Current Account Side (for Partner)'],
      rows: [
        ['Interest on Partner’s Loan (5%)', 'P&L Expense (before Net Profit)', 'Credit Current Account (if unpaid)'],
        ['Interest on Capital', 'Appropriation (−)', 'Credit Current Account (+)'],
        ['Partner Salary', 'Appropriation (−)', 'Credit Current Account (+)'],
        ['Drawings', 'Balance Sheet / Current Account only', 'Debit Current Account (−)'],
        ['Interest on Drawings', 'Appropriation (+)', 'Debit Current Account (−)'],
      ],
    },
    diagram: {
      title: 'Dissolution Cash Waterfall Order',
      ascii: '[Realization Sale Cash] ---> 1. Realization Expenses\n                         ---> 2. External Creditors & Bank Overdraft\n                         ---> 3. Partners’ Loans\n                         ---> 4. Final Capital Balances (Bank = ₦0)',
      description: 'External creditors and partner loans legally precede any return of partner capital.',
    },
    workedExamples: [
      {
        problem: 'Ada and Bola share profits 3:2. Capitals: Ada ₦400,000, Bola ₦200,000. Net Profit before adjustments = ₦260,000. Deed gives 10% Interest on Capital, Bola Salary ₦50,000, Interest on Drawings: Ada ₦6,000, Bola ₦4,000. Prepare Profit Share.',
        steps: [
          'Net Profit + Interest on Drawings = ₦260,000 + ₦6,000 + ₦4,000 = ₦270,000.',
          'Less Interest on Capital: Ada (10% × 400k = ₦40,000) + Bola (10% × 200k = ₦20,000) = ₦60,000.',
          'Less Salary: Bola = ₦50,000. Total Appropriations = ₦110,000.',
          'Residual Profit = ₦270,000 − ₦110,000 = ₦160,000.',
          'Share 3:2 => Ada gets 3/5 × ₦160,000 = ₦96,000; Bola gets 2/5 × ₦160,000 = ₦64,000.',
        ],
        answer: 'Ada Total Credited = ₦40k + ₦96k = ₦136k (less ₦6k drawings int.); Bola = ₦20k + ₦50k + ₦64k = ₦134k',
      },
      {
        problem: 'On dissolution, Book Assets (excluding Cash ₦20,000) totaled ₦500,000 and sold for ₦440,000. Creditors of ₦120,000 accepted ₦112,000 in full settlement; realization expenses were ₦8,000. Find Realization Profit or Loss.',
        steps: [
          'Debit Realization: Assets transferred ₦500,000 + Expenses paid ₦8,000 = ₦508,000.',
          'Credit Realization: Asset sale proceeds ₦440,000 + Discount from Creditors (₦120k − ₦112k = ₦8,000) = ₦448,000.',
          'Since Debit > Credit: Realization Loss = ₦508,000 − ₦448,000 = ₦60,000.',
        ],
        answer: 'Realization Loss = ₦60,000 (debited to Partners in profit-sharing ratio)',
      },
    ],
    keyPoints: [
      'Without a Deed, profits share equally and only Partner Loans earn 5% interest.',
      'Interest on Partner Loan is a P&L expense; Interest on Capital is an Appropriation.',
      'Interest on Drawings adds to divisible profit in Appropriation and debits Current Account.',
      'Goodwill and Revaluation gains on admission go to Old Partners in Old Ratio.',
      'In Dissolution, Realization excludes Cash/Bank and final Bank payouts must balance Capital Accounts to zero.',
    ],
    topicSummary:
      'Partnership accounting blends Appropriation fairness with Capital, Current, Revaluation, Goodwill, and Realization accounts to protect every partner’s equity across entry and exit.',
    practiceQuestions: [
      { question: 'What happens if two partners have no written Partnership Agreement and one demands a ₦50,000 salary?', answer: 'Disallowed (₦0 salary)', explanation: 'Under the Partnership Act 1890, no partner is entitled to salary without explicit agreement.' },
      { question: 'Where is 5% Interest on a Partner’s Loan recorded?', answer: 'Profit and Loss Account Expense', explanation: 'Loan interest is a financing expense deducted before arriving at Net Profit.' },
      { question: 'If Goodwill ₦120,000 is raised for A & B (2:1) and written off on C’s admission (new ratio 2:1:1), what is C’s net Capital impact?', answer: 'Debited ₦30,000', explanation: 'C gets ₦0 raised and loses 1/4 × 120,000 = ₦30,000 on write-off.' },
      { question: 'Which Balance Sheet item NEVER transfers into the Realization Account on dissolution?', answer: 'Cash and Bank balances', explanation: 'Cash is already liquid and houses final receipts and settlements.' },
      { question: 'According to Garner v. Murray, in what ratio do solvent partners bear an insolvent partner’s capital deficit?', answer: 'Ratio of their last agreed Capital balances', explanation: 'Prevents profit-ratio distortions when capital contributions differ.' },
      { question: 'Calculate Residual Profit: Net Profit ₦150k, Int. on Drawings ₦5k, Int. on Capital ₦25k, Salary ₦30k.', answer: '₦100,000', explanation: '150k + 5k − 25k − 30k = ₦100,000.' },
    ],
  },
  {
    id: 'sss-accounting-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'Third Term',
    order: 19,
    title: 'Company Accounts and Share Issues',
    summary:
      'Authorized vs Issued Share Capital, Ordinary vs Preference Shares, Issuing Shares at Par/Premium, Calls in Arrears, Forfeiture, and Company Appropriation Accounts.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Major Nigerian enterprises like Dangote Cement, Zenith Bank, and MTN Nigeria raise billions of naira from thousands of public investors because Limited Liability Companies separate legal ownership from personal assets. Company accounts record share subscriptions across Application, Allotment, and Calls, track Share Premium and Revenue Reserves, and distinguish Corporation Tax and Dividends from sole trader Drawings.',
    definitions: [
      { term: 'Authorized (Nominal) Capital', meaning: 'Maximum value of shares a company is legally permitted by its Memorandum to issue.' },
      { term: 'Issued & Paid-Up Capital', meaning: 'Actual shares allotted to shareholders and the cash portions settled on calls.' },
      { term: 'Share Premium', meaning: 'Capital Reserve arising whenever shares sell above Nominal Par Value (e.g., ₦1 share issued at ₦1.40 gives ₦0.40 Share Premium)—restricted strictly by CAMA law.' },
      { term: 'Preference Shares vs Ordinary Shares', meaning: 'Preference shares carry fixed dividend priority; Ordinary (Equity) shares carry voting rights and variable residual dividends.' },
      { term: 'Forfeited Shares', meaning: 'Shares cancelled by Directors when a subscriber defaults on unpaid allotment or call instalments, retaining paid deposits in Share Forfeiture Reserve.' },
    ],
    formulas: [
      { label: 'Share Issue Pricing', expression: 'Issue Price = Nominal Par Value + Share Premium   (e.g., ₦1.00 + ₦0.50 = ₦1.50)', notes: 'Cash Received = Shares Issued × Issue Price.' },
      { label: 'Company Retained Profit', expression: 'Retained Earnings c/d = Retained b/d + Profit After Tax − Transfer to General Reserve − Dividends Paid/Proposed', notes: 'Debenture Interest is a P&L Finance Cost BEFORE Profit Before Tax!' },
    ],
    sections: [
      {
        heading: 'Accounting for Share Applications, Premiums, and Calls',
        paragraphs: [
          'When a PLC issues 1,000,000 Ordinary Shares of ₦1 each at ₦1.30 payable ₦0.40 on Application, ₦0.60 on Allotment (including ₦0.30 premium), and ₦0.30 on First & Final Call: cash received on Application Debits Bank and Credits Application & Allotment.',
          'Once shares are allotted, transfer Par Value to Ordinary Share Capital (Cr) and ₦0.30/share to Share Premium (Cr). Note that under Nigeria’s Companies and Allied Matters Act (CAMA), Share Premium can pay Bonus Shares or write off preliminary share issue expenses—never cash dividends!',
        ],
      },
      {
        heading: 'Company Income Statement and Balance Sheet Equity',
        paragraphs: [
          'Company Income Statements deduct Debenture Interest BEFORE computing Profit Before Tax, then deduct Corporate Income Tax to reach Profit After Tax. Below that, Dividends and Transfers to General Reserve move through Retained Earnings.',
          'Share Capital + Share Premium + Revaluation Reserve + General Reserve + Retained Earnings = Total Shareholders’ Funds! Debentures sit separately under Non-Current Liabilities—never inside Equity.',
        ],
      },
    ],
    typesList: [
      { name: 'Issue at Par / Premium', description: 'Par credits Share Capital identically; Premium splits excess into Capital Reserve.', example: '100k × ₦1 at ₦1.25 -> ₦100k Capital + ₦25k Share Premium.' },
      { name: 'Forfeiture & Re-Issue', description: 'Cancels defaulting shares and later re-issues them cleanly at discount up to forfeited cash.', example: 'Net surplus after re-issue transfers to Capital Reserve.' },
      { name: 'Company Appropriation & Reserves', description: 'Tracks General Reserve, Share Premium, Retained Earnings, and Proposed Dividends.', example: 'Capital Reserves cannot distribute cash dividends.' },
    ],
    characteristics: [
      'Limited Liability shields shareholders’ personal property beyond unpaid share calls.',
      'Debentures are long-term LOANS earning fixed interest even when the firm makes a loss.',
      'Preference Dividends are paid BEFORE Ordinary Dividends.',
      'Bonus Shares capitalize Share Premium or General Reserve without bringing in new cash.',
    ],
    advantages: [
      'Massive capital mobilization across millions of retail and institutional investors.',
      'Perpetual succession—company survives death or share sale of founders.',
      'Transferability of public shares on NGX provides liquidity.',
    ],
    disadvantages: [
      'Strict CAMA statutory audits, AGMs, and disclosure costs.',
      'Double taxation risk (Company Income Tax plus Withholding Tax on dividends).',
      'Separation of ownership and control can create agency conflicts.',
    ],
    table: {
      title: 'Ordinary Shares vs Preference Shares vs Debentures',
      headers: ['Instrument', 'Status / Owner', 'Annual Return', 'Balance Sheet Group'],
      rows: [
        ['Ordinary Shares', 'Equity Owner (Voting)', 'Variable Dividend (after tax)', 'Shareholders’ Equity'],
        ['Preference Shares', 'Priority Equity (Usually Non-Voting)', 'Fixed % Dividend (after tax)', 'Shareholders’ Equity'],
        ['Debentures', 'Long-Term Creditor (No Vote)', 'Fixed % Interest (P&L Expense)', 'Non-Current Liability'],
      ],
    },
    diagram: {
      title: 'Company Profit Distribution Cascade',
      ascii: 'Operating Profit − Debenture Interest = Profit Before Tax\n− Company Income Tax = Profit After Tax\n− Preference Dividend − Ordinary Dividend − General Reserve = Retained Profit c/d',
      description: 'Interest and Tax are statutory charges; Dividends and Reserve transfers are equity appropriations.',
    },
    workedExamples: [
      {
        problem: 'Zaria Mills PLC issued 500,000 Ordinary Shares of ₦1.00 each at ₦1.40 per share, all fully subscribed and paid. Compute Share Capital, Share Premium, and Total Cash Raised.',
        steps: [
          'Total Cash Raised = 500,000 × ₦1.40 = ₦700,000 (Debit Bank).',
          'Ordinary Share Capital = 500,000 × ₦1.00 Par = ₦500,000 (Credit Share Capital).',
          'Share Premium = 500,000 × (₦1.40 − ₦1.00) = 500,000 × ₦0.40 = ₦200,000 (Credit Share Premium).',
        ],
        answer: 'Bank = ₦700,000; Share Capital = ₦500,000; Share Premium = ₦200,000',
      },
      {
        problem: 'A company has Operating Profit ₦900,000, 10% Debentures of ₦1,000,000, Corporate Tax ₦240,000, Retained Earnings b/d ₦150,000, General Reserve transfer ₦100,000, and Dividends ₦280,000. Find Retained Earnings c/d.',
        steps: [
          'Debenture Interest = 10% × ₦1,000,000 = ₦100,000.',
          'Profit Before Tax = ₦900,000 − ₦100,000 = ₦800,000.',
          'Profit After Tax = ₦800,000 − ₦240,000 = ₦560,000.',
          'Retained Earnings c/d = ₦150,000 + ₦560,000 − ₦100,000 − ₦280,000 = ₦330,000.',
        ],
        answer: 'Profit After Tax = ₦560,000; Retained Earnings c/d = ₦330,000',
      },
    ],
    keyPoints: [
      'Share Premium = Issue Price − Nominal Par Value, and is a Capital Reserve.',
      'Debenture Interest is a P&L expense BEFORE tax; Dividends appropriate Profit AFTER tax.',
      'Authorized Capital is the ceiling; Issued Capital is what enters Balance Sheet totals.',
      'Preference Shareholders receive fixed dividends before Ordinary Shareholders.',
      'Shareholders’ Equity = Share Capital + Share Premium + Reserves + Retained Earnings.',
    ],
    topicSummary:
      'Company accounting separates legal share tiers, Capital vs Revenue reserves, Debenture financing costs, and Post-Tax Retained Earnings in compliance with CAMA standards.',
    practiceQuestions: [
      { question: 'If 200,000 shares of ₦0.50 nominal value are issued at ₦0.85, compute Share Premium.', answer: '₦70,000', explanation: '200,000 × (0.85 − 0.50) = 200,000 × 0.35 = ₦70,000.' },
      { question: 'Can Share Premium be used to pay cash dividends to ordinary shareholders?', answer: 'No—Share Premium is a statutory Capital Reserve', explanation: 'It may only issue fully paid bonus shares or write off issue/preliminary expenses.' },
      { question: 'How are Debentures classified on a PLC Balance Sheet?', answer: 'Non-Current (Long-Term) Liabilities', explanation: 'Debenture holders are external lenders, not company owners.' },
      { question: 'State one distinction between Cumulative and Non-Cumulative Preference Shares.', answer: 'Missed dividends accumulate as arrears on Cumulative shares before ordinary dividends can resume', explanation: 'Non-cumulative shares forfeit missed loss-year dividends permanently.' },
      { question: 'A shareholder forfeits 1,000 ₦1 shares after paying ₦0.60/share. They are re-issued at ₦0.75 fully paid. Compute final gain to Capital Reserve.', answer: '₦350', explanation: 'Forfeited ₦600 − Reissue discount ₦250 (0.25 × 1,000) = ₦350 Capital Reserve.' },
      { question: 'Compute Profit After Tax if Operating Profit = ₦450k, 8% Debentures = ₦500k, Tax = ₦120k.', answer: '₦290,000', explanation: 'Debenture interest = 40k; PBT = 410k; PAT = 410k − 120k = ₦290,000.' },
    ],
  },
  {
    id: 'sss-accounting-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'Third Term',
    order: 20,
    title: 'Accounting Ratios and Interpretation',
    summary:
      'Computing and interpreting Profitability (ROCE, Margins), Liquidity (Current, Acid-Test), and Efficiency (Stock Turnover, Debtor Days) ratios.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Raw naira figures mislead easily: earning ₦5,000,000 Net Profit sounds impressive if you invested ₦20,000,000, yet disastrous if shareholders supplied ₦500,000,000! Accounting ratios convert raw Balance Sheet and Income Statement figures into percentages, multiples, and days so investors and banks can benchmark profitability, liquidity, and efficiency across companies of different sizes.',
    definitions: [
      { term: 'Return on Capital Employed (ROCE)', meaning: 'Primary profitability metric comparing Net Profit (before interest/tax) against Capital Employed—measuring total return per ₦100 invested.' },
      { term: 'Current Ratio (Working Capital Ratio)', meaning: 'Current Assets divided by Current Liabilities—measuring short-term debt coverage (healthy norm ~2:1).' },
      { term: 'Acid-Test (Quick) Ratio', meaning: '(Current Assets − Stock) divided by Current Liabilities—strict immediate liquidity excluding slow-moving inventory (norm ~1:1).' },
      { term: 'Rate of Stock Turnover', meaning: 'Cost of Goods Sold divided by Average Stock—counting how many times inventory sells out completely per year.' },
      { term: 'Debtors Collection Period', meaning: '(Trade Debtors ÷ Credit Sales) × 365 days—tracking average days customers take to settle credit invoices.' },
    ],
    formulas: [
      { label: 'Profitability & Liquidity Formulas', expression: 'GP Margin = (GP ÷ Sales) × 100%;   ROCE = (Net Profit ÷ Capital Employed) × 100%;   Acid Test = (Current Assets − Stock) ÷ Current Liabilities', notes: 'Average Stock = (Opening Stock + Closing Stock) ÷ 2.' },
      { label: 'Turnover & Days Formulas', expression: 'Stock Turnover = COGS ÷ Average Stock (times);   Debtor Days = (Debtors ÷ Credit Sales) × 365;   Creditor Days = (Creditors ÷ Credit Purchases) × 365', notes: 'Convert Credit Sales to annual figure; round days cleanly.' },
    ],
    sections: [
      {
        heading: 'Grouping Ratios into Three Analytical Pillars',
        paragraphs: [
          'Profitability Ratios (Gross Profit Margin, Net Profit Margin, ROCE) judge pricing power and cost discipline. If GP Margin stays flat at 30% while Net Profit Margin slides from 15% to 8%, overhead expenses grew out of control.',
          'Liquidity Ratios (Current Ratio & Acid-Test) test survival! A firm can be super-profitable on paper yet collapse into bankruptcy if its Quick Ratio falls to 0.4:1 because every naira is trapped in unsold warehouse stock.',
        ],
      },
      {
        heading: 'Efficiency Ratios and Limitations of Ratio Analysis',
        paragraphs: [
          'Faster Stock Turnover boosts cash generation (especially in supermarkets with 15+ turns/year vs jewellery boutiques at 2 turns/year). Meanwhile, keeping Debtor Collection Days shorter than Creditor Payment Days lets suppliers help finance working capital.',
          'Always state ratio limitations in exams: historical inflation distorts old Fixed Assets inside ROCE, seasonal stock peaks skew year-end snapshots, and non-financial morale is invisible.',
        ],
      },
    ],
    typesList: [
      { name: 'Profitability Ratios', description: 'Measure return vs turnover and capital base.', example: 'ROCE 22% beats 14% treasury bill rate cleanly.' },
      { name: 'Liquidity Ratios', description: 'Assess short-term solvency within 12 months.', example: 'Current Ratio 2.1:1 and Quick Ratio 1.2:1.' },
      { name: 'Efficiency (Activity) Ratios', description: 'Track inventory speed and credit collection discipline.', example: 'Stock Turnover = 8 times; Debtor Days = 38 days.' },
    ],
    characteristics: [
      'Current Ratio includes Stock; Acid-Test strips Stock and Prepayments out.',
      'ROCE uses PBIT (Profit Before Interest and Tax) over Equity + Long-Term Debt.',
      'Higher Stock Turnover reduces spoilage and storage charges.',
      'Ratios require industry context—supermarket vs luxury construction benchmarks differ vastly.',
    ],
    advantages: [
      'Enables instant comparison between small kiosks and listed conglomerates.',
      'Flags early liquidity crunches (falling Quick Ratio) before cheques bounce.',
      'Guides bank credit approvals and equity investment decisions.',
    ],
    disadvantages: [
      'Inflation and historical asset book values distort ROCE upward on old factories.',
      'Window-dressing at year-end temporarily inflates cash ratios.',
      'Two firms using Straight-Line vs Reducing Balance show differing asset/profit ratios.',
    ],
    table: {
      title: 'Key WAEC Accounting Ratios Quick Reference',
      headers: ['Ratio', 'Formula', 'Healthy Benchmark / Goal'],
      rows: [
        ['Gross Profit Margin', '(Gross Profit ÷ Net Sales) × 100', 'Higher margin shows strong pricing / low COGS'],
        ['Net Profit Margin', '(Net Profit ÷ Net Sales) × 100', 'Tracks overhead control after GP'],
        ['ROCE', '(Net Profit ÷ Capital Employed) × 100', 'Must exceed prevailing bank lending rate'],
        ['Current Ratio', 'Current Assets : Current Liabilities', 'Around 2 : 1 (avoid > 4:1 idle cash)'],
        ['Acid-Test (Quick)', '(Current Assets − Stock) : Current Liabilities', 'At least 1 : 1'],
        ['Stock Turnover', 'COGS ÷ Average Stock', 'Higher times/year means faster cash cycle'],
      ],
    },
    diagram: {
      title: 'Working Capital & Cash Conversion Loop',
      ascii: 'Buy Stock (Creditor Days) ---> Sell Stock (Stock Turnover)\n       ^                                     |\n   Pay Cash <------- Collect Cash (Debtor Days)',
      description: 'Shortening Stock Turnover and Debtor Days while managing Creditor Days maximizes cash availability.',
    },
    workedExamples: [
      {
        problem: 'From Kolawole Ltd: Sales ₦800,000, Cost of Goods Sold ₦520,000, Opening Stock ₦55,000, Closing Stock ₦75,000, Net Profit ₦120,000, Capital Employed ₦600,000. Compute GP Margin, Net Profit Margin, ROCE, and Stock Turnover.',
        steps: [
          'Gross Profit = ₦800,000 − ₦520,000 = ₦280,000 => GP Margin = (280,000 ÷ 800,000) × 100 = 35%.',
          'Net Profit Margin = (120,000 ÷ 800,000) × 100 = 15%.',
          'ROCE = (120,000 ÷ 600,000) × 100 = 20%.',
          'Average Stock = (55,000 + 75,000) ÷ 2 = ₦65,000 => Stock Turnover = 520,000 ÷ 65,000 = 8 times.',
        ],
        answer: 'GP Margin = 35%; Net Margin = 15%; ROCE = 20%; Stock Turnover = 8 times',
      },
      {
        problem: 'Given Stock ₦75,000, Debtors ₦90,000, Bank ₦35,000, Creditors ₦80,000, Accrued Expenses ₦20,000, Credit Sales ₦730,000. Compute Current Ratio, Acid-Test Ratio, and Debtor Collection Days.',
        steps: [
          'Current Assets = ₦75,000 + ₦90,000 + ₦35,000 = ₦200,000.',
          'Current Liabilities = ₦80,000 + ₦20,000 = ₦100,000.',
          'Current Ratio = 200,000 : 100,000 = 2 : 1.',
          'Quick Assets = 200,000 − 75,000 (Stock) = ₦125,000 => Acid-Test Ratio = 125,000 : 100,000 = 1.25 : 1.',
          'Debtor Days = (90,000 ÷ 730,000) × 365 = 45 days.',
        ],
        answer: 'Current Ratio = 2:1; Acid-Test = 1.25:1; Debtor Days = 45 days',
      },
    ],
    keyPoints: [
      'Stock Turnover divides Cost of Goods Sold (NOT Sales!) by Average Stock.',
      'Acid-Test Ratio removes Stock from Current Assets because stock may not sell rapidly.',
      'ROCE compares Operating Profit directly against total Capital Employed.',
      'Debtor Days = (Debtors ÷ Credit Sales) × 365.',
      'Inflation and historical asset values require caution when comparing older vs newer firms.',
    ],
    topicSummary:
      'Accounting ratios distil Trading and Balance Sheet totals into clear profitability, liquidity, and activity indicators driving credit, pricing, and investment choices.',
    practiceQuestions: [
      { question: 'Why is Inventory excluded when calculating the Acid-Test Ratio?', answer: 'Inventory is the least liquid current asset and takes time to convert to cash', explanation: 'If creditors demand urgent payment today, unsold stock may need steep discounts.' },
      { question: 'COGS = ₦480,000, Opening Stock = ₦50,000, Closing Stock = ₦70,000. Find Rate of Stock Turnover.', answer: '8 times', explanation: 'Average Stock = 60,000; 480,000 ÷ 60,000 = 8 times.' },
      { question: 'Current Assets = ₦300k (including Stock ₦120k), Current Liabilities = ₦150k. Compute Current and Quick Ratios.', answer: 'Current 2:1; Quick 1.2:1', explanation: '300/150 = 2:1; (300−120)/150 = 180/150 = 1.2:1.' },
      { question: 'Sales = ₦500k, COGS = ₦325k, Expenses = ₦95k. Find GP Margin and Net Profit Margin.', answer: 'GP Margin 35%; Net Margin 16%', explanation: 'GP = 175k (35%); NP = 175k − 95k = 80k (16%).' },
      { question: 'If Average Stock Turnover days lengthen from 30 days to 65 days, what does it warn management?', answer: 'Slow-moving or obsolete inventory tying up cash', explanation: 'Goods sit twice as long in warehouse before selling.' },
      { question: 'Trade Creditors = ₦60,000, Credit Purchases = ₦438,000. Find Creditor Payment Days.', answer: '50 days', explanation: '(60,000 ÷ 438,000) × 365 = 50 days.' },
    ],
  },
  {
    id: 'sss-accounting-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'Third Term',
    order: 21,
    title: 'Branch and Departmental Accounts',
    summary:
      'Preparing multi-column Departmental Trading & P&L Accounts (apportioning shared expenses) and Branch Accounts (Cost Price, Cost-Plus, and Branch Debtors).',
    readMinutes: 18,
    notes: [],
    introduction:
      'Large supermarkets run separate Groceries, Electronics, and Clothing departments under one roof, while national retailers like Shoprite or Jumia hubs operate branches in Lagos, Abuja, and Enugu. Management must measure whether Clothing subsidizes Electronics—or whether the Abuja branch performs cleanly—using Departmental Accounts and Branch Control Ledgers.',
    definitions: [
      { term: 'Departmental Accounts', meaning: 'Columnar Trading and P&L statements isolating Gross and Net Profit earned by each separate section inside one store.' },
      { term: 'Inter-Departmental Transfer', meaning: 'Goods or services moved internally from Department A to Department B—added to A’s Sales/Transfers Out and B’s Purchases/Transfers In.' },
      { term: 'Dependent (Non-Autonomous) Branch', meaning: 'Retail branch receiving stock from Head Office and banking daily takings to Head Office, whose accounting records stay completely at Head Office.' },
      { term: 'Branch Adjustment Account', meaning: 'Margin ledger used when Head Office invoices goods to a branch at Cost-Plus (or Selling Price) so unrealized profit in branch stock is removed cleanly.' },
      { term: 'Goods in Transit', meaning: 'Inventory dispatched by Head Office before 31st December that has not yet reached the branch warehouse by year-end.' },
    ],
    formulas: [
      { label: 'Common Overhead Apportionment Bases', expression: 'Rent/Lighting -> Floor Area;  Advertising -> Sales Turnover;  Canteen/Supervision -> Staff Count', notes: 'Direct departmental wages charge directly without splitting.' },
      { label: 'Branch Stock System (Selling Price Control)', expression: 'Opening Stock + Goods Sent − Sales − Returns to HO − Normal Loss/Allowance = Expected Closing Branch Stock', notes: 'Any shortfall flags pilferage or unrecorded cash shortages!' },
    ],
    sections: [
      {
        heading: 'Departmental Columnar Apportionment and Transfers',
        paragraphs: [
          'In Departmental Accounts, list side-by-side columns (e.g., Dept X | Dept Y | Total). Direct items like Sales, Purchases, Opening/Closing Stock, and Salesperson Wages go straight to each department. Shared indirect overheads split rationally: Floor Space for Rent & Rates, Sales Volume for Delivery/Advertising, and Purchases for Buying Admin.',
          'For Inter-Departmental Transfers, if Dept X transfers goods costing ₦30,000 to Dept Y at market price ₦36,000, Dept X earns ₦36,000 transfer income and Dept Y incurs ₦36,000 purchase cost—while any ₦6,000 profit sitting inside unsold Dept Y closing stock is eliminated from Total Combined Profit.',
        ],
      },
      {
        heading: 'Head Office Control of Dependent Branches (Cost vs Cost-Plus)',
        paragraphs: [
          'When Head Office sends goods to Branch at COST PRICE, a single Branch Stock Account shows Gross Profit directly (Debit Opening Stock + Goods Sent; Credit Sales + Returns to HO + Closing Stock = Gross Profit).',
          'To hide true profit margins from branch managers AND expose stock theft, Head Office invoices at SELLING PRICE (Cost + Mark-Up). Every invoice creates a phantom profit loading recorded in the Branch Adjustment Account; at year-end, deducting the profit loading inside Closing Branch Stock reveals exact Realized Branch Gross Profit!',
        ],
      },
    ],
    typesList: [
      { name: 'Departmental Columnar P&L', description: 'Splits shared overheads by floor area, turnover, or headcount to judge unit profitability.', example: 'Reveals Electronics lost ₦40k while Groceries earned ₦190k.' },
      { name: 'Branch Stock Account (Cost Basis)', description: 'Simple inventory-cum-trading ledger recording head office dispatches at cost.', example: 'Balancing figure transfers directly as Branch Gross Profit.' },
      { name: 'Branch Selling-Price System', description: 'Uses Branch Stock (at Selling Price) + Branch Adjustment (Margin) to catch stock shortages.', example: 'Exposes ₦18,000 missing shelf stock immediately.' },
    ],
    characteristics: [
      'Direct departmental expenses never get averaged arbitrarily.',
      'Combined Departmental Balance Sheet pools Assets and Liabilities as one legal business.',
      'Branch Debtors Account tracks branch credit sales and cash collections independently.',
      'Cash in Transit and Goods in Transit belong under Head Office Balance Sheet Current Assets.',
    ],
    advantages: [
      'Exposes unprofitable departments or branches quickly for restructuring or closure.',
      'Motivates branch managers via clear measurable targets and bonuses.',
      'Selling-price invoicing deters employee shoplifting and unrecorded cash sales.',
    ],
    disadvantages: [
      'Choosing overhead split bases (e.g., equal vs turnover) involves partial judgement.',
      'Closing a seemingly loss-making department (e.g., cheap bread) can drop customer footfall to high-margin aisles!',
      'Cost-plus branch adjustments add extra dual-ledger tracking.',
    ],
    table: {
      title: 'Logical Bases for Apportioning Departmental Overheads',
      headers: ['Shared Expense', 'Best Apportionment Basis', 'Why Logical?'],
      rows: [
        ['Rent, Rates, Building Insurance', 'Floor Space Occupied (m²)', 'Cost relates directly to premises footprint'],
        ['Advertising & Bad Debts / Carriage Out', 'Departmental Sales Turnover', 'Selling expenses track revenue volume'],
        ['Staff Canteen & Welfare', 'Number of Employees', 'Usage scales directly with headcount'],
        ['Electricity / Air Conditioning', 'Floor Area or Power Points / Wattage', 'Reflects physical consumption capacity'],
        ['Purchases Department Cost / Carriage In', 'Departmental Purchases', 'Tracks inbound stock volume'],
      ],
    },
    diagram: {
      title: 'Branch Stock & Adjustment Dual System (Cost + Mark-Up)',
      ascii: 'Head Office Sends Goods (Selling Price = Cost + Mark-Up)\n   |---> [Branch Stock A/c (at Selling Price)] --> Detects Stock Shortages\n   |---> [Branch Adjustment A/c (Mark-Up %)] --> Strips Unrealized Margin -> Real Gross Profit',
      description: 'Keeping Branch Stock strictly at selling price catches physical theft, while Branch Adjustment extracts true profit.',
    },
    workedExamples: [
      {
        problem: 'Store Rent ₦180,000 and Advertising ₦100,000 are shared between Fashion and Shoes. Floor areas: Fashion 600 m², Shoes 300 m². Sales: Fashion ₦1,200,000, Shoes ₦800,000. Allocate both expenses.',
        steps: [
          'Rent Floor Area ratio = 600 : 300 = 2 : 1 (total 3 parts).',
          'Fashion Rent = 2/3 × ₦180,000 = ₦120,000; Shoes Rent = 1/3 × ₦180,000 = ₦60,000.',
          'Advertising Sales ratio = 1,200,000 : 800,000 = 3 : 2 (total 5 parts).',
          'Fashion Advertising = 3/5 × ₦100,000 = ₦60,000; Shoes Advertising = 2/5 × ₦100,000 = ₦40,000.',
        ],
        answer: 'Fashion: Rent ₦120k + Adv ₦60k; Shoes: Rent ₦60k + Adv ₦40k',
      },
      {
        problem: 'Head Office sends goods costing ₦400,000 to Abuja Branch invoiced at Cost + 25% (Selling Price ₦500,000). Abuja Branch sells ₦420,000 and holds Closing Stock at Invoice Price ₦80,000. Find Unrealized Profit reserve and Realized Gross Profit.',
        steps: [
          'Invoice Margin on Selling Price = 25% Mark-Up => 1/5 = 20% Margin on Invoice Price.',
          'Gross Loading sent to Branch = ₦500,000 − ₦400,000 = ₦100,000.',
          'Unrealized Profit in Closing Stock = 20% × ₦80,000 = ₦16,000.',
          'Realized Gross Profit = ₦100,000 − ₦16,000 = ₦84,000 (Check: Cost of Goods Sold = 80% × 420k = ₦336k; 420k − 336k = ₦84k!).',
        ],
        answer: 'Unrealized Profit = ₦16,000; Realized Branch Gross Profit = ₦84,000',
      },
    ],
    keyPoints: [
      'Rent apportions by Floor Area; Advertising and Bad Debts apportion by Sales Turnover.',
      'Staff Welfare apportions by Number of Employees.',
      'Inter-departmental profit inside unsold closing stock must be eliminated from combined profit.',
      'Sending Branch stock at Selling Price detects physical shortages via Branch Stock Account.',
      'Goods in Transit still belong to the combined enterprise’s year-end Balance Sheet.',
    ],
    topicSummary:
      'Departmental and Branch accounting allocate shared costs logically, isolate internal transfers, and verify branch stock integrity across decentralized locations.',
    practiceQuestions: [
      { question: 'On what basis should Shared Fire Insurance on Premises be apportioned across three departments?', answer: 'Floor Space Occupied', explanation: 'Premises insurance relates to physical building space.' },
      { question: 'Total Sales: Dept A ₦400k, Dept B ₦600k. Shared Advertising is ₦50,000. Compute Dept A’s share.', answer: '₦20,000', explanation: '400/(400+600) × 50,000 = 0.4 × 50,000 = ₦20,000.' },
      { question: 'Why does Head Office sometimes invoice goods to a branch at Selling Price?', answer: 'To prevent pilferage/theft and keep true cost profit margins confidential', explanation: 'Branch stock must equal opening + received − sales directly in cash/inventory value.' },
      { question: 'Where do Goods in Transit sent by Head Office on 30 Dec appear at year-end?', answer: 'Head Office / Combined Balance Sheet under Current Assets', explanation: 'Neither branch nor buyer has consumed them; they remain company inventory.' },
      { question: 'Dept X transfers ₦50k goods to Dept Y at Cost + 25%. Half remains unsold in Y. Compute unrealized profit adjustment.', answer: '₦5,000', explanation: 'Total markup = ₦10,000 (20% of 50k selling price); half unsold = ₦5,000.' },
      { question: 'Why might management keep a slightly loss-making department open?', answer: 'It may draw customer traffic ("loss leader") into profitable departments', explanation: 'Eliminating it could reduce overall store footfall.' },
    ],
  },
  {
    id: 'sss-accounting-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'Third Term',
    order: 22,
    title: 'Joint Venture and Consignment Accounts',
    summary:
      'Temporary Joint Venture accounting via Memorandum Joint Venture Accounts vs Co-Venturer Ledgers, plus Consignor-Consignee Consignment Accounts with Del Credere Commission.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Suppose two timber merchants team up for one season to ship mahogany logs abroad without forming a permanent partnership, OR a Kano leather manufacturer ships 500 bags to a Lagos sales agent to sell on commission while retaining full ownership. These two specialized trading arrangements—Joint Ventures and Consignments—use tailored short-term profit accounts.',
    definitions: [
      { term: 'Joint Venture', meaning: 'A temporary partnership between two or more co-venturers for a specific limited commercial project (e.g., importing one container of rice), dissolved once completed.' },
      { term: 'Memorandum Joint Venture Account', meaning: 'A combined off-ledger worksheet pooling ALL co-venturers’ purchases, expenses, and sales to compute Total Venture Profit and each partner’s share.' },
      { term: 'Consignment', meaning: 'Dispatch of goods by an owner (Consignor) to an agent (Consignee) who sells them purely on commission while ownership and risk remain with the Consignor.' },
      { term: 'Account Sales', meaning: 'Periodic statement sent by the Consignee detailing gross sales achieved, deductible landing/selling expenses, commission earned, and net balance remitted.' },
      { term: 'Del Credere Commission', meaning: 'Extra commission paid to the Consignee in exchange for guaranteeing against bad debts on all credit sales made by the agent.' },
    ],
    formulas: [
      { label: 'Joint Venture Settlement', expression: 'Cash Due = Expenses Paid + Purchases Funded + Share of Profit − Sales Cash Collected', notes: 'Wait: Co-venturer with NEGATIVE balance pays Co-venturer with POSITIVE balance!' },
      { label: 'Closing Consignment Unsold Stock Valuation', expression: 'Unsold Stock Value = (Unsold Ratio × Original Cost) + (Unsold Ratio × Consignor & Consignee NON-RECURRING Expenses)', notes: 'Include Freight/Customs Duty; EXCLUDE Warehouse Rent & Selling Commission!' },
    ],
    sections: [
      {
        heading: 'Memorandum Joint Venture vs Separate Sets of Books',
        paragraphs: [
          'When Co-Venturers A and B run no common bank account, each keeps ONLY "Joint Venture with B" inside personal ledgers recording ONLY transactions they personally paid or collected. To compute combined profit, they draw up a Memorandum Joint Venture Account: Credit ALL sales (whoever collected them) and Debit ALL purchases + expenses (whoever paid them).',
          'Transfer A’s profit share into A’s ledger ("Dr Joint Venture with B, Cr P&L")—the balancing figure inside "Joint Venture with B" equals the exact cash cheque one venturer sends the other to wind up!',
        ],
      },
      {
        heading: 'Consignment Accounts and Valuation of Unsold Stock',
        paragraphs: [
          'Unlike an outright sale, sending goods on consignment does NOT transfer ownership—so Credit "Goods Sent on Consignment" (and Debit Consignment Account at cost). Debit Consignment for Consignor freight/insurance AND Consignee expenses, plus Consignee Commission.',
          'When calculating Unsold Consignment Stock value at year-end, include proportionate non-recurring expenses incurred getting goods to the agent’s warehouse (Shipping, Marine Insurance, Import Duty, Port Clearing)—NEVER add recurring selling costs like Shop Rent or Advertising!',
        ],
      },
    ],
    typesList: [
      { name: 'Joint Venture (No Joint Bank)', description: 'Each partner logs own outlays and reconciles via Memorandum Joint Venture.', example: 'Equal 50:50 split on imported electronics batch.' },
      { name: 'Joint Venture (Joint Bank)', description: 'Partners open one shared venture bank account and shared Joint Venture A/c.', example: 'Resembles mini-partnership closing bank to zero.' },
      { name: 'Consignment Outwards', description: 'Consignor tracks stock, freight, Account Sales deductions, and normal/abnormal losses.', example: 'Ordinary 5% commission + 2% Del Credere commission.' },
    ],
    characteristics: [
      'Joint Ventures have no Going Concern continuity—they terminate once the deal concludes.',
      'Consignee is an AGENT, not a buyer/debtor—unsold goods remain Consignor’s Current Asset.',
      'Del Credere commission shifts bad debt risk completely onto the Consignee.',
      'Normal recurring expenses (godown rent, sales commission) are excluded when valuing unsold consignment stock.',
    ],
    advantages: [
      'Joint Ventures pool specialist skills and large cash outlays without permanent corporate overhead.',
      'Consignments let manufacturers enter distant cities without opening expensive retail branches.',
      'Del Credere commissions protect distant consignors against unfamiliar local bad debts.',
    ],
    disadvantages: [
      'Without a single Joint Bank account, reconciling unverified expense claims between venturers is tricky.',
      'Unsold consignment stock ties up Consignor capital and risks damage in transit.',
      'Abnormal loss calculations require splitting freight charges accurately.',
    ],
    table: {
      title: 'Joint Venture vs Partnership vs Consignment',
      headers: ['Feature', 'Joint Venture', 'Consignment', 'Regular Partnership'],
      rows: [
        ['Relationship', 'Temporary Co-Venturers', 'Principal (Consignor) & Agent', 'Ongoing Co-Owners'],
        ['Ownership of Goods', 'Joint ownership of venture', 'Remains with Consignor only', 'Firm’s joint assets'],
        ['Remuneration', 'Share of Net Venture Profit', 'Commission (% of Sales)', 'Profit Share + Salary/Int.'],
        ['Duration', 'Single project / limited time', 'Ongoing agency batches', 'Continuous Going Concern'],
      ],
    },
    diagram: {
      title: 'Consignment Cash & Account Sales Loop',
      ascii: 'CONSIGNOR  ---(1. Dispatches Goods + Pays Freight)--->  CONSIGNEE\n   ^                                                         |\n   |----(3. Sends Account Sales + Net Cash Remittance)-------|\n                                           (2. Pays Duty + Sells + Deducts Commission)',
      description: 'Ownership stays with Consignor until final retail sale; Account Sales settles net cash after agent deductions.',
    },
    workedExamples: [
      {
        problem: 'Tunde and Musa enter a Joint Venture sharing profits equally. Tunde buys goods ₦200,000 and pays freight ₦20,000. Musa pays warehousing ₦30,000 and sells ALL goods for ₦330,000 cash. Prepare Memorandum Joint Venture profit and find final cash settlement.',
        steps: [
          'Total Venture Sales (Credit) = ₦330,000.',
          'Total Venture Costs (Debit) = ₦200,000 + ₦20,000 + ₦30,000 = ₦250,000.',
          'Total Joint Venture Profit = ₦330,000 − ₦250,000 = ₦80,000 (Tunde ₦40,000; Musa ₦40,000).',
          'Check Tunde’s position: Paid ₦220,000 + Profit due ₦40,000 = ₦260,000 owed to Tunde.',
          'Check Musa’s position: Held ₦330,000 cash − Expenses ₦30,000 − Profit ₦40,000 = ₦260,000 surplus payable to Tunde!',
        ],
        answer: 'Total Profit = ₦80,000 (₦40k each); Musa pays Tunde ₦260,000 final settlement',
      },
      {
        problem: 'Kano Crafts consigns 100 crates costing ₦2,000 each (₦200,000 total) to Lagos Agency, paying freight ₦20,000. Lagos pays Port Clearing ₦10,000 and Shop Rent ₦15,000, selling 80 crates for ₦240,000 at 5% commission. Value the 20 Unsold Crates and find Consignment Profit.',
        steps: [
          'Unsold proportion = 20 / 100 = 1/5 (20%).',
          'Non-recurring costs = Cost ₦200,000 + Freight ₦20,000 + Clearing ₦10,000 = ₦230,000 (Exclude Shop Rent!).',
          'Closing Unsold Stock Value = 1/5 × ₦230,000 = ₦46,000.',
          'Commission = 5% × ₦240,000 = ₦12,000.',
          'Consignment Profit = Sales ₦240,000 + Closing Stock ₦46,000 − (Cost ₦200k + Freight ₦20k + Clearing ₦10k + Rent ₦15k + Commission ₦12k) = ₦286,000 − ₦257,000 = ₦29,000.',
        ],
        answer: 'Unsold Stock = ₦46,000; Consignment Profit = ₦29,000',
      },
    ],
    keyPoints: [
      'A Joint Venture ends cleanly once its single commercial venture completes.',
      'Memorandum Joint Venture sums BOTH venturers’ revenues and expenses to split net profit.',
      'Goods sent on Consignment remain the Consignor’s legal property until sold.',
      'Del Credere commission covers all customer bad debts through the Consignee.',
      'Only non-recurring transport/landing costs add into Unsold Consignment Stock value.',
    ],
    topicSummary:
      'Joint Venture and Consignment accounts track temporary multi-party projects and commission agency shipments without distorting core commercial ledgers.',
    practiceQuestions: [
      { question: 'Define Del Credere Commission.', answer: 'Extra commission paid to a consignee who guarantees payment from credit customers (bearing bad debts)', explanation: 'Protects the distant consignor against default risk.' },
      { question: 'Should Warehouse Rent paid by the Consignee be included when valuing Unsold Consignment Stock?', answer: 'No—only non-recurring landing/freight expenses are included', explanation: 'Recurring storage and selling expenses belong strictly to current period P&L.' },
      { question: 'What document does a Consignee submit summarizing gross sales, expenses, commission, and net remittance?', answer: 'Account Sales', explanation: 'Serves as the primary source document for the Consignor’s Consignment Account.' },
      { question: 'In a Joint Venture without a joint bank, where do we pool ALL purchases and sales to find total profit?', answer: 'Memorandum Joint Venture Account', explanation: 'Individual ledgers only track each partner’s own cash inflows and outflows.' },
      { question: '50 bags costing ₦4,000 each sent with ₦25,000 freight; 10 bags remain unsold. Value the 10 unsold bags.', answer: '₦45,000', explanation: '1/5 × (200,000 + 25,000) = 1/5 × 225,000 = ₦45,000.' },
      { question: 'Who bears abnormal transit loss of uninsured goods sent on consignment?', answer: 'The Consignor (credited to Consignment Account and charged to P&L)', explanation: 'Ownership and uninsured risk stay with the Consignor.' },
    ],
  },
  {
    id: 'sss-accounting-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'Third Term',
    order: 23,
    title: 'Public Sector Accounting Basics',
    summary:
      'Government financial stewardship: Consolidated Revenue Fund, Capital vs Recurrent Expenditure, Cash vs IPSAS Accrual bases, Votes, Warrants, and Virement.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Federal ministries, state governments, and Local Government Councils collect trillions of naira from petroleum taxes, VAT, customs duties, and FAAC allocations to fund hospitals, highways, schools, and defence. Unlike private firms chasing maximum shareholder profit, public sector accounting focuses on legislative budget compliance, transparency, and safeguarding taxpayers’ money.',
    definitions: [
      { term: 'Public Sector Accounting', meaning: 'System of recording, classifying, reporting, and auditing government revenue inflows and authorized public expenditures.' },
      { term: 'Consolidated Revenue Fund (CRF)', meaning: 'Nigeria’s primary national treasury account receiving all federal revenues (outside special statutory funds) from which recurrent budgets are drawn.' },
      { term: 'Recurrent vs Capital Expenditure', meaning: 'Recurrent funds ongoing annual operations (civil servant salaries, fuel, stationary); Capital builds long-term infrastructure (bridges, dams, hospitals).' },
      { term: 'Warrant', meaning: 'Formal written authorization signed by the Minister or Commissioner of Finance releasing budgeted cash to Accounting Officers.' },
      { term: 'Virement', meaning: 'Official permission transferring surplus funds from one approved sub-head inside a Ministry’s budget to cover a shortfall in another sub-head.' },
    ],
    formulas: [
      { label: 'Budget Variance / Vote Book Balance', expression: 'Available Vote Balance = Approved Allocation − Actual Cumulative Expenditure − Commitments (LPOs)', notes: 'Always deduct committed LPOs to prevent overspending a Vote!' },
      { label: 'Overall Fiscal Deficit', expression: 'Fiscal Deficit = Total Recurrent + Capital Expenditure − Total Government Revenue (excl. Borrowing)', notes: 'Financed through Treasury Bills, FGN Bonds, or external loans.' },
    ],
    sections: [
      {
        heading: 'Unique Features: Cash Basis, IPSAS, and Fund Accounting',
        paragraphs: [
          'Historically, government ministries used strict Cash Basis accounting (expensing a ₦2 billion ministry building completely in the year cash left the Treasury). Today, Nigeria’s Accountant-General of the Federation mandates IPSAS (International Public Sector Accounting Standards) Accrual adoption so public Balance Sheets also track receivables, pensions, and physical infrastructure assets.',
          'Rather than one master profit account, public bodies operate segregated Funds (Consolidated Revenue Fund, Capital Development Fund, Contingencies Fund) ensuring capital highway cash cannot quietly pay routine travel allowances.',
        ],
      },
      {
        heading: 'Accountability Officers and Legislative Audit',
        paragraphs: [
          'Every Ministry Permanent Secretary acts as Accounting Officer accountable to the Public Accounts Committee (PAC) of the National Assembly. Every expenditure requires an approved Appropriation Act budget line, a Treasury Payment Voucher, Internal Audit pre-payment check, and post-audit verification by the Auditor-General for the Federation.',
        ],
      },
    ],
    typesList: [
      { name: 'Consolidated Revenue Fund (CRF)', description: 'Principal treasury fund paying personnel, overhead, and statutory transfers.', example: 'Receives FAAC share, CIT, and Customs duties.' },
      { name: 'Development Fund', description: 'Tracks multi-year Capital Expenditure projects.', example: 'Rail lines, university laboratories, dams.' },
      { name: 'Contingencies Fund', description: 'Emergency reserve covering urgent unbudgeted disasters pending legislative ratification.', example: 'Flood relief, emergency epidemic containment.' },
    ],
    characteristics: [
      'Objective is public service delivery and legal budget compliance rather than commercial profit.',
      'Expenditure requires strict Appropriation Act approval AND released Treasury Warrants.',
      'Vote Books enforce continuous spending ceilings per line item.',
      'IPSAS Accrual standardizes public Balance Sheets globally.',
    ],
    advantages: [
      'Prevents executive overspending outside National Assembly appropriation limits.',
      'Segregated funds protect long-term capital projects from routine salary diversion.',
      'Auditor-General and PAC hearings enforce democratic transparency.',
    ],
    disadvantages: [
      'Multi-layer voucher and warrant approvals can slow emergency procurement.',
      'Pure cash-basis records historically hid accrued pension liabilities and crumbling infrastructure.',
      'Late budget passage delays capital releases during dry construction seasons.',
    ],
    table: {
      title: 'Private Sector Accounting vs Public Sector Accounting',
      headers: ['Dimension', 'Private Business Sector', 'Government Public Sector'],
      rows: [
        ['Primary Objective', 'Profit maximization & Owner Wealth', 'Public welfare & Legal Budget stewardship'],
        ['Accounting Standard', 'IFRS (Full Accrual)', 'IPSAS (Transitioning Cash -> Accrual)'],
        ['Core Revenue Source', 'Voluntary Sales of Goods & Services', 'Compulsory Taxes, Levies, Oil Royalties'],
        ['Spending Authority', 'Board / Owner discretion', 'Appropriation Act & Finance Warrants'],
        ['External Auditor', 'Independent Chartered Audit Firm', 'Auditor-General reporting to Parliament PAC'],
      ],
    },
    diagram: {
      title: 'Public Expenditure Control Chain',
      ascii: '[Appropriation Act] ---> [Finance Warrant] ---> [Vote Book Check] ---> [Treasury Payment Voucher] ---> [Auditor-General Review]',
      description: 'Public cash cannot lawfully move until legislature approves, Finance releases a Warrant, and Vote Book confirms funds.',
    },
    workedExamples: [
      {
        problem: 'A Ministry holds a Stationery Vote of ₦5,000,000. Cumulative payments stand at ₦3,400,000 and unpaid issued LPOs (Commitments) total ₦950,000. Can the Ministry issue a fresh ₦800,000 LPO safely?',
        steps: [
          'Total Committed & Spent = ₦3,400,000 + ₦950,000 = ₦4,350,000.',
          'Remaining Free Vote Balance = ₦5,000,000 − ₦4,350,000 = ₦650,000.',
          'Since ₦800,000 exceeds the free balance ₦650,000 by ₦150,000, issuing it would violate Vote discipline unless Virement is approved!',
        ],
        answer: 'No—free balance is only ₦650,000 (short by ₦150,000 without Virement)',
      },
      {
        problem: 'Classify each item as Recurrent or Capital Expenditure: (a) Teachers’ monthly salaries ₦40m, (b) New General Hospital construction ₦600m, (c) Police patrol fuel ₦12m, (d) Solar rural borehole network ₦85m.',
        steps: [
          '(a) Salaries = Recurrent Expenditure (Personnel Cost).',
          '(b) New Hospital building = Capital Expenditure (Fixed Public Infrastructure).',
          '(c) Patrol fuel = Recurrent Expenditure (Overhead Cost).',
          '(d) Solar borehole network = Capital Expenditure (Multi-year Public Asset).',
        ],
        answer: 'Recurrent: (a) and (c); Capital: (b) and (d)',
      },
    ],
    keyPoints: [
      'Public sector accounting prioritizes legal budget compliance over commercial profit.',
      'CRF receives general revenue; Development Fund finances capital infrastructure.',
      'Warrants authorize cash release; Virement shifts approved sub-head surpluses.',
      'Vote Books always deduct LPO Commitments before approving fresh orders.',
      'IPSAS brings public sector reporting closer to accrual transparency.',
    ],
    topicSummary:
      'Public Sector Accounting safeguards taxpayer funds through segregated Treasury Funds, Appropriation Warrants, Vote Book controls, IPSAS standards, and Auditor-General oversight.',
    practiceQuestions: [
      { question: 'Differentiate briefly between a Warrant and Virement.', answer: 'A Warrant releases authorized cash from Treasury; Virement transfers surplus budget from one sub-head to another', explanation: 'Warrants unlock cash; Virement reallocates approved sub-heads.' },
      { question: 'Which Nigerian constitutional fund receives general federal tax and FAAC revenue?', answer: 'Consolidated Revenue Fund (CRF)', explanation: 'Section 80 of the Nigerian Constitution establishes the CRF.' },
      { question: 'Why must a Vote Book deduct unbilled Local Purchase Orders (LPOs) immediately?', answer: 'To prevent over-committing budget funds before suppliers deliver invoices', explanation: 'Tracking commitments prevents unauthorized supplementary deficits.' },
      { question: 'What does IPSAS stand for?', answer: 'International Public Sector Accounting Standards', explanation: 'Global standards bringing accrual asset/liability tracking to governments.' },
      { question: 'Give two examples of Recurrent Expenditure in a State Ministry of Education.', answer: 'Teachers’ salaries and examination paper/fuel overheads', explanation: 'Ongoing operational items consumed within the single fiscal year.' },
      { question: 'To which legislative committee does the Auditor-General submit public audit queries?', answer: 'Public Accounts Committee (PAC)', explanation: 'PAC summons Accounting Officers to explain audit queries.' },
    ],
  },
  {
    id: 'sss-accounting-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'Third Term',
    order: 24,
    title: 'Computerized Accounting and Spreadsheets',
    summary:
      'Transitioning from manual books to Accounting Software (Sage, QuickBooks) and Spreadsheets: automation workflows, audit trails, backup controls, and WAEC revision.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Modern Nigerian banks, supermarkets, and SMEs no longer rule giant red ledger books with fountain pens. Software packages like Sage 50, QuickBooks, Tally, and Zoho Books—alongside Microsoft Excel spreadsheets—automatically generate instant Trial Balances, VAT schedules, payroll payslips, and Income Statements from a single typed invoice while enforcing strict digital security.',
    definitions: [
      { term: 'Computerized Accounting System (CAS)', meaning: 'Digital software architecture automating ledger postings, Trial Balance extraction, payroll, inventory tracking, and financial reporting.' },
      { term: 'Electronic Spreadsheet', meaning: 'Grid software (Excel, Google Sheets) organized in columns and rows where formulas (=SUM, =IF, =VLOOKUP) compute budgets and reconciliations dynamically.' },
      { term: 'Audit Trail', meaning: 'Permanent, tamper-evident chronological log recording every user ID, timestamp, edited invoice, and deleted entry inside accounting software.' },
      { term: 'Data Backup & Cloud Sync', meaning: 'Scheduled encrypted copies stored off-site or on cloud servers so fire, malware, or laptop theft never wipes financial ledgers.' },
      { term: 'Batch vs Real-Time Processing', meaning: 'Batch groups invoices for end-of-day posting; Real-Time updates inventory and Control Accounts instantly at checkout scan.' },
    ],
    formulas: [
      { label: 'Core Excel Accounting Formulas', expression: '=SUM(B2:B10);   =IF(D2>C2,"Profit","Loss");   =B2*0.075  (7.5% VAT)', notes: 'Cell references ensure updates ripple automatically across totals!' },
      { label: 'Payroll Net Pay Formula', expression: 'Net Pay = Gross Salary − (PAYE Income Tax + Pension 8% + NHF / Union Deductions)', notes: 'Automated monthly via Payroll modules.' },
    ],
    sections: [
      {
        heading: 'How Software Eliminates Casting Errors (and What Still Fails)',
        paragraphs: [
          'In manual books, posting ₦45,200 as ₦42,500 on one side breaks the Trial Balance and wastes hours hunting discrepancies. Accounting software forces balanced double entry automatically—printing Sales Invoice #1042 immediately Debits Customer Debtors, Credits Sales, Credits 7.5% VAT Output, AND reduces Stock Quantity in real time.',
          'However, "Garbage In, Garbage Out" (GIGO) still holds! Typing the wrong account code (posting Diesel Expense into Motor Vehicles Asset) still balances DR = CR while corrupting Net Profit—proving accountants still need solid double-entry mastery.',
        ],
      },
      {
        heading: 'Internal Controls, Cybersecurity, and Spreadsheet Hygiene',
        paragraphs: [
          'Secure digital ledgers demand Role-Based Access Control (cashiers cannot approve vendor refunds or delete invoices), two-factor authentication, automated cloud backups, and Audit Trail logs.',
          'When modelling cash budgets or depreciation schedules in Spreadsheets, lock formula cells, keep input rates (e.g., 7.5% VAT, 20% Depreciation) in dedicated top cells, and cross-check vertical and horizontal Grand Totals!',
        ],
      },
    ],
    typesList: [
      { name: 'Off-the-Shelf Accounting Packages', description: 'Ready-built modules for Sales, Purchases, Inventory, Payroll, and Tax.', example: 'Sage 50, QuickBooks, Xero, TallyPrime.' },
      { name: 'Spreadsheet Models', description: 'Flexible custom grids used for Budgets, Asset Registers, and Bank Reconciliations.', example: 'Microsoft Excel depreciation and VAT tables.' },
      { name: 'Cloud ERP Suites', description: 'Browser-accessible multi-branch databases connecting Lagos HQ and Kano stores live.', example: 'SAP Business One, Odoo, Oracle NetSuite.' },
    ],
    characteristics: [
      'Enforces single-entry user input that triggers multi-ledger double entries automatically.',
      'Updates Trial Balance, Debtors Control, and Income Statement instantaneously.',
      'Maintains User ID and timestamp Audit Trails on all edits.',
      'Supports instant VAT, PAYE, and FIRS compliance exports.',
    ],
    advantages: [
      'Drastically faster reporting speed and elimination of manual addition/casting errors.',
      'Instant multi-currency conversion and aged debtors reminders.',
      'Real-time inventory stock alerts prevent retail stockouts.',
    ],
    disadvantages: [
      'High upfront license fees, staff training costs, and power/internet dependencies.',
      'Vulnerability to ransomware, hard-drive failure, or unauthorized insider tampering if passwords leak.',
      'Does not automatically catch Errors of Principle or wrong account selection (GIGO).',
    ],
    table: {
      title: 'Manual Bookkeeping vs Computerized Accounting',
      headers: ['Aspect', 'Manual Ledger System', 'Computerized Accounting Software'],
      rows: [
        ['Posting Speed', 'Slow manual writing & casting', 'Instantaneous real-time updates'],
        ['Arithmetic Accuracy', 'Prone to addition & transposition errors', 'Zero arithmetic calculation errors'],
        ['Report Preparation', 'Requires tedious Trial Balance extraction', 'One-click P&L, Balance Sheet & Aged Debtors'],
        ['Space & Backup', 'Bulky paper shelves; fire-vulnerable', 'Compact cloud backups & encrypted drives'],
        ['Principle Errors', 'Requires human review', 'Still vulnerable to GIGO if wrong code picked'],
      ],
    },
    diagram: {
      title: 'Automated Real-Time Sales Transaction Pipeline',
      ascii: '[POS / Invoice Entry] ---> 1. Debits Customer / Bank\n                     ---> 2. Credits Sales Revenue\n                     ---> 3. Credits 7.5% VAT Payable\n                     ---> 4. Reduces Warehouse Inventory + Logs Audit Trail',
      description: 'One verified front-desk entry updates four separate ledgers and inventory records simultaneously.',
    },
    workedExamples: [
      {
        problem: 'In an Excel worksheet, Cell B2 contains Net Sales = ₦400,000 and Cell B3 contains Cost of Goods Sold = ₦260,000. Write exact spreadsheet formulas for Cell B4 (Gross Profit), Cell B5 (GP Margin %), and Cell B6 (7.5% Output VAT on Sales).',
        steps: [
          'Gross Profit in B4: =B2-B3  (evaluates to ₦140,000).',
          'GP Margin % in B5: =(B4/B2)*100  (evaluates to 35%).',
          '7.5% VAT in B6: =B2*0.075  (evaluates to ₦30,000).',
        ],
        answer: 'B4: =B2-B3 (₦140k); B5: =(B4/B2)*100 (35%); B6: =B2*0.075 (₦30k)',
      },
      {
        problem: 'A trainee posts a ₦150,000 Diesel Generator Repair bill into the "Generators (Fixed Asset)" code inside QuickBooks. Will the software’s Trial Balance flag an error? Explain.',
        steps: [
          'Software debits Generators Asset ₦150,000 and credits Bank ₦150,000—so Total Debits equal Total Credits.',
          'Therefore, the Trial Balance will STILL balance!',
          'However, this is a human Error of Principle (Revenue Expense posted as Asset), overstating Net Profit and Fixed Assets until corrected via a Journal Entry.',
        ],
        answer: 'No—the Trial Balance agrees, illustrating Garbage In Garbage Out (Error of Principle)',
      },
    ],
    keyPoints: [
      'Accounting software automates double-entry posting, Trial Balances, and payroll instantly.',
      'Software eliminates arithmetic errors, NOT Errors of Principle or Omission (GIGO).',
      'Audit Trails record who entered, changed, or reversed every transaction and when.',
      'Spreadsheets use dynamic formulas (=SUM, =IF) linking inputs directly to reports.',
      'Off-site cloud backups and role-based passwords protect ledger integrity.',
    ],
    topicSummary:
      'Computerized accounting systems and spreadsheets transform repetitive manual postings into real-time financial intelligence while relying on solid accounting principles and strong cyber controls.',
    practiceQuestions: [
      { question: 'Name three popular computerized accounting packages used by businesses.', answer: 'Sage 50, QuickBooks, and TallyPrime (or Xero / Zoho Books)', explanation: 'Dedicated packages integrate GL, Debtors, Creditors, Inventory, and Payroll.' },
      { question: 'Explain what an Audit Trail does in accounting software.', answer: 'Logs every user ID, date, time, addition, and modification permanently for audit review', explanation: 'Deters silent tampering and enables external auditors to verify entries.' },
      { question: 'Write the Excel formula to add cells C4 through C12.', answer: '=SUM(C4:C12)', explanation: 'All spreadsheet formulas start with an equals sign (=).' },
      { question: 'Give one reason a computerized Trial Balance can still contain errors even though Debits equal Credits.', answer: 'Error of Principle, Omission, or wrong account code selection (GIGO)', explanation: 'Software checks arithmetic equality, not whether repairs belong under expenses vs assets.' },
      { question: 'What is the single most critical safeguard against ransomware or laptop theft wiping business accounts?', answer: 'Automated off-site / cloud encrypted data backups', explanation: 'Enables rapid full restoration without paying ransom or losing years of invoices.' },
      { question: 'Compute Net Pay via payroll rule: Gross ₦200,000, PAYE Tax ₦18,000, Employee Pension 8%, NHF 2.5%.', answer: '₦161,000', explanation: 'Pension = 16,000; NHF = 5,000; Total Deductions = 18k + 16k + 5k = 39k; Net = ₦161,000.' },
    ],
  },
];
