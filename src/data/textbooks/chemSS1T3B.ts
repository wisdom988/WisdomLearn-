import type {LessonTopic} from '../../types';

export const CHEM_SS1_T3B_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-chemistry-t3-s2',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 21,
    title: 'Avogadro’s Law & Molar Volume',
    summary:
      'Linking Avogadro’s Law with Gay-Lussac’s ratios, proving gases like H₂/O₂/Cl₂ are diatomic, molar volume at STP (22.4 dm³) vs RTP (24 dm³), and density-molar mass links.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Fill three identical footballs at 0°C and 1 atm with light helium, medium oxygen, and heavy carbon dioxide—and amazingly, ALL three balls hold the EXACT same number of invisible molecules! Avogadro’s Law is the secret bridge turning gas volume measurements straight into molecular formulas and molar masses.',
    definitions: [
      {term: 'Avogadro’s Law', meaning: 'Equal volumes of ALL gases under identical temperature and pressure contain the exact same number of molecules (V ∝ n).'},
      {term: 'Molar Volume at STP', meaning: 'Volume of 1 mole of any gas at 0°C (273 K) and 1 atm = 22.4 dm³ (22,400 cm³).'},
      {term: 'Molar Volume at RTP', meaning: 'Volume of 1 mole of any gas at room temperature (~25°C) and 1 atm = 24.0 dm³ (24,000 cm³).'},
      {term: 'Atomicity', meaning: 'The total number of atoms contained inside one molecule of an element (monatomic = He/Ar: 1; diatomic = H₂/O₂/N₂/Cl₂: 2; triatomic = O₃: 3; P₄: 4; S₈: 8).'},
      {term: 'Gas Density Link', meaning: 'At STP, Molar Mass (g/mol) = Gas Density (g/dm³) × 22.4 dm³/mol.'},
      {term: 'Vapour Density Link', meaning: 'Vapour Density (VD) = ½ × Relative Molecular Mass (Mr).'},
    ],
    formulas: [
      {label: 'Molar Volume at STP', expression: 'V = n × 22.4 dm³   (at 273 K, 1 atm)'},
      {label: 'Molar Mass from STP Density', expression: 'M = Density (g/dm³) × 22.4'},
      {label: 'Vapour Density Shortcut', expression: 'Mr = 2 × VD'},
    ],
    sections: [
      {
        heading: 'How Avogadro Explained Gay-Lussac’s Volume Paradox',
        paragraphs: ['Dalton could not explain why 1 vol H₂ + 1 vol Cl₂ → 2 vol HCl (not 1 vol!). Avogadro cracked it in one brilliant step:'],
        bullets: [
          'If H₂ and Cl₂ were single atoms, 1 molecule H + 1 molecule Cl could only make 1 molecule HCl (wrong!).',
          'Because H₂ and Cl₂ are DIATOMIC molecules (2 atoms each): 1 H₂ + 1 Cl₂ → 2 HCl! Ratio = 1 : 1 : 2 volumes — matching lab experiments 100%!',
        ],
      },
      {
        heading: 'Fast Atomicity Table for Exams',
        paragraphs: ['Count atoms inside ONE free molecule of each element:'],
        bullets: [
          'Monatomic (1): All noble gases — He, Ne, Ar, Kr, Xe.',
          'Diatomic (2): H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂.',
          'Triatomic (3): Ozone (O₃).',
          'Polyatomic: White phosphorus (P₄), Rhombic sulphur (S₈).',
        ],
      },
    ],
    typesList: [
      {name: 'Monatomic Gases', description: 'Complete noble-gas outer octets; single floating atoms.', example: 'He, Ne, Ar.'},
      {name: 'Diatomic Gases', description: 'Pair up covalently to attain stable octet/duplet.', example: 'H₂, N₂, O₂, Cl₂.'},
      {name: 'STP Molar Volume', description: '0°C (273 K), 1 atm → 22.4 dm³ mol⁻¹.', example: 'WAEC Nigeria default value!'},
      {name: 'RTP Molar Volume', description: '25°C (298 K), 1 atm → 24.0 dm³ mol⁻¹.', example: 'Check question prompt carefully!'},
    ],
    characteristics: [
      'A heavy gas (like SO₂, 64 g/mol) and a super-light gas (like H₂, 2 g/mol) have completely different MASSES per litre, yet identical MOLECULE COUNTS per litre at STP!',
      'Gas density increases straight with molar mass at identical T & P.',
    ],
    advantages: [
      'Lets chemists determine unknown gas molar mass simply by weighing 1 litre at STP — no fancy mass spectrometer needed!',
    ],
    disadvantages: [
      'Applies only to GASES (never liquids or solids like liquid water!).',
    ],
    table: {
      title: 'Comparing 1 Mole of Three Different Gases at STP',
      headers: ['Gas', 'Molar Mass (g/mol)', 'Volume at STP', 'Number of Molecules', 'Density at STP'],
      rows: [
        ['Hydrogen (H₂)', '2 g', '22.4 dm³', '6.02 × 10²³', '0.089 g/dm³'],
        ['Nitrogen (N₂)', '28 g', '22.4 dm³', '6.02 × 10²³', '1.25 g/dm³'],
        ['Carbon Dioxide (CO₂)', '44 g', '22.4 dm³', '6.02 × 10²³', '1.96 g/dm³'],
      ],
    },
    diagram: {
      title: 'Avogadro’s Equal-Volume Boxes at Identical T & P',
      ascii:
        '   [ 1 dm³ H₂ ]         [ 1 dm³ O₂ ]         [ 1 dm³ CO₂ ]\n' +
        '   (  •  •  •  )        (  •• •• •• )       ( ••• ••• ••• )\n' +
        '   N molecules!         N molecules!        N molecules!\n' +
        '   (Lightest mass)      (Medium mass)       (Heaviest mass)',
      description: 'Identical volumes at equal temperature and pressure always hold equal molecule counts regardless of molecule mass.',
    },
    workedExamples: [
      {
        problem: 'A dry gas has a density of 1.43 g/dm³ at STP. Calculate its molar mass and identify the likely diatomic gas.',
        steps: [
          'M = Density × Molar Volume (22.4) = 1.43 × 22.4 = 32.0 g/mol.',
          'Since it is diatomic (X₂), atomic mass = 32 ÷ 2 = 16 → Oxygen (O₂)!',
        ],
        answer: 'Molar mass = 32.0 g/mol → Gas is Oxygen (O₂).',
      },
    ],
    keyPoints: [
      'Equal volumes of ALL gases (same T & P) = equal number of molecules.',
      'STP = 22.4 dm³/mol; RTP = 24.0 dm³/mol.',
      'Molar Mass (g/mol) = STP Density (g/dm³) × 22.4.',
      'Atomicity: He=1, O₂=2, O₃=3, P₄=4, S₈=8.',
      'Always read whether the problem specifies STP or RTP!',
    ],
    topicSummary:
      'Avogadro’s Law links equal gas volumes straight to equal molecule counts, proving diatomic element formulas and unlocking molar mass from STP density and vapour density with effortless accuracy.',
    practiceQuestions: [
      {question: 'State Avogadro’s Law and explain how it shows chlorine and hydrogen are diatomic.', answer: 'Equal volumes of gases at same T & P hold equal molecules. 1 vol H₂ + 1 vol Cl₂ → 2 vol HCl requires splitting both H and Cl molecules into two halves, proving both are diatomic (H₂, Cl₂).'},
      {question: 'How many molecules are contained in 5.6 dm³ of NH₃ gas at STP? (NA = 6.02 × 10²³)', answer: 'n = 5.6 ÷ 22.4 = 0.25 mol → 0.25 × 6.02 × 10²³ = 1.505 × 10²³ molecules.'},
      {question: 'What is the atomicity of: (a) Argon, (b) Ozone, (c) White phosphorus, (d) Sulphur?', answer: '(a) 1, (b) 3, (c) 4, (d) 8.'},
      {question: 'Calculate the STP density of CO₂ gas (C=12, O=16, Molar Vol=22.4 dm³).', answer: 'Density = M ÷ 22.4 = 44 ÷ 22.4 = 1.96 g/dm³.'},
      {question: 'Which holds MORE total atoms at STP: 1 dm³ of He or 1 dm³ of O₃? Explain.', answer: 'Both hold equal MOLECULES (N), but O₃ has 3 atoms per molecule vs He’s 1 atom—so O₃ holds 3× MORE atoms!'},
      {question: 'Calculate the volume of 4.4 g of CO₂ at STP.', answer: 'n = 4.4 ÷ 44 = 0.10 mol → V = 0.10 × 22.4 = 2.24 dm³.'},
    ],
  },
  {
    id: 'ss1-chemistry-t3-s3',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 22,
    title: 'Salts: Types, Solubility & Prep',
    summary:
      'Five types of salts (normal, acid, basic, double, complex), complete solubility rules table, and choosing the exact best preparation method (titration, acid+excess solid, precipitation, direct synthesis).',
    readMinutes: 17,
    notes: [],
    introduction:
      'You know NaCl for stew—yet Epsom salt, alum purifying muddy river water, baking soda fluffing puff-puff, and white AgCl detecting chlorides are ALL salts too! Knowing the exact solubility rules lets you pick the single clean laboratory recipe for preparing ANY pure dry salt on your first try.',
    definitions: [
      {term: 'Salt', meaning: 'An ionic compound formed when all or part of the replaceable H⁺ ions of an acid are replaced by metallic ions or NH₄⁺.'},
      {term: 'Normal Salt', meaning: 'Formed when ALL replaceable H⁺ ions of an acid are completely replaced (e.g. NaCl, Na₂SO₄, CaCO₃).'},
      {term: 'Acid Salt', meaning: 'Formed when only PART of the replaceable H⁺ ions of a polybasic acid are replaced (e.g. NaHCO₃, NaHSO₄, KH₂PO₄).'},
      {term: 'Basic Salt', meaning: 'Contains unneutralized OH⁻ or O²⁻ ions alongside anion (e.g. Zn(OH)Cl, Cu(OH)₂·CuCO₃).'},
      {term: 'Double Salt', meaning: 'Two distinct simple salts crystallized together yielding three ions in solution—e.g. Potash Alum, KAl(SO₄)₂·12H₂O!'},
      {term: 'Complex Salt', meaning: 'Contains a tightly bound coordinate complex ion staying intact in water—e.g. K₄[Fe(CN)₆] or [Cu(NH₃)₄]SO₄.'},
      {term: 'Salt Hydrolysis', meaning: 'Reaction of certain salt ions with water creating acidic solutions (e.g. NH₄Cl, AlCl₃, FeCl₃) or alkaline solutions (e.g. Na₂CO₃, CH₃COONa)!'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Memorizing Solubility Rules in 30 Seconds ("SNAP")',
        paragraphs: ['Check these four effortless rules before preparing ANY salt:'],
        bullets: [
          'ALL Sodium (Na⁺), Potassium (K⁺), Ammonium (NH₄⁺), and ALL Nitrate (NO₃⁻) salts are SOLUBLE! ("SNAP")',
          'ALL Chlorides (Cl⁻) are soluble EXCEPT AgCl, PbCl₂ (soluble hot!), Hg₂Cl₂.',
          'ALL Sulphates (SO₄²⁻) are soluble EXCEPT BaSO₄, PbSO₄, CaSO₄ (sparingly soluble).',
          'ALL Carbonates (CO₃²⁻) & Hydroxides (OH⁻) are INSOLUBLE EXCEPT Na⁺, K⁺, NH₄⁺ (and slightly Ca(OH)₂ / Ba(OH)₂).',
        ],
      },
      {
        heading: 'Four Exact Laboratory Recipes to Prepare Pure Dry Salts',
        paragraphs: ['Match the salt’s solubility and metal reactivity precisely:'],
        bullets: [
          '1. Insoluble salt (e.g. AgCl, BaSO₄, PbSO₄, CaCO₃) → PRECIPITATION (Double Decomposition): Mix 2 soluble aqueous salts → filter precipitate → wash distilled water → dry!',
          '2. Soluble salt of Na⁺, K⁺, NH₄⁺ (e.g. NaCl, K₂SO₄, (NH₄)₂SO₄) → TITRATION (Acid + Alkali with indicator) → repeat WITHOUT indicator → evaporate/crystallize!',
          '3. Soluble salt of Mg, Zn, Fe, Cu (e.g. ZnSO₄, CuSO₄) → ACID + EXCESS solid metal/oxide/carbonate → filter excess solid → crystallize filtrate!',
          '4. Anhydrous binary halide (e.g. FeCl₃, AlCl₃) → DIRECT COMBINATION of hot metal + dry Cl₂ gas!',
        ],
      },
    ],
    typesList: [
      {name: 'Normal Salt', description: 'All H⁺ replaced (NaCl, KNO₃).', example: 'Not always pH 7 (e.g. Na₂CO₃ is alkaline!).'},
      {name: 'Acid Salt', description: 'Retains replaceable H⁺ (NaHSO₄, NaHCO₃).', example: 'Baking soda NaHCO₃.'},
      {name: 'Double Salt', description: 'Gives all constituent ions in water.', example: 'Potash alum KAl(SO₄)₂·12H₂O (clears muddy water!).'},
      {name: 'Complex Salt', description: 'Holds central metal + ligands in brackets.', example: 'Deep-blue [Cu(NH₃)₄]SO₄.'},
    ],
    characteristics: [
      'NEVER prepare Na₂SO₄ by adding solid metallic sodium to acid — sodium EXPLODES violently! Always use titration with NaOH.',
      'NEVER prepare CuSO₄ from copper metal + dilute H₂SO₄ — copper does NOT react! Use CuO or CuCO₃ + dilute H₂SO₄.',
      'Hydrolysis rule: Strong acid + Weak base salt (NH₄Cl, FeCl₃) = ACIDIC (pH < 7). Weak acid + Strong base salt (Na₂CO₃, CH₃COONa) = ALKALINE (pH > 7)!',
    ],
    advantages: [
      'Exact solubility rules predict precipitation tests (Ag⁺ + Cl⁻ → white AgCl↓; Ba²⁺ + SO₄²⁻ → white BaSO₄↓) instantaneously.',
    ],
    disadvantages: [
      'Choosing the wrong salt-prep method fails completely or risks dangerous alkali-metal explosions.',
    ],
    table: {
      title: 'Choosing the Exact Right Salt Preparation Method',
      headers: ['Target Salt', 'Solubility', 'Best Lab Method', 'Starting Reagents'],
      rows: [
        ['PbSO₄ / BaSO₄ / AgCl', 'INSOLUBLE', 'Precipitation', 'Pb(NO₃)₂ + Na₂SO₄ (or AgNO₃ + NaCl)'],
        ['NaCl / KNO₃ / NH₄Cl', 'Soluble (Group 1/NH₄)', 'Acid–Alkali Titration', 'NaOH + HCl (repeat without indicator!)'],
        ['CuSO₄·5H₂O', 'Soluble (Cu unreactive)', 'Acid + Excess Oxide/CO₃²⁻', 'Excess CuO + dil. H₂SO₄'],
        ['ZnSO₄·7H₂O', 'Soluble (Zn reactive)', 'Acid + Excess Metal', 'Excess Zn + dil. H₂SO₄'],
        ['Anhydrous FeCl₃', 'Soluble (deliquescent)', 'Direct Combination', 'Heated Fe + dry Cl₂ gas'],
      ],
    },
    diagram: {
      title: 'Decision Tree for Preparing Any Pure Dry Salt',
      ascii:
        '     Is the Salt SOLUBLE in water?\n' +
        '       /                        \\\n' +
        '     NO                         YES\n' +
        '     |                           |\n' +
        '  [PRECIPITATION]       Is it Na⁺, K⁺, or NH₄⁺?\n' +
        '  (2 soluble salts)       /                 \\\n' +
        '                        YES                  NO\n' +
        '                         |                    |\n' +
        '                   [TITRATION]      [ACID + EXCESS SOLID]',
      description: 'Three quick yes/no checks pick the exact safe WAEC salt-preparation method every single time.',
    },
    workedExamples: [
      {
        problem: 'Describe cleanly how to prepare pure dry crystals of copper(II) tetraoxosulphate(VI), CuSO₄·5H₂O, starting from copper(II) oxide and dilute H₂SO₄.',
        steps: [
          'Warm dilute H₂SO₄ gently in a beaker and add EXCESS black CuO powder in small portions with stirring until excess black solid remains unreacted (ensures ALL acid is neutralized!).',
          'Filter out the excess unreacted CuO residue.',
          'Heat the clear blue CuSO₄ filtrate gently to concentrate to saturation point (crystal test on glass rod).',
          'Allow to cool slowly for blue crystals to grow; filter, wash lightly, and dry between filter papers.',
        ],
        answer: 'Warm dil. H₂SO₄ + excess CuO → filter excess → evaporate to saturation → cool to crystallize → dry between filter papers.',
      },
    ],
    keyPoints: [
      'SNAP rule: ALL Na⁺, K⁺, NH₄⁺, and NO₃⁻ salts are soluble!',
      'Insoluble salts (AgCl, BaSO₄, PbSO₄, CaCO₃) → PRECIPITATION.',
      'Na⁺/K⁺/NH₄⁺ salts → TITRATION (remember to repeat without indicator for pure crystals!).',
      'NH₄Cl & FeCl₃ solutions test ACIDIC (hydrolysis); Na₂CO₃ tests ALKALINE!',
      'Always use CuO (NOT Cu metal) with dilute acid!',
    ],
    topicSummary:
      'Salts divide into normal, acid, basic, double, and complex types governed by crisp solubility rules ("SNAP"). Matching solubility and metal reactivity directly selects precipitation, titration, excess-solid neutralization, or direct synthesis for pure dry crystals.',
    practiceQuestions: [
      {question: 'Name one salt class matching each formula: (a) NaHCO₃, (b) KAl(SO₄)₂·12H₂O, (c) K₄[Fe(CN)₆], (d) Zn(OH)Cl.', answer: '(a) Acid salt, (b) Double salt, (c) Complex salt, (d) Basic salt.'},
      {question: 'Which two soluble reagents would you mix to prepare pure insoluble lead(II) chloride (PbCl₂)?', answer: 'Aqueous lead(II) nitrate, Pb(NO₃)₂, and aqueous sodium chloride, NaCl (or dilute HCl).'},
      {question: 'Why is excess solid Zn or CuO used when preparing ZnSO₄ or CuSO₄ from dilute H₂SO₄?', answer: 'To guarantee that every drop of acid is completely neutralized—excess insoluble solid is easily removed afterward by filtration.'},
      {question: 'Explain why an aqueous solution of Na₂CO₃ turns red litmus paper BLUE.', answer: 'Salt hydrolysis: CO₃²⁻ (from weak H₂CO₃) reacts with water forming excess OH⁻ ions, creating an alkaline solution (strong base NaOH + weak acid H₂CO₃).'},
      {question: 'List all common INSOLUBLE chlorides and INSOLUBLE sulphates.', answer: 'Insoluble chlorides: AgCl, PbCl₂ (sparingly cold), Hg₂Cl₂. Insoluble sulphates: BaSO₄, PbSO₄ (CaSO₄ sparingly).'},
      {question: 'Why can you NOT prepare pure NaCl crystals by pouring sodium metal into dilute HCl?', answer: 'Metallic sodium reacts explosively with acids, endangering the laboratory; safe titration of NaOH + HCl is mandatory.'},
    ],
  },
  {
    id: 'ss1-chemistry-t3-s4',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 23,
    title: 'Water Hardness & Sewage Treatment',
    summary:
      'Town municipal water purification steps (aeration, coagulation/alum, sedimentation, filtration, chlorination), sewage treatment stages (primary, secondary/activated sludge, tertiary), and water pollution.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Turn on a clean urban water tap and out pours crystal-clear safe water—yet only hours earlier, that same water may have swirled brown with river silt, algae, and bacteria! Municipal purification plants and modern sewage works harness simple chemistry (coagulation, sand beds, chlorination, and bacterial digestion) to protect entire cities from cholera and typhoid.',
    definitions: [
      {term: 'Coagulation / Flocculation', meaning: 'Adding potash alum (KAl(SO₄)₂·12H₂O) to muddy water so fine suspended clay particles clump into heavy flocs that sink rapidly.'},
      {term: 'Sedimentation', meaning: 'Letting water sit quietly inside wide settling tanks so heavy clumped mud/flocs sink downward by gravity.'},
      {term: 'Chlorination', meaning: 'Dosing tiny measured amounts of chlorine gas or hypochlorite into filtered water to kill deadly cholera, typhoid, and dysentery microbes.'},
      {term: 'Fluoridation', meaning: 'Adding trace fluoride ions (F⁻) to drinking water to harden tooth enamel and lower dental decay.'},
      {term: 'Aeration', meaning: 'Spraying water into air to boost dissolved O₂, oxidize smelly iron/sulphur compounds, and expel foul gases.'},
      {term: 'Sewage', meaning: 'Domestic, industrial, and toilet wastewater rich in organic waste, detergents, pathogens, and suspended grit.'},
      {term: 'Activated Sludge', meaning: 'Air-pumped biological tank teeming with aerobic bacteria that digest dissolved sewage organic matter cleanly during secondary treatment.'},
      {term: 'Water Pollution', meaning: 'Contaminating rivers, wells, or lagoons with untreated sewage, crude oil, factory heavy metals, plastics, or NPK fertilizer runoff.'},
    ],
    formulas: [
      {label: 'Chlorine Disinfection Reaction', expression: 'Cl₂(g) + H₂O(l) ⇌ HCl(aq) + HOCl(aq) (hypochlorous acid kills germs!)'},
    ],
    sections: [
      {
        heading: 'Six Sequential Stages of Municipal Drinking-Water Treatment',
        paragraphs: ['Every city waterworks moves raw muddy river water through this exact order:'],
        bullets: [
          '1. Screening: Metal grates trap branches, rags, and floating plastics.',
          '2. Aeration: Sprays water upward adding O₂ and removing stale smell.',
          '3. Coagulation (Alum): Adds potash alum to clump ultra-fine silt into heavy flocs.',
          '4. Sedimentation: Heavy flocs settle cleanly to the bottom tank floor.',
          '5. Sand & Gravel Filtration: Slow seepage removes remaining tiny particles & cysts.',
          '6. Chlorination & pH Check: Kills pathogens (add slight Ca(OH)₂ lime if too acidic; optional trace F⁻).',
        ],
      },
      {
        heading: 'Three Stages of Wastewater / Sewage Treatment',
        paragraphs: ['Never discharge raw urban sewage straight into rivers!'],
        bullets: [
          'Primary (Physical): Bar screens + grit chambers + sedimentation tanks remove rags, sand, and heavy raw sludge.',
          'Secondary (Biological): Aerobic bacteria inside aeration tanks ("activated sludge") digest organic sewage into harmless CO₂, H₂O, and settled bio-sludge (anaerobic digesters turn sludge into clean METHANE biogas fuel + safe compost!).',
          'Tertiary (Chemical Polishing): Removes leftover nitrates/phosphates + chlorination/UV disinfection before safe discharge into rivers.',
        ],
      },
    ],
    typesList: [
      {name: 'Potash Alum', description: 'Flocculant clumping fine colloidal river clay.', example: 'KAl(SO₄)₂·12H₂O.'},
      {name: 'Slaked Lime (Ca(OH)₂)', description: 'Raises acidic pH after alum/chlorine dosing & removes temporary hardness.', example: 'Protects metal distribution pipes.'},
      {name: 'Chlorine / Bleach', description: 'Cheap potent germicide generating HOCl.', example: 'Prevents cholera & typhoid outbreaks.'},
      {name: 'Methane Biogas', description: 'Clean cooking gas harvested from anaerobic sewage sludge digesters.', example: 'Converts waste into electricity & heat!'},
    ],
    characteristics: [
      'Alum clarifies water ONLY (removes mud)—it does NOT kill bacteria! Chlorination or boiling is ALWAYS required to kill microbes.',
      'Over-chlorinating gives sharp swimming-pool taste; under-chlorinating lets cholera survive.',
      'Hardness removal (lime/soda) prevents scale deposits inside distribution pipes and town boilers.',
    ],
    advantages: [
      'Clean treated pipe water slashes infant diarrhoea deaths dramatically across cities.',
      'Modern sewage digesters recycle human waste into renewable biogas fuel and agricultural sludge manure.',
    ],
    disadvantages: [
      'Poorly maintained aging water plants and open gutters allow sewage seepage directly into wells during heavy rains.',
    ],
    table: {
      title: 'Quick Role Check: Chemicals Used in Town Water Treatment',
      headers: ['Chemical Added', 'Exact Job Performed', 'Stage Added'],
      rows: [
        ['Potash Alum', 'Coagulates fine clay into sinking flocs', 'Coagulation'],
        ['Sand & Gravel Beds', 'Traps remaining fine suspended specks', 'Filtration'],
        ['Chlorine (Cl₂)', 'Kills bacteria/viruses (cholera, typhoid)', 'Disinfection'],
        ['Slaked Lime Ca(OH)₂', 'Adjusts acidity & softens temporary hardness', 'pH control'],
        ['Trace Fluoride (F⁻)', 'Protects teeth against cavities', 'Final polish'],
      ],
    },
    diagram: {
      title: 'Town Water Purification Pipeline (River → Safe Tap)',
      ascii:
        '  [River] -> [Screen] -> [Alum/Coag.] -> [Settle] -> [Sand Filter] -> [Cl₂] -> [Clean Tap!]\n' +
        '            (logs)      (mud clumps)    (sinks)     (tiny grit)     (germs)',
      description: 'Each sequential barrier strips one contaminant class—debris, clay, cysts, and bacteria—yielding safe clear water.',
    },
    workedExamples: [
      {
        problem: 'A village takes muddy brown pond water, stirs in potash alum until crystal clear, and drinks it immediately without boiling or adding bleach. Explain why villagers still caught cholera.',
        steps: [
          'Potash alum is a COAGULANT—it clumps suspended clay particles so they sink, making water look clear.',
          'Microscopic Vibrio cholerae bacteria are too tiny to vanish completely during settling and remain alive unless killed by heat (boiling) or chemical disinfection (chlorination).',
        ],
        answer: 'Alum only removes visible mud/silt; it does NOT kill invisible cholera bacteria. Boiling or chlorination is essential.',
      },
    ],
    keyPoints: [
      'Order: Screening → Aeration → Alum (Coagulation) → Sedimentation → Filtration → Chlorination.',
      'Alum clears mud ONLY — ALWAYS boil or chlorinate to kill bacteria!',
      'Sewage stages: Primary (physical) → Secondary (biological bacteria) → Tertiary (chemical/UV).',
      'Anaerobic sludge digesters generate clean METHANE (CH₄) biogas!',
      'Slaked lime neutralizes acidity after alum dosing.',
    ],
    topicSummary:
      'Safe drinking water depends on multi-stage purification uniting aeration, alum coagulation, sedimentation, sand filtration, and chlorination. Treating wastewater through physical, biological activated-sludge, and tertiary polishing stages shields rivers and recovers valuable methane biogas.',
    practiceQuestions: [
      {question: 'List the six stages of municipal town-water purification in exact sequence.', answer: 'Screening, Aeration, Coagulation (alum), Sedimentation, Sand filtration, and Chlorination/disinfection.'},
      {question: 'State the exact function of potash alum and chlorine in a waterworks.', answer: 'Potash alum coagulates fine suspended clay/silt particles into heavy sinking flocs; chlorine kills harmful disease-causing microbes (cholera, typhoid).'},
      {question: 'Explain why clear sparkling well water is NOT automatically safe to drink.', answer: 'Colourless dissolved poisons (lead, nitrates) and microscopic bacteria/viruses are completely invisible to the naked eye.'},
      {question: 'Distinguish between primary and secondary sewage treatment.', answer: 'Primary physically screens rags/grit and settles heavy solids; secondary uses aerobic bacteria inside activated-sludge tanks to digest dissolved organic wastes biologically.'},
      {question: 'What useful renewable gas is harvested during anaerobic digestion of sewage sludge?', answer: 'Methane (CH₄) biogas.'},
      {question: 'State three simple household methods for making doubtful water safe when town supply fails.', answer: 'Boiling vigorously for 1–3 minutes, adding measured household chlorine/water-guard drops, or certified ceramic/membrane filtration (plus solar SODIS in clear bottles).'},
    ],
  },
  {
    id: 'ss1-chemistry-t3-s5',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 24,
    title: 'Carbon & Allotropes Review',
    summary:
      'Consolidation of SS1 carbon chemistry: fullerenes (C₆₀ buckyballs) & graphene, producer gas vs water gas fuels, global carbon cycle chemistry, and rapid SS1 end-of-year revision.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Beyond classic diamond and graphite, modern materials chemists discovered hollow soccer-ball carbon cages (buckminsterfullerene, C₆₀) and single-atom-thick graphene sheets 200 times stronger than steel! Wrap up SS1 Chemistry by reviewing carbon’s allotropes, industrial fuel gases (water gas & producer gas), and your complete SS1 mastery checklist.',
    definitions: [
      {term: 'Buckminsterfullerene (C₆₀)', meaning: 'A hollow soccer-ball-shaped crystalline allotrope of carbon made of 60 atoms linked in pentagons and hexagons (buckyball).'},
      {term: 'Graphene', meaning: 'A single atom-thick flat honeycomb sheet of graphite—ultra-strong, flexible, transparent, and an extraordinary conductor.'},
      {term: 'Producer Gas', meaning: 'Low-grade industrial fuel mixture of CO (33%) + N₂ (67%) made by passing AIR over red-hot coke (C + O₂/N₂ → CO + N₂).'},
      {term: 'Water Gas', meaning: 'High-grade clean fuel mixture of CO (50%) + H₂ (50%) made by passing STEAM over red-hot coke (C + H₂O → CO + H₂)!'},
      {term: 'Greenhouse Gases', meaning: 'Heat-trapping atmospheric gases (CO₂, CH₄, N₂O, H₂O vapour) whose rapid build-up drives global warming and rising sea levels.'},
      {term: 'Dry Ice', meaning: 'Solid carbon(IV) oxide (−78.5°C) that sublimes directly into cold gas leaving zero wet puddle—ideal for ice-cream & vaccine shipping.'},
    ],
    formulas: [
      {label: 'Water Gas Synthesis (Endothermic)', expression: 'C(s) + H₂O(g) —1000°C→ CO(g) + H₂(g)'},
      {label: 'Producer Gas Synthesis (Exothermic)', expression: '2C(s) + O₂(g) + 4N₂(g) → 2CO(g) + 4N₂(g)'},
    ],
    sections: [
      {
        heading: 'Comparing Water Gas vs Producer Gas (Classic Exam Contrast!)',
        paragraphs: ['Always spot whether the feedstock blown over red-hot coke is STEAM or AIR:'],
        bullets: [
          'Water gas (Coke + STEAM): CO + H₂ — BOTH gases burn fiercely! High calorific value (much hotter fuel!).',
          'Producer gas (Coke + AIR): CO + N₂ — 2/3 is non-flammable inert nitrogen! Lower calorific value, cheaper to produce.',
          'Industrial trick: Alternate air blast (exothermic, reheats coke) with steam blast (endothermic, yields hot water gas)!',
        ],
      },
      {
        heading: 'SS1 Chemistry Rapid End-of-Year Checklist',
        paragraphs: ['You have now conquered the entire SS1 foundation—verify every pillar below:'],
        bullets: [
          'Separation: Filtration, crystallization, fractional distillation, Rf = spot ÷ front.',
          'Atom & Periodic: A = Z + N, isotopes (Ar), s/p/d/f (Cr & Cu exceptions!), ionic/covalent/coordinate/H-bonding.',
          'Stoichiometry: n = m÷M = V÷22.4 = C×V, empirical/molecular (Mr = 2×VD), limiting reagent, % yield.',
          'Gas Laws: Boyle, Charles (K = °C+273), General, Graham (R∝1/√M), Dalton SVP subtraction.',
          'Acids, Bases, Salts, Water & Carbon: Indicators, pH, SNAP solubility, salt prep, hardness, crude oil fractions, diamond/graphite/C₆₀.',
        ],
      },
    ],
    typesList: [
      {name: 'Diamond', description: '3D tetrahedral; hardest solid; insulator.', example: 'Glass cutters & drills.'},
      {name: 'Graphite', description: 'Stacked hexagonal sheets; soft; conducts electricity.', example: 'Electrodes & pencils.'},
      {name: 'Fullerene (C₆₀)', description: 'Hollow cage nanospheres.', example: 'Targeted drug delivery & lubricants.'},
      {name: 'Graphene', description: 'Single atomic hexagonal sheet.', example: 'Flexible touchscreens, batteries, sensors.'},
    ],
    characteristics: [
      'All carbon allotropes share identical chemical burns: C(s) + O₂(g) → CO₂(g).',
      'Water gas burns FAR hotter than producer gas because H₂ burns cleanly whereas N₂ in producer gas is inert!',
      'Dry ice sublimes smoothly at −78.5°C keeping vaccines frozen with zero melted water damage.',
    ],
    advantages: [
      'Graphene and carbon nanotubes promise ultra-light aircraft bodies, super-fast charging batteries, and flexible electronics.',
      'Water gas provides clean industrial hydrogen synthesis gas (syngas) for ammonia and methanol.',
    ],
    disadvantages: [
      'Both water gas and producer gas contain toxic flammable CO gas—require strict leak sensors and ventilation.',
    ],
    table: {
      title: 'Water Gas vs Producer Gas Comparison',
      headers: ['Feature', 'Water Gas', 'Producer Gas'],
      rows: [
        ['Feedstock over Red-Hot Coke', 'STEAM (H₂O)', 'AIR (O₂ + N₂)'],
        ['Main Composition', 'CO + H₂ (~50% / 50%)', 'CO + N₂ (~33% / 67%)'],
        ['Thermal Process', 'Endothermic (cools coke)', 'Exothermic (heats coke)'],
        ['Calorific / Heat Value', 'VERY HIGH (both burn!)', 'LOW (N₂ dilutes flame)'],
        ['Major Use', 'High-heat fuel & H₂ feedstock', 'Glass/steel furnace cheap fuel'],
      ],
    },
    diagram: {
      title: 'Alternating Coke Furnace: Producer Gas + Water Gas',
      ascii:
        '  AIR blast   --> [ Red-Hot Coke ] --> Producer Gas (CO + N₂, heats bed!)\n' +
        '  STEAM blast --> [ Red-Hot Coke ] --> Water Gas    (CO + H₂, high heat!)',
      description: 'Alternating air and steam blasts sustain furnace temperature while generating both industrial fuel gases efficiently.',
    },
    workedExamples: [
      {
        problem: 'Explain why water gas produces far MORE heat per litre burned than producer gas, and identify the extra non-flammable gas diluting producer gas.',
        steps: [
          'Water gas contains ~50% CO and ~50% H₂—100% of its gas volume is combustible fuel.',
          'Producer gas contains ~33% CO and ~67% inert Nitrogen (N₂)—only one-third actually burns, and nitrogen wastes heat absorbing warmth out the chimney.',
        ],
        answer: 'Water gas is 100% combustible (CO + H₂); producer gas is diluted ~67% by inert non-flammable nitrogen (N₂).',
      },
    ],
    keyPoints: [
      'C₆₀ (buckyball) & single-sheet graphene are modern crystalline carbon allotropes.',
      'Water gas (steam + coke) = CO + H₂ (high heat!).',
      'Producer gas (air + coke) = CO + N₂ (low heat, inert N₂!).',
      'Dry ice = solid CO₂ (sublimes cleanly at −78.5°C).',
      'Congratulations on completing all 24 SS1 Chemistry chapters offline!',
    ],
    topicSummary:
      'Carbon’s astonishing allotropes—diamond, graphite, C₆₀ fullerenes, and graphene—alongside industrial fuel gases (water gas and producer gas) and greenhouse chemistry crown the complete SS1 Chemistry foundation.',
    practiceQuestions: [
      {question: 'State two modern crystalline allotropes of carbon beyond diamond and graphite, giving one promising use of each.', answer: 'Buckminsterfullerene C₆₀ (targeted drug carriers/lubricants) and Graphene (flexible touchscreens, fast-charging batteries, ultra-strong composites).'},
      {question: 'Write balanced equations for the manufacture of: (a) water gas, and (b) producer gas from red-hot coke.', answer: '(a) C + H₂O(g) → CO + H₂; (b) 2C + O₂ + 4N₂ → 2CO + 4N₂.'},
      {question: 'Why is water gas a much better heating fuel than producer gas?', answer: 'Both CO and H₂ burn exothermically in water gas (100% fuel), whereas roughly two-thirds of producer gas is inert non-flammable nitrogen (N₂).'},
      {question: 'What is dry ice and why is it preferred to ordinary ice for transporting frozen vaccines?', answer: 'Solid CO₂ (−78.5°C). It sublimes directly into cold gas leaving zero messy liquid water to damage boxes or labels.'},
      {question: 'Name three greenhouse gases and state one human activity increasing CO₂ levels rapidly.', answer: 'CO₂, methane (CH₄), nitrous oxide (N₂O). Burning fossil fuels (petrol, coal, diesel) and deforestation rapidly raise CO₂.'},
      {question: 'Quick SS1 Revision: How many moles are in 11.2 dm³ of O₂ at STP, and what is its mass? (O=16)', answer: 'n = 11.2 ÷ 22.4 = 0.5 mol → Mass = 0.5 × 32 = 16 g.'},
    ],
  },
];
