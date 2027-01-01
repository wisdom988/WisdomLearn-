import type {LessonTopic} from '../../types';

export const BIO_JSS2_T3_TOPICS: LessonTopic[] = [
  {
    id: 'jss2-biology-t3-s1',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'biology',
    order: 1,
    title: 'Asexual vs Sexual Reproduction',
    summary: 'Comparing single-parent cloning (binary fission, budding, cassava stems, yam tubers) with two-parent gamete fusion producing genetic variation.',
    readMinutes: 11,
    notes: [
      '**Asexual reproduction**: **1 parent**, **NO gametes**, offspring are **genetically identical clones** (fast!).',
      '**Sexual reproduction**: **2 parents**, **male + female gametes fuse (fertilization)** → **genetic variation**!',
      'Nigerian vegetative farming uses **cassava stem cuttings, yam tubers, onion bulbs, and ginger rhizomes**.',
    ],
    introduction:
      'Plant a piece of **cassava stem** and an exact twin grows quickly without a single seed — yet plant **maize grains** and each cob mixes traits from both parent stalks! Life uses **both strategies** to survive and adapt.',
    definitions: [
      {term: 'Asexual Reproduction', meaning: 'Producing offspring from **one parent alone** without gametes; offspring are identical (**clones**).'},
      {term: 'Sexual Reproduction', meaning: 'Fusion of **male and female gametes (fertilization)** to form a **zygote** with mixed traits.'},
      {term: 'Vegetative Propagation', meaning: 'Asexual plant reproduction using **stems, roots, bulbs, tubers, or leaves**.'},
    ],
    formulas: [
      {label: 'Sexual Fusion Equation', expression: 'Sperm/Pollen (n)  +  Egg/Ovum (n)  --(Fertilization)-->  Zygote (2n)', notes: 'Half chromosomes from **each parent** creates unique offspring!'},
    ],
    sections: [
      {
        heading: 'Common Asexual Methods in Nature & Farming',
        paragraphs: [
          '**Binary fission** splits bacteria/Amoeba cleanly in half. **Budding** grows baby yeast/Hydra off the parent side. **Vegetative propagation** lets Nigerian farmers multiply sweet cassava, yams, plantains (**suckers**), and sweet potatoes reliably keeping prize traits!',
        ],
      },
      {
        heading: 'Why Variation Saves Species',
        paragraphs: [
          'If a new disease strikes a field of identical asexual clones, **every single plant can die together**! Genetic variation from **sexual reproduction** means some individuals resist disease and survive to rebuild the species.',
        ],
      },
    ],
    typesList: [
      {name: 'Binary Fission / Budding', description: 'Microbes and simple animals split or bud.', example: 'Amoeba, bacteria, yeast, Hydra.'},
      {name: 'Vegetative Propagation', description: 'Cuttings, tubers, bulbs, rhizomes, suckers.', example: 'Cassava, yam, onion, ginger, banana.'},
      {name: 'Sexual Reproduction', description: 'Gametes fuse to form diverse offspring.', example: 'Humans, goats, maize, mango trees.'},
    ],
    characteristics: [
      'Asexual = **fast, energy-saving, zero variation**.',
      'Sexual = **slower, needs two parents/gametes, rich variation**.',
      'Both ensure continuity of life (**prevent extinction**).',
    ],
    advantages: [
      'Farmers use asexual cuttings to preserve high-yielding, sweet cassava and yam varieties quickly.',
    ],
    disadvantages: [
      'Zero variation leaves clonal crops vulnerable to wiping out by one single pest or blight.',
    ],
    table: {
      title: 'Asexual vs Sexual Reproduction',
      headers: ['Feature', 'Asexual', 'Sexual'],
      rows: [
        ['Number of parents', '1', '2 (usually)'],
        ['Gametes & fertilization', 'No', 'Yes'],
        ['Offspring traits', 'Identical (clones)', 'Varied (mixed DNA)'],
        ['Speed', 'Fast', 'Slower'],
        ['Examples', 'Cassava stem, Amoeba, yeast', 'Maize, humans, fish, beans'],
      ],
    },
    diagram: {
      title: 'Clonal Split vs Gamete Fusion',
      ascii:
        '   ASEXUAL:   [Parent]  -->  [Clone] + [Clone]   (100% identical!)\n' +
        '   SEXUAL:    [Male (n)] + [Female (n)] --> [Zygote (2n)]  (Varied!)',
      description: 'Side-by-side comparison showing single-parent splitting into identical clones versus two gametes fusing into a varied zygote.',
    },
    workedExamples: [
      {
        problem: 'Explain why a farmer plants yam setts (pieces of tuber) instead of waiting for yam seeds.',
        steps: [
          'Yam setts reproduce **asexually (vegetative propagation)**.',
          'They sprout faster and guarantee the exact same good size/taste as the parent yam.',
        ],
        answer: 'Faster growth and guaranteed exact parent crop quality.',
      },
    ],
    keyPoints: [
      '**Asexual**: 1 parent, no gametes, **clones** (fast, no variation).',
      '**Sexual**: 2 parents, **gamete fusion → zygote**, **variation**.',
      'Local vegetative examples: **cassava stem, yam tuber, onion bulb, banana sucker**.',
      'Variation protects species against **new diseases & climate shifts**.',
    ],
    topicSummary: 'Asexual reproduction multiplies identical clones rapidly from one parent (widely used in Nigerian farming), whereas sexual reproduction fuses gametes to produce variation vital for long-term survival.',
    practiceQuestions: [
      {question: 'State three differences between sexual and asexual reproduction.', answer: 'Asexual uses 1 parent, no gametes, and gives identical clones; sexual uses 2 parents, fuses gametes, and creates genetic variation.'},
      {question: 'Define vegetative propagation and give two Nigerian crop examples.', answer: 'Asexual plant growth from vegetative organs (stems/tubers/bulbs), e.g., cassava cuttings and yam tubers (or banana suckers).'},
      {question: 'What is a zygote?', answer: 'The first cell formed when a male gamete fuses with a female gamete during fertilization.'},
      {question: 'Name the asexual method used by Amoeba and by yeast.', answer: 'Amoeba: binary fission; Yeast: budding.'},
      {question: 'Why is genetic variation helpful to a species?', answer: 'It increases the chance that some individuals survive disease outbreaks or environmental changes.'},
      {question: 'Give one risk of growing only genetically identical crop clones.', answer: 'A single pest or disease that kills one plant can wipe out the entire farm.'},
    ],
  },
  {
    id: 'jss2-biology-t3-s2',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'biology',
    order: 2,
    title: 'Pollination, Fertilization & Seed Dispersal',
    summary: 'Flower parts (stamen/carpel), insect vs wind pollination adaptations, pollen tube fertilization, fruit vs seed, and four dispersal agents.',
    readMinutes: 12,
    notes: [
      '**Pollination** = transfer of **pollen** from **anther → stigma** (self or cross; insect or wind).',
      '**Fertilization** = fusion of **pollen nucleus + ovule** inside the **ovary** → **ovule = SEED**, **ovary = FRUIT**!',
      'Four dispersal agents: **Wind, Animals, Water, Explosive self-dispersal** (cuts overcrowding!).',
    ],
    introduction:
      'Every sweet **mango**, bursting **okra pod**, floating **coconut**, and burr stuck to your socks is a brilliant seed-travel machine built right after **pollination and fertilization**!',
    definitions: [
      {term: 'Pollination', meaning: 'Transfer of **pollen grains** from male **anther** to female **stigma**.'},
      {term: 'Fertilization', meaning: 'Fusion of male gamete (from pollen tube) with female egg inside the **ovule**.'},
      {term: 'Seed Dispersal', meaning: 'Scattering seeds **away from the parent plant** to prevent crowding and competition.'},
    ],
    formulas: [
      {label: 'Post-Fertilization Fate', expression: 'Ovary  --->  FRUIT     |     Ovule  --->  SEED', notes: 'Petals, sepals, and stamens **wither and drop off** after fertilization!'},
    ],
    sections: [
      {
        heading: 'Insect-Pollinated vs Wind-Pollinated Flowers',
        paragraphs: [
          '**Insect-pollinated** (hibiscus, pride of Barbados) advertise with **bright petals, sweet nectar, scent, and sticky heavy pollen**. **Wind-pollinated** (maize, grasses) stay **dull/small**, dangle **long feathery stigmas**, and release clouds of **tiny light pollen**!',
        ],
      },
      {
        heading: 'Why Seeds Must Travel Far From Home',
        paragraphs: [
          'If every mango dropped straight under its mother tree, seedlings would fight for **sunlight, water, soil minerals, and space** — dispersal spreads crops across wide habitats!',
        ],
      },
    ],
    typesList: [
      {name: 'Wind Dispersal', description: 'Lightweight wings or hairy parachutes.', example: 'Tridax, silk-cotton, dandelion.'},
      {name: 'Animal Dispersal', description: 'Sweet juicy fruits (eaten) OR sticky hooks/burrs.', example: 'Mango, guava, tomato; love-grass burr.'},
      {name: 'Water & Explosive', description: 'Fibrous floating husks OR drying springy pods.', example: 'Coconut (water); oil-bean/okra/balsam (explosive).'},
    ],
    characteristics: [
      '**Stamen (male)** = anther + filament; **Carpel/Pistil (female)** = stigma + style + ovary.',
      '**Cross-pollination** boosts genetic variation more than self-pollination.',
      'Fruits protect seeds and assist dispersal.',
    ],
    advantages: [
      'Cross-pollination produces hardier seeds; dispersal colonises fresh soils and cuts competition.',
    ],
    disadvantages: [
      'Pesticides kill bees and butterflies, threatening fruit and crop pollination.',
    ],
    table: {
      title: 'Insect vs Wind-Pollinated Flowers',
      headers: ['Feature', 'Insect-Pollinated', 'Wind-Pollinated'],
      rows: [
        ['Petals', 'Large, bright, colourful', 'Small, dull/greenish or absent'],
        ['Scent & Nectar', 'Present (attracts bees)', 'Absent'],
        ['Pollen grains', 'Sticky, spiny, fewer', 'Smooth, light, millions'],
        ['Stigma', 'Sticky, inside flower', 'Feathery, hangs outside'],
      ],
    },
    diagram: {
      title: 'Simplified Flower Reproductive Parts',
      ascii:
        '            [Anther] ---> pollen ---> [Stigma]\n' +
        '               |                         |\n' +
        '           Filament                    Style\n' +
        '                                    (  Ovary  ) -> becomes FRUIT\n' +
        '                                      [ovule]   -> becomes SEED',
      description: 'Flower cross-section tracing pollen transfer from male anther to female stigma and down into ovary/ovule.',
    },
    workedExamples: [
      {
        problem: 'Match each seed to its dispersal method: (a) coconut, (b) Tridax (fluffy hair), (c) mango, (d) dry exploding bean pod.',
        steps: [
          'Match physical adaptation to carrying agent.',
        ],
        answer: '(a) **Water** (fibrous float); (b) **Wind** (parachute); (c) **Animal** (juicy edible fruit); (d) **Explosive** (self-dispersal).',
      },
    ],
    keyPoints: [
      '**Pollination**: anther → stigma; **Fertilization**: pollen + ovule.',
      '**Ovary → Fruit**; **Ovule → Seed**.',
      'Bright/scented/nectar = **insect**; dull/feathery/light pollen = **wind**.',
      'Dispersal agents (**wind, animal, water, explosive**) cut **overcrowding & competition**.',
    ],
    topicSummary: 'Flowering reproduction moves pollen from anther to stigma (pollination), fuses gametes inside ovules (fertilization) to build fruits and seeds, and scatters offspring widely via wind, animals, water, or bursting pods.',
    practiceQuestions: [
      {question: 'Define pollination.', answer: 'The transfer of pollen grains from the anther of a flower to the stigma.'},
      {question: 'After fertilization, what do the ovary and ovule become?', answer: 'The ovary becomes the fruit; the ovule becomes the seed.'},
      {question: 'State two features of wind-pollinated flowers.', answer: 'Small dull petals (no nectar/scent), feathery exposed stigmas, and lots of light smooth pollen.'},
      {question: 'Why is seed dispersal essential for plants?', answer: 'It reduces overcrowding and competition for sunlight, water, minerals, and space, helping colonisation.'},
      {question: 'How is a coconut fruit adapted for water dispersal?', answer: 'It has a thick fibrous husk trapping air so it floats across rivers and oceans, plus a waterproof outer coat.'},
      {question: 'Name the male and female reproductive whorls of a flower.', answer: 'Male: stamen (anther + filament); Female: carpel/pistil (stigma, style, ovary).'},
    ],
  },
  {
    id: 'jss2-biology-t3-s3',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'biology',
    order: 3,
    title: 'Germination Conditions Lab',
    summary: 'Seed anatomy (testa, cotyledon, plumule, radicle), the WOW conditions (Water, Oxygen, Warmth), epigeal vs hypogeal germination, and controlled test tubes.',
    readMinutes: 11,
    notes: [
      '**Germination** = awakening of a dormant seed into a young seedling.',
      '**Three MUST-have conditions (WOW!)**: **Water (moisture), Oxygen (respiration), Warmth (suitable temp)**.',
      'Light is **NOT** needed for most seeds to sprout — the seed already carries stored **food in cotyledons/endosperm**!',
    ],
    introduction:
      'Drop dry bean seeds into a plastic bottle with **zero water** and they sleep quietly for years! Add just **water, air, and gentle warmth** — and out bursts a tiny **radicle (root)** followed by green leaves!',
    definitions: [
      {term: 'Radicle & Plumule', meaning: '**Radicle** grows down into the **root**; **Plumule** grows up into the **shoot & leaves**.'},
      {term: 'Cotyledon', meaning: 'Food-storing seed leaf feeding the embryo until green leaves make food.'},
      {term: 'Epigeal vs Hypogeal', meaning: '**Epigeal**: cotyledons rise **ABOVE** soil (beans); **Hypogeal**: cotyledons stay **BELOW** soil (maize).'},
    ],
    formulas: [
      {label: 'Three Conditions Code', expression: 'W - O - W  =  Water  +  Oxygen  +  Warmth', notes: 'Light is **only required AFTER** green leaves emerge to start photosynthesis!'},
    ],
    sections: [
      {
        heading: 'Classic 4-Tube Germination Lab Setup',
        paragraphs: [
          '**Tube A (Control — all 3)**: damp cotton + air + room temp → **GERMINATES ✓**. **Tube B (No water)**: dry cotton + air + warm → **NO**. **Tube C (No oxygen)**: boiled cooled water + **oil seal** (blocks air!) → **NO**. **Tube D (No warmth)**: damp cotton inside **fridge (~4 °C)** → **NO**!',
        ],
      },
      {
        heading: 'Why Oil Seals Tube C',
        paragraphs: [
          'Boiling drives dissolved oxygen out of water; floating a **thin layer of oil** on top stops fresh air from re-dissolving into the water!',
        ],
      },
    ],
    typesList: [
      {name: 'Epigeal Germination', description: 'Cotyledons lifted **above soil**.', example: 'Cowpea/beans, groundnut, mango.'},
      {name: 'Hypogeal Germination', description: 'Cotyledons stay **underground**.', example: 'Maize, rice, wheat, coconut.'},
    ],
    characteristics: [
      '**Testa** (seed coat) softens with water, then splits.',
      '**Radicle** always emerges **first** to anchor and drink water.',
      'Waterlogged soil lacks **oxygen**, causing planted seeds to **rot** instead of sprouting!',
    ],
    advantages: [
      'Knowing WOW conditions helps farmers store dry grain safely and plant at optimal rainy onset.',
    ],
    disadvantages: [
      'Damp warm granaries trigger premature sprouting and fungal aflatoxin spoilage.',
    ],
    table: {
      title: '4-Tube Germination Experiment Results',
      headers: ['Tube', 'Water', 'Oxygen', 'Warmth', 'Result'],
      rows: [
        ['A (Control)', 'Yes', 'Yes', 'Yes', '**Germinates ✓**'],
        ['B (Dry)', '**No**', 'Yes', 'Yes', 'Does NOT germinate'],
        ['C (Boiled + oil)', 'Yes', '**No**', 'Yes', 'Does NOT germinate'],
        ['D (Fridge)', 'Yes', 'Yes', '**No**', 'Does NOT germinate'],
      ],
    },
    diagram: {
      title: 'Bean Seed Structure (Opened)',
      ascii:
        '       .----------------.\n' +
        '      /   (Testa coat)   \\\n' +
        '     |  (Plumule -> shoot)|  [ Cotyledon: ]\n' +
        '     |  (Radicle -> root) |  [ food store ]\n' +
        '      \\__________________/',
      description: 'Internal dicot bean seed diagram marking testa, food-storing cotyledon, plumule, and radicle.',
    },
    workedExamples: [
      {
        problem: 'Explain why a farmer keeps harvested maize grains completely dry inside cool airy silos.',
        steps: [
          'Seeds need **water, oxygen, and warmth** to germinate.',
          'Removing **moisture** keeps seeds safely dormant and stops mould/rot.',
        ],
        answer: 'Dry storage denies **water**, preventing premature germination and fungal decay.',
      },
    ],
    keyPoints: [
      'Conditions (**WOW**): **Water, Oxygen, Warmth** (light NOT needed to sprout!).',
      '**Radicle** → root (emerges first!); **Plumule** → shoot.',
      '**Epigeal** (beans): cotyledons rise above soil; **Hypogeal** (maize): stay below.',
      'Control tube has **all 3 conditions**; each test tube removes **exactly one**.',
    ],
    topicSummary: 'Controlled four-tube experiments prove seeds require Water, Oxygen, and Warmth (not light) to split the testa, push out the radicle first, and grow via epigeal or hypogeal germination.',
    practiceQuestions: [
      {question: 'Name the three essential conditions required for seed germination.', answer: 'Water (moisture), oxygen (air), and suitable warmth (temperature).'},
      {question: 'Is sunlight required for bean seeds to begin germinating? Explain.', answer: 'No — the embryo uses stored food inside the cotyledons until green leaves appear above ground.'},
      {question: 'Which part of the embryo emerges first during germination?', answer: 'The radicle (young root).'},
      {question: 'Why is a layer of oil poured onto boiled water in Tube C?', answer: 'To prevent oxygen from the air from dissolving back into the water.'},
      {question: 'Distinguish between epigeal and hypogeal germination with one example each.', answer: 'Epigeal lifts cotyledons above soil (e.g., beans); hypogeal keeps cotyledons below soil (e.g., maize).'},
      {question: 'State the role of the testa and the cotyledon.', answer: 'Testa protects the embryo; cotyledon stores food to nourish the sprouting seedling.'},
    ],
  },
  {
    id: 'jss2-biology-t3-s4',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'biology',
    order: 4,
    title: 'Ecosystems & Biotic/Abiotic Factors',
    summary: 'Ecological hierarchy (organism -> population -> community -> ecosystem -> biosphere), biotic vs abiotic factors, habitats, niches, and food webs.',
    readMinutes: 12,
    notes: [
      '**Ecosystem** = **living community (biotic)** interacting with **non-living environment (abiotic)** in one area.',
      '**Biotic**: plants, animals, microbes, predators, disease. **Abiotic**: light, water, temp, soil pH, wind, air.',
      'Levels: **Organism → Population → Community → Ecosystem → Biosphere**.',
    ],
    introduction:
      'Step beside a quiet Nigerian **pond**, **mangrove swamp**, or **Guinea savannah**! Tadpoles, lilies, mosquitoes, sunlight, muddy soil, and oxygen levels all pull together in one tightly linked living web called an **ecosystem**.',
    definitions: [
      {term: 'Ecosystem', meaning: 'Self-sustaining system of **biotic (living)** organisms interacting with **abiotic (non-living)** surroundings.'},
      {term: 'Population vs Community', meaning: '**Population** = one species in an area; **Community** = ALL different species living together.'},
      {term: 'Habitat & Niche', meaning: '**Habitat** = where an organism lives (*address*); **Niche** = its exact role/job (*profession*).'},
    ],
    formulas: [
      {label: 'Ecological Hierarchy', expression: 'Individual -> Population -> Community -> Ecosystem -> Biosphere', notes: 'Add **abiotic factors** to a *community* and you get an **ecosystem**!'},
    ],
    sections: [
      {
        heading: 'How One Change Ripples Through an Ecosystem',
        paragraphs: [
          'If drought (**abiotic**) dries a pond, frogs lose breeding pools (**habitat**), tadpoles die, mosquito populations explode, and herons starve or fly away — proving every biotic and abiotic factor connects!',
        ],
      },
      {
        heading: 'Producers, Consumers & Decomposers',
        paragraphs: [
          '**Producers** (green plants/algae) trap sunlight. **Consumers** (herbivores, carnivores, omnivores) eat other organisms. **Decomposers** (fungi, bacteria) recycle dead waste cleanly back into **soil minerals**!',
        ],
      },
    ],
    typesList: [
      {name: 'Biotic Factors (Living)', description: 'Producers, herbivores, predators, parasites, decomposers.', example: 'Grasshoppers eating maize; hawks hunting lizards.'},
      {name: 'Abiotic Factors (Non-Living)', description: 'Light, rainfall, temperature, wind, soil pH, salinity.', example: 'Heavy rainfall raising River Benue level.'},
      {name: 'Nigerian Biomes', description: 'Mangrove, Rainforest, Guinea/Sudan/Sahel Savannah.', example: 'Distinct plants adapted to rainfall gradient.'},
    ],
    characteristics: [
      'Energy flows **one-way** (Sun → Producers → Consumers → heat loss).',
      'Matter/nutrients **recycle continuously** via **decomposers**.',
      'Only **~10%** of energy passes to the next trophic level!',
    ],
    advantages: [
      'Balanced ecosystems deliver clean air, fresh water, crop pollination, and timber/fisheries.',
    ],
    disadvantages: [
      'Deforestation, oil spills, and overfishing break food webs and cause extinctions.',
    ],
    table: {
      title: 'Biotic vs Abiotic Factors',
      headers: ['Category', 'Meaning', 'Examples'],
      rows: [
        ['Biotic', 'Living components & interactions', 'Trees, insects, predators, bacteria, competition'],
        ['Abiotic', 'Non-living physical/chemical factors', 'Sunlight, water, temperature, wind, soil pH, O₂'],
      ],
    },
    diagram: {
      title: 'Energy Flow & Nutrient Recycling in an Ecosystem',
      ascii:
        '   [ SUN ] --> [ Producers ] --> [ Herbivores ] --> [ Carnivores ]\n' +
        '                     ^                  |                 |\n' +
        '                     +---- Nutrients <-- [ Decomposers ] <+',
      description: 'Ecosystem loop illustrating one-way sunlight energy flowing through trophic levels and decomposers returning minerals to producers.',
    },
    workedExamples: [
      {
        problem: 'In a savannah grassland, sort into biotic and abiotic: lions, rainfall, acacia trees, soil pH, termites, wind.',
        steps: [
          'Living = biotic; non-living = abiotic.',
        ],
        answer: 'Biotic: **lions, acacia trees, termites**. Abiotic: **rainfall, soil pH, wind**.',
      },
    ],
    keyPoints: [
      'Hierarchy: **Individual → Population → Community → Ecosystem → Biosphere**.',
      '**Biotic** = living; **Abiotic** = non-living (light, water, temp, soil, air).',
      '**Decomposers** (fungi/bacteria) recycle nutrients back to plants.',
      '**Habitat** = home; **Niche** = role/job.',
    ],
    topicSummary: 'Ecosystems bind living communities (producers, consumers, decomposers) with non-living abiotic conditions — driving one-way solar energy flow and continuous nutrient recycling.',
    practiceQuestions: [
      {question: 'Define an ecosystem.', answer: 'A community of living (biotic) organisms interacting with their non-living (abiotic) environment in a given area.'},
      {question: 'Give three examples each of biotic and abiotic factors.', answer: 'Biotic: plants, predators, bacteria. Abiotic: sunlight, temperature, water (or soil pH, wind).'},
      {question: 'Distinguish between a population and a community.', answer: 'A population is members of ONE species in an area; a community is ALL different populations living together.'},
      {question: 'What is the vital role of decomposers in an ecosystem?', answer: 'They break down dead organisms and wastes, returning mineral nutrients to the soil for producers.'},
      {question: 'Differentiate between habitat and ecological niche.', answer: 'Habitat is where an organism lives; niche is its functional role/mode of life in the ecosystem.'},
      {question: 'Order: Ecosystem, Individual, Community, Population.', answer: 'Individual → Population → Community → Ecosystem.'},
    ],
  },
  {
    id: 'jss2-biology-t3-s5',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'biology',
    order: 5,
    title: 'Symbiosis (Mutualism, Parasitism)',
    summary: 'Three close ecological associations: mutualism (+/+), commensalism (+/0), and parasitism (+/−), plus predation and competition.',
    readMinutes: 11,
    notes: [
      '**Symbiosis** = close long-term living association between **two different species**.',
      '**Mutualism (+ / +)**: **BOTH benefit** (*cowpea root + Rhizobium*, *cattle egret + cow*).',
      '**Commensalism (+ / 0)**: one benefits, other **unaffected** (*fern/orchid on tree*). **Parasitism (+ / −)**: parasite benefits, **host is harmed** (*tapeworm, tick, mistletoe*).',
    ],
    introduction:
      'Watch a white **cattle egret** perched boldly on a grazing cow’s back, snapping up ticks while the cow sighs happily! Nature is packed with clever partnerships — some win-win, some neutral, and some sneaky freeloaders!',
    definitions: [
      {term: 'Mutualism', meaning: 'Association where **BOTH partners gain** clearly (**+ / +**).'},
      {term: 'Commensalism', meaning: 'Association where **one gains** and the other is **neither helped nor harmed** (**+ / 0**).'},
      {term: 'Parasitism', meaning: 'One organism (**parasite**) lives on/in a **host**, obtaining food while **harming the host** (**+ / −**).'},
    ],
    formulas: [
      {label: 'Symbol Cheat-Sheet', expression: 'Mutualism (+, +)   |   Commensalism (+, 0)   |   Parasitism (+, −)', notes: 'A smart parasite rarely kills its host quickly — or it loses its home & food!'},
    ],
    sections: [
      {
        heading: 'Nitrogen-Fixing Bacteria & Farmers’ Best Friend',
        paragraphs: [
          'Inside little bumps (**root nodules**) on **cowpea, soya, and groundnut roots**, ***Rhizobium* bacteria** turn nitrogen gas into usable soil nitrates (**fertiliser!**) while the plant gives bacteria sugars and shelter — pure **mutualism**!',
        ],
      },
      {
        heading: 'Ectoparasites vs Endoparasites',
        paragraphs: [
          '**Ectoparasites** live *outside* the host’s body (**ticks, lice, fleas, leeches, mistletoe** on trees). **Endoparasites** live *inside* the host (**tapeworm, roundworm, *Plasmodium***).',
        ],
      },
    ],
    typesList: [
      {name: 'Mutualism (+/+)', description: 'Both partners win.', example: 'Bees & flowers; *Rhizobium* & legume roots; lichen.'},
      {name: 'Commensalism (+/0)', description: 'One gains, one neutral.', example: 'Epiphytic fern on palm trunk; remora fish & shark.'},
      {name: 'Parasitism (+/−)', description: 'Parasite gains, host suffers.', example: 'Tapeworm in gut; tick on dog; dodder on bush.'},
    ],
    characteristics: [
      '**Lichen** = classic mutualism between **fungus + algae**.',
      'Symbiotic pairs live **close together** long-term.',
      '**Predation** (lion hunting zebra) kills prey immediately — distinct from parasitism.',
    ],
    advantages: [
      'Mutualistic *Rhizobium* enriches Nigerian soil naturally, cutting chemical fertiliser bills.',
    ],
    disadvantages: [
      'Parasites cause malnutrition, anaemia, stunted livestock, and serious human disease.',
    ],
    table: {
      title: 'Comparing Ecological Associations',
      headers: ['Association', 'Species A', 'Species B', 'Classic Example'],
      rows: [
        ['Mutualism', '+ (benefits)', '+ (benefits)', 'Bee & flower; *Rhizobium* & bean root'],
        ['Commensalism', '+ (benefits)', '0 (unaffected)', 'Fern/orchid on tree branch; remora & shark'],
        ['Parasitism', '+ (parasite)', '− (host harmed)', 'Tapeworm in human gut; tick on cattle'],
        ['Predation', '+ (predator)', '− (prey killed)', 'Hawk catching chick'],
      ],
    },
    diagram: {
      title: 'Quick Sign Matrix of Symbiosis',
      ascii:
        '   MUTUALISM:     [ A: + ] <=====> [ B: + ]   (Both win!)\n' +
        '   COMMENSALISM:  [ A: + ] <-----> [ B: 0 ]   (B unaffected)\n' +
        '   PARASITISM:    [ A: + ] <-----> [ B: - ]   (B harmed!)',
      description: 'Sign-coded interaction pairs highlighting win-win, win-neutral, and win-lose ecological associations.',
    },
    workedExamples: [
      {
        problem: 'Classify each pair: (a) lichen (algae + fungus), (b) mistletoe drawing sap from a cocoa tree, (c) remora fish hitching a ride beneath a shark.',
        steps: [
          '(a) Algae makes food; fungus shelters & supplies water → +/+.',
          '(b) Mistletoe steals water/nutrients, weakening cocoa tree → +/−.',
          '(c) Remora gets free transport & scraps; shark unaffected → +/0.',
        ],
        answer: '(a) **Mutualism**; (b) **Parasitism**; (c) **Commensalism**.',
      },
    ],
    keyPoints: [
      '**Mutualism (+/+)**, **Commensalism (+/0)**, **Parasitism (+/−)**.',
      '***Rhizobium* + legume roots** = natural nitrogen fertiliser (mutualism).',
      '**Ectoparasites** live outside (ticks/lice); **endoparasites** live inside (tapeworm).',
      'Cook pork/beef well and wash greens to prevent **worm parasites**.',
    ],
    topicSummary: 'Symbiosis covers close multi-species partnerships: win-win mutualism (pollinators, Rhizobium), neutral commensalism (epiphytes, remora), and harmful parasitism (ectoparasites and endoparasites).',
    practiceQuestions: [
      {question: 'Define symbiosis.', answer: 'A close, long-term living association between two organisms of different species.'},
      {question: 'Give two examples of mutualism.', answer: 'Rhizobium bacteria in legume root nodules, and bees pollinating flowering plants (or lichen, cattle egret & cow).'},
      {question: 'Distinguish between commensalism and parasitism.', answer: 'In commensalism one benefits and the host is unaffected (+/0); in parasitism one benefits while harming the host (+/−).'},
      {question: 'State the difference between ectoparasites and endoparasites with one example each.', answer: 'Ectoparasites live on the outside of the host (e.g., ticks/lice); endoparasites live inside (e.g., tapeworm/roundworm).'},
      {question: 'How does *Rhizobium* help farmers growing beans or groundnuts?', answer: 'It converts atmospheric nitrogen into usable nitrates that enrich soil fertility.'},
      {question: 'Why does a tapeworm rarely kill its host immediately?', answer: 'If the host dies, the parasite loses its shelter and continuous food supply.'},
    ],
  },
  {
    id: 'jss2-biology-t3-s6',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'biology',
    order: 6,
    title: 'Nitrogen & Carbon Cycles Intro',
    summary: 'How nature endlessly recycles carbon (photosynthesis, respiration, combustion, decay) and nitrogen (fixing, nitrifying, denitrifying) to sustain life.',
    readMinutes: 12,
    notes: [
      '**Carbon cycle**: **Photosynthesis** **REMOVES CO₂** from air; **Respiration, Decay & Combustion** **RETURN CO₂**!',
      '**Nitrogen cycle**: air is **78% N₂**, unusable by plants until **nitrogen fixation** (lightning / *Rhizobium*) turns it into **nitrates (NO₃⁻)**!',
      'Deforestation + burning fossil fuels break carbon balance → **global warming**!',
    ],
    introduction:
      'Every carbon atom inside your muscles may once have been exhaled by a dinosaur or stored inside an ancient mahogany tree! Earth never buys fresh atoms — it runs brilliant **endless recycling loops** called the **carbon and nitrogen cycles**.',
    definitions: [
      {term: 'Carbon Cycle', meaning: 'Continuous movement of **carbon (mainly CO₂)** between atmosphere, plants, animals, soil, and fossil fuels.'},
      {term: 'Nitrogen Fixation', meaning: 'Converting unreactive **N₂ gas** in air into usable **nitrates** via **lightning** or ***Rhizobium* bacteria**.'},
      {term: 'Denitrification', meaning: 'Bacteria turning soil nitrates **back into N₂ gas** (favoured in waterlogged soil!).'},
    ],
    formulas: [
      {label: 'Carbon Balance Check', expression: 'Removes CO₂: Photosynthesis  |  Adds CO₂: Respiration + Decay + Combustion', notes: 'Cutting forests removes CO₂ sponges **while** burning fuels pumps extra CO₂ up!'},
    ],
    sections: [
      {
        heading: 'Four Key Steps in the Nitrogen Cycle',
        paragraphs: [
          '1. **Fixation** (lightning + *Rhizobium*) builds **nitrates**. 2. **Absorption**: plants make **proteins** eaten by animals. 3. **Decay & Nitrification**: decomposers break dead wastes → **ammonia → nitrates**. 4. **Denitrification**: returns N₂ back to the sky!',
        ],
      },
      {
        heading: 'Why Draining Waterlogged Farms Saves Soil Nitrogen',
        paragraphs: [
          'Oxygen-starved waterlogged soil boosts **denitrifying bacteria** that steal precious nitrates away into the sky as N₂ gas!',
        ],
      },
    ],
    typesList: [
      {name: 'Photosynthesis', description: 'Only major process **removing CO₂** from air.', example: 'Green forests & ocean algae.'},
      {name: 'Respiration & Combustion', description: 'Release stored carbon back as **CO₂**.', example: 'Breathing, bush burning, petrol cars.'},
      {name: 'Nitrifying Bacteria', description: 'Turn ammonia from decay → **plant-ready nitrates**.', example: 'Boosts crop leaf growth.'},
    ],
    characteristics: [
      'Both cycles depend heavily on **microbes (bacteria & fungi)**.',
      'Nitrogen is essential for building **proteins & DNA**.',
      'Carbon builds **carbohydrates, fats, proteins, and fossil fuels**.',
    ],
    advantages: [
      'Guarantees life never runs out of carbon or nitrogen atoms across millions of years.',
    ],
    disadvantages: [
      'Excess fossil-fuel burning traps heat (**greenhouse effect**); excessive fertiliser runoff causes river **algal blooms**.',
    ],
    table: {
      title: 'Carbon Cycle vs Nitrogen Cycle Summary',
      headers: ['Feature', 'Carbon Cycle', 'Nitrogen Cycle'],
      rows: [
        ['Main atmospheric gas', 'CO₂ (~0.04%)', 'N₂ (~78%)'],
        ['How plants take it in', 'Leaves (photosynthesis)', 'Roots (as **nitrates**!)'],
        ['Key microbes', 'Decomposers (decay → CO₂)', '*Rhizobium*, nitrifying, denitrifying bacteria'],
        ['Human disruption', 'Deforestation + burning fossil fuels', 'Excess synthetic fertiliser runoff'],
      ],
    },
    diagram: {
      title: 'Simplified Carbon Cycle',
      ascii:
        '               [ CO₂ in ATMOSPHERE ]\n' +
        '             /        ^        ^      \\\n' +
        '   Photosyn /   Resp. | Decay  | Burn  \\ (fossil fuels)\n' +
        '           v          |        |        |\n' +
        '      [ PLANTS ] -> [ ANIMALS ] -> [ Dead Matter ]',
      description: 'Flow loop contrasting CO₂ removal via photosynthesis against CO₂ release via respiration, decay, and fuel combustion.',
    },
    workedExamples: [
      {
        problem: 'Explain why planting trees helps slow down global warming.',
        steps: [
          'Global warming is driven by rising heat-trapping **CO₂** in air.',
          'Trees absorb **CO₂** during **photosynthesis** and lock carbon inside wood.',
        ],
        answer: 'Trees remove excess **CO₂** from the atmosphere via **photosynthesis**.',
      },
    ],
    keyPoints: [
      '**Photosynthesis removes CO₂**; **respiration, decay, combustion release CO₂**.',
      'Plants **cannot absorb N₂ gas directly** — they need **soil nitrates (NO₃⁻)**.',
      '**Lightning & *Rhizobium*** fix nitrogen into nitrates.',
      'Plants need **nitrogen** to make **proteins & chlorophyll**.',
    ],
    topicSummary: 'Carbon and nitrogen cycles endlessly circulate essential elements via photosynthesis, respiration, decay, combustion, and nitrogen-fixing/nitrifying bacteria — sustaining proteins, food webs, and climate balance.',
    practiceQuestions: [
      {question: 'Name the single major biological process that removes CO₂ from the atmosphere.', answer: 'Photosynthesis.'},
      {question: 'State three processes that return CO₂ into the atmosphere.', answer: 'Respiration, decomposition (decay), and combustion (burning fuels/wood).'},
      {question: 'Why cannot green plants directly use the 78% nitrogen gas in the air?', answer: 'N₂ gas is very unreactive; plants can only absorb nitrogen dissolved in soil as nitrates (or ammonium ions).'},
      {question: 'Give two natural ways atmospheric nitrogen becomes soil nitrates.', answer: 'Lightning storms and nitrogen-fixing bacteria (e.g., Rhizobium in legume root nodules).'},
      {question: 'Why do plants need nitrogen?', answer: 'To manufacture proteins, enzymes, DNA, and chlorophyll.'},
      {question: 'What do denitrifying bacteria do?', answer: 'They convert soil nitrates back into nitrogen gas (N₂), reducing soil fertility.'},
    ],
  },
  {
    id: 'jss2-biology-t3-s7',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'biology',
    order: 7,
    title: 'Soil Conservation & Crop Rotation',
    summary: 'Causes of soil erosion and nutrient loss, conservation tools (terracing, mulching, contour ploughing, afforestation), and 4-year Nigerian crop rotation.',
    readMinutes: 11,
    notes: [
      '**Soil conservation** protects fertile **topsoil** from **erosion, leaching, and exhaustion**.',
      'Key tools: **Mulching, Terracing, Contour ploughing, Windbreaks, Afforestation, Cover crops**.',
      '**Crop rotation**: never plant the **same crop** on the same plot every year — include a **legume (beans/groundnuts)** to restore **nitrogen**!',
    ],
    introduction:
      'It takes nature **hundreds of years** to create just **2 cm of fertile topsoil** — yet one fierce tropical downpour can wash bare unprotected farmland straight into a river gully! Smart Nigerian farmers guard soil with **mulching, terraces, and crop rotation**.',
    definitions: [
      {term: 'Soil Erosion', meaning: 'Wearing away and removal of **fertile topsoil** by **water or wind**.'},
      {term: 'Mulching', meaning: 'Covering bare soil with **dry leaves, grass, or straw** to keep moisture in and block rain splash.'},
      {term: 'Crop Rotation', meaning: 'Growing **different crop families in sequence** on the same plots year by year to sustain fertility and cut pests.'},
    ],
    formulas: [
      {label: 'Classic 4-Year Rotation Rule', expression: 'Legume (Beans) -> Deep Root (Yam/Cassava) -> Leafy/Fruit (Tomato) -> Shallow Cereal (Maize)', notes: 'Swap shallow vs deep roots + include **1 legume every cycle**!'},
    ],
    sections: [
      {
        heading: 'How to Fight Gully & Sheet Erosion',
        paragraphs: [
          'Across sloping hills, plough **across the slope (contour ploughing)** or cut flat steps (**terracing**). Plant **tree windbreaks** against Harmattan dust winds, keep soil covered with **mulch/cover crops** (sweet potato, melon), and **stop overgrazing & bush burning**!',
        ],
      },
      {
        heading: 'Four Benefits of Crop Rotation',
        paragraphs: [
          '1. **Restores soil nitrogen** (via legume nodules). 2. **Breaks pest & disease cycles** (pests starve when their favourite host vanishes!). 3. **Balances root depths** (uses nutrients at different soil levels). 4. **Cuts chemical fertiliser costs**.',
        ],
      },
    ],
    typesList: [
      {name: 'Terracing & Contouring', description: 'Slows fast rainwater running downhill.', example: 'Flat steps cut along Jos/Obudu hills.'},
      {name: 'Mulching & Cover Crops', description: 'Shields topsoil from baking sun and rain impact.', example: 'Grass mulch around yams; melon cover.'},
      {name: 'Afforestation & Windbreaks', description: 'Tree roots anchor soil and block dry wind.', example: 'Shelterbelts across northern Nigeria.'},
    ],
    characteristics: [
      'Avoid planting **maize after maize** — both drain nitrogen heavily.',
      '**Bush burning** kills helpful soil microbes, earthworms, and humus.',
      'Good humus keeps soil crumbly, dark, and spongy.',
    ],
    advantages: [
      'Sustains higher crop yields decade after decade while keeping rivers mud-free.',
    ],
    disadvantages: [
      'Poor short-term habits (overgrazing, monoculture, burning) trigger devastating gullies and famine.',
    ],
    table: {
      title: 'Sample 4-Plot Nigerian Crop Rotation Plan',
      headers: ['Plot', 'Year 1', 'Year 2', 'Year 3', 'Year 4'],
      rows: [
        ['Plot A', 'Yam', 'Maize', 'Cowpea (beans)', 'Cassava'],
        ['Plot B', 'Maize', 'Cowpea (beans)', 'Cassava', 'Yam'],
        ['Plot C', 'Cowpea (beans)', 'Cassava', 'Yam', 'Maize'],
        ['Plot D', 'Cassava', 'Yam', 'Maize', 'Cowpea (beans)'],
      ],
    },
    diagram: {
      title: 'Four-Year Rotation Cycle Wheel',
      ascii:
        '   [ 1. Yam (deep) ]  --->  [ 2. Maize (cereal) ]\n' +
        '          ^                           |\n' +
        '          |                           v\n' +
        '   [ 4. Cassava ]    <---   [ 3. Cowpea (LEGUME!) ]',
      description: 'Rotating four-stage cycle pairing deep-rooted tubers, shallow cereals, and nitrogen-fixing legumes.',
    },
    workedExamples: [
      {
        problem: 'Explain two reasons why cowpea (beans) should appear in every Nigerian crop rotation plan.',
        steps: [
          '1. Legume root nodules house ***Rhizobium* bacteria** fixing fresh **nitrogen** into soil.',
          '2. Different plant family breaks pest/disease buildup left by maize or yam.',
        ],
        answer: 'Restores soil **nitrates** (via *Rhizobium*) and **interrupts pest/disease cycles**.',
      },
    ],
    keyPoints: [
      'Guard topsoil against **erosion (water/wind)** and **leaching**.',
      'Tools: **mulching, terracing, contour ploughing, cover crops, windbreaks, afforestation**.',
      'Include a **legume (beans/groundnuts)** in every **crop rotation**!',
      'Stop **bush burning** and **overgrazing**.',
    ],
    topicSummary: 'Soil conservation protects fertile topsoil using terraces, mulching, cover crops, tree windbreaks, and legume-based crop rotation that naturally restores nitrogen and suppresses pests.',
    practiceQuestions: [
      {question: 'Define soil erosion.', answer: 'The washing or blowing away of fertile topsoil by running water or wind.'},
      {question: 'Give three methods of preventing soil erosion.', answer: 'Terracing, contour ploughing, and mulching (also afforestation, cover crops, windbreaks).'},
      {question: 'State two benefits of crop rotation.', answer: 'Maintains soil fertility (especially nitrogen) and breaks pest/disease cycles.'},
      {question: 'Why must a legume like cowpea or groundnut be included in crop rotation?', answer: 'Its root nodules contain Rhizobium bacteria that fix atmospheric nitrogen into usable soil nitrates.'},
      {question: 'What is mulching?', answer: 'Covering bare soil with dry leaves, straw, or grass to conserve moisture, reduce erosion, and add humus.'},
      {question: 'Give one harmful effect of bush burning on soil.', answer: 'It destroys organic humus and kills beneficial soil organisms like earthworms and bacteria.'},
    ],
  },
  {
    id: 'jss2-biology-t3-s8',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'biology',
    order: 8,
    title: 'Climate Change & Wildlife Protection',
    summary: 'Greenhouse effect & global warming causes/impacts in Nigeria, biodiversity value, endangered species, national parks, and everyday conservation.',
    readMinutes: 12,
    notes: [
      '**Greenhouse gases** (**CO₂, methane, nitrous oxide**) trap outgoing heat — excess causes **global warming & climate change**.',
      'Impacts: **rising heat, unpredictable floods/droughts, desertification, shrinking Lake Chad, sea-level rise**.',
      'Protect **biodiversity** via **national parks (Yankari, Cross River, Gashaka-Gumti)**, anti-poaching laws, and reforestation!',
    ],
    introduction:
      'From **shrinking Lake Chad** in the northeast to heavier **coastal flooding in Lagos** and endangered **Cross River gorillas**, **climate change and wildlife conservation** directly shape Nigeria’s future — and students are part of the solution!',
    definitions: [
      {term: 'Global Warming', meaning: 'Long-term rise in **Earth’s average temperature** driven mainly by excess human **greenhouse gases**.'},
      {term: 'Biodiversity', meaning: 'Rich **variety of living species** (plants, animals, microbes) and ecosystems on Earth.'},
      {term: 'Endangered Species', meaning: 'Species whose population is so low it risks **permanent extinction** (e.g. **Cross River gorilla, pangolin**).'},
    ],
    formulas: [
      {label: 'Human Causes -> Impacts Chain', expression: 'Fossil Fuels + Deforestation -> More CO₂ -> Heat Trapped -> Floods / Droughts / Habitat Loss', notes: 'Natural greenhouse effect keeps Earth warm — **EXCESS gases** overheat it!'},
    ],
    sections: [
      {
        heading: 'Why Wildlife & Forests Matter to Humans',
        paragraphs: [
          'Forests supply **oxygen, rainfall, herbal medicines, timber, and soil grip**. Wildlife supports **ecotourism, pollination, seed dispersal, and healthy food webs** — losing one species weakens the entire ecosystem!',
        ],
      },
      {
        heading: 'Nigeria’s Conservation Sanctuaries',
        paragraphs: [
          'Protected reserves like **Yankari Game Reserve (Bauchi)**, **Cross River National Park**, **Gashaka-Gumti (Taraba/Adamawa)**, and **Kainji Lake National Park** shield elephants, lions, gorillas, and rare birds from **poaching and logging**.',
        ],
      },
    ],
    typesList: [
      {name: 'Greenhouse Gases', description: 'CO₂ (burning fuels/trees), CH₄ (methane — livestock/landfills).', example: 'Trap outgoing infrared heat.'},
      {name: 'In-Situ Conservation', description: 'Protecting wildlife inside **natural habitats**.', example: 'National parks & game reserves.'},
      {name: 'Ex-Situ Conservation', description: 'Protecting species outside natural wild.', example: 'Zoos, botanical gardens, seed banks.'},
    ],
    characteristics: [
      '**Poaching, deforestation, bush burning, and pollution** drive extinction.',
      'Reforestation (**planting trees**) actively absorbs CO₂.',
      'Clean energy (**solar, hydro, wind**) slashes carbon emissions.',
    ],
    advantages: [
      'Conservation safeguards medicines, clean air, steady rain, food security, and ecotourism jobs.',
    ],
    disadvantages: [
      'Unchecked warming threatens Nigerian harvests, coastal cities, and irreversible species extinction.',
    ],
    table: {
      title: 'Climate Threats vs Practical Action',
      headers: ['Threat', 'Effect on Nigeria / Nature', 'Solution'],
      rows: [
        ['Excess fossil fuels', 'Rising heat, stronger floods/droughts', 'Solar/hydro power, energy saving'],
        ['Deforestation', 'Loss of CO₂ sinks, erosion, desertification', 'Tree planting & sustainable forestry'],
        ['Poaching', 'Extinction of gorillas, elephants, pangolins', 'Strict wildlife laws & park rangers'],
        ['Plastic / river waste', 'Kills fish & turtles, blocks drains', '3Rs recycling & proper disposal'],
      ],
    },
    diagram: {
      title: 'The Enhanced Greenhouse Effect',
      ascii:
        '     Sunlight IN ====>  [ EARTH ]  == heat tries to escape ==>\n' +
        '                                        X  bounced BACK!\n' +
        '         ~~~ Thick Blanket of CO₂ & Methane ~~~  (Global Warming)',
      description: 'Schematic showing incoming solar energy passing to Earth while thickened CO₂/methane traps outgoing heat.',
    },
    workedExamples: [
      {
        problem: 'Explain how cutting down rainforests BOTH worsens global warming AND endangers wildlife.',
        steps: [
          '1. Fewer trees = less **photosynthesis**, so **more CO₂** stays in air (warmer Earth!).',
          '2. Destroying trees wipes out the **habitats and food sources** of gorillas, birds, and insects.',
        ],
        answer: 'Leaves excess **CO₂** in the air (warming climate) and destroys **wildlife habitats**.',
      },
    ],
    keyPoints: [
      'Excess **CO₂ & methane** trap heat → **climate change**.',
      'Impacts: **floods, droughts, desertification, sea-level rise, habitat loss**.',
      'Protected parks: **Yankari, Cross River, Kainji Lake, Gashaka-Gumti**.',
      'Act daily: **plant trees, cut waste (3Rs), save energy, oppose poaching**.',
    ],
    topicSummary: 'Climate change driven by excess greenhouse gases and deforestation threatens harvests and habitats, while national parks, anti-poaching laws, clean energy, and tree planting safeguard Nigeria’s biodiversity.',
    practiceQuestions: [
      {question: 'Name two major greenhouse gases responsible for global warming.', answer: 'Carbon dioxide (CO₂) and methane (CH₄) (also nitrous oxide).'},
      {question: 'State two visible effects of climate change in Nigeria.', answer: 'Severe flooding, unpredictable rainfall/droughts, desertification, and shrinking water bodies like Lake Chad.'},
      {question: 'What is biodiversity?', answer: 'The variety of living organisms (plants, animals, microorganisms) and ecosystems in a region or on Earth.'},
      {question: 'Define an endangered species and give one Nigerian example.', answer: 'A species facing high risk of extinction, e.g., Cross River gorilla (or pangolin, forest elephant).'},
      {question: 'Name two national parks or game reserves in Nigeria.', answer: 'Yankari Game Reserve and Cross River National Park (also Kainji Lake, Gashaka-Gumti).'},
      {question: 'Give two actions students can take to help slow climate change.', answer: 'Plant trees, save electricity/switch off idle appliances, and apply the 3Rs to reduce waste.'},
    ],
  },
];
