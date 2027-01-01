import type {ExtraSubjectTopic} from '../../types';

export const AGRIC_TEXTBOOK_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-agric-soil-formation',
    levelId: 'jss',
    subjectId: 'ng-agric',
    term: 'First Term',
    order: 3,
    title: 'Soil Formation, Profile & Types',
    summary:
      'Meaning and composition of soil, the five factors of soil formation, physical/chemical/biological weathering, soil profile horizons (O, A, B, C, R), comparison of sandy, clay, and loamy soils, and causes of soil degradation.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Soil is the loose upper layer of the earth’s crust in which plants grow and anchor their roots. Almost all the food we eat in Nigeria—yam, cassava, maize, rice, beans, groundnut, cocoa, oil palm, and vegetables—depends directly on healthy soil. Soil does not appear overnight; it forms very slowly over hundreds and thousands of years as solid rocks break down under rain, heat, wind, roots, and tiny soil organisms.\n\nA good agricultural soil is made up of four main components mixed together: about 45% mineral particles (sand, silt, and clay from weathered rock), 25% soil water (containing dissolved mineral salts), 25% soil air (providing oxygen for roots and microbes), and 5% organic matter (humus from dead plants and animals). Understanding how soil forms, what its vertical layers look like, and how sandy, clay, and loamy soils behave helps farmers choose the right crops, improve fertility, and stop erosion.',
    definitions: [
      {
        term: 'Soil',
        meaning:
          'The unconsolidated (loose) uppermost layer of the earth’s surface formed from weathered rocks and decayed organic matter, capable of supporting plant growth.',
      },
      {
        term: 'Weathering',
        meaning:
          'The gradual physical disintegration and chemical decomposition of solid parent rocks into smaller mineral particles that form soil.',
      },
      {
        term: 'Parent Material',
        meaning:
          'The original solid bedrock or transported sediment from which the mineral particles of a particular soil are formed.',
      },
      {
        term: 'Humus',
        meaning:
          'Dark-brown or black, fully decayed organic matter derived from dead leaves, roots, and animal remains; it binds soil particles, holds water, and supplies plant nutrients.',
      },
      {
        term: 'Soil Profile',
        meaning:
          'A vertical cross-section cut from the ground surface down to the unweathered bedrock, showing the distinct horizontal layers (horizons) of the soil.',
      },
      {
        term: 'Soil Horizon',
        meaning:
          'A distinct horizontal layer within a soil profile that differs from layers above and below it in colour, texture, structure, depth, and organic content.',
      },
      {
        term: 'Leaching',
        meaning:
          'The downward washing of soluble mineral nutrients (such as nitrates and calcium) out of the topsoil into deeper layers by percolating rainwater.',
      },
      {
        term: 'Soil Texture',
        meaning:
          'The relative proportion of sand, silt, and clay mineral particles present in a soil sample, determining how gritty, smooth, or sticky it feels.',
      },
      {
        term: 'Porosity',
        meaning:
          'The total volume of air and water spaces (pores) between soil particles; it controls drainage, aeration, and root movement.',
      },
      {
        term: 'Capillarity',
        meaning:
          'The upward movement of water through tiny pore spaces in the soil from the damp subsoil toward the surface roots, strongest in clay and weakest in coarse sand.',
      },
    ],
    formulas: [
      {
        label: 'Ideal Loam Soil Composition (by volume)',
        expression: '45% Mineral + 25% Water + 25% Air + 5% Organic Matter (Humus)',
        notes: 'Water and air share the 50% pore space and fluctuate after rainfall or dry spells.',
      },
      {
        label: 'Percentage of Water in Soil',
        expression: '% Water = (Mass of water lost on oven-drying ÷ Mass of fresh soil) × 100',
        notes: 'Heat fresh soil gently at 105°C–110°C until mass is constant; do not burn humus.',
      },
      {
        label: 'Percentage of Humus (Organic Matter)',
        expression: '% Humus = (Mass lost on strong heating ÷ Mass of dry soil) × 100',
        notes: 'Ignite the oven-dried sample over a Bunsen flame until smoke stops.',
      },
    ],
    sections: [
      {
        heading: 'The Five Factors of Soil Formation (CLORPT)',
        paragraphs: [
          'Soil scientists group the five natural factors controlling how fast soil forms and what kind of soil results under the memory word CLORPT: Climate, Living Organisms, Relief (Topography), Parent Material, and Time.',
        ],
        bullets: [
          'Parent Material: Determines initial mineral composition, colour, texture, and pH. Granite and sandstone usually weather into sandy, acidic soils; basalt and limestone yield darker, finer, more fertile clay-rich soils.',
          'Climate (Rainfall and Temperature): High rainfall speeds up chemical weathering and leaching (common in southern Nigeria, producing acidic laterite soils), while hot days and cool nights cause rocks to crack by expansion and contraction (common in northern Nigeria).',
          'Living Organisms (Biota): Earthworms, termites, ants, and burrowing rodents aerate and mix soil layers. Bacteria and fungi decompose dead leaves into humus. Plant roots split rocks apart mechanically and protect topsoil from erosion.',
          'Relief (Topography / Slope): Steep hill slopes lose weathered particles rapidly to runoff, leaving thin, stony soils. Flat valleys and river floodplains accumulate deep, fertile, dark alluvial soils (such as along the Niger and Benue valleys).',
          'Time: Soil formation is slow—it can take 200 to 1,000 years to form just 2.5 cm of fertile topsoil. Older soils show well-developed, deeper horizons than young soils on fresh floodplains.',
        ],
      },
      {
        heading: 'Types of Rock Weathering',
        paragraphs: [
          'Before plants can grow on bare rock, the rock must first be broken down into mineral fragments by weathering. Weathering occurs in three distinct ways that often work side by side:',
        ],
        bullets: [
          'Physical (Mechanical) Weathering: Breaks rock into smaller pieces without changing its chemical makeup. Driven by temperature changes (exfoliation/onion-skin peeling), water freezing in cracks, flowing rivers, wind abrasion, and gravity.',
          'Chemical Weathering: Alters the mineral composition of rocks using water, oxygen, and weak acids. Examples include carbonation (rainwater + CO₂ forms weak carbonic acid that dissolves limestone), oxidation (iron minerals react with oxygen to form reddish-brown rust/laterite), hydrolysis (water breaks down feldspar into clay), and solution (water dissolves rock salts).',
          'Biological Weathering: Caused by living things. Growing tree roots push into rock cracks and wedge them apart; lichens and mosses secrete weak organic acids that dissolve rock surfaces; termites, earthworms, and human farming/mining break rock and mix soil.',
        ],
      },
      {
        heading: 'Soil Profile Horizons (O, A, B, C, and R)',
        paragraphs: [
          'When you dig a deep pit for a well, borehole, or road cutting, you can clearly see horizontal bands of different colours and textures from top to bottom. This vertical slice is called a soil profile, and each band is a horizon.',
          'Knowing the horizons matters to farmers because crops feed mainly in the O and A horizons (topsoil), deep-rooted trees reach water in the B horizon (subsoil), and construction engineers look down to the firm C and R horizons for solid building foundations.',
        ],
      },
      {
        heading: 'Detailed Comparison of Sandy, Clay, and Loamy Soils',
        paragraphs: [
          'Soil mineral particles are grouped by diameter: Sand (0.05–2.0 mm, feels gritty), Silt (0.002–0.05 mm, feels smooth/silky like flour), and Clay (below 0.002 mm, feels sticky when wet and hard when dry). Depending on which particle dominates, agricultural soils fall into three main classes:',
        ],
        bullets: [
          'Sandy Soil: Contains over 70% sand particles. Large pore spaces allow rain to drain rapidly, washing away nutrients (high leaching). It warms up quickly and is very easy to dig, making it good for groundnut, watermelon, carrot, and cassava where drainage is critical—but it dries out fast and lacks humus.',
          'Clay Soil: Contains over 40% fine clay particles. Tiny pore spaces hold plenty of water and dissolved minerals, but drain poorly and easily become waterlogged in heavy rain. It is sticky and heavy to hoe when wet, cracks hard when dry, and suits swamp rice, sugarcane, and cocoyam.',
          'Loamy Soil: A balanced mixture (roughly 40% sand, 40% silt, and 20% clay) plus rich humus. It holds enough water without waterlogging, stays well aerated for roots, releases nutrients steadily, and crumbles easily under a hoe. It is the best all-round soil for maize, yam, tomato, pepper, cocoa, and vegetables.',
        ],
      },
      {
        heading: 'Soil Testing & Simple Improvement Methods',
        paragraphs: [
          'Farmers do not have to abandon poor sandy or clay soil. Simple, affordable Nigerian farming practices steadily upgrade soil structure and fertility:',
        ],
        bullets: [
          'Improving Sandy Soil: Add plenty of compost, poultry droppings, or farmyard manure to bind loose sand grains and hold water; apply organic mulch (dry grass) to cut evaporation; plant cover crops like mucuna or cowpea.',
          'Improving Clay Soil: Dig drainage ditches/raised beds to remove excess water; mix in coarse organic matter (compost, rice husks) to open pore spaces; apply agricultural lime if the clay is strongly acidic.',
          'Ribbon / Feel Test in the Field: Wet a handful of soil and roll it between your palms. Sandy soil falls apart and feels gritty; clay soil rolls into a long smooth ribbon that bends without cracking; loamy soil forms a soft ball that breaks gently when pressed.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Sandy Soil',
        description:
          'Coarse-textured soil dominated by large sand grains (>70%), with large air spaces, rapid drainage, low water holding capacity, and poor nutrient retention.',
        example: 'Coastal soils of Lagos/Rivers and dry savanna soils suitable for groundnut, millet, and watermelon.',
      },
      {
        name: 'Clay Soil',
        description:
          'Fine-textured soil dominated by tiny flat clay particles (>40%), heavy and sticky when wet, hard and cracked when dry, with high water and mineral retention but poor aeration.',
        example: 'River floodplain fadama clays ideal for swamp rice, sugarcane, and pottery.',
      },
      {
        name: 'Loamy Soil',
        description:
          'Well-balanced mixture of sand (≈40%), silt (≈40%), and clay (≈20%) enriched with humus, combining good drainage, steady moisture, rich aeration, and high fertility.',
        example: 'Dark forest and savanna farmland ideal for yam, maize, cassava, cocoa, tomatoes, and leafy vegetables.',
      },
      {
        name: 'Silty Soil',
        description:
          'Medium-fine soil dominated by smooth, flour-like silt particles deposited along river valleys; holds moisture well and is moderately fertile, though easily compacted or eroded by heavy rain.',
        example: 'Alluvial bank deposits along the Niger and Benue rivers.',
      },
    ],
    characteristics: [
      'Forms continuously but slowly through weathering of bedrock combined with accumulation of organic matter.',
      'Contains four interdependent phases: solid mineral particles (45%), air (25%), water (25%), and humus (5%).',
      'Displays a layered vertical profile (O → A → B → C → R) where colour gets lighter and organic matter decreases with depth.',
      'Acts as a living ecosystem teeming with earthworms, termites, nitrogen-fixing bacteria, fungi, and nematodes.',
      'Has distinct physical properties (texture, structure, porosity, capillarity, colour) and chemical properties (pH, nutrient ions).',
    ],
    advantages: [
      'Sandy Soil: Very easy to till with a simple hoe; warms quickly; drains excess rainwater immediately so roots rarely rot.',
      'Clay Soil: Holds high reserves of water and mineral salts against leaching; supports swamp rice and dry-season moisture crops; useful for bricks and pottery.',
      'Loamy Soil: Combines ideal drainage, aeration, moisture retention, and humus fertility; resists erosion better than sand; supports the widest range of Nigerian food and cash crops.',
      'Rich Soil Profile (Deep A & B Horizons): Gives tall tree crops (cocoa, oil palm, mango) firm anchorage and deep water access during harmattan.',
    ],
    disadvantages: [
      'Sandy Soil: Loses water and soluble nutrients rapidly by leaching; dries out quickly during dry spells; low natural fertility without heavy manuring.',
      'Clay Soil: Becomes waterlogged in heavy rain, starving roots of oxygen; very sticky to plough when wet and rock-hard when dry; cracks can tear fine roots.',
      'Shallow / Eroded Profiles: Roots hit hard bedrock early, causing poor crop growth, lodging in wind, and quick drought stress.',
    ],
    causes: [
      'Water and Wind Erosion: Heavy tropical rain washes uncovered topsoil downhill; harmattan winds blow loose dry sand away on bare farms.',
      'Deforestation & Bush Burning: Clearing trees and setting dry bush ablaze destroys protective leaf cover, kills beneficial earthworms and microbes, and burns off humus.',
      'Overgrazing: Too many cattle, goats, or sheep feeding repeatedly on one field strip grass down to bare roots and compact the soil with hooves.',
      'Continuous Cropping & Monocropping: Planting the same heavy-feeding crop (like maize) on one plot year after year without fallowing, rotation, or manure drains nutrients.',
      'Leaching & Acidification: Heavy rainfall washes calcium and magnesium downwards, leaving topsoil acidic and less fertile; overuse of ammonium fertilizers can worsen acidity.',
    ],
    effects: [
      'Sharp drop in crop yields, smaller tubers/grains, and rising food prices for families.',
      'Formation of deep gullies (such as gully erosion in parts of Anambra, Imo, Abia, and Enugu) that destroy farms, roads, and houses.',
      'Silting and muddying of rivers, streams, and dams, harming fish populations and clean water supply.',
      'Loss of soil moisture and desertification creeping further south in arid northern states.',
      'Higher production costs as farmers are forced to buy more inorganic fertilizers to replace lost topsoil nutrients.',
    ],
    table: {
      title: 'Soil Profile Horizons (Top to Bottom)',
      headers: ['Horizon', 'Common Name', 'Colour & Composition', 'Biological Activity', 'Agricultural Value'],
      rows: [
        [
          'O Horizon',
          'Organic / Litter Layer',
          'Dark brown/black; fresh fallen leaves, twigs, animal droppings, and rotting humus.',
          'Very high (fungi, bacteria, millipedes, ants).',
          'Feeds topsoil with nutrients and shields soil from direct rain impact.',
        ],
        [
          'A Horizon',
          'Topsoil (Zone of Leaching)',
          'Dark brown; rich mix of weathered minerals and humus; loose crumbly structure.',
          'Highest (dense crop roots, earthworms, microbes).',
          'Most important layer for farming; supplies air, water, and nutrients to crops.',
        ],
        [
          'B Horizon',
          'Subsoil (Zone of Accumulation)',
          'Reddish-brown, yellow, or orange; denser clay, iron oxides, and leached minerals; little humus.',
          'Moderate to low (deep taproots of trees).',
          'Stores moisture and leached minerals; anchors large trees (cocoa, oil palm).',
        ],
        [
          'C Horizon',
          'Weathered Parent Material',
          'Pale, grey, or mottled; large broken rock fragments mixed with coarse grit; almost no humus.',
          'Very low or none.',
          'Gradually weathers to supply fresh minerals for the layers above.',
        ],
        [
          'R Horizon',
          'Unweathered Bedrock',
          'Hard, solid, continuous parent rock (granite, sandstone, limestone).',
          'None.',
          'Determines long-term soil type and supports building foundations.',
        ],
      ],
    },
    tables: [
      {
        title: 'Comparison of Sandy, Clay, and Loamy Soil Properties',
        headers: ['Property', 'Sandy Soil', 'Clay Soil', 'Loamy Soil'],
        rows: [
          ['Dominant Particle', 'Sand (>70%), coarse grains', 'Clay (>40%), tiny flat grains', 'Balanced (~40% sand, 40% silt, 20% clay)'],
          ['Feel When Wet', 'Gritty; does not stick or form ribbon', 'Smooth, very sticky; forms long ribbon', 'Soft, slightly gritty; forms loose ball'],
          ['Pore Space & Aeration', 'Large pores; excellent aeration', 'Tiny pores; poor aeration when wet', 'Mixed pores; good aeration'],
          ['Drainage & Water Holding', 'Very fast drainage; dries quickly', 'Very slow drainage; waterlogs easily', 'Moderate drainage; retains enough moisture'],
          ['Capillarity', 'Very low', 'Very high', 'Moderate'],
          ['Nutrient Retention (Fertility)', 'Low (heavy leaching of nutrients)', 'High (holds mineral ions well)', 'High (rich humus + balanced minerals)'],
          ['Workability (Tillage)', 'Very light and easy to hoe', 'Heavy/sticky when wet; cracks hard when dry', 'Easy to dig and crumbles nicely'],
          ['Best Nigerian Crops', 'Groundnut, millet, watermelon, carrot, cassava', 'Swamp rice, sugarcane, cocoyam', 'Yam, maize, tomato, pepper, cocoa, vegetables'],
        ],
      },
    ],
    diagram: {
      title: 'Vertical Soil Profile Cross-Section & Soil Type Comparison',
      ascii:
        'SURFACE  ~~~~~~~~~~~~~~~~~~~  Grass / Crop Stems\n' +
        '  [ O ]  :::::: leaves :::::  Organic litter & humus (0–5 cm)\n' +
        '  [ A ]  #### dark loam ####  Topsoil — main root zone (5–30 cm)\n' +
        '  [ B ]  ==== red clay  ====  Subsoil — leached minerals (30–100 cm)\n' +
        '  [ C ]  /\\/\\ rock chips /\\/  Weathered parent rock (100–150 cm)\n' +
        '  [ R ]  ███████████████████  Solid bedrock (150 cm+)\n\n' +
        'Soil Type Comparison (Water Retention vs Drainage):\n' +
        '  Sandy  ->  Large pores  | Fast drainage  | Low humus  | Groundnut, Millet\n' +
        '  Loamy  ->  Mixed pores  | Balanced flow  | Rich humus | Yam, Maize, Cocoa\n' +
        '  Clay   ->  Tiny pores   | Slow drainage  | Sticky wet | Rice, Sugarcane',
      description:
        'Notice how colour lightens and organic matter drops from O down to R. Below the profile, compare sandy, loamy, and clay soils side by side by pore size, drainage speed, and best crops.',
    },
    workedExamples: [
      {
        problem:
          'A student weighs 50 g of fresh garden soil. After gentle drying in an oven at 105°C until mass stays constant, the dry soil weighs 40 g. Calculate the percentage of water in the soil sample.',
        steps: [
          'Mass of fresh soil = 50 g',
          'Mass of oven-dry soil = 40 g',
          'Mass of water lost = 50 g − 40 g = 10 g',
          'Percentage of water = (10 ÷ 50) × 100 = 20%',
        ],
        answer: '20% water',
      },
      {
        problem:
          'Using the 40 g oven-dry soil from Example 1, the student heats it strongly over a Bunsen burner until all smoke stops. The remaining mineral ash weighs 36 g. Calculate the percentage of humus (organic matter) in the dry soil.',
        steps: [
          'Mass of dry soil = 40 g',
          'Mass of soil after burning off humus = 36 g',
          'Mass of humus lost = 40 g − 36 g = 4 g',
          'Percentage of humus = (4 ÷ 40) × 100 = 10%',
        ],
        answer: '10% humus (a fertile, dark loamy soil)',
      },
      {
        problem:
          'A farmer in Benue wants to grow maize and tomatoes, but his field turns sticky and waterlogged after rain and cracks hard in the dry season. Identify the soil type and recommend three practical improvements.',
        steps: [
          'Clues: sticky when wet, waterlogged after rain, cracks hard when dry → this describes heavy clay soil.',
          'Drain excess water by building raised ridges/beds and open drainage channels.',
          'Mix in well-rotted compost, manure, or rice husks to separate clay particles and improve aeration.',
          'Apply lime if a pH test shows the soil is acidic.',
        ],
        answer: 'Clay soil; improve with raised beds/drainage, generous organic matter (compost/rice husks), and liming if acidic.',
      },
    ],
    moralLessons: [
      'Protect soil as a living heritage: avoid reckless bush burning and careless dumping of plastics or engine oil on farmland.',
      'Practice wise stewardship by planting cover crops, mulching, and returning compost to the land rather than exhausting it.',
    ],
    keyPoints: [
      'Ideal soil contains 45% mineral particles, 25% air, 25% water, and 5% organic matter (humus).',
      'Five factors of soil formation (CLORPT): Climate, Living Organisms, Relief (Topography), Parent Material, and Time.',
      'Three weathering types break rock down: Physical (temperature, wind, water), Chemical (oxidation, carbonation, hydrolysis, solution), and Biological (roots, lichens, burrowing animals).',
      'Soil profile horizons run top-to-bottom as O (organic), A (topsoil), B (subsoil), C (weathered rock), and R (solid bedrock).',
      'Loamy soil is the best for general farming because it balances drainage, aeration, moisture, and humus; sandy drains too fast, clay gets waterlogged.',
      'Prevent soil degradation with mulching, cover crops, crop rotation, contour ploughing, tree planting, and avoiding bush burning.',
    ],
    topicSummary:
      'Soil forms slowly from weathered parent rock mixed with humus under the combined action of climate, living organisms, relief, parent material, and time. A vertical soil profile exposes horizons O, A, B, C, and R, with the dark A horizon (topsoil) supplying most plant nutrients and root space. Comparing sandy, clay, and loamy soils explains why loamy soil is ideal for most Nigerian crops, while simple conservation steps such as mulching, composting, drainage, and stopping bush burning prevent erosion and soil degradation.',
    practiceQuestions: [
      {
        question: 'State the four major components of a good agricultural soil and their approximate percentages by volume.',
        answer: 'Mineral particles (45%), soil air (25%), soil water (25%), and organic matter/humus (5%).',
      },
      {
        question: 'List the five factors of soil formation and briefly explain how climate affects soil in Nigeria.',
        answer:
          'Climate, living organisms, relief (topography), parent material, and time. High rainfall in southern Nigeria accelerates chemical weathering and leaching (acidic soils), while strong daily heat changes in northern Nigeria drive physical cracking of rocks.',
      },
      {
        question: 'Differentiate between physical weathering and chemical weathering with one example of each.',
        answer:
          'Physical weathering breaks rock into smaller pieces without changing its minerals (e.g., exfoliation from heating and cooling). Chemical weathering changes the rock’s mineral composition (e.g., carbonation dissolving limestone or oxidation turning iron minerals reddish-brown).',
      },
      {
        question: 'Name the five main horizons of a soil profile in order from the surface downward, and state which horizon is most vital for crop roots.',
        answer: 'O (organic), A (topsoil), B (subsoil), C (weathered parent rock), and R (bedrock). The A horizon (topsoil) is most vital for crop roots.',
      },
      {
        question: 'Give three differences between sandy soil and clay soil.',
        answer:
          'Sandy soil has large particles, drains quickly, and feels gritty with low water retention. Clay soil has tiny particles, drains poorly/waterlogs easily, and feels sticky when wet with high water and nutrient retention.',
      },
      {
        question: 'Why is loamy soil considered the best soil for farming in Nigeria?',
        answer:
          'Loamy soil balances sand, silt, clay, and humus—so it holds adequate moisture without waterlogging, allows air to reach roots, supplies steady nutrients, and is easy to cultivate.',
      },
      {
        question: 'Mention four human activities that cause soil degradation.',
        answer: 'Deforestation, bush burning, overgrazing, continuous monocropping (plus poor drainage or excess chemical use).',
      },
      {
        question: 'A 80 g sample of fresh soil weighs 64 g after oven-drying. What is the percentage of water in the soil?',
        answer: '20%.',
        explanation: 'Water lost = 80 g − 64 g = 16 g. % Water = (16 ÷ 80) × 100 = 20%.',
      },
    ],
  },
  {
    id: 'ng-agric-importance',
    levelId: 'jss',
    subjectId: 'ng-agric',
    term: 'First Term',
    order: 1,
    title: 'Importance of Agriculture in Nigeria',
    summary:
      'Definition and branches of agriculture, how farming supplies food, employment, raw materials, shelter, clothing, and foreign exchange for Nigeria.',
    readMinutes: 12,
    notes: [],
    introduction:
      'Agriculture is the oldest and most essential human occupation in Nigeria. Before oil was discovered in Oloibiri in 1956, agriculture supplied over 70% of Nigeria’s export income through cocoa from the West, groundnut pyramids from the North, and palm oil and rubber from the East and Mid-West. Even today, farming employs more Nigerians than any other sector and puts food on every family table.',
    definitions: [
      {
        term: 'Agriculture',
        meaning:
          'The science, art, and business of cultivating crops and rearing farm animals (including fish and bees) to provide food, raw materials, and income for humans.',
      },
      {
        term: 'Food Crop',
        meaning:
          'A crop grown mainly to be eaten directly by people and households, such as yam, cassava, maize, rice, beans, and vegetables.',
      },
      {
        term: 'Cash Crop',
        meaning:
          'A crop grown primarily to be sold locally or exported abroad for money and foreign exchange, such as cocoa, oil palm, rubber, cotton, and sesame.',
      },
      {
        term: 'Agro-Allied Industry',
        meaning:
          'A factory or processing business that depends directly on agricultural produce as its raw material—such as flour mills, breweries, cocoa factories, and textile mills.',
      },
      {
        term: 'Foreign Exchange',
        meaning:
          'Foreign currency (such as US dollars or pounds) earned by a country when it exports goods like cocoa beans, cashew nuts, ginger, and hides.',
      },
    ],
    sections: [
      {
        heading: 'How Agriculture Supports Nigeria’s Economy',
        paragraphs: [
          'Every person—whether a doctor, banker, trader, teacher, or student—relies on farmers three times a day. Beyond food, agriculture connects to manufacturing, trade, transport, and rural income.',
        ],
        bullets: [
          'Provision of Food: Supplies carbohydrates (yam, garri, rice), proteins (beans, eggs, meat, fish), fats (palm oil, groundnut oil), and vitamins (mango, orange, fluted pumpkin/ugwu).',
          'Employment & Income: Provides jobs for farmers, tractor drivers, extension officers, veterinaries, market traders, and food processors across all 36 states and the FCT.',
          'Industrial Raw Materials: Cotton feeds textile mills; cocoa makes beverages; timber builds furniture and paper; rubber produces tyres; hides and skins become shoes and bags.',
          'Foreign Exchange Earnings: Exporting cashew, cocoa, sesame, ginger, and shea butter brings dollars into Nigeria and reduces over-dependence on crude oil.',
          'Provision of Shelter & Clothing: Timber, bamboo, and thatch build homes, while cotton, wool, and leather clothe people.',
        ],
      },
      {
        heading: 'Main Branches of Agriculture',
        paragraphs: [
          'Modern agriculture extends far beyond hoeing a small backyard plot. It covers several specialized branches that students can study up to university level:',
        ],
        bullets: [
          'Crop Science (Agronomy & Horticulture): Production of field crops, fruits, vegetables, and ornamental flowers.',
          'Animal Science (Livestock Production): Rearing cattle, goats, sheep, pigs, rabbits, and poultry for meat, milk, and eggs.',
          'Fisheries & Aquaculture: Catching and farming catfish, tilapia, and other aquatic life.',
          'Forestry & Wildlife: Planting, protecting, and managing timber forests and national parks such as Yankari and Cross River.',
          'Agricultural Economics & Extension: Farm budgeting, marketing, cooperatives, and training rural farmers in improved methods.',
          'Agricultural Engineering: Designing and maintaining tractors, ploughs, planters, irrigation pumps, and storage silos.',
        ],
      },
    ],
    table: {
      title: 'Key Nigerian Agricultural Raw Materials & Their Industries',
      headers: ['Farm Produce', 'Agro-Allied Industry', 'Finished Products'],
      rows: [
        ['Cocoa beans', 'Confectionery & beverage', 'Milo/chocolate drinks, cocoa butter, sweets'],
        ['Cotton lint', 'Textile mills', 'Cloth, school uniforms, bedding, thread'],
        ['Oil palm fruit', 'Oil & soap factories', 'Cooking oil, soap, margarine, candles'],
        ['Cassava tubers', 'Starch & flour mills', 'Garri, flour, industrial starch, ethanol'],
        ['Timber / Wood', 'Sawmills & paper mills', 'Furniture, doors, roofs, exercise books'],
        ['Cattle hides', 'Leather tanneries', 'Shoes, belts, bags, sofa upholstery'],
      ],
    },
    typesList: [
      {name: 'Food Crop Farming', description: 'Growing staples consumed directly by families across Nigeria.', example: 'Yam, cassava, maize, rice, cowpea.'},
      {name: 'Cash / Export Crop Farming', description: 'Growing industrial/export crops for cash and foreign exchange.', example: 'Cocoa, oil palm, cashew, sesame, cotton.'},
      {name: 'Livestock & Fisheries', description: 'Raising animals and fish for meat, milk, eggs, and hides.', example: 'Poultry, cattle, goats, catfish.'},
      {name: 'Forestry & Wildlife', description: 'Conserving timber reserves, tree crops, and national parks.', example: 'Mahogany, iroko, Cross River, Yankari.'},
    ],
    characteristics: [
      'Employs a larger share of Nigeria’s working population than any other economic sector.',
      'Links rural producers directly with urban agro-allied factories, transporters, and markets.',
      'Strongly influenced by Nigeria’s distinct rainfall zones (rainforest in south, savanna in north).',
    ],
    advantages: [
      'Ensures national food security and steady nutrition for every household.',
      'Diversifies Nigeria’s economy away from over-reliance on crude oil exports.',
      'Creates jobs at every step: farming, processing, packaging, transport, and retail.',
      'Supplies timber, cotton, leather, and starch for clothing, shelter, and factories.',
    ],
    disadvantages: [
      'Heavy dependence on unpredictable rainfall exposes farmers to droughts and floods.',
      'Poor rural feeder roads, limited storage, and high input costs hold back productivity.',
      'Many youths mistakenly view farming as low-status until modern mechanization is introduced.',
    ],
    workedExamples: [
      {
        problem: 'Match each Nigerian export crop with the region historically famous for producing it: Cocoa, Groundnut, Oil Palm.',
        steps: [
          'Cocoa thrives in humid forest zones of the South-West (Ondo, Ogun, Osun, Oyo).',
          'Groundnut thrives in dry savanna soils of the North (Kano, Katsina, Kaduna).',
          'Oil palm flourishes in high-rainfall zones of the South-East and South-South (Akwa Ibom, Imo, Abia, Rivers).',
        ],
        answer: 'Cocoa — South-West; Groundnut — North; Oil Palm — South-East / South-South.',
      },
    ],
    keyPoints: [
      'Agriculture feeds the nation, creates mass employment, supplies industrial raw materials, and earns foreign exchange.',
      'Key branches include crop science, animal science, fisheries, forestry, soil science, agric economics, and agric engineering.',
      'Agro-allied industries turn raw farm harvests into higher-value goods and extra jobs.',
    ],
    topicSummary:
      'Agriculture underpins Nigeria’s food security, employment, manufacturing base, and non-oil export income. By linking farms to agro-allied industries across all branches—crops, livestock, fisheries, forestry, and engineering—Nigeria builds a resilient, self-reliant economy.',
    practiceQuestions: [
      {question: 'Define agriculture in one clear sentence.', answer: 'Agriculture is the science, art, and business of growing crops and rearing animals for food, raw materials, and income.'},
      {question: 'Distinguish between a food crop and a cash crop with two Nigerian examples of each.', answer: 'Food crops are grown primarily for direct consumption (e.g., yam, maize), while cash crops are grown mainly for sale or export (e.g., cocoa, cashew).'},
      {question: 'List four ways agriculture contributes to Nigeria’s economy.', answer: 'Provides food, creates employment/income, supplies raw materials to factories, and earns foreign exchange through exports.'},
      {question: 'What is an agro-allied industry? Give one example.', answer: 'An industry that uses farm produce as its raw material, e.g., a textile mill using cotton or a beverage factory using cocoa.'},
      {question: 'State two major challenges currently slowing Nigerian agriculture.', answer: 'Dependence on seasonal rainfall/lack of irrigation, poor rural roads/post-harvest storage, and high cost of credit or machinery.'},
    ],
  },
  {
    id: 'ng-agric-fertility',
    levelId: 'jss',
    subjectId: 'ng-agric',
    term: 'First Term',
    order: 4,
    title: 'Soil Fertility, Manure & Fertilizer',
    summary:
      'Essential plant nutrients (N, P, K), how soil loses fertility, organic manure vs inorganic fertilizers, and safe application methods.',
    readMinutes: 14,
    notes: [],
    introduction:
      'A fertile soil contains all the essential plant nutrients in the right balance and in forms that roots can absorb easily. As crops grow and get harvested, they remove nutrients from the land. Without replacing those nutrients through organic manure, compost, crop rotation, or inorganic fertilizers, yields fall year after year.',
    definitions: [
      {
        term: 'Soil Fertility',
        meaning:
          'The natural ability of a soil to supply essential plant nutrients in adequate amounts and proper balance for healthy crop growth.',
      },
      {
        term: 'Organic Manure',
        meaning:
          'Natural plant or animal waste (such as compost, poultry droppings, cattle dung, or green manure) decomposed to return humus and nutrients to the soil.',
      },
      {
        term: 'Inorganic Fertilizer',
        meaning:
          'Factory-manufactured chemical salt (such as NPK 15-15-15, urea, or superphosphate) applied in measured quantities to supply specific plant nutrients quickly.',
      },
      {
        term: 'Macronutrient',
        meaning:
          'A mineral nutrient needed by crops in relatively large amounts—especially Nitrogen (N), Phosphorus (P), and Potassium (K).',
      },
      {
        term: 'NPK Ratio',
        meaning:
          'The percentage by weight of Nitrogen (N), Phosphorus (P₂O₅), and Potassium (K₂O) listed on a compound fertilizer bag (e.g., 15-15-15 contains 15% of each).',
      },
    ],
    sections: [
      {
        heading: 'Roles of the Three Primary Nutrients (N, P, K)',
        paragraphs: [
          'Every bag of compound fertilizer lists three numbers representing Nitrogen (N), Phosphorus (P), and Potassium (K). Each element performs a specific job inside the plant:',
        ],
        bullets: [
          'Nitrogen (N): Promotes leafy green growth and chlorophyll formation. Deficiency causes pale yellow older leaves (chlorosis) and stunted plants.',
          'Phosphorus (P): Stimulates strong root development, early flowering, and seed/grain setting. Deficiency leaves older leaves purplish and slows maturity.',
          'Potassium (K): Strengthens stems, improves fruit quality and tuber filling (yam, cassava), and boosts resistance to disease and drought. Deficiency causes scorched brown leaf edges.',
        ],
      },
      {
        heading: 'Organic Manure vs Inorganic Fertilizer',
        paragraphs: [
          'Smart Nigerian farmers often combine both: organic manure builds long-term soil structure and humus, while inorganic fertilizer gives a measured nutrient boost at peak crop demand.',
        ],
      },
    ],
    table: {
      title: 'Organic Manure vs Inorganic Fertilizer',
      headers: ['Feature', 'Organic Manure (Compost / Dung)', 'Inorganic Fertilizer (NPK / Urea)'],
      rows: [
        ['Source', 'Decayed plant & animal waste', 'Factory-made chemical compounds'],
        ['Adds Humus?', 'Yes — improves soil structure & water holding', 'No — adds no organic matter'],
        ['Release Speed', 'Slow and steady over months', 'Fast — immediate boost to crops'],
        ['Nutrient Concentration', 'Low (needs large bulky quantities)', 'High (small measured doses suffice)'],
        ['Risk of Burning Roots', 'Very low once well rotted', 'High if applied too close to stems or overdosed'],
        ['Cost to Smallholder', 'Cheap or free on the farm', 'Higher cash cost per 50 kg bag'],
      ],
    },
    typesList: [
      {name: 'Compost & Farmyard Manure', description: 'Well-rotted plant waste, crop stalks, and animal dung adding rich humus.', example: 'Poultry droppings, cow dung, kitchen-waste compost.'},
      {name: 'Green Manure', description: 'Fast-growing legumes ploughed back into the soil while still green and soft.', example: 'Mucuna, cowpea, sunn hemp.'},
      {name: 'Straight (Single) Fertilizer', description: 'Supplies ONE primary nutrient at high concentration.', example: 'Urea (46% N), Single Superphosphate (P).'},
      {name: 'Compound Fertilizer', description: 'Blends two or three primary nutrients inside each granule.', example: 'NPK 15-15-15, NPK 20-10-10.'},
    ],
    characteristics: [
      'Fertile soils hold both adequate nutrients AND humus/microbes that cycle minerals cleanly.',
      'Primary macronutrients are N, P, K; secondary ones include Ca, Mg, and S.',
      'Always apply fertilizer on moist soil—never scatter dry urea onto parched ground under scorching sun.',
    ],
    advantages: [
      'Organic manure binds sandy soil, loosens heavy clay, boosts moisture retention, and feeds earthworms.',
      'Inorganic fertilizers deliver exact measured doses rapidly at critical flowering/fruiting stages.',
      'Combined use (integrated fertility) produces the highest, most sustainable long-term yields.',
    ],
    disadvantages: [
      'Organic manure is bulky to transport and slower to release nutrients than NPK.',
      'Overusing inorganic nitrogen fertilizers acidifies soil, burns young roots, and washes nitrates into rivers.',
    ],
    causes: [
      'Continuous harvesting without replacing removed N, P, and K.',
      'Leaching by heavy rain, bush burning, and topsoil erosion.',
    ],
    effects: [
      'Nutrient deficiency symptoms (yellowing, purplish leaves, scorched edges).',
      'Stunted growth, poor fruit/tuber size, and falling farmer incomes.',
    ],
    workedExamples: [
      {
        problem: 'A 50 kg bag is labelled NPK 20-10-10. How many kilograms of pure Nitrogen (N) are inside the bag?',
        steps: [
          'First number = 20% Nitrogen.',
          'Mass of Nitrogen = (20 ÷ 100) × 50 kg = 10 kg.',
        ],
        answer: '10 kg of Nitrogen (and 5 kg P₂O₅, 5 kg K₂O).',
      },
    ],
    keyPoints: [
      'N drives leafy growth, P builds roots and seeds, and K strengthens stems, tubers, and disease resistance.',
      'Organic manure improves humus, soil organisms, and water retention; inorganic fertilizer supplies fast, concentrated nutrients.',
      'Never dump NPK directly against young plant stems—apply in a ring or side-band slightly away from the stalk and water in.',
    ],
    topicSummary:
      'Maintaining soil fertility means replacing nutrients removed by harvests and leaching. Knowing the roles of N, P, and K and combining cheap, soil-building organic manure with carefully measured inorganic fertilizers produces sustainable, high Nigerian crop yields.',
    practiceQuestions: [
      {question: 'State one deficiency symptom each for Nitrogen, Phosphorus, and Potassium.', answer: 'Nitrogen: yellowing leaves; Phosphorus: purplish leaves and poor roots; Potassium: scorched/brown leaf margins and weak stems.'},
      {question: 'Give two advantages of organic manure over inorganic fertilizer.', answer: 'It adds humus that improves soil structure and water retention, and it is cheaper with lower risk of scorching roots.'},
      {question: 'Calculate the mass of Potassium (K₂O) in a 50 kg bag of NPK 15-15-15.', answer: '7.5 kg.', explanation: '(15 ÷ 100) × 50 = 7.5 kg.'},
      {question: 'Why is it safer to mix manure with inorganic fertilizer rather than using only urea year after year?', answer: 'Urea alone adds no humus and can acidify soil over time, whereas manure sustains structure, moisture, and beneficial microbes.'},
      {question: 'What is green manure?', answer: 'A fast-growing legume crop (such as mucuna or cowpea) deliberately ploughed into the soil while green to decompose and add nitrogen and humus.'},
    ],
  },
];
