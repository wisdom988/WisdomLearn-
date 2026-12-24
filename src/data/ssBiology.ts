import type {LessonTopic} from '../types';

export const SS_BIOLOGY_TOPICS: LessonTopic[] = [
  // ===================== SS1 FIRST TERM =====================
  {
    id: 'ss1-bio-1',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'biology',
    order: 1,
    title: 'Recognizing Living Things & Classification',
    summary: 'Characteristics of living things (MR NIGER D), differences between plants and animals, and the five kingdoms.',
    readMinutes: 10,
    definitions: [
      {term: 'Taxonomy', meaning: 'Science of naming, identifying, and classifying living organisms.'},
      {term: 'Binomial Nomenclature', meaning: 'Two-part scientific naming system (Genus + species), e.g., Homo sapiens, Zea mays.'},
    ],
    formulas: [
      {label: 'MR NIGER D', expression: 'Movement, Respiration, Nutrition, Irritability, Growth, Excretion, Reproduction, Death'},
    ],
    notes: [
      'Classification hierarchy from largest to smallest: Kingdom → Phylum/Division → Class → Order → Family → Genus → Species.',
      'The five kingdoms: Monera (bacteria), Protista (Amoeba, Euglena), Fungi (mushrooms, yeast), Plantae, and Animalia.',
      'Always underline handwritten scientific names separately in WAEC exams (e.g., Homo sapiens).',
    ],
    workedExamples: [
      {
        problem: 'Explain why Euglena is considered both plant-like and animal-like.',
        steps: ['Plant-like: possesses chloroplasts for photosynthesis and stores paramylon.', 'Animal-like: has flagellum for movement, eyespot, contractile vacuole, and lacks cellulose cell wall.'],
        answer: 'Exhibits features of both kingdoms (Protista).',
      },
    ],
    diagram: {
      title: 'Five Kingdoms Hierarchy',
      ascii: `Kingdom (broadest)
  └─ Phylum / Division
       └─ Class → Order → Family → Genus → Species (most specific)`,
      description: 'Organisms sharing the same species can interbreed to produce fertile offspring.',
    },
    practiceQuestions: [
      {question: 'Which kingdom do mushrooms and yeast belong to?', answer: 'Fungi', explanation: 'Eukaryotes with chitin cell walls and saprophytic nutrition.'},
    ],
  },
  {
    id: 'ss1-bio-2',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'biology',
    order: 2,
    title: 'The Cell: Structure, Functions & Environment',
    summary: 'Plant vs animal cells, organelles, diffusion, osmosis, active transport, plasmolysis, and turgidity.',
    readMinutes: 12,
    definitions: [
      {term: 'Osmosis', meaning: 'Movement of water molecules from a region of lower solute concentration (dilute) to higher solute concentration across a selectively permeable membrane.'},
      {term: 'Plasmolysis', meaning: 'Shrinkage of plant cell cytoplasm away from the cell wall when placed in a hypertonic solution.'},
    ],
    formulas: [
      {label: 'Active Transport', expression: 'Low conc. → High conc. (requires ATP energy)'},
    ],
    notes: [
      'Plant cells have cellulose cell wall, chloroplasts, and a large central vacuole. Animal cells lack these but have centrioles and lysosomes.',
      'Red blood cells burst (hemolyze) in pure water because they lack a rigid cell wall; plant cells merely become turgid.',
    ],
    workedExamples: [
      {
        problem: 'What happens to a raw yam strip soaked in concentrated salt solution for 1 hour?',
        steps: ['Salt water is hypertonic to yam cell sap.', 'Water exits cells by osmosis → yam becomes soft, flaccid, and loses mass.'],
        answer: 'Becomes flaccid/plasmolyzed and shrinks.',
      },
    ],
    diagram: {
      title: 'Plant Cell Schematic',
      ascii: `┌───────────────────────┐ Cell wall (cellulose)
│ ┌───────────────────┐ │ Cell membrane
│ │ [Vacuole]  (Nuc)  │ │
│ │   o Chloroplast   │ │
│ └───────────────────┘ │
└───────────────────────┘`,
      description: 'The rigid outer wall resists bursting when the central vacuole fills with water.',
    },
    practiceQuestions: [
      {question: 'Name the organelle known as the powerhouse of the cell.', answer: 'Mitochondrion', explanation: 'Site of aerobic cellular respiration releasing ATP.'},
    ],
  },
  {
    id: 'ss1-bio-3',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'biology',
    order: 3,
    title: 'Plant & Animal Nutrition (Photosynthesis)',
    summary: 'Light and dark reactions of photosynthesis, mineral requirements, food classes, and food tests.',
    readMinutes: 12,
    definitions: [
      {term: 'Photosynthesis', meaning: 'Process by which green plants make organic food (glucose) from CO₂ and water using sunlight and chlorophyll.'},
    ],
    formulas: [
      {label: 'Photosynthesis Equation', expression: '6CO₂ + 6H₂O --sunlight/chlorophyll--> C₆H₁₂O₆ + 6O₂'},
    ],
    notes: [
      'Deficiency symptoms: Nitrogen → stunted growth & chlorosis; Magnesium → yellowing between leaf veins; Iron → pale young leaves.',
      'Protein test: Biuret test turns purple/violet. Fats test: Sudan III turns red / translucent paper mark.',
    ],
    workedExamples: [
      {
        problem: 'Why is a leaf boiled in ethanol before testing for starch with iodine?',
        steps: ['Ethanol extracts green chlorophyll so any blue-black iodine color change is clearly visible.'],
        answer: 'To decolorize the leaf by removing chlorophyll.',
      },
    ],
    diagram: {
      title: 'Leaf Photosynthesis Flow',
      ascii: `Sunlight + CO₂ (stomata) + H₂O (xylem)
            ▼
       [Chloroplast]
            ▼
   Glucose (phloem) + O₂ (released)`,
      description: 'Light stage splits water (photolysis); dark stage (Calvin cycle) fixes CO₂ into glucose.',
    },
    practiceQuestions: [
      {question: 'Which mineral ion is central to the chlorophyll molecule?', answer: 'Magnesium (Mg²⁺)', explanation: 'Without magnesium, leaves turn yellow.'},
    ],
  },
  // ===================== SS1 SECOND TERM =====================
  {
    id: 'ss1-bio-4',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'biology',
    order: 4,
    title: 'Basic Ecological Concepts & Ecosystems',
    summary: 'Habitat, niche, biotic/abiotic factors, food chains/webs, energy flow, and ecological pyramids.',
    readMinutes: 11,
    definitions: [
      {term: 'Ecosystem', meaning: 'Self-sustaining functional unit made of living (biotic) organisms interacting with non-living (abiotic) environment.'},
      {term: 'Trophic Level', meaning: 'Feeding step in a food chain (producer, primary consumer, secondary consumer, decomposer).'},
    ],
    formulas: [
      {label: '10% Energy Rule', expression: 'Only ~10% of energy passes to the next trophic level.'},
    ],
    notes: [
      'Food chains always begin with a green plant producer (or phytoplankton in water).',
      'Decomposers (bacteria and fungi) recycle nutrients back into the soil.',
    ],
    workedExamples: [
      {
        problem: 'If grass captures 10,000 kJ of energy, how much reaches a hawk (3rd trophic consumer)?',
        steps: ['Grass (10,000) → Grasshopper (1,000) → Lizard (100) → Hawk (10 kJ).'],
        answer: '10 kJ',
      },
    ],
    diagram: {
      title: 'Pyramid of Energy',
      ascii: `         [Hawk]         10 kJ
       [Lizard]        100 kJ
    [Grasshopper]    1,000 kJ
  [Green Plants]    10,000 kJ`,
      description: 'Pyramids of energy are always upright because energy is lost as heat at every transfer.',
    },
    practiceQuestions: [
      {question: 'State the role of fungi and bacteria in an ecosystem.', answer: 'Decomposers', explanation: 'Break down dead organic matter and recycle nutrients.'},
    ],
  },
  {
    id: 'ss1-bio-5',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'biology',
    order: 5,
    title: 'Nutrient Cycles (Carbon, Nitrogen & Water)',
    summary: 'How carbon, nitrogen, and water circulate naturally through soil, organisms, and atmosphere.',
    readMinutes: 11,
    definitions: [
      {term: 'Nitrogen Fixation', meaning: 'Converting atmospheric N₂ gas into usable nitrates (by lightning, Azotobacter, or Rhizobium in legume root nodules).'},
    ],
    formulas: [
      {label: 'Carbon Balance', expression: 'Respiration / Combustion add CO₂  |  Photosynthesis removes CO₂'},
    ],
    notes: [
      'Denitrifying bacteria (Pseudomonas) reduce nitrates back to N₂ gas in waterlogged soils — harmful to farming.',
      'Crop rotation with cowpea/groundnuts restores soil nitrates naturally via Rhizobium bacteria.',
    ],
    workedExamples: [
      {
        problem: 'How do legumes like beans enrich Nigerian farmland?',
        steps: ['Their root nodules house symbiotic Rhizobium bacteria that fix atmospheric nitrogen into nitrates.'],
        answer: 'Symbiotic nitrogen fixation inside root nodules.',
      },
    ],
    diagram: {
      title: 'Nitrogen Cycle Summary',
      ascii: `N₂ (air) ──fixation──► Nitrates (soil) ──► Plant protein
    ▲                        ▲                    │
denitrification          nitrification         death/decay
    │                        │                    ▼
    └──── Pseudomonas ─── Nitrites ◄──── Ammonia (NH₃)`,
      description: 'Multiple specialized soil bacteria drive every step of the cycle.',
    },
    practiceQuestions: [
      {question: 'Name the bacteria found in legume root nodules.', answer: 'Rhizobium', explanation: 'Fixes N₂ into nitrogen compounds usable by plants.'},
    ],
  },
  {
    id: 'ss1-bio-6',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'biology',
    order: 6,
    title: 'Cellular Respiration & Microorganisms',
    summary: 'Aerobic vs anaerobic respiration, ATP, useful vs harmful microorganisms, and malaria/cholera prevention.',
    readMinutes: 11,
    definitions: [
      {term: 'Aerobic Respiration', meaning: 'Complete breakdown of glucose using oxygen to release large amounts of energy (38 ATP).'},
    ],
    formulas: [
      {label: 'Aerobic', expression: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy (38 ATP)'},
      {label: 'Anaerobic (Yeast)', expression: 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ + 2 ATP'},
    ],
    notes: [
      'Malaria is caused by Plasmodium (protozoan) and transmitted by the female Anopheles mosquito vector.',
      'Control vectors by clearing stagnant water, sleeping under treated nets (ITNs), and proper waste disposal.',
    ],
    workedExamples: [
      {
        problem: 'Distinguish between the causative organism and the vector of malaria.',
        steps: ['Causative organism = Plasmodium (lives inside blood cells). Vector = Female Anopheles mosquito (carries it between humans).'],
        answer: 'Plasmodium causes malaria; female Anopheles spreads it.',
      },
    ],
    diagram: {
      title: 'Vector vs Pathogen Link',
      ascii: `Infected Person ──► Vector (Female Anopheles) ──► Healthy Person
                         (carries Plasmodium)`,
      description: 'Breaking the vector stage stops disease transmission across communities.',
    },
    practiceQuestions: [
      {question: 'What causes muscle cramps during intense sprinting?', answer: 'Lactic acid buildup', explanation: 'Product of anaerobic respiration in muscle cells.'},
    ],
  },
  // ===================== SS1 THIRD TERM =====================
  {
    id: 'ss1-bio-7',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'biology',
    order: 7,
    title: 'Tissues, Supporting Systems & Skeletons',
    summary: 'Hydrostatic, exo-, and endoskeletons; axial vs appendicular skeleton; joint types and antagonistic muscles.',
    readMinutes: 11,
    definitions: [
      {term: 'Ligament', meaning: 'Tough fibrous band joining bone to bone across a joint.'},
      {term: 'Tendon', meaning: 'Inelastic cord connecting muscle to bone.'},
    ],
    formulas: [
      {label: 'Mammalian Dental Note', expression: 'Human adult formula: I 2/2, C 1/1, P 2/2, M 3/3 = 32 teeth'},
    ],
    notes: [
      'Hinge joints (knee, elbow) allow movement in one plane; ball-and-socket joints (shoulder, hip) allow movement in all planes.',
      'Biceps (flexor) and triceps (extensor) work antagonistically to bend and straighten the arm.',
    ],
    workedExamples: [
      {
        problem: 'Which bone tissue lubricates moving joints?',
        steps: ['Synovial fluid reduces friction between smooth articular cartilage surfaces.'],
        answer: 'Synovial fluid (secreted by synovial membrane)',
      },
    ],
    diagram: {
      title: 'Synovial Joint Structure',
      ascii: `   [ Bone 1 ]
   (cartilage)  <-- reduces friction
   ~synovial fluid~
   (cartilage)
   [ Bone 2 ]   (held by ligaments)`,
      description: 'Smooth cartilage plus synovial fluid prevent painful bone-on-bone grinding.',
    },
    practiceQuestions: [
      {question: 'Give one example of a ball-and-socket joint.', answer: 'Shoulder (or hip) joint', explanation: 'Permits wide rotational movement.'},
    ],
  },
  {
    id: 'ss1-bio-8',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'biology',
    order: 8,
    title: 'Digestive System & Enzymes',
    summary: 'Alimentary canal organs, properties of enzymes, digestion of carbs/proteins/fats, and absorption via villi.',
    readMinutes: 11,
    definitions: [
      {term: 'Peristalsis', meaning: 'Wave-like rhythmic muscular contraction pushing food forward through the gut.'},
    ],
    formulas: [
      {label: 'Starch Digestion', expression: 'Starch --amylase--> Maltose --maltase--> Glucose'},
    ],
    notes: [
      'Bile (made in liver, stored in gall bladder) emulsifies fats into tiny droplets — physical breakdown, NOT enzymatic.',
      'Villi in the ileum maximize surface area with thin walls, dense capillaries, and lacteals for rapid absorption.',
    ],
    workedExamples: [
      {
        problem: 'Where does protein digestion begin and what enzyme initiates it?',
        steps: ['Stomach, using pepsin (activated by HCl at low pH ~2).'],
        answer: 'Stomach — pepsin',
      },
    ],
    diagram: {
      title: 'Digestive Tract Sites',
      ascii: `Mouth (amylase) → Stomach (pepsin/HCl) → Duodenum (bile/pancreatic) → Ileum (absorption)`,
      description: 'Each region maintains its optimal pH for its specific enzymes.',
    },
    practiceQuestions: [
      {question: 'Where is bile produced?', answer: 'The liver', explanation: 'Stored in the gall bladder and released into the duodenum.'},
    ],
  },
  {
    id: 'ss1-bio-9',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'biology',
    order: 9,
    title: 'Transport System in Plants & Animals',
    summary: 'Blood components, arteries/veins/capillaries, heart double circulation, xylem, phloem, and transpiration.',
    readMinutes: 12,
    definitions: [
      {term: 'Transpiration', meaning: 'Loss of water vapor from aerial parts of a plant mainly through leaf stomata.'},
    ],
    formulas: [
      {label: 'Transport Tissues', expression: 'Xylem: water & minerals (up) | Phloem: sugars/food (both ways)'},
    ],
    notes: [
      'Arteries carry blood away from the heart (thick muscular walls, no valves except semilunar). Veins carry blood toward the heart (thin walls, valves prevent backflow).',
      'RBCs lack nuclei when mature to pack maximum hemoglobin for oxygen transport.',
    ],
    workedExamples: [
      {
        problem: 'State two environmental factors that increase transpiration rate.',
        steps: ['Higher temperature, stronger wind, lower humidity, brighter light (opens stomata).'],
        answer: 'High temperature and wind (or low humidity).',
      },
    ],
    diagram: {
      title: 'Human Double Circulation',
      ascii: `     [Lungs]
      ▲   │
      │   ▼
  [RV] [LV]   Heart pumps O₂-poor blood to lungs,
  [RA] [LA]   then O₂-rich blood to entire body`,
      description: 'Separating left (oxygenated) and right (deoxygenated) chambers keeps pressure high and efficient.',
    },
    practiceQuestions: [
      {question: 'Which plant vessel transports manufactured sugar?', answer: 'Phloem (translocation)', explanation: 'Moves sucrose from leaves to roots and fruits.'},
    ],
  },

  // ===================== SS2 FIRST TERM =====================
  {
    id: 'ss2-bio-1',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'biology',
    order: 1,
    title: 'Respiratory Systems & Gaseous Exchange',
    summary: 'Gills, tracheal system, lungs, alveoli adaptations, and mechanism of inhalation/exhalation.',
    readMinutes: 10,
    definitions: [
      {term: 'Gaseous Exchange', meaning: 'Diffusion of O₂ into and CO₂ out of an organism across a moist respiratory surface.'},
    ],
    formulas: [
      {label: 'Inhalation Sequence', expression: 'Diaphragm contracts (flattens) → Volume ↑ → Pressure ↓ → Air rushes IN'},
    ],
    notes: [
      'Efficient respiratory surfaces are thin, moist, richly supplied with blood capillaries, and have huge surface area.',
    ],
    workedExamples: [
      {
        problem: 'Why do fish die quickly out of water?',
        steps: ['Gill filaments stick together in air, drastically shrinking surface area for oxygen diffusion, and quickly dry out.'],
        answer: 'Gill filaments collapse and dry up in air.',
      },
    ],
    diagram: {
      title: 'Alveolus Gas Exchange',
      ascii: `  Air sac (O₂ high) ──O₂──► Capillary (RBC)
                    ◄──CO₂─ (CO₂ high)`,
      description: 'One-cell-thick alveolar and capillary walls make diffusion nearly instantaneous.',
    },
    practiceQuestions: [
      {question: 'What respiratory organ does a grasshopper use?', answer: 'Tracheal system (via spiracles)', explanation: 'Delivers air directly to body tissues.'},
    ],
  },
  {
    id: 'ss2-bio-2',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'biology',
    order: 2,
    title: 'Excretory Systems & Osmoregulation',
    summary: 'Nephron structure, ultrafiltration, selective reabsorption, liver/skin/lungs excretion, and kidney care.',
    readMinutes: 11,
    definitions: [
      {term: 'Ultrafiltration', meaning: 'Pressure-driven filtration of small solutes and water from blood into Bowman’s capsule.'},
    ],
    formulas: [
      {label: 'Excretory Organs', expression: 'Kidneys: urea/water/salts | Lungs: CO₂/water | Skin: sweat'},
    ],
    notes: [
      'Glucose and amino acids are 100% reabsorbed in the proximal convoluted tubule — glucose in urine indicates diabetes mellitus.',
      'ADH (antidiuretic hormone) signals collecting ducts to reabsorb more water when dehydrated.',
    ],
    workedExamples: [
      {
        problem: 'Explain why large proteins do not appear in normal urine.',
        steps: ['Blood protein molecules are too large to pass through the filtration pores of the glomerulus.'],
        answer: 'Too large to pass through glomerular filtration pores.',
      },
    ],
    diagram: {
      title: 'Nephron Functional Steps',
      ascii: `Glomerulus (filtration) → PCT (glucose reabsorbed) → Loop of Henle (water) → Collecting duct (ADH) → Urine`,
      description: 'Filters wastes cleanly while conserving essential nutrients and water.',
    },
    practiceQuestions: [
      {question: 'Which hormone controls water reabsorption in kidneys?', answer: 'ADH (Vasopressin)', explanation: 'Secreted by the pituitary gland.'},
    ],
  },
  {
    id: 'ss2-bio-3',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'biology',
    order: 3,
    title: 'Homeostasis & Hormonal Coordination',
    summary: 'Negative feedback, pancreas (insulin/glucagon), thyroid, adrenaline, pituitary, and plant auxins.',
    readMinutes: 11,
    definitions: [
      {term: 'Homeostasis', meaning: 'Maintaining a constant internal body environment (temperature, blood sugar, water, pH) despite external changes.'},
    ],
    formulas: [
      {label: 'Blood Glucose Pair', expression: 'High sugar → Insulin (stores glycogen) | Low sugar → Glucagon (releases glucose)'},
    ],
    notes: [
      'Pituitary is the master gland. Adrenaline triggers fight-or-flight (faster heartbeat, raised blood sugar).',
      'Auxins accumulate on the shaded side of plant shoots, stimulating faster cell elongation so shoots bend toward light (phototropism).',
    ],
    workedExamples: [
      {
        problem: 'Why do plant shoots grow toward sunlight from a window?',
        steps: ['Light pushes auxins to the shaded side; higher auxin causes shaded cells to elongate faster, bending the tip toward light.'],
        answer: 'Positive phototropism driven by auxin redistribution.',
      },
    ],
    diagram: {
      title: 'Blood Sugar Negative Feedback',
      ascii: `Sugar ↑ → Pancreas (Insulin) → Liver stores glycogen → Sugar normal`,
      description: 'Every corrective loop pulls deviated values back to the normal set point.',
    },
    practiceQuestions: [
      {question: 'Which hormone prepares the body for emergencies?', answer: 'Adrenaline', explanation: 'Secreted by adrenal medulla.'},
    ],
  },
  // ===================== SS2 SECOND TERM =====================
  {
    id: 'ss2-bio-4',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'biology',
    order: 4,
    title: 'Nervous System & Sense Organs',
    summary: 'Neurons, synapse, reflex arc, brain regions (cerebrum, cerebellum, medulla), mammalian eye and ear.',
    readMinutes: 12,
    definitions: [
      {term: 'Reflex Action', meaning: 'Rapid, automatic, involuntary response to a stimulus mediated via the spinal cord.'},
    ],
    formulas: [
      {label: 'Reflex Arc Pathway', expression: 'Stimulus → Receptor → Sensory → Relay → Motor → Effector'},
    ],
    notes: [
      'Cerebrum controls voluntary thought/memory. Cerebellum coordinates balance/posture. Medulla oblongata controls involuntary heartbeat/breathing.',
      'Rods see dim light (black/white); cones see bright light and colors at the fovea.',
    ],
    workedExamples: [
      {
        problem: 'Trace the nerve pathway when your hand accidentally touches a hot pot.',
        steps: ['Skin pain receptor → sensory neuron → spinal relay neuron → motor neuron → arm muscle pulls hand back.'],
        answer: 'Spinal reflex arc bypasses conscious brain delay for speed.',
      },
    ],
    diagram: {
      title: 'Brain Main Regions',
      ascii: `     [  Cerebrum  ]   thinking, memory, senses
    (Cerebellum)     balance & coordination
         || Medulla  heartbeat & breathing`,
      description: 'Damage to the medulla is fatal because it governs vital autonomic rhythms.',
    },
    practiceQuestions: [
      {question: 'Which part of the brain controls balance?', answer: 'Cerebellum', explanation: 'Coordinates muscular equilibrium.'},
    ],
  },
  {
    id: 'ss2-bio-5',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'biology',
    order: 5,
    title: 'Reproduction in Plants & Animals',
    summary: 'Pollination, fertilization, seed dispersal, germination, menstrual cycle, placenta, and metamorphosis.',
    readMinutes: 12,
    definitions: [
      {term: 'Pollination', meaning: 'Transfer of pollen grains from anther to stigma of a flower.'},
    ],
    formulas: [
      {label: 'Germination Conditions', expression: 'Water + Oxygen + Suitable Warmth (W-O-W)'},
    ],
    notes: [
      'Insect-pollinated flowers (e.g. Pride of Barbados, hibiscus) have bright petals, scent, nectar, and sticky pollen. Wind-pollinated flowers (maize, grass) have feathery stigmas and light powdery pollen.',
      'Placenta allows exchange of food, O₂, and wastes between mother and fetus WITHOUT direct mixing of blood.',
    ],
    workedExamples: [
      {
        problem: 'State two ways a flower prevents self-pollination.',
        steps: ['Protandry (anthers mature before stigma), protogyny (stigma first), separate male/female flowers, or self-incompatibility.'],
        answer: 'Dichogamy (different maturation times) or unisexual flowers.',
      },
    ],
    diagram: {
      title: 'Flower Core Reproductive Parts',
      ascii: `   Stamen (♂): Anther → Filament
   Carpel (♀): Stigma → Style → Ovary (contains ovules)`,
      description: 'After fertilization, the ovule becomes the seed and the ovary becomes the fruit.',
    },
    practiceQuestions: [
      {question: 'What does the ovary develop into after fertilization?', answer: 'The fruit', explanation: 'Ovules develop into seeds.'},
    ],
  },
  {
    id: 'ss2-bio-6',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'biology',
    order: 6,
    title: 'Conservation, Habitats & Biomes of Nigeria',
    summary: 'Mangrove swamps, tropical rainforest, Guinea/Sudan/Sahel savanna, pollution, and wildlife conservation.',
    readMinutes: 10,
    definitions: [
      {term: 'Conservation', meaning: 'Wise management and protection of natural resources so they remain available for future generations.'},
    ],
    formulas: [
      {label: 'Nigeria Biome Gradient (S → N)', expression: 'Mangrove → Rainforest → Guinea Savanna → Sudan Savanna → Sahel'},
    ],
    notes: [
      'Mangrove trees (Rhizophora) have stilt/breathing roots (pneumatophores) adapted to salty waterlogged Niger Delta soils.',
      'Yankari Game Reserve protects elephants and wildlife; afforestation curbs desert encroachment in the North.',
    ],
    workedExamples: [
      {
        problem: 'Name two adaptations of desert/Sahel plants to conserve water.',
        steps: ['Deep taproots, waxy thick cuticles, sunken stomata, leaves reduced to spines.'],
        answer: 'Waxy cuticles and leaves modified to spines.',
      },
    ],
    diagram: {
      title: 'Nigerian Ecological Zones (South to North)',
      ascii: `South (heavy rain)  Mangrove → Rainforest → Savanna → Sahel  North (dry)`,
      description: 'Rainfall decreases steadily northward from coastal Port Harcourt toward Maiduguri.',
    },
    practiceQuestions: [
      {question: 'Name one Nigerian adaptation of mangrove roots.', answer: 'Stilt / breathing roots (pneumatophores)', explanation: 'Obtain oxygen from air above waterlogged mud.'},
    ],
  },
  // ===================== SS2 THIRD TERM =====================
  {
    id: 'ss2-bio-7',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'biology',
    order: 7,
    title: 'Mitosis, Meiosis & Cell Division',
    summary: 'Stages (PMAT), chromosome number maintenance, crossing over, and significance in growth vs reproduction.',
    readMinutes: 11,
    definitions: [
      {term: 'Mitosis', meaning: 'Cell division producing 2 genetically identical diploid daughter cells for growth and repair.'},
      {term: 'Meiosis', meaning: 'Reduction division producing 4 genetically varied haploid gametes.'},
    ],
    formulas: [
      {label: 'Human Chromosomes', expression: 'Diploid (2n) = 46  |  Haploid gametes (n) = 23'},
    ],
    notes: [
      'Crossing over during Prophase I of meiosis creates genetic variation among offspring.',
    ],
    workedExamples: [
      {
        problem: 'If a skin cell has 46 chromosomes, how many are in a sperm cell?',
        steps: ['Sperm forms by meiosis (halves chromosome number): 46 ÷ 2 = 23.'],
        answer: '23 chromosomes',
      },
    ],
    diagram: {
      title: 'Mitosis vs Meiosis Output',
      ascii: `Mitosis:  1 (2n) ──► 2 identical cells (2n)
Meiosis:  1 (2n) ──► 4 unique gametes (n)`,
      description: 'Fertilizing two haploid gametes restores the species diploid number.',
    },
    practiceQuestions: [
      {question: 'Which division produces gametes?', answer: 'Meiosis', explanation: 'Halves chromosome count to prevent doubling each generation.'},
    ],
  },
  {
    id: 'ss2-bio-8',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'biology',
    order: 8,
    title: 'Aquatic & Terrestrial Ecological Succession',
    summary: 'Primary vs secondary succession, pioneer communities, climax community, and population sampling (quadrat).',
    readMinutes: 10,
    definitions: [
      {term: 'Climax Community', meaning: 'Stable, self-perpetuating final ecological stage in equilibrium with climate.'},
    ],
    formulas: [
      {label: 'Quadrat Density', expression: 'Density = Total individuals counted / Total area sampled'},
    ],
    notes: [
      'Primary succession starts on bare rock/sand (lichens/mosses pioneers). Secondary succession restarts after fire or clearing where soil already exists.',
    ],
    workedExamples: [
      {
        problem: 'A student counts 40 speargrass plants across four 1 m² quadrats. Estimate density.',
        steps: ['Total area = 4 m². Density = 40 / 4 = 10 plants/m².'],
        answer: '10 plants/m²',
      },
    ],
    diagram: {
      title: 'Succession Sequence',
      ascii: `Bare rock → Lichens (pioneer) → Grasses → Shrubs → Forest (climax)`,
      description: 'Each community modifies the soil and microclimate, preparing the way for the next.',
    },
    practiceQuestions: [
      {question: 'What tool estimates stationary plant population density?', answer: 'Quadrat', explanation: 'Square wooden or metal frame thrown randomly.'},
    ],
  },
  {
    id: 'ss2-bio-9',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'biology',
    order: 9,
    title: 'Pests, Diseases of Crops & Food Storage',
    summary: 'Common crop pests (locust, weevil, stem borer), storage methods (silos, smoking, refrigeration), and biological control.',
    readMinutes: 9,
    definitions: [
      {term: 'Biological Control', meaning: 'Using a natural predator or parasite to reduce pest populations without toxic pesticides.'},
    ],
    formulas: [
      {label: 'Storage Principle', expression: 'Remove moisture / oxygen / warmth to halt spoilage microbes.'},
    ],
    notes: [
      'Proper grain drying before sealing in silos prevents aflatoxin molds and weevil destruction.',
    ],
    workedExamples: [
      {
        problem: 'Name two traditional Nigerian food preservation methods.',
        steps: ['Sun drying (cassava, pepper), smoking (fish, meat), salting.'],
        answer: 'Smoking and sun-drying',
      },
    ],
    diagram: {
      title: 'Post-Harvest Protection',
      ascii: `Harvest → Dry thoroughly → Cool airtight silo → Zero mold / pests`,
      description: 'Depriving bacteria and fungi of water stops enzymatic decay.',
    },
    practiceQuestions: [
      {question: 'Give one advantage of biological control over chemical pesticides.', answer: 'No environmental pollution / preserves beneficial insects.', explanation: 'Targets specific pests safely.'},
    ],
  },

  // ===================== SS3 FIRST TERM =====================
  {
    id: 'ss3-bio-1',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'biology',
    order: 1,
    title: 'Genetics & Mendelian Inheritance',
    summary: 'DNA, genes, alleles, genotype/phenotype, monohybrid & dihybrid crosses, Punnett squares, and sex-linked traits.',
    readMinutes: 13,
    definitions: [
      {term: 'Allele', meaning: 'Alternative form of the same gene occupying identical loci on homologous chromosomes.'},
      {term: 'Phenotype', meaning: 'Observable physical expression of an organism’s genotype.'},
    ],
    formulas: [
      {label: 'Monohybrid F₂ Ratio (Tt × Tt)', expression: 'Phenotype 3:1  |  Genotype 1:2:1 (TT:Tt:tt)'},
      {label: 'Dihybrid F₂ Ratio', expression: '9 : 3 : 3 : 1'},
    ],
    notes: [
      'Sickle-cell anemia (HbˢHbˢ) is an autosomal recessive disorder common in West Africa; carriers (HbᴬHbˢ) show resistance to severe malaria.',
      'Color blindness and hemophilia are X-linked recessive traits carried on the X chromosome.',
    ],
    workedExamples: [
      {
        problem: 'Two sickle-cell carriers (AS × AS) marry. Find the probability of an SS child.',
        steps: ['Punnett outcomes: AA, AS, AS, SS.', 'SS = 1 out of 4 = 25%.'],
        answer: '25% (1/4)',
      },
    ],
    diagram: {
      title: 'Punnett Square (AS × AS)',
      ascii: `      A    S
    ┌────┬────┐
  A │ AA │ AS │
    ├────┼────┤
  S │ AS │ SS │
    └────┴────┘`,
      description: 'Each pregnancy independently carries a 1/4 chance of SS, 1/2 AS, and 1/4 AA.',
    },
    practiceQuestions: [
      {question: 'State the F₂ phenotypic ratio of a monohybrid cross.', answer: '3 : 1', explanation: 'Three dominant to one recessive.'},
    ],
  },
  {
    id: 'ss3-bio-2',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'biology',
    order: 2,
    title: 'Blood Groups & Rh Factor',
    summary: 'ABO inheritance (multiple alleles), codominance, universal donor/recipient, and Rhesus incompatibility.',
    readMinutes: 10,
    definitions: [
      {term: 'Codominance', meaning: 'Both alleles express themselves equally in the heterozygote (e.g. blood group AB).'},
    ],
    formulas: [
      {label: 'ABO Compatibility', expression: 'O = universal donor | AB = universal recipient'},
    ],
    notes: [
      'Group O lacks both A and B antigens on RBCs. Group AB lacks both anti-A and anti-B antibodies in plasma.',
    ],
    workedExamples: [
      {
        problem: 'Can parents with blood groups A (AO) and B (BO) have a group O child?',
        steps: ['Cross AO × BO → AB, AO, BO, OO. Yes, OO is possible (25% chance).'],
        answer: 'Yes (25% chance of group O)',
      },
    ],
    diagram: {
      title: 'Safe Transfusion Arrows',
      ascii: `        O ──► A ──► AB
         └──► B ──► AB`,
      description: 'Check donor antigens against recipient plasma antibodies to prevent agglutination.',
    },
    practiceQuestions: [
      {question: 'Which blood group is the universal recipient?', answer: 'AB', explanation: 'Has no anti-A or anti-B antibodies in plasma.'},
    ],
  },
  {
    id: 'ss3-bio-3',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'biology',
    order: 3,
    title: 'Variation & Adaptation',
    summary: 'Continuous vs discontinuous variation, fingerprints, behavioral/structural/physiological adaptations.',
    readMinutes: 10,
    definitions: [
      {term: 'Continuous Variation', meaning: 'Gradual measurable range with intermediates (height, weight, skin tone).'},
      {term: 'Discontinuous Variation', meaning: 'Sharp distinct categories with no intermediates (blood group, tongue rolling).'},
    ],
    formulas: [
      {label: 'Variation Causes', expression: 'Genes + Environment'},
    ],
    notes: [
      'Morphological variation includes height, weight, and eye color; physiological variation includes blood group, tasting PTC, and tongue rolling.',
    ],
    workedExamples: [
      {
        problem: 'Classify human height and ABO blood group as continuous or discontinuous.',
        steps: ['Height spans a smooth spectrum → continuous. Blood group falls into 4 discrete types → discontinuous.'],
        answer: 'Height: continuous; Blood group: discontinuous.',
      },
    ],
    diagram: {
      title: 'Variation Graph Shapes',
      ascii: `Continuous (bell curve):     Discontinuous (separate bars):
      .-.                       █   █
    .'   '.                     █   █   █
  ──┴─────┴──                 ──┴───┴───┴──`,
      description: 'Normal bell distribution indicates polygenic + environmental control.',
    },
    practiceQuestions: [
      {question: 'Give one example of discontinuous variation.', answer: 'ABO blood group (or tongue rolling / fingerprint)', explanation: 'Clear non-overlapping categories.'},
    ],
  },
  // ===================== SS3 SECOND TERM =====================
  {
    id: 'ss3-bio-4',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'biology',
    order: 4,
    title: 'Theories of Evolution',
    summary: 'Lamarckism vs Darwin’s natural selection, evidences of evolution (fossils, comparative anatomy, embryology).',
    readMinutes: 11,
    definitions: [
      {term: 'Natural Selection', meaning: 'Differential survival and reproduction of individuals best adapted to their environment.'},
    ],
    formulas: [
      {label: 'Darwin Key Steps', expression: 'Overproduction → Variation → Competition → Survival of fittest → Inheritance'},
    ],
    notes: [
      'Lamarck proposed inheritance of acquired characteristics (disproved by genetics). Darwin explained giraffe necks via variation and selective survival.',
      'Pentadactyl limb across humans, bats, whales, and frogs is evidence of divergent evolution from a common ancestor.',
    ],
    workedExamples: [
      {
        problem: 'Why do antibiotic-resistant bacteria evolve rapidly?',
        steps: ['Random mutations produce resistant individuals; antibiotics kill susceptible ones, leaving resistant mutants to multiply.'],
        answer: 'Natural selection favors resistant mutants.',
      },
    ],
    diagram: {
      title: 'Natural Selection Filter',
      ascii: `Mixed population → Environmental pressure → Adapted survive & reproduce → Population shifts`,
      description: 'Evolution acts on existing heritable variation over many generations.',
    },
    practiceQuestions: [
      {question: 'What are homologous organs evidence of?', answer: 'Common ancestry (divergent evolution)', explanation: 'Same basic structure adapted for different functions.'},
    ],
  },
  {
    id: 'ss3-bio-5',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'biology',
    order: 5,
    title: 'Sense Organs: The Eye & The Ear',
    summary: 'Accommodation, rods vs cones, eye defects (myopia, hypermetropia, astigmatism), hearing and balance.',
    readMinutes: 11,
    definitions: [
      {term: 'Accommodation', meaning: 'Ability of the eye lens to adjust curvature via ciliary muscles to focus near and distant objects on the retina.'},
    ],
    formulas: [
      {label: 'Focusing Near Objects', expression: 'Ciliary contract → Suspensory slack → Lens thicker'},
    ],
    notes: [
      'Cochlea converts sound vibrations to nerve impulses (hearing). Semicircular canals detect rotational head movement (balance).',
    ],
    workedExamples: [
      {
        problem: 'Explain the role of the Eustachian tube.',
        steps: ['Connects middle ear to pharynx to equalize air pressure on both sides of the eardrum.'],
        answer: 'Equalizes pressure across the tympanic membrane.',
      },
    ],
    diagram: {
      title: 'Ear Sections',
      ascii: `Outer (pinna, canal) → Middle (eardrum, ossicles) → Inner (cochlea, semicircular canals)`,
      description: 'Hammer, anvil, and stirrup amplify vibrations toward the fluid-filled cochlea.',
    },
    practiceQuestions: [
      {question: 'Name the light-sensitive inner layer of the eye.', answer: 'Retina', explanation: 'Contains rod and cone photoreceptor cells.'},
    ],
  },
  {
    id: 'ss3-bio-6',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'biology',
    order: 6,
    title: 'Regulation of Internal Environment & Skin',
    summary: 'Thermoregulation (vasodilation/vasoconstriction), sweat glands, liver functions, and kidney dialysis.',
    readMinutes: 10,
    definitions: [
      {term: 'Vasodilation', meaning: 'Widening of skin arterioles when hot so more warm blood flows near the surface to lose heat.'},
    ],
    formulas: [
      {label: 'Heat Response', expression: 'Too hot → Vasodilation + sweating | Too cold → Vasoconstriction + shivering'},
    ],
    notes: [
      'The liver deaminates excess amino acids into urea, stores glycogen, produces bile, and detoxifies drugs/alcohol.',
    ],
    workedExamples: [
      {
        problem: 'How does sweating cool the human body?',
        steps: ['Evaporation of sweat absorbs latent heat of vaporization from the skin surface.'],
        answer: 'Evaporative heat loss.',
      },
    ],
    diagram: {
      title: 'Skin Layers Overview',
      ascii: `Epidermis (outer protection, melanin)
Dermis    (capillaries, sweat glands, hair roots, nerve endings)
Subcutis  (fat insulation layer)`,
      description: 'Skin acts simultaneously as barrier, sensory organ, and thermostat.',
    },
    practiceQuestions: [
      {question: 'Which organ converts excess amino acids into urea?', answer: 'The liver (deamination)', explanation: 'Urea is then excreted by the kidneys.'},
    ],
  },
  // ===================== SS3 THIRD TERM =====================
  {
    id: 'ss3-bio-7',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'biology',
    order: 7,
    title: 'Development of New Organisms & Embryology',
    summary: 'Spermatogenesis, oogenesis, cleavage, placenta, parental care, and germination types (epigeal vs hypogeal).',
    readMinutes: 10,
    definitions: [
      {term: 'Epigeal Germination', meaning: 'Cotyledons are pushed ABOVE the soil surface (e.g., cowpea/beans).'},
      {term: 'Hypogeal Germination', meaning: 'Cotyledons remain BELOW the soil surface (e.g., maize/rice).'},
    ],
    formulas: [
      {label: 'Fertilization Site', expression: 'Occurs in the oviduct (Fallopian tube).'},
    ],
    notes: [
      'Implantation occurs in the uterus wall (endometrium). Mammals show high parental care leading to high offspring survival.',
    ],
    workedExamples: [
      {
        problem: 'Give one example each of epigeal and hypogeal germination.',
        steps: ['Epigeal: bean/cowpea/groundnut. Hypogeal: maize/millet/rice.'],
        answer: 'Bean (epigeal); Maize (hypogeal).',
      },
    ],
    diagram: {
      title: 'Epigeal vs Hypogeal',
      ascii: `Epigeal (Bean):  cotyledons ↑ above ground
Hypogeal (Maize): cotyledon stays ↓ underground`,
      description: 'Hypocotyl elongates in epigeal germination; epicotyl elongates in hypogeal germination.',
    },
    practiceQuestions: [
      {question: 'Where does fertilization occur in humans?', answer: 'Oviduct (Fallopian tube)', explanation: 'Zygote then travels down to implant in the uterus.'},
    ],
  },
  {
    id: 'ss3-bio-8',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'biology',
    order: 8,
    title: 'Public Health, Immunity & Vaccines',
    summary: 'Active vs passive immunity, vaccination, antibiotics, sanitation, and control of endemic diseases.',
    readMinutes: 9,
    definitions: [
      {term: 'Active Immunity', meaning: 'Body produces its own antibodies after infection or vaccination (long-lasting).'},
      {term: 'Passive Immunity', meaning: 'Ready-made antibodies received from mother (placenta/breast milk) or antiserum (short-term).'},
    ],
    formulas: [
      {label: 'Immunity Contrast', expression: 'Vaccine → Active (memory cells) | Antiserum → Passive (instant, brief)'},
    ],
    notes: [
      'Antibiotics kill bacteria ONLY — they do NOT cure viral infections such as flu, HIV, or measles.',
    ],
    workedExamples: [
      {
        problem: 'Why is breast milk vital for newborn babies?',
        steps: ['Colostrum is rich in maternal antibodies providing instant passive immunity while the baby’s immune system matures.'],
        answer: 'Supplies ready-made maternal antibodies.',
      },
    ],
    diagram: {
      title: 'Vaccination Mechanism',
      ascii: `Weakened antigen → White blood cells make antibodies + memory cells → Fast future defense`,
      description: 'Memory cells rapidly defeat real pathogens on later exposure.',
    },
    practiceQuestions: [
      {question: 'Do antibiotics kill viruses?', answer: 'No', explanation: 'Antibiotics target bacterial cell walls/metabolism only.'},
    ],
  },
  {
    id: 'ss3-bio-9',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'biology',
    order: 9,
    title: 'Courtship, Social Insects & Territoriality',
    summary: 'Behavior adaptations in termites, bees, weaverbirds, and lizards promoting survival and reproduction.',
    readMinutes: 9,
    definitions: [
      {term: 'Social Insects', meaning: 'Insects living in organized colonies with division of labor (castes), e.g., termites and honeybees.'},
    ],
    formulas: [
      {label: 'Termite Castes', expression: 'Queen/King (reproduce) | Soldiers (defend) | Workers (feed/build)'},
    ],
    notes: [
      'Honeybee waggle dance communicates direction and distance of nectar flowers to the colony.',
      'Agama lizard displays head-bobbing and bright red head coloration for territorial defense and courtship.',
    ],
    workedExamples: [
      {
        problem: 'State the main function of worker termites.',
        steps: ['Foraging for food, building/repairing the mound, feeding queen, king, soldiers, and larvae.'],
        answer: 'Building, foraging, and colony care.',
      },
    ],
    diagram: {
      title: 'Termite Mound Division of Labor',
      ascii: `  [Queen & King]  → Lay eggs
  [Workers]       → Feed, groom, build mound
  [Soldiers]      → Strong mandibles defend colony`,
      description: 'Cooperative specialization makes the colony function as one super-organism.',
    },
    practiceQuestions: [
      {question: 'How do honeybees signal nectar location?', answer: 'Waggle dance', explanation: 'Angle and duration convey direction and distance.'},
    ],
  },
];
