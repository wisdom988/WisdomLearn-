import type {LessonTopic} from '../../types';

export const BIO_SS2_T2A_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-bio-4',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'biology',
    order: 9,
    title: 'Nervous System & Sense Organs',
    summary:
      'Central and peripheral nervous systems, structure of motor/sensory/relay neurones, reflex arc, brain regions, and detailed anatomy of the mammalian eye and ear.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Touch a sizzling cooking pot by accident and your hand jerks back in less than a tenth of a second—before your conscious brain even registers pain. That lightning-fast survival response is powered by your nervous system: billions of electrically charged nerve cells (neurones) wired into the brain, spinal cord, and specialized sense organs such as the eye, ear, nose, tongue, and skin.',
    definitions: [
      {term: 'Neurone', meaning: 'The specialized structural and functional cell of the nervous system adapted to transmit rapid electrical impulses over long distances.'},
      {term: 'Synapse', meaning: 'The microscopic junction or gap between the axon terminal of one neurone and the dendrite of the next across which chemical neurotransmitters diffuse.'},
      {term: 'Neurotransmitter', meaning: 'A chemical messenger such as acetylcholine released across a synaptic cleft to trigger an impulse in the receiving neurone.'},
      {term: 'Reflex Action', meaning: 'An automatic, rapid, involuntary response to a stimulus that bypasses conscious thought in the brain to protect the body from injury.'},
      {term: 'Reflex Arc', meaning: 'The complete neural pathway taken by a nerve impulse during a reflex action: receptor → sensory neurone → relay neurone → motor neurone → effector.'},
      {term: 'Accommodation', meaning: 'The automatic adjustment of the curvature (thickness) of the eye lens by ciliary muscles to focus sharply on near or distant objects.'},
      {term: 'Myelin Sheath', meaning: 'A fatty insulating layer wrapped around axons by Schwann cells that speeds up nerve impulse conduction and prevents short-circuiting.'},
      {term: 'Cochlea', meaning: 'The snail-shaped fluid-filled coiled tube in the inner ear lined with sensory hair cells that convert sound vibrations into nerve impulses.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Central vs Peripheral Nervous System & Brain Regions',
        paragraphs: [
          'The mammalian nervous system divides into the Central Nervous System (CNS)—the brain and spinal cord—and the Peripheral Nervous System (PNS)—all cranial and spinal nerves branching out to receptors and muscles.',
        ],
        bullets: [
          'Cerebrum (Cerebral Hemispheres): Largest part of the brain; controls conscious thought, intelligence, memory, speech, voluntary movement, and sensory interpretation.',
          'Cerebellum: Positioned behind and below the cerebrum; coordinates posture, muscle tone, smooth walking, and fine balance.',
          'Medulla Oblongata: Base of the brain connecting to the spinal cord; regulates involuntary life-support reflexes such as breathing rate, heart rate, swallowing, and blood pressure.',
          'Hypothalamus: Maintains internal body temperature, thirst, hunger, sleep cycles, and directs the pituitary gland.',
        ],
      },
      {
        heading: 'The Mammalian Eye: Vision & Focusing Defects',
        paragraphs: [
          'Light enters through the transparent cornea, passes through the aqueous humour, pupil (sized by the iris), flexible lens, and vitreous humour to form an inverted real image on the retina.',
        ],
        bullets: [
          'Rods detect dim light and black-and-white shapes (high sensitivity in twilight); cones detect bright light and sharp colour (red, green, blue) concentrated at the fovea (yellow spot).',
          'Short-sightedness (Myopia): Eyeball is too long or lens too thick; distant objects focus IN FRONT of the retina. Corrected with a CONCAVE (diverging) lens.',
          'Long-sightedness (Hypermetropia): Eyeball is too short or lens too thin; near objects focus BEHIND the retina. Corrected with a CONVEX (converging) lens.',
          'Astigmatism: Unevenly curved cornea causes blurred vision; corrected with cylindrical lenses.',
        ],
      },
      {
        heading: 'The Mammalian Ear: Hearing & Balance',
        paragraphs: [
          'The ear serves two major functions: detecting sound waves via the cochlea and sensing head orientation and motion via the semicircular canals.',
        ],
        bullets: [
          'Outer ear: Pinna funnels sound waves down the auditory canal to vibrate the tympanic membrane (eardrum).',
          'Middle ear: Three tiny ossicles—malleus (hammer), incus (anvil), and stapes (stirrup)—amplify vibrations ~20× and pass them to the oval window. The Eustachian tube equalizes air pressure with the throat.',
          'Inner ear: Fluid inside the cochlea vibrates and bends sensory hair cells, sending auditory impulses to the brain. The three semicircular canals detect rotational balance.',
        ],
      },
    ],
    typesList: [
      {name: 'Sensory (Afferent) Neurone', description: 'Carries impulses from sense organs/receptors inward to the CNS; cell body sits off the main fibre in a side branch.', example: 'Impulse from burned fingertip travelling to spinal cord.'},
      {name: 'Relay (Association) Neurone', description: 'Located completely inside the brain or spinal cord; links sensory neurones to motor neurones.', example: 'Interneurone inside grey matter of the spinal cord.'},
      {name: 'Motor (Efferent) Neurone', description: 'Carries command impulses outward from the CNS to effector muscles or glands; possesses a long myelinated axon.', example: 'Impulse telling biceps muscle to pull arm away from flame.'},
      {name: 'Conditioned Reflex', description: 'A learned automatic response built through repeated association and training.', example: 'Salivating at the smell of roasted suya or automatically braking at a red traffic light.'},
    ],
    characteristics: [
      'Nerve impulses are electrochemical waves moving rapidly (up to 120 m/s in myelinated fibres).',
      'Impulses cross synapses in ONE direction only because neurotransmitter vesicles exist only on the presynaptic terminal.',
      'The blind spot on the retina contains no rods or cones because the optic nerve exits at that exact point.',
      'The skin contains distinct receptors for touch, pressure, pain, heat, and cold.',
    ],
    advantages: [
      'Fast reflex arcs protect delicate organs from burns, cuts, and foreign objects without wasting time on conscious deliberation.',
      'Binocular stereoscopic vision (both eyes facing forward) gives accurate depth and distance judgment.',
      'Specialized sensory receptors filter the environment so the brain receives crisp, organized information.',
    ],
    disadvantages: [
      'Mature CNS neurones cannot regenerate once destroyed; spinal cord severance causes permanent paralysis.',
      'Degenerative diseases, stroke, alcohol, and hard drugs disrupt synaptic transmission and slow reaction times.',
    ],
    causes: [
      'Loud prolonged noise or untreated middle-ear infections damage delicate cochlear hair cells or rupture the eardrum.',
      'Reading in dim light or congenital eyeball elongation triggers myopia or eye strain.',
      'High-speed road accidents and severe hypertension can cause brain haemorrhage or spinal injury.',
    ],
    effects: [
      'Deafness or chronic ringing (tinnitus) and dizziness when inner-ear semicircular canals are disturbed.',
      'Blurred distant or near vision requiring spectacles, contact lenses, or laser surgery.',
      'Loss of sensation, slurred speech, or paralysis below the site of spinal cord damage.',
    ],
    table: {
      title: 'Comparison of Nervous Coordination vs Hormonal Coordination',
      headers: ['Feature', 'Nervous System', 'Endocrine (Hormonal) System'],
      rows: [
        ['Messenger Type', 'Electrical impulses & neurotransmitters', 'Chemical messengers (hormones)'],
        ['Pathway / Transport', 'Along nerve fibres (neurones)', 'Dissolved in circulating blood plasma'],
        ['Speed of Response', 'Very fast (milliseconds)', 'Slow (seconds, minutes, hours, or years)'],
        ['Duration of Effect', 'Short-lived and brief', 'Long-lasting and sustained'],
        ['Target Area', 'Precise & localized (one muscle/gland)', 'Widespread (multiple target organs)'],
      ],
    },
    diagram: {
      title: 'Simple Spinal Reflex Arc (Withdrawing Hand from Flame)',
      ascii:
        '  [Hot Flame]\n' +
        '       |\n' +
        '  (Skin Receptor) --[Sensory Neurone]--> [Dorsal Root]\n' +
        '                                              |\n' +
        '                                      (Relay Neurone in\n' +
        '                                       Spinal Grey Matter)\n' +
        '                                              |\n' +
        '  [Biceps Muscle] <--[Motor Neurone]-- [Ventral Root]\n' +
        '   (Contracts!)',
      description: 'Sensory impulses enter the spinal cord via the dorsal root, cross a relay neurone in the grey matter, and exit via the ventral root to contract the effector muscle.',
    },
    workedExamples: [
      {
        problem: 'A student sitting at the back row cannot read writing on the chalkboard clearly, though she reads her notebook effortlessly. Identify her eye defect, explain its cause, and name the corrective lens.',
        steps: [
          'Clear near vision + blurred distant vision = short-sightedness (myopia).',
          'In myopia, parallel rays from the chalkboard converge IN FRONT of the retina because the eyeball is too long or the lens too thick/convex.',
          'A concave (diverging) lens spreads incoming rays slightly outward before they hit the cornea so they focus accurately ON the retina.',
        ],
        answer: 'Eye defect: Myopia (short-sightedness). Cause: Eyeball too long or lens too refractive. Correction: Concave (diverging) spectacle lens.',
      },
      {
        problem: 'Explain what happens to the ciliary muscles, suspensory ligaments, and lens when you shift your eyes from reading a book to watching an aeroplane high in the sky.',
        steps: [
          'Looking at a distant aeroplane needs LESS bending of light rays, so the lens must become THINNER.',
          'Ciliary muscles relax (move outward), pulling the suspensory ligaments TAUT.',
          'Taut ligaments pull on the elastic lens capsule, flattening the lens.',
        ],
        answer: 'Ciliary muscles relax, suspensory ligaments become taut, and the lens flattens/thins to focus distant parallel rays on the retina.',
      },
    ],
    keyPoints: [
      'A reflex arc bypasses conscious brain control: Receptor → Sensory → Relay → Motor → Effector.',
      'Synapses force one-way impulse flow via neurotransmitters like acetylcholine.',
      'Cerebrum = intelligence/thought; Cerebellum = balance; Medulla = breathing & heartbeat.',
      'Myopia is corrected with CONCAVE lenses; Hypermetropia is corrected with CONVEX lenses.',
      'Middle ear ossicles (malleus, incus, stapes) amplify sound; cochlea hears; semicircular canals balance.',
    ],
    topicSummary:
      'The nervous system coordinates rapid, targeted responses using neurones wired through the CNS and PNS, protected by one-way synapses and swift reflex arcs. Specialized sense organs such as the eye and ear transduce light, sound, and motion into electrical impulses interpreted by dedicated regions of the brain.',
    practiceQuestions: [
      {question: 'Name the three types of neurones and state one function of each.', answer: 'Sensory (carries impulses from receptors to CNS), Relay (connects sensory and motor neurones within the CNS), and Motor (carries impulses from CNS to effector muscles/glands).'},
      {question: 'Why does a nerve impulse travel in only one direction across a synapse?', answer: 'Because neurotransmitter-filled vesicles exist only at the axon terminal of the presynaptic neurone, while specific receptor sites exist only on the membrane of the postsynaptic dendrite.'},
      {question: 'Distinguish between a simple reflex action and a conditioned reflex action, giving one example of each.', answer: 'A simple reflex is inborn and unlearned (e.g. knee jerk or pulling hand from flame); a conditioned reflex is learned through repeated association (e.g. salivating at the smell of food or riding a bicycle).'},
      {question: 'State the exact roles of rods, cones, and the fovea in the retina.', answer: 'Rods detect dim light and shades of grey; cones detect bright light and colours; the fovea (yellow spot) is packed with cones for sharpest daylight vision.'},
      {question: 'Name the three ear ossicles in sequence from the eardrum and state their collective function.', answer: 'Malleus (hammer), incus (anvil), and stapes (stirrup). Together they transmit and amplify vibrations from the eardrum to the oval window of the inner ear.'},
      {question: 'What is the function of the Eustachian tube?', answer: 'It connects the middle ear to the pharynx (throat) to equalize air pressure on both sides of the eardrum, preventing rupture.'},
    ],
  },
  {
    id: 'ss2-bio-5',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'biology',
    order: 10,
    title: 'Reproduction in Plants & Animals',
    summary:
      'Asexual vs sexual reproduction, conjugation, binary fission, vegetative propagation, complete vs incomplete metamorphosis, and fertilization strategies in vertebrates.',
    readMinutes: 17,
    notes: [],
    introduction:
      'No individual organism lives forever—so reproduction is the bridge that keeps every species alive across generations. A single bacterium splits into two identical clones in 20 minutes; a yam tuber sprouts a fresh vine during the rains; a butterfly transforms dramatically from caterpillar to winged adult; and frogs release clouds of eggs into warm ponds while mammals shelter their young safely inside the womb.',
    definitions: [
      {term: 'Asexual Reproduction', meaning: 'Production of new offspring from a single parent without gamete fusion, yielding genetically identical clones via mitosis.'},
      {term: 'Sexual Reproduction', meaning: 'Production of new offspring through the fusion of haploid male and female gametes to form a genetically unique diploid zygote.'},
      {term: 'Binary Fission', meaning: 'Asexual cell division in unicellular organisms where one parent splits into two equal daughter cells (e.g. Amoeba, Paramecium, bacteria).'},
      {term: 'Conjugation', meaning: 'A primitive sexual process in Spirogyra and Paramecium where two filaments or cells exchange nuclear material across a conjugation tube.'},
      {term: 'Vegetative Propagation', meaning: 'Asexual reproduction in flowering plants using modified stems, roots, or leaves such as tubers, rhizomes, bulbs, and runners.'},
      {term: 'Metamorphosis', meaning: 'A distinct series of physical body changes an insect or amphibian undergoes from hatching until reaching its sexually mature adult form.'},
      {term: 'External Fertilization', meaning: 'Fusion of sperm and egg outside the female body inside an aquatic medium, requiring huge numbers of gametes (e.g. tilapia, toad).'},
      {term: 'Internal Fertilization', meaning: 'Fusion of sperm and egg inside the female reproductive tract, protecting gametes from drying out (e.g. reptiles, birds, mammals).'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Asexual Reproduction & Vegetative Propagation',
        paragraphs: [
          'Asexual methods let well-adapted organisms multiply quickly without spending energy finding a mate or making pollen.',
        ],
        bullets: [
          'Binary & multiple fission: Amoeba divides into two; Plasmodium divides into dozens of merozoites inside red blood cells.',
          'Budding: Yeast and Hydra grow a small side outgrowth (bud) that matures and detaches.',
          'Spore formation: Bread mould (Rhizopus) and ferns release lightweight dry spores scattered by wind.',
          'Natural vegetative propagation: Stem tubers (yam, Irish potato), rhizomes (ginger), corms (cocoyam), bulbs (onion), suckers (plantain/banana), and runners (sweet potato, grass).',
          'Artificial vegetative propagation: Cutting (cassava, hibiscus), grafting (mango, citrus), budding (citrus, cocoa), and layering (bougainvillea).',
        ],
      },
      {
        heading: 'Metamorphosis in Insects: Complete vs Incomplete',
        paragraphs: [
          'Because an insect’s rigid chitin exoskeleton cannot stretch steadily, young stages moult (shed skin) repeatedly under hormone control (ecdysone & juvenile hormone).',
        ],
        bullets: [
          'Complete Metamorphosis (Holometabolous): 4 distinct stages — Egg → Larva (caterpillar/maggot/wriggler) → Pupa (resting transformation stage) → Adult (imago). Seen in butterflies, houseflies, mosquitoes, beetles.',
          'Incomplete Metamorphosis (Hemimetabolous): 3 stages — Egg → Nymph (miniature wingless version of adult that moults gradually) → Adult. Seen in grasshoppers, cockroaches, termites, dragonflies.',
        ],
      },
      {
        heading: 'Fertilization & Parental Care Across Vertebrates',
        paragraphs: [
          'Moving from water onto dry land pushed vertebrates toward internal fertilization, protective eggshells, and dedicated parental care.',
        ],
        bullets: [
          'Oviparity: Laying eggs externally (tilapia, frogs, snakes, hens). Fish/frogs lay thousands of jelly eggs with zero parental care; birds incubate fewer shelled eggs and feed chicks.',
          'Viviparity: Giving birth directly to live young nourished via a placenta inside the uterus (humans, goats, bats, whales). Very few offspring per cycle, but high survival rate.',
          'Ovoviviparity: Eggs hatch inside the mother’s body nourished solely by yolk before live birth (certain vipers, sharks).',
        ],
      },
    ],
    typesList: [
      {name: 'Natural Stem Tuber', description: 'Swollen underground stem bearing axillary buds ("eyes").', example: 'White yam (Dioscorea rotundata), Irish potato.'},
      {name: 'Bulb', description: 'Compressed underground disc stem wrapped in fleshy food-storing leaves.', example: 'Red onion, garlic, lily.'},
      {name: 'Complete Metamorphosis', description: 'Egg → Larva → Pupa → Adult; larva and adult eat different foods, avoiding competition.', example: 'Mosquito, housefly, butterfly.'},
      {name: 'Incomplete Metamorphosis', description: 'Egg → Nymph → Adult; no pupa stage; nymph resembles miniature adult.', example: 'Cockroach, grasshopper, locust.'},
    ],
    characteristics: [
      'Asexual offspring show zero genetic variation unless random mutation occurs.',
      'Sexual reproduction introduces genetic variation via meiosis (crossing over) and random fertilization.',
      'In complete metamorphosis, larval and adult stages exploit different diets and habitats, reducing intraspecific competition.',
      'Grafting unites a desirable scion (shoot) with a disease-resistant rootstock (rooted base).',
    ],
    advantages: [
      'Asexual propagation rapidly multiplies high-yielding, uniform crops (cassava stems, plantain suckers) that preserve exact parental traits.',
      'Sexual reproduction creates variation that helps species survive new diseases, droughts, and climate shifts.',
      'Internal fertilization and viviparity dramatically boost survival odds per individual offspring.',
    ],
    disadvantages: [
      'Lack of variation in clonal crops means a single disease (like cassava mosaic) can wipe out an entire farm.',
      'External fertilization wastes massive energy producing thousands of eggs eaten by predators or washed away.',
    ],
    table: {
      title: 'Comparison: Asexual Reproduction vs Sexual Reproduction',
      headers: ['Feature', 'Asexual Reproduction', 'Sexual Reproduction'],
      rows: [
        ['Number of Parents', 'One parent only', 'Usually two parents (male & female)'],
        ['Gametes & Fusion', 'No gametes, no fertilization', 'Haploid gametes fuse to form diploid zygote'],
        ['Type of Cell Division', 'Mitosis only', 'Meiosis (gametes) then Mitosis (growth)'],
        ['Genetic Variation', 'None (identical clones)', 'High (genetic recombination & variation)'],
        ['Rate of Multiplication', 'Very rapid and cheap in energy', 'Slower and requires mate/pollination'],
      ],
    },
    diagram: {
      title: 'Life Cycle Comparison: Complete vs Incomplete Metamorphosis',
      ascii:
        '  COMPLETE (Butterfly / Mosquito):    Egg -> Larva -> Pupa -> Adult\n' +
        '                                       (feeding)  (dormant) (winged)\n\n' +
        '  INCOMPLETE (Grasshopper / Roach):   Egg -> Nymph (moults) -> Adult\n' +
        '                                        (miniature adult, no pupa)',
      description: 'Complete metamorphosis adds a non-feeding pupal stage during which larval tissues reorganize completely into adult organs.',
    },
    workedExamples: [
      {
        problem: 'A farmer wants to quickly establish 2 hectares of sweet citrus trees bearing identically sweet, seedless oranges on nematode-infested soil. Recommend and justify the best propagation method.',
        steps: [
          'Seeds cannot work because seedless oranges have no viable seeds and sexual seedlings show variation.',
          'Budding or grafting attaches a bud/scion from the sweet orange tree onto a sturdy, nematode-resistant sour-orange or rough-lemon rootstock.',
        ],
        answer: 'Use grafting or budding (artificial vegetative propagation) onto a nematode-resistant rootstock to guarantee identical sweet fruit quality and faster fruiting.',
      },
    ],
    keyPoints: [
      'Asexual = 1 parent, mitosis, clones, fast. Sexual = 2 gametes, meiosis, variation, slower.',
      'Complete metamorphosis: Egg → Larva → Pupa → Adult (mosquito, housefly, butterfly).',
      'Incomplete metamorphosis: Egg → Nymph → Adult (grasshopper, cockroach, termite).',
      'Yam is a stem tuber; cassava is a root tuber; ginger is a rhizome; onion is a bulb.',
      'Viviparity + parental care = fewest offspring but highest survival percentage.',
    ],
    topicSummary:
      'Living organisms reproduce asexually to multiply fast and preserve winning traits, or sexually to generate adaptive genetic diversity. Across insects and vertebrates, evolutionary adaptations such as complete metamorphosis, internal fertilization, and parental care maximize survival from embryo to adulthood.',
    practiceQuestions: [
      {question: 'State four differences between asexual and sexual reproduction.', answer: 'Asexual uses one parent, involves no gametes, uses only mitosis, and produces identical clones; sexual usually uses two parents, fuses gametes formed by meiosis, and creates genetic variation.'},
      {question: 'Give one biological example each of: (a) stem tuber, (b) root tuber, (c) rhizome, (d) bulb, and (e) sucker.', answer: '(a) Yam or Irish potato, (b) Cassava or sweet potato, (c) Ginger, (d) Onion, (e) Plantain or banana.'},
      {question: 'Distinguish between complete and incomplete metamorphosis and name two insects for each.', answer: 'Complete has 4 stages including a pupa (butterfly, mosquito, housefly); incomplete has 3 stages with a nymph and no pupa (grasshopper, cockroach).'},
      {question: 'Why is the pupal stage absent in the cockroach life cycle?', answer: 'Because the cockroach hatches as a nymph that already closely resembles the adult form and only needs to grow larger and develop wings across successive moults.'},
      {question: 'Why do amphibians like toads lay far more eggs than mammals produce offspring?', answer: 'Toads use external fertilization with no parental care, so most eggs are lost to predators, currents, or drying out; mammals protect and nourish few embryos internally and care for young after birth.'},
      {question: 'Explain why grafting is preferred over planting seeds in commercial mango production.', answer: 'Grafting preserves exact desirable fruit traits (sweetness, fibreless pulp), combines disease-resistant rootstocks, and yields fruit much earlier than seedlings.'},
    ],
  },
  {
    id: 'ss2-bio-6',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'biology',
    order: 11,
    title: 'Conservation, Habitats & Biomes of Nigeria',
    summary:
      'Major Nigerian ecological biomes from mangrove swamp to Sahel savanna, characteristic plants and animals, climate factors, and practical wildlife/soil conservation methods.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Travel straight north from the salty creeks of Bayelsa up to the windswept sands of Borno and you pass through an extraordinary living staircase of climates: mangrove swamps, towering tropical rainforest, lush Guinea savanna, thorny Sudan savanna, and dry Sahel scrubland. Each biome shapes its own unique plants, animals, crops, and conservation challenges.',
    definitions: [
      {term: 'Biome', meaning: 'A vast regional community of plants and animals adapted to a distinct climate zone of rainfall, temperature, and soil.'},
      {term: 'Habitat', meaning: 'The specific natural place or address where an organism lives, feeds, shelters, and reproduces.'},
      {term: 'Mangrove Swamp', meaning: 'A coastal tidal wetland along salty river estuaries dominated by stilt-rooted trees such as Rhizophora.'},
      {term: 'Savanna', meaning: 'A tropical grassland biome dotted with scattered drought-resistant trees that experiences distinct wet and dry seasons.'},
      {term: 'Pneumatophore', meaning: 'An upward-growing aerial breathing root found in swamp plants like white mangrove that absorbs oxygen above waterlogged mud.'},
      {term: 'Epiphyte', meaning: 'A non-parasitic plant (such as orchids or ferns) growing perched on high rainforest tree branches purely for access to sunlight.'},
      {term: 'Conservation', meaning: 'The planned, sustainable management and protection of natural resources—soil, water, forests, and wildlife—for present and future generations.'},
      {term: 'Endangered Species', meaning: 'A plant or animal population reduced so severely in numbers that it faces imminent extinction without strict protection.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Nigeria’s Ecological Zones from South to North',
        paragraphs: [
          'As you move northwards from the Atlantic coast toward the Sahara border, annual rainfall drops steadily from over 3,000 mm to under 500 mm, while the dry season lengthens from 1 month to 9 months.',
        ],
        bullets: [
          'Mangrove Swamp (Niger Delta, Lagos, Cross River coasts): High salinity, waterlogged anoxic mud, prop/stilt roots (red mangrove Rhizophora), breathing roots (white mangrove Avicennia), crabs, mudskippers, oysters.',
          'Tropical Rainforest (Ogun, Ondo, Edo, Enugu, Cross River): Over 2,000 mm rainfall, distinct vertical canopy layers (emergents, canopy, understorey, floor), hardwoods (iroko, mahogany, obeche), monkeys, hornbills, pythons.',
          'Guinea Savanna (Middle Belt—Benue, Kwara, Oyo North, Plateau): Tall elephant grass, scattered locust bean (Parkia) and shea butter trees, yam/maize/cassava belt.',
          'Sudan Savanna (Kano, Sokoto, Bauchi, Katsina): Shorter grasses, drought-hardy baobab, acacia, neem trees; major groundnut, millet, cotton, and cattle region.',
          'Sahel Savanna (Far NE—Borno, Yobe): Below 600 mm rainfall, sparse thorny shrubs, sandy soils, camels, goats, gum arabic trees.',
        ],
      },
      {
        heading: 'Conservation of Natural Resources',
        paragraphs: [
          'Forests regulate rainfall, anchor topsoil, store carbon, and shelter medicinal plants and endangered wildlife like the Cross River gorilla and Nigerian elephant.',
        ],
        bullets: [
          'Forest conservation: Selective logging, strict ban on illegal bush burning, afforestation (planting trees where none existed), and reforestation (replacing felled trees).',
          'Soil conservation: Terracing on slopes, contour ploughing, cover cropping, mulching, crop rotation, and avoiding overgrazing.',
          'Wildlife conservation: Establishing game reserves and national parks (Yankari, Gashaka-Gumti, Cross River, Kainji Lake, Okomu), anti-poaching patrols, and captive breeding.',
          'Water conservation: Protecting watersheds from deforestation, stopping chemical dumping, repairing leaking pipes, and rainwater harvesting.',
        ],
      },
    ],
    typesList: [
      {name: 'Renewable Resources', description: 'Natural assets capable of regenerating naturally within a human lifetime if used wisely.', example: 'Timber forests, fish stocks, clean water, wildlife, fertile topsoil.'},
      {name: 'Non-Renewable Resources', description: 'Finite geological reserves exhausted once extracted and consumed.', example: 'Crude oil, coal, natural gas, tin, limestone, iron ore.'},
      {name: 'In-Situ Conservation', description: 'Protecting endangered species inside their own natural habitats.', example: 'Yankari Game Reserve, Okomu National Park.'},
      {name: 'Ex-Situ Conservation', description: 'Safeguarding threatened species outside their wild habitats.', example: 'Zoos, botanical gardens, seed banks.'},
    ],
    characteristics: [
      'Rainfall decreases and temperature range widens steadily moving northward across Nigeria.',
      'Rainforest trees have thin smooth bark, broad drip-tip leaves, and massive buttress roots for shallow-soil support.',
      'Savanna trees develop thick corky fire-resistant bark, deep taproots, and small shedding leaves to survive Harmattan drought and bushfires.',
      'Mangrove trees excrete excess salt through leaves and disperse buoyant viviparous seedlings that germinate before dropping.',
    ],
    advantages: [
      'Diverse Nigerian biomes support enormous agricultural variety—cocoa & oil palm in the south, yam & maize in the Middle Belt, cattle & millet in the north.',
      'Well-managed national parks generate sustainable ecotourism revenue and safeguard genetic biodiversity for future medicines.',
    ],
    disadvantages: [
      'Over-exploitation of timber, illegal poaching, and oil spills destroy habitats faster than nature can recover.',
      'Overgrazing and firewood cutting across the Sahel trigger rapid desertification moving southwards.',
    ],
    causes: [
      'Illegal deforestation for charcoal, farming, and urban sprawl.',
      'Crude oil pipeline vandalism and gas flaring across the Niger Delta.',
      'Uncontrolled bush burning and overgrazing in northern savanna states.',
    ],
    effects: [
      'Extinction of rare species such as the Cross River gorilla and African manatee.',
      'Severe gully erosion (e.g. Agulu-Nanka), silted rivers, flash flooding, and desert encroachment.',
      'Disrupted rainfall cycles and falling crop yields for rural communities.',
    ],
    table: {
      title: 'Major Biomes of Nigeria Compared',
      headers: ['Biome', 'Annual Rainfall', 'Typical Plants', 'Typical Animals'],
      rows: [
        ['Mangrove Swamp', '> 2,500 mm (tidal)', 'Red & white mangrove, raffia palm', 'Mudskipper, crab, oyster, heron'],
        ['Tropical Rainforest', '2,000 – 3,000+ mm', 'Iroko, mahogany, oil palm, epiphytes', 'Monkey, chimpanzee, python, hornbill'],
        ['Guinea Savanna', '1,000 – 1,500 mm', 'Elephant grass, shea butter, locust bean', 'Antelope, grasscutter, weaver bird'],
        ['Sudan Savanna', '600 – 1,000 mm', 'Baobab, acacia, neem, short grass', 'Hyena, jackal, guinea fowl, cattle'],
        ['Sahel Savanna', '< 600 mm', 'Thorny shrubs, gum arabic, date palm', 'Camel, desert lizard, sand fox'],
      ],
    },
    diagram: {
      title: 'North-to-South Rainfall & Biome Gradient Across Nigeria',
      ascii:
        '  NORTH (Dry, <600mm)   [ SAHEL SAVANNA ]   Borno / Yobe\n' +
        '                              |\n' +
        '                        [ SUDAN SAVANNA ]   Kano / Sokoto\n' +
        '                              |\n' +
        '                        [ GUINEA SAVANNA ]  Benue / Kwara\n' +
        '                              |\n' +
        '                        [ TROP. RAINFOREST ] Edo / Ondo / Cross River\n' +
        '                              |\n' +
        '  SOUTH (Wet, >2500mm)  [ MANGROVE SWAMP ]  Niger Delta Coast',
      description: 'Decreasing rainfall and lengthening dry seasons dictate Nigeria’s transition from coastal mangrove forests to semi-arid northern Sahel scrub.',
    },
    workedExamples: [
      {
        problem: 'Explain three structural adaptations that allow a baobab tree to survive the Sudan Savanna while an iroko tree dominates the Tropical Rainforest.',
        steps: [
          'Sudan Savanna faces 6–7 rainless months and seasonal grass fires.',
          'The baobab stores huge water reserves in its swollen spongy trunk, sheds leaves in the dry season to stop transpiration, and grows thick corky fire-resistant bark.',
          'The rainforest iroko instead grows tall buttress roots to stay upright in thin wet soil and broad drip-tip leaves to shed heavy rain rapidly.',
        ],
        answer: 'Baobab survives Sudan Savanna drought and fire via a water-storing trunk, deciduous leaf shedding, and thick corky bark; iroko needs buttress roots and drip-tip leaves in the wet rainforest.',
      },
    ],
    keyPoints: [
      'Nigeria’s 5 major zones from south to north: Mangrove → Rainforest → Guinea → Sudan → Sahel.',
      'Mangroves survive salty, oxygen-poor mud using stilt roots and pneumatophores (breathing roots).',
      'Savanna trees resist drought & bushfire with thick bark, small/deciduous leaves, and deep roots.',
      'Afforestation = planting trees on bare land; Reforestation = replanting logged forest.',
      'Major parks: Yankari, Gashaka-Gumti, Cross River, Kainji Lake, Okomu.',
    ],
    topicSummary:
      'Nigeria’s climate gradient creates five rich biomes ranging from tidal mangrove swamps and multi-layered rainforests to Guinea, Sudan, and Sahel savannas. Responsible conservation of forests, soil, water, and wildlife prevents desertification, gully erosion, and irreversible extinction.',
    practiceQuestions: [
      {question: 'List Nigeria’s five major vegetation zones in exact order from the Atlantic coast to the northern border.', answer: 'Mangrove swamp, Tropical rainforest, Guinea savanna, Sudan savanna, and Sahel savanna.'},
      {question: 'State two adaptations of mangrove trees to muddy, salty coastal swamps.', answer: 'Stilt/prop roots anchor trees in soft mud; upward pneumatophores (breathing roots) absorb oxygen above waterlogged anaerobic soil (also salt excretion through leaves).'},
      {question: 'Why are cocoa and rubber grown mostly in southern Nigeria while millet and groundnut thrive in the north?', answer: 'Cocoa and rubber demand high year-round rainfall and humidity typical of the rainforest, whereas millet and groundnut are drought-tolerant crops suited to shorter wet seasons and lighter sandy savanna soils.'},
      {question: 'Distinguish between afforestation and reforestation.', answer: 'Afforestation is planting trees on land that was not recently forested (e.g. barren grassland/desert edges); reforestation is replanting trees on cleared or logged forest land.'},
      {question: 'Give three examples of Nigerian national parks or game reserves and one reason each is protected.', answer: 'Yankari Game Reserve (savanna elephants, lions, Wikki warm springs), Cross River National Park (endangered gorillas and rainforest biodiversity), Okomu National Park (forest elephants and white-throated monkeys).'},
      {question: 'Explain the difference between renewable and non-renewable resources with two examples each.', answer: 'Renewable resources replenish naturally over time (forests, fish, water); non-renewable resources exist in finite amounts and cannot regenerate quickly once depleted (crude oil, coal, limestone).'},
    ],
  },
  {
    id: 'ss2-biology-t2-s1',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'biology',
    order: 12,
    title: 'Tissues & Supporting Systems',
    summary:
      'Types of skeletons (hydrostatic, exoskeleton, endoskeleton), human axial and appendicular skeleton, joints and synovial structure, and plant supporting tissues.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Without a rigid internal or external framework, a human would collapse into a soft heap like a jellyfish on dry sand, and a tall iroko tree would bend flat in the first rainstorm. Both animals and plants evolved specialized supporting tissues—chitin shells, water-filled cavities, living bone, turgid parenchyma, and woody xylem—to stand upright, protect soft organs, and power movement.',
    definitions: [
      {term: 'Skeleton', meaning: 'The rigid or fluid-based structural framework giving an animal shape, support, organ protection, and lever attachment for movement.'},
      {term: 'Hydrostatic Skeleton', meaning: 'Support created by fluid pressure held inside closed body cavities surrounded by opposing muscles (e.g. earthworm, Hydra).'},
      {term: 'Exoskeleton', meaning: 'A hard outer covering made of chitin or calcium carbonate that supports and shields arthropods from drying out and predators.'},
      {term: 'Endoskeleton', meaning: 'An internal living framework of bone and cartilage found inside vertebrates that grows continuously alongside the animal.'},
      {term: 'Synovial Joint', meaning: 'A freely movable joint encased by a fibrous capsule holding lubricating synovial fluid, cartilage pads, and stabilizing ligaments.'},
      {term: 'Ligament', meaning: 'A strong, slightly elastic band of fibrous connective tissue that binds bone to bone across a joint to prevent dislocation.'},
      {term: 'Tendon', meaning: 'A tough, inelastic cord of collagen connective tissue anchoring skeletal muscle firmly to bone to transmit pulling force.'},
      {term: 'Sclerenchyma', meaning: 'A dead plant supporting tissue with heavily thickened, lignified cell walls giving extreme mechanical strength to stems and seed coats.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'The Mammalian Skeleton: Axial vs Appendicular',
        paragraphs: [
          'An adult human skeleton comprises 206 living bones organized into two main divisions plus soft flexible cartilage pads.',
        ],
        bullets: [
          'Axial Skeleton (central axis): Skull (cranium + jaws), vertebral column (33 vertebrae—cervical 7, thoracic 12, lumbar 5, sacral 5 fused, coccygeal 4 fused), sternum, and 12 pairs of ribs.',
          'Appendicular Skeleton (limbs & girdles): Pectoral girdle (scapula + clavicle) + forelimbs (humerus, radius, ulna, carpals, metacarpals, phalanges); Pelvic girdle + hindlimbs (femur, tibia, fibula, tarsals, metatarsals, phalanges).',
          'Key functions: Framework & shape, organ protection (skull→brain, ribcage→heart/lungs, spine→spinal cord), leverage for movement, blood cell production in red bone marrow, and calcium/phosphate storage.',
        ],
      },
      {
        heading: 'Types of Joints & Antagonistic Muscles',
        paragraphs: [
          'Muscles can ONLY pull—never push—so skeletal muscles work in antagonistic pairs (e.g. biceps bends the elbow while triceps straightens it).',
        ],
        bullets: [
          'Ball-and-socket joint (shoulder, hip): Allows wide movement in all planes (360° rotation).',
          'Hinge joint (elbow, knee, finger joints): Allows swinging movement in one plane only (like a door hinge).',
          'Pivot joint (atlas & axis neck vertebrae): Allows side-to-side head rotation.',
          'Gliding joint (wrist carpals, ankle tarsals): Flat bone faces slide gently past each other.',
          'Immovable suture joint (skull cranium): Interlocking jagged bone plates fused tightly to shield the brain.',
        ],
      },
      {
        heading: 'Supporting Tissues in Flowering Plants',
        paragraphs: [
          'Non-woody herbs stay upright mainly through cell turgidity, whereas woody trees rely heavily on thick lignified walls.',
        ],
        bullets: [
          'Parenchyma (Turgidity): Thin-walled living packing cells holding water; creates turgor pressure in young herbaceous stems and leaves (wilting happens when water is lost).',
          'Collenchyma: Living cells with thickened cellulose corners providing flexible support to growing young stems and leaf petioles without blocking elongation.',
          'Sclerenchyma: Dead cells thickened evenly with waterproof lignin (fibres and stone cells/sclereids), giving rock-hard strength to coconut shells, pear grit, and stem caps.',
          'Xylem (Wood): Dead lignified vessels and tracheids combining high-speed upward water transport with immense structural support.',
        ],
      },
    ],
    typesList: [
      {name: 'Hydrostatic Skeleton', description: 'Pressurized internal fluid pushed by longitudinal and circular muscles.', example: 'Earthworm, roundworm, sea anemone.'},
      {name: 'Exoskeleton', description: 'Rigid external chitin armour; requires periodic moulting (ecdysis) to grow.', example: 'Grasshopper, crab, spider, beetle.'},
      {name: 'Endoskeleton', description: 'Internal living calcium-phosphate bone + cartilage skeleton that grows with the body.', example: 'Humans, goats, tilapia, birds, frogs.'},
      {name: 'Collenchyma vs Sclerenchyma', description: 'Collenchyma = living, flexible, cellulose; Sclerenchyma = dead, rigid, lignified.', example: 'Celery stalk ribs vs palm nut shell.'},
    ],
    characteristics: [
      'Vertebrae share a basic plan: centrum (weight-bearing body), neural arch & canal (protects spinal cord), neural spine, and transverse processes.',
      'Cervical vertebrae uniquely have vertebrarterial canals; thoracic vertebrae have long backward neural spines for rib attachment; lumbar vertebrae have the largest thick centra.',
      'Cartilage cushions joint ends (hyaline cartilage) and reduces bone-on-bone friction alongside synovial fluid.',
    ],
    advantages: [
      'Endoskeletons grow continuously without vulnerable moulting pauses and allow huge body sizes (elephants, whales).',
      'Arthropod exoskeletons seal in moisture for land survival and shield soft muscles like armour plate.',
      'Plant xylem and sclerenchyma allow massive rainforest trees to reach 50 metres toward sunlight.',
    ],
    disadvantages: [
      'Exoskeletons are heavy and limit maximum animal size; insects are defenseless while soft immediately after moulting.',
      'Fractured bones heal slowly over weeks; torn ligaments or worn joint cartilage cause painful arthritis.',
    ],
    table: {
      title: 'Comparison of Mammalian Vertebrae Regions',
      headers: ['Region', 'Number (Human)', 'Key Distinguishing Feature', 'Main Function'],
      rows: [
        ['Cervical (Neck)', '7', 'Vertebrarterial canals; small centrum', 'Supports skull; atlas/axis nod & turn head'],
        ['Thoracic (Chest)', '12', 'Very long neural spine; rib facets', 'Articulates with ribs to protect heart & lungs'],
        ['Lumbar (Lower Back)', '5', 'Huge thick centrum; long transverse processes', 'Bears body weight & anchors back muscles'],
        ['Sacral (Hip)', '5 (fused)', 'Fused rigid triangular sacrum', 'Links spine solidly to pelvic girdle'],
        ['Caudal / Coccyx', '4 (fused)', 'Tiny reduced tailbones', 'Vestigial tail remnant in humans'],
      ],
    },
    diagram: {
      title: 'Labelled Structure of a Typical Synovial Joint (Knee / Elbow)',
      ascii:
        '           |  Bone 1  |\n' +
        '        [===Cartilage===]\n' +
        '  Ligament | Synovial  | Ligament\n' +
        '   (bone-  |  Fluid    |  (bone-\n' +
        '   to-bone)| (lubricant)| to-bone)\n' +
        '        [===Cartilage===]\n' +
        '           |  Bone 2  |',
      description: 'Smooth hyaline cartilage covers bone ends, lubricated by synovial fluid inside a capsule, while ligaments prevent dislocation.',
    },
    workedExamples: [
      {
        problem: 'Explain why an herbaceous garden plant wilts quickly on a hot sunny afternoon even though its stem is undamaged, whereas a mature mango sapling stays upright.',
        steps: [
          'Soft herbaceous stems depend chiefly on TURGOR PRESSURE inside thin-walled parenchyma cells to stand stiff.',
          'Excessive midday transpiration empties cell vacuoles, collapsing turgor pressure so the plant droops.',
          'The woody mango sapling possesses heavily lignified dead xylem and sclerenchyma fibres that remain rigid even during temporary water loss.',
        ],
        answer: 'The herb relies on parenchyma turgor pressure, which falls during high transpiration; the mango sapling is reinforced by rigid lignified xylem and sclerenchyma tissue.',
      },
    ],
    keyPoints: [
      'Ligaments join BONE to BONE (elastic); Tendons join MUSCLE to BONE (inelastic).',
      'Ball-and-socket (shoulder/hip) = all planes; Hinge (elbow/knee) = one plane only.',
      'Atlas = nodding "YES"; Axis = rotating "NO".',
      'Muscles pull in antagonistic pairs: biceps bends elbow, triceps straightens elbow.',
      'Plant support: Parenchyma (turgor), Collenchyma (flexible), Sclerenchyma & Xylem (rigid lignin).',
    ],
    topicSummary:
      'Animals maintain posture and move via hydrostatic, exoskeleton, or living endoskeleton frameworks hinged at lubricated synovial joints pulled by antagonistic muscles. Plants achieve flexible or rock-hard vertical support through turgid parenchyma, cellulose-thickened collenchyma, and lignified sclerenchyma and xylem.',
    practiceQuestions: [
      {question: 'State four major functions of the mammalian skeleton.', answer: 'Supports body weight and shape, protects delicate internal organs, provides muscle attachment for locomotion, manufactures blood cells in bone marrow, and stores calcium/phosphate.'},
      {question: 'Differentiate clearly between a tendon and a ligament.', answer: 'A tendon is inelastic and attaches muscle to bone; a ligament is slightly elastic and binds bone to bone across a joint to prevent dislocation.'},
      {question: 'How does the human arm flex (bend) and extend (straighten) at the elbow?', answer: 'They act antagonistically: to bend, the biceps contracts and triceps relaxes; to straighten, the triceps contracts and biceps relaxes.'},
      {question: 'State the exact structural feature that uniquely identifies a cervical vertebra.', answer: 'Presence of a pair of vertebrarterial canals through the transverse processes (carrying blood vessels to the brain).'},
      {question: 'List three supporting tissues found in flowering plants and state where each is commonly found.', answer: 'Parenchyma (pith/cortex of herbs), Collenchyma (corners of young growing stems/petioles), Sclerenchyma (vascular bundle caps, seed coats, nut shells), and Xylem (woody central stem).'},
      {question: 'Why must an insect shed its exoskeleton periodically (ecdysis) while a fish never sheds its skeleton?', answer: 'An insect’s non-living chitin exoskeleton cannot stretch or grow, so it must be moulted to permit body expansion; a fish’s living bony endoskeleton grows continuously with the animal.'},
    ],
  },
];
