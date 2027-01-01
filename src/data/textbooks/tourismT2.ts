import type { ExtraSubjectTopic } from '../../types';

export const TOURISM_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-tourism-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'Second Term',
    order: 9,
    title: 'Top Nigerian Tourist Attractions',
    summary: 'Cross-Regional Synthesis & Flagship Circuits, Comparing Eco vs Cultural vs Adventure Gems, Infrastructure Audit, and Crafting Multi-Day Itineraries.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Knowing individual sites is step one; real tourism professionals weave flagship attractions across North and South into compelling, logistically realistic 3-day to 10-day itineraries—matching distances, seasons, domestic airports, and budgets so guests experience Nigeria’s diversity effortlessly.',
    definitions: [
      { term: 'Tourist Circuit', meaning: 'Planned travel route linking three or more nearby attractions in a logical geographic loop with minimal wasted backtracking.' },
      { term: 'Anchor (Flagship) Attraction', meaning: 'Iconic drawcard strong enough alone to motivate long-distance trips (e.g., Yankari, Obudu, Calabar Carnival, Osun-Osogbo).' },
      { term: 'Secondary (Stopover) Attraction', meaning: 'Engaging museum, craft street, or scenic rock visited along the way between major flagship stops (e.g., Benin Igun Street or Kajuru Castle).' },
      { term: 'Itinerary', meaning: 'Day-by-day schedule listing transit modes, drive times, meal stops, guided tours, entry fees, and hotel check-ins.' },
      { term: 'Hub-and-Spoke Routing', meaning: 'Base staying at one central city hotel (e.g., Abuja or Lagos) while making smooth day-trips outward to surrounding sights.' },
    ],
    formulas: [
      { label: 'Realistic Transit Time Rule', expression: 'Effective Touring Hours = Daylight Window (10 hrs) − (Road Drive Time + Traffic Buffer + Meal Stops)', notes: 'Packing 4 distant towns into 1 day leaves exhausted guests glaring through bus windows!' },
      { label: 'Flagship Diversity Triangle', expression: 'Nigeria Best-Of Route = Savannah Wildlife (Yankari) + Highland Mist (Obudu/Mambilla) + Living Heritage (Osogbo/Kano/Benin)', notes: 'Shows foreigners Nigeria holds far more than megacity traffic.' },
    ],
    sections: [
      {
        heading: 'Comparing Flagship Attractions by Experience & Season',
        paragraphs: [
          'Peak timing differs sharply across regions: northern wildlife parks (Yankari, Kainji Lake, Kamuku) shine November–April when grass is short and dry waterholes concentrate elephants and antelopes. Conversely, waterfalls like Gurara (Niger), Erin-Ijesha (Osun), and Assop (Plateau) roar most majestically July–October during rainy floods.',
          'Cultural highlights cluster around specific religious/harvest windows—Durbar on Eid holidays, Osun-Osogbo in August, Calabar Carnival every December—allowing smart planners to maintain year-round sales.',
        ],
      },
      {
        heading: 'Auditing Nigeria’s Infrastructure Gaps Honestly',
        paragraphs: [
          'Great tours require realistic contingency planning: pairing regional flights (Lagos -> Calabar, Abuja -> Yola) with vetted 4x4 park drivers rather than risky overnight intercity buses; confirming hotel solar/inverter backups; pre-paying state park permits; and briefing visitors sensitively on dress codes and photography permissions.',
        ],
      },
    ],
    typesList: [
      { name: 'South-West Heritage Loop', description: 'Lagos (LCC/Badagry) -> Abeokuta (Olumo) -> Osogbo (Sacred Grove) -> Ikogosi.', example: 'Ideal 5-day domestic school or diaspora cultural tour.' },
      { name: 'Northern Safari & Highlands Loop', description: 'Abuja (Gurara/Zuma) -> Jos (Shere Hills) -> Bauchi (Yankari) -> Kano (Walls/Durbars).', example: 'Best dry-season Dec–March wildlife + heritage combo.' },
      { name: 'Cross River Mountain-Coast Loop', description: 'Calabar Marina/Museum -> Cross River National Park -> Obudu Mountain Resort.', example: 'Unmatched rainforest biodiversity plus alpine climate in one state.' },
    ],
    characteristics: [
      'Logical circuits minimize road fatigue and maximize actual boots-on-ground exploration time.',
      'Combining domestic air hops with local vehicles solves Nigeria’s long highway distances.',
      'Seasonality pairing keeps tour operators profitable during both rainy and dry months.',
      'Clear buffer times guard itineraries against unexpected highway delays.',
    ],
    advantages: [
      'Multi-day packaged circuits raise average visitor spend dramatically.',
      'Secondary attractions along routes receive welcome food and craft business.',
      'Pre-vetted drivers and guides boost foreign traveller safety confidence.',
    ],
    disadvantages: [
      'Potholed access roads to remote parks increase vehicle breakdown costs.',
      'High domestic jet fuel fares squeeze mid-budget student group air loops.',
      'Inconsistent maintenance at state resorts forces operators to inspect rooms beforehand.',
    ],
    table: {
      title: 'Seasonal Pairing of Nigeria’s Flagship Attractions',
      headers: ['Season', 'Optimal Destinations', 'Why It Peaks Then'],
      rows: [
        ['Dry Season (Nov–Mar)', 'Yankari, Kainji, Sukur, Mambilla, Kano', 'Short grass reveals wildlife; dry mountain trails; cool Harmattan skies'],
        ['Rainy Peak (Jul–Oct)', 'Gurara Falls, Erin-Ijesha, Assop Falls, Osun Festival', 'Thundering full waterfalls & lush emerald rainforest'],
        ['Festive Dec (Dec–Jan)', 'Calabar Carnival, Lagos Beaches, Detty December', 'Major street parades, concerts & diaspora homecoming'],
      ],
    },
    diagram: {
      title: 'Hub-and-Spoke Day Excursion Layout (Abuja Hub)',
      ascii:
        '            [ Gurara Falls (90 min NW) ]\n' +
        '                       ^\n' +
        '  [Zuma Rock] <─── [ ABUJA HUB ] ───> [Aso Rock & Arts Village]\n' +
        '                       v\n' +
        '            [ Kajuru Castle (Kaduna axis) ]',
      description: 'Tourists unpack once in a central Abuja hotel while branching smoothly to nearby icons.',
    },
    workedExamples: [
      {
        problem: 'Design a realistic 3-day South-West school excursion departing Lagos that avoids daily hotel changes beyond Abeokuta/Osogbo while featuring 1 canopy sanctuary, 1 historic rock, and 1 UNESCO forest.',
        steps: [
          'Day 1 (Lagos): Morning visit to Lekki Conservation Centre (canopy walkway); afternoon drive to Abeokuta; check into hostel/hotel.',
          'Day 2 (Ogun -> Osun): Morning ascent & museum tour at Olumo Rock; afternoon drive to Osogbo; brief check-in & craft market.',
          'Day 3 (Osun -> Lagos): Morning guided tour of Osun-Osogbo UNESCO Sacred Grove; lunch; afternoon return drive to Lagos.',
        ],
        answer: 'Day 1: LCC + transfer Abeokuta; Day 2: Olumo Rock + transfer Osogbo; Day 3: Osun Grove + return Lagos.',
      },
      {
        problem: 'A travel planner quotes 7 hours drive from Lagos to Obudu Mountain Resort in a 1-day bus trip. Identify the critical planning error.',
        steps: [
          '1. Actual highway distance Lagos -> Calabar/Obudu exceeds 750–800 km (~14–16 hours road drive!).',
          '2. Underestimating road speed causes dangerous night driving and missed check-ins.',
          '3. Fix: Fly Lagos -> Calabar or Enugu (~1 hr), then take a morning 4–5 hr scenic drive up Obudu!',
        ],
        answer: 'Grossly underestimated distance (~800 km takes ~14+ hrs by bus); fly to Calabar/Enugu first.',
      },
    ],
    keyPoints: [
      'A well-built Tourist Circuit links attractions cleanly without exhausting backtracking.',
      'Dry season favours wildlife safaris; rainy season peaks waterfall flow.',
      'Nigeria’s vast land area makes domestic flights + local road spokes smartest for multi-region tours.',
      'Hub-and-spoke stays eliminate tiring daily suitcase packing.',
      'Pre-vetting access roads, backup power, and seasonal calendars safeguards guest satisfaction.',
    ],
    topicSummary:
      'Packaging Nigeria’s flagship attractions requires matching North and South highlights to optimal seasons, pairing domestic flights with hub-and-spoke drives, and spacing daily itineraries realistically.',
    practiceQuestions: [
      { question: 'What is the difference between a Flagship (Anchor) attraction and a Secondary attraction?', answer: 'An Anchor attraction alone pulls tourists from afar (e.g., Yankari), while a Secondary attraction adds welcome stops along the transit route (e.g., roadside craft gallery).', explanation: 'Both boost total trip length and spend.' },
      { question: 'Why is November–March ideal for visiting Yankari Game Reserve?', answer: 'Dry weather keeps roads firm and forces animals out of thinning bush toward Wikki Springs and Gaji River waterholes.', explanation: 'Rainy tall grass hides wildlife.' },
      { question: 'Explain Hub-and-Spoke itinerary routing with an example.', answer: 'Staying in one central city hotel (e.g., Abuja) while taking day trips to surrounding sights (Gurara Falls, Zuma Rock, Usuma Dam).', explanation: 'Saves constant hotel check-in/out stress.' },
      { question: 'Name one waterfall that looks dramatically fuller during July–September rains.', answer: 'Gurara Waterfalls (Niger State) or Erin-Ijesha (Osun State).', explanation: 'Dry-season flow slows to slender streams.' },
      { question: 'Give two practical precautions a Nigerian tour operator checks before booking rural mountain lodges.', answer: 'Verified backup solar/generator power and current road passability after heavy rains.', explanation: 'Prevents guest discomfort far from cities.' },
      { question: 'Which airline + road combo efficiently links Lagos tourists to Obudu Mountain Resort?', answer: 'Fly Lagos -> Calabar (or Enugu) by air, then transfer by daylight 4x4/coaster bus to Obudu.', explanation: 'Avoids an exhausting 15-hour cross-country road haul.' },
    ],
  },
  {
    id: 'sss-tourism-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'Second Term',
    order: 10,
    title: 'Travel Agencies & Tour Operators',
    summary: 'Retail Travel Agent vs Wholesale Tour Operator, Commission vs Package Margin, Dynamic Packaging, BSP/IATA Accreditation, and Itinerary Costing.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Travellers rarely call 14 separate airlines, hotel managers, and park rangers individually. Behind smooth holidays work two distinct intermediaries: Tour Operators who assemble raw flights, beds, and guides into finished packages ("manufacturers"), and Travel Agencies who advise customers and retail those trips ("shops").',
    definitions: [
      { term: 'Tour Operator', meaning: 'Wholesale company buying bulk airline seats, hotel room blocks, and coach transport to bundle them into single-price inclusive tour packages.' },
      { term: 'Travel Agency', meaning: 'Retail intermediary advising travellers and booking flights, visas, hotels, insurance, and operators’ packages on commission or service fee.' },
      { term: 'IATA Accreditation', meaning: 'International Air Transport Association licence authorizing vetted agencies to issue airline tickets directly via GDS/BSP settlement.' },
      { term: 'GDS (Global Distribution System)', meaning: 'Real-time B2B reservation networks (Amadeus, Sabre, Travelport) linking travel agents instantly to global airline and hotel inventories.' },
      { term: 'Package Mark-Up vs Commission', meaning: 'Tour Operators add a profit MARK-UP onto bulk net costs; Travel Agents earn a percentage COMMISSION (or booking fee) from suppliers/operators.' },
    ],
    formulas: [
      { label: 'Tour Package Selling Price', expression: 'Unit Cost = (Shared Fixed Costs / Group Size) + Per-Guest Variable Costs   │   Price = Unit Cost + Profit Mark-Up', notes: 'Larger tour groups spread bus rental and guide fees across more heads, dropping cost per guest!' },
      { label: 'Distribution Chain', expression: 'Principals (Airlines/Hotels) ─▶ Tour Operators (Bulk Assemblers) ─▶ Travel Agencies (Retail Advice) ─▶ Tourist', notes: 'Direct OTAs also link principals straight to guests online.' },
    ],
    sections: [
      {
        heading: 'How Tour Operators and Travel Agents Differ',
        paragraphs: [
          'Think of a baker versus a supermarket: a Tour Operator (Inbound, Outbound, or Domestic) contracts wholesale rates ("net rates") with Air Peace, Transcorp Hilton, and safari guides 6 months ahead, takes inventory risk, and sells a complete "5-Day Calabar Experience" package.',
          'A Travel Agency does not normally own buses or hold hotel bed risk; instead, it advises individual clients on visa documents, compares fares across GDS screens (Amadeus/Sabre), sells standalone airline tickets, or retails tour operators’ packages.',
        ],
      },
      {
        heading: 'Value of Human Advisors in the Online Era',
        paragraphs: [
          'Though OTAs cut basic ticket commissions, smart Nigerian agencies survive by specializing: corporate travel desk management, complex Schengen/UK/US visa advisory, group pilgrimages, luxury bespoke honeymoons, and rapid 24/7 crisis re-booking when flights get cancelled.',
        ],
      },
    ],
    typesList: [
      { name: 'Inbound Tour Operator', description: 'Based in Nigeria, crafting and servicing ground packages for arriving foreign visitors.', example: 'Receiving UK tourists at Abuja Airport for a Yankari-Kano loop.' },
      { name: 'Outbound Tour Operator', description: 'Packaging overseas trips (Dubai, Zanzibar, Kigali, London) for Nigerian residents.', example: 'Selling bundled Lagos-Zanzibar Eid holiday groups.' },
      { name: 'Retail / Corporate Travel Agency', description: 'Ticketing, hotel reservations, and travel-policy compliance for companies and families.', example: 'Managing monthly staff flights for an oil-servicing firm.' },
    ],
    characteristics: [
      'Tour Operators act as "wholesalers/principals" carrying contract volume risk.',
      'Travel Agencies act as "retailers/brokers" matching clients cleanly to suppliers.',
      'GDS software lets agents reserve multi-leg airline routes in seconds.',
      'Group fixed costs (bus hire + lead guide) drop sharply per person as group bookings fill.',
    ],
    advantages: [
      'Saves travellers days of research, hidden scams, and fragmented bank transfers.',
      'Bulk wholesale rates often make a package cheaper than buying each item solo.',
      'Dedicated agents fix cancelled flights or lost baggage swiftly at 2 a.m.',
    ],
    disadvantages: [
      'Low-margin flight-only agents suffer whenever airlines cut commission to 0%.',
      'Tour operators lose cash fast if prepaid hotel room blocks go unsold.',
      'Unregistered street fraudsters damage honest NANTA-certified agencies’ trust.',
    ],
    table: {
      title: 'Tour Operator vs Travel Agency',
      headers: ['Feature', 'Tour Operator', 'Travel Agency'],
      rows: [
        ['Supply Role', 'Manufacturer / Wholesaler of packages', 'Retailer / Advisor of travel items'],
        ['Risk Carried', 'Contracts bulk beds/buses in advance (high risk)', 'Sells on demand per booking (low inventory risk)'],
        ['Income Source', 'Profit mark-up above bulk net cost', 'Supplier commission + client service fee'],
        ['Core Output', 'All-inclusive multi-day tour packages', 'Tickets, visas, insurance & operator packages'],
      ],
    },
    diagram: {
      title: 'Tourism Distribution Channels',
      ascii:
        ' [Hotels / Airlines / Parks]\n' +
        '       │                \\\n' +
        '  (Wholesale Bulk)    (Direct Web/App)\n' +
        '       v                  \\\n' +
        ' [Tour Operator]           │\n' +
        '       │                   │\n' +
        ' [Travel Agency] ───> [ TOURIST ] <──┘',
      description: 'Suppliers sell through two-tier wholesale/retail channels OR directly via modern mobile apps.',
    },
    workedExamples: [
      {
        problem: 'A domestic Tour Operator organizes a 2-day Abeokuta trip for 20 tourists. Shared fixed costs: Bus hire ₦360,000 + Tour guide ₦40,000. Per-guest variable costs: Hotel + meals + tickets = ₦55,000 each. Add a 20% profit mark-up on total unit cost to find the selling price per tourist.',
        steps: [
          'Total shared fixed cost = ₦360,000 + ₦40,000 = ₦400,000.',
          'Fixed cost per tourist = ₦400,000 / 20 = ₦20,000.',
          'Total unit cost per tourist = ₦20,000 + ₦55,000 = ₦75,000.',
          'Selling price with 20% mark-up = ₦75,000 × 1.20 = ₦90,000 per tourist!',
        ],
        answer: '₦90,000 per tourist (unit cost ₦75,000 + ₦15,000 profit).',
      },
      {
        problem: 'If a retail Travel Agency sells 15 tickets of that ₦90,000 package and earns 10% commission from the Tour Operator, what total commission does the agency earn?',
        steps: [
          'Gross booking sales = 15 × ₦90,000 = ₦1,350,000.',
          'Agency 10% commission = 0.10 × ₦1,350,000 = ₦135,000.',
        ],
        answer: '₦135,000 agency commission.',
      },
    ],
    keyPoints: [
      'Tour Operators bundle bulk flights, lodging, and excursions into unified packages ("manufacturers").',
      'Travel Agencies retail tickets, operator packages, visas, and insurance ("advisors/shops").',
      'GDS systems (Amadeus, Sabre, Travelport) connect agents to live global availability.',
      'In Nigeria, NANTA (National Association of Nigeria Travel Agencies) and NCAA regulate agencies.',
      'Package unit cost drops as group size spreads shared bus and guide fees.',
    ],
    topicSummary:
      'Tour Operators assemble bulk transport and lodging into priced packages while Travel Agencies retail advice, ticketing, and packages via GDS networks—surviving OTA disruption through visa expertise, corporate service, and itinerary curation.',
    practiceQuestions: [
      { question: 'Differentiate briefly between a Tour Operator and a Travel Agency.', answer: 'A Tour Operator contracts bulk components to create inclusive tour packages, while a Travel Agency advises clients and retails tickets, hotels, or operators’ packages.', explanation: 'Operators carry inventory risk; agencies focus on brokerage and service.' },
      { question: 'Give two examples of Global Distribution Systems (GDS).', answer: 'Amadeus and Sabre (or Travelport/Galileo).', explanation: 'Core booking terminals for IATA travel professionals.' },
      { question: 'What does NANTA stand for in Nigerian travel trade?', answer: 'National Association of Nigeria Travel Agencies.', explanation: 'Protects consumer trust and industry ethics across Nigerian agencies.' },
      { question: 'Why does per-person tour price fall when a 30-seater bus carries 28 guests instead of 14?', answer: 'The fixed coach rental and driver allowance are divided among twice as many paying passengers.', explanation: 'Break-even load factor is critical for tour profitability.' },
      { question: 'How can a brick-and-mortar Nigerian travel agent beat cheap online OTAs?', answer: 'By offering specialist visa paperwork audits, corporate credit accounts, bespoke luxury itineraries, and 24/7 emergency rebooking.', explanation: 'Personalized trust beats faceless web forms during travel crises.' },
      { question: 'Calculate unit cost per guest if fixed coach cost is ₦240,000 for 12 guests and variable meals/entry = ₦30,000/guest.', answer: '(₦240,000 / 12) + ₦30,000 = ₦20,000 + ₦30,000 = ₦50,000.', explanation: 'Divide shared fixed costs by headcount first, then add variable spend.' },
    ],
  },
  {
    id: 'sss-tourism-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'Second Term',
    order: 11,
    title: 'Transport & Aviation in Tourism',
    summary: 'Four Modes (Air, Road, Rail, Water), Full-Service vs Low-Cost Carriers (LCC), IATA Airport & Airline Codes, Aviation Freedoms, and Multimodal Interchanges.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Without transport, tourism is physically impossible! Transport is both a functional bridge carrying visitors across states and oceans, and sometimes the main attraction itself—like a scenic coastal ferry or classic mountain cable car. Aviation carries over half of all international tourists globally.',
    definitions: [
      { term: 'Four Transport Modes', meaning: 'Air (fastest long-haul), Road (most flexible door-to-door coaches/cars), Rail (mass overland & scenic trains), Water (ferries, boat cruises).' },
      { term: 'Low-Cost Carrier (LCC)', meaning: 'No-frills airline offering cheap base fares by flying single aircraft models fast, charging extra for checked bags, seat selection, and onboard snacks.' },
      { term: 'Full-Service Carrier (FSC)', meaning: 'Traditional airline including checked baggage, hot meals, multi-cabin classes, and loyalty miles in the fare (e.g., British Airways, Ethiopian Airlines).' },
      { term: 'Hub-and-Spoke Airport', meaning: 'Major hub airport (like Addis Ababa, Lagos MMIA, or Doha) concentrating feeder flights from smaller cities onto long-haul jets.' },
      { term: 'Charter Flight', meaning: 'Whole aircraft hired privately by a tour operator or pilgrimage board on specific dates rather than year-round public schedules.' },
    ],
    formulas: [
      { label: 'Essential Nigerian IATA 3-Letter Codes', expression: 'LOS = Lagos (Murtala Muhammed)   |   ABV = Abuja (Nnamdi Azikiwe)   |   KAN = Kano   |   PHC = Port Harcourt   |   CBQ = Calabar   |   ENU = Enugu', notes: 'IATA codes use 3 uppercase letters on every baggage tag and boarding pass!' },
      { label: 'Airline Efficiency Metric', expression: 'Passenger Load Factor (%) = (Sold Seats / Total Available Seats) × 100%', notes: 'Airlines need ~75–85% load factors consistently to cover fuel, leasing, and crew costs.' },
    ],
    sections: [
      {
        heading: 'Comparing Modes Across Nigerian Tourism',
        paragraphs: [
          'ROAD remains king for short-to-medium domestic tours (school buses, SUVs, ride-hailing), offering door-to-door access right to rural waterfall gates—yet suffers traffic jams and wear on bad highways. RAIL (Lagos-Ibadan standard-gauge, Abuja-Kaduna) provides comfortable congestion-free land speed for family and business trips when stations link smoothly to local taxis.',
          'WATER transport spans coastal passenger ferries in Lagos Lagoon, river canoes in Niger Delta creeks, and luxury global cruise liners. AIR leads intercontinental and inter-regional Nigerian links (Lagos-Abuja takes 70 minutes vs 12+ road hours).',
        ],
      },
      {
        heading: 'Full-Service vs Low-Cost Airline Economics',
        paragraphs: [
          'Low-Cost Carriers cut expenses by unbundling services ("ancillary revenue": pay separately for suitcases, legroom, priority boarding), flying high daily utilization with 25-minute gate turnarounds, and selling direct online. Full-Service Carriers win high-yield business passengers through airport lounges, global alliance connections, and complimentary bags.',
        ],
      },
    ],
    typesList: [
      { name: 'Air Transport', description: 'Commercial scheduled flights, charter flights, domestic hops, helicopters.', example: 'Abuja (ABV) to Lagos (LOS) or London Heathrow (LHR).' },
      { name: 'Road & Rail', description: 'Luxury executive coaches (ABC/GIG), SUVs, standard-gauge passenger rail.', example: 'Mobolaji Johnson Station Lagos to Moniya Ibadan rail corridor.' },
      { name: 'Maritime & Waterways', description: 'Lagoon catamarans, boat cruises, river taxis, ocean cruise ships.', example: 'Water-taxi crossing from Victoria Island jetty to Tarkwa Bay Beach.' },
    ],
    characteristics: [
      'Air transport shrinks 1,000 km road journeys into 1 hour but relies heavily on imported aviation fuel (Jet-A1).',
      'Road coaches offer unmatched last-mile flexibility straight into resort gates.',
      'Ancillary bag and seat fees now generate major revenue for modern airlines.',
      'Smooth airport-to-rail-to-hotel signage ("intermodal connectivity") boosts tourist arrival comfort.',
    ],
    advantages: [
      'Fast jet links open global long-haul tourists to distant savannah and forest parks.',
      'Competitive domestic carriers stimulate weekend leisure travel among young professionals.',
      'Water ferries bypass Lagos bridge congestion straight onto sandy island resorts.',
    ],
    disadvantages: [
      'High Jet-A1 fuel taxes and forex scarcity inflate Nigerian airfares sharply.',
      'Delayed baggage or unannounced flight rescheduling ruins tightly timed tour itineraries.',
      'Outdated ferry safety compliance (missing lifejackets) discourages leisure boat tours.',
    ],
    table: {
      title: 'Full-Service Carrier (FSC) vs Low-Cost Carrier (LCC)',
      headers: ['Feature', 'Full-Service Carrier', 'Low-Cost Carrier'],
      rows: [
        ['Base Ticket Price', 'Higher (all-inclusive bundle)', 'Lower (unbundled pay-for-extras)'],
        ['Checked Luggage', 'Included (e.g., 23 kg × 1–2 bags)', 'Charged extra at booking/gate'],
        ['Cabin Meals', 'Complimentary hot meals & drinks', 'Buy-on-board snacks only'],
        ['Cabins Offered', 'Economy, Premium, Business, First', 'Usually single high-density Economy'],
        ['Booking Channel', 'GDS + Travel Agents + Web', 'Mostly direct airline website/app'],
      ],
    },
    diagram: {
      title: 'Hub-and-Spoke vs Point-to-Point Aviation Network',
      ascii:
        ' POINT-TO-POINT (LCC):  [ABV] <──────> [LOS] <──────> [PHC]\n' +
        '\n' +
        ' HUB-AND-SPOKE (FSC):   [KAN] ─\\                  /─ [LHR]\n' +
        '                        [ENU] ──> [ LOS HUB ] ────┼─ [JFK]\n' +
        '                        [CBQ] ─/                  \\─ [DXB]',
      description: 'Hub-and-spoke carriers pool small city spokes onto giant intercontinental flights.',
    },
    workedExamples: [
      {
        problem: 'Decode these baggage tag IATA codes on a Nigerian domestic holiday flight: (1) LOS -> CBQ; (2) ABV -> KAN; (3) PHC -> ENU.',
        steps: [
          '(1) LOS (Lagos) to CBQ (Calabar).',
          '(2) ABV (Abuja) to KAN (Kano).',
          '(3) PHC (Port Harcourt) to ENU (Enugu).',
        ],
        answer: '(1) Lagos -> Calabar; (2) Abuja -> Kano; (3) Port Harcourt -> Enugu.',
      },
      {
        problem: 'A 150-seat domestic Boeing 737 carries 120 passengers on a morning flight from Abuja to Lagos. Calculate the Passenger Load Factor and remaining empty seats.',
        steps: [
          'Load Factor = (120 / 150) × 100% = 80%.',
          'Empty unsold seats = 150 − 120 = 30 seats.',
        ],
        answer: '80% Load Factor; 30 empty seats.',
      },
    ],
    keyPoints: [
      'Air, Road, Rail, and Water form the four pillars of tourist movement.',
      'Road vehicles deliver unmatched last-mile flexibility; aviation conquers distance fastest.',
      'Low-Cost Carriers trim base prices by charging separately for luggage, seats, and meals.',
      'IATA 3-letter codes identify airports accurately (LOS, ABV, KAN, PHC, CBQ, ENU).',
      'Mandatory ferry lifejackets and timely flight scheduling underpin tourist trust.',
    ],
    topicSummary:
      'Tourism relies seamlessly on Air, Road, Rail, and Water networks. Distinguishing Full-Service vs Low-Cost airlines, reading IATA airport codes, and smoothing last-mile interchanges keep itineraries running reliably.',
    practiceQuestions: [
      { question: 'Write the exact IATA 3-letter airport codes for Lagos, Abuja, Kano, and Calabar.', answer: 'LOS (Lagos), ABV (Abuja), KAN (Kano), CBQ (Calabar).', explanation: 'Standard global identifiers printed on tickets and luggage tags.' },
      { question: 'Give two ways Low-Cost Carriers keep base airfares lower than Full-Service airlines.', answer: 'Unbundling checked bags/meals as paid extras and flying fast-turnaround single-cabin aircraft.', explanation: 'Ancillary add-ons supplement cheap headline fares.' },
      { question: 'What is a "Charter Flight"?', answer: 'An entire aircraft privately hired by a tour operator, pilgrimage board, or sports club for dedicated dates.', explanation: 'Common for seasonal Hajj, Christian pilgrimages, and tournament fans.' },
      { question: 'State one major advantage of Standard-Gauge Rail over Highway Coaches for Lagos–Ibadan weekend travellers.', answer: 'Zero road traffic gridlock, smooth seating, and predictable departure-to-arrival timing.', explanation: 'Encourages stress-free short domestic breaks.' },
      { question: 'Explain the term "Passenger Load Factor."', answer: 'Percentage of total aircraft seats actually sold on a flight.', explanation: 'High load factors lower cost per passenger carried.' },
      { question: 'What essential safety rule must tourist boats in Lagos Lagoon enforce before casting off?', answer: 'Every passenger wearing a properly fitted coast-guard certified lifejacket, plus staying within passenger weight limits.', explanation: 'Zero compromise on water safety!' },
    ],
  },
  {
    id: 'sss-tourism-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'Second Term',
    order: 12,
    title: 'Hotels, Resorts & Accommodation Types',
    summary: 'Serviced Hotels vs Resorts vs Eco-Lodges vs B&Bs/Short-Lets, Star Rating (1–5 Stars), Meal Plans (RO, BB, HB, FB, AI), and Hotel Departments (FO, HK, F&B).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Once visitors reach a destination, where will they sleep safely? Accommodation absorbs the largest slice of most tourist budgets—spanning sleek 5-star business towers in Victoria Island, misty highland chalets in Obudu, cosy student hostels, and booming city short-let apartments.',
    definitions: [
      { term: 'Hotel vs Resort', meaning: 'A HOTEL provides lodging, dining, and business comfort often in cities; a RESORT is a self-contained leisure complex with pools, spas, sports, and direct beach/park views.' },
      { term: 'Short-Let / Airbnb', meaning: 'Furnished residential apartments or duplexes rented nightly/weekly to families or groups seeking kitchens and home privacy.' },
      { term: 'Eco-Lodge', meaning: 'Low-impact nature lodging built from local timber/stone running on solar energy inside or beside national parks.' },
      { term: 'Front Office (FO)', meaning: 'Hotel nerve centre handling room reservations, warm guest check-in/out, billingfolios, concierge help, and key security.' },
      { term: 'Housekeeping (HK)', meaning: 'Crucial "back-of-house" engine inspecting, sanitizing, laundering linens, and maintaining spotless guest bedrooms and public lobbies.' },
    ],
    formulas: [
      { label: 'Core Hotel Revenue KPIs', expression: 'ADR = Room Revenue / Rooms Sold   │   RevPAR = Room Revenue / Total Available Rooms = ADR × Occupancy%', notes: 'RevPAR shows true hotel performance better than high ADR with half-empty rooms!' },
      { label: 'Standard International Meal Plans', expression: 'RO (Room Only) ─▶ BB (Bed & Breakfast) ─▶ HB (Half Board: B+Dinner) ─▶ FB (Full Board: 3 Meals) ─▶ AI (All-Inclusive + Drinks)', notes: 'Knowing RO/BB/HB/FB/AI codes prevents angry guest surprises at breakfast bills!' },
    ],
    sections: [
      {
        heading: 'Accommodation Categories & Star Ratings',
        paragraphs: [
          'Accommodation divides into Serviced (full housekeeping, reception, concierge: Hotels, Resorts, Motels, Boutiques, Bed & Breakfasts) and Self-Catering (Short-let apartments, youth hostels, glamping tents, homestays). Star ratings (1★ to 5★) measure standardized facilities—NOT mere age: 1★–2★ offer clean functional beds and showers; 3★–4★ add 24h reception, conference rooms, gyms, and full dining; 5★ delivers concierge luxury, fine dining, spas, high staff-to-guest ratios, and 24-hour room service.',
        ],
      },
      {
        heading: 'How Hotel Departments Synchronize',
        paragraphs: [
          'Hospitality works like clockwork across Revenue-Producing ("Front-of-House": Front Office, F&B Restaurants/Banquets) and Support ("Back-of-House": Housekeeping, Kitchen, Engineering/Maintenance, Security, Accounts). Housekeeping and Front Office share live Room-Status boards ("Vacant Clean", "Occupied", "Dirty", "Out of Order") every hour so guests never enter an unmade bedroom!',
        ],
      },
    ],
    typesList: [
      { name: 'City Business Hotel', description: 'High-speed Wi-Fi, express check-out, boardrooms near commercial hubs.', example: 'Transcorp Hilton Abuja or Radisson Blu Ikeja.' },
      { name: 'Leisure Beach/Mountain Resort', description: 'Pools, kayaks, spa, children’s club designed for guests to relax all week.', example: 'La Campagne Tropicana (Ibeju-Lekki) or Obudu Mountain Resort.' },
      { name: 'Motel & Guest House / Short-Let', description: 'Highway car-friendly stopovers or residential self-catering suites.', example: 'Roadside motels along Benin-Ore corridor or Lekki Phase 1 short-lets.' },
    ],
    characteristics: [
      'Housekeeping cleans, sanitizes, and directly determines guest online hygiene scores.',
      'Meal plan abbreviations (BB, HB, FB, AI) standardize travel agency booking vouchers worldwide.',
      'RevPAR balances pricing power (ADR) against real occupancy.',
      'Uninterrupted water, quiet power backup, and crisp bed linens matter more to Nigerian guests than gilded chandeliers.',
    ],
    advantages: [
      'Wide range of lodging types accommodates students, executives, and luxury families alike.',
      'All-inclusive resorts make family holiday budgeting predictable upfront.',
      'Certified short-lets and village homestays rapidly expand room capacity during big festivals.',
    ],
    disadvantages: [
      'Round-the-clock diesel/power generation slashes hotel profit margins when grid supply drops.',
      'Unregulated short-lets sometimes lack fire alarms, security vetting, or commercial tax compliance.',
      'High staff turnover undermines consistent 5-star guest care.',
    ],
    table: {
      title: 'Hotel Meal Plan Abbreviations Guide',
      headers: ['Code', 'Full Name', 'What Is Included in Room Rate?'],
      rows: [
        ['RO / EP', 'Room Only (European Plan)', 'Bed only; guest pays separately for every meal'],
        ['BB', 'Bed & Breakfast', 'Room + morning breakfast only (most popular for city hotels)'],
        ['HB', 'Half Board', 'Room + breakfast + ONE main meal (usually dinner)'],
        ['FB', 'Full Board', 'Room + breakfast + lunch + dinner (drinks extra)'],
        ['AI', 'All-Inclusive', 'Room + 3 meals + snacks + house beverages + select activities'],
      ],
    },
    diagram: {
      title: 'Hotel Room-Status Loop (Front Office <-> Housekeeping)',
      ascii:
        ' [Guest Checks Out] ─▶ Front Office marks "VACANT DIRTY"\n' +
        '                              │\n' +
        '                              v\n' +
        ' [Housekeeping Cleans & Inspects] ─▶ Marks "VACANT CLEAN"\n' +
        '                              │\n' +
        '                              v\n' +
        ' [Front Office Assigns New Arriving Guest!] -> "OCCUPIED"',
      description: 'Live status syncing stops awkward moments where an incoming guest opens an uncleaned room.',
    },
    workedExamples: [
      {
        problem: 'A 100-room hotel in Port Harcourt sells 60 rooms on Wednesday night earning ₦3,600,000 in room sales. Calculate Occupancy %, ADR (Average Daily Rate), and RevPAR.',
        steps: [
          'Occupancy % = (60 / 100) × 100% = 60%.',
          'ADR = ₦3,600,000 / 60 sold rooms = ₦60,000 per occupied room.',
          'RevPAR = ₦3,600,000 / 100 total rooms = ₦36,000 (check: ₦60,000 × 60% = ₦36,000!).',
        ],
        answer: 'Occupancy = 60%; ADR = ₦60,000; RevPAR = ₦36,000.',
      },
      {
        problem: 'A safari guest staying at an eco-lodge plans full-day game drives outside the lodge from 9 a.m. to 5 p.m., returning only for breakfast and hot dinner. Which Meal Plan fits best—BB, HB, or FB?',
        steps: [
          'Breakfast + Dinner (two meals, skipping lodge lunch while out on safari) = HALF BOARD (HB).',
          'Buying FB would waste lunch paid for inside the lodge while out in the bush!',
        ],
        answer: 'Half Board (HB).',
      },
    ],
    keyPoints: [
      'Hotels serve transient/business guests; Resorts offer integrated recreation; Short-lets offer home-style kitchens.',
      'Front Office handles check-in/folios; Housekeeping upholds room cleanliness and linen cycles.',
      'Star ratings reflect standardized amenities, safety, and service consistency from 1★ to 5★.',
      'Standard meal plans run RO -> BB -> HB -> FB -> AI.',
      'RevPAR = ADR × Occupancy% measures true room yield performance.',
    ],
    topicSummary:
      'Understanding lodging formats, hotel star tiers, synchronized Front Office–Housekeeping communication, meal plan codes (BB/HB/FB/AI), and RevPAR calculations equips students to run or book hospitality properties effectively.',
    practiceQuestions: [
      { question: 'What does "HB" mean on a hotel booking confirmation?', answer: 'Half Board — includes room, breakfast, and one main meal (usually dinner).', explanation: 'Guests away sightseeing at midday avoid paying for unused lunches.' },
      { question: 'Calculate RevPAR if a hotel achieves 80% occupancy at an Average Daily Rate of ₦50,000.', answer: 'RevPAR = ₦50,000 × 0.80 = ₦40,000.', explanation: 'RevPAR combines pricing strength and occupancy.' },
      { question: 'Why is Housekeeping called the "backbone" of hotel repeat bookings?', answer: 'Spotless rooms, fresh linens, and odour-free bathrooms determine first impressions and online reviews more than lobby marble.', explanation: 'Dirty rooms cause instant refunds and bad word-of-mouth.' },
      { question: 'Distinguish between a Motel and a Resort.', answer: 'A Motel offers convenient roadside parking outside rooms for passing motorists; a Resort offers pools, spas, and recreation for longer vacation stays.', explanation: 'Motel blends "motor" + "hotel".' },
      { question: 'Give one big challenge facing short-let apartments compared with licensed 4-star hotels.', answer: 'Inconsistent fire-safety checks, noise disputes with residential neighbours, and absence of 24-hour front-desk concierge security.', explanation: 'Municipal registration improves standards.' },
      { question: 'In hotel room-status language, what does "OOO" stand for?', answer: 'Out of Order — room blocked from sale due to plumbing/AC maintenance or renovation.', explanation: 'Front Office excludes OOO rooms until Engineering signs them back clear.' },
    ],
  },
  {
    id: 'sss-tourism-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'Second Term',
    order: 13,
    title: 'Food, Hygiene & Tourism Catering',
    summary: 'Culinary Tourism (Nigerian Gastronomy), HACCP Food Safety System, Cross-Contamination Prevention, Danger Zone (5°C–63°C), Service Styles, and Dietary Allergens.',
    readMinutes: 15,
    notes: [],
    introduction:
      'One unforgettable pot of smoky party jollof, pepper soup, or suya turns first-time tourists into lifelong ambassadors for Nigeria—whereas a single bout of food poisoning ("traveller’s diarrhoea") ruins an entire vacation and triggers 1-star online warnings. Culinary delight and strict HACCP hygiene go hand-in-hand!',
    definitions: [
      { term: 'Culinary (Gastronomy) Tourism', meaning: 'Exploring a destination through its local ingredients, street food markets, traditional cooking methods, and signature regional dishes.' },
      { term: 'HACCP', meaning: 'Hazard Analysis and Critical Control Points — preventive international food-safety system pinpointing and controlling biological, chemical, and physical risks from farm receipt to plate.' },
      { term: 'Cross-Contamination', meaning: 'Accidental transfer of harmful bacteria from raw meat, unwashed hands, or dirty surfaces onto ready-to-eat salads or cooked food.' },
      { term: 'Temperature Danger Zone', meaning: 'Warm band between 5°C and 63°C where food-poisoning bacteria multiply exponentially in damp cooked dishes.' },
      { term: 'Allergens & Dietary Needs', meaning: 'Specific guest restrictions—nut/peanut (groundnut) allergies, gluten-free, vegan, Halal, or low-sodium—that kitchens must verify clearly.' },
    ],
    formulas: [
      { label: 'Safe Thermal Rule', expression: 'Cold Storage ≤ 5°C   |   DANGER ZONE (5°C–63°C — Max 2 hrs!)   |   Hot Holding ≥ 63°C   |   Core Reheat ≥ 75°C', notes: 'Never leave rice or stew lukewarm on buffet warmers below 63°C!' },
      { label: 'Colour-Coded Chopping Boards', expression: 'Red (Raw Meat) | Blue (Raw Fish) | Yellow (Cooked Meat) | Green (Salads/Fruit) | Brown (Root Veg) | White (Bakery/Dairy)', notes: 'Colour coding visually stops raw meat juices from touching ready salads.' },
    ],
    sections: [
      {
        heading: 'Preventing Traveller’s Illness Through HACCP',
        paragraphs: [
          'Professional tourism caterers never wait for complaints—they inspect supplier cold vans upon delivery, enforce rigorous 20-second handwashing after touching money/trash, store cooked food ABOVE raw meat inside fridges (so drips never fall onto desserts), and log core probe temperatures every 2 hours.',
          'For international tourists unaccustomed to local water microbes, safe resorts serve sealed bottled/filtered water and ice made strictly from purified water, plus thoroughly washed fruits.',
        ],
      },
      {
        heading: 'Showcasing Nigerian Cuisine Safely to the World',
        paragraphs: [
          'Nigeria’s diverse culinary map—smoky Jollof, Egusi with pounded yam, Abacha, Kilishi/Suya, Edikang Ikong, Tuwo Shinkafa, and fresh zobo—is an under-tapped tourism goldmine! Upscale hospitality pairs authentic slow-cooked flavours with clear English menu allergen notes (e.g., warning nut-allergic guests if egusi/groundnut soup contains peanut oil), hygienic gloved plating, and gentle spice customization.',
        ],
      },
    ],
    typesList: [
      { name: 'Table (À la Carte / Silver) Service', description: 'Waitstaff take individual menu orders and serve plated dishes seated at tables.', example: 'Fine-dining Nigerian fusion restaurant in Victoria Island.' },
      { name: 'Buffet Service', description: 'Long heated/chilled chafing displays where guests self-serve desired portions.', example: 'Morning hotel breakfast spread and conference lunches.' },
      { name: 'Cooking Classes & Food Walks', description: 'Guided spice-market walks plus hands-on cooking sessions for cultural tourists.', example: 'Tourists learning how to grill suya or wrap moin-moin leaves.' },
    ],
    characteristics: [
      'Culinary experiences appeal simultaneously to sight, smell, memory, and community stories.',
      'Colour-coded boards and fridge shelving prevent raw-to-cooked cross-contamination.',
      'Accurate menu allergen declarations protect anaphylactic guests from fatal shocks.',
      'Hot chafing dishes must hold core temperature ≥ 63°C continuously during buffets.',
    ],
    advantages: [
      'Culinary tourism boosts domestic farmers, spice traders, and traditional potters directly.',
      'Certified food hygiene slashes guest sick-days and liability lawsuits.',
      'Clean ice and sealed water build instant reassurance for nervous foreign diners.',
    ],
    disadvantages: [
      'Buffet over-production creates large daily food waste unless forecast carefully.',
      'Power cuts endanger chilled meats unless dedicated kitchen backup cold rooms run smoothly.',
      'Over-spicing traditional pepper soup without mild warnings shocks unprepared tourists.',
    ],
    table: {
      title: 'Three Main Contamination Hazards Under HACCP',
      headers: ['Hazard Type', 'Examples in Tourism Kitchens', 'Prevention Control'],
      rows: [
        ['Biological', 'Salmonella in raw chicken; E. coli on unwashed lettuce', 'Cook ≥75°C; keep ≤5°C; colour-coded boards'],
        ['Chemical', 'Bleach/detergent residue left on rinsed plates', 'Lock chemicals away from food; proper rinse'],
        ['Physical', 'Stones in rice, broken glass shards, hair, staples', 'Stone-pick grains; hairnets; no glass near ice bins'],
      ],
    },
    diagram: {
      title: 'Safe Commercial Fridge Stacking Order (Top -> Bottom)',
      ascii:
        ' +---------------------------------------------+\n' +
        ' | TOP SHELF:   Ready-to-Eat Cakes / Fruit     |\n' +
        ' | MIDDLE:      Cooked Stews (Covered Lids)    |\n' +
        ' | LOWER:       Washed Raw Vegetables          |\n' +
        ' | BOTTOM TRAY: Raw Chicken / Beef (Leak Tray) |\n' +
        ' +---------------------------------------------+',
      description: 'Raw poultry goes on the lowest shelf inside sealed trays so drips can NEVER fall onto ready-to-eat items.',
    },
    workedExamples: [
      {
        problem: 'A tour buffet sets out trays of fried rice and chicken at 12:00 noon, and a thermometer probe at 1:30 p.m. reads 38°C because the chafing fuel went out. What must the catering supervisor do under HACCP safety rules?',
        steps: [
          '1. 38°C falls squarely inside the 5°C–63°C Temperature Danger Zone where bacteria double every 20 minutes.',
          '2. Because time at unsafe warmth is nearing 2 hours, discard compromised room-warm food—never reheat spoiled dishes secretly!',
          '3. Swap fresh batch from ≥75°C oven over lit chafing burners holding ≥63°C.',
        ],
        answer: 'Discard suspect lukewarm batch immediately and replace with fresh ≥75°C batch over lit ≥63°C burners.',
      },
      {
        problem: 'Explain why a hotel menu must declare whether suya yaji spice contains groundnuts (peanuts).',
        steps: [
          '1. Groundnut allergy is one of the fastest severe food allergies worldwide (risking anaphylaxis/throat swelling).',
          '2. Foreign guests unfamiliar with "yaji" spice blend will not guess it contains crushed peanuts unless stated!',
        ],
        answer: 'Prevents potentially fatal anaphylactic reactions in peanut-allergic guests unfamiliar with yaji spice.',
      },
    ],
    keyPoints: [
      'Culinary tourism highlights local Nigerian cuisine, markets, and hands-on cooking.',
      'HACCP prevents Biological, Chemical, and Physical food hazards systematically.',
      'Keep cold food ≤ 5°C and hot food ≥ 63°C; avoid leaving dishes in the 5°C–63°C Danger Zone.',
      'Store raw meat on the bottom fridge shelf below cooked dishes and use colour-coded chopping boards.',
      'Clear allergen labelling (especially groundnuts, shellfish, dairy) protects international guests.',
    ],
    topicSummary:
      'Gastronomy elevates Nigeria’s global tourism appeal when authentic local flavours pair with strict HACCP temperature control (≤5°C cold / ≥63°C hot), bottom-shelf raw storage, colour-coded boards, and clear allergen communication.',
    practiceQuestions: [
      { question: 'What is the Temperature Danger Zone for bacteria growth in food service?', answer: '5°C to 63°C.', explanation: 'Pathogens multiply fastest around warm 20°C–50°C temperatures.' },
      { question: 'What does HACCP stand for?', answer: 'Hazard Analysis and Critical Control Points.', explanation: 'Global preventive hygiene management standard.' },
      { question: 'Which fridge shelf should hold raw chicken—top or bottom—and why?', answer: 'Bottom shelf in a drip tray, so raw juices cannot drip down onto cooked foods or salads.', explanation: 'Prevents fatal cross-contamination.' },
      { question: 'Give one Biological, one Chemical, and one Physical food hazard.', answer: 'Biological: Salmonella bacteria; Chemical: sanitizer residue; Physical: small stones in poorly milled rice.', explanation: 'All three are audited under HACCP.' },
      { question: 'Why should hotels avoid washing salad greens with untreated tap water when hosting international guests?', answer: 'Foreign visitors lack local gut immunity to tap microbes; use sanitized/filtered rinse water.', explanation: 'Cuts traveller’s diarrhoea complaints drastically.' },
      { question: 'Name three iconic Nigerian dishes that can anchor a Lagos food-walking tour.', answer: 'Smoky Party Jollof, Suya, and Pounded Yam with Egusi (plus puff-puff/moin-moin).', explanation: 'Accessible flavour stories draw strong traveller enthusiasm.' },
    ],
  },
  {
    id: 'sss-tourism-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'Second Term',
    order: 14,
    title: 'Tour Guiding Skills & Storytelling',
    summary: 'Roles of a Tour Guide (Leader, Interpreter, Ambassador, Caretaker), Step-On vs Driver-Guide, Voice & Group Positioning, Fact Checking, and Cultural Sensitivity.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Two tourists walk past the exact same ancient granite cliff: the unguided walker sees "just a big brown stone" and leaves bored in 5 minutes; the guided walker hears the dramatic 19th-century Egba siege story, spots soot marks in cooking caves, and treasures the memory for life. A skilled Tour Guide breathes soul into silent stone.',
    definitions: [
      { term: 'Tour Guide', meaning: 'Trained professional leading groups or individuals through heritage sites, cities, or nature parks—delivering accurate interpretation, safety care, and cultural warmth.' },
      { term: 'Tour Manager / Director', meaning: 'Escort overseeing logistics (flights, hotels, meals, border timing) across an entire multi-day trip rather than speaking deeply on one museum.' },
      { term: 'Interpretive Storytelling', meaning: 'Translating dry architectural dates and botanical Latin into vivid human stories, analogies, and sensory insights guests remember.' },
      { term: 'Step-On Guide', meaning: 'Licensed local specialist who steps onto an arriving tour bus at a city boundary to narrate that city’s landmarks before stepping off.' },
      { term: 'Driver-Guide', meaning: 'Multi-skilled professional simultaneously driving a safari 4x4 or SUV and narrating commentary for small private groups.' },
    ],
    formulas: [
      { label: 'Core Roles of an Exceptional Guide', expression: 'Educator/Interpreter + Group Safety Leader + Cultural Ambassador + Pacing Timekeeper', notes: 'Great facts fail completely if half your group gets lost in a noisy market!' },
      { label: 'The 3-Step Guiding Rule at Stops', expression: '1. Face Guests WITH Sun Behind Them (Never Your Back!) ─▶ 2. Hook Story First ─▶ 3. Summarize & Point Next Direction', notes: 'Wait until the ENTIRE group reaches earshot before starting your explanation!' },
    ],
    sections: [
      {
        heading: 'Vocal Projection, Positioning & Group Care',
        paragraphs: [
          'Professional guides use smart staging: stand slightly raised where everyone sees your face, never force tourists to squint straight into blinding afternoon sun, wait for slower elders to catch up before speaking, and use a clear bright umbrella/flag in crowded festivals so stragglers stay oriented.',
          'Punctually perform discreet head-counts at every bus boarding ("24 out of 24!"), carry basic first-aid plasters and emergency numbers, and maintain upbeat energy even in tropical heat.',
        ],
      },
      {
        heading: 'Ethics & Honesty in Commentary',
        paragraphs: [
          'Never invent fake myths just to sound dramatic! Separate verified historical facts ("archaeology dates Ife terracottas to 12th–15th century") respectfully from local oral tradition ("local elders recount..."). Avoid biased political jokes, embarrassing guests who ask simple questions, or steering tourists forcefully toward bribe-paying souvenir shops.',
        ],
      },
    ],
    typesList: [
      { name: 'Site / Museum Docent Guide', description: 'Deep expert permanently stationed inside one palace, gallery, or park.', example: 'Resident custodian guiding visitors through Ooni’s Museum or Badagry Slave cells.' },
      { name: 'Eco / Ranger Guide', description: 'Trained in birdcalls, animal tracks, medicinal plants, and bush first aid.', example: 'Armed park ranger guiding morning walks in Cross River or Yankari.' },
      { name: 'City / Step-On Guide', description: 'Freelance urban storyteller riding visiting coach groups around city routes.', example: 'Guide narrating Eko Atlantic, Tafawa Balewa Square, and CMS waterfront.' },
    ],
    characteristics: [
      'Speaks calmly and audibly without shouting or rushing through names.',
      'Balances deep historical knowledge with warm humour and conversational questions.',
      'Watches the slowest hiker’s pace rather than racing ahead with fast walkers.',
      'Refuses fake legends or kickback shopping pressure.',
    ],
    advantages: [
      'Multiplies visitor comprehension, delight, and positive trip recommendations.',
      'Prevents injuries or taboo violations at sacred/wild sites.',
      'Creates dignified professional careers for articulate history and geography youths.',
    ],
    disadvantages: [
      'High physical stamina strain—standing and speaking all day in tropical sun.',
      'Dealing patiently with occasional rude, intoxicated, or persistently late group members.',
      'Income dips steeply during low tourist seasons.',
    ],
    table: {
      title: 'Tour Guide vs Tour Manager',
      headers: ['Aspect', 'Tour Guide (Specialist)', 'Tour Manager / Escort'],
      rows: [
        ['Primary Scope', 'Local monuments, museums, flora/fauna commentary', 'Overall multi-day itinerary, flights, hotels & timing'],
        ['Duration with Group', 'Hours or full day inside one city/park', 'Entire multi-city trip start to finish'],
        ['Key Skill Focus', 'Deep site interpretation & storytelling', 'Logistics, customs fixes, hotel check-ins & diplomacy'],
      ],
    },
    diagram: {
      title: 'Proper Semi-Circle Guiding Formation',
      ascii:
        '      [ SUN behind Guests ]  --->  Light shines on Monument & Guide!\n' +
        '         T   T   T   T   T   (Tourists in Semi-Circle)\n' +
        '               \\  |  /\n' +
        '               [GUIDE] ─ next to [LANDMARK]',
      description: 'Arranging guests in a semi-circle facing the monument keeps sun glare out of eyes and traffic clear.',
    },
    workedExamples: [
      {
        problem: 'A rookie guide arrives at Olumo Rock, immediately faces the rock wall with his back turned to straggling tourists, starts whispering fast facts while 6 elders are still climbing steps behind, and yells at someone taking photos. Identify 4 mistakes and fix each.',
        steps: [
          '1. Back turned to guests -> Turn to face semi-circle of guests cleanly beside landmark.',
          '2. Whispering fast -> Project crisp paced voice at earshot distance.',
          '3. Speaking before group arrives -> Gather full group (do headcount!) before starting commentary.',
          '4. Yelling over photos -> Briefly clarify respectful photo policy politely beforehand.',
        ],
        answer: 'Face guests cleanly, gather full group first, project clear voice, and brief photo rules politely upfront.',
      },
      {
        problem: 'Convert a dry textbook fact ("Benin Bronze plaque made c. 1550 CE by lost-wax brass method") into a 2-sentence interpretive hook for SS2 visitors.',
        steps: [
          '1. Connect to human surprise: "Imagine sculpting wax so fine you see individual coral beads, pouring molten brass, and shattering the clay mould so NO two plaques can ever be identical!"',
          '2. Link to status: "Five hundred years ago, these gleaming plaques lined royal palace pillars as an iron-hard illustrated history book of Benin’s Oba court."',
        ],
        answer: 'Vivid sensory explanation connecting lost-wax craftsmanship and royal storytelling pillars.',
      },
    ],
    keyPoints: [
      'A Tour Guide educates, entertains safely, manages pacing, and embodies host hospitality.',
      'Tour Guides deliver local site commentary; Tour Managers coordinate multi-day trip logistics.',
      'Wait for the full group, face guests cleanly (sun behind their backs), and run frequent headcounts.',
      'Interpretive storytelling turns dry facts into vivid human stories without inventing myths.',
      'Ethical guides reject kickback shop pressure and protect sensitive site rules.',
    ],
    topicSummary:
      'Outstanding Tour Guides transform passive sightseeing into memorable connection through interpretive storytelling, attentive pacing, smart semi-circle positioning, discreet safety headcounts, and factual integrity.',
    practiceQuestions: [
      { question: 'Differentiate between a Tour Guide and a Tour Manager.', answer: 'A Tour Guide focuses on local commentary and interpretation at a site or city, while a Tour Manager handles end-to-end logistics (hotels, transport, visas) across an entire multi-day tour.', explanation: 'On big tours both collaborate.' },
      { question: 'Why should a Tour Guide wait for everyone before starting commentary at a noisy street corner?', answer: 'Latecomers miss half the story and keep asking neighbours to repeat, breaking group concentration.', explanation: 'Pacing keeps the slowest guest included.' },
      { question: 'What is a "Step-On Guide"?', answer: 'A city specialist who boards an arriving tour coach locally to give expert regional commentary.', explanation: 'Common when out-of-town drivers arrive in unfamiliar cities.' },
      { question: 'State one ethical rule regarding local legends versus verified archaeology.', answer: 'Clearly distinguish oral folklore ("elders pass down the legend that...") from verified historical/scientific facts—never fabricate stories.', explanation: 'Protects long-term professional credibility.' },
      { question: 'How should a guide position a group outdoors on a bright sunny afternoon?', answer: 'With the sun behind the tourists’ backs (or in shade), facing the guide and landmark cleanly.', explanation: 'Stops blinding glare and squinting.' },
      { question: 'Why must guides conduct frequent silent headcounts at every stop?', answer: 'To detect a missing or delayed guest immediately before the coach pulls off.', explanation: 'Prevention avoids stressful search delays.' },
    ],
  },
  {
    id: 'sss-tourism-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'Second Term',
    order: 15,
    title: 'Travel Documents, Visas & Customs',
    summary: 'International Passports (6-Month Rule), Visa Categories (Tourist, Business, Transit, VoA, e-Visa), Yellow Fever Certificate, Travel Insurance, and Customs Red/Green Channels.',
    readMinutes: 16,
    notes: [],
    introduction:
      'An excited traveller can hold a non-refundable ₦2 million airline ticket and still be turned away right at the Lagos departure gate if their passport expires in 4 months, lacks a valid visa, or misses a Yellow Fever vaccination card! Mastering border documentation protects guests from heartbreaking refusals.',
    definitions: [
      { term: 'International Passport', meaning: 'Official national travel identity book issued by Nigeria Immigration Service (NIS) verifying citizenship and border entry/exit stamps.' },
      { term: '6-Month Passport Validity Rule', meaning: 'Border requirement enforced by most countries demanding at least 6 months remaining validity BEYOND intended travel return date (plus 2 blank pages).' },
      { term: 'Visa', meaning: 'Official endorsement/permit stamped or digitally linked by a destination country authorizing entry for specific purpose (Tourist, Business, Student, Transit) and stay length.' },
      { term: 'Yellow Card (ICVP)', meaning: 'WHO International Certificate of Vaccination showing active Yellow Fever vaccination (taken at least 10 days before travel)—mandatory across West/East Africa!' },
      { term: 'Customs Red vs Green Channel', meaning: 'Airport arrival lanes: GREEN = "Nothing to Declare" (within legal duty-free allowances); RED = "Goods/Currency to Declare" (exceeding limits or restricted items).' },
    ],
    formulas: [
      { label: 'Pre-Flight Border Audit (PVI-C)', expression: 'Passport (≥ 6 mos valid) + Visa / e-Visa + Inoculation (Yellow Card) + Comprehensive Travel Insurance + Confirmed Return/Hotel Proof', notes: 'Check ALL FIVE items 3 weeks before departure—not at the airport counter!' },
      { label: 'Visa Modernization Trend', expression: 'Embassy Sticker Queue ─▶ VFS Biometrics ─▶ Online e-Visa ─▶ Visa-on-Arrival (VoA) / Visa-Free Regional Blocs (ECOWAS)', notes: 'ECOWAS citizens enjoy 90-day visa-free entry across West African member states using valid ECOWAS passports.' },
    ],
    sections: [
      {
        heading: 'Passports, Visas & Regional ECOWAS Mobility',
        paragraphs: [
          'Every border distinguishes Immigration (checking who you are, visa purpose, and length of stay) from Customs (checking what goods, cash, food, or plants are inside your suitcase!). Across West Africa, Nigerian tourists enter Ghana, Benin, Senegal, or Côte d’Ivoire visa-free for up to 90 days using ECOWAS protocols—needing only a valid passport and Yellow Fever card!',
          'For nations requiring visas (UK, Schengen Europe, USA, South Africa), applicants submit return flight itineraries, confirmed hotel bookings, employment ties, bank statements, and biometric fingerprints well ahead.',
        ],
      },
      {
        heading: 'Health Cards, Customs Declarations & Travel Insurance',
        paragraphs: [
          'Nigeria requires valid Yellow Fever vaccination certificates for arrivals from endemic zones, and Nigerian travellers flying to South Africa, Kenya, or Dubai are routinely blocked at check-in without a genuine QR-verified Yellow Card taken ≥10 days prior. Comprehensive Travel Insurance covers sudden overseas medical hospital bills, flight delays, and stolen passports—saving families catastrophic bills abroad.',
        ],
      },
    ],
    typesList: [
      { name: 'Tourist / Visit Visa', description: 'Short-term holiday, sightseeing, or VFR permit prohibiting paid local employment.', example: '30-day e-Visa issued online before boarding to Zanzibar or Kenya.' },
      { name: 'Visa on Arrival (VoA) / e-Visa', description: 'Pre-approved online authorization or border desk stamping cutting embassy paper waits.', example: 'Nigeria’s electronic VoA facility welcoming pre-vetted African Union business/tech visitors.' },
      { name: 'Transit Visa', description: 'Short airport transfer permission (often 24–72 hours) when changing flights in a third country.', example: 'Checking whether a layover through London or Frankfurt needs an Airside Transit Visa.' },
    ],
    characteristics: [
      'A Yellow Fever vaccine takes 10 full days post-injection to become legally valid for borders.',
      'Even valid Schengen or US visas do not guarantee entry if customs finds banned items or false itinerary claims.',
      'Carrying cash above statutory limits (e.g., $10,000 USD equivalent entering/leaving Nigeria) requires mandatory Red-Channel declaration.',
      'ECOWAS passports ease intra-West African overland and air leisure tours greatly.',
    ],
    advantages: [
      'e-Visas and Visa-Free blocs sharply accelerate spontaneous weekend leisure bookings.',
      'Pre-departure document checklists stop humiliating airline denied-boarding penalties.',
      'Travel insurance shields tourists from crippling foreign hospital invoices.',
    ],
    disadvantages: [
      'Slow embassy appointment backlogs deflect African tourists toward visa-friendly rivals.',
      'High non-refundable visa fees deter budget travellers.',
      'Forged "black-market" yellow cards trigger instant airport quarantine/deportation.',
    ],
    table: {
      title: 'Border Control Agencies at International Airports',
      headers: ['Agency', 'Core Duty', 'Key Document / Check'],
      rows: [
        ['Immigration (NIS)', 'Verify traveller identity, legal right to enter & stay limits', 'Passport (≥6 mos), Visa/ECOWAS status, return ticket'],
        ['Port Health Services', 'Block contagious cross-border disease entry', 'Authentic WHO Yellow Card (ICVP), health declarations'],
        ['Customs Service', 'Collect duties & seize prohibited/excess contraband/cash', 'Red/Green channels, baggage X-ray, currency form'],
      ],
    },
    diagram: {
      title: 'International Airport Arrival Flow',
      ascii:
        ' [Step off Plane] ─▶ 1. PORT HEALTH (Yellow Card)\n' +
        '                          │\n' +
        '                          v\n' +
        '                     2. IMMIGRATION (Passport + Visa Stamp)\n' +
        '                          │\n' +
        '                          v\n' +
        '                     3. BAGGAGE CLAIM ─▶ 4. CUSTOMS (Green / Red Channel)',
      description: 'Health screening comes first, Immigration clears the person, and Customs clears the luggage last.',
    },
    workedExamples: [
      {
        problem: 'On 1 June, a Nigerian student plans to fly to Accra (Ghana) on 15 June for 5 days. Her passport expires on 10 October of the same year (just over 4 months away), and she takes her first Yellow Fever injection on 12 June (3 days before travel). Flag BOTH problems!',
        steps: [
          '1. Passport Expiry: 10 October is under 6 months beyond travel—airlines/borders routinely deny boarding under the 6-Month Validity Rule!',
          '2. Yellow Card: Injection on 12 June is only 3 days before 15 June; WHO rules require ≥ 10 days before travel for legal validity!',
        ],
        answer: 'Renew passport first (under 6 months validity) and postpone trip until at least 10 days post-Yellow Fever shot (22 June+).',
      },
      {
        problem: 'Which Airport Customs channel (Red or Green) must a returning traveller walk through carrying ₦25,000 of legal gifts and 1 personal camera, versus a traveller carrying $18,000 USD cash?',
        steps: [
          '1. Personal camera + modest legal gifts within duty-free limit -> GREEN Channel ("Nothing to Declare").',
          '2. $18,000 cash exceeds the $10,000 declaration threshold -> MUST declare cleanly in RED Channel!',
        ],
        answer: 'Gifts/camera: Green Channel; $18,000 cash: Red Channel declaration.',
      },
    ],
    keyPoints: [
      'Most countries strictly enforce the 6-Month Passport Validity Rule plus blank stamp pages.',
      'Immigration controls people’s entry permits (visas); Customs regulates goods and declared cash.',
      'Yellow Fever ICVP cards require vaccination at least 10 days before travel.',
      'ECOWAS citizens enjoy 90-day visa-free entry across West African member states.',
      'Travel Insurance protects against medical emergencies, lost bags, and sudden cancellations.',
    ],
    topicSummary:
      'Smooth cross-border tourism rests on four pillars checked weeks ahead: ≥6-month valid passports, matching visas or ECOWAS rights, genuine 10-day+ Yellow Fever cards, Travel Insurance, and honest Green/Red Customs compliance.',
    practiceQuestions: [
      { question: 'Explain the "6-Month Passport Validity Rule."', answer: 'Many countries require a traveller’s passport to remain valid for at least 6 full months beyond their planned departure/return date.', explanation: 'Protects states if unexpected flight delays extend stays.' },
      { question: 'Distinguish between Immigration and Customs officers at Lagos Airport.', answer: 'Immigration verifies personal identity, visas, and allowed stay length; Customs inspects luggage for taxable, restricted goods, or excess currency.', explanation: 'One checks people; the other checks goods.' },
      { question: 'How many days before international travel must a Yellow Fever vaccine be taken to be legally valid?', answer: 'At least 10 days prior to departure.', explanation: 'Immunity takes 10 days to develop under WHO rules.' },
      { question: 'When must a traveller walk into the Red Customs Channel?', answer: 'When carrying goods exceeding duty-free limits, restricted items, or cash above the statutory declaration cap (e.g., >$10,000 USD).', explanation: 'Failing to declare excess cash risks confiscation.' },
      { question: 'State one benefit of Nigeria introducing online e-Visas / Visa-on-Arrival for business visitors.', answer: 'Speeds up corporate and conference entries without weeks of distant embassy courier waits.', explanation: 'Encourages international MICE summits.' },
      { question: 'Name one regional treaty allowing Nigerians visa-free leisure entry into Ghana or Senegal.', answer: 'The ECOWAS Protocol on Free Movement (up to 90 days with valid passport & Yellow Card).', explanation: 'Boosts regional West African tourism.' },
    ],
  },
  {
    id: 'sss-tourism-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'Second Term',
    order: 16,
    title: 'Tourism Marketing & Digital Booking',
    summary: '7 Ps of Service Marketing, STP Segmentation, Destination Branding ("Fascinating Nigeria"), Digital OTAs, Influencer/UGC Trust, and Dynamic Pricing.',
    readMinutes: 15,
    notes: [],
    introduction:
      'You cannot hand a customer a sample bottle of "Obudu Mist" in a Lagos mall! Because tourism is intangible—bought purely on trust before experiencing it—clever destination branding, honest video storytelling, mobile bookings, and the expanded 7 Ps of Services Marketing decide which resort sells out.',
    definitions: [
      { term: '7 Ps of Services Marketing', meaning: 'Classic 4 Ps (Product, Price, Place, Promotion) PLUS 3 Service Ps vital for hospitality: People (staff warmth), Process (smooth booking/check-in), and Physical Evidence (clean lobby, website photos).' },
      { term: 'Destination Branding', meaning: 'Shaping a distinct, memorable slogan, logo, and promise setting a place apart—e.g., Kenya ("Magical Kenya"), Rwanda ("Visit Rwanda"), Nigeria ("Fascinating Nigeria").' },
      { term: 'UGC (User-Generated Content)', meaning: 'Unsponsored TripAdvisor reviews, Instagram reels, and TikTok travel vlogs posted by past real guests—often trusted far above paid billboards!' },
      { term: 'Dynamic (Yield) Pricing', meaning: 'Adjusting hotel or flight rates dynamically hour-by-hour in response to leftover inventory and seasonal demand peaks.' },
      { term: 'Familiarization ("FAM") Trip', meaning: 'Complimentary hosted trip inviting influential travel writers, tour agents, or creators to experience a resort firsthand so they sell it passionately.' },
    ],
    formulas: [
      { label: 'Service Trust Formula', expression: 'Intangible Promise ─▶ Verified Physical Evidence (Real Photos + Clean Badges) + Peer UGC Reviews = Online Booking!', notes: 'Dark blurry hotel photos cut conversion rate dramatically!' },
      { label: 'Tourism 7 Ps Checklist', expression: 'Product + Price + Place (OTA/Agents) + Promotion + PEOPLE + PROCESS + PHYSICAL EVIDENCE', notes: 'Warm receptionists (People) and fast WhatsApp booking (Process) close repeat sales!' },
    ],
    sections: [
      {
        heading: 'The Extra 3 Ps That Sell Hospitality',
        paragraphs: [
          'Unlike factory soap, tourism cannot be test-driven before payment. Guests judge Physical Evidence (crisp high-resolution room photography, spotless reception uniforms, clear menu typography), Process (whether online Paystack/card payment confirms in 30 seconds instead of endless WhatsApp delays), and People (smiling responsive tour guides).',
          'Smart Nigerian eco-lodges pair direct WhatsApp/Instagram mobile storefronts with TripAdvisor/Google Maps verification so diaspora buyers abroad pay confidently.',
        ],
      },
      {
        heading: 'Destination Branding & FAM Trips',
        paragraphs: [
          'Strong destination brands target exact buyer Segments instead of shouting "for everyone": weekend wellness couples, diaspora December partygoers, corporate MICE planners, or bird-watching pensioners. Hosting accredited journalists and tour agencies on FAM trips creates authentic first-hand word-of-mouth far cheaper than expensive TV slots.',
        ],
      },
    ],
    typesList: [
      { name: 'Direct Digital Booking', description: 'Own website/WhatsApp Business checkout keeping 100% of fare without OTA fee.', example: 'Resort Instagram bio linking cleanly to direct room calendar.' },
      { name: 'OTA & Meta-Search Channels', description: 'Third-party marketplaces (Booking.com, Wakanow, Google Hotels) expanding global visibility.', example: 'Independent guest house paying 15% OTA commission for international reach.' },
      { name: 'Trade Shows & FAM Tours', description: 'B2B networking at Akwaaba African Travel Market (Lagos) or ITB Berlin.', example: 'Inviting Lagos travel writers on a 3-day Bauchi press trip.' },
    ],
    characteristics: [
      'Past traveller Google/TripAdvisor reviews heavily outweigh glossy corporate brochures.',
      'Dynamic pricing harvests maximum revenue during Calabar Carnival while filling quiet rainy-season beds via promos.',
      'Mobile-first video reels showcase waterfalls, drums, and food far better than static text.',
      'Responding politely to rare 2-star reviews wins back watching shoppers’ trust.',
    ],
    advantages: [
      'Tiny rural lodges can attract international bookings overnight via crisp digital presence.',
      'Direct website bookings save hefty 15–20% middleman OTA commissions.',
      'FAM trips equip retail agents to recommend attractions accurately from personal memory.',
    ],
    disadvantages: [
      'Doctored "catfish" edited photos backfire brutally when real guests leave furious 1-star reviews.',
      'Over-reliance on paid influencers with fake followers yields clicks without paying bookings.',
      'Small lodges struggle managing simultaneous OTA calendars ("overbooking double-sales") without channel-manager software.',
    ],
    table: {
      title: 'The 3 Service Ps Applied to a Nigerian Boutique Resort',
      headers: ['Extra P', 'What Tourists Inspect', 'Practical Upgrade'],
      rows: [
        ['People', 'Staff smile, local knowledge, speed of help', 'Train staff in active listening & welcoming greetings'],
        ['Process', 'Speed from inquiry -> payment -> room key', '2-click mobile checkout + instant digital receipt'],
        ['Physical Evidence', 'Website photos, clean towels, signage, food presentation', 'Honest bright daylight photography + branded uniforms'],
      ],
    },
    diagram: {
      title: 'Modern Tourist Digital Booking Funnel',
      ascii:
        ' [1. Discovery: TikTok / Google Search / Friend Reel]\n' +
        '                        │\n' +
        ' [2. Proof Check: Read Google/TripAdvisor Reviews (UGC)]\n' +
        '                        │\n' +
        ' [3. Conversion: Book Direct Website OR OTA App (Yield Price)]\n' +
        '                        │\n' +
        ' [4. Advocacy: Delightful Stay ─▶ Guest Posts New Video Reel!]',
      description: 'Happy guests feed the top of the funnel continuously by sharing authentic photos and reviews.',
    },
    workedExamples: [
      {
        problem: 'A 12-chalet eco-lodge lists its ₦80,000/night room both on an OTA charging 15% commission and directly via its own Paystack website with a "Free Breakfast" perk (breakfast costs the lodge ₦6,000). Compare net revenue per night if a guest books via OTA vs Direct.',
        steps: [
          '1. OTA Booking: ₦80,000 − (15% × ₦80,000 = ₦12,000 commission) = ₦68,000 net retained.',
          '2. Direct Booking with Free Breakfast: ₦80,000 − ₦6,000 food cost = ₦74,000 net retained!',
          '3. Guest gets free breakfast AND lodge keeps ₦6,000 MORE profit directly!',
        ],
        answer: 'OTA nets ₦68,000; Direct booking with free breakfast nets ₦74,000 (win-win!).',
      },
      {
        problem: 'Why should an eco-resort manager reply calmly and helpfully to a harsh 2-star TripAdvisor complaint about slow dinner service instead of deleting or attacking the reviewer?',
        steps: [
          '1. Future buyers actively inspect 2-star reviews to see how management treats problems.',
          '2. A polite apology explaining concrete kitchen fixes ("added evening line chef!") builds massive credibility.',
        ],
        answer: 'Public polite ownership reassures future shoppers that complaints get resolved seriously.',
      },
    ],
    keyPoints: [
      'Service tourism adds People, Process, and Physical Evidence onto Product, Price, Place, and Promotion (7 Ps).',
      'Honest UGC (reviews and reels) drives stronger booking trust than billboard slogans.',
      'Dynamic pricing adjusts nightly rates according to demand forecasts.',
      'FAM trips let travel agents and media test destinations firsthand before recommending them.',
      'Direct web perks (free breakfast/late check-out) boost profits above costly OTA commissions.',
    ],
    topicSummary:
      'Because tourism sells intangible experiences ahead of consumption, winning bookings depends on mastering the 7 Ps, honest destination branding, authentic UGC reviews, FAM trade partnerships, and direct digital checkout incentives.',
    practiceQuestions: [
      { question: 'Name the three extra "Ps" added to the 4 Ps for Services/Tourism Marketing.', answer: 'People, Process, and Physical Evidence.', explanation: 'Vital because guests cannot inspect intangible stays beforehand.' },
      { question: 'What is a "FAM Trip" in travel trade marketing?', answer: 'Familiarization Trip — an invited hosted tour letting travel agents or journalists experience a hotel/destination firsthand.', explanation: 'Builds knowledgeable enthusiastic sellers.' },
      { question: 'Why is UGC (User-Generated Content) often more trusted than resort ads?', answer: 'Travellers view unscripted photos and honest TripAdvisor reviews from ordinary past guests as unbiased reality.', explanation: 'Reduces perceived booking risk.' },
      { question: 'Define "Dynamic Pricing" in hotel revenue management.', answer: 'Varying room prices flexibly upward during high-demand peaks and downward during quiet off-peak periods.', explanation: 'Maximizes RevPAR across seasons.' },
      { question: 'Name West Africa’s famous annual travel trade exhibition held in Lagos.', answer: 'Akwaaba African Travel Market.', explanation: 'Connects airlines, tour boards, hotels, and operators regionally.' },
      { question: 'Give one practical way a resort nudges guests to book directly on its website instead of third-party OTAs.', answer: 'Offer a direct-booking perk like complimentary breakfast, airport shuttle, or flexible cancellation.', explanation: 'Costs less than paying 15–20% OTA commission.' },
    ],
  },
];
