import type { ExtraSubjectTopic } from '../../types';

export const STORE_MGMT_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-store-mgmt-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'Third Term',
    order: 17,
    title: 'Warehouse Safety & Reorder Levels',
    summary: 'Preventing Stockouts & Overstocking: Setting Reorder Level, Minimum Stock, Maximum Stock & Economic Order Quantity (EOQ) Formulas with Calculations.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Running a busy Nigerian supermarket or factory warehouse without mathematical **Stock Control Levels** creates twin disasters: either shelves run empty (**Stockout**—losing furious customers and idling machines!), or too much cash lies trapped in unsold cartons (**Overstocking**—causing spoilage, pilferage, and bank overdrafts!). Let us compute exact **Reorder Levels**, **Buffer Safety Stock**, and **Economic Order Quantity (EOQ)** cleanly.',
    definitions: [
      { term: 'Reorder Level (ROL)', meaning: 'Exact remaining unit balance at which a Storekeeper MUST immediately raise a Purchase Requisition so fresh supplies arrive BEFORE existing stock hits zero!' },
      { term: 'Minimum (Safety / Buffer) Stock', meaning: 'Emergency reserve quantity held specifically to cushion unexpected surges in customer demand or late supplier deliveries along congested roads.' },
      { term: 'Maximum Stock Level', meaning: 'Upper ceiling above which stock must NEVER climb, preventing tied-up working capital, expired goods, and cramped gangways.' },
      { term: 'Lead Time (Delivery Lag)', meaning: 'Calendar days or weeks elapsed between sending an approved Purchase Order to the vendor and receiving inspected goods into store racks.' },
      { term: 'Economic Order Quantity (EOQ)', meaning: 'Scientifically ideal order size per purchase that minimizes TOTAL annual inventory cost by balancing **Ordering Costs** against **Carrying (Holding) Costs**!' },
    ],
    formulas: [
      { label: 'Classic Reorder Level Formula', expression: 'Reorder Level (ROL)  =  Maximum Daily Usage  ×  Maximum Lead Time', notes: 'Or using average rates with buffer: `ROL = (Average Usage × Average Lead Time) + Safety Stock`!' },
      { label: 'Minimum, Maximum & EOQ Formulas', expression: 'Min Stock = ROL − (Avg Usage × Avg Lead Time);   Max Stock = ROL + EOQ − (Min Usage × Min Lead Time);   EOQ = √[(2 × D × Co) ÷ Ch]', notes: '`D` = Annual demand (units), `Co` = Ordering cost per order (₦), `Ch` = Holding/carrying cost per unit per year (₦)!' },
    ],
    sections: [
      {
        heading: 'Designing Scientific Replenishment Triggers on Every Bin Card',
        paragraphs: [
          'Never wait until a shelf looks empty before calling your supplier! Suppose a sachet-water factory in Ibadan uses between **200 and 300 packs of nylon film daily**, while Lagos suppliers take **4 to 6 days** to deliver. Multiplying maximums (`300 × 6 = 1,800 packs`) guarantees that even under the worst traffic delay AND peak heat demand simultaneously, stock reaches zero ONLY at the very moment the truck reverses onto the loading bay!',
          'Setting **Maximum Stock** stops enthusiastic buyers from dumping excess cartons onto fire exits or spoiling perishable cartons just to chase tiny bulk discounts. Whenever actual store balance climbs above Maximum Stock, the Storekeeper flags Purchasing immediately to pause standing deliveries until consumption catches up.',
        ],
      },
      {
        heading: 'Balancing Ordering Costs vs. Holding Costs Using EOQ',
        paragraphs: [
          'Ordering tiny batches every Monday saves warehouse rent (**low Holding Cost**), yet racks up painful paperwork, delivery truck fees, and inspection overtime (**high Ordering Cost**). Conversely, buying an entire year’s rice stock once in January cuts truck trips to one, yet ties up millions of Naira, attracts weevils, and hikes security costs (**high Holding Cost**)!',
          'At the exact **Economic Order Quantity (EOQ)** point, Annual Ordering Cost equals Annual Holding Cost—minimizing total store expenditure completely! Always verify warehouse shelf space and expiry dates alongside EOQ math before placing perishable orders.',
        ],
      },
    ],
    typesList: [
      { name: 'Two-Bin Control System', description: 'Physical visual trigger where open Bin 1 serves daily issues while sealed Bin 2 holds exact ROL + Safety Stock.', example: 'Opening sealed Bin 2 automatically triggers an urgent purchase requisition!' },
      { name: 'Fixed Order Quantity (Q-System)', description: 'Orders fixed EOQ batch size whenever perpetual stock drops to Reorder Level.', example: 'Continuous automated POS supermarkets ordering 400 cartons whenever shelf drops to 90.' },
      { name: 'Periodic Review System (P-System)', description: 'Counts stock strictly at fixed calendar dates (e.g., every Friday) and orders whatever restores Maximum Level.', example: 'Bakery toppings topped up to 500 kg every Saturday morning.' },
    ],
    characteristics: [
      'Higher demand variability and erratic supplier transport require larger **Minimum Safety Stock** buffers.',
      'Consistent time units are mandatory: NEVER mix *daily* usage with *weekly* lead time without converting first!',
      'Safe gangways (at least 1.5 m clear aisle) and maximum stack heights prevent collapsing cartons and blocked fire exits.',
      'At the exact EOQ size, Total Annual Ordering Cost equals Total Annual Carrying Cost.',
    ],
    advantages: [
      'Eliminates costly emergency rush purchases and idle factory production shifts.',
      'Frees excess cash trapped in slow-moving cartons for productive business growth.',
      'Maintains uncluttered, safe warehouse walkways with strict rack load discipline.',
    ],
    disadvantages: [
      'EOQ assumes steady predictable demand and fixed unit prices (failing during sudden inflation spikes!).',
      'Inflated safety buffers raise insurance, space rent, and obsolescence write-offs.',
      'Neglecting periodic lead-time updates makes old Bin Card ROLs dangerously outdated.',
    ],
    table: {
      title: 'Stock Control Thresholds & Operational Triggers',
      headers: ['Control Level', 'Formula', 'What Happens If Crossed?'],
      rows: [
        ['Maximum Stock Level', 'ROL + Reorder Qty − (Min Usage × Min LT)', 'Stop further buying; space hazard, cash tie-up & spoilage risk!'],
        ['Reorder Level (ROL)', 'Max Usage × Max Lead Time', 'Raise Purchase Requisition IMMEDIATELY for EOQ batch!'],
        ['Minimum (Safety) Stock', 'ROL − (Avg Usage × Avg Lead Time)', 'Activate **Danger Level** escalation & expedite supplier dispatch!'],
        ['Danger Level', 'Avg Usage × Emergency Lead Time', 'Suspend non-urgent issues; execute urgent emergency local purchase!'],
      ],
    },
    diagram: {
      title: 'Sawtooth Inventory Replenishment Cycle (Max → ROL → Min Safety Buffer)',
      ascii:
        'Units\n' +
        ' ▲   /\\                /\\          ◄── Maximum Stock Level (Ceiling)\n' +
        ' │  /  \\    ROL ───── /──\\─────►   ◄── Order Triggered Here!\n' +
        ' │ /    \\   │  LT    /    \\\n' +
        ' │/      \\──▼───────/──────\\────►  ◄── Minimum Safety Buffer\n' +
        ' └──────────────────────────────► Time',
      description: 'Sawtooth consumption chart showing order placement at ROL so fresh delivery lands right atop Safety Stock.',
    },
    workedExamples: [
      {
        problem: 'A Kano textile store uses Component K at **Min 40 units/day**, **Avg 55 units/day**, **Max 80 units/day**. Supplier lead time is **4 to 7 days** (Avg 5.5 days), and Reorder Quantity (EOQ) is **600 units**. Calculate (a) Reorder Level, (b) Minimum Stock Level, and (c) Maximum Stock Level.',
        steps: [
          '(a) **Reorder Level (ROL)** = Max Usage × Max Lead Time = `80 × 7` = **560 units**.',
          '(b) **Minimum Stock** = ROL − (Avg Usage × Avg Lead Time) = `560 − (55 × 5.5)` = `560 − 302.5` = **257.5 units (258 units)**.',
          '(c) **Maximum Stock** = ROL + Reorder Qty − (Min Usage × Min Lead Time) = `560 + 600 − (40 × 4)` = `1,160 − 160` = **1,000 units**.',
        ],
        answer: 'ROL = **560 units**; Minimum Stock = **258 units**; Maximum Stock = **1,000 units**.',
      },
      {
        problem: 'Compute **EOQ** where Annual Demand `D = 9,000 units`, Ordering Cost `Co = ₦4,000/order`, and Annual Holding Cost `Ch = ₦200/unit`. How many orders are placed annually?',
        steps: [
          '`EOQ = √[(2 × 9,000 × 4,000) ÷ 200]` = `√(72,000,000 ÷ 200)` = `√360,000` = **600 units per order**.',
          'Number of orders/year = `D ÷ EOQ` = `9,000 ÷ 600` = **15 orders/year** (every `365 ÷ 15 ≈ 24 days`)!',
          'Check equality: Ordering Cost = `15 × 4,000 = ₦60,000`; Avg Stock Carrying Cost = `(600 ÷ 2) × 200 = ₦60,000` ✓!',
        ],
        answer: '**EOQ = 600 units** (**15 orders per year**, verifying ₦60,000 = ₦60,000!).',
      },
    ],
    keyPoints: [
      'Reorder Level (`Max Usage × Max Lead Time`) acts as the non-negotiable alarm triggering fresh purchase requisitions.',
      'Safety Stock absorbs unexpected sales spikes and highway delivery delays without halting factory output.',
      'EOQ = `√[(2 × D × Co) ÷ Ch]` balances Ordering Cost equally against Carrying Cost.',
      'Always convert weekly/monthly demand to the EXACT same time unit as Lead Time before multiplying!',
      'Clear aisles, safe floor weight limits, and unblocked emergency doors enforce warehouse safety daily.',
    ],
    topicSummary:
      'Disciplined stock control replaces guesswork with clear mathematical thresholds—ROL, Minimum Safety Stock, Maximum Ceiling, and EOQ—protecting both customer service and company cash.',
    practiceQuestions: [
      { question: 'What exact two costs does EOQ balance equally at its optimum point?', answer: 'Annual Ordering Cost and Annual Carrying (Holding) Cost.', explanation: 'Where both cost curves cross, total combined inventory expense hits its absolute minimum.' },
      { question: 'Calculate ROL if Max Usage = 120 cartons/week and Max Lead Time = 3 weeks.', answer: '360 cartons.', explanation: 'ROL = 120 × 3 = 360 cartons.' },
      { question: 'Why might a firm deliberately hold EXTRA stock above calculated EOQ before rainy-season floods?', answer: 'To hedge against imminent transport delays, acute scarcity, or steep supplier price hikes.', explanation: 'Dynamic real-world supply risks sometimes override static EOQ assumptions temporarily.' },
      { question: 'What dangerous warehouse practice violates fire and floor-loading safety immediately?', answer: 'Stacking overflow pallets inside fire exits, sprinkler zones, or pedestrian walkways.', explanation: 'Obstruction blocks evacuation and causes forklift/collapse injuries.' },
      { question: 'If Average Usage = 50/day, Avg Lead Time = 6 days, and ROL = 420 units, find Minimum Safety Stock.', answer: '120 units.', explanation: 'Min Stock = 420 − (50 × 6) = 420 − 300 = 120 units.' },
      { question: 'Differentiate Lead Time from Shelf Life.', answer: 'Lead Time is delivery waiting period after ordering; Shelf Life is usable time before a stored item expires or spoils.', explanation: 'Never set an order cycle longer than remaining safe shelf life!' },
    ],
  },
  {
    id: 'sss-store-mgmt-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'Third Term',
    order: 18,
    title: 'Preservation & Spoilage Prevention',
    summary: 'Protecting Stored Inventory from Moisture, Heat, Pests & Decay: FEFO Rotation, Cold Chains, Hermetic Storage, Fumigation & Shrinkage Control.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Every Naira spent buying quality raw materials is wasted if damp walls sprout mould across flour bags, weevils bore through stored maize, or rusty roofs drip onto steel coils! In Nigeria’s humid tropical climate, **Stock Preservation** combines smart packaging, ventilation, **FEFO rotation**, cold-chain discipline, and strict pest prevention to protect physical value.',
    definitions: [
      { term: 'Deterioration / Spoilage', meaning: 'Chemical, biological, or physical breakdown (rust, rot, souring, caking, fading) destroying a product’s usefulness or safety before issue.' },
      { term: 'FEFO (First-Expired, First-Out)', meaning: 'Mandatory physical shelf-rotation rule issuing items with the **earliest expiry date FIRST**—crucial for drugs, foods, paints, and batteries!' },
      { term: 'Relative Humidity & Moisture Control', meaning: 'Regulating airborne water vapour using silica desiccants, dehumidifiers, slatted pallets, and sealed vapour barriers to stop rust and mould.' },
      { term: 'Fumigation & Integrated Pest Management (IPM)', meaning: 'Combining spotless sweeping, sealed rodent traps, physical screening, and certified non-contaminating chemical fumigation to protect stored goods.' },
      { term: 'Shelving Dunnage / Pallets', meaning: 'Elevated wooden or plastic platforms keeping sacks and cartons at least **15–30 cm off damp concrete floors and away from walls**!' },
    ],
    formulas: [
      { label: 'Spoilage Shrinkage Rate (%)', expression: 'Spoilage Loss (%)  =  (Value of Spoiled / Expired Stock ÷ Total Value Issued & Held)  ×  100%', notes: 'Keeping spoilage under **0.5–1%** protects supermarket and agro-store margins dramatically!' },
      { label: 'Safe Grain Moisture Ceiling', expression: 'Safe Cereal/Grain Storage Moisture  ≤  12% – 13%   (plus warehouse air clearance ≥ 30 cm around walls)', notes: 'Wet grain (> 14%) heats up rapidly, growing toxic **Aflatoxin** fungi inside bags!' },
    ],
    sections: [
      {
        heading: 'Physical & Environmental Barriers Against Tropical Spoilage',
        paragraphs: [
          'Tropical heat and monsoon humidity accelerate corrosion, insect breeding, and chemical decay rapidly. Never dump sacks directly onto bare cement—concrete sweats moisture upward via **capillary rise**, turning bottom bags of cement or sugar rock-hard overnight! Always stack on clean **wooden or HDPE plastic pallets** spaced at least **30–50 cm from outer walls** so cooling air circulates freely and inspectors spot termite mud-tubes early.',
          'Match preservation method strictly to material sensitivity: bright steel sheets receive light **anti-rust grease coats** and desiccant wraps; photographic film and pharmaceuticals require **15°C–25°C air-conditioned rooms**; frozen poultry and vaccines demand uninterrupted **−18°C to +2°C cold chains** backed by standby diesel/solar inverters!',
        ],
      },
      {
        heading: 'Implementing Strict FEFO & Daily Pest Surveillance',
        paragraphs: [
          'New deliveries occasionally carry an *older* batch manufacture date than last week’s stock—so pure **FIFO** can accidentally trap expiring cartons at the back! Modern food and pharmacy stores enforce **FEFO (First-Expired, First-Out)** via colour-coded quarterly stickers and quarantine cages for goods within 30 days of expiry.',
          'Meanwhile, good housekeeping beats emergency pesticides every time: seal wall cracks, keep eating/food scraps strictly outside store perimeters, inspect incoming pallets for **weevil larvae** *before* unloading, and schedule licensed quarterly fumigation logged cleanly on the Wall Sanitation Chart.',
        ],
      },
    ],
    typesList: [
      { name: 'Moisture & Corrosion Control', description: 'VCI anti-rust papers, oiled metal surfaces, silica gel sachets, and elevated pallets.', example: 'Protecting Lagos marine spare parts, cement, salt, and electronics.' },
      { name: 'Cold-Chain & Climate Control', description: 'Thermostat-monitored cold rooms, chillers, data loggers, and insulated crates.', example: 'Preserving yoghurt, vaccines, fresh fish, and chocolate bars.' },
      { name: 'Hermetic & Pest-Proof Packaging', description: 'Triple-layer PICS hermetic bags, vacuum foil pouches, and tight drum lids cutting oxygen off from weevils.', example: 'Storing cowpeas/beans chemical-free across dry seasons without bruchid beetles!' },
    ],
    characteristics: [
      'Air space of 30–50 cm between stacks and walls prevents condensation stains and reveals rodent tracks immediately.',
      'FEFO sticker dates must face aisle direction for instant forklift/clerk visibility.',
      'Broken torn cartons must be taped/re-packed immediately—spilled sugar attracts ants and cockroaches within hours.',
      'Expired or contaminated batches must move straight into locked red **Quarantine Shelves** to stop accidental sale.',
    ],
    advantages: [
      'Slashes dead-stock write-offs and protects customer health/brand reputation.',
      'Prevents toxic aflatoxin contamination in agro-commodities and potency loss in medicines.',
      'Lowers emergency pest-extermination expenses via clean preventive routines.',
    ],
    disadvantages: [
      'Climate control, cold-room generators, and PICS hermetic wraps require steady upfront capital.',
      'Improper chemical fumigation inside food warehouses risks dangerous toxic residue if airing protocols are skipped.',
      'Neglecting power backup for chillers destroys entire stock overnight during grid outages.',
    ],
    table: {
      title: 'Material Threats & Recommended Store Preservation Methods',
      headers: ['Stock Category', 'Primary Threat', 'Standard Preservation Control'],
      rows: [
        ['Grains, Flour & Cement', 'Moisture caking, mould, weevils', 'Elevated pallets, ≤13% dryness, wall clearance, PICS/IPM'],
        ['Metals, Tools & Bearings', 'Atmospheric rust & pitting', 'Dry indoor bays, anti-rust grease/oil, VCI wraps, desiccants'],
        ['Drugs, Dairy & Vaccines', 'Heat denaturation & expiry', 'FEFO rotation, 2–8°C / 15–25°C HVAC + backup power & logs'],
        ['Textiles, Leather & Paper', 'Silverfish, moths, fading sun', 'Covered racks, UV window blinds, naphthalene/cedar care, low RH'],
      ],
    },
    diagram: {
      title: 'Proper Tropical Stack Clearance Cross-Section',
      ascii:
        '   [ Roof Ventilation / Cool Air ]          Wall\n' +
        '    ┌────────────────────────┐   ←30-50cm→  │\n' +
        '    │   FEFO Sacks / Boxes   │   Air Gap    │  (No damp contact!)\n' +
        '    └────────────────────────┘              │\n' +
        '    ████  Slatted Pallet  ████   ←15cm Off  │\n' +
        '  ══════════ Concrete Floor ════════════════╝',
      description: 'Cross-sectional clearance rules keeping stored goods isolated from damp floors and heated exterior walls.',
    },
    workedExamples: [
      {
        problem: 'A pharmacy warehouse holds two batches of Amoxicillin syrup: **Batch A (Received Jan 5, Exp Oct 2026 — 200 bottles)** and **Batch B (Received Feb 1, Exp Jul 2026 — 150 bottles)**. Which batch ships out FIRST under **FEFO**, and how does that beat blind FIFO?',
        steps: [
          'Compare expiry dates directly: Batch B expires **Jul 2026** (3 months EARLIER than Batch A’s **Oct 2026**!).',
          'Blind FIFO would mistakenly pick Batch A (received Jan 5 first), stranding Batch B until it expires unsold in July!',
          '**FEFO** moves **Batch B (150 bottles)** to the front picking slot immediately so zero bottles expire.',
        ],
        answer: 'Ship **Batch B (Exp Jul 2026) FIRST** under FEFO, preventing early expiry waste.',
      },
      {
        problem: 'An Ibadan agro-store stored **₦4,000,000** worth of maize sacks directly on damp floors; **12%** caked and rotted before sale. Installing pallets and PICS hermetic bags costs **₦160,000** total and cuts spoilage to **0.5%**. Compute net Naira saved!',
        steps: [
          'Old annual spoilage loss = `12% × ₦4,000,000` = **₦480,000**.',
          'New annual spoilage loss = `0.5% × ₦4,000,000` = **₦20,000**.',
          'Gross spoilage saved = `₦480,000 − ₦20,000` = **₦460,000**; Net gain after ₦160k upgrade = `₦460,000 − ₦160,000` = **₦300,000 net profit saved** in Year 1 alone!',
        ],
        answer: 'Preventive preservation saves **₦460,000 gross** (**₦300,000 net** after paying full upgrade cost in Year 1!).',
      },
    ],
    keyPoints: [
      'FEFO (First-Expired, First-Out) protects perishable foods and medicines far better than date-received FIFO.',
      'Elevated slatted pallets (≥15 cm off floor) and 30–50 cm wall air gaps eliminate capillary dampness and mould.',
      'Keep stored grains ≤12–13% moisture to block weevils and dangerous aflatoxin growth.',
      'Oils, VCI wrappers, and desiccants preserve steel and machined spares against coastal salt rust.',
      'Segregate damaged/expired goods immediately inside locked Quarantine cages away from sellable stock.',
    ],
    topicSummary:
      'Effective preservation protects physical inventory quality from delivery to dispatch via pallets, dry air gaps, FEFO rotation, cold-chain reliability, and preventive pest control.',
    practiceQuestions: [
      { question: 'Why should grain sacks NEVER lean directly against brick exterior warehouse walls?', answer: 'Exterior walls transmit heat and rain dampness directly into sacks, causing caking, mould, and hidden pest breeding.', explanation: 'Leave at least 30–50 cm inspection clearance around all walls.' },
      { question: 'Explain the difference between FIFO and FEFO using a supermarket example.', answer: 'FIFO moves the oldest-arrived box first; FEFO moves the earliest-EXPIRING box first, regardless of when it arrived.', explanation: 'Crucial when suppliers deliver short-dated promotional stock!' },
      { question: 'Give TWO preventive steps against rust in coastal metal stores.', answer: 'Coat bare machined steel with protective oil/VCI paper and store indoors with silica-gel moisture absorbers.', explanation: 'Blocking oxygen and salty humidity halts electrochemical corrosion.' },
      { question: 'What is a Quarantine Zone inside a storehouse?', answer: 'A locked, clearly labelled holding area separating expired, damaged, or rejected goods from normal issuable inventory.', explanation: 'Guarantees defective items are never accidentally issued to customers.' },
      { question: 'Calculate loss if 4% of a ₦2,500,000 tomato-paste inventory spoils from heat.', answer: '₦100,000.', explanation: '0.04 × 2,500,000 = ₦100,000.' },
      { question: 'Why is preventive cleanliness superior to heavy weekly chemical spraying?', answer: 'Clean dry floors starve pests naturally without risking toxic chemical contamination onto food or packaging.', explanation: 'Integrated Pest Management prioritizes sanitation and sealing first.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'Third Term',
    order: 19,
    title: 'Store Safety, Fire & Hazardous Goods',
    summary: 'Workplace Hazard Control: Fire Classes & Extinguishers, PPE, Safe Lifting & Forklift Lanes, Chemical Segregation (MSDS/GHS) & Emergency Evacuation.',
    readMinutes: 16,
    notes: [],
    introduction:
      'One careless cigarette near paint thinners, one overloaded pallet rack collapsing, or spraying water onto burning petrol can destroy an entire Nigerian depot and cost human lives in seconds! Every professional Store Manager enforces strict **Occupational Health & Safety**, **Fire Triangle suppression**, and **Hazardous Materials (HAZMAT)** separation daily.',
    definitions: [
      { term: 'Fire Triangle', meaning: 'Three simultaneous ingredients required for fire—**Fuel**, **Oxygen**, and **Heat**; removing ANY ONE extinguishes flames instantly!' },
      { term: 'Fire Classes (A, B, C, D & Electrical)', meaning: 'International grouping matching fuel type (**Class A** solid paper/wood, **Class B** flammable liquids/oils, **Class C** gases, **Class D** metals, **Electrical** live circuits) to safe extinguishers.' },
      { term: 'MSDS / SDS (Safety Data Sheet)', meaning: 'Mandatory chemical hazard manual supplied with every industrial acid, solvent, or pesticide explaining toxicity, storage temp, spills, and first aid.' },
      { term: 'PPE (Personal Protective Equipment)', meaning: 'Protective gear worn by warehouse workers—steel-toe boots, hi-vis vests, hard hats, gloves, respirators, and safety goggles.' },
      { term: 'Flammable Bund / Hazard Cage', meaning: 'Fire-rated, locked, ventilated store enclosure with spill-containment trays isolating fuels, acids, and compressed gas cylinders from main cartons.' },
    ],
    formulas: [
      { label: 'Fire Suppression Action Rule (PASS)', expression: 'P — Pull Pin   →   A — Aim at Base of Fire   →   S — Squeeze Handle   →   S — Sweep Side to Side!', notes: 'Aim at the **fuel base**, NEVER at top smoke/flames—and NEVER stand downwind!' },
      { label: 'Ergonomic Manual Lifting Ratio', expression: 'Keep Load ≤ 20–25 kg solo;   Bend KNEES (NOT Back!),   Keep Load Close to Waist!', notes: 'Back injuries represent the #1 preventable warehouse disability globally.' },
    ],
    sections: [
      {
        heading: 'Matching Fire Extinguishers Safely to Store Hazards',
        paragraphs: [
          'Using the WRONG extinguisher kills! Spraying **Water (Red)** onto a petrol drum fire (**Class B**) splashes burning liquid everywhere explosively, while spraying water onto live switchgear (**Electrical**) electrocutes the rescuer instantly! Train every clerk to match label colours accurately: **CO₂ (Black band)** smothers electrical panels without leaving sticky residue; **Foam (Cream)** blankets petrol/diesel spills; **Dry Chemical Powder (Blue)** knocks down multi-class A/B/C emergencies fast.',
          'Install smoke detectors, sand buckets, unobstructed green **EXIT** signs, and muster-point bells tested monthly. Keep **zero cartons** stacked within 1 metre below fire sprinkler heads so water spray umbrellas unobstructed across racks.',
        ],
      },
      {
        heading: 'Segregating Incompatible Chemicals & Protecting Warehouse Workers',
        paragraphs: [
          'Never store **corrosive acids** beside **bleach/oxidizers**, or **LPG gas cylinders** next to **cardboard cartons**! Leaks create toxic chlorine gas clouds or catastrophic explosions. Maintain an up-to-date **MSDS binder** right beside the security gate so first-responders instantly know what burns inside.',
          'Inside busy racking aisles, separate **painted yellow pedestrian walkways** from **forklift/pallet-jack traffic**, enforce strict speed limits (≤ 10 km/h indoors), inspect steel rack anchor bolts monthly for forklift dents, and mandate **steel-toe boots + high-visibility vests** on every entrant without exception.',
        ],
      },
    ],
    typesList: [
      { name: 'Physical & Mechanical Hazards', description: 'Collapsing high racks, reversing forklifts, sharp strapping bands, and slippery oil leaks.', example: 'Enforce steel-toe shoes, hi-vis vests, rack load signs, and immediate oil-spill cleanup.' },
      { name: 'Fire & Explosion Hazards', description: 'Solvents, aerosols, petrol drums, sparks from faulty wiring, and accumulated cardboard dust.', example: 'Ground fuel drums against static sparks and lock combustibles in vented brick bunds.' },
      { name: 'Chemical & Ergonomic Hazards', description: 'Toxic acid/pesticide fumes plus back strains from improper heavy lifting.', example: 'Keep shower/eyewash stations beside corrosive bays and deploy pallet trolleys above 25 kg.' },
    ],
    characteristics: [
      'Every steel pallet rack must display its rated **Maximum Safe Working Load (SWL)** clearly.',
      'Gas cylinders stand **upright, chained**, with safety valve caps screwed tightly.',
      'Emergency eyewash bottles, first-aid kits, and fire sand buckets stay unlocked and refilled.',
      'Strictly **NO Smoking, Open Flames, or Informal Cooking Stoves** anywhere near store buildings.',
    ],
    advantages: [
      'Protects staff lives and avoids tragic injuries or permanent disabilities.',
      'Lowers fire-insurance premiums and satisfies Nigerian Federal Fire Service / NEMA audits.',
      'Prevents multimillion-Naira catastrophic stock losses from avoidable arson or sparks.',
    ],
    disadvantages: [
      'Dedicated hazardous bunkers, fire sprinklers, and annual extinguisher servicing demand regular budgets.',
      'Continuous safety drills and strict PPE enforcement fail quickly if managers allow casual exceptions.',
      'Improperly discarded expired chemicals create severe environmental fines.',
    ],
    table: {
      title: 'Fire Classes & Safe Extinguisher Selection Guide',
      headers: ['Fire Class & Hazard', 'Examples in Store', 'SAFE Extinguisher', 'DANGEROUS / AVOID!'],
      rows: [
        ['Class A (Solid Combustibles)', 'Wood pallets, paper cartons, cloth', 'Water (Red) / Foam / Dry Powder', 'Never ignore smouldering embers'],
        ['Class B (Flammable Liquids)', 'Petrol, diesel, paint thinner, oil', 'Foam (Cream) / Dry Powder / CO₂', 'NEVER WATER! Spreads floating fire!'],
        ['Class C (Flammable Gases)', 'LPG cylinders, acetylene', 'Dry Powder (after isolating gas valve)', 'Never seal room without ventilation'],
        ['Electrical Equipment Fire', 'DB panels, forklifts, servers', 'CO₂ (Black Band) / Dry Powder', 'NEVER WATER OR FOAM! Electrocution!'],
      ],
    },
    diagram: {
      title: 'Fire Triangle & Incompatible HAZMAT Storage Separation',
      ascii:
        '       FIRE TRIANGLE                       HAZMAT BUND SEPARATION\n' +
        '           /\\                          ┌────────────┐   ┌────────────┐\n' +
        '     HEAT /  \\ OXYGEN                  │ FLAMMABLES │   │ CORROSIVES │\n' +
        '         /____\\  (Break ANY 1 Side!)   │ (Bund Wall)│   │ (Eye Wash) │\n' +
        '          FUEL                         └────────────┘   └────────────┘',
      description: 'Visualizing the three-sided Fire Triangle alongside mandatory physical segregation of flammable liquids vs corrosive acids.',
    },
    workedExamples: [
      {
        problem: 'Sparks from an overloaded inverter charger ignite cardboard cartons beside the electrical switchgear panel inside the store. Name the **Class(es)** involved and pick the safest first-response extinguisher!',
        steps: [
          'Two hazards co-exist: live **Electrical** switchgear + **Class A** cardboard cartons.',
          'Spraying **Water** or **Foam** onto live inverter wiring conducts high-voltage shock directly back through the stream to the clerk!',
          'Grab a **CO₂ (Black Band)** extinguisher FIRST (non-conductive, zero residue!) or cut the main breaker safely, then use **Dry Chemical Powder (Blue)** if flames spread further.',
        ],
        answer: 'Use **CO₂ (Black Band)** first (or **Dry Powder**) because live **Electrical** circuits prohibit Water/Foam!',
      },
      {
        problem: 'Spot THREE critical safety violations in this photo description: *“Empty petrol jerrycans lie beside stacked cotton shirts under a flickering fluorescent ballast while the green EXIT door is padlocked and stacked with empty pallets.”*',
        steps: [
          '1) **Fire Exit Obstruction & Lock Violation**: Padlocking/stacking pallets across the green EXIT door traps workers inside during fire!',
          '2) **Flammable + Ignition Proximity**: Petrol fumes beside cotton cloth AND sparking/flickering light ballast risk instant flash fire.',
          '3) **Missing Ventilation & Bund**: Residual flammable containers belong in vented exterior HAZMAT bunkers, never inside dry-goods textile bays.',
        ],
        answer: 'Violations: **(1) Locked/blocked fire exit, (2) Flammable petrol vapours beside textiles + faulty sparking light, (3) Unsegregated HAZMAT storage**.',
      },
    ],
    keyPoints: [
      'Removing Heat, Fuel, or Oxygen collapses the Fire Triangle and stops combustion immediately.',
      'NEVER use Water or Foam on live Electrical or burning Class B petrol/oil fires—pick **CO₂** or **Dry Powder**!',
      'Keep every Material Safety Data Sheet (MSDS) accessible and store flammables/acids in separated bunded bays.',
      'Enforce mandatory PPE (steel-toe boots, hi-vis, gloves), knee-bent lifting, and clear forklift/pedestrian lanes.',
      'Keep all EXIT doors unlocked from inside during work hours with zero pallet obstructions.',
    ],
    topicSummary:
      'Safe stores protect people and capital simultaneously through matched fire extinguishers, MSDS-guided chemical segregation, PPE discipline, safe rack loads, and clear evacuation routes.',
    practiceQuestions: [
      { question: 'What does the acronym PASS stand for when operating a fire extinguisher?', answer: 'Pull the pin, Aim at the base of fire, Squeeze the handle, Sweep side to side.', explanation: 'Aiming at the fuel base starves flames directly rather than waving at rising smoke.' },
      { question: 'Why must Water NEVER be sprayed onto burning diesel drums?', answer: 'Diesel floats atop water, causing blazing liquid to splash outward explosively and spread fire across the entire store.', explanation: 'Blanket Class B fuel fires with Foam, Dry Powder, or CO₂.' },
      { question: 'Give TWO reasons why steel pallet racks must display SWL (Safe Working Load) labels.', answer: 'To stop workers from overloading beam heights dangerously and prevent catastrophic steel-rack collapse injuries.', explanation: 'Structural stress worsens sharply if forklift arms clip upright frames.' },
      { question: 'What vital emergency information sits inside an MSDS (Safety Data Sheet)?', answer: 'Chemical hazards, safe storage conditions, spill cleanup steps, fire media, PPE rules, and medical first-aid treatments.', explanation: 'Essential before receiving or handling any toxic solvent, acid, or gas.' },
      { question: 'Explain the correct body posture for lifting a 20 kg box from floor level.', answer: 'Stand close, keep back straight, bend your KNEES, grip firmly, and lift smoothly using strong leg muscles without twisting.', explanation: 'Twisting with a rounded spine causes severe lumbar disc injuries.' },
      { question: 'Why must upright LPG gas cylinders always be chained inside an airy cage?', answer: 'Falling cylinders can shear brass valves off, turning the pressurized tank into an explosive spinning missile or triggering gas blasts.', explanation: 'Chaining upright outside keeps leaking gas dispersing harmlessly.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'Third Term',
    order: 20,
    title: 'Security, Locks & Gate Passes',
    summary: 'Preventing Pilferage, Collusion & Theft: Access Control, Dual-Key Locks, CCTV Coverage, Vehicle Seal Checks & Mandatory Store Gate-Pass Audits.',
    readMinutes: 15,
    notes: [],
    introduction:
      'An entire year’s healthy retail profit can vanish quietly out the back loading gate! Whether through casual employee **pilferage**, fake delivery shortages, or organized driver-clerk **collusion**, weak warehouse security bleeds cash fast. Robust stores layer physical perimeter defences, strict **Dual-Control Keys**, and numbered **Gate Passes** so NOT ONE carton exits undocumented!',
    definitions: [
      { term: 'Pilferage (Internal Shrinkage)', meaning: 'Habitual stealing of small, high-value store items (tins, phones, spare parts, bottles) by insiders or visitors slipping them into bags/pockets.' },
      { term: 'Collusion', meaning: 'Secret dishonest teamwork between two or more people (e.g., Store Clerk + Lorry Driver + Security Guard) to bypass single-person checks and steal goods.' },
      { term: 'Gate Pass (Delivery Exit Permit)', meaning: 'Serially numbered, authorized exit voucher inspected by Security Guards at the main gate verifying exact vehicle plate, carton count, and authorized signature.' },
      { term: 'Dual-Custody / Segregation of Duties', meaning: 'Splitting custody, physical counting, and computer record-keeping across different staff so no lone employee can steal goods AND erase the ledger trail.' },
      { term: 'Tamper-Evident Security Seal', meaning: 'Numbered plastic/steel bolt lock clipped onto closed truck doors at dispatch; broken or mismatched seal numbers reveal mid-transit theft instantly!' },
    ],
    formulas: [
      { label: 'Unexplained Security Shrinkage (%)', expression: 'Shrinkage %  =  [(Book Inventory − Actual Physical Count − Verified Spoilage) ÷ Total Sales/Issues]  ×  100%', notes: 'Sudden spikes above **0.5–1%** signal urgent internal pilferage or gate collusion!' },
      { label: 'Concentric Onion-Ring Security Principle', expression: 'Outer Fence/Guardhouse  →  Locked Yard/CCTV  →  Store Door Access  →  High-Value Inner Steel Cage!', notes: 'Layering barriers slows thieves dramatically and pins exact accountability!' },
    ],
    sections: [
      {
        heading: 'Physical Access Barriers, CCTV & High-Value Security Cages',
        paragraphs: [
          'Never treat the warehouse as a public shortcut! Only authorized store staff belong inside active picking bays; drivers, suppliers, and sales reps stay inside designated **Reception / Dispatch Waiting Bays**. Keep tall windows barred, install motion floodlights over loading docks, position **CCTV cameras** covering *every door, cash cage, loading bay, and blind racking corner* (with off-site NVR cloud backup so thieves cannot steal the hard drive!), and lock high-theft portable goods (phones, tyres, bearings, alcohol, medicines) inside an internal **mesh steel Security Cage**.',
          'Ban personal backpacks, oversized jackets, and private cars from parking directly beside loading doors. Staff lockers sit strictly *outside* the security checkpoint, and random exit bag/metal checks apply equally from sweepers up to managers!',
        ],
      },
      {
        heading: 'Gate Passes, Key Registers & Breaking Collusion Rings',
        paragraphs: [
          'Every truck departing with goods MUST surrender a triplicate **Gate Pass** matching its **Waybill / Issue Note**: Gate Guards physically count loaded cartons *independently* rather than trusting the clerk’s word, sign off the Gate Register, and retain one copy strictly for **Internal Audit** reconciliation!',
          'Even better: prevent collusion before it starts by rotating warehouse guards across shifts randomly, requiring **Dual Keys** (Manager holds Key A, Storekeeper holds Key B) on high-value vaults, registering every spare key inside a sealed Key Box, and banning store clerks from adjusting stock write-offs in accounting software without independent Finance approval.',
        ],
      },
    ],
    typesList: [
      { name: 'Physical Security Barriers', description: 'Perimeter walls, razor wire, steel doors, burglar bars, dock gates, and internal high-value wire cages.', example: 'Locking laptop accessories and diesel injectors inside an inner cage with Dual-Key padlocks.' },
      { name: 'Electronic Surveillance & Access', description: 'CCTV cameras, biometric/RFID card doors, alarm motion sensors, and GPS fleet trackers.', example: 'RFID door badge logging exactly WHICH clerk unlocked the spare-parts room at 9:42 PM!' },
      { name: 'Procedural & Documentary Controls', description: 'Gate passes, seal numbers, surprise cycle counts, bag checks, and segregated record duties.', example: 'Rotating security guards weekly so cosy bribes with regular drivers fail.' },
    ],
    characteristics: [
      'Gate Passes must be pre-numbered sequentially with ZERO torn-out missing stubs.',
      'Master and duplicate padlocks stay logged in a formal **Key Movement Register**.',
      'Drivers must never witness or tamper with blind security seals until destination inspection.',
      'Personal bags remain in exterior lockers—transparent lunch bags only inside high-theft zones.',
    ],
    advantages: [
      'Deters internal theft and external break-ins cleanly before losses occur.',
      'Establishes undeniable audit trails (CCTV + Gate Pass + RFID) during police or insurance investigations.',
      'Protects honest staff from unfair collective blame when shortages happen.',
    ],
    disadvantages: [
      'Excessive gate searches without speed cause lorry queues and slight worker resentment if poorly communicated.',
      'CCTV/biometrics fail completely without reliable inverter power and regular lens maintenance.',
      'Weak guard supervision allows paper Gate Passes to be forged or rubber-stamped uncounted.',
    ],
    table: {
      title: 'Common Warehouse Fraud Schemes & Specific Anti-Theft Defences',
      headers: ['Theft / Fraud Trick', 'How Thieves Execute It', 'Effective Store Control Countermeasure'],
      rows: [
        ['Padding Dispatch Trucks', 'Clerk loads 55 cartons onto Waybill of 50 cartons with corrupt driver', 'Independent Gate Guard physical re-count + CCTV overhead dock check'],
        ['Empty-Box / Short Delivery', 'Driver delivers sealed boxes stuffed with stones or missing inner packs', 'Random spot-weight check & open-count inspection before signing GRN'],
        ['Ghost Write-Offs', 'Clerk steals goods then logs false "breakage/spoilage" in ledger', 'Require Finance Manager physical inspection before approving ANY damaged write-off!'],
        ['Duplicate Key Entry', 'Staff secretly cut spare keys off-site for midnight break-ins', 'Biometric access + restricted patent keys + alarm motion logs after 6 PM'],
      ],
    },
    diagram: {
      title: 'Store Exit Verification Pipeline (Zero Undocumented Exit Rule)',
      ascii:
        '  [Picked Goods + Waybill] ─► [Supervisor Seals Truck & Signs Gate Pass]\n' +
        '                                            │\n' +
        '  [Internal Audit Reconciles] ◄── [Main Gate Guard Re-Counts Cartons + Logs Plate]',
      description: 'Three-party checkpoint separation making sure goods cannot leave the premises without verified independent counting.',
    },
    workedExamples: [
      {
        problem: 'A distributor’s annual ledger shows Expected Inventory = **₦18,500,000**. Physical year-end audit counts **₦17,900,000**, with **₦150,000** verified flood spoilage. Compute **Unexplained Security Shrinkage (₦)** if total annual issues were **₦90,000,000**.',
        steps: [
          'Total Variance = `₦18,500,000 − ₦17,900,000` = **₦600,000** short.',
          'Subtract verified documented flood loss (`₦150,000`): Unexplained Security Shrinkage = `₦600,000 − ₦150,000` = **₦450,000**.',
          'Shrinkage % = `(₦450,000 ÷ ₦90,000,000) × 100%` = **0.50%** (watch high-value aisles immediately!).',
        ],
        answer: 'Unexplained Security Shrinkage = **₦450,000 (0.50% of annual issues)**.',
      },
      {
        problem: 'Why should the **Storekeeper** NEVER hold the sole authority to approve both **Stock Write-Offs** and **Gate Passes**?',
        steps: [
          'If one clerk controls BOTH exit passes AND damaged-stock write-offs, they can drive perfectly good stock out the gate and cover the deficit with fake "broken carton" entries!',
          'Applying **Segregation of Duties** requires Finance/Internal Audit to verify physical scrap before write-off, while Gate Guards verify outbound counts independently.',
        ],
        answer: 'Single-person control enables unchallenged **Ghost Write-Off + Theft Collusion**; separating Gate Guards, Clerks, and Finance breaks the loop.',
      },
    ],
    keyPoints: [
      'Apply layered "Onion Security": perimeter fence → dock gate → locked store door → internal high-value wire cage.',
      'Enforce strict numbered **Gate Passes** counted independently by Security Guards for every outbound vehicle.',
      'Separate physical custody, record-keeping, and damaged-stock approvals (**Segregation of Duties**) to stop collusion.',
      'Ban non-store staff from active shelves, lock personal bags outside, and record key handovers strictly.',
      'Pair CCTV + RFID/biometrics + numbered truck seals with surprise audit counts to hold shrinkage near zero.',
    ],
    topicSummary:
      'Strong warehouse security combines layered physical locks, independent Gate Pass verification, tamper seals, CCTV/access logs, and strict segregation of duties to protect assets from pilferage and collusion.',
    practiceQuestions: [
      { question: 'Define Collusion inside store operations and give one classic example.', answer: 'Secret dishonest cooperation between two or more staff—such as a store clerk intentionally loading extra unlisted cartons onto a colluding driver’s truck.', explanation: 'Random guard rotation and independent audit counts break collusion.' },
      { question: 'What is the purpose of a numbered Truck Security Seal?', answer: 'To detect immediately whether cargo doors were unlawfully opened anywhere between dispatch warehouse and delivery destination.', explanation: 'Broken or altered serial numbers halt offloading until investigated!' },
      { question: 'Why should private staff cars NEVER park directly beside warehouse loading bays?', answer: 'Proximity lets dishonest insiders load stolen cartons straight into private car boots unseen during busy hours.', explanation: 'Keep staff parking strictly outside the perimeter gate!' },
      { question: 'Who keeps the three copies of a standard triplicate Gate Pass?', answer: 'Copy 1 goes to Security Gate (for Audit), Copy 2 travels with Driver/Recipient, Copy 3 stays bound in Storekeeper book.', explanation: 'Audit checks that Book numbers match Gate numbers with zero gaps.' },
      { question: 'Why install internal high-value Security Cages inside an already locked warehouse?', answer: 'So fast-moving portable valuables (phones, cash items, bearings) receive extra Dual-Key protection away from casual pickers.', explanation: 'Limits loss dramatically even during busy daytime operations.' },
      { question: 'Explain why personal backpacks are banned inside picking zones.', answer: 'Large personal bags conceal stolen small high-value products easily past busy doors.', explanation: 'Provide outside lockers and allow clear transparent pouches only.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'Third Term',
    order: 21,
    title: 'Disposal of Obsolete & Scrap Stock',
    summary: 'Decluttering Stores Legally & Profitably: Identifying Slow-Moving, Obsolete, Surplus & Scrap Stock, Valuation Write-Downs, Auction/Recycling & Environmental Rules.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Visit an unmanaged storehouse and you will spot dust-covered 2012 printer cartridges, cracked plastic crates, rusty machine offcuts, and expired chemicals eating precious rack space! Leaving **Dead Stock** sitting endlessly wastes rent, hides fresh goods, and overstates company profits. Smart Store Managers audit, re-deploy, write down, and **legally dispose of Obsolete, Surplus, and Scrap Stock** cleanly!',
    definitions: [
      { term: 'Slow-Moving Stock', meaning: 'Sellable items moving noticeably slower than normal turnover targets (e.g., zero issues for 3–6 months), warning of impending obsolescence.' },
      { term: 'Obsolete (Dead) Stock', meaning: 'Items rendered completely unusable permanently due to design upgrades, discontinued machine models, fashion changes, or expiry.' },
      { term: 'Surplus (Excess) Stock', meaning: 'Usable, undamaged goods exceeding foreseeable organizational demand—often caused by over-buying or cancelled customer contracts.' },
      { term: 'Scrap / Salvage Material', meaning: 'Broken damaged goods, production trimmings (metal shavings, sawdust, empty drums), or condemned unrepairable equipment retaining minor metal/recycling resale value.' },
      { term: 'Board of Survey / Condemnation Committee', meaning: 'Cross-functional committee (Audit, Engineering, Store, Finance) formally inspecting and certifying useless items for legal disposal and ledger write-off.' },
    ],
    formulas: [
      { label: 'Net Realizable Scrap Recovery Value', expression: 'Net Recovery Value (₦)  =  Gross Auction / Scrap Cash Received  −  Dismantling, Transport & Disposal Costs', notes: 'Wait: IAS 2 mandates writing down obsolete stock in accounts immediately to **Net Realizable Value (NRV)**!' },
      { label: 'Dead-Stock Space Cost Trap', expression: 'Annual Carrying Drain  =  Obsolete Stock Cost × 20%–30% (Rent + Insurance + Handling Lost!)', notes: 'Clearing dead stock recovers valuable rack bays instantly without building a brand-new warehouse!' },
    ],
    sections: [
      {
        heading: 'Identifying Dead Stock Early & Choosing the Right Disposal Channel',
        paragraphs: [
          'Run an **Ageing Analysis Report** every quarter sorting items by "Months Since Last Issue" (`0–3 mo Active`, `3–12 mo Slow`, `12+ mo Dead`). Before throwing anything away, follow a smart **Value-Recovery Hierarchy**: (1) **Internal Re-deployment**—transfer surplus bolts or paper to sister branches; (2) **Return to Vendor / Price Discount**—swap unopened surplus back to suppliers or clear slow seasonal stock via promotional bundles; (3) **Public Auction / Sealed Tender**—sell still-working surplus machines fairly to highest bidders; (4) **Licensed Scrap Recycling**—weigh aluminum, copper, steel, and cartons for certified recyclers; (5) **Certified Safe Destruction**—incinerate expired drugs, branded fakes, or toxic chemicals legally so they NEVER poison communities or resurface on open markets!',
        ],
      },
      {
        heading: 'Governance, Board of Survey & Anti-Fraud Controls in Disposal',
        paragraphs: [
          'Scrap and obsolete disposal is a classic honey-pot for workplace fraud: dishonest insiders intentionally label brand-new spare parts "broken scrap" so a friendly buyer sweeps them up at 5% value! That is why public agencies and disciplined companies require an independent **Board of Survey (Condemnation Certificate)** before ANY item leaves.',
          'Never sell scrap directly to the Storekeeper’s relatives privately—publish transparent **Sealed Tenders** or competitive dealer bids, weigh scrap metal at certified weighbridges, bank every Kobo straight into corporate Accounts (*NEVER petty pocket cash!*), and attach the signed **Disposal Note** to clear Balance Sheet assets accurately.',
        ],
      },
    ],
    typesList: [
      { name: 'Surplus Redistribution & Clearance', description: 'Transferring excess usable stock across company depots or selling off slowly via clearance discounts.', example: 'Moving extra Lagos office envelopes to the Abuja branch instead of printing new boxes.' },
      { name: 'Public Auction & Scrap Salvage', description: 'Competitive sealed bids for retired forklifts, steel offcuts, copper cables, and plastic drums.', example: 'Selling 4 tonnes of factory steel offcuts to a rolling mill via 3 competitive quotes.' },
      { name: 'Witnessed Destruction & Hazmat Disposal', description: 'Crushing, burying, or high-temperature incineration of expired pharmaceuticals, branded packaging, and chemical sludges.', example: 'NAFDAC-witnessed crushing of expired antibiotics so scavengers cannot re-bag them!' },
    ],
    characteristics: [
      'NEVER hide obsolete or rotten stock permanently on books at full original purchase price (violates IAS 2 prudence!).',
      'Mandatory independent **Board of Survey** verification stops premature write-offs of usable equipment.',
      'All scrap cash proceeds go strictly to official Company Treasury/Accounts with official receipt—NEVER retained by store clerks!',
      'Branded uniforms, expired drugs, and chemical barrels require full destruction or label-defacing before exit.',
    ],
    advantages: [
      'Frees expensive warehouse shelves immediately for fast-moving profitable stock.',
      'Turns dusty idle scrap and surplus into immediate usable working cash!',
      'Prevents safety hazards, fire fuels, and misleading inflated Balance Sheet inventory figures.',
    ],
    disadvantages: [
      'Slow committee approvals sometimes leave condemned junk clogging yards for months.',
      'Poor oversight of scrap sales tempts bribery and under-invoiced side deals.',
      'Certified hazardous waste disposal (expired pesticides, batteries, solvents) attracts heavy specialized fees.',
    ],
    table: {
      title: 'Action Matrix: Surplus vs. Slow-Moving vs. Obsolete vs. Scrap',
      headers: ['Category', 'Condition', 'Best Action Channel', 'Accounting Rule'],
      rows: [
        ['Surplus Stock', 'Brand-new usable excess', 'Inter-branch transfer / Return to Vendor', 'Transfer at full book cost'],
        ['Slow-Moving Stock', 'Sellable, weak demand', 'Bundle discount / Flash clearance sale', 'Monitor closely; markdown if >6 mo'],
        ['Obsolete Stock', 'Discontinued / Expired', 'Salvage parts / Certified Destruction', 'Write down to NRV (often ₦0!) immediately'],
        ['Scrap / Waste', 'Damaged / Offcuts', 'Weighed licensed recycler / Sealed Bid', 'Record proceeds under Other Income!'],
      ],
    },
    diagram: {
      title: 'Controlled Disposal & Condemnation Workflow',
      ascii:
        '  [Store Ageing Report] ─► [Board of Survey Inspects & Signs Condemnation Form]\n' +
        '                                            │\n' +
        '  ┌─────────────────────────────────────────┴────────────────────────────────────┐\n' +
        '  ▼ [Usable Surplus: Transfer / Tender]     ▼ [Scrap: Weigh & Sell]   ▼ [Expired/Toxic: Witnessed Destruction]',
      description: 'Governance sequence separating discovery, independent inspection, channel selection, and financial receipting.',
    },
    workedExamples: [
      {
        problem: 'A garment factory holds **₦1,200,000** book cost of obsolete zippers that fit a discontinued 2018 jacket line. A local tailor offers **₦180,000** cash for the batch, minus **₦20,000** sorting/transport cost. Calculate **Net Realizable Value (NRV)** and the exact **Inventory Write-Down Loss**!',
        steps: [
          'Net Realizable Value (NRV) = Gross Offer (`₦180,000`) − Selling/Handling Cost (`₦20,000`) = **₦160,000**.',
          'Book Cost (`₦1,200,000`) exceeds NRV (`₦160,000`), so IAS 2 requires writing inventory down to the lower value (`₦160,000`)!',
          'Write-Down Expense Loss = `₦1,200,000 − ₦160,000` = **₦1,040,000**.',
        ],
        answer: '**NRV = ₦160,000**; **Inventory Write-Down Loss = ₦1,040,000**.',
      },
      {
        problem: 'Why MUST expired cough syrup bottles and old company-logo cartons undergo **Witnessed Destruction** rather than normal municipal dustbin dumping?',
        steps: [
          '1) **Public Health / Poison Risk**: Scavengers on open dumpsites recover expired syrups, wipe expiry ink off, and resell them illegally to unsuspecting village pharmacies!',
          '2) **Counterfeit Brand Risk**: Intact logo cartons discarded carelessly allow fraudsters to pack fake products inside genuine boxes.',
          '3) **Legal Compliance**: NAFDAC and NESREA laws mandate witnessed crushing/incineration certificates for expired pharmaceuticals.',
        ],
        answer: 'To block dangerous scavenging/resale of poisoned medicines, prevent counterfeit packaging theft, and comply with NAFDAC/NESREA law.',
      },
    ],
    keyPoints: [
      'Quarterly **Ageing Reports** catch slow-moving stock BEFORE it turns completely worthless.',
      'Follow the value hierarchy: Inter-branch transfer → Return to Vendor → Discount Sale → Auction/Scrap → Safe Destruction.',
      'An independent **Board of Survey** protects against corrupt insiders writing off valuable new spares as "scrap."',
      'Always write obsolete stock down immediately to **Net Realizable Value (NRV)** under IAS 2 prudence.',
      'Destroy expired drugs, toxic chemicals, and branded uniforms under witnessed certification—NEVER dump carelessly!',
    ],
    topicSummary:
      'Disciplined obsolescence management clears wasted shelf space, recovers cash fairly via Board-approved tenders or recycling, enforces honest IAS 2 write-downs, and protects communities from unsafe expired waste.',
    practiceQuestions: [
      { question: 'Differentiate Surplus Stock from Obsolete Stock.', answer: 'Surplus stock is still fully usable/in-date but exceeds current need; Obsolete stock has lost usefulness permanently due to expiry or design/tech changes.', explanation: 'Surplus moves to sister branches; obsolete items must be disposed of.' },
      { question: 'What is a Board of Survey in store management?', answer: 'An authorized multi-department inspection panel that verifies unserviceable or obsolete assets formally before condemning them for sale or destruction.', explanation: 'Prevents unauthorized theft disguised as scrap.' },
      { question: 'Why should Storekeepers NEVER pocket scrap-metal cash to spend directly on store brooms?', answer: 'Keeping off-book cash invites secret theft and distorts audit records; ALL disposal proceeds must go straight into central Accounts!', explanation: 'Store brooms should come strictly through normal petty-cash vouchers.' },
      { question: 'Compute NRV if retired generator scrap sells for ₦450,000 and crane loading costs ₦35,000.', answer: '₦415,000.', explanation: '450,000 − 35,000 = ₦415,000.' },
      { question: 'Give ONE fast preventive step reducing future obsolete stock accumulation.', answer: 'Enforce strict FEFO, verify Engineering changes before reordering spares, and keep Buffer ceilings updated!', explanation: 'Stopping excess buying beats trying to dump dead cartons later.' },
      { question: 'How can excess packaging cartons be disposed of profitably AND sustainably?', answer: 'Bundle cleanly and sell by kilogram weight to licensed paper-pulp recycling mills!', explanation: 'Recovers cash while keeping landfills clean.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'Third Term',
    order: 22,
    title: 'Purchasing Cycle & Vendor Selection',
    summary: 'Connecting Store Needs to Reliable Suppliers: The 5Rs of Purchasing, RFQ & Competitive Bidding, Vendor Evaluation Scorecards, LPO Terms & Expediting.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Store Management cannot shine if Purchasing buys shoddy bolts from unreliable middlemen at inflated prices! Every brilliant warehouse starts upstream with a disciplined **Procurement (Purchasing) Cycle**: converting verified Store Requisitions into competitive quotes, scoring vendors objectively on the **Five Rights (5Rs)**, and issuing airtight **Local Purchase Orders (LPOs)**.',
    definitions: [
      { term: 'The 5Rs of Purchasing', meaning: 'Buying the **Right Quality**, in the **Right Quantity**, at the **Right Price**, from the **Right Source**, delivered at the **Right Time & Place**!' },
      { term: 'RFQ / RFP / Tender', meaning: '**Request for Quotation** (price inquiry for standard items) vs **Competitive Sealed Tender** (formal sealed bids protecting public fairness on major contracts!).' },
      { term: 'Local Purchase Order (LPO)', meaning: 'Legally binding written contract sent by Buyer to selected Vendor stating exact SKU specs, unit price, tax, payment terms, and delivery deadline.' },
      { term: 'Vendor Rating / Scorecard', meaning: 'Objective weighted marks grading existing suppliers on **Price (30%), Quality Pass Rate (35%), On-Time Delivery (25%), and Service (10%)**.' },
      { term: 'Expediting / Progress Chasing', meaning: 'Proactive follow-up calls/site checks *before* due dates to confirm factory progress and prevent sudden shipping delays.' },
    ],
    formulas: [
      { label: 'Total Landed Cost (True Cost Comparison)', expression: 'Total Landed Cost  =  Vendor Invoice Price + Freight/Haulage + Insurance + Duties/Taxes − Trade Discounts', notes: 'Wait: NEVER buy solely on cheapest unit sticker price—a distant cheap supplier with huge haulage fees often costs MORE landed!' },
      { label: 'Vendor Performance Score (%)', expression: 'Weighted Score  =  (% Quality Pass × W_q)  +  (% On-Time Lots × W_t)  +  (Price Score × W_p)', notes: 'Removing biased favouritism keeps procurement corruption-free!' },
    ],
    sections: [
      {
        heading: 'Walking Step-by-Step Through the End-to-End Purchasing Cycle',
        paragraphs: [
          'Good purchasing leaves zero missing links: **(1) Need Recognition**—Storekeeper detects stock hitting ROL and raises a numbered **Purchase Requisition**; **(2) Specification Review**—verify exact technical sizes, brand grades, and delivery dates; **(3) Sourcing & RFQ**—invite at least **3 independent pre-qualified suppliers** to quote cleanly; **(4) Bid Evaluation**—compare *Total Landed Cost*, warranty, and credit terms side-by-side; **(5) LPO Approval & Issue**—send authorized LPO with copies routed to Store Receiving and Accounts Payable; **(6) Expediting, Receiving & 3-Way Invoice Match**—clear supplier payment only after matching **LPO = GRN = Invoice**!',
        ],
      },
      {
        heading: 'Vendor Selection, Single vs. Multiple Sourcing & Ethical Guardrails',
        paragraphs: [
          'Should you buy everything from ONE trusted vendor (**Single Sourcing**) or spread orders across **2–3 suppliers (Multiple Sourcing)**? Single sourcing wins deeper bulk discounts and tight loyalty—yet leaves your entire Lagos factory paralyzed if that sole vendor suffers a fire, strike, or bankruptcy! Smart managers maintain **Dual/Multiple Sourcing** (e.g., 70% Lead Vendor + 30% Backup Vendor) on all mission-critical inputs.',
          'Always enforce strict procurement integrity: ban kickbacks, gifts, or undeclared family ownership (**Conflict of Interest Declarations**), verify corporate tax clearance/CAC registration before onboarding vendors, and inspect factories physically on major long-term contracts.',
        ],
      },
    ],
    typesList: [
      { name: 'Competitive Sealed Tendering', description: 'Open advertised bids opened simultaneously before a committee at a fixed deadline.', example: 'Mandatory in Nigerian Public Procurement Act (BPP) contracts above set thresholds.' },
      { name: 'Direct / Single-Source Procurement', description: 'Purchasing straight from one sole patent holder, OEM manufacturer, or urgent emergency.', example: 'Buying proprietary Siemens PLC controller boards exclusively from the OEM!' },
      { name: 'Blanket / Framework Contract', description: 'Locking a firm annual price agreement upfront while Store draws staggered small weekly call-offs.', example: 'Locking diesel or office stationery unit rates across Q1–Q4 without holding massive stock!' },
    ],
    characteristics: [
      'Cheapest unit price WITHOUT quality inspection often costs double via factory scrap and returns.',
      'Requisitioners (Store Clerks) must NEVER choose vendors unilaterally—separate Requisition from Buying.',
      'Compare vendors strictly on **Total Landed Cost + Credit Terms**, not headline catalogue price.',
      'Maintain an approved **Vendor Master File** updated quarterly after GRN rejection audits.',
    ],
    advantages: [
      'Cuts direct procurement costs by 5–15% through competitive quotes and framework agreements.',
      'Improves factory uptime via reliable on-time deliveries and pre-verified quality.',
      'Prevents bribery, ghost suppliers, and price-padding via transparent bid logs.',
    ],
    disadvantages: [
      'Rigid multi-quote tendering takes extra days—requiring proper ROL planning to avoid emergency rushes.',
      'Excessive focus on lowest price alone drives quality down and hurts long-term vendor partnerships.',
      'Poor vendor vetting risks dealing with unlicensed briefcase middlemen ("3rd-party touts").',
    ],
    table: {
      title: 'Single Sourcing vs. Multiple Sourcing Strategy Comparison',
      headers: ['Criteria', 'Single Sourcing (1 Vendor)', 'Multiple Sourcing (2–3 Vendors)'],
      rows: [
        ['Bulk Volume Discount', 'Maximum discount concentration', 'Split volume yields moderate discount'],
        ['Supply Disruption Risk', 'HIGH — strikes or fire halt factory!', 'LOW — backup vendor steps in fast!'],
        ['Price Competition Leverage', 'Weakens once switched-costs lock in', 'Strong ongoing price & delivery tension'],
        ['Best Ideal Use', 'Patented OEM spares / deep JIT trust', 'Fuel, packaging, grains, standard steel'],
      ],
    },
    diagram: {
      title: '8-Step Purchasing-to-Pay Cycle',
      ascii:
        '  (1) ROL Trigger ─► (2) Purchase Req ─► (3) 3 Quotes/RFQ ─► (4) Score & Pick Vendor\n' +
        '                                                                      │\n' +
        '  (8) Accounts Pays ◄─ (7) 3-Way Match ◄─ (6) Blind GRN ◄─ (5) LPO + Expedite',
      description: 'End-to-end procurement cycle binding Store triggers to verified supplier payment.',
    },
    workedExamples: [
      {
        problem: 'Compare two paint suppliers quoting **500 drums**:\n• **Vendor X (Ogun Factory)**: ₦38,000/drum + ₦400,000 total haulage, 30 days credit.\n• **Vendor Y (Onitsha Broker)**: ₦37,200/drum + ₦950,000 haulage + ₦100,000 transit insurance, cash upfront. Which gives LOWER Total Landed Cost?',
        steps: [
          '**Vendor X Landed Cost**: `(500 × ₦38,000) + ₦400,000` = `₦19,000,000 + ₦400,000` = **₦19,400,000** (plus valuable 30-day free credit!).',
          '**Vendor Y Landed Cost**: `(500 × ₦37,200) + ₦950,000 + ₦100,000` = `₦18,600,000 + ₦1,050,000` = **₦19,650,000** (cash upfront!).',
          'Vendor X saves **₦250,000 cash directly** AND keeps working capital free for 30 extra days!',
        ],
        answer: 'Select **Vendor X**—despite a higher sticker price, **Total Landed Cost (₦19,400,000)** is **₦250,000 cheaper**!',
      },
      {
        problem: 'Score Vendor Z where **Quality (Weight 40%)** = 90/100, **On-Time Delivery (Weight 35%)** = 80/100, **Price Competitiveness (Weight 25%)** = 84/100.',
        steps: [
          'Quality points = `90 × 0.40 = 36.0`',
          'Delivery points = `80 × 0.35 = 28.0`',
          'Price points = `84 × 0.25 = 21.0`',
          'Total Weighted Score = `36.0 + 28.0 + 21.0` = **85.0 / 100** (Qualified Preferred Vendor!).',
        ],
        answer: '**85.0 / 100** weighted supplier scorecard rating.',
      },
    ],
    keyPoints: [
      'Always optimize all **Five Rights (5Rs)**: Quality, Quantity, Price, Source, Time/Place together.',
      'Judge competing quotations strictly on **Total Landed Cost** (Goods + Freight + Insurance + Taxes − Discounts).',
      'Require 3-Way Verification (`LPO = GRN = Supplier Invoice`) before releasing a single Naira.',
      'Use **Multiple Sourcing** on critical supplies to survive supplier fires, transport strikes, or sudden insolvency.',
      'Conflict-of-interest checks and sealed competitive bids keep procurement clean and accountable.',
    ],
    topicSummary:
      'Disciplined purchasing bridges warehouse replenishment triggers to reliable, cost-effective suppliers through clear LPO terms, Total Landed Cost scoring, dual sourcing, and strict 3-way payment verification.',
    practiceQuestions: [
      { question: 'List all Five Rights (5Rs) of Purchasing.', answer: 'Right Quality, Right Quantity, Right Price, Right Source, and Right Time/Place.', explanation: 'Missing even one R (e.g., cheap quality arriving late) ruins operational value.' },
      { question: 'Differentiate a Purchase Requisition (PR) from a Local Purchase Order (LPO).', answer: 'A PR is an internal request from Store/User asking Purchasing to buy; an LPO is the binding external contract issued TO the chosen supplier.', explanation: 'Suppliers NEVER act legally on internal PRs alone!' },
      { question: 'Why is Single Sourcing risky for critical factory fuel or packaging?', answer: 'If that lone vendor faces strikes, breakdowns, or bankruptcy, your entire production stops dead overnight.', explanation: 'Dual sourcing guarantees continuity.' },
      { question: 'Explain Expediting in purchasing.', answer: 'Proactive milestone follow-up with suppliers BEFORE the promised delivery deadline to catch delays early.', explanation: 'Cheaper than discovering empty trucks on deadline morning!' },
      { question: 'What three documents form the Accounts Payable 3-Way Match?', answer: 'Approved Local Purchase Order (LPO), Signed Goods Received Note (GRN), and Vendor Tax Invoice.', explanation: 'Prevents paying for un-ordered or undelivered goods.' },
      { question: 'Calculate Landed Cost per unit for 200 tyres bought at ₦25,000 each plus ₦200,000 total transport.', answer: '₦26,000 per tyre.', explanation: '[(200 × 25,000) + 200,000] ÷ 200 = 5,200,000 ÷ 200 = ₦26,000.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'Third Term',
    order: 23,
    title: 'Computerized Inventory Systems',
    summary: 'Digital Warehouse Transformation: Barcodes, QR Codes, RFID, POS Perpetual Sync, ERP/WMS Modules, Automated ROL Alerts & Cloud Backup Security.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Imagine tracking 12,000 pharmacy SKUs or supermarket items manually across dusty green Bin Cards—one missed subtraction leaves thousands of Naira uncounted! Modern Nigerian supermarkets, e-commerce hubs, and factories deploy **Computerized Inventory Management Systems (IMS / WMS)** linking **Barcodes**, **RFID gates**, and **ERP software** to update stock balances live in milliseconds!',
    definitions: [
      { term: 'Inventory Management Software (IMS / WMS)', meaning: 'Digital software tracking exact live SKU balances, batch expiry dates, bin locations, FIFO/Weighted Average costing, and automated Purchase Order triggers.' },
      { term: 'Barcode (EAN-13 / Code-128) & Scanner', meaning: 'Machine-readable vertical black-and-white stripes scanned via laser/camera at Receiving and POS checkout to eliminate manual typing mistakes.' },
      { term: 'RFID (Radio Frequency Identification)', meaning: 'Smart micro-chip tags emitting wireless radio waves allowing tunnel gates to count entire sealed pallets in seconds WITHOUT opening cartons or needing line-of-sight!' },
      { term: 'ERP (Enterprise Resource Planning)', meaning: 'Unified company software suite (e.g., SAP, Odoo, Tally, Sage) connecting **Store Inventory**, **Procurement**, **Sales**, and **Finance** live in one database!' },
      { term: 'POS Perpetual Sync', meaning: 'Direct live link deducting 1 unit from central Store Balance the exact split-second a cashier scans an item at checkout.' },
    ],
    formulas: [
      { label: 'Barcode vs. Manual Keyboard Error Comparison', expression: 'Manual Typing Error Rate ≈ 1 in 300 keystrokes   vs.   Barcode Scan Error Rate ≈ 1 in 3,000,000 scans!', notes: 'Automation cuts clerical SKU transcription mistakes by roughly **10,000×**!' },
      { label: 'System-to-Physical Accuracy KPI', expression: 'Inventory Record Accuracy (IRA)  =  (SKUs Matching Count Within Tolerance ÷ Total SKUs Audited)  ×  100%', notes: 'Target **≥ 98% IRA** before trusting automated reorder algorithms completely!' },
    ],
    sections: [
      {
        heading: 'Comparing Barcodes, QR Codes & RFID Inside Modern Warehouses',
        paragraphs: [
          'Every level of business scales cleanly with the right ID tech: **1D Barcodes (EAN-13 / UPC)** cost virtually nothing per label and speed up checkout counters, though scanners require **clear line-of-sight** and read **one label at a time**. **2D QR Codes** squeeze far richer data—batch numbers, manufacturing site, AND expiry dates—into tiny square grids readable by any smartphone!',
          '**RFID Tags**, meanwhile, read **dozens of moving cartons simultaneously through sealed cardboard boxes** as a forklift glides under dock antennas—cutting physical lorry receiving checks from 2 hours to 30 seconds, though higher tag prices (₦30–₦150 per tag) suit reusable totes, high-value electronics, and apparel rather than cheap water sachets.',
        ],
      },
      {
        heading: 'How Digital WMS Modules Automate ROL, FEFO & Audit Security',
        paragraphs: [
          'A properly configured **Warehouse Management System (WMS)** directs put-away clerks automatically (`“Place Batch #409 in Rack B-04-02”`), enforces **FEFO** by locking expired batches from cashier checkout automatically, fires automated email **Purchase Requisitions** the second stock crosses ROL, and stamps every single edit with **User ID + Timestamp** so dishonest clerks cannot quietly erase missing stock without leaving permanent digital footprints!',
          'Still—beware **"Garbage In, Garbage Out (GIGO)"**! Software only stays accurate if clerks physically scan EVERY movement, run regular cycle counts, and back up databases daily to encrypted cloud storage against ransomware or power surges.',
        ],
      },
    ],
    typesList: [
      { name: 'Desktop Accounting + Inventory Apps', description: 'Affordable SME software handling invoicing, simple stock balances, and reorder alerts.', example: 'QuickBooks, Sage, TallyPrime, or Excel inventory templates for growing Nigerian shops.' },
      { name: 'Dedicated Cloud WMS / POS Suites', description: 'Multi-branch live cloud syncing featuring barcode scanners, expiry tracking, and batch picking.', example: 'Odoo Inventory, Zoho Inventory, or Loyverse POS for supermarkets and pharmacies.' },
      { name: 'Enterprise ERP + RFID Automation', description: 'Full-scale integrated supply chains connecting factories, distributors, sensors, and corporate ledgers.', example: 'SAP S/4HANA or Oracle NetSuite running automated pallet warehouses.' },
    ],
    characteristics: [
      'Real-time **Perpetual Updates** eliminate blind waiting until December annual stocktaking.',
      'Immutable **User Audit Logs** trace exactly who adjusted, received, or issued every unit and when.',
      'Automatic **FEFO Batch Locks** stop cashiers from selling recalled or expired medicine batches.',
      'Offline-capable POS syncing + daily encrypted cloud backups protect against internet outages and server crashes.',
    ],
    advantages: [
      'Virtually eliminates transcription typos and manual arithmetic balance errors.',
      'Grants instant visibility across multiple distant city branches from one dashboard.',
      'Automates Reorder triggers, FIFO/Weighted Average valuation, and slow-moving ageing reports in seconds.',
    ],
    disadvantages: [
      'Software licences, rugged handheld scanners, RFID printers, and staff training demand upfront investment.',
      'Poor discipline ("skipping scans during rush hours") corrupts system balances quickly (**GIGO**).',
      'Cybersecurity breaches, ransomware, or unbacked local hard-drive crashes risk paralyzing billing.',
    ],
    table: {
      title: 'Auto-ID Technology Comparison: 1D Barcode vs. QR Code vs. RFID',
      headers: ['Feature', '1D Barcode', '2D QR Code', 'RFID Tag'],
      rows: [
        ['Label Unit Cost', 'Lowest (pennies / thermal ink)', 'Lowest (same print cost)', 'Moderate–High (embedded microchip)'],
        ['Line of Sight Needed?', 'YES — laser must see bars', 'YES — camera must see grid', 'NO — reads straight through cartons!'],
        ['Batch Read Speed', 'One item per beep', 'One item per scan', 'Hundreds per second simultaneously!'],
        ['Data Stored', 'Short SKU ID (12–20 chars)', 'SKU + Batch + Expiry + URL', 'Large dynamic read/write memory'],
      ],
    },
    diagram: {
      title: 'Live Integrated ERP / WMS Flow (Receiving → Warehouse → POS → Finance)',
      ascii:
        '  [Dock Barcode/RFID Scan] ──► [Central Cloud ERP / WMS] ◄── [POS Cashier Checkout Scan]\n' +
        '                                   │             │\n' +
        '         [Auto ROL Email to Buying] ◄┘             └─► [Live COGS & Audit Log in Finance]',
      description: 'Unified digital data loop linking physical warehouse scans straight to procurement alerts and financial ledgers.',
    },
    workedExamples: [
      {
        problem: 'During a blind cycle audit of **200 sampled SKUs**, physical counts matched computer WMS balances accurately on **194 SKUs**. Calculate **Inventory Record Accuracy (IRA %)** and diagnose the 6 mismatches!',
        steps: [
          '`IRA = (194 ÷ 200) × 100%` = **97.0%**.',
          'Since industry target is **≥ 98%**, investigate the 6 mismatched SKUs immediately: did receiving staff skip scanning returns, or did two similar flavours get scanned twice under one code?',
        ],
        answer: '**IRA = 97.0%** (just below 98% benchmark—audit those 6 un-scanned transactions immediately!).',
      },
      {
        problem: 'A busy warehouse clerk says: *“During Friday evening rush, I hand out cartons fast and type everything into our ERP Monday morning!”* Explain why this destroys digital inventory accuracy.',
        steps: [
          '1) **Phantom Stock Error**: Over Friday–Sunday, the computer STILL thinks issued cartons sit on shelves—triggering false online sales or missed ROL alarms!',
          '2) **Memory Gaps**: By Monday, handwritten tally scraps get lost or mis-typed, creating chronic variance (**GIGO**).',
          'Digital systems ONLY work when physical scan happens at the **exact moment of movement**!',
        ],
        answer: 'Delaying scans creates **Phantom Inventory** and lost tally records (**GIGO**), breaking automated reorders and POS promises.',
      },
    ],
    keyPoints: [
      'Barcode/QR scanning cuts keyboard data-entry errors roughly 10,000-fold while encoding batch expiry details.',
      'RFID reads entire sealed pallets simultaneously without line-of-sight—ideal for high-speed or high-value hubs.',
      'ERP/WMS platforms unify Receiving, Put-Away, POS Sales, Reordering, and Accounting in live perpetual sync.',
      'Immutable audit logs + role-based passwords prevent unauthorized manual balance adjustments.',
      'Digital accuracy still depends on **100% scan discipline** ("Scan as you move!") and daily encrypted cloud backups.',
    ],
    topicSummary:
      'Computerized Inventory Systems transform store control from slow paper guesswork into fast, traceable real-time accuracy using barcodes, RFID, integrated ERP modules, and automated ROL/FEFO rules.',
    practiceQuestions: [
      { question: 'Differentiate 1D Barcodes from RFID in two clear points.', answer: '1D Barcodes are cheap printed stripes requiring line-of-sight one scan at a time; RFID uses radio chips reading multiple items straight through boxes simultaneously.', explanation: 'RFID shines in rapid dock validation despite higher tag costs.' },
      { question: 'What does "Garbage In, Garbage Out (GIGO)" mean in warehouse software?', answer: 'Even expensive software produces useless wrong stock reports if clerks enter sloppy quantities or skip scanning movements.', explanation: 'Discipline drives software accuracy!' },
      { question: 'How does ERP protect better against clerk theft than editable Excel spreadsheets?', answer: 'ERP restricts manual stock adjustments to manager passwords and keeps un-erasable timestamped audit trails of every single edit.', explanation: 'Excel cells can be overwritten silently without trace.' },
      { question: 'Why encode Batch & Expiry Date inside 2D QR codes for medicines?', answer: 'Scanners instantly flag or block expired batches right at checkout while enabling targeted 1-click recalls!', explanation: 'Protects patients seamlessly.' },
      { question: 'Compute IRA if 490 out of 500 sampled SKUs match system records accurately.', answer: '98.0%.', explanation: '(490 ÷ 500) × 100 = 98.0%.' },
      { question: 'Why MUST automated cloud inventory software still keep encrypted backups and offline sync?', answer: 'To survive Nigerian internet drops, server failures, or ransomware attacks without halting sales or losing ledgers.', explanation: 'Resilience ensures 24/7 store continuity.' },
    ],
  },
  {
    id: 'sss-store-mgmt-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-store-mgmt',
    term: 'Third Term',
    order: 24,
    title: 'Stores Ethics & Audit Readiness',
    summary: 'Integrity, Compliance & WAEC/NECO Capstone: Ethics in Stores & Purchasing, Pre-Audit Checklist, Physical Count Readiness, KPI Scorecard & Case Synthesis.',
    readMinutes: 16,
    notes: [],
    introduction:
      'All the racks, forklifts, and ERP screens in Nigeria fail without **Human Integrity**! Storekeepers sit daily beside millions of Naira in tempting goods and vendor contracts. This final SS3 capstone fuses **Professional Stores Ethics**, **Pre-Audit Readiness Checklists**, and key **Warehouse KPIs** so you ace WAEC/NECO exams AND step confidently into real management roles!',
    definitions: [
      { term: 'Stores Ethics', meaning: 'Moral rules governing honest storekeepers and buyers—zero bribes, zero favouritism, truthful counting, safeguarding assets, and declaring conflicts of interest.' },
      { term: 'Conflict of Interest', meaning: 'Hidden personal or family financial stake (e.g., secretly owning your vendor’s transport firm) clouding impartial supplier selection or receiving inspection.' },
      { term: 'Store Audit (Internal & External)', meaning: 'Independent systematic verification of physical counts, Gate Passes, Bin Cards, GRNs, safety certificates, and IAS 2 valuation by Auditors.' },
      { term: 'Audit Cut-Off Control', meaning: 'Freezing receipts and dispatches cleanly during physical count hours—recording last GRN & last Issue Note serial numbers so zero transit double-counting occurs!' },
      { term: 'Warehouse KPI Scorecard', meaning: 'Measurable health metrics tracking **Inventory Turnover**, **Record Accuracy (IRA ≥ 98%)**, **Order Fill Rate**, **Shrinkage (< 0.5%)**, and **Spoilage Rate**.' },
    ],
    formulas: [
      { label: 'Core Audit Health Metrics', expression: 'Inventory Turnover = COGS ÷ Avg Stock;   Days on Hand = 365 ÷ Turnover;   Order Fill Rate = (Orders Shipped Complete ÷ Total Orders) × 100%', notes: 'Higher Turnover + High Fill Rate + Low Shrinkage = World-class Store Management!' },
      { label: 'Audit Cut-Off Verification Identity', expression: 'Book Qty at Last Issue Serial #   ===   Physical Shelf Count (Tags Verified by Auditor)!', notes: 'Wait: ALWAYS record the exact **Last GRN #**, **Last SRN #**, and **Last Gate Pass #** before starting count!' },
    ],
    sections: [
      {
        heading: 'Ethical Dilemmas & Zero-Tolerance Standards in Storekeeping',
        paragraphs: [
          'Temptation knocks softly at the receiving dock: a supplier slips an unmarked **"dash / appreciation envelope"** hoping you overlook 10 missing tins on the GRN; a friend asks you to tip them off on rival tender prices; or a contractor begs for a "small corner-cut" on scrap weights. Ethical storekeepers refuse EVERY bribe, gift, and insider leak cleanly—remembering that accepting one favour surrenders your independent authority permanently!',
          'Practice **Whistleblowing Integrity** and **Confidentiality** equally: safeguard confidential bid prices, protect honest colleagues from retaliation when reporting theft, and treat every supplier with polite, transparent professionalism regardless of tribe, status, or personal ties.',
        ],
      },
      {
        heading: 'Preparing a Zero-Surprise Store for Annual Financial & Safety Audits',
        paragraphs: [
          'Auditors spot chaotic warehouses within sixty seconds! Prepare **7 days before audit day**: (1) Tidy aisles, label every bin clearly with SKU & unit of measure, and bundle damaged/expired items separately inside the locked **Quarantine Cage**; (2) Chase all open un-posted GRNs and Issue Notes so ledgers reconcile cleanly up to **Cut-Off Hour**; (3) Assemble sequential binders of **Waybills, GRNs, Gate Passes, Board of Survey forms, and MSDS sheets**; (4) Pre-assign two-person blind counting teams (Maker + Checker) using pre-numbered **Stock Count Tags** so nothing is skipped or counted twice!',
        ],
      },
    ],
    typesList: [
      { name: 'Bribery & Kickback Refusal', description: 'Declining vendor gifts, cash envelopes, or padded entertainment trips strictly under company code.', example: 'Politely returning a supplier’s expensive hamper with an official HR Gift-Register note.' },
      { name: 'Audit Cut-Off & Tag Control', description: 'Halting truck loading temporarily while pre-numbered count tags verify every shelf cleanly.', example: 'Recording Last GRN #4412 and Last Issue #8890 at 8:00 AM sharp before count begins.' },
      { name: 'KPI Continuous Improvement', description: 'Reviewing Turnover, IRA, Fill Rate, and Shrinkage monthly to guide better staffing and layout.', example: 'Re-slotting fastest SKUs closer to dispatch doors after tracking picker travel minutes.' },
    ],
    characteristics: [
      'True professionalism treats company goods even more carefully than personal belongings.',
      'Pre-numbered audit tags MUST all be accounted for after counting (Used + Unused = Issued Total!).',
      'Discrepancies discovered during audit require honest investigation, NEVER hidden quiet adjustments!',
      'Safety readiness (unexpired extinguishers, free fire exits, MSDS binder) forms part of modern operational audits.',
    ],
    advantages: [
      'Builds unshakeable executive trust, career promotions, and zero legal/police scandals.',
      'Passes annual statutory audits cleanly without costly delays or qualified financial opinions.',
      'Drives measurable cost savings across space, turnover, spoilage, and shrinkage.',
    ],
    disadvantages: [
      'Standing ethically firm occasionally triggers hostility from corrupt cliques unless backed visibly by top management.',
      'Poor day-to-day housekeeping forces painful last-minute overtime panics before annual audit week.',
      'Chasing a single KPI blindly (e.g., high Turnover with zero buffer) can hurt Fill Rate via frequent stockouts!',
    ],
    table: {
      title: 'Store Management Audit Readiness Checklist & Core KPI Benchmarks',
      headers: ['Audit / KPI Domain', 'Mandatory Readiness Standard', 'Target Benchmark'],
      rows: [
        ['Physical Layout & Labelling', 'Clean gangways, clear bin labels, segregated Quarantine Bay', '100% labelled bins; 0 blocked exits'],
        ['Cut-Off & Paperwork', 'Posted GRNs/SRNs up to Cut-Off #, numbered Gate Pass stubs', 'Zero missing serial numbers'],
        ['Inventory Record Accuracy (IRA)', 'Physical shelf count vs perpetual ERP/Bin Card balance', '≥ 98.0% match across SKUs'],
        ['Order Fill Rate & Shrinkage', 'Orders shipped 100% on time; unexplained loss minimal', 'Fill ≥ 97%; Shrinkage < 0.5%'],
      ],
    },
    diagram: {
      title: 'Complete Store Lifecycle Synthesis (WAEC/NECO Capstone Map)',
      ascii:
        '  [1. 5Rs Purchasing & LPO] ─► [2. Blind GRN & Lab QC] ─► [3. FEFO/Rack Put-Away]\n' +
        '                                                                    │\n' +
        '  [6. Audit, Disposal & KPI] ◄─ [5. FIFO/W.Avg & Gate Pass] ◄─ [4. ROL & Safety Control]',
      description: 'End-to-end Store Management cycle connecting SS1 fundamentals, SS2 accounting/layout, and SS3 safety, security, tech, and audit integrity.',
    },
    workedExamples: [
      {
        problem: 'Compute a store’s full annual **KPI Dashboard** given: **COGS = ₦120,000,000**, **Opening Stock = ₦18,000,000**, **Closing Stock = ₦22,000,000**, **Orders Filled Completely = 1,960 of 2,000**, and **IRA Match = 492 of 500 SKUs**.',
        steps: [
          '1) **Average Stock** = `(₦18M + ₦22M) ÷ 2` = **₦20,000,000**.',
          '2) **Inventory Turnover** = `₦120M ÷ ₦20M` = **6.0 times/year** (**Days on Hand** = `365 ÷ 6.0 ≈ 60.8 days`).',
          '3) **Order Fill Rate** = `(1,960 ÷ 2,000) × 100%` = **98.0%** (Exceeds 97% target!).',
          '4) **Inventory Record Accuracy** = `(492 ÷ 500) × 100%` = **98.4%** (Exceeds 98% target!).',
        ],
        answer: '**Turnover = 6.0×/yr (~61 days)**, **Order Fill Rate = 98.0%**, **IRA = 98.4%**—excellent operational health!',
      },
      {
        problem: 'During sealed bidding for a ₦15M shelving contract, your cousin calls privately offering ₦300,000 if you whisper the lowest competitor’s bid price. What TWO ethical principles demand an immediate refusal and disclosure?',
        steps: [
          '1) **Confidentiality & Fair Competition**: Leaking sealed bids destroys fair competition and constitutes procurement fraud.',
          '2) **Conflict of Interest Disclosure**: Having a close relative bidding requires recusing yourself formally in writing from the Bid Evaluation Committee AND reporting the improper bribery attempt cleanly to Internal Audit/MD.',
        ],
        answer: 'Refuse firmly to protect **Bid Confidentiality**, formally declare your **Conflict of Interest**, and recuse yourself immediately.',
      },
    ],
    keyPoints: [
      'Uncompromising Stores Ethics—zero bribes, strict confidentiality, conflict disclosure—forms the bedrock of trustworthy operations.',
      'Enforce strict **Cut-Off Control** (recording exact Last GRN, Issue Note, and Gate Pass numbers) before annual counts begin.',
      'Segregate damaged/expired items inside Quarantine Bays so auditors count good stock accurately.',
      'Track balanced KPIs: **Turnover Rate**, **Order Fill Rate (≥97%)**, **IRA (≥98%)**, and **Shrinkage (<0.5%)**.',
      'Synthesize all 3 years: clean Receiving + FEFO Storage + EOQ/ROL + FIFO Costing + Security + ERP + Integrity = World-Class Store Management!',
    ],
    topicSummary:
      'True mastery of Store Management blends technical precision—FIFO costing, EOQ control, FEFO preservation, safety, Gate Passes, and ERP—with unwavering ethical integrity and continuous audit readiness.',
    practiceQuestions: [
      { question: 'What is Audit Cut-Off Control, and why does ignoring it ruin physical stocktaking?', answer: 'Halting receipts/issues cleanly and logging exact last GRN/SRN serial numbers during counting so mid-count truck arrivals are never counted twice or missed.', explanation: 'Moving goods during active counting ruins book-to-physical reconciliation!' },
      { question: 'Define Conflict of Interest in store purchasing and state the correct action.', answer: 'A private/family tie to a bidder that compromises impartial judgment; disclose it in writing and step down from judging that bid.', explanation: 'Transparency protects both organization fairness and your own integrity.' },
      { question: 'Why should Stock Count Teams always work in pairs (Counter + Recorder) without knowing the computer book figure beforehand?', answer: 'Blind pair counting prevents lazy "copying book numbers onto sheets" and catches hidden physical variances honestly!', explanation: 'Blind counts are the gold standard of financial auditing.' },
      { question: 'Calculate Inventory Turnover and Days on Hand if COGS = ₦90M and Average Stock = ₦15M.', answer: 'Turnover = 6.0 times/year; Days on Hand ≈ 60.8 days.', explanation: '90 ÷ 15 = 6; 365 ÷ 6 = 60.83 days.' },
      { question: 'List FOUR items an external auditor inspects inside a Store before signing off annual accounts.', answer: 'Bin Cards/WMS balances, numbered GRNs & Issue Notes, Gate Pass register, Quarantine/Board of Survey write-offs, plus physical count sample checks.', explanation: 'Clean documentation proves asset existence and valuation accuracy.' },
      { question: 'Why can chasing an ultra-high Turnover Ratio alone damage customer loyalty?', answer: 'Slashing buffer stock too thin increases Turnover artificially yet triggers frequent out-of-stock order cancellations (low Fill Rate)!', explanation: 'Balance Turnover together with Order Fill Rate!' },
    ],
  },
];
