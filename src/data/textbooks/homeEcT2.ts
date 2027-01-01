import type {ExtraSubjectTopic} from '../../types';

export const HOME_EC_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-home-ec-t2-s1',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'Second Term',
    order: 9,
    title: 'Food Groups & Kitchen Hygiene',
    summary: 'Connecting Nigeria’s 6 essential food nutrients to spotless clean cooking habits, handwashing, cross-contamination barriers, and safe kitchens.',
    readMinutes: 10,
    introduction:
      'Every delicious Nigerian pot of *Jollof*, *Egusi*, or *Moi-Moi* fuels growing brains and strong muscles—**only if cooked cleanly**! Blending smart food-group choices with spotless kitchen hygiene prevents stomach upsets completely.',
    definitions: [
      { term: 'Six Essential Nutrients', meaning: '**Carbohydrates** (energy), **Proteins** (growth/repair), **Fats & Oils** (energy/warmth), **Vitamins** (protection), **Minerals** (bones/blood), and **Water**!' },
      { term: 'Balanced Diet', meaning: 'Meal containing ALL required nutrients in right healthy proportions for age and activity.' },
      { term: 'Kitchen Hygiene', meaning: 'Keeping cooks, utensils, chopping boards, water, and cooking surfaces spotless and germ-free.' },
      { term: 'Cross-Contamination', meaning: 'Raw meat/fish blood dripping onto ready-to-eat fruits, salads, or cooked rice—spreads dangerous bacteria!' },
      { term: 'Perishable Foods', meaning: 'Foods spoiling fast at warm room heat (fresh meat, fish, milk, cooked stews)—refrigerate or eat promptly!' },
      { term: 'Clean-As-You-Go', meaning: 'Washing knives/spills straight away while cooking instead of piling dirty chaos at the end.' },
    ],
    formulas: [
      { label: 'Healthy Nigerian Plate Rule', expression: '½ Plate Veggies/Fruits  +  ¼ Plate Whole Carbs  +  ¼ Plate Protein  +  Clean Water!', notes: 'Colorful plates (*spinach, carrots, beans, tomatoes, plantain*) automatically pack rich vitamins!' },
    ],
    notes: [
      'Use **SEPARATE chopping boards** (or scrub furiously with hot soapy water immediately!) between **raw meat/poultry** and **ready-to-eat tomatoes/salads**!',
    ],
    sections: [
      {
        heading: 'Three Main Functional Food Groups',
        paragraphs: [
          '1) **Energy-Giving** (*yam, rice, cassava, maize, palm oil*). 2) **Body-Building** (*beans, eggs, fish, meat, groundnuts, soya, milk*). 3) **Protective** (*ugwu, ewedu, oranges, pawpaw, tomatoes, mangoes*).',
        ],
      },
      {
        heading: 'Personal Habits of a Clean Cook',
        paragraphs: [
          'Tie hair back inside a net/scarf, wear a clean apron, trim nails short, wash hands **20 seconds with soap**, never lick tasting spoons and stick them straight back into the pot, and cover simmering pots!',
        ],
      },
    ],
    typesList: [
      { name: 'Energy-Giving Foods', description: 'Carbohydrates + healthy fats/oils.' },
      { name: 'Body-Building Foods', description: 'Proteins essential for rapid teen growth.' },
      { name: 'Protective Foods', description: 'Vitamins & minerals guarding immune defence.' },
    ],
    characteristics: [
      'Drink 6–8 glasses of clean safe water daily—every cell needs water!',
      'Keep kitchen bins tightly covered and empty before bedtime.',
    ],
    advantages: [
      'Balanced clean meals sharpen classroom focus, boost sports speed, and stop food poisoning.',
    ],
    disadvantages: [
      'Re-using unwashed meat boards spreads Salmonella/E. coli straight onto fresh salads.',
    ],
    table: {
      title: 'Three Core Food Groups (Nigerian Examples)',
      headers: ['Group', 'Main Nutrient', 'Nigerian Foods', 'Main Body Job'],
      rows: [
        ['Energy-Giving', 'Carbs & Fats', 'Yam, rice, garri, plantain, groundnut oil', 'Fuel for walking, play, brains'],
        ['Body-Building', 'Proteins', 'Beans, eggs, fish, chicken, soya, milk', 'Muscle, bone & organ growth'],
        ['Protective', 'Vitamins & Minerals', 'Ugwu, okra, orange, pawpaw, carrot', 'Fights sickness & keeps eyes sharp'],
      ],
    },
    diagram: {
      title: 'Safe Kitchen Separation',
      ascii:
        '   [Raw Meat/Fish] ══X══► SEPARATE Board/Knife ══X══► [Fresh Salad/Fruit]',
      description: 'Physical separation blocks dangerous bacteria moving onto uncooked ready-to-eat dishes.',
    },
    workedExamples: [
      {
        problem: 'Evaluate this typical lunch for balance: **Plain white rice + fried yam + sweet soda**. What is missing, and how can you upgrade it cheaply into a balanced meal?',
        steps: [
          'Meal is overloaded with **carbohydrates/sugar**—missing **protein** and **protective veggies/fruit**!',
          'Upgrade cheaply: replace soda with clean water, add **stewed beans / boiled egg / fish** (protein) + **steamed ugwu or sliced tomato/orange** (vitamins/minerals)!',
        ],
        answer: 'Add beans/fish/egg + leafy veggies/orange + clean water.',
      },
    ],
    keyPoints: [
      'Six essential nutrients: carbs, proteins, fats, vitamins, minerals, and water.',
      'Separate raw meat boards from fresh fruits/salads to stop cross-contamination.',
      'Tie hair back, scrub nails, and clean as you go inside kitchens.',
    ],
    topicSummary: 'Balanced Nigerian food groups paired with spotless cross-contamination-free kitchens protect growing bodies daily.',
    practiceQuestions: [
      { question: 'Which food group provides the primary **body-building** protein needed for growing Nigerian teenagers?', options: ['Refined sugar & soda', 'Beans, fish, eggs, and soya', 'Pure cooking oil', 'Table salt'], answer: 'Beans, fish, eggs, and soya', explanation: 'Repairs tissues and builds muscle.' },
      { question: 'Why should raw chicken NEVER be sliced on the same unwashed chopping board used next for fresh watermelon?', options: ['Ruins fruit colour', 'Dangerous raw-meat bacteria cross-contaminate ready-to-eat fruit', 'Blunts knife', 'Makes melon salty'], answer: 'Dangerous raw-meat bacteria cross-contaminate ready-to-eat fruit', explanation: 'Classic cause of food poisoning.' },
      { question: 'Which local Nigerian foods are rich **protective** sources of vitamins and minerals?', options: ['Ugwu, ewedu, oranges, and pawpaw', 'Candy bars', 'White sugar only', 'Instant soda'], answer: 'Ugwu, ewedu, oranges, and pawpaw', explanation: 'Boost immunity, eyesight, and healthy blood.' },
      { question: 'What kitchen rule stops you licking a tasting spoon and dipping germs straight back into family soup?', options: ['Blow on it', 'Use a clean separate tasting spoon each time', 'Wave it in air', 'Wipe on apron'], answer: 'Use a clean separate tasting spoon each time', explanation: 'Keeps shared food hygienic.' },
      { question: 'A meal made solely of plain garri, white rice, and soft drink lacks which TWO key food groups?', options: ['Water & sugar', 'Body-building proteins and protective vitamins/minerals', 'Salt & oil', 'Calories'], answer: 'Body-building proteins and protective vitamins/minerals', explanation: 'Unbalanced heavy carbohydrate plate.' },
      { question: 'Which essential nutrient regulates body temperature, transports blood nutrients, and needs 6–8 glasses daily?', options: ['Fat', 'Water', 'Sugar', 'Iron'], answer: 'Water', explanation: 'Vital for every single body organ.' },
    ],
  },
  {
    id: 'ng-home-ec-t2-s2',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'Second Term',
    order: 10,
    title: 'Food Groups & Balanced Meals',
    summary: 'Deepening meal planning for children, active teens, pregnant mums, elderly, and sick recovery—plus deficiency diseases (kwashiorkor, scurvy, anaemia, rickets).',
    readMinutes: 10,
    introduction:
      'Eating "until your belly feels heavy" isn’t the same as **being well nourished**! Missing even one tiny vitamin or mineral causes preventable sickness like **anaemia, scurvy, or kwashiorkor**—smart meal planning keeps every family member thriving!',
    definitions: [
      { term: 'Malnutrition', meaning: 'Ill health caused by **too little, unbalanced, OR too much** wrong food (covers both hunger AND junk-food obesity!).' },
      { term: 'Kwashiorkor', meaning: 'Severe **protein deficiency** disease in young children (swollen belly, reddish thin hair, slow growth).' },
      { term: 'Anaemia', meaning: '**Iron deficiency** lowering red blood cells → extreme tiredness, pale eyelids, dizziness (eat leafy greens, liver, beans!).' },
      { term: 'Rickets', meaning: '**Vitamin D / Calcium deficiency** weakening growing leg bones so they bow softly.' },
      { term: 'Scurvy', meaning: '**Vitamin C deficiency** causing bleeding gums and slow healing (prevented by oranges, guavas, tomatoes!).' },
      { term: 'Goitre', meaning: '**Iodine deficiency** swelling the neck thyroid gland (prevented cleanly with **iodized salt**!).' },
    ],
    formulas: [
      { label: 'Classic Vitamin–Deficiency Quick Key', expression: 'Vit A = Eyes  |  Vit C = Gums  |  Vit D/Ca = Bones  |  Iron = Blood  |  Iodine = Thyroid', notes: 'Nigeria adds safe **iodine** to table salt and **Vit A** to flour/oils to eliminate deficiencies!' },
    ],
    notes: [
      'Pregnant mothers and teenage girls especially need **iron-rich foods** (*ugwu, liver, beans, eggs*) paired with **Vitamin C** (*orange/lemon*) which helps iron absorb faster!',
    ],
    sections: [
      {
        heading: 'Tailoring Meals to Life Stages',
        paragraphs: [
          '**Growing Teens**: extra protein + calcium + energy. **Elderly**: soft fibre-rich easy-chew meals, less salt & heavy oil. **Manual Labourers**: high energy carbs + plenty water. **Sick/Recovering**: light soups, fruits, fluids!',
        ],
      },
      {
        heading: 'Smart Affordable Nigerian Protein Mix',
        paragraphs: [
          'Beans + maize, *akara* + *pap*, *moi-moi*, groundnuts, soya milk, and dried *crayfish* deliver powerhouse protein at a fraction of steak prices!',
        ],
      },
    ],
    typesList: [
      { name: 'Macronutrients', description: 'Carbs, proteins, and fats (needed in grams daily).' },
      { name: 'Micronutrients', description: 'Vitamins & minerals (tiny amounts, giant health impact!).' },
      { name: 'Dietary Fibre (Roughage)', description: 'Prevents constipation (*beans, okra, fruits, whole wheat*).' },
    ],
    characteristics: [
      'Plan colourful varied weekly menus rather than repeating identical starch meals daily.',
      'Limit deep-fried oily snacks, excess sugar, and salty seasoning cubes.',
    ],
    advantages: [
      'Balanced eating slashes preventable hospital bills and fuels sharper exam memory.',
    ],
    disadvantages: [
      'Heavy junk-food diets fuel obesity, tooth decay, and future diabetes/hypertension.',
    ],
    table: {
      title: 'Key Deficiency Diseases Cheat-Sheet',
      headers: ['Missing Nutrient', 'Disease Caused', 'Local Nigerian Fix'],
      rows: [
        ['Protein', 'Kwashiorkor', 'Beans, egg, fish, soya, milk'],
        ['Iron', 'Anaemia (weak pale blood)', 'Ugwu, liver, beans, crayfish'],
        ['Vitamin C', 'Scurvy (bleeding gums)', 'Oranges, guava, pawpaw, pepper'],
        ['Vitamin D / Calcium', 'Rickets (soft bowed bones)', 'Sunlight, milk, fish bones, okra'],
        ['Iodine', 'Goitre (swollen neck)', 'Iodized cooking salt, sea fish'],
      ],
    },
    diagram: {
      title: 'Matching Meals to Life Stage',
      ascii:
        '   Infants/Teens ─► HIGH Protein & Calcium (Growth!)\n' +
        '   Elderly       ─► Soft Fibre, Low Salt/Oil (Easy digestion!)\n' +
        '   Labourers     ─► High Energy + Water (Work fuel!)',
      description: 'Right meals adapt to exact age, activity level, and health needs.',
    },
    workedExamples: [
      {
        problem: 'A mother brings a toddler who eats only plain watered-down *pap* every meal and shows thin reddish hair and a swollen belly. Identify the deficiency and 2 affordable Nigerian fixes.',
        steps: [
          'Deficiency: **Kwashiorkor** (severe lack of body-building protein).',
          'Fixes: fortify pap with **groundnut paste / soya powder / crayfish / milk** AND introduce soft mashed beans, egg yolk, and fish!',
        ],
        answer: 'Kwashiorkor (protein deficiency) — fortify pap with soya, groundnuts, egg, or fish.',
      },
    ],
    keyPoints: [
      'Know classic deficiencies: Kwashiorkor (protein), Anaemia (iron), Scurvy (Vit C), Rickets (Vit D/Ca), Goitre (iodine).',
      'Malnutrition includes BOTH under-eating AND junk-food excess.',
      'Affordable local beans, soya, crayfish, and leafy greens build balanced Nigerian meals.',
    ],
    topicSummary: 'Tailoring balanced macro- and micronutrients to each life stage eliminates classic deficiency diseases affordably.',
    practiceQuestions: [
      { question: 'Which deficiency disease causes a swollen belly and reddish brittle hair in young children eating low-protein starch diets?', options: ['Scurvy', 'Kwashiorkor', 'Goitre', 'Malaria'], answer: 'Kwashiorkor', explanation: 'Caused by severe protein shortage.' },
      { question: 'Bleeding gums and slow-healing cuts point strongly to a shortage of which vitamin?', options: ['Vitamin A', 'Vitamin C (Scurvy)', 'Vitamin D', 'Iron'], answer: 'Vitamin C (Scurvy)', explanation: 'Easily fixed with fresh oranges, guava, and pawpaw.' },
      { question: 'Which tiny mineral added to everyday table salt prevents swollen-neck **goitre**?', options: ['Calcium', 'Iodine', 'Sugar', 'Lead'], answer: 'Iodine', explanation: 'Supports healthy thyroid gland function.' },
      { question: 'Teenage girls and expectant mothers especially need IRON-rich foods (*ugwu*, liver, beans) to prevent:', options: ['Rickets', 'Anaemia', 'Goitre', 'Colds'], answer: 'Anaemia', explanation: 'Builds healthy oxygen-carrying red blood cells.' },
      { question: 'Soft bowed leg bones (**rickets**) in growing children result from lacking:', options: ['Sugar & salt', 'Vitamin D and Calcium', 'Oil & spice', 'Starch'], answer: 'Vitamin D and Calcium', explanation: 'Morning sunshine + milk/fish strengthen bones.' },
      { question: 'Which food addition upgrades plain starch *pap* cheaply into a protein-rich meal?', options: ['Extra white sugar only', 'Soybean powder, groundnut paste, or milk', 'Plain cold water', 'Table salt'], answer: 'Soybean powder, groundnut paste, or milk', explanation: 'Boosts essential growth protein affordably.' },
    ],
  },
  {
    id: 'ng-home-ec-t2-s3',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'Second Term',
    order: 11,
    title: 'Basic Cooking Methods',
    summary: 'Moist-heat (boiling, steaming, stewing) vs dry-heat (roasting, baking, grilling, frying) cooking, nutrient retention, and safe stove handling.',
    readMinutes: 10,
    introduction:
      'Cooking transforms tough raw beans, yams, and meats into safe, fragrant, easy-to-digest feasts—yet **over-boiling vegetables** pours precious vitamins straight down the sink! Matching the **right heat method** saves both flavour AND nutrition.',
    definitions: [
      { term: 'Boiling', meaning: 'Cooking food submerged inside bubbling water (~100°C): yams, rice, pasta, eggs.' },
      { term: 'Steaming', meaning: 'Cooking gently using hot rising water vapour (e.g., wrapped ***Moi-Moi***!)—preserves maximum **Vitamins & colour**!' },
      { term: 'Stewing / Simmering', meaning: 'Slow gentle cooking just below boiling in rich gravy/tomato liquid—tenderizes tough meats beautifully.' },
      { term: 'Roasting & Grilling', meaning: 'Dry radiant heat browning *boli* (plantain), *suya*, yam, or corn cleanly with smoky aroma.' },
      { term: 'Baking', meaning: 'Dry enclosed oven heat turning batter/dough into puffy bread, meat pies, chin-chin, and cakes.' },
      { term: 'Frying (Shallow vs Deep)', meaning: 'Cooking swiftly inside hot oil (*dodo, akara, puff-puff*)—tasty yet adds extra calories if over-used!' },
    ],
    formulas: [
      { label: 'Core Vegetable Vitamin Rule', expression: 'Quick Steam / Light Stir-Fry (Least Loss!)   >>   Heavy Long Boiling + Draining Water!', notes: 'If you boil greens, **save the nutrient-rich pot water** inside soups instead of pouring it away!' },
    ],
    notes: [
      'Turn **saucepan handles INWARD** away from walkways so children never bump pots spilling scalding soup—and keep a metal lid handy to smother **hot oil flare-ups** (NEVER splash water onto burning oil!).',
    ],
    sections: [
      {
        heading: 'Why We Cook Food',
        paragraphs: [
          '1) Kills harmful bacteria/parasites safely. 2) Softens tough fibres for easier digestion. 3) Boosts appetizing flavour, colour, and aroma. 4) Gives variety across Nigerian dishes!',
        ],
      },
      {
        heading: 'Moist vs Dry Heat Selection',
        paragraphs: [
          'Tough beef cuts love slow **stewing**; delicate leafy greens shine with fast **steaming**; starchy plantains burst sweet under **grilling (*boli*)**; crisp snacks use controlled **baking** or occasional light **frying**.',
        ],
      },
    ],
    typesList: [
      { name: 'Moist-Heat Methods', description: 'Boiling, steaming, poaching, stewing, braising.' },
      { name: 'Dry-Heat Methods', description: 'Baking, roasting, grilling, broiling.' },
      { name: 'Oil-Heat Methods', description: 'Shallow frying, deep frying, stir-frying.' },
    ],
    characteristics: [
      'Always keep lids tightly seated to trap heat and save expensive cooking gas/firewood!',
      'Lower flame to gentle simmer once pots boil—wild rolling boils waste gas fast.',
    ],
    advantages: [
      'Steaming preserves delicate water-soluble Vitamin C and crisp vibrant green colour.',
    ],
    disadvantages: [
      'Excessive deep-frying adds unhealthy trans-fats and soggy oily excess calories.',
    ],
    table: {
      title: 'Common Nigerian Cooking Methods Compared',
      headers: ['Method', 'Heat Medium', 'Nigerian Dish', 'Nutrition Note'],
      rows: [
        ['Steaming', 'Hot steam vapour', 'Moi-moi, veggies', 'Best vitamin retention!'],
        ['Boiling', 'Water (100°C)', 'Yam, rice, eggs', 'Keep broth so vitamins stay'],
        ['Stewing', 'Low simmering sauce', 'Beef/chicken stew', 'Tender & rich flavour'],
        ['Grilling / Roasting', 'Dry radiant fire', 'Boli, Suya, roasted corn', 'Low oil, smoky taste'],
        ['Deep Frying', 'Hot oil', 'Akara, dodo, puff-puff', 'High fat—enjoy moderately'],
      ],
    },
    diagram: {
      title: 'Safe Kitchen Pot Handle Position',
      ascii:
        '   ┌────────────────────┐  Stove Top\n' +
        '   │    ( Pot )═══      │  ← Handle turned SAFE INWARD!\n' +
        '   └────────────────────┘    (Not poking over aisle edge!)',
      description: 'Turning pot handles inward prevents devastating accidental scald burns.',
    },
    workedExamples: [
      {
        problem: 'A frying pan full of vegetable oil suddenly catches fire on the gas stove! Give the exact SAFE 3-step response and explain what you must NEVER pour on it.',
        steps: [
          '1. Turn OFF the gas burner knob immediately if safely reachable.',
          '2. Slide a snug **metal lid** or heavy damp fire-blanket straight over the pan to smother oxygen!',
          '3. Leave covered until completely cool — **NEVER pour water** (water explodes burning oil violently into a giant fireball!).',
        ],
        answer: 'Off gas + smother with lid/blanket. NEVER throw water onto oil fires!',
      },
    ],
    keyPoints: [
      'Steaming saves maximum Vitamin C and vibrant colour compared to long boiling.',
      'Turn pot handles safely inward and smother pan oil fires with a lid—never water.',
      'Lower flame once boiling and cover pots to conserve cooking gas.',
    ],
    topicSummary: 'Matching moist, dry, and moderate oil methods saves flavour, cooking fuel, nutrients, and kitchen safety.',
    practiceQuestions: [
      { question: 'Which moist-heat cooking method preserves the MOST water-soluble vitamins and bright green colour in vegetables?', options: ['Long deep-frying', 'Over-boiling and pouring water away', 'Gentle steaming', 'Charring on fire'], answer: 'Gentle steaming', explanation: 'Food never sits soaking vitamins away into drained water.' },
      { question: 'Which iconic Nigerian bean dish is traditionally cooked cleanly by **STEAMING**?', options: ['Akara', 'Moi-moi', 'Puff-puff', 'Suya'], answer: 'Moi-moi', explanation: 'Steamed gently inside wraps or tins.' },
      { question: 'What MUST you NEVER pour onto a flaming pan of hot cooking oil?', options: ['Put a metal lid over it', 'Turn off gas safely', 'Splash cold water onto the flames', 'Smother with fire blanket'], answer: 'Splash cold water onto the flames', explanation: 'Water flashes to steam exploding burning oil across the kitchen!' },
      { question: 'Which direction should saucepan handles ALWAYS point on a busy home stove?', options: ['Straight outward toward walkway', 'Turned safely inward/sideways clear of bumping hands', 'Hanging over floor', 'Toward gas cylinder'], answer: 'Turned safely inward/sideways clear of bumping hands', explanation: 'Prevents horrific scalding spills.' },
      { question: 'Cooking sweet plantain (*boli*) or spiced meat (*suya*) over glowing dry radiant heat is called:', options: ['Stewing', 'Roasting / grilling', 'Boiling', 'Poaching'], answer: 'Roasting / grilling', explanation: 'Adds smoky taste with little extra oil.' },
      { question: 'Simple habit conserving expensive cooking gas once a pot of rice reaches full boil:', options: ['Remove lid completely', 'Turn flame higher', 'Lower heat gently and keep lid snug', 'Open window fan directly at flame'], answer: 'Lower heat gently and keep lid snug', explanation: 'Water stays at 100°C smoothly using way less fuel.' },
    ],
  },
  {
    id: 'ng-home-ec-t2-s4',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'Second Term',
    order: 12,
    title: 'Kitchen Hygiene & Food Safety',
    summary: 'Temperature Danger Zone (5–60°C), preventing food poisoning, reheating leftovers safely, dishwashing sequence, and checking spoilage clues.',
    readMinutes: 10,
    introduction:
      'Invisible bacteria multiply from **1 to millions in just a few warm hours** on uncovered Nigerian stews! Mastering the **Temperature Danger Zone**, crisp dishwashing order, and nose/sight spoilage checks keeps every family dinner safe.',
    definitions: [
      { term: 'Food Poisoning', meaning: 'Sudden stomach pain, vomiting, and diarrhoea caused by eating food tainted by germs, toxins, or chemicals.' },
      { term: 'Temperature Danger Zone', meaning: 'Warm range **5°C to 60°C** where harmful food bacteria double blazingly fast!' },
      { term: 'Four Golden Food Rules', meaning: '**Clean** hands/surfaces, **Separate** raw & cooked, **Cook** thoroughly, **Chill/Cover** promptly!' },
      { term: 'Spoilage Signs', meaning: 'Sour smell, slimy film, fuzzy mould, fizzing bubbles, **bulging rusty tins**, or unnatural colour change.' },
      { term: 'Thorough Reheating', meaning: 'Bring stored cooked soups/stews back to a **full steaming rolling boil** throughout before serving!' },
      { term: 'Dishwashing Order', meaning: '**Glassware → Cutlery → Plates → Greasy Pots/Pans** (cleanest first, greasiest last!).' },
    ],
    formulas: [
      { label: 'Safe Food Temperature Rule', expression: 'Keep Cold < 5°C (Fridge)   |   Avoid 5°C–60°C!   |   Keep Hot > 60°C (Piping Hot!)', notes: 'Never leave cooked rice or soup sitting warm on a table overnight—spoilage happens fast in Nigeria’s heat!' },
    ],
    notes: [
      'A **bulging, swollen, or leaking canned tin** can hide deadly **botulism poison**—throw it out IMMEDIATELY without even tasting it!',
    ],
    sections: [
      {
        heading: 'Cleanest-to-Greasiest Dishwashing',
        paragraphs: [
          'Scrape food scraps straight into a covered bin first! Wash sparkling **glasses/cups** first → **spoons/forks** → **lightly soiled plates** → **oily greasy pots** last, rinse cleanly in fresh water, and drip-dry upright on a rack!',
        ],
      },
      {
        heading: 'Handling Power Cuts & Fridge Safety',
        paragraphs: [
          'During long NEPA outages, keep fridge doors **shut tight** so cold air stays trapped inside. Check meats/stews carefully—*"When in doubt, throw it out!"* beats a painful hospital night.',
        ],
      },
    ],
    typesList: [
      { name: 'Physical Contamination', description: 'Hairs, glass chips, stones, nail bits inside food.' },
      { name: 'Chemical Contamination', description: 'Soap residue, bleach sprays, rat poison near pots.' },
      { name: 'Biological Contamination', description: 'Bacteria, moulds, worms, houseflies, cockroaches.' },
    ],
    characteristics: [
      'Use clean dry tea-towels or better yet **air-dry** dishes on clean wire racks.',
      'Reheat leftovers thoroughly **once**—repeated cooling/reheating invites bacterial toxins.',
    ],
    advantages: [
      'Simple temperature and washing discipline virtually eliminates home food-poisoning nights.',
    ],
    disadvantages: [
      'Merely "tasting" slightly sour stew never destroys hidden heat-stable toxins.',
    ],
    table: {
      title: 'Dishwashing Order (Cleanest → Greasiest)',
      headers: ['Order', 'Items', 'Reason'],
      rows: [
        ['1st', 'Drinking glasses & cups', 'Need spotless grease-free sparkle'],
        ['2nd', 'Cutlery (spoons, forks)', 'Goes directly inside mouth'],
        ['3rd', 'Plates & bowls', 'Moderate sauce residue'],
        ['4th', 'Greasy pots & frying pans', 'Heavy oil/soot goes last'],
      ],
    },
    diagram: {
      title: 'Temperature Danger Zone Thermometer',
      ascii:
        '   > 60°C  [ SAFE HOT ]  ← Kills germs / Piping boil!\n' +
        '   5–60°C  [ DANGER!! ]  ← Bacteria multiply blazing fast!\n' +
        '   < 5°C   [ SAFE COLD]  ← Fridge slows growth!',
      description: 'Move cooked food briskly through the warm 5–60°C danger band.',
    },
    workedExamples: [
      {
        problem: 'While opening your pantry, you spot a **bulging swollen tin of baked beans** that still has 3 months before expiry. Should you cook and eat it anyway?',
        steps: [
          'NO! A bulging tin means dangerous internal **gas-producing bacteria** (possibly deadly botulism!) grew inside despite the printed date.',
          'Discard safely wrapped out of reach of pets/children immediately—never even taste it!',
        ],
        answer: 'Discard immediately—never eat or taste swollen/bulging tins.',
      },
    ],
    keyPoints: [
      'Avoid the bacterial Danger Zone (**5°C to 60°C**) by keeping food cold or piping hot.',
      'Wash dishes cleanest-to-greasiest: glasses → cutlery → plates → oily pots.',
      'Discard swollen/bulging tins and follow "When in doubt, throw it out!"',
    ],
    topicSummary: 'Four Golden Food Rules, strict temperature control, and clean-to-greasy dishwashing prevent food poisoning reliably.',
    practiceQuestions: [
      { question: 'Which warm temperature range is called the **Danger Zone** where food bacteria multiply rapidly?', options: ['−20°C to 0°C', '5°C to 60°C', '80°C to 100°C', '150°C to 200°C'], answer: '5°C to 60°C', explanation: 'Room temperature in Nigeria sits right inside this danger zone!' },
      { question: 'What is the proper hygienic **dishwashing sequence** from first to last?', options: ['Greasy pots → glasses → plates', 'Glasses → cutlery → plates → greasy pots/pans', 'Plates → oily pans → cups', 'Everything mixed in mud'], answer: 'Glasses → cutlery → plates → greasy pots/pans', explanation: 'Stops heavy grease smearing onto clear drinking glasses.' },
      { question: 'What should you do with a **bulging, swollen tin** of canned sardines even before its expiry date?', options: ['Pierce & taste carefully', 'Boil quickly and eat', 'Discard immediately unopened—deadly bacterial gas hazard!', 'Save for guests'], answer: 'Discard immediately unopened—deadly bacterial gas hazard!', explanation: 'Risk of deadly botulism poisoning.' },
      { question: 'Dropping stray hairs, glass chips, or tiny stones into cooked soup is classified as:', options: ['Biological contamination', 'Physical contamination', 'Chemical contamination', 'Preservation'], answer: 'Physical contamination', explanation: 'Foreign solid objects accidentally mixed into food.' },
      { question: 'Why should leftover refrigerated soup be heated to a **full rolling boil** before eating?', options: ['Changes taste', 'Destroys bacteria that slowly survived during storage', 'Freezes pot', 'Saves water'], answer: 'Destroys bacteria that slowly survived during storage', explanation: 'Warming slightly leaves food right inside the Danger Zone!' },
      { question: 'Which practical tip stretches fridge coldness longest during an unexpected NEPA outage?', options: ['Leave door wide open', 'Keep fridge/freezer doors shut tightly as much as possible', 'Pour hot water inside', 'Unplug immediately'], answer: 'Keep fridge/freezer doors shut tightly as much as possible', explanation: 'Traps insulated cold air safely inside.' },
    ],
  },
  {
    id: 'ng-home-ec-t2-s5',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'Second Term',
    order: 13,
    title: 'Food Storage & Preservation',
    summary: 'Traditional & modern Nigerian methods keeping food fresh longer: sun-drying, smoking, salting, refrigeration/freezing, canning, airtight jars, and FIFO rotation.',
    readMinutes: 10,
    introduction:
      'Every harvest season, mountains of juicy tomatoes, mangoes, and fish spoil rapidly in Nigeria’s warm sun unless preserved! **Smart storage and preservation** slash food waste, lock out rats, and save families huge money all year.',
    definitions: [
      { term: 'Food Preservation', meaning: 'Treating fresh food to stop or slow bacteria, yeast, moulds, and enzymes from spoiling it.' },
      { term: 'Sun-Drying / Dehydration', meaning: 'Removing moisture microbes need: *stockfish, dry pepper, okra, beans, cassava chips, maize*!' },
      { term: 'Smoking & Salting', meaning: 'Traditional Nigerian classics pulling out water & coating fish/meat (*kilishi, smoked catfish*) with protective smoke/salt.' },
      { term: 'Refrigeration vs Freezing', meaning: '**Fridge (~4°C)** slows spoiling for days; **Freezer (−18°C)** freezes water solid keeping food safe for months!' },
      { term: 'Canning / Bottling', meaning: 'Heat-sterilizing food inside airtight sealed tins/jars blocking fresh germs permanently.' },
      { term: 'FIFO (First In, First Out)', meaning: 'Always eat/cook **older bought stock FIRST** before newer packages so nothing expires forgotten at the back!' },
    ],
    formulas: [
      { label: 'Core Principle of Food Preservation', expression: 'Deprive Microbes of:   MOISTURE (dry/salt)  OR  WARMTH (freeze)  OR  OXYGEN (airtight seal)!', notes: 'Remove any one essential growth ingredient and spoilage drops sharply!' },
    ],
    notes: [
      'Use **airtight clean dry containers** for flour, sugar, garri, rice, and beans—keeps **weevils, damp mould, and Lassa-carrying rats** completely locked out!',
    ],
    sections: [
      {
        heading: 'Categorizing Foods by Shelf Life',
        paragraphs: [
          '**Perishables** (days): fresh fish, milk, tomatoes, leafy greens. **Semi-perishables** (weeks): yams, onions, potatoes, apples (store cool, dark, airy—never damp!). **Non-perishables** (months–years): dry rice, beans, honey, canned sardines.',
        ],
      },
      {
        heading: 'Smart Nigerian Home Storage Habits',
        paragraphs: [
          'Elevate yam tubers slightly off damp concrete on dry wooden slats with good airflow to stop rot. Cool hot cooked stew briefly before sealing inside the fridge so it doesn’t warm neighbouring milk!',
        ],
      },
    ],
    typesList: [
      { name: 'Traditional Methods', description: 'Sun-drying, smoking (*catfish/kilishi*), salting, fermentation (*ogi/iru*).' },
      { name: 'Modern Methods', description: 'Freezing, pasteurization (milk), airtight vacuum sealing, canning.' },
    ],
    characteristics: [
      'Label frozen stew packs clearly with **dish name + date**!',
      'Store onions and yams dry in cool ventilated baskets—never tied tight in sweaty nylon!',
    ],
    advantages: [
      'Preserves abundant cheap harvest tomatoes/peppers to enjoy affordably during costly dry months.',
    ],
    disadvantages: [
      'Heavy salting/smoking eaten daily raises sodium blood-pressure risks if unbalanced.',
    ],
    table: {
      title: 'Food Preservation Methods & How They Work',
      headers: ['Method', 'What It Blocks', 'Nigerian Example'],
      rows: [
        ['Sun-Drying', 'Removes moisture', 'Dried pepper, okra, beans, stockfish'],
        ['Salting / Smoking', 'Moisture + adds smoke shield', 'Smoked catfish, *kilishi*'],
        ['Freezing (−18°C)', 'Stops bacterial activity via cold', 'Fresh beef, stew bowls, blended pepper'],
        ['Airtight Canning', 'Sterilizes + locks out air/germs', 'Tomato paste, sardines, baked beans'],
        ['Fermentation', 'Helpful acids crowd bad germs', '*Ogi/akamu*, *iru/dawadawa*'],
      ],
    },
    diagram: {
      title: 'FIFO Pantry Rotation Rule',
      ascii:
        '   [New Stock Placed at BACK] ──► [Older Stock Moves to FRONT → Cook First!]',
      description: 'First In, First Out slashes forgotten expired cans and wasted family cash.',
    },
    workedExamples: [
      {
        problem: 'Tomatoes are super cheap during peak harvest season. Name **TWO smart ways** a Nigerian family can preserve extra fresh baskets for costly scarce months.',
        steps: [
          '1. Blend smooth, boil down thick to remove excess water, cool, and **freeze** in dated small meal-sized tubs/bags!',
          '2. Slice and **sun-dry** cleanly on raised screened trays until leathery dry, storing airtight (zero freezer power needed!).',
        ],
        answer: 'Boil-down & freeze in dated portions, OR clean sun-drying for off-grid storage.',
      },
    ],
    keyPoints: [
      'Preservation blocks microbes by removing moisture, warmth, or air.',
      'Know perishables (days), semi-perishables (yams/onions), and dry non-perishables.',
      'Practise FIFO (First In, First Out) and keep dry staples in rat-proof airtight drums.',
    ],
    topicSummary: 'Traditional drying/smoking and modern freezing/sealing plus FIFO storage turn harvest abundance into year-round savings.',
    practiceQuestions: [
      { question: 'How does traditional **sun-drying** of pepper, okra, and stockfish prevent bacterial spoiling?', options: ['Adds sugar', 'Removes moisture microbes need to grow and multiply', 'Freezes water', 'Adds salt automatically'], answer: 'Removes moisture microbes need to grow and multiply', explanation: 'Dry food halts spoilage microorganisms.' },
      { question: 'What does the pantry rule **FIFO** stand for?', options: ['Fast In, Fast Out', 'First In, First Out (use older stock first!)', 'Food Is For Offices', 'Fresh In, Fresh Out'], answer: 'First In, First Out (use older stock first!)', explanation: 'Prevents items expiring unseen at the back.' },
      { question: 'Which storage temperature keeps fresh beef and blended pepper frozen safely for several months?', options: ['+25°C room', '+10°C cupboard', '−18°C freezer', '+60°C warm'], answer: '−18°C freezer', explanation: 'Freezes water solid stopping bacterial growth.' },
      { question: 'Why should dry yams and onions be stored on airy dry wooden racks rather than sealed tight inside plastic bags?', options: ['Attracts weevils', 'Trapped sweating moisture inside plastic causes rapid fungal rot', 'Turns onions blue', 'Makes yams shrink'], answer: 'Trapped sweating moisture inside plastic causes rapid fungal rot', explanation: 'Cool airflow keeps semi-perishables crisp.' },
      { question: 'Which traditional Nigerian delicacy is preserved by spicing, sun-drying, and smoking thin beef strips?', options: ['*Akamu*', '*Kilishi*', '*Moi-moi*', '*Garri*'], answer: '*Kilishi*', explanation: 'Long-lasting protein snack popular nationwide.' },
      { question: 'Storing uncooked rice, beans, and garri inside sealed tight plastic/metal drums protects primarily against:', options: ['Cold weather', 'Weevils, dampness, and Lassa-carrying rats', 'Sunlight fading', 'Salt loss'], answer: 'Weevils, dampness, and Lassa-carrying rats', explanation: 'Essential home food-safety barrier.' },
    ],
  },
  {
    id: 'ng-home-ec-t2-s6',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'Second Term',
    order: 14,
    title: 'Table Setting & Meal Service',
    summary: 'Neat table laying (plate, fork left, knife/spoon right), polite table manners, Nigerian & continental service styles, hosting guests warmly, and clean clearing.',
    readMinutes: 9,
    introduction:
      'Great meals taste twice as joyful around a neat welcoming table! Knowing which side the **fork, knife, spoon, and glass** belong—paired with **warm Nigerian hospitality and polite chewing habits**—prepares you for formal dinners anywhere.',
    definitions: [
      { term: 'Cover (Place Setting)', meaning: 'Individual space on a table (~60 cm wide) holding plate, cutlery, glass, and folded napkin for ONE diner.' },
      { term: 'Basic Cutlery Rule', meaning: '**Fork on the LEFT** (4 letters: L-E-F-T = F-O-R-K!); **Knife & Spoon on the RIGHT** (blade facing IN toward plate!).' },
      { term: 'Water Glass Position', meaning: 'Top **RIGHT** corner directly above the knife tip.' },
      { term: 'Outside-In Rule', meaning: 'For multi-course meals, always pick the **outermost** cutlery FIRST and work inward toward the plate!' },
      { term: 'Table Manners', meaning: 'Wash hands, chew quietly with **mouth closed**, never talk with food in mouth, ask *"Please pass..."*, thank the cook!' },
      { term: 'Hospitality', meaning: 'Greeting guests warmly, offering clean drinking water first, seating elders respectfully, and serving cleanly.' },
    ],
    formulas: [
      { label: 'Unforgettable Left/Right Layout Trick', expression: 'LEFT = F-O-R-K (4 letters)   |   RIGHT = K-N-I-F-E + S-P-O-O-N (5 letters)  +  Glass!', notes: 'Knife blade ALWAYS turns **inward** facing the dinner plate for safety and neatness!' },
    ],
    notes: [
      'Wash hands cleanly **at the start AND finish** of traditional Nigerian meals eaten neatly with the right hand (*pounded yam, amala, eba*)!',
    ],
    sections: [
      {
        heading: 'Three Common Styles of Meal Service',
        paragraphs: [
          '1) **Family Service** (commonest at Nigerian homes: bowls placed centrally to share warmly). 2) **Plated / American Service** (individual plates served straight from kitchen). 3) **Buffet Service** (popular at *owambe* weddings & events: guests queue cleanly along long served tables!).',
        ],
      },
      {
        heading: 'Clearing Politely',
        paragraphs: [
          'Wait calmly until everyone finishes before clearing heavily; stack plates quietly away from guests, wipe table crumbs neatly, and offer warm thanks to whoever cooked!',
        ],
      },
    ],
    typesList: [
      { name: 'Informal Home Cover', description: 'Plate, napkin, fork/spoon, water tumbler.' },
      { name: 'Formal Cover', description: 'Multiple outside-in forks/knives, dessert spoon top, wine/water glass.' },
      { name: 'Buffet Setup', description: 'Plates first → starches → soups/proteins → salads → napkins & cutlery!' },
    ],
    characteristics: [
      'Place folded napkins gently across your **lap**—never tuck loosely like a baby bib unless serving kids.',
      'Hold **no phones scrolling** during shared family dinners—talk and laugh warmly!',
    ],
    advantages: [
      'Polite table etiquette signals quiet maturity in interviews, hotels, weddings, and travel.',
    ],
    disadvantages: [
      'Chewing loudly, reaching across others’ plates, or speaking with full mouths embarrasses hosts.',
    ],
    table: {
      title: 'Standard Place Setting Map',
      headers: ['Position', 'Item', 'Key Detail'],
      rows: [
        ['Centre', 'Dinner plate', '~2.5 cm from table edge'],
        ['Left side', 'Fork (and folded napkin)', 'Tines pointing UP'],
        ['Right side', 'Knife + Soup spoon', 'Sharp blade faces INWARD'],
        ['Top Right', 'Drinking glass', 'Above knife tip'],
      ],
    },
    diagram: {
      title: 'Top View of One Clean Table Cover',
      ascii:
        '                          [Glass]\n' +
        '   [Napkin]  │   (  PLATE  )   │  [Spoon]\n' +
        '             Ψ                 ▲  (Knife edge ← IN!)\n' +
        '           Fork              Knife',
      description: 'Four-letter LEFT holds four-letter FORK; five-letter RIGHT holds five-letter KNIFE & SPOON.',
    },
    workedExamples: [
      {
        problem: 'You sit at a formal dinner with TWO forks on your left and TWO spoons/knives on your right. Which piece do you pick up FIRST for the starter salad/soup?',
        steps: [
          'Always follow the **Outside-In Rule**: pick the **outermost** fork or spoon farthest from the dinner plate first.',
          'Inner cutlery stays clean for the main course later!',
        ],
        answer: 'Start from the outermost cutlery and work inward course by course.',
      },
    ],
    keyPoints: [
      'Fork sits on the LEFT; knife (blade inward), spoon, and glass sit on the RIGHT.',
      'Pick formal multi-course cutlery from the **outside inward**.',
      'Chew with mouth closed, wash hands cleanly, keep phones away, and thank the cook.',
    ],
    topicSummary: 'Neat place settings, outside-in cutlery logic, and gracious Nigerian table manners elevate every meal and gathering.',
    practiceQuestions: [
      { question: 'In standard table setting, on which side of the dinner plate is the **FORK** placed?', options: ['Top edge', 'Left side', 'Right side', 'Underneath plate'], answer: 'Left side', explanation: 'Easy hook: L-E-F-T = 4 letters, F-O-R-K = 4 letters!' },
      { question: 'Which way should the sharp cutting edge of a table **KNIFE** face when laid on the right side?', options: ['Outward toward guest beside you', 'Inward facing the dinner plate', 'Pointing toward ceiling', 'Under the glass'], answer: 'Inward facing the dinner plate', explanation: 'Safe and traditional etiquette.' },
      { question: 'When seated before several spoons/forks at a formal banquet, which piece do you use FIRST?', options: ['Innermost closest to plate', 'Outermost farthest from the plate (Outside-In rule)', 'Random choice', 'Dessert fork'], answer: 'Outermost farthest from the plate (Outside-In rule)', explanation: 'Moves smoothly inward per course.' },
      { question: 'Where is the clean drinking water **glass** placed on a neat table cover?', options: ['Top-right above knife tip', 'Bottom-left corner', 'Inside the plate', 'On floor'], answer: 'Top-right above knife tip', explanation: 'Easy reach for the right hand.' },
      { question: 'Which polite table habit respects everyone sharing a warm family dinner?', options: ['Chewing loudly with mouth open', 'Reaching straight across someone’s face', 'Chewing quietly with mouth closed & saying "Please pass..."', 'Scrolling loud videos'], answer: 'Chewing quietly with mouth closed & saying "Please pass..."', explanation: 'Core universal dining courtesy.' },
      { question: 'Which service style lines guests smoothly along tables to serve themselves at big Nigerian *owambe* parties?', options: ['Family style', 'Buffet service', 'Room service', 'No service'], answer: 'Buffet service', explanation: 'Handles large crowds swiftly.' },
    ],
  },
  {
    id: 'ng-home-ec-t2-s7',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'Second Term',
    order: 15,
    title: 'Simple Baking & Healthy Snacks',
    summary: 'Core baking ingredients (flour, raising agents, fat, sugar, eggs, liquid), creaming vs rubbing-in methods, measuring accurately, and nutritious low-junk snack swaps.',
    readMinutes: 10,
    introduction:
      'Baking is **delicious kitchen chemistry**! Unlike stewing where a pinch extra salt works fine, baking rewards **exact measuring**—turning basic Nigerian flour, eggs, baking powder, and coconut into fluffy cakes, buns, and healthy school snacks!',
    definitions: [
      { term: 'Raising (Leavening) Agent', meaning: 'Creates tiny trapped gas bubbles making dough rise light & fluffy: **baking powder, yeast (bread!), baking soda, beaten egg air**!' },
      { term: 'Rubbing-In Method', meaning: 'Rubbing cold butter/margarine into flour using **fingertips** until resembling fine breadcrumbs (*meat pies, scones, chin-chin*!).' },
      { term: 'Creaming Method', meaning: 'Beating soft butter and sugar together until pale and fluffy before adding eggs & flour (*light spongy cakes*!).' },
      { term: 'Gluten', meaning: 'Stretchy elastic protein network formed when wheat flour mixes with water—gives bread its chewy lift!' },
      { term: 'Preheating the Oven', meaning: 'Warming the oven 10–15 minutes FIRST so cakes rise smoothly instead of collapsing flat!' },
      { term: 'Healthy Snacks', meaning: 'Light nutritious bites between meals: *roasted groundnuts, tiger nuts, boiled corn, fresh fruit, homemade oat/coconut bites*.' },
    ],
    formulas: [
      { label: 'Core Baking Accuracy Rule', expression: 'Level Measuring Spoon/Cup (Never Heaped!)  +  Preheat First  +  DON’T Peek Early!', notes: 'Slamming oven doors open in the first 20 minutes rushes cool air in and drops cakes flat like pancakes!' },
    ],
    notes: [
      'Always **grease AND lightly dust baking tins** with flour (or line with parchment paper) so golden cakes slide right out spotless without tearing apart!',
    ],
    sections: [
      {
        heading: 'Testing Doneness With a Clean Skewer',
        paragraphs: [
          'Poke a clean wooden toothpick straight into the **deepest centre** of a cake: wet batter means bake 5 more min; **clean dry crumbs** means bake perfection—pull out immediately so it stays moist!',
        ],
      },
      {
        heading: 'Smart Healthy Snack Swaps for School',
        paragraphs: [
          'Swap ultra-sugary sodas and oily packaged crisps for **fresh oranges/bananas, roasted groundnuts + garden egg, coconut chips, yogurt, or baked yam crisps**—steady energy with zero sugar crash in class!',
        ],
      },
    ],
    typesList: [
      { name: 'Rubbing-In', description: 'Short crumbly pastry: meat pies, scones, biscuits.' },
      { name: 'Creaming', description: 'Rich airy sponge: birthday cakes, cupcakes.' },
      { name: 'Yeast Dough', description: 'Slow rising CO₂ fermentation: *Agege* bread, doughnuts.' },
    ],
    characteristics: [
      'Sift flour first to clear lumps and trap airy lightness.',
      'Use **room-temperature eggs & butter** so cake batter mixes smooth without curdling.',
    ],
    advantages: [
      'Homemade baking saves money, skips harsh preservatives, and builds lucrative school side-businesses!',
    ],
    disadvantages: [
      'Skipping measurements or adding stale expired baking powder leaves rock-hard flat biscuits.',
    ],
    table: {
      title: 'Key Baking Ingredients & Roles',
      headers: ['Ingredient', 'Main Job Inside Batter/Dough'],
      rows: [
        ['Wheat Flour', 'Forms structure & body'],
        ['Baking Powder / Yeast', 'Produces CO₂ bubbles to rise light & fluffy'],
        ['Butter / Oil', 'Tenderness, moisture & rich flavour'],
        ['Sugar', 'Sweetness, golden browning & moisture'],
        ['Eggs', 'Binds structure, adds protein & colour'],
      ],
    },
    diagram: {
      title: 'Classic Healthy Snack Upgrade',
      ascii:
        '   Sugary Soda + Oily Crisps  ──X──  Energy Crash!\n' +
        '   Water + Groundnuts + Fruit ──►    Steady Focus + Happy Teeth!',
      description: 'Real whole snacks fuel concentration cleanly through afternoon classes.',
    },
    workedExamples: [
      {
        problem: 'A student bakes a vanilla cake but keeps opening the oven door every 5 minutes to look inside. When pulled out, the centre is deeply **sunken flat**! Explain why.',
        steps: [
          'Opening the oven door early lets blasts of cool air rush in before the cake’s heat-set flour/egg structure hardened.',
          'Trapped warm gas bubbles shrank abruptly, collapsing the centre flat!',
        ],
        answer: 'Cool air bursts from early door-opening collapsed un-set air bubbles.',
      },
    ],
    keyPoints: [
      'Baking powder and yeast create airy CO₂ lift; flour builds structure.',
      'Use rubbing-in for pastries (*meat pie*) and creaming for light fluffy cakes.',
      'Measure level, preheat first, keep oven shut early, and pack whole healthy snacks.',
    ],
    topicSummary: 'Exact measuring, right raising agents, disciplined oven baking, and whole-food snacks create delicious nutritious treats.',
    practiceQuestions: [
      { question: 'Which baking method rubs cold margarine gently into flour with fingertips until it looks like breadcrumbs?', options: ['Boiling', 'Rubbing-in method (pastries/scones)', 'Creaming', 'Frying'], answer: 'Rubbing-in method (pastries/scones)', explanation: 'Creates crisp flaky meat pies and biscuits.' },
      { question: 'What is the chemical job of **baking powder** or **yeast** in cake and bread dough?', options: ['Makes dough salty', 'Creates trapped CO₂ gas bubbles that make bakes rise light and fluffy', 'Cools oven', 'Adds blue colour'], answer: 'Creates trapped CO₂ gas bubbles that make bakes rise light and fluffy', explanation: 'Key raising/leavening agents.' },
      { question: 'Why should bakers resist opening the oven door repeatedly during the first 20 minutes?', options: ['Uses extra sugar', 'Rushes cool air in causing delicate un-set cake centres to collapse flat', 'Melts metal tray', 'Makes crusts pale'], answer: 'Rushes cool air in causing delicate un-set cake centres to collapse flat', explanation: 'Always peek through the oven glass instead!' },
      { question: 'How do you confirm a baked cake is fully cooked inside the thickest middle using a toothpick?', options: ['Smell floor', 'Poke centre—clean dry skewer means baked cleanly!', 'Tap bottom loudly', 'Dip in cold water'], answer: 'Poke centre—clean dry skewer means baked cleanly!', explanation: 'Wet sticky batter signals more baking time needed.' },
      { question: 'Which school snack swap delivers steady brain energy without tooth decay or sugar crashes?', options: ['Two sodas + sweets', 'Fresh banana/orange + roasted groundnuts + clean water', 'Only candy bars', 'Pure white sugar'], answer: 'Fresh banana/orange + roasted groundnuts + clean water', explanation: 'Rich in protein, fibre, vitamins, and healthy hydration.' },
      { question: 'Why do bakers lightly **grease and dust** cake tins with flour before pouring batter?', options: ['Burns faster', 'Prevents sticking so the golden cake pops out smoothly intact', 'Adds salt', 'Lowers rise'], answer: 'Prevents sticking so the golden cake pops out smoothly intact', explanation: 'Clean release every time.' },
    ],
  },
  {
    id: 'ng-home-ec-t2-s8',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'Second Term',
    order: 16,
    title: 'Food Budgeting & Smart Shopping',
    summary: 'Planning weekly Nigerian food budgets, writing strict shopping lists, buying fresh in-season produce, bulk savings, comparing unit prices, and avoiding waste.',
    readMinutes: 10,
    introduction:
      'Markets glitter with tempting snacks and soaring food prices! **Smart food budgeting and disciplined market shopping** let families cook **richer nutritious meals for LESS money** while avoiding spoilt leftovers.',
    definitions: [
      { term: 'Food Budget', meaning: 'Planned limit deciding how much cash goes to weekly/monthly grains, proteins, veggies, and cooking fuel.' },
      { term: 'Shopping List', meaning: 'Written inventory-checked checklist drawn up at home—stops costly double-buying & impulse junk!' },
      { term: 'Impulse Buying', meaning: 'Grabbing unplanned treats right at shop counters simply because they look shiny.' },
      { term: 'In-Season Produce', meaning: 'Fruits/veggies harvested abundantly right now—**cheaper, sweeter, fresher, and packed with vitamins!**' },
      { term: 'Unit Price Comparison', meaning: 'Checking price **per kg or per litre** (larger bulk bags often beat tiny expensive sachets!).' },
      { term: 'Bulk Buying', meaning: 'Purchasing non-perishables (rice, beans, oil, garri) in bigger sacks cleanly once to beat daily retail markups!' },
    ],
    formulas: [
      { label: 'Unit Price Equation', expression: 'Unit Price = Total Pack Price ÷ Pack Weight (or Volume)', notes: 'Example: ₦1,500 for 500 g = ₦3/g  vs  ₦2,400 for 1,000 g = ₦2.40/g (1 kg pack saves **20%**!).' },
    ],
    notes: [
      'NEVER go food shopping **hungry**! Hungry shoppers buy 30–50% more expensive snacks and sugary drinks than planned!',
    ],
    sections: [
      {
        heading: 'Checking Freshness in Nigerian Markets',
        paragraphs: [
          '**Fresh Fish**: bright clear eyes, shiny scales, firm flesh, bright **red gills** (no sour stink!). **Fresh Eggs**: sink flat in cold water (floating stale eggs go straight in the bin!). **Tomatoes/Greens**: crisp firm bright leaves, zero slimy spots.',
        ],
      },
      {
        heading: 'Meal Planning Before Marketing',
        paragraphs: [
          'Check your cupboard **first** (don’t buy a 3rd salt bag when 2 sit unseen!), plan 7 days of balanced meals, stick tightly to your written list, and count your change calmly before stepping away!',
        ],
      },
    ],
    typesList: [
      { name: 'Check Cupboard First', description: 'Avoid duplicate buying of spices, oil, and flour.' },
      { name: 'Shop In-Season', description: 'Mangoes, oranges, corn, and tomatoes drop lowest in peak season.' },
      { name: 'Bulk Non-Perishables', description: 'Rice, beans, noodles, palm oil stored dry safely.' },
    ],
    characteristics: [
      'Carry your own reusable strong **market bag** (saves buying endless torn nylons!).',
      'Always verify expiry dates on packaged milk, paste, and seasoning.',
    ],
    advantages: [
      'Organized shopping cuts family food waste sharply and stretches limited income further.',
    ],
    disadvantages: [
      'Buying perishable veggies in giant bulk with no fridge causes rotting losses.',
    ],
    table: {
      title: 'Fresh vs Spoiling Market Buying Checks',
      headers: ['Food Item', 'Fresh Buy Sign', 'Avoid Sign'],
      rows: [
        ['Fresh Fish', 'Clear eyes, firm flesh, red gills', 'Cloudy sunk eyes, foul smell'],
        ['Raw Eggs', 'Sinks flat in cold water bowl', 'Floats to surface (gas = stale!)'],
        ['Leafy Greens', 'Crisp vibrant bright green', 'Slimy limp yellowing leaves'],
        ['Tinned Foods', 'Smooth flat clean seal', 'Dented, rusty, bulging lid'],
      ],
    },
    diagram: {
      title: 'Smart Market Shopping Steps',
      ascii:
        '   Check Kitchen ─► Meal Plan ─► Written List ─► Buy In-Season ─► Compare Unit Price',
      description: 'Every single step locks extra savings inside your family wallet.',
    },
    workedExamples: [
      {
        problem: 'A shop sells **200 g** of milk powder for **₦1,200** and **500 g** of the same brand for **₦2,500**. Which pack is better value per gram?',
        steps: [
          '200 g pack: 1,200 ÷ 200 = **₦6.00 per gram**.',
          '500 g pack: 2,500 ÷ 500 = **₦5.00 per gram** (saves **₦1.00/g = ₦500** per half-kilo!).',
        ],
        answer: 'The 500 g pack offers far better value (₦5/g vs ₦6/g).',
      },
    ],
    keyPoints: [
      'Check home pantry stock, write a strict list, and never shop hungry.',
      'Buy fruits/veggies in season and compare **unit prices** (price per g/mL).',
      'Remember the float test: fresh eggs sink flat; stale spoiled eggs float!',
    ],
    topicSummary: 'Planned lists, seasonal buying, bulk unit-price math, and crisp freshness checks keep family diets rich on smaller budgets.',
    practiceQuestions: [
      { question: 'What simple kitchen water test reveals whether a raw egg is fresh or stale?', options: ['Paint shell', 'Fresh eggs sink flat in cold water; spoiled old eggs float!', 'Shake loudly near fire', 'Boil overnight'], answer: 'Fresh eggs sink flat in cold water; spoiled old eggs float!', explanation: 'Aging gas enlarges the inner air pocket.' },
      { question: 'Pack A sells 250 g of beans for ₦500 (₦2/g). Pack B sells 1,000 g for ₦1,600 (₦1.60/g). Which is the smarter unit-price buy?', options: ['Pack A', 'Pack B (1,000 g)', 'Both equal', 'Neither'], answer: 'Pack B (1,000 g)', explanation: 'Saves 40 kobo per gram (₦400 saved per kg!).' },
      { question: 'Which visual clue shows a market fish is genuinely FRESH and safe to cook?', options: ['Cloudy sunken eyes', 'Bright clear eyes, firm flesh, and red gills', 'Strong sour slime', 'Grey mushy gills'], answer: 'Bright clear eyes, firm flesh, and red gills', explanation: 'Classic fresh seafood inspection test.' },
      { question: 'Why should shoppers NEVER visit a supermarket feeling very hungry with no written list?', options: ['Walks slower', 'Triggers expensive impulse buying of sugary snacks and extras', 'Carries bigger bags', 'Gets better discounts'], answer: 'Triggers expensive impulse buying of sugary snacks and extras', explanation: 'Lists defend the family budget cleanly.' },
      { question: 'Buying fresh mangoes, corn, and tomatoes right when harvests peak nationwide means:', options: ['Most expensive & dry', 'Cheapest, sweetest, freshest, and richest in vitamins', 'Unfit to eat', 'Zero supply'], answer: 'Cheapest, sweetest, freshest, and richest in vitamins', explanation: 'Seasonal abundance drops prices cleanly.' },
      { question: 'Buying unplanned flashy snacks at the checkout counter simply because they look tempting is called:', options: ['Unit pricing', 'Bulk planning', 'Impulse buying', 'FIFO rotation'], answer: 'Impulse buying', explanation: 'Silently drains monthly budgets.' },
    ],
  },
];
