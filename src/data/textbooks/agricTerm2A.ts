import type {ExtraSubjectTopic} from '../../types';

export const AGRIC_TERM2A_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-agric-t2-1',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'Second Term',
    order: 9,
    title: 'Classification of Crops',
    summary:
      'Scientific ways of classifying Nigerian crops: by life cycle (annual, biennial, perennial), by uses (cereals, legumes, tubers, oil, fibre, beverage, spice, latex), and by botany (monocot vs dicot).',
    readMinutes: 15,
    notes: [],
    introduction:
      'Farmers grow hundreds of different plant species across Nigeria—from grass-like maize and millet in the savanna to giant cocoa and oil palm trees in the rainforest. To study, manage, rotate, and market them efficiently, agricultural scientists classify crops into clear groups based on three main criteria: how long they live (life cycle), what humans use them for (economic use), and their internal botanical structure (monocotyledonous vs dicotyledonous).',
    definitions: [
      {
        term: 'Annual Crop',
        meaning:
          'A crop that completes its entire life cycle—germinating, flowering, fruiting, and dying—within one single growing season or year (e.g., maize, rice, cowpea).',
      },
      {
        term: 'Biennial Crop',
        meaning:
          'A crop that completes its life cycle in two years: growing leaves and storing food in year one, then flowering, setting seed, and dying in year two (e.g., carrot, onion, cabbage).',
      },
      {
        term: 'Perennial Crop',
        meaning:
          'A crop that lives and produces harvests repeatedly for more than two years—often for decades (e.g., cocoa, oil palm, mango, rubber, plantain).',
      },
      {
        term: 'Cereal Crop',
        meaning:
          'A member of the grass family (Poaceae) cultivated primarily for its starch-rich edible grains (e.g., maize, rice, sorghum, millet, wheat).',
      },
      {
        term: 'Legume (Pulse)',
        meaning:
          'A broad-leaved crop producing seeds inside pods and hosting nitrogen-fixing Rhizobium bacteria in root nodules (e.g., cowpea, soybean, groundnut, pigeon pea).',
      },
      {
        term: 'Monocotyledon',
        meaning:
          'A flowering plant whose seed contains one single seed leaf (cotyledon), with parallel leaf veins and fibrous roots (e.g., maize, rice, oil palm).',
      },
      {
        term: 'Dicotyledon',
        meaning:
          'A flowering plant whose seed contains two seed leaves (cotyledons), with net-like branched leaf veins and a taproot system (e.g., cowpea, cocoa, tomato).',
      },
    ],
    sections: [
      {
        heading: 'Classification Based on Uses (Economic Groups)',
        paragraphs: [
          'This is the most frequently examined classification in WAEC, NECO, and JAMB Agricultural Science because it links crops directly to nutrition and Nigerian industries:',
        ],
        bullets: [
          'Cereals (Grains): Supply energy-giving carbohydrates. Examples: maize, rice, guinea corn (sorghum), millet, wheat.',
          'Legumes (Pulses): Supply plant protein and enrich soil nitrogen. Examples: cowpea (beans), groundnut, soybean, bambara nut.',
          'Roots & Tubers: Store starch underground. Examples: yam, cassava, cocoyam, sweet potato, Irish potato.',
          'Oil Crops: Pressed for edible and industrial oils. Examples: oil palm, groundnut, sesame (beniseed), coconut, shea.',
          'Fibre Crops: Produce threads for cloth, ropes, and sacks. Examples: cotton, kenaf, sisal, jute.',
          'Beverage & Stimulant Crops: Used for drinks or mild stimulants. Examples: cocoa, coffee, tea, kola nut.',
          'Spices & Condiments: Flavour food. Examples: ginger, pepper, garlic, turmeric, scent leaf.',
          'Latex & Rubber Crops: Tapped for milky sap processed into tyres and gloves. Example: para rubber (Hevea brasiliensis).',
        ],
      },
      {
        heading: 'Botanical Classification: Monocot vs Dicot',
        paragraphs: [
          'Checking a leaf or seed tells a farmer immediately whether a crop is monocot or dicot—vital when choosing selective herbicides that kill broad-leaved weeds inside a maize farm without hurting the maize!',
        ],
      },
    ],
    typesList: [
      {name: 'Annual Crops', description: 'Complete life cycle in ≤1 year; replanted every season.', example: 'Maize, rice, cowpea, okro, tomato.'},
      {name: 'Biennial Crops', description: 'Take 2 years: vegetative storage in year 1, flowering/seed in year 2.', example: 'Carrot, onion, cabbage, beetroot.'},
      {name: 'Perennial Crops', description: 'Live and bear harvests for many years.', example: 'Cocoa, oil palm, rubber, mango, orange.'},
      {name: 'Ephemerals', description: 'Complete life cycle within a few weeks (very short annuals).', example: 'Amaranthus (tete) and some desert weeds.'},
    ],
    characteristics: [
      'Cereals always belong to the grass family and have narrow leaves with parallel veins.',
      'Legumes improve soil fertility naturally through root-nodule bacteria.',
      'Perennial tree crops protect soil from erosion for decades compared with freshly tilled annual plots.',
    ],
    advantages: [
      'Systematic grouping simplifies choosing the right spacing, fertilizer, and selective weed control.',
      'Helps farmers build balanced crop rotations alternating legumes, cereals, and tubers.',
      'Clarifies market and export statistics across food vs cash/industrial crops.',
    ],
    disadvantages: [
      'Some crops fit more than one category (e.g., groundnut is both a legume and an oil crop), which can confuse beginners if not stated clearly.',
      'Perennial tree crops require several years before yielding first income, unlike quick annual grains.',
    ],
    table: {
      title: 'Monocotyledon vs Dicotyledon Crops',
      headers: ['Structure', 'Monocot Crops', 'Dicot Crops'],
      rows: [
        ['Seed Leaves (Cotyledons)', 'One (1)', 'Two (2)'],
        ['Leaf Venation', 'Parallel veins (long narrow blades)', 'Net / branched veins (broad blades)'],
        ['Root System', 'Fibrous shallow roots', 'Taproot with side lateral roots'],
        ['Flower Parts', 'In multiples of 3', 'In multiples of 4 or 5'],
        ['Nigerian Examples', 'Maize, rice, sorghum, oil palm, sugarcane', 'Cowpea, cocoa, cotton, mango, tomato, yam*'],
      ],
    },
    workedExamples: [
      {
        problem: 'Classify each crop by BOTH life cycle and economic use: (a) Cocoa, (b) Cowpea, (c) Cassava, (d) Cotton.',
        steps: [
          'Cocoa lives decades and yields beverage beans.',
          'Cowpea completes life in <1 year and produces protein pods.',
          'Cassava is commonly harvested in 9–18 months (perennial grown as annual) for starchy tubers.',
          'Cotton grows in 1 year and yields lint fibre.',
        ],
        answer: '(a) Perennial / Beverage crop; (b) Annual / Legume (pulse); (c) Perennial (grown annually) / Root tuber; (d) Annual / Fibre crop.',
      },
    ],
    keyPoints: [
      'Crops are classified by life cycle (annual, biennial, perennial), use (cereals, legumes, tubers, oil, fibre, beverage, spice, latex), and botany (monocot vs dicot).',
      'Groundnut and soybean are dual-purpose: legumes (protein + nitrogen) AND oil crops.',
      'Note: Yam is a monocot tuber even though it has broad net-veined-looking leaves — a classic WAEC trick question!',
    ],
    topicSummary:
      'Classifying crops by life cycle, human use, and botanical structure allows farmers to plan rotations, choose herbicides accurately, match fertilizers to plant needs, and target local or export markets cleanly.',
    practiceQuestions: [
      {question: 'Differentiate between annual, biennial, and perennial crops with two examples each.', answer: 'Annuals finish life cycle in 1 year (maize, cowpea); biennials in 2 years (carrot, onion); perennials live >2 years (cocoa, oil palm).'},
      {question: 'State four differences between monocotyledonous and dicotyledonous crops.', answer: 'Cotyledons (1 vs 2), leaf venation (parallel vs net), root system (fibrous vs taproot), and flower parts (multiples of 3 vs 4/5).'},
      {question: 'Give two Nigerian examples each of: (a) Oil crops, (b) Fibre crops, (c) Beverage crops.', answer: '(a) Oil palm, sesame; (b) Cotton, kenaf; (c) Cocoa, coffee.'},
      {question: 'Why are groundnut and soybean called dual-purpose crops?', answer: 'They are protein-rich legumes that fix nitrogen AND oil crops pressed for cooking oil.'},
      {question: 'Why does knowing whether a crop is monocot or dicot matter when spraying herbicides?', answer: 'Selective herbicides can safely kill broad-leaved dicot weeds inside a monocot cereal crop like maize without harming the crop.'},
    ],
  },
  {
    id: 'ng-agric-t2-2',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'Second Term',
    order: 10,
    title: 'Growing Maize, Cassava & Yam',
    summary:
      'Complete practical agronomy of Nigeria’s three staple crops: climate, soil, land prep, planting material, spacing, fertilizer, weeding, staking, harvesting, and expected yields.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Maize, cassava, and yam form the backbone of daily meals across almost every Nigerian household—from ogi, tuwo, and roasted corn to garri, fufu, pounded yam, and amala. Nigeria is the world’s largest producer of both cassava and yam, and maize is one of our fastest-growing grain crops. Mastering their exact cultivation steps guarantees high exam marks and successful school or family farms.',
    definitions: [
      {
        term: 'Yam Sett',
        meaning:
          'A healthy piece of seed yam (usually 150–300 g, or 25–50 g for mini-sett multiplication) containing skin and viable buds used for planting.',
      },
      {
        term: 'Staking',
        meaning:
          'Supporting climbing yam vines vertically with bamboo poles, sticks, or trellis strings so leaves receive maximum sunlight and avoid ground rot.',
      },
      {
        term: 'Tasselling',
        meaning:
          'The emergence of male pollen-producing flowers (tassels) at the very top of a mature maize stalk, shortly before silking.',
      },
      {
        term: 'Silking',
        meaning:
          'Appearance of thread-like female stigmas (silks) from developing maize ears to catch wind-blown pollen grains and form kernels.',
      },
      {
        term: 'Retting / Fermentation',
        meaning:
          'Soaking peeled cassava roots in water for 3–5 days so natural microbes soften tissue and reduce toxic cyanogenic glycosides before processing.',
      },
      {
        term: 'Curing (Yam)',
        meaning:
          'Allowing freshly harvested yam tubers to heal minor bruises in warm, shaded, humid air before barn storage to block fungal rot.',
      },
    ],
    sections: [
      {
        heading: '1. Maize (Zea mays) — Cereal Production Guide',
        paragraphs: [
          'Maize matures fast (90–120 days) and thrives in well-drained loamy soil with 750–1,500 mm annual rainfall and full sunlight.',
        ],
        bullets: [
          'Land Prep & Planting: Plough, harrow, ridge (75 cm apart). Sow 2 seeds/hole at 75 cm × 50 cm (or 1 at 75 × 25 cm), 3–5 cm deep, at start of steady rains.',
          'Management: Thin to desired stand at 2 weeks; weed twice (weeks 3 and 6); apply NPK 15-15-15 at planting/2 weeks and top-dress with urea around knee-height (5–6 weeks).',
          'Harvest: Green/fresh maize in 65–75 days; dry grain maize when husks turn brown and kernels are hard (90–120 days).',
        ],
      },
      {
        heading: '2. Cassava (Manihot esculenta) — Hardy Root Crop Guide',
        paragraphs: [
          'Cassava tolerates poorer soils and brief droughts better than almost any other Nigerian staple, making it vital for food security and industrial starch/garri.',
        ],
        bullets: [
          'Planting Material: Healthy, disease-free woody stem cuttings (20–25 cm long with 4–6 nodes), planted at 1 m × 1 m slanted ~45° with two-thirds buried.',
          'Weeding & Fertilizer: Weed early (months 1, 3, and 6) until the leafy canopy shades weeds naturally. Apply NPK 15-15-15 only on depleted soils.',
          'Harvest: Ready 9–18 months after planting depending on variety; pull gently after rain when soil is soft. Process within 24–48 hours because fresh roots spoil fast!',
        ],
      },
      {
        heading: '3. Yam (Dioscorea spp.) — High-Value Tuber Guide',
        paragraphs: [
          'Yam demands deep, fertile, well-drained loamy soil rich in humus and careful vine management to produce heavy straight tubers.',
        ],
        bullets: [
          'Planting: Set yam setts (cut surface treated with wood ash against rot) on large mounds or tall ridges at 1 m × 1 m, covered with 8–10 cm soil and capped with dry grass mulch.',
          'Staking: Drive strong stakes (~2 m tall) beside mounds once vines emerge so leaves capture sunlight and resist leaf-spot fungi.',
          'Harvest: Early harvest ("milking") at 6 months leaves root system alive for small seed yams; main ware-yam harvest occurs at 8–10 months when vines turn yellow and dry.',
        ],
      },
    ],
    typesList: [
      {name: 'White Yam (Dioscorea rotundata)', description: 'Most prized Nigerian yam for pounded yam; smooth white flesh.', example: 'Widely grown in Benue, Taraba, Oyo, Enugu.'},
      {name: 'Water Yam (Dioscorea alata)', description: 'Higher yielding, tolerates poorer soils; moist flesh used for ikokore/porridge.', example: 'Common across southern Nigeria.'},
      {name: 'Yellow / Sweet Cassava Varieties', description: 'Bio-fortified yellow roots rich in Vitamin A; improved TMS/IITA varieties resist mosaic virus.', example: 'IITA improved yellow cassava.'},
      {name: 'Open-Pollinated vs Hybrid Maize', description: 'Hybrids yield far more per hectare under good fertilizer; farmers can save OPV seeds safely.', example: 'Oba Super hybrids; Swan-1 OPV.'},
    ],
    characteristics: [
      'Maize is shallow-rooted and sensitive to drought during tasselling and silking.',
      'Cassava must always be peeled and properly processed (fermented/dried/cooked) to remove natural cyanide.',
      'Yam is a heavy feeder requiring staking, mulching, and rich organic matter for top yields.',
    ],
    advantages: [
      'Maize gives rapid cash and food returns in just 3–4 months and feeds both humans and poultry.',
      'Cassava survives dry spells, poor soils, and stores conveniently unharvested underground until needed.',
      'Yam commands high market value and stores well for months in shaded airy yam barns.',
    ],
    disadvantages: [
      'Fresh cassava roots deteriorate within 24–48 hours after uprooting if not processed quickly.',
      'Yam production is very labour-intensive (big mounds, expensive seed yams, cutting stakes, hand lifting).',
      'Maize drops yield steeply if attacked by stem borers, fall armyworm, or weeds during the first 6 weeks.',
    ],
    table: {
      title: 'Side-by-Side Guide: Maize vs Cassava vs Yam',
      headers: ['Feature', 'Maize', 'Cassava', 'Yam'],
      rows: [
        ['Planting Material', 'Dry seed grain', 'Stem cutting (20–25 cm)', 'Yam sett / mini-sett'],
        ['Spacing', '75 cm × 50 cm (2 pl) or 75×25 (1 pl)', '1 m × 1 m', '1 m × 1 m on mounds/ridges'],
        ['Soil Preference', 'Fertile well-drained loam', 'Tolerates sandy & poorer loam', 'Deep, rich, loose humus loam'],
        ['Staking Needed?', 'No', 'No', 'Yes — essential for high yield'],
        ['Maturity / Harvest', '3–4 months', '9–18 months', '8–10 months (dry vines)'],
        ['Main Storage', 'Dry shelled grain in silos/bags', 'Process into garri, flour, chips', 'Tied upright in cool shaded barn'],
      ],
    },
    workedExamples: [
      {
        problem: 'Explain why fresh cassava tubers must be processed quickly after harvesting, and state two methods to reduce cyanide content safely.',
        steps: [
          'Cassava roots contain high moisture and enzymes that cause blue-black vascular streaking and rotting within 1–2 days of harvest.',
          'Raw bitter cassava also contains cyanogenic compounds that release toxic hydrocyanic acid.',
          'Safe reduction: grating + fermenting + frying (garri), or soaking/retting in water + sun-drying/cooking thoroughly.',
        ],
        answer: 'Fresh roots rot within 24–48 hours; reduce cyanide by peeling, grating/fermenting (for garri) or soaking/retting and thoroughly drying/cooking.',
      },
    ],
    keyPoints: [
      'Top-dress maize with urea/nitrogen at knee height and keep completely weed-free during the first 6 weeks.',
      'Always dust freshly cut yam setts with wood ash or fungicide before planting and cap mounds with mulch.',
      'Slant cassava cuttings ~45° with buds pointing upward so shoots sprout vigorously.',
      'Stake yam vines early to lift leaves into sunlight and reduce fungal splash.',
    ],
    topicSummary:
      'Maize, cassava, and yam anchor Nigerian food security and rural income. Matching each crop to its correct planting material, spacing, weeding schedule, mulching/staking, timely harvest, and safe processing maximizes both yield and storage life.',
    practiceQuestions: [
      {question: 'Compare the planting material and maturity period of maize, cassava, and yam.', answer: 'Maize: dry seed (3–4 months); Cassava: stem cutting (9–18 months); Yam: yam sett/mini-sett (8–10 months).'},
      {question: 'Give three reasons why farmers stake yam vines.', answer: 'Exposes more leaves to sunlight for photosynthesis, improves airflow to reduce fungal diseases, and makes weeding/inspection easier.'},
      {question: 'What is the function of capping yam mounds with dry grass mulch right after planting?', answer: 'Protects young buried setts from overheating in hot sun and conserves soil moisture.'},
      {question: 'Why must maize fields be kept strictly weed-free during the first 6 weeks after planting?', answer: 'Young maize seedlings compete poorly for water, sunlight, and nutrients, causing irreversible stunting and small cobs.'},
      {question: 'Why should wood ash be rubbed onto cut yam setts before planting?', answer: 'Wood ash seals the wound, repels soil insects, and helps prevent fungal rot.'},
    ],
  },
  {
    id: 'ng-agric-t2-3',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'Second Term',
    order: 11,
    title: 'Weeds & Weed Control Methods',
    summary:
      'Meaning, common Nigerian weeds (spear grass, elephant grass, Siam weed, goat weed, Striga), harmful vs helpful effects, dispersal mechanisms, and cultural, mechanical, biological, and chemical control.',
    readMinutes: 14,
    notes: [],
    introduction:
      'A weed is simply any plant growing where the farmer does not want it—even a maize seedling sprouting inside a groundnut farm! Weeds are among the most expensive problems facing Nigerian farmers because they silently steal water, mineral nutrients, sunlight, and space from crops while hiding dangerous pests and diseases.',
    definitions: [
      {
        term: 'Weed',
        meaning:
          'Any unwanted plant growing out of place among cultivated crops, competing with them and interfering with farm operations.',
      },
      {
        term: 'Herbicide',
        meaning:
          'A chemical substance formulated specifically to kill or suppress unwanted weeds without destroying desired crops when applied correctly.',
      },
      {
        term: 'Selective Herbicide',
        meaning:
          'A weedkiller that targets only specific groups of plants (e.g., killing broad-leaved weeds while sparing narrow-leaved maize).',
      },
      {
        term: 'Non-Selective Herbicide',
        meaning:
          'A broad-spectrum weedkiller (e.g., glyphosate) that kills almost every green plant it contacts; used before planting or along paths.',
      },
      {
        term: 'Pre-Emergence Herbicide',
        meaning:
          'A herbicide sprayed onto moist prepared soil right after sowing—before crop or weed seeds sprout—to kill germinating weed seedlings.',
      },
      {
        term: 'Parasitic Weed',
        meaning:
          'A weed (such as Striga / witchweed) whose roots attach directly to crop roots to suck water and food, devastating maize and sorghum.',
      },
    ],
    sections: [
      {
        heading: 'Common Weeds of Nigerian Farms & Dispersal',
        paragraphs: [
          'Knowing how weeds spread explains why they reappear every rainy season even after thorough clearing:',
        ],
        bullets: [
          'Spear Grass (Imperata cylindrica): Tough sharp-edged perennial grass spreading by deep white underground rhizomes.',
          'Elephant Grass (Pennisetum purpureum): Tall thick grass reproducing by seeds and stem nodes.',
          'Siam Weed (Chromolaena odorata): Fast-spreading bush weed dispersed widely by parachute-like windblown seeds.',
          'Goat Weed (Ageratum conyzoides): Soft broad-leaved annual weed with purple/white flowers.',
          'Stubborn Grass (Sida acuta) & Tridax: Common roadside/farm weeds with tough deep taproots or wind-dispersed seeds.',
          'Dispersal Agents: Wind (light feathery seeds like Tridax/Siam weed), Animals (sticky burrs hooking onto clothes/fur), Water (floating seeds in streams/runoff), and Explosive pods (scattering seeds several metres when dry).',
        ],
      },
      {
        heading: 'Five Methods of Weed Control',
        paragraphs: [
          'Integrated Weed Management combines affordable safe practices instead of relying solely on expensive chemicals:',
        ],
        bullets: [
          'Mechanical / Physical: Hand-pulling (small beds), hoe weeding, slashing with cutlass, ploughing/harrowing.',
          'Cultural: Early planting, proper close spacing, crop rotation, mulching (blocks sunlight), and planting cover crops like mucuna/melon to smother weeds.',
          'Biological: Using living organisms to suppress weeds—e.g., goats grazing under tree plantations or specific insects attacking invasive water hyacinth.',
          'Chemical: Applying selective, non-selective, pre-emergence, or post-emergence herbicides with a calibrated knapsack sprayer and protective gear.',
          'Preventive: Cleaning seeds before planting, keeping farm tools clean of weed seeds, and weeding paths before weeds set seed.',
        ],
      },
    ],
    typesList: [
      {name: 'Annual Weeds', description: 'Live one season and produce huge numbers of light seeds.', example: 'Goat weed (Ageratum), Tridax, pigweed.'},
      {name: 'Perennial Weeds', description: 'Persist across dry seasons using deep rhizomes, tubers, or bulbs—hardest to eradicate.', example: 'Spear grass (Imperata), nut grass (Cyperus).'},
      {name: 'Broad-leaved vs Grass Weeds', description: 'Dicot broad-leaved weeds vs narrow-leaved monocot grass weeds.', example: 'Siam weed (broad-leaf) vs Spear grass (grass).'},
      {name: 'Parasitic Weeds', description: 'Attach to host crop roots and steal sap directly.', example: 'Striga hermonthica (witchweed) on maize/sorghum.'},
    ],
    characteristics: [
      'Produce thousands of hardy seeds that remain dormant in soil for years until rain arrives.',
      'Grow faster and tolerate harsher drought or poor soils than delicate cultivated crops.',
      'Often regenerate quickly from tiny cut stem pieces or deep underground rhizomes.',
    ],
    advantages: [
      'Minor weed cover protects bare soil slopes temporarily from violent rain splash erosion.',
      'Leguminous weeds and cleared green weeds add valuable humus and nutrients when composted.',
      'Some weeds serve as livestock fodder (e.g., elephant grass, guinea grass) or traditional medicine.',
    ],
    disadvantages: [
      'Compete aggressively with crops for water, mineral salts, light, and space—slashing yields severely.',
      'Serve as alternate hosts hiding insect pests, rodents, and viral/fungal plant diseases.',
      'Lower harvest quality when prickly burrs or weed seeds mix into rice, beans, or cotton lint.',
      'Increase production costs due to repeated labour for weeding or buying herbicides.',
    ],
    table: {
      title: 'Comparison of Weed Control Methods',
      headers: ['Method', 'How It Works', 'Key Advantage', 'Main Limitation'],
      rows: [
        ['Manual / Mechanical', 'Hoeing, hand-pulling, slashing, mowing', 'Safe, zero chemical residue', 'Slow, tiring, hard on large farms'],
        ['Cultural (Mulch/Cover)', 'Smothers weeds & boosts crop shade', 'Also saves soil moisture & builds humus', 'Needs good planning & cover seed'],
        ['Biological', 'Natural grazers or weed-eating insects', 'Eco-friendly & low ongoing cost', 'Slow; grazers may eat young crops'],
        ['Chemical (Herbicides)', 'Selective or non-selective spray', 'Very fast across huge acreage', 'Costly; toxic misuse harms soil/water/health'],
      ],
    },
    workedExamples: [
      {
        problem: 'A farmer growing maize sees young broad-leaved goat weeds emerging everywhere between rows. Should he spray a non-selective herbicide across the whole farm? Explain.',
        steps: [
          'A non-selective herbicide (like glyphosate) kills ALL green plants it touches—including the maize crop!',
          'Instead, the farmer should either hoe carefully between rows OR apply a calibrated selective broad-leaf herbicide (like atrazine/pre-emergence earlier).',
        ],
        answer: 'No — non-selective herbicide will kill the maize too. Use a selective herbicide suited for maize or shallow hoe weeding.',
      },
    ],
    keyPoints: [
      'Always remove weeds BEFORE they flower and disperse seeds so soil seedbanks shrink.',
      'Wear gloves, boots, mask, and long sleeves whenever mixing or spraying herbicides, and spray downwind.',
      'Spear grass is notoriously hard to control because its sharp underground rhizomes survive surface slashing.',
      'Not all weeds are purely harmful: cleared grass makes great mulch and compost once dried.',
    ],
    topicSummary:
      'Weeds slash farm yields by competing for water, light, and nutrients and harbouring crop pests. Identifying common Nigerian weeds and their dispersal paths allows farmers to combine cultural mulching, timely hoeing, cover crops, biological care, and safe selective herbicides sustainably.',
    practiceQuestions: [
      {question: 'Give four harmful effects of weeds on Nigerian crops.', answer: 'Compete for water/nutrients/sunlight, harbour pests and diseases, reduce harvest quality, and raise labour/weeding costs.'},
      {question: 'State two ways weeds can actually be beneficial on a farm.', answer: 'Provide protective ground cover against erosion and supply organic matter for compost/mulch (some also serve as animal fodder).'},
      {question: 'Name three dispersal mechanisms of weeds with one example each.', answer: 'Wind (Tridax / Siam weed), underground rhizomes (spear grass), and animals via sticky burrs (Desmodium / burrs).'},
      {question: 'Differentiate between selective and non-selective herbicides.', answer: 'Selective herbicides target only specific plant types (e.g., killing broad-leaved weeds without hurting maize), whereas non-selective herbicides kill all green plants they touch.'},
      {question: 'State three safety precautions when spraying chemical herbicides.', answer: 'Wear protective gear (gloves, mask, boots), spray downwind so mist does not blow back onto your face, and never rinse sprayers inside drinking-water streams.'},
    ],
  },
  {
    id: 'ng-agric-t2-4',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'Second Term',
    order: 12,
    title: 'Crop Pests (Insects, Birds & Rodents)',
    summary:
      'Classification of agricultural pests by mouthparts (biting/chewing, piercing/sucking, boring), major Nigerian insect pests (locust, stem borer, weevil, aphid, cotton stainer), non-insect pests, and Integrated Pest Management.',
    readMinutes: 15,
    notes: [],
    introduction:
      'After weeks of hard land preparation, planting, and weeding, a single swarm of locusts, stem borers, rats, or storage weevils can wipe out half a farmer’s harvest in days. In Nigerian agriculture, understanding exactly HOW a pest feeds (its mouthparts!) tells farmers immediately which control method will stop it effectively.',
    definitions: [
      {
        term: 'Agricultural Pest',
        meaning:
          'Any living animal—insect, bird, rodent, nematode, or snail—that damages growing crops or stored farm produce and reduces yield or value.',
      },
      {
        term: 'Biting & Chewing Insect',
        meaning:
          'An insect with strong mandibles that cuts, chews, and swallows solid leaves, stems, or fruits (e.g., locust, grasshopper, caterpillar, beetle).',
      },
      {
        term: 'Piercing & Sucking Insect',
        meaning:
          'An insect with needle-like mouthparts (stylets) that puncture stems or leaves to suck plant sap—often transmitting viral diseases (e.g., aphid, whitefly, cotton stainer, capsid).',
      },
      {
        term: 'Boring Insect',
        meaning:
          'A pest (especially larvae) that tunnels directly inside stems, fruits, roots, or stored dry grains (e.g., maize stem borer, bean/maize weevil).',
      },
      {
        term: 'Vector',
        meaning:
          'An organism (such as whitefly or aphid) that carries and spreads a plant virus or bacterium from an infected crop to a healthy crop while feeding.',
      },
      {
        term: 'Integrated Pest Management (IPM)',
        meaning:
          'Combining cultural, physical, biological, resistant-variety, and safe chemical controls together to keep pests below damaging levels while protecting health and nature.',
      },
    ],
    sections: [
      {
        heading: 'Three Main Insect Pest Groups (By Feeding Method)',
        paragraphs: [
          'WAEC and JAMB always test mouthparts because they determine insecticide type: stomach poisons kill chewing insects, while systemic insecticides kill sap-sucking insects.',
        ],
        bullets: [
          'Biting & Chewing: Grasshoppers, locusts, crickets, leaf-eating caterpillars (fall armyworm), yam beetles. They leave ragged holes or strip leaves bare.',
          'Piercing & Sucking: Whiteflies (spread cassava mosaic virus!), aphids (spread groundnut rosette!), cotton stainers (stain lint and ruin cotton bolls), cocoa mirids/capsids. Leaves curl, yellow, and drop.',
          'Boring & Storage Pests: Maize stem borers (tunnels weaken stalks causing lodging), maize weevil (Sitophilus zeamais), cowpea bruchid/weevil (Callosobruchus maculatus) drilling tiny round holes in stored beans.',
        ],
      },
      {
        heading: 'Non-Insect Crop Pests in Nigeria',
        paragraphs: [
          'Large vertebrate pests cause huge losses both on farms and in grain stores:',
        ],
        bullets: [
          'Birds (Quelea birds, weaver birds): Attack ripening rice, sorghum, and millet fields in huge flocks—controlled by scaring, netting, bird-boys, or timely harvest.',
          'Rodents (Rats, grasscutters, squirrels): Gnaw maize stalks, dig up planted seeds, chew yam tubers, and raid stored bags—controlled by wire fencing, clean bush borders, traps, and rat-proof silos.',
          'Nematodes & Monkeys: Microscopic soil worms swell roots (root-knot nematodes on tomato/yam); monkeys raid cocoa and maize near forest edges.',
        ],
      },
    ],
    typesList: [
      {name: 'Biting & Chewing Pests', description: 'Eat whole leaf blades, buds, or roots using jaw-like mandibles.', example: 'Locust, grasshopper, fall armyworm, yam beetle.'},
      {name: 'Piercing & Sucking Pests', description: 'Suck sugary sap via sharp proboscis and spread deadly plant viruses.', example: 'Whitefly, aphid, mealybug, cotton stainer.'},
      {name: 'Boring Pests', description: 'Tunnel safely inside stems, tubers, or stored dry seeds.', example: 'Maize stem borer, bean weevil, maize weevil.'},
      {name: 'Vertebrate Pests', description: 'Warm-blooded birds and mammals feeding on whole fields or stores.', example: 'Quelea birds, weaver birds, grasscutters, rats.'},
    ],
    characteristics: [
      'Insect pests multiply very rapidly during warm humid Nigerian growing seasons.',
      'Many chewing pests do greatest damage during the hungry larval (caterpillar/grub) stage.',
      'Storage weevils survive year-round inside cracked dusty cribs and old grain sacks.',
    ],
    advantages: [
      'Not all insects are pests: bees pollinate cocoa/melon, ladybirds eat aphids, and praying mantises eat caterpillars (beneficial predators!).',
      'IPM saves farmers money on sprays and stops beneficial pollinators from dying.',
    ],
    disadvantages: [
      'Severe pest outbreaks destroy 20–60% of standing or stored harvests and trigger hunger.',
      'Viral vectors (whiteflies, aphids) cause permanent stunting even when present in small numbers.',
      'Careless overuse of chemical insecticides poisons fish, bees, water, and consumers and causes pest resistance.',
    ],
    table: {
      title: 'Major Nigerian Crop Pests: Damage & Control',
      headers: ['Pest', 'Crop Attacked', 'Type of Damage', 'Best Control'],
      rows: [
        ['Stem Borer', 'Maize, sorghum, rice', 'Tunnels inside stalks; weak stem breaks', 'Early planting, burn/bury old stalks, safe insecticide in whorl'],
        ['Whitefly', 'Cassava, tomato', 'Sucks sap; spreads Cassava Mosaic Virus', 'Plant virus-resistant IITA varieties; remove infected stems'],
        ['Bean Weevil', 'Stored cowpea', 'Bores round holes in dry seeds; dusty flour', 'Sun-dry well (<12% moisture), airtight PICS bags, clean store'],
        ['Grasscutter / Rat', 'Maize, yam, rice', 'Cuts stems at base, eats tubers & stored grain', 'Clear bush borders, traps, metal guards, wire mesh'],
        ['Quelea / Weaver Bird', 'Rice, millet, sorghum', 'Pecks & strips ripening heads in flocks', 'Netting, scarecrows, timely early harvesting'],
      ],
    },
    workedExamples: [
      {
        problem: 'A farmer finds white, waxy tiny insects under cassava leaves, and new leaves are curling yellow with patchy green spots. Identify the likely pest and the disease it carries.',
        steps: [
          'Tiny sap-sucking white insects under cassava leaves → whitefly (Bemisia tabaci).',
          'Yellow/green mottled curling leaves → Cassava Mosaic Virus (CMV).',
        ],
        answer: 'Pest: Whitefly (piercing & sucking vector). Disease: Cassava Mosaic Virus. Control by planting clean virus-resistant stems and uprooting sick plants.',
      },
    ],
    keyPoints: [
      'Match insecticide to mouthpart: stomach/contact poisons for chewing insects; systemic insecticides for sap-sucking insects.',
      'Whitefly transmits Cassava Mosaic Virus; Aphid transmits Groundnut Rosette Virus.',
      'Always clean grain stores thoroughly and use hermetic (airtight) PICS bags to suffocate storage weevils without toxic dust.',
      'Never kill harmless bees, ladybirds, or butterflies—they help pollinate crops and eat pests.',
    ],
    topicSummary:
      'Crop pests range from chewing locusts and sap-sucking virus vectors to boring weevils, birds, and rodents. Identifying feeding damage accurately lets farmers apply smart Integrated Pest Management—resistant varieties, clean storage, traps, beneficial insects, and targeted safe sprays.',
    practiceQuestions: [
      {question: 'Name the three main insect pest groups based on mouthparts, with one example of each.', answer: 'Biting & chewing (locust / grasshopper), piercing & sucking (whitefly / aphid), and boring (maize stem borer / bean weevil).'},
      {question: 'What is a vector? Give two examples of Nigerian insect vectors and the diseases they transmit.', answer: 'A vector carries diseases from sick to healthy plants. Whitefly transmits Cassava Mosaic Virus; aphid transmits Groundnut Rosette Virus.'},
      {question: 'Give three non-chemical ways to stop weevils from destroying stored beans.', answer: 'Dry grains thoroughly before storage, clean/disinfect old storage bags, and seal dry beans inside airtight (hermetic/PICS) bags.'},
      {question: 'State two dangers of spraying chemical insecticides carelessly on food crops.', answer: 'Chemical residues can poison human consumers and drinking water, kill helpful pollinators like bees, and cause pests to build resistance.'},
      {question: 'Why are systemic insecticides better than surface stomach poisons for aphids?', answer: 'Aphids pierce deep inside leaf veins to suck sap and miss surface poison; systemic chemicals move inside plant sap where aphids ingest them.'},
    ],
  },
];
