import type { ExtraSubjectTopic } from '../../types';

export const STORE_MGMT_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-store-mgmt-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'Second Term',
    order: 9,
    title: 'Stock Valuation (FIFO & LIFO)',
    summary: 'Pricing Material Issues & Closing Stock Under Rising Prices: Physical Flow vs Cost Flow, Detailed FIFO & LIFO Store Ledger Worked Schedules & Margin/Tax Effects.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Imagine buying 100 tins of cooking oil on Monday at **₦5,000** each, then buying another 100 identical tins on Friday after inflation hits **₦6,000** each! When Production draws 120 tins next week, what exact Naira cost should Accounts charge to this month’s cost—and what value sits on Dec 31’s Closing Stock? **FIFO (First-In, First-Out)** and **LIFO (Last-In, First-Out)** answer that crucial Store Valuation riddle cleanly!',
    definitions: [
      { term: 'Stock Valuation', meaning: 'Assigning accurate Naira monetary costs to both raw materials/goods **issued out** (COGS) and remaining **Closing Stock** when identical batches arrived at different purchase prices.' },
      { term: 'FIFO (First-In, First-Out)', meaning: 'Costing assumption issuing oldest stored purchase prices FIRST—leaving **newest current-market prices inside Closing Stock**!' },
      { term: 'LIFO (Last-In, First-Out)', meaning: 'Costing assumption charging **newest most recent purchase prices FIRST** to Production/COGS—leaving oldest historical prices inside Closing Stock!' },
      { term: 'Inflationary Price Bias', meaning: 'When prices rise steadily, **FIFO** yields higher Closing Stock, lower COGS, and **higher Reported Profit**; **LIFO** yields higher COGS, lower Reported Profit, and **outdated low Closing Stock**!' },
      { term: 'IFRS / IAS 2 Compliance Rule', meaning: 'International accounting standard (adopted across Nigeria!) permitting **FIFO and Weighted Average** while **PROHIBITING LIFO** for published company financial statements!' },
    ],
    formulas: [
      { label: 'Universal Conservation Law of Stock Valuation', expression: 'Opening Stock (₦)  +  Purchases (₦)   ===   Total Cost of Issues / COGS (₦)  +  Closing Stock Valuation (₦)!', notes: 'Wait: NO MATTER whether you use FIFO, LIFO, or Weighted Average, `Issues + Closing Stock` MUST ALWAYS equal `Total Available Cost`!' },
      { label: 'Rising-Price Profit Comparison', expression: 'During Inflation (Prices ↑):   FIFO Closing Stock > LIFO Closing Stock   ⇒   FIFO Net Profit > LIFO Net Profit!', notes: 'Remember **FIFO = Fresh Inventory on Balance Sheet** (newest prices stay left on shelf!)' },
    ],
    sections: [
      {
        heading: 'Tracking Layer-by-Layer Store Ledger Columns Under FIFO vs. LIFO',
        paragraphs: [
          'Always separate **Physical Rotation** from **Accounting Valuation**! Even a bakery rotating physical milk tins **FIFO** (so old milk never expires!) can theoretically price paper ledgers on FIFO or Weighted Average. Inside a **FIFO Store Ledger Card**, stack active price layers top-to-bottom (`100 @ ₦5,000`, then `100 @ ₦6,000`): the instant an issue of **120 units** occurs, draw the entire older top layer (**100 @ ₦5,000 = ₦500k**) FIRST, then draw **20 units** from the newer layer (`20 @ ₦6,000 = ₦120k`), summing **₦620,000 COGS** and leaving **80 units @ ₦6,000 = ₦480,000 Closing Stock**!',
          'Now flip to **LIFO** on that exact same day: issue **120 units** pulling the **NEWEST bottom layer first (`100 @ ₦6,000 = ₦600k`)** + **20 from the older top layer (`20 @ ₦5,000 = ₦100k`)** = **₦700,000 COGS**, leaving **80 oldest units @ ₦5,000 = ₦400,000 Closing Stock**! Notice the conservation check works every time: `620k + 480k = ₦1,100,000 === 700k + 400k`!',
        ],
      },
      {
        heading: 'Why IAS 2 Favours FIFO Over LIFO in Modern Nigerian Reporting',
        paragraphs: [
          'Under rising inflation, **FIFO** reflects **realistic current replacement prices** right on the Balance Sheet (Closing Stock stays up-to-date!) and discourages deliberate profit-manipulation—though critics note FIFO matches *old* historical costs against *new* selling prices (**paper holding gains**). Meanwhile, **LIFO** matches fresh purchase costs realistically against fresh sales—yet leaves Closing Inventory looking absurdly ancient on the Balance Sheet and tempts firms to suppress taxable profits endlessly, which is why **IFRS / IAS 2 banned LIFO** in published Nigerian corporate accounts!',
        ],
      },
    ],
    typesList: [
      { name: 'FIFO Valuation Method', description: 'Draws oldest cost layers out first; Closing Stock carries most recent market prices.', example: 'IFRS/IAS 2 approved; ideal for perishables, fashion, and retail chains.' },
      { name: 'LIFO Valuation Method', description: 'Draws newest cost layers out first; matches current inflation costs onto current factory jobs.', example: 'Banned under IAS 2 / IFRS for external reporting; still taught for internal costing comparisons.' },
      { name: 'Layer Split Discipline', description: 'Always treat EVERY batch at a different unit price as a separate distinct layer inside the Balance column.', example: 'Never mash `100 @ ₦50 + 50 @ ₦60` into one number under pure FIFO or LIFO!' },
    ],
    characteristics: [
      'Physical movement of perishable stock should almost ALWAYS remain physical **FIFO / FEFO**, regardless of ledger costing!',
      'Under FIFO, Closing Stock contains the NEWEST unit costs; under LIFO, Closing Stock contains the OLDEST unit costs.',
      'Across EVERY pricing method, `Cost of Issues + Closing Inventory Value = Total Cost of Goods Available`.',
      'Watch chronological **Date Order**: NEVER look ahead to a *later* Day 20 purchase to cost a *Day 10* issue under perpetual FIFO/LIFO!',
    ],
    advantages: [
      'FIFO matches natural physical warehouse rotation and prints realistic up-to-date Balance Sheet inventory.',
      'LIFO charges current replacement market costs against current sales during rapid inflation.',
      'Both preserve exact traceable lot batches inside cost accounts without arbitrary rounding.',
    ],
    disadvantages: [
      'Both FIFO and LIFO grow tedious manually when dozens of tiny different-priced batches enter daily.',
      'During sharp inflation, FIFO inflates paper taxable profit using cheap historical stock (**inventory holding profit**).',
      'LIFO violates IFRS (IAS 2) globally and can distort Balance Sheet assets with years-old obsolete prices.',
    ],
    table: {
      title: 'FIFO vs. LIFO Under Rising Prices (Inflation Comparison)',
      headers: ['Financial Metric (Prices Rising ↑)', 'FIFO Method', 'LIFO Method'],
      rows: [
        ['Cost of Goods Sold (Issues)', 'LOWER (uses older cheaper batches first)', 'HIGHER (uses newest pricier batches first)'],
        ['Gross & Net Profit', 'HIGHER (higher taxable paper profit!)', 'LOWER (conservative current-cost match)'],
        ['Balance Sheet Closing Stock', 'HIGHER (realistic fresh prices!)', 'LOWER (stale outdated old prices!)'],
        ['Permitted by IFRS / IAS 2?', 'YES (Standard Approved!)', 'NO (Prohibited for published accounts!)'],
      ],
    },
    diagram: {
      title: 'Layer Drain Contrast: FIFO Top-Down vs. LIFO Bottom-Up',
      ascii:
        '  STOCK STACK:  [Top: Batch 1 — 100 @ ₦5,000]  ◀── FIFO Drains OLDEST First!\n' +
        '                [Bot: Batch 2 — 100 @ ₦6,000]  ◀── LIFO Drains NEWEST First!\n' +
        '  (Issue 120 units → FIFO leaves 80 @ ₦6,000 [₦480k]; LIFO leaves 80 @ ₦5,000 [₦400k]!)',
      description: 'Side-by-side visual stack demonstrating opposite layer-draining order for an identical 120-unit issue.',
    },
    workedExamples: [
      {
        problem: 'Prepare chronological **FIFO** AND **LIFO** Stock Valuation totals for **Timber Planks**:\n• Mar 1: Received 50 planks @ ₦2,000 (₦100,000)\n• Mar 5: Received 40 planks @ ₦2,500 (₦100,000)\n• Mar 9: Issued 60 planks to Workshop\n• Mar 15: Received 30 planks @ ₦3,000 (₦90,000)\n• Mar 22: Issued 40 planks to Workshop.',
        steps: [
          'Total Available = 50 + 40 + 30 = 120 planks = `100k + 100k + 90k = ₦290,000` (Closing units = `120 − 100 = 20 planks`).',
          '--- **FIFO** ---',
          '• Mar 9 Issue (60): Take all 50 @ ₦2,000 (₦100k) + 10 @ ₦2,500 (₦25k) = **₦125,000**. Remaining Bal: 30 @ ₦2,500 (₦75k).',
          '• Mar 15 (+30 @ ₦3,000): Stack = [30 @ ₦2,500; 30 @ ₦3,000].',
          '• Mar 22 Issue (40): Take 30 @ ₦2,500 (₦75k) + 10 @ ₦3,000 (₦30k) = **₦105,000**.',
          '• **FIFO Verdict**: Total Issues = `125k + 105k = ₦230,000`; Closing Stock = **20 @ ₦3,000 = ₦60,000** (`230k + 60k = 290k ✓!`).',
          '--- **LIFO (Perpetual Date-by-Date!)** ---',
          '• Mar 9 Issue (60): Take newest 40 @ ₦2,500 (₦100k) + 20 @ ₦2,000 (₦40k) = **₦140,000**. Remaining Bal: 30 @ ₦2,000 (₦60k).',
          '• Mar 15 (+30 @ ₦3,000): Stack = [30 @ ₦2,000; 30 @ ₦3,000].',
          '• Mar 22 Issue (40): Take newest 30 @ ₦3,000 (₦90k) + 10 @ ₦2,000 (₦20k) = **₦110,000**.',
          '• **LIFO Verdict**: Total Issues = `140k + 110k = ₦250,000`; Closing Stock = **20 @ ₦2,000 = ₦40,000** (`250k + 40k = 290k ✓!`).',
        ],
        answer: '**FIFO:** Issues = ₦230,000, Closing Stock = **₦60,000**; **LIFO:** Issues = ₦250,000, Closing Stock = **₦40,000** (note ₦20k higher profit under FIFO!).',
      },
      {
        problem: 'Spot the lethal timing error: Under perpetual LIFO above on **Mar 9**, can a clerk price the Mar 9 issue using Mar 15’s future ₦3,000 batch?',
        steps: [
          'On Mar 9, the Mar 15 shipment has NOT even arrived inside the store yet!',
          'Perpetual Store Ledger valuation ALWAYS issues strictly from batches physically present on or before that exact issue date.',
        ],
        answer: 'NO—never dip into future post-dated receipts when costing an earlier issue in perpetual store ledgers!',
      },
    ],
    keyPoints: [
      'FIFO issues oldest purchase cost layers first, keeping freshest recent prices in Closing Stock.',
      'LIFO charges newest purchase prices first to Issues/COGS, leaving oldest costs in Closing Stock.',
      'Always verify conservation: `Total Issues (₦) + Closing Stock (₦) = Opening Stock + Purchases (₦)`.',
      'Under rising prices (inflation), FIFO reports higher Closing Stock and higher Net Profit than LIFO.',
      'IFRS / IAS 2 permits FIFO and Weighted Average—LIFO is banned for published company reports.',
    ],
    topicSummary: 'FIFO and LIFO value fluctuating batch prices cleanly in perpetual store ledgers—demonstrating opposite inflation effects on Cost of Goods Sold, Net Profit, Balance Sheet inventory, and IFRS compliance.',
    practiceQuestions: [
      { question: 'Define FIFO and LIFO inventory valuation clearly.', answer: 'FIFO (First-In, First-Out) prices issues from earliest received stock layers first; LIFO (Last-In, First-Out) prices issues from newest received layers first.', explanation: 'Refers to cost flow assumptions on Stock Ledger Cards.' },
      { question: 'During rapid price inflation, which method yields higher Closing Stock and higher Net Profit: FIFO or LIFO?', answer: 'FIFO—because older cheaper costs charge to COGS while newest expensive units remain valued inside Closing Stock.', explanation: 'Lower COGS produces higher Net Profit.' },
      { question: 'Why does International Accounting Standard IAS 2 prohibit LIFO in published financial statements?', answer: 'Because LIFO leaves absurdly outdated historical costs sitting on Balance Sheets and lets firms shrink reported taxable profits artificially.', explanation: 'FIFO and Weighted Average remain approved.' },
      { question: 'State the arithmetic Conservation Check proving a completed Store Ledger card has zero math errors.', answer: 'Opening Stock Value + Total Purchases Value MUST equal Total Issues Value + Closing Stock Value.', explanation: 'Every single purchase Naira ends either in Issues or Closing Stock.' },
      { question: 'Under FIFO: Open 100 @ ₦100; Jan 5 Buy 100 @ ₦120; Jan 10 Issue 130. Compute Closing Stock value.', answer: '₦8,400 (70 units remaining @ ₦120 = ₦8,400; Issue cost = 100×100 + 30×120 = ₦13,600).', explanation: 'Oldest ₦100 batch wiped out completely.' },
      { question: 'Repeat the exact question above under LIFO.', answer: '₦7,000 (70 oldest units remaining @ ₦100 = ₦7,000; Issue cost = 100×120 + 30×100 = ₦15,000).', explanation: 'Newest ₦120 batch issued first.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'Second Term',
    order: 10,
    title: 'FIFO, LIFO & Weighted Average Valuation',
    summary: 'Deepening Valuation Mastery: Continuous Perpetual Weighted Average (AVCO) Blending Formula, Periodic vs Perpetual AVCO, Store Returns Treatment & Three-Method Audit Comparison.',
    readMinutes: 17,
    notes: [],
    introduction:
      'What if a giant flour silo or underground petrol tank pours new deliveries straight on top of yesterday’s stock—making it physically impossible to tell “old” oil molecules from “new” ones?! Enter **Weighted Average Cost (AVCO)**—approved by **IAS 2** right beside FIFO! Instead of chasing layered price stacks, AVCO smoothly recalculates **one blended average unit price** the exact instant each new batch arrives!',
    definitions: [
      { term: 'Weighted Average Cost (AVCO)', meaning: 'Stock valuation method calculating a single blended average unit cost by dividing **Total Value on Hand (₦)** by **Total Physical Units on Hand**—smoothing out wild daily price spikes!' },
      { term: 'Perpetual Moving Weighted Average', meaning: 'Recalculating the new blended unit price IMMEDIATELY **after every new Purchase Receipt** (never recalculating solely on an Issue!)' },
      { term: 'Periodic Weighted Average', meaning: 'Simple month-end average dividing `(Opening Value + Total Month Purchases) ÷ (Opening Units + Total Purchased Units)` once at month-end.' },
      { term: 'Returns from Workshop to Store', meaning: 'Unused materials returned back into main Store entered as Receipts at their original issue price (or latest issue price under FIFO/AVCO).' },
      { term: 'Specific Identification', meaning: 'Exact serial-number costing used for high-value unique one-of-a-kind assets like luxury cars, tractors, or diamond rings where blending costs makes no sense.' },
    ],
    formulas: [
      { label: 'Perpetual Moving Weighted Average Rule', expression: 'New Blended Unit Price (₦)  =  (Old Bal Value ₦ + New Receipt Value ₦)  ÷  (Old Bal Units + New Receipt Units)', notes: 'CRITICAL RULE: Issue transactions use the CURRENT average price without changing unit cost—ONLY new Receipts recalculate the average!' },
      { label: 'Inflation Ranking Rule (All 3 Methods!)', expression: 'When Prices Rise Steadily:   LIFO COGS  >  AVCO COGS  >  FIFO COGS    &&    FIFO Closing Stock  >  AVCO  >  LIFO!', notes: 'Weighted Average ALWAYS sits calmly right in the middle between FIFO and LIFO!' },
    ],
    sections: [
      {
        heading: 'Calculating Perpetual Weighted Average Smoothly Without Rounding Drift',
        paragraphs: [
          'Watch **Moving Weighted Average** step-by-step on **Timber Planks**: Day 1 Receive 50 @ ₦2,000 = **₦100,000** (Avg = **₦2,000**). Day 5 Receive 40 @ ₦2,500 = **₦100,000** → IMMEDIATELY blend! Total Units = `50 + 40 = 90 planks`; Total Value = `100k + 100k = ₦200,000` → **New Blended Unit Price = `200,000 ÷ 90 = ₦2,222.22`**! Now on Day 9 Issue **60 planks**: price all 60 cleanly @ **₦2,222.22 = ₦133,333** (`Balance left = 30 planks worth ₦66,667`—notice unit price stays **₦2,222.22**!).',
          'Day 15 Receive **30 @ ₦3,000 = ₦90,000** → Blend AGAIN! Units = `30 + 30 = 60`; Value = `66,667 + 90,000 = ₦156,667` → **New Blended Price = `156,667 ÷ 60 = ₦2,611.12`**! Day 22 Issue **40 planks** @ `₦2,611.12 = ₦104,445`, leaving **20 Closing Planks worth ₦52,222**! Check that sweet middle landing: FIFO Closing = ₦60,000 > **AVCO Closing = ₦52,222** > LIFO Closing = ₦40,000 ✓!',
        ],
      },
      {
        heading: 'Handling Purchase Returns, Workshop Returns & Picking the Ideal Method',
        paragraphs: [
          'Real stores face three tiny wrinkles cleanly: **1. Purchase Returns to Suppliers** drop directly out of store at the exact invoice unit price originally credited; **2. Unused Surplus Returned from Workshop** re-enters Balance cleanly as a positive receipt (re-blending AVCO if needed!); and **3. Why Weighted Average Shines**—homogenous liquids (petrol, cooking oil silos), bulk grains, and high-frequency wholesale distributors love AVCO because it smooths jagged market fluctuations cleanly while remaining 100% **IAS 2 IFRS-compliant**!',
        ],
      },
    ],
    typesList: [
      { name: 'Perpetual Moving Weighted Average', description: 'Blends average price continuously after every new delivery; updates live Cost Ledger daily.', example: 'Petrol filling station or mixed grain silo ERP systems.' },
      { name: 'Periodic Weighted Average', description: 'Calculates ONE single monthly blended rate at month-end covering all issues together.', example: 'Small shop reconciling manual stock books solely once per month.' },
      { name: 'Specific Identification', description: 'Tracks exact real serial invoice cost per distinct high-value chassis/unit.', example: 'Car dealership pricing Tractor #VIN-992 at its exact landing invoice.' },
    ],
    characteristics: [
      'Under Perpetual AVCO, an ISSUE never changes unit cost—only a NEW PURCHASE RECEIPT shifts the unit average!',
      'Always keep full precision (2–4 decimals on unit prices or compute `Value × IssueQty ÷ BalQty`) so tiny rounding kobo don’t break conservation checks!',
      'Weighted Average ALWAYS reports COGS and Closing Stock neatly sandwiched **between FIFO and LIFO**.',
      'Periodic AVCO simply divides Total Cost Available (`Open + Purchases`) by Total Units Available (`Open + Purchased`).',
    ],
    advantages: [
      'Smooths out volatile price jumps cleanly instead of swinging Gross Margin wildly week-to-week.',
      '100% compliant with International Accounting Standards (IAS 2) and Nigerian FIRS tax rules.',
      'Eliminates tracking 15 crumbling separate batch layers in bulk silos or chemical vats.',
    ],
    disadvantages: [
      'Requires fresh division every time a new purchase arrives (tedious without calculators or spreadsheets).',
      'Tiny rounding decimals (`₦2,222.222…`) create minor ₦1 adjustments unless handled via `Balance Value − Issue Value`.',
      'Hides whether ultra-old un-rotated units are quietly nearing expiry if physical FIFO isn’t still enforced on shelves!',
    ],
    table: {
      title: 'Side-by-Side 3-Method Valuation Result (Same Timber Planks Data!)',
      headers: ['Method', 'Issues / COGS Cost (100 Planks)', 'Closing Stock (20 Planks)', 'IAS 2 Legal?'],
      rows: [
        ['FIFO (First-In, First-Out)', '₦230,000 (Lowest cost → Highest profit)', '₦60,000 (Highest / Freshest!)', 'YES ✓'],
        ['Weighted Average (AVCO)', '₦237,778 (Smooth middle blend!)', '₦52,222 (Smooth middle!)', 'YES ✓'],
        ['LIFO (Last-In, First-Out)', '₦250,000 (Highest cost → Lowest profit)', '₦40,000 (Stale lowest!)', 'NO ✗ (Banned IFRS)'],
      ],
    },
    diagram: {
      title: 'Perpetual Weighted Average Blend Tank',
      ascii:
        '  [Existing Pool: 30 units = ₦66,667]  +  [New Truck: 30 units @ ₦3,000 = ₦90,000]\n' +
        '                                      │ (MIX & DIVIDE!)\n' +
        '                                      ▼\n' +
        '               [Blended Tank: 60 units = ₦156,667  ──▶  ₦2,611.12 / unit!]',
      description: 'Fluid-tank visual showing how incoming receipts immediately blend total Naira cost over combined units into one smooth issue rate.',
    },
    workedExamples: [
      {
        problem: 'Compute **Perpetual Weighted Average** AND **Periodic Weighted Average** Closing Stock for diesel drums:\n• Jan 1 Open: 100 drums @ ₦50,000 (₦5,000,000)\n• Jan 8 Buy: 100 drums @ ₦60,000 (₦6,000,000)\n• Jan 15 Issue: 120 drums\n• Jan 22 Buy: 50 drums @ ₦68,000 (₦3,400,000)\n• Jan 28 Issue: 50 drums.',
        steps: [
          '**1. Perpetual Moving AVCO:**',
          '• Jan 8 Blend: `200 drums = ₦11,000,000` → Unit Avg = **₦55,000**.',
          '• Jan 15 Issue 120 @ ₦55,000 = **₦6,600,000** → Bal = 80 drums = ₦4,400,000.',
          '• Jan 22 Blend (+50 @ ₦68k = ₦3.4m): `130 drums = ₦7,800,000` → New Unit Avg = `7,800,000 ÷ 130 = **₦60,000**`!',
          '• Jan 28 Issue 50 @ ₦60,000 = **₦3,000,000** → Closing Stock = **80 drums @ ₦60,000 = ₦4,800,000** (Issues = ₦9,600,000).',
          '**2. Periodic Month-End AVCO:**',
          '• Total Available = `250 drums` costing `5m + 6m + 3.4m = ₦14,400,000` → Month Avg = `14,400,000 ÷ 250 = ₦57,600`!',
          '• Periodic Issues (`170 × 57,600`) = **₦9,792,000**; Periodic Closing Stock (`80 × 57,600`) = **₦4,608,000**.',
        ],
        answer: 'Perpetual AVCO: Issues = ₦9,600,000, Closing = **₦4,800,000**; Periodic AVCO: Issues = ₦9,792,000, Closing = **₦4,608,000**.',
      },
      {
        problem: 'A small pharmacy mistakenly recalculates its Weighted Average unit price right AFTER issuing 20 boxes out on a Tuesday morning (with zero new delivery!). Does the unit price actually change?',
        steps: [
          'If 100 boxes sat @ ₦500 = ₦50,000, issuing 20 @ ₦500 leaves 80 boxes worth ₦40,000.',
          '`40,000 ÷ 80 = ₦500`—IDENTICAL!',
        ],
        answer: 'No change! Issues drop units and value proportionally, so Weighted Average unit cost changes ONLY when a new Purchase Receipt arrives.',
      },
    ],
    keyPoints: [
      'Weighted Average (AVCO) divides Total Value on Hand by Total Units on Hand cleanly whenever new purchases arrive.',
      'Issues never alter the current Weighted Average unit price—only fresh Purchase Receipts recalculate it.',
      'AVCO values sit smoothly between FIFO and LIFO, dampening sharp inflationary price swings.',
      'Both FIFO and AVCO obey IAS 2 / IFRS; Specific Identification fits unique high-value items like cars.',
      'Keep physical FIFO/FEFO shelf movement regardless of whether office ledgers run FIFO or AVCO.',
    ],
    topicSummary: 'Uniting FIFO, LIFO, and Perpetual/Periodic Weighted Average valuation equips store managers and accountants to price issues cleanly under inflation, defend IAS 2 Balance Sheet accuracy, and eliminate rounding drift.',
    practiceQuestions: [
      { question: 'Write the Perpetual Moving Weighted Average formula applied when a new stock batch enters.', answer: 'New Unit Cost = (Previous Balance Value ₦ + New Purchase Cost ₦) ÷ (Previous Balance Units + New Purchase Units).', explanation: 'Blends existing and fresh lots cleanly.' },
      { question: 'During rising prices, rank FIFO, AVCO, and LIFO from HIGHEST Closing Stock value down to LOWEST.', answer: 'FIFO (Highest) > Weighted Average (Middle) > LIFO (Lowest).', explanation: 'Reversed ranking holds for Cost of Goods Sold.' },
      { question: 'Which inventory method suits an underground fuel depot pouring new tanker deliveries straight atop remaining fuel?', answer: 'Weighted Average Cost (AVCO)—since molecules physically intermix homogeneously.', explanation: 'Matches physical fluid mixing cleanly.' },
      { question: 'Which inventory method fits an auto dealership tracking individual luxury chassis numbers?', answer: 'Specific Identification—each car carries its own distinct invoice cost.', explanation: 'Averaging unlike models distorts gross margin.' },
      { question: 'Explain how Perpetual Weighted Average differs from Periodic Weighted Average.', answer: 'Perpetual recalculates the blended unit price live after every incoming purchase receipt; Periodic computes ONE blended average once at period-end.', explanation: 'Perpetual supports real-time daily job costing.' },
      { question: 'Open: 40 units @ ₦100; Buy 60 units @ ₦150; Issue 50 units. Compute Perpetual AVCO Closing Stock.', answer: '₦6,500 (Blended Avg = (4,000 + 9,000) ÷ 100 = ₦130/unit; 50 remaining × ₦130 = ₦6,500).', explanation: 'Exact middle between FIFO ₦7,500 and LIFO ₦5,500.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'Second Term',
    order: 11,
    title: 'Stock Levels: Reorder, Min & Max',
    summary: 'Calculating Exact Inventory Thresholds (Minimum/Buffer Level, Reorder Level, Maximum Level, Average Stock) Using Usage Rates, Lead Times & Reorder Quantity.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Wait until the very last bag of flour pours out before calling your miller—and your bakery locks its doors for five silent days waiting on delivery! Conversely, reorder 500 bags blindly while 400 still pack the floor—and sacks sit rotting outside in rain! Solving four exact mathematical **Stock Control Levels**—**Reorder Level, Minimum Stock, Maximum Stock, and Average Stock**—puts store restocking on crisp scientific autopilot.',
    definitions: [
      { term: 'Reorder Level (ROL)', meaning: 'Exact quantity trigger printed atop Bin Cards telling the Storekeeper: *“Raise a Purchase Requisition NOW!”*—sized conservatively (`Max Usage × Max Lead Time`) so shelves never empty even in worst delays!' },
      { term: 'Minimum (Buffer / Safety) Stock Level', meaning: 'Emergency lower cushion below which inventory should NEVER drop under normal conditions (`ROL − [Average Usage × Average Lead Time]`).' },
      { term: 'Maximum Stock Level', meaning: 'Strict upper shelf ceiling above which stock must NEVER climb (`ROL + Reorder Qty − [Min Usage × Min Lead Time]`)—blocking cash tie-up and rot!' },
      { term: 'Reorder Quantity (ROQ)', meaning: 'Fixed standard batch size ordered each time stock hits the Reorder Level (ideally equal to Economic Order Quantity — EOQ!).' },
      { term: 'Danger Level', meaning: 'Ultra-critical alarm below Minimum Stock (`Avg Usage × Emergency Express Rush Time`) forcing air/express rush rescue immediately to save plant shutdown!' },
    ],
    formulas: [
      { label: 'Three Core Store-Control Thresholds (Memorize All 3!)', expression: '1. Reorder Level (ROL) = Max Usage × Max Lead Time  |  2. Min Stock = ROL − (Avg Usage × Avg Lead)  |  3. Max Stock = ROL + ROQ − (Min Usage × Min Lead)', notes: 'LOOK AT THE SYMMETRY! ROL uses **MAX × MAX**; Min subtracts **AVG × AVG**; Max subtracts **MIN × MIN** after adding ROQ!' },
      { label: 'Average Stock Balance Shortcuts', expression: 'Average Stock (Range) = (Min Level + Max Level) ÷ 2    OR    Safety/Min Stock + ½(Reorder Quantity)!', notes: 'Wait: NEVER guess Max = ROL + ROQ alone—remember stock keeps draining gently during the fastest delivery **Min Usage × Min Lead Time**!' },
    ],
    sections: [
      {
        heading: 'Why Reorder Level Uses MAX × MAX While Maximum Level Subtracts MIN × MIN',
        paragraphs: [
          'Don’t blindly cram formulas—see the crystal-clear logic behind every sign! Why set **Reorder Level = Maximum Usage × Maximum Lead Time**? Suppose your factory consumes 50–90 litres/day and trucks take 4–8 days to arrive: if you ordered late and hit a freak **busy week (90/day)** paired with a **flooded road (8 days)**, you burn `90 × 8 = 720 litres` while waiting! Placing **ROL = 720 litres** guarantees you survive even the worst double-delay smoothly!',
          'Now watch **Minimum (Buffer) Level**: during a normal **average** delivery (`Avg = 70/day × 6 days = 420 litres`), when that 720-trigger shipment finally rolls up, `720 − 420 = **300 litres**` remain nicely as your safe cushion! And **Maximum Level**: if you triggered at 720 and suppliers broke speed records (**Min Lead = 4 days** during slow **Min Usage = 50/day**, burning only `50 × 4 = 200 litres`) just as your new **ROQ (say 1,000 L)** arrives, shelves peak at `720 + 1,000 − 200 = **1,520 litres**`—your **Maximum Ceiling**!',
        ],
      },
      {
        heading: 'Spotting Unit-Mismatch Traps & Two-Bin Visual Controls',
        paragraphs: [
          'Examiners love ONE sneaky arithmetic trap: giving Usage **per WEEK** alongside Lead Time **in DAYS** (or vice versa)! Always convert BOTH into **identical time units** (`days × days` OR `weeks × weeks`) BEFORE multiplying! For cheap high-volume Class C nails and bolts, stores avoid math altogether using the clever **Two-Bin System**: keep two boxes per SKU—draw from Box 1 freely, and the instant Box 1 empties, break open Box 2 (holding exact `ROL` reserve!) while mailing Box 1’s tag straight to Procurement!',
        ],
      },
    ],
    typesList: [
      { name: 'Reorder Level (Trigger Point)', description: 'Conservative `Max Usage × Max Lead Time` alarm ensuring zero stock-outs during peak delays.', example: 'Trigger PR immediately the second Bin Balance drops to 720 units!' },
      { name: 'Min & Max Guardrails', description: 'Min Buffer guards surprises; Max Ceiling blocks overbuying and floor crowding.', example: 'Maintaining stock oscillating safely between 300 Min and 1,520 Max.' },
      { name: 'Two-Bin Physical Control', description: 'Visual Class C hardware setup: opening sealed Reserve Bin 2 automatically triggers reorder!', example: 'Workshop screws stored in twin green plastic bins.' },
    ],
    characteristics: [
      'Always verify Usage Rate and Lead Time share IDENTICAL time units (e.g., convert 3 weeks → 21 days or weekly usage ÷ 7!).',
      'Reorder Level MUST sit HIGHER than Minimum Stock Level (Wait: check your math—if Min > ROL, you flipped a sign!).',
      'If Average Usage isn’t stated explicitly, calculate `Avg = (Min + Max) ÷ 2` (same for Average Lead Time!).',
      'Danger Level triggers instant emergency local spot-buys or air courier rescue.',
    ],
    advantages: [
      'Puts restocking on objective trigger rules rather than emotional panicked guesses.',
      'Prevents both expensive production halts AND bloated dusty capital tie-ups.',
      'Two-Bin simplicity tracks thousands of cheap fasteners with zero daily paper slips.',
    ],
    disadvantages: [
      'Fixed Min/Max formulas turn wrong swiftly if seasonal demand doubles (Ramadan/Christmas) without manual forecast updates!',
      'Unit mismatches (multiplying Weekly usage by Days lead time!) blow limits 7× off target.',
      'Sitting passively when stock breaches Min Level without expediting overdue vendors still causes stock-outs.',
    ],
    table: {
      title: 'Store Control Levels Formula & Diagnostic Guide',
      headers: ['Stock Control Metric', 'Exact Formula', 'What Happens If Breached?'],
      rows: [
        ['Reorder Level (ROL)', '`Max Usage × Max Lead Time`', 'Raise Purchase Requisition IMMEDIATELY!'],
        ['Minimum (Buffer) Level', '`ROL − (Avg Usage × Avg Lead Time)`', 'Expedite overdue vendor truck urgently!'],
        ['Maximum Stock Level', '`ROL + ROQ − (Min Usage × Min Lead Time)`', 'Freeze fresh orders; pause vendor deliveries!'],
        ['Danger Level', '`Avg Usage × Express Emergency Lead`', 'Emergency local cash spot-buy / air freight!'],
        ['Average Stock', '`(Min Level + Max Level) ÷ 2`', 'Benchmark for calculating annual storage cost'],
      ],
    },
    diagram: {
      title: 'Sawtooth Inventory Control Cycle (Min, ROL, Max)',
      ascii:
        '  Units │     /\\ Max (1,520)       /\\\n' +
        '        │    /  \\                 /  \\\n' +
        '   ROL ─┼───/────●(720 Order!)───/────●\n' +
        '        │  /       \\  (Lead Time)/      \\\n' +
        '   Min ─┼─/─────────▼(300 Safe!)/────────▼\n' +
        '        └──────────────────────────────────▶ Time',
      description: 'Classic sawtooth stock trajectory oscillating cleanly between Maximum Ceiling, Reorder Trigger, and Minimum Safety Cushion.',
    },
    workedExamples: [
      {
        problem: 'A factory uses Component K at **100 to 200 units per week** (Avg 150/wk). Supplier Lead Time spans **2 to 4 weeks** (Avg 3 wks). Standard Reorder Quantity (**ROQ**) = **1,000 units**. Compute: (a) Reorder Level, (b) Minimum Level, (c) Maximum Level, and (d) Average Stock.',
        steps: [
          'Check units first: Usage = per week; Lead Time = weeks → MATCHED! ✓',
          '(a) **ROL** = `Max Usage × Max Lead` = `200 × 4` = **800 units**.',
          '(b) **Min Level** = `ROL − (Avg Usage × Avg Lead)` = `800 − (150 × 3)` = `800 − 450` = **350 units**.',
          '(c) **Max Level** = `ROL + ROQ − (Min Usage × Min Lead)` = `800 + 1,000 − (100 × 2)` = `1,800 − 200` = **1,600 units**.',
          '(d) **Average Stock** = `(Min + Max) ÷ 2` = `(350 + 1,600) ÷ 2` = **975 units**.',
        ],
        answer: 'ROL = **800**; Min = **350**; Max = **1,600**; Average Stock = **975 units**.',
      },
      {
        problem: 'TRAP CHECK! Usage = **20 to 40 units PER DAY**, Lead Time = **1 to 2 WEEKS**, ROQ = **500 units**. Find Reorder Level cleanly!',
        steps: [
          'Do NOT multiply 40/day × 2 weeks (= 80 wrong!!)!',
          'Convert Lead Time to DAYS: `2 weeks × 7 days/wk = 14 days` (1 wk = 7 days).',
          'ROL = `40 units/day × 14 days = **560 units**`!',
        ],
        answer: 'ROL = **560 units** (converting weeks → 14 days first avoided a disastrous 7× under-order!).',
      },
    ],
    keyPoints: [
      'Memorize the clean progression: ROL (`Max × Max`), Min (`ROL − Avg × Avg`), Max (`ROL + ROQ − Min × Min`).',
      'Always verify Usage and Lead Time share IDENTICAL time units (days vs days, weeks vs weeks) before computing.',
      'Reordering strictly at ROL protects operations even under simultaneous peak demand and slowest road delay.',
      'Check Maximum Level firmly to keep cash and rack space from bloating past budget.',
      'Deploy simple Two-Bin systems on low-cost Class C screws and washers.',
    ],
    topicSummary: 'Scientific Stock Levels—Reorder Level, Minimum Safety Buffer, Maximum Ceiling, Danger Level, and Two-Bin physical triggers—convert usage rates and lead times into reliable, capital-efficient restocking.',
    practiceQuestions: [
      { question: 'Write the three exact formulas for Reorder Level, Minimum Stock Level, and Maximum Stock Level.', answer: 'ROL = Max Usage × Max Lead; Min = ROL − (Avg Usage × Avg Lead); Max = ROL + ROQ − (Min Usage × Min Lead).', explanation: 'Core operational thresholds.' },
      { question: 'Usage: 30–60 units/day; Lead Time: 5–9 days; ROQ: 600 units. Compute ROL, Min, and Max Stock.', answer: 'ROL = 60×9 = 540; Avg = 45×7 = 315 → Min = 540 − 315 = 225; Max = 540 + 600 − (30×5) = 990 units.', explanation: 'Check: Min (225) < ROL (540) < Max (990) ✓.' },
      { question: 'Why does the Maximum Stock Level formula subtract `Min Usage × Min Lead Time` instead of simply adding ROL + ROQ?', answer: 'Because even on the fastest possible delivery (Min Lead Time), daily operations still consume at least `Min Usage × Min Lead` units before the new lorry arrives.', explanation: 'Prevents overstating true peak shelf height.' },
      { question: 'State the common unit-mismatch trap that breaks ROL problems.', answer: 'Multiplying daily usage directly by weekly lead times (or vice versa) without converting both into identical time units first.', explanation: 'Always convert to matching days or weeks.' },
      { question: 'What is the “Danger Level,” and what action happens if inventory hits it?', answer: 'Emergency lower threshold below Minimum Stock (`Avg Usage × Express Rush Time`); triggers urgent air-freight or local spot-purchase rescue immediately.', explanation: 'Prevents complete factory halt.' },
      { question: 'Describe how a Two-Bin System controls cheap Class C hardware without continuous paperwork.', answer: 'Stock splits across two bins (Reserve Bin 2 holds exact ROL); once Bin 1 empties, workers draw from Bin 2 while sending Bin 1’s tag straight to Procurement.', explanation: 'Self-triggering visual control.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'Second Term',
    order: 12,
    title: 'Economic Order Quantity (EOQ) Intro',
    summary: 'Balancing Ordering Costs vs Carrying Costs Mathematically: Deriving & Computing EOQ = √(2DS / H), Order Frequency, Total Inventory Cost & Bulk-Discount Reality Checks.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Once your Bin Card hits the Reorder Level, **HOW MANY UNITS** should Procurement buy on the LPO—100 boxes every Monday or 1,200 boxes once a year? Order **tiny frequent batches**, and admin/delivery truck fees explode (**Ordering Cost**); order **giant annual loads**, and warehouse rent, interest, and rot explode (**Carrying Cost**)! Meet **Economic Order Quantity (EOQ)**—the exact mathematical sweet spot where annual Ordering Cost equals annual Carrying Cost, minimizing **Total Inventory Cost**!',
    definitions: [
      { term: 'Economic Order Quantity (EOQ)', meaning: 'Optimal fixed order batch size (`Q*`) minimizing the sum of annual Ordering Costs and annual Carrying/Holding Costs under steady known demand.' },
      { term: 'Annual Demand (D)', meaning: 'Total annual units consumed or sold over one full 12-month period (note: convert monthly/weekly demand `×12` or `×52` cleanly into ANNUAL `D`!).' },
      { term: 'Ordering / Setup Cost (S or Co)', meaning: 'Fixed administrative + inspection + lorry dispatch cost incurred **PER ORDER PLACED** regardless of batch size (e.g., ₦15,000 per LPO cycle).' },
      { term: 'Holding / Carrying Cost per Unit per Year (H or Ch)', meaning: 'Cost to store, insure, cool, and finance ONE single unit for ONE full year (often stated directly in ₦ OR as `% × Unit Purchase Price`).' },
      { term: 'Optimal Orders per Year (N)', meaning: 'Expected annual order frequency at EOQ: `N = Annual Demand (D) ÷ EOQ` (and days between orders `= 365 ÷ N`).' },
    ],
    formulas: [
      { label: 'Classic EOQ Square-Root Formula', expression: 'EOQ  =  √( (2 × D × S) ÷ H )     [D = Annual Demand · S = Cost/Order · H = Annual Holding Cost/Unit]', notes: 'AT THE EXACT EOQ POINT: **Annual Ordering Cost (`(D/Q)×S`) === Annual Carrying Cost (`(Q/2)×H`)** ALWAYS!!' },
      { label: 'Total Annual Inventory Cost (Excluding Purchase Price)', expression: 'Total Variable Cost  =  [(D ÷ Q) × S]  +  [(Q ÷ 2) × H]    (Check: Both halves equal identically at Q = EOQ!)', notes: 'Average cycle stock held = `Q ÷ 2` (halfway between Q peak and 0 floor!).' },
    ],
    sections: [
      {
        heading: 'Visualizing the Cost Balance & Computing EOQ Step-by-Step',
        paragraphs: [
          'Picture the two opposing curves cleanly: as order size **Q** grows larger, **Number of Orders (`D/Q`)** drops down smoothly so **Annual Ordering Cost** curves downward; simultaneously, **Average Stock (`Q/2`)** swells steadily so **Annual Carrying Cost** climbs upward like a straight diagonal line! Adding those two curves makes a clean **U-shaped Total Cost Valley** whose lowest rock-bottom point occurs **at the exact intersection where Ordering Cost equals Carrying Cost**—which calculus solves neatly as **`EOQ = √(2DS / H)`**!',
          'Watch two common calculation slip-ups carefully: **1. Annualize `D`!** If a bakery uses 500 bags/month, set `D = 500 × 12 = 6,000 bags/year` (NEVER plug 500 monthly directly alongside *annual* holding cost `H`!). **2. Watch `% H`!** If unit price = ₦4,000 and holding rate = 20%/yr, compute `H = 20% × 4,000 = ₦800/unit/yr` first!',
        ],
      },
      {
        heading: 'Real-World Assumptions, Bulk Discounts & Practical Flexibility',
        paragraphs: [
          'Classical EOQ assumes steady predictable demand, constant unit prices, fixed ordering/holding costs, and zero delivery stock-outs. In actual Nigerian wholesale deals, if a supplier offers a generous **10% bulk price discount** ONLY when buying **1,000+ units** while raw EOQ says **400 units**, smart store managers test **Total Cost INCLUDING Purchase Price (`D × Price + Ordering + Holding`)** at both 400 and 1,000 units—often capturing the huge discount provided shelf expiry and warehouse space stay safe!',
        ],
      },
    ],
    typesList: [
      { name: 'Ordering Costs (S — Shrink as Q Rises)', description: 'PR typing, LPO quotes, transport lorry fee per trip, receiving lab check, invoice matching.', example: '₦20,000 flat transport + admin fee every time an LPO trucks out.' },
      { name: 'Holding Costs (H — Grow as Q Rises)', description: 'Warehouse rent, cold power, insurance, tied bank interest (e.g., 20% p.a.), shrinkage/rot.', example: '₦400 per bag per year keeping rice cool, guarded, and financed.' },
      { name: 'Quantity-Discount Override Check', description: 'Comparing Total Annual Cost (`Purchase + Order + Hold`) at EOQ vs Discount threshold.', example: 'Accepting slightly larger order ONLY if 8% supplier discount exceeds extra storage rent!' },
    ],
    characteristics: [
      'Both `D` (Demand) and `H` (Holding cost) MUST cover the **exact same 1-year period**.',
      'At exact `Q = EOQ`, Annual Ordering Cost equals Annual Holding Cost down to the exact Naira!',
      'Notice the square-root cushion: doubling Demand (`2× D`) does NOT double EOQ—it increases EOQ only by `√2 ≈ 1.414×`!',
      'If Holding Cost is given as a percentage (e.g., 15% of unit cost ₦2,000), calculate `H = 0.15 × 2,000 = ₦300` first.',
    ],
    advantages: [
      'Replaces blind rule-of-thumb batch guesses with scientifically lowest total ordering + storage spend.',
      'Instant self-audit built in: check `(D/EOQ)×S === (EOQ/2)×H` to prove zero calculation errors!',
      'Guides Purchasing cleanly on optimal annual order frequency (`N = D/EOQ`).',
    ],
    disadvantages: [
      'Breaks down if erratic sudden inflation, fuel strikes, or wild seasonal surges invalidate steady demand.',
      'Ignores physical shelf-life ceilings—ordering a mathematically optimal 9-month batch of fresh milk rots after 2 weeks!',
      'Standard EOQ ignores supplier volume price breaks unless checked via Total Cost comparison.',
    ],
    table: {
      title: 'How Order Batch Size (Q) Shifts Annual Costs (D = 1,200, S = ₦10k, H = ₦600)',
      headers: ['Order Size (Q)', 'Orders/Yr (D/Q)', 'Order Cost (₦)', 'Avg Stock (Q/2)', 'Holding Cost (₦)', 'Total Variable Cost'],
      rows: [
        ['100 units (Too Small)', '12 orders', '₦120,000', '50', '₦30,000', '₦150,000'],
        ['200 units (EXACT EOQ!)', '6 orders', '₦60,000', '100', '₦60,000', '₦120,000 (LOWEST!)'],
        ['400 units (Too Big)', '3 orders', '₦30,000', '200', '₦120,000', '₦150,000'],
      ],
    },
    diagram: {
      title: 'EOQ Cost Intersection Valley',
      ascii:
        '  Cost (₦) │  \\                            / Holding Cost [(Q/2) × H]\n' +
        '           │   \\    Total Cost Valley!   /\n' +
        '    Lowest ┼────\\───────[ ● ]───────────/────  (Order Cost === Holding Cost!)\n' +
        '           │     \\     /     \\         /   Ordering Cost [(D/Q) × S]\n' +
        '           └──────┴──[EOQ!]───┴─────────────▶ Order Batch Size (Q)',
      description: 'Cost trade-off graph illustrating Total Cost reaching its absolute minimum exactly where Holding and Ordering curves cross.',
    },
    workedExamples: [
      {
        problem: 'A distributor sells **2,400 cartons/year** (`D = 2,400`). Placing and delivering each order costs **₦15,000** (`S = 15,000`). Each carton costs ₦4,000 to buy, and annual carrying cost is **20%** of unit price (`H = ₦800`). Compute: (a) EOQ, (b) Number of orders per year, and (c) Verify Ordering Cost = Holding Cost at EOQ!',
        steps: [
          'Verify units: `D = 2,400/yr`; `S = ₦15,000`; `H = 20% × 4,000 = ₦800/unit/yr`.',
          '(a) `EOQ = √(2 × 2,400 × 15,000 ÷ 800)` = `√(72,000,000 ÷ 800)` = `√90,000` = **300 cartons**!',
          '(b) Orders per year `N = 2,400 ÷ 300` = **8 orders/year** (every ~45.6 days!).',
          '(c) Proof check: Ordering Cost = `8 × ₦15,000 = ₦120,000`; Holding Cost = `(300 ÷ 2) × ₦800 = 150 × 800 = ₦120,000 ✓!` Total Variable Cost = **₦240,000**.',
        ],
        answer: '**EOQ = 300 cartons**; **8 orders/year**; Ordering Cost (₦120k) = Holding Cost (₦120k) → Min Total Variable Cost = **₦240,000**.',
      },
      {
        problem: 'TRAP CHECK! A bakery consumes **250 bags of flour PER MONTH** (`S = ₦12,000/order`, `H = ₦1,000/bag/year`). Compute exact annual EOQ.',
        steps: [
          'MUST convert monthly demand to ANNUAL `D`: `D = 250 × 12 = 3,000 bags/year`!',
          '`EOQ = √(2 × 3,000 × 12,000 ÷ 1,000)` = `√(72,000)` ≈ **268 bags** (Wait: note `268.3` rounds neatly to **268 bags**!).',
        ],
        answer: 'Annual `D = 3,000 bags` → **EOQ ≈ 268 bags per order**.',
      },
    ],
    keyPoints: [
      'EOQ = `√(2DS ÷ H)` minimizes combined annual Ordering Cost and annual Holding Cost.',
      'Always express `D` (Demand) and `H` (Holding cost) across the exact same **Annual (12-month)** period.',
      'At exact EOQ, Annual Ordering Cost `(D/Q)×S` equals Annual Holding Cost `(Q/2)×H` identically.',
      'Convert percentage carrying rates (`r% × Unit Price`) into Naira `H` first before taking square roots.',
      'Check perishability limits and big supplier quantity discounts before locking pure EOQ mechanically.',
    ],
    topicSummary: 'The Economic Order Quantity model (`EOQ = √(2DS/H)`) balances per-order transport/setup expenses against annual storage holding costs—delivering exact optimal order sizes, frequency, and cost-verification proofs.',
    practiceQuestions: [
      { question: 'Write the Economic Order Quantity (EOQ) formula and define every symbol.', answer: 'EOQ = √(2DS ÷ H), where D = Annual Demand (units), S = Fixed Cost per Order (₦), and H = Annual Holding/Carrying Cost per unit (₦).', explanation: 'Minimizes combined inventory costs.' },
      { question: 'What exact mathematical equality holds true when a store orders precisely at its EOQ?', answer: 'Total Annual Ordering Cost equals Total Annual Holding (Carrying) Cost (`(D/Q)×S = (Q/2)×H`).', explanation: 'Intersection point marks Total Cost valley.' },
      { question: 'Compute EOQ when Annual Demand D = 1,800 units, Ordering Cost S = ₦4,000, and Holding Cost H = ₦400/unit/yr.', answer: 'EOQ = √(2 × 1,800 × 4,000 ÷ 400) = √36,000 ≈ **190 units** (exact 189.7).', explanation: 'Gives ~9.5 orders per year.' },
      { question: 'Why must a bakery using 400 bags/month multiply by 12 before plugging D into the EOQ formula?', answer: 'Because Holding Cost H is measured **per year**—D and H must share the exact same annual time base.', explanation: 'Forgetting ×12 understates EOQ by √12 (~3.46×)!' },
      { question: 'State two real-world situations where a manager overrides raw EOQ math wisely.', answer: 'When short perishable expiry limits batch life (fresh milk/bread) OR when a huge supplier bulk price cut outweighs slightly higher warehouse holding fees.', explanation: 'EOQ informs judgment rather than replacing it.' },
      { question: 'List three specific expenses bundled inside Holding Cost (H) and two inside Ordering Cost (S).', answer: 'H: warehouse rent/AC, tied capital interest, insurance/spoilage; S: procurement paperwork/LPO cost and per-trip delivery lorry fee.', explanation: 'Holdings scale with average stock; Orderings scale with trip count.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'Second Term',
    order: 13,
    title: 'Issuing Procedures & Requisitions',
    summary: 'Authorizing Material Issue Notes (MRNs), Bill of Materials (Kitting), Counter Gate Discipline, Transferring Returned Unused Stock & Customer Sales Dispatch Notes.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Think back to the golden law of Storekeeping: **nothing leaves clean shelves on a wink or verbal promise!** Whether a factory mechanic needs 4 bolts or a wholesale driver loads 200 cartons of soap, controlled **Issuing Procedures** demand verified authorization (**Material Requisition Notes**, **Bills of Materials**, or **Sales Dispatch Orders**), accurate FIFO shelf picks, immediate Bin Card updates, and crisp counter sign-off!',
    definitions: [
      { term: 'Material Requisition Note (MRN)', meaning: 'Internal authorization voucher signed by a Department Supervisor directing the Storekeeper to issue specific items/quantities to a stated cost centre or job.' },
      { term: 'Bill of Materials (BOM) / Kitting List', meaning: 'Standard engineering recipe listing EVERY exact part and quantity needed to assemble 1 unit (or batch of 100 units) of a finished product—issued together neatly as one pre-packed **Kit**!' },
      { term: 'Material Return Note (to Store)', meaning: 'Credit slip raised when a workshop finishes a job with leftover unused good stock, transferring parts cleanly back onto Bin Cards and reducing job cost!' },
      { term: 'Material Transfer Note', meaning: 'Authorization slip used ONLY when moving materials directly from Job/Site A to Job/Site B without passing physically back through Store—vital so Accounts bills the right department!' },
      { term: 'Packing Slip / Delivery Dispatch Note', meaning: 'External shipping checklist matched to Sales Orders authorizing warehouse loaders to release finished customer goods onto outgoing trucks.' },
    ],
    formulas: [
      { label: 'Strict 5-Step Issue Gate Rule', expression: 'Signed MRN Check  ──▶  Check Qty & Auth Signature  ──▶  Pick Oldest Batch (FIFO/FEFO!)  ──▶  Update Bin Card LIVE  ──▶  Capture Receiver Counter-Sign!', notes: 'Wait: NEVER cross out or alter an approved MRN quantity upward—have the Supervisor issue a second slip or initial cleanly!' },
      { label: 'True Net Job Consumption', expression: 'Net Material Used on Job  =  MRNs Issued TO Job  −  Material Return Notes Back TO Store  (+/− Transfers!)', notes: 'Ignoring unused workshop leftovers exaggerates true production cost and breeds messy floor scrap!' },
    ],
    sections: [
      {
        heading: 'Running Smooth Internal Issues: MRNs, BOM Kitting & Transfers',
        paragraphs: [
          'Two streamlined paths keep workshops humming without chaos: for ad-hoc repairs, supervisors submit a **Material Requisition Note (MRN)** specifying `Date, Job/Dept Code, SKU, Description, Qty Requested, Authorized Signature`. For repetitive assembly lines (say assembling 50 solar streetlights!), Smart Stores use a **Bill of Materials (BOM)**—a master single sheet triggering pre-packed **Kitting Baskets** ready at 7:45 a.m. rather than 50 mechanics queuing separately for 12 tiny parts!',
          'Watch **Surplus Returns & Site Transfers**: if Carpenter A drew 20 litres of varnish yet used only 16, NEVER let 4 idle tins sit under a bench gathering dust! Raise a **Material Return Note** crediting his job back and restoring 4 litres cleanly to Store. And if Site A lends 10 bags cement straight to Site B nearby, log a **Material Transfer Note** immediately so Accounts bills Site B accurately!',
        ],
      },
      {
        heading: 'Authorized Signatory Checks, Counter Pick-Up & External Dispatches',
        paragraphs: [
          'Keep an up-to-date **Authorized Signatory Matrix** taped privately beside the Issue Window showing which supervisors may sign up to what Naira limit—an apprentice NEVER approves releasing a ₦400,000 pump! Always issue strictly across a barred/gated counter window (keeping unauthorized staff out of storage aisles!), check **FIFO/FEFO expiry** first, write `Qty Issued` clearly, get the **collector’s signature** upon handoff, and send copy #2 straight to Accounts Costing!',
          'External customer orders mirror identical discipline: verify **Sales Release Order / Credit Clearance** from Accounts FIRST (never load a blocked debtor truck!), check **Packing Slip**, and lock truck seals with **Driver + Security Gate Pass** sign-off!',
        ],
      },
    ],
    typesList: [
      { name: 'Ad-Hoc Material Requisition (MRN)', description: 'Single job/maintenance request signed by supervisor per need.', example: 'Maintenance requesting 2 ball bearings for Generator #1.' },
      { name: 'BOM Pre-Packed Kitting', description: 'Assembling an entire multi-item recipe beforehand against planned manufacturing batches.', example: 'Pre-kitting 100 phone boxes + chargers + manuals onto one pallet before shift start.' },
      { name: 'Return & Inter-Site Transfer Slips', description: 'Recording unused workshop leftovers sent back to Store OR lateral job-to-job transfers cleanly.', example: 'Logging Material Transfer Note shifting 15 pipes from Site A to Site B.' },
    ],
    characteristics: [
      'Maintain a signed specimen list (**Authorized Signatory Card**) at the store counter.',
      'Check **Accounts Credit Clearance** before dispatching finished credit sales onto delivery trucks.',
      'Always issue FIFO (oldest arrivals/nearest expiry first) unless engineering rules dictate otherwise.',
      'Both Giver (Storekeeper) and Receiver (Collector/Driver) sign on handoff—eliminating “I never collected it!” arguments.',
    ],
    advantages: [
      'Blocks unauthorized “back-door” stock handouts completely.',
      'BOM kitting cuts worker queue downtime across busy manufacturing mornings.',
      'Material Return & Transfer Notes protect true per-job cost accuracy for Accounts.',
    ],
    disadvantages: [
      'Letting mechanics walk straight inside racks picking parts themselves ruins bin counts within days.',
      'Shipping customer trucks without Finance credit clearance loads goods for defaulting buyers!',
      'Using smudged unnumbered scratch pads instead of serial MRNs invites lost costing records.',
    ],
    table: {
      title: 'Store Issuing & Movement Documents Comparison',
      headers: ['Document', 'Direction of Stock', 'Who Authorizes?', 'Effect on Store Bin Card'],
      rows: [
        ['Material Requisition (MRN)', 'Store ──▶ Workshop / Dept', 'Dept Supervisor / Foreman', 'DECREASES Bin Balance (−)'],
        ['Bill of Materials (BOM)', 'Store ──▶ Production Line Kit', 'Production Planner', 'Batch DECREASES all kit SKUs (−)'],
        ['Material Return Note', 'Workshop ──▶ Back to Store', 'Workshop Lead + Storekeeper', 'INCREASES Bin Balance (+)'],
        ['Material Transfer Note', 'Dept A ──▶ Direct to Dept B', 'Both Supervisors + Cost Clerk', 'No physical Bin change (Cost re-allocation!)'],
        ['Customer Dispatch / Gate Pass', 'Finished Store ──▶ Delivery Van', 'Sales + Credit Control!', 'DECREASES Finished Goods Bin (−)'],
      ],
    },
    diagram: {
      title: 'Controlled Counter-Gate Material Issue Workflow',
      ascii:
        '  [Collector + Signed MRN] ──▶ [Verify Auth Signature!] ──▶ [Pick FIFO + Update Bin Card]\n' +
        '                                                                        │\n' +
        '  [Accounts Costing Copy!] ◀── [Collector Signs Receipt!] ◀── [Hand Across Issue Hatch!]',
      description: 'Controlled counter-window sequence blocking unauthorized aisle entry while creating dual paper proof of handover.',
    },
    workedExamples: [
      {
        problem: 'A newly hired apprentice walks up to the Store Issue Hatch holding an MRN signed in pencil asking for **10 tins of industrial solvent**—only “10” looks strangely smudged from “1”! Identify TWO gate errors and resolve properly.',
        steps: [
          '1. **Pencil / Altered Erasures**: Never honour pencil requisitions or un-initialed altered quantities (`1 → 10`)!',
          '2. **Authorized Signatory Check**: Verify whether an apprentice holds authority to draw 10 hazardous solvent tins at all!',
          'Action: Hold issue politely, contact the listed **Department Supervisor** directly for a clean ballpoint/digital fresh MRN bearing verified signature.',
        ],
        answer: 'Refuse altered pencil MRN immediately; verify against the Authorized Signatory list and request a clean pen/digital supervisor requisition.',
      },
      {
        problem: 'Plumbing Crew A drew **30 PVC pipes** on MRN #401 for Project Alpha, installed **22**, carried **5 leftovers straight over to Project Beta**, and brought **3 unused pipes** back into Main Store! Which TWO slips correct Accounts and Store records?',
        steps: [
          'Raise a **Material Transfer Note** for **5 pipes** (`Project Alpha → Project Beta`) so Project Alpha isn’t overcharged and Project Beta absorbs its true 5-pipe cost!',
          'Raise a **Material Return Note** for **3 pipes** (`Project Alpha → Store`) restoring 3 physical pipes cleanly back onto the Store Bin Card!',
          'Verify net Project Alpha usage: `30 − 5 − 3 = 22 pipes ✓!`',
        ],
        answer: 'Issue a **Material Transfer Note (5 pipes Alpha→Beta)** and a **Material Return Note (3 pipes back to Store)**.',
      },
    ],
    keyPoints: [
      'Enforce strict counter-gate service: ZERO stock leaves without a valid authorized MRN, BOM, or Dispatch Note.',
      'Check signatures against an Authorized Signatory Matrix and reject altered or pencil slips.',
      'Use Bills of Materials (BOM) to pre-kit assembly shifts rapidly without long counter queues.',
      'Record unused returned stock via Material Return Notes and direct job swaps via Material Transfer Notes.',
      'Rotate shelf issues FIFO/FEFO, update Bin Cards immediately, and always capture collector sign-off.',
    ],
    topicSummary: 'Disciplined issuing relies on verified signatory MRNs, BOM pre-kitting, gated counter service, instant FIFO bin updates, collector signatures, and proper Return/Transfer notes for unused or shifted materials.',
    practiceQuestions: [
      { question: 'What is a Material Requisition Note (MRN), and what five key items appear on it?', answer: 'An authorized internal request directing store release; shows Date, Job/Dept Code, Item SKU & Description, Quantity, and Authorized Supervisor Signature (plus Collector Sign).', explanation: 'Core internal issue voucher.' },
      { question: 'Explain how a “Bill of Materials (BOM) Kitting” system speeds factory assembly lines.', answer: 'Consolidates all parts required for an assembly batch onto one master list so stores pre-pack complete shift kits before workers arrive, eliminating long individual queues.', explanation: 'Boosts production hours.' },
      { question: 'Differentiate cleanly between a Material Return Note and a Material Transfer Note.', answer: 'Material Return Note returns unused stock physically back from workshop to Store; Material Transfer Note shifts materials directly from Job A to Job B without touching Store.', explanation: 'Both keep job costing fair.' },
      { question: 'Why should Storekeepers hold a written Specimen Signature Card beside the issue window?', answer: 'Allows quick verification that MRNs bear genuine authorized supervisor signatures within spending limits rather than forged apprentice scribbles.', explanation: 'Blocks fake internal withdrawals.' },
      { question: 'Before releasing a finished wholesale lorry order on credit, which department must clear the Dispatch Note alongside Sales?', answer: 'Accounts / Credit Control—confirming the buyer hasn’t exceeded credit limits or bounced cheques.', explanation: 'Stops shipping goods to delinquent accounts.' },
      { question: 'Why must both Storekeeper and Collector sign upon physical handover at the hatch?', answer: 'Establishes undeniable joint proof that exact physical quantities actually changed hands cleanly.', explanation: 'Ends “never received it” claims.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'Second Term',
    order: 14,
    title: 'Stocktaking & Perpetual Inventory',
    summary: 'Periodic Annual Shut-Down Stocktaking vs Continuous Perpetual Cycle Counting, Independent Blind Audit Teams, Cut-Off Controls & Reconciling Stock Variances.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Think your Balance Sheet inventory figure is 100% real just because an Accounts spreadsheet prints `₦14,250,000`? Without physical verification, silent evaporation, rodent damage, unposted requisitions, and miscounted boxes leave paper books miles away from shelf truth! Comparing **Periodic Annual Stocktaking** against modern **Continuous Perpetual Cycle Counting** shows how top firms keep books **99%+ accurate all year round** without shutting operations down!',
    definitions: [
      { term: 'Stocktaking (Physical Stock Count)', meaning: 'Actual physical counting, weighing, or measuring of ALL items inside a store at a set date to verify real on-hand quantities and physical condition.' },
      { term: 'Periodic Stocktaking', meaning: 'Traditional year-end physical count freezing ALL receiving and dispatching for 1–3 days while teams count every shelf across the entire building simultaneously.' },
      { term: 'Perpetual Inventory System (plus Continuous Stocktaking)', meaning: 'Maintaining live continuous running Stock Ledger balances (`Open + GRNs − MRNs`) paired with **rolling daily/weekly small blind cycle counts** so every SKU is verified physically multiple times a year WITHOUT shutting doors!' },
      { term: 'Cut-Off Control', meaning: 'Strict boundary discipline during stocktaking freezing truck receipts and dispatches (or tagging late arrivals separately!) so physical counts never mismatch financial year-end sales/purchases!' },
      { term: 'Stock Variance / Shrinkage', meaning: 'Difference between Book Balance and actual Physical Count—requiring root-cause check before authorized adjustment (`Surplus` or `Deficiency/Shrinkage`).' },
    ],
    formulas: [
      { label: 'ABC Cycle Counting Frequency Plan', expression: 'Count Class A Quarterly/Monthly  ·  Class B Every 6 Months  ·  Class C Annually   =   Continuous High Accuracy Without Shut-Down!', notes: 'Instead of frantic 2-day December overtime chaos, count 15 SKUs calmly every Friday morning!' },
      { label: 'Stock Accuracy Percentage KPI', expression: 'Inventory Record Accuracy %  =  (Counted SKUs Within Tolerance ÷ Total SKUs Audited) × 100%', notes: 'Top warehouses target **≥ 98–99%** bin-to-book accuracy continuously!' },
    ],
    sections: [
      {
        heading: 'Periodic Annual Shut-Down Count vs. Perpetual Cycle Counting',
        paragraphs: [
          'Under classic **Periodic Stocktaking**, factories lock loading bays on Dec 30–31, paste pre-numbered count tags onto racks, and summon sleepy staff from Sales and HR to count 3,000 bins in two exhausting days! While useful legally for small retail shops, rushing 3,000 items once a year breeds hurried guesswork, stalls lucrative factory output, and hides theft for eleven whole months!',
          'Contrast **Perpetual Inventory + Continuous Cycle Counting**: live Bin & Ledger balances update daily, and an **independent audit pair** slips quietly into one aisle weekly counting just 20–30 selected SKUs **without closing doors**—checking **Class A** big-ticket items four times yearly! Variances surface swiftly inside days while memories and CCTV logs remain fresh!',
        ],
      },
      {
        heading: 'Executing Bulletproof Audits: Independent Counters, Blind Sheets & Cut-Off',
        paragraphs: [
          'Great stocktakes obey four golden rules: **1. Never Let the Storekeeper Count Alone**—pair a Storekeeper (who knows where boxes sit) with an **Independent Counter** from Accounts/Audit so nobody covers up shortages!; **2. Blind Count Sheets**—hide book quantities so counters truly count open boxes rather than rubber-stamping `100`!; **3. Strict Cut-Off**—stop movement during the bay count and clearly label any “Sold-Already-Invoiced” boxes set aside so they aren’t double-counted!; and **4. Recount Variances Promptly** before authorized manager sign-off!',
        ],
      },
    ],
    typesList: [
      { name: 'Periodic (Year-End) Stocktake', description: 'Whole-store freeze once yearly counting 100% of shelves simultaneously.', example: 'Supermarket closing Jan 1–2 for annual inventory audit.' },
      { name: 'Continuous Cycle Counting', description: 'Scheduled rolling blind counts of small ABC subsets weekly inside live operating stores.', example: 'Counting 25 high-value Class A electronic bins every Wednesday morning.' },
      { name: 'Surprise Spot Audit', description: 'Unannounced auditor walk-in verifying 5–10 sensitive pilferable items immediately.', example: 'Checking copper cables & diesel drums unannounced at month-end.' },
    ],
    characteristics: [
      'Physical stocktaking MUST always inspect **Condition** (dampness, rust, broken seals, expiry) alongside **Quantity**!',
      'Independent non-store personnel must conduct or co-verify counts (**Segregation of Duties**).',
      'Counting sheets carry pre-numbered controls and HIDE book balances (**Blind Sheets**).',
      'Beware **Cut-Off double-counting**: goods already invoiced to a buyer on Dec 31 awaiting driver pickup must sit tagged EXCLUDED from Closing Stock!',
    ],
    advantages: [
      'Continuous Cycle Counting eliminates costly multi-day factory shutdowns and year-end fatigue errors.',
      'Catches theft, unposted slips, and expiring stock within weeks instead of waiting 12 months.',
      'Acts as a strong psychological deterrent: store staff know auditors inspect bins weekly!',
    ],
    disadvantages: [
      'Annual Periodic shut-downs forfeit production sales and still suffer rushed miscounts.',
      'Weak Cut-Off discipline on Dec 31 inflates BOTH Sales revenue and Closing Stock simultaneously!',
      'Updating Ledger adjustments carelessly without finding root causes lets recurring mistakes persist.',
    ],
    table: {
      title: 'Periodic Stocktaking vs. Perpetual Inventory + Continuous Counting',
      headers: ['Dimension', 'Periodic Annual Stocktaking', 'Perpetual + Continuous Cycle Counting'],
      rows: [
        ['Frequency', 'Once (or twice) yearly across whole store', 'Rolling small weekly/monthly counts all year'],
        ['Business Disruption', 'Must freeze/close store 1–3 full days', 'Zero operational shutdown!'],
        ['Accuracy & Speed', 'Rushed tired teams prone to fatigue slips', 'Calm specialist focus → 98%+ accuracy'],
        ['Theft / Error Detection', 'Hidden up to 12 months!', 'Detected & investigated within days/weeks'],
        ['Cost Accounting Link', 'No mid-year book COGS until count finishes', 'Live daily COGS & Interim monthly accounts!'],
      ],
    },
    diagram: {
      title: 'Audit-Proof Blind Cycle Count & Cut-Off Shield',
      ascii:
        '  [Independent Auditor + Blind Sheet (No Book Qty!)] ──▶ [Counts Shelf + Marks Condition]\n' +
        '                                                                  │\n' +
        '  [Variance Investigation & Sign-Off!] ◀── [Compare vs Book Ledger (Cut-Off Checked!)]',
      description: 'Independent blind verification workflow uniting physical counting, quality inspection, and cut-off discipline.',
    },
    workedExamples: [
      {
        problem: 'During a Dec 31 stocktake, a cement depot sells and invoices **100 bags** to Builder Z on Dec 31 afternoon (Cash/Debtors updated), and Builder Z asks to collect them on Jan 2. The audit team forgets to tag those 100 bags and counts them INSIDE Dec 31 Closing Stock! What double distortion hits the Income Statement?',
        steps: [
          'Those 100 bags already belong legally to Builder Z and already sit inside **2025 Sales Revenue**!',
          'Counting them again inside Dec 31 Closing Inventory artificially lowers 2025 COGS and **OVERSTATES Gross & Net Profit twice** (**Cut-Off Error**)!',
        ],
        answer: 'Broken Cut-Off double-counts profit! Quarantine paid-awaiting-pickup customer goods clearly tagged **“SOLD — DO NOT INCLUDE IN STOCKTAKE.”**',
      },
      {
        problem: 'A distributor closes its entire 4,000-SKU warehouse for 3 days every December losing ₦4 million in missed holiday sales, yet still finds huge clerical variances every January. Recommend a better perpetual system.',
        steps: [
          'Transition to **Perpetual Inventory + ABC Continuous Cycle Counting**.',
          'Count Class A fast-movers monthly, Class B quarterly, and Class C annually in calm 30-minute morning slots with zero shut-down and independent blind counters!',
        ],
        answer: 'Replace 3-day December shut-downs with **Perpetual Inventory + Rolling ABC Cycle Counting**—saving ₦4m lost sales and boosting accuracy continuously.',
      },
    ],
    keyPoints: [
      'Stocktaking verifies BOTH physical quantities AND physical condition/expiry on shelves.',
      'Periodic Stocktaking closes stores once yearly; Perpetual Inventory + Continuous Cycle Counting verifies subsets smoothly all year with zero shutdown.',
      'Use independent counters, Blind Count sheets (book balances hidden!), and pre-numbered tags.',
      'Enforce strict Cut-Off rules on Dec 31 so already-invoiced goods awaiting customer pickup are NEVER counted in Closing Stock.',
      'Investigate every variance root cause before seeking manager approval to adjust ledgers.',
    ],
    topicSummary: 'Effective stocktaking pairs independent blind counts and rigorous Dec 31 cut-off discipline with continuous ABC cycle counting—eliminating costly shutdowns, early theft, and double-counted profit errors.',
    practiceQuestions: [
      { question: 'Differentiate cleanly between Periodic Stocktaking and Perpetual Inventory with Continuous Counting.', answer: 'Periodic freezes operations once/twice yearly to count 100% of shelves at once; Perpetual maintains live daily book balances verified rolling year-round via small blind cycle counts without shutting down.', explanation: 'Speed vs Annual freeze.' },
      { question: 'Why should an external/Accounts clerk join counts rather than letting the Storekeeper count alone?', answer: 'Segregation of duties prevents a Storekeeper hiding theft or lost paperwork behind fake sheet numbers.', explanation: 'Independent accountability.' },
      { question: 'What is “Cut-Off” during year-end stocktaking, and why does ignoring it distort profit?', answer: 'Separating pre-year-end receipts/sales strictly from post-year-end moves; counting already-invoiced goods awaiting customer pickup inflates Closing Stock and overstates Net Profit.', explanation: 'Matches revenue and COGS cleanly.' },
      { question: 'Why must Blind Count sheets leave expected Book Quantities blank for auditors?', answer: 'Seeing `100` printed encourages lazy visual guessing instead of genuinely opening cartons and counting exact units.', explanation: 'Uncovers subtle hidden shortages.' },
      { question: 'Name two physical things auditors inspect besides merely counting units during a stocktake.', answer: 'Packaging moisture/breakage damage and approaching/expired shelf-life dates (plus slow obsolete dust!).', explanation: 'Damaged stock requires NRV markdown.' },
      { question: 'How does ABC Cycle Counting prioritize audit effort cleanly?', answer: 'Counts high-value Class A items frequently (monthly/quarterly), Class B semi-annually, and low-value Class C once yearly.', explanation: 'Concentrates audit hours on maximum Naira risk.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'Second Term',
    order: 15,
    title: 'Handling Discrepancies & Shrinkage',
    summary: 'Diagnosing Inventory Variances (Clerical Posting Slips, Unrecorded Issues, Natural Evaporation/Breakage vs Pilferage & Shoplifting), Investigation Protocol & Shrinkage Prevention.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Discovering that the Store Book claims **200 cartons** while empty concrete stares back with only **175 cartons** hits every Store Manager’s stomach hard! Jumping angrily to arrest the nearest cleaner wastes goodwill if a forgot-to-post MRN sits inside Accounts—yet ignoring chronic missing tins bankrupted thousands of supermarkets through silent **Shrinkage**! Knowing how to compute **Shrinkage %**, diagnose root causes calmly, and seal leaks protects profits fairly.',
    definitions: [
      { term: 'Inventory Discrepancy (Variance)', meaning: 'Any unexplained surplus or shortage gap between Physical Shelf Count and Stock Book Balance (`Variance = Physical Count − Book Balance`).' },
      { term: 'Shrinkage', meaning: 'Cumulative loss of sellable/usable inventory between purchase receipt and final sale/issue caused by **employee pilferage, shoplifting, vendor short-weights, spoilage, breakage, or admin errors**.' },
      { term: 'Normal vs. Abnormal Loss', meaning: 'Normal Loss = unavoidable physical shrinkage (petrol evaporation, drying grain weight loss, flour dusting ~0.5–1% within tolerance); Abnormal Loss = avoidable theft, flood rot, truck smash, or arson!' },
      { term: 'Stock Adjustment Voucher', meaning: 'Formal senior-approved write-off/write-on journal document correcting Ledger balances ONLY AFTER root-cause investigation finishes—NEVER authored by the Storekeeper alone!' },
      { term: 'Shrinkage Rate %', meaning: 'Percentage of sales/stock lost silently: `(Total Shrinkage Value ₦ ÷ Total Sales or Stock Available ₦) × 100%`.' },
    ],
    formulas: [
      { label: 'Classic Shrinkage Rate Formula', expression: 'Shrinkage Value (₦) = Book Stock − Physical Stock   |   Shrinkage % = (Shrinkage ₦ ÷ Total Sales or Stock ₦) × 100%', notes: 'Healthy retail/warehouses battle aggressively to keep Shrinkage strictly **below 1–1.5%**!' },
      { label: 'Four-Step Variance Diagnostic Order', expression: '1. Recount Physical Shelf!  →  2. Check Unposted GRN/MRNs & Unit Mix-ups!  →  3. Check Normal Evaporation/Damage  →  4. Audit Theft & Gate Security!', notes: 'Over half of shock “missing stock” alerts turn out to be clerical paper slips—ALWAYS recount and check paperwork BEFORE accusing staff!' },
    ],
    sections: [
      {
        heading: 'Investigating Book-vs-Physical Variances Calmly Before Pointing Fingers',
        paragraphs: [
          'The moment a cycle count reveals `-25 cartons`, disciplined managers follow a cool forensic checklist rather than shouting: **Step 1: Physical Recount & Adjacent Bins**—did someone count cartons (`×12`) as single pieces, or mis-slot 25 cartons neatly onto Rack B3 right next door?! **Step 2: Paperwork Audit**—inspect unposted **GRNs, MRNs, Returns, and Unit Conversions** (e.g., LPO ordered **20 dozens = 240 pieces**, clerk entered `20`!!); **Step 3: Natural Wastage**—check volatile fuel evaporation, moisture shrinkage, or swept broken bottle logs.',
          '**Step 4: Security Investigation**—if genuine stock vanished cleanly, pull CCTV dock footage, cross-check gate passes, check whether broken fences or loose back-door keys enabled staff/driver collusion, and present verified facts before requiring formal **Management Stock Adjustment Write-Off**!',
        ],
      },
      {
        heading: 'Proven Shields Stopping Pilferage, Shoplifting & Paper Leakage',
        paragraphs: [
          'Across wholesale warehouses and supermarkets alike, prevention crushes late detective hunts: **enforce Blind Receiving**, **restrict warehouse aisle entry strictly to badged store staff** (lock bag/cloak lockers outside Store doors!), **install CCTV covering receiving bays, blind aisles & exit gates**, lock ultra-attractive small items (**phones, razor blades, expensive lubricants**) inside **Security Cages**, inspect outgoing delivery vans against **Gate Passes**, rotate **surprise spot counts**, and foster fair respectful pay & clear ethics!',
        ],
      },
    ],
    typesList: [
      { name: 'Clerical & Unit-of-Measure Discrepancies', description: 'Transposed digits (`54` vs `45`), counting cartons vs pieces, unposted GRNs/MRNs, wrong SKU picked.', example: 'Issuing `SKU-BLUE` physically while subtracting `SKU-BLACK` on the Bin Card (creates −10 Black & +10 Blue simultaneously!).' },
      { name: 'Physical / Normal Process Shrinkage', description: 'Moisture dry-out in grains, volatile petrol evaporation, tiny pouring spills within tolerated norms.', example: '0.5% evaporative loss across unsealed petrol tanks in 38°C afternoon sun.' },
      { name: 'Theft, Collusion & Vendor Shortages', description: 'Employee pilferage, customer shoplifting, delivery driver collusion, fake damaged write-offs.', example: 'Driver slipping 3 extra bags onto lorry while distracting gate guard!' },
    ],
    characteristics: [
      'A simultaneous `+10` surplus in Item A and `-10` shortage in similar Item B nearly always proves a **picking/posting mix-up**!',
      'Storekeepers MUST NEVER possess authority to sign their own shortage write-offs (hides theft easily!).',
      'Unit-of-Measure errors (Boxes vs Pieces vs Kilograms) rank #1 among silent warehouse book discrepancies.',
      'Transparent fair audits + CCTV + sealed waste-disposal checks deter collusion rapidly.',
    ],
    advantages: [
      'Step-by-step variance checking avoids unfairly firing innocent clerks over simple paperwork lags.',
      'Tracking Shrinkage % monthly exposes rising theft rings early before losses crush annual profits.',
      'Restricting back-door dock access and banning private bags inside racks slashes internal pilferage sharply.',
    ],
    disadvantages: [
      'Writing off shortages routinely with zero investigation teaches dishonest staff nobody watches the store!',
      'Publicly accusing workers before recounting racks destroys morale and risks defamation suits.',
      'Under-investing in basic CCTV, gate checks, or cages invites chronic silent loss.',
    ],
    table: {
      title: 'Diagnosing Real Discrepancy Clues & Corrective Fixes',
      headers: ['Observed Clue', 'Probable Root Cause', 'Targeted Preventive Action'],
      rows: [
        ['`+12` Size M shirts & `−12` Size L shirts', 'Swapped SKU pick / wrong column post', 'Recount both sizes; barcode-scan all issues!'],
        ['Book says `240` pcs; Shelf holds `20` packs', 'Unit-of-Measure slip (1 pack = 12 pcs!)', 'Label Bin Card prominently: “UNIT = PACK OF 12”'],
        ['Frequent missing tins right by back gate', 'Employee/driver back-door pilferage', 'Lock rear gate; lock personal bags outside; add CCTV'],
        ['0.4% grain bag weight drop over dry harmattan', 'Normal moisture evaporation loss', 'Seal breathable bags cool; allow ≤0.5% normal tolerance'],
      ],
    },
    diagram: {
      title: 'Four-Gate Variance Resolution Protocol',
      ascii:
        '  [Variance Found!] ─▶ 1. Recount Bin & Neighbour Racks ─▶ 2. Check Unposted MRNs & Units!\n' +
        '                                                                     │\n' +
        '  [Manager Write-Off & Security Fix!] ◀── 4. CCTV/Gate Audit ◀── 3. Check Normal Loss?',
      description: 'Forensic ladder ensuring clerical typos and picking swaps clear cleanly before launching theft investigations and manager write-offs.',
    },
    workedExamples: [
      {
        problem: 'A supermarket reports Opening Stock ₦2,000,000, Purchases ₦8,000,000, Closing Book Stock should equal **₦2,200,000**, yet Physical Stocktake counts only **₦1,900,000** against **₦10,000,000** Annual Sales. Compute Shrinkage (₦) and Shrinkage Rate (% of Sales), and advise!',
        steps: [
          'Shrinkage Value = Book Stock (2,200,000) − Physical Stock (1,900,000) = **₦300,000** missing!',
          'Shrinkage Rate % = `(300,000 ÷ 10,000,000) × 100%` = **3.0% of Sales**!',
          'Compare against healthy retail target (≤1.0–1.5%): **3.0% is dangerously high**—audit high-value shelf CCTV, cashier voids, blind receiving, and unposted staff wastage immediately!',
        ],
        answer: 'Shrinkage = **₦300,000 (3.0% of Sales)**—critically above normal 1.5% ceiling; audit receiving, voided tills, and shelf security urgently.',
      },
      {
        problem: 'An electronics Bin Card reads **120 chargers**, physical count finds **10 dozen**, or wait—Bin Card reads **10**, physical shelf holds **120**, and accounts ledger shows **₦120,000**! Identify the Unit-of-Measure mistake cleanly.',
        steps: [
          '1 dozen = 12 single pieces (`10 dozens = 120 individual chargers`).',
          'Storekeeper logged “10” (dozens) while Accounts/MRNs subtract single pieces, causing chaotic negative/false balances.',
        ],
        answer: 'Unit-of-Measure mismatch (**Dozens vs Individual Pieces**); standardize EVERY GRN, Bin Card, and MRN onto ONE uniform Stocking Unit of Measure.',
      },
    ],
    keyPoints: [
      'Always recount racks, check neighbouring bins, audit unposted GRNs/MRNs, and check Unit-of-Measure conversions BEFORE blaming theft.',
      'Separate Normal unavoidable shrinkage (e.g., <0.5% dry evaporation) from Abnormal theft, breakage, or flood rot.',
      'Never permit Storekeepers to authorize their own shortage write-offs—require independent Senior/Audit sign-off.',
      'Fight pilferage at root: blind receiving, gated counter access, external bag lockers, CCTV, Security Cages, and Gate Passes.',
      'Monitor Shrinkage % routinely (`Shrinkage ₦ ÷ Sales ₦`) keeping rates strictly low.',
    ],
    topicSummary: 'Investigating discrepancies systematically separates clerical unit-of-measure or posting swaps from true pilferage—enabling fair Stock Adjustments backed by strong gate, CCTV, and cage anti-shrinkage controls.',
    practiceQuestions: [
      { question: 'Define Inventory Shrinkage and name four distinct causes.', answer: 'Silent loss of recorded stock before sale/use; caused by employee pilferage, customer shoplifting, supplier short-deliveries, physical spoilage/breakage, and admin errors.', explanation: 'Directly erodes Net Profit.' },
      { question: 'Distinguish cleanly between Normal Loss and Abnormal Loss in Store Management.', answer: 'Normal Loss is unavoidable minor physical shrinkage inherent to materials (petrol evaporation, drying grain weight); Abnormal Loss is preventable theft, fire, or careless smash.', explanation: 'Abnormal losses require urgent control fixes.' },
      { question: 'List the four calm diagnostic steps before accusing store staff of stealing missing units.', answer: '1. Physical recount + check adjacent shelves; 2. Audit unposted GRNs/MRNs & Unit-of-Measure conversions; 3. Check normal wastage/breakage logs; 4. Review CCTV/gate security.', explanation: 'Eliminates false accusations over clerical errors.' },
      { question: 'If Book Stock = ₦1,500k, Physical Stock = ₦1,350k, and Total Sales = ₦7,500k, calculate Shrinkage ₦ and Shrinkage % of Sales.', answer: '₦150,000 Shrinkage; 2.0% of Sales (`150,000 ÷ 7,500,000 × 100%`).', explanation: 'Above optimal 1.5% threshold.' },
      { question: 'Why should an audit report showing `+15 Green Caps` and `−15 Blue Caps` trigger a label check rather than a police report?', answer: 'Equal opposite variances on identical sibling SKUs strongly indicate a simple picking/posting colour swap rather than theft.', explanation: 'Barcode scanning fixes this swiftly.' },
      { question: 'State three physical anti-pilferage safeguards inside a busy store.', answer: 'Mandatory personal bag lockers outside store doors, wire Security Cages for high-value tiny parts, and strict Gate Pass truck inspection checks.', explanation: 'Removes effortless concealment opportunities.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'Second Term',
    order: 16,
    title: 'Material Handling Equipment',
    summary: 'Selecting Mechanical & Manual Handling Tools (Hand Trolleys, Pallet Jacks, Counterbalance Forklifts, Reach Trucks, Conveyors, Cranes), Safety Rules & Cost-Efficiency.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Forcing warehouse labourers to carry 50-kg cement sacks manually up rickety wooden ladders destroys spines, drops breakable crates, and crawls at turtle speed! **Material Handling Equipment (MHE)**—from humble two-wheel **Sack Trucks & Hand Pallet Jacks** right up to towering **Reach Trucks & Belt Conveyors**—multiplies safe throughput, reaches tall vertical racks effortlessly, and spares human backs!',
    definitions: [
      { term: 'Material Handling', meaning: 'Safe, economical short-distance movement, lifting, loading, stacking, and protection of goods inside factories, docks, and warehouses.' },
      { term: 'Unit Load / Palletization', meaning: 'Bundling dozens of loose small cartons firmly onto ONE standardized flat pallet (wrap-filmed!) so a pallet jack or forklift moves 1,000 kg cleanly in one single lift!' },
      { term: 'Hand Pallet Jack (Pump Truck)', meaning: 'Manual hydraulic wheeled fork gliding gently underneath standard wooden/plastic pallets to lift and roll 1–2 tonnes smoothly across flat floors with zero fuel!' },
      { term: 'Counterbalance Forklift vs. Reach Truck', meaning: 'Counterbalance Forklift handles heavy yard & lorry-loading work with a heavy rear counterweight (needs wide 3.5 m+ aisles); **Reach Truck** pulls forks backward compactly inside narrow 2.5 m aisles to stack high up 8–10 m indoor racks!' },
      { term: 'Conveyor System (Gravity Roller / Powered Belt)', meaning: 'Fixed horizontal or inclined track gliding cartons steadily along high-volume packing and lorry-loading lines without carrying a single box by hand!' },
    ],
    formulas: [
      { label: 'Core Material Handling Golden Rule', expression: 'NEVER Lift Manually What Wheels Can Roll!   +   Handle Whole PALLETS (Unit Loads), Not Single Loose Tins!', notes: 'Moving one wrapped pallet of 60 cartons cuts 60 handling trips down to ONE safe lift!' },
      { label: 'Forklift Safety Triad', expression: 'Rated Load Limit Checked  +  Travel Forks LOW (~15 cm) + Horn at Blind Corners  +  NO Riders on Forks!', notes: 'Driving fast with raised heavy forks flips tall forklifts sideways fatally around corners!' },
    ],
    sections: [
      {
        heading: 'Matching Right Handling Hardware to Store Size, Aisle Width & Cargo',
        paragraphs: [
          'Not every small provision store needs a ₦25 million diesel forklift! Match MHE smartly to layout and floor: **1. Hand Sack Trucks & Platform Trolleys** manoeuvre 50–250 kg cleanly through narrow retail corridors; **2. Hydraulic Hand Pallet Jacks** lift 2,000 kg flat-floor pallets silently for pennies; **3. Electric Stackers & Narrow-Aisle Reach Trucks** climb 6–10 m vertically inside clean indoor racks without polluting closed air with smoky diesel fumes (remember: **use Electric MHE strictly indoors, never smoky diesel forklifts inside unventilated food/pharma rooms!**).',
          'Outdoors on rough gravel or lorry loading docks, rugged **Diesel/LPG Counterbalance Forklifts**, **Overhead Gantry Cranes** (for steel coils!), and **Gravity Roller Conveyors** slide heavy loads off trailers swiftly!',
        ],
      },
      {
        heading: 'Warehouse Floor Ergonomics, Maintenance & Forklift Safety Rules',
        paragraphs: [
          'Safe MHE multiplies productivity only under strict operator rules: train and **license operators formally** (never let untrained casual hands drive forklifts!), inspect brakes, hydraulic hoses, tyres, and battery acid daily before shifts, respect each plate’s **Maximum Rated Load Centre** (never counter-balance overloaded forks by letting two workers stand on the rear engine hood!!), keep pedestrians strictly separated via bright yellow walkways + safety vests, **sound horns at blind rack corners**, travel with forks **low (15 cm above floor)** and tilted slightly back, and **NEVER lift people standing directly onto bare wooden pallets** without a bolted safety cage!',
        ],
      },
    ],
    typesList: [
      { name: 'Manual Wheeled & Hydraulic Tools', description: 'Two-wheel sack barrows, 4-wheel platform carts, hydraulic hand pallet jacks.', example: 'Gliding a 1,200-kg rice pallet effortlessly along smooth warehouse epoxy floors.' },
      { name: 'Powered Lifting & High-Rack Trucks', description: 'Counterbalance Forklifts (outdoor/dock), Narrow-Aisle Reach Trucks (high indoor bays), Electric Stackers.', example: 'Electric Reach Truck lifting frozen pallets cleanly 8 metres high in tight Cold Room!' },
      { name: 'Fixed Flow & Heavy Hoists', description: 'Gravity roller conveyors, powered belt loaders, overhead bridge/gantry cranes.', example: 'Roller chute feeding packed beverage boxes straight into delivery vans.' },
    ],
    characteristics: [
      'Unitizing goods onto standard pallets slashes truck loading time from 4 hours down to 25 minutes.',
      'Electric/battery forklifts MUST replace smoky diesel units inside enclosed food, cold, and pharma stores.',
      'Hydraulic pallet jacks work ONLY on smooth level floors—steep ramps or cracked gravel jam tiny front wheels!',
      'Lower forks completely flat onto the floor whenever parking an unattended forklift.',
    ],
    advantages: [
      'Cuts worker back injuries, dropped-box breakages, and turnaround loading times dramatically.',
      'Unlocks towering vertical air space (stacking 4–5 racks high instead of cramped floor-only piles!).',
      'Standardized pallet unit loads integrate seamlessly with ABC cycle counting and barcode tags.',
    ],
    disadvantages: [
      'Smoky diesel forklifts inside closed food warehouses contaminate aroma and poison indoor air with CO!',
      'Untrained reckless speeding collapses heavy steel pallet racks like dominoes.',
      'Smooth floor maintenance costs climb if cheap hard steel tyres gouge soft concrete surfaces.',
    ],
    table: {
      title: 'Choosing Safe Material Handling Equipment by Store Task',
      headers: ['Equipment', 'Power / Aisle Need', 'Best Warehouse Role', 'Top Safety Watch-Out'],
      rows: [
        ['Sack Truck / Platform Cart', 'Manual · Narrow ≤1.2 m', '2–5 bags, retail cartons, short lifts', 'Secure top strap; push heavy carts rather than pulling blindly'],
        ['Hand Pallet Jack', 'Manual hydraulic · Flat floor', '1–2 tonne palletized floor moves', 'Never ride like a scooter; zero steep ramps!'],
        ['Electric Reach Truck', 'Battery · Narrow 2.5–2.8 m', 'High indoor racks (6–10 m), food/cold rooms', 'Keep overhead guard clear; charge batteries in vented bay'],
        ['Counterbalance Forklift', 'Diesel/LPG/Elec · Wide 3.5 m+', 'Outdoor yards, dock loading/unloading lorries', 'No diesel fumes indoors; forks LOW; zero riders!'],
        ['Conveyor / Gantry Crane', 'Gravity / Electric Fixed', 'Continuous bottling lines / heavy steel coils', 'Emergency stop switches; NEVER walk under suspended crane loads!'],
      ],
    },
    diagram: {
      title: 'Pallet Unit Load & Safe Low-Fork Travel Posture',
      ascii:
        '  UNSAFE:  Forks raised high 2m while turning fast! ──▶ HIGH CENTRE OF GRAVITY TIPS OVER!\n' +
        '  SAFE:    Load strapped flat on Pallet + Forks LOW (~15 cm) + Mast tilted back slightly + Horn!',
      description: 'Stability contrast showing why travelling with heavy loads suspended high off the floor risks sudden lateral tip-over.',
    },
    workedExamples: [
      {
        problem: 'A sealed indoor pharmaceutical warehouse installs tall 7-metre steel racks with narrow **2.6-metre aisles** and buys a cheap smoky **Diesel Counterbalance Forklift** rated at 3.5 m turning radius! Spot THREE immediate failures.',
        steps: [
          '1. **Toxic Exhaust**: Diesel soot and Carbon Monoxide choke workers inside sealed pharma air and contaminate medicines!',
          '2. **Aisle Crash**: A 3.5 m turning Counterbalance Forklift physically jams and smashes upright posts inside a 2.6 m aisle!',
          'Correct equipment: **Battery-Electric Narrow-Aisle Reach Truck** (zero fumes + tight ~2.5 m aisle reach up to 7+ m!).',
        ],
        answer: 'Diesel emissions contaminate sealed air and 3.5 m turn smashes 2.6 m racks; deploy a zero-emission **Electric Narrow-Aisle Reach Truck**.',
      },
      {
        problem: 'To reach a 5-metre high bulb, two store boys ask a forklift driver to lift them upward standing loose atop a bare wooden pallet raised on steel forks! Why must safety supervision stop this instantly?',
        steps: [
          'Loose wooden pallets slide or snap unevenly on forks with zero guardrails, causing fatal 5-metre concrete drops!',
          'Wait: changing high fixtures requires a rated **scaffolding tower/scissor lift** or a **bolted certified safety work-cage** locked firmly onto fork heels!',
        ],
        answer: 'Strict safety ban—NEVER lift people on bare unguarded pallets; use a stable ladder/scaffold or certified bolted safety cage.',
      },
    ],
    keyPoints: [
      'Unitizing cartons onto standard pallets turns slow individual box handling into rapid single-lift efficiency.',
      'Match MHE cleanly: Hand Pallet Jacks for flat short hauls, Electric Reach Trucks for tight high indoor aisles, Diesel Counterbalance outdoors, Conveyors for nonstop lines.',
      'Ban smoky diesel forklifts inside enclosed food, cold-chain, and pharmaceutical storage rooms.',
      'Never overload rated fork capacities, never stand workers atop bare pallets, travel with forks ~15 cm low, and sound horns at corners.',
      'Maintain bright pedestrian walkway separation, daily pre-shift brake/tyre checks, and ventilated battery-charging zones.',
    ],
    topicSummary: 'Thoughtful Material Handling Equipment—combining palletized unit loads, narrow-aisle electric reach trucks, dock forklifts, hand jacks, and rigid operator safety rules—eliminates back injuries while doubling store speed and vertical capacity.',
    practiceQuestions: [
      { question: 'Explain “Unit Load / Palletization” and name two clear warehouse gains.', answer: 'Securing multiple cartons onto one standardized pallet moved in a single lift; cuts lorry load/unload hours drastically and shields bottom cartons off damp floors.', explanation: 'Foundation of modern logistics.' },
      { question: 'Differentiate between a Counterbalance Forklift and a Narrow-Aisle Reach Truck.', answer: 'Counterbalance carries a rear counterweight for wide outdoor/dock work (3.5 m+ aisles); Reach Trucks pull forks compactly inward to lift high (6–10 m) inside narrow 2.5 m indoor aisles.', explanation: 'Saves ~30% floor aisle space indoors.' },
      { question: 'Why MUST diesel/petrol forklifts be banned inside sealed cold rooms and food warehouses?', answer: 'Exhaust emits toxic Carbon Monoxide and soot that suffocate workers indoors and taint food/pharma packaging.', explanation: 'Deploy battery-electric equipment indoors.' },
      { question: 'List four non-negotiable safety rules for forklift operators.', answer: 'Carry valid certification/training, keep forks ~15 cm low while driving, sound horn at blind intersections, and strictly forbid passengers/standing on forks or bare pallets.', explanation: 'Prevents tip-overs and fatal falls.' },
      { question: 'Why are Hydraulic Hand Pallet Jacks ineffective on rocky dirt yards or steep hills?', answer: 'Tiny hard load rollers jam instantly on gravel/cracks, and heavy pallet inertia rolls uncontrollably down steep ramps lacking powered brakes.', explanation: 'Reserve for smooth flat concrete floors.' },
      { question: 'Give one safety check required around overhead battery-charging stations and gantry cranes.', answer: 'Keep battery charging bays well-ventilated (hydrogen gas sparks!) with eye-wash kits; never walk underneath suspended gantry crane loads.', explanation: 'Eliminates fire/crush accidents.' },
    ],
  },
];
