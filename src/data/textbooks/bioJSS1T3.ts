import type {LessonTopic} from '../../types';

export const BIO_JSS1_T3_TOPICS: LessonTopic[] = [
  {
    id: 'jss1-biology-t3-s1',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'biology',
    order: 1,
    title: 'Reproduction & Puberty Care',
    summary: 'Understanding asexual vs sexual reproduction, physical/emotional puberty changes in boys and girls, menstrual hygiene, and responsible self-care.',
    readMinutes: 12,
    notes: [
      '**Puberty** is a completely **normal, healthy stage** where children mature physically and emotionally into young adults (ages ~9–15)!',
      'Cleanliness, bathing twice daily, balanced food, and trusted adult guidance keep puberty confident and healthy.',
    ],
    introduction:
      'Have you noticed voices deepening, sudden height spurts, or skin changing? That is **puberty** — nature’s natural milestone preparing living organisms eventually for **reproduction**, the continuation of every species on Earth!',
    definitions: [
      {term: 'Reproduction', meaning: 'Biological process creating **new offspring** of the same species so life continues.'},
      {term: 'Puberty', meaning: 'Adolescent transition stage triggered by hormones (**testosterone** in boys, **oestrogen** in girls) maturing reproductive organs.'},
      {term: 'Menstruation', meaning: 'Normal healthy monthly shedding of the uterine lining in adolescent girls and women.'},
      {term: 'Fertilisation', meaning: 'Fusion of a male gamete (**sperm**) and female gamete (**egg/ovum**) forming a **zygote**.'},
    ],
    formulas: [
      {label: 'Human Sexual Reproduction Flow', expression: 'Sperm (male) + Egg (female) --[Fertilisation]--> Zygote → Embryo → Baby', notes: 'Compare **asexual** (1 parent clone, e.g., yeast budding) vs **sexual** (2 parents, varied offspring).'},
    ],
    sections: [
      {
        heading: 'Normal Puberty Changes (Boys vs Girls)',
        paragraphs: [
          '**Boys**: deeper voice, broader shoulders, facial/chest/armpit hair, growth spurt, sperm production. **Girls**: wider hips, breast development, armpit/pubic hair, growth spurt, onset of **menstruation** (*menarche*). **Both**: occasional acne/pimples, stronger sweat odour, shifting moods — totally normal!',
        ],
      },
      {
        heading: 'Menstrual Hygiene & Respectful Self-Care',
        paragraphs: [
          'Girls should change **clean sanitary pads every 4–6 hours**, wash gently with clean water, dispose of wrapped pads safely inside bins (never flush!), and eat iron-rich foods. Everyone benefits from daily bathing, sports, honest questions to parents/counsellors, and **zero teasing**!',
        ],
      },
    ],
    typesList: [
      {name: 'Asexual Reproduction', description: 'One parent only; offspring identical.', example: 'Yam tubers, yeast budding.'},
      {name: 'Sexual Reproduction', description: 'Two gametes fuse; offspring varied.', example: 'Humans, goats, hibiscus flowers.'},
    ],
    characteristics: [
      'Everyone enters puberty on their own unique timeline — early or late is completely normal!',
      'Puberty hormones temporarily boost oil/sweat glands — wash face gently twice daily.',
      'True maturity combines physical growth with **emotional self-control and respect**.',
    ],
    advantages: [
      'Accurate puberty knowledge removes fear, myths, and embarrassment completely.',
    ],
    disadvantages: [
      'Poor menstrual hygiene causes avoidable infections; early unprotected choices harm youth education and health.',
    ],
    table: {
      title: 'Puberty Changes Overview',
      headers: ['Aspect', 'Boys', 'Girls'],
      rows: [
        ['Main Hormone', 'Testosterone', 'Oestrogen / Progesterone'],
        ['Body Shape', 'Broader shoulders', 'Wider hips, breast growth'],
        ['Voice / Skin', 'Voice deepens; facial hair', 'Softer pitch; acne possible'],
        ['Milestone', 'Sperm production begins', 'Menstruation begins'],
      ],
    },
    diagram: {
      title: 'Two Paths of Reproduction',
      ascii: '  Asexual: [1 Parent] -----------------> [Identical Clone]\n  Sexual:  [Sperm + Egg] -> [Zygote] -> [Unique Offspring!]',
      description: 'Sexual reproduction mixes parental traits, increasing variety and survival resilience.',
    },
    workedExamples: [
      {
        problem: 'Give **three practical hygiene habits** that help teenagers stay fresh and confident during puberty.',
        steps: [
          'Bathe **daily with soap & clean water**, especially underarms and after sports.',
          'Wash face gently twice daily to reduce clogged pores/acne (never squeeze fiercely!).',
          'Change into clean cotton underwear daily; girls change sanitary pads every 4–6 hours.',
        ],
        answer: 'Daily bathing, gentle face washing, clean clothes, and regular sanitary pad changes.',
      },
    ],
    keyPoints: [
      'Reproduction continues species (asexual = 1 parent; sexual = sperm + egg).',
      'Puberty is normal and occurs on individual timelines.',
      'Menstruation is a healthy monthly biological cycle — never shameful!',
      'Bathing, clean pads, iron-rich diet, and trusted adult guidance support healthy growth.',
    ],
    topicSummary: 'Understanding reproduction and puberty replaces myths with confidence, respect, and healthy self-care.',
    practiceQuestions: [
      {question: 'Distinguish between asexual and sexual reproduction with one example each.', answer: 'Asexual involves one parent producing identical clones (e.g., yam tuber/yeast). Sexual fuses male and female gametes (e.g., humans, flowering plants).'},
      {question: 'List two physical puberty changes unique to boys and two unique to girls.', answer: 'Boys: voice deepens, facial hair grows. Girls: breast development, menstruation begins.'},
      {question: 'Name two puberty changes shared by BOTH boys and girls.', answer: 'Rapid height growth spurt, armpit/pubic hair, stronger sweat/body odour, acne, emotional shifts.'},
      {question: 'Define fertilisation clearly.', answer: 'Fusion of a male sperm nucleus and a female egg (ovum) nucleus to form a zygote.'},
      {question: 'State two good menstrual hygiene practices for adolescent girls.', answer: 'Change clean sanitary pads every 4–6 hours, wrap and bin used pads safely (do not flush), and bathe daily with clean water.'},
      {question: 'Who should teenagers consult when confused about bodily changes during puberty?', answer: 'Trusted adults such as parents, school counsellors, biology teachers, or qualified doctors/nurses.'},
    ],
  },
  {
    id: 'jss1-biology-t3-s2',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'biology',
    order: 2,
    title: 'Microorganisms (Friends & Foes)',
    summary: 'Exploring helpful and harmful bacteria, fungi, viruses, and protozoa — yoghurt/bread making, decomposition, disease, and hygiene control.',
    readMinutes: 12,
    notes: [
      'Not all germs are enemies! Most **microorganisms** help make **yoghurt, bread, garri, medicines (penicillin), and fertile soil**!',
      'Remember: **Antibiotics treat BACTERIA only** — useless against **viruses**!',
    ],
    introduction:
      'Billions of invisible tiny organisms live on your desk, in soil, inside your gut, and in ponds! Some **microbes (*friends*)** bake bread and enrich farms; a tiny harmful fraction (**pathogens / *foes***) cause cholera, ringworm, or flu.',
    definitions: [
      {term: 'Microorganism (Microbe)', meaning: 'Living organism too tiny to see without a **microscope** (bacteria, fungi, protozoa, microscopic algae; viruses are non-cellular).'},
      {term: 'Pathogen', meaning: 'Harmful disease-causing microorganism (*Vibrio cholerae, Plasmodium, HIV*).'},
      {term: 'Fermentation', meaning: 'Microbial conversion of sugars into helpful foods/drinks (**yeast → bread/ethanol; bacteria → yoghurt/garri**).'},
    ],
    formulas: [
      {label: 'Food Spoilage Control Rule', expression: 'Heat (pasteurise) · Cold (fridge) · Dry (sun-dry) · Salt / Sugar · Airtight Tin = Stop Microbe Growth!', notes: 'Microbes multiply fast where **warm + moist + nutrient-rich**.'},
    ],
    sections: [
      {
        heading: 'Four Major Microbial Groups',
        paragraphs: [
          '**Bacteria**: single-celled, found everywhere (yoghurt, nitrogen fixation vs typhoid/cholera). **Fungi**: yeasts & moulds (bread, penicillin vs ringworm). **Protozoa**: animal-like single cells (*Amoeba* vs malaria *Plasmodium*). **Viruses**: ultra-tiny particles needing living cells to replicate (flu, measles, HIV, polio).',
        ],
      },
    ],
    typesList: [
      {name: 'Useful Microbes (Friends)', description: 'Ferment food, decompose waste, fix soil nitrogen, make antibiotics.', example: 'Yeast, Lactobacillus, Rhizobium.'},
      {name: 'Harmful Microbes (Foes)', description: 'Cause diseases & rot stored crops/food.', example: 'Malaria, typhoid, bread mould.'},
    ],
    characteristics: [
      'A single bacterium can split into two every 20 minutes in warm moist conditions!',
      '**Penicillium mould** gave humanity **penicillin**, the first miracle antibiotic.',
      'Reheating leftovers thoroughly kills active food-poisoning bacteria.',
    ],
    advantages: [
      'Enable baking, brewing, yoghurt, compost fertiliser, sewage breakdown, and vaccines.',
    ],
    disadvantages: [
      'Uncontrolled pathogens cause fatal epidemics and massive post-harvest crop losses.',
    ],
    table: {
      title: 'Helpful vs Harmful Microorganisms',
      headers: ['Group', 'Useful Example', 'Harmful Disease Example'],
      rows: [
        ['Bacteria', 'Yoghurt, Rhizobium soil fixers', 'Cholera, typhoid, TB'],
        ['Fungi', 'Yeast (bread), Penicillin', 'Ringworm, athlete’s foot'],
        ['Protozoa', 'Pond food web links', 'Malaria (Plasmodium)'],
        ['Viruses', 'Used in some vaccines/research', 'Measles, flu, polio, HIV'],
      ],
    },
    diagram: {
      title: 'Food Preservation Breaks Microbe Growth Conditions',
      ascii: '  Microbes need: [Warmth + Moisture + Air + Food]\n  Stop ANY one -> Refrigeration | Drying | Salting | Canning = Fresh Safe Food!',
      description: 'Traditional sun-drying of fish/pepper works by removing moisture microbes require.',
    },
    workedExamples: [
      {
        problem: 'Explain why **freshly cooked soup spoils quickly overnight on a warm Lagos kitchen counter** yet stays safe for days in a refrigerator.',
        steps: [
          'Warmth + moisture + nutrients let bacteria/fungi multiply exponentially overnight.',
          'A refrigerator chills soup below ~4 °C, **slowing microbe enzyme reproduction drastically**.',
        ],
        answer: 'Warmth fuels rapid bacterial growth; refrigeration slows microbial multiplication sharply.',
      },
    ],
    keyPoints: [
      'Helpful microbes ferment bread/yoghurt/garri, recycle dead waste, and yield antibiotics.',
      'Pathogens are the harmful minority causing infectious diseases.',
      'Viruses require living host cells to reproduce and ignore antibiotics.',
      'Preservation removes warmth, water, or oxygen to block spoilage.',
    ],
    topicSummary: 'Microorganisms are vital helpers in food, soil, and medicine — yet demand hygiene and preservation against pathogens.',
    practiceQuestions: [
      {question: 'Name the four main groups of microscopic agents studied in Biology.', answer: 'Bacteria, fungi (yeasts/moulds), protozoa, and viruses.'},
      {question: 'Give three everyday ways microorganisms benefit Nigerians.', answer: 'Making bread/yoghurt/garri fermentation, enriching soil (decomposition & nitrogen fixation), and producing medicines like penicillin.'},
      {question: 'Define the term "pathogen" and give two examples.', answer: 'A disease-causing microorganism; e.g., Plasmodium (malaria), Vibrio cholerae (cholera), HIV.'},
      {question: 'State four methods used to preserve food against microbial spoilage.', answer: 'Refrigeration/freezing, sun-drying, salting, smoking, boiling/pasteurisation, and canning.'},
      {question: 'Why does fresh bread dough rise in a warm bowl when yeast is added?', answer: 'Yeast ferments sugar anaerobically, releasing carbon dioxide bubbles that puff the dough upward.'},
      {question: 'Give one key difference between bacteria and viruses.', answer: 'Bacteria are living single cells treatable with antibiotics; viruses are non-cellular, need a host cell to multiply, and ignore antibiotics.'},
    ],
  },
  {
    id: 'jss1-biology-t3-s3',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'biology',
    order: 3,
    title: 'Diseases, Vectors & Prevention',
    summary: 'Connecting infectious diseases to their exact vectors (mosquito, housefly, tsetse fly, rat) and blocking transmission via nets, vaccines, and sanitation.',
    readMinutes: 12,
    notes: [
      'A **vector** *carries* the pathogen without getting sick itself (**female *Anopheles* mosquito** carries **malaria *Plasmodium***)!',
      'Always **break the vector’s life cycle** (clear stagnant puddles, cover food, sleep under treated ITN nets!).',
    ],
    introduction:
      'Knowing *how* a disease travels makes stopping it simple! Once you know **female *Anopheles* mosquitoes** spread malaria and **houseflies** spread cholera from uncovered toilets to open plates, practical prevention saves entire families.',
    definitions: [
      {term: 'Vector', meaning: 'Living animal (usually insect/rodent) that **transmits a pathogen** from one host to another.'},
      {term: 'Communicable Disease', meaning: 'Infectious disease spreading **person-to-person** via air, water, contact, or vectors (*measles, malaria, TB, cholera*).'},
      {term: 'Non-Communicable Disease', meaning: 'Condition **NOT contagious** (*asthma, diabetes, sickle-cell anaemia, high blood pressure*).'},
      {term: 'Immunisation / Vaccine', meaning: 'Protective injection/drops training the body’s immune system to block severe infections **before exposure**.'},
    ],
    formulas: [
      {label: 'Breaking Disease Transmission', expression: 'Pathogen  --[Vector / Water / Air]-->  New Host   |   Block the middle link = ZERO infection!', notes: 'Sleep under **ITNs (insecticide-treated nets)** every single night!'},
    ],
    sections: [
      {
        heading: 'Four Common Nigerian Vectors & Diseases',
        paragraphs: [
          '1. **Female *Anopheles* mosquito** → **Malaria** (*Plasmodium*). 2. **Housefly** → **Cholera, Typhoid, Dysentery** (dirty feet → food). 3. **Tsetse fly** → **Sleeping Sickness**. 4. **Blackfly** → **River Blindness**. 5. **Water snail** → **Bilharzia** (*Schistosomiasis*).',
        ],
      },
    ],
    typesList: [
      {name: 'Insect Vectors', description: 'Mosquito, housefly, tsetse fly, blackfly.', example: 'Control w/ nets, screens, clearing bush.'},
      {name: 'Waterborne Pathogens', description: 'Dirty water/open defecation.', example: 'Cholera, typhoid → boil/filter water!' },
      {name: 'Airborne Pathogens', description: 'Coughs & sneezes.', example: 'TB, flu, measles → ventilate & cover cough.'},
    ],
    characteristics: [
      'Only **FEMALE *Anopheles* mosquitoes** bite humans (they need blood protein to lay eggs!).',
      'Covering cooked food and draining gutters cuts both cholera and malaria instantly.',
      'Complete childhood vaccinations protect whole schools (*herd immunity*).',
    ],
    advantages: [
      'Prevention costs 10× less than hospital treatment and saves thousands of children yearly.',
    ],
    disadvantages: [
      'Leaving open tyres, tins, and puddles after rain breeds hundreds of mosquitoes in one week.',
    ],
    table: {
      title: 'Disease – Pathogen – Vector – Prevention Matrix',
      headers: ['Disease', 'Vector', 'Key Prevention'],
      rows: [
        ['Malaria', 'Female Anopheles mosquito', 'ITN bed nets + drain stagnant water'],
        ['Cholera / Typhoid', 'Housefly / dirty water', 'Boil water + cover food + toilets'],
        ['Sleeping Sickness', 'Tsetse fly', 'Clear riverine bush + protective clothes'],
        ['Lassa Fever', 'Multimammate rat', 'Seal grains + block rodent entry'],
      ],
    },
    diagram: {
      title: 'Four Simple Shields Against Vector Diseases',
      ascii: '  [Sleep Under ITN Net]  [Drain Puddles]  [Cover Food & Water]  [Get Vaccinated!]',
      description: 'Blocking breeding sites and contact stops outbreaks cleanly.',
    },
    workedExamples: [
      {
        problem: 'After heavy rains, a school notices old open buckets and choked gutters behind the hostel. Explain **two exact health risks** and fixes.',
        steps: [
          'Stagnant clean/dirty water breeds **mosquito larvae** → rising **malaria** risk.',
          'Overflowing waste draws **houseflies and rats** → **cholera/typhoid/Lassa** risk.',
          'Fix: drain/cover containers, clear gutters weekly, fit wire window screens, sleep under nets.',
        ],
        answer: 'Risks: malaria & cholera/typhoid. Fixes: clear gutters, empty stagnant buckets, cover waste, use ITN nets.',
      },
    ],
    keyPoints: [
      'Vectors transmit pathogens (female *Anopheles* → malaria; housefly → cholera).',
      'Communicable diseases spread; non-communicable ones do not.',
      'Vaccines build safe immunity before exposure.',
      'Draining puddles, covering food, boiling water, and using ITN nets save lives.',
    ],
    topicSummary: 'Targeting vectors, sanitation, clean water, and vaccines breaks infectious disease chains before outbreaks begin.',
    practiceQuestions: [
      {question: 'Define the term "vector" and give two examples common in Nigeria.', answer: 'An organism that carries and spreads a pathogen without necessarily suffering the disease; e.g., female Anopheles mosquito, housefly, tsetse fly.'},
      {question: 'Distinguish between communicable and non-communicable diseases with one example each.', answer: 'Communicable spreads from person to person (malaria, measles, TB); non-communicable does not (diabetes, sickle-cell, asthma).'},
      {question: 'Why does ONLY the female Anopheles mosquito transmit malaria?', answer: 'Only females take blood meals to obtain protein required for developing their eggs; males feed on plant nectar.'},
      {question: 'List three practical ways to prevent cholera outbreaks in a school compound.', answer: 'Boil/filter drinking water, cover cooked food from flies, wash hands with soap, and maintain clean covered toilets.'},
      {question: 'Which vector transmits (a) sleeping sickness, (b) river blindness?', answer: '(a) Tsetse fly. (b) Blackfly (Simulium).'},
      {question: 'How do childhood vaccines prevent severe disease?', answer: 'They safely expose the immune system to harmless antigens, building memory cells that fight the real germ quickly later.'},
    ],
  },
  {
    id: 'jss1-biology-t3-s4',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'biology',
    order: 4,
    title: 'Habitats: Aquatic & Terrestrial',
    summary: 'Exploring aquatic (freshwater, marine, estuarine) and terrestrial (rainforest, savanna, desert) habitats and how organisms adapt cleanly to survive.',
    readMinutes: 11,
    notes: [
      '**Habitat** = natural *home/address* of an organism (pond, ocean, forest, savanna, desert)!',
      'Every organism stays alive because of **adaptations** (*fish gills, camel humps, cactus spines, mangrove prop roots*)!',
    ],
    introduction:
      'Why does a **tilapia** die on dry land while a **camel** thrives across scorching sand? Every organism is crafted with special **adaptations** fitting its exact **aquatic (water)** or **terrestrial (land)** home!',
    definitions: [
      {term: 'Habitat', meaning: 'Natural environment where an organism lives, feeds, shelters, and reproduces.'},
      {term: 'Aquatic Habitat', meaning: 'Water-based home — **freshwater** (pond/river), **marine** (ocean), or **estuarine/brackish** (river meets sea).'},
      {term: 'Terrestrial Habitat', meaning: 'Land-based home — **tropical rainforest, savanna grassland, desert, mountain**.'},
      {term: 'Adaptation', meaning: 'Inherited body feature or behaviour aiding survival in a specific habitat.'},
    ],
    formulas: [
      {label: 'Salinity Comparison', expression: 'Freshwater (low salt <0.05%)  <  Estuarine (mixed)  <  Marine (salty ~3.5%)', notes: 'Estuarine mangroves tolerate daily shifting tides and salt!'},
    ],
    sections: [
      {
        heading: 'Classic Nigerian Habitat Adaptations',
        paragraphs: [
          '**Fish (Aquatic)**: streamlined body, slippery scales, fins for steering, **gills** for dissolved oxygen. **Water Lily**: flat floating leaves + air-filled stems. **Camel (Desert)**: wide padded feet (no sinking), hump storing fat, long eyelashes blocking sand, minimal urine. **Rainforest Monkey**: gripping tail & limbs for canopy climbing.',
        ],
      },
    ],
    typesList: [
      {name: 'Freshwater', description: 'Rivers, lakes, ponds.', example: 'Tilapia, frog, water lily.'},
      {name: 'Marine (Sea)', description: 'Oceans & seas (high salt).', example: 'Shark, whale, crab, seaweed.'},
      {name: 'Terrestrial', description: 'Rainforest, savanna, desert.', example: 'Antelope, lion, cactus, mango.'},
    ],
    characteristics: [
      'A habitat combines **living (biotic)** and **non-living (abiotic)** factors (sunlight, water, soil, temp).',
      '**Estuaries** (like Niger Delta creeks) host **mangrove prop roots**.',
      'Destroying habitats forces wildlife into extinction.',
    ],
    advantages: [
      'Diverse habitats create Nigeria’s rich variety of crops, fish, timber, and wildlife.',
    ],
    disadvantages: [
      'Oil spills, deforestation, and plastic dumping ruin both aquatic and land homes rapidly.',
    ],
    table: {
      title: 'Aquatic vs Terrestrial Habitat Summary',
      headers: ['Habitat Type', 'Main Conditions', 'Typical Organisms'],
      rows: [
        ['Freshwater', 'Low salt, calm/flowing', 'Tilapia, tadpole, Spirogyra'],
        ['Marine', 'High salt, tides, deep pressure', 'Shark, tuna, starfish, whale'],
        ['Rainforest', 'Heavy rain, shade canopy', 'Monkey, fern, mahogany'],
        ['Savanna', 'Warm grass + scattered trees', 'Giraffe, zebra, baobab'],
      ],
    },
    diagram: {
      title: 'Two Major Earth Habitat Worlds',
      ascii: '            [HABITATS]\n            /         \\\n        Aquatic     Terrestrial\n     /     |     \\    /   |    \\\n  Fresh  Estuar Marine For Sav  Desert',
      description: 'Each habitat shapes unique adaptations for breathing, movement, and water balance.',
    },
    workedExamples: [
      {
        problem: 'Give **three structural adaptations** allowing a **tilapia fish** to thrive underwater.',
        steps: [
          '**Gills** extract dissolved oxygen straight from water.',
          '**Streamlined body + slippery scales** slice through water with tiny drag.',
          '**Fins & swim bladder** steer cleanly and control buoyancy depth.',
        ],
        answer: 'Gills, streamlined scaly body, and fins (+ swim bladder).',
      },
    ],
    keyPoints: [
      'Aquatic splits into freshwater, estuarine (brackish), and marine.',
      'Terrestrial covers forest, savanna, desert, and mountains.',
      'Adaptations suit breathing, movement, temperature, and moisture.',
      'Protecting habitats preserves biodiversity and human livelihoods.',
    ],
    topicSummary: 'Aquatic and terrestrial habitats filter species through specialised adaptations matching water, salt, light, and climate.',
    practiceQuestions: [
      {question: 'Define habitat and distinguish between aquatic and terrestrial habitats.', answer: 'Natural home of an organism. Aquatic = water homes (ponds, oceans); terrestrial = land homes (forests, savannas, deserts).'},
      {question: 'Name the three types of aquatic habitats based on salt content.', answer: 'Freshwater, estuarine (brackish), and marine (saltwater).'},
      {question: 'Give two structural adaptations of a cactus plant to dry desert life.', answer: 'Leaves reduced to sharp spines (stops water loss), thick waxy stem storing water, deep/widespread roots.'},
      {question: 'Why are Nigeria’s coastal mangrove creeks called estuarine habitats?', answer: 'Fresh river water meets salty Atlantic seawater there, creating fluctuating brackish salinity.'},
      {question: 'List two adaptations of a fish for fast swimming underwater.', answer: 'Streamlined body shape, overlapping slippery scales, tail/paired fins.'},
      {question: 'State two human activities that threaten natural habitats in Nigeria.', answer: 'Deforestation/illegal logging, oil spills, water pollution, bush burning, and overgrazing.'},
    ],
  },
  {
    id: 'jss1-biology-t3-s5',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'biology',
    order: 5,
    title: 'Food Chains & Food Webs Intro',
    summary: 'Tracing solar energy from producers through consumers and decomposers, drawing clean arrow directions, and explaining food web balance.',
    readMinutes: 11,
    notes: [
      'Arrows (`→`) in a food chain show **direction of ENERGY flow** (**"is eaten BY"**) — pointing **from grass → goat → lion**, NEVER backwards!',
      'Every food chain **BEGINS with a green plant (producer)** powered by the **Sun**!',
    ],
    introduction:
      'Every sandwich, bowl of rice, and grilled fish traces straight back to one giant glowing power plant: **the Sun**! **Food chains and webs** map how sunlight turns into living energy moving step by step across nature.',
    definitions: [
      {term: 'Producer', meaning: 'Green plant or algae making food from sunlight via **photosynthesis** (`grass, maize, phytoplankton`).'},
      {term: 'Consumer', meaning: 'Organism eating plants (**primary/herbivore**) or other animals (**secondary/tertiary carnivore**).'},
      {term: 'Decomposer', meaning: 'Fungi and bacteria breaking down dead plants/animals into rich soil minerals.'},
      {term: 'Food Web', meaning: 'Interconnected network of **many overlapping food chains** inside one habitat.'},
    ],
    formulas: [
      {label: 'Classic Food Chain Blueprint', expression: 'Sun  →  Producer  →  Primary Consumer  →  Secondary Consumer  →  Tertiary Consumer', notes: 'Energy drops sharply at each step (~**90% lost** as heat/movement; only **~10% passes up**!).'},
    ],
    sections: [
      {
        heading: 'Why Removing One Species Shakes the Whole Web',
        paragraphs: [
          'In `Grass → Grasshopper → Lizard → Hawk`: killing all **lizards** makes **grasshoppers explode** (destroying crops!) while starving **hawks**! Biodiversity inside a rich **food web** offers backup meals keeping nature balanced.',
        ],
      },
    ],
    typesList: [
      {name: 'Producers', description: 'Capture sunlight (1st trophic level).', example: 'Maize, grass, water algae.'},
      {name: 'Consumers', description: 'Herbivores, carnivores, omnivores.', example: 'Goat, toad, snake, eagle.'},
      {name: 'Decomposers', description: 'Recycle dead matter back into soil.', example: 'Mushrooms, soil bacteria.'},
    ],
    characteristics: [
      'Food chains rarely exceed 4–5 steps because energy shrinks drastically upward.',
      'The **Sun** is the ultimate primary source of energy for almost all ecosystems.',
      'Always read arrows as **"gives energy to"** or **"is eaten by"**.',
    ],
    advantages: [
      'Complex food webs recover better if one prey species declines temporarily.',
    ],
    disadvantages: [
      'Pesticides sprayed on grass build up heavily (*bioaccumulate*) in top eagles and humans!',
    ],
    table: {
      title: 'Trophic Roles in a Savanna Food Chain',
      headers: ['Organism', 'Feeding Role', 'Trophic Level'],
      rows: [
        ['Elephant grass', 'Producer (autotroph)', '1st'],
        ['Grasshopper', 'Primary consumer (herbivore)', '2nd'],
        ['Frog / Lizard', 'Secondary consumer (carnivore)', '3rd'],
        ['Hawk / Snake', 'Tertiary consumer (apex)', '4th'],
      ],
    },
    diagram: {
      title: 'Food Chain Energy Flow & Loss',
      ascii: '  [SUN] => [Grass] --(10%)--> [Goat] --(10%)--> [Lion]  (90% lost as heat/motion!)\n              ^                                   |\n              +------ [Minerals / Decomposers] <--+',
      description: 'Decomposers close the mineral loop while solar energy flows strictly one way.',
    },
    workedExamples: [
      {
        problem: 'In the chain `Maize → Rat → Snake → Hawk`, predict what happens to **maize** and **hawks** if hunters wipe out all **snakes**.',
        steps: [
          'Without snakes eating them, **rat numbers rise sharply**.',
          'Extra rats devour far more **maize (drops)**. Hawks lose a key food source and **hawk numbers fall** (unless they hunt rats directly!).',
        ],
        answer: 'Rats surge, maize crops decrease, and hawks decline or switch prey.',
      },
    ],
    keyPoints: [
      'Food chains always begin with a green producer fuelled by the Sun.',
      'Arrows point from **eaten → eater** (direction of energy flow).',
      'Decomposers recycle dead waste into soil nutrients.',
      'Food webs link multiple food chains for ecosystem stability.',
    ],
    topicSummary: 'Food chains and webs map sunlight-driven energy transfer and keep every species in ecological balance.',
    practiceQuestions: [
      {question: 'Build one complete 4-link Nigerian savanna food chain and label producer and consumers.', answer: 'Grass (producer) → Grasshopper (primary) → Lizard (secondary) → Hawk (tertiary).'},
      {question: 'What does an arrow represent inside a food chain or food web?', answer: 'Direction of energy flow (from the organism eaten to the organism eating it).'},
      {question: 'State the vital job of decomposers such as mushrooms and soil bacteria.', answer: 'Break down dead organisms and waste, returning mineral nutrients to soil for green plants.'},
      {question: 'Why are food chains usually no longer than four or five links?', answer: 'About 90% of energy is lost as heat and movement at each link, leaving too little to support further predators.'},
      {question: 'Differentiate between a food chain and a food web.', answer: 'A food chain is one single linear feeding path; a food web combines many interconnected food chains.'},
      {question: 'Name the ultimate source of energy powering almost every food chain on Earth.', answer: 'The Sun.'},
    ],
  },
  {
    id: 'jss1-biology-t3-s6',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'biology',
    order: 6,
    title: 'Photosynthesis Fundamentals',
    summary: 'Understanding how green plants use sunlight, chlorophyll, CO₂, and water to produce glucose/starch and oxygen, plus the iodine leaf starch test.',
    readMinutes: 12,
    notes: [
      'Four essential requirements: **Carbon dioxide (`CO₂`), Water (`H₂O`), Sunlight, Chlorophyll**!',
      'Positive **starch test**: leaf turns **BLUE-BLACK** with **iodine solution**!',
    ],
    introduction:
      'Every breath of fresh oxygen you inhale and every grain of rice on your plate exists thanks to one quiet daily miracle happening inside green leaves: **photosynthesis** (*photo* = light, *synthesis* = making)!',
    definitions: [
      {term: 'Photosynthesis', meaning: 'Process whereby green plants use **sunlight trapped by chlorophyll** to turn **`CO₂` and water** into **glucose and oxygen**.'},
      {term: 'Chlorophyll', meaning: 'Green pigment inside **chloroplasts** absorbing sunlight energy.'},
      {term: 'Stomata', meaning: 'Microscopic pores mostly under leaves taking **`CO₂` IN** and releasing **`O₂` + water vapour OUT**.'},
    ],
    formulas: [
      {label: 'Photosynthesis Equation', expression: '6CO₂ + 6H₂O  --[Light / Chlorophyll]-->  C₆H₁₂O₆ (Glucose) + 6O₂ (Oxygen)', notes: 'Plants convert excess glucose rapidly into insoluble **starch** for storage!'},
    ],
    sections: [
      {
        heading: '4 Steps of Testing a Leaf for Starch',
        paragraphs: [
          '1. **Boil leaf in water** (1 min — kills cells & softens wall). 2. **Boil in ethanol/alcohol** (in hot water bath — **no open flame!** — removes green chlorophyll!). 3. **Rinse in warm water** (softens brittle leaf). 4. **Add iodine drops** → **Blue-black** confirms starch present (yellow-brown = no starch)!',
        ],
      },
    ],
    typesList: [
      {name: 'Raw Materials', description: 'Carbon dioxide (air) + Water (soil roots via xylem).', example: 'Enters via stomata & roots.'},
      {name: 'Conditions Needed', description: 'Sunlight energy + Chlorophyll pigment.', example: 'Stops in total darkness!'},
      {name: 'Products Made', description: 'Glucose (stored as starch) + Oxygen gas.', example: 'O₂ exits stomata.'},
    ],
    characteristics: [
      'A **destarched plant** sits in darkness for **48 hours** so old starch drains before experiments.',
      'Boiling ethanol in a **water bath** avoids fires because ethanol is highly flammable!',
      'Green leaves perform photosynthesis **only in light**, yet **respire 24/7**.',
    ],
    advantages: [
      'Removes greenhouse `CO₂`, supplies breathable `O₂`, and feeds the entire biosphere.',
    ],
    disadvantages: [
      'Deforestation destroys Earth’s vital green oxygen and food factories.',
    ],
    table: {
      title: 'Summary of Photosynthesis Inputs & Outputs',
      headers: ['Category', 'Substance', 'Source / Destination'],
      rows: [
        ['Input', 'Carbon dioxide (CO₂)', 'Air through leaf stomata'],
        ['Input', 'Water (H₂O)', 'Soil through roots & xylem'],
        ['Condition', 'Sunlight + Chlorophyll', 'Sun + leaf chloroplasts'],
        ['Output', 'Glucose → Starch', 'Plant food / growth / store'],
        ['Output', 'Oxygen (O₂)', 'Released to air via stomata'],
      ],
    },
    diagram: {
      title: 'Green Leaf Food Factory',
      ascii: '       Sunlight + CO2 (via stomata)\n               \\   |\n                v  v\n         [  GREEN LEAF  ]  ===>  Glucose (Starch) + Oxygen O2\n                ^\n                |  Water (H2O via roots)',
      description: 'Leaves trap light across broad flat green blades while veins supply water.',
    },
    workedExamples: [
      {
        problem: 'Why is **ethanol heated inside a hot water bath** (NOT directly over a Bunsen flame) during the leaf starch test?',
        steps: [
          'Ethanol is **highly flammable** (low boiling point ~78 °C).',
          'Direct flame instantly ignites ethanol vapour; a **hot water bath heats it gently and safely**.',
        ],
        answer: 'Ethanol is extremely flammable, so a water bath prevents fire while removing chlorophyll.',
      },
    ],
    keyPoints: [
      'Inputs: CO₂ + H₂O; Conditions: light + chlorophyll; Products: glucose + O₂.',
      'Excess glucose stores safely as insoluble **starch**.',
      'Iodine turns starch **blue-black**; brown means absent.',
      'Always boil ethanol in a water bath and destarch plants 48 h before tests.',
    ],
    topicSummary: 'Photosynthesis converts sunlight, water, and CO₂ into the food and oxygen sustaining nearly all life on Earth.',
    practiceQuestions: [
      {question: 'Write the balanced word equation for photosynthesis.', answer: 'Carbon dioxide + Water --[light & chlorophyll]--> Glucose + Oxygen.'},
      {question: 'Name the green pigment that absorbs sunlight inside leaf cells.', answer: 'Chlorophyll.'},
      {question: 'Through which tiny openings does CO₂ enter a green leaf?', answer: 'Stomata (mostly on the lower leaf epidermis).'},
      {question: 'Why do we boil a leaf in ethanol during the starch test?', answer: 'To extract green chlorophyll so the iodine colour change (blue-black or brown) shows clearly.'},
      {question: 'What colour confirms starch is present when iodine drops onto a prepared leaf?', answer: 'Blue-black.'},
      {question: 'State two ways photosynthesis benefits humans and animals.', answer: 'Supplies food (carbohydrates/energy base) and releases breathable oxygen while removing excess CO₂ from air.'},
    ],
  },
  {
    id: 'jss1-biology-t3-s7',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'biology',
    order: 7,
    title: 'Soil & Plant Growth Needs',
    summary: 'Comparing sandy, clayey, and loamy soils (water retention, drainage, humus), soil components, and essential plant nutrients (N, P, K).',
    readMinutes: 11,
    notes: [
      '**Loamy soil** is the **best farming soil** (balanced sand + clay + silt + rich **humus**)!',
      'Core plant mineral trio: **N** (leaves), **P** (roots), **K** (flowers/fruits)!',
    ],
    introduction:
      'Why does maize flourish in dark crumbly farmland yet wilt in dry beach sand or sticky flooded mud? Healthy **soil** anchors roots and supplies **water, air, humus, and vital minerals** for every thriving crop.',
    definitions: [
      {term: 'Humus', meaning: 'Dark nutrient-rich **decayed organic matter** holding moisture and fertilising crops.'},
      {term: 'Loamy Soil', meaning: 'Fertile balanced blend of sand, clay, silt, and humus offering **good drainage AND moisture retention**.'},
      {term: 'Erosion', meaning: 'Washing or blowing away of fertile topsoil by heavy rain, floods, or wind.'},
    ],
    formulas: [
      {label: 'Soil Composition Breakdown', expression: 'Mineral Particles (~45%)  +  Water (~25%)  +  Air (~25%)  +  Humus / Organic (~5%)', notes: 'Soil **air** lets plant roots **respire** underground!'},
    ],
    sections: [
      {
        heading: 'Three Classic Soil Types Compared',
        paragraphs: [
          '**Sandy**: large gritty grains, drains water **too fast**, low nutrients. **Clayey**: tiny sticky particles, **waterlogs easily** (poor air!), hard when dry. **Loamy**: dark, soft, crumbly — ideal moisture, air, and humus for yam, maize, and vegetables!',
        ],
      },
    ],
    typesList: [
      {name: 'Sandy Soil', description: 'Coarse, fast drainage, low humus.', example: 'Groundnuts / coastal sands.'},
      {name: 'Clayey Soil', description: 'Fine, sticky, waterlogs, rich minerals.', example: 'Pottery & swamp rice.'},
      {name: 'Loamy Soil', description: 'Ideal farming mix with rich humus.', example: 'Maize, yam, tomatoes.'},
    ],
    characteristics: [
      'Nitrogen (**N**) promotes lush green leaves; Phosphorus (**P**) boosts strong roots; Potassium (**K**) grows healthy fruits.',
      'Earthworms burrow through soil, **aerating** and pulling humus downward naturally.',
      'Cover crops, mulching, and tree belts shield topsoil against erosion.',
    ],
    advantages: [
      'Healthy humus-rich soil yields bigger harvests with less chemical fertiliser.',
    ],
    disadvantages: [
      'Bush burning destroys beneficial humus, earthworms, and soil microbes instantly.',
    ],
    table: {
      title: 'Sandy vs Clayey vs Loamy Soil',
      headers: ['Property', 'Sandy', 'Clayey', 'Loamy'],
      rows: [
        ['Particle Size', 'Large & gritty', 'Very tiny & sticky', 'Balanced mixture'],
        ['Water Retention', 'Poor (drains fast)', 'Too high (waterlogs)', 'Good (balanced)'],
        ['Air Content', 'Very high', 'Low', 'Good'],
        ['Farming Suitability', 'Low', 'Moderate (rice)', 'BEST overall!'],
      ],
    },
    diagram: {
      title: 'Four Essential Ingredients for Plant Growth',
      ascii: '  [Sunlight] + [Water & Minerals (Soil)] + [Air (CO2/O2)] + [Warmth] = Healthy Crops!',
      description: 'Missing any single pillar stunts roots, yellows leaves, or halts fruiting.',
    },
    workedExamples: [
      {
        problem: 'Explain **two reasons** why farmers prefer **loamy soil** over pure sandy soil for growing vegetables.',
        steps: [
          'Loam **retains enough water and minerals** between rains instead of draining dry instantly.',
          'Loam contains rich **humus** supplying natural nutrients while staying loose enough for **root air & growth**.',
        ],
        answer: 'Better water/mineral retention, rich humus nutrients, and balanced aeration.',
      },
    ],
    keyPoints: [
      'Loamy soil is best for farming (balanced sand, clay, silt, humus).',
      'Soil contains mineral bits, water, air, humus, and living organisms.',
      'NPK = Nitrogen (leaves), Phosphorus (roots), Potassium (fruits/flowers).',
      'Stop bush burning and plant cover crops to prevent topsoil erosion.',
    ],
    topicSummary: 'Fertile humus-rich loamy soil supplies water, air, anchorage, and NPK minerals essential for Nigerian crops.',
    practiceQuestions: [
      {question: 'Name the three main physical types of soil and state which is best for general farming.', answer: 'Sandy, clayey, and loamy soil; loamy soil is best.'},
      {question: 'What is humus and why does it improve crop yields?', answer: 'Dark decayed organic matter that supplies plant nutrients, improves moisture retention, and binds soil crumbs.'},
      {question: 'List the four main components found inside healthy garden soil.', answer: 'Mineral particles, water, air, and organic matter/humus (plus living organisms).'},
      {question: 'State the role of each mineral in NPK fertiliser.', answer: 'N (nitrogen): healthy green leaves. P (phosphorus): strong root development. K (potassium): flowers, fruits, disease resistance.'},
      {question: 'Explain why waterlogged clay soil harms most garden plant roots.', answer: 'Water replaces soil air spaces, suffocating roots that need oxygen for cellular respiration.'},
      {question: 'Give two ways farmers can protect topsoil from heavy rain erosion.', answer: 'Planting cover crops, contour ploughing, mulching, terracing slopes, and avoiding bush burning.'},
    ],
  },
  {
    id: 'jss1-biology-t3-s8',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'biology',
    order: 8,
    title: 'Biodiversity & Conservation',
    summary: 'Understanding biodiversity richness, threats (deforestation, poaching, pollution), endangered species, and practical Nigerian conservation.',
    readMinutes: 11,
    notes: [
      '**Biodiversity** = amazing **variety of living species** (plants, animals, microbes) sharing Earth!',
      'Every student helps conserve nature: **plant trees, save water, stop littering plastics, protect wildlife!**',
    ],
    introduction:
      'Nigeria’s rainforests, savannas, and rivers shelter elephants, chimpanzees, colourful butterflies, medicinal herbs, and thousands of fish species. **Conservation** protects this living treasure so future generations enjoy food, clean air, and medicine!',
    definitions: [
      {term: 'Biodiversity', meaning: 'Total variety of different plants, animals, fungi, and microorganisms living in an area or on Earth.'},
      {term: 'Conservation', meaning: 'Wise use and protection of natural resources and wildlife so they do not run out.'},
      {term: 'Endangered Species', meaning: 'Species whose population has dropped so low it risks disappearing completely (**extinction**).'},
      {term: 'Reforestation / Afforestation', meaning: 'Replanting cut forests (**reforestation**) or planting new trees on bare land (**afforestation**).'},
    ],
    formulas: [
      {label: 'Everyday 3Rs Conservation Rule', expression: 'Reduce  →  Reuse  →  Recycle   (+ Plant a Tree!)', notes: 'Cutting single-use plastics protects rivers, fish, and drains instantly.'},
    ],
    sections: [
      {
        heading: 'Famous Nigerian Wildlife Reserves',
        paragraphs: [
          '**Yankari Game Reserve** (Bauchi), **Cross River National Park**, **Okomu National Park** (Edo), and **Gashaka-Gumti National Park** (Taraba/Adamawa) guard endangered elephants, drill monkeys, lions, and rare rainforest trees!',
        ],
      },
    ],
    typesList: [
      {name: 'Major Threats', description: 'Deforestation, illegal poaching, bush burning, plastic/oil pollution.', example: 'Loss of habitats.'},
      {name: 'Protection Methods', description: 'National parks, anti-poaching laws, tree planting, recycling.', example: 'Yankari, Cross River.'},
    ],
    characteristics: [
      'Tropical rainforests hold the highest biodiversity of any land biome.',
      'Many life-saving medicines come directly from wild forest plants.',
      'Extinction is **permanent** — once gone, a species never returns naturally.',
    ],
    advantages: [
      'Protects clean air, rainfall cycles, fertile soil, eco-tourism jobs, and future medicines.',
    ],
    disadvantages: [
      'Short-term illegal logging or poaching trades long-term national wealth for tiny instant cash.',
    ],
    table: {
      title: 'Threats to Biodiversity vs Conservation Fixes',
      headers: ['Human Threat', 'Harm Caused', 'Conservation Solution'],
      rows: [
        ['Deforestation', 'Erosion, loss of wildlife homes', 'Reforestation + clean cooking fuel'],
        ['Poaching', 'Endangered/extinct animals', 'Game reserves + strict wildlife laws'],
        ['Plastic / Oil Pollution', 'Kills fish & clogs rivers', 'Reduce/recycle + clean-up enforcement'],
      ],
    },
    diagram: {
      title: 'Pillars of Biodiversity Conservation',
      ascii: '  [National Parks] + [Tree Planting] + [3Rs Waste Care] + [Anti-Poaching] = Thriving Earth!',
      description: 'Protecting ecosystems keeps food webs, weather, and medicines healthy.',
    },
    workedExamples: [
      {
        problem: 'Give **three simple actions** a JSS1 student can take this term to support biodiversity conservation at school.',
        steps: [
          'Plant and water a **shade or fruit tree** in the compound.',
          'Reuse water bottles and dispose plastics inside **proper waste bins** instead of gutters.',
          'Never throw stones at birds, lizards, or destroy garden nests.',
        ],
        answer: 'Plant trees, cut/bin plastic waste, protect local birds/animals, and save water/electricity.',
      },
    ],
    keyPoints: [
      'Biodiversity measures the richness of living species in ecosystems.',
      'Extinction is permanent — protect endangered species early.',
      'Nigerian parks include Yankari, Cross River, Okomu, and Gashaka-Gumti.',
      'Practice 3Rs (Reduce, Reuse, Recycle) and tree planting every term.',
    ],
    topicSummary: 'Biodiversity sustains clean air, crops, and medicines — and wise conservation preserves it for future generations.',
    practiceQuestions: [
      {question: 'Define biodiversity and conservation.', answer: 'Biodiversity: variety of all living species in an area. Conservation: wise management and protection of natural resources and wildlife.'},
      {question: 'What does it mean when an animal is called an "endangered species"?', answer: 'So few remain alive in the wild that it faces high risk of total extinction without protection.'},
      {question: 'Name two national parks or game reserves protecting wildlife in Nigeria.', answer: 'Yankari Game Reserve, Cross River National Park, Okomu National Park, Gashaka-Gumti National Park.'},
      {question: 'List three major human activities destroying biodiversity today.', answer: 'Deforestation, illegal poaching, bush burning, plastic/chemical/oil pollution, overfishing.'},
      {question: 'State the difference between reforestation and afforestation.', answer: 'Reforestation replants trees where forests were cut down; afforestation establishes new forests where none existed previously.'},
      {question: 'Give two reasons why losing rainforests hurts human health and climate.', answer: 'Loss of potential medicinal plants, reduced oxygen/CO₂ absorption (worsening climate change), soil erosion, and rainfall shifts.'},
    ],
  },
];
