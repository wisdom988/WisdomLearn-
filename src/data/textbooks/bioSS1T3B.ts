import type {LessonTopic} from '../../types';

export const BIO_SS1_T3B_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-biology-t3-s2',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'biology',
    order: 21,
    title: 'Energy Flow & Ecological Pyramids',
    summary:
      'Sun as primary energy source, food chains vs food webs, trophic levels, the 10% energy transfer rule, and pyramids of numbers, biomass, and energy.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Every bite of rice, goat meat, or fish you eat carries trapped sunlight originally captured by green plants! In an ecosystem, energy flows strictly in ONE direction—from the sun, through green producers, up through herbivores and carnivores—losing roughly 90% as heat and movement at every single feeding step. That is why food chains rarely exceed 4 or 5 links!',
    definitions: [
      {term: 'Food Chain', meaning: 'A linear feeding pathway showing how food energy transfers from one organism to the next (always starts with a green producer!).'},
      {term: 'Food Web', meaning: 'A realistic network of interconnected food chains inside a community showing alternative feeding options.'},
      {term: 'Trophic Level', meaning: 'Each distinct feeding step or position occupied by an organism in a food chain (1st = producer, 2nd = primary consumer, etc.).'},
      {term: 'Biomass', meaning: 'The total dry mass of living organic matter contained inside organisms at a given trophic level or area.'},
      {term: 'Pyramid of Energy', meaning: 'A stepped diagram measuring exact energy flow (kJ/m²/yr) through each trophic level—ALWAYS upright and never inverted!'},
      {term: 'Ten-Percent Rule', meaning: 'Only about 10% of chemical energy at one trophic level passes into the next consumer level; ~90% is lost as heat, respiration, and waste.'},
    ],
    formulas: [
      {label: 'Energy Remaining at Step n (10% Rule)', expression: 'Eₙ = E₁ × (0.10)^(n − 1)', notes: 'Multiply by 0.10 (divide by 10) for each arrow along the food chain.'},
    ],
    sections: [
      {
        heading: 'Three Laws of Food Chains & Webs',
        paragraphs: ['Always draw food chain arrows pointing IN THE DIRECTION ENERGY FLOWS (from food → eater!):'],
        bullets: [
          'Example Savanna Chain: Grass (Producer) → Grasshopper (Primary Consumer) → Lizard (Secondary) → Hawk (Tertiary).',
          'Arrows read "is eaten by" — never draw arrows backwards!',
          'Food webs are far more stable than simple food chains: if grasshoppers drop, lizards can still eat ants or beetles.',
        ],
      },
      {
        heading: 'Comparing the Three Ecological Pyramids',
        paragraphs: ['Ecologists stack bars horizontally from Producers (bottom) to Top Predators (top):'],
        bullets: [
          'Pyramid of Numbers: Counts individuals at each level. Usually upright—BUT can be INVERTED (e.g., 1 giant mango tree feeding 1,000 caterpillars feeding 10 birds!).',
          'Pyramid of Biomass: Measures total dry weight. Usually upright—rarely inverted briefly in oceans where tiny fast-reproducing phytoplankton feed heavier zooplankton.',
          'Pyramid of Energy: Measures kJ/m²/yr. ALWAYS strictly upright because energy drops ~90% at every transfer step!',
        ],
      },
    ],
    typesList: [
      {name: 'Producers (Trophic 1)', description: 'Green plants & algae capturing sunlight.', example: 'Grass, maize, phytoplankton.'},
      {name: 'Primary Consumers (Trophic 2)', description: 'Herbivores feeding directly on producers.', example: 'Grasshopper, goat, cow, tadpole.'},
      {name: 'Secondary Consumers (Trophic 3)', description: 'Carnivores/omnivores eating herbivores.', example: 'Agama lizard, frog, human eating beef.'},
      {name: 'Decomposers', description: 'Recycle dead organic matter at EVERY level back into soil minerals.', example: 'Fungi, bacteria.'},
    ],
    characteristics: [
      'Energy flows ONE way (Sun → Life → lost as Heat); minerals recycle endlessly.',
      'Roughly 90% of energy is lost at each step via cell respiration, body heat, movement, and undigested faeces.',
      'Feeding directly on plants (maize/beans) feeds far more humans per hectare than feeding maize to cattle first!',
    ],
    advantages: [
      'Complex food webs buffer communities against sudden extinction of one single prey species.',
      'Eating lower on the food chain lowers land/grain demand and reduces food costs.',
    ],
    disadvantages: [
      'Bioaccumulation (biomagnification): Persistent poisons like DDT or mercury grow MORE concentrated up each link, poisoning top hawks and fish-eaters!',
    ],
    table: {
      title: 'Pyramid of Numbers vs Biomass vs Energy',
      headers: ['Pyramid Type', 'What It Measures', 'Can It Be Inverted?', 'Accuracy'],
      rows: [
        ['Numbers', 'Count of individuals', 'Yes (e.g., 1 tree → 500 bugs)', 'Low (treats tree = ant!)'],
        ['Biomass', 'Dry mass (g/m²)', 'Rarely (fast plankton ocean)', 'Good'],
        ['Energy', 'Energy flow (kJ/m²/yr)', 'NEVER — always upright', 'Highest / Most accurate'],
      ],
    },
    diagram: {
      title: 'Upright Energy Pyramid (10% Rule)',
      ascii:
        '            [ Hawk ]              10 kJ   (Tertiary Consumer)\n' +
        '         [   Lizard   ]          100 kJ   (Secondary Consumer)\n' +
        '      [   Grasshopper    ]     1,000 kJ   (Primary Consumer)\n' +
        '   [        Grass          ]  10,000 kJ   (Producer)',
      description: 'Each higher step retains only ~10% of the energy from the level below; ~90% escapes as heat and respiration.',
    },
    workedExamples: [
      {
        problem: 'If green maize captures 50,000 kJ of energy, how much energy theoretically reaches a hawk in the chain: Maize → Rat → Snake → Hawk?',
        steps: [
          'Maize (Level 1) = 50,000 kJ.',
          'Rat (Level 2) = 10% of 50,000 = 5,000 kJ.',
          'Snake (Level 3) = 10% of 5,000 = 500 kJ.',
          'Hawk (Level 4) = 10% of 500 = 50 kJ.',
        ],
        answer: '50 kJ reaches the hawk.',
      },
    ],
    keyPoints: [
      'Arrows in food chains ALWAYS point from food TO eater (direction of energy flow).',
      'Only ~10% of energy moves up each trophic level—why food chains rarely exceed 4–5 steps.',
      'Pyramid of ENERGY is ALWAYS upright; Pyramid of NUMBERS can be inverted (1 tree → many insects).',
      'Persistent toxins concentrate upward along food chains (bioaccumulation).',
    ],
    topicSummary:
      'Energy flows unidirectionally from sunlight through green producers and consumer levels via food chains and resilient food webs. Because ~90% of energy is lost at each link, pyramids of energy are always strictly upright and long food chains are rare.',
    practiceQuestions: [
      {question: 'Why do food chains rarely have more than 4 or 5 trophic levels?', answer: 'Because roughly 90% of energy is lost at each transfer as heat, respiration, and waste, leaving too little energy to support higher predators.'},
      {question: 'Differentiate between a food chain and a food web.', answer: 'A food chain is a single linear path of energy transfer; a food web links many intersecting food chains into a realistic stable network.'},
      {question: 'Why is a pyramid of energy ALWAYS upright, whereas a pyramid of numbers can be inverted?', answer: 'Energy always decreases upward due to 90% loss per step, whereas one giant tree can numerically feed thousands of small insects.'},
      {question: 'State three ways energy is lost between trophic levels.', answer: 'Respiration heat, active movement, and undigested waste (faeces/urine).'},
      {question: 'Green grass holds 8,000 kJ. Calculate energy reaching a lion in: Grass → Antelope → Lion.', answer: '80 kJ.', explanation: '8,000 → 800 → 80 kJ.'},
    ],
  },
  {
    id: 'ss1-biology-t3-s3',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'biology',
    order: 22,
    title: 'Food Production & Agricultural Science',
    summary:
      'Biology applied to feeding Nigeria: improving crop yields, biological storage, food preservation methods (canning, freezing, drying, salting, smoking, pasteurization), and stopping wastage.',
    readMinutes: 14,
    notes: [],
    introduction:
      'Nigeria’s population grows rapidly every year—meaning biology must do more than explain cells; it must feed millions safely! Applying genetics (improved resistant seeds), soil ecology (rotation, manuring), and microbiology (stopping bacterial food spoilage through drying, salting, freezing, and pasteurization) keeps food abundant and safe from farm to kitchen.',
    definitions: [
      {term: 'Food Preservation', meaning: 'Treating harvested food to stop or slow growth of spoilage bacteria, moulds, and enzymes so it stays safe and nutritious longer.'},
      {term: 'Food Spoilage', meaning: 'Unwanted rotting, souring, discolouration, or foul smell caused by saprophytic microbes, enzymes, or insects.'},
      {term: 'Pasteurization', meaning: 'Heating liquid food (like milk or fruit juice) briefly to ~72°C for 15 seconds then cooling rapidly to kill harmful pathogens without ruining taste.'},
      {term: 'Dehydration (Drying)', meaning: 'Removing moisture from food (sun-drying fish, pepper, yam chips, maize) so bacteria and moulds cannot grow.'},
      {term: 'Salting / Sugaring', meaning: 'Adding heavy salt or sugar to fish, meat, or jam to draw water OUT of bacteria by osmosis (plasmolysis), killing them.'},
      {term: 'Food Security', meaning: 'When ALL people at ALL times have reliable physical and economic access to sufficient, safe, nutritious food.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'How Biology Boosts Food Production',
        paragraphs: ['Modern Nigerian agriculture rests directly on biological science:'],
        bullets: [
          'Selective Breeding & Hybrid Seeds: Creating drought-tolerant maize, early-maturing rice, and Vitamin A yellow cassava (IITA).',
          'Biological Pest Control: Using natural predators instead of polluting chemicals.',
          'Crop Rotation & Legumes: Using Rhizobium bacteria to fix nitrogen cheaply.',
          'Proper Storage Ecology: Keeping grains below 12% moisture inside hermetic PICS bags.',
        ],
      },
      {
        heading: 'Scientific Principles Behind Food Preservation Methods',
        paragraphs: ['Every method stops germs by removing ONE requirement they need (water, warmth, air, or safe pH):'],
        bullets: [
          'Freezing / Refrigeration: Low temp slows/stops enzyme reactions.',
          'Drying / Smoking: Removes water + smoke adds antibacterial chemicals (stockfish, smoked catfish, dry pepper).',
          'Salting / Curing: Hypertonic salt pulls water out of microbes by osmosis!',
          'Canning / Bottling: High-heat sterilization + airtight seal blocks new germs completely.',
          'Pasteurization: Kills disease microbes in fresh milk while keeping vitamins & flavour.',
        ],
      },
    ],
    typesList: [
      {name: 'Thermal Methods', description: 'Use heat to kill germs or cold to slow them.', example: 'Boiling, pasteurization, canning, freezing.'},
      {name: 'Moisture-Removal Methods', description: 'Deprive microbes of liquid water.', example: 'Sun-drying, smoking, salting.'},
      {name: 'Chemical / Acid Methods', description: 'Create acidic or salty environments hostile to bacteria.', example: 'Pickling in vinegar, honey/jam sugar.'},
    ],
    characteristics: [
      'Freezing pauses bacterial growth but does NOT sterilize—thawed meat spoils fast!',
      'Spoiled canned food with bulging swollen lids may contain deadly Clostridium botulinum toxin — NEVER eat!',
      'Combining preservation with clean airtight packaging prevents insect re-infestation.',
    ],
    advantages: [
      'Reduces 30–40% seasonal post-harvest wastage in Nigeria.',
      'Makes seasonal foods (tomatoes, mangoes, smoked fish) available year-round.',
      'Prevents food poisoning and dangerous aflatoxin liver damage.',
    ],
    disadvantages: [
      'Freezing relies heavily on steady electricity (challenging during power outages).',
      'Over-salting preserved foods raises blood pressure risk if eaten daily.',
    ],
    table: {
      title: 'Common Food Preservation Methods & Biological Principle',
      headers: ['Method', 'Microbe Control Principle', 'Nigerian Food Example'],
      rows: [
        ['Sun-Drying', 'Removes water needed by microbes', 'Pepper, okro, maize, garri, fish'],
        ['Salting / Sugar', 'Osmosis (plasmolysis kills bacteria)', 'Salted meat, jam, honey'],
        ['Smoking', 'Drying + antibacterial wood-smoke', 'Smoked catfish, meat (kilishi/suya)'],
        ['Refrigeration / Freezing', 'Cold stops/slows enzyme activity', 'Fresh beef, soup, milk, juice'],
        ['Pasteurization', 'Mild brief heat (~72°C) kills pathogens', 'Bottled milk, fruit juice'],
        ['Canning / Airtight', 'Sterilizes + excludes O₂ & new germs', 'Tomato paste, sardines, baked beans'],
      ],
    },
    diagram: {
      title: 'Four Conditions Needed for Food Spoilage (Break Any 1!)',
      ascii:
        '      [ MOISTURE ]  --> Break via: Drying / Salting / Smoking\n' +
        '      [ WARMTH   ]  --> Break via: Freezing / Refrigeration\n' +
        '      [ OXYGEN   ]  --> Break via: Canning / Vacuum / PICS bags\n' +
        '      [ NEUTRAL pH] --> Break via: Vinegar / Pickling / Fermentation',
      description: 'Every successful preservation technique removes at least one condition microbes require to multiply.',
    },
    workedExamples: [
      {
        problem: 'Explain biologically why rubbing heavy salt onto raw fish preserves it for weeks even without a freezer.',
        steps: [
          'Concentrated salt forms a hypertonic layer on the fish surface.',
          'By osmosis, water is pulled OUT of both the fish flesh and any landing bacterial cells.',
          'Dehydrated (plasmolysed) bacteria cannot multiply or rot the fish.',
        ],
        answer: 'Heavy salt pulls water out of spoilage bacteria by osmosis (plasmolysis), starving and killing them.',
      },
    ],
    keyPoints: [
      'Freezing pauses germs; Canning/High heat kills germs + seals airtight.',
      'Salting preserves via OSMOSIS (plasmolysis of bacterial cells).',
      'Pasteurization (72°C, 15s) keeps milk safe without ruining taste or nutrition.',
      'Never eat food from bulging or rusted tin cans (botulism risk!).',
    ],
    topicSummary:
      'Biological science protects food security both on the farm (resistant varieties, nitrogen fixation, biological control) and after harvest through preservation techniques—drying, smoking, salting, freezing, pasteurizing, and canning—that remove moisture, warmth, oxygen, or safe pH from spoilage microbes.',
    practiceQuestions: [
      {question: 'State the exact biological principle behind preserving fish with heavy salt.', answer: 'Osmosis — hypertonic salt draws water out of spoilage bacteria (plasmolysis), preventing growth.'},
      {question: 'Differentiate between pasteurization and sterilization (canning).', answer: 'Pasteurization uses brief moderate heat (~72°C) to kill harmful pathogens while keeping flavour; sterilization uses much higher heat/pressure to destroy ALL microbes and spores.'},
      {question: 'Why must you immediately throw away a tin of sardines whose lid is bulging outward?', answer: 'Gas inside indicates dangerous anaerobic bacterial contamination (such as Clostridium botulinum) producing deadly toxins.'},
      {question: 'List three ways biological research improves crop yields in Nigeria.', answer: 'Breeding disease-resistant/high-yield varieties (e.g., IITA cassava), using legume Rhizobium bacteria, and biological pest control.'},
      {question: 'Give four conditions spoilage microbes need to multiply rapidly.', answer: 'Moisture, warmth, food nutrients, suitable pH (and oxygen for most moulds/bacteria).'},
    ],
  },
  {
    id: 'ss1-biology-t3-s4',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'biology',
    order: 23,
    title: 'Pest Control & Disease Vectors',
    summary:
      'Biology of major disease vectors in Nigeria (Anopheles mosquito, housefly, tsetse fly, blackfly, water snail, rat flea), exact pathogens carried, life cycles, and breaking transmission.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Some of the deadliest diseases across Nigeria—malaria, sleeping sickness, cholera, typhoid, river blindness, bilharzia, and Lassa fever—do NOT leap randomly through air! They rely on living animal carriers called VECTORS. If you know where a mosquito lays eggs or how a housefly walks across dirt, you can break the entire disease cycle simply and cheaply.',
    definitions: [
      {term: 'Vector', meaning: 'A living animal (usually insect, tick, snail, or rodent) that transmits disease-causing pathogens from an infected host to a healthy person.'},
      {term: 'Pathogen', meaning: 'The actual microscopic germ (protozoan, bacterium, virus, or worm) that causes the illness inside the victim.'},
      {term: 'Biological Vector', meaning: 'A vector inside which the pathogen actually multiplies or completes part of its life cycle (e.g., Anopheles mosquito carrying Plasmodium).'},
      {term: 'Mechanical Vector', meaning: 'A vector that carries germs passively on dirty feet, wings, or mouthparts without germs multiplying inside it (e.g., housefly spreading cholera).'},
      {term: 'Metamorphosis', meaning: 'The series of distinct body-form changes an insect undergoes growing from egg to adult (complete = egg→larva→pupa→adult).'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Breaking the Anopheles Mosquito (Malaria) Life Cycle',
        paragraphs: ['ONLY the female Anopheles mosquito bites humans (she needs blood protein to mature eggs!); males drink flower nectar.'],
        bullets: [
          'Complete Metamorphosis: Egg (raft/single on stagnant water) → Larva ("wriggler", breathes via air tube) → Pupa ("tumbler") → Adult.',
          'Targeting Eggs/Larvae: Drain stagnant puddles, clear blocked gutters, cover water tanks, pour thin oil film over ponds (suffocates larvae!), stock larvivorous fish (tilapia/guppies).',
          'Targeting Adults: Sleep every night inside Insecticide-Treated Nets (ITNs), fit window wire mesh, clear tall damp bush around homes.',
        ],
      },
      {
        heading: 'Other Major Nigerian Vectors & Their Diseases',
        paragraphs: ['Memorize every exact Vector ↔ Pathogen ↔ Disease trio for WAEC/JAMB:'],
        bullets: [
          'Housefly (Musca domestica) -> Vibrio cholerae / Salmonella -> Cholera, Typhoid, Dysentery (mechanical vector!).',
          'Tsetse Fly (Glossina) -> Trypanosoma (protozoan) -> Sleeping Sickness (humans) & Nagana (cattle).',
          'Blackfly (Simulium) -> Onchocerca worm -> River Blindness (onchocerciasis).',
          'Freshwater Snail (Bulinus) -> Schistosoma fluke -> Bilharzia / Schistosomiasis.',
          'Aedes Mosquito -> Yellow Fever / Dengue virus.',
          'Multimammate Rat (Mastomys) -> Lassa virus -> Lassa Fever (cover food tightly, stop rat access!).',
        ],
      },
    ],
    typesList: [
      {name: 'Biological Vectors', description: 'Pathogen develops/multiplies inside the vector body.', example: 'Anopheles mosquito, tsetse fly, blackfly, Bulinus snail.'},
      {name: 'Mechanical Vectors', description: 'Carry filth/germs passively on hairy legs and vomit.', example: 'Housefly, cockroach.'},
      {name: 'Rodent Reservoirs', description: 'Warm-blooded mammals contaminating grain/kitchen floors via urine.', example: 'Rats spreading Lassa fever & plague fleas.'},
    ],
    characteristics: [
      'Mosquitoes undergo complete metamorphosis (4 stages: egg, larva, pupa, adult).',
      'Only female mosquitoes bite humans; males feed on plant nectar.',
      'Houseflies vomit digestive saliva onto food before sucking it up—depositing bacteria straight onto uncovered meals.',
    ],
    advantages: [
      'Targeting breeding habitats (clean drains, covered drums) breaks vector populations cheaply and permanently.',
      'Biological control (fish eating mosquito larvae) kills zero non-target helpful insects.',
    ],
    disadvantages: [
      'Heavy overuse of chemical fogging causes insecticide resistance in mosquitoes.',
      'Standing polluted puddles near houses let vector numbers explode within 7–10 days.',
    ],
    table: {
      title: 'WAEC Master Table: Vectors, Pathogens & Diseases',
      headers: ['Vector', 'Pathogen', 'Disease Caused', 'Key Control'],
      rows: [
        ['Female Anopheles', 'Plasmodium (protozoan)', 'Malaria', 'ITN nets, drain puddles, oil film'],
        ['Housefly', 'Vibrio / Salmonella (bacteria)', 'Cholera, Typhoid', 'Cover food, clean refuse, latrines'],
        ['Tsetse fly', 'Trypanosoma (protozoan)', 'Sleeping sickness', 'Clear shady river bush, traps'],
        ['Blackfly (Simulium)', 'Onchocerca (worm)', 'River blindness', 'Avoid fast-stream dusk bites, medicine'],
        ['Water Snail (Bulinus)', 'Schistosoma (fluke)', 'Bilharzia', 'Avoid wading in infected rivers, sanitation'],
        ['Mastomys Rat', 'Lassa virus', 'Lassa fever', 'Sealed food tins, clean kitchen, block holes'],
      ],
    },
    diagram: {
      title: 'Complete Metamorphosis of a Mosquito (Attack Water Stages!)',
      ascii:
        '   [ EGG ] ---> [ LARVA ("wriggler") ] ---> [ PUPA ("tumbler") ] ---> [ ADULT ]\n' +
        '    (Water)        (Breathes air!)             (Water)                 (Flies)\n' +
        '             * Oil film suffocates!  * Drain puddles weekly!  * Sleep under ITN!',
      description: 'Three of the four stages live in standing water—emptying containers weekly stops adult mosquitoes before they hatch.',
    },
    workedExamples: [
      {
        problem: 'Explain why pouring a very thin layer of kerosene or vegetable oil over a non-drinking stagnant pool kills mosquito larvae within minutes.',
        steps: [
          'Mosquito larvae hang upside-down at the water surface to breathe air through breathing siphons.',
          'The oil film seals the surface and clogs their air tubes, preventing oxygen uptake.',
        ],
        answer: 'The thin oil film blocks oxygen at the water surface and clogs the larvae’s breathing tubes (siphons), suffocating them.',
      },
    ],
    keyPoints: [
      'Vector = carrier (Anopheles); Pathogen = germ (Plasmodium); Disease = Malaria.',
      'ONLY female Anopheles mosquitoes transmit malaria.',
      'Housefly = mechanical vector (cholera/typhoid); Tsetse fly = sleeping sickness; Water snail = bilharzia.',
      'Eliminating standing water stops malaria BEFORE mosquitoes can ever fly and bite.',
    ],
    topicSummary:
      'Understanding the exact difference between vector, pathogen, and disease unlocks simple, high-impact prevention. Draining stagnant puddles, using ITN mosquito nets, covering food against houseflies, storing dry grain in rat-proof tins, and avoiding contaminated rivers slash deadly Nigerian vector-borne illnesses.',
    practiceQuestions: [
      {question: 'Differentiate between a vector and a pathogen using malaria as your example.', answer: 'Vector = female Anopheles mosquito (carrier); Pathogen = Plasmodium (the protozoan germ causing malaria).'},
      {question: 'Distinguish between a biological vector and a mechanical vector with one example each.', answer: 'In a biological vector (Anopheles), the germ multiplies inside; a mechanical vector (housefly) only carries germs passively on its feet/body.'},
      {question: 'Why do ONLY female mosquitoes bite humans?', answer: 'Females need protein from blood meals to develop their eggs; males feed harmlessly on plant nectar.'},
      {question: 'Name the vector for: (a) Sleeping sickness, (b) Bilharzia, (c) River blindness, (d) Lassa fever.', answer: '(a) Tsetse fly; (b) Freshwater snail (Bulinus); (c) Blackfly (Simulium); (d) Mastomys rat.'},
      {question: 'Give three practical ways a family can break the housefly transmission cycle.', answer: 'Always keep cooked food tightly covered, dispose of kitchen waste inside covered bins, and use clean covered toilets.'},
    ],
  },
  {
    id: 'ss1-biology-t3-s5',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'biology',
    order: 24,
    title: 'Microorganisms & Public Health',
    summary:
      'How diseases spread (water, air, contact, vectors), public health pillars (sanitation, clean water, immunization, quarantine), sewage treatment, and Nigeria’s immunization schedule.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Good health is far cheaper to protect across a whole town than to cure inside crowded hospitals! Public health combines biology, clean drinking water, safe waste disposal, personal hygiene, food safety, and mass vaccination to stop outbreaks like cholera, polio, measles, meningitis, and hepatitis before they ever spread.',
    definitions: [
      {term: 'Public Health', meaning: 'Organized community and government measures designed to prevent disease, prolong life, and promote physical well-being across the whole population.'},
      {term: 'Immunity', meaning: 'The body’s natural or acquired ability to recognize and destroy specific invading pathogens before they cause serious illness.'},
      {term: 'Vaccination (Immunization)', meaning: 'Introducing a harmless weakened or killed form of a germ (or antigen) into the body so white blood cells build protective memory antibodies.'},
      {term: 'Quarantine', meaning: 'Strict temporary isolation of infected people, animals, or travellers to prevent a contagious epidemic from spreading to healthy citizens.'},
      {term: 'Sanitation', meaning: 'Clean safe management of human sewage, household refuse, drainage gutters, and drinking-water supplies.'},
      {term: 'Epidemic vs Endemic', meaning: 'Endemic = disease constantly present in a region (e.g., malaria in Nigeria); Epidemic = sudden sharp outbreak infecting unusually many people rapidly (e.g., cholera surge).'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Four Main Ways Communicable Diseases Spread',
        paragraphs: ['Stopping spread means blocking the exact transmission pathway:'],
        bullets: [
          'Water-borne & Food-borne: Cholera, typhoid, dysentery, polio (faecal-oral route from open defaecation or dirty wells). Blocked by boiling/chlorinating water, handwashing with soap, clean latrines!',
          'Air-borne (Droplets): Tuberculosis (TB), measles, flu, meningitis, COVID-19. Blocked by good room ventilation, covering coughs, masks, vaccination.',
          'Direct Contact & STIs: Ringworm, scabies, HIV/AIDS, gonorrhoea, syphilis, Ebola. Blocked by personal hygiene, avoiding shared blades/needles, abstinence/safe behaviour.',
          'Vector-borne: Malaria, Lassa fever, yellow fever, sleeping sickness. Blocked by ITNs, sanitation, rodent proofing.',
        ],
      },
      {
        heading: 'Core Public Health Pillars & Immunization',
        paragraphs: ['Every thriving Nigerian community relies on five everyday shields:'],
        bullets: [
          '1. Clean Safe Water: Boreholes, boiling, alum/sedimentation, filtration, and chlorination.',
          '2. Proper Sewage & Refuse Disposal: Flush toilets/pit latrines far downhill from wells; covered dustbins.',
          '3. Childhood Immunization (NPI Schedule): BCG (tuberculosis), OPV/IPV (polio), Pentavalent (diphtheria, tetanus, whooping cough, hepatitis B, Hib), Measles, Yellow Fever.',
          '4. Health Education & Inspection: NAFDAC inspecting food/drugs; environmental health officers inspecting abattoirs and markets.',
          '5. Vector Control & Quarantine: Prompt reporting and isolation of suspected epidemic cases.',
        ],
      },
    ],
    typesList: [
      {name: 'Natural Active Immunity', description: 'Gained after surviving a real infection and making memory antibodies.', example: 'Recovering from chickenpox.'},
      {name: 'Artificial Active Immunity', description: 'Safely triggered by receiving a vaccine before infection strikes.', example: 'Measles, Polio, Yellow Fever vaccines.'},
      {name: 'Natural Passive Immunity', description: 'Ready-made antibodies passed from mother to baby via placenta/breastmilk.', example: 'Colostrum protecting a newborn baby.'},
    ],
    characteristics: [
      'Handwashing with soap for 20 seconds breaks the faecal-oral chain of cholera and typhoid dramatically.',
      'Vaccines train lymphocytes safely—preventing illness instead of waiting for dangerous infection.',
      'Pit latrines and septic tanks MUST always be sited at least 30 metres away AND downhill from drinking wells!',
    ],
    advantages: [
      'Mass vaccination eradicated smallpox worldwide and drove wild polio out of Nigeria!',
      'Clean safe water + sanitation save more lives annually than hospitals alone.',
    ],
    disadvantages: [
      'Spreading anti-vaccine rumours or neglecting open gutters triggers preventable outbreaks hitting children hardest.',
      'Uncontrolled dumping of plastics blocks street drains, creating flood-borne cholera crises.',
    ],
    table: {
      title: 'Transmission Pathways & Prevention Quick Table',
      headers: ['Route', 'Example Diseases', 'Best Prevention'],
      rows: [
        ['Water / Food (Faecal-Oral)', 'Cholera, Typhoid, Dysentery', 'Boil/chlorinate water, soap handwashing, toilets'],
        ['Air-borne Droplets', 'TB, Measles, Meningitis', 'Ventilation, covering coughs, vaccination'],
        ['Direct Contact / Blood', 'Ringworm, HIV/AIDS, Hepatitis B', 'Clean towels, sterile needles, abstinence/safety'],
        ['Insect / Rodent Vectors', 'Malaria, Yellow Fever, Lassa', 'ITN nets, clear puddles, seal food tins'],
      ],
    },
    diagram: {
      title: 'Water Purification Steps (Dirty River → Safe Tap)',
      ascii:
        '  River Water -> [ Screening ] -> [ Alum Flocculation ] -> [ Sand Filter ] -> [ Chlorination ] -> Clean Water\n' +
        '                (sticks/rags)     (settles mud)          (traps grit)       (kills germs!)',
      description: 'Municipal waterworks filter dirt physically first, then chlorinate to destroy remaining invisible bacteria and viruses.',
    },
    workedExamples: [
      {
        problem: 'Explain why a village MUST build pit latrines downhill and at least 30 metres away from its community water well.',
        steps: [
          'Rainwater seeps underground through soil, carrying bacteria (like Vibrio cholerae or E. coli) downhill with the groundwater slope.',
          'Building a latrine uphill or too close allows sewage germs to contaminate drinking water, sparking deadly cholera and typhoid outbreaks.',
        ],
        answer: 'To stop underground rainwater seepage from carrying deadly sewage bacteria into the community’s drinking-water well.',
      },
    ],
    keyPoints: [
      'Always wash hands with SOAP after toilet use and before eating/cooking.',
      'Site pit latrines downhill and ≥30 m away from wells/boreholes.',
      'Vaccination builds artificial ACTIVE immunity; breastmilk gives newborns natural PASSIVE immunity.',
      'NAFDAC regulates safe food, bottled water, and genuine medicines across Nigeria.',
    ],
    topicSummary:
      'Public health safeguards entire Nigerian communities from infectious outbreaks through clean purified water, safe sewage disposal, food hygiene, handwashing, vector control, quarantine, and childhood immunization. Blocking transmission routes prevents cholera, polio, malaria, TB, and Lassa fever before they ever strike.',
    practiceQuestions: [
      {question: 'Differentiate between active immunity (vaccination) and passive immunity (breastmilk).', answer: 'Active immunity trains the body’s own white cells to make long-lasting antibodies; passive immunity supplies ready-made temporary antibodies from outside.'},
      {question: 'State the exact difference between an endemic disease and an epidemic disease.', answer: 'Endemic is constantly present in an area (e.g., malaria); epidemic is a sudden rapid surge affecting many people at once (e.g., cholera outbreak).'},
      {question: 'List three core childhood diseases prevented by Nigeria’s immunization programme.', answer: 'Polio, measles, tuberculosis (BCG), tetanus, diphtheria, hepatitis B, and yellow fever.'},
      {question: 'Give three steps used in town waterworks to purify muddy river water for drinking.', answer: 'Screening (large debris), coagulation/sedimentation with alum (mud), sand filtration, and chlorination (kills germs).'},
      {question: 'State two public health dangers of open defaecation during the rainy season.', answer: 'Rain washes sewage germs directly into rivers and shallow wells causing cholera/typhoid, and houseflies carry germs onto food.'},
    ],
  },
];
