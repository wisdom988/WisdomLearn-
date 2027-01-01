import type {LessonTopic} from '../../types';

export const BS_SS1_T3_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-basic-science-t3-s1',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'basic-science',
    order: 1,
    title: 'Ecology, Biomes & Nutrient Cycles',
    summary: 'Connecting ecosystems, trophic food webs, 10% energy transfer, Nigerian biomes, and the carbon, nitrogen, and water cycles.',
    readMinutes: 14,
    notes: ['Only **~10% of energy** transfers to the next trophic level—most is lost as heat in respiration!'],
    introduction:
      'From lush **Cross River rainforests** to dry **Sahel savannas** in Borno, every living community depends on sunlight, soil microbes, water, and recycling chemical elements through **ecology and nutrient cycles**.',
    definitions: [
      {term: 'Ecosystem', meaning: 'Self-sustaining unit combining living **biotic** organisms and non-living **abiotic** factors interacting together.'},
      {term: 'Biome', meaning: 'Large regional ecological community shaped by climate (e.g., Tropical Rainforest, Guinea Savanna, Sahel).'},
      {term: 'Trophic Level', meaning: 'Feeding position inside a food chain (**Producer → Primary Consumer → Secondary → Tertiary**).'},
      {term: 'Decomposer', meaning: 'Fungi and bacteria breaking down dead tissues back into soil mineral salts.'},
      {term: 'Nitrogen Fixation', meaning: 'Converting inert atmospheric N₂ gas into usable **nitrates** via *Rhizobium* root-nodule bacteria or lightning.'},
      {term: 'Carbon Cycle', meaning: 'Circulation of carbon between air CO₂, plants (**photosynthesis**), animals (**respiration**), decay, and fossil fuels.'},
    ],
    formulas: [
      {label: '10% Trophic Energy Rule', expression: 'Energy_next  ≈  0.10 × Energy_previous', notes: 'Limits most food chains cleanly to 4 or 5 links.'},
    ],
    sections: [
      {
        heading: 'Major Nigerian Biomes (South → North)',
        paragraphs: ['**Mangrove Swamp** (coastal Niger Delta) → **Tropical Rainforest** (high rainfall, tall evergreens) → **Guinea & Sudan Savanna** (grasslands with scattered acacias/baobabs) → **Sahel Savanna** (semi-arid north).'],
      },
      {
        heading: 'Why Legumes Enrich Nigerian Farmland',
        paragraphs: ['Beans, cowpea, and groundnuts host ***Rhizobium*** bacteria inside root nodules that fix air nitrogen directly into fertile soil nitrates—cutting expensive synthetic fertilizer bills!'],
      },
    ],
    typesList: [
      {name: 'Biotic Factors', description: 'Living interactions (predation, symbiosis, competition, decomposers).', example: 'Lions, cassava, soil fungi.'},
      {name: 'Abiotic Factors', description: 'Non-living physical/chemical factors.', example: 'Light, rainfall, pH, temperature.'},
      {name: 'Water Cycle', description: 'Evaporation, transpiration, condensation, precipitation, runoff.', example: 'Rain clouds feeding Lake Chad.'},
      {name: 'Nitrogen Cycle', description: 'Fixation → Nitrification → Assimilation → Decay → Denitrification.', example: 'Lightning & legume roots.'},
    ],
    characteristics: [
      'Energy flows **one-way** (Sun → heat loss); **matter recycles** endlessly!',
      'Green plants anchor every food chain as autotrophic producers.',
      'Deforestation breaks both the carbon sink and soil water retention.',
    ],
    advantages: [
      'Healthy nutrient cycles sustain fertile farming without constant chemical overload.',
      'Biodiverse ecosystems resist pests and drought far better than monocultures.',
    ],
    disadvantages: [
      'Excess fossil burning upsets the carbon cycle, accelerating global warming.',
    ],
    table: {
      title: 'Three Essential Biogeochemical Cycles',
      headers: ['Cycle', 'Key Processes', 'Main Reservoir'],
      rows: [
        ['Carbon Cycle', 'Photosynthesis, respiration, combustion, decay', 'Atmosphere CO₂, oceans, biomass'],
        ['Nitrogen Cycle', 'Fixation, nitrification, denitrification', 'Air (78% N₂) & soil nitrates'],
        ['Water Cycle', 'Evaporation, transpiration, condensation, rain', 'Oceans, rivers, clouds'],
      ],
    },
    diagram: {
      title: 'Ecological Pyramid of Energy',
      ascii: '       [ 10 kJ ]  Tertiary (Hawk)\n      [ 100 kJ ]  Secondary (Snake)\n    [ 1,000 kJ ]  Primary (Rat)\n  [ 10,000 kJ ]   Producers (Maize / Grass)',
      description: 'Roughly 90% of energy dissipates as metabolic heat and wastes at each upward trophic jump.',
    },
    workedExamples: [
      {
        problem: 'Grass captures 50,000 kJ of chemical energy. Using the 10% rule, how much reaches a lion feeding at the tertiary consumer level (Grass → Antelope → Hyena → Lion)?',
        steps: [
          'Grass (Producer) = 50,000 kJ.',
          'Antelope (Primary) = 10% × 50,000 = **5,000 kJ**.',
          'Hyena (Secondary) = 10% × 5,000 = **500 kJ**.',
          'Lion (Tertiary) = 10% × 500 = **50 kJ**.',
        ],
        answer: '50 kJ reaches the lion.',
      },
    ],
    keyPoints: [
      'Energy flows one way (~10% per trophic jump); nutrients recycle endlessly.',
      'Photosynthesis removes CO₂; respiration and burning return CO₂.',
      'Legume root bacteria (*Rhizobium*) convert N₂ into usable soil nitrates.',
    ],
    topicSummary: 'Biomes, trophic energy loss, decomposers, and repeating nutrient cycles sustain life across every Nigerian ecosystem.',
    practiceQuestions: [
      {question: 'State the difference between energy flow and nutrient cycling in an ecosystem.', answer: 'Energy flows one-way from the Sun and dissipates as heat; nutrients (C, N, water) recycle continuously between biotic and abiotic stores.'},
      {question: 'If producers hold 20,000 kJ, how much energy reaches secondary consumers (10% rule)?', answer: 'Primary = 2,000 kJ; Secondary = 200 kJ.'},
      {question: 'Name the bacteria living in legume root nodules and state their role.', answer: 'Rhizobium bacteria; they fix atmospheric nitrogen (N₂) into soil nitrates.'},
      {question: 'Explain why food chains rarely exceed 4 or 5 trophic levels.', answer: 'About 90% of energy is lost at each step, leaving too little energy to sustain another large consumer level.'},
      {question: 'List Nigeria’s main biomes roughly from the coast northward.', answer: 'Mangrove swamp → Tropical rainforest → Guinea savanna → Sudan savanna → Sahel savanna.'},
      {question: 'State the roles of decomposers (bacteria and fungi) in ecosystems.', answer: 'They break down dead organisms and wastes, releasing mineral salts back into soil for plants.'},
    ],
  },
  {
    id: 'ss1-basic-science-t3-s2',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'basic-science',
    order: 2,
    title: 'Pollution, Ozone & Climate Change',
    summary: 'Examining air, water, and land pollutants, ozone depletion (CFCs vs UV), the greenhouse effect, and practical climate-action strategies.',
    readMinutes: 14,
    notes: ['Do NOT confuse **Ozone Depletion** (CFCs thinning UV shield!) with **Global Warming** (excess CO₂/CH₄ trapping infrared heat!)'],
    introduction:
      'Thick generator exhaust, oil-stained Niger Delta creeks, hotter dry seasons, and unpredictable floods all stem from human **environmental impact**. Accurate science separates **ozone depletion, acid rain, eutrophication, and climate change** cleanly.',
    definitions: [
      {term: 'Pollution', meaning: 'Release of harmful substances or energy into air, water, or land causing ecological or health damage.'},
      {term: 'Greenhouse Effect', meaning: 'Natural warming where gases (**CO₂, CH₄, H₂O vapour**) trap outgoing infrared heat—**enhanced** by fossil burning.'},
      {term: 'Ozone Layer (O₃)', meaning: 'Stratospheric gas shield absorbing harmful **ultraviolet (UV-B/C)** solar radiation.'},
      {term: 'CFCs', meaning: 'Chlorofluorocarbons (old fridge/AC/aerosol gases) that catalytically destroy stratospheric ozone.'},
      {term: 'Eutrophication', meaning: 'Fertilizer runoff triggering algal blooms → decay by bacteria → **oxygen depletion killing fish**!'},
      {term: 'Acid Rain', meaning: 'Rain acidified by dissolved **SO₂ and NOₓ** from coal/oil combustion harming leaves, soils, and limestone.'},
    ],
    formulas: [
      {label: 'Ozone Breakdown (Simplified)', expression: 'O₃  +  Cl· (from CFC)  →  O₂  +  ClO·', notes: 'One single chlorine radical destroys thousands of ozone molecules!'},
    ],
    sections: [
      {
        heading: 'How to Tackle Pollution & Climate Change',
        paragraphs: ['Shift toward **solar & hydro energy**, enforce **gas-flaring cuts**, plant native **trees (carbon sinks)**, treat sewage/industrial waste before river discharge, **stop open plastic burning**, and recycle plastics into durable goods.'],
      },
      {
        heading: 'Why Ozone Recovery Is a Science Success Story',
        paragraphs: ['Global adoption of the **1987 Montreal Protocol** phased out CFCs—proving coordinated action can heal planetary shields!'],
      },
    ],
    typesList: [
      {name: 'Air Pollutants', description: 'CO, CO₂, SO₂, NOₓ, soot/PM2.5 from vehicles & flaring.', example: 'Smog over busy highways.'},
      {name: 'Water Pollutants', description: 'Crude oil spills, sewage, nitrate fertilizers, toxic dyes.', example: 'Eutrophication fish kills.'},
      {name: 'Land Pollutants', description: 'Non-biodegradable plastics, e-waste heavy metals (Pb, Hg).', example: 'Clogged urban drains.'},
    ],
    characteristics: [
      'Excess UV from ozone thinning increases skin cancer and eye cataracts.',
      'Rising global temperatures melt polar ice, raise sea levels, and worsen heatwaves.',
      'CO₂ stays in atmosphere for decades—early cuts matter hugely.',
    ],
    advantages: [
      'Clean energy and tree planting simultaneously cut pollution AND create green jobs.',
    ],
    disadvantages: [
      'Coastal Nigerian cities like Lagos face rising flood risks from sea-level rise.',
    ],
    table: {
      title: 'Ozone Depletion vs Enhanced Greenhouse Effect',
      headers: ['Issue', 'Main Gases', 'Mechanism', 'Key Effect'],
      rows: [
        ['Ozone Depletion', 'CFCs, halons', 'Breaks O₃ in stratosphere', 'More harmful UV → skin cancer'],
        ['Global Warming', 'CO₂, CH₄, N₂O', 'Traps outgoing infrared heat', 'Extreme heat, sea rise, erratic rain'],
        ['Acid Rain', 'SO₂, NOₓ', 'Forms H₂SO₄ / HNO₃ in rain', 'Corrodes stone, kills fish/forests'],
      ],
    },
    diagram: {
      title: 'Natural vs Enhanced Greenhouse Trapping',
      ascii: '  [Sun Shortwave Light] ===> Earth Surface Warms ===> [IR Heat]\n                                                          |\n           More CO2 / CH4 Blanket  ====> Traps Extra Heat Back Down!',
      description: 'Sunlight enters freely, while thickening greenhouse gases reflect more outgoing infrared heat back toward Earth.',
    },
    workedExamples: [
      {
        problem: 'Explain step-by-step how excess nitrate fertilizer washed from a farm into a pond causes fish to suffocate.',
        steps: [
          'Nitrates fuel explosive surface **algae bloom** (eutrophication).',
          'Thick algae block sunlight → underwater plants die.',
          'Aerobic **decomposer bacteria** multiply rotting dead plants/algae, consuming dissolved **oxygen**.',
          'Oxygen plummets → fish suffocate and die.',
        ],
        answer: 'Algal bloom blocks light → plants die → bacteria use up dissolved oxygen decaying them → fish suffocate.',
      },
    ],
    keyPoints: [
      'CFCs deplete ozone (UV shield); CO₂ and CH₄ amplify infrared heat trapping.',
      'Fertilizer runoff causes eutrophication and oxygen loss killing aquatic life.',
      'Cutting emissions, ending gas flaring, planting trees, and recycling protect Nigeria’s future.',
    ],
    topicSummary: 'Separating ozone thinning, acid rain, eutrophication, and climate warming clarifies the exact solutions safeguarding Earth.',
    practiceQuestions: [
      {question: 'Distinguish between the causes and effects of ozone depletion vs global warming.', answer: 'Ozone depletion (CFCs) lets extra UV rays reach Earth causing cancer/cataracts; global warming (CO₂/CH₄) traps infrared heat causing climate shifts and sea-level rise.'},
      {question: 'Name the two gases mainly responsible for acid rain.', answer: 'Sulphur dioxide (SO₂) and nitrogen oxides (NOₓ).'},
      {question: 'Define eutrophication and state its final impact on fish.', answer: 'Nutrient enrichment of water causing algal blooms and bacterial decay that strip dissolved oxygen, suffocating fish.'},
      {question: 'State two ways Nigeria can reduce urban air pollution and carbon emissions.', answer: 'Expand solar/hydro power to replace diesel generators, cut gas flaring, improve public transit, and stop open plastic burning.'},
      {question: 'Which international treaty successfully phased out ozone-destroying CFCs?', answer: 'The Montreal Protocol (1987).'},
      {question: 'Why does the natural greenhouse effect actually HELP life on Earth?', answer: 'Without baseline greenhouse gases keeping Earth warm (~15 °C avg), the planet would freeze below −18 °C.'},
    ],
  },
  {
    id: 'ss1-basic-science-t3-s3',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'basic-science',
    order: 3,
    title: 'Microorganisms, Immunity & Vaccines',
    summary: 'Distinguishing helpful vs harmful microbes (bacteria, viruses, fungi, protozoa), white blood cell immunity, antibodies, vaccines, and antibiotic resistance.',
    readMinutes: 14,
    notes: ['**Antibiotics kill BACTERIA — they DO NOT kill VIRUSES** (like cold, flu, measles, or HIV)!'],
    introduction:
      'Microscopic organisms live everywhere—inside soil, yoghurt, gut walls, and floating air! While most microbes are **helpful allies**, a small subset (**pathogens**) cause illness unless blocked by our remarkable **immune system and vaccines**.',
    definitions: [
      {term: 'Microorganism', meaning: 'Organism too small to see cleanly without a microscope (bacteria, viruses, fungi, protozoa).'},
      {term: 'Pathogen', meaning: 'Disease-causing microbe harming a host organism.'},
      {term: 'Antigen', meaning: 'Foreign marker protein on a pathogen triggering an immune response.'},
      {term: 'Antibody', meaning: 'Y-shaped protein secreted by **lymphocytes** binding specifically to matching antigens.'},
      {term: 'Vaccination', meaning: 'Introducing dead/weakened pathogens (or mRNA/antigens) to train **memory cells** safely.'},
      {term: 'Antibiotic Resistance', meaning: 'Evolution of tough bacteria surviving standard antibiotics due to misuse or unfinished doses.'},
    ],
    formulas: [
      {label: 'Active vs Passive Immunity', expression: 'Active: Own antibodies made (infection/vaccine, LONG)  |  Passive: Borrowed antibodies (breastmilk/antiserum, SHORT)', notes: 'Memory cells drive rapid huge secondary responses!'},
    ],
    sections: [
      {
        heading: 'Helpful Microbes vs Harmful Pathogens',
        paragraphs: ['Beneficial microbes drive **decay/nutrient cycling, cheese/yoghurt/ogi fermentation, nitrogen fixation, and antibiotic penicillin production**. Harmful ones cause **malaria (protozoan), cholera/TB (bacteria), measles/HIV (viruses), ringworm (fungus)**!'],
      },
      {
        heading: 'Two Main White Blood Cell Defences',
        paragraphs: ['**Phagocytes** engulf and digest invading microbes (**phagocytosis**). **Lymphocytes** produce specific **antibodies** and build lasting **memory cells** so re-infection is crushed before symptoms start.'],
      },
    ],
    typesList: [
      {name: 'Bacteria', description: 'Living single-celled prokaryotes (some helpful, some pathogenic).', example: 'Lactobacillus, Vibrio cholerae.'},
      {name: 'Viruses', description: 'Non-living outside host; replicate strictly inside living cells.', example: 'HIV, Measles, Polio, Flu.'},
      {name: 'Fungi', description: 'Decomposers, yeast fermenters, skin parasites.', example: 'Yeast, ringworm.'},
      {name: 'Protozoa', description: 'Single-celled animal-like eukaryotes.', example: 'Plasmodium (malaria).'},
    ],
    characteristics: [
      'Antibodies match antigens specifically like lock and key.',
      'Viruses lack cell walls and ribosomes, so antibiotics cannot destroy them.',
      'Herd immunity protects fragile babies and immunocompromised neighbours.',
    ],
    advantages: [
      'Vaccines wiped out smallpox globally and slashed polio/measles deaths dramatically.',
    ],
    disadvantages: [
      'Misusing antibiotics for viral colds fuels deadly drug-resistant superbugs.',
    ],
    table: {
      title: 'Four Major Pathogen Groups',
      headers: ['Group', 'Cell Structure', 'Disease Example', 'Antibiotics Work?'],
      rows: [
        ['Bacteria', 'Prokaryote (cell wall)', 'Cholera, TB, Typhoid', 'Yes (if prescribed)'],
        ['Viruses', 'Protein coat + DNA/RNA', 'Measles, HIV, Flu', 'NO! (Use vaccines/antivirals)'],
        ['Protozoa', 'Eukaryote single cell', 'Malaria (Plasmodium)', 'No (use antimalarials)'],
        ['Fungi', 'Eukaryote (chitin wall)', 'Ringworm, athlete’s foot', 'No (use antifungals)'],
      ],
    },
    diagram: {
      title: 'Primary vs Secondary Immune Response',
      ascii: 'Antibody Level\n   |                 /\\   <- 2nd exposure (FAST, HUGE!)\n   |    /\\          /  \\\n   |___/  \\________/    \\___\n     1st (Vaccine)  2nd (Real germ crushed!)',
      description: 'Memory cells built by vaccination trigger rapid massive antibody surges on real exposure.',
    },
    workedExamples: [
      {
        problem: 'A student feels a mild cold caused by a virus and asks the pharmacist for strong penicillin antibiotics. Why should they NOT take antibiotics?',
        steps: [
          'Antibiotics target **bacterial cell walls/metabolism**—viruses lack both and hide inside host cells.',
          'Taking unneeded antibiotics **wastes money** and encourages **antibiotic-resistant bacteria** to evolve.',
        ],
        answer: 'Antibiotics cannot kill viruses; unnecessary use drives dangerous antibiotic resistance.',
      },
    ],
    keyPoints: [
      'Antibiotics treat bacterial infections only—never viruses like colds or flu.',
      'Vaccines train memory cells safely without causing full severe illness.',
      'Active immunity lasts long; passive immunity (e.g., breastmilk) gives quick temporary help.',
    ],
    topicSummary: 'Understanding microbe classes, antibodies, vaccines, and antibiotic stewardship saves millions of lives.',
    practiceQuestions: [
      {question: 'Why do antibiotics fail to cure measles or the common cold?', answer: 'Both are caused by viruses, which lack bacterial cell walls and replicate inside host cells where antibiotics cannot target them.'},
      {question: 'Distinguish between active and passive immunity with one example each.', answer: 'Active: body produces its own antibodies & memory cells (e.g., vaccination). Passive: ready-made antibodies received externally (e.g., mother’s breastmilk).'},
      {question: 'Name two beneficial uses of microorganisms in food or agriculture.', answer: 'Yeast fermenting bread dough and Rhizobium bacteria fixing soil nitrogen inside legume roots.'},
      {question: 'Explain how phagocytes and lymphocytes protect the blood differently.', answer: 'Phagocytes engulf and digest pathogens; lymphocytes secrete specific antibodies and form long-term memory cells.'},
      {question: 'Why must patients finish the entire prescribed course of antibiotics?', answer: 'Stopping early leaves partially resistant bacteria alive to multiply and spread drug-resistant infections.'},
      {question: 'Classify malaria and cholera by pathogen type.', answer: 'Malaria: protozoan (Plasmodium). Cholera: bacterium (Vibrio cholerae).'},
    ],
  },
  {
    id: 'ss1-basic-science-t3-s4',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'basic-science',
    order: 4,
    title: 'Materials Science: Alloys & Ceramics',
    summary: 'Connecting atomic structure of pure metals, engineered alloys, ceramics, glass, and composites to strength, corrosion resistance, and real uses.',
    readMinutes: 13,
    notes: ['Pure metals are soft because equal-sized atom layers slide easily—**alloys add differently-sized atoms locking layers firmly!**'],
    introduction:
      'Pure iron rusts into crumbling orange flakes and pure gold bends too softly for coins—yet mixing small controlled ingredients creates **stainless steel, brass, bronze, toughened glass, and ceramic insulators** that build skyscrapers and smartphones!',
    definitions: [
      {term: 'Alloy', meaning: 'Uniform mixture of a base metal with one or more other metals/non-metals to **improve strength, hardness, or rust resistance**.'},
      {term: 'Ceramic', meaning: 'Hard, brittle, heat-resistant non-metallic solid shaped from clay/oxides and fired at high heat.'},
      {term: 'Corrosion (Rusting)', meaning: 'Oxidation of iron requiring **BOTH oxygen AND water** forming hydrated iron(III) oxide.'},
      {term: 'Galvanizing', meaning: 'Coating iron/steel with **zinc** so zinc corrodes sacrificially first, shielding the iron.'},
      {term: 'Composite Material', meaning: 'Combining two distinct materials for superior combined traits (e.g., **reinforced concrete = steel bars + cement**).'},
    ],
    formulas: [
      {label: 'Conditions for Rusting Iron', expression: 'Iron  +  Oxygen (O₂)  +  Water (H₂O)  →  Hydrated Iron(III) Oxide (Rust)', notes: 'Remove water OR oxygen (paint, oil, zinc, dry air) and rust stops completely!'},
    ],
    sections: [
      {
        heading: 'Iconic Alloys & Why They Beat Pure Metals',
        paragraphs: ['**Steel** (Fe + C): bridges & beams. **Stainless steel** (Fe + Cr + Ni): surgical tools & cutlery (zero rust!). **Brass** (Cu + Zn): screws & trumpets. **Bronze** (Cu + Sn): Benin sculptures & bearings. **Duralumin** (Al + Cu + Mg): aircraft bodies.'],
      },
      {
        heading: 'Ceramics & Reinforced Composites',
        paragraphs: ['Ceramics resist massive heat and **insulate high-voltage pylons** without melting, though they shatter if dropped (**brittle**). **Steel-reinforced concrete** pairs concrete’s compressive strength with steel’s tensile pull!'],
      },
    ],
    typesList: [
      {name: 'Ferrous Alloys', description: 'Contain iron as base.', example: 'Carbon steel, stainless steel.'},
      {name: 'Non-Ferrous Alloys', description: 'No iron base; lighter or corrosion-proof.', example: 'Brass, bronze, duralumin, solder (Pb/Sn).'},
      {name: 'Ceramics & Glass', description: 'High-melting electrical/thermal insulators.', example: 'Porcelain tiles, spark-plug sleeves, Pyrex glass.'},
      {name: 'Composites', description: 'Matrix + reinforcement outperforming each alone.', example: 'Fibreglass, reinforced concrete.'},
    ],
    characteristics: [
      'Differently-sized atoms in alloys disrupt smooth crystal slip planes → harder!',
      'Zinc protects steel even when scratched via **sacrificial protection**.',
      'Ceramics tolerate extreme furnace heat far better than plastics.',
    ],
    advantages: [
      'Tailored alloys prevent catastrophic bridge rust and airplane weight penalties.',
      'Ceramics insulate high-voltage lines safely outdoors.',
    ],
    disadvantages: [
      'Ceramics and glass fracture suddenly with zero plastic warning bend.',
    ],
    table: {
      title: 'Common Alloys, Composition & Uses',
      headers: ['Alloy', 'Main Components', 'Key Improved Property', 'Everyday Use'],
      rows: [
        ['Brass', 'Copper + Zinc', 'Shiny, corrosion-resistant', 'Taps, locks, trumpets'],
        ['Bronze', 'Copper + Tin', 'Hard, wears slowly', 'Statues, medals, bells'],
        ['Stainless Steel', 'Iron + Chromium + Nickel', 'Rust-proof & hygienic', 'Cutlery, surgical scalpels'],
        ['Duralumin', 'Aluminium + Copper + Mg', 'Strong yet ultra-light', 'Aircraft wings & fuselage'],
      ],
    },
    diagram: {
      title: 'Why Alloys Are Harder Than Pure Metals',
      ascii: 'Pure Metal (layers slide):      Alloy (locked layers!):\n  O O O O O  --->                 O  O  O  #  O\n  O O O O O                       O  #  O  O  O',
      description: 'Foreign solute atoms (#) jam regular crystal rows, stopping layers sliding easily under force.',
    },
    workedExamples: [
      {
        problem: 'Why do engineers coat steel roofing sheets with zinc (**galvanizing**) rather than simply using cheap plastic paint?',
        steps: [
          'Ordinary paint shields iron ONLY until scratched—once scratched, iron rusts rapidly underneath.',
          '**Zinc is more reactive than iron**; even when scratched, zinc oxidizes **sacrificially first**, continuing to protect the exposed steel.',
        ],
        answer: 'Zinc provides sacrificial protection, continuing to prevent iron rusting even after scratches.',
      },
    ],
    keyPoints: [
      'Alloys strengthen pure metals by distorting regular atom layers with differently-sized atoms.',
      'Rusting requires BOTH oxygen and water; galvanizing adds sacrificial zinc protection.',
      'Ceramics are hard, heat-resistant insulators; composites combine strengths of two materials.',
    ],
    topicSummary: 'Engineered alloys, ceramics, glass, and reinforced composites outperform pure materials across construction, transport, and electronics.',
    practiceQuestions: [
      {question: 'Explain at the atomic level why brass is harder than pure copper.', answer: 'Zinc atoms differ in size from copper atoms, disrupting regular layers and stopping atom planes from sliding past each other easily.'},
      {question: 'State the two chemical requirements for iron to rust.', answer: 'Both oxygen (air) and water (moisture).'},
      {question: 'Give the composition and one use each for stainless steel and bronze.', answer: 'Stainless steel: Fe + Cr + Ni (cutlery/surgical tools). Bronze: Cu + Sn (statues/bearings).'},
      {question: 'Why are porcelain ceramics used as insulators on high-voltage electricity pylons?', answer: 'They do not conduct electricity, withstand extreme weather/heat, and resist corrosion.'},
      {question: 'Why is steel-reinforced concrete stronger than plain concrete in bridges?', answer: 'Concrete resists compression well while steel bars resist stretching/tension, combining both strengths.'},
      {question: 'How does galvanizing protect iron even if the zinc layer gets scratched?', answer: 'Zinc is more reactive than iron, so it corrodes sacrificially first, protecting the underlying iron.'},
    ],
  },
  {
    id: 'ss1-basic-science-t3-s5',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'basic-science',
    order: 5,
    title: 'Space Science & Satellites',
    summary: 'Exploring solar-system planets, gravity and orbital motion, geostationary vs polar satellites, and Nigeria’s NigComSat-1R & NigeriaSat-2 programmes.',
    readMinutes: 13,
    notes: ['Satellites stay in orbit **NOT because gravity is zero**, but because they fall continuously sideways around Earth’s curve!'],
    introduction:
      'Every time you stream live football, check rainy-season weather maps, or navigate Lagos traffic by GPS, you rely directly on **artificial satellites** orbiting silently hundreds to thousands of kilometres overhead—including Nigeria’s own **NigComSat-1R**!',
    definitions: [
      {term: 'Solar System', meaning: 'The Sun gravitationally binding 8 planets, moons, asteroids, and comets.'},
      {term: 'Orbit', meaning: 'Curved path traced by a satellite or planet moving under continuous central **gravity**.'},
      {term: 'Geostationary Satellite', meaning: 'Satellite orbiting **35,786 km** above the equator every **24 hours**, appearing **stationary** over one spot.'},
      {term: 'Polar / Low-Earth Orbit (LEO)', meaning: 'Lower fast orbit (~400–800 km) passing over Earth’s poles—ideal for **sharp imaging & mapping**.'},
      {term: 'Light-Year', meaning: 'Distance light travels in one full year (~**9.46 × 10¹² km**) — a unit of **DISTANCE**, not time!'},
      {term: 'NASRDA', meaning: 'Nigeria’s **National Space Research and Development Agency** managing Nigerian satellite missions.'},
    ],
    formulas: [
      {label: 'Orbital Speed (Circular)', expression: 'v = 2πr / T', notes: 'Inner planets (Mercury) orbit fastest; outer planets (Neptune) take far longer.'},
    ],
    sections: [
      {
        heading: 'Planets in Order From the Sun',
        paragraphs: ['Inner rocky planets: **Mercury, Venus, Earth, Mars**. Outer gas/ice giants: **Jupiter, Saturn, Uranus, Neptune**. (Memory: *My Very Educated Mother Just Served Us Noodles*.)'],
      },
      {
        heading: 'Nigeria’s Proud Space Applications',
        paragraphs: ['**NigComSat-1R** (geostationary) supports broadband, banking ATMs, e-learning, and TV broadcasting. **NigeriaSat-2 / X** (earth-observation) monitor **floods, erosion, agriculture, deforestation, and urban planning**!'],
      },
    ],
    typesList: [
      {name: 'Communication Satellites', description: 'Geostationary TV, internet, phone relays.', example: 'NigComSat-1R.'},
      {name: 'Earth-Observation Satellites', description: 'LEO/Polar crop, flood, oil-spill mapping.', example: 'NigeriaSat-2.'},
      {name: 'Navigation (GNSS / GPS)', description: 'Timing signals locating phones, planes, ships accurately.', example: 'GPS / Galileo.'},
      {name: 'Weather Satellites', description: 'Tracking clouds, storms, cyclones, and drought.', example: 'Meteosat feeding NiMet.'},
    ],
    characteristics: [
      'Gravity provides the inward **centripetal force** keeping planets and satellites orbiting.',
      'A **light-year** measures astronomical **distance**, NOT time.',
      'Space vacuum forces rockets to carry BOTH fuel and their own **oxidizer**.',
    ],
    advantages: [
      'Connects rural schools, warns farmers of floods, and guides rescue aircraft nationwide.',
    ],
    disadvantages: [
      'Dead orbital **space debris** risks high-speed collisions with working satellites.',
    ],
    table: {
      title: 'Geostationary vs Polar / LEO Satellites',
      headers: ['Feature', 'Geostationary Orbit (GEO)', 'Low-Earth / Polar Orbit (LEO)'],
      rows: [
        ['Altitude', '~35,786 km above equator', '~400–800 km'],
        ['Orbital Period', '24 hours (stays over 1 spot)', '~90–100 minutes'],
        ['Main Strength', 'Continuous TV & phone relay', 'Ultra-sharp photos of entire globe'],
        ['Nigeria Example', 'NigComSat-1R', 'NigeriaSat-2'],
      ],
    },
    diagram: {
      title: 'How Gravity Holds a Satellite in Orbit',
      ascii: '   [Satellite] ---> Tangential Speed (v)\n         |\n         v  Gravity pulls inward\n      ( EARTH )  -> Curve matches falling path = ORBIT!',
      description: 'Sideways velocity balanced by gravity keeps the satellite circling endlessly above Earth’s atmosphere.',
    },
    workedExamples: [
      {
        problem: 'A light signal travels from a geostationary satellite (36,000 km above Earth) straight down at 3 × 10⁸ m/s. Find the travel time.',
        steps: [
          'Convert distance to metres: 36,000 km = 3.6 × 10⁷ m.',
          'Time t = d / c = (3.6 × 10⁷) / (3 × 10⁸) = **0.12 s** (one way; ~0.24 s round trip!).',
        ],
        answer: 'One-way signal time = 0.12 s (causing the slight delay on live satellite TV!).',
      },
    ],
    keyPoints: [
      'Gravity provides centripetal force keeping planets and satellites orbiting.',
      'Geostationary satellites (24 h, 35,786 km) handle TV/telecom; Polar LEO handle imaging.',
      'Light-year measures vast distance, NOT time.',
    ],
    topicSummary: 'Orbital physics powers modern telecom, weather prediction, flood mapping, GPS navigation, and Nigeria’s NASRDA satellites.',
    practiceQuestions: [
      {question: 'Name the 8 planets of the solar system in order from the Sun.', answer: 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.'},
      {question: 'Why do geostationary satellites appear motionless above one point on Earth’s equator?', answer: 'They orbit west-to-east at ~35,786 km with an exact 24-hour period matching Earth’s rotation.'},
      {question: 'Is a light-year a unit of time or distance? Explain.', answer: 'Distance — the total distance light travels through vacuum in one full year (~9.46 × 10¹² km).'},
      {question: 'Give two practical benefits of Earth-observation satellites like NigeriaSat-2.', answer: 'Monitoring seasonal floods/oil spills, tracking crop health, urban planning, and disaster relief mapping.'},
      {question: 'What force acts as the centripetal force keeping moons and satellites in orbit?', answer: 'Gravitational attraction.'},
      {question: 'Which Nigerian agency manages national space research and satellites?', answer: 'NASRDA (National Space Research and Development Agency).'},
    ],
  },
  {
    id: 'ss1-basic-science-t3-s6',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'basic-science',
    order: 6,
    title: 'Lab Practical Design & Graphing',
    summary: 'Designing fair controlled experiments, neat data tables with units, line-of-best-fit graphs, slope calculations, and honest outlier checks.',
    readMinutes: 14,
    notes: ['**Slope = Δy / Δx** — always pick two widely spaced points **RIGHT ON the best-fit line**, NOT random raw dots!'],
    introduction:
      'In WAEC practicals and real engineering labs, marks are won cleanly by **well-designed tables, sharp pencil graphs, honest lines of best fit, and unit-checked gradients**! Mastering these skills boosts Physics, Chemistry, AND Biology simultaneously.',
    definitions: [
      {term: 'Independent Variable (IV)', meaning: 'Factor the scientist deliberately changes — plotted on the **x-axis (horizontal)**.'},
      {term: 'Dependent Variable (DV)', meaning: 'Factor measured in response — plotted on the **y-axis (vertical)**.'},
      {term: 'Control Variables', meaning: 'All other factors held strictly constant for a **fair test**.'},
      {term: 'Line of Best Fit', meaning: 'Straight line or smooth curve threading cleanly through the trend leaving roughly **equal dots above and below**.'},
      {term: 'Anomaly (Outlier)', meaning: 'Wild stray point far off the trend—circle it, check/repeat, and exclude from slope!'},
      {term: 'Gradient (Slope, m)', meaning: 'Steepness of a straight line measuring rate of change (**Δy / Δx**) with its **derived unit**.'},
    ],
    formulas: [
      {label: 'Gradient (Slope) Formula', expression: 'm = (y₂ − y₁) / (x₂ − x₁)', notes: 'Draw a large dashed triangle spanning >50% of the plotted line!' },
    ],
    sections: [
      {
        heading: 'Checklist for a Full-Mark WAEC Graph',
        paragraphs: ['1) Clear **title** (*Graph of Extension vs Load*). 2) Labelled axes with **quantities AND units** (e.g., *Load / N*). 3) Easy linear scale filling **≥75% of the grid**. 4) Sharp tiny `×` or circled-dot points. 5) Smooth ruled **line of best fit**.'],
      },
      {
        heading: 'Writing Honest Scientific Conclusions',
        paragraphs: ['State whether the graph is a **straight line through the origin** (*direct proportionality: y ∝ x*) and interpret what the **slope physically equals** (e.g., slope of `V vs I` graph = **Resistance R in Ω**!).'],
      },
    ],
    typesList: [
      {name: 'Line Graph', description: 'Continuous variables showing mathematical trend.', example: 'Voltage vs Current.'},
      {name: 'Bar Chart', description: 'Discrete categories compared side by side.', example: 'Rainfall per Nigerian city.'},
      {name: 'Data Table Rule', description: 'Headers carry units once; body rows hold consistent decimal places.', example: 'Time / s: 2.0, 4.0, 6.0.'},
    ],
    characteristics: [
      'Consistent significant figures/decimals down every table column.',
      'Never force a bad curve through an obvious outlier dot.',
      'Units of slope equal `(y-axis unit) ÷ (x-axis unit)`.',
    ],
    advantages: [
      'Graphs expose trends, proportional laws, and bad readings instantaneously.',
    ],
    disadvantages: [
      'Cramped tiny scales (e.g., 1, 3, 7 per box) make reading intercepts error-prone.',
    ],
    table: {
      title: 'Common Practical Graphs & Meaning of Slope',
      headers: ['y-axis', 'x-axis', 'Physical Meaning of Slope'],
      rows: [
        ['Distance (m)', 'Time (s)', 'Speed (m/s)'],
        ['Velocity (m/s)', 'Time (s)', 'Acceleration (m/s²)'],
        ['Voltage V (V)', 'Current I (A)', 'Resistance R (Ω)'],
        ['Force F (N)', 'Extension e (m)', 'Spring constant k (N/m)'],
      ],
    },
    diagram: {
      title: 'Straight-Line Best Fit & Large Slope Triangle',
      ascii: '  y ^                 /  (x2, y2)\n    |               / |\n    |         x   /   |  Δy\n    |           /_____|\n    | (x1,y1) /   Δx\n    +-------------------------> x',
      description: 'Drawing a big slope triangle across two points ON the best-fit line cuts reading error sharply.',
    },
    workedExamples: [
      {
        problem: 'From a best-fit graph of Force (y) vs Extension (x), two points on the line are (0.02 m, 4.0 N) and (0.10 m, 20.0 N). Find the spring constant k with units.',
        steps: [
          'Δy = 20.0 − 4.0 = **16.0 N**.',
          'Δx = 0.10 − 0.02 = **0.08 m**.',
          'k = Δy / Δx = 16.0 / 0.08 = **200 N/m**.',
        ],
        answer: 'Spring constant k = 200 N/m.',
      },
    ],
    keyPoints: [
      'Independent variable on x-axis; dependent variable on y-axis.',
      'Fill ≥75% of graph paper using clean linear scales (1, 2, 5 multiples).',
      'Compute slope from two widely spaced points ON the best-fit line, including units!',
    ],
    topicSummary: 'Disciplined experimental controls, neat tables, linear scales, best-fit lines, and unit-checked slopes unlock reliable scientific evidence.',
    practiceQuestions: [
      {question: 'Which axis holds the independent variable and which holds the dependent variable?', answer: 'Independent variable (changed deliberately) on the horizontal x-axis; dependent variable (measured) on the vertical y-axis.'},
      {question: 'State the physical meaning and unit of the slope of a Velocity (m/s) vs Time (s) graph.', answer: 'Acceleration, measured in m/s².'},
      {question: 'Why must slope coordinates be read from the line of best fit rather than raw plotted dots?', answer: 'The best-fit line averages out individual random errors across all trials, giving a far more accurate slope.'},
      {question: 'Calculate the gradient through (2 s, 6 m) and (10 s, 30 m) on a distance-time line.', answer: '(30 − 6) / (10 − 2) = 24 / 8 = 3 m/s.'},
      {question: 'What defines a fair test when investigating how temperature affects enzyme rate?', answer: 'Vary only temperature while keeping enzyme volume, substrate concentration, and pH constant.'},
      {question: 'What is an anomalous result (outlier) and how should you handle it?', answer: 'A point wildly off the pattern; circle/flag it, check/repeat the measurement, and omit it from the best-fit line.'},
    ],
  },
  {
    id: 'ss1-basic-science-t3-s7',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'basic-science',
    order: 7,
    title: 'Ethics & Careers in STEM',
    summary: 'Exploring research integrity (honesty, zero data fabrication, safety, consent) and thriving Nigerian STEM career pathways across science and tech.',
    readMinutes: 12,
    notes: ['**Data fabrication** (inventing fake readings to please a teacher!) destroys scientific credibility permanently!'],
    introduction:
      'Science gives humanity breathtaking power—vaccines, AI, clean energy, bridges—which makes **honesty and ethics** indispensable! At the same time, **STEM careers** unlock some of the most impactful, rewarding futures in Nigeria and globally.',
    definitions: [
      {term: 'STEM', meaning: '**Science, Technology, Engineering, and Mathematics** — integrated disciplines solving real-world problems.'},
      {term: 'Scientific Integrity', meaning: 'Recording raw observations **honestly**, crediting sources, and admitting errors transparently.'},
      {term: 'Plagiarism', meaning: 'Copying another scientist’s or student’s work without credit or permission.'},
      {term: 'Informed Consent', meaning: 'Ensuring human research volunteers understand risks freely before joining medical trials.'},
      {term: 'Peer Review', meaning: 'Independent experts checking a study’s methods and evidence **before** journal publication.'},
    ],
    formulas: [
      {label: 'Four Pillars of Scientific Ethics', expression: 'Honest Data  +  Safety & Welfare  +  Informed Consent  +  Credit Others', notes: 'An unexpected honest result teaches far more than a forged "perfect" table!'},
    ],
    sections: [
      {
        heading: 'Thriving STEM Careers for Nigerian Students',
        paragraphs: ['**Health**: Medicine, Pharmacy, Biomedical Science, Nursing. **Engineering**: Civil, Electrical/Solar, Mechanical, Petroleum, Robotics. **Digital**: Software Engineering, Data Science, Cybersecurity. **Environment/Agri**: Agronomy, Hydrology, Climate Science.'],
      },
      {
        heading: 'Dual-Use Responsibility in Science',
        paragraphs: ['The exact same chemistry powering fertilizers can build explosives; nuclear fission powers hospitals OR bombs. Ethical scientists champion **safe, peaceful human benefit**.'],
      },
    ],
    typesList: [
      {name: 'Lab & Research Ethics', description: 'Zero data tampering, honest error reporting, safe chemical disposal.', example: 'Logging actual failed trials.'},
      {name: 'Bioethics', description: 'Informed consent, animal welfare, equitable medicine access.', example: 'NAFDAC clinical trial oversight.'},
      {name: 'Engineering Ethics', description: 'Refusing cheap unsafe cement or fake bridge welds.', example: 'COREN safety standards.'},
    ],
    characteristics: [
      'True science welcomes criticism and independent replication.',
      'Diversity of women and men across STEM sparks stronger innovation.',
      'Ethics keeps public trust strong in vaccines, bridges, and software.',
    ],
    advantages: [
      'STEM solves food security, clean power, disease, and digital access.',
      'High global employability and entrepreneurial impact.',
    ],
    disadvantages: [
      'Ignoring ethics causes collapsed buildings, poisoned rivers, and medical harm.',
    ],
    table: {
      title: 'STEM Disciplines & Nigerian Career Pathways',
      headers: ['Branch', 'Core Focus', 'Career Examples'],
      rows: [
        ['Science', 'Discovery & explanation', 'Doctor, Chemist, Microbiologist, Physicist'],
        ['Technology', 'Digital tools & apps', 'Software Developer, AI/Data Scientist, Cyber Analyst'],
        ['Engineering', 'Design & build safely', 'Civil, Electrical/Solar, Mechanical Engineer'],
        ['Mathematics', 'Quantitative modelling', 'Actuary, Statistician, Financial Quant'],
      ],
    },
    diagram: {
      title: 'Integrity Cycle of Trustworthy Science',
      ascii: '[Honest Experiment] -> [Accurate Data] -> [Peer Review] -> [Public Trust]',
      description: 'Skipping honesty at ANY link collapses trust in the entire scientific result.',
    },
    workedExamples: [
      {
        problem: 'A civil engineer notices a contractor swapped weak low-grade cement into a school building project to save money. What ethical duty applies?',
        steps: [
          'Weak concrete threatens **student lives** via catastrophic collapse.',
          'Refuse to sign approval, document concrete test results honestly, and **report immediately to project authorities/COREN**.',
        ],
        answer: 'Halt approval, document honest test evidence, and report immediately to protect human lives.',
      },
    ],
    keyPoints: [
      'Never fabricate, alter, or plagiarize lab data—honesty builds real science.',
      'Peer review and informed consent protect quality and human safety.',
      'STEM unlocks high-impact careers solving Nigeria’s energy, health, and tech challenges.',
    ],
    topicSummary: 'Strong ethics and diverse STEM careers combine honest discovery with safe, impactful innovation for society.',
    practiceQuestions: [
      {question: 'Define scientific integrity and explain why fabricating readings is harmful.', answer: 'Recording observations truthfully and crediting sources; fake data misleads researchers, ruins trust, and can cause dangerous real-world failures.'},
      {question: 'What does STEM stand for?', answer: 'Science, Technology, Engineering, and Mathematics.'},
      {question: 'Explain the purpose of peer review before publishing scientific claims.', answer: 'Independent experts verify methods, statistics, and logic to catch errors or bias before results guide public policy.'},
      {question: 'State what "informed consent" means in clinical vaccine trials.', answer: 'Volunteers receive clear information on procedures and risks and freely agree before participating.'},
      {question: 'Give one Nigerian career example from each letter of STEM.', answer: 'S: Medical doctor/pharmacist; T: Software engineer; E: Solar/civil engineer; M: Statistician/actuary.'},
      {question: 'Why must chemical labs neutralize or safely contain waste instead of pouring it down drains?', answer: 'To protect rivers, groundwater boreholes, and aquatic life from toxic heavy metals and acids.'},
    ],
  },
  {
    id: 'ss1-basic-science-t3-s8',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'basic-science',
    order: 8,
    title: 'SS1 Integrated Science Review',
    summary: 'Cross-subject SS1 synthesis uniting measurement, bonding, cells, Newton’s laws, energy, waves, electricity, acids/bases, ecology, and exam problem solving.',
    readMinutes: 16,
    notes: ['Integrated Science questions reward spotting **which single formula or biological principle** ties two topics together!'],
    introduction:
      'Congratulations on reaching the **SS1 Integrated Science Review**! Here we weave **Physics, Chemistry, Biology, and Earth Science** into one sharp rapid-revision toolkit ready for end-of-year exams and smooth entry into SS2.',
    definitions: [
      {term: 'Cross-Cutting Concept', meaning: 'Universal scientific thread linking multiple branches (e.g., **Energy Conservation** spans Biology ATP, Chemistry exothermic heat, and Physics KE/PE!).'},
      {term: 'SI Consistency', meaning: 'Converting ALL inputs to base SI units (m, kg, s, A, V, Ω) **before** plugging into formulas.'},
      {term: 'Equation Balancing', meaning: 'Adding stoichiometric coefficients so every element has equal atom counts on reactants & products sides.'},
      {term: 'Dimensional Check', meaning: 'Confirming answer units match the physical quantity requested (e.g., speed → m/s, work → J).'},
    ],
    formulas: [
      {label: 'SS1 High-Yield Formula Vault', expression: 'F=ma | W=Fd | KE=½mv² | PE=mgh | Q=mcΔT | v=fλ | V=IR | P=VI | (CaVa)/na=(CbVb)/nb', notes: 'Master units and rearrangements for every single equation above!'},
    ],
    sections: [
      {
        heading: 'Three-Subject Big Connections',
        paragraphs: ['**Photosynthesis (Bio)** captures **EM light waves (Phy)** turning CO₂ + H₂O into glucose (**Chem bonding**). **Heart & blood (Bio)** uses **pressure (Phy)** and **acid–base / pH buffers (Chem)**!'],
      },
      {
        heading: 'Top SS1 Exam-Day Strategy',
        paragraphs: ['Read command words closely (**State** = brief; **Explain** = cause + mechanism; **Compare** = side-by-side table!). Show **formula → substitution → units → final boxed answer** on every numerical problem.'],
      },
    ],
    typesList: [
      {name: 'Physics Pillar', description: 'Measurement, Forces, Energy, Thermal, Waves, Circuits, Magnetism.', example: 'V=IR, F=ma, Q=mcΔT.'},
      {name: 'Chemistry Pillar', description: 'Atomic trends, Bonding, Acids/Salts, Titration, Carbon/Oil, Alloys.', example: 'Ionic vs covalent; cracking.'},
      {name: 'Biology Pillar', description: 'Cells, Transport, Enzymes, Homeostasis, Genetics, Ecology, Immunity.', example: 'Osmosis, Punnett squares.'},
    ],
    characteristics: [
      'Unified thinking bridges classroom subjects into real engineering & medicine.',
      'Checking units catches 80% of silly numerical errors immediately.',
    ],
    advantages: [
      'Consolidates full-year mastery and spots weak topics quickly before SS2.',
    ],
    disadvantages: [
      'Relying solely on rote cramming fails on novel cross-topic application questions.',
    ],
    table: {
      title: 'SS1 High-Yield Concept Check Sheet',
      headers: ['Topic Area', 'Must-Know Golden Rule', 'Classic Trap to Avoid'],
      rows: [
        ['Bonding', 'Ionic transfers; covalent shares', 'Calling solid NaCl a conductor'],
        ['Cells & Transport', 'Osmosis = water only (passive)', 'Forgetting ATP in active transport'],
        ['Thermal', 'Boiling plateau = latent heat', 'Raising temp during phase change'],
        ['Electricity', 'Ammeter series, Voltmeter parallel', 'Putting fuse on Neutral wire'],
        ['Ecology', '10% energy transfers; matter cycles', 'Confusing ozone CFCs with CO₂ warming'],
      ],
    },
    diagram: {
      title: 'Four-Step Problem-Solving Method',
      ascii: '[1. LIST Given + SI Units] -> [2. PICK Formula]\n                                    |\n[4. CHECK Units & Reason] <- [3. SUBSTITUTE & Solve]',
      description: 'Structured step-by-step workings earn maximum method marks even if arithmetic slips slightly.',
    },
    workedExamples: [
      {
        problem: 'Integrated Challenge: An electric kettle (2,000 W, 230 V) heats 1.0 kg of water from 20 °C to 100 °C (c = 4,200 J/kg·°C). Assuming 100% efficiency, find (a) energy needed, (b) time taken, and (c) current drawn.',
        steps: [
          'Q = mcΔT = 1.0 × 4,200 × (100 − 20) = **336,000 J**.',
          'Time t = Q / P = 336,000 / 2,000 = **168 s (2 min 48 s)**.',
          'Current I = P / V = 2,000 / 230 ≈ **8.7 A** (use a 10 A or 13 A fuse!).',
        ],
        answer: '(a) 336 kJ; (b) 168 s; (c) 8.7 A.',
      },
    ],
    keyPoints: [
      'Always convert units to SI before substituting into any equation.',
      'Separate core twins clearly: mass vs weight, accuracy vs precision, ozone vs climate, active vs passive immunity.',
      'Show formula, working steps, and SI units clearly on every calculation.',
    ],
    topicSummary: 'SS1 Integrated Science links physical laws, chemical bonding, living homeostasis, ecology, and lab analysis into one unified scientific toolkit.',
    practiceQuestions: [
      {question: 'A 3 kg trolley accelerates from 2 m/s to 10 m/s in 4 s. Find its acceleration and net force.', answer: 'a = (10−2)/4 = 2 m/s²; F = ma = 3 × 2 = 6 N.'},
      {question: 'Write the balanced equation for Mg reacting with dilute HCl and identify the gas evolved.', answer: 'Mg + 2HCl → MgCl₂ + H₂↑ (Hydrogen gas — pops with lighted splint).'},
      {question: 'Explain why both osmosis in plant roots and sweating in humans rely on physical laws.', answer: 'Roots absorb water down a water-potential gradient (osmosis); sweating cools skin as evaporating molecules carry away latent heat.'},
      {question: 'Calculate the wavelength of a 250 Hz sound wave travelling at 350 m/s.', answer: 'λ = v/f = 350/250 = 1.4 m.'},
      {question: 'State the genotype and phenotype ratios of a Tt × Tt cross.', answer: 'Genotype: 1 TT : 2 Tt : 1 tt. Phenotype: 3 Tall : 1 Short.'},
      {question: 'Why must a fuse rating sit slightly above an appliance’s normal operating current?', answer: 'So normal running current never blows it needlessly, while dangerous fault overcurrent melts it rapidly.'},
    ],
  },
];
