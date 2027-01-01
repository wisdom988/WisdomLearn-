import type { ExtraSubjectTopic } from '../../types';

export const ANIMAL_HUSB_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-animal-husb-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'Second Term',
    order: 9,
    title: 'Animal Nutrition & Feed Formulation',
    summary:
      'Six livestock nutrient classes (water, energy carbs/fats, proteins, minerals—Ca:P balance & bone meal, vitamins, fibre), Concentrates vs Roughages, Maintenance vs Production rations ("Flushing" & "Steaming-Up"!), anti-nutritional toxins (aflatoxin, gossypol, trypsin inhibitor), and the Pearson Square mathematical feed formulation method!',
    readMinutes: 17,
    notes: [],
    introduction:
      'Feed swallows 65–75% of every commercial poultry and pig farm’s total budget! Guessing feed sacks blindly—"throw extra maize in and hope hens lay"—burns cash while starving birds of essential Methionine, Lysine, or shell-building Calcium! Modern Animal Nutrition blends cheap Nigerian energy grains, protein cakes, and bone minerals cleanly down to the exact percentage using the ultra-fast PEARSON SQUARE!',
    definitions: [
      { term: 'Concentrates vs Roughages', meaning: 'Concentrates pack high energy/protein with low crude fibre (<18% CF: maize, sorghum, soybean meal, groundnut cake, fishmeal); Roughages hold >18% bulky cellulose fibre fueling ruminant guts (grass, hay, silage, straw!).' },
      { term: 'Maintenance Ration vs Production Ration', meaning: 'Maintenance Ration supplies JUST enough daily nutrients to keep a resting animal alive at constant body weight; Production Ration adds EXTRA protein/energy/minerals above maintenance for milk, eggs, rapid meat, pregnancy ("Steaming-Up"), or breeding ("Flushing")!' },
      { term: 'Flushing & Steaming-Up', meaning: 'FLUSHING boosts ewe/doe/sow energy 2–3 weeks BEFORE mating to maximize multiple ovulations (twins/triplets!); STEAMING-UP feeds pregnant cows/ewes extra concentrates during the LAST 6–8 weeks before birth for healthy birth weight & rich colostrum!' },
      { term: 'Pearson Square Method', meaning: 'Simple geometric cross-subtraction diagram calculating the EXACT mixing parts/percentages of TWO ingredients (say 10% CP Maize + 44% CP Soybean Meal) needed to hit ANY exact target protein % (say 18% CP Grower Mash)!' },
      { term: 'Feed Anti-Nutrients (Gossypol, Aflatoxin, Trypsin Inhibitor)', meaning: 'Natural or mould toxins lowering growth: raw soybeans hold Trypsin Inhibitors (destroy via roasting/extrusion!), cottonseed cake holds toxic Gossypol (safe mostly for adult cattle, dangerous for piglets/layers!), and damp nuts hold Aflatoxin!' },
    ],
    formulas: [
      { label: 'Pearson Square Diagonal Cross Rule', expression: '  [Feed A: A% CP]               |B - Target| = Parts of Feed A\n                     \\         /\n                      [Target%]\n                     /         \\\n  [Feed B: B% CP]               |A - Target| = Parts of Feed B\n  Total Parts = (Parts A + Parts B)  ──▶  % A = (Parts A ÷ Total) × 100!', notes: 'ALWAYS subtract diagonally (never vertically!) and drop minus signs—target MUST lie strictly BETWEEN Feed A and Feed B percentages!' },
      { label: 'Daily Ration Balance Principles', expression: 'Total Ration = Maintenance Base + Production Surplus (Eggs / Milk / Gain / Late Fetus)\nLaying Hen Calcium Rule: ~3.5–4.0% Ca (add Limestone/Oyster shell—NEVER overdose chicks with high layer Calcium!)', notes: 'Feeding high-Calcium 4% layer mash directly to young growing chicks damages chick kidneys fatally!' },
    ],
    sections: [
      {
        heading: 'Matching Nutrients, Roughages, Concentrates & Strategic Rations',
        paragraphs: [
          'Every livestock ration must balance six essentials: Water (animals die of thirst 5× faster than starvation—a laying hen drinks ~2× the weight of feed she eats!), Energy Carbohydrates/Fats (maize, sorghum, cassava chips, palm kernel cake PKC, vegetable oil), Amino-Acid Protein (soybean meal rich in Lysine, groundnut cake GNC, fishmeal rich in Methionine, blood meal), Macro/Trace Minerals (Calcium & Phosphorus at ~2:1 via bone meal/dicalcium phosphate/oyster shell plus common salt NaCl), Vitamins (fat-soluble ADEK & water-soluble B-complex via premix), and balanced Roughage!',
          'Smart seasonal rationing boosts herd output cleanly without wasting expensive protein: feed low-cost roughages + salt licks to non-pregnant dry cows ("Maintenance"), flush empty ewes gently 3 weeks pre-tupping ("Flushing") to lift twin lambing rate by 20–30%, and step up quality concentrates cleanly during late pregnancy ("Steaming-Up") and peak lactation!',
        ],
      },
      {
        heading: 'Step-by-Step Feed Mixing via the Pearson Square',
        paragraphs: [
          'Feed millers mix balanced rations down to the decimal without expensive software using the classic Pearson Square! Remember two ironclad conditions: 1) One ingredient MUST sit BELOW the target protein % (energy grain like Maize ~9–10% CP) and the other ABOVE target (protein cake like Soybean Meal ~44% CP or GNC ~45% CP); 2) Always subtract along the DIAGONALS ignoring negative signs, then express each side as a % or kg of your batch!',
          'When formulation includes fixed mineral/premix slots (say 5% Bone Meal + Limestone + Salt + Premix = 5 kg per 100 kg), mix the remaining 95 kg strictly from Maize + Soya by adjusting the protein target of the 95 kg grain-cake mix upward (`Target ÷ 0.95`!) so the finished 100 kg bag hits the EXACT target protein cleanly!',
        ],
      },
    ],
    typesList: [
      { name: 'Basal Energy Concentrates', description: 'Maize, guinea corn/sorghum, millet, cassava chips, wheat offal, PKC.', example: 'Forms 50–65% of poultry/pig rations; low ~8–12% CP.' },
      { name: 'Protein Concentrates & Minerals', description: 'Roasted/toasted Soybean meal, Groundnut cake (GNC), Fishmeal, Bone meal, Oyster shell.', example: 'Never feed raw un-toasted whole soybeans to chicks/pigs!' },
      { name: 'Ruminant Roughages & Supplements', description: 'Guinea grass, elephant grass, cowpea haulms, urea-molasses blocks.', example: 'Urea supplies cheap nitrogen ONLY to ruminants (<1–2% diet max!).' },
    ],
    characteristics: [
      'Target protein % in a Pearson Square MUST sit strictly between the low and high feed values.',
      'Flushing happens BEFORE mating (lifts ovulation); Steaming-Up happens LATE in pregnancy (lifts birth weight/milk).',
      'Adults ruminants convert small safe levels of non-protein Urea into microbial protein; pigs/poultry CANNOT and get poisoned!',
      'Store all milled feeds strictly elevated on dry pallets away from humid floors to prevent Aflatoxin mould.',
    ],
    advantages: [
      'Pearson Square calculates exact least-cost kg weights in under 60 seconds cleanly.',
      'Flushing and Steaming-Up deploy expensive concentrates ONLY during highest biological payback windows.',
      'Using local Nigerian wheat offal, rice bran, and palm kernel cake cuts imported feed dependency sharply.',
    ],
    disadvantages: [
      'Feeding high-calcium Laying Mash (~4% Ca) to broiler starters or pullets damages young kidneys.',
      'Cottonseed cake gossypol stains egg yolks ugly olive-green unless strictly limited (<5%) or treated with iron.',
      'Excess urea mixing errors (>3% cattle dry matter) trigger fatal acute ammonia poisoning.',
    ],
    table: {
      title: 'Common Nigerian Feedstuffs Profile Chart',
      headers: ['Ingredient', 'Class', 'Approx. Crude Protein (%)', 'Key Caution / Best Animal'],
      rows: [
        ['Yellow / White Maize', 'Energy Concentrate', '~9–10%', 'Check cleanly for damp yellow Aflatoxin mould!'],
        ['Soybean Meal (Toasted)', 'Plant Protein', '~44–46%', 'Rich in Lysine; MUST be heat-toasted against trypsin inhibitor!'],
        ['Groundnut Cake (GNC)', 'Plant Protein', '~42–45%', 'High protein yet watch Aflatoxin; low in Lysine/Methionine'],
        ['Fishmeal (60–65%)', 'Animal Protein', '~60–65%', 'Complete amino acids + Ca/P; pricey—use ~2–5% starter boost'],
        ['Wheat Offal / Rice Bran', 'Medium Energy / Fibre', '~14–16% / 12%', 'Great bulk filler for growers, layers, pigs & cattle!'],
        ['Oyster Shell / Bone Meal', 'Mineral Supplement', '0% CP (38% Ca / P)', 'Bone meal gives BOTH Ca + P; Oyster shell gives pure Ca for eggshells!'],
      ],
    },
    diagram: {
      title: 'Worked Pearson Square Cross Calculation',
      ascii:
        '  Maize (10% CP) ───────────┐     ┌──── 24 Parts Maize  (44 - 20 = 24)\n' +
        '                            [ 20% ]\n' +
        '  Soybean Meal (44% CP) ────┘     └──── 10 Parts Soya   (20 - 10 = 10)\n' +
        '                                      Total = 34 Parts!',
      description: 'Diagonal subtraction immediately splits 34 parts cleanly into 24 parts Maize + 10 parts Soybean Meal.',
    },
    workedExamples: [
      {
        problem: 'Using the Pearson Square, formulate a 100 kg batch of 20% Crude Protein (CP) Grower Mash using Yellow Maize (10% CP) and Toasted Soybean Meal (44% CP). Find exact kilograms of Maize and Soybean Meal.',
        steps: [
          'Place 20% CP in centre; Maize 10% top-left; Soya 44% bottom-left.',
          'Subtract diagonally: Top-right (Maize Parts) = |44 − 20| = 24 parts; Bottom-right (Soya Parts) = |10 − 20| = 10 parts.',
          'Total Parts = 24 + 10 = 34 parts.',
          'Maize Weight = (24 / 34) × 100 kg = 70.59 kg (~70.6 kg).',
          'Soybean Meal Weight = (10 / 34) × 100 kg = 29.41 kg (~29.4 kg).',
          'Quick Proof: (70.59 × 0.10) + (29.41 × 0.44) = 7.06 + 12.94 = 20.00 kg CP (Exact 20.0%!).',
        ],
        answer: '70.6 kg Yellow Maize + 29.4 kg Toasted Soybean Meal = 100 kg at exact 20.0% CP.',
      },
      {
        problem: 'Distinguish "Flushing" from "Steaming-Up" in sheep & cattle production.',
        steps: [
          'FLUSHING: Extra high-energy/protein feeding for 2–3 weeks BEFORE mating/tupping to lift body condition and raise twin-egg ovulation!',
          'STEAMING-UP: Extra concentrate ration fed during the LAST 6–8 weeks of gestation to build fast fetal growth, strong lamb/calf birth weight, and rich mammary colostrum!',
        ],
        answer: 'Flushing precedes mating to boost twin ovulation; Steaming-Up backs late pregnancy for strong birth weight and colostrum.',
      },
    ],
    keyPoints: [
      'Concentrates supply dense energy/protein (<18% fibre); Roughages supply fibrous bulk (>18% fibre) for ruminants.',
      'Maintenance feeds keep resting animals steady; Production rations fuel eggs, milk, growth, flushing, and steaming-up.',
      'Use the Pearson Square diagonal subtraction method cleanly to balance any two feeds to exact target CP%.',
      'Toast soybeans against Trypsin Inhibitors, inspect maize/GNC for Aflatoxins, and limit cottonseed gossypol in layers.',
      'Never feed high-calcium Layer Mash (~4% Ca) to growing chicks, and keep Urea strictly for ruminants ONLY.',
    ],
    topicSummary:
      'Strategic livestock feeding balances concentrates, roughages, minerals, flushing/steaming-up schedules, toxin screening, and exact Pearson Square formulations.',
    practiceQuestions: [
      { question: 'Calculate the exact kg of Sorghum (10% CP) and Groundnut Cake (45% CP) needed for a 70 kg bag of 18% CP poultry ration using the Pearson Square.', answer: 'Sorghum parts = 45 − 18 = 27; GNC parts = 18 − 10 = 8; Total = 35 parts! Sorghum = (27/35)×70 = 54 kg; GNC = (8/35)×70 = 16 kg.', explanation: 'Check: (54×0.10)+(16×0.45) = 5.4 + 7.2 = 12.6 kg / 70 kg = 18.0% CP!' },
      { question: 'Explain the exact difference between Maintenance Ration and Production Ration.', answer: 'Maintenance Ration supplies minimal energy/protein solely to keep a non-producing animal healthy at steady weight; Production Ration supplies extra nutrients specifically for milk, eggs, growth, work, or fetal development.', explanation: 'Non-producing dry animals need only maintenance until steaming-up.' },
      { question: 'Why is Bone Meal or Dicalcium Phosphate often paired alongside Oyster Shell in poultry rations?', answer: 'Oyster shell supplies almost pure Calcium (needed heavily by layers for shells), whereas Bone Meal supplies BOTH Calcium and essential Phosphorus in balanced ~2:1 bone-building ratio!', explanation: 'Phosphorus drives skeletal growth and energy ATP.' },
      { question: 'Why can adult cattle safely digest small carefully mixed Urea (non-protein nitrogen) whereas pigs and broilers are poisoned by it?', answer: 'Rumen bacteria incorporate ammonia from Urea directly into bacterial amino-acid proteins; monogastric pigs and chickens lack rumen bacteria so toxic ammonia floods straight into blood!', explanation: 'Never mix ruminant urea blocks into poultry or pig feed!' },
      { question: 'State one anti-nutritional toxin found in: (a) Raw unheated Soybeans, (b) Raw Cottonseed Cake, (c) Damp stored Maize.', answer: '(a) Trypsin inhibitor (breaks with heat); (b) Gossypol (stains egg yolks olive/harms piglets); (c) Aflatoxin (deadly liver/growth mould poison!).', explanation: 'Quality testing raw ingredients protects flock survival.' },
      { question: 'Why should Flushing NEVER be continued heavily late into hot early embryonic pregnancy without tapering back toward maintenance?', answer: 'Over-fat overheated sows/ewes suffer early embryo mortality after ovulation—flush strictly pre-mating through breeding, then feed steady balanced levels!', explanation: 'Wait until the final 6–8 weeks to Steam-Up!' },
    ],
  },
  {
    id: 'sss-animal-husb-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'Second Term',
    order: 10,
    title: 'Pasture & Forage Management',
    summary:
      'Natural vs Cultivated Established Pastures, top Nigerian forage Grasses (Elephant grass Pennisetum purpureum, Guinea grass Panicum maximum, Giant Star grass Cynodon, Gamba grass Andropogon) & Legumes (Stylosanthes, Centrosema, Pueraria, Leucaena/Gliricidia), Stocking Rate & Rotational Grazing preventing overgrazing, plus Dry-Season Forage Preservation (Hay curing vs Anaerobic Silage pit fermentation!).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every April–October across Nigeria, fresh emerald savannah grasses surge taller than a bull’s horns—yet by February dry Harmattan turns ranges dusty brittle straw while wandering herds shed ribs and milk! Cultivated Grass-Legume Pastures and dry-season Hay & Silage preservation end that brutal boom-and-bust hunger cycle cleanly: capturing rich June–August protein grass at its lush nutritional peak and locking it safely inside dry stacked Hay bales or airtight pickled Silage pits until dry-season prices soar!',
    definitions: [
      { term: 'Forage Grasses vs Forage Legumes', meaning: 'Grasses (Guinea, Elephant, Gamba, Giant Star) supply high biomass energy/fibre; Legumes (Stylosanthes, Centrosema, Pueraria, Leucaena) fix atmospheric Nitrogen into soil nodules AND double crude protein (~16–24% CP)!' },
      { term: 'Rotational Grazing & Paddocking', meaning: 'Dividing fenced pasture into 4–8 paddocks grazed briefly in sequence while rested paddocks regrow lush shoots—halting selective weed takeover AND breaking intestinal worm cycles!' },
      { term: 'Carrying Capacity & Stocking Rate', meaning: 'Carrying Capacity is the MAXIMUM animal units a hectare sustains safely year-round without pasture ruin; Stocking Rate is the ACTUAL animals placed on it (Overstocking causes bare trampled erosion!).' },
      { term: 'Hay Making (Sun-Curing Dry <15% Moisture)', meaning: 'Cutting lush pasture just BEFORE full flowering, drying cleanly in swaths to ~15% moisture so green leaves & Vitamin A stay intact without heating mouldy in stacked barns.' },
      { term: 'Silage Making (Anaerobic Lactic Fermentation)', meaning: 'Chopping wilted green maize/elephant grass (~65–70% moisture), adding optional molasses, compacting TIGHTLY to squeeze ALL air out inside sealed pits/drums so Lactobacillus turns sugars into preservative Lactic Acid (~pH 4.0)!' },
    ],
    formulas: [
      { label: 'Golden Grass-Legume Mixture Rule', expression: 'Ideal Tropical Cultivated Pasture = ~60–70% Vigorous Grass + ~30–40% Nitrogen-Fixing Legume!\nBenefits: Grass feeds cattle energy + shields soil; Legume fixes FREE soil N + lifts Dry-Season Protein!', notes: 'Mixed grass-legume pastures yield healthier weight gains cleanly without chemical nitrogen bags!' },
      { label: 'Hay vs Silage Critical Rule', expression: '• HAY: Needs SUNNY DRY SPELL → Dry strictly below 15% moisture (wet bales overheat & catch spontaneous fire/mould!)\n• SILAGE: Works EVEN IN RAINY SEASON! → Chop + Compact TIGHT (Zero Air!) + Seal Airtight → pH ~4.0!', notes: 'Silage relies on ANAEROBIC bacteria—any loose air pockets rot dark slimy butyric compost instead of sweet fragrant green-gold silage!' },
    ],
    sections: [
      {
        heading: 'Establishing Grass-Legume Pastures & Rotational Paddock Control',
        paragraphs: [
          'Always establish a productive cultivated pasture cleanly: clear stumps, plough & harrow seedbeds, inoculate legume seeds if new, sow mixes right at early rainy season onset—combining top Nigerian grasses like Elephant Grass (Pennisetum purpureum — giant biomass "cut-and-carry" zero-grazing!), Guinea Grass (Panicum maximum — leafy palatable savannah favourite), Giant Star Grass (Cynodon nlemfuensis — creeping erosion-stopping turf!), and Gamba Grass (Andropogon gayanus — drought-hardy northern champion) alongside creeping Centrosema, Stylosanthes ("Stylo"), Pueraria ("Kudzu"), or protein-packed Leucaena browse trees!',
          'Never leave animals continuously chewing one giant unfenced field ("Continuous Grazing"): cattle devour tasty young leaves down to root crowns while leaving tough spiky weeds untouched to seed! Splitting pasture with barbed/electric fences into 6–8 Rotational Paddocks grazed for ~5–7 days and rested ~35–42 days lets deep roots recharge, suppresses weeds, and starves parasitic worm larvae before herds return!',
        ],
      },
      {
        heading: 'Hay vs Silage Making: Locking Wet-Season Surplus for Dry Months',
        paragraphs: [
          'Wait too late until October when grass turns yellow woody stalks and nutritional value crashes! Cut pasture for Hay or Silage right at the **Boot / Early-Flowering Stage** when protein, digestible sugar, and leaf-to-stem ratio peak! For **Hay**, mow cleanly on sunny dry forecasts, ted/turn gently so brittle nutritious legume leaves don’t shatter off onto the soil, bale tightly under 15% moisture, and stack elevated off damp concrete inside dry ventilated sheds.',
          'During peak June–August rainstorms when sun-drying Hay is impossible, make **Silage** cleanly instead! Chop fresh wilted green maize, sorghum, or elephant grass into short 2–5 cm pieces (so it packs rock-tight!), spread thin layers inside a concrete pit, plastic drum, or polythene trench, spray thin molasses + water if cutting low-sugar grasses (feeding lactic bacteria!), tramp/roll EVERY inch ruthlessly to drive oxygen completely out, and seal air-tight with heavy weighted plastic sheeting! Within 21 days, pH drops to ~3.8–4.2—yielding tangy, green-gold high-energy silage lasting untouched for years until opened!',
        ],
      },
    ],
    typesList: [
      { name: 'Tropical Pasture Grasses', description: 'Elephant grass (tall cut-and-carry), Guinea grass, Giant Star, Northern Gamba grass.', example: 'Elephant grass thrives best chopped fresh in zero-grazing troughs!' },
      { name: 'Nitrogen-Fixing Legumes', description: 'Centrosema, Stylosanthes, Pueraria, Calopogonium, Leucaena tree.', example: 'Fixes atmospheric N₂ while keeping cattle protein >14–20% CP!' },
      { name: 'Hay vs Silage Preservation', description: 'Sun-dried <15% moisture Hay vs airtight acidic ~pH 4.0 fermented Silage.', example: 'Cut at Early-Flowering stage BEFORE tough woody lignification!' },
    ],
    characteristics: [
      'Cutting grass BEFORE heavy full seeding captures peak digestible protein and sugars.',
      'Zero oxygen ("anaerobic compaction") is the #1 non-negotiable secret of sweet lactic Silage.',
      'Over-wet uncured Hay (<85% dry matter) heats up inside stacks, breeding deadly moulds or spontaneous fire!',
      'Rotational grazing rests grazed paddocks 30–45 days, breaking tick and stomach-worm cycles cleanly.',
    ],
    advantages: [
      'Grass-legume pastures save costly urea fertilizer bills and eliminate dry-season herd weight crashes.',
      'Silage turns rainy-season lush maize/elephant grass into succulent feed regardless of rain clouds.',
      'Zero-grazing ("cut-and-carry" Elephant grass) protects cattle completely from snakebites, ticks, and mud.',
    ],
    disadvantages: [
      'Rough handling turns dried legume leaves brittle, losing 50% of Hay’s protein right on the field.',
      'Punctured torn plastic over a Silage pit lets air and rain leak in, rotting silage dark foul slimy black!',
      'Overstocking exceeds Carrying Capacity rapidly, triggering bare compacted gully erosion.',
    ],
    table: {
      title: 'Hay vs Silage Comparison for Tropical Livestock Farms',
      headers: ['Feature', 'Dry Hay Making', 'Fermented Silage Making'],
      rows: [
        ['Target Moisture', 'Low: ≤ 15% water (Dry crisp stalks)', 'Moist: ~65–70% water (Wilted chopped green)'],
        ['Preservation Mechanism', 'Dehydration stops microbes & enzymes', 'Anaerobic Lactic Acid drops pH to ~3.8–4.2'],
        ['Ideal Weather Window', 'Needs 2–3 sunny dry days for curing', 'Works ANYTIME—even cloudy July–August rainy peaks!'],
        ['Best Nigerian Crops', 'Guinea grass, Gamba grass, Stylo, Cowpea haulms', 'Whole Maize, Sorghum, Elephant grass (+ Molasses!)'],
        ['Failure Hazard', 'Rain-soaked brown mould / barn fire if baled damp', 'Air pockets/leaks → black slimy smelly Butyric rot!'],
      ],
    },
    diagram: {
      title: 'Airtight Trench Silage Pit Construction',
      ascii:
        '       [Heavy Soil / Sandbags Weighting Airtight Polythene Cover!]\n' +
        '  ═════╦═══════════════════════════════════════════════════════════╦═════\n' +
        '       ║  2–5 cm Chopped Wilted Maize + Molasses (Tramped Tight!)  ║  DrainSlope\n' +
        '       ╚═══════════════════════════════════════════════════════════╝',
      description: 'Fine chopping + ruthless compaction + weighted airtight plastic seal guarantee clean lactic fermentation (~pH 4.0).',
    },
    workedExamples: [
      {
        problem: 'A farmer wants to build fodder reserves in JULY (peak heavy rains across Oyo State) when corn stalks stand green and tall, yet every afternoon pours rain. Should he make Hay or Silage—and name THREE steps ensuring it does not rot black and slimy?',
        steps: [
          'Choice: Make SILAGE (trying to sun-cure Hay in wet July rots grass flat on the ground!).',
          'Three Anti-Rot Steps: 1) Chop green maize stalks short (2–5 cm) so hollow stems pack dense without air voids; 2) Roll/tramp EVERY thin layer relentlessly to drive ALL oxygen out (add diluted molasses if grass is low-sugar!); 3) Seal completely airtight under thick plastic weighted cleanly with sandbags and side rain-diversion drains!',
        ],
        answer: 'Choose Silage; chop 2–5 cm fine, compact ruthlessly air-free (add molasses if grass), and seal airtight under weighted plastic.',
      },
      {
        problem: 'Given a 12-hectare established Guinea-Stylo pasture with Carrying Capacity rated at 2.5 Tropical Livestock Units (TLU) per hectare, calculate the SAFE maximum cattle herd size—and predict two consequences of forcing 55 adult cattle onto it continuously.',
        steps: [
          'Safe Max Herd = 12 ha × 2.5 TLU/ha = 30 adult cattle equivalents.',
          'Forcing 55 cattle (nearly double safe capacity!) causes: 1) Destructive Overgrazing pulling root crowns dead and inviting bare gully soil erosion + toxic invasive weeds; 2) Severe starvation weight loss & heavy worm build-up!',
        ],
        answer: 'Safe herd limit = 30 adult equivalents; 55 head causes destructive overgrazing erosion, weed invasion, starvation, and worm buildup.',
      },
    ],
    keyPoints: [
      'Top Nigerian forage grasses: Elephant, Guinea, Giant Star, Gamba; top legumes: Stylosanthes, Centrosema, Pueraria, Leucaena.',
      'Mix ~65% Grass + ~35% Nitrogen-fixing Legume cleanly for soil health and high crude protein.',
      'Cut forage at Early Flowering BEFORE tough lignification drops digestibility.',
      'Hay preserves by dry curing (<15% moisture); Silage preserves in the rain via anaerobic lactic fermentation (pH ~4).',
      'Respect Carrying Capacity and use Rotational Paddocks (6–8 fields) to protect roots and starve gut parasites.',
    ],
    topicSummary:
      'Mixing high-yielding tropical grasses with nitrogen-fixing legumes, enforcing rotational carrying limits, and conserving peak-season harvests as dry Hay or anaerobic Silage eliminate dry-season herd starvation.',
    practiceQuestions: [
      { question: 'Give two scientific names of top Nigerian forage Grasses and two forage Legumes.', answer: 'Grasses: Panicum maximum (Guinea grass), Pennisetum purpureum (Elephant grass), Andropogon gayanus (Gamba); Legumes: Stylosanthes gracilis, Centrosema pubescens, Leucaena leucocephala.', explanation: 'Knowing botanical names scores distinction marks.' },
      { question: 'State two clear advantages of growing Stylosanthes or Centrosema mixed right alongside Guinea grass rather than pure grass alone.', answer: '1) Root-nodule Rhizobia fix atmospheric Nitrogen naturally into soil, cutting fertilizer bills; 2) Legumes supply higher crude protein & Calcium especially as dry season starts!', explanation: 'Mutually beneficial botanical partnership.' },
      { question: 'Why should forage crops for Hay or Silage NEVER be harvested late after full dry seed formation?', answer: 'Late mature grass stems turn woody (high indigestible lignin) while leaf protein and digestible sugars plummet sharply.', explanation: 'Always mow at Early-Flowering peak.' },
      { question: 'What is the #1 chemical purpose of Molasses sprinkled thinly over chopped Elephant grass when making Silage?', answer: 'Molasses adds fast fermentable sugars so anaerobic Lactobacillus bacteria multiply rapidly, dropping pH swiftly below ~4.2 before rotting Clostridia take over!', explanation: 'Whole maize already has good kernel sugar; coarse grasses benefit from molasses.' },
      { question: 'Explain how Rotational Grazing across 6 fenced paddocks curbs internal stomach worms without extra dewormer drugs.', answer: 'Moving cattle/goats off a paddock every ~5–7 days while resting each field 35–42 days lets hatched infective worm larvae bake and die under sunshine before stock return!', explanation: 'Interrupts parasite life cycle cleanly.' },
      { question: 'What serious danger occurs inside a barn when Hay bales stacked tightly are slightly too damp (>20% moisture)?', answer: 'Fungal respiration builds intense core heat inside damp bales—causing smoky brown spoiled "mow-burnt" hay, toxic mould spores, and even spontaneous barn fires!', explanation: 'Cure thoroughly crisp below ~15% moisture first.' },
    ],
  },
  {
    id: 'sss-animal-husb-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'Second Term',
    order: 11,
    title: 'Breeding Methods & Selection',
    summary:
      'Quantitative genetics & herd selection: Phenotype = Genotype + Environment; Mass/Pedigree/Progeny selection; Breeding Systems compared (Inbreeding & Linebreeding — homozygosity vs Inbreeding Depression vs Crossbreeding & Grading-Up — Heterosis / Hybrid Vigour!); Artificial Insemination (AI) pipeline (electroejaculation/AV collection, dilution, liquid-nitrogen -196 °C cryo-storage, thawing, recto-vaginal insemination) & Embryo Transfer basics.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Buy ten identical bags of feed and give half to a backyard village hen and half to an Isa Brown hen—the village hen lays ~60 small eggs while the Isa Brown drops ~300 large brown eggs! That explosive leap came from decades of systematic Genetic Selection, controlled Inbreeding to lock pure traits, dramatic Outcrossing/Crossbreeding ("Hybrid Vigour"), and frozen Artificial Insemination straws carrying champion bull genes straight across oceans at −196 °C!',
    definitions: [
      { term: 'Phenotype vs Genotype', meaning: 'GENOTYPE is an animal’s inherited DNA code; PHENOTYPE is its visible appearance & performance (milk/weight)—governed strictly by BOTH genetics AND feeding/health care (P = G + E)!' },
      { term: 'Inbreeding vs Linebreeding', meaning: 'INBREEDING mates closely related stock (brother×sister, sire×daughter)—fixing uniform pure traits YET risking INBREEDING DEPRESSION (weak calves, small litters, lethal deformities!); LINEBREEDING keeps milder ties back to one superstar ancestor!' },
      { term: 'Crossbreeding & Heterosis ("Hybrid Vigour")', meaning: 'Mating two unrelated pure breeds (e.g. Friesian × White Fulani, Large White × Duroc) whose offspring OUTPERFORM the average of both parents in growth, survival, and fertility = HYBRID VIGOUR!' },
      { term: 'Grading-Up', meaning: 'Mating scrub/indigenous females generation after generation solely to purebred champion sires (50% → 75% → 87.5% → 93.75% pure!) to transform an entire herd steadily without buying expensive purebred cows!' },
      { term: 'Artificial Insemination (AI)', meaning: 'Collecting semen cleanly via Artificial Vagina (AV), evaluating motility/dilution with egg-yolk citrate buffer, freezing straws in Liquid Nitrogen (−196 °C), and depositing semen smoothly into the cervix/uterine body of a heat-synchronized female!' },
    ],
    formulas: [
      { label: 'Grading-Up Purebred Blood Progression', expression: 'Gen 0 (Local Scrub 0% Exotic) × 100% Pure Sire ──▶ F₁ = 50% Pure!\nF₁ × 100% Pure Sire ──▶ F₂ = 75% Pure!   |   F₂ × Pure ──▶ F₃ = 87.5%   |   F₃ × Pure ──▶ F₄ = 93.75%!', notes: 'Four fast generations turn a humble scrub herd nearly purebred (>93%) without buying costly imported females!' },
      { label: 'Two Opposite Genetic Tools — When to Pick Each!', expression: '• Want Uniform Seedstock / Pure Pedigree Line? ──▶ Mild LINEBREEDING + Strict Culling!\n• Want Fast Hardier Meat/Milk/Egg Market Animals? ──▶ CROSSBREEDING (Maximum Hybrid Vigour!)', notes: 'Never inbreed commercial market meat herds carelessly—you trigger stunted slow-growing litters!' },
    ],
    sections: [
      {
        heading: 'Selection Methods & Choosing Between Inbreeding vs Crossbreeding',
        paragraphs: [
          'Selection begins by recording individual measurements cleanly—never mistake well-fed fatness (Environment E) for elite genes (Genotype G)! Breeders combine four selection lenses: 1) Individual / Mass Selection (choosing fastest-growing bull on his own 400-day weight—great for high-heritability growth traits!); 2) Pedigree Selection (checking parents/grandparents’ dairy milk yields before buying young calves); 3) Sibling / Collateral testing; and 4) Progeny Testing (slowest yet GOLD-STANDARD proof for bulls: scoring 50+ daughters’ actual milk/egg yields—since bulls themselves never give milk!).',
          'Know sharply when close mating hurts vs helps: tight INBREEDING pairs recessive defective alleles together, causing reduced fertility, crooked legs, low litter survival, and stunted growth ("Inbreeding Depression")—NEVER breed daughters back to their own father on small commercial farms! Swap herd bulls/boars every 18–24 months cleanly! By contrast, CROSSBREEDING masks harmful recessives and unleashes explosive Hybrid Vigour (Heterosis)—raising calf survival, weaning weight, and F1 milk output above parental averages!',
        ],
      },
      {
        heading: 'Artificial Insemination (AI) Pipeline & Liquid-Nitrogen Breakthroughs',
        paragraphs: [
          'Instead of shipping a heavy 900 kg aggressive Friesian bull across bad roads—risking broken legs, tick fever, and spreading venereal Brucellosis or Trichomoniasis—Artificial Insemination lets one single elite proven sire fertilize 5,000+ cows across continents cleanly! Technicians collect ejaculate using a warm 41 °C lubricated Artificial Vagina, test microscopic swirling motility, dilute with antibiotic-protected egg-yolk/milk cryo-extender + glycerol, seal tiny 0.25 ml plastic straws, and freeze permanently in **Liquid Nitrogen (−196 °C)**!',
          'On the farm, timing is everything: catch Standing Heat cleanly, thaw ONLY one frozen straw strictly at **35–37 °C warm water for ~30 seconds** (never microwave or boiling water!), load cleanly into an AI gun, and gently guide through the ringed cow cervix using the **Recto-Vaginal technique** (one gloved hand inside the cleaned rectum steadying the cervix while guiding the straw right into the uterine body)! AI pairs superbly with Oestrus Synchronization (Prostaglandin F₂α injections) so whole beef/dairy herds calve tidily together!',
        ],
      },
    ],
    typesList: [
      { name: 'Mass vs Progeny Selection', description: 'Pick fast-growing individuals directly (growth) vs test 50+ daughters (bull dairy merit!).', example: 'Progeny testing proves dairy bulls whose sex hides milk genes!' },
      { name: 'Inbreeding vs Crossbreeding', description: 'Related mating fixes uniformity (risks depression) vs unrelated mating sparks Hybrid Vigour.', example: 'Swap farm boars every 2 years to block accidental inbreeding!' },
      { name: 'Artificial Insemination & Synchronization', description: 'Liquid N₂ (−196 °C) cryo-straws + recto-vaginal gun + PGF₂α synchronized heat.', example: 'Zero venereal STD transmission + instant access to elite global bulls.' },
    ],
    characteristics: [
      'Phenotype equals Genotype + Environment (P = G + E): starving a champion cow hides her genes!',
      'Continuous unculled Inbreeding triggers Inbreeding Depression (weak offspring, small litters, deformities).',
      'Crossbreeding maximizes Hybrid Vigour especially for low-heritability survival & fertility traits.',
      'Frozen AI bull semen stays viable indefinitely inside Liquid Nitrogen at −196 °C.',
    ],
    advantages: [
      'AI eliminates dangerous heavy farm bulls and slashes sexually transmitted herd abortions (Brucellosis/Vibriosis).',
      'Progeny testing identifies genuinely superior dairy/egg sires accurately.',
      'Grading-Up lifts local hardy herds economically to ~94% exotic performance within 4 generations.',
    ],
    disadvantages: [
      'AI fails miserably if farmers miss short 12–18 hour heat windows or thaw semen poorly (>40 °C)!',
      'Careless unmonitored inbreeding inside fenced piggeries/goat pens destroys litter size silently.',
      'Pure Grading-Up beyond 75–87.5% European blood in hot humid lowlands lowers tropical tick/heat survival!',
    ],
    table: {
      title: 'Breeding Systems & Reproductive Technologies Compared',
      headers: ['Method', 'Mating Pattern', 'Primary Genetic Result', 'Key Farm Caution'],
      rows: [
        ['Inbreeding', 'Full siblings / Father × Daughter', 'Increases homozygosity (fixes pure genes)', 'Triggers Inbreeding Depression unless strictly culled!'],
        ['Linebreeding', 'Cousins / Half-sibs to star ancestor', 'Preserves prized ancestor’s blood gently', 'Still avoid tight parent-offspring matings'],
        ['Crossbreeding', 'Two distinct pure breeds (e.g. White Fulani × Friesian)', 'Maximum Hybrid Vigour (Heterosis!)', 'Best F1 market animals; keep parent purelines separately'],
        ['Grading-Up', 'Local dams × Same pure sire breed repeatedly', '50% → 75% → 87.5% → 93.75% purebred!', 'Watch climate stress above ~75% exotic in hot lowlands'],
        ['Artificial Insemination', 'Frozen semen (−196 °C) placed in uterine body', 'Rapid elite sire spread + zero STD risk!', 'Needs sharp heat detection + trained AI technician!'],
      ],
    },
    diagram: {
      title: 'Artificial Insemination Thaw & Recto-Vaginal Deposit',
      ascii:
        '  Liquid N₂ Tank (-196 °C) ──▶ Thaw Straw in 35–37 °C Water (30 sec) ──▶ Load AI Gun!\n' +
        '                                                                                │\n' +
        '  Gloved Left Hand in Rectum Grips Cervix ──▶ Guides Tip Just Past Cervix Into UTERINE BODY!',
      description: 'Safe storage at −196 °C, gentle 37 °C thaw, and accurate uterine body deposit ensure high conception.',
    },
    workedExamples: [
      {
        problem: 'A small goat farmer kept one favorite buck continuously with his 12 does AND their growing daughters for four straight years—and now notices tiny weak deformed kids, dead embryos, and stunted slow growth. Name this genetic crisis and fix it immediately.',
        steps: [
          'Diagnosis: Severe INBREEDING DEPRESSION! Mating the same buck continuously to his own daughters/granddaughters stacked homozygous harmful recessive genes cleanly to the surface!',
          'Immediate Fix: Sell/castrate ALL existing farm bucks, introduce an unrelated healthy Outcross buck (e.g. fresh Red Sokoto / healthy unrelated stud) immediately, keep tag records to prevent future father-daughter matings, and swap sires every 18–24 months!',
        ],
        answer: 'Inbreeding Depression from continuous sire-daughter mating; replace the buck with an unrelated stud immediately and rotate bucks every ~2 years.',
      },
      {
        problem: 'Suppose a farmer starts Grading-Up local Muturu cows using purebred Friesian AI semen for THREE consecutive generations (F₁, F₂, F₃). Calculate the exact percentage of Friesian blood in Generation F₃.',
        steps: [
          'Gen F₁ = ½(0% + 100%) = 50% Friesian.',
          'Gen F₂ = ½(50% + 100%) = 75% Friesian.',
          'Gen F₃ = ½(75% + 100%) = 87.5% Friesian!',
        ],
        answer: 'Generation F₃ carries 87.5% Friesian blood (12.5% Muturu).',
      },
    ],
    keyPoints: [
      'Phenotype = Genotype + Environment; judge genetic merit cleanly only under uniform good feeding.',
      'Progeny Testing evaluates sires directly via daughters’ real egg/milk output.',
      'Inbreeding fixes pure traits yet risks Inbreeding Depression; Crossbreeding maximizes Hybrid Vigour.',
      'Grading-Up reaches 50% → 75% → 87.5% → 93.75% purebred across four sire generations.',
      'AI stores semen cleanly at −196 °C in Liquid Nitrogen, blocks STDs, and multiplies top sires rapidly.',
    ],
    topicSummary:
      'Disciplined genetic selection, balancing inbreeding control against heterosis-rich crossbreeding, and cryo-preserved Artificial Insemination accelerate livestock productivity safely.',
    practiceQuestions: [
      { question: 'Write the fundamental equation linking Phenotype, Genotype, and Environment, and explain its lesson for culling cows.', answer: 'Phenotype = Genotype + Environment; never cull or keep breeding stock without feeding/caring for the whole herd fairly first so poor management isn’t blamed on poor genes!', explanation: 'Uniform management reveals true genetic rank.' },
      { question: 'Why is Progeny Testing essential when selecting a Dairy Bull even though it takes several extra years?', answer: 'Bulls never produce milk themselves—testing 30–50+ daughters’ real lactation records directly exposes the bull’s hidden dairy genes far better than guessing from his build!', explanation: 'Sex-limited trait verification.' },
      { question: 'Contrast "Inbreeding Depression" with "Hybrid Vigour (Heterosis)".', answer: 'Inbreeding Depression lowers vigour, fertility, and survival when closely related stock mate (exposing harmful recessives); Hybrid Vigour boosts growth, fertility, and resilience when two unrelated pure breeds cross.', explanation: 'Opposing genetic outcomes of relatedness.' },
      { question: 'At what exact temperature is bull semen stored long-term inside AI canisters, and which chemical cools it safely?', answer: '−196 °C submerged in Liquid Nitrogen (using glycerol + egg-yolk extender to stop ice crystals bursting sperm!).', explanation: 'Preserves fertile motility for decades.' },
      { question: 'State three practical advantages of Artificial Insemination (AI) over keeping natural breeding bulls on small farms.', answer: '1) Eliminates dangerous aggressive bulls & costly bull feed; 2) Prevents venereal abortions like Brucellosis; 3) Gives cheap access to elite proven global sires!', explanation: 'Speeds national herd improvement cleanly.' },
      { question: 'In Grading-Up local ewes to pure Balami rams, what percentage Balami blood appears in Generation 2 (F₂)?', answer: 'F₁ = 50%, F₂ = 75% Balami blood.', explanation: 'Each backcross halves the remaining indigenous share.' },
    ],
  },
  {
    id: 'sss-animal-husb-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'Second Term',
    order: 12,
    title: 'Poultry Brooding & Egg Care',
    summary:
      'Managing day-old chicks through the critical 0–4 week Brooding stage: pre-heating brooders 24h early, chick guard rings, hover heat schedules (34–35 °C Week 1 dropping ~3 °C/wk!), diagnosing temperature stress purely from CHICK DISTRIBUTION PATTERNS, clean drinker spacing, lighting programmes for layers, preventing floor-egg habits, egg candling fertility checks, clean dry dry-wiping (no soaking!), and grading/cool egg storage!',
    readMinutes: 16,
    notes: [],
    introduction:
      'Baby day-old chicks arrive completely unable to regulate their own body heat—even a gentle 24 °C Lagos rain breeze chills unheated chicks dead within hours! Walk inside a master poultry farmer’s brooding pen and you don’t even need a digital thermometer to read comfort: chicks scattered evenly chirping happily across the brooder circle mean perfection—chicks piled crushing beneath the heater scream "TOO COLD!", while chicks gasping pressed against the outer wire guard scream "TOO HOT!"',
    definitions: [
      { term: 'Brooding (Artificial 0–4 Weeks)', meaning: 'Caring intensively for day-old chicks from hatch until full feathering (~4 weeks) by providing supplemental hover warmth (35 °C down to ~24 °C), easy food/water access, dry litter, and storm curtains!' },
      { term: 'Chick Guard (Brooder Ring)', meaning: 'Circular 45 cm tall cardboard/sheet-metal fence wrapping smoothly around the heat source during Week 1–2 to block cold floor drafts AND stop tiny panicked chicks from piling into square room corners and suffocating!' },
      { term: 'Chick Distribution Reading', meaning: 'Instant behavioural thermometer: Evenly spread & eating = IDEAL; Huddled noisy under heater = TOO COLD; Pressed panting at ring edge = TOO HOT; Bunched on one single side = DRAFT WIND blowing across!' },
      { term: 'Candling (Fertile Hatchery / Freshness Check)', meaning: 'Holding an egg snugly against a bright focused lamp beam in a darkened room: reveals dark growing blood-vessel "spider" embryos (~Day 7–14 incubation!), cracks, blood spots, or giant stale air cells!' },
      { term: 'Turning & Hatching Humidity (Incubators)', meaning: 'Artificial incubators keep ~37.5 °C and turn fertile eggs 3–5× daily for Days 1–18 so embryos don’t stick to shells, then STOP turning Days 19–21 ("Lockdown" at raised ~70% humidity for easy pipping!).' },
    ],
    formulas: [
      { label: 'Weekly Brooder Hover Temperature Schedule', expression: '• Week 1:  34–35 °C   (at chick back height!)\n• Week 2:  31–32 °C   (drop ~3 °C per week steadily!)\n• Week 3:  28–29 °C   |   Week 4:  25–26 °C ──▶ Ambient Room Temp by Week 5!', notes: 'Wait: ALWAYS preheat charcoal pots/gas brooders/infrared bulbs 12–24 HOURS BEFORE chicks arrive so concrete & wood shavings are warm dry!' },
      { label: 'Incubation & Egg Care Quick Rules', expression: '• Hen Incubation = 21 Days (Turn Days 1–18, Lockdown High Humidity Days 19–21 @ 37.5 °C)\n• Table Egg Storage = Cool ~12–15 °C, BLUNT-END UP (Air Cell up!), NEVER scrub in soaking water!', notes: 'Why blunt-end UP? Keeping the air pocket cleanly at the top stops dense yolk from floating up and sticking against the porous shell!' },
    ],
    sections: [
      {
        heading: 'Nailing Day-1 Brooding: Guards, Heat Patterns, Drinkers & Lights',
        paragraphs: [
          'Two weeks before chicks arrive, scrub, disinfect, whitewash walls, spread 8–10 cm dry wood shavings cleanly (lay dry brown paper/newspapers across Days 1–3 so baby chicks learn feed from shavings!), assemble a circular Chick Guard, and test brooder heaters (charcoal coal pots with safe spark mesh covers—never leaking smoky carbon monoxide in sealed rooms!—or LPG canopy heaters/infrared bulbs) a full 24 hours ahead! Dissolve anti-stress glucose + multivitamins gently into lukewarm water so chicks drink FIRST for 2 hours before eating starter mash!',
          'Read chick chatter like gold: if chicks huddle cheeping tightly straight under the lamp, lower the lamp or block leaks; if ALL chicks crowd strictly against the North wall away from the South wall, a cold SOUTH WIND DRAFT is blowing through torn curtain flaps! Gradually widen the Chick Guard Day 4–10 and raise feeders/drinkers cleanly to chick-back height so shavings stay dry outside drinkers!',
        ],
      },
      {
        heading: 'Incubation Candling, Nest Box Habits & Commercial Egg Care',
        paragraphs: [
          'Before pullets start laying at ~18 weeks, install comfortable dark secluded Nest Boxes (1 nest per 4–5 hens) bedded with clean shavings slightly ABOVE floor litter—preventing hens from developing dirty floor-laying and egg-eating habits! Collect eggs cleanly 3–4 times daily so warm hens don’t brood or crack them, dry-wipe tiny smudges gently with clean abrasive pad/cloth (NEVER dunk warm eggs into cold wash buckets, which sucks surface dirt straight inside contracting pores!), and pack into clean trays strictly **BLUNT-END UP**!',
          'In hatcheries, set clean smooth medium oval eggs (reject tiny, jumbo double-yolk, cracked, or dirty eggs!), maintain ~37.5 °C + 55–60% RH turning regularly Days 1–18, and **Candle** at Day 7 & Day 18! Clear transparent glowers on Day 7 ("clears" / infertile) and dead floating red rings ("blood rings") get culled immediately so rotting eggs never explode inside the incubator! On Day 18 ("Lockdown"), stop turning, bump humidity up ~70% so hatching chicks zip smoothly out on Day 21!',
        ],
      },
    ],
    typesList: [
      { name: 'Brooder Heat & Guard Setup', description: 'Preheat 24h early (35 °C → −3 °C/wk), circular guard, anti-stress water first.', example: 'Watch bird circle scatter pattern rather than thermometer alone!' },
      { name: 'Artificial Incubation & Candling', description: '37.5 °C, turn Days 1–18, stop turning & bump humidity Days 19–21; Day 7/18 candling.', example: 'Live Day-7 embryo looks like a dark red spiderweb pulsing!' },
      { name: 'Layer Egg Quality Care', description: '3–4 collections/day, dry wipe (no wet soaking!), cool ~13 °C storage blunt-end UP.', example: 'Blunt-end UP keeps air cell intact and yolk centred.' },
    ],
    characteristics: [
      'Circular Chick Guards eliminate 90° room corners where scared chicks pile up and suffocate.',
      'Chicks clustered on ONE side ONLY signal a directional wind draft across the brooder!',
      'Drop brooder temperature smoothly ~3 °C every week from 35 °C Week 1 down to ~25 °C Week 4.',
      'Always store fertile & table eggs blunt-end UP and dry-wipe lightly without soaking in water.',
    ],
    advantages: [
      'Attentive Week-1 brooding keeps cumulative chick mortality well under 2–3%.',
      'Day-7 Candling clears out infertile eggs early—saving incubator tray space and blocking bacterial explosions.',
      'Collecting eggs 3–4× daily and using dry clean nest boxes yield premium spotless shell quality.',
    ],
    disadvantages: [
      'Sealed airtight brooder rooms heated with smouldering charcoal suffocate chicks fatally with Carbon Monoxide!',
      'Leaving corners unguarded causes massive night piling suffocation if lights flicker or mice pass.',
      'Washing dirty market eggs in cold water pulls Salmonella straight inward through microscopic pores.',
    ],
    table: {
      title: 'Reading Chick Behaviour Inside the Brooder Circle',
      headers: ['Observed Chick Pattern', 'Exact Environmental Diagnosis', 'Immediate Corrective Action'],
      rows: [
        ['Scattered evenly, quiet eating/sleeping', 'IDEAL (~34–35 °C Week 1)', 'Hold heat & ventilation steady—leave alone!'],
        ['Tight noisy pile directly under heater', 'TOO COLD / Under-heated', 'Lower hover lamp, boost stove/gas heat, check curtain gaps'],
        ['Pressed silent panting at outer guard ring', 'TOO HOT / Overheated', 'Raise hover higher, crack upper ventilation vents cleanly'],
        ['All bunched tightly on ONE side ONLY', 'DIRECTIONAL DRAFT blowing!', 'Seal flapping tarpaulin tears on the empty upwind side!'],
      ],
    },
    diagram: {
      title: 'Brooder Behaviour Reading & Blunt-End-Up Egg Tray Rule',
      ascii:
        '  EVEN SPREAD (o o o o o) = PERFECT!   |   ONE-SIDE BUNCH (     oooo) = COLD DRAFT WIND!\n' +
        '  TIGHT CENTRE (  ●●●  )  = TOO COLD!  |   OUTER EDGE RING (o    o)   = TOO HOT!\n' +
        '  Egg Storage Posture: Always pack (O) BLUNT END UP (air pocket stays safely at top!)',
      description: 'Visual brooder distribution diagnostic plus proper vertical blunt-end-up egg tray orientation.',
    },
    workedExamples: [
      {
        problem: 'At Day 3 morning check, a farmer finds ALL 500 broiler chicks crowded noisy right along the NORTH wall of the circular brooder guard—leaving the entire South half empty even though the thermometer near the middle reads 33 °C! What is wrong and how do you fix it?',
        steps: [
          'Diagnosis: A cold DRAFT wind is slicing straight through the SOUTH wall curtains, driving all 500 chicks huddled together downwind against the North wall!',
          'Fix: Inspect the South curtain & lower dwarf wall immediately—patch torn polythene/tarpaulin gaps tightly so cross-draft stops completely and chicks spread smoothly!',
        ],
        answer: 'Cold draft entering from the South curtain; seal curtain leaks immediately rather than simply cranking heat blindly.',
      },
      {
        problem: 'When candling 100 fertile Cobb hatching eggs at Day 7 of incubation, a hatchery worker spots: (a) 84 eggs showing dark branching red blood vessels ("spider"); (b) 12 crystal-clear glowing eggs; (c) 4 eggs with a faint floating red circle stuck sideways. Classify all three groups.',
        steps: [
          '(a) 84 Live Healthy Embryos → Return carefully to incubator trays!',
          '(b) 12 Infertile ("Clear") Eggs → Remove immediately (safe to cook/discard—won’t hatch!).',
          '(c) 4 Early Dead Embryos ("Blood Ring") → Cull & dispose hygienically immediately before rotting bacteria burst inside the warm cabinet!',
        ],
        answer: '84 Live fertile embryos (keep); 12 Clear infertiles (remove); 4 Blood-ring dead embryos (cull immediately).',
      },
    ],
    keyPoints: [
      'Preheat brooders 24 hours BEFORE chicks arrive; start Week 1 at 34–35 °C and drop ~3 °C weekly.',
      'Use circular Chick Guards so panicked chicks can never crush into square corners.',
      'Read chick cluster shapes cleanly: centre pile = cold; outer rim = hot; one side = wind draft!',
      'Collect table eggs 3–4× daily, dry-clean gently (NO cold water dunking!), and store BLUNT-END UP.',
      'Incubate chicken eggs 21 days at ~37.5 °C—turn Days 1–18, candle Day 7 & 18, and lock down high humidity Days 19–21.',
    ],
    topicSummary:
      'Careful pre-warmed brooding guided by chick distribution behaviour, disciplined incubator candling/lockdown, and dry blunt-end-up egg care slash early mortality and safeguard hatch and table egg quality.',
    practiceQuestions: [
      { question: 'Why should chicks ALWAYS be offered clean lukewarm anti-stress water for 1–2 hours BEFORE dropping starter feed onto feeders?', answer: 'Shipping dehydrates day-old chicks fast; hydrating first moistens the dry crop/gut cleanly so dry chick mash digests smoothly without choking.', explanation: 'Glucose + vitamin C/electrolytes aid rapid recovery.' },
      { question: 'What exact problem is indicated if chicks inside a circular guard stay pressed silently panting against the OUTER cardboard wall?', answer: 'The brooder is TOO HOT—raise the heat lamp/lower flame and improve upper curtain ventilation immediately.', explanation: 'Chicks flee downward/outward from excess radiant heat.' },
      { question: 'Why do commercial poultry farmers place eggs strictly BLUNT-END UP inside egg trays?', answer: 'Keeping the blunt-end air cell on top keeps the delicate floating yolk centred cleanly away from drying against the shell membrane.', explanation: 'Preserves interior freshness and hatchability alike.' },
      { question: 'During 21-day artificial chicken egg incubation, what happens on Day 18 ("Lockdown")?', answer: 'Stop automatic/manual egg turning completely, remove dividers, and raise incubator humidity cleanly to ~70% so hatching shells stay soft and chicks pip easily!', explanation: 'Turning after Day 18 disorients chicks preparing to hatch.' },
      { question: 'Explain the danger of dunking dirty faecal-stained laying-house eggs directly into cold water buckets to wash them.', answer: 'Cooling contracts warm interior air, sucking waterborne Salmonella and Pseudomonas straight inward through thousands of porous shell openings!', explanation: 'Improve nest litter & dry-buff light specks instead.' },
      { question: 'State one critical life-saving ventilation caution when using glowing charcoal pots inside chick brooder houses.', answer: 'Leave open top eaves/vent gaps so toxic invisible Carbon Monoxide gas escapes safely—NEVER seal plastic curtains 100% airtight!', explanation: 'Closed rooms kill chicks and farmhands alike.' },
    ],
  },
  {
    id: 'sss-animal-husb-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'Second Term',
    order: 13,
    title: 'Dairy & Beef Cattle Management',
    summary:
      'Commercial dairy vs beef herd systems: Lactation curve & Dry Period (~60 days before calving to rebuild cow body & udder!), Hand vs Machine Milking ("Strip-cup" mastitis check, oxytocin clean let-down within 5–7 minutes, post-milking teat dip, rapid chilling ≤4 °C), Calf Rearing (Bucket-feeding & Early Weaning), and Beef Feedlot finishing targets (ADG, weaning weight, humane loading ramps & grading).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Ever notice how a calm, well-handled dairy cow walks happily into her milking parlour and lets down 12 litres of creamy white milk smoothly in five minutes—while one shouted-at, chased cow clamps shut with adrenaline and drops barely half?! Running profitable Dairy and Beef Cattle demands quiet rhythmic stockmanship: protecting the cow’s 5-minute Oxytocin let-down window, spotting early flaky mastitis via a Strip Cup, respecting a sacred 60-day Dry Period before calving, and finishing beef steers rapidly on balanced energy rations!',
    definitions: [
      { term: 'Lactation Period vs Dry Period', meaning: 'A dairy cow milks ~305 days (10 months) after calving ("Lactation") followed strictly by a ~60-DAY DRY PERIOD ("resting") BEFORE the next calving so mammary tissue repairs and colostrum/fetal growth surge!' },
      { term: 'Milk Let-Down Reflex (Oxytocin vs Adrenaline)', meaning: 'Warm udder washing triggers pituitary OXYTOCIN squeezing milk alveoli cleanly down for ~5–7 minutes ONLY; loud yelling, dogs, or rough pain releases ADRENALINE that blocks oxytocin immediately!' },
      { term: 'Strip Cup (Fore-Milk Mastitis Test)', meaning: 'Black matte dish catching the FIRST 2–3 squirts of milk from each teat BEFORE attaching cups/buckets—revealing tiny white clots/flakes or blood of hidden MASTITIS immediately!' },
      { term: 'Bucket Calf Rearing', meaning: 'Separating dairy calves cleanly after ~3 days of pure Colostrum onto measured warm milk/milk-replacer buckets + early calf starter pellets & clean hay so high-value human market milk stays available for sale!' },
      { term: 'Beef Feedlot Finishing', meaning: 'Zero-grazing intensive 90–120 day fattening pens feeding young steers/bulls high-energy grains, brewer’s spent mash, molasses, and chopped hay for rapid Average Daily Gain (ADG >1.0 kg/day) before market!' },
    ],
    formulas: [
      { label: 'Ideal 365-Day Dairy Calving Interval Blueprint', expression: '305 Days Active Milking (Breed back at ~Day 60–85 post-calving!)  +  60 Days DRY REST\n= 365 Days (1 Calf + Peak Milk Every Single Year!)', notes: 'Missing re-breeding past Day 90 drags out long low-yield late lactation tails and slashes annual farm profits!' },
      { label: '5-Minute Hygienic Milking Chain', expression: '1. Clean Cow & Wash Teats Warm → 2. Wipe DRY Individual Towel! → 3. Check STRIP CUP (Mastitis?)\n→ 4. Milk Rapidly Gently (5–7 min Oxytocin Window!) → 5. Antiseptic TEAT DIP + Rapid Chill ≤4 °C!', notes: 'NEVER wipe four different cows with the SAME shared rag—that spreads deadly contagious Mastitis across the entire parlour!' },
    ],
    sections: [
      {
        heading: 'Clean Hygienic Milking, Mastitis Prevention & The 60-Day Dry Rest',
        paragraphs: [
          'Milk spoils within hours if dirty udder hair or contaminated hands touch the pail! Begin calmly at fixed exact daily times (e.g. 6:00 a.m. and 4:00 p.m.): wash muddy udders with mild warm sanitizer, pat completely dry using a fresh disposable paper towel per cow, and squirt 2–3 fore-milk streams into a dark-plate **Strip Cup**! Catching clotted watery flakes on the Strip Cup catches **Mastitis** (udder bacterial infection) on Day 1—milk that infected cow STRICTLY LAST and dump antibiotic-treated milk cleanly away from human sale!',
          'Gentle warm washing triggers **Oxytocin** let-down lasting just 5–7 minutes—so attach the smooth milking machine (at regulated ~45–50 kPa vacuum—never leave dry suction cups chewing empty teats!) or milk briskly using clean full-hand squeezing (NEVER painful downward fingertip pulling called "stripping", which bruises delicate teat linings!). Seal open teat canals right after milking with protective iodine **Teat Dip** while cows stand eating fresh hay for 20 minutes so canals close before lying onto dirty bedding! Finally, stop milking 60 days prior to calving ("Dry Off") cleanly!',
        ],
      },
      {
        heading: 'Bucket Calf Rearing & Profitable Nigerian Beef Feedlots',
        paragraphs: [
          'After ensuring newborn dairy calves receive abundant golden **Colostrum** Days 1–3, train calves smoothly onto sanitized warm milk buckets (~10% of body weight divided morning/evening) while placing dry palatable Calf Starter pellets and clean water beside them from Week 1! Why offer dry concentrates AND fine hay right alongside milk? Because solid starch fermented inside the little rumen generates butyric acid that stimulates rapid **rumen papillae growth**—letting smart farms wean calves cleanly at ~8–10 weeks saving hundreds of litres of saleable dairy milk!',
          'Across Nigerian Beef operations, extensive pastoral walking burns massive feed energy on the road—yielding tough muscular carcasses over 4–5 slow years! By purchasing lean 18–24 month northern Zebu steers (Sokoto Gudali / White Fulani) into clean shaded **Beef Feedlots** for 90–120 days of balanced high-energy corn offal, cassava/molasses waste, cottonseed cake, bone meal, and fresh grass, steers gain 0.9–1.3 kg EVERY SINGLE DAY, depositing juicy marbled fat ready for premium city hotels and festive markets!',
        ],
      },
    ],
    typesList: [
      { name: 'Dairy Parlour Hygiene Loop', description: 'Individual towel dry → Strip-cup check → 5–7 min gentle milking → Post-teat dip → Chill ≤4 °C.', example: 'Keep stressed dogs & loud shouting far outside milking parlours!' },
      { name: 'Dry Period & Calf Rearing', description: '60-day Dry rest + dry-cow mastitis seal; early solid starter feeds grow rumen papillae fast!', example: 'Milking straight through to calving weakens cow & ruins next yield!' },
      { name: 'Extensive Grazing vs Intensive Feedlot', description: 'Slow low-cost open savannah herding vs fast 90–120 day high-energy beef finishing.', example: 'Feedlots finish Sokoto Gudali steers plumper in 3–4 months!' },
    ],
    characteristics: [
      'Pituitary Oxytocin drives milk let-down for ONLY ~5–7 minutes; Adrenaline fear stops flow instantly.',
      'Strip Cups inspect initial milk squirts visibly for lumpy clots signaling clinical Mastitis.',
      'A strict ~60-day Dry Period lets mammary alveoli regenerate and restores cow body fat.',
      'Dry Calf Starter fermentation develops functional rumen papillae much faster than milk alone.',
    ],
    advantages: [
      'Early Strip-Cup + individual drying + post-teat dipping cuts parlour Mastitis cases dramatically.',
      '12-month calving intervals (305 milk + 60 dry days) maximize lifetime herd dairy output.',
      '90-day intensive beef feedlotting produces tender high-grade carcasses using local agro-industrial by-products.',
    ],
    disadvantages: [
      'Shared damp udder cloths spread contagious Staphylococcus mastitis from cow to cow rapidly.',
      'Milking straight through without a 60-day Dry Period slashes the next lactation yield by 20–30%!',
      'Rough handling during loading/transport bruises prime beef cuts ("dark cutters") and drops slaughter value.',
    ],
    table: {
      title: 'Dairy vs Beef Cattle Management Comparison',
      headers: ['Management Parameter', 'Commercial Dairy Herd', 'Intensive Beef Feedlot'],
      rows: [
        ['Primary Trait & Breeds', 'Milk litres & butterfat (Bunaji×Friesian, Gudali)', 'Fast live-weight gain & carcass % (Gudali, N’Dama, Red Bororo)'],
        ['Annual Cycle Target', '305d Lactation + 60d Dry Period (1 calf/yr)', 'Wean ~6–7 mo → 90–120d intensive high-energy finish!'],
        ['Calf Strategy', 'Colostrum Days 1–3 → Bucket Milk + Early Starter!', 'Suckle natural dam cleanly on pasture until 6–7 mo weaning'],
        ['Critical Daily Focus', 'Calm Oxytocin timing, Strip-Cup hygiene, ≤4 °C chill', 'High-energy Feed Conversion, water supply, gentle handling!'],
      ],
    },
    diagram: {
      title: 'Dairy Hormone Tug-of-War & 365-Day Calving Wheel',
      ascii:
        '  Calm Warm Wash ──▶ OXYTOCIN (5–7 min Milk Flow!)   |   Loud Fear/Pain ──▶ ADRENALINE (Milk Stops!)\n' +
        '  Calving (Day 0) ──▶ Peak Milk (Day 50) ──▶ Re-breed (Day 75) ──▶ Dry Off (Day 305) ──▶ 60d Rest!',
      description: 'Hormonal let-down control paired with the annual 305-day lactation + 60-day dry-rest cycle.',
    },
    workedExamples: [
      {
        problem: 'During morning milking at a dairy farm, cow #14 drops watery milk containing tiny yellow-white curds into the Strip Cup—and a trainee suggests milking her cleanly first and pouring her bucket into the main chilled tank so no milk wastes. Why must the farm manager veto BOTH ideas immediately?',
        steps: [
          'Warning Signs: Clots + watery milk on the dark Strip Cup prove active clinical MASTITIS (bacterial udder infection)!',
          'Veto 1 (Do NOT milk first!): Milking #14 first contaminates milking cups and milkers’ hands, carrying bacteria straight onto cows #15–#40! Isolate/milk #14 strictly LAST!',
          'Veto 2 (Do NOT pour in main tank!): Pus cells, pathogens, and antibiotic residues spoil the ENTIRE 500-litre bulk cooling tank!',
        ],
        answer: 'Strip Cup indicates Mastitis; ALWAYS isolate and milk mastitic cows LAST, treat promptly with vet advice, and discard tainted milk cleanly.',
      },
      {
        problem: 'Explain why a conscientious dairy farmer MUST stop milking a productive cow yielding 8 L/day cleanly 60 days BEFORE her next due calving date.',
        steps: [
          '1) Mammary alveoli need ~60 dry days to involute, clear dead cells, and regenerate rich new milk-producing capacity!',
          '2) All nutrients shift directly into the rapidly growing unborn calf (fetus puts on 2/3 of birth weight in final 60 days!) and build thick antibody-packed Colostrum!',
        ],
        answer: 'The 60-day Dry Period regenerates mammary glands for high next-lactation yields, supports rapid final fetal growth, and packs rich Colostrum.',
      },
    ],
    keyPoints: [
      'Always use a Strip Cup BEFORE milking, dry each cow with a fresh towel, and dip teats immediately after.',
      'Complete milking calmly inside the 5–7 minute Oxytocin window—avoid shouting/pain that triggers blocking Adrenaline.',
      'Give EVERY dairy cow a strict ~60-day Dry Period between lactations (305 milk + 60 dry = 365 days).',
      'Wean bucket-fed dairy calves early by introducing tasty dry Calf Starter from Week 1 to stimulate rumen growth.',
      'Finish lean steers smoothly in 90–120 day feedlots using balanced energy rations and calm bruise-free handling.',
    ],
    topicSummary:
      'Profitable Dairy and Beef cattle husbandry relies on calm oxytocin-timed milking hygiene, strip-cup mastitis control, sacred 60-day dry rests, rumen-building calf starters, and feedlot energy finishing.',
    practiceQuestions: [
      { question: 'What is the dark plate Strip Cup used for right at the start of every cow milking?', answer: 'To inspect the first 2–3 squirts from each teat visibly for clots, flakes, or blood indicating early udder Mastitis before attaching main buckets/machines.', explanation: 'Protects both herd health and bulk tank purity.' },
      { question: 'How does frightened shouting or rough beating slash milk output inside a milking parlour hormonally?', answer: 'Fear triggers ADRENALINE release, which constricts blood vessels around alveoli and completely blocks Pituitary OXYTOCIN milk let-down!', explanation: 'Calm silent routine pays off in litres.' },
      { question: 'State two essential biological purposes of the 60-day Dry Period before a cow calves again.', answer: '1) Rests and regenerates udder secretory cells for peak next lactation; 2) Directs nutrients to final rapid fetal growth & antibody-rich Colostrum build-up.', explanation: 'Skipping dry rest cuts subsequent annual yield sharply.' },
      { question: 'Why should cows stay standing at feed racks for ~20–30 minutes directly AFTER milking & teat dipping?', answer: 'Because the muscular teat sphincter stays slightly open right after milking—keeping cows standing lets antiseptic dry and sphincters shut cleanly before lying onto dirty bedding!', explanation: 'Dramatically reduces environmental coliform mastitis.' },
      { question: 'How does offering dry Calf Starter pellets from Week 1 allow early weaning of dairy calves onto cheaper solid diets?', answer: 'Rumen fermentation of solid starter grains produces volatile fatty acids (especially butyrate) that trigger rapid growth of absorptive rumen papillae.', explanation: 'Milk alone bypasses the rumen without developing it.' },
      { question: 'What is "Dark-Cutting Beef", and what pre-slaughter mistake causes it?', answer: 'Tough, dark, short-shelf-life beef caused when steers suffer prolonged transport stress, fighting, or starvation before slaughter—depleting muscle glycogen so post-slaughter lactic acid cannot lower carcass pH!', explanation: 'Calm loading, shade, and rest before slaughter keep beef bright cherry red.' },
    ],
  },
  {
    id: 'sss-animal-husb-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'Second Term',
    order: 14,
    title: 'Common Livestock Diseases',
    summary:
      'Classifying and diagnosing major Nigerian farm pathogens: Viral Diseases (Newcastle Disease & Gumboro IBD in poultry, PPR "Goat Plague" in sheep/goats, Foot-and-Mouth FMD in cattle, African Swine Fever ASF — NO cure, vaccinate/biosecurity!), Bacterial Diseases (Anthrax — NEVER open carcass!!, Brucellosis abortions, Mastitis, Fowl Cholera/Typhoid), Protozoan (Coccidiosis bloody faeces, Trypanosomiasis "Nagana"), and Fungal (Aspergillosis brooder pneumonia).',
    readMinutes: 17,
    notes: [],
    introduction:
      'An entire flock of 2,000 plump broiler chicks can drop lifeless within 72 hours of a single un-vaccinated **Newcastle Disease** or **African Swine Fever** breach—and cutting open a sudden-death **Anthrax** cow carcass spreads immortal soil spores that kill humans and herds for fifty years! Knowing which killer diseases are Viral (antibiotics are 100% useless—prevent strictly via vaccines/biosecurity!), Bacterial (antibiotics work!), or Protozoan (coccidiostats/trypanocides!) saves entire farms!',
    definitions: [
      { term: 'Viral Livestock Diseases (No Antibiotic Cure!)', meaning: 'Submicroscopic pathogens replicating inside host cells—antibiotics DO NOT cure them! Controlled strictly by Vaccination & Quarantine: Newcastle Disease (poultry twisted neck/green diarrhoea), Gumboro/IBD, PPR ("Kata" goat plague), Foot-and-Mouth Disease (FMD), and African Swine Fever (ASF — zero vaccine yet!).' },
      { term: 'Anthrax (Bacillus anthracis — Zoonosis!)', meaning: 'Acute deadly bacterial killer causing sudden collapse in cattle/sheep/goats oozing dark unclotted blood from nose/mouth/anus! GOLDEN RULE: NEVER CUT OPEN A SUSPECTED ANTHRAX CARCASS (oxygen forms indestructible spores!)—burn or bury deep 2 m in quicklime!' },
      { term: 'Brucellosis (Contagious Abortion)', meaning: 'Bacterial disease (Brucella abortus) causing late-term abortions, retained placenta, and swollen joints in cattle/goats—AND passes to humans via raw milk ("Undulant Fever")!' },
      { term: 'Coccidiosis (Protozoan Gut Killer)', meaning: 'Eimeria protozoa multiplying furiously inside warm DAMP poultry/rabbit litter—causing ruffled drooping feathers, severe bloody diarrhoea, and heavy chick deaths unless controlled with Coccidiostats (Amprolium/Sulfa) + bone-dry shavings!' },
      { term: 'Trypanosomiasis ("Nagana" / Sleeping Sickness)', meaning: 'Blood-borne Trypanosoma protozoan transmitted by biting TSETSE FLIES (Glossina) across humid belts—causing staring dull coats, pale anaemic eyes, high fever, wasting, and death unless treated or using tolerant N’Dama/Muturu!' },
    ],
    formulas: [
      { label: 'Pathogen Class → Exact Treatment Rule', expression: '• VIRUS (Newcastle, Gumboro, PPR, FMD, ASF): Antibiotics FAIL! ──▶ Prevent via VACCINES + BIOSECURITY!\n• BACTERIA (Fowl Typhoid, Mastitis, Anthrax, Brucella): Vet ANTIBIOTICS work (except Anthrax—DO NOT OPEN!)!\n• PROTOZOA (Coccidiosis, Trypanosomiasis): Coccidiostats (Amprolium) / Trypanocides (Berenil)!', notes: 'Treating viral Newcastle Disease with tetracycline wastes money while neighbours’ flocks catch infection!' },
      { label: 'Three Visual Diagnostic Hallmarks in Nigeria', expression: '• Newcastle Disease: Greenish-white diarrhoea + TWISTED NECK (Torticollis) / paralysis!\n• Coccidiosis: Ruffled drooping chicks + BLOODY DROPPINGS on wet litter!\n• PPR ("Kata"): Tear/nasal crust + mouth sores + foul diarrhoea in goats/sheep!', notes: 'Always verify suspect carcasses cleanly with a qualified Veterinary Officer before tossing in ditches!' },
    ],
    sections: [
      {
        heading: 'Killer Viral Diseases: Newcastle, Gumboro, PPR, FMD & ASF',
        paragraphs: [
          'Know Nigeria’s "Big Five" viral terrors cold: 1) **Newcastle Disease (ND)** wipes out unvaccinated poultry fast—causing gasping, bright emerald-green diarrhoea, soft-shelled eggs, and bizarre star-gazing twisted necks (torticollis); prevented strictly by regular Hitchner B₁/Lasota/Komarov vaccine drops! 2) **Gumboro (Infectious Bursal Disease — IBD)** strikes 3–6 week chicks with trembling, whitish watery vent pasting, and swollen kidneys/Bursa of Fabricius, crippling immunity permanently unless vaccinated cleanly at ~Days 10 & 21!',
          'In ruminants and pigs: 3) **PPR ("Kata" / Goat & Sheep Plague)** devastates herds with burning fever, glued crusty eyes/nostrils, ulcerated gums, and foul shooting diarrhoea—completely preventable with annual PPR vaccination! 4) **Foot-and-Mouth Disease (FMD)** causes ropy stringy drooling blisters on cattle tongues & painful inter-digital hooves (seldom fatal in adult indigenous Zebu yet slashes milk & ploughing badly!). 5) **African Swine Fever (ASF)** kills up to 95–100% of infected pigs with purple blotched ears and zero vaccine or cure—stop ASF strictly by cooking ALL kitchen swill thoroughly AND banning stray pig visitors completely!',
        ],
      },
      {
        heading: 'Deadly Bacteria, Zoonotic Anthrax/Brucella & Protozoan Killers',
        paragraphs: [
          'Among bacterial killers, respect **Anthrax** above ALL: if a prized bull drops suddenly dead on pasture bleeding thick dark TARRY UNCLOTTED BLOOD from nose, mouth, and anus—DO NOT SKIN, BUTCHER, OR PERFORM POST-MORTEM! Exposing Anthrax bacteria to air triggers tough immortal spores surviving in farm soil for 50+ years AND infects humans fatally! Notify vets, seal openings, and incinerate or bury 2 m deep under heavy quicklime! Watch **Brucellosis** too (late-stage cattle abortions—wear thick gloves burying fetal membranes and boil raw milk!).',
          'For poultry **Coccidiosis**, remember wet leaky drinkers inside warm brooders hatch millions of infective oocysts overnight—keep litter bone-dry and add clean Amprolium/Toltrazuril cleanly at first blood streaks! Meanwhile, tsetse-borne **Trypanosomiasis** wastes savannah cattle marched south—control by clearing riverside tsetse bush, dosing curative Diminazene/Isometamidium, or stocking hardy **N’Dama, Muturu, and WAD goats**!',
        ],
      },
    ],
    typesList: [
      { name: 'Viral Threats (Vaccine / Biosecurity Only!)', description: 'Newcastle, Gumboro, PPR (Kata), FMD, African Swine Fever (no vaccine yet!).', example: 'LaSota eye-drop/water blocks Newcastle; PPR shot saves goats!' },
      { name: 'Bacterial & Zoonotic Killers', description: 'Anthrax (DO NOT OPEN!), Brucellosis (abortions/milk), Mastitis, Fowl Typhoid.', example: 'Antibiotics cure Fowl Typhoid & Mastitis cleanly when dosed fully.' },
      { name: 'Protozoan & Fungal Diseases', description: 'Coccidiosis (bloody litter), Trypanosomiasis (tsetse Nagana), Aspergillosis (mouldy litter).', example: 'Dry wood shavings + clean dry feed defeat Coccidiosis & Aspergillosis!' },
    ],
    characteristics: [
      'Antibiotics treat bacteria cleanly yet have ZERO effect against viral pathogens like Newcastle or ASF.',
      'Anthrax carcasses ooze dark unclotted blood and MUST NEVER be opened or eaten.',
      'Coccidiosis thrives on wet caked brooder shavings, triggering bloody droppings in 2–6 week chicks.',
      'Brucellosis causes late-term ruminant abortions and spreads zoonotic Undulant Fever via raw milk.',
    ],
    advantages: [
      'Distinguishing viral vs bacterial signs saves massive wasted money on useless wrong drugs.',
      'Early PPR and Newcastle vaccinations deliver near-100% herd immunity at pennies per animal.',
      'Boiling pork kitchen swill and barring outside pig buyers locks deadly African Swine Fever out!',
    ],
    disadvantages: [
      'Opening or slaughtering a sudden-death Anthrax cow poisons human handlers and pastures for decades.',
      'Misusing sub-therapeutic antibiotics indiscriminately breeds resistant superbugs inside meat & milk.',
      'Dumping dead birds into open streams spreads Gumboro and Typhoid downstream across whole villages!',
    ],
    table: {
      title: 'High-Yield Nigerian Livestock Diseases Diagnostic Table',
      headers: ['Disease', 'Causal Agent', 'Species', 'Signature Clinical Clue', 'Prevention / Control'],
      rows: [
        ['Newcastle Disease', 'Virus', 'Poultry', 'Greenish diarrhoea, gasping, twisted neck', 'Strict LaSota / Komarov vaccines + biosecurity'],
        ['PPR ("Kata")', 'Virus', 'Goats / Sheep', 'Eye/nose discharge, mouth sores, severe diarrhoea', 'Annual PPR vaccine + quarantine new buys'],
        ['African Swine Fever', 'Virus (No vaccine!)', 'Pigs', 'High fever, purple ear/belly blotches, ~100% death', 'ZERO cure! Boil swill, footbaths, zero outsiders!'],
        ['Anthrax (Zoonosis!)', 'Bacterium', 'Cattle/Sheep/Humans', 'Sudden death + dark unclotted orifice blood', 'NEVER cut open! Burn/bury deep w/ lime + vaccinate'],
        ['Coccidiosis', 'Protozoan (Eimeria)', 'Chicks / Rabbits', 'Ruffled drooping wings + bloody red droppings', 'Bone-dry wood shavings + Amprolium coccidiostat'],
        ['Trypanosomiasis', 'Protozoan (Tsetse)', 'Cattle', 'Fever, pale anaemia, wasting, swollen lymphs', 'Tsetse traps, trypanocides, N’Dama/Muturu stock'],
      ],
    },
    diagram: {
      title: 'Emergency Anthrax Protocol vs Routine Sick Isolation',
      ascii:
        '  Sudden Death + Dark Unclotted Blood from Nose/Anus? ──▶ STOP! SUSPECT ANTHRAX!\n' +
        '    [DO NOT CUT / SKIN / EAT!] ──▶ Seal Area ──▶ Vet Alert ──▶ Deep 2 m Lime Burial / Burn!',
      description: 'Oxygen contact turns Anthrax bacteria into persistent soil spores—keeping carcasses unopened saves lives.',
    },
    workedExamples: [
      {
        problem: 'A small pig farmer saves money by feeding unboiled hotel restaurant plate scraps ("swill") straight to 30 Large White growers, and lets visiting local pig traders walk right inside pens barefoot—two weeks later pigs run 41.5 °C fevers, huddle bleeding purple ears, and 26 die rapidly despite heavy Penicillin injections! Diagnose BOTH why Penicillin failed AND how ASF breached the farm.',
        steps: [
          'Diagnosis: **African Swine Fever (ASF)** — caused by an ultra-tough VIRUS (hence antibacterial Penicillin has ZERO effect!).',
          'Breach Paths: 1) Unboiled hotel swill carrying infected pork scraps transmits ASF virus directly (MUST boil swill ≥30 min cleanly!); 2) Visiting pig traders carry ASF virus straight off contaminated market boots into pens (ban visitors & enforce locked gates + footbaths!).',
        ],
        answer: 'African Swine Fever (viral—antibiotics fail!); entered via unboiled swill and outside visitors’ contaminated boots.',
      },
      {
        problem: 'On Day 18 of brooding 400 broilers, heavy rain blows onto the litter under a leaking bell drinker, and 48 hours later dozens of chicks sit ruffled with dark red bloody streaks in droppings. Name the disease and immediate dual fix.',
        steps: [
          'Diagnosis: Acute **Coccidiosis** (wet warm wood shavings sporulated dormant Eimeria oocysts rapidly!).',
          'Dual Fix: 1) Medicinally dose drinking water promptly with an effective Coccidiostat (e.g. Amprolium / Toltrazuril + Vitamin K to stem gut bleeding!); 2) Physically scoop out ALL soggy caked shavings immediately, fix the leaking drinker height, and spread fresh dry wood shavings!',
        ],
        answer: 'Coccidiosis; treat water immediately with Amprolium + Vitamin K AND replace wet caked litter around fixed drinkers.',
      },
    ],
    keyPoints: [
      'Viral diseases (Newcastle, Gumboro, PPR, FMD, ASF) NEVER respond to antibiotics—rely strictly on vaccines & biosecurity.',
      'NEVER cut open or butcher a sudden-death animal bleeding dark unclotted blood (Anthrax hazard!).',
      'Boil pork swill completely and bar trader foot traffic to keep incurable African Swine Fever off piggeries.',
      'Coccidiosis strikes damp warm litter with bloody droppings—keep drinkers leak-free and dose coccidiostats cleanly.',
      'Control tsetse-borne Trypanosomiasis via bush clearing, curative drugs, or trypanotolerant N’Dama/Muturu/WAD breeds.',
    ],
    topicSummary:
      'Prompt recognition of viral (Newcastle, Gumboro, PPR, ASF), bacterial (Anthrax, Brucellosis), and protozoan (Coccidiosis, Trypanosomiasis) livestock diseases links targeted treatments with strict zero-shortcut biosecurity.',
    practiceQuestions: [
      { question: 'Why is performing a knife post-mortem or skinning a cow suspected of dying from Anthrax strictly forbidden?', answer: 'Contact with atmospheric air causes Bacillus anthracis bacteria to form nearly indestructible spores polluting soil for 50+ years AND risks fatal human infection.', explanation: 'Burn or bury 2 m deep under quicklime unopened.' },
      { question: 'Match three classic clinical signs to Newcastle Disease, PPR ("Kata"), and Coccidiosis.', answer: 'Newcastle: twisted neck + green diarrhoea; PPR: glued eye/nose crusts + mouth sores + diarrhoea in goats/sheep; Coccidiosis: ruffled wings + bloody droppings in wet chicks.', explanation: 'Fast visual field triage saves entire flocks.' },
      { question: 'Explain why pumping antibiotics into pigs dying of African Swine Fever fails completely.', answer: 'ASF is caused by a large DNA VIRUS—antibiotics strictly target bacteria and have zero antiviral effect!', explanation: 'Prevent strictly via swill boiling & locked farm biosecurity.' },
      { question: 'How does Brucellosis affect cattle herds AND pose a direct health risk to farm families?', answer: 'Causes late-pregnancy cattle abortions and infertility while transmitting zoonotic Undulant Fever to humans drinking unpasteurized milk or handling wet fetal placentas bare-handed!', explanation: 'Always boil raw milk and wear gloves cleaning births.' },
      { question: 'Why should poultry farmers NEVER allow wet puddles to linger under drinker bells inside Deep Litter pens?', answer: 'Warm moisture inside shavings triggers rapid sporulation of infective Eimeria oocysts—sparking explosive Coccidiosis outbreaks.', explanation: 'Dry shavings block oocyst survival.' },
      { question: 'Which biting insect vector transmits livestock Trypanosomiasis ("Nagana"), and name two cattle breeds naturally tolerant to it.', answer: 'Tsetse fly (Glossina species); N’Dama and Muturu cattle tolerate it naturally.', explanation: 'Clears savannah-to-forest breed safety.' },
    ],
  },
  {
    id: 'sss-animal-husb-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'Second Term',
    order: 15,
    title: 'Parasites: Internal & External',
    summary:
      'Life cycles, economic damage, and integrated control of Internal Endoparasites (Roundworms Haemonchus barber-pole worm / Ascaris, Tapeworms Taenia saginata & Pork Cysticercus bladderworms!, Liver Fluke Fasciola hepatica requiring Mud Snail intermediate hosts!) and External Ectoparasites (Ticks Boophilus/Amblyomma transmitting Babesiosis/Heartwater, Lice, Mites/Mange, Fleas, Tsetse & Warble Flies) — strategic deworming & dipping/spraying.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Even when no sudden plague strikes your herd, silent invisible thieves can steal 30% of every bag of feed right out of an animal’s gut and veins! Blood-sucking **Haemonchus** stomach worms turn sheep gums ghostly white with anaemia; **Liver Flukes** hitchhike through muddy pond snails to shred cattle livers; and **Ticks** drain litres of blood while injecting deadly Babesia Red-Water fever! Breaking parasite life cycles—BOTH inside the animal AND out in wet snail pastures—multiplies meat and milk cleanly!',
    definitions: [
      { term: 'Endoparasites (Internal Parasites)', meaning: 'Worms living inside host gut, liver, or blood stealing digested food or sucking blood—three major groups: Roundworms (Nematodes like Haemonchus, Ascaris), Tapeworms (Cestodes: Taenia segments + measles cysts!), and Flukes (Trematodes: Fasciola Liver Fluke).' },
      { term: 'Ectoparasites (External Parasites)', meaning: 'Arthropods biting or burrowing on skin, hair, and feathers: Hard Ticks, Lice, Scabies Mites (Mange crusty bald patches!), Fleas, and Biting Flies (Tsetse, Stomoxys).' },
      { term: 'Intermediate Host (Mud Snail / Human-Pig Links)', meaning: 'Secondary carrier organism essential for a parasite’s immature stage BEFORE infecting its main host: Water/Mud Snail (Lymnaea) for Liver Fluke; Pig/Cow muscles ("Measly Beef/Pork" Cysticercus) for Human Tapeworms!' },
      { term: 'Haemonchus ("Barber-Pole" Stomach Worm) & FAMACHA', meaning: 'Voracious blood-sucking sheep/goat stomach worm checked swiftly by lifting the lower eyelid ("FAMACHA check": cherry-pink = healthy; paper-white = urgent severe worm anaemia!).' },
      { term: 'Acaricide Dipping / Spraying & Strategic Deworming', meaning: 'Submerging/spraying herds cleanly with rotated acaricide washes against ticks/mites (avoiding drug resistance!) and dosing broad-spectrum anthelmintics (Albendazole, Ivermectin) strategically at early & late rainy peaks!' },
    ],
    formulas: [
      { label: 'Two Classic Zoonotic / Intermediate-Host Chains', expression: '• Liver Fluke (Fasciola): Cattle Dung Egg ──▶ Wet Mud SNAIL (Lymnaea!) ──▶ Grass Cysts ──▶ Cow Liver!\n• Beef/Pork Tapeworm: Human Faeces Egg ──▶ Cow/Pig Muscle ("Measly" Bladderworm) ──▶ Undercooked Suya ──▶ Human Gut!', notes: 'Notice how fencing wet swampy ponds OR killing mud snails breaks Liver Fluke completely WITHOUT endless drugs!' },
      { label: 'Integrated Parasite Control Rule (No Drug Resistance!)', expression: '1) Weigh Heavy Animals First (Don’t UNDER-DOSE!)   2) Rotate Drug Classes Yearly (Don’t overuse 1 brand!)\n3) Rest Rotational Paddocks 35–42 Days + Drain Muddy Puddles + Elevate Goat Slats!', notes: 'Under-dosing worms kills weak worms and breeds drug-resistant super-worms!' },
    ],
    sections: [
      {
        heading: 'Internal Worms (Endoparasites): Roundworms, Flukes & Tapeworms',
        paragraphs: [
          'Spot three distinct internal parasite strategies! First, **Roundworms (Nematodes)** like pig *Ascaris suum* and sheep/goat *Haemonchus contortus* run DIRECT life cycles without needing snails or mice: eggs drop in manure onto damp warm grass, hatch into wriggling larvae that climb morning dew drops straight onto grazing blades, and enter right back down sheep throats! Heavy burdens cause stunted pot-bellies, rough dry coats, watery jaw swelling ("Bottle Jaw"!), pale ghostly inner eyelids, and sour diarrhoea—tackle via dry raised slats, rotational grazing, and rainy-season deworming!',
          'Second, leaf-shaped **Liver Flukes (*Fasciola gigantica/hepatica*)** CANNOT pass directly from cow to cow—larvae MUST enter freshwater/mud **Snails (*Lymnaea*)** before encysting on lakeside sedges! Fencing herds out of swampy pools and treating marsh edges cuts fluke condemnation at abattoirs dramatically! Third, ribbon-like **Tapeworms** pass eggs in human/dog faeces onto grazed pastures where cows/pigs swallow them into muscle cysts (*Cysticercus* — "measly beef/pork"!)—building closed pit toilets on farms and cooking pork/suya thoroughly breaks human-livestock tapeworms cleanly!',
        ],
      },
      {
        heading: 'External Blood-Suckers (Ticks, Mites, Lice) & Safe Dipping Management',
        paragraphs: [
          'Hard **Ticks** inflict double injury: heavy blood loss plus ruined punctured hide holes AND fatal tick-borne diseases like **Babesiosis (Red-Water Fever — coffee-dark red urine!)**, Anaplasmosis, and **Heartwater**! Control ticks reliably using **Plunge Dip Tanks**, **Spray Races**, or knapsack back sprayers mixed strictly to label strength (wear protective gloves & face masks!), wetting under tails, inside ears, and groin creases where ticks hide!',
          'Microscopic **Mange Mites (*Sarcoptes / Psoroptes*)** tunnel inside pig, rabbit, and goat skin—triggering maddening itching, hairless thickened crusty ears ("ear canker" in rabbits!), and bleeding raw cracks; treat cleanly with injectable/pour-on **Ivermectin** (kills BOTH mange mites AND roundworms simultaneously!) plus scrubbing crusty pens! For **Poultry Lice & Red Mites**, seal wooden cracks, offer clean dry wood-ash + sand dust-bathing boxes in deep litter, and dust roosts with safe poultry pyrethroid powders!',
        ],
      },
    ],
    typesList: [
      { name: 'Direct Roundworms & Gut Tapeworms', description: 'Haemonchus (eye-lid pallor & bottle-jaw), Ascaris (pot-belly pigs), Taenia cysts.', example: 'Rotate paddocks & deworm strategically at rain onset/end!' },
      { name: 'Snail-Borne Liver Flukes (Fasciola)', description: 'Requires freshwater/mud Lymnaea snail host; destroys bile ducts & liver.', example: 'Drain stagnant pond margins or fence herds onto piped troughs!' },
      { name: 'Ectoparasites (Ticks, Mites, Lice)', description: 'Ticks spread Babesia Red-Water & ruin leather; Mange mites burrow skin crusts.', example: 'Dip/spray ticks regularly; Ivermectin clears mange + worms!' },
    ],
    characteristics: [
      'Liver Flukes strictly require an aquatic Mud Snail intermediate host to complete reproduction.',
      'Open human defecation near pastures spreads "Measly Beef/Pork" bladderworm cysts into herds.',
      'Checking lower sheep/goat inner eyelids ("FAMACHA") detects blood-sucking Haemonchus anaemia rapidly.',
      'Swapping acaricide/dewormer chemical classes yearly blocks multi-drug parasite resistance.',
    ],
    advantages: [
      'Strategic deworming at wet-season start & dry-season entry protects maximum weight gain cheaply.',
      'Providing piped clean water troughs keeps cattle out of liver-fluke snail swamps.',
      'Ivermectin & wood-ash dust baths clear skin mange and poultry lice cleanly.',
    ],
    disadvantages: [
      'Guessing lightweight under-doses breeds invincible anthelmintic-resistant worms across whole farms!',
      'Using cheap crop insecticides recklessly directly on livestock skin poisons animals and taints milk!',
      'Ignoring ear ticks inside dips leaves hidden females dropping thousands of fresh eggs on pasture.',
    ],
    table: {
      title: 'Major Livestock Internal & External Parasites Guide',
      headers: ['Parasite Name', 'Type & Host', 'Intermediate Host?', 'Key Sign / Harm & Best Control'],
      rows: [
        ['Haemonchus (Barber-pole)', 'Internal Roundworm (Sheep/Goat)', 'NO (Direct on wet grass)', 'Pale eyelid anaemia, "bottle jaw" → Slatted floor + Albendazole'],
        ['Fasciola (Liver Fluke)', 'Internal Trematode (Cattle/Sheep)', 'YES: Mud Snail (Lymnaea)', 'Fluke-eaten liver, weight drop → Fence wet swamps + Triclabendazole'],
        ['Taenia saginata / solium', 'Tapeworm (Cow/Pig muscle cysts)', 'YES: Human ↔ Cattle/Pig', 'Measly cysts in meat → Farm pit latrines + cook beef/pork thoroughly!'],
        ['Cattle Ticks (Boophilus)', 'External Arachnid (8 legs!)', 'None (3/1-host drops off)', 'Blood loss, Red-Water (Babesia), leather holes → Dip / Spray acaricide'],
        ['Sarcoptic Mange Mite', 'External Burrowing Mite (Pigs/Rabbits)', 'None (Direct contact)', 'Intense rubbing, bald crusty ear/skin cracks → Ivermectin + clean pen'],
      ],
    },
    diagram: {
      title: 'Breaking the Two-Host Liver Fluke Snail Chain',
      ascii:
        '  Infected Cow Dung ──▶ Wet Swampy Pond ──▶ [MUD SNAIL Lymnaea] ──▶ Pasture Cysts ──▶ Cow!\n' +
        '                              ▲                         ▲\n' +
        '            [FENCE SWAMP & PIPE CLEAN TROUGHS!]   [DRAIN SWAMPS / DUCK PREDATORS!]',
      description: 'Blocking wet pasture grazing or mud snail survival collapses Liver Fluke re-infection automatically.',
    },
    workedExamples: [
      {
        problem: 'A meat inspector condemns 40% of cattle livers at an abattoir for swollen scarred bile ducts stuffed with flat leaf-shaped Liver Flukes (*Fasciola gigantica*). Notice the ranch borders a marshy fadama stream where herds drink daily. Give TWO non-drug management fixes to break this cycle.',
        steps: [
          '1) Fence off the muddy snail-breeding fadama stream margins completely and pump water cleanly into elevated dry concrete drinking troughs (zero wading in snail mud!).',
          '2) Drain shallow swampy pasture hollows (and even run free-range Ducks along perimeter ponds—ducks eat mud snails voraciously!).',
        ],
        answer: 'Fence livestock out of marshy snail banks into elevated clean troughs AND drain swamps (plus flukicide dosing for sick stock).',
      },
      {
        problem: 'Why did spraying a cattle herd’s backs carelessly with half-strength mixed acaricide every month fail—until brown-spotted ticks kept thriving everywhere?',
        steps: [
          '1) Sub-lethal HALF-STRENGTH chemical killed ONLY weak ticks while tough survivors passed drug-resistance genes straight to millions of eggs!',
          '2) Back-only spraying missed hidden ticks tucked inside inner ears, under briskets, and under tails! Always mix STRICT label strength, soak ears/underbelly cleanly, and rotate chemical classes!',
        ],
        answer: 'Sub-lethal half-strength dosing bred resistant ticks and missed hidden ear/belly creases.',
      },
    ],
    keyPoints: [
      'Roundworms (Haemonchus/Ascaris) use direct faecal-oral pasture cycles; Liver Flukes require Mud Snail intermediate hosts.',
      'Farm toilets + thorough meat cooking break human-cattle/pig Tapeworm cyst chains.',
      'Look for pale inner eyelids ("FAMACHA") and soft swelling under the jaw ("Bottle Jaw") to spot deadly Haemonchus worms.',
      'Ticks (8-legged arachnids!) transmit Babesia Red-Water fever and ruin leather—spray/dip full body including ears & tails!',
      'Weigh stock accurately before deworming and rotate chemical groups to stop drug resistance.',
    ],
    topicSummary:
      'Controlling internal roundworms, snail-borne flukes, and external ticks/mange requires combining exact full-dose drugs/dips with drainage, latrine hygiene, paddock resting, and dry housing.',
    practiceQuestions: [
      { question: 'What intermediate host is strictly mandatory for Liver Fluke (*Fasciola gigantica*) to infect grazing cattle?', answer: 'Freshwater / Mud Snails (genus Lymnaea).', explanation: 'Without mud snails, liver fluke eggs perish harmlessly.' },
      { question: 'Explain the clinical meaning of "Bottle Jaw" and pale white inner eyelids in a grazing sheep.', answer: 'Severe blood loss and protein depletion caused by heavy blood-sucking *Haemonchus* stomach worms—requiring urgent targeted deworming!', explanation: 'Low blood albumin leaks watery fluid below the jaw.' },
      { question: 'Name two dangerous diseases transmitted to cattle directly by biting Ticks.', answer: 'Babesiosis (Red-Water Fever) and Heartwater (also Anaplasmosis).', explanation: 'Makes regular dipping/spraying essential.' },
      { question: 'How can farm management prevent "Measly Beef/Pork" (tapeworm bladderworm cysts) without expensive herd medicine?', answer: 'Provide sanitary closed toilets for ALL farm workers so zero human faeces contaminates pastures/water troughs, and always cook meat thoroughly!', explanation: 'Humans are the definitive host of *Taenia* tapeworms.' },
      { question: 'Why should poultry houses with Deep Litter provide boxes of dry Wood Ash mixed with fine dry sand?', answer: 'Hens instinctively dust-bathe inside fine ash/sand, suffocating external poultry lice and mites naturally without chemical sprays!', explanation: 'Low-cost natural ectoparasite barrier.' },
      { question: 'State why mixing half-strength dewormer/dip to "save money" backfires severely on a farm.', answer: 'Under-dosing leaves surviving resistant parasites alive to breed unstoppable drug-resistant populations across the entire herd.', explanation: 'Always dose precisely by the heaviest group weight or individual weight.' },
    ],
  },
  {
    id: 'sss-animal-husb-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'Second Term',
    order: 16,
    title: 'Biosecurity & Vaccination Schedules',
    summary:
      'Building a complete three-tier Farm Biosecurity Wall (Isolation of new/sick stock 2–3 weeks, Traffic/Visitor/Vehicle footbath & tire-dip control, All-In/All-Out pen resting & disinfection), Vaccine Biology (Live Attenuated vs Killed Inactivated, Cold-Chain 2–8 °C protection against heat/chlorine!), clean Administration Routes (eye-drop, drinking water w/ skim milk stabilizer!, wing-web stab, SC/IM), and standard Nigerian Poultry/Ruminant Vaccination Schedules.',
    readMinutes: 17,
    notes: [],
    introduction:
      'One friendly neighbour wandering into your poultry house straight from a local live-bird market can wipe out ₦4,000,000 of laying hens inside five days—even if you vaccinated faithfully! Why? Because vaccines NEVER work without Biosecurity walls, and EVEN the best live vaccine turns into dead useless coloured water in 15 minutes if left baking in hot trunk sunlight or dissolved inside chlorinated tap water! Let us master cold-chain vaccination AND ironclad biosecurity!',
    definitions: [
      { term: 'Farm Biosecurity (3 Pillars)', meaning: 'Shielding livestock from outside pathogens through three strict barriers: (1) ISOLATION (quarantine new/sick stock 14–21 days away!), (2) TRAFFIC CONTROL (locked gates, farm-only boots, footbaths!), and (3) SANITATION (All-In/All-Out scrub & 2-week empty rest!).' },
      { term: 'All-In, All-Out System', meaning: 'Stocking ONE single uniform age batch inside a cleared pen, selling/moving the entire batch together, scrubbing walls, disinfecting, and resting the pen EMPTY for 10–14 days so germs starve completely dead before Day-Olds arrive!' },
      { term: 'Cold Chain (2 °C to 8 °C)', meaning: 'Unbroken refrigerated supply line keeping delicate live vaccines cold in ice-packed vaccine flasks from factory to needle—NEVER freezing solid (kills killed vaccines!) and NEVER warming >8 °C (kills live vaccines!).' },
      { term: 'Chlorine-Free Water + Skim Milk Vaccine Rule', meaning: 'Because municipal tap chlorine and soap residues kill live Newcastle/Gumboro vaccines instantly, farmers flush pipes clean, thirst birds ~2 hrs, and mix **2 g Skim Milk Powder per Litre** of clean cool chlorine-free borehole water FIRST to neutralize traces!' },
      { term: 'Quarantine (14–21 Day Buffer)', meaning: 'Holding newly purchased goats, bulls, or pigs inside a distant separate isolation pen for 2–3 weeks BEFORE joining the main herd so hidden incubating diseases surface safely without infecting home stock!' },
    ],
    formulas: [
      { label: 'Core Nigerian Poultry Vaccination Timeline (Broilers vs Layers)', expression: '• Day 1 (Hatchery): Marek’s (SC neck — Layers!) + NDV Hitchner B₁ / Intraocular!\n• Day 7–10: Gumboro (IBD — 1st Oral Dose)  |  Day 14: Newcastle (LaSota Oral/Eye!)\n• Day 21: Gumboro Booster!  |  Day 28: LaSota Booster! (Broilers stop cleanly here!)\n• Layers Extra: Wk 6 Fowl Pox (Wing-Web Stab!)  |  Wk 8 Komarov (IM!)  |  Wk 16–18 ND+IB+EDS Booster!', notes: 'Always confirm local vet guidance—never give LIVE vaccines straight to visibly stressed/sick birds!' },
      { label: 'Three Golden Live-Vaccine Drinking-Water Steps', expression: '1) Cold Chain Flask (2–8 °C)  ──▶  2) Thirst Flock 1.5–2 hrs  ──▶  3) Cool Chlorine-Free Water + Skim Milk Powder (2g/L) → Drink in <2 hrs Out of Sun!', notes: 'Checking blue tongue-stain after blue-dye water vaccination proves nearly 100% of the flock drank their dose!' },
    ],
    sections: [
      {
        heading: 'Three-Tier Biosecurity: Quarantine, Footbaths & All-In / All-Out',
        paragraphs: [
          'Every infectious disaster begins at an open gate! Enforce strict **Isolation**: keep EVERY newly bought market goat, breeding boar, or bull inside a separate Quarantine pen at least 50–100 metres downwind for 14–21 days—deworming, dipping, and watching closely for latent PPR, FMD, or ASF before ever introducing them to healthy home herds! Practice **All-In, All-Out** in broiler & pig houses: mixing 2-week-old chicks right next to 7-week finishers passes chronic respiratory germs straight down onto babies continuously; empty the house completely, shovel manure far away, scrub with detergent (dirt/manure neutralizes disinfectants instantly!), apply Virkon/phenol spray, and leave clean dry empty for 14 days!',
          'Enforce uncompromising **Traffic Control**: post "NO UNAUTHORIZED ENTRY — BIOSECURITY ZONE", keep shared poultry-market crates OUTSIDE the perimeter (transfer buyer birds cleanly at the gate!), install wheel-dip channels + refreshed entry **Footbaths**, and provide dedicated farm coveralls and rubber boots solely for farm hands!',
        ],
      },
      {
        heading: 'Vaccine Types, Cold-Chain Preservation & Nigerian Herd Schedules',
        paragraphs: [
          'Understand how immunity works: **Live Attenuated Vaccines** (LaSota, Gumboro, PPR) use weakened living microbes that multiply briefly inside the animal for fast fierce immunity—meaning heat, direct sunlight, hot summer car boots, disinfectant residue, or chlorinated tap water KILL the vaccine dead BEFORE it ever immunizes! Mix water-delivered live vaccines ONLY into cool chlorine-free water buffered with 2 g/L skim milk powder inside shaded plastic drinkers (metal galvanized pans leach reacting ions!), finishing intake cleanly within 90–120 minutes!',
          '**Killed (Inactivated) Oil-Emulsion Vaccines** (like pre-lay Egg Drop Syndrome or multi-valent cattle Anthrax/Blackquarter shots) stay safer from tiny chlorine traces YET MUST NEVER FREEZE SOLID (freezing breaks oil emulsions into painful sterile lumps!). Pair Poultry Schedules cleanly with Annual Ruminant Calendars: **PPR Vaccine** once (annual/lifetime booster) in goats & sheep against Kata, **CBPP & Anthrax/Blackquarter** annually in northern cattle before rains, and **Rabies** for farm guard dogs!',
        ],
      },
    ],
    typesList: [
      { name: 'Isolation & Quarantine (21 Days)', description: 'Physical separation of new buys & sick pens away from healthy herds.', example: 'Stops newly purchased goat incubating PPR from wiping out 50 home goats!' },
      { name: 'Cold-Chain & Skim-Milk Water Dosing', description: '2–8 °C vaccine flasks + chlorine-free water + skim milk stabilizer + shaded plastic drinkers.', example: 'Finish drinking LaSota within 2 hours before live virus fades.' },
      { name: 'Administration Routes', description: 'Eye-drop (intraocular), drinking water, wing-web stab (Fowl Pox!), SC/IM injection.', example: 'Check swollen wing-web "take" scab 7 days after Fowl Pox vaccination!' },
    ],
    characteristics: [
      'Detergents MUST scrub organic manure away FIRST before disinfectants can kill hidden germs.',
      'All-In/All-Out resting leaves pens bone dry empty for 10–14 days between flocks.',
      'Live vaccines die rapidly in heat (>8 °C), sunlight, dirty plastic pipes, or chlorinated water.',
      'Fowl Pox uses a bifurcated needle stabbed strictly through the bare WING WEB (check "take" 7 days later!).',
    ],
    advantages: [
      'Biosecurity prevents incurable diseases like African Swine Fever completely without expensive drugs.',
      'Skim milk powder stabilizes live oral Newcastle/Gumboro vaccines in water, boosting flock immunity scores above 95%.',
      'All-In/All-Out batches consistently achieve superior Feed Conversion Ratios over multi-age continuous pens.',
    ],
    disadvantages: [
      'Using chlorinated city water or baking un-iced vaccines in a warm motorbike box leaves whole vaccinated flocks completely unprotected!',
      'Skipping footbath refreshes lets mud neutralize expensive chemicals into murky brown puddle water.',
      'Vaccinating visibly sick feverish birds stresses weak immune systems and triggers vaccine reactions.',
    ],
    table: {
      title: 'Key Nigerian Livestock Vaccine Calendar & Route Quick Sheet',
      headers: ['Species', 'Vaccine / Disease', 'Timing / Age', 'Route & Critical Handling Tip'],
      rows: [
        ['Chicks (Layers)', 'Marek’s Disease', 'Day 1 (At Hatchery!)', 'Subcutaneous (neck) — keeps chicks immune vs nerve tumours!'],
        ['Broilers & Layers', 'Gumboro (IBD)', 'Days 7–10 & 21', 'Drinking water w/ skim milk powder (chlorine-free!)'],
        ['Broilers & Layers', 'Newcastle (Hitchner/LaSota)', 'Day 1, 14, 28 (+ Komarov Wk 8!)', 'Eye-drop (Day 1), Water (14/28), IM muscle (Wk 8 Komarov!)'],
        ['Layer Pullets', 'Fowl Pox + Fowl Typhoid', 'Week 6–8 (before lay)', 'Wing-Web stab (Fowl Pox) — check tiny scab "take" Day 7!'],
        ['Goats & Sheep', 'PPR ("Kata" Goat Plague)', 'From ~3 months + Annual', 'Subcutaneous neck injection (after weaning maternal immunity)'],
        ['Cattle', 'Anthrax / Blackquarter / CBPP', 'Annual pre-rainy season', 'Subcutaneous cold-chain vet injection!'],
      ],
    },
    diagram: {
      title: 'Three-Ring Farm Biosecurity Defence Shield',
      ascii:
        '  [OUTER PERIMETER: Locked Gate + Tire Dip + NO Market Crates!]\n' +
        '       └──▶ [QUARANTINE BARN: 21-Day Hold for All New Purchases!]\n' +
        '                 └──▶ [INNER PENS: Footbath + Dedicated Boots + All-In/All-Out!]',
      description: 'Concentric biosecurity rings blocking trucks, outside buyers, and incubating new livestock from touching core herds.',
    },
    workedExamples: [
      {
        problem: 'A farmer buys 1,000 live LaSota vaccine doses at 9 a.m., slips the vial inside his hot trouser pocket for a 45-minute ride home, dissolves it into chlorinated Lagos tap water sitting in rusted galvanized metal drinkers under afternoon sun—and wonders why Newcastle still kills 60% of his birds 3 weeks later! Spot FOUR vaccine-killing blunders.',
        steps: [
          'Blunder 1 (Broken Cold Chain): 45 minutes in a 37 °C trouser pocket cooked living LaSota viruses dead! Carry strictly in an ice-packed 2–8 °C vaccine thermos!',
          'Blunder 2 (Tap Chlorine): Tap water chlorine sterilizes live oral vaccines instantly—use chlorine-free borehole/rain water buffered with 2 g/L Skim Milk powder!',
          'Blunder 3 (Galvanized Metal Drinkers): Metal ions react and kill vaccine virus—ALWAYS vaccinate in clean plastic drinkers!',
          'Blunder 4 (Hot Sunlight): UV sun rays & heat kill live virus fast—vaccinate early cool morning (6–7 a.m.) strictly inside shaded pens!',
        ],
        answer: 'Killed live virus via warm pocket (no ice flask), chlorinated water (no skim milk), metal drinkers, and blazing sunlight.',
      },
      {
        problem: 'How can a pig farmer safely add 4 newly bought Landrace gilts from an outside breeder without risking an African Swine Fever or Worm disaster in his 50-sow home barn?',
        steps: [
          'Place the 4 new gilts cleanly inside an isolated Quarantine pen ≥50–100 m away with separate boots & tools for **21 full days**!',
          'Deworm, spray against mange/ticks, monitor temperatures/appetites daily, and move them into the main barn ONLY after passing 21 symptom-free days cleanly!',
        ],
        answer: 'Quarantine all 4 gilts separately for 21 days with deworming, mange checks, and dedicated boots before main-herd entry.',
      },
    ],
    keyPoints: [
      'Enforce all three Biosecurity rules: 21-day Quarantine Isolation, Footbaths/Locked Gates, and All-In/All-Out dry rests.',
      'Always scrub visible manure away cleanly with detergent BEFORE spraying farm disinfectants.',
      'Maintain strict 2–8 °C Cold Chain for vaccines; NEVER warm live vaccines in pockets or freeze killed oil vaccines!',
      'Mix oral poultry vaccines early morning in cool chlorine-free water buffered with 2 g/L Skim Milk in clean PLASTIC drinkers.',
      'Vaccinate goats/sheep against PPR and cattle against Anthrax/CBPP ahead of seasonal rains.',
    ],
    topicSummary:
      'Disciplined biosecurity walls (quarantine, footbaths, All-In/All-Out sanitation) paired with unbroken 2–8 °C cold-chain vaccination schedules protect farm herds against catastrophic plagues.',
    practiceQuestions: [
      { question: 'Why MUST dirty broiler manure be washed completely away with soap and water BEFORE spraying farm disinfectants?', answer: 'Organic faeces, feathers, and mud chemically bind and neutralize disinfectants on contact—leaving hidden germs alive underneath!', explanation: 'Clean physically first, disinfect second, rest dry third.' },
      { question: 'Explain why poultry farmers mix 2 grams/litre of Skim Milk Powder into drinking water just BEFORE adding live LaSota or Gumboro vaccine.', answer: 'Milk proteins neutralize stray trace chlorine, heavy metals, and sanitizers in water that would otherwise kill fragile live vaccine viruses immediately.', explanation: 'Protects full live-virus potency until birds drink.' },
      { question: 'Why should live virus vaccines NEVER be delivered inside galvanized metal poultry drinkers or chlorinated tap water?', answer: 'Free chlorine and reacting metal ions destroy attenuated live vaccine microbes rapidly before chickens drink them.', explanation: 'Use clean rinsed plastic drinkers only.' },
      { question: 'Describe the exact administration route and Week-7 check for Fowl Pox vaccination in layer pullets.', answer: 'Dip a two-pronged applicator needle into vaccine and pierce straight through the thin featherless skin of the WING WEB; check 7 days later for a tiny raised green-brown scab ("take") confirming immunity!', explanation: 'No scab "take" means revaccinate!' },
      { question: 'How many days minimum should newly bought goats or pigs be held in Quarantine before joining healthy home herds, and why?', answer: '14–21 days (2–3 weeks), covering typical incubation periods of hidden plagues like PPR, FMD, or ASF before exposing core breeding stock.', explanation: 'Cheap quarantine prevents 100% herd loss.' },
      { question: 'State one key difference in storage care between Live Attenuated vaccines and Killed Oil-Emulsion vaccines.', answer: 'Both stay chilled at 2–8 °C—however Killed oil-emulsion vaccines are ruined permanently if accidentally FROZEN solid in freezers!', explanation: 'Ice splits oil emulsions cleanly apart.' },
    ],
  },
];
