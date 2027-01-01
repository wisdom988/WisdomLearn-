import type { ExtraSubjectTopic } from '../../types';

export const HOME_MGMT_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-home-mgmt-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'Third Term',
    order: 17,
    title: 'Consumer Education & Smart Buying',
    summary: 'Foundations of Consumer Education, Reading Labels (Ingredients, Unit Price, Batch/Expiry Dates, NAFDAC/SON Marks), Evaluating Advertising Claims, and Comparing Distribution Channels.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every time you hand hard-earned Naira over a shop counter, **you become a Consumer casting an economic vote**! Slick neon commercials and "Half-Price Flash Banners" chase every shopper’s wallet daily—yet **Consumer Education** arms families with sharp questions: *What is the true price per gram? Is that NAFDAC seal authentic? Will cheap counterfeit wiring cost my home tomorrow?* Smart buying turns ordinary wages into extraordinary value!',
    definitions: [
      { term: 'Consumer Education', meaning: 'Acquiring practical skills, product knowledge, and legal awareness needed to evaluate goods, compare prices, spot deceptive marketing, and get full satisfaction per Naira spent.' },
      { term: 'Unit Pricing', meaning: 'Dividing total package price by exact net weight/volume (₦ per 100g or per Litre) to spot sneaky "bigger box, less product inside" tricks cleanly!' },
      { term: 'Product Label Audit', meaning: 'Reading packaging carefully for Net Weight, Ingredient Order (listed heaviest-first!), Expiry / Best-Before Date, Storage Rules, Manufacturer Address, and Regulatory Number (NAFDAC / SON).' },
      { term: 'Bulk vs Small-Unit Buying', meaning: 'Purchasing staple non-perishables (rice, soap, beans) in larger wholesale sacks/cartons to slash per-unit retail markups safely.' },
      { term: 'Impulse vs Planned Buying', meaning: 'Planned buying follows a pre-checked list & budget ceiling; Impulse buying snaps glittering checkout items unplanned due to emotional hype.' },
    ],
    formulas: [
      { label: 'Unit Price Comparison Formula', expression: 'Unit Cost  =  Total Package Price (₦)  ÷  Net Weight or Volume (grams / mL)', notes: 'Compare 450g cereal @ ₦1,800 (₦4.00/g) vs 800g @ ₦2,800 (₦3.50/g -> 800g saves ₦0.50/g!).' },
      { label: 'Five Label Checks Before Paying', expression: '1. Expiry Date  |  2. NAFDAC/SON Reg No.  |  3. Net Weight  |  4. First 3 Ingredients  |  5. Intact Tamper Seal', notes: 'Never buy dented puffed tins or faded erased expiry stamps!' },
    ],
    sections: [
      {
        heading: 'Decoding Packaging Labels, Unit Prices & Expiry Dates',
        paragraphs: [
          'Packaging designers use giant splashy boxes partly filled with air! Flip straight to the small black-and-white **Net Weight** and **Ingredients List**: manufacturers MUST list ingredients in descending order by weight! If a pricey "Healthy Fruit Drink" lists **1. Water, 2. Refined Sugar, 3. Citric Acid** ahead of tiny **"2% Mango Puree"**, it’s sugary flavoured water disguised behind bright mango pictures!',
          'Distinguish **"Expiry Date / Use By"** (strict medical/microbial safety deadline on milk, infant formula, medicines, meat—discard after!) from **"Best Before"** (peak crunch/flavour date on dry pasta or biscuits). Always inspect seams for swollen rusted tin cans (*botulism gas warning!*) and confirm clear Nigerian **NAFDAC Registration** numbers on consumables or **SON (Standards Organisation of Nigeria)** MANCAP seals on electronics and cements!',
        ],
      },
      {
        heading: 'Seeing Through Persuasive Ads & Choosing Buying Venues',
        paragraphs: [
          'Advertising blends **Informative Ads** (stating real technical wattage, ingredients, price comparisons) with **Persuasive/Emotional Ads** linking beauty creams or energy sodas subtly to instant popularity or glamour! Ask calmly: *"Is this celebrity actually a qualified doctor, or merely paid to smile?"*',
          'Shop smartly across retail channels: **Open Markets** deliver ultra-fresh farm produce and bargain flexibility when you inspect weights carefully; **Wholesale Markets / Farm-Gate Co-ops** slash costs on bulk staple sacks shared among 2–3 neighbours; **Supermarkets** provide fixed hygienic temperature control and transparent receipt returns.',
        ],
      },
    ],
    typesList: [
      { name: 'Informative vs Persuasive Ads', description: 'Fact-based product specs vs emotional celebrity/status persuasion.', example: 'Listing exact battery hours vs promising "instant admiration".' },
      { name: 'Retail Buying Outlets', description: 'Open stalls, wholesale depots, supermarkets, e-commerce platforms, cooperative bulk clubs.', example: 'Sharing one 50kg rice bag co-operatively with three neighbour families.' },
      { name: 'Guarantees & Warranties', description: 'Written manufacturer/seller commitment fixing or replacing defective items free within set months.', example: '12-month freezer compressor warranty card stamped cleanly at checkout.' },
    ],
    characteristics: [
      'Smart consumers read *beyond* front package pictures straight to weight, ingredients, and warranty receipts.',
      'Comparing at least 2–3 competing brands/stalls protects households from monopoly overpricing.',
      'Bulk buying saves cash STRICTLY on shelf-stable or freezable staples—bulk-buying perishable mangoes risks rotting 40% away!',
      'Keeping stamped receipts unlocks formal returns and warranty servicing.',
    ],
    advantages: [
      'Saves 15–30% on annual household grocery bills purely through unit pricing and off-peak bulk buying.',
      'Shields families from toxic expired medicines, fake engine oil, and sub-standard electrical cords.',
      'Shifts retail habits toward honest brands competing cleanly on quality and price.',
    ],
    disadvantages: [
      'Falling for bogus "Closing Down 80% Off!" banners pressures families into buying unneeded clutter.',
      'Zero-receipt roadside "too-good-to-be-true" electronics leave buyers zero recourse when items fail Day 2.',
      'Buying giant bulk sacks lacking moisture-free rodent storage triggers painful spoilage losses.',
    ],
    table: {
      title: 'Consumer Label & Buying Venue Evaluation Matrix',
      headers: ['Check Point / Channel', 'What to Verify', 'Red Flag to Walk Away From!'],
      rows: [
        ['Packaged Food / Drugs', 'Legible NAFDAC No., batch code, distant expiry', 'Smudged scraped date, bloated dented tin, broken cap'],
        ['Ingredients List', 'Top 3 heaviest components match product promise', 'Water + sugar dominating "pure juice/honey" label'],
        ['Unit Price Check', 'Divide ₦ price by exact grams / mL / sheet count', '"Jumbo Value Pack" costing MORE per 100g than regular size!'],
        ['Electrical Appliances', 'SON MANCAP mark, exact wattage, stamped warranty', 'Featherweight plugs, loose rattled parts, "cash-only no receipt"'],
        ['Open Market vs Depot', 'Dry morning produce arrival, verified mudu/scale weights', 'Dented skewed measuring tins ("cut-bottom" bowls!)'],
      ],
    },
    diagram: {
      title: 'Smart Buyer’s Five-Step Market Filter',
      ascii:
        '   NEED ON LIST? ─▶ COMPARE UNIT PRICE ─▶ AUDIT LABEL/DATE/REG ─▶ VERIFY WARRANTY ─▶ PAY & KEEP RECEIPT!',
      description: 'Never let urgency or bright stickers bypass any step.',
    },
    workedExamples: [
      {
        problem: 'A supermarket displays two tins of identical tomato paste: Brand X (210g for ₦1,050) vs Brand Y (400g for ₦1,800). Which offers better unit value per gram, and by how much per 100g?',
        steps: [
          '1. Brand X Unit Price = ₦1,050 ÷ 210 g = ₦5.00 per gram (₦500 per 100g).',
          '2. Brand Y Unit Price = ₦1,800 ÷ 400 g = ₦4.50 per gram (₦450 per 100g).',
          '3. Savings = ₦500 - ₦450 = ₦50 saved on every 100g (10% cheaper)!',
        ],
        answer: 'Brand Y is better value at ₦4.50/g (saving ₦50 per 100g over Brand X).',
      },
      {
        problem: 'Why should an elderly shopper avoid buying canned sardines sitting with a swollen bulging lid even when marked "70% Discount Clearance"?',
        steps: [
          '1. A swollen bulging tin lid indicates anaerobic bacterial gas fermentation (*Clostridium botulinum* or spoilage gases) inside the seal!',
          '2. Botulism toxin is potentially fatal even in tiny amounts and cannot simply be "scraped off".',
        ],
        answer: 'Bulging tin lids warn of lethal bacterial contamination—discard/avoid immediately regardless of cheap clearance price.',
      },
    ],
    keyPoints: [
      'Consumer education trains shoppers to evaluate product labels, quality marks, unit cost, and real need before spending.',
      'Calculate Unit Price (₦ ÷ exact grams/mL) to uncover genuine bargains vs deceptive packaging.',
      'Ingredients appear strictly in descending weight order; always verify intact seals, clear expiry dates, and NAFDAC/SON marks.',
      'Separate factual product data from slick emotional advertising promises.',
      'Save receipts & warranty cards safely whenever purchasing durable electronics or furniture.',
    ],
    topicSummary:
      'Informed consumer habits—auditing labels, unit prices, expiry indicators, regulatory seals, and advertising claims—protect household budgets and safeguard family health.',
    practiceQuestions: [
      { question: 'Explain how "Unit Pricing" protects shoppers from misleading packaging sizes.', answer: 'Dividing price by exact net weight/volume reveals the true cost per gram or litre regardless of deceptive tall or wide boxes.', explanation: 'Apple-to-apple comparison.' },
      { question: 'In what exact sequence must food manufacturers list ingredients on a standard label?', answer: 'In descending order by weight—the heaviest ingredient appears FIRST, down to tiny trace flavours last.', explanation: 'Exposes watered-down fillers.' },
      { question: 'Differentiate between "Expiry Date / Use By" and "Best Before" stamps.', answer: '"Use By / Expiry" marks strict microbial/chemical safety limits (discard afterward); "Best Before" marks peak texture/flavour quality.', explanation: 'Critical for milk/drugs vs dry biscuits.' },
      { question: 'State three practical signs of a defective or hazardous canned food product.', answer: 'Bulging/swollen ends, deep rim rust or seam leaks, and sharp hiss/foul odour upon opening.', explanation: 'Botulism & spoilage danger.' },
      { question: 'Compare Informative Advertising with Persuasive Advertising.', answer: 'Informative ads state measurable facts (size, price, ingredients, power rating); Persuasive ads appeal to status, beauty, or FOMO emotions without hard proof.', explanation: 'Read past celebrity faces.' },
      { question: 'Name two key Nigerian statutory bodies protecting product and food quality.', answer: 'NAFDAC (food, drugs, bottled water, cosmetics) and SON (Standards Organisation of Nigeria — industrial goods, cables, electronics).', explanation: 'Verify genuine registration numbers.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'Third Term',
    order: 18,
    title: 'Consumer Rights & Responsibilities',
    summary: 'Eight Internationally Recognized Consumer Rights (Safety, Information, Choice, Voice, Redress, Education, Basic Needs, Healthy Environment), Five Consumer Responsibilities & Nigerian FCCPC/NAFDAC/SON Redress Channels.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Have you ever opened a sealed carton at home only to discover broken ceramic cups inside—and had a shopkeeper bark *"No refunds after leaving the gate!"*? Newsflash: **Nigerian Consumer Protection Law protects YOU!** Knowing your **8 Consumer Rights** alongside your **5 Consumer Responsibilities** empowers families to challenge expired shelves, demand fair repairs, and report hazardous fakes cleanly through **FCCPC, NAFDAC, and SON**.',
    definitions: [
      { term: 'Consumer Rights', meaning: 'Legal and moral entitlements protecting every buyer from unsafe goods, hidden charges, misleading claims, and unfair refusal of redress.' },
      { term: 'Right to Redress', meaning: 'Entitlement to a fair, prompt settlement—repair, clean replacement, or full cash refund—whenever a faulty good or shoddy service fails promised standards.' },
      { term: 'Right to Be Heard (Voice)', meaning: 'Confidence that citizen complaints about unsafe markets, polluted water, or rigged utility bills receive serious attention from companies and regulators.' },
      { term: 'Consumer Responsibilities', meaning: 'Ethical duties resting on shoppers themselves: checking labels, keeping receipts, using items per manual, avoiding waste, and speaking up politely!' },
      { term: 'FCCPC (Federal Competition & Consumer Protection Commission)', meaning: 'Nigeria’s apex federal agency defending fair pricing, shutting abusive monopolies, investigating complaints, and enforcing product recalls nationwide.' },
    ],
    formulas: [
      { label: 'Core Quartet + Full Eight Consumer Rights', expression: 'Safety + Information + Choice + Voice  |  +  Basic Needs + Redress + Consumer Education + Healthy Environment', notes: 'Wait: "Caveat Emptor" (Let the buyer beware) has shifted legally toward fair seller accountability!' },
      { label: 'Effective Redress Escalation Ladder', expression: 'Step 1: Keep Receipt & Defect Photo ─▶ Step 2: Polite Manager Complaint ─▶ Step 3: Formal Written Claim ─▶ Step 4: FCCPC / NAFDAC / SON!', notes: 'Calm documented receipts win refunds ten times faster than street shouting!' },
    ],
    sections: [
      {
        heading: 'The Eight Fundamental Rights Every Shopper Holds',
        paragraphs: [
          'Built originally around John F. Kennedy’s four consumer pillars and expanded globally by Consumers International, every citizen holds **8 clear Rights**: **1. Right to Basic Needs** (access to food, shelter, health care, clothing); **2. Right to Safety** (protection from exploding chargers, toxic paints, adulterated drugs); **3. Right to Information** (accurate ingredients, unit prices, plain contract terms—never sneaky hidden fees!); **4. Right to Choose** (healthy competition among honest sellers without forced monopoly bundles!).',
          'Continue through the next four: **5. Right to Be Heard** (customer care desks & consumer courts listening genuinely); **6. Right to Redress** (refund/repair when an appliance dies prematurely despite normal use!); **7. Right to Consumer Education**; and **8. Right to a Healthy Environment** (plastic recycling, non-polluting factories, clean markets)!',
        ],
      },
      {
        heading: 'Balancing Rights with Consumer Responsibilities & Nigerian Agencies',
        paragraphs: [
          'Rights work hand-in-hand with **5 Consumer Responsibilities**: **1. Critical Awareness** (ask questions about quality & terms *before* paying!); **2. Action & Assertiveness** (never suffer silently over expired yogurt—return it with receipt!); **3. Social Concern** (never buy counterfeit pirated medicines or stolen goods!); **4. Environmental Awareness** (dispose batteries & plastics safely); and **5. Solidarity** (join local consumer advocacy alerts protecting neighbours!).',
          'In Nigeria, **NAFDAC** polices food, cosmetics, and pharmaceuticals; **SON** enforces standards on electrical cables, gas cylinders, tyres, and cement; **FCCPC** handles unfair trade, fake discounts, and refund refusals; while **CBN Consumer Protection** resolves wrongful bank ATM debits cleanly!',
        ],
      },
    ],
    typesList: [
      { name: 'Protection Rights (Safety, Info, Environment)', description: 'Shielding human health and truth in marketplace labelling.', example: 'Mandatory expiry & ingredient labels on baby food.' },
      { name: 'Market Fairness Rights (Choice, Voice, Redress)', description: 'Preventing monopoly price gouging and ensuring defective items get fixed/refunded.', example: 'Returning a dead mixer within warranty period for free replacement.' },
      { name: 'Nigerian Statutory Regulators', description: 'FCCPC (Trade/Redress), NAFDAC (Food/Drugs), SON (Standards), SERVICOM/CBN (Services/Banking).', example: 'Reporting adulterated sachet water batch numbers directly to NAFDAC.' },
    ],
    characteristics: [
      'Consumer rights apply equally whether buying offline in open markets, supermarkets, or online.',
      'Nigerian law bans blanket "No Refund / No Exchange After Payment" signs whenever goods prove defective!',
      'Redress success depends heavily on calm documentary proof: dated receipt, intact package, defect photos.',
      'Responsible consumers avoid illegal counterfeits even when cheap.',
    ],
    advantages: [
      'Protects household wealth from faulty tools and protects lives from counterfeit drugs/cables.',
      'Pressures manufacturers and supermarkets to respect expiration dates and honest scales.',
      'Empowers polite, confident civic advocacy without resorting to street fights.',
    ],
    disadvantages: [
      'Unregistered street cash trades lacking receipts make legal redress nearly impossible.',
      'Lengthy complaint ignorance leads many citizens to sigh "Leave am for God" while cheats keep thriving!',
      'Irresponsible buyer misuse (dipping a non-waterproof iron in a bucket) voids genuine warranty redress.',
    ],
    table: {
      title: 'Consumer Rights Mapped to Corresponding Responsibilities & Agencies',
      headers: ['Consumer Right', 'Paired Consumer Responsibility', 'Nigerian Redress Channel'],
      rows: [
        ['Right to Safety', 'Follow safety manuals; report dangerous faulty wires/foods', 'NAFDAC / SON'],
        ['Right to Information', 'Read labels, terms & expiry dates BEFORE checkout', 'FCCPC / Advert Standards'],
        ['Right to Redress', 'Retain dated receipt & treat product responsibly', 'Store Manager -> FCCPC'],
        ['Right to Choice', 'Compare brands; avoid encouraging black-market monopolies', 'FCCPC Competition Desk'],
        ['Right to Healthy Environment', 'Recycle bottles cleanly; reject toxic waste dumping', 'NESREA / State Sanitation'],
        ['Right to Financial Fairness', 'Audit bank statements promptly & keep transfer slips', 'CBN Consumer Protection'],
      ],
    },
    diagram: {
      title: 'Polite Consumer Redress Escalation Ladder',
      ascii:
        '   4. Report Formally to Regulator (FCCPC / NAFDAC / SON + Proof)\n' +
        '      ▲ (If unresolved)\n' +
        '   3. Write Concise Formal Complaint to Company Head Office\n' +
        '      ▲ (If store clerk stalls)\n' +
        '   2. Present Faulty Item + Receipt Calmly to Store Manager\n' +
        '      ▲\n' +
        '   1. Preserve Dated Receipt, Packaging & Photos Immediately!',
      description: 'Documented calm escalation yields refunds and protects other citizens too.',
    },
    workedExamples: [
      {
        problem: 'Emeka bought a sealed electric kettle from a supermarket on Saturday; when plugged in dry-tested Sunday morning (zero misuse), the heating base sparked and died immediately. The cashier pointed to a wall notice saying "NO RETURNS AFTER PAYMENT!" Advise Emeka using Nigerian Consumer Rights.',
        steps: [
          '1. Under the Right to Safety and Right to Redress (backed by Nigeria’s FCCPC Act), sellers CANNOT use blanket "No Refund" signs to wash hands of defective non-merchantable goods!',
          '2. Action: Keep receipt cleanly, refrain from opening/tampering screws yourself, return calmly to the Store Manager citing defect-on-arrival to claim replacement or refund—escalate online to FCCPC with receipt copy if refused.',
        ],
        answer: 'Blanket "No Refund" policies do not excuse defective goods; present receipt & unopened product calmly to manager for replacement/refund, escalating to FCCPC if denied.',
      },
      {
        problem: 'Distinguish between the Consumer’s Responsibility of "Critical Awareness" and "Social Concern".',
        steps: [
          '1. Critical Awareness = questioning price fairness, true weight, and real safety quality BEFORE buying.',
          '2. Social Concern = reflecting on how your purchase harms/helps society (e.g., boycotting pirated drugs, child-labour factories, or adulterated fuel).',
        ],
        answer: 'Critical Awareness protects personal quality/value; Social Concern shields wider community wellbeing.',
      },
    ],
    keyPoints: [
      'Eight Consumer Rights cover Safety, Information, Choice, Voice, Redress, Consumer Education, Basic Needs, and Healthy Environment.',
      'Five Consumer Responsibilities complement rights: Critical Awareness, Action, Social Concern, Environmental Care, and Solidarity.',
      'Under consumer protection statutes, "No Refund" stickers cannot override defective/unsafe merchandise.',
      'Preserve receipts, original cartons, and batch photos strictly until testing items thoroughly.',
      'Key Nigerian enforcement bodies include FCCPC, NAFDAC, SON, NESREA, and CBN Consumer Protection.',
    ],
    topicSummary:
      'Balancing the 8 Consumer Rights with ethical Consumer Responsibilities equips Nigerian households to reject unsafe counterfeits, claim rightful redress calmly, and build fairer local markets.',
    practiceQuestions: [
      { question: 'List any five of the eight globally recognized Consumer Rights.', answer: 'Right to Safety, Information, Choice, Be Heard (Voice), and Redress (plus Basic Needs, Education, Healthy Environment).', explanation: 'Foundation of consumer protection.' },
      { question: 'What is the main mandate of the FCCPC in Nigeria?', answer: 'Federal Competition and Consumer Protection Commission—protects consumers from deceptive trade, unsafe goods, monopoly pricing, and denied refunds.', explanation: 'Apex Nigerian consumer agency.' },
      { question: 'Can a shop legally refuse to replace an expired sealed tin sold yesterday just because a wall sign says "Goods Sold Not Returnable"?', answer: 'No—consumer protection law upholds the Right to Safety and Redress against defective, expired, or misdescribed goods.', explanation: 'Contract signs cannot legalize unsafe sales.' },
      { question: 'State three practical Responsibilities every smart buyer must practice.', answer: 'Read labels/instructions carefully, keep dated purchase receipts safely, and report unsafe or fake goods promptly.', explanation: 'Empowers personal protection.' },
      { question: 'Which specific Nigerian agency should handle a complaint about: (a) adulterated cooking palm oil; (b) fake thin electric iron flex cords?', answer: '(a) NAFDAC (consumables); (b) SON (industrial/electrical standards).', explanation: 'Targeted agency jurisdiction.' },
      { question: 'Why is polite documentation superior to loud arguing when seeking a refund?', answer: 'Dated receipts, photos, and calm written facts create indisputable proof usable directly by store managers or FCCPC officers.', explanation: 'Professional redress wins.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'Third Term',
    order: 19,
    title: 'Smart Buying & Impulse Prevention',
    summary: 'Practical Shopping Strategies (Master Market Lists, Meal-Linked Shopping, Seasonal Harvest Buying), Detecting Retail Tricks (Shrinkflation, Anchoring, Checkout Candy) & Defeating Impulse Spending.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Have you ever walked into a supermarket holding ₦8,000 for ONLY bread and toothpaste—and walked out bewildered with ₦7,800 gone on biscuits, flashy mugs, and half a loaf? Supermarkets are engineered psychologically to trigger **Impulse Buying**! Master **Smart Market Discipline**—armed with a locked shopping list, full-stomach rules, and shrinkflation goggles—to keep hundreds of thousands of Naira safely inside family savings every year.',
    definitions: [
      { term: 'Impulse Buying', meaning: 'Sudden, unpremeditated emotional purchase sparked inside shops by eye-level glitter, "Today Only!" timers, or hunger—bypassing planned needs!' },
      { term: 'Shrinkflation', meaning: 'Sneaky retail tactic keeping the packet price unchanged (say ₦500) while quietly shrinking net weight inside (from 120g down to 90g)!' },
      { term: 'Loss Leader / Anchor Pricing', meaning: 'Slashing ONE popular staple (cheap sugar!) right at the shop entrance to lure buyers inside where overpriced high-margin snacks line the aisles!' },
      { term: 'Cooling-Off Rule (24-Hour Pause)', meaning: 'Self-discipline habit waiting 24–72 hours before purchasing any unplanned non-essential gadget/outfit—nearly 80% of urges fade peacefully!' },
      { term: 'Seasonal Harvest Buying', meaning: 'Stocking dry grains, tomatoes (sun-dried/blended-frozen), yams, and citrus right at peak harvest abundance when prices drop 40–60% below off-season peaks.' },
    ],
    formulas: [
      { label: 'Anti-Impulse Market Checklist Formula', expression: 'Eat BEFORE Shopping! + Carry Exact List + Carry Fixed Cash Cap + Apply 24-Hr Pause on Extras', notes: 'Never shop grocery aisles hungry—empty stomachs make high-cost junk snacks irresistible!' },
      { label: 'Spot Shrinkflation Instantly', expression: 'Check Net Weight Now vs Old Pack:  New Unit Price = ₦Price ÷ Shrunk Grams  (Even if sticker price looks flat!)', notes: 'Always read actual grams/litres, never just outer box height!' },
    ],
    sections: [
      {
        heading: 'Retail Psychology: How Stores Lure Unplanned Spending',
        paragraphs: [
          'Supermarkets aren’t arranged by accident! Notice four classic traps: **1. Essentials Far at the Back** (milk, rice, and bread sit deepest inside so shoppers walk past 60 glowing snack shelves first!); **2. Eye-Level Profit Zone** (expensive branded items rest right at adult and toddler eye-height, whereas identical cheaper house-brands sit low near ankles!); **3. Checkout Impulse Gauntlet** (chocolates, chewing gum, and bright batteries pack waiting queues while bored buyers fiddle!); and **4. Flash "Was ₦10k, Now ₦6k!" Anchoring** (making a fair ₦6k item look like an urgent bargain!).',
          'Smart buyers flip the script cleanly: walk straight down the perimeter walls where fresh staples sit, scan top and bottom shelves for cheaper store equivalents, and check expiry/weights coolly.',
        ],
      },
      {
        heading: 'Practical Defence: Shopping Lists, Cash Caps & Seasonal Timing',
        paragraphs: [
          'Build your **Pantry Inventory List** beside the fridge BEFORE leaving home—jotting running shortages daily (*salt finished, palm oil low*) so Saturday trips avoid buying duplicate jars already buried behind pots! Carry strictly the **budgeted cash envelope** (or separate spending bank wallet!) leaving credit cards safely away from temptation.',
          'Time major purchases intentionally: buy **school uniforms & notebooks** weeks before frantic September inflation; harvest **fresh tomatoes, sweet peppers, and dry cowpeas** smoothly during bumper dry-season supply peaks (preserving excess via tomato-paste freezing or airtight storage); and test **24-hour cooling-off pauses** on every unplanned outfit or phone accessory!',
        ],
      },
    ],
    typesList: [
      { name: 'Pre-Shopping Discipline', description: 'Inventory check, meal-plan links, written list, cash ceiling, eating before market trip.', example: 'Checking pantry shelf BEFORE buying a 3rd unopened tin of curry.' },
      { name: 'In-Store Tactile Tactics', description: 'Scanning low/high shelves, ignoring "last chance" banners, comparing grams cleanly.', example: 'Picking a generic ₦700 detergent over identical ₦1,200 mascot brand.' },
      { name: 'Timing & Cooperative Bulk', description: 'Seasonal harvest bulk sharing with family/friends & post-festive clearances for durable non-perishables.', example: 'Co-buying one sack of onions or garri cleanly split among 3 neighbours.' },
    ],
    characteristics: [
      'A written shopping list anchored to weekly meal plans cuts wasted spoiled veggies drastically.',
      'Shopping solo (or leaving bored sweet-craving toddlers safely home when possible) keeps bills focused.',
      'Cash envelopes trigger natural psychological "pain of paying" guarding against invisible ATM tap overspending!',
      'Generic unbranded or local fresh staples often equal flashy imported brands nutritionally at half the cost.',
    ],
    advantages: [
      'Slashes grocery overruns and forgotten rotting fridge leftovers significantly.',
      'Eliminates buyer’s remorse over cluttered gadgets buried untouched inside wardrobes.',
      'Frees steady monthly surpluses automatically toward real family priorities.',
    ],
    disadvantages: [
      'Rigid refusal to substitute when fresh spinach is twice as cheap as cabbage wastes savings opportunities—keep lists *smartly flexible*!',
      'Storing uncleaned cheap bulk tomatoes without proper blanching/freezing loses whole baskets to rot.',
      'Buying non-genuine fake cheap shoes twice costs far more than saving calmly for ONE solid leather pair.',
    ],
    table: {
      title: 'Store Trap vs Smart Consumer Counter-Move',
      headers: ['Retail Trap / Trick', 'How It Steals Your Budget', 'Smart Consumer Defence'],
      rows: [
        ['Shopping While Hungry', 'Spikes calorie/snack impulse spending by +30%', 'Eat a light meal & drink water BEFORE shopping!'],
        ['Eye-Level Placement', 'Highest-markup brands hug adult/child eye levels', 'Scan bottom and top shelves for better unit price!'],
        ['Checkout Impulse Rack', 'Candy & trinkets tempt restless queueing minds', 'Keep eyes on receipt; adhere strictly to written list'],
        ['Shrinkflation Pack', 'Same box height & price hiding 20% less weight', 'Verify Net Weight grams before tossing into basket'],
        ['"Last Day 50% Off!"', 'Sparks false panic urgency over unneeded wants', 'Apply mandatory 24-Hour Cooling-Off Pause!'],
      ],
    },
    diagram: {
      title: 'Smart Buyer Impulse Shield',
      ascii:
        '   Unplanned Want Spotted! ──▶ Ask 3 Honest Questions:\n' +
        '     1. Is it on my Inventory List?\n' +
        '     2. Can I pay CASH cleanly without touching bills/savings?\n' +
        '     3. Will I genuinely use it in 6 months?\n' +
        '   (Any "NO" ──▶ Wait 24 Hours & Walk Out Free!)',
      description: 'Three fast questions break store-induced buying spells instantaneously.',
    },
    workedExamples: [
      {
        problem: 'Last month, a ₦1,200 biscuit tin weighed 500g. This month, the exact same tin still sells for ₦1,200—yet tiny print on the corner now reads **400g**. Calculate the hidden percentage price hike (Shrinkflation)!',
        steps: [
          '1. Old Unit Price = ₦1,200 ÷ 500g = ₦2.40 per gram.',
          '2. New Unit Price = ₦1,200 ÷ 400g = ₦3.00 per gram.',
          '3. Hidden Increase = (₦3.00 - ₦2.40) ÷ ₦2.40 = 0.60 ÷ 2.40 = 25% hidden inflation!',
        ],
        answer: 'Unit price secretly jumped 25% (from ₦2.40/g to ₦3.00/g) despite an unchanged ₦1,200 price tag.',
      },
      {
        problem: 'Give THREE practical steps turning Saturday Mile-12 / town market trips from costly impulse chaos into calm savings.',
        steps: [
          '1. Audit pantry cupboards Friday evening and write a meal-linked list sorted by market zones (dry staples vs fresh veggies).',
          '2. Eat breakfast first and withdraw ONLY the capped budgeted market cash.',
          '3. Buy durable peak-harvest produce cleanly in cooperative share sacks and substitute expensive greens flexibly with cheaper seasonal equivalents.',
        ],
        answer: 'Inventory-linked list + pre-market meal + strict cash cap + flexible seasonal substitution.',
      },
    ],
    keyPoints: [
      'Impulse buying thrives on hunger, store layout psychology, flashy countdowns, and boredom.',
      'Arm every shopping trip with an inventory-checked list, fixed cash ceiling, and full stomach.',
      'Watch out for Shrinkflation—verify Net Weight grams rather than trusting familiar box sizes or sticker prices.',
      'Scan top and bottom supermarket shelves rather than automatically grabbing expensive eye-level displays.',
      'Apply a strict 24–72 hour Cooling-Off Pause before buying any unplanned non-essential gadget or garment.',
    ],
    topicSummary:
      'Defeating retail traps and impulse spending combines pantry inventory planning, shrinkflation unit checks, seasonal bulk sharing, and calm cooling-off self-control.',
    practiceQuestions: [
      { question: 'Define "Shrinkflation" and state how smart buyers catch it in stores.', answer: 'Keeping retail price identical while reducing package weight/volume; caught cleanly by checking Net Weight grams and computing unit price.', explanation: 'Hidden inflation check.' },
      { question: 'Give three retail store layout tricks specifically designed to increase customer spending.', answer: 'Placing daily staples deep at the back, stocking pricey brands at eye level, and packing checkout lanes with impulse snacks.', explanation: 'Store psychology awareness.' },
      { question: 'Why should shoppers NEVER go food shopping on an empty stomach?', answer: 'Hunger weakens discipline and triggers costly impulse purchases of calorie-dense processed snacks.', explanation: 'Eat before leaving home.' },
      { question: 'Explain the "24-Hour Cooling-Off Rule" for preventing buyer’s remorse.', answer: 'Waiting a full day before purchasing any unplanned want allows emotional hype to cool so genuine need vs fleeting urge becomes clear.', explanation: 'Saves significant cash.' },
      { question: 'How does "Seasonal Harvest Buying" lower annual food expenditure without cutting nutrition?', answer: 'Buying peak-season tomatoes, peppers, yams, and cowpeas when harvest gluts cut prices 40–60% and preserving them cleanly for leaner off-months.', explanation: 'Beat off-season spikes.' },
      { question: 'What is a "Loss Leader" product inside a supermarket?', answer: 'A familiar staple priced ultra-low at the entrance purely to draw shoppers inside where high-profit unplanned goods cover the margin.', explanation: 'Stick strictly to your list!' },
    ],
  },
  {
    id: 'sss-home-mgmt-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'Third Term',
    order: 20,
    title: 'Family Nutrition & Hospitality',
    summary: 'Six Essential Nutrient Classes & Balanced Nigerian Meal Planning Across Ages (Infants, Teens, Pregnant/Lactating Mothers, Elderly); Food Safety & Gracious Table Setting / Hospitality Etiquette.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Good family meals nourish BOTH the body AND the soul! Understanding how Nigerian dishes like beans-and-plantain or egusi-and-garri pack complementary **Essential Nutrients** protects growing teens from anaemia and elders from high blood pressure—while mastering gracious **Hospitality & Table Setting** makes every guest and family member feel cherished without breaking the household budget.',
    definitions: [
      { term: 'Balanced Diet', meaning: 'Daily meal intake supplying all six essential nutrients—Carbohydrates, Proteins, Fats/Oils, Vitamins, Minerals, and Water—plus Dietary Fibre in right age-specific proportions.' },
      { term: 'Complementary Proteins', meaning: 'Pairing plant legumes + grains cleanly (e.g., Rice & Beans, Moi-moi & Ogi/Pap) so missing essential amino acids combine into complete body-building protein cheaply!' },
      { term: 'Meal Planning Factors', meaning: 'Customizing menus for Age, Health State (diabetes, ulcer, pregnancy), Physical Activity, Season, Religion/Culture, and Family Income.' },
      { term: 'Table Setting (Cover)', meaning: 'Individual space setup per diner (~60 cm wide): central plate, forks LEFT of plate (tines up), knife RIGHT (blade inward!), spoon beside knife, water glass above knife tip.' },
      { term: 'Hospitality', meaning: 'Warm, cheerful, hygienic reception of visitors into one’s home—offering fresh greeting, clean seat, refreshing water/meal calmly within family means.' },
    ],
    formulas: [
      { label: 'Budget-Smart Complete Protein Combo', expression: 'Cereal (Rice / Maize / Wheat: Methionine)  +  Legume (Beans / Groundnuts / Soy: Lysine)  =  COMPLETE PROTEIN!', notes: 'Wait: Rice & Beans + Ugu Greens rivals pricey steak in body-building amino value at one-third the price!' },
      { label: 'Universal Single-Cover Table Etiquette Layout', expression: '[ Napkin + Fork (LEFT) ]   [ DINNER PLATE ]   [ Knife (Blade IN) + Spoon (RIGHT) ]  +  [ Glass Top-Right! ]', notes: 'Easy spelling clue: **L-E-F-T (4 letters) = F-O-R-K (4)**; **R-I-G-H-T (5) = K-N-I-F-E & S-P-O-O-N (5)**!' },
    ],
    sections: [
      {
        heading: 'Tailoring Balanced Nigerian Menus Across Life & Budgets',
        paragraphs: [
          'Every individual needs the 6 nutrients, yet ratios shift across life! **Infants (0–6 months)** thrive exclusively on clean **breast milk**, introducing iron-rich fortified pap, mashed beans, and soft greens around 6 months. **Adolescent Teenagers** surge rapidly in height—requiring abundant energy (yam, rice, amala), bone-building calcium (milk, dried small fish/crayfish!), and iron-rich liver/ugwu greens (especially vital for menstruating girls to defeat tiredness and anaemia!).',
          '**Pregnant & Lactating Mothers** need extra folate (green leaves, beans), calcium, iron, and clean fluids rather than empty sugary sodas. **Elderly Grandparents** perform less heavy movement—trim oily palm-oil/fried snacks and excess table salt cleanly while serving warm, soft, high-fibre fish stews and fresh fruits!',
        ],
      },
      {
        heading: 'Food Safety Hygiene & Warm Nigerian Hospitality Standards',
        paragraphs: [
          'Nutrition collapses fast if contaminated food causes diarrhoea: wash leafy vegetables cleanly across multiple salt/clean water rinses, separate raw meat cutting boards strictly from ready-to-eat salad knives (**prevent cross-contamination!**), reheat leftover soups to rolling boil, and cover hot served dishes neatly.',
          'Meanwhile, true **Hospitality** shines not through stressful expensive borrowing—**warm smiles, tidy sitting rooms, clean chilled water offered immediately, neat table setting, and wholesome freshly cooked local fare served calmly** honour guests far better than panicked overspending! Practice courteous table manners too: wash hands before meals, chew quietly with closed mouth, pass serving bowls cleanly, and thank the cook sincerely.',
        ],
      },
    ],
    typesList: [
      { name: 'Energy & Body-Building Nutrients', description: 'Carbs/Fats (yam, rice, red palm oil, groundnut oil) & Proteins (beans, egg, fish, soy, meat).', example: 'Beans porridge + plantain + fresh fish garnish.' },
      { name: 'Protective Micronutrients & Water', description: 'Vitamins (A, C, B-complex in pawpaw, greens, citrus) & Minerals (Iron, Calcium, Iodine).', example: 'Fresh ugu/efo greens lightly steamed just 2–3 mins to preserve Vitamin C!' },
      { name: 'Meal Service Styles', description: 'Family-Style (shared serving bowls passed at table), Buffet (self-serve line for parties), and Plated Service.', example: 'Warm Family-Style weekend dinner around clean dining mats.' },
    ],
    characteristics: [
      'Balanced plates visibly mix colourful starchy staples, protein legumes/fish, bright green/orange vegetables, and fruit.',
      'Light gentle steaming preserves heat-sensitive Vitamin C far better than long over-boiling of greens!',
      'Table cutlery lays cleanly "outside-in" in order of course use, knife edge ALWAYS facing plate.',
      'Authentic hospitality adapts smoothly to guest dietary/religious needs (e.g., Halal, low-salt, vegetarian).',
    ],
    advantages: [
      'Complementary grain-legume dishes slash household meat expenses without risking protein malnutrition.',
      'Hygienic cutting-board separation stops painful food poisoning outbreaks.',
      'Polite table etiquette prepares students confidently for formal dinners, scholarships, and hospitality jobs.',
    ],
    disadvantages: [
      'Over-boiling pumpkin/spinach leaves for 30 minutes leaches water-soluble B and C vitamins down the drain!',
      'Borrowing money solely to impress weekend guests with giant feasts harms family peace afterward.',
      'Skipping iron- and calcium-rich foods during rapid teenage growth triggers anaemia and weak bones.',
    ],
    table: {
      title: 'Age-Adapted Meal Guide & Six-Nutrient Quick Matrix',
      headers: ['Family Group', 'Peak Nutrient Needs', 'Smart Local Dish Example', 'Avoid / Caution'],
      rows: [
        ['Infants (6–24 mos)', 'Energy-dense soft protein, Iron, Vit A', 'Enriched soy-pap + mashed egg yolk/fish + soft pawpaw', 'Zero honey <1 yr; zero whole choking nuts/bones'],
        ['Adolescents', 'High Energy, Protein, Calcium, Iron (girls!)', 'Jollof rice & beans + boiled egg + ugwu vegetable + orange', 'Replacing meals with sugary fizzy sodas/chin-chin'],
        ['Pregnant Mothers', 'Folate, Iron, Calcium, Protein, Clean Water', 'Efo riro with smoked fish/liver + beans + ripe banana', 'Unwashed raw leaves, excess salt, herbal mystery brews'],
        ['Elderly Adults', 'High Fibre, Calcium, Potassium, Light Protein', 'Oat/yam porridge + steamed Titus fish + okra + watermelon', 'Heavy fried meats, salty maggi overload, late heavy meals'],
      ],
    },
    diagram: {
      title: 'Correct Single Diner Cover Setting',
      ascii:
        '                             [ Water Glass ]\n' +
        '   [ Napkin ]  [ Fork ]     (  DINNER PLATE  )     [ Knife ] [ Spoon ]\n' +
        '   (Left)     (Tines Up)       (Centre 2cm          (Blade IN) (Bowl Up)\n' +
        '                                from table edge)',
      description: 'Use the 4-vs-5 letter trick: LEFT (4) = FORK (4); RIGHT (5) = KNIFE (5) & SPOON (5)!',
    },
    workedExamples: [
      {
        problem: 'A low-income family worries they cannot afford beef every day for growing teenagers. Design ONE affordable Nigerian lunch delivering complete essential protein, iron, Vitamin C, and energy.',
        steps: [
          '1. Combine Rice + Black-eyed Beans (complementary grains + legumes = complete muscle-building protein!).',
          '2. Cook tomato-palm-oil stew spiced generously with whole **crayfish** (cheap rich calcium + trace protein!) and stir fresh chopped **ugwu greens** cleanly in the final 3 mins (iron + Vitamin A/C!).',
          '3. Serve with fresh sliced orange after eating (Vitamin C boosts iron absorption from beans/greens!).',
        ],
        answer: 'Rice & Beans with crayfish tomato stew, lightly steamed ugwu greens, and fresh orange dessert delivers complete nutrition cheaply!',
      },
      {
        problem: 'Spot TWO table-setting errors in this arrangement: Plate sits in centre; Fork sits on right side beside soup spoon; Knife sits on left with sharp blade facing outward.',
        steps: [
          '1. Fork error: Standard cover places the Fork cleanly on the **LEFT** side (not right!).',
          '2. Knife error: Knife belongs on the **RIGHT** side, with its cutting edge ALWAYS turned **INWARD** facing the plate cleanly for safety!',
        ],
        answer: 'Move Fork left (tines up) and move Knife right with cutting blade facing inward toward the plate.',
      },
    ],
    keyPoints: [
      'Balanced diets combine Carbohydrates, Proteins, Fats, Vitamins, Minerals, Water, and Fibre tailored cleanly to age & health.',
      'Pair grains and legumes (Rice & Beans; Pap & Moi-moi) for cheap, complete plant protein.',
      'Cook leafy vegetables briefly and add Vitamin-C-rich fruits (orange/pawpaw) to maximize iron absorption.',
      'Prevent cross-contamination via separate raw-meat cutting boards and prompt hot/cold food storage.',
      'Master standard Table Setting (Left = Fork; Right = Knife blade-in + Spoon + Top-right Glass) and sincere low-stress Hospitality.',
    ],
    topicSummary:
      'Family Nutrition & Hospitality unite practical nutrient science, safe kitchen hygiene, complementary budget meals, and warm respectful table etiquette.',
    practiceQuestions: [
      { question: 'Name the six major classes of food nutrients needed daily.', answer: 'Carbohydrates, Proteins, Fats & Oils, Vitamins, Minerals, and Water (plus Dietary Fibre).', explanation: 'Foundation of balanced nutrition.' },
      { question: 'Why is combining Rice with Beans nutritionally superior to eating a bowl of plain white rice alone?', answer: 'Rice and beans supply complementary amino acids that unite into complete body-building protein comparable to meat.', explanation: 'Smart protein complementation.' },
      { question: 'Why do teenage girls specifically require higher iron-rich foods (beans, ugwu greens, liver) paired with Vitamin C?', answer: 'Rapid growth plus monthly menstrual blood loss raises iron demand; Vitamin C significantly boosts gut absorption of plant iron.', explanation: 'Prevents iron-deficiency anaemia.' },
      { question: 'State the exact positions of the Fork, Knife, and Water Glass in a standard dining cover.', answer: 'Fork on LEFT (tines up); Knife directly RIGHT of plate with blade facing INWARD; Water glass placed above tip of the knife.', explanation: '4-letter vs 5-letter memory trick.' },
      { question: 'Give two kitchen habits that prevent bacterial cross-contamination during dinner prep.', answer: 'Wash hands thoroughly between handling raw meat/fish and chopped vegetables, and use separate colour-coded chopping boards.', explanation: 'Stops Salmonella/E. coli spread.' },
      { question: 'How does light steaming protect green vegetables better than long open boiling?', answer: 'Water-soluble Vitamins C and B dissolve quickly into boiling water and break down under prolonged high heat.', explanation: 'Keep crunch & nutrients alive!' },
    ],
  },
  {
    id: 'sss-home-mgmt-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'Third Term',
    order: 21,
    title: 'Child Care & Maternal Health Basics',
    summary: 'Antenatal Maternal Care & Danger Signs, Infant Feeding (Exclusive Breastfeeding 0–6 Months + Safe Weaning), Growth Monitoring, Nigerian Immunization Schedule & Baby Safety.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Healthy thriving citizens start during the **First 1,000 Days**—from pregnancy conception right up to a child’s second birthday! Understanding **Maternal Antenatal Care**, the miracle immunity packed inside **Colostrum & Exclusive Breastfeeding**, Nigeria’s free life-saving **Immunization vaccines**, and gentle **Positive Toddler Care** saves mothers and babies from wholly preventable tragedies.',
    definitions: [
      { term: 'Antenatal Care (ANC)', meaning: 'Regular skilled clinic checkups throughout pregnancy tracking maternal blood pressure, anaemia/iron levels, tetanus shots, nutrition, and baby growth safely.' },
      { term: 'Colostrum ("First Yellow Milk")', meaning: 'Thick golden pre-milk produced in the first 2–4 days after birth—packed richly with antibodies, Vitamin A, and gentle gut protection ("baby’s first natural vaccine!").' },
      { term: 'Exclusive Breastfeeding (EBF)', meaning: 'Feeding a baby ONLY breast milk—zero extra water, pap, herbal teas, or formula—for the first full **6 Months** of life (safe, clean, complete hydration!).' },
      { term: 'Complementary Feeding (Weaning)', meaning: 'Gradually introducing clean, soft, nutrient-rich mashed foods alongside continued breastfeeding starting at **6 Months** (pap + mashed beans/fish/egg/oil).' },
      { term: 'Immunization Schedule', meaning: 'Timed harmless vaccines (BCG, OPV, Pentavalent, Measles, Yellow Fever) training an infant’s immune system early against killer childhood diseases.' },
    ],
    formulas: [
      { label: '0–6 Months Golden Hydration Fact', expression: 'Breast Milk ≈ 88% Pure Safe Water + Perfect Nutrients  ───▶  Newborns Need ZERO Extra Tap Water Under 6 Mos!', notes: 'Giving unboiled tap water under 6 months washes dangerous diarrhoea germs straight into delicate infant guts!' },
      { label: 'WHO / Nigerian Essential Childhood Vaccine Landmarks', expression: 'At Birth: BCG + OPV0 + HepB0  |  6, 10, 14 Wks: Penta + OPV + PCV + Rota  |  9 Mos: Measles + Yellow Fever!', notes: 'Keep the Child Growth & Immunization Card cleanly inside a plastic sleeve!' },
    ],
    sections: [
      {
        heading: 'Protecting Mother & Baby Before and Right After Birth',
        paragraphs: [
          'Healthy babies begin with **well-nourished, medically monitored mothers**! Early **Antenatal Clinic (ANC)** registration checks haemoglobin (fighting anaemia via iron & **folic acid** tablets), screens malaria safely using preventive IPTp doses & insecticide-treated bed nets, monitors dangerous blood pressure swelling (**pre-eclampsia** danger signs: severe headache, blurred vision, sudden face/hand puffiness!), and plans safe skilled hospital delivery.',
          'Once delivered, put baby straight onto mother’s chest within the first hour to nurse precious golden **Colostrum**—never discard colostrum as "dirty milk" (a dangerous outdated myth!). Exclusively breastfed infants enjoy dramatically lower pneumonia and diarrhoea rates, stronger IQ development, and natural post-birth maternal recovery!',
        ],
      },
      {
        heading: 'Safe Weaning (6+ Months), Immunization & Toddler Toy Safety',
        paragraphs: [
          'At **6 months**, milk alone can no longer meet skyrocketing iron and energy needs—introduce **Complementary Foods** smoothly one new food at a time: enrich smooth ogi/pap with **soybean powder, palm oil drops, mashed egg yolk, flaked boneless fish, and pureed pawpaw**, keeping utensils boiled/spotless! Track growth curves faithfully monthly on the clinic **Road-to-Health Chart**—flat or falling curves give early malnutrition warnings long before *Kwashiorkor* swelling or *Marasmus* wasting sets in!',
          'Guard fast-crawling toddlers actively from home injuries: lock medicines, kerosene, and bleach high up; turn boiling pot handles INWARD away from stove edges; cover water buckets completely (toddlers drown silently in 15 cm of water!); and select non-toxic, smooth, large toys wider than a toilet-roll tube so tiny throats never choke!',
        ],
      },
    ],
    typesList: [
      { name: 'Exclusive Breastfeeding (0–6 Mos)', description: 'Breast milk only on demand day & night—zero water/herbs needed.', example: '8–12 relaxed feeds per 24 hours; baby produces 6+ wet diapers daily.' },
      { name: 'Balanced Weaning Meals (6–24 Mos)', description: 'Enriched cereal + legume/animal protein + healthy oil + pureed fruit/greens alongside breast milk.', example: 'Tom Brown (roasted soy-maize-groundnut) porridge + mashed avocado.' },
      { name: 'Life-Saving Vaccines', description: 'BCG (TB), OPV/IPV (Polio), Penta (Diphtheria/Pertussis/Tetanus/HepB/Hib), Measles, Yellow Fever.', example: 'Taking baby strictly on schedule at primary health clinics.' },
    ],
    characteristics: [
      'Breast milk adjusts dynamically in temperature, water content, and antibodies straight to baby’s exact daily need.',
      'Weaning foods MUST remain soft, boneless, low-salt, low-sugar, yet high-energy/protein dense ("enriched, not watery!").',
      'Emotional responsiveness (talking, singing, cuddling, reading) wires rapid early infant brain growth.',
      'Checking stools, wet nappies, alertness, and monthly clinic weight scales catches illness early.',
    ],
    advantages: [
      'Exclusive breastfeeding + full immunization eliminates over 60% of preventable infant hospital admissions.',
      'Breast milk costs zero Naira, stays sterile at exact body temperature 24/7, and bonds mother and child.',
      'Prepared enriched homemade weaning mixes beat sugary commercial infant biscuits nutritionally at tiny cost.',
    ],
    disadvantages: [
      'Giving infants unboiled water or thin watery plain pap causes painful diarrhoea and silent **Kwashiorkor** (protein starvation!).',
      'Leaving open mop buckets, dangling hot kettle cords, or tiny marble/button toys causes devastating home emergencies.',
      'Delivering without skilled clinic backup risks fatal maternal bleeding or neonatal tetanus.',
    ],
    table: {
      title: 'Childhood Care Milestones & Nigerian Immunization Quick Map',
      headers: ['Age Stage', 'Optimal Nutrition', 'Key Health / Safety Focus'],
      rows: [
        ['Pregnancy (Maternal)', 'Balanced protein, iron, folate greens, iodized salt', 'Regular ANC checks, TT vaccine, LLIN mosquito net, watch BP swelling'],
        ['Birth – 6 Months', 'Colostrum immediately + EXCLUSIVE Breast Milk ONLY', 'Birth vaccines (BCG, OPV0, HepB0), 6/10/14 wk boosters, back-to-sleep'],
        ['6 – 12 Months', 'Breast milk + enriched soft mashed protein/fruit', '9-Month Measles & Yellow Fever shots; cover buckets & sockets!'],
        ['1 – 3 Years (Toddler)', '3 soft family meals + 2 healthy snacks + milk', 'Lock chemicals/drugs high; inward pot handles; chewable bite sizes'],
      ],
    },
    diagram: {
      title: 'First 1,000 Days Child Growth & Shield',
      ascii:
        '   [ Healthy Pregnancy (ANC + Iron/Folate) ]\n' +
        '                      ▼\n' +
        '   [ Birth: Golden Colostrum + BCG/OPV0 ]\n' +
        '                      ▼\n' +
        '   [ 0–6 Mos: 100% Exclusive Breast Milk ]\n' +
        '                      ▼\n' +
        '   [ 6+ Mos: Enriched Soft Meals + 9-Mo Measles Shot + Growth Chart! ]',
      description: 'Four sequential shields turning fragile newborns into strong thriving toddlers.',
    },
    workedExamples: [
      {
        problem: 'A grandmother tells a young mother: *"It is hot afternoon—give your 2-month-old baby extra plain water from a spoon and squeeze away that thick yellow milk on Day 1!"* Refute BOTH harmful myths scientifically.',
        steps: [
          '1. Myth 1 (Squeeze out yellow milk): That thick golden milk is **Colostrum**, brimming with vital protective antibodies, protein, and Vitamin A—throwing it away robs the newborn’s first immunity!',
          '2. Myth 2 (Extra water under 6 months): Breast milk is ~88% pure sterile water! Feeding extra plain water fills baby’s tiny stomach with zero calories AND introduces deadly diarrhoea bacteria.',
        ],
        answer: 'Feed golden Colostrum immediately on Day 1, and maintain 100% Exclusive Breastfeeding with zero extra water for 6 full months.',
      },
      {
        problem: 'Compare the visible symptoms and nutritional cause of **Kwashiorkor** vs **Marasmus** in poorly weaned toddlers.',
        steps: [
          '1. Kwashiorkor: Caused primarily by **severe Protein deficiency** despite starchy plain pap calories -> swollen puffy belly/legs (oedema), patchy hair discoloration ("flag sign"), apathy.',
          '2. Marasmus: Caused by **total Energy + Protein starvation** -> extreme muscle wasting, shrunken "old-person" face, visible ribs without puffy oedema.',
        ],
        answer: 'Kwashiorkor = Protein deficiency showing oedema belly & hair changes; Marasmus = Total calorie/protein famine showing severe thinness.',
      },
    ],
    keyPoints: [
      'Early Antenatal Care (ANC) protects mother and fetus via iron/folate supplementation, blood pressure screening, and skilled birth planning.',
      'Never discard golden Colostrum; practice 100% Exclusive Breastfeeding (zero extra water!) for the first 6 months.',
      'Start nutrient-enriched soft complementary meals at 6 months alongside continued breastfeeding.',
      'Follow Nigeria’s free childhood Immunization Schedule strictly from Birth through 9+ months and track Road-to-Health growth curves.',
      'Child-proof homes actively: lock chemicals high, turn stove handles inward, cover water buckets, and avoid tiny choking hazards.',
    ],
    topicSummary:
      'Sound antenatal stewardship, exclusive breastfeeding, nutrient-dense weaning, timely immunizations, and vigilant home safety lay an unshakeable foundation for healthy childhood growth.',
    practiceQuestions: [
      { question: 'Define "Colostrum" and explain why newborns must receive it within the first hour.', answer: 'Thick yellow initial milk secreted during days 1–4 after birth; rich in antibodies and Vitamin A providing baby’s crucial first natural immune defence.', explanation: 'Never discard colostrum.' },
      { question: 'Why is giving extra drinking water to a healthy 3-month-old breastfed baby harmful?', answer: 'Breast milk is already ~88% water; extra water reduces milk intake nutrition and introduces waterborne diarrhoea germs.', explanation: 'EBF covers hydration cleanly.' },
      { question: 'List three maternal danger signs during pregnancy requiring urgent clinic evaluation.', answer: 'Severe persistent headache/blurred vision, sudden puffiness of face/hands, vaginal bleeding, or high fever.', explanation: 'Signals pre-eclampsia/infection risks.' },
      { question: 'Give one wholesome homemade Nigerian complementary food recipe for an 8-month-old baby.', answer: 'Thick enriched ogi/pap blended with roasted soybean powder, tiny red palm oil, mashed boneless fish/egg yolk, and soft ripe banana.', explanation: 'Dense energy, protein, iron & Vit A.' },
      { question: 'Distinguish visibly between Kwashiorkor and Marasmus.', answer: 'Kwashiorkor shows fluid swelling (oedema in feet/belly) and pale brittle hair from protein lack; Marasmus shows severe wasted ribs/thinness without oedema from total food starvation.', explanation: 'Prevented by enriched weaning.' },
      { question: 'Name three vaccines administered to Nigerian babies at Birth or 9 Months.', answer: 'At Birth: BCG, OPV0, HepB0; At 9 Months: Measles and Yellow Fever vaccines.', explanation: 'Protects against fatal outbreaks.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'Third Term',
    order: 22,
    title: 'Care of the Elderly & Sick at Home',
    summary: 'Home Convalescent Nursing Basics (Ventilation, Hygiene, Pressure-Sore Prevention, Temperature/Fluid Charts, Prescribed Medication) and Respectful Support for Aging Parents (Nutrition, Fall-Proofing, Emotional Warmth).',
    readMinutes: 16,
    notes: [],
    introduction:
      'One of life’s tenderest family duties arrives when a sibling recovers from typhoid fever at home or an aging grandparent moves in needing gentler steps and softer meals! Caring thoughtfully for **Invalids (Sick Convalescents) and the Elderly** blends simple nursing discipline—keeping clean bedding, strict liquid hydration, exact drug timing, and slip-free bathrooms—with deep African respect and cheerful companionship.',
    definitions: [
      { term: 'Convalescent / Invalid', meaning: 'A family member recovering actively from illness, surgery, or fever who requires calm quietness, targeted nutrition, and strict infection hygiene.' },
      { term: 'Invalid Diet (Liquid -> Soft -> Light)', meaning: 'Easy-to-digest nourishing foods scaled gently to appetite recovery: ORS/broths (Liquid) -> pap/oatmeal/custard (Soft) -> steamed fish & boiled yam (Light Normal).' },
      { term: 'Bedsores (Pressure Ulcers)', meaning: 'Painful skin breakdown caused on hips/heels/shoulder blades when immobile bedridden patients lie continuously in ONE position on damp wrinkled sheets!' },
      { term: 'Fall-Proofing', meaning: 'Modifying hallways, bathrooms, and shoes (non-slip grab bars, bright nightlights, flat-heel sandals, zero loose curling floor mats) to protect fragile elderly bones.' },
      { term: 'Geriatrics / Aging Care', meaning: 'Holistic physical, dietary, medical, and emotional support keeping senior citizens comfortable, mobile, dignified, and socially included.' },
    ],
    formulas: [
      { label: 'Three Iron Rules of Home Sick-Room Care', expression: 'Clean Fresh Breeze + Quiet Rest  |  Frequent Small Nourishing Meals  |  Exact Prescribed Drug Clock!', notes: 'Wait: NEVER share leftover antibiotics casually or stop taking Malaria/TB courses mid-way when fever drops Day 2!' },
      { label: 'Bedsore Prevention Timing Rule', expression: 'Turn Immobile Bedridden Patient Gently Every 2 Hours  +  Keep Sheets Dry & Smooth  +  Pad Bony Elbows/Heels', notes: 'Wrinkled wet sheets rub fragile skin raw within hours!' },
    ],
    sections: [
      {
        heading: 'Setting Up a Hygienic, Restful Home Sick-Room',
        paragraphs: [
          'Choose a quiet, brightly airy room away from rattling kitchen pots and blaring parlour televisions—letting sunlight and screened fresh air sweep germs out naturally! Keep bedding **crisp, dry, and wrinkle-free**; if the patient cannot leave bed, give warm **bed baths** gently section-by-section under a towel, keep nails trimmed short, and turn positions every **2 hours** to keep blood flowing cleanly under hips and heels.',
          'Track recovery objectively: record oral/armpit **temperature** cleanly (wash thermometer cool soapy water, NEVER hot water!), measure urine/stool frequency, prepare **Oral Rehydration Solution (ORS)** promptly during diarrhoea/vomiting, and keep an **exact written Medication Log** (*Drug Name, Dose, Exact Time Tick-Off!*) so nobody accidentally double-doses!',
        ],
      },
      {
        heading: 'Dignified Nutrition, Fall-Proofing & Emotional Warmth for Elders',
        paragraphs: [
          'Aging slows taste buds, chewing power, bone density, and thirst signals slightly—meaning grandmothers often forget to drink enough water until dizzy! Offer **small colourful appealing trays** spaced across 4–5 light meals daily: warm enriched pap, flaky boneless Titus fish, steamed soft okra/ewedu, calcium-rich yogurt/soymilk, and mashed ripe pawpaw, keeping salt and heavy palm-oil frying modest to protect blood pressure.',
          'Prevent life-threatening hip fractures cleanly: remove slippery throw rugs, tape loose fan wires firmly along baseboards, install **bathroom rubber non-slip mats + sturdy wall grab bars**, leave warm **nightlights** along toilet corridors, and invite elders earnestly into daily conversations, reading stories aloud, and gentle morning courtyard walks so loneliness never dims their golden years!',
        ],
      },
    ],
    typesList: [
      { name: 'Invalid Diet Progression', description: 'Clear Liquid (ORS, clear broth) -> Full Liquid (enriched pap, yogurt) -> Soft Diet (moimoi, custard) -> Light Solid.', example: 'Steamed pepper-mild fish & soft mashed potato.' },
      { name: 'Medication & Hygiene Safety', description: 'Exact prescription compliance, separate sanitized cutlery during contagious illness, sharp thermometer cleaning.', example: 'Check-box chart pinned neatly beside bedside lamp.' },
      { name: 'Elderly Mobility & Social Inclusion', description: 'Non-slip baths, accessible ground bedrooms, magnifier reading/audio, grandchildren visits.', example: 'Setting a sturdy dining chair inside bathrooms for seated safe showering.' },
    ],
    characteristics: [
      'Invalid trays look neat, colourful, small-portioned, and piping warm/clean so weak appetites tempt gently.',
      'Sick rooms balance fresh airflow without cold wind gusts directly across feverish chests.',
      'Never self-medicate or double up missed antibiotic/blood-pressure doses without clinic guidance.',
      'Emotional patience—listening unhurriedly to repeated elderly stories—boosts mental sharpness and blood pressure stability.',
    ],
    advantages: [
      'Correct home convalescent care speeds recovery markedly and prevents secondary hospital infections.',
      'Preventing elderly bathroom falls avoids debilitating fractures and long surgical stays.',
      'Strict medication checklists eliminate accidental poisoning or drug-resistance relapses.',
    ],
    disadvantages: [
      'Serving huge oily greasy mounds on giant plates overwhelms sick stomachs instantly into nausea.',
      'Stopping malaria or antibiotic doses early breeds dangerous drug-resistant microbes!',
      'Isolating aging grandparents silently in dim back rooms accelerates depression and cognitive decline.',
    ],
    table: {
      title: 'Care Checklist: Home Invalid vs Aging Elder Priorities',
      headers: ['Care Domain', 'Recovering Sick Patient', 'Aging Senior Citizen'],
      rows: [
        ['Nutrition & Fluids', 'Small frequent Liquid -> Soft -> Light high-vitamin meals + ORS', 'Soft chewable high-fibre, high-calcium, low-salt meals + extra water'],
        ['Bedding & Skin', 'Dry smooth sheets; turn bedridden body every 2 hrs', 'Firm supportive mattress at easy knee-sit height'],
        ['Room Safety', 'Sanitize shared towels/cups if contagious; quiet rest', 'Bright glare-free nightlights, zero loose rugs, bathroom grab rails!'],
        ['Medicine Habit', 'Finish FULL antibiotic/antimalarial course cleanly on clock', 'Weekly compartmentalized pillbox + regular BP/sugar clinic checks'],
        ['Emotional Support', 'Short cheerful calm visits without tiring noise', 'Respectful daily chats, courtyard walks, inclusion in family joy'],
      ],
    },
    diagram: {
      title: 'Step-Up Invalid Recovery Diet Staircase',
      ascii:
        '                                      [ 4. Light Normal Meals ]\n' +
        '                            [ 3. Soft Diet (Moimoi / Pap / Boiled Fish) ]\n' +
        '                  [ 2. Full Liquids (Enriched Soymilk / Custard) ]\n' +
        '        [ 1. Clear Liquids (ORS / Warm Clean Broth / Coconut Water) ]',
      description: 'Never force heavy solid pounded yam onto an upset recovering digestive tract too early!',
    },
    workedExamples: [
      {
        problem: 'Grandpa recovering slowly from a minor stroke spends most mornings resting in bed and hates eating large heavy bowls of garri at lunchtime. Give THREE tailored home care upgrades.',
        steps: [
          '1. Bedsore & Skin Care: Turn his lying posture gently every 2 hours, smooth out bedsheet wrinkles underneath, and keep skin dry cleanly.',
          '2. Nutrition Upgrade: Replace one daunting plate of thick garri with 4–5 small soft appetizing trays daily (warm enriched pap, flaky stewed fish, smooth okra soup, mashed avocado) + steady water reminders.',
          '3. Fall & Safety: Clear hallway rugs and fit bathroom non-slip mat & sturdy stool for safe seated washing.',
        ],
        answer: '2-hour gentle repositioning + small frequent soft high-protein meals + non-slip bathroom safety setup.',
      },
      {
        problem: 'Why MUST a clinical glass/digital thermometer NEVER be rinsed clean in boiling hot water after taking an invalid’s fever temperature?',
        steps: [
          '1. Boiling water snaps glass clinical thermometers violently by sudden thermal expansion and permanently damages electronic digital probes!',
          '2. Clean properly by wiping from clean tip downward using cool soapy water or methylated spirit / antiseptic wipe before shaking down and casing.',
        ],
        answer: 'Boiling water breaks glass bulbs and melts digital probes; sanitize with cool soapy water or methylated spirit wipes only.',
      },
    ],
    keyPoints: [
      'Home sick-rooms require crisp ventilation, quiet sunlight, dry smooth linens, and clean separated utensils during contagious illness.',
      'Step convalescent diets gradually: Clear Liquids (ORS) -> Full Liquids -> Soft Diet -> Light Normal Meals.',
      'Prevent bedsores cleanly by turning immobile patients every 2 hours and keeping sheets dry and wrinkle-free.',
      'Elderly homes demand Fall-Proofing (non-slip bath mats, grab rails, bright nightlights, zero curling loose carpets) and soft low-salt balanced meals.',
      'Maintain written medication schedules and ALWAYS finish full prescribed drug courses without cutting short.',
    ],
    topicSummary:
      'Compassionate home nursing and elder care pair clean room hygiene, pressure-sore vigilance, progressive invalid nutrition, fall-proof architecture, and respectful daily companionship.',
    practiceQuestions: [
      { question: 'Trace the four progressive stages of an Invalid Convalescent Diet from acute fever back to recovery.', answer: 'Clear Liquid -> Full Liquid -> Soft Diet -> Light Normal Solid Diet.', explanation: 'Protects weak digestion smoothly.' },
      { question: 'What causes Bedsores (Pressure Ulcers), and state two ways home caregivers prevent them?', answer: 'Prolonged pressure cutting skin blood flow on damp wrinkled beds; prevent by turning bedridden patients gently every 2 hours and keeping sheets spotless, dry, and smooth.', explanation: 'Critical nursing skill.' },
      { question: 'List three practical home safety fixes to prevent dangerous bathroom falls among elderly parents.', answer: 'Place rubber non-slip bath mats, mount sturdy wall grab bars beside toilet/shower, and leave warm glare-free nightlights on along corridor paths.', explanation: 'Protects fragile bones.' },
      { question: 'Why should an invalid’s meal be served in small attractive colourful portions rather than a giant heaped mountain?', answer: 'Weak sick patients feel overwhelmed and lose appetite at giant heaped plates; neat small trays tempt appetite gently.', explanation: 'Presentation encourages nutrition.' },
      { question: 'How do you safely disinfect a clinical thermometer after checking a feverish child?', answer: 'Wipe thoroughly with cool soapy water or methylated spirit/antiseptic pad—NEVER immerse in boiling hot water.', explanation: 'Prevents breakage.' },
      { question: 'Why must families NEVER stop a child’s prescribed malaria or antibiotic course early once fever vanishes on Day 2?', answer: 'Surviving microbes rebound into stronger, drug-resistant infections requiring costlier hospitalization.', explanation: 'Complete full prescriptions.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'Third Term',
    order: 23,
    title: 'Home Gardening & Food Security',
    summary: 'Backyard, Sack & Balcony Micro-Gardening in Urban & Rural Homes; Kitchen Composting of Organic Scraps; Fast-Harvest Nutrient Crops (Ugu, Okra, Scent Leaf, Tomatoes, Pepper) Boosting Household Food Security.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Think you need ten hectares of village farmland to fight rising tomato and vegetable market prices? Think again! A tiny sunny backyard patch—or even **three recycled rice sacks, old paint buckets, or balcony planters** filled with rich composted topsoil—can yield fresh **Ugwu greens, scent leaf (Nchanwu/Efirin), okra, and sweet peppers** steps away from your kitchen pot, building everyday household **Food Security**!',
    definitions: [
      { term: 'Home Gardening', meaning: 'Cultivating fast-maturing vegetables, culinary herbs, fruits, and medicinal greens right around household yards, verandas, or containers for fresh family use.' },
      { term: 'Household Food Security', meaning: 'Steady, reliable physical and economic access at all times to sufficient, safe, nutritious food supporting healthy active family life.' },
      { term: 'Container / Sack Gardening', meaning: 'Urban vertical-farming method growing vegetables in perforated drainage buckets, wooden crates, or filled woven rice sacks on concrete balconies or tiny yards.' },
      { term: 'Kitchen Composting', meaning: 'Turning raw plant peelings (yam skins, banana peels, dry leaves, crushed eggshells—zero cooked meat/oil!) into rich dark organic humus fertilizer free!' },
      { term: 'Mulching', meaning: 'Spreading dry grass clippings cleanly around crop bases to lock soil moisture, shade roots from fierce tropical sun, and block competing weeds.' },
    ],
    formulas: [
      { label: 'Four Pillars of Household Food Security', expression: 'AVAILABILITY (Grow/Market)  +  ACCESS (Income/Home)  +  UTILIZATION (Nutrition/Safe Prep)  +  STABILITY (Year-Round!)', notes: 'Missing ANY pillar—such as unsafe muddy water causing diarrhoea—breaks true food utilization!' },
      { label: 'Simple Container Soil Recipe (3-2-1 Mix)', expression: '3 Parts Loamy Topsoil  +  2 Parts Well-Rotted Compost/Manure  +  1 Part Coarse Sand (For Clean Drainage Holes!)', notes: 'Wait: ALWAYS punch 6–8 bottom drainage holes in buckets/sacks or roots suffocate and rot fast!' },
    ],
    sections: [
      {
        heading: 'Setting Up Productive Backyard & Urban Sack Gardens',
        paragraphs: [
          'Pick a sunny corner receiving at least **5–6 hours of bright daylight** conveniently close to your kitchen grey-water rinsing tap (clean dish-rinse water minus bleach!) and safe from roaming goats via simple bamboo fencing. Prepare raised beds or recycled **perforated woven rice sacks / old plastic basins**: pack good drainage gravel below, layer rich topsoil blended with decomposed poultry/compost manure, and leave neat narrow paths for easy daily weeding.',
          'Plant high-return Nigerian kitchen superstars yielding fast harvests within 3–8 weeks: **Ugwu (Fluted Pumpkin)**, **Okra**, **Scent Leaf (Efirin)**, **Amaranthus (Tete / Spinach)**, **Scotch Bonnet (Atarodo)**, **Tomatoes**, and tall **Pawpaw / Plantain suckers** along compound edges! Pick fresh green leaves right 20 minutes before adding to soup—capturing **100% peak vitamins** long before market middlemen wilt them under roadside dust!',
        ],
      },
      {
        heading: 'Zero-Waste Kitchen Composting & Dry-Season Resilience',
        paragraphs: [
          'Why pay cash to throw nutrient-rich yam skins, plantain peels, and fallen compound leaves into landfills? Build a tidy backyard **Compost Bin** alternating *"Greens"* (fresh veggie peels, raw fruit scraps, fresh grass -> nitrogen!) with *"Browns"* (dry crisp leaves, shredded un-inked cardboard, sawdust -> carbon!), watering lightly like a wrung sponge and turning monthly until sweet-smelling dark soil food matures in 8–12 weeks! Leave cooked meat bones and oily stew scraps OUT so rats and foul smells never visit.',
          'Multiply **Food Security** smoothly year-round by harvesting bumper rainy-season excess cleanly: sun-dry sliced okra & pepper, freeze blanched tomato-pepper blends, and collect plump dried **ugwu & okra seeds** freely from one strong mother plant for next season—cutting market grocery bills sharply!',
        ],
      },
    ],
    typesList: [
      { name: 'Backyard Raised Beds', description: 'Loamy bordered ground plots ideal for ugwu trellises, okra, maize, and pepper.', example: '3m × 1m raised vegetable bed fenced gently against chickens.' },
      { name: 'Sack & Container Vertical Beds', description: 'Compact balcony/courtyard buckets and perforated woven bags perfect for paved urban apartments.', example: 'Growing 6 lush tomato or spinach clusters inside recycled 50kg sacks!' },
      { name: 'Kitchen Compost & Mulch Loop', description: 'Recycling clean raw plant kitchen scraps straight back into fertile free garden topsoil.', example: 'Banana peels + dry leaves + eggshells turning into rich dark compost.' },
    ],
    characteristics: [
      'Needs minimal space—container pots thrive happily along sunlit concrete verandahs.',
      'Requires mandatory drainage holes in every bucket/sack so stagnant water never drowns roots.',
      'Compost piles exclude cooked fatty leftovers, meat, and pet waste to keep rodents and odour zero.',
      'Picking fresh harvest minutes before cooking maximizes natural taste and fragile Vitamin C!',
    ],
    advantages: [
      'Slashes monthly market vegetable & spice bills significantly—raising family Real Income.',
      'Guarantees 100% pesticide-safe organic greens free from dangerous chemical sprays.',
      'Reduces kitchen organic trash volume cleanly while teaching youth practical agricultural stewardship.',
    ],
    disadvantages: [
      'Forgetting drainage holes or over-watering pots turns roots yellow and mushy swiftly.',
      'Unfenced open urban plots risk total overnight destruction by wandering neighbourhood goats or chickens.',
      'Severe dry-season Harmattan sun scorches uncovered pots unless mulched and watered softly morning/evening.',
    ],
    table: {
      title: 'Top Fast-Return Home Garden Crops for Nigerian Households',
      headers: ['Crop', 'Days to First Harvest', 'Ideal Urban Setup', 'Nutritional / Economic Bonus'],
      rows: [
        ['Amaranthus (Tete/Green)', '25–35 days (cut & regrow!)', 'Shallow wooden crate / basin', 'Fast iron, Vitamin A, saves daily market trips'],
        ['Scent Leaf (Efirin/Nchanwu)', '45 days (perennial!)', '1 small paint bucket near door', 'Fresh aromatic seasoning & herbal tea zero cost'],
        ['Okra (Lady’s Finger)', '50–60 days', 'Sunny deep sack or yard row', 'High soluble fibre; easily sliced & sun-dried surplus'],
        ['Ugwu (Fluted Pumpkin)', '45–60 days (continuous cut)', 'Fence trellis / corner bed', 'Rich protein leaves + iron; harvests repeatedly for months'],
        ['Pepper / Cherry Tomato', '65–80 days', 'Sunny bucket with stake support', 'Cuts expensive dry-season stew prices dramatically!'],
        ['Pawpaw (Papaya)', '8–10 months', 'Sunny backyard fence corner', 'Year-round Vitamin A/C fruit + tenderizer leaves'],
      ],
    },
    diagram: {
      title: 'Zero-Waste Kitchen-to-Garden Nutrient Loop',
      ascii:
        '   [ Kitchen Garden ]  ───(Fresh Organic Veggies)───▶  [ Family Pot ]\n' +
        '          ▲                                                  │\n' +
        '          │                                        (Raw Peelings & Scraps)\n' +
        '   (Rich Humus Soil)  ◀──── [ Clean Compost Bin ] ◀─────────┘',
      description: 'Turning raw vegetable scraps into compost slashes bin trash and feeds the next crop free.',
    },
    workedExamples: [
      {
        problem: 'Nkechi lives in a paved concrete two-bedroom flat with ZERO bare soil ground, yet wants organic scent leaf, pepper, and leafy spinach to cut market expenses. Outline how she can build a thriving container garden safely.',
        steps: [
          '1. Source 4 recycled food-grade 20L paint buckets or strong 50kg woven sacks and drill/poke 6–8 bottom drainage holes.',
          '2. Place broken gravel/stones on bottom 4cm layer, fill with 3:2:1 Loam + Compost + Sand, and prop buckets cleanly onto bottle caps/tiles so drain water doesn’t stain balconies.',
          '3. Site where sun shines ≥ 5 hours daily, plant quick-cut Tete spinach, Scent Leaf, and staked Atarodo pepper, mulch surface lightly with dry grass, and harvest fresh leaves cleanly before cooking!',
        ],
        answer: 'Perforated raised buckets on sunny verandah tiles filled with 3:2:1 drained soil yield fresh pesticide-free spinach, herbs, and peppers all year.',
      },
      {
        problem: 'List TWO items that belong happily inside a backyard Home Compost Bin and TWO items you must strictly keep OUT.',
        steps: [
          '1. Safe IN: Raw yam/plantain/fruit peels, chopped vegetable stalks, crushed eggshells, and dry brown compound leaves.',
          '2. Keep OUT: Cooked oily stew bones/meat/fish (attracts flies and rats!) and plastic wrappers/detergent grease.',
        ],
        answer: 'IN: Raw vegetable/fruit scraps & dry leaves; OUT: Cooked meat/oils & non-biodegradable plastics.',
      },
    ],
    keyPoints: [
      'Home Gardening strengthens all four pillars of Food Security—Availability, Access, Nutritional Utilization, and Stability.',
      'Even paved concrete apartments produce abundant spinach, scent leaf, okra, and peppers via well-drained Sack/Bucket Gardens.',
      'Punch drainage holes in all pots and mulch soil surfaces to conserve moisture against tropical sun.',
      'Kitchen Composting turns raw plant peelings + dry brown leaves into rich organic humus fertilizer cleanly free.',
      'Harvest greens minutes before cooking and save seeds / sun-dry surpluses to cushion seasonal price spikes.',
    ],
    topicSummary:
      'Backyard beds, vertical sack gardens, and clean kitchen composting transform tiny domestic spaces into fresh organic food pantries boosting nutrition, savings, and resilience.',
    practiceQuestions: [
      { question: 'Name the four interconnected pillars defining true Household Food Security.', answer: 'Availability, Access, Utilization (Nutrition/Safe Prep), and Stability over time.', explanation: 'All four must hold steadily.' },
      { question: 'How can a family living in an upstairs flat with zero bare ground soil practice productive home gardening?', answer: 'Grow fast vegetables (spinach, scent leaf, okra, pepper) inside perforated rice sacks, wooden crates, or drainage buckets placed along sunny balconies.', explanation: 'Container & vertical gardening.' },
      { question: 'Why is punching drainage holes at the base of planting buckets absolutely mandatory?', answer: 'Trapped stagnant water drives oxygen out of soil, causing plant roots to rot and die quickly.', explanation: 'Drains excess water.' },
      { question: 'Explain the purpose of "Mulching" around home vegetable beds.', answer: 'Covering bare soil softly with dry grass or leaves slows evaporation moisture loss, cools roots, suppresses weeds, and adds humus.', explanation: 'Vital during dry Harmattan months.' },
      { question: 'Why must cooked meat, oily soup bones, and plastics NEVER go into a backyard kitchen compost pile?', answer: 'Meats and fats rot with foul odours attracting rats and maggots; plastics never decompose into clean soil.', explanation: 'Raw plant scraps + dry leaves only.' },
      { question: 'Give two nutritional and financial benefits of picking Ugu leaves fresh from your garden 15 minutes before cooking.', answer: 'Retains peak Vitamin C & crisp freshness (zero market wilt!) while cutting frequent cash outlays on daily spice/greens bundles.', explanation: 'Boosts Real Income & health.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'Third Term',
    order: 24,
    title: 'Home-Based Micro-Enterprises',
    summary: 'Turning Home Management Skills into Profitable Small Businesses (Catering, Baking, Eco-Laundry, Soft Furnishings, Daycare), Market Research, Accurate Costing & Pricing Formula, Hygiene Licensing & Clean Record-Keeping.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every single skill inside Home Management—baking crisp snacks, removing tough collar stains cleanly, sewing patterned window blinds, or nurturing happy toddlers—can launch a **thriving Home-Based Micro-Enterprise** right from your own backyard! Yet passion alone never pays the rent: tiny businesses survive ONLY when you calculate **every hidden fuel, electricity, packaging, and labour cost cleanly** and protect customer cash books separately from kitchen soup money!',
    definitions: [
      { term: 'Home-Based Micro-Enterprise', meaning: 'Low-overhead small commercial venture operated creatively from home or nearby stalls using personal domestic skills (e.g., catering, pastry making, laundry, cushion sewing, daycare).' },
      { term: 'Direct vs Overhead Costs', meaning: 'Direct costs vary cleanly per unit sold (flour, eggs, soap, nylon bags); Overhead costs keep business running silently behind the scenes (cooking gas, generator fuel, detergent soap, cleaning water, equipment wear!).' },
      { term: 'Break-Even Point', meaning: 'Exact minimum sales volume where Total Revenue equals Total Costs cleanly (₦0 loss, ₦0 profit)—every unit sold *past* break-even creates real take-home profit!' },
      { term: 'Cash-Book Separation (Business Entity Rule)', meaning: 'Golden finance rule keeping business sales cash strictly separate from personal household pocket money so owners know truthfully whether they’re gaining or losing!' },
      { term: 'Food Handler / Hygiene Certification', meaning: 'Public health compliance (clean kitchen zones, hairnets, covered dustbins, NAFDAC/local council checks for packaged snacks) protecting customer trust cleanly.' },
    ],
    formulas: [
      { label: 'True Unit Selling Price Formula (Never Forget Fuel & Time!)', expression: 'Total Cost/Unit  =  (Raw Ingredients + Packaging + Share of Gas/Power/Rent + Fair Labour)   |   Selling Price  =  Cost + Profit Markup (%)', notes: 'Wait: Pricing solely by flour & sugar cost guarantees silent bankruptcy once the gas cylinder runs dry!' },
      { label: 'Daily Micro-Business Profit Check', expression: 'Net Daily Profit  =  Total Cash Collected  ─  (Materials Spent Today + Fixed Daily Gas/Fuel Allowance)', notes: 'Always set aside depreciation cash monthly to replace worn blenders or irons!' },
    ],
    sections: [
      {
        heading: 'Validating Ideas, Compliance & Keeping Homes Safe from Clutter',
        paragraphs: [
          'Start smartly with **Local Market Validation**: before baking 100 meat-pies blindly, interview 15 nearby office workers, hostels, or parents—confirm real taste gaps, fair price tolerance, and convenient delivery hours! Test recipes small-scale first, register your venture cleanly with **CAC Business Name** as it grows, comply with food hygiene (spotless counters, dated NAFDAC registration if wholesaling packed chin-chin to supermarkets!), and keep noisy blenders/hot oil strictly zoned inside designated hours so home family peace stays unharmed.',
          'Win loyal repeat clients via **Consistent Quality & Reliability**: deliver pre-ordered lunch packs cleanly on schedule at 12:30 P.M. crisp hot—one reliable satisfied school or bank office brings ten referrals!',
        ],
      },
      {
        heading: 'Mastering Honest Costing, Markup & Two-Wallet Bookkeeping',
        paragraphs: [
          'Number-one killer of brilliant Nigerian home businesses? **Mixing business cash with family pocket change + forgetting hidden costs!** Keep a dedicated **Cash Receipt & Expense Notebook** (plus a separate bank/mobile-money sub-account strictly for the enterprise!): record EVERY Naira spent on charcoal, detergent, cellophane wrappers, transport fare, AND pay yourself a modest hourly wage inside costs before adding a fair 20–35% profit markup!',
          'Never extend open informal *"Buy Now, Pay Next Month"* credit recklessly to neighbours unless capped firmly with signed records—unpaid friendly debts wipe out working capital fast!',
        ],
      },
    ],
    typesList: [
      { name: 'Food & Snack Ventures', description: 'Healthy lunch bowls, baked meat pies, bottled zobo/tiger-nut milk, spice mixes.', example: 'Supplying hygienic ₦1,500 office lunch packs daily.' },
      { name: 'Garment Care & Textiles Studio', description: 'Commercial wash-press-and-fold, delicate stain clinics, decorative throw cushions & curtains.', example: 'Weekly school-uniform pickup & crisp starch-ironing bundle.' },
      { name: 'Family Support & Advisory', description: 'Licensed after-school homework creche, home organizing services, elder wellness meal prep.', example: 'Clean certified afternoon daycare for busy nurses/bankers.' },
    ],
    characteristics: [
      'Low startup overhead makes home micro-enterprises launchable using existing kitchen/sewing tools.',
      'Strict hygiene, neat standardized packaging, and reliable delivery schedules substitute for million-naira storefronts.',
      'Clear separation of business bank wallet from household food cash preserves growth capital.',
      'Continuous recipe/cost auditing catches raw-material inflation (e.g., sudden butter/gas hikes) early.',
    ],
    advantages: [
      'Creates immediate youth/parental income with minimal borrowing risk.',
      'Flexible hours balance childcare or study alongside modest enterprise growth.',
      'Generates valuable practical accounting, marketing, and customer service skills.',
    ],
    disadvantages: [
      'Commercial oil splatters, sewing pins, or noisy ironing crowds living spaces unless cleanly zoned.',
      'Underpricing products to match desperate street competitors steals your own electricity and sleep for zero profit!',
      'Dabbing business till casually for unplanned family spending starves raw restocking funds rapidly.',
    ],
    table: {
      title: 'Home Micro-Enterprise Startup Blueprint Matrix',
      headers: ['Home Skill Business', 'Core Equipment Needed', 'Hidden Costs Often Forgotten!', 'Winning Success Secret'],
      rows: [
        ['Office Lunch / Zobo Pack', 'Pots, flasks, clean packaging seals', 'Gas/fuel, delivery fare, spices, plastic cups', 'Uniform portion scoop + crisp on-time delivery!'],
        ['Wash & Press Laundry Hub', 'Basins, steam iron, pressing board, hangers', 'Electricity/gen fuel, starch, stain spotters', 'Tag client clothes clearly so items NEVER swap!'],
        ['Soft Furnishings & Cushions', 'Sewing machine, tape, scissors, foam', 'Zippers, piping thread, electricity, pattern paper', 'Flawless straight seams + bold Nigerian fabric mixes'],
        ['After-School Creche Care', 'Clean floor mats, safe toys, first-aid kit', 'Disinfectant, snack prep, extra assistant time', 'Spotless safety child-proofing + warm parent updates'],
      ],
    },
    diagram: {
      title: 'Two-Wallet Rule Protecting Enterprise Survival',
      ascii:
        '   [ CUSTOMER SALES CASH ] ──▶ [ SEPARATE BUSINESS NOTEBOOK & ACCOUNT ]\n' +
        '                                      ├──▶ 1. Restock Ingredients & Gas\n' +
        '                                      ├──▶ 2. Equipment Repair Savings\n' +
        '                                      └──▶ 3. Fixed Owner Salary Share ──▶ [ Home Budget ]',
      description: 'Never pull restocking working capital straight out to pay random household emergencies!',
    },
    workedExamples: [
      {
        problem: 'Titi baked a batch of 25 crispy meat pies at home. Raw ingredients (flour, beef, butter, potatoes, spices) cost ₦12,500; packaging wraps cost ₦1,000; gas/electricity share used = ₦1,500; fair labour allowance = ₦2,500. Compute (a) Total Production Cost, (b) Cost per Pie, and (c) Selling Price per Pie with a 20% Profit Markup.',
        steps: [
          '(a) Total Cost = ₦12,500 + ₦1,000 + ₦1,500 + ₦2,500 = ₦17,500.',
          '(b) True Unit Cost per Pie = ₦17,500 ÷ 25 pies = ₦700 per pie.',
          '(c) Add 20% Profit Markup = ₦700 + (0.20 × ₦700) = ₦700 + ₦140 = ₦840 -> round neatly to ₦850 per pie!',
        ],
        answer: 'Total Cost: ₦17,500; Cost/pie: ₦700; Suggested Selling Price (20% margin): ₦850/pie.',
      },
      {
        problem: 'Why did Kemi think her home laundry service was booming (₦40,000 cash in her handbag Saturday night), only to run out of cash to buy detergent or repair her burnt iron two weeks later?',
        steps: [
          '1. Cash-in-hand ≠ Profit! She mixed gross customer cash straight into family groceries ("pocket dipping") without tracking generator fuel, soap cost, or saving an equipment reserve.',
          '2. Fix: Keep a daily Cash Ledger deducting all expenses first and drawing ONLY a steady modest profit salary.',
        ],
        answer: 'She confused gross revenue with net profit and failed to separate business cash from personal household spending.',
      },
    ],
    keyPoints: [
      'Home Management skills (catering, eco-laundry, soft furnishings, daycare) launch agile low-capital micro-enterprises cleanly.',
      'True product costing MUST include hidden overheads (cooking gas, power, transport, packaging, fair labour) alongside raw ingredients.',
      'Strictly separate Business Cash Accounts/Records from personal household grocery money ("Two-Wallet Rule").',
      'Verify local demand first, uphold strict food/workspace hygiene, and deliver consistently on promises.',
      'Control credit sales tightly and save tiny monthly depreciation sums to repair or upgrade tools smoothly.',
    ],
    topicSummary:
      'Transforming domestic mastery into sustainable home-based micro-enterprises requires local market validation, all-in costing accuracy, separate bookkeeping, strict hygiene, and disciplined customer reliability.',
    practiceQuestions: [
      { question: 'Differentiate between Direct Costs and Overhead Costs in a home baking business.', answer: 'Direct costs scale directly per item made (flour, butter, wrappers); Overhead costs keep the operation running overall (gas cylinder refilling, water bill, oven repair).', explanation: 'Both must be covered before profit.' },
      { question: 'Explain the "Two-Wallet / Business Entity Rule" in home micro-enterprises.', answer: 'Keeping enterprise revenue, receipts, and bank cash completely separate from personal/family domestic spending money.', explanation: 'Protects restocking capital.' },
      { question: 'Calculate the Break-Even selling price per cup for 40 cups of tiger-nut milk if nuts/dates cost ₦8,000, bottles ₦4,000, ice/blending power ₦2,000, and transport ₦2,000.', answer: 'Total Cost = ₦16,000 ÷ 40 cups = ₦400 per cup break-even (must charge above ₦400 to earn profit!).', explanation: 'Covers all hidden bottles/power.' },
      { question: 'Give three essential hygiene practices for home-cooked snacks or bottled drinks.', answer: 'Wear clean aprons & hair coverings, wash hands/utensils thoroughly with clean potable water, and date/seal containers cleanly away from insects.', explanation: 'Builds repeat customer trust.' },
      { question: 'Why is extending unchecked informal credit to friendly neighbours risky for tiny startups?', answer: 'Uncollected debts freeze cash needed immediately to buy next week’s flour, soap, or gas—stalling operations.', explanation: 'Use cash/transfer-on-delivery politely.' },
      { question: 'Suggest two non-cooking Home Management enterprises requiring modest initial capital.', answer: 'Doorstep shirt laundry & stain-care service, or decorative throw-cushion & curtain soft-furnishing studio.', explanation: 'High urban demand.' },
    ],
  },
];
