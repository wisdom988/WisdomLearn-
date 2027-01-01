import type {LessonTopic} from '../../types';

export const BIO_JSS1_T1_TOPICS: LessonTopic[] = [
  {
    id: 'jss1-biology-t1-s1',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'biology',
    order: 2,
    title: 'Biology Scope & Living Things',
    summary: 'Introducing branches of Biology, the scientific method, and the seven core characteristics of living things (MR NIGER D).',
    readMinutes: 12,
    notes: [
      'Remember **`MR NIGER D`**: **M**ovement, **R**espiration, **N**utrition, **I**rritability, **G**rowth, **E**xcretion, **R**eproduction, **D**eath!',
      '**Respiration** releases energy from food inside cells — do NOT confuse it with simple breathing!',
    ],
    introduction:
      'Why does a tiny maize seed sprout into a tall green plant while a shiny pebble sits unchanged forever? **Biology** (*bios* = life, *logos* = study) unlocks the secrets of every plant, animal, fungus, and microbe sharing our planet!',
    definitions: [
      {term: 'Biology', meaning: 'Scientific study of **living organisms**, their structure, function, growth, and environment.'},
      {term: 'Botany vs Zoology', meaning: '**Botany** studies **plants**; **Zoology** studies **animals**; **Microbiology** studies microscopic life.'},
      {term: 'Irritability (Sensitivity)', meaning: 'Ability to **detect and respond** to internal or external changes (*stimuli*) like light, heat, or touch.'},
      {term: 'Excretion', meaning: 'Removal of **toxic metabolic wastes** made inside cells (urea, CO₂, excess salts).'},
    ],
    formulas: [
      {label: 'Living Things Memory Key', expression: 'M-R-N-I-G-E-R-D  (Movement · Respiration · Nutrition · Irritability · Growth · Excretion · Reproduction · Death)', notes: 'Only **living** things perform ALL of these naturally!'},
    ],
    sections: [
      {
        heading: 'How Biologists Solve Problems (Scientific Method)',
        paragraphs: [
          '1. **Observation** → 2. **Question** → 3. **Hypothesis** (smart testable guess) → 4. **Experiment** (with control group) → 5. **Result & Analysis** → 6. **Conclusion**.',
        ],
      },
    ],
    typesList: [
      {name: 'Botany', description: 'Study of plants.', example: 'Maize, hibiscus, ferns.'},
      {name: 'Zoology', description: 'Study of animals.', example: 'Lions, fish, insects.'},
      {name: 'Ecology / Genetics', description: 'Habitats & heredity.', example: 'Ecosystems, DNA traits.'},
    ],
    characteristics: [
      'Even rooted plants show **movement** (growth bends toward sunlight, flowers open/close).',
      'True **growth** comes from **internal cell division**, unlike a wet crystal growing on its outside.',
      'A car uses fuel and moves yet is **non-living** (no cells, growth, reproduction, or excretion!).',
    ],
    advantages: [
      'Biology guides medicine, agriculture, food preservation, and wildlife conservation.',
    ],
    disadvantages: [
      'Ignoring hygiene and biological safety spreads preventable infections rapidly.',
    ],
    table: {
      title: 'Living vs Non-Living Comparison',
      headers: ['Feature', 'Living (e.g., Goat / Tree)', 'Non-Living (e.g., Stone / Car)'],
      rows: [
        ['Made of Cells', 'YES', 'NO'],
        ['Cellular Respiration', 'YES (releases ATP energy)', 'NO'],
        ['Reproduction', 'YES (produces offspring)', 'NO'],
        ['Growth & Repair', 'YES (permanent, internal)', 'NO'],
      ],
    },
    diagram: {
      title: 'Scientific Method Loop',
      ascii: '  [Observe] -> [Hypothesis] -> [Controlled Test] -> [Analyze] -> [Conclude]',
      description: 'Controlled experiments change just ONE factor at a time for fair answers.',
    },
    workedExamples: [
      {
        problem: 'Give **three reasons** why a moving, fuel-burning motorcycle is still classified as **non-living**.',
        steps: [
          'It is **not made of cells**.',
          'It **cannot grow, self-repair, or reproduce** little motorcycles.',
          'It shows no true biological **respiration or irritability**.',
        ],
        answer: 'No cells, no growth/repair, no reproduction (and no true respiration/excretion).',
      },
    ],
    keyPoints: [
      'Biology splits into Botany (plants), Zoology (animals), and Microbiology.',
      'Memorise **MR NIGER D** for all living characteristics.',
      'Respiration releases cellular energy; nutrition obtains food.',
      'Always test hypotheses with fair controlled experiments.',
    ],
    topicSummary: 'Biology studies living systems using controlled experiments and the defining MR NIGER D life processes.',
    practiceQuestions: [
      {question: 'Define Biology and name its two major traditional branches.', answer: 'Scientific study of life and living things; Botany (plants) and Zoology (animals).'},
      {question: 'Expand the acronym MR NIGER D.', answer: 'Movement, Respiration, Nutrition, Irritability, Growth, Excretion, Reproduction, Death.'},
      {question: 'Explain why a potted plant sitting on a windowsill still qualifies as moving.', answer: 'Its shoots bend slowly toward sunlight (phototropism) and leaves/flowers open and close.'},
      {question: 'Distinguish between breathing and cellular respiration.', answer: 'Breathing moves air in/out of lungs; respiration chemically breaks down food inside cells to release energy.'},
      {question: 'List the main steps of the scientific method in order.', answer: 'Observation → Question → Hypothesis → Experiment → Results → Conclusion.'},
      {question: 'Give two reasons why Biology is important to Nigerian agriculture.', answer: 'Breeding high-yield disease-resistant crops and controlling pests/livestock diseases safely.'},
    ],
  },
  {
    id: 'jss1-biology-t1-s2',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'biology',
    order: 3,
    title: 'Plants vs Animals Differences',
    summary: 'Comparing nutrition, locomotion, cell walls, chloroplasts, growth patterns, sensitivity speed, and food storage between plants and animals.',
    readMinutes: 11,
    notes: [
      '**Plants** make own food (**autotrophic** via chlorophyll); **animals** eat ready food (**heterotrophic**)!',
      'Plants store excess sugar as **starch**; animals store it as **glycogen**!',
    ],
    introduction:
      'A mango tree and a playful goat are both alive — yet they live totally opposite lifestyles! One stands rooted harvesting sunlight; the other sprints about chasing meals. Let us compare **plants and animals** feature by feature.',
    definitions: [
      {term: 'Autotrophic Nutrition', meaning: 'Making own organic food from `CO₂`, water, and sunlight (**plants**).'},
      {term: 'Heterotrophic Nutrition', meaning: 'Obtaining food by eating other organisms (**animals, fungi**).'},
      {term: 'Locomotion', meaning: 'Moving the **entire body** from place to place (animals do; fixed plants mostly do not).'},
    ],
    formulas: [
      {label: 'Energy Storage Match', expression: 'Plants store: STARCH   |   Animals store: GLYCOGEN', notes: 'Easy guaranteed BECE objective question!'},
    ],
    sections: [
      {
        heading: 'Structural Cell Differences Preview',
        paragraphs: [
          'Plant cells feature a rigid **cellulose cell wall**, green **chloroplasts**, and a **large central vacuole**. Animal cells lack cell walls and chloroplasts, staying flexible for rapid swimming, flying, and running!',
        ],
      },
    ],
    typesList: [
      {name: 'Plants', description: 'Green, rooted, autotrophic, slow responses, lifelong tip growth.', example: 'Hibiscus, maize, palm tree.'},
      {name: 'Animals', description: 'Mobile, heterotrophic, fast nervous responses, definite growth limit.', example: 'Tilapia, eagle, human.'},
    ],
    characteristics: [
      'Animals grow all over (**intercalary/diffuse**) and stop around adulthood; plants grow continuously at **root/shoot tips (apical)**.',
      'Animals react instantly via **nerves & muscles**; plants respond slowly via **growth hormones**.',
      'Both carry out cellular respiration 24 hours a day!',
    ],
    advantages: [
      'Plants anchor food chains and release oxygen; animals pollinate flowers and disperse seeds.',
    ],
    disadvantages: [
      'Plants cannot flee bushfires or grazing goats; animals starve rapidly if habitats lose food.',
    ],
    table: {
      title: 'Plant vs Animal Core Comparison Table',
      headers: ['Feature', 'Plants', 'Animals'],
      rows: [
        ['Nutrition', 'Autotrophic (photosynthesis)', 'Heterotrophic (eat food)'],
        ['Locomotion', 'Mostly fixed in one place', 'Move whole body freely'],
        ['Cell Wall / Chloroplast', 'Present', 'Absent'],
        ['Response Speed', 'Slow (growth tropisms)', 'Fast (nerves & muscles)'],
        ['Food Store', 'Starch', 'Glycogen'],
        ['Growth Pattern', 'Lifelong at tips (apical)', 'Stops at adult maturity'],
      ],
    },
    diagram: {
      title: 'Interdependence of Plants & Animals',
      ascii: '  [Green Plants] ---(Food + Oxygen O2)---> [Animals]\n  [Green Plants] <---(CO2 + Pollination)--- [Animals]',
      description: 'Each kingdom supplies essential gases and survival services for the other.',
    },
    workedExamples: [
      {
        problem: 'Name **two features** that both plants and animals **share in common**, even though they look very different.',
        steps: [
          'Both are composed of **living cells** containing nuclei and cytoplasm.',
          'Both **respire** continuously to release energy, **reproduce**, **grow**, and **excrete** wastes.',
        ],
        answer: 'Both are made of cells, respire, reproduce, grow, respond to stimuli, and excrete wastes.',
      },
    ],
    keyPoints: [
      'Plants = autotrophic, starch store, cell wall, chloroplasts, slow responses.',
      'Animals = heterotrophic, glycogen store, mobile, fast nervous system.',
      'Both plants and animals respire, grow, reproduce, and share cellular structure.',
      'Always write BOTH sides explicitly inside comparison tables.',
    ],
    topicSummary: 'Plants and animals share core life processes yet specialise differently in feeding, movement, growth, and cells.',
    practiceQuestions: [
      {question: 'State four major differences between plants and animals in a table.', answer: 'Nutrition (auto vs hetero), locomotion (fixed vs mobile), cell wall/chloroplasts (present vs absent), food storage (starch vs glycogen).'},
      {question: 'Define autotrophic nutrition and give two examples.', answer: 'Manufacturing own food via photosynthesis; e.g., mango tree, maize, grass.'},
      {question: 'In what chemical form do plants and animals store excess carbohydrate respectively?', answer: 'Plants: starch. Animals: glycogen.'},
      {question: 'Explain why animals respond much faster to danger than plants.', answer: 'Animals possess specialised sense organs, fast electrical nerves, and contractile muscles.'},
      {question: 'Where does active growth mainly occur in tall flowering plants?', answer: 'At the tips (apices) of roots and shoots (meristems).'},
      {question: 'State one way plants depend on animals for survival.', answer: 'Pollination of flowers, seed dispersal, or CO₂ released by animal respiration.'},
    ],
  },
  {
    id: 'jss1-biology-t1-s3',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'biology',
    order: 4,
    title: 'Microscope Parts & Care',
    summary: 'Naming compound light microscope parts, calculating total magnification, preparing wet mounts, and safe focusing/storage habits.',
    readMinutes: 12,
    notes: [
      '**Total Magnification = Eyepiece lens × Objective lens** (e.g., `10× × 40× = 400×`)!',
      'Carry a microscope upright with **BOTH hands** (one on **arm**, one under **base**)!',
    ],
    introduction:
      'A single drop of pond water looks completely empty to bare eyes — yet under a **compound light microscope**, dozens of zooming *Amoeba* and *Paramecium* spring into sharp view! Knowing every part safely unlocks the hidden micro-world.',
    definitions: [
      {term: 'Eyepiece (Ocular) Lens', meaning: 'Top lens you look through (typically **`10×`** magnification).'},
      {term: 'Objective Lenses', meaning: 'Rotating nosepiece lenses of varying power (**`4×`, `10×`, `40×`**).'},
      {term: 'Coarse vs Fine Focus Knobs', meaning: '**Coarse** moves stage fast for low power; **Fine** sharpens crisp detail cleanly on high power.'},
      {term: 'Stage & Diaphragm', meaning: '**Stage** holds glass slide with clips; **Diaphragm** adjusts light brightness passing upward.'},
    ],
    formulas: [
      {label: 'Compound Total Magnification', expression: 'Total Magnification = Eyepiece Power × Objective Power', notes: 'Always start focusing on **lowest power (`4×` or `10×`)** FIRST!'},
    ],
    sections: [
      {
        heading: 'Safe Focusing Routine (Zero Cracked Slides!)',
        paragraphs: [
          '1) Click **lowest power** objective in place. 2) Lower tube close **while looking from the side**. 3) Look through eyepiece and wind **coarse knob slowly UPWARD** until clear! 4) Switch to high power and touch **FINE knob only**.',
        ],
      },
    ],
    typesList: [
      {name: 'Optical Parts', description: 'Eyepiece, objectives, mirror/lamp, condenser.', example: 'Bend & focus light.'},
      {name: 'Mechanical Parts', description: 'Arm, base, stage, clips, nosepiece, focus knobs.', example: 'Support & position.'},
    ],
    characteristics: [
      'Clean glass lenses ONLY with soft **lens tissue** (never shirts or rough paper!).',
      'Always store covered on lowest power with stage lowered.',
      'Light microscopes magnify up to ~1,000×; electron microscopes exceed 100,000×.',
    ],
    advantages: [
      'Reveals cells, blood smears, parasites, and stomata invisible to naked eyes.',
    ],
    disadvantages: [
      'Rough handling or coarse-focusing downward cracks expensive objectives and slides.',
    ],
    table: {
      title: 'Key Microscope Parts & Functions',
      headers: ['Part', 'Function'],
      rows: [
        ['Eyepiece (10×)', 'Lens near viewer’s eye'],
        ['Objective (4×, 10×, 40×)', 'Main magnifying lens near slide'],
        ['Stage & Clips', 'Platform holding glass slide securely'],
        ['Diaphragm / Iris', 'Controls light intensity entering specimen'],
        ['Fine Adjustment Knob', 'Brings specimen into sharp final focus'],
      ],
    },
    diagram: {
      title: 'Vertical Light Path Through Microscope',
      ascii: '     [Eye] <-- [Eyepiece 10x]\n                    |\n              [Body Tube]\n                    |\n            [Objective 40x]\n                    |\n            ---[Glass Slide]---  (Stage + Clips)\n                    |\n            [Diaphragm / Mirror]',
      description: 'Light reflects upward through the translucent specimen into stacked magnifying lenses.',
    },
    workedExamples: [
      {
        problem: 'A student views an onion cell using a `10×` eyepiece and a `40×` high-power objective. What is the total magnification?',
        steps: [
          'Formula: `Total = Eyepiece × Objective`.',
          '`10 × 40 = 400`.',
        ],
        answer: '400× (×400).',
      },
    ],
    keyPoints: [
      'Total magnification = Eyepiece × Objective.',
      'Always start on low power and focus upward away from the slide.',
      'Use Fine Adjustment ONLY under high power.',
      'Carry upright with two hands and wipe lenses only with lens tissue.',
    ],
    topicSummary: 'Proper microscope alignment, low-to-high focusing, and gentle lens care reveal cellular biology safely.',
    practiceQuestions: [
      {question: 'Calculate total magnification for a 15× eyepiece paired with a 40× objective lens.', answer: '15 × 40 = 600×.'},
      {question: 'State the function of the diaphragm (iris) on a light microscope.', answer: 'Regulates the amount of light passing upward through the specimen.'},
      {question: 'Why must you focus using the fine knob ONLY when viewing under high power?', answer: 'High-power objectives sit very close to the slide; coarse adjustment risks smashing the lens through the glass slide.'},
      {question: 'Describe the correct way to carry a microscope across a laboratory.', answer: 'Hold the arm firmly with one hand while supporting the flat base underneath with the other hand, keeping it upright.'},
      {question: 'Which paper should be used to clean dusty microscope lenses?', answer: 'Soft lens-cleaning tissue paper.'},
      {question: 'Why must specimens placed under a light microscope be sliced very thin?', answer: 'So light rays can transmit cleanly through the tissue to form a sharp visible image.'},
    ],
  },
  {
    id: 'jss1-biology-t1-s4',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'biology',
    order: 5,
    title: 'Plant & Animal Cell Structure',
    summary: 'Identifying the nucleus, cytoplasm, cell membrane, mitochondria, ribosomes, plus plant cell wall, chloroplasts, and central vacuole.',
    readMinutes: 12,
    notes: [
      'Three extra structures found in **PLANT cells ONLY**: **1) Cellulose cell wall, 2) Chloroplasts, 3) Large central vacuole**!',
      '**Nucleus** = control centre (DNA); **Mitochondria** = ATP powerhouse; **Cell membrane** = selective gatekeeper!',
    ],
    introduction:
      'Just as bricks construct a classroom building, microscopic **cells** build every leaf, bone, muscle, and butterfly wing on Earth. Let us zoom inside both a **typical plant cell** and an **animal cell** to tour their tiny organs (*organelles*).',
    definitions: [
      {term: 'Cell', meaning: 'Basic structural and functional **unit of all living organisms**.'},
      {term: 'Nucleus', meaning: 'Control centre containing chromosomes/DNA directing cell activities and division.'},
      {term: 'Cell Membrane', meaning: 'Thin selectively permeable outer barrier controlling what enters and exits the cell.'},
      {term: 'Cytoplasm', meaning: 'Jelly-like living fluid where most chemical reactions take place.'},
      {term: 'Cell Wall (Plant Only)', meaning: 'Rigid outer coat of **cellulose** giving plants firm box-like shape and support.'},
      {term: 'Chloroplast (Plant Only)', meaning: 'Green organelle packed with **chlorophyll** capturing sunlight for photosynthesis.'},
    ],
    formulas: [
      {label: 'Plant Extras Memory Key', expression: 'C - C - V   =   Cell Wall  ·  Chloroplasts  ·  large central Vacuole', notes: 'Easy 3-letter check separating plant cells from animal cells instantly!'},
    ],
    sections: [
      {
        heading: 'Staining Onion & Cheek Cells in Lab',
        paragraphs: [
          'Transparent cells barely show until stained! **Iodine** stains onion epidermis nuclei and walls clearly; **methylene blue** highlights human cheek cell nuclei sharply under `400×`.',
        ],
      },
    ],
    typesList: [
      {name: 'Shared Organelles', description: 'Nucleus, cytoplasm, cell membrane, mitochondria, ribosomes.', example: 'In BOTH plants & animals.'},
      {name: 'Plant-Only Structures', description: 'Cellulose cell wall, chloroplasts, large permanent vacuole.', example: 'Onion / leaf palisade cell.'},
    ],
    characteristics: [
      'Mitochondria release cellular energy (**ATP**) during aerobic respiration.',
      'Cell sap inside a plant’s large vacuole keeps leaves firm (**turgid**).',
      'Animal cells are flexible and rounded/irregular; plant cells are firm and rectangular.',
    ],
    advantages: [
      'Compartmentalising tasks inside organelles makes cell chemistry fast and organised.',
    ],
    disadvantages: [
      'Do NOT confuse the permeable rigid **cell wall** with the selectively permeable **cell membrane**!',
    ],
    table: {
      title: 'Plant Cell vs Animal Cell Checklist',
      headers: ['Structure', 'Plant Cell', 'Animal Cell'],
      rows: [
        ['Cell Membrane', 'Present (inside wall)', 'Present (outer boundary)'],
        ['Cell Wall (Cellulose)', 'Present', 'Absent'],
        ['Chloroplasts', 'Present (green parts)', 'Absent'],
        ['Large Central Vacuole', 'Present', 'Absent / tiny temporary'],
        ['Typical Shape', 'Regular / rectangular', 'Irregular / flexible'],
      ],
    },
    diagram: {
      title: 'Plant Cell vs Animal Cell Schematic',
      ascii: '  [PLANT CELL]                  [ANIMAL CELL]\n  +------------------+           . - - - - .\n  | [Cell Wall]      |         /  (Nucleus)  \\\n  |  (Vacuole) [Chl] |        |  Mitochondria |\n  |     (Nucleus)    |         \\  Cytoplasm  /\n  +------------------+           \' - - - - \'',
      description: 'Rigid cellulose walls frame plant cells cleanly; animal cells flex freely.',
    },
    workedExamples: [
      {
        problem: 'A student views an unknown cell showing a nucleus, cytoplasm, mitochondria, and rigid wall, **but NO chloroplasts**. Suggest one likely plant source.',
        steps: [
          'Rigid outer wall confirms it is a **plant cell**.',
          'Absence of chloroplasts means it grows **underground / in the dark** without photosynthesising.',
        ],
        answer: 'An onion bulb cell or a root hair cell (underground plant tissue).',
      },
    ],
    keyPoints: [
      'Plants add **C-C-V**: Cell wall, Chloroplasts, large central Vacuole.',
      'Nucleus holds DNA; Mitochondria make energy; Membrane controls entry/exit.',
      'Cell wall is tough cellulose (support); membrane is selectively permeable.',
      'Not all plant cells contain chloroplasts (e.g., roots, onion skin).',
    ],
    topicSummary: 'Cells house specialised organelles coordinating energy, control, protection, and plant photosynthesis.',
    practiceQuestions: [
      {question: 'Name the three main structures found in typical green plant cells but absent from animal cells.', answer: 'Cellulose cell wall, chloroplasts, and a large permanent central vacuole.'},
      {question: 'State the specific role of (a) the nucleus, (b) the mitochondria.', answer: '(a) Controls cell activities and stores genetic DNA. (b) Site of aerobic respiration releasing energy (ATP).'},
      {question: 'Distinguish between the cell wall and the cell membrane.', answer: 'Cell wall is rigid cellulose providing shape/protection (plants); cell membrane is thin and selectively permeable, controlling substances entering and leaving.'},
      {question: 'Why do root cells lack chloroplasts?', answer: 'Roots lie underground in darkness where light cannot reach, so photosynthesis cannot occur.'},
      {question: 'Name one stain commonly used to make cheek cells or onion cells visible under a microscope.', answer: 'Iodine solution (onion) or methylene blue (cheek cells).'},
      {question: 'Explain why a plant leaf wilts when its cell vacuoles run low on water.', answer: 'Cells lose turgor pressure and turn flaccid, so soft stems and leaves droop.'},
    ],
  },
  {
    id: 'jss1-biology-t1-s5',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'biology',
    order: 6,
    title: 'Levels of Organization',
    summary: 'Tracing biological complexity smoothly from Cell → Tissue → Organ → Organ System → Organism with plant and human examples.',
    readMinutes: 11,
    notes: [
      'Memorise the ladder strictly in order: **`Cell → Tissue → Organ → System → Organism`**!',
      'A **leaf, heart, eye, and kidney** are **ORGANS** (made of **different tissues** working together)!',
    ],
    introduction:
      'One single brick cannot shelter a family — thousands assemble into walls, rooms, and finally a whole school! Living bodies scale up in the exact same smart way, jumping cleanly from **microscopic cells** up to a **complete organism**.',
    definitions: [
      {term: 'Tissue', meaning: 'Group of **similar specialised cells** working together for one task (*muscle, blood, xylem, epidermis*).'},
      {term: 'Organ', meaning: 'Group of **different tissues** united for a major job (*heart, stomach, lung, leaf, root*).'},
      {term: 'Organ System', meaning: 'Group of **organs** cooperating on one vital life function (*digestive, circulatory, respiratory*).'},
      {term: 'Organism', meaning: 'Complete independent living being made of coordinated systems (*human, goat, mango tree*).'},
    ],
    formulas: [
      {label: 'Organisation Hierarchy Ladder', expression: 'Cell  →  Tissue  →  Organ  →  Organ System  →  Organism', notes: 'Smallest living unit sits on the left; whole independent being sits on the right!'},
    ],
    sections: [
      {
        heading: 'Unicellular vs Multicellular Organisms',
        paragraphs: [
          '**Unicellular** (*Amoeba, Paramecium, Euglena, yeast*): **one single cell** performs *every* job alone! **Multicellular** (*humans, frogs, trees*): billions of specialised cells divide labour cleanly for huge efficiency.',
        ],
      },
    ],
    typesList: [
      {name: 'Cell Level', description: 'Single specialised unit.', example: 'Red blood cell, sperm, guard cell.'},
      {name: 'Tissue Level', description: 'Matching cells cooperating.', example: 'Xylem, phloem, muscle, bone.'},
      {name: 'Organ Level', description: 'Multiple tissues combined.', example: 'Leaf, flower, kidney, brain.'},
      {name: 'System Level', description: 'Cooperating organs.', example: 'Circulatory system, shoot system.'},
    ],
    characteristics: [
      'A **leaf** is a complete plant organ (holds epidermis, palisade, spongy, xylem, phloem tissues!).',
      'Specialisation (**division of labour**) makes large organisms stronger and faster.',
      'Even **blood** counts as a liquid connective **tissue**.',
    ],
    advantages: [
      'Division of labour allows complex brains, lungs, and vascular transport.',
    ],
    disadvantages: [
      'Specialised cells depend completely on surrounding systems — a heart cell cannot survive alone!',
    ],
    table: {
      title: 'Animal vs Plant Examples at Each Level',
      headers: ['Level', 'Human / Animal Example', 'Plant Example'],
      rows: [
        ['Cell', 'Muscle cell / Neurone', 'Root hair / Palisade cell'],
        ['Tissue', 'Muscle / Blood tissue', 'Xylem / Epidermis'],
        ['Organ', 'Heart / Kidney / Stomach', 'Leaf / Root / Flower'],
        ['System', 'Digestive / Circulatory', 'Root system / Shoot system'],
      ],
    },
    diagram: {
      title: 'Step-Up Hierarchy From Single Cell to Human',
      ascii: '  [Muscle Cell] -> [Muscle Tissue] -> [Heart (Organ)] -> [Circulatory System] -> [Human!]',
      description: 'Each higher level combines parts from the level directly beneath it.',
    },
    workedExamples: [
      {
        problem: 'Classify each item strictly as Cell, Tissue, Organ, or System: *(a) Xylem, (b) Kidney, (c) Digestive tract, (d) Red blood cell.*',
        steps: [
          '(a) Similar water-conducting cells → **Tissue**.',
          '(b) Different tissues filtering blood → **Organ**.',
          '(c) Mouth, oesophagus, stomach, intestines cooperating → **System**.',
          '(d) Single oxygen-carrying unit → **Cell**.',
        ],
        answer: '(a) Tissue, (b) Organ, (c) System, (d) Cell.',
      },
    ],
    keyPoints: [
      'Ladder: `Cell → Tissue → Organ → Organ System → Organism`.',
      'Tissue = similar cells; Organ = different tissues.',
      'Blood and xylem are tissues; leaf and heart are organs.',
      'Multicellular specialisation improves survival efficiency.',
    ],
    topicSummary: 'Living bodies scale smoothly from single specialised cells up through tissues, organs, and coordinated systems.',
    practiceQuestions: [
      {question: 'Arrange in order from simplest to most complex: organ, organism, tissue, cell, system.', answer: 'cell → tissue → organ → system → organism.'},
      {question: 'Define a tissue and give one plant and one animal example.', answer: 'Group of similar cells working together for one job; e.g., xylem (plant), muscle or blood (animal).'},
      {question: 'Explain why a green leaf is classified as an organ rather than a tissue.', answer: 'It combines several different tissues (epidermis, palisade, spongy mesophyll, xylem, phloem) to perform photosynthesis.'},
      {question: 'Give two examples of unicellular organisms.', answer: 'Amoeba, Paramecium, Euglena, yeast (or bacteria).'},
      {question: 'Name the two major organ systems of a flowering plant.', answer: 'Root system (underground) and shoot system (stems, leaves, flowers, fruits).'},
      {question: 'State one advantage of division of labour inside multicellular organisms.', answer: 'Each specialised tissue performs its job faster and more efficiently, allowing larger complex bodies.'},
    ],
  },
  {
    id: 'jss1-biology-t1-s6',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'biology',
    order: 7,
    title: 'Nutrition Modes (Autotrophic/Hetero.)',
    summary: 'Comparing autotrophic (photosynthetic) and heterotrophic modes — holozoic, parasitic, saprophytic, and symbiotic nutrition with examples.',
    readMinutes: 12,
    notes: [
      'Learn the 4 heterotrophic types: **Holozoic** (eats solid food), **Parasitic** (harms live host), **Saprophytic** (feeds on dead decay), **Symbiotic** (mutual win-win)!',
      'Green plants are **autotrophs**; humans, lions, mushrooms, and tapeworms are **heterotrophs**!',
    ],
    introduction:
      'Every living cell needs fuel to survive, grow, and heal. Some organisms **cook their own sugar from sunlight**, while others **hunt, absorb dead logs, or live inside hosts** — displaying nature’s clever menu of **nutrition modes**!',
    definitions: [
      {term: 'Autotrophic Nutrition', meaning: 'Synthesising own organic food from simple inorganic materials (`CO₂ + H₂O + light`).'},
      {term: 'Holozoic Nutrition', meaning: 'Ingesting, digesting, absorbing, and egesting complex solid food (**humans, goats, Amoeba**).'},
      {term: 'Parasitic Nutrition', meaning: 'Living on/inside a **living host**, taking food and **harming the host** (**tapeworm, tick, mistletoe**).'},
      {term: 'Saprophytic Nutrition', meaning: 'Secreting enzymes to digest **dead decaying organic matter** (**mushrooms, bread mould, bacteria**).'},
      {term: 'Symbiosis (Mutualism)', meaning: 'Close partnership where **BOTH organisms benefit** (**Rhizobium bacteria + cowpea/bean roots**).'},
    ],
    formulas: [
      {label: 'Photosynthesis Word Equation', expression: 'Carbon dioxide + Water --[Sunlight / Chlorophyll]--> Glucose + Oxygen', notes: 'Powers nearly every food chain on Earth!'},
    ],
    sections: [
      {
        heading: 'Five Steps of Holozoic Feeding',
        paragraphs: [
          '1. **Ingestion** (eating) → 2. **Digestion** (breaking down) → 3. **Absorption** (into blood) → 4. **Assimilation** (used by cells) → 5. **Egestion** (passing undigested waste).',
        ],
      },
    ],
    typesList: [
      {name: 'Autotrophic', description: 'Makes own food via light/chemicals.', example: 'Maize, grass, Spirogyra.'},
      {name: 'Parasitic', description: 'One gains, living host suffers.', example: 'Plasmodium (malaria), dodder, louse.'},
      {name: 'Saprophytic', description: 'Recycles dead plants/animals.', example: 'Mushrooms, Mucor bread mould.'},
      {name: 'Mutualistic', description: 'Both partners benefit equally.', example: 'Nitrogen-fixing bacteria in legumes.'},
    ],
    characteristics: [
      'Saprophytes act as nature’s vital **clean-up crew**, returning minerals to soil.',
      'Parasites often lose useless organs (tapeworms lack mouths/guts — they absorb digested food through skin!).',
      'Herbivores eat plants, carnivores eat meat, omnivores eat both.',
    ],
    advantages: [
      'Saprophytes recycle nutrients so forests never drown in dead logs and leaves.',
    ],
    disadvantages: [
      'Parasites cause serious diseases (malaria, sleeping sickness, bilharzia, crop blight).',
    ],
    table: {
      title: 'Heterotrophic Nutrition Comparison',
      headers: ['Mode', 'Food Source', 'Example'],
      rows: [
        ['Holozoic', 'Solid plants/animals swallowed', 'Human, lion, frog'],
        ['Parasitic', 'Living host (causes harm)', 'Tapeworm, tick, mistletoe'],
        ['Saprophytic', 'Dead decaying organic matter', 'Mushroom, bread mould'],
        ['Symbiotic', 'Shared mutual benefit', 'Rhizobium + bean root'],
      ],
    },
    diagram: {
      title: 'Two Main Feeding Branches',
      ascii: '           [NUTRITION]\n            /         \\\n      Autotrophic   Heterotrophic\n       (Plants)     /   |    |    \\\n                 Holo Para Sapro Symb',
      description: 'Every organism obtains energy either by making food or taking it from another source.',
    },
    workedExamples: [
      {
        problem: 'Explain why a **mushroom growing on a rotting log** is NOT classified as a plant, even though it stays rooted in place.',
        steps: [
          'Mushrooms **lack chlorophyll**, so they **cannot photosynthesise**.',
          'They secrete enzymes onto dead wood and absorb dissolved nutrients (**saprophytic heterotroph**).',
        ],
        answer: 'Mushrooms lack chlorophyll and feed saprophytically on dead wood rather than making their own food.',
      },
    ],
    keyPoints: [
      'Autotrophs make own food; heterotrophs depend on others.',
      'Parasites harm living hosts; saprophytes recycle dead matter.',
      'Mutualism benefits both partners (e.g., *Rhizobium* in legume roots).',
      'Holozoic follows Ingestion → Digestion → Absorption → Assimilation → Egestion.',
    ],
    topicSummary: 'Autotrophic and heterotrophic strategies supply every cell on Earth with energy while recycling vital minerals.',
    practiceQuestions: [
      {question: 'Differentiate between parasitic and saprophytic nutrition with one example of each.', answer: 'Parasitic feeds on a living host causing harm (e.g., tapeworm, tick). Saprophytic feeds on dead decaying matter (e.g., mushroom, bread mould).'},
      {question: 'Name the five steps of holozoic nutrition in order.', answer: 'Ingestion, Digestion, Absorption, Assimilation, Egestion.'},
      {question: 'Give one example of mutualism (symbiosis) important to Nigerian farming.', answer: 'Rhizobium bacteria inside cowpea/groundnut root nodules fixing nitrogen into soil while getting sugars from the plant.'},
      {question: 'Distinguish between herbivore, carnivore, and omnivore with one example each.', answer: 'Herbivore eats plants (goat); carnivore eats flesh (lion); omnivore eats both (human/pig).'},
      {question: 'Write the word equation for photosynthesis.', answer: 'Carbon dioxide + Water --[light & chlorophyll]--> Glucose + Oxygen.'},
      {question: 'Why does a tapeworm lack a digestive system inside the human gut?', answer: 'It sits bathed in already-digested liquid food inside the host’s small intestine and absorbs it directly across its body surface.'},
    ],
  },
  {
    id: 'jss1-biology-t1-s7',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'biology',
    order: 8,
    title: 'Human Teeth & Dental Hygiene',
    summary: 'Identifying the four human tooth types, tooth anatomy (enamel, dentine, pulp), dental formula, plaque/decay causes, and daily oral care.',
    readMinutes: 12,
    notes: [
      'Adult human dental formula (half jaw): **`I 2/2, C 1/1, PM 2/2, M 3/3`** → `(2+1+2+3)×2 = 16` per jaw = **`32 teeth` total!**',
      'Enamel is the **hardest substance in the entire human body** — yet **bacterial acid from sugar dissolves it**!',
    ],
    introduction:
      'Before swallowing a single bite of yam or mango, your **teeth** chop, tear, and grind food cleanly so digestive enzymes work faster. Protecting your **permanent adult teeth** means they must last you **an entire lifetime**!',
    definitions: [
      {term: 'Incisors & Canines', meaning: '**Incisors** (chisel-shaped) **cut/bite** food; **Canines** (pointed) **grip and tear**.'},
      {term: 'Premolars & Molars', meaning: 'Broad ridged cheek teeth that **crush and grind** food smoothly.'},
      {term: 'Plaque & Tooth Decay', meaning: 'Sticky film of bacteria + food sugars producing **acid** that erodes enamel into painful **cavities**.'},
      {term: 'Enamel & Pulp Cavity', meaning: '**Enamel** = hard white outer shield; **Pulp** = soft living core holding **nerves and blood vessels**.'},
    ],
    formulas: [
      {label: 'Human Adult Dental Formula', expression: 'I 2/2, C 1/1, PM 2/2, M 3/3  =  16 × 2  =  32 Permanent Teeth', notes: 'Child **milk teeth** total **`20`** (`I 2/2, C 1/1, M 2/2` — no premolars!).'},
    ],
    sections: [
      {
        heading: 'Daily Dental Hygiene Habits That Work',
        paragraphs: [
          '1. Brush **twice daily** (morning & right before bed) using **fluoride toothpaste** for 2 minutes. 2. Brush gently **away from gums** in small circles. 3. Limit sticky sweets/sodas between meals. 4. Visit a dentist every 6–12 months. 5. Never crack bones, bottle caps, or ice with teeth!',
        ],
      },
    ],
    typesList: [
      {name: 'Incisors (8)', description: 'Sharp flat front edges.', example: 'Biting apples/biscuits.'},
      {name: 'Canines (4)', description: 'Sharp pointed corners.', example: 'Tearing meat.'},
      {name: 'Premolars (8) & Molars (12)', description: 'Flat ridged cusps.', example: 'Grinding rice/nuts.'},
    ],
    characteristics: [
      'A tooth has 3 visible regions: **Crown** (above gum), **Neck** (gumline), and **Root** (anchored in jawbone).',
      'Fluoride strengthens enamel minerals against acid attacks.',
      'Once decayed through enamel to the **pulp nerve**, sharp toothache begins.',
    ],
    advantages: [
      'Healthy teeth ensure thorough chewing, fresh breath, clear speech, and confident smiles.',
    ],
    disadvantages: [
      'Permanent teeth **never grow back** once lost to severe decay.',
    ],
    table: {
      title: 'The Four Human Tooth Types',
      headers: ['Tooth Type', 'Shape / Structure', 'Function', 'Adult Count'],
      rows: [
        ['Incisor', 'Chisel-shaped flat edge', 'Cutting & biting', '8'],
        ['Canine', 'Sharp pointed cone', 'Tearing & gripping', '4'],
        ['Premolar', 'Broad with 2 cusps', 'Crushing & chewing', '8'],
        ['Molar', 'Wide with 4+ cusps', 'Heavy grinding', '12'],
      ],
    },
    diagram: {
      title: 'Vertical Section of a Human Tooth',
      ascii: '       [  Enamel (hardest!)  ]  <- Crown\n       |    Dentine (bone)   |\n       |  ( Pulp: Nerve/Blood) |\n       +--- Cement / Gum ----+  <- Neck\n            |   Root   |        <- Anchored in Jaw',
      description: 'Acid holes piercing enamel → dentine → living pulp trigger sharp pain and infection.',
    },
    workedExamples: [
      {
        problem: 'Explain step-by-step why eating sugary sweets right before sleeping **without brushing** causes cavities rapidly.',
        steps: [
          'Sugars feed mouth **bacteria** inside sticky plaque.',
          'Bacteria ferment sugars into **acid**.',
          'Saliva flow drops during sleep, allowing acid to **dissolve calcium in tooth enamel** all night.',
        ],
        answer: 'Overnight bacteria ferment sugar into acid that dissolves enamel while saliva protection is low.',
      },
    ],
    keyPoints: [
      'Adult humans have **32 teeth** (`I 2/2, C 1/1, PM 2/2, M 3/3`); milk set has **20**.',
      'Enamel is the hardest body tissue; pulp holds living nerves and blood.',
      'Bacteria + sugar → acid → enamel decay (cavities).',
      'Brush twice daily with fluoride toothpaste, especially before bedtime.',
    ],
    topicSummary: 'Each tooth type specialises in cutting, tearing, or grinding food, and daily fluoride care protects enamel lifelong.',
    practiceQuestions: [
      {question: 'Write the adult human dental formula and verify the total tooth count.', answer: 'I 2/2, C 1/1, PM 2/2, M 3/3 → (8 top + 8 bottom) × 2 sides = 32 teeth.'},
      {question: 'State the main function of incisors, canines, and molars.', answer: 'Incisors: cut/bite. Canines: grip/tear. Molars: grind/crush food.'},
      {question: 'Name the hardest layer of a tooth and the soft layer holding nerves/blood.', answer: 'Hardest: enamel. Soft living core: pulp cavity.'},
      {question: 'How does plaque lead to painful tooth decay?', answer: 'Bacteria inside plaque turn leftover sugar into acid that gradually dissolves enamel and dentine, exposing nerves.'},
      {question: 'Give three good habits that protect permanent teeth from cavities.', answer: 'Brush morning and night with fluoride toothpaste, reduce sugary snacks between meals, rinse after eating, and avoid biting hard bottle caps.'},
      {question: 'How many teeth make up a young child’s temporary milk dentition?', answer: '20 milk teeth (no premolars).'},
    ],
  },
];
