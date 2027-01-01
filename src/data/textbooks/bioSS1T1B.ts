import type {LessonTopic} from '../../types';

export const BIO_SS1_T1B_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-biology-t1-s2',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'biology',
    order: 5,
    title: 'Microscope & Magnification Math',
    summary:
      'Parts and care of the compound light microscope, optical vs electron microscopes, wet-mount slide preparation, biological drawing rules, and magnification calculations.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Most living cells, bacteria, and leaf stomata are far too tiny for the naked human eye to see clearly. The microscope unlocks this invisible microscopic world, enabling biology students to inspect onion cells, Spirogyra, pond Amoeba, and blood smears firsthand—and to calculate exact real specimen sizes accurately in WAEC practical exams.',
    definitions: [
      {term: 'Magnification', meaning: 'The number of times larger an image appears compared to the actual real-life size of the specimen.'},
      {term: 'Resolution (Resolving Power)', meaning: 'The ability of a microscope to distinguish two closely spaced objects clearly as separate crisp points rather than one blur.'},
      {term: 'Eyepiece (Ocular Lens)', meaning: 'The upper lens closest to the observer’s eye, usually magnifying ×10 (sometimes ×5 or ×15).'},
      {term: 'Objective Lens', meaning: 'The rotating lower lenses just above the slide (typically ×4 scanning, ×10 low power, ×40 high power).'},
      {term: 'Stage', meaning: 'The flat metal platform holding the glass microscope slide firmly with spring clips over the light hole.'},
      {term: 'Diaphragm / Condenser', meaning: 'Adjustable iris below the stage that controls the amount and focus of light shining through the specimen.'},
    ],
    formulas: [
      {label: 'Total Microscope Magnification', expression: 'Total Magnification = Eyepiece Magnification × Objective Magnification', notes: 'Example: ×10 eyepiece × ×40 objective = ×400.'},
      {label: 'Biological Drawing Magnification (AIM)', expression: 'Magnification = Length of Drawing ÷ Actual Length of Specimen', notes: 'Convert both lengths to the EXACT SAME unit (mm or μm) first! (1 mm = 1,000 μm.)'},
    ],
    sections: [
      {
        heading: 'Using & Focusing a Compound Light Microscope Safely',
        paragraphs: ['Follow this gentle routine to keep glass lenses scratch-free and unbroken:'],
        bullets: [
          'Always carry the microscope upright using BOTH hands (one holding the curved arm, the other supporting the base).',
          'Start focusing ALWAYS on LOW power (×4 or ×10) using the Coarse Adjustment knob while watching from the side so the lens never crushes the slide.',
          'Switch gently to HIGH power (×40) and touch ONLY the Fine Adjustment knob to sharpen the image.',
          'Clean lenses strictly with soft lens tissue—never use dusty uniform sleeves or fingers.',
        ],
      },
      {
        heading: 'WAEC Rules for Good Biological Drawings',
        paragraphs: ['Practical marks depend heavily on clean, honest drawings:'],
        bullets: [
          'Use a sharp HB pencil—no ink, no shading, no artistic sketching.',
          'Draw large clean continuous outlines (no feathering or broken lines).',
          'Print labels neatly outside with straight horizontal ruler lines (no arrowheads, never crossing lines).',
          'Always add a clear descriptive title AND calculated magnification (e.g., ×2.5 or ×400).',
        ],
      },
    ],
    typesList: [
      {name: 'Compound Light Microscope', description: 'Uses visible light and glass lenses to view living or stained cells up to ~×1,500.', example: 'Standard Nigerian secondary school lab microscope.'},
      {name: 'Electron Microscope (TEM / SEM)', description: 'Uses electron beams and electromagnets; resolves viruses and tiny organelles up to ×500,000+.', example: 'Research university hospitals; views dead vacuum-dried specimens.'},
      {name: 'Hand Lens (Magnifying Glass)', description: 'Simple single convex lens for low magnification (×2 to ×10) outdoors.', example: 'Inspecting flowers, insect wings, and seeds.'},
    ],
    characteristics: [
      'A compound microscope inverts the image upside-down and reversed left-to-right.',
      'Higher magnification narrows the field of view and dims brightness slightly—adjust the diaphragm!',
      '1 millimetre (mm) = 1,000 micrometres (μm).',
    ],
    advantages: [
      'Light microscopes are affordable, portable, and allow viewing LIVE swimming organisms like Amoeba and Paramecium.',
      'Electron microscopes achieve astonishing resolution exposing ribosomes, membranes, and viruses.',
    ],
    disadvantages: [
      'Light microscopes cannot clearly view viruses or tiny internal membrane folds due to light wavelength limits.',
      'Electron microscopes cost millions of Naira, require steady electricity, and can ONLY observe dead specimens inside a vacuum.',
    ],
    table: {
      title: 'Light Microscope vs Electron Microscope',
      headers: ['Feature', 'Light Microscope', 'Electron Microscope'],
      rows: [
        ['Radiation Used', 'Visible light', 'Beam of electrons'],
        ['Focusing Lenses', 'Glass lenses', 'Electromagnets'],
        ['Max Useful Magnification', 'About ×1,500', 'Over ×500,000'],
        ['Specimen State', 'Can view living OR dead specimens', 'Dead specimens only (in vacuum)'],
        ['Cost & Portability', 'Affordable & portable', 'Very expensive & huge'],
      ],
    },
    diagram: {
      title: 'Key Parts of a Compound Light Microscope (Top → Bottom)',
      ascii:
        '      [Eyepiece Lens x10]\n' +
        '            |  Body Tube\n' +
        '        [Revolving Nosepiece]\n' +
        '      [Objectives: x4, x10, x40]\n' +
        '   Arm --> |    [Stage + Clips]   <-- Glass Slide\n' +
        '  Coarse/  |    (Iris Diaphragm)\n' +
        '  Fine Knob|    [Light / Mirror]\n' +
        '       [==== Heavy Base ====]',
      description: 'Light travels from the bottom mirror through the diaphragm and specimen slide up the objective and eyepiece lenses to your eye.',
    },
    workedExamples: [
      {
        problem: 'A student views an onion cell using a ×10 eyepiece and a ×40 objective lens. Calculate total magnification.',
        steps: ['Total Mag = Eyepiece × Objective = 10 × 40 = 400.'],
        answer: '×400 (400 times larger).',
      },
      {
        problem: 'A biological drawing of a cockroach measures 12 cm long. The actual cockroach is 4 cm long. Calculate the magnification of the drawing.',
        steps: ['Magnification = Drawing ÷ Actual = 12 cm ÷ 4 cm = 3.'],
        answer: '×3.',
      },
      {
        problem: 'A red blood cell measures 7 μm in actual diameter. Its diagram in a textbook is 21 mm wide. Calculate the magnification.',
        steps: [
          'Convert 21 mm to μm: 21 × 1,000 = 21,000 μm.',
          'Mag = 21,000 ÷ 7 = 3,000.',
        ],
        answer: '×3,000.',
      },
    ],
    keyPoints: [
      'Always focus on LOW power first using coarse knob; switch to HIGH power using FINE knob ONLY.',
      'Drawing Magnification = Image size ÷ Actual size (MUST share identical units!).',
      '1 mm = 1,000 μm; never shade or use arrowheads on biology exam diagrams.',
    ],
    topicSummary:
      'Microscopes reveal cellular life invisible to the naked eye. Mastering safe focusing steps, light vs electron capabilities, exact biological drawing rules, and unit-safe magnification math guarantees high marks in biology practicals.',
    practiceQuestions: [
      {question: 'Calculate total magnification with a ×15 eyepiece and a ×40 objective lens.', answer: '×600.', explanation: '15 × 40 = 600.'},
      {question: 'Why must you NEVER use the coarse adjustment knob while viewing on high power (×40)?', answer: 'Because the lens sits extremely close to the slide; turning the coarse knob can crack the glass slide and scratch the expensive objective lens.'},
      {question: 'State three differences between a light microscope and an electron microscope.', answer: 'Radiation used (light vs electrons), max magnification (×1,500 vs ×500,000+), and specimen state (living allowed vs dead only).'},
      {question: 'A drawing of a hibiscus petal is 10 cm long while the real petal is 5 cm. Find the magnification.', answer: '×2.'},
      {question: 'Convert 4.5 mm to micrometres (μm).', answer: '4,500 μm.', explanation: '4.5 × 1,000 = 4,500 μm.'},
    ],
  },
  {
    id: 'ss1-biology-t1-s3',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'biology',
    order: 6,
    title: 'Plant & Animal Nutrition Modes',
    summary:
      'Autotrophic (photosynthetic & chemosynthetic) vs heterotrophic nutrition (holozoic, saprophytic, parasitic, symbiotic/mutualistic, commensalism) with clear Nigerian examples.',
    readMinutes: 14,
    notes: [],
    introduction:
      'Not every organism makes food like green grass or chews meals like a goat! Across nature, fungi digest rotting logs externally, tapeworms steal nutrients inside animal intestines, nitrogen-fixing bacteria cooperate with cowpea roots, and rare bacteria survive deep in dark ocean vents without sunlight. Biologists classify all feeding strategies into clean modes of nutrition.',
    definitions: [
      {term: 'Autotrophic Nutrition', meaning: 'Self-feeding mode where organisms build organic food molecules from simple inorganic substances (CO₂, H₂O).'},
      {term: 'Heterotrophic Nutrition', meaning: 'Feeding mode where organisms cannot make their own food and must consume complex organic matter produced by others.'},
      {term: 'Holozoic Nutrition', meaning: 'Animal-like feeding involving five steps: ingestion, digestion, absorption, assimilation, and egestion of solid/liquid food.'},
      {term: 'Saprophytic Nutrition', meaning: 'Feeding on dead decaying organic matter by secreting digestive enzymes externally and absorbing the soluble products (e.g., bread mould, mushrooms).'},
      {term: 'Parasitism', meaning: 'A feeding relationship where one organism (parasite) lives on or inside another living organism (host), gaining food while harming the host.'},
      {term: 'Mutualism (Symbiosis)', meaning: 'A close living association between two different species in which BOTH partners benefit mutually.'},
      {term: 'Commensalism', meaning: 'An association where one species benefits while the other is neither helped nor harmed.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Sub-Types of Autotrophic & Heterotrophic Nutrition',
        paragraphs: ['Organisms adapt remarkable ways to obtain chemical energy in every habitat:'],
        bullets: [
          'Photosynthetic Autotrophs: Use sunlight + chlorophyll (green plants, algae, Euglena).',
          'Chemosynthetic Autotrophs: Use chemical oxidation energy (e.g., nitrifying bacteria Nitrosomonas & Nitrobacter in soil!) without sunlight.',
          'Herbivores, Carnivores, Omnivores (Holozoic): Eat plants only (goat), meat only (lion), or both (humans, pigs).',
          'Ectoparasites vs Endoparasites: Live ON outside of host (ticks, lice, fleas, dodder plant) vs INSIDE host body (tapeworm, roundworm, Plasmodium).',
        ],
      },
      {
        heading: 'Classic Nigerian Examples of Symbiotic Feeding',
        paragraphs: ['WAEC loves real partnership examples:'],
        bullets: [
          'Rhizobium bacteria + Cowpea/Groundnut roots (Mutualism): Bacteria fix nitrogen for the legume; plant supplies sugars and shelter.',
          'Alga + Fungus = Lichen (Mutualism): Alga makes food by photosynthesis; fungus absorbs water/minerals and anchors.',
          'Remora fish + Shark (Commensalism): Remora eats leftover scraps and rides free; shark is unaffected.',
          'Cattle egret + Cattle (Commensalism / near mutualism): Birds eat flushed insects as cattle graze grass.',
        ],
      },
    ],
    typesList: [
      {name: 'Holozoic', description: 'Ingesting and internally digesting solid food (5 steps).', example: 'Humans, goats, lions, Amoeba.'},
      {name: 'Saprophytic', description: 'External digestion of dead rotting matter.', example: 'Rhizopus (bread mould), mushrooms, decay bacteria.'},
      {name: 'Parasitic', description: 'Stealing nutrients directly from a living host causing harm.', example: 'Tapeworm, tick, mistletoe, Plasmodium.'},
      {name: 'Insectivorous / Carnivorous Plants', description: 'Photosynthetic plants growing in nitrogen-poor bogs that trap insects for extra nitrogen!', example: 'Venus flytrap, pitcher plant, sundew.'},
    ],
    characteristics: [
      'Saprophytes act as nature’s clean-up crew, recycling locked minerals back into soil.',
      'True parasites rarely kill their host immediately because their own survival depends on the host.',
      'Holozoic feeders show specialized teeth/mouthparts matching herbivore, carnivore, or omnivore diets.',
    ],
    advantages: [
      'Decomposers (saprophytes) stop dead plants and carcasses from piling up across ecosystems.',
      'Mutualistic Rhizobium cuts expensive synthetic nitrogen fertilizer needs for farmers.',
    ],
    disadvantages: [
      'Parasites drain blood/nutrients, causing anaemia, stunting, and diseases (malaria, sleeping sickness).',
      'Fungal saprophytes spoil stored bread, garri, fruit, and damp clothing rapidly.',
    ],
    table: {
      title: 'Parasitism vs Mutualism vs Commensalism',
      headers: ['Relationship', 'Effect on Organism A', 'Effect on Organism B', 'Example'],
      rows: [
        ['Parasitism', 'Benefits (+)', 'Harmed (−)', 'Tapeworm inside human'],
        ['Mutualism', 'Benefits (+)', 'Benefits (+)', 'Rhizobium + Cowpea roots'],
        ['Commensalism', 'Benefits (+)', 'Unaffected (0)', 'Remora fish + Shark'],
      ],
    },
    diagram: {
      title: 'Classification Tree of Nutrition Modes',
      ascii:
        '                 NUTRITION\n' +
        '               /           \\\n' +
        '      AUTOTROPHIC        HETEROTROPHIC\n' +
        '      /        \\        /     |      \\\n' +
        '  Photo-     Chemo-  Holozoic Saprophytic Parasitic\n' +
        ' (plants)  (Nitros.) (animals) (fungi)   (worms/ticks)',
      description: 'All living things obtain carbon and energy through one of these major feeding pathways.',
    },
    workedExamples: [
      {
        problem: 'Mistletoe grows on a cocoa tree branch. It has green leaves, yet sends roots (haustoria) straight into the cocoa xylem to steal water and minerals. What type of nutrition does mistletoe show?',
        steps: [
          'Green leaves allow photosynthesis (partial autotroph).',
          'Sending haustoria into the living cocoa branch harms the host → partial parasite (hemiparasite).',
        ],
        answer: 'Partial parasitism (hemiparasite) — makes its own carbohydrates via green leaves but steals water/minerals from the host tree.',
      },
    ],
    keyPoints: [
      'Chemosynthetic bacteria (e.g., Nitrosomonas) make food using chemical reactions—no sunlight needed!',
      'Saprophytes digest DEAD matter externally; Parasites feed on LIVING hosts harming them.',
      '5 steps of Holozoic nutrition: Ingestion → Digestion → Absorption → Assimilation → Egestion.',
      'Insectivorous plants trap bugs specifically to supplement scarce NITROGEN.',
    ],
    topicSummary:
      'Life runs on diverse feeding modes—autotrophic (photosynthesis and chemosynthesis) and heterotrophic (holozoic, saprophytic, parasitic, and symbiotic). Recognizing each mode explains food chains, soil recycling, farmer nitrogen fixation, and human/crop parasites.',
    practiceQuestions: [
      {question: 'Differentiate between photosynthetic and chemosynthetic nutrition with one example of each.', answer: 'Photosynthesis uses sunlight (green plants); chemosynthesis uses chemical oxidation energy without light (nitrifying bacteria like Nitrosomonas).'},
      {question: 'Distinguish between a saprophyte and a parasite.', answer: 'A saprophyte feeds on dead decaying matter (e.g., bread mould), whereas a parasite feeds on a living host and harms it (e.g., tapeworm).'},
      {question: 'Why do pitcher plants and Venus flytraps catch insects even though they are green?', answer: 'They grow in acidic nitrogen-poor soils and digest trapped insects to obtain extra nitrogen for proteins.'},
      {question: 'Give one example each of an ectoparasite and an endoparasite.', answer: 'Ectoparasite: tick or louse; Endoparasite: tapeworm or Plasmodium.'},
      {question: 'List the five stages of holozoic nutrition in correct order.', answer: 'Ingestion → Digestion → Absorption → Assimilation → Egestion.'},
    ],
  },
  {
    id: 'ss1-biology-t1-s4',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'biology',
    order: 7,
    title: 'Photosynthesis Light & Dark Reactions',
    summary:
      'Detailed biochemistry of photosynthesis: light-dependent stage in grana (photolysis of water), dark/Calvin stage in stroma, and limiting factors (light, CO₂, temperature).',
    readMinutes: 15,
    notes: [],
    introduction:
      'Photosynthesis is not a single instant jump from CO₂ + water to sugar! Inside every tiny chloroplast, it runs as a precise two-stage assembly line: a Light-Dependent Stage inside stacked grana membranes that splits water using sunlight, followed by a Light-Independent (Dark/Calvin) Stage inside the liquid stroma that uses that trapped energy to build glucose.',
    definitions: [
      {term: 'Grana (Thylakoids)', meaning: 'Coin-like stacked green membranes inside a chloroplast containing chlorophyll where the light reaction happens.'},
      {term: 'Stroma', meaning: 'The colourless enzyme-rich fluid inside a chloroplast surrounding the grana where the dark (Calvin) reaction builds sugar.'},
      {term: 'Photolysis of Water', meaning: 'The splitting of water molecules (H₂O) by trapped light energy into hydrogen ions (H⁺), electrons, and oxygen gas (O₂).'},
      {term: 'ATP & NADPH', meaning: 'High-energy carrier molecules generated in the light stage that supply power and hydrogen to the dark stage.'},
      {term: 'Limiting Factor', meaning: 'The single environmental resource (light, CO₂, or temperature) in shortest supply that limits the overall speed of photosynthesis.'},
    ],
    formulas: [
      {label: 'Photolysis of Water (Light Stage)', expression: '4H₂O --(Light / Chlorophyll)--> 4H⁺ + 4OH⁻  ->  2H₂O + O₂↑ + 4e⁻'},
    ],
    sections: [
      {
        heading: 'Stage 1: Light-Dependent Reaction (In Grana)',
        paragraphs: ['Occurs ONLY when sunlight hits chlorophyll molecules inside thylakoid grana:'],
        bullets: [
          'Chlorophyll absorbs light energy and excites electrons to higher energy levels.',
          'Water splits (photolysis): Oxygen gas (O₂) diffuses out of stomata as a by-product!',
          'Energy builds ATP (from ADP + Pi) and hydrogen reduces NADP⁺ to NADPH.',
        ],
      },
      {
        heading: 'Stage 2: Light-Independent / Dark Stage (In Stroma)',
        paragraphs: ['Does NOT need light directly (stops quickly once ATP/NADPH from Stage 1 run out!):'],
        bullets: [
          'Enzymes (like RuBisCO) combine atmospheric CO₂ with hydrogen from NADPH using ATP energy.',
          'Forms simple 3-carbon sugar intermediates converted into glucose (C₆H₁₂O₆) and stored starch.',
          'Because enzymes control this stage, temperature strongly affects its speed!',
        ],
      },
      {
        heading: 'Three Major Limiting Factors',
        paragraphs: ['Raising a plentiful factor does NOTHING until you raise the factor currently in shortest supply:'],
        bullets: [
          'Light Intensity: Increases rate up to saturation point; zero photosynthesis in total darkness.',
          'Carbon Dioxide Concentration: Air has only ~0.04% CO₂—boosting CO₂ in greenhouses speeds crop growth.',
          'Temperature: Enzymes speed up to ~25–35°C optimum, then denature rapidly above ~45°C.',
        ],
      },
    ],
    typesList: [
      {name: 'Light-Dependent Stage', description: 'Splits water using light energy inside grana; emits O₂; makes ATP & NADPH.', example: 'Photolysis.'},
      {name: 'Light-Independent (Calvin) Stage', description: 'Reduces CO₂ into glucose using ATP & NADPH inside stroma enzymes.', example: 'Carbon fixation.'},
    ],
    characteristics: [
      'Oxygen released during photosynthesis comes strictly from WATER (H₂O), NOT from CO₂!',
      'Light stage depends strongly on light; dark stage depends strongly on enzyme temperature.',
      'Overheating above 45°C permanently destroys stroma enzymes.',
    ],
    advantages: [
      'Separating reactions into grana and stroma keeps energy capture and sugar assembly super efficient.',
      'Understanding limiting factors allows greenhouse farmers to boost tomato yields profitably.',
    ],
    disadvantages: [
      'Hot tropical afternoons above optimum temperatures slow photosynthesis when stomata close to save water.',
      'Heavy cloudy smog or dust on leaves blocks light photons needed by grana.',
    ],
    table: {
      title: 'Light Stage vs Dark (Calvin) Stage',
      headers: ['Feature', 'Light-Dependent Stage', 'Light-Independent (Dark) Stage'],
      rows: [
        ['Exact Site in Chloroplast', 'Grana (thylakoids)', 'Stroma (fluid matrix)'],
        ['Needs Light Directly?', 'Yes — compulsory', 'No (uses ATP & NADPH from Stage 1)'],
        ['Main Raw Material', 'Water (H₂O) + Light', 'Carbon dioxide (CO₂) + ATP + NADPH'],
        ['Main Products', 'O₂ gas (released), ATP, NADPH', 'Glucose (C₆H₁₂O₆) -> Starch'],
        ['Enzyme Controlled?', 'Minimal (mostly photochemical)', 'Heavily enzyme controlled'],
      ],
    },
    diagram: {
      title: 'Two-Stage Chloroplast Flow Diagram',
      ascii:
        '  Light + H2O ---> [ GRANA (Light Stage) ] ---> O2 (out to air)\n' +
        '                          |  ATP + NADPH\n' +
        '                          v\n' +
        '      CO2     ---> [ STROMA (Dark Stage) ] ---> Glucose / Starch',
      description: 'ATP and NADPH bridge Stage 1 (grana) and Stage 2 (stroma) inside every chloroplast.',
    },
    workedExamples: [
      {
        problem: 'A plant sits in bright midday sunlight and warm 30°C air, yet photosynthesis suddenly flattens off and stops rising. State the most likely limiting factor and why.',
        steps: [
          'Light is abundant (midday sun). Temperature is optimum (30°C).',
          'Normal air contains only ~0.04% CO₂, so carbon dioxide becomes the scarce limiting factor.',
        ],
        answer: 'Low carbon dioxide (CO₂) concentration in air limits further increase.',
      },
    ],
    keyPoints: [
      'Light stage occurs in GRANA (photolysis splits H₂O -> O₂↑ + ATP + NADPH).',
      'Dark stage occurs in STROMA (enzymes convert CO₂ + H into glucose).',
      'The oxygen humans breathe comes from WATER molecules split in Stage 1.',
      'Limiting factors: Light intensity, CO₂ level, and Temperature.',
    ],
    topicSummary:
      'Photosynthesis runs in two connected stages inside chloroplasts: light-dependent photolysis inside grana releasing oxygen and ATP/NADPH, followed by light-independent enzyme fixation of CO₂ inside the stroma forming glucose.',
    practiceQuestions: [
      {question: 'State the exact site inside a chloroplast for: (a) Light reaction, (b) Dark reaction.', answer: '(a) Grana (thylakoids); (b) Stroma.'},
      {question: 'Define photolysis of water and state the gas released.', answer: 'Splitting of water by trapped light energy in chlorophyll; oxygen gas (O₂) is released.'},
      {question: 'Name the two energy-carrying molecules passed from the light stage to the dark stage.', answer: 'ATP and NADPH.'},
      {question: 'State the three main limiting factors affecting the rate of photosynthesis.', answer: 'Light intensity, carbon dioxide concentration, and temperature.'},
      {question: 'Why does the rate of photosynthesis drop sharply if leaf temperature rises above 45°C?', answer: 'High heat denatures (destroys the shape of) the stroma enzymes needed for the dark reaction.'},
    ],
  },
  {
    id: 'ss1-biology-t1-s5',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'biology',
    order: 8,
    title: 'Mineral Nutrition in Plants',
    summary:
      'Essential macro- and micro-nutrients required by plants (N, P, K, Mg, Fe, Ca, S), exact deficiency symptoms, water-culture (hydroponics) experiments, and nutrient roles.',
    readMinutes: 14,
    notes: [],
    introduction:
      'Even though carbon, hydrogen, and oxygen make up over 90% of a plant’s weight (from air and water), plants CANNOT build proteins, chlorophyll, DNA, or strong roots without mineral ions dissolved inside soil water. Just like missing a vitamin makes a child sick, missing magnesium turns a leaf pale yellow!',
    definitions: [
      {term: 'Macronutrient', meaning: 'A mineral element needed by plants in relatively large quantities for healthy growth (e.g., N, P, K, Ca, Mg, S).'},
      {term: 'Micronutrient (Trace Element)', meaning: 'A mineral element needed in very tiny amounts, yet essential—e.g., Iron (Fe), Zinc (Zn), Boron (B), Copper (Cu), Manganese (Mn).'},
      {term: 'Chlorosis', meaning: 'Pale yellowing of green leaves caused by poor chlorophyll formation (often from Nitrogen, Magnesium, or Iron deficiency).'},
      {term: 'Culture Solution (Hydroponics)', meaning: 'A controlled nutrient-water solution (such as Knop’s solution) containing exact dissolved mineral salts used to grow plants without soil.'},
      {term: 'Necrosis', meaning: 'Premature death of plant cells forming dead brown spots or scorched edges on leaves.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Functions & Deficiency Symptoms of Major Elements',
        paragraphs: ['Soil scientists read leaf symptoms like doctors read blood tests:'],
        bullets: [
          'Nitrogen (N, as NO₃⁻): Builds amino acids, proteins, DNA, and chlorophyll. Deficiency: pale yellow older leaves, thin stunted stems.',
          'Magnesium (Mg²⁺): Central metal atom inside every chlorophyll molecule! Deficiency: yellow patches between green leaf veins (interveinal chlorosis).',
          'Iron (Fe²⁺/³⁺): Needed to synthesize chlorophyll (catalyst). Deficiency: pale yellowing of YOUNG top leaves.',
          'Phosphorus (P, as PO₄³⁻): Builds ATP, DNA, strong roots, and flowers. Deficiency: purplish-red older leaves, poor roots.',
          'Potassium (K⁺): Opens/closes stomata, strengthens stems/tubers, aids disease resistance. Deficiency: scorched brown leaf margins, weak stalks.',
          'Calcium (Ca²⁺): Builds middle lamella cell wall cement and strong growing tips. Deficiency: twisted curled dying shoot tips and weak roots.',
        ],
      },
    ],
    typesList: [
      {name: 'Macronutrients', description: 'Needed in large quantities (ppm to %).', example: 'Nitrogen, Phosphorus, Potassium, Calcium, Magnesium, Sulphur.'},
      {name: 'Micronutrients', description: 'Needed in minute trace amounts; toxic if overdosed.', example: 'Iron, Zinc, Boron, Copper, Manganese, Molybdenum.'},
    ],
    characteristics: [
      'Minerals are absorbed exclusively as dissolved ions through root hairs via diffusion and active transport.',
      'Knop’s water-culture jars are wrapped in black paper/foil to block light and stop green algae from stealing nutrients.',
      'An air tube bubbles oxygen continuously into culture jars so roots can respire properly.',
    ],
    advantages: [
      'Hydroponic water culture proves scientifically which single element causes each exact leaf symptom.',
      'Correct soil mineral matching slashes wasted fertilizer costs and boosts food quality.',
    ],
    disadvantages: [
      'Excess soluble nitrate fertilizers wash into rivers causing algal blooms (eutrophication).',
      'Missing even ONE tiny micronutrient (e.g., iron or zinc) caps yields even if NPK is plentiful.',
    ],
    table: {
      title: 'Essential Plant Mineral Elements Summary',
      headers: ['Element', 'Form Absorbed', 'Main Role', 'Key Deficiency Sign'],
      rows: [
        ['Nitrogen (N)', 'NO₃⁻ / NH₄⁺', 'Proteins, chlorophyll, leafy growth', 'Yellow older leaves, stunting'],
        ['Phosphorus (P)', 'PO₄³⁻', 'ATP, DNA, roots, flowering/fruits', 'Purplish leaves, stunted roots'],
        ['Potassium (K)', 'K⁺', 'Stomata, stems, tuber filling', 'Scorched brown leaf edges'],
        ['Magnesium (Mg)', 'Mg²⁺', 'Centre atom of chlorophyll', 'Interveinal chlorosis (older leaves)'],
        ['Iron (Fe)', 'Fe²⁺ / Fe³⁺', 'Catalyzes chlorophyll formation', 'Pale yellow YOUNG upper leaves'],
        ['Calcium (Ca)', 'Ca²⁺', 'Cell wall strength, growing tips', 'Curled, dying shoot tips'],
      ],
    },
    diagram: {
      title: 'Water-Culture (Hydroponic) Experiment Jar',
      ascii:
        '       \\|/   Young Maize Seedling\n' +
        '    ===|||=== Cotton Wool Plug (supports stem)\n' +
        '   |   | |   |  <- Air Tube (pumps O2 to roots)\n' +
        '  #|:::::::::|# <- Black Paper Wrap (blocks algae!)\n' +
        '  #|~Knop’s~:|# <- Complete OR Missing-1-Element Solution\n' +
        '   +---------+',
      description: 'Compare a Complete Solution control jar against a jar missing ONLY one element (e.g., minus Magnesium) to observe real deficiency symptoms.',
    },
    workedExamples: [
      {
        problem: 'Why do biology teachers wrap black paper around transparent glass jars containing Knop’s nutrient solution AND insert an aeration tube?',
        steps: [
          'Black paper stops sunlight from entering the nutrient solution so competing green algae cannot grow and steal minerals.',
          'The aeration tube supplies dissolved oxygen so submerged root cells can carry out aerobic respiration and active transport.',
        ],
        answer: 'Black paper stops competing algae growth; aeration supplies oxygen for root respiration and active ion uptake.',
      },
    ],
    keyPoints: [
      'Magnesium sits directly at the centre of every chlorophyll molecule; Iron catalyzes its assembly.',
      'Nitrogen/Magnesium deficiency yellows OLDER leaves first; Iron deficiency yellows YOUNG top leaves first.',
      'Wrap hydroponic jars in black paper to prevent algae, and bubble air for root respiration.',
    ],
    topicSummary:
      'Healthy plant growth requires balanced absorption of both macronutrients (N, P, K, Ca, Mg, S) and micronutrients (Fe, Zn, B, Cu) dissolved as ions in soil water. Reading chlorosis, purpling, and scorched-edge signs accurately guides smart fertilization and water-culture investigations.',
    practiceQuestions: [
      {question: 'Distinguish between macronutrients and micronutrients with three examples each.', answer: 'Macronutrients are needed in large amounts (N, P, K); micronutrients in trace amounts (Fe, Zn, Cu).'},
      {question: 'How can a student visually distinguish Iron deficiency from Magnesium deficiency on a maize plant?', answer: 'Iron deficiency yellows the YOUNG top leaves first, whereas Magnesium deficiency yellows OLDER lower leaves between green veins.'},
      {question: 'Why must a water-culture jar be wrapped in dark paper?', answer: 'To exclude sunlight and prevent green algae from growing inside the jar and competing for minerals.'},
      {question: 'What role does the air tube play inside a hydroponic culture bottle?', answer: 'Provides dissolved oxygen so roots can respire aerobically and absorb mineral ions via active transport.'},
      {question: 'State one deficiency symptom for: (a) Phosphorus, (b) Potassium, (c) Calcium.', answer: '(a) Purplish older leaves; (b) Scorched brown leaf margins; (c) Curled dying growing tips.'},
    ],
  },
];
