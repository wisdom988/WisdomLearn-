import type {LessonTopic} from '../../types';

export const BIO_SS3_T3B_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-biology-t3-s2',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'biology',
    order: 21,
    title: 'WAEC Biology Practical Specimens',
    summary:
      'High-yield WAEC Paper 3 practical guide: food tests (Benedict’s, Iodine, Biuret, Sudan III), osmosis potato/yam strips, classic specimens (toad, tilapia, maize, mango, vertebra, insects), and scoring rules.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Many SS3 students crush theory essays yet lose easy A1 grades inside the WAEC Biology Practical Hall simply by writing vague food-test colours ("it turned brownish") or forgetting exact observable features! Mastering standard food tests, classic Nigerian lab specimens, and crisp scientific comparisons turns Paper 3 into your highest-scoring exam paper.',
    definitions: [
      {term: 'Observation vs Inference', meaning: 'Observation records strictly what your eyes/nose/touch detect (e.g. "brick-red precipitate formed"); Inference states the scientific meaning deduced (e.g. "reducing sugar present").'},
      {term: 'Benedict’s Test', meaning: 'Reagent test for REDUCING sugars (glucose, maltose, lactose): blue solution heated in water bath shifts green → yellow → orange → brick-red precipitate.'},
      {term: 'Biuret Test', meaning: 'Room-temperature test for PROTEINS using NaOH + dilute CuSO₄: blue turns distinct violet / purple.'},
      {term: 'Iodine Test', meaning: 'Instant room-temperature test for STARCH using brown iodine solution: turns deep blue-black.'},
      {term: 'Sudan III / Grease Spot Test', meaning: 'Tests for FATS & OILS (lipids): Sudan III stains oil bright red layer; grease leaves permanent translucent spot on plain white paper.'},
      {term: 'Hydrolysis Test (Non-Reducing Sugar)', meaning: 'Boiling sucrose with dilute HCl, neutralizing with NaHCO₃, then warming with Benedict’s solution to produce brick-red precipitate.'},
      {term: 'Dichotomous Key', meaning: 'A paired yes/no step-by-step identification tool using visible structural traits to classify unfamiliar plant or animal specimens.'},
      {term: 'Observable Feature', meaning: 'A physical trait visible right on the bench specimen—e.g. "presence of scaly skin, gills, and fins" (NEVER guess unseen habits!).'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Classic WAEC Food Tests Cheat Table (Memorize Exact Colours!)',
        paragraphs: ['Always include Reagent + Procedure (heat or no heat!) + EXACT Colour Change:'],
        bullets: [
          'Starch → Add drops of brown Iodine (NO heat) → turns BLUE-BLACK.',
          'Reducing Sugar (Glucose/Maltose) → Add Benedict’s + HEAT in water bath → blue → green → yellow → orange → BRICK-RED precipitate.',
          'Non-Reducing Sugar (Sucrose) → Boil with dilute HCl → cool & neutralize with NaHCO₃ → add Benedict’s + HEAT → BRICK-RED precipitate.',
          'Protein (Egg white/Bean) → Add equal NaOH + few drops 1% CuSO₄ (Biuret, NO heat) → turns VIOLET / PURPLE.',
          'Fats/Oils (Groundnut/Palm oil) → Rub on white paper (translucent grease spot) OR Sudan III + water → bright RED top ring/droplets (Emulsion test: ethanol + water → milky white!).',
        ],
      },
      {
        heading: 'Recurring WAEC Specimen Clues & Diagnostic Adaptations',
        paragraphs: ['Exam tables regularly pair specimens to test classification, habitat, and adaptive links:'],
        bullets: [
          'Vertebrae: Cervical (pair of vertebrarterial canals), Thoracic (extra-long backward neural spine + rib facets), Lumbar (huge thick centrum + long transverse processes).',
          'Fruits: Mango/Coconut = Drupe (1 seed, hard endocarp); Tomato/Orange/Guava = Berry (many seeds, soft pulp); Bean/Flamboyant = Legume (2 sutures); Maize grain = Caryopsis (fused pericarp + testa, 2 scars!).',
          'Insects: Cockroach (chewing mandibles, incomplete metamorphosis, 3 legs pairs), Butterfly (siphoning proboscis, complete metamorphosis), Housefly (sponging labellum, vector of cholera), Mosquito (piercing proboscis, vector of malaria).',
          'Vertebrates: Tilapia (gills, lateral line, fins, aquatic), Toad (moist warty skin, webbed hind feet, lungs/skin), Agama lizard (dry overlapping scales, claws, terrestrial), Bird feather (quill, shaft, vane, lightweight insulation/flight).',
        ],
      },
    ],
    typesList: [
      {name: 'Reducing Sugar Test', description: 'Benedict’s solution + HEAT → Brick-red precipitate.', example: 'Glucose, fructose, maltose (NOT sucrose!).'},
      {name: 'Protein Test (Biuret)', description: 'NaOH + dilute CuSO₄ (NO heat) → Purple/Violet.', example: 'Egg albumen, bean paste, groundnut milk.'},
      {name: 'Osmosis Strip Experiment', description: 'Equal potato/yam cylinders in water (swell/turgid) vs strong salt/sugar (shrink/flaccid).', example: 'Compute % mass change = [(Final − Initial) ÷ Initial] × 100.'},
      {name: 'Habitat Adaptation Marks', description: 'ALWAYS link ONE structure to ONE exact function!', example: '"Webbed hind feet → push water backward efficiently during swimming."'},
    ],
    characteristics: [
      'NEVER write vague colours like "reddish" or "darkish"—write exact exam phrases: "blue-black", "brick-red precipitate", "violet/purple".',
      'Always tabulate comparisons side by side with matching features across EVERY row ("Present" vs "Absent").',
      'Mention "NO heat" for Biuret and Iodine; explicitly mention "HEAT in water bath" for Benedict’s!',
    ],
    advantages: [
      'Hands-on practical marks make up ~33–40% of total WAEC/NECO Biology grades—memorizing exact reagents secures effortless marks.',
    ],
    disadvantages: [
      'Losing points for sloppy phrasing ("it turns purple" without naming starting colour) or omitting controls costs students A1 grades.',
    ],
    table: {
      title: 'WAEC Biology Food Test Master Reference Table',
      headers: ['Food Substance', 'Reagent(s) Used', 'Heat Needed?', 'Positive Colour / Result'],
      rows: [
        ['Starch', 'Iodine solution', 'NO', 'Brown → Blue-black'],
        ['Reducing Sugar', 'Benedict’s / Fehling’s', 'YES (boil)', 'Blue → Brick-red precipitate'],
        ['Non-Reducing Sugar', 'Dil. HCl → NaHCO₃ → Benedict’s', 'YES (twice)', 'Blue → Brick-red precipitate'],
        ['Protein', 'Biuret (NaOH + dil. CuSO₄)', 'NO', 'Blue → Violet / Purple'],
        ['Fat / Oil (Lipid)', 'Sudan III (or Ethanol + water)', 'NO', 'Red stained layer (or milky emulsion)'],
      ],
    },
    diagram: {
      title: 'Osmosis Lab Result Pattern: Equal Yam Cylinders (2 Hours)',
      ascii:
        '  [Distilled Water]       [Isotonic Sugar]       [Strong Brine]\n' +
        '    +-----------+          +----------+            +--------+\n' +
        '    |  SWOLLEN  |          |  SAME    |            | SHRUNK |\n' +
        '    |  (Turgid) |          |  LENGTH  |            |(Flaccid)|\n' +
        '    +-----------+          +----------+            +--------+\n' +
        '   Water enters cell     Net flow = zero      Water leaves cell',
      description: 'Comparing equal yam/potato strips across hypotonic, isotonic, and hypertonic liquids demonstrates osmosis direction immediately.',
    },
    workedExamples: [
      {
        problem: 'A yam strip originally measures 4.0 g. After soaking in strong sugar solution for 90 minutes, its blotted dry mass falls to 3.4 g. State the process involved and calculate the percentage change in mass.',
        steps: [
          'Mass fell because the strong sugar solution was HYPERTONIC to yam cell sap → water exited yam cells by OSMOSIS.',
          'Change in mass = 3.4 − 4.0 = −0.6 g.',
          '% Change = (−0.6 ÷ 4.0) × 100% = −15.0% (a 15% decrease).',
        ],
        answer: 'Process: Osmosis (exosmosis). Percentage change: −15.0% mass loss.',
      },
    ],
    keyPoints: [
      'Iodine = blue-black (starch); Benedict’s + HEAT = brick-red (reducing sugar); Biuret = purple (protein).',
      'Always neutralize HCl with NaHCO₃ BEFORE adding Benedict’s for non-reducing sugar (sucrose)!',
      'Comparisons MUST contrast matching features row by row.',
      'Adaptations ALWAYS follow: [Exact Structure] + [Exact Function].',
      'Always blot potato/yam strips gently before weighing so surface droplets do not ruin readings.',
    ],
    topicSummary:
      'Scoring A1 in WAEC Biology Practical Paper 3 hinges on exact reagent names, colour changes, clear observation-vs-inference tables, structural diagnosis of recurring specimens (vertebrae, fruits, insects, vertebrates), and concise structure-function adaptation statements.',
    practiceQuestions: [
      {question: 'State the exact reagent, condition, and positive result for testing: (a) starch, (b) glucose, and (c) egg albumen.', answer: '(a) Iodine solution, no heat → blue-black; (b) Benedict’s solution, heat in water bath → brick-red precipitate; (c) Biuret (NaOH + dilute CuSO₄), no heat → purple/violet.'},
      {question: 'Why must sodium hydrogen carbonate (NaHCO₃) be added after boiling sucrose with dilute HCl before doing Benedict’s test?', answer: 'Benedict’s reagent works ONLY in alkaline solution; NaHCO₃ neutralizes the excess HCl acid so the brick-red reaction can proceed.'},
      {question: 'Give two diagnostic observable features separating a thoracic vertebra from a lumbar vertebra.', answer: 'Thoracic has a very long slender backward-sloping neural spine and small centrum with rib facets; lumbar has a massive thick centrum and long wide transverse processes.'},
      {question: 'Why must you blot yam cylinders gently with tissue paper before taking their final mass in an osmosis lab?', answer: 'To remove clinging excess surface liquid that would artificially inflate the recorded mass.'},
      {question: 'State two observable adaptations of a tilapia fish for swimming and breathing underwater.', answer: 'Streamlined body with paired/caudal fins for propulsion and stability; vascular feathery gills protected under an operculum for extracting dissolved oxygen.'},
      {question: 'In a WAEC comparison table between a mango fruit and a tomato fruit, state two valid contrasting rows.', answer: 'Number of seeds: Mango = one single seed; Tomato = many seeds. Inner wall (endocarp): Mango = hard stony pit; Tomato = soft fleshy tissue.'},
    ],
  },
  {
    id: 'ss3-biology-t3-s3',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'biology',
    order: 22,
    title: 'Biological Drawing & Magnification Drills',
    summary:
      'WAEC biological drawing rules (sharp HB pencil, continuous lines, no shading, horizontal ruler guidelines, title placement) and exact magnification calculation drills (M = I / A).',
    readMinutes: 15,
    notes: [],
    introduction:
      'A single beautifully executed biological diagram carries 8 to 12 full marks on WAEC Paper 3—yet students throw away half those marks every year by shading prettily like an art class, drawing tiny cramped sketches, adding arrowheads to label lines, or forgetting the × magnification factor! Learn the exact strict examiner checklist here.',
    definitions: [
      {term: 'Biological Drawing', meaning: 'A clean, proportionate, scientific outline representation of a real specimen emphasizing exact anatomical structure rather than artistic shading.'},
      {term: 'Magnification (M)', meaning: 'The numerical ratio comparing the measured size of your drawing (or image) to the true actual size of the original specimen: M = Drawing Size ÷ Actual Size.'},
      {term: 'Guideline (Label Line)', meaning: 'A straight ruler-drawn horizontal or neatly angled line touching the exact feature being named—NO arrowheads, NEVER crossing another line!'},
      {term: 'Clarity of Line', meaning: 'Single crisp continuous unbroken strokes made with a sharpened HB pencil—zero sketchy "woolly" feathery lines.'},
      {term: 'Section Plane (T.S. / L.S.)', meaning: 'T.S. (Transverse Section) = clean cross-cut across width; L.S. (Longitudinal Section) = lengthwise cut from top to bottom.'},
      {term: 'Unit Conversion', meaning: 'Converting both drawing size and specimen size into the EXACT same unit (e.g. both cm, both mm, or both µm) before dividing to find magnification.'},
    ],
    formulas: [
      {label: 'Magnification Formula', expression: 'M = Size of Drawing (Image) ÷ Actual Size of Specimen (same units!)'},
      {label: 'Metric Unit Conversions', expression: '1 cm = 10 mm  |  1 mm = 1,000 µm (micrometres)'},
    ],
    sections: [
      {
        heading: 'The 10 Non-Negotiable WAEC Biological Drawing Rules',
        paragraphs: ['Check every single box on your diagram before leaving the practical hall:'],
        bullets: [
          '1. Sharp HB pencil ONLY — NEVER ink pen, biro, or coloured crayon!',
          '2. BIG clear size: Fill ~6–10 cm (roughly one-third to half the drawing box; not tiny stamps!).',
          '3. Continuous smooth unbroken outlines — NO sketchy double lines, NO open gaps.',
          '4. ZERO shading or stippling — biologists leave clean white paper unless specifically told to show thickness.',
          '5. Ruler-drawn STRAIGHT label guidelines with NO arrowheads — touch the exact tissue edge cleanly.',
          '6. Guidelines MUST NEVER cross each other.',
          '7. Write labels strictly in neat print horizontally on the right/left side (no diagonal tilted writing!).',
          '8. Informative TITLE placed underneath (or clearly above if instructed) specifying view & section: e.g. "DIAGRAM OF L.S. OF MANGO FRUIT".',
          '9. Always write Magnification next to title (e.g. "× 1.5" or "× 2.0" — rounded to 1 decimal place, NO units on M!).',
          '10. Show exact correct biological proportion & count (e.g. 5 petals if specimen has 5!).',
        ],
      },
      {
        heading: 'Common Magnification Traps That Cost Easy Marks',
        paragraphs: ['Watch out for these three sneaky errors in JAMB & WAEC calculations:'],
        bullets: [
          'Trap 1 — Mixed units: Dividing 6 cm drawing by 15 mm specimen gives a WRONG answer (0.4 instead of ×4.0!). ALWAYS convert both to mm or both to cm first.',
          'Trap 2 — Missing × sign or adding wrong units: Magnification is a pure ratio—write "× 4" (NOT "4 cm"!).',
          'Trap 3 — Flipping the fraction upside down: Drawing BIGGER than specimen → M > 1. Drawing SMALLER than huge fruit → M < 1 (e.g. × 0.5).',
        ],
      },
    ],
    typesList: [
      {name: 'Dorsal View', description: 'Looking straight down onto the top/back surface of a specimen.', example: 'Dorsal view of toad or cockroach.'},
      {name: 'Ventral View', description: 'Looking at the underside/belly surface.', example: 'Ventral view showing mouthparts or limb joints.'},
      {name: 'Lateral View', description: 'Exact side profile view.', example: 'Lateral view of tilapia fish or thoracic vertebra.'},
      {name: 'T.S. vs L.S.', description: 'Cross-section (T.S.) vs lengthwise cut (L.S.).', example: 'T.S. of dicot stem vs L.S. of hibiscus flower.'},
    ],
    characteristics: [
      'A magnifying factor of ×1 means life-size; ×2 means twice actual size; ×0.5 means drawn half actual size.',
      'Even a tiny neat ruler check ensures every calculation lands spot-on.',
      'Simple neat outlines score far higher in Biology than artistic dark charcoal shading!',
    ],
    advantages: [
      'Memorizing the 10 drawing rules guarantees 8–10/10 on almost every diagram question regardless of specimen!',
    ],
    disadvantages: [
      'Using biro pen, adding arrowheads, crossing label lines, or shading instantly loses half the technical marks.',
    ],
    table: {
      title: 'WAEC Drawing Rubric: What Earns Marks vs What Loses Marks',
      headers: ['Criterion', 'Earns Full Marks ✓', 'Loses Marks Immediately ✗'],
      rows: [
        ['Pencil & Lines', 'Sharp HB pencil, smooth single lines', 'Biro pen, woolly sketchy double lines'],
        ['Shading', 'Clean unshaded outline', 'Heavy pencil shading or hatching'],
        ['Label Lines', 'Straight ruler lines, no arrowheads, never cross', 'Wavy hand-drawn lines, arrowheads, crossed lines'],
        ['Size & Title', '6–10 cm wide + full title with view/section', 'Tiny 2 cm drawing; missing title or view'],
        ['Magnification', 'Exact M = D ÷ A with × sign (no units)', 'Mixed units, wrong fraction, or written "cm"'],
      ],
    },
    diagram: {
      title: 'Model Clean Biological Labelling Format (Leaf Blade)',
      ascii:
        '            /\\           \n' +
        '           /  \\__________ Apex\n' +
        '          / |  \\_________ Leaf blade (lamina)\n' +
        '         |  |   |________ Midrib (central vein)\n' +
        '          \\ |  /_________ Leaf margin\n' +
        '           \\|/\n' +
        '            |____________ Petiole (leaf stalk)\n' +
        '  Title: External View of a Dicot Leaf  (x 0.8)',
      description: 'Clean single lines, straight horizontal guidelines without arrowheads, non-crossing labels, and exact title + unitless magnification below.',
    },
    workedExamples: [
      {
        problem: 'A student measures a real maize leaf length as 24 cm. Her neat biological drawing measures 9.6 cm. Calculate the magnification of her drawing.',
        steps: [
          'Check units: both are in cm (no conversion needed).',
          'Apply M = Drawing Size ÷ Actual Size = 9.6 cm ÷ 24 cm.',
          'M = 0.4 → write as × 0.4 (smaller than real life).',
        ],
        answer: 'Magnification = × 0.4.',
      },
      {
        problem: 'A bacterial cell diagram in a textbook measures 4.5 cm wide, printed at a magnification of × 15,000. Calculate the actual width of the real bacterium in micrometres (µm).',
        steps: [
          'Convert drawing width into µm: 4.5 cm = 45 mm = 45 × 1,000 µm = 45,000 µm.',
          'Rearrange M = I ÷ A → A = I ÷ M = 45,000 ÷ 15,000 = 3.0 µm.',
        ],
        answer: 'Actual width of the bacterium = 3.0 µm.',
      },
    ],
    keyPoints: [
      'Sharp HB pencil, NO shading, NO arrowheads, NO crossed lines, horizontal print labels.',
      'Magnification M = Drawing Size ÷ Actual Size (ALWAYS match units first!).',
      'Magnification has a × prefix and NO units (write "× 2.0", NEVER "2 cm").',
      '1 cm = 10 mm; 1 mm = 1,000 µm.',
      'Always include exact view (Dorsal / Ventral / Lateral / T.S. / L.S.) inside the title!',
    ],
    topicSummary:
      'Biological diagrams reward crisp scientific clarity—sharp HB pencil, continuous unshaded outlines, straight non-crossing guidelines without arrowheads, accurate proportions, and exact titles. Unit-matched magnification math (M = I ÷ A) locks in dependable top marks on both WAEC and JAMB.',
    practiceQuestions: [
      {question: 'State five strict rules you must obey when drawing a biological specimen in WAEC Paper 3.', answer: 'Use sharp HB pencil only, draw clean continuous lines, never shade, use straight ruler label lines without arrowheads and never crossing, draw large (6–10 cm), and add a proper title + magnification.'},
      {question: 'A student draws a bean seed 6.0 cm long. The actual seed measures 15 mm long. Calculate the drawing magnification.', answer: 'Convert 6.0 cm = 60 mm. M = 60 ÷ 15 = × 4.0.'},
      {question: 'Distinguish between T.S. (transverse section) and L.S. (longitudinal section).', answer: 'T.S. cuts across the width (perpendicular to the long axis); L.S. cuts straight down the full length (parallel to the long axis).'},
      {question: 'A microscope eyepiece reads ×10 and the high-power objective lens reads ×40. What is the total magnification?', answer: 'Total magnification = 10 × 40 = × 400.'},
      {question: 'Why must magnification NEVER carry units such as cm or mm?', answer: 'Because identical units in numerator and denominator cancel out completely—magnification is a pure dimensionless ratio.'},
      {question: 'A printed diagram of a mitochondrion is 36 mm long at × 12,000 magnification. Find its actual length in µm.', answer: '36 mm = 36,000 µm. Actual = 36,000 ÷ 12,000 = 3.0 µm.'},
    ],
  },
  {
    id: 'ss3-biology-t3-s4',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'biology',
    order: 23,
    title: 'WAEC Paper I & II Full Mock',
    summary:
      'High-yield timed practice exam covering all three SSS years: objective-style concepts, structured essay strategies, marking-scheme phrasing, and full worked solutions.',
    readMinutes: 20,
    notes: [],
    introduction:
      'Knowing Biology inside your head is different from scoring A1 under strict WAEC clock pressure! This complete revision mock blends SS1 cell/ecology basics, SS2 systems/reproduction, and SS3 genetics/evolution into authentic exam-style questions paired with step-by-step marking-scheme answers so you practise scoring every single point.',
    definitions: [
      {term: 'Command Word: State / List', meaning: 'Give short, direct factual points—zero long essay paragraphs needed (saves precious exam time!).'},
      {term: 'Command Word: Describe', meaning: 'Give an ordered step-by-step account of WHAT happens or what a structure looks like.'},
      {term: 'Command Word: Explain', meaning: 'Give the scientific REASON WHY or HOW something happens (use cause → effect links like "therefore", "because").'},
      {term: 'Command Word: Differentiate / Compare', meaning: 'Present a clean side-by-side table contrasting matching features on every single row.'},
      {term: 'Paper 1 (Objective)', meaning: '50 multiple-choice questions across the full SS1–SS3 syllabus (50 marks, 50 minutes — 1 minute per question!).'},
      {term: 'Paper 2 (Theory / Essay)', meaning: 'Structured short-answer Section A + choice of long essay questions in Section B demanding clear diagrams, genetic crosses, and exact terminology.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Smart WAEC Paper 2 Exam Time Strategy (100% Mark Capture)',
        paragraphs: ['Strong students lose grades simply from running out of time on Question 4! Follow this blueprint:'],
        bullets: [
          'First 5 minutes: Scan ALL essay choices carefully—pick the questions where you know EVERY sub-part (especially tables, genetic crosses, and labelled diagrams).',
          'Always answer "Differentiate" using a clean ruled 3-column table (Feature | A | B) — examiners award marks in seconds!',
          'Never skip a sub-part completely: even partial accurate points earn 1–2 rescue marks.',
          'Reserve final 10 minutes: Check exact units, genetic gametes, allele legends (e.g. "Let T = tall, t = dwarf"), and biological spelling.',
        ],
      },
      {
        heading: 'Section A Rapid Self-Check (6 High-Yield Mock Prompts)',
        paragraphs: ['Try answering these aloud on rough paper before checking the worked solutions & practice key below:'],
        bullets: [
          'Q1 (Cell Biology): Why does a red blood cell burst in distilled water while a plant onion cell merely turns turgid?',
          'Q2 (Ecology): Trace energy flow through Grass → Grasshopper → Lizard → Hawk and explain why food chains rarely exceed 5 links.',
          'Q3 (Transport): Compare arteries, veins, and capillaries in wall thickness, lumen width, and valve presence.',
          'Q4 (Homeostasis): Explain why diabetic patients pass sweet glucose-rich urine.',
          'Q5 (Reproduction): Explain why fertilization happens in the oviduct and distinguish pollination from fertilization.',
          'Q6 (Genetics): Calculate probability of an SS child from an AS × AS marriage vs an AA × AS marriage.',
        ],
      },
    ],
    typesList: [
      {name: 'SS1 Core Cluster', description: 'Cells, diffusion/osmosis, enzymes, food tests, ecology, nutrients.', example: '~30% of WAEC Paper 1 & 2 marks.'},
      {name: 'SS2 Core Cluster', description: 'Transport, breathing, kidney, nervous, reproduction, fruits, cycles.', example: '~35% of WAEC Paper 1 & 2 marks.'},
      {name: 'SS3 Core Cluster', description: 'Genetics, blood groups, DNA, evolution, skin, immunity, biotech.', example: '~35% of WAEC Paper 1 & 2 marks.'},
      {name: 'Marking-Scheme Precision', description: 'Exact biological keywords unlock full scores.', example: '"Active transport requires ATP" (not "uses energy to push").'},
    ],
    characteristics: [
      'Paper 1 objective questions frequently disguise the right answer by testing exceptions (e.g. "EXCEPT", "NOT", "FALSE"). Underline negative words immediately!',
      'Every genetic cross essay MUST start with a clear Key/Legend ("Let A = normal, a = albino") and Parental Phenotypes → Genotypes → Gametes → Punnett Square → F₁ Phenotypic Ratio!',
    ],
    advantages: [
      'Practising full timed mock sections builds exam stamina, kills panic, and reveals weak topics while time remains to revise.',
    ],
    disadvantages: [
      'Passively reading answers without actually writing out crosses and diagrams fools memory under real exam pressure.',
    ],
    table: {
      title: 'Quick Mock Comparison Answer: Arteries vs Veins vs Capillaries',
      headers: ['Feature', 'Arteries', 'Veins', 'Capillaries'],
      rows: [
        ['Direction of Flow', 'AWAY from heart', 'TOWARD heart', 'Links arterioles to venules'],
        ['Wall Thickness', 'Thick, muscular & elastic', 'Thinner & less muscular', 'One-cell-thick (endothelium)'],
        ['Lumen Width', 'Narrow', 'Wide', 'Microscopic (1 RBC wide)'],
        ['Valves', 'Absent (except aorta/pulm.)', 'Present (stop backflow)', 'Absent'],
        ['Blood Pressure', 'Very high (pulsing)', 'Low & steady', 'Dropping rapidly'],
      ],
    },
    diagram: {
      title: '10% Energy Transfer Rule Across a 4-Step Food Chain',
      ascii:
        '  [Grass: 10,000 J] --(10%)--> [Locust: 1,000 J] --(10%)--> [Lizard: 100 J] --(10%)--> [Hawk: 10 J]\n' +
        '    (90% lost as heat/respiration/faeces at EVERY single trophic step!)',
      description: 'Because ~90% of chemical energy dissipates at each step, very little energy remains beyond 4–5 trophic levels.',
    },
    workedExamples: [
      {
        problem: 'Full WAEC Essay Drill: Two normal-skinned parents (both heterozygous carriers for albinism, Aa) have 4 children planned. Present a complete marks-earning genetic cross showing F₁ phenotypes, genotypes, and exact probabilities.',
        steps: [
          'Key: Let A = normal skin pigmentation (dominant); a = albinism (recessive).',
          'Parental Phenotypes: Normal Male × Normal Female | Genotypes: Aa × Aa.',
          'Gametes formed by meiosis: (A, a) × (A, a).',
          'Offspring combinations: AA (normal), Aa (normal carrier), Aa (normal carrier), aa (albino).',
          'Genotypic ratio: 1 AA : 2 Aa : 1 aa | Phenotypic ratio: 3 Normal : 1 Albino (75% normal : 25% albino).',
        ],
        answer: 'Ratio = 3 Normal (1 AA : 2 Aa) : 1 Albino (aa). Independent risk per pregnancy = 25% albino.',
      },
    ],
    keyPoints: [
      'Underline negative words ("NOT", "EXCEPT") in Paper 1 MCQs!',
      'Always present "Differentiate" answers in a ruled 3-column table.',
      'Always begin genetic essays with a clear Legend + Parental Phenotypes + Genotypes + Gametes + Ratios.',
      'Food chains stop at 4–5 links because ~90% energy is lost at each trophic transfer.',
      'Check every sub-question answered before closing your booklet.',
    ],
    topicSummary:
      'Consistent timed rehearsal across SS1–SS3 mock questions sharpens exam speed, marking-scheme keyword accuracy, neat comparison tables, complete genetic cross presentations, and objective trap avoidance—turning deep Biology knowledge into a reliable A1 score.',
    practiceQuestions: [
      {question: 'Why does a mammalian red blood cell burst in distilled water while an onion epidermal cell merely becomes turgid?', answer: 'Water enters both by osmosis. The RBC lacks a rigid cell wall so its flexible plasma membrane ruptures (haemolysis); the onion cell possesses a tough cellulose cell wall resisting outward pressure.'},
      {question: 'Explain why food chains seldom contain more than four or five trophic levels.', answer: 'Approximately 90% of energy is lost at each step via respiration heat, movement, excretion, and undigested parts—leaving too little energy to sustain another predator level.'},
      {question: 'Why does a person with untreated diabetes mellitus excrete glucose in their urine?', answer: 'Lack of insulin drives blood glucose so high that it exceeds the maximum reabsorption capacity (renal threshold) of the kidney proximal convoluted tubules, spilling surplus sugar into urine.'},
      {question: 'State two clear differences between pollination and fertilization in flowering plants.', answer: 'Pollination is the physical transfer of pollen from anther to stigma (can be aided by wind/insects); fertilization is the internal fusion of haploid male and female gametes forming a diploid zygote inside the ovule.'},
      {question: 'State one major structural adaptation each for: (a) alveoli, (b) intestinal villi, and (c) root hairs.', answer: '(a) One-cell-thick moist wall with dense capillaries for rapid gas diffusion; (b) Finger-like folded surface with microvilli + lacteal for fast absorption; (c) Long slender projection expanding surface area for water/mineral uptake.'},
      {question: 'Give three differences between aerobic and anaerobic respiration in human muscle cells.', answer: 'Aerobic uses O₂, breaks glucose completely into CO₂ + H₂O, and yields ~38 ATP; anaerobic lacks O₂, converts glucose partially into lactic acid, and yields only 2 ATP.'},
    ],
  },
  {
    id: 'ss3-biology-t3-s5',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'biology',
    order: 24,
    title: 'JAMB Biology Rapid Revision',
    summary:
      'Ultra-high-yield JAMB UTME sprint sheet covering top-tested facts, scientist discoveries, nutrient deficiencies, classic plant/animal distinctions, and rapid-fire solved UTME drills.',
    readMinutes: 17,
    notes: [],
    introduction:
      'With only 40 questions and rapid UTME clock pacing, JAMB Biology rewards instant recall of classic distinctions, scientist breakthroughs, vitamin deficiencies, genetic ratios, and tricky ecological terms! Keep this complete offline rapid-revision sheet close for razor-sharp final prep.',
    definitions: [
      {term: 'Robert Hooke (1665)', meaning: 'First scientist to observe and name hollow "cells" inside cork slices under a primitive microscope.'},
      {term: 'Anton van Leeuwenhoek', meaning: 'First to observe living single-celled organisms ("animalcules"), bacteria, and sperm cells.'},
      {term: 'Gregor Mendel', meaning: 'Father of modern genetics—discovered laws of segregation and independent assortment using pea plants.'},
      {term: 'Charles Darwin', meaning: 'Proposed evolution through natural selection after studying Galápagos finches aboard HMS Beagle.'},
      {term: 'Louis Pasteur', meaning: 'Disproved spontaneous generation, developed pasteurization, and advanced germ theory and vaccines (rabies/anthrax).'},
      {term: 'Watson & Crick (with Franklin)', meaning: 'Elucidated the double-helix three-dimensional structure of DNA (1953).'},
      {term: 'Deficiency Disease', meaning: 'Specific clinical illness triggered by prolonged shortage of a single essential vitamin or mineral (e.g. scurvy = Vitamin C; rickets = Vitamin D/Ca).'},
      {term: 'UTME Trap Alert', meaning: 'Watch out for tricky wording: "NOT a feature", "which organ MAKES vs STORES bile", and "maize grain = fruit, NOT seed!".'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Top 12 Most Frequently Tested JAMB Biology Facts',
        paragraphs: ['These classic high-frequency items appear nearly every single UTME year:'],
        bullets: [
          '1. Organ that MAKES bile = LIVER; Organ that STORES bile = GALLBLADDER (bile contains NO digestive enzymes—it emulsifies fats!).',
          '2. Organ that MAKES urea (deamination) = LIVER; Organ that EXCRETES urea = KIDNEY.',
          '3. Site of photosynthesis light stage = GRANA (thylakoids); Dark stage (Calvin cycle) = STROMA of chloroplast.',
          '4. Powerhouse of cell (ATP) = MITOCHONDRION; Protein factory = RIBOSOME; Suicide bag (digestive enzymes) = LYSOSOME.',
          '5. Euglena shows BOTH plant (chloroplasts/chlorophyll) and animal (flagellum/eyespot/no cell wall) traits!',
          '6. Virus is borderline living/non-living: crystallizes outside host, replicates strictly inside living host cells.',
          '7. Xylem conducts water/minerals UP (dead lignified); Phloem translocates sucrose UP & DOWN (living sieve tubes + companion cells).',
          '8. Maize grain = FRUIT (caryopsis, 2 scars); Yam = STEM tuber; Cassava = ROOT tuber; Onion = BULB; Ginger = RHIZOME.',
          '9. Universal Donor = O−; Universal Recipient = AB+; Fertilization = Oviduct; Implantation = Uterus.',
          '10. Blood clotting needs Platelets + Vitamin K + Ca²⁺ + Fibrinogen → Fibrin mesh.',
          '11. Nitrification: NH₄⁺ --(Nitrosomonas)--> NO₂⁻ --(Nitrobacter)--> NO₃⁻. Denitrification = Pseudomonas (waterlogged).',
          '12. Clean air indicator = LICHENS; Clean water = Mayfly nymph; Polluted water = Bloodworm / Tubifex.',
        ],
      },
    ],
    typesList: [
      {name: 'Vitamins A, B1, C, D, K', description: 'Classic deficiency matching questions.', example: 'A→Night blindness, B1→Beriberi, C→Scurvy, D→Rickets, K→Poor clotting.'},
      {name: 'Key Minerals', description: 'Iron, Iodine, Calcium, Phosphorus.', example: 'Fe→Anaemia, I→Goitre, Ca→Weak bones/teeth.'},
      {name: 'Insect Mouthparts', description: 'Match insect precisely to feeding mode.', example: 'Mosquito=piercing/sucking; Housefly=sponging; Butterfly=siphoning; Grasshopper=biting/chewing.'},
      {name: 'Plant Hormones', description: 'Quick matching drill.', example: 'Auxin→phototropism; Ethylene→ripening; ABA→stomatal closure/dormancy.'},
    ],
    characteristics: [
      'Always read ALL four options (A, B, C, D) before clicking—two options often sound tempting, one is strictly exact.',
      'Eliminate clearly wrong choices immediately to cut guessing errors drastically.',
      'Keep key ratios locked in mind: 3:1 (monohybrid F₂), 1:1 (test cross), 1:2:1 (incomplete dominance), 9:3:3:1 (dihybrid F₂).',
    ],
    advantages: [
      'Having core comparisons, scientists, organs, vitamins, and ratios in one offline summary supercharges UTME speed and confidence.',
    ],
    disadvantages: [
      'Rapid memorization works BEST after reading the full textbook chapters above—never rely on flashcards alone without understanding mechanisms!',
    ],
    table: {
      title: 'JAMB High-Yield Vitamin & Mineral Deficiency Table',
      headers: ['Nutrient', 'Major Food Source', 'Deficiency Disease', 'Key Symptom'],
      rows: [
        ['Vitamin A', 'Palm oil, carrots, leafy greens', 'Night blindness', 'Poor twilight vision'],
        ['Vitamin B₁ (Thiamine)', 'Whole grains, beans, liver', 'Beriberi', 'Weak nerves & muscles'],
        ['Vitamin C (Ascorbic acid)', 'Oranges, guava, tomatoes', 'Scurvy', 'Bleeding spongy gums'],
        ['Vitamin D', 'Sunlight, fish oil, milk', 'Rickets (kids)', 'Soft bowed leg bones'],
        ['Vitamin K', 'Green leafy vegetables', 'Poor blood clotting', 'Prolonged bleeding'],
        ['Iron (Fe)', 'Liver, spinach, beans', 'Anaemia', 'Fatigue, pale eyelids'],
        ['Iodine (I)', 'Iodized salt, seafood', 'Simple Goitre', 'Swollen front neck'],
      ],
    },
    diagram: {
      title: 'Five Classic Plant Propagation Types (Fast Recall)',
      ascii:
        '  Yam         --> Stem tuber ("eyes")     |   Cassava --> Root tuber\n' +
        '  Ginger      --> Rhizome (horizontal)    |   Onion   --> Bulb (fleshy leaves)\n' +
        '  Cocoyam     --> Corm (vertical solid)   |   Banana  --> Sucker',
      description: 'Never mix up yam (stem tuber) with cassava (root tuber) or onion (bulb) with ginger (rhizome) on UTME!',
    },
    workedExamples: [
      {
        problem: 'Rapid UTME Drill: Which of the following correctly lists the pathway of a nerve impulse during a simple reflex action?',
        steps: [
          'Stimulus hits RECEPTOR → travels inward via SENSORY neurone → crosses RELAY neurone in spinal cord → travels outward via MOTOR neurone → triggers EFFECTOR muscle/gland.',
        ],
        answer: 'Receptor → Sensory neurone → Relay (association) neurone → Motor neurone → Effector.',
      },
    ],
    keyPoints: [
      'Liver MAKES bile & urea; Gallbladder STORES bile; Kidney EXCRETES urea.',
      'Vitamins: A (night blindness), B1 (beriberi), C (scurvy), D (rickets), K (clotting).',
      'Xylem = dead/UP (water); Phloem = living/BOTH ways (food).',
      'Ribosome = protein; Mitochondrion = ATP; Lysosome = digestion; Chloroplast = photosynthesis.',
      'Congratulations on finishing all 72 complete offline SSS Biology textbook chapters (SS1 + SS2 + SS3)!',
    ],
    topicSummary:
      'Rapid UTME mastery brings together all three SSS Biology years—scientists, cell organelles, vitamin deficiencies, blood/hormone facts, plant organs, genetics ratios, ecology indicators, and sharp option elimination—preparing you to walk into JAMB and WAEC ready for distinction.',
    practiceQuestions: [
      {question: 'Which organ manufactures bile, which stores it, and what is bile’s exact role in fat digestion?', answer: 'The liver manufactures bile; the gallbladder stores it. Bile emulsifies large fat droplets into tiny droplets (increasing surface area for lipase); it contains NO enzymes.'},
      {question: 'Match each deficiency to the missing vitamin or mineral: (a) Scurvy, (b) Rickets, (c) Goitre, (d) Night blindness, (e) Beriberi.', answer: '(a) Vitamin C, (b) Vitamin D (or Calcium), (c) Iodine, (d) Vitamin A, (e) Vitamin B₁.'},
      {question: 'Name the exact sites inside the chloroplast where (a) light-dependent stage and (b) light-independent (dark) stage occur.', answer: '(a) Grana (thylakoid membranes); (b) Stroma.'},
      {question: 'Classify the storage organ of: (a) yam, (b) cassava, (c) onion, (d) ginger, and (e) cocoyam.', answer: '(a) Stem tuber, (b) Root tuber, (c) Bulb, (d) Rhizome, (e) Corm.'},
      {question: 'Identify the insect vector for: (a) Malaria, (b) Sleeping sickness, (c) Yellow fever, and (d) Cholera.', answer: '(a) Female Anopheles mosquito, (b) Tsetse fly, (c) Aedes mosquito, (d) Housefly (mechanical vector on feet/mouthparts).'},
      {question: 'Why is Euglena often debated as bridging plants and animals?', answer: 'Plant traits: chlorophyll/chloroplasts for photosynthesis and paramylum starch storage. Animal traits: flexible pellicle (no cell wall), swimming flagellum, light-sensitive eyespot, and contractile vacuole.'},
    ],
  },
];
