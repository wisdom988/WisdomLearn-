import type { ExtraSubjectTopic } from '../../types';

export const MARKETING_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-marketing-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'First Term',
    order: 1,
    title: 'Meaning, Scope & Marketing Concept',
    summary:
      'Definition of Marketing vs Selling, Needs/Wants/Demands, Core Exchange & Transaction utility, Historical Evolution (Production -> Product -> Selling -> Marketing -> Societal Marketing Concept), and the role of marketing in Nigerian commerce.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Many street vendors shout "Buy my pure water!" assuming Marketing just means loud Selling. In reality, Selling tries to force customers to buy whatever a factory already made, whereas true Marketing studies human problems FIRST ("families need affordable chilled safe sachet water along hot bus parks") and designs products that sell themselves happily while earning sustainable profit!',
    definitions: [
      { term: 'Marketing', meaning: 'Total business process of anticipating, identifying, creating, communicating, and delivering valuable goods/services that satisfy customer needs profitably!' },
      { term: 'Needs, Wants & Demands', meaning: 'NEEDS are basic human states (food, shelter, safety); WANTS are culturally shaped desires (jollof rice, sneakers); DEMANDS are wants backed directly by purchasing power (cash/ability to buy)!' },
      { term: 'Selling vs Marketing Concept', meaning: 'SELLING starts inside the factory pushing existing stock out via aggressive persuasion; MARKETING starts outside with target buyers, coordinating every department around long-term customer satisfaction!' },
      { term: 'Societal Marketing Concept', meaning: 'Upgrades profit-seeking customer satisfaction by protecting long-run community health and ecology (e.g., recyclable bottles, nutritious non-toxic snacks, fair wages).' },
      { term: 'Utility (Form, Place, Time, Possession)', meaning: 'Value added by marketing: Form (processing cassava into garri), Place (moving yams Benue -> Lagos), Time (cold-storing seasonal mangoes), Possession (transferring ownership cleanly via payment).' },
    ],
    formulas: [
      { label: 'Desire to Economic Demand Equation', expression: 'Human Need + Cultural Shaping = Want   │   Want + Purchasing Power (₦) = Effective DEMAND!', notes: 'Millions may want a luxury SUV, yet only buyers with cash/credit create real market Demand!' },
      { label: 'Evolution of Business Philosophies', expression: 'Production Era ─▶ Product Era ─▶ Selling Era ─▶ Customer Marketing Era ─▶ Societal Era!', notes: 'Each stage grew more customer-centred and environmentally responsible.' },
    ],
    sections: [
      {
        heading: 'Core Concepts: Needs, Wants, Exchanges & Four Utilities',
        paragraphs: [
          'Every market starts with human Needs (thirst, warmth, belonging, education). Culture turns needs into specific Wants ("chilled bottle of zobo or yoghurt"), and personal income turns wants into Demand. Marketers cannot "create" basic thirst, yet they ethically match solutions cleanly through Voluntary Exchange (two parties trading money for value where BOTH leave happier!).',
          'Economists recognize four real utilities created along marketing channels: Form Utility (turning raw cocoa pods into chocolate bars), Place Utility (trucking onions from Kano farms to Port Harcourt kitchens), Time Utility (warehousing dry maize for scarcer April lean months), and Possession Utility (smooth POS/transfer receipts handing legal ownership to shoppers).',
        ],
      },
      {
        heading: 'Five Marketing Management Orientations',
        paragraphs: [
          'Businesses evolved sequentially through five eras: (1) Production Concept ("make lots cheaply—consumers grab anything", common during shortages); (2) Product Concept ("build the absolute highest-spec mousetrap without asking if people even have mice!"—classic Marketing Myopia!); (3) Selling Concept ("push hard via aggressive sales reps to clear stock"); (4) Marketing Concept ("sense unmet customer pain points first and build around delighting buyers cleanly"); and (5) Societal Marketing Concept ("deliver value while protecting society and the planet—cutting single-use plastics and fake drugs").',
          'Notice how modern Nigerian successes like Paystack or Indomie grew rapidly not from louder shouting, but from solving real local customer pain points cleanly!',
        ],
      },
    ],
    typesList: [
      { name: 'Four Marketing Utilities', description: 'Form (processing), Place (transport), Time (storage), Possession (buying/selling ease).', example: 'ATMs and POS terminals maximize Time and Possession utility!' },
      { name: 'Five Business Philosophies', description: 'Production, Product, Selling, Marketing, and Societal Marketing Concepts.', example: 'Only Marketing and Societal concepts put customer needs BEFORE factory output.' },
      { name: 'What Can Be Marketed?', description: 'Physical goods, Services (barbing/banking), Ideas ("Keep Lagos Clean"), Places (Obudu Resort), Events, Personal Brands.', example: 'Public health campaigns market immunization cleanly using social marketing!' },
    ],
    characteristics: [
      'Marketing begins long BEFORE factory production starts and continues AFTER purchase via after-sales support.',
      'Selling focuses strictly on short-term volume ("move today’s stock"); Marketing builds repeat lifetime loyalty.',
      'Effective marketing requires both Product/Service availability AND buyer Purchasing Power.',
      'Marketing adds real economic value via Form, Place, Time, and Possession utility.',
    ],
    advantages: [
      'Lifts Nigerian GDP, creates millions of wholesale/retail/logistics jobs, and widens consumer living standards.',
      'Forces competing manufacturers to improve quality and cut wasteful inefficiencies.',
      'Societal marketing curbs dangerous adulteration, plastic litter, and misleading health claims.',
    ],
    disadvantages: [
      'Manipulative hype ads can tempt low-income households into needless debt or unhealthy junk food.',
      'Excessive multi-layer packaging swells municipal plastic trash if recycling fails.',
      'Intense marketing campaigns occasionally crush tiny under-funded local artisans lacking ad budgets.',
    ],
    table: {
      title: 'Selling Concept vs Marketing Concept Comparison',
      headers: ['Dimension', 'Selling Concept', 'Marketing Concept'],
      rows: [
        ['Starting Point', 'The Factory (existing goods)', 'Target Market (customer needs & pain points)'],
        ['Main Focus', 'Seller’s inventory volume', 'Buyer’s satisfaction & problem-solving'],
        ['Core Method', 'Aggressive persuasion & push tactics', 'Coordinated 4Ps (product, price, place, promo)'],
        ['Profit Path', 'Quick single sales volume', 'Repeat customers, word-of-mouth & lifetime profit'],
        ['Time Horizon', 'Short-term stock clearance', 'Long-term brand trust & loyalty'],
      ],
    },
    diagram: {
      title: 'Selling Push vs Customer-First Marketing Flow',
      ascii:
        'SELLING:    [Factory Makes Item] ──▶ [Hard Push Ads] ──▶ [One-Time Sale?]\n' +
        '\n' +
        'MARKETING:  [Study Buyer Need] ─▶ [Design Integrated 4Ps] ─▶ [Happy Customer & Repeat Profit!]',
      description: 'Reversing the arrow so customer needs guide factory design slashes unsold dead inventory.',
    },
    workedExamples: [
      {
        problem: 'Identify which exact Utility—Form, Place, Time, or Possession—is created by each Nigerian agribusiness action: (a) Sun-drying and storing maize safely in metal silos from October harvest until hungry May; (b) Milling raw paddy rice into clean stone-free bags; (c) Trucking baskets of tomatoes from Jos to Lagos Mile 12; (d) Offering Pay-on-Delivery POS card swipes at the customer’s doorstep.',
        steps: [
          '(a) October -> May silo storage -> TIME Utility (available when customers actually need food!).',
          '(b) Milling raw paddy into bagged rice -> FORM Utility (transforming physical shape into consumer-ready form).',
          '(c) Trucking Jos -> Lagos -> PLACE Utility (bridging geographic gap).',
          '(d) Easy POS ownership transfer -> POSSESSION Utility.',
        ],
        answer: '(a) Time, (b) Form, (c) Place, (d) Possession Utility.',
      },
      {
        problem: 'Explain "Marketing Myopia" under the Product Concept using a railway or typewriter firm example.',
        steps: [
          'Product-obsessed companies fall in love with perfecting their current physical product ("make fancier mechanical typewriter keys!") instead of understanding the customer’s deeper underlying need ("fast clean written communication").',
          'When computers/phones appeared, myopic typewriter giants collapsed cleanly because they defined themselves by the widget rather than the human need!',
        ],
        answer: 'Marketing Myopia ignores evolving customer needs by focusing blindly on existing product specs rather than changing demand.',
      },
    ],
    keyPoints: [
      'Marketing identifies and satisfies human needs profitably—far broader than loud Selling alone.',
      'Needs become culture-shaped Wants, which turn into Demand ONLY when backed by buying power (money).',
      'Marketing generates Form, Place, Time, and Possession utilities across supply chains.',
      'Five orientations evolved from Production/Product/Selling toward customer-led Marketing and Societal Marketing.',
      'Avoid Marketing Myopia by focusing perpetually on underlying customer needs rather than fixed product habits.',
    ],
    topicSummary:
      'True marketing aligns company resources around genuine customer needs and societal well-being, creating economic utility and enduring brand trust.',
    practiceQuestions: [
      { question: 'Differentiate sharply between Marketing and Selling.', answer: 'Selling pushes existing factory products onto buyers for quick volume, while Marketing researches customer needs first and aligns product, price, distribution, and promotion for repeat satisfaction.', explanation: 'Customer-first vs product-push.' },
      { question: 'Distinguish Wants from Demands in Marketing.', answer: 'Wants are desires for specific satisfiers shaped by culture/personality; Demands are wants backed directly by purchasing power (ability & willingness to pay).', explanation: 'Without money, wants remain wishes.' },
      { question: 'Define the Societal Marketing Concept and give one modern Nigerian corporate example.', answer: 'Delivering superior customer satisfaction in ways that protect consumer and environmental welfare; e.g., beverage firms investing in bottle recycling or zero-sugar reformulations.', explanation: 'Balances Profit + Customer + Society.' },
      { question: 'Name and explain the four economic Utilities created by marketing activities.', answer: 'Form (processing raw inputs), Place (transporting to buyers), Time (storing until needed), and Possession (smooth payment/ownership transfer).', explanation: 'Justifies legitimate marketing margins.' },
      { question: 'What flaw characterizes the old "Selling Concept" compared with the Marketing Concept?', answer: 'Risk of unsold waste and angry deceived customers because it tries to sell what the company made rather than making what customers genuinely want.', explanation: 'High short-term pressure hurts loyalty.' },
      { question: 'Give two non-physical items besides soap or food that organizations actively market.', answer: 'Services (banking, mobile telecom data), Places (tourism parks), Ideas (handwashing health campaigns), or Events.', explanation: 'Anything of value exchanged peacefully.' },
    ],
  },
  {
    id: 'sss-marketing-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'First Term',
    order: 2,
    title: 'Marketing Mix: The 4Ps & 7Ps',
    summary:
      'McCarthy’s controllable 4Ps (Product, Price, Place, Promotion), Booms & Bitner’s Services extension (People, Physical Evidence, Process = 7Ps), Lauterborn’s buyer-side 4Cs, and coordinating mix synergy against uncontrollable macro-environment forces.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Baking the tastiest meat pie in Abuja fails completely if priced at ₦8,000, sold exclusively inside an unmarked alley without signage, or served rudely by frowning staff! Managers steer customer success using controllable Marketing Mix levers—originally the classic 4Ps for physical goods, expanded cleanly into the 7Ps for service businesses like banks, clinics, hotels, and private schools!',
    definitions: [
      { term: 'Marketing Mix (The 4Ps)', meaning: 'Tactical toolkit of four controllable variables blended by marketers for a target market: PRODUCT (quality/features), PRICE (cost/discounts), PLACE (distribution/availability), and PROMOTION (ads/PR/sales).' },
      { term: 'Extended Service Mix (The 7Ps)', meaning: 'Adds THREE vital service variables onto the 4Ps because services are intangible: PEOPLE (trained polite staff), PROCESS (fast smooth queues/apps), and PHYSICAL EVIDENCE (neat uniform, spotless waiting lounge, sleek receipts!).' },
      { term: 'Marketing Environment (Micro vs Macro PESTEL)', meaning: 'UNCONTROLLABLE external forces framing every 4P decision—Micro (competitors, suppliers, publics) and Macro PESTEL (Political, Economic inflation/FX, Social, Tech, Ecological, Legal laws).' },
      { term: 'Buyer-Side 4Cs Translation', meaning: 'Translates seller 4Ps into customer shoes: Product -> Customer Solution; Price -> Cost to Buyer; Place -> Convenience; Promotion -> Two-Way Communication!' },
      { term: 'Service Intangibility & Perishability', meaning: 'Unlike canned Milo, services cannot be touched or stocked inside warehouses—empty hotel beds or airline seats tonight are lost forever!' },
    ],
    formulas: [
      { label: 'Goods vs Services Mix Formula', expression: 'Physical Goods Mix = 4Ps (Product + Price + Place + Promotion)\nServices Mix (Schools/Banks/Clinics) = 4Ps + 3 Extra Ps (People + Process + Physical Evidence) = 7Ps!', notes: 'Wait: NEVER advertise "Luxury 5-Star Hotel" (Promotion) paired with broken ACs (Physical Evidence) and rude receptionists (People)!' },
      { label: 'Internal Mix Synergy Law', expression: 'Luxury Quality Product  +  Premium Price  +  Exclusive Boutiques  +  Sleek Ads  = COHERENT MIX!', notes: 'Wait: selling an ultra-luxury watch inside dusty traffic hawking trays breaks brand trust instantly!' },
    ],
    sections: [
      {
        heading: 'Balancing the Classic 4Ps Across Nigerian Brands',
        paragraphs: [
          'Notice how powerhouse Nigerian brands tune EVERY P simultaneously: Indomie Instant Noodles engineered an ultra-fast savoury chicken Product tailored to local spice buds, priced tiny accessible 70g single-serve packs cleanly ("Price"), stocked literally every corner kiosk and bus-stop vendor nationwide ("Place" ubiquity!), and reinforced memorable "No be every noodle be Indomie" family warmth ("Promotion").',
          'Change even ONE misaligned variable and revenue collapses: cutting advertising slightly barely dents loyalty if goods stay stocked everywhere, yet letting kiosks run out of stock (Place failure) hands loyal customers straight to rival brands permanently!',
        ],
      },
      {
        heading: 'Why Service Businesses Need the Extended 7Ps (People, Process, Physical Evidence)',
        paragraphs: [
          'Parents paying term fees at a private school or patients picking a diagnostic hospital CANNOT test-drive the service beforehand like picking ripe tomatoes—they judge invisible quality using three Service Ps: PEOPLE (smiling, knowledgeable teachers, helpful security guards), PROCESS (smooth online portal receipts vs chaotic 3-hour queues!), and PHYSICAL EVIDENCE (spotless tiled floors, lab equipment, crisp brand signage, tidy student uniforms).',
          'Crucially, controllable 4Ps/7Ps operate inside UNCONTROLLABLE PESTEL waters: fuel price jumps, Naira FX volatility, NAFDAC rules, and viral WhatsApp reviews push smart marketers to re-balance prices, pack sizes ("sachetisation"), and digital workflows rapidly.',
        ],
      },
    ],
    typesList: [
      { name: 'The Core 4Ps (McCarthy)', description: 'Product (design, brand, pack), Price (list, credit, discounts), Place (channels, stock, coverage), Promotion (ads, PR, sales promo).', example: 'Changing pack weight from 500g to 200g pocket sachet is a Product+Price adjustment.' },
      { name: 'The Extra 3 Service Ps', description: 'People (staff & fellow customers), Process (service speed & booking ease), Physical Evidence (ambience, décor, receipts).', example: 'GTBank/Opay mobile speed wins mainly via seamless Process!' },
      { name: 'External PESTEL Forces', description: 'Political, Economic (inflation/FX), Socio-cultural, Technological, Environmental, Legal/NAFDAC.', example: 'Solar banks cut diesel costs in response to Economic+Environmental pressure.' },
    ],
    characteristics: [
      'The 4Ps/7Ps are CONTROLLABLE internal company levers; PESTEL external trends are UNCONTROLLABLE.',
      'All mix elements must harmonize consistently around the SAME target audience positioning.',
      'Promotion communicates value yet CANNOT rescue a terrible flawed Product long-term.',
      'Process and Physical Evidence act as visible proof of quality for intangible services.',
    ],
    advantages: [
      'Provides managers a concrete checklist to diagnose sluggish sales (Is it Price? Out-of-stock Place? Weak Promotion?).',
      'Adding the 3 Service Ps stops service owners (clinics, salons, schools) from neglecting queues and staff courtesy.',
      'Converting 4Ps into customer 4Cs keeps decisions empathetic rather than inward-looking.',
    ],
    disadvantages: [
      'Mistaking internal 4Ps as static causes brands to react too slowly to fast digital disruptions.',
      'Over-focusing on glossy Promotion while neglecting rude staff ("People") destroys repeat customer retention.',
      'Frequent discount wars ("Price") damage premium brand prestige quickly.',
    ],
    table: {
      title: 'The 7Ps Service Marketing Mix Blueprint (Private School / Bank)',
      headers: ['Mix Element', 'Key Decision Focus', 'Concrete Example (School / Fintech)'],
      rows: [
        ['1. Product', 'Core benefit, features, quality', 'WAEC-ready stem curriculum / instant zero-fail bank app'],
        ['2. Price', 'Fee schedule, instalments, waivers', 'Termly flexible bank-transfer fee plan / ₦10 transfer'],
        ['3. Place', 'Campuses, branches, agents, mobile access', 'Campus location + school bus routes / nationwide POS agents'],
        ['4. Promotion', 'Awareness, trust, open days, promos', 'Alumni billboards, WhatsApp word-of-mouth, Radio jingles'],
        ['5. People', 'Staff competence, empathy, courtesy', 'Well-trained cheerful teachers / responsive call-centre reps'],
        ['6. Process', 'Workflow speed & effortless service', '2-minute online admission form / 5-second bank alerts'],
        ['7. Physical Evidence', 'Tangible clues proving quality', 'Neat classrooms, science lab, smart uniform / crisp receipt PDF'],
      ],
    },
    diagram: {
      title: 'Controllable 7Ps Inside Uncontrollable Macro Environment',
      ascii:
        '     ~~~~~~~~~~ UNCONTROLLABLE PESTEL (Inflation, Laws, Tech, Culture) ~~~~~~~~~~\n' +
        '     ~   ┌─────────────────────────────────────────────────────────────────┐   ~\n' +
        '     ~   │   CONTROLLABLE MIX: [Product] [Price] [Place] [Promotion]       │   ~\n' +
        '     ~   │    (+ Services):    [People]  [Process] [Physical Evidence]     │   ~\n' +
        '     ~   │                          ▼  TARGET MARKET  ▲                    │   ~\n' +
        '     ~   └─────────────────────────────────────────────────────────────────┘   ~\n' +
        '     ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
      description: 'Managers steer the 7Ps harmoniously around target buyers while adapting agilely to uncontrollable macro forces.',
    },
    workedExamples: [
      {
        problem: 'A newly opened dental clinic in Ikeja buys gleaming imported chairs (great Product) and sets affordable cleaning fees (good Price), yet still loses repeat patients because receptionists frown on phones, forms get lost twice, and the waiting corridor smells stale. Diagnose which 3 Service Ps failed and prescribe fixes.',
        steps: [
          'People Failure: Frowning distracted receptionists ruin patient trust -> train front-desk staff in warm clinical hospitality.',
          'Process Failure: Lost paper forms cause chaotic long waits -> install digital appointment booking and clean folder tracking.',
          'Physical Evidence Failure: Stale corridor smell signals poor hygiene -> add crisp scenting, spotless waiting chairs, uniforms, and visible sterilization certificates!',
        ],
        answer: 'People (rude staff), Process (lost forms/slow waits), and Physical Evidence (stale waiting corridor) failed despite good Product/Price.',
      },
      {
        problem: 'Translate each classic seller "P" into Lauterborn’s customer-centric "C": Product, Price, Place, Promotion.',
        steps: [
          'Product -> Customer Solution (solves my real problem).',
          'Price -> Customer Cost (total naira + time + effort spent).',
          'Place -> Convenience (effortless proximity/online click).',
          'Promotion -> Communication (honest two-way dialogue & reviews).',
        ],
        answer: 'Customer Solution, Customer Cost, Convenience, Communication.',
      },
    ],
    keyPoints: [
      'The 4Ps (Product, Price, Place, Promotion) form McCarthy’s controllable mix for tangible products.',
      'Service firms require the extended 7Ps adding People, Process, and Physical Evidence.',
      'All mix elements must align harmoniously—premium luxury pricing clashes with cheap chaotic distribution.',
      'Internal 4P/7P levers adapt continuously to uncontrollable PESTEL economic, legal, social, and tech shifts.',
      'Lauterborn’s 4Cs translate each internal P cleanly into the customer’s perspective.',
    ],
    topicSummary:
      'Harmonizing the 4Ps of tangible marketing and the extended 7Ps of service delivery within shifting external realities drives consistent customer value.',
    practiceQuestions: [
      { question: 'List all four Ps of the traditional Marketing Mix and state one decision inside each.', answer: 'Product (features/packaging), Price (retail price/discounts), Place (retailers/transport), and Promotion (advertising/sales promo).', explanation: 'Coordinated together around one target market.' },
      { question: 'Identify the three extra "Ps" added for Service Marketing (the 7Ps) and briefly define each.', answer: 'People (service staff/attendants), Process (workflow steps, queue speed), and Physical Evidence (premises cleanliness, uniforms, branded receipts).', explanation: 'Essential where products are intangible.' },
      { question: 'Why is a broken Mix (e.g., great cheap Product with poor Place distribution) damaging to sales?', answer: 'If customers see appealing adverts yet visit five shops finding shelves completely empty, rival competitors win permanent trial switches.', explanation: 'Marketing mix stays only as strong as its weakest P.' },
      { question: 'Distinguish Controllable Marketing Mix factors from Uncontrollable Marketing Environment forces.', answer: 'Firms directly control their own 4Ps/7Ps (price, pack, staff training), whereas external PESTEL forces (inflation, Naira FX, new laws, weather) cannot be directly controlled—only adapted to.', explanation: 'Management adjusts Ps to fit changing environment.' },
      { question: 'Give two practical examples of Physical Evidence improving student trust at a private Nigerian secondary school.', answer: 'Clean well-painted classrooms, equipped science/CBT labs, neat school uniforms, or clear printed receipts/IDs.', explanation: 'Visible signals of invisible educational quality.' },
      { question: 'State the four Customer "Cs" matching Product, Price, Place, and Promotion.', answer: 'Customer Solution, Customer Cost, Convenience, and Communication.', explanation: 'Reframes strategy from buyer eyes.' },
    ],
  },
  {
    id: 'sss-marketing-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'First Term',
    order: 3,
    title: 'Market Segmentation & Targeting',
    summary:
      'STP Framework (Segmentation -> Targeting -> Positioning), Four Segmentation Bases (Geographic, Demographic, Psychographic, Behavioural), Targeting choices (Undifferentiated Mass, Differentiated, Concentrated Niche), and Positioning Maps.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Trying to please every single Nigerian citizen—urban bankers, rural cassava farmers, nursery toddlers, and retired pensioners—with ONE identical shoe, ONE price, and ONE billboard pleases nobody! Smart firms apply the STP engine: divide broad messy markets cleanly into distinct Segments, select profitable Targets you can serve best, and carve an unforgettable Position inside customers’ minds!',
    definitions: [
      { term: 'Market Segmentation', meaning: 'Dividing a large heterogeneous (diverse) market into smaller homogeneous sub-groups of buyers sharing similar needs, incomes, locations, or habits.' },
      { term: 'Four Segmentation Bases ("GDP-B")', meaning: 'GEOGRAPHIC (Lagos/North/rural), DEMOGRAPHIC (age, income, gender, education, religion), PSYCHOGRAPHIC (lifestyle, social class, eco-values), and BEHAVIOURAL (usage rate, loyalty, price sensitivity, occasion!).' },
      { term: 'Market Targeting', meaning: 'Evaluating segmented groups and choosing which ONE or MORE specific segments to serve actively via tailored 4Ps.' },
      { term: 'Market Positioning & Perceptual Map', meaning: 'Positioning creates a sharp, distinct desirable place inside target consumers’ minds relative to rivals ("Volvo = Safety", "Indomie = Fast Kids’ Favourite", "Innoson = Proudly Nigerian Toughness").' },
      { term: 'Niche (Concentrated) Marketing', meaning: 'Focusing 100% of tailored expertise onto ONE tightly defined small segment ignored by giant mass brands (e.g., sugar-free diabetic local snacks or left-handed surgical scissors).' },
    ],
    formulas: [
      { label: 'STP Strategic Pipeline', expression: 'S: Segment Market (Divide)  ──▶  T: Target Best Group(s) (Select)  ──▶  P: Position Brand (Stand Out!)', notes: 'Always execute STP BEFORE spending millions on logos or billboards!' },
      { label: 'Criteria for Viable Market Segments ("MASDA")', expression: 'Measurable  •  Accessible  •  Substantial (Big enough profit!)  •  Differentiable  •  Actionable', notes: 'A segment of left-handed millionaires aged 99 may exist yet isn’t Substantial enough for a factory!' },
    ],
    sections: [
      {
        heading: 'Four Proven Bases to Slice Any Market Cleanly',
        paragraphs: [
          'Geographic Segmentation adjusts mixes cleanly to Nigerian climate and culture—marketing extra thick body creams during dry Northern Harmattan months or cold-drinks heavily in humid cities. Demographic Segmentation slices age, family size, and income (Peak Milk sells large family tins for affluent kitchens alongside ₦150 single-use sachets for daily student budgets!).',
          'Psychographic Segmentation divides deeper lifestyles and personalities ("eco-conscious gym runners" vs "status-seeking luxury shoppers"), while Behavioural Segmentation spots golden buyer habits: heavy everyday loyal buyers ("80/20 Pareto rule—20% heavy users drive ~80% revenue!"), occasion buyers (Sallah rams, Valentine cards), and benefit seekers ("cavity prevention" vs "extra mint breath" toothpaste!).',
        ],
      },
      {
        heading: 'Targeting Strategies & Sharp Mental Positioning',
        paragraphs: [
          'Once segments are clear, pick one of three Targeting paths: Mass Undifferentiated (selling plain table salt identically to everyone—risky whenever rivals specialize), Differentiated Multi-Segment (Toyota selling budget Corolla sedans alongside luxury Land Cruisers under tailored ads), or Concentrated Niche (a lean Lagos startup crafting premium vegan hair oils exclusively for natural curls, beating giants via laser focus!).',
          'Positioning cements why buyers pick YOU without checking price tags twice: map Price vs Quality or Speed vs Luxury on a 2D Perceptual Map, hunt open white space, and back one crisp Unique Selling Proposition (USP) ruthlessly across packaging, pricing, and staff service.',
        ],
      },
    ],
    typesList: [
      { name: 'Four Segmentation Variables', description: 'Geographic (region/urban-rural), Demographic (age/income/family), Psychographic (values/lifestyle), Behavioural (benefits/loyalty/occasions).', example: 'Halal-certified foods mix Cultural/Demographic targeting cleanly.' },
      { name: 'Targeting Coverage Modes', description: 'Undifferentiated Mass, Differentiated Multi-Segment, Concentrated Niche, Micromarketing (hyper-local/personalized).', example: 'Small startups thrive best starting Concentrated Niche before expanding!' },
      { name: 'Positioning Bases (USP)', description: 'Attribute ("Fastest 5-min data transfer"), Price/Value ("Everyday Lowest Price"), Prestige/Luxury, Local Pride.', example: 'Avoid claiming "Best Quality at Cheapest Price"—buyers find contradictory extremes unbelievable!' },
    ],
    characteristics: [
      'A Market Segment shows high internal similarity (buyers react alike) alongside clear external differences between segments.',
      'Good segments must be Measurable, Accessible, Substantial, Differentiable, and Actionable.',
      'Mass Undifferentiated campaigns slash cost yet get outgunned easily by tailored Differentiated rivals.',
      'Positioning lives inside the BUYER’S mind—created by consistent delivery, not slogans alone.',
    ],
    advantages: [
      'Focuses scarce advertising budgets onto receptive buyers rather than shouting blindly to non-buyers.',
      'Enables precise product-price fits like small Naira sachets widening national market inclusion.',
      'Protects small startups through defensible Niche dominance giants ignore.',
    ],
    disadvantages: [
      'Serving 5 differentiated brand lines multiplies packaging molds, inventory SKUs, and factory setups.',
      'Relying totally on ONE narrow Niche risks collapse if tastes shift or new taxes hit that group.',
      'Clumsy stereotyping along demographics alienates proud individualistic modern youths.',
    ],
    table: {
      title: 'Four Segmentation Bases Applied to Nigerian Footwear',
      headers: ['Segmentation Base', 'Key Variables', 'Concrete Footwear Product Example'],
      rows: [
        ['Geographic', 'Climate, urban vs rural, rain belt', 'Heavy waterproof mud boots for Niger-Delta rainy farming belts'],
        ['Demographic', 'Age, gender, monthly income', 'Durable budget leather school sandals vs toddler Velcro shoes'],
        ['Psychographic', 'Fitness, fashion status, eco-values', 'Minimalist recycled-rubber sneakers for trendy eco youths'],
        ['Behavioural', 'Occasion, benefit sought, usage', 'Cushioned long-distance marathon shoes for daily runners'],
      ],
    },
    diagram: {
      title: 'Market Targeting & 2D Perceptual Positioning Map',
      ascii:
        'TARGETING:  Mass (One Mix -> All)  │  Differentiated (Mix A->Seg A, Mix B->Seg B)  │  Niche (One Focus)\n' +
        '\n' +
        'POSITIONING MAP:            HIGH LUXURY / PRESTIGE\n' +
        '                                     │     ★ Luxury Italian Leather\n' +
        '               LOW PRICE ────────────┼──────────── HIGH PRICE\n' +
        '                 ★ Rugged School     │\n' +
        '                   Sandals Gap!      │     LOW LUXURY',
      description: 'Perceptual maps reveal overcrowded price-quality zones versus profitable white-space positioning opportunities.',
    },
    workedExamples: [
      {
        problem: 'A small Nigerian beverage startup plans to launch roasted date-sweetened tiger-nut drinks without refined sugar. Walk them cleanly through S (Segmentation), T (Targeting), and P (Positioning).',
        steps: [
          'Segmentation: Slice beverage drinkers demographically (income/age), geographically (urban fitness hubs in Lagos/Abuja), psychographically (health-conscious gym & wellness lovers), and behaviourally (zero-sugar daily breakfast buyers).',
          'Targeting: Choose Concentrated Niche Targeting—focus 100% of tight capital on urban middle-class fitness lovers and diabetic-conscious professionals rather than fighting Coca-Cola nationwide everywhere!',
          'Positioning: Craft crisp USP—"100% Pure Sun-Sweetened Nigerian Energy, Zero Refined Sugar"—in sleek glass bottles near gyms, organic grocers, and offices.',
        ],
        answer: 'Segment via urban health/behaviour traits -> Target fitness/zero-sugar niche -> Position as natural zero-refined-sugar local wellness fuel.',
      },
      {
        problem: 'Explain why a brand selling "Ultra-Luxury Swiss Diamond Watches" using Differentiated vs Undifferentiated Mass flyers at bus parks fails immediately.',
        steps: [
          'Violates Target Accessibility & Positioning Coherence: Mass bus-park flyers waste printing budgets on commuters outside that tiny high-income niche AND signal cheap mass-market clutter—ruining the luxury status value wealthy collectors pay for!',
        ],
        answer: 'Mass promotion wastes money on wrong income targets and destroys exclusive luxury positioning.',
      },
    ],
    keyPoints: [
      'STP guides smart launches: Segment diverse buyers -> Target viable groups -> Position uniquely in buyers’ minds.',
      'Four core segmentation bases are Geographic, Demographic, Psychographic, and Behavioural.',
      'Attractive segments must be Measurable, Accessible, Substantial, Differentiable, and Actionable.',
      'Choose Undifferentiated Mass, Differentiated Multi-Segment, or Concentrated Niche coverage matching resources.',
      'A clear Positioning / USP creates distinct perceived value buyers willingly pay for above unbranded rivals.',
    ],
    topicSummary:
      'Disciplined Segmentation, Targeting, and Positioning focus scarce marketing budgets onto receptive customer groups with compelling differentiated value.',
    practiceQuestions: [
      { question: 'Explain the three steps of the STP marketing strategy in proper order.', answer: 'Segmentation (dividing heterogeneous buyers into distinct uniform sub-groups), Targeting (evaluating and picking which sub-group(s) to serve), and Positioning (establishing a clear competitive image in target minds).', explanation: 'Foundational blueprint before setting 4Ps.' },
      { question: 'Name and illustrate all four major bases of Consumer Market Segmentation.', answer: 'Geographic (region/weather), Demographic (age/income/gender), Psychographic (lifestyle/values), and Behavioural (occasion/loyalty/benefit sought).', explanation: 'Combining demographic + behavioural sharpens accuracy.' },
      { question: 'Differentiate Concentrated (Niche) Targeting from Differentiated Multi-Segment Targeting.', answer: 'Niche concentrates all resources onto one specific small sub-market; Differentiated designs distinct products/ads simultaneously for several major segments.', explanation: 'Startups prefer Niche; giants run Differentiated portfolios.' },
      { question: 'State any four criteria a Market Segment must pass to be worth targeting profitably.', answer: 'Measurable, Accessible, Substantial (large/rich enough), Differentiable, and Actionable.', explanation: 'Prevents chasing unreachable micro-groups.' },
      { question: 'Classify these customer splits by base: (a) Cold harmattan skin balm sold in Kano vs rainy umbrellas in Calabar; (b) Heavy daily coffee drinkers vs occasional tea drinkers.', answer: '(a) Geographic Segmentation; (b) Behavioural Segmentation (usage rate).', explanation: 'Location vs actual purchase behaviour.' },
      { question: 'What is a Brand’s Unique Selling Proposition (USP) within Positioning?', answer: 'The sharp single standout benefit that sets a brand positively apart from competitors inside target customers’ minds.', explanation: 'Must be backed consistently by real quality.' },
    ],
  },
  {
    id: 'sss-marketing-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'First Term',
    order: 4,
    title: 'Consumer vs Organisational Buying',
    summary:
      'Consumer (B2C) vs Organisational/Business (B2B) buyers, five-stage Consumer Buying Decision Process, Buying Roles & Cognitive Dissonance, four purchase complexity modes (Routine, Limited, Extensive, Impulse), and B2B Derived Demand & Buying Centres.',
    readMinutes: 16,
    notes: [],
    introduction:
      'A mother grabbing a ₦300 bread loaf in 15 seconds behaves completely differently from a hospital board spending six months inspecting MRI machine tenders worth ₦180 million! Understanding how everyday Consumer households (B2C) and corporate/government Organisational Buyers (B2B) recognize needs, gather specs, navigate Buying Centres, and resolve post-purchase doubts explains why ads vary wildly from billboards to formal technical bids.',
    definitions: [
      { term: 'Consumer Market (B2C) vs Organisational Market (B2B)', meaning: 'Consumer buyers purchase items for personal/household enjoyment; Organisational buyers (factories, schools, government ministries) buy raw inputs, machinery, or resale stock to run operations or earn profits!' },
      { term: 'Five-Stage Consumer Decision Process', meaning: '1. Problem Recognition -> 2. Information Search -> 3. Evaluation of Alternatives -> 4. Purchase Decision -> 5. Post-Purchase Behaviour!' },
      { term: 'Cognitive Dissonance (Buyer’s Remorse)', meaning: 'Anxious post-purchase doubt after expensive purchases ("Did I overpay for this laptop?")—smart brands calm it immediately with warm welcome messages, warranties, and hassle-free returns!' },
      { term: 'Derived Demand (B2B Characteristic)', meaning: 'Business demand for industrial flour, bottle preforms, or school chalk stems INDIRECTLY from final consumer demand for bread, bottled water, and classroom tuition!' },
      { term: 'Organisational Buying Centre (DMU)', meaning: 'Cross-functional team shaping corporate purchases: Initiator, User, Technical Influencer, Gatekeeper (secretary filtering calls), Decider, and Formal Buyer/Bursar.' },
    ],
    formulas: [
      { label: 'B2B Demand Sensitivity Rule', expression: 'Consumer Bread Sales Drop  ──▶  Bakery Stops Buying Commercial Flour Bags!  [DERIVED DEMAND]', notes: 'Lowering industrial sugar prices barely boosts candy-factory orders unless households actually eat more sweets!' },
      { label: 'Purchase Involvement Effort Scale', expression: 'Routine Habit (Salt, Sachet Water)  <  Limited Search (Shoes)  <  Extensive High-Risk (Land, Car, Uni)', notes: 'High price + high social risk stretch search and Evaluation dramatically!' },
    ],
    sections: [
      {
        heading: 'Inside the Consumer Mind: Five Stages & Four Factors',
        paragraphs: [
          'Every thoughtful B2C purchase climbs five stages: Problem Recognition (your phone battery swells unexpectedly -> sudden felt gap!), Information Search (asking friends, scrolling reviews, comparing specs), Evaluation of Alternatives (weighing battery mAh, warranty, and Naira price), Purchase Decision (buying cleanly via trusted shop/online), and Post-Purchase Behaviour (delighted 5-star referrals OR angry Cognitive Dissonance if a clerk disappears after collecting cash!).',
          'Psychological forces (Motivation via Maslow’s needs, Perception, Attitudes), Social forces (family members, WhatsApp peer groups, respected influencers), Cultural norms (halal, festive attire), and Personal age/income shape every stage—while low-stakes habits like salt or pure water skip straight past Search in seconds ("Routine Response").',
        ],
      },
      {
        heading: 'How Corporate & Government Organisational Buying Works (B2B)',
        paragraphs: [
          'Unlike emotional supermarket shoppers, B2B buyers purchase vastly larger bulk volumes concentrated among fewer technical buyers, demand exact ISO/NAFDAC specifications, buy often directly from manufacturers, and negotiate strict credit terms/service contracts via multi-person Buying Centres!',
          'Note three distinct B2B situations: Straight Rebuy (auto-reordering regular A4 paper monthly), Modified Rebuy (updating school bus fleet vendors for better fuel efficiency), and New Task (a college procuring solar microgrids for the first time—demanding heavy technical proposals and site inspections!).',
        ],
      },
    ],
    typesList: [
      { name: 'Consumer Buying Behaviours', description: 'Routine/Habitual (toothpaste), Limited Problem Solving (microwave), Extensive Problem Solving (house/car), Impulse Buying (checkout chocolate!).', example: 'Supermarkets place gums and mints right at cashier counters to spark Impulse buys!' },
      { name: 'Consumer Buying Roles', description: 'Initiator ("Daddy our TV broke"), Influencer (tech cousin), Decider (Mother/Father), Buyer (who pays cash), User (whole family).', example: 'Kids often act as loud Users & Initiators even when parents pay!' },
      { name: 'B2B Buy Classes', description: 'Straight Rebuy (automatic reorder), Modified Rebuy (re-negotiate specs/price), New Task (first-time complex purchase).', example: 'New Task requires marketers to educate engineers months before contract tender opens.' },
    ],
    characteristics: [
      'B2B markets exhibit Derived Demand, Inelastic short-run price response, and Professional technical specifications.',
      'High-involvement purchases (cars, laptops, land) trigger intense search AND post-purchase Cognitive Dissonance.',
      'Opinion leaders and family influencers strongly sway personal electronics and fashion choices.',
      'Good marketers solve post-purchase dissonance cleanly through solid warranties and responsive customer care.',
    ],
    advantages: [
      'Mapping the 5 consumer stages shows marketers exactly WHERE prospects drop out (e.g., unclear pricing blocking checkout!).',
      'Identifying B2B Buying Centre gatekeepers and technical influencers prevents wasting pitches on powerless contacts.',
      'Understanding Impulse placement lifts supermarket add-on revenue quietly at cash registers.',
    ],
    disadvantages: [
      'B2B sales cycles stretch across exhausting months of tenders, committees, and bureaucratic delays.',
      'One ignored angry post-purchase buyer spreads viral negative screenshots across thousands of peers in minutes.',
      'Over-relying on narrow psychological assumptions ignores sudden economic income shocks.',
    ],
    table: {
      title: 'Consumer (B2C) vs Organisational (B2B) Markets Comparison',
      headers: ['Dimension', 'Consumer Buying (B2C)', 'Organisational Buying (B2B)'],
      rows: [
        ['Number & Size of Buyers', 'Millions of small-ticket households', 'Fewer buyers placing huge bulk contracts'],
        ['Demand Nature', 'Direct personal consumption demand', 'Derived Demand (tracks downstream consumer sales!)'],
        ['Decision Basis', 'Emotional, social status, habit & price', 'Technical specs, ROI, credit terms & tenders'],
        ['Decision Makers', 'Individual or family household', 'Formal multi-department Buying Centre'],
        ['Distribution Chain', 'Retailers & supermarkets common', 'Mostly direct producer-to-organisation delivery'],
      ],
    },
    diagram: {
      title: 'The Five-Stage Consumer Decision Funnel',
      ascii:
        '[1. Problem Recognition] ─▶ [2. Info Search] ─▶ [3. Evaluate Rivals] ─▶ [4. Purchase]\n' +
        '                                                                                │\n' +
        '                                         [5. Post-Purchase: Delight OR Dissonance!]',
      description: 'After-sales warranties and warm onboarding turn stage-5 anxiety into repeat brand advocacy.',
    },
    workedExamples: [
      {
        problem: 'When a private school decides for the first time to replace loud diesel generators with a ₦25 million Solar Microgrid, classify: (a) the B2B Buy Class, and (b) assign Buying Centre roles to the Science HOD who sparks the idea, the Receptionist scheduling vendors, the Electrical Consultant testing panels, the Board Chairman approving spend, and the Bursar signing LPO.',
        steps: [
          '(a) B2B Buy Class: NEW TASK (brand-new complex high-risk capital purchase never procured before!).',
          '(b) Buying Centre Roles: Science HOD = Initiator; Receptionist = Gatekeeper; Electrical Consultant = Technical Influencer; Board Chairman = Decider; Bursar = Buyer!',
        ],
        answer: 'New Task; Initiator (Science HOD), Gatekeeper (Receptionist), Influencer (Consultant), Decider (Chairman), Buyer (Bursar).',
      },
      {
        problem: 'Define Cognitive Dissonance and prescribe two practical marketing steps an appliance store in Lagos can take after selling a ₦450,000 inverter.',
        steps: [
          'Cognitive Dissonance: Post-purchase regret/doubt ("Did I waste money or pick a fragile brand?") right after a heavy spend.',
          'Fixes: (1) Hand over a stamped 24-month warranty card + hotline card at checkout; (2) Send a warm Day-2 setup check message confirming clean battery charging and thanking their choice!',
        ],
        answer: 'Post-purchase doubt cured via clear 24-month written warranties and Day-2 onboarding care.',
      },
    ],
    keyPoints: [
      'Consumer (B2C) buys serve household enjoyment; Organisational (B2B) buys power factories, schools, and resale.',
      'Consumers move through Problem Recognition -> Information Search -> Alternative Evaluation -> Purchase -> Post-Purchase Behaviour.',
      'Resolve high-ticket Cognitive Dissonance rapidly with guarantees, installation care, and responsive support.',
      'B2B purchases show Derived Demand, bulk specs, and multi-role Buying Centres (Initiator, Gatekeeper, Influencer, Decider, Buyer).',
      'Classify purchase complexity across Routine, Limited, Extensive, and Impulse modes.',
    ],
    topicSummary:
      'Mapping five-stage consumer psychology against technical multi-role B2B Buying Centres aligns sales pitches, store layouts, and after-sales reassurance with real buyer behaviour.',
    practiceQuestions: [
      { question: 'List all five stages of the Consumer Buying Decision Process in order.', answer: 'Problem Recognition -> Information Search -> Evaluation of Alternatives -> Purchase Decision -> Post-Purchase Behaviour.', explanation: 'Routine buys compress stages 2 and 3 rapidly.' },
      { question: 'Explain what Economists and Marketers mean by "Derived Demand" in B2B markets.', answer: 'Demand for industrial machines, parts, or raw inputs exists strictly because end consumers demand the finished products those inputs make.', explanation: 'E.g., demand for automotive tyres derives from consumer demand for cars.' },
      { question: 'Give four concrete differences between Consumer (B2C) buying and Organisational (B2B) buying.', answer: 'B2B involves fewer buyers yet huge bulk volumes, technical specifications/tenders, longer formal Buying Centre approvals, and derived demand (plus direct delivery).', explanation: 'B2C swings faster on emotion and social influence.' },
      { question: 'What is Cognitive Dissonance, and when does it strike strongest?', answer: 'Post-purchase anxiety wondering if you made a poor choice; strikes strongest after costly, complex, hard-to-reverse purchases like cars, land, or laptops.', explanation: 'Warranties and polite after-sales reassurance reduce it.' },
      { question: 'Define the role of a "Gatekeeper" inside an Organisational Buying Centre.', answer: 'Controls flow of information and supplier access to deciders (e.g., an executive secretary or procurement officer screening vendor calls and proposals).', explanation: 'Must be respected professionally in B2B sales.' },
      { question: 'Contrast a Straight Rebuy with a New Task B2B purchase.', answer: 'Straight Rebuy routinely reorders standard stationery/fuel from an approved vendor without re-bidding; New Task researches and tests unfamiliar high-risk systems for the very first time.', explanation: 'New Task carries longest sales timeline.' },
    ],
  },
  {
    id: 'sss-marketing-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'First Term',
    order: 5,
    title: 'Marketing Research & Surveys',
    summary:
      'Marketing Information System (MIS), five-step Marketing Research Process, Exploratory vs Descriptive vs Causal research, Qualitative (Focus Groups/Interviews) vs Quantitative Surveys, Sampling methods (Probability vs Non-Probability), and unbiased questionnaire design.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Launching a new ₦200 million yoghurt flavour simply because "the managing director’s family loved it" is corporate gambling! Marketing Research replaces expensive CEO hunches with objective buyer evidence—running crisp questionnaires, neutral supermarket taste tests, focus groups, and unbiased Probability samples BEFORE risking factory capital.',
    definitions: [
      { term: 'Marketing Research', meaning: 'Systematic objective design, collection, analysis, and reporting of data tied to a specific marketing problem or opportunity facing a firm.' },
      { term: 'Exploratory, Descriptive & Causal Research', meaning: 'EXPLORATORY uncovers fuzzy hidden problems ("Why did Enugu sales dip?"); DESCRIPTIVE measures market facts ("What % of youth buy weekly?"); CAUSAL runs controlled A/B tests proving cause-and-effect ("Did cutting price 10% raise volume 25%?").' },
      { term: 'Focus Group Discussion (FGD)', meaning: 'Moderated 90-minute qualitative roundtable of 6–10 target customers reacting openly to new packs, flavours, or adverts to uncover WHY behind numbers!' },
      { term: 'Probability vs Non-Probability Sampling', meaning: 'PROBABILITY gives every target person a known fair chance of selection (Simple Random, Stratified—statistically accurate!); NON-PROBABILITY picks convenient nearby people (Convenience, Quota—fast yet prone to bias!).' },
      { term: 'Leading / Biased Question Flaw', meaning: 'Questionnaire blunder nudging answers unfairly ("Don’t you agree our delicious bread beats stale rivals?")—destroying survey honesty!' },
    ],
    formulas: [
      { label: 'Five-Step Marketing Research Process', expression: '1. Define Problem & Objective ─▶ 2. Design Plan (Primary/Secondary, Sample) ─▶\n3. Collect Field Data ─▶ 4. Analyze & Clean Data ─▶ 5. Present Actionable Findings!', notes: 'Wait: defining the WRONG problem in Step 1 guarantees useless findings even with huge budgets!' },
      { label: 'Qualitative ("Why") vs Quantitative ("How Many") Pair', expression: 'Focus Groups / Interviews = Deep Qualitative WHY  +  Structured Questionnaires = Measurable Quantitative HOW MUCH!', notes: 'Strong brands run Qualitative FGDs first to design sharp Quantitative survey options!' },
    ],
    sections: [
      {
        heading: 'Designing Unbiased Questionnaires & Clean Field Samples',
        paragraphs: [
          'Good surveys respect respondents’ time and intelligence: keep questionnaires short (<5 minutes), open with easy warm-up questions while burying sensitive income bands discreetly near the end, avoid technical jargon, eliminate double-barrelled confusion ("Are our buses clean AND punctual?"—split into two separate ratings!), and give balanced exhaustive choices ("Daily / Weekly / Monthly / Never").',
          'Because interviewing 20 million Lagosians is impossible, researchers pull representative Samples: Simple Random draws names strictly by lottery; Stratified Random slices regions or age bands proportionally so minority voices never vanish; whereas grabbing ONLY shoppers inside one Victoria Island mall (Convenience Sampling) catastrophically distorts national affordability findings!',
        ],
      },
      {
        heading: 'Qualitative Insights, Observation & Real-World Field Testing',
        paragraphs: [
          'People often give polite fake answers on paper ("Yes, I only eat organic salads!") yet buy fried puffs when watched—hence Observation Research (counting actual shelf grabs, checkout dwell times, or website click heatmaps) uncovers silent truth!',
          'Before committing millions nationwide, Experimental Test Marketing launches the new snack or price change cleanly in ONE representative test city (e.g., Ibadan or Port Harcourt) for 8 weeks—catching soggy packaging or weak slogans cheaply before national rollout.',
        ],
      },
    ],
    typesList: [
      { name: 'Primary Research Methods', description: 'Surveys/Questionnaires (online/face-to-face), Focus Groups, Depth Interviews, Field Observation, Test-Market Experiments.', example: 'Blind taste tests hide brand labels so buyers judge pure flavour honestly!' },
      { name: 'Probability Sampling Modes', description: 'Simple Random (lottery), Systematic (every 10th visitor), Stratified (proportional subgroups), Cluster (random schools/streets).', example: 'Stratified guarantees rural and urban wards stay accurately balanced.' },
      { name: 'Survey Distribution Channels', description: 'WhatsApp/Google Forms (cheap & quick), Mall/Market Intercept, Phone CATI, In-Home CAPI tablets.', example: 'Tablet CAPI forces GPS & timestamp verification so lazy enumerators cannot fake forms under trees!' },
    ],
    characteristics: [
      'A well-defined research objective clearly fixes WHAT decision the research will inform before writing questions.',
      'Check cheap Secondary records (NBS census, internal sales logs) BEFORE paying for expensive Primary fieldwork.',
      'Questionnaire wording must remain neutral, clear, single-focused, and free of leading pressure.',
      'GPS-stamped tablets and random call-backs stop dishonest enumerators from fabricating fake questionnaires.',
    ],
    advantages: [
      'Slashes catastrophic product-flop risks via small cheap Test Markets and Focus Groups.',
      'Reveals exact competitor blind spots and unmet customer gripes.',
      'Tracks shifting price elasticity cleanly during inflationary seasons.',
    ],
    disadvantages: [
      'Full nationwide probability surveys cost substantial time and transport budgets.',
      'Slow 6-month research reports turn stale before launch in fast-moving viral markets.',
      'Poor question phrasing or biased convenience samples lock management into false confidence.',
    ],
    table: {
      title: 'Qualitative vs Quantitative Marketing Research Comparison',
      headers: ['Feature', 'Qualitative Research', 'Quantitative Research'],
      rows: [
        ['Core Question', 'WHY & HOW do buyers feel/react?', 'HOW MANY, HOW MUCH, WHAT %?'],
        ['Typical Tools', 'Focus groups, depth interviews, observation', 'Structured closed surveys, POS scanner stats'],
        ['Sample Size', 'Small (e.g., 8–30 targeted people)', 'Large & statistically representative (300–2,000+)'],
        ['Data Analysis', 'Themes, quotes, emotional triggers', 'Percentages, averages, cross-tabs, regressions'],
        ['Ideal Timing', 'Early exploratory brainstorming', 'Final go/no-go forecasts before launch'],
      ],
    },
    diagram: {
      title: 'Five-Step Marketing Research Workflow',
      ascii:
        '[1. Define Problem] ─▶ [2. Design Plan & Sample] ─▶ [3. Field Collection & QA]\n' +
        '                                                              │\n' +
        '          [5. Present Actionable Decisions] ◀── [4. Clean & Analyze Data]',
      description: 'Tight quality audits during Field Collection stop fake or biased data before statistical analysis.',
    },
    workedExamples: [
      {
        problem: 'Spot the exact design flaw inside these three terrible survey questions and rewrite each cleanly: (1) "Do you agree our amazing new juice tastes fresh and affordable?", (2) "What is your exact monthly income in Naira?" placed as Question #1, and (3) Asking ONLY university hostels about pension insurance.',
        steps: [
          '1. Leading + Double-Barrelled Flaw ("amazing", asks taste AND price together!) -> Rewrite neutrally as two single 1–5 rating scales: "Rate the juice’s taste (1–5)" and "Rate value for money (1–5)".',
          '2. Sensitive Opener Flaw -> Asking personal income immediately makes strangers hang up! Move income near the END using polite broad bracket ranges.',
          '3. Sampling Frame Bias -> Under-25 hostel students don’t represent 45–65 working pension buyers -> Use Stratified Sampling across civil service offices, traders, and households!',
        ],
        answer: 'Split double-barrelled/leading bias, move sensitive bracketed income to end, and fix unrepresentative hostel sample.',
      },
      {
        problem: 'Differentiate Exploratory, Descriptive, and Causal research using one e-commerce checkout example.',
        steps: [
          'Exploratory: Interview 12 shoppers to uncover WHY cart abandonment suddenly spiked last month.',
          'Descriptive: Survey 500 users measuring exact % abandoning at the delivery-fee screen.',
          'Causal: Split live website visitors 50/50 (A/B test): show Group A ₦1,500 fee vs Group B "Free Delivery above ₦15k" to prove statistically which lifts completed orders!',
        ],
        answer: 'Exploratory probes why; Descriptive measures how much/what %; Causal proves cause via controlled A/B tests.',
      },
    ],
    keyPoints: [
      'Marketing Research gathers objective evidence cleanly before committing heavy factory or campaign cash.',
      'Follow the 5 steps sequentially: Problem -> Research Design -> Data Collection -> Analysis -> Findings.',
      'Pair Exploratory Qualitative insights (Focus Groups) with statistically representative Quantitative Surveys.',
      'Use Probability Sampling (Stratified/Random) when generalizing accurately to whole populations.',
      'Write short, neutral, single-issue survey questions free of leading adjectives and double-barrelled confusion.',
    ],
    topicSummary:
      'Disciplined research design, unbiased sampling, clean questionnaires, and small-city test markets replace risky corporate guessing with customer-proven insight.',
    practiceQuestions: [
      { question: 'List the five sequential steps of the Marketing Research Process.', answer: '1. Define problem & objectives; 2. Develop research plan/design; 3. Collect field data; 4. Analyze & interpret findings; 5. Present actionable report.', explanation: 'Step 1 governs every choice downward.' },
      { question: 'Distinguish between Qualitative Focus Groups and Quantitative Surveys.', answer: 'Focus Groups gather rich emotional/descriptive motivations from small 6–10 person discussions; Quantitative Surveys measure exact numerical % patterns across large representative samples.', explanation: 'Often paired together sequentially.' },
      { question: 'Give two major flaws of this survey item: "Why is Brand X far better and cheaper than noisy rivals?"', answer: 'It is strongly leading/biased ("far better and cheaper") and double-barrelled (fuses quality and price assumptions into one forced premise).', explanation: 'Use neutral single-topic scales instead.' },
      { question: 'Contrast Probability Sampling with Non-Probability (Convenience) Sampling.', answer: 'Probability gives every population member a known non-zero selection chance permitting accurate statistics; Convenience grabs easy nearby passers-by risking heavy bias.', explanation: 'Street-corner surveys miss homebound buyers.' },
      { question: 'What is "Test Marketing", and why do consumer giants test snacks inside one city first?', answer: 'Releasing a new product cleanly inside one representative city before nationwide launch to confirm repeat sales and catch packaging/pricing flaws cheaply.', explanation: 'Prevents multi-million Naira national flops.' },
      { question: 'Why should marketers inspect Secondary internal sales & NBS records before launching Primary field surveys?', answer: 'Existing internal/public records often answer half the question almost free in hours before paying thousands of naira for enumerators.', explanation: 'Saves time and research cash.' },
    ],
  },
  {
    id: 'sss-marketing-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'First Term',
    order: 6,
    title: 'Products & Product Life Cycle',
    summary:
      'Three Product Levels (Core Benefit, Actual Product, Augmented Warranty/Delivery), Consumer Goods classification (Convenience, Shopping, Speciality, Unsought), New Product Development (NPD) funnel, and the 4-Stage Product Life Cycle (Intro -> Growth -> Maturity -> Decline).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Why did Nokia keypad phones go from ruling every Nigerian pocket in 2006 to museum drawers while smartphones exploded—and how does Coca-Cola avoid declining past a century? Every product passes through an invisible birth-to-retirement rhythm called the Product Life Cycle (PLC), demanding sharply different pricing, ad, and innovation moves at every stage!',
    definitions: [
      { term: 'Three Levels of a Product', meaning: '1. CORE BENEFIT (the real problem solved—e.g., mobile communication/entertainment); 2. ACTUAL PRODUCT (features, design, brand, packaging); 3. AUGMENTED PRODUCT (1-year warranty, free charger, friendly home repair, credit plan!).' },
      { term: 'Convenience vs Shopping vs Speciality Goods', meaning: 'CONVENIENCE bought effortlessly everywhere daily (matchsticks, bread, airtime); SHOPPING compared thoughtfully across quality/price (fridges, laptops, Aso-ebi); SPECIALITY buyers travel miles insisting on ONE specific prestige brand (Apple/Rolex/dream university!).' },
      { term: 'Unsought Goods', meaning: 'Products consumers rarely think about or actively dread buying until urgent education or crisis hits (life insurance, fire extinguishers, funeral plots—requiring assertive personal selling!).' },
      { term: 'Product Life Cycle (PLC)', meaning: 'Classic bell-shaped sales & profit trajectory across four stages: Introduction -> Growth -> Maturity -> Decline!' },
      { term: 'Product Line vs Product Mix', meaning: 'PRODUCT LINE = closely related group (all Peak Milk packs); PRODUCT MIX = total Width, Length, and Depth of EVERY product line sold by a firm.' },
    ],
    formulas: [
      { label: 'Product Life Cycle Stage Sequence & Profit Peak', expression: '1. Introduction (High Cost, Negative/Low Profit) ─▶ 2. Growth (Sales Boom, Profit Peaks!)\n  ─▶ 3. Maturity (Sales Peak, Fierce Price Rivals!) ─▶ 4. Decline (Milk Cash or Phase Out / Innovate!)', notes: 'Wait: PROFIT usually peaks during late GROWTH before Maturity price wars squeeze margins!' },
      { label: 'Eight-Step New Product Development Funnel', expression: 'Idea Gen ─▶ Screening ─▶ Concept Test ─▶ Marketing Strategy ─▶ Business Analysis ─▶ Prototype ─▶ Test Market ─▶ Launch!', notes: 'Kills weak unprofitable ideas early on paper BEFORE building factory dies!' },
    ],
    sections: [
      {
        heading: 'Three Product Levels & Consumer Goods Classification',
        paragraphs: [
          'As Charles Revson famously quipped, "In the factory we make cosmetics; in the drugstore we sell hope!" Always design around the Core Customer Benefit first, wrap crisp reliability and attractive packs into the Actual Product, and outperform lookalike rivals using the Augmented Layer (instant 12-month swap warranty, solar installer hotline, or free delivery).',
          'Smart Place strategies match buyer shopping effort cleanly: stock Convenience staples (bread, batteries, pure water) in literally EVERY street corner kiosk; gather Shopping durables (TVs, sofas, smartphones) in busy specialist plazas like Computer Village Ikeja where buyers love comparing side-by-side; and build unshakable prestige desire for Speciality labels!',
        ],
      },
      {
        heading: 'Managing Strategies Across the Product Life Cycle (PLC)',
        paragraphs: [
          'Introduction launches slowly amid heavy launch ads and distribution hurdles—educate innovators why the category matters. Once Growth kicks in, copycat rivals surge in: upgrade features fast, widen distribution coverage, and build loyal brand preference while profits soar! In crowded Maturity (soft drinks, telecom SIMs, detergent sachets), market growth plateaus—protect profit via smart Extension Strategies: invent fresh flavours/uses ("Baking Soda cleans fridges too!"), launch fresh packs, or expand into underserved towns!',
          'When technological shifts push genuine Decline (like DVD players or floppy disks), cut heavy ad spend quietly to "Harvest" lingering loyal sales before gracefully retiring the SKU.',
        ],
      },
    ],
    typesList: [
      { name: 'Consumer Product Classes', description: 'Convenience (staples, impulse, emergency umbrella), Shopping (appliances/clothes), Speciality (luxury/prestigious), Unsought (life insurance/smoke alarms).', example: 'An umbrella during a sudden downpour shifts from Shopping into Urgent Emergency Convenience!' },
      { name: 'Maturity Extension Tactics', description: 'New packaging/sizes, new user segments, new usage occasions, mild product restyling/flavours.', example: 'Lucozade shifted cleanly from "sickbed hospital recovery" into "everyday sports energy"!' },
      { name: 'Decline Stage Options', description: 'Maintain & wait out rivals, Harvest (slash marketing costs for steady profit), Divest/Sell brand, or Discontinue cleanly.', example: 'Avoid emotional attachment keeping money-losing obsolete lines alive endlessly.' },
    ],
    characteristics: [
      'A product is a bundle of physical goods, services, experiences, OR ideas satisfying customer needs.',
      'Convenience goods demand maximum intensive shelf ubiquity + low prices; Speciality goods thrive on selective prestige scarcity.',
      'Introduction earns low/negative profit due to steep R&D and awareness spending; Profit peaks around late Growth.',
      'Maturity triggers the longest stage with maximum competition, price promos, and extension innovation.',
    ],
    advantages: [
      'Three-Level product thinking prevents copying hardware specs blindly while ignoring warranty & service trust.',
      'PLC stage tracking stops managers from slashing prices fatally during Introduction or wasting giant TV budgets on dying Decline items.',
      'Extension strategies stretch golden Mature cash-cows profitably for decades.',
    ],
    disadvantages: [
      'Real PLC curves vary wildly—fads spike and crash in 3 months while classics last 100+ years, making precise stage prediction tricky!',
      'Using PLC mechanically as a self-fulfilling prophecy ("It looks old, stop supporting it!") kills salvageable brands prematurely.',
      'High-failure-rate NPD funnels write off serious prototype cash on screened concepts that still flop.',
    ],
    table: {
      title: 'Marketing Strategy Shifts Across the Product Life Cycle',
      headers: ['PLC Stage', 'Sales & Profit Trend', 'Primary Marketing Objective', 'Typical 4P Focus'],
      rows: [
        ['Introduction', 'Slow sales; zero/negative profit', 'Build awareness & early trial', 'Basic model; selective dealers; informative ads'],
        ['Growth', 'Rapid sales boom; PROFIT PEAKS', 'Maximize market share vs new rivals', 'Add features/models; widen kiosks; persuasive ads'],
        ['Maturity', 'Sales plateau peak; falling margins', 'Defend share & extend life', 'Diversify flavours/packs; sales promos & discounts'],
        ['Decline', 'Falling sales & shrinking profits', 'Harvest remaining cash or phase out', 'Cut weak dealers; zero heavy ads; milk loyalists'],
      ],
    },
    diagram: {
      title: 'Classic Four-Stage Product Life Cycle Curve (Sales vs Profit)',
      ascii:
        '  ₦ / Units\n' +
        '    ▲             Sales Peak (Maturity)\n' +
        '    │                ╭──────╮\n' +
        '    │        ╭───────╯      ╰───────╮  (Sales Curve)\n' +
        '    │       ╱   ╭────╮               ╲\n' +
        '  0 ┼──────╱───╱──────╲───────────────╲────────▶ Time\n' +
        '    │  ╰──╯   ╱        ╰────╮          (Profit Curve)\n' +
        '    └─[Intro]──[Growth]──[Maturity]──[Decline]',
      description: 'Notice how profit starts negative in R&D/Introduction, peaks early ahead of Maturity saturation, and slides if unextended.',
    },
    workedExamples: [
      {
        problem: 'Break an Infinix Android Smartphone sold in Lagos down into its Core Benefit, Actual Product, and Augmented Product layers.',
        steps: [
          'Core Benefit: Reliable mobile communication, learning, banking, and entertainment in one’s hand.',
          'Actual Product: 6.7-inch AMOLED display, 5000 mAh battery, crisp camera casing, brand name & sealed box.',
          'Augmented Product: Carlcare 12-month warranty, included fast charger/earphones, free screen-guard, and BNPL EasyBuy monthly instalments!',
        ],
        answer: 'Core = communication/access; Actual = physical hardware & OS design; Augmented = 12-mo Carlcare warranty, charger, & instalment credit.',
      },
      {
        problem: 'Classify each item strictly as Convenience, Shopping, Speciality, or Unsought: (a) Salt sachet, (b) Wedding suit/dress, (c) Life Assurance policy, (d) Authentic Ferrari sports car.',
        steps: [
          '(a) Salt sachet -> Convenience staple (frequent, cheap, instant pick).',
          '(b) Wedding outfit -> Shopping good (buyers compare fabric, tailor fit, and prices across shops).',
          '(c) Life Assurance -> Unsought good (rarely sought casually without active agent education!).',
          '(d) Ferrari sports car -> Speciality prestige good (buyers accept zero substitutes).',
        ],
        answer: '(a) Convenience, (b) Shopping, (c) Unsought, (d) Speciality.',
      },
    ],
    keyPoints: [
      'Every product builds outward across three layers: Core Benefit -> Actual Product -> Augmented Product.',
      'Classify consumer goods into Convenience, Shopping, Speciality, and Unsought to match store placement cleanly.',
      'Structured NPD screening kills costly dud ideas early before launching nationwide factories.',
      'Products pass through Introduction, Growth, Maturity, and Decline—each requiring distinct 4P tactics.',
      'Fresh flavours, new usage occasions, and flexible micro-packs extend profitable Maturity lifespans.',
    ],
    topicSummary:
      'Understanding the three product layers, buyer-effort classifications, and four PLC stages guides smart innovation, distribution density, and timely brand extensions.',
    practiceQuestions: [
      { question: 'Explain the three Product Levels using a commercial laptop as your example.', answer: 'Core Benefit: portable computing & productivity; Actual: screen, keyboard, SSD, chassis & brand; Augmented: 1-year warranty, free bag, antivirus licence & repair support.', explanation: 'Warranty/service often wins close brand races.' },
      { question: 'Differentiate between Shopping Goods and Convenience Goods on buyer effort and retail placement.', answer: 'Convenience goods involve low cost/minimal comparison and need ubiquitous corner-shop stocking; Shopping goods involve high price/comparison across competing showrooms.', explanation: 'Airtime vs washing machines.' },
      { question: 'List the four stages of the Product Life Cycle in sequence and note where profits typically peak.', answer: 'Introduction -> Growth -> Maturity -> Decline; profit typically peaks during late Growth before Maturity price competition hits.', explanation: 'Sales keep rising slightly into Maturity even as margins dip.' },
      { question: 'What is an "Unsought Good", and how must firms market one effectively?', answer: 'Goods buyers ignore or avoid thinking about (e.g., burial plots, smoke detectors, life insurance); requires empathetic educational ads and persuasive personal selling.', explanation: 'Wait-for-walk-in shops rarely sell life insurance.' },
      { question: 'Suggest two practical Extension Strategies for a detergent brand stuck inside flat Maturity.', answer: 'Introduce small affordable ₦100 travel/washing sachets for new low-income shoppers, or add fresh lemon/stain-lift fragrance variants.', explanation: 'Reinvents volume without losing loyal base.' },
      { question: 'Why is Test Marketing placed late inside the New Product Development process before full national launch?', answer: 'Testing on a real city validates whether real strangers actually buy AGAIN—catching costly packaging or taste failures before spending national rollout budgets.', explanation: 'Cheaper failure in one city than 36 states.' },
    ],
  },
  {
    id: 'sss-marketing-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'First Term',
    order: 7,
    title: 'Branding, Packaging & Labelling',
    summary:
      'Brand Name, Trademark (™ / ®) & Brand Equity, Family vs Individual branding vs Store Private Labels, Primary/Secondary/Shipping Packaging functions ("Silent Salesman"), and mandatory NAFDAC/SON Labelling ethics.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Wrap an identical ₦4,000 plain sneaker inside an unlabelled clear nylon bag versus an iconic embossed brand box bearing a crisp swoosh logo, care tag, and QR authenticity seal—and shoppers gladly pay triple! Branding builds mental trust and price power, Packaging turns silent supermarket shelves into eye-catching salespeople, and clear honest Labelling safeguards consumer health under NAFDAC and SON rules.',
    definitions: [
      { term: 'Brand, Brand Mark & Trademark (®)', meaning: 'A BRAND is a distinguishing name/term/design identifying a seller’s goods; Brand Mark is the visual symbol/logo spoken not by words (Nike swoosh); TRADEMARK (®) is legal government registration protecting exclusive use against counterfeiters!' },
      { term: 'Brand Equity & Brand Loyalty', meaning: 'BRAND EQUITY is the added commercial naira value a famous trusted name commands over identical generic copies (e.g., Peak vs unbranded milk powder); LOYALTY reflects repeat preference despite tiny rival price drops.' },
      { term: 'Packaging Tiers (Primary, Secondary, Transit)', meaning: 'PRIMARY touches product directly (glass jar, foil sachet); SECONDARY surrounds primary pack for shelf appeal/protection (cardboard box holding toothpaste tube); SHIPPING/TRANSIT bundles dozens safely into corrugated cartons for trucks!' },
      { term: 'Silent Salesman Concept', meaning: 'In modern self-service supermarkets with ZERO clerks standing at shelves, vivid packaging MUST grab shoppers’ eyes in 3 seconds, state key benefits clearly, and inspire impulse pick-up!' },
      { term: 'Labelling & NAFDAC Compliance', meaning: 'Printed wrapper/tag displaying item identity, accurate net weight, ingredient list, Batch No., Manufacturing & Best-Before/Expiry Dates, storage tips, and NAFDAC/SON registration numbers.' },
    ],
    formulas: [
      { label: 'Mandatory Food & Drug Label Check (NAFDAC)', expression: 'Product Name + Accurate Net Weight/Vol + Ingredients + Batch No. + Mfg/Expiry Date + NAFDAC Reg No.!', notes: 'Missing expiry dates or fake NAFDAC codes expose families to poison and trigger seizures!' },
      { label: 'Branding Family Strategy Choice', expression: 'Umbrella Family Brand (Heinz / Peak / Samsung)  vs  Individual Multi-Brands (P&G Ariel vs Tide)', notes: 'Family branding stretches launch trust fast; Individual shields main reputation if one new snack flops!' },
    ],
    sections: [
      {
        heading: 'Building Valuable Brand Equity & Trademark Protection',
        paragraphs: [
          'Great brand names travel smoothly across languages: keep them short, crisp, memorable, linked subtly to benefits ("CloseUp", "Pampers", "Bournvita"), legally registrable as Trademarks, and clean of awkward meanings across Yoruba, Igbo, Hausa, or English! Firms choose between Umbrella Family Branding (putting "Dangote" across cement, sugar, salt, flour—instant credibility for cheap launches, yet one scandal hits the whole umbrella!) and Individual Branding (P&G hiding Tide, Ariel, Pampers under distinct brands so each owns a niche cleanly).',
          'Today even supermarkets build high-margin Store Private Brands ("Shoprite/Spar own-brand rice") offering strong quality at ~15–20% lower cost than national ads-heavy leaders.',
        ],
      },
      {
        heading: 'Five Jobs of Packaging & Honest Legal Labelling',
        paragraphs: [
          'Beyond containing and preventing leakage or humid caking during dusty haulage, smart Nigerian packaging solves affordability and theft: single-use tear sachets unlock daily buyers with just ₦100 in their pockets, tamper-evident bottle rings prove pure-water or syrup safety against adulteration, QR verification codes let buyers check authentic NAFDAC batch numbers by phone, and light stackable cartons cut truck diesel!',
          'Honest Labelling enforces consumer rights: zero misleading "100% Natural Honey" labels on sugar syrup, bold allergen warnings (peanuts, lactose), exact net weights, and clear legible Expiry Dates—never smudged with solvent for fraudulent shelf resale!',
        ],
      },
    ],
    typesList: [
      { name: 'Three Brand Naming Strategies', description: 'Corporate Umbrella (Dangote, Peak), Individual Product Brand (Indomie, Gala vs UAC Mr Bigg’s), Private Store Label (Supermarket own brand).', example: 'Individual branding avoids confusing toddlers’ diapers with engine oil!' },
      { name: 'Packaging Innovation Trends', description: 'Micro-sachets (cash-flow fit), Tamper-evident seals (anti-fake trust), Resealable pouches, Biodegradable cartons.', example: 'Resealable zip-locks keep milk powder dry in humid coastal Lagos.' },
      { name: 'Label Functions', description: 'Identifies maker, Grades quality, Describes exact usage/ingredients, Validates expiry & NAFDAC registration, Promotes shelf appeal.', example: 'Warning labels on bleaching/insecticide bottles prevent tragic child poisonings.' },
    ],
    characteristics: [
      'A Brand Name can be spoken aloud ("Milo"); a Brand Mark/Logo is recognized visually without words; Trademark (®) adds legal exclusivity.',
      'Good packaging protects contents chemically/physically AND functions as a 3-second "Silent Salesman".',
      'Umbrella Family branding saves ad launch millions yet carries Contagion Risk if one SKU fails quality checks.',
      'Mandatory NAFDAC/SON regulatory stamps + legible Expiry Dates protect consumers against fake adulterated foods/drugs.',
    ],
    advantages: [
      'Strong Brand Equity protects premium margins against generic price cutters.',
      'Tamper-evident packaging and holograms defeat counterfeiters eroding consumer confidence.',
      'Clear bilingual/pictorial safety labels cut accidental poisoning and misuse.',
    ],
    disadvantages: [
      'Single-use nylon/plastic micro-sachets clog drainage gutters heavily without national bottle/pouch collection.',
      'Fancy oversized packaging ("Slack Fill" air inside half-empty chip bags) fuels customer anger as deceptive!',
      'Defending registered Trademarks against counterfeiters in open markets requires active enforcement.',
    ],
    table: {
      title: 'Primary vs Secondary vs Shipping Packaging',
      headers: ['Packaging Level', 'Immediate Contact / Role', 'Concrete Example (Toothpaste)'],
      rows: [
        ['Primary Package', 'Holds the product directly; seals freshness', 'Squeezable plastic/aluminium toothpaste tube'],
        ['Secondary Package', 'Protects primary unit & sells visually on shelves', 'Printed glossy outer rectangular cardboard carton'],
        ['Shipping / Transit Pack', 'Safeguards bulk handling, stacking & pallets', 'Corrugated master box holding 72 cartons for trailers'],
      ],
    },
    diagram: {
      title: 'Why Packaging Drives Self-Service Retail Purchases',
      ascii:
        '  [Protection: Zero Crush/Spill] + [Convenience: Easy Open/Pour] + [Safety: Tamper Seal & Expiry]\n' +
        '                                              +\n' +
        '                 [Shelf Appeal: Bright Graphic "Silent Salesman"]  ──▶  BRAND EQUITY!',
      description: 'Integrated packaging simultaneously guards quality in transit and closes instant checkout picks on crowded shelves.',
    },
    workedExamples: [
      {
        problem: 'A famous dairy processor launches two very different new lines next quarter: (1) Low-fat Greek Yoghurt drink, and (2) Household Pine Toilet Disinfectant! Recommend whether they should put their famous milk umbrella brand on BOTH, and justify why.',
        steps: [
          'Milk & Yoghurt: YES—extend the trusted Dairy Umbrella Brand onto Greek Yoghurt for instant safety credibility and lower launch ad cost!',
          'Toilet Disinfectant: NO—NEVER put a cherished food/milk name onto chemical toilet bleach! Associating kitchen cereal milk with toilet cleaner disgusts buyers and destroys core food equity—assign an Individual Brand name cleanly!',
        ],
        answer: 'Use Family Dairy Brand for Greek Yoghurt, and a distinct Individual Brand for Toilet Disinfectant.',
      },
      {
        problem: 'List five essential statutory items NAFDAC expects printed clearly on a bottled groundnut snack label sold in Nigerian supermarkets.',
        steps: [
          '1. Product Name & Brand Identity.',
          '2. Manufacturer’s physical factory address + NAFDAC Registration Number.',
          '3. Exact Net Weight (e.g., 250 g) & full Ingredient / Peanut allergen declaration.',
          '4. Manufacturing Date + Best-Before / Expiry Date.',
          '5. Batch Number + brief safe storage instruction ("Keep cool and dry").',
        ],
        answer: 'Product name, factory address & NAFDAC No., net weight & ingredients/allergens, Batch + Mfg/Expiry dates, and storage notice.',
      },
    ],
    keyPoints: [
      'A registered Trademark (®) legally shields Brand Names and Brand Marks from imitation.',
      'Umbrella Family brands stretch awareness quickly; Individual brands isolate failure risk and fit unrelated lines.',
      'Packaging works across Primary, Secondary, and Shipping tiers as protection, convenience, and "Silent Salesman".',
      'Tamper-evident seals, affordable sachets, and QR checks defend quality in Nigerian markets.',
      'Honest Labelling enforces consumer safety via clear weights, ingredients, Batch numbers, Expiry Dates, and NAFDAC stamps.',
    ],
    topicSummary:
      'Protected branding, multi-tier functional packaging, and transparent regulatory labelling turn anonymous commodities into trusted, defensible market assets.',
    practiceQuestions: [
      { question: 'Distinguish cleanly between a Brand Name, a Brand Mark, and a Registered Trademark (®).', answer: 'Brand Name is the spoken word/letters (e.g., Peak); Brand Mark is the visual symbol/colour design; Trademark is legal registration granting exclusive ownership protection.', explanation: 'Protects creators against brand theft.' },
      { question: 'Why is attractive Packaging nicknamed the "Silent Salesman" in modern supermarkets?', answer: 'Without sales clerks speaking at aisles, smart colours, clear benefits, and bold brand marks persuade self-service shoppers to pick the pack in seconds.', explanation: 'Crucial on crowded retail shelves.' },
      { question: 'Contrast Primary Packaging, Secondary Packaging, and Transit/Shipping Packaging using bottled syrup.', answer: 'Primary = amber glass bottle touching syrup; Secondary = printed printed box housing bottle + spoon; Transit = sturdy corrugated carton packing 24 boxes for trucks.', explanation: 'Each tier serves distinct handling stages.' },
      { question: 'Give one key advantage and one key risk of Umbrella Family Branding.', answer: 'Advantage: Instant customer trust and zero brand-building cost for new flavours; Risk: One single defective/contaminated product stains the ENTIRE company family name.', explanation: 'Also bad across mismatched food vs chemical lines.' },
      { question: 'State four mandatory pieces of information required by NAFDAC on packaged foods.', answer: 'Accurate net weight/volume, complete ingredient list, Batch No. + Expiry Date, manufacturer address, and valid NAFDAC Registration Number.', explanation: 'Enables quick batch recalls if defects emerge.' },
      { question: 'How has "Sachetisation" (micro-packaging) transformed consumer marketing across West Africa?', answer: 'Offering detergent, milk, tomato paste, and seasonings in tiny ₦50–₦200 packs allows daily low-cash earners to afford trusted top brands daily.', explanation: 'Trades huge unit profit for massive daily volume.' },
    ],
  },
  {
    id: 'sss-marketing-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'First Term',
    order: 8,
    title: 'Pricing Strategies (Penetration, Skimming)',
    summary:
      'Price as sole revenue generator in the 4Ps, Cost-Plus / Markup arithmetic, Value-Based pricing, New-Product Market Skimming vs Market Penetration, Psychological pricing (₦9,950 Charm/Prestige/Loss Leader), and Break-Even Pricing calculations.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Product, Place, and Promotion ALL spend money—PRICE is the ONLY P in the Marketing Mix that directly puts money back into the cash register! Setting prices too high kills volume while under-pricing bleeds cash on every sale. Mastering Cost-Plus markups, Break-Even calculations, New-Product Skimming vs Penetration, and Psychological charm pricing keeps brands both affordable and profitable!',
    definitions: [
      { term: 'Market Skimming Pricing', meaning: 'Launching an innovative breakthrough product at a HIGH initial price to capture wealthy early adopters first ("skimming the cream"), then stepping price down gently later as rivals enter (e.g., new flagship iPhones/gadgets!).' },
      { term: 'Market Penetration Pricing', meaning: 'Launching at a deliberate LOW introductory price to trigger instant mass trial, lock huge market share quickly, and deter slow rivals via high-volume economies of scale (e.g., fintech free transfers, new noodles!).' },
      { term: 'Cost-Plus (Markup) Pricing', meaning: 'Adding a standard percentage profit margin directly on top of Unit Production Cost (`Price = Unit Cost + Desired Markup`). Simple yet ignores buyer demand willingness!' },
      { term: 'Break-Even Point (BEP)', meaning: 'Exact unit sales volume where Total Revenue equals Total Cost (₦0 profit, ₦0 loss)—every unit sold AFTER Break-Even adds pure contribution profit!' },
      { term: 'Psychological & Loss-Leader Pricing', meaning: 'Charm pricing (₦4,990 feels far cheaper than ₦5,000!), Prestige pricing (high ₦ tag signals luxury perfume!), and Loss Leader (selling bread/sugar at zero profit to lure traffic buying profitable groceries!).' },
    ],
    formulas: [
      { label: 'Break-Even Point (Units) Formula', expression: 'BEP (Units) = Total Fixed Costs (₦) ÷ (Selling Price/Unit − Variable Cost/Unit)', notes: 'Denominator (Price − Variable Cost) is the Unit Contribution Margin covering rent and machines!' },
      { label: 'Markup vs Selling Price Check', expression: 'Selling Price = Unit Cost × (1 + Markup%)\nWait: 25% Markup on ₦800 Cost = ₦800 + ₦200 = ₦1,000  [Which is a 20% Margin on ₦1,000 Sales!]', notes: 'Classic exam trap: Markup % divides profit by COST; Profit Margin % divides profit by SELLING PRICE!' },
    ],
    sections: [
      {
        heading: 'Pricing Objectives, Cost Floor, Value Ceiling & Break-Even Math',
        paragraphs: [
          'Every viable price sits cleanly between TWO iron walls: Unit Cost forms the absolute FLOOR (selling permanently below cost bankrupts you—except short tactical Loss Leaders), while Customer Perceived Value forms the CEILING (nobody pays above what they think it’s worth!). Between Floor and Ceiling sit Competitor benchmarks, inflation shifts, and Cashflow urgency.',
          'Before quoting any retail price, smart entrepreneurs compute Break-Even Volume (`Fixed Costs ÷ Unit Contribution`). Knowing you must bake and sell 400 meat pies monthly just to pay shop rent and oven depreciation prevents reckless heavy discounting that looks busy while bleeding cash!',
        ],
      },
      {
        heading: 'Choosing Skimming, Penetration & Psychological Tactics',
        paragraphs: [
          'When launching genuine patented innovation backed by strong prestige (like a new flagship solar inverter or smartphone), Skimming harvests fat early R&D recovery from impatient early buyers while building luxury aura before stepping down later. Conversely, when launching fast-moving everyday goods with low switching loyalty and huge factory scale savings (new biscuits, telecom data plans, fintech apps), Penetration sweeps maximum shelf market share fast before sluggish giants wake up!',
          'In retail aisles, tactical discounts and Psychology sharpen conversion cleanly: Odd-Charm ₦9,950 pricing, Bundling (laptop + bag + mouse at a slight discount), Cash Discounts (`2/10, net 30` rewarding swift payment), and Seasonal off-peak rates for hotels.',
        ],
      },
    ],
    typesList: [
      { name: 'Three Main Pricing Foundations', description: 'Cost-Based (Cost-Plus / Break-Even), Value-Based (what buyer perceives it solves!), Competition-Based (Going-Rate tracking rivals).', example: 'Value-Based lets wedding photographers charge 10× amateur gear costs!' },
      { name: 'Promotional & Psychological Adjustments', description: 'Loss Leader (supermarket bread lure), Odd/Charm (₦4,950), Prestige (high ₦ perfume), Segmented (student vs adult tickets).', example: 'Cinemas offer lower weekday student rates to fill empty Tuesday seats profitably!' },
      { name: 'Trade & Geographical Discounts', description: 'Quantity bulk rebates, Seasonal off-peak discounts, Cash prompt-pay discounts, Trade allowances.', example: 'Quantity discounts reward wholesalers buying 100 cartons vs 1 carton.' },
    ],
    characteristics: [
      'Price is the SOLE revenue-earning element of the 4Ps and the easiest variable to adjust overnight.',
      'Market Skimming fits patented/innovative goods with inelastic early demand; Penetration fits elastic mass-market goods.',
      'Cost-Plus ignores competitor prices and customer value—never apply it mechanically without market reality checks!',
      'Loss-Leader pricing is legal traffic-building, whereas Predatory Dumping (pricing below cost solely to murder small competitors before jacking prices up) breaks fair-competition laws!',
    ],
    advantages: [
      'Penetration locks large loyal customer bases rapidly and lowers factory unit costs via massive volume.',
      'Skimming funds heavy early R&D costs cleanly from high-willingness buyers before lowering prices smoothly.',
      'Break-Even formulas warn managers immediately whether a proposed promo discount turns profitable or toxic.',
    ],
    disadvantages: [
      'Starting Penetration too low locks an image of "cheap low-grade goods", making later price hikes spark consumer outrage!',
      'Skimming prices act as giant profit magnets inviting swift cheap knockoff competitors unless protected.',
      'Aggressive price-slash wars among telecoms or cement brands bleed industry profits without growing total demand.',
    ],
    table: {
      title: 'Market Skimming vs Market Penetration Strategy',
      headers: ['Criteria', 'Market Skimming', 'Market Penetration'],
      rows: [
        ['Launch Price', 'High initial price stepped down gradually', 'Low introductory price to enter fast'],
        ['Best Product Fit', 'Novel, patented tech or prestige items', 'Everyday staples with fierce close substitutes'],
        ['Demand Elasticity', 'Inelastic wealthy early adopters', 'Highly price-sensitive (elastic) mass market'],
        ['Factory Scale Goal', 'High margin per unit on modest early runs', 'Thin margin per unit yet massive volume scale'],
        ['Key Risk', 'Attracts fast knockoff rivals; slow mass adoption', 'Hard to raise price later without angering buyers'],
      ],
    },
    diagram: {
      title: 'Price Setting Corridor & Break-Even Visualization',
      ascii:
        '  [PROFIT ZONE: Revenue > Total Cost]  ▲  (Value Ceiling: Max Buyer Pays)\n' +
        '                \\     /               │\n' +
        '                 \\   / ◀── BREAK-EVEN POINT (BEP: Zero Profit / Zero Loss)\n' +
        '                  \\ /                 │\n' +
        '  [LOSS ZONE]      X                  ▼  (Cost Floor: Unit Cost Minimum)',
      description: 'Viable pricing always stays cleanly above Break-Even Variable Cost while capturing buyer perceived value.',
    },
    workedExamples: [
      {
        problem: 'A small Abuja footwear maker incurs ₦600,000 monthly Fixed Costs (workshop rent, machines, supervisor) plus ₦4,500 Variable Cost (leather, sole, glue) per sandal pair. If each pair sells at ₦7,500, calculate (a) Contribution Margin per pair, (b) Monthly Break-Even Point in pairs, and (c) Total profit if 320 pairs sell in December.',
        steps: [
          '(a) Unit Contribution Margin = Price − Variable Cost = ₦7,500 − ₦4,500 = ₦3,000 per pair.',
          '(b) Break-Even Point = Fixed Costs ÷ Unit Contribution = ₦600,000 ÷ ₦3,000 = 200 pairs monthly!',
          '(c) Pairs sold ABOVE Break-Even in Dec = 320 − 200 = 120 extra pairs  ──▶  Net Profit = 120 × ₦3,000 = ₦360,000!',
          '(Verify: Total Revenue = 320 × ₦7,500 = ₦2,400,000; Total Cost = ₦600,000 + (320 × ₦4,500 = ₦1,440,000) = ₦2,040,000 -> Profit = ₦360,000!).',
        ],
        answer: '(a) ₦3,000/pair; (b) 200 pairs Break-Even; (c) ₦360,000 Net Profit.',
      },
      {
        problem: 'A new Nigerian fintech launches an instant transfer wallet charging ₦0 fee on the first 25 transfers monthly while rivals charge ₦50, whereas a smartphone maker launches its flagship foldable phone at ₦1,950,000 before cutting to ₦1,450,000 a year later. Identify BOTH pricing strategies and explain why each fits.',
        steps: [
          'Fintech ₦0 intro -> Market Penetration Pricing (removes trial friction quickly across millions of price-sensitive users, capturing network scale!).',
          'Flagship Foldable ₦1.95M -> Market Skimming Pricing (harvests innovation R&D cleanly from tech enthusiasts first before dropping tiers for broader buyers!).',
        ],
        answer: 'Fintech = Market Penetration; Flagship Foldable = Market Skimming.',
      },
    ],
    keyPoints: [
      'Price is the sole direct revenue generator among the 4Ps, sitting cleanly between Unit Cost (floor) and Perceived Value (ceiling).',
      'Calculate Break-Even Point = Fixed Costs ÷ (Selling Price − Variable Cost) before committing discounts.',
      'Market Skimming launches high for novel prestige innovations; Penetration launches low to capture mass share quickly.',
      'Cost-Plus guarantees margin on cost yet risks overpricing vs Value-Based pricing.',
      'Psychological tools (Charm ₦9,950, Prestige pricing, Supermarket Loss Leaders) nudge ethical retail demand.',
    ],
    topicSummary:
      'Sound break-even arithmetic paired with strategic Skimming, Penetration, Value-Based, and psychological pricing turns market demand into sustainable cashflow.',
    practiceQuestions: [
      { question: 'Why does Price hold a unique financial position among all four elements of the Marketing Mix?', answer: 'Product, Place, and Promotion all incur expenses, whereas Price is the ONLY element directly generating revenue and cashflow.', explanation: 'Small pricing errors swing net profit dramatically.' },
      { question: 'Distinguish cleanly between Market Skimming and Market Penetration pricing.', answer: 'Skimming sets a high initial price to extract profit from wealthy early adopters first; Penetration sets a low launch price to attract mass buyers fast and block rivals.', explanation: 'Opposite responses to demand elasticity.' },
      { question: 'Compute the Break-Even volume in units if Monthly Fixed Cost = ₦400,000, Selling Price = ₦2,500, and Variable Cost = ₦1,500.', answer: '400 units.', explanation: 'Contribution = ₦2,500 − ₦1,500 = ₦1,000/unit; BEP = ₦400,000 ÷ ₦1,000 = 400 units.' },
      { question: 'Explain what a Supermarket "Loss Leader" is and give one grocery example.', answer: 'Pricing one well-known popular staple (like sliced bread or sugar) below/near cost purely to pull heavy foot traffic inside so shoppers also buy full-margin items.', explanation: 'Builds profitable total basket spend.' },
      { question: 'State one strength and one weakness of simple Cost-Plus (Markup) Pricing.', answer: 'Strength: Easy to calculate and ensures costs stay covered if volume hits target; Weakness: Completely ignores what customers actually value or what competitors charge.', explanation: 'Can underprice hot demand or price out slow items.' },
      { question: 'Give an original example each of Odd/Charm Pricing and Prestige Pricing.', answer: 'Charm: Pricing a pair of shoes at ₦14,950 instead of ₦15,000; Prestige: Pricing luxury French perfume at ₦280,000 so high price signals exclusivity.', explanation: 'Lowering luxury prices too far actually breaks prestige trust!' },
    ],
  },
];
