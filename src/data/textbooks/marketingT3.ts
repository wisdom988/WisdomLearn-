import type { ExtraSubjectTopic } from '../../types';

export const MARKETING_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-marketing-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'Third Term',
    order: 17,
    title: 'Digital & Social Media Marketing',
    summary:
      'Owned, Paid, and Earned digital media; SEO (Search Engine Optimization) vs SEM paid search; Social Media & WhatsApp Business commerce in Nigeria; Content Marketing, Email funnels, Influencer ROI, and analytics (CTR, Conversion Rate, ROAS).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Twenty years ago, a young shoemaker in Aba or Abuja needed television millions to sell outside their street! Today, a smartphone shooting crisp Instagram/TikTok craft reels, verified WhatsApp Business catalogues, local Google Maps profiles, and targeted Meta ads deliver nationwide buyers directly to Paystack checkouts at traceable cost-per-click—if you know Digital Marketing strategy cleanly!',
    definitions: [
      { term: 'Digital Marketing', meaning: 'Promoting brands, engaging prospects, and converting sales interactively across digital channels—websites, search engines, social feeds, mobile apps, email, and WhatsApp.' },
      { term: 'SEO vs SEM (Search Marketing)', meaning: 'SEO (Search Engine Optimization) earns FREE organic top Google rankings via useful content, clean HTML, and fast mobile pages; SEM (Search Engine Marketing) pays Google per click (PPC) for instant top "Sponsored" placement!' },
      { term: 'Owned, Paid & Earned Media (POEM)', meaning: 'OWNED (your website, blog, WhatsApp list); PAID (Instagram boosted ads, Google PPC, influencer fees); EARNED (unpaid customer reviews, viral reposts, glowing tags!).' },
      { term: 'Click-Through Rate (CTR) & Conversion Rate', meaning: 'CTR = (% of viewers who click link: Clicks ÷ Impressions × 100%); CONVERSION RATE = (% of site visitors who actually pay/order: Purchases ÷ Clicks × 100%)!' },
      { term: 'Influencer & Content Marketing', meaning: 'Content creates helpful tips/recipes/tutorials building trust FIRST; Influencer Marketing partners with trusted niche creators whose followers trust their genuine product endorsement.' },
    ],
    formulas: [
      { label: 'Digital Campaign Performance Funnel', expression: 'CTR % = (Clicks ÷ Ad Impressions) × 100%\nConversion Rate % = (Orders ÷ Clicks) × 100%\nROAS = Ad Revenue Generated ÷ Ad Spend (₦)!', notes: 'Wait: NEVER celebrate 100,000 viral video "Likes" if Conversion Rate is 0.0% and zero orders ship!' },
      { label: 'WhatsApp & Social Commerce Stack', expression: 'Short Educational Hook Video (Attract) ─▶ Verified Website / WhatsApp Catalog (Build Trust) ─▶ Fast Escrow/Paystack Checkout!', notes: 'Zero broken links + transparent price tags prevent 70% of "DM for price" bounce exits!' },
    ],
    sections: [
      {
        heading: 'Search Visibility (SEO/SEM) & Social Commerce Channels',
        paragraphs: [
          'Modern shoppers pull phones BEFORE visiting physical plazas! Optimizing Google Business Profiles (clean photos, real Lagos/Abuja hours, 5-star reviews) and website SEO puts a tailoring studio or dental clinic atop local searches FREE forever, whereas paid Google SEM auctions grab immediate intent when buyers type "laptop repair near Ikeja".',
          'Across West Africa, Social Commerce thrives through educational 30-second video demonstrations (TikTok, Instagram Reels, YouTube Shorts), WhatsApp Business labelled lead funnels ("New Lead -> Awaiting Transfer -> Delivered"), and clear upfront Naira pricing—because forcing tired buyers to beg "DM for price!" drives instant abandonment to transparent rivals!',
        ],
      },
      {
        heading: 'Measuring Real Digital ROI & Avoiding Influencer Traps',
        paragraphs: [
          'Digital marketing’s superpower is laser-sharp tracking: instead of guessing whether a billboard worked, dashboard pixels track exact Cost Per Click (CPC), Conversion Rate, and Return On Ad Spend (ROAS). A tiny micro-influencer with 12,000 hyper-loyal baking students often outsells a celebrity with 2 million passive followers at one-tenth the fee!',
          'Guard privacy and brand trust vigilantly too: collect email/WhatsApp opt-ins cleanly under NDPR rules rather than buying spam lists, display authentic verified customer unboxing videos rather than fake Photoshopped promises, and answer angry social comments calmly and fast.',
        ],
      },
    ],
    typesList: [
      { name: 'Digital Media Categories (POEM)', description: 'Owned (brand website, app, WhatsApp list), Paid (PPC, Meta/TikTok ads), Earned (organic shares, 5-star Google reviews).', example: 'Owned email/WhatsApp lists protect brands even if social algorithms drop organic reach!' },
      { name: 'Key Digital Channels', description: 'SEO (organic Google), SEM/PPC (paid search), Social Media (Instagram/TikTok/X/LinkedIn), Email/WhatsApp Marketing, Affiliate Links.', example: 'LinkedIn shines for B2B corporate SaaS & banking pitches while TikTok/IG excel for fashion & food.' },
      { name: 'Vanity Metrics vs Real Business KPIs', description: 'Vanity = raw Likes/Views without revenue; Real KPIs = Cost Per Acquisition (CPA), Conversion Rate, Repeat Orders, ROAS.', example: 'A 3.5× ROAS earns ₦350,000 sales from every ₦100,000 ad budget spent!' },
    ],
    characteristics: [
      'Digital ads support two-way instant customer feedback unlike passive billboards or TV commercials.',
      'SEO builds compounding free long-term traffic slowly over months; Paid SEM buys instant day-one clicks that stop once budgets pause.',
      'Micro-influencers inside tight niches often deliver sharper conversion ROI than broad megastars.',
      'Transparent prices + smooth mobile payment links double social checkout completion compared with "DM for Price".',
    ],
    advantages: [
      'Low flexible entry budget empowers small Nigerian youth brands to reach national/diaspora buyers day one.',
      'Hyper-precise age, city, interest, and behavioural targeting slashes wasted ad impressions.',
      'Instant A/B testing proves which ad headline or photo actually earns orders cleanly within 48 hours.',
    ],
    disadvantages: [
      'Rising platform ad-auction costs and fierce noise require relentless fresh creative testing.',
      'Fake bot followers, click fraud, and shady "what I ordered vs what I got" vendors breed online shopper skepticism.',
      'Algorithm updates or sudden social account suspension can wipe out brands lacking owned websites/lists!',
    ],
    table: {
      title: 'SEO vs SEM (Paid Search) & Vanity vs True Metrics',
      headers: ['Comparison Area', 'Option A', 'Option B'],
      rows: [
        ['Search Visibility', 'SEO (Free organic ranking; slow build; lasting asset)', 'SEM/PPC (Paid per click; instant top spot; stops when unpaid)'],
        ['Media Ownership', 'Owned Website / Email List (100% control forever)', 'Rented Social Feed (subject to algorithm changes)'],
        ['Success Metric', 'Vanity Likes/Impressions alone', 'True Conversion Rate %, CPA & ROAS!'],
      ],
    },
    diagram: {
      title: 'Digital Buyer Conversion Funnel & Metrics',
      ascii:
        '10,000 Ad Impressions ──(CTR 4.0%)──▶ 400 Website/WhatsApp Clicks\n' +
        '                                               │\n' +
        '                                    (Conversion Rate 5.0%)\n' +
        '                                               ▼\n' +
        '                                    20 Paid Orders (Check ROAS vs Ad Spend!)',
      description: 'Improving landing-page trust and transparent prices doubles conversions without paying double for more clicks!',
    },
    workedExamples: [
      {
        problem: 'A small skincare store spends ₦40,000 on Instagram Reels ads generating 20,000 Impressions, 800 Clicks, and 24 completed orders worth ₦8,000 each. Calculate (a) Click-Through Rate (CTR), (b) Conversion Rate, (c) Total Revenue, and (d) Return on Ad Spend (ROAS).',
        steps: [
          '(a) CTR = (800 ÷ 20,000) × 100% = 4.0% (strong engaging creative!).',
          '(b) Conversion Rate = (24 ÷ 800) × 100% = 3.0%.',
          '(c) Total Sales Revenue = 24 × ₦8,000 = ₦192,000.',
          '(d) ROAS = ₦192,000 ÷ ₦40,000 = 4.8× (₦4.80 earned for every ₦1.00 spent on ads!).',
        ],
        answer: 'CTR = 4.0%, Conversion Rate = 3.0%, Revenue = ₦192,000, ROAS = 4.8×.',
      },
      {
        problem: 'Why should an Abuja baker NEVER build 100% of her online customers exclusively on Instagram without collecting email/WhatsApp contacts or a simple website?',
        steps: [
          'Rented Land Risk: Instagram algorithms can slash organic reach overnight or hijack/suspend accounts leaving zero backup!',
          'Owned Media Fix: Capturing WhatsApp opt-in broadcasts + verified Google Business Profile protects direct loyal customer access permanently.',
        ],
        answer: 'Avoids platform lock-in or account-ban collapse by converting social visitors into Owned WhatsApp/email audiences.',
      },
    ],
    keyPoints: [
      'Digital Marketing coordinates Owned (site/WhatsApp), Paid (PPC/social ads), and Earned (reviews/shares) channels.',
      'SEO earns lasting free Google traffic while SEM buys instant paid search clicks.',
      'Measure true campaign health using CTR, Conversion Rate, CPA, and ROAS—never empty "Likes" alone.',
      'Transparent prices, fast mobile checkout, and authentic customer proof cure online shopper hesitation.',
      'Respect NDPR opt-in rules when sending WhatsApp or email promotions.',
    ],
    topicSummary:
      'Blending SEO, targeted social commerce, authentic creator proof, Owned customer lists, and strict ROAS analytics drives scalable low-waste digital growth.',
    practiceQuestions: [
      { question: 'Distinguish cleanly between SEO and SEM in digital marketing.', answer: 'SEO improves website structure, keywords, and speed to win free organic Google rankings long-term; SEM pays Google Ads per click for immediate top sponsored spots.', explanation: 'Often paired together for maximum coverage.' },
      { question: 'Calculate CTR and Conversion Rate if a shoe ad gets 10,000 views, 250 website clicks, and 15 completed purchases.', answer: 'CTR = 2.5%; Conversion Rate = 6.0%.', explanation: '(250/10,000)×100 = 2.5%; (15/250)×100 = 6.0%.' },
      { question: 'Explain Owned, Paid, and Earned digital media with one concrete brand example each.', answer: 'Owned: company website/WhatsApp catalog; Paid: sponsored TikTok/Google ads; Earned: unpaid happy buyer unboxing reels and Google 5-star reviews.', explanation: 'Earned carries supreme social trust.' },
      { question: 'Why is forcing shoppers to type "DM for price!" often counterproductive in Nigerian social commerce?', answer: 'Busy shoppers dislike waiting for hidden prices, suspect unfair arbitrary pricing, and exit quickly to transparent competitors displaying fixed prices upfront.', explanation: 'Clarity accelerates checkout.' },
      { question: 'What does ROAS mean, and why is it superior to counting Video Likes?', answer: 'Return On Ad Spend (Revenue ÷ Ad Spend); measures actual cash return generated rather than empty Likes that pay zero bills.', explanation: 'Guides smart ad scaling.' },
      { question: 'Why might a small bakery hire 3 local food micro-influencers instead of 1 national pop star?', answer: 'Micro-influencers cost vastly less, hold higher personal credibility inside local food neighbourhoods, and target actual hungry local buyers without wasted outside views.', explanation: 'Higher local conversion efficiency.' },
    ],
  },
  {
    id: 'sss-marketing-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'Third Term',
    order: 18,
    title: 'International Marketing & Exports',
    summary:
      'Domestic vs International Marketing, Drivers (Scale, Saturation, FX Earnings via Nigerian non-oil exports: cocoa, ginger, sesame, hibiscus, leather), Trade Barriers (Tariffs, Quotas, EU/US SPS Phyto-standards), Entry Modes (Exporting, Licensing, Franchising, Joint Venture, FDI), and Standardisation vs Adaptation.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Nigeria sells vibrant dried hibiscus ("zobo"), ginger, cashew kernels, cocoa butter, sesame seeds, Kano leather, and Nollywood films across Europe, Asia, and North America! Stepping beyond domestic borders earns vital foreign exchange and cushions local slowdowns—yet exporters must navigate customs tariffs, strict phytosanitary food-safety bans, currency swings, and cultural Adaptation versus global Standardisation.',
    definitions: [
      { term: 'International Marketing', meaning: 'Planning and executing product, pricing, logistics, and promotional exchanges across national boundaries to satisfy foreign consumer and industrial markets.' },
      { term: 'Tariff vs Import Quota vs Embargo', meaning: 'TARIFF = customs tax raising imported goods’ price; QUOTA = strict quantitative volume cap; EMBARGO = total legal ban on trade with a product or nation!' },
      { term: 'Phytosanitary & SPS Rejections', meaning: 'Strict importing food-safety & pest checks (e.g., EU pesticide/aflatoxin limits)—failing them leaves Nigerian yam or bean containers burned/rejected at European docks!' },
      { term: 'Global Market Entry Modes', meaning: 'Progressive commitment ladder: Direct/Indirect Exporting (lowest risk) -> Licensing / Franchising -> Joint Venture (local partner equity) -> Direct Foreign Subsidiary (FDI—highest risk & control!).' },
      { term: 'Standardisation vs Adaptation ("Glocalization")', meaning: 'STANDARDISATION sells one identical formula globally saving factory scale costs (e.g., iPhones); ADAPTATION customizes flavours, voltage, packs, and ads cleanly to fit local culture ("Think Global, Act Local!").' },
    ],
    formulas: [
      { label: 'Export Entry Risk-Control Ladder', expression: 'Indirect/Direct Export (Low Risk) ─▶ Licensing / Franchising ─▶ Joint Venture ─▶ Wholly Owned Subsidiary (Max Risk & Profit!)', notes: 'Always test overseas demand cleanly via Exporting + NEPC guides BEFORE sinking factory millions abroad!' },
      { label: 'Export Competitiveness Equation', expression: 'Clean Quality Grading + Traceable SPS Lab Tests + Value-Added Packaging = Higher Export Dollars!', notes: 'Shipping raw dried hibiscus bags loses 3× margins compared with clean branded tea sachets!' },
    ],
    sections: [
      {
        heading: 'Export Growth, Trade Barriers & Nigerian Value Addition',
        paragraphs: [
          'Expanding abroad multiplies factory output cleanly beyond domestic saturation, spreads risk across currencies, and earns hard USD/Euro reserves shielding Nigerian manufacturers against Naira import bills. Supported by the Nigerian Export Promotion Council (NEPC) and AfCFTA (African Continental Free Trade Area uniting African markets!), exporters now ship cashew, ginger, sesame, solid minerals, fashion, and tech services across ECOWAS and beyond.',
          'Wait—exporting demands obsessive compliance: European and US customs immediately reject Nigerian dried beans, egusi, or spices over excess residual pesticides, moisture mould (aflatoxin), or sloppy labelling! Clean grading, certified phytosanitary inspection, NAFDAC/NEPC export papers, and secure Letter of Credit (L/C) bank settlement ensure ships clear cleanly and exporters get paid.',
        ],
      },
      {
        heading: 'Choosing Entry Modes & Standardisation vs Adaptation',
        paragraphs: [
          'New exporters start safely via Direct/Indirect Exporting (or Licensing recipes and Franchising proven fast-food models like Chicken Republic across West Africa—scaling brands via local franchisees’ capital!). Sharing risk with a well-connected local partner via a Joint Venture overcomes strict foreign ownership rules, whereas mega-firms build wholly owned Direct Factories.',
          'Rarely does strict 100% Standardisation succeed alone: smart brands practise "Glocalization"—Coca-Cola keeps one global cursive logo yet adapts sweetness and bilingual Arabic/Hausa/French labels; electronics adjust 220V UK-plug adapters cleanly to destination wall sockets; and meat brands display verified Halal certification across Middle-East markets!',
        ],
      },
    ],
    typesList: [
      { name: 'Trade Protection Barriers', description: 'Import Tariffs (taxes), Quotas (unit caps), Subsidies (shielding home farms), Embargoes (bans), Non-Tariff Technical/SPS inspections.', example: 'Heavy tariffs raise foreign cars’ landed showroom price to boost local assembly!' },
      { name: 'Four Market Entry Strategies', description: 'Exporting (produce home, ship out), Licensing/Franchising (royalty fees for IP/brand), Joint Venture (shared foreign company), Direct Investment (own plant abroad).', example: 'KFC and Domino’s enter Lagos primarily via Franchising with local Nigerian operators!' },
      { name: 'Export Payment Instruments', description: 'Confirmed Irrevocable Letter of Credit (L/C—safest bank guarantee!), Cash-in-Advance, Open Account (trust-heavy).', example: 'Always insist on a bank Letter of Credit for unfamiliar overseas cargo deals!' },
    ],
    characteristics: [
      'International trade introduces distinct foreign-exchange (FX), tariff, legal, language, and cultural hurdles.',
      'AfCFTA aims to slash intra-African tariffs cleanly so Lagos factories serve Nairobi or Accra easily.',
      'Adaptation modifies product sizes, flavours, voltages, and languages while Standardisation preserves global core brand identity.',
      'Value-added processing (roasted cashews vs raw nuts) captures massive export job wealth inside Nigeria.',
    ],
    advantages: [
      'Earns vital foreign currency diversifying exporters beyond domestic inflation shocks.',
      'Stretches mature domestic products into fresh booming Growth curves overseas.',
      'Franchising expands local restaurant or retail concepts across countries swiftly with minimal parent capital.',
    ],
    disadvantages: [
      'Rejected SPS/aflatoxin containers at foreign ports trigger crushing demurrage and write-off losses.',
      'Sudden exchange-rate swings or war embargoes wipe out thin export profit margins overnight.',
      'Careless un-adapted ad translations spark embarrassing cultural insults overseas.',
    ],
    table: {
      title: 'International Market Entry Modes Compared',
      headers: ['Entry Mode', 'Capital & Risk Level', 'Control Over Operations', 'Typical Example'],
      rows: [
        ['Exporting (Direct/Indirect)', 'Lowest risk & low fixed investment', 'Low local shelf control', 'Shipping bagged Kano sesame or processed ginger abroad'],
        ['Licensing / Franchising', 'Low parent capital; steady royalties', 'Contractual rules; franchisee runs site', 'Fast-food restaurant chains or bottled drink bottling licences'],
        ['Joint Venture (JV)', 'Moderate shared equity & risk', 'Shared with local foreign partner', 'Foreign telecom tech partnering Nigerian network firm'],
        ['Wholly Owned Subsidiary (FDI)', 'Highest capital & political risk', 'Total 100% control & 100% profit', 'Building full manufacturing assembly hub overseas'],
      ],
    },
    diagram: {
      title: 'International Adaptation ("Glocalization") Checklist',
      ascii:
        '                [CORE GLOBAL BRAND ESSENCE (Logo + Quality Standard)]\n' +
        '                                         │\n' +
        '       ┌────────────────────┬────────────┴───────────┬─────────────────────┐\n' +
        '       ▼                    ▼                        ▼                     ▼\n' +
        ' [Local Language/     [Halal / Dietary &       [Local Voltage &      [Local Affordable\n' +
        '  Honour Idioms]       Safety SPS Rules]        Climate Durability]   Pack/Currency Price]',
      description: 'Successful global brands protect universal core equity while adapting pack specs, culture, and rules locally.',
    },
    workedExamples: [
      {
        problem: 'A cassava flour mill in Ogun State plans exporting gluten-free flour to London and Accra supermarkets. Recommend (a) the ideal initial Entry Mode, (b) two mandatory Adaptation changes before shipping, and (c) the safest export payment method.',
        steps: [
          '(a) Initial Entry Mode: Direct Exporting via certified ethnic/specialty food importers (avoiding giant risky factory construction in London upfront!).',
          '(b) Adaptations Needed: Pass strict UK/EU mycotoxin/moisture phytosanitary lab tests cleanly, add UK metric weights + English allergy/nutrition panel + best-before stamps, and check ECOWAS ETLS rules for Accra duty waivers!',
          '(c) Payment Security: Irrevocable Confirmed Letter of Credit (L/C) backed by reliable correspondent banks against clean Bill of Lading documents!',
        ],
        answer: 'Direct Exporting; Adapt via strict EU SPS/nutrition/ETLS labelling; Secure payment via Confirmed Irrevocable Letter of Credit.',
      },
      {
        problem: 'Contrast a Tariff, an Import Quota, and a Food Phytosanitary Non-Tariff Barrier.',
        steps: [
          'Tariff: Customs tax percentage collected per imported box raising final shelf price.',
          'Import Quota: Quantitative ceiling caps (e.g., max 10,000 tonnes/year allowed into port).',
          'Non-Tariff SPS Barrier: Health/pest lab cleanliness rules banning contaminated or mislabelled food shipments regardless of tax willingness.',
        ],
        answer: 'Tariff = tax rate; Quota = quantity ceiling; SPS barrier = sanitary/pest lab standard.',
      },
    ],
    keyPoints: [
      'International marketing expands growth horizons, achieves production economies of scale, and earns scarce foreign currency.',
      'Exporters navigate Tariffs, Quotas, Embargoes, FX shifts, and strict Phytosanitary food inspections.',
      'Climb market commitment safely from Exporting -> Licensing/Franchising -> Joint Ventures -> Wholly Owned FDI.',
      '"Glocalization" balances uniform global brand prestige alongside thoughtful cultural, linguistic, and regulatory Adaptation.',
      'NEPC export guidelines, AfCFTA trade treaties, and bank Letters of Credit safeguard Nigerian non-oil export success.',
    ],
    topicSummary:
      'Disciplined export quality compliance, prudent entry ladders, and thoughtful local adaptation unlock profitable African and global markets beyond domestic borders.',
    practiceQuestions: [
      { question: 'Differentiate between an Import Tariff and an Import Quota.', answer: 'A Tariff is a customs tax levied on imported goods raising their local price; a Quota sets an absolute physical volume/quantity cap permitted entry over a period.', explanation: 'Both shield domestic producers differently.' },
      { question: 'Arrange these four entry modes from LOWEST to HIGHEST financial risk: Joint Venture, Direct Exporting, Wholly Owned Subsidiary, Franchising.', answer: 'Direct Exporting -> Franchising -> Joint Venture -> Wholly Owned Subsidiary.', explanation: 'Control and capital exposure scale together.' },
      { question: 'Explain the maxim "Think Global, Act Local" (Glocalization) with one real consumer example.', answer: 'Preserve a uniform global quality promise and brand identity while adapting flavours, pack languages, dietary laws, or currency sizes locally (e.g., fast-food chains serving local jollof/spicy chicken variants cleanly across Nigeria).', explanation: 'Beats rigid identical copying everywhere.' },
      { question: 'Why have Nigerian dried-bean and spice containers occasionally faced rejection at European ports, and how do exporters prevent it?', answer: 'Exceeding strict EU pesticide residue limits or aflatoxin moisture rules; prevented via certified laboratory pre-shipment testing, proper drying/hermetic storage, and NEPC phyto-certification.', explanation: 'Saves crippling port demurrage fees.' },
      { question: 'State two strategic benefits Nigerian businesses gain from exporting under AfCFTA.', answer: 'Duty-free preferential access across massive continental African consumer populations and diversification of revenue across multiple currencies.', explanation: 'Reduces heavy dependence on single national demand.' },
      { question: 'Identify the primary Nigerian federal agency guiding non-oil exporters with market intelligence and grants.', answer: 'NEPC — Nigerian Export Promotion Council.', explanation: 'Drives non-oil diversification beyond crude petroleum.' },
    ],
  },
  {
    id: 'sss-marketing-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'Third Term',
    order: 19,
    title: 'Agricultural & Service Marketing',
    summary:
      'Unique challenges of Agricultural Produce marketing (seasonal gluts, perishability, bulky low weight-to-value, middleman exploitation, cold-hub/grading/co-op solutions) AND Service Marketing ("IHIP": Intangibility, Heterogeneity, Inseparability, Perishability + 7Ps)!',
    readMinutes: 17,
    notes: [],
    introduction:
      'Marketing fresh Benue oranges or barber haircuts follows completely different physics from selling canned toothpaste! Tomatoes rot inside 4 days during rainy harvest gluts before farmers ever see fair prices, while a hairstylist or hotel bed is pure Intangibility that vanishes tonight if unused! Mastering Agricultural value-chain reforms alongside Service Marketing’s "IHIP" traits turns Nigeria’s biggest economic sectors deeply profitable.',
    definitions: [
      { term: 'Agricultural Marketing', meaning: 'All post-harvest business services—assembling, grading, sorting, processing, storage, transport, financing, and sale—moving crops and livestock smoothly from farms to tables.' },
      { term: 'Service IHIP Traits (Intangibility, Heterogeneity, Inseparability, Perishability)', meaning: 'INTANGIBLE (cannot touch/try a medical diagnosis beforehand); HETEROGENEOUS (variable quality across staff/days); INSEPARABLE (produced & consumed live simultaneously!); PERISHABLE (empty hotel rooms/plane seats tonight CANNOT be stockpiled for tomorrow!).' },
      { term: 'Agricultural Price Cobweb / Harvest Glut', meaning: 'Bumper harvest peaks crash farm-gate prices below cost while poor dry-season scarcity quadruples city prices 5 months later due to missing silos and cold chains!' },
      { term: 'Farm Produce Grading & Standardization', meaning: 'Sorting agricultural harvests cleanly by uniform size, ripeness, moisture %, and absence of stones/weevils so remote wholesale buyers bid confidently without touching every bag!' },
      { term: 'Demand-Capacity Yield Management', meaning: 'Dynamic service pricing balancing Perishability—charging higher peak weekend hotel/airline fares while offering Tuesday off-peak discounts so capacity never stays empty!' },
    ],
    formulas: [
      { label: 'Service Uniqueness Checklist ("IHIP")', expression: 'Intangibility  +  Heterogeneity (Variability)  +  Inseparability  +  Perishability  ──▶  Needs Extra 3 Ps (People, Process, Physical Evidence)!', notes: 'Wait: memorize IHIP effortlessly—each trait triggers ONE dedicated managerial fix!' },
      { label: 'Slashing Post-Harvest Losses Formula', expression: 'Farm Grading + Returnable Plastic Crates (not raffia baskets!) + Processing/Cold Hubs + Cooperatives = +40% Farmer Income!', notes: 'Swapping heavy crushing raffia tomato baskets for rigid plastic crates cuts transit bruising in half immediately!' },
    ],
    sections: [
      {
        heading: 'Solving Nigeria’s Agricultural Marketing Bottlenecks',
        paragraphs: [
          'Nigerian agriculture battles five structural realities: high perishability (fresh fish, milk, leaf greens, tomatoes), seasonal glut-vs-scarcity cycles, bulky heavy freight volumes, tiny scattered smallholder harvests forcing middlemen exploitation, and inconsistent quality standards ("stones inside local rice!").',
          'Practical solutions unlock immediate wealth: stackable ventilated Plastic Crates save squashed tomatoes on highway trips; hermetic PICs bags & metal grain silos let cooperatives hold October maize safely until May price rallies; clean Sort-and-Grade processing turns raw cassava into exported odourless fufu flour or dry tomato paste; and Commodity Exchanges / Cooperatives replace exploitative farm-gate credit sharks cleanly with honest digital price discovery!',
        ],
      },
      {
        heading: 'Conquering Service Marketing’s "IHIP" Challenges',
        paragraphs: [
          'Because a banking app, hospital check-up, or salon style exhibits IHIP traits, marketers deploy smart operational antidotes: cure INTANGIBILITY by sharpening Physical Evidence (spotless clinics, neatly uniformed nurses, glowing student testimonials); cure HETEROGENEITY (inconsistent waiters on Tuesday vs Friday!) via standard SOP training checklists and automated ATM/app consistency; manage INSEPARABILITY (the hairstylist cuts hair WHILE chatting politely with you!) by hiring empathetic People; and solve PERISHABILITY using advance booking reservations and off-peak discounts!',
        ],
      },
    ],
    typesList: [
      { name: 'Fixing Farm Produce Perishability', description: 'Cold-hubs, solar dehydration, canning/paste processing, plastic crates, fast night-transit reefers.', example: 'Solar-drying fresh peppers turns 4-day perishables into 12-month export powder!' },
      { name: 'Agricultural Marketing Middlemen Reform', description: 'Producer Cooperatives, Contract Farming with off-takers, Digital B2B farm apps, Commodity Exchanges.', example: 'Co-ops pool 200 tiny 2-bag farmers into one 400-bag commercial trailer deal!' },
      { name: 'Service IHIP Counter-Measures', description: 'Tangible clues (Physical Evidence), Staff SOP training (Uniformity), Queue tech (Process), Yield Pricing (Perishability).', example: 'Clinics schedule morning vs walk-in slots cleanly to tame peak queues.' },
    ],
    characteristics: [
      'Farm products grow seasonally once or twice yearly yet households eat daily—making storage and processing mandatory.',
      'Services cannot be mass-manufactured in factories today, inventoried in sheds, and shipped weeks later.',
      'Empty hotel rooms, unfilled hospital slots, and unbooked concert seats earn ZERO recoverable revenue after midnight.',
      'Standardized grading allows remote commodity auctions cleanly without hauling giant sample sacks everywhere.',
    ],
    advantages: [
      'Cooperatives, cold hubs, and plastic crate logistics slash post-harvest food waste dramatically while lifting farm income.',
      'Yield management fills quiet Tuesday salons and off-season resorts cleanly at profitable marginal rates.',
      'Clean Physical Evidence + SOP checklists make boutique schools and clinics look unmistakably premium.',
    ],
    disadvantages: [
      'Unorganized perishable fruit gluts trap poor rural growers into distress selling below fertilizer cost.',
      'One bad distracted waiter or grumpy bank teller ruins the entire service quality experience ("Inseparability")!',
      'Lack of cold storage electricity leaves huge coastal fish and dairy waste.',
    ],
    table: {
      title: 'The Four Service "IHIP" Traits & Managerial Solutions',
      headers: ['Service Trait', 'Practical Meaning', 'Smart Marketing Counter-Move'],
      rows: [
        ['Intangibility', 'Buyers cannot touch or inspect quality before paying', 'Showcase Physical Evidence (neat uniforms, spotless lounge, credentials)'],
        ['Heterogeneity (Variability)', 'Quality fluctuates across staff, shifts, or moods', 'Standardize staff training SOPs + automate routine checkouts'],
        ['Inseparability', 'Produced & consumed simultaneously with staff present', 'Train People in warm empathy + manage fellow customer behaviour'],
        ['Perishability', 'Unused capacity (seats/rooms) cannot be stored tomorrow', 'Use appointment booking + off-peak Yield Pricing discounts'],
      ],
    },
    diagram: {
      title: 'Turning Farm Gluts Into Stable Agribusiness Profit',
      ascii:
        'OLD TRAP:   Harvest Peak ──▶ Raffia Crushing + Middleman Credit Trap ──▶ 40% Rot + Low Price!\n' +
        '                                                                                │\n' +
        'SMART CHAIN: Harvest ──▶ Plastic Crates + Grading + Cooperatives + Silo/Cold-Hub ─▶ Fair Value!',
      description: 'Grading, proper rigid crates, storage silos, and farmer cooperatives arrest seasonal price collapses.',
    },
    workedExamples: [
      {
        problem: 'A serene 40-room boutique hotel in Calabar runs 95% full every Friday–Sunday at ₦65,000/night yet sits 80% empty every Tuesday–Wednesday! Name the exact Service IHIP trait hurting mid-week revenue and propose two practical marketing fixes.',
        steps: [
          'Service Trait: PERISHABILITY—every Tuesday empty hotel night is vanished cash that CANNOT be stockpiled in a cupboard until Easter!',
          'Practical Fixes: (1) Dynamic Yield Pricing: offer a "Mid-Week Corporate Retreat / Civil Servant Package" at ₦42,000/night Mon–Thu including breakfast; (2) Partner with Abuja/Port Harcourt NGOs to book quiet Tue–Wed conference halls cleanly!',
        ],
        answer: 'Service Perishability; deploy Mid-Week Discount Yield Pricing + Tuesday Corporate Conference Packages.',
      },
      {
        problem: 'Identify three causes of heavy post-harvest marketing losses among Nigerian tomato farmers and prescribe concrete remedies.',
        steps: [
          '1. Crushing Raffia Baskets -> Switch to rigid, stacked ventilated Returnable Plastic Crates (cuts transit squashing!).',
          '2. Missing Cold Chains -> Deploy solar-powered farm-gate cooling hubs + shaded night freight.',
          '3. Harvest Glut Price Crash -> Aggregate via Farmer Cooperatives into industrial tomato paste/dried flake contracts!',
        ],
        answer: 'Replace crushing baskets with plastic crates, add solar cold hubs, and contract co-op processing into paste/flakes.',
      },
    ],
    keyPoints: [
      'Agricultural marketing overcomes perishability, bulkiness, scattered smallholders, and seasonal glut-scarcity swings.',
      'Plastic crates, standardized grading, hermetic silos, processing, and cooperatives multiply farm revenue cleanly.',
      'Services differ sharply from physical goods via IHIP: Intangibility, Heterogeneity, Inseparability, and Perishability.',
      'Manage service Intangibility and Variability via Physical Evidence, trained People, and tight SOP Processes.',
      'Beat Service Perishability using reservations and off-peak Dynamic Yield Pricing.',
    ],
    topicSummary:
      'Tailoring storage, grading, and co-ops for perishable farm harvests alongside 7P/IHIP management for intangible services drives steady profits across non-factory sectors.',
    practiceQuestions: [
      { question: 'Name and briefly define all four "IHIP" characteristics distinguishing Services from Physical Goods.', answer: 'Intangibility (non-physical), Heterogeneity (variable quality per staff/visit), Inseparability (produced & consumed together), and Perishability (cannot be inventoried for later).', explanation: 'Core foundation of Services Marketing.' },
      { question: 'How does replacing tall woven raffia baskets with flat stackable plastic crates transform tomato marketing in Nigeria?', answer: 'Rigid plastic crates carry top stack weight cleanly without squashing ripe bottom tomatoes on bumpy highways, slashing spoilage loss from ~40% down near <10%.', explanation: 'Pays back crate investment quickly.' },
      { question: 'Why is Grading & Standardization especially important before selling cocoa, rice, or hibiscus remotely?', answer: 'Uniform size, moisture, and cleanliness specs let wholesalers buy confidently by sample/contract without unpacking every single sack.', explanation: 'Commands higher fair export prices.' },
      { question: 'Suggest one managerial solution each for Service (a) Heterogeneity and (b) Perishability.', answer: '(a) Written service checklists (SOPs), continuous staff coaching, and self-service apps; (b) Reservation booking systems and off-peak weekday discounts.', explanation: 'Smoothes quality and fills quiet hours.' },
      { question: 'Give three roles Agricultural Marketing Cooperatives play for rural smallholders.', answer: 'Pooling small harvests to win full-truck wholesale buyers, sharing silo/cold storage access, and bulk-buying quality fertilizer or crates cheaply.', explanation: 'Counters exploitative single middlemen.' },
      { question: 'Explain Service "Inseparability" using a live haircut or classroom lecture.', answer: 'The service happens live ONLY in the simultaneous presence of both provider (barber/teacher) and consumer (client/student), making interpersonal warmth part of the product!', explanation: 'A grumpy barber ruins even a sharp cut.' },
    ],
  },
  {
    id: 'sss-marketing-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'Third Term',
    order: 20,
    title: 'Marketing Ethics & Fair Claims',
    summary:
      'Ethical marketing principles, Deceptive Advertising traps (bait-and-switch, hidden junk fees, fake "miracle cure" claims, doctored before/after pics), Unfair Pricing (predatory dumping & price gouging), Slack Fill & Shrinkflation honesty, Greenwashing, and Corporate Social Responsibility (CSR).',
    readMinutes: 15,
    notes: [],
    introduction:
      'Trick a customer once with doctored skin-bleaching photos, hidden airport taxes, or a half-empty giant crisp bag—you earn one short dirty profit today while losing that customer, all their friends, AND regulatory goodwill forever! Ethical Marketing and fair claims build unshakeable public confidence across generations while guarding communities against dangerous scams and greenwashing.',
    definitions: [
      { term: 'Marketing Ethics', meaning: 'Moral standards judging fairness, honesty, safety, and societal respect across product design, pricing, packaging, distribution, and persuasive claims.' },
      { term: 'Bait-and-Switch Advertising', meaning: 'Illegally luring shoppers into a store with a shiny unrealistically cheap ad ("Laptop ₦45k!") only to claim "Out of stock" and aggressively pressure buyers into an overpriced model!' },
      { term: 'Shrinkflation & Slack Fill', meaning: 'SHRINKFLATION quietly trims product net weight (e.g., 500 g -> 400 g inside an identical bag) while keeping price unchanged; SLACK FILL misleads buyers with oversized empty cardboard cartons!' },
      { term: 'Greenwashing', meaning: 'Deceptive environmental boasting ("100% Eco-Friendly!") slapped loudly onto polluting toxic products without verified real sustainability actions.' },
      { term: 'Corporate Social Responsibility (CSR)', meaning: 'Voluntary ongoing commitment by companies to operate ethically while advancing community welfare—funding boreholes, clean recycling, safe staff wages, and youth STEM scholarships.' },
    ],
    formulas: [
      { label: 'Truth-in-Advertising Acid Test', expression: 'Claim Stated Clearly + Proven by Honest Evidence + Full Material Conditions Visible = Ethical Ad!', notes: 'Wait: hiding crucial disqualifying limits inside microscopic 4-point grey "Terms & Conditions*" crosses into deception!' },
      { label: 'Carroll’s CSR Four-Tier Pyramid', expression: 'Base: Be Profitable (Economic) ─▶ Obey Laws (Legal) ─▶ Do What’s Fair (Ethical) ─▶ Give Back (Philanthropic)!', notes: 'True CSR starts with safe honest products and legal wages—charity donations never excuse poisoning local rivers!' },
    ],
    sections: [
      {
        heading: 'Spotting Unethical Product, Pricing & Promotion Traps',
        paragraphs: [
          'Real-world consumers dodge deceptive traps daily: Deceptive Pricing shouts "50% MEGA CLEARANCE!" right after doubling normal prices yesterday; Drip Pricing surprises checkout counters with sneaky mandatory "packaging/service" fees absent from headline tags; Unverified Medical/Cosmetic Quackery flashes edited before/after photos claiming "Cures diabetes & melts 15 kg in 3 days!"; and Harmful Kids’ Targeting hooks young children on unsafe sugar/toy gambling loops.',
          'Packaging honesty counts equally: if inflation forces dropping a biscuit pack from 100 g down to 80 g ("Shrinkflation"), honest transparent labels print `80 g` boldly right on the front wrapper rather than hiding miniature grey weights inside giant airy bags!',
        ],
      },
      {
        heading: 'Ethical Competition, Supply Chain Fairness & Genuine CSR',
        paragraphs: [
          'Unfair business practices poison healthy markets: Predatory Pricing dumps goods briefly below cost purely to bankrup small corner competitors; Price Fixing cartels secretly conspire among rival bakeries or cement depots to jack up identical prices artificially; and Counterfeit knockoffs swap genuine brand medicines for chalk tablets—costing innocent lives!',
          'In contrast, principled firms embed Ethics into daily profit decisions AND Corporate Social Responsibility: zero toxic factory wastewater dumped into streams, fair prompt farmer payments, truthful NAFDAC/ARCON compliance, accessible complaint lines, and long-term community clinics or solar school labs that win lasting public admiration.',
        ],
      },
    ],
    typesList: [
      { name: 'Four Ethical Failure Areas in 4Ps', description: 'Product (unsafe materials, planned obsolescence), Price (drip fees, price-fixing cartels), Place (bribed shelf exclusion), Promotion (bait-and-switch, fake miracles).', example: 'Selling expired milk by wiping off batch ink with nail-polish remover is criminal fraud!' },
      { name: 'Environmental & Social Traps', description: 'Greenwashing fake eco-labels, child labour in mines/farms, manipulative scarcity timers ("ONLY 1 LEFT!" forever on websites).', example: 'Fake perpetual "2 hours remaining!" countdown clocks deceive online buyers.' },
      { name: 'Genuine CSR Initiatives', description: 'Bottle PET recycling plants, transparent ingredient sourcing, school ICT donations, disability-friendly bank ATMs.', example: 'Aligning CSR with core business skill maximizes sustained good.' },
    ],
    characteristics: [
      'Legal compliance sets only the bare MINIMUM floor; Marketing Ethics goes higher to protect vulnerable buyers willingly.',
      'True claims must hold verifiable proof BEFORE publication rather than apologizing after harm hits.',
      'Transparent net weights protect trust whenever rising input costs require downsizing packs.',
      'CSR charity programs ring hollow if a company simultaneously cheats workers or pollutes neighbours.',
    ],
    advantages: [
      'Honest reputation builds priceless generational goodwill, premium pricing resilience, and fierce loyalty.',
      'Proactive self-regulation avoids devastating FCCPC closures, ARCON fines, and viral social boycotts.',
      'Attracts ethical top talent, conscientious investors, and clean export retail partners.',
    ],
    disadvantages: [
      'Honest firms face short-term margin pressure competing against unscrupulous counterfeiters using cheap toxic fillers.',
      'Building real eco-friendly packaging and traceable safe supply chains raises immediate input costs.',
      'Transparent fine-print clarity occasionally looks less flashy beside shameless scammers’ "miracle" hype.',
    ],
    table: {
      title: 'Common Deceptive Marketing Tricks vs Ethical Practices',
      headers: ['Unethical Practice', 'How It Misleads Buyers', 'Honest Ethical Alternative'],
      rows: [
        ['Bait-and-Switch', 'Fake cheap ad stock -> push costly unit', 'Advertise only real in-stock prices clearly'],
        ['Drip Hidden Fees', 'Show ₦10k online -> force ₦14k at checkout', 'Show FULL landed total price upfront on screen 1'],
        ['Greenwashing', 'Empty "100% Green!" boast on plastic toxin', 'Verify real measurable recycled content/impact'],
        ['Deceptive Shrinkflation', 'Giant airy box hiding half missing biscuits', 'Proportionate pack size + bold legible net gram print'],
        ['Fake Miracle Claims', 'Photoshops claiming instant disease cures', 'Evidence-backed claims cleared by NAFDAC/ARCON'],
      ],
    },
    diagram: {
      title: 'Carroll’s Four-Level Corporate Social Responsibility Pyramid',
      ascii:
        '                     ╱  4. PHILANTHROPIC  ╲    (Scholarships, Community Health)\n' +
        '                   ╱────────────────────────╲\n' +
        '                 ╱   3. ETHICAL STANDARD     ╲  (Honest Ads, Safe Supply Chain)\n' +
        '               ╱──────────────────────────────╲\n' +
        '             ╱      2. LEGAL OBEDIENCE         ╲ (Taxes, NAFDAC, Labour Laws)\n' +
        '           ╱────────────────────────────────────╲\n' +
        '         ╱         1. ECONOMIC VIABILITY          ╲ (Honest Sustainable Profit)',
      description: 'Ethical integrity and full legal compliance must ground philanthropy rather than masking harm.',
    },
    workedExamples: [
      {
        problem: 'A clothing website advertises "Genuine Italian Leather Work Boots — ₦9,500 ONLY!" When shoppers reach checkout, the site forces a surprise ₦5,000 "Mandatory Box Fee" and ships cracked synthetic PVC boots labelled "PU Genuine Grade". Identify THREE ethical violations here.',
        steps: [
          '1. Material Misrepresentation / False Product Claim: Selling cheap flaking PVC synthetic as "Genuine Italian Leather" commits outright consumer fraud.',
          '2. Drip / Hidden Fee Pricing: Hiding a forced ₦5,000 surcharge past initial price tags misleads true total cost (~53% price jump!).',
          '3. Deceptive Jargon Manipulation ("PU Genuine Grade"): Confusing uninitiated shoppers using misleading pseudo-leather labels.',
        ],
        answer: 'Material misrepresentation (PVC sold as leather), Drip pricing hidden fees, and deceptive confusing label jargon.',
      },
      {
        problem: 'Explain why dumping toxic factory dye into a community river while donating ₦5 million worth of school notebooks fails genuine Corporate Social Responsibility (CSR).',
        steps: [
          'Check Carroll’s CSR Pyramid cleanly: Philanthropic notebook donations (Level 4) CANNOT excuse breaking Environmental Law (Level 2) and poisoning village fisheries (Level 3 Ethical duty)!',
          'Real CSR installs clean wastewater filtration FIRST—keeping rivers safe alongside community notebooks!',
        ],
        answer: 'Charity never cancels ongoing legal/environmental harm; genuine CSR obeys laws and stops pollution first.',
      },
    ],
    keyPoints: [
      'Marketing Ethics prioritizes truth, safety, and fairness beyond the bare minimum legal floor.',
      'Reject Bait-and-Switch, Drip hidden fees, Predatory price fixing, and fake Miracle health claims.',
      'Display honest net weights cleanly during Shrinkflation and avoid empty Slack-Fill cardboard boxes.',
      'Reject Greenwashing by backing eco-claims with verified, measurable sustainability practices.',
      'Build Corporate Social Responsibility cleanly atop safe products, legal compliance, fair wages, and community care.',
    ],
    topicSummary:
      'Truthful advertising, transparent pricing, safe honest packaging, and accountable Corporate Social Responsibility cultivate durable public trust and fair markets.',
    practiceQuestions: [
      { question: 'Explain "Bait-and-Switch" advertising with a brief Nigerian electronics example.', answer: 'Promoting a phantom bargain ("43-inch Smart TV ₦90,000!") solely to pull shoppers inside, immediately declaring it sold out, and pressuring them toward costly ₦320,000 units.', explanation: 'Deceptive customer lure banned under fair-trade rules.' },
      { question: 'Define "Greenwashing" and give one clear warning sign consumers can spot.', answer: 'Falsely branding harmful or ordinary polluting goods as eco-friendly via vague unverified green leaves or "100% Natural" slogans without real proof.', explanation: 'Ask for verifiable standards rather than green colours.' },
      { question: 'Contrast "Predatory Pricing" against legal "Price Penetration" during business launches.', answer: 'Penetration charges a sustainable low launch price to win fast long-term scale, whereas Predatory dumps below cost deliberately solely to drive rivals bankrupt before monopolizing high prices.', explanation: 'Predatory dumping hurts fair competition.' },
      { question: 'How does "Drip Pricing" frustrate e-commerce and travel booking customers?', answer: 'Hiding mandatory taxes, booking, or packaging surcharges until the very final payment screen misleads shoppers comparing advertised base prices.', explanation: 'Ethical transparency states all-in prices early.' },
      { question: 'State all four levels of Carroll’s CSR Pyramid from base upward.', answer: '1. Economic (profitable survival), 2. Legal (obey laws), 3. Ethical (do fair right beyond law), 4. Philanthropic (community giving).', explanation: 'Foundational framework for corporate citizenship.' },
      { question: 'Why is ethical clarity even MORE valuable in the social media era than 40 years ago?', answer: 'Unhappy deceived buyers instantly broadcast photo/video proof of fake creams or damaged deliveries across WhatsApp and X, permanently collapsing brand credibility overnight.', explanation: 'Honesty protects long-term survival.' },
    ],
  },
  {
    id: 'sss-marketing-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'Third Term',
    order: 21,
    title: 'Consumer Rights & Redress Bodies',
    summary:
      'Eight Universal Consumer Rights (Safety, Informed, Choose, Heard, Basic Needs, Redress, Consumer Education, Healthy Environment), Caveat Emptor vs Statutory Protections, and Nigerian Regulatory Watchdogs (FCCPC, NAFDAC, SON, CBN Consumer Protection, ARCON, NCC).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Gone are the ruthless days of "Caveat Emptor" ("Buyer Beware—if you fail to spot tampered brake pads or fake malaria syrup inside the market, tough luck!"). Under Nigeria’s modern Federal Competition and Consumer Protection Act alongside tough watchdogs like FCCPC, NAFDAC, and SON, every citizen carries enforceable legal rights to safe goods, honest receipts, and real cash redress!',
    definitions: [
      { term: 'Consumerism', meaning: 'Organized civic, legal, and educational movement empowering buyers against unsafe products, deceptive ads, price gouging, and defective services.' },
      { term: 'Caveat Emptor vs Caveat Venditor', meaning: 'CAVEAT EMPTOR ("Let the Buyer Beware") placed all inspection burden unfairly on buyers; modern CAVEAT VENDITOR ("Let the Seller Beware") legally holds producers & sellers liable for hidden defects!' },
      { term: 'FCCPC (Federal Competition & Consumer Protection Commission)', meaning: 'Nigeria’s premier federal consumer watchdog (formerly CPC)—investigating defective goods, "No Refund/No Exchange" illegal shop signs, utility overbilling, and anti-competitive cartels!' },
      { term: 'NAFDAC & SON Mandates', meaning: 'NAFDAC (National Agency for Food and Drug Administration and Control) polices food, water, drugs, and cosmetics; SON (Standards Organisation of Nigeria) enforces physical industrial specs (steel bars, cables, gas cylinders, tyres) via MANCAP/SONCAP!' },
      { term: 'Right to Redress', meaning: 'Consumer’s statutory right to receive fair repair, replacement, or full cash refund whenever purchased goods prove defective or fail advertised promises!' },
    ],
    formulas: [
      { label: 'Eight Universal Consumer Rights Checklist', expression: '1. Basic Needs • 2. Safety • 3. Be Informed • 4. Choose Freely\n5. Be Heard • 6. Fair Redress • 7. Consumer Education • 8. Healthy Environment!', notes: 'Wait: "No Goods Bought Can Ever Be Returned" wall signs are INVALID under Nigerian FCCPC law on defective goods!' },
      { label: 'Nigerian Watchdog Fast-Match', expression: 'Food/Drugs/Cosmetics ─▶ NAFDAC  │  Cables/Cement/Tyres ─▶ SON  │  Refunds/Cartels ─▶ FCCPC  │  Banks ─▶ CBN  │  Telecoms ─▶ NCC!', notes: 'Wait: knowing WHICH Nigerian regulator handles WHICH grievance saves hours and wins exam marks cleanly!' },
    ],
    sections: [
      {
        heading: 'Eight Fundamental Consumer Rights & Civic Responsibilities',
        paragraphs: [
          'Every citizen—rural grandmother or urban student—holds Eight Universal Consumer Rights recognized globally and mirrored in Nigeria’s Federal Competition and Consumer Protection Act (FCCPA 2018): Safety from exploding gas cylinders or fake syrup; Clear Honest Information (prices, expiry, side effects); Free Choice without forced monopoly bundling; Right to be Heard by complaints desks and regulators; Prompt Redress (refund/repair/swap); Consumer Education against tricks; Basic Essentials access; and a Safe Healthy Environment.',
          'Rights pair cleanly with Consumer Responsibilities: ALWAYS collect stamped receipts/invoices, check NAFDAC registration & expiry dates before opening packets, store medicines properly, read warranty cards before signing, and report bad scams to regulators instead of staying silent!',
        ],
      },
      {
        heading: 'Navigating Nigeria’s Consumer Protection Agencies Cleanly',
        paragraphs: [
          'Nigeria empowers clear sector specialists: NAFDAC sweeps uncertified bottled water, toxic skincare mercury creams, and fake pharmaceuticals off shelves (letting buyers verify codes cleanly); SON inspects imported copper wires, tyres, LPG cylinders, and domestic cement factories under MANCAP/SONCAP stamps; NCC guards MTN/Airtel/Glo airtime deductions and unsolicited SMS spam (`2442 DO NOT DISTURB`!); CBN Consumer Protection resolves unresolved bank ATM/transfer debits past 2 weeks; and FCCPC cracks down nationwide against abusive shop signs ("No Refund!"), exploitative loan-app harassment, and airline delays.',
          'Smart shoppers escalate methodically: keep receipt & defect photo -> complain politely first to shop/bank Customer Care taking a Ticket ID -> escalate after deadline straight to FCCPC, CBN, NCC, or NAFDAC portals!',
        ],
      },
    ],
    typesList: [
      { name: 'Consumer Watchdog Directory', description: 'FCCPC (general goods, refunds, fair competition), NAFDAC (foods/drugs/cosmetics), SON (electrical/building/industrial specs), CBN Consumer Dept (banks), NCC (telecoms).', example: 'CBN mandates auto-reversal timelines on failed ATM cash dispenses!' },
      { name: 'Illegal Retail Clauses Invalidated', description: '"No Refund After Payment", "Goods Sold in Good Condition" covering hidden factory flaws, hidden compulsory service surcharges.', example: 'Faulty electronics bought unknowingly damaged MUST be repaired, swapped, or refunded!' },
      { name: 'Five Citizen Habits Against Scams', description: 'Keep dated receipts, inspect NAFDAC/expiry seals, read warranty durations, check full landed cost before tapping PIN, escalate written tickets.', example: 'Screenshots + receipts form invincible evidence during FCCPC mediation.' },
    ],
    characteristics: [
      'Modern law flipped burden largely from Caveat Emptor ("buyer beware") to Caveat Venditor ("seller guarantees merchantable fitness").',
      'Blanket "No Refund/No Exchange" posters CANNOT erase statutory liability for broken or misdescribed goods under FCCPA.',
      'Sector-specific regulators (NAFDAC, SON, NCC, CBN, ARCON) complement broad FCCPC enforcement.',
      'Written receipts, screenshots, and ticket reference numbers unlock rapid regulator intervention.',
    ],
    advantages: [
      'Saves thousands of innocent lives every year by removing killer fake syrups and sub-standard electrical wiring.',
      'Forces lazy customer-care teams to honour lawful refunds and failed bank-alert reversals.',
      'Levels competition cleanly so honest quality producers aren’t ruined by toxic shortcuts.',
    ],
    disadvantages: [
      'Many everyday Nigerian shoppers stay unaware of FCCPC/CBN/NCC escalation portals, letting cheats escape.',
      'Overburdened inspection squads struggle to police massive sprawling informal open markets 24/7.',
      'Fake counterfeit stickers mimic real NAFDAC/SON stamps unless verified digitally.',
    ],
    table: {
      title: 'Nigerian Consumer Protection Agencies Quick Matrix',
      headers: ['Agency', 'Sector Jurisdiction', 'Concrete Issue Handled'],
      rows: [
        ['FCCPC', 'Cross-sector competition & general retail', 'Broken electronics refunds, airline delays, cartels, unfair terms'],
        ['NAFDAC', 'Foods, bottled water, medicines, cosmetics', 'Fake/expired drugs, unhygienic sachet water, toxic creams'],
        ['SON', 'Industrial & physical consumer hardware', 'Substandard electric cables, cement, gas cylinders, fake tyres'],
        ['CBN Consumer Dept', 'Commercial banks, microfinance & fintech', 'Unreversed failed ATM/POS debits, hidden bank charges'],
        ['NCC', 'Mobile telecom networks & ISPs', 'Illegal data drain, unsolicited caller tunes, poor call routing'],
      ],
    },
    diagram: {
      title: 'Four-Step Escalation Ladder When Cheated by a Vendor',
      ascii:
        '[1. Collect Evidence: Receipt + Defect Photo + Chats]\n' +
        '         │\n' +
        '         ▼\n' +
        '[2. Report Politely to Vendor / Bank Ticket (Keep Ref #)]\n' +
        '         │  (If Ignored Past Deadline / Unfair Refusal)\n' +
        '         ▼\n' +
        '[3. Escalate Free to Sector Regulator: FCCPC / CBN / NCC / NAFDAC] ──▶ [4. Fair Redress / Refund!]',
      description: 'Documented ticket numbers turn helpless shouting arguments into swift regulator-backed refunds.',
    },
    workedExamples: [
      {
        problem: 'A student buys a sealed blender at an Abuja store, opens it at home to find the motor sparks violently and refuses to spin. Returning the next day with her receipt, the shop manager points rudely at a wall sign: "Goods Sold Cannot Be Returned or Refunded!" Identify (a) TWO consumer rights violated, (b) why that wall sign lacks legal validity, and (c) the exact agency to report to.',
        steps: [
          '(a) Rights Violated: Right to Safety (sparking electrical hazard!) and Right to Fair Redress (refund/swap/repair on a factory defect!).',
          '(b) Legal Flaw: Under Nigeria’s Federal Competition and Consumer Protection Act (FCCPA), sellers CANNOT waive implied warranty of merchantable quality—blanket "No Refund" notices do NOT shield defective goods!',
          '(c) Exact Agencies: Report first to FCCPC (Federal Competition & Consumer Protection Commission) with receipt & defect video (and SON if unsafe substandard plug!).',
        ],
        answer: 'Violates Right to Safety & Redress; blanket "No Refund" signs are invalid for defective goods under FCCPA; escalate to FCCPC (and SON).',
      },
      {
        problem: 'Route each grievance directly to the single best Nigerian agency: (1) Failed ₦50,000 POS bank debit unreversed after 14 days, (2) Suspected chalk-filled malaria tablets at a chemist, (3) Thin substandard copper house-wiring overheating inside walls.',
        steps: [
          '(1) Unreversed bank debit -> CBN Consumer Protection Department (or FCCPC).',
          '(2) Counterfeit malaria tablets -> NAFDAC.',
          '(3) Substandard house-wiring cables -> SON (Standards Organisation of Nigeria).',
        ],
        answer: '(1) CBN Consumer Protection, (2) NAFDAC, (3) SON.',
      },
    ],
    keyPoints: [
      'Every consumer holds 8 Universal Rights including Safety, Informed Choice, Be Heard, Redress, and Healthy Environment.',
      'Modern law enforces Caveat Venditor ("seller beware")—holding manufacturers/vendors accountable for faulty or unsafe goods.',
      'Blanket "No Refund" store posters cannot legally defeat statutory Right to Redress on factory-defective items.',
      'Know Nigerian watchdogs: FCCPC (general/refunds), NAFDAC (foods/drugs), SON (industrial hardware), CBN (banks), NCC (telecoms).',
      'Carry consumer responsibilities seriously: preserve receipts, inspect expiry dates, and escalate ticket numbers cleanly.',
    ],
    topicSummary:
      'Understanding universal consumer rights, statutory vendor liability, and Nigeria’s specialized regulatory bodies empowers buyers to insist on safe products and fair redress.',
    practiceQuestions: [
      { question: 'List any five of the Eight Universal Consumer Rights.', answer: 'Right to Safety, Right to be Informed, Right to Choose, Right to be Heard, and Right to Redress (plus Basic Needs, Consumer Education, Healthy Environment).', explanation: 'Recognized globally and echoed in Nigeria’s FCCPA.' },
      { question: 'Contrast "Caveat Emptor" against "Caveat Venditor".', answer: 'Caveat Emptor warns "Let the Buyer Beware" (placing risk on shoppers), while modern Caveat Venditor establishes "Let the Seller Beware" (holding sellers strictly liable for hidden defects/misrepresentation).', explanation: 'Foundation of modern product liability.' },
      { question: 'Match each Nigerian agency to its core duty: FCCPC, NAFDAC, SON.', answer: 'FCCPC: Fair competition, pricing & consumer refunds across markets; NAFDAC: Food, bottled water, medicines & cosmetics safety; SON: Industrial building, electrical & hardware product standards.', explanation: 'Three pillars of Nigerian consumer safety.' },
      { question: 'If a Nigerian bank ignores an unresolved failed ATM/transfer debit dispute beyond CBN timelines, which two bodies can the customer escalate to?', answer: 'CBN Consumer Protection Department and FCCPC.', explanation: 'Keep transaction reference and complaint ticket numbers.' },
      { question: 'Explain three personal habits consumers must practise to protect themselves before complaining.', answer: 'Always demand and save dated receipts/invoices, check NAFDAC codes and expiry dates before opening seals, and verify full price/warranty terms before payment.', explanation: 'Rights work best alongside vigilance.' },
      { question: 'Why is a store’s "NO REFUND AFTER PURCHASE" sticker invalid when selling a dead-on-arrival kettle?', answer: 'Nigeria’s FCCPA guarantees implied merchantable quality and fitness for purpose—shop notices cannot legally strip statutory consumer redress rights on defective goods.', explanation: 'Sellers must repair, replace, or refund.' },
    ],
  },
  {
    id: 'sss-marketing-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'Third Term',
    order: 22,
    title: 'Sales Budgeting & Profit Tracking',
    summary:
      'Sales Forecasting & Budgets, Fixed vs Variable Marketing Costs, Gross Profit vs Net Profit Margins, Return on Marketing Investment (ROMI), Customer Acquisition Cost (CAC) vs CLV, and Marketing Audit variance checks.',
    readMinutes: 17,
    notes: [],
    introduction:
      'High sales volume can easily mask silent financial bleeding! A clothing shop boasting "₦20 million monthly sales" still goes broke if heavy influencer fees, discounts, shop rent, and uncollected credit leave negative Net Profit! Serious marketers speak finance fluently: building realistic Sales Budgets, tracking Gross vs Net Margins, calculating Return on Marketing Investment (ROMI), and monitoring CAC cleanly.',
    definitions: [
      { term: 'Sales Budget vs Marketing Budget', meaning: 'SALES BUDGET forecasts projected unit volumes and Naira sales targets per product/region; MARKETING BUDGET allocates planned cash ceilings across ads, reps, promos, and logistics needed to hit that target!' },
      { term: 'Gross Profit vs Net Profit', meaning: 'GROSS PROFIT = Net Sales Revenue minus Cost of Goods Sold (COGS—what stock cost to buy/make); NET PROFIT = Gross Profit minus ALL Operating & Marketing Expenses (rent, salaries, ads, diesel, interest)!' },
      { term: 'ROMI (Return on Marketing Investment)', meaning: 'Measures net financial return earned directly from campaign spend: `[(Incremental Gross Profit − Marketing Cost) ÷ Marketing Cost] × 100%`!' },
      { term: 'Customer Acquisition Cost (CAC)', meaning: 'Total marketing + sales money divided by new paying customers won during that period (`Total Sales/Ad Spend ÷ New Customers Acquired`).' },
      { term: 'Budget Variance Analysis', meaning: 'Comparing Actual monthly sales/expenses cleanly against Budgeted plans (`Actual − Budget`), flagging Favourable (+) or Adverse (−) gaps immediately for fast corrective action!' },
    ],
    formulas: [
      { label: 'Core Income Statement Ratios', expression: 'Gross Profit = Revenue − COGS   ──▶   Gross Margin % = (Gross Profit ÷ Revenue) × 100%\nNet Profit = Gross Profit − Operating & Ad Expenses   ──▶   Net Margin % = (Net Profit ÷ Revenue) × 100%', notes: 'Wait: ALWAYS distinguish Gross Margin (product markup power) from Net Margin (true bottom-line survival)!' },
      { label: 'Marketing Efficiency Metrics', expression: 'CAC = Total Marketing Spend ÷ New Customers Won\nROMI % = [(Incremental Margin Generated − Campaign Spend) ÷ Campaign Spend] × 100%!', notes: 'Healthy growing businesses aim for CLV at least ≥ 3 × CAC!' },
    ],
    sections: [
      {
        heading: 'Setting Marketing Budgets & Tracking True Margins',
        paragraphs: [
          'Businesses budget ads using four main approaches: Affordable Method (spending whatever cash sits leftover—terrible during downturns when visibility matters most!), Percentage-of-Sales (fixed say 5% of last year’s turnover—simple yet cuts ads just when sales drop!), Competitive-Parity (matching rivals), and the gold-standard Objective-and-Task Method ("Define exact target—say 5,000 new Enugu trial packs—map exact radio, sampling & rep costs needed!").',
          'Once cash moves, disciplined tracking monitors BOTH Gross Margin (did raw cocoa or transport inflation eat our factory markup?) and Net Profit Margin (did bloated sales travel or flashy un-tracked promos swallow our Gross Profit?).',
        ],
      },
      {
        heading: 'Calculating ROMI, CAC & Acting on Budget Variances',
        paragraphs: [
          'Imagine spending ₦500,000 on an Easter campaign that boosts revenue by ₦2,000,000 at a 40% Gross Margin: many beginners brag "4× return!", forgetting stock COGS cost ₦1,200,000! True Incremental Gross Profit = ₦800,000; minus ₦500,000 ad cost leaves ₦300,000 net gain -> True ROMI = (₦300,000 ÷ ₦500,000) × 100% = +60% positive return!',
          'Monthly Variance Reports compare Budgeted vs Actual sales branch-by-branch: if Kano beats target by +15% (Favourable) while Port Harcourt misses by −22% (Adverse), managers investigate Port Harcourt swiftly—stock-out? Rival discount? Unmotivated rep?—before the quarter ends.',
        ],
      },
    ],
    typesList: [
      { name: 'Four Budgeting Methods', description: 'Objective-and-Task (BEST—ties cost straight to measurable goals), % of Sales, Competitive-Parity, Affordable leftovers.', example: 'Avoid cutting 100% of ads blindly under "Affordable" panic!' },
      { name: 'Cost Classification in Sales', description: 'COGS (direct goods bought/made), Fixed Overheads (shop rent, base salaries), Discretionary Marketing (ads, promos, PR).', example: 'Commission shifts variably with revenue while store lease stays fixed.' },
      { name: 'Key Financial Red Flags', description: 'CAC > CLV (losing money on every new buyer!), falling Gross Margin %, rising uncollected credit Debtors!', example: '"Profitable on paper" fails if credit customers never actually transfer cash!' },
    ],
    characteristics: [
      'Objective-and-Task budgeting aligns spending strictly to clear growth goals instead of backward past percentages.',
      'ROMI evaluates marketing profitability using Incremental GROSS PROFIT—not raw top-line revenue alone!',
      'Healthy sustainable companies maintain CLV ≥ 3 × CAC.',
      'Favourable sales variances celebrate wins to copy; Adverse variances pinpoint urgent branch/channel fixes early.',
    ],
    advantages: [
      'Eliminates emotional vanity spending on expensive campaigns lacking measurable incremental profit.',
      'Catches creeping COGS supplier hikes or excessive rep travel bloat within 30 days instead of year-end shock.',
      'Impresses commercial banks and investors reviewing transparent unit economics (CAC vs CLV).',
    ],
    disadvantages: [
      'Long-term brand awareness ads (TV/PR) take 6–12 months to lift sales, looking falsely weak on short 2-week ROMI snapshots!',
      'External fuel/exchange shocks can render tight January annual forecasts obsolete by June unless re-forecast quarterly.',
      'Over-cutting field research/training purely to save budget hurts future pipeline silently.',
    ],
    table: {
      title: 'Budgeting & Profit Metrics Summary Sheet',
      headers: ['Metric / Method', 'Formula / Principle', 'Healthy Target / Meaning'],
      rows: [
        ['Objective-and-Task Budget', 'Goals -> Needed Tasks -> Exact Costs', 'Most disciplined forward-looking budget method'],
        ['Gross Profit Margin', '(Revenue − COGS) ÷ Revenue × 100%', 'Covers operating overheads + net profit cleanly'],
        ['Net Profit Margin', 'Net Profit ÷ Revenue × 100%', 'True bottom-line naira kept per ₦100 sales'],
        ['Customer Acquisition Cost (CAC)', 'Campaign Spend ÷ New Buyers Won', 'Must stay well below Customer Lifetime Value (CLV)'],
        ['True ROMI %', '[(Incr. Gross Profit − Ad Spend) ÷ Ad Spend] × 100%', 'Positive >0% proves incremental profit after stock cost!'],
      ],
    },
    diagram: {
      title: 'From Top-Line Sales Revenue Down to True Net Profit',
      ascii:
        '  Total Sales Revenue (₦1,000,000)\n' +
        '    − Cost of Goods Sold / Factory Input (₦600,000)\n' +
        '  ══════════════════════════════════════════════════\n' +
        '  = GROSS PROFIT (₦400,000  ──▶ 40% Gross Margin)\n' +
        '    − Ads, Sales Salaries, Rent & Logistics (₦250,000)\n' +
        '  ══════════════════════════════════════════════════\n' +
        '  = TRUE NET PROFIT (₦150,000 ──▶ 15% Net Margin!)',
      description: 'Tracing every naira down past COGS and marketing overheads prevents confusing high turnover with real profit.',
    },
    workedExamples: [
      {
        problem: 'A Nigerian boutique records ₦2,500,000 monthly Revenue with ₦1,500,000 Cost of Goods Sold (COGS), ₦300,000 shop rent/utilities, and ₦200,000 digital ads/sales wages. Calculate (a) Gross Profit & Gross Margin %, (b) Net Profit & Net Margin %, and (c) Customer Acquisition Cost (CAC) if those ₦200,000 marketing costs brought in 80 brand-new buyers.',
        steps: [
          '(a) Gross Profit = ₦2,500,000 − ₦1,500,000 = ₦1,000,000; Gross Margin % = (₦1,000,000 ÷ ₦2,500,000) × 100% = 40.0%.',
          '(b) Total Operating Expenses = ₦300,000 + ₦200,000 = ₦500,000; Net Profit = ₦1,000,000 − ₦500,000 = ₦500,000; Net Margin % = (₦500,000 ÷ ₦2,500,000) × 100% = 20.0%.',
          '(c) CAC = ₦200,000 ÷ 80 new buyers = ₦2,500 per acquired customer.',
        ],
        answer: '(a) ₦1,000,000 (40%); (b) ₦500,000 (20%); (c) CAC = ₦2,500/buyer.',
      },
      {
        problem: 'Compute true ROMI % if a ₦250,000 billboard promo generates ₦1,000,000 of incremental extra sales on shoes carrying a 35% Gross Margin.',
        steps: [
          'Incremental Gross Profit (after shoe cost!) = ₦1,000,000 × 35% = ₦350,000.',
          'Net Gain after Ad Spend = ₦350,000 − ₦250,000 = +₦100,000.',
          'ROMI % = (₦100,000 ÷ ₦250,000) × 100% = +40.0% positive return!',
        ],
        answer: 'True ROMI = +40.0% (note that subtracting COGS prevented exaggerating 400%!).',
      },
    ],
    keyPoints: [
      'Sales Budgets forecast revenue; Objective-and-Task Marketing Budgets allocate realistic spend to achieve specific targets.',
      'Gross Profit deducts Cost of Goods Sold (COGS); Net Profit deducts rent, salaries, logistics, and ad expenses too.',
      'Evaluate campaigns accurately using Gross-Profit-adjusted ROMI % rather than raw vanity sales revenue.',
      'Monitor Customer Acquisition Cost (CAC) steadily below Customer Lifetime Value (CLV ≥ 3× CAC).',
      'Monthly Variance reports spot regional branch shortfalls swiftly before cashflow crises build.',
    ],
    topicSummary:
      'Disciplined sales forecasting, Objective-and-Task budgeting, margin tracking, and true ROMI/CAC analysis protect bottom-line profitability across every marketing campaign.',
    practiceQuestions: [
      { question: 'Differentiate between Gross Profit and Net Profit in a retail store ledger.', answer: 'Gross Profit is Revenue minus direct Cost of Goods Sold (COGS); Net Profit subtracts ALL remaining operating, rent, staff, and marketing expenses from Gross Profit.', explanation: 'High gross profit still fails if overhead wastes cash.' },
      { question: 'Why is Objective-and-Task Budgeting widely rated stronger than Percentage-of-Sales Budgeting?', answer: 'Objective-and-Task calculates exact costs needed to hit future growth goals, whereas Percentage-of-Sales stupidly slashes ads right when falling sales need promotion most!', explanation: 'Ties spend directly to strategic milestones.' },
      { question: 'Compute CAC if a company spends ₦180,000 on flyers and reps and signs 60 new paying subscribers.', answer: '₦3,000 per new customer.', explanation: '₦180,000 ÷ 60 = ₦3,000.' },
      { question: 'A bakery hits ₦800,000 actual January sales against a ₦1,000,000 budget. State the exact Variance and classify it Favourable or Adverse.', answer: '−₦200,000 Adverse sales variance.', explanation: 'Actual fell 20% short of target—needs immediate review.' },
      { question: 'Calculate true ROMI % if a ₦100,000 WhatsApp promo yields ₦400,000 extra sales on cosmetics carrying a 50% Gross Margin.', answer: '+100% ROMI.', explanation: 'Incr. Gross Profit = ₦400k × 50% = ₦200k; (₦200k − ₦100k) ÷ ₦100k = 100%.' },
      { question: 'Explain the healthy relationship benchmark between Customer Lifetime Value (CLV) and Acquisition Cost (CAC).', answer: 'CLV should substantially exceed CAC (typically CLV ≥ 3 × CAC) so customers comfortably repay acquisition costs and drive net profit.', explanation: 'If CAC exceeds CLV, fast growth accelerates bankruptcy!' },
    ],
  },
  {
    id: 'sss-marketing-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'Third Term',
    order: 23,
    title: 'Entrepreneurship in Sales/Branding',
    summary:
      'Marketing-led Entrepreneurship (spotting unmet local market gaps), Lean MVP Validation before heavy capital, Crafting Memorable Brand Identity & Storytelling, Unique Value Proposition (UVP), Freelance/Agency & Retail Scaling, and Nigerian CAC/SME setup.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Millions of young Nigerian graduates launch businesses copying whatever sold well next door ("three identical boutiques on one street!")—without testing whether buyers actually need them or building a distinctive brand! Marketing-led Entrepreneurship flips that failure script: hunt frustrating everyday pain points FIRST, test cheap Minimum Viable Products (MVPs), build crisp memorable brand identity, and scale sustainably!',
    definitions: [
      { term: 'Marketing-Led Entrepreneur', meaning: 'Founder who identifies underserved customer frustrations BEFORE investing factory cash, validates willingness to pay cleanly, and builds a memorable brand promise around solving that exact gap.' },
      { term: 'Minimum Viable Product (MVP)', meaning: 'Cheapest, fastest functional test version of a new product/service launched quickly to real paying buyers to validate demand before spending millions on packaging dies or shops!' },
      { term: 'Brand Identity & Brand Storytelling', meaning: 'Complete visual/verbal toolkit—memorable name, logo, colour palette, tone of voice, and honest founder mission story making strangers trust and remember your startup!' },
      { term: 'Bootstrapping vs Equity Funding', meaning: 'BOOTSTRAPPING grows patiently reinvesting early customer sales cash without selling ownership shares; EQUITY/GRANT funding exchanges partial shares or awards prizes (e.g., Tony Elumelu Foundation / BOI) for fast expansion!' },
      { term: 'CAC Registration & Formalization', meaning: 'Registering your Business Name or Ltd Company legally with Nigeria’s Corporate Affairs Commission (CAC) plus bank account, TIN, and NAFDAC/Trademark protection so supermarkets and banks take your startup seriously!' },
    ],
    formulas: [
      { label: 'Lean Startup Marketing Loop', expression: 'Spot Real Pain Point ─▶ Launch Small Cheap MVP ─▶ Listen & Measure Real Cash Sales ─▶ Iterate / Scale Brand!', notes: 'Wait: polite praise from friends means zero—strangers willingly paying cash proves true Market Validation!' },
      { label: 'UVP One-Line Brand Pitch Formula', expression: 'We help [TARGET AUDIENCE] solve [PAINFUL PROBLEM] using [UNIQUE SOLUTION], unlike [OLD SLOW WAY]!', notes: 'Sharp clarity sells effortlessly across business cards, WhatsApp bios, and investor rooms!' },
    ],
    sections: [
      {
        heading: 'Finding Market Gaps & Validating MVPs Without Losing Savings',
        paragraphs: [
          'Great entrepreneurs look sharply at everyday friction: dirty waiting times, stone-filled market beans, patchy dry-season spices, late tailor deliveries, or intimidating school tech portals. Instead of renting an expensive Lekki showroom on Day 1, validate a Lean MVP cleanly: sell 50 sealed trial jars of clean stone-free blended spice across estate WhatsApp groups and local salons FIRST! If strangers re-order cheerfully twice, you proved real Product-Market Fit safely.',
          'Crucially, keep personal wallet cash completely separated from business revenue right from Week 1: pay yourself a modest fixed salary, track every ingredient cost, and reinvest net profits systematically.',
        ],
      },
      {
        heading: 'Building Brand Authority, Formal Registration & Career Paths',
        paragraphs: [
          'Marketing skills unlock both thriving own-brand ventures AND lucrative B2B service entrepreneurship right out of secondary school or university: Social Media Management agencies for local doctors, DTP Packaging/Branding studios, E-commerce Dropshipping & Fulfillment, Affiliate/Commission brokerage, Event Management, and Clean-Food Agro-Processing!',
          'Scale cleanly from side hustle into respected Nigerian enterprise by registering early with the Corporate Affairs Commission (CAC), opening a clean corporate bank account, locking Trademarks on winning brand names, safeguarding NAFDAC/SON quality, and letting happy customers’ word-of-mouth power growth.',
        ],
      },
    ],
    typesList: [
      { name: 'Low-Capital Marketing Ventures', description: 'Digital Brand & Social Agency, Packaged Agro-Snacks (groundnuts/kulikuli/hibiscus), Thrift/Fashion Curation, B2B Commission Sales.', example: 'Packaged clean sealed kulikuli in branded jars sells for 3× roadside open bowls!' },
      { name: 'Brand Identity Kit Basics', description: 'Short distinct name, scalable vector logo, 2 consistent brand colours, consistent tone, clear UVP tagline.', example: 'Consistency turns tiny Instagram pages into unforgettable household names.' },
      { name: 'Nigerian Startup Support Channels', description: 'CAC Business Name portal, SMEDAN training, Bank of Industry (BOI) loans, Tony Elumelu Foundation grants.', example: 'Formal CAC + separate corporate account is prerequisite #1 for nearly all grants!' },
    ],
    characteristics: [
      'Successful founders fall in love with the CUSTOMER’S PROBLEM—never stubbornly with a flawed initial product!',
      'Real paying pre-orders validate ideas cleanly whereas polite compliments from aunts/friends do not.',
      'Distinct packaging, reliable delivery speed, and crisp brand identity lift ordinary commodities out of brutal price wars.',
      'Strict separation of personal spending from business working capital prevents silent SME collapse.',
    ],
    advantages: [
      'Lean MVP testing prevents bankrupting family savings on unwanted factory gear or unsold leases.',
      'Strong personal branding and honest delivery build repeat client referrals at zero extra ad spend.',
      'Formal CAC + NAFDAC certification unlocks supermarket chains, corporate supply tenders, and grants.',
    ],
    disadvantages: [
      'Mixing business daily cash directly into personal weekend outings drains working capital silently.',
      'Expanding prematurely with heavy bank debt before confirming repeat buyer retention breaks young firms.',
      'Copying competitors identically without differentiation traps startups into race-to-the-bottom price cutting.',
    ],
    table: {
      title: 'Amateur Copycat Hustle vs Marketing-Led Startup',
      headers: ['Stage', 'Amateur Copycat Hustle', 'Marketing-Led Startup'],
      rows: [
        ['Idea Choice', 'Opens 5th identical shop blindly', 'Interviews buyers; validates genuine pain gap'],
        ['Launch Spend', 'Sinks all savings in fancy rent Day 1', 'Tests lean MVP batch fast with minimal cash'],
        ['Identity', 'Unlabelled nylon pack; "DM for price"', 'Crisp name, clean sealed pack, UVP & clear price'],
        ['Bookkeeping', 'Spends straight from daily pocket cash', 'Separate business bank account + margin ledger'],
        ['Growth Path', 'Stuck locally on luck alone', 'CAC registered, NAFDAC compliant & CRM referrals'],
      ],
    },
    diagram: {
      title: 'Marketing-Led Startup Validation Roadmap',
      ascii:
        '[1. Spot Pain Gap] ─▶ [2. Craft Clear UVP & MVP] ─▶ [3. Test Real Paying Strangers]\n' +
        '                                                                │\n' +
        '  [5. Scale Channels & CRM] ◀── [4. Refine + CAC/Brand Seal] ◀──┘ (Repeat Orders Proven!)',
      description: 'Validating actual paid re-orders before heavy scaling slashes new business failure rates dramatically.',
    },
    workedExamples: [
      {
        problem: 'Ada wants to start a roasted plantain & spiced cashew snack business with ₦120,000 savings instead of renting an expensive shop immediately. Walk her cleanly through a Lean MVP launch, UVP tagline, and three formal steps before pitching big supermarkets.',
        steps: [
          'Lean MVP Test (Week 1–2): Spend just ~₦30,000 roasting clean batches sealed in neat zip pouches with printed labels; test-sell directly to nearby office complexes and campus hostels to verify real paid re-orders and taste tweaks!',
          'UVP Pitch: "We help busy Abuja office workers snack clean with zero-oil crunchy Nigerian cashews & spiced plantain—ready in sealed desk-tidy packs!"',
          'Formal Supermarkets Steps: (1) Register Business Name with CAC + separate business account; (2) Secure NAFDAC SME snack certification + barcode/expiry stamps; (3) Trademark winning brand logo!',
        ],
        answer: 'Validate ₦30k MVP office/campus sales -> refine UVP -> formalize CAC, NAFDAC & Trademark for supermarket scaling.',
      },
      {
        problem: 'Why do so many profitable-looking young Nigerian micro-businesses suddenly run out of restocking cash after six months despite brisk sales?',
        steps: [
          'Root Cause: Co-mingling working capital with personal living expenses ("eating the capital + confusing cash inflow with net profit" alongside unrecorded credit sales)!',
          'Fix: Track COGS + expenses cleanly, separate business accounts, and limit owner pay to a fixed realistic draw.',
        ],
        answer: 'Mixing personal expenses with business revenue ("eating seed capital") plus untracked credit sales.',
      },
    ],
    keyPoints: [
      'Marketing-led entrepreneurs uncover real unmet customer problems BEFORE investing heavy savings.',
      'Use small cheap Minimum Viable Products (MVPs) to prove real cash demand from strangers early.',
      'Build distinct Brand Identity, crisp One-Line UVP positioning, and reliable customer service.',
      'Keep business accounts strictly separate from personal spending and formalize early with CAC, TIN, and NAFDAC.',
      'Marketing expertise unlocks rewarding entrepreneurial careers across product brands, digital agencies, and B2B consulting.',
    ],
    topicSummary:
      'Pairing customer-first MVP validation with distinct branding, disciplined bookkeeping, and formal CAC/NAFDAC compliance equips youth to launch resilient enterprises.',
    practiceQuestions: [
      { question: 'Define a Minimum Viable Product (MVP) and explain why it protects startup savings.', answer: 'A simple, low-cost first test version carrying core customer value sold early to verify genuine paid demand before committing heavy factory/lease capital.', explanation: 'Prevents expensive mistakes.' },
      { question: 'State two clear differences between Bootstrapping and raising Equity/Grant Startup Funding.', answer: 'Bootstrapping funds growth slowly from own savings and customer sales keeping 100% ownership; Equity/Grants inject outside capital fast in exchange for shared ownership or competitive selection.', explanation: 'Lean MVPs often start cleanly bootstrapped.' },
      { question: 'Why should an entrepreneur NEVER rely solely on compliments from best friends and siblings to confirm a business idea?', answer: 'Loved ones praise politely to spare your feelings, whereas unrelated strangers willingly pulling out cash prove real market value!', explanation: 'Money on the counter validates truth.' },
      { question: 'Name three formal Nigerian steps required to move a home food brand onto major supermarket shelves.', answer: 'CAC Business Name/Ltd registration + corporate bank account, NAFDAC food registration + clean expiry/batch labelling, and Trademark brand protection.', explanation: 'Supermarkets reject informal unlabelled goods.' },
      { question: 'Write a crisp One-Line Unique Value Proposition (UVP) for a mobile laundry pickup service targeting busy university students.', answer: 'We help busy hostel students reclaim exam study hours with 24-hour crisp wash-fold doorstep laundry at fixed semester pocket rates.', explanation: 'Target + Problem + Unique Solution clear.' },
      { question: 'Explain the danger of "eating your seed capital" in small retail entrepreneurship.', answer: 'Spending daily shop sales revenue casually on personal wants without separating Cost of Goods Sold leaves zero cash to restock shelves cleanly.', explanation: 'Maintain separate accounts and fixed personal draws.' },
    ],
  },
  {
    id: 'sss-marketing-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'Third Term',
    order: 24,
    title: 'Third Term WAEC Marketing Revision',
    summary:
      'Complete WAEC/NECO Marketing A1 Synthesis: Core Concept Distinctions (Selling vs Marketing, 4Ps vs 7Ps, Skimming vs Penetration, Push vs Pull, Advertising vs PR, IHIP Services, Channels, CRM), Applied Math (Break-Even, CPM, CLV, NPS, ROMI), and crisp essay structure.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Congratulations on mastering every module of SSS Marketing! Whether WAEC or NECO asks you to compare Selling vs Marketing, diagnose a failing service clinic using the 7Ps, compute Break-Even or CPM in Section B, recommend Intensive vs Exclusive coverage, or identify which Nigerian regulator protects consumers against fake expired tins—this master review ties every framework, formula, and real Nigerian brand example cleanly into A1 exam mastery!',
    definitions: [
      { term: 'Needs -> Wants -> Demands Chain', meaning: 'Basic felt deprivation (Need) shaped by culture (Want) backed cleanly by Naira buying power (Effective Demand).' },
      { term: 'Core Mix Pair (4Ps vs 7Ps)', meaning: 'Goods = Product, Price, Place, Promotion; Services add People, Process, Physical Evidence cleanly to counter IHIP traits!' },
      { term: 'STP Architecture', meaning: 'Segment (GDP-B: Geographic, Demographic, Psychographic, Behavioural) -> Target (Mass, Differentiated, Niche) -> Position (USP in buyers’ minds!).' },
      { term: 'IMC Promotion Distinctions', meaning: 'Advertising = long-term paid awareness; Sales Promo = urgent short-term buying bonus; PR/Publicity = high-trust unpaid news/goodwill; Personal Selling = 7-step consultative closing!' },
      { term: 'Redress & Ethics Regulators', meaning: 'FCCPC (general consumer refunds/cartels), NAFDAC (food/drugs/water), SON (industrial cables/cement/tyres), ARCON (ad ethics), CBN/NCC (banks/telecoms).' },
    ],
    formulas: [
      { label: 'Complete WAEC Marketing Math Formula Pack', expression: '1) Break-Even Units = Fixed Costs ÷ (Selling Price − Variable Cost/Unit)\n2) CPM = (Media Spend ÷ Audience Reached) × 1,000\n3) Re-Order Level = (Daily Usage × Lead Days) + Safety Buffer\n4) Net Promoter Score = % Promoters (9–10) − % Detractors (0–6)\n5) True ROMI % = [(Incremental Gross Profit − Ad Spend) ÷ Ad Spend] × 100%', notes: 'ALWAYS write the exact formula line FIRST before substituting Naira numbers cleanly!' },
      { label: 'High-Frequency Exam Contrast Grid', expression: 'Skimming (High Intro) vs Penetration (Low Intro)  │  Push (Trade Dealers) vs Pull (Consumer Ads)\nZero-Level Direct vs Two-Level Wholesale  │  Caveat Emptor vs Caveat Venditor!', notes: 'Pairing concrete Nigerian examples alongside definitions wins maximum A1 essay marks!' },
    ],
    sections: [
      {
        heading: 'Scoring Full Marks on WAEC/NECO Section B Essay Scenarios',
        paragraphs: [
          'WAEC Marketing questions love realistic mini-cases: a bakery facing sluggish sales, an airline losing repeat flyers, or a poultry entrepreneur planning festive expansion. Answer EVERY essay methodically using clear numbered points: (1) Define the core term sharply in one crisp sentence; (2) Apply it directly to the named business in the scenario; (3) Justify WHY it solves the exact problem ("cutting spoilage via plastic crates" or "building awareness via Hausa/Pidgin FM radio"); and (4) Show tidy formula steps with ₦ units on every numerical calculation!',
          'Watch carefully for common exam trap pairs: never write "Price is a way to spend money" (Price is the ONLY revenue-generating P!); never say "Passives count inside NPS subtraction" (only Promoters minus Detractors!); never advise Intensive convenience kiosks for luxury Swiss watches; and never forget the extra 3 Service Ps (People, Process, Physical Evidence) whenever a question features schools, banks, clinics, salons, or hotels!',
        ],
      },
      {
        heading: 'Cross-Term Master Integration Map',
        paragraphs: [
          'Notice how smoothly all 24 chapters connect into ONE coherent commercial system: Research + STP identifies WHO wants value and WHAT hurts them; Product + Branding + Packaging + Pricing crafts irresistible 4P/7P solutions above Break-Even; Distribution + Warehousing (FIFO/ROL) + Transport (Road/Rail/Sea/Air/Cold-Chain) puts goods right within arm’s reach; IMC Promotion + Merchandising ("Eye Level is Buy Level") + Ethical Personal Selling turns prospects into loyal CLV advocates; and Digital + International Export + Ethical/NDPR/FCCPC rules sustain thriving honorable growth!',
        ],
      },
    ],
    typesList: [
      { name: 'PLC Strategy Memory Anchor', description: 'Intro (Informative ads, Skim/Penetrate) -> Growth (Persuasive ads, Peak Profit) -> Maturity (Reminder ads, Extensions) -> Decline (Harvest/Retire).', example: 'Profit usually peaks BEFORE total Maturity sales plateau!' },
      { name: 'Service IHIP <-> 7P Mapping', description: 'Intangible -> Physical Evidence; Heterogeneous -> Process SOPs + People; Inseparable -> Trained People; Perishable -> Yield Price + Bookings.', example: 'Memorizing this 4-line link unlocks any Service question effortlessly!' },
      { name: 'Agricultural Supply Upgrades', description: 'Plastic Crates, Standardized Grading, Hermetic Silos, Solar Cold Hubs, Producer Cooperatives, Value-Added Processing.', example: 'Cuts Nigerian farm post-harvest spoilage dramatically.' },
    ],
    characteristics: [
      'Always illustrate definitions with crisp relatable Nigerian examples (Peak Milk sachets, Indomie kiosks, NAFDAC seals, Apapa Bonded stores).',
      'Separate Controllable 4Ps/7Ps cleanly from Uncontrollable macro PESTEL shifts.',
      'Check units meticulously in Break-Even, CPM, ROL, CLV, and ROMI calculations.',
      'Respect ethical boundaries: transparent packaging weights, honest claims, and statutory FCCPC redress.',
    ],
    advantages: [
      'Integrated formula mastery plus crystal-clear 4-part essay technique locks top WAEC/NECO grades.',
      'Real commercial literacy prepares graduates immediately for university business schools or launching lean SMEs.',
      'Cross-referencing regulations (FCCPC, NAFDAC, SON, ARCON, NEPC) prevents costly real-world rookie penalties.',
    ],
    disadvantages: [
      'Listing bare single-word bullet lists ("1. Price, 2. Product") without one sentence of applied explanation sacrifices half of essay marks!',
      'Confusing Markup % (on Cost) with Margin % (on Selling Price) or forgetting COGS inside ROMI loses calculation points.',
      'Treating Selling and Marketing as synonyms breaks Question 1 principles immediately.',
    ],
    table: {
      title: 'High-Frequency WAEC Marketing Distinctions Master Sheet',
      headers: ['Pair', 'Side A Sharp Meaning', 'Side B Sharp Meaning'],
      rows: [
        ['Marketing vs Selling', 'Starts with customer needs before production', 'Pushes existing factory output for short volume'],
        ['Skimming vs Penetration', 'High launch price -> gradual cut (novel tech)', 'Low launch price -> instant mass share (FMCG)'],
        ['Push vs Pull', 'Incentives push stock onto wholesalers/shops', 'Mass ads pull buyers into shops demanding brand'],
        ['Advertising vs PR', 'Paid controlled commercial messages', 'Unpaid high-credibility news/CSR goodwill'],
        ['Goods vs Services', 'Tangible, storable, uniform, 4Ps', 'Intangible, variable, inseparable, perishable (IHIP + 7Ps)'],
      ],
    },
    diagram: {
      title: 'Complete Marketing System Flywheel (Chapters 1–24)',
      ascii:
        '  [Research & STP] ─▶ [Product/Brand & Smart Pricing (BEP)] ─▶ [Channels, FIFO & Transport]\n' +
        '         ▲                                                                     │\n' +
        '         └─── [CRM / CLV Loyalty + Ethical Redress (FCCPC)] ◀── [IMC, Digital & Selling]',
      description: 'Every single chapter links continuously into an endless customer-first growth loop.',
    },
    workedExamples: [
      {
        problem: 'A small cashew-butter startup in Ogbomoso faces monthly Fixed Costs of ₦300,000, Variable Cost of ₦1,200/jar, and plans to retail at ₦2,200/jar via Instagram + WhatsApp. (a) Find monthly Break-Even jars; (b) If a ₦50,000 Instagram ad reaches 25,000 shoppers, compute CPM; (c) Suggest ONE Distribution mode and ONE Packaging safeguard before pitching Shoprite.',
        steps: [
          '(a) Contribution Margin = ₦2,200 − ₦1,200 = ₦1,000/jar  ──▶  Break-Even = ₦300,000 ÷ ₦1,000 = 300 jars/month!',
          '(b) CPM = (₦50,000 ÷ 25,000) × 1,000 = ₦2,000 per 1,000 shoppers.',
          '(c) Distribution: 0/1-Level Direct initially -> Selective retail once steady; Packaging Safeguard: Tamper-evident neck seal + clear Ingredients/Nut-allergen warning + Expiry Date + NAFDAC Reg No.!',
        ],
        answer: 'BEP = 300 jars/month; CPM = ₦2,000; Select 1-Level Selective distribution + NAFDAC tamper-sealed allergen labelling.',
      },
      {
        problem: 'A bank’s new mobile app crashes during salaries week while tellers snap rudely at anxious customers in crowded halls. Prescribe three concrete fixes mapped to the extra 3 Service Ps AND Service Recovery.',
        steps: [
          'People: Train branch staff in calm patient communication and deploy extra lobby greeters.',
          'Process: Fix backend server scaling + introduce simple WhatsApp status updates during downtime.',
          'Physical Evidence & Service Recovery: Add cool waiting chairs + immediate sincere apology SMS with zero-fee transfer compensation for bounced urgent bills!',
        ],
        answer: 'Calm empathetic People, scalable Process + outage SMS updates, comfortable waiting evidence, and fast Service Recovery rebates.',
      },
    ],
    keyPoints: [
      'Always anchor marketing answers around satisfying target customer needs profitably (Marketing Concept).',
      'Show complete formulas with units on Break-Even, CPM, Re-Order Level, CLV, NPS, and ROMI questions.',
      'Pair Tangible Goods with 4Ps and Services cleanly with 7Ps + IHIP counter-measures.',
      'Connect Nigerian institutions smoothly: NAFDAC, SON, FCCPC, ARCON, CBN, NCC, NEPC, and CAC.',
      'Explain every bullet point clearly in real Nigerian business contexts for confident A1 grades.',
    ],
    topicSummary:
      'Integrating customer psychology, STP targeting, 4P/7P execution, supply-chain logistics, digital analytics, financial margins, and Nigerian ethics completes your mastery of Marketing.',
    practiceQuestions: [
      { question: 'Distinguish concisely between Need, Want, and Demand.', answer: 'Need = basic human requirement (water/food); Want = culturally specific preference (chilled mango juice); Demand = want backed by active cash willingness to pay.', explanation: 'Foundational marketing triad.' },
      { question: 'Calculate Break-Even Quantity if Fixed Costs = ₦750,000, Selling Price = ₦4,000, and Variable Cost = ₦2,500.', answer: '500 units.', explanation: 'Unit contribution = ₦1,500; 750,000 ÷ 1,500 = 500 units.' },
      { question: 'State the exact three extra Service Marketing Ps added beyond Product, Price, Place, and Promotion.', answer: 'People, Process, and Physical Evidence.', explanation: 'Counter service Intangibility, Variability, and Inseparability.' },
      { question: 'Why should milk cartons sit under FIFO rotation AND bottom-shelf heavy rice stay below Eye Level?', answer: 'FIFO stops older milk from expiring behind new stock; Eye Level maximizes impulse margin sales while buyers stoop willingly for heavy essential staples like rice.', explanation: 'Combines inventory & merchandising sense.' },
      { question: 'Identify which Nigerian watchdog oversees: (a) Illegal "No Refund" shop policies, (b) Deceptive medical adverts, (c) Substandard iron steel rods.', answer: '(a) FCCPC, (b) ARCON + NAFDAC, (c) SON.', explanation: 'Know core regulatory jurisdictions.' },
      { question: 'List the seven steps of Personal Selling in exact chronological order.', answer: '1. Prospecting -> 2. Pre-Approach -> 3. Approach -> 4. Presentation (FAB) -> 5. Handling Objections -> 6. Closing -> 7. Follow-Up.', explanation: 'Closes complex high-value sales reliably.' },
    ],
  },
];
