import type {LessonTopic} from '../../types';

export const BIO_SS1_T2B_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-biology-t2-s2',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'biology',
    order: 13,
    title: 'Aerobic vs Anaerobic Respiration',
    summary:
      'Comparing oxygen-using respiration with anaerobic fermentation in yeast (ethanol) and human muscles (lactic acid), oxygen debt, and industrial fermentation.',
    readMinutes: 14,
    notes: [],
    introduction:
      'When you jog calmly, your lungs supply plenty of oxygen for aerobic respiration yielding a massive 38 ATP per glucose molecule. When you sprint flat out for 100 metres, your leg muscles temporarily run short of oxygen—yet they keep contracting by switching to emergency anaerobic respiration! Yeast cells also rely on anaerobic fermentation to bake fluffy bread and brew beverages.',
    definitions: [
      {term: 'Aerobic Respiration', meaning: 'Complete breakdown of glucose using oxygen inside mitochondria, producing CO₂, water, and large energy (38 ATP).'},
      {term: 'Anaerobic Respiration', meaning: 'Incomplete breakdown of glucose WITHOUT oxygen inside cytoplasm, releasing only a tiny energy yield (2 ATP).'},
      {term: 'Fermentation', meaning: 'Anaerobic respiration in yeast and some bacteria converting glucose into ethanol (alcohol) and CO₂ gas (plus 2 ATP).'},
      {term: 'Lactic Acid', meaning: 'Toxic acidic waste formed in overworked human muscle cells during strenuous sprinting without enough oxygen, causing cramps and fatigue.'},
      {term: 'Oxygen Debt', meaning: 'The extra oxygen the body must breathe in heavily AFTER intense exercise to oxidize accumulated lactic acid back into harmless compounds in the liver.'},
    ],
    formulas: [
      {label: 'Aerobic Respiration', expression: 'C₆H₁₂O₆ + 6O₂ ---> 6CO₂ + 6H₂O + 38 ATP'},
      {label: 'Yeast Fermentation (Anaerobic)', expression: 'C₆H₁₂O₆ ---> 2C₂H₅OH (ethanol) + 2CO₂↑ + 2 ATP'},
      {label: 'Human Muscle (Anaerobic)', expression: 'C₆H₁₂O₆ ---> 2C₃H₆O₃ (lactic acid) + 2 ATP'},
    ],
    sections: [
      {
        heading: 'How Yeast Fermentation Works in Daily Life',
        paragraphs: ['Bakers mix yeast, sugar, and warm water into flour dough:'],
        bullets: [
          'CO₂ gas bubbles get trapped inside elastic wheat gluten, making dough swell and bread soft/spongy.',
          'Trace ethanol produced evaporates cleanly away inside the hot oven!',
          'In brewing (e.g., wine/palm wine), ethanol accumulates while excess CO₂ fizzes off.',
        ],
      },
      {
        heading: 'Muscle Fatigue & Repaying Oxygen Debt',
        paragraphs: ['Ever wondered why your chest heaves for minutes AFTER finishing a race?'],
        bullets: [
          'During sprinting, oxygen cannot arrive fast enough, so muscles run anaerobically creating lactic acid.',
          'Lactic acid triggers burning cramps and stiffness.',
          'Post-race deep panting supplies extra O₂ ("paying the oxygen debt") so the liver breaks lactic acid back down to CO₂, water, and glycogen.',
        ],
      },
    ],
    typesList: [
      {name: 'Aerobic Respiration', description: 'Needs O₂; complete glucose oxidation; 38 ATP.', example: 'Resting, walking, steady jogging.'},
      {name: 'Alcoholic Fermentation', description: 'No O₂; makes ethanol + CO₂ + 2 ATP.', example: 'Yeast in bread dough, palm wine.'},
      {name: 'Lactic Acid Fermentation', description: 'No O₂; makes lactic acid + 2 ATP (NO CO₂!).', example: 'Sprinting human thigh muscles, Lactobacillus making yoghurt.'},
    ],
    characteristics: [
      'Both pathways begin with glycolysis in cytoplasm producing 2 ATP.',
      'Yeast releases CO₂ gas during fermentation; human muscle lactic acid pathway produces ZERO CO₂.',
      'Aerobic respiration yields 19 times more ATP (38 vs 2) from the exact same glucose molecule!',
    ],
    advantages: [
      'Anaerobic backup gives sprinters and prey animals sudden bursts of survival energy.',
      'Fermentation enables bread baking, yoghurt/nono making, biogas fuel, and silage preservation.',
    ],
    disadvantages: [
      'Very inefficient (only 2 ATP vs 38 ATP) — leaves most energy locked inside ethanol or lactic acid.',
      'Lactic acid hurts muscles; high ethanol eventually poisons and kills yeast cells (~14–15%).',
    ],
    table: {
      title: 'Aerobic vs Anaerobic Respiration Comparison',
      headers: ['Feature', 'Aerobic Respiration', 'Anaerobic Respiration'],
      rows: [
        ['Oxygen Needed?', 'Yes (compulsory)', 'No'],
        ['Site Inside Cell', 'Cytoplasm + Mitochondria', 'Cytoplasm only'],
        ['Glucose Breakdown', 'Complete', 'Incomplete'],
        ['Energy Yield (ATP)', 'High — 38 ATP', 'Very low — 2 ATP'],
        ['End Products', 'CO₂ + H₂O', 'Ethanol + CO₂ (yeast) OR Lactic acid (muscle)'],
      ],
    },
    diagram: {
      title: 'Fate of Glucose With vs Without Oxygen',
      ascii:
        '                 [ Glucose (C6H12O6) ]\n' +
        '                 /                  \\\n' +
        '         (With O2)                (No O2)\n' +
        '            v                        v\n' +
        '   CO2 + H2O + 38 ATP        +-------+--------+\n' +
        '    (Mitochondria)          v                  v\n' +
        '                      Yeast/Plants:       Animal Muscle:\n' +
        '                   Ethanol+CO2+2ATP     Lactic acid+2ATP',
      description: 'Oxygen availability determines whether cells harvest 38 ATP completely or only 2 ATP anaerobically.',
    },
    workedExamples: [
      {
        problem: 'In a lab demo, yeast + sugar solution sits inside a sealed flask connected to clear limewater. After 30 minutes, the limewater turns milky. Explain what occurred.',
        steps: [
          'Sealed flask = anaerobic (no oxygen) condition.',
          'Yeast ferments sugar producing ethanol + CO₂ gas + 2 ATP.',
          'CO₂ bubbles into limewater (calcium hydroxide), turning it milky white.',
        ],
        answer: 'Anaerobic fermentation by yeast released CO₂ gas, which turns clear limewater milky.',
      },
    ],
    keyPoints: [
      'Aerobic = 38 ATP (CO₂ + H₂O); Anaerobic = 2 ATP.',
      'Yeast fermentation makes Ethanol + CO₂; Human muscles make Lactic Acid (NO CO₂!).',
      'Heavy breathing AFTER sprinting repays the "oxygen debt" by clearing lactic acid in the liver.',
    ],
    topicSummary:
      'While aerobic respiration completely oxidizes glucose inside mitochondria to release 38 ATP, anaerobic pathways operate without oxygen yielding only 2 ATP—producing ethanol and CO₂ in yeast or lactic acid in sprinting human muscles requiring oxygen debt repayment.',
    practiceQuestions: [
      {question: 'Write the balanced equation for anaerobic respiration in yeast.', answer: 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ + 2 ATP.'},
      {question: 'State four differences between aerobic and anaerobic respiration.', answer: 'Oxygen required (yes vs no), site (mitochondria vs cytoplasm), ATP yield (38 vs 2), and end products (CO₂+H₂O vs ethanol+CO₂ or lactic acid).'},
      {question: 'What is oxygen debt, and why do athletes keep panting after crossing the finish line?', answer: 'Extra oxygen needed after sprinting to break down accumulated toxic lactic acid inside the liver.'},
      {question: 'Why does bread dough rise when left in a warm place with yeast?', answer: 'Yeast respires sugar anaerobically, trapping CO₂ gas bubbles inside stretchy flour dough.'},
      {question: 'How does anaerobic respiration in human muscle differ from yeast fermentation?', answer: 'Human muscle produces lactic acid and NO CO₂; yeast produces ethanol and CO₂.'},
    ],
  },
  {
    id: 'ss1-biology-t2-s3',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'biology',
    order: 14,
    title: 'Excretion Across Organisms',
    summary:
      'Why excretion matters, excretory organs across Amoeba, flatworms, earthworms, insects, mammals, and flowering plants, plus exact wastes removed by each organ.',
    readMinutes: 14,
    notes: [],
    introduction:
      'Every living cell generates toxic chemical leftovers—like carbon dioxide from respiration or poisonous ammonia/urea from breaking down excess protein. If those wastes stayed trapped inside tissues, cells would poison themselves and die! Every organism, from microscopic Amoeba to humans and mango trees, uses specialized excretory structures to clear metabolic waste safely.',
    definitions: [
      {term: 'Excretion', meaning: 'Removal of toxic metabolic waste products produced INSIDE living cells from the body.'},
      {term: 'Contractile Vacuole', meaning: 'Tiny pumping organelle inside freshwater Amoeba and Paramecium that collects excess water entering by osmosis and expels it.'},
      {term: 'Nephridium', meaning: 'Coiled tubular excretory unit found in every body segment of an earthworm to remove nitrogenous waste and excess water.'},
      {term: 'Malpighian Tubules', meaning: 'Slender blind-ended tubules in insects (cockroach, grasshopper) that extract uric acid from blood and pass it into the gut to conserve water.'},
      {term: 'Urea', meaning: 'Less-toxic soluble nitrogen waste synthesized in the mammalian liver from excess amino acids (deamination) and excreted by kidneys in urine.'},
      {term: 'Transpiration', meaning: 'Loss of excess water vapour from plant leaves mostly through stomata—also helping cool leaves and pull xylem sap upward.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Human Excretory Organs & Wastes Removed',
        paragraphs: ['Four human organs share the job of keeping blood chemistry clean:'],
        bullets: [
          'Kidneys: Filter blood to remove urea, excess mineral salts, and excess water (urine).',
          'Lungs: Excrete carbon dioxide (CO₂) and water vapour from respiration when breathing out.',
          'Skin (Sweat Glands): Removes excess water, salts, and tiny traces of urea while cooling body temperature.',
          'Liver: Converts toxic ammonia → safer urea (deamination) and breaks down old red blood cells into bile pigments.',
        ],
      },
      {
        heading: 'How Plants Excrete Without Kidneys!',
        paragraphs: ['Plants run slower metabolism and lack special pumping organs—they excrete simply and cleverly:'],
        bullets: [
          'CO₂ (at night), O₂ (in daytime), and water vapour exit through leaf stomata and stem lenticels.',
          'Solid/liquid wastes (tannins, gums, latex, resins, alkaloids like quinine) are stored harmlessly inside dead bark, falling autumn leaves, fruits, or sap!',
        ],
      },
    ],
    typesList: [
      {name: 'Ammonia Excretors', description: 'Highly toxic; needs lots of water to flush away.', example: 'Freshwater fish, tadpoles.'},
      {name: 'Urea Excretors', description: 'Moderate toxicity; dissolved in urine.', example: 'Humans, goats, adult frogs.'},
      {name: 'Uric Acid Excretors', description: 'Almost insoluble paste; saves maximum water in dry air!', example: 'Insects, birds, lizards, snakes.'},
    ],
    characteristics: [
      'Faeces is EGESTION (undigested food), NOT excretion!',
      'Freshwater protists rely on contractile vacuoles specifically to fight constant osmotic water flooding (osmoregulation).',
      'Plants produce far less nitrogen waste than animals because they recycle amino acids efficiently.',
    ],
    advantages: [
      'Prevents toxic pH shifts, ammonia poisoning, and cell death.',
      'Uric acid paste enables birds and desert insects to survive with minimal drinking water.',
      'Plant "wastes" like latex (rubber), quinine (malaria drug), and tannins (leather) are commercially precious!',
    ],
    disadvantages: [
      'Kidney failure causes deadly urea buildup in blood unless treated with dialysis or transplant.',
    ],
    table: {
      title: 'Excretory Organs Across the Living World',
      headers: ['Organism', 'Excretory Structure', 'Main Wastes Removed'],
      rows: [
        ['Amoeba / Paramecium', 'Contractile vacuole / cell membrane', 'Excess water, CO₂, ammonia'],
        ['Flatworm (Tapeworm)', 'Flame cells', 'Excess water & soluble wastes'],
        ['Earthworm', 'Nephridia', 'Urea, ammonia, water, salts'],
        ['Insects (Grasshopper)', 'Malpighian tubules', 'Dry uric acid crystals (saves water)'],
        ['Mammals (Humans)', 'Kidneys, Lungs, Skin, Liver', 'Urea, CO₂, salts, excess water, bile pigments'],
        ['Flowering Plants', 'Stomata, lenticels, bark, falling leaves', 'O₂, CO₂, water vapour, gums, resins, latex'],
      ],
    },
    diagram: {
      title: 'Deamination Pathway in Mammals',
      ascii:
        '  Excess Amino Acids ---> [ LIVER ] ---> Ammonia (toxic) ---> UREA (safer)\n' +
        '                                                                |\n' +
        '                                        [ KIDNEYS ] <-----------+\n' +
        '                                             |\n' +
        '                                             v\n' +
        '                                   Urine (out via bladder)',
      description: 'The liver converts deadly ammonia into safer urea, which kidneys filter out into urine.',
    },
    workedExamples: [
      {
        problem: 'Match each organism to its exact excretory structure: (a) Earthworm, (b) Grasshopper, (c) Flatworm, (d) Amoeba.',
        steps: ['Recall textbook invertebrates carefully by phylum.'],
        answer: '(a) Nephridia; (b) Malpighian tubules; (c) Flame cells; (d) Contractile vacuole.',
      },
    ],
    keyPoints: [
      'Match pairs: Amoeba = contractile vacuole; Flatworm = flame cells; Earthworm = nephridia; Insect = Malpighian tubules; Mammal = kidney.',
      'Liver MAKES urea (deamination); Kidneys EXCRETE urea in urine!',
      'Dry uric acid saves water in insects, reptiles, and birds.',
    ],
    topicSummary:
      'Excretion keeps internal chemistry safe by eliminating metabolic wastes like CO₂, ammonia, urea, and uric acid through structures matched to habitat—from contractile vacuoles and Malpighian tubules to mammalian kidneys and plant stomata.',
    practiceQuestions: [
      {question: 'State the exact excretory organ of: (a) Earthworm, (b) Insect, (c) Flatworm, (d) Human.', answer: '(a) Nephridium; (b) Malpighian tubule; (c) Flame cell; (d) Kidney (also lungs, skin, liver).'},
      {question: 'Which human organ FORMS urea, and which organ REMOVES it from blood into urine?', answer: 'The liver forms urea (by deamination); the kidneys remove urea into urine.'},
      {question: 'Why do insects and birds excrete uric acid instead of liquid urea?', answer: 'Uric acid is nearly insoluble paste, allowing them to conserve precious body water.'},
      {question: 'State three ways flowering plants eliminate excretory products.', answer: 'Gases via stomata/lenticels, excess water via transpiration/guttation, and solid wastes stored in bark, gums, latex, or shed leaves.'},
      {question: 'Why is defaecation (passing faeces) NOT classified as excretion?', answer: 'Faeces consist of undigested food that passed through the gut without ever being chemically produced inside body cells.'},
    ],
  },
  {
    id: 'ss1-biology-t2-s4',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'biology',
    order: 15,
    title: 'Growth & Mitosis Stages',
    summary:
      'Parameters measuring growth, regions of plant growth (meristems), sigmoid growth curve, and the four exact stages of mitosis (PMAT) for growth and repair.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Every human begins life as a single microscopic fertilized egg—yet grows into an adult made of trillions of cells! That extraordinary increase happens through cell division by MITOSIS, producing exact genetic copies so every new skin, root, or bone cell carries identical DNA instructions.',
    definitions: [
      {term: 'Growth', meaning: 'A permanent, irreversible increase in the dry mass, size, and complexity of an organism resulting from cell division, enlargement, and differentiation.'},
      {term: 'Mitosis', meaning: 'Cell division in body (somatic) cells producing TWO genetically identical diploid daughter cells with the exact same chromosome number as the parent.'},
      {term: 'Meristem', meaning: 'A region of actively dividing plant cells located at root tips, shoot tips (apical), and cambium rings driving lifelong plant growth.'},
      {term: 'Chromosome', meaning: 'Thread-like structure inside the nucleus composed of DNA and proteins carrying genetic instructions (genes).'},
      {term: 'Cytokinesis', meaning: 'Final physical splitting of the cytoplasm into two separate daughter cells right after nuclear division finishes.'},
      {term: 'Differentiation', meaning: 'Process by which unspecialized young cells change shape and structure to perform specific jobs (e.g., becoming muscle or xylem cells).'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'The Four Stages of Mitosis (PMAT)',
        paragraphs: ['Before mitosis starts (Interphase), the cell grows and replicates every DNA chromosome into two sister chromatids. Then PMAT runs smoothly:'],
        bullets: [
          '1. Prophase: Chromosomes condense into visible X-shapes; nuclear membrane breaks down; spindle fibres form.',
          '2. Metaphase: Chromosomes line up cleanly along the MIDDLE (equator!) of the cell attached to spindle fibres.',
          '3. Anaphase: Sister chromatids split apart and get pulled toward OPPOSITE poles of the cell.',
          '4. Telophase: Two new nuclear membranes form around separated DNA; chromosomes uncoil; Cytokinesis splits the cell into TWO identical cells!',
        ],
      },
      {
        heading: 'The Sigmoid (S-Shaped) Growth Curve',
        paragraphs: ['Measuring height or dry mass over time produces a classic S-shaped curve with four phases:'],
        bullets: [
          'Lag Phase: Slow start as young seedling/organism adapts.',
          'Log / Exponential Phase: Very rapid growth with abundant cells dividing.',
          'Decelerating Phase: Growth slows down due to maturing limits/resources.',
          'Stationary / Maturity Phase: Adult size reached; cells divide mainly for repair.',
        ],
      },
    ],
    typesList: [
      {name: 'Cell Division (Hyperplasia)', description: 'Mitosis multiplies total cell count.', example: 'Onion root tip zone of cell division.'},
      {name: 'Cell Enlargement / Elongation', description: 'Young cells absorb water and stretch longer.', example: 'Zone just behind root cap pushing root deeper.'},
      {name: 'Apical vs Intercalary Growth', description: 'At tips (dicots/shoots) vs base nodes (grasses regrowing after mowing!).', example: 'Maize & lawn grass.'},
    ],
    characteristics: [
      'Mitosis produces 2 identical diploid (2n) daughter cells (humans: 46 → 46 + 46!).',
      'Best accurate measure of true growth is DRY MASS (water weight changes daily!).',
      'Plant growth happens mostly at tips (localized); animal growth happens all over the body (diffuse).',
    ],
    advantages: [
      'Ensures faithful genetic copying across trillions of body cells.',
      'Replaces worn-out skin, blood cells, and repairs cuts/broken bones cleanly.',
      'Enables asexual vegetative reproduction (yam setts, cassava cuttings produce clones identical to mother plant!).',
    ],
    disadvantages: [
      'Uncontrolled rapid mitosis driven by DNA mutations causes dangerous tumours and CANCER.',
    ],
    table: {
      title: 'Summary of Mitosis Stages (PMAT)',
      headers: ['Stage', 'Memory Cue', 'Key Event Inside Cell'],
      rows: [
        ['Interphase (prep)', 'I — Prepare', 'DNA replicates; cell builds organelles'],
        ['Prophase', 'P — Pack', 'Chromosomes thicken; nuclear membrane fades'],
        ['Metaphase', 'M — Middle', 'Chromosomes line up across equator'],
        ['Anaphase', 'A — Apart', 'Sister chromatids pulled to opposite poles'],
        ['Telophase + Cytokinesis', 'T — Two', 'Two nuclei form; cytoplasm splits into 2 cells'],
      ],
    },
    diagram: {
      title: 'Mitosis Overview (2n Parent → Two Identical 2n Daughters)',
      ascii:
        '  [ 2n ] -> Interphase -> Prophase -> Metaphase -> Anaphase -> Telophase -> [2n] [2n]\n' +
        '  (copy)                 (condense)   (equator)    (apart!)     (2 nuclei)  (2 cells)\n\n' +
        '  Sigmoid Curve:   Slow (Lag)  -->  Steep Rise (Log)  -->  Plateau (Maturity)',
      description: 'Chromosome number stays EXACTLY constant (2n -> 2n + 2n) throughout mitosis.',
    },
    workedExamples: [
      {
        problem: 'A maize root cell contains 20 chromosomes (2n = 20). After undergoing 3 complete rounds of mitosis, how many daughter cells exist and how many chromosomes are in EACH cell?',
        steps: [
          'Cell count doubles each round: 1 → 2 → 4 → 8 cells (2³ = 8).',
          'Mitosis keeps chromosome number constant at 20.',
        ],
        answer: '8 daughter cells, each containing 20 chromosomes.',
      },
    ],
    keyPoints: [
      'PMAT order: Prophase (Pack) → Metaphase (Middle) → Anaphase (Apart) → Telophase (Two).',
      'Mitosis produces 2 genetically IDENTICAL diploid cells (growth, repair, asexual cloning).',
      'Best measurement of true biological growth = increase in DRY MASS.',
      'Cancer results from uncontrolled mitosis.',
    ],
    topicSummary:
      'Growth combines mitosis, cell enlargement, and differentiation along an S-shaped sigmoid curve. Accurate copying through Prophase, Metaphase, Anaphase, and Telophase preserves chromosome numbers for tissue repair, development, and vegetative crop propagation.',
    practiceQuestions: [
      {question: 'Name the four stages of mitosis in exact order and state what happens during Metaphase and Anaphase.', answer: 'Prophase, Metaphase (chromosomes align on equator), Anaphase (chromatids pulled to opposite poles), Telophase.'},
      {question: 'Why is dry mass a more reliable measure of true growth than fresh wet weight?', answer: 'Fresh weight fluctuates daily depending on water intake, rain, or urine; dry mass measures real permanent organic matter added.'},
      {question: 'Where are meristems located in flowering plants?', answer: 'Root tips, shoot tips (apical meristems), and vascular cambium.'},
      {question: 'If a human skin cell (46 chromosomes) divides by mitosis, how many daughter cells form and how many chromosomes does each hold?', answer: '2 identical daughter cells, each with 46 chromosomes.'},
      {question: 'What serious disease happens when body cells lose control over mitosis?', answer: 'Cancer (uncontrolled abnormal cell division forming tumours).'},
    ],
  },
  {
    id: 'ss1-biology-t2-s5',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'biology',
    order: 16,
    title: 'Irritability & Tropisms in Plants',
    summary:
      'Plant responses to external stimuli: phototropism, geotropism, hydrotropism, thigmotropism, nasty (sleep/touch) vs tactic movements, and the role of auxin hormone.',
    readMinutes: 14,
    notes: [],
    introduction:
      'Plants have no eyes, ears, or brains—yet put a potted seedling beside a sunny window and within two days its green shoot bends unmistakably toward the light while its roots push downward! These directional growth movements (tropisms), guided by plant hormones like auxin, ensure leaves capture light and roots locate water and firm anchorage.',
    definitions: [
      {term: 'Irritability (Sensitivity)', meaning: 'The ability of an organism to detect an environmental change (stimulus) and respond appropriately to survive.'},
      {term: 'Tropism', meaning: 'A slow directional growth response of part of a plant either TOWARD (positive) or AWAY FROM (negative) a one-sided external stimulus.'},
      {term: 'Phototropism', meaning: 'Directional growth of a plant organ in response to light (shoots = positive; roots = negative/neutral).'},
      {term: 'Geotropism (Gravitropism)', meaning: 'Directional growth response to Earth’s gravity (roots = positive downward; shoots = negative upward).'},
      {term: 'Hydrotropism', meaning: 'Directional growth of plant roots specifically toward moisture/water in the soil.'},
      {term: 'Auxin (IAA)', meaning: 'A plant growth hormone made at shoot and root tips that stimulates cell elongation in shoots (and inhibits elongation in roots at high levels!).'},
      {term: 'Nastic Movement', meaning: 'A rapid NON-directional plant response to a stimulus such as touch or darkness (e.g., Mimosa pudica folding leaves when touched).'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'How Auxin Bends a Shoot Toward Sunlight!',
        paragraphs: ['Scientists prove auxin controls phototropism using oat coleoptile experiments:'],
        bullets: [
          'When light shines from ONE side, auxin migrates away from the sunny side to the SHADED side of the shoot tip.',
          'Extra auxin on the shaded side makes shaded cells ELONGATE faster than sunny-side cells.',
          'Because the shaded side stretches longer, the entire shoot curves cleanly TOWARD the light!',
        ],
      },
      {
        heading: 'Tropic vs Nastic vs Tactic Responses',
        paragraphs: ['Do not confuse these three common WAEC terms:'],
        bullets: [
          'Tropism (directional growth): Shoot bends toward sun (positive phototropism); yam tendril coils around stake (thigmotropism).',
          'Nastic (non-directional turgor change): Touching Mimosa pudica makes leaflets snap shut regardless of where you touched it; closing flowers at night.',
          'Taxis (whole-organism swimming!): Whole Euglena or Chlamydomonas swims toward gentle light (positive phototaxis); sperm swims to egg (chemotaxis).',
        ],
      },
    ],
    typesList: [
      {name: 'Phototropism', description: 'Response to unilateral light.', example: 'Green shoots curve toward window sunlight (+).'},
      {name: 'Geotropism', description: 'Response to gravity (tested with a rotating clinostat).', example: 'Seedling radicle grows down (+); plumule grows up (−).'},
      {name: 'Hydrotropism', description: 'Response to water moisture.', example: 'Roots bend toward a damp porous clay pot in dry sand.'},
      {name: 'Thigmotropism', description: 'Response to solid touch/support.', example: 'Climbing yam, passion fruit, or pumpkin tendrils coiling around stakes.'},
    ],
    characteristics: [
      'Tropisms are permanent slow growth movements; nastic movements are fast and reversible.',
      'A rotating clinostat cancels out one-sided gravity so roots grow horizontally straight (control test!).',
      'High auxin PROMOTES elongation in shoots, yet INHIBITS elongation in roots.',
    ],
    advantages: [
      'Positive phototropism exposes maximum leaf area to sunlight for photosynthesis.',
      'Positive geotropism & hydrotropism anchor plants firmly and find underground water.',
      'Thigmotropism lifts weak climbing stems upward toward forest sunlight.',
    ],
    disadvantages: [
      'Shaded crowded crops grow excessively tall, weak, and leggy (etiolated) competing for sun, causing lodging in wind.',
    ],
    table: {
      title: 'Tropic vs Nastic vs Tactic Responses',
      headers: ['Response Type', 'Depends on Stimulus Direction?', 'Whole Body Moves?', 'Example'],
      rows: [
        ['Tropism', 'Yes (toward or away)', 'No (growth bending)', 'Shoot bends to sunlight'],
        ['Nastic', 'No (non-directional)', 'No (turgor drop)', 'Mimosa pudica leaves fold'],
        ['Taxis', 'Yes (toward or away)', 'Yes (active swimming)', 'Euglena swims to light'],
      ],
    },
    diagram: {
      title: 'Auxin Redistribution Bending a Shoot Toward Light',
      ascii:
        '     SUN --->   [ Shoot Tip ]\n' +
        '                |  Auxin shifts to SHADED side -->\n' +
        '                | (short)  (longer shaded cells!)\n' +
        '                 \\   curving toward SUN',
      description: 'Unequal auxin distribution causes faster stretching on the shaded side, curving the shoot toward light.',
    },
    workedExamples: [
      {
        problem: 'A bean seedling is pinned horizontally on moist cork inside a rotating clinostat vs a stationary cork. Predict root and shoot direction on each after 3 days.',
        steps: [
          'Stationary cork: Gravity acts continuously downward -> auxin pools on lower side -> shoot bends UP (−geotropic), root bends DOWN (+geotropic).',
          'Rotating clinostat: Gravity pulls equally from all sides -> auxin spreads evenly -> both shoot and root grow STRAIGHT horizontally.',
        ],
        answer: 'Stationary: shoot curves up, root curves down. Rotating clinostat: both grow straight horizontally.',
      },
    ],
    keyPoints: [
      'Shoots: +Phototropic, −Geotropic. Roots: +Geotropic, +Hydrotropic.',
      'Auxin moves to the SHADED side of shoots, stretching those cells faster to curve toward sunlight.',
      'Clinostat cancels one-sided gravity (control apparatus in geotropism experiments).',
      'Mimosa folding = Nastic (non-directional); Euglena swimming = Tactic (whole organism).',
    ],
    topicSummary:
      'Plant responses—tropisms, nastic movements, and taxes in motile protists—help organisms find light, water, support, and protection. Auxin hormone directs uneven cell elongation so shoots climb upward toward sunlight while roots plunge downward toward moisture and firm soil.',
    practiceQuestions: [
      {question: 'Differentiate between tropism, nastic movement, and tactic movement with one example each.', answer: 'Tropism: directional growth (shoot to light); Nastic: non-directional rapid movement (Mimosa folding); Taxis: whole organism moves directionally (Euglena to light).'},
      {question: 'Explain how auxin causes a green shoot to bend toward unilateral sunlight.', answer: 'Auxin migrates to the shaded side of the shoot, making shaded cells elongate faster than sunny cells, curving the tip toward light.'},
      {question: 'What is the exact purpose of a clinostat in a geotropism experiment?', answer: 'Slow steady rotation exposes the seedling to gravity equally from all sides, serving as a control proving gravity caused bending.'},
      {question: 'State the tropic response of a seedling root to: (a) Gravity, (b) Water.', answer: '(a) Positive geotropism; (b) Positive hydrotropism.'},
      {question: 'Why do climbing yam vines wrap tightly around bamboo stakes?', answer: 'Positive thigmotropism — touch causes uneven growth curling the vine around support toward light.'},
    ],
  },
];
