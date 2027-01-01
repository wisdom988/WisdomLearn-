import type { ExtraSubjectTopic } from '../../types';

export const BOOK_KEEPING_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-book-keeping-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'Third Term',
    order: 17,
    title: 'Bank Reconciliation & Simple Final Accounts',
    summary: 'Connecting Clean Adjusted Cash Book Balances Directly into Full End-of-Year Trading, Profit & Loss Accounts and Classified Balance Sheets.',
    readMinutes: 17,
    notes: [],
    introduction:
      'In real offices, **Bank Reconciliation** is NEVER a standalone isolated chore—any omitted bank charges, standing orders, or customer direct transfers discovered on Dec 31 **directly change** P&L Expenses, Debtors, and Balance Sheet Bank Cash! Seeing how Adjusted Cash Book updates flow seamlessly into the **Income Statement** and **Balance Sheet** unifies everything you learned across Terms 1 and 2.',
    definitions: [
      { term: 'Adjusted Cash Book Balance', meaning: 'Verified year-end Bank Asset (or Overdraft Liability) obtained AFTER posting omitted bank fees, direct credits, standing orders, and dishonoured cheques—the ONLY bank figure allowed on the Balance Sheet!' },
      { term: 'Statement of Financial Position (Balance Sheet)', meaning: 'Snapshot statement “as at [Exact Date]” displaying Non-Current Assets + Current Assets alongside Capital + Non-Current Liabilities + Current Liabilities, proving A = C + L.' },
      { term: 'Order of Permanence vs. Order of Liquidity', meaning: 'Two Balance Sheet sorting sequences: Permanence puts hardest-to-sell Land/Buildings first down to Cash last; Liquidity flips Cash first up to Land last.' },
      { term: 'Bank Overdraft Treatment', meaning: 'Reported strictly under **Current Liabilities** on the Balance Sheet when Adjusted Cash Book finishes with a Credit balance b/d.' },
      { term: 'Direct Bank Adjustments in Final Accounts', meaning: 'Omitting a ₦6,000 bank charge from Cash Book simultaneously overstates Bank Asset by ₦6,000 AND overstates Net Profit by ₦6,000 until updated!' },
    ],
    formulas: [
      { label: 'Integrated Final Accounts Balance Proof', expression: 'Non-Current Assets + (Current Assets − Current Liabilities [Working Capital])  =  Opening Capital + Net Profit − Drawings + Non-Current Liabilities!', notes: 'Note that Working Capital = Current Assets − Current Liabilities sits right at the heart of vertical Balance Sheets!' },
      { label: 'BRS Impact on Net Profit Rule', expression: 'Bank Charges / Interest Paid (Cr Adjusted CB)  →  Deduct as Expense in P&L   ||   Bank Interest / Customer Direct Credit (Dr Adjusted CB)  →  Add Income or Reduce Debtors!', notes: 'Unpresented Cheques & Uncredited Deposits change NEITHER Cash Book nor P&L—they live solely on the BRS!' },
    ],
    sections: [
      {
        heading: 'How Bank Reconciliation Updates Feed Into Final Accounts Cleanly',
        paragraphs: [
          'Watch carefully before closing December 31 books! Suppose the Trial Balance currently shows Bank ₦300,000 Dr, Debtors ₦180,000, and Creditors ₦90,000—but the December Bank Statement reveals: (1) **₦8,000 Bank SMS/COT Charges** not yet recorded; (2) **₦45,000 Standing Order Rent** omitted; and (3) **₦60,000 Direct Transfer from a Debtor** unnoticed! Plus ₦50,000 Unpresented Cheques.',
          'Before printing Final Accounts: update **Adjusted Cash Book Bank** (`300k + 60k − 8k − 45k = ₦307,000` Current Asset!); add **Bank Charges ₦8k** and **Rent ₦45k** into **P&L Expenses**; and reduce **Balance Sheet Debtors** by **₦60k** (`180k − 60k = ₦120,000`)! Meanwhile the **₦50,000 Unpresented Cheques** remain ONLY inside the supporting BRS note explaining why the Bank Statement reads `₦357,000`!',
        ],
      },
      {
        heading: 'Structuring the Classified Balance Sheet (Order of Permanence)',
        paragraphs: [
          'Sole-trader Balance Sheets generally follow **Order of Permanence**: start with **Non-Current Assets** (Land & Premises → Plant & Machinery → Fixtures → Motor Vehicles, each showing Cost − Accumulated Depreciation = Net Book Value); next show **Current Assets** (Closing Inventory → Trade Debtors → Prepayments → Bank → Cash), subtract **Current Liabilities** (Trade Creditors → Accruals → Bank Overdraft) to highlight **Working Capital**, giving **Net Assets** (`Non-Current + Working Capital`)—balanced down to the exact kobo against **Financed By: Opening Capital + Net Profit − Drawings (+ Long-Term Loans)**!',
        ],
      },
    ],
    typesList: [
      { name: 'Cash Book Updates Affecting Balance Sheet + P&L', description: 'Bank fees (Bank ↓ + P&L Expense ↑), Direct Customer Transfers (Bank ↑ + Debtors ↓), Bounced Cheques (Bank ↓ + Debtors ↑).', example: '₦12k bank fee drops Adjusted Cash Book AND drops Net Profit by ₦12k.' },
      { name: 'Timing Items (Zero P&L Impact)', description: 'Unpresented cheques and Uncredited deposits sit ONLY on the BRS reconciliation schedule.', example: '₦80k unpresented cheque changes neither Net Profit nor Adjusted Cash Book!' },
      { name: 'Vertical Net Assets Balance Sheet', description: 'Standard Nigerian/IFRS-friendly presentation displaying Working Capital clearly.', example: 'Net Assets = Non-Current Assets + Net Current Assets = Total Capital + Long-Term Debt.' },
    ],
    characteristics: [
      'The Balance Sheet date always reads **“as at [Exact Closing Date]”**, NOT “for the year ended.”',
      'Closing Inventory enters BOTH Trading Account (subtracted from COGS) AND Current Assets on the Balance Sheet!',
      'Working Capital = Current Assets − Current Liabilities measures short-term liquidity health immediately.',
      'Adjusted Cash Book balance (positive → Current Asset; overdraft → Current Liability) enters the Balance Sheet.',
    ],
    advantages: [
      'Reconciling Bank before drafting Final Accounts prevents overstated cash and understated bank expenses.',
      'Vertical Net Assets layout exposes negative Working Capital liquidity crises right away.',
      'Unifies Day Books, Ledgers, BRS, Trading, P&L, and Balance Sheet into one watertight audit loop.',
    ],
    disadvantages: [
      'Putting the raw un-reconciled Bank Statement figure onto the Balance Sheet misstates Assets and fails balance proofs!',
      'Treating Drawings as an Expense instead of deducting from Balance Sheet Capital distorts Net Profit.',
      'Forgetting to add Closing Stock into Current Assets throws the Balance Sheet off by Closing Stock’s exact value!',
    ],
    table: {
      title: 'How Dec 31 BRS Discoveries Adjust Final Accounts',
      headers: ['Discovery on Dec 31 Statement', 'Adjusted Cash Book', 'Income Statement (P&L)', 'Balance Sheet Adjustment'],
      rows: [
        ['Bank Charges ₦5,000', 'Credit (−₦5,000)', '+₦5,000 Bank Charges Expense', 'Bank Asset drops ₦5k; Net Profit drops ₦5k'],
        ['Direct Customer Credit ₦40,000', 'Debit (+₦40,000)', 'No P&L change!', 'Bank ↑ ₦40k; Debtors ↓ ₦40k (Net Assets unchanged!)'],
        ['Bounced Debtor Cheque ₦30,000', 'Credit (−₦30,000)', 'No P&L change (unless bad!)', 'Bank ↓ ₦30k; Debtors ↑ ₦30k'],
        ['Unpresented Cheques ₦70,000', 'Already in CB!', 'None', 'None! Appears ONLY in Step 2 BRS!'],
      ],
    },
    diagram: {
      title: 'Vertical Balance Sheet Balancing Architecture',
      ascii:
        '  NON-CURRENT ASSETS (Cost − Accum. Depr. = NBV)               ₦ xxx\n' +
        '  + WORKING CAPITAL (Current Assets − Current Liabilities)     ₦ xxx\n' +
        '  ════════════════════════════════════════════════════════════════════\n' +
        '  NET ASSETS EMPLOYED                                          ₦ TOTAL\n' +
        '  FINANCED BY: Opening Capital + Net Profit − Drawings + Loans ₦ TOTAL (IDENTICAL!)',
      description: 'Clean vertical Net Assets layout linking Non-Current Assets and Working Capital straight to Capital + Long-Term Loans.',
    },
    workedExamples: [
      {
        problem: 'Tunde Ventures ends Dec 31 with: Premises ₦2,000,000, Motor Van ₦800,000, Closing Inventory ₦240,000, Debtors ₦160,000, Unadjusted Cash Book Bank ₦150,000, Creditors ₦190,000, Opening Capital ₦2,800,000, Draft Net Profit ₦460,000, Drawings ₦100,000.\nWait! Dec 31 Bank Statement shows omitted Bank Charges ₦10,000 + Unpresented Cheques ₦35,000. Update Bank, Profit & prepare balanced Net Assets totals!',
        steps: [
          '1. Adjusted Bank = 150,000 − 10,000 (omitted fee) = **₦140,000** (Unpresented ₦35k stays solely on BRS—Statement shows 175k!).',
          '2. Revised Net Profit = 460,000 − 10,000 (Bank Charge Expense) = **₦450,000**.',
          '3. Non-Current Assets = 2,000,000 + 800,000 = ₦2,800,000.',
          '4. Current Assets = 240,000 (Stock) + 160,000 (Debtors) + 140,000 (Adjusted Bank!) = ₦540,000.',
          '5. Less Current Liabilities (Creditors) ₦190,000 → Working Capital = 540,000 − 190,000 = ₦350,000.',
          '6. Net Assets = 2,800,000 + 350,000 = **₦3,150,000**.',
          '7. Financed By = 2,800,000 (Open Cap) + 450,000 (Revised Profit) − 100,000 (Drawings) = **₦3,150,000 ✓!**',
        ],
        answer: 'Adjusted Bank = ₦140,000; Revised Net Profit = ₦450,000; Balanced Net Assets & Capital = **₦3,150,000**!',
      },
      {
        problem: 'In a Balance Sheet, arrange these Current Assets from LEAST liquid to MOST liquid (Order of Permanence): Cash in Hand, Closing Inventory, Bank Balance, Trade Debtors.',
        steps: [
          'Inventory takes longest to sell into cash → Debtors pay next → Bank transfers quickly → Physical Cash is already instant liquidity!',
        ],
        answer: 'Order of Permanence: Closing Inventory → Trade Debtors → Bank Balance → Cash in Hand.',
      },
    ],
    keyPoints: [
      'Always finalize the Adjusted Cash Book BEFORE drafting Final Accounts so bank charges and direct credits update P&L and Balance Sheet.',
      'Unpresented cheques and uncredited deposits sit ONLY on the BRS reconciliation—never change Final Accounts.',
      'Closing Stock enters Trading Account AND Current Assets; Adjusted Cash Book enters Current Assets (or Current Liabilities if Overdraft).',
      'Working Capital equals Current Assets minus Current Liabilities.',
      'Net Assets (Non-Current Assets + Working Capital) must equal Closing Capital + Non-Current Liabilities to the exact kobo.',
    ],
    topicSummary: 'Unifying Bank Reconciliation updates with Trading, P&L, and Classified Balance Sheets guarantees true adjusted Bank liquidity, accurate expenses, transparent Working Capital, and airtight Balance Sheet proofs.',
    practiceQuestions: [
      { question: 'Why does omitting a ₦4,000 Bank Charge from the Cash Book cause BOTH Net Profit and Current Assets to be wrong?', answer: 'Because P&L expenses are understated by ₦4,000 (inflating Net Profit) while Cash at Bank Asset is overstated by ₦4,000 simultaneously.', explanation: 'Keeps A = C + L falsely balanced at the wrong profit figure!' },
      { question: 'How does discovering an omitted ₦50,000 Direct Customer Transfer change Net Profit on the P&L?', answer: 'It causes ZERO change to Net Profit—because revenue was already recorded when invoiced; it simply shifts ₦50,000 from Debtors Asset to Bank Asset.', explanation: 'Pure asset-swap collection.' },
      { question: 'Arrange Non-Current Assets in Order of Permanence: Motor Van, Land & Buildings, Office Furniture, Plant & Machinery.', answer: 'Land & Buildings → Plant & Machinery → Office Furniture → Motor Van.', explanation: 'Longest-held permanent items first.' },
      { question: 'Calculate Working Capital given Stock ₦180k, Debtors ₦120k, Bank Overdraft ₦40k, Cash ₦20k, and Creditors ₦150k.', answer: '₦130,000 (Current Assets ₦320,000 − Current Liabilities ₦190,000).', explanation: 'Remember Bank Overdraft sits inside Current Liabilities!' },
      { question: 'Why do Unpresented Cheques NOT subtract from Bank Cash on the Balance Sheet?', answer: 'Because our Cash Book ALREADY credited/deducted them the day we signed and issued those cheques—so Adjusted Cash Book already excludes them.', explanation: 'Only the Bank Statement lags behind.' },
      { question: 'State the exact Balance Sheet section where a 5-year Bank Development Loan sits.', answer: 'Non-Current Liabilities (Long-Term Liabilities).', explanation: 'Repayment spans beyond 12 months.' },
    ],
  },
  {
    id: 'sss-book-keeping-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'Third Term',
    order: 18,
    title: 'Simple Adjustments (Accruals/Prepayments)',
    summary: 'The Accruals (Matching) Concept, Accrued Expenses Owing, Prepaid Expenses, Accrued Revenue & Unearned Income Received in Advance Across P&L and Balance Sheet.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Suppose a shop pays ₦300,000 in October covering 12 months’ insurance running right through next September—or still owes December’s ₦45,000 NEPA electricity bill in January! Counting strictly cash paid during Jan–Dec would distort this year’s true profit violently! Under the **Accruals (Matching) Concept**, accountants adjust year-end expenses and revenues for **Accruals** and **Prepayments** so EVERY year absorbs ONLY the exact 12 months’ cost and income earned in that period!',
    definitions: [
      { term: 'Accruals (Matching) Concept', meaning: 'Fundamental rule stating revenues and expenses must be recognized in the accounting period they are EARNED or INCURRED—not simply when cash physically enters or leaves the till!' },
      { term: 'Accrued Expense (Expense Owing)', meaning: 'Cost already consumed during this accounting year (e.g., Dec electricity/wages) still unpaid at Dec 31—**ADDED** to P&L Expense AND shown as a **Current Liability** on Balance Sheet!' },
      { term: 'Prepaid Expense (Payment in Advance)', meaning: 'Cash paid during this year covering benefits falling inside NEXT year (e.g., prepaid insurance/rent)—**SUBTRACTED** from P&L Expense AND shown as a **Current Asset**!' },
      { term: 'Accrued Income (Income Receivable)', meaning: 'Revenue already earned this year (e.g., commission/interest due) not yet received in cash at year-end—**ADDED** to P&L Income AND shown as a **Current Asset**!' },
      { term: 'Prepaid Income (Income Received in Advance)', meaning: 'Cash received ahead for services belonging to next year—**SUBTRACTED** from P&L Income AND shown as a **Current Liability**!' },
    ],
    formulas: [
      { label: 'Expense Adjustment Golden Formula', expression: 'P&L True Expense  =  Cash Paid During Year  +  Closing Accrual (Owing)  −  Closing Prepayment  (Reverse Opening Balances!)', notes: 'Exact full form: `Cash Paid + Open Prepay − Close Prepay + Close Accrual − Open Accrual`!' },
      { label: 'Balance Sheet Classification Shortcut', expression: 'EXPENSES: Accrued = Current Liability  |  Prepaid = Current Asset    ||    INCOMES: Accrued = Current Asset  |  Advance = Current Liability!', notes: 'Think: Do we owe them (Liability!) or do they owe us goods/money/service (Asset!)?' },
    ],
    sections: [
      {
        heading: 'Matching True 12-Month Costs: Accrued & Prepaid Expenses',
        paragraphs: [
          'Imagine an enterprise renting a shop at **₦100,000 per quarter** (₦400,000/year), yet cash payments during 2025 totalled only **₦300,000** leaving the Oct–Dec quarter unpaid on Dec 31! Under cash accounting, 2025 profit would falsely look ₦100,000 richer—even though the landlord is knocking on Jan 2! Applying **Accruals**: **ADD ₦100,000 Accrued Rent** to P&L (`300k + 100k = ₦400,000` full 12-month cost!) and list **Accrued Rent ₦100,000** inside **Current Liabilities**!',
          'Conversely, suppose Insurance paid in 2025 totalled **₦180,000**, where **₦60,000** covers Jan–Apr 2026! You didn’t burn 2026 coverage inside 2025—so **SUBTRACT ₦60,000 Prepaid Insurance** from P&L (`180k − 60k = ₦120,000` true 2025 cost!) and carry **Prepaid Insurance ₦60,000** as a **Current Asset** (because the insurer still owes you 4 months’ protection!).',
        ],
      },
      {
        heading: 'Handling Opening & Closing Balances Together inside Ledger T-Accounts',
        paragraphs: [
          'When BOTH Opening (Jan 1) and Closing (Dec 31) accruals/prepayments appear cleanly inside one Expense T-Account, remember one foolproof direction trick: **Prepayment** is an Asset (starts **Dr b/d** Jan 1, ends **Cr c/d → Dr b/d** Dec 31!); **Accrual Owing** is a Liability (starts **Cr b/d** Jan 1, ends **Dr c/d → Cr b/d** Dec 31!). Drop Bank cash paid on Debit, insert those four b/d & c/d markers, and the missing balancing figure on the Credit side transfers straight as the EXACT 12-month **Profit & Loss** charge!',
        ],
      },
    ],
    typesList: [
      { name: 'Accrued Expenses (Owing)', description: 'Electricity, water, audit fees, wages consumed by Dec 31 but paid in January.', example: '+ Add in P&L Expense; Current Liability on Balance Sheet.' },
      { name: 'Prepaid Expenses (Advance)', description: 'Annual insurance premiums, quarterly rent paid ahead past Dec 31.', example: '− Subtract in P&L Expense; Current Asset on Balance Sheet.' },
      { name: 'Accrued & Advance Incomes', description: 'Sublet rent owed TO us (Current Asset, + P&L) vs rent tenant paid US in advance (Current Liability, − P&L).', example: 'Tenant paid ₦120k for 12m starting July 1 → ₦60k this year income, ₦60k Current Liability!' },
    ],
    characteristics: [
      'Every single year-end adjustment touches **BOTH** the Income Statement (P&L) **AND** the Balance Sheet!',
      'Opening balances carry OPPOSITE signs to Closing balances inside P&L computation.',
      'Unearned income (received in advance) is a Liability because we still owe future goods/space!',
      'Monthly rent or time-based insurance splits proportionally by exact months (`× months/12`).',
    ],
    advantages: [
      'Delivers true year-on-year profit comparisons unaffected by late or early cheque dates.',
      'Reveals unpaid bills (**Accruals**) cleanly inside Current Liabilities before cash crises hit.',
      'Matches costs fairly against the exact revenues those costs helped generate (**Matching Principle**).',
    ],
    disadvantages: [
      'Adding a Prepayment instead of subtracting inflates expenses AND misbalances the Balance Sheet.',
      'Forgetting to reverse Opening Accruals from last year double-counts December bills twice!',
      'Treating Prepaid Expense as a Liability flips Working Capital downward wrongly.',
    ],
    table: {
      title: 'The Four Year-End Adjustments Cheat Matrix',
      headers: ['Adjustment Item (Closing Dec 31)', 'Income Statement (P&L)', 'Balance Sheet Section'],
      rows: [
        ['Accrued Expense (Owing at Dec 31)', 'ADD to Expense (+)', 'Current Liabilities'],
        ['Prepaid Expense (Advance past Dec 31)', 'SUBTRACT from Expense (−)', 'Current Assets'],
        ['Accrued Income (Earned, not yet received)', 'ADD to Other Income (+)', 'Current Assets'],
        ['Income Received in Advance (Unearned)', 'SUBTRACT from Other Income (−)', 'Current Liabilities'],
      ],
    },
    diagram: {
      title: 'Rent T-Account Showing Opening & Closing Accruals/Prepayments',
      ascii:
        '       DR                  RENT EXPENSE A/C                  CR\n' +
        '  ──────────────────────────────┬───────────────────────────────\n' +
        '  Jan 1 Prepaid b/d   (Open A)  │ Jan 1 Accrued b/d    (Open L)\n' +
        '  Year  Bank Paid     (Cash)    │ Dec 31 Profit & Loss (BALANCING!)\n' +
        '  Dec 31 Accrued c/d  (Close L) │ Dec 31 Prepaid c/d   (Close A)\n' +
        '  ═════════════════════════════ │ ══════════════════════════════',
      description: 'Unified Expense T-Account template solving any multi-year accrual and prepayment problem cleanly without memorizing flipped formulas.',
    },
    workedExamples: [
      {
        problem: 'During 2025 (year ended Dec 31), Zenith Traders paid **₦240,000** for Electricity via Bank. On Jan 1, 2025, accrued electricity owed from Dec 2024 was **₦25,000**; on Dec 31, 2025, the December 2025 NEPA bill of **₦35,000** remained unpaid. Calculate true 2025 P&L Electricity Expense and Balance Sheet item.',
        steps: [
          'Method 1 Formula: Cash Paid (240,000) − Opening Accrual paid off from 2024 (25,000) + Closing Accrual incurred in 2025 (35,000) = **₦250,000**.',
          'Method 2 T-Account check: Dr Bank 240k + Dr Closing Accrual c/d 35k = 275k; Less Cr Open Accrual b/d 25k = **₦250,000 P&L**!',
          'Balance Sheet Dec 31: **Current Liabilities** → Accrued Electricity = **₦35,000**.',
        ],
        answer: 'P&L Electricity Expense = **₦250,000**; Balance Sheet Current Liability = **₦35,000**.',
      },
      {
        problem: 'On Oct 1, 2025, a firm pays an annual **₦360,000** warehouse insurance policy covering 12 months through Sept 30, 2026 (first policy ever). Compute 2025 Insurance Expense and Balance Sheet Prepayment on Dec 31, 2025.',
        steps: [
          'Count months falling inside 2025: Oct, Nov, Dec = **3 months** (`3/12 × 360,000 = ₦90,000`).',
          'Remaining **9 months** (Jan–Sept 2026) belong to 2026: `9/12 × 360,000 = ₦270,000` Prepaid!',
          'Verify: 360,000 Cash − 270,000 Closing Prepayment = **₦90,000 P&L Expense**.',
        ],
        answer: '2025 P&L Insurance Expense = **₦90,000**; Dec 31 Current Asset (Prepaid Insurance) = **₦270,000**.',
      },
    ],
    keyPoints: [
      'Accruals (Matching) Concept matches costs and revenues strictly to the 12 months they belong to, regardless of cash timing.',
      'Closing Accrued Expense ADDS to P&L Expense and sits in Current Liabilities.',
      'Closing Prepaid Expense SUBTRACTS from P&L Expense and sits in Current Assets.',
      'Closing Accrued Income ADDS to P&L Income (Current Asset); Income in Advance SUBTRACTS (Current Liability).',
      'Always deduct Opening Accruals and add Opening Prepayments when computing current-year P&L figures.',
    ],
    topicSummary: 'Adjusting year-end accounts for Accruals and Prepayments applies the Matching Principle faithfully—ensuring P&L reflects true annual performance while Current Assets and Current Liabilities balance accurately.',
    practiceQuestions: [
      { question: 'State the Accruals (Matching) Concept simply.', answer: 'Revenues and expenses must be recorded in the period they are earned or incurred, irrespective of when cash is paid or received.', explanation: 'Prevents timing luck from distorting profits.' },
      { question: 'Show where Closing Accrued Wages ₦55,000 appear in Final Accounts.', answer: 'Added to Wages Expense in Profit & Loss AND listed under Current Liabilities on the Balance Sheet.', explanation: 'Dual effect balances P&L and Balance Sheet.' },
      { question: 'Show where Closing Prepaid Rent ₦80,000 appears in Final Accounts.', answer: 'Subtracted from Rent Expense in Profit & Loss AND listed under Current Assets on the Balance Sheet.', explanation: 'Future rent space already paid belongs to next year.' },
      { question: 'If Opening Insurance Prepaid = ₦20k, Cash Paid = ₦140k, Closing Insurance Prepaid = ₦35k, compute P&L Insurance Expense.', answer: '₦125,000 (20k + 140k − 35k).', explanation: 'Opening prepayment expired this year; closing prepayment moves forward.' },
      { question: 'Why is Rent Received in Advance treated as a Current Liability rather than Current Asset?', answer: 'Because the business already took the tenant’s cash and now owes the tenant future shop space across upcoming months.', explanation: 'Unearned obligation = Liability.' },
      { question: 'Commission earned in Dec 2025 (₦18,000) won’t arrive until Jan 2026. State both Final Account entries on Dec 31, 2025.', answer: 'ADD ₦18,000 to Commission Received in P&L Other Income AND show ₦18,000 Accrued Income under Current Assets.', explanation: 'Earned revenue recognized cleanly.' },
    ],
  },
  {
    id: 'sss-book-keeping-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'Third Term',
    order: 19,
    title: 'Bad Debts & Depreciation Basics',
    summary: 'Irrecoverable Bad Debts vs Provision for Doubtful Debts (Increasing/Decreasing Provision & Bad Debts Recovered) Plus Straight-Line & Reducing Balance Depreciation.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Two silent realities chip away at optimistic business values: some credit customers vanish never paying (**Bad Debts**), and every shiny delivery van slowly rusts and loses value over miles (**Depreciation**)! Leaving hopeless debts or zero-wear truck values on Balance Sheets violates **Prudence** badly. Mastering **Doubtful Debt Provisions** alongside **Straight-Line & Reducing Balance Depreciation** keeps asset values rock-honest.',
    definitions: [
      { term: 'Bad Debt', meaning: 'Specific trade customer debt proved 100% uncollectable (bankruptcy, death without estate, disappearance)—written off permanently (DR Bad Debts / CR Customer) and charged to P&L!' },
      { term: 'Provision (Allowance) for Doubtful Debts', meaning: 'Prudent estimated percentage reserve set aside against remaining healthy debtors who *might* default—**deducted from Trade Debtors** on Balance Sheet!' },
      { term: 'Bad Debts Recovered', meaning: 'Unexpected windfall when a customer previously written off later returns and settles their old debt—credited as **Other Income** in P&L!' },
      { term: 'Depreciation', meaning: 'Systematic allocation of the depreciable cost of a tangible Non-Current Asset across its estimated useful economic life due to **wear and tear, passage of time, or obsolescence**.' },
      { term: 'Net Book Value (Carrying Amount)', meaning: 'Asset historical Cost minus Total Accumulated Depreciation to date (`NBV = Cost − Accum. Depr.`), shown on the Balance Sheet.' },
    ],
    formulas: [
      { label: 'Bad Debt Provision Adjustment Rule', expression: 'Closing Provision  =  Rate% × (Debtors − New Bad Debts Written Off!)   |   ONLY Increase (Expense) or Decrease (Income) Goes to P&L!', notes: 'CRITICAL: Subtract NEW Bad Debts FIRST before applying Provision %! And NEVER dump the full closing provision into P&L when an opening provision already exists!' },
      { label: 'Two Classic Depreciation Formulas', expression: 'Straight-Line = (Cost − Residual Value) ÷ Useful Life (or r% × Cost)   |   Reducing Balance = r% × Net Book Value (NBV)!', notes: 'Straight-Line charges EQUAL amounts yearly; Reducing Balance charges MORE in Year 1 and LESS later!' },
    ],
    sections: [
      {
        heading: 'Bad Debts, Bad Debt Provisions & Avoiding the Double-Charge Trap',
        paragraphs: [
          'Suppose Gross Debtors on Dec 31 total **₦520,000**, you receive news that **Okon owing ₦20,000** fled permanently (**New Bad Debt**), AND management wants a **5% Provision for Doubtful Debts** (Opening Provision on Jan 1 was **₦18,000**). Follow the strict 3-step sequence: **1.** Write off Okon FIRST: remaining Collectibles = `520,000 − 20,000 = ₦500,000`; **2.** Calculate Closing Provision = `5% × 500,000 = ₦25,000` (Balance Sheet shows `Debtors ₦500,000 − Prov. ₦25,000 = Net Debtors ₦475,000`!); **3.** Compare Closing (**₦25,000**) vs Opening (**₦18,000**): only the **+₦7,000 Increase** charges to P&L Expenses alongside Okon’s ₦20k Bad Debt! (If Closing Provision drops *below* Opening—say ₦15k vs ₦18k—the **₦3,000 Decrease** becomes **Add Other Income** in P&L!).',
        ],
      },
      {
        heading: 'Straight-Line vs. Reducing Balance Depreciation & Causes of Wear',
        paragraphs: [
          'Depreciation NEVER builds a cash pile in a bank box—it spreads asset purchase cost fairly across years under the **Matching Concept**! Four drivers cause depreciation: **Physical wear and tear** (friction/use), **Obsolescence** (new tech/smartphones outdating older gear), **Effluxion of time** (leases ticking down), and **Depletion** (mines/quarries emptying).',
          'Under **Straight-Line**, charge `(Cost − Scrap) ÷ Years` identically every year—best for assets delivering steady annual service like shop shelves or buildings! Under **Reducing (Diminishing) Balance**, multiply the rate by **Net Book Value (Cost − Accumulated Depreciation)**—charging steeper depreciation in early years when repairs are low and smaller depreciation in later years when mechanical repairs climb, smoothing total annual expense on Motor Vans and Machinery cleanly!',
        ],
      },
    ],
    typesList: [
      { name: 'Bad Debts & Recovered Debts', description: 'Confirmed write-off (Expense) vs surprise later repayment (Other Income: DR Cash / CR Bad Debts Recovered).', example: 'Never leave dead bankrupt names inside Active Trade Debtors!' },
      { name: 'Straight-Line Depreciation', description: 'Constant annual charge based on Original Cost minus Residual Scrap Value.', example: '₦1,100,000 computer with ₦100,000 scrap over 5 yrs = ₦200,000 every year.' },
      { name: 'Reducing Balance Depreciation', description: 'Fixed percentage applied each year to declining Net Book Value (NBV).', example: '₦1,000,000 van @ 20% → Yr 1 = ₦200k (NBV 800k) → Yr 2 = ₦160k (NBV 640k).' },
    ],
    characteristics: [
      'Freehold Land normally does NOT depreciate (unless mining depletion) because its useful life is indefinite.',
      'ALWAYS deduct unrecorded New Bad Debts BEFORE computing the percentage Provision for Doubtful Debts!',
      'Balance Sheet subtracts TOTAL **Closing Provision** (not merely the change!) from Trade Debtors.',
      'Accumulated Depreciation keeps original Historical Cost visible cleanly on the Balance Sheet (`Cost − Accum. Depr. = NBV`).',
    ],
    advantages: [
      'Applies Prudence Concept so neither Trade Debtors nor Machinery sit falsely inflated on Balance Sheets.',
      'Preventing single-year profit shocks when an expensive van buys in cash spreads cost over 5–10 earning years.',
      'Reducing Balance balances heavy early depreciation against rising later-year garage repair bills.',
    ],
    disadvantages: [
      'Computing Doubtful Provision on Gross Debtors BEFORE removing Bad Debts double-counts hopeless debtors.',
      'Putting the entire Closing Provision into P&L instead of only the Increase/Decrease distorts Net Profit.',
      'Straight-Line charges ignore that fast cars lose massive resale value immediately in Year 1.',
    ],
    table: {
      title: 'Straight-Line vs. Reducing Balance on a ₦1,000,000 Van (20%, Nil Scrap)',
      headers: ['Year', 'Straight-Line Charge (20% Cost)', 'SL Closing NBV', 'Reducing Balance Charge (20% NBV)', 'RB Closing NBV'],
      rows: [
        ['Year 1', '₦200,000', '₦800,000', '₦200,000 (20% × 1,000k)', '₦800,000'],
        ['Year 2', '₦200,000', '₦600,000', '₦160,000 (20% × 800k)', '₦640,000'],
        ['Year 3', '₦200,000', '₦400,000', '₦128,000 (20% × 640k)', '₦512,000'],
      ],
    },
    diagram: {
      title: '3-Step Bad Debt & Provision Waterfall',
      ascii:
        '  Gross Debtors (₦520k) ──(− New Bad Debt ₦20k)──▶ Collectible Debtors (₦500k)\n' +
        '                                                          │ × 5%\n' +
        '  Compare vs Open Prov (₦18k) ◀── Closing Prov (₦25k) ◀───┘\n' +
        '   ├── P&L Expense = Bad Debt ₦20k + Provision INCREASE ₦7k = ₦27k!\n' +
        '   └── Balance Sheet Current Asset = ₦500k − FULL ₦25k Closing Prov = ₦475k Net!',
      description: 'Precision sequence separating P&L change-in-provision from full closing Balance Sheet deduction.',
    },
    workedExamples: [
      {
        problem: 'Trial Balance on Dec 31 shows: Debtors ₦415,000, Bad Debts already written off ₦10,000, Opening Provision for Doubtful Debts ₦24,000. On Dec 31, write off an additional Bad Debt of ₦15,000 and adjust the Provision to **5%** of good Debtors. Show P&L and Balance Sheet impacts.',
        steps: [
          'Remaining Debtors = 415,000 − 15,000 = ₦400,000.',
          'New Closing Provision = 5% × 400,000 = **₦20,000** (note: LOWER than Opening ₦24,000!).',
          'Decrease in Provision = 24,000 − 20,000 = **₦4,000 Decrease → ADD Other Income in P&L!**',
          'P&L Expense = Total Bad Debts (`10k + 15k = ₦25,000`); P&L Income = Decrease in Provision **₦4,000**.',
          'Balance Sheet Current Assets = Debtors 400,000 − Closing Provision 20,000 = **₦380,000 Net Debtors**.',
        ],
        answer: 'P&L: Expense Bad Debts ₦25,000, Add Income Decrease in Provision ₦4,000; Balance Sheet: Net Debtors ₦380,000.',
      },
      {
        problem: 'A bakery buys a mixer for ₦650,000 with estimated residual scrap value of ₦50,000 after 5 years’ useful life. Compute Straight-Line annual depreciation and Net Book Value at end of Year 3.',
        steps: [
          'Annual Straight-Line Charge = (650,000 − 50,000) ÷ 5 = 600,000 ÷ 5 = **₦120,000/year**.',
          'Accumulated Depreciation after 3 years = 3 × ₦120,000 = ₦360,000.',
          'End Year 3 Net Book Value = Cost 650,000 − Accum. Depr. 360,000 = **₦290,000**.',
        ],
        answer: 'Annual Depreciation = ₦120,000; Year 3 Net Book Value = ₦290,000.',
      },
    ],
    keyPoints: [
      'Write off new Bad Debts BEFORE multiplying remaining good Debtors by the Doubtful Debt Provision rate.',
      'Only the INCREASE (Expense) or DECREASE (Other Income) between Opening and Closing Provisions enters P&L; FULL Closing Provision deducts on Balance Sheet.',
      'Depreciation spreads Fixed Asset cost fairly across useful life—it is a non-cash expense governed by Prudence & Matching.',
      'Straight-Line = `(Cost − Scrap) ÷ Years`; Reducing Balance = `r% × Net Book Value`.',
      'Balance Sheet reports Non-Current Assets cleanly as `Cost − Accumulated Depreciation = Net Book Value`.',
    ],
    topicSummary: 'Accounting honestly for Bad Debts, Doubtful Debt Provisions, and Straight-Line or Reducing Balance Depreciation applies Prudence and Matching principles so neither Debtors nor Non-Current Assets deceive stakeholders.',
    practiceQuestions: [
      { question: 'Differentiate between a confirmed Bad Debt and a Provision for Doubtful Debts.', answer: 'A Bad Debt is a specific debt known 100% irrecoverable and permanently written off; a Provision is a prudent reserve estimating possible future defaults among remaining debtors.', explanation: 'Bad Debts remove specific names; Provision leaves personal accounts open while adjusting overall valuation.' },
      { question: 'Which accounting concepts require charging Depreciation and creating Doubtful Debt Provisions?', answer: 'Matching (Accruals) Concept and Prudence (Conservatism) Concept.', explanation: 'Prevents overstating profit or asset carrying values.' },
      { question: 'Give four causes of Non-Current Asset Depreciation.', answer: 'Physical wear and tear, Technological obsolescence, Passage/effluxion of time (leases), and Resource depletion.', explanation: 'Not just breakage—technology alone ages computers rapidly.' },
      { question: 'Compute Year 2 Depreciation on an ₦800,000 machine under 25% Reducing Balance.', answer: 'Year 1 = 25% × 800k = ₦200k (NBV ₦600k); Year 2 = 25% × 600k = ₦150,000.', explanation: 'Rate multiplies previous year closing Net Book Value.' },
      { question: 'Where does “Bad Debts Recovered” ₦12,000 appear in the Income Statement?', answer: 'Added as Other Income below Gross Profit in the Profit & Loss Account.', explanation: 'Reverses an expense written off in an earlier accounting year.' },
      { question: 'Why is Freehold Land ordinarily excluded from annual depreciation charges?', answer: 'Land generally retains an unlimited indefinite useful economic life without wearing out.', explanation: 'Buildings sitting ON the land DO depreciate—land itself does not.' },
    ],
  },
  {
    id: 'sss-book-keeping-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'Third Term',
    order: 20,
    title: 'Correction of Book-Keeping Errors',
    summary: 'Journalizing Fixes for Six Non-TB Errors (COPCOR) AND Clearing Temporary Suspense Accounts After Single-Sided / Casting Discrepancies.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Even seasoned book-keepers transpose digits at 5 p.m. on Friday—posting ₦54,000 instead of ₦45,000, debiting *Musa* instead of *Mustapha*, or forgetting an invoice completely! Never scratch figures out with ink knives or correction fluid! Clean accounting uses **General Journal Correction Entries**—either balancing directly between affected accounts (**COPCOR errors**) or clearing a temporary **Suspense Account** back to ZERO!',
    definitions: [
      { term: 'Suspense Account', meaning: 'Temporary balancing ledger account opened exclusively when a Trial Balance refuses to balance—holding the exact Debit/Credit shortfall until real errors are traced and cleared back to zero.' },
      { term: 'Single-Sided Error', meaning: 'Mistake breaking Trial Balance equality—such as omitting one leg of double entry, posting BOTH sides as Debits, or undercasting a Day Book total—cleared ONLY via **Suspense Account**!' },
      { term: 'Two-Sided Error (COPCOR)', meaning: 'Error affecting Debit and Credit equally so Trial Balance stays balanced—fixed directly via clean Journal entry **WITHOUT touching Suspense Account**!' },
      { term: 'Double-Amount Reversal Rule', meaning: 'When an entry sits on the WRONG side (e.g., Debited instead of Credited), the correction must pass **TWICE** the amount (`2×`) onto the correct side—once to cancel the mistake, once to record the truth!' },
      { term: 'Corrected Net Profit Statement', meaning: 'Schedule adjusting draft Net Profit upward or downward ONLY for those error fixes affecting Nominal Income/Expense items (pure Asset/Liability fixes leave Net Profit unchanged!).' },
    ],
    formulas: [
      { label: 'Three-Step Error Fix Method (Zero Guesswork!)', expression: '1. What WAS Wrongly Done?  →  2. What SHOULD Have Been Done?  →  3. Journal Fix (Use Suspense ONLY if One-Sided!)', notes: 'Always write out Step 1 vs Step 2 on scratch paper—99% of “2× reversal” mistakes vanish instantly!' },
      { label: 'Suspense Account Opening Rule', expression: 'If TB Credit > TB Debit  ──▶  Suspense Opens on DEBIT!    ||    If TB Debit > TB Credit  ──▶  Suspense Opens on CREDIT!', notes: 'Once every real one-sided error posts cleanly against Suspense, Closing Balance of Suspense MUST drop to **₦0 (Nil)**!' },
    ],
    sections: [
      {
        heading: 'Fixing Two-Sided Errors (No Suspense!) Using the 3-Step Method',
        paragraphs: [
          'Take **Complete Reversal**: Cash sales **₦50,000** were wrongly debited to Sales and credited to Cash! Write out Step 1 (Wrong: DR Sales ₦50k / CR Cash ₦50k) vs Step 2 (Right: DR Cash ₦50k / CR Sales ₦50k). To swing Cash from −₦50k to +₦50k takes **+₦100k DR Cash**, and to swing Sales takes **+₦100k CR Sales**! Thus Step 3 Correction = **DR Cash ₦100,000 / CR Sales ₦100,000** (Notice: zero Suspense needed because TB didn’t disagree!).',
          'Take **Error of Commission**: Goods ₦30,000 sold on credit to *Chidi* were wrongly debited to *Chinedu*. Both had Sales credited right! Simply transfer from Chinedu to Chidi: **DR Chidi ₦30,000 / CR Chinedu ₦30,000**!',
        ],
      },
      {
        heading: 'Clearing a Suspense Account for One-Sided Errors & Recalculating Net Profit',
        paragraphs: [
          'Now watch a **Trial Balance Disagreement**: suppose Trial Balance Debit exceeds Credit by **₦24,000**—so we open **Suspense Account** on the lighter **Credit side (₦24,000)**! Audit reveals TWO slips: (a) **Sales Day Book undercast by ₦16,000** (Sales Credit missed ₦16k!) → Fix: **DR Suspense ₦16,000 / CR Sales ₦16,000**; (b) **Rent paid ₦4,000 cash was credited to Cash cleanly yet mistakenly CREDITED to Rent instead of Debited!** (Rent needs **2 × ₦4,000 = ₦8,000 DR**!) → Fix: **DR Rent ₦8,000 / CR Suspense ₦8,000**? Wait—check Suspense arithmetic! Opening Credit 24,000 + Credit 8,000 = 32k? Let’s flip sign carefully! If Rent was CREDITED ₦4k (Cr excess +₦8k, so Cr > Dr!) OR let’s verify exact TB excess direction!',
          'That exact check proves WHY **testing your Suspense T-Account at the end** catches slipped signs immediately: every debit and credit posted to Suspense MUST erase the opening difference down to **exact ₦0**! Meanwhile, remember: fixes touching **Nominal accounts** (Sales, Purchases, Rent, Discount) shift Draft Net Profit (`+Revenue / −Expense` adds Profit; `−Revenue / +Expense` cuts Profit), whereas swaps between Debtors or Fixed Assets leave Net Profit unchanged!',
        ],
      },
    ],
    typesList: [
      { name: 'Two-Sided Errors (No Suspense)', description: 'Omission, Commission, Principle, Original Entry, Complete Reversal, Compensating.', example: 'DR Motor Van ₦600k / CR Motor Expenses ₦600k (fixes Principle error directly!).' },
      { name: 'One-Sided Errors (Use Suspense!)', description: 'Day Book overcast/undercast, single omitted posting, wrong-side single posting, one-side transposition.', example: 'Purchases Day Book overcast ₦10k → DR Suspense ₦10k / CR Purchases ₦10k.' },
      { name: 'Profit Revision Filter', description: 'Adjust Net Profit ONLY for entries changing Income Statement accounts (Sales, COGS, Expenses).', example: 'Fixing Motor Expenses → Motor Van increases Net Profit by +₦600k!' },
    ],
    characteristics: [
      'Never open or touch Suspense Account for an error that does NOT break the Trial Balance!',
      'A single-sided wrong-side entry moves Suspense by **2×** the figure; an overcast/undercast Day Book moves it by **1×**.',
      'After all corrections post, a cleared Suspense Account closes identically to **₦0**.',
      'Original incorrect ink lines stay untouched—formal Journal entries preserve clean audit history.',
    ],
    advantages: [
      'Allows preparing urgent Draft Final Accounts provisionally while detectives trace a stubborn Trial Balance gap.',
      'Clearing Suspense to exact ₦0 proves mathematically that EVERY single-sided imbalance has been found!',
      'Net Profit reconciliation prevents paying taxes on inflated mistaken profits.',
    ],
    disadvantages: [
      'Leaving an uninvestigated Suspense Balance sitting permanently on a published Balance Sheet signals incompetent controls!',
      'Forgetting the `2×` rule on wrong-side errors leaves half the error stuck in the books.',
      'Using Suspense for a Commission error breaks a balanced Trial Balance!',
    ],
    table: {
      title: 'Quick Error Correction & Suspense Decision Table',
      headers: ['Error Scenario', 'Affects TB?', 'Correction Journal Entry', 'Impact on Net Profit'],
      rows: [
        ['Forgot ₦50k credit sale completely', 'No (Omission)', 'DR Debtor ₦50k / CR Sales ₦50k', '+₦50,000 (+Sales)'],
        ['Debited Motor Repairs ₦400k instead of Motor Van', 'No (Principle)', 'DR Motor Van ₦400k / CR Repairs ₦400k', '+₦400,000 (−Expense)'],
        ['Sales Day Book undercast by ₦15,000', 'YES (Cr short!)', 'DR Suspense ₦15k / CR Sales ₦15k', '+₦15,000 (+Sales)'],
        ['Discount Allowed ₦3,000 posted to Cr side by mistake', 'YES (Cr +3k, Dr −3k!)', 'DR Disc. Allowed ₦6k / CR Suspense ₦6k', '−₦6,000 (+Expense)'],
        ['Paid Creditor Musa ₦20k, debited Moses instead', 'No (Commission)', 'DR Musa ₦20k / CR Moses ₦20k', '₦0 (Balance Sheet only)'],
      ],
    },
    diagram: {
      title: 'Three-Step Error Debugging Pipeline',
      ascii:
        '  [1. WRONG Entry Made] vs [2. CORRECT Entry Needed] ──▶ [3. Journal Fix!]\n' +
        '                                                            │\n' +
        '                   ┌── Equal Dr/Cr in Fix? ──▶ YES: Direct between 2 Accounts (NO Suspense!)\n' +
        '                   └── Imbalanced Dr vs Cr? ─▶ YES: Plug Gap Into SUSPENSE ACCOUNT until ₦0!',
      description: 'Diagnostic flowchart deciding cleanly when to bypass vs employ the Suspense Account.',
    },
    workedExamples: [
      {
        problem: 'A firm’s Trial Balance Credit total exceeds Debit total by **₦14,000** (Suspense opens on **DEBIT ₦14,000**). Investigation uncovers:\n(a) Purchases Day Book was undercast by **₦18,000**.\n(b) Discount Received of **₦2,000** from a supplier was entered properly in Cash Book Cr, yet posted to the **DEBIT** side of Discount Received A/c instead of Credit!\nShow Journal corrections and prove Suspense closes to ₦0!',
        steps: [
          'Open Suspense Account: **DR Balance b/d = ₦14,000** (shortfall on Debit side!).',
          '(a) Purchases (Dr) missed ₦18k → Fix: **DR Purchases ₦18,000 / CR Suspense ₦18,000**.',
          '(b) Discount Received (Cr) was wrongly Debited ₦2k → needs **2 × ₦2,000 = ₦4,000 CR**! Fix: **DR Suspense ₦4,000 / CR Discount Received ₦4,000**.',
          'Check Suspense T-Account: DR Side = 14,000 (b/d) + 4,000 (b) = **₦18,000**; CR Side = 18,000 (a) = **₦18,000** → **CLOSES EXACTLY TO ₦0 ✓!**',
        ],
        answer: '(a) Dr Purchases ₦18k / Cr Suspense ₦18k; (b) Dr Suspense ₦4k / Cr Disc. Received ₦4k. Suspense closes cleanly to ₦0!',
      },
      {
        problem: 'How do corrections (a) and (b) above change Draft Net Profit of ₦250,000?',
        steps: [
          '(a) Increasing Purchases by +₦18,000 raises COGS → **DECREASES Net Profit by −₦18,000**.',
          '(b) Increasing Discount Received (Other Income) by +₦4,000 → **INCREASES Net Profit by +₦4,000**.',
          'Revised Net Profit = 250,000 − 18,000 + 4,000 = **₦236,000**.',
        ],
        answer: 'Revised Net Profit = **₦236,000**.',
      },
    ],
    keyPoints: [
      'Never cross out ink mistakes or erase ledger lines—pass formal General Journal corrections.',
      'Only errors that broke Trial Balance equality employ the temporary Suspense Account.',
      'Wrong-side single postings require `2×` the amount onto the right side to cancel and record properly.',
      'If Trial Balance Credits exceed Debits, Suspense opens on DEBIT; verify Suspense clears to ₦0 when all fixes post.',
      'Only errors touching Trading or P&L Nominal accounts revise reported Net Profit.',
    ],
    topicSummary: 'Systematic error correction applies three-step Journal diagnostics to fix COPCOR errors directly and clear temporary Suspense Accounts cleanly back to zero while adjusting Net Profit accurately.',
    practiceQuestions: [
      { question: 'When ONLY is a Suspense Account created in Book Keeping?', answer: 'Only temporarily when a Trial Balance’s Debit and Credit columns fail to agree while real discrepancies are investigated.', explanation: 'Balanced Trial Balances never open a Suspense Account.' },
      { question: 'Why does posting ₦7,500 Rent Expense on the Credit side instead of Debit require a ₦15,000 Journal Debit fix?', answer: 'The first ₦7,500 cancels the wrong Credit entry back to zero, and the second ₦7,500 records the true Debit expense.', explanation: '2× reversal swings from −7.5k to +7.5k.' },
      { question: 'Give the Journal correction: Bought office printer ₦120,000 by cheque, wrongly debited to Stationery Expense.', answer: 'DR Office Equipment ₦120,000 / CR Stationery Expense ₦120,000 (No Suspense — Error of Principle!).', explanation: 'Fixes Balance Sheet Asset and lifts Net Profit +₦120k.' },
      { question: 'If Sales Day Book was overcast by ₦9,000, give the Journal fix assuming all personal customer accounts were accurate.', answer: 'DR Sales Account ₦9,000 / CR Suspense Account ₦9,000.', explanation: 'Reduces inflated Sales Credit back to truth.' },
      { question: 'Does correcting an Error of Commission between two customer debtors change Net Profit?', answer: 'No—both Debtors sit strictly on the Balance Sheet, leaving Sales Revenue and Net Profit untouched.', explanation: 'Only Nominal P&L/Trading shifts change profit.' },
      { question: 'If TB Total Debits = ₦842,000 and Total Credits = ₦830,000, on which side and amount does Suspense open?', answer: 'CREDIT side of Suspense Account with ₦12,000.', explanation: 'Credits were ₦12,000 shorter than Debits.' },
    ],
  },
  {
    id: 'sss-book-keeping-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'Third Term',
    order: 21,
    title: 'Control Accounts Introduction',
    summary: 'Sales Ledger (Total Debtors) & Purchases Ledger (Total Creditors) Control Accounts: Pinpointing Ledger Errors Fast, Set-Offs (Contra) & Reconciling List Balances.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Picture a wholesaler managing **600 credit customers** and **250 suppliers**—if the Trial Balance goes off by ₦14,500, hunting line-by-line across 850 personal accounts would take weeks! Smart firms keep two master summary watchdogs right inside the General Ledger: the **Sales Ledger Control Account (Total Debtors)** and **Purchases Ledger Control Account (Total Creditors)**—pinpointing instantly WHICH ledger holds the mistake!',
    definitions: [
      { term: 'Control Account', meaning: 'Total summary account kept inside the General Ledger mirroring the combined balance of an entire subsidiary ledger (Debtors or Creditors) using total figures from Day Books and Cash Books.' },
      { term: 'Sales Ledger Control Account (SLCA)', meaning: 'Total Debtors summary account (normally **Debit balance**): debited with Credit Sales, bounced cheques, and interest; credited with customer Cash/Cheques, Returns Inwards, Discount Allowed, and Bad Debts.' },
      { term: 'Purchases Ledger Control Account (PLCA)', meaning: 'Total Creditors summary account (normally **Credit balance**): credited with Credit Purchases and interest; debited with Supplier Payments, Returns Outwards, Discount Received, and Contra Set-Offs.' },
      { term: 'Contra Settlement (Set-Off)', meaning: 'Mutual agreement cancelling overlapping debt when the SAME firm is BOTH our customer AND our supplier (using the **SMALLER** mutual debt: **DR PLCA / CR SLCA**!).' },
      { term: 'Minority Balance (Credit Debtor / Debit Creditor)', meaning: 'Small opposite closing balance—like a customer overpaying (Credit balance inside Sales Ledger) or overpaid supplier refund owed to us (Debit balance inside Purchases Ledger) carried down independently!' },
    ],
    formulas: [
      { label: 'Control Account Self-Check Law', expression: 'Closing Balance of SLCA (Total Debtors)  ===  Sum of All Individual Balances in Sales Ledger!', notes: 'Note: **Cash Sales**, **Cash Purchases**, and **Provision for Doubtful Debts** NEVER enter SLCA/PLCA!' },
      { label: 'Set-Off (Contra) Golden Rule', expression: 'DR Purchases Ledger Control (Reduces Creditor!)   /   CR Sales Ledger Control (Reduces Debtor!)  @ SMALLER Overlap!', notes: 'Wait: NEVER mix Cash Book “C” Contra with Control Account Set-Off—Control Set-Off cancels mutual customer/supplier debt!' },
    ],
    sections: [
      {
        heading: 'How Sales & Purchases Ledger Control Accounts Assemble Cleanly',
        paragraphs: [
          'Building Control Accounts requires zero rote memorization if you simply treat **SLCA** like one giant **Customer T-Account** and **PLCA** like one giant **Supplier T-Account**! For **SLCA (Asset — normally Dr)**: Debit things that **INCREASE** what customers owe us (`Opening Dr Balance + Credit Sales + Dishonoured Cheques + Interest Charged + Cash Refunds to overpaid customers`); Credit things that **DECREASE** what customers owe (`Payments Received + Discount Allowed + Returns Inwards + Bad Debts Written Off + Set-Offs`).',
          'For **PLCA (Liability — normally Cr)**: Credit things that **INCREASE** what we owe suppliers (`Opening Cr Balance + Credit Purchases + Dishonoured own cheques`); Debit things that **DECREASE** what we owe (`Cheques Paid + Discount Received + Returns Outwards + Set-Offs`)!',
        ],
      },
      {
        heading: 'Four Classic Control Account Traps (Items Excluded & Minority Balances)',
        paragraphs: [
          'Examiners test four sharp traps every year: **1. Exclude Cash Sales & Cash Purchases** (cash never passed through Debtors/Creditors ledgers!); **2. Exclude Provision for Doubtful Debts** (Provision sits in its own GL reserve—only actual **Bad Debts Written Off** enter SLCA Credit, NEVER Bad Debts Recovered unless restored first!); **3. Exclude Trade Discounts** (already netted off Day Book totals!); and **4. Carry Minority Balances Separately** (if some customers hold Credit balances of ₦4,000, enter `Cr b/d ₦4,000` separately instead of muddling net totals, leaving the main `Dr b/d` total crystal clear!).',
        ],
      },
    ],
    typesList: [
      { name: 'Sales Ledger Control (Debtors)', description: 'Monitors total receivable balances across all credit customers cleanly.', example: 'Spots omitted customer payment or Sales Day Book casting slip swiftly.' },
      { name: 'Purchases Ledger Control (Creditors)', description: 'Monitors total payable bills owed across all credit trade suppliers.', example: 'Reconciles Purchases Ledger monthly before running Trial Balance.' },
      { name: 'Set-Offs & Bad Debts', description: 'Contra Set-Off cuts both SLCA and PLCA equally; Bad Debts cut SLCA Credit (NOT PLCA!).', example: 'Musa owes us ₦50k & we owe Musa ₦35k → Set-off ₦35k (DR PLCA / CR SLCA).' },
    ],
    characteristics: [
      'Control Accounts pull strictly from **Day Book totals and Cash Book totals**, completely independent of individual ledger clerk postings.',
      'Agreement proves neither side made casting or omission slips inside that subsidiary ledger.',
      'Cash Sales, Cash Purchases, Trade Discounts, and Doubtful Debt Provision are STRICTLY EXCLUDED.',
      'Set-off ALWAYS debits PLCA and credits SLCA using the smaller mutually owed figure.',
    ],
    advantages: [
      'Localizes Trial Balance errors straight to Sales Ledger, Purchases Ledger, or General Ledger in minutes!',
      'Deters personal ledger clerks from secretly erasing a friend’s customer debt without detection.',
      'Supplies instant Total Debtors and Total Creditors figures for Balance Sheets without counting 600 accounts manually!',
    ],
    disadvantages: [
      'Cannot catch a Commission error inside the Sales Ledger (posting Ade’s receipt onto Adekunle’s page keeps total Debtors identical!).',
      'Failing to exclude Cash Sales ruins SLCA balance completely.',
      'Netting off minority Credit balances lazily hides minor customer overpayments owed back.',
    ],
    table: {
      title: 'Sales vs. Purchases Ledger Control Account Quick Placement',
      headers: ['Item', 'SLCA (Debtors)', 'PLCA (Creditors)'],
      rows: [
        ['Opening Balance (Normal)', 'DEBIT b/d', 'CREDIT b/d'],
        ['Credit Sales / Credit Purchases', 'DEBIT (+)', 'CREDIT (+)'],
        ['Cash / Cheques Paid or Received', 'CREDIT (−)', 'DEBIT (−)'],
        ['Discount Allowed / Discount Received', 'CREDIT (−)', 'DEBIT (−)'],
        ['Returns Inwards / Returns Outwards', 'CREDIT (−)', 'DEBIT (−)'],
        ['Bad Debts Written Off', 'CREDIT (−)', 'Excluded!'],
        ['Contra Set-Off (Customer = Supplier)', 'CREDIT (−)', 'DEBIT (−)'],
        ['Cash Sales / Cash Purchases / Doubtful Prov.', 'EXCLUDED!', 'EXCLUDED!'],
      ],
    },
    diagram: {
      title: 'Independent Double-Check Control Architecture',
      ascii:
        '  [Day Books & Cash Book Totals] ──▶ [SLCA Control A/c]  ===?===  [Sum of 600 Debtors!]\n' +
        '                                                                  (Must Match to ₦0!)',
      description: 'Parallel verification path confirming independent subsidiary ledger clerks match master Control totals cleanly.',
    },
    workedExamples: [
      {
        problem: 'Prepare the **Sales Ledger Control Account** for November from these figures (watch trap items!):\n• Nov 1 Debtors b/d ₦310,000\n• Credit Sales ₦950,000 · Cash Sales ₦400,000\n• Cheques received from debtors ₦780,000 · Dishonoured debtor cheque ₦35,000\n• Returns Inwards ₦42,000 · Discount Allowed ₦28,000 · Bad Debts Written Off ₦15,000\n• Provision for Doubtful Debts ₦20,000 · Contra Set-Off with Purchases Ledger ₦30,000.',
        steps: [
          'EXCLUDE Cash Sales (₦400,000) and Provision for Doubtful Debts (₦20,000) immediately!',
          'DEBIT side (Increases Debt): 310,000 (b/d) + 950,000 (Credit Sales) + 35,000 (Dishonoured cheque) = **₦1,295,000**.',
          'CREDIT side (Decreases Debt): 780,000 (Bank) + 42,000 (Returns In) + 28,000 (Disc. Allowed) + 15,000 (Bad Debts) + 30,000 (Contra Set-off) = **₦895,000**.',
          'Closing Nov 30 Balance c/d (Cr) = 1,295,000 − 895,000 = **₦400,000 DEBIT b/d** Dec 1!',
        ],
        answer: 'Closing SLCA (Total Debtors) = **₦400,000 DEBIT b/d** (excluding Cash Sales and Doubtful Debt Provision!).',
      },
      {
        problem: 'Apex Ltd is in both our Sales Ledger (owes us ₦45,000) and Purchases Ledger (we owe Apex ₦28,000). Show the Contra Set-Off Journal and effect on both Control Accounts.',
        steps: [
          'Use the SMALLER mutual balance (**₦28,000**) so neither side flips negative.',
          'Journal: **DR Purchases Ledger Control ₦28,000 / CR Sales Ledger Control ₦28,000** (Being mutual set-off with Apex Ltd).',
          'Result: We owe Apex ₦0; Apex now owes us net `45,000 − 28,000 = ₦17,000`.',
        ],
        answer: 'DR PLCA ₦28,000 / CR SLCA ₦28,000, leaving Apex owing net ₦17,000.',
      },
    ],
    keyPoints: [
      'Control Accounts summarize entire Debtors (SLCA) and Creditors (PLCA) ledgers right inside the General Ledger.',
      'SLCA behaves like a Giant Debtor (Debit normal balance); PLCA behaves like a Giant Creditor (Credit normal balance).',
      'Always EXCLUDE Cash Sales, Cash Purchases, Trade Discounts, and Provision for Doubtful Debts.',
      'Contra Set-Offs always DEBIT PLCA and CREDIT SLCA with the smaller overlapping balance.',
      'Control accounts localize posting/casting discrepancies fast—though they cannot detect wrong-customer Commission swaps.',
    ],
    topicSummary: 'Sales and Purchases Ledger Control Accounts cross-check subsidiary personal ledgers independently against Prime Book totals—accelerating error hunting, anti-fraud control, and fast monthly reporting.',
    practiceQuestions: [
      { question: 'State three major benefits of maintaining Sales and Purchases Ledger Control Accounts.', answer: 'Pinpoints ledger errors swiftly by section, provides instant Total Debtors/Creditors for Final Accounts, and deters unauthorized alterations inside personal ledgers.', explanation: 'Crucial internal accounting control.' },
      { question: 'List four common items strictly EXCLUDED from the Sales Ledger Control Account.', answer: 'Cash Sales, Provision for Doubtful Debts, Trade Discounts, and Cash Purchases.', explanation: 'Control Accounts track purely credit customer balances.' },
      { question: 'On which side of SLCA does a Dishonoured Customer Cheque appear, and why?', answer: 'DEBIT side—because the bounced cheque restores the customer’s unpaid debt back upward.', explanation: 'Reverses the previous Bank Credit entry.' },
      { question: 'Write the exact Double Entry for a ₦19,000 Contra Set-Off between SLCA and PLCA.', answer: 'DEBIT Purchases Ledger Control Account ₦19,000 / CREDIT Sales Ledger Control Account ₦19,000.', explanation: 'Cancels mutual debt equally on both sides.' },
      { question: 'Will SLCA alert you if a clerk accidentally posts Ada’s ₦20,000 cheque onto Amina’s account inside the Sales Ledger?', answer: 'No—an Error of Commission within the same Sales Ledger leaves total individual Debtors unchanged, matching SLCA.', explanation: 'Still catches omitted receipts or wrong Day Book totals.' },
      { question: 'Given PLCA Open Cr ₦120k, Credit Purchases ₦500k, Returns Out ₦25k, Bank Paid ₦380k, Disc. Received ₦15k. Find Closing PLCA.', answer: '₦200,000 Credit b/d ((120k + 500k) − (25k + 380k + 15k) = 620k − 420k).', explanation: 'Remaining balance owed to trade suppliers.' },
    ],
  },
  {
    id: 'sss-book-keeping-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'Third Term',
    order: 22,
    title: 'Non-Profit Clubs & Receipts/Payments',
    summary: 'Receipts & Payments vs Income & Expenditure Accounts, Accumulated Fund Calculation, Subscriptions Arrears/Advance, Bar Trading Profit & Surplus/Deficit.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Football clubs, Alumni Associations, Red Cross branches, and churches don’t chase commercial “Net Profit” or pay shareholder dividends—yet members still demand spotless stewardship! Learning why non-profit clubs pair a cash **Receipts & Payments Account** with an accruals-based **Income & Expenditure Account** (tracking **Subscriptions Arrears/Advance**, **Bar Profit**, and **Accumulated Fund** instead of Capital) keeps community funds completely transparent!',
    definitions: [
      { term: 'Receipts & Payments Account', meaning: 'Summarized cash book of a club listing ALL cash/bank receipts (Dr) and payments (Cr)—mixing capital items (new TV/equipment) AND revenue items across past, present, and future years!' },
      { term: 'Income & Expenditure Account', meaning: 'Non-profit equivalent of the Profit & Loss Account prepared strictly on the **Accruals basis**—recording ONLY current-year revenue incomes and revenue expenses to calculate **Surplus** or **Deficit**!' },
      { term: 'Accumulated Fund', meaning: 'Non-profit club equivalent of **Owner’s Capital** (`Opening Assets − Opening Liabilities`), rising with Annual **Surplus** and falling with **Deficit**.' },
      { term: 'Surplus vs. Deficit', meaning: 'Excess of annual Income over Expenditure (**Surplus**, never “Net Profit”!) or Expenditure over Income (**Deficit**, never “Net Loss”!).' },
      { term: 'Subscriptions in Arrears vs. in Advance', meaning: 'Members’ annual dues still owed at year-end (**Arrears** = Current Asset, + Income!) vs dues prepaid early for next year (**Advance** = Current Liability, − Income!).' },
    ],
    formulas: [
      { label: 'Subscriptions Account Formula (Most Tested Club Rule!)', expression: 'Current-Year Sub Income  =  Cash Received  −  Open Arrears  +  Close Arrears  +  Open Advance  −  Close Advance', notes: 'Or sketch the quick Subscriptions T-Account: Dr Open Arrears / Cr Open Advance / Cr Cash / Dr Close Advance / Cr Close Arrears!' },
      { label: 'Non-Profit Accumulated Fund Equation', expression: 'Opening Accumulated Fund  =  Opening Club Assets (Clubhouse, Cash, Sub Arrears)  −  Opening Club Liabilities (Sub Advance, Bills Owing)', notes: 'Add Annual Surplus (or subtract Deficit) on the Balance Sheet just like Sole Trader Capital!' },
    ],
    sections: [
      {
        heading: 'Receipts & Payments vs. Income & Expenditure: Four Critical Differences',
        paragraphs: [
          'Beginners constantly trip mixing these two club statements up: **1. Cash vs Accruals**—Receipts & Payments acts purely like a summarized Cash Book (including buying a ₦500,000 club freezer AND paying next year’s rent!), whereas Income & Expenditure follows **Accruals** cleanly for THIS year only; **2. Capital Items**—buying new gym equipment appears in Receipts & Payments Credit, NEVER in Income & Expenditure Expenses (only **Depreciation** enters Income & Expenditure!); **3. Non-Cash Items**—Depreciation and Subscriptions Written Off appear ONLY in Income & Expenditure; **4. Closing Verdict**—Receipts & Payments ends with Closing Cash/Bank Balance; Income & Expenditure ends with **Surplus** or **Deficit**!',
        ],
      },
      {
        heading: 'Calculating Bar/Canteen Profit & Subscriptions Adjustments Cleanly',
        paragraphs: [
          'Whenever a club runs a refreshment bar or tuck-shop, prepare a brief **Bar Trading Account** FIRST (`Bar Sales − [Open Bar Stock + Bar Purchases − Close Bar Stock + Bar Steward Wages] = Bar Profit`), then transfer ONLY that **Bar Profit** upward as ONE clean income line inside the **Income & Expenditure Account**!',
          'Similarly, treat **Life Membership Subscriptions** or **Donations** prudently: spread large life-membership lumps over agreed membership years (or follow exam rules for Entrance Fees: capitalize if told, credit Income if routine), and watch **Subscriptions in Arrears** carefully—never omit opening/closing arrears when building the Opening Statement of Affairs for **Accumulated Fund**!',
        ],
      },
    ],
    typesList: [
      { name: 'Receipts & Payments Summary', description: 'Raw cash-basis inflows & outflows including opening/closing bank and capital asset buys.', example: 'Includes cash spent buying new pool tables + next year’s Advance subs.' },
      { name: 'Income & Expenditure Statement', description: 'Accruals-basis revenue statement yielding Surplus or Deficit; excludes Capital Purchases!', example: 'Includes annual Depreciation & true current-year Subscriptions earned.' },
      { name: 'Bar / Tuck-Shop Trading Account', description: 'Separate mini-Trading statement calculating profit on member refreshments.', example: 'Net Bar Profit transfers as one line to Income & Expenditure.' },
    ],
    characteristics: [
      'Non-profit clubs ALWAYS say **Accumulated Fund** (never Capital) and **Surplus / Deficit** (never Net Profit / Loss).',
      'Subscriptions in Arrears sit on Current Assets; Subscriptions in Advance sit on Current Liabilities.',
      'Buying a new Clubhouse asset goes into Receipts & Payments Cr and Balance Sheet Fixed Assets—NEVER Income & Expenditure Expenses!',
      'Depreciation on club equipment appears ONLY in Income & Expenditure and Balance Sheet, NEVER in Receipts & Payments!',
    ],
    advantages: [
      'Accruals-based Income & Expenditure stops committees from boasting “surplus” purely from members paying 3 years’ dues upfront!',
      'Separating Bar Trading exposes pilferage inside club canteens swiftly.',
      'Clear Accumulated Fund tracking safeguards communal halls, trophies, and sports fields across rotating club presidents.',
    ],
    disadvantages: [
      'Relying solely on cash Receipts & Payments disguises unpaid electricity bills and crumbling club gear.',
      'Writing off stale uncollectable member subscription arrears years too late bloats Assets falsely.',
      'Confusing Capital Donations (earmarked building fund) with recurring membership income sparks bad spending budgets.',
    ],
    table: {
      title: 'Receipts & Payments vs. Income & Expenditure Account Comparison',
      headers: ['Dimension', 'Receipts & Payments Account', 'Income & Expenditure Account'],
      rows: [
        ['Accounting Basis', 'Pure Cash Basis (like summarized Cash Book)', 'Accruals Basis (current-year revenue only)'],
        ['Capital vs Revenue', 'Includes BOTH Capital & Revenue cash flows', 'Revenue items ONLY (Capital buys go Balance Sheet!)'],
        ['Non-Cash Items', 'Excludes Depreciation & Arrears adjustments', 'INCLUDES Depreciation, Accruals & Bad Sub write-offs'],
        ['Opening / Closing Line', 'Starts Cash/Bank b/d → Ends Cash/Bank c/d', 'No Cash b/d → Ends with **Surplus** or **Deficit**!'],
      ],
    },
    diagram: {
      title: 'Non-Profit Club Accounting Bridge',
      ascii:
        '  [Receipts & Payments (All Cash)] ──(Strip Capital Buys & Adjust Arrears/Advance!)──▶\n' +
        '  [Bar Trading Profit] + [Adjusted Subs] − [Revenue Expenses & Depr.] = SURPLUS / DEFICIT!\n' +
        '                                                                            │\n' +
        '                BALANCE SHEET: Opening Accumulated Fund + Surplus ──────────┘',
      description: 'Conversion path transforming cash-based club receipts into accruals-based Surplus and Balance Sheet Accumulated Fund.',
    },
    workedExamples: [
      {
        problem: 'Lagos Youth Sports Club collected **₦420,000** cash subscriptions during 2025. On Jan 1: Subscriptions in Arrears = **₦30,000**, Subscriptions in Advance = **₦20,000**. On Dec 31: Subscriptions in Arrears = **₦45,000**, Subscriptions in Advance = **₦35,000**. Compute true 2025 Subscription Income for Income & Expenditure!',
        steps: [
          'Cash Received = 420,000.',
          'Subtract Opening Arrears (belonged to 2024): − 30,000 → 390,000.',
          'Add Closing Arrears (earned in 2025): + 45,000 → 435,000.',
          'Add Opening Advance (prepaid for 2025 last year!): + 20,000 → 455,000.',
          'Subtract Closing Advance (prepaid for 2026): − 35,000 → **₦420,000**! (Check T-Account: Dr Open Arr 30k + Dr Close Adv 35k + Dr I&E X = Cr Open Adv 20k + Cr Bank 420k + Cr Close Arr 45k = 485k → X = 485k − 65k = **₦420,000 ✓!**)',
        ],
        answer: '2025 Subscription Income = **₦420,000**; Dec 31 Balance Sheet shows Arrears **₦45,000** (Current Asset) and Advance **₦35,000** (Current Liability).',
      },
      {
        problem: 'On Jan 1, Victory Tennis Club held: Clubhouse ₦3,000,000, Equipment ₦500,000, Bank ₦120,000, Subs in Arrears ₦30,000, Unpaid Light Bill ₦15,000, and Subs in Advance ₦20,000. Calculate Opening Accumulated Fund.',
        steps: [
          'Opening Assets = 3,000,000 + 500,000 + 120,000 + 30,000 = ₦3,650,000.',
          'Opening Liabilities = 15,000 + 20,000 = ₦35,000.',
          'Opening Accumulated Fund = 3,650,000 − 35,000 = **₦3,615,000**.',
        ],
        answer: 'Opening Accumulated Fund = **₦3,615,000**.',
      },
    ],
    keyPoints: [
      'Non-profit entities replace Capital with Accumulated Fund and Net Profit/Loss with Surplus/Deficit.',
      'Receipts & Payments records ALL cash inflows/outflows; Income & Expenditure follows Accruals strictly for current-year revenue.',
      'Never expense new club equipment in Income & Expenditure—report only annual Depreciation.',
      'Subscriptions in Arrears = Current Asset; Subscriptions in Advance = Current Liability.',
      'Prepare Bar/Restaurant Trading separately first and transfer net Bar Profit cleanly into Income & Expenditure.',
    ],
    topicSummary: 'Non-profit club accounting separates cash-based Receipts & Payments from accruals-based Income & Expenditure—adjusting Subscriptions for Arrears and Advance, isolating Bar Profit, and updating Accumulated Fund transparently.',
    practiceQuestions: [
      { question: 'Give three sharp differences between a Receipts & Payments Account and an Income & Expenditure Account.', answer: 'R&P uses Cash Basis, mixes Capital + Revenue, and excludes Depreciation; I&E uses Accruals Basis, includes Revenue + Depreciation only, and yields Surplus/Deficit.', explanation: 'R&P mirrors Cash Book; I&E mirrors P&L.' },
      { question: 'What non-profit terms replace “Owner’s Capital” and “Net Profit”?', answer: 'Accumulated Fund replaces Capital; Surplus (or Deficit) replaces Net Profit (or Net Loss).', explanation: 'Clubs distribute no owner profits.' },
      { question: 'Classify Subscriptions in Arrears and Subscriptions in Advance on a club Balance Sheet.', answer: 'Subscriptions in Arrears = Current Asset; Subscriptions in Advance = Current Liability.', explanation: 'Dues owed to club = Asset; dues prepaid early = Liability.' },
      { question: 'Why is buying a new ₦200,000 tennis table shown in Receipts & Payments Credit yet OMITTED from Income & Expenditure expenses?', answer: 'It is Capital Expenditure creating a long-life Fixed Asset on the Balance Sheet—only its annual Depreciation enters Income & Expenditure.', explanation: 'Protects current-year Surplus accuracy.' },
      { question: 'Calculate current-year Subs Income if Cash Received = ₦180k, Open Arrears = ₦12k, Close Arrears = ₦18k, Open Advance = ₦10k, Close Advance = ₦15k.', answer: '₦181,000 (180 − 12 + 18 + 10 − 15).', explanation: 'Matches dues earned strictly within this calendar year.' },
      { question: 'Find Bar Profit if Bar Sales = ₦250k, Open Bar Stock = ₦30k, Bar Purchases = ₦140k, Close Bar Stock = ₦40k, Bar Steward Wages = ₦25k.', answer: '₦95,000 (COGS = 30 + 140 − 40 = 130k; plus Wages 25k = 155k; 250k − 155k = 95k).', explanation: 'Transfers to Income & Expenditure Income.' },
    ],
  },
  {
    id: 'sss-book-keeping-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'Third Term',
    order: 23,
    title: 'Payroll & Simple Payslip Entries',
    summary: 'Gross Pay vs Net Pay, Time-Rate & Piece-Rate Wages, Statutory Nigerian Deductions (PAYE Tax, Pension 8%/10%, NHF), Preparing Clean Payslips & Double-Entry Payroll Posting.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every month-end, payroll stands among the largest cash checks leaving any Nigerian business! Workers look eagerly at their **Net Take-Home Pay**, yet total employer labour cost goes higher because of **PAYE income tax**, **Contributory Pension (Employee 8% + Employer 10%)**, and **National Housing Fund (NHF)**! Mastering clean **Payslips**, **Payroll Schedules**, and **Double-Entry Payroll Liability Postings** ensures staff stay happy and statutory deductions never trigger heavy government penalties.',
    definitions: [
      { term: 'Gross Pay (Gross Earnings)', meaning: 'Total employee compensation BEFORE any statutory or voluntary deductions—combining **Basic Salary + Housing/Transport Allowances + Overtime + Bonuses**.' },
      { term: 'Statutory Deductions', meaning: 'Mandatory legal withholdings deducted by the employer for remittance to authorities—**PAYE Income Tax**, **Employee Pension (8%)**, and **NHF (2.5% of basic where applicable)**.' },
      { term: 'Net Pay (Take-Home Pay)', meaning: 'Actual spendable amount transferred into the worker’s bank account: `Gross Pay − Total Deductions (Statutory + Voluntary)`.' },
      { term: 'Time-Rate vs. Piece-Rate Wages', meaning: 'Time-Rate pays fixed cash per hour/day/month worked (`Hours × Hourly Rate + Overtime`); Piece-Rate pays per completed valid unit output (`Good Units × Rate per Unit`).' },
      { term: 'Employer’s Pension Contribution (10%)', meaning: 'Additional statutory pension contribution paid ON TOP of Gross Pay by the employer (under Nigeria’s Pension Reform Act: Employer min 10% + Employee min 8% = 18%!).' },
    ],
    formulas: [
      { label: 'Core Payslip Arithmetic', expression: 'Gross Pay (Basic + Allowances + Overtime)  −  [PAYE + 8% Employee Pension + NHF + Union/Loan]  =  NET PAY!', notes: 'Wait: Employer’s extra **10% Pension** is NOT subtracted from the worker’s salary—it is an EXTRA P&L Expense added for the employer!' },
      { label: 'True Total Employer Labour Cost', expression: 'Total Wages Expense (P&L)  =  Gross Pay  +  Employer’s 10% Pension Contribution (plus NSITF/ITF where applicable)!', notes: 'Always check BOTH components: Net Pay goes to Staff; PAYE & Total 18% Pension sit as Current Liabilities until remitted!' },
    ],
    sections: [
      {
        heading: 'Computing Gross Pay, Overtime, Statutory Deductions & Clean Payslips',
        paragraphs: [
          'Suppose a factory technician works **40 normal hours @ ₦1,500/hr** plus **8 overtime hours @ time-and-a-half (`1.5 × ₦1,500 = ₦2,250/hr`)**, plus **₦12,000 Transport Allowance**: Normal Pay = ₦60,000 + Overtime = ₦18,000 + Allowance = ₦12,000 → **Gross Pay = ₦90,000**! Next, deduct **Statutory & Voluntary items**: e.g., **Employee Pension (8% of Gross Pensionable Basic/Housing/Transport = ₦7,200)**, **PAYE Tax (say ₦6,800)**, and **Staff Cooperative Repayment (₦5,000)** = **Total Deductions ₦19,000** → **Net Take-Home Pay = ₦71,000**!',
          'Giving every employee an itemized **Payslip** builds deep workplace trust—exposing errors right away before payday tensions escalate.',
        ],
      },
      {
        heading: 'Double-Entry Book Keeping for Payroll & Unremitted Deductions',
        paragraphs: [
          'Beginners often mistakenly Debit Wages Expense purely with **Net Pay (₦71,000)**—wrong!! Think clearly: the firm incurred the full **₦90,000 Gross Pay** PLUS the **₦9,000 Employer 10% Pension** (**Total P&L Payroll Cost = ₦99,000**!). Why? Because PAYE (₦6,800), Employee+Employer Pension (`7,200 + 9,000 = ₦16,200`), and Co-op (₦5,000) do NOT belong to the company—they are short-term **Current Liabilities** held safely ONLY until wired to the State IRS, PFA (Pension Fund Administrator), and Cooperative!',
          'Therefore: **1. DR Wages & Salaries ₦90,000** / **CR Net Wages Payable (or Bank) ₦71,000**, **CR PAYE Payable ₦6,800**, **CR Pension Payable ₦7,200**, **CR Co-op Payable ₦5,000**; **2. DR Employer Pension Expense ₦9,000 / CR Pension Payable ₦9,000**; **3. When cheques remit to FIRS/State IRS/PFA later**: DR Liability Payables / CR Bank!',
        ],
      },
    ],
    typesList: [
      { name: 'Time-Rate & Overtime Pay', description: 'Steady predictable hours + premium overtime multipliers (1.5× weekday, 2× Sunday/holiday).', example: 'Office clerks, security guards, teachers, receptionists.' },
      { name: 'Piece-Rate Output Pay', description: 'Ties earnings directly to good verified units produced—motivates high individual speed.', example: 'Garment tailors paid ₦800 per finished shirt passing quality check.' },
      { name: 'Statutory vs Voluntary Deductions', description: 'Mandatory law (PAYE, 8% Pension, NHF) vs worker-signed optional (Co-op savings, loan payback, union dues).', example: 'Never deduct voluntary club dues without written worker authorization!' },
    ],
    characteristics: [
      'Gross Pay = Total earned before deductions; Net Pay = Actual bank transfer to employee.',
      'Under Nigeria’s Pension Reform Act (PRA 2014), minimum contributions stand at **10% Employer + 8% Employee** (= 18% total into worker’s RSA!).',
      'Employer’s 10% Pension adds to company P&L expense—NEVER subtract it from worker take-home pay!',
      'Unremitted PAYE tax and Pension deductions held at Dec 31 sit strictly under **Current Liabilities**.',
    ],
    advantages: [
      'Itemized payslips satisfy employees cleanly and resolve tax/pension disputes fast.',
      'Recording full Gross Pay + Employer Pension exposes true total staffing cost cleanly in P&L.',
      'Tracking statutory Payables avoids stiff FIRS/PENCOM late-remittance fines.',
    ],
    disadvantages: [
      'Recording only Net Pay as Wages Expense understates true business payroll cost falsely.',
      'Holding back deducted employee Pension/PAYE cash without remitting to PFAs violates Nigerian law severely!',
      'Pure Piece-Rate rushing without quality inspectors produces sloppy defective garments.',
    ],
    table: {
      title: 'Sample Monthly Employee Payslip & Employer Cost Summary',
      headers: ['Section', 'Line Item', 'Amount (₦)'],
      rows: [
        ['EARNINGS', 'Basic Salary + Housing + Transport', '120,000'],
        ['EARNINGS', 'Overtime Pay (6 hrs @ ₦1,500)', '9,000'],
        ['GROSS PAY', 'Total Gross Earnings', '129,000'],
        ['DEDUCTIONS', 'PAYE Income Tax (Statutory)', '(8,500)'],
        ['DEDUCTIONS', 'Employee Pension @ 8% (of ₦120k)', '(9,600)'],
        ['DEDUCTIONS', 'Staff Co-op Savings (Voluntary)', '(5,000)'],
        ['NET PAY', 'Take-Home Transfer to Worker Bank', '105,900'],
        ['EMPLOYER EXTRA', 'Employer Pension @ 10% (of ₦120k → P&L Cost = ₦141,000!)', '12,000'],
      ],
    },
    diagram: {
      title: 'Where Every Naira of Total Payroll Cost Travels',
      ascii:
        '  TOTAL EMPLOYER COST (₦141,000 P&L Expense!) = Gross ₦129k + Employer 10% Pension ₦12k\n' +
        '    ├── ₦105,900 ──▶ Employee Bank Account (NET TAKE-HOME PAY)\n' +
        '    ├── ₦  8,500 ──▶ State IRS (PAYE Tax Liability)\n' +
        '    ├── ₦ 21,600 ──▶ Pension Fund Admin (8% Emp ₦9.6k + 10% Empr ₦12k!)\n' +
        '    └── ₦  5,000 ──▶ Staff Cooperative Society',
      description: 'Clean disbursement map showing how Gross Pay plus Employer Pension split into Net Pay and third-party remittance liabilities.',
    },
    workedExamples: [
      {
        problem: 'Bisi earns Basic + Housing + Transport = **₦150,000** monthly, plus **₦10,000** Meal Bonus (Gross = ₦160,000). Deductions: **Employee Pension 8% of ₦150,000**, **PAYE Tax ₦11,500**, and **NHF ₦2,500**. Employer also contributes **10% Pension on ₦150,000**. Compute: (a) Net Pay, (b) Total Pension remitted to Bisi’s PFA, and (c) Total Payroll Cost charged to P&L!',
        steps: [
          'Employee Pension = 8% × 150,000 = ₦12,000.',
          'Total Deductions = 12,000 + 11,500 + 2,500 = ₦26,000.',
          '(a) Net Pay = 160,000 − 26,000 = **₦134,000**.',
          '(b) Employer 10% Pension = 10% × 150,000 = ₦15,000  ⇒  Total PFA Remittance = 12,000 + 15,000 = **₦27,000**.',
          '(c) Total P&L Payroll Expense = Gross 160,000 + Employer Pension 15,000 = **₦175,000**!',
        ],
        answer: '(a) Net Pay = **₦134,000**; (b) Total PFA Pension = **₦27,000**; (c) Total P&L Cost = **₦175,000**.',
      },
      {
        problem: 'A tailor on Piece-Rate earns **₦700** per approved uniform shirt. During one week he stitches **45 shirts**, of which **3 fail quality inspection**. Compute his Gross Piece-Rate pay.',
        steps: [
          'Good units passed = 45 − 3 = 42 approved shirts.',
          'Gross Pay = 42 × ₦700 = **₦29,400**.',
        ],
        answer: 'Gross Pay = **₦29,400** (pay applies strictly to approved quality units).',
      },
    ],
    keyPoints: [
      'Gross Pay = Basic + Allowances + Overtime + Bonus; Net Pay = Gross Pay minus Statutory & Voluntary Deductions.',
      'Statutory Nigerian deductions include PAYE Income Tax, 8% Employee Pension, and NHF (where applicable).',
      'Employer’s 10% Pension adds ON TOP of Gross Pay to calculate true P&L Staffing Expense.',
      'Record FULL Gross Pay (not just Net Pay!) in Wages Expense; treat deducted PAYE/Pension as Current Liabilities until remitted.',
      'Itemized payslips build trust and simplify annual tax/pension audits.',
    ],
    topicSummary: 'Payroll accounting converts time-rate and piece-rate earnings accurately into transparent employee payslips—distinguishing Gross from Net Pay, tracking PAYE and 8%/10% Pension remittances, and capturing true total labour cost in Final Accounts.',
    practiceQuestions: [
      { question: 'Differentiate cleanly between Gross Pay and Net Pay.', answer: 'Gross Pay is total compensation earned before any withholdings; Net Pay is take-home pay left after subtracting statutory and voluntary deductions.', explanation: 'Net Pay ≤ Gross Pay always.' },
      { question: 'Under Nigeria’s Pension Reform Act (PRA 2014), state the standard minimum Employer and Employee pension percentages.', answer: 'Minimum 10% Employer contribution plus minimum 8% Employee contribution (18% total).', explanation: 'Remitted directly into the worker’s Retirement Savings Account (RSA).' },
      { question: 'Why is the Employer’s 10% Pension NOT subtracted on the employee’s Net Pay deduction column?', answer: 'Because the employer pays that 10% separately ON TOP of the worker’s salary as an additional employer expense.', explanation: 'Only the worker’s 8% share comes out of Gross Pay.' },
      { question: 'Distinguish between Time-Rate and Piece-Rate wage systems with one job suited to each.', answer: 'Time-Rate pays fixed rates per hour/month (e.g., receptionist, security guard); Piece-Rate pays per completed approved unit (e.g., garment seamstress, block moulder).', explanation: 'Piece-rate drives speed; time-rate protects quality/presence.' },
      { question: 'On Dec 31, ₦38,000 of deducted PAYE tax hasn’t been wired to State IRS yet. Where does it appear in Final Accounts?', answer: 'Under Current Liabilities on the Balance Sheet (already included inside P&L Gross Wages Expense!).', explanation: 'Money owed externally to government.' },
      { question: 'Compute Net Pay for an employee earning ₦100,000 Gross with PAYE ₦6,000, Employee Pension ₦8,000, and Union Dues ₦1,500.', answer: '₦84,500 (100,000 − 15,500).', explanation: 'Subtract all valid deductions from Gross.' },
    ],
  },
  {
    id: 'sss-book-keeping-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-book-keeping',
    term: 'Third Term',
    order: 24,
    title: 'Filing Records & Fraud Prevention',
    summary: 'Filing & Retention of Source Documents (Alphabetical, Chronological, Numerical, Cloud Backups), Internal Controls (Segregation of Duties, Vouching, Spot Audits) & Deterring Cash/Stock Fraud.',
    readMinutes: 15,
    notes: [],
    introduction:
      'All the double-entry mastery in the world collapses if fire ruins loose shoebox receipts—or if ONE unchecked clerk simultaneously writes cheques, signs approvals, AND reconciles bank statements! Clean **Filing Systems** preserve verifiable financial history safely for statutory **6+ year audits**, while smart **Internal Controls** lock out cash skimming, phantom “ghost workers,” and inventory pilferage!',
    definitions: [
      { term: 'Filing (Financial Record Keeping)', meaning: 'Systematic classification, indexing, safe physical/digital storage, and timely retrieval of source documents, vouchers, ledgers, and tax filings.' },
      { term: 'Statutory Retention Period', meaning: 'Legal minimum duration (commonly **6 years+** under Nigerian tax & company rules) businesses must preserve invoices, ledgers, bank statements, and payroll records for FIRS inspection.' },
      { term: 'Segregation of Duties (Internal Control)', meaning: 'Dividing sensitive tasks across separate people—so whoever **handles cash/stock** NEVER controls the **ledger records** or **bank reconciliation**, requiring collusion to hide fraud!' },
      { term: 'Pre-Numbered Sequential Forms', meaning: 'Printing continuous serial numbers (`0001, 0002, 0003…`) on invoices, receipts, and vouchers so tearing out a secret page to pocket cash leaves an unmistakable missing number!' },
      { term: 'Ghost Workers & Teeming and Lading', meaning: 'Two classic frauds: Ghost Workers adds fake/departed names onto payroll to steal salaries; **Teeming and Lading** covers stolen Customer A cash using Customer B’s later payment endlessly until caught!' },
    ],
    formulas: [
      { label: 'Golden Segregation Triad (NEVER Give One Person All 3!)', expression: '1. Authorization (Approve!)   ≠   2. Custody (Hold Cash / Stock!)   ≠   3. Record-Keeping / Reconciliation!', notes: 'Splitting these three duties stops 90% of single-employee embezzlement effortlessly!' },
      { label: 'Dual-Backup Filing Rule (3-2-1 Safety)', expression: 'Physical Fireproof Box Files (Alphabetical / Chronological / Numerical)  +  Password-Locked Encrypted Cloud Scans!', notes: 'Paper fades or burns in market fires; encrypted cloud + offline backup survives floods and theft!' },
    ],
    sections: [
      {
        heading: 'Designing Clean Physical & Digital Filing Systems for Audits',
        paragraphs: [
          'Every well-run accounts office groups papers logically rather than stuffing shoeboxes! Common indexing styles blend **Numerical Filing** (sequential pre-numbered Invoices `INV-001…` and Payment Vouchers `PV-001…` catching gaps swiftly), **Alphabetical Filing** (Customer/Supplier folders sorted A–Z), **Chronological Filing** (monthly Bank Statements & Receipts by date), and **Digital Cloud PDF Scanning** (protecting faded thermal POS slips before ink disappears completely within three months!).',
          'Label lever-arch spines cleanly (*“2025 Purchases Invoices — Jul–Dec”*), store active boxes off damp floors inside lockable steel cabinets, and shred obsolete expired records cleanly rather than dumping sensitive customer bank details on open streets!',
        ],
      },
      {
        heading: 'Preventing Teeming & Lading, Ghost Workers & Inventory Shrinkage',
        paragraphs: [
          'Fraud flourishes wherever careless owners trust one “loyal” clerk blindly with everything! Consider **Teeming and Lading**: a clerk pockets Customer A’s ₦100,000 cash receipt today, stalls posting Customer A’s account until Customer B pays ₦100,000 next Tuesday, and uses B’s money to credit A—masking stolen cash indefinitely! **Prevention?** Split mail/transfer opening from Sales Ledger posting, **bank ALL daily cash intact daily without dipping**, send independent **Monthly Statements of Account** direct to customers, and mandate annual **staff leave rotation**!',
          'Similarly, stop **Ghost Workers** via physical biometric/headcount payroll verification, stop **Cash Skimming** with dual-signature cheque mandates and customer visible till displays, and stop **Store Shrinkage** using Surprise Spot Counts against independent Control Accounts!',
        ],
      },
    ],
    typesList: [
      { name: 'Physical Lever-Arch & Cabinet Filing', description: 'Sequential numerical vouchers, A–Z vendor folders, monthly bank files locked safely away from humidity.', example: 'Pre-numbered green/yellow payment voucher binders per quarter.' },
      { name: 'Digital Cloud & Scan Backups', description: 'Scanning heat-fading POS receipts into indexed dated PDFs with multi-factor password protection.', example: 'Backing up accounting software nightly to external SSD + cloud drive.' },
      { name: 'Preventive Internal Controls', description: 'Segregation of duties, dual bank signatures, daily intact banking, pre-numbered receipts, mandatory leave rotation.', example: 'Warehouse keeper NEVER approves stock write-offs!' },
    ],
    characteristics: [
      'Thermal POS supermarket/fuel receipts fade blank within months—photocopy or scan immediately before filing!',
      'NEVER pay business expenses directly out of incoming customer cash sales (**bank receipts intact** + use Imprest Petty Cash!).',
      'Mandatory continuous 2-week staff vacation exposes hidden Teeming & Lading chains automatically.',
      'Cancelled voided receipts must stay stapled inside the receipt book (“VOID”)—never ripped out!',
    ],
    advantages: [
      'Retrieves any disputed invoice, warranty, or tax deduction within sixty seconds cleanly.',
      'Segregation of duties and dual bank sign-off block lone-actor cash theft systematically.',
      'Protects businesses against crushing FIRS tax penalties for missing records.',
    ],
    disadvantages: [
      'Relying solely on unbacked laptops invites ransomware or hard-drive crash loss of entire ledgers.',
      'Leaving one lone accountant holding custody, posting, and bank reconciliation enables silent multi-year fraud.',
      'Piling unindexed papers in damp corners breeds termite/mould destruction.',
    ],
    table: {
      title: 'Common Accounting Frauds & Targeted Internal Controls',
      headers: ['Fraud Scheme', 'How Thieves Pull It Off', 'Targeted Preventive Control'],
      rows: [
        ['Teeming & Lading', 'Pockets Debtor A cash; later covers A with Debtor B’s payment', 'Segregate cashier vs ledger clerk; mail independent monthly Statements; mandatory leave'],
        ['Ghost Workers', 'Pads payroll with fake or resigned employee names', 'Periodic physical/biometric headcount; separate HR hiring from Payroll prep'],
        ['Fake Vendor / Duplicate Bills', 'Resubmits old invoice twice or pays shell supplier', 'Stamp paid bills “PAID + Cheque #”; check Waybill & PO before signing cheque!'],
        ['Receipt Skimming', 'Rips out unnumbered receipt copy and pockets customer cash', 'Pre-numbered books; keep voided copies stapled; visible sign “Insist on Printed Receipt”'],
      ],
    },
    diagram: {
      title: 'Three-Way Segregation Wall Protecting Enterprise Cash',
      ascii:
        '  [PERSON A: Approves Purchase / Signs Cheque]\n' +
        '           ≠ (NEVER Same Person!)\n' +
        '  [PERSON B: Holds Cash / Banks Receipts Intact]\n' +
        '           ≠ (NEVER Same Person!)\n' +
        '  [PERSON C: Posts Ledgers & Reconciles Bank Statement Monthly!]',
      description: 'Three-wall separation guaranteeing no individual employee can both steal cash AND disguise the theft on ledgers.',
    },
    workedExamples: [
      {
        problem: 'In a thriving bakery, Manager Ade collects daily customer transfers and cash, updates the Customer Ledger himself, issues manual unnumbered slips, and reconciles the Bank Statement alone—and complains profits feel suspiciously thin! Spot THREE control weaknesses and fix each cleanly.',
        steps: [
          'Weakness 1 (Zero Segregation): One person collects cash, posts Debtors Ledger, AND reconciles Bank—easy cover for Teeming & Lading or cash skimming.',
          'Weakness 2 (Unnumbered Slips): Unnumbered slips vanish cleanly without trace.',
          'Fix: Introduce pre-numbered receipt books/POS receipts; require **daily intact banking** of all receipts; separate Customer Ledger posting & Monthly Bank Reconciliation cleanly to an owner/independent clerk; and mail direct Statements to big credit buyers!',
        ],
        answer: 'Fix zero segregation, unnumbered receipts, and self-reconciliation using pre-numbered slips, intact daily banking, independent ledger/BRS checks, and periodic surprise counts.',
      },
      {
        problem: 'Why should thermal paper receipts (e.g., POS bank slips or fuel station printouts) NEVER simply be dropped into a file folder without scanning or copying?',
        steps: [
          'Thermal paper dye fades into blank white paper within 2–6 months inside warm humid offices!',
          'During a 3-year FIRS tax audit, blank faded paper strips are rejected as unsupported claims.',
        ],
        answer: 'Scan or photocopy thermal slips promptly before heat/humidity erases them, preserving clear audit-ready tax proof for 6+ years.',
      },
    ],
    keyPoints: [
      'Combine Numerical, Alphabetical, Chronological, and Digital Cloud filing to preserve audit trails safely for 6+ years.',
      'Scan thermal POS receipts immediately before ink fades blank; staple cancelled “VOID” receipts safely in sequence.',
      'Segregate Authorization, Physical Custody, and Record-Keeping/Bank Reconciliation strictly across separate staff.',
      'Bank cash receipts intact daily, pay expenses via Imprest Petty Cash or cheques, and stamp paid bills “PAID” to stop duplicate fraud.',
      'Pre-numbered forms, monthly independent customer Statements, and mandatory annual leave expose Teeming & Lading fast.',
    ],
    topicSummary: 'Disciplined filing systems preserve verifiable business history safely for audits, while robust internal controls—segregation of duties, pre-numbered vouchers, daily intact banking, and spot counts—stop payroll, cash, and stock fraud.',
    practiceQuestions: [
      { question: 'Define Segregation of Duties and name the three tasks that must sit with separate people.', answer: 'Dividing financial duties so no single person commits and hides fraud; separate Authorization, Custody of cash/stock, and Record-keeping/Reconciliation.', explanation: 'Core anti-embezzlement shield.' },
      { question: 'Explain how a “Teeming and Lading” cash fraud works and give two ways to stop it.', answer: 'Stealing Customer A’s cash receipt and disguising it using Customer B’s later payment cyclically; stopped by separating cashier from ledger posting, mailing independent monthly Statements, and enforcing staff annual leave.', explanation: 'Independent statements expose uncredited balances fast.' },
      { question: 'Why are Source Documents printed with pre-numbered continuous serial numbers?', answer: 'So any missing, torn-out, or secretly destroyed receipt/voucher number triggers an instant audit red flag.', explanation: 'Keep voided slips attached cleanly.' },
      { question: 'State why businesses should scan heat-printed thermal POS/fuel receipts right away.', answer: 'Thermal paper fades blank within months, ruining verifiable tax-audit proof well before the 6+ year statutory retention period ends.', explanation: 'Digital PDF copies stay crisp permanently.' },
      { question: 'What simple stamp prevents dishonest clerks from paying the exact same supplier invoice twice?', answer: 'Perforating or stamping the verified original invoice prominently with “PAID — Cheque/Ref # & Date” immediately upon payment.', explanation: 'Stops duplicate voucher fraud cleanly.' },
      { question: 'How does an enterprise prevent “Ghost Workers” on its monthly payroll?', answer: 'Separate HR hiring authority from Payroll preparation and conduct periodic physical headcount or biometric verification at salary distribution.', explanation: 'Removes phantom non-existent salary names.' },
    ],
  },
];
