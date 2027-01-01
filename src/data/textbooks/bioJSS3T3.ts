import type {LessonTopic} from '../../types';

export const BIO_JSS3_T3_TOPICS: LessonTopic[] = [
  {
    id: 'jss3-biology-t3-s1',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'biology',
    order: 1,
    title: 'Food Production & Pest Control',
    summary: 'Improve crop yields via crop rotation, irrigation, improved seeds, and integrated pest control comparing biological vs chemical methods.',
    readMinutes: 10,
    notes: [
      'Higher food production relies on fertile soil, improved drought/disease-resistant seeds, irrigation, proper storage, and pest control.',
      'Crop rotation preserves soil minerals and breaks pest life cycles (always include a legume!).',
      'Pests include insects (locusts, weevils), rodents (rats), weeds, and fungi/viruses causing blight.',
      'Chemical pesticides act fast yet pollute rivers and kill bees; biological control uses natural predators safely without toxins.',
      'Proper grain storage (drying, airtight silos, fumigation) slashes huge post-harvest losses in Nigeria.',
    ],
    introduction:
      'Feeding over 200 million Nigerians requires growing healthier crops AND protecting harvested maize, beans, and yams from weevils, locusts, and mould! Balancing high yields with safe pest control sustains both farmers and the environment.',
    definitions: [
      { term: 'Pest', meaning: 'Any organism (insect, rodent, weed, fungus) that damages crops, livestock, or stored food.' },
      { term: 'Biological Control', meaning: 'Controlling a pest population safely using its natural predator, parasite, or pathogen instead of toxic chemicals.' },
      { term: 'Crop Rotation', meaning: 'Growing different crops sequentially on the same plot each year to protect soil fertility and disrupt pests.' },
    ],
    formulas: [
      { label: 'Post-harvest preservation rule', expression: 'Dry moisture low + Clean airtight store = Stop mould & weevils', notes: 'Wet stored maize grows deadly aflatoxin mould!' },
    ],
    sections: [
      {
        heading: 'Integrated Pest Management (IPM)',
        paragraphs: [
          'Modern farming blends cultural habits (crop rotation, early weeding, clean barns), physical traps, resistant crop varieties, and natural predators (like ladybirds eating aphids)—reserving chemical pesticides only as a targeted last resort to protect pollinators and drinking water.'
        ],
      },
    ],
    typesList: [
      { name: 'Cultural Control', description: 'Crop rotation, spacing, early planting.', example: 'Maize → Cowpea → Cassava rotation' },
      { name: 'Biological Control', description: 'Natural predators lower pest numbers.', example: 'Owls/snakes eating farm rats; ladybirds eating aphids' },
      { name: 'Chemical Control', description: 'Fast-acting insecticides/herbicides.', example: 'Risks water pollution & pest resistance' },
    ],
    characteristics: [
      'Always follow safety masks/gloves & withdrawal periods when spraying chemicals.',
      'Biological control rarely wipes out 100% of pests—keeps them harmlessly low.',
    ],
    advantages: [
      'Biological control leaves zero poisonous residues on vegetables or fruits.',
    ],
    disadvantages: [
      'Overusing pesticides kills useful honeybees and breeds resistant insects.',
    ],
    table: {
      title: 'Chemical vs Biological Pest Control',
      headers: ['Feature', 'Chemical Pesticides', 'Biological Control'],
      rows: [
        ['Speed', 'Very fast knockdown', 'Slower gradual control'],
        ['Residue / Pollution', 'High risk to water & health', 'Zero chemical pollution'],
        ['Effect on useful insects', 'Often kills bees/predators', 'Targets specific pest mainly'],
        ['Pest resistance?', 'Develops quickly', 'Rarely develops'],
      ],
    },
    diagram: {
      title: 'Simple 4-Year Crop Rotation',
      ascii:
`   Yr 1: Maize (heavy feeder) -> Yr 2: Groundnut (adds N!)
                ^                           |
   Yr 4: Yam/Cassava          <- Yr 3: Vegetable/Millet`,
      description: 'Alternating cereals, legumes, and tubers replenishes nitrogen and starves crop-specific pests naturally.',
    },
    workedExamples: [
      {
        problem: 'Explain why dried beans stored inside airtight metal drums stay weevil-free much longer than in open baskets.',
        steps: ['Low moisture + zero oxygen stops weevil larvae and fungal mould from growing.'],
        answer: 'Airtight dry storage cuts off oxygen and moisture needed by weevils and mould to survive.',
      },
      {
        problem: 'Why should farmers avoid spraying broad insecticides while fruit trees are blooming?',
        steps: ['Bees visit flowers to pollinate them.'],
        answer: 'Insecticides kill honeybees and other pollinators needed to set fruit, lowering crop yields.',
      },
      {
        problem: 'Give one practical example of biological pest control on a Nigerian farm.',
        steps: ['Match pest with natural enemy.'],
        answer: 'Keeping cats/owls to control grain-store rats, or introducing ladybirds to eat crop aphids.',
      },
    ],
    keyPoints: [
      'Biological control = natural predator, zero toxic residue.',
      'Chemical pesticides = fast, yet pollute water and kill pollinators.',
      'Dry airtight storage cuts huge post-harvest grain loss.',
    ],
    topicSummary: 'High-yield sustainable farming combines crop rotation, improved seeds, dry airtight storage, and safe biological/integrated pest management.',
    practiceQuestions: [
      { question: 'Name four types of farm pests.', answer: 'Insects (weevils/locusts), rodents (rats), weeds, and fungal/viral plant pathogens.' },
      { question: 'Define biological pest control and give one example.', answer: 'Using a pest’s natural predator or enemy to curb its population. Example: ladybirds feeding on aphids (or cats controlling store rats).' },
      { question: 'Give two disadvantages of overusing chemical pesticides.', answer: 'Kills beneficial pollinators like bees, pollutes streams/soil, and breeds resistant pests.' },
      { question: 'Why should legumes always be included inside a crop rotation plan?', answer: 'Their Rhizobium root nodules add natural nitrate fertiliser back into the soil.' },
      { question: 'List three traditional or modern ways to preserve harvested crops.', answer: 'Sun-drying grains, storing inside airtight silos/drums, salting/smoking fish, and refrigeration.' },
      { question: 'Why does damp maize stored in closed bags spoil quickly?', answer: 'Moisture encourages fungal moulds (including harmful aflatoxins) and insect hatching.' },
    ],
  },
  {
    id: 'jss3-biology-t3-s2',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'biology',
    order: 2,
    title: 'Microorganisms in Industry & Health',
    summary: 'Balance harmful pathogens against beneficial microbes powering yoghurt, bread, antibiotics (penicillin), sewage treatment, and vaccination.',
    readMinutes: 10,
    notes: [
      'Microorganisms (bacteria, fungi, viruses, protozoa) are mostly tiny invisible organisms—most are helpful, NOT harmful!',
      'Beneficial industrial roles: yeast (bread/ethanol), Lactobacillus bacteria (yoghurt/cheese), Penicillium mould (penicillin antibiotic).',
      'Sewage treatment bacteria digest organic waste cleanly before water returns to rivers.',
      'Harmful pathogens cause malaria (protozoa), cholera/typhoid (bacteria), measles/HIV (viruses), ringworm (fungus).',
      'Preservation stops spoilage microbes using heat (pasteurisation), cold (freezing), salt/sugar, drying, or canning.',
    ],
    introduction:
      'Think of germs and you probably picture malaria or cholera—yet without friendly microbes we would have no soft bread, no cool yoghurt, no life-saving penicillin, and no clean sewage breakdown! Knowing both sides transforms how you view the microscopic world.',
    definitions: [
      { term: 'Microorganism', meaning: 'A living organism so tiny it can normally only be seen clearly through a microscope (bacteria, yeast, protozoa, viruses).' },
      { term: 'Antibiotic', meaning: 'A medicine produced by microbes (e.g., penicillin) that kills or stops BACTERIA — useless against viruses!' },
      { term: 'Pasteurisation', meaning: 'Briefly heating milk/juice to kill harmful germs without spoiling flavour or nutrients.' },
      { term: 'Pathogen', meaning: 'A disease-causing microorganism.' },
    ],
    formulas: [
      { label: 'Antibiotic rule', expression: 'Antibiotics kill BACTERIA ✅  |  Do NOT kill VIRUSES ❌ (cold, flu, measles)', notes: 'Classic exam & real-world health rule!' },
    ],
    sections: [
      {
        heading: 'Friendly Microbes Powering Everyday Foods & Medicine',
        paragraphs: [
          'Yeast ferments flour sugars into CO₂ bubbles that raise light loaves of bread. Friendly *Lactobacillus* bacteria turn warm milk sugar into lactic acid, thickening milk into tangy yoghurt and cheese. Alexander Fleming discovered **penicillin** from *Penicillium* mould—saving hundreds of millions from once-fatal bacterial infections!'
        ],
      },
    ],
    typesList: [
      { name: 'Bacteria', description: 'Single-celled prokaryotes (no nucleus).', example: 'Useful: Lactobacillus; Harmful: Vibrio cholerae' },
      { name: 'Fungi (Yeast/Mould)', description: 'Cell walls (chitin); decomposers.', example: 'Useful: Yeast, Penicillium; Harmful: Ringworm' },
      { name: 'Viruses', description: 'Non-living outside host; need living cells.', example: 'Measles, polio, HIV, flu' },
    ],
    characteristics: [
      'Warmth, moisture, food, and suitable pH make microbes multiply rapidly.',
      'Freezing pauses microbe growth (does not kill all); boiling kills most active cells.',
    ],
    advantages: [
      'Produces bread, yoghurt, ogi/fufu fermentation, antibiotics, insulin, and clean sewage water.',
    ],
    disadvantages: [
      'Pathogens cause deadly outbreaks if food, water, or sanitation fail.',
    ],
    table: {
      title: 'Useful Microbes vs Harmful Pathogens',
      headers: ['Group', 'Useful Role', 'Disease Example'],
      rows: [
        ['Bacteria', 'Yoghurt, sewage treatment, N₂ fixation', 'Cholera, typhoid, TB'],
        ['Fungi', 'Bread yeast, penicillin antibiotic', 'Ringworm, athlete’s foot'],
        ['Protozoa', 'Part of aquatic food webs', 'Malaria, sleeping sickness'],
        ['Viruses', 'Lab gene tools / vaccines', 'Measles, polio, HIV'],
      ],
    },
    diagram: {
      title: 'Stopping Spoilage Microbes',
      ascii:
`   [Moisture + Warmth + Food] ---> Rapid Spoilage
         X          X
    Dry / Salt   Fridge / Boil   --> Food Stays Safe!`,
      description: 'Every preservation method removes either water, ideal warmth, air, or living germs.',
    },
    workedExamples: [
      {
        problem: 'Explain why a doctor refuses to prescribe antibiotics for a simple viral common cold.',
        steps: ['Antibiotics target bacterial cell walls/structures that viruses completely lack.'],
        answer: 'Antibiotics only kill bacteria and have zero effect on viruses like the common cold.',
      },
      {
        problem: 'Name the microorganism used to make (a) bread dough rise and (b) penicillin.',
        steps: ['Recall classic biotech pairings.'],
        answer: '(a) Yeast (fungus); (b) Penicillium mould (fungus).',
      },
      {
        problem: 'How does salting fish preserve it without a refrigerator?',
        steps: ['High salt draws water out of bacteria by osmosis, stopping growth.'],
        answer: 'Salt dehydrates spoilage bacteria by osmosis so they cannot multiply.',
      },
    ],
    keyPoints: [
      'Most microbes are helpful (bread, yoghurt, penicillin, sewage cleanup).',
      'Antibiotics treat BACTERIA only — never viruses!',
      'Remove moisture, warmth, or air to preserve food safely.',
    ],
    topicSummary: 'Microorganisms drive vital food, medicine, and sanitation industries while also including pathogens controlled by hygiene, vaccines, antibiotics, and safe food preservation.',
    practiceQuestions: [
      { question: 'Give three beneficial uses of microorganisms in industry or medicine.', answer: 'Making bread (yeast), yoghurt/cheese (Lactobacillus), and antibiotics like penicillin (Penicillium).' },
      { question: 'Why are antibiotics ineffective against measles or HIV?', answer: 'Measles and HIV are caused by viruses, whereas antibiotics only kill or inhibit bacteria.' },
      { question: 'Name the scientist who discovered penicillin.', answer: 'Sir Alexander Fleming.' },
      { question: 'Explain what pasteurisation does to fresh milk.', answer: 'Heats milk briefly to destroy harmful bacteria while preserving taste and nutrients.' },
      { question: 'State three food-preservation methods and why each works.', answer: 'Freezing (slows microbe enzymes), drying/salting (removes water), boiling/canning (kills germs and seals air out).' },
      { question: 'How do bacteria help at a modern sewage treatment plant?', answer: 'They decompose harmful organic human waste into safer sludge and cleaner treated water.' },
    ],
  },
  {
    id: 'jss3-biology-t3-s3',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'biology',
    order: 3,
    title: 'Soil Microbes & Fertility Care',
    summary: 'Explore soil components (sandy, clayey, loamy), living soil decomposers and earthworms, and sustainable ways to maintain fertile topsoil.',
    readMinutes: 10,
    notes: [
      'Soil contains mineral particles, humus (decayed organic matter), water, air, and living organisms (earthworms, bacteria, fungi).',
      'Loamy soil is BEST for farming — balanced mix of sand, silt, clay, air, water, and rich humus.',
      'Earthworms aerate soil with tunnels, mix humus deeply, and leave nutrient-rich casts.',
      'Soil bacteria & fungi decompose dead leaves into humus and fix/nitrify nitrogen.',
      'Protect soil fertility via mulching, composting, cover crops, crop rotation, and avoiding bush burning!',
    ],
    introduction:
      'A single handful of healthy Nigerian loamy topsoil holds more living organisms than there are people on Earth! Earthworms, fungi, and microscopic bacteria work silently underground turning dead leaves into rich dark food for yams, maize, and cocoa.',
    definitions: [
      { term: 'Humus', meaning: 'Dark, spongy organic matter formed from decayed plant and animal remains, enriching soil nutrients and water retention.' },
      { term: 'Loamy Soil', meaning: 'Ideal balanced farm soil mixing sand, silt, clay, and abundant humus with good drainage and aeration.' },
      { term: 'Mulching', meaning: 'Covering bare topsoil with dry grass/leaves to hold moisture, stop weeds, and curb erosion.' },
    ],
    formulas: [
      { label: 'Soil drainage order', expression: 'Sandy (fastest drain, poor hold) > Loamy (ideal balance) > Clay (waterlogs!)', notes: 'Loam gives both oxygen AND moisture to roots.' },
    ],
    sections: [
      {
        heading: 'How Human Habits Ruin or Restore Topsoil',
        paragraphs: [
          'Indiscriminate **bush burning** kills beneficial earthworms and soil microbes, destroys surface humus, and leaves bare soil vulnerable to wind and gully erosion. Conversely, **composting**, **mulching**, **planting cover crops** (sweet potato, melon), and **terracing slopes** lock fertile soil safely in place.'
        ],
      },
    ],
    typesList: [
      { name: 'Sandy Soil', description: 'Large gritty grains; drains too fast; low nutrients.', example: 'Coastal/desert fringes' },
      { name: 'Clay Soil', description: 'Tiny sticky particles; holds too much water; cracks dry.', example: 'Pottery & heavy swamps' },
      { name: 'Loamy Soil', description: 'Ideal blend + rich humus; airy & moist.', example: 'Best vegetable & arable farms' },
    ],
    characteristics: [
      'Air inside soil pores provides oxygen for root & microbe respiration.',
      'Earthworm tunnels speed rainwater infiltration and stop flooding.',
    ],
    advantages: [
      'Organic manure & microbes improve soil texture permanently without harming rivers.',
    ],
    disadvantages: [
      'Overuse of artificial chemical fertilisers hardens soil and washes into streams (eutrophication).',
    ],
    table: {
      title: 'Comparing Sandy, Loamy, and Clay Soils',
      headers: ['Property', 'Sandy', 'Loamy (Best!)', 'Clay'],
      rows: [
        ['Particle size', 'Large', 'Balanced mix', 'Very tiny'],
        ['Water drainage', 'Too fast', 'Moderate / ideal', 'Very slow (waterlogs)'],
        ['Aeration', 'High', 'Good', 'Poor'],
        ['Farming value', 'Low', 'Excellent', 'Difficult when wet/hard'],
      ],
    },
    diagram: {
      title: 'Simple Soil Profile Horizons',
      ascii:
`   [O/A: Dark Topsoil + Humus + Roots + Microbes]  <-- MOST FERTILE!
   [B:   Subsoil (lighter, minerals, deeper roots)]
   [C:   Weathered Rock]
   [R:   Solid Bedrock]`,
      description: 'Nearly all crop roots and beneficial microbes live inside the thin dark topsoil horizon—protecting it from erosion is vital.',
    },
    workedExamples: [
      {
        problem: 'Explain three ways earthworms directly improve farm soil fertility.',
        steps: ['Tunnels aerate, casts enrich, leaves dragged down mix humus.'],
        answer: 'They burrow tunnels for air and drainage, drag organic leaves underground to form humus, and excrete mineral-rich worm casts.',
      },
      {
        problem: 'Why is burning crop stubble after harvest harmful to topsoil?',
        steps: ['Heat destroys humus and kills beneficial living soil organisms.'],
        answer: 'It kills helpful earthworms and microbes, burns away humus/nitrogen, and exposes bare soil to erosion.',
      },
      {
        problem: 'Which soil type is best for growing tomatoes and maize, and why?',
        steps: ['Loam balances moisture, oxygen, and humus.'],
        answer: 'Loamy soil, because it holds enough moisture and humus while draining excess water so roots still breathe air.',
      },
    ],
    keyPoints: [
      'Loamy soil is best for farming (balanced air, water, humus).',
      'Earthworms aerate and mix humus; bacteria decompose and cycle nitrogen.',
      'Protect topsoil via mulching, compost, cover crops — NO bush burning!',
    ],
    topicSummary: 'Healthy soil is a living ecosystem driven by humus, earthworms, and soil microbes; sustainable care preserves topsoil fertility for future harvests.',
    practiceQuestions: [
      { question: 'List the five main components of fertile soil.', answer: 'Mineral particles, humus (organic matter), water, air, and living soil organisms.' },
      { question: 'Why is loamy soil preferred over sandy or clay soil for farming?', answer: 'It balances drainage, aeration, water retention, and rich humus nutrients.' },
      { question: 'Give two benefits of mulching a vegetable bed.', answer: 'Conserves soil moisture by slowing evaporation, suppresses weeds, and adds humus as it decays.' },
      { question: 'State two useful roles of earthworms in soil.', answer: 'Burrowing aerates/drains soil and dragging dead leaves underground increases humus fertility.' },
      { question: 'Give two ways bush burning harms soil.', answer: 'Kills beneficial microbes/earthworms and destroys humus while exposing bare soil to erosion.' },
      { question: 'Name the darkest, most fertile upper layer of a soil profile.', answer: 'Topsoil (Horizon A).' },
    ],
  },
  {
    id: 'jss3-biology-t3-s4',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'biology',
    order: 4,
    title: 'Public Health & Sanitation Agencies',
    summary: 'Know the mandates of Nigeria’s health and environmental bodies (NAFDAC, NCDC, NDLEA, WHO, Red Cross) and practical community sanitation.',
    readMinutes: 9,
    notes: [
      'NAFDAC regulates and monitors food, drugs, cosmetics, and bottled/sachet water for safety in Nigeria.',
      'NCDC (Nigeria Centre for Disease Control) tracks epidemics, labs, and infectious outbreaks (Lassa fever, cholera, COVID-19).',
      'NDLEA fights illicit drug trafficking and abuse across Nigeria.',
      'WHO (World Health Organization) coordinates global health standards, vaccines, and disease eradication.',
      'Community sanitation: clean drains, proper refuse bins, safe drinking water, covered toilets, and food inspection.',
    ],
    introduction:
      'Safe sachet water, genuine malaria tablets, rapid outbreak alerts, and clean town markets do not happen by accident! Dedicated public health agencies work alongside clean-minded citizens to keep entire cities safe from preventable disease.',
    definitions: [
      { term: 'Public Health', meaning: 'Organised community and government efforts to prevent disease, prolong life, and promote healthy living.' },
      { term: 'Sanitation', meaning: 'Providing safe sewage disposal, clean drinking water, refuse management, and clean living spaces.' },
      { term: 'Epidemic', meaning: 'A rapid surge of an infectious disease above normal levels across a community or region.' },
    ],
    formulas: [
      { label: 'Agency match trick', expression: 'Fake drugs/water → NAFDAC | Outbreaks → NCDC | Illegal drugs → NDLEA | Global → WHO', notes: 'Easy BECE objective recall!' },
    ],
    sections: [
      {
        heading: 'Checking Safety Before You Buy',
        paragraphs: [
          'Always verify a valid **NAFDAC registration number**, intact seal, and unexpired date on bottled water, canned food, and medicines. Never purchase unlabelled street drugs from open bus-stop hawkers!'
        ],
      },
    ],
    typesList: [
      { name: 'NAFDAC', description: 'National Agency for Food and Drug Administration and Control.', example: 'Bans fake/expired drugs & unsafe water' },
      { name: 'NCDC', description: 'Nigeria Centre for Disease Control and Prevention.', example: 'Monitors cholera, Lassa fever, polio' },
      { name: 'NDLEA', description: 'National Drug Law Enforcement Agency.', example: 'Curbs narcotics & drug abuse' },
      { name: 'WHO / Red Cross', description: 'Global health & emergency humanitarian relief.', example: 'Vaccination drives, blood donation, first aid' },
    ],
    characteristics: [
      'Agencies enforce laws, inspect markets, run labs, and educate citizens.',
      'Public health succeeds best when individuals keep personal sanitation habits daily.',
    ],
    advantages: [
      'Stops fake medicines and controls epidemics swiftly before wide loss of life.',
    ],
    disadvantages: [
      'Underfunding and ignoring street hygiene undermine agency enforcement.',
    ],
    table: {
      title: 'Key Public Health Agencies At a Glance',
      headers: ['Acronym', 'Scope', 'Primary Mandate'],
      rows: [
        ['NAFDAC', 'Nigeria', 'Food, water, cosmetics & drug safety'],
        ['NCDC', 'Nigeria', 'Outbreak surveillance & disease control'],
        ['NDLEA', 'Nigeria', 'Illegal drug control & abuse prevention'],
        ['WHO', 'Global (UN)', 'International health policy & vaccines'],
        ['Red Cross', 'Global/Local', 'First aid, disaster relief & blood drives'],
      ],
    },
    diagram: {
      title: 'Partnership for Healthy Communities',
      ascii:
`   [Citizens: hygiene & clean drains]  <==>  [Agencies: NAFDAC, NCDC, WHO]
                                      |
                           [Disease-Free Community!]`,
      description: 'Government regulators and clean everyday community habits reinforce each other.',
    },
    workedExamples: [
      {
        problem: 'A shop sells expired cough syrup without a registration number. Which Nigerian agency should investigate?',
        steps: ['Regulating safe drugs & foods = NAFDAC.'],
        answer: 'NAFDAC.',
      },
      {
        problem: 'A village reports a sudden spike in cholera cases after flooding. Which agency coordinates lab response?',
        steps: ['Infectious outbreak tracking = NCDC.'],
        answer: 'NCDC (Nigeria Centre for Disease Control).',
      },
      {
        problem: 'List three simple habits preventing cholera during Nigeria’s rainy season.',
        steps: ['Clean water, handwashing, safe toilets.'],
        answer: 'Boiling/treating drinking water, washing hands with soap after toilet use, and covering food away from flies.',
      },
    ],
    keyPoints: [
      'NAFDAC = food/drug/water safety; NCDC = outbreaks; NDLEA = illicit drugs.',
      'WHO = UN global health; Red Cross = humanitarian relief & first aid.',
      'Always check NAFDAC numbers and expiry dates before buying.',
    ],
    topicSummary: 'Public health agencies protect food, medicines, and outbreak control—working hand in hand with everyday family sanitation to prevent disease.',
    practiceQuestions: [
      { question: 'Write the full meaning of NAFDAC and state one of its duties.', answer: 'National Agency for Food and Drug Administration and Control — ensures safety/quality of food, water, cosmetics, and medicines.' },
      { question: 'Which agency tracks infectious outbreaks like Lassa fever and cholera in Nigeria?', answer: 'NCDC (Nigeria Centre for Disease Control).' },
      { question: 'What is the main duty of NDLEA?', answer: 'Fighting illegal drug trafficking and curbing drug abuse.' },
      { question: 'Name two services provided by the Red Cross.', answer: 'Emergency first aid, disaster relief, and organising voluntary blood donations.' },
      { question: 'State two checks you should perform before taking any packaged medicine.', answer: 'Check the expiry date, unbroken seal, valid NAFDAC registration number, and pharmacist prescription.' },
      { question: 'What does WHO stand for?', answer: 'World Health Organization.' },
    ],
  },
  {
    id: 'jss3-biology-t3-s5',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'biology',
    order: 5,
    title: 'Conservation of Natural Resources',
    summary: 'Differentiate renewable vs non-renewable resources and explain forest, wildlife, water, and soil conservation including Nigerian parks.',
    readMinutes: 10,
    notes: [
      'Conservation is the wise, sustainable use and protection of natural resources so future generations still benefit.',
      'Renewable resources replenish naturally if managed wisely (forests, fish, water, solar, wind).',
      'Non-renewable resources exist in fixed finite amounts (crude oil, coal, natural gas, gold, limestone).',
      'Methods: afforestation (replanting trees), game reserves (Yankari, Cross River, Okomu), fishing mesh regulations, anti-poaching laws, 3 Rs recycling.',
    ],
    introduction:
      'Once a rare elephant or forest species disappears into extinction, no factory on Earth can ever bring it back! Conservation protects Nigeria’s wildlife, rivers, forests, and fertile soil so tomorrow’s citizens inherit a thriving country.',
    definitions: [
      { term: 'Conservation', meaning: 'Planned careful management and protection of natural resources to prevent waste, depletion, and extinction.' },
      { term: 'Renewable Resource', meaning: 'A resource that regrows or replenishes naturally within a human timescale (trees, water, solar).' },
      { term: 'Non-Renewable Resource', meaning: 'A finite resource formed over millions of years that cannot be quickly replaced once used (crude oil, coal, tin).' },
      { term: 'Afforestation', meaning: 'Planting trees deliberately on bare land to restore forests, shade, and soil protection.' },
    ],
    formulas: [
      { label: 'Resource split', expression: 'Renewable (trees, sun, water)  vs  Non-renewable (oil, coal, metals)', notes: 'Even renewables disappear if harvested faster than they regrow!' },
    ],
    sections: [
      {
        heading: 'Famous Nigerian Conservation Sites',
        paragraphs: [
          '**Yankari Game Reserve** (Bauchi) protects elephants, baboons, and warm springs. **Cross River National Park** preserves ancient tropical rainforest and endangered gorillas. **Okomu National Park** (Edo) and **Gashaka-Gumti** (Taraba/Adamawa) safeguard rare monkeys, birds, and watersheds while generating eco-tourism income!'
        ],
      },
    ],
    typesList: [
      { name: 'Forest Conservation', description: 'Afforestation, stop illegal logging & bush burning.', example: 'Community tree-planting drives' },
      { name: 'Wildlife Conservation', description: 'National parks, anti-poaching bans.', example: 'Yankari, Okomu, Cross River parks' },
      { name: 'Water & Soil Conservation', description: 'Stop oil spills, contour ploughing, dams.', example: 'Mulching & clean drainage laws' },
    ],
    characteristics: [
      'Balanced conservation allows sustainable harvesting without wiping out breeding stock.',
      'Fishing nets with wider mesh let young baby fish escape and grow.',
    ],
    advantages: [
      'Preserves biodiversity, rainfall patterns, clean drinking water, medicinal plants, and eco-tourism revenue.',
    ],
    disadvantages: [
      'Poaching, illegal logging, and oil spills threaten parks faster than rangers can patrol.',
    ],
    table: {
      title: 'Renewable vs Non-Renewable Resources',
      headers: ['Type', 'Examples', 'Management Goal'],
      rows: [
        ['Renewable', 'Forests, fish, rivers, sunlight, wind', 'Use sustainably; replant/allow breeding'],
        ['Non-renewable', 'Crude oil, coal, gas, tin, limestone', 'Conserve, recycle metals, shift to renewables'],
      ],
    },
    diagram: {
      title: 'Pillars of Natural Resource Conservation',
      ascii:
`   [CONSERVATION] = Afforestation + Game Parks + Anti-Poaching + Recycling`,
      description: 'Protecting plants, wildlife, soil, and water together maintains stable rainfall and food security.',
    },
    workedExamples: [
      {
        problem: 'Why do fisheries ban tiny-mesh fishing nets in lagoons and rivers?',
        steps: ['Tiny meshes trap baby fish before they ever reproduce.'],
        answer: 'To allow young fish to escape, grow, and reproduce so future fish stocks do not collapse.',
      },
      {
        problem: 'State two ways afforestation fights climate change and erosion.',
        steps: ['Trees absorb CO₂ and roots bind soil.'],
        answer: 'Tree leaves absorb CO₂ (reducing warming) while roots anchor topsoil against rain and wind erosion.',
      },
      {
        problem: 'Name two national parks or game reserves in Nigeria.',
        steps: ['Recall flagship protected areas.'],
        answer: 'Yankari Game Reserve (Bauchi) and Cross River National Park (or Okomu, Kainji Lake, Gashaka-Gumti).',
      },
    ],
    keyPoints: [
      'Conservation = wise sustainable use for today and future generations.',
      'Renewable (regrows) vs Non-renewable (finite fossil fuels/minerals).',
      'Key parks: Yankari, Cross River, Okomu, Kainji Lake, Gashaka-Gumti.',
    ],
    topicSummary: 'Conserving forests, wildlife, water, and finite minerals through parks, afforestation, smart fishing rules, and recycling secures Nigeria’s biodiversity and future prosperity.',
    practiceQuestions: [
      { question: 'Define conservation of natural resources.', answer: 'Wise, planned management and protection of natural resources so they are not wasted or depleted for future generations.' },
      { question: 'Distinguish renewable from non-renewable resources with two examples each.', answer: 'Renewable replenish naturally (trees, water, solar); non-renewable are finite once used (crude oil, coal, tin).' },
      { question: 'Name three wildlife reserves or national parks in Nigeria.', answer: 'Yankari Game Reserve, Cross River National Park, and Okomu National Park (or Kainji Lake).' },
      { question: 'What is afforestation and why is it encouraged in northern Nigeria?', answer: 'Planting trees on bare land to stop desert encroachment, cut wind erosion, and provide shade.' },
      { question: 'Give two reasons why endangered animals should not be poached.', answer: 'Prevents permanent extinction, protects balanced food webs, and preserves eco-tourism income.' },
      { question: 'How does recycling aluminium cans help conserve non-renewable resources?', answer: 'It reduces the need to mine finite bauxite ore from the earth and saves huge energy.' },
    ],
  },
  {
    id: 'jss3-biology-t3-s6',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'biology',
    order: 6,
    title: 'Biological Drawings & Labelling Rules',
    summary: 'Follow exact WAEC/BECE biological drawing rules: sharp HB pencil, clean continuous lines, no shading, horizontal ruled labels, title, and magnification.',
    readMinutes: 9,
    notes: [
      'Use a SHARP HB pencil ONLY — NEVER ink pens or coloured pencils!',
      'Draw LARGE, neat, continuous single outlines — NO sketchy feathery lines and NO artistic shading!',
      'Label lines must be STRAIGHT, RULED, HORIZONTAL where possible, NEVER cross each other, and touch the exact part (no arrowheads!).',
      'Always write a clear descriptive TITLE underneath (e.g., "Diagram of a longitudinal section of a mango fruit").',
      'Calculate and state MAGNIFICATION: M = Drawing size ÷ Actual specimen size (written as ×2, ×0.5, etc. — NO units!).',
    ],
    introduction:
      'Brilliant biology students lose 6–8 easy practical marks simply by shading a leaf artfully, forgetting a title, or drawing crossed wavy label arrows! Following strict biological drawing conventions turns practical questions into guaranteed marks.',
    definitions: [
      { term: 'Magnification', meaning: 'Ratio showing how many times larger or smaller a drawing is compared to the real specimen (Drawing ÷ Actual).' },
      { term: 'Guideline (Label Line)', meaning: 'A clean ruled straight line connecting a drawn feature directly to its written name without arrowheads or crossing.' },
    ],
    formulas: [
      { label: 'Magnification formula', expression: 'M = Length of drawing ÷ Actual length of specimen', notes: 'Convert both lengths to the EXACT same unit (e.g., both mm or both cm) first! No unit on M (write ×2.5).' },
    ],
    sections: [
      {
        heading: 'The 7 Golden Rules of Biological Drawing',
        paragraphs: [
          '1) Sharp HB pencil only. 2) Large (~half a page or 8–10 cm). 3) Clear continuous lines (no wooly sketches). 4) Zero shading/colouring. 5) Ruled straight label lines with NO arrowheads and NO crossing. 6) Printed neat horizontal labels outside the drawing. 7) Underlined descriptive Title + Magnification.'
        ],
      },
    ],
    typesList: [
      { name: 'Title Format', description: 'Underlined caption naming view & specimen.', example: 'Transverse section of a tomato' },
      { name: 'Magnification (×)', description: 'Drawing length ÷ Real length.', example: '10 cm / 5 cm = ×2' },
    ],
    characteristics: [
      'Both lengths must share identical units before dividing.',
      'No arrowheads on biology guideline pointers.',
      'Do NOT spell biological labels lazily (misspellings lose marks!).',
    ],
    advantages: [
      'Sharp uniform diagrams communicate structure accurately across science worldwide.',
    ],
    disadvantages: [
      'Artistic pencil shading hides clean anatomical lines and gets penalised.',
    ],
    table: {
      title: 'DOs vs DON’Ts in Biological Drawing',
      headers: ['DO ✅', 'DON’T ❌'],
      rows: [
        ['Sharp HB pencil', 'Biros / felt pens / colour pencils'],
        ['Single clean continuous lines', 'Feathery sketchy lines'],
        ['NO shading at all', 'Artistic charcoal shading'],
        ['Ruled straight non-crossing lines', 'Wavy crossed lines with arrowheads'],
        ['Title + magnification (×2)', 'No title or forgetting "×"'],
      ],
    },
    diagram: {
      title: 'Clean Labelled Leaf Example',
      ascii:
`          ___
         / | \\__________ Leaf blade (lamina)
        |  |  |_________ Midrib
         \\_|_/__________ Petiole (leaf stalk)
   Diagram of a simple dicot leaf (×1)`,
      description: 'Notice straight horizontal non-crossing guidelines, no arrowheads, clean outline, and descriptive title with magnification.',
    },
    workedExamples: [
      {
        problem: 'A real cockroach is 4 cm long and your neat drawing measures 10 cm long. Calculate the magnification.',
        steps: ['M = Drawing / Actual = 10 cm / 4 cm = 2.5.'],
        answer: '×2.5 (no units!).',
      },
      {
        problem: 'A pollen grain measures 0.05 mm across and a drawing is 25 mm wide. Find magnification.',
        steps: ['Same units (mm): M = 25 / 0.05 = 500.'],
        answer: '×500.',
      },
      {
        problem: 'Spot 3 mistakes: A student sketches a bean seed with blue biro, shades the cotyledon dark, and uses crossed arrows for labels.',
        steps: ['Check against the 7 golden rules.'],
        answer: '1) Used pen instead of HB pencil. 2) Shaded the drawing. 3) Crossed label lines and used arrowheads.',
      },
    ],
    keyPoints: [
      'HB pencil, large, continuous lines, NO shading.',
      'Straight ruled guidelines — NO arrowheads, NO crossing.',
      'Always include Title + Magnification (Drawing ÷ Actual, written as ×N).',
    ],
    topicSummary: 'Accurate biological diagrams reward scientific clarity—clean unshaded pencil outlines, straight non-crossing guidelines, exact titles, and correct magnification ratios.',
    practiceQuestions: [
      { question: 'Write the formula for calculating biological magnification.', answer: 'Magnification = Length of drawing ÷ Actual length of specimen (both in the same unit).' },
      { question: 'A leaf is 6 cm long and drawn 9 cm long. Find its magnification.', answer: '9 / 6 = ×1.5.' },
      { question: 'List four rules for drawing correct biological label lines.', answer: 'Use a ruler, keep lines straight/horizontal, never cross lines, and never put arrowheads at the ends.' },
      { question: 'Why is shading prohibited in standard BECE/WAEC biological drawings?', answer: 'Shading obscures sharp structural outlines and reduces scientific clarity.' },
      { question: 'What writing tool should be used for biological diagrams?', answer: 'A sharp HB pencil only.' },
      { question: 'Should magnification include units like "cm"? Explain.', answer: 'No — it is a pure ratio (units cancel out), written with a multiplication sign such as ×2.' },
    ],
  },
  {
    id: 'jss3-biology-t3-s7',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'biology',
    order: 7,
    title: 'BECE Biology Objective Speed Drill',
    summary: 'Drill high-yield BECE Biology recall traps—organelles, enzymes, heart vessels, excretory organs, genetics ratios, and biomes.',
    readMinutes: 11,
    notes: [
      'Fast traps: Bile has NO enzyme; Faeces is EGESTION (not excretion!); Pulmonary artery carries DEOXYGENATED blood!',
      'Fertilisation = oviduct; Implantation = uterus; Urea formed = liver (excreted = kidney!).',
      'Plants: Xylem = water up; Phloem = sugars both ways; Guard cells control stomata.',
      'Genetics: AS × AS → 25% AA, 50% AS, 25% SS; Tt × Tt → 3:1 phenotype.',
      'Antibiotics kill BACTERIA only — never viruses.',
    ],
    introduction:
      'Most BECE Biology objective questions recycle the exact same high-yield facts and classic traps year after year! Reviewing them in rapid contrast pairs locks instant precision into your memory.',
    definitions: [
      { term: 'Classic Trap Pair', meaning: 'Two easily confused biology terms tested side-by-side (e.g., ureter vs urethra, mitosis vs meiosis).' },
    ],
    formulas: [
      { label: 'Speed recall chain', expression: 'Urea made: Liver | Removed: Kidney | Stored urine: Bladder', notes: 'Read the EXACT verb ("formed" vs "excreted"!).' },
    ],
    sections: [
      {
        heading: 'Top 8 Instant-Mark BECE Biology Fact Pairs',
        paragraphs: [
          '1) **Tendon** (muscle–bone) vs **Ligament** (bone–bone). 2) **Ureter** (kidney–bladder) vs **Urethra** (bladder–out). 3) **Xylem** (water up) vs **Phloem** (food up/down). 4) **Mitosis** (2 identical 2n) vs **Meiosis** (4 varied n). 5) **Artery** (away, thick) vs **Vein** (toward, valves). 6) **Insulin** (lowers sugar) vs **Adrenaline** (fight-or-flight). 7) **Cerebrum** (thought) vs **Cerebellum** (balance) vs **Medulla** (breathing/heart). 8) **Biotic** (living) vs **Abiotic** (non-living: light, temp, pH).'
        ],
      },
    ],
    typesList: [
      { name: 'Food Tests Drill', description: 'Iodine, Benedict’s, Biuret.', example: 'Starch → blue-black' },
      { name: 'Deficiency Diseases', description: 'Vitamin/mineral gaps.', example: 'Vit C = scurvy; Vit D = rickets; Iodine = goitre' },
      { name: 'Vector Match', description: 'Insect → disease.', example: 'Anopheles = malaria; Tsetse = sleeping sickness' },
    ],
    characteristics: [
      'Watch words like "EXCEPT", "NOT", and "ONLY" carefully in MCQs.',
    ],
    advantages: [
      'Clears Paper I Biology questions fast with minimal second-guessing.',
    ],
    disadvantages: [
      'Confusing similar-sounding pairs (ureter/urethra, xylem/phloem) drops easy points.',
    ],
    table: {
      title: 'Vitamin & Mineral Deficiency Rapid Review',
      headers: ['Nutrient', 'Deficiency Disease', 'Good Food Source'],
      rows: [
        ['Vitamin A', 'Night blindness', 'Carrots, palm oil, leafy greens'],
        ['Vitamin C', 'Scurvy (bleeding gums)', 'Oranges, guava, tomatoes'],
        ['Vitamin D / Calcium', 'Rickets (soft bent bones)', 'Sunlight, milk, fish'],
        ['Iron', 'Anaemia (fatigue)', 'Liver, beans, dark greens'],
        ['Iodine', 'Goitre (swollen neck)', 'Iodised salt, seafood'],
      ],
    },
    diagram: {
      title: 'Rapid Elimination Check',
      ascii:
`   [Spot Keyword: "EXCEPT/NOT"] -> [Cross Out 2 Obvious Wrongs] -> [Match Exact Pair!]`,
      description: 'Slowing down just 1 second on keywords like NOT and EXCEPT saves easy marks.',
    },
    workedExamples: [
      {
        problem: 'Quick Drill: Which organ produces bile AND forms urea?',
        steps: ['Bile + deamination of excess amino acids both occur in the liver.'],
        answer: 'The liver.',
      },
      {
        problem: 'Quick Drill: A student tests urine with Benedict’s solution + heat and gets brick-red precipitate. What does this suggest?',
        steps: ['Brick-red = glucose (reducing sugar) present → diabetes mellitus.'],
        answer: 'Glucose in urine — a classic indicator of diabetes mellitus.',
      },
      {
        problem: 'Quick Drill: Which blood cell transports oxygen using haemoglobin?',
        steps: ['Biconcave enucleated cell.'],
        answer: 'Red blood cell (erythrocyte).',
      },
    ],
    keyPoints: [
      'Watch "formed in liver / excreted by kidney", ureter vs urethra, tendon vs ligament.',
      'Deficiencies: A=night blindness, C=scurvy, D=rickets, Iodine=goitre, Iron=anaemia.',
      'Always double-check EXCEPT/NOT questions.',
    ],
    topicSummary: 'High-speed mastery of classic biology pairs, food tests, deficiency diseases, and agency matches builds unstoppable confidence for BECE Paper I.',
    practiceQuestions: [
      { question: 'Name the deficiency disease caused by lack of Vitamin C.', answer: 'Scurvy (bleeding gums).' },
      { question: 'Which vector transmits sleeping sickness?', answer: 'The tsetse fly.' },
      { question: 'Which blood vessel carries oxygenated blood from lungs to heart?', answer: 'Pulmonary vein.' },
      { question: 'Which tissue moves manufactured sucrose from leaves to yam tubers?', answer: 'Phloem.' },
      { question: 'State the reagent used to test for protein.', answer: 'Biuret reagent (turns purple/violet).' },
      { question: 'Which brain region controls balance while riding a bicycle?', answer: 'The cerebellum.' },
    ],
  },
  {
    id: 'jss3-biology-t3-s8',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'biology',
    order: 8,
    title: 'BECE Biology Full Mock Exam',
    summary: 'Apply full structured answers, accurate terminology, Punnett squares, and clean biological sketches to BECE Biology theory prompts.',
    readMinutes: 12,
    notes: [
      'Answer theory questions with numbered crisp points matching the exact marks allocated (e.g., 4 marks → 4 clear distinct points!).',
      'Underline or name biological terms accurately (osmosis, diffusion, photosynthesis, transpiration, phagocytosis).',
      'Draw comparison tables neatly whenever asked to "differentiate" or "compare".',
      'Include magnification (×) and HB-pencil non-crossing guidelines on every required sketch.',
    ],
    introduction:
      'BECE Biology theory rewards clarity, precise vocabulary, and matching the exact mark count! This final capstone mock combines genetics, ecology, physiology, and sanitation with model high-scoring answers.',
    definitions: [
      { term: 'Command Word', meaning: 'Action word in a question guiding depth: "State" (brief), "Describe" (what happens), "Explain" (why/how!).' },
    ],
    formulas: [
      { label: 'Theory answer rule', expression: 'Exact count requested + precise term + brief reason = Full marks!', notes: 'Never write vague one-word answers to an "Explain" question.' },
    ],
    sections: [
      {
        heading: 'Using Command Words Properly',
        paragraphs: [
          'If asked to **State**, give crisp bullet facts. If asked to **Differentiate**, draw a neat two-column table contrasting matching features (e.g., both say "wall thickness" in the same row!). If asked to **Explain**, always include "**because**..." linking cause directly to biological effect.'
        ],
      },
    ],
    typesList: [
      { name: 'Physiology Essay', description: 'Heart, digestion, kidney, reflex arc.', example: 'Sequential numbered steps' },
      { name: 'Genetics Cross', description: 'Parents → gametes → Punnett → ratios.', example: 'Show BOTH genotype & phenotype ratios!' },
      { name: 'Ecology & Health', description: 'Food webs, nutrient cycles, agencies.', example: 'State practical Nigerian examples' },
    ],
    characteristics: [
      'Neatly ruled tables for "compare/differentiate" prompts.',
      'Full labelled diagrams with Title and Magnification.',
    ],
    advantages: [
      'Maximises structured marks across every section of Paper II.',
    ],
    disadvantages: [
      'Mixing two unrelated facts in one vague sentence loses clear credit.',
    ],
    table: {
      title: 'Theory Command-Word Guide',
      headers: ['Command Word', 'What Examiners Expect'],
      rows: [
        ['State / List', 'Short direct facts (exact number asked)'],
        ['Define', 'Complete formal textbook meaning'],
        ['Explain', 'Mechanism / cause–effect ("because...")'],
        ['Compare / Differentiate', 'Matched feature-by-feature table'],
      ],
    },
    diagram: {
      title: 'Genetics Full-Mark Layout',
      ascii:
`   Parental phenotypes -> Parental genotypes -> Gametes
                                                  |
     Phenotypic & Genotypic Ratios <-- [Punnett Square]`,
      description: 'Showing all five steps guarantees full marks even on multi-part genetics questions.',
    },
    workedExamples: [
      {
        problem: 'Mock Q1: Two healthy AS parents have children. Use a full genetic layout to show the chance of an SS child.',
        steps: [
          'Parents: AS × AS. Gametes: A, S and A, S.',
          'Punnett outcomes: AA, AS, AS, SS.',
          'Probability of SS = 1 out of 4 = 25%.',
        ],
        answer: 'Genotype ratio 1 AA : 2 AS : 1 SS (25% chance of SS sickle cell anaemia).',
      },
      {
        problem: 'Mock Q2: Give three differences between aerobic and anaerobic respiration in a neat format.',
        steps: ['Match oxygen, site, energy yield, and end products side by side.'],
        answer: 'Aerobic uses O₂ (mitochondria, large ATP, CO₂ + H₂O). Anaerobic uses no O₂ (cytoplasm, small ATP, lactic acid in animals / ethanol + CO₂ in yeast).',
      },
      {
        problem: 'Mock Q3: Explain two reasons why reforestation helps prevent flooding in Nigerian cities.',
        steps: ['Link roots/canopy to water infiltration and slowing runoff.'],
        answer: 'Tree canopies break heavy raindrop force while deep roots hold soil open so rainwater soaks underground instead of rushing off in floods.',
      },
    ],
    keyPoints: [
      'Match command words ("State" vs "Explain" vs "Differentiate").',
      'Show all 5 steps in genetics crosses.',
      'Use neat matched tables for comparison questions.',
    ],
    topicSummary: 'Clear structure, exact terminology, matched comparison tables, and neat HB-pencil diagrams turn JSS3 Biology knowledge into top BECE distinction scores.',
    practiceQuestions: [
      { question: 'Write the balanced equation for aerobic respiration.', answer: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP energy.' },
      { question: 'Give three differences between arteries and veins.', answer: 'Arteries carry blood away from heart, have thick muscular walls, high pressure, no valves; veins return blood to heart, thin walls, low pressure, with valves.' },
      { question: 'Trace the path of a nerve impulse during a hand-withdrawal reflex.', answer: 'Hot stimulus → Skin receptor → Sensory neuron → Relay neuron (spinal cord) → Motor neuron → Arm muscle contracts.' },
      { question: 'Explain why NAFDAC requires registration numbers on bottled water.', answer: 'To guarantee water has been tested safe, hygienic, and free from harmful germs or toxic chemicals.' },
      { question: 'Name the two stages where chromosomes halve and restore in human life cycle.', answer: 'Meiosis halves (46 → 23 in gametes); fertilisation restores (23 + 23 → 46 in zygote).' },
      { question: 'Calculate magnification of a 12 cm diagram representing a 4 cm grasshopper.', answer: '12 / 4 = ×3.' },
    ],
  },
];
