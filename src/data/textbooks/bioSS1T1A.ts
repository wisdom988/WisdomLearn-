import type {LessonTopic} from '../../types';

export const BIO_SS1_T1A_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-bio-1',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'biology',
    order: 1,
    title: 'Recognizing Living Things & Classification',
    summary:
      'Characteristics of living organisms (MR NIGER D), differences between plants and animals, binomial nomenclature, and the five-kingdom classification system.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Biology is the scientific study of life. Around us in Nigeria—from towering iroko trees, agama lizards, and houseflies to microscopic bacteria in pond water—living organisms share remarkable traits that separate them cleanly from stones, chairs, or rivers.\n\nBecause scientists have identified millions of different living species, biologists group organisms systematically using shared features (taxonomy) and give every species one universal two-word Latin name (binomial nomenclature) so researchers in Lagos, London, and Tokyo always refer to the exact same organism.',
    definitions: [
      {term: 'Biology', meaning: 'The branch of science concerned with the study of living organisms, their structure, functions, growth, origin, and interactions with the environment.'},
      {term: 'Taxonomy', meaning: 'The science of identifying, naming, and grouping living organisms systematically based on shared structural and evolutionary features.'},
      {term: 'Binomial Nomenclature', meaning: 'The two-name Latin naming system introduced by Carolus Linnaeus: the Genus name (capitalized) followed by the species name (lowercase), e.g., Homo sapiens.'},
      {term: 'Species', meaning: 'The smallest basic unit of classification—a group of closely related organisms capable of interbreeding naturally to produce fertile offspring.'},
      {term: 'Metabolism', meaning: 'The sum total of all chemical reactions taking place inside a living cell, including building up (anabolism) and breaking down (catabolism).'},
      {term: 'Irritability (Sensitivity)', meaning: 'The ability of a living organism to detect and respond appropriately to changes (stimuli) in its internal or external environment.'},
      {term: 'Excretion', meaning: 'The removal of toxic metabolic waste products (such as carbon dioxide, urea, and excess salts) formed inside body cells.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Characteristics of Living Things (MR NIGER D)',
        paragraphs: [
          'Every living organism exhibits these essential life processes (often remembered with MR NIGER D):',
        ],
        bullets: [
          'Movement: Changing position of the whole body (locomotion in animals) or parts of the body (bending of plant shoots toward sunlight).',
          'Respiration: Breaking down food (glucose) inside cells to release usable energy (ATP) for life processes.',
          'Nutrition: Obtaining and using food materials—autotrophic (green plants making food by photosynthesis) or heterotrophic (animals feeding on other organisms).',
          'Irritability: Responding to stimuli like light, touch, heat, gravity, and sound.',
          'Growth: Permanent, irreversible increase in size and dry mass resulting from cell division and enlargement.',
          'Excretion: Eliminating harmful cell wastes like CO₂, urea, and excess water (distinct from egestion of undigested faeces!).',
          'Reproduction: Producing new offspring of the same kind so species continue across generations.',
          'Death / Adaptation: Organisms eventually age and die, and possess features adapting them to survive in specific habitats.',
        ],
      },
      {
        heading: 'Hierarchy of Classification (KPCOFGS)',
        paragraphs: [
          'Linnaeus arranged organisms from the broadest group down to the most specific species:',
          'Kingdom → Phylum (Division in plants) → Class → Order → Family → Genus → Species. (Memory aid: King Philip Came Over For Good Soup.)',
        ],
        bullets: [
          'Correct scientific naming example for Maize: Zea mays (italicized or underlined separately when handwritten).',
          'Correct naming example for Human: Homo sapiens; Domestic Cat: Felis catus; Mango: Mangifera indica.',
        ],
      },
    ],
    typesList: [
      {name: 'Kingdom Monera', description: 'Microscopic single-celled prokaryotes lacking a true membrane-bound nucleus.', example: 'Bacteria, blue-green algae (Cyanobacteria).'},
      {name: 'Kingdom Protista', description: 'Mostly unicellular eukaryotes with a true nucleus and organelles.', example: 'Amoeba, Paramecium, Euglena, Plasmodium.'},
      {name: 'Kingdom Fungi', description: 'Non-green eukaryotes with chitin cell walls feeding saprophytically or parasitically.', example: 'Moulds (Rhizopus), mushrooms, yeast.'},
      {name: 'Kingdom Plantae', description: 'Multicellular eukaryotes with cellulose cell walls and chlorophyll making food via photosynthesis.', example: 'Mosses, ferns, maize, mango, iroko.'},
      {name: 'Kingdom Animalia', description: 'Multicellular eukaryotes without cell walls or chlorophyll; feed heterotrophically and move actively.', example: 'Insects, fish, frogs, birds, mammals.'},
    ],
    characteristics: [
      'Higher classification levels (Kingdom, Phylum) contain many diverse organisms with fewer shared details.',
      'Lower levels (Genus, Species) contain very similar organisms able to interbreed freely.',
      'Every organism has one unique universal binomial name regardless of local language.',
    ],
    advantages: [
      'Eliminates confusion from local common names (e.g., "pawpaw" vs "papaya" vs "ibepe").',
      'Helps scientists predict traits, medicine sources, or disease relationships between related species.',
      'Organizes millions of species cleanly for biology students and conservationists.',
    ],
    disadvantages: [
      'Latin scientific names can be hard for beginners to spell and memorize at first.',
      'Some borderline organisms (such as Euglena having both plant and animal traits, or viruses) do not fit neatly into one simple group.',
    ],
    table: {
      title: 'Differences Between Green Plants and Animals',
      headers: ['Feature', 'Green Plants', 'Animals'],
      rows: [
        ['Nutrition', 'Autotrophic (photosynthesis using sunlight)', 'Heterotrophic (eat plants or other animals)'],
        ['Movement', 'Fixed in place; slow growth responses only', 'Active rapid locomotion from place to place'],
        ['Cell Wall', 'Rigid cellulose cell wall present', 'No cell wall (flexible membrane only)'],
        ['Chlorophyll', 'Present in chloroplasts', 'Absent'],
        ['Growth Pattern', 'Apical (at root/shoot tips) throughout life', 'Diffuse (all over body), stops at maturity'],
        ['Sense Organs', 'No eyes, ears, or nervous system', 'Well-developed nervous system & sense organs'],
      ],
    },
    diagram: {
      title: 'Linnaean Classification Funnel (Broadest → Most Specific)',
      ascii:
        '  [   KINGDOM   ]  e.g. Animalia (millions of species)\n' +
        '   [  PHYLUM   ]   e.g. Chordata\n' +
        '    [  CLASS  ]    e.g. Mammalia\n' +
        '     [ ORDER ]     e.g. Primates\n' +
        '      [FAMILY]     e.g. Hominidae\n' +
        '      [GENUS]      e.g. Homo\n' +
        '      [SPECIES]    e.g. sapiens  ->  Homo sapiens',
      description: 'Similarity between organisms increases sharply moving downward from Kingdom to Species.',
    },
    workedExamples: [
      {
        problem: 'A student writes the scientific name of mango as "mangifera Indica". Identify two mistakes and write it properly for a handwritten WAEC exam script.',
        steps: [
          'Rule 1: Genus name MUST begin with a CAPITAL letter (Mangifera).',
          'Rule 2: Species name MUST begin with a lowercase letter (indica).',
          'Rule 3: When handwritten, underline both words SEPARATELY.',
        ],
        answer: 'Mangifera indica (handwritten: underline Mangifera and indica separately).',
      },
    ],
    keyPoints: [
      'MR NIGER D summarizes living traits: Movement, Respiration, Nutrition, Irritability, Growth, Excretion, Reproduction, Death.',
      'Excretion removes chemical cell wastes (CO₂, urea); egestion merely pushes out undigested food (faeces).',
      'The 5 kingdoms are Monera, Protista, Fungi, Plantae, and Animalia.',
      'Genus starts capitalized, species lowercase; always underline separately when writing by hand.',
    ],
    topicSummary:
      'Living organisms share defining life processes—MR NIGER D—that distinguish them from non-living matter. Grouping organisms across the five kingdoms and the Kingdom-to-Species hierarchy using binomial nomenclature makes biology universal, clear, and predictable worldwide.',
    practiceQuestions: [
      {question: 'Explain why a moving car is NOT considered a living organism even though it uses fuel and releases exhaust.', answer: 'A car cannot grow permanently, reproduce its own kind, repair its cells, or detect/respond naturally to stimuli on its own.'},
      {question: 'Distinguish between excretion and egestion.', answer: 'Excretion removes metabolic waste made inside body cells (e.g., urea, CO₂); egestion expels undigested food (faeces) that never entered body cells.'},
      {question: 'List the seven main taxonomic ranks in order from highest to lowest.', answer: 'Kingdom, Phylum (Division), Class, Order, Family, Genus, Species.'},
      {question: 'State the five kingdoms of living things with one example each.', answer: 'Monera (bacteria), Protista (Amoeba), Fungi (yeast/mushroom), Plantae (maize), Animalia (human/goat).'},
      {question: 'State three major structural differences between green plants and animals.', answer: 'Plants possess cellulose cell walls, chlorophyll, and large central vacuoles; animals lack all three and move actively.'},
      {question: 'Give two reasons why Euglena is considered a borderline organism between plants and animals.', answer: 'It has chloroplasts for photosynthesis (plant-like), yet possesses a flagellum for swimming and an eyespot without a rigid cellulose cell wall (animal-like).'},
    ],
  },
  {
    id: 'ss1-bio-2',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'biology',
    order: 2,
    title: 'The Cell: Structure, Functions & Environment',
    summary:
      'Cell theory, plant vs animal cell organelles, prokaryotic vs eukaryotic cells, and transport across membranes (diffusion, osmosis, active transport, plasmolysis, haemolysis).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every living creature—from a single-celled Amoeba to a giant baobab tree or human being—is built from microscopic compartments called cells. Robert Hooke first observed dead cork "cells" in 1665, and modern Cell Theory confirms that all life runs inside these tiny chemical factories.\n\nA cell is never completely sealed off; it constantly exchanges water, oxygen, glucose, and wastes with its surroundings through its selectively permeable plasma membrane via diffusion, osmosis, and active transport.',
    definitions: [
      {term: 'Cell', meaning: 'The basic structural and functional unit of all living organisms.'},
      {term: 'Organelle', meaning: 'A specialized tiny structure inside a cell performing a distinct life job (e.g., mitochondrion, nucleus, chloroplast).'},
      {term: 'Diffusion', meaning: 'The net passive movement of molecules or ions from a region of higher concentration to a region of lower concentration down a concentration gradient.'},
      {term: 'Osmosis', meaning: 'The net passive movement of water molecules from a dilute solution (high water potential) to a more concentrated solution (low water potential) through a selectively permeable membrane.'},
      {term: 'Turgidity', meaning: 'The firm, swollen state of a plant cell when water enters by osmosis, pushing cytoplasm tightly against the rigid cell wall.'},
      {term: 'Plasmolysis', meaning: 'The shrinking of a plant cell’s cytoplasm and peeling away of the plasma membrane from the cell wall when placed in a concentrated (hypertonic) solution.'},
      {term: 'Haemolysis', meaning: 'The bursting of red blood cells when placed in pure water (hypotonic solution) because animal cells lack a strong rigid cell wall.'},
      {term: 'Active Transport', meaning: 'The movement of ions or molecules across a membrane AGAINST a concentration gradient (low to high) using cellular ATP energy.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'The Cell Theory & Core Organelles',
        paragraphs: [
          'The Cell Theory states: (1) all living things are composed of one or more cells; (2) the cell is the basic unit of life; (3) all new cells arise from pre-existing living cells.',
        ],
        bullets: [
          'Nucleus: Controls all cell activities and stores DNA/chromosomes.',
          'Mitochondrion: "Powerhouse of the cell"—site of aerobic respiration releasing ATP energy.',
          'Ribosome: Tiny granules that assemble proteins.',
          'Cell Membrane (Plasma Membrane): Selectively permeable thin barrier controlling what enters and exits.',
          'Endoplasmic Reticulum & Golgi Body: Transport, modify, and package proteins and lipids.',
          'Plant-Only Organelles: Cellulose Cell Wall (rigid support), Chloroplast (photosynthesis), Large Central Vacuole (stores cell sap & creates turgor).',
        ],
      },
      {
        heading: 'Cell in Hypotonic, Isotonic & Hypertonic Solutions',
        paragraphs: [
          'What happens to a cell depends on the salt/sugar concentration of the liquid surrounding it:',
        ],
        bullets: [
          'Hypotonic (Pure/Dilute Water): Water rushes INTO the cell by osmosis. Plant cells become firm and turgid (cell wall prevents bursting!). Red blood cells swell and burst (haemolysis).',
          'Isotonic (Equal Concentration): Water moves in and out equally—no net size change.',
          'Hypertonic (Concentrated Salt/Sugar): Water rushes OUT of the cell. Plant cells shrink and pull off the wall (plasmolysis -> wilting!). Red blood cells shrivel with spiky edges (crenation).',
        ],
      },
    ],
    typesList: [
      {name: 'Prokaryotic Cells', description: 'Simple tiny cells lacking a true nuclear membrane and membrane-bound organelles.', example: 'Bacteria.'},
      {name: 'Eukaryotic Cells', description: 'Complex larger cells with a true membrane-bound nucleus and specialized organelles.', example: 'Plant, animal, fungi, and protist cells.'},
      {name: 'Diffusion & Osmosis (Passive)', description: 'Require zero ATP energy; move down a concentration gradient.', example: 'Oxygen entering lungs; water entering root hairs.'},
      {name: 'Active Transport', description: 'Uses ATP energy to pump substances uphill from low to high concentration.', example: 'Mineral nitrate uptake by root hairs from dilute soil.'},
    ],
    characteristics: [
      'Cell membrane is selectively (semi-) permeable—small water/oxygen molecules pass freely while large starch/proteins are blocked.',
      'Turgid cells hold soft green herbaceous stems upright without wood.',
      'Osmosis is a special type of diffusion involving ONLY water molecules across a membrane.',
    ],
    advantages: [
      'Turgidity keeps leaves spread wide for sunlight and supports young seedlings.',
      'Active transport allows root hairs to absorb scarce mineral salts even against steep gradients.',
      'Compartmentalizing reactions inside organelles lets incompatible chemical processes happen smoothly at once.',
    ],
    disadvantages: [
      'Excess water loss (plasmolysis) causes crops to wilt and die during drought or over-fertilizing.',
      'Over-diluted blood plasma destroys red blood cells via haemolysis.',
    ],
    table: {
      title: 'Plant Cell vs Animal Cell Comparison',
      headers: ['Structure / Feature', 'Plant Cell', 'Animal Cell'],
      rows: [
        ['Cell Wall (Cellulose)', 'Present (outer rigid layer)', 'Absent'],
        ['Chloroplasts', 'Present in green cells', 'Absent'],
        ['Vacuole', 'One large permanent central vacuole', 'Small temporary vacuoles or absent'],
        ['Shape', 'Usually regular/fixed rectangular', 'Irregular/flexible'],
        ['Food Storage', 'Starch grains', 'Glycogen granules'],
        ['Centrioles', 'Usually absent in flowering plants', 'Present (aid cell division)'],
      ],
    },
    diagram: {
      title: 'Simplified Plant Cell vs Animal Cell',
      ascii:
        '   PLANT CELL                    ANIMAL CELL\n' +
        ' +------------------+             .---------.\n' +
        ' |#  Cell Wall     #|           /   Plasma    \\\n' +
        ' |  [ Chloroplast ] |          |  Membrane     |\n' +
        ' |  (  Nucleus   )  |          |  ( Nucleus )  |\n' +
        ' |  |   LARGE    |  |          |  [Mitochondr] |\n' +
        ' |  |  VACUOLE   |  |          |   * Ribosomes |\n' +
        ' |  +------------+  |           \\   small vac /\n' +
        ' +------------------+             `---------`',
      description: 'Plant cells possess a rigid outer cell wall, chloroplasts, and a giant central vacuole missing in animal cells.',
    },
    workedExamples: [
      {
        problem: 'Two fresh potato strips of equal length (5.0 cm) are placed: Strip A in distilled water, Strip B in strong 20% salt solution. Predict and explain what happens to each strip after 1 hour.',
        steps: [
          'Strip A (distilled water = hypotonic): Water enters potato cells by osmosis -> cells swell and become turgid -> strip grows longer (>5.0 cm) and feels firm/stiff.',
          'Strip B (20% salt = hypertonic): Water leaves potato cells by osmosis -> cells become plasmolysed/flaccid -> strip shrinks (<5.0 cm) and feels soft/bendy.',
        ],
        answer: 'Strip A becomes longer and turgid (water entered by osmosis). Strip B becomes shorter and flaccid/plasmolysed (water left by osmosis).',
      },
    ],
    keyPoints: [
      'Nucleus controls DNA; Mitochondrion releases ATP; Ribosome makes protein; Chloroplast makes glucose.',
      'Osmosis = water molecules ONLY crossing a selectively permeable membrane.',
      'Plant cells in hypertonic salt solution undergo plasmolysis; red blood cells in pure water undergo haemolysis.',
      'Active transport needs ATP energy to move ions from low to high concentration.',
    ],
    topicSummary:
      'The cell is the basic unit of life, equipped with specialized organelles that distinguish plant cells (cell wall, chloroplasts, large vacuole) from animal cells. Cells constantly exchange materials via passive diffusion, osmosis, and energy-requiring active transport.',
    practiceQuestions: [
      {question: 'State the three tenets of the modern Cell Theory.', answer: 'All living things are made of cells; the cell is the basic unit of life; new cells arise only from pre-existing living cells.'},
      {question: 'State four differences between a typical plant cell and an animal cell.', answer: 'Cell wall (present vs absent), chloroplasts (present vs absent), vacuole (large central vs small/absent), and storage carbohydrate (starch vs glycogen).'},
      {question: 'Differentiate between diffusion, osmosis, and active transport.', answer: 'Diffusion moves any molecule down a gradient; osmosis moves ONLY water across a semi-permeable membrane down a water-potential gradient; active transport pumps ions against a gradient using ATP.'},
      {question: 'Why does a plant cell NOT burst in pure water while a red blood cell bursts?', answer: 'A plant cell is surrounded by a strong rigid cellulose cell wall that resists outward pressure; an animal cell has only a thin flexible membrane.'},
      {question: 'What happens to a plant if a farmer accidentally pours very concentrated salt fertilizer right against its stem roots?', answer: 'Soil becomes hypertonic, pulling water out of root cells by osmosis (plasmolysis), causing the plant to wilt and potentially die.'},
      {question: 'State the function of: (a) Mitochondrion, (b) Ribosome, (c) Nucleus.', answer: '(a) Aerobic respiration releasing ATP; (b) Protein synthesis; (c) Controls cell activities and stores genetic DNA.'},
    ],
  },
  {
    id: 'ss1-bio-3',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'biology',
    order: 3,
    title: 'Plant & Animal Nutrition (Photosynthesis)',
    summary:
      'Overview of nutrition, leaf adaptations for photosynthesis, balanced chemical equation, testing a leaf for starch, and essential food classes for balanced animal nutrition.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every living organism needs food for three vital jobs: energy for daily movement and respiration, raw materials for building new cells and growth, and protection against disease. Green plants manufacture their own organic food directly from sunlight, air, and water (photosynthesis), while animals rely on eating plants or other animals across six essential nutrient classes.',
    definitions: [
      {term: 'Photosynthesis', meaning: 'The process by which green plants containing chlorophyll synthesize glucose from carbon dioxide and water using light energy, releasing oxygen as a by-product.'},
      {term: 'Chlorophyll', meaning: 'The green pigment found inside chloroplasts that absorbs red and blue light energy needed to drive photosynthesis.'},
      {term: 'Stomata', meaning: 'Microscopic pores on leaf surfaces (mostly underside) bounded by guard cells, allowing CO₂ in and O₂/water vapour out.'},
      {term: 'Autotrophic Nutrition', meaning: 'Mode of nutrition where organisms synthesize complex organic food themselves from simple inorganic materials.'},
      {term: 'Balanced Diet', meaning: 'A daily meal containing all six food classes (carbohydrates, proteins, fats, vitamins, minerals, water) plus roughage in exact right proportions.'},
      {term: 'Kwashiorkor', meaning: 'A severe protein-deficiency disease in young children marked by swollen belly, thin limbs, reddish brittle hair, and apathy.'},
    ],
    formulas: [
      {label: 'Photosynthesis Word Equation', expression: 'Carbon dioxide + Water --(Light + Chlorophyll)--> Glucose + Oxygen'},
      {label: 'Balanced Chemical Equation', expression: '6CO₂ + 6H₂O --(Light / Chlorophyll)--> C₆H₁₂O₆ + 6O₂'},
    ],
    sections: [
      {
        heading: 'How a Green Leaf is Adapted for Photosynthesis',
        paragraphs: ['The broad green leaf acts like a solar-powered food factory carefully designed for speed:'],
        bullets: [
          'Broad flat blade: Gives a large surface area to trap maximum sunlight.',
          'Thin structure: Shortens diffusion distance so CO₂ reaches inner cells quickly.',
          'Transparent upper cuticle & epidermis: Lets light pass easily to chlorophyll-packed palisade cells below.',
          'Network of veins (xylem & phloem): Xylem delivers water/minerals; phloem exports manufactured sugar away.',
          'Numerous stomata with guard cells: Regulate gas exchange and minimize water loss in hot sun.',
        ],
      },
      {
        heading: 'Testing a Leaf for Starch (Iodine Test)',
        paragraphs: ['Starch proves photosynthesis occurred. Follow these exact 5 WAEC practical steps:'],
        bullets: [
          '1. Boil leaf in water (2 min): Kills cells and breaks membranes so reagents enter easily.',
          '2. Boil leaf in ethanol inside a hot water bath (NOT direct flame — ethanol is flammable!): Removes green chlorophyll so colour change shows clearly.',
          '3. Dip leaf briefly in warm water: Softens the brittle alcohol-treated leaf.',
          '4. Spread flat on white tile and add drops of iodine solution.',
          '5. Result: Turns BLUE-BLACK if starch is present; stays BROWN/YELLOW if no starch.',
        ],
      },
    ],
    typesList: [
      {name: 'Carbohydrates', description: 'Main quick energy source (yam, rice, cassava, maize).', example: 'Starch, glucose, sucrose.'},
      {name: 'Proteins', description: 'Build and repair tissues, muscles, enzymes, and hormones.', example: 'Beans, eggs, fish, meat, milk.'},
      {name: 'Fats & Oils (Lipids)', description: 'Concentrated energy reserve, insulation, and organ protection.', example: 'Palm oil, groundnut oil, avocado.'},
      {name: 'Vitamins, Minerals & Water', description: 'Protect against deficiency diseases (scurvy, rickets, goitre, anaemia) and dissolve chemicals.', example: 'Oranges (Vit C), milk (Ca), liver (Fe).'},
    ],
    characteristics: [
      'Photosynthesis converts light energy into chemical bond energy stored inside glucose.',
      'Extra glucose is converted immediately into insoluble starch for daytime storage inside leaves.',
      'All animals depend directly or indirectly on green plants for both food AND oxygen.',
    ],
    advantages: [
      'Photosynthesis feeds the entire planet and removes harmful excess CO₂ from the atmosphere.',
      'Releases life-sustaining oxygen continuously during daylight.',
      'Eating a balanced Nigerian diet prevents deficiency diseases and supports strong brain growth.',
    ],
    disadvantages: [
      'Stunting or yellowing occurs in plants starved of sunlight, CO₂, water, or magnesium/iron.',
      'Unbalanced starch-heavy diets lacking protein or fruits cause kwashiorkor, scurvy, or anaemia.',
    ],
    table: {
      title: 'Common Human Vitamin & Mineral Deficiencies',
      headers: ['Nutrient', 'Key Food Source', 'Deficiency Disease & Main Sign'],
      rows: [
        ['Protein', 'Beans, fish, eggs, milk', 'Kwashiorkor (swollen belly, reddish hair)'],
        ['Vitamin A', 'Palm oil, carrots, mango', 'Night blindness (poor dim-light vision)'],
        ['Vitamin C', 'Oranges, guava, tomatoes', 'Scurvy (bleeding gums, slow healing)'],
        ['Vitamin D / Calcium', 'Sunlight, fish, milk', 'Rickets (soft bowed leg bones)'],
        ['Iron', 'Liver, spinach, beans', 'Anaemia (fatigue, pale eyelids)'],
        ['Iodine', 'Iodized salt, seafood', 'Goitre (swollen neck thyroid gland)'],
      ],
    },
    diagram: {
      title: 'Internal Cross-Section of a Leaf (Text Diagram)',
      ascii:
        '  ===============================  Waxy Cuticle\n' +
        '  [   Upper Epidermis (clear)   ]\n' +
        '  | || | || | || | || | || | || |  Palisade Mesophyll (rich chlorophyll)\n' +
        '  ( o )   (Xylem/Phloem)   ( o )   Spongy Mesophyll + Air Spaces\n' +
        '  [===] Lower Epidermis [===]      Guard Cells & Stoma (CO2 in / O2 out)',
      description: 'Sunlight shines through the clear upper epidermis straight onto tightly packed palisade cells rich in chloroplasts.',
    },
    workedExamples: [
      {
        problem: 'During the starch test, why is a leaf boiled in ethanol using a HOT WATER BATH instead of placing the beaker of ethanol straight over a Bunsen flame?',
        steps: [
          'Ethanol (alcohol) has a low boiling point and is highly flammable.',
          'Heating it directly over a naked flame would cause it to ignite and explode.',
          'Using a hot water bath warms the ethanol safely without fire contact.',
        ],
        answer: 'Ethanol is highly flammable; heating it safely in a water bath prevents fire accidents while still decolorizing the leaf.',
      },
    ],
    keyPoints: [
      '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (in light + chlorophyll).',
      'Always destarch a potted plant in the dark for 24–48 hours BEFORE running photosynthesis experiments.',
      'Iodine turns starch blue-black; ethanol removes green chlorophyll inside a water bath.',
      'Kwashiorkor = protein deficiency; Scurvy = Vit C; Rickets = Vit D/Ca; Goitre = Iodine; Anaemia = Iron.',
    ],
    topicSummary:
      'Photosynthesis powers nearly all life on Earth by converting carbon dioxide and water into glucose and oxygen using sunlight trapped by chlorophyll. Knowing leaf adaptations, the starch test steps, and the six essential food classes links plant biology directly to healthy human nutrition.',
    practiceQuestions: [
      {question: 'Write the balanced chemical equation for photosynthesis.', answer: '6CO₂ + 6H₂O --(light & chlorophyll)--> C₆H₁₂O₆ + 6O₂.'},
      {question: 'State the reason for boiling a leaf in water first during the iodine starch test.', answer: 'To kill the cells, stop further reactions, and soften/rupture membranes so ethanol and iodine can enter.'},
      {question: 'Why must a potted plant be kept in darkness for 48 hours before investigating whether light is needed for photosynthesis?', answer: 'To destarch the leaves so any starch detected afterward was definitely made during the experiment.'},
      {question: 'List three adaptations of a green leaf for rapid photosynthesis.', answer: 'Broad flat lamina to trap sunlight, thin blade for quick CO₂ diffusion, and numerous stomata plus xylem/phloem veins.'},
      {question: 'Name the deficiency disease caused by lack of: (a) Vitamin C, (b) Iron, (c) Iodine, (d) Protein.', answer: '(a) Scurvy; (b) Anaemia; (c) Goitre; (d) Kwashiorkor.'},
      {question: 'State two ways excess glucose made during photosynthesis is handled by plants.', answer: 'Converted into insoluble starch for storage, transported as sucrose in phloem, or used to build cellulose cell walls.'},
    ],
  },
  {
    id: 'ss1-biology-t1-s1',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'biology',
    order: 4,
    title: 'Organization of Life & Viruses',
    summary:
      'The four levels of organization (Cell → Tissue → Organ → System), advantages and disadvantages of complexity, and why viruses sit on the boundary between living and non-living.',
    readMinutes: 14,
    notes: [],
    introduction:
      'Simple organisms like Amoeba survive using just one single cell that performs every life job alone. Larger organisms like mangoes and humans divide work across trillions of specialized cells arranged neatly into tissues, organs, and organ systems—just like workers inside a well-organized factory!\n\nAt the very edge of life sit viruses (such as HIV, measles, and COVID-19)—tiny particles far smaller than bacteria that cannot reproduce unless they invade a living host cell.',
    definitions: [
      {term: 'Tissue', meaning: 'A group of similar specialized cells working together to perform one common function (e.g., muscle tissue, xylem tissue, blood).'},
      {term: 'Organ', meaning: 'A distinct body structure made of two or more different tissues working together for a major task (e.g., heart, leaf, kidney, eye).'},
      {term: 'Organ System', meaning: 'A group of related organs cooperating to perform a broad life process (e.g., digestive system, circulatory system, root system).'},
      {term: 'Division of Labour', meaning: 'Splitting different biological tasks among specialized cells, tissues, and organs so the whole body works faster and more efficiently.'},
      {term: 'Virus', meaning: 'An acellular microscopic infectious particle consisting of DNA or RNA wrapped in a protein coat (capsid), unable to multiply outside a living host cell.'},
      {term: 'Capsid', meaning: 'The protective outer protein shell surrounding the genetic material (DNA or RNA) of a virus.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Four Levels of Organization (Simple → Complex)',
        paragraphs: ['Moving up the ladder brings greater specialization and larger body size:'],
        bullets: [
          '1. Cellular Level: Single cell acts as a complete organism (e.g., Amoeba, Paramecium, Euglena, Chlamydomonas).',
          '2. Tissue Level: Similar cells cooperate (e.g., Hydra body layers, onion epidermis, muscle tissue, phloem).',
          '3. Organ Level: Multiple tissues combine (e.g., leaf, root, flower, heart, stomach, brain, liver).',
          '4. System Level: Several organs run one major function (e.g., respiratory, nervous, excretory, reproductive systems).',
        ],
      },
      {
        heading: 'Why Viruses Are Called Borderline Organisms',
        paragraphs: ['Biologists debate whether viruses are truly alive because they display BOTH living and non-living traits:'],
        bullets: [
          'Living Traits: Possess genetic material (DNA or RNA), mutate/evolve, and reproduce rapidly ONCE inside a host cell.',
          'Non-Living Traits: Lack cytoplasm, cell membrane, and organelles; do not respire, feed, or grow; can be crystallized like dead salt outside a host.',
        ],
      },
    ],
    typesList: [
      {name: 'Unicellular Organisms', description: 'Whole organism consists of one single cell carrying out all life functions.', example: 'Amoeba, bacteria, yeast.'},
      {name: 'Multicellular Complex Organisms', description: 'Millions/trillions of specialized cells grouped into tissues, organs, and systems.', example: 'Humans, goats, hibiscus, iroko.'},
      {name: 'Animal Viruses', description: 'Infect human and animal cells.', example: 'HIV, Ebola, Polio, Measles, Newcastle virus.'},
      {name: 'Plant Viruses & Bacteriophages', description: 'Infect plants or bacteria specifically.', example: 'Cassava Mosaic Virus, T4 bacteriophage.'},
    ],
    characteristics: [
      'Cell specialization boosts efficiency but makes each cell dependent on other cells for survival.',
      'Antibiotics kill bacteria—they have ZERO effect on viruses!',
      'Viruses are typically 10–100 times smaller than bacteria (seen only with an electron microscope).',
    ],
    advantages: [
      'Complexity enables huge body size, rapid speed, warm-bloodedness, and advanced intelligence.',
      'Division of labour stops individual cells from being overworked, raising overall efficiency.',
      'Dead organs can sometimes be repaired or supported by backup tissues.',
    ],
    disadvantages: [
      'Slower reproduction and longer development time compared with fast-dividing unicellular bacteria.',
      'Higher food/oxygen demand and total loss of life if a vital organ (heart/brain) fails.',
      'Difficult to regenerate lost complex limbs/organs (unlike simple Hydra or Amoeba).',
    ],
    table: {
      title: 'Levels of Biological Organization Examples',
      headers: ['Level', 'Plant Example', 'Animal Example'],
      rows: [
        ['Cell', 'Guard cell / Root hair cell', 'Red blood cell / Neuron / Sperm'],
        ['Tissue', 'Xylem / Phloem / Palisade', 'Blood / Muscle / Bone / Epithelium'],
        ['Organ', 'Leaf / Root / Flower / Fruit', 'Heart / Kidney / Eye / Stomach'],
        ['System', 'Shoot system / Root system', 'Digestive / Circulatory / Nervous'],
      ],
    },
    diagram: {
      title: 'Hierarchy Ladder & Basic Virus Structure',
      ascii:
        '  CELL  --->  TISSUE  --->  ORGAN  --->  SYSTEM  --->  ORGANISM\n\n' +
        '  Simple Virus Particle:\n' +
        '      /--------\\\n' +
        '     | ~~~DNA~~ |   <- Nucleic acid (DNA or RNA core)\n' +
        '      \\--------/    <- Protein Coat (Capsid)',
      description: 'Each higher level combines multiple units of the level below. Viruses lack cells completely.',
    },
    workedExamples: [
      {
        problem: 'Classify each biological item as Cell, Tissue, Organ, or System: (a) Blood, (b) Heart, (c) Neuron, (d) Digestive tract.',
        steps: [
          'Blood = specialized cells suspended in plasma performing transport → Tissue.',
          'Heart = cardiac muscle + valves + nerves pumping blood → Organ.',
          'Neuron = one single nerve cell → Cell.',
          'Mouth + stomach + intestines + liver working together → System.',
        ],
        answer: '(a) Tissue; (b) Organ; (c) Cell; (d) System.',
      },
    ],
    keyPoints: [
      'Exact order: Cell → Tissue → Organ → System → Organism.',
      'Blood is a connective TISSUE; Leaf and Heart are ORGANS; Amoeba is at the CELLULAR level.',
      'Viruses have DNA or RNA (never both) inside a protein capsid—antibiotics do NOT kill viruses!',
    ],
    topicSummary:
      'Living things organize from single independent cells up to tissues, organs, and cooperating organ systems, trading simplicity for high efficiency and specialization. Viruses sit on the living/non-living boundary, behaving as inert crystals outside cells yet multiplying destructively inside living hosts.',
    practiceQuestions: [
      {question: 'Arrange the following in order of increasing complexity: Organ, Organism, Cell, System, Tissue.', answer: 'Cell → Tissue → Organ → System → Organism.'},
      {question: 'Why is blood classified as a tissue rather than a liquid chemical?', answer: 'Blood consists of living cells (red cells, white cells, platelets) suspended in plasma cooperating to transport substances and defend the body.'},
      {question: 'Give two living traits and two non-living traits of viruses.', answer: 'Living: contain DNA/RNA and reproduce inside hosts. Non-living: lack cell organelles/cytoplasm and can form inert crystals outside hosts.'},
      {question: 'State two advantages and two disadvantages of complexity in higher organisms.', answer: 'Advantages: division of labour and larger efficient body size. Disadvantages: higher energy need and poor regeneration if a vital organ fails.'},
      {question: 'Why should doctors NOT prescribe antibiotics to treat common viral measles or flu?', answer: 'Antibiotics target bacterial cell walls and metabolism, which viruses completely lack.'},
    ],
  },
];
