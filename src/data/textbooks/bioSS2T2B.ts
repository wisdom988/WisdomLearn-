import type {LessonTopic} from '../../types';

export const BIO_SS2_T2B_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-biology-t2-s2',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'biology',
    order: 13,
    title: 'Plant Reproduction & Fruit Types',
    summary:
      'Detailed floral anatomy (whorls), double fertilization, development of fruit and seed from ovary and ovule, classification of true/false/simple/aggregate/multiple fruits, and dispersal.',
    readMinutes: 17,
    notes: [],
    introduction:
      'A bright red hibiscus blossom and a ripe juicy mango look worlds apart—yet the mango is literally the swollen bottom half of a mango flower! Once fertilization succeeds inside a flower’s ovary, petals drop off, the ovule hardens into a seed housing a tiny baby plant, and the ovary transforms into a fruit designed to scatter that seed safely to fresh soil.',
    definitions: [
      {term: 'Flower', meaning: 'The specialized reproductive shoot of flowering plants (angiosperms) containing sepals, petals, stamens, and carpels.'},
      {term: 'Stamen (Androecium)', meaning: 'The male floral organ composed of a stalk-like filament supporting a pollen-producing anther.'},
      {term: 'Carpel / Pistil (Gynoecium)', meaning: 'The female floral organ consisting of a sticky stigma, connecting style, and swollen ovary enclosing ovules.'},
      {term: 'True Fruit', meaning: 'A fruit developing strictly from the ripened ovary alone after fertilization (e.g. mango, tomato, bean pod, orange).'},
      {term: 'False Fruit (Pseudocarp)', meaning: 'A fruit formed when other floral parts—such as the fleshy receptacle or calyx—swell alongside the ovary (e.g. apple, cashew nut apple, pineapple).'},
      {term: 'Pericarp', meaning: 'The entire fruit wall developing from the ovary wall, typically layered into outer epicarp, middle mesocarp, and inner endocarp.'},
      {term: 'Double Fertilization', meaning: 'Unique angiosperm process where one sperm nucleus fuses with the egg (forming diploid embryo) and a second fuses with polar nuclei (forming triploid endosperm food).'},
      {term: 'Placentation', meaning: 'The specific pattern in which ovules are attached inside the ovary chamber (e.g. marginal, axile, parietal, free-central, basal).'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'The Four Concentric Whorls of a Complete Flower',
        paragraphs: [
          'A typical complete flower carries four rings of modified leaves seated on a swollen receptacle:',
        ],
        bullets: [
          'Calyx (Sepals): Outermost green protective ring shielding the unopened flower bud; also photosynthesizes.',
          'Corolla (Petals): Often brightly coloured and scented to advertise nectar and attract pollinating insects or birds.',
          'Androecium (Stamens): Male whorl made of filaments and bilobed anthers releasing haploid pollen grains.',
          'Gynoecium (Carpels/Pistil): Innermost female whorl containing stigma (catches pollen), style (holds stigma aloft), and ovary housing ovules.',
        ],
      },
      {
        heading: 'Major Categories of Fruits',
        paragraphs: [
          'Botanists group fruits by how many ovaries form them and whether the ripe pericarp is fleshy (succulent) or dry.',
        ],
        bullets: [
          'Simple Fleshy — Drupe: Single seed enclosed in a hard stony endocarp (mango, coconut, oil palm fruit).',
          'Simple Fleshy — Berry: Many seeds embedded inside soft juicy mesocarp & endocarp (tomato, guava, orange, pawpaw).',
          'Simple Dry Dehiscent (split open to scatter seeds): Legume/pod (cowpea, flamboyant — splits along two sutures), capsule (okra, cotton), follicle.',
          'Simple Dry Indehiscent (do NOT split open): Caryopsis/grain where seed coat fuses with pericarp (maize, rice, wheat), achene (sunflower), nut (cashew nut).',
          'Aggregate Fruit: Multiple tiny fruitlets developing from several free carpels of ONE flower (custard apple, strawberry).',
          'Multiple (Composite) Fruit: Fused mass formed from an entire cluster (inflorescence) of many separate flowers (pineapple, breadfruit).',
        ],
      },
      {
        heading: 'Seed & Fruit Dispersal Mechanisms',
        paragraphs: [
          'Scattering seeds away from the parent prevents overcrowding and intense competition for sunlight, water, and minerals.',
        ],
        bullets: [
          'Wind dispersal: Tiny light seeds, silky cotton tufts/pappus (tridax, silk cotton), or papery wings (combretum, jacaranda).',
          'Animal dispersal: Sweet edible flesh eaten & excreted intact (guava, tomato) OR hooks/spines clinging to fur and trousers (desmodium, spear grass, black jack).',
          'Water dispersal: Buoyant fibrous air-trapping husks resistant to salt decay (coconut, water lily).',
          'Explosive mechanism (Self-dispersal): Sun-dried pod walls twist unevenly and burst violently, flinging seeds metres away (flamboyant, castor oil, pride of Barbados, cowpea).',
        ],
      },
    ],
    typesList: [
      {name: 'Drupe (Fleshy)', description: 'Thin epicarp, fleshy/fibrous mesocarp, hard stony endocarp protecting ONE seed.', example: 'Mango, coconut, palm nut.'},
      {name: 'Berry (Fleshy)', description: 'Soft fleshy wall enclosing SEVERAL seeds without a stony inner pit.', example: 'Tomato, pawpaw, orange (hesperidium), guava.'},
      {name: 'Legume (Dry Dehiscent)', description: 'Dry pod splitting along both dorsal and ventral sutures when ripe.', example: 'Cowpea, soya bean, flamboyant.'},
      {name: 'Caryopsis (Dry Indehiscent)', description: 'One-seeded grain where pericarp is tightly fused to the seed coat (testa).', example: 'Maize, rice, millet, guinea corn.'},
    ],
    characteristics: [
      'After fertilization: Ovary → Fruit; Ovary wall → Pericarp; Ovule → Seed; Integuments → Seed coat (testa).',
      'Cashew is BOTH a true fruit (the curved kidney-shaped nut) AND a false fruit (the swollen juicy cashew apple/receptacle).',
      'A fruit always bears TWO scars (stalk scar + style remnant scar), whereas a seed bears only ONE scar (hilum).',
    ],
    advantages: [
      'Wide seed dispersal lowers competition among seedlings and colonizes new fertile ground.',
      'Sweet fleshy fruits reward animals to carry seeds kilometres away inside nutrient-rich droppings.',
      'Hard dry pericarps protect seeds against drought, fire, and insect chewing until rains arrive.',
    ],
    disadvantages: [
      'Many wind- and water-dispersed seeds land in barren rock, roads, or deep ocean and perish.',
      'Producing large fleshy fruits consumes substantial sugar and water resources from the mother plant.',
    ],
    table: {
      title: 'Structural Comparison: Fruit vs Seed (WAEC Practical Key)',
      headers: ['Feature', 'Fruit', 'Seed'],
      rows: [
        ['Origin after Fertilization', 'Develops from ripened ovary', 'Develops from fertilized ovule'],
        ['Number of Scars', 'TWO scars (stalk scar & style scar)', 'ONE scar only (hilum)'],
        ['Outer Covering', 'Pericarp (epicarp, mesocarp, endocarp)', 'Seed coat (testa + tegmen)'],
        ['Inside Contents', 'Contains one or more seeds', 'Contains tiny embryo + food store (cotyledon/endosperm)'],
        ['Common Examples', 'Mango, tomato, maize grain, bean pod', 'Bean, groundnut kernel, orange pip'],
      ],
    },
    diagram: {
      title: 'Longitudinal Section of a Drupe (Mango) vs Berry (Tomato)',
      ascii:
        '     DRUPE (Mango)                 BERRY (Tomato)\n' +
        '     +-----------+                 +-----------+\n' +
        '     | Epicarp   |                 | Epicarp   |\n' +
        '     | (skin)    |                 | (skin)    |\n' +
        '     | Mesocarp  |                 | o   o   o |\n' +
        '     | (flesh)   |                 |o  Soft   o|\n' +
        '     | [Endocarp]|<-stony shell    |  Juicy    |\n' +
        '     |  (1 Seed) |                 |o  Seeds  o|\n' +
        '     +-----------+                 +-----------+',
      description: 'A drupe shields one seed inside a hard stony endocarp; a berry embeds multiple seeds freely inside juicy pulp.',
    },
    workedExamples: [
      {
        problem: 'Why is a maize grain scientifically classified as a FRUIT (caryopsis) and NOT a true seed?',
        steps: [
          'Inspect a maize grain closely: it shows TWO distinct scars (where it attached to the cob and the tiny silk/style scar at the tip).',
          'Its outer wall is formed by the fused ovary wall (pericarp) and seed coat (testa).',
          'Because it developed from the whole ovary—not just the ovule—it is a single-seeded indehiscent fruit (caryopsis).',
        ],
        answer: 'A maize grain has two scars and a fused pericarp + testa developed from an entire ovary, making it a dry indehiscent fruit (caryopsis).',
      },
    ],
    keyPoints: [
      'Ovary → Fruit; Ovule → Seed; Integument → Testa.',
      'A fruit has TWO scars; a seed has ONE scar (hilum).',
      'Drupe = 1 seed in stony endocarp (mango/coconut); Berry = many seeds in soft pulp (tomato/pawpaw).',
      'Maize grain is a fruit (caryopsis), NOT a seed.',
      '4 dispersal agents: Wind (tridax), Animal (guava/desmodium), Water (coconut), Explosion (flamboyant).',
    ],
    topicSummary:
      'Flowers orchestrate sexual reproduction in angiosperms, culminating in double fertilization that converts ovules into seeds and ovaries into protective fruits. Diverse fruit architectures—drupes, berries, pods, grains, and false fruits—power dispersal by wind, water, animals, and explosive dehiscence.',
    practiceQuestions: [
      {question: 'State the post-fertilization fate of: (a) ovary, (b) ovule, (c) ovary wall, (d) petals, and (e) zygote.', answer: '(a) Fruit, (b) Seed, (c) Pericarp, (d) Wither and fall off, (e) Embryo.'},
      {question: 'State two observable differences between a fruit and a seed.', answer: 'A fruit has two scars (stalk scar & style scar) while a seed has only one (hilum); a fruit contains seed(s) inside a pericarp while a seed contains an embryo inside a testa.'},
      {question: 'Distinguish between a drupe and a berry, giving two examples of each.', answer: 'A drupe has a hard stony endocarp enclosing one seed (mango, coconut, oil palm); a berry has soft fleshy inner tissue holding multiple seeds (tomato, guava, orange, pawpaw).'},
      {question: 'Explain why cashew and pineapple are called false fruits (pseudocarps) or multiple fruits.', answer: 'In cashew, the edible juicy apple develops from the swollen receptacle rather than the ovary (the kidney nut is the true fruit); pineapple develops from an entire fused inflorescence of many flowers.'},
      {question: 'List three adaptations of seeds/fruits dispersed by wind.', answer: 'Very small/light weight, papery wing-like outgrowths (combretum), and silky hair tufts/pappus acting as parachutes (tridax, silk cotton).'},
      {question: 'Why must plants disperse seeds away from the parent plant?', answer: 'To reduce overcrowding and competition for light, water, space, and soil minerals, and to colonize fresh habitats.'},
    ],
  },
  {
    id: 'ss2-biology-t2-s3',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'biology',
    order: 14,
    title: 'Pollination Mechanisms & Seeds',
    summary:
      'Self vs cross-pollination, insect vs wind floral adaptations, germination conditions and types (epigeal vs hypogeal), seed dormancy, and viability testing.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Without bees buzzing between orange blossoms or morning breezes dusting yellow pollen across maize tassels, most of the food filling Nigerian markets would vanish overnight. Once pollen lands on a matching stigma and produces a fertile seed, that dry seed sleeps quietly in dormancy until water, oxygen, and warmth awaken its embryo to sprout.',
    definitions: [
      {term: 'Pollination', meaning: 'The transfer of mature pollen grains from the anther of a flower to the receptive stigma of the same flower or another flower of the same species.'},
      {term: 'Self-Pollination', meaning: 'Transfer of pollen from an anther to the stigma of the very same flower or another flower on the same individual plant.'},
      {term: 'Cross-Pollination', meaning: 'Transfer of pollen from the anther of a flower on one plant to the stigma of a flower on a different plant of the same species.'},
      {term: 'Entomophilous Flower', meaning: 'An insect-pollinated flower featuring bright petals, scent, nectar, and sticky spiky pollen.'},
      {term: 'Anemophilous Flower', meaning: 'A wind-pollinated flower featuring small dull petals, feathery exposed stigmas, dangling anthers, and copious smooth light pollen.'},
      {term: 'Germination', meaning: 'The awakening and growth of a dormant seed embryo into a young seedling when provided with water, oxygen, and suitable warmth.'},
      {term: 'Seed Dormancy', meaning: 'A resting survival state in which a viable seed delays germination even during briefly favourable conditions.'},
      {term: 'Viability', meaning: 'The capacity of a healthy, living seed embryo to germinate when given optimum moisture, oxygen, and warmth.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Natural Devices That Promote Cross-Pollination',
        paragraphs: [
          'Because cross-pollination boosts genetic diversity and disease resistance, many plants prevent self-pollination through smart structural and timing tricks:',
        ],
        bullets: [
          'Dichogamy: Anthers and stigmas mature at DIFFERENT times. Protandry = anthers ripen first (sunflower, okra); Protogyny = stigma ripens first (maize ears, custard apple).',
          'Unisexuality (Dioecious / Monoecious): Separate male and female flowers on the same plant (maize, pumpkin) or separate male and female trees (pawpaw, oil palm).',
          'Self-sterility (Incompatibility): Pollen landing on its own stigma fails chemically to grow a pollen tube (passion fruit, certain cocoa lines).',
          'Heterostyly / Herkogamy: Stigmas and anthers sit at different heights or separated physically so pollen cannot drop straight onto its own stigma.',
        ],
      },
      {
        heading: 'Conditions Required for Seed Germination',
        paragraphs: [
          'Three external factors are essential for almost every seed (sunlight is NOT required for most underground seeds):',
        ],
        bullets: [
          'Water (Moisture): Softens the tough testa, activates hydrolytic enzymes (amylase, protease) to digest starch/protein reserves, and drives cell expansion.',
          'Oxygen: Fuels aerobic respiration to release ATP energy needed for rapid cell division in the radicle and plumule.',
          'Suitable Temperature (Warmth): Provides optimum kinetic energy (typically 20–35°C for tropical crops) for germination enzymes to work efficiently.',
        ],
      },
      {
        heading: 'Epigeal vs Hypogeal Germination',
        paragraphs: [
          'The radicle (embryonic root) always emerges FIRST downward to anchor the seedling and soak up water before the plumule (shoot) pushes upward.',
        ],
        bullets: [
          'Epigeal Germination ("above ground"): The hypocotyl elongates and arches upward, pulling the cotyledons ABOVE the soil surface where they turn green and photosynthesize briefly (cowpea, groundnut, castor oil, melon).',
          'Hypogeal Germination ("below ground"): The epicotyl elongates straight upward while the cotyledons/endosperm remain buried BELOW the soil surface feeding the growing shoot (maize, rice, oil palm, garden pea).',
        ],
      },
    ],
    typesList: [
      {name: 'Insect-Pollinated (Entomophilous)', description: 'Showy petals, nectar guides, sweet scent, heavy sticky pollen inside flower.', example: 'Hibiscus, flamboyant, pride of Barbados, citrus.'},
      {name: 'Wind-Pollinated (Anemophilous)', description: 'Small dull petals, dangling flexible filaments, feathery stigmas, huge light dry pollen clouds.', example: 'Maize, rice, guinea grass, millet.'},
      {name: 'Epigeal Germination', description: 'Cotyledons lifted above soil by elongating hypocotyl.', example: 'Cowpea, bean, groundnut, sunflower.'},
      {name: 'Hypogeal Germination', description: 'Cotyledons stay buried underground as epicotyl extends upward.', example: 'Maize, wheat, guinea corn, pea.'},
    ],
    characteristics: [
      'During germination, dry mass initially DROPS because stored starch/fats are burned in respiration before the first green leaves photosynthesize.',
      'Light inhibits germination in some weeds/seeds or triggers tiny surface seeds (lettuce) to sprout.',
      'Long seed dormancy can be broken naturally by bushfires, animal stomach acids, heavy rains, or artificially by scarification (nicking hard coats).',
    ],
    advantages: [
      'Cross-pollination builds hybrid vigour, higher yields, and stronger resistance to crop diseases.',
      'Self-pollination guarantees reproduction even when few insects or neighbouring plants are present.',
      'Seed dormancy prevents seeds from sprouting prematurely during a brief false rain before dry Harmattan.',
    ],
    disadvantages: [
      'Wind pollination wastes immense amounts of energy producing billions of pollen grains that miss their target.',
      'Repeated self-pollination leads to inbreeding depression—weaker, smaller, disease-prone offspring.',
    ],
    table: {
      title: 'Insect-Pollinated vs Wind-Pollinated Flowers',
      headers: ['Floral Feature', 'Insect-Pollinated (Entomophilous)', 'Wind-Pollinated (Anemophilous)'],
      rows: [
        ['Petals', 'Large, brightly coloured, scented', 'Small, dull green/brown, scentless'],
        ['Nectar', 'Present (sweet reward inside base)', 'Absent'],
        ['Pollen Grains', 'Few, heavy, sticky or spiky', 'Millions, tiny, light, smooth & dry'],
        ['Anthers / Filaments', 'Short & stiff inside flower cup', 'Long flexible filaments hanging outside'],
        ['Stigma', 'Compact, sticky, enclosed inside flower', 'Large, feathery, hanging out to trap dust'],
        ['Examples', 'Hibiscus, citrus, mango, cowpea', 'Maize, rice, millet, elephant grass'],
      ],
    },
    diagram: {
      title: 'Comparison: Epigeal (Bean) vs Hypogeal (Maize) Germination',
      ascii:
        '     EPIGEAL (Cowpea/Bean)             HYPOGEAL (Maize)\n' +
        '       (Cotyledons!)                      \\  |  / (Green leaves)\n' +
        '        [===] [===]                        \\ | /\n' +
        '             | <-Hypocotyl pushes UP         | <-Epicotyl pushes UP\n' +
        '  -----------*----------- Soil    -----------*----------- Soil\n' +
        '             |                               |  [Grain stays\n' +
        '          /  |  \\ (Roots)                /   |  \\ underground]',
      description: 'In epigeal germination, the hypocotyl pulls cotyledons above ground; in hypogeal germination, food reserves stay buried below soil.',
    },
    workedExamples: [
      {
        problem: 'In a germination experiment, three sets of viable beans are placed on: (A) dry cotton wool in warmth, (B) wet cotton wool under oil seal in warmth, and (C) wet cotton wool in open air inside a fridge (4°C). Predict which set germinates and explain why.',
        steps: [
          'Set A lacks WATER (moisture) → enzymes stay dormant → NO germination.',
          'Set B lacks OXYGEN (oil blocks air) → no aerobic ATP → NO germination.',
          'Set C lacks WARMTH (4°C freezes enzyme speed) → NO germination.',
        ],
        answer: 'NONE of Sets A, B, or C will germinate because germination simultaneously requires all three essential factors: water, oxygen, and suitable warmth.',
      },
    ],
    keyPoints: [
      'Cross-pollination prevents inbreeding and yields healthier, varied offspring.',
      'Protandry (anthers first) & protogyny (stigma first) prevent self-pollination.',
      'Wind flowers: feathery stigma, dangling anthers, dull petals, NO nectar, light pollen clouds.',
      '3 essential conditions for germination: Water, Oxygen, Suitable Temperature (NOT sunlight for most seeds).',
      'Epigeal = cotyledons ABOVE soil (bean, groundnut); Hypogeal = cotyledons BELOW soil (maize, rice).',
    ],
    topicSummary:
      'Specialized floral shapes match flowers accurately to either insect couriers or sweeping wind currents, while timing barriers like dichogamy encourage beneficial cross-pollination. Once dispersed, viable seeds exit dormancy through epigeal or hypogeal germination powered by water, oxygen, and warmth.',
    practiceQuestions: [
      {question: 'State five differences between insect-pollinated and wind-pollinated flowers.', answer: 'Insect flowers have large coloured scented petals, nectar, sticky heavy pollen, enclosed anthers, and compact sticky stigmas; wind flowers have small dull scentless petals, no nectar, abundant light dry pollen, dangling anthers, and feathery protruding stigmas.'},
      {question: 'What is dichogamy? Distinguish between protandry and protogyny.', answer: 'Dichogamy is the maturation of male and female parts of a flower at different times to prevent self-pollination. In protandry, anthers mature before the stigma; in protogyny, the stigma matures before the anthers.'},
      {question: 'State the exact role of water and oxygen during seed germination.', answer: 'Water softens the seed coat, activates digestive enzymes, and transports dissolved food; oxygen supports aerobic respiration producing ATP energy for cell division and growth.'},
      {question: 'Why does the dry mass of a bean seedling temporarily drop during the first few days of germination?', answer: 'Because stored starch and fats are broken down and oxidized in respiration to release energy before the new green leaves emerge to manufacture fresh food by photosynthesis.'},
      {question: 'Give two Nigerian crop examples each of epigeal and hypogeal germination.', answer: 'Epigeal: cowpea, groundnut (or melon/bean). Hypogeal: maize, rice (or millet/guinea corn).'},
      {question: 'Suggest two ways a farmer can break dormancy in hard-coated seeds before planting.', answer: 'Scarification (lightly scratching or filing the hard seed coat) and soaking in warm water (or controlled acid treatment).'},
    ],
  },
  {
    id: 'ss2-biology-t2-s4',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'biology',
    order: 15,
    title: 'Reproductive Systems (Male & Female)',
    summary:
      'Anatomy of human male and female reproductive tracts, structure of sperm and ovum, menstrual cycle hormones (FSH, LH, oestrogen, progesterone), placenta, and family planning.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Human life begins when a microscopic swimming sperm cell fuses with a nutrient-rich egg cell inside the Fallopian tube. Over the next nine months, a single cell multiplies into trillions, sculpted inside the protective uterus and nourished through the lifeline of the placenta until birth.',
    definitions: [
      {term: 'Testis (pl. Testes)', meaning: 'The paired male gonads suspended in the scrotum that produce haploid sperm cells and the hormone testosterone.'},
      {term: 'Ovary', meaning: 'The paired female gonads located in the lower abdomen that produce mature ova (eggs) and the hormones oestrogen and progesterone.'},
      {term: 'Ovulation', meaning: 'The monthly release of a mature egg cell from a ruptured Graafian follicle in the ovary, typically around Day 14 of a 28-day cycle.'},
      {term: 'Menstruation', meaning: 'The monthly shedding of the thickened, blood-rich uterine lining (endometrium) if fertilization does not take place.'},
      {term: 'Placenta', meaning: 'The disc-shaped organ linking mother and foetus that exchanges oxygen, nutrients, antibodies, and wastes WITHOUT mixing maternal and foetal blood.'},
      {term: 'Implantation', meaning: 'The embedding of a fertilized dividing embryo (blastocyst) securely into the soft spongy wall of the uterus.'},
      {term: 'Fertilization', meaning: 'The fusion of a haploid sperm nucleus with a haploid ovum nucleus inside the Fallopian tube (oviduct) to form a diploid zygote.'},
      {term: 'Gestation Period', meaning: 'The total duration of pregnancy from conception to birth—approximately 9 months (40 weeks / 280 days) in humans.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Male & Female Reproductive Tracts',
        paragraphs: [
          'Each tract is precision-built for safe gamete production, transport, fertilization, and embryonic protection:',
        ],
        bullets: [
          'Male organs: Testes sit inside the cooler scrotum (2–3°C below body temperature for healthy sperm); epididymis stores/matures sperm; vas deferens transports sperm; seminal vesicles & prostate gland add alkaline nourishing semen fluid; urethra conducts semen or urine (never both together).',
          'Female organs: Ovaries mature egg follicles; Fallopian tubes (oviducts) catch the egg with feathery funnels and serve as the site of fertilization; Uterus (womb) stretches enormously to shelter the growing foetus; Cervix forms a strong muscular ring guarding the uterus; Vagina receives sperm and forms the birth canal.',
        ],
      },
      {
        heading: 'Hormonal Control of the 28-Day Menstrual Cycle',
        paragraphs: [
          'Four tightly timed hormones orchestrate ovulation and prepare the womb lining every month:',
        ],
        bullets: [
          'Days 1–5 (Menstruation): Low progesterone & oestrogen cause the old endometrium to shed out.',
          'Days 6–13 (Follicular / Repair Phase): Pituitary FSH stimulates follicle growth; rising OESTROGEN rebuilds the uterine wall and triggers secondary female traits.',
          'Day 14 (Ovulation): Sudden surge of pituitary LH bursts the Graafian follicle, releasing the mature egg into the oviduct.',
          'Days 15–28 (Luteal Phase): Ruptured follicle becomes the corpus luteum secreting PROGESTERONE, keeping the uterine lining thick and vascular for possible implantation. If no fertilization occurs, corpus luteum shrinks and progesterone falls.',
        ],
      },
      {
        heading: 'Placenta, Amniotic Sac & Healthy Family Planning',
        paragraphs: [
          'Inside the womb, the foetus floats inside warm amniotic fluid contained by the amnion—absorbing physical bumps and preventing dehydration.',
        ],
        bullets: [
          'Placenta transfers: From mother → foetus: O₂, glucose, amino acids, vitamins, mineral ions, antibodies. From foetus → mother: CO₂, urea. Harmful things that STILL cross: alcohol, nicotine, HIV, rubella virus, certain unprescribed drugs.',
          'Contraception & responsible spacing: Barrier (male/female condoms—also prevent STIs/HIV!), hormonal pills/injections/implants (halt ovulation), intrauterine devices (IUDs), and natural calendar/abstinence methods.',
        ],
      },
    ],
    typesList: [
      {name: 'Sperm Cell (Male Gamete)', description: 'Tiny motile cell with acrosome (enzyme cap to pierce egg), haploid nucleus, mitochondria-packed midpiece, and flagellum tail.', example: 'Millions released per ejaculation; lives ~2–3 days inside tract.'},
      {name: 'Ovum / Egg (Female Gamete)', description: 'Large spherical non-motile cell packed with yolk cytoplasm for early division.', example: 'Usually one released per month; survives ~24 hours after ovulation.'},
      {name: 'Barrier Contraceptives', description: 'Physically block sperm from reaching the egg while lowering STI transmission.', example: 'Male condom, female condom, diaphragm.'},
      {name: 'Hormonal Contraceptives', description: 'Prevent ovulation or thicken cervical mucus using synthetic oestrogen/progesterone.', example: 'Daily birth-control pill, implant, injectable.'},
    ],
    characteristics: [
      'Fertilization occurs in the UPPER part of the Fallopian tube (oviduct)—NOT inside the uterus.',
      'Maternal blood and foetal blood NEVER mix inside the placenta; exchange happens strictly across thin villi membranes by diffusion/active transport.',
      'Testes must remain slightly cooler than 37°C inside the scrotum or sperm production fails.',
      'The umbilical cord carries two umbilical arteries (deoxygenated foetal blood TO placenta) and one umbilical vein (oxygenated rich blood TO foetus).',
    ],
    advantages: [
      'Internal fertilization and placental protection dramatically protect human babies from predators, temperature swings, and dehydration.',
      'Maternal antibodies transferred across the placenta and colostrum shield newborns during their vulnerable first months.',
      'Family planning empowers healthier spacing of pregnancies, reducing maternal and infant mortality.',
    ],
    disadvantages: [
      'Long gestation places significant nutritional, calcium, and iron demands on the mother.',
      'Alcohol, smoking, unprescribed medicines, and STIs (HIV, syphilis, gonorrhoea) can harm or infect the unborn child across the placenta or birth canal.',
    ],
    table: {
      title: 'Comparison: Human Sperm Cell vs Human Ovum (Egg)',
      headers: ['Feature', 'Sperm Cell', 'Ovum (Egg Cell)'],
      rows: [
        ['Size', 'Microscopic (smallest human cell)', 'Very large (largest human cell — visible pinpoint)'],
        ['Shape & Motility', 'Tadpole-shaped; actively swims with tail', 'Spherical; non-motile (swept by oviduct cilia)'],
        ['Food Reserve', 'Virtually none', 'Rich yolk droplets in cytoplasm'],
        ['Numbers Produced', 'Millions per day continuously after puberty', 'Usually ONE mature egg per month'],
        ['Chromosome Content', '23 chromosomes (X or Y)', '23 chromosomes (always X)'],
      ],
    },
    diagram: {
      title: 'Summary of the 28-Day Human Menstrual Cycle',
      ascii:
        '  Day:    1----5     6----------13    [14]    15--------------28\n' +
        '  Event:  Period     Womb thickens  OVULATION Corpus luteum\n' +
        '          (shed)     (Oestrogen ^)   (LH ^)   (Progesterone ^)\n' +
        '                                    [Fertile window: ~Days 11-16]',
      description: 'FSH grows the follicle, Oestrogen repairs the uterus, the LH spike triggers ovulation on Day 14, and Progesterone sustains the thickened lining.',
    },
    workedExamples: [
      {
        problem: 'Explain TWO dangerous consequences if maternal blood (say blood group A) were allowed to mix directly with foetal blood (say blood group B) inside the placenta.',
        steps: [
          'The mother’s much higher arterial blood pressure would burst the tiny, fragile capillaries of the developing embryo.',
          'Incompatible blood groups would trigger severe antigen-antibody agglutination (clotting), killing the foetus.',
        ],
        answer: 'Direct blood mixing would rupture delicate foetal capillaries from high maternal blood pressure and trigger fatal blood agglutination if blood groups differ.',
      },
    ],
    keyPoints: [
      'Scrotum keeps testes 2–3°C cooler than 37°C so viable sperm form.',
      'Fertilization happens in the OVIDUCT (Fallopian tube); implantation happens in the UTERUS.',
      'LH spike triggers ovulation (~Day 14); Progesterone sustains pregnancy.',
      'Mother’s blood and baby’s blood NEVER mix inside the placenta.',
      'Condoms are the only common contraceptive method that also shields strongly against HIV/STIs.',
    ],
    topicSummary:
      'Human reproduction relies on specialized male and female tracts producing haploid gametes, regulated monthly by FSH, LH, oestrogen, and progesterone. After fertilization in the oviduct and implantation in the uterus, the placenta and amniotic sac nurture and shield the embryo across 40 weeks of gestation.',
    practiceQuestions: [
      {question: 'Why are human testes located outside the abdominal cavity inside the scrotum?', answer: 'Healthy sperm production requires a temperature roughly 2–3°C cooler than internal body temperature (37°C).'},
      {question: 'State the exact site of: (a) fertilization, (b) implantation, and (c) ovulation in females.', answer: '(a) Fallopian tube (oviduct), (b) Uterine wall (endometrium), (c) Ovary.'},
      {question: 'Name the four major hormones of the menstrual cycle and state one role of each.', answer: 'FSH (stimulates egg follicle maturation), Oestrogen (rebuilds uterine lining), LH (triggers ovulation on Day 14), and Progesterone (maintains thickened uterine wall for pregnancy).'},
      {question: 'List four useful substances and two waste substances exchanged across the placenta.', answer: 'Useful (mother→foetus): oxygen, glucose, amino acids, antibodies/vitamins/minerals. Wastes (foetus→mother): carbon dioxide and urea.'},
      {question: 'State two roles of amniotic fluid surrounding the developing foetus.', answer: 'Absorbs mechanical shocks protecting the foetus from bumps, allows gentle movement for muscle development, maintains even temperature, and prevents dehydration.'},
      {question: 'Explain why male and female condoms offer a major advantage over oral contraceptive pills for public health.', answer: 'Unlike pills which prevent pregnancy only, condoms also act as a physical barrier reducing transmission of sexually transmitted infections including HIV.'},
    ],
  },
  {
    id: 'ss2-biology-t2-s5',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'biology',
    order: 16,
    title: 'Agricultural Ecology & Soil Testing',
    summary:
      'Agricultural systems affecting ecosystems (shifting cultivation, crop rotation, monoculture), effects of bush burning/overgrazing, soil pH testing, humus, water-holding capacity, and NPK tests.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every time a farmer clears woodland, burns dry stubble, sprays herbicide, or rotates beans with maize, they reshape an entire food web and alter soil chemistry beneath their boots. Smart agricultural ecology blends simple laboratory soil tests—checking acidity, air content, water retention, and organic humus—with sustainable farming that feeds Nigeria without ruining the land.',
    definitions: [
      {term: 'Agricultural Ecology', meaning: 'The study of interactions among crop plants, farm animals, soil organisms, pests, climate, and human farming practices.'},
      {term: 'Soil pH', meaning: 'A chemical measure (scale 0–14) showing how acidic (<7), neutral (7), or alkaline (>7) a soil solution is—strongly affecting nutrient availability.'},
      {term: 'Humus', meaning: 'Dark, spongy, decayed organic matter produced by bacteria and fungi that cements soil particles, locks in water, and supplies slow-release minerals.'},
      {term: 'Crop Rotation', meaning: 'Planting different crop families sequentially on the same plot across seasons (including legumes) to replenish nitrogen and break pest cycles.'},
      {term: 'Monoculture', meaning: 'Growing a single crop species continuously across a huge area—easy to harvest by machine, yet highly vulnerable to pests and soil exhaustion.'},
      {term: 'Water-Holding Capacity', meaning: 'The maximum quantity of water a given volume of soil can absorb and retain against gravity after draining freely.'},
      {term: 'Leaching', meaning: 'The downward washing of dissolved soil nitrates and minerals below root depth by heavy tropical rainwater.'},
      {term: 'Nitrogen Fixation', meaning: 'Conversion of inert atmospheric nitrogen gas (N₂) into plant-usable nitrates by Rhizobium bacteria inside legume root nodules or lightning.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Farming Practices & Their Ecological Impacts',
        paragraphs: [
          'Different farming practices either strengthen soil biodiversity or strip it bare:',
        ],
        bullets: [
          'Bush burning: Destroys dry weeds fast and releases temporary alkaline wood ash (potash)—BUT kills earthworms, soil microbes, and seeds, burns up organic humus, exposes topsoil to erosion, and emits smoke.',
          'Overgrazing: Packs cattle hooves tightly (soil compaction), strips grass roots, triggers dust storms, sheet/gully erosion, and desertification.',
          'Crop rotation (e.g. Yam → Maize → Cowpea → Cassava): Legumes (cowpea/groundnut) replenish soil nitrates via Rhizobium; alternating deep- and shallow-rooted crops shares minerals fairly and starves host-specific pests.',
          'Excessive pesticides/fertilizers: Kills beneficial bees and ladybirds, builds resistant pests, washes nitrates into rivers causing eutrophication (algal blooms and fish kills).',
        ],
      },
      {
        heading: 'Practical Laboratory Soil Tests (WAEC Core Experiments)',
        paragraphs: [
          'Simple glass-jar and funnel tests reveal whether soil can sustain healthy crops:',
        ],
        bullets: [
          'Soil pH test: Shake soil sample in distilled water, settle, test clear filtrate with universal indicator paper or pH meter. Acidic soils (pH < 5.5) are corrected by adding agricultural lime (CaCO₃/CaO).',
          'Percentage of Humus: Weigh dry soil (M₁), heat red-hot over Bunsen burner until smoke stops (burns off organic matter), cool in desiccator, re-weigh (M₂). % Humus = [(M₁ − M₂) ÷ M₁] × 100.',
          'Water-holding capacity & drainage: Pour equal measured water (e.g. 100 cm³) through 50 g each of dry sandy, loamy, and clay soil packed in cotton-plugged funnels. Clay retains the MOST water (slowest drainage); sand drains FASTEST (lowest retention); loam balances both.',
          'Soil air percentage: Mix known volume of soil + known volume of water in a measuring cylinder; trapped air escapes as bubbles, so (V_soil + V_water − V_final) equals soil air volume.',
        ],
      },
    ],
    typesList: [
      {name: 'Sandy Soil', description: 'Large gritty particles, huge pore spaces, fast drainage, dries quickly, warms fast, poor nutrients.', example: 'Coastal beaches & semi-arid northern plains.'},
      {name: 'Clay Soil', description: 'Microscopic sticky particles, tiny pores, waterlogs easily, poor aeration, high mineral reserve.', example: 'Swampy fadama valleys & brick-making pits.'},
      {name: 'Loamy Soil', description: 'Ideal balanced blend (~40% sand, 40% silt, 20% clay) enriched with abundant humus.', example: 'Prime garden soil for yam, tomato, and maize.'},
      {name: 'Shifting Cultivation', description: 'Clearing land, farming 2–3 years, then leaving it fallow for years to naturally regrow fertility.', example: 'Traditional low-density farming (fails under high population).'},
    ],
    characteristics: [
      'Most tropical crops thrive best in slightly acidic to neutral soil (pH 6.0 – 7.0).',
      'Earthworms aerate soil with burrows, mix subsoil upward, and pull rotting leaves down to enrich humus.',
      'Acidic soil locks up phosphorus and iron so plants show yellow leaves (chlorosis) despite fertilizer being present.',
    ],
    advantages: [
      'Regular soil testing prevents wasting money applying the wrong fertilizer or excessive lime.',
      'Crop rotation and organic mulching suppress weeds, lock in soil moisture, and protect earthworm populations.',
    ],
    disadvantages: [
      'Continuous tillage & monoculture break down crumb structure, accelerating erosion and pest outbreaks.',
      'Repeated bush burning steadily turns lush savanna into sterile hardpan laterite crust.',
    ],
    causes: [
      'Heavy tropical rainfall dissolving basic calcium/magnesium ions drives natural soil acidity.',
      'Ammonium sulphate fertilizer applied year after year increases soil acidity.',
      'Deforestation and cattle trampling strip vegetation cover and compact pores.',
    ],
    effects: [
      'Stunted yellow crops, poor root branching, and lower harvests on strongly acidic or compacted soils.',
      'Eutrophication and contaminated drinking wells from fertilizer runoff.',
    ],
    table: {
      title: 'Comparison of Soil Texture & Laboratory Test Behaviour',
      headers: ['Soil Test Property', 'Sandy Soil', 'Loamy Soil (Best)', 'Clay Soil'],
      rows: [
        ['Particle Size', 'Large (0.05 – 2.0 mm)', 'Balanced mixture + humus', 'Very tiny (< 0.002 mm)'],
        ['Drainage Speed', 'Very rapid (excessive)', 'Moderate & well-balanced', 'Very slow (waterlogs)'],
        ['Water Retention', 'Poor / Low', 'Good (available to roots)', 'Very high (often stagnant)'],
        ['Air Content (Aeration)', 'High', 'Good for root respiration', 'Low (risk of root rot)'],
        ['Feel When Wet', 'Gritty, falls apart', 'Crumbly, holds gentle ball', 'Smooth, sticky, rolls ribbons'],
      ],
    },
    diagram: {
      title: 'Laboratory Setup: Measuring Soil Humus by Ignition',
      ascii:
        '     [Crucible + Dry Soil (M1)]   -->   Heat red-hot (Bunsen)\n' +
        '                                         (burns organic humus)\n' +
        '     Cool in desiccator -> Re-weigh [Ash/Mineral Soil (M2)]\n' +
        '     % Humus = ((M1 - M2) / M1) x 100%',
      description: 'Heating oven-dried soil to redness oxidizes organic humus into CO₂ and steam; the lost mass divided by original dry mass gives humus percentage.',
    },
    workedExamples: [
      {
        problem: 'In a soil laboratory test, 40.0 g of oven-dried garden loam was heated red-hot until constant weight. After cooling in a desiccator, the mass fell to 35.2 g. Calculate the percentage of humus in the sample.',
        steps: [
          'Mass of dry soil before ignition (M₁) = 40.0 g',
          'Mass of soil after burning off humus (M₂) = 35.2 g',
          'Mass of humus lost = 40.0 − 35.2 = 4.8 g',
          '% Humus = (4.8 ÷ 40.0) × 100% = 12.0%',
        ],
        answer: 'The garden loam contains 12.0% humus.',
      },
      {
        problem: 'A farmer measures soil pH as 4.6 and sees stunted yellow maize leaves. State the soil condition and recommend a practical chemical fix.',
        steps: [
          'pH 4.6 is strongly acidic (< 7.0), reducing nutrient uptake and inhibiting Rhizobium bacteria.',
          'Adding agricultural lime (calcium carbonate, CaCO₃, or quicklime/slaked lime) neutralizes excess H⁺ ions, raising pH toward 6.2–6.8.',
        ],
        answer: 'The soil is strongly acidic. Apply agricultural lime (CaCO₃) or wood ash to neutralize acidity before planting.',
      },
    ],
    keyPoints: [
      '% Humus = [(M₁ − M₂) ÷ M₁] × 100 (always dry soil first, cool in desiccator!).',
      'Neutralize acidic soil (pH < 5.5) with agricultural lime (CaCO₃) or wood ash.',
      'Loam is best for farming: balanced drainage, good aeration, rich humus.',
      'Crop rotation with legumes naturally restores nitrates via Rhizobium bacteria.',
      'Bush burning destroys humus and soil microbes, risking severe erosion.',
    ],
    topicSummary:
      'Agricultural ecology studies how human farming choices reshape ecosystems, soil structure, and food webs. Combining hands-on soil tests—pH, humus ignition, drainage, and air volume—with crop rotation, liming, and organic mulching secures long-term soil fertility without damaging rivers or biodiversity.',
    practiceQuestions: [
      {question: 'State two temporary benefits and three ecological dangers of bush burning.', answer: 'Benefits: quick cheap land clearing and alkaline mineral ash. Dangers: kills earthworms/microbes, destroys organic humus, exposes topsoil to erosion, and causes air pollution.'},
      {question: 'Explain why soil must be cooled inside a desiccator before re-weighing in the humus experiment.', answer: 'To prevent the hot dry mineral soil from re-absorbing moisture from humid room air, which would distort the final mass reading.'},
      {question: 'A 50.0 g sample of oven-dried soil loses 4.5 g after heating to constant mass. Calculate its percentage humus.', answer: '(4.5 ÷ 50.0) × 100% = 9.0% humus.'},
      {question: 'Why does clay soil often cause root rot in maize crops despite holding abundant water?', answer: 'Its microscopic tightly packed particles trap excess water and push out air, starving root cells of oxygen needed for aerobic respiration.'},
      {question: 'Explain why adding a legume such as cowpea into a crop rotation benefits the next maize crop.', answer: 'Root nodules on cowpea house Rhizobium bacteria that fix atmospheric nitrogen gas into nitrates, enriching the soil for nitrogen-hungry maize.'},
      {question: 'How would a farmer practically correct a farm plot testing at pH 4.8?', answer: 'By applying measured doses of agricultural lime (calcium carbonate, CaCO₃) or slaked lime to raise soil pH toward the optimal range of 6.0–7.0.'},
    ],
  },
];
