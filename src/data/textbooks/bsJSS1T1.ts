import type {LessonTopic} from '../../types';

export const BS_JSS1_T1_TOPICS: LessonTopic[] = [
  {
    id: 'jss1-basic-science-t1-s1',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'basic-science',
    order: 2,
    title: 'Meaning & Branches of Science',
    summary: 'Exploring science as systematic study of nature, major pure/applied branches, the scientific method, and Nigerian science careers.',
    readMinutes: 11,
    notes: [
      '**Science** is the systematic study of nature through **observation, experimentation, and logical reasoning**.',
      'Three core natural branches: **Biology (life), Chemistry (matter), Physics (energy & forces)**.',
      'Applied branches include **Medicine, Engineering, Agriculture, ICT, and Pharmacy**.',
    ],
    introduction:
      'Every time a doctor diagnoses malaria, a farmer chooses improved cassava stems, or an engineer builds a solar streetlamp, **science** is at work! Science turns curiosity about the world around us into tested, reliable knowledge.',
    definitions: [
      {term: 'Science', meaning: 'Systematic body of knowledge obtained through **observation, testing, and evidence**.'},
      {term: 'Hypothesis', meaning: 'An educated, **testable guess** proposed to explain an observation.'},
      {term: 'Technology', meaning: 'Application of **scientific knowledge** to build tools, machines, and solve practical problems.'},
    ],
    formulas: [
      {label: 'Scientific Method Flow', expression: 'Observe -> Question -> Hypothesise -> Experiment -> Analyse -> Conclude', notes: 'Always test only **one main variable** at a time (fair test).'},
    ],
    sections: [
      {
        heading: 'How Pure Science Feeds Applied Science',
        paragraphs: [
          'Pure sciences discover fundamental laws — how cells divide, how chemicals react, how electricity flows. Applied sciences use those exact discoveries to cure diseases, refine crude oil, design bridges, and grow more food across Nigeria.',
        ],
      },
      {
        heading: 'Good Scientific Attitudes',
        paragraphs: [
          'Real scientists practise **curiosity, honesty in recording results, open-mindedness, patience, and objectivity** — they accept what the experiment actually shows rather than forcing results to match a favourite guess.',
        ],
      },
    ],
    typesList: [
      {name: 'Biology (Life Science)', description: 'Studies living organisms, cells, health, ecology.', example: 'Botany, Zoology, Microbiology.'},
      {name: 'Chemistry (Matter Science)', description: 'Studies composition, structure, and changes of matter.', example: 'Acids, drugs, soaps, fertilisers.'},
      {name: 'Physics (Physical Science)', description: 'Studies forces, motion, energy, light, electricity.', example: 'Solar panels, bridges, radios.'},
      {name: 'Earth & Space Science', description: 'Studies rocks, weather, oceans, and planets.', example: 'Geology, Meteorology, Astronomy.'},
    ],
    characteristics: [
      'Based on **testable evidence**, never superstition or guesswork.',
      'Results must be **repeatable** by other scientists worldwide.',
      'Self-correcting — new evidence can refine or update old theories.',
    ],
    advantages: [
      'Improves healthcare, clean water, food security, transport, communication, and living standards.',
    ],
    disadvantages: [
      'Misused science can produce weapons, industrial pollution, toxic waste, and cybercrime.',
    ],
    table: {
      title: 'Core Science Branches & Careers',
      headers: ['Branch', 'Main Focus', 'Related Careers'],
      rows: [
        ['Biology', 'Living things & health', 'Doctor, nurse, pharmacist, biologist'],
        ['Chemistry', 'Substances & reactions', 'Chemist, petroleum/chemical engineer'],
        ['Physics', 'Energy, forces & waves', 'Pilot, electrical/civil engineer, physicist'],
        ['Earth Science', 'Soil, weather & space', 'Geologist, meteorologist, astronomer'],
      ],
    },
    diagram: {
      title: 'Steps of the Scientific Method',
      ascii:
        '  [1. Observe] --> [2. Ask Question] --> [3. Hypothesis]\n' +
        '                                               |\n' +
        '  [6. Conclusion] <-- [5. Analyse Data] <-- [4. Experiment]',
      description: 'Six-step cyclical chart from careful observation and hypothesis testing to evidence-based conclusion.',
    },
    workedExamples: [
      {
        problem: 'A student notices potted beans near the window grow taller than those in a dark cupboard. Write a clear hypothesis and identify the variable to change.',
        steps: [
          'Observation: Plants near window receive sunlight and grow taller.',
          'Hypothesis: Bean seedlings grow taller when exposed to sunlight than in darkness.',
          'Fair test: Keep soil, pot size, and water identical; change only light exposure.',
        ],
        answer: 'Hypothesis: Sunlight increases bean plant height. Variable changed: Light availability.',
      },
    ],
    keyPoints: [
      'Science studies nature via **observation and experiment**.',
      'Core branches: **Biology, Chemistry, Physics** (plus Earth/Space science).',
      'Scientific method: **Observe → Question → Hypothesise → Experiment → Analyse → Conclude**.',
      'Technology puts scientific discoveries into practical everyday use.',
    ],
    topicSummary: 'Science is evidence-based study of nature spanning Biology, Chemistry, Physics, and Earth sciences. Using the scientific method turns curiosity into reliable discoveries and helpful technology.',
    practiceQuestions: [
      {question: 'Define science.', answer: 'Science is the systematic study of nature through observation, experimentation, and logical reasoning.'},
      {question: 'Name the three main natural science branches taught in Basic Science.', answer: 'Biology, Chemistry, and Physics.'},
      {question: 'What is a hypothesis?', answer: 'An educated, testable prediction proposed to explain an observation.'},
      {question: 'Arrange in order: Experiment, Observe, Conclude, Hypothesise.', answer: 'Observe → Hypothesise → Experiment → Conclude.'},
      {question: 'State two scientific attitudes a good student must develop.', answer: 'Honesty in recording data and curiosity (also objectivity, patience, open-mindedness).'},
      {question: 'Explain the difference between science and technology.', answer: 'Science discovers knowledge about how nature works; technology applies that knowledge to build useful tools and solve problems.'},
    ],
  },
  {
    id: 'jss1-basic-science-t1-s2',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'basic-science',
    order: 3,
    title: 'Safety in the Science Lab',
    summary: 'Essential laboratory safety rules, hazard warning symbols, personal protective gear, safe chemical handling, and emergency first aid.',
    readMinutes: 11,
    notes: [
      'Safety comes **first** in every practical: **follow instructions**, wear **goggles/lab coat**, never run or eat in the lab.',
      'Always **add ACID to WATER** slowly (never water to acid!) to prevent violent splashing.',
      'Know the exact location of the **fire extinguisher, sand bucket, eyewash, and first-aid box**.',
    ],
    introduction:
      'A school science laboratory is one of the most exciting classrooms in Nigeria — where liquids change colour, flames glow bright green, and cells appear under lenses. Because glassware, burners, and strong chemicals sit nearby, obeying **lab safety rules** keeps everyone smiling and unharmed!',
    definitions: [
      {term: 'Corrosive Chemical', meaning: 'Substance (e.g. concentrated acid/alkali) that **burns skin, eyes, and eats metals/cloth**.'},
      {term: 'Flammable Substance', meaning: 'Liquid or gas (e.g. ethanol, petrol) that **catches fire very easily**.'},
      {term: 'Hazard Symbol', meaning: 'Universal warning icon printed on reagent bottles showing the specific danger.'},
    ],
    formulas: [
      {label: 'Acid Dilution Safety Rule', expression: 'Do As You Oughta:  Add  ACID  --->  WATER', notes: 'Pouring water into strong acid boils instantly and **splashes acid into your face**!'},
    ],
    sections: [
      {
        heading: 'Safe Lab Habits Every Student Must Keep',
        paragraphs: [
          'Tie back loose hair and tuck in ties near Bunsen burners. Point the open mouth of any heated test tube **away from yourself and classmates**. Never taste or directly sniff unknown chemicals — gently **waft** fumes with your hand if instructed. Wash hands thoroughly with soap after every practical.',
        ],
      },
      {
        heading: 'What to Do in Common Lab Emergencies',
        paragraphs: [
          'For **acid splashes on skin/eyes**, rinse immediately with **plenty of running clean water** for at least 15 minutes and alert the teacher. For a **small alcohol fire**, smother it with a **damp fire blanket or sand bucket** — never throw water on burning oil/petrol!',
        ],
      },
    ],
    typesList: [
      {name: 'Corrosive (Test tube burning hand)', description: 'Destroys living tissue and metals.', example: 'Conc. H₂SO₄, NaOH pellets.'},
      {name: 'Flammable (Flame icon)', description: 'Ignites easily near sparks or burners.', example: 'Ethanol, methylated spirit, acetone.'},
      {name: 'Toxic (Skull & crossbones)', description: 'Poisonous if swallowed, inhaled, or absorbed.', example: 'Mercury, lead salts, cyanide.'},
      {name: 'Irritant / Harmful (Exclamation)', description: 'Causes rashes, coughing, or eye redness.', example: 'Dilute ammonia, bleach.'},
    ],
    characteristics: [
      'Clean, uncluttered benches dramatically reduce spills and broken glass.',
      'Properly labelled bottles prevent dangerous mix-ups.',
      'Reporting tiny accidents immediately stops small hazards from turning serious.',
    ],
    advantages: [
      'Prevents burns, cuts, poisoning, fires, and permanent eye injuries during experiments.',
    ],
    disadvantages: [
      'Ignoring even one simple rule (like removing goggles) can cause severe lifelong injury.',
    ],
    table: {
      title: 'Lab Hazards & Safe Responses',
      headers: ['Hazard / Accident', 'Immediate Safe Action'],
      rows: [
        ['Acid splash on hand', 'Flush under running cold water for 10–15 min; tell teacher'],
        ['Broken glass beaker', 'Do NOT pick up with bare hands; sweep into sharps bin'],
        ['Clothing catches fire', 'Stop, drop, and roll — wrap with fire blanket'],
        ['Small spirit-lamp spill fire', 'Cover with sand bucket or damp blanket'],
      ],
    },
    diagram: {
      title: 'Safe Way to Heat a Liquid in a Test Tube',
      ascii:
        '       (Test tube angled AWAY from people!)\n' +
        '              /   /\n' +
        '    [Holder]==   /  --> heat gently, move side to side\n' +
        '              \\_/\n' +
        '               ^\n' +
        '             [Flame]  (Safety goggles ON!)',
      description: 'Correct heating posture holding a tilted test tube with tongs/holder pointed away from faces above the flame.',
    },
    workedExamples: [
      {
        problem: 'Spot three safety mistakes: Ada wears open slippers, eats groundnuts beside a beaker of acid, and smells a gas bottle directly with her nose over the rim.',
        steps: [
          'Mistake 1: Open slippers leave feet exposed to glass and acid spills.',
          'Mistake 2: Eating inside the lab risks swallowing toxic chemicals.',
          'Mistake 3: Direct sniffing can damage airways — waft fumes gently instead.',
        ],
        answer: 'Wear closed shoes, never eat/drink in the lab, and waft vapours gently instead of inhaling directly.',
      },
    ],
    keyPoints: [
      'Wear **closed shoes, lab coat, and safety goggles** during experiments.',
      'Never eat, drink, run, or play jokes inside the lab.',
      'Always add **acid to water**, never water to acid.',
      'Point heated test tubes **away from people** and report all spills immediately.',
    ],
    topicSummary: 'Laboratory safety relies on protective gear, universal hazard symbols, disciplined handling (acid into water, wafting fumes, aiming test tubes away), and calm emergency responses.',
    practiceQuestions: [
      {question: 'State four general safety rules in a science laboratory.', answer: 'Wear safety goggles/lab coat, never eat or drink in the lab, never run or play, and always follow the teacher’s instructions.'},
      {question: 'Why must you always add acid to water and never water to acid?', answer: 'Adding water to concentrated acid releases sudden intense heat that causes dangerous boiling and acid splashing.'},
      {question: 'What does a flame hazard symbol on a reagent bottle warn about?', answer: 'The chemical is flammable and easily catches fire near sparks or open flames.'},
      {question: 'What is the safest method for checking the smell of a gas in a test tube?', answer: 'Hold it slightly away and gently waft (fan) a small amount of vapour toward your nose with your hand.'},
      {question: 'Give the first immediate step if a chemical splashes into a classmate’s eye.', answer: 'Rinse the eye continuously with plenty of clean running water (eyewash) and immediately alert the teacher.'},
      {question: 'Why should broken glassware never be picked up with bare hands?', answer: 'Sharp edges cause deep cuts and may be contaminated with harmful chemicals; use a brush and dustpan.'},
    ],
  },
  {
    id: 'jss1-basic-science-t1-s3',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'basic-science',
    order: 4,
    title: 'Characteristics of Living Things',
    summary: 'Mastering the seven life processes (MR NIGER D / MRS GREN), living vs non-living comparisons, and plant vs animal differences.',
    readMinutes: 11,
    notes: [
      'Use **MRS GREN** (or **MR NIGER D**): **Movement, Respiration, Nutrition, Irritability/Sensitivity, Growth, Excretion, Reproduction, Death**.',
      'Something is **living** ONLY if it displays **ALL** life characteristics (a car moves and uses fuel, yet cannot grow or reproduce!).',
      '**Plants** make food by photosynthesis and grow throughout life; **animals** move whole bodies and feed on other organisms.',
    ],
    introduction:
      'A speeding bus burns petrol, moves fast, and puffs exhaust fumes — yet nobody calls a bus alive! Biologists use a strict checklist called **MR NIGER D** to separate living organisms (mango trees, goats, bacteria, humans) from non-living things (stones, rivers, cars).',
    definitions: [
      {term: 'Respiration', meaning: 'Breaking down food inside cells to release **usable energy** (NOT just breathing!).'},
      {term: 'Excretion', meaning: 'Removal of **metabolic waste products** made inside cells (sweat, urine, CO₂).'},
      {term: 'Irritability (Sensitivity)', meaning: 'Ability to **detect and respond to changes (stimuli)** in the environment.'},
      {term: 'Growth', meaning: 'Permanent, irreversible increase in **size, mass, and cell number**.'},
    ],
    formulas: [
      {label: 'Classic Memory Code', expression: 'M-R-N-I-G-E-R-D', notes: 'Movement • Respiration • Nutrition • Irritability • Growth • Excretion • Reproduction • Death.'},
    ],
    sections: [
      {
        heading: 'How Plants Perform All Life Processes',
        paragraphs: [
          'Students often forget that **plants are fully alive**! Plants move slowly (leaves bending toward sunlight), respire day and night, make glucose by **photosynthesis**, respond to touch/light, grow tall, excrete O₂/CO₂/gums, reproduce by seeds, and eventually die.',
        ],
      },
      {
        heading: 'Respiration vs Breathing & Excretion vs Egestion',
        paragraphs: [
          '**Breathing** just moves air into and out of lungs; **respiration** happens inside every cell to release energy. **Excretion** removes chemical cell wastes (urea, CO₂); **egestion** simply passes out undigested food (faeces).',
        ],
      },
    ],
    typesList: [
      {name: 'Autotrophic Nutrition (Plants)', description: 'Manufacture own food using sunlight, water, and CO₂.', example: 'Maize, hibiscus, algae.'},
      {name: 'Heterotrophic Nutrition (Animals)', description: 'Eat plants or other animals for food.', example: 'Goat, eagle, human.'},
      {name: 'Growth (Plants vs Animals)', description: 'Unlimited/apical in plants vs limited/whole-body in animals.', example: 'Baobab grows centuries; adult human stops height growth.'},
    ],
    characteristics: [
      'All living things are built from **cells**.',
      'They maintain **reproduction** to prevent extinction of their species.',
      'Non-living things may show **one or two** traits (e.g., crystals "grow"), never all seven/eight.',
    ],
    advantages: [
      'Clear life criteria help scientists classify newly discovered microscopic organisms and space samples.',
    ],
    disadvantages: [
      'Confusing mechanical movement (fans/cars) with biological life causes common exam errors.',
    ],
    table: {
      title: 'Plants vs Animals Across Life Processes',
      headers: ['Life Process', 'Green Plants', 'Animals'],
      rows: [
        ['Movement', 'Slow bending/growth parts only', 'Fast whole-body locomotion'],
        ['Nutrition', 'Autotrophic (photosynthesis)', 'Heterotrophic (eat food)'],
        ['Irritability', 'Slow response (light/gravity)', 'Fast response (nerves & muscles)'],
        ['Growth', 'Continuous throughout life (tips)', 'Stops at adulthood; all body parts'],
      ],
    },
    diagram: {
      title: 'MR NIGER D Checklist',
      ascii:
        '  M -> Movement         G -> Growth\n' +
        '  R -> Respiration      E -> Excretion\n' +
        '  N -> Nutrition        R -> Reproduction\n' +
        '  I -> Irritability     D -> Death\n' +
        '  [ Living thing = ALL traits | Non-living = Missing traits ]',
      description: 'Quick-reference mnemonic table pairing each letter of MR NIGER D with its core biological characteristic.',
    },
    workedExamples: [
      {
        problem: 'Explain why a motorcycle is NOT a living thing even though it moves, takes in petrol, and releases exhaust smoke.',
        steps: [
          'Movement, fuel intake, and exhaust only resemble three living traits.',
          'A motorcycle has NO cells, cannot grow, cannot sense/respond on its own, and cannot reproduce baby motorcycles.',
        ],
        answer: 'It is non-living because it lacks cells, growth, reproduction, irritability, and true respiration.',
      },
    ],
    keyPoints: [
      'Recall **MR NIGER D**: Movement, Respiration, Nutrition, Irritability, Growth, Excretion, Reproduction, Death.',
      '**Respiration** releases energy from food inside cells (different from breathing).',
      '**Plants** satisfy every life process even without walking.',
      'A living organism must show **all** characteristics — not just movement.',
    ],
    topicSummary: 'Living organisms share all characteristics captured in MR NIGER D, separating plants and animals from non-living machines or minerals that exhibit only superficial traits.',
    practiceQuestions: [
      {question: 'Write out the full meaning of the mnemonic MR NIGER D.', answer: 'Movement, Respiration, Nutrition, Irritability, Growth, Excretion, Reproduction, Death.'},
      {question: 'Distinguish between breathing and respiration.', answer: 'Breathing is taking air in and out of lungs; respiration is the chemical breakdown of food inside cells to release energy.'},
      {question: 'Why is a green mango tree classified as a living thing even though it cannot walk?', answer: 'It shows all life processes including growth, photosynthesis, respiration, slow movement toward light, excretion, and seed reproduction.'},
      {question: 'State two key differences between plant and animal nutrition.', answer: 'Green plants make their own food by photosynthesis (autotrophic), while animals eat ready-made food (heterotrophic).'},
      {question: 'Define irritability (sensitivity) and give one example.', answer: 'Ability to detect and respond to stimuli, e.g., pulling your hand back from a hot pot or Mimosa leaves folding when touched.'},
      {question: 'Why is a crystal growing inside salt water still non-living?', answer: 'It only adds layers externally; it has no cells and cannot respire, feed, sense, excrete, or reproduce.'},
    ],
  },
  {
    id: 'jss1-basic-science-t1-s4',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'basic-science',
    order: 5,
    title: 'Plant & Animal Cell Basics',
    summary: 'The cell as the basic unit of life, viewing cells under a microscope, major organelles, and key differences between plant and animal cells.',
    readMinutes: 12,
    notes: [
      'The **cell** is the smallest **structural and functional unit of life**.',
      'Shared organelles: **Nucleus, Cytoplasm, Cell membrane, Mitochondria**.',
      'Extra parts in **PLANT cells ONLY**: **Cell wall (cellulose), Chloroplasts (chlorophyll), Large central vacuole**.',
    ],
    introduction:
      'Every elephant, yam tuber, mosquito, and human being is built from microscopic living bricks called **cells**! Your own body contains roughly 30 trillion cells working together every second to pump blood, think, digest food, and heal cuts.',
    definitions: [
      {term: 'Cell', meaning: 'Basic structural and functional unit of all **living organisms**.'},
      {term: 'Nucleus', meaning: 'Control centre containing **DNA** that directs all cell activities and division.'},
      {term: 'Chloroplast', meaning: 'Green plant organelle holding **chlorophyll** to trap sunlight for **photosynthesis**.'},
      {term: 'Cell Wall', meaning: 'Tough outer **cellulose** coat giving plant cells rigid box-like strength.'},
    ],
    formulas: [
      {label: 'Levels of Organisation', expression: 'Cell  ->  Tissue  ->  Organ  ->  System  ->  Organism', notes: 'Example: Muscle cell → Muscle tissue → Heart → Circulatory system → Human.'},
    ],
    sections: [
      {
        heading: 'Functions of Key Organelles',
        paragraphs: [
          'The **cell membrane** is a thin selectively permeable skin controlling what enters and exits. **Cytoplasm** is the jelly-like fluid where most chemical reactions take place. **Mitochondria** act as tiny power stations releasing energy through respiration. The **vacuole** stores water, sugars, and salts.',
        ],
      },
      {
        heading: 'Observing Onion & Cheek Cells',
        paragraphs: [
          'Under a school light microscope, stained **onion epidermal cells** look like neat rectangular bricks with thick cell walls. Human **cheek cells** are soft, rounded blobs with no cell wall and no chloroplasts.',
        ],
      },
    ],
    typesList: [
      {name: 'Unicellular Organisms', description: 'Whole organism is just **one cell**.', example: 'Amoeba, Paramecium, yeast, bacteria.'},
      {name: 'Multicellular Organisms', description: 'Built from **many specialised cells**.', example: 'Humans, mangoes, fish, birds.'},
    ],
    characteristics: [
      'Cells are mostly **microscopic** (need a microscope to see clearly).',
      'New cells arise only by **division of existing cells**.',
      'Plant cells have a **fixed rectangular shape**; animal cells have **irregular shapes**.',
    ],
    advantages: [
      'Knowing cell structure unlocks medicine, agriculture, genetics, and fighting infections.',
    ],
    disadvantages: [
      'Uncontrolled abnormal cell division causes diseases such as cancer.',
    ],
    table: {
      title: 'Plant Cell vs Animal Cell Comparison',
      headers: ['Structure / Feature', 'Plant Cell', 'Animal Cell'],
      rows: [
        ['Cell wall (cellulose)', 'Present (rigid)', 'Absent'],
        ['Chloroplasts', 'Present (green parts)', 'Absent'],
        ['Vacuole', 'One large central vacuole', 'Small/temporary or absent'],
        ['Shape', 'Fixed, box-like/rectangular', 'Irregular / flexible'],
        ['Nucleus & membrane', 'Present (pushed to side)', 'Present (near centre)'],
      ],
    },
    diagram: {
      title: 'Plant Cell vs Animal Cell Sketch',
      ascii:
        '   PLANT CELL (Boxy)                 ANIMAL CELL (Rounded)\n' +
        '  +-------------------+               .---------------.\n' +
        '  | [Wall] (o) Chloro |             /   (Nucleus)       \\\n' +
        '  |  +-----------+    |            |     [o]   (mito)    |\n' +
        '  |  |  Vacuole  |    |             \\   cytoplasm       /\n' +
        '  |  +-----------+ (N)|               ' + "'" + '---------------' + "'" + '\n' +
        '  +-------------------+                (No wall / chloro)',
      description: 'Side-by-side labelled ASCII cell diagrams highlighting rigid plant wall, chloroplasts, and central vacuole versus flexible animal cell.',
    },
    workedExamples: [
      {
        problem: 'A student views an unknown cell under a microscope and sees a thick outer wall, green ovals, and one huge central sac. Is it plant or animal?',
        steps: [
          'Thick outer wall = cellulose cell wall (plant feature).',
          'Green ovals = chloroplasts (plant feature).',
          'Huge central sac = large permanent vacuole (plant feature).',
        ],
        answer: 'It is a **plant cell** (likely from a green leaf).',
      },
    ],
    keyPoints: [
      'Cell = basic unit of life; organisation runs **Cell → Tissue → Organ → System → Organism**.',
      '**Nucleus** controls cell; **mitochondria** release energy; **membrane** controls entry/exit.',
      'Only **plant cells** have **cell wall, chloroplasts, and large central vacuole**.',
      'Onion cells look boxy; cheek cells look irregular.',
    ],
    topicSummary: 'All living things are made of cells containing a nucleus, cytoplasm, membrane, and mitochondria. Plant cells additionally possess a rigid cellulose cell wall, chloroplasts for photosynthesis, and a large central vacuole.',
    practiceQuestions: [
      {question: 'State the function of the nucleus in a cell.', answer: 'It controls all cell activities and carries genetic information (DNA) for cell division.'},
      {question: 'Name three structures present in plant cells but absent in animal cells.', answer: 'Cellulose cell wall, chloroplasts, and a large central vacuole.'},
      {question: 'Which organelle is known as the powerhouse of the cell and why?', answer: 'The mitochondrion, because it releases usable energy from food during respiration.'},
      {question: 'What is the role of the cell membrane?', answer: 'It encloses the cell and controls which substances enter and leave.'},
      {question: 'Put in order from simplest to most complex: Organ, Organism, Cell, System, Tissue.', answer: 'Cell → Tissue → Organ → System → Organism.'},
      {question: 'Give one example of a unicellular organism.', answer: 'Amoeba (or Paramecium, bacteria, yeast).'},
    ],
  },
  {
    id: 'jss1-basic-science-t1-s5',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'basic-science',
    order: 6,
    title: 'Puberty & Personal Hygiene',
    summary: 'Physical, emotional, and hormonal changes during adolescence in boys and girls, menstrual hygiene, daily self-care, and body confidence.',
    readMinutes: 11,
    notes: [
      '**Puberty** is the normal biological stage (usually ages **9–16**) when a child’s body matures into an adult capable of reproduction.',
      'Driven by **hormones** (testosterone in boys; oestrogen & progesterone in girls).',
      'Extra sweat and oil glands mean **daily bathing, clean underwear, oral care, and menstrual hygiene** become essential.',
    ],
    introduction:
      'Growing taller overnight, cracking voices, pimples, and new emotions can feel surprising — yet every single adult on Earth walked through **puberty**! Understanding these healthy changes builds confidence and helps you care wisely for your body.',
    definitions: [
      {term: 'Puberty', meaning: 'Stage of **physical and hormonal maturation** transforming a child into a young adult.'},
      {term: 'Adolescence', meaning: 'Broader period of **physical, emotional, and social transition** (roughly ages 10–19).'},
      {term: 'Personal Hygiene', meaning: 'Daily cleanliness habits that **prevent body odour, infections, and skin/dental disease**.'},
    ],
    formulas: [
      {label: 'Daily Hygiene Routine', expression: 'Bathe Twice + Brush Twice + Clean Clothes + Trim Nails', notes: 'Add safe **deodorant**, handwashing, and **clean sanitary pads** changed every 4–6 hours during menstruation.'},
    ],
    sections: [
      {
        heading: 'Changes Shared by Both Boys and Girls',
        paragraphs: [
          'Rapid **growth spurt**, appearance of **pubic and underarm hair**, active sweat glands causing **body odour**, oily skin leading to **acne (pimples)**, and stronger emotional swings or desire for independence are completely normal for everyone.',
        ],
      },
      {
        heading: 'Healthy Menstrual & Skin Care',
        paragraphs: [
          'Girls should track menstrual cycles calmly, change disposable/reusable **sanitary pads every 4–6 hours**, wash gently with clean water (avoid harsh scented soaps inside), and eat iron-rich foods (beans, leafy greens, meat). Never squeeze pimples with dirty fingers — it spreads bacteria and scars the skin!',
        ],
      },
    ],
    typesList: [
      {name: 'Changes Mainly in Boys', description: 'Voice deepens, shoulders broaden, facial/chest hair grows, wet dreams may occur.', example: 'Driven mainly by testosterone.'},
      {name: 'Changes Mainly in Girls', description: 'Breasts develop, hips widen, menstruation begins.', example: 'Driven mainly by oestrogen.'},
      {name: 'Emotional Changes', description: 'Mood swings, sensitivity, forming identity and friendships.', example: 'Best handled with trusted adults, sport, and rest.'},
    ],
    characteristics: [
      'Everyone starts puberty at their **own natural timetable** — no two classmates develop identically.',
      'Acne is caused by hormones & oil, **not** by being "dirty".',
      'Balanced diet, sleep (8–9 h), and exercise support healthy teenage growth.',
    ],
    advantages: [
      'Good personal hygiene stops rashes, tooth decay, ear/eye infections, and social embarrassment.',
    ],
    disadvantages: [
      'Poor hygiene leads to fungal infections (ringworm), toothache, foul odour, and low self-esteem.',
    ],
    table: {
      title: 'Summary of Puberty Changes',
      headers: ['Area', 'Boys', 'Girls', 'Both'],
      rows: [
        ['Voice / Face', 'Voice breaks/deepens; beard starts', 'Voice matures slightly', 'Oily skin / pimples'],
        ['Body shape', 'Broad shoulders, taller muscles', 'Wider hips, breasts develop', 'Rapid growth spurt'],
        ['Hair / Sweat', 'Chest & leg hair', 'Fine hair increase', 'Underarm & pubic hair, odour'],
        ['Reproductive', 'Sperm production begins', 'Menstruation begins', 'Emotional changes'],
      ],
    },
    diagram: {
      title: 'Personal Hygiene Checklist Cycle',
      ascii:
        '   [ Morning ] --> Brush teeth + Bathe + Clean underwear/uniform\n' +
        '        ^\n' +
        '        |          (During day: wash hands after toilet & before food)\n' +
        '   [ Evening ] <-- Brush teeth + Bathe + Trim nails weekly + Sleep 8h',
      description: 'Daily hygiene cycle linking morning, daytime, and evening habits for healthy adolescent self-care.',
    },
    workedExamples: [
      {
        problem: 'A 12-year-old boy worries because his classmate is already taller with a deeper voice. Give supportive, scientific advice.',
        steps: [
          'Puberty starts at different ages (anywhere between 9 and 16 years) due to genetics and nutrition.',
          'Encourage sleep, balanced diet, and patience — every healthy body matures at its own pace.',
        ],
        answer: 'Reassure him that puberty timelines vary naturally; height and voice changes will come in time.',
      },
    ],
    keyPoints: [
      '**Puberty** is a healthy hormone-driven transition (ages ~9–16).',
      'Everyone develops on their **own timetable** — never mock classmates.',
      'Daily **bathing, brushing twice, clean clothes, handwashing**, and **pad changes** prevent infections.',
      'Do not squeeze pimples; seek trusted parents/teachers/nurses for guidance.',
    ],
    topicSummary: 'Puberty brings normal hormonal, physical, and emotional changes as children mature into adults. Consistent personal hygiene — daily bathing, oral care, clean clothing, and menstrual hygiene — protects health and confidence.',
    practiceQuestions: [
      {question: 'Define puberty.', answer: 'Puberty is the natural stage of physical and hormonal changes during which a child’s body matures into an adult.'},
      {question: 'List two puberty changes unique to boys and two unique to girls.', answer: 'Boys: deepening voice, broadening shoulders/facial hair. Girls: breast development, start of menstruation/widening hips.'},
      {question: 'Mention three changes experienced by BOTH boys and girls during puberty.', answer: 'Growth spurt, underarm/pubic hair growth, and increased sweat/oil causing body odour or pimples.'},
      {question: 'Why should adolescents bathe daily and change underwear every day?', answer: 'Active sweat glands promote bacteria and fungal growth; daily washing and fresh clothes prevent odour and skin infections.'},
      {question: 'State two safe menstrual hygiene practices.', answer: 'Change sanitary pads every 4–6 hours and dispose of used pads safely wrapped in a bin (plus wash hands after).'},
      {question: 'Why should you avoid squeezing facial pimples?', answer: 'Squeezing pushes bacteria deeper, spreading infection and leaving permanent scars.'},
    ],
  },
  {
    id: 'jss1-basic-science-t1-s6',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'basic-science',
    order: 7,
    title: 'Balanced Diet & Food Classes',
    summary: 'Six essential food nutrients, Nigerian food examples, functions, deficiency diseases (kwashiorkor, scurvy, rickets, anaemia), and meal planning.',
    readMinutes: 12,
    notes: [
      'A **balanced diet** supplies all **six classes of food** (plus **water** & **roughage**) in the **right proportions**.',
      'Energy foods: **Carbohydrates & Fats**; Body-building: **Proteins**; Protective: **Vitamins & Minerals**.',
      'Deficiency causes diseases: low protein → **kwashiorkor**; low iron → **anaemia**; low Vit C → **scurvy**; low Vit D → **rickets**.',
    ],
    introduction:
      'Eating three huge plates of plain white rice every day fills your stomach, yet leaves your body starving for protein, iron, and vitamins! Building a true **balanced Nigerian plate** — like rice, beans, fish, spinach (efo), palm oil, and an orange — fuels brainpower, strong bones, and disease defence.',
    definitions: [
      {term: 'Balanced Diet', meaning: 'Daily meal plan containing **all essential nutrients in proper proportions** for age, health, and activity.'},
      {term: 'Malnutrition', meaning: 'Health problem from eating **too little, too much, or an unbalanced mix** of nutrients.'},
      {term: 'Roughage (Fibre)', meaning: 'Indigestible plant material preventing **constipation** by keeping bowels moving smoothly.'},
    ],
    formulas: [
      {label: 'Healthy Plate Rule', expression: 'Half Veggies/Fruits  +  Quarter Carbs  +  Quarter Protein  +  Clean Water', notes: 'Simple practical guide for balanced school lunches and family dinners!'},
    ],
    sections: [
      {
        heading: 'Functions of the Six Classes of Food',
        paragraphs: [
          '**Carbohydrates** (yam, cassava/garri, rice, maize) give quick energy. **Proteins** (beans, eggs, fish, meat, groundnuts, soya) build and repair tissues. **Fats & Oils** (palm oil, groundnut oil, avocado) store energy and insulate organs. **Vitamins & Minerals** regulate immunity, vision, blood, and bones. **Water** transports nutrients and cools the body via sweat.',
        ],
      },
      {
        heading: 'Preventing Common Deficiency Diseases',
        paragraphs: [
          'Lack of **protein** in young children leads to **kwashiorkor** (swollen belly, reddish thin hair). Shortage of **Vitamin A** causes **night blindness**; **Vitamin C** prevents **scurvy** (bleeding gums); **Vitamin D/calcium** prevents **rickets** (bowed soft legs); **iron** prevents **anaemia** (fatigue, pale palms); **iodine** prevents **goitre** (swollen neck).',
        ],
      },
    ],
    typesList: [
      {name: 'Energy-Giving Foods', description: 'Carbohydrates and Fats/Oils.', example: 'Plantain, yam, bread, butter.'},
      {name: 'Body-Building Foods', description: 'Proteins rich in amino acids.', example: 'Moi-moi, egg, mackerel, chicken, milk.'},
      {name: 'Protective Foods', description: 'Vitamins, Minerals, Water & Fibre.', example: 'Oranges, ugu/spinach, tomatoes, carrots.'},
    ],
    characteristics: [
      'Needs vary with **age, sex, growth, pregnancy, and physical workload**.',
      'Drink **clean potable water** daily (about 6–8 glasses).',
      'Local Nigerian foods easily provide a complete balanced diet without expensive imports.',
    ],
    advantages: [
      'Supports sharp memory, strong immunity, healthy height/weight, and rapid wound healing.',
    ],
    disadvantages: [
      'Excess sugary drinks and junk fats promote **obesity, tooth decay, and diabetes**.',
    ],
    table: {
      title: 'Six Food Classes & Deficiency Diseases',
      headers: ['Nutrient', 'Nigerian Food Sources', 'Main Role', 'Deficiency Disease'],
      rows: [
        ['Carbohydrates', 'Yam, rice, garri, maize', 'Quick energy', 'Weakness / marasmus (total starvation)'],
        ['Proteins', 'Beans, fish, eggs, groundnuts', 'Growth & tissue repair', 'Kwashiorkor'],
        ['Fats & Oils', 'Palm oil, groundnuts, butter', 'Energy store & warmth', 'Dry skin, low energy'],
        ['Vitamins (A, C, D)', 'Carrots, oranges, sunlight/milk', 'Immunity, sight, bones', 'Night blindness (A), Scurvy (C), Rickets (D)'],
        ['Minerals (Fe, I, Ca)', 'Liver/spinach, iodised salt, milk', 'Blood, thyroid, bones', 'Anaemia (Fe), Goitre (I), Weak bones (Ca)'],
        ['Water', 'Clean drinking water, soups', 'Digestion, transport, cooling', 'Dehydration'],
      ],
    },
    diagram: {
      title: 'Balanced Nigerian Meal Plate',
      ascii:
        '            .-------------------.\n' +
        '          /  FRUITS & |  CARBS    \\\n' +
        '         |   VEGGIES  | (Rice/Yam) |\n' +
        '         |  (Ugu, Or- |------------|\n' +
        '         |   ange)    |  PROTEIN   |\n' +
        '          \\   50%     | (Beans/Fish)\n' +
        '            ' + "'" + '-------------------' + "'" + '   + Clean Water!',
      description: 'Visual plate model balancing half vegetables/fruits with quarter carbohydrates and quarter protein alongside water.',
    },
    workedExamples: [
      {
        problem: 'A pupil eats only white bread and soft drink for breakfast, garri and oil for lunch, and plain noodles for dinner. Which food classes are seriously lacking and what problems may arise?',
        steps: [
          'Menu is overloaded with carbohydrates and refined sugar.',
          'Lacking: proteins (beans/egg/fish), vitamins/minerals (fruits/leafy greens), and roughage.',
          'Risk: slow growth, fatigue, bleeding gums (scurvy), anaemia, constipation, tooth decay.',
        ],
        answer: 'Lacks protein, vitamins, minerals, and fibre; add eggs/beans, leafy greens, and fresh fruit.',
      },
    ],
    keyPoints: [
      'Balanced diet = **all 6 food classes in right proportions** (plus fibre).',
      '**Carbs/fats** = energy; **proteins** = growth/repair; **vitamins/minerals** = protection.',
      'Key pairs: Protein→**kwashiorkor**, Iron→**anaemia**, Vit C→**scurvy**, Vit D→**rickets**, Iodine→**goitre**.',
      'Overeating sugar/fat causes **obesity** and **tooth decay**.',
    ],
    topicSummary: 'A balanced diet combines carbohydrates, proteins, fats, vitamins, minerals, water, and roughage in proper proportions to fuel growth, energy, and immunity while preventing deficiency diseases like kwashiorkor, anaemia, scurvy, and rickets.',
    practiceQuestions: [
      {question: 'Define a balanced diet.', answer: 'A meal plan containing all essential classes of food in the correct proportions needed for good health.'},
      {question: 'List the six main classes of food.', answer: 'Carbohydrates, proteins, fats and oils, vitamins, minerals, and water.'},
      {question: 'Name the deficiency disease caused by lack of (a) iron, (b) Vitamin C, (c) protein.', answer: '(a) Anaemia, (b) Scurvy, (c) Kwashiorkor.'},
      {question: 'Why is roughage (dietary fibre) important in our meals?', answer: 'It adds bulk to food waste, aiding bowel movement and preventing constipation.'},
      {question: 'Plan one balanced Nigerian lunch using local foods.', answer: 'Jollof rice (carbohydrate + oil), beans/moi-moi (protein), stewed spinach/ugu (vitamins/minerals/fibre), and orange + clean water.'},
      {question: 'Explain the term malnutrition.', answer: 'A condition resulting from eating too little, too much, or an unbalanced proportion of nutrients.'},
    ],
  },
  {
    id: 'jss1-basic-science-t1-s7',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'basic-science',
    order: 8,
    title: 'Environmental Pollution Overview',
    summary: 'Air, water, land, and noise pollution causes, harmful effects on health and ecosystems, and practical community control measures.',
    readMinutes: 12,
    notes: [
      '**Environmental pollution** is the release of **harmful substances or energy** into air, water, or land in amounts that harm life.',
      'Four major types: **Air, Water, Land/Soil, and Noise pollution**.',
      'Control uses the **3Rs**: **Reduce, Reuse, Recycle** — plus clean energy and proper waste disposal.',
    ],
    introduction:
      'Thick black smoke from roadside generators, plastic sachets clogging gutters after rainfall, and deafening midnight loudspeakers all share one name: **pollution**. Every citizen plays a vital role in keeping Nigeria’s air fresh, rivers clear, and streets clean!',
    definitions: [
      {term: 'Pollution', meaning: 'Contamination of the environment by **harmful wastes (pollutants)** that damage living things.'},
      {term: 'Pollutant', meaning: 'Any harmful substance/agent causing pollution (e.g. **CO, sewage, plastics, oil spills, loud noise**).'},
      {term: 'Biodegradable Waste', meaning: 'Waste that **rots naturally** by microbes (food peels, leaves, paper) — unlike plastic!'},
    ],
    formulas: [
      {label: 'Waste Hierarchy (3Rs)', expression: 'REDUCE  >  REUSE  >  RECYCLE', notes: 'Best way to stop plastic pollution is **creating less waste** in the first place!'},
    ],
    sections: [
      {
        heading: 'Local Impacts of Oil Spills & Open Burning',
        paragraphs: [
          'In the **Niger Delta**, crude oil spills kill fish, contaminate drinking water, and destroy farmland. In busy cities, burning refuse heaps releases **toxic dioxins and smoke** triggering asthma, coughing, and acid rain.',
        ],
      },
      {
        heading: 'Preventing Waterborne Disease & Flooding',
        paragraphs: [
          'Dumping nylon bags and bottles inside drainages blocks storm water, causing severe **urban flooding** and breeding mosquitoes (malaria). Treating sewage and using covered refuse bins protects entire neighbourhoods.',
        ],
      },
    ],
    typesList: [
      {name: 'Air Pollution', description: 'Exhaust fumes, bush burning, factory smoke, generator CO.', example: 'Causes asthma, eye irritation, global warming.'},
      {name: 'Water Pollution', description: 'Sewage, oil spills, pesticides, detergents, refuse.', example: 'Causes cholera, typhoid, dead fish.'},
      {name: 'Land / Soil Pollution', description: 'Plastics, e-waste, open defecation, chemical dumps.', example: 'Poisons crops and clogs drainages.'},
      {name: 'Noise Pollution', description: 'Excess loud horns, generators, loud music.', example: 'Damages hearing and disrupts sleep.'},
    ],
    characteristics: [
      'Pollution crosses borders — river waste travels downstream to other states.',
      'Plastics take **hundreds of years** to break down naturally.',
      'Prevention is far cheaper than cleaning polluted rivers or treating chronic lung disease.',
    ],
    advantages: [
      'Strict anti-pollution habits create cleaner neighbourhoods, healthier lungs, and thriving fish/crops.',
    ],
    disadvantages: [
      'Causes respiratory illness, waterborne epidemics, climate change, biodiversity loss, and ugly flooded streets.',
    ],
    table: {
      title: 'Four Types of Pollution at a Glance',
      headers: ['Type', 'Major Sources', 'Key Effects', 'Control Measure'],
      rows: [
        ['Air', 'Vehicle exhaust, bush burning, generators', 'Asthma, smog, CO poisoning', 'Solar power, tuned engines, tree planting'],
        ['Water', 'Sewage, oil spills, refuse in rivers', 'Cholera, typhoid, fish death', 'Water treatment, stop dumping in rivers'],
        ['Land', 'Plastics, chemical waste, litter', 'Poor crop yield, flooded gutters', '3Rs, compost, covered waste bins'],
        ['Noise', 'Siren horns, loud music, grinding mills', 'Hearing loss, stress, insomnia', 'Soundproofing, noise limits'],
      ],
    },
    diagram: {
      title: 'How Pollution Moves Through Our Environment',
      ascii:
        '  Smoke/CO ---> [ AIR ] --- Acid rain ---+\n' +
        '                                         v\n' +
        '  Plastics ---> [ LAND ] -- Runoff --> [ WATER ] --> Harms fish & humans\n' +
        '  (Remember: Reduce -> Reuse -> Recycle + Plant Trees!)',
      description: 'Interconnection flow showing how air smoke, land plastics, and runoff contaminate shared water bodies and harm living organisms.',
    },
    workedExamples: [
      {
        problem: 'Explain two ways students can personally reduce plastic water-sachet pollution in school.',
        steps: [
          '1. Carry a reusable water bottle filled with clean water instead of buying single-use sachets.',
          '2. Drop any unavoidable plastic into recycling collection bins — never inside gutters or field grass.',
        ],
        answer: 'Use reusable bottles (Reduce/Reuse) and sort plastics into recycling bins (Recycle).',
      },
    ],
    keyPoints: [
      'Pollution = release of harmful **pollutants** into air, water, land, or soundscape.',
      'Four types: **Air, Water, Land, Noise**.',
      '**Biodegradable** wastes decay naturally; **plastics** persist for centuries.',
      'Apply the **3Rs (Reduce, Reuse, Recycle)**, plant trees, and keep drainages clear.',
    ],
    topicSummary: 'Environmental pollution contaminates air, water, and land with smoke, sewage, oil, plastics, and excessive noise. Applying the 3Rs, clean energy, waste treatment, and tree planting protects public health and ecosystems.',
    practiceQuestions: [
      {question: 'Define environmental pollution.', answer: 'The release of harmful substances or energy into the environment in quantities that damage living organisms and natural resources.'},
      {question: 'Name the four major types of pollution.', answer: 'Air pollution, water pollution, land (soil) pollution, and noise pollution.'},
      {question: 'Give two health hazards caused by air pollution.', answer: 'Asthma/breathing difficulties and carbon monoxide poisoning (also eye/throat irritation).'},
      {question: 'Distinguish between biodegradable and non-biodegradable waste with one example each.', answer: 'Biodegradable waste rots naturally (e.g., banana peels); non-biodegradable waste does not decay easily (e.g., plastic bottles).'},
      {question: 'State the 3Rs of waste management.', answer: 'Reduce, Reuse, and Recycle.'},
      {question: 'How does throwing nylon sachets into street gutters lead to malaria?', answer: 'Blocked gutters trap stagnant rainwater where mosquitoes lay eggs and breed.'},
    ],
  },
];
