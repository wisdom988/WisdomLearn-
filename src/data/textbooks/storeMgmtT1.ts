import type { ExtraSubjectTopic } from '../../types';

export const STORE_MGMT_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-store-mgmt-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'First Term',
    order: 1,
    title: 'Storekeeping & Inventory Functions',
    summary: 'Core Concept of Storekeeping & Inventory Control, Balancing Production Continuity vs Tied-Up Capital, Types of Stock (Raw, WIP, Finished, MRO) & Cost Trade-Offs.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Think of a bustling bread bakery whose oven stands silent at 9 a.m. just because flour ran out—or a warehouse stacked so recklessly high with dusty excess bags that weevils chew through ₦2 million worth of capital! **Storekeeping & Inventory Control** acts as the vital shock absorber between suppliers, factory lines, and hungry customers—holding just the right stock, safely protected, accurately counted, and issued on cue.',
    definitions: [
      { term: 'Storekeeping', meaning: 'Physical custody, safe receiving, systematic arrangement, preservation, and controlled issuing of raw materials, components, tools, and finished goods inside a store.' },
      { term: 'Inventory (Stock)', meaning: 'Idle physical economic resources held awaiting use or sale—spanning **Raw Materials, Work-in-Progress (WIP), Finished Goods, and MRO Supplies** (Maintenance, Repair, Operations).' },
      { term: 'Stock-Out', meaning: 'Running completely dry of a needed item—halting factory assembly lines, cancelling customer sales, and forcing expensive emergency rush buys.' },
      { term: 'Carrying (Holding) Cost', meaning: 'Expenses tied up simply storing stock—warehouse rent, tied-up interest capital, cold-room electricity, insurance, pilferage, and spoilage/obsolescence.' },
      { term: 'Inventory Turnover', meaning: 'Number of times average store inventory sells out and replaces itself within a year (`COGS ÷ Average Inventory`).' },
    ],
    formulas: [
      { label: 'Core Inventory Balance Goal', expression: 'Avoid BOTH  Stock-Outs (Lost Sales & Idle Machines!)   AND   Overstocking (Tied Cash & Rot!)', notes: 'Great storekeepers balance crisp service availability against minimum holding cost!' },
      { label: 'Four Classic Inventory Classes', expression: 'Raw Materials  +  Work-in-Progress (WIP)  +  Finished Goods  +  MRO Supplies (Spares/Lubricants/Cleaning)', notes: 'Wait: MRO spare belts aren’t sold directly to buyers—yet one missing ₦5k bearing stalls a ₦20m plant!' },
    ],
    sections: [
      {
        heading: 'Balancing Stock Availability Against Carrying & Ordering Costs',
        paragraphs: [
          'Every business faces a classic economic tug-of-war inside its storeroom: holding **tiny stock batches** cuts storage rent and spoilage, yet sends buyers ordering constantly (**high Ordering Cost**) and triggers painful **Stock-Outs** whenever port deliveries delay! Conversely, packing ceilings tight with 12 months’ supply looks “safe,” yet drains scarce bank cash (**opportunity cost**), balloons **Carrying Costs** (insurance, cool AC, security guards), and exposes perishable items to rot, pests, or sudden fashion obsolescence.',
          'Therefore, smart store management continuously guards **accuracy, preservation, speedy issue, and economic stock cushions**—so factories never pause and working capital flows free!',
        ],
      },
      {
        heading: 'Four Essential Types of Stock Held Across Supply Chains',
        paragraphs: [
          'In a Nigerian bottling factory or garment workshop, stock sits in four distinct buckets: **1. Raw Materials** (sugar, PET preforms, flour, cloth bolts bought from vendors waiting for mixing/cutting); **2. Work-in-Progress (WIP)** (partially stitched shirts or fermenting dough mid-process on factory floors); **3. Finished Goods** (labelled, packed crates awaiting retail dispatch); and **4. MRO Supplies** (Maintenance, Repair & Operations spare bearings, machine oil, lightbulbs, packing tape keeping production alive smoothly!).',
        ],
      },
    ],
    typesList: [
      { name: 'Raw Materials & Components', description: 'Unprocessed inputs, ingredients, or sub-assemblies awaiting factory transformation.', example: '50-kg cocoa sacks, steel rods, unprinted PET bottle blanks.' },
      { name: 'Work-in-Progress (WIP)', description: 'Half-completed items sitting between machines/workstations during production.', example: 'Unvarnished wooden chairs waiting in the spray-booth drying queue.' },
      { name: 'Finished Goods & MRO', description: 'Salable packaged goods ready for dispatch PLUS spare belts, oils, and safety gloves keeping machines humming.', example: 'Crates of malt drinks (Finished) + spare conveyor belt (MRO).' },
    ],
    characteristics: [
      'Stock represents real cash temporarily frozen in physical form—treat every box like stacked banknotes!',
      'A Stock-Out of one cheap MRO spare screw can halt an entire ₦50 million factory shift.',
      'High Inventory Turnover typically improves freshness and lowers cash lock-up cleanly.',
      'Clean receiving + bin cards + secure issue gates unite custody with real accountability.',
    ],
    advantages: [
      'Prevents costly factory downtime and lost urgent customer orders via buffer cushions.',
      'Unlocks supplier bulk/seasonal harvest discounts safely when perishability permits.',
      'Protects production schedules cleanly during supplier strikes or port customs delays.',
    ],
    disadvantages: [
      'Overstocking locks up scarce Working Capital that could settle salaries or expand stores.',
      'Unmonitored dark damp corners invite termites, mould, rust, and silent staff pilferage.',
      'Blind guesswork reorders buy more slow dead items while hot sellers sit out of stock!',
    ],
    table: {
      title: 'Overstocking vs. Understocking Risks in Store Operations',
      headers: ['Risk Dimension', 'Excess Overstocking', 'Chronic Understocking (Stock-Out)'],
      rows: [
        ['Cash Flow / Capital', 'Cash frozen inside idle dusty shelves', 'Cash available, yet missed sales shrink revenue!'],
        ['Storage & Spoilage', 'High warehouse rent, rust, rot, expiry', 'Low holding rent, low warehouse congestion'],
        ['Ordering & Rush Fees', 'Few big bulk orders (lower transport/unit)', 'Expensive rush air-freight & frequent small orders'],
        ['Customer Loyalty', 'Instant shipping until shelf items turn stale', 'Frustrated customers jump immediately to rivals!'],
      ],
    },
    diagram: {
      title: 'Economic Inventory Tug-of-War',
      ascii:
        '  [UNDERSTOCKING!] ◀────────── OPTIMAL STORE BALANCE ──────────▶ [OVERSTOCKING!]\n' +
        '  • Idle factory lines         • Steady uninterrupted flow       • Frozen cash & loans\n' +
        '  • Angry lost customers       • Lean healthy storage fees       • Expiry, rot & theft!',
      description: 'Balance beam contrasting understocking shutdowns against overstocking cash freeze and spoilage.',
    },
    workedExamples: [
      {
        problem: 'A Kano biscuit bakery holds: (a) 300 bags wheat flour, (b) 40 trays unbaked cut dough sitting by the oven, (c) 500 sealed cartons shortbread awaiting Abuja trucks, and (d) 12 spare oven fan belts + engine grease. Sort all four cleanly.',
        steps: [
          '(a) Wheat flour waiting to be mixed = **Raw Materials**.',
          '(b) Cut dough currently mid-production = **Work-in-Progress (WIP)**.',
          '(c) Sealed shortbread cartons ready to sell = **Finished Goods**.',
          '(d) Oven belts & grease maintaining machinery = **MRO Supplies**.',
        ],
        answer: '(a) Raw Materials; (b) WIP; (c) Finished Goods; (d) MRO Supplies.',
      },
      {
        problem: 'A pharmacy stops carrying a slow-moving ₦20,000 bottle of vitamins only after holding 30 dusty bottles for 3 years costing ₦4,000/yr insurance & shelf space while turning stale. Explain which two Inventory costs hurt most.',
        steps: [
          '₦600,000 capital stayed frozen earning zero bank interest (**Capital / Holding Cost**).',
          'Expiry turned unsellable inventory into 100% write-off (**Obsolescence / Spoilage Loss**).',
        ],
        answer: 'High **Carrying (Holding) Cost** and **Obsolescence / Expiry Waste** from holding slow-moving excess stock.',
      },
    ],
    keyPoints: [
      'Storekeeping safeguards physical receipt, safe preservation, tidy organization, and controlled issuing of inventory.',
      'Inventory separates into Raw Materials, Work-in-Progress (WIP), Finished Goods, and MRO Maintenance supplies.',
      'Effective store control walks the sweet spot between expensive **Stock-Outs** and cash-draining **Overstocking**.',
      'Treat stored items like real money: idle shelves consume rent, insurance, interest, and spoilage losses.',
      'Fast inventory turnover maximizes cash flow and freshness cleanly.',
    ],
    topicSummary: 'Storekeeping and inventory control protect raw materials, WIP, finished goods, and MRO supplies while balancing uninterrupted operational availability against carrying costs, stock-outs, and obsolescence.',
    practiceQuestions: [
      { question: 'Define Storekeeping and distinguish it clearly from Inventory.', answer: 'Storekeeping is the operational custody, arrangement, protection, and controlled issue of stock; Inventory refers to the actual physical goods/materials held in store.', explanation: 'Process vs Physical assets.' },
      { question: 'List the four classic categories of industrial Inventory with one concrete factory example each.', answer: 'Raw Materials (cotton yarn), Work-in-Progress (half-sewn fabric sleeves), Finished Goods (packed boxed shirts), and MRO Supplies (sewing machine oil & spare needles).', explanation: 'Spans full production chain.' },
      { question: 'Name three serious costs incurred when a company Overstocks its warehouse.', answer: 'Tied-up working capital/interest, rising storage/rent/insurance costs, and heightened spoilage, expiry, or obsolescence.', explanation: 'Inventory isn’t free just sitting there!' },
      { question: 'State three severe risks caused by Stock-Outs (Understocking).', answer: 'Halted factory machines/idle wages, lost customer orders to competitors, and costly emergency rush shipping fees.', explanation: 'One missing bolt halts entire lines.' },
      { question: 'What does MRO stand for, and why can omitting MRO items bankrupt production?', answer: 'Maintenance, Repair, and Operations supplies; lacking one tiny replacement fan belt or fuse freezes whole automated assembly lines.', explanation: 'Crucial non-resale spare items.' },
      { question: 'How does measuring Inventory Turnover help a retail manager?', answer: 'Reveals how swiftly capital converts back into sales—high turnover guards freshness while sluggish turnover flags dead/overbought stock.', explanation: 'COGS ÷ Average Stock.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'First Term',
    order: 2,
    title: 'Meaning & Role of Store Management',
    summary: 'Strategic Objectives of Store Management (7 Rights), Inter-Departmental Coordination (Purchasing, Production, Sales, Accounts), Cost Reduction & Customer Reliability.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Gone are the days when bosses shoved an unskilled relative behind a dusty padlocked back room shouting *“Just hand out bags when workers knock!”* Modern **Store Management** plans, forecasts, protects, audits, and coordinates **the entire physical supply nerve centre**—feeding Accounts verified GRNs, alerting Purchasing before shelves empty, supporting Production smoothly, and keeping customer deliveries spotless!',
    definitions: [
      { term: 'Store Management', meaning: 'Planning, organizing, staffing, directing, and controlling all warehousing/inventory activities so materials stay available at minimum total operational cost.' },
      { term: 'The 7 Rights of Store Management', meaning: 'Supplying the **Right Material**, in the **Right Quantity**, of the **Right Quality**, at the **Right Time**, at the **Right Place**, from the **Right Source**, at the **Right Total Cost**.' },
      { term: 'Lead Time', meaning: 'Elapsed time interval from placing an external Purchase Requisition/LPO until inspected stock sits safely usable on warehouse shelves.' },
      { term: 'Dead Stock / Slow-Moving Stock', meaning: 'Items sitting untouched for months/years consuming shelf rent due to changed demand or over-ordering—flagging urgent clearance or disposal.' },
      { term: 'Buffer (Safety) Stock', meaning: 'Calculated minimum reserve stock held specifically to absorb sudden supplier delays or unexpected customer demand spikes.' },
    ],
    formulas: [
      { label: 'Value Contribution of Store Management', expression: 'Smooth Production Flow  +  Zero Blind Duplicate Buys  +  Verified Accounts GrN Match  +  Low Spoilage = Direct Profit Boost!', notes: 'Saving ₦1,000,000 in warehouse rot and theft adds ₦1,000,000 straight to Bottom-Line Net Profit—equal to selling ₦10,000,000 more at 10% margin!' },
      { label: 'Store-to-Department Four-Way Hub', expression: 'Purchasing (Alerts & GRNs)  ◀──  STORE MANAGEMENT  ──▶  Production (Timely Issues)  +  Sales (Finished Dispatch)  +  Accounts (Audit Valuations!)', notes: 'When the Store blinks, all four departments immediately stumble!' },
    ],
    sections: [
      {
        heading: 'Strategic Objectives & the 7 Rights of Modern Store Management',
        paragraphs: [
          'Effective **Store Management** anchors enterprise profitability through six sharp deliverables: **1. Uninterrupted Material Flow** feeding workshops without panic stoppages; **2. Protecting Capital Investment** via clean inventory budgets avoiding cash lock-up; **3. Minimizing Waste, Breakage & Shrinkage** through proper climate pallets and gate security; **4. Early Alerting of Slow-Moving & Obsolete Items** before expiry zeroes out cash value; **5. Supporting Accurate Cost Accounting** (`WIP`, `COGS`, exact departmental expense charges); and **6. Enforcing Legal & Fire Safety Compliance**!',
        ],
      },
      {
        heading: 'How Store Management Coordinates Across Every Core Department',
        paragraphs: [
          'Think how tightly Store Management links across company doors: it serves **Purchasing** by checking existing store balances BEFORE reorders issue, flagging lead-time lags, and testing incoming goods honestly on **Goods Received Notes (GRNs)**; serves **Production** via pre-kitted shift material baskets delivered on time; serves **Sales/Logistics** by preserving spotless finished crates ready for fast lorry dispatch; and serves **Accounts & Audit** by providing verified bin balances, invoice-matching GRNs, and periodic valuation reports!',
        ],
      },
    ],
    typesList: [
      { name: 'Operational Continuity Role', description: 'Eliminates workshop stoppages by buffering Lead Time uncertainties cleanly.', example: 'Triggering sugar reorder automatically at 14-day threshold before rains delay trailers!' },
      { name: 'Cost-Saving & Anti-Waste Guard', description: 'Spots slow/near-expiry batches early, prevents rust/rodents, and stops duplicate buys.', example: 'Redistributing surplus Abuja pipes cleanly to Kano site instead of buying fresh stock.' },
      { name: 'Audit & Financial Control Partner', description: 'Supplies unbiased blind arrival counts (GRNs) and verified stocktake values for Balance Sheets.', example: 'Preventing Accounts paying for short-weight cement deliveries!' },
    ],
    characteristics: [
      'Cutting Naira waste inside Stores boosts Net Profit dollar-for-dollar vastly faster than chasing extra sales!',
      'Store Management relies on accurate **Lead Time tracking** alongside usage velocity.',
      'Close weekly dialogue with Production & Sales beats blind static shelf triggers whenever festival peaks loom.',
      'Safety, fire spacing, pest traps, and clean drainage form non-negotiable duties of Store Management.',
    ],
    advantages: [
      'Saves massive working capital by preventing frantic emergency spot-purchases and hidden duplicate orders.',
      'Elevates customer on-time delivery reputation across competitive retail and manufacturing markets.',
      'Generates trustworthy Balance Sheet asset figures grounded in accurate store records.',
    ],
    disadvantages: [
      'Treating Store Management as a dead-end dumping ground for untrained clerks breeds massive shrinkage.',
      'Breakdown in communication between Sales promo campaigns and Stores triggers embarrassing stock-outs overnight!',
      'Neglecting Lead Time elongation during rainy/customs seasons breaks safety buffers.',
    ],
    table: {
      title: 'How Store Management Serves Four Key Enterprise Departments',
      headers: ['Partner Department', 'What Store Management Supplies Them', 'Damage If Store Fails'],
      rows: [
        ['Purchasing', 'Reorder alerts, honest GRN quality/quantity inspections', 'Duplicate buys or paying vendors for damaged shortages'],
        ['Production', 'Timely exact raw materials & MRO spares on shift', 'Idle lines, wasted labour wages, missed factory targets'],
        ['Sales / Distribution', 'Clean intact finished goods ready for fast dispatch', 'Lost big clients, bruised brand name, cancelled orders'],
        ['Accounts / Finance', 'Accurate stock values, departmental issue notes, GRNs', 'Wildly wrong Net Profit & unverified Balance Sheet assets'],
      ],
    },
    diagram: {
      title: 'Store Management as Central Enterprise Nerve Hub',
      ascii:
        '                 [PURCHASING] (LPOs & Reorder Alerts!)\n' +
        '                      ▲\n' +
        '                      ▼\n' +
        '  [ACCOUNTS] ◀──▶ [STORE MANAGEMENT (The 7 Rights!)] ◀──▶ [PRODUCTION FLOOR]\n' +
        '                      ▲\n' +
        '                      ▼\n' +
        '               [SALES & CUSTOMERS] (Spotless Dispatch!)',
      description: 'Hub-and-spoke diagram showing Store Management exchanging critical inventory and document flows with four primary departments.',
    },
    workedExamples: [
      {
        problem: 'A consumer-goods company makes **10% Net Profit Margin** on sales. This year, improved Store Management stops **₦1,500,000** worth of annual flour spoilage and unrecorded theft. How much EXTRA sales turnover would Sales have needed to generate that exact same ₦1,500,000 Net Profit?',
        steps: [
          'At 10% Net Profit Margin, `Extra Net Profit = 10% × Extra Sales` → `1,500,000 = 0.10 × Extra Sales`.',
          'Solve `Extra Sales = 1,500,000 ÷ 0.10 = ₦15,000,000`!',
        ],
        answer: '**₦15,000,000** extra sales! Every Naira saved cleanly inside Store Management drops straight 100% into Net Profit.',
      },
      {
        problem: 'Marketing launches a sudden “Buy 2 Get 1 Free” radio promotion next Monday without informing the Store Manager—and suppliers take **10 days Lead Time** to deliver extra packaging! Explain the role breakdown.',
        steps: [
          'Marketing ignored horizontal coordination with Store Management before launching a 3× packaging demand spike.',
          'With 10-day Lead Time, shelves crash into Stock-Out on Tuesday, frustrating listeners and wasting expensive radio ads.',
        ],
        answer: 'Cross-departmental coordination failure: Marketing/Sales must share promo forecasts ahead of Lead Time so Stores & Purchasing pre-position buffer stock cleanly.',
      },
    ],
    keyPoints: [
      'Store Management executes the 7 Rights: Right Material, Quantity, Quality, Time, Place, Source, and Total Cost.',
      'Preventing ₦1 of store rot/theft adds ₦1 directly to Net Profit—outperforming steep sales drives easily.',
      'Lead Time tracking + Safety Buffer cushions shield operations against late transport or customs jams.',
      'Stores connect Purchasing, Production, Sales, and Accounts via clean alerts, issues, GRNs, and valuations.',
      'Spot Dead/Slow-Moving stock early before shelf rent and expiry zero out its salvage value.',
    ],
    topicSummary: 'Strategic Store Management transforms back-room shelving into a proactive profit-protecting hub—delivering the 7 Rights cleanly across Purchasing, Production, Sales, and Finance.',
    practiceQuestions: [
      { question: 'List the “7 Rights” defining excellence in Store Management.', answer: 'Right Material, Right Quantity, Right Quality, Right Time, Right Place, Right Source, and Right Total Cost.', explanation: 'Balanced operational benchmark.' },
      { question: 'Explain clearly why preventing ₦500,000 of store spoilage equals generating ₦5,000,000 extra sales at 10% profit margin.', answer: 'Because avoided store losses add 100% directly to Net Profit, whereas only 10% of new gross sales revenue survives as net profit after costs.', explanation: 'Store control delivers high-leverage savings.' },
      { question: 'Define “Lead Time” and state why rainy-season delays force adjustments in Lead Time assumptions.', answer: 'Total days from raising an order until usable goods sit checked on store shelves; flooded highways lengthen transit times so reorders must trigger earlier.', explanation: 'Prevents seasonal stock-outs.' },
      { question: 'How does Store Management support the Accounts department concretely?', answer: 'Supplies verified independent Goods Received Notes (GRNs) for invoice payment, departmental material issue costs, and year-end physical stock valuations.', explanation: 'Guards Balance Sheet and COGS truth.' },
      { question: 'What is “Dead Stock,” and list two proactive ways Store Managers handle it early?', answer: 'Items unsold/unissued over extended periods; handle via internal department transfers, bundle promo discounts, or prompt scrap auction before value hits zero.', explanation: 'Frees cash and vital floor space.' },
      { question: 'Why should Sales promotions always brief Store Management well ahead of radio launch?', answer: 'So Purchasing and Stores can pre-order packaging and finished units ahead of supplier Lead Time to avoid embarrassing promotion stock-outs.', explanation: 'Horizontal alignment protects brand trust.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'First Term',
    order: 3,
    title: 'Types of Stores & Warehouses',
    summary: 'Centralized vs Decentralized Stores, Imprest Substores, Functional Types (Raw Material, Cold-Room, Bonded Customs, Bulk Fulfilment, Open Yard) & Ownership Options (Private, Public, Bonded).',
    readMinutes: 15,
    notes: [],
    introduction:
      'You wouldn’t store frozen tilapia beside bagged cement—nor keep toxic pesticides inside an open dry-goods supermarket hall! Depending on product climate needs, customs tax rules, and factory spread, organizations choose cleanly among **Centralized vs. Decentralized Stores**, **Cold-Chain & Hazardous Vaults**, **Public Rental Depots**, and **Customs Bonded Warehouses**!',
    definitions: [
      { term: 'Centralized vs. Decentralized Store', meaning: 'Centralized serves all departments from ONE main warehouse hub (bulk discounts & tight security); Decentralized places mini-substores right beside distant workshops for zero walking delay.' },
      { term: 'Bonded Warehouse', meaning: 'Government-licensed secure storage (under **Nigeria Customs Service** seal!) where imported goods sit **WITHOUT paying import duties yet**—allowing importers to re-export tax-free or pay duty gradually as batches clear!' },
      { term: 'Public vs. Private Warehouse', meaning: 'Private is owned/leased solely by one enterprise for full control; Public is operated commercially by a logistics firm renting flexible shared shelf space per pallet-week to multiple businesses.' },
      { term: 'Cold-Storage / Controlled-Atmosphere Store', meaning: 'Insulated refrigerated warehouse locking perishable vaccines, frozen meat, fish, and dairy cleanly at strict chilled (`+2°C to +8°C`) or deep-freeze (`−18°C`) zones.' },
      { term: 'Open Yard / Bulk Shed Store', meaning: 'Fenced outdoor concrete yard or open-sided steel shed storing weather-hardy bulky steel pipes, timber logs, granite, or bricks safely without wasting costly air-conditioned rooms.' },
    ],
    formulas: [
      { label: 'Bonded Warehouse Cash-Flow Magic', expression: 'Import ₦100m Cargo  ──▶  Store in Bonded Warehouse (Pay Duty ONLY on ₦20m Cleared This Month!)', notes: 'Saves importers from locking ₦30m customs cash upfront on unsold containers sitting in storage!' },
      { label: 'Centralized + Imprest Substore Hybrid', expression: 'Main Central Bulk Store (Checks, Audits, Buys Bulk!)  ──(Fixed Daily Float!)──▶  Workshop Imprest Tool/Part Substore!', notes: 'Factory mechanics grab bolts within 15 seconds while strict bulk custody stays locked centrally!' },
    ],
    sections: [
      {
        heading: 'Centralized, Decentralized & Imprest Substore Configurations',
        paragraphs: [
          'Large multi-wing factories face a classic location trade-off: a **Centralized Store** buys bigger wholesale discounts, holds leaner total safety stock, uses one receiving bay/supervisor, and prevents duplicate stock—yet if mechanics at Assembly Plant D wait 40 minutes trucking spare gaskets from Central Gate A, costly production stops! Conversely, full **Decentralized Substores** keep tools inches away from every workbench—yet multiply duplicate holdings and storekeeper wages!',
          'The elegant solution? **Centralized Main Store + Workshop Imprest Substores**: bulk reserves lock securely in Main Store while small local **Imprest Substores** hold a tidy 1-week working float topped up strictly against consumed issue slips!',
        ],
      },
      {
        heading: 'Specialized Physical & Ownership Warehouses: Bonded, Cold, Public & Quarantine',
        paragraphs: [
          'Beyond location, **commodity physics and trade law** govern warehouse selection: **Quarantine Stores** isolate brand-new uninspected arrivals cleanly BEFORE quality labs clear them onto main active shelves (stopping infected batches spoiling whole warehouses!); **Cold Rooms** hold pharmaceuticals (`+2°C to +8°C`) and frozen fish (`−18°C`) with backup diesel/solar alarms; **Flammable/Hazmat Bunkers** store fuels and solvents inside earth-bermed ventilated concrete bunkers away from main buildings; **Bonded Warehouses** defer Customs duties until gradual sale/re-export; while **Public Warehouses** give seasonal agricultural exporters extra harvest space without building permanent factories!',
        ],
      },
    ],
    typesList: [
      { name: 'Private vs. Public & Cooperative Warehouses', description: 'Owner-built dedicated depots vs pay-as-you-go commercial rental hubs vs farmer cooperative silos.', example: 'Maize co-op sharing rented dry public warehouse during peak harvest.' },
      { name: 'Bonded Customs Warehouse', description: 'Customs-supervised import storage deferring import tariff payments until goods exit into domestic trade.', example: 'Apapa/Tin Can Bonded Terminal holding imported spare machinery tax-deferred.' },
      { name: 'Specialized Environmental Stores', description: 'Cold-Chain Freezers, Hazardous Solvent Bunkers, Quarantine Inspection Bays, Open Bulk Yards.', example: 'Holding fresh batch inside Quarantine Bay until NAFDAC/QC lab approves release!' },
    ],
    characteristics: [
      'Quarantine Stores prevent bad uninspected deliveries from mixing invisibly with approved clean shelves.',
      'Public warehouses convert heavy Fixed building costs into flexible Variable monthly pallet rent for seasonal businesses.',
      'Bonded Warehouses permit clean grading, labelling, and repacking under Customs supervision before final duty payment.',
      'Heavy weatherproof concrete blocks and steel beams belong in Open Yards—never wasting pricey indoor bays!',
    ],
    advantages: [
      'Bonded warehousing rescues importer cash flow by phasing customs duties alongside real market sales.',
      'Public warehouses unlock instant regional expansion into Kano or Port Harcourt without buying land.',
      'Imprest workshop substores deliver lightning worker access alongside centralized bulk cost control.',
    ],
    disadvantages: [
      'Purely decentralized departmental rooms create massive duplicate hidden inventory and high theft risk.',
      'Power failures without backup alarms inside Cold-Storage rooms ruin millions of fish or vaccines overnight.',
      'Heavy private warehouse ownership locks cash inside static concrete if customer trade shifts regions.',
    ],
    table: {
      title: 'Store & Warehouse Types: Core Feature & Ideal Application',
      headers: ['Store / Warehouse Type', 'Defining Feature', 'Ideal Cargo / Business Scenario'],
      rows: [
        ['Centralized Store', 'Single master depot serving whole firm', 'Tight security, bulk discounts, single-site plants'],
        ['Imprest Substore', 'Small fixed-float unit at point of use', 'Fast mechanic/lab access without losing central control'],
        ['Quarantine Store', 'Isolated temporary inspection holding bay', 'Incoming pharma, food, or QC-tested raw batches'],
        ['Bonded Warehouse', 'Customs-locked duty-deferred storage', 'High-tariff imports cleared gradually or re-exported'],
        ['Public Warehouse', 'Commercial pay-per-pallet flexible rental', 'Seasonal harvest bulges, multi-city e-commerce peaks'],
        ['Cold-Chain / Open Yard', '−18°C freezer vs outdoor fenced gravel bay', 'Frozen fish/vaccines vs steel rods/granite/timber'],
      ],
    },
    diagram: {
      title: 'Hybrid Hub-and-Imprest Store Architecture',
      ascii:
        '  [Arrival Lorry] ─▶ [QUARANTINE BAY (Inspect!)] ─▶ [CENTRAL MAIN STORE (Bulk Custody)]\n' +
        '                                                          │ (Weekly Imprest Top-Up)\n' +
        '                                                          ▼\n' +
        '                              [Line A Imprest Box]   [Line B Cold Substore]   [Open Yard!]',
      description: 'Integrated storage network pairing quarantine arrival gating and centralized bulk custody with nimble workshop substores.',
    },
    workedExamples: [
      {
        problem: 'A Lagos electronics importer brings in ₦120 million of spare car batteries attracting 25% customs duty (₦30 million upfront), expecting sales spread evenly across 10 months. Explain cleanly how a **Bonded Warehouse** boosts working capital!',
        steps: [
          'Without Bonded storage, paying full ₦30 million Customs duty at Apapa port upfront freezes ₦30 million cash for months before units sell!',
          'Placing cargo inside an approved **Customs Bonded Warehouse** lets the importer pay duty monthly solely on the ~10% slice cleared for that month’s buyers (₦3 million/month)—freeing up **₦27 million liquid operating cash** initially!',
        ],
        answer: 'Use a Bonded Warehouse so customs duty is phased gradually as batteries sell rather than freezing ₦30m upfront.',
      },
      {
        problem: 'A chocolate factory suffers sudden cocoa-powder contamination ruining 800 stored bags after one new damp truckload slid directly onto clean pallets before quality checks ran. Which specific store zone fixes this permanently?',
        steps: [
          'Mixing raw unverified lorry deliveries directly onto healthy master stacks spreads mould/weevils instantly!',
          'Designate a sealed **Quarantine Receiving Bay** where EVERY arrival holds separate until lab QC passes moisture/pest inspections cleanly.',
        ],
        answer: 'Establish an isolated **Quarantine Inspection Store** gating all raw arrivals before clearing onto main shelves.',
      },
    ],
    keyPoints: [
      'Choose Centralized stores for bulk control and minimal duplication, or pair Central stores with quick workshop Imprest Substores.',
      'Quarantine Stores isolate arrivals strictly until quality inspections certify safety.',
      'Bonded Warehouses hold imported goods securely with deferred Customs duties until phased clearance or re-export.',
      'Public warehouses flex cleanly with seasonal harvest surges without heavy building capital.',
      'Match physical cargo physics: Cold Rooms for perishables/vaccines, concrete bunkers for flammables, and Open Yards for steel/stone.',
    ],
    topicSummary: 'Selecting the right mix of centralized hubs, point-of-use imprest substores, quarantine inspection bays, cold-chain chambers, public rentals, and Customs bonded warehouses optimizes cash flow, cargo safety, and speed.',
    practiceQuestions: [
      { question: 'Compare Centralized vs. Decentralized stores on inventory cost, duplicate stock, and issue speed.', answer: 'Centralized cuts duplicate holdings and tightens security/discounts; Decentralized speeds local mechanic pick-ups at higher staffing and duplication cost.', explanation: 'Hybrid Imprest substores blend both cleanly.' },
      { question: 'Define a Bonded Warehouse and state its biggest cash-flow advantage to Nigerian importers.', answer: 'Customs-supervised secure warehouse holding imports tax-deferred; importers pay duties gradually ONLY as batches leave for domestic sale (or zero duty if re-exported).', explanation: 'Preserves scarce working capital.' },
      { question: 'What exact safeguard does a “Quarantine Store” provide inside food or pharmaceutical factories?', answer: 'Isolates newly delivered raw arrivals physically until quality-control tests confirm zero pests, moisture, or fake ingredients before touching main stock.', explanation: 'Blocks batch cross-contamination.' },
      { question: 'When should a growing beverage distributor rent a Public Warehouse instead of constructing a Private one?', answer: 'During brief peak festive surges, testing unfamiliar new state markets, or while avoiding heavy fixed real-estate debt.', explanation: 'Flexible pay-for-space rent.' },
      { question: 'Explain how an “Imprest Substore” works on a busy assembly shop floor.', answer: 'Holds a tiny fixed working stock right beside machines, replenished cleanly to its exact fixed limit against daily signed usage slips.', explanation: 'Speeds repairs without chaotic hoarding.' },
      { question: 'Which types of industrial materials safely go into fenced Open-Yard Storage?', answer: 'Weather-resistant heavy bulk items like timber poles, concrete blocks, steel girders, sand, and large granite aggregates.', explanation: 'Saves pricey roofed bays for sensitive goods.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'First Term',
    order: 4,
    title: 'Store Layout, Lighting & Ventilation',
    summary: 'Warehouse Flow Planning (U-Flow vs Straight-Through), ABC Fast-Mover Zoning, Gangway Sizing, Raised Pallets (Dunnage), Lighting Lux, Airflow & Fire Clearances.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Step inside a cramped unlit storeroom where rice bags lean flat on bare concrete floors soaking rising dampness and workers climb like mountain goats over cartons to reach a broom! Poor **Store Layout, Lighting & Ventilation** quietly rots stock, slows picking orders in half, and invites forklift collisions. Designing **ABC fast-mover zones**, **raised pallets**, **wide aisles**, and **cool airflow** keeps shelves dry, bright, and speedy!',
    definitions: [
      { term: 'Store Layout', meaning: 'Strategic spatial mapping of Receiving bays, Quarantine zones, Racks, Main/Side Gangways, Packing benches, and Dispatch docks inside a warehouse footprint.' },
      { term: 'Straight-Through vs. U-Flow Layout', meaning: 'Straight-Through enters Receiving on West end and exits Dispatch on East end (high-speed uniform cross-dock); **U-Flow** places Receiving and Dispatch side-by-side along ONE front road apron so loading bays share docks, forklifts, and security guards cleanly!' },
      { term: 'Dunnage / Floor Pallets', meaning: 'Raised wooden or plastic slotted platforms keeping stacked sacks/cartons ≥15 cm clear above bare concrete floors—stopping rising groundwater dampness and sweeping clean underneath!' },
      { term: 'ABC Fast-Mover Slotting', meaning: 'Zoning fast-moving high-frequency **“A” items** right near the front packing dock at ergonomic waist-to-shoulder height, while slow dusty **“C” items** sit further back/higher!' },
      { term: 'Clearance & Roof Headroom', meaning: 'Mandatory safety gaps: ≥50 cm away from outer walls (for rodent checks & airflow!), ≥1 m below ceiling fire sprinklers/roof lamps, and wide turning gangways!' },
    ],
    formulas: [
      { label: 'Classic U-Flow vs. ABC Travel Saver', expression: 'U-Flow Shared Apron (Receive + Dispatch Same Side!)  +  Fast-Moving "A" Stock Closest to Front Door  =  ~50% Less Walking!', notes: 'Roughly 80% of store picks come from just 20% of SKUs—put those top 20% closest to the gate!' },
      { label: 'Four Golden Bag-Stacking Rules', expression: '15 cm OFF Concrete (Pallets!)  +  50 cm OFF Damp Walls  +  Interlocking Criss-Cross Brick Bond  +  1 m Below Ceiling!', notes: 'Never lean tall loose grain stacks straight against exterior cement walls—condensation moulds outer bags rapidly!' },
    ],
    sections: [
      {
        heading: 'Comparing U-Flow & Straight-Through Layouts Plus ABC Slotting',
        paragraphs: [
          'Every layout aims to minimize wasted footsteps and forklift cross-traffic! Smaller and medium Nigerian warehouses favour **U-Flow Layout**: incoming trucks unload at Dock A on the left, move cleanly back into sorted racking zones (with **Fast-moving “A” SKUs** right upfront, **Medium “B”** mid-bay, and **Rare “C”** toward the rear!), and curve smoothly round to Dispatch Dock B right beside Dock A—sharing security gates, weighbridges, and loading forklifts economically! Giant high-volume factories favour **Straight-Through Flow** when massive raw lorry streams enter rear gates non-stop while finished trailers depart front gates.',
          'Always reserve crisp dedicated space for **Receiving/Quarantine (5–10%)**, clear wide **Main Gangways (2.5–3.5 m for forklifts; 1.2 m+ for hand trolleys)**, and **100% unobstructed Fire Exits**!',
        ],
      },
      {
        heading: 'Protecting Stock Quality Through Lighting, Airflow & Dunnage',
        paragraphs: [
          'Dark dusty corners breed rats and misread labels! Run **bright cool LED bays aligned directly OVER aisles** (not hidden above solid rack tops casting shadows on bin labels!), install translucent high **roof skylights**, and ensure **cross-ventilation louvres/extractor fans** prevent stagnant 45°C tin-roof heat melting plastics or bursting beverage cans! On bare floors, stack every grain, sugar, and paper pallet on dry **plastic or heat-treated wooden dunnage pallets** with **50 cm perimeter inspection walkways** around outer walls so pest sweeps detect termites or damp streaks instantly.',
        ],
      },
    ],
    typesList: [
      { name: 'U-Flow Warehouse Layout', description: 'Receiving and Dispatch share one front road apron; fast items cluster near front doors.', example: 'Most SME wholesale depots sharing one security checkpoint gate cleanly.' },
      { name: 'Straight-Through Flow Layout', description: 'Linear entry-to-exit across opposite sides of building—ideal for nonstop single-direction throughput.', example: 'Beverage plant feeding empty cans in East door and shipping filled crates out West door.' },
      { name: 'Climate & Rack Engineering', description: 'Pallet racking, slotted-angle steel shelving, clear aisle lighting, wall clearance, and roof vents.', example: 'Installing high turbine roof vents dropping hot dry-season warehouse heat by 6°C!' },
    ],
    characteristics: [
      'Align overhead warehouse lights strictly ABOVE walking aisles so every bin shelf number shines clearly.',
      'Stack sacks in criss-cross bonded tiers (**NOT** tall single vertical chimneys that topple!).',
      'Always keep a minimum **50 cm perimeter inspection aisle** around exterior brick walls.',
      'High-value compact pilferable items (smartphones, copper coils, perfumes) belong inside locked mesh **Security Cages** near the Storekeeper’s office window.',
    ],
    advantages: [
      'ABC front-zoning cuts daily picker walking hours and fatigue drastically.',
      'Raised pallets + wall gaps + cross-ventilation virtually eliminate damp rot and hidden rat nests.',
      'Clear wide painted yellow aisle lines eliminate forklift rack-smash accidents.',
    ],
    disadvantages: [
      'Stacking heavy bags flush on bare damp concrete wicks moisture silently into bottom layers overnight.',
      'Poor lighting misreads `SKU-104` vs `SKU-140`, creating costly wrong dispatches.',
      'Dead-end blind narrow aisles trap pallet trolleys forcing clumsy backward reversing.',
    ],
    table: {
      title: 'Store Layout Engineering Standards Quick Reference',
      headers: ['Store Element', 'Recommended Standard', 'Hazard Prevented'],
      rows: [
        ['Dunnage / Pallets', '≥15 cm raised off floor (never bare concrete!)', 'Rising ground moisture, floods & sweeping dirt'],
        ['Perimeter Wall Gap', '≥50 cm clear inspection walkway along walls', 'Wall condensation mould & unseen rodent burrows'],
        ['Roof / Sprinkler Clearance', '≥1.0 m clear gap below lamps & fire sprinklers', 'Bulb heat ignition & blocked fire sprinkler spray'],
        ['Overhead Lighting', 'Positioned strictly over AISLES, never over rack tops', 'Misread bin tags, trip hazards & picking mistakes'],
        ['Fast-Mover (“A”) Zone', 'Closest to Dispatch/Issue door at waist height', 'Excess walking fatigue & slow order loading'],
      ],
    },
    diagram: {
      title: 'Smart U-Flow Warehouse Floor Plan',
      ascii:
        '  ┌─── (50cm Wall Inspection Gap!) ──────────────────────────────────┐\n' +
        '  │  [C: Slow Back Stock]   [B: Medium Stock]   [A: FAST MOVERS!]   │\n' +
        '  │  ════════════════════   ═════════════════   ═══════════════════ │\n' +
        '  │  ◀── Wide Painted Main Gangway (Clear 2.5m!) ────────────────── │\n' +
        '  │  [Quarantine & Receive]                     [Pack & Dispatch!]  │\n' +
        '  └─── [DOCK A IN] ─────────────────────────────── [DOCK B OUT] ────┘',
      description: 'U-shaped layout clustering fast-moving “A” goods right upfront beside shared Receiving/Dispatch docks with clear wall inspection paths.',
    },
    workedExamples: [
      {
        problem: 'A distributor complains that floor pickers walk 14 km a day fetching tiny 500-g spice packets parked at the extreme rear corner of a giant store while bulky slow-moving garden wheelbarrows sold twice a month block the prime front bay! Redesign via ABC Layout.',
        steps: [
          'Pick frequency governs slot placement—NEVER item weight alone!',
          'Move ultra-frequent **500-g spice packets (“A” fast movers)** right onto ergonomic waist-height front bays beside the Dispatch Packing bench.',
          'Relocate rarely picked **garden wheelbarrows (“C” slow movers)** cleanly back into rear/upper heavy bays!',
        ],
        answer: 'Swap front-door bays exclusively to high-frequency **“A” fast movers** (spices) and shift slow **“C” wheelbarrows** to the rear—halving daily travel distance immediately.',
      },
      {
        problem: 'During rainy July, 60 bags of rice stacked flush against a cold painted brick wall right on the cement floor sprout green fuzzy mould along the bottom and back faces. Fix the layout physically.',
        steps: [
          'Concrete floors wick groundwater upward and outer walls sweat moisture onto pressed sacks.',
          'Place every sack atop **15 cm+ dry wooden/plastic dunnage pallets**, pull stacks **≥50 cm inward** off brick walls, interlock stacks cleanly for air gaps, and open roof/cross-ventilation!',
        ],
        answer: 'Elevate on ≥15 cm dunnage pallets, preserve a ≥50 cm perimeter wall inspection aisle, stack with criss-cross airflow, and increase cross-ventilation.',
      },
    ],
    keyPoints: [
      'U-Flow stores place Receiving and Dispatch on the same road face sharing security/docks; Straight-Through flows front-to-back.',
      'Slot fast-moving high-pick “A” stock upfront at waist height while moving rare “C” items toward rear or upper tiers.',
      'Keep cargo ≥15 cm off floors on dunnage pallets, ≥50 cm away from outer walls, and ≥1 m below ceiling sprinklers/lights.',
      'Mount cool LED lights directly above aisles (never blocked atop racks) and guarantee vibrant cross-ventilation.',
      'Paint bright yellow gangway lines and lock high-value tiny pilferable items inside wire security cages.',
    ],
    topicSummary: 'Engineered store layouts—pairing U-Flow or Straight-Through logistics with ABC front-zoning, raised pallets, 50 cm wall gaps, aisle-aligned lighting, and cross-ventilation—accelerate picking speed while stopping damp rot and accidents.',
    practiceQuestions: [
      { question: 'Compare U-Flow vs Straight-Through warehouse layouts cleanly.', answer: 'U-Flow places Receiving and Dispatch side-by-side on one building apron (sharing docks & security); Straight-Through enters one side and exits opposite end for nonstop high-volume throughput.', explanation: 'U-Flow suits most flexible distributors.' },
      { question: 'Why should stacks NEVER rest directly against bare concrete floors or exterior brick walls?', answer: 'Floors wick moisture upward and exterior walls sweat dampness while hiding rats—keep ≥15 cm raised on pallets and ≥50 cm clear off outer walls.', explanation: 'Stops mould, termites, and pest nests.' },
      { question: 'Where should fast-moving frequent items (“A” category) be slotted inside a warehouse?', answer: 'Right near the front Packing/Dispatch gate at comfortable waist-to-shoulder reach height.', explanation: 'Cuts daily walking distance sharply.' },
      { question: 'Why should ceiling light fixtures align above walking AISLES rather than centred over tall racking shelves?', answer: 'Racks block light cast from overhead shelves, plunging aisles into dark shadows where clerks misread bin labels and trip.', explanation: 'Aisle illumination guides accurate picking.' },
      { question: 'Explain the purpose of “Dunnage” and “Security Cages” in store design.', answer: 'Dunnage pallets lift stock safely above floor dampness/dust; wire Security Cages lock small high-value pilferable parts (electronics, perfumes) under tight key control.', explanation: 'Dual defense against damp and theft.' },
      { question: 'Why must stacked cartons stop at least 1 metre below ceiling lights and fire sprinklers?', answer: 'Prevents hot lamps igniting cardboard tops and gives water sprinklers clean umbrella spread to reach fires beneath!', explanation: 'Vital fire-safety clearance.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'First Term',
    order: 5,
    title: 'Functions of a Storekeeper',
    summary: 'Core Operational Duties of a Storekeeper (Receiving, Inspecting, Binning, Issuing Against Authorized Requisitions, Stocktaking & Preservation) Plus Ethical Traits & Segregation.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Step behind the steel counter gate of any busy factory, hospital pharmacy, or construction depot—the **Storekeeper** holds the keys to millions in physical inventory! Yet a true Storekeeper is NEVER a sleepy gate-opener handing friends spare bags off the back truck: they serve as custodian, quality inspector, meticulous record-keeper, safety warden, and early-warning forecaster all in one!',
    definitions: [
      { term: 'Storekeeper', meaning: 'Trained inventory custodian accountable for safe physical receipt, quality checking, proper binning/preservation, authorized issuing, accurate record-keeping, and security of all stock inside a store.' },
      { term: 'Material Requisition Note (MRN)', meaning: 'Written authorization slip signed by a valid Supervisor/Department Head strictly required BEFORE a Storekeeper releases even ONE screw or sugar bag!' },
      { term: 'Blind Count (Blind Receiving)', meaning: 'Making the Storekeeper physically count arriving truck boxes onto a **blank-quantity PO copy** rather than lazily copying “50 boxes” straight off the driver’s invoice!' },
      { term: 'Custodial Accountability', meaning: 'Personal responsibility explaining physical stock variances between Book Bin Balances and actual shelf counts.' },
      { term: 'FIFO Physical Rotation', meaning: 'Arranging older batches cleanly in front/top during shelf replenishment so aging stock issues out FIRST before newer deliveries spoil.' },
    ],
    formulas: [
      { label: 'Storekeeper Unbreakable Gate Rule', expression: 'ZERO Release Without Signed Requisition!   +   ZERO Uninspected Entry Without Logged GRN!', notes: 'Friendly verbal favours (“Give me two cartons now, I’ll sign later!”) create 90% of unexplained store shortages!' },
      { label: 'Core Six Storekeeper Duties', expression: '1. Receive (Blind Count!)  ·  2. Inspect & Quarantine  ·  3. Bin & Code  ·  4. Preserve (FIFO!)  ·  5. Issue (MRN Only!)  ·  6. Count & Alert Reorders!', notes: 'Every single step leaves clean paper/digital proof!' },
    ],
    sections: [
      {
        heading: 'Six Daily Operational Pillars of a Professional Storekeeper',
        paragraphs: [
          'A sharp Storekeeper runs tight clockwork from 8 a.m. opening to 5 p.m. padlock check: **1. Receiving & Blind Counting** incoming lorry goods honestly onto **Goods Received Notes (GRNs)** rather than signing driver waybills blindly; **2. Inspecting & Quarantining** damaged/wet cartons immediately onto **Damage/Discrepancy Reports**; **3. Binning & Labelling** approved stock straight into coded racks and updating **Bin Cards** immediately on the spot (**never wait till Friday!**).',
          '**4. Preserving & Rotating** perishables via strict **FIFO (First-In, First-Out)** or **FEFO (First-Expired, First-Out)**, airing sacks, greasing bare tools, and spotting pests; **5. Issuing ONLY Against Signed Requisitions (MRNs)**—even to the Managing Director’s cousin!; and **6. Triggering Purchase Requisitions** cleanly the moment bin quantity touches the **Reorder Level**, plus hosting continuous cycle counts!',
        ],
      },
      {
        heading: 'Essential Ethics, Personal Qualities & Dual Segregation Limits',
        paragraphs: [
          'Because Storekeepers touch valuable items daily, character counts equally with neat arithmetic: **Unbending Integrity** (refusing driver “dash” bribes to sign for 50 bags when only 45 arrived!), **Meticulous Tidiness**, **Assertive Courage** (saying *“Please fetch a signed slip first”* politely to senior managers!), and **Fire/Safety Vigilance**.',
          'Equally vital under **Internal Control Segregation**: the Storekeeper MUST **NOT** maintain the Accounts Stock Valuation Ledger independently OR approve Vendor Cheques OR authorize their own Scrap Disposal write-offs—splitting custody cleanly from accounting deters silent stock fraud!',
        ],
      },
    ],
    typesList: [
      { name: 'Receiving & Custody Duties', description: 'Unloading safely, Blind Counting against LPO specs, Quarantine gating, issuing clean GRNs.', example: 'Catching 3 broken tiles inside a crate before signing the transporter’s Waybill!' },
      { name: 'Preservation & Recording Duties', description: 'FIFO/FEFO shelf rotation, temperature/pest checks, live Bin Card entries, continuous cycle counts.', example: 'Moving April cooking oil drums ahead of July arrivals on rack.' },
      { name: 'Controlled Issue & Reorder Duties', description: 'Issuing strictly against signed MRNs/Dispatch Notes; firing Purchase Requisitions at Reorder Level.', example: 'Alerting Procurement cleanly 2 weeks before cement drops below safety reserve!' },
    ],
    characteristics: [
      'NEVER release stock on a casual verbal promise—insist on a signed Material Requisition Note every time.',
      'Update Bin Cards IMMEDIATELY at the physical shelf edge the moment goods enter or leave.',
      'Practice Blind Receiving counts—drivers rarely point out short-counts voluntarily!',
      'Keep Store doors locked against wandering non-store staff; transact issues cleanly across a dedicated service hatch/counter.',
    ],
    advantages: [
      'Eliminates ghost shortages, expired dusty shelves, and verbal finger-pointing.',
      'Frees Accounts Payable to execute honest Three-Way Invoice Matches rapidly.',
      'Early Reorder alerts stop abrupt production shutdowns before critical stock hits zero.',
    ],
    disadvantages: [
      'Spineless “yes-man” storekeepers allowing mechanics to walk freely inside aisles guarantee rampant shrinkage.',
      'Signing delivery waybills unread without opening cartons sticks the company with broken vendor scrap!',
      'Delaying Bin Card updates until Friday afternoon mixes dates and drops accuracy swiftly.',
    ],
    table: {
      title: 'Storekeeper Duties vs. Forbidden Segregation Boundaries',
      headers: ['Storekeeper’s Core Responsibility (DO)', 'Separated Control Function (DO NOT DO Alone!)'],
      rows: [
        ['Blind-count truck arrivals & issue GRN', 'Do NOT choose vendors, set prices, or pay vendor invoices'],
        ['Maintain physical shelf Bin Cards live', 'Do NOT independently edit Accounts General Stock Value Ledger'],
        ['Issue materials strictly via signed MRNs', 'Do NOT approve own department’s consumption without supervisor sign-off'],
        ['Flag damaged/obsolete goods for inspection', 'Do NOT unilaterally auction or write off “damaged” stock alone!'],
      ],
    },
    diagram: {
      title: 'The Storekeeper’s Six-Step Daily Custody Cycle',
      ascii:
        '  [1. BLIND RECEIVE (GRN)] ─▶ [2. INSPECT / QUARANTINE] ─▶ [3. CODE & BIN (FIFO!)]\n' +
        '                                                                      │\n' +
        '  [6. CYCLE COUNT & REORDER ALERT] ◀── [5. ISSUE VIA SIGNED MRN] ◀── [4. PRESERVE STOCK!]',
      description: 'Closed operational cycle linking honest blind arrival counts through safe storage and strictly papered issuance.',
    },
    workedExamples: [
      {
        problem: 'A tired delivery driver arrives at 4:50 p.m. Friday rushing to unload 100 sealed cartons of glue and urges Storekeeper Musa: *“Just stamp my waybill for 100 fast—we’re late for traffic, I’ll drop ₦5,000 for cold pure water!”* Outline Musa’s exact professional response.',
        steps: [
          '1. **Refuse the ₦5,000 bribe firmly and politely**—accepting vendor “dash” compromises custody integrity immediately.',
          '2. **NEVER sign “100 Received in Good Condition” unseen!** Either physically count and spot-check carton seals before signing, OR stamp cleanly: *“Received UNEXAMINED — Subject to Blind Count & Inspection”* inside Quarantine Bay if after-hours lockup demands!',
        ],
        answer: 'Reject the ₦5,000 gift cleanly and perform a full blind count before signing—or hold inside locked Quarantine stamped “Unexamined Pending Count.”',
      },
      {
        problem: 'A Production Foreman rushes up shouting that Machine 2 stopped and begs Storekeeper Musa for 3 spare bearings right now promising *“I’ll sign the requisition tomorrow morning!”* How do you keep BOTH factory speed AND store accountability alive?',
        steps: [
          'Never leave an unrecorded verbal handshake! Have an **Emergency Requisition Pad** right on the Issue Counter hatch.',
          'Hand the 3 bearings ONLY AFTER the Foreman scrawls Date, Machine #, Qty (3), and Signature on the spot (taking 15 seconds!), updating the Bin Card immediately!',
        ],
        answer: 'Issue swiftly right across the counter ONLY after capturing an immediate signed 15-second emergency MRN—never rely on “tomorrow’s memory.”',
      },
    ],
    keyPoints: [
      'A Storekeeper owns six vital tasks: Blind Receiving, Quality Gating, Coded Binning, FIFO Preservation, MRN-Only Issuing, and Reorder Alerting.',
      'Strict gate rule: zero stock enters without a logged GRN and zero stock leaves without a signed Material Requisition.',
      'Update Bin Cards instantaneously on the spot and keep wandering unauthorized staff outside store aisles.',
      'Segregation of duties keeps Storekeepers apart from vendor selection, Accounts stock ledgers, and solo write-off approvals.',
      'Unshakeable honesty against vendor bribes and assertive firmness toward shortcuts define a top Storekeeper.',
    ],
    topicSummary: 'Professional Storekeepers enforce strict custody across receiving, blind inspection, FIFO preservation, counter-gated issuing, live bin updates, and early reorder alerts—backed by unshakeable ethics and duty segregation.',
    practiceQuestions: [
      { question: 'List six core duties performed daily by an effective Storekeeper.', answer: 'Blind receiving & GRN preparation, quality inspection/quarantine, coded binning, FIFO stock preservation, MRN-only issuing, and cycle counting/reorder alerts.', explanation: 'Covers full in-store lifecycle.' },
      { question: 'What is “Blind Receiving,” and why does it catch more vendor shortages?', answer: 'Counting incoming goods onto an LPO copy showing item names WITHOUT pre-printed order quantities—forcing the storekeeper to count boxes genuinely instead of rubber-stamping numbers.', explanation: 'Exposes short shipments promptly.' },
      { question: 'Why MUST a Storekeeper refuse releasing goods even to a senior friend on “verbal promise” alone?', answer: 'Verbal promises get forgotten mid-shift, leaving unexplained Bin Card shortages that look like storekeeper theft at audit.', explanation: 'Counter service slips take seconds.' },
      { question: 'Explain why unauthorized factory mechanics should NOT wander freely through storage aisles.', answer: 'Unauthorized aisle traffic destroys bin discipline, mixes FIFO batches, loses track of unlogged issues, and raises safety/pilferage risks.', explanation: 'Transact cleanly across a fenced issue hatch.' },
      { question: 'State two tasks Segregation of Duties forbids the Storekeeper from controlling alone.', answer: 'Selecting/paying trade suppliers AND keeping/adjusting the independent Accounts Stock Valuation Ledger (or solo scrap write-offs).', explanation: 'Custody must remain separate from record auditing.' },
      { question: 'Distinguish between FIFO and FEFO shelf rotation.', answer: 'FIFO issues oldest received arrival date first; FEFO issues earliest calendar **expiry date** first—critical in pharmacies and foods!', explanation: 'Newly arrived stock sometimes carries an earlier expiry date.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'First Term',
    order: 6,
    title: 'Stock Classification & Coding',
    summary: 'Grouping & Standardizing Inventory Cleanly: Nature/Use/ABC Classification, Alphabetical, Numerical, Alpha-Numeric & Mnemonic Coding Systems, Barcodes/QR & Eliminating Duplicates.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Walk into an uncoded auto-parts depot asking for a *“10 mm hex bolt”*—Clerk A searches *“Bolts”*, Clerk B checks *“Spares”*, Clerk C calls it *“10 mm Screw”*, and Buying orders 5,000 brand-new bolts while 8,000 sit dusty under *“Fasteners”*! **Stock Classification & Coding** gives every single item ONE unique unmistakable **Part Code** (like `EL-BLB-018W` or a crisp **Barcode**)—wiping out duplicate orders, vague nicknames, and mis-picks permanently!',
    definitions: [
      { term: 'Stock Classification', meaning: 'Grouping store materials systematically into logical families by nature, usage frequency (**ABC**), criticality (**VED**), or department before assigning unique item codes.' },
      { term: 'Stock Coding (SKU Code)', meaning: 'Assigning a concise standardized sequence of letters and/or numbers (**Stock Keeping Unit — SKU**) uniquely identifying ONE exact item spec, size, and packaging!' },
      { term: 'Mnemonic Coding', meaning: 'Memorable abbreviation coding whose letters hint cleanly at item identity—e.g., **`ST-PPR-A4`** (`Stationery – Paper – A4 size`) or **`EL-CBL-25`** (`Electrical – Cable – 2.5 mm`).' },
      { term: 'ABC Analysis (Pareto 80/20 Inventory)', meaning: 'Classifying inventory by **annual Naira consumption value** (`Annual Units × Unit Cost`): **Class A** (~10–20% items = ~70–80% Naira value, tight daily control!); **Class B** (moderate); **Class C** (~50% tiny items = ~5–10% value, bulk simple bins!).' },
      { term: 'Barcode / QR Code (Automated ID)', meaning: 'Machine-readable optical line or 2D square symbol encoding the SKU cleanly so laser/phone scanners enter exact receipts and sales with near-zero typing typos!' },
    ],
    formulas: [
      { label: 'ABC Annual Usage Value Formula', expression: 'Annual Consumption Value (₦)  =  Annual Quantity Used/Sold  ×  Unit Cost (₦)   ──▶   Sort High → Low (70/20/10% Tiers!)', notes: 'Never sort ABC solely by Unit Price or solely by Quantity—always multiply **Quantity × Unit Cost**!' },
      { label: 'Golden One-Item One-Code Law', expression: 'Same Exact Spec  =  ONLY ONE SKU Code!    |    Even Slightly Different Size / Voltage / Colour  =  BRAND NEW Unique SKU Code!', notes: 'Never share one code across Red Paint and Blue Paint—you’ll never know which colour ran out!' },
    ],
    sections: [
      {
        heading: 'Designing Clean Classification & Coding Systems (Eliminating Variety & Duplicates)',
        paragraphs: [
          'Coding starts with **Classification & Standardization**: trim pointless overlapping brand clutter first (*Variety Reduction*—do we really need 9 identical brands of black biro?), group logically into Main Classes (**Raw, Electrical, Stationery, Packaging, Tools**), and pick a crystal-clear code architecture: **Simple Sequential Numerical (`0001…9999`)** works for barcode scanners yet gives zero visual hint; **Block/Decimal Classification (`14.02.08`)** mirrors Dewey library depth cleanly; while **Alpha-Numeric Mnemonic (`PN-GLS-005L` = Paint – Gloss – 5 Litre)** empowers humans AND computers cleanly!',
          'Verify two golden safeguards: keep every SKU code **identical fixed length** where practical (so `004` sorts cleanly before `040`!), avoid confusing look-alike characters (`O` vs `0`, `I` vs `1`), and print a crisp **Master Vocabulary / Stock Catalogue**!',
        ],
      },
      {
        heading: 'Applying ABC Analysis & Barcode / QR Scanning in Practice',
        paragraphs: [
          'Why waste expensive storekeeper hours counting ₦10 iron nails every week while ₦450,000 diesel-generator fuel injectors vanish silently?! **ABC (Pareto) Classification** focuses intense daily scrutiny onto **Class A** vital-few high-Naira items (tight weekly counts, locked security cages, low safety cushions watched like hawks!), applies balanced monthly checks onto **Class B**, and uses simple two-bin or semi-annual bulk reviews on cheap tiny **Class C** screws and clips!',
          'Pair structured SKUs seamlessly with **Barcodes (1D stripes)** or **QR Codes (2D squares)**—turning slow hand-written tally errors into 0.2-second scan-and-go checkout!',
        ],
      },
    ],
    typesList: [
      { name: 'Mnemonic & Alpha-Numeric Codes', description: 'Meaningful letter/number abbreviations helping clerks decode category and size at a glance.', example: '`EL-SW-13A` (Electrical – Switch – 13 Amp) or `ST-ENV-A4` (Stationery – Envelope – A4).' },
      { name: 'ABC (Annual Naira Value) Classification', description: 'Pareto segmentation sorting inventory by `Annual Qty × Unit Price` into A (tight control), B (moderate), C (light).', example: 'Laptops & Servers = Class A; Toner = Class B; Paperclips = Class C.' },
      { name: 'VED (Vital-Essential-Desirable) Spare Parts', description: 'Classification strictly by *downtime impact*: Vital spares stop the whole plant instantly if missing (even if cheap!).', example: 'A ₦3,000 boiler safety valve ranks **Vital (V)** despite tiny price!' },
    ],
    characteristics: [
      'A strict One-to-One rule holds: one unique specification maps to ONE exact SKU code nationwide.',
      'Good codes permit endless future additions cleanly without renumbering older shelves.',
      'ABC sorts by TOTAL annual spend (`Qty × Cost`), NOT unit price alone—buying 50,000 cartons of ₦200 sugar beats 1 single ₦500k desk!',
      'Standardizing parts before coding often cuts bloated duplicate SKUs by 15–30% immediately.',
    ],
    advantages: [
      'Wipes out ambiguous regional slang names and expensive duplicate reorders permanently.',
      'ABC focuses scarce auditing and lockup budgets squarely onto 75–80% of store Naira value.',
      'Barcode/QR SKUs slash receiving, picking, and stocktaking errors near zero.',
    ],
    disadvantages: [
      'Overlong 18-character messy codes cause manual keying typos when barcodes tear.',
      'Mixing `0` (zero) with `O` (letter O) inside alphanumeric codes sparks constant human confusion.',
      'Neglecting cheap **Class C** items that happen to be **Vital (“V”)** (like a ₦1,500 critical pump seal!) still halts plants if ignored blindly!',
    ],
    table: {
      title: 'Comparing Four Common Inventory Coding Systems',
      headers: ['Coding Style', 'Sample Code', 'Biggest Strength', 'Weakness'],
      rows: [
        ['Simple Numerical', '`00412`', 'Compact, fast for scanners/computers', 'No visual clue what item is without lookup'],
        ['Alphabetical', '`AA-BC`', 'Short letters only', 'Runs awkwardly messy past a few hundred SKUs'],
        ['Mnemonic / Alpha-Numeric', '`EL-LED-18W`', 'Humans immediately read Class + Type + Size!', 'Slightly longer; must avoid `O/0` & `I/1` confusion'],
        ['Decimal Classification', '`04.12.008`', 'Infinitely expandable hierarchical sub-groups', 'Misplaced decimal point swaps whole categories'],
      ],
    },
    diagram: {
      title: 'ABC Pareto Inventory Curve (80/20 Value Rule)',
      ascii:
        '  100% ┼                                          .── [Class C: 50% SKUs, 5% ₦!]\n' +
        '   90% ┼                            .─────────────′\n' +
        '   75% ┼             .──────────────′   <── [Class B: 30% SKUs, 15% ₦]\n' +
        '  (₦)  ┼     .──────′  [Class A: Only ~15–20% SKUs = ~75–80% Naira Value — Lock & Count Weekly!]\n' +
        '    0% └────┴───────────────────────┴──────────────────────────────────▶ % of Stock SKUs',
      description: 'Cumulative Pareto curve proving a small Class A subset dominates total Naira inventory spend and merits strictest control.',
    },
    workedExamples: [
      {
        problem: 'Rank these 4 items into **ABC Classes** properly using `Annual Consumption Value`:\n• Item W: 10,000 units/yr @ ₦50\n• Item X: 200 units/yr @ ₦40,000\n• Item Y: 500 units/yr @ ₦6,000\n• Item Z: 5,000 units/yr @ ₦30.',
        steps: [
          'Calculate `Annual Value = Annual Units × Unit Cost` for every SKU first!',
          '• Item X: `200 × ₦40,000 = ₦8,000,000` (**68.7%** — Highest!) → **Class A**.',
          '• Item Y: `500 × ₦6,000 = ₦3,000,000` (**25.8%**, cumulative 94.5%) → **Class A/B** (usually **Class B** moderate!).',
          '• Item W: `10,000 × ₦50 = ₦500,000` (**4.3%**) & Item Z: `5,000 × ₦30 = ₦150,000` (**1.3%**) → **Class C** (cheap high-count screws/clips!).',
        ],
        answer: 'Total = ₦11,650,000 → **Class A:** Item X (₦8.0m); **Class B:** Item Y (₦3.0m); **Class C:** Items W & Z (₦650k combined).',
      },
      {
        problem: 'Design a clean, standardized **Mnemonic Alpha-Numeric Code** format for a school supplies store stocking: 24-pack Blue Ballpoint Pens, 24-pack Red Ballpoint Pens, 60-leaf Exercise Books, and A4 Printing Reams.',
        steps: [
          'Fix tidy 3-segment structure: `[2-Letter Category]-[3-Letter Item]-[2/3-Char Variant]` avoiding `O`/`0` clashes.',
          '• Blue Pens (24-pk): `WR-PEN-BLU` | Red Pens (24-pk): `WR-PEN-RED` (distinct SKU per colour!).',
          '• 60-leaf Book: `BK-EXR-060` | A4 Ream: `PP-PRN-0A4`.',
        ],
        answer: 'Standardized fixed-length mnemonic SKUs (`WR-PEN-BLU`, `WR-PEN-RED`, `BK-EXR-060`, `PP-PRN-0A4`)—one unique code per colour/variant!',
      },
    ],
    keyPoints: [
      'Classification organizes items logically BEFORE coding; Coding assigns ONE unambiguous SKU per unique specification.',
      'Alpha-Numeric Mnemonic codes combine human readability with crisp computer sorting.',
      'ABC Analysis segments inventory strictly by `Annual Quantity × Unit Cost`—never unit price alone!',
      'Concentrate heavy lockup security and frequent cycle counts onto **Class A** (~70–80% Naira value), while checking Class C via simple two-bin rules.',
      'Combine ABC with **VED** (Vital spares) so cheap mission-critical seals still stay safely in stock.',
    ],
    topicSummary: 'Stock classification and coding eliminate vague duplicate naming across warehouses—using clean mnemonic SKU structures, barcode automation, ABC annual-value prioritization, and VED criticality checks.',
    practiceQuestions: [
      { question: 'Distinguish cleanly between Stock Classification and Stock Coding.', answer: 'Classification groups materials into logical families/tiers (like Stationery vs Electrical or ABC); Coding assigns each exact unique item its own standardized alphanumeric/numeric SKU identifier.', explanation: 'Classify first, then code cleanly.' },
      { question: 'What is “Mnemonic Coding,” and give one crisp warehouse SKU example?', answer: 'Coding using suggestive abbreviations that remind staff of item identity—e.g., `FT-BLT-M10` for Fasteners – Bolt – M10.', explanation: 'Reduces picking misreads.' },
      { question: 'How is an item’s ABC tier determined mathematically?', answer: 'Multiply Annual Usage Quantity × Unit Cost for each SKU, sort largest to smallest, and group ~70–80% spend into Class A, ~15–20% Class B, and ~5–10% Class C.', explanation: 'Applies Pareto 80/20 rule cleanly.' },
      { question: 'Why might a tiny ₦2,500 Class C rubber gasket still need tight emergency minimum stock like a Class A motor?', answer: 'Because under **VED (Vital, Essential, Desirable)** classification, lacking one Vital cheap gasket halts an entire multi-million-naira machine!', explanation: 'Pair ABC spend control with VED criticality!' },
      { question: 'State two coding errors designers must strictly avoid when building SKU patterns.', answer: 'Sharing one SKU across two colours/sizes, and mixing confusing look-alike characters (`O` vs `0` or `I` vs `1`) without barcodes.', explanation: 'Ambiguity breeds mis-picks and wrong stock counts.' },
      { question: 'Explain how Barcodes or QR labels accelerate warehouse receiving and issue accuracy.', answer: 'Optical scanners inject exact 12-digit SKU strings instantaneously into software in <0.5 seconds, wiping out manual transposition errors.', explanation: 'Essential for high-SKU depots.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'First Term',
    order: 7,
    title: 'Receiving & Inspection Procedures',
    summary: 'Complete Receiving Gate Protocol: Checking LPO & Waybill, Unloading Safely, Blind Physical Counting, Quality Testing, Handling Shortages/Breakages & Completing Goods Received Notes (GRN).',
    readMinutes: 16,
    notes: [],
    introduction:
      'More money walks right past an unguarded **Receiving Bay** than thieves ever steal through back fences! If a lazy clerk scribbles a blind signature onto a vendor’s delivery note while cartons sit unopened on the lorry—only to discover 12 crushed bottles and 5 missing boxes next morning—the vendor calmly waves your own signed clean receipt in court! Tight **Receiving & Inspection Procedures** halt quantity shortages and fake quality right at the gate.',
    definitions: [
      { term: 'Receiving Procedure', meaning: 'Standardized sequence verifying arriving supplier shipments against active LPOs—covering lorry check-in, safe unloading, blind count, quality testing, Quarantine gating, and formal documentation.' },
      { term: 'Goods Received Note (GRN)', meaning: 'Official serially numbered internal receipt raised ONLY by the Receiving Storekeeper confirming exact **verified good quantity & spec accepted**—copied to Purchasing, Accounts Payable, and Stock Records!' },
      { term: 'Waybill / Delivery Note', meaning: 'Carrier document travelling with incoming truck cargo listing packages shipped—signed ONLY conditionally (*“Counted & Checked”* or *“Unexamined”* where unavoidable) after inspection!' },
      { term: 'Blind Copy of Purchase Order (LPO)', meaning: 'Receiving bay’s copy of the company’s LPO showing exact item codes and specifications with **quantities left blank**, forcing honest physical counting rather than copying!' },
      { term: 'Discrepancy / Rejection Report (Goods Returned Note)', meaning: 'Formal exception notice documenting missing boxes, wrong dimensions, leaked drums, or lab-test failures so suppliers issue replacement stock or Credit Notes before invoice payment.' },
    ],
    formulas: [
      { label: 'Unbreakable Gate Receiving Sequence', expression: 'Verify Valid LPO!  →  Count Boxes BLINDLY!  →  Inspect Quality / Quarantine!  →  Raise GRN (Good Qty Only!) + Reject Slip!', notes: 'NEVER raise a GRN for broken or missing boxes—log ONLY accepted good units on the GRN and list faults separately!' },
      { label: 'Invoice Guard Formula', expression: 'Accounts Pays ONLY Up To:   min(LPO Price/Qty, Verified Good GRN Qty, Vendor Invoice)!', notes: 'No valid signed GRN = Accounts freezes cheque payment immediately!' },
    ],
    sections: [
      {
        heading: 'Seven-Step Receiving Workflow at the Warehouse Dock',
        paragraphs: [
          'Every truck rolling up to the gate follows a crisp **7-Step Inspection Discipline**: **1. Gate Authorization Check**—confirm the shipment matches a real open **LPO** (turn away un-ordered “surprise” drop-offs politely—a classic vendor dumping scam!); **2. External Seal & Moisture Check**—inspect truck tarps, padlocks, and intact cartons before lifting straps; **3. Safe Offloading into Receiving/Quarantine Zone** (never mix directly onto active shelves yet!); **4. Blind Physical Count & Weigh Check**—verify exact pieces/kilograms on **Blind LPO Copy**.',
          '**5. Technical / Quality Inspection**—test sample batches for moisture, gauge, expiry dates, or colour spec; **6. Segregate Rejects**—tag failed items with bright red **“REJECT / HOLD”** labels and issue a formal **Discrepancy Note** copied to Purchasing + Supplier immediately; and **7. Complete Multi-Copy GRN**—record exact good accepted units cleanly to trigger Accounts Three-Way Match and Bin Card shelf placement!',
        ],
      },
      {
        heading: 'Handling Shortages, Over-Deliveries & Conditional Carrier Signatures',
        paragraphs: [
          'Never let delivery drivers pressure you into signing a clean Waybill blindly! If time prevents opening 40 sealed crates while the courier rushes away, write clearly above your signature: **“Received 40 sealed cartons — Contents UNEXAMINED”**—preserving your legal right to report concealed breakages within 24–48 hours! What if a supplier delivers **MORE** than ordered (**Over-Delivery**—say 60 bags instead of 50)? Never blindly accept unpaid excess without Purchasing’s written approval—either return the extra 10 on the same lorry or obtain a Purchasing Order Amendment!',
        ],
      },
    ],
    typesList: [
      { name: 'Blind Quantity Verification', description: 'Unbiased piece/weight counting using blanked LPO copies or digital barcode scans.', example: 'Counting 46 actual detergent cartons instead of blindly trusting “50” printed on driver slip.' },
      { name: 'Technical / Quality Assurance Gate', description: 'Checking expiry windows (>12 months remaining!), moisture meter grains, fabric GSM, chemical purity.', example: 'Rejecting milk tins arriving just 3 weeks before expiry date!' },
      { name: 'GRN & Exception Documentation', description: 'Clean multi-copy Goods Received Note (Good stock) paired with Discrepancy/Rejection Note (faults/shortages).', example: 'Routing GRN Copy 1 → Accounts, Copy 2 → Purchasing, Copy 3 → Bin/Stock Book.' },
    ],
    characteristics: [
      'Un-ordered deliveries lacking a matching active LPO must be refused politely at the receiving gate.',
      'Only GOOD accepted units appear as positive entries onto active store Bin Cards via the GRN.',
      'Expiry-dated food/pharma shipments need strict minimum **Shelf-Life Remaining** rules (e.g., ≥75% shelf life!) checked at Receiving.',
      'Always capture carrier driver’s counter-signature right onto any Shortage/Damage note BEFORE the truck leaves the compound!',
    ],
    advantages: [
      'Blocks short-weight fraud, near-expiry dumping, and substandard substitute batches before entering stock.',
      'Gives Accounts Payable rock-solid proof for fair Three-Way Invoice Matching.',
      'Protects storekeepers cleanly from inheriting mystery missing cartons days later.',
    ],
    disadvantages: [
      'Rushing dock offloading without blind counts shifts supplier shortages onto the Storekeeper’s head!',
      'Mixing rejected damaged crates accidentally back onto clean active racks ruins good batches.',
      'Slow multi-day Quarantine backlog congests narrow receiving bays unless QC inspects promptly.',
    ],
    table: {
      title: 'Receiving Bay Decision Matrix: Matching Scenario to Action',
      headers: ['Arrival Finding at Gate', 'Immediate Storekeeper Action', 'Document Raised / Notified'],
      rows: [
        ['No valid open LPO on file', 'Refuse unloading at gate (phone Purchasing first)', 'Gate Log Rejection Note'],
        ['48 good bags received vs 50 ordered', 'Record **48 ONLY** accepted; get driver counter-sign', 'GRN (48 bags) + Shortage Discrepancy Note (2 short)'],
        ['5 leaking/damp tins inside 40-tin crate', 'Accept 35 good; Quarantine & tag 5 Red “REJECT”', 'GRN (35 good) + Rejection/Return Note (5 fault)'],
        ['Driver refuses to wait for box opening', 'Count outer boxes only + write “UNEXAMINED” clearly', 'Conditional Waybill Signature; inspect inside 24 hrs!'],
      ],
    },
    diagram: {
      title: '7-Step Gate Receiving & GRN Flow',
      ascii:
        '  [Lorry + Waybill] ─▶ [1. Match LPO?] ─(YES)─▶ [2. Offload Quarantine] ─▶ [3. Blind Count & QC]\n' +
        '                                                                                │\n' +
        '                    ┌── PASS ──▶ [GRN (Good Qty!) ─▶ Bin Card + Accounts!] ◀───┤\n' +
        '                    └── FAIL ──▶ [Red Reject Tag + Discrepancy Report ─▶ Vendor!]',
      description: 'Dockside receiving workflow isolating bad/short shipments early before good inventory clears into storage bins.',
    },
    workedExamples: [
      {
        problem: 'A textile warehouse LPO ordered **200 rolls** of blue cotton shirting. The lorry arrives with **185 good blue rolls, 10 torn grease-stained rolls, and 5 missing rolls**. Complete the receiving verdict cleanly!',
        steps: [
          '1. Have the lorry driver witness and counter-sign the shortfall/damage before driving out!',
          '2. Raise **Goods Received Note (GRN)** strictly for **185 good blue rolls** ONLY (moving ONLY 185 onto active Store Bins!).',
          '3. Quarantine/return the 10 greasy rolls and raise a **Discrepancy / Rejection Report** notifying Purchasing + Accounts (`10 damaged + 5 short = 15 rolls pending Credit Note or replacement`).',
        ],
        answer: 'Issue **GRN for 185 good rolls**; isolate/return 10 stained rolls; log Discrepancy Report (15 rolls variance) co-signed by driver before departure.',
      },
      {
        problem: 'Why should an LPO copy sent to the Receiving Gate Clerk intentionally hide/blank out the “Quantity Ordered” column?',
        steps: [
          'If “100 bags” sits printed boldly right in front of a busy clerk, human laziness tempts them to glance quickly and tick “100” without counting bag-by-bag!',
          'A **Blind Receiving Copy** forces actual manual counting (`96 bags!`), exposing sneaky 4% driver pilferage immediately!',
        ],
        answer: 'Blind copies eliminate lazy rubber-stamping and force accurate physical counts that expose short deliveries right at the gate.',
      },
    ],
    keyPoints: [
      'Refuse un-ordered arrivals lacking an active LPO; inspect seals and count blindly inside Quarantine bays first.',
      'Never sign a clean unverified driver Waybill—inspect or endorse clearly “Contents Unexamined.”',
      'Raise the Goods Received Note (GRN) strictly for verified GOOD accepted units and copy Accounts + Purchasing.',
      'Tag damaged/expired rejects Red immediately and capture the driver’s counter-signature on Discrepancy Notes before departure.',
      'Check remaining shelf life rigorously at arrival—never let vendors dump near-expired stock into stores.',
    ],
    topicSummary: 'Rigorous receiving gates verify LPO authority, count blindly inside quarantine zones, test quality and expiry dates, isolate rejects promptly, and issue honest multi-copy GRNs powering airtight Accounts Three-Way Matching.',
    practiceQuestions: [
      { question: 'Define a Goods Received Note (GRN) and name the three departments that receive copies.', answer: 'A serially numbered receiving document confirming exact good units accepted into store; copies route to Accounts Payable, Purchasing, and Store Records/Bin Card.', explanation: 'Triggers honest invoice payment.' },
      { question: 'Explain “Blind Receiving” and state why top warehouses insist on it.', answer: 'Providing the receiving clerk an LPO copy showing item descriptions WITHOUT pre-printed quantities so they must genuinely count every carton.', explanation: 'Catches short-weight thefts cleanly.' },
      { question: 'If 80 cartons arrive on LPO #502, yet 6 are crushed and wet, what exact figure enters the GRN?', answer: '74 good cartons ONLY (record the 6 crushed cartons separately on a Rejection/Discrepancy Report co-signed by the driver).', explanation: 'Bin Cards must hold strictly usable good stock.' },
      { question: 'What phrase protects the company legally if a courier refuses to stay while 50 sealed crates are unpacked?', answer: 'Sign cleanly for carton count ONLY adding **“Received Sealed — Contents Unexamined”** clearly before signature.', explanation: 'Preserves prompt claim rights for hidden damage.' },
      { question: 'What should a Storekeeper do when an un-ordered truck drops off goods without any matching LPO?', answer: 'Halt unloading at the gate politely and notify Purchasing immediately—never accept unauthorized vendor deliveries blindly.', explanation: 'Prevents unwanted stock dumping and surprise bills.' },
      { question: 'State two technical quality checks performed at Receiving for packaged foods or pharmaceuticals.', answer: 'Checking remaining shelf-life/expiry margins (e.g., ≥75% shelf life remaining) and inspecting carton seals/moisture levels for tampering.', explanation: 'Protects consumer safety and stops dead stock.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'First Term',
    order: 8,
    title: 'Bin Cards & Stock Record Cards',
    summary: 'Physical Bin Cards (Quantities Only at Shelf!) vs Store Ledger / Stock Record Cards (Quantities + Unit Cost + Naira Values in Office), Live Posting & Dual Reconciliation.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Ask a sharp Storekeeper *“How many bags of white sugar sit on Shelf B4 right this second?”*—they glance straight at the clipped **Bin Card** hanging right on the bin! Ask Accounts *“What is that sugar worth in Naira under FIFO?”*—they open the **Stock Record (Store Ledger) Card** sitting inside the office! Understanding why firms keep **Quantities Only** on Bin Cards at shelves while locking **Naira Cost Values** safely inside Stock Ledger Cards unites swift physical picks with clean financial audits.',
    definitions: [
      { term: 'Bin Card (Shelf Tag / Stock Card)', meaning: 'Physical record card clipped directly onto the storage rack/bin logging ONLY **Quantities** (`Receipts, Issues, Running Physical Balance`, plus SKU Code, Min/Max/Reorder levels)—carrying **NO Naira prices**!' },
      { term: 'Stock Record Card (Store Ledger Card)', meaning: 'Detailed inventory accounting card kept inside the Accounts/Cost Office tracking BOTH **Quantities** AND **Unit Cost + Total Naira Value** (`Receipts Dr | Issues Cr | Valued Balance`).' },
      { term: 'Bin Number / Location Code', meaning: 'Exact physical shelf address printed atop every Bin Card (e.g., `Zone A – Rack 03 – Shelf B – Bin 04`) guiding instant picker navigation.' },
      { term: 'Continuous Transaction Posting Rule', meaning: 'Posting EVERY GRN receipt and EVERY MRN issue immediately onto the Bin Card at the physical shelf moment—zero delayed Friday catch-up!' },
      { term: 'Book-to-Physical Reconciliation', meaning: 'Cross-checking **Physical Bin Count === Bin Card Quantity === Store Ledger Card Quantity** periodically to spot theft, unposted MRNs, or clerical arithmetic slips.' },
    ],
    formulas: [
      { label: 'Core Running Bin Balance Formula', expression: 'Opening Bin Qty  +  GRN Receipts In  −  MRN Issues Out  =  Closing Physical Shelf Qty!', notes: 'Zero negative shelf balances ever allowed—if calculation turns negative, an earlier GRN was missed!' },
      { label: 'Two-Card Division Rule', expression: 'BIN CARD (At Shelf, Storekeeper) = QUANTITY ONLY!   ||   STOCK LEDGER CARD (At Office, Cost Clerk) = QUANTITY + NAIRA COST VALUE!', notes: 'Keeping prices OFF public warehouse racks protects supplier confidentiality and prevents staff judging high-value theft targets!' },
    ],
    sections: [
      {
        heading: 'Comparing Bin Cards vs. Store Ledger Cards: Location, Content & Purpose',
        paragraphs: [
          'Why keep **two** cards tracking the exact same SKU? Think smart **Internal Control & Privacy**! The **Bin Card** stays fastened physically right at the **Bin/Rack** inside the storeroom (`SKU, Description, Bin Location, Max/Min/Reorder Levels, Date, Doc Ref [GRN/MRN], Qty In, Qty Out, Qty Balance`). Because casual warehouse loaders and visiting drivers walk near outer shelves, **Bin Cards omit ALL Naira costs**—nobody reads supplier buy prices or targets ₦90,000 luxury valves!',
          'Meanwhile, the **Stock Record (Store Ledger) Card** resides cleanly inside the **Cost/Accounts Office**, maintained by a separate clerk using exact copies of those **GRNs** and **MRNs**, recording **Quantities PLUS Unit Costs & Total Naira Value** (`FIFO/LIFO/Weighted Average`)!',
        ],
      },
      {
        heading: 'Updating Live & Spot-Checking Book-to-Physical Matches',
        paragraphs: [
          'Look how clean **Dual Reconciliation** feels during spot audits: an auditor walks randomly up to Bin `B-04`, physically counts **85 cartons** on the pallet, reads **85** on the clipped Bin Card (`Last entry: MRN #412`), then walks into Accounts and confirms **85 cartons @ ₦4,000 = ₦340,000** on the Stock Ledger Card! If the physical pile shows **80** while both cards read **85**, either an unauthorized **5-carton theft** happened OR an unposted MRN sits forgotten in someone’s apron! Never alter cards secretly—investigate variances cleanly via formal **Stock Adjustment Notes**!',
        ],
      },
    ],
    typesList: [
      { name: 'Manual Bin Card (Quantities Only)', description: 'Durable cardboard tag hanging in plastic pocket right on physical storage rack/pallet.', example: 'Tracks GRN #108 (+200), MRN #301 (−45) → Balance `155 units`.' },
      { name: 'Store Ledger / Stock Record Card (Valued)', description: 'Office accounting card pricing every receipt and issue into Naira COGS & Asset balances.', example: 'Maintained inside Accounts/Inventory ERP using FIFO or Weighted Average.' },
      { name: 'Barcode / ERP Digital Twin', description: 'Modern software syncing tablet shelf scans simultaneously into both quantity bins and valued Accounts ledger.', example: 'Handheld scanner updating Bin & Valuation live in real time.' },
    ],
    characteristics: [
      'Bin Cards record **Quantities ONLY** (never Naira costs!) and live physically inside the Store.',
      'Stock Ledger Cards record **Quantities + Unit Costs + Naira Values** and live inside the Cost/Accounts Office.',
      'Always print **Min, Max, and Reorder Levels** prominently right across the header of both cards!',
      'Write **Doc Ref (`GRN #` / `MRN #`)** on every single Bin Card row—no mystery unreferenced entries!',
    ],
    advantages: [
      'Segregation between physical Storekeeper (Bin Card) and Office Cost Clerk (Ledger Card) blocks concealed inventory fraud.',
      'Hiding Naira supplier prices off warehouse walls protects pricing confidentiality and deters targeted theft.',
      'Header Reorder Levels alert Storekeepers instantly the exact moment a stock issue drops below threshold.',
    ],
    disadvantages: [
      'Manual arithmetic subtraction errors (`155 − 45 = 120`!) create false paper variances unless audited cleanly.',
      'Forgetting to update Bin Cards immediately during busy truck loading causes double-booking.',
      'Small retail kiosks without Accounts clerks find dual paper cards redundant unless automated via barcode POS.',
    ],
    table: {
      title: 'Bin Card vs. Stock Record (Store Ledger) Card Side-by-Side',
      headers: ['Feature', 'Bin Card', 'Stock Record (Store Ledger) Card'],
      rows: [
        ['Physical Location', 'Attached right AT the bin/rack in Store', 'Kept inside Cost / Accounts Office'],
        ['Person Updating', 'Storekeeper / Shelf Picker', 'Accounts / Cost Inventory Clerk (Separate!)'],
        ['Information Shown', 'Quantities ONLY (In, Out, Balance) + Min/Max/Reorder', 'Quantities PLUS Unit Cost & Naira Values (Dr/Cr/Bal)'],
        ['When Posted?', 'Immediately at exact physical receipt/issue moment', 'From routed GRN & MRN slips daily'],
        ['Primary Role', 'Fast physical shelf control & reorder trigger', 'Financial inventory valuation, COGS & independent audit'],
      ],
    },
    diagram: {
      title: 'Independent Dual-Card Control Check',
      ascii:
        '  [GRN / MRN Slip] ──┬──▶ [STORE BIN CARD (Quantities Only @ Shelf)] ──┐\n' +
        '                     │                                                   ├──▶ AUDIT MATCH! ✓\n' +
        '                     └──▶ [OFFICE LEDGER CARD (Qty + ₦ Value @ Accts)] ──┘',
      description: 'Dual posting flow feeding identical GRN/MRN quantity changes to physical storekeepers and separate office cost accountants.',
    },
    workedExamples: [
      {
        problem: 'Post these August entries cleanly onto **Bin Card `SKU: ST-A4-500` (Reorder Level: 40 reams)** and advise action:\n• Aug 1: Opening Balance = 95 reams.\n• Aug 5: GRN #210 received +100 reams.\n• Aug 12: MRN #504 issued −80 reams to Print Room.\n• Aug 19: MRN #519 issued −78 reams to Exam Office.',
        steps: [
          'Aug 1 Balance: **95 reams**.',
          'Aug 5 (+GRN #210: +100): `95 + 100 = 195 reams`.',
          'Aug 12 (−MRN #504: −80): `195 − 80 = 115 reams`.',
          'Aug 19 (−MRN #519: −78): `115 − 78 = 37 reams`!',
          'Check Reorder Alert: `37 reams < Reorder Level (40 reams)` → **TRIGGER PURCHASE REQUISITION IMMEDIATELY!**',
        ],
        answer: 'Closing Balance Aug 19 = **37 reams**; breached Reorder Level (40), so Storekeeper raises urgent Purchase Requisition on Aug 19!',
      },
      {
        problem: 'During an audit of Bin `F-12`, physical count finds **62 bags**, Bin Card reads **68 bags**, and Office Stock Ledger Card reads **68 bags**. Suggest the two likeliest reasons and immediate step.',
        steps: [
          'Both cards agree (**68**), meaning Cost Clerk and Storekeeper logged identical past paperwork cleanly—yet 6 physical bags are missing from the pallet!',
          'Likely causes: (1) Emergency issue of 6 bags released WITHOUT writing MRN/updating Bin Card; OR (2) Pilferage/theft of 6 bags!',
          'Step: Search dock/workshops immediately for any unlogged emergency slip; if none exists, report formal **−6 bag Variance** to Management for investigation & write-off approval.',
        ],
        answer: 'Likely unrecorded emergency issue OR 6-bag pilferage; search for missing MRN first, then escalate official shortage report.',
      },
    ],
    keyPoints: [
      'Bin Cards stay attached at store bins logging ONLY Quantities and Doc Refs—never Naira unit prices!',
      'Stock Record (Store Ledger) Cards sit inside Accounts logging BOTH Quantities AND Naira Values.',
      'Update Bin Cards instantaneously on the spot as goods enter (GRN) or issue (MRN).',
      'Always display Minimum, Maximum, and Reorder Levels atop Bin Cards so low stock triggers immediate PR alerts.',
      'Segregating Bin Card keepers from Ledger Card keepers provides airtight independent cross-verification.',
    ],
    topicSummary: 'Bin Cards and Office Stock Record Cards complement each other seamlessly—combining live quantity tracking at physical racks with private Naira valuation in Accounts to prevent stock-outs, pricing leaks, and unnoticed pilferage.',
    practiceQuestions: [
      { question: 'State three core differences between a Bin Card and a Stock Record (Store Ledger) Card.', answer: 'Location (bin rack vs Accounts office), Person keeping it (Storekeeper vs Accounts clerk), and Values (Quantities only vs Quantities + Naira Costs).', explanation: 'Core internal segregation design.' },
      { question: 'Why are Naira unit costs intentionally left OFF physical Bin Cards hanging inside warehouses?', answer: 'Protects confidential vendor pricing from casual visitors/drivers and avoids advertising high-value luxury spares to opportunistic thieves.', explanation: 'Security and commercial secrecy.' },
      { question: 'Which exact two source documents drive nearly every receipt and issue row on a Bin Card?', answer: 'Goods Received Note (GRN) for receipts IN, and signed Material Requisition Note (MRN) for issues OUT.', explanation: 'Zero unreferenced manual entries.' },
      { question: 'Why must Bin Cards be updated IMMEDIATELY when handing out materials instead of Friday afternoon?', answer: 'Live balances prevent double-promising empty shelves, catch negative clerical errors instantly, and trigger Reorder alerts right on time.', explanation: 'Real-time accuracy keeps production flowing.' },
      { question: 'Bin Balance = 54 cartons, Physical Shelf Count = 54 cartons, Office Stock Ledger Card = 64 cartons. Where did the slip most likely occur?', answer: 'Likely an MRN of 10 cartons entered the Bin Card properly at the shelf yet wasn’t posted or got lost before reaching the Office Ledger Clerk!', explanation: 'Physical & Bin Card match cleanly.' },
      { question: 'What three threshold numbers printed across the top of a Bin Card guide daily storekeepers?', answer: 'Minimum Stock Level, Reorder Level, and Maximum Stock Level.', explanation: 'Instant visual triggers on every shelf.' },
    ],
  },
];
