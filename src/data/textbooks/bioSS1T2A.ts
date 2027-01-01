import type {LessonTopic} from '../../types';

export const BIO_SS1_T2A_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-bio-4',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'biology',
    order: 9,
    title: 'Basic Ecological Concepts & Ecosystems',
    summary:
      'Key ecology terms (habitat, niche, population, community, biosphere), biotic vs abiotic factors, local Nigerian habitats, and ecological instruments.',
    readMinutes: 15,
    notes: [],
    introduction:
      'No living organism survives in complete isolation! A mango tree depends on sunlight, rain, loamy soil, earthworms, pollinating bees, and humans—all interacting inside one living web. Ecology studies these fascinating relationships between living organisms and their physical surroundings so we can conserve Nigeria’s forests, rivers, and farmland sustainably.',
    definitions: [
      {term: 'Ecology', meaning: 'The branch of biology studying the relationships of living organisms with one another and with their non-living environment.'},
      {term: 'Habitat', meaning: 'The exact natural dwelling place where an organism lives, feeds, and reproduces (e.g., freshwater pond, rainforest canopy).'},
      {term: 'Ecological Niche', meaning: 'The specific functional role, feeding habit, and position an organism fills inside its habitat (its "job" vs habitat being its "address").'},
      {term: 'Population', meaning: 'The total number of individuals of the SAME species living together in a defined area at a given time.'},
      {term: 'Community', meaning: 'All populations of DIFFERENT species (plants, animals, microbes) living and interacting together in one habitat.'},
      {term: 'Ecosystem', meaning: 'A self-sustaining natural unit formed by a living community (biotic) interacting closely with its non-living physical environment (abiotic).'},
      {term: 'Biosphere', meaning: 'The entire zone of Earth—land, oceans, and lower atmosphere—capable of supporting living organisms.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Biotic vs Abiotic Components of an Ecosystem',
        paragraphs: ['Every ecosystem balances two interacting sides:'],
        bullets: [
          'Biotic (Living) Factors: Producers (green plants, algae making food), Consumers (herbivores, carnivores, omnivores eating food), and Decomposers (fungi, bacteria recycling dead matter).',
          'Abiotic (Non-Living) Factors: Sunlight, temperature, rainfall, humidity, wind, soil pH/minerals, water salinity, dissolved oxygen, and topography (slope/altitude).',
        ],
      },
      {
        heading: 'Branches of Ecology & Key Instruments',
        paragraphs: ['Field ecologists measure habitats carefully using simple accurate tools:'],
        bullets: [
          'Autecology: Studies ONE single species and its environment (e.g., tilapia inside a pond).',
          'Synecology: Studies an ENTIRE community of many species interacting together (e.g., a mangrove swamp).',
          'Key Instruments: Thermometer (temperature), Rain gauge (rainfall in mm), Anemometer (wind speed), Wind vane (wind direction), Barometer (air pressure), Hygrometer (humidity), Secchi disc (water turbidity/clarity), pH metre (soil/water acidity).',
        ],
      },
    ],
    typesList: [
      {name: 'Terrestrial Ecosystems', description: 'Land-based habitats strongly shaped by rainfall and soil.', example: 'Tropical rainforest, savanna, desert.'},
      {name: 'Freshwater Ecosystems', description: 'Low-salt inland waters (lotic = flowing, lentic = standing).', example: 'Rivers (Niger, Benue), ponds, lakes.'},
      {name: 'Marine & Estuarine Ecosystems', description: 'High-salt ocean waters or brackish river-mouth swamps.', example: 'Atlantic Ocean, Lagos Lagoon, Niger Delta mangroves.'},
    ],
    characteristics: [
      'Ecosystems are open systems receiving continuous energy from the sun while recycling chemical minerals endlessly.',
      'Habitat = WHERE an organism lives; Niche = WHAT job it does there.',
      'Changes in one population (e.g., killing all snakes) ripple rapidly through the entire food web (rats multiply!).',
    ],
    advantages: [
      'Ecology guides smart fishing limits, forest reserves, and sustainable farming without exhausting nature.',
      'Measuring abiotic factors helps farmers match exact crops to soil pH and rainfall zones.',
    ],
    disadvantages: [
      'Destroying key habitats through pollution, oil spills, or deforestation triggers permanent species extinction.',
    ],
    table: {
      title: 'Ecological Instruments & What They Measure',
      headers: ['Instrument', 'Abiotic Factor Measured', 'Unit'],
      rows: [
        ['Maximum-Minimum Thermometer', 'Air or water temperature', '°C'],
        ['Rain Gauge', 'Rainfall amount', 'mm'],
        ['Anemometer', 'Wind speed', 'm/s or km/h'],
        ['Hygrometer (Wet & Dry bulb)', 'Relative humidity', '%'],
        ['Secchi Disc', 'Water clarity / turbidity', 'cm depth'],
        ['Quadrat', 'Plant population density', 'plants / m²'],
      ],
    },
    diagram: {
      title: 'Ecological Organization Hierarchy',
      ascii:
        '  ORGANISM -> POPULATION -> COMMUNITY -> ECOSYSTEM -> BIOME -> BIOSPHERE\n' +
        '  (1 goat)   (all goats)   (goats+grass  (+soil,sun,  (Savanna)  (All Earth\n' +
        '                           +lions+bugs)    rain,pH)               life)',
      description: 'Each level expands outward from a single organism to the entire living planet.',
    },
    workedExamples: [
      {
        problem: 'A Nigerian wetland contains tilapia, water lilies, frogs, kingfishers, mud, water, and sunlight. Identify: (a) One producer, (b) One secondary consumer, (c) Two abiotic factors.',
        steps: [
          'Water lilies photosynthesize -> Producer.',
          'Frogs eat insects; kingfishers eat fish/frogs -> Consumer.',
          'Mud, water, and sunlight are non-living -> Abiotic factors.',
        ],
        answer: '(a) Water lily; (b) Kingfisher (or frog); (c) Mud, water, and sunlight.',
      },
    ],
    keyPoints: [
      'Population = SAME species; Community = ALL living species in a habitat; Ecosystem = Community + Abiotic factors.',
      'Habitat is the organism’s "address"; Niche is its "profession/role".',
      'Secchi disc measures water turbidity; Anemometer measures wind speed; Hygrometer measures humidity.',
    ],
    topicSummary:
      'Ecology explores how living populations and communities interact continuously with abiotic factors such as light, rainfall, temperature, and soil inside self-sustaining ecosystems. Field instruments like quadrats, thermometers, rain gauges, and Secchi discs let biologists measure real environments accurately.',
    practiceQuestions: [
      {question: 'Differentiate between habitat and ecological niche.', answer: 'Habitat is the physical place where an organism lives; niche is its functional role, feeding habit, and interactions within that habitat.'},
      {question: 'Distinguish between a population and a community with examples from a school compound.', answer: 'Population = all agama lizards on the compound (one species); Community = all lizards, mango trees, grasses, ants, and birds together.'},
      {question: 'Give three biotic factors and three abiotic factors in a pond ecosystem.', answer: 'Biotic: algae, tilapia, frogs. Abiotic: water temperature, dissolved oxygen, pH, sunlight.'},
      {question: 'Name the instrument used to measure: (a) Wind speed, (b) Water turbidity, (c) Humidity.', answer: '(a) Anemometer; (b) Secchi disc; (c) Hygrometer.'},
      {question: 'Define autecology vs synecology.', answer: 'Autecology studies a single species and its environment; synecology studies an entire multi-species community.'},
    ],
  },
  {
    id: 'ss1-bio-5',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'biology',
    order: 10,
    title: 'Nutrient Cycles (Carbon, Nitrogen & Water)',
    summary:
      'Continuous recycling of Carbon, Nitrogen (fixation, nitrification, denitrification, decay), and Water in nature, plus human disruption (greenhouse effect, eutrophication).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Energy flows ONE way through an ecosystem and escapes as heat—but chemical atoms like carbon, nitrogen, oxygen, and water are NEVER destroyed! Earth contains a fixed supply of atoms reused endlessly across millions of years through continuous biogeochemical cycles connecting air, soil, oceans, plants, animals, and microbes.',
    definitions: [
      {term: 'Nutrient Cycle', meaning: 'The continuous circular movement and reuse of essential chemical elements between living organisms and the non-living environment.'},
      {term: 'Nitrogen Fixation', meaning: 'Converting inert atmospheric nitrogen gas (N₂) into usable nitrates (NO₃⁻) or ammonia (NH₃) via Rhizobium bacteria, lightning, or industrial Haber process.'},
      {term: 'Nitrification', meaning: 'Oxidation of toxic ammonia/ammonium in soil first to nitrites (NO₂⁻) by Nitrosomonas and then to usable nitrates (NO₃⁻) by Nitrobacter.'},
      {term: 'Denitrification', meaning: 'Conversion of soil nitrates back into useless nitrogen gas (N₂) escaping into the air, performed by Pseudomonas bacteria inside waterlogged low-oxygen soils.'},
      {term: 'Ammonification (Decay)', meaning: 'Breakdown of dead plant/animal proteins and urea into ammonia/ammonium compounds by saprophytic bacteria and fungi.'},
      {term: 'Eutrophication', meaning: 'Excess nitrate/phosphate fertilizer runoff triggering explosive algal blooms in rivers/lakes, choking oxygen and killing fish when algae rot.'},
    ],
    formulas: [
      {label: 'Nitrification Two-Step Pathway', expression: 'NH₄⁺ --(Nitrosomonas)--> NO₂⁻ --(Nitrobacter)--> NO₃⁻ (absorbed by plants)'},
    ],
    sections: [
      {
        heading: '1. The Carbon Cycle',
        paragraphs: ['Carbon forms the backbone of every carbohydrate, fat, protein, and DNA molecule:'],
        bullets: [
          'Removes CO₂ from Air: Photosynthesis by green plants and marine algae.',
          'Returns CO₂ to Air: Respiration (plants, animals, decomposers), Decay of dead organisms, Combustion (burning firewood, petrol, coal, bush fires), and Volcanic eruptions.',
        ],
      },
      {
        heading: '2. The Nitrogen Cycle (Soil Microbes Power It!)',
        paragraphs: ['Air is 78% N₂ gas, yet plants CANNOT breathe N₂ directly—they rely completely on soil bacteria:'],
        bullets: [
          'Fixation: Rhizobium (inside cowpea/groundnut root nodules), free-living Azotobacter, and thunderstorms convert N₂ → usable compounds.',
          'Nitrification: Nitrosomonas turns NH₄⁺ → NO₂⁻; Nitrobacter turns NO₂⁻ → NO₃⁻ (nitrates absorbed by roots).',
          'Decay (Ammonification): Decomposers turn dead tissue and urine back into NH₄⁺.',
          'Denitrification (Loss!): Waterlogged anaerobic bacteria (Pseudomonas) turn NO₃⁻ back into N₂ gas—why farmers drain swampy fields!',
        ],
      },
      {
        heading: '3. The Water (Hydrological) Cycle',
        paragraphs: ['Continuous solar-powered movement of water: Evaporation (oceans/rivers) + Transpiration (plants) → Condensation (clouds) → Precipitation (rain) → Surface Runoff & Percolation (groundwater).'],
      },
    ],
    typesList: [
      {name: 'Carbon Cycle', description: 'Balances photosynthesis uptake against respiration and combustion release.', example: 'Burning fossil fuels upsets balance -> global warming.'},
      {name: 'Nitrogen Cycle', description: 'Circulates N between air (N₂), soil bacteria, roots, proteins, and decay.', example: 'Legume nodules enriching Nigerian maize farms.'},
      {name: 'Water Cycle', description: 'Solar heating recycles freshwater between seas, clouds, rain, and soil.', example: 'Atlantic Ocean moisture bringing Nigeria’s rainy season.'},
    ],
    characteristics: [
      'Bacteria drive almost every transformation step of the nitrogen cycle.',
      'Photosynthesis is the ONLY major natural process pulling CO₂ out of the atmosphere.',
      'Nutrient cycles keep Earth’s chemistry stable over millions of years unless disrupted by humans.',
    ],
    advantages: [
      'Supplies endless clean freshwater, atmospheric oxygen, and plant-ready nitrates free of charge.',
      'Lightning thunderstorms naturally drop tiny boosts of nitrate fertilizer into rainy-season soil.',
    ],
    disadvantages: [],
    causes: [
      'Excess burning of petrol, coal, diesel, and forest clearing floods air with extra CO₂.',
      'Washing excess NPK fertilizer and raw sewage into lakes dumps massive nitrates/phosphates into water.',
    ],
    effects: [
      'Enhanced greenhouse effect causing rising global temperatures, erratic rainfall, and flooding.',
      'Eutrophication creating green smelly algal scum, oxygen crash, and mass fish deaths.',
    ],
    table: {
      title: 'Key Bacteria in the Nitrogen Cycle',
      headers: ['Bacterium', 'Process', 'Chemical Change', 'Good for Crops?'],
      rows: [
        ['Rhizobium (legume nodules)', 'Nitrogen fixation', 'N₂ gas → Ammonia / Nitrates', 'Yes — enriches soil!'],
        ['Azotobacter (free-living)', 'Nitrogen fixation', 'N₂ gas → Soil nitrogen', 'Yes — enriches soil!'],
        ['Nitrosomonas', 'Nitrification (Step 1)', 'NH₄⁺ → NO₂⁻ (Nitrite)', 'Yes — prepares Step 2'],
        ['Nitrobacter', 'Nitrification (Step 2)', 'NO₂⁻ → NO₃⁻ (Nitrate)', 'Yes — plants absorb NO₃⁻'],
        ['Pseudomonas (waterlogged soil)', 'Denitrification', 'NO₃⁻ → N₂ gas (lost to air)', 'No — reduces fertility!'],
      ],
    },
    diagram: {
      title: 'Simplified Nitrogen Cycle Pathway',
      ascii:
        '      [ Atmospheric N2 (78%) ]\n' +
        '       |  Fixation        ^\n' +
        '       | (Rhizobium /     | Denitrification\n' +
        '       |  Lightning)      | (Pseudomonas)\n' +
        '       v                  |\n' +
        '   Ammonia (NH4+) ---> Nitrite (NO2-) ---> Nitrate (NO3-)\n' +
        '         ^            (Nitrosomonas)  (Nitrobacter) |\n' +
        '         | Decay / Urine                              v\n' +
        '   [ Dead Plants & Animals ] <--- eaten by --- [ Green Plants ]',
      description: 'Notice the clockwise flow driven by bacteria and decomposers; waterlogging fuels backward denitrification loss.',
    },
    workedExamples: [
      {
        problem: 'Explain why planting cowpea (beans) one year before maize improves soil fertility without buying extra urea fertilizer.',
        steps: [
          'Cowpea root nodules house Rhizobium bacteria.',
          'Rhizobium fixes inert N₂ gas from air spaces in soil into usable nitrogen compounds.',
          'When cowpea roots decay, nitrates remain in topsoil for the next maize crop.',
        ],
        answer: 'Rhizobium inside cowpea root nodules fixes atmospheric nitrogen into usable soil nitrates absorbed by the following maize crop.',
      },
    ],
    keyPoints: [
      'Photosynthesis REMOVES CO₂; Respiration, Decay, and Combustion ADD CO₂.',
      'Nitrosomonas: NH₄⁺ → NO₂⁻; Nitrobacter: NO₂⁻ → NO₃⁻; Pseudomonas: NO₃⁻ → N₂ (loss!).',
      'Deforestation + fossil fuels worsen global warming; fertilizer runoff causes river eutrophication.',
    ],
    topicSummary:
      'Carbon, nitrogen, and water recycle continuously between atmosphere, soil, water, and living organisms. Beneficial bacteria—especially Rhizobium, Nitrosomonas, and Nitrobacter—power plant nutrition, while deforestation, fossil-fuel burning, and excess fertilizer runoff disrupt global balance.',
    practiceQuestions: [
      {question: 'Name the single biological process that removes carbon dioxide from the atmosphere.', answer: 'Photosynthesis.'},
      {question: 'State three processes that return carbon dioxide to the atmosphere.', answer: 'Respiration, combustion (burning fuels/bush), and decomposition/decay.'},
      {question: 'State the exact chemical conversions carried out by Nitrosomonas and Nitrobacter.', answer: 'Nitrosomonas converts ammonium (NH₄⁺) to nitrite (NO₂⁻); Nitrobacter converts nitrite (NO₂⁻) to nitrate (NO₃⁻).'},
      {question: 'Why does waterlogged soil lose fertility rapidly via denitrification?', answer: 'Low-oxygen waterlogged conditions favour anaerobic Pseudomonas bacteria, which turn usable nitrates back into escaping N₂ gas.'},
      {question: 'What is eutrophication, and what human activity triggers it?', answer: 'Algal blooms and oxygen crash in rivers/lakes caused by washing excess NPK fertilizers or raw sewage into water.'},
    ],
  },
  {
    id: 'ss1-bio-6',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'biology',
    order: 11,
    title: 'Cellular Respiration & Microorganisms',
    summary:
      'Tissue respiration releasing ATP, balanced equation, culturing microorganisms safely on agar plates, and beneficial vs harmful roles of bacteria and fungi.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Breathing moves air in and out of your lungs, yet breathing is NOT respiration! True cellular (tissue) respiration happens continuously inside EVERY living cell’s mitochondria—breaking down digested glucose into usable energy packets called ATP so muscles contract, nerves fire, and wounds heal.\n\nMeanwhile, invisible microorganisms (bacteria, fungi, protozoa, viruses) surround us everywhere—baking our bread, turning milk to yoghurt (nono), decaying waste, and sometimes causing infections like cholera and malaria.',
    definitions: [
      {term: 'Cellular Respiration', meaning: 'The controlled enzymatic breakdown of food (mainly glucose) inside living cells to release chemical energy as ATP.'},
      {term: 'ATP (Adenosine Triphosphate)', meaning: 'The universal portable energy-carrier molecule used by cells to power active transport, movement, warmth, and growth.'},
      {term: 'Microorganism (Microbe)', meaning: 'A microscopic living organism too tiny to be seen clearly without a microscope—including bacteria, fungi (yeast), protozoa, and microscopic algae.'},
      {term: 'Culture Medium (Agar)', meaning: 'A sterile nutrient jelly (such as nutrient agar) poured into Petri dishes to grow and study colonies of microorganisms safely.'},
      {term: 'Sterilization', meaning: 'Killing or removing ALL living microorganisms and spores using high heat (autoclave/flame), steam, or strong disinfectants.'},
      {term: 'Antibiotic', meaning: 'A medicine (such as penicillin) produced by fungi or chemically designed to kill or inhibit disease-causing bacteria.'},
    ],
    formulas: [
      {label: 'Aerobic Cellular Respiration Equation', expression: 'C₆H₁₂O₆ + 6O₂ ---> 6CO₂ + 6H₂O + Energy (38 ATP)'},
    ],
    sections: [
      {
        heading: 'External Breathing vs Internal Cellular Respiration',
        paragraphs: ['Never confuse these two in exams: breathing is purely physical air movement in lungs/gills, whereas respiration is a chemical reaction inside cells releasing ATP energy!'],
        bullets: [
          'Site of aerobic respiration: Cytoplasm (initial glycolysis) → Mitochondria (bulk ATP release!).',
          'Exothermic process: Releases usable ATP plus heat energy keeping warm-blooded birds/mammals warm.',
        ],
      },
      {
        heading: 'Culturing Microbes Safely in the Biology Lab',
        paragraphs: ['Preventing contamination keeps students safe and results accurate:'],
        bullets: [
          'Autoclave/boil Petri dishes and nutrient agar before use to kill unwanted germs.',
          'Flame inoculating wire loop red-hot in Bunsen flame before and after transferring a sample.',
          'Open dish lid only briefly and seal edge with masking tape (never airtight all round to avoid deadly anaerobic bacteria!).',
          'Incubate upside-down (agar on top) so condensation droplets do not blur bacterial colonies.',
        ],
      },
    ],
    typesList: [
      {name: 'Bacteria', description: 'Single-celled prokaryotes (rod, sphere, spiral shapes).', example: 'Lactobacillus (yoghurt), Vibrio cholerae (cholera).'},
      {name: 'Fungi (Yeasts & Moulds)', description: 'Non-green decomposers reproducing via spores or budding.', example: 'Saccharomyces yeast (bread/fermentation), Penicillium.'},
      {name: 'Protozoa', description: 'Single-celled eukaryotic animal-like microbes.', example: 'Plasmodium (malaria), Amoeba.'},
      {name: 'Viruses', description: 'Acellular infectious particles needing host cells to multiply.', example: 'HIV, Measles, Polio.'},
    ],
    characteristics: [
      'Microbes multiply rapidly whenever warmth, moisture, food, and suitable pH exist.',
      'Boiling/autoclaving destroys vegetative cells and spores; refrigeration only slows growth without killing germs.',
      'Every ATP molecule acts like a rechargeable battery inside living cells.',
    ],
    advantages: [
      'Yeast ferments dough for bread and local drinks; Lactobacillus makes yoghurt/nono.',
      'Penicillium mould gave the world penicillin antibiotics saving millions of lives.',
      'Decomposer bacteria recycle dead leaves, sewage, and animal waste back into fertile soil humus.',
    ],
    disadvantages: [
      'Pathogenic microbes cause typhoid, cholera, tuberculosis, malaria, ringworm, and HIV/AIDS.',
      'Saprophytic moulds spoil cooked food, dry grains (aflatoxin!), and damp books/shoes.',
    ],
    table: {
      title: 'Photosynthesis vs Cellular Respiration',
      headers: ['Feature', 'Photosynthesis', 'Aerobic Respiration'],
      rows: [
        ['Organelle Site', 'Chloroplasts (green cells only)', 'Mitochondria (ALL living cells)'],
        ['When It Occurs', 'Daylight / light only', 'Continuously — day AND night'],
        ['Raw Materials', 'CO₂ + H₂O + Light', 'Glucose + O₂'],
        ['Products', 'Glucose + O₂', 'CO₂ + H₂O + 38 ATP energy'],
        ['Energy Change', 'Stores light energy in bonds', 'Releases chemical energy as ATP'],
      ],
    },
    diagram: {
      title: 'Energy Exchange Between Chloroplast & Mitochondrion',
      ascii:
        '  Sunlight ---> [ CHLOROPLAST ] ---> Glucose + O2\n' +
        '                   ^                    |\n' +
        '                   | CO2 + H2O          v\n' +
        '                   +<---- [ MITOCHONDRION ] ---> 38 ATP (Cell Work)',
      description: 'The products of photosynthesis feed respiration directly, while respiration returns CO₂ and water.',
    },
    workedExamples: [
      {
        problem: 'Explain why a Petri dish containing inoculated nutrient agar is incubated UPSIDE-DOWN inside the lab incubator.',
        steps: [
          'Warm agar releases water vapour that condenses into droplets on the lid.',
          'If placed upright, droplets drip back down onto the agar and wash separate colonies into one smeared mess.',
          'Upside-down placement keeps droplets trapped safely on the lid away from the growing colonies.',
        ],
        answer: 'To prevent water condensation droplets from dripping onto the agar surface and smearing/contaminating the growing microbial colonies.',
      },
    ],
    keyPoints: [
      'Respiration occurs day AND night in ALL living cells; photosynthesis happens only in green cells during light.',
      'Aerobic respiration releases 38 ATP per glucose molecule inside mitochondria.',
      'Refrigeration pauses microbe growth; sterilization/high heat kills them.',
    ],
    topicSummary:
      'Cellular respiration breaks down glucose into portable ATP energy powering every living cell continuously. Microorganisms surround us—many are indispensable for bread, yoghurt, antibiotics, and soil recycling, while safe sterilization and hygiene protect us from pathogenic germs.',
    practiceQuestions: [
      {question: 'Write the balanced chemical equation for aerobic cellular respiration.', answer: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy (38 ATP).'},
      {question: 'Give three differences between photosynthesis and aerobic respiration.', answer: 'Site (chloroplasts vs mitochondria), timing (light only vs day and night), and energy (stores energy vs releases ATP).'},
      {question: 'Differentiate between breathing and cellular respiration.', answer: 'Breathing is physical movement of air in/out of lungs; respiration is chemical oxidation of glucose inside cells to release ATP.'},
      {question: 'Name three beneficial uses of microorganisms in food or medicine.', answer: 'Bread baking/fermentation (yeast), yoghurt/nono making (Lactobacillus), and antibiotic production (Penicillium).'},
      {question: 'Why does refrigeration keep leftover soup fresh longer without sterilizing it?', answer: 'Low temperatures slow down bacterial enzyme activity and reproduction, though germs survive and resume multiplying once warmed.'},
    ],
  },
  {
    id: 'ss1-biology-t2-s1',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'biology',
    order: 12,
    title: 'Properties & Functions of the Cell',
    summary:
      'How cells feed, synthesize proteins, respire, excrete, respond to stimuli, reproduce, and interact via enzyme catalysis and surface-area-to-volume ratio.',
    readMinutes: 14,
    notes: [],
    introduction:
      'Knowing what a cell looks like is just half of cell biology—we must also understand what a living cell DOES every second! Every single cell runs hundreds of enzyme-controlled reactions simultaneously: building proteins, burning glucose, regulating water, expelling waste, and staying small enough so oxygen reaches its centre fast.',
    definitions: [
      {term: 'Anabolism', meaning: 'Building-up metabolic reactions that assemble large complex molecules from smaller ones using energy (e.g., making proteins from amino acids, photosynthesis).'},
      {term: 'Catabolism', meaning: 'Breaking-down metabolic reactions that split large molecules into simpler ones releasing energy (e.g., cellular respiration, digestion).'},
      {term: 'Enzyme', meaning: 'A biological protein catalyst produced by living cells that speeds up specific chemical reactions without being used up itself.'},
      {term: 'Substrate', meaning: 'The exact specific molecule that an enzyme binds onto at its active site and converts into product.'},
      {term: 'Denaturation', meaning: 'Irreversible twisting and loss of an enzyme’s active-site shape caused by extreme heat or unsuitable pH, permanently stopping activity.'},
      {term: 'Surface-Area-to-Volume Ratio (SA:V)', meaning: 'The mathematical ratio between a cell’s outer membrane area and its inside volume—explaining why active cells must remain microscopic.'},
    ],
    formulas: [
      {label: 'Cube Surface-Area-to-Volume Ratio', expression: 'SA:V = (6s²) ÷ (s³) = 6 ÷ s', notes: 'As side length s grows bigger, SA:V SHRINKS—slowing diffusion!'},
    ],
    sections: [
      {
        heading: 'Enzyme Properties (Lock-and-Key Mechanism)',
        paragraphs: ['Enzymes are the tireless workers inside every cell:'],
        bullets: [
          'Protein in nature and sensitive to heat (optimal ~35–40°C in mammals; denatured above ~45–50°C!).',
          'Highly specific: amylase digests ONLY starch; protease digests proteins; lipase digests fats (lock-and-key fit).',
          'Sensitive to pH: pepsin works best in acid stomach (pH 2); trypsin prefers alkaline intestine (pH 8).',
          'Required in tiny amounts and reused repeatedly because they are NOT consumed.',
        ],
      },
      {
        heading: 'Why Cells Stay Microscopic (SA:V Ratio)',
        paragraphs: ['As a cell grows wider, its internal volume increases much faster (cubed, s³) than its outer membrane surface (squared, s²). Large giant cells cannot diffuse enough oxygen and food inward quickly—so cells divide instead of growing giant!'],
      },
    ],
    typesList: [
      {name: 'Anabolic Reactions', description: 'Join small units into larger molecules (energy required).', example: 'Glucose → Starch; Amino acids → Proteins.'},
      {name: 'Catabolic Reactions', description: 'Split large molecules into simpler units (energy released).', example: 'Glucose → CO₂ + H₂O + ATP.'},
      {name: 'Intracellular Enzymes', description: 'Act directly inside the cell that made them.', example: 'Respiration enzymes in mitochondria.'},
      {name: 'Extracellular Enzymes', description: 'Secreted outside cells to digest food.', example: 'Salivary amylase, stomach pepsin.'},
    ],
    characteristics: [
      'Optimum temperature maximizes enzyme-substrate collisions without destroying protein shape.',
      'Freezing inactivates enzymes temporarily (reversible!), whereas boiling denatures them permanently.',
      'Metabolism = Anabolism + Catabolism running together smoothly.',
    ],
    advantages: [
      'Enzymes speed cellular reactions up to millions of times faster at gentle body temperatures.',
      'High SA:V in tiny cells keeps diffusion of oxygen, CO₂, and nutrients lightning fast.',
    ],
    disadvantages: [
      'High fever (>41°C) risks denaturing vital human brain enzymes—why severe fever must be treated promptly.',
    ],
    table: {
      title: 'Cube Size vs Surface-Area-to-Volume Ratio',
      headers: ['Side Length (s)', 'Surface Area (6s²)', 'Volume (s³)', 'SA:V Ratio'],
      rows: [
        ['1 cm (small cell)', '6 cm²', '1 cm³', '6 : 1 (fast diffusion)'],
        ['2 cm (medium)', '24 cm²', '8 cm³', '3 : 1 (slower)'],
        ['4 cm (large)', '96 cm²', '64 cm³', '1.5 : 1 (very slow!)'],
      ],
    },
    diagram: {
      title: 'Lock-and-Key Enzyme Action',
      ascii:
        '   [Substrate] + [ Enzyme Active Site ] ---> [Enzyme-Substrate] ---> [Products] + [Enzyme]\n' +
        '    (Key)           (Lock)                      (Complex)             (New)       (Reused!)',
      description: 'Only the matching substrate fits the active site; heat/wrong pH warps the lock so the key no longer fits.',
    },
    workedExamples: [
      {
        problem: 'Compare the SA:V ratio of a 1 mm cell cube against a 3 mm cube, and state which exchanges oxygen faster.',
        steps: [
          '1 mm cube: SA = 6(1²) = 6; Vol = 1³ = 1 → SA:V = 6:1.',
          '3 mm cube: SA = 6(3²) = 54; Vol = 3³ = 27 → SA:V = 2:1.',
        ],
        answer: 'The 1 mm cube (6:1 vs 2:1) exchanges oxygen three times faster per unit volume.',
      },
    ],
    keyPoints: [
      'Anabolism builds up (e.g., protein synthesis); Catabolism breaks down (e.g., respiration).',
      'Enzymes are protein catalysts: specific, reusable, pH- and temperature-sensitive.',
      'Boiling DENATURES enzymes permanently; freezing only slows/inactivates them temporarily.',
      'Small cells have high SA:V ratios, ensuring quick diffusion.',
    ],
    topicSummary:
      'Every living cell runs balanced anabolic and catabolic metabolism driven by reusable protein enzymes fitted via lock-and-key active sites. Remaining microscopic preserves a high surface-area-to-volume ratio for rapid oxygen, nutrient, and waste exchange.',
    practiceQuestions: [
      {question: 'Distinguish between anabolism and catabolism with one example each.', answer: 'Anabolism builds complex molecules using energy (e.g., photosynthesis); catabolism breaks down complex molecules releasing energy (e.g., respiration).'},
      {question: 'State four general characteristics of biological enzymes.', answer: 'Protein in nature, highly specific to substrate, sensitive to temperature/pH, and unchanged/reusable after reaction.'},
      {question: 'Explain why a boiled enzyme fails to work even after cooling back down to 37°C.', answer: 'Boiling permanently denatures the protein, irreversibly distorting its active site so the substrate can no longer bind.'},
      {question: 'Why do living cells divide once they grow slightly larger instead of becoming the size of a football?', answer: 'Because volume grows faster than surface area, shrinking SA:V and making diffusion too slow to sustain the cell interior.'},
      {question: 'State the optimum pH environment for: (a) Pepsin, (b) Trypsin.', answer: '(a) Strongly acidic (pH ~2 in stomach); (b) Slightly alkaline (pH ~8 in small intestine).'},
    ],
  },
];
