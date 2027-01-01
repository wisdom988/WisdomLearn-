import type {LessonTopic} from '../../types';

export const BIO_SS2_T3B_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-biology-t3-s2',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'biology',
    order: 21,
    title: 'Ecological Succession & Balance',
    summary:
      'Dynamic equilibrium in ecosystems, carrying capacity, biotic/abiotic population regulators (density-dependent vs density-independent), overcrowding effects, and food shortages.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Why do wild antelopes never multiply endlessly until they carpet the entire continent, and why does a forest recover naturally after a small storm knocks down one giant tree? Healthy ecosystems maintain dynamic balance—balancing birth rates against predators, disease, food limits, and space so communities stay resilient year after year.',
    definitions: [
      {term: 'Ecological Balance (Dynamic Equilibrium)', meaning: 'A stable self-regulating state where species populations and nutrient cycles fluctuate gently around a steady average without collapsing.'},
      {term: 'Carrying Capacity (K)', meaning: 'The maximum population size of a species that a particular habitat can sustain indefinitely with its available food, water, oxygen, and space.'},
      {term: 'Overcrowding', meaning: 'A condition where population numbers exceed carrying capacity, triggering severe competition, stress, starvation, and rapid disease spread.'},
      {term: 'Density-Dependent Factor', meaning: 'A population-limiting force whose impact intensifies sharply as crowding rises—e.g. disease, predation, food shortage, and parasitism.'},
      {term: 'Density-Independent Factor', meaning: 'An abiotic force that kills organisms equally regardless of population density—e.g. drought, flood, bushfire, earthquake, or volcanic eruption.'},
      {term: 'Intraspecific Competition', meaning: 'Competition for scarce food, mates, light, or territory between individuals of the SAME species.'},
      {term: 'Interspecific Competition', meaning: 'Competition for shared limited resources between individuals of DIFFERENT species.'},
      {term: 'Natality vs Mortality', meaning: 'Natality is the birth/reproduction rate adding individuals; mortality is the death rate removing individuals from a population.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Factors That Regulate Population Size & Maintain Balance',
        paragraphs: [
          'Population change depends on four processes: Growth = (Births + Immigration) − (Deaths + Emigration). Nature checks runaway growth with both biotic and abiotic brakes:',
        ],
        bullets: [
          'Predator-prey cycles: When antelope numbers rise, lion numbers follow; heavy predation trims antelopes back down, then starving lions decline—letting grass and antelopes recover!',
          'Overcrowding responses in nature: Seed/fruit dispersal by plants, swarming & migration of locusts when grass dries out, aggressive territorial defence in birds and lizards.',
          'Food-chain buffering: Rich food webs offer predators alternate prey—if one insect drops, lizards switch to beetles instead of starving or letting another pest explode.',
        ],
      },
      {
        heading: 'Human Disturbances That Break Ecological Balance',
        paragraphs: [
          'When people wipe out a single keystone predator or dump toxic waste, ripple effects travel across the whole ecosystem:',
        ],
        bullets: [
          'Killing all snakes on farmland → rat population explodes → massive grain loss!',
          'Overfishing big predatory fish → jellyfish/algae boom → choked coral & collapsed fisheries.',
          'Introducing invasive alien species with no natural predators (e.g. water hyacinth blocking Lagos/Ogun waterways) crowds out native species.',
        ],
      },
    ],
    typesList: [
      {name: 'Density-Dependent Regulators', description: 'Grow stronger when animals or plants pack tightly together.', example: 'Cholera/measles epidemics, starvation, lion predation.'},
      {name: 'Density-Independent Regulators', description: 'Hit sparse and crowded populations equally suddenly.', example: 'Severe flash floods, Harmattan bushfires, oil spills.'},
      {name: 'Territoriality', description: 'Individuals defend an exclusive zone holding enough food and nests to prevent overcrowding.', example: 'Male agama lizards bobbing heads on sunlit rocks.'},
      {name: 'Food Web Resilience', description: 'Multiple feeding links prevent total collapse when one species declines.', example: 'Rainforest web vs fragile monoculture maize field.'},
    ],
    characteristics: [
      'A balanced climax ecosystem keeps energy flowing smoothly from sun → producers → consumers → decomposers while recycling nutrients continuously.',
      'Monocultures have ultra-low diversity and break balance easily; polyculture/rainforests resist outbreaks far better.',
      'Population curves typically follow an S-shape (logistic curve) rising quickly before flattening cleanly at carrying capacity (K).',
    ],
    advantages: [
      'Balanced predator-prey links naturally prevent pest explosions without toxic pesticide sprays.',
      'Dynamic equilibrium maximizes long-term sustainable harvests of timber, fish, and grazing grass.',
    ],
    disadvantages: [
      'Exceeding carrying capacity (human or livestock overpopulation) causes famine, erosion, and rapid disease outbreaks.',
      'Once pushed past a tipping point (e.g. complete deforestation), ecosystems take decades or centuries to rebalance.',
    ],
    table: {
      title: 'Effects of Overcrowding & Natural Responses to Avoid It',
      headers: ['Consequence of Overcrowding', 'How It Harms Population', 'Natural Avoidance Mechanism'],
      rows: [
        ['Food Shortage', 'Malnutrition, stunted growth, starvation', 'Migration (e.g. wildebeest, locust swarms)'],
        ['Rapid Disease Spread', 'Crowding speeds airborne/waterborne contagion', 'Dispersal of offspring away from parents'],
        ['Intense Competition', 'Fighting over nests, light, mates, water', 'Territoriality & seed dispersal mechanisms'],
        ['Waste Accumulation', 'Toxic ammonia/sewage poisons habitat', 'Spatial spreading & microbial decomposition'],
      ],
    },
    diagram: {
      title: 'Logistic Population Growth Curve & Carrying Capacity (K)',
      ascii:
        '  Pop.\n' +
        '  Size |                   .------------------ Carrying Capacity (K)\n' +
        '       |                .-´   (births = deaths: balanced!)\n' +
        '       |              .´\n' +
        '       |            .´  (rapid log growth)\n' +
        '       |  ________.´\n' +
        '       +---------------------------------------> Time\n' +
        '         (lag)       (log phase)   (stationary)',
      description: 'Populations expand rapidly when resources are abundant, then slow down and stabilize at the habitat’s carrying capacity (K).',
    },
    workedExamples: [
      {
        problem: 'A village council wipes out every python and owl around its rice farms to keep them safe. Predict and explain what happens to rice harvests over the next two years.',
        steps: [
          'Pythons and owls are primary natural predators keeping field-rat populations in check.',
          'Removing both predators breaks the density-dependent balance, allowing rats to reproduce unchecked.',
          'Surging rat numbers eat far more planted seeds and ripening grain, causing severe harvest losses.',
        ],
        answer: 'Rat populations will explode unchecked without python and owl predators, causing a sharp collapse in rice harvests.',
      },
    ],
    keyPoints: [
      'Population change = (Births + Immigration) − (Deaths + Emigration).',
      'Carrying capacity (K) = maximum population a habitat can support sustainably.',
      'Density-dependent (disease, predation, food) vs Density-independent (flood, fire, drought).',
      'Complex food webs keep ecological balance far better than monocultures.',
      'Removing top predators triggers runaway pest booms (trophic cascade).',
    ],
    topicSummary:
      'Ecological balance represents a living equilibrium where natality, mortality, competition, predation, and abiotic climate forces hold populations near carrying capacity. Protecting food-web diversity prevents overcrowding collapses, pest outbreaks, and cascading damage from human interference.',
    practiceQuestions: [
      {question: 'Define carrying capacity and explain what happens when a population rises above it.', answer: 'Carrying capacity is the maximum population a habitat can sustain indefinitely. Exceeding it causes overcrowding, food shortage, disease spread, heightened competition, and rising mortality until numbers fall back.'},
      {question: 'Classify each as density-dependent or density-independent: (a) measles epidemic, (b) flash flood, (c) lion predation, (d) severe drought.', answer: '(a) Density-dependent, (b) Density-independent, (c) Density-dependent, (d) Density-independent.'},
      {question: 'State four ways natural organisms avoid harmful overcrowding.', answer: 'Seed/fruit dispersal in plants, animal migration/swarming, territorial defence, and wide dispersal of young away from parents.'},
      {question: 'A wildlife park starts with 120 antelopes. During one year, 45 are born, 10 migrate in, 22 die, and 8 leave. Calculate the final population.', answer: '120 + (45 + 10) − (22 + 8) = 120 + 55 − 30 = 145 antelopes.'},
      {question: 'Distinguish between intraspecific and interspecific competition with one example each.', answer: 'Intraspecific is between members of the SAME species (two male goats fighting for a mate); interspecific is between DIFFERENT species (lions and hyenas competing for a zebra carcass).'},
      {question: 'Why are rainforest ecosystems much more resistant to total collapse than large monoculture maize farms?', answer: 'Rainforests contain huge species diversity and complex interwoven food webs providing backup prey and natural pest enemies, whereas monocultures have very few links and collapse quickly if one pest strikes.'},
    ],
  },
  {
    id: 'ss2-biology-t3-s3',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'biology',
    order: 22,
    title: 'Nutrient Cycles (C, N, Water, O₂)',
    summary:
      'Step-by-step pathways and biological importance of the Carbon cycle, Nitrogen cycle (fixation, nitrification, denitrification), Water cycle, and Oxygen cycle.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Every carbon atom in your lunch rice once drifted through ancient air as CO₂—and before that, perhaps cycled through a grazing antelope or a rainforest leaf centuries ago! While solar energy enters Earth once and escapes as heat, chemical nutrients (carbon, nitrogen, water, oxygen) MUST recycle endlessly through air, soil, rocks, and living decomposers so life never runs out of raw building blocks.',
    definitions: [
      {term: 'Biogeochemical Cycle', meaning: 'The continuous closed loop through which vital chemical elements move back and forth between living organisms (bio) and non-living Earth/air/water (geo).'},
      {term: 'Decomposition (Putrefaction)', meaning: 'Breakdown of dead organic remains and animal wastes by saprophytic bacteria and fungi, returning mineral nutrients and CO₂ to soil and air.'},
      {term: 'Nitrification', meaning: 'Two-step aerobic oxidation of soil ammonia (NH₃/NH₄⁺) into nitrites (NO₂⁻ by Nitrosomonas) and finally plant-usable nitrates (NO₃⁻ by Nitrobacter).'},
      {term: 'Denitrification', meaning: 'Anaerobic bacterial conversion of soil nitrates back into useless inert atmospheric nitrogen gas (N₂) in waterlogged soils (e.g. Pseudomonas).'},
      {term: 'Ammonification', meaning: 'Conversion of dead protein and urea into ammonia/ammonium salts inside soil by putrefying bacteria and fungi.'},
      {term: 'Transpiration', meaning: 'Evaporation of water vapour from plant leaves through stomata into the atmosphere, driving the global water cycle upward.'},
      {term: 'Greenhouse Effect', meaning: 'Natural trapping of outgoing infrared heat by atmospheric gases like CO₂ and methane—essential for warmth, but causing global warming when excessive.'},
      {term: 'Nitrogen Fixation', meaning: 'Transforming unreactive atmospheric N₂ gas into soluble nitrogen compounds usable by plants via Rhizobium bacteria, Azotobacter, lightning, or industrial Haber process.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'The Carbon & Oxygen Cycles (Tightly Interlinked)',
        paragraphs: [
          'Photosynthesis and respiration drive two opposite wheels keeping atmospheric O₂ (~21%) and CO₂ (~0.04%) in balance:',
        ],
        bullets: [
          'Removes CO₂ / Adds O₂: Photosynthesis by green plants, algae, and phytoplankton locks carbon into glucose, starch, wood, and fats.',
          'Returns CO₂ / Uses O₂: Aerobic cellular respiration by ALL living organisms (plants, animals, microbes), decomposition of dead matter, and combustion (burning firewood, petrol, coal, natural gas).',
          'Long-term carbon locks: Fossil fuels (coal, crude oil, gas) and limestone/shells (CaCO₃). Rapid burning of fossil fuels + deforestation pushes CO₂ sharply upward, accelerating climate change!',
        ],
      },
      {
        heading: 'The Nitrogen Cycle (Essential for Proteins & DNA)',
        paragraphs: [
          'Although air is 78% nitrogen gas (N₂), animals and green plants CANNOT breathe or absorb N₂ directly because its triple bond is rock strong. Soil bacteria do the heavy lifting:',
        ],
        bullets: [
          'Step 1 — Fixation (N₂ → Ammonium/Nitrates): Symbiotic Rhizobium inside legume root nodules (cowpea, groundnut, soya bean), free-living Azotobacter, and lightning flashes.',
          'Step 2 — Assimilation: Plant roots absorb NO₃⁻ to build amino acids, proteins, chlorophyll, and DNA; animals eat plants.',
          'Step 3 — Ammonification: Putrefying bacteria & fungi rot dead bodies and urea into ammonia (NH₃ / NH₄⁺).',
          'Step 4 — Nitrification (aerobic!): Nitrosomonas converts NH₄⁺ → NO₂⁻ (nitrite); Nitrobacter converts NO₂⁻ → NO₃⁻ (nitrate).',
          'Step 5 — Denitrification (anaerobic!): In soggy oxygen-poor swamp soils, Pseudomonas breaks NO₃⁻ back into N₂ gas escaping into air.',
        ],
      },
      {
        heading: 'The Water (Hydrological) Cycle',
        paragraphs: [
          'Powered by the sun’s heat energy, pure water recycles endlessly between oceans, clouds, land, and living cells:',
        ],
        bullets: [
          'Evaporation (rivers/oceans) + Transpiration (plants) → water vapour rises & cools → Condensation (clouds) → Precipitation (rain/hail/dew) → Infiltration (groundwater) & Surface Runoff back to rivers and sea.',
        ],
      },
    ],
    typesList: [
      {name: 'Rhizobium (Symbiotic)', description: 'Lives inside cowpea/groundnut root nodules; fixes N₂ for host plant in exchange for sugar.', example: 'Cowpea, groundnut, soya bean nodules.'},
      {name: 'Nitrosomonas', description: 'Aerobic soil bacterium converting ammonium (NH₄⁺) into nitrite (NO₂⁻).', example: 'Well-aerated garden loam.'},
      {name: 'Nitrobacter', description: 'Aerobic soil bacterium oxidizing nitrite (NO₂⁻) into plant-usable nitrate (NO₃⁻).', example: 'Aerated fertile farm topsoil.'},
      {name: 'Pseudomonas (Denitrifying)', description: 'Anaerobic bacterium wasting nitrates back into inert N₂ gas.', example: 'Waterlogged clay or stagnant swamp mud.'},
    ],
    characteristics: [
      'Carbon, nitrogen, oxygen, and water recycle in closed loops; energy flows strictly one-way (Sun → heat) and does NOT recycle.',
      'Ploughing and draining soggy fields boosts oxygen so nitrifying bacteria thrive while denitrifiers stop wasting nitrogen.',
      'Lightning flashes naturally fix N₂ + O₂ into nitric oxide, washing into soil as weak nitric acid fertilizer.',
    ],
    advantages: [
      'Continuous recycling ensures finite Earth supplies of carbon, nitrogen, water, and oxygen sustain billions of organisms indefinitely.',
      'Forests and oceans serve as giant carbon sinks absorbing excess CO₂ and stabilizing global climate.',
    ],
    disadvantages: [
      'Over-burning crude oil, coal, and forests overwhelms the carbon cycle, driving global warming, sea-level rise, and extreme weather.',
      'Excessive synthetic nitrate fertilizers wash into lakes causing toxic algal blooms and fish suffocation (eutrophication).',
    ],
    table: {
      title: 'Key Bacteria & Chemical Conversions in the Nitrogen Cycle',
      headers: ['Process Name', 'Organism / Agent', 'Chemical Conversion', 'Soil Oxygen Condition'],
      rows: [
        ['Nitrogen Fixation', 'Rhizobium / Azotobacter / Lightning', 'N₂ gas → NH₄⁺ / NO₃⁻', 'Inside nodule / Aerobic / Storm'],
        ['Ammonification', 'Putrefying bacteria & fungi', 'Dead protein / urea → NH₃ / NH₄⁺', 'Aerobic or anaerobic'],
        ['Nitrification (Step 1)', 'Nitrosomonas', 'NH₄⁺ → NO₂⁻ (nitrite)', 'STRICTLY Aerobic'],
        ['Nitrification (Step 2)', 'Nitrobacter', 'NO₂⁻ → NO₃⁻ (nitrate)', 'STRICTLY Aerobic'],
        ['Denitrification', 'Pseudomonas', 'NO₃⁻ → N₂ gas (lost to air!)', 'Anaerobic (waterlogged)'],
      ],
    },
    diagram: {
      title: 'Core Loop of the Nitrogen Cycle',
      ascii:
        '                 [ ATMOSPHERIC N2 (78%) ]\n' +
        '                /                        \\\n' +
        '       (Rhizobium /                       (Denitrification:\n' +
        '        Lightning)                         Pseudomonas)\n' +
        '              v                                 ^\n' +
        '     [ NITRATES (NO3-) ] <--(Nitrobacter)-- [ NO2- ]\n' +
        '          |        ^                            ^\n' +
        '     (Plant use)   |                     (Nitrosomonas)\n' +
        '          v        |                            |\n' +
        '  [ Plants/Animals ] --(Death/Decay)--> [ AMMONIA (NH4+) ]',
      description: 'Specialized soil bacteria drive fixation, ammonification, nitrification, and denitrification to recycle nitrogen continuously between air and living proteins.',
    },
    workedExamples: [
      {
        problem: 'Explain TWO biological reasons why heavy continuous waterlogging of farmland causes maize leaves to turn yellow (nitrogen deficiency) even after fertilizer application.',
        steps: [
          'Waterlogged pores expel oxygen, creating anaerobic soil conditions.',
          'Beneficial aerobic nitrifying bacteria (Nitrosomonas & Nitrobacter) stop producing nitrates.',
          'Anaerobic denitrifying bacteria (Pseudomonas) multiply rapidly, converting existing fertilizer nitrates into useless N₂ gas escaping into air—plus soluble nitrates leach downward.',
        ],
        answer: 'Waterlogging stops aerobic nitrification while boosting anaerobic denitrification (Pseudomonas), turning usable nitrates into lost N₂ gas and leaving roots starved of nitrogen.',
      },
    ],
    keyPoints: [
      'Nutrients RECYCLE continuously; Energy flows ONE WAY (Sun → heat).',
      'Photosynthesis removes CO₂ & releases O₂; Respiration/burning/decay add CO₂ & consume O₂.',
      'Nitrification order: NH₄⁺ --(Nitrosomonas)--> NO₂⁻ --(Nitrobacter)--> NO₃⁻.',
      'Denitrification (Pseudomonas) happens in WATERLOGGED oxygen-poor soil.',
      'Water cycle steps: Evaporation/Transpiration → Condensation → Precipitation → Runoff/Infiltration.',
    ],
    topicSummary:
      'Biogeochemical cycles keep essential carbon, oxygen, nitrogen, and water constantly moving between air, soil, water, and living food webs. Photosynthesis, respiration, transpiration, and specialized nitrogen-cycling bacteria sustain life on Earth while protecting climate and soil fertility.',
    practiceQuestions: [
      {question: 'State the three main processes that return CO₂ to the atmosphere and the main process that removes it.', answer: 'Returns CO₂: respiration, decomposition/decay, and combustion of fuels. Removes CO₂: photosynthesis by green plants, algae, and phytoplankton.'},
      {question: 'Write the exact sequence of bacteria and ions converting soil ammonium (NH₄⁺) into usable nitrate (NO₃⁻).', answer: 'NH₄⁺ is oxidized by Nitrosomonas into nitrite (NO₂⁻), which is oxidized by Nitrobacter into nitrate (NO₃⁻).'},
      {question: 'Explain why legumes such as cowpea and groundnut grow successfully on nitrogen-poor savanna soil.', answer: 'Their root nodules house symbiotic Rhizobium bacteria that fix atmospheric nitrogen gas (N₂) directly into usable nitrogen compounds in exchange for plant sugars.'},
      {question: 'How does human deforestation combined with fossil fuel burning disrupt the natural carbon cycle?', answer: 'Felling trees shrinks photosynthetic CO₂ removal while burning oil, coal, and wood releases massive stored carbon into air—driving greenhouse warming and climate change.'},
      {question: 'Why does proper drainage help farmers protect soil nitrate levels?', answer: 'Draining excess water restores oxygen, favouring aerobic nitrifying bacteria while suppressing anaerobic denitrifying bacteria (Pseudomonas) that destroy nitrates.'},
      {question: 'Distinguish between evaporation and transpiration inside the water cycle.', answer: 'Evaporation is water turning into vapour from open water or wet soil; transpiration is water vapour diffusing specifically out of living plant leaves through stomata.'},
    ],
  },
  {
    id: 'ss2-biology-t3-s4',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'biology',
    order: 23,
    title: 'Conservation Laws & National Parks',
    summary:
      'Nigerian conservation agencies (NCF, FEPA/NESREA, National Park Service), wildlife protection laws, endangered species lists, national parks table, and challenges.',
    readMinutes: 16,
    notes: [],
    introduction:
      'In the 1960s, thick forests sheltered thousands of elephants, giraffes, and gorillas across Nigeria—yet rampant poaching, logging, and oil spills pushed several species right to the brink of vanishing forever. Dedicated conservation laws, protected national parks, and courageous park rangers now stand as the thin green shield guarding Nigeria’s remaining natural heritage.',
    definitions: [
      {term: 'National Park', meaning: 'A large, legally protected natural landscape owned by the federal government strictly reserved for biodiversity conservation, research, and sustainable ecotourism—no hunting, logging, or farming allowed.'},
      {term: 'Game Reserve', meaning: 'A protected wildlife sanctuary established to preserve wild animals and habitats against unregulated poaching and land clearing.'},
      {term: 'Poaching', meaning: 'The illegal hunting, trapping, fishing, or harvesting of protected wild animals and plants inside restricted areas.'},
      {term: 'Endemic Species', meaning: 'A species occurring naturally in ONLY one specific region on Earth—for example, the white-throated guenon monkey in south-western Nigeria.'},
      {term: 'Biodiversity', meaning: 'The total variety of living species, genes, and ecosystems interacting across a region or the entire planet.'},
      {term: 'Extinction', meaning: 'The permanent disappearance of every single living individual of a species from Earth.'},
      {term: 'NESREA', meaning: 'National Environmental Standards and Regulations Enforcement Agency—Nigeria’s federal regulator enforcing environmental protection and anti-pollution laws.'},
      {term: 'Ecotourism', meaning: 'Low-impact responsible nature travel to parks and reserves that funds conservation and supports local communities financially.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Key Conservation Laws & Agencies in Nigeria',
        paragraphs: [
          'International treaties and Nigerian statutes work together to punish wildlife trafficking, illegal logging, and toxic dumping:',
        ],
        bullets: [
          'Endangered Species (Control of International Trade and Traffic) Act: Strictly bans hunting, capture, or export of threatened animals like gorillas, chimpanzees, elephants, pangolins, and manatees (aligns with global CITES treaty).',
          'NESREA (National Environmental Standards and Regulations Enforcement Agency): Replaced FEPA; enforces air, water, forest, and hazardous waste regulations nationwide.',
          'Nigeria National Park Service (NNPS): Manages federal parks with armed anti-poaching rangers, firebreaks, and ecological research.',
          'Nigerian Conservation Foundation (NCF): Premier NGO spearheading environmental education, Lekki Conservation Centre, and community tree planting.',
          'Global partners: WWF (World Wide Fund for Nature), IUCN (maintains global Red List of Threatened Species), and UNEP.',
        ],
      },
      {
        heading: 'Why Conservation Faces Tough Challenges—and Solutions',
        paragraphs: [
          'Protecting forests succeeds long-term ONLY when local communities benefit too:',
        ],
        bullets: [
          'Challenges: Poverty driving bushmeat poaching and charcoal cutting; inadequate funding/equipment for rangers; weak enforcement against timber syndicates; oil pollution in creeks; rapid population pressure.',
          'Working solutions: Ecotourism jobs (guides, eco-lodges), strict court penalties for poachers, clean cooking alternatives to firewood (LPG/biogas), school conservation clubs, and boundary tree plantations.',
        ],
      },
    ],
    typesList: [
      {name: 'Endangered Nigerian Mammals', description: 'Populations critically low and legally forbidden to hunt.', example: 'Cross River gorilla, forest elephant, African manatee, white-bellied pangolin.'},
      {name: 'Protected Birds & Reptiles', description: 'Threatened by habitat draining, shell trade, and egg collection.', example: 'Grey parrot, black crowned crane, sea turtles, slender-snouted crocodile.'},
      {name: 'Forest Reserves', description: 'Areas set aside for controlled timber management and soil/watershed shielding.', example: 'Oluwa, Shasha, and Sapoba forest reserves.'},
      {name: 'Urban Conservation Centres', description: 'Accessible green sanctuaries teaching students urban biodiversity.', example: 'Lekki Conservation Centre (Lagos canopy walkway).'},
    ],
    characteristics: [
      'A national park prohibits ALL destructive extraction—no farming, mining, grazing, hunting, or logging.',
      'Pangolins are currently the world’s most trafficked mammals due to illegal demand for their keratin scales.',
      'Protecting a forest reserve also safeguards clean drinking water downstream for nearby cities.',
    ],
    advantages: [
      'Strong laws and parks rescue endemic species from extinction and protect Nigeria’s pharmaceutical/crop gene pool.',
      'Healthy parks generate foreign-exchange tourism income and create rural employment as rangers and guides.',
    ],
    disadvantages: [
      'Poorly managed restrictions without community jobs can spark conflict between park guards and nearby villagers.',
      'Armed poachers sometimes outgun under-equipped forest rangers.',
    ],
    table: {
      title: 'Major National Parks & Game Reserves of Nigeria',
      headers: ['Protected Area', 'State / Region', 'Main Biome', 'Flagship Protected Species'],
      rows: [
        ['Yankari Game Reserve', 'Bauchi', 'Sudan/Guinea Savanna', 'Savanna elephant, lion, hippo, baboon'],
        ['Cross River National Park', 'Cross River', 'Tropical Rainforest', 'Cross River gorilla, drill monkey, forest elephant'],
        ['Gashaka-Gumti National Park', 'Taraba / Adamawa', 'Montane & Savanna', 'Nigeria’s largest park; chimpanzee, leopard, buffalo'],
        ['Kainji Lake National Park', 'Niger / Kwara', 'Guinea Savanna', 'Roan antelope, kob, hippopotamus, warthog'],
        ['Okomu National Park', 'Edo', 'Rainforest', 'White-throated monkey, forest elephant, leopard'],
        ['Old Oyo National Park', 'Oyo', 'Derived Savanna', 'Baboon, antelope, rich historical ruins'],
      ],
    },
    diagram: {
      title: 'Pillars of Effective Wildlife & Forest Conservation',
      ascii:
        '               [ SAVING BIODIVERSITY ]\n' +
        '        /                 |                 \\\n' +
        '  [Strong Laws &]   [Protected Parks]   [Community Jobs &]\n' +
        '  [NESREA/CITES]    [Rangers / Zoos]    [Public Education]',
      description: 'Conservation only lasts when enforceable laws, guarded habitats, and local community benefits work together.',
    },
    workedExamples: [
      {
        problem: 'Explain why educating villagers near Cross River National Park and hiring them as ecotourism guides protects gorillas MORE effectively than erecting barbed-wire fences alone.',
        steps: [
          'Fences alone can be cut when hungry families rely solely on bushmeat hunting and firewood sales for income.',
          'Training locals as paid park guides, lodge staff, and honey/craft vendors makes living gorillas financially MORE valuable alive than dead.',
        ],
        answer: 'Community conservation creates legal income tied directly to living wildlife, turning former hunters into motivated protectors of the park.',
      },
    ],
    keyPoints: [
      'NNPS manages parks; NESREA enforces pollution/environmental laws; NCF leads NGO education.',
      'CITES & Nigeria’s Endangered Species Act ban trade in gorillas, elephants, pangolins, and manatees.',
      'Gashaka-Gumti is Nigeria’s largest national park; Cross River protects rare gorillas.',
      'Endemic = found naturally nowhere else (e.g. white-throated monkey in SW Nigeria).',
      'Conservation succeeds when laws + guarded parks + community livelihoods unite.',
    ],
    topicSummary:
      'Nigeria preserves irreplaceable biodiversity through federal agencies (NNPS, NESREA), NGOs like NCF, international CITES treaties, and flagship sanctuaries such as Yankari, Cross River, Gashaka-Gumti, Kainji Lake, and Okomu. Combining tough anti-poaching enforcement with education and community ecotourism secures long-term protection.',
    practiceQuestions: [
      {question: 'Name four Nigerian national parks or game reserves, stating the state where each is located and one animal it protects.', answer: 'Yankari (Bauchi — elephants/lions), Cross River (Cross River — gorillas/drills), Gashaka-Gumti (Taraba/Adamawa — chimpanzees/buffaloes), Okomu (Edo — white-throated monkeys/forest elephants).'},
      {question: 'State the full meaning and main duty of NESREA and NCF.', answer: 'NESREA: National Environmental Standards and Regulations Enforcement Agency (enforces anti-pollution and environmental laws). NCF: Nigerian Conservation Foundation (NGO promoting education, habitat conservation, and tree planting).'},
      {question: 'What is poaching, and list three Nigerian animals severely threatened by it?', answer: 'Poaching is illegal hunting/capture of protected wildlife. Threatened examples: Cross River gorilla, pangolin, forest/savanna elephant, African manatee, chimpanzee.'},
      {question: 'Define an endemic species and give one example found in Nigeria.', answer: 'A species native to only one specific geographic area on Earth—e.g. the white-throated guenon monkey in south-western Nigeria.'},
      {question: 'List three specific human activities legally prohibited inside a federal national park.', answer: 'Illegal hunting/poaching, logging/felling trees, farming/cattle grazing, mining, and uncontrolled bush burning.'},
      {question: 'Why does sustainable ecotourism strengthen wildlife conservation in rural communities?', answer: 'It brings steady jobs and local revenue from visitors eager to see live animals, giving communities a clear economic reason to guard forests rather than destroy them.'},
    ],
  },
  {
    id: 'ss2-biology-t3-s5',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'biology',
    order: 24,
    title: 'Pollution Control & Bio-Monitoring',
    summary:
      'Causes, biological effects, and practical control of air, water, land/plastic, and noise pollution; eutrophication, bioaccumulation, and indicator species used in bio-monitoring.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Even without a fancy chemical laboratory, a biologist dipping a net into a stream can read its health instantly: thriving stonefly and mayfly nymphs mean crisp, oxygen-rich pure water—while carpets of red bloodworms and floating green scum shout toxic sewage pollution! Monitoring nature’s living warning signs alongside smart pollution controls keeps our air breathable, rivers drinkable, and food safe.',
    definitions: [
      {term: 'Pollution', meaning: 'The release of harmful substances, waste energy, or noise into air, water, or land in concentrations that injure living organisms or disrupt ecosystems.'},
      {term: 'Pollutant', meaning: 'Any harmful chemical, solid waste, pathogen, heat, or excessive noise contaminating the environment (biodegradable or non-biodegradable).'},
      {term: 'Eutrophication', meaning: 'Over-enrichment of rivers or lakes with nitrate/phosphate fertilizers or sewage, triggering massive algal blooms, bacterial decay, oxygen depletion, and fish death.'},
      {term: 'Bioaccumulation', meaning: 'Gradual build-up of persistent non-biodegradable toxins (like mercury, DDT, or PCBs) inside an organism’s body tissues faster than it can excrete them.'},
      {term: 'Biomagnification', meaning: 'Progressive multiplication of toxin concentration at each higher trophic level along a food chain—hitting top predators (eagles, humans) hardest.'},
      {term: 'Indicator Species (Bio-Monitor)', meaning: 'A sensitive living organism whose presence, absence, or abundance reveals the exact pollution level of air, water, or soil.'},
      {term: 'BOD (Biochemical Oxygen Demand)', meaning: 'The amount of dissolved oxygen consumed by bacteria while breaking down organic sewage in a water sample; high BOD means heavily polluted water.'},
      {term: 'Acid Rain', meaning: 'Rainwater turned abnormally acidic (pH < 5.6) when sulphur dioxide (SO₂) and nitrogen oxides (NOₓ) from burning fuels dissolve in cloud moisture.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Major Types of Pollution, Effects & Proven Controls',
        paragraphs: [
          'Effective control stops pollutants right at the factory pipe, engine exhaust, or rubbish bin before they scatter:',
        ],
        bullets: [
          'Air Pollution (CO, SO₂, NOₓ, soot/dust, CFCs): From vehicles, generators, gas flaring, bush burning. Causes asthma, bronchitis, acid rain, ozone depletion, global warming. Control: catalytic converters, clean solar/wind energy, stopping gas flaring, tree planting, wet scrubbers on factory chimneys.',
          'Water Pollution (Sewage, crude oil spills, NPK runoff, heavy metals): Causes cholera/typhoid, eutrophication fish kills, ruined mangrove fisheries. Control: sewage treatment plants, double-hull oil pipes & bioremediation bacteria, buffer grass strips along farms, strict NESREA fines.',
          'Land & Plastic Pollution (Polythene bags, e-waste, pesticides): Blocks drainage causing Lagos/urban floods, kills livestock swallowing bags, leaches lead/mercury into wells. Control: Reduce-Reuse-Recycle (3Rs), composting organic kitchen waste, sanitary lined landfills, banning single-use plastics.',
          'Noise Pollution (Diesel generators, loudspeakers, traffic horns > 85 dB): Damages cochlear hair cells (deafness), triggers high blood pressure, stress, and sleep loss. Control: soundproof generator enclosures, silencing mufflers, green tree belts, strict zoning laws.',
        ],
      },
      {
        heading: 'Bio-Monitoring: Reading Pollution Through Indicator Species',
        paragraphs: [
          'Unlike a one-second chemical test that misses yesterday’s factory dump, living indicator species show long-term ecosystem health continuously:',
        ],
        bullets: [
          'Clean air indicator: Leafy (foliose/fruticose) LICHENS thrive ONLY in pure air—high SO₂ gas kills them immediately, leaving bare tree bark around polluted industrial estates.',
          'Clean water indicators (high O₂): Mayfly nymphs, stonefly nymphs, caddisfly larvae, freshwater shrimp.',
          'Heavily polluted water indicators (very low O₂): Rat-tailed maggots, red bloodworms (Chironomus larvae), sludge worms (Tubifex).',
        ],
      },
    ],
    typesList: [
      {name: 'Biodegradable Pollutants', description: 'Organic wastes broken down safely over time by bacteria and fungi.', example: 'Food scraps, sewage, paper, dead leaves.'},
      {name: 'Non-Biodegradable Pollutants', description: 'Synthetic or metallic toxins persisting for decades and magnifying in food chains.', example: 'Plastics, DDT, mercury, lead, glass.'},
      {name: 'Clean-Water Bio-Monitors', description: 'Need abundant dissolved oxygen; vanish quickly after sewage spills.', example: 'Mayfly nymph, stonefly nymph, caddisfly larva.'},
      {name: 'Polluted-Water Bio-Monitors', description: 'Contain haemoglobin or breathing tubes to survive foul, oxygen-starved mud.', example: 'Tubifex sludge worm, Chironomus bloodworm, rat-tailed maggot.'},
    ],
    characteristics: [
      'Higher BOD ALWAYS signals dirtier, sewage-loaded water with rapidly falling dissolved oxygen.',
      'Carbon monoxide (CO) binds haemoglobin 200× stronger than oxygen—forming carboxyhaemoglobin and causing silent suffocation inside closed generator rooms!',
      'Eutrophication kills fish NOT by poisoning them directly with algae, but because bacteria decomposing dead algae consume ALL dissolved oxygen.',
    ],
    advantages: [
      'Bio-monitoring with lichens and stream insects is inexpensive, continuous, and detects chronic low-level pollution missed by spot tests.',
      'Enforcing the 3Rs (Reduce, Reuse, Recycle) and solar energy simultaneously cleans cities and generates green recycling jobs.',
    ],
    disadvantages: [
      'Non-biodegradable heavy metals (mercury, lead) and plastics remain dangerous in soil and fish for generations.',
      'Cleaning up oil spills across tangled mangrove roots costs millions of dollars and takes decades.',
    ],
    table: {
      title: 'Quick Guide to Indicator Species & Pollution Levels',
      headers: ['Habitat Checked', 'Indicator Organism Present', 'What It Signals About Quality'],
      rows: [
        ['Air (Tree Bark)', 'Abundant leafy/bushy Lichens', 'Very clean air (ultra-low SO₂)'],
        ['Air (Tree Bark)', 'NO lichens (bare grey bark only)', 'Heavy SO₂ / industrial air pollution'],
        ['Freshwater Stream', 'Mayfly & Stonefly nymphs', 'Pure, crisp, oxygen-rich water'],
        ['Freshwater Stream', 'Water hoglouse / fresh snails', 'Mildly polluted, moderate oxygen'],
        ['Freshwater Stream', 'Tubifex worms / Rat-tailed maggots', 'Severely polluted sewage, near-zero O₂'],
      ],
    },
    diagram: {
      title: 'Step-by-Step Eutrophication Cascade in a Polluted Lake',
      ascii:
        '  Fertilizer / Sewage Runoff (N & P)\n' +
        '                |\n' +
        '                v\n' +
        '  Explosive Algal Bloom (blocks sunlight!)\n' +
        '                |\n' +
        '                v\n' +
        '  Submerged plants & excess algae DIE\n' +
        '                |\n' +
        '                v\n' +
        '  Bacteria decay dead algae -> Use up ALL O2 (High BOD!)\n' +
        '                |\n' +
        '                v\n' +
        '  Fish & clean-water insects SUFFOCATE',
      description: 'Excess nutrients spark algal blooms that block light and trigger massive bacterial decay—draining dissolved oxygen until fish suffocate.',
    },
    workedExamples: [
      {
        problem: 'A river sample taken UPSTREAM of a factory holds plentiful mayfly nymphs (low BOD), whereas a sample DOWNSTREAM holds zero mayflies, abundant red bloodworms, and very high BOD. Diagnose what the factory is discharging and explain why bloodworms survive.',
        steps: [
          'Sharp drop in clean-water mayflies + rise in BOD means organic sewage or waste is feeding explosive bacterial decay, stripping dissolved oxygen from the downstream stretch.',
          'Red bloodworms (Chironomus) possess bright red haemoglobin in their body fluid that traps trace remaining oxygen even in foul, oxygen-starved mud.',
        ],
        answer: 'The factory is dumping organic waste/sewage that depletes dissolved oxygen (high BOD). Bloodworms survive because haemoglobin enables them to absorb scarce oxygen from polluted mud.',
      },
    ],
    keyPoints: [
      'Eutrophication kills fish via bacterial O₂ depletion (high BOD), NOT directly from fertilizer.',
      'Carbon monoxide (CO) forms carboxyhaemoglobin—NEVER run petrol generators indoors!',
      'Bioaccumulation = build-up in one body; Biomagnification = rises UP the food chain.',
      'Lichens = clean air (SO₂ kills them); Mayfly nymphs = clean water; Bloodworms/Tubifex = foul water.',
      'Waste control hierarchy: Reduce → Reuse → Recycle + Compost organic waste.',
    ],
    topicSummary:
      'Controlling air, water, land, and noise pollution requires stopping toxins at the source via clean energy, sewage treatment, proper waste recycling, and NESREA enforcement. Bio-monitoring with lichens and stream invertebrates provides continuous, clear proof of environmental health and recovery.',
    practiceQuestions: [
      {question: 'Explain step by step how excessive NPK fertilizer runoff into a village fishpond leads to mass fish deaths (eutrophication).', answer: 'Nitrates/phosphates spark an algal bloom blocking sunlight; submerged plants and excess algae die; decomposer bacteria multiply rapidly consuming dissolved oxygen (raising BOD), so fish suffocate.'},
      {question: 'Distinguish between bioaccumulation and biomagnification using mercury or DDT as an example.', answer: 'Bioaccumulation is build-up of persistent toxin inside one organism over time; biomagnification is its increasing concentration at each higher trophic level—so big fish and fish-eating birds hold far higher levels than algae.'},
      {question: 'Why are lichens excellent indicator species for urban air quality?', answer: 'Lichens absorb water and gases directly over their entire surface without roots or waxy cuticles, making them hypersensitive to sulphur dioxide (SO₂); they vanish quickly in polluted air.'},
      {question: 'Explain why running a petrol generator inside a closed bedroom or hallway is swiftly fatal.', answer: 'Incomplete fuel combustion emits odourless carbon monoxide (CO), which binds haemoglobin ~200× tighter than oxygen to form carboxyhaemoglobin—starving the brain and heart of oxygen.'},
      {question: 'List two aquatic indicator organisms found in crisp clean water and two found in heavily sewage-polluted water.', answer: 'Clean: mayfly nymphs, stonefly nymphs (or caddisfly larvae). Polluted: Tubifex sludge worms, Chironomus bloodworms (or rat-tailed maggots).'},
      {question: 'State four practical actions Nigerian towns can take to cut plastic and land pollution.', answer: 'Enforce the 3Rs (Reduce, Reuse, Recycle), swap single-use nylons for reusable bags, compost organic food waste into manure, clear gutters regularly, and build lined sanitary landfills with waste sorting.'},
    ],
  },
];
