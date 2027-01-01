import type {ExtraSubjectTopic} from '../../types';

export const AGRIC_TERM2B_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-agric-t2-5',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'Second Term',
    order: 13,
    title: 'Common Crop Diseases & Prevention',
    summary:
      'Causes of crop diseases (fungi, bacteria, viruses, nematodes, nutrient deficiency), major Nigerian examples (cassava mosaic, maize smut, tomato blight, black pod of cocoa, groundnut rosette), and prevention strategies.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Just like humans and animals, crop plants get sick when attacked by microscopic organisms called pathogens or when deprived of essential minerals. Plant diseases rarely announce themselves overnight; instead they show clear visible symptoms—spots, wilts, powdery mould, yellowing, black rotten pods, or stunted leaves—that farmers can recognize early to save the harvest.',
    definitions: [
      {
        term: 'Plant Disease',
        meaning:
          'Any abnormal condition that disturbs the normal growth, structure, or function of a crop plant, caused by living pathogens or poor environment.',
      },
      {
        term: 'Pathogen',
        meaning:
          'A microscopic disease-causing organism—primarily fungi, bacteria, viruses, or parasitic nematodes.',
      },
      {
        term: 'Fungicide',
        meaning:
          'A chemical spray or seed dressing specifically formulated to destroy or prevent fungal diseases such as blight, rust, smut, and black pod.',
      },
      {
        term: 'Symptom',
        meaning:
          'Any visible outward change on a sick plant showing disease—such as leaf spots, yellowing (chlorosis), wilting, rotting, or stunted stems.',
      },
      {
        term: 'Roguing',
        meaning:
          'Carefully uprooting, removing, and burning severely diseased plants inside a field so they cannot spread infection to healthy neighbours.',
      },
      {
        term: 'Resistant Variety',
        meaning:
          'An improved crop type bred by scientists (such as IITA) to withstand specific viruses, fungi, or bacterial blights with minimal chemical spraying.',
      },
    ],
    sections: [
      {
        heading: 'Four Main Pathogen Groups Affecting Nigerian Crops',
        paragraphs: [
          'Different pathogens spread differently and require completely different treatments—note that fungicides do NOT cure viral diseases!',
        ],
        bullets: [
          'Fungal Diseases (most common): Thrive in warm damp weather and spread via wind/rain spores. Examples: Black Pod of Cocoa (Phytophthora), Maize Smut (black powdery galls on cobs), Late Blight of Tomato/Potato, Leaf Spot of Groundnut, Rice Blast.',
          'Viral Diseases: Tiny particles that hijack plant cells; spread mostly by insect vectors (whitefly, aphid) or infected cuttings. Examples: Cassava Mosaic Virus, Groundnut Rosette Virus, Cocoa Swollen Shoot Virus.',
          'Bacterial Diseases: Enter plants through wounds or natural pores; spread via rain splash, dirty tools, or seed. Examples: Cassava Bacterial Blight (CBB), Bacterial Wilt of Tomato.',
          'Nematode & Deficiency Disorders: Root-knot nematodes cause swollen galls on tomato/yam roots; lack of Nitrogen causes yellow older leaves (chlorosis), not a germ!',
        ],
      },
      {
        heading: 'The Disease Triangle & Prevention Rules',
        paragraphs: [
          'A plant disease breaks out only when three conditions meet together: (1) a susceptible host crop, (2) a virulent pathogen, and (3) a favourable environment (like heavy humidity or waterlogging). Breaking ANY ONE side of this triangle stops the disease!',
        ],
        bullets: [
          'Plant clean, certified, disease-resistant seeds and stem cuttings.',
          'Practice proper spacing and pruning (especially in cocoa) so sunshine and airflow dry wet leaves quickly.',
          'Disinfect cutlasses/pruning knives with clean bleach or flame when cutting diseased trees.',
          'Rotate crops away from infected soil and rogue (remove & destroy) sick plants early.',
          'Apply preventive fungicides (e.g., copper sprays for cocoa black pod) only when weather risk is high.',
        ],
      },
    ],
    typesList: [
      {name: 'Fungal Diseases', description: 'Spores cause powdery blotches, leaf spots, rusts, smuts, and black rotting pods.', example: 'Cocoa black pod, maize smut, tomato blight.'},
      {name: 'Viral Diseases', description: 'Carried by sucking insects; cause mottled yellow mosaics, curling, and severe dwarfing.', example: 'Cassava mosaic, groundnut rosette, swollen shoot.'},
      {name: 'Bacterial Diseases', description: 'Water-soaked lesions, slimy oozing rots, and sudden wilting.', example: 'Cassava bacterial blight, tomato bacterial wilt.'},
      {name: 'Nematode Infestations', description: 'Microscopic worms cause swollen knots on roots blocking water uptake.', example: 'Root-knot on tomato, yam, and okro.'},
    ],
    characteristics: [
      'Spread most rapidly during warm, wet, humid Nigerian rainy months.',
      'Viral infections cannot be cured once a plant is infected—prevention and roguing are essential.',
      'Poor sanitation (leaving old rotten pods or stalks on the farm) lets spores survive until next season.',
    ],
    advantages: [
      'Early symptom recognition saves up to 80% of a field before infection spreads everywhere.',
      'Using resistant varieties protects yields cheaply without exposing farmers to toxic sprays.',
    ],
    disadvantages: [
      'Uncontrolled epidemics (like cocoa black pod or cassava mosaic) devastate entire village incomes.',
      'Chemical fungicides are costly and contaminate soil/water if over-applied.',
    ],
    table: {
      title: 'Major Nigerian Crop Diseases Reference Table',
      headers: ['Disease', 'Crop', 'Pathogen & Spread', 'Key Symptom & Control'],
      rows: [
        ['Cassava Mosaic', 'Cassava', 'Virus (whitefly + bad cuttings)', 'Yellow-green mottled curled leaves; plant resistant IITA stems'],
        ['Black Pod', 'Cocoa', 'Fungus (rain splash/humidity)', 'Dark brown-black rotten pods; prune shade, remove sick pods, copper spray'],
        ['Groundnut Rosette', 'Groundnut', 'Virus (aphids)', 'Stunted bushy yellow plants; early planting, resistant seeds, close spacing'],
        ['Maize Smut', 'Maize', 'Fungus (wind-borne spores)', 'Swollen greyish-black powdery galls on cobs; crop rotation & burn galls'],
        ['Tomato Late Blight', 'Tomato', 'Fungus (cool damp air)', 'Dark greasy leaf patches & brown fruit rot; stake plants, airflow, fungicide'],
      ],
    },
    workedExamples: [
      {
        problem: 'A cocoa farmer notices brown-black spreading patches covering pods during heavy August rains. Name the disease, its pathogen, and two non-chemical controls.',
        steps: [
          'Spreading black patches on cocoa pods during heavy rain = Black Pod disease.',
          'Causal organism = Fungus (Phytophthora spp.).',
          'Non-chemical controls: prune dense branches for sunlight/airflow, harvest ripe pods regularly, and remove/bury infected pods immediately.',
        ],
        answer: 'Black Pod disease caused by a fungus. Prune shade trees/branches to improve airflow and remove/destroy infected pods promptly.',
      },
    ],
    keyPoints: [
      'Disease Triangle = Susceptible Host + Pathogen + Favourable Environment; remove any one side to stop disease.',
      'Fungal diseases respond to fungicides; viral diseases CANNOT be cured with fungicides—use resistant varieties and control insect vectors.',
      'Always destroy/remove infected plant debris instead of throwing sick pods on compost piles.',
      'Good spacing and pruning reduce humidity and naturally curb fungal outbreaks.',
    ],
    topicSummary:
      'Crop diseases caused by fungi, bacteria, viruses, and nematodes cause heavy losses in Nigerian cocoa, cassava, maize, groundnut, and vegetable farms. Knowing exact symptoms and applying clean seed selection, resistant varieties, pruning, roguing, crop rotation, and timely spraying prevents costly epidemics.',
    practiceQuestions: [
      {question: 'Name the three factors required for the Plant Disease Triangle.', answer: 'A susceptible host crop, a living pathogen, and a favourable environment (such as wet humid weather).'},
      {question: 'Why is it useless to spray a fungicide onto cassava plants already infected with Cassava Mosaic?', answer: 'Cassava Mosaic is caused by a virus, not a fungus; fungicides only control fungi. The sick plants must be rogued and replaced with resistant stems.'},
      {question: 'State the causal organism and vector for Groundnut Rosette disease.', answer: 'Causal organism: Virus. Vector: Aphid.'},
      {question: 'What is roguing, and why is it practiced on farms?', answer: 'Roguing is uprooting and destroying sick plants immediately so disease cannot spread to nearby healthy crops.'},
      {question: 'Give three cultural ways to reduce Black Pod disease in cocoa plantations.', answer: 'Prune overgrown canopy for sunlight and airflow, harvest mature pods frequently, and clear/bury fallen diseased pods.'},
    ],
  },
  {
    id: 'ng-agric-t2-6',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'Second Term',
    order: 14,
    title: 'Irrigation & Drainage Methods',
    summary:
      'Artificial watering in dry seasons (surface, furrow, basin, sprinkler, drip irrigation), waterlogging problems, and surface vs subsurface drainage methods across Nigeria.',
    readMinutes: 14,
    notes: [],
    introduction:
      'In much of northern Nigeria (Sokoto, Kebbi, Kano, Borno, Jigawa), dry seasons stretch 6 to 8 months with zero rainfall—yet rivers like the Niger, Benue, Hadejia, and Sokoto plus major dams make year-round farming possible through irrigation. Conversely, in heavy-rainfall coastal areas and low clay floodplains of southern Nigeria, TOO MUCH standing water suffocates roots unless excess water is removed through drainage.',
    definitions: [
      {
        term: 'Irrigation',
        meaning:
          'The controlled artificial application of water to farmland during dry periods or low rainfall to support healthy crop growth.',
      },
      {
        term: 'Drainage',
        meaning:
          'The controlled artificial removal of excess surface or underground water from waterlogged farmland so roots receive adequate oxygen.',
      },
      {
        term: 'Waterlogging',
        meaning:
          'A harmful soil condition in which all pore spaces are completely saturated with water, driving out oxygen and causing root rot.',
      },
      {
        term: 'Drip (Trickle) Irrigation',
        meaning:
          'A water-saving method that delivers slow, measured drops of water directly to the root zone of each plant through narrow plastic pipes and emitters.',
      },
      {
        term: 'Sprinkler Irrigation',
        meaning:
          'Pressurized water pumped through pipes and rotating nozzles to fall over crops like natural rainfall.',
      },
      {
        term: 'Salinization',
        meaning:
          'The buildup of harmful dissolved mineral salts on topsoil when poorly drained irrigation water repeatedly evaporates under hot sun.',
      },
    ],
    sections: [
      {
        heading: 'Major Irrigation Systems in Nigeria',
        paragraphs: [
          'Farmers pick an irrigation system based on water supply, soil slope, crop value, and budget:',
        ],
        bullets: [
          'Surface Irrigation (Furrow & Basin): Water flows by gravity along furrows between ridges (maize, tomatoes) or floods flat level basins surrounded by earth bunds (paddy rice, wheat). Cheap to set up, uses lots of water.',
          'Overhead / Sprinkler Irrigation: Water is pumped through rotating sprinklers mimicking rain. Works on uneven land without levelling; great for maize, vegetables, and lawns, though wind wastes water.',
          'Drip / Trickle Irrigation: Most water-efficient system (~90% efficiency). Delivers drops straight to plant roots, cuts weed growth between rows, and saves fertilizer (fertigation), though pipes have higher initial cost.',
          'Subsurface Irrigation: Pipes buried slightly below ground moisten roots directly without wetting leaves—rare in small farms due to cost and clogging.',
        ],
      },
      {
        heading: 'Effects of Waterlogging & Drainage Methods',
        paragraphs: [
          'Most dry-land crops (maize, yam, cassava, tomato) die rapidly if roots stand in stagnant water for 3–5 days because roots need oxygen for respiration.',
        ],
        bullets: [
          'Surface Drainage (Open Ditches): Shallow trenches dug across low-lying plots sloping gently toward a river/outlet—cheap and common on Nigerian farms.',
          'Subsurface Drainage (Tile / Perforated Pipes): Buried porous pipes lead underground excess water safely away without taking up surface farm space—expensive but neat and long-lasting.',
          'Raised Beds & Cambering: Scooping soil upward into high beds lets rain run into side furrows away from tender crop roots.',
        ],
      },
    ],
    typesList: [
      {name: 'Furrow / Basin Irrigation', description: 'Gravity-fed surface water running along channels or shallow flooded basins.', example: 'Dry-season fadama rice, onion, and tomato farms in Kebbi/Kano.'},
      {name: 'Sprinkler Irrigation', description: 'Rotating overhead nozzles spraying fine water arcs like rainfall.', example: 'Commercial vegetable, sugarcane, and forage farms.'},
      {name: 'Drip Irrigation', description: 'Low-pressure micro-tubes dripping water slowly right onto root zones.', example: 'Greenhouse tomatoes, peppers, and dry-zone orchards.'},
      {name: 'Open-Ditch Drainage', description: 'Surface channels dug to empty standing floodwater cleanly.', example: 'Southern clay valleys and coastal lowlands.'},
    ],
    characteristics: [
      'Irrigation extends cropping from one rainy harvest to 2–3 harvests per year.',
      'Good drainage keeps air circulating inside topsoil pores for healthy root respiration.',
      'Drip systems minimize leaf wetness, drastically reducing fungal blight.',
    ],
    advantages: [
      'Eliminates total crop failure during dry spells or erratic delayed rains.',
      'Allows farmers to grow high-price dry-season vegetables (tomato, pepper, onion) when market prices peak.',
      'Drainage reclaims swampy marshland, warms cold clay soils, and prevents root suffocation and malaria-breeding puddles.',
    ],
    disadvantages: [
      'High setup and fuel/solar-pump costs for pipes, boreholes, and sprinklers.',
      'Over-irrigation without drainage causes waterlogging and salt buildup (salinization).',
      'Open stagnant irrigation canals can breed mosquitoes and water-snail parasites (schistosomiasis) if poorly maintained.',
    ],
    table: {
      title: 'Irrigation Methods Compared',
      headers: ['Method', 'Water Efficiency', 'Initial Cost', 'Best Crops / Conditions'],
      rows: [
        ['Surface (Furrow/Basin)', 'Low (40–60%; evaporation loss)', 'Low', 'Flat land; rice, onions, wheat, maize'],
        ['Sprinkler (Overhead)', 'Moderate (65–75%)', 'Medium–High', 'Gently sloping land; vegetables, turf, cereals'],
        ['Drip (Trickle)', 'Very High (85–95%)', 'High (but saves fuel/water)', 'High-value tomatoes, peppers, orchards, scarce water'],
      ],
    },
    workedExamples: [
      {
        problem: 'A tomato grower in Sokoto has limited borehole water and fierce dry heat. Which irrigation method should he install to save water and cut fungal leaf disease?',
        steps: [
          'Surface flooding loses massive water to evaporation in hot sun.',
          'Sprinklers wet tomato leaves (encouraging leaf blight) and lose spray to wind.',
          'Drip irrigation feeds water directly to roots with almost zero evaporation and keeps leaves dry.',
        ],
        answer: 'Drip (trickle) irrigation — highest water efficiency (~90%) and keeps tomato foliage dry to prevent blight.',
      },
    ],
    keyPoints: [
      'Irrigation adds needed water in dry periods; drainage removes excess harmful water from waterlogged fields.',
      'Drip irrigation is the most water-efficient method; basin/furrow irrigation is cheapest on flat floodplains.',
      'Always pair heavy irrigation with good drainage to prevent salinization and root rot.',
      'Open ditches are cheaper than underground tile drains, though underground drains save surface planting space.',
    ],
    topicSummary:
      'Water control—both supplying water during dry months via irrigation and removing stagnant water via drainage—lets Nigerian farmers harvest safely all year round. Picking water-saving drip systems where water is scarce and building open ditches or raised beds on wet clays protects roots and multiplies income.',
    practiceQuestions: [
      {question: 'Differentiate between irrigation and drainage.', answer: 'Irrigation is the artificial supply of water to dry farmland; drainage is the artificial removal of excess water from waterlogged soil.'},
      {question: 'State three advantages of drip irrigation over furrow irrigation.', answer: 'Uses far less water (minimal evaporation), reduces weed growth between rows, and keeps leaves dry to prevent fungal diseases.'},
      {question: 'Explain why prolonged waterlogging kills dry-land crops like maize and tomato.', answer: 'Water fills all soil pore spaces, displacing oxygen; roots cannot respire, stop absorbing minerals, and rot.'},
      {question: 'What is salinization, and how does it happen on irrigated land?', answer: 'Salt buildup on topsoil caused when irrigation water with dissolved salts repeatedly evaporates without adequate drainage.'},
      {question: 'Mention one advantage and one disadvantage of open-ditch surface drainage compared with underground pipe drainage.', answer: 'Advantage: cheap and easy to dig/inspect. Disadvantage: takes up planting space and blocks tractor movement.'},
    ],
  },
  {
    id: 'ng-agric-t2-7',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'Second Term',
    order: 15,
    title: 'Harvesting, Processing & Storage',
    summary:
      'Maturity signs, safe harvesting tools, threshing/shelling/drying/milling steps, traditional vs modern storage structures (crib, rhombus, barn, silo, PICS bags), and preventing post-harvest losses.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Growing a healthy harvest is only half the battle—in Nigeria, up to 30% to 40% of food is lost AFTER harvest due to bruising, poor drying, mould, rats, and weevils! Proper timing of harvest, clean processing, thorough drying, and secure storage protect farmer profits, preserve nutritional quality, and keep food available all year until the next planting season.',
    definitions: [
      {
        term: 'Harvesting',
        meaning:
          'The timely gathering of mature, ripe crops from the field using clean hands, knives, sickles, or combine harvesters.',
      },
      {
        term: 'Threshing / Shelling',
        meaning:
          'Separating edible grains (rice, millet, beans) from dry pods/stalks (threshing) or stripping maize kernels from dry cobs (shelling).',
      },
      {
        term: 'Winnowing',
        meaning:
          'Using natural breeze or a mechanical fan to blow light dry chaff and dust away from heavier clean grains.',
      },
      {
        term: 'Post-Harvest Loss',
        meaning:
          'Loss in quantity, weight, market value, or safety of crops occurring between field harvest and final consumption by people.',
      },
      {
        term: 'Yam Barn',
        meaning:
          'A shaded, well-ventilated vertical frame structure where sound yam tubers are tied individually with twine off damp ground to stop rotting.',
      },
      {
        term: 'Hermetic (Airtight) Storage',
        meaning:
          'Sealing thoroughly dry grain inside oxygen-proof metal silos or triple-layer plastic (PICS) bags so insects suffocate naturally without toxic dust.',
      },
    ],
    sections: [
      {
        heading: 'Recognizing Maturity Signs Before Harvesting',
        paragraphs: [
          'Harvesting too early yields shrivelled, watery, fast-spoiling produce; harvesting too late invites shattering, birds, rain rot, and weevil attack:',
        ],
        bullets: [
          'Maize (dry grain): Husks turn papery brown, kernels feel hard under fingernail pressure (black layer at kernel base).',
          'Cassava: Lower leaves turn yellow and drop, soil cracks slightly around swollen tubers (9–18 months).',
          'Yam: Vines and leaves turn yellow and wither completely dry (8–10 months).',
          'Rice / Sorghum: Panicles droop and grains turn golden-yellow and firm.',
          'Tomato / Pepper: Fruit shifts cleanly from green to bright red/yellow (pick slightly firm if trucking long distances).',
        ],
      },
      {
        heading: 'Drying & Storage Structures Used in Nigeria',
        paragraphs: [
          'Moisture is the #1 enemy of stored grains! Always sun-dry or mechanically dry grains down to 12% moisture or below before sealing them into any store—damp grain heats up, moulds, and produces deadly aflatoxin poison.',
        ],
        bullets: [
          'Silos (Concrete/Metal): Airtight tall cylinders for bulk long-term commercial grain storage—blocks rats, rain, and insects.',
          'PICS (Hermetic Triple-Layer) Bags: Affordable Nigerian innovation using two inner airtight plastic liners inside a woven sack—kills bean and maize weevils safely by cutting off oxygen.',
          'Maize Crib: Elevated slatted wooden/wire frame letting dry breezes pass through unhusked/husked cobs to finish drying.',
          'Rhombus (Rumbu): Traditional northern Nigerian raised mud-and-thatch granary sealed tightly for millet and sorghum.',
          'Yam Barn: Shaded airy shed with upright poles where tubers are tied apart so rot cannot spread from one yam to the next.',
          'Cold Rooms / Solar Dryers: Extend shelf life of perishable tomatoes, pepper, fish, and leafy greens.',
        ],
      },
    ],
    typesList: [
      {name: 'Primary Processing', description: 'Basic cleaning, peeling, shelling, winnowing, sun-drying, and grading right after harvest.', example: 'Shelling maize, winnowing rice, peeling cassava.'},
      {name: 'Secondary Processing', description: 'Converting raw produce into stable higher-value food goods.', example: 'Frying cassava into garri, milling maize to flour, pressing palm oil.'},
      {name: 'Dry Grain Storage', description: 'Low-moisture (<12%) airtight storage protecting cereals and pulses.', example: 'Metal silos, hermetic PICS bags, mud rhombus.'},
      {name: 'Fresh Tuber / Perishable Storage', description: 'Cool, shaded, ventilated or refrigerated storage preventing bruising and rot.', example: 'Yam barns, cold rooms, ventilated crates.'},
    ],
    characteristics: [
      'Clean, dry, unbruised produce always stores far longer than cracked or wet harvests.',
      'Stores must be elevated off damp ground, leak-proof, cool, shaded, and swept spotless before new harvest arrives.',
      'Processing converts perishable crops into shelf-stable income earners.',
    ],
    advantages: [
      'Allows farmers to wait until market prices rise months after peak harvest glut—doubling income!',
      'Guarantees year-round household food supply and clean seed reserves for next planting season.',
      'Prevents dangerous fungal aflatoxin contamination in groundnuts and maize.',
    ],
    disadvantages: [
      'Modern metal silos and cold rooms require high capital and steady power supply.',
      'Storing damp grain seals moisture inside, causing rapid moulding and total loss.',
      'Traditional open barns remain vulnerable to fire, termites, and rodents if poorly guarded.',
    ],
    table: {
      title: 'Nigerian Storage Structures & Best Produce',
      headers: ['Structure', 'Material', 'Best Crop Stored', 'Key Strength'],
      rows: [
        ['Metal / Concrete Silo', 'Steel / reinforced concrete', 'Bulk maize, rice, wheat, beans', 'Airtight, rat-proof, very long life'],
        ['PICS Hermetic Bag', 'Triple-layer polythene + sack', 'Cowpea, maize, sorghum', 'Cheap; kills weevils without chemicals'],
        ['Yam Barn', 'Shaded timber poles + twine', 'Fresh yam tubers', 'Great airflow stops rapid rotting'],
        ['Rhombus (Rumbu)', 'Raised mud wall + thatch roof', 'Millet, guinea corn, groundnut', 'Low local cost; cool interior'],
        ['Maize Crib', 'Elevated slatted wood/mesh', 'Cob maize', 'Natural drying airflow off wet earth'],
      ],
    },
    workedExamples: [
      {
        problem: 'A trader buys 100 bags of freshly shelled maize straight after rain and seals them immediately inside airtight plastic bags. Two weeks later the maize turns green and smelly. Explain why and how to prevent it.',
        steps: [
          'Freshly harvested rain-soaked maize has high moisture (>18%).',
          'Sealing damp grain traps moisture with zero airflow, encouraging rapid fungal mould growth and aflatoxin.',
          'Prevention: sun-dry or oven-dry grain to ≤12% moisture (kernels crack crisply when bitten) BEFORE sealing in airtight bags.',
        ],
        answer: 'High moisture trapped inside airtight bags caused rapid fungal moulding. Dry grains thoroughly to ≤12% moisture before sealing.',
      },
    ],
    keyPoints: [
      'Dry cereals and beans to ≤12% moisture before storage to block mould and dangerous aflatoxin.',
      'Airtight PICS bags kill bean weevils safely by starving them of oxygen—zero toxic chemicals needed.',
      'Use plastic crates instead of flimsy raffia baskets for tomatoes to slash crushing loss during transport.',
      'Clean and disinfect old grain stores thoroughly BEFORE moving the new harvest inside.',
    ],
    topicSummary:
      'Proper harvesting, drying, processing, and secure storage protect Nigerian farmers from devastating 30–40% post-harvest losses. Combining timely maturity checks, crisp drying (<12% moisture for grains), hygienic barns, and airtight silos or PICS bags preserves food quality, stops aflatoxin, and raises farm profit.',
    practiceQuestions: [
      {question: 'Differentiate between threshing, shelling, and winnowing.', answer: 'Threshing separates grain from stalks/pods (e.g., rice); shelling removes maize kernels from cobs; winnowing blows light chaff away from clean heavy grain.'},
      {question: 'How do hermetic (PICS) bags stop bean weevils without using insecticide?', answer: 'When sealed airtight, insects inside consume the remaining oxygen and suffocate naturally.'},
      {question: 'State four signs that a storage grain or groundnut lot is unsafe due to dampness.', answer: 'Musty smell, clumping/sticking together, visible green/white mould growth, and warm/heating core inside the sack.'},
      {question: 'Why are fresh yam tubers tied vertically off the ground inside a shaded barn?', answer: 'Prevents ground dampness, improves cool airflow around each tuber, and allows quick inspection so rotten tubers are removed before infecting others.'},
      {question: 'Give three causes of post-harvest losses in Nigerian markets.', answer: 'Rough handling/bruising during transport, incomplete drying causing mould/aflatoxin, and attacks by rats and storage weevils.'},
    ],
  },
  {
    id: 'ng-agric-t2-8',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'Second Term',
    order: 16,
    title: 'Forestry & Soil Erosion Control',
    summary:
      'Forest types and uses in Nigeria, afforestation vs deforestation, types of water/wind erosion (splash, sheet, rill, gully), and proven erosion control measures.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Forests are far more than timber. Across Nigeria—from mangrove swamps in the Niger Delta and rainforests in Cross River and Ondo to savanna woodlands across the North—trees regulate rainfall, shelter wildlife, supply medicine and fuelwood, anchor steep slopes with deep roots, and block harsh harmattan winds. When trees are cleared carelessly, violent tropical rain strips fertile topsoil away into devastating gullies.',
    definitions: [
      {
        term: 'Forestry',
        meaning:
          'The scientific planting, protection, management, and sustainable harvesting of forest trees, timber, and wildlife habitats.',
      },
      {
        term: 'Afforestation',
        meaning:
          'Planting trees deliberately on bare land where NO forest previously existed to create new woodland, windbreaks, or erosion barriers.',
      },
      {
        term: 'Reforestation',
        meaning:
          'Replanting trees on land that previously had a forest before it was cleared by logging, farming, or fire.',
      },
      {
        term: 'Deforestation',
        meaning:
          'The permanent clearing and destruction of forests for logging, farming, urbanization, or firewood without adequate replanting.',
      },
      {
        term: 'Soil Erosion',
        meaning:
          'The wearing away and washing or blowing away of fertile topsoil from one place to another by moving water, wind, or gravity.',
      },
      {
        term: 'Agroforestry',
        meaning:
          'Integrating useful trees (such as leucaena, mango, moringa, or oil palm) directly alongside food crops or pasture on the same farm.',
      },
    ],
    sections: [
      {
        heading: 'Stages of Water Erosion (Least Severe to Most Severe)',
        paragraphs: [
          'Understanding how small rain splashes grow into catastrophic gullies (like those in parts of Anambra, Abia, Imo, and Enugu) shows why early ground cover matters so much:',
        ],
        bullets: [
          '1. Splash Erosion: Heavy raindrops hit bare soil like tiny bombs, loosening and bouncing fine particles upward.',
          '2. Sheet Erosion: Thin uniform sheets of muddy rainwater slide downhill, quietly stripping away the richest dark topsoil.',
          '3. Rill Erosion: Runoff gathers into small narrow finger-like channels across the field—still fixable by ploughing/ridging.',
          '4. Gully Erosion: Untreated rills widen and deepen into massive steep ravines that swallow entire roads, houses, and farmland!',
        ],
      },
      {
        heading: 'Proven Soil Erosion Control Methods',
        paragraphs: [
          'Stopping erosion always rests on two principles: shield soil from direct raindrop/wind impact, and slow moving water down so it soaks gently into the ground:',
        ],
        bullets: [
          'Cover Cropping: Planting low spreading legumes (mucuna, cowpea, sweet potato, melon) to blanket bare soil and enrich nitrogen.',
          'Mulching: Spreading dry grass, leaves, or crop stalks around crops to absorb raindrop force and reduce evaporation.',
          'Contour Ploughing & Strip Cropping: Ridging across hill slopes alternating thick grass/legume strips with open row crops.',
          'Terracing: Cutting steep hills into flat step-like benches (widely used in Jos/Mambilla highlands) that trap runoff completely.',
          'Windbreaks (Shelterbelts): Planting dense rows of fast trees (neem, eucalyptus, cashew) perpendicular to harmattan winds in northern Nigeria.',
          'Check Dams & Grassed Waterways: Building stone/sandbag barriers inside young gullies and lining drainage paths with tough vetiver/Bahama grass.',
        ],
      },
    ],
    typesList: [
      {name: 'Mangrove Swamp Forest', description: 'Salt-tolerant coastal trees stabilizing muddy tidal creeks.', example: 'Niger Delta (Rivers, Bayelsa, Delta, Akwa Ibom).'},
      {name: 'Tropical Rainforest', description: 'Dense tall evergreen canopy rich in iroko, mahogany, obeche, and wildlife.', example: 'Cross River, Edo, Ondo, Ogun.'},
      {name: 'Guinea & Sudan Savanna', description: 'Tall grass mixed with scattered fire-hardy trees (shea, locust bean, baobab).', example: 'Benue, Kwara, Niger, Kaduna, Kano.'},
      {name: 'Sahel Savanna', description: 'Sparse thorny shrubs and dry grasses facing strong desertification risk.', example: 'Borno, Yobe, Jigawa, Sokoto borders.'},
    ],
    characteristics: [
      'Intact forest canopies break heavy raindrops gently into soft drips and build spongy humus-rich leaf litter.',
      'Deep intertwined tree roots lock soil slopes firmly together even during violent storms.',
      'Healthy Nigerian forests conserve freshwater springs and unique biodiversity (Cross River gorillas, Yankari elephants).',
    ],
    advantages: [
      'Supplies sustainable timber (mahogany, iroko, teak), poles, paper pulp, fruits, honey, and herbal medicines.',
      'Prevents gully erosion, silting of rivers, flooding, and desert encroachment.',
      'Absorbs carbon dioxide (reducing climate change), cools local weather, and protects wildlife tourism.',
    ],
    disadvantages: [
      'Strict forest reserves limit immediate land expansion for shifting farming if communities lack modern alternatives.',
      'Planting commercial timber species (like teak or mahogany) takes 15–40 years before full harvest income arrives.',
    ],
    causes: [
      'Uncontrolled logging, firewood cutting, and charcoal burning without replanting.',
      'Slash-and-burn shifting cultivation and urban road/housing expansion.',
      'Overgrazing and leaving bare sloping farms unmulched during heavy rains.',
    ],
    effects: [
      'Severe loss of fertile A-horizon topsoil and crashing farm yields.',
      'Massive destructive gullies collapsing roads, homes, and electric lines.',
      'Desertification advancing southward in arid northern Nigeria.',
      'Extinction of wildlife species and drier streams during harmattan.',
    ],
    table: {
      title: 'Afforestation vs Reforestation vs Deforestation',
      headers: ['Term', 'Meaning', 'Effect on Soil & Climate'],
      rows: [
        ['Afforestation', 'Planting trees on land that had NO previous forest', 'Stops erosion, creates windbreaks, cools climate'],
        ['Reforestation', 'Replanting trees on recently cleared/logged forestland', 'Restores biodiversity, timber, and humus layer'],
        ['Deforestation', 'Clearing forests permanently without replanting', 'Fuels erosion, flooding, drought, and habitat loss'],
      ],
    },
    workedExamples: [
      {
        problem: 'A farmer on a steep hill in Plateau State notices small finger-like runoff channels forming after rain. Identify the erosion stage and name two immediate fixes.',
        steps: [
          'Narrow finger-like channels = Rill erosion (Stage 3 — right before dangerous gully erosion!).',
          'Immediate fixes: reshape soil across the slope (contour ridging/terracing) and plant tough grass strips (e.g., vetiver grass) + cover crops.',
        ],
        answer: 'Rill erosion. Fix immediately with contour ridges/terracing and planting grass strips/cover crops across the slope before gullies form.',
      },
    ],
    keyPoints: [
      'Water erosion sequence: Splash → Sheet → Rill → Gully (toughest and most destructive).',
      'Afforestation = new forest where none existed; Reforestation = replanting where forest was cleared.',
      'Vetiver grass strips, cover crops, mulching, contour ridges, terracing, and shelterbelts are Nigeria’s best erosion controls.',
      'Avoid illegal logging and bush burning; always replace every cut tree with two new seedlings.',
    ],
    topicSummary:
      'Nigeria’s mangrove, rainforest, and savanna woodlands protect fertile topsoil, supply timber and medicines, shelter wildlife, and stabilize local rainfall. Stopping deforestation and acting early against splash, sheet, and rill erosion through afforestation, cover crops, mulching, contour ridging, terracing, and windbreaks safeguards land for future generations.',
    practiceQuestions: [
      {question: 'Distinguish between afforestation and reforestation.', answer: 'Afforestation plants trees on bare land that had no previous forest; reforestation replants trees on land where a previous forest was cut down.'},
      {question: 'List the four stages of water erosion in order from mildest to most severe.', answer: 'Splash erosion → Sheet erosion → Rill erosion → Gully erosion.'},
      {question: 'Give four ways farmers can prevent wind erosion in northern Nigeria.', answer: 'Plant dense tree windbreaks/shelterbelts, keep soil covered with mulch/cover crops, avoid overgrazing, and minimize bare ploughing during dry harmattan.'},
      {question: 'State four economic benefits of Nigerian forests.', answer: 'Provide timber/furniture wood, herbal medicines, non-timber foods (bush mango/honey), and wildlife tourism income.'},
      {question: 'What is agroforestry, and give one practical example?', answer: 'Growing useful trees alongside food crops or pasture on the same land—e.g., intercropping maize with oil palm or nitrogen-fixing leucaena alley trees.'},
    ],
  },
];
