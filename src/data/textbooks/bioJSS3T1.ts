import type {LessonTopic} from '../../types';

export const BIO_JSS3_T1_TOPICS: LessonTopic[] = [
  {
    id: 'jss3-biology-t1-s1',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'biology',
    order: 2,
    title: 'Cell Structure, Division & Growth',
    summary: 'Contrast plant and animal organelles, distinguish mitosis (growth/repair) from meiosis (gametes), and link cell division to organism growth.',
    readMinutes: 12,
    notes: [
      'The cell is the basic structural and functional unit of all living organisms.',
      'Plant cells uniquely have a cellulose cell wall, chloroplasts, and a large central vacuole (absent in animal cells).',
      'Mitosis produces TWO genetically identical diploid (2n) daughter cells for growth and tissue repair.',
      'Meiosis produces FOUR genetically distinct haploid (n) gametes (sperm/eggs) for sexual reproduction.',
      'Multicellular growth combines cell division + cell enlargement + cell differentiation.',
    ],
    introduction:
      'Every human begins life as a single microscopic fertilised egg—yet grows into trillions of specialised skin, bone, blood, and nerve cells! Organelles run each cell like a miniature factory while mitosis and meiosis pass DNA accurately to new generations of cells.',
    definitions: [
      { term: 'Organelle', meaning: 'A specialised internal cell structure carrying out a specific task (e.g., nucleus, mitochondrion, chloroplast).' },
      { term: 'Mitosis', meaning: 'Cell division forming two genetically identical diploid daughter cells for growth and repair.' },
      { term: 'Meiosis', meaning: 'Reduction division forming four haploid gametes with half the chromosome number (n).' },
      { term: 'Differentiation', meaning: 'The process by which young cells specialise into distinct shapes and roles (e.g., red blood cells, root hair cells).' },
    ],
    formulas: [
      { label: 'Human chromosome count', expression: 'Body cell (2n) = 46  |  Gamete (n) = 23', notes: 'Fertilisation restores diploid 23 + 23 = 46!' },
    ],
    sections: [
      {
        heading: 'Core Organelles & Specialised Jobs',
        paragraphs: [
          'The **nucleus** controls activities and stores DNA chromosomes. **Mitochondria** perform aerobic respiration releasing ATP energy. **Ribosomes** build proteins. The **cell membrane** controls what enters and exits selectively. In plants, **chloroplasts** capture sunlight for photosynthesis and the rigid **cellulose cell wall** prevents bursting in fresh water.'
        ],
      },
      {
        heading: 'Mitosis vs Meiosis at a Glance',
        paragraphs: [
          'A cut finger heals cleanly because skin cells divide by **mitosis**, making exact copies. By contrast, testes and ovaries run **meiosis** so sperm and egg cells carry only 23 chromosomes—preventing chromosome numbers from doubling every generation!'
        ],
      },
    ],
    typesList: [
      { name: 'Mitosis', description: '1 division → 2 identical diploid (2n) cells.', example: 'Bone growth, skin wound healing' },
      { name: 'Meiosis', description: '2 divisions → 4 unique haploid (n) gametes.', example: 'Formation of pollen, ova, and sperm' },
      { name: 'Plant-Only Structures', description: 'Cell wall, chloroplasts, large permanent vacuole.', example: 'Leaf palisade cell' },
    ],
    characteristics: [
      'Nucleus holds DNA genetic instructions.',
      'Mitochondria = powerhouse of BOTH plant and animal cells.',
      'Mitosis keeps chromosome count constant (46 → 46).',
      'Meiosis halves chromosome count (46 → 23) and creates variation.',
    ],
    advantages: [
      'Mitosis enables safe healing and asexual cloning; meiosis powers genetic diversity.',
    ],
    disadvantages: [
      'Uncontrolled rapid mitosis causes tumours and cancer.',
    ],
    table: {
      title: 'Mitosis vs Meiosis',
      headers: ['Feature', 'Mitosis', 'Meiosis'],
      rows: [
        ['Where it occurs', 'Body (somatic) cells', 'Reproductive organs (gonads)'],
        ['Number of daughter cells', '2', '4'],
        ['Chromosome number', 'Same (diploid, 2n)', 'Halved (haploid, n)'],
        ['Genetic identity', 'Identical copies', 'Varied (unique)'],
        ['Purpose', 'Growth & tissue repair', 'Gamete production'],
      ],
    },
    diagram: {
      title: 'Mitosis vs Meiosis Output',
      ascii:
`   MITOSIS:   (2n)  --->  (2n)  (2n)             [2 identical]
   MEIOSIS:   (2n)  --->  (n) (n) (n) (n)        [4 varied gametes]`,
      description: 'Mitosis duplicates body cells faithfully, whereas meiosis halves chromosomes across four genetically varied gametes.',
    },
    workedExamples: [
      {
        problem: 'A maize root cell has 20 chromosomes (2n = 20). How many chromosomes are inside (a) a leaf cell after mitosis and (b) a pollen grain after meiosis?',
        steps: ['Mitosis preserves 2n = 20; meiosis halves to n = 10.'],
        answer: '(a) 20 chromosomes; (b) 10 chromosomes.',
      },
      {
        problem: 'Give three differences between a typical plant cell and an animal cell.',
        steps: ['List wall, chloroplast, and vacuole differences.'],
        answer: 'Plant cells have a cellulose cell wall, chloroplasts, and a large central vacuole; animal cells lack cell walls/chloroplasts and have only tiny temporary vacuoles.',
      },
      {
        problem: 'Why do muscle cells pack far more mitochondria than fat-storage cells?',
        steps: ['Muscles contract vigorously and need massive ATP energy continuously.'],
        answer: 'Muscles need huge continuous ATP energy supplied by aerobic respiration inside mitochondria.',
      },
    ],
    keyPoints: [
      'Plant-only organelles: cell wall, chloroplasts, large central vacuole.',
      'Mitosis = 2 identical 2n cells (growth/repair).',
      'Meiosis = 4 varied n gametes (sexual reproduction).',
    ],
    topicSummary: 'Cells organise life through specialised organelles, while mitosis drives accurate growth/repair and meiosis halves chromosomes to form varied gametes for reproduction.',
    practiceQuestions: [
      { question: 'Name three structures present in plant cells but absent in animal cells.', answer: 'Cellulose cell wall, chloroplasts, and a large permanent central vacuole.' },
      { question: 'What is the function of (a) mitochondria and (b) ribosomes?', answer: '(a) Aerobic respiration releasing ATP energy; (b) Protein synthesis.' },
      { question: 'State three differences between mitosis and meiosis.', answer: 'Mitosis makes 2 identical diploid cells for growth/repair; meiosis makes 4 varied haploid gametes for sexual reproduction.' },
      { question: 'How many chromosomes are inside a normal human sperm cell?', answer: '23 (haploid, n).' },
      { question: 'What happens if body cells divide uncontrollably by mitosis?', answer: 'Abnormal cell masses (tumours/cancer) form.' },
      { question: 'Define cell differentiation.', answer: 'The specialisation of unspecialised cells into distinct structures for specific functions.' },
    ],
  },
  {
    id: 'jss3-biology-t1-s2',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'biology',
    order: 3,
    title: 'Nutrition, Digestion & Enzymes Review',
    summary: 'Review balanced diet classes, digestive enzymes (amylase, protease, lipase), villi absorption, and classic food tests.',
    readMinutes: 12,
    notes: [
      'Enzymes are biological protein catalysts that speed up digestion without being used up.',
      'Amylase (mouth/pancreas): starch → maltose/glucose; Protease/pepsin/trypsin (stomach/duodenum): proteins → amino acids; Lipase: fats → fatty acids + glycerol.',
      'Bile (made in liver, stored in gall bladder) EMULSIFIES fats physically — it contains NO enzymes!',
      'Most digestion and absorption happen in the small intestine via finger-like VILLI (huge surface area, thin wall, rich capillaries).',
      'Food tests: Starch → iodine (blue-black); Reducing sugar → Benedict’s + heat (brick-red); Protein → Biuret (violet); Fat → translucent grease spot.',
    ],
    introduction:
      'A plate of pounded yam, egusi soup, and fish cannot pass straight into your bloodstream! Chemical enzymes chop large insoluble food molecules into tiny soluble nutrients absorbed cleanly through millions of tiny villi lining your small intestine.',
    definitions: [
      { term: 'Enzyme', meaning: 'A biological catalyst made of protein that speeds up chemical reactions at body temperature (≈ 37 °C).' },
      { term: 'Emulsification', meaning: 'Physical breaking of large fat globules into tiny droplets by bile to increase surface area for lipase.' },
      { term: 'Peristalsis', meaning: 'Rhythmic wave-like muscular contractions squeezing food along the gullet and intestines.' },
      { term: 'Villus', meaning: 'Tiny finger-like fold inside the small intestine specialised for rapid nutrient absorption.' },
    ],
    formulas: [
      { label: 'Enzyme lock-and-key breakdown', expression: 'Starch → glucose | Protein → amino acids | Fat → fatty acids + glycerol', notes: 'Extreme heat (> 50 °C) permanently DENATURES enzymes!' },
    ],
    sections: [
      {
        heading: 'Digestive Organs & Exact Roles',
        paragraphs: [
          'The **mouth** chews and starts starch digestion (salivary amylase). The **stomach** adds hydrochloric acid (kills germs, activates pepsin) to start protein digestion. The **liver** produces bile stored in the **gall bladder** to neutralise acid and emulsify fats. The **pancreas** releases all three major enzymes into the duodenum, and the **small intestine (ileum)** absorbs soluble nutrients into blood/lacteals. The **large intestine** reabsorbs water.'
        ],
      },
    ],
    typesList: [
      { name: 'Amylase (Carbohydrase)', description: 'Breaks down starch → maltose/glucose.', example: 'Mouth (saliva) & small intestine' },
      { name: 'Protease (Pepsin/Trypsin)', description: 'Breaks down proteins → amino acids.', example: 'Stomach (acidic) & duodenum (alkaline)' },
      { name: 'Lipase', description: 'Breaks down lipids/fats → fatty acids + glycerol.', example: 'Small intestine (duodenum)' },
    ],
    characteristics: [
      'Enzymes work best at optimum temperature (~37 °C) and specific pH.',
      'High fever/boiling denatures active sites permanently.',
      'Bile is NOT an enzyme—it emulsifies physically.',
    ],
    advantages: [
      'Villi maximise absorption surface area for rapid energy supply.',
    ],
    disadvantages: [
      'Vitamin/mineral deficiencies cause rickets (Vit D), scurvy (Vit C), goitre (iodine), anaemia (iron).',
    ],
    table: {
      title: 'Standard Laboratory Food Tests',
      headers: ['Nutrient', 'Reagent / Test', 'Positive Result'],
      rows: [
        ['Starch', 'Iodine solution', 'Blue-black colour'],
        ['Reducing sugar (glucose)', 'Benedict’s solution + HEAT', 'Green → orange → brick-red'],
        ['Protein', 'Biuret (NaOH + CuSO₄)', 'Purple / violet colour'],
        ['Fats & oils', 'Filter paper rubbing', 'Translucent grease mark'],
      ],
    },
    diagram: {
      title: 'Cross-Section of a Small-Intestine Villus',
      ascii:
`       /\\   Thin 1-cell epithelium
      /||\\  (Capillaries absorb glucose & amino acids!)
     / || \\ (Central lacteal absorbs fatty acids & glycerol!)`,
      description: 'Folded villi create massive surface area with a short diffusion path straight into blood capillaries and lacteals.',
    },
    workedExamples: [
      {
        problem: 'A student boils saliva and mixes it with starch solution, then adds iodine. Predict the colour and explain why.',
        steps: ['Boiling permanently denatures salivary amylase so starch is NOT digested.'],
        answer: 'Blue-black (starch remains intact because boiling denatured the enzyme).',
      },
      {
        problem: 'Where is bile made, where is it stored, and what is its exact job?',
        steps: ['Made in liver, stored in gall bladder, emulsifies fats physically.'],
        answer: 'Made in the liver, stored in the gall bladder; emulsifies fats into tiny droplets and neutralises stomach acid.',
      },
      {
        problem: 'Which vitamin deficiency causes (a) bleeding gums/scurvy and (b) weak bowed legs/rickets?',
        steps: ['Match classic deficiency diseases.'],
        answer: '(a) Vitamin C; (b) Vitamin D (and calcium).',
      },
    ],
    keyPoints: [
      'Amylase → starch; Protease → protein; Lipase → fat.',
      'Bile emulsifies physically (NO enzyme!).',
      'Iodine = blue-black; Benedict’s + heat = brick-red; Biuret = violet.',
      'Villi absorb digested nutrients into blood and lacteals.',
    ],
    topicSummary: 'Digestive enzymes and bile dismantle complex food into soluble nutrients absorbed efficiently across intestinal villi, verified cleanly by standard lab food tests.',
    practiceQuestions: [
      { question: 'Name the final soluble end-products of digesting starch, protein, and fats.', answer: 'Glucose (simple sugars), amino acids, and fatty acids + glycerol.' },
      { question: 'Why is bile NOT classified as a digestive enzyme?', answer: 'Because it breaks fats physically into tiny droplets (emulsification) rather than chemically digesting them.' },
      { question: 'Give two functions of hydrochloric acid in the stomach.', answer: 'Kills swallowed bacteria and creates the acidic pH needed by pepsin.' },
      { question: 'State the reagent and positive colour change for testing starch.', answer: 'Iodine solution turns brown to blue-black.' },
      { question: 'List two adaptations of villi for fast absorption.', answer: 'Very large surface area, thin one-cell-thick lining, and rich network of blood capillaries.' },
      { question: 'What happens to a human enzyme when heated to 80 °C?', answer: 'It denatures permanently (loses its active-site shape) and stops working.' },
    ],
  },
  {
    id: 'jss3-biology-t1-s3',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'biology',
    order: 4,
    title: 'Cellular Respiration (Aerobic/Anaerobic)',
    summary: 'Contrast breathing with cellular respiration, write aerobic and anaerobic word/chemical equations, and explain oxygen debt and yeast fermentation.',
    readMinutes: 11,
    notes: [
      'Breathing is mechanical gas exchange in lungs; Cellular respiration is the chemical breakdown of glucose inside cells to release ATP energy!',
      'Aerobic respiration (with O₂, in mitochondria): C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + LOTS of ATP energy.',
      'Anaerobic respiration in muscles (no O₂): Glucose → Lactic acid + small ATP (causes cramps/fatigue!).',
      'Anaerobic respiration in yeast (fermentation): Glucose → Ethanol + CO₂ + small ATP (baking bread & brewing!).',
    ],
    introduction:
      'Every sprint down the football pitch demands instant energy released inside your muscle mitochondria! Cellular respiration unlocks energy trapped in glucose—efficiently when oxygen is plentiful, or urgently via anaerobic breakdown when muscles outrun oxygen supply.',
    definitions: [
      { term: 'Aerobic Respiration', meaning: 'Complete breakdown of glucose using oxygen inside mitochondria to release large amounts of ATP energy.' },
      { term: 'Anaerobic Respiration', meaning: 'Incomplete breakdown of glucose WITHOUT oxygen, releasing far less energy plus lactic acid or ethanol.' },
      { term: 'Oxygen Debt', meaning: 'The extra oxygen needed after intense sprinting to break down built-up lactic acid in the liver.' },
      { term: 'Fermentation', meaning: 'Anaerobic breakdown of sugar by yeast or bacteria into ethanol and CO₂ (or lactic acid).' },
    ],
    formulas: [
      { label: 'Aerobic equation', expression: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy (ATP)', notes: 'Exact opposite of photosynthesis equation!' },
      { label: 'Anaerobic (yeast)', expression: 'Glucose → Ethanol + Carbon dioxide + small energy', notes: 'CO₂ makes bread dough rise!' },
    ],
    sections: [
      {
        heading: 'Why You Keep Panting After a Sprint',
        paragraphs: [
          'During a 100 m sprint, muscles consume energy faster than lungs and heart can deliver oxygen. They switch briefly to anaerobic respiration, forming lactic acid that causes burning fatigue. After crossing the line, heavy panting continues to repay the **oxygen debt**, oxidising lactic acid harmlessly inside the liver.'
        ],
      },
    ],
    typesList: [
      { name: 'Aerobic', description: 'Needs O₂; high ATP; makes CO₂ + H₂O.', example: 'Normal jogging, studying, resting metabolism' },
      { name: 'Anaerobic (Muscle)', description: 'No O₂; low ATP; makes lactic acid.', example: '100 m sprint finishing burst' },
      { name: 'Anaerobic (Yeast)', description: 'No O₂; low ATP; makes ethanol + CO₂.', example: 'Bread making and fermentation' },
    ],
    characteristics: [
      'Respiration releases energy — NEVER say cells "make" or "create" energy!',
      'Aerobic yields ~19× more ATP per glucose than anaerobic.',
      'Limewater turns milky in the presence of exhaled CO₂.',
    ],
    advantages: [
      'Anaerobic burst provides extra short-term sprint power; yeast fermentation powers baking.',
    ],
    disadvantages: [
      'Lactic acid buildup causes painful muscle cramps and rapid fatigue.',
    ],
    table: {
      title: 'Aerobic vs Anaerobic Respiration',
      headers: ['Feature', 'Aerobic', 'Anaerobic (Animals)', 'Anaerobic (Yeast)'],
      rows: [
        ['Oxygen needed?', 'Yes', 'No', 'No'],
        ['Main site', 'Mitochondria', 'Cytoplasm', 'Cytoplasm'],
        ['Energy released', 'Large (~38 ATP)', 'Small (2 ATP)', 'Small (2 ATP)'],
        ['End products', 'CO₂ + H₂O', 'Lactic acid', 'Ethanol + CO₂'],
      ],
    },
    diagram: {
      title: 'Gas Test Confirming Respiration Releases CO₂',
      ascii:
`   [Exhaled breath / germinating seeds] ---> ( Limewater ) ---> TURNS MILKY!`,
      description: 'Turning clear limewater cloudy proves carbon dioxide is released during cellular respiration.',
    },
    workedExamples: [
      {
        problem: 'Explain why bread dough rises before baking when mixed with yeast and sugar.',
        steps: ['Yeast respires sugar anaerobically, releasing bubbles of CO₂ gas trapped inside sticky dough.'],
        answer: 'Yeast ferments sugar producing CO₂ gas bubbles that inflate the dough (and alcohol evaporates during baking).',
      },
      {
        problem: 'Why does an athlete continue breathing heavily for minutes after finishing a race?',
        steps: ['Extra oxygen clears accumulated lactic acid (oxygen debt).'],
        answer: 'To repay the oxygen debt by delivering oxygen to break down lactic acid accumulated in muscles.',
      },
      {
        problem: 'Distinguish between breathing and cellular respiration.',
        steps: ['Physical air pumping vs chemical intracellular ATP release.'],
        answer: 'Breathing is the mechanical movement of air in and out of lungs; cellular respiration is the chemical breakdown of glucose inside cells to release energy.',
      },
    ],
    keyPoints: [
      'Aerobic: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + lots of ATP.',
      'Muscle anaerobic → lactic acid; Yeast anaerobic → ethanol + CO₂.',
      'Respiration RELEASES energy (never creates it).',
    ],
    topicSummary: 'Cellular respiration unlocks stored glucose energy inside living cells—completely via aerobic oxygen pathways for sustained stamina, or urgently via anaerobic routes yielding lactic acid or yeast fermentation products.',
    practiceQuestions: [
      { question: 'Write the balanced chemical equation for aerobic respiration.', answer: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy (ATP).' },
      { question: 'State the waste product formed during anaerobic respiration in human muscles.', answer: 'Lactic acid.' },
      { question: 'Name the two products of yeast fermentation.', answer: 'Ethanol and carbon dioxide.' },
      { question: 'Why does aerobic respiration release far more energy than anaerobic respiration?', answer: 'Glucose is completely broken down to CO₂ and H₂O using oxygen, instead of partially broken down.' },
      { question: 'How can you test that exhaled breath contains carbon dioxide?', answer: 'Bubble it through clear limewater; it turns milky/cloudy.' },
      { question: 'Define oxygen debt.', answer: 'The extra oxygen needed after vigorous exercise to oxidise lactic acid built up during anaerobic respiration.' },
    ],
  },
  {
    id: 'jss3-biology-t1-s4',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'biology',
    order: 5,
    title: 'Blood, Heart & Immune Defence',
    summary: 'Trace the 4-chambered double circulation of the human heart, compare arteries/veins/capillaries, and explain blood cells and immunity.',
    readMinutes: 12,
    notes: [
      'Blood components: plasma (fluid transport), RBCs (haemoglobin carries O₂), WBCs (immune defence), platelets (clotting).',
      'Four heart chambers: Left & Right Atria (upper, receive blood), Left & Right Ventricles (lower, pump blood out).',
      'Left ventricle has the THICKEST muscular wall because it pumps oxygenated blood around the ENTIRE body.',
      'Arteries carry blood AWAY from heart (thick walls, high pressure, no valves); Veins carry blood TO heart (thin walls, valves prevent backflow).',
      'WBCs defend via phagocytosis (engulfing germs) and producing specific antibodies.',
    ],
    introduction:
      'Every minute your tireless fist-sized heart pumps roughly 5 litres of blood through tens of thousands of kilometres of vessels—delivering oxygen and nutrients while white blood cells patrol non-stop against invading germs.',
    definitions: [
      { term: 'Double Circulation', meaning: 'Blood passes through the heart TWICE during one complete loop around the body (lungs loop + body loop).' },
      { term: 'Haemoglobin', meaning: 'Iron-rich red pigment inside red blood cells that binds oxygen reversibly.' },
      { term: 'Antibody', meaning: 'Protective Y-shaped protein made by white blood cells (lymphocytes) to neutralise specific pathogens.' },
      { term: 'Phagocytosis', meaning: 'Engulfing and digesting invading bacteria by white blood cells (phagocytes).' },
    ],
    formulas: [
      { label: 'Vessel direction shortcut', expression: 'Arteries = Away from heart  |  Veins = Inward TO heart', notes: 'Careful: Pulmonary artery carries DEOXYGENATED blood; pulmonary vein carries OXYGENATED blood!' },
    ],
    sections: [
      {
        heading: 'Heart Chambers, Valves & Blood Vessels',
        paragraphs: [
          'Deoxygenated blood returns via the vena cava → Right Atrium → Right Ventricle → Pulmonary Artery → Lungs. Fresh oxygenated blood returns via Pulmonary Vein → Left Atrium → Left Ventricle → Aorta → whole body! Heart valves snap shut cleanly to prevent backward flow (producing the "lub-dub" heartbeat sound).'
        ],
      },
    ],
    typesList: [
      { name: 'Red Blood Cells (RBCs)', description: 'Biconcave, NO nucleus, contain haemoglobin for O₂.', example: 'Deficiency = anaemia' },
      { name: 'White Blood Cells (WBCs)', description: 'Have nucleus; fight infections via engulfing & antibodies.', example: 'Boosted by vaccines' },
      { name: 'Platelets', description: 'Cell fragments triggering blood clotting at cuts.', example: 'Stops bleeding & blocks germs' },
      { name: 'Plasma', description: 'Straw-yellow liquid carrying CO₂, glucose, urea, hormones.', example: '~55% of blood volume' },
    ],
    characteristics: [
      'Left ventricle wall is ~3× thicker than right ventricle wall.',
      'Capillaries are 1 cell thick for rapid diffusion of O₂ and glucose.',
      'Veins contain one-way valves; arteries generally do not (except at heart exits).',
    ],
    advantages: [
      'Double circulation keeps high pressure to organs while gently serving delicate lung capillaries.',
    ],
    disadvantages: [
      'Blocked coronary arteries starve heart muscle and cause heart attacks.',
    ],
    table: {
      title: 'Arteries vs Veins vs Capillaries',
      headers: ['Feature', 'Arteries', 'Veins', 'Capillaries'],
      rows: [
        ['Direction', 'Away from heart', 'Toward heart', 'Link arterioles to venules'],
        ['Wall thickness', 'Thick & muscular', 'Thin & less elastic', '1 cell thick'],
        ['Valves?', 'No', 'Yes (stop backflow)', 'No'],
        ['Blood pressure', 'High', 'Low', 'Falls sharply'],
      ],
    },
    diagram: {
      title: 'Double Circulation Heart Loop',
      ascii:
`                 [ LUNGS (adds O₂, removes CO₂) ]
                      ^                   |
           Pulm. Art. |                   v Pulm. Vein
   [Right Side: Deox] |   [Septum]        [Left Side: Oxy]
      (Vena cava) <---+                   +---> (Aorta to Body!)`,
      description: 'The septum keeps oxygenated and deoxygenated blood cleanly separated across the two pumps.',
    },
    workedExamples: [
      {
        problem: 'Why is the muscular wall of the left ventricle much thicker than the right ventricle?',
        steps: ['Right ventricle only pushes blood to nearby lungs; left ventricle pumps blood all the way around the entire body.'],
        answer: 'It must generate much higher pressure to pump oxygenated blood throughout the entire body.',
      },
      {
        problem: 'Name the ONLY artery in the human body that carries deoxygenated blood.',
        steps: ['Goes from right ventricle AWAY from heart to the lungs.'],
        answer: 'Pulmonary artery.',
      },
      {
        problem: 'How do vaccines prepare white blood cells against measles before infection?',
        steps: ['Harmless weakened pathogen triggers memory lymphocytes and rapid antibodies.'],
        answer: 'Vaccines stimulate lymphocytes to make antibodies and memory cells so real germs are destroyed quickly later.',
      },
    ],
    keyPoints: [
      'RBC = O₂ (no nucleus); WBC = defence (has nucleus); Platelets = clotting.',
      'Left ventricle = thickest wall.',
      'Arteries = thick, high P, away; Veins = thin, valves, toward.',
      'Pulmonary artery is deoxygenated; pulmonary vein is oxygenated!',
    ],
    topicSummary: 'Double circulation drives oxygen, food, waste, and immune defenders efficiently around the body via thick-walled arteries, thin valved veins, and one-cell-thick capillaries.',
    practiceQuestions: [
      { question: 'Name the four components of human blood and one function of each.', answer: 'Plasma (transports nutrients/wastes), RBCs (carry oxygen), WBCs (fight germs), platelets (clot blood).' },
      { question: 'Why do red blood cells have no nucleus?', answer: 'To leave more internal room for haemoglobin, carrying more oxygen per cell.' },
      { question: 'Which vessel carries oxygenated blood directly from the lungs to the left atrium?', answer: 'The pulmonary vein.' },
      { question: 'Why do veins have valves while most arteries do not?', answer: 'Veins carry blood at low pressure against gravity, so valves prevent blood from flowing backward.' },
      { question: 'State two ways white blood cells destroy pathogens.', answer: 'Phagocytosis (engulfing germs) and producing specific antibodies.' },
      { question: 'What is the function of the heart septum?', answer: 'A muscular wall separating oxygenated blood (left side) from deoxygenated blood (right side).' },
    ],
  },
  {
    id: 'jss3-biology-t1-s5',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'biology',
    order: 6,
    title: 'Plant Transport & Transpiration',
    summary: 'Contrast xylem (water/minerals up) and phloem (food translocation), explain stomatal transpiration, and list factors affecting water loss.',
    readMinutes: 11,
    notes: [
      'Xylem carries water and dissolved mineral ions UP ONLY from roots to leaves (dead lignified tubes).',
      'Phloem carries dissolved sugars (sucrose) UP AND DOWN from leaves to growing/storage parts (translocation).',
      'Transpiration is the evaporation of water vapour from leaf stomata, pulling fresh water upward (transpiration pull!).',
      'Rate of transpiration rises with: higher temperature, wind, brighter light, and LOWER humidity.',
      'Root hairs increase soil surface area for water absorption by osmosis.',
    ],
    introduction:
      'Giant iroko trees lift hundreds of litres of water thirty metres into the air every sunny day without a single electric pump! Solar-powered evaporation through leaf stomata creates a steady suction pull through dead xylem pipelines.',
    definitions: [
      { term: 'Xylem', meaning: 'Lignified vascular tissue transporting water and mineral salts upward only from roots to shoots.' },
      { term: 'Phloem', meaning: 'Living vascular tissue transporting manufactured sugars (sucrose) throughout the plant (translocation).' },
      { term: 'Transpiration', meaning: 'Loss of water vapour from a plant’s aerial parts, mainly through leaf stomata.' },
      { term: 'Translocation', meaning: 'Active transport of food substances (mainly sucrose) through phloem tubes to roots, fruits, and buds.' },
    ],
    formulas: [
      { label: 'Water transport chain', expression: 'Soil → Root hair (osmosis) → Xylem → Leaf → Stomata (vapour out)', notes: 'Powered by evaporation pull + cohesion.' },
    ],
    sections: [
      {
        heading: 'Factors Speeding Up Transpiration',
        paragraphs: [
          'Hot sunny weather boosts evaporation and opens stomata wide for photosynthesis. Wind blows humid air away from leaf undersides, keeping the diffusion gradient steep. High humidity saturates outside air and SLOWS transpiration down sharply!'
        ],
      },
    ],
    typesList: [
      { name: 'Xylem', description: 'One-way upward water + minerals; dead cells.', example: 'Forms wood rings inside tree trunks' },
      { name: 'Phloem', description: 'Two-way sugar translocation; living cells.', example: 'Sends sugars to yam tubers & fruits' },
      { name: 'Guard Cells & Stomata', description: 'Pores controlling CO₂ entry & water loss.', example: 'Close at night/drought to save water' },
    ],
    characteristics: [
      'Xylem = upward ONLY; Phloem = BOTH directions.',
      'Potometer measures the rate of water uptake/transpiration.',
      'Waxy cuticle on upper leaf stops uncontrolled water loss.',
    ],
    advantages: [
      'Transpiration cools leaves, draws dissolved minerals up, and keeps cells turgid upright.',
    ],
    disadvantages: [
      'Excess transpiration during dry Harmattan causes wilting when water loss exceeds uptake.',
    ],
    table: {
      title: 'Xylem vs Phloem Comparison',
      headers: ['Feature', 'Xylem', 'Phloem'],
      rows: [
        ['Substance carried', 'Water & mineral ions', 'Dissolved sugars (sucrose)'],
        ['Direction', 'Upward ONLY (roots → leaves)', 'Up & Down (source → sink)'],
        ['Cell state', 'Dead, hollow, lignified', 'Living sieve tubes & companion cells'],
      ],
    },
    diagram: {
      title: 'Transpiration Pull Pathway',
      ascii:
`   [Leaf Stomata] ---> H₂O vapour evaporates out
          ^
       (Xylem pull up stem)
          ^
   [Root Hairs] <--- Soil water enters by osmosis`,
      description: 'Evaporation at leaves pulls a continuous cohesive column of water upward from soil through root hairs and xylem.',
    },
    workedExamples: [
      {
        problem: 'Explain why a potted leaf wilts quickly on a hot windy Harmattan afternoon.',
        steps: ['Heat + wind + dry air push transpiration faster than roots can absorb water → cells lose turgor and droop.'],
        answer: 'Water escapes faster by transpiration than roots can replace it, so cells become flaccid and wilt.',
      },
      {
        problem: 'If a bark ring containing phloem is cut carefully around a stem (girdling), why does the upper edge swell with sugar?',
        steps: ['Downward translocation of sugars in phloem is blocked just above the cut.'],
        answer: 'Sugars manufactured in leaves travelling downward in phloem accumulate right above the removed ring.',
      },
      {
        problem: 'Which device estimates transpiration rate in the lab?',
        steps: ['Recall classic plant-water uptake meter.'],
        answer: 'A potometer (tracks movement of an air bubble along a capillary tube).',
      },
    ],
    keyPoints: [
      'Xylem = water/minerals UP only; Phloem = sugars UP & DOWN.',
      'Transpiration speeds up in heat, wind, bright light, and dry air.',
      'Guard cells close stomata in drought to prevent wilting.',
    ],
    topicSummary: 'Plants move water upward effortlessly through xylem via transpiration pull while phloem distributes sugars both ways to feed growing roots, seeds, and fruits.',
    practiceQuestions: [
      { question: 'State two differences between xylem and phloem.', answer: 'Xylem carries water/minerals upward only inside dead lignified tubes; phloem carries sugars both up and down inside living sieve tubes.' },
      { question: 'Define transpiration.', answer: 'The loss of water vapour from the aerial parts of a plant, mainly through leaf stomata.' },
      { question: 'List four factors that increase the rate of transpiration.', answer: 'Higher temperature, stronger wind/airflow, higher light intensity, and lower humidity.' },
      { question: 'How do root hairs aid water absorption?', answer: 'Long thin extensions dramatically increase surface area in contact with soil water for fast osmosis.' },
      { question: 'Give two useful roles of transpiration for a plant.', answer: 'Draws dissolved minerals up from soil and cools leaf surfaces in strong sunlight.' },
      { question: 'What happens to stomata during severe drought?', answer: 'Guard cells lose turgor and close the stomata to conserve water.' },
    ],
  },
  {
    id: 'jss3-biology-t1-s6',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'biology',
    order: 7,
    title: 'Excretion & Homeostasis Intro',
    summary: 'Separate excretion from egestion, map major excretory organs (kidneys, lungs, skin, liver), and understand internal balance (homeostasis).',
    readMinutes: 11,
    notes: [
      'Excretion is the removal of toxic METABOLIC waste products made inside cells (urea, CO₂, excess salts/water).',
      'Egestion is removing undigested food (faeces) — faeces is NOT metabolic waste!',
      'Excretory organs: Kidneys (urea/urine), Lungs (CO₂ + water vapour), Skin (sweat: water/salts/trace urea), Liver (breaks down toxins & excess amino acids → urea).',
      'Homeostasis maintains a steady internal body environment (temperature ~37 °C, blood water, blood sugar).',
    ],
    introduction:
      'Every living cell constantly generates chemical leftovers—poisonous urea and acidic CO₂—that would quickly sicken the body if left behind. Excretory organs clean the blood non-stop while homeostasis locks temperature, water, and sugar smoothly in the safe zone.',
    definitions: [
      { term: 'Excretion', meaning: 'Elimination of harmful chemical waste products generated by cellular metabolism.' },
      { term: 'Egestion', meaning: 'Expelling undigested food residues (faeces) through the anus — NOT excretion!' },
      { term: 'Homeostasis', meaning: 'Keeping internal body conditions (temperature, water, glucose, pH) remarkably constant despite external changes.' },
      { term: 'Deamination', meaning: 'Breakdown of excess amino acids inside the liver to form urea.' },
    ],
    formulas: [
      { label: 'Core body temp', expression: 'Normal human temp ≈ 37 °C', notes: 'Sweating & vasodilation cool down; shivering & vasoconstriction warm up.' },
    ],
    sections: [
      {
        heading: 'How Kidneys & Skin Keep Balance',
        paragraphs: [
          'Millions of tiny filtering units (**nephrons**) inside each kidney filter out urea, excess water, and mineral salts to form urine sent via ureters to the bladder. On hot days you sweat heavily, so kidneys reabsorb more water and produce small dark-yellow urine; on cool rainy days you produce larger pale urine!'
        ],
      },
    ],
    typesList: [
      { name: 'Kidneys', description: 'Excrete urea, excess water, and salts as urine.', example: 'Osmo-regulation balance' },
      { name: 'Lungs', description: 'Excrete carbon dioxide & water vapour.', example: 'Exhaled breath' },
      { name: 'Skin', description: 'Excretes sweat; cools body via evaporation.', example: 'Thermoregulation at 37 °C' },
      { name: 'Liver', description: 'Converts excess amino acids into urea & detoxifies alcohol.', example: 'Deamination' },
    ],
    characteristics: [
      'Faeces = egestion (NOT excretion!).',
      'Drinking lots of water produces dilute pale urine.',
      'Skin shivers + hairs stand up when cold; sweats + flushes red when hot.',
    ],
    advantages: [
      'Keeps enzyme reactions running smoothly at steady 37 °C and neutral blood pH.',
    ],
    disadvantages: [
      'Kidney failure causes toxic urea buildup, requiring dialysis or transplant.',
    ],
    table: {
      title: 'Excretory Organs & Waste Products',
      headers: ['Organ', 'Main Waste Excreted', 'Bonus Homeostatic Role'],
      rows: [
        ['Kidneys', 'Urea, excess water & salts (urine)', 'Water/salt balance'],
        ['Lungs', 'CO₂ & water vapour', 'Blood pH balance'],
        ['Skin', 'Water, salts & trace urea (sweat)', 'Temperature cooling'],
        ['Liver', 'Makes urea; breaks toxins/old RBCs', 'Blood sugar regulation'],
      ],
    },
    diagram: {
      title: 'Urinary System Flow',
      ascii:
`   [Kidneys] --(Ureters)--> [Bladder] --(Urethra)--> Urine out`,
      description: 'Do not confuse URETER (kidney → bladder) with URETHRA (bladder → outside)!',
    },
    workedExamples: [
      {
        problem: 'Explain why passing faeces is NOT considered excretion in biology.',
        steps: ['Faeces is undigested food that never entered body cells chemically.'],
        answer: 'Because faeces is undigested food waste (egestion), not a chemical waste product made by cellular metabolism.',
      },
      {
        problem: 'Why is a student’s urine darker and smaller in volume after playing football under hot sun?',
        steps: ['Heavy sweating loses water → kidneys conserve remaining water → more concentrated urine.'],
        answer: 'Sweating reduces body water, so the kidneys reabsorb more water to maintain homeostasis, yielding concentrated dark urine.',
      },
      {
        problem: 'Distinguish between the ureter and the urethra.',
        steps: ['Check exact start and end organs.'],
        answer: 'Ureters carry urine from each kidney to the bladder; the urethra carries urine from the bladder out of the body.',
      },
    ],
    keyPoints: [
      'Excretion = metabolic cell waste; Egestion = undigested faeces.',
      'Kidneys = urine/urea; Lungs = CO₂; Skin = sweat; Liver = deamination.',
      'Homeostasis keeps body temp (~37 °C), water, and sugar steady.',
    ],
    topicSummary: 'Excretory organs purge toxic metabolic byproducts continuously while homeostatic feedback keeps internal temperature, water, and chemistry steady for life.',
    practiceQuestions: [
      { question: 'Define excretion and distinguish it from egestion.', answer: 'Excretion removes toxic metabolic wastes produced inside cells (urea, CO₂); egestion removes undigested food (faeces).' },
      { question: 'Name three human excretory organs and one waste removed by each.', answer: 'Kidneys (urea/urine), lungs (CO₂), skin (sweat).' },
      { question: 'Where in the body is urea actually formed?', answer: 'In the liver (by deamination of excess amino acids).' },
      { question: 'State two ways the skin helps cool the body when overheated.', answer: 'Sweating (evaporative cooling) and vasodilation (widening surface blood vessels to radiate heat).' },
      { question: 'What is homeostasis?', answer: 'The maintenance of a stable internal body environment despite changes outside.' },
      { question: 'Why is passing plenty of pale urine a sign of good hydration?', answer: 'It shows kidneys have excess water to excrete freely without concentrating urea heavily.' },
    ],
  },
  {
    id: 'jss3-biology-t1-s7',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'biology',
    order: 8,
    title: 'Skeleton, Joints & Muscle Action',
    summary: 'Identify axial vs appendicular skeleton functions, classify movable joints (hinge, ball-and-socket), and explain antagonistic biceps/triceps pairs.',
    readMinutes: 11,
    notes: [
      'Skeleton functions: support, protection (skull/ribcage), movement (levers), blood-cell production (bone marrow), mineral storage (calcium).',
      'Ligaments join BONE to BONE (keep joints stable); Tendons join MUSCLE to BONE (transmit pulling force!).',
      'Ball-and-socket joints (shoulder, hip) move in ALL directions; Hinge joints (elbow, knee) swing in ONE plane only.',
      'Muscles only PULL — never push! Antagonistic pairs work opposite each other (e.g., biceps contracts to bend arm, triceps relaxes).',
    ],
    introduction:
      'Bend your elbow right now and feel the firm bulge rising on your upper arm! Your 206 bones, smooth lubricated joints, tough tendons, and opposing muscle pairs operate together like biological cranes and hinges.',
    definitions: [
      { term: 'Tendon', meaning: 'Strong inelastic cord attaching a muscle directly to a bone.' },
      { term: 'Ligament', meaning: 'Tough elastic band joining bone to bone across a joint to prevent dislocation.' },
      { term: 'Antagonistic Muscles', meaning: 'A pair of muscles pulling opposite ways so one contracts while the partner relaxes (e.g., biceps & triceps).' },
      { term: 'Synovial Fluid', meaning: 'Slippery liquid inside movable joints that lubricates cartilage and cuts friction.' },
    ],
    formulas: [
      { label: 'Bending the elbow', expression: 'Biceps CONTRACTS (shorter/thicker)  +  Triceps RELAXES', notes: 'Straightening reverses both actions!' },
    ],
    sections: [
      {
        heading: 'Axial vs Appendicular Skeleton & Joints',
        paragraphs: [
          'The **axial skeleton** forms the central axis (skull protecting the brain, vertebral column protecting the spinal cord, ribcage protecting heart and lungs). The **appendicular skeleton** forms limbs and girdles (arms, legs, shoulders, pelvis) for wide movement. Smooth cartilage cushions bone ends inside synovial joints to stop painful scraping.'
        ],
      },
    ],
    typesList: [
      { name: 'Ball-and-Socket Joint', description: '360° multi-plane movement.', example: 'Shoulder and hip joints' },
      { name: 'Hinge Joint', description: 'Forward-back 1-plane swing (like a door).', example: 'Elbow, knee, and finger knuckles' },
      { name: 'Pivot / Gliding / Fixed', description: 'Twist (neck), slide (wrist), or immovable (skull sutures).', example: 'Neck atlas–axis pivot' },
    ],
    characteristics: [
      'Muscles ONLY pull by contracting — they cannot push!',
      'Cartilage + synovial fluid reduce joint wear and friction.',
      'Red bone marrow inside long bones manufactures blood cells.',
    ],
    advantages: [
      'Strong calcium-rich framework shields vital organs while enabling agile motion.',
    ],
    disadvantages: [
      'Sprains tear ligaments; dislocations pop bones out of sockets; fractures crack bones.',
    ],
    table: {
      title: 'Tendon vs Ligament',
      headers: ['Structure', 'Connects', 'Elasticity', 'Main Job'],
      rows: [
        ['Tendon', 'Muscle ↔ Bone', 'Inelastic (strong)', 'Transmits muscle pull to move bone'],
        ['Ligament', 'Bone ↔ Bone', 'Slightly elastic', 'Stabilises joint & stops dislocation'],
      ],
    },
    diagram: {
      title: 'Antagonistic Arm Muscles (Bending Upward)',
      ascii:
`   [Shoulder]
       |  [Biceps: CONTRACTS ↑]   [Triceps: relaxes]
       |        \\
       +---------o (Elbow hinge joint) ----> [Forearm lifts!]`,
      description: 'Because muscles can only pull, the biceps contracts to flex the elbow while the triceps relaxes in coordination.',
    },
    workedExamples: [
      {
        problem: 'Explain what happens to the biceps and triceps when you straighten your arm to throw a ball.',
        steps: ['Reverse of bending!'],
        answer: 'The triceps contracts (shortens) to pull the forearm straight while the biceps relaxes (lengthens).',
      },
      {
        problem: 'Distinguish clearly between a hinge joint and a ball-and-socket joint with one example of each.',
        steps: ['Compare movement planes.'],
        answer: 'A hinge joint moves in one plane only (elbow/knee); a ball-and-socket joint rotates in all directions (shoulder/hip).',
      },
      {
        problem: 'Why is synovial fluid vital inside knee and shoulder joints?',
        steps: ['Lubrication reduces friction and cartilage wear.'],
        answer: 'It lubricates the smooth cartilage surfaces to minimise friction and wear during movement.',
      },
    ],
    keyPoints: [
      'Tendon = Muscle ↔ Bone; Ligament = Bone ↔ Bone.',
      'Ball-and-socket (hip/shoulder) = all directions; Hinge (elbow/knee) = 1 plane.',
      'Biceps & triceps are antagonistic (one pulls, the other relaxes).',
    ],
    topicSummary: 'Bones protect and support while synovial joints, tough tendons, ligaments, and opposing muscle pairs deliver smooth, controlled human movement.',
    practiceQuestions: [
      { question: 'State four major functions of the human skeleton.', answer: 'Support, protection of vital organs, movement (with muscles), production of blood cells, and mineral storage.' },
      { question: 'What is the difference between a tendon and a ligament?', answer: 'A tendon joins muscle to bone; a ligament joins bone to bone across a joint.' },
      { question: 'Name the joint type found at (a) the knee and (b) the shoulder.', answer: '(a) Hinge joint; (b) Ball-and-socket joint.' },
      { question: 'Why must skeletal muscles work in antagonistic pairs?', answer: 'Because muscles can only pull when contracting and cannot push—so an opposing muscle is needed to reverse the motion.' },
      { question: 'Which organ is protected by (a) the skull and (b) the ribcage?', answer: '(a) The brain; (b) The heart and lungs.' },
      { question: 'Which two structures inside a knee reduce bone-on-bone friction?', answer: 'Smooth articular cartilage and slippery synovial fluid.' },
    ],
  },
];
