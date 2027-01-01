import type { ExtraSubjectTopic } from '../../types';

export const GEO_SSS_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'geo-3',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'Third Term',
    order: 17,
    title: 'Climate of Nigeria, Regional Winds and Transport',
    summary:
      'Nigeria’s Tropical Wet-and-Dry climate driven by South-West Monsoon vs NE Harmattan (ITCZ), Transport modes (Rail, Road, Air, Pipeline, Water), and Regional Trade.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every November across Northern and Middle Belt Nigeria, hazy grey dust sweeps southward turning lips dry and morning air crisp at 14°C—the Harmattan! By April, humid ocean winds march northward off the Gulf of Guinea delivering torrential thunderstorms. Understanding the Inter-Tropical Convergence Zone (ITCZ) battle between these two air masses explains Nigerian farming seasons, transport disruption, and national trade corridors.',
    definitions: [
      { term: 'Inter-Tropical Convergence Zone (ITCZ / ITD)', meaning: 'Dynamic low-pressure belt inside West Africa where hot dry Tropical Continental air (cT Harmattan) meets warm moist Tropical Maritime air (mT SW Monsoon).' },
      { term: 'South-West Monsoon (Tropical Maritime Air, mT)', meaning: 'Warm moisture-laden wind blowing onshore from the South Atlantic Ocean (Apr–Oct), bringing Nigeria’s main wet rainy season.' },
      { term: 'Harmattan (North-East Trade Wind, cT)', meaning: 'Dry, dusty, Saharan air mass blowing southwestward (Nov–Mar), dropping nighttime temperatures sharply and lowering flight visibility.' },
      { term: 'Little Dry Season ("August Break")', meaning: 'Brief ~2–3 week mid-summer pause in Southern Nigerian rains around August when the ITCZ surges far north near 20°N.' },
      { term: 'Containerization & Intermodal Transport', meaning: 'Standardized steel freight boxes transferred smoothly between Apapa ships, rail flatcars, and articulated trucks to accelerate trade.' },
    ],
    formulas: [
      { label: 'Two Air Masses Governing Nigeria', expression: 'mT (Atlantic Ocean, Warm & Wet, S -> N)   vs   cT (Sahara Desert, Dry & Dusty Harmattan, N -> S)', notes: 'Southern towns get TWO rain peaks (June & Sept — Double Maxima); Northern towns get ONE rain peak (Aug — Single Maximum)!' },
      { label: 'Transport Mode Advantage Rule', expression: 'Water/Pipeline = Lowest cost/ton-km bulky freight;  Rail = Heavy long-haul overland;  Road = Door-to-door flexible;  Air = Fast perishable/high-value', notes: 'Port congestion & poor rail gauge slowed past Nigerian commerce.' },
    ],
    sections: [
      {
        heading: 'ITCZ Seasonal Shift and Nigeria’s Climatic Zones',
        paragraphs: [
          'Because overhead sunshine shifts north between March and July, the ITCZ pulls South-West Monsoon air up to Sokoto and Katsina—bringing brief wet summers (~600–800 mm) before retreating south in October! Meanwhile, Coastal/Delta stations enjoy almost year-round moisture (>2,500 mm) with two distinct peaks flanking the August Break.',
          'Nigeria exhibits four clean climate sub-types: Sub-Equatorial South (Lagos, Warri, Calabar), Tropical Continental Savanna (Abuja, Minna, Kano), High Plateau Cool Zone (Jos, Mambilla), and Semi-Arid Sahel (Maiduguri, Nguru).',
        ],
      },
      {
        heading: 'Transportation Networks and Bottlenecks in Nigeria',
        paragraphs: [
          'Roads carry over 85% of Nigerian domestic passengers and food freight (A1–A4 trunk highways), linking Kano hides/tomatoes to Lagos markets, yet pothole damage and overloaded trailers shorten highway life. Modern Standard-Gauge Rail corridors (Abuja–Kaduna, Lagos–Ibadan, Warri–Itakpe) are reviving bulk freight alongside Petroleum Pipelines and Atlantic ports (Apapa, Tin Can, Lekki Deep Sea, Onne, Calabar).',
        ],
      },
    ],
    typesList: [
      { name: 'Tropical Maritime Air Mass (mT)', description: 'Originates over Gulf of Guinea; warm, humid, unstable rains.', example: 'Peaks June–September across Nigeria.' },
      { name: 'Tropical Continental Air Mass (cT)', description: 'Originates over Sahara Desert; cool mornings, hot afternoons, hazy Harmattan dust.', example: 'Dominates Dec–Feb nationwide.' },
      { name: 'Nigerian Transport Triad', description: 'Land (Road & Rail), Water (Marine Seaports & Niger Inland Waterways), and Air/Pipeline.', example: 'Lekki Deep Sea Port & Dangote Refinery pipelines.' },
    ],
    characteristics: [
      'Southern Nigeria experiences Double Maxima rainfall (peaks ~June and ~September).',
      'Northern Nigeria experiences Single Maximum rainfall peaking sharply in August.',
      'Harmattan lowers relative humidity below 25%, chapping skin and harming asthma patients.',
      'Pipeline networks transport crude oil, natural gas, and refined petrol cheaply underground.',
    ],
    advantages: [
      'Harmattan cool dry weather cures Cocoa beans cleanly and reduces malaria mosquitoes temporarily.',
      'Deep seaports (Lekki, Apapa, Onne) connect Nigerian exports directly to global markets.',
      'Standard-gauge railways cut container haulage accidents and diesel freight inflation.',
    ],
    disadvantages: [
      'Harmattan dust haze cancels domestic flights across Abuja, Kano, and Lagos airports.',
      'Potholed federal highways and axle overloads trigger daily agricultural delays.',
      'Oil pipeline tampering causes explosions, supply shortages, and toxic pollution.',
    ],
    table: {
      title: 'Nigeria’s Seasonal Air Masses & Rainfall Regimes',
      headers: ['Region', 'Climate Zone', 'Rainfall Regime', 'Months of Rain'],
      rows: [
        ['Coastal South (Port Harcourt / Warri)', 'Sub-Equatorial (Af/Am)', 'Double Maxima (August dip)', '9–11 months (>2,000 mm)'],
        ['Middle Belt (Lokoja / Abuja)', 'Guinea Savanna (Aw)', 'Transitional Single/Twin Peak', '6–7 months (1,200 mm)'],
        ['Far North (Kano / Sokoto)', 'Tropical Continental (Aw)', 'Sharp Single Maximum (August)', '3–5 months (600–850 mm)'],
        ['Northeast Sahel (Nguru / Borno)', 'Semi-Arid Steppe (BSh)', 'Brief erratic summer peak', '2–3 months (<500 mm)'],
      ],
    },
    diagram: {
      title: 'ITCZ Battleground Over West Africa (July vs January)',
      ascii: 'JULY (Wet Peak):   Sahara [cT] <-- ~20°N ITCZ --> Atlantic [mT Wet SW Monsoon] floods ALL Nigeria\nJAN  (Harmattan): Sahara [cT Dry NE Harmattan] sweeps to Coast <-- ~5°N ITCZ --> [mT offshore]',
      description: 'As the ITCZ migrates north in summer and south in winter, every state trades dry dust for Atlantic rain.',
    },
    workedExamples: [
      {
        problem: 'Explain why Ibadan experiences TWO rainfall peaks (June and September) while Kano experiences only ONE sharp rainfall peak (August).',
        steps: [
          'As the ITCZ moves northward in April–June, it crosses Ibadan (7.4°N) bringing heavy first-peak storms in June.',
          'By August, the ITCZ passes far north to ~20°N; Kano (~12°N) sits squarely inside peak humid monsoon storms (ONE August peak!), while Ibadan temporarily sits under stable subsiding air ("August Break").',
          'In September, the ITCZ retreats back southward over Ibadan triggering a second rainfall peak before Harmattan arrives.',
        ],
        answer: 'ITCZ passes over Ibadan twice (going north & returning south), but reaches Kano once at peak August turn',
      },
      {
        problem: 'Compare Road vs Rail transport for hauling 5,000 tonnes of bagged cement from Obajana (Kogi) to Lagos.',
        steps: [
          'Road trucks allow flexible door-to-door warehouse delivery yet burn far more fuel per tonne, require over 150 trailers, and destroy highway asphalt.',
          'Heavy Rail trains haul 5,000 tonnes cleanly in just 2–3 freight trips at far lower unit cost and zero road congestion—needing trucks only for final last-mile depot drop-off.',
        ],
        answer: 'Rail is vastly cheaper, safer, and greener for bulky long haul; Road excels for final short distribution',
      },
    ],
    keyPoints: [
      'South-West Monsoon (mT) brings rain; North-East Harmattan (cT) brings cool dry dust.',
      'Southern Nigeria has Double Maxima rainfall + August Break; North has Single Maximum.',
      'ITCZ seasonal migration tracks the overhead Sun by ~1 month lag.',
      'Pipeline & Maritime shipping offer lowest bulk freight costs; Road offers unmatched door-to-door reach.',
      'Harmattan lowers visibility for aircraft and dries vegetation for bushfires.',
    ],
    topicSummary:
      'Nigeria’s climate hinges on seasonal ITCZ shifts between maritime monsoon rains and Saharan Harmattan winds, shaping agriculture alongside multimodal transport corridors.',
    practiceQuestions: [
      { question: 'Name the two contrasting air masses controlling Nigeria’s wet and dry seasons.', answer: 'Tropical Maritime (mT / South-West Monsoon) and Tropical Continental (cT / North-East Harmattan)', explanation: 'Their meeting boundary is the ITCZ.' },
      { question: 'What atmospheric cause produces the "August Break" in Southwestern Nigeria?', answer: 'Northward migration of the ITCZ toward ~20°N leaves cooler dry southern Atlantic air subsiding steadily over the coast', explanation: 'Rains resume once the ITCZ retreats south in September.' },
      { question: 'Why does Harmattan cause severe delays at Nigerian airports every December–January?', answer: 'Suspended fine Saharan quartz dust drops horizontal runway visibility below safe landing limits', explanation: 'Flights divert or wait until midday solar warming clears haze.' },
      { question: 'Which transport mode moves Natural Gas and Crude Oil most safely overland?', answer: 'Underground Pipelines', explanation: 'Avoids tanker highway explosions while operating continuously 24/7.' },
      { question: 'Contrast Single Maximum vs Double Maxima rainfall patterns in Nigeria.', answer: 'Northern Nigeria has one August rain peak; Southern Nigeria has June and September twin peaks separated by an August lull', explanation: 'Reflects distance inland from the Gulf of Guinea.' },
      { question: 'Name Nigeria’s deepwater Atlantic seaport opened to handle mega-container ships near Lagos.', answer: 'Lekki Deep Sea Port (alongside Apapa, Tin Can Island, Onne, and Calabar)', explanation: 'Relieves Apapa truck congestion via deep draft berths.' },
    ],
  },
  {
    id: 'sss-geography-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'Third Term',
    order: 18,
    title: 'ECOWAS and African Regional Geography',
    summary:
      'Aims, achievements, and hurdles of ECOWAS (Economic Community of West African States) plus comparative geography of Nile Basin, East African Highlands, and South African Mining.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Africa’s colonial borders sliced natural river basins, linguistic families, and cattle trails into 54 separate nations—leaving tiny markets unable to compete globally alone. Regional integration through ECOWAS in West Africa—and continental projects from Egypt’s Aswan Dam to South Africa’s Witwatersrand gold belt—reveals how geography drives cooperation, energy dams, and African trade.',
    definitions: [
      { term: 'ECOWAS', meaning: 'Economic Community of West African States, founded on 28 May 1975 in Lagos by West African nations to promote free trade, free movement, and regional peace.' },
      { term: 'ECOWAS Protocol on Free Movement', meaning: 'Treaty right enabling West African citizens carrying valid ECOWAS Passports/travel certificates to reside and trade visa-free across member states for 90 days.' },
      { term: 'West African Gas Pipeline & WAPP', meaning: 'Regional energy projects piping Nigerian gas to Benin, Togo, and Ghana while linking national electricity grids under the West African Power Pool.' },
      { term: 'Witwatersrand Basin (South Africa)', meaning: 'World’s richest gold-mining plateau region around Johannesburg forming Africa’s most industrialized urban-mining conurbation.' },
      { term: 'Aswan High Dam (Nile Basin)', meaning: 'Massive hydroelectric and perennial-irrigation dam in Upper Egypt transforming seasonal Nile floods into year-round desert agriculture.' },
    ],
    formulas: [
      { label: 'Core ECOWAS Integration Pillars', expression: 'Free Trade Area (ETLS) + Free Movement Passport + Common External Tariff + ECOMOG Peacekeeping', notes: 'Headquarters sits in Abuja, Nigeria!' },
      { label: 'Comparative African Irrigation Giants', expression: 'Gezira Scheme (Sudan: Blue & White Nile Confluence)  &  Aswan Lake Nasser (Egypt)  &  Bakolori/Kainji (Nigeria)', notes: 'Notice how arid Sahel/Sahara belts depend completely on tropical headwater rivers!' },
    ],
    sections: [
      {
        heading: 'ECOWAS Achievements and Persistent Barriers',
        paragraphs: [
          'Since its 1975 Treaty of Lagos, ECOWAS eliminated short-stay tourist visas for ECOWAS Passport holders, established the ECOWAS Trade Liberalization Scheme (ETLS), built cross-border highways (Trans-West African Coastal Lagos–Dakar and Trans-Sahelian Dakar–N’Djamena routes), launched West African Power Pool (WAPP) electricity interconnections, and deployed ECOMOG peacekeeping forces in Liberia and Sierra Leone.',
          'Yet intra-ECOWAS trade remains below ~12–15%! Why? Nearly all members export identical raw primary commodities (cocoa, oil, gold) rather than complementary factory goods; Anglophone vs Francophone customs borders use conflicting Naira vs CFA Franc currencies; poor border roads and unofficial checkpoints slow trucks endlessly; and recent political instability (sahelian coups/AES withdrawal) strains regional unity.',
        ],
      },
      {
        heading: 'Key Non-Nigerian African Regions Tested in WAEC',
        paragraphs: [
          'Geographers compare four iconic African zones alongside Nigeria: (1) Nile Basin & Gezira Scheme (Egypt/Sudan cotton & hydro reliance); (2) East African Rift & Highlands (Kenya/Tanzania tea, coffee, wildlife safaris in Maasai Mara/Serengeti); (3) Copperbelt of Zambia & DR Congo (Katanga copper/cobalt mines powering global EV batteries); and (4) South Africa’s Witwatersrand & Western Cape (gold, diamonds, coal-to-oil, Mediterranean fruits).',
        ],
      },
    ],
    typesList: [
      { name: 'ECOWAS Economic Bodies', description: 'ECOWAS Commission (Abuja), ECOWAS Bank for Investment & Development (Lome), WAHO Health, WAMI Monetary.', example: 'Proposed single West African currency ("Eco").' },
      { name: 'African Irrigation & Hydro Projects', description: 'Kariba Dam (Zambezi), Aswan High Dam (Nile), Akosombo Dam (Volta, Ghana), Inga Dams (Congo).', example: 'Akosombo powers Ghana’s Volta aluminium smelter.' },
      { name: 'African Mineral Powerhouses', description: 'Zambia–DRC Copperbelt, Guinea Bauxite, Botswana Diamonds, South Africa Gold/Platinum, Nigeria Oil/Gas.', example: 'DRC supplies >70% of global battery Cobalt.' },
    ],
    characteristics: [
      'ECOWAS headquarters is located in Abuja; Treaty was signed in Lagos (May 1975).',
      'Nigeria contributes the largest population (>50% of West Africa) and largest GDP inside ECOWAS.',
      'African intra-continental trade lags Europe/Asia largely because colonial railways ran strictly Coast-to-Mine rather than East-to-West linking neighbours.',
      'AfCFTA (African Continental Free Trade Area) extends ECOWAS tariff reduction continent-wide.',
    ],
    advantages: [
      'Larger unified market attracts major assembly factories impossible in tiny 2-million-person states.',
      'Regional West African Gas Pipeline and WAPP power sharing stabilize neighbour electricity.',
      'Collective ECOMOG peacekeeping contains cross-border civil wars and refugee crises.',
    ],
    disadvantages: [
      'Multiple unlinked currencies (Naira, Cedi, CFA Franc) force expensive USD conversion on traders.',
      'Extortionate customs checkpoints along Lagos–Abidjan corridors delay perishable goods.',
      'Similarity of agricultural exports limits mutual complementarity unless countries industrialize.',
    ],
    table: {
      title: 'Regional Integration in West Africa vs Rest of Africa',
      headers: ['Region / Landmark', 'Countries', 'Signature Geographic Activity', 'Major Hydro / Corridor'],
      rows: [
        ['ECOWAS Core', 'Nigeria, Ghana, Senegal, Ivory Coast, etc.', 'Visa-free trade, West African Gas Pipeline', 'Lagos–Abidjan Highway; Akosombo & Kainji'],
        ['Nile / Gezira Basin', 'Egypt & Sudan', 'Perennial irrigated Cotton, Wheat, Sugarcane', 'Aswan High Dam & Sennar Dam'],
        ['East African Rift', 'Kenya, Tanzania, Ethiopia', 'Tea, Coffee, Horticulture, Rift Safaris, Geothermal', 'Mombasa–Nairobi SGR; Grand Ethiopian Dam'],
        ['Southern / Copperbelt', 'South Africa, Zambia, DRC', 'Gold, Platinum, Copper, Cobalt, Wine/Citrus', 'Kariba Dam & Durban Industrial Port'],
      ],
    },
    diagram: {
      title: 'West African Cross-Border Trade & Energy Corridors',
      ascii: 'Dakar ===(Trans-Sahel Hwy)===> Niamey ===> Kano\n  |                                           |\nAbidjan <---(Trans-Coastal Hwy + Gas Pipe)--- Lagos <===> Abuja (ECOWAS HQ)',
      description: 'Twin east–west coastal and Sahelian corridors unite West African capitals alongside coastal gas pipelines.',
    },
    workedExamples: [
      {
        problem: 'Explain four fundamental reasons why trade volume BETWEEN ECOWAS countries remains much lower than trade with Europe or China.',
        steps: [
          '1. Similar Primary Exports: Both Ghana and Côte d’Ivoire export cocoa while Nigeria and Senegal export primary farm/mineral goods instead of diverse manufactured machinery.',
          '2. Currency Fragmentation: Incompatible Naira, Ghanaian Cedi, and CFA Franc create exchange losses without a shared Eco currency.',
          '3. Colonial Transport Legacy: Poor rail links between neighbouring states (e.g., Lagos has no passenger rail straight into Accra or Niamey) plus numerous police/customs checkpoints.',
          '4. Language & Political Friction: Colonial Anglophone/Francophone/Lusophone tariffs and Sahel political ruptures slow harmonisation.',
        ],
        answer: 'Identical primary goods, fragmented currencies, weak cross-border rails/roads, and border checkpoints',
      },
      {
        problem: 'Compare the benefits and environmental side-effects of building Egypt’s Aswan High Dam across the Nile.',
        steps: [
          'Benefits: Ended catastrophic Nile floods, enabled multi-crop year-round irrigation feeding >100M Egyptians, and generated vast clean hydroelectricity.',
          'Side-Effects: Trapped fertile annual Nile silt behind Lake Nasser—forcing farmers to buy chemical fertilizers while starving the Nile Delta coast, increasing erosion and schistosomiasis bilharzia.',
        ],
        answer: 'Gained flood control, perennial irrigation & hydroelectricity; lost downstream silt fertility & delta coastline',
      },
    ],
    keyPoints: [
      'ECOWAS formed 28 May 1975 in Lagos; Headquarters sits in Abuja.',
      'Key achievements: Free Movement Passports, ECOMOG peacekeeping, ETLS tariff relief, West African Gas Pipeline.',
      'Key obstacles: similar primary crops, multiple currencies, poor inter-state rail, border delays.',
      'Africa’s giant dams include Kainji (Niger), Akosombo (Volta), Aswan (Nile), and Kariba (Zambezi).',
      'DRC–Zambia Copperbelt dominates cobalt/copper; South Africa’s Rand dominates gold/industry.',
    ],
    topicSummary:
      'ECOWAS and continental trade initiatives strive to overcome fragmented colonial borders, single-commodity exports, and missing inter-state infrastructure across Africa.',
    practiceQuestions: [
      { question: 'In what year and Nigerian city was the founding Treaty of ECOWAS signed, and where is its Headquarters now?', answer: 'Signed 28 May 1975 in Lagos; Headquarters is in Abuja', explanation: 'Nigeria played a leading founding role alongside Togo.' },
      { question: 'State two concrete benefits of the ECOWAS Protocol on Free Movement for ordinary West African traders.', answer: '90-day visa-free entry with ECOWAS Passport and right to establish residence/business legally across member states', explanation: 'Boosts cross-border market commerce.' },
      { question: 'Why is the Gezira Scheme in Sudan such a geographically successful irrigation project?', answer: 'Gentle natural slope between Blue and White Nile rivers permits gravity-fed canal irrigation without expensive pumping', explanation: 'Impermeable clay stops canal seepage!' },
      { question: 'Give two reasons Africa’s inland rivers and colonial railways poorly connect West African nations with one another.', answer: 'Colonial lines ran purely North–South from mines/farms to ocean ports rather than East–West between countries', explanation: 'Trans-African highways and ECOWAS rail projects aim to fix this gap.' },
      { question: 'Name the massive Volta River hydro dam powering Ghana’s industrial grid.', answer: 'Akosombo Dam', explanation: 'Creates Lake Volta, one of the world’s largest man-made reservoirs.' },
      { question: 'Mention two hurdles delaying a single ECOWAS "Eco" currency.', answer: 'Divergent inflation rates, budget deficits, and UEMOA CFA Franc monetary ties to France/Euro', explanation: 'Macroeconomic convergence rules remain tough to sustain simultaneously.' },
    ],
  },
  {
    id: 'sss-geography-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'Third Term',
    order: 19,
    title: 'Manufacturing Industries and Location',
    summary:
      'Classification of Light vs Heavy industries, Alfred Weber’s Industrial Location factors (Raw Materials, Market, Power, Labour, Port), and Nigeria’s industrial belts.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Why are cement plants built right atop limestone hills in Obajana and Ewekoro, whereas breweries and bread bakeries crowd dense cities like Ikeja, Onitsha, and Kano? Manufacturers never drop giant factories randomly on a map—they calculate transport economics, reliable power, water access, and skilled labour carefully to maximize survival.',
    definitions: [
      { term: 'Manufacturing Industry', meaning: 'Secondary economic activity converting raw agricultural or mineral materials into finished consumer or producer goods inside factories.' },
      { term: 'Heavy Industry', meaning: 'Capital-intensive plants processing bulky raw inputs into steel, cement, petrochemicals, and heavy machinery (e.g., Ajaokuta Steel, Dangote Petrochemical).' },
      { term: 'Light (Consumer) Industry', meaning: 'Factories producing everyday lightweight goods for immediate retail shoppers—textiles, soap, biscuits, shoes, pharmaceuticals, plastics.' },
      { term: 'Weight-Losing Raw Material', meaning: 'Bulky input that loses huge weight during early processing (e.g., Sugarcane, Iron Ore, Limestone, Timber)—pulling factories straight to the MINE/FARM.' },
      { term: 'Industrial Inertia', meaning: 'Tendency of factories to remain in an older city even after its original coal or raw resource vanishes, thanks to sunk infrastructure, skilled staff, and market reputation.' },
    ],
    formulas: [
      { label: 'Weber’s Location Pull Test', expression: 'Weight-Losing Input (Ore/Limestone) -> Locate at RAW MATERIAL\nWeight-Gaining / Perishable Output (Beer/Bread/Glass) -> Locate at MARKET', notes: 'Water makes soft drinks/beer bulky and fragile to haul empty bottles long distances!' },
      { label: 'Three Major Nigerian Industrial Conurbations', expression: 'Lagos–Ogun (Ikeja/Apapa/Agbara)  |  Kano–Kaduna–Zaria  |  Port Harcourt–Aba–Onitsha–Nnewi', notes: 'Account for over 75% of Nigeria’s factory output!' },
    ],
    sections: [
      {
        heading: 'Factors Governing Industrial Site Selection',
        paragraphs: [
          'Every industrialist weighs seven decisive location drivers: (1) Proximity to Raw Materials (cement next to limestone quarries; sawmills inside Ondo/Cross River timber forests); (2) Proximity to Markets (breweries, bakeries, newspaper printing near dense consumer populations); (3) Power & Water Supply (aluminium smelters near hydro dams; breweries near clean aquifers); (4) Transport Nodes (Apapa/Onne port-side flour mills processing imported wheat directly off ships!).',
          '(5) Labour Pool & Technical Skills (Nnewi auto spare-parts cluster; Aba leather shoe artisans); (6) Government Policy/Export Processing Zones (tax holidays, Free Trade Zones at Lekki and Calabar); and (7) Agglomeration Economies—clustering suppliers, mechanics, and banks side by side!',
        ],
      },
      {
        heading: 'Nigeria’s Industrial Regions and Problems Hindering Growth',
        paragraphs: [
          'Western Axis (Ikeja, Apapa, Agbara, Ibadan) dominates consumer goods, plastics, flour mills, and petrochemicals thanks to seaports and >20M affluent shoppers. Southeast Axis (Aba, Nnewi, Onitsha, Enugu) excels in indigenous shoe/garment craft, auto parts, vegetable oil, and plastics. Northern Axis (Kano, Kaduna) processes groundnut oil, leather tanneries, textiles, and flour.',
          'Nigeria’s factories battle erratic national grid power (forcing brutal diesel/gas generator costs!), multiple taxation, high bank interest rates (>25%), smuggling of cheap foreign textiles, and port clearance gridlock.',
        ],
      },
    ],
    typesList: [
      { name: 'Primary-Resource Processing', description: 'Raw material tied: Cement (Obajana/Ewekoro), Sugar (Bacita/Numan), Palm Oil mills, Sawmills.', example: 'Obajana Cement sits directly over Kogi limestone.' },
      { name: 'Market & Port-Oriented Industries', description: 'Flour mills, breweries, soft-drink bottling, pharmaceuticals, assembly plants.', example: 'Ikeja & Apapa flour mills import wheat directly at port.' },
      { name: 'Footloose High-Tech & Clusters', description: 'Lightweight electronics/software/garments free to pick pleasant hubs.', example: 'Yaba tech hub & Nnewi indigenous automotive parts cluster.' },
    ],
    characteristics: [
      'Cement, timber, and iron smelting sit strictly near bulky Weight-Losing raw deposits.',
      'Soft drinks and bakeries sit inside crowded cities (Weight-Gaining water/perishability).',
      'Agglomeration lowers transport, repair, and training expenses via shared suppliers.',
      'Industrial pollution demands strict effluent treatment before discharging into rivers/lagoons.',
    ],
    advantages: [
      'Creates stable formal skilled employment and reduces youth unemployment.',
      'Value-added processing earns far higher export naira than raw cocoa/crude oil exports.',
      'Substitutes local cement, pasta, plastics, and fertilizer for expensive imports—saving USD!',
    ],
    disadvantages: [
      'Untreated factory dyes and heavy metals pollute Ogun, Kaduna, and Aba waterways.',
      'Over-concentration in Lagos inflates slums, rents, and rush-hour gridlock.',
      'Automated factories displace low-skilled manual artisans if training lags.',
    ],
    table: {
      title: 'Location Logic of Five Representative Factories',
      headers: ['Industry', 'Primary Location Pull', 'Nigerian Example', 'Why Located There?'],
      rows: [
        ['Cement Plant', 'Raw Material (Limestone)', 'Obajana / Ewekoro', 'Limestone is bulky & weight-losing (~1.5t per t cement)'],
        ['Wheat Flour Mill', 'Break-of-Bulk Seaport', 'Apapa / Port Harcourt', 'Eliminates double haulage on imported sea grain'],
        ['Brewery / Soft Drinks', 'Urban Market & Water', 'Ikeja / Aba / Kaduna', 'Product is heavy water-filled fragile bottles'],
        ['Tannery & Leather', 'Raw Hides & Skins', 'Kano / Sokoto', 'Northern cattle belt supplies hides directly'],
        ['Auto Parts & Fabrication', 'Skilled Labour Cluster', 'Nnewi (Anambra)', 'Dense local engineering & apprenticeship ecosystem'],
      ],
    },
    diagram: {
      title: 'Raw-Material Pull vs Market Pull Spectrum',
      ascii: '[Quarry/Forest] <---(Weight-Losing)--- FACTORY ---(Weight-Gaining/Fragile)---> [City Market]\n  Cement / Timber                                                            Bread / Soft Drinks',
      description: 'Factories locate toward whichever end minimizes total inbound raw-material plus outbound finished-goods freight cost.',
    },
    workedExamples: [
      {
        problem: 'Using Alfred Weber’s transport principle, explain why Dangote Cement built giant kilns at Obajana (rural Kogi) while Coca-Cola / Nigerian Breweries built factories inside congested Lagos and Aba.',
        steps: [
          'Cement consumes ~1.5 tonnes of heavy limestone + clay + gypsum to produce 1 tonne of clinker/cement (weight-losing + huge CO₂ burn-off)—so hauling raw rock to Lagos would waste 50% freight cost!',
          'Conversely, soft drinks/beer ship tiny concentrated syrup flavours to the city and add cheap abundant local water (~90% of weight!) right beside millions of thirsty urban shoppers, saving costly bottled haulage.',
        ],
        answer: 'Cement is Weight-Losing (sits at limestone quarry); Drinks are Weight-Gaining/Fragile (sit inside city markets)',
      },
      {
        problem: 'Identify four acute challenges facing Nigerian Textile and Manufacturing SMEs—and four targeted national remedies.',
        steps: [
          'Challenges: (1) Unreliable grid electricity inflating self-generation fuel bills; (2) Smuggled cheap Asian imports undercutting local factories; (3) High commercial bank interest rates (>25%); (4) Potholed roads and port delays.',
          'Remedies: (1) Dedicated industrial gas/solar mini-grids in industrial parks; (2) Strict anti-smuggling customs enforcement; (3) Single-digit Bank of Industry factory loans; (4) Standard-gauge cargo rail links.',
        ],
        answer: 'Solve power, smuggling, expensive credit, and rail logistics to unlock factory competitiveness',
      },
    ],
    keyPoints: [
      'Weight-losing raw materials pull factories to mines/farms (Cement, Iron, Sugar, Timber).',
      'Weight-gaining/perishable products pull factories to Urban Markets (Bread, Drinks, Newspapers).',
      'Break-of-bulk seaports attract imported-input mills (Apapa Flour Mills).',
      'Nigeria’s top industrial hubs: Lagos–Ogun, Kano–Kaduna, Port Harcourt–Aba–Nnewi.',
      'Erratic power and high credit cost remain Nigeria’s #1 industrial bottlenecks.',
    ],
    topicSummary:
      'Industrial location balances freight weights, markets, energy, port access, and skilled agglomeration clusters—explaining Nigeria’s regional manufacturing hubs and policy challenges.',
    practiceQuestions: [
      { question: 'Why do Limestone Cement factories sit in rural Ewekoro/Obajana instead of central Victoria Island?', answer: 'Limestone is heavy and loses massive weight during kiln calcining—saving transport cost at the quarry', explanation: 'Moving finished bagged cement is far cheaper than moving raw limestone.' },
      { question: 'Explain Industrial Inertia with one clear example.', answer: 'Factories staying in an original hub (e.g., Kano textiles/trade or Sheffield steel) after original local resource advantages fade, due to skilled labour and infrastructure', explanation: 'Relocating existing plants costs too much.' },
      { question: 'Why are commercial Flour Mills concentrated near Apapa and Port Harcourt seaports?', answer: 'Ships unload bulk imported wheat directly into silos at the port (Break-of-Bulk advantage)', explanation: 'Avoids double loading/unloading freight bills.' },
      { question: 'Name three industrial cities in Nigeria’s Southeastern manufacturing axis.', answer: 'Aba, Nnewi, and Onitsha (or Port Harcourt / Enugu)', explanation: 'Renowned for indigenous shoes, automotive parts, plastics, and trade.' },
      { question: 'Give two ways industrial parks boost manufacturing efficiency (Agglomeration).', answer: 'Shared dedicated power/water substations, joint security, and nearby spare-parts/packaging vendors', explanation: 'Cuts per-unit overhead dramatically.' },
      { question: 'Which single infrastructure bottleneck raises Nigerian factory production costs most severely?', answer: 'Unreliable national grid electricity forcing continuous diesel/gas self-generation', explanation: 'Energy can consume 30–40% of SME factory budgets.' },
    ],
  },
  {
    id: 'sss-geography-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'Third Term',
    order: 20,
    title: 'GIS, GPS and Remote Sensing Basics',
    summary:
      'Geographic Information Systems (GIS) data layers (Vector vs Raster), Global Positioning System (GPS) trilateration, and Satellite Remote Sensing applications.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Paper atlases take years to print and never update automatically when floodwaters swallow Lokoja or a new road cuts through Ondo forest. Modern Geography relies on Space-Age Geoinformatics: orbiting satellites scanning crops and oil spills (Remote Sensing), pocket smartphones pinpointing exact latitude/longitude via satellite signals (GPS), and stacked digital computer maps (GIS) guiding crisis rescue in seconds!',
    definitions: [
      { term: 'Geographic Information System (GIS)', meaning: 'Computerized hardware-software system designed to capture, store, query, analyze, and display spatially referenced geographic data in stacked map layers.' },
      { term: 'Global Positioning System (GPS)', meaning: 'Satellite navigation network (originally US NAVSTAR, alongside Galileo/GLONASS/BeiDou) computing exact 3D coordinates (Lat, Long, Altitude) using signals from at least 4 satellites.' },
      { term: 'Remote Sensing', meaning: 'Collecting data about Earth’s surface from a distance without physical contact—via camera drones, radar aircraft, or orbiting satellites (e.g., NigeriaSat-2).' },
      { term: 'Vector vs Raster Data Models', meaning: 'Vector stores discrete Points (wells), Lines (roads), and Polygons (LGA boundaries); Raster stores continuous grids of Pixels (satellite photos, elevation).' },
      { term: 'Georeferencing & Overlay', meaning: 'Aligning scanned maps to true Earth coordinates so distinct layers (Flood Zone + Hospital Points + Roads) can be stacked and analyzed together.' },
    ],
    formulas: [
      { label: 'Five Core Components of GIS', expression: 'Hardware + Software + Geographic Data + Trained People + Standardized Methods', notes: 'Wait: Data is often the costliest component (~70% of GIS project cost)!' },
      { label: 'GPS Distance & Satellite Minimum', expression: 'Signal Distance = Speed of Light (c) × Time Delay (Δt);   Minimum Satellites Needed = 4 (Lat, Long, Elevation + Clock Error Sync)', notes: 'Triangulation/Trilateration solves 3D coordinates + receiver clock drift!' },
    ],
    sections: [
      {
        heading: 'How GIS Layers and Vector vs Raster Models Work',
        paragraphs: [
          'Imagine transparent acetate sheets stacked perfectly on top of one another: Layer 1 shows Soil Types, Layer 2 shows Rivers, Layer 3 shows Highways, Layer 4 shows Village Clinics. Running a GIS "Spatial Query" lets a state governor highlight every village >10 km from a clinic inside an Lassa-fever flood zone in two seconds!',
          'Inside GIS databases, Vector features trace exact X–Y coordinates cleanly (Points = boreholes/schools; Lines = rivers/pipelines; Polygons = farm plots/states), whereas Raster stores continuous pixelated grids like aerial drone photos and Digital Elevation Models (DEMs) where smaller pixel sizes (e.g., 2.5 m NigeriaSat-2) show sharper ground detail.',
        ],
      },
      {
        heading: 'Remote Sensing Satellites and GPS in Nigerian Development',
        paragraphs: [
          'Nigeria launched NigeriaSat-1, NigeriaSat-2, and NigeriaSat-X through NASRDA to monitor Sahel desertification, map Niger Delta oil slicks via thermal/infrared bands, forecast Lake Chad water shrinkage, and assess Benue–Niger flood extents.',
          'Meanwhile, GPS coordinates power Google Maps ridesharing (Bolt/Uber), precision drone fertilizer spraying, aviation instrument landings, land-title cadastral surveys (preventing double land sales!), and marine search-and-rescue.',
        ],
      },
    ],
    typesList: [
      { name: 'Vector GIS Data', description: 'Points (schools, crime spots), Polylines (roads, pipes), Polygons (parcels, lakes) linked to Attribute Tables.', example: 'Cadastral land registry & road navigation networks.' },
      { name: 'Raster GIS Data', description: 'Matrix of uniform square pixels holding colour, reflectance, temperature, or height.', example: 'Landsat, Sentinel-2, and NigeriaSat-2 satellite imagery.' },
      { name: 'GPS & Remote Sensors', description: 'Passive sensors measure reflected sunlight/thermal infrared; Active sensors emit Radar/LiDAR pulses.', example: 'Cloud-penetrating Radar maps Niger Delta mangroves through heavy clouds.' },
    ],
    characteristics: [
      'GIS stores TWO linked sides: Spatial Geometry (where it is) + Attribute Table (what it is, e.g., road width/name).',
      'Minimum 4 GPS satellites ensure accurate Latitude, Longitude, Altitude, and clock correction.',
      'Near-Infrared (NIR) satellite bands detect stressed/dying crops days before human eyes notice wilting!',
      'Buffering creates exact safety zones (e.g., 50 m setback around riverbanks or high-voltage lines).',
    ],
    advantages: [
      'Integrates massive environmental, census, and utility datasets on one interactive dashboard.',
      'Detects illegal deforestation, bushfires, oil leaks, and border encroachments rapidly across inaccessible swamps.',
      'Eliminates costly repeated paper map redrawing—one digital database update refreshes every view.',
    ],
    disadvantages: [
      'High upfront software licenses, high-resolution satellite fees, and skilled analyst training costs.',
      'Optical satellites cannot see Earth cleanly beneath dense equatorial cloud cover (unlike costly Radar).',
      'Outdated or poorly digitized input tables produce misleading "Garbage In, Garbage Out" GIS maps.',
    ],
    table: {
      title: 'Vector Data vs Raster Data & GIS vs GPS vs Remote Sensing',
      headers: ['Technology / Model', 'Primary Role / Structure', 'Best Real-World Use Case'],
      rows: [
        ['GIS (System)', 'Stores, analyzes & overlays spatial layers + database', 'Flood risk zoning, utility planning, epidemic mapping'],
        ['GPS (Positioning)', 'Satellite signals computing live X, Y, Z coordinates', 'Turn-by-turn driving, land boundary survey, fleet tracking'],
        ['Remote Sensing (Eyes)', 'Aircraft/Satellites scanning Earth via light/IR/radar', 'Deforestation monitoring, crop health, oil spill alerts'],
        ['Vector Model', 'Exact Points, Lines, Polygons', 'Land plots, road networks, borehole locations'],
        ['Raster Model', 'Square grid of uniform Pixels (Cells)', 'Satellite photos, rainfall surfaces, elevation (DEM)'],
      ],
    },
    diagram: {
      title: 'Stacked Multi-Layer GIS Overlay Architecture',
      ascii: '  [Layer 4: Clinics & Schools]     (Vector Points)\n  [Layer 3: Roads & Pipelines]     (Vector Lines)\n  [Layer 2: Flood Hazard Zones]    (Vector Polygons)\n  [Layer 1: NigeriaSat Image/DEM]  (Raster Pixel Base)\n        ===> Integrated Decision Map (Spatial Query)',
      description: 'Georeferencing aligns every thematic layer onto matching coordinates so computers compute spatial intersections instantly.',
    },
    workedExamples: [
      {
        problem: 'Explain step-by-step how a State Emergency Agency combines Remote Sensing, GPS, and GIS during a severe River Benue flood.',
        steps: [
          '1. Remote Sensing: Radar satellites (seeing straight through storm clouds!) capture live floodwater polygons across Makurdi.',
          '2. GIS Overlay: Analysts stack the Flood Raster onto Vector Road, School, and Population layers—instantly identifying cutoff bridges and high-risk wards needing boats.',
          '3. GPS Dispatch: Rescue boats follow live GPS coordinates straight to marooned roofs and log GPS locations of IDP relief camps.',
        ],
        answer: 'Remote Sensing maps flood extent; GIS identifies trapped populations/routes; GPS guides rescue boats',
      },
      {
        problem: 'Classify each feature as Vector Point, Vector Line, Vector Polygon, or Raster Grid: (a) Transformer Pole, (b) Lagos State Boundary, (c) Satellite Soil Moisture Image, (d) River Ogun.',
        steps: [
          '(a) Transformer Pole -> Vector Point (single X, Y coordinate).',
          '(b) Lagos State Boundary -> Vector Polygon (closed area perimeter).',
          '(c) Satellite Soil Moisture Image -> Raster Grid (continuous pixels).',
          '(d) River Ogun channel -> Vector Line (connected path).',
        ],
        answer: '(a) Point; (b) Polygon; (c) Raster; (d) Line',
      },
    ],
    keyPoints: [
      'Five GIS components: Hardware, Software, Data, People, Methods.',
      'Vector = Points, Lines, Polygons; Raster = Grid Pixels.',
      'GPS needs at least 4 satellites to resolve 3D location and clock offset accurately.',
      'Remote Sensing captures reflected sunlight, infrared, or radar without touching ground.',
      'Nigeria’s NASRDA operates NigeriaSat-2 for mapping, floods, and environmental tracking.',
    ],
    topicSummary:
      'GIS, GPS, and Remote Sensing form the modern geoinformatics toolkit uniting satellite imagery, precise coordinates, and layered spatial queries for smart planning.',
    practiceQuestions: [
      { question: 'Differentiate Vector Data from Raster Data inside a GIS map.', answer: 'Vector uses discrete Points, Lines, and Polygons; Raster uses continuous grids of square Pixels', explanation: 'Roads/plots suit Vector; satellite photos/elevation suit Raster.' },
      { question: 'Why does a GPS receiver normally require locks on at least FOUR satellites simultaneously?', answer: 'Three fix 3D position (Latitude, Longitude, Altitude) and the fourth corrects receiver clock timing error', explanation: 'Since signals travel at light speed, tiny microsecond drift creates kilometre errors.' },
      { question: 'Name Nigeria’s federal space agency managing NigeriaSat Earth observation satellites.', answer: 'NASRDA (National Space Research and Development Agency)', explanation: 'Headquartered in Abuja.' },
      { question: 'What is Georeferencing?', answer: 'Assigning real-world latitude/longitude coordinates to scanned paper maps or images so layers align cleanly', explanation: 'Essential before running GIS overlay queries.' },
      { question: 'Give two advantages of GIS over traditional paper maps.', answer: 'Instant data updates/editing and automated multi-layer spatial queries/buffering', explanation: 'Scales flexibly without physical paper tears or crowding.' },
      { question: 'Which type of Remote Sensing works best through thick Equatorial clouds over the Niger Delta?', answer: 'Active Radar (Synthetic Aperture Radar / Microwave)', explanation: 'Radar microwaves penetrate dense rain clouds and darkness unhindered.' },
    ],
  },
  {
    id: 'sss-geography-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'Third Term',
    order: 21,
    title: 'Volcanism and Fold Mountains',
    summary:
      'Intrusive plutonic intrusions (Batholith, Laccolith, Sill, Dyke) vs Extrusive Volcanoes (Shield, Composite, Ash Cone) and Fold Mountain building along convergent margins.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Deep beneath Africa’s crust—from towering snow-capped Mount Kilimanjaro and Cameroon’s still-restless Mount Cameroon down to ancient granite plutons exposed at Jos and Abeokuta—molten magma and colliding tectonic plates reshape entire continents. Volcanism moves blazing rock upward while compressional plate collisions crumple ancient sea sediments into Earth’s grandest Fold Mountains.',
    definitions: [
      { term: 'Volcanicity (Volcanism)', meaning: 'All internal and surface processes whereby molten rock (magma underground, lava on surface), gases, and ash ascend into or onto Earth’s crust.' },
      { term: 'Sill vs Dyke (Intrusive Features)', meaning: 'A Sill is a HORIZONTAL sheet of magma squeezed parallel between rock bedding layers; a Dyke is a VERTICAL wall slicing straight across existing strata.' },
      { term: 'Batholith & Laccolith', meaning: 'A Batholith is a colossal deep dome-shaped magma chamber forming highland cores once exposed; a Laccolith is a smaller mushroom-shaped bulge arching upper strata.' },
      { term: 'Composite (Stratovolcano) Cone', meaning: 'Tall symmetrical steep cone built from alternating layers of sticky viscous acidic lava and explosive cinders/ash (e.g., Mt. Fuji, Mt. Cameroon edges).' },
      { term: 'Fold Mountains', meaning: 'Towering curved mountain chains formed when convergent tectonic plates compress thick geosyncline ocean sediments into giant Anticlines and Synclines (Atlas, Alps, Himalayas, Andes).' },
    ],
    formulas: [
      { label: 'Magma Chemistry -> Volcano Shape', expression: 'Basic Basaltic Lava (Low Silica, Fluid) -> Wide gentle Shield Volcano\nAcidic/Andesitic Lava (High Silica, Viscous/Gassy) -> Steep explosive Composite Cone', notes: 'High gas + sticky silica trap pressure causing violent ash eruptions!' },
      { label: 'Intrusive Orientation Rule', expression: 'SILL = Concordant Horizontal Sheet;   DYKE = Discordant Vertical Wall;   BATHOLITH = Huge Deep Granite Pluton', notes: 'Olumo Rock & Jos Plateau expose ancient igneous batholiths/plutons after erosion!' },
    ],
    sections: [
      {
        heading: 'Intrusive Plutons vs Extrusive Volcanic Landforms',
        paragraphs: [
          'Not all rising magma bursts into open air! Much cools slowly underground into Intrusive features later exposed when soft overburden erodes away: massive granite Batholiths (forming inselbergs), mushroom-domed Laccoliths, horizontal Sills (which often form sharp ledges creating Waterfalls across rivers!), and vertical Dykes resisting erosion as rugged wall ridges.',
          'When magma breaches Earth’s surface, fluid basalt builds wide Hawaiian-style Shield Volcanoes and vast Flood Basalt Plateaus (such as Nigeria’s Biu Plateau and Ethiopia’s Highlands!), whereas sticky silica-rich lava blasts steep Composite Cones capped by Craters and giant sunken Calderas (e.g., Ngorongoro Crater).',
        ],
      },
      {
        heading: 'Orogeny (Fold Mountain Building) and Human Uses',
        paragraphs: [
          'Geologists group Fold Mountains by age: ancient weathered Caledonian/Hercynian belts (Appalachians, Urals) vs young towering Alpine Fold Mountains (Himalayas, Andes, Rockies, North Africa’s Atlas Mountains) still slowly rising today!',
          'Despite deadly pyroclastic ash flows, earthquakes, and steep transport barriers, volcanism and fold belts bring rich mineral veins (copper, gold, Jos tin), blazing-fertile dark volcanic soils (Kenyan Kikuyu coffee slopes!), scenic alpine tourism, and clean Geothermal electricity.',
        ],
      },
    ],
    typesList: [
      { name: 'Intrusive Volcanic Bodies', description: 'Batholith, Laccolith, Lopolith (saucer), Phacolith, Sill (horizontal), and Dyke (vertical).', example: 'Jos–Bauchi Younger Granite ring-complex intrusions.' },
      { name: 'Extrusive Volcanic Features', description: 'Basic Shield Volcanoes, Acidic Dome, Composite Cones, Calderas, Lava Plateaus, Geysers & Hot Springs.', example: 'Mt. Kilimanjaro, Biu Plateau, and Ikogosi Warm Springs (geothermal/fault).' },
      { name: 'Fold Mountain Types', description: 'Simple Symmetrical Folds -> Asymmetrical -> Overfolds -> Overthrust Nappe folds.', example: 'Atlas Mountains in Morocco/Algeria.' },
    ],
    characteristics: [
      'A Sill runs horizontally parallel to bedding planes; a Dyke cuts vertically across them.',
      'Basic lava flows far and fast at low silica (<52%); Acidic lava oozes slowly and erupts violently.',
      'Calderas form when emptied magma roofs collapse inward—often filling into scenic Crater Lakes (Lake Nyos, Lake Chala).',
      'Young Fold Mountains feature jagged peaks, deep earthquakes, and active ocean trenches nearby.',
    ],
    advantages: [
      'Weathered basaltic volcanic ash creates the richest farmlands on Earth (coffee, bananas, potatoes).',
      'Igneous intrusions concentrate tin, gold, copper, diamonds (Kimberlite pipes), and silver.',
      'Hot underground springs generate pollution-free Geothermal power (Kenya Olkaria) and spa tourism.',
    ],
    disadvantages: [
      'Sudden volcanic eruptions, mudflows (lahars), and toxic gas bursts (Lake Nyos CO₂) kill thousands.',
      'Steep Fold Mountain barriers block roads, trap rain-shadow deserts, and suffer avalanches.',
      'Volcanic earthquakes collapse unreinforced concrete buildings.',
    ],
    table: {
      title: 'Key Intrusive vs Extrusive Volcanic Landforms',
      headers: ['Feature Name', 'Intrusive or Extrusive', 'Shape & Orientation', 'Key Distinction'],
      rows: [
        ['Batholith', 'Intrusive (Deep)', 'Massive deep dome base', 'Cools into huge granite core (>100 km²)'],
        ['Sill', 'Intrusive (Shallow)', 'Horizontal sheet along strata', 'Concordant; forms cliff ledges/waterfalls'],
        ['Dyke', 'Intrusive (Shallow)', 'Vertical wall across strata', 'Discordant; stands as rocky ridge after erosion'],
        ['Shield Volcano', 'Extrusive', 'Broad gentle dome slope', 'Fluid basic basalt lava; quiet eruptions'],
        ['Composite Cone', 'Extrusive', 'Steep layered cone + crater', 'Alternating ash & viscous lava layers; explosive'],
      ],
    },
    diagram: {
      title: 'Intrusive Magma Plumbing Below an Extrusive Composite Cone',
      ascii: '            /\\  Crater (Lava + Ash layers)\n           /  \\___  Composite Cone\n ---------/-------\\-------- Earth Surface\n    =====[SILL]===|  [DYKE] (vertical pipe)\n         (Laccolith Dome)   |\n     ~~~~~~[BATHOLITH]~~~~~~ Magma Chamber',
      description: 'Magma rises from a deep Batholith through vertical Dykes and horizontal Sills to erupt out of surface vents.',
    },
    workedExamples: [
      {
        problem: 'Contrast a Sill and a Dyke cleanly, and explain how either can produce a Waterfall when exposed by river erosion.',
        steps: [
          'Orientation: A Sill squeezes horizontally between flat sedimentary strata (concordant); a Dyke slices vertically straight across layered rocks (discordant).',
          'Waterfall Creation: Both cool into ultra-hard igneous basalt/dolerite inside softer surrounding sandstone/shale. As a river cuts down, soft downstream rock washes away rapidly leaving the resistant hard Sill shelf or vertical Dyke wall jutting high—forcing water to plunge over as a Waterfall!',
        ],
        answer: 'Sill = horizontal sheet; Dyke = vertical wall; both act as resistant rock caps triggering waterfalls',
      },
      {
        problem: 'Explain three economic reasons why millions of farmers risk living directly on the slopes of active tropical volcanoes like Mount Cameroon and Mount Kenya.',
        steps: [
          '1. Extraordinary Soil Fertility: Weathering of volcanic ash and basic basalt releases abundant phosphorus, potassium, and trace minerals boosting coffee, tea, banana, and cocoa yields.',
          '2. Abundant Orographic Rainfall & Springs: High volcanic slopes wring heavy rain from moist winds and feed crystal-clear mountain springs.',
          '3. Geothermal Energy, Quarrying & Tourism: Scenic peaks and hot springs draw eco-tourists, volcanic pumice/basalt provides construction stone, and steam generates power.',
        ],
        answer: 'Mineral-rich volcanic soils, high relief rainfall/springs, and geothermal/tourism revenue',
      },
    ],
    keyPoints: [
      'Magma underground cools into Intrusions (Batholith, Laccolith, Sill horizontal, Dyke vertical).',
      'Fluid Basic lava builds gentle Shield Volcanoes and Basalt Plateaus (Biu Plateau); Viscous Acidic lava blasts explosive Composite Cones.',
      'A Caldera is a huge collapsed volcanic depression often housing a Crater Lake.',
      'Fold Mountains (Atlas, Alps, Himalayas) rise along convergent compressional plate margins.',
      'Volcanic regions yield ultra-fertile basaltic soils, mineral veins, and geothermal electricity.',
    ],
    topicSummary:
      'Volcanism and tectonic folding sculpt Earth’s tallest cones, granite plutons, lava plateaus, and fold belts—balancing volcanic hazards against fertile soils and geothermal wealth.',
    practiceQuestions: [
      { question: 'What is the essential geometric difference between a Volcanic Sill and a Dyke?', answer: 'A Sill lies horizontally parallel to rock strata; a Dyke cuts vertically across rock strata', explanation: 'Sills are concordant intrusions; Dykes are discordant.' },
      { question: 'Why do Composite (Stratovolcano) Cones erupt far more explosively than basaltic Shield Volcanoes?', answer: 'Viscous high-silica lava traps pressurized volcanic gases until blasting violently upward with ash and cinders', explanation: 'Fluid basic lava lets gases bubble out calmly.' },
      { question: 'Name Africa’s highest Fold Mountain range located in Northwest Africa.', answer: 'Atlas Mountains (Morocco, Algeria, Tunisia)', explanation: 'Formed by African and Eurasian plate collision; Kilimanjaro/Kenya are volcanoes, not fold mountains!' },
      { question: 'Give one Nigerian example of a basaltic Volcanic Plateau and one warm geothermal spring.', answer: 'Biu Plateau (Borno) for basalt lava flows; Ikogosi Warm Springs (Ekiti) or Wikki Springs (Yankari)', explanation: 'Remnant Tertiary volcanism also shaped parts of Jos Plateau craters.' },
      { question: 'How does a Caldera form on top of a volcano?', answer: 'The unsupported summit collapses inward into a drained magma chamber after a massive eruption', explanation: 'Calderas are typically several kilometres wide—much wider than original vents.' },
      { question: 'List three positive benefits of volcanic activity to human society.', answer: 'Intensely fertile basaltic soils, concentrated metallic ores/diamonds, and clean geothermal electricity/tourism', explanation: 'Explains dense farming populations around East African and Indonesian volcanoes.' },
    ],
  },
  {
    id: 'sss-geography-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'Third Term',
    order: 22,
    title: 'Environmental Conservation and Sustainability',
    summary:
      'Conservation of Soil, Forests, Wildlife, Water, and Minerals (3Rs: Reduce, Reuse, Recycle), Climate Change mitigation, and Nigerian National Parks.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Earth’s forests, underground aquifers, wildlife herds, and crude oil pools took millions of years to assemble—yet reckless poaching, plastic dumping, and illegal logging can obliterate them inside one human lifetime. Environmental Conservation does not mean locking resources away untouched forever; it means managing Renewable and Non-Renewable wealth sustainably so grandchildren still breathe clean air, farm living soils, and marvel at elephants.',
    definitions: [
      { term: 'Environmental Conservation', meaning: 'Planned wise utilization, protection, and restoration of natural resources (soil, forests, water, wildlife, minerals) to ensure sustained benefits for present and future generations.' },
      { term: 'Renewable vs Non-Renewable Resources', meaning: 'Renewable resources replenish naturally over human timescales if managed (forests, solar, fish, water); Non-Renewable resources exist in finite geological stock and vanish once burned/mined (crude oil, coal, tin).' },
      { term: 'Sustainable Development', meaning: 'Economic progress meeting current human needs without compromising the ecological ability of future generations to meet theirs.' },
      { term: 'Biodiversity Conservation (In-Situ vs Ex-Situ)', meaning: 'Protecting wild species inside natural habitats (Yankari & Cross River National Parks = In-Situ) vs botanical gardens, seed banks, and zoos (Ex-Situ).' },
      { term: 'Circular Economy (3Rs)', meaning: 'Waste management hierarchy prioritizing Reduce (cut waste first), Reuse (repurpose containers), and Recycle (reprocess plastic, paper, aluminium scrap).' },
    ],
    formulas: [
      { label: 'Waste Hierarchy Rule', expression: 'PREVENT / REDUCE  >  REUSE  >  RECYCLE  >  ENERGY RECOVERY  >  SAFE LANDFILL', notes: 'Avoid single-use plastics first rather than relying only on recycling!' },
      { label: 'Greenhouse Warming Balance', expression: 'Fossil Burning + Deforestation = Excess CO₂/CH₄ Trap Outgoing Infrared Heat -> Rising Global Temps & Sea Levels', notes: 'Reforestation + Clean Solar/Hydro restore carbon sinks!' },
    ],
    sections: [
      {
        heading: 'Protecting Nigeria’s Forests, Wildlife, Water, and Soil',
        paragraphs: [
          'Nigeria preserves rare gorillas, elephants, lions, and savannah antelopes inside flagship National Parks (Yankari in Bauchi, Cross River, Gashaka-Gumti, Kainji Lake, Okomu, Old Oyo, Chad Basin). Enforcing anti-poaching rangers, logging permits, selective tree felling ("cut one, plant two"), and community eco-tourism shares park revenue with surrounding villagers so locals guard wildlife willingly!',
          'Similarly, Water Conservation combines watershed tree planting, banning toxic factory/slaughterhouse river dumping, rainwater harvesting roofs, and upgrading leaking urban pipes—protecting Lake Chad and Niger Delta aquifers.',
        ],
      },
      {
        heading: 'Minerals, Clean Energy, and Climate Change Action',
        paragraphs: [
          'Because Crude Oil, Coal, and Iron Ore cannot regrow, Mineral Conservation shifts nations toward Scrap Metal Recycling (melting crushed steel/aluminium cans uses 70–95% less electricity than smelting fresh ore!), eliminating wasteful Niger Delta gas flares, and scaling abundant Solar PV, Wind, and Hydro electricity.',
          'Global Climate Change drives heavier Delta coastal flooding, erratic Middle Belt planting rains, and faster northern Sahel drying—demanding green cities, solar mini-grids, drought-resilient seeds, and strict NESREA environmental enforcement.',
        ],
      },
    ],
    typesList: [
      { name: 'Forest & Wildlife Reserves', description: 'National Parks, Game Reserves, Sacred Groves, and Forest Shelterbelts.', example: 'Yankari Game Reserve & Cross River National Park (endangered Cross River Gorilla).' },
      { name: 'Soil & Water Conservation', description: 'Terracing, afforestation, urban sewage treatment plants, and wetland zoning.', example: 'Hadejia-Nguru Wetlands bird sanctuary conservation.' },
      { name: '3Rs Industrial & Urban Waste', description: 'Plastic bottle PET recycling, composted organic market waste, and scrap steel smelting.', example: 'Lagos plastic recycling hubs turning PET bottles into polyester fibre.' },
    ],
    characteristics: [
      'Sustainable yield harvests fish or timber ONLY at rates equal to natural regrowth.',
      'Recycling aluminium scrap saves ~95% energy compared with mining virgin bauxite ore.',
      'In-Situ conservation keeps entire predator–prey food webs intact.',
      'NESREA (National Environmental Standards and Regulations Enforcement Agency) enforces Nigerian environmental law.',
    ],
    advantages: [
      'Secures long-term drinking water, timber, fisheries, and fertile soil for future generations.',
      'Eco-tourism at Yankari, Erin-Ijesha, and Obudu generates rural jobs and foreign currency.',
      'Clean solar, wind, and waste recycling cut toxic urban smog and flooding.',
    ],
    disadvantages: [
      'Strict park bans can create friction with hungry neighbouring villagers unless alternative jobs exist.',
      'Upfront solar farms and municipal recycling plants demand large capital investment.',
      'Weak patrol funding allows illegal charcoal syndicates and poachers to evade distant borders.',
    ],
    table: {
      title: 'Resource Type, Threat & Proven Conservation Method',
      headers: ['Natural Resource', 'Major Human Threat', 'Proven Conservation Action'],
      rows: [
        ['Forests & Rainforests', 'Illegal logging, charcoal & slash-and-burn', 'Selective felling, Reforestation ("plant two"), LPG stoves'],
        ['Wildlife Biodiversity', 'Bushmeat poaching, habitat fragmentation', 'Armed park rangers, community eco-tourism shares, wildlife corridors'],
        ['Freshwater & Lagoons', 'Raw sewage, oil spills, industrial dyes', 'Effluent treatment laws (NESREA), watershed tree buffers'],
        ['Topsoil', 'Overgrazing, gully erosion, bushfires', 'Contour ploughing, terracing, cover crops, check-dams'],
        ['Finite Minerals / Fossil Oil', 'Depletion, gas flaring, plastic waste', 'Reduce/Reuse/Recycle metals & plastics + Solar/Hydro transition'],
      ],
    },
    diagram: {
      title: 'Linear Throw-Away Economy vs Circular Sustainable Economy',
      ascii: 'LINEAR:    Extract Raw Ore -> Make -> Use Briefly -> Dump Landfill (Depletes Earth)\nCIRCULAR:  Clean Solar Power -> Design Durable -> Reuse -> Recycle Back into Factory',
      description: 'Closing industrial loops keeps valuable metals, paper, and plastics circulating continuously while slashing mining damage.',
    },
    workedExamples: [
      {
        problem: 'Explain three distinct reasons why Recycling old aluminium drink cans and steel scrap is one of the smartest conservation strategies for Nigeria.',
        steps: [
          '1. Saves Finite Mineral Ore: Extends remaining lifespan of non-renewable iron and bauxite reserves.',
          '2. Massive Energy Savings: Remelting scrap aluminium uses ~95% less electricity than refining raw bauxite ore—slashing carbon emissions and fuel use.',
          '3. Cuts Litter & Urban Floods: Removes scrap plastics/cans from city drainage gutters while creating profitable youth recycling jobs.',
        ],
        answer: 'Extends non-renewable mines, slashes energy use by up to 95%, and stops urban drain litter',
      },
      {
        problem: 'Propose four practical policies to stop poaching inside Nigerian Game Reserves without starving surrounding rural communities.',
        steps: [
          '1. Revenue-Sharing Eco-Tourism: Allocate a guaranteed % of park gate fees directly to local village clinics and schools.',
          '2. Hire Local Youths as Rangers & Eco-Guides: Turn former hunters into salaried protectors knowing bush trails intimately.',
          '3. Alternative Livelihoods: Support beekeeping, grasscutter/snail farming, and fish ponds outside park borders for protein & cash.',
          '4. Strict Prosecution & Buffer Zones against commercial ivory/bushmeat traffickers.',
        ],
        answer: 'Community eco-tourism revenue share, local ranger jobs, alternative protein/apiculture farms, and strict border enforcement',
      },
    ],
    keyPoints: [
      'Conservation ensures sustainable continuous use rather than wasteful exhaustion.',
      'Renewable resources (trees, fish, water) can vanish permanently if over-harvested past regeneration rates.',
      'The 3Rs prioritize Reduce -> Reuse -> Recycle in exact order.',
      'Nigeria’s National Parks (Yankari, Cross River, Gashaka-Gumti, Kainji) protect endangered biodiversity In-Situ.',
      'Transitioning from fossil fuels/firewood to solar/LPG mitigates climate change and desertification.',
    ],
    topicSummary:
      'Sustainable environmental management aligns forest/wildlife protection, clean water stewardship, circular 3R recycling, and clean energy to protect Earth’s carrying capacity.',
    practiceQuestions: [
      { question: 'Distinguish Renewable from Non-Renewable natural resources with two examples each.', answer: 'Renewable replenish naturally (Forests, Solar/Water); Non-Renewable are finite once depleted (Crude Oil, Coal/Limestone)', explanation: 'Even renewable stocks collapse if overexploited faster than regrowth.' },
      { question: 'Name three National Parks / Game Reserves located in Nigeria.', answer: 'Yankari (Bauchi), Cross River National Park, and Gashaka-Gumti (or Kainji Lake / Okomu)', explanation: 'Protected In-Situ sanctuaries for Nigerian wildlife.' },
      { question: 'Arrange the "3Rs" of waste management from MOST preferred to LEAST preferred.', answer: '1. Reduce -> 2. Reuse -> 3. Recycle', explanation: 'Preventing waste outright beats remelting/reprocessing energy costs.' },
      { question: 'Why is deforestation directly linked to Climate Change (Global Warming)?', answer: 'Trees absorb atmospheric CO₂ through photosynthesis; burning/cutting forests stops carbon uptake and releases stored carbon back into air', explanation: 'Accelerates greenhouse heat trapping.' },
      { question: 'Which Nigerian federal agency enforces industrial pollution and environmental compliance standards?', answer: 'NESREA (National Environmental Standards and Regulations Enforcement Agency)', explanation: 'Mandated to inspect factory emissions, waste, and wetlands.' },
      { question: 'Explain how building Community Beehives & Fish Farms near National Parks reduces illegal poaching.', answer: 'Provides local villagers with steady income and animal protein without invading park animals', explanation: 'Community cooperation beats fences alone.' },
    ],
  },
  {
    id: 'sss-geography-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'Third Term',
    order: 23,
    title: 'Settlement Patterns (Rural vs Urban)',
    summary:
      'Site vs Situation of settlements, Rural patterns (Nucleated, Dispersed, Linear), Urban Functional Zones (Burgess Concentric vs Hoyt Sector), and Rural–Urban Interdependence.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Why did ancient Kano rise beside protective granite hills along Saharan camel routes, while roadside villages stretch like ribbons beside Yoruba cocoa highways and Tiv yam compounds scatter far apart across fertile fields? Human settlements mirror physical geography, transport crossroads, farming security, and modern city zoning.',
    definitions: [
      { term: 'Site vs Situation', meaning: 'Site is the exact physical ground a settlement stands upon (hilltop defence, dry flood-free terrace, spring); Situation is its broader regional location relative to roads, ports, and markets.' },
      { term: 'Nucleated (Clustered) Settlement', meaning: 'Houses packed tightly together around a village square, well, market, or crossroads—typical across Hausa, Yoruba, and Igbo farming towns.' },
      { term: 'Dispersed (Scattered) Settlement', meaning: 'Isolated single farmsteads spread widely across open agricultural holdings—common in parts of Tivland (Benue) and cattle ranches.' },
      { term: 'Linear (Ribbon) Settlement', meaning: 'Houses aligned single-file along a highway, railway track, or dry river levee (e.g., Niger Delta levee fishing villages).' },
      { term: 'Central Business District (CBD)', meaning: 'Commercial heart of a city characterized by highest land values, skyscrapers, corporate banks, transit hubs, and minimal permanent residents.' },
    ],
    formulas: [
      { label: 'Settlement Hierarchy (Smallest -> Largest)', expression: 'Homestead -> Hamlet -> Village -> Town -> City -> Metropolis -> Megacity / Conurbation', notes: 'As settlements climb the hierarchy, population size AND specialized services multiply!' },
      { label: 'Christaller / Urban Functional Pull', expression: 'Small Villages = Low-Order everyday goods (salt, bread, primary school)\nMetropolis/City = High-Order rare services (teaching hospital, university, stock exchange)', notes: 'Customers travel far for high-order goods, short for low-order goods!' },
    ],
    sections: [
      {
        heading: 'Site Factors and Rural Settlement Shapes',
        paragraphs: [
          'Pioneers picked Sites offering clean drinking water ("Wet-Point" springs along dry chalk bases), flood-free raised banks ("Dry-Point" terraces above swamps), defensible hills (Abeokuta Olumo Rock, Idanre), or easy river fords/bridges (Lokoja, Onitsha).',
          'Rural layouts reflect culture and geography: Nucleated villages maximize communal defence, water-well sharing, and social festivals (Yoruba/Hausa); Dispersed farms let individual farmers guard livestock and large yam/cocoa plots directly outside their doors; Linear ribbons hug tarred trunk roads for trading access or dry levees above delta floods!',
        ],
      },
      {
        heading: 'Urban Functional Zones and Interdependence',
        paragraphs: [
          'Inside large cities like Lagos or Ibadan, land sorts itself by rent-paying power: the dense Central Business District (CBD — Broad Street/Marina) occupies peak skyscraper rents; surrounding Transition/Light-Industry belts hold warehouses and older tenements; residential zones spread outward from dense working-class quarters to spacious Ikoyi/Maitama suburban estates.',
          'Crucially, Town and Country depend completely on each other! Villages feed cities with yams, garri, beef, palm oil, and factory workers, while cities supply villages with hospitals, fertilizers, tractors, banks, universities, and processed goods.',
        ],
      },
    ],
    typesList: [
      { name: 'Nucleated Settlement', description: 'Tightly clustered dwellings sharing central mosque/church, borehole, and market.', example: 'Traditional Yoruba towns & Kano walled city cores.' },
      { name: 'Dispersed Settlement', description: 'Widely spaced family farm compounds amid surrounding farmland.', example: 'Tiv farmsteads in Benue & Jos scattered compounds.' },
      { name: 'Linear & Nodal Settlements', description: 'Ribbon growth along roads/levees vs radiating star growth at crossroads (Kano, Kaduna, Ibadan).', example: 'Niger Delta fishing villages strung along river levees.' },
    ],
    characteristics: [
      'Site = internal physical land traits; Situation = external regional connectivity.',
      'CBD has highest daytime density, peak land cost, vertical buildings, and lowest overnight population.',
      'Cities climb from Administrative (Abuja), Commercial (Onitsha/Lagos), Port (Port Harcourt), Mining (Enugu/Jos), to University towns (Nsukka/Ife).',
      'Conurbations fuse nearby expanding cities into one continuous urban belt (e.g., Lagos–Ikeja–Sango-Ota–Mowe).',
    ],
    advantages: [
      'Nucleated settlements make piped water, rural electricity, and clinics far cheaper per household to install.',
      'Dispersed settlements eliminate long daily walks to distant farms and prevent urban crowding.',
      'Functional urban zoning keeps noisy toxic factories downwind away from quiet residential schools.',
    ],
    disadvantages: [
      'Dispersed hamlets cost hugely more to connect with tarmac roads, water pipes, and security.',
      'Linear highway settlements suffer dust, traffic noise, and high pedestrian accident risks.',
      'Unplanned urban sprawl creates traffic gridlock, slum sanitation hazards, and skyrocketing rents.',
    ],
    table: {
      title: 'Three Primary Rural Settlement Patterns Compared',
      headers: ['Pattern', 'Layout Shape', 'Common Driving Factors', 'Main Advantage'],
      rows: [
        ['Nucleated', 'Compact tight cluster around centre', 'Shared water/defence, clan customs, scarce dry land', 'Cheaper shared boreholes, schools & social life'],
        ['Dispersed', 'Scattered isolated farmsteads', 'Peaceful tenure, large private farms, plenty of wells', 'Farmer lives directly beside crops & livestock'],
        ['Linear', 'Long narrow strip along path/bank', 'Trunk road trade access or dry levee above swamp', 'Direct highway / river transport frontage'],
      ],
    },
    diagram: {
      title: 'Three Classic Rural Patterns & Burgess Urban Rings',
      ascii: 'NUCLEATED: [ooo]      DISPERSED:  o    o     LINEAR: ==o=o=o=o=o== (Road/Levee)\n           [ooo]                   o     o\n-------------------------------------------------------------------------\nURBAN RINGS: [CBD] --> [Factories/Old Housing] --> [Suburbs] --> [Commuter Belt]',
      description: 'Rural layouts mirror access to water, safety, and roads; city rings sort districts by land-rent bid capacity.',
    },
    workedExamples: [
      {
        problem: 'Distinguish carefully between the "Site" and the "Situation" of Lokoja (Kogi State).',
        steps: [
          'Site (Immediate Physical Ground): Raised dry river-terrace sitting right beside Mount Patti ridge—shielding houses above seasonal floodwaters while offering rocky hill defence and easy spring water.',
          'Situation (Broader Regional Position): Sits at the dramatic River Niger–Benue confluence along the central North–South highway linking Abuja/Kaduna with Benin, Enugu, and Lagos ports!',
        ],
        answer: 'Site = raised dry bank below Mt Patti; Situation = strategic Niger–Benue confluence crossroads',
      },
      {
        problem: 'Explain four concrete ways Urban Cities depend on Rural Villages—and four ways Villages depend on Cities.',
        steps: [
          'Cities need Villages for: (1) Daily food supply (yams, rice, fish, tomatoes, meat); (2) Agro-industrial raw inputs (cocoa, cotton, palm oil, timber); (3) Labour supply; (4) Recreation/rural water catchments.',
          'Villages need Cities for: (1) Manufactured tools, drugs, cement & clothing; (2) Specialist hospitals & universities; (3) Markets/banks to sell crops & earn credit; (4) Government administration & remittances.',
        ],
        answer: 'Mutual food/raw-material/labour inflows balanced against manufactured goods, clinics, banks, and cash remittances',
      },
    ],
    keyPoints: [
      'Site = local physical terrain; Situation = regional geographic connectivity.',
      'Rural settlements appear Nucleated (clustered), Dispersed (scattered), or Linear (along road/river).',
      'City CBD holds peak land prices, skyscrapers, and transport hubs.',
      'Wet-point sites cluster around oasis/springs; Dry-point sites rise above flood marshes.',
      'Rural and urban areas exist in continuous mutual economic interdependence.',
    ],
    topicSummary:
      'Settlement geography traces how water, defence, transport routes, and urban land rents organize human homes from isolated farmsteads up to bustling megacities.',
    practiceQuestions: [
      { question: 'What is the difference between a Dry-Point Site and a Wet-Point Site?', answer: 'Dry-point sites perch slightly above floodwater marshes; Wet-point sites cluster around scarce springs/wells in dry regions', explanation: 'Both optimize reliable access to livable water conditions.' },
      { question: 'Give two major advantages of a Nucleated Village over a Dispersed Settlement.', answer: 'Much cheaper to supply electricity/piped water/schools and stronger community security/mutual aid', explanation: 'Compact density spreads public infrastructure cost.' },
      { question: 'Why do Central Business Districts (CBDs) feature tall skyscrapers yet small night-time populations?', answer: 'Astronomical commercial land rents force vertical upward building while crowding drives homes outward to suburbs', explanation: 'Banks and offices outbid residential tenants.' },
      { question: 'Classify Abuja, Onitsha, Enugu, and Port Harcourt by their primary original urban functions.', answer: 'Abuja: Administrative capital; Onitsha: Commercial/Market hub; Enugu: Coal-mining & regional admin; Port Harcourt: Seaport & Oil hub', explanation: 'Many large towns evolve multi-functional roles over time.' },
      { question: 'Why do houses in Linear Delta fishing villages line the riverbanks tightly in single rows?', answer: 'Natural river levees provide the only elevated dry ground between back-swamps while canoes park right outside', explanation: 'Waterways serve simultaneously as highway and fishing ground.' },
      { question: 'Define a Conurbation with one West African example.', answer: 'Continuous urban zone formed when expanding neighbouring towns/cities physically merge (e.g., Lagos–Ikeja–Sango-Ota)', explanation: 'Boundaries vanish beneath unbroken suburbs and highways.' },
    ],
  },
  {
    id: 'sss-geography-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'Third Term',
    order: 24,
    title: 'Drainage Patterns and Watersheds',
    summary:
      'Integrated Watershed Management, Transboundary River Basin Commissions (Niger Basin Authority & LCBC), Hydrological Budgets, and Comprehensive WAEC Physical/Human Synthesis.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Rivers ignore state and national borders: rain falling on Guinean mountains flows through Mali and Niger before filling Kainji Dam, while Cameroonian water releases downstream shape Benue–Kogi flood alerts! Mastering Integrated Watershed Management alongside water-budget accounting and comprehensive WAEC field synthesis completes Senior Secondary Geography.',
    definitions: [
      { term: 'Drainage Basin Hydrological System', meaning: 'Open system converting Precipitation Inputs into Interception, Infiltration, Groundwater Storage, Evapotranspiration, and River Runoff Outputs.' },
      { term: 'Storm Hydrograph', meaning: 'Graph plotting rainfall burst intensity against river discharge over time, revealing Lag Time between Peak Rain and Peak Flood.' },
      { term: 'Lag Time', meaning: 'Time delay between peak rainfall intensity and peak river discharge—far shorter in paved concrete cities (flash floods!) than forested basins.' },
      { term: 'Integrated Watershed Management (IWM)', meaning: 'Coordinating upper-basin forest protection, dam spillway rules, floodplain zoning, and pollution control across an entire catchment.' },
      { term: 'Transboundary Basin Authorities', meaning: 'Multi-nation treaties governing shared rivers/lakes—such as Niger Basin Authority (NBA) and Lake Chad Basin Commission (LCBC).' },
    ],
    formulas: [
      { label: 'Catchment Water Balance Equation', expression: 'Precipitation (P) = Runoff (Q) + Evapotranspiration (E) + Δ Storage (S)', notes: 'Urban concrete raises Q sharply while cutting Storage (S)!' },
      { label: 'Flash-Flood vs Forested Hydrograph', expression: 'Urban Paved Basin = Short Lag Time + Steep Rising Limb + High Peak Discharge\nForested Porous Basin = Long Lag Time + Gentle Broad Curve + Low Flood Risk', notes: 'Wait: Reforesting upper watersheds lengthens Lag Time automatically!' },
    ],
    sections: [
      {
        heading: 'Reading Storm Hydrographs and Urban Flood Triggers',
        paragraphs: [
          'A Storm Hydrograph traces Base Flow (steady groundwater feeding rivers between storms) beneath Stormflow spikes. When urban developers pave absorbent farmland with asphalt parking lots, block concrete storm drains with sachet plastics, and clear upland forests, Lag Time collapses from hours into minutes—producing violent flash floods!',
          'Conversely, planting hillside forests, restoring wetlands/floodplain sponges, and widening detention basins slows rainwater infiltration, extending Lag Time and cushioning towns safely below.',
        ],
      },
      {
        heading: 'Transboundary Basin Diplomacy & WAEC Final Revision Synthesis',
        paragraphs: [
          'Because Nigeria lies downstream on BOTH the River Niger (entering from Niger/Mali/Guinea) and River Benue (entering from Cameroon’s Lagdo Dam!), regional treaties like the Niger Basin Authority (NBA) and Lake Chad Basin Commission (LCBC) coordinate shared dam schedules, early flood warnings, and Lake Chad recharge against >90% historical shrinkage!',
          'In WAEC Papers 1, 2 & 3, bridge Physical and Human Geography seamlessly: link Relief & Rock Types directly to Drainage Patterns, Climate belts (ITCZ) directly to Vegetation & Crop Zones, and Location economics directly to Settlements & GIS tools.',
        ],
      },
    ],
    typesList: [
      { name: 'Drainage Basin Inputs & Stores', description: 'Precipitation input vs Interception, Soil Moisture, Groundwater Aquifer, and Channel stores.', example: 'Basement granite holds less groundwater than thick sedimentary sandstones.' },
      { name: 'River Basin Authorities in Nigeria', description: 'Anambra-Imo, Sokoto-Rima, Hadejia-Jama’are, Benin-Owena, Upper/Lower Niger, Chad Basin.', example: 'Manage regional irrigation, boreholes, and erosion control.' },
      { name: 'Inter-Basin Regional Treaties', description: 'Niger Basin Authority (9 nations) and Lake Chad Basin Commission (Nigeria, Chad, Niger, Cameroon).', example: 'Coordinate early Lagdo Dam flood warnings and Chad water restoration.' },
    ],
    characteristics: [
      'A Drainage Basin is an OPEN hydrological system with external rainfall inputs and sea/evaporation outputs.',
      'High Drainage Density correlates with short Lag Times and flashy flood peaks.',
      'Lake Chad shrank dramatically since the 1960s from drought, Sahel warming, and heavy irrigation.',
      'Base Flow keeps perennial southern rivers flowing even during Harmattan dry months.',
    ],
    advantages: [
      'Storm hydrographs let engineers forecast exact flood crest hours ahead for coastal/valley evacuation.',
      'International Basin Commissions prevent upstream dam "water wars" among neighbouring nations.',
      'Restoring riparian wetlands acts as natural free flood sponges and fish nurseries.',
    ],
    disadvantages: [
      'Unannounced upstream dam releases overwhelm unprotected downstream communities.',
      'Cross-border water treaties fail slowly when member dues or telemetry data lag.',
      'Urban concrete expansion renders older colonial drainage culverts undersized.',
    ],
    table: {
      title: 'Urban Paved Basin vs Forested Rural Basin Hydrographs',
      headers: ['Hydrograph Feature', 'Urban Concrete Basin', 'Natural Forested Basin'],
      rows: [
        ['Infiltration into Soil', 'Very Low (impermeable roofs/tarmac)', 'High (roots & porous leaf litter)'],
        ['Lag Time (Rain Peak -> River Peak)', 'Very Short (Flashy)', 'Long (Delayed smoothly)'],
        ['Peak Flood Discharge', 'Very High & Sharp', 'Low & Gentle'],
        ['Dry-Season Base Flow', 'Low (little recharged groundwater)', 'Steady & Reliable'],
      ],
    },
    diagram: {
      title: 'Urban Flashy vs Forested Gentle Storm Hydrograph',
      ascii: 'Discharge\n  ^     /\\  <-- Urban Basin (High Peak, Short Lag Time)\n  |    /  \\     ___\n  |   /    \\___/   \\___  <-- Forested Basin (Low Broad Peak, Long Lag)\n  +-------------------------> Time after Rain Storm',
      description: 'Impermeable pavement spikes storm runoff rapidly, whereas tree canopies and soft soil absorb and release rain gradually.',
    },
    workedExamples: [
      {
        problem: 'In a catchment receiving 1,400 mm annual Precipitation (P), Evapotranspiration (E) totals 850 mm and Net Aquifer Storage change is 0 mm. Compute Annual River Runoff (Q) and percentage lost to E.',
        steps: [
          'Water Balance: P = Q + E + ΔS => 1,400 = Q + 850 + 0.',
          'Runoff Q = 1,400 − 850 = 550 mm.',
          'Percentage returned to air via Evapotranspiration = (850 ÷ 1,400) × 100 ≈ 60.7%.',
        ],
        answer: 'Annual Runoff = 550 mm; Evapotranspiration share ≈ 60.7%',
      },
      {
        problem: 'Why is early bilateral flood data-sharing with Cameroon (Lagdo Dam on Upper Benue) critical every September–October for Taraba, Benue, and Kogi States?',
        steps: [
          'The Benue gathers >50% of its flood volume across northern Cameroon before entering Nigeria near Yola.',
          'When Lagdo Dam fills past safety limits during heavy September rains, emergency spillway releases surge downstream inside days—combining with Nigerian Kainji/Shiroro peaks at Lokoja.',
          'Advance release alerts give Makurdi and Lokoja authorities days to evacuate floodplains and reinforce dykes—highlighting why Nigeria’s planned Dasin Hausa buffer dam matters.',
        ],
        answer: 'Cross-border flood surges converge at Lokoja; advance notice saves lives and crops downstream',
      },
    ],
    keyPoints: [
      'Drainage basins act as Open Hydrological Systems (P = Q + E + ΔS).',
      'Lag Time measures delay from Peak Rain to Peak River Discharge.',
      'Deforestation and urban paving shrink Lag Time and worsen flash floods.',
      'Niger Basin Authority (NBA) and Lake Chad Basin Commission (LCBC) coordinate shared water diplomacy.',
      'Integrating physical geology, climate, drainage, and human land use solves complex WAEC scenarios.',
    ],
    topicSummary:
      'Watershed hydrology, storm hydrographs, and transboundary river basin diplomacy unite physical landforms and human settlement safety into one sustainable basin system.',
    practiceQuestions: [
      { question: 'Define Lag Time on a Storm Hydrograph.', answer: 'Time interval between peak rainfall intensity and peak river discharge', explanation: 'Short lag times signal high flash-flood risk.' },
      { question: 'Why does urbanization dramatically increase peak river flooding?', answer: 'Concrete roads and roofs block infiltration while smooth storm drains rush runoff swiftly into streams', explanation: 'Reduces Lag Time and raises total storm discharge.' },
      { question: 'Compute Runoff (Q) when Annual Rainfall = 1,800 mm, Evapotranspiration = 1,050 mm, and ΔStorage = +50 mm.', answer: '700 mm', explanation: 'Q = 1,800 − 1,050 − 50 = 700 mm.' },
      { question: 'Name two international river/lake commissions Nigeria belongs to.', answer: 'Niger Basin Authority (NBA) and Lake Chad Basin Commission (LCBC)', explanation: 'Essential for shared irrigation, navigation, and flood control.' },
      { question: 'How do riparian wetlands help protect downstream towns during severe August rains?', answer: 'They act like natural sponges absorbing flood crests slowly and recharging groundwater aquifers', explanation: 'Draining swamps for housing removes natural flood buffers.' },
      { question: 'Give two ways Nigeria’s River Basin Development Authorities support national food security.', answer: 'Building dry-season irrigation canals and providing rural farm boreholes/drainage works', explanation: 'Allows multiple rice, tomato, and wheat crops per year.' },
    ],
  },
];
