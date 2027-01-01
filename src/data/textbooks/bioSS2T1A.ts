import type {LessonTopic} from '../../types';

export const BIO_SS2_T1A_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-bio-1',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'biology',
    order: 1,
    title: 'Respiratory Systems & Gaseous Exchange',
    summary:
      'Human breathing mechanics (inhalation/exhalation), alveolar gas exchange, lung capacities, oxygen transport, and respiratory structures across earthworms, insects, fish, and frogs.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every living cell needs a continuous supply of oxygen to release ATP inside mitochondria and a fast route to dump toxic carbon dioxide. Simple single-celled Amoeba lets gases cross its membrane directly, while active animals—insects flying across savanna grass, tilapia swimming in rivers, and sprinting humans—rely on specialized high-surface-area respiratory systems.',
    definitions: [
      {term: 'Gaseous Exchange', meaning: 'The physical diffusion of oxygen into blood/body fluid and carbon dioxide out across a thin, moist respiratory surface.'},
      {term: 'Alveolus (pl. Alveoli)', meaning: 'Millions of tiny thin-walled air sacs clustered at the end of bronchioles inside mammalian lungs providing massive surface area for gas diffusion.'},
      {term: 'Ventilation (Breathing)', meaning: 'The mechanical pumping of air or water continuously across a respiratory surface using ribs, diaphragm, or gill covers.'},
      {term: 'Diaphragm', meaning: 'A dome-shaped sheet of muscle separating the chest (thorax) from the abdomen that flattens during inhalation to expand lung volume.'},
      {term: 'Vital Capacity', meaning: 'The maximum total volume of air a person can forcefully exhale right after taking the deepest possible breath in.'},
      {term: 'Tracheoles', meaning: 'Microscopic fluid-tipped air tubes inside insects delivering oxygen directly from spiracles to muscle cells without blood.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Mechanics of Human Breathing (Inhalation vs Exhalation)',
        paragraphs: ['Air moves purely because pressure inside the chest shifts relative to outside air (Boyle’s Law):'],
        bullets: [
          'Inhalation (Inspiration): External intercostal muscles contract -> ribs swing UP & OUT; diaphragm contracts & FLATTENS -> chest volume increases -> air pressure inside drops -> outside air rushes IN.',
          'Exhalation (Expiration): Intercostal muscles relax -> ribs drop DOWN & IN; diaphragm relaxes & DOMES UP -> chest volume shrinks -> internal pressure rises -> CO₂-rich air pushed OUT.',
        ],
      },
      {
        heading: 'How Alveoli Maximize Gas Diffusion',
        paragraphs: ['Human lungs pack roughly 300 million alveoli (surface area ≈ a tennis court!):'],
        bullets: [
          'One-cell-thick alveolar wall & capillary wall = ultra-short diffusion path.',
          'Thin internal moisture film dissolves O₂ before crossing into red blood cells.',
          'Dense capillary blood flow whisks oxygen away continuously keeping a steep concentration gradient.',
        ],
      },
    ],
    typesList: [
      {name: 'Cutaneous (Moist Skin)', description: 'Oxygen diffuses across slimy vascularized skin.', example: 'Earthworm, toad/frog (also uses lungs & mouth).'},
      {name: 'Tracheal System', description: 'Chitin-lined branching air tubes opening at side pores (spiracles).', example: 'Grasshopper, cockroach, housefly.'},
      {name: 'Gills (Counter-Current Flow)', description: 'Feathery vascular filaments extracting dissolved O₂ from water.', example: 'Tilapia, catfish, tadpoles.'},
      {name: 'Lungs (Alveolar)', description: 'Internal elastic air sacs protected safely inside ribcage.', example: 'Humans, goats, birds, reptiles.'},
    ],
    characteristics: [
      'Every efficient respiratory surface MUST be: thin, moist, richly supplied with blood (except insects), permeable, and large in surface area.',
      'Inhaled air holds ~21% O₂ & 0.04% CO₂; exhaled air holds ~16% O₂ & 4% CO₂.',
      'Counter-current blood flow across fish gills absorbs over 80% of dissolved oxygen from water.',
    ],
    advantages: [
      'Internal lungs prevent moisture loss in dry land air compared with exposed external gills.',
      'Direct insect tracheoles deliver oxygen extraordinarily fast to buzzing flight muscles.',
    ],
    disadvantages: [
      'Cigarette smoke tar coats alveoli, destroys elasticity (emphysema), and triggers lung cancer.',
      'Dry air or dust damages delicate lung linings unless filtered by nasal hairs and mucus.',
    ],
    table: {
      title: 'Inhaled Air vs Exhaled Air Composition',
      headers: ['Gas', 'Inhaled Air', 'Exhaled Air', 'Reason for Change'],
      rows: [
        ['Oxygen (O₂)', '~21%', '~16%', 'Absorbed by blood for cell respiration'],
        ['Carbon Dioxide (CO₂)', '~0.04%', '~4%', 'Waste released from tissue respiration'],
        ['Nitrogen (N₂)', '~78%', '~78%', 'Unchanged (inert — not used by body)'],
        ['Water Vapour', 'Variable (usually lower)', 'Saturated (~100%)', 'Evaporates off moist alveolar lining'],
      ],
    },
    diagram: {
      title: 'Human Breathing Pathway & Alveolar Exchange',
      ascii:
        '  Nose -> Trachea (cartilage rings) -> Bronchi -> Bronchioles -> [ ALVEOLUS ]\n' +
        '                                                                O2 => | Capillary |\n' +
        '                                                               <= CO2 | (Blood)   |',
      description: 'C-shaped cartilage rings keep the windpipe open; O₂ diffuses into haemoglobin while CO₂ exits into exhaled air.',
    },
    workedExamples: [
      {
        problem: 'Explain why a fish quickly suffocates out of water even though air contains over 20 times MORE oxygen than water.',
        steps: [
          'Soft feathery gill filaments rely on water buoyancy to stay spread apart and moist.',
          'In open air, gill lamellae collapse together, stick flat, and dry out—slashing surface area for diffusion.',
        ],
        answer: 'Out of water, gill filaments collapse together and dry out, cutting surface area so oxygen cannot dissolve or diffuse into blood.',
      },
    ],
    keyPoints: [
      '5 features of good respiratory surfaces: Large area, Thin, Moist, Permeable, Vascularized (rich blood).',
      'Inhalation: diaphragm FLATTENS, ribs lift UP/OUT, pressure drops.',
      'Carbon dioxide rises 100× from 0.04% inhaled to 4% exhaled.',
      'Cartilage C-rings hold the trachea permanently open against collapse.',
    ],
    topicSummary:
      'Gaseous exchange moves oxygen into active cells and clears carbon dioxide across thin, moist, high-surface-area membranes—skin, tracheae, gills, or alveolar lungs. Ventilating lungs via rib and diaphragm pressure shifts sustains high-energy terrestrial life.',
    practiceQuestions: [
      {question: 'State five essential characteristics of an efficient respiratory surface.', answer: 'Large surface area, very thin walls, moist surface, high permeability, and rich blood capillary supply (or direct tracheoles).'},
      {question: 'Describe the exact movements of the diaphragm and ribcage during inhalation.', answer: 'Diaphragm contracts and flattens downward; external intercostal muscles lift ribs upward and outward, expanding chest volume and lowering air pressure.'},
      {question: 'Why does the trachea possess incomplete C-shaped rings of cartilage?', answer: 'To prevent the windpipe from collapsing during pressure drops while allowing the adjacent oesophagus to bulge when swallowing food.'},
      {question: 'Give three differences between inhaled air and exhaled air.', answer: 'O₂ drops (21%→16%), CO₂ rises (0.04%→4%), and water vapour rises to saturation.'},
      {question: 'Why is counter-current blood flow inside fish gills so efficient?', answer: 'Blood flows opposite to water, maintaining a positive oxygen concentration gradient along the entire gill length.'},
    ],
  },
  {
    id: 'ss2-bio-2',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'biology',
    order: 2,
    title: 'Excretory Systems & Osmoregulation',
    summary:
      'Detailed structure of the mammalian kidney & nephron, ultrafiltration, selective reabsorption, ADH water balance, dialysis, and osmoregulation in fresh/marine fish.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every drop of blood in your body passes through your two bean-shaped kidneys roughly 300 times every single day! Inside each kidney work about one million microscopic filtering tubes called nephrons—cleaning out toxic urea, reclaiming 100% of glucose and needed water, and keeping your blood salt-and-water balance razor steady whether you drink ten glasses of water or sweat under hot afternoon sun.',
    definitions: [
      {term: 'Nephron', meaning: 'The microscopic structural and functional filtering unit of the mammalian kidney (about 1 million per kidney).'},
      {term: 'Ultrafiltration', meaning: 'High-pressure filtration of small molecules (water, glucose, urea, salts, amino acids) from glomerular capillaries into Bowman’s capsule—leaving blood cells and big proteins behind.'},
      {term: 'Selective Reabsorption', meaning: 'Active and passive recovery of useful substances (ALL glucose, amino acids, needed water and salts) back into blood capillaries along kidney tubules.'},
      {term: 'Osmoregulation', meaning: 'Control of the water and dissolved mineral salt concentration inside blood and body fluids to maintain safe osmotic balance.'},
      {term: 'ADH (Antidiuretic Hormone)', meaning: 'A pituitary hormone that makes kidney collecting ducts more permeable to water when blood is too concentrated, producing small dark urine.'},
      {term: 'Dialysis', meaning: 'Medical treatment using an artificial kidney machine with a semi-permeable membrane to clean urea from blood in patients suffering kidney failure.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Three Steps of Urine Formation Inside One Nephron',
        paragraphs: ['Healthy urine contains water, urea, and excess salts—ZERO glucose and ZERO protein!'],
        bullets: [
          '1. Ultrafiltration (Bowman’s Capsule): Wider afferent arteriole enters vs narrower efferent arteriole leaving creates high pressure pushing water, urea, glucose, and salts through—blocking red cells and big proteins!',
          '2. Selective Reabsorption (Proximal Tubule & Loop of Henle): 100% of glucose & amino acids + most water/salts are actively pumped back into peritubular capillaries.',
          '3. Osmoregulation & Tubular Secretion (Distal Tubule & Collecting Duct): ADH hormone adjusts final water recovery; remaining urea + excess salts/water exit via ureter to the bladder as urine.',
        ],
      },
      {
        heading: 'How ADH Controls Urine Volume (Negative Feedback)',
        paragraphs: ['Watch how smartly the brain’s hypothalamus reacts on hot dry days vs rainy cold days:'],
        bullets: [
          'Dehydrated / Sweating Heavily: Blood concentrated -> Pituitary secretes MORE ADH -> Collecting duct reabsorbs MORE water -> Small volume of dark concentrated urine!',
          'Drank Lots of Water: Blood diluted -> Pituitary secretes LESS ADH -> Collecting duct stays less permeable -> Large volume of pale dilute urine!',
        ],
      },
    ],
    typesList: [
      {name: 'Kidney Cortex', description: 'Outer dark-red layer housing glomeruli and Bowman’s capsules.', example: 'Site of ultrafiltration.'},
      {name: 'Kidney Medulla', description: 'Inner paler layer housing Loops of Henle and collecting ducts.', example: 'Site of water concentration.'},
      {name: 'Freshwater Fish Osmoregulation', description: 'Water floods in by osmosis; drinks little, excretes lots of dilute urine, absorbs salts via gills.', example: 'Tilapia.'},
      {name: 'Marine Fish Osmoregulation', description: 'Water leaves body into salty sea; drinks seawater constantly, pumps excess salts out via gills, passes tiny concentrated urine.', example: 'Atlantic mackerel.'},
    ],
    characteristics: [
      'A healthy adult’s urine contains ZERO glucose (glucose in urine signals diabetes mellitus!) and ZERO protein (protein signals damaged glomeruli!).',
      'Renal artery delivers urea-rich oxygenated blood; renal vein leaves with cleanest blood in the body.',
      'Loop of Henle is extra long in desert animals (camel, desert rat) to save maximum water.',
    ],
    advantages: [
      'Prevents toxic urea buildup, keeps blood pH near 7.4, and prevents cells bursting or shrivelling.',
      'Dialysis machines keep kidney-failure patients alive while awaiting a donor transplant.',
    ],
    disadvantages: [
      'Chronic kidney failure demands expensive lifelong dialysis (2–3 sessions weekly) or scarce kidney transplant.',
      'Low water intake increases painful crystalline kidney stones.',
    ],
    table: {
      title: 'Composition Comparison: Blood Plasma vs Glomerular Filtrate vs Urine',
      headers: ['Substance', 'Blood Plasma', 'Filtrate (Bowman’s)', 'Final Urine'],
      rows: [
        ['Blood Cells & Big Proteins', 'Present', 'Absent (too large!)', 'Absent'],
        ['Glucose', 'Present (~0.1%)', 'Present (~0.1%)', '0% (100% reabsorbed!)'],
        ['Amino Acids', 'Present', 'Present', '0% (100% reabsorbed!)'],
        ['Urea', 'Low (~0.03%)', 'Low (~0.03%)', 'VERY HIGH (~2.0%)'],
        ['Water & Salts', 'Balanced', 'High', 'Adjusted by ADH'],
      ],
    },
    diagram: {
      title: 'Simplified Nephron Pathway',
      ascii:
        '  Afferent -> ( Glomerulus ) -> Efferent    [Ultrafiltration]\n' +
        '              [Bowman’s Cap]\n' +
        '                    |\n' +
        '             [Proximal Tubule]  --> 100% Glucose & Amino acids back to blood\n' +
        '                    |\n' +
        '              \\Loop of Henle/   --> Water/Salt gradient\n' +
        '                    |\n' +
        '             [Collecting Duct]  <-- ADH regulates final water!\n' +
        '                    v\n' +
        '             Urine -> Ureter -> Bladder',
      description: 'Ultrafiltration separates small wastes at high pressure; tubules reclaim everything useful before urine exits.',
    },
    workedExamples: [
      {
        problem: 'A doctor tests a patient’s urine and finds BOTH high glucose AND trace protein. State what EACH finding suggests medically.',
        steps: [
          'Healthy kidneys reabsorb 100% of glucose; high glucose overflowing into urine suggests excess blood sugar (diabetes mellitus).',
          'Healthy glomeruli block giant protein molecules; protein in urine suggests damaged/leaky filtering membranes (kidney disease / nephritis).',
        ],
        answer: 'Glucose in urine → Diabetes mellitus. Protein in urine → Damaged kidney glomeruli (kidney disease / nephritis).',
      },
    ],
    keyPoints: [
      'Wider afferent vs narrower efferent arteriole builds pressure for ultrafiltration.',
      'Proximal tubule reabsorbs 100% of glucose and amino acids.',
      'MORE ADH = MORE water saved = small dark urine; LESS ADH = large pale urine.',
      'Freshwater fish fight flooding (lots of dilute urine); marine fish fight dehydration (drinks seawater).',
    ],
    topicSummary:
      'Mammalian nephrons purify blood through high-pressure ultrafiltration, selective reabsorption of vital glucose/amino acids, and ADH-regulated water balancing inside collecting ducts. Kidney health and osmoregulation protect every cell against toxic waste and osmotic shock.',
    practiceQuestions: [
      {question: 'State the exact structural reason why high pressure builds inside the glomerulus.', answer: 'The incoming afferent arteriole is noticeably wider than the outgoing efferent arteriole.'},
      {question: 'Differentiate between ultrafiltration and selective reabsorption.', answer: 'Ultrafiltration forces all small molecules out of blood by pressure; selective reabsorption reclaims useful glucose, amino acids, and needed water/salts back into blood.'},
      {question: 'Describe how ADH reacts when a student plays football in hot sun without drinking water.', answer: 'Concentrated blood triggers pituitary to secrete MORE ADH, making collecting ducts absorb more water back into blood—producing tiny concentrated urine.'},
      {question: 'Compare osmoregulation in a freshwater tilapia versus a marine Atlantic mackerel.', answer: 'Tilapia drinks little and passes abundant dilute urine; mackerel drinks seawater, excretes salts via gills, and passes tiny concentrated urine.'},
      {question: 'Why are red blood cells and large plasma proteins absent from normal glomerular filtrate?', answer: 'They are physically too large to pass through the tiny filtration pores of the glomerular capillary and Bowman’s capsule membrane.'},
    ],
  },
  {
    id: 'ss2-bio-3',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'biology',
    order: 3,
    title: 'Homeostasis & Hormonal Coordination',
    summary:
      'Negative feedback principle, temperature regulation (skin mechanisms), blood sugar control (insulin & glucagon), and key mammalian endocrine glands & hormones.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Step from air-conditioned classroom into scorching 38°C afternoon sun—yet inside, your body temperature holds miraculously near 37°C! Drink a sweet bottle of malt—yet within an hour your blood glucose settles back cleanly near 90 mg/dL! This brilliant internal balancing act is called HOMEOSTASIS, guided by negative feedback loops and chemical messengers called hormones.',
    definitions: [
      {term: 'Homeostasis', meaning: 'Maintaining a nearly constant, stable internal environment (temperature, blood sugar, water, pH) despite external environmental swings.'},
      {term: 'Negative Feedback', meaning: 'A corrective loop where any rise above or drop below a normal set-point triggers opposite actions returning the body cleanly back to normal.'},
      {term: 'Hormone', meaning: 'A chemical messenger secreted directly into the bloodstream by a ductless endocrine gland to regulate specific target organs.'},
      {term: 'Endocrine Gland', meaning: 'A ductless gland (e.g., pituitary, thyroid, pancreas, adrenal) releasing hormones straight into blood capillaries.'},
      {term: 'Insulin & Glucagon', meaning: 'Antagonistic pancreatic hormones: Insulin LOWERS high blood glucose (converting to glycogen); Glucagon RAISES low blood glucose.'},
      {term: 'Vasodilation / Vasoconstriction', meaning: 'Widening of skin surface arterioles to lose heat when hot vs narrowing them to save heat when cold.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'How Human Skin Regulates Body Temperature (37°C)',
        paragraphs: ['The hypothalamus in the brain acts like an accurate body thermostat:'],
        bullets: [
          'When Too Hot: Sweat glands release sweat (evaporation cools skin!), surface blood vessels widen (vasodilation -> radiates heat out), hair erector muscles relax (hair lies flat).',
          'When Too Cold: Sweating stops, surface vessels narrow (vasoconstriction -> keeps warm blood deep inside!), skeletal muscles shiver (generates friction/respiration heat!), hair stands up trapping insulating air.',
        ],
      },
      {
        heading: 'Controlling Blood Sugar (Liver + Pancreas Teamwork)',
        paragraphs: ['Islets of Langerhans inside the pancreas monitor blood glucose every second:'],
        bullets: [
          'After a heavy yam/rice meal (Blood Sugar HIGH): Pancreas secretes INSULIN → liver & muscles absorb glucose and store it as insoluble GLYCOGEN.',
          'During fasting / heavy play (Blood Sugar LOW): Pancreas secretes GLUCAGON → liver breaks stored GLYCOGEN back into soluble GLUCOSE releasing it into blood.',
          'Diabetes Mellitus: Occurs when the pancreas makes insufficient insulin (or cells ignore it), leaving dangerous sugar trapped in blood and overflowing into urine.',
        ],
      },
    ],
    typesList: [
      {name: 'Pituitary Gland ("Master Gland")', description: 'Brain base gland controlling growth and other glands.', example: 'ADH, Growth Hormone, FSH, LH.'},
      {name: 'Thyroid Gland', description: 'Neck gland regulating metabolic speed (needs iodine!).', example: 'Thyroxine (low iodine -> goitre!).'},
      {name: 'Adrenal Glands', description: 'Sit atop kidneys; trigger "fight-or-flight" surge.', example: 'Adrenaline (raises heart rate & blood sugar fast).'},
      {name: 'Pancreas (Dual Gland)', description: 'Releases digestive juice (duct) AND hormones (blood).', example: 'Insulin & Glucagon.'},
    ],
    characteristics: [
      'Hormones travel in blood slowly but produce longer-lasting widespread effects than rapid nerve impulses.',
      'Target organs possess exact surface receptors matching their specific hormone.',
      'Most homeostatic systems operate by negative feedback—preventing dangerous extremes.',
    ],
    advantages: [
      'Constant 37°C temperature keeps human brain and body enzymes working near peak speed in both hot sun and chilly harmattan.',
      'Emergency adrenaline readies muscles instantaneously to flee danger.',
    ],
    disadvantages: [
      'Too little insulin causes diabetes mellitus; too little thyroxine in children causes cretinism/goitre.',
      'Excess thyroxine causes restlessness, rapid heartbeat, and bulging eyes.',
    ],
    table: {
      title: 'Key Endocrine Glands & Hormones Master Table',
      headers: ['Gland', 'Hormone', 'Main Effect', 'Disorder if Deficient'],
      rows: [
        ['Pituitary', 'Growth Hormone / ADH', 'Bone growth / water saving', 'Dwarfism / diabetes insipidus'],
        ['Thyroid', 'Thyroxine (needs I₂)', 'Controls metabolic rate', 'Goitre, cretinism, sluggishness'],
        ['Pancreas', 'Insulin', 'Lowers high blood glucose', 'Diabetes mellitus'],
        ['Pancreas', 'Glucagon', 'Raises low blood glucose', 'Hypoglycaemia (fainting)'],
        ['Adrenal', 'Adrenaline', 'Fight-or-flight speed & sugar', 'Weak stress response'],
        ['Ovaries / Testes', 'Oestrogen / Testosterone', 'Secondary sexual traits', 'Delayed/absent puberty traits'],
      ],
    },
    diagram: {
      title: 'Blood Glucose Negative Feedback Loop',
      ascii:
        '   HIGH Sugar (after meal) -> Pancreas -> INSULIN  -> Liver stores GLYCOGEN -> Normal!\n' +
        '   LOW  Sugar (fasting)    -> Pancreas -> GLUCAGON -> Liver breaks GLYCOGEN -> Normal!',
      description: 'Insulin and glucagon act oppositely to keep blood sugar cleanly within a safe narrow band.',
    },
    workedExamples: [
      {
        problem: 'Compare how a student’s skin blood vessels behave at 2 PM under hot sun versus 6 AM during chilly December harmattan.',
        steps: [
          'Hot afternoon: Body needs to dump excess heat → arterioles near skin surface dilate (vasodilation) bringing warm blood near skin to radiate heat.',
          'Cold morning: Body must conserve core heat → arterioles constrict (vasoconstriction) diverting warm blood inward away from cool air.',
        ],
        answer: 'Hot 2 PM: vasodilation + heavy sweating. Cold 6 AM: vasoconstriction + no sweat + shivering.',
      },
    ],
    keyPoints: [
      'Hypothalamus controls body temperature; Pancreas controls blood glucose.',
      'Insulin LOWERS sugar (Glucose → Glycogen); Glucagon RAISES sugar (Glycogen → Glucose).',
      'Endocrine glands have NO ducts (secrete into blood); Exocrine glands HAVE ducts (sweat, saliva).',
      'Iodine is essential for making thyroxine—why Nigerians use iodized salt to prevent goitre!',
    ],
    topicSummary:
      'Homeostasis uses negative feedback loops and blood-borne hormones to hold temperature, water, pH, and glucose tightly steady. Teamwork among the hypothalamus, skin, liver, pancreas, pituitary, thyroid, and adrenal glands protects enzyme performance and survival.',
    practiceQuestions: [
      {question: 'Define homeostasis and explain negative feedback with one example.', answer: 'Keeping internal conditions stable despite outside changes. Negative feedback reverses deviations—e.g., high blood sugar triggers insulin to lower it back to normal.'},
      {question: 'State four actions taken by the human body when overheated during hard exercise.', answer: 'Sweating increases, surface blood vessels dilate (vasodilation), hairs lie flat, and metabolic heat slows slightly.'},
      {question: 'Distinguish clearly between insulin and glucagon.', answer: 'Insulin lowers high blood glucose by converting it to glycogen; glucagon raises low blood glucose by converting glycogen back to glucose.'},
      {question: 'Why does a lack of iodine in the diet cause a swollen neck (goitre)?', answer: 'Thyroid gland needs iodine to synthesize thyroxine; low iodine forces the gland to enlarge working overtime trying to make the hormone.'},
      {question: 'Give three differences between hormonal control and nervous control.', answer: 'Hormones travel in blood (slower, longer-lasting, widespread) whereas nerve impulses travel along neurons (ultra-fast, brief, targeted).'},
    ],
  },
  {
    id: 'ss2-biology-t1-s1',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'biology',
    order: 4,
    title: 'Classification & Evolutionary Trends',
    summary:
      'Plant divisions (Thallophyta, Bryophyta, Pteridophyta, Spermatophyta) and animal phyla (invertebrates & chordates), highlighting major evolutionary leaps from simple to complex.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Trace life from slimy pond algae to giant mahogany trees, or from simple sponges to intelligent mammals, and clear step-by-step evolutionary upgrades jump right out! Biologists map how plants conquered dry land (roots → vascular pipes → seeds → flowers) and how animals upgraded body plans (symmetry → coelom → jointed legs → backbone → warm blood).',
    definitions: [
      {term: 'Bryophyte', meaning: 'Simple non-vascular land plants (mosses, liverworts) lacking true roots/stems/xylem; need damp shade and water for sperm to swim.'},
      {term: 'Pteridophyte', meaning: 'Seedless vascular land plants (ferns) possessing true roots, stems, xylem, phloem, and fronds—reproducing via spores.'},
      {term: 'Gymnosperm', meaning: 'Seed plants bearing "naked" seeds exposed on woody cones rather than enclosed inside fruits (e.g., pine, cycad).'},
      {term: 'Angiosperm', meaning: 'Most advanced flowering plants producing seeds safely enclosed inside protective fruits (monocots & dicots).'},
      {term: 'Vertebrate (Chordate)', meaning: 'An animal possessing a dorsal hollow nerve cord and an internal vertebral column (backbone) protecting the spinal cord.'},
      {term: 'Poikilothermic vs Homoiothermic', meaning: 'Cold-blooded (body temp shifts with surroundings: fish, frog, lizard) vs warm-blooded (steady constant temp: birds & mammals).'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Evolutionary Trends in Plants (Simple → Advanced)',
        paragraphs: ['Each plant division solved one major obstacle to living on dry sunny land:'],
        bullets: [
          '1. Thallophyta (Algae, Spirogyra): Aquatic, no roots/stems/vascular tissue.',
          '2. Bryophyta (Mosses): Tiny damp-land pioneers with rhizoids, NO xylem/phloem, swimming sperm.',
          '3. Pteridophyta (Ferns): True roots, stems, vascular xylem/phloem — still need water for spore-stage fertilization!',
          '4. Gymnosperms (Pines): True seeds + pollen (no water needed for fertilization!), naked seeds on cones.',
          '5. Angiosperms (Flowering Plants): Flowers for insect/wind pollination + enclosed protective fruits for animal dispersal—dominates Earth!',
        ],
      },
      {
        heading: 'Five Vertebrate Classes (Aquaculture → Mammals)',
        paragraphs: ['Spot how skin, breathing, and reproduction evolve onto land:'],
        bullets: [
          'Pisces (Fish): Wet scales, fins, gills, 2-chambered heart, cold-blooded.',
          'Amphibia (Frogs/Toads): Moist naked skin, lungs + skin, 3-chambered heart, lays eggs in water.',
          'Reptilia (Lizards/Snakes/Turtles): Dry horny scales, lungs, leathery shelled eggs on land, cold-blooded.',
          'Aves (Birds): Feathers, wings, hollow light bones, 4-chambered heart, warm-blooded, hard-shelled eggs.',
          'Mammalia (Humans/Goats/Bats): Hair/fur, mammary glands (milk!), diaphragm, 4-chambered heart, warm-blooded, live birth (most).',
        ],
      },
    ],
    typesList: [
      {name: 'Arthropoda (Largest Phylum!)', description: 'Jointed legs, segmented body, chitin exoskeleton.', example: 'Insects (6 legs), spiders (8), crabs (10), millipedes.'},
      {name: 'Mollusca', description: 'Soft unsegmented body, muscular foot, often calcium shell.', example: 'Giant African snail, octopus, mussel.'},
      {name: 'Annelida', description: 'True segmented cylindrical worms with chaetae bristles.', example: 'Earthworm, leech.'},
      {name: 'Chordata (Vertebrates)', description: 'Internal backbone enclosing spinal cord.', example: 'Fish, amphibians, reptiles, birds, mammals.'},
    ],
    characteristics: [
      'Moving up plant divisions progresses from aquatic → damp land → fully dry land reproduction via pollen & seeds.',
      'Only Aves (birds) and Mammalia (mammals) have 4-chambered hearts AND warm blood (homoiothermic)!',
      'Insects have 3 body parts (head, thorax, abdomen) and 3 pairs of legs (6 total).',
    ],
    advantages: [
      'Angiosperm flowers and fruits recruit insects, birds, and bats for fast targeted pollination and wide seed spread.',
      'Warm blood allows birds and mammals to hunt actively even in cold nights or chilly seasons.',
    ],
    disadvantages: [
      'Warm-blooded animals burn far more food daily just to stay near 37°C compared with cold-blooded lizards.',
      'Mosses and ferns cannot colonize dry deserts because fertilization still demands liquid water.',
    ],
    table: {
      title: 'Five Vertebrate Classes Quick Mastery Table',
      headers: ['Class', 'Body Covering', 'Heart Chambers', 'Blood Temp', 'Reproduction'],
      rows: [
        ['Pisces (Fish)', 'Wet scales', '2 chambers', 'Cold-blooded', 'Soft eggs in water'],
        ['Amphibia (Frog)', 'Moist bare skin', '3 chambers', 'Cold-blooded', 'Jelly eggs in water'],
        ['Reptilia (Lizard)', 'Dry horny scales', '3 (partial 4)', 'Cold-blooded', 'Leathery eggs on land'],
        ['Aves (Bird)', 'Feathers', '4 chambers', 'Warm-blooded', 'Hard-shelled eggs'],
        ['Mammalia (Human)', 'Hair / fur', '4 chambers', 'Warm-blooded', 'Live birth + milk'],
      ],
    },
    diagram: {
      title: 'Plant Evolutionary Ladder (Water → Dry Land Dominance)',
      ascii:
        '  Algae (Water) -> Mosses (Damp) -> Ferns (+Xylem!) -> Conifers (+Seeds!) -> Flowering (+Fruit!)',
      description: 'Each step unlocked taller size, stronger support, and independence from standing water.',
    },
    workedExamples: [
      {
        problem: 'A student captures a dry-skinned crawling creature with 4 pairs of legs, 2 body regions, and NO wings or antennae. Classify it to Phylum and Class.',
        steps: [
          'Jointed legs + exoskeleton -> Phylum Arthropoda.',
          '4 pairs of legs (8 legs), 2 body regions (cephalothorax + abdomen), NO wings/antennae -> Class Arachnida (spider/scorpion/tick).',
        ],
        answer: 'Phylum Arthropoda, Class Arachnida (NOT Insecta — insects have 6 legs and antennae!).',
      },
    ],
    keyPoints: [
      'Plant progression: Algae → Bryophytes (moss) → Pteridophytes (fern, xylem!) → Gymnosperms (cones) → Angiosperms (flowers + fruits).',
      'Insecta = 6 legs, 3 body parts; Arachnida = 8 legs, 2 body parts.',
      'Only Birds & Mammals are warm-blooded with true 4-chambered hearts.',
    ],
    topicSummary:
      'Biological classification reveals logical evolutionary upgrades across both plants and animals—from damp-loving mosses to fruit-bearing angiosperms, and from aquatic fish to warm-blooded milk-nursing mammals.',
    practiceQuestions: [
      {question: 'State the main evolutionary advantage angiosperms possess over ferns.', answer: 'Angiosperms produce pollen, seeds, flowers, and enclosed fruits, allowing reproduction and dispersal on dry land without swimming water.'},
      {question: 'Give three differences between Class Insecta and Class Arachnida.', answer: 'Legs (6 vs 8), body regions (3 vs 2), and antennae/wings (present vs absent).'},
      {question: 'Name the two vertebrate classes that are warm-blooded (homoiothermic) with 4-chambered hearts.', answer: 'Aves (birds) and Mammalia (mammals).'},
      {question: 'Differentiate between gymnosperms and angiosperms with one example each.', answer: 'Gymnosperms have naked seeds on cones (pine); angiosperms enclose seeds inside fruits (mango/maize).'},
      {question: 'Give two ways a toad is still tied to water despite having lungs.', answer: 'It lays jelly-coated eggs in water, its tadpoles breathe using gills, and adult skin must stay moist.'},
    ],
  },
];
