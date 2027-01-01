import type {LessonTopic} from '../../types';

export const CHEM_SS1_T2B_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-chemistry-t2-s2',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 13,
    title: 'Empirical & Molecular Formulas',
    summary:
      'Step-by-step calculation of empirical formulas from % mass or gram composition, deriving true molecular formulas using molar mass/vapour density (Mr = 2 × VD), and water of crystallization.',
    readMinutes: 16,
    notes: [],
    introduction:
      'When a forensic chemist analyses a mystery white powder seized at an airport, the machine first reports percentages: 40% Carbon, 6.7% Hydrogen, 53.3% Oxygen! With one simple 4-line division table you convert those raw percentages directly into its simplest ratio (CH₂O) and true molecular formula (glucose, C₆H₁₂O₆)!',
    definitions: [
      {term: 'Empirical Formula', meaning: 'The SIMPLEST whole-number ratio of atoms of each element present in a compound (e.g. CH₂O for glucose, CH for benzene).'},
      {term: 'Molecular Formula', meaning: 'The ACTUAL exact total number of atoms of each element in one single molecule of a compound (e.g. C₆H₁₂O₆ for glucose, C₆H₆ for benzene).'},
      {term: 'Vapour Density (VD)', meaning: 'Mass of a fixed volume of gas or vapour divided by mass of an equal volume of hydrogen gas at the same T and P.'},
      {term: 'Multiplier Factor (n)', meaning: 'The whole number linking empirical to molecular formula: (Empirical Mass) × n = Relative Molecular Mass (Mr).'},
      {term: 'Water of Crystallization', meaning: 'Fixed definite number of water molecules chemically locked inside hydrated crystal lattices (e.g. 5 in CuSO₄·5H₂O, 10 in Na₂CO₃·10H₂O).'},
      {term: 'Anhydrous vs Hydrated', meaning: 'Hydrated salts hold lattice water molecules (often coloured crystals); anhydrous salts have lost all lattice water (usually powdery white).'},
    ],
    formulas: [
      {label: 'Vapour Density & Molar Mass', expression: 'Relative Molecular Mass (Mr) = 2 × Vapour Density (VD)'},
      {label: 'Molecular Formula Link', expression: 'n = Mr ÷ Empirical Formula Mass   →   MF = (EF)ₙ'},
    ],
    sections: [
      {
        heading: 'The Unfailing 4-Step Empirical Formula Table',
        paragraphs: ['Do EVERY problem cleanly in vertical columns—never rush mentally!'],
        bullets: [
          'Step 1: Write % composition (or grams) for each element.',
          'Step 2: Divide EACH value by its own Relative Atomic Mass (Ar) → gives moles.',
          'Step 3: Divide ALL mole answers by the SMALLEST mole value.',
          'Step 4: Round cleanly to whole numbers (if ending in .5, multiply ALL rows by 2; if .33/.67, multiply ALL rows by 3!).',
        ],
      },
      {
        heading: 'Finding Water of Crystallization (x in Salt·xH₂O)',
        paragraphs: ['Heat hydrated blue CuSO₄·xH₂O until constant white anhydrous mass remains:'],
        bullets: [
          'Mass of water lost = Hydrated mass − Anhydrous mass.',
          'Compare Moles of Anhydrous Salt : Moles of H₂O lost → divide both by moles of salt → exact whole number x!',
        ],
      },
    ],
    typesList: [
      {name: 'CH₂O Empirical Family', description: 'Different real molecules sharing ONE empirical formula.', example: 'Methanal (CH₂O), Ethanoic acid (C₂H₄O₂), Glucose (C₆H₁₂O₆)!'},
      {name: 'CH Empirical Family', description: '1:1 carbon-to-hydrogen ratio.', example: 'Ethyne (C₂H₂) and Benzene (C₆H₆).'},
      {name: 'Hydrated Salt', description: 'Crystal lattice contains H₂O (e.g. washing soda).', example: 'Na₂CO₃·10H₂O, MgSO₄·7H₂O (Epsom salt).'},
      {name: 'Anhydrous Salt', description: 'Zero trapped water; useful drying agent.', example: 'White anhydrous CuSO₄ turns BLUE in water (water test!).'},
    ],
    characteristics: [
      'Molecular formula is ALWAYS an exact whole-number multiple of the empirical formula (n = 1, 2, 3…).',
      'For ionic compounds (NaCl, CaO), the formula unit itself IS the empirical formula.',
      'Anhydrous CuSO₄ (white→blue) and CoCl₂ paper (blue→pink) serve as classic chemical tests for WATER.',
    ],
    advantages: [
      'Essential for identifying newly discovered pharmaceuticals, fuels, minerals, and unknown crime-scene compounds.',
    ],
    disadvantages: [
      'Premature rounding (e.g. rounding 1.5 down to 1 instead of multiplying all by 2) produces completely wrong formulas!',
    ],
    table: {
      title: 'Quick Reference: Empirical vs Molecular Formula',
      headers: ['Compound', 'Empirical Formula', 'Multiplier (n)', 'Molecular Formula', 'Mr'],
      rows: [
        ['Glucose', 'CH₂O', '6', 'C₆H₁₂O₆', '180'],
        ['Ethanoic Acid', 'CH₂O', '2', 'C₂H₄O₂', '60'],
        ['Benzene', 'CH', '6', 'C₆H₆', '78'],
        ['Ethyne', 'CH', '2', 'C₂H₂', '26'],
        ['Hydrogen Peroxide', 'HO', '2', 'H₂O₂', '34'],
      ],
    },
    diagram: {
      title: 'Worked Roadmap: % → Empirical → Molecular Formula',
      ascii:
        '  [% Mass] --(÷ Ar)--> [Moles] --(÷ Smallest)--> [Empirical (EF)]\n' +
        '                                                        |\n' +
        '                                              (× n where n = Mr ÷ EF mass)\n' +
        '                                                        v\n' +
        '                                              [Molecular Formula (MF)]',
      description: 'Four clean arithmetic steps convert raw lab percentages straight into exact molecular formulas.',
    },
    workedExamples: [
      {
        problem: 'An organic compound contains 40.0% C, 6.7% H, and 53.3% O. Its vapour density is 30. Find both its empirical formula and molecular formula. (C=12, H=1, O=16)',
        steps: [
          'Moles: C = 40.0 ÷ 12 = 3.33 | H = 6.7 ÷ 1 = 6.70 | O = 53.3 ÷ 16 = 3.33.',
          'Divide by smallest (3.33): C = 1 | H = 2 | O = 1 → Empirical Formula = CH₂O.',
          'EF mass = 12 + 2(1) + 16 = 30. True Mr = 2 × VD = 2 × 30 = 60.',
          'n = 60 ÷ 30 = 2 → Molecular Formula = (CH₂O)₂ = C₂H₄O₂ (ethanoic acid!).',
        ],
        answer: 'Empirical formula = CH₂O; Molecular formula = C₂H₄O₂.',
      },
      {
        problem: 'Heating 2.46 g of hydrated MgSO₄·xH₂O to constant mass yields 1.20 g of anhydrous MgSO₄. Calculate x. (Mg=24, S=32, O=16, H=1)',
        steps: [
          'Mass of H₂O lost = 2.46 − 1.20 = 1.26 g.',
          'Moles MgSO₄ = 1.20 ÷ 120 = 0.01 mol.',
          'Moles H₂O = 1.26 ÷ 18 = 0.07 mol.',
          'Ratio MgSO₄ : H₂O = 0.01 : 0.07 = 1 : 7 → x = 7.',
        ],
        answer: 'Formula = MgSO₄·7H₂O (x = 7, Epsom salt).',
      },
    ],
    keyPoints: [
      'Divide % by Ar → divide by smallest → multiply up if .5 (×2) or .33/.67 (×3).',
      'ALWAYS use Mr = 2 × Vapour Density!',
      'Molecular Formula = (Empirical Formula) × n.',
      'Check if % values don’t add to 100%—the missing remainder is usually Oxygen!',
      'White anhydrous CuSO₄ turns BLUE when water is added.',
    ],
    topicSummary:
      'Empirical formulas capture the simplest whole-number atomic ratio inside a compound, while molecular formulas (scaled using Mr = 2 × VD) expose the exact atoms in one molecule—extending cleanly to water-of-crystallization salt determinations.',
    practiceQuestions: [
      {question: 'Distinguish between empirical formula and molecular formula using glucose as an example.', answer: 'Empirical is the simplest ratio (CH₂O); molecular is the actual atom count in one molecule (C₆H₁₂O₆).'},
      {question: 'A hydrocarbon holds 85.7% C and 14.3% H with Mr = 56. Find its empirical and molecular formulas (C=12, H=1).', answer: 'C = 85.7÷12 = 7.14; H = 14.3÷1 = 14.3 → ratio 1:2 → EF = CH₂ (mass 14). n = 56÷14 = 4 → MF = C₄H₈.'},
      {question: 'A gas has vapour density 22. Calculate its relative molecular mass.', answer: 'Mr = 2 × VD = 2 × 22 = 44.'},
      {question: 'Find the empirical formula of an iron oxide containing 70% Fe and 30% O (Fe=56, O=16).', answer: 'Fe = 70÷56 = 1.25; O = 30÷16 = 1.875. Divide by 1.25 → 1 : 1.5. Multiply by 2 → Fe₂O₃!'},
      {question: 'Describe a simple chemical test confirming the presence of water vapour using anhydrous CuSO₄.', answer: 'Pass vapour onto white anhydrous copper(II) sulphate powder; it immediately turns bright blue as hydrated CuSO₄·5H₂O forms.'},
      {question: 'Heating 5.0 g of CuSO₄·xH₂O leaves 3.2 g anhydrous CuSO₄. Find x (Cu=64, S=32, O=16, H=1).', answer: 'Water lost = 1.8 g → n(H₂O)=1.8÷18=0.10 mol; n(CuSO₄)=3.2÷160=0.02 mol → ratio 0.10÷0.02 = 5 → CuSO₄·5H₂O.'},
    ],
  },
  {
    id: 'ss1-chemistry-t2-s3',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 14,
    title: 'Chemical Laws (Definite/Multiple Prop.)',
    summary:
      'Law of Conservation of Mass (Lavoisier), Law of Definite Proportions (Proust), Law of Multiple Proportions (Dalton), Law of Reciprocal Proportions, and Gay-Lussac’s Law of Combining Volumes.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Whether you scoop pure water from River Niger, melt ice in Canada, or burn hydrogen inside a Lagos lab, water ALWAYS weighs exactly 11.1% hydrogen and 88.9% oxygen! Four classic 18th- and 19th-century laws prove that nature combines elements with astonishing mathematical precision.',
    definitions: [
      {term: 'Law of Conservation of Mass', meaning: 'Matter can neither be created nor destroyed during an ordinary chemical reaction—total mass of reactants equals total mass of products.'},
      {term: 'Law of Definite (Constant) Proportions', meaning: 'All pure samples of the SAME chemical compound always contain the exact same elements combined in the same fixed proportion by mass (Proust).'},
      {term: 'Law of Multiple Proportions', meaning: 'If two elements A and B form more than one compound, the different masses of B uniting with a FIXED mass of A stand in a simple whole-number ratio (Dalton).'},
      {term: 'Law of Reciprocal Proportions', meaning: 'Masses of elements A and B combining separately with a fixed mass of element C are identical (or simple multiples) to the ratio in which A and B unite directly.'},
      {term: 'Gay-Lussac’s Law of Combining Volumes', meaning: 'At constant T and P, reacting gases and gaseous products combine in simple whole-number ratios by volume.'},
      {term: 'Avogadro’s Law', meaning: 'Equal volumes of ALL gases at identical temperature and pressure contain the EXACT same number of molecules.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Classic Worked Illustrations of Each Chemical Law',
        paragraphs: ['Spot which law a question tests from its clue words instantly:'],
        bullets: [
          'Conservation of Mass (Lavoisier): Burning wood in an OPEN tray loses ash mass because smoke/CO₂ escapes—burn inside a SEALED flask and mass before = mass after!',
          'Definite Proportions (Proust): Pure CuO prepared from CuCO₃, Cu(NO₃)₂, OR heating Cu in O₂ ALL hold ~80% Cu and 20% O.',
          'Multiple Proportions (Dalton): Carbon + Oxygen form CO (12 g C : 16 g O) AND CO₂ (12 g C : 32 g O) → ratio of oxygen masses = 16 : 32 = 1 : 2!',
          'Gay-Lussac (Gases): 2 vol H₂ + 1 vol O₂ → 2 vol steam (2 : 1 : 2 simple volume ratio!).',
        ],
      },
    ],
    typesList: [
      {name: 'Lavoisier (Mass)', description: 'Total mass stays strictly constant in closed reaction.', example: '10 g reactant mix → 10 g total products.'},
      {name: 'Proust (Definite)', description: 'ONE compound, multiple sources → SAME % ratio.', example: 'NaCl from ocean vs rock salt = 39.3% Na, 60.7% Cl.'},
      {name: 'Dalton (Multiple)', description: 'TWO elements → MULTIPLE compounds → simple ratio!', example: 'H₂O (1:8) vs H₂O₂ (1:16) → O ratio = 1 : 2.'},
      {name: 'Gay-Lussac (Volumes)', description: 'Gas volumes react in exact equation ratios.', example: 'N₂ (1 vol) + 3H₂ (3 vol) → 2NH₃ (2 vol).'},
    ],
    characteristics: [
      'Watch nuclear reactions: Conservation of Mass modifies slightly to Mass–Energy conservation (E = mc²) inside stars/reactors!',
      'Non-stoichiometric compounds (rare metal crystals with slight defects) show minor deviations from Proust’s law.',
      'Avogadro’s Law explains why 2 volumes H₂ + 1 volume O₂ make 2 volumes steam (NOT 3 volumes!).',
    ],
    advantages: [
      'Chemical laws let analysts verify pure sample identity and compute industrial gas reactor volumes accurately.',
    ],
    disadvantages: [
      'Failing to capture escaping gases in open flasks makes students mistakenly think mass vanished.',
    ],
    table: {
      title: 'Quick Identification Guide: The Five Chemical Laws',
      headers: ['Law Name', 'Scientist', 'Exam Clue in Question', 'Simple Example'],
      rows: [
        ['Conservation of Mass', 'Lavoisier', 'Closed flask mass before = after', 'AgNO₃ + NaCl in corked flask'],
        ['Definite Proportions', 'Proust', 'Same compound made 2–3 ways', 'CuO always ~80% Cu, 20% O'],
        ['Multiple Proportions', 'Dalton', '2 compounds of SAME 2 elements', 'CO (16g O) vs CO₂ (32g O) → 1:2'],
        ['Reciprocal Proportions', 'Richter', '3 elements: A+C, B+C, A+B', 'H₂O, CO₂, CH₄ mass links'],
        ['Combining Volumes', 'Gay-Lussac', 'Gases in cm³/dm³ at same T, P', '2H₂ + O₂ → 2H₂O (2:1:2)'],
      ],
    },
    diagram: {
      title: 'Law of Multiple Proportions: Copper Oxides (CuO vs Cu₂O)',
      ascii:
        '  Oxide 1 (CuO):   Fix 16 g O  -->  combines with 64 g Cu\n' +
        '  Oxide 2 (Cu₂O):  Fix 16 g O  -->  combines with 128 g Cu\n' +
        '  Ratio of Copper masses = 64 : 128 = 1 : 2 (Simple whole numbers ✓)',
      description: 'Fixing the mass of one element immediately exposes the simple integer ratio of the second element.',
    },
    workedExamples: [
      {
        problem: 'Two oxides of sulphur contain: Oxide A = 50% S, 50% O; Oxide B = 40% S, 60% O. Show cleanly that these figures obey the Law of Multiple Proportions.',
        steps: [
          'Fix mass of Sulphur = 1.0 g in BOTH oxides.',
          'Oxide A: 50 g S unites with 50 g O → 1.0 g S unites with 50÷50 = 1.0 g O.',
          'Oxide B: 40 g S unites with 60 g O → 1.0 g S unites with 60÷40 = 1.5 g O.',
          'Ratio of Oxygen masses = 1.0 : 1.5 = 2 : 3 (simple whole-number ratio! — SO₂ & SO₃).',
        ],
        answer: 'Oxygen ratio for fixed 1 g S is 2 : 3, obeying the Law of Multiple Proportions.',
      },
      {
        problem: '50 cm³ of CO reacts with 50 cm³ of O₂: 2CO(g) + O₂(g) → 2CO₂(g). Find the total volume of gases remaining after reaction at identical T and P.',
        steps: [
          'Equation volume ratio: 2 CO : 1 O₂ : 2 CO₂.',
          '50 cm³ CO uses only 25 cm³ O₂ and forms 50 cm³ CO₂.',
          'Excess unreacted O₂ left = 50 − 25 = 25 cm³.',
          'Total final gas volume = 50 cm³ CO₂ + 25 cm³ O₂ = 75 cm³.',
        ],
        answer: '50 cm³ CO₂ + 25 cm³ unreacted O₂ = 75 cm³ total gas.',
      },
    ],
    keyPoints: [
      'Lavoisier = mass conserved; Proust = 1 compound fixed ratio; Dalton = 2+ compounds simple ratio.',
      'To prove Multiple Proportions: ALWAYS fix mass of one element = 1 g first!',
      'Gay-Lussac applies strictly to GASES (ignore solid/liquid volumes!).',
      'Check remaining EXCESS gas when calculating final total gas volume!',
      'Avogadro’s Law connects equal gas volumes directly to equal molecule counts.',
    ],
    topicSummary:
      'Five timeless laws—Conservation of Mass, Definite, Multiple, and Reciprocal Proportions, plus Gay-Lussac’s Combining Volumes—prove that chemical reactions unite matter and gases in exact, repeatable whole-number ratios.',
    practiceQuestions: [
      {question: 'Why does a burning log seem to weigh LESS afterward, yet still obey the Law of Conservation of Mass?', answer: 'Because smoke, water vapour, and CO₂ escape invisibly into open air; adding the mass of oxygen consumed and all escaped gases equals the exact initial mass.'},
      {question: 'State the Law of Definite Proportions and name the scientist who discovered it.', answer: 'All pure samples of the same compound always hold identical elements in the same fixed proportion by mass (Joseph Proust).'},
      {question: 'Two nitrogen oxides contain 36.8% N (A) and 25.9% N (B). Show they illustrate Multiple Proportions.', answer: 'Fix 1 g N: A has 63.2÷36.8 = 1.72 g O; B has 74.1÷25.9 = 2.86 g O. Ratio 1.72:2.86 ≈ 3:5 (N₂O₃ & N₂O₅)!'},
      {question: '40 cm³ of H₂ explodes with 30 cm³ of O₂ at 120°C (steam is gas!). Find total volume remaining.', answer: '2H₂ + O₂ → 2H₂O: 40 cm³ H₂ uses 20 cm³ O₂ → makes 40 cm³ steam + 10 cm³ excess O₂ = 50 cm³ total.'},
      {question: 'State Avogadro’s Law.', answer: 'Equal volumes of all gases at the same temperature and pressure contain the exact same number of molecules.'},
      {question: 'Why do nuclear fission bombs slightly deviate from ordinary Conservation of Mass?', answer: 'A tiny fraction of mass converts directly into immense energy following Einstein’s E = mc².'},
    ],
  },
  {
    id: 'ss1-chemistry-t2-s4',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 15,
    title: 'Ionic, Covalent, Coordinate Bonding',
    summary:
      'Electron-dot Lewis diagrams, ionic lattice properties, single/double/triple covalent bonds, polar vs non-polar covalent bonds, electronegativity, and dative (coordinate) covalent bonding.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Why does table salt melt only above a blazing 801°C and conduct electricity in soup, while pure candle wax melts in warm sunshine and blocks electricity completely? The invisible way atoms trade or share electrons—ionic, covalent, or one-sided coordinate bonds—controls every property of matter you touch!',
    definitions: [
      {term: 'Ionic (Electrovalent) Bond', meaning: 'Strong electrostatic attraction between oppositely charged cations and anions formed by complete electron transfer (large electronegativity gap, metal + non-metal).'},
      {term: 'Covalent Bond', meaning: 'Bond created by mutual sharing of one or more pairs of electrons between non-metal atoms (single H–H, double O=O, triple N≡N).'},
      {term: 'Coordinate (Dative) Covalent Bond', meaning: 'A special covalent bond in which BOTH shared electrons come exclusively from ONLY ONE atom (donor with a lone pair → acceptor with empty orbital).'},
      {term: 'Lone Pair', meaning: 'A pair of outer valence electrons belonging to one atom that is NOT shared in a bond (e.g. 1 lone pair on NH₃, 2 on H₂O).'},
      {term: 'Electronegativity', meaning: 'The pulling strength of an atom toward a shared bonding electron pair (Fluorine = highest!).'},
      {term: 'Polar Covalent Bond', meaning: 'Unequal electron sharing between different non-metals creating partial charges δ⁺ and δ⁻ (e.g. Hδ⁺–Clδ⁻, Hδ⁺–Oδ⁻).'},
      {term: 'Non-Polar Covalent Bond', meaning: 'Equal electron sharing between identical atoms (Cl–Cl) or symmetric molecules where dipoles cancel (CO₂, CH₄).'},
      {term: 'Crystal Lattice', meaning: 'Giant repeating 3D alternating checkerboard of positive and negative ions held tightly in all directions (e.g. NaCl cubic lattice).'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Dative (Coordinate) Covalent Bonding Examples (WAEC Favourites!)',
        paragraphs: ['Always look for a lone-pair donor meeting an electron-deficient acceptor—drawn with an arrow (→):'],
        bullets: [
          'Ammonium ion (NH₄⁺): Nitrogen’s lone pair on NH₃ donates BOTH electrons to an empty H⁺ ion: H₃N: → H⁺!',
          'Hydroxonium ion (H₃O⁺): Oxygen’s lone pair on H₂O donates to H⁺: H₂O: → H⁺.',
          'Ammonia-boron trifluoride adduct: H₃N: → BF₃ (B has only 6 outer electrons).',
          'Carbon monoxide (CO): Contains two ordinary covalent bonds + ONE coordinate bond from oxygen to carbon!',
        ],
      },
      {
        heading: 'Why Ionic Solids Conduct When Molten/Aqueous — NOT Solid!',
        paragraphs: ['Electric current needs FREE moving charge carriers:'],
        bullets: [
          'Solid NaCl: Ions sit LOCKED rigidly inside the crystal lattice → CANNOT move → insulator!',
          'Molten or Dissolved NaCl(aq): Lattice breaks apart releasing FREE moving Na⁺ and Cl⁻ ions → conducts strongly!',
          'Simple covalent molecules (sugar, oil, ethanol): Neutral uncharged molecules → NEVER conduct electricity!',
        ],
      },
    ],
    typesList: [
      {name: 'Ionic Bond', description: 'Electron transfer; giant crystalline lattice; high m.p./b.p.', example: 'NaCl, MgO, CaCl₂, KBr.'},
      {name: 'Non-Polar Covalent', description: 'Equal sharing; insoluble in water; volatile.', example: 'H₂, O₂, N₂, CH₄, CO₂ (linear cancels!).'},
      {name: 'Polar Covalent', description: 'Unequal sharing → δ⁺/δ⁻ dipoles; often water-soluble.', example: 'HCl, H₂O, NH₃.'},
      {name: 'Coordinate (Dative)', description: 'Both shared e⁻ donated by ONE atom (shown as arrow →).', example: 'NH₄⁺, H₃O⁺, CO, Al₂Cl₆.'},
    ],
    characteristics: [
      'Bond strength order (same atom pair): Triple (N≡N) > Double (O=O) > Single (H–H).',
      'Ionic solids dissolve mostly in polar water ("like dissolves like"); covalent oils dissolve in organic petrol/benzene.',
      'Once formed, a coordinate covalent bond behaves identically to an ordinary covalent bond.',
    ],
    advantages: [
      'Predicting bond type instantly predicts melting point, solubility, hardness, and electrical conductivity.',
    ],
    disadvantages: [
      'Ionic crystals are brittle—shifting one layer lines (+) right next to (+) so repulsion shatters the salt!',
    ],
    table: {
      title: 'Comprehensive Property Comparison: Ionic vs Covalent Compounds',
      headers: ['Property', 'Ionic Compounds (e.g. NaCl)', 'Simple Covalent (e.g. CO₂, Wax)'],
      rows: [
        ['How Formed', 'Transfer of electrons (metal + non-metal)', 'Sharing of electrons (non-metals)'],
        ['State at Room Temp.', 'Hard brittle crystalline solids', 'Gases, liquids, or soft low-m.p. solids'],
        ['Melting / Boiling Pt.', 'Very high (strong lattice forces)', 'Low (weak intermolecular forces)'],
        ['Solubility in Water', 'Mostly soluble in polar water', 'Usually insoluble (soluble in petrol/ether)'],
        ['Electrical Conductivity', 'Conducts molten & aqueous (NOT solid!)', 'Non-conductor (except HCl/NH₃ ionizing)'],
      ],
    },
    diagram: {
      title: 'Coordinate (Dative) Bond Formation in Ammonium Ion (NH₄⁺)',
      ascii:
        '       H                    H   +\n' +
        '       |                    |\n' +
        '  H — N:  +   H⁺   --->  [ H — N -> H ]   (3 normal covalent +\n' +
        '       |                    |              1 dative arrow bond!)\n' +
        '       H                    H',
      description: 'Ammonia’s lone pair supplies both electrons needed to bind the empty hydrogen ion (H⁺) into NH₄⁺.',
    },
    workedExamples: [
      {
        problem: 'Explain why solid sodium chloride does not conduct electricity, whereas molten sodium chloride and aqueous salt water light up a bulb brightly.',
        steps: [
          'Electrical conduction requires mobile charged particles.',
          'In solid NaCl, Na⁺ and Cl⁻ ions are held tightly immobile inside a rigid 3D lattice.',
          'Melting or dissolving in water destroys the lattice, freeing Na⁺ and Cl⁻ to migrate toward opposite electrodes.',
        ],
        answer: 'Solid NaCl ions are fixed; melting or dissolving releases free mobile ions to carry current.',
      },
    ],
    keyPoints: [
      'Ionic = transfer (metal+non-metal, high m.p., conducts liquid/aq); Covalent = share (low m.p.).',
      'Coordinate/dative = BOTH shared electrons come from ONE atom (NH₄⁺, H₃O⁺, CO).',
      'NH₄Cl contains ALL three bond types: ionic (NH₄⁺ & Cl⁻), covalent, AND coordinate!',
      'Triple N≡N is super strong — explaining why nitrogen gas (N₂) is so inert!',
      '"Like dissolves like": polar dissolves ionic/polar; non-polar dissolves non-polar.',
    ],
    topicSummary:
      'Electron transfer builds brittle high-melting ionic lattices that conduct when molten or dissolved, while equal, polar, or one-sided coordinate electron sharing constructs molecules ranging from inert N₂ gas to life-giving polar water.',
    practiceQuestions: [
      {question: 'Name the three distinct types of chemical bonds present inside one single crystal of ammonium chloride (NH₄Cl).', answer: 'Ionic (between NH₄⁺ & Cl⁻), ordinary covalent (3 N–H bonds), and coordinate/dative covalent (4th N→H bond).'},
      {question: 'State four major property differences between ionic NaCl and covalent methane (CH₄).', answer: 'State (hard solid vs gas), m.p./b.p. (very high vs very low), water solubility (soluble vs insoluble), conductivity (conducts molten/aq vs non-conductor).'},
      {question: 'Why is CO₂ a non-polar molecule even though each C=O bond itself is strongly polar?', answer: 'Because CO₂ is perfectly linear (O=C=O): the two equal opposite bond dipoles pull equally and cancel out to zero!'},
      {question: 'Explain why ionic crystals shatter easily when hammered sharply.', answer: 'A hammer blow shifts one ion layer sideways, aligning like charges (+ next to +, − next to −); strong electrostatic repulsion splits the crystal apart.'},
      {question: 'Define a coordinate covalent bond and give two classic examples.', answer: 'A shared pair where both electrons come from just one donor atom—e.g. NH₄⁺ (H₃N→H⁺) and H₃O⁺ (H₂O→H⁺).'},
      {question: 'Why is nitrogen gas (N₂) chemically unreactive at room temperature?', answer: 'Its two atoms share a triple covalent bond (N≡N) holding enormous bond energy that requires lightning or high temperature/catalyst to break.'},
    ],
  },
  {
    id: 'ss1-chemistry-t2-s5',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 16,
    title: 'Metallic Bonding & Intermolecular Forces',
    summary:
      'Sea-of-electrons metallic bond model, malleability/ductility/conductivity, van der Waals (dispersion & dipole-dipole) forces, and hydrogen bonding anomalies in water, HF, and NH₃.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Why does ice float safely on top of frozen rivers instead of sinking and killing every fish below—and why can copper be hammered thin as foil and stretched into wires carrying Lagos’s electricity? Weak intermolecular attractions (especially hydrogen bonds!) and the roving sea of electrons inside metals hold the exact secrets.',
    definitions: [
      {term: 'Metallic Bond', meaning: 'Electrostatic attraction between a lattice of positive metal cations and a freely roving "sea" of delocalized outer valence electrons.'},
      {term: 'Malleable & Ductile', meaning: 'Malleable = can be hammered into thin sheets; Ductile = can be drawn out into long thin wires without snapping.'},
      {term: 'Intermolecular Force', meaning: 'Weak attractive forces acting BETWEEN separate neighbouring covalent molecules (NOT the strong bond inside a molecule!).'},
      {term: 'Van der Waals Forces', meaning: 'Weak temporary dipole attractions (London dispersion forces) rising steadily with molecular size/electron count—explaining Cl₂ gas, Br₂ liquid, I₂ solid!'},
      {term: 'Dipole–Dipole Attraction', meaning: 'Electrostatic pull between the δ⁺ end of one polar molecule and the δ⁻ end of its neighbour (e.g. HCl molecules).'},
      {term: 'Hydrogen Bond', meaning: 'An extra-strong special intermolecular dipole bond occurring strictly when H is covalently bonded directly to tiny electronegative N, O, or F!'},
      {term: 'Alloy', meaning: 'A physical solid mixture of a metal with other metals/carbon strengthening hardness and corrosion resistance (e.g. steel = Fe + C; brass = Cu + Zn).'},
      {term: 'Allotropy / Giant Covalent', meaning: 'Giant 3D covalent networks (diamond, graphite, SiO₂) held throughout by strong covalent bonds—super-high melting points!'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'How the "Sea of Electrons" Explains Every Metal Property',
        paragraphs: ['Delocalized electrons act like mobile slippery glue:'],
        bullets: [
          'Electrical & thermal conductivity: Mobile delocalized electrons carry electric current and heat energy swiftly from end to end.',
          'Malleability & ductility: Hammering slides positive cation layers smoothly across the electron sea WITHOUT ever breaking the metallic bond!',
          'High melting point & hardness: Stronger with higher ion charge & smaller radius (Al³⁺ > Mg²⁺ > Na⁺!).',
          'Why alloys are harder than pure metals: Different-sized foreign atoms distort neat layers, stopping layers from slipping easily!',
        ],
      },
      {
        heading: 'Hydrogen Bonding: Why Water Is Earth’s Miracle Liquid',
        paragraphs: ['Hydrogen bonding ONLY forms with N, O, or F ("FON" rule!):'],
        bullets: [
          'Abnormally HIGH boiling point: H₂O boils at 100°C whereas heavier H₂S boils at −60°C!',
          'Ice FLOATS on liquid water: At 0°C, rigid hexagonal H-bonds leave hollow open spaces, making ice LESS dense than liquid water!',
          'Holds DNA double helix strands together AND gives silk/wool/proteins their 3D folded shapes!',
          'Explains why ethanol (C₂H₅OH) dissolves effortlessly in water and boils higher than non-H-bonded dimethyl ether.',
        ],
      },
    ],
    typesList: [
      {name: 'Metallic Bond', description: 'Positive cations + delocalized electron sea.', example: 'Cu, Fe, Al, Na, Mg.'},
      {name: 'Van der Waals (Dispersion)', description: 'Weakest force; grows stronger with molar mass.', example: 'F₂/Cl₂ (gas) → Br₂ (liquid) → I₂ (solid!).'},
      {name: 'Dipole–Dipole', description: 'Permanent partial charge pull between polar molecules.', example: 'HCl, SO₂, CHCl₃.'},
      {name: 'Hydrogen Bond', description: 'Strongest intermolecular force: H bonded to F, O, or N!', example: 'H₂O, HF, NH₃, ethanol, DNA.'},
    ],
    characteristics: [
      'Strength hierarchy: Ionic / Covalent / Metallic >> Hydrogen bond >> Dipole-dipole >> Van der Waals.',
      'Boiling simple molecular substances breaks ONLY weak intermolecular forces—NEVER strong covalent bonds inside!',
      'Halogen states down Group 17 prove van der Waals growth: bigger molecule = more electrons = stronger attraction = higher boiling point!',
    ],
    advantages: [
      'Metals conduct power cleanly across Nigeria; alloys make stainless steel cutlery, aircraft frames, and reinforced bridges.',
      'Floating ice insulates aquatic lakes beneath frozen crusts, preserving fish life during winters.',
    ],
    disadvantages: [
      'Pure soft metals (like pure iron or gold) bend/scratch easily unless strengthened into alloys.',
    ],
    table: {
      title: 'Intermolecular Forces Comparison & Boiling Point Effects',
      headers: ['Force Type', 'Where Found', 'Relative Strength', 'Classic Evidence'],
      rows: [
        ['Van der Waals', 'ALL molecules (sole force in non-polar)', 'Weakest', 'Cl₂ gas < Br₂ liquid < I₂ solid'],
        ['Dipole–Dipole', 'Polar molecules (no H–F/O/N)', 'Moderate', 'HCl b.p. > non-polar Ar'],
        ['Hydrogen Bond', 'H attached directly to F, O, or N', 'Strongest IMF', 'H₂O (100°C) >> H₂S (−60°C)!'],
        ['Metallic Bond', 'Solid/molten metals & alloys', 'Very strong', 'Cu m.p. 1,085°C; conducts solidly'],
      ],
    },
    diagram: {
      title: 'Metallic "Sea of Electrons" Lattice Model',
      ascii:
        '   (+)  e-   (+)  e-   (+)  e-\n' +
        '    e-  (+)   e-  (+)   e-  (+)\n' +
        '   (+)  e-   (+)  e-   (+)  e-\n' +
        '   [Delocalized free electrons glide everywhere holding (+) ions together!]',
      description: 'Mobile valence electrons conduct electricity and let metal layers slide without shattering when hammered.',
    },
    workedExamples: [
      {
        problem: 'Arrange these Group 16 hydrides from LOWEST to HIGHEST boiling point and explain the dramatic anomaly: H₂S, H₂Se, H₂O.',
        steps: [
          'Without H-bonding, boiling point rises with molar mass → H₂S (−60°C) < H₂Se (−41°C).',
          'Although H₂O has the SMALLEST mass (18 g/mol), oxygen’s extreme electronegativity creates strong HYDROGEN BONDS between water molecules, catapulting b.p. to +100°C!',
        ],
        answer: 'Order (lowest → highest): H₂S < H₂Se < H₂O (H₂O anomaly due to strong hydrogen bonding).',
      },
    ],
    keyPoints: [
      'Metallic bond = (+) cations locked in a roving sea of delocalized electrons.',
      'Alloys are harder because foreign atoms jam metal layers from slipping.',
      'Hydrogen bonds require H bonded directly to F, O, or N ("FON"!).',
      'Halogens shift Gas (F₂, Cl₂) → Liquid (Br₂) → Solid (I₂) as van der Waals forces grow.',
      'Floating ice protects underwater life because H-bonds expand ice crystal spacing.',
    ],
    topicSummary:
      'Delocalized metallic electron seas explain conductivity, lustre, and malleability across pure metals and tougher alloys. Weak intermolecular attractions—van der Waals, dipole-dipole, and especially hydrogen bonds in H₂O, NH₃, and HF—govern boiling points, physical states, solubility, and life on Earth.',
    practiceQuestions: [
      {question: 'Use the sea-of-electrons model to explain why copper is: (a) an excellent electrical conductor, and (b) malleable.', answer: '(a) Delocalized outer electrons move freely carrying electric charge. (b) Hammered positive ion layers glide smoothly over the mobile electron sea without breaking bonding.'},
      {question: 'Why is steel (iron + carbon alloy) significantly harder than pure iron?', answer: 'Different-sized carbon atoms distort neat iron rows, preventing layers from sliding easily past each other under stress.'},
      {question: 'Why is iodine (I₂) a solid at room temperature whereas fluorine (F₂) and chlorine (Cl₂) are gases?', answer: 'Iodine molecules are much larger with far more electrons, creating much stronger van der Waals dispersion forces requiring higher heat to separate.'},
      {question: 'Name the three electronegative elements capable of forming hydrogen bonds with hydrogen.', answer: 'Fluorine (F), Oxygen (O), and Nitrogen (N).'},
      {question: 'Explain why solid ice floats on liquid water despite most solids sinking in their own liquids.', answer: 'Below 4°C, rigid open hexagonal hydrogen bonds push H₂O molecules slightly farther apart, lowering ice density below liquid water.'},
      {question: 'Arrange in order of increasing melting point: Na, Mg, Al (all Period 3 metals) and explain why.', answer: 'Na < Mg < Al. Moving across, charge rises (+1 → +2 → +3) and more delocalized electrons (1 → 2 → 3) strengthen metallic bonding.'},
    ],
  },
];
