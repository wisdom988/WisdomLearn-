import type {ExtraSubjectTopic} from '../../types';

export const AGRIC_TERM3A_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-agric-t3-1',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'Third Term',
    order: 17,
    title: 'Farm Animal Classification & Anatomy Basics',
    summary:
      'Classifying Nigerian livestock by stomach type (ruminants vs non-ruminants), habitat, and uses; structure of the four-chambered ruminant stomach vs monogastric digestion.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Livestock farming supplies Nigeria with essential animal protein (meat, milk, eggs), income, manure for crops, leather, and even farm power (bullock ploughing in northern states). Because cattle, goats, poultry, pigs, and rabbits digest food completely differently, farmers must classify animals accurately so they feed the right diet, build proper housing, and prevent costly illnesses.',
    definitions: [
      {
        term: 'Livestock (Farm Animals)',
        meaning:
          'Domesticated animals raised deliberately by humans for food (meat, milk, eggs), fibre/hides, income, security, or draught labour.',
      },
      {
        term: 'Ruminant',
        meaning:
          'A cud-chewing grazing mammal with a four-chambered stomach (rumen, reticulum, omasum, abomasum) that digests tough cellulose grass using microbes (e.g., cattle, sheep, goats).',
      },
      {
        term: 'Non-Ruminant (Monogastric)',
        meaning:
          'An animal with a single simple stomach chamber that cannot digest large amounts of woody grass and needs concentrated grain/protein feed (e.g., poultry, pigs, dogs).',
      },
      {
        term: 'Pseudo-Ruminant (Hindgut Fermenter)',
        meaning:
          'An animal with one stomach chamber but a huge enlarged caecum where bacteria break down fibre (e.g., rabbit, horse, donkey).',
      },
      {
        term: 'Rumination (Chewing the Cud)',
        meaning:
          'The process where a resting ruminant regurgitates partially digested grass from its rumen back to the mouth to chew finely before re-swallowing.',
      },
      {
        term: 'Draught Animal',
        meaning:
          'A strong farm animal trained to pull ploughs, harrows, or loaded carts—commonly work bulls, donkeys, and camels in northern Nigeria.',
      },
    ],
    sections: [
      {
        heading: 'The Four Chambers of a Ruminant Stomach (In Exact Order)',
        paragraphs: [
          'Cattle, goats, and sheep eat coarse savanna grass rapidly without chewing thoroughly, then rest in the shade to chew the cud. Food passes through four chambers in exact sequence:',
        ],
        bullets: [
          '1. Rumen (Paunch — largest chamber): Fermentation vat packed with billions of bacteria and protozoa that break down tough plant cellulose into fatty acids and Vitamin B.',
          '2. Reticulum (Honeycomb): Traps heavy swallowed debris (nails, wire, stones) and forms softened balls of grass ("cud") regurgitated to the mouth.',
          '3. Omasum (Manyplies): Leaf-like folds squeeze and absorb excess water and electrolytes from the chewed food mash.',
          '4. Abomasum (True Stomach): Secretes acidic hydrochloric acid and digestive enzymes (pepsin, rennin) to digest protein just like a human stomach.',
        ],
      },
      {
        heading: 'Classifying Livestock by Uses & Habitat',
        paragraphs: [
          'Grouping animals by output helps farmers select the best enterprise for their capital and local market:',
        ],
        bullets: [
          'Meat Animals: Beef cattle (White Fulani, Sokoto Gudali), West African Dwarf goat, pigs, broilers, rabbits.',
          'Dairy (Milk) Animals: Cattle, dairy goats, and sheep producing milk, yoghurt (nono), butter, and cheese (wara).',
          'Egg Producers: Layer chickens, guinea fowl, ducks, turkeys.',
          'Work / Draught Animals: Bullocks, donkeys, camels, horses.',
          'Terrestrial vs Aquatic: Land livestock (cattle, poultry, goats) vs water livestock (catfish, tilapia, shrimp).',
        ],
      },
    ],
    typesList: [
      {name: 'Ruminants (Polygastric)', description: 'Four-chambered stomach; digest fibrous grass/hay efficiently and chew the cud.', example: 'Cattle, sheep, goats.'},
      {name: 'Non-Ruminants (Monogastric)', description: 'Single simple stomach; require low-fibre maize/soybean concentrate diets.', example: 'Poultry (chickens, turkeys), pigs.'},
      {name: 'Pseudo-Ruminants', description: 'Simple stomach plus giant caecum for digesting leafy grass and forage.', example: 'Rabbits, horses, donkeys.'},
      {name: 'Aquatic Livestock', description: 'Cold-blooded gill-breathing animals farmed in ponds or cages.', example: 'Catfish (Clarias), tilapia.'},
    ],
    characteristics: [
      'Ruminants lack upper front incisor teeth; they press grass against a tough upper dental pad to tear blades.',
      'Poultry lack teeth completely—they swallow feed whole and grind it inside the muscular gizzard using tiny grit stones.',
      'Warm-blooded mammals and birds maintain constant body temperature and need shade and clean drinking water in hot weather.',
    ],
    advantages: [
      'Ruminants turn cheap grassy bushes humans cannot eat directly into high-value milk and beef.',
      'Non-ruminants like poultry and pigs grow very fast and convert grain into meat/eggs in weeks or months.',
      'Animal manure enriches crop farms, lowering synthetic fertilizer bills.',
    ],
    disadvantages: [
      'Monogastric animals (chickens, pigs) compete directly with humans for maize and soybean, driving feed prices up.',
      'Ruminants grow more slowly and need wide grazing land or cut-and-carry forage.',
    ],
    table: {
      title: 'Ruminants vs Non-Ruminants Comparison',
      headers: ['Feature', 'Ruminants (Cattle, Goat, Sheep)', 'Non-Ruminants (Poultry, Pig)'],
      rows: [
        ['Stomach Chambers', '4 (Rumen, Reticulum, Omasum, Abomasum)', '1 simple stomach'],
        ['Chews the Cud?', 'Yes (regurgitates grass)', 'No'],
        ['Digests Roughage/Grass?', 'Very efficiently (microbes in rumen)', 'Poorly (needs low-fibre feed)'],
        ['Main Diet', 'Pasture grass, hay, browse, silage', 'Maize, soybean meal, groundnut cake'],
        ['Upper Front Teeth', 'Absent (uses tough dental pad)', 'Present in pigs; beak in poultry'],
        ['Growth Speed', 'Slower (months to years)', 'Fast (broilers 6–8 weeks)'],
      ],
    },
    workedExamples: [
      {
        problem: 'Arrange the four chambers of a cow’s stomach in the exact order food enters, and state which chamber is called the "true stomach".',
        steps: [
          'Swallowed grass enters the giant fermentation vat first: Rumen.',
          'Moves to the honeycomb chamber that forms cud: Reticulum.',
          'Water is squeezed out in the folded chamber: Omasum.',
          'Acid and enzymes break protein down in the final chamber: Abomasum.',
        ],
        answer: 'Rumen → Reticulum → Omasum → Abomasum. The Abomasum is the true stomach.',
      },
    ],
    keyPoints: [
      'Ruminant stomach order: Rumen → Reticulum → Omasum → Abomasum (true stomach).',
      'Ruminants chew the cud and turn cheap grass into meat and milk; non-ruminants need concentrated grains.',
      'Rabbits are pseudo-ruminants that ferment grass in their large caecum and produce nutritious soft caecotrophs.',
      'In chickens, the gizzard grinds swallowed grain with grit because birds have no teeth.',
    ],
    topicSummary:
      'Classifying farm animals into ruminants, non-ruminants, pseudo-ruminants, and aquatic livestock explains how each species digests food, grows, and supports Nigerian nutrition and farm income. Understanding the four ruminant chambers versus simple monogastric digestion prevents costly feeding mistakes.',
    practiceQuestions: [
      {question: 'Name the four chambers of a ruminant stomach in order and state one function of each.', answer: 'Rumen (microbial fermentation of cellulose), Reticulum (forms cud & traps nails), Omasum (absorbs water), Abomasum (secretes acid/enzymes for true digestion).'},
      {question: 'Give three differences between ruminants and non-ruminants.', answer: 'Stomach chambers (4 vs 1), cud chewing (yes vs no), and main feed (fibrous grass vs low-fibre concentrate grains).'},
      {question: 'Why are rabbits able to thrive on grass even though they have only one stomach chamber?', answer: 'They have a large enlarged caecum containing cellulose-digesting bacteria (hindgut fermentation).'},
      {question: 'Which organ grinds hard maize grains inside a chicken since poultry have no teeth?', answer: 'The muscular gizzard (containing swallowed grit/small stones).'},
      {question: 'State two economic uses of livestock besides meat.', answer: 'Milk/dairy production, eggs, leather/hides, organic manure, and draught farm labour.'},
    ],
  },
  {
    id: 'ng-agric-t3-2',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'Third Term',
    order: 18,
    title: 'Poultry Farming (Broilers & Layers Management)',
    summary:
      'Housing systems (deep litter, battery cage, free range), brooding chicks, feeding stages, lighting, vaccination schedule (Newcastle, Gumboro), candling, and biosecurity.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Poultry farming—especially raising chickens for meat (broilers) and eggs (layers)—is one of the fastest-paying agribusinesses in Nigeria. Broilers reach market table weight in just 6 to 8 weeks, while healthy layers start laying eggs around 18 to 20 weeks and continue for over a year. Success depends on three non-negotiable pillars: clean biosecure housing, balanced stage-specific feed, and strict on-time vaccination.',
    definitions: [
      {
        term: 'Broiler',
        meaning:
          'A fast-growing breed of chicken raised strictly for tender meat, reaching 2.0–2.5 kg market weight in 6–8 weeks.',
      },
      {
        term: 'Layer',
        meaning:
          'A female chicken kept primarily for high egg production (roughly 250–300 eggs per year), starting to lay around 18–20 weeks of age.',
      },
      {
        term: 'Brooding',
        meaning:
          'Special warm, draft-free care given to day-old chicks during their first 3–4 weeks using brooder heat lamps, charcoal pots, or stoves until feathers grow.',
      },
      {
        term: 'Deep Litter System',
        meaning:
          'Intensive indoor poultry housing where birds move freely over a thick dry floor layer of wood shavings or rice husks that absorbs droppings.',
      },
      {
        term: 'Battery Cage System',
        meaning:
          'Intensive housing placing laying hens inside elevated wire-mesh cages arranged in tiers so eggs roll out cleanly and manure drops below.',
      },
      {
        term: 'Candling',
        meaning:
          'Shining a bright focused light behind an egg inside a dark room to check fertility, embryo growth, blood spots, or cracks before hatching or sale.',
      },
      {
        term: 'Biosecurity',
        meaning:
          'Strict hygiene barriers (footbaths, fencing, locking out visitors, disinfecting pens) designed to keep deadly germs like Newcastle disease and bird flu off a farm.',
      },
    ],
    sections: [
      {
        heading: 'Three Main Poultry Housing Systems',
        paragraphs: [
          'Good poultry pens in Nigeria face East–West to keep hot afternoon sun out, have half dwarf walls topped with wire mesh for cool breeze, and leak-proof roofs:',
        ],
        bullets: [
          'Deep Litter (Intensive): Best for broilers and small/medium layers. Keep litter 5–8 cm deep, dry, and crumbly (wet smelly litter causes coccidiosis and foot blisters!).',
          'Battery Cage (Intensive): Best for commercial layers. Prevents egg-eating, stops birds walking in manure, simplifies daily egg counting, and saves labour—but costs more to buy initially.',
          'Free Range / Extensive: Local chickens roam compounds eating insects and scraps. Zero housing cost, but high losses to hawks, theft, road accidents, and disease.',
        ],
      },
      {
        heading: 'Feed Stages & Essential Nigerian Vaccination Schedule',
        paragraphs: [
          'Feed accounts for ~70% of poultry running cost. Match protein and calcium exactly to the bird’s age, and never skip core vaccinations:',
        ],
        bullets: [
          'Broiler Feed: Broiler Starter (high protein 22–24%, weeks 1–4) → Broiler Finisher (energy-rich 18–20%, weeks 5–8).',
          'Layer Feed: Chick Mash (weeks 1–8) → Grower Mash (weeks 9–17) → Layer Mash (calcium-rich ~3.5–4% Ca for strong eggshells, week 18+).',
          'Key Vaccines: Marek’s (day 1, hatchery), Newcastle Disease (Lasota / Hitchner B1 — weeks 1 & 3), Gumboro / IBD (weeks 2 & 4), Fowl Pox (week 6–8, wing-web stab), Komarov booster (layers).',
        ],
      },
    ],
    typesList: [
      {name: 'Deep Litter System', description: 'Floor covered with dry wood shavings/sawdust; birds walk, scratch, and roost freely.', example: 'Most popular for Nigerian broiler farms.'},
      {name: 'Battery Cage System', description: 'Stacked wire-mesh cages with sloping floors that roll eggs safely away.', example: 'Commercial layer farms with 500–50,000 birds.'},
      {name: 'Free-Range System', description: 'Hardy local birds forage outdoors freely around the yard.', example: 'Rural backyard poultry.'},
      {name: 'Semi-Intensive System', description: 'Night shelter attached to a fenced grass run during daytime.', example: 'Organic/dual-purpose farm flocks.'},
    ],
    characteristics: [
      'Day-old chicks need ~32–35°C warmth in week 1, reduced ~3°C weekly until fully feathered.',
      'Laying hens require ~14–16 hours of total light daily and constant cool clean drinking water.',
      'Observe chick huddle behaviour: huddling directly under heat = too cold; crowding walls panting = too hot; spread evenly = comfortable!',
    ],
    advantages: [
      'Fast cash turnover—broilers sold in 6–8 weeks, eggs harvested daily from layers.',
      'High protein feed-conversion efficiency requiring minimal land area.',
      'Poultry droppings are among the richest organic fertilizers for maize, yam, and vegetables.',
    ],
    disadvantages: [
      'High feed costs consume 65–75% of total operating expenses.',
      'Viral diseases (Newcastle, Bird Flu) can wipe out an entire unvaccinated flock in days.',
      'Poor ventilation and wet litter quickly trigger respiratory infections and coccidiosis.',
    ],
    table: {
      title: 'Deep Litter vs Battery Cage Comparison',
      headers: ['Feature', 'Deep Litter System', 'Battery Cage System'],
      rows: [
        ['Best Bird Type', 'Broilers & chicks (also layers)', 'Commercial laying hens'],
        ['Initial Setup Cost', 'Lower (simple floor + shavings)', 'High (metal wire cages)'],
        ['Egg Cleanliness & Cracks', 'More dirty/broken/eaten eggs', 'Very clean eggs; minimal breakage'],
        ['Disease Control (Coccidiosis)', 'Higher risk if litter gets damp', 'Very low (birds off their droppings)'],
        ['Animal Freedom / Comfort', 'Birds scratch, flap & move freely', 'Movement limited inside cage'],
        ['Record Keeping', 'Hard to identify non-laying hens', 'Easy to cull unproductive hens individually'],
      ],
    },
    workedExamples: [
      {
        problem: 'A farmer buys 100 broilers at ₦1,200 each (day-old). Feed, vaccines, litter, and drugs total ₦380,000 over 7 weeks. If 4 birds die and the remaining 96 sell at ₦6,500 each, calculate total revenue and net profit.',
        steps: [
          'Cost of chicks = 100 × ₦1,200 = ₦120,000.',
          'Total cost = ₦120,000 + ₦380,000 = ₦500,000.',
          'Total revenue = 96 × ₦6,500 = ₦624,000.',
          'Net profit = ₦624,000 − ₦500,000 = ₦124,000.',
        ],
        answer: 'Total revenue = ₦624,000; Net profit = ₦124,000 (₦1,291.67 profit per surviving bird).',
      },
    ],
    keyPoints: [
      'Spread chicks evenly around the brooder = right temperature; crowding directly under heat = too cold; panting near edges = too hot.',
      'Give Layer Mash high calcium (crushed oyster shell/limestone) so eggshells stay hard and uncracked.',
      'Always place a disinfectant footbath at the pen entrance and stop stray visitors to maintain biosecurity.',
      'Never skip Newcastle (Lasota) and Gumboro vaccinations—use clean chlorine-free water when mixing drinking vaccines!',
    ],
    topicSummary:
      'Profitable poultry farming combines clean East–West ventilated housing (deep litter or battery cage), careful warm brooding for chicks, age-matched balanced feed, strict footbath biosecurity, and on-time vaccination against Newcastle, Gumboro, and Fowl Pox.',
    practiceQuestions: [
      {question: 'State three advantages of the battery cage system over the deep litter system for laying hens.', answer: 'Cleaner eggs with less breakage/egg-eating, lower risk of coccidiosis because birds stay off droppings, and easy identification/culling of non-laying hens.'},
      {question: 'What does it mean when 1-week-old chicks crowd tightly together right under the heat lamp making loud chirping noises?', answer: 'The brooder is too cold; add more warmth or lower the lamp closer and block cold drafts.'},
      {question: 'Why must chlorine-free water (not raw chlorinated tap water) be used when mixing oral poultry vaccines?', answer: 'Chlorine kills the live weakened vaccine virus, making the vaccination useless.'},
      {question: 'Explain the purpose of candling eggs.', answer: 'Using bright focused light in a dark room to check if hatching eggs are fertile/developing or to spot cracks and blood spots before sale.'},
      {question: 'Name two deadly viral diseases prevented by regular poultry vaccination in Nigeria.', answer: 'Newcastle Disease and Gumboro (Infectious Bursal Disease) — plus Fowl Pox or Marek’s disease.'},
    ],
  },
  {
    id: 'ng-agric-t3-3',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'Third Term',
    order: 19,
    title: 'Goat, Sheep & Rabbit Rearing',
    summary:
      'Low-cost Nigerian small livestock: West African Dwarf goats, Yankasa/Balami sheep, rabbit hutches, feeding browse/forage, breeding cycles, deworming, and PPR disease prevention.',
    readMinutes: 14,
    notes: [],
    introduction:
      'While cattle require huge grazing land and big capital, goats, sheep, and rabbits thrive cheaply in small compounds, backyards, and school farms across Nigeria. They multiply quickly, eat local kitchen peels, grass, and tree leaves, and provide lean protein and reliable emergency cash for rural and urban families alike.',
    definitions: [
      {
        term: 'Small Ruminants',
        meaning:
          'Goats and sheep—four-chambered cud-chewing mammals smaller and easier to manage than cattle.',
      },
      {
        term: 'Browse',
        meaning:
          'Leaves, twigs, shrubs, and pods eaten by goats (browsers) from elevated bushes and trees—such as gliricidia, leucaena, and mango leaves.',
      },
      {
        term: 'Gestation Period',
        meaning:
          'The length of time a pregnant female animal carries her unborn young inside the womb from mating until birth.',
      },
      {
        term: 'Kindling',
        meaning:
          'The act of giving birth in rabbits (giving birth is called kidding in goats, lambing in sheep, and farrowing in pigs).',
      },
      {
        term: 'Hutch',
        meaning:
          'An elevated, well-ventilated, predator-proof wire-and-wood cage designed specifically for housing rabbits cleanly off damp ground.',
      },
      {
        term: 'PPR (Peste des Petits Ruminants)',
        meaning:
          'A deadly, contagious viral disease of goats and sheep (often called Kata/goat plague) causing high fever, eye/nose discharge, mouth sores, and severe diarrhoea.',
      },
    ],
    sections: [
      {
        heading: 'Comparing Goats, Sheep & Rabbits for Nigerian Farms',
        paragraphs: [
          'Understanding feeding habits and housing needs keeps small livestock thriving with minimal disease:',
        ],
        bullets: [
          'Goats (e.g., West African Dwarf in south, Red Sokoto/Maradi in north famous for world-class leather!): Agile browsers preferring elevated leaves, cassava peels, and clean dry slatted floors—they hate rain and damp mud!',
          'Sheep (e.g., Yankasa, Uda, Balami, WAD sheep): Calm grazers preferring ground grasses, hay, and crop residues; widely demanded for Eid/Sallah festivities.',
          'Rabbits (e.g., New Zealand White, Californian, Flemish Giant): Quiet, odour-free backyard animals raised in elevated wire hutches; multiply very fast (gestation only 30–31 days!) producing tender, low-cholesterol white meat.',
        ],
      },
      {
        heading: 'Routine Health Care & Management',
        paragraphs: [
          'Most deaths in goats, sheep, and rabbits are preventable through dry housing, clean feed, and timely deworming:',
        ],
        bullets: [
          'Vaccinate goats and sheep annually against PPR (Kata) using a qualified veterinarian.',
          'Deworm every 3 months (especially before and during rainy season) to clear roundworms and tapeworms.',
          'Always wilt freshly cut cassava peels or wet grass for a few hours before feeding—fresh wet greens cause dangerous bloating and cyanide toxicity!',
          'Keep rabbit hutches shaded, dry, and rat/snake-proof; give clean fresh water daily and hang greens above the wire floor so droppings never soil feed.',
        ],
      },
    ],
    typesList: [
      {name: 'West African Dwarf (WAD) Goat', description: 'Short hardy breed tolerant to trypanosomiasis (tsetse fly disease) in southern Nigeria.', example: 'Widely kept in South-East, South-West, South-South.'},
      {name: 'Red Sokoto (Maradi) Goat', description: 'Sleek reddish-brown northern breed prized globally for soft Morocco leather.', example: 'Sokoto, Kano, Katsina, Kebbi.'},
      {name: 'Yankasa / Uda / Balami Sheep', description: 'Tall northern breeds thriving in open savanna pastures; prized for meat and festive sales.', example: 'Northern & Middle Belt Nigeria.'},
      {name: 'New Zealand White Rabbit', description: 'Pure white fast-growing meat rabbit producing large litters (6–9 kits).', example: 'Commercial backyard rabbitries nationwide.'},
    ],
    characteristics: [
      'Goats browse upward on leaves and strongly resist damp muddy floors.',
      'Rabbits practice coprophagy (eating soft nutrient-rich morning caecotrophs) to absorb extra B-vitamins.',
      'Goats and sheep carry pregnancies for ~5 months (150 days); rabbits carry for only ~1 month (30–31 days)!',
    ],
    advantages: [
      'Low startup cost compared with cattle ranching or large battery-cage poultry.',
      'Turns kitchen scraps, cassava peels, maize bran, and roadside grass into meat and cash.',
      'Rabbits reproduce rapidly in tiny backyard spaces with zero disturbing noise.',
      'Goat and sheep sales spike sharply during festive seasons (Christmas, Eid/Sallah).',
    ],
    disadvantages: [
      'Free-roaming goats destroy neighbours’ cassava and vegetable farms, causing community disputes.',
      'Unvaccinated goats and sheep suffer devastating mortality from PPR (Kata) outbreaks.',
      'Rabbits overheat easily in poorly ventilated metal sheds and can be attacked by driver ants or snakes.',
    ],
    table: {
      title: 'Quick Breeding & Management Guide',
      headers: ['Animal', 'Term for Birth', 'Gestation Period', 'Feeding Style', 'Key Health Risk'],
      rows: [
        ['Goat', 'Kidding', '~150 days (5 months)', 'Browser (tree leaves, peels)', 'PPR (Kata), mange, worms'],
        ['Sheep', 'Lambing', '~150 days (5 months)', 'Grazer (short grasses, hay)', 'PPR, foot rot, internal worms'],
        ['Rabbit', 'Kindling', '30–31 days (~1 month)', 'Forage + pellets + hay', 'Ear mites, coccidiosis, heat stress'],
      ],
    },
    workedExamples: [
      {
        problem: 'A farmer wants to house 6 does (female rabbits) in a small urban compound with limited cash. Explain two critical features her rabbit hutch must have.',
        steps: [
          'Rabbits get wet sores and coccidiosis if walking on wet soiled floors → use raised wire-mesh flooring (~1 m off ground) so urine and droppings fall through cleanly.',
          'Rabbits suffer heat stroke in hot afternoon sun → place hutch under cool airy shade protected from direct rain, rats, and driver ants.',
        ],
        answer: 'Elevated wire-mesh floor (for dry hygiene & drainage) and shaded, well-ventilated, predator/ant-proof shelter.',
      },
    ],
    keyPoints: [
      'WAD goats resist trypanosomiasis (sleeping sickness) in the tsetse-fly forest belt; Red Sokoto goats yield famous leather.',
      'Wilt fresh cassava peels/wet green grass before feeding to prevent cyanide poisoning and deadly bloat.',
      'Birth terms: Goat = kidding, Sheep = lambing, Rabbit = kindling, Pig = farrowing, Cattle = calving.',
      'PPR vaccination saves goats and sheep from the #1 killer disease in West Africa.',
    ],
    topicSummary:
      'Goats, sheep, and rabbits offer affordable, fast-multiplying protein and income well suited to Nigerian households and school farms. Providing dry elevated housing, wilted clean forage, routine deworming, and annual PPR vaccination keeps small livestock healthy and profitable year-round.',
    practiceQuestions: [
      {question: 'State the exact gestation period and term for giving birth in: (a) Goat, (b) Sheep, (c) Rabbit.', answer: '(a) Goat: ~150 days, kidding; (b) Sheep: ~150 days, lambing; (c) Rabbit: 30–31 days, kindling.'},
      {question: 'Why must freshly cut green grass or raw cassava peels be wilted before feeding goats and rabbits?', answer: 'Wilting reduces excess moisture (preventing painful gas bloat) and lowers toxic hydrocyanic acid in cassava peels.'},
      {question: 'Name one northern Nigerian goat breed famous worldwide for leather production.', answer: 'Red Sokoto (Maradi) goat.'},
      {question: 'What does PPR stand for, and how do farmers protect goats and sheep against it?', answer: 'Peste des Petits Ruminants (goat plague); prevented by annual vaccination from a veterinarian and isolating new sick animals.'},
      {question: 'Give two advantages of rabbit rearing in an urban Nigerian compound.', answer: 'Quiet and odour-free in small raised hutches, very fast reproduction (30-day gestation), and produces healthy low-fat meat.'},
    ],
  },
  {
    id: 'ng-agric-t3-4',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'Third Term',
    order: 20,
    title: 'Fish Farming (Aquaculture)',
    summary:
      'Types of fish ponds (earthen, concrete, tarpaulin), common Nigerian species (Clarias catfish, tilapia), water quality (pH, oxygen, ammonia), liming/fertilizing, feeding, and harvesting.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Fish is one of Nigeria’s cheapest and healthiest sources of protein, rich in omega-3 fats, calcium, and vitamins. Because natural rivers and oceans can no longer supply enough fish for our growing population, fish farming (aquaculture)—especially raising African catfish (Clarias gariepinus) and tilapia—has boomed in compounds, farms, and cities across every Nigerian state.',
    definitions: [
      {
        term: 'Aquaculture',
        meaning:
          'The controlled farming and harvesting of aquatic organisms—mainly fish (catfish, tilapia), shrimp, and snails—in man-made ponds, tanks, or cages.',
      },
      {
        term: 'Fingerling',
        meaning:
          'A young juvenile fish roughly the size of a human finger (usually 5–10 cm long), purchased from a hatchery to stock a grow-out pond.',
      },
      {
        term: 'Liming (Pond)',
        meaning:
          'Applying agricultural lime (calcium carbonate) to a drained pond bottom to kill parasites, neutralize acidic soil/water, and release nutrients for plankton.',
      },
      {
        term: 'Plankton',
        meaning:
          'Microscopic floating plants (phytoplankton — turns water healthy light green) and tiny animals (zooplankton) serving as natural food for young fish.',
      },
      {
        term: 'Dissolved Oxygen (DO)',
        meaning:
          'Oxygen gas mixed inside pond water that fish absorb through gills to survive; drops dangerously low during overfeeding, rotting algae, or hot cloudy nights.',
      },
      {
        term: 'Sorting (Grading)',
        meaning:
          'Separating fast-growing large catfish ("shooters") from smaller slower fish inside a pond to stop bigger catfish from eating smaller ones (cannibalism).',
      },
    ],
    sections: [
      {
        heading: 'Common Pond Types & Best Nigerian Fish Species',
        paragraphs: [
          'Choose pond construction based on land type, water source, and budget:',
        ],
        bullets: [
          'Earthen Pond: Dug directly in clay-rich soil (retains water!). Cheapest for large farms; grows rich natural plankton food, though harder to drain completely if soil leaks.',
          'Concrete Tank / Pond: Built with sandcrete blocks and waterproof plaster. Durable, easy to sort/drain/harvest, fits urban plots—costs more upfront.',
          'Collapsible Tarpaulin / Plastic Tank: Very popular affordable starter setup for home compounds and youths; portable and quick to install.',
          'African Catfish (Clarias gariepinus): #1 Nigerian farm fish! Hardy, tolerates low oxygen (has accessory air-breathing organ!), grows fast to 1–1.5 kg in 4–6 months, sells easily fresh or smoked.',
          'Tilapia (Oreochromis niloticus): Tastes sweet and feeds cheaply on plankton/greens, but breeds very rapidly causing overcrowding unless kept mono-sex (all males) or paired with a predator.',
        ],
      },
      {
        heading: 'Water Quality, Feeding & Pond Management',
        paragraphs: [
          'In aquaculture, farmers do not just manage fish—they manage WATER! Healthy water keeps fish growing fast without disease:',
        ],
        bullets: [
          'Ideal pH: 6.5 to 8.5 (neutral to slightly alkaline); ideal temperature: 25–30°C.',
          'Change water regularly in concrete/tarpaulin tanks before uneaten feed and ammonia build up into foul-smelling dark green scum.',
          'Do NOT overfeed! Uneaten pellets rot on the bottom, use up oxygen, and poison fish with ammonia. Feed floating pellets in small portions twice daily.',
          'Sort catfish at weeks 4–6 and 10–12 to stop big aggressive "shooters" from swallowing smaller fingerlings.',
          'Cover outdoor tanks with light netting to block kingfishers, monitor lizards, snakes, and falling leaves.',
        ],
      },
    ],
    typesList: [
      {name: 'Earthen Pond', description: 'Natural clay-lined excavated basin with inlet and outlet monks.', example: 'Large rural farms in Ogun, Delta, Oyo.'},
      {name: 'Concrete Tank', description: 'Permanent plastered block pond with floor drain slope.', example: 'Commercial urban catfish farms.'},
      {name: 'Tarpaulin / Plastic Vat', description: 'Above-ground frame holding thick waterproof liner.', example: 'Starter youth/compound aquaculture.'},
      {name: 'Cage / Pen Culture', description: 'Floating netted boxes anchored inside clean lakes or rivers.', example: 'Lagos lagoon and lake fisheries.'},
    ],
    characteristics: [
      'Catfish possess an accessory arborescent breathing organ allowing survival in muddy low-oxygen water.',
      'Floating pellets help farmers watch appetite directly and stop overfeeding waste.',
      'Fish are cold-blooded—metabolism slows sharply during chilly harmattan mornings.',
    ],
    advantages: [
      'Rapid turnover—catfish reach 1 kg table size in 4–6 months with strong year-round market demand.',
      'Can be raised on tiny backyard urban plots using tarpaulin or concrete tanks.',
      'Nutrient-rich drained pond water ("fish tea") is an outstanding free liquid fertilizer for vegetables!',
    ],
    disadvantages: [
      'Expensive commercial floating fish feed takes ~65–75% of running cost.',
      'Poor water management or sudden oxygen crash can kill an entire pond overnight.',
      'Catfish cannibalism slashes survival if grading/sorting is skipped.',
    ],
    table: {
      title: 'African Catfish vs Tilapia for Nigerian Farming',
      headers: ['Feature', 'Catfish (Clarias)', 'Tilapia (Oreochromis)'],
      rows: [
        ['Oxygen Tolerance', 'Very high (air-breathing organ)', 'Sensitive (needs well-aerated water)'],
        ['Main Diet', 'Omnivorous/protein pellets', 'Plankton, algae, cheaper herbivore feed'],
        ['Stocking Density', 'High (loves crowding fairly well)', 'Lower (overbreeds rapidly if mixed sex)'],
        ['Market Size & Time', '1–1.5 kg in 4–6 months', '300–500 g in 5–7 months'],
        ['Common Issue', 'Cannibalism (needs sorting)', 'Stunting from uncontrolled breeding'],
      ],
    },
    workedExamples: [
      {
        problem: 'At 5:30 AM, a catfish farmer sees all his fish gasping right at the pond surface with dark smelly water. Diagnose the cause and state two urgent actions.',
        steps: [
          'Fish gasping at surface just before dawn = critically low Dissolved Oxygen (DO), often caused by overfeeding, rotting algae, or ammonia buildup.',
          'Immediate action 1: Stop feeding immediately for the day.',
          'Immediate action 2: Flush out dirty bottom water and splash/pump fresh clean oxygenated water into the pond.',
        ],
        answer: 'Low dissolved oxygen / foul water. Stop feeding immediately, drain part of the dirty water, and pump/splash fresh well-oxygenated water in.',
      },
    ],
    keyPoints: [
      'Ideal fish pond water pH is 6.5–8.5; apply agricultural lime to correct acidic pond bottoms.',
      'Sort catfish regularly so larger fast-growers ("shooters") do not eat smaller fingerlings.',
      'Use floating pellets so you can see exactly when fish stop eating—never leave uneaten pellets rotting.',
      'Drained nutrient-rich fish pond water boosts leafy vegetable beds for free!',
    ],
    topicSummary:
      'Aquaculture—led in Nigeria by hardy African catfish and fast-breeding tilapia—converts small ponds, concrete tanks, or tarpaulin vats into profitable protein farms. Monitoring water pH and oxygen, feeding floating pellets sparingly, sorting catfish on schedule, and blocking predators guarantee healthy rapid harvests.',
    practiceQuestions: [
      {question: 'Why is African catfish (Clarias) easier for beginners to raise than tilapia?', answer: 'Catfish tolerate low-oxygen crowded water thanks to an air-breathing organ, do not overbreed uncontrollably in grow-out tanks, and reach higher market weight quickly.'},
      {question: 'State two reasons for liming a newly built earthen pond before filling it with water.', answer: 'Neutralizes acidic pond bottom soil (raises pH to safe 6.5–8.5) and kills hidden parasites, bacteria, and snail eggs.'},
      {question: 'What is sorting (grading) in catfish farming, and why is it compulsory?', answer: 'Separating large fast-growing fish from smaller ones to prevent cannibalism and ensure even market sizes.'},
      {question: 'Give two signs of dangerous low oxygen inside a fish pond.', answer: 'Fish piping/gasping repeatedly for air at the water surface (especially early morning) and refusing to eat pellets.'},
      {question: 'Explain why pond drainage water is valuable on a mixed farm.', answer: 'It is rich in fish droppings and dissolved nitrogen/phosphorus—an excellent free liquid fertilizer for vegetables and maize.'},
    ],
  },
];
