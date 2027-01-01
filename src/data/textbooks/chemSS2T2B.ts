import type {LessonTopic} from '../../types';

export const CHEM_SS2_T2B_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-chemistry-t2-s2',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 13,
    title: 'Enthalpy, Entropy & Free Energy',
    summary:
      'Second Law of Thermodynamics, entropy (ΔS disorder) trends, Gibbs Free Energy (ΔG = ΔH − TΔS), spontaneity predictions across all 4 sign combinations, and equilibrium threshold T = ΔH/ΔS.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Ice melts spontaneously on a warm table even though melting absorbs heat (+ΔH, endothermic!), and salt dissolves quietly in soup cooling it slightly—so heat release alone cannot decide what happens naturally! Nature actually balances TWO opposing drives: lowering energy (ΔH) AND raising disorder (ΔS), unified inside one glorious equation: ΔG = ΔH − TΔS!',
    definitions: [
      {term: 'Entropy (S)', meaning: 'Quantitative thermodynamic measure of disorder, randomness, or freedom of particle motion (units: J·K⁻¹·mol⁻¹).'},
      {term: 'Entropy Change (ΔS)', meaning: 'ΔS = S(products) − S(reactants). Positive (+ΔS) = MORE disorder (e.g. solid → liquid → gas); Negative (−ΔS) = MORE order.'},
      {term: 'Gibbs Free Energy (ΔG)', meaning: 'Total thermodynamic energy predicting reaction spontaneity at constant T and P: ΔG = ΔH − TΔS.'},
      {term: 'Spontaneous (Feasible) Reaction', meaning: 'A reaction capable of occurring naturally without continuous outside energy push — strictly ΔG < 0 (NEGATIVE)!'},
      {term: 'Non-Spontaneous Reaction', meaning: 'Cannot proceed naturally on its own at that temperature — ΔG > 0 (POSITIVE).'},
      {term: 'Equilibrium Crossover Temp', meaning: 'Exact temperature where ΔG = 0: T = ΔH ÷ ΔS (spontaneity flips above or below this point!).'},
    ],
    formulas: [
      {label: 'Gibbs Free Energy Equation', expression: 'ΔG = ΔH − TΔS   (CRITICAL: match kJ & J units!)'},
      {label: 'Spontaneity Test', expression: 'ΔG < 0 (Spontaneous)  |  ΔG = 0 (Equilibrium)  |  ΔG > 0 (Non-spontaneous)'},
    ],
    sections: [
      {
        heading: 'How to Predict the Sign of ΔS Instantly',
        paragraphs: ['Always check phase changes and count total GAS moles!'],
        bullets: [
          'Solid < Liquid << Gas (Gas holds MASSIVELY higher entropy than solids!).',
          'Δn(gas) > 0 (e.g. CaCO₃(s) → CaO(s) + CO₂(g)) → +ΔS (big jump in disorder!).',
          'Δn(gas) < 0 (e.g. N₂ + 3H₂ → 2NH₃, 4 mol → 2 mol gas!) → −ΔS (more ordered!).',
          'Raising temperature or dissolving a solid crystal in water → +ΔS.',
        ],
      },
      {
        heading: 'Unit Trap Alert in ΔG = ΔH − TΔS!',
        paragraphs: ['The #1 mistake students make on WAEC/JAMB free-energy math:'],
        bullets: [
          'ΔH is almost always given in KILOjoules (kJ/mol), while ΔS is given in JOULES (J·K⁻¹·mol⁻¹)!',
          'ALWAYS divide ΔS by 1,000 FIRST (to convert J → kJ) before multiplying by Kelvin T!',
        ],
      },
    ],
    typesList: [
      {name: '−ΔH and +ΔS', description: 'Exothermic + more disorder.', example: 'ALWAYS spontaneous at ALL temperatures!'},
      {name: '+ΔH and −ΔS', description: 'Endothermic + more order.', example: 'NEVER spontaneous at ANY temperature!'},
      {name: '−ΔH and −ΔS', description: 'Enthalpy helps, entropy fights.', example: 'Spontaneous ONLY at LOW temperature (e.g. freezing water!).'},
      {name: '+ΔH and +ΔS', description: 'Entropy helps, enthalpy fights.', example: 'Spontaneous ONLY at HIGH temperature (e.g. CaCO₃ decomposing!).'},
    ],
    characteristics: [
      'A negative ΔG confirms a reaction is thermodynamically POSSIBLE — it says NOTHING about speed (diamond→graphite has ΔG < 0 yet takes millions of years!).',
      'Always convert °C → Kelvin AND J → kJ before solving ΔG = ΔH − TΔS.',
    ],
    advantages: [
      'Gibbs free energy tells metallurgists the exact furnace temperature needed to roast limestone or smelt iron ore cleanly.',
    ],
    disadvantages: [
      'Thermodynamics ignores activation energy barriers—slow feasible reactions still need catalysts!',
    ],
    table: {
      title: 'All Four ΔH & ΔS Combinations for Spontaneity (ΔG = ΔH − TΔS)',
      headers: ['ΔH Sign', 'ΔS Sign', 'ΔG = ΔH − TΔS', 'Spontaneous?'],
      rows: [
        ['Negative (−)', 'Positive (+)', 'Always Negative (−)', 'YES at ALL temperatures'],
        ['Positive (+)', 'Negative (−)', 'Always Positive (+)', 'NO at ANY temperature'],
        ['Negative (−)', 'Negative (−)', 'Negative when T is small', 'YES at LOW temperatures'],
        ['Positive (+)', 'Positive (+)', 'Negative when T is large', 'YES at HIGH temperatures'],
      ],
    },
    diagram: {
      title: 'Entropy Staircase: Disorder Climbing From Solid to Gas',
      ascii:
        '                          [  GAS  ]  (Highest S — fast free chaos!)\n' +
        '                     .---´\n' +
        '           [ LIQUID ]  (Medium S — sliding freely)\n' +
        '      .---´\n' +
        '  [SOLID]  (Lowest S — locked neat lattice!)',
      description: 'Entropy climbs gently from solid to liquid and leaps dramatically when boiling into gas.',
    },
    workedExamples: [
      {
        problem: 'For decomposing CaCO₃(s) → CaO(s) + CO₂(g), ΔH = +178 kJ/mol and ΔS = +160 J·K⁻¹·mol⁻¹. Find ΔG at 298 K and calculate the minimum temperature where decomposition becomes spontaneous.',
        steps: [
          'Convert ΔS to kJ: +160 ÷ 1,000 = +0.160 kJ·K⁻¹·mol⁻¹.',
          'At 298 K: ΔG = 178 − (298 × 0.160) = 178 − 47.7 = +130.3 kJ/mol (> 0 → NOT spontaneous at room temp!).',
          'Crossover temperature (ΔG = 0): T = ΔH ÷ ΔS = 178 ÷ 0.160 = 1,112.5 K (≈ 840°C!).',
        ],
        answer: 'ΔG(298 K) = +130.3 kJ/mol (non-spontaneous). Minimum spontaneous T ≈ 1,113 K (840°C).',
      },
    ],
    keyPoints: [
      'ΔG = ΔH − TΔS (convert ΔS from J → kJ by dividing by 1,000, and T → Kelvin!).',
      'Spontaneous = ΔG < 0 (NEGATIVE)!',
      'ΔS is POSITIVE when gas moles increase or solids melt/dissolve.',
      '(−ΔH, +ΔS) = ALWAYS spontaneous; (+ΔH, −ΔS) = NEVER spontaneous.',
      'ΔG predicts possibility ONLY—NOT reaction speed!',
    ],
    topicSummary:
      'Gibbs Free Energy (ΔG = ΔH − TΔS) balances exothermic heat release against increasing entropy disorder, pinpointing exact temperatures where reactions switch from impossible to spontaneous.',
    practiceQuestions: [
      {question: 'Predict the sign of ΔS for: (a) freezing liquid water, (b) boiling ethanol, (c) CaCO₃(s) → CaO(s) + CO₂(g), (d) 2H₂(g) + O₂(g) → 2H₂O(l).', answer: '(a) Negative, (b) Positive, (c) Positive, (d) Negative.'},
      {question: 'Why does ice melt spontaneously at 25°C even though melting is endothermic (+ΔH)?', answer: 'Solid → liquid creates a large positive entropy jump (+ΔS), making TΔS bigger than ΔH so ΔG = ΔH − TΔS < 0!'},
      {question: 'For a reaction, ΔH = −50 kJ/mol and ΔS = −100 J·K⁻¹·mol⁻¹. Calculate ΔG at 400 K and state if spontaneous.', answer: 'ΔS = −0.100 kJ/K. ΔG = −50 − (400 × −0.100) = −50 + 40 = −10 kJ/mol (< 0 → Spontaneous!).'},
      {question: 'At what temperature will the reaction in Question 3 stop being spontaneous?', answer: 'T = ΔH ÷ ΔS = −50 ÷ −0.100 = 500 K (non-spontaneous above 500 K).'},
      {question: 'What is the most common unit mistake students make when calculating ΔG = ΔH − TΔS?', answer: 'Forgetting to convert ΔS from J to kJ (÷1,000) or forgetting to convert °C to Kelvin (+273).'},
      {question: 'Why does diamond NOT visibly turn into graphite at room temperature even though ΔG is negative?', answer: 'Its activation energy (Ea) barrier is unimaginably gigantic, so the rate is virtually zero.'},
    ],
  },
  {
    id: 'ss2-chemistry-t2-s3',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 14,
    title: 'Hydrogen, Oxygen & Air Mastery',
    summary:
      'Exact composition of dry air, fractional distillation of liquid air, noble gases uses, proof that air is a mixture, hydrogen peroxide chemistry, and rusting prevention.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every single breath pulls ~78% inert nitrogen, ~21% life-sustaining oxygen, ~0.9% argon, and ~0.04% CO₂ straight into your lungs! Cooling ordinary air down to −200°C liquefies it cleanly so factories bottle pure hospital oxygen, neon-sign gases, and food-packaging nitrogen.',
    definitions: [
      {term: 'Composition of Dry Air', meaning: 'By volume: Nitrogen (N₂) ~78%, Oxygen (O₂) ~21%, Noble gases (mostly Argon) ~0.93%, Carbon dioxide (CO₂) ~0.04%.'},
      {term: 'Fractional Distillation of Liquid Air', meaning: 'Filtering dust/CO₂/H₂O, compressing & cooling air to −200°C, then warming gently to boil off N₂ (−196°C), Ar (−186°C), and O₂ (−183°C) separately.'},
      {term: 'Rusting (Corrosion of Iron)', meaning: 'Electrochemical oxidation of iron requiring BOTH oxygen AND water simultaneously, forming flaky hydrated iron(III) oxide (Fe₂O₃·xH₂O).'},
      {term: 'Sacrificial Protection / Galvanizing', meaning: 'Coating or bolting a MORE reactive metal (Zn or Mg) to iron so it corrodes first, sparing the iron hull or roof!'},
      {term: 'Hydrogen Peroxide (H₂O₂)', meaning: 'Pale-blue liquid antiseptic acting mostly as a strong oxidizing agent—and strangely as a reducing agent against even stronger KMnO₄!'},
      {term: 'Noble Gases (Group 18)', meaning: 'Colourless inert monatomic gases: He (weather balloons), Ne (red glow signs), Ar (filament light bulbs), Kr/Xe (flashlamps).'},
    ],
    formulas: [
      {label: 'Active Oxygen Measurement', expression: '% O₂ = [(V_initial − V_final) ÷ V_initial] × 100%  (≈ 21%)'},
    ],
    sections: [
      {
        heading: 'How to Measure % Oxygen in Air (Classic Syringe Experiment)',
        paragraphs: ['Trap 100 cm³ of dry air inside two connected gas syringes over heated copper turnings:'],
        bullets: [
          'Push air repeatedly back and forth over red-hot copper: 2Cu + O₂ → 2CuO (black!).',
          'Cool back to room temp → air shrinks from 100 cm³ down to ~79 cm³!',
          'Lost volume (21 cm³) = exact % of Oxygen in air!',
        ],
      },
      {
        heading: 'Proving Both O₂ and Water Are Essential for Rusting',
        paragraphs: ['Classic 3-test-tube iron-nail proof:'],
        bullets: [
          'Tube A (Ordinary tap water + air) → RUSTS heavily!',
          'Tube B (Boiled water covered with OIL seal) → NO rust (oxygen removed!).',
          'Tube C (Dry air + anhydrous CaCl₂ drying solid) → NO rust (water removed!).',
          'Prevention: Painting, greasing/oiling, galvanizing (zinc coat—protects EVEN when scratched!), electroplating (tin/chromium), stainless steel alloy (Fe+Cr+Ni).',
        ],
      },
    ],
    typesList: [
      {name: 'Nitrogen (78%)', description: 'Dilutes O₂ so fires don’t explode out of control; Haber fertilizer.', example: 'Also flushes crisp bags keeping snacks fresh.'},
      {name: 'Oxygen (21%)', description: 'Combustion, respiration, steelmaking, hospital ventilators.', example: 'Boils at −183°C.'},
      {name: 'Argon (0.93%)', description: 'Fills incandescent bulbs stopping tungsten filaments burning.', example: 'Boils at −186°C.'},
      {name: 'Helium (trace)', description: 'Light, non-flammable lifting gas (safer than explosive H₂!).', example: 'Weather balloons & MRI cooling.'},
    ],
    characteristics: [
      'Even if galvanized zinc-coated iron gets scratched, ZINC oxidizes preferentially because Zn sits ABOVE Fe in the reactivity series!',
      'By contrast, if a tin-plated food can gets scratched, IRON rusts FASTER because Fe is more reactive than tin!',
      'Salt water (coastal Lagos air) accelerates rusting rapidly by boosting ion conductivity.',
    ],
    advantages: [
      'Pure bottled air gases fuel hospitals, welding, ammonia fertilizer plants, and semiconductor chips.',
    ],
    disadvantages: [
      'Unchecked rusting destroys bridges, pipelines, ships, and roofs costing billions yearly.',
    ],
    table: {
      title: 'Boiling Points & Industrial Uses of Air Fractions',
      headers: ['Gas Fraction', '% in Dry Air', 'Boiling Point', 'Key Industrial Use'],
      rows: [
        ['Nitrogen (N₂)', '~78%', '−196°C (boils 1st)', 'Haber NH₃, food packaging, liquid N₂ cooling'],
        ['Argon (Ar)', '~0.93%', '−186°C (boils 2nd)', 'Electric light bulbs & welding shield gas'],
        ['Oxygen (O₂)', '~21%', '−183°C (boils 3rd)', 'Hospital breathing, steel furnaces, welding'],
        ['Carbon Dioxide (CO₂)', '~0.04%', 'Removed first!', 'Freezes solid at −78°C (would clog pipes!)'],
      ],
    },
    diagram: {
      title: 'Three-Tube Proof: Rusting Needs BOTH Water AND Oxygen',
      ascii:
        '   [Tube A: Air + Water]    [Tube B: Boiled + Oil]    [Tube C: Dry Air + CaCl₂]\n' +
        '      (Nail RUSTS!)            (NO rust: no O₂!)        (NO rust: no H₂O!)',
      description: 'Blocking either oxygen (oil seal over boiled water) OR moisture (CaCl₂ drying agent) halts iron rusting completely.',
    },
    workedExamples: [
      {
        problem: 'In a copper-syringe air test, 80 cm³ of dry air shrinks to 63.2 cm³ after cooling. Calculate the percentage of oxygen in the sample.',
        steps: [
          'Volume of O₂ consumed = 80.0 − 63.2 = 16.8 cm³.',
          '% Oxygen = (16.8 ÷ 80.0) × 100% = 21.0%.',
        ],
        answer: '% Oxygen = 21.0%.',
      },
    ],
    keyPoints: [
      'Dry air: 78% N₂, 21% O₂, 0.93% Ar, 0.04% CO₂.',
      'Liquid air boiling order: N₂ (−196°C) first → Ar (−186°C) → O₂ (−183°C).',
      'Remove CO₂ & H₂O FIRST before cooling air so ice/dry-ice doesn’t block refinery pipes!',
      'Zinc (galvanizing) protects scratched iron sacrificially; Tin accelerates rust once scratched!',
      'Helium is preferred to hydrogen in balloons because He is non-flammable.',
    ],
    topicSummary:
      'Air is a dynamic mixture fractionated cold into pure N₂, Ar, and O₂ supporting medicine, welding, lighting, and agriculture. Controlling oxygen and moisture stops costly electrochemical rusting through painting, alloys, and sacrificial zinc galvanizing.',
    practiceQuestions: [
      {question: 'Why must CO₂ and water vapour be removed from air BEFORE fractional distillation at −200°C?', answer: 'Both freeze into solid dry ice/ice above −200°C, clogging the narrow cooling pipes dangerously.'},
      {question: 'Explain why a scratched galvanized (zinc-coated) iron sheet resists rusting, whereas a scratched tin-plated can rusts rapidly.', answer: 'Zinc is more reactive than iron so it corrodes sacrificially protecting Fe; tin is less reactive than iron so exposed Fe becomes the anode and rusts even faster.'},
      {question: 'State the noble gas used in: (a) glowing red advertising signs, (b) non-flammable airships, (c) incandescent filament bulbs.', answer: '(a) Neon, (b) Helium, (c) Argon.'},
      {question: 'Why does sea spray accelerate rusting on iron bridges along the coast?', answer: 'Dissolved salt (NaCl) turns thin water films into strong electrolytes speeding up electrochemical electron flow.'},
      {question: 'Give one equation showing H₂O₂ decomposing rapidly with MnO₂ catalyst.', answer: '2H₂O₂(aq) —MnO₂→ 2H₂O(l) + O₂(g)↑.'},
      {question: 'State the exact percentage by volume of N₂, O₂, and noble gases in clean dry air.', answer: 'Nitrogen ~78%, Oxygen ~21%, Noble gases (mostly Argon) ~0.93%.'},
    ],
  },
  {
    id: 'ss2-chemistry-t2-s4',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 15,
    title: 'Halogens & Water Treatment',
    summary:
      'Chemistry of hydrogen chloride (HCl) fountain experiment, halide ion tests (AgNO₃ + NH₃), fluorine/chlorine/bromine/iodine applications, and safe water chlorination control.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Invert a dry flask full of invisible hydrogen chloride (HCl) gas over blue litmus water, crack the glass tip—and suddenly a dramatic scarlet-red fountain rockets upward! Beyond vivid classroom demos, halogens power safe drinking-water chlorination, PVC pipes, non-stick pans, and exact silver-halide lab tests.',
    definitions: [
      {term: 'Fountain Experiment', meaning: 'Dramatic demonstration proving ultra-high solubility of HCl (or NH₃) in water: tiny water drops dissolve nearly all gas creating vacuum that sucks water skyward!'},
      {term: 'Hydrogen Chloride (HCl)', meaning: 'Colourless pungent choking covalent gas fuming in damp air; dissolves in water to form strong hydrochloric acid, HCl(aq).'},
      {term: 'Silver Halide Test', meaning: 'Qualitative halide check adding dilute HNO₃ + aqueous AgNO₃: Cl⁻ → white AgCl↓; Br⁻ → cream AgBr↓; I⁻ → pale yellow AgI↓.'},
      {term: 'Chlorine Water (Bleach)', meaning: 'Yellowish solution holding HCl + HOCl used for disinfection, swimming pools, and killing waterborne pathogens.'},
      {term: 'Bleaching Powder', meaning: 'Calcium oxochloride, CaOCl₂ — stable solid chlorine carrier used safely for rural well disinfection and fabric bleaching.'},
      {term: 'CFC (Chlorofluorocarbon)', meaning: 'Synthetic cooling/aerosol chemicals banned globally (Montreal Protocol) because UV splits them releasing Cl atoms that destroy Earth’s ozone layer!'},
    ],
    formulas: [
      {label: 'Lab Prep of HCl Gas', expression: 'NaCl(s) + conc. H₂SO₄ → NaHSO₄(s) + HCl(g)↑'},
      {label: 'AgNO₃ Halide Test', expression: 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)↓ (white, soluble in dil. NH₃!)'},
    ],
    sections: [
      {
        heading: 'Why Dry HCl in Methylbenzene Does NOT Turn Litmus Red!',
        paragraphs: ['A classic WAEC theory trap probing the true nature of acids:'],
        bullets: [
          'HCl gas is COVALENT — in dry non-polar toluene/methylbenzene, HCl stays intact neutral molecules (NO H⁺ ions!) → dry blue litmus stays blue, NO fizz with Na₂CO₃!',
          'In polar WATER, HCl ionizes completely: HCl + H₂O → H₃O⁺ + Cl⁻ → turns blue litmus red, fizzes briskly with carbonates, conducts electricity strongly!',
        ],
      },
      {
        heading: 'Silver Nitrate + Ammonia Distinction for Cl⁻, Br⁻, I⁻',
        paragraphs: ['Always acidify with dilute HNO₃ FIRST (destroys interfering CO₃²⁻ ions!):'],
        bullets: [
          'Chloride (Cl⁻): White AgCl precipitate → dissolves easily in DILUTE aqueous NH₃!',
          'Bromide (Br⁻): Cream AgBr precipitate → insoluble in dilute NH₃, dissolves in CONCENTRATED NH₃!',
          'Iodide (I⁻): Yellow AgI precipitate → completely INSOLUBLE even in concentrated NH₃!',
        ],
      },
    ],
    typesList: [
      {name: 'Chloride Test (Cl⁻)', description: 'White AgCl↓ — soluble in dilute NH₃.', example: 'Turns violet-grey in bright sunlight!'},
      {name: 'Bromide Test (Br⁻)', description: 'Cream AgBr↓ — soluble only in conc. NH₃.', example: 'Classic photographic film emulsion.'},
      {name: 'Iodide Test (I⁻)', description: 'Yellow AgI↓ — insoluble in all NH₃.', example: 'Iodized salt prevents goitre.'},
      {name: 'Teflon (PTFE)', description: 'Fluorinated polymer (non-stick coating).', example: 'Non-stick frying pans & valves.'},
    ],
    characteristics: [
      'Both HCl and NH₃ run the Fountain Experiment—HCl shoots a RED litmus fountain (acidic); NH₃ shoots a BLUE litmus fountain (alkaline)!',
      'Conc. H₂SO₄ is used to prepare HCl (non-volatile!), NOT HBr or HI (because hot conc. H₂SO₄ oxidizes HBr/HI straight into Br₂/I₂!).',
      'Never mix chlorine bleach with toilet acids — liberates lethal suffocating Cl₂ gas!',
    ],
    advantages: [
      'Trace chlorination protects public swimming pools and city drinking taps cheaply; fluoride slashes dental cavities.',
    ],
    disadvantages: [
      'Excessive chlorine produces harsh taste and minor chlorination byproducts; CFCs punched holes in the Antarctic ozone shield.',
    ],
    table: {
      title: 'Halide Ion Identification Tests (Acidified AgNO₃ + NH₃)',
      headers: ['Halide Ion', 'Precipitate w/ AgNO₃', 'Effect of Dilute NH₃', 'Effect of Conc. NH₃'],
      rows: [
        ['Chloride (Cl⁻)', 'White AgCl↓', 'Dissolves cleanly!', 'Dissolves cleanly!'],
        ['Bromide (Br⁻)', 'Cream AgBr↓', 'Insoluble', 'Dissolves cleanly!'],
        ['Iodide (I⁻)', 'Pale Yellow AgI↓', 'Insoluble', 'Insoluble!'],
      ],
    },
    diagram: {
      title: 'HCl Gas Fountain Experiment Setup',
      ascii:
        '       ( Inverted Dry Flask: HCl gas )\n' +
        '              \\      ▲▲▲      /\n' +
        '               \\    /RED\\    /  <-- Red litmus fountain rockets UP!\n' +
        '                `----||-----´\n' +
        '            [Dropper]||[Tube]\n' +
        '             ~~~~~~~~||~~~~~~ (Blue litmus water pool)',
      description: 'Ultra-high solubility of HCl pulls pressure near zero inside the flask, driving atmospheric air to push water upward as a glowing red fountain.',
    },
    workedExamples: [
      {
        problem: 'Why do chemists add dilute HNO₃—and NEVER dilute HCl—when testing an unknown salt solution for chloride ions with AgNO₃?',
        steps: [
          'Dilute HNO₃ removes interfering carbonate (CO₃²⁻) ions that would also give a false white Ag₂CO₃ precipitate.',
          'Adding dilute HCl would deliberately pour Cl⁻ ions INTO the test tube—producing a false white AgCl precipitate even if the unknown had zero chloride!',
        ],
        answer: 'HNO₃ clears carbonate interference without adding chloride; HCl would contaminate the sample with false Cl⁻ ions.',
      },
    ],
    keyPoints: [
      'Fountain gases: HCl (red acidic fountain) & NH₃ (blue alkaline fountain).',
      'Dry HCl in toluene is neutral & covalent; aqueous HCl is a strong acid.',
      'AgNO₃ colours: Cl⁻ White | Br⁻ Cream | I⁻ Yellow.',
      'Use dil. HNO₃ (NEVER HCl!) before adding AgNO₃.',
      'Never mix chlorine bleach with acidic toilet cleaners (makes poisonous Cl₂!).',
    ],
    topicSummary:
      'Hydrogen chloride, silver-halide precipitation tests, CFC ozone chemistry, and controlled water chlorination showcase how Group 17 halogens power water safety, polymers, and analytical identification.',
    practiceQuestions: [
      {question: 'State the two gases classically used in the laboratory fountain experiment and the litmus colour each produces.', answer: 'HCl (red fountain in blue litmus) and NH₃ (blue fountain in red litmus).'},
      {question: 'Explain why HCl dissolved in water conducts electricity strongly, whereas HCl dissolved in dry methylbenzene does NOT.', answer: 'Water ionizes covalent HCl completely into free H₃O⁺ and Cl⁻ ions; non-polar methylbenzene leaves HCl as neutral un-ionized molecules.'},
      {question: 'State the exact observation when aqueous AgNO₃ followed by dilute NH₃ is added to a solution of NaCl.', answer: 'A white precipitate (AgCl) forms immediately, which dissolves cleanly in excess dilute aqueous ammonia.'},
      {question: 'Why must concentrated H₂SO₄ NOT be used to prepare HBr or HI gas from KBr/KI?', answer: 'Hot conc. H₂SO₄ is a strong oxidizing agent that oxidizes HBr/HI straight into reddish Br₂ or purple I₂ vapour (use H₃PO₄ instead!).'},
      {question: 'Explain why CFCs were banned globally under the Montreal Protocol.', answer: 'Stratospheric UV breaks CFCs releasing free Cl radicals that catalytically destroy earth-shielding ozone (O₃) molecules.'},
      {question: 'Why is it extremely dangerous to mix household bleach (NaClO) with acidic toilet bowl cleaner (HCl)?', answer: 'They react immediately releasing deadly toxic chlorine gas (Cl₂).'},
    ],
  },
  {
    id: 'ss2-chemistry-t2-s5',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 16,
    title: 'Nitrogen, Ammonia & Nitric Acid',
    summary:
      'Unreactivity of N₂ (N≡N), lab preparation/drying (CaO!) and tests of NH₃, Haber process, Ostwald manufacture of HNO₃, oxidizing reactions of HNO₃, and nitrogen fertilizers.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Air is 78% nitrogen—yet plants starve for it because N≡N triple bonds refuse to snap! Fritz Haber’s catalytic synthesis turning thin air into ammonia (NH₃)—and Ostwald’s follow-on conversion into nitric acid (HNO₃)—built the fertilizers that literally feed half of humanity today.',
    definitions: [
      {term: 'Ammonia (NH₃)', meaning: 'Colourless pungent ALKALINE gas (only common alkaline gas!) turning damp red litmus BLUE and giving dense white smoke with HCl!'},
      {term: 'Quicklime Drying Rule (CaO)', meaning: 'Alkaline NH₃ MUST be dried with basic quicklime (CaO) — acidic conc. H₂SO₄ or CaCl₂ chemically destroy/react with NH₃!'},
      {term: 'Haber Process', meaning: 'Industrial synthesis of NH₃ from N₂ (air) + 3H₂ (natural gas/steam) over Fe catalyst at ~450°C and ~200 atm.'},
      {term: 'Ostwald Process', meaning: 'Industrial oxidation of NH₃ over Platinum–Rhodium gauze (~850°C) → NO → NO₂ → dissolved in O₂ + H₂O yielding Nitric Acid (HNO₃)!'},
      {term: 'Aqua Regia', meaning: 'Ultra-corrosive 3 : 1 mixture of conc. HCl + conc. HNO₃ capable of dissolving even noble gold (Au) and platinum (Pt)!'},
      {term: 'Passivation', meaning: 'Concentrated HNO₃ builds a tight invisible oxide coat on iron and aluminium, halting further reaction (letting factories ship conc. HNO₃ in Al drums!).'},
    ],
    formulas: [
      {label: 'Lab Prep of Ammonia', expression: '2NH₄Cl(s) + Ca(OH)₂(s) —heat→ CaCl₂(s) + 2H₂O(l) + 2NH₃(g)↑'},
      {label: 'White Smoke Test for NH₃', expression: 'NH₃(g) + HCl(g) → NH₄Cl(s) (dense white fumes!)'},
      {label: 'Haber Synthesis', expression: 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)   (ΔH = −92 kJ/mol, Fe, 450°C, 200 atm)'},
    ],
    sections: [
      {
        heading: 'Three Unmistakable Ammonia (NH₃) Exam Facts',
        paragraphs: ['Watch out for these classic WAEC tricks:'],
        bullets: [
          'Drying agent: Use CaO (quicklime) ONLY! NEVER use conc. H₂SO₄ (forms (NH₄)₂SO₄!), P₄O₁₀, or fused CaCl₂ (forms complex CaCl₂·8NH₃!).',
          'Collection: Less dense than air & ultra-soluble in water → collect by UPWARD delivery (downward displacement of air).',
          'Unique tests: Turns damp red litmus BLUE; dense white NH₄Cl smoke with conc. HCl stopper!',
        ],
      },
      {
        heading: 'Why Nitric Acid (HNO₃) Rarely Gives Hydrogen Gas!',
        paragraphs: ['HNO₃ behaves BOTH as a strong acid AND a fierce oxidizing agent:'],
        bullets: [
          'With most metals (Cu, Zn, Pb): Conc. HNO₃ yields brown pungent NO₂ gas; dilute HNO₃ yields colourless NO (turns brown in air!) + H₂O — NOT H₂!',
          'ONLY ultra-dilute cold HNO₃ (~1%) with magnesium (Mg) or manganese (Mn) liberates hydrogen gas!',
          'Brown Ring Test for Nitrate (NO₃⁻): Add fresh FeSO₄ solution + carefully trickle conc. H₂SO₄ down tilted tube → sharp BROWN RING at junction!',
        ],
      },
    ],
    typesList: [
      {name: 'Ammonia (NH₃)', description: 'Weak alkaline gas; reduces hot CuO → pink Cu + N₂ + H₂O!', example: 'Turns damp red litmus blue.'},
      {name: 'Ammonium Salts', description: 'Warming with NaOH liberates NH₃ gas (classic test for NH₄⁺!).', example: '(NH₄)₂SO₄, NH₄NO₃ fertilizers.'},
      {name: 'Ostwald HNO₃', description: 'Pt–Rh catalyst converts NH₃ → NO → NO₂ → HNO₃.', example: 'Used in fertilizers, dyes, TNT explosives.'},
      {name: 'Brown Ring Test', description: 'Definitive lab proof of nitrate (NO₃⁻) ion.', example: 'Fresh FeSO₄ + conc. H₂SO₄.'},
    ],
    characteristics: [
      'Nitrogen gas (N₂) is inert due to its triple covalent bond N≡N (~945 kJ/mol).',
      'Yellow tint in old conc. HNO₃ comes from dissolved brown NO₂ caused by light slowly decomposing HNO₃.',
      'Aluminium/iron tanker drums safely carry conc. HNO₃ thanks to protective passivation oxide coats.',
    ],
    advantages: [
      'Haber NH₃ fertilizers (urea, (NH₄)₂SO₄, NH₄NO₃) multiply global crop yields and banish mass famine.',
    ],
    disadvantages: [
      'Excess nitrate fertilizers leach into rivers sparking eutrophication fish kills; NOₓ vehicle exhaust fuels acid rain & smog.',
    ],
    table: {
      title: 'Quick Comparison: Oxides of Nitrogen',
      headers: ['Oxide', 'Formula', 'N O.N.', 'Appearance & Key Fact'],
      rows: [
        ['Dinitrogen oxide', 'N₂O', '+1', 'Colourless sweet "laughing gas"; relights glowing splint'],
        ['Nitrogen(II) oxide', 'NO', '+2', 'Colourless neutral gas; turns BROWN instantly in air (→ NO₂)!'],
        ['Nitrogen(IV) oxide', 'NO₂', '+4', 'Reddish-brown pungent acidic toxic gas (smog/acid rain!)'],
      ],
    },
    diagram: {
      title: 'Three-Step Ostwald Process (Ammonia → Nitric Acid)',
      ascii:
        '  NH₃ + Air --(Pt-Rh, 850°C)--> NO --(+ O₂)--> NO₂ --(+ O₂ + H₂O)--> HNO₃\n' +
        '                                              (brown!)           (Nitric Acid)',
      description: 'Catalytic oxidation of ammonia produces NO, oxidized immediately in air to brown NO₂ and absorbed into water to form HNO₃.',
    },
    workedExamples: [
      {
        problem: 'Explain why concentrated sulphuric acid (H₂SO₄) and fused calcium chloride (CaCl₂) CANNOT be used to dry laboratory ammonia gas.',
        steps: [
          'Ammonia is a basic/alkaline gas → reacts chemically with acidic H₂SO₄: 2NH₃ + H₂SO₄ → (NH₄)₂SO₄.',
          'Fused CaCl₂ also combines chemically forming a solid addition complex: CaCl₂ + 8NH₃ → CaCl₂·8NH₃.',
          'Basic quicklime (CaO) absorbs water cleanly without reacting with basic NH₃!',
        ],
        answer: 'Both H₂SO₄ and CaCl₂ react chemically with NH₃; only basic quicklime (CaO) dries it safely.',
      },
    ],
    keyPoints: [
      'NH₃ is the ONLY common alkaline gas; dry strictly with CaO (quicklime)!',
      'NH₃ test: damp red litmus → BLUE + dense white smoke with HCl.',
      'Haber: N₂ + 3H₂ ⇌ 2NH₃ (Fe, ~450°C, ~200 atm).',
      'Conc. HNO₃ gives brown NO₂ gas with copper (NOT H₂!); passivates Al & Fe.',
      'Brown Ring Test (fresh FeSO₄ + conc. H₂SO₄) proves nitrate (NO₃⁻).',
    ],
    topicSummary:
      'From inert atmospheric N₂ to pungent alkaline NH₃, Haber fertilizers, Ostwald HNO₃, and the classic Brown Ring nitrate test, nitrogen chemistry drives modern agriculture, explosives, and atmospheric environmental health.',
    practiceQuestions: [
      {question: 'Name the single correct drying agent for laboratory ammonia gas and state why conc. H₂SO₄ fails.', answer: 'Quicklime (CaO). Conc. H₂SO₄ is acidic and neutralizes basic NH₃ immediately forming (NH₄)₂SO₄.'},
      {question: 'State the Haber process equation plus its catalyst, approximate temperature, and pressure.', answer: 'N₂ + 3H₂ ⇌ 2NH₃; finely divided iron catalyst, ~450°C, ~200 atm.'},
      {question: 'Describe the exact lab test proving a solid contains ammonium ions (NH₄⁺).', answer: 'Warm gently with aqueous NaOH; pungent gas evolves turning damp red litmus blue and giving dense white smoke with HCl.'},
      {question: 'Explain why concentrated nitric acid is safely transported inside aluminium tankers.', answer: 'Conc. HNO₃ rapidly passivates aluminium, sealing its surface under an impermeable Al₂O₃ layer preventing further attack.'},
      {question: 'Write the step-by-step observation of the Brown Ring Test for NO₃⁻ ions.', answer: 'Add freshly prepared FeSO₄ solution to test solution, then slowly pour conc. H₂SO₄ down the tilted tube wall → a distinct brown ring forms at the boundary layer.'},
      {question: 'Name the only two metals that release hydrogen gas with very dilute (~1%) cold nitric acid.', answer: 'Magnesium (Mg) and Manganese (Mn).'},
    ],
  },
];
