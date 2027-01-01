import type {LessonTopic} from '../../types';

export const CHEM_SS2_T3A_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-chem-7',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 17,
    title: 'Nitrogen, Sulphur & Their Compounds',
    summary:
      'Allotropes of sulphur (rhombic, monoclinic, plastic), Frasch mining, H₂S properties/test, SO₂ bleaching & acid rain, and uses of H₂SO₄.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Yellow powdery sulphur lies deep underground—yet mined cleanly with superheated steam (Frasch process), it fuels vulcanized car tyres, gunpowder, matches, and sulphuric acid (H₂SO₄), often called the "King of Chemicals" because virtually every modern industry runs on it!',
    definitions: [
      {term: 'Allotropes of Sulphur', meaning: 'Rhombic (α, stable below 96°C, octahedral crystals), Monoclinic (β, stable 96–119°C, needle crystals), and Plastic (rubbery amorphous cooled fast in water).'},
      {term: 'Transition Temperature (96°C)', meaning: 'Exact temperature at which rhombic sulphur transforms reversibly into monoclinic sulphur.'},
      {term: 'Frasch Process', meaning: 'Extracting underground sulphur by pumping superheated water (~170°C) to melt it and compressed hot air to force molten sulphur upward.'},
      {term: 'Hydrogen Sulphide (H₂S)', meaning: 'Toxic colourless rotten-egg-smelling weak acid gas; strong reducing agent turning lead(II) ethanoate paper jet BLACK (PbS)!'},
      {term: 'Sulphur(IV) Oxide (SO₂)', meaning: 'Choking pungent acidic gas; bleaches temporarily by REDUCTION and decolourizes purple KMnO₄ & turns orange K₂Cr₂O₇ green.'},
      {term: 'Vulcanization', meaning: 'Heating soft sticky natural rubber with ~3–5% sulphur to build strong cross-link bridges making tough heat-resistant car tyres.'},
    ],
    formulas: [
      {label: 'H₂S Test (Lead Ethanoate)', expression: 'Pb(CH₃COO)₂(aq) + H₂S(g) → PbS(s)↓ (BLACK!) + 2CH₃COOH'},
      {label: 'Lab Prep of SO₂', expression: 'Na₂SO₃(s) + 2HCl(aq) → 2NaCl(aq) + H₂O(l) + SO₂(g)↑'},
    ],
    sections: [
      {
        heading: 'Comparing SO₂ Bleaching vs Cl₂ Bleaching',
        paragraphs: ['Always highlight oxidation vs reduction and permanence!'],
        bullets: [
          'SO₂ bleaches by REDUCTION (removes oxygen from dyes) → TEMPORARY! Exposed to air O₂, bleached straw/paper slowly yellows back!',
          'Cl₂ bleaches by OXIDATION (adds [O] via HOCl) → PERMANENT bright white!',
        ],
      },
      {
        heading: 'H₂SO₄: Three Distinct Roles ("King of Chemicals")',
        paragraphs: ['Sulphuric acid transforms behaviour depending on dilution and heat:'],
        bullets: [
          '1. Strong dibasic acid (dilute): Neutralizes bases, fizzes with metals (H₂) & carbonates (CO₂).',
          '2. Dehydrating agent (conc.): Rips H & O (as H₂O) straight out of sugar turning white sucrose into towering spongy black carbon! (C₁₂H₂₂O₁₁ → 12C + 11H₂O).',
          '3. Oxidizing agent (hot conc.): Oxidizes unreactive copper yielding SO₂ gas (Cu + 2H₂SO₄ → CuSO₄ + 2H₂O + SO₂↑).',
        ],
      },
    ],
    typesList: [
      {name: 'Rhombic Sulphur (α)', description: 'Bright yellow octahedral; stable below 96°C.', example: 'Normal room-temp sulphur.'},
      {name: 'Monoclinic Sulphur (β)', description: 'Pale yellow needle crystals; stable 96–119°C.', example: 'Melted & slowly cooled crust.'},
      {name: 'Plastic Sulphur', description: 'Rubbery brown elastic chains (reverts slowly to rhombic!).', example: 'Boiling sulphur poured into cold water.'},
      {name: 'H₂S (Rotten Egg Gas)', description: 'Strong reducer; precipitates coloured metal sulphides.', example: 'PbS (black), ZnS (white), CdS (yellow).'},
    ],
    characteristics: [
      'A country’s industrial output was historically estimated straight from its annual sulphuric acid (H₂SO₄) tonnage!',
      'Conc. H₂SO₄ turns blue hydrated CuSO₄·5H₂O white by stripping its water of crystallization.',
      'Acid rain forms when SO₂ and NO₂ dissolve in clouds → H₂SO₃/H₂SO₄/HNO₃ eroding marble statues and killing forest lakes.',
    ],
    advantages: [
      'Vulcanized tyres, lead-acid car batteries, fertilizers, soaps, paints, and pharmaceuticals all depend on sulphur compounds.',
    ],
    disadvantages: [
      'H₂S gas is fatally toxic (even deadlier than CO at high ppm!); SO₂ causes asthma and devastating acid rain.',
    ],
    table: {
      title: 'Quick Comparison: H₂S vs SO₂',
      headers: ['Property', 'Hydrogen Sulphide (H₂S)', 'Sulphur(IV) Oxide (SO₂)'],
      rows: [
        ['Smell', 'Rotten eggs (very toxic!)', 'Sharp choking burnt matches'],
        ['Identification Test', 'Lead ethanoate paper → BLACK PbS', 'K₂Cr₂O₇ orange → GREEN'],
        ['Redox Behaviour', 'Strong reducing agent (deposits yellow S!)', 'Reducing agent (oxidizing vs H₂S!)'],
        ['Bleaching Action', 'None', 'Temporary reduction bleach'],
      ],
    },
    diagram: {
      title: 'Transition Temperature Linking Sulphur Allotropes',
      ascii:
        '  [ Rhombic (α) ]  <====(96°C)====>  [ Monoclinic (β) ]  --(119°C)-->  Liquid  --(444°C)-->  Gas\n' +
        '   (below 96°C)                      (needle crystals)',
      description: 'Below 96°C rhombic sulphur is thermodynamically stable; warming past 96°C converts crystals into monoclinic needles.',
    },
    workedExamples: [
      {
        problem: 'Explain what is observed when concentrated H₂SO₄ is poured onto white table sugar (sucrose, C₁₂H₂₂O₁₁) in a beaker, and name the exact property of H₂SO₄ shown.',
        steps: [
          'Conc. H₂SO₄ aggressively strips hydrogen and oxygen elements in a 2:1 ratio (as water, H₂O) out of the carbohydrate molecule.',
          'White sugar turns brown then swells into a steaming black porous tower of pure carbon!',
        ],
        answer: 'White sugar chars into steaming black spongy carbon (dehydrating property of conc. H₂SO₄).',
      },
    ],
    keyPoints: [
      'Sulphur transition temperature = 96°C (Rhombic ↔ Monoclinic).',
      'Frasch process melts underground sulphur using superheated water (170°C).',
      'H₂S smells of rotten eggs → blackens lead ethanoate paper (PbS!).',
      'SO₂ bleaches temporarily (reduction) & turns orange K₂Cr₂O₇ green.',
      'Conc. H₂SO₄ dehydrates sugar → black carbon AND turns blue CuSO₄ white!',
    ],
    topicSummary:
      'Sulphur transitions across rhombic, monoclinic, and plastic allotropes mined by Frasch steam jets. Its iconic compounds—rotten-egg H₂S, reducing/bleaching SO₂, and multifunctional "King of Chemicals" H₂SO₄—drive vulcanization, fertilizers, batteries, and acid-rain chemistry.',
    practiceQuestions: [
      {question: 'Name the three main allotropes of sulphur and state the transition temperature between the two crystalline forms.', answer: 'Rhombic, monoclinic, and plastic sulphur. Transition temperature = 96°C.'},
      {question: 'Why does the Frasch process pump superheated water at ~170°C instead of ordinary boiling water (100°C)?', answer: 'Sulphur melts at ~119°C; pressurized superheated water at 170°C stays liquid hot enough to melt underground sulphur cleanly.'},
      {question: 'Distinguish between bleaching by SO₂ and bleaching by Cl₂.', answer: 'SO₂ bleaches temporarily by reduction (air re-oxidizes dyes); Cl₂ bleaches permanently by oxidation (via HOCl).'},
      {question: 'State the exact chemical test for H₂S gas and write the equation.', answer: 'Turns damp lead(II) ethanoate paper black: Pb(CH₃COO)₂ + H₂S → PbS↓ + 2CH₃COOH.'},
      {question: 'Explain why SO₂ is called a reducing agent against KMnO₄ yet an oxidizing agent against H₂S.', answer: 'It loses electrons reducing purple KMnO₄ → colourless Mn²⁺, but gains electrons oxidizing H₂S → yellow S deposit (SO₂ + 2H₂S → 3S + 2H₂O).'},
      {question: 'State three distinct chemical properties of concentrated H₂SO₄.', answer: 'Dehydrating agent (chars sugar), strong oxidizing agent (when hot), and drying agent (hygroscopic, except for alkaline NH₃).'},
    ],
  },
  {
    id: 'ss2-chem-8',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 18,
    title: 'Volumetric Analysis (Titration)',
    summary:
      'Advanced SS2 WAEC Paper 3 titration drills: finding water of crystallization (x in Na₂CO₃·xH₂O), unknown relative atomic mass (M), percentage impurity, and molar mass of unknown acids.',
    readMinutes: 17,
    notes: [],
    introduction:
      'In SS2 & WAEC practical exams, titration goes beyond simply finding molarity—you use that burette drop to solve detective mysteries like: "How many water molecules hide inside washing soda crystals?" or "What is the unknown element X in X₂CO₃?" One clean mole-bridge template cracks every single variation!',
    definitions: [
      {term: 'Molar Mass Determination', meaning: 'Dividing known mass concentration (g/dm³) by titrated molarity (mol/dm³): M = Mass Conc ÷ Molarity.'},
      {term: 'Water of Crystallization Titration', meaning: 'Finding x in Na₂CO₃·xH₂O by titrating hydrated solution against standard acid to find anhydrous M, then subtracting anhydrous mass!'},
      {term: 'Percentage Impurity', meaning: '% Impurity = 100% − % Purity (assuming impurity does NOT react with acid/base).'},
      {term: 'Mole Ratio Derivation', meaning: 'Finding nₐ/nᵦ experimentally when acid basicity is unknown using (CₐVₐ)/(CᵦVᵦ) = nₐ/nᵦ.'},
      {term: 'Primary Standard', meaning: 'A pure, dry, non-deliquescent solid of high molar mass (e.g., anhydrous Na₂CO₃ or oxalic acid) weighed directly to prepare exact molar solutions.'},
      {term: 'Back Titration', meaning: 'Indirect titration adding known excess standard acid/base to an insoluble solid, then titrating the remaining unreacted excess.'},
    ],
    formulas: [
      {label: 'Finding Molar Mass from Titration', expression: 'M (g/mol) = Mass Concentration (g/dm³) ÷ Molarity (mol/dm³)'},
      {label: 'Finding Water Molecules (x)', expression: 'x = (M_hydrated − M_anhydrous) ÷ 18'},
    ],
    sections: [
      {
        heading: 'Four-Step Detective Formula for Unknown x in Na₂CO₃·xH₂O',
        paragraphs: ['This exact calculation shows up repeatedly on WAEC Paper 3!'],
        bullets: [
          '1. Find Molarity Cᵦ of carbonate from titration: (CₐVₐ)/(CᵦVᵦ) = 2/1.',
          '2. Find Hydrated Molar Mass: M_hydrated = (given g/dm³) ÷ Cᵦ.',
          '3. Subtract anhydrous Na₂CO₃ (106 g/mol): Mass of xH₂O = M_hydrated − 106.',
          '4. Divide by 18 (Mr of H₂O): x = (M_hydrated − 106) ÷ 18 → round to nearest whole integer!',
        ],
      },
      {
        heading: 'Finding Unknown Relative Atomic Mass & Percentage Purity',
        paragraphs: ['The exact same molar-mass bridge solves unknown metal carbonates (X₂CO₃) and industrial purity assays:'],
        bullets: [
          'Unknown metal X in X₂CO₃: find M(X₂CO₃) = (g/dm³) ÷ Cᵦ, subtract CO₃²⁻ (60 g/mol), then divide by 2 to identify X (e.g., 23 = Na, 39 = K).',
          'Percentage purity: compute pure reacting mass concentration (C_pure × M_pure), divide by weighed impure sample concentration, and multiply by 100%.',
        ],
      },
    ],
    typesList: [
      {name: 'Finding Unknown Acid Basicity', description: 'Solve nᵦ/nₐ ratio cleanly.', example: '1 : 2 ratio proves acid is dibasic (like H₂SO₄ or H₂C₂O₄)!'},
      {name: 'Finding Unknown Metal M', description: 'Solve M(M₂CO₃) → subtract 60 (CO₃) → divide by 2!', example: 'If M = 106 → (106−60)/2 = 23 → Sodium (Na)!'},
      {name: 'Double Titration (Intro)', description: 'Uses phenolphthalein first then methyl orange.', example: 'Separates NaOH + Na₂CO₃ mixtures cleanly.'},
      {name: 'Purity Assay', description: 'Compares pure reacting mass vs weighed dirty sample.', example: 'Checks industrial limestone or soda ash purity.'},
    ],
    characteristics: [
      'NEVER round intermediate molarity harshly (keep 4 sig figs inside working, round final answer to 3 sig figs or nearest integer for x!).',
      'Always write units beside EVERY single intermediate result (mol/dm³, g/dm³, g/mol)!',
    ],
    advantages: [
      'Replaces expensive instrumental analysis for calculating hydration, purity, and formula weights in school and factory labs.',
    ],
    disadvantages: [
      'Careless intermediate rounding shifts calculated x from 10 down to 9 or 11—costing easy marks!',
    ],
    table: {
      title: 'Quick Formula Cheat Sheet for Advanced WAEC Titrations',
      headers: ['Question Asks For…', 'Direct Mathematical Step'],
      rows: [
        ['Molarity Cᵦ', 'Cᵦ = (Cₐ × Vₐ × nᵦ) ÷ (Vᵦ × nₐ)'],
        ['Molar Mass M', 'M = Conc (g/dm³) ÷ Molarity (mol/dm³)'],
        ['x in Salt·xH₂O', 'x = (M_hyd − M_anhyd) ÷ 18'],
        ['% Purity', '(Pure g/dm³ ÷ Sample g/dm³) × 100%'],
        ['Unknown Ar in X₂CO₃', 'Ar(X) = [M(X₂CO₃) − 60] ÷ 2'],
      ],
    },
    diagram: {
      title: 'Titration Deduction Flow (Washing Soda Hydration)',
      ascii:
        '  [Titre Vₐ] -> [Cᵦ (mol/dm³)] -> [M_hydrated = (g/dm³) ÷ Cᵦ] -> [(M - 106) ÷ 18 = x!]',
      description: 'Four linked lines turn one burette volume directly into the crystal hydration integer x.',
    },
    workedExamples: [
      {
        problem: 'A solution holds 14.3 g/dm³ of hydrated Na₂CO₃·xH₂O. 25.0 cm³ of it required 25.00 cm³ of 0.100 M HCl for neutralization. Calculate x. (Na=23, C=12, O=16, H=1)',
        steps: [
          'Equation: Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂ (nₐ=2, nᵦ=1).',
          'Cᵦ = (0.100 × 25.0 × 1) ÷ (25.0 × 2) = 0.0500 mol/dm³.',
          'M_hydrated = 14.3 ÷ 0.0500 = 286 g/mol.',
          'Anhydrous Na₂CO₃ = 2(23) + 12 + 3(16) = 106 g/mol.',
          '18x = 286 − 106 = 180 → x = 180 ÷ 18 = 10!',
        ],
        answer: 'x = 10 → Formula is Na₂CO₃·10H₂O (washing soda).',
      },
    ],
    keyPoints: [
      'M = Mass Conc (g/dm³) ÷ Molarity (mol/dm³).',
      'x in Salt·xH₂O = (M_hydrated − M_anhydrous) ÷ 18.',
      'Keep 4 significant figures during working to prevent rounding drift!',
      '% Impurity = 100% − % Purity.',
      'Always state balanced equation right at the top of your calculation!',
    ],
    topicSummary:
      'Advanced volumetric titrations crack unknown molar masses, hydration integers (x in Na₂CO₃·xH₂O), unknown atomic masses, and industrial % purity cleanly through consistent mole-ratio bridges.',
    practiceQuestions: [
      {question: 'Calculate the mass concentration (g/dm³) of a 0.050 M solution of Na₂CO₃ (Mr = 106).', answer: '0.050 × 106 = 5.30 g/dm³.'},
      {question: '25.0 cm³ of an unknown metal carbonate X₂CO₃ (6.9 g/dm³) neutralized 25.00 cm³ of 0.100 M HCl. Find Ar(X).', answer: 'Cᵦ = (0.100×25)÷(25×2) = 0.050 M → M = 6.9÷0.050 = 138 g/mol → 2X + 60 = 138 → 2X = 78 → Ar(X) = 39 (Potassium, K!).'},
      {question: 'Find x in hydrated ethanedioic acid H₂C₂O₄·xH₂O if M_hydrated = 126 g/mol (H=1, C=12, O=16).', answer: 'Anhydrous H₂C₂O₄ = 2+24+64 = 90 → 18x = 126 − 90 = 36 → x = 2!'},
      {question: 'Why must a student NEVER blow the last tiny drop left inside a standard volumetric pipette?', answer: 'Pipettes are calibrated ("to deliver") accounting specifically for that tiny remaining tip film; blowing it adds excess volume.'},
      {question: 'If 8.0 g/dm³ impure KOH contains 85% pure KOH, find the pure mass concentration.', answer: '0.85 × 8.0 = 6.80 g/dm³.'},
      {question: 'State the exact equation relating % Purity and % Impurity.', answer: '% Impurity = 100% − % Purity.'},
    ],
  },
  {
    id: 'ss2-chem-9',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 19,
    title: 'Qualitative Analysis (Ion Tests)',
    summary:
      'Complete WAEC Paper 3 cation tests (NaOH & aqueous NH₃ stepwise precipitates for Zn²⁺, Al³⁺, Pb²⁺, Ca²⁺, Cu²⁺, Fe²⁺, Fe³⁺, NH₄⁺), anion tests, and flame colours.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Hand a chemist an unlabelled vial of clear mystery salt liquid—within sixty seconds of adding a few drops of NaOH and ammonia, a sudden sky-blue gel, dirty-green rust, or vanishing white cloud unmasks EVERY single hidden ion inside! Master these exact colour tables and WAEC Practical becomes effortless.',
    definitions: [
      {term: 'Qualitative Analysis', meaning: 'Chemical testing identifying WHICH specific elements, cations, anions, or gases sit inside an unknown sample (no quantities measured).'},
      {term: 'Cation', meaning: 'Positively charged metallic or ammonium ion (e.g. Cu²⁺, Fe²⁺, Zn²⁺, NH₄⁺).'},
      {term: 'Anion', meaning: 'Negatively charged non-metal or oxoanion (e.g. Cl⁻, SO₄²⁻, CO₃²⁻, NO₃⁻).'},
      {term: 'Flame Test', meaning: 'Identifying Group 1/2 metals via characteristic glowing flame colours produced by excited electrons (Na=yellow, K=lilac, Ca=brick-red, Cu=green-blue).'},
      {term: 'Amphoteric Hydroxide Precipitate', meaning: 'White precipitate of Zn(OH)₂, Al(OH)₃, or Pb(OH)₂ that DISSOLVES in excess strong NaOH!'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'How to Separate Zn²⁺, Al³⁺, and Pb²⁺ ("ZAP" White Precipitates!)',
        paragraphs: ['All three give a WHITE precipitate in drops of NaOH that DISSOLVES in excess NaOH! Separate them cleanly in two quick moves:'],
        bullets: [
          '1. Add aqueous AMMONIA (NH₃) in excess: ONLY Zn²⁺ dissolves in excess NH₃ (forms colourless complex)! Al³⁺ and Pb²⁺ stay insoluble!',
          '2. Distinguish Al³⁺ vs Pb²⁺: Add dil. HCl (or KI)! Pb²⁺ gives WHITE PbCl₂ (dissolves hot!) or BRIGHT YELLOW PbI₂ precipitate! Al³⁺ gives NO precipitate!',
        ],
      },
      {
        heading: 'Quick Flame Test Colours',
        paragraphs: ['Dip clean nichrome wire in conc. HCl + sample, hold in blue non-luminous flame:'],
        bullets: [
          'Sodium (Na⁺): Golden-yellow flame | Potassium (K⁺): Lilac / violet flame.',
          'Calcium (Ca²⁺): Brick-red flame | Copper (Cu²⁺): Blue-green flame.',
        ],
      },
    ],
    typesList: [
      {name: 'Copper(II) — Cu²⁺', description: 'Light blue gelatinous ppt; deep royal BLUE in excess NH₃!', example: 'Insoluble in excess NaOH.'},
      {name: 'Iron(II) — Fe²⁺', description: 'Dirty GREEN ppt; turns brown on standing in air!', example: 'Insoluble in both excess NaOH & NH₃.'},
      {name: 'Iron(III) — Fe³⁺', description: 'Reddish-BROWN rust ppt.', example: 'Insoluble in both excess.'},
      {name: 'Ammonium — NH₄⁺', description: 'No ppt! Warm w/ NaOH → pungent NH₃ turning red litmus BLUE!', example: 'White smoke w/ HCl.'},
    ],
    characteristics: [
      'Always test "IN DROPS" first, THEN "IN EXCESS" — examiners award separate marks for both steps!',
      'Ca²⁺ gives a white ppt in NaOH (insoluble in excess) and NO ppt (or very faint) in aqueous NH₃!',
      'Common anion key: CO₃²⁻ (fizzes w/ acid → CO₂ limewater milky); SO₄²⁻ (dil. HCl + BaCl₂ → white BaSO₄↓); Cl⁻ (dil. HNO₃ + AgNO₃ → white AgCl↓); NO₃⁻ (Brown Ring test!).',
    ],
    advantages: [
      'Rapid, low-cost screening of soil salts, drinking water contaminants, and fake chemical shipments.',
    ],
    disadvantages: [
      'Coloured mixtures can mask delicate precipitate tints unless separated cleanly first.',
    ],
    table: {
      title: 'Master WAEC Cation Identification Table (NaOH & NH₃)',
      headers: ['Cation', 'Drops of NaOH', 'Excess NaOH', 'Drops of NH₃', 'Excess NH₃'],
      rows: [
        ['Cu²⁺', 'Pale blue ppt', 'Insoluble', 'Pale blue ppt', 'DEEP BLUE solution!'],
        ['Fe²⁺', 'Dirty green ppt', 'Insoluble (turns brown)', 'Dirty green ppt', 'Insoluble'],
        ['Fe³⁺', 'Red-brown ppt', 'Insoluble', 'Red-brown ppt', 'Insoluble'],
        ['Zn²⁺', 'White ppt', 'DISSOLVES (clear!)', 'White ppt', 'DISSOLVES (clear!)'],
        ['Al³⁺', 'White ppt', 'DISSOLVES (clear!)', 'White ppt', 'Insoluble'],
        ['Pb²⁺', 'White ppt', 'DISSOLVES (clear!)', 'White ppt', 'Insoluble (Yellow w/ KI!)'],
        ['Ca²⁺', 'White ppt', 'Insoluble', 'No ppt / faint', 'No ppt'],
      ],
    },
    diagram: {
      title: '30-Second Flowchart Separating White Precipitates (Zn²⁺, Al³⁺, Pb²⁺, Ca²⁺)',
      ascii:
        '  White ppt w/ NaOH --> Excess NaOH:\n' +
        '    |-- Insoluble  --> Ca²⁺\n' +
        '    |-- DISSOLVES  --> ZAP (Zn²⁺, Al³⁺, Pb²⁺) --> Excess NH₃:\n' +
        '                         |-- DISSOLVES --> Zn²⁺!\n' +
        '                         |-- Insoluble --> Add KI / dil. HCl:\n' +
        '                                             |-- Yellow ppt (PbI₂) --> Pb²⁺!\n' +
        '                                             |-- No ppt            --> Al³⁺!',
      description: 'Sequential NaOH, NH₃, and KI checks uniquely unmask every single white-precipitate metal cation.',
    },
    workedExamples: [
      {
        problem: 'A pale blue solid dissolves in water. Adding aqueous NH₃ in drops gives a light blue gelatinous precipitate that dissolves in excess NH₃ to yield a deep royal-blue solution. Adding acidified BaCl₂ gives a white precipitate. Identify the salt!',
        steps: [
          'Deep royal-blue solution in excess NH₃ confirms Cu²⁺.',
          'White precipitate with acidified BaCl₂ confirms SO₄²⁻ (BaSO₄↓).',
        ],
        answer: 'The unknown salt is Copper(II) tetraoxosulphate(VI), CuSO₄.',
      },
    ],
    keyPoints: [
      'Zn²⁺ dissolves in BOTH excess NaOH AND excess NH₃!',
      'Al³⁺ & Pb²⁺ dissolve in excess NaOH only; KI turns Pb²⁺ bright yellow (PbI₂)!',
      'Cu²⁺ → deep royal blue complex in excess NH₃.',
      'Fe²⁺ = dirty green; Fe³⁺ = reddish-brown.',
      'Anions: Ba²⁺+SO₄²⁻ (white BaSO₄↓); Ag⁺+Cl⁻ (white AgCl↓); Acid+CO₃²⁻ (CO₂ limewater milky).',
    ],
    topicSummary:
      'Qualitative analysis unmasks unknown ionic salts swiftly using stepwise NaOH/NH₃ cation precipitates, flame colours, and confirmatory anion reagents (BaCl₂, AgNO₃, acid limewater, Brown Ring).',
    practiceQuestions: [
      {question: 'How do you distinguish cleanly between aqueous ZnSO₄ and Al₂(SO₄)₃ using ONE reagent?', answer: 'Add aqueous NH₃ in excess: Zn²⁺ white ppt dissolves to a clear solution, while Al³⁺ white ppt stays insoluble!'},
      {question: 'State the reagent and positive result distinguishing Pb²⁺ from Al³⁺.', answer: 'Add aqueous potassium iodide (KI): Pb²⁺ gives a bright yellow precipitate (PbI₂); Al³⁺ gives no precipitate.'},
      {question: 'Name the flame test colour produced by: (a) Na⁺, (b) K⁺, (c) Ca²⁺, (d) Cu²⁺.', answer: '(a) Golden yellow, (b) Lilac, (c) Brick-red, (d) Blue-green.'},
      {question: 'Why must dilute HCl be added alongside BaCl₂ when testing for sulphate ions (SO₄²⁻)?', answer: 'HCl destroys interfering carbonate (CO₃²⁻) or sulphite (SO₃²⁻) ions that would otherwise give a false white barium precipitate.'},
      {question: 'A dirty-green precipitate in NaOH gradually turns reddish-brown along the tube edge. Explain.', answer: 'Fe²⁺ (green Fe(OH)₂) is slowly oxidized by atmospheric oxygen into Fe³⁺ (red-brown Fe(OH)₃)!'},
      {question: 'Identify an unknown white solid giving a golden-yellow flame and fizzing with acid to turn limewater milky.', answer: 'Sodium trioxocarbonate(IV), Na₂CO₃ (or NaHCO₃).'},
    ],
  },
  {
    id: 'ss2-chemistry-t3-s1',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 20,
    title: 'Sulphur, SO₂ & Contact Process',
    summary:
      'Step-by-step industrial Contact Process manufacture of H₂SO₄ (V₂O₅ catalyst, oleum absorption), why SO₃ is NOT added straight to water, and industrial acid applications.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Nearly 250 million tonnes of sulphuric acid (H₂SO₄) are produced every single year worldwide—more than almost any other manufactured chemical! Its secret factory blueprint, the Contact Process, converts cheap yellow sulphur, air, and water efficiently via V₂O₅ catalyst and clever oleum absorption.',
    definitions: [
      {term: 'Contact Process', meaning: 'Four-stage industrial synthesis of concentrated H₂SO₄ from sulphur (or sulphide ores), air, and water using V₂O₅ catalyst at ~450°C and 1–2 atm.'},
      {term: 'Oleum (Fuming H₂SO₄)', meaning: 'Pyrosulphuric acid (H₂S₂O₇) created by absorbing SO₃ gas safely into concentrated H₂SO₄ instead of pure water.'},
      {term: 'Vanadium(V) Oxide (V₂O₅)', meaning: 'Modern poison-resistant industrial catalyst accelerating 2SO₂ + O₂ ⇌ 2SO₃ in the Contact Process (replaced pricey Pt!).'},
      {term: 'Roasting Sulphide Ore', meaning: 'Heating ores like iron pyrites (FeS₂) in air to generate SO₂ feedstock when elemental sulphur is unavailable.'},
      {term: 'Catalyst Poisoning', meaning: 'Loss of catalyst activity caused by dust, arsenic, or sulphur impurities irreversibly coating active sites on V₂O₅ beds.'},
      {term: 'Acid Mist', meaning: 'Choking aerosol fog of tiny H₂SO₄ droplets produced if SO₃ gas is sprayed directly into liquid water instead of concentrated H₂SO₄.'},
    ],
    formulas: [
      {label: 'Step 2 (Reversible Key Step)', expression: '2SO₂(g) + O₂(g) ⇌ 2SO₃(g)   (ΔH = −196 kJ/mol, V₂O₅, 450°C, 1–2 atm)'},
      {label: 'Step 3–4 (Oleum Route)', expression: 'SO₃ + H₂SO₄ → H₂S₂O₇ (oleum)   |   H₂S₂O₇ + H₂O → 2H₂SO₄'},
    ],
    sections: [
      {
        heading: 'Why SO₃ Is NEVER Bubbled Straight Into Pure Water!',
        paragraphs: ['The #1 most asked Contact Process exam question in Nigeria:'],
        bullets: [
          'SO₃ + H₂O is VIOLENTLY exothermic — spraying SO₃ straight into water boils droplets instantly into a choking corrosive acid MIST that is impossible to condense and ruins the factory!',
          'Instead, dissolving SO₃ into existing 98% H₂SO₄ yields calm liquid OLEUM (H₂S₂O₇), which dilutes smoothly and safely with water into pure H₂SO₄!',
        ],
      },
      {
        heading: 'Four Conditions Optimizing the Contact Process',
        paragraphs: ['Le Chatelier explains every single choice cleanly:'],
        bullets: [
          'Temperature (~450°C): Exothermic compromise — low enough for ~98% yield, warm enough for fast rate with V₂O₅!',
          'Pressure (1–2 atm): Even though 3 mol → 2 mol gas favours high P, conversion already hits ~98–99% at just 1–2 atm — saving huge compressor steel costs!',
          'Catalyst (V₂O₅): Much cheaper and harder to poison than old platinum.',
          'Dust/arsenic removal FIRST: Prevents poisoning the V₂O₅ catalyst!',
        ],
      },
    ],
    typesList: [
      {name: 'Stage 1: SO₂ Production', description: 'Burn yellow sulphur (or roast FeS₂) in dry purified air.', example: 'S + O₂ → SO₂.'},
      {name: 'Stage 2: Catalytic Oxidation', description: 'Purified SO₂ + excess air over V₂O₅ beds at 450°C.', example: '2SO₂ + O₂ ⇌ 2SO₃.'},
      {name: 'Stage 3: Oleum Absorption', description: 'Dissolve SO₃ calmly in 98% H₂SO₄.', example: 'H₂S₂O₇ (oleum).'},
      {name: 'Stage 4: Controlled Dilution', description: 'Add measured pure water to yield 98% H₂SO₄.', example: 'Safe commercial output!'},
    ],
    characteristics: [
      'Over 60% of global Contact H₂SO₄ goes straight into manufacturing phosphate & ammonium sulphate fertilizers!',
      'Other major uses: lead-acid car batteries, detergents, paints/pigments, petroleum refining, steel pickling.',
    ],
    advantages: [
      'Achieves ~99% SO₂ → SO₃ conversion cleanly with minimal low-pressure equipment cost.',
    ],
    disadvantages: [
      'Escaping unreacted SO₂ fumes drive local acid rain unless scrubbed carefully.',
    ],
    table: {
      title: 'Quick Comparison: Haber Process vs Contact Process',
      headers: ['Feature', 'Haber Process', 'Contact Process'],
      rows: [
        ['Main Product', 'Ammonia (NH₃)', 'Sulphuric Acid (H₂SO₄)'],
        ['Key Catalyst', 'Finely divided Iron (Fe)', 'Vanadium(V) oxide (V₂O₅)'],
        ['Temperature', '~450°C (compromise)', '~450°C (compromise)'],
        ['Pressure', 'HIGH (~200 atm)', 'LOW (1–2 atm — already ~98% yield!)'],
        ['Thermal Sign', 'Exothermic (−92 kJ/mol)', 'Exothermic (−196 kJ/mol)'],
      ],
    },
    diagram: {
      title: 'Four-Stage Contact Process Flow',
      ascii:
        '  [S + Air] -> [Purifier] -> [V₂O₅ Beds (450°C)] -> [Oleum Tower] -> [Diluter] -> H₂SO₄\n' +
        '     SO₂        (no dust!)      2SO₂+O₂⇌2SO₃        +conc H₂SO₄       + H₂O',
      description: 'Clean SO₂ oxidizes over V₂O₅ to SO₃, absorbed safely into oleum before controlled dilution into 98% H₂SO₄.',
    },
    workedExamples: [
      {
        problem: 'Explain why the Contact Process runs at only 1–2 atm pressure whereas the Haber Process needs ~200 atm, even though both reversible steps shrink gas moles.',
        steps: [
          'In Contact (2SO₂ + O₂ ⇌ 2SO₃), conversion already reaches ~98–99% at nearly atmospheric pressure (1–2 atm)!',
          'Building pricey high-pressure steel towers for an extra 0.5% yield wastes money.',
          'In Haber (N₂ + 3H₂ ⇌ 2NH₃), atmospheric pressure gives terribly low yield (<5%), forcing factories to use ~200 atm!',
        ],
        answer: 'Contact already hits ~98% yield at 1–2 atm, making costly high-pressure equipment unnecessary; Haber requires ~200 atm to achieve usable yield.',
      },
    ],
    keyPoints: [
      'Contact catalyst = V₂O₅ (cheaper & poison-resistant vs Pt!), ~450°C, 1–2 atm.',
      'NEVER absorb SO₃ straight in water (explosive acid mist!) → make OLEUM (H₂S₂O₇) first!',
      'Purify SO₂ gas first to stop arsenic/dust from poisoning V₂O₅.',
      'Top use of H₂SO₄ = fertilizers (superphosphate & (NH₄)₂SO₄) + car batteries.',
    ],
    topicSummary:
      'The Contact Process converts sulphur and air into nearly 99%-yield sulphuric acid via dust removal, V₂O₅-catalyzed oxidation at 450°C and low pressure, safe oleum absorption (H₂S₂O₇), and controlled dilution.',
    practiceQuestions: [
      {question: 'Write balanced equations for all four stages of the Contact Process.', answer: '1. S + O₂ → SO₂; 2. 2SO₂ + O₂ ⇌ 2SO₃; 3. SO₃ + H₂SO₄ → H₂S₂O₇; 4. H₂S₂O₇ + H₂O → 2H₂SO₄.'},
      {question: 'Explain why SO₃ is absorbed into concentrated H₂SO₄ instead of directly into water.', answer: 'Direct reaction with water is violently exothermic, creating an uncontrollable corrosive acid mist; forming oleum first is calm and safe.'},
      {question: 'Why must SO₂ and air be thoroughly scrubbed free of dust before reaching the V₂O₅ catalyst beds?', answer: 'Impurities like arsenic and dust poison/block the catalyst surface, slowing conversion sharply.'},
      {question: 'Name the catalyst, temperature, and pressure used in the Contact Process.', answer: 'Vanadium(V) oxide (V₂O₅), ~450°C, and 1–2 atm.'},
      {question: 'Why is V₂O₅ preferred over platinum in modern sulphuric acid plants?', answer: 'It is vastly cheaper and far less easily poisoned by trace impurities.'},
      {question: 'State four major industrial uses of sulphuric acid.', answer: 'Fertilizers (superphosphate/(NH₄)₂SO₄), lead-acid car batteries, soapless detergents, paints/dyes, and steel pickling.'},
    ],
  },
];
