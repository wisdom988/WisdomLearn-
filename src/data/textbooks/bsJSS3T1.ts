import type {LessonTopic} from '../../types';

export const BS_JSS3_T1_TOPICS: LessonTopic[] = [
  {
    id: 'jss3-basic-science-t1-s1',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'basic-science',
    order: 2,
    title: 'Family Traits & Heredity Intro',
    summary:
      'Discover how genes pass traits like eye colour, height, blood group, and sickle-cell trait from parents to children.',
    readMinutes: 10,
    notes: [
      'Heredity is the passing of physical and biological characteristics from parents to offspring.',
      'Genes located on chromosomes inside the cell nucleus carry hereditary instructions.',
      'Dominant traits show up whenever present; recessive traits appear only when two copies are inherited.',
      'Pre-marital genotype screening (AA, AS, SS) helps prevent sickle-cell anaemia.',
    ],
    introduction:
      'Have you noticed how a child might share a mother’s smile, a father’s height, or a grandfather’s dimples? Those resemblances are not coincidence—they are family traits transmitted across generations inside microscopic chromosomes found in every living cell.',
    definitions: [
      {term: 'Heredity', meaning: 'The transmission of genetic traits from parents to offspring through reproduction.'},
      {term: 'Gene', meaning: 'A unit of inheritance made of DNA controlling a specific trait (e.g., tongue rolling, blood group).'},
      {term: 'Dominant trait', meaning: 'A genetic feature expressed even if only one copy of its gene is inherited (e.g., T in Tt).'},
      {term: 'Recessive trait', meaning: 'A feature masked by a dominant gene and expressed only when both copies are recessive (tt).'},
    ],
    formulas: [
      {label: 'Human chromosome count', expression: '46 chromosomes (23 pairs)', notes: '23 from mother’s egg + 23 from father’s sperm.'},
      {label: 'Monohybrid F₂ ratio', expression: '3 Dominant : 1 Recessive', notes: 'From crossing two carriers (e.g., Tt × Tt or AS × AS).'},
    ],
    sections: [
      {
        heading: 'Examples of Inherited Family Traits',
        paragraphs: [
          'Traits passed in families include physical appearance, physiological functions, and certain hereditary health conditions. Environmental factors (nutrition, exercise, education) also shape how inherited potential develops.',
        ],
        bullets: [
          'Common visible traits: skin colour, hair texture, eye colour, height, dimples, earlobe shape (free vs attached), tongue rolling.',
          'Hidden genetic traits: blood groups (A, B, AB, O), albinism, red-green colour blindness, sickle-cell genotype (AA, AS, SS).',
          'Note: Skills like football, cooking, or reading are LEARNED (acquired), NOT genetically inherited!',
        ],
      },
      {
        heading: 'Sickle-Cell Awareness in Nigeria',
        paragraphs: [
          'Sickle-cell disease (SS) is a serious inherited blood disorder common across West Africa. Two healthy carriers (AS + AS) have a 25% chance with every pregnancy of having an SS child. Knowing genotype before marriage prevents suffering.',
        ],
        bullets: [
          'AA + AA → 100% AA (safe).',
          'AA + AS → 50% AA, 50% AS (safe, no SS).',
          'AS + AS → 25% AA, 50% AS, 25% SS (high risk; seek genetic counselling).',
        ],
      },
    ],
    typesList: [
      {name: 'Dominant Trait', description: 'Shows in both pure (TT) and hybrid (Tt) individuals.', example: 'Tallness in peas, normal pigment, tongue rolling'},
      {name: 'Recessive Trait', description: 'Appears only in homozygous recessive (tt / ss) state.', example: 'Albinism, sickle-cell disease (SS), attached earlobes'},
      {name: 'Acquired Trait', description: 'Developed through life experience; NOT passed to children.', example: 'Scars, braids, riding a bicycle, speaking French'},
    ],
    characteristics: [
      'Children receive half their chromosomes from each biological parent.',
      'Variations create unique individuals even among full siblings (except identical twins).',
      'Genetic counselling empowers healthy family planning.',
      'Respect and zero stigma should surround persons living with albinism or sickle-cell.',
    ],
    advantages: [
      'Helps identify compatible genotypes to reduce hereditary blood diseases.',
      'Explains family likenesses and guides agricultural breeding of high-yield maize/cattle.',
    ],
    disadvantages: [
      'Recessive disorders (sickle-cell, haemophilia) can pass silently through healthy carriers.',
    ],
    table: {
      title: 'Sickle-Cell Genotype Outcomes',
      headers: ['Parent 1', 'Parent 2', 'Possible Children', 'Risk of SS'],
      rows: [
        ['AA', 'AA', '100% AA', '0%'],
        ['AA', 'AS', '50% AA, 50% AS', '0%'],
        ['AA', 'SS', '100% AS (carriers)', '0%'],
        ['AS', 'AS', '25% AA, 50% AS, 25% SS', '25%'],
        ['AS', 'SS', '50% AS, 50% SS', '50%'],
      ],
    },
    diagram: {
      title: 'Punnett Square for AS × AS Parents',
      ascii:
        '           |   A   |   S   |\n' +
        '      -----+-------+-------+\n' +
        '        A  |  AA   |  AS   |   AA = 1/4 (25%)\n' +
        '      -----+-------+-------+   AS = 2/4 (50%)\n' +
        '        S  |  AS   |  SS   |   SS = 1/4 (25%)',
      description:
        'Each box shows an equally likely genotype combination for any child born to two AS carriers—giving a 1-in-4 chance of SS every pregnancy.',
    },
    workedExamples: [
      {
        problem: 'If a tall plant (Tt) crosses with another tall carrier (Tt), what fraction of offspring will be short (tt)?',
        steps: [
          'Gametes from each parent: T and t.',
          'Possible pairs: TT, Tt, Tt, tt.',
          'Only tt is short → 1 out of 4 = 25%.',
        ],
        answer: '1/4 (25%) short.',
      },
      {
        problem: 'Why can two healthy parents with normal dark skin sometimes give birth to an albino child?',
        steps: [
          'Albinism is caused by a recessive gene (a).',
          'Both parents can be healthy carriers (Aa) because dominant A hides a.',
          'If the child inherits a from both parents (aa), albinism appears.',
        ],
        answer: 'Both parents are heterozygous carriers (Aa), giving a 25% chance of aa.',
      },
      {
        problem: 'Classify "scar from falling off a bike" and "blood group O" as inherited or acquired.',
        steps: [
          'A scar changes skin after birth without altering sperm/egg DNA → acquired.',
          'Blood group is coded in genes passed from parents → inherited.',
        ],
        answer: 'Scar = acquired; Blood group O = inherited.',
      },
    ],
    keyPoints: [
      'Humans inherit 23 chromosomes from each parent (46 total).',
      'Dominant traits mask recessive ones in hybrids.',
      'Learned skills and scars are acquired, NOT inherited.',
      'AS × AS carries a 25% chance of SS per pregnancy.',
      'Genotype blood testing before marriage prevents sickle-cell disease.',
    ],
    topicSummary:
      'Heredity passes genes on chromosomes from parents to children, producing family resemblances and variation. Knowing dominant/recessive inheritance and checking sickle-cell genotype (AA/AS/SS) supports healthier families and zero stigma.',
    practiceQuestions: [
      {question: '1. Define heredity.', answer: 'The passing of biological traits and characteristics from parents to offspring via genes.'},
      {question: '2. How many chromosomes are found in a normal human body cell?', answer: '46 chromosomes (23 pairs).'},
      {question: '3. Give three examples of inherited human traits.', answer: 'Eye colour, blood group, skin colour, height, tongue rolling, or dimples.'},
      {question: '4. What is the probability of an SS child from AA × AS parents?', answer: '0% (children can only be AA or AS).'},
      {question: '5. Distinguish between inherited and acquired traits.', answer: 'Inherited traits are passed via genes from parents; acquired traits develop during life (e.g., scars, cycling skill) and are not passed genetically.'},
      {question: '6. State one reason young adults should check their genotype before marriage.', answer: 'To know their sickle-cell risk and make informed health decisions to prevent SS disease.'},
    ],
  },
  {
    id: 'jss3-basic-science-t1-s2',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'basic-science',
    order: 3,
    title: 'Environmental Hazards: Erosion & Floods',
    summary:
      'Examine causes, destructive effects, and practical engineering and tree-planting controls for soil erosion and seasonal flooding.',
    readMinutes: 10,
    notes: [
      'Soil erosion is the washing or blowing away of fertile topsoil by water, wind, or human actions.',
      'Major Nigerian erosion hotspot: deep gully erosion across parts of the Southeast (e.g., Anambra, Enugu).',
      'Flooding happens when heavy rainfall overwhelms riverbanks or plastic-clogged urban drainage.',
      'Afforestation, contour ploughing, terracing, and clean drainages prevent both hazards.',
    ],
    introduction:
      'Every rainy season in Nigeria, raging floodwaters submerge roads in Lagos, Lokoja, and Maiduguri, while steep gullies swallow farmland and homes in Anambra and Edo. Understanding why erosion and floods happen equips communities to protect soil, roads, and lives.',
    definitions: [
      {term: 'Soil erosion', meaning: 'Gradual or rapid removal of fertile topsoil by running water, wind, or gravity.'},
      {term: 'Gully erosion', meaning: 'Deep V-shaped trenches carved into soil by fast, unchecked rainwater runoff.'},
      {term: 'Flooding', meaning: 'Overflow of water onto normally dry land due to heavy rain, dam release, or blocked drains.'},
      {term: 'Afforestation', meaning: 'Planting trees on bare land so roots bind soil and slow rainwater runoff.'},
    ],
    formulas: [
      {label: 'Drainage prevention link', expression: 'More plants + Clear gutters = Less flood runoff', notes: 'Roots absorb rain and anchor topsoil.'},
    ],
    sections: [
      {
        heading: 'Types and Causes of Erosion',
        paragraphs: [
          'Bare soil stripped of grass and tree cover loses its root anchor, letting tropical downpours strip nutrient-rich humus quickly.',
        ],
        bullets: [
          'Types: splash (raindrop impact), sheet (thin layer washed away), rill (tiny channels), gully (deep destructive canyons), and wind erosion (common in dry Northern Nigeria).',
          'Human causes: deforestation, overgrazing, farming straight down slopes, building on waterways, and unpaved road runoff.',
        ],
      },
      {
        heading: 'Causes and Control of Floods',
        paragraphs: [
          'Floods turn natural rainfall into disasters when city gutters choke with water sachets and houses block natural river floodplains.',
        ],
        bullets: [
          'Causes: torrential rain, plastic-blocked drains, broken dams/levees, silt-filled rivers, building on wetlands.',
          'Controls: regular gutter clearing, strict ban on dumping waste in drains, constructing wide concrete channels and dams, tree belts, and moving homes off floodplains.',
        ],
      },
    ],
    typesList: [
      {name: 'Sheet Erosion', description: 'Uniform stripping of thin topsoil layer.', example: 'Sloping cleared farmland after storms'},
      {name: 'Gully Erosion', description: 'Deep steep-walled channels tearing roads and homes apart.', example: 'Agulu–Nanka gullies in Anambra'},
      {name: 'Flash Flood', description: 'Sudden rapid street flooding during intense rain.', example: 'Blocked urban gutters in Lagos'},
    ],
    characteristics: [
      'Topsoil takes centuries to form naturally yet washes away in a few storms.',
      'Tree roots act like underground nets holding soil particles firmly.',
      'Wetlands act like natural sponges absorbing excess river water.',
    ],
    advantages: [
      'Gentle seasonal river floods deposit fertile alluvial silt on riverbanks (fadama farming).',
    ],
    disadvantages: [
      'Destroys houses, bridges, schools, and entire harvest fields.',
      'Spreads waterborne diseases like cholera and typhoid after floodwaters contaminate wells.',
      'Turns productive farms into barren wasteland.',
    ],
    table: {
      title: 'Soil Erosion & Flood Control Methods',
      headers: ['Method', 'How It Works', 'Best Location'],
      rows: [
        ['Afforestation / Cover crops', 'Roots bind soil; leaves break raindrop force', 'Bare slopes & gullies'],
        ['Terracing', 'Stepped flat benches slow downhill water', 'Steep hillsides'],
        ['Contour ploughing', 'Furrows run across slope, trapping rainwater', 'Gently sloping farms'],
        ['Clear drainages / culverts', 'Channels storm water safely to rivers', 'Towns & highways'],
      ],
    },
    diagram: {
      title: 'Water Runoff: Bare vs Forested Slope',
      ascii:
        '  Bare Slope:     Rain ===> FAST RUNOFF ===> Soil washed away + Flood!\n' +
        '  Forested Slope: Rain ---> Leaves slow drops ---> Roots soak water IN',
      description:
        'Vegetation breaks heavy raindrop impact and channels water safely underground, cutting erosion and flash flooding sharply.',
    },
    workedExamples: [
      {
        problem: 'Explain why dumping plastic sachets into street gutters worsens flooding during heavy rain.',
        steps: [
          'Plastic sachets do not dissolve or rot.',
          'Rain sweeps them into culverts and drainage grilles, blocking flow.',
          'Trapped water backs up quickly and floods roads and nearby compounds.',
        ],
        answer: 'Non-biodegradable plastics clog drains, stopping rainwater escape and causing flash floods.',
      },
      {
        problem: 'How should a farmer plough a gently sloping hillside to reduce soil erosion?',
        steps: [
          'Ploughing straight down a slope creates gutters that speed runoff.',
          'Ploughing across the slope (contour ploughing) builds small ridges that trap water and slow erosion.',
        ],
        answer: 'Across the slope (contour ploughing) or in stepped terraces.',
      },
      {
        problem: 'State two diseases whose outbreaks often follow severe flooding.',
        steps: [
          'Floodwater mixes sewage and pit latrines into drinking wells and stagnant pools.',
          'Mosquitoes breed rapidly in standing water.',
        ],
        answer: 'Cholera, typhoid, dysentery, or malaria.',
      },
    ],
    keyPoints: [
      'Gully erosion is the most destructive water erosion form.',
      'Deforestation, overgrazing, and blocked drains drive erosion/floods.',
      'Contour ploughing, terracing, and afforestation conserve topsoil.',
      'Never build houses inside natural river channels or wetlands.',
      'Keep gutters clear of plastic waste every rainy season.',
    ],
    topicSummary:
      'Soil erosion strips irreplaceable topsoil via water and wind, while floods strike when heavy rain meets blocked drains or occupied floodplains. Planting trees, contour farming, terracing, and clean waste disposal keep communities safe.',
    practiceQuestions: [
      {question: '1. Define soil erosion.', answer: 'The washing or blowing away of fertile topsoil by running water, wind, or human disturbance.'},
      {question: '2. Name the four stages/types of water erosion from mildest to worst.', answer: 'Splash, sheet, rill, and gully erosion.'},
      {question: '3. Give two human activities that worsen soil erosion.', answer: 'Deforestation, overgrazing, bush burning, or farming straight down slopes.'},
      {question: '4. Explain what afforestation does to prevent erosion.', answer: 'Tree roots anchor soil particles firmly while leaves slow falling raindrops and boost water soaking.'},
      {question: '5. State two causes of urban flooding in Nigerian cities.', answer: 'Plastic-clogged drainage gutters and building homes along natural waterways/floodplains.'},
      {question: '6. Mention one beneficial effect of mild river flooding.', answer: 'It deposits fertile silt (alluvium) useful for dry-season fadama farming.'},
    ],
  },
  {
    id: 'jss3-basic-science-t1-s3',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'basic-science',
    order: 4,
    title: 'Desertification & Bush Burning',
    summary:
      'Understand how dryland loss advances southward (desertification), why bush burning ruins soil life, and how shelterbelts protect farms.',
    readMinutes: 10,
    notes: [
      'Desertification is the turning of fertile semi-arid land into barren desert-like conditions.',
      'Bush burning destroys humus, kills helpful soil microbes/earthworms, and releases smoke and CO₂.',
      'Overgrazing, excessive firewood cutting, and prolonged drought accelerate desert encroachment.',
      'Tree-planting shelterbelts (like the Great Green Wall) stop wind erosion and trap moisture.',
    ],
    introduction:
      'Across northern Nigerian states bordering the Sahel—such as Sokoto, Katsina, Yobe, and Borno—winds blow fine sand over once-green grazing land. Combined with careless dry-season bush burning, vast stretches of fertile soil lose their crops, moisture, and wildlife every single year.',
    definitions: [
      {term: 'Desertification', meaning: 'Gradual conversion of productive dryland into dry, barren desert due to climate stress and human misuse.'},
      {term: 'Bush burning', meaning: 'Intentionally or carelessly setting wild grass, farms, or forests ablaze to clear land or hunt.'},
      {term: 'Overgrazing', meaning: 'Keeping too many cattle, goats, or sheep on pasture until grass is stripped bare.'},
      {term: 'Shelterbelt', meaning: 'Long rows of hardy trees planted perpendicular to dry winds to block sand movement.'},
    ],
    formulas: [
      {label: 'Soil fertility loss link', expression: 'Bush burning → Zero humus + Dead microbes → Poor harvest', notes: 'Ash washes away with the very first storm.'},
    ],
    sections: [
      {
        heading: 'Why Bush Burning Damages Farmland',
        paragraphs: [
          'Some farmers think burning weeds cleans fields quickly and adds ash fertilizer. In reality, intense fire cooks topsoil, destroys organic humus, kills earthworms and nitrogen-fixing bacteria, drives away beneficial insects, and leaves bare soil exposed to wind and rain erosion.',
        ],
        bullets: [
          'Air pollution: thick smoke harms lungs, lowers road visibility, and contributes CO₂ to global warming.',
          'Wildfires often jump control boundaries, destroying nearby cocoa farms, huts, and timber forests.',
          'Safer alternative: slash weeds and compost them or leave as protective mulch.',
        ],
      },
      {
        heading: 'Stopping Desert Encroachment',
        paragraphs: [
          'Slowing desert advance requires keeping ground covered year-round and giving communities clean fuel options besides cutting firewood.',
        ],
        bullets: [
          'Plant drought-resistant shelterbelts (neem, acacia, baobab, mango).',
          'Rotational grazing prevents livestock from chewing grass down to bare roots.',
          'Promote LPG cooking gas, briquettes, and efficient stoves to curb deforestation.',
          'Enforce anti-bush-burning community laws and firebreaks.',
        ],
      },
    ],
    typesList: [
      {name: 'Natural Dryland Stress', description: 'Low erratic rainfall and scorching dry Harmattan winds.', example: 'Sahel drought cycles'},
      {name: 'Human Misuse', description: 'Tree felling, overgrazing, and repeated bush fires.', example: 'Excessive charcoal/firewood clearing'},
    ],
    characteristics: [
      'Bare soil heats up rapidly and loses stored underground moisture.',
      'Once trees disappear, wind speed increases sharply across open fields.',
      'Desertification fuels food scarcity, water shortages, and forced migration.',
    ],
    advantages: [
      'Controlled small firebreaks built by rangers can stop massive wildfires spreading.',
    ],
    disadvantages: [
      'Destroys fertile farmland, wildlife habitats, and medicinal plants.',
      'Increases dust storms, eye irritation, and asthma.',
      'Forces herders and farmers into competition over shrinking pasture.',
    ],
    table: {
      title: 'Harmful Bush Burning vs Sustainable Land Clearing',
      headers: ['Aspect', 'Bush Burning', 'Slashing & Mulching / Composting'],
      rows: [
        ['Soil humus', 'Burned away permanently', 'Builds rich dark humus'],
        ['Soil organisms', 'Earthworms & microbes killed', 'Thriving helpful microbes'],
        ['Air quality', 'Thick toxic smoke & CO₂', 'Clean breathable air'],
        ['Risk of wildfire', 'Very high', 'Zero'],
      ],
    },
    diagram: {
      title: 'How a Shelterbelt Protects Farmland',
      ascii:
        '  Dry Sand Wind ====>  [T][T][T]  ~~~~ slowed gentle breeze ~~~> [Healthy Crops]\n' +
        '                      Shelterbelt\n' +
        '                    (traps sand & shade)',
      description:
        'Planting rows of hardy trees across the prevailing wind slows sandstorms, shades soil from evaporation, and protects tender farm crops downwind.',
    },
    workedExamples: [
      {
        problem: 'Explain why repeated bush burning causes lower maize yields even though it leaves ash behind.',
        steps: [
          'Heat kills nitrogen-fixing bacteria and earthworms needed to aerate and enrich soil.',
          'Organic humus burns away, destroying water retention.',
          'Wind and the first rain wash loose ash away quickly.',
        ],
        answer: 'Burning kills vital soil organisms and destroys humus, leaving soil dry, barren, and easily eroded.',
      },
      {
        problem: 'How does switching households from firewood to LPG cooking gas help stop desertification?',
        steps: [
          'Less firewood demand reduces daily felling of savanna trees.',
          'Standing trees anchor soil, block sand winds, and retain rainfall moisture.',
        ],
        answer: 'It drastically reduces deforestation so tree roots continue protecting dryland soil.',
      },
      {
        problem: 'State two roles of rotational grazing in preventing desert spread.',
        steps: [
          'Moving livestock between paddocks allows grazed grass time to regrow roots and cover soil.',
          'Continuous grass cover stops hooves from turning topsoil into loose dust.',
        ],
        answer: 'Gives pasture time to recover and keeps soil covered against wind erosion.',
      },
    ],
    keyPoints: [
      'Desertification turns fertile semi-arid lands into desert.',
      'Bush burning destroys humus, microbes, wildlife, and air quality.',
      'Shelterbelts block drying desert winds and sand encroachment.',
      'Clean cooking fuels reduce destructive firewood cutting.',
      'Composting and mulching beat bush burning every season.',
    ],
    topicSummary:
      'Desertification and bush burning destroy fragile topsoil, organic humus, and wildlife across dryland belts. Tree shelterbelts, rotational grazing, alternative cooking fuels, and mulching halt desert spread and keep farms productive.',
    practiceQuestions: [
      {question: '1. Define desertification.', answer: 'The gradual turning of fertile semi-arid land into barren desert due to drought and human misuse.'},
      {question: '2. State three harmful effects of bush burning.', answer: 'Kills soil microbes/earthworms, destroys organic humus, pollutes air with smoke/CO₂, or risks uncontrolled wildfires.'},
      {question: '3. What is overgrazing?', answer: 'Allowing too many livestock to feed on a patch of pasture until grass is stripped bare.'},
      {question: '4. Give two practical ways to fight desertification in northern Nigeria.', answer: 'Planting tree shelterbelts (Great Green Wall) and practising rotational grazing or using LPG instead of firewood.'},
      {question: '5. Name one safer alternative to burning cleared farm weeds.', answer: 'Slashing weeds and turning them into compost or leaving them as protective mulch.'},
      {question: '6. How do trees help keep soil moist?', answer: 'Their canopy shades the ground from scorching sun while roots help rainwater soak underground.'},
    ],
  },
  {
    id: 'jss3-basic-science-t1-s4',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'basic-science',
    order: 5,
    title: 'Ozone Depletion & Global Warming',
    summary:
      'Distinguish stratospheric ozone protection from greenhouse global warming, their human causes, effects, and practical climate solutions.',
    readMinutes: 10,
    notes: [
      'The ozone layer (O₃) in the stratosphere shields Earth from harmful ultraviolet (UV) sunlight.',
      'CFCs from old fridges, ACs, and aerosols break down ozone molecules.',
      'Global warming is the steady rise in Earth’s average temperature caused by trapped greenhouse gases (CO₂, CH₄, N₂O).',
      'Do NOT confuse the two: ozone hole lets in UV; greenhouse gases trap outgoing infrared heat!',
    ],
    introduction:
      'Two giant atmospheric stories shape modern science: the invisible ozone umbrella high above us that stops sunburn and skin cancer, and the warming greenhouse blanket heating oceans, storms, and farms across Earth. Understanding the difference makes you a sharp, informed citizen.',
    definitions: [
      {term: 'Ozone layer (O₃)', meaning: 'Protective gas band in the upper stratosphere (15–35 km up) that absorbs dangerous UV rays.'},
      {term: 'CFCs', meaning: 'Chlorofluorocarbons—synthetic chemicals once used in refrigerators and sprays that destroy ozone.'},
      {term: 'Global warming', meaning: 'Long-term rise in Earth’s average surface temperature due to human greenhouse gas emissions.'},
      {term: 'Greenhouse gas', meaning: 'Heat-trapping atmospheric gas such as CO₂, methane (CH₄), or nitrous oxide (N₂O).'},
    ],
    formulas: [
      {label: 'Ozone formation/shield', expression: 'O₂ + O ⇌ O₃', notes: 'Absorbs UV-B radiation high in the stratosphere.'},
    ],
    sections: [
      {
        heading: 'Ozone Depletion vs Global Warming',
        paragraphs: [
          'Students frequently mix these two problems together, yet they happen in different parts of the atmosphere and have different main culprits.',
        ],
        bullets: [
          'Ozone depletion: caused mainly by CFCs destroying O₃ → lets excess UV reach Earth → skin cancer, eye cataracts, damaged crops and plankton.',
          'Global warming: caused mainly by burning fossil fuels (CO₂), rice/cattle methane (CH₄), and deforestation → traps heat → melting polar ice, rising sea levels threatening coastal Lagos, heatwaves, erratic rainfall.',
        ],
      },
      {
        heading: 'Global Treaties & Everyday Solutions',
        paragraphs: [
          'Proving humanity can solve global crises, the 1987 Montreal Protocol banned CFCs worldwide—and the ozone layer is steadily healing! Now climate action targets cutting greenhouse emissions.',
        ],
        bullets: [
          'Buy CFC-free refrigerators and eco-friendly spray cans.',
          'Switch from diesel/petrol generators to solar power and energy-saving LEDs.',
          'Plant trees to absorb CO₂; walk, cycle, or use shared transit.',
          'Stop gas flaring, open waste burning, and unnecessary deforestation.',
        ],
      },
    ],
    typesList: [
      {name: 'Ozone-Depleting Gases', description: 'Release chlorine atoms in upper air destroying O₃.', example: 'Old CFC refrigerants, halons'},
      {name: 'Greenhouse Gases', description: 'Trap outgoing infrared heat keeping Earth warmer.', example: 'CO₂, methane (CH₄), nitrous oxide (N₂O)'},
    ],
    characteristics: [
      'A natural mild greenhouse effect keeps Earth habitable (~15 °C instead of −18 °C).',
      'Excess human CO₂ pushes the natural blanket into overheating.',
      'Stratospheric ozone protects life; ground-level ozone in smog harms lungs.',
    ],
    advantages: [
      'Natural ozone blocks cell-damaging UV light.',
      'International cooperation (Montreal Protocol) successfully reversed ozone damage.',
    ],
    disadvantages: [
      'Rising seas threaten low-lying coastal communities like Lagos Island and Delta towns.',
      'Extreme droughts and unpredictable rains hurt yam, maize, and cocoa harvests.',
      'Excess UV triggers skin cancers, cataracts, and weakens immunity.',
    ],
    table: {
      title: 'Comparing Ozone Depletion and Global Warming',
      headers: ['Feature', 'Ozone Depletion', 'Global Warming'],
      rows: [
        ['Main gases', 'CFCs (chlorine compounds)', 'CO₂, CH₄, N₂O'],
        ['What happens', 'Thinning of O₃ UV shield', 'Extra infrared heat trapped'],
        ['Major source', 'Old fridges, AC coolants, aerosols', 'Fossil fuels, gas flaring, deforestation'],
        ['Main effects', 'Skin cancer, cataracts, crop UV harm', 'Rising seas, heatwaves, severe floods/droughts'],
      ],
    },
    diagram: {
      title: 'Two Separate Atmospheric Issues',
      ascii:
        '   UV rays ---> [Ozone Layer O₃] (CFCs poke holes -> UV hits skin)\n' +
        '   Heat    <--- [CO₂/CH₄ Blanket] (Traps outgoing heat -> Warming!)\n' +
        '   ---------------- Earth Surface (Nigeria) ----------------',
      description:
        'Ozone depletion lets harmful UV IN from space; global warming traps outgoing infrared heat from escaping back TO space.',
    },
    workedExamples: [
      {
        problem: 'Explain why cutting down a large tropical rainforest accelerates global warming.',
        steps: [
          'Living trees absorb CO₂ from the air during photosynthesis.',
          'Cutting and burning trees releases stored carbon back as CO₂ and removes future carbon absorption.',
          'Higher CO₂ traps more heat in the atmosphere.',
        ],
        answer: 'It removes natural CO₂ absorbers and releases extra heat-trapping CO₂ into air.',
      },
      {
        problem: 'A student writes: "CO₂ causes the hole in the ozone layer." Correct this statement.',
        steps: [
          'Identify the culprit for ozone depletion: CFCs.',
          'Identify the role of CO₂: greenhouse gas causing global warming.',
        ],
        answer: 'CFCs destroy the ozone layer; CO₂ drives global warming by trapping infrared heat.',
      },
      {
        problem: 'Give two ways coastal Nigerian cities could face danger from global warming.',
        steps: [
          'Higher temperatures melt glaciers/polar ice and expand ocean water.',
          'Rising sea levels flood low-lying coastal roads, ports, and homes.',
        ],
        answer: 'Coastal flooding/erosion from rising sea levels and stronger storm surges.',
      },
    ],
    keyPoints: [
      'Ozone layer blocks UV; CFCs destroy it.',
      'Greenhouse gases (CO₂, CH₄) trap outgoing heat.',
      'Montreal Protocol banned CFCs and helped ozone recover.',
      'Rising seas threaten low-lying coastal cities.',
      'Solar power, LEDs, and tree planting fight global warming.',
    ],
    topicSummary:
      'Stratospheric ozone shields life from UV radiation and is damaged by CFCs, whereas greenhouse gases like CO₂ and methane trap heat to drive global warming. Clean energy, CFC-free appliances, and forest protection safeguard our shared planet.',
    practiceQuestions: [
      {question: '1. What does the ozone layer protect Earth from?', answer: 'Harmful ultraviolet (UV) radiation from the sun.'},
      {question: '2. Name two human sources of CFCs.', answer: 'Older refrigerators, air-conditioner coolants, and aerosol spray cans.'},
      {question: '3. List three greenhouse gases.', answer: 'Carbon(IV) oxide (CO₂), methane (CH₄), and nitrous oxide (N₂O) (also water vapour).'},
      {question: '4. Give two health dangers of ozone depletion.', answer: 'Skin cancer, sunburn, and eye cataracts.'},
      {question: '5. State two consequences of global warming in West Africa.', answer: 'Unpredictable rainfall/droughts hurting crops and rising sea levels flooding coastal areas.'},
      {question: '6. Mention two everyday habits that cut your personal CO₂ emissions.', answer: 'Switching off unused lights/using LEDs, planting trees, using solar lamps, or walking/using public transit.'},
    ],
  },
  {
    id: 'jss3-basic-science-t1-s5',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'basic-science',
    order: 6,
    title: 'Drug Abuse & Addiction Impacts',
    summary:
      'Distinguish legal medicine use from drug abuse, recognise effects on the brain and society, and practise refusal skills.',
    readMinutes: 10,
    notes: [
      'A drug is any chemical substance altering body or brain function when taken.',
      'Drug abuse means taking unprescribed, excessive, or illegal drugs causing harm.',
      'Addiction creates physical/mental craving where users cannot stop easily despite damage.',
      'Peer pressure, curiosity, and stress are triggers—strong refusal skills and NAFDAC/NDLEA laws protect youth.',
    ],
    introduction:
      'Doctors prescribe antibiotics, painkillers, and malaria tablets to save millions of lives. Yet misusing codeine syrup, tramadol, cannabis, alcohol, or fake street pills ruins young brains, breaks families, and causes fatal accidents. Knowing facts about drug abuse protects your health and your future.',
    definitions: [
      {term: 'Drug', meaning: 'Any chemical substance (natural or synthetic) that changes how the body or mind works.'},
      {term: 'Drug abuse', meaning: 'Using illegal substances or taking medical drugs without a doctor’s prescription or correct dosage.'},
      {term: 'Addiction (Dependence)', meaning: 'Compulsive craving for a drug despite serious harm to health, studies, and relationships.'},
      {term: 'Self-medication', meaning: 'Buying and taking medicines based on guesswork instead of medical advice.'},
    ],
    formulas: [
      {label: 'Safe medicine rule', expression: 'Right Drug + Right Dose + Right Time + Doctor’s Prescription', notes: 'Never share leftover antibiotics or take street pills.'},
    ],
    sections: [
      {
        heading: 'Commonly Abused Substances & Effects',
        paragraphs: [
          'Different drugs distort brain signalling differently—some slow reflexes dangerously, others trigger paranoia, heart failure, or lifelong organ damage.',
        ],
        bullets: [
          'Depressants (alcohol, sleeping pills): slow reaction times, slurred speech, liver disease, road crashes.',
          'Stimulants (cocaine, amphetamines, excessive caffeine): fast heart rate, anxiety, insomnia, heart attack.',
          'Hallucinogens / Cannabis: memory loss, poor school focus, hallucinations, mental illness risk.',
          'Abused opioids (unprescribed tramadol/codeine): breathing failure, fatal overdose, severe addiction.',
          'Tobacco/Nicotine: lung cancer, stained teeth, blocked arteries.',
        ],
      },
      {
        heading: 'Prevention, Agencies & Refusal Skills',
        paragraphs: [
          'Staying drug-free begins with firm boundaries, healthy hobbies (sports, music, coding, reading), and supportive adults.',
        ],
        bullets: [
          'Say NO firmly and plainly, change the subject, or walk away from risky hangouts.',
          'NAFDAC regulates safe quality food/medicines; NDLEA fights illegal drug trafficking and abuse in Nigeria.',
          'Addiction is treatable—tell a trusted parent, school counsellor, or doctor early for rehabilitation.',
        ],
      },
    ],
    typesList: [
      {name: 'Stimulants', description: 'Speed up the nervous system temporarily.', example: 'Nicotine, cocaine, methamphetamine'},
      {name: 'Depressants', description: 'Slow brain activity and body reflexes.', example: 'Alcohol, sedatives'},
      {name: 'Opioids / Painkillers', description: 'Strong pain relievers dangerous without prescription.', example: 'Unprescribed tramadol, codeine'},
    ],
    characteristics: [
      'Tolerance develops: body demands larger doses for the same effect, raising overdose risk.',
      'Withdrawal causes painful shaking, sweating, nausea, and depression when stopping.',
      'Abuse drops academic grades, ruins friendships, and raises crime/accident risk.',
    ],
    advantages: [
      'Strictly prescribed legitimate medicines cure infections, control pain, and save lives.',
    ],
    disadvantages: [
      'Permanent liver, lung, kidney, and brain damage.',
      'High risk of HIV/hepatitis from shared unsterile needles.',
      'Family trauma, school dropout, imprisonment, and fatal overdose.',
    ],
    table: {
      title: 'Responsible Drug Use vs Drug Abuse',
      headers: ['Factor', 'Proper Medical Use', 'Drug Abuse'],
      rows: [
        ['Who decides', 'Qualified doctor / pharmacist', 'Self-guess, peers, or street seller'],
        ['Dosage', 'Measured exact dose & duration', 'Excessive, random, or prolonged'],
        ['Outcome', 'Restores health safely', 'Addiction, organ damage, social harm'],
      ],
    },
    diagram: {
      title: 'How to Handle Peer Pressure (S.T.O.P.)',
      ascii:
        '  [S] Say NO firmly -> [T] Tell why briefly -> [O] Offer safe activity -> [P] Pull away if pushed',
      description:
        'Confident short refusal keeps friendships safe—real friends never pressure you into harming your brain or breaking the law.',
    },
    workedExamples: [
      {
        problem: 'Explain why taking half a friend’s leftover malaria or antibiotic medicine is dangerous.',
        steps: [
          'Different illnesses need exact drugs and dosages.',
          'Incomplete antibiotic doses let resistant super-bacteria survive.',
          'Expired or mismatched pills can cause toxic reactions.',
        ],
        answer: 'It risks wrong treatment, side effects, and dangerous antibiotic resistance.',
      },
      {
        problem: 'Distinguish NAFDAC from NDLEA in Nigeria.',
        steps: [
          'NAFDAC verifies safety and quality of food, cosmetics, and legal medicines.',
          'NDLEA prevents illegal narcotic trafficking, abuse, and supports rehabilitation.',
        ],
        answer: 'NAFDAC checks quality of legal food/drugs; NDLEA enforces laws against illicit drugs.',
      },
      {
        problem: 'Give two warning signs that a young person may be falling into drug addiction.',
        steps: [
          'Sudden drop in school performance, secretiveness, bloodshot eyes, mood swings, missing money.',
        ],
        answer: 'Sudden academic decline, severe mood swings, secrecy, or borrowing/stealing money for substances.',
      },
    ],
    keyPoints: [
      'Always follow a doctor’s prescription and complete doses.',
      'Tolerance drives users toward fatal overdoses.',
      'Peer pressure is easier to defeat with planned refusal skills.',
      'NAFDAC ensures safe legal medicines; NDLEA fights illegal drugs.',
      'Help and rehabilitation work—seek trusted adults early.',
    ],
    topicSummary:
      'Drugs heal only when prescribed and dosed correctly. Abusing alcohol, tobacco, cannabis, or unprescribed opioids causes addiction, organ damage, and social harm—making healthy hobbies, firm refusal skills, and NAFDAC/NDLEA awareness essential.',
    practiceQuestions: [
      {question: '1. Define drug abuse.', answer: 'Using illegal substances or taking medical drugs without a doctor’s prescription or recommended dosage.'},
      {question: '2. Name two Nigerian agencies fighting fake and illicit drugs.', answer: 'NAFDAC and NDLEA.'},
      {question: '3. Give three harmful effects of drug abuse on students.', answer: 'Poor memory/grades, organ or brain damage, addiction, risky accidents, or expulsion/arrest.'},
      {question: '4. What is self-medication?', answer: 'Choosing and taking drugs on your own without consulting a qualified doctor or pharmacist.'},
      {question: '5. State two healthy ways youths can avoid peer pressure.', answer: 'Join positive clubs/sports, choose supportive friends, and practise saying NO firmly.'},
      {question: '6. Explain why sharing injection needles spreads severe diseases.', answer: 'Infected blood residue transfers deadly viruses like HIV and hepatitis directly into the next person’s bloodstream.'},
    ],
  },
  {
    id: 'jss3-basic-science-t1-s6',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'basic-science',
    order: 7,
    title: 'Resources from Living Things',
    summary:
      'Explore economic plant and animal resources across Nigeria—food, timber, cash crops, medicines, fibres, hides, and sustainable harvesting.',
    readMinutes: 10,
    notes: [
      'Living resources come from plants (crops, timber, herbs) and animals (meat, milk, leather, honey).',
      'They are renewable when harvested responsibly and replanted/restocked.',
      'Cash crops (cocoa, rubber, oil palm, groundnut, cotton) earn foreign exchange and raw materials.',
      'Conservation ensures forests, fish stocks, and wildlife survive for future Nigerians.',
    ],
    introduction:
      'From cocoa beans turning into chocolate and cotton fabrics woven in Kano to timber furniture, palm oil, leather shoes, and dairy milk, Nigeria’s economy and daily meals depend heavily on living biological resources. Using them wisely keeps farms and forests productive forever.',
    definitions: [
      {term: 'Cash crop', meaning: 'Crop grown mainly for sale, industrial processing, or export rather than family meals.'},
      {term: 'Food crop', meaning: 'Crop grown primarily for human consumption (yam, cassava, maize, rice, beans).'},
      {term: 'Renewable resource', meaning: 'A resource that naturally regrows or reproduces when managed sustainably.'},
      {term: 'Conservation', meaning: 'Wise use and protection of natural living resources to prevent extinction or depletion.'},
    ],
    formulas: [
      {label: 'Sustainable yield rule', expression: 'Harvest rate ≤ Regrowth / Replanting rate', notes: 'Prevents deforestation and overfishing.'},
    ],
    sections: [
      {
        heading: 'Plant Resources & Their Nigerian Examples',
        paragraphs: [
          'Plants provide food, building materials, clothing fibres, natural drugs, and industrial oils.',
        ],
        bullets: [
          'Food crops: cassava (garri/fufu), yam, maize, sorghum, millet, rice, plantain, beans.',
          'Cash & industrial crops: cocoa (Southwest), oil palm (South/Southeast), rubber (Edo/Delta), groundnuts & cotton (North).',
          'Timber & paper: iroko, mahogany, obeche, teak.',
          'Medicines & dyes: neem (dogonyaro), aloe vera, bitter leaf, kola nut, indigo dye.',
        ],
      },
      {
        heading: 'Animal Resources & Conservation',
        paragraphs: [
          'Livestock, poultry, bees, and aquatic life supply dense protein, clothing leather, organic manure, and industrial inputs.',
        ],
        bullets: [
          'Food: beef, goat meat, chicken, eggs, fish, snail, milk, honey.',
          'Industrial materials: hides & skins (leather bags/shoes from Kano), wool, bone meal, beeswax.',
          'Farm helpers: animal dung fertilizer, draught oxen for ploughing.',
        ],
      },
    ],
    typesList: [
      {name: 'Crop & Timber Resources', description: 'Plant products supplying food, wood, oil, and fibre.', example: 'Cocoa, cotton, oil palm, iroko'},
      {name: 'Livestock & Fishery', description: 'Animal products supplying protein, leather, and manure.', example: 'Cattle, poultry, catfish, bees'},
    ],
    characteristics: [
      'Living resources regenerate naturally through growth and reproduction.',
      'Over-exploitation (overfishing, illegal logging) can turn renewable resources extinct.',
      'Processing raw crops locally adds far higher value and creates Nigerian jobs.',
    ],
    advantages: [
      'Provides daily nutrition, medicine, shelter, and rural employment.',
      'Sustainable agro-processing diversifies the economy beyond crude oil.',
    ],
    disadvantages: [
      'Unregulated logging wipes out rare timber species and wildlife habitats.',
      'Pesticide runoff and oil spills poison fisheries.',
    ],
    table: {
      title: 'Major Nigerian Living Resources',
      headers: ['Category', 'Examples', 'Derived Products'],
      rows: [
        ['Cash crops', 'Cocoa, oil palm, rubber', 'Chocolate, soap/palm oil, tyres'],
        ['Fibres', 'Cotton, sisal, jute', 'Clothes, ropes, sacks'],
        ['Timber', 'Iroko, mahogany, teak', 'Furniture, doors, roofing'],
        ['Animals', 'Cattle, goats, fish, bees', 'Meat, milk, leather, honey'],
      ],
    },
    diagram: {
      title: 'Value Chain from Living Resource to Market',
      ascii:
        '  [Plant/Animal Farm] -> [Local Processing] -> [Finished Goods] -> [Jobs + Income]\n' +
        '    (e.g., oil palm)        (oil mill)         (soap/cooking oil)',
      description:
        'Processing raw cocoa, palm fruit, or leather inside Nigeria multiplies economic value compared to exporting raw unrefined produce.',
    },
    workedExamples: [
      {
        problem: 'Explain why cutting two timber trees should be matched by planting at least two seedlings.',
        steps: [
          'Hardwood trees like iroko take decades to mature.',
          'Without replanting, forests disappear permanently, causing erosion and lost timber income.',
        ],
        answer: 'Replanting maintains forest cover, protects soil, and keeps timber renewable for future generations.',
      },
      {
        problem: 'Distinguish a food crop from a cash crop with one Nigerian example each.',
        steps: [
          'Food crop feeds households directly (e.g., yam or cassava).',
          'Cash crop is grown mainly for sale/export or factory input (e.g., cocoa or rubber).',
        ],
        answer: 'Food crop: yam/cassava; Cash crop: cocoa/rubber.',
      },
      {
        problem: 'Give two ways animal waste benefits plant farming.',
        steps: [
          'Decomposed manure supplies nitrogen, phosphorus, and humus.',
          'It improves soil water holding without burning chemical runoff.',
        ],
        answer: 'Acts as organic manure restoring nutrients and improving soil texture.',
      },
    ],
    keyPoints: [
      'Living resources are renewable ONLY if harvested sustainably.',
      'Food crops feed citizens; cash crops power industry and exports.',
      'Cotton/sisal yield fibres; cattle hides yield leather.',
      'Local processing creates far more jobs than raw exports.',
      'Replanting trees and protecting breeding fish preserve resources.',
    ],
    topicSummary:
      'Nigeria’s diverse plants and animals yield food, cash crops, timber, fibres, leather, and medicines. Replanting forests, protecting fisheries, and processing goods locally turn living resources into lasting prosperity.',
    practiceQuestions: [
      {question: '1. Define a cash crop and give two Nigerian examples.', answer: 'A crop grown mainly for sale, export, or industrial processing. Examples: cocoa, rubber, oil palm, cotton, groundnuts.'},
      {question: '2. Name two valuable timber trees found in Nigerian forests.', answer: 'Iroko, mahogany, obeche, or teak.'},
      {question: '3. List three useful products obtained from cattle.', answer: 'Meat (beef), milk, leather (hides/skins), and manure.'},
      {question: '4. What is conservation of living resources?', answer: 'Wise management and protection of plants and animals so they continue regenerating without running out.'},
      {question: '5. Give one plant source used traditionally as medicine in Nigeria.', answer: 'Neem (dogonyaro), aloe vera, or bitter leaf.'},
      {question: '6. State one danger of overfishing rivers with fine-mesh nets.', answer: 'It traps baby fish before they grow and reproduce, collapsing future fish stocks.'},
    ],
  },
  {
    id: 'jss3-basic-science-t1-s7',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'basic-science',
    order: 8,
    title: 'Resources from Non-Living Things',
    summary:
      'Identify key non-living mineral and rock resources across Nigeria—solid minerals, crude oil, natural gas, limestone, and sustainable mining.',
    readMinutes: 10,
    notes: [
      'Non-living resources come from rocks, minerals, fossil fuels, soil, air, and water.',
      'Most mineral ores and fossil fuels are non-renewable—once extracted, they do not regrow in human lifetimes.',
      'Nigeria holds crude oil & gas (Niger Delta), coal (Enugu), tin (Jos), limestone (Ewekoro/Obajana), iron ore (Itakpe).',
      'Responsible mining restores land and avoids water/air pollution.',
    ],
    introduction:
      'Every cement wall, aluminium window, tin can, steel bridge, glass bottle, and tank of petrol began underground as a non-living mineral resource. Nigeria sits atop remarkable mineral wealth beyond crude oil—understanding where these resources lie and why they must be managed wisely shapes national development.',
    definitions: [
      {term: 'Solid mineral', meaning: 'Naturally occurring inorganic rock or ore dug from the Earth (e.g., limestone, tin, gold, coal).'},
      {term: 'Non-renewable resource', meaning: 'A finite resource formed over millions of years that cannot be replaced once consumed.'},
      {term: 'Crude oil (Petroleum)', meaning: 'Dark thick liquid mixture of hydrocarbons pumped from underground rock reservoirs.'},
      {term: 'Metallurgy', meaning: 'Science of extracting metals from their ores and refining them into useful alloys.'},
    ],
    formulas: [
      {label: 'Conservation rule', expression: 'Reduce + Recycle Metals = Longer Mineral Supply', notes: 'Recycling scrap iron/aluminium saves ore and energy.'},
    ],
    sections: [
      {
        heading: 'Key Mineral Deposits Across Nigeria',
        paragraphs: [
          'Different geological rock formations hold distinct valuable minerals across all six geopolitical zones.',
        ],
        bullets: [
          'Crude oil & natural gas: Niger Delta (Rivers, Bayelsa, Delta, Akwa Ibom).',
          'Coal: Enugu and Benue (fuel and coke).',
          'Limestone: Ogun (Ewekoro), Kogi (Obajana), Cross River (cement manufacturing).',
          'Tin & columbite: Plateau (Jos).',
          'Iron ore: Kogi (Itakpe / Ajaokuta steel corridor).',
          'Gold & marble: Osun, Zamfara, Kogi, Edo.',
          'Granite, sand, gravel & clay: widely quarried for roads, bricks, and pottery.',
        ],
      },
      {
        heading: 'Sustainable Mining & Recycling',
        paragraphs: [
          'Careless artisanal mining leaves open flooded pits, poisons wells with lead/mercury, and ruins farmland. Environmental rules keep mineral wealth safe.',
        ],
        bullets: [
          'Refill and replant abandoned mine pits (land reclamation).',
          'Wear protective masks, gloves, and helmets inside quarries.',
          'Recycle scrap metal, glass bottles, and aluminium cans aggressively.',
        ],
      },
    ],
    typesList: [
      {name: 'Metallic Minerals', description: 'Refined into strong metals and electronics.', example: 'Iron ore, tin, gold, lead-zinc'},
      {name: 'Non-Metallic Minerals', description: 'Used in building, pottery, glass, and fertilizers.', example: 'Limestone, clay, granite, silica sand'},
      {name: 'Energy Fuels', description: 'Burned for electricity, transport, and industry.', example: 'Crude oil, natural gas, coal'},
    ],
    characteristics: [
      'Non-renewable: finite quantities formed over millions of years.',
      'Exporting refined steel/cement earns far more than shipping raw ore.',
      'Quarry dust and toxic tailings require strict safety controls.',
    ],
    advantages: [
      'Powers transport, construction, manufacturing, and export revenue.',
      'Limestone builds strong cement roads, bridges, and modern housing.',
    ],
    disadvantages: [
      'Over-dependence on crude oil exposes the economy to oil price swings.',
      'Illegal mining causes lead poisoning, pit collapses, and polluted streams.',
    ],
    table: {
      title: 'Notable Nigerian Non-Living Resources',
      headers: ['Mineral', 'Main Locations', 'Primary Use'],
      rows: [
        ['Crude oil & gas', 'Niger Delta', 'Petrol, diesel, LPG, plastics, power'],
        ['Limestone', 'Ewekoro, Obajana, Calabar', 'Cement, mortar, quicklime'],
        ['Iron ore', 'Itakpe (Kogi)', 'Steel bars, bridges, machinery'],
        ['Tin & columbite', 'Jos (Plateau)', 'Tin-plating, electronics alloys'],
        ['Coal', 'Enugu, Benue', 'Fuel, coke, electricity'],
        ['Clay & Silica sand', 'Nationwide', 'Bricks, ceramics, glass bottles'],
      ],
    },
    diagram: {
      title: 'Sustainable Mineral Lifecycle',
      ascii:
        '  [Survey & Safe Mining] -> [Refining & Manufacturing] -> [Use]\n' +
        '            |                                               |\n' +
        '    [Reclaim & Replant]                              [Recycle Scrap!]',
      description:
        'Responsible extraction pairs land restoration after mining with aggressive recycling of steel, aluminium, and glass after use.',
    },
    workedExamples: [
      {
        problem: 'Explain why recycling aluminium beverage cans helps conserve non-living mineral resources.',
        steps: [
          'Bauxite ore is finite and non-renewable.',
          'Recycling scrap aluminium reuses existing metal and saves ~95% of extraction electricity.',
        ],
        answer: 'It stretches finite bauxite reserves and cuts mining damage and energy use.',
      },
      {
        problem: 'Match limestone, iron ore, and silica sand to cement, glass, and steel.',
        steps: [
          'Limestone → cement; Iron ore → steel; Silica sand → glass.',
        ],
        answer: 'Limestone = cement; Iron ore = steel; Silica sand = glass.',
      },
      {
        problem: 'State two dangers of unregulated artisanal gold or lead mining.',
        steps: [
          'Toxic heavy metals wash into drinking water, poisoning children.',
          'Unbraced tunnels collapse and open pits breed mosquitoes.',
        ],
        answer: 'Heavy metal poisoning (e.g., lead), pit collapses, and polluted rivers.',
      },
    ],
    keyPoints: [
      'Non-living mineral resources are mostly non-renewable.',
      'Know Nigerian locations: Enugu coal, Jos tin, Itakpe iron, Niger Delta oil, Ewekoro/Obajana limestone.',
      'Solid minerals diversify jobs and revenue beyond oil.',
      'Land reclamation restores old quarry and mining pits.',
      'Recycling metals and glass saves ores and energy.',
    ],
    topicSummary:
      'Non-living mineral resources—including crude oil, limestone, iron ore, tin, coal, clay, and sand—power construction and industry across Nigeria. Because most are finite and non-renewable, safe mining, land reclamation, and metal/glass recycling are vital.',
    practiceQuestions: [
      {question: '1. Why are crude oil and coal called non-renewable resources?', answer: 'They took millions of years to form underground and cannot be replaced once used up.'},
      {question: '2. Name the Nigerian state famous for tin and columbite mining.', answer: 'Plateau State (Jos).'},
      {question: '3. Which mineral is the main raw material for cement?', answer: 'Limestone (calcium carbonate).'},
      {question: '4. Give two uses of clay and silica sand.', answer: 'Clay: bricks, tiles, pottery. Silica sand: glass bottles, windows, concrete.'},
      {question: '5. State two environmental problems caused by careless mining.', answer: 'Polluted water/heavy-metal poisoning, eroded open pits, habitat loss, or dust pollution.'},
      {question: '6. Mention one practical way to make finite mineral resources last longer.', answer: 'Recycling scrap metals and glass, reducing waste, and shifting energy to renewables.'},
    ],
  },
];
