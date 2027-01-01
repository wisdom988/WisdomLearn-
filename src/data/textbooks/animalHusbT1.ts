import type { ExtraSubjectTopic } from '../../types';

export const ANIMAL_HUSB_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-animal-husb-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'First Term',
    order: 1,
    title: 'Importance of Animal Husbandry',
    summary:
      'Meaning, scope, and economic significance of Animal Husbandry in Nigeria: supplying High Biological Value protein (meat, milk, eggs), farm power/draught oxen, organic manure/biogas, raw industrial leather/wool/feather inputs, youth agribusiness employment, foreign-exchange savings, and solving industry challenges (pasture, credit, vaccines, cold chain).',
    readMinutes: 15,
    notes: [],
    introduction:
      'Long before crude oil flowed from the Niger Delta, pastoralists and village farmers kept cattle, goats, sheep, pigs, and backyard poultry powering Nigeria’s protein supply, tilling savannah fields, and anchoring rural wealth! Modern Animal Husbandry turns livestock keeping from guesswork survival into scientific agribusiness—balancing genetics, balanced feeds, clean pens, and disease prevention to fight protein malnutrition and create thriving youth careers!',
    definitions: [
      { term: 'Animal Husbandry', meaning: 'Scientific breeding, feeding, housing, health care, and profitable marketing of domesticated farm animals for food, fibre, traction, manure, and economic income.' },
      { term: 'High Biological Value (HBV) Animal Protein', meaning: 'Meat, eggs, milk, and fish supplying ALL essential human amino acids alongside Vitamin B₁₂ and easily absorbed iron—combating childhood kwashiorkor.' },
      { term: 'Farmyard Manure & Biogas', meaning: 'Nutrient-rich livestock droppings returning nitrogen, phosphorus, potassium, and organic humus to crop soils, or fermenting anaerobically inside digesters into clean cooking methane gas!' },
      { term: 'Draught (Work) Animals', meaning: 'Strong trained bulls, donkeys, and camels pulling ploughs, carts, and water lifts across Northern Nigerian savannahs where heavy tractors are too costly.' },
      { term: 'Mixed Farming Synergy', meaning: 'Integrating crops + livestock on the same farm so crop stalks (groundnut haulms, maize stover) feed animals while animal dung fertilizes crops cleanly!' },
    ],
    formulas: [
      { label: 'Crop-Livestock Mixed Farm Loop', expression: 'Crop Residue (Maize/Cowpea Husk) ──▶ Livestock Feed ──▶ Meat/Milk/Eggs + Manure ──▶ Higher Crop Yield!', notes: 'Mixed farming cuts fertilizer bills AND stops waste burning across farm fences!' },
      { label: 'Value-Added Livestock By-Products', expression: 'Live Animal ─┬─ Food (Meat, Eggs, Milk)\n             ├─ Industry (Hides→Leather shoes/bags, Wool/Hair, Bone meal, Feather pillows)\n             └─ Farm Input (Organic Manure, Biogas Fuel, Traction Power)', notes: 'Almost zero part of a well-processed farm animal goes to waste!' },
    ],
    sections: [
      {
        heading: 'Nutritional, Economic, and Industrial Roles in Nigeria',
        paragraphs: [
          'First and foremost, livestock bridge Nigeria’s protein gap cleanly! Eggs, milk, beef, chevon, mutton, pork, and broiler meat deliver essential amino acids, Vitamin B₁₂, Calcium, and Iron far more concentrated per gram than bulky starchy tubers—lifting child brain development, adult immunity, and hospital recovery!',
          'Economically, Animal Husbandry anchors livelihoods for millions of smallholders, feed millers, veterinarians, hatcheries, cold-room operators, and Kano/Sokoto tanneries turning fine Red Sokoto goat skins into world-famous "Morocco Leather"! Poultry manure fuels booming fishponds and vegetable farms, while backyard rabbit/goat herds serve rural families as living "bank savings" sold swiftly for school fees or emergencies.',
        ],
      },
      {
        heading: 'Overcoming Major Livestock Bottlenecks in West Africa',
        paragraphs: [
          'Despite massive market demand, Nigerian livestock faces stubborn hurdles: dry-season pasture scarcity forcing seasonal cattle treks and farmer-herder friction; soaring maize/soybean feed prices driving 60–70% of poultry costs; endemic diseases like Newcastle, PPR, and trypanosomiasis; weak rural cold-chain storage; and scarce affordable bank credit.',
          'Smart modern husbandry defeats these barriers steadily: cultivating irrigated drought-hardy forage pastures (Panicum, Stylosanthes) and urea-treated crop residues, adopting thermo-stable vaccines and strict biosecurity footbaths, formulating local agro-industrial feeds (wheat offal, PKC, spent brewery grain), and integrating livestock cooperatives for direct cooling and off-take contracts!',
        ],
      },
    ],
    typesList: [
      { name: 'Food & Nutrition Suppliers', description: 'Broilers, layers, dairy cattle, meat goats, pigs, rabbits.', example: 'Daily eggs & milk combat childhood protein malnutrition.' },
      { name: 'Industrial & Power Providers', description: 'Hides/skins tanneries, bone/blood meal mills, draught ox teams.', example: 'Sokoto Red goats yield prized high-grade tannery leather.' },
      { name: 'Crop-Synergy & Biogas Enhancers', description: 'Poultry/cattle dung enriching soils & biodigesters.', example: 'Zero-waste poultry litter feeding maize plots and fishponds.' },
    ],
    characteristics: [
      'Supplies complete High Biological Value amino acids plus B₁₂ and haeme iron.',
      'Links crop waste (stover/bran) back into soil fertility via organic farmyard manure.',
      'Feed costs normally consume ~60–75% of intensive poultry and pig production budgets.',
      'Serves rural communities as liquid savings convertible fast during emergencies.',
    ],
    advantages: [
      'Creates steady daily/weekly cashflow (eggs/milk) unlike once-a-year rain-fed crops.',
      'Utilizes non-arable savannah grasslands and crop leftovers unsuitable for direct human food.',
      'Builds thriving agro-processing value chains (feed mills, dairy, tanneries, cold chains).',
    ],
    disadvantages: [
      'Uncontrolled nomadic grazing triggers land-use conflicts and crop trampling.',
      'Expensive imported concentrates and power blackouts inflate poultry/cold-chain costs.',
      'Poor manure/slaughter disposal pollutes nearby streams and spreads zoonotic pathogens.',
    ],
    table: {
      title: 'Major Contributions & Challenges of Nigerian Animal Husbandry',
      headers: ['Dimension', 'Direct Benefit', 'Key Sector Challenge & Fix'],
      rows: [
        ['Human Nutrition', 'Meat, eggs, dairy rich in HBV protein & B₁₂', 'High retail cost → Expand high-efficiency poultry, snails, goats'],
        ['Crop Farming Synergy', 'Organic NPK dung & draught ox ploughing', 'Overgrazing damage → Build fenced paddocks & ranching fodder banks'],
        ['Industry & Exports', 'Tannery hides, bone meal, wool/bristles, biogas', 'Poor flaying knife cuts → Train abattoir skinners & cold storage'],
        ['Youth Employment', 'Hatcheries, feed milling, vet agro-vets, logistics', 'High interest loans → Youth agribusiness cooperatives & extension aid'],
      ],
    },
    diagram: {
      title: 'Zero-Waste Livestock Agribusiness Ecosystem',
      ascii:
        '  [Crop Farms: Maize/Soya/Haulms] ──▶ [Feed Mill] ──▶ [Livestock Farm: Meat/Milk/Eggs]\n' +
        '                 ▲                                                    │\n' +
        '                 └──── [Composted Manure + Biogas + Cash Income] ─────┘',
      description: 'Circular farm flow maximizing protein, industrial hides, soil fertility, and farm revenue.',
    },
    workedExamples: [
      {
        problem: 'A maize farmer burns dry maize stalks after harvest while paying ₦250,000 for chemical NPK fertilizer, while her neighbour buys imported wheat bran for 20 goats. Design a zero-waste Mixed Farming partnership solving BOTH costs.',
        steps: [
          '1) Chop and urea-treat (or ensile) the leftover maize stover instead of burning smoky waste—feeding the 20 goats cleanly during dry season!',
          '2) Collect and compost goat droppings cleanly for 6–8 weeks back onto the maize plots—cutting chemical NPK outlay sharply while lifting soil humus!',
        ],
        answer: 'Exchange crop stover for livestock feed and return composted goat manure to the maize soil—cutting feed and fertilizer costs together.',
      },
      {
        problem: 'Why can poultry eggs help a rural community tackle protein malnutrition faster than waiting solely for beef cattle herds?',
        steps: [
          'Chickens mature to lay within ~18–22 weeks with minimal land footprint and high feed efficiency (~2 kg feed per kg eggs), producing affordable unit-sized HBV protein daily—whereas cattle take 2–3+ years per calving!',
        ],
        answer: 'Fast generation turnover, compact backyard space, and daily unit-sized HBV eggs make poultry the fastest protein multiplier.',
      },
    ],
    keyPoints: [
      'Animal husbandry supplies essential HBV protein, draught power, farmyard manure, leather/bone inputs, and rural income.',
      'Integrating livestock with crops turns fibrous farm waste into high-value food and organic soil fertility.',
      'Poultry feed typically represents 60–75% of total farm operating expense.',
      'Key sector hurdles—dry-season feed gaps, diseases, credit, cold chains—improve via cultivated pastures and biosecurity.',
      'Well-run abattoirs salvage hides, skins, blood meal, and bone meal instead of wasting by-products.',
    ],
    topicSummary:
      'Animal Husbandry drives nutritional security, industrial raw materials, soil replenishment, and steady employment when supported by cultivated forage, sound biosecurity, and zero-waste crop integration.',
    practiceQuestions: [
      { question: 'List five distinct ways livestock benefit the Nigerian economy besides meat and eggs.', answer: 'Draught farm ploughing power, organic soil manure, biogas energy, tannery hides/skins (leather), and agro-allied jobs in feed/vet trades.', explanation: 'Multiplies both rural incomes and industrial raw inputs.' },
      { question: 'Why is Animal Protein rated Higher Biological Value (HBV) than maize or cassava?', answer: 'Animal meat, milk, and eggs supply ALL essential amino acids in optimal human proportions plus Vitamin B₁₂ and easily absorbed haeme iron.', explanation: 'Prevents childhood kwashiorkor.' },
      { question: 'Explain how "Mixed Farming" raises profitability for both crop growers and livestock keepers.', answer: 'Crop residues (haulms, bran, stover) become cheap livestock fodder while animal dung supplies rich organic manure and biogas to the crop fields.', explanation: 'Turns two separate wastes into shared profit.' },
      { question: 'Which Nigerian goat breed’s skin is world-famous for fine high-value leather manufacture?', answer: 'The Red Sokoto (Maradi) goat.', explanation: 'Prized globally as Morocco leather.' },
      { question: 'State two major bottlenecks slowing Nigerian livestock output and one practical remedy for each.', answer: '1) Dry-season pasture scarcity → Plant drought-hardy fodder banks/silage; 2) Endemic disease outbreaks → Routine vaccination & strict quarantine biosecurity.', explanation: 'Stabilizes year-round yields.' },
      { question: 'Why does poultry production expand meat/egg supply faster than beef cattle ranching?', answer: 'Short 6–20 week maturity cycles, minimal land requirement, high fecundity, and superior feed conversion efficiency.', explanation: 'Ideal for rapid urban protein demand.' },
    ],
  },
  {
    id: 'sss-animal-husb-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'First Term',
    order: 2,
    title: 'Classification of Farm Animals',
    summary:
      'Systematic grouping of agricultural livestock by THREE clear criteria: (1) Digestive Anatomy (Ruminants vs Non-Ruminant Monogastrics vs Pseudo-Ruminants), (2) Habitat & Adaptation (Terrestrial savannah cattle vs humid forest dwarf sheep/goats vs Aquatic fish/ducks), and (3) Primary Utility / Zoological class (Mammals, Avian poultry, Micro-livestock snails/bees).',
    readMinutes: 15,
    notes: [],
    introduction:
      'Can you toss a bale of dry savannah grass into a broiler pen and expect chickens to grow plump on hay? Of course not—yet cows and goats thrive joyfully on tough fibrous grass! Why? Because farm animals belong to distinct biological classes! Grouping livestock cleanly by Stomach Anatomy (Ruminant vs Monogastric vs Hindgut Pseudo-Ruminant), Climate Habitat, and Agricultural Use dictates EVERY feed bin, barn floor, and medicine dose on a real farm!',
    definitions: [
      { term: 'Ruminants (Polygastric Animals)', meaning: 'Hoofed herbivorous mammals possessing a FOUR-compartment stomach (Rumen, Reticulum, Omasum, Abomasum) housing symbiotic microbes that digest tough plant cellulose and chew cud ("regurgitation")—e.g. Cattle, Sheep, Goats!' },
      { term: 'Non-Ruminants (Monogastric Animals)', meaning: 'Simple ONE-chambered stomach animals lacking large cellulose-fermenting chambers, requiring concentrated low-fibre grain/protein rations—e.g. Pigs and Poultry (plus Humans!).' },
      { term: 'Pseudo-Ruminants (Hindgut Fermenters)', meaning: 'Herbivores with a single stomach yet an ENORMOUS functional Caecum/Colon hosting cellulolytic microbes downstream—e.g. Rabbits (which eat soft night caecotrophs = coprophagy!), Horses, Donkeys, Grasscutters!' },
      { term: 'Terrestrial vs Aquatic Livestock', meaning: 'Land-dwelling livestock (savannah Zebu cattle, forest West African Dwarf goats, poultry) vs water-linked species (Catfish, Tilapia, Webbed Ducks/Geese).' },
      { term: 'Micro-Livestock (Non-Conventional)', meaning: 'Small space-saving quiet species booming in backyard urban farming—Rabbits, Giant African Land Snails (Archachatina marginata), Grasscutters (Thryonomys), Guinea pigs, and Honeybees!' },
    ],
    formulas: [
      { label: 'Digestive Class → Required Feed Ration Rule', expression: '• Ruminants (Cow/Sheep/Goat) ──▶ Roughage/Grass + Minerals + Browse (Microbes make protein & B-vits!)\n• Monogastrics (Pig/Poultry)  ──▶ Concentrated Grain/Soy + Synthetic Amino Acids + Vitamins!\n• Hindgut (Rabbit/Grasscutter)──▶ Mixed Forage + Pellets (+ Night Coprophagy!)', notes: 'NEVER feed poultry layers bulky woody grass alone—chickens lack rumen cellulase microbes and will starve slowly!' },
      { label: 'Ruminant vs Monogastric Quick Species Checklist', expression: 'RUMINANTS (Cloven hooves + Chewing Cud): Cattle, Sheep, Goats, Camels\nNON-RUMINANTS (Simple 1 Stomach): Pigs, Chickens, Turkeys, Ducks | Hindgut: Rabbits, Grasscutters, Horses', notes: 'Watch exam trick: Rabbits & Horses eat grass cleanly YET are NOT true ruminants—they ferment behind the stomach in their Caecum!' },
    ],
    sections: [
      {
        heading: 'Digestive Classification: Ruminants, Monogastrics & Pseudo-Ruminants',
        paragraphs: [
          'The single most important classification in Animal Husbandry divides livestock by HOW they digest cellulose! True Ruminants (Cattle, Sheep, Goats) swallow freshly grazed elephant grass quickly into a giant fermentation vat (the Rumen), rest later in shade to bring cud softly back up for thorough re-chewing ("ruminating"!), and let trillions of friendly bacteria & protozoa break tough fibre into Volatile Fatty Acids AND build microbial amino acids + B-vitamins! Because rumen bacteria manufacture B-complex vitamins and upgrade even simple urea nitrogen into protein, adult cattle need far simpler feeds than pigs!',
          'Contrast Monogastric Pigs and Poultry: their single acid stomach mimics yours—they CANNOT digest wood cellulose effectively and MUST eat energy-dense maize, sorghum, soybean meal, fishmeal, and synthetic amino acids/vitamins! Meanwhile, Pseudo-Ruminant Rabbits, Grasscutters, and Donkeys bridge both worlds using a massive microbial Caecum—and rabbits cleverly re-ingest soft green morning caecotroph pellets straight from the vent ("coprophagy") to recover every drop of B-vitamins and bacterial protein!',
        ],
      },
      {
        heading: 'Habitat Adaptation, Zoological Class & Economic Purpose',
        paragraphs: [
          'Classification by Ecological Habitat saves farmers huge vet losses across Nigeria: heavy humped northern Zebu cattle (White Fulani, Sokoto Gudali) handle dry Savannah heat cleanly yet fall rapidly to tsetse-borne Trypanosomiasis if marched deep into damp southern rainforests! Conversely, compact northern-averse forest breeds—West African Dwarf (WAD) goats, WAD sheep, and Muturu/N’Dama humpless cattle—carry genetic trypanotolerance thriving naturally across humid southern groves!',
          'We also classify livestock by Production Purpose (Dairy milk, Beef/Chevon meat, Dual-purpose, Layers eggs, Broilers meat, Work draught, Companion/Security) and by Class (Mammalia: cattle, sheep, goats, pigs, rabbits; Aves: chickens, turkeys, ducks, guinea fowl; Mollusca: giant land snails!).',
        ],
      },
    ],
    typesList: [
      { name: 'Ruminants (4-Chamber Stomach)', description: 'Cattle, sheep, goats; cloven-hoofed cud chewers digesting grass/hay.', example: 'White Fulani bull; West African Dwarf goat.' },
      { name: 'Non-Ruminants (Single Stomach)', description: 'Pigs, chickens, ducks, turkeys; need high-energy grain/protein concentrates.', example: 'Large White pig; Isa Brown layer hen.' },
      { name: 'Pseudo-Ruminants & Micro-Livestock', description: 'Rabbits, grasscutters, horses (caecum fermenters) + snails/bees.', example: 'Giant land snail & Californian meat rabbit.' },
    ],
    characteristics: [
      'True Ruminants lack upper front incisor teeth—pressing grass against a tough upper dental pad!',
      'Monogastric poultry and pigs depend directly on dietary B-vitamins and essential amino acids.',
      'Rabbits and grasscutters ferment fibre in an enlarged Caecum rather than a four-part rumen.',
      'Indigenous forest breeds (N’Dama, Muturu, WAD goat) show natural genetic tolerance to tsetse Trypanosomiasis.',
    ],
    advantages: [
      'Ruminants convert cheap inedible roadside grass and stalks into milk and meat without competing for human corn.',
      'Pigs and poultry grow fast and multiply rapidly when fed clean grain/soy concentrates.',
      'Micro-livestock (snails, rabbits, grasscutters) fit quietly inside tiny urban backyards with minimal odour.',
    ],
    disadvantages: [
      'Intensive monogastric poultry and pig farms compete directly with humans for expensive maize and soybeans.',
      'Ruminants release rumen methane gas and need vast grazing land or preserved dry-season silage.',
      'Moving non-tolerant Zebu cattle into tsetse-infested rainforest triggers heavy sleeping-sickness mortality.',
    ],
    table: {
      title: 'Three-Way Livestock Classification Summary',
      headers: ['Species', 'Digestive Group', 'Zoological Class', 'Best Nigerian Ecological Zone & Main Product'],
      rows: [
        ['Cattle (Gudali / N’Dama)', 'True Ruminant (4-chamber)', 'Mammal', 'Savannah (Gudali) / Forest (N’Dama) — Beef, Milk, Draught'],
        ['Goat / Sheep (Red Sokoto / WAD)', 'True Ruminant (4-chamber)', 'Mammal', 'North (Red Sokoto skins) / South (WAD meat) — Chevon/Mutton'],
        ['Pig (Large White / Landrace)', 'Monogastric (Simple)', 'Mammal', 'Non-humid/Forest pens (non-Muslim markets) — Rapid Pork'],
        ['Chicken / Guinea Fowl / Duck', 'Monogastric (Avian Beak/Crop)', 'Aves (Bird)', 'Nationwide intensive & free-range — Eggs & Fast Meat'],
        ['Rabbit / Grasscutter', 'Pseudo-Ruminant (Large Caecum)', 'Mammal', 'Backyard cages nationwide — Lean low-cholesterol meat'],
      ],
    },
    diagram: {
      title: 'Comparing Stomach & Caecum Fermentation Positions',
      ascii:
        '  RUMINANT (Cow):       Mouth ──▶ [RUMEN Fermentation Vat!] ──▶ Acid Abomasum ──▶ Gut\n' +
        '  MONOGASTRIC (Pig):    Mouth ──▶ [Acid Stomach (No Fibre Vat!)] ──▶ Gut (Needs Concentrates!)\n' +
        '  PSEUDO-RUMINANT (Rab):Mouth ──▶ Acid Stomach ──▶ Gut ──▶ [GIANT CAECUM Fermentation!]',
      description: 'Anatomical placement of microbial fermentation dictates why cows digest grass upstream while rabbits digest fibre downstream.',
    },
    workedExamples: [
      {
        problem: 'Explain clearly why a Pig and a Goat eating the SAME dry groundnut haulms and coarse elephant grass respond totally differently—and why a Rabbit outperforms the Pig on hay!',
        steps: [
          '1) Goat (True Ruminant): Giant microbial Rumen upstream digests coarse grass cellulose cleanly into energy Fatty Acids AND synthesizes amino acids/B-vitamins before food enters the acidic abomasum!',
          '2) Pig (True Monogastric): Lacks both a rumen and a large functional caecum—so coarse grass sweeps undigested straight through, starving the pig!',
          '3) Rabbit (Pseudo-Ruminant): Ferments coarse fibre downstream inside its huge Caecum and re-eats soft caecotroph pellets cleanly for protein & B-vitamins!',
        ],
        answer: 'Goats ferment grass upstream in the Rumen, rabbits ferment downstream in an enlarged Caecum, while monogastric pigs starve on fibrous roughage alone.',
      },
      {
        problem: 'A livestock investor buys 20 White Fulani heifers from Sokoto and releases them directly onto bushy damp woodland in Cross River State without prophylaxis. What habitat classification mismatch threatens the herd?',
        steps: [
          'White Fulani is a humped savannah Zebu breed adapted to dry tsetse-free northern grasslands.',
          'Dense humid rainforest harbours tsetse flies carrying fatal Trypanosomiasis—whereas indigenous humpless Muturu or N’Dama cattle carry built-in tolerance!',
        ],
        answer: 'Ecological mismatch exposes savannah Zebu cattle to severe rainforest tsetse Trypanosomiasis; choose trypanotolerant N’Dama/Muturu or strict vet protection.',
      },
    ],
    keyPoints: [
      'Farm animals classify by Digestive System (Ruminant, Monogastric, Pseudo-Ruminant), Habitat, and Economic Utility.',
      'Cattle, sheep, and goats are Ruminants with 4 stomach compartments (Rumen, Reticulum, Omasum, Abomasum).',
      'Pigs and poultry are Monogastrics needing concentrated low-fibre energy & protein rations.',
      'Rabbits and grasscutters are Pseudo-Ruminants fermenting forage inside an enlarged Caecum.',
      'Match breeds to habitat: Zebu breeds thrive in dry savannah; WAD goats and N’Dama cattle resist southern tsetse zones.',
    ],
    topicSummary:
      'Classifying livestock cleanly across Ruminant, Monogastric, and Pseudo-Ruminant anatomies and savannah vs forest habitats dictates feed formulation, housing, and breed survival.',
    practiceQuestions: [
      { question: 'Differentiate a True Ruminant from a Pseudo-Ruminant with two animal examples each.', answer: 'True Ruminants have a 4-compartment stomach digesting fibre upstream (Cattle, Sheep, Goats); Pseudo-Ruminants have one stomach plus an enlarged fibre-fermenting Caecum downstream (Rabbits, Grasscutters, Horses).', explanation: 'Rabbits also practice night coprophagy to recover microbial vitamins.' },
      { question: 'Why can poultry layers NOT survive solely on chopped green elephant grass like sheep do?', answer: 'Poultry are monogastric with negligible cellulase fermentation capacity—they require concentrated grains, proteins, and minerals.', explanation: 'Grass provides minimal energy to chickens.' },
      { question: 'Name three trypanotolerant livestock breeds naturally suited to humid southern Nigerian forests.', answer: 'N’Dama cattle, Muturu cattle, and West African Dwarf (WAD) goats/sheep.', explanation: 'Built-in tolerance against tsetse-transmitted trypanosomiasis.' },
      { question: 'What is "Chewing the Cud" (Rumination), and why do cattle perform it while resting in shade?', answer: 'Regurgitating swallowed fermented forage balls from the rumen/reticulum back up into the mouth for slow second grinding with alkaline saliva before final digestion.', explanation: 'Breaks waxy fibre walls open for bacteria.' },
      { question: 'Give three examples of Urban-friendly Micro-Livestock requiring tiny backyard spaces.', answer: 'Rabbits, Giant African Land Snails, Grasscutters (cane rats), and Honeybees.', explanation: 'Quiet, low-odour, modest capital startup options.' },
      { question: 'Why do cattle and goats have NO upper front incisor teeth?', answer: 'Instead of upper incisors, they grip and tear grass neatly by pinching it between lower incisors and a tough upper horny Dental Pad.', explanation: 'Classic ruminant mouth adaptation.' },
    ],
  },
  {
    id: 'sss-animal-husb-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'First Term',
    order: 3,
    title: 'Anatomy: Digestive Systems',
    summary:
      'Detailed comparative anatomy and physiology of farm digestive tracts: Ruminant 4 chambers (Rumen microbial vat, honeycomb Reticulum, many-plies Omasum water absorber, Abomasum true acid stomach + "Bloat" hardware disease risks), Avian/Poultry specialized parts (Beak, Crop storage, Proventriculus acid stomach, muscular Gizzard with grit, twin Caeca, Cloaca), and Monogastric Pig tract.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Open an abattoir specimen of a cow’s stomach beside a chicken’s digestive tract and you see engineering genius sculpted by evolution! Cows carry a massive four-room fermentation plant (shaki, towel, bible tripe, and true acid belly!) breaking straw into steak, while toothless chickens swallow whole maize straight into a Crop warehouse, soak it in acid Proventriculus, and crush it between swallowed granite stones inside a muscular Gizzard mill!',
    definitions: [
      { term: 'Rumen ("Paunch" / Shaki)', meaning: 'Largest first ruminant stomach (~80% volume in adult cows!) lined with finger-like papillae—acting as a warm anaerobic fermentation tank where microbes turn cellulose into Volatile Fatty Acids + protein!' },
      { term: 'Reticulum ("Honeycomb")', meaning: 'Second forward compartment trapping swallowed heavy nails/wire ("Hardware Disease"!) cleanly away from the heart while rolling soft soaked cud balls back up the oesophagus!' },
      { term: 'Omasum ("Many-Plies / Bible") & Abomasum ("True Stomach")', meaning: 'Omasum folds squeeze excess water and electrolytes out of digesta like book pages; Abomasum secretes HCl & Pepsin/Rennin just like a human stomach! (Note: Suckling calves bypass the rumen via an Oesophageal Groove straight to the Abomasum!)' },
      { term: 'Avian Crop & Proventriculus', meaning: 'Crop is an expandable oesophagus pouch moistening/storing swallowed chicken grains; Proventriculus is the chicken’s glandular acid/pepsin true stomach sitting right BEFORE the gizzard.' },
      { term: 'Muscular Gizzard (Ventriculus) & Cloaca', meaning: 'Gizzard is the poultry’s ultra-thick muscular grinding mill packed with swallowed coarse granite grit replacing teeth! Cloaca (Vent) is the final common exit chamber for faeces, white uric-acid urine, and laid eggs!' },
    ],
    formulas: [
      { label: 'Ruminant Flow Order (Memorize Cold!)', expression: 'Mouth ──▶ RUMEN (Ferment!) ↔ RETICULUM (Honeycomb!) ──▶ OMASUM (Squeeze Water!) ──▶ ABOMASUM (True Acid Stomach!) ──▶ Small/Large Intestine', notes: 'Wait: Remember "Hardware Disease" magnets! Farmers drop small smooth bar magnets into cattle reticum to catch accidentally swallowed baling wires before they puncture the heart!' },
      { label: 'Poultry Flow Order (No Teeth Needed!)', expression: 'Beak ──▶ CROP (Store/Moisten) ──▶ PROVENTRICULUS (Acid/Enzymes) ──▶ GIZZARD (Grind w/ Grit!) ──▶ Duodenum/Ileum ──▶ Twin CAECA ──▶ CLOACA', notes: 'Notice Chickens excrete semi-solid white Uric Acid paste mixed directly with droppings inside the Cloaca—NEVER liquid urinary bladders!' },
    ],
    sections: [
      {
        heading: 'Inside the Four-Chamber Ruminant Stomach & Bloat Prevention',
        paragraphs: [
          'Every abattoir visit lets students recognize the four classic ruminant chambers instantly by their distinctive inner linings! 1) Rumen ("towel/rough shaki") boasts dense velvety projections absorbing Volatile Fatty Acids straight into blood; 2) Reticulum wears a raised 6-sided honeycomb mesh trapping stones/nails—notice why cows must NEVER graze over construction wire scrap ("Hardware Disease" punctures right through the diaphragm wall toward the heart!); 3) Omasum presses sheets like thick book pages absorbing water; 4) Abomasum glistens smooth with acid folds!',
          'Watch out for two fatal ruminant digestive emergencies: 1) Pasture Bloat (Tympany) strikes when hungry cows gorge on lush wet young legumes (fresh alfalfa/clover/centrosema) that trap foamy gas bubbles faster than the cow can belch—swelling the LEFT flank tight like a drum until lungs suffocate unless eased gently with a stomach tube or trochar/cannula vet puncture! 2) Remember Newborn Calves/Kids/Lambs operate functionally like Monogastrics for the first 3 weeks: sucking warm milk closes a muscular "Oesophageal Groove" sliding milk straight past the tiny unused rumen directly into the Abomasum so milk does not rot sour inside the rumen!',
        ],
      },
      {
        heading: 'Avian Poultry Digestion & Monogastric Pig Tract Highlights',
        paragraphs: [
          'Because birds evolved ultra-light bodies for flight, chickens traded heavy jaws and molars for a lightweight horny Beak and moved grinding right down near their centre of gravity inside the Muscular Gizzard! After food moistens in the Crop and picks up digestive HCl/pepsin inside the soft Proventriculus, thick twin muscles of the Gizzard grind whole corn kernels rapidly between sharp insoluble granite grit pebbles—which is why confined battery-cage layers fed coarse grains MUST receive insoluble grit (or properly ground mash)!',
          'Downstream, birds possess TWO blind Caeca pouches digesting trace fibre and absorbing water before wastes meet kidney white uric-acid crystals inside the common Cloaca! Compare that cleanly with a Pig’s monogastric system: simple strong jaw teeth chew thoroughly with salivary amylase, a single glandular stomach digests proteins, a long small intestine absorbs nutrients cleanly, and a modest caecum/colon completes simple water recovery.',
        ],
      },
    ],
    typesList: [
      { name: 'Ruminant Chambers (R-R-O-A)', description: 'Rumen (fermentation), Reticulum (honeycomb/cud/wire trap), Omasum (water press), Abomasum (true acid).', example: 'Newborn calf Oesophageal Groove bypasses Rumen straight to Abomasum!' },
      { name: 'Avian Specialized Organs', description: 'Beak, Crop, Proventriculus (glandular), Gizzard (grit mill), twin Caeca, Cloaca.', example: 'Poultry urine exits as white chalky uric-acid paste capping faeces.' },
      { name: 'Monogastric Pig & Hindgut Rabbit', description: 'Single stomach + pig short caecum vs rabbit gigantic microbial caecum.', example: 'Pigs absorb concentrated starch/soy fast without bloat risk.' },
    ],
    characteristics: [
      'Rumen holds ~80% of adult bovine stomach capacity and operates strictly anaerobically (~39 °C).',
      'Retaining wire/nails in the Reticulum risks fatal traumatic pericarditis ("Hardware Disease").',
      'Chickens rely on swallowed insoluble Grit inside the muscular Gizzard to pulverize seeds.',
      'Poultry lack a urinary bladder, excreting solid white uric acid mixed straight with faeces in the Cloaca.',
    ],
    advantages: [
      'Symbiotic rumen bacteria build essential amino acids and ALL B-vitamins even from low-protein hay.',
      'Suckling calf Oesophageal Groove skips fermentation cleanly so milk proteins digest intact.',
      'Crop storage lets free-range hens pack food rapidly into safe storage and digest calmly on roosts.',
    ],
    disadvantages: [
      'Lush wet legume pastures spark foamy Rumen Bloat that kills unattended cattle rapidly.',
      'Caged chickens kept on hard whole corn without Gizzard grit suffer poor feed digestion.',
      'Impacted dry straw or long tangled feathers can block poultry Crops ("Sour / Impacted Crop").',
    ],
    table: {
      title: 'Ruminant vs Poultry Digestive Organ Functional Equivalences',
      headers: ['Digestive Function', 'Ruminant (Cow / Goat)', 'Avian Poultry (Chicken)', 'Monogastric (Pig)'],
      rows: [
        ['Physical Grinding', 'Molars + Cud Re-chewing', 'Muscular Gizzard + Granite Grit', 'Complete Molar/Incisor Teeth'],
        ['Initial Storage/Soak', 'Rumen + Reticulum', 'Thin-walled Crop Pouch', 'Simple Stomach Fundus'],
        ['Microbial Cellulose Vat', 'Massive Rumen (~80% stomach)', 'Minimal (Twin small Caeca)', 'Minimal (Large intestine slight)'],
        ['True Acid/Pepsin Stomach', 'Abomasum (4th Chamber)', 'Proventriculus (before Gizzard!)', 'Single Glandular Stomach'],
        ['Nitrogen Waste Exit', 'Separate Bladder (Liquid Urea)', 'Common Cloaca (White Uric Acid!)', 'Separate Bladder (Liquid Urea)'],
      ],
    },
    diagram: {
      title: 'Poultry Digestive Highway (Beak to Cloaca)',
      ascii:
        '  Beak ──▶ [CROP (Soak)] ──▶ [PROVENTRICULUS (Acid)] ──▶ [GIZZARD (Grit Mill!)]\n' +
        '                                                                  │\n' +
        '  CLOACA (Exit) ◀── [Twin CAECA] ◀── [Small Intestine (Villi Absorb!)]',
      description: 'Sequential compartments replacing jaws/teeth with Crop softening, Proventriculus acid, and Gizzard grinding.',
    },
    workedExamples: [
      {
        problem: 'A goat herdsman loses two does within 3 hours after turning an empty hungry herd directly onto rain-soaked fresh Centrosema legume pasture at dawn. Notice BOTH left-side flanks swollen rock-hard like tight drums! Diagnose the emergency and state two immediate preventive measures.',
        steps: [
          'Diagnosis: Acute Frothy PASTURE BLOAT (Tympany) — hungry goats gorged wet fermenting legume protein creating stable foam inside the Rumen that trapped methane/CO₂ gas faster than belching could vent, pressing against the diaphragm and suffocating breathing!',
          'Prevention: 1) Feed dry coarse hay/straw FIRST before turning stock out onto lush legumes; 2) Wait until morning dew dries off pastures before grazing!',
          'Emergency Relief: Administer anti-foaming oil/poloxalene orally or call vet immediately for stomach-tube/left-flank trochar gas release!',
        ],
        answer: 'Acute Frothy Pasture Bloat; prevent by feeding dry hay first and waiting until morning dew dries off legume pastures.',
      },
      {
        problem: 'Why does a 5-day-old White Fulani calf drinking warm cow milk from a bucket NOT suffer soured fermented milk rotting inside its Rumen?',
        steps: [
          'Sucking reflex triggers closure of the muscular OESOPHAGEAL GROOVE, folding a smooth bypass pipe straight from oesophagus across the tiny un-developed Rumen/Reticulum directly into the acid Abomasum where Rennin curdles milk cleanly!',
        ],
        answer: 'The Oesophageal Groove reflex bypasses the immature rumen, routing milk straight into the acidic Abomasum.',
      },
    ],
    keyPoints: [
      'Ruminant stomach chambers in exact order: Rumen → Reticulum → Omasum → Abomasum (true acid stomach).',
      'Rumen bacteria ferment cellulose into VFAs and synthesize amino acids + B-vitamins; Reticulum catches wires.',
      'Young calves bypass the rumen via the muscular Oesophageal Groove straight into the Abomasum.',
      'Poultry use Crop (storage), Proventriculus (acid/enzymes), Gizzard + Grit (grinding), Twin Caeca, and Cloaca.',
      'Prevent fatal Rumen Bloat by feeding dry hay before wet lush legume grazing.',
    ],
    topicSummary:
      'Comparing the four-chamber Ruminant plant-fermentation system, Avian beak-crop-gizzard tract, and Monogastric pig tract explains exact livestock diet needs and digestive disorders like Bloat.',
    practiceQuestions: [
      { question: 'List the four compartments of a cow’s stomach in exact anatomical flow order and identify which one is the "True Stomach".', answer: '1) Rumen, 2) Reticulum, 3) Omasum, 4) Abomasum — the Abomasum is the true glandular acid/enzyme stomach.', explanation: 'R-R-O-A order is essential exam knowledge.' },
      { question: 'Why is the Reticulum famously called the "Honeycomb" stomach, and what farm danger does it trap?', answer: 'Its inner lining forms a 6-sided honeycomb grid that traps swallowed heavy wires/nails ("Hardware Disease") before they puncture forward toward the heart.', explanation: 'Clear metallic litter off grazing paddocks cleanly!' },
      { question: 'Compare the functions of the poultry Proventriculus and Gizzard.', answer: 'The Proventriculus secretes hydrochloric acid and pepsin chemically; the thick muscular Gizzard grinds whole grains mechanically using swallowed granite grit.', explanation: 'Together they match mammalian teeth + stomach.' },
      { question: 'Explain the role of the Oesophageal Groove in a newborn lamb or calf.', answer: 'A muscular fold reflexively forming a bypass tube during milk suckling so milk flows directly into the Abomasum instead of fermenting sour inside the rumen.', explanation: 'Gradually relaxes as solid grass grazing develops the rumen.' },
      { question: 'What is the white chalky cap visible atop normal chicken droppings inside a coop?', answer: 'Semi-solid Uric Acid excreted from avian kidneys directly into the shared Cloaca chamber.', explanation: 'Birds conserve water cleanly without heavy liquid urine bladders.' },
      { question: 'How does feeding a small bale of dry hay BEFORE releasing cattle onto dewy green clover prevent fatal Bloat?', answer: 'Dry roughage partially fills the rumen and stimulates protective saliva buffering & slow eructation (belching), stopping rapid frothy gas foam buildup.', explanation: 'Simple management saves prize dairy cows.' },
    ],
  },
  {
    id: 'sss-animal-husb-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'First Term',
    order: 4,
    title: 'Reproductive System & Cycles',
    summary:
      'Anatomy & physiology of male (testes, epididymis, vas deferens, accessory glands, penis) and female (ovaries, infundibulum/oviduct fertilization site, uterus, cervix, vagina) livestock organs, Avian oviduct assembly (yolk → albumen magnum → shell membranes isthmus → hard calcite shell uterus!), Oestrus ("Heat") signs & cycles, Mating, Gestation lengths, Parturition, and Artificial Insemination.',
    readMinutes: 17,
    notes: [],
    introduction:
      'A sterile farm produces zero calves, zero piglets, and zero morning eggs! Mastering animal reproduction turns slow hit-and-miss breeding into predictable herd growth: spotting the subtle 18-hour standing-heat window ("Oestrus") in a dairy cow, knowing why a bull’s testes hang cleanly outside the body cavity to protect delicate sperm temperature, and watching how a laying hen wraps one golden yolk in egg white, twin membranes, and a hard calcite shell along her ~25-hour oviduct assembly line!',
    definitions: [
      { term: 'Oestrus ("Heat Period")', meaning: 'Recurring sexually receptive window in mature non-pregnant female mammals when ovulation occurs and the female stands willingly to be mounted by a male (standing reflex!).' },
      { term: 'Ovulation vs Fertilization Site', meaning: 'Ovulation releases mature ova from the Ovary; true Fertilization takes place high up inside the OVIDUCT (Fallopian tube), NOT down inside the uterus!' },
      { term: 'Scrotal Thermoregulation', meaning: 'Because mammalian sperm formation dies at high core body temperature (~38.5 °C), the muscular Scrotum lowers testes outward in heat and pulls closer in cold to maintain ~2–4 °C cooler!' },
      { term: 'Gestation vs Incubation Period', meaning: 'Gestation is internal pregnancy duration from conception to birth (Cow ~280 days, Sow ~114 days ["3m-3w-3d"!], Ewe/Doe ~150 days, Rabbit ~31 days); Incubation is external egg hatching period (Chicken 21 days, Duck/Turkey 28 days!).' },
      { term: 'Parturition & Colostrum', meaning: 'Parturition is the act of giving birth (Calving, Lambing, Kidding, Farrowing, Kindling); Colostrum is the thick golden "first milk" produced ~3 days post-birth packed with life-saving maternal Immunoglobulin antibodies!' },
    ],
    formulas: [
      { label: 'Classic Livestock Gestation Memory Mnemonics', expression: '• Sow (Pig): "3 Months, 3 Weeks, 3 Days" = ~114 Days!\n• Doe (Goat) / Ewe (Sheep): ~150 Days (5 Months)\n• Cow (Cattle): ~280–283 Days (~9 Months)\n• Rabbit Doe: ~30–31 Days (1 Month)  |  Hen Incubation: 21 Days!', notes: 'Knowing exact expected birth dates lets farmers move pregnant mothers into clean dry farrowing/calving pens 1 week early!' },
      { label: 'AM–PM Rule for Artificial Insemination Timing', expression: 'Cow spotted in Standing Heat in MORNING ──▶ Inseminate THAT EVENING!\nCow spotted in Heat in EVENING ──▶ Inseminate NEXT MORNING! (Catches ovulation cleanly ~12h post-heat!)', notes: 'Because cow ovulation happens ~10–14 hours AFTER standing heat ends, timing AI right catches fresh eggs cleanly!' },
    ],
    sections: [
      {
        heading: 'Male & Female Mammalian Organs, Heat Detection & Parturition',
        paragraphs: [
          'In male mammals, paired Testes inside the cooling Scrotum manufacture spermatozoa (stimulated by FSH) and male Testosterone (Leydig cells) giving bulls thick necks and libido; sperm mature inside the coiled Epididymis, travel up the Vas Deferens, pick up nourishing fluid from Seminal Vesicles, Prostate, and Cowper’s glands, and exit during mating. Cryptorchid males whose testes stay trapped inside the hot abdomen remain sterile due to heat-damaged sperm!',
          'In females, Oestrogen triggers crisp signs of Oestrus ("Heat"): restlessness, bawling, swollen red vulva, clear stringy cervical mucus drip, mounting herd mates, and—the #1 decisive sign—standing stone-still when mounted ("Standing Heat"!). Once fertilized cleanly inside the Oviduct, Progesterone from the Corpus Luteum locks the Cervix shut with a mucus plug to protect pregnancy until Oxytocin + Prostaglandins launch strong uterine contractions at Parturition! ALWAYS ensure newborns suckle Colostrum within the first 2–6 hours while infant gut pores still absorb giant maternal antibodies whole!',
        ],
      },
      {
        heading: 'Avian Hen Reproductive Assembly Line (24–26 Hours Per Egg!)',
        paragraphs: [
          'Unlike mammals, a hen carries ONLY ONE functional Left Ovary (the right regresses at hatching so flying stays light!) holding thousands of golden yolks! At ovulation, a yolk drops into the Infundibulum (fertilization site if mated within ~2 weeks—roosters are NOT needed for hens to lay daily unfertilized table eggs!).',
          'Watch the amazing 25-hour factory line downstream: 1) MAGNUM (~3 hrs) wraps thick clear albumen egg-white layers around the yolk; 2) ISTHMUS (~1.25 hrs) weaves two tough inner & outer keratin shell membranes; 3) UTERUS / SHELL GLAND (~20 hrs!) deposits solid Calcium Carbonate (CaCO₃) crystal shells + brown pigment—explaining why laying hens burn HUGE dietary Oyster-Shell/Limestone Calcium! 4) VAGINA + CLOACA rotate the egg blunt-end-first cleanly with protective "bloom" cuticle!',
        ],
      },
    ],
    typesList: [
      { name: 'Oestrus Cycle (Polyestrous)', description: 'Pro-oestrus (follicle grows) → Oestrus (standing heat) → Met-oestrus (ovulation/CL) → Di-oestrus (progesterone wait).', example: 'Cattle, goats, sheep & pigs cycle roughly every 18–21 days!' },
      { name: 'Parturition Terms by Species', description: 'Cow=Calving, Sheep=Lambing, Goat=Kidding, Pig=Farrowing, Rabbit=Kindling.', example: 'Always ensure Colostrum intake within 6 hours of birth!' },
      { name: 'Avian Oviduct Sections', description: 'Infundibulum (fertilization) → Magnum (albumen) → Isthmus (membranes) → Shell Gland/Uterus (20h CaCO₃ shell!).', example: 'Calcium deficiency triggers soft shell-less rubbery eggs!' },
    ],
    characteristics: [
      'Fertilization ALWAYS takes place inside the Oviduct (Fallopian tube / Infundibulum), never the Uterus.',
      'Progesterone maintains pregnancy; Oxytocin drives birth contractions and milk let-down.',
      'Colostrum antibodies can ONLY cross newborn calf/piglet gut walls intact during the first ~12–24 hours!',
      'Hens lay table eggs regularly WITHOUT any cock present; cocks are needed ONLY for fertile hatching eggs!',
    ],
    advantages: [
      'Accurate heat detection raises herd conception rates and shortens costly non-milking dry months.',
      'Ensuring timely Colostrum slashes newborn calf, lamb, and piglet scouring deaths sharply.',
      'Recording service dates calculates exact calving/farrowing due dates cleanly for creep-pen setup.',
    ],
    disadvantages: [
      'Missed silent heat cycles cost dairy farmers 21 lost days per cow every missed cycle!',
      'Retaining one or both testes inside the abdomen ("cryptorchidism") causes heat-induced male sterility.',
      'Feeding laying hens low-calcium diets strips hen leg bones brittle ("cage layer fatigue") and yields cracked shells.',
    ],
    table: {
      title: 'Reproductive Benchmarks Across Common Farm Livestock',
      headers: ['Animal', 'Heat Cycle Length', 'Duration of Heat', 'Gestation / Incubation', 'Birth Term'],
      rows: [
        ['Cattle (Cow)', '21 days', '12–24 hours (short!)', '~280–283 days', 'Calving'],
        ['Goat (Doe)', '19–21 days', '24–36 hours', '~150 days', 'Kidding'],
        ['Sheep (Ewe)', '17 days', '24–36 hours', '~150 days', 'Lambing'],
        ['Pig (Sow)', '21 days', '48–60 hours', '~114 days (3m 3w 3d)', 'Farrowing'],
        ['Chicken (Hen)', 'Ovulates ~25 hrs', 'No heat cycle', '21 days incubation', 'Hatching'],
      ],
    },
    diagram: {
      title: '25-Hour Avian Oviduct Egg Assembly Line',
      ascii:
        '  Left Ovary ──▶ [Infundibulum (15m: Fertilization)] ──▶ [Magnum (3h: Thick Albumen!)]\n' +
        '                                                                  │\n' +
        '  Cloaca Exit ◀── [Shell Gland / Uterus (20h: CaCO₃ Shell!)] ◀── [Isthmus (1.25h: Shell Membranes)]',
      description: 'Sequential transformation of an ovulated yolk into a hard-shelled table or fertile egg.',
    },
    workedExamples: [
      {
        problem: 'A Large White sow is mated cleanly on March 1st. Estimate her exact expected Farrowing date using the 114-day gestation rule (take March = 31 days, April = 30 days, May = 31 days, June = 30 days).',
        steps: [
          'Remaining days in March after March 1 = 31 − 1 = 30 days.',
          'Add April (30 days) → 30 + 30 = 60 days.',
          'Add May (31 days) → 60 + 31 = 91 days.',
          'Remaining days needed in June = 114 − 91 = 23 days → Expected Farrowing = June 23!',
          '(Quick check with "3 months, 3 weeks, 3 days": March 1 + 3 mo = June 1 + 21d + 3d = June 25—within exact ±2-day birth window!)',
        ],
        answer: 'Expected Farrowing Date: ~June 23 (prepare clean warm creep box by June 18!).',
      },
      {
        problem: 'A farmer notices three out of five eggs laid yesterday by young layers had papery soft, shell-less membranes—while two broke easily. Pinpoint BOTH the failing avian organ section and the missing ration mineral.',
        steps: [
          'Organ failing: The UTERUS (Shell Gland), where eggs normally stay ~20 hours collecting solid Calcium Carbonate (CaCO₃) crystals.',
          'Missing Nutrient: Dietary CALCIUM (supplement cleanly with crushed Oyster Shell or Limestone grit plus Vitamin D₃)!',
        ],
        answer: 'Shell Gland (Uterus) lacked dietary Calcium (and/or Vit D₃); supplement layers immediately with crushed oyster shell/limestone.',
      },
    ],
    keyPoints: [
      'Scrotal muscles regulate testes ~2–4 °C cooler than core body heat to keep sperm alive.',
      'Fertilization happens inside the Oviduct/Infundibulum; Progesterone protects uterine pregnancy.',
      'Stand-still mounting reflex + clear mucus drip confirm active Oestrus ("Standing Heat").',
      'Always feed newborn calves, lambs, kids, and piglets golden Colostrum within 6 hours of birth for immunity.',
      'Hen oviduct assembly: Infundibulum → Magnum (albumen) → Isthmus (membranes) → Shell Gland/Uterus (CaCO₃ shell).',
    ],
    topicSummary:
      'Understanding male thermoregulation, the ~21-day oestrus heat window, exact species gestation milestones, colostrum immunity, and the avian oviduct unlocks reliable herd reproduction.',
    practiceQuestions: [
      { question: 'Why must mammalian testes descend cleanly outside the abdomen into the scrotal sac?', answer: 'Because healthy spermatogenesis fails at high core abdominal heat—the scrotum cools testes 2–4 °C below body temperature.', explanation: 'Undescended cryptorchid males are sterile.' },
      { question: 'Name FOUR reliable outward signs showing a dairy cow is actively on Heat (Oestrus).', answer: '1) Standing stone-still when mounted by others ("standing reflex"); 2) Clear stringy mucus discharge from a swollen red vulva; 3) Loud restless bellowing & mounting herd-mates; 4) Sharp brief dip in morning milk yield.', explanation: 'Catching the ~18-hr heat window prevents 21 wasted days.' },
      { question: 'In which exact segment of the female reproductive tract does sperm meet and fertilize the egg?', answer: 'The upper Oviduct (Fallopian tube; Infundibulum in poultry)—NOT the uterus.', explanation: 'Embryo travels down to implant in the uterus afterward.' },
      { question: 'State two vital reasons newborn piglets and calves MUST drink Colostrum during their first hours of life.', answer: '1) Transfers life-saving ready-made maternal Immunoglobulin antibodies before gut closure; 2) Supplies rich Vitamin A/energy and acts as a gentle laxative clearing dark meconium!', explanation: 'Drastically lowers newborn mortality.' },
      { question: 'Where in the hen’s oviduct are: (a) egg-white albumen added, and (b) hard calcium carbonate shell deposited?', answer: '(a) Thick albumen is secreted in the MAGNUM; (b) Hard CaCO₃ shell is deposited over ~20 hours in the UTERUS (Shell Gland).', explanation: 'Memory aid: M=Magnum (more white), U=Uterus (shell coat).' },
      { question: 'A Red Sokoto doe was served on April 10th (gestation 150 days). Roughly which month and week should the herdsman prepare her kidding pen?', answer: 'April (20d rem) + May (31) + June (30) + July (31) + Aug (31) = 143 → Early September (~Sept 7)!', explanation: '5 months exact calendar guide.' },
    ],
  },
  {
    id: 'sss-animal-husb-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'First Term',
    order: 5,
    title: 'Breeds of Cattle, Goats & Sheep',
    summary:
      'Indigenous & exotic Nigerian ruminant profiles: Humped Zebu Cattle (White Fulani/Bunaji, Sokoto Gudali, Red Bororo/Rahaji, Adamawa Gudali) vs Humpless Trypanotolerant Cattle (N’Dama, Muturu, Keteku) vs Exotic Dairy/Beef (Friesian, Jersey, Brahman); Goat breeds (Red Sokoto/Maradi, Sahelian, West African Dwarf); Sheep breeds (Balami, Uda, Yankasa, West African Dwarf) — matching conformation, coat, horns, horns/milk/skin traits, and ecology.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Walk through Bodija Cattle Market in Ibadan or Sokoto Kara Market and you immediately spot towering white lyre-horned Bunaji bulls standing beside muscular humpless N’Dama cattle, fiery chestnut Red Sokoto goats, and giant black-and-white bicoloured Uda rams! Every Nigerian ruminant breed carries centuries of evolutionary adaptation etched directly into its coat colour, hump size, ear droop, and disease tolerance!',
    definitions: [
      { term: 'Zebu Cattle (Bos indicus — Humped)', meaning: 'Large savannah-adapted cattle bearing prominent fatty shoulder humps, loose skin dewlaps, and heat tolerance—including White Fulani (Bunaji), Sokoto Gudali, and Red Bororo.' },
      { term: 'Trypanotolerant Cattle (Bos taurus — Humpless)', meaning: 'Compact, sturdy, humpless forest cattle carrying natural genetic tolerance to tsetse-transmitted Trypanosomiasis—notably N’Dama (golden-fawn, imported from Guinea) and dwarf black-piebald Muturu!' },
      { term: 'Red Sokoto (Maradi) Goat', meaning: 'Uniform glossy chestnut-red northern Nigerian goat famous globally for yielding the world’s finest Moroccan tannery leather alongside tender meat and twin kids.' },
      { term: 'West African Dwarf (WAD) Goat & Sheep', meaning: 'Compact short-legged southern rainforest breeds thriving in humid bush—famed for natural trypanotolerance and high multiple births (twins/triplets common!).' },
      { term: 'Uda, Balami & Yankasa Sheep', meaning: 'Northern savannah hair sheep: giant all-white long-legged BALAMI (biggest Nigerian sheep!); split black-front/white-rear UDA; white black-eye/ear-patch YANKASA (most populous Nigerian sheep!).' },
    ],
    formulas: [
      { label: 'Instant Nigerian Cattle Identification Triplet', expression: '• White Coat + Lyre Horns + Hump = WHITE FULANI (Bunaji — Nigeria’s #1 Dual Milk/Beef Zebu!)\n• Cream/Grey + Short Horns + Deep Dewlap + Heavy Milk = SOKOTO GUDALI (Bokoloji!)\n• Dark Cherry Red + Massive Wide Horns = RED BORORO (Rahaji — Fierce hardy nomad!)\n• Golden Fawn + NO Hump + Forest Safe = N’DAMA  |  Tiny Black/Pied + NO Hump = MUTURU!', notes: 'Zero guesswork—just checking Hump + Coat + Horn shape identifies any cattle breed on sight!' },
      { label: 'Four Sheep Breeds Spot-Check', expression: '• Giant All-White + Roman Nose = BALAMI\n• Half Black/Brown Front + Half White Rear = UDA (clean vertical split!)\n• White + Black Rings on Eyes/Ears = YANKASA\n• Compact Dwarf + Humid Bush Hardy = WAD SHEEP', notes: 'Easy mnemonic: UDA = half-and-half split; YANKASA = black sunglasses around eyes!' },
    ],
    sections: [
      {
        heading: 'Savannah Zebu vs Forest Trypanotolerant & Exotic Cattle',
        paragraphs: [
          'White Fulani (Bunaji) makes up nearly half of Nigeria’s entire national cattle herd—prized for balanced beef, steady ~4–6 L/day indigenous milk, docility at the plough, and heat hardiness! Sokoto Gudali stands deeper-bodied and calm with short pendulous horns/dewlap, making it West Africa’s finest local milk-and-beef producer, whereas huge mahogany-red wide-horned Red Bororo marches ruggedly across arid Sahel trails.',
          'South of the Niger–Benue trough where tsetse flies transmit lethal Nagana (Trypanosomiasis), hump-less compact N’Dama (muscular golden beef/work) and tiny shiny-black Muturu survive cleanly without constant trypanocide injections! Meanwhile, temperate EXOTIC dairy champions like black-and-white Holstein Friesian (25–35+ L milk/day in cool Jos Plateau!) and rich-butterfat Jersey are crossbred cleanly onto hardy Bunaji cows ("F1 crosses") to combine high milk yield with tropical tick/heat resilience.',
        ],
      },
      {
        heading: 'Nigerian Goat and Sheep Breeds: Leather, Twinning & Meat Champions',
        paragraphs: [
          'Goats outnumber cattle in Nigerian backyards for good reason: low entry cost, fast 150-day kidding, and wide shrub-browsing versatility! Three native goat breeds dominate: 1) Red Sokoto (Maradi)—uniform glossy red mahogany coat, supreme Moroccan-grade glove/shoe leather, high twinning; 2) Sahel (Desert)—tall slender long-legged speckled white/black/brown goat with dangling ears browsing semi-arid acacia thorns; 3) West African Dwarf (WAD)—stocky short-legged black/brown/pied southern goat thriving on kitchen peels and cassava leaves with strong trypanotolerance!',
          'Similarly, Nigeria keeps hair-coat tropical Sheep (NO wool shearing needed in tropical heat!): Balami (tall white ram prized for Sallah festival weights!), Uda (dramatic 50/50 split black-or-brown forequarters + snowy-white hindquarters!), Yankasa (all-white carrying distinctive black patches around eyes, ears & muzzle—highest overall sheep population!), and hardy little WAD Sheep across southern rainforest compounds.',
        ],
      },
    ],
    typesList: [
      { name: 'Savannah Zebu Cattle', description: 'White Fulani, Sokoto Gudali, Red Bororo, Adamawa Gudali.', example: 'Humped heat-hardy breeds powering savannah beef & dairy.' },
      { name: 'Humpless Forest & Exotic Crosses', description: 'N’Dama, Muturu, Keteku + Friesian/Jersey crossbreds.', example: 'Friesian × Bunaji F1 thrives on Jos Plateau dairy farms.' },
      { name: 'Goats (Sokoto Red/Sahel/WAD) & Sheep (Balami/Uda/Yankasa/WAD)', description: 'High twinning goats and festive savannah hair sheep.', example: 'Uda bicolour rams & Red Sokoto leather goats.' },
    ],
    characteristics: [
      'True Zebu cattle bear prominent humps & loose dewlaps aiding tropical heat dissipation.',
      'N’Dama and Muturu cattle lack humps and possess natural genetic tolerance to Trypanosomiasis.',
      'Nigerian sheep grow short sleek hair coats adapted to tropical heat rather than heavy temperate wool.',
      'Red Sokoto goats deliver superior fine-grained leather hides while WAD goats excel in southern twinning.',
    ],
    advantages: [
      'Indigenous breeds survive fierce tropical sun, coarse dry grass, and local ticks far better than pure imports.',
      'Crossbreeding high-yielding Holstein Friesian bulls onto local Bunaji cows boosts milk yields safely 3–4×!',
      'West African Dwarf goats and sheep thrive cleanly in tiny backyard village pens with low mortality.',
    ],
    disadvantages: [
      'Pure imported European Friesian cattle suffer rapid heat stress, tick fevers, and starvation unless intensively cooled & fed.',
      'Pure Zebu cattle sicken and die swiftly inside southern tsetse fly belts without veterinary drugs.',
      'Small WAD cattle (Muturu) produce modest carcass weights compared with massive Gudali/Balami carcasses.',
    ],
    table: {
      title: 'Quick Identification Guide: Nigerian Cattle, Goats & Sheep',
      headers: ['Species', 'Breed Name', 'Instant Visual Marker', 'Ecological Niche & Top Trait'],
      rows: [
        ['Cattle', 'White Fulani (Bunaji)', 'White coat, medium/tall lyre horns, hump', 'Savannah — #1 dual beef/milk/work Zebu'],
        ['Cattle', 'Sokoto Gudali', 'Cream/dun/grey, deep dewlap, short/stub horns', 'NW Savannah — Top local milk & placid beef'],
        ['Cattle', 'N’Dama / Muturu', 'Humpless! Golden fawn (N’Dama) / tiny black (Muturu)', 'Humid Forest — Trypanotolerant beef!'],
        ['Goat', 'Red Sokoto (Maradi)', 'Uniform shiny chestnut-red coat, upright ears', 'North — #1 world-class fine leather & twin kits'],
        ['Goat', 'West African Dwarf (WAD)', 'Short stubby legs, compact black/brown/pied', 'South Forest — High twinning, trypanotolerant!'],
        ['Sheep', 'Uda / Balami / Yankasa', 'Uda = 50% black/50% white; Yankasa = black eye rings', 'North Savannah — Heavy festive mutton rams'],
      ],
    },
    diagram: {
      title: 'North-to-South Nigerian Livestock Adaptation Belt',
      ascii:
        '  [SAHEL / SAVANNAH NORTH]  ──▶  Zebu (Bunaji, Gudali), Red Sokoto, Sahel, Balami, Uda\n' +
        '  [TRANSITION MIDDLE BELT]  ──▶  Keteku (Zebu × Muturu cross!), Yankasa, Plateau Friesian F1\n' +
        '  [HUMID FOREST SOUTH]      ──▶  N’Dama, Muturu Cattle, WAD Goat & WAD Sheep (Tsetse Safe!)',
      description: 'Geographical gradient linking breed hump/trypanotolerance directly to rainfall and tsetse belts.',
    },
    workedExamples: [
      {
        problem: 'A progressive dairy farm near Vom on the cool Jos Plateau wants 15+ litres of milk/cow/day WITHOUT watching expensive pure imported Holstein-Friesian cows die from tropical Babesia tick fever. Recommend the smartest breeding strategy.',
        steps: [
          'Crossbreeding (Grading up gently to 50% F1 or 75% exotic blood)!',
          'Inseminate hardy local White Fulani (Bunaji) or Sokoto Gudali cows with imported frozen Holstein-Friesian or Jersey semen!',
          'The F1 crossbred daughters inherit high milk-producing genes from the Friesian sire AND heat-tick disease tolerance from the Bunaji dam—yielding 10–15 L/day sustainably!',
        ],
        answer: 'Crossbreed hardy local White Fulani/Sokoto Gudali dams with Friesian/Jersey AI semen to produce resilient high-milk F1 cows.',
      },
      {
        problem: 'Identify each animal immediately from field descriptions: (a) Tall white sheep with a curved Roman nose and long lop ears; (b) Split jet-black front half / snowy-white rear half sheep; (c) Small stocky chestnut/black rainforest goat raising triplets.',
        steps: [
          '(a) Balami (largest Nigerian savannah white sheep with arched Roman profile).',
          '(b) Uda (unmistakable 50/50 split front black & rear white coat).',
          '(c) West African Dwarf (WAD) goat.',
        ],
        answer: '(a) Balami; (b) Uda; (c) West African Dwarf (WAD) goat.',
      },
    ],
    keyPoints: [
      'Zebu cattle (White Fulani, Sokoto Gudali, Red Bororo) carry prominent humps and savannah heat tolerance.',
      'Humpless N’Dama and Muturu cattle plus WAD goats/sheep hold strong genetic tolerance to tsetse Trypanosomiasis.',
      'Crossbreeding Friesian/Jersey dairy sires onto Bunaji/Gudali dams balances milk yield with tropical survival.',
      'Red Sokoto goats yield premier fine Moroccan leather; Balami, Uda, and Yankasa are Nigeria’s major savannah hair sheep.',
      'Nigerian indigenous sheep bear sleek tropical hair coats rather than woolly fleece.',
    ],
    topicSummary:
      'Nigeria’s rich ruminant heritage balances savannah Zebu milk/beef giants, trypanotolerant forest N’Dama/WAD breeds, world-renowned Red Sokoto skins, and prolific festive savannah hair sheep.',
    practiceQuestions: [
      { question: 'Distinguish White Fulani (Bunaji) from N’Dama cattle by physical anatomy and disease adaptation.', answer: 'White Fulani is a white Zebu with a prominent shoulder hump and lyre horns suited to tsetse-free savannahs; N’Dama is a golden-brown HUMLESS compact breed tolerant to rainforest tsetse Trypanosomiasis.', explanation: 'Hump vs humpless reflects Bos indicus vs Bos taurus roots.' },
      { question: 'Why is the Sokoto Gudali highly valued among indigenous Nigerian cattle breeds?', answer: 'Calm placid temperament, rapid beef weight gain, and the highest natural milk potential among local Zebu cattle.', explanation: 'Ideal foundation stock for dairy upgrading.' },
      { question: 'Identify the exact coat pattern separating an Uda sheep cleanly from a Yankasa sheep.', answer: 'Uda sheep display a clean vertical 50/50 split (black or brown front half, white hindquarters); Yankasa are all-white with neat black markings solely around eyes, ears, and muzzle.', explanation: 'Yankasa is also Nigeria’s most widespread sheep breed.' },
      { question: 'Give two major production advantages of the West African Dwarf (WAD) goat for southern Nigerian households.', answer: 'Strong natural resistance to humid rainforest Trypanosomiasis plus high reproductive prolificacy (frequent twins and triplets)!', explanation: 'Thriftily browses household and farm foliage.' },
      { question: 'Why do Nigerian sheep breeds grow smooth short hair instead of thick woolly fleece?', answer: 'Dense wool traps humid tropical heat and parasites, causing severe heat exhaustion—sleek hair sheds excess heat smoothly.', explanation: 'Pure wool breeds struggle in lowland tropics.' },
      { question: 'What is "Keteku" cattle?', answer: 'A stabilized indigenous intermediate crossbred (typically White Fulani Zebu × humpless Muturu/N’Dama) flourishing across Nigeria’s middle-belt savannah-forest transition zone.', explanation: 'Bridges size with partial tsetse resilience.' },
    ],
  },
  {
    id: 'sss-animal-husb-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'First Term',
    order: 6,
    title: 'Poultry & Pig Breeds in Nigeria',
    summary:
      'Poultry species & commercial genetics: Light Egg-Laying Breeds (White Leghorn, Isa Brown, Lohmann Brown — >300 eggs/yr, non-broody!), Heavy Fast Meat Broilers (Cobb 500, Ross 308, Arbor Acres — ~2 kg in 5–6 weeks!), Dual-Purpose/Indigenous Chickens (Rhode Island Red, Plymouth Rock, Noiler, Fulani/Yoruba local hen), Turkeys/Ducks/Guinea Fowl; plus Major Exotic/Local Pig Breeds (Large White, Landrace, Duroc, Hampshire, West African Local Pig).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Put a day-old Ross 308 Broiler chick beside an Isa Brown Layer chick on Day 1 and both look like fluffy little chicks—yet just six weeks later, the Broiler tips 2.2 kg ready for roasting while the slender Layer saves every gram of feed toward laying 300+ golden eggs a year! Just like chickens split cleanly into fast meat specialists and egg marathons, Nigerian piggeries pair prolific snowy-white Large White sows with muscular red Durocs and hardy local breeds!',
    definitions: [
      { term: 'Egg-Laying Breeds ("Layers")', meaning: 'Lightweight, active, non-broody hens bred specifically for maximum ~300–320 eggs/year on low feed per egg—e.g. White Leghorn (white eggs) and commercial Brown hybrids (Isa Brown, Lohmann Brown, Bovan Nera).' },
      { term: 'Meat Breeds ("Broilers")', meaning: 'Broad-breasted, fast-growing hybrids bred purely for rapid muscle conversion (~2.0 kg live weight in 5–7 weeks at FCR ~1.6–1.8!)—e.g. Cobb 500, Ross 308, Arbor Acres.' },
      { term: 'Dual-Purpose & Noiler Birds', meaning: 'Medium-weight birds giving good eggs (~180–220/yr) PLUS decent meat carcasses—including classic Rhode Island Red, Plymouth Rock, Sussex, and Nigeria’s hardy improved rural hybrid **Noiler**!' },
      { term: 'Large White & Landrace Pigs', meaning: 'Top pure-white prolific bacon/pork breeds: LARGE WHITE (prick upright ears, big litters, hardy mothers) and LANDRACE (long sleek body, giant drooping ears covering eyes, fast lean meat!).' },
      { term: 'Duroc & Hampshire Pigs (Terminal Sires)', meaning: 'Coloured hardy muscular sire breeds crossed onto white sows for hybrid vigour: DUROC (solid mahogany-red, drooping ears, marbled tender meat) and HAMPSHIRE (black pig with crisp white shoulder belt!).' },
    ],
    formulas: [
      { label: 'Poultry Specialization Trade-Off Principle', expression: '• Layer Type (Small body ~1.7 kg): Tiny maintenance feed → Energy goes straight into ~300 EGGS/yr!\n• Broiler Type (Broad chest ~2.2 kg @ 6 wks): Fast growth → Too heavy & poorly fertile if kept as commercial layers!', notes: 'Never keep spent commercial broilers hoping for 300 eggs, and never buy Leghorn layers expecting chunky 6-week roasting meat!' },
      { label: 'Instant Swine Breed Recognition Matrix', expression: '• All-White + UPRIGHT Prick Ears = LARGE WHITE\n• All-White + LONG Body + DROOPING Forward Ears = LANDRACE\n• Solid Reddish-Brown + Drooping Ears = DUROC\n• Black Body + WHITE Shoulder Belt = HAMPSHIRE', notes: 'Ear posture (Upright vs Drooping) plus Coat Colour/Belt nails ALL four major pig breeds instantly!' },
    ],
    sections: [
      {
        heading: 'Egg Layers, Fast Broilers, Noilers & Other Nigerian Poultry',
        paragraphs: [
          'Commercial Nigerian poultry farms rely cleanly on specialized hybrids rather than random barnyard chicks! Light Egg Layers (classic White Leghorn plus modern brown-egg hybrids like Isa Brown, Lohmann Brown, and Harco Black) reach Point-of-Lay around 18–20 weeks, have ZERO broody instinct (keep laying nonstop instead of sitting idle on nests!), and yield ~290–320 eggs/year cleanly in battery cages or deep-litter houses.',
          'Broilers (Cobb 500, Ross 308, Arbor Acres) pack broad white plumage and explosive breast meat—hitting ~1.8–2.4 kg inside just 35–49 days if given clean warmth, 23% protein starter mash, and clean water! Meanwhile, the popular Nigerian NOILER (dual-purpose hardy rural chicken) plus classic Rhode Island Red and Indigenous Local Hens thrive foraging low-cost scraps outdoors with strong heat & disease resilience—alongside Guinea Fowl (prized tasty game eggs/meat thriving dry north!), Muscovy Ducks (quiet, disease-resistant damp-zone eaters!), and heavy White Broad-Breasted Turkeys!',
        ],
      },
      {
        heading: 'Swine Breeds: Matching White Mothers & Coloured Terminal Sires',
        paragraphs: [
          'Where local markets welcome pork, pigs rank among the fastest red-meat converters on Earth (sows farrow 10–14 piglets twice a year, reaching 90 kg slaughter inside 6 months!). Commercial piggeries combine TWO complementary pure breeds cleanly via Crossbreeding: tall snowy-white LARGE WHITE ("Yorkshire" — prick ears, top mothering temperament, massive milk!) and long-backed LANDRACE (long lean sides, floppy ears, high piglet survival) serve as prolific Sows!',
          'Mating those F1 Large White × Landrace mothers with muscular mahogany-red DUROC or white-belted black HAMPSHIRE boars produces fast-growing coloured/spotted "Three-Way Cross" market hogs enjoying maximum Hybrid Vigour (Heterosis), rock-solid legs, and lean carcass grade! Remember white-skinned Large White & Landrace pigs blister easily in harsh blazing sun—ALWAYS house them under shaded cool roofs with clean cooling wallows/sprinklers rather than open baking sun!',
        ],
      },
    ],
    typesList: [
      { name: 'Egg Specialists vs Meat Broilers', description: 'Isa Brown/Leghorn (~300 eggs) vs Cobb 500/Ross 308 (6-week rapid meat).', example: 'Layer hens lack broody behaviour to keep daily output high.' },
      { name: 'Dual-Purpose & Hardier Avian Species', description: 'Rhode Island Red, Noiler, Indigenous Hen, Guinea Fowl, Muscovy Duck, Turkey.', example: 'Noilers thrive resiliently on small rural homesteads.' },
      { name: 'Prolific White & Muscular Coloured Pigs', description: 'Large White (prick ears), Landrace (long/lop ears), Duroc (red), Hampshire (belted).', example: 'F1 White sow × Duroc boar gives super-fast market porkers!' },
    ],
    characteristics: [
      'Commercial laying hens lay continuously throughout the year WITHOUT mating with cocks (table eggs are infertile!).',
      'Broilers require strict starter-to-finisher high-protein rations and heat protection due to rapid metabolism.',
      'Large White pigs feature upright prick ears; Landrace and Duroc feature drooping ears.',
      'Pigs lack effective sweat glands—requiring cool shade, clean air, and drinking water to prevent heatstroke!',
    ],
    advantages: [
      'Specialized poultry genetics maximize egg/meat yield per bag of costly maize/soy feed.',
      'Noiler, Guinea Fowl, and Muscovy Ducks survive hardy outdoor systems with minimal vet bills.',
      'Crossbreeding Large White × Landrace × Duroc exploits 100% hybrid vigour for large litters and fast pork growth.',
    ],
    disadvantages: [
      'Commercial layers & broilers collapse rapidly if deprived of balanced commercial rations or vaccines.',
      'White-skinned Large White/Landrace pigs suffer sunburn blisters easily outdoors.',
      'Pork faces strict religious/cultural market restrictions across Islamic communities—know local off-take first!',
    ],
    table: {
      title: 'Major Nigerian Poultry & Pig Breeds Identification Table',
      headers: ['Species', 'Breed / Strain', 'Visual / Ear / Plumage Cue', 'Primary Farm Use'],
      rows: [
        ['Chicken', 'White Leghorn / Isa Brown', 'Slim, compact, white (WL) or warm brown (Isa)', 'High-efficiency Egg Layer (~300 eggs/yr)'],
        ['Chicken', 'Cobb 500 / Ross 308', 'Chunky broad breast, all-white plumage', 'Fast 5–7 week commercial Broiler meat'],
        ['Chicken', 'Rhode Island Red / Noiler', 'Deep dark red / varied barred plumage, hardy', 'Dual-purpose eggs (~200) & tasty tough meat'],
        ['Pig', 'Large White (Yorkshire)', 'All-white body, UPRIGHT prick ears, dished face', 'Top prolific maternal Sow breed (milk & litters)'],
        ['Pig', 'Landrace', 'All-white, extra LONG back, big DROOPING ears', 'Lean bacon length + F1 maternal crossing'],
        ['Pig', 'Duroc / Hampshire', 'Solid red-brown (Duroc) / Black + white belt (Hamp)', 'Muscular hardy terminal Boars for hybrid vigour'],
      ],
    },
    diagram: {
      title: 'Piggery 3-Breed Terminal Crossbreeding Blueprint',
      ascii:
        '  [LARGE WHITE Boar/Sow]  ×  [LANDRACE Sow/Boar]  ──▶  [F1 Crossbred Mother (Top Milk & Litter Size!)]\n' +
        '                                                                      ×\n' +
        '  [Fast Hardy Market Pigs (Hybrid Vigour!)]  ◀────────  [DUROC or HAMPSHIRE Muscular Sire]',
      description: 'Combining maternal white breeds with muscular coloured terminal sires maximizes piglet yield and growth.',
    },
    workedExamples: [
      {
        problem: 'Two youths start contrasting farms on equal ₦300,000 budgets: Youth A stocks 200 pure White Leghorn day-old chicks planning to sell them roasted in 6 weeks; Youth B stocks 200 Ross 308 chicks. Predict what happens at Week 6.',
        steps: [
          'White Leghorn is a slim Mediterranean EGG LAYER—by Week 6 it barely weighs ~450–550 g bony skin & feathers, failing broiler customers completely!',
          'Ross 308 is a fast genetic BROILER reaching ~2.0–2.3 kg plump breast meat cleanly by Week 6!',
        ],
        answer: 'Youth B hits plump ~2 kg slaughter weight at Week 6; Youth A fails because Leghorns are slender egg layers, not meat broilers.',
      },
      {
        problem: 'Why MUST a Large White piggery built in sunny Ogbomoso or Enugu include thick insulated roofing and concrete wallow/water misting rather than open sunlit grazing paddocks?',
        steps: [
          '1) Pigs possess virtually NO functional sweat glands to cool down by sweating.',
          '2) Pink-white unpigmented Large White skin burns and blisters badly under harsh tropical UV rays—shaded cool pens + fresh water keep appetite and growth high!',
        ],
        answer: 'Lack of sweat glands plus sun-sensitive white skin expose outdoor Large White pigs to heatstroke and severe sunburn.',
      },
    ],
    keyPoints: [
      'Match poultry genetics strictly to goal: Leghorn/Isa Brown for Eggs, Cobb/Ross for Broiler Meat, Noiler/RIR for Dual-Purpose.',
      'Layers do NOT need roosters to lay daily table eggs; roosters are required only for fertile hatching eggs.',
      'Guinea Fowl, Muscovy Ducks, and Noilers offer rugged low-input rural poultry alternatives.',
      'Large White (white, upright ears) & Landrace (long white, drooping ears) excel as prolific sows.',
      'Duroc (solid red) & Hampshire (black with white belt) excel as hardy muscular terminal sires.',
    ],
    topicSummary:
      'Selecting specialized layer vs broiler poultry strains, resilient rural Noiler/duck/guinea fowl options, and complementary white-dam × coloured-sire pig crosses drives profitable meat and egg yields.',
    practiceQuestions: [
      { question: 'Differentiate a commercial Broiler from a Layer in terms of target production and slaughter/lay timeline.', answer: 'Broilers (Cobb 500, Ross 308) convert feed into ~2 kg carcass meat in 5–7 weeks; Layers (Isa Brown, Leghorn) start laying ~300 eggs/year from ~18–20 weeks onward.', explanation: 'Genetics target meat muscle vs continuous ovulation.' },
      { question: 'How can you visually tell a Large White pig apart from a Landrace pig standing side by side?', answer: 'Both are white, yet Large White has UPRIGHT prick ears and slightly dished snout, whereas Landrace has a much longer torso and large DROOPING ears shading its eyes.', explanation: 'Ear carriage is the instant visual clue.' },
      { question: 'State the distinctive coat pattern identifying a purebred Hampshire pig.', answer: 'Black body encircled cleanly by a continuous WHITE belt wrapping over the shoulders and down both front legs.', explanation: 'Named after Hampshire, England.' },
      { question: 'Why is the Nigerian "Noiler" breed gaining rapid popularity among rural backyard farmers?', answer: 'It resists local tropical diseases and scavenges low-cost feed far better than fragile exotic broilers/layers while still giving good dual meat and egg yields.', explanation: 'Bridges exotic yield with village hardiness.' },
      { question: 'True or False: An Isa Brown layer flock kept completely without cocks stops laying eggs. Explain briefly.', answer: 'False—hens ovulate and lay daily table eggs completely without roosters; cocks are needed ONLY if eggs must be fertile for hatching chicks.', explanation: 'Table eggs stay fresh longer when infertile!' },
      { question: 'Name one common poultry species besides chickens well adapted to dry northern Nigeria vs damp wetlands.', answer: 'Guinea Fowl thrive brilliantly in dry northern savannahs; Muscovy Ducks love damp wetlands and resist common poultry diseases cleanly.', explanation: 'Diversifies farm poultry portfolios.' },
    ],
  },
  {
    id: 'sss-animal-husb-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'First Term',
    order: 7,
    title: 'Livestock Housing & Ventilation',
    summary:
      'Siting & orienting tropical livestock pens (East–West long axis blocking direct afternoon sun!), comparing Poultry Systems (Free-Range, Semi-Intensive, Deep Litter sawdust/wood shavings management, Battery Cages), Cattle Yards/Zero-Grazing Pens, Concrete Sloped Piggery Runs, Rabbit Hutches & Snaileries, clean Drainage, Insulation & Footbath placement.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Build a sleek concrete poultry pen facing the wrong compass direction in Nigeria and your afternoon birds pant breathless at 40 °C while wet caked litter releases blinding ammonia fumes! Smart Tropical Livestock Housing costs NO extra cement—simply orienting the roof Ridge strictly EAST–WEST blocks blazing low sun, open dwarf-wall wire mesh breezes ammonia cleanly away, and sloped grooved floors keep pigs, cattle, and rabbits dry, cool, and parasite-free!',
    definitions: [
      { term: 'East–West Orientation Rule', meaning: 'Golden tropical barn axis pointing the LONG sides North & South (short gable ends facing East sunrise & West sunset!) so overhanging roof eaves shade side walls completely all hot afternoon!' },
      { term: 'Deep Litter Poultry System', meaning: 'Solid floor covered ~10–15 cm deep with dry wood shavings/chopped straw/rice hulls absorbing droppings cleanly—birds scratch naturally while low dwarf walls + wire mesh ensure breeze!' },
      { term: 'Battery Cage System', meaning: 'Sloped welded-wire tiered cages housing 2–4 laying hens per cell with automatic/trough water & feed—rolling eggs cleanly forward to stay spotless while blocking egg-eating and worm contact!' },
      { term: 'Dwarf Wall + Wire-Mesh Curtain', meaning: 'Standard tropical poultry/pig wall ~45–60 cm solid concrete blocks topped by 1.5–1.8 m weld-mesh wire netting + adjustable tarpaulin drop-curtains for driving storms and brooding chicks.' },
      { term: 'Disinfectant Footbath', meaning: 'Shallow waterproof chemical basin built right across EVERY pen entrance door forcing boots to step cleanly through virucidal/phenolic disinfectant before entering.' },
    ],
    formulas: [
      { label: 'Key Tropical Stocking Density & Floor Slope Rules', expression: '• Deep Litter Broilers: ~10–12 birds/m² (avoid crowding!) | Layers: ~5–6 birds/m²\n• Concrete Pen Floor Slope: ~1 : 40 to 1 : 60 toward rear open drain (zero urine puddles!)\n• Deep Litter Thickness: ~10–15 cm dry wood shavings (NO fine powdery sawdust for tiny chicks!)', notes: 'Avoid fine dusty sawdust on day-old brooder floors because hungry chicks mistake fine dust for mash and die of choked crops!' },
      { label: 'Overhang Eaves Sun & Rain Protection', expression: 'Roof Overhang ≥ 0.9 to 1.2 metres past wire-mesh walls  +  East–West Long Axis!', notes: 'Generous 1 m eaves stop sideways Nigerian rainy-season storms from blowing straight onto dry deep litter!' },
    ],
    sections: [
      {
        heading: 'Site Selection, East–West Orientation & Tropical Cooling Physics',
        paragraphs: [
          'Always site livestock pens on high well-drained sandy-loam ground gently sloped away from living houses (downwind so farm odours blow away from neighbours!), well supplied with clean borehole/well water, reliable road access, and natural shade trees outside fences—never inside low flood-prone swamp valleys!',
          'Orient EVERY open-sided poultry, rabbit, or pig house strictly with its long axis running EAST–WEST! Why? Because the scorching equatorial sun arcs East-to-West; an East–West barn lets ONLY the small blank gable end walls catch dawn/sunset sun while wide ~1-metre overhanging eaves cast deep permanent cool shade over the ventilated North and South wire walls! Couple dwarf block walls (0.5 m) with airy open wire mesh above so warm ammonia gas and stale body moisture rise straight out the ridge cap or side vents continuously!',
        ],
      },
      {
        heading: 'Comparing Poultry, Piggery, Ruminant & Micro-Livestock Houses',
        paragraphs: [
          'In Poultry: Free-Range costs almost zero housing yet loses heavily to hawks, snakes, thieves, and Newcastle disease; Deep Litter builds strong sturdy legs and allows natural scratching on dry wood shavings (rake damp caked spots around drinkers daily so Coccidiosis spores stay dormant!); Battery Cages maximize egg cleanliness, feed tracking, and culling accuracy per hen at higher initial metal cost (check welfare spacing & clean water nipples!).',
          'For Pigs: poured broom-roughened (non-slip!) concrete floors sloped 1:50 toward an outside dung gutter make daily hosing fast—include sturdy guard rails inside farrowing pens so heavy 200 kg sows don’t accidentally crush sleeping newborn piglets against the wall! For Goats & Sheep in humid southern zones: build RAISED SLATTED WOODEN FLOORS (~1 m high off the damp earth with 15 mm drainage gaps) so urine and worm eggs fall cleanly below, keeping hooves dry against painful Foot Rot! For Snails: shaded perforated soil boxes lined with mosquito net lids keep predators and escaping snails tightly sealed.',
        ],
      },
    ],
    typesList: [
      { name: 'Deep Litter vs Battery Cage (Poultry)', description: 'Wood shavings floor house vs elevated tiered wire egg-rolling cages.', example: 'Cages stop hens stepping in droppings and eating laid eggs.' },
      { name: 'Raised Slatted Pens (Humid Goats/Sheep)', description: 'Elevated slotted timber decks separating feet from wet worm-laden mud.', example: 'Dramatically slashes Foot Rot and gut worm re-infection!' },
      { name: 'Concrete Piggery & Rabbit Hutches', description: 'Non-slip sloped concrete runs + farrowing creep rails; elevated wire-bottom hutches.', example: 'Wire hutch bottoms drop rabbit pellets straight out below!' },
    ],
    characteristics: [
      'Long axis oriented strictly EAST–WEST shades open North–South wire-mesh walls all day.',
      'Broad 1 m roof overhangs shield indoor dry litter against horizontal driving rain.',
      'Fine powdery sawdust is dangerous for baby chicks; use coarse wood shavings instead.',
      'Raised slatted wooden floors protect southern goats/sheep from damp Foot Rot and worm cycles.',
    ],
    advantages: [
      'Cross-ventilation slashes toxic ammonia eye irritation and deadly summer heat-stress deaths.',
      'Battery cages produce spotless uncracked eggs and reveal non-laying freeloader hens fast.',
      'Slatted elevated pens and wired rabbit hutches break internal parasite life cycles automatically.',
    ],
    disadvantages: [
      'North–South long buildings bake animals directly under blazing 3 p.m. western sunlight.',
      'Leaking nipple/bell drinkers soak Deep Litter floors rapidly, sparking explosive Coccidiosis outbreaks!',
      'Smooth polished wet concrete floors cause broken hips in heavy pigs and dairy cattle.',
    ],
    table: {
      title: 'Housing Specifications Across Farm Livestock Species',
      headers: ['Species', 'Best Tropical Housing Style', 'Floor Design', 'Special Structural Feature'],
      rows: [
        ['Broiler Chickens', 'East–West open-sided Deep Litter', 'Concrete + 10 cm coarse wood shavings', '1 m roof overhangs + adjustable storm tarpaulins'],
        ['Layer Hens', 'Deep Litter OR Tiered Battery Cage', 'Elevated sloped wire floor (cages)', 'Front egg-roll tray + nipple drinkers + lighting'],
        ['Goats / Sheep (Humid South)', 'Raised Slatted House (~1 m off ground)', 'Wooden slats spaced 12–15 mm apart', 'Blocks mud Foot Rot & separates dung/worm larvae!'],
        ['Pigs (Farrowing Pen)', 'Dwarf block + broom-rough concrete', 'Sloped 1:50 toward external drain channel', 'Steel farrowing guard rails saving piglets from crushing!'],
        ['Rabbits / Snails', 'Elevated Wire Hutches / Covered Boxes', '12 mm weld mesh (rabbits); Loose loamy humus (snails)', 'Predator-proof mesh lids & shady cool siting'],
      ],
    },
    diagram: {
      title: 'Tropical East–West Barn Sun & Airflow Physics',
      ascii:
        '      WEST ──▶ [Blank Short Gable Wall]  (Tiny sun target!)\n' +
        '      NORTH / SOUTH LONG WALLS ──▶ Open Wire Mesh + 1 m Roof Overhang = COOL SHADE + BREEZE!\n' +
        '      [Concrete Entry Footbath]  ──▶ Mandatory Boot Disinfection Before Entering!',
      description: 'East–West axis blocks hot morning/afternoon sun on short blank walls while maximizing north–south cross-breeze.',
    },
    workedExamples: [
      {
        problem: 'A farmer builds a 30 m × 8 m broiler house oriented North–South in Makurdi, uses fine dusty timber sawdust for day-old chicks, and uses shallow 20 cm roof overhangs. Predict THREE serious housing problems waiting to strike.',
        steps: [
          '1) Heat Stress: North–South orientation exposes the huge 30 m western wire wall straight to afternoon sun—causing panting and heat deaths!',
          '2) Rain Soaked Litter: Tiny 20 cm eaves allow wind-driven rain to flood litter edges!',
          '3) Chick Impaction: Fine dusty sawdust gets eaten accidentally by day-old chicks, blocking crops/gizzards fatally—ALWAYS lay coarse wood shavings (covered with old newspaper sheets Days 1–3)!',
        ],
        answer: 'Severe afternoon heat stress (North–South axis), rain-soaked litter (short eaves), and chick crop blockage (dusty sawdust).',
      },
      {
        problem: 'Why do southern Nigerian goat farmers spend extra timber elevating goat pens 1 metre high on slatted wooden floors instead of keeping goats directly on concrete floors?',
        steps: [
          'Humid southern climates trap stubborn mud, hoof-rotting bacteria (Foot Rot), and worm larvae on damp ground floors.',
          'Slatted floors let urine and roundworm-egg pellets drop cleanly onto the ground out of reach—keeping hooves dry and interrupting worm re-infection!',
        ],
        answer: 'Elevating on dry slatted decks stops humid mud Foot Rot and breaks faecal worm re-infection cycles cleanly.',
      },
    ],
    keyPoints: [
      'Orient ALL open tropical livestock pens strictly EAST–WEST on well-drained high ground.',
      'Extend roof eaves ~1 metre wide past dwarf-wall wire mesh to stop sideways rain wetting litter.',
      'Use coarse dry wood shavings (NOT fine sawdust!) for Deep Litter, turning/replacing wet patches around drinkers.',
      'Install Farrowing Guard Rails for sows, Slatted Decks for southern goats, and Footbaths at EVERY entrance.',
      'Never build slick smooth concrete floors for cattle or pigs—broom-texture floors slightly (~1:50 slope) for traction.',
    ],
    topicSummary:
      'Proper tropical livestock housing combines East–West orientation, wide overhanging eaves, clean ventilated dwarf walls, species-safe flooring (slats, rough concrete, dry shavings), and boot footbaths.',
    practiceQuestions: [
      { question: 'Why MUST the long axis of an open-sided tropical poultry house run strictly East–West rather than North–South?', answer: 'So ONLY the narrow short gable walls face direct rising East and setting West sun while the wide North & South open wire sides stay shaded beneath roof eaves all day.', explanation: 'Dramatically reduces indoor heat stress.' },
      { question: 'State two advantages and one disadvantage of Battery Cages compared with Deep Litter for laying hens.', answer: 'Advantages: spotless clean eggs, rapid accurate culling of non-layers, zero coccidiosis floor contact; Disadvantage: higher metal cage startup cost and restricted bird scratching movement.', explanation: 'Top choice for commercial urban egg farms.' },
      { question: 'Why is fine powdery sawdust dangerous for newly hatched broiler chicks during Week 1?', answer: 'Hungry chicks often peck and swallow fine dust particles instead of starter feed, causing fatal crop impaction and respiratory irritation—use coarse wood shavings instead!', explanation: 'Paper sheets atop shavings further protect chicks Days 1–3.' },
      { question: 'What is the purpose of steel horizontal "Farrowing Guard Rails" bolted ~20 cm off the floor inside a sow’s pen?', answer: 'They create a safe perimeter escape zone preventing heavy lying sows from accidentally crushing newborn piglets against hard block walls.', explanation: 'Saves 1–3 piglets per litter routinely!' },
      { question: 'Explain how a Raised Slatted Timber Floor protects goats in humid southern Nigeria.', answer: 'Droppings and urine drop cleanly through 12–15 mm gaps below, keeping hooves dry against Foot Rot and separating goats from infective worm larvae.', explanation: 'Slashes vet bills markedly.' },
      { question: 'Where should a Disinfectant Footbath ALWAYS sit on a livestock farm, and how often must chemical solution be refreshed?', answer: 'Directly across every pen doorway threshold so zero boots bypass it; refresh solution frequently whenever mud/manure clouds or dilutes it (typically every 2–3 days!).', explanation: 'Mud inactivates disinfectants like chlorine/phenols rapidly.' },
    ],
  },
  {
    id: 'sss-animal-husb-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'First Term',
    order: 8,
    title: 'First Term Livestock Management',
    summary:
      'Essential daily husbandry operations, identification & record-keeping systems: Daily Pen Inspection ("Stockmanship"), Castration (closed Burdizzo/Elastrator vs open surgical scalpel), Dehorning/Disbudding (hot iron/caustic paste on calves), Debeaking (beak trimming layers safely against cannibalism), Identification Marks (ear tags, ear notching pigs, branding, leg bands), plus Term 1 Animal Husbandry revision.',
    readMinutes: 16,
    notes: [],
    introduction:
      'You can own champion breeds inside an East–West palace pen and STILL fail if you skip daily attentive stockmanship! Sharp farmers spend ten quiet minutes EVERY morning walking pens BEFORE feeding—watching bright eyes, even breathing, clean droppings, and full waterers—while mastering safe routine operations like calf Disbudding (preventing goring injuries!), closed Burdizzo Castration, pig Ear Notching, and gentle Beak Trimming in layers!',
    definitions: [
      { term: 'Daily Stockmanship Routine', meaning: 'Consistent morning inspection checking animal appetite, posture, droppings, water flow, litter dryness, and isolation of dull hunched individuals BEFORE handling healthy pens.' },
      { term: 'Castration (Closed vs Open)', meaning: 'Removing or crushing testicle blood supply in young non-breeding males to curb fighting, prevent unwanted scrubs mating sisters, raise tender meat marbling, and boost fattening—using bloodless BURDIZZO pincers or rubber ELASTRATOR rings (within 1–2 weeks!), OR sterile Open Scalpel!' },
      { term: 'Disbudding / Dehorning', meaning: 'Destroying horn buds cleanly in calves/kids (~1–2 weeks old) using a heated electric disbudding iron (pain-controlled!) so adults stay hornless ("polled"), safe for workers, and fit tighter feed bunks!' },
      { term: 'Beak Trimming ("Debeaking")', meaning: 'Precise light trimming/cauterizing of the sharp hooked upper beak tip in commercial layer pullets (~7–10 days or ~10–12 weeks) to prevent deadly feather-pecking, vent cannibalism, and egg-smashing—NEVER cutting too deep past the tongue!' },
      { term: 'Permanent Identification (Ear Tagging, Notching, Tattooing)', meaning: 'Numbering livestock reliably for parentage, calving, milk yield, and vaccination logs: plastic/metal Ear Tags (cattle/goats), V-shaped Ear Notching (pigs — Universal numeric code!), Ink Tattooing (rabbits), and Banding (poultry).' },
    ],
    formulas: [
      { label: 'Universal Pig Ear-Notching Number Key', expression: 'RIGHT Ear = Litter Number (1, 3, 9, 27, 81 across quadrants!)   |   LEFT Ear = Individual Piglet #!', notes: 'Remember cleanly: Right = Litter, Left = Piglet #! Never swap Left/Right ears in farm registers!' },
      { label: 'Healthy vs Sick Animal Morning Spot-Check', expression: 'Healthy: Bright alert eyes, wet cool muzzle (cattle), smooth coat, eager run to feed trough!\nSick/Alert: Drooping ears/wings, tucked isolated corner, dry crusted nostrils, diarrhoea/bloody stool → ISOLATE LAST!', notes: 'Always feed/treat sick isolation pens STRICTLY LAST after tending all healthy stock—never carry boots backward!' },
    ],
    sections: [
      {
        heading: 'Routine Management Practices: Castration, Disbudding & Beak Trimming',
        paragraphs: [
          'Perform painful routine operations EARLY in young life using sterile tools and low stress! Young ram lambs and buck kids (<2 weeks) castrate cleanly via a bloodless **Elastrator** tight rubber band (never forget Tetanus caution!) or closed **Burdizzo** pincers crushing each spermatic cord separately across unbroken scrotum skin (keep 1–2 cm offset between left/right crushes so lower scrotum blood doesn’t die!). Closed bloodless castration completely eliminates open screw-worm fly strikes in rainy Nigerian weather compared to open knife surgery!',
          'Similarly, disbud calves/kids early at 7–14 days with a hot disbudding iron BEFORE bony horn cores fuse onto the skull—saving painful bloody adult sawing later and stopping dangerous horn bruising in feedlots! In commercial laying pullets housed indoors, trim ONLY ~2–3 mm off the sharp upper beak point with a glowing cauterizing blade (pressing tongue softly back!) and feed extra deep mash + electrolytes immediately afterward to eliminate vicious cannibalism.',
        ],
      },
      {
        heading: 'Permanent Identification, Weight Estimation & Term 1 Synthesis',
        paragraphs: [
          'Without individual ID numbers, recording who gave twins, who stayed barren for 6 months, or who hits 100 kg fastest becomes impossible! Plastic numbered Ear Tags clip cleanly into the middle ear vein-free cartilage of cattle, sheep, and goats (avoiding hot iron Hip Branding that ruins valuable tannery leather—brand ONLY low cheek/jaw or switch to ear tags!). Pigs get lifelong V-shaped Ear Notches at week 1 while clipping needle teeth and dosing 200 mg Iron Dextran against piglet anaemia!',
          'Tie Term 1 together into a daily manager’s mindset: classify stock accurately (Ruminants vs Monogastrics), house them cool in East–West pens matched to regional breeds (Gudali/Red Sokoto North vs N’Dama/WAD/Noiler South), inspect every animal daily, keep spotless health/breeding logs, and handle young stock calmly without shouting or beating!',
        ],
      },
    ],
    typesList: [
      { name: 'Closed Bloodless Castration', description: 'Burdizzo pincers (crush cords separately) or Elastrator rubber band (<2 wks).', example: 'Avoids open bleeding wounds & tropical blowfly maggots!' },
      { name: 'Early Calf/Kid Disbudding & Piglet Day-3 Care', description: 'Hot iron disbudding (~10 days); Piglet iron shot + needle-teeth clip + ear notch.', example: 'Stops dangerous adult horns and sow teat lacerations!' },
      { name: 'Identification & Record Books', description: 'Ear tags, pig ear notches, wing/leg bands, birth-to-weaning registers.', example: 'Identifies top dams and unproductive culls instantly.' },
    ],
    characteristics: [
      'Closed Burdizzo castration leaves skin completely unbroken—eliminating open wound infections & flies.',
      'Perform disbudding at 1–2 weeks while horn buds float in skin rather than fused to skull bone.',
      'Always visit healthy pens FIRST and sick isolation pens strictly LAST daily.',
      'Avoid hot body branding on hides—place ear tags in middle ear cartilage clear of major veins.',
    ],
    advantages: [
      'Castrated steers/wethers stay calmer, fight far less, and fatten cleanly without tainting meat ("boar taint").',
      'Disbudded herds share feed troughs peacefully without horn punctures or worker goring.',
      'Clean ear-tag records drive rapid culling of infertile cows and selective keeping of twin-bearing mothers.',
    ],
    disadvantages: [
      'Hot branding across broad rump/side skin ruins top-dollar Nigerian tannery hides forever!',
      'Sloppy deep beak-trimming burns tongues and starves layer pullets permanently.',
      'Elastrator rubber bands used on older heavy bulls (>2 weeks) invite severe tetanus & swelling.',
    ],
    table: {
      title: 'Standard Routine Livestock Management Operations',
      headers: ['Operation', 'Target Age & Species', 'Best Safe Method / Tool', 'Main Farm Benefit'],
      rows: [
        ['Castration', '1–4 wks (Bulls, Rams, Bucks, Boars)', 'Burdizzo / Elastrator (ruminants); clean knife (piglets <2w)', 'Docile fattening, no scrub breeding, no boar taint'],
        ['Disbudding', '7–14 days (Calves, Kids)', 'Heated electric Disbudding Iron', 'Prevents adult goring & feed-bunk injuries cleanly'],
        ['Beak Trimming', '~7–10 days or ~10–12 wks (Layers)', 'Hot cauterizing Blade (2–3 mm tip ONLY)', 'Stops feather pecking, vent cannibalism, egg eating'],
        ['Piglet Week-1 Care', 'Day 1–3 Newborn Piglets', 'Iron Dextran shot + Needle-tooth nipper + Ear Notcher', 'Prevents anaemia, scarred sow teats & lost ID!'],
        ['Identification', 'Week 1 onward (All Herd)', 'Plastic Ear Tags (cattle/goats); Ear Notches (pigs)', 'Enables accurate breeding, milk & health records'],
      ],
    },
    diagram: {
      title: 'Daily Pen Visit & Biosecurity Walk Direction',
      ascii:
        '  [1. Brooder / Day-Olds] ──▶ [2. Growers / Lactating] ──▶ [3. Dry / Finishers] ──▶ [4. SICK ISOLATION LAST!]\n' +
        '    (Youngest / Highest Immunity Risk First!)                  (Footbath + Clean Boots Between Zones!)',
      description: 'Strict one-way daily farm route preventing adult/sick pathogens from reaching vulnerable young stock.',
    },
    workedExamples: [
      {
        problem: 'Compare using closed **Burdizzo Pincers** vs an open **Surgical Scalpel** to castrate ten 3-week-old Sokoto Red ram kids during humid August rainy season in Ibadan.',
        steps: [
          'Open Scalpel cuts skin directly open—exposing wet humid August pastures to dust, mud, Tetanus bacteria, and deadly screw-worm/blowfly maggot strikes unless dressed daily!',
          'Closed Burdizzo Pincers crush BOTH left and right spermatic cords separately right THROUGH intact unbroken skin (staggering left vs right crushes cleanly 1–2 cm vertically!)—zero blood, zero open wound, zero fly strike!',
        ],
        answer: 'Choose closed Burdizzo pincers: bloodless unbroken skin eliminates humid rainy-season wound sepsis and fly maggot strikes.',
      },
      {
        problem: 'A pig farmer cuts newborn Day-2 piglets’ sharp needle teeth and injects 200 mg Iron Dextran into their neck muscle. Why are BOTH steps urgent even inside spotless concrete farrowing pens?',
        steps: [
          '1) Needle-tooth clipping (top/bottom corners clipped flat, not broken into gums!): Piglets are born with 8 razor-sharp wolf teeth that slash sibling faces AND lacerate the sow’s udder so she refuses nursing!',
          '2) Iron Dextran injection: Sow’s milk carries tiny iron, and concrete floors block piglets from rooting natural iron-rich soil—without injected iron by Day 3, piglets turn pale breathless ("thumps" anaemia)!',
        ],
        answer: 'Clipping needle teeth saves sow udders from sores; injecting Iron prevents fatal concrete-floor piglet anaemia.',
      },
    ],
    keyPoints: [
      'Always walk youngest healthy stock pens FIRST and sick isolation pens strictly LAST daily.',
      'Perform closed Burdizzo castration cleanly (stagger left/right crushes!) to avoid open fly-blown wounds.',
      'Disbud horn buds early (1–2 weeks) rather than painfully sawing thick adult horns.',
      'Trim ONLY ~2–3 mm off layer upper beak tips cleanly to stop cannibalism without hurting tongues.',
      'Combine Ear Tags (cattle/goats) and Pig Ear Notches (Right = Litter, Left = Piglet) to keep airtight farm logs.',
    ],
    topicSummary:
      'Disciplined daily stockmanship, timely humane management practices (bloodless castration, early disbudding, beak trimming, piglet iron), and accurate ID records form the operational spine of Term 1 Animal Husbandry.',
    practiceQuestions: [
      { question: 'Why must the two crushes made with a Burdizzo pincer on a young bull’s scrotum NEVER sit side-by-side at the exact same horizontal level?', answer: 'Crushing across the full width horizontally cuts off ALL blood supply to the lower scrotal skin, causing sloughing rot—stagger left and right cord crushes ~1–2 cm apart!', explanation: 'Protects skin blood circulation cleanly.' },
      { question: 'State two vital benefits of Disbudding calves cleanly at 10 days old.', answer: '1) Stops adult cattle goring farm attendants or bruising pricey beef hides; 2) Lets herds feed calmly closer together along bunks and crushes.', explanation: 'Early thermal disbudding heals quickly without open sinuses.' },
      { question: 'Why do newborn concrete-pen piglets require an Iron Dextran injection at 2–3 days old whereas grazing goats do not?', answer: 'Sow’s milk is naturally super low in iron and concrete blocks soil rooting, causing severe anaemia unless injected—whereas grazing soil/forage gives iron naturally later.', explanation: 'Prevents pale slow-growing "thumps" piglets.' },
      { question: 'In what exact order should a farm attendant tend four pens: Sick Quarantine, Growers, Brooder Chicks, and Adult Layers?', answer: 'Youngest/Most Vulnerable first: 1) Brooder Chicks → 2) Growers → 3) Adult Layers → 4) Sick Quarantine strictly LAST!', explanation: 'Stops tracking adult/sick bugs backward onto immunologically weak chicks.' },
      { question: 'State two bad commercial effects of over-aggressive hot-iron Branding on beef cattle flanks.', answer: 'Destroys prime central leather hide value permanently at tanneries AND inflicts severe stress/wound scars—use numbered Ear Tags instead!', explanation: 'If branding is mandatory legally, place tiny brands low on cheek/thigh.' },
      { question: 'What is "Boar Taint", and how does castration prevent it cleanly?', answer: 'Strong unpleasant musky urine/sweat odour released when cooking meat from intact mature male pigs—prevented completely by castrating non-breeding market boars as young piglets!', explanation: 'Protects pork consumer quality.' },
    ],
  },
];
