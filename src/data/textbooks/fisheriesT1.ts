import type { ExtraSubjectTopic } from '../../types';

export const FISHERIES_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-fisheries-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'First Term',
    order: 1,
    title: 'Fish Pond Construction & Types',
    summary: 'Engineering Profitable Fish Farms: Site Surveying, Dike Compaction, Inlet/Outlet Monks, Spillways & Comparing Earthen, Concrete, Fibreglass & Tarpaulin Ponds.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every thriving catfish or tilapia farm begins with **sound Pond Engineering**! Digging a hole haphazardly on sandy soil turns into an empty dry crater overnight, while skipping proper **outlets and spillways** lets heavy July storms wash your entire ₦3,000,000 harvest straight into the village bush! Let us master **Fish Pond Construction** and match the ideal pond type to Nigerian terrain and capital.',
    definitions: [
      { term: 'Aquaculture Pond', meaning: 'Watertight natural or man-made holding basin engineered specifically to rear fish under controlled water levels, feeding, and easy total drainage.' },
      { term: 'Pond Dike (Embankment / Bund)', meaning: 'Compacted trapezoidal clay-earth wall surrounding an earthen pond strong enough to hold tons of outward water pressure without sliding or leaking.' },
      { term: 'Monk / Standpipe Outlet', meaning: 'Drainage structure built at the deepest pond corner enabling exact water-depth control, bottom stagnant flushing, and total harvesting drain-down.' },
      { term: 'Emergency Spillway (Overflow)', meaning: 'Screened safety channel cut slightly above normal water level allowing excess storm floodwater to escape safely WITHOUT washing out fish or overflowing dikes.' },
      { term: 'Freeboard', meaning: 'Vertical safety height (**30–50 cm**) kept between normal water surface and top crest of the dike wall to stop waves and jumping fish escaping.' },
    ],
    formulas: [
      { label: 'Pond Water Volume & Earthen Slope Rule', expression: 'Volume (m³) = Length × Width × Avg Depth  (1 m³ = 1,000 Litres!);   Clay Dike Side Slope = 2:1 (Wet) / 1.5:1 (Dry)', notes: 'Always keep pond floor gently sloped (`1%–2%` drop toward the outlet monk) so draining leaves ZERO trapped puddles!' },
      { label: 'Basic Stocking Capacity Rule (Litres/Fish)', expression: 'Grow-out Clarias Volume Guide  ≈  10 – 15 Litres per 1 kg Table Fish (Stagnant/Static)  or  1 – 3 Litres (Flow-Through)!', notes: 'Flow-through systems carry far more fish per cubic metre than static earthen ponds.' },
    ],
    sections: [
      {
        heading: 'Core Anatomy & Step-by-Step Construction of a Leak-Free Pond',
        paragraphs: [
          'Every professional pond contains six essential engineering features: **(1) Impervious Floor** (clay core or sealed concrete), **(2) Sloped Bottom** falling toward the harvest sump, **(3) Trapezoidal Dikes** wider at base than crest (like a strong pyramid slice!), **(4) Screened Water Inlet** stopping wild predatory crabs or snakeheads from sneaking in, **(5) Bottom Outlet / Standpipe** flushing toxic ammonia sludge out from the floor, and **(6) Wire-Mesh Spillway** saving stock during monsoon storms.',
          'During construction of **Concrete Block Ponds**, build strictly atop reinforced concrete slabs (**≥15 cm thick** with iron BRC mesh), fill hollow sandcrete blocks completely solid with wet concrete mortar, plaster interior walls smoothly with **waterproof cement mortar**, and allow **7–14 days wet curing + flush washing** before stocking so toxic alkaline lime from fresh cement never kills tender fingerlings!',
        ],
      },
      {
        heading: 'Choosing Among Earthen, Concrete, Tarpaulin & Recirculating Tanks',
        paragraphs: [
          'Match pond choice carefully to soil clay content, land size, and budget! **Earthen Ponds** thrive on swampy river-valley clay soils (`≥30% clay`), giving fish cheap natural plankton snacks and cool stable temperatures—yet risk crab holes, flood washouts, and awkward seining. **Concrete Ponds** suit dry sandy urban yards seamlessly with clean rapid harvesting, though upfront blockwork costs more.',
          'Meanwhile, **Collapsible Tarpaulin / Canvas Ponds** win huge popularity across Nigerian backyards because tenants can install a **1,000-fish tank** in 2 hours and dismantle/pack it cleanly if moving house—provided sharp gravel under the liner is cushioned smoothly with river sand!',
        ],
      },
    ],
    typesList: [
      { name: 'Earthen (Dug/Embankment) Pond', description: 'Natural clay-soil pond utilizing subsoil dikes and natural plankton productivity.', example: 'Best for large rural commercial farms in Ogun, Benue, or Delta river plains.' },
      { name: 'Concrete Block / Reinforced Tank', description: 'Above- or in-ground plastered masonry tanks fed by borehole/well water.', example: 'Ideal for urban commercial catfish hatcheries and intensive flow-through grow-out.' },
      { name: 'Tarpaulin / UV-HDPE & Fibreglass Tanks', description: 'Portable framed reinforced polymer or rigid fibreglass vats setup inside compounds.', example: 'Tenant-friendly backyard 500–2,000 catfish setups in Lagos, Abuja, and Port Harcourt.' },
    ],
    characteristics: [
      'Bottom floor must slope smoothly (`1–2%`) toward a deeper **Harvest Sump** around the drain pipe.',
      'Inlet pipes ALWAYS sit high above maximum water surface with fine mosquito/plastic mesh screens.',
      'Fresh concrete walls MUST be cured, soaked with banana stems or alum, and flushed until pH drops to **6.5–8.0**.',
      'Include a **30–50 cm Freeboard** gap above water level to halt leaping African catfish (*Clarias*).',
    ],
    advantages: [
      'Earthen ponds supply rich natural plankton/worms cutting commercial feed bills noticeably.',
      'Concrete and tarpaulin tanks prevent mud seepage, burrowing crabs, and flood-season washouts.',
      'Proper bottom-drain standpipes make total harvesting clean, fast, and stress-free.',
    ],
    disadvantages: [
      'Earthen ponds leak catastrophically if dug accidentally into hidden sand seams.',
      'Concrete block tanks crack easily on weak waterlogged soils without expensive iron-reinforced slabs.',
      'Cheap un-UV-stabilized tarpaulin cracks quickly after 18–24 months under fierce tropical sun.',
    ],
    table: {
      title: 'Structural Comparison of Major Fish Pond Systems in Nigeria',
      headers: ['Pond Type', 'Upfront Cost', 'Natural Food', 'Harvesting Ease', 'Main Risk'],
      rows: [
        ['Earthen Pond', 'Low–Moderate (excavator)', 'HIGH (rich plankton)', 'Hard (mud seining)', 'Seepage, flood, predators'],
        ['Concrete Block Pond', 'High (cement, iron, sand)', 'Low (needs full feed)', 'Very Easy (turn valve)', 'Wall cracks & toxic fresh pH'],
        ['Tarpaulin / HDPE Vat', 'Low–Moderate & Portable', 'None (100% pellets)', 'Very Easy', 'UV tearing or sharp stone punctures'],
        ['RAS / Fibreglass Tank', 'Very High (filters + pumps)', 'None', 'Instant', 'Power failure crashes oxygen fast!'],
      ],
    },
    diagram: {
      title: 'Cross-Section of Well-Engineered Fish Pond (Inlet → Slope → Standpipe → Spillway)',
      ascii:
        '  [Screened Inlet]─┐        ←30-50cm Freeboard→        [Screened Spillway]\n' +
        '  ~ ~ ~ ~ ~ ~ ~ ~ ~▼~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ─► Overflow\n' +
        '  │  Sloped Clay / Concrete Floor (1%–2% Slope)     │  Swivel Standpipe  │\n' +
        '  └─────────────────────────────────────────────────┴──┐   Drain Valve   └──►\n' +
        '                                                    [Sump]',
      description: 'Side profile highlighting elevated screened inlet, gentle bottom drainage slope, swivel standpipe outlet, and storm spillway.',
    },
    workedExamples: [
      {
        problem: 'A farmer builds a rectangular concrete pond measuring **8 m × 5 m** filled to **1.2 m** water depth (plus 0.3 m freeboard). Calculate (a) total wall height needed, (b) water volume in **Litres**, and (c) static table-size capacity at **12 Litres per 1 kg catfish**.',
        steps: [
          '(a) Total physical wall height = `1.2 m water + 0.3 m freeboard` = **1.5 m**.',
          '(b) Water volume = `8 m × 5 m × 1.2 m` = **48 m³** = `48 × 1,000` = **48,000 Litres**.',
          '(c) Safe static capacity = `48,000 ÷ 12` = **4,000 fish** (or ~3,200–4,000 fish conservatively with routine water exchange!).',
        ],
        answer: 'Total Wall Height = **1.5 m**; Water Volume = **48,000 Litres**; Static Capacity ≈ **4,000 fish**.',
      },
      {
        problem: 'Why do 400 brand-new catfish fingerlings die within 3 hours after being poured straight into a freshly plastered 3-day-old concrete pond?',
        steps: [
          'Fresh Portland cement leaches strong **calcium hydroxide (alkaline lime)**, shooting water pH skyward above **pH 10–12**!',
          'High pH burns tender fish gills fatally within minutes.',
          'Cure fresh concrete by filling/soaking **7–14 days** (often with crushed pawpaw/banana leaves or vinegar neutralization), scrubbing, flushing clean, and checking pH (`6.5–8.5`) before stocking!',
        ],
        answer: 'Leached **toxic cement alkalinity (pH > 10)** burns gills; always cure, flush, and test pH (`6.5–8.5`) for 7–14 days first!',
      },
    ],
    keyPoints: [
      'Every pond needs an impervious base, sloped floor, screened inlet, bottom outlet monk/standpipe, freeboard, and storm spillway.',
      'Calculate pond volume as `L × W × Avg Depth × 1,000` Litres.',
      'Cure and flush new concrete ponds thoroughly for 7–14 days to strip lethal alkaline cement lime.',
      'Keep dike slopes slanted (`2:1` wet side) with clay core compaction so earthen banks never collapse.',
      'Choose earthen ponds for cheap natural plankton on clay land; concrete or tarpaulin for neat urban/tenant yards.',
    ],
    topicSummary:
      'Sound pond construction—matching soil clay or tank durability with proper inlets, bottom slopes, freeboards, and cure times—builds the safe foundation for profitable aquaculture.',
    practiceQuestions: [
      { question: 'State the exact function of a pond Spillway.', answer: 'To discharge sudden heavy rainwater overflow safely without flooding over dike crests or washing away fish.', explanation: 'Always cover spillways with sturdy screen mesh!' },
      { question: 'Calculate water volume in Litres of a circular tarpaulin pond (r = 2 m, depth = 1 m; π ≈ 3.14).', answer: '12,560 Litres.', explanation: 'V = πr²h = 3.14 × 4 × 1 = 12.56 m³ = 12,560 L.' },
      { question: 'Why is Freeboard (30–50 cm) mandatory above water level in African catfish tanks?', answer: 'To prevent energetic jumping catfish from leaping out at night and prevent wave washout over walls.', explanation: 'Catfish jump remarkably high during storms!' },
      { question: 'Give ONE advantage and ONE disadvantage of Earthen Ponds vs Concrete Tanks.', answer: 'Advantage: Rich natural plankton cuts feed cost; Disadvantage: Prone to mud seepage, crab tunnels, and flood washouts.', explanation: 'Concrete solves leaks cleanly at higher upfront cost.' },
      { question: 'Why should pond inlets always sit above water surface with fine screens?', answer: 'To splash helpful dissolved oxygen into falling water AND block wild fish, frogs, or crabs from entering.', explanation: 'Wild predators devour expensive stocked fingerlings fast!' },
      { question: 'What simple pre-stocking test confirms a new concrete pond is safe for fingerlings?', answer: 'Test water pH (`6.5–8.5`) and place 5 "test fingerlings" inside for 24 hours to verify calm survival before stocking the full batch!', explanation: 'Cheap canary check saves thousands of fingerlings.' },
    ],
  },
  {
    id: 'sss-fisheries-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'First Term',
    order: 2,
    title: 'Importance of Fisheries in Nigeria',
    summary: 'Economic, Nutritional & Ecological Role of Capture & Aquaculture Fisheries: Animal Protein Security, Omega-3 Health, Jobs, Foreign Exchange & Bridging Nigeria’s Fish Deficit.',
    readMinutes: 14,
    notes: [],
    introduction:
      'Nigeria loves fish—from smoky Abuja *point-and-kill* catfish pepper soup to crispy fried *titus* (mackerel) and coastal crayfish! Yet despite huge rivers, lagoons, and 853 km of Atlantic coastline, Nigeria still imports hundreds of thousands of tonnes of frozen fish yearly. Understanding **Fisheries’ Nutritional, Economic, and Job Power** shows why scaling local fish farming matters so deeply!',
    definitions: [
      { term: 'Fisheries', meaning: 'Complete science and industry covering wild fish **capture** (ocean, rivers, lakes), controlled farming (**aquaculture**), processing, marketing, and conservation.' },
      { term: 'Aquaculture', meaning: 'Deliberate controlled breeding, feeding, and harvesting of aquatic animals/plants (catfish, tilapia, shrimps) inside ponds, cages, or tanks.' },
      { term: 'Capture Fisheries', meaning: 'Harvesting wild natural fish populations directly from oceans, rivers, creeks, and reservoirs using boats, hooks, traps, and nets.' },
      { term: 'Omega-3 Fatty Acids (EPA / DHA)', meaning: 'Heart- and brain-protecting polyunsaturated oils abundant in oily fishes, strengthening child brain growth and cutting heart-attack risk!' },
      { term: 'National Fish Demand-Supply Deficit', meaning: 'Annual gap between Nigeria’s total population fish demand (~3.6 million tonnes) and domestic output (~1.2 million tonnes), currently bridged by costly frozen imports.' },
    ],
    formulas: [
      { label: 'Domestic Self-Sufficiency Ratio (%)', expression: 'Self-Sufficiency %  =  (Local Capture + Aquaculture Tonnage ÷ Total National Fish Demand)  ×  100%', notes: 'Expanding local fish farms keeps billions of Naira inside Nigerian rural & urban communities instead of funding foreign trawlers!' },
      { label: 'Fish Protein Feed Conversion Superiority', expression: 'Catfish Feed Conversion Ratio (FCR)  ≈  1.0 – 1.3 kg Feed / 1 kg Gain   (vs Beef Cattle ≈ 6–8 kg Feed / 1 kg Gain!)', notes: 'Because buoyancy supports their weight in water, fish turn feed into clean meat **4–6× more efficiently** than cattle!' },
    ],
    sections: [
      {
        heading: 'Nutritional Powerhouse & Zero-Cholesterol Animal Protein',
        paragraphs: [
          'Fish supplies over **40% of Nigeria’s animal protein intake**, offering soft, easily digested muscle fibres packed with **all essential amino acids**, **Vitamins A, D, and B12**, bone-building **calcium & phosphorus** (especially small whole dried fish eaten with bones!), and crucial **iodine** preventing goitre. Better still, unlike fatty red meats loaded with saturated fat, fish supplies heart-friendly **Omega-3 fatty acids** safe for toddlers, pregnant mothers, and elders alike!',
        ],
      },
      {
        heading: 'Jobs, Rural Industrialization & Import Substitution Across Nigeria',
        paragraphs: [
          'One fishpond sparks an entire economic chain: **hatchery breeders**, **floating feed millers** (buying local maize, soyabean, and groundnut cake!), **pond plumbers**, **firewood/kiln smokers**, **ice-block sellers**, **pepper-soup joint chefs**, and **leather/fish-meal processors**! Coastal shrimps/prawns earn valuable **export foreign exchange**, while thriving local aquaculture saves Nigeria hundreds of millions of USD annually currently spent importing frozen mackerel and herring (*panla* / *shawa*).',
        ],
      },
    ],
    typesList: [
      { name: 'Nutritional & Public Health Value', description: 'Combats protein-energy malnutrition (kwashiorkor), iodine deficiency, and cardiovascular illness affordably.', example: 'Adding ground dried crayfish into infant *pap (akamu)* boosts cheap protein sharply!' },
      { name: 'Employment & Rural Livelihood Engine', description: 'Creates full- and part-time income across fishing, gear-mending, smoking, transport, and feed milling.', example: 'Women fish-smokers along Epe, Makoko, Argungu, and Bonny waterfronts drive household incomes.' },
      { name: 'By-Product Industrial Raw Materials', description: 'Turns fish waste cleanly into poultry fish-meal, gelatin, glue, leather belts, and organic liquid fertilizer.', example: 'Dried fish heads & offal milled into high-protein poultry feed boosters!' },
    ],
    characteristics: [
      'Fish converts feed to body weight far more efficiently than poultry, pigs, goats, or cattle.',
      'Cold-blooded metabolism saves energy because fish float weightlessly rather than fighting gravity.',
      'Requires relatively small land footprints—1,000 catfish thrive on just a 10 m × 10 m backyard!',
      'Spoils rapidly post-harvest without immediate icing, smoking, or salting due to delicate oils and bacteria.',
    ],
    advantages: [
      'Fast turnover: hybrid *Heteroclarias* or *Clarias* hits 1 kg market size in just **4–5 months**!',
      'Flexible entry scale: youths can start safely with one ₦150k collapsible tank before scaling up.',
      'Generates valuable by-products (fish oil, fish-meal, organic fertilizer) leaving minimal farm waste.',
    ],
    disadvantages: [
      'High cost of imported/local extruded floating feeds squeezes careless small farmers’ profit margins.',
      'Weak cold-chain electricity forces rush selling or distress smoking at lower farmgate margins.',
      'Wild capture stocks face heavy depletion from industrial trawling, oil spills, and toxic chemical fishing.',
    ],
    table: {
      title: 'Capture Fisheries vs. Aquaculture Contribution in Nigeria',
      headers: ['Dimension', 'Capture Fisheries (Wild)', 'Aquaculture (Farmed)'],
      rows: [
        ['Primary Source', 'Atlantic coast, Niger-Benue rivers, Lake Chad', 'Concrete, earthen, tarpaulin & cage ponds'],
        ['Control Over Harvest', 'Unpredictable weather, tides & migration', 'Predictable scheduled size, date & count!'],
        ['Growth Trend', 'Plateaus / Overfished in spots', 'Fastest-growing Nigerian food sector!'],
        ['Key Flagship Species', 'Bonga, Croaker, Sardinella, Crayfish, Tilapia', 'African Catfish (*Clarias*), *Heterobranchus*, Tilapia'],
      ],
    },
    diagram: {
      title: 'Fisheries Value Chain & Economic Multiplier Across Nigeria',
      ascii:
        '  [Hatchery & Feed Mills] ─► [Pond / Boat Harvest] ─► [Cold Chain / Kiln Smoking]\n' +
        '           │                                                       │\n' +
        '  (Soy/Maize Farmers Paid!)          (Supermarkets, Restaurants, Export & Fish-Meal!)',
      description: 'Upstream and downstream economic linkages turning one aquatic harvest into multi-sector jobs and nutrition.',
    },
    workedExamples: [
      {
        problem: 'Nigeria produces **1,200,000 metric tonnes** domestically against an annual requirement of **3,600,000 metric tonnes**. Calculate (a) Nigeria’s **Self-Sufficiency (%)** and (b) the **Import Gap (tonnes)**.',
        steps: [
          '(a) **Self-Sufficiency %** = `(1,200,000 ÷ 3,600,000) × 100%` = **33.3%**.',
          '(b) **Fish Deficit / Import Gap** = `3,600,000 − 1,200,000` = **2,400,000 metric tonnes/year**!',
        ],
        answer: 'Self-Sufficiency = **33.3%**; Annual Deficit = **2,400,000 tonnes**—huge guaranteed market opportunity for trained young fish farmers!',
      },
      {
        problem: 'Why can **Catfish** gain **1 kg** from roughly **1.2 kg feed**, whereas a **Beef Cow** eats **7 kg feed** for 1 kg meat?',
        steps: [
          '1) **Cold-Blooded (Poikilothermic)**: Fish do not burn massive calories keeping internal body heat at 38°C like mammals!',
          '2) **Buoyancy**: Water supports body weight automatically, sparing bone/leg energy.',
          '3) **Ammonia Excretion**: Fish dump toxic ammonia directly across gills into water without spending energy turning it into urea!',
        ],
        answer: 'Being **cold-blooded, water-buoyed, and excreting ammonia directly across gills** saves enormous energy for pure muscle growth!',
      },
    ],
    keyPoints: [
      'Fish supplies rich digestible protein, calcium, iodine, Vitamins A/D/B12, and brain-boosting Omega-3 oils.',
      'Fish converts feed ~4–6× more efficiently (FCR ~1.1) than terrestrial cattle because it is cold-blooded and water-buoyed.',
      'Nigeria’s large domestic fish deficit (~2.4M tonnes) creates huge guaranteed market demand for trained aquaculturists.',
      'Fisheries support linked livelihoods across hatcheries, maize/soy feed mills, smoking kilns, cold trucks, and export prawns.',
      'Post-harvest preservation (ice, kilns, cold stores) is vital so rich nutrients do not spoil within hours.',
    ],
    topicSummary:
      'Fisheries serve as a twin pillar of Nigeria’s nutritional security and economic growth—delivering ultra-efficient heart-healthy protein, rural/urban jobs, and export earnings when sustainably farmed.',
    practiceQuestions: [
      { question: 'Name FOUR crucial nutrients abundant in fish besides protein.', answer: 'Omega-3 fatty acids (EPA/DHA), Calcium/Phosphorus (in bones), Iodine, and Vitamins A, D, and B12.', explanation: 'Supports healthy hearts, child brains, strong bones, and thyroid health.' },
      { question: 'Distinguish Capture Fisheries from Aquaculture.', answer: 'Capture Fisheries harvests wild fish from oceans, rivers, and lakes; Aquaculture farms fish under controlled stocking, water, and feeding management.', explanation: 'Aquaculture solves unpredictable wild seasonal catches.' },
      { question: 'Explain WHY fish have a better Feed Conversion Ratio (FCR) than cattle.', answer: 'Fish are cold-blooded (no energy burnt on body heat), water-buoyed (less gravity work), and excrete ammonia straight across gills.', explanation: 'Far more dietary energy goes straight into growing edible fillet!' },
      { question: 'Name TWO major industrial by-products obtained from fish waste.', answer: 'Fish meal (high-protein livestock/poultry feed) and fish liver oil / organic crop fertilizer.', explanation: 'Offal, heads, and trimmings bring valuable extra revenue!' },
      { question: 'If domestic fish output rises from 1.2M to 1.8M tonnes against 3.6M demand, compute new Self-Sufficiency %.', answer: '50.0%.', explanation: '(1.8 ÷ 3.6) × 100 = 50%.' },
      { question: 'Why is cold-chain electricity critical for Nigerian fisheries profitability?', answer: 'Without rapid icing or freezing, bacteria spoil fresh fish within 6–10 hours in tropical heat, slashing farmer prices.', explanation: 'Solar/ice chillers rescue rural harvests cleanly.' },
    ],
  },
  {
    id: 'sss-fisheries-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'First Term',
    order: 3,
    title: 'Taxonomy & Anatomy of Common Fish',
    summary: 'Classifying Bony vs. Cartilaginous Fishes, External Fins & Lateral Line Sensory Mechanics, Gill Respiration & Distinguishing Clarias, Heterobranchus & Oreochromis Tilapia.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Pick up a slippery **African Catfish (*Clarias gariepinus*)**, an armoured **Nile Tilapia (*Oreochromis niloticus*)**, and an ocean **Shark**—one swims with scaleless whiskers and air-breathing gills, one sports prickly dorsal rays, and one lacks true bone completely! Knowing **Fish Taxonomy and Anatomy** helps farmers select the right species, spot gill diseases instantly, and understand how fish breathe, balance, and eat.',
    definitions: [
      { term: 'Osteichthyes (Bony Fishes)', meaning: 'True-boned fishes possessing an **operculum (gill cover)**, swim bladder, and typically protective scales (e.g., Tilapia, Carp, Mackerel, Catfish).' },
      { term: 'Chondrichthyes (Cartilaginous Fishes)', meaning: 'Marine predators whose entire skeleton is flexible **cartilage** rather than bone, featuring exposed **5–7 gill slits** and NO swim bladder (e.g., Sharks, Rays, Skates).' },
      { term: 'Operculum', meaning: 'Bony protective flap guarding delicate red gill filaments and pumping oxygenated water continuously across gills even when a fish rests stationary!' },
      { term: 'Lateral Line System', meaning: 'Line of fluid-filled vibration-sensing pores running cleanly along both flanks, letting fish detect water currents, obstacles, and approaching prey in murky water!' },
      { term: 'Accessory Air-Breathing Organ (Arborescent Organ)', meaning: 'Tree-like vascularized lung-chamber tucked above *Clarias* catfish gills enabling survival out of water or inside muddy oxygen-poor swamps!' },
    ],
    formulas: [
      { label: 'Counter-Current Gill Oxygen Law', expression: 'Blood inside Gill Lamellae flows OPPOSITE to Incoming Water   ⇒   Extracts ~80% of Dissolved Oxygen!', notes: 'If blood and water flowed the same way, oxygen transfer would stop dead at 50% equilibrium!' },
      { label: 'Key Hybrid Cross in Nigerian Aquaculture', expression: '♀ Clarias gariepinus  ×  ♂ Heterobranchus bidorsalis   =   "Heteroclarias" Hybrid!', notes: 'Combines *Clarias* hardy survival with *Heterobranchus* giant fast growth!' },
    ],
    sections: [
      {
        heading: 'External Fin Functions & Internal Respiration/Buoyancy Systems',
        paragraphs: [
          'Every external fin has a specialized engineering duty: the **Caudal (Tail) Fin** drives forward thrust; the **Dorsal & Anal Fins** act as stabilizing vertical keels preventing sideways roll; while paired **Pectoral & Pelvic Fins** handle crisp steering, braking, and hovering! Meanwhile, **Barbels (Whiskers)** around a catfish’s mouth carry thousands of taste buds guiding night feeding across muddy pond bottoms.',
          'Inside, blood flows directly across feathery red **Gill Filaments** using **counter-current exchange**—healthy gills always glow bright **cherry-red**, whereas pale greyish or mucus-clogged gills scream anaemia or parasite attack! Most bony fishes adjust neutral floating depth using a gas-filled **Swim Bladder**, though bottom-loving catfish keep reduced bladders and sharks rely on huge oily livers instead.',
        ],
      },
      {
        heading: 'Identifying Flagship Nigerian Farmed & Commercial Fishes',
        paragraphs: [
          'Learn to tell West Africa’s top two catfish apart cleanly in exams: **Clarias gariepinus** bears ONE continuous fleshy dorsal fin running straight to the tail base, whereas **Heterobranchus** sports TWO dorsal sections—a shorter front rayed fin followed by a large **Adipose (fleshy) fin** behind! Meanwhile, **Oreochromis niloticus (Nile Tilapia)** shows vertical dark stripes across its tail fin, large overlapping **ctenoid scales**, and an interrupted lateral line—famed for mouthbrooding eggs safely inside the mother’s mouth!',
        ],
      },
    ],
    typesList: [
      { name: 'Clarias gariepinus (African Mud Catfish)', description: 'Scaleless, 8 sensory barbels, single continuous dorsal fin, accessory arborescent air-breathing organ.', example: 'Nigeria’s #1 farmed fish: survives low-O₂ tanks and grows fast to 1–2 kg!' },
      { name: 'Oreochromis niloticus (Nile Tilapia)', description: 'Scaly deep body, spiny dorsal fin, barred tail fin, mouth-brooding breeder eating algae/pellets.', example: 'Prone to early over-breeding in ponds unless stocked as all-male monosex stock!' },
      { name: 'Chondrichthyes (Sharks & Stingrays)', description: 'Cartilage skeleton, rough placoid tooth-scales, exposed gill slits (no operculum), ventral mouth.', example: 'Purely marine wild capture species rather than freshwater pond aquaculture.' },
    ],
    characteristics: [
      'True fishes possess a **2-chambered heart** (1 atrium + 1 ventricle) pumping single-circuit blood directly to gills first!',
      'Healthy farmed fish display clear convex eyes, tight slimy mucus coat (stops fungal attack!), and bright cherry-red gills.',
      'Fish possess **monocular side-placed eyes** giving wide panoramic vision minus eyelids.',
      'Catfish possess sharp locking **pectoral spines** coated in mild defensive venom—handle cautiously behind pectoral bases!',
    ],
    advantages: [
      'Knowing *Clarias* vs *Heterobranchus* fin taxonomy prevents fraud when buying pricey hybrid fingerlings!',
      'Recognizing pale, ragged, or mucus-coated gills enables rapid early disease diagnosis before mass die-off.',
      'Understanding *Tilapia* mouthbrooding vs *Clarias* egg-laying dictates totally different hatchery designs.',
    ],
    disadvantages: [
      'Sharp spiny rays (*Tilapia* dorsal spines, *Catfish* pectoral spines) injure clumsy sorters and tear fragile mesh nets.',
      'Rough handling scrubs off the fish’s protective **slime mucus layer**, inviting deadly *Saprolegnia* fungus overnight.',
      'Tilapia’s rapid unchecked pond breeding stunts entire tanks into thousands of tiny unmarketable runts.',
    ],
    table: {
      title: 'Structural & Taxonomic Comparison: Bony Fish vs. Cartilaginous Fish',
      headers: ['Anatomical Feature', 'Osteichthyes (Bony — e.g. Tilapia/Catfish)', 'Chondrichthyes (Cartilage — e.g. Shark)'],
      rows: [
        ['Internal Skeleton', 'Hard calcified bone', 'Flexible elastic cartilage'],
        ['Gill Covering', 'Protected by bony **Operculum**', '5–7 naked external **Gill Slits** (no operculum!)'],
        ['Swim Bladder', 'Present in most species (buoyancy)', 'Absent (oily liver & continuous swimming)'],
        ['Skin & Scales', 'Cycloid/Ctenoid scales (or naked mucus skin)', 'Tooth-like rough Placoid denticles'],
        ['Tail Shape', 'Usually symmetrical (Homocercal)', 'Asymmetrical upper lobe larger (Heterocercal)'],
      ],
    },
    diagram: {
      title: 'External Fish Landmarks & Clarias vs. Heterobranchus Fin ID',
      ascii:
        '      [Continuous Dorsal Fin (Clarias)]       [Operculum]   [Barbels]\n' +
        '    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~      ┌────┴─────┬───o   ◄── Mouth\n' +
        '   <   Caudal (Tail)   === Lateral Line ===  │  Pect.   │\n' +
        '    ~~~~[Anal Fin]~~~~~~~~~~~~~~~~~~~~~~~~~~~┴──[Pelvic]─┘\n' +
        '  *Note: Heterobranchus has a Short Dorsal Fin + Separate Fleshy Adipose Fin!*',
      description: 'Side anatomy locating major fins, operculum, sensory lateral line, and the key taxonomic fin difference between Clarias and Heterobranchus.',
    },
    workedExamples: [
      {
        problem: 'A hatchery vendor tries to sell you fingerlings claiming they are expensive *Heterobranchus longifilis* rather than common *Clarias*. How can you verify his claim visually using ONE fin check?',
        steps: [
          'Inspect the fish’s **back (dorsal profile)** carefully inside a clear glass cup!',
          '*Clarias* has **ONE single continuous rayed dorsal fin** stretching cleanly almost to its tail.',
          '*Heterobranchus* has **TWO distinct back fins**: a shorter rayed front dorsal fin followed by a smooth fleshy **Adipose Fin**!',
        ],
        answer: 'Check for the **Adipose Fin** on the rear back—present on *Heterobranchus*, ABSENT on pure *Clarias*!',
      },
      {
        problem: 'Why do farmers notice stressed catfish bobbing heads upright at pond surface gulping air bubbles even when deeper tilapia struggle fatally during low-O₂ dawn hours?',
        steps: [
          '*Clarias* catfish possess specialized **arborescent (tree-like) accessory air-breathing organs** inside gill chambers capable of absorbing atmospheric O₂ directly!',
          'Tilapia lack true air-breathing organs and depend entirely on dissolved water oxygen—dying rapidly when dawn DO plunges below 2 mg/L.',
        ],
        answer: '*Clarias* gulps surface air directly via its **arborescent organ**, whereas tilapia suffocate without dissolved oxygen!',
      },
    ],
    keyPoints: [
      'Bony fishes (*Osteichthyes*) have bony skeletons and opercula; Cartilaginous fishes (*Chondrichthyes*) have cartilage and naked gill slits.',
      'Tail fin powers propulsion; dorsal/anal fins stabilize roll; paired pectoral/pelvic fins steer and brake.',
      'Counter-current blood-vs-water flow across bright red gill lamellae maximizes oxygen capture (~80%).',
      'Lateral Line senses water vibrations and approaching danger; barbels taste food along dark bottoms.',
      '*Clarias* shows 1 continuous dorsal fin + air-breathing arborescent organ; *Heterobranchus* has an extra rear Adipose Fin.',
    ],
    topicSummary:
      'Mastering fish taxonomy and anatomy links physical form directly to farm success—distinguishing valuable catfish hybrids, guarding gill/mucus health, and matching species biology to pond environments.',
    practiceQuestions: [
      { question: 'State the exact function of the Lateral Line in fish.', answer: 'A sensory canal along each flank detecting water vibrations, pressure waves, obstacles, and nearby predators or prey.', explanation: 'Acts like underwater radar even in pitch-black muddy ponds!' },
      { question: 'Why should handlers wet their hands before sorting live broodstock fish?', answer: 'Dry rough hands strip off protective body mucus slime, leaving fish defenseless against deadly fungal and bacterial infections.', explanation: 'Always handle fish gently with wet hands or smooth scoop nets!' },
      { question: 'Give TWO anatomical differences between Tilapia and Catfish.', answer: 'Tilapia has overlapping scales, spiny dorsal rays, and NO barbels; Catfish is completely scaleless with 8 long sensory barbels and an air-breathing organ.', explanation: 'They also inhabit different water layers!' },
      { question: 'Why does fresh blood enter gill capillaries from the 2-chambered heart BEFORE traveling around the fish body?', answer: 'Fish possess single circulation: the heart pumps oxygen-poor blood straight through gills to pick up oxygen first before supplying muscles and organs.', explanation: 'Clean gill health drives every heartbeat!' },
      { question: 'How does the Swim Bladder assist bony fishes?', answer: 'Adjusting internal gas volume matches water density cleanly so fish hover effortlessly at chosen depth without sinking.', explanation: 'Sharks lack swim bladders and sink if they stop swimming.' },
      { question: 'What fatal danger lurks if wild *Clarias* escapes into small Tilapia breeding ponds?', answer: 'Carnivorous adult catfish devour juvenile tilapia rapidly!', explanation: 'Use fine inlet screens and clear separation!' },
    ],
  },
  {
    id: 'sss-fisheries-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'First Term',
    order: 4,
    title: 'Aquatic Ecology & Water Quality',
    summary: 'Water Chemistry & Pond Food Webs: Dissolved Oxygen (DO), Temperature, pH, Ammonia/Nitrite Toxicity, Secchi-Disc Turbidity & Plankton Bloom Management.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Fish do not merely swim *in* water—they eat, breathe, sleep, and excrete straight into water 24 hours a day! Bad water kills faster and more silently than any shark. Mastering **Aquatic Ecology & Water Quality**—tracking **Dissolved Oxygen (DO)**, **pH**, **Ammonia (`NH₃`)**, and **Plankton Visibility**—turns stressed dying ponds into booming, disease-free fish harvests!',
    definitions: [
      { term: 'Dissolved Oxygen (DO)', meaning: 'Oxygen gas dissolved physically in water (`mg/L` or `ppm`) supporting fish gill respiration and helpful nitrifying bacteria; optimal warmwater fish level is **≥ 5.0 mg/L**!' },
      { term: 'Water pH', meaning: 'Measure of acidity vs alkalinity (`0–14` scale); ideal aquaculture range is **6.5 – 8.5**, swinging slightly lower at dawn and higher by afternoon photosynthesis.' },
      { term: 'Un-ionized Ammonia (`NH₃`)', meaning: 'Toxic waste excreted across gills and decayed from uneaten protein pellets—fatal above **0.05–0.1 mg/L**, growing far MORE poisonous at high pH and warm temperatures!' },
      { term: 'Secchi Disc Transparency', meaning: 'Black-and-white circular disc lowered on a marked string to measure green phytoplankton bloom density; ideal emerald pond clarity is **30 – 45 cm**!' },
      { term: 'Aquatic Food Chain (Plankton Web)', meaning: 'Solar energy powering **Phytoplankton** (micro-algae) → eaten by **Zooplankton** (rotifers/copepods) → eaten by **Fry & Tilapia** → recycled by **Bacteria**!' },
    ],
    formulas: [
      { label: 'Dawn Oxygen Crash Warning Principle', expression: 'Daytime: Algae PRODUCE O₂ (Photosynthesis)   vs.   Night/Pre-Dawn (4–6 AM): Algae + Fish ONLY CONSUME O₂!', notes: 'Wait: Cloudy overcast days followed by hot calm nights trigger classic **5:00 AM Dawn Suffocation Kills**!' },
      { label: 'Ammonia-to-Nitrate Detoxification (Nitrification)', expression: 'Toxic NH₃  ──(Nitrosomonas)──►  Toxic NO₂⁻ (Nitrite)  ──(Nitrobacter)──►  Safe NO₃⁻ (Nitrate Plant Food!)', notes: 'Healthy biofilter bacteria need steady dissolved oxygen to finish detoxifying fish waste cleanly!' },
    ],
    sections: [
      {
        heading: 'Balancing Dissolved Oxygen, pH & Temperature Across Day-Night Cycles',
        paragraphs: [
          'Temperature governs EVERYTHING inside cold-blooded aquaculture: ideal tropical growth holds at **26°C–30°C**, yet warmer water holds **LESS dissolved oxygen** while speeding up fish breathing and toxic ammonia decay! Maintain DO safely above **5.0 mg/L** using breezy open pond positioning, splashing aeration fountains, or timely borehole top-ups.',
          'Watch the sneaky **Dawn DO Trap**: thick dark-green algae blooms produce huge oxygen bursts by 2 PM sunshine—then invert at sunset, burning massive oxygen through the night until 5:30 AM hits crisis! Similarly, monitor **Water pH** (`6.5–8.5`): acidic soft soils (`pH < 6.0`) need agricultural **limestone (`CaCO₃`)**, whereas sudden green plankton die-offs crash pH and spike ammonia rapidly.',
        ],
      },
      {
        heading: 'Managing Plankton Blooms, Turbidity & Toxic Ammonia',
        paragraphs: [
          'Distinguish **good green plankton turbidity** from **bad brown clay/mud turbidity**! Clay particles choke delicate gills and shade out sunlight without feeding a single fry; emerald **Phytoplankton blooms** (measured via **Secchi Disc depth 30–45 cm**) simultaneously feed zooplankton snacks, oxygenate daytime water, and shade out ugly bottom weeds!',
          'If Secchi depth drops below **20 cm** (pea-soup thick!), STOP fertilizing immediately, cut feeding slightly, and flush ~30% surface water before algal die-off suffocates the pond. Meanwhile, in high-density concrete or tarpaulin tanks where algae stays minimal, uneaten sunken pellets rot quickly into **lethal un-ionized ammonia (`NH₃`)**—requiring daily bottom siphoning and partial fresh water exchange!',
        ],
      },
    ],
    typesList: [
      { name: 'Phytoplankton (Primary Producers)', description: 'Microscopic green algae floating in sunlit top water producing O₂ and base food.', example: '*Chlorella*, *Spirulina*, diatoms—keep Secchi clarity cleanly at 30–45 cm!' },
      { name: 'Zooplankton (Live Fry Starter Food)', description: 'Tiny swimming animals grazing phytoplankton—irreplaceable live starter feed for hatchlings.', example: '*Moina*, *Daphnia*, Rotifers boosting catfish & carp fry survival past 90%!' },
      { name: 'Benthic Organisms & Decomposers', description: 'Chironomid bloodworms, snails, and nitrifying bacteria living on pond floors.', example: 'Nitrifying *Nitrosomonas* and *Nitrobacter* detoxifying poisonous fish waste!' },
    ],
    characteristics: [
      'Ideal aquaculture water ranges: **DO ≥ 5 mg/L**, **pH 6.5–8.5**, **Temp 26–30°C**, **Ammonia (`NH₃`) < 0.05 mg/L**.',
      'Ammonia grows dramatically MORE toxic as **water pH rises above 8.5** and temperature climbs!',
      'Green emerald water (`30–45 cm` Secchi depth) indicates productive natural life; black foul-smelling water signals rotting anoxic sludge!',
      'Fresh borehole water often enters **low in Dissolved Oxygen (`1–2 mg/L`)** and high in `CO₂`—always spray/splash it into tanks!',
    ],
    advantages: [
      'Optimal water quality cuts Feed Conversion Ratio (FCR) cleanly and prevents 80% of common bacterial/fungal outbreaks.',
      'Balanced green blooms cut expensive juvenile starter feed bills substantially.',
      'Simple routine morning checks (smell, fish behaviour, Secchi depth, test strips) stop expensive mass mortalities.',
    ],
    disadvantages: [
      'Excessive pond manuring triggers explosive thick green scums that crash oxygen fatally overnight.',
      'Acidic coastal swamp soils (*acid sulphate soils*) leach sudden deadly low-pH iron rust after heavy rain.',
      'Ignoring silent nitrite/ammonia spikes stunts fish growth for weeks even before visible deaths begin.',
    ],
    table: {
      title: 'Key Water Quality Targets & Emergency Corrective Actions',
      headers: ['Parameter', 'Safe Optimal Range', 'Warning Sign', 'Immediate Corrective Fix'],
      rows: [
        ['Dissolved Oxygen (DO)', '5.0 – 8.0 mg/L', 'Fish gasping at surface at dawn!', 'Stop feeding; splash/aerate + exchange cool water'],
        ['pH', '6.5 – 8.5', 'Sluggish fish, heavy slime, <6 or >9', 'Acidic (<6): apply agri-lime; High (>9): flush fresh water'],
        ['Secchi Clarity', '30 – 45 cm (Emerald)', '<20 cm pea-soup OR >60 cm clear', 'Too thick (<20 cm): flush 30%; Clear (>60 cm): fertilize gently'],
        ['Un-ionized Ammonia', '< 0.05 mg/L', 'Red/bleeding gills, refusal to eat', 'STOP feeding immediately; siphon sludge + 50% water change!'],
      ],
    },
    diagram: {
      title: 'Secchi Disc Measurement & Pond Food Pyramid',
      ascii:
        '  SECCHI DISC CHECK                         AQUATIC FOOD PYRAMID\n' +
        '  ===Marked String===                              /\\   [Large Catfish]\n' +
        '          │  (Stop when disc vanishes!)           /  \\  [Tilapia / Fingerlings]\n' +
        '       (◐)  ◄── 30–45 cm = IDEAL BLOOM!          /____\\ [Zooplankton & Phytoplankton]',
      description: 'Side-by-side field tool for optical bloom measurement and the trophic energy pyramid feeding natural pond fish.',
    },
    workedExamples: [
      {
        problem: 'At **5:30 AM** after two cloudy rainy days, a farmer finds 800 Tilapia crowded right under the surface gasping air weakly, while the pond looks dark pea-soup green (**Secchi depth = 12 cm**). Diagnose what happened and list the top 3 rescue moves!',
        steps: [
          'Diagnosis: **Over-dense phytoplankton bloom (`12 cm < 20 cm`)** suffered weak cloudy photosynthesis yesterday, then burned remaining Dissolved Oxygen overnight (`< 2 mg/L`)!',
          'Rescue 1: **Run vigorous aeration / splash fresh borehole water** immediately to restore DO above 4–5 mg/L.',
          'Rescue 2: **Skip feeding completely today** (digestion consumes massive extra O₂!).',
          'Rescue 3: **Drain bottom water & replace ~30% fresh water** over the next 24 hours to thin the over-dense algae cleanly toward 35 cm clarity!',
        ],
        answer: '**Dawn Oxygen Crash from Excessive Algae Bloom (12 cm)**; splash/aerate immediately, skip feed today, and thin water 30%!',
      },
      {
        problem: 'Why MUST deep **borehole water** splash over a perforated baffle or waterfall pipe rather than discharging silently underwater straight into a stocked catfish tank?',
        steps: [
          'Deep underground aquifers contain **almost zero Dissolved Oxygen (`< 1–2 mg/L`)** and often carry dissolved **Carbon Dioxide (`CO₂`)** or iron!',
          'Shattering borehole water into droplets through air strips excess `CO₂` out and saturates water back up to **6–7 mg/L O₂** safely!',
        ],
        answer: 'Splashing releases trapped underground `CO₂` and dissolves vital **Atmospheric Oxygen** before water hits delicate fish gills!',
      },
    ],
    keyPoints: [
      'Hold **DO ≥ 5 mg/L**, **pH 6.5–8.5**, **Temp 26–30°C**, **Ammonia < 0.05 mg/L**, and **Secchi clarity 30–45 cm**.',
      'Over-dense algae blooms (`< 20 cm`) cause catastrophic **Dawn Dissolved Oxygen Crashes** around 4–6 AM.',
      'Never feed suffocating fish or high-ammonia tanks—feeding accelerates oxygen consumption and toxic waste!',
      'Splash fresh borehole water noisily through air to expel `CO₂` and oxygenate inflows before contact.',
      'Distinguish helpful green plankton blooms from harmful muddy clay turbidity which clogs gills cleanly.',
    ],
    topicSummary:
      'Water quality drives every gram of aquaculture profit—managing oxygen cycles, pH balance, Secchi plankton blooms, and ammonia flushing protects fish survival and feed efficiency daily.',
    practiceQuestions: [
      { question: 'Why is 5:00 AM the deadliest hour for pond fish suffocation?', answer: 'Plants/algae stop producing oxygen at sunset and respire all night alongside fish, driving dissolved oxygen to its lowest trough right before sunrise.', explanation: 'Always inspect ponds early morning!' },
      { question: 'What is the ideal Secchi Disc transparency range for a productive earthen fish pond?', answer: '30 – 45 cm (healthy green phytoplankton colour).', explanation: 'Below 20 cm risks dawn crash; above 60 cm means poor natural food.' },
      { question: 'Why does high water pH (> 8.8) make existing pond ammonia far more dangerous?', answer: 'High pH converts harmless ammonium ions (`NH₄⁺`) rapidly into lethal toxic un-ionized ammonia gas (`NH₃`)!', explanation: 'Never dump quicklime carelessly into heavily fed ammonia-rich tanks!' },
      { question: 'Distinguish Phytoplankton from Zooplankton.', answer: 'Phytoplankton are microscopic plant-like algae producing oxygen from sunlight; Zooplankton are tiny animals grazing algae and feeding fry.', explanation: 'Both form the base of natural pond nutrition.' },
      { question: 'What immediate action rescues fish gasping under low DO besides aeration?', answer: 'Stop all feeding immediately and exchange 25–40% of water with fresh splashed water.', explanation: 'Unfed fish need less O₂ and excrete less waste.' },
      { question: 'Name the two beneficial bacterial groups converting toxic ammonia to safe nitrate.', answer: '*Nitrosomonas* (ammonia → nitrite) and *Nitrobacter* (nitrite → harmless nitrate).', explanation: 'They thrive on aerated biofilter surfaces inside RAS tanks.' },
    ],
  },
  {
    id: 'sss-fisheries-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'First Term',
    order: 5,
    title: 'Freshwater vs Marine Capture Zones',
    summary: 'Nigeria’s Wild Capture Ecosystems: Rivers, Lakes, Mangrove Brackish Estuaries & Atlantic Coastal Shelves (Pelagic vs Demersal Species & Artisanal vs Industrial Fleets).',
    readMinutes: 15,
    notes: [],
    introduction:
      'Step aboard a dugout canoe crossing the **Niger Delta mangrove creeks**, then board a steel trawler cruising Nigeria’s **Atlantic Continental Shelf**—you cross three radically different salty-to-fresh capture ecosystems! Knowing **Freshwater, Brackish Estuarine, and Marine Zones**—plus **Pelagic vs. Demersal** habitats—explains where every prized West African wild fish lives and why coastal mangroves guard ocean catches!',
    definitions: [
      { term: 'Freshwater Zone (`< 0.5 ppt` salinity)', meaning: 'Inland rivers (Niger, Benue, Cross, Ogun), floodplains, reservoirs (Kainji, Shiroro), and Lake Chad yielding *Tilapia*, *Clarias*, *Lates* (Nile Perch), and *Gymnarchus*!' },
      { term: 'Brackish / Estuarine Zone (`0.5 – 30 ppt` salinity)', meaning: 'Tidal mixing zone where freshwater rivers meet ocean salt water among **Mangrove Roots**—crucial nursing ground for **Crayfish/Shrimps, Mudskippers, Mullet, and Red Snapper fry**!' },
      { term: 'Marine Zone (`~35 ppt` salinity)', meaning: 'Open Atlantic Ocean coastal waters (200-nautical-mile Exclusive Economic Zone) fished by artisanal canoes and industrial steel trawlers.' },
      { term: 'Pelagic Fishes', meaning: 'Swift, silvery open-surface-water swimmers feeding near sunlit upper layers in huge shoals (e.g., **Bonga, Sardinella, Mackerel, Tuna**).' },
      { term: 'Demersal Fishes', meaning: 'Bottom-dwelling fishes and crustaceans foraging along muddy/sandy seabeds—typically white-fleshed and high-value (e.g., **Croaker, Sole, Barracuda, Grouper, Pink Shrimp**).' },
    ],
    formulas: [
      { label: 'Nigeria Exclusive Economic Zone (EEZ) Law', expression: 'Territorial Sea = 12 Nautical Miles;   EEZ Sovereign Fishing Zone = 200 Nautical Miles Offshore!', notes: 'Wait: Under Nigerian Sea Fisheries law, the first **5 Nautical Miles** inshore is reserved strictly for local **Artisanal Canoe Fishers**—industrial trawlers banned!' },
      { label: 'Salinity Gradient Across Zones', expression: 'Freshwater (< 0.5 ‰)   ──►   Brackish Estuaries (0.5–30 ‰)   ──►   Marine Sea (~35 ‰)', notes: 'Tidal mangrove creeks fluctuate twice daily as ocean tides push inland!' },
    ],
    sections: [
      {
        heading: 'Comparing Freshwater, Brackish Mangrove & Open Marine Ecosystems',
        paragraphs: [
          'Nigeria’s inland **Freshwater Basins**—spanning Kainji Lake, Hadejia-Nguru wetlands, and Rivers Niger and Benue—support hundreds of thousands of canoe fishers catching *Bagrus*, *Distichodus*, *Heterotis* (African bonytongue), giant *Lates niloticus*, and wild catfish, especially peaking as annual seasonal floodwaters recede! Where those rivers enter the **Niger Delta & Lagos Lagoon**, tangled **Mangrove Roots** create warm, sheltered **Brackish Nurseries**: baby shrimps, croakers, and mullets hide among roots from ocean sharks while feasting on decaying mangrove leaf litter!',
          'Beyond the river mouth lies the **Marine Continental Shelf** (Nigeria’s shallow sandy/muddy 200-NM ocean band). Near sunlit waves, **Artisanal Motor Canoes** chase huge oily schools of **Bonga (*Ethmalosa*)** and **Sardinella**, while deeper off the continental shelf, refrigerated **Industrial Trawlers** drag nets along muddy bottoms harvesting prized **Croakers, Sole, Ladyfish, and Pink Export Shrimps**!',
        ],
      },
      {
        heading: 'Protecting Coastal Zones & Resolving Artisanal–Trawler Conflicts',
        paragraphs: [
          'Nigeria’s **5-Nautical-Mile Non-Trawling Inshore Exclusion Zone** exists for a crucial reason: giant steel trawler chains shred shallow artisanal canoes’ set-nets and scrape tender seabed nurseries bare! Enforcing vessel monitoring (**AIS/VMS**), banning crude oil spills across mangrove swamps, and stopping sand-mining destruction of creeks safeguards wild capture stocks for future generations.',
        ],
      },
    ],
    typesList: [
      { name: 'Inland Freshwater Capture', description: 'Seasonal floodplains, oxbow lakes, man-made reservoirs, and fast rivers.', example: 'Argungu Fishing Festival (*Sokoto*), Kainji Lake, and Lake Chad *banda* smoked fish!' },
      { name: 'Brackish Mangrove Nursery Capture', description: 'Salinity-fluctuating creeks, lagoons, and delta estuaries rich in detritus nutrients.', example: 'Bonny/Buguma tidal creeks supplying Nigeria’s vast dried **crayfish** and *periwinkle* trade!' },
      { name: 'Coastal Marine Pelagic vs Demersal', description: 'Upper surface shoals (**Pelagic**) vs seabed-hugging flatfish/shrimps (**Demersal**).', example: 'Bonga & Mackerel swim surface pelagic; Croaker & Pink Shrimp crawl demersal!' },
    ],
    characteristics: [
      'Pelagic fishes usually have streamlined torpedo shapes, dark blue-green backs, silver bellies, and oily flesh.',
      'Demersal fishes often sport flattened/bottom mouths, sensory barbels, mottled brown colours, and lean white fillets.',
      'Estuarine fish are **euryhaline**—capable of tolerating wide daily swings between fresh rainwater and salty tides!',
      'Wild seasonal peaks coincide closely with annual river flooding (Freshwater) or dry-season upwelling (Marine).',
    ],
    advantages: [
      'Wild capture harvests natural free-range marine/river stocks without buying commercial feeds!',
      'Mangrove swamps buffer coastal towns against storms while nurturing valuable export shrimp nurseries.',
      'Demersal marine shrimps and soles earn direct export hard currency for licensed Nigerian fleets.',
    ],
    disadvantages: [
      'Open-access fishing triggers severe **overfishing** and shrinking catch sizes per net effort.',
      'Petroleum spills, plastic waste, and dynamite/gamalin poisoning destroy delicate creek nurseries for decades.',
      'High diesel costs and rough Atlantic swells keep marine trawling fuel-heavy and hazardous.',
    ],
    table: {
      title: 'Nigeria’s Capture Zones & Flagship Target Species',
      headers: ['Capture Zone', 'Salinity', 'Fleet & Primary Gear', 'Classic Nigerian Species'],
      rows: [
        ['Inland Freshwater', '< 0.5 ppt', 'Dugout canoes, gillnets, traps, hook-lines', '*Tilapia*, *Clarias*, *Lates* (Nile Perch), *Heterotis*'],
        ['Brackish / Mangrove', '0.5 – 30 ppt', 'Canoes, cast nets, stow-nets, basket traps', 'Crayfish, Mullet, Mudskipper, Periwinkle, Crab'],
        ['Marine Pelagic (Surface)', '~35 ppt', 'Motorized plank canoes, purse seines, drift nets', 'Bonga (*Ethmalosa*), Sardinella, Mackerel, Tuna'],
        ['Marine Demersal (Seabed)', '~35 ppt', 'Refrigerated steel trawlers (beyond 5 NM!)', 'Croaker, Sole, Barracuda, Grouper, Pink Shrimp'],
      ],
    },
    diagram: {
      title: 'Aquatic Zone Depth Profile: Freshwater → Brackish Estuary → Pelagic/Demersal Ocean',
      ascii:
        '  [Inland River (<0.5‰)] ─► [Mangrove Estuary (0.5-30‰)] ─► [Marine Pelagic: Bonga/Tuna]\n' +
        '                                   (Baby Shrimp Nursery!)     ~~~~~~~~~~~~~~~~~~~~~~\n' +
        '  |←────── 5 NM Artisanal Canoe Zone ──────→|←── Trawlers ─► [Demersal Seabed: Croaker/Shrimp]',
      description: 'Cross-sectional map connecting inland rivers, mangrove nurseries, pelagic surface seas, and the demersal seabed outside 5 NM.',
    },
    workedExamples: [
      {
        problem: 'Compare a coastal **Bonga (*Ethmalosa*)** vs. a seabed **Croaker (*Pseudotolithus*)** on (1) Ocean Zone, (2) Flesh Fat/Colour, and (3) Primary Harvesting Fleet in Nigeria.',
        steps: [
          '1) **Bonga**: **Pelagic** upper water shoaler; **oily darker flesh** ideal for hot smoking; harvested mainly by **Artisanal coastal canoes** using drift/ring nets.',
          '2) **Croaker**: **Demersal** seabed feeder; **lean prized white flesh** popular grilled/fresh; harvested heavily by **Industrial Trawlers** (beyond 5 NM) and set-nets.',
        ],
        answer: '**Bonga = Pelagic, oily, smoked by Artisanal Canoes**; **Croaker = Demersal, lean white flesh, Trawlers/Set-Nets**.',
      },
      {
        problem: 'A coastal community cuts down all its Niger Delta **Red Mangrove trees** to build concrete docks. Within 3 years, offshore fishermen notice shrimp and snapper catches collapsing sharply—explain WHY!',
        steps: [
          'Mangrove root tangles serve TWO irreplaceable nursery duties: (a) rich falling leaves fuel plankton/detritus feeding baby shrimps and juvenile snappers, and (b) dense submerged roots shield tiny fry from hungry open-ocean predators!',
          'Destroying mangroves wrecks the **cradle** before juvenile marine species ever grow big enough to swim offshore!',
        ],
        answer: 'Mangroves are critical **brackish nursery cradles**; clearing them starves and exposes juvenile shrimps and marine fry before they reach offshore reefs!',
      },
    ],
    keyPoints: [
      'Nigeria’s capture fisheries span **Freshwater (<0.5‰)**, **Brackish Mangrove Estuaries (0.5–30‰)**, and **Marine Ocean (~35‰)**.',
      '**Pelagic fishes** (Bonga, Sardinella, Tuna) swim upper sunlit zones; **Demersal species** (Croaker, Sole, Shrimps) inhabit the seabed.',
      'Nigerian law bans industrial trawlers inside **5 Nautical Miles** inshore to protect artisanal canoe nets and coastal nurseries.',
      'Mangrove swamps act as irreplaceable biological nurseries and coastal flood shields—protecting them preserves future ocean catches.',
      'Oil spills, plastic litter, and destructive toxic fishing hit brackish nurseries hardest and take years to recover.',
    ],
    topicSummary:
      'Understanding Nigeria’s freshwater, brackish mangrove, and marine pelagic/demersal capture zones highlights how artisanal fishers, industrial trawlers, and coastal ecosystems depend on strict habitat conservation.',
    practiceQuestions: [
      { question: 'Distinguish Pelagic from Demersal fishes with two Nigerian examples each.', answer: 'Pelagic swim open upper waters (Bonga, Sardinella); Demersal dwell near the seabed (Croaker, Sole, Pink Shrimp).', explanation: 'Different habits require completely different fishing gear!' },
      { question: 'Why is the 5-Nautical-Mile Inshore Exclusion Zone enforced strictly against trawlers?', answer: 'To prevent giant steel trawlers from tearing artisanal fishermen’s canoes/nets and scraping shallow fish nursery beds bare.', explanation: 'Protects millions of small coastal families!' },
      { question: 'Name TWO major Nigerian freshwater capture hotspots.', answer: 'Kainji Lake Reservoir and the Niger–Benue River floodplains (plus Lake Chad / Argungu basins).', explanation: 'Major suppliers of dried *banda* fish and giant *Lates* perch.' },
      { question: 'Why must estuarine fishes be euryhaline?', answer: 'Because rising salty sea tides and falling fresh river floods shift estuarine water salinity sharply every few hours!', explanation: 'Stenohaline marine or freshwater species die under rapid salt shocks.' },
      { question: 'Name TWO threats destroying brackish mangrove fisheries in the Niger Delta.', answer: 'Crude oil spills/bunkering slicks and illegal mangrove clear-cutting/dredging.', explanation: 'Both wipe out fragile shrimp and finfish nurseries.' },
      { question: 'How does Artisanal fishing differ from Industrial Trawler fishing?', answer: 'Artisanal fishing uses small canoes, minimal cold storage, and manual nets inshore; Industrial fishing deploys large mechanized steel vessels with onboard freezing offshore.', explanation: 'Artisanal boats supply the majority of domestic wild fish volume!' },
    ],
  },
  {
    id: 'sss-fisheries-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'First Term',
    order: 6,
    title: 'Traditional & Modern Fishing Gear',
    summary: 'Capture Engineering & Gear Selectivity: Traps, Hook-and-Line, Cast Nets, Gillnets, Beach/Purse Seines, Otter Trawls, Boat Craft & Net Maintenance.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Catching a leaping pelagic bonga school at sea takes totally different gear from trapping a sluggish mud catfish hiding inside swamp reeds! From clever woven cane **Maliam Traps** to GPS-guided **Purse Seiners** and seabed **Otter Trawls**, mastering **Traditional & Modern Fishing Gear** teaches selectivity, safe operation, and why illegal fine-mesh nets destroy tomorrow’s harvest.',
    definitions: [
      { term: 'Passive Fishing Gear', meaning: 'Stationary traps, baited hooks, or anchored **Gillnets** waiting quietly for swimming fish to enter, bite, or tangle themselves—saving boat fuel!' },
      { term: 'Active Fishing Gear', meaning: 'Towed or thrown gear actively chased around fish schools—like **Cast Nets, Purse Seines, and Otter Trawls**—capturing fast catches at higher effort/fuel cost.' },
      { term: 'Mesh Size (Stretched Mesh)', meaning: 'Diagonal opening width of net squares controlling exact minimum fish size retained; tiny illegal meshes trap baby juvenile fingerlings destructively!' },
      { term: 'Gillnet', meaning: 'Vertical underwater wall of fine invisible nylon netting suspended by surface **floats** and weighted bottom **sinkers** trapping swimming fish securely behind their **operculum/gill covers**!' },
      { term: 'Otter Trawl', meaning: 'Giant cone-shaped bag net dragged along the seabed by a trawler using angled wooden/steel **Otter Boards** that spread the net mouth wide open horizontally.' },
    ],
    formulas: [
      { label: 'Gear Selectivity Conservation Law', expression: 'Legal Minimum Stretched Mesh (typically ≥ 50–76 mm in inland nets)   ⇒   Baby Fry Swim Safe to Spawn!', notes: 'Catching fish only AFTER they reproduce once prevents population collapse permanently!' },
      { label: 'Hanging Ratio (`E`) of a Gillnet', expression: 'Hanging Ratio  =  Length of Mounted Float-Line  ÷  Fully Stretched Net Webbing Length  (usually 0.5 – 0.6)', notes: 'Slacker hanging ratios tangle spiny catfish better; tighter ratios wedge streamlined pelagic swimmers cleanly by gills!' },
    ],
    sections: [
      {
        heading: 'Traditional & Artisanal Capture Gear Across Nigerian Waters',
        paragraphs: [
          'Nigerian artisanal fishers excel with smart low-energy **Passive Gear**: baited **Longlines** carrying hundreds of hooks anchored across rivers; woven bamboo/cane **Non-Return Basket Traps (Maliam/Gura)** whose inward funnel spines let catfish swim in easily yet block exit; and **Gillnets** stretched discreetly across night migration paths!',
          'In shallow swamps and lagoons, thrown circular **Cast Nets** weighted along lead rims flare open cleanly like flying umbrellas before sinking straight down to trap mullet and tilapia—while **Beach Seines** (long wall nets pulled manually onto sandy riverbanks by teams) sweep entire shallow bends ashore!',
        ],
      },
      {
        heading: 'Modern Industrial Gear, Fish Finders & Net Care',
        paragraphs: [
          'Modern offshore fleets deploy mechanized power blocks, **Echo-Sounders (Sonar)** spotting dense hidden schools 60 metres below waves, **Purse Seines** (giant encircling curtains whose bottom steel *purse-line* cinches shut like a drawstring bag trapping whole tuna/sardinella shoals!), and **Otter Trawls** fitted with **Turtle Excluder Devices (TEDs)** releasing endangered sea turtles safely while keeping export shrimps!',
          'Whether woven cane or nylon multifilament, proper care triples net lifespan: rinse off rotting fish slime and saltwater daily, dry nets **in shade** (direct UV sun rots nylon rapidly!), mend tiny holes immediately before one shark tears a ₦500k web wide open, and never use banned **gamalin poison or dynamite**!',
        ],
      },
    ],
    typesList: [
      { name: 'Woven Basket Traps & Hook Longlines', description: 'Low-cost passive artisanal gear keeping live fish unbruised inside water until morning pickup.', example: 'Cane funnel traps catching giant *Clarias* in Niger Delta raffia swamps.' },
      { name: 'Gillnets & Cast Nets', description: 'Invisible nylon entangling walls (passive) vs weighted thrown dome nets (active shallow casting).', example: 'Monofilament gillnets catching Nile Perch & Tilapia cleanly along Kainji Lake.' },
      { name: 'Purse Seines & Otter Trawls', description: 'Mechanized ocean nets surrounding surface pelagic schools (Purse) or sweeping seabed demersals (Trawl).', example: 'Shrimping trawlers dragging double otter trawls off Bonny & Lagos shelves!' },
    ],
    characteristics: [
      'Floats (cork/plastic buoys) lift headropes up while lead sinkers hold footropes flat.',
      'Gillnet catches enter alive/fresh if checked every few hours; overnight neglect leaves scavenged skeletons!',
      'Healthy boats match buoyancy and safety: lifejackets, bailing scoops, spare oars, and waterproof torches.',
      'Selectivity rules protect juvenile fish by regulating minimum stretched mesh size and hook sizes.',
    ],
    advantages: [
      'Passive traps and gillnets consume almost ZERO boat fuel while fishing silently overnight.',
      'Hook-and-line and basket traps yield live undamaged top-grade fish fetching maximum market prices!',
      'Echo-sounders and Purse Seines locate and harvest dense offshore marine shoals quickly.',
    ],
    disadvantages: [
      'Lost drifting nylon gillnets continue **“Ghost Fishing”**—killing fish, turtles, and birds uselessly for decades!',
      'Bottom Otter Trawls scrape delicate seabed corals/sponges and catch high unwanted **bycatch** unless fitted with TEDs/BRD grids.',
      'Illegal fine-mesh beach seines wipe out entire generations of baby fry in one morning.',
    ],
    table: {
      title: 'Classification of Traditional & Modern Fishing Gear',
      headers: ['Gear Name', 'Active / Passive', 'Target Habitat & Depth', 'Classic Target Species'],
      rows: [
        ['Basket / Funnel Traps', 'Passive', 'Shallow swamps, creek reeds', 'Catfish, Crab, Shrimp'],
        ['Hook & Longline', 'Passive', 'River channels & deep reef edges', 'Nile Perch (*Lates*), Snapper, Grouper'],
        ['Cast Net', 'Active (Manual)', 'Shallow lagoons, ponds & banks', 'Tilapia, Mullet, Pond Sampling'],
        ['Gillnet', 'Passive (Entangling)', 'Open lakes, coastal pelagic/midwater', 'Bonga, Tilapia, Carp, Catfish'],
        ['Purse Seine', 'Active (Encircling)', 'Deep ocean surface pelagic schools', 'Tuna, Sardinella, Mackerel'],
        ['Otter Trawl', 'Active (Bottom Towed)', 'Marine muddy continental shelf', 'Croaker, Sole, Pink Shrimp'],
      ],
    },
    diagram: {
      title: 'Gillnet Anatomy & Otter Trawl Spreading Mechanics',
      ascii:
        '  GILLNET PROFILE                                OTTER TRAWL (Top Bird’s-Eye View)\n' +
        '  o──o──o──o──o (Float Headrope)                 [Trawler Boat]═══\\     /═══[Otter Board]\n' +
        '  │▓▓▓▓▓▓▓▓▓▓▓│ (Size-Selective Mesh)                            \\___/ (Spreads Net Mouth!)\n' +
        '  ●──●──●──●──● (Lead Sinker Footrope)                           [Cod-End Bag Holds Catch]',
      description: 'Schematic showing vertical gillnet balance (floats vs sinkers) alongside angled otter boards holding a trawl open underwater.',
    },
    workedExamples: [
      {
        problem: 'A lagoon fisher drops a **100 m** stretched nylon webbing onto a **55 m** float headrope. Compute the **Hanging Ratio (`E`)** and explain why setting `E = 0.55` outperforms stretching the net tightly at `E = 0.95`!',
        steps: [
          '`Hanging Ratio (E) = Mounted Rope Length ÷ Stretched Webbing Length = 55 m ÷ 100 m` = **0.55**.',
          'At `E = 0.95`, diamond net meshes stretch pulled flat like stiff tennis nets—large fish simply bounce right back off cleanly!',
          'At `E = 0.55`, soft slack diamond pockets billow freely underwater, gilling and entangling swimming fish securely!',
        ],
        answer: '**E = 0.55**; slack diamond openings trap fish cleanly instead of bouncing them off stiff tight webbing!',
      },
      {
        problem: 'Why do modern export Nigerian shrimping trawlers face total EU/US import bans if they remove **TEDs (Turtle Excluder Devices)** from their Otter Trawl nets?',
        steps: [
          'A **TED** is a slanted metal escape-grid sewn inside the trawl funnel: small **Pink Shrimps** pass right through bar gaps into the rear Cod-End bag, whereas giant **Endangered Sea Turtles** hit the slanted bars and slide harmlessly out an escape hatch!',
          'International seafood laws strictly boycott wild shrimp fleets that drown protected marine turtles without certified TED grids.',
        ],
        answer: 'TEDs let small shrimps enter the bag while deflecting **endangered Sea Turtles** safely out—mandatory for export market legality!',
      },
    ],
    keyPoints: [
      'Passive gear (traps, longlines, gillnets) saves fuel waiting for fish; Active gear (cast nets, purse seines, trawls) chases/sweeps fish.',
      'Legal **Mesh Size** rules let juvenile fish escape and spawn once—preventing total stock collapse.',
      'An **Otter Trawl** spreads open horizontally using hydro-angled otter boards; **Purse Seines** cinch closed around whole surface schools.',
      'Fit trawl nets with **TEDs** to save endangered sea turtles and reduce wasteful seabed bycatch.',
      'Rinse gear daily, dry strictly in shade (away from rotting UV sun), and never discard torn nylon nets underwater (**Ghost Fishing**!).',
    ],
    topicSummary:
      'Effective fishing pairs each water body and species habit with the right selective passive or active gear while enforcing mesh size limits, proper boat safety, and net care.',
    practiceQuestions: [
      { question: 'Differentiate Passive vs Active fishing gear using one example of each.', answer: 'Passive gear waits stationary for fish to enter or strike (e.g., Basket Traps / Gillnets); Active gear is moved/towed to surround or chase fish (e.g., Cast Nets / Otter Trawls).', explanation: 'Passive uses far less fuel!' },
      { question: 'What exact structure holds the mouth of a towed Otter Trawl wide open?', answer: 'Angled wooden or steel Otter Boards hydroplaning outward through the water column.', explanation: 'Eliminates needing two separate boats!' },
      { question: 'Why must fishermen dry synthetic nylon nets in SHADE rather than baking midday sun?', answer: 'Intense solar ultraviolet (UV) rays break down polymer fibres rapidly, turning expensive nets brittle and easily torn.', explanation: 'Clean rinsing + shade storage doubles net lifespan.' },
      { question: 'What is "Ghost Fishing" and how is it prevented?', answer: 'Lost or dumped synthetic nets drifting unseen on reefs trapping and killing fish/turtles for years; prevented by retrieving snagged gear and using biodegradable cotton escape panels on traps!', explanation: 'Responsible crews bring torn scraps ashore for recycling.' },
      { question: 'Calculate Hanging Ratio if 80 m of stretched webbing is mounted on a 40 m headrope.', answer: '0.50 (50%).', explanation: '40 ÷ 80 = 0.50.' },
      { question: 'Why is a Purse Seine useless for catching muddy bottom-burrowing crabs?', answer: 'Purse seines enclose fast-swimming upper/midwater pelagic schools rather than digging along the muddy seabed floor.', explanation: 'Crabs require baited bottom pots/traps.' },
    ],
  },
  {
    id: 'sss-fisheries-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'First Term',
    order: 7,
    title: 'Responsible Fishing & Overfishing',
    summary: 'Sustaining Wild Stocks Permanently: Growth vs. Recruitment Overfishing, Destructive Methods (Chemicals & Dynamite), Maximum Sustainable Yield (MSY) & Fishery Management Tools.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Fisheries differ completely from oil wells—an oil field eventually dries empty, whereas a river or ocean managed respectfully yields **fresh harvests forever!** Sadly, when fishermen pour *Gamalin-20* poison into creeks, blast reefs with dynamite, or sweep baby fingerlings with mosquito netting, entire generations vanish for years. Let us study **Overfishing Biology** and **FAO Responsible Fisheries Stewardship**!',
    definitions: [
      { term: 'Maximum Sustainable Yield (MSY)', meaning: 'Largest average annual wild catch weight that can be harvested year after year WITHOUT shrinking future breeding stock below healthy recovery levels.' },
      { term: 'Growth Overfishing', meaning: 'Catching young juvenile fishes far too small BEFORE they achieve their natural rapid weight-growth spurt—wasting huge future tonnage!' },
      { term: 'Recruitment Overfishing', meaning: 'Dangerous severe stage where so many mature adult spawners are killed that leftover parents cannot produce enough babies to replace the population!' },
      { term: 'Destructive Fishing Practices', meaning: 'Illegal lethal harvesting using **toxic pesticides (*Gamalin-20*), local root poisons (*Tephrosia*), explosives/dynamite, electro-fishing, or undersized mosquito-net seines**.' },
      { term: 'Closed Season / Marine Protected Area (MPA)', meaning: 'Temporary harvest bans during peak spawning months or permanent no-take sanctuary zones giving depleted breeding fish peace to repopulate surrounding waters!' },
    ],
    formulas: [
      { label: 'Sustainable Harvest Stock Balance', expression: 'Stock Growth = (Reproduction + Individual Weight Gain) − (Natural Death + Fishing Catch)', notes: 'When `Fishing Catch > Natural Regeneration`, standing stocks spiral straight downward toward collapse!' },
      { label: 'Minimum Size Capture Principle', expression: 'Harvest Size  >  Size at First Sexual Maturity (L_m)', notes: 'Guarantees every female fish gets to lay at least ONE clutch of eggs before hitting a frying pan!' },
    ],
    sections: [
      {
        heading: 'How Illegal Chemicals, Dynamite & Tiny Meshes Wreck Ecosystems',
        paragraphs: [
          'Dumping **Gamalin-20**, organophosphates, or toxic plant sap (*otutu* / *Tephrosia*) into a dry-season creek looks easy for greedy poachers—yet kills **100% of adults, tiny eggs, plankton, crabs, and tadpoles** simultaneously while poisoning downstream village drinking water AND consumers eating toxic flesh! Similarly, underwater **dynamite blasts** shatter fish swim-bladders blindly and smash protective coral/rock breeding shelters into lifeless rubble for decades.',
          'Meanwhile, fine mosquito-net seines cause invisible **Growth and Recruitment Overfishing**: scooping 10,000 tiny 2-gram juveniles ruins what would have grown into **10,000 kilograms** of adult breeders six months later!',
        ],
      },
      {
        heading: 'Practical Conservation Tools & Community Co-Management',
        paragraphs: [
          'Enforcing conservation works best when local fishing kings (**Sarkin Ruwa / Community Associations**) partner cleanly with government rangers! Proven global tools include: **(1) Legal Minimum Mesh & Hook Rules**; **(2) Seasonal Closures** protecting swollen egg-bearing mothers during peak rainy spawning; **(3) Fishing Gear Limits & Vessel Licensing** capping total fleet effort below MSY; **(4) Sanctuaries (No-Take MPAs)** exporting giant spillover fish outward to surrounding canoe fishers; and **(5) Scaling Aquaculture** so market demand shifts peacefully away from stressed wild rivers!',
        ],
      },
    ],
    typesList: [
      { name: 'Growth & Recruitment Overfishing', description: 'Harvesting juvenile fry prematurely (Growth) until spawning adult numbers collapse entirely (Recruitment).', example: 'Declining Nile Perch average size from 15 kg down to 0.4 kg across overfished basins!' },
      { name: 'Chemical & Explosive Poaching', description: 'Toxic agro-insecticides, plant poisons, and underwater blasts destroying whole aquatic food webs.', example: 'Dead floating frogs, snails, and poisoned creek water killing livestock downstream!' },
      { name: 'Bycatch & Discard Waste', description: 'Dumping dead non-target juvenile fish overboard from non-selective shrimping trawlers.', example: 'Fitting Bycatch Reduction Devices (BRD) inside Nigerian shrimp trawls cuts trash fish waste!' },
    ],
    characteristics: [
      'Early warning signs of overfishing: smaller average fish lengths, longer fuel hours per basket caught, and vanishing top predators!',
      'Toxic chemical-caught fish rot mushily inside hours, smell faintly chemical, and risk acute human food poisoning.',
      'Community-policed closed seasons (*like Argungu’s protected pool!*) enforce far better compliance than distant police alone.',
      'Aquaculture reduces pressure directly on wild inland and coastal fish populations.',
    ],
    advantages: [
      'Maintaining harvests at or just below **MSY** guarantees high, steady fisherman incomes permanently.',
      'Clean non-toxic harvesting fetches top supermarket/export prices and protects public consumer safety.',
      'No-take sanctuaries restore trophy giant breeders whose eggs replenish distant open fishing grounds!',
    ],
    disadvantages: [
      'Strict closed seasons or mesh bans cause short-term income pinches for poor daily canoe families unless paired with alternative jobs.',
      'Patrolling vast remote Niger Delta creeks or open 200-NM Atlantic oceans costs heavy fuel and navy vigilance.',
      'Poverty and corrupt bribes tempt desperate fishers back to cheap mosquito-net seines.',
    ],
    table: {
      title: 'Fishery Conservation Measures & Exact Biological Impact',
      headers: ['Management Control', 'How It Works', 'Primary Stock Benefit'],
      rows: [
        ['Minimum Mesh / Size Limit', 'Allows young juveniles to swim cleanly out of nets', 'Stops Growth Overfishing; protects first spawning!'],
        ['Closed Spawning Season', 'Suspends harvesting during peak egg-laying weeks', 'Protects gravid mothers & fragile fry nurseries'],
        ['Gear / Boat Licensing Quota', 'Caps number & horsepower of licensed vessels', 'Keeps total catch sustainably below MSY ceiling'],
        ['Ban Poison & Explosives', 'Arrests chemical/dynamite poachers; checks markets', 'Saves aquatic food webs, eggs & human consumers!'],
      ],
    },
    diagram: {
      title: 'MSY Bell Curve: Underfishing → Maximum Sustainable Yield → Overfishing Collapse',
      ascii:
        '  Annual Catch\n' +
        '      ▲           ****** (MSY Peak: Max Safe Long-Term Yield!)\n' +
        '      │        ***      ***\n' +
        '      │     ***            ***  ◄── OVERFISHING ZONE (More Boats = LESS Fish!)\n' +
        '      │  ***                  ***\n' +
        '      └─────────────────────────────► Fishing Effort (Boats / Nets)',
      description: 'Classic fisheries production curve demonstrating how adding excessive boats past MSY actually shrinks total catches.',
    },
    workedExamples: [
      {
        problem: 'A river cooperative discovers fishers are catching **500 tonnes/year** using 80 boats—yet adding 40 MORE boats drops annual catch down to **390 tonnes/year** of tiny fingerlings! Explain this paradox using the **MSY Curve**.',
        steps: [
          'The river crossed past its **Maximum Sustainable Yield (MSY)** peak into the **Overfishing Zone**!',
          'Too many boats stripped both fast-growing juveniles (**Growth Overfishing**) and parent spawners (**Recruitment Overfishing**) before they could replenish!',
          'Cutting boat effort gently back toward optimum + widening mesh sizes restores biomass so annual yield climbs cleanly back up toward 500 tonnes while cutting fuel costs!',
        ],
        answer: 'Crossing past **MSY** depletes spawners and juveniles so harder effort actually yields LESS total fish; cut effort + enforce larger meshes!',
      },
      {
        problem: 'State THREE clues market buyers can inspect to suspect a batch of fresh catfish/tilapia was poached illegally with **Gamalin pesticide** rather than caught normally.',
        steps: [
          '1) Faint **kerosene/pesticide odour** lingering inside gill covers (missing normal clean seaweed/fresh-mud smell).',
          '2) Unusually **pale/bleached or slimy frayed gills** despite zero hook wounds or net-mark bruises anywhere on skin.',
          '3) Soft **mushy flesh** detaching early from ribs plus swollen clouded eyes.',
        ],
        answer: 'Chemical odour inside gills, bleached/chemical-burned gills without net marks, and weirdly soft mushy meat—reject immediately!',
      },
    ],
    keyPoints: [
      '**MSY (Maximum Sustainable Yield)** marks the maximum wild catch sustainable forever without shrinking breeding stock.',
      '**Growth Overfishing** wastes weight by harvesting tiny babies; **Recruitment Overfishing** wipes out breeding parents fatally.',
      'Chemical poisons (*Gamalin-20*), dynamite, and mosquito-net seines destroy entire ecosystems and poison people.',
      'Minimum mesh sizes, closed spawning seasons, vessel caps, MPAs, and community co-management keep wild fish thriving.',
      'Scaling responsible **Aquaculture** relieves severe harvest pressure off Nigeria’s overfished wild waters.',
    ],
    topicSummary:
      'Responsible fishing safeguards Nigeria’s wild rivers and Atlantic seas permanently by obeying MSY limits, enforcing mesh and seasonal rules, banning toxic poaching, and expanding sustainable aquaculture.',
    practiceQuestions: [
      { question: 'Differentiate Growth Overfishing from Recruitment Overfishing.', answer: 'Growth Overfishing harvests small young fish before full weight gain; Recruitment Overfishing depletes adult spawners so badly that babies cannot replace losses.', explanation: 'Recruitment Overfishing risks total species collapse!' },
      { question: 'Give THREE dangerous effects of fishing with Gamalin-20 pesticide.', answer: 'Kills eggs/fry/plankton indiscriminately, contaminates village drinking water downstream, and poisons consumers eating contaminated flesh.', explanation: 'Strictly criminal under Nigerian fisheries law!' },
      { question: 'How does setting a Closed Season during peak rainy months rescue river catches?', answer: 'Protects swollen egg-bearing female fish while they migrate and spawn peacefully across flooded nurseries.', explanation: 'Dramatically multiplies young fry survival!' },
      { question: 'Define Maximum Sustainable Yield (MSY).', answer: 'The highest annual wild fish tonnage harvested indefinitely without depleting remaining spawning stocks below replacement.', explanation: 'Operating slightly below MSY builds an extra safety cushion against drought/storms!' },
      { question: 'Why is community involvement ("Sarkin Ruwa" / local unions) vital for enforcing mesh laws?', answer: 'Local fishers police their own rivers daily far more effectively and peacefully than occasional distant government inspectors.', explanation: 'Shared stewardship builds long-term compliance.' },
      { question: 'Suggest ONE constructive alternative job path for seasonal fishermen during a 2-month Closed Season.', answer: 'Operating backyard tarpaulin/cage aquaculture, repairing nets, smoking farmed fish, or running boat ecotours.', explanation: 'Alternative incomes stop desperate poaching!' },
    ],
  },
  {
    id: 'sss-fisheries-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'First Term',
    order: 8,
    title: 'Aquaculture Site Selection',
    summary: 'Choosing Winning Fish-Farm Land: Soil Clay Ribbon Test, Perennial Water Quantity/Quality, Topography Drainage Slope, Flood Safety, Security & Market Proximity.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Never buy cheap land for a fish farm just because the bushes look green in August! Every experienced aquaculturist knows **90% of chronic earthen pond headaches happen BEFORE a single shovel touches ground**—picking porous sand that swallows water, dry seasonal streams that vanish in February, or low valley bottoms submerged by October floods. Master **Aquaculture Site Selection** first!',
    definitions: [
      { term: 'Soil Permeability & Clay Ribbon Test', meaning: 'Field squeeze-and-roll soil test confirming sufficient impervious **clay (`≥ 30%`)** so earthen pond floors hold water cleanly without expensive concrete sealing!' },
      { term: 'Perennial Water Source', meaning: 'Reliable clean water available **365 days/year** (deep borehole, spring, unpolluted year-round river, or stream) free from pesticides, oil slicks, and heavy silt.' },
      { term: 'Gravity Flow Topography', meaning: 'Gentle **1%–2% terrain slope** allowing fresh inlet water to enter ponds high and dirty outlet water to drain freely down into an adjacent valley—**zero costly diesel pumping**!' },
      { term: '100-Year Floodplain Line', meaning: 'Historical peak river flood height above which dikes MUST stand so violent storms never wash expensive fish away!' },
      { term: 'Environmental Impact & Proximity Check', meaning: 'Evaluating road accessibility for heavy feed trucks, market distance for live sales, electricity availability, and neighbourhood security.' },
    ],
    formulas: [
      { label: 'Pond Seepage Water Budget Requirement', expression: 'Required Water Supply  =  Initial Pond Fill + Daily Evaporation Loss (5–10 mm/day) + Seepage + Exchange Flow', notes: 'Ensure borehole/stream dry-season flow in **March** comfortably exceeds peak evaporation + water-change demand!' },
      { label: 'Simple Pit Percolation Test Rule', expression: 'Dig 1 m Pit → Soak 24h → Refill → If Water Drops < 2–3 cm/24h = GOOD CLAY!;   Drops Rapidly = SANDY LEAK!', notes: 'Always dig test pits across **multiple corners** of the plot—subsoil layers shift suddenly!' },
    ],
    sections: [
      {
        heading: 'Three Make-or-Break Technical Pillars: Water, Soil & Slope',
        paragraphs: [
          'Evaluate sites ruthlessly across **Water → Soil → Slope**: **(1) Water**: Check *both* **quantity in driest March** AND **laboratory purity** (`pH 6.5–8.5`, low iron, zero upstream herbicide/factory effluent!). For urban concrete/tarpaulin farms, test borehole yield (`≥ 2,000–5,000 L/hour`) reliably first. **(2) Soil**: For earthen ponds, scoop subsoil at `0.5–1.5 m` depth, wet slightly, and squeeze: true **Clay-Loam / Sandy-Clay** moulds into a tight non-crumbling ball and rolls into a slick **4–5 cm ribbon** without snapping, whereas gritty **Sand** crumbles flat instantly!',
          '**(3) Topography**: Flat valley bottoms drain terribly (forcing diesel pump bills forever!), while steep hills demand giant expensive walls holding tiny puddles! Hunt for gentle **1%–2% sloping land** beside an unflooded stream so water glides through every pond cleanly by free gravity.',
        ],
      },
      {
        heading: 'Accessibility, Security, Flooding & Neighbouring Land Risks',
        paragraphs: [
          'Even perfect clay and crystal water fail if 10-tonne feed trailers sink in mud two kilometres from the gate—demand **all-weather motorable road access**, proximity to active live-fish markets (cutting transport deaths!), and **zero pesticide crop-spraying drift** from uphill cassava/rice neighbours! Always interview village elders specifically about **peak rainy-season floodwater heights** over the past 20 years, clear heavy tree roots cleanly before earthwork, and inspect security against two-legged poachers!',
        ],
      },
    ],
    typesList: [
      { name: 'Earthen Farm Ideal Profile', description: 'Clay-loam subsoil (≥30% clay), 1–2% gentle slope, perennial unpolluted stream, safely above flood lines.', example: 'Saves millions on concrete and runs cheap gravity water exchange!' },
      { name: 'Urban Borehole Tank Site Profile', description: 'Any firm level drained yard (even sandy!) paired with high-yield borehole, solar/grid power, and drain soakaway.', example: 'Uses concrete/tarpaulin vats cleanly near premium urban buyers!' },
      { name: 'Avoided Red-Flag Sites', description: 'Peat swamps, toxic acid-sulphate muds, deep sand quarries, seasonal creeks, or factory-polluted streams.', example: 'Leads straight to leaking dikes, dead low-pH fry, and bankruptcy!' },
    ],
    characteristics: [
      'NEVER judge earthen pond soil from surface 10 cm topsoil—dig **1.5 m deep test holes** right down to pond floor level!',
      'Confirm dry-season water quantity in **February/March**, NOT peak flood September!',
      'Check uphill neighbours: poultry runoff boosts blooms mildly, yet herbicide/textile factory waste wipes out ponds overnight.',
      'Good cell signal, watchman quarters, and perimeter fencing protect profitable midnight-vulnerable farms cleanly.',
    ],
    advantages: [
      'Picking clay-loam with 1–2% gravity slope cuts construction AND daily diesel pumping expenses permanently.',
      'Proximity to motorable roads and bustling live-fish markets keeps transport stress and spoilage minimal.',
      'Pre-testing water pH, iron, and dry-season yield prevents multimillion-Naira stranded ghost structures.',
    ],
    disadvantages: [
      'Prime clay-waterfront road-facing sites cost notably more per hectare near big cities.',
      'Thick dense forest timber costs heavy bulldozer hours to de-stump completely before digging.',
      'Skipping professional soil/water lab checks risks catastrophic hidden sand lenses underground.',
    ],
    table: {
      title: 'Site Selection Scorecard: Earthen Pond vs. Concrete/Tarpaulin Yard',
      headers: ['Site Factor', 'Earthen Farm Requirement', 'Concrete / Tarpaulin Tank Requirement'],
      rows: [
        ['Soil Texture', 'Crucial: ≥30% Clay-loam (non-leaking)', 'Firm level load-bearing base (sand OK!)'],
        ['Terrain Slope', 'Gentle 1%–2% for gravity drain', 'Nearly flat level slab with clear drain channel'],
        ['Water Source', 'Perennial clean stream / high-yield borehole', 'Reliable clean borehole + storage overhead tanks'],
        ['Flood Safety', 'Dike crests well above 20-year high flood', 'Raised yard slab safe from storm backflow'],
      ],
    },
    diagram: {
      title: 'Gravity-Fed Pond Siting Slope & Soil Pit Test',
      ascii:
        '  GRAVITY-FLOW SITE PROFILE                      FIELD SOIL SQUEEZE TEST\n' +
        '  [High Clean Stream] ──► [Pond 1]                 • Crumbles gritty?  ─► SAND (Leaks!)\n' +
        '                             └──► [Pond 2]         • Smooth firm ball  ─► CLAY-LOAM (Ideal!)\n' +
        '                                     └──► [Drainage Valley — Zero Pumping Cost!]',
      description: 'Ideal gentle slope harnessing natural gravity intake and drainage alongside the quick field soil squeeze test.',
    },
    workedExamples: [
      {
        problem: 'An investor inspects two cheap riverside plots in August:\n• **Plot A**: Lush green valley flat covered in bamboo right beside a wide river, silky sandy subsoil (`80% sand`), and water marks 1 m high up palm trunks.\n• **Plot B**: Gentle 1.5% grassy slope 150 m away from a year-round spring, sticky clay-loam at 1.2 m depth, gravel road access. Which wins and WHY?',
        steps: [
          'Reject **Plot A** decisively for THREE fatal red flags: (1) `80% sand` leaks completely, (2) high flood-marks on palms prove violent seasonal river inundation washing ponds away, and (3) flat valley cannot gravity-drain!',
          'Choose **Plot B**: sticky clay-loam holds earthen water naturally, `1.5%` gentle slope feeds and drains cleanly by gravity, flood-safe elevation protects fish, and gravel access keeps feed trucks rolling year-round!',
        ],
        answer: 'Select **Plot B** (clay-loam, 1.5% gravity slope, flood-safe, gravel road); **Plot A** is a flood-prone leaky sand trap!',
      },
      {
        problem: 'A farmer digs a **1 m test pit** on his proposed pond floor, saturates walls 24 hours, refills it to 80 cm, and measures **78.5 cm** remaining next morning (`1.5 cm` drop). Is this site watertight enough for earthen ponds?',
        steps: [
          'Daily drop = `80 cm − 78.5 cm` = **1.5 cm / 24 hours** (well below the strict **2–3 cm/day ceiling**, covering tiny normal surface evaporation!).',
          'Confirmed low-permeability clay-rich subsoil—safe for earthen pond excavation without costly HDPE plastic liners!',
        ],
        answer: '**YES**—1.5 cm/day loss lies comfortably inside safe seepage limits, confirming good watertight clay subsoil!',
      },
    ],
    keyPoints: [
      'The three unbreakable site pillars are **Perennial Clean Water**, **Impervious Clay Soil (earthen ponds)**, and **Gentle 1–2% Gravity Slope**.',
      'Always test water yield in the driest **February/March** season and verify river flood lines from local elders.',
      'Verify subsoil at **1–1.5 m depth** using the **Ball/Ribbon Squeeze Test** and **24-hour Pit Percolation Check**.',
      'Keep farms safe from uphill pesticide drift, factory effluent, theft isolation, and impassable muddy roads.',
      'Urban sandy yards succeed profitably too by switching cleanly to **Concrete or Tarpaulin Tanks** fed by boreholes!',
    ],
    topicSummary:
      'Disciplined site selection—checking perennial clean water, clay retention, gravity drainage slope, flood safety, and market access—eliminates costly construction blunders before excavation starts.',
    practiceQuestions: [
      { question: 'Why is a 1%–2% gentle slope superior to completely dead-flat land for earthen ponds?', answer: 'It lets fresh water flow into upper ponds and drain dirty bottom water cleanly out to lower valleys by free gravity without diesel pumps!', explanation: 'Saves massive lifelong pumping expenses!' },
      { question: 'Describe how to perform the simple Field Clay Squeeze Test on farm subsoil.', answer: 'Dig to 1 m depth, moisten a handful slightly, roll/squeeze into a firm ball and toss gently: clay-loam stays intact and forms a slick ribbon without crumbling like sand.', explanation: 'Quick free check before calling expensive bulldozers!' },
      { question: 'Give TWO reasons why planting a pond inside a low seasonal flood zone is disastrous.', answer: 'Peak floods overflow walls washing entire harvests away while introducing wild predatory fish and murky toxic runoff.', explanation: 'Never build earthen dikes below historical high-water tree marks!' },
      { question: 'What crucial water facts must you test at a new farm borehole BEFORE stocking?', answer: 'Dry-season hourly flow yield, pH (`6.5–8.5`), dissolved iron/heavy metals, and zero toxic chemical pollution.', explanation: 'High acidic iron stains gills rusty brown and kills fry!' },
      { question: 'Why does proximity to motorable roads and urban live markets affect fish farm survival?', answer: 'Heavy 20-tonne feed bags arrive cheaply without mud delays, while delicate live table fish reach buyers rapidly with minimal transport mortality.', explanation: 'Remote bad roads eat away farm profits fast.' },
      { question: 'Can a farmer build a successful catfish farm on dry pure coastal sand? Explain how!', answer: 'YES—by constructing above-ground lined Concrete or Tarpaulin tanks supplied cleanly by a dedicated borehole instead of digging unlined earthen holes!', explanation: 'Modern tank tech adapts to sandy urban spaces effortlessly.' },
    ],
  },
];
