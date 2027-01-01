import type { ExtraSubjectTopic } from '../../types';

export const TOURISM_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-tourism-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'Third Term',
    order: 17,
    title: 'Travel Agencies & Sustainable Tourism',
    summary: 'Connecting Agencies to Green Supply Chains, Carbon Footprint Reduction, Paperless E-Ticketing, Vet-Checked Ethical Operators, and UN Sustainable Development Goals.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Travel agencies sit at the decision desk where millions of holidays begin. When an agent suggests direct non-stop rail or local eco-lodges instead of careless waste-heavy tours, one booking office steers an entire destination toward clean water, living forests, and fair community pay.',
    definitions: [
      { term: 'Sustainable Tourism (UNWTO)', meaning: 'Tourism taking full account of current and future economic, social, and environmental impacts while addressing visitors, industry, environment, and host communities.' },
      { term: 'Green Travel Agency', meaning: 'Agency operating paperless e-itineraries, vetting eco-certified partners, promoting longer slower stays, and educating clients on responsible conduct.' },
      { term: 'Supply Chain Vetting', meaning: 'Auditing contracted bus fleets, lodges, and guides beforehand for fair wages, zero wildlife exploitation, and clean sewage disposal.' },
      { term: 'Slow Travel', meaning: 'Choosing fewer destinations over more nights—spending deeper time walking local markets cleanly instead of frantic 6-flight checklists.' },
      { term: 'Triple Bottom Line (3 Ps)', meaning: 'Measuring tourism success equally across People (social fairness), Planet (ecological stewardship), and Profit (long-term economic viability).' },
    ],
    formulas: [
      { label: 'Triple Bottom Line Balance', expression: 'True Sustainable Agency Value = People (Host Jobs) + Planet (Low Carbon/Waste) + Profit (Viable Business)', notes: 'Sacrificing any single P causes either bankruptcy or ruined habitats.' },
      { label: 'Travel Agency Green Shift', expression: 'Paper Vouchers + Polluting Coaches ─▶ Digital E-Passes + Vetted Eco-Lodges + Reusable Bottles', notes: 'E-tickets save tonnes of paper and instant WhatsApp PDF changes save courier fuel.' },
    ],
    sections: [
      {
        heading: 'How Retail Agents Shape Sustainable Choices',
        paragraphs: [
          'Travellers rarely inspect a resort’s wastewater pipe before flying; agencies act as trusted gatekeepers. Responsible Nigerian agencies verify whether safari drivers follow park speed limits (to avoid roadkill), refuse elephant rides or captive wildlife selfies, and prioritize locally owned ecolodges that buy farm produce directly.',
          'Simply encouraging guests to swap 3-day whirlwind flight hops for 7-day Slow Travel regional immersion cuts transport carbon per vacation day sharply while tripling community earnings.',
        ],
      },
      {
        heading: 'Pre-Trip Client Ethics Briefing',
        paragraphs: [
          'Before departure, ethical agencies attach a clear 1-page Visitor Code inside every e-ticket folder: carry reusable water flasks, ask respectfully before photographing elders or children, decline buying ivory/pangolin crafts, tip porters fairly in local currency, and stay strictly on marked forest trails.',
        ],
      },
    ],
    typesList: [
      { name: 'Environmental Sustainability', description: 'Minimizing emissions, plastic, water overuse, and deforestation.', example: 'Tour bus engines switched off while parked waiting outside monuments.' },
      { name: 'Socio-Cultural Sustainability', description: 'Respecting local dress codes, shrines, and genuine artistic dignity.', example: 'Briefing beach tourists to cover swimsuits gracefully before walking into towns.' },
      { name: 'Economic Sustainability', description: 'Long-term fair wages, year-round contracts, and local ownership.', example: 'Partnering directly with village women’s basket-weaving cooperatives.' },
    ],
    characteristics: [
      'Sustainable agencies avoid pushing illegal wildlife souvenirs or exploitative orphanage visits.',
      'Digital itineraries eliminate bulky printed brochures and envelopes.',
      'Slow Travel spreads visitor spending calmly across weekdays and small towns.',
      'Triple Bottom Line keeps conservation financially self-supporting rather than charity-dependent.',
    ],
    advantages: [
      'Attracts rapidly growing high-spending global eco-conscious travellers.',
      'Protects future destination beauty so agencies keep selling the park 30 years ahead.',
      'Cuts printing and office energy bills smoothly.',
    ],
    disadvantages: [
      'Vetted eco-certified suppliers can cost slightly more upfront than cut-corner operators.',
      'Strict environmental caps require saying "sold out" during peak festivals.',
      'Verifying distant lodge eco-claims takes real audit effort beyond reading websites.',
    ],
    table: {
      title: 'Conventional Agency vs Sustainable Travel Agency',
      headers: ['Practice', 'Conventional Model', 'Sustainable Model'],
      rows: [
        ['Itinerary Document', 'Thick printed wallets & paper vouchers', 'Paperless QR e-tickets & WhatsApp PDFs'],
        ['Supplier Selection', 'Cheapest rate regardless of waste/pay', 'Vetted fair-wage lodges & eco-parks'],
        ['Client Briefing', 'Flight times & baggage kg only', 'Includes local etiquette, dress & eco-rules'],
        ['Trip Pacing', 'Whirlwind 5-city rush in 4 days', 'Slow regional exploration supporting rural crafts'],
      ],
    },
    diagram: {
      title: 'Triple Bottom Line Sustainability Interlock',
      ascii:
        '          ( PEOPLE: Fair Host Jobs & Culture )\n' +
        '                 /                  \\\n' +
        '     [SUSTAINABLE TOURISM EXCELLENCE!]\n' +
        '       /                             \\\n' +
        '( PLANET: Wildlife & Low Waste ) ── ( PROFIT: Thriving Firms )',
      description: 'Long-term tourism survives only inside the central overlap where all three Ps thrive together.',
    },
    workedExamples: [
      {
        problem: 'A travel agent notices two lodges near a national park: Lodge A charges ₦45,000/night (dumps raw kitchen grease into the creek, hires zero locals), while Lodge B charges ₦52,000/night (solar-powered, composts waste, buys local farm fish, employs 80% village staff). How should a Sustainable Agency pitch Lodge B so budget clients still choose it?',
        steps: [
          '1. Highlight tangible guest comfort: silent solar AC/lights with zero diesel fumes or generator noise!',
          '2. Highlight authentic storytelling: freshly cooked village catfish and friendly local ranger staff.',
          '3. Frame the ₦7,000 difference clearly: ~₦7,000/night keeps the very river and forest alive that the tourist flew to see!',
        ],
        answer: 'Pitch silent solar comfort, fresher local dining, and direct conservation impact explaining the small ₦7,000/night gap.',
      },
      {
        problem: 'List three items that must appear on a Travel Agency’s 1-page Pre-Trip Eco-Etiquette Card for visiting Nigerian rural heritage towns.',
        steps: [
          '1. "Always ask politely before taking close-up portraits of villagers or shrines."',
          '2. "Carry your reusable flask and return all non-biodegradable wrappers to hotel bins."',
          '3. "Never buy wild animal skins, shells, or ivory crafts—support authentic wood/textile artisans."',
        ],
        answer: 'Photo consent etiquette, pack-out plastic discipline, and zero illegal wildlife purchases.',
      },
    ],
    keyPoints: [
      'Sustainable tourism balances People, Planet, and Profit (Triple Bottom Line).',
      'Travel agencies act as gatekeepers vetting eco-compliant transport and hotels.',
      'Paperless e-ticketing and Slow Travel lower waste and travel carbon per holiday day.',
      'Educating tourists beforehand prevents cultural misunderstandings and litter.',
      'Fair local sourcing stops host resentment and protects natural attractions permanently.',
    ],
    topicSummary:
      'Travel agencies advance Sustainable Tourism by replacing paper clutter with e-itineraries, vetting eco-conscious suppliers against the Triple Bottom Line (People, Planet, Profit), championing Slow Travel, and briefing guests on cultural and wildlife etiquette.',
    practiceQuestions: [
      { question: 'Name the three pillars of the Triple Bottom Line in sustainable tourism.', answer: 'People (social wellbeing), Planet (environmental care), and Profit (long-term economic viability).', explanation: 'Weakness in any one pillar breaks long-term sustainability.' },
      { question: 'How does "Slow Travel" help both tourists and rural destinations?', answer: 'Guests stay longer in fewer places, cutting stressful transport emissions while spending more across rural inns, markets, and guides.', explanation: 'Trades frantic rush for deeper connection.' },
      { question: 'Mention two practical ways a Nigerian travel agency operates more sustainably daily.', answer: 'Switch fully to paperless PDF/QR e-vouchers and screen partner hotels for solar energy, fair pay, and waste management.', explanation: 'Reduces landfill clutter and pushes higher supplier standards.' },
      { question: 'Why must sustainable agencies discourage guests from buying wild pangolin scales or parrot feathers as souvenirs?', answer: 'Purchasing wildlife body parts funds illegal poaching that wipes out the endangered species parks depend on.', explanation: 'Education curbs demand cleanly.' },
      { question: 'What is "Supply Chain Vetting"?', answer: 'Inspecting and verifying that partner hotels, coach drivers, and activity hosts meet safety, hygiene, fair wage, and eco-standards before booking clients.', explanation: 'Prevents greenwashing surprises.' },
      { question: 'Give one ethical photography rule agencies should brief tourists on.', answer: 'Always ask smiling verbal permission first—and respect sacred shrine "no-camera" signs.', explanation: 'Maintains warmth and trust with host residents.' },
    ],
  },
  {
    id: 'sss-tourism-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'Third Term',
    order: 18,
    title: 'Wildlife Conservation & National Parks',
    summary: 'Nigeria’s National Parks Network (NPS), Yankari vs Cross River vs Gashaka-Gumti vs Kainji Lake vs Okomu, Anti-Poaching Patrols, and Community Buffer Zones.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Nigeria preserves golden savannah herds, Cross River forest gorillas, rare white-throated monkeys, and West African manatees across a vital protected network. Balancing wildlife survival against human firewood, farming, and poaching pressures turns Conservation Rangers into frontline tourism heroes.',
    definitions: [
      { term: 'National Park Service (NPS)', meaning: 'Federal agency established to protect, manage, and sustainably develop Nigeria’s ecological National Parks for conservation, research, and ecotourism.' },
      { term: 'Endangered vs Endemic Species', meaning: 'ENDANGERED: species facing high extinction risk (e.g., Cross River gorilla, pangolin); ENDEMIC: species native ONLY to one specific restricted region.' },
      { term: 'Buffer Zone', meaning: 'Managed transition strip bordering a core park where host communities practice controlled agroforestry, beekeeping, and crafts without clearing deep virgin habitats.' },
      { term: 'Poaching', meaning: 'Illegal hunting, trapping, or harvesting of protected park animals or rare hardwood timber (rosewood) for bushmeat, ivory, or smuggling.' },
      { term: 'Human-Wildlife Conflict', meaning: 'Tension arising when wild elephants raid village cassava farms or leopards prey on goats along shrinking forest borders.' },
    ],
    formulas: [
      { label: 'Conservation Economics Formula', expression: 'Live Wildlife Viewing ($ Multi-Year Income) >> Dead Bushmeat Sale (1-Time Meal)', notes: 'A single living savannah elephant attracts thousands of safari ticket buyers over 40 years!' },
      { label: 'Nigeria Flagship Protected Parks', expression: 'Gashaka-Gumti (Largest) | Cross River (Gorillas/Rainforest) | Kainji Lake (Savannah/Lake) | Okomu (Edo) | Old Oyo | Kamuku | Chad Basin | Yankari (Bauchi State)', notes: 'Note: Yankari is uniquely managed by Bauchi State Government while NPS oversees federal National Parks.' },
    ],
    sections: [
      {
        heading: 'Major Parks & Key Nigerian Wildlife Habitats',
        paragraphs: [
          'Gashaka-Gumti National Park (Taraba/Adamawa, ~6,731 km²) is Nigeria’s vast wilderness giant spanning mountain grasslands up to Chappal Waddi. Cross River National Park (Oban and Okwangwo divisions) safeguards ancient rainforest sheltering critically endangered Cross River gorillas and drills. Kainji Lake National Park (Niger/Kwara) blends Borgu savannah lions/antelopes with Zugurma riverside ecosystems.',
          'Old Oyo National Park unites savannah wildlife with ancient Oyo-Ile empire ruins; Okomu (Edo State) shelters forest elephants and white-throated monkeys from its wooden treehouse canopy; and Kamuku (Kaduna) plus Chad Basin (Borno/Yobe) complete Nigeria’s diverse eco-grid.',
        ],
      },
      {
        heading: 'Stopping Poaching Through Rangers & Local Benefits',
        paragraphs: [
          'Fences alone fail when hungry neighbours resent locked forests. Successful conservation unites armed anti-poaching ranger patrols (using GPS SMART monitoring) with community incentives: training former hunters as expert bird/tracking eco-guides, sharing park gate revenue for village clinics and solar boreholes, and helping border farmers adopt solar chilli-fences that gently deter elephant crop raids.',
        ],
      },
    ],
    typesList: [
      { name: 'Rainforest Parks', description: 'Dense multi-canopy tropical forests rich in primates, hornbills, and medicinal flora.', example: 'Cross River National Park & Okomu National Park (Edo).' },
      { name: 'Savannah & Woodland Parks', description: 'Open grasslands & riverside galleries ideal for daytime 4x4 game viewing.', example: 'Kainji Lake, Old Oyo, Kamuku, and Yankari (Bauchi State Reserve).' },
      { name: 'Montane & Wetland Parks', description: 'Highland peaks or semi-arid migratory bird wetlands.', example: 'Gashaka-Gumti (Taraba) & Chad Basin / Hadejia-Nguru wetlands.' },
    ],
    characteristics: [
      'A strict no-hunting, no-logging legal status protects National Park core sanctuaries.',
      'Reformed poachers make world-class eco-guides because they already know animal trails deeply.',
      'Safaris enforce quiet engine speeds and safe distances so shy species stay visible.',
      'Rainforests hide wildlife behind leaves, demanding patient dawn guided walks rather than fast buses.',
    ],
    advantages: [
      'Saves iconic Nigerian primates, elephants, and birds from permanent extinction.',
      'Safeguards major river watersheds, rainfall cycles, and carbon storage.',
      'Generates sustainable guiding, lodge, and research tourism dollars.',
    ],
    disadvantages: [
      'Poaching gangs threaten brave park rangers’ lives without sufficient gear and salaries.',
      'Human-wildlife crop raids anger border farmers unless compensated or prevented quickly.',
      'Insecurity in remote forest belts lowers foreign researcher and ecotourist numbers.',
    ],
    table: {
      title: 'Selected Nigerian Protected Parks & Flagship Species',
      headers: ['Protected Area', 'State(s)', 'Ecosystem', 'Signature Feature / Wildlife'],
      rows: [
        ['Gashaka-Gumti NP', 'Taraba / Adamawa', 'Montane / Savannah', 'Largest park; Chappal Waddi peak & chimpanzees'],
        ['Cross River NP', 'Cross River', 'Tropical Rainforest', 'Critically endangered Cross River gorilla & drill'],
        ['Kainji Lake NP', 'Niger / Kwara', 'Guinea Savannah', 'Hippos, roan antelope, kob & Borgu trails'],
        ['Okomu NP', 'Edo', 'Lowland Rainforest', 'Treehouse canopy, forest elephants & white-throated monkey'],
        ['Old Oyo NP', 'Oyo / Kwara', 'Savannah + Ruins', 'Ancient Oyo-Ile city walls & savannah wildlife'],
      ],
    },
    diagram: {
      title: 'Concentric Park Protection & Buffer Model',
      ascii:
        '   +---------------------------------------------------+\n' +
        '   | OUTER SUPPORT ZONE: Villages, Farms, Village Clinics|\n' +
        '   |   +-------------------------------------------+   |\n' +
        '   |   | BUFFER ZONE: Beekeeping, Eco-Guides       |   |\n' +
        '   |   |   +-----------------------------------+   |   |\n' +
        '   |   |   | CORE SANCTUARY: Zero Hunting!     |   |   |\n' +
        '   |   |   +-----------------------------------+   |   |\n' +
        '   |   +-------------------------------------------+   |\n' +
        '   +---------------------------------------------------+',
      description: 'Buffer zones give villagers lawful livelihoods while shielding sensitive inner wildlife sanctuaries.',
    },
    workedExamples: [
      {
        problem: 'Elephants regularly trample maize crops in a village bordering a National Park, causing angry farmers to threaten poisoning waterholes. Suggest 2 non-lethal community-based interventions.',
        steps: [
          '1. Install chilli-grease rope fences & beehive boundary fences along village farm edges (elephants strongly avoid bees and hot pepper!).',
          '2. Share annual park gate ticket revenue with the village council to fund compensated farm losses, school desks, and ranger jobs for village youths.',
        ],
        answer: 'Beehive/chilli-rope elephant deterrents plus park gate revenue sharing and local youth ranger recruitment.',
      },
      {
        problem: 'Which Nigerian National Park uniquely blends wildlife conservation with historic Yoruba empire ruins?',
        steps: [
          '1. Located across Oyo/Kwara border, encompassing old city walls, pottery mounds, and Sooro Hill.',
          '2. Answer: Old Oyo National Park!',
        ],
        answer: 'Old Oyo National Park (Oyo/Kwara border).',
      },
    ],
    keyPoints: [
      'Nigeria’s National Park Service protects federal biodiversity hotspots like Gashaka-Gumti, Cross River, Kainji Lake, Okomu, and Old Oyo.',
      'Gashaka-Gumti is Nigeria’s largest park; Cross River shelters rare gorillas.',
      'Buffer zones prevent direct farm encroachment by creating lawful honey, craft, and guiding incomes.',
      'Converting former poachers into paid trackers slashes illegal hunting sustainably.',
      'Live wildlife viewing multiplies economic revenue over decades compared to one-time bushmeat sales.',
    ],
    topicSummary:
      'Nigeria’s National Parks protect irreplaceable savannah, forest, and highland species—thriving longest where armed ranger patrols combine with buffer-zone livelihoods, non-lethal crop deterrents, and fair revenue sharing with neighbouring villages.',
    practiceQuestions: [
      { question: 'Name the largest National Park in Nigeria and its two host states.', answer: 'Gashaka-Gumti National Park, straddling Taraba and Adamawa States.', explanation: 'Covers roughly 6,731 km² up to Chappal Waddi.' },
      { question: 'Which Nigerian park shelters the critically endangered Cross River gorilla?', answer: 'Cross River National Park (Okwangwo & Oban divisions).', explanation: 'Key global rainforest primate sanctuary.' },
      { question: 'Explain the purpose of a "Buffer Zone" around a wildlife park.', answer: 'A controlled border belt allowing sustainable community beekeeping, agroforestry, and eco-lodges so farming/logging does not invade core habitats.', explanation: 'Cushions park borders peacefully.' },
      { question: 'Give one smart, non-lethal method villages use to stop wild elephants from raiding farms.', answer: 'Hung beehive boundary fences or chilli-pepper oil ropes (elephants fear bees and pungent capsaicin).', explanation: 'Farms produce honey too for extra income!' },
      { question: 'Why does training ex-poachers as Eco-Guides help conservation?', answer: 'They already possess unmatched bushcraft, silent animal-tracking skills, and need lawful steady income to abandon hunting.', explanation: 'Turns former threats into guardians.' },
      { question: 'Name the Edo State National Park famous for its high treehouse lookout and white-throated monkeys.', answer: 'Okomu National Park.', explanation: 'Compact lowland rainforest near Benin City.' },
    ],
  },
  {
    id: 'sss-tourism-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'Third Term',
    order: 19,
    title: 'Nigerian Tourism Bodies (NTDC/NCMM)',
    summary: 'NTDA (formerly NTDC), NCMM (Museums & Monuments), NIHOTOUR (Training), NCAC (Arts & Culture), NCAA/FAAN, and Global UNWTO / IATA / ICAO.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Who protects ancient Ife bronze heads from illegal smugglers, trains Nigerian chefs and guides to 5-star standards, grades hotels, and promotes "Fascinating Nigeria" abroad? A coordinated family of Federal statutory agencies—alongside international aviation and tourism bodies—governs the entire industry.',
    definitions: [
      { term: 'NTDA (formerly NTDC)', meaning: 'Nigerian Tourism Development Authority — apex federal marketing, hotel-registration, and destination-promotion agency operating under the Tourism Ministry.' },
      { term: 'NCMM', meaning: 'National Commission for Museums and Monuments — federal body guarding Nigeria’s National Museums, archaeological sites, historic monuments, and anti-looting heritage laws.' },
      { term: 'NIHOTOUR', meaning: 'National Institute for Hospitality and Tourism — official federal training institute equipping chefs, tour guides, housekeepers, and hotel managers with certified skills.' },
      { term: 'NCAC', meaning: 'National Council for Arts and Culture — custodian organizing national festivals (NAFEST), cultural carnivals, craft fairs, and indigenous dance troupes.' },
      { term: 'UNWTO & WTTC', meaning: 'UNWTO: United Nations World Tourism Organization setting global policy/ethics; WTTC: World Travel & Tourism Council representing private global tourism CEOs.' },
    ],
    formulas: [
      { label: 'Core Nigerian Agency Division of Labour', expression: 'NTDA (Market & Grade Hospitality) + NCMM (Museums & Monuments) + NIHOTOUR (Training) + NCAC (Arts & Festivals) + NPS (Parks)', notes: 'Examiners love testing exact acronyms and matching each agency cleanly to its core function!' },
      { label: 'Aviation Regulators Pair', expression: 'NCAA (Nigerian Civil Aviation Authority = Safety Rules)   |   FAAN (Federal Airports Authority = Terminal Runways & Facilities)', notes: 'Global equivalents: ICAO (govt treaties/safety) and IATA (commercial airlines/ticket codes).' },
    ],
    sections: [
      {
        heading: 'How Domestic Agencies Work Together',
        paragraphs: [
          'The Nigerian Tourism Development Authority (upgraded from NTDC under recent tourism legislation) coordinates national destination marketing, hospitality licensing/grading registries, and state tourism board partnerships. Meanwhile, NCMM manages National Museums (Lagos Onikan, Jos, Benin, Ile-Ife, Kano Gidan Makama, War Museum Umuahia) and negotiates restitution of stolen Benin Bronzes from foreign museums.',
          'NIHOTOUR runs practical diploma campuses nationwide so hotels hire certified culinary and front-office staff, while NCAC champions cultural unity via the annual National Festival of Arts and Culture (NAFEST). State Tourism Boards (e.g., Lagos State Ministry of Tourism, Cross River Tourism Bureau) execute local licensing and festivals on the ground.',
        ],
      },
      {
        heading: 'Global Umbrella Bodies',
        paragraphs: [
          'Internationally, UNWTO (headquartered in Madrid) tracks arrival statistics and promotes sustainable SDG ethics; UNESCO designates World Heritage Sites (like Sukur and Osun-Osogbo); ICAO sets inter-governmental airspace treaties; and IATA manages standard 3-letter airport codes and airline billing settlements (BSP).',
        ],
      },
    ],
    typesList: [
      { name: 'Destination Marketing & Grading', description: 'NTDA (formerly NTDC) + State Tourism Boards.', example: 'Maintaining official hospitality directories and Tourism Satellite Accounts.' },
      { name: 'Heritage, Culture & Training', description: 'NCMM (museums/monuments), NCAC (arts festivals), NIHOTOUR (staff diplomas).', example: 'NCMM protecting Igbo-Ukwu artifacts and NIHOTOUR training pastry chefs.' },
      { name: 'Aviation & Global Policy', description: 'NCAA, FAAN, IATA, ICAO, UNWTO, UNESCO.', example: 'UNESCO monitoring preservation inside Osun-Osogbo Grove.' },
    ],
    characteristics: [
      'Each statutory agency handles a distinct legal pillar—avoiding overlap across safety, heritage, training, and promotion.',
      'NTDC officially transitioned to NTDA (Nigerian Tourism Development Authority) to sharpen commercial/regulatory drive.',
      'NCMM actively enforces Nigerian Antiquities laws blocking illegal artifact export.',
      'Private associations like FTAN (Federation of Tourism Associations of Nigeria) and NANTA voice industry feedback cleanly.',
    ],
    advantages: [
      'Specialized agencies raise chef hygiene, hotel safety grading, and tour-guide professionalism.',
      'NCMM legal backing protects irreplaceable national treasures and secures returning Benin art.',
      'UNWTO and UNESCO membership elevates Nigeria onto international travel maps.',
    ],
    disadvantages: [
      'Overlapping federal vs state hotel inspection fees sometimes frustrate hoteliers with double taxation.',
      'Limited public budgets constrain maintenance of remote regional museums.',
      'Weak enforcement against unregistered short-lets or pirate guides dilutes standards.',
    ],
    table: {
      title: 'Directory of Key Tourism Regulatory & Trade Bodies',
      headers: ['Acronym', 'Full Name', 'Primary Responsibility'],
      rows: [
        ['NTDA (NTDC)', 'Nigerian Tourism Development Authority', 'Promote Nigeria, register/grade hotels & advise policy'],
        ['NCMM', 'National Commission for Museums & Monuments', 'Manage museums, historic sites & recover looted art'],
        ['NIHOTOUR', 'National Institute for Hospitality & Tourism', 'Professional vocational training in hotels & travel'],
        ['NCAC', 'National Council for Arts and Culture', 'Run NAFEST festivals, crafts & performing heritage'],
        ['NPS', 'National Park Service', 'Conserve federal wildlife parks & anti-poaching'],
        ['UNWTO / UNESCO', 'UN Tourism / UN Educational Scientific Cultural Org.', 'Global tourism policy & World Heritage designations'],
      ],
    },
    diagram: {
      title: 'Nigeria’s Tourism Institutional Ecosystem',
      ascii:
        '                 [ FEDERAL MINISTRY OF TOURISM ]\n' +
        '       /            |              |              \\\n' +
        '    [NTDA]       [NCMM]        [NIHOTOUR]        [NCAC]\n' +
        '   Marketing    Museums &       Hospitality      NAFEST &\n' +
        '  & Grading     Monuments       Training         Arts/Crafts\n' +
        '       \\____________|______________|______________/\n' +
        '                    v\n' +
        '        [ PRIVATE TRADE: FTAN, NANTA, Hoteliers ]',
      description: 'Public agencies regulate, preserve, train, and market alongside private hospitality trade bodies.',
    },
    workedExamples: [
      {
        problem: 'Match each Nigerian scenario to the EXACT correct federal agency: (a) Inspecting and retrieving looted 16th-century brass plaques; (b) Training 40 unemployed youths as certified resort chefs and housekeepers; (c) Hosting the annual interstate NAFEST cultural craft tournament.',
        steps: [
          '(a) Looted antiquities & museums -> NCMM (National Commission for Museums and Monuments).',
          '(b) Certified chef & housekeeping training -> NIHOTOUR.',
          '(c) NAFEST interstate arts & culture festival -> NCAC (National Council for Arts and Culture).',
        ],
        answer: '(a) NCMM; (b) NIHOTOUR; (c) NCAC.',
      },
      {
        problem: 'Distinguish clearly between NCAA and FAAN in Nigerian air tourism.',
        steps: [
          '1. NCAA (Nigerian Civil Aviation Authority) acts as the strict Safety Regulator—auditing aircraft airworthiness, pilot licences, and passenger rights.',
          '2. FAAN (Federal Airports Authority of Nigeria) acts as the Airport Landlord—managing terminal buildings, security X-rays, parking, and runways across federal airports.',
        ],
        answer: 'NCAA regulates aviation safety/licences; FAAN operates federal airport terminals and runways.',
      },
    ],
    keyPoints: [
      'NTDA (formerly NTDC) leads national destination marketing and hospitality grading.',
      'NCMM safeguards Nigeria’s National Museums, archaeological sites, and heritage monuments.',
      'NIHOTOUR provides specialized hospitality, culinary, and tour-guiding vocational training.',
      'NCAC promotes national cultural festivals (NAFEST) and traditional Nigerian crafts.',
      'Private federations (FTAN, NANTA) collaborate with NCAA, FAAN, NPS, UNESCO, and UNWTO.',
    ],
    topicSummary:
      'Nigeria’s tourism governance divides neatly among NTDA (promotion & hotel standards), NCMM (museums & monuments), NIHOTOUR (skills training), NCAC (arts & NAFEST), NPS (wildlife parks), and aviation/UN partners like NCAA, FAAN, UNESCO, and UNWTO.',
    practiceQuestions: [
      { question: 'Write the full meanings of NTDA, NCMM, and NIHOTOUR.', answer: 'NTDA: Nigerian Tourism Development Authority; NCMM: National Commission for Museums and Monuments; NIHOTOUR: National Institute for Hospitality and Tourism.', explanation: 'Three cornerstone statutory tourism agencies in Nigeria.' },
      { question: 'Which Nigerian body is legally mandated to recover stolen historical artifacts and preserve National Museums?', answer: 'NCMM (National Commission for Museums and Monuments).', explanation: 'Manages sites including Lagos Onikan, Jos, Benin, and War Museum.' },
      { question: 'What festival is organized yearly across rotating Nigerian states by NCAC?', answer: 'NAFEST (National Festival of Arts and Culture).', explanation: 'Unites Nigerian states through dance, crafts, attire, and cuisine.' },
      { question: 'Differentiate between ICAO and IATA globally.', answer: 'ICAO is the United Nations intergovernmental treaty body setting civil aviation safety laws; IATA is the trade association of commercial airlines issuing ticket codes and BSP rules.', explanation: 'Both complement smooth international flights.' },
      { question: 'What does FTAN stand for in Nigeria’s private hospitality sector?', answer: 'Federation of Tourism Associations of Nigeria.', explanation: 'Umbrella private-sector voice uniting hotel, travel, and tour groups.' },
      { question: 'Explain one problem caused when federal and state agencies both demand separate hotel registration fees.', answer: 'Multiple taxation raises hotel operating costs, forcing higher room rates that make Nigeria less price-competitive.', explanation: 'Single harmonized portals solve this cleanly.' },
    ],
  },
  {
    id: 'sss-tourism-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'Third Term',
    order: 20,
    title: 'Sustainable & Community Tourism',
    summary: 'Community-Based Tourism (CBT), Homestays & Village Trails, Pro-Poor Tourism, Revenue-Sharing Trusts, Fair Local Governance, and Cultural Pride.',
    readMinutes: 15,
    notes: [],
    introduction:
      'What happens when a wealthy foreign firm builds a towering luxury resort on a coastal creek without hiring local elders or sharing beach access? Resentment grows overnight. In Community-Based Tourism (CBT), local villagers themselves own, host, guide, cook, and keep profits inside their schools, farms, and clinics!',
    definitions: [
      { term: 'Community-Based Tourism (CBT)', meaning: 'Tourism planned, owned, and directly managed by local community cooperatives where residents control visitor numbers and share net profits.' },
      { term: 'Pro-Poor Tourism', meaning: 'Tourism strategy intentionally removing barriers so low-income village youths, women weavers, and farmers capture tangible wages and market sales.' },
      { term: 'Homestay', meaning: 'Certified clean spare bedroom inside a welcoming host family’s house where travellers sleep safely, share local meals, and experience genuine daily culture.' },
      { term: 'Community Development Trust', meaning: 'Transparent village committee depositing a fixed share of park/waterfall entry tickets into local water boreholes, scholarships, and roads.' },
      { term: 'Fair Bargaining / Pricing Ethics', meaning: 'Paying skilled local weavers and guides honest posted tariffs rather than aggressively squeezing tiny profits off desperate rural artisans.' },
    ],
    formulas: [
      { label: 'CBT Ownership Chain', expression: 'Local Decision-Making + Village Land/Skill Control + Transparent Trust Bank Account = Authentic CBT', notes: 'Outside NGOs or hotels advise gently while villagers hold final leadership!' },
      { label: 'Community Retention Advantage', expression: 'Homestay + Local Market Meal + Youth Canoe Guide ─▶ ~90%+ Spending Stays Right Inside Village!', notes: 'Compare ~90% local retention against ~30% inside imported enclave resorts.' },
    ],
    sections: [
      {
        heading: 'How CBT Empowers Rural Villages',
        paragraphs: [
          'Take a quiet Nigerian fishing village beside a scenic lagoon or forest waterfall: through CBT, women’s cooperatives run clean homestays and pepper-soup kitchens; youths train as certified birdwatching and canoe guides; potters and adire dyers hold live paid demonstrations; and 25% of every trail ticket enters a publicly audited Village Development Trust.',
          'Suddenly, cutting down sacred forest mangroves looks foolish to every resident because living birds and cool canopy bring steady year-round school-fee money!',
        ],
      },
      {
        heading: 'Avoiding Common CBT Pitfalls',
        paragraphs: [
          'Honest community tourism never romanticizes poverty or lets one greedy chief pocket gate receipts secretly! Successful projects publish quarterly income on the town hall board, enforce hygiene standards inside homestay bathrooms, cap noisy weekend buses so elders sleep peacefully, and diversify income so villages also farm cleanly during rainy off-seasons.',
        ],
      },
    ],
    typesList: [
      { name: 'Village Homestay Networks', description: 'Families hosting cultural immersion students and backpackers cleanly.', example: 'Eco-visitors staying with trained cocoa-farming families in Ondo or Cross River.' },
      { name: 'Cooperative Craft & Food Centres', description: 'Shared roadside gallery where weavers, carvers, and cooks retain 100% retail sales.', example: 'Akwete weaving guild gallery or Bida brass-workers guild.' },
      { name: 'Village Cultural Trails', description: 'Guided walking loops blending sacred groves, spice farms, and drum circles.', example: 'Community guides charging fixed transparent per-hour trail rates.' },
    ],
    characteristics: [
      'Local citizens hold decision power—choosing where cameras are welcome and where shrines stay private.',
      'Transparent financial books stop community infighting over gate fees.',
      'Small-scale lodges built with local materials blend gently into village landscapes.',
      'Strong women and youth participation transforms social pride.',
    ],
    advantages: [
      'Maximizes Pro-Poor retention (~85–95% of tourist spend stays directly in rural pockets).',
      'Preserves fragile languages, folk songs, weaving looms, and village forests.',
      'Gives guests deeply warm human friendships far richer than sterile hotel corridors.',
    ],
    disadvantages: [
      'Lack of formal hospitality training causes uneven bathroom cleanliness or booking delays early on.',
      'Village leadership squabbles can freeze trust accounts unless transparent auditing runs regularly.',
      'Limited digital payment links hurt international pre-bookings without partner tour agencies.',
    ],
    table: {
      title: 'Top-Down Enclave Resort vs Community-Based Tourism (CBT)',
      headers: ['Dimension', 'Top-Down Enclave Model', 'Community-Based Tourism (CBT)'],
      rows: [
        ['Ownership & Profits', 'External corporations; profits exit region', 'Village cooperatives & local families retain profits'],
        ['Decision Control', 'Company head office dictates calendar', 'Village council sets guest caps & sacred norms'],
        ['Guest Experience', 'Standardized buffet & private beach walls', 'Home-cooked meals, craft workshops & real friendship'],
        ['Local Leakage Rate', 'High (~60–75% leaks out)', 'Very Low (~10–15% leaks out)'],
      ],
    },
    diagram: {
      title: 'Village CBT Revenue-Sharing Loop',
      ascii:
        ' [Tourists Pay ₦10,000 Trail + Homestay Fee]\n' +
        '       │\n' +
        '       ├── 70% Direct to Homestay Mom, Guide & Cook\n' +
        '       ├── 10% Trail Maintenance & Waste Bins\n' +
        '       └── 20% Audited Village Trust ─▶ School Roof / Borehole!',
      description: 'Visible public benefits make every villager proud and protective of arriving guests.',
    },
    workedExamples: [
      {
        problem: 'A village waterfall collects ₦600,000 in weekend trail tickets. Its CBT constitution allocates: 55% to paid youth guides/cleaners, 25% to the Village Borehole & School Trust, 10% to trail upkeep, and 10% to digital marketing. Calculate exact Naira amounts for each bucket.',
        steps: [
          'Guides & cleaners (55%): 0.55 × ₦600,000 = ₦330,000.',
          'Village Trust (25%): 0.25 × ₦600,000 = ₦150,000.',
          'Trail upkeep (10%): 0.10 × ₦600,000 = ₦60,000.',
          'Digital marketing (10%): 0.10 × ₦600,000 = ₦60,000.',
          'Check sum: 330k + 150k + 60k + 60k = ₦600,000!',
        ],
        answer: 'Guides: ₦330,000; Village Trust: ₦150,000; Upkeep: ₦60,000; Marketing: ₦60,000.',
      },
      {
        problem: 'Why should an external NGO train rural homestay hosts in mosquito-net fitting, crisp linen changing, and English/Pidgin price cards before inviting guests?',
        steps: [
          '1. Prevents uncomfortable hygiene/malaria complaints that ruin 5-star reviews.',
          '2. Posted clear pricing stops embarrassing haggling disputes at checkout.',
        ],
        answer: 'Ensures consistent basic hospitality safety and friction-free transparent pricing.',
      },
    ],
    keyPoints: [
      'Community-Based Tourism (CBT) puts village residents in charge of welcoming, guiding, and profit-sharing.',
      'Pro-Poor Tourism targets tangible income upgrades for rural youths, women cooks, and artisans.',
      'Homestays offer intimate, high-retention alternatives to foreign enclave resorts.',
      'Public audited Community Trusts turn park fees into visible clean boreholes and clinics.',
      'Keep farms and diverse trades active alongside CBT so off-season dips never starve households.',
    ],
    topicSummary:
      'Sustainable Community-Based Tourism keeps up to ~90% of visitor spending inside host villages through certified homestays, local craft trails, Pro-Poor partnerships, and transparently audited community development trusts.',
    practiceQuestions: [
      { question: 'What is Community-Based Tourism (CBT)?', answer: 'Tourism directly owned, managed, and governed by host community members so residents retain profits and safeguard cultural norms.', explanation: 'Shifts villagers from passive bystanders to active owners.' },
      { question: 'Explain one major benefit of certified Village Homestays for tourists.', answer: 'Authentic cultural immersion, warm family hospitality, and homemade regional meals rarely served in generic city hotels.', explanation: 'Creates deeply memorable friendships.' },
      { question: 'Define "Pro-Poor Tourism."', answer: 'Tourism strategies deliberately designed to unlock net economic wages, market sales, and training opportunities for low-income residents.', explanation: 'Focuses on equity alongside visitor volume.' },
      { question: 'How do transparent Village Development Trusts stop community disputes over attraction tickets?', answer: 'Every Naira collected is deposited into multi-signatory accounts and quarterly balances/projects (boreholes, scholarships) are posted publicly.', explanation: 'Accountability preserves community harmony.' },
      { question: 'State one risk when a whole village abandons farming completely for seasonal tourism.', answer: 'When rainy seasons or travel crises pause visitor arrivals, households face severe food and cash shortages.', explanation: 'Always maintain CBT as a partner to agriculture, not a total replacement.' },
      { question: 'Why is ethical fair pay important when bargaining at rural craft cooperatives?', answer: 'Aggressive haggling squeezes pennies from hours of hand-weaving labour, eroding artisan livelihoods and forcing crafts to die out.', explanation: 'Fair posted prices honour artisan skill.' },
    ],
  },
  {
    id: 'sss-tourism-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'Third Term',
    order: 21,
    title: 'Customer Complaint Handling',
    summary: 'Service Recovery Paradox, The LAST / LEARN Complaint Framework, Handling Delayed Flights, Dirty Rooms, & Billing Errors Gracefully, and Turning Critics into Fans.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Even the best 5-star Abuja hotel occasionally mixes up a room key, serves lukewarm soup, or faces a power-changeover glitch. What defines professionalism is NOT pretending mistakes never happen—it is resolving an angry guest’s problem so swiftly and warmly that they rave louder than guests who never had an issue!',
    definitions: [
      { term: 'Customer Complaint', meaning: 'Expression of dissatisfaction—verbal, written, or online—where service fell short of a tourist’s reasonable expectation.' },
      { term: 'Service Recovery Paradox', meaning: 'Remarkable phenomenon where a guest whose problem is fixed promptly, sincerely, and generously often rates loyalty HIGHER than a guest whose trip had zero glitches!' },
      { term: 'Active Listening', meaning: 'Giving an upset guest calm eye contact, nodding, letting them vent completely without interrupting, and confirming key facts softly.' },
      { term: 'Empathy vs Sympathy', meaning: 'EMPATHY says warmly "I completely understand how frustrating waiting two hours after a flight feels"; SYMPATHY merely pities passively without action.' },
      { term: 'Frontline Empowerment', meaning: 'Authorizing trained receptionists and waiters to issue instant small fixes (complimentary meal/room swap) without forcing guests to wait hours for a distant manager.' },
    ],
    formulas: [
      { label: 'The LEARN Recovery Model', expression: 'L (Listen Calmly) ─▶ E (Empathize Sincerely) ─▶ A (Apologize & Own) ─▶ R (Rectify / Resolve Fast) ─▶ N (Note & Follow Up)', notes: 'Notice Apologize NEVER blames the guest or gossips against kitchen colleagues!' },
      { label: 'Golden Recovery Speed Rule', expression: '20-Minute Fix at Front Desk = Happy 5★ Review   |   Ignored for 24 Hours = Viral 1★ Video Warning!', notes: 'Silence multiplies frustration exponentially.' },
    ],
    sections: [
      {
        heading: 'Walking Through LEARN Step-by-Step',
        paragraphs: [
          'When an exhausted guest marches up yelling that their hotel AC is broken at 11 p.m.: (1) LISTEN quietly without defending yourself or cutting them off; (2) EMPATHIZE honestly ("Travelling all day in heat only to meet a warm room is awful—I am truly sorry"); (3) APOLOGIZE warmly on behalf of the hotel (skip excuses like "NEPA took light"); (4) RECTIFY immediately (upgrade them to a cool inspected quiet suite or dispatch engineer in 5 minutes PLUS send cold complimentary fruit/water); (5) NOTE & FOLLOW UP the next morning to confirm they slept comfortably!',
        ],
      },
      {
        heading: 'Why Welcoming Complaints Saves Businesses',
        paragraphs: [
          'Research shows most unhappy tourists NEVER complain loudly at reception—they smile tightly, pack up, and silently never return (plus warn 10 friends online!). Therefore, polite feedback cards and proactive manager check-ins ("How was breakfast today?") catch quiet faults early while you still have time to win back the relationship.',
        ],
      },
    ],
    typesList: [
      { name: 'Mechanical / Product Failure', description: 'Faulty AC, lukewarm water heater, noisy generator, stale bread.', example: 'Immediate room move + instant maintenance work order.' },
      { name: 'Human Attitude / Service Delay', description: 'Rude security guard, forgotten airport pickup, 50-minute food wait.', example: 'Sincere management apology + waived meal charge + staff coaching.' },
      { name: 'Billing / Expectation Mismatch', description: 'Hidden resort fee added at check-out or "ocean view" overlooking a brick wall.', example: 'Transparent folio audit and waiving ambiguous unlisted charges.' },
    ],
    characteristics: [
      'Lowered calm voice and open posture de-escalate shouting naturally.',
      'Never blame the customer ("Wait, you didn’t click the box") OR throw coworkers under the bus ("That waiter is lazy").',
      'Small thoughtful recovery gestures (free breakfast/airport drop) cost far less than losing a lifelong guest.',
      'Logging every complaint inside a daily logbook stops repeating identical mistakes next week.',
    ],
    advantages: [
      'Triggers the Service Recovery Paradox—creating passionate repeat brand ambassadors.',
      'Reveals hidden maintenance or kitchen bottlenecks for permanent operational repair.',
      'Protects brand reputation from viral 1-star social media storms.',
    ],
    disadvantages: [
      'Absorbing verbal abuse emotionally exhausts frontline staff without supportive supervisors.',
      'Serial "professional complainers" occasionally fabricate faults solely chasing free suites unless facts are verified politely.',
      'Compensating without fixing root broken pipes repeats endless refund payouts.',
    ],
    table: {
      title: 'Poor Defensive Response vs LEARN Professional Response',
      headers: ['Step', 'Defensive Rookie Mistake', 'LEARN Professional Response'],
      rows: [
        ['Listen', 'Interrupts: "No sir, our chefs never make mistakes!"', 'Listens calmly, nods, takes brief respectful notes'],
        ['Empathize', 'Shrugs coldly or checks phone', '"I understand how disappointing a 50-min wait feels when hungry."'],
        ['Apologize', 'Blames power company or junior staff', '"I sincerely apologize for letting you wait tonight."'],
        ['Rectify', '"Come back tomorrow to see manager"', 'Swaps dish hot in 8 min + offers complimentary juice/waiver'],
        ['Notify/Follow Up', 'Forgets instantly', 'Logs in Duty Book + checks next morning if guest is happy'],
      ],
    },
    diagram: {
      title: 'The LEARN Service Recovery Cycle',
      ascii:
        ' [L] Listen Completely ──▶ [E] Empathize Warmly\n' +
        '                                   │\n' +
        ' [N] Note & Follow Up  ◀── [R] Rectify Fast ◀── [A] Apologize Sincerely',
      description: 'Five calm steps convert frustrated guests into loyal repeat ambassadors.',
    },
    workedExamples: [
      {
        problem: 'A tourist books a "Quiet Garden Double Room" online, checks in at 9 p.m., and immediately marches back angry because loud club music vibrates right outside her window from the hotel pool bar. Apply LEARN step-by-step.',
        steps: [
          'L (Listen): Let guest finish explaining without arguing about pool bar hours.',
          'E (Empathize): "I understand how hard it is to rest after an overnight flight when bass vibrates your bed."',
          'A (Apologize): "Please accept my sincere apology for assigning you above the bar tonight."',
          'R (Rectify): Immediately move her luggage up to a quiet top-floor rear executive room at no extra charge (upgrade!), send a warm herbal tea tray.',
          'N (Note & Follow Up): Mark room acoustic issue in Front Office log AND call/greet warmly at breakfast to confirm peaceful sleep.',
        ],
        answer: 'Full 5-step LEARN execution ending with free quiet room upgrade and next-morning follow-up.',
      },
      {
        problem: 'Why is an UNVOICED silent complaint ("smiling and checking out quietly") actually MORE dangerous to a tour company than a vocal complaint at the desk?',
        steps: [
          '1. Vocal guests give you a live chance right there to apologize, fix the issue, and keep their business!',
          '2. Silent walkers leave permanently, tell 10 friends/post 1-star TripAdvisor reviews, and never explain what broke.',
        ],
        answer: 'Silent dissatisfied guests churn permanently without giving you a chance to repair the error or spot the hidden flaw.',
      },
    ],
    keyPoints: [
      'LEARN stands for Listen, Empathize, Apologize, Rectify, and Note/Follow Up.',
      'The Service Recovery Paradox shows fast generous recovery builds deeper loyalty than zero mistakes.',
      'Never interrupt, argue, blame the guest, or pass blame onto absent colleagues.',
      'Empower frontline staff to grant instant modest recoveries without endless manager delays.',
      'Log every complaint systematically so engineering and kitchen teams cure root causes.',
    ],
    topicSummary:
      'Mastering customer complaint recovery through the LEARN framework turns unexpected tourism hiccups into lasting guest loyalty, protects online ratings, and supplies continuous operational improvement.',
    practiceQuestions: [
      { question: 'Write out all five steps of the LEARN complaint-handling framework.', answer: 'Listen, Empathize, Apologize, Rectify (Resolve), Note & Follow Up.', explanation: 'Standard frontline service recovery model.' },
      { question: 'Explain the "Service Recovery Paradox."', answer: 'When a fast, sincere, fair recovery after a service mistake leaves a customer MORE loyal than someone who experienced zero problems.', explanation: 'Shows the hospitality team genuinely cares.' },
      { question: 'Give one phrase an agent must AVOID saying to a complaining guest, and replace it cleanly.', answer: 'Avoid: "Calm down, it’s not our fault!" Replace with: "I sincerely apologize for the delay—let me fix this right now."', explanation: 'De-escalation removes defensiveness.' },
      { question: 'What is "Frontline Empowerment" in hotels?', answer: 'Granting receptionists and waiters clear authority to fix minor issues up to a set Naira value instantly without awaiting senior approval.', explanation: 'Speed multiplies guest delight.' },
      { question: 'Why should hotels welcome polite complaints rather than suppress them?', answer: 'Complaints pinpoint broken equipment or rude habits early before dozens of other guests depart silently and post negative online reviews.', explanation: 'Free diagnostic feedback!' },
      { question: 'What is the final "N" step in LEARN after the guest is smiling again?', answer: 'Note the defect in the incident log for root-cause fix AND follow up personally later to verify satisfaction.', explanation: 'Ensures lasting improvement.' },
    ],
  },
  {
    id: 'sss-tourism-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'Third Term',
    order: 22,
    title: 'Currency Exchange & Tourism Budgeting',
    summary: 'Bureau de Change (BDC) vs Bank FX, Buy vs Sell Exchange Rates, Converting Naira/USD/GBP/EUR/CFA, Traveller’s Cards, and Building Complete Tour Budgets.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Whether a Kenyan visitor exchanges US Dollars into Naira upon landing at Abuja Airport, or a Nigerian tour planner budgets a 5-day group excursion across Benin Republic using CFA Francs, careless exchange math or hidden fees quickly drain trip budgets. Accurate FX conversion and line-item budgeting protect profits and guests alike.',
    definitions: [
      { term: 'Foreign Exchange (FX / Forex)', meaning: 'Global conversion of one nation’s legal currency into another (e.g., Nigerian Naira ₦ / NGN into US Dollar $ / USD or West African CFA / XOF).' },
      { term: 'Bank Buy Rate vs Sell Rate', meaning: 'BUY RATE: price the bank/BDC pays when buying foreign cash from a tourist; SELL RATE: higher price the bank charges when selling foreign currency to an outbound traveller!' },
      { term: 'Spread', meaning: 'Difference between Sell Rate and Buy Rate—representing the FX dealer’s transaction profit margin.' },
      { term: 'Fixed vs Variable Tour Budget', meaning: 'FIXED: shared bus, driver allowance, tour leader fee unchanged by 5 vs 15 guests; VARIABLE: individual hotel beds, meals, park gate fees scaling per head.' },
      { term: 'Contingency Buffer (5–10%)', meaning: 'Reserved safety cushion added into tour budgets to cover unexpected fuel hikes, flat tyres, or sudden park fee adjustments without bankrupting the trip.' },
    ],
    formulas: [
      { label: 'FX Conversion Rule (Always Ask Who Holds Which Note!)', expression: 'Foreign Cash -> Naira: Multiply by BUY Rate   |   Naira -> Foreign Cash: Divide by SELL Rate', notes: 'Bank ALWAYS buys low and sells high! Watch that golden rule carefully in WAEC calculations!' },
      { label: 'Complete Tour Budget Equation', expression: 'Total Trip Cost = Shared Fixed Costs + (Variable Per-Guest Cost × Guests) + 10% Contingency', notes: 'Divide Total Trip Cost by minimum planned guests to verify Break-Even Price.' },
    ],
    sections: [
      {
        heading: 'Reading Exchange Rate Boards Accurately',
        paragraphs: [
          'Every licensed Bureau de Change (BDC) or commercial bank displays two columns: "WE BUY" (lower rate—when an inbound American tourist hands USD cash to receive Naira) and "WE SELL" (higher rate—when an outbound Nigerian family pays Naira to obtain USD/GBP/EUR).',
          'Modern travellers blend small local Naira cash (for village crafts, okada/tricycle hops, and tips) with contactless USD/Naira travel cards, POS terminals, and secure bank transfers to reduce pickpocket risk.',
        ],
      },
      {
        heading: 'Preparing Realistic Tourism Budgets',
        paragraphs: [
          'Clean tour budgets never guess "around ₦500k." Planners itemize Transport (fuel + tolls + bus hire + driver night allowance), Accommodation (guest rooms + complimentary driver/guide room!), Feeding (meals + bottled water), Activities (park/museum entry + boat/local guides), Admin/Insurance, and 5–10% Contingency—plus explicit mark-up before printing glossy brochures!',
        ],
      },
    ],
    typesList: [
      { name: 'Cash & Licensed BDC FX', description: 'Physical banknotes exchanged at CBN-licensed BDCs, airport booths, or banks.', example: 'Exchanging crisp clean USD notes (new print series) at airport desks.' },
      { name: 'Electronic Cards & Transfers', description: 'Visa/Mastercard debit/credit, travel prepaid FX cards, instant POS/QR pay.', example: 'Paying Lagos hotel check-out folio cleanly via contactless card.' },
      { name: 'Tour Costing Budgets', description: 'Itemized fixed + variable + contingency spreadsheets for quotes and group tours.', example: 'Calculating exact per-student levy for an SS2 Badagry excursion.' },
    ],
    characteristics: [
      'Clean undamaged foreign notes (no torn edges or ink stains) receive full rates at BDCs.',
      'Unlicensed street touts carry high counterfeit-note and robbery danger compared to banks/airport desks.',
      'Exchange rate volatility forces tour quotes carrying USD hotels to include clear validity windows (e.g., "Valid 7 days").',
      'Always budget complimentary beds/meals for the bus driver and lead guide!',
    ],
    advantages: [
      'Itemized budgets prevent mid-trip embarrassing money demands from guests.',
      'Prepaid travel cards lock exchange certainty and replace bulky street cash.',
      '5–10% contingency protects net tour operator margins against surprise fuel spikes.',
    ],
    disadvantages: [
      'Airport exchange kiosks often widen spreads steeply vs city-centre BDCs.',
      'Multiple hidden bank conversion fees (2–4%) surprise cardholders overseas.',
      'Sudden exchange rate jumps render printed multi-month flyers unprofitable overnight.',
    ],
    table: {
      title: 'Common Currencies & ISO Codes for Nigerian Tourism',
      headers: ['Country / Region', 'Currency Name', 'ISO Code', 'Symbol'],
      rows: [
        ['Nigeria', 'Nigerian Naira', 'NGN', '₦'],
        ['United States', 'US Dollar', 'USD', '$'],
        ['United Kingdom', 'Pound Sterling', 'GBP', '£'],
        ['Eurozone (19+ EU)', 'Euro', 'EUR', '€'],
        ['Benin / Togo / Senegal', 'West African CFA Franc', 'XOF', 'CFA'],
        ['Ghana', 'Ghanaian Cedi', 'GHS', 'GH₵'],
      ],
    },
    diagram: {
      title: 'Bank / BDC Buy vs Sell Logic',
      ascii:
        ' [Inbound Tourist] ──($100 USD)──> [BANK BUYS @ ₦1,500/$] ──> Receives ₦150,000\n' +
        '\n' +
        ' [Outbound Tourist] ──(Pays ₦156,000)──> [BANK SELLS @ ₦1,560/$] ──> Receives $100 USD\n' +
        '                              (Bank Spread Profit = ₦60 / $!)',
      description: 'The bank buys USD cheaper than it sells USD back—earn spread cleanly on the difference.',
    },
    workedExamples: [
      {
        problem: 'An airport FX board quotes USD/NGN: WE BUY = ₦1,500 / $1 | WE SELL = ₦1,550 / $1. (a) How much Naira does an inbound tourist receive when changing $400 USD? (b) How much Naira must an outbound Nigerian pay to buy $600 USD?',
        steps: [
          '(a) Inbound guest sells USD to bank -> Bank BUYS at ₦1,500/$: 400 × ₦1,500 = ₦600,000.',
          '(b) Outbound guest buys USD from bank -> Bank SELLS at ₦1,550/$: 600 × ₦1,550 = ₦930,000.',
        ],
        answer: '(a) Tourist receives ₦600,000; (b) Outbound traveller pays ₦930,000.',
      },
      {
        problem: 'Budget an SS2 1-day excursion for 30 students: Bus + Fuel ₦180,000; Lead Guide + Tip ₦30,000; Museum Entry ₦2,500/student; Lunch + Water ₦4,500/student. Add 10% contingency on total base cost. Compute exact total budget and minimum fee per student.',
        steps: [
          'Shared Fixed = ₦180,000 + ₦30,000 = ₦210,000.',
          'Total Variable = 30 × (₦2,500 + ₦4,500 = ₦7,000) = ₦210,000.',
          'Base Cost = ₦210,000 + ₦210,000 = ₦420,000.',
          'Add 10% Contingency = ₦420,000 × 1.10 = ₦462,000.',
          'Minimum break-even fee per student = ₦462,000 / 30 = ₦15,400.',
        ],
        answer: 'Total budget (incl. 10% contingency) = ₦462,000; Minimum fee = ₦15,400 per student.',
      },
    ],
    keyPoints: [
      'Banks/BDCs exchange foreign cash into Naira at the lower BUY rate and sell foreign cash at the higher SELL rate.',
      'The difference between Sell and Buy rates is the dealer’s Spread.',
      'Combine modest local cash with secure bank cards/POS for theft protection.',
      'Tour budgets combine Shared Fixed costs, Per-Guest Variable costs, guide/driver meals, and a 5–10% contingency.',
      'Master common ISO codes: NGN, USD, GBP, EUR, XOF (CFA), GHS.',
    ],
    topicSummary:
      'Sound financial tourism management applies Buy-vs-Sell currency mechanics accurately, uses safe cash-plus-card mixes across borders, and constructs full tour budgets covering fixed bus/guide costs, per-guest expenses, and contingency reserves.',
    practiceQuestions: [
      { question: 'Write the 3-letter ISO currency codes for Nigerian Naira, West African CFA Franc, and Ghana Cedi.', answer: 'NGN (Naira), XOF (West African CFA), GHS (Ghanaian Cedi).', explanation: 'Standard international banking and travel booking codes.' },
      { question: 'If a bank quotes GBP/NGN: Buy ₦1,900 / Sell ₦1,960, how much Naira does a UK tourist get for £250?', answer: '250 × ₦1,900 = ₦475,000 (bank uses its BUY rate when buying GBP from tourists).', explanation: 'Always pick the lower Buy rate when converting foreign currency into Naira.' },
      { question: 'How much Naira buys €300 if the bank quotes EUR/NGN: Buy ₦1,600 / Sell ₦1,650?', answer: '300 × ₦1,650 = ₦495,000 (bank SELLS Euro at the higher Sell rate).', explanation: 'Always apply the Sell rate when obtaining foreign cash from a bank.' },
      { question: 'Why should tour planners always include a 5–10% Contingency Reserve inside excursion budgets?', answer: 'To absorb unforeseen diesel price rises, tyre punctures, or sudden ticket fee adjustments without cancelling meals or losing money.', explanation: 'Cushions practical field risks.' },
      { question: 'Name one hidden cost rookie tour planners frequently forget when budgeting multi-day coach trips.', answer: 'Driver and Tour Guide accommodation + meal allowances (or highway tollgates/parking fees).', explanation: 'Crew must be lodged and fed cleanly too.' },
      { question: 'Why is exchanging money with unlicensed street touts risky for tourists?', answer: 'High exposure to counterfeit banknotes, rigged calculators, short-changing tricks, and street robbery.', explanation: 'Always direct tourists to banks or CBN-licensed BDC booths.' },
    ],
  },
  {
    id: 'sss-tourism-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'Third Term',
    order: 23,
    title: 'MICE Tourism (Meetings & Conferences)',
    summary: 'Unpacking M-I-C-E (Meetings, Incentives, Conventions, Exhibitions), High-Yield Spending Advantage, Convention Bureaus, Venue Setups (Theatre/U-Shape/Banquet), and AV Logistics.',
    readMinutes: 15,
    notes: [],
    introduction:
      'While beachgoers flock seasonally during December and skip rainy Tuesdays, corporate summits, medical conferences, international trade expos, and company incentive retreats pack 5-star Abuja and Lagos halls year-round! MICE Tourism delivers the highest daily per-visitor revenue in the entire hospitality world.',
    definitions: [
      { term: 'MICE', meaning: 'Meetings, Incentives, Conventions/Conferences, and Exhibitions/Events — organized corporate, academic, and professional group travel.' },
      { term: 'Incentive Travel', meaning: 'All-expenses-paid reward holidays gifted by companies to top-performing sales reps or distributors instead of ordinary cash bonuses.' },
      { term: 'Convention / Conference', meaning: 'Large multi-day gathering (often 500–5,000 delegates) featuring keynotes, breakout panels, gala dinners, and spouse city tours.' },
      { term: 'Exhibition / Trade Expo', meaning: 'Showcase floor filled with numbered exhibition booths where manufacturers demonstrate goods to buyers (e.g., Lagos International Trade Fair).' },
      { term: 'DMC (Destination Management Company)', meaning: 'Specialized local logistics firm organizing airport VIP lanes, gala stages, audio-visual tech, and off-site cultural dinners for incoming MICE groups.' },
    ],
    formulas: [
      { label: 'Why Cities Bid Fiercely for MICE', expression: 'MICE Delegate Spend ≈ 2× to 4× Ordinary Backpacker Spend + Weekday Off-Peak Occupancy!', notes: 'Conferences book 500 beds Monday–Thursday when leisure hotels sit half-empty!' },
      { label: 'Room Seating Styles', expression: 'Theatre (Max Rows) | Classroom (Writing Desks) | Banquet (Round Gala Tables) | Boardroom / U-Shape (Interactive Debate)', notes: 'Wrong seating layout ruins interactive group workshops!' },
    ],
    sections: [
      {
        heading: 'Comparing the Four MICE Pillars',
        paragraphs: [
          'MEETINGS range from 12-person executive board sessions to 80-person corporate trainings. INCENTIVES motivate top staff with unforgettable luxury safaris or beachfront retreats (creating bragging pride cash lacks!). CONVENTIONS assemble national or global associations—such as Nigerian Bar Association (NBA), ICAN, or Medical conferences rotating cities yearly.',
          'EXHIBITIONS monetize square-metre booth rentals alongside public/B2B ticket passes—turning halls like Landmark Centre Victoria Island or Transcorp Congress Hall Abuja into bustling commercial cities for 4 days.',
        ],
      },
      {
        heading: 'Venue Configuration & Bleisure Extension',
        paragraphs: [
          'A skilled Conference Coordinator matches hall setup cleanly to agenda format: Theatre seats maximum heads for opening keynotes; Classroom supplies tables for note-taking workshops; U-Shape lets delegates see each other’s faces during panel debates; Round Banquet tables drive social gala dinners. Adding optional pre/post-conference weekend tours converts 20% of busy delegates into Bleisure shoppers!',
        ],
      },
    ],
    typesList: [
      { name: 'Meetings & Board Retreats', description: 'Focused small-to-mid corporate decision and strategy workshops.', example: 'Bank annual strategy retreat at a calm resort outside Lagos.' },
      { name: 'Incentive Rewards', description: 'Luxury experiential travel rewarding exceptional dealer/employee targets.', example: 'Top 25 Nigerian telecom distributors hosted on a VIP Kigali or Obudu retreat.' },
      { name: 'Conventions & Trade Expos', description: 'Massive multi-hundred delegate summits + B2B exhibition booths.', example: 'NBA Annual Conference or Akwaaba African Travel Market.' },
    ],
    characteristics: [
      'Predictable multi-year booking lead times allow hotels to plan staffing months ahead.',
      'Smooth high-speed Wi-Fi, backup silent power, and crystal audio-visual projection are non-negotiable.',
      'Strong weekday Monday–Friday demand balances weekend leisure patterns.',
      'Every visiting executive often brings extra budget for airport souvenirs and local dining.',
    ],
    advantages: [
      'Dramatically raises hotel weekday occupancy and banquet catering profits.',
      'Stimulates ancillary sectors: stage builders, simultaneous translators, printers, photographers, fleet cars.',
      'Builds international business investment confidence when summits run smoothly.',
    ],
    disadvantages: [
      'Single power flicker or choppy microphone breaks international diplomatic embarrassment instantly.',
      'Requires expensive convention centres with multiple breakout rooms and wide parking.',
      'Sudden diplomatic travel warnings cancel thousands of hotel nights in one stroke.',
    ],
    table: {
      title: 'Conference Room Seating Setups Comparison',
      headers: ['Layout', 'Arrangement', 'Best Used For'],
      rows: [
        ['Theatre', 'Chairs only in rows facing stage', 'Maximum crowd capacity for keynote speeches'],
        ['Classroom', 'Rows of narrow desks & chairs facing stage', 'Exams, note-taking seminars, laptop workshops'],
        ['U-Shape', 'Tables shaped like letter U opening to screen', 'Interactive debates of 15–35 executives'],
        ['Banquet / Cabaret', 'Round 8–10 seat tables across hall', 'Awards gala dinners & small table networking'],
      ],
    },
    diagram: {
      title: 'Four Main Conference Seating Styles',
      ascii:
        '  THEATRE:     :::::   CLASSROOM: [==] [==]   U-SHAPE: |    |\n' +
        '               :::::              [==] [==]            |____|\n' +
        '              [STAGE]             [STAGE]             [SCREEN]',
      description: 'Choosing the exact setup optimizes capacity, note-taking comfort, and eye-to-eye interaction.',
    },
    workedExamples: [
      {
        problem: 'A national association books a 3-day convention in Abuja for 400 delegates. Each delegate averages ₦95,000/night hotel (3 nights) + ₦40,000/day registration meals/tours (3 days). Compute total direct delegate expenditure injected into Abuja.',
        steps: [
          'Hotel spend per delegate = 3 × ₦95,000 = ₦285,000.',
          'Meals/tours spend per delegate = 3 × ₦40,000 = ₦120,000.',
          'Total spend per delegate = ₦285,000 + ₦120,000 = ₦405,000.',
          'Total 400-delegate spend = 400 × ₦405,000 = ₦162,000,000 (₦162 million in 3 weekdays!).',
        ],
        answer: '₦162,000,000 total direct delegate injection.',
      },
      {
        problem: 'Match the right room seating style to each session: (a) Opening Governor keynote for 600 attendees; (b) 24 company directors debating policy face-to-face; (c) Practical financial-accounting laptop training for 80 clerks.',
        steps: [
          '(a) 600-person speech -> Theatre Setup (maximizes capacity cleanly).',
          '(b) 24-person interactive debate -> U-Shape or Boardroom Setup.',
          '(c) 80-person laptop writing workshop -> Classroom Setup (desks + power outlets).',
        ],
        answer: '(a) Theatre; (b) U-Shape/Boardroom; (c) Classroom.',
      },
    ],
    keyPoints: [
      'MICE stands for Meetings, Incentives, Conventions, and Exhibitions.',
      'MICE travellers generate 2–4× higher daily revenue than casual tourists and fill quiet weekday beds.',
      'DMCs handle smooth ground transfers, VIP airport protocols, and gala logistics.',
      'Theatre maximizes seating; Classroom aids note-taking; U-Shape spurs debate; Banquet suits galas.',
      'Optional pre/post tours turn busy MICE delegates into Bleisure leisure spenders.',
    ],
    topicSummary:
      'MICE Tourism (Meetings, Incentives, Conventions, Exhibitions) injects high-yield weekday revenue across hotels, aviation, AV suppliers, and DMCs—succeeding where world-class conference halls, reliable power/Wi-Fi, and tailored room setups meet welcoming Bleisure extensions.',
    practiceQuestions: [
      { question: 'Write the full meaning of the tourism acronym MICE.', answer: 'Meetings, Incentives, Conventions (Conferences), and Exhibitions (Events).', explanation: 'Core global business-events tourism sector.' },
      { question: 'Give two reasons hotels chase MICE conferences aggressively.', answer: 'Higher daily spend per delegate and high Monday–Thursday weekday bookings when leisure rooms would sit empty.', explanation: 'Stabilizes year-round hotel cashflow.' },
      { question: 'What is "Incentive Travel"?', answer: 'Luxury group holiday trips awarded by employers to top-performing sales teams or distributors as motivation.', explanation: 'Creates lasting loyalty memories cash bonuses rarely match.' },
      { question: 'Which room seating layout maximizes headcount in a fixed conference hall—Theatre or Classroom?', answer: 'Theatre layout (removes heavy writing tables so chairs pack tightly in rows).', explanation: 'Trade-off: less space for laptops or note pads.' },
      { question: 'What role does a DMC (Destination Management Company) play during an international summit?', answer: 'Local ground logistics specialist managing airport meet-and-greet, coaches, gala entertainment, and excursions.', explanation: 'Acts as the foreign organizer’s trusted boots on the ground.' },
      { question: 'Give one concrete Nigerian example of a major Convention or Exhibition.', answer: 'Nigerian Bar Association (NBA) Annual Conference or Lagos International Trade Fair / Akwaaba Travel Market.', explanation: 'Draws thousands of visitors into local hotels weekly.' },
    ],
  },
  {
    id: 'sss-tourism-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-tourism',
    term: 'Third Term',
    order: 24,
    title: 'Careers in Tourism & Hospitality',
    summary: 'Wide Career Tree (Lodging, Aviation, Guiding, Culinary, Events, Heritage), Soft Skills vs Technical Certificates (NIHOTOUR/IATA), Entrepreneurship Pathways, and Career Ethics.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Many students mistakenly think studying Tourism leads only to carrying hotel trays or standing at airport gates! In truth, it unlocks one of the planet’s broadest career ecosystems—spanning airline dispatchers, executive chefs, festival directors, UNESCO museum curators, eco-park rangers, digital travel tech founders, and luxury hotel general managers.',
    definitions: [
      { term: 'Front-of-House vs Back-of-House Careers', meaning: 'FRONT-OF-HOUSE: direct guest contact (Front Office, Flight Attendant, Tour Guide, Concierge); BACK-OF-HOUSE: vital behind-the-scenes crafts (Executive Chef, Revenue Analyst, Reservation Tech, Laundry Manager).' },
      { term: 'Soft Skills (Employability)', meaning: 'Interpersonal traits essential in service—warm emotional intelligence, active listening, clear diction, calm under pressure, cross-cultural respect, and honesty.' },
      { term: 'Tourism Entrepreneurship', meaning: 'Launching independent SMEs—boutique travel agencies, culinary food-walk startups, event catering firms, craft studios, or certified village homestays.' },
      { term: 'Concierge', meaning: 'Elite front-lobby hotel specialist famous for solving any lawful guest request—impossible restaurant reservations, private drivers, city secrets, and concert tickets.' },
      { term: 'Travel Tech / Digital Nomad Services', meaning: 'Modern online careers running booking apps, destination YouTube/vlog media, virtual tour design, and remote-work retreats.' },
    ],
    formulas: [
      { label: 'Hospitality Career Promotion Ladder', expression: 'Technical Skill + Warm Soft Attitude + Language Fluency + Honest Integrity = Fast Management Growth!', notes: 'Tourism promotes passionate frontline apprentices into Hotel General Managers faster than almost any sector!' },
      { label: 'Entrepreneurial Startup Equation', expression: 'Niche Gap (e.g., Vegan Food Walks / School Excursions) + Low Fixed Overhead + Viral Reviews = Profitable Tourism SME', notes: 'You do not need ₦500m hotel capital to start guiding city food walks or school tours!' },
    ],
    sections: [
      {
        heading: 'Six Major Career Branches After SSS Tourism',
        paragraphs: [
          '1. ACCOMMODATION: Front Office Supervisor, Revenue Manager, Executive Housekeeper, Hotel General Manager. 2. TRAVEL & AVIATION: IATA Ticketing Officer, Flight Attendant (Cabin Crew), Airport Protocol Officer, Tour Operator Product Designer. 3. CULINARY & EVENTS: Executive Chef, Banquet/MICE Event Planner, Sommelier/Mixologist.',
          '4. HERITAGE & NATURE: Park Ranger, Museum Curator (NCMM), Eco-Lodge Manager, Interpretive Guide. 5. MARKETING & TECH: Destination Brand Manager, OTA Product Analyst, Travel Blogger/Documentary Filmmaker. Training pathways span NIHOTOUR diplomas, university Hospitality/Tourism degrees, and IATA/Amadeus certifications.',
        ],
      },
      {
        heading: 'Ethics, Language Edge & Starting Small',
        paragraphs: [
          'Speaking clear English plus a Nigerian language AND basic French (ECOWAS neighbour countries) or Arabic immediately doubles tour-guiding job offers! Crucially, integrity guards hospitality careers: never overcharge foreign visitors secretly, return lost wallets/phones found in rooms immediately, protect guest privacy, and keep personal grooming spotless.',
        ],
      },
    ],
    typesList: [
      { name: 'Corporate & Aviation Careers', description: 'Cabin crew, GDS ticketing agent, hotel sales director, MICE planner.', example: 'Managing corporate flight logistics for international NGOs in Abuja.' },
      { name: 'Eco & Heritage Stewardship', description: 'Park ranger, wildlife photographer, NCMM museum educator, cultural curator.', example: 'Designing interactive school museum trails in Lagos or Benin.' },
      { name: 'Independent Tourism Startups', description: 'Niche tour operator, culinary catering brand, craft co-op marketer, excursion planner.', example: 'Starting a weekend "Lagos Street-Food & Art Walk" brand right after NYSC.' },
    ],
    characteristics: [
      'Meritocratic progression rewards hustle, calm charm, and detail focus even from entry-level roles.',
      'Bilingual skills (English + French/Hausa/Yoruba/Igbo) command instant premium wages.',
      'Service careers operate evenings, weekends, and holidays when customers relax.',
      'Unblemished honesty (returning lost guest jewelry or exact change) secures lifelong references.',
    ],
    advantages: [
      'Portable global skills—good chefs, hoteliers, and cabin crew work smoothly anywhere on Earth.',
      'Low startup barrier for guided walking tours, campus excursion companies, or event planning.',
      'Every workday brings fascinating international guests, diverse food, and dynamic teamwork.',
    ],
    disadvantages: [
      'Shift work covering nights, Sundays, and December holidays stresses family schedules early.',
      'Long hours standing on lobby floors or festival grounds demand high physical stamina.',
      'Entry-level hospitality wages require patience until climbing to supervisory tiers or entrepreneurship.',
    ],
    table: {
      title: 'Mapping Interests to Real Tourism Careers',
      headers: ['Student Strength', 'Matched Career Role', 'Recommended Certification / Next Step'],
      rows: [
        ['Loves History & Speaking', 'Heritage Tour Guide / Museum Curator', 'NIHOTOUR Guide Cert + History/Tourism Degree'],
        ['Organized & Math-Sharp', 'Hotel Revenue Manager / IATA Agent', 'IATA/GDS Amadeus Course + Business Admin'],
        ['Creative Cooking Passion', 'Executive Chef / Food Tour Entrepreneur', 'Culinary Diploma (NIHOTOUR) + HACCP Cert'],
        ['Loves Wildlife & Bush Trails', 'Park Ranger / Eco-Lodge Director', 'Wildlife Conservation / Ecotourism Training'],
      ],
    },
    diagram: {
      title: 'Hospitality & Tourism Career Climbing Tree',
      ascii:
        '       [Hotel GM / Tour Company Founder / Tourism Board Director]\n' +
        '                          ^\n' +
        '        [Front Office Mgr / Chef / Senior MICE Coordinator]\n' +
        '                          ^\n' +
        '   [Receptionist / GDS Agent / Junior Guide / Waitstaff Apprentice]',
      description: 'Almost every legendary hospitality leader mastered frontline guest empathy on step one.',
    },
    workedExamples: [
      {
        problem: 'A graduating SS3 Tourism student has strong communication skills, loves Nigerian history, speaks fluent English + Yoruba + intermediate French, and wants to launch a low-capital tourism business right inside Abeokuta or Lagos without owning buses yet. Design a realistic micro-enterprise.',
        steps: [
          '1. Niche Concept: Launch "Bilingual Heritage Walking & Craft Tours" targeting West African French-speaking ECOWAS business travellers staying weekend nights in Lagos/Abeokuta!',
          '2. Zero-Bus Model: Partner directly with existing ride-hailing or hotel concierges for point-to-point transport; charge per-guest curated walking & museum fees.',
          '3. Credentials: Obtain NANTA/local tourism guide ID + clean Instagram/Google Maps verified reviews.',
        ],
        answer: 'Low-capital Bilingual (English/French) Heritage Walking Tours partnering with city hotels and museum tickets.',
      },
      {
        problem: 'Explain why returning a guest’s forgotten gold watch found by Housekeeping protects not just morals, but the hotel’s commercial bottom line.',
        steps: [
          '1. Trust forms the bedrock of hospitality—guests hand keys to strangers expecting total room safety.',
          '2. Honest return sparks unforgettable grateful 5-star reviews and repeat corporate bookings forever; theft sparks police headlines ruining years of marketing.',
        ],
        answer: 'Preserves absolute guest safety trust, drives priceless word-of-mouth loyalty, and prevents brand-destroying headlines.',
      },
    ],
    keyPoints: [
      'Tourism spans Front-of-House (guiding, concierge, cabin crew) and Back-of-House (chefs, revenue, curation) paths.',
      'Soft skills (warmth, calm listening, cultural tact) weigh equally with technical GDS/HACCP certificates.',
      'Language fluency—especially English plus French/local tongues—unlocks elite West African guiding jobs.',
      'NIHOTOUR, IATA, and University Tourism degrees formalize career advancement.',
      'Low-capital entrepreneurship thrives in curated walking tours, school trips, food experiences, and travel media.',
    ],
    topicSummary:
      'Tourism offers boundless global and entrepreneurial careers across lodging, aviation, gastronomy, MICE events, and heritage stewardship—rewarding students who pair NIHOTOUR/IATA training and bilingual skills with unshakeable integrity and warm service.',
    practiceQuestions: [
      { question: 'Distinguish between a Front-of-House and a Back-of-House tourism job with one example each.', answer: 'Front-of-House interacts directly with guests (Hotel Receptionist or Tour Guide); Back-of-House operates behind scenes (Executive Chef or Reservation Analyst).', explanation: 'Both must collaborate seamlessly.' },
      { question: 'What is the role of a Hotel "Concierge"?', answer: 'A specialist lobby advisor assisting guests with local dining reservations, theatre/event tickets, private transport, and bespoke city requests.', explanation: 'Hallmark of 4- and 5-star hospitality.' },
      { question: 'Name two Nigerian/international certifications useful for entering hospitality and air ticketing.', answer: 'NIHOTOUR Diploma/Certificates (hospitality/guiding) and IATA / Amadeus GDS Certification (air ticketing).', explanation: 'Accelerate employability immediately.' },
      { question: 'Why does learning basic French give Nigerian tourism students a sharp career edge?', answer: 'Nigeria is surrounded entirely by French-speaking ECOWAS neighbours (Benin, Niger, Cameroon, Togo, Chad) with strong business and leisure links.', explanation: 'Bilingual guides earn premium corporate rates.' },
      { question: 'Give one low-capital Tourism Entrepreneurship idea needing zero owned buses or hotels.', answer: 'Guided neighborhood street-food tours, museum walking itineraries, or MICE event staffing coordination.', explanation: 'Sells curated local expertise rather than expensive hardware.' },
      { question: 'State one critical ethical rule when Housekeeping finds lost cash or electronics in a checked-out room.', answer: 'Report and log the item immediately with Lost-and-Found security so Reception contacts the guest for safe return.', explanation: 'Unbreakable integrity protects brand trust.' },
    ],
  },
];
