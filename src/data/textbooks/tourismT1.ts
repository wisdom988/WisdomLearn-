import type { ExtraSubjectTopic } from '../../types';

export const TOURISM_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-tourism-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'First Term',
    order: 1,
    title: 'Types of Tourism & Hospitality',
    summary: 'Concept of Tourism, Hospitality Ecosystem, Inbound vs Outbound vs Domestic Tourism, Leisure/Business/Eco/Cultural categories, and Excursionists vs Tourists.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every holiday season, thousands of families travel from Lagos to Obudu Mountain Resort, foreign diasporans fly home for Calabar Carnival, and executives check into Abuja hotels for summits. Together, these journeys and warm guest-care services form the intertwined Tourism and Hospitality industry—one of the world’s fastest job creators.',
    definitions: [
      { term: 'Tourism (UNWTO)', meaning: 'Activities of people travelling to and staying in places outside their usual environment for not more than one consecutive year for leisure, business, or other non-remunerated purposes.' },
      { term: 'Hospitality', meaning: 'Generous, professional reception and entertainment of guests—covering accommodation, food & beverage service, events, and concierge guest care.' },
      { term: 'Tourist vs Excursionist', meaning: 'A TOURIST stays at least 24 hours (one overnight) away from home; an EXCURSIONIST (same-day visitor) returns home the same day without overnight lodging.' },
      { term: 'Domestic vs Inbound vs Outbound', meaning: 'DOMESTIC: residents travelling inside their own country; INBOUND: non-residents visiting Nigeria; OUTBOUND: Nigerian residents travelling abroad.' },
      { term: 'Destination', meaning: 'Specific town, resort, park, or country possessing attractions, accessibility, amenities, and activities that draw visitors.' },
    ],
    formulas: [
      { label: 'Core Tourism Classifications', expression: 'Internal = Domestic + Inbound   |   National = Domestic + Outbound   |   International = Inbound + Outbound', notes: 'Governments measure Inbound arrivals carefully because they bring foreign exchange into the country.' },
      { label: 'The 5 As of Tourism Destinations', expression: 'Attractions + Accessibility + Accommodation + Amenities + Activities', notes: 'Missing even one A (e.g., terrible access roads) stalls tourist arrivals.' },
    ],
    sections: [
      {
        heading: 'Major Forms of Tourism',
        paragraphs: [
          'Tourism is classified by motive and destination type: Leisure/Recreation Tourism (beaches, resorts like Tarkwa Bay or Whispering Palms), Cultural & Heritage Tourism (Osun-Osogbo Sacred Grove, Benin Bronze Guilds, Durbar Festivals), Ecotourism (nature travel protecting Yankari or Cross River National Park while benefiting local villages), and Religious/Pilgrimage Tourism (Redemption Camp, Hajj, Rome/Jerusalem).',
          'Other fast-growing segments include Medical Tourism, Sports Tourism (AFCON matches, Lagos City Marathon), Educational Tourism (student field trips to Erin-Ijesha Waterfalls), and Business/MICE Tourism.',
        ],
      },
      {
        heading: 'How Tourism and Hospitality Connect',
        paragraphs: [
          'Tourism supplies the travellers and transport movement; Hospitality turns their stay into comfort through hotels, resorts, restaurants, event halls, and travel catering. An international business conference fails without smooth airport transfers, clean hotel rooms, reliable power, and safe local cuisine.',
          'Crucially, UNWTO excludes routine daily commuting or moving abroad for permanent employment from tourism statistics.',
        ],
      },
    ],
    typesList: [
      { name: 'Domestic Tourism', description: 'Nigerians travelling inside Nigeria (e.g., Abuja family visiting Ikogosi Warm Springs).', example: 'Keeps Naira circulating locally and cushions hotels during low foreign arrivals.' },
      { name: 'Inbound Tourism', description: 'Foreign passport holders or diaspora visitors entering Nigeria.', example: 'Generates vital foreign exchange (USD/EUR/GBP) without exporting raw commodities.' },
      { name: 'Outbound Tourism', description: 'Nigerians travelling outside Nigeria for vacation, study, or trade.', example: 'Creates demand for local travel agencies, visa processors, and airlines.' },
    ],
    characteristics: [
      'Intangible experience: tourists buy memories, comfort, and culture rather than taking home a physical machine.',
      'Seasonal demand peaks sharply during December ("Detty December"), Easter, Eid festivals, and summer school breaks.',
      'High perishability: an unsold hotel bed or empty airline seat tonight can never be stored and sold tomorrow.',
      'Labour-intensive service industry combining transport, accommodation, craft artisans, guides, and catering.',
    ],
    advantages: [
      'Earns foreign exchange and boosts federal/state hospitality tax revenues.',
      'Creates diverse jobs for tour guides, chefs, drivers, hoteliers, musicians, and souvenir makers.',
      'Incentivizes preservation of historic monuments, cultural dances, and endangered wildlife parks.',
    ],
    disadvantages: [
      'Heavy seasonal unemployment during rainy off-peak months.',
      'Environmental wear-and-tear on fragile waterfalls, coral beaches, and forest trails.',
      'Rising local housing and food prices in popular resort towns (cost-of-living inflation).',
    ],
    table: {
      title: 'Overnight Tourist vs Same-Day Excursionist',
      headers: ['Feature', 'Tourist', 'Excursionist (Day-Tripper)'],
      rows: [
        ['Length of Stay', 'At least 24 hours (≥ 1 overnight) up to 1 year', 'Under 24 hours (no overnight lodging)'],
        ['Accommodation Used', 'Hotels, guesthouses, resorts, Airbnbs', 'None required'],
        ['Spend Per Trip', 'High (lodging + multiple meals + tours)', 'Moderate (entry tickets, transport, lunch)'],
        ['Nigerian Example', '3-day weekend trip to Obudu Cattle Ranch', 'School day excursion to Olumo Rock'],
      ],
    },
    diagram: {
      title: 'The 5 As Destination Pillar Model',
      ascii:
        '            [ TOURIST EXPERIENCE ]\n' +
        '       /      |        |        |      \\\n' +
        ' Attractions Access  Lodging Amenities Activities',
      description: 'Every thriving destination balances attractions with roads/flights, clean beds, clinics/ATMs, and guided activities.',
    },
    workedExamples: [
      {
        problem: 'Classify each visitor as Domestic Tourist, Inbound Tourist, Outbound Tourist, or Excursionist: (a) A German wildlife photographer spending 9 nights in Bauchi for Yankari Park; (b) An SS2 student from Ibadan visiting Olumo Rock in Abeokuta from 8 a.m. to 5 p.m.; (c) A Kano trader flying to Dubai for 6 nights to inspect textiles.',
        steps: [
          '(a) German non-resident staying 9 nights in Nigeria -> INBOUND TOURIST.',
          '(b) Ibadan student returning same day without overnight stay -> DOMESTIC EXCURSIONIST.',
          '(c) Nigerian resident travelling outside Nigeria for 6 nights -> OUTBOUND TOURIST.',
        ],
        answer: '(a) Inbound Tourist; (b) Domestic Excursionist; (c) Outbound Tourist.',
      },
      {
        problem: 'A 40-room boutique hotel in Calabar sells only 28 rooms on Tuesday night at ₦45,000 per room. Calculate Occupancy Rate and lost revenue from perishable unsold rooms.',
        steps: [
          'Occupancy Rate = (28 / 40) × 100% = 70%.',
          'Unsold rooms = 40 − 28 = 12 rooms.',
          'Lost revenue = 12 × ₦45,000 = ₦540,000 (permanently lost because room-nights are perishable!).',
        ],
        answer: '70% occupancy; ₦540,000 perished potential revenue.',
      },
    ],
    keyPoints: [
      'Tourism involves temporary travel outside one’s usual environment for up to 1 consecutive year.',
      'Overnight stay (≥ 24 hours) separates Tourists from same-day Excursionists.',
      'Hospitality delivers accommodation, food, beverage, and warm guest service.',
      'A complete destination needs the 5 As: Attractions, Accessibility, Accommodation, Amenities, Activities.',
      'Hotel rooms and airline seats are perishable—unsold capacity tonight vanishes forever.',
    ],
    topicSummary:
      'Tourism unites movement and destination discovery with hospitality’s lodging, dining, and warm guest service. Understanding Domestic, Inbound, Outbound, and Excursionist segments plus the 5 As prepares students to analyse Nigeria’s tourism potential.',
    practiceQuestions: [
      { question: 'What minimum stay defines a Tourist rather than an Excursionist under UNWTO rules?', answer: 'At least 24 hours including one overnight stay.', explanation: 'Visitors departing the same day without overnight lodging are excursionists.' },
      { question: 'List the 5 As essential for a successful tourism destination.', answer: 'Attractions, Accessibility, Accommodation, Amenities, Activities.', explanation: 'Weakness in any pillar restricts visitor comfort and arrival volume.' },
      { question: 'Why is a hotel room described as a "perishable" service?', answer: 'An unsold room on a given night cannot be stored and resold later—that night’s revenue is lost permanently.', explanation: 'Hotels use dynamic pricing and early-bird discounts to minimize empty nights.' },
      { question: 'Give two examples of Inbound Tourism events in Nigeria.', answer: 'Calabar Carnival and Osun-Osogbo Festival.', explanation: 'Both attract international tourists and diaspora visitors into Nigeria.' },
      { question: 'What is Ecotourism?', answer: 'Responsible travel to natural areas that conserves the environment and uplifts local communities.', explanation: 'It emphasizes minimal ecological damage and fair local revenue sharing.' },
      { question: 'Write the formula for National Tourism.', answer: 'National Tourism = Domestic Tourism + Outbound Tourism.', explanation: 'It tracks all tourism trips undertaken by residents of a country.' },
    ],
  },
  {
    id: 'sss-tourism-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'First Term',
    order: 2,
    title: 'Meaning & Forms of Tourism',
    summary: 'Motivators of Travel (Push vs Pull factors), Niche Forms (Agritourism, Dark, Medical, Educational, Cultural, Adventure), and Travel Purpose classification.',
    readMinutes: 15,
    notes: [],
    introduction:
      'People do not pack suitcases for one single reason: one traveller craves adrenaline kayaking near Gurara Falls, another visits a quiet cocoa farm in Ondo for agritourism, while a third travels for specialist surgery. Analysing push-and-pull motivations helps planners tailor packages to exact markets.',
    definitions: [
      { term: 'Push Factors', meaning: 'Internal personal desires that compel someone to leave home—stress escape, boredom relief, curiosity, family bonding, or adventure hunger.' },
      { term: 'Pull Factors', meaning: 'External destination magnets attracting travellers—scenic waterfalls, warm weather, famous festivals, low exchange rates, or friendly locals.' },
      { term: 'Cultural Tourism', meaning: 'Travel focused on experiencing heritage architecture, music, cuisine, traditional dressing, palaces, and festivals of host communities.' },
      { term: 'Adventure & Sports Tourism', meaning: 'Active outdoor travel involving rock climbing (Idanre Hills), hiking, safaris, marathons, or water sports.' },
      { term: 'Agritourism', meaning: 'Visiting working farms, orchards, or agro-processing estates to pick crops, taste fresh produce, and learn rural farming life.' },
    ],
    formulas: [
      { label: 'Motivation Equation', expression: 'Travel Decision = Internal PUSH Desire × External PULL Attraction ÷ (Cost + Perceived Risk)', notes: 'High insecurity or visa cost sharply lowers final travel conversion.' },
      { label: 'Tourist Typology Continuum', expression: 'Mass Package Tourist ◀───────▶ Independent Explorer / Backpacker', notes: 'Mass tourists prefer scripted all-inclusive comfort; explorers seek raw local immersion.' },
    ],
    sections: [
      {
        heading: 'Niche Forms of Modern Tourism',
        paragraphs: [
          'Beyond beach holidays, modern operators build specialized products: Medical/Wellness Tourism (visiting specialist clinics or hot springs like Ikogosi), Educational Tourism (school geography/history field trips and exchange semesters), Agritourism (farm-to-table stays in Benue yam belts or Kaduna dairy ranches), and Heritage/Roots Tourism (diaspora tracing ancestral towns like Badagry).',
          'Religious Tourism remains huge across West Africa, mobilizing millions yearly to sacred conventions, shrines, mosques, and cathedrals.',
        ],
      },
      {
        heading: 'Choosing Between Package and Independent Travel',
        paragraphs: [
          'Inclusive Package Tours bundle flight, transfers, hotel, and guided excursions at a single upfront price—ideal for first-timers wanting predictability. Independent (FIT — Free Independent Traveller) journeys customize routes on the fly using ride-hailing, boutique guesthouses, and digital maps.',
        ],
      },
    ],
    typesList: [
      { name: 'Wellness & Spa Tourism', description: 'Restorative stays focused on hot springs, nutrition, yoga, and stress recovery.', example: 'Visitors soaking where warm and cold springs meet at Ikogosi, Ekiti State.' },
      { name: 'Dark / Heritage Remembrance', description: 'Respectful educational visits to historic tragedy/slavery remembrance sites.', example: 'Badagry Slave Route and Point of No Return Museum, Lagos.' },
      { name: 'VFR (Visiting Friends & Relatives)', description: 'Travelling primarily to reunite with family during weddings, burials, or Yuletide.', example: 'Huge December interstate travel across Nigeria filling buses and domestic flights.' },
    ],
    characteristics: [
      'Different forms demand sharply different infrastructure (e.g., wheelchair lifts for medical vs rugged trails for hikers).',
      'VFR travellers spend less on commercial hotels but significantly on local food, events, and transport.',
      'Push factors answer "Why travel now?"; Pull factors answer "Where should I go?".',
      'Single trips often blend multiple purposes (bleisure = Business + Leisure).',
    ],
    advantages: [
      'Niche tourism spreads visitor income to rural farm villages rather than cramming one city.',
      'Agritourism gives smallholder farmers extra non-harvest revenue streams.',
      'Cultural pride grows as youths earn legitimate income curating traditional crafts and folklore.',
    ],
    disadvantages: [
      'Over-commercializing sacred festivals ("staged authenticity") strips away spiritual meaning.',
      'Medical tourism can drain domestic healthcare focus if public hospitals remain under-resourced.',
      'Insensitive dark-tourism selfies offend local descendants if guides enforce zero etiquette.',
    ],
    table: {
      title: 'Push vs Pull Travel Motivators',
      headers: ['Dimension', 'Push Factors (Internal)', 'Pull Factors (External)'],
      rows: [
        ['Origin', 'Inside the traveller’s mind/lifestyle', 'Attributes of the target destination'],
        ['Core Question', '"Why do I need a break?"', '"Why choose Calabar or Yankari?"'],
        ['Examples', 'Burnout, curiosity, prestige, loneliness', 'Carnival parade, waterfalls, wildlife, low fares'],
        ['Marketing Role', 'Inspire urge to take leave', 'Showcase unique attractions & ease of access'],
      ],
    },
    diagram: {
      title: 'Bleisure & Niche Tourism Matrix',
      ascii:
        '                 LOW PHYSICAL EFFORT\n' +
        '       Medical / Wellness  |  Cultural Museums\n' +
        '  LOW ─────────────────────┼───────────────────── HIGH\n' +
        '  COST                     |                      LUXURY\n' +
        '       Backpacking / VFR   |  Safari / Golf Resorts\n' +
        '                HIGH PHYSICAL EFFORT',
      description: 'Operators map budgets against physical effort to craft clear products for each buyer segment.',
    },
    workedExamples: [
      {
        problem: 'A Lagos-based bank executive flies to Abuja for a 2-day Central Bank workshop, then stays Saturday and Sunday hiking Aso Rock and touring Gurara Falls before flying back Monday morning. Identify the travel category and list 2 Push and 2 Pull factors.',
        steps: [
          'Combining work seminar (2 days) with weekend recreation (2 days) = BLEISURE Tourism (Business + Leisure).',
          'Push factors: need to attend mandatory work workshop + desire to unwind from Lagos office stress.',
          'Pull factors: proximity of scenic Gurara Falls + Abuja weekend dining/rock trails.',
        ],
        answer: 'Bleisure Tourism; Push: job obligation & stress relief; Pull: Aso Rock & Gurara Falls.',
      },
      {
        problem: 'An eco-lodge hosts 18 agricultural students on a 3-day cocoa agritourism trip charging ₦25,000/student/day all-inclusive. If variable food/guide cost is ₦14,000/student/day, compute gross contribution over 3 days.',
        steps: [
          'Daily revenue per student = ₦25,000; Daily contribution margin = ₦25,000 − ₦14,000 = ₦11,000.',
          'Total student-days = 18 students × 3 days = 54 student-days.',
          'Total gross contribution = 54 × ₦11,000 = ₦594,000.',
        ],
        answer: '₦594,000 gross contribution.',
      },
    ],
    keyPoints: [
      'Push factors come from internal personal needs; Pull factors come from destination appeal.',
      'Niche forms include Cultural, Eco, Agritourism, Medical, Religious, Dark, and Adventure travel.',
      'VFR (Visiting Friends and Relatives) drives huge domestic passenger movement across Nigeria.',
      'Package tours offer convenience and fixed pricing; FIT gives maximum personal flexibility.',
      'Respectful cultural and dark tourism protects sacred local dignity alongside education.',
    ],
    topicSummary:
      'Understanding Push vs Pull factors and diverse tourism forms—from VFR and Religious travel to Bleisure, Agro, and Eco niches—equips planners to match experiences accurately to different traveller budgets and expectations.',
    practiceQuestions: [
      { question: 'Distinguish between a Push factor and a Pull factor in travel motivation.', answer: 'Push factors are internal personal desires (e.g., escaping work stress), whereas Pull factors are external qualities of a place (e.g., waterfalls or festivals) drawing the traveller.', explanation: 'Both interact before a booking occurs.' },
      { question: 'What does VFR stand for in tourism statistics?', answer: 'Visiting Friends and Relatives.', explanation: 'It is one of the largest domestic tourism drivers globally and in Nigeria.' },
      { question: 'Define "Staged Authenticity" in cultural tourism.', answer: 'Altering or fabricating local rituals purely to entertain camera-holding tourists rather than honouring real tradition.', explanation: 'Sustainable cultural tourism preserves genuine local meaning.' },
      { question: 'Explain the term "Bleisure" travel.', answer: 'Extending a mandatory business or conference trip into personal leisure sightseeing.', explanation: 'Popular among corporate travellers saving airfare.' },
      { question: 'Give one Nigerian example of Heritage/Remembrance tourism.', answer: 'Badagry Slave Route and Heritage Museum.', explanation: 'It preserves vital Atlantic slave-trade history for education and remembrance.' },
      { question: 'Why might a first-time international traveller prefer a Package Tour over FIT?', answer: 'Fixed upfront cost, pre-arranged airport transfers, visa guidance, and safety reassurance.', explanation: 'Independent travel requires greater solo planning.' },
    ],
  },
  {
    id: 'sss-tourism-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'First Term',
    order: 3,
    title: 'History & Growth of Modern Tourism',
    summary: 'Ancient Pilgrimages & Silk Road, The Grand Tour, Industrial Revolution & Thomas Cook (1841), Jet Age & Jetliners, and Modern Digital Travel Platforms.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Two centuries ago, recreational travel was reserved for kings, pilgrims, and wealthy aristocrats riding horse carriages for months. Railways, paid annual leave, jet engines, and smartphones democratized travel so millions now fly across continents in hours. Tracing this timeline explains how today’s industry was engineered.',
    definitions: [
      { term: 'The Grand Tour (17th–18th Century)', meaning: 'Customary multi-year educational journey across Paris, Venice, and Rome taken by wealthy young European aristocrats to study art, architecture, and diplomacy.' },
      { term: 'Thomas Cook (1808–1892)', meaning: 'British pioneer dubbed the "Father of Modern Tourism" who organized the first commercial railway excursion in 1841 and later invented traveller’s cheques and hotel coupons.' },
      { term: 'Industrial Revolution Impact', meaning: '18th–19th century mechanization creating urban middle classes, railway networks, steamships, and legally guaranteed paid holidays.' },
      { term: 'Jet Age (1950s–1970s)', meaning: 'Introduction of pressurized commercial jetliners (Boeing 707, 747), cutting transatlantic voyages from weeks at sea to under 8 hours.' },
      { term: 'OTA (Online Travel Agency)', meaning: 'Internet booking platforms (e.g., Booking.com, Wakanow, Expedia) letting consumers compare flights, hotels, and reviews instantly.' },
    ],
    formulas: [
      { label: 'Four Catalysts of Mass Tourism', expression: 'Discretionary Income + Paid Leisure Time + Fast Safe Transport + Open Borders/Visas = Mass Tourism', notes: 'Removing any catalyst (such as lockdowns in 2020) triggers immediate arrival collapse.' },
      { label: 'Historical Timeline Sequence', expression: 'Ancient Pilgrimages ─▶ Grand Tour ─▶ Railways & Thomas Cook (1841) ─▶ Wide-Body Jets ─▶ Smartphone OTAs', notes: 'Each transport breakthrough slashed travel time and cost per kilometre.' },
    ],
    sections: [
      {
        heading: 'From Ancient Roads to Thomas Cook’s 1841 Excursion',
        paragraphs: [
          'In antiquity, Romans built paved roads and roadside inns (tabernae) for state officials, Olympic spectators in Greece, and thermal bath visitors. Across West Africa, trans-Saharan trade caravans and religious scholarship hubs like Timbuktu and Kanem-Bornu fostered early hospitality traditions of welcoming strangers safely.',
          'In 1841, Baptist preacher Thomas Cook chartered a train in England for 570 temperance campaigners at one shilling per head—proving ordinary workers would pay for organized group excursions. He soon pioneered printed itineraries, railway vouchers, and international tours.',
        ],
      },
      {
        heading: 'Aviation Boom & Digital Revolution',
        paragraphs: [
          'Post-WWII prosperity introduced paid annual leave and commercial aviation. The 1970 Boeing 747 jumbo jet lowered per-seat long-haul airfares drastically, sparking mass resort tourism worldwide. Today, mobile apps, e-visas, Airbnb peer-to-peer lodging, and biometric boarding speed up every step—while also challenging climate sustainability.',
        ],
      },
    ],
    typesList: [
      { name: 'Pre-Industrial Era', description: 'Slow horseback/sailing travel limited mainly to merchants, diplomats, elites, and pilgrims.', example: 'Medieval Hajj caravans crossing northern Africa.' },
      { name: 'Railway & Seaside Era (1840–1940)', description: 'Working families enjoying weekend day-trips to coastal piers and spa towns.', example: 'Thomas Cook excursions and early Lagos-Kano railway guest rest-houses.' },
      { name: 'Jet & Digital Era (1958–Present)', description: 'Global budget airlines, online bookings, social media destination virality.', example: 'TikTok/Instagram reels catapulting remote waterfalls into weekend sell-outs.' },
    ],
    characteristics: [
      'Transport breakthroughs (train -> car -> jetliner) directly dictate tourism distance and affordability.',
      'Paid statutory holidays turned travel from aristocratic privilege into middle-class habit.',
      'Standardized hospitality chains (e.g., Hilton, Marriott, Transcorp) assured predictable safety far from home.',
      'Modern digital platforms disintermediated traditional street-corner ticket desks.',
    ],
    advantages: [
      'Democratized cross-cultural exploration for millions of ordinary students and families.',
      'Connected remote economies swiftly into global supply and visitor networks.',
      'Online reviews enforce transparency against dirty rooms or hidden hotel charges.',
    ],
    disadvantages: [
      'Mass cheap flights escalated global aviation carbon emissions.',
      'Overtourism in historic cities like Venice or Barcelona displaces native residents.',
      'Traditional independent travel agents lost income unless upgrading to specialist corporate curation.',
    ],
    table: {
      title: 'Evolution of Tourism Eras',
      headers: ['Era', 'Dominant Transport', 'Typical Traveller', 'Key Milestone'],
      rows: [
        ['Ancient / Medieval', 'Foot, camel, sailing ship', 'Pilgrims, traders, nobles', 'Roman inns & Silk Road caravanserais'],
        ['Grand Tour (1660–1820)', 'Horse coach', 'Young male aristocrats', 'Multi-year European cultural finish'],
        ['Industrial / Cook (1841–1939)', 'Steam train & liner', 'Emerging urban middle class', 'Thomas Cook 1841 chartered rail tour'],
        ['Jet & Digital (1958–Now)', 'Jetliners & high-speed rail', 'Global mass & niche travellers', 'Boeing 747, Internet OTAs, e-Visas'],
      ],
    },
    diagram: {
      title: 'Travel Cost vs Passenger Reach Over History',
      ascii:
        'COST    |\n' +
        'PER KM  |  * (Grand Tour Elites)\n' +
        '        |      * (Early Steamships)\n' +
        '        |           * (1950s Propellers)\n' +
        '        |                 * * * (Jets + Budget OTAs -> Billions!)\n' +
        '        +--------------------------------------------------> ACCESS',
      description: 'Falling cost per kilometre combined with faster travel transformed tourism into a global trillion-dollar sector.',
    },
    workedExamples: [
      {
        problem: 'In 1841, Thomas Cook negotiated a return train fare of 1 shilling per passenger for 570 people from Leicester to Loughborough. Why did this simple event change business history?',
        steps: [
          '1. Cook showed bulk group purchasing power lowers per-person transport prices dramatically.',
          '2. He proved non-aristocratic working citizens craved safe organized leisure outings.',
          '3. This created the professional Tour Operator intermediary model linking carriers and travellers.',
        ],
        answer: 'It pioneered bulk tour packaging, launching commercial Tour Operation worldwide.',
      },
      {
        problem: 'Explain three reasons domestic air travel in Nigeria expanded rapidly between 2000 and today compared with 1960.',
        steps: [
          '1. Deregulation licensed multiple private Nigerian carriers, expanding routes beyond one state airline.',
          '2. Growth of middle-class executives, oil/tech trade, and Abuja federal capital flights.',
          '3. Digital USSD/app e-ticketing removed paper queues at airport desks.',
        ],
        answer: 'Private airline licensing, Abuja/commercial hub growth, and online e-ticketing.',
      },
    ],
    keyPoints: [
      'Early travel served pilgrimage, diplomacy, and aristocratic Grand Tours.',
      'Thomas Cook pioneered packaged railway excursions (1841), travel coupons, and tour operating.',
      'Paid annual leave and rising disposable income enabled ordinary families to holiday.',
      'The 1950s–70s Jet Age shrank oceans from multi-week cruises to hours.',
      'OTAs, social media, and e-visas power modern instant self-service trip booking.',
    ],
    topicSummary:
      'Modern tourism evolved from aristocratic Grand Tours and ancient pilgrimages through Thomas Cook’s 1841 rail excursion into the wide-body Jet Age and smartphone OTAs—driven always by rising income, leisure time, and cheaper fast transport.',
    practiceQuestions: [
      { question: 'Who organized the first commercial package excursion in 1841 and by what transport?', answer: 'Thomas Cook, using a chartered steam train in England.', explanation: 'He is recognized globally as the Father of Modern Tourism.' },
      { question: 'What was "The Grand Tour"?', answer: 'An extended European cultural and educational journey undertaken by wealthy 17th–18th century young aristocrats.', explanation: 'Participants studied classical art, languages, and architecture.' },
      { question: 'Name the four structural catalysts required for Mass Tourism.', answer: 'Discretionary income, paid leisure time, fast/affordable transport, and supportive border/peace conditions.', explanation: 'All four expanded dramatically after World War II.' },
      { question: 'What does OTA stand for, and give one Nigerian example?', answer: 'Online Travel Agency; example: Wakanow (or Travelbeta).', explanation: 'OTAs aggregate flights and hotels on one digital platform.' },
      { question: 'How did the Boeing 747 change tourism in 1970?', answer: 'High passenger capacity lowered per-seat long-haul airfare, opening international holidays to middle-class families.', explanation: 'Economies of scale transformed luxury flights into mass transport.' },
      { question: 'State one downside of viral social-media growth for fragile natural sites.', answer: 'Sudden visitor overcrowding ("overtourism") erodes trails and pollutes ecosystems unprepared for big crowds.', explanation: 'Carrying-capacity limits help protect viral spots.' },
    ],
  },
  {
    id: 'sss-tourism-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'First Term',
    order: 4,
    title: 'Economic & Social Benefits of Tourism',
    summary: 'Tourism Multiplier Effect, Foreign Exchange & Balance of Payments, Employment (Direct/Indirect/Induced), Infrastructure Upgrades, and Cultural Pride.',
    readMinutes: 15,
    notes: [],
    introduction:
      'When an international visitor spends $1,000 at an Abuja hotel, the impact does not stop at reception! The hotel pays local tomato farmers, laundry staff, electric utilities, and chefs—who in turn spend their wages on school uniforms, tailoring, and bread. That domino ripple is why nations compete fiercely for visitors.',
    definitions: [
      { term: 'Tourism Multiplier Effect', meaning: 'Number of times tourist expenditure circulates inside the local economy before leaking out through imports or foreign repatriated profits.' },
      { term: 'Invisible Export', meaning: 'Inbound tourism classified in trade accounting as an export because foreign currency flows INTO Nigeria even though no physical crate left the port.' },
      { term: 'Economic Leakage', meaning: 'Share of tourist spending lost immediately out of the host community to buy imported food, foreign hotel management fees, or foreign-owned airfares.' },
      { term: 'Direct vs Indirect Jobs', meaning: 'DIRECT: receptionists, tour guides, chefs directly serving guests; INDIRECT: food wholesalers, linen laundries, builders supplying hotels.' },
      { term: 'Induced Employment', meaning: 'Extra local jobs supported when hotel and supplier workers spend their wages on groceries, salons, healthcare, and housing.' },
    ],
    formulas: [
      { label: 'Keynesian Tourism Multiplier', expression: 'Multiplier (k) = 1 / (1 − Local Re-spend Rate) = 1 / Leakage Rate', notes: 'If 80% stays locally (20% leakage), k = 1 / 0.20 = 5! Every ₦1,000 spent generates ₦5,000 total local economic activity.' },
      { label: 'Total Job Pyramid', expression: 'Total Tourism Jobs = Direct Jobs + Indirect Supply Jobs + Induced Wage-Spend Jobs', notes: 'Every 1 hotel job often stimulates 1.5–2 additional supply and community jobs.' },
    ],
    sections: [
      {
        heading: 'Economic Multiplier & Minimizing Leakage',
        paragraphs: [
          'Unlike oil or cocoa shipped overseas, Inbound Tourism is an "invisible export" sold right on Nigerian soil—tourists consume local hospitality, arts, and transport while leaving their foreign exchange behind. Crucially, the strength of the multiplier depends on local sourcing: a resort buying Benue rice, plateau vegetables, and Aba-crafted furniture keeps money bouncing through dozens of Nigerian pockets.',
          'Conversely, "Enclave All-Inclusive" resorts flown by foreign airlines and stocked exclusively with imported wine suffer severe economic leakage.',
        ],
      },
      {
        heading: 'Socio-Cultural & Infrastructure Upgrades',
        paragraphs: [
          'Tourism accelerates roads, airport runways, clean piped water, street lighting, and telecom masts that permanent local residents enjoy every day after visitors leave. Socially, festival visitors spark cultural renaissance: young people value ancient bronze casting, adire indigo dyeing, talking-drum mastery, and community clean-ups when proud traditions win global admiration.',
        ],
      },
    ],
    typesList: [
      { name: 'Direct Economic Benefit', description: 'Immediate revenue paid to airlines, hotels, tour operators, parks, and craft sellers.', example: 'Entrance fees collected at Erin-Ijesha Waterfalls.' },
      { name: 'Indirect Supply Benefit', description: 'B2B orders flowing to farmers, fishermen, tailors, and solar engineers.', example: 'Fish farms supplying daily fresh catfish to hotel kitchens.' },
      { name: 'Social & Civic Benefit', description: 'Cross-cultural tolerance, heritage revival, and upgraded public amenities.', example: 'New paved roads and clinics around host festival corridors.' },
    ],
    characteristics: [
      'Generates foreign exchange swiftly without depleting non-renewable minerals.',
      'Absorbs diverse skill levels—from PhD heritage curators to young luggage porters and craft apprentices.',
      'Encourages rural-to-rural micro-enterprise rather than forcing youths solely into congested megacities.',
      'Higher local food/craft sourcing sharply raises the community’s Multiplier value.',
    ],
    advantages: [
      'Strengthens Balance of Payments via invisible export receipts.',
      'Diversifies national revenue away from volatile crude-oil cycles.',
      'Empowers women and youth micro-businesses across crafts, hair-braiding, catering, and guiding.',
    ],
    disadvantages: [
      'Leakage drains gains if foreign chains import managers and luxury supplies.',
      'Heavy dependence on tourism leaves destinations fragile during pandemics or security scares.',
      'Low-paid seasonal tipping jobs can trap youths without career progression unless trained.',
    ],
    table: {
      title: 'Direct vs Indirect vs Induced Tourism Impacts',
      headers: ['Tier', 'Who Receives Spending?', 'Concrete Nigerian Example'],
      rows: [
        ['Direct', 'Frontline tourism/hospitality businesses', 'Waiter, receptionist, museum guide, tour bus driver'],
        ['Indirect', 'B2B suppliers to tourism firms', 'Poultry farm selling eggs to Eko Hotel; uniform tailor'],
        ['Induced', 'Local shops where tourism workers spend wages', 'School fees, barber shop, neighborhood rice seller'],
      ],
    },
    diagram: {
      title: 'The Tourism Multiplier Cycle vs Leakage Drain',
      ascii:
        ' [Tourist Spends ₦100,000 at Resort]\n' +
        '       │\n' +
        '       ├──(80% Local)──▶ Farmers, Staff, Crafts ──▶ Shops & Schools (₦₦₦!)\n' +
        '       └──(20% LEAKAGE)──▶ Foreign Wine Imports & Overseas Repatriation (LOST)',
      description: 'Cutting import leakage keeps tourist money multiplying across farmers, artisans, and local schools.',
    },
    workedExamples: [
      {
        problem: 'In a coastal resort town, 25% of every tourist Naira leaks immediately abroad on imported goods, while 75% circulates locally. Calculate the simple Multiplier and total local income generated by ₦4,000,000 of inbound festival spending.',
        steps: [
          'Leakage rate = 25% = 0.25 (equivalently, 1 − 0.75 = 0.25).',
          'Multiplier k = 1 / 0.25 = 4.',
          'Total local income generated = ₦4,000,000 × 4 = ₦16,000,000.',
        ],
        answer: 'Multiplier = 4; Total local income = ₦16,000,000.',
      },
      {
        problem: 'State three practical ways a Nigerian eco-lodge can raise its economic multiplier inside the host village.',
        steps: [
          '1. Source 90% of yam, cassava, fish, vegetables, and local drinks from village cooperatives.',
          '2. Train and promote local village youths into management and senior guiding roles.',
          '3. Furnish rooms using local wood-carvers, adire fabrics, and cane weavers.',
        ],
        answer: 'Local farm sourcing, local staff promotion, and indigenous craft furnishings.',
      },
    ],
    keyPoints: [
      'Inbound tourism counts as an "invisible export" because foreigners bring currency into Nigeria.',
      'The Multiplier Effect tracks repeated local re-spending of initial tourist cash.',
      'Economic leakage happens when profits or supply payments leave the host community immediately.',
      'Tourism builds Direct, Indirect (supply chain), and Induced (worker household spend) jobs.',
      'Infrastructure like roads, water, and clean parks built for visitors permanently benefits locals.',
    ],
    topicSummary:
      'Tourism drives invisible export earnings, diverse Direct/Indirect/Induced employment, cultural pride, and upgraded local infrastructure—maximizing wealth wherever communities curb import leakage via strong domestic supply chains.',
    practiceQuestions: [
      { question: 'Why is Inbound Tourism called an "invisible export"?', answer: 'Foreign tourists bring external currency into the host economy to pay for services consumed locally, without exporting tangible physical freight.', explanation: 'It improves the nation’s Services Balance of Payments.' },
      { question: 'Calculate the multiplier if local leakage is 0.20 (20%).', answer: 'k = 1 / 0.20 = 5.', explanation: 'Each ₦1 generates ₦5 of local turnover.' },
      { question: 'Distinguish between Indirect and Induced tourism employment.', answer: 'Indirect jobs supply tourism firms (e.g., hotel vegetable farmers), whereas Induced jobs arise when tourism workers spend their wages across general shops.', explanation: 'Both add substantially beyond frontline hotel staff.' },
      { question: 'Give one concrete cause of Economic Leakage in luxury hospitality.', answer: 'Importing foreign foods, drinks, furniture, or repatriating profits to an overseas corporate parent.', explanation: 'Local procurement reforms dramatically lower leakage.' },
      { question: 'Name two social benefits festivals bring to Nigerian host towns.', answer: 'Revival of traditional arts/music and cross-cultural pride alongside community infrastructure improvements.', explanation: 'Visitors value authentic living heritage.' },
      { question: 'Why is tourism safer for long-term national planning than relying solely on crude oil?', answer: 'Renewable cultural and natural attractions create sustainable diversified jobs year after year if managed responsibly.', explanation: 'Diversification cushions commodity price shocks.' },
    ],
  },
  {
    id: 'sss-tourism-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'First Term',
    order: 5,
    title: 'Negative Impacts & Responsible Travel',
    summary: 'Carrying Capacity, Overtourism, Cultural Commodification & Demonstration Effect, Environmental Erosion/Pollution, and GSTC Responsible Travel Standards.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Unchecked crowds can love a destination to death: trampling rare waterfall vegetation, choking lagoons with plastic water bottles, inflating village rent beyond residents’ pay, and turning sacred dances into cheap tip-chasing shows. Responsible travel prevents these hidden costs before beauty is ruined.',
    definitions: [
      { term: 'Carrying Capacity', meaning: 'Maximum number of visitors a park, beach, or historic site can absorb simultaneously without damaging its environment or lowering visitor satisfaction.' },
      { term: 'Demonstration Effect', meaning: 'Social shift where host youths imitate foreign tourists’ clothing, slang, drinking habits, or consumer lifestyles, sometimes eroding local values.' },
      { term: 'Cultural Commodification', meaning: 'Treating sacred rituals, shrines, or family customs purely as commercial souvenirs stripped of authentic community reverence.' },
      { term: 'Enclave Tourism', meaning: 'Walled resorts isolating tourists behind guards with zero interaction or fair spending inside surrounding host villages.' },
      { term: 'Responsible Tourism', meaning: 'Travel practice summed up as "making better places for people to live in, and better places for people to visit" through eco-care and local fairness.' },
    ],
    formulas: [
      { label: 'Sustainable Impact Balance', expression: 'Net Destination Value = (Economic + Cultural Gains) − (Ecological Damage + Social Displacement)', notes: 'When negative externalities grow unchecked, long-term visitor appeal collapses.' },
      { label: 'Visitor Management Tools', expression: 'Timed Entry Quotas + Zoning + Visitor Education + Polluter Fees = Preserved Carrying Capacity', notes: 'National parks cap daily safari vehicles using advance permits.' },
    ],
    sections: [
      {
        heading: 'Environmental & Social Strain',
        paragraphs: [
          'Ecologically, unregulated mass tourism triggers littering (plastic waste on beaches), wildlife feeding/harassment that alters animal behaviour, excessive freshwater draw by golf resorts during dry seasons, and forest clearing for poorly sited concrete hotels.',
          'Socially, seasonal jobs may encourage school dropouts chasing fast beach tips, drug abuse, or human trafficking risks unless strict community safeguarding and fair living wages operate.',
        ],
      },
      {
        heading: 'Four Dimensions of Carrying Capacity',
        paragraphs: [
          'Planners monitor Physical Capacity (how many cars fit safely), Ecological Capacity (how many boots before moss/soil erodes), Perceptual/Psychological Capacity (how crowded hikers feel before serenity vanishes), and Social/Host Capacity (when local residents grow resentful of traffic jams and inflated rent). Timed entry slots, higher peak fees, and marked boardwalks solve crowding gently.',
        ],
      },
    ],
    typesList: [
      { name: 'Ecological Damage', description: 'Coral trampling, forest fire risk, plastic dumping, wildlife stress.', example: 'Loud tourist engines scaring shy forest primates deeper into bush.' },
      { name: 'Cultural Erosion', description: 'Loss of indigenous dialects, commercialization of sacred shrines, demonstration effect.', example: 'Traditional rites hurried artificially to fit cruise bus timetables.' },
      { name: 'Economic Vulnerability', description: 'Seasonal layoffs, rent inflation pushing artisans out of town centres.', example: 'Beachfront prices triple while local fishers earn stagnant pay.' },
    ],
    characteristics: [
      'Environmental harm is often irreversible once an aquifer dries or rare species flee.',
      'Host resentment ("tourist irritation") explodes when locals share noise and trash without profits.',
      'Demonstration Effect disproportionately influences impressionable youths.',
      'Simple rules—reusable bottles, staying on boardwalks, fair bargaining—slash damage at zero extra cost.',
    ],
    advantages: [
      'Applying Responsible Travel standards wins high-spending eco-conscious global visitors.',
      'Carrying-capacity caps protect premium exclusivity and long-term property value.',
      'Community revenue-sharing turns villagers into fierce anti-poaching guardians.',
    ],
    disadvantages: [
      'Enforcing strict visitor caps reduces short-term ticket volume during peak holidays.',
      'Treating hotel wastewater and switching to solar energy demands higher upfront investment.',
      'Fake "greenwashing" ads deceive guests while still dumping untreated waste.',
    ],
    table: {
      title: 'Irresponsible Mass Tourism vs Responsible Tourism',
      headers: ['Area', 'Unchecked Mass Model', 'Responsible Travel Model'],
      rows: [
        ['Crowd Control', 'Unlimited entry until trails collapse', 'Timed daily permits respecting Carrying Capacity'],
        ['Waste & Water', 'Single-use plastics & untreated sewage', 'Refill stations, solar power & greywater recycling'],
        ['Local Culture', 'Intruding cameras during sacred prayers', 'Guide-briefed etiquette & fair craft pay'],
        ['Supply Chain', 'Imported enclave luxury goods', 'Village guides, farms & community homestays'],
      ],
    },
    diagram: {
      title: 'Doxey’s Irritation Index (Irridex) of Host Mood',
      ascii:
        ' 1. EUPHORIA ("Welcome! Visitors bring jobs!")\n' +
        '       │\n' +
        ' 2. APATHY   ("Visitors taken for granted.")\n' +
        '       │\n' +
        ' 3. ANNOYANCE ("Too much traffic & high rent!")\n' +
        '       │\n' +
        ' 4. ANTAGONISM ("Go away! Visitors ruined our town!")',
      description: 'Monitoring Doxey’s Irridex warns planners early before resident hospitality turns hostile.',
    },
    workedExamples: [
      {
        problem: 'A serene waterfall gorge holds a safe Ecological Carrying Capacity of 150 visitors per 2-hour block (3 blocks daily). During Easter, 900 visitors arrive at once, eroding riverbanks and fighting for photos. Propose 3 practical management fixes.',
        steps: [
          '1. Introduce advance online timed-entry passes capped at 150 per block (450 max/day).',
          '2. Build raised wooden boardwalks keeping hikers off fragile wet moss.',
          '3. Offer discounted weekday off-peak entry to spread crowds smoothly.',
        ],
        answer: 'Timed 150-visitor passes, elevated boardwalks, and weekday off-peak price discounts.',
      },
      {
        problem: 'Identify which negative tourism impact occurs when coastal teens drop out of SS2 to hustle foreign beachgoers for cash and copy their foreign slang/fashion.',
        steps: [
          '1. Leaving formal schooling for fragile seasonal tips = Social/Educational vulnerability.',
          '2. Imitating foreign visitor attire, slang, and lifestyle = Demonstration Effect.',
        ],
        answer: 'Social vulnerability (school dropout) + Cultural Demonstration Effect.',
      },
    ],
    keyPoints: [
      'Carrying Capacity sets safe limits for physical, ecological, perceptual, and social tolerance.',
      'Doxey’s Irritation Index moves from Euphoria -> Apathy -> Annoyance -> Antagonism if unchecked.',
      'Demonstration Effect occurs when host youths copy visitors’ consumption and behaviour habits.',
      'Cultural Commodification reduces genuine heritage into shallow paid performances.',
      'Responsible Travel keeps visitor footprints light while maximizing fair host community gain.',
    ],
    topicSummary:
      'Tourism succeeds long-term only when negative impacts—ecological erosion, overtourism, cultural commodification, and the demonstration effect—are controlled through Carrying Capacity quotas, community revenue-sharing, and responsible guest behaviour.',
    practiceQuestions: [
      { question: 'Define "Carrying Capacity" in tourism management.', answer: 'The maximum number of visitors a destination can handle safely without environmental degradation or declining guest experience.', explanation: 'Exceeding it causes lasting erosion and overcrowding.' },
      { question: 'List the four stages of Doxey’s Irritation Index in order.', answer: 'Euphoria, Apathy, Annoyance, Antagonism.', explanation: 'It charts declining resident friendliness as overtourism escalates.' },
      { question: 'What is the "Demonstration Effect"?', answer: 'Host residents (especially youths) imitating tourists’ dress, speech, values, or spending habits.', explanation: 'It can spark unrealistic consumer expectations or culture loss.' },
      { question: 'Explain "Greenwashing" in hospitality marketing.', answer: 'Making exaggerated or false claims that a hotel/tour is eco-friendly while doing little real conservation.', explanation: 'Real eco-lodges publish verifiable water, waste, and local-hiring metrics.' },
      { question: 'Give two ways a waterfall resort can curb plastic bottle pollution.', answer: 'Provide filtered water refill stations with branded steel flasks and enforce strict "pack-in, pack-out" bag checks.', explanation: 'Prevention beats clean-up.' },
      { question: 'How does Enclave Tourism harm local farmers and crafts?', answer: 'Guests rarely step outside walled resorts to buy local snacks, guides, or crafts.', explanation: 'Community-linked tours invite guests safely into village markets.' },
    ],
  },
  {
    id: 'sss-tourism-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'First Term',
    order: 6,
    title: 'Tourist Attractions in Nigeria (North)',
    summary: 'Yankari Game Reserve & Wikki Warm Springs, Zuma & Aso Rocks, Gurara Falls, Kajuru Castle, Sukur Cultural Landscape, Mambilla Plateau, and Argungu/Durbar.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Northern Nigeria stretches from dramatic Abuja granite monoliths and lush Mambilla highland pastures to Bauchi’s warm wildlife springs and Borno/Adamawa mountain stone palaces. Mastering key northern attractions, states, and unique selling points is essential for Nigerian Tourism examinations and guiding.',
    definitions: [
      { term: 'Yankari Game Reserve (Bauchi)', meaning: 'Nigeria’s premier wildlife park boasting elephants, baboons, hippos, over 350 bird species, ancient Marshall Caves, and crystal-clear Wikki Warm Springs (31.1°C).' },
      { term: 'Sukur Cultural Landscape (Adamawa)', meaning: 'Nigeria’s first UNESCO World Heritage Site (1999)—a hilltop dry-stone Hidi palace, sacred terraces, and traditional iron-smelting village in Mandara Mountains.' },
      { term: 'Mambilla Plateau (Taraba)', meaning: 'Cool highland plateau (over 1,500 m altitude) offering mist-draped rolling hills, Ngel Nyaki forest, Chappal Waddi (Nigeria’s highest peak at 2,419 m), and highland tea farms.' },
      { term: 'Kajuru Castle (Kaduna)', meaning: 'Distinctive medieval-style granite castle perched on a rocky hill outside Kaduna, popular for weekend architectural getaways and panoramic valley views.' },
      { term: 'Durbar & Argungu', meaning: 'Signature northern cultural events: Emirate Royal Horse-Parade DURBAR (Kano, Katsina, Zazzau, Ilorin) and ARGUNGU Fishing Festival (Kebbi).' },
    ],
    formulas: [
      { label: 'Core Attraction Mapping Rule', expression: 'Attraction Name + Exact State + Natural/Man-Made Type + Distinct Highlight', notes: 'WAEC examiners award full marks only when you match the attraction cleanly to its correct State!' },
      { label: 'UNESCO World Heritage Twins in Nigeria', expression: '1. Sukur Cultural Landscape (Adamawa, 1999)   |   2. Osun-Osogbo Sacred Grove (Osun, 2005)', notes: 'Only two Nigerian sites currently hold UNESCO World Heritage inscription—memorize both!' },
    ],
    sections: [
      {
        heading: 'North-Central & North-East Highlights',
        paragraphs: [
          'Around the Federal Capital Territory and Niger State stand iconic granite monoliths: Zuma Rock ("Gateway to Abuja" along Suleja road in Niger State), towering Aso Rock behind Aso Villa, and booming Gurara Waterfalls (Niger State) flowing dramatically during rainy season.',
          'Plateau State charms with Shere Hills (rock climbing and Boy Scouts adventure training), Jos Wildlife Park, and Assop Falls—earning "Home of Peace and Tourism" from its temperate altitude. Further east stand Yankari (Bauchi), Gashaka-Gumti (Nigeria’s largest national park straddling Taraba & Adamawa), and Mambilla Plateau.',
        ],
      },
      {
        heading: 'North-West Heritage & Conservation Focus',
        paragraphs: [
          'Kano boasts centuries-old Ancient City Walls, Gidan Makama Museum, and Kurmi Market, alongside vivid Sallah Durbar cavalry processions. Kebbi’s Argungu International Fishing & Cultural Festival gathers thousands of bare-handed gourd fishermen leaping simultaneously into the Matan Fada river. Katsina’s 13th-century Gobarau Minaret stands as a mud-brick monument of Islamic scholarship.',
        ],
      },
    ],
    typesList: [
      { name: 'Natural Geological & Water', description: 'Granite inselbergs, waterfalls, springs, and cool mountain plateaus.', example: 'Wikki Warm Springs (Bauchi), Zuma Rock & Gurara Falls (Niger), Mambilla (Taraba).' },
      { name: 'Wildlife & Safari Parks', description: 'Protected savannahs and montane forests sheltering elephants, lions, and primates.', example: 'Yankari Game Reserve (Bauchi), Gashaka-Gumti National Park (Taraba/Adamawa).' },
      { name: 'Built Heritage & Cultural', description: 'Ancient walls, minarets, hilltop palaces, and equestrian/fishing pageants.', example: 'Sukur (Adamawa), Gobarau Minaret (Katsina), Kano Walls & Durbar.' },
    ],
    characteristics: [
      'Dry Harmattan season (Nov–March) offers crisp skies and clear road/park visibility for northern safaris.',
      'Wikki Warm Springs stays naturally heated year-round (~31°C) fed by geothermal underground fissures.',
      'High-altitude destinations (Jos Plateau & Mambilla) enjoy refreshing cool temperatures unlike coastal heat.',
      'Combining heritage museums with safari tours extends visitor length-of-stay across multiple states.',
    ],
    advantages: [
      'Showcases incredible ecological contrast—from savannah elephants to 2,419 m cloud peaks.',
      'Festivals like Argungu and Durbar drive massive interstate hotel, transport, and leather-craft sales.',
      'UNESCO status gives Sukur international conservation prestige.',
    ],
    disadvantages: [
      'Seasonal banditry/highway insecurity in certain corridors suppresses inbound international arrivals.',
      'Heavy rainy season (July–Oct) muddies unpaved park tracks inside reserves.',
      'Maintenance gaps (aging chalets or road potholes) weaken visitor repeat rate without sustained investment.',
    ],
    table: {
      title: 'Quick Directory of Top Northern Attractions',
      headers: ['Attraction', 'State', 'Category', 'Signature Highlight'],
      rows: [
        ['Yankari & Wikki Springs', 'Bauchi', 'Wildlife + Geothermal', 'Elephants & crystal 31°C spring swimming'],
        ['Sukur Cultural Landscape', 'Adamawa', 'UNESCO Heritage', 'Dry-stone palace & sacred mountain terraces'],
        ['Zuma Rock & Gurara Falls', 'Niger', 'Natural Landmark', 'Massive 725 m monolith & roaring waterfall'],
        ['Mambilla & Chappal Waddi', 'Taraba', 'Highland Eco', 'Nigeria’s highest mountain (2,419 m) & tea'],
        ['Gobarau Minaret', 'Katsina', 'Historic Built', 'Ancient mud-brick tower from Habe/Songhai era'],
        ['Argungu Festival', 'Kebbi', 'Cultural Event', 'Mass gourd & net traditional river fishing'],
      ],
    },
    diagram: {
      title: 'Northern Nigeria Eco-Cultural Belt Map',
      ascii:
        '   [Katsina: Gobarau] ─ [Kano: Durbar & Walls] ─ [Kebbi: Argungu]\n' +
        '           │\n' +
        '   [Niger/FCT: Zuma, Gurara, Aso] ─ [Jos/Bauchi: Shere, Yankari]\n' +
        '                                            │\n' +
        '                              [Adamawa/Taraba: Sukur, Mambilla]',
      description: 'Grouping northern sights into logical road-and-flight circuits makes multi-stop itinerary design practical.',
    },
    workedExamples: [
      {
        problem: 'An Abuja tour guide has foreign eco-travellers for 4 days wanting (1) Nigeria’s first UNESCO World Heritage site OR (2) warm-spring wildlife viewing. Recommend exact destinations, states, and best season.',
        steps: [
          '1. For UNESCO heritage: Sukur Cultural Landscape in Adamawa State (Mandara Mountains).',
          '2. For warm-spring + wildlife safari within closer drive/short flight: Yankari Game Reserve (Wikki Warm Springs) in Bauchi State.',
          '3. Best season: Dry season (November–March) when park roads are dry and animals gather cleanly near waterholes.',
        ],
        answer: 'Sukur (Adamawa) for UNESCO stone heritage; Yankari (Bauchi) for wildlife & Wikki Springs; ideal season Nov–March.',
      },
      {
        problem: 'Distinguish between Gobarau Minaret and Kano Ancient City Walls by State and origin.',
        steps: [
          'Gobarau Minaret stands in Katsina State—an ancient mud-brick mosque/watchtower linked to Islamic scholarship.',
          'Kano City Walls stand in Kano State—historic defensive mud ramparts encircling ancient Kurmi commercial city.',
        ],
        answer: 'Gobarau (Katsina—tower/mosque landmark); Kano Walls (Kano—defensive earthen ramparts).',
      },
    ],
    keyPoints: [
      'Yankari Game Reserve (Bauchi) hosts wildlife safaris and natural 31.1°C Wikki Warm Springs.',
      'Sukur Cultural Landscape (Adamawa) was inscribed as Nigeria’s first UNESCO World Heritage Site (1999).',
      'Zuma Rock & Gurara Waterfalls lie in Niger State; Aso Rock lies in FCT Abuja.',
      'Mambilla Plateau (Taraba) holds Nigeria’s highest peak, Chappal Waddi (2,419 m), plus tea estates.',
      'Argungu (Kebbi) celebrates communal bare-handed river fishing, while Kano/Katsina host regal Durbars.',
    ],
    topicSummary:
      'Northern Nigeria combines savannah safaris (Yankari, Gashaka-Gumti), dramatic granite peaks and highlands (Zuma Rock, Shere Hills, Mambilla Plateau), and ancient UNESCO/Emirate heritage (Sukur, Gobarau, Kano Walls, Argungu, Durbar).',
    practiceQuestions: [
      { question: 'In which Nigerian State is Yankari Game Reserve located, and what is the name of its famous warm spring?', answer: 'Bauchi State; Wikki Warm Springs.', explanation: 'Its clear ~31°C mineral water attracts year-round swimmers.' },
      { question: 'Name Nigeria’s first UNESCO World Heritage Site and its state.', answer: 'Sukur Cultural Landscape in Adamawa State (1999).', explanation: 'Known for its hilltop dry-stone Hidi palace and terraced farming.' },
      { question: 'Which State is officially nicknamed the "Home of Peace and Tourism" and why?', answer: 'Plateau State, owing to its cool mountain climate, Shere Hills, Assop Falls, and Jos Wildlife Park.', explanation: 'Higher altitude creates breezy weather year-round.' },
      { question: 'Name the highest mountain peak in Nigeria and the highland where it is found.', answer: 'Chappal Waddi (2,419 m) on the Mambilla Plateau, Taraba State.', explanation: 'Part of the Cameroon-Nigeria montane highland belt.' },
      { question: 'Which state hosts the Argungu International Fishing Festival?', answer: 'Kebbi State (along the Matan Fada River).', explanation: 'Hundreds of fishermen compete simultaneously using calabash gourds and hand nets.' },
      { question: 'Correct the common mistake: "Zuma Rock is inside Abuja FCT."', answer: 'Zuma Rock is physically located in Niger State (Madalla/Suleja axis) right along the border gateway into Abuja FCT.', explanation: 'Aso Rock is the iconic monolith inside Abuja FCT.' },
    ],
  },
  {
    id: 'sss-tourism-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'First Term',
    order: 7,
    title: 'Tourist Attractions in Nigeria (South)',
    summary: 'Obudu Mountain Resort, Calabar Carnival, Ikogosi Warm Springs, Olumo Rock, Erin-Ijesha, Osun-Osogbo UNESCO Grove, Idanre Hills, National Museum/Lekki Conservation, and Ogbunike Caves.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Southern Nigeria blankets coastal lagoons, mangrove canopy walkways, mist-cooled Cross River mountains, ancient Yoruba sacred forests, Benin royal bronze guilds, and vast limestone caverns. Together with northern sites, these attractions power Nigeria’s year-round cultural and eco-circuit.',
    definitions: [
      { term: 'Obudu Mountain Resort (Cross River)', meaning: 'Formerly Obudu Cattle Ranch; highland resort on the Sankwala Mountains (~1,576 m) featuring cool alpine climate, canopy walkway, cable-car valley views, and Grotto pool.' },
      { term: 'Osun-Osogbo Sacred Grove (Osun)', meaning: 'Nigeria’s second UNESCO World Heritage Site (2005)—dense riverside primary forest filled with shrines, sculptures, and the annual Osun-Osogbo Festival.' },
      { term: 'Ikogosi Warm Springs (Ekiti)', meaning: 'Rare natural phenomenon where a warm spring (~70°C source cooling to ~37°C) and a cold spring flow side-by-side into one confluence without losing distinct warmth.' },
      { term: 'Lekki Conservation Centre (Lagos)', meaning: '78-hectare urban wetland sanctuary run by NCF featuring Africa’s longest 401 m tree-top canopy walkway, monkeys, crocodiles, and mangroves.' },
      { term: 'Ogbunike Caves (Anambra)', meaning: 'Historic network of sandstone caverns linked by wooden stairs overlooking a sacred stream where bats shelter and visitors enter barefoot peacefully.' },
    ],
    formulas: [
      { label: 'Southern Eco-Heritage Circuits', expression: 'South-West Circuit (Lagos-Ogun-Osun-Ekiti-Ondo)   |   South-South/East Circuit (Cross River-Edo-Anambra-Enugu)', notes: 'Tour operators package compact 3-to-5-day regional loops to avoid exhausting cross-country transit.' },
      { label: 'Key Visitor Rules at Sacred Sites', expression: 'Respect Footwear Rules (Ogbunike) + No River Fishing (Osun Grove) + Certified Local Guide', notes: 'Following local taboos preserves sacred harmony and community welcome.' },
    ],
    sections: [
      {
        heading: 'South-West Attractions (Lagos to Ondo/Ekiti)',
        paragraphs: [
          'Lagos blends energetic nightlife and beaches (Tarkwa Bay, Eleko, La Campagne Tropicana) with Lekki Conservation Centre’s 401 m canopy walkway, Nike Art Gallery, National Museum Onikan, and Badagry Heritage Slave Route. Nearby Abeokuta (Ogun State) showcases Olumo Rock—the granite fortress where Egba warriors sheltered in the 19th century, now equipped with elevators and museum rooms.',
          'Further east lie Osun-Osogbo Sacred Grove (UNESCO), Erin-Ijesha (Olumirin) Seven-Stage Waterfalls (Osun), Ikogosi Warm Springs (Ekiti), and scenic Idanre Hills (Ondo)—perched atop 600+ stone steps beside ancient palace ruins.',
        ],
      },
      {
        heading: 'South-East & South-South Gems',
        paragraphs: [
          'Cross River shines with Obudu Mountain Resort, Cross River National Park (home to endangered Cross River gorillas), and Calabar Carnival ("Africa’s Biggest Street Party" every December). Edo preserves Benin City’s Igun Street Bronze Casters Guild (UNESCO-recognized artisan street) and Okomu National Park. In the South-East stand Anambra’s Ogbunike Caves, Enugu’s Ngwo Pine Forest & Awhum Waterfall Cave, and Abia’s National War Museum Umuahia plus Arochukwu Long Juju Slave Route.',
        ],
      },
    ],
    typesList: [
      { name: 'Coastal & Canopy Eco-Sites', description: 'Mangroves, beaches, wetlands, and misty highlands.', example: 'Lekki Conservation Centre (Lagos), Obudu Mountain Resort (Cross River).' },
      { name: 'Waterfalls, Springs & Caves', description: 'Hydrological and karst wonders carved over millennia.', example: 'Ikogosi (Ekiti), Erin-Ijesha (Osun), Ogbunike Caves (Anambra), Awhum (Enugu).' },
      { name: 'Living Craft & Sacred Heritage', description: 'UNESCO forests, fortress rocks, royal guilds, and memory museums.', example: 'Osun Grove (Osun), Olumo Rock (Ogun), Igun Bronze Street (Edo), War Museum (Abia).' },
    ],
    characteristics: [
      'Proximity to international airports (Lagos MMIA, Port Harcourt, Enugu, Calabar) eases diaspora inbound access.',
      'Vibrant December cultural festivals ("Detty December" Lagos + Calabar Carnival) create huge peak hotel demand.',
      'Thick rainforest canopy shelters rare primates like white-throated monkeys in Okomu and gorillas in Cross River.',
      'Many southern rocks and caves carry rich oral military or spiritual histories.',
    ],
    advantages: [
      'Strong commercial nightlife, Nollywood media buzz, and beach resorts attract diaspora spending.',
      'Compact interstate distances in the South-West allow easy multi-stop weekend school tours.',
      'International craft acclaim for Benin Bronzes and Osogbo batik/sculptures.',
    ],
    disadvantages: [
      'Coastal beach erosion and plastic tides demand constant clean-ups.',
      'Traffic gridlock on highway approaches slows excursion timing.',
      'Cable cars or mechanical lifts at mountain resorts stall if spare parts lag maintenance.',
    ],
    table: {
      title: 'Quick Directory of Top Southern Attractions',
      headers: ['Attraction', 'State', 'Highlight'],
      rows: [
        ['Lekki Conservation Centre', 'Lagos', '401 m canopy walkway & urban wetland wildlife'],
        ['Olumo Rock', 'Ogun', 'Historic Egba refuge rock with caves & museum'],
        ['Osun-Osogbo Grove', 'Osun', 'UNESCO sacred riverside art forest & festival'],
        ['Ikogosi Warm Springs', 'Ekiti', 'Warm & cold natural springs flowing side-by-side'],
        ['Idanre Hills', 'Ondo', '600-step mountain town & Owa ancient palace'],
        ['Obudu Mountain Resort', 'Cross River', 'Cool 1,576 m resort, grotto & Sankwala peaks'],
        ['Ogbunike Caves', 'Anambra', 'Sacred cavern network descending to cool stream'],
        ['National War Museum', 'Abia', 'Umuahia civil-war bunker & naval/air relics'],
      ],
    },
    diagram: {
      title: 'Southern Multi-Stop Student Tour Circuit',
      ascii:
        '  [Lagos: LCC & Badagry] ─▶ [Ogun: Olumo] ─▶ [Osun: Grove & Erin-Ijesha]\n' +
        '                                                    │\n' +
        '  [Cross River: Obudu/Calabar] ◀─ [Anambra: Ogbunike] ◀─ [Ekiti: Ikogosi]',
      description: 'Logical east-west highway routing lets tour companies chain ecological and heritage sites seamlessly.',
    },
    workedExamples: [
      {
        problem: 'A school principal plans a 2-day geography-and-history trip departing Lagos with 2 objectives: (a) walk Africa’s longest canopy walkway, and (b) climb a granite wartime fortress with an in-rock museum. Which exact 2 sites in which 2 states satisfy this?',
        steps: [
          '(a) Canopy walkway -> Lekki Conservation Centre, Lagos State (Day 1 morning).',
          '(b) Granite Egba wartime fortress -> Olumo Rock in Abeokuta, Ogun State (Day 2 morning, ~2 hours north).',
        ],
        answer: 'Lekki Conservation Centre (Lagos State) and Olumo Rock (Ogun State).',
      },
      {
        problem: 'Why do tour guides instruct visitors to remove their shoes before entering the main chambers of Ogbunike Caves in Anambra State?',
        steps: [
          '1. Cultural respect: local custodians honour the caves as sacred ancestral ground.',
          '2. Practical hygiene & grip: keeps wet sandstone steps free of mud while respecting long-standing local custom.',
        ],
        answer: 'Honours sacred local custom and respects custodial sanctuary etiquette.',
      },
    ],
    keyPoints: [
      'Osun-Osogbo Sacred Grove (Osun) is Nigeria’s second UNESCO World Heritage Site (2005).',
      'Ikogosi (Ekiti) uniquely blends side-by-side warm and cold natural springs.',
      'Lekki Conservation Centre (Lagos) houses a 401 m tree-top canopy walkway.',
      'Obudu Mountain Resort (Cross River) offers alpine highland coolness and mountain mist.',
      'Ogbunike Caves (Anambra), Igun Bronze Guild (Edo), Idanre (Ondo), and Olumo Rock (Ogun) anchor southern heritage.',
    ],
    topicSummary:
      'Southern Nigeria offers coastal sanctuaries (Lekki, Tarkwa Bay, Badagry), geological marvels (Olumo Rock, Ikogosi, Erin-Ijesha, Idanre, Ogbunike), highland escapes (Obudu), and living UNESCO/royal heritage (Osun-Osogbo, Igun Street, Calabar Carnival).',
    practiceQuestions: [
      { question: 'Name Nigeria’s second UNESCO World Heritage Site and its State.', answer: 'Osun-Osogbo Sacred Grove in Osun State (inscribed 2005).', explanation: 'Renowned for primary forest shrines and Susanne Wenger sculptures.' },
      { question: 'What natural wonder distinguishes Ikogosi Warm Springs in Ekiti State?', answer: 'A warm spring and a cold spring flow alongside each other into a single meeting confluence while retaining separate temperatures.', explanation: 'Tourists safely wade right at the warm-cold boundary.' },
      { question: 'State the location and famous wooden attraction inside Lekki Conservation Centre.', answer: 'Lagos State; its 401-metre canopy walkway (longest in Africa).', explanation: 'Visitors spot monkeys and wetland birds above the swamp forest.' },
      { question: 'In which State is the National War Museum located?', answer: 'Abia State (Umuahia).', explanation: 'Built partly inside the historic Ojukwu Bunker.' },
      { question: 'Name the Cross River street parade dubbed "Africa’s Biggest Street Party."', answer: 'Calabar Carnival (held annually in December).', explanation: 'Features costumed bands, floats, and international troupes.' },
      { question: 'Which Edo State street is famous worldwide for traditional lost-wax bronze casting?', answer: 'Igun Street (Bronze Casters Guild) in Benin City.', explanation: 'Craft families have passed casting skills down generations.' },
    ],
  },
  {
    id: 'sss-tourism-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'First Term',
    order: 8,
    title: 'Festivals & Cultural Heritage Sites',
    summary: 'Calendar of Nigerian Festivals (Osun-Osogbo, Eyo, New Yam/Iri Ji, Ojude Oba, Argungu, Ofala, Durbar), Intangible Heritage, Festival Planning, and Cultural Preservation.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Festivals turn quiet Nigerian towns into living theatres of silk, coral beads, talking drums, masquerades, and communal feasting. Far beyond entertainment, festivals cement ancestral peace, pass oral history to youths, and ignite massive seasonal demand for hospitality, tailors, and transport.',
    definitions: [
      { term: 'Cultural Festival', meaning: 'Periodic public celebration uniting music, regalia, ritual thanksgiving, masquerades, and civic pride around harvest, royalty, or historical milestones.' },
      { term: 'Intangible Cultural Heritage', meaning: 'Non-physical living traditions passed down—songs, oral praise poetry, weaving/pottery skills, Durbar riding skills, and masquerade choreography.' },
      { term: 'Eyo Festival (Adamu Orisha)', meaning: 'Iconic Lagos Island white-robed masquerade procession carrying ornate hats and opambata staffs to honour eminent Lagosians and usher peace.' },
      { term: 'Ojude Oba (Ijebu-Ode)', meaning: 'Dazzling post-Eid cultural festival in Ogun State where colourfully dressed age-grades (Regberegbe) and horsemen pay homage to the Awujale.' },
      { term: 'Iri Ji (New Yam Festival)', meaning: 'Thanksgiving celebration across Igboland and neighbouring eastern communities marking the first harvest of sacred yam tubers.' },
    ],
    formulas: [
      { label: 'Successful Festival Blueprint', expression: 'Cultural Authenticity + Crowd Security + Hospitality Beds + Advance Calendar Publicity = Global Tourism Magnet', notes: 'Publishing fixed annual dates early lets diaspora travellers book flights months ahead!' },
      { label: 'Heritage Categories', expression: 'Tangible Heritage (Monuments, Bronze Heads, Walls)   +   Intangible Heritage (Songs, Dances, Weaving, Recipes)', notes: 'Both require active documentation so modern urban shifts do not erase them.' },
    ],
    sections: [
      {
        heading: 'Signature Nigerian Festivals Across Geo-Zones',
        paragraphs: [
          'Every region anchors the cultural calendar: Eyo Festival and Calabar Carnival along the coast; Ojude Oba (Ijebu-Ode, Ogun) and Osun-Osogbo (Osun) in the South-West; Ofala Festival (Onitsha/Igbo monarchies) and Iri Ji Ohuru celebrating yam abundance in the South-East; Kwagh-Hir puppetry & dance theatre (Tiv, Benue—UNESCO Intangible Heritage); and majestic Sallah Durbar cavalcades (Kano, Katsina, Zaria, Bida, Ilorin) plus Argungu Fishing (Kebbi) across the North.',
          'Each event drives an instant boom for aso-oke/akwete/etibor weavers, drummers, caterers, photographers, and guesthouses.',
        ],
      },
      {
        heading: 'Managing Festivals Safely Without Losing Soul',
        paragraphs: [
          'To turn local feasts into global attractions cleanly, organizers must lock fixed predictable dates, arrange medical first-aid tents and crowd barriers, train stewards in respectful photo etiquette around sacred groves, and archive elders’ songs in museums and digital libraries.',
        ],
      },
    ],
    typesList: [
      { name: 'Harvest & Agrarian Festivals', description: 'Giving thanks for bountiful yam, fish, or millet yields.', example: 'New Yam (Iri Ji), Argungu Fishing Festival.' },
      { name: 'Royal Homage & Pageantry', description: 'Demonstrating civic unity around traditional rulers.', example: 'Ofala Festival (Onitsha), Ojude Oba (Ijebu-Ode), Sallah Durbar (Kano/Katsina).' },
      { name: 'Masquerade, Puppetry & Street Carnival', description: 'Costumed choreography, oral drama, and brass-band parades.', example: 'Eyo Festival (Lagos), Kwagh-Hir Puppetry (Benue), Calabar Carnival (Cross River).' },
    ],
    characteristics: [
      'Blending colourful couture fashion (Regberegbe uniforms, royal corals, turbaned cavalry) draws high diaspora attendance.',
      'Boosts local artisan industries (aso-oke, bronze bells, leather saddles, beadwork) weeks before the event.',
      'Fixed calendar dates boost international tour package pre-sales dramatically.',
      'Strict safety barriers and clean water stations turn chaotic crowds into orderly cultural spectacles.',
    ],
    advantages: [
      'Strengthens communal solidarity and resolves family disputes ahead of celebrations.',
      'Preserves indigenous languages, praise poetry (oriki/kirari), and traditional culinary recipes.',
      'Generates huge short-term hospitality revenue for smaller historic towns.',
    ],
    disadvantages: [
      'Traffic gridlock, noise, and rubbish peaks if municipal waste trucks lag behind.',
      'Pickpocketing or stampedes occur when crowd capacity lacks uniformed marshals.',
      'Over-commercial sponsorship logos can clash visually with centuries-old heritage attire.',
    ],
    table: {
      title: 'Major Nigerian Cultural Festivals & States',
      headers: ['Festival', 'Primary Location', 'Key Cultural Highlight'],
      rows: [
        ['Eyo (Adamu Orisha)', 'Lagos Island (Lagos)', 'White flowing robes, broad hats & opambata staffs'],
        ['Ojude Oba', 'Ijebu-Ode (Ogun)', 'Regberegbe fashion age-grades & horse riders'],
        ['Osun-Osogbo', 'Osogbo (Osun)', 'Arugba calabash procession to UNESCO Sacred Grove'],
        ['Ofala & Iri Ji', 'Anambra / South-East', 'Igwe royal outing & sacred New Yam thanksgiving'],
        ['Kwagh-Hir', 'Benue (Tiv)', 'UNESCO-listed storytelling puppetry & masquerades'],
        ['Sallah Durbar', 'Kano / Katsina / Zaria / Bida', 'Armoured horses, trumpets & royal homage gallop'],
      ],
    },
    diagram: {
      title: 'Festival Economic Value Chain',
      ascii:
        ' [3 Months Before: Tailors, Bead Makers, Printers Earn]\n' +
        '                     │\n' +
        ' [Festival Week: Flights, Buses, Hotels & Caterers Sell Out!]\n' +
        '                     │\n' +
        ' [Aftermath: Cultural Videos Inspire Next Year’s Diaspora Bookings]',
      description: 'Festivals generate livelihoods long before opening day and advertise destinations worldwide afterward.',
    },
    workedExamples: [
      {
        problem: 'Distinguish between Tangible Heritage and Intangible Heritage using two Nigerian examples for each.',
        steps: [
          '1. Tangible Heritage (physical objects/buildings): Kano Ancient Walls and Benin Bronze Heads.',
          '2. Intangible Heritage (living skills/performances): Kwagh-Hir puppetry theatre (Benue) and Ojude Oba Regberegbe horse/fashion homage.',
        ],
        answer: 'Tangible: physical artifacts/monuments; Intangible: living performances, craft mastery, and oral traditions.',
      },
      {
        problem: 'A small town’s traditional harvest festival attracts 15,000 extra visitors for 2 days, overwhelming 4 small guesthouses and leaving overflowing street trash. Suggest 3 planning fixes for next year.',
        steps: [
          '1. Introduce certified Homestay Host programs so tidy local family homes rent safe rooms for overflow guests.',
          '2. Set up colour-coded waste bins + paid youth sanitation squads clearing streets hourly.',
          '3. Publish an exact fixed festival date + park-and-ride shuttle zone outside the narrow town core.',
        ],
        answer: 'Certified homestays, youth waste-clearance crews, and park-and-ride shuttles with fixed advance dates.',
      },
    ],
    keyPoints: [
      'Festivals showcase living heritage spanning harvest (Iri Ji, Argungu), royalty (Durbar, Ofala, Ojude Oba), and street theatre (Eyo, Kwagh-Hir).',
      'Intangible heritage covers performances, crafts, language, and oral history rather than stone buildings.',
      'Fixing annual festival calendars early enables international tour operators to sell trips ahead.',
      'Festival revenues ripple early to weavers, drummers, caterers, and homestay hosts.',
      'Crowd marshals, first-aid booths, and hourly sanitation keep large cultural gatherings safe.',
    ],
    topicSummary:
      'Nigeria’s cultural calendar—from Ojude Oba, Eyo, and Osun-Osogbo to Iri Ji, Ofala, Kwagh-Hir, Argungu, and Durbar—links deep ancestral meaning with vibrant hospitality demand when supported by fixed calendars, waste plans, and crowd safety.',
    practiceQuestions: [
      { question: 'What group of brightly dressed participants marches by age-grade during Ojude Oba in Ijebu-Ode?', answer: 'The Regberegbe (traditional age-grade societies).', explanation: 'Each age-grade wears matching luxury fabric to pay homage to the Awujale.' },
      { question: 'Which Benue State storytelling and puppetry tradition is listed as UNESCO Intangible Heritage?', answer: 'Kwagh-Hir theatre.', explanation: 'Combines carved puppets, masquerades, dance, and social satire.' },
      { question: 'Explain why publishing fixed annual festival dates helps inbound tourism.', answer: 'International travellers and tour agencies need months of lead time to book affordable flights, visas, and leave.', explanation: 'Unpredictable last-minute dates limit visitors to local day-trippers.' },
      { question: 'Name the traditional Lagos masquerade procession clad in flowing white robes and carrying opambata staffs.', answer: 'Eyo Festival (Adamu Orisha Play).', explanation: 'Iconic cultural symbol of Lagos Island.' },
      { question: 'Distinguish between Ofala and Iri Ji.', answer: 'Ofala is a royal anniversary/outing festival led by a monarch (like the Obi of Onitsha), whereas Iri Ji (New Yam) is an agricultural harvest thanksgiving.', explanation: 'Both strengthen Igbo civic unity and hospitality.' },
      { question: 'How can small rural festival towns handle visitor room shortages without building giant hotels?', answer: 'Train and certify safe local Homestay Hosts plus pitched eco-glamping camps.', explanation: 'Spreads cash directly into ordinary households.' },
    ],
  },
];
