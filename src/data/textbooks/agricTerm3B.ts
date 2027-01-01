import type {ExtraSubjectTopic} from '../../types';

export const AGRIC_TERM3B_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-agric-t3-5',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'Third Term',
    order: 21,
    title: 'Animal Nutrition, Rations & Disease Control',
    summary:
      'Six essential nutrients for livestock, maintenance vs production rations, common feed ingredients in Nigeria, Pearson Square ration balancing, and major livestock diseases (trypanosomiasis, Newcastle, coccidiosis, foot-and-mouth).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Feed and health decide whether a livestock farm makes profit or collapses. Animals require the same six nutrient classes as humans—carbohydrates, proteins, fats, vitamins, minerals, and clean water—delivered in the right proportion called a balanced ration. Poorly fed animals grow slowly and fall sick easily, while well-fed, clean, vaccinated animals resist parasites and produce abundant meat, milk, and eggs.',
    definitions: [
      {
        term: 'Balanced Ration',
        meaning:
          'The exact total amount of feed containing all essential nutrients (energy, protein, minerals, vitamins, water) in proper proportions supplied to an animal within 24 hours.',
      },
      {
        term: 'Maintenance Ration',
        meaning:
          'The minimum daily feed required merely to keep an animal alive at constant body weight without gaining weight, working, or producing milk/eggs.',
      },
      {
        term: 'Production Ration',
        meaning:
          'Extra nutrient-rich feed supplied ON TOP of the maintenance ration to support rapid growth, milk yield, egg laying, pregnancy, or draught work.',
      },
      {
        term: 'Roughage',
        meaning:
          'Bulky, high-fibre plant feed low in concentrated energy—such as fresh grass, hay, silage, and maize stalks—essential for ruminants.',
      },
      {
        term: 'Concentrate',
        meaning:
          'Low-fibre, nutrient-dense feed packed with high energy or protein—such as maize, groundnut cake, soybean meal, and fish meal.',
      },
      {
        term: 'Zoonotic Disease',
        meaning:
          'A disease that can jump naturally between animals and humans—such as anthrax, rabies, tuberculosis, and avian influenza (bird flu).',
      },
    ],
    formulas: [
      {
        label: 'Feed Conversion Ratio (FCR)',
        expression: 'FCR = Total kg of Feed Consumed ÷ Total kg of Weight Gained',
        notes: 'A LOWER FCR is better (e.g., broilers 1.8–2.0 means 1.8 kg feed makes 1 kg live weight).',
      },
    ],
    sections: [
      {
        heading: 'Six Classes of Livestock Nutrients & Nigerian Feed Sources',
        paragraphs: [
          'Every healthy ration draws cleanly from local affordable ingredients:',
        ],
        bullets: [
          'Carbohydrates (Energy): Maize, sorghum, cassava chips, wheat offal, rice bran.',
          'Proteins (Growth, Eggs, Milk): Soybean meal, groundnut cake (GNC), palm kernel cake (PKC), fish meal, blood meal.',
          'Fats & Oils: Palm oil, cottonseed cake, full-fat soy (high concentrated energy).',
          'Minerals: Limestone/oyster shell (calcium for eggshells/bones), bone meal (phosphorus), common salt, trace premix.',
          'Vitamins: Green leafy grass, yellow maize (Vit A), sunshine (Vit D), vitamin-mineral premix.',
          'Water: Most vital nutrient of all! Animals survive weeks without food but die in days without clean cool water.',
        ],
      },
      {
        heading: 'Key Livestock Diseases & Prevention',
        paragraphs: [
          'Prevention (hygiene + vaccination + quarantine) is ALWAYS cheaper than trying to cure sick animals:',
        ],
        bullets: [
          'Newcastle Disease (Virus — Poultry): Twisting neck (torticollis), greenish diarrhoea, sudden heavy deaths. Prevent via Lasota/Komarov vaccine.',
          'Coccidiosis (Protozoan — Poultry/Rabbits): Bloody diarrhoea, ruffled drooping feathers, wet litter. Prevent with dry litter & anticoccidial drugs.',
          'Trypanosomiasis / Nagana (Protozoan — Cattle): Spread by tsetse fly in humid southern Nigeria; fever, anaemia, wasting, sleeping weakness. Control fly bush & keep tolerant N’Dama/Muturu cattle.',
          'Foot-and-Mouth Disease (Virus — Cattle/Sheep/Goats): Painful blisters on hooves and mouth, drooling, limping. Quarantine & report immediately.',
          'Internal Parasites (Tapeworms, Roundworms, Liver Fluke): Drain blood and slow growth. Control with routine deworming every 3 months.',
        ],
      },
    ],
    typesList: [
      {name: 'Maintenance Ration', description: 'Sustains breathing, warmth, and constant body weight only.', example: 'Dry-season hay for an idle adult bull.'},
      {name: 'Production Ration', description: 'Extra protein/energy for output beyond survival.', example: 'Calcium-rich layer mash for laying hens; dairy meal for milking cows.'},
      {name: 'Roughages (Hay & Silage)', description: 'High-fibre grass feeds: hay = sun-dried grass; silage = fermented green grass sealed airtight.', example: 'Guinea grass, elephant grass, cowpea haulms.'},
      {name: 'Concentrates', description: 'Low-fibre energy or protein ingredients driving rapid growth.', example: 'Maize, soybean meal, groundnut cake, fish meal.'},
    ],
    characteristics: [
      'Balanced rations avoid both deficiency diseases (e.g., soft eggshells from low calcium) and wasteful overdosing.',
      'Healthy livestock show bright clear eyes, shiny coats, steady appetite, normal droppings, and active posture.',
      'Always quarantine newly purchased animals separately for 2–4 weeks before mixing with the main herd.',
    ],
    advantages: [
      'Proper nutrition speeds up growth, improves FCR, and slashes cost per kg of meat or crate of eggs.',
      'Clean housing, dry bedding, deworming, and vaccination prevent sudden devastating farm losses.',
    ],
    disadvantages: [
      'High prices of imported fish meal and maize force many small farms to compromise feed quality.',
      'Zoonotic outbreaks (anthrax, rabies, bird flu) threaten human family health if handled carelessly without gloves/vets.',
    ],
    table: {
      title: 'Important Livestock Diseases in Nigeria',
      headers: ['Disease', 'Animal', 'Causal Agent', 'Main Sign & Prevention'],
      rows: [
        ['Newcastle Disease', 'Poultry', 'Virus', 'Greenish diarrhoea, twisted neck; vaccinate (Lasota)'],
        ['Coccidiosis', 'Poultry, Rabbit', 'Protozoan', 'Bloody droppings, ruffled wings; keep litter bone-dry'],
        ['Trypanosomiasis', 'Cattle', 'Protozoan (tsetse fly)', 'Fever, wasting, anaemia; keep N’Dama/Muturu, control flies'],
        ['Anthrax (Zoonotic)', 'Cattle, Sheep, Humans', 'Bacterium (spores)', 'Sudden death, dark unclotted blood; DO NOT open carcass — vaccinate!'],
        ['PPR (Kata)', 'Goat, Sheep', 'Virus', 'Mouth sores, runny nose/eyes, diarrhoea; annual PPR vaccine'],
      ],
    },
    workedExamples: [
      {
        problem: 'A batch of broilers eats 360 kg of feed over 7 weeks and gains 200 kg total live weight. Calculate the Feed Conversion Ratio (FCR).',
        steps: [
          'Formula: FCR = Total Feed Consumed ÷ Total Weight Gained.',
          'FCR = 360 kg ÷ 200 kg = 1.8.',
        ],
        answer: 'FCR = 1.8 (very efficient — only 1.8 kg of feed produced 1 kg of live chicken).',
      },
    ],
    keyPoints: [
      'Maintenance ration keeps weight constant; Production ration supplies EXTRA nutrients for growth, milk, eggs, or work.',
      'Lower FCR means better feed efficiency and higher farm profit.',
      'Hay is sun-dried grass; Silage is fermented green fodder stored airtight without oxygen.',
      'NEVER cut open or eat an animal suspected of Anthrax—spores survive in soil for decades and can kill humans!',
    ],
    topicSummary:
      'Balanced animal nutrition—matching energy, protein, minerals, vitamins, and clean water to maintenance or production needs—pairs with strict hygiene, quarantine, deworming, and vaccination to keep Nigerian livestock productive, healthy, and safe for human consumers.',
    practiceQuestions: [
      {question: 'Differentiate between a maintenance ration and a production ration.', answer: 'A maintenance ration keeps an animal alive without gaining weight or producing output; a production ration supplies extra nutrients above maintenance for growth, milk, eggs, or work.'},
      {question: 'Give the exact difference between hay and silage.', answer: 'Hay is sun-dried grass with low moisture; silage is chopped green grass preserved airtight by anaerobic fermentation.'},
      {question: 'What is a zoonotic disease? Name two examples.', answer: 'A disease transmissible between animals and humans—e.g., rabies, anthrax, tuberculosis, or bird flu.'},
      {question: 'A pig consumes 150 kg of feed to gain 50 kg of live weight. Calculate its FCR.', answer: 'FCR = 3.0.', explanation: '150 ÷ 50 = 3.0.'},
      {question: 'Name the insect vector that transmits trypanosomiasis (Nagana) to cattle in Nigeria.', answer: 'Tsetse fly (Glossina spp.).'},
    ],
  },
  {
    id: 'ng-agric-t3-6',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'Third Term',
    order: 22,
    title: 'Agricultural Marketing & Cooperatives',
    summary:
      'Marketing channels from farm gate to consumer, problems of farm marketing in Nigeria (perishability, middlemen, poor roads), grading/packaging, and how farmers’ cooperatives raise bargaining power.',
    readMinutes: 14,
    notes: [],
    introduction:
      'A bumper harvest means very little if a farmer cannot sell it fairly before it spoils! In Nigeria, many rural farmers receive tiny prices at the farm gate during harvest glut while city shoppers pay three times as much weeks later. Learning agricultural marketing functions and joining honest cooperative societies help farmers grade, store, transport, and sell directly for far better profits.',
    definitions: [
      {
        term: 'Agricultural Marketing',
        meaning:
          'All business activities involved in moving farm produce from the farmer’s field (farm gate) to the final consumer—including assembling, grading, processing, storage, transport, and selling.',
      },
      {
        term: 'Farm Gate Price',
        meaning:
          'The price a farmer receives directly at the farm itself, before middlemen add transport, storage, and retail profit margins.',
      },
      {
        term: 'Middleman',
        meaning:
          'A trader, wholesaler, or retailer who buys produce from farmers and resells it down the marketing chain to final buyers.',
      },
      {
        term: 'Grading',
        meaning:
          'Sorting harvested produce into uniform lots by size, colour, ripeness, or cleanliness so buyers pay fair higher prices for top-grade goods.',
      },
      {
        term: 'Agricultural Cooperative',
        meaning:
          'A voluntary, democratic organization owned jointly by farmers who pool savings, buy inputs in bulk cheaply, share storage/tractors, and sell harvests together for better prices.',
      },
      {
        term: 'Market Glut',
        meaning:
          'A temporary oversupply of fresh produce right at peak harvest when prices crash sharply because everyone sells at once.',
      },
    ],
    sections: [
      {
        heading: 'Core Marketing Functions (The Journey from Farm to Table)',
        paragraphs: [
          'Every successful product passes through organized value-adding steps:',
        ],
        bullets: [
          'Assembling / Bulking: Collecting small harvests from scattered villages into full truckloads.',
          'Grading & Standardization: Separating clean ripe premium tomatoes or cocoa beans from damaged ones.',
          'Packaging: Using ventilated plastic crates, clean dry sacks, or sealed jars instead of fragile baskets to slash bruising.',
          'Storage & Processing: Holding dry grains in silos until off-season prices recover, or frying cassava into garri.',
          'Transportation & Market Information: Moving goods swiftly over passable roads while checking real city prices via phone before selling.',
        ],
      },
      {
        heading: 'Major Problems Facing Farm Marketing in Nigeria',
        paragraphs: [
          'Solving these bottlenecks lifts rural incomes immediately:',
        ],
        bullets: [
          'Poor rural feeder roads turning trucks away during rainy season.',
          'High perishability of fresh tomatoes, plantains, meat, and fish with few cold rooms.',
          'Lack of standard measuring weights/scales (variable local mudu/paint-rubber sizes invite disputes).',
          'Exploitation by greedy middlemen buying dirt-cheap during harvest gluts.',
          'Weak access to cheap credit, forcing urgent distress sales straight after harvest.',
        ],
      },
    ],
    typesList: [
      {name: 'Marketing Cooperative', description: 'Pools members’ cocoa, rice, or cassava to sell directly to big factories/exporters.', example: 'Cocoa Farmers’ Cooperative Union.'},
      {name: 'Input Supply Cooperative', description: 'Buys fertilizer, improved seeds, and vaccines wholesale at steep discounts.', example: 'Village farmers’ bulk-buy group.'},
      {name: 'Thrift & Credit Cooperative', description: 'Collects small regular savings and lends low-interest money to members.', example: 'Rural agricultural thrift society.'},
      {name: 'Direct Farm-to-Consumer Selling', description: 'Farmer sells directly at markets, WhatsApp groups, or schools—keeping 100% margin.', example: 'Poultry eggs sold directly to restaurants/bakeries.'},
    ],
    characteristics: [
      'Cooperatives follow "one member, one vote" democratic control—never controlled by one rich boss.',
      'Farm produce is often bulky, seasonal, and perishable compared with factory goods like phones.',
      'Honest grading and clean packaging instantly unlock higher prices from hotels and supermarkets.',
    ],
    advantages: [
      'Cooperatives give small farmers strong collective bargaining power against unfair middlemen.',
      'Bulk buying slashes fertilizer, feed, and transport costs per bag.',
      'Members share cold rooms, shelling machines, tractors, and bank loans easily as a group.',
    ],
    disadvantages: [
      'Dishonest leaders or poor bookkeeping can ruin trust and bankrupt a cooperative.',
      'Long chains of unnecessary middlemen inflate city food prices while starving farmers of fair margins.',
      'Perishable crops force hasty sales if storage or solar-drying options are missing.',
    ],
    table: {
      title: 'Individual Smallholder Selling vs Cooperative Selling',
      headers: ['Feature', 'Selling Alone', 'Selling Through a Cooperative'],
      rows: [
        ['Bargaining Power', 'Weak — must accept buyer’s price', 'Strong — negotiates bulk fair contracts'],
        ['Transport Cost / Bag', 'Very high (small loads)', 'Low (shared full lorry loads)'],
        ['Input Prices (NPK/Seed)', 'Full retail market price', 'Wholesale bulk discount'],
        ['Access to Bank Loans', 'Hard (little collateral)', 'Much easier with group guarantee'],
        ['Storage & Processing', 'Cannot afford silo/mill alone', 'Co-owns shared dryer, mill, or store'],
      ],
    },
    workedExamples: [
      {
        problem: 'A farmer sells 20 bags of maize at peak harvest glut for ₦35,000 per bag. Another farmer in a cooperative stores his 20 bags cleanly in a silo (₦40,000 storage fee total) and sells 4 months later at ₦52,000 per bag. How much extra net money did the cooperative farmer earn?',
        steps: [
          'Peak-harvest sale = 20 × ₦35,000 = ₦700,000.',
          'Later sale revenue = 20 × ₦52,000 = ₦1,040,000.',
          'Less storage fee = ₦1,040,000 − ₦40,000 = ₦1,000,000.',
          'Extra net income = ₦1,000,000 − ₦700,000 = ₦300,000.',
        ],
        answer: '₦300,000 extra net income by storing cleanly and avoiding peak harvest glut.',
      },
    ],
    keyPoints: [
      'Good marketing moves produce from farm gate to consumer with minimal spoilage and fair farmer reward.',
      'Cooperatives pool buying, transport, storage, credit, and selling power under democratic "one member, one vote" rules.',
      'Grading, clean packaging, and avoiding harvest gluts sharply increase farm revenue.',
    ],
    topicSummary:
      'Agricultural marketing bridges farms and Nigerian kitchens through assembling, grading, packaging, processing, storage, and transport. Overcoming poor roads, spoilage, and unfair middlemen becomes far easier when farmers join honest, well-managed agricultural cooperatives.',
    practiceQuestions: [
      {question: 'State four functions performed during agricultural marketing.', answer: 'Assembling, grading/standardization, packaging, storage, processing, and transportation.'},
      {question: 'Mention four problems limiting efficient farm marketing in Nigeria.', answer: 'Poor feeder roads, high perishability with scarce cold storage, lack of standard measuring weights, and unfair middleman pricing during gluts.'},
      {question: 'Give three advantages of joining an agricultural cooperative society.', answer: 'Bulk discounts on seeds/fertilizer, stronger price bargaining when selling harvests, shared storage/machinery, and easier access to loans.'},
      {question: 'What is meant by a market glut?', answer: 'An oversupply of produce during peak harvest that drives selling prices sharply downward.'},
      {question: 'What democratic voting principle guides every true cooperative society?', answer: 'One member, one vote (regardless of how many shares a member holds).'},
    ],
  },
  {
    id: 'ng-agric-t3-7',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'Third Term',
    order: 23,
    title: 'Farm Records & Simple Profit Accounts',
    summary:
      'Why farmers keep written records, types of farm records (diary, inventory, input, production, sales, labour), cash book layout, and calculating gross margin, net profit, and depreciation.',
    readMinutes: 15,
    notes: [],
    introduction:
      'A farmer who cannot tell whether his farm made a profit or a loss is farming blindly! Writing down daily inputs, expenses, yields, mortalities, sales, and equipment values turns farming from guesswork into a real, bankable business. Nigerian banks and grant agencies always ask for clean farm records before approving agricultural loans.',
    definitions: [
      {
        term: 'Farm Record',
        meaning:
          'Any systematic written document logging daily physical events, inputs used, labour, harvests, livestock health, and money entering or leaving a farm.',
      },
      {
        term: 'Farm Inventory',
        meaning:
          'A complete dated list of ALL assets owned by the farm (land, buildings, tractors, tools, livestock, stored crops) together with their current money value.',
      },
      {
        term: 'Farm Diary',
        meaning:
          'A daily notebook recording routine farm activities, weather/rainfall, planting dates, spraying, pest sightings, and births or deaths.',
      },
      {
        term: 'Net Profit (or Loss)',
        meaning:
          'Total money earned from farm sales (plus closing stock/income) minus ALL expenses incurred in running the farm during that period.',
      },
      {
        term: 'Depreciation',
        meaning:
          'The gradual yearly loss in value of fixed farm assets (like tractors, pumps, or cages) caused by wear, tear, age, or rust.',
      },
      {
        term: 'Asset vs Liability',
        meaning:
          'An asset is anything valuable the farm OWNS (tools, livestock, cash); a liability is any debt or loan the farm OWES to outsiders.',
      },
    ],
    formulas: [
      {
        label: 'Simple Profit / Loss Formula',
        expression: 'Net Profit = Total Revenue (Income) − Total Expenses (Costs)',
        notes: 'If expenses exceed revenue, the negative result is a Net Loss.',
      },
      {
        label: 'Straight-Line Annual Depreciation',
        expression: 'Annual Depreciation = (Original Cost − Salvage Value) ÷ Useful Life (years)',
        notes: 'Salvage value is the expected scrap/resale value at the end of the machine’s useful life.',
      },
    ],
    sections: [
      {
        heading: 'Six Essential Types of Farm Records',
        paragraphs: [
          'Every serious school or commercial farm keeps simple tidy notebooks covering these categories:',
        ],
        bullets: [
          '1. Farm Diary: Day-by-day log of weather, planting, weeding, vaccinations, and visitors.',
          '2. Farm Inventory: Annual list of all tools, machines, land, buildings, animals, and store stock with prices.',
          '3. Input & Consumption Record: Quantities and prices of seeds, fertilizer, feed, diesel, and drugs bought/used.',
          '4. Production / Yield Record: Daily egg trays collected, kg of maize harvested, milk litres, or fish weights.',
          '5. Sales & Cash Record (Profit & Loss): All cash received from sales vs all cash spent on expenses.',
          '6. Labour / Payroll Record: Worker attendance, tasks done, and wages paid.',
        ],
      },
      {
        heading: 'Reasons Good Records Transform Farm Success',
        paragraphs: [
          'Clean written records help farmers spot leaking expenses immediately, track which enterprise (e.g., maize vs cassava vs poultry) earns the best return, avoid tax overpayment, detect worker theft quickly, and qualify for low-interest CBN/Bank of Agriculture credit.',
        ],
      },
    ],
    typesList: [
      {name: 'Physical Records', description: 'Track quantities, dates, weather, health, and activities.', example: 'Farm diary, breeding record, daily egg count.'},
      {name: 'Financial Records', description: 'Track Naira money entering, leaving, owed, and owned.', example: 'Sales ledger, expense book, cash book, balance sheet.'},
      {name: 'Inventory Records', description: 'Snapshot count and value of everything owned on the farm.', example: 'End-of-year count of hoes, cages, bags, birds.'},
    ],
    characteristics: [
      'Must be written truthfully and immediately on the day each transaction happens—never guessed weeks later.',
      'Simple, neat, dated, and clearly labelled with exact units (kg, bags, crates, ₦).',
      'Always separates personal family spending from real business farm expenses.',
    ],
    advantages: [
      'Reveals exact Net Profit or Loss for every crop or livestock batch.',
      'Exposes wasteful spending, low-yielding fields, or employee theft early.',
      'Builds trust and unlocks bank loans, grants, and government subsidies.',
    ],
    disadvantages: [
      'Low literacy or impatience makes some smallholders skip daily entries.',
      'Takes 10–15 minutes of disciplined attention each evening.',
    ],
    table: {
      title: 'Sample Simple Profit & Loss Statement (Maize Plot)',
      headers: ['Expenses (Debit / Paid Out)', 'Amount (₦)', 'Income (Credit / Received)', 'Amount (₦)'],
      rows: [
        ['Land clearing & ridging', '45,000', 'Sale of 25 bags dry maize (@ ₦18,000)', '450,000'],
        ['Improved maize seeds', '15,000', 'Sale of fresh green maize cobs', '40,000'],
        ['NPK + Urea fertilizer', '85,000', 'Value of 3 bags kept for family', '54,000'],
        ['Weeding & harvest labour', '75,000', '', ''],
        ['Sacks & transport', '24,000', '', ''],
        ['TOTAL EXPENSES', '244,000', 'TOTAL INCOME', '544,000'],
        ['NET PROFIT (544,000 − 244,000)', '300,000', '', ''],
      ],
    },
    workedExamples: [
      {
        problem: 'A farmer buys a knapsack sprayer for ₦40,000. Its useful life is 5 years, after which its scrap (salvage) value is ₦5,000. Calculate its annual depreciation using the straight-line method.',
        steps: [
          'Original cost = ₦40,000; Salvage value = ₦5,000; Useful life = 5 years.',
          'Annual depreciation = (₦40,000 − ₦5,000) ÷ 5.',
          '= ₦35,000 ÷ 5 = ₦7,000 per year.',
        ],
        answer: '₦7,000 annual depreciation.',
      },
    ],
    keyPoints: [
      'Always keep farm money separate from personal household pocket money.',
      'Annual Straight-Line Depreciation = (Cost − Salvage Value) ÷ Useful Life.',
      'Include the market value of produce eaten by the farmer’s own family under Income for a true profit picture.',
      'Banks rarely lend to farmers who cannot present clean written farm records.',
    ],
    topicSummary:
      'Consistent farm records—diary, inventory, input, production, labour, and profit-and-loss books—turn agriculture into a transparent, bankable enterprise. Tracking real costs, sales, and equipment depreciation shows clearly which farm activities earn profit and helps secure loans for expansion.',
    practiceQuestions: [
      {question: 'State five important reasons why a farmer must keep written farm records.', answer: 'Measures profit/loss, detects theft or waste, guides future crop choices, qualifies for bank loans, and monitors livestock health/yields.'},
      {question: 'Differentiate between an asset and a liability on a farm.', answer: 'An asset is valuable property owned by the farm (e.g., tractor, birds, cash); a liability is money/debt owed to outsiders (e.g., unpaid bank loan).'},
      {question: 'What is a farm inventory?', answer: 'A dated list of every asset owned by the farm (tools, buildings, land, livestock, stored produce) with its current money value.'},
      {question: 'A diesel water pump costs ₦250,000, lasts 6 years, and has a salvage value of ₦40,000. Calculate its yearly depreciation.', answer: '₦35,000 per year.', explanation: '(250,000 − 40,000) ÷ 6 = 210,000 ÷ 6 = ₦35,000.'},
      {question: 'Why should maize kept for the farmer’s own family kitchen be included on the Income side of a profit statement?', answer: 'Because the farm produced that value; omitting it would artificially understate the farm’s true output and profit.'},
    ],
  },
  {
    id: 'ng-agric-t3-8',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'Third Term',
    order: 24,
    title: 'Agricultural Extension, Credit & Farm Insurance',
    summary:
      'Role of agricultural extension agents, teaching methods (individual, group, mass media), sources of farm credit (formal vs informal), collateral, and how agricultural insurance (e.g., NAIC) shields farmers from disaster.',
    readMinutes: 14,
    notes: [],
    introduction:
      'Even the best new high-yielding cassava stem or vaccine discovered inside a university lab helps zero people until rural farmers learn about it, afford to buy it, and feel safe from total ruin if drought or flood strikes! Three vital support systems bridge that gap in Nigeria: Agricultural Extension (teaching), Agricultural Credit (financing), and Agricultural Insurance (risk protection).',
    definitions: [
      {
        term: 'Agricultural Extension',
        meaning:
          'An informal out-of-school educational service linking research institutes to rural farmers, teaching improved techniques and feeding farmers’ problems back to scientists.',
      },
      {
        term: 'Extension Agent',
        meaning:
          'A trained agricultural officer who visits, demonstrates, trains, and advises farmers directly inside communities (e.g., under state ADPs).',
      },
      {
        term: 'Agricultural Credit',
        meaning:
          'Borrowed money, inputs, or equipment advanced to a farmer to start or expand production, to be repaid later with agreed interest.',
      },
      {
        term: 'Collateral',
        meaning:
          'Valuable property (land title, house, vehicle, or cooperative guarantee) pledged to a bank as security before a loan is approved.',
      },
      {
        term: 'Subsidy',
        meaning:
          'Direct financial support from government lowering the market price of vital farm inputs like fertilizer, improved seeds, or tractor hire.',
      },
      {
        term: 'Agricultural Insurance',
        meaning:
          'A risk-protection contract (such as through NAIC in Nigeria) where a farmer pays a small premium so the insurer compensates losses from flood, drought, fire, or disease.',
      },
    ],
    sections: [
      {
        heading: 'Three Teaching Methods Used by Extension Agents',
        paragraphs: [
          'Good extension officers tailor communication to literacy, budget, and distance:',
        ],
        bullets: [
          'Individual Methods: Home/farm visits, personal phone calls, one-on-one advice. High trust and tailored help—but slow and expensive per farmer.',
          'Group Methods: Field demonstrations, workshops, village meetings, farmers’ field schools. Interactive and affordable—farmers watch a method work with their own eyes ("seeing is believing")!',
          'Mass Media Methods: Radio broadcasts in Hausa/Igbo/Yoruba/Pidgin, TV, posters, leaflets, SMS/WhatsApp alerts. Reaches millions quickly and cheaply—lowest direct feedback.',
        ],
      },
      {
        heading: 'Sources of Farm Credit & Role of Insurance',
        paragraphs: [
          'Farmers borrow for short-term inputs (seeds/fertilizer, repaid <1 yr), medium-term assets (sprayers/poultry cages, 1–5 yrs), or long-term investments (land/tractors/cocoa estates, >5 yrs):',
        ],
        bullets: [
          'Formal Credit: Commercial banks, Bank of Agriculture (BOA), microfinance banks, government schemes (e.g., CBN Anchor Borrowers style). Lower interest, larger amounts, but requires records/collateral.',
          'Informal Credit: Cooperatives, village thrift/esusu/adashe, friends, family, local moneylenders. Quick with little paperwork, though private moneylenders can charge crushing interest!',
          'Agricultural Insurance (e.g., NAIC): Shields farmers against unpredictable disasters beyond human control—drought, floods, fire, locust swarms, and epidemics—making banks far more willing to grant loans!',
        ],
      },
    ],
    typesList: [
      {name: 'Short-Term Credit', description: 'Repaid within 1 year after harvest sale.', example: 'Buying improved maize seeds, NPK fertilizer, vaccines.'},
      {name: 'Medium-Term Credit', description: 'Repaid over 1 to 5 years.', example: 'Buying irrigation pump, knapsack sprayers, livestock.'},
      {name: 'Long-Term Credit', description: 'Repaid over 5 to 20+ years.', example: 'Purchasing farmland, building large silos, establishing cocoa estate.'},
      {name: 'Multi-Peril / Index Insurance', description: 'Covers named weather or disease disasters for a small yearly premium.', example: 'NAIC crop and livestock policies.'},
    ],
    characteristics: [
      'Extension is strictly voluntary, two-way education—never forcing farmers blindly.',
      'Good credit is productive (earns more profit than the interest paid), never spent on weddings or luxuries.',
      'Insurance pools small premiums from thousands of farmers so disaster victims recover quickly.',
    ],
    advantages: [
      'Extension speeds adoption of disease-resistant seeds, vaccines, and climate-smart practices.',
      'Affordable credit empowers talented youths to commercialize farms instead of staying subsistence.',
      'Insurance prevents one flood or bird-flu outbreak from bankrupting a farming family permanently.',
    ],
    disadvantages: [
      'Many Nigerian extension programmes suffer too few agents per 10,000 farmers and poor transport funding.',
      'High bank interest rates and strict land-title collateral lock out smallholders.',
      'Late loan disbursement (arriving AFTER planting rains!) causes loan default.',
    ],
    table: {
      title: 'Formal vs Informal Farm Credit',
      headers: ['Feature', 'Formal (BOA / Banks / MFB)', 'Informal (Esusu / Friends / Moneylenders)'],
      rows: [
        ['Interest Rate', 'Lower & regulated', 'Zero (friends) to VERY high (moneylenders)'],
        ['Loan Size', 'Large sums available', 'Usually small amounts'],
        ['Collateral Needed?', 'Often yes (title, guarantor, group)', 'Rarely (relies on personal trust)'],
        ['Speed of Approval', 'Slow (forms & inspections)', 'Very fast (same day or week)'],
        ['Records Required?', 'Yes — clean written records help', 'Usually no'],
      ],
    },
    workedExamples: [
      {
        problem: 'A farmer borrows ₦200,000 from a cooperative microfinance bank at 10% simple interest per year to buy broiler chicks and feed. How much total money must he repay after 1 year?',
        steps: [
          'Interest = 10% of ₦200,000 = (10 ÷ 100) × ₦200,000 = ₦20,000.',
          'Total repayment = Principal + Interest = ₦200,000 + ₦20,000 = ₦220,000.',
        ],
        answer: '₦220,000 (₦200,000 principal + ₦20,000 interest).',
      },
    ],
    keyPoints: [
      'Extension connects Research ↔ Farmers using individual, group (demonstrations!), and mass media (radio!) methods.',
      'Short-term credit (<1 yr) funds seeds/fertilizer; medium-term (1–5 yrs) funds pumps/birds; long-term (>5 yrs) funds land/tractors.',
      'Never divert agricultural loans to ceremonies or luxury goods—invest every Naira into productive inputs.',
      'Insurance (e.g., NAIC) protects farmers from floods, droughts, fires, and outbreaks.',
    ],
    topicSummary:
      'Agricultural extension, affordable credit, and crop/livestock insurance form the three pillars turning laboratory research into thriving Nigerian farms. Training farmers through demonstrations and radio, providing timely low-interest loans backed by records, and insuring against disasters sustain long-term food security.',
    practiceQuestions: [
      {question: 'State the three main categories of agricultural extension teaching methods with one example each.', answer: 'Individual (farm visits), group (method/result demonstrations), and mass media (radio broadcasts / posters).'},
      {question: 'Give two advantages of radio broadcasts for teaching Nigerian rural farmers.', answer: 'Reaches huge numbers of farmers across wide distances cheaply, and broadcasts can be delivered in local languages (Hausa, Igbo, Yoruba, Pidgin).'},
      {question: 'Differentiate between short-term, medium-term, and long-term agricultural credit.', answer: 'Short-term (<1 yr for seeds/fertilizer), medium-term (1–5 yrs for tools/livestock), and long-term (>5 yrs for land, silos, or tractors).'},
      {question: 'Why do farmers buy agricultural insurance (such as NAIC)?', answer: 'To receive financial compensation and recover quickly if disasters like floods, droughts, fires, or epidemics destroy crops or livestock.'},
      {question: 'Mention three reasons why some Nigerian farmers fail to repay bank loans on time.', answer: 'Diverting loans to personal ceremonies, late loan disbursement after planting season, high interest rates, or uninsured crop failure.'},
    ],
  },
];
