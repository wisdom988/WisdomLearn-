import type {LessonTopic} from '../../types';

export const CHEM_SS2_T1B_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-chemistry-t1-s2',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'chemistry',
    order: 5,
    title: 'Volumetric Analysis (Acid-Base Titration)',
    summary:
      'Titration glassware (pipette, burette, conical flask), concordant titres, exact CₐVₐ / CᵦVᵦ = nₐ / nᵦ equation, choosing indicators, and double-titration/percentage-purity calculations.',
    readMinutes: 18,
    notes: [],
    introduction:
      'How do quality-control chemists confirm a bottle of hospital saline or vinegar holds the EXACT strength printed on its label? By pouring measured drops from a tall graduated burette into a swirling conical flask until a single drop snaps the indicator colour—acid-base TITRATION, the crown jewel of WAEC Chemistry Practical Paper 3!',
    definitions: [
      {term: 'Volumetric Analysis (Titration)', meaning: 'Quantitative lab method determining an unknown solution’s exact concentration by reacting a measured volume against a standard solution.'},
      {term: 'Standard Solution', meaning: 'A solution of precisely known molar concentration (e.g. 0.100 mol/dm³ Na₂CO₃).'},
      {term: 'End Point', meaning: 'The exact moment the chemical indicator snaps sharply in colour, signalling neutralization is complete.'},
      {term: 'Concordant Titres', meaning: 'Two or more burette readings agreeing within ±0.10 or ±0.20 cm³—averaged together (excluding rough trial!).'},
      {term: 'Aliquot', meaning: 'The exact fixed volume (usually 20.0 or 25.0 cm³) transferred accurately by pipette into the conical flask.'},
      {term: 'Back Titration / % Purity', meaning: 'Calculating pure reactive compound mass ÷ total impure sample mass × 100%.'},
    ],
    formulas: [
      {label: 'Master Titration Equation', expression: '(Cₐ × Vₐ) ÷ (Cᵦ × Vᵦ) = nₐ ÷ nᵦ'},
      {label: 'Percentage Purity', expression: '% Purity = (Conc. of pure substance ÷ Conc. of impure sample) × 100%'},
    ],
    sections: [
      {
        heading: 'Glassware Rinsing Rules (WAEC Examiner Favourite!)',
        paragraphs: ['Rinsing a flask with the wrong liquid ruins concentration and costs marks instantly:'],
        bullets: [
          'Burette: Rinse with distilled water, THEN final rinse with the ACID solution going inside it!',
          'Pipette: Rinse with distilled water, THEN final rinse with the ALKALI/BASE solution going inside it!',
          'Conical flask: Rinse with DISTILLED WATER ONLY — NEVER rinse with alkali (would add extra unknown moles!).',
          'Always remove the plastic funnel from the burette top BEFORE taking readings (prevents drips altering Vₐ!).',
        ],
      },
      {
        heading: 'Choosing the Exact Right Indicator',
        paragraphs: ['Match indicator pH jump cleanly to the acid/base pair:'],
        bullets: [
          'Strong Acid + Strong Base (HCl + NaOH): Either Methyl Orange OR Phenolphthalein works cleanly!',
          'Strong Acid + Weak Base (HCl + Na₂CO₃ / NH₃): Use METHYL ORANGE (orange→red/pink endpoint ~pH 4)!',
          'Weak Acid + Strong Base (CH₃COOH + NaOH): Use PHENOLPHTHALEIN (pink→colourless endpoint ~pH 9)!',
        ],
      },
    ],
    typesList: [
      {name: 'Burette (±0.05 cm³)', description: 'Measures variable acid volume (always record to 2 decimal places like 24.50 cm³!).', example: 'Never stop reading at 24.5 — write 24.50!'},
      {name: 'Pipette (25.0 cm³)', description: 'Delivers exact fixed aliquot volume cleanly.', example: 'Touch tip gently to flask wall (don’t blow out!).'},
      {name: 'Volumetric Flask (250/1000 cm³)', description: 'Makes accurate standard solution to etched ring.', example: 'Eye level bottom meniscus!'},
      {name: 'Conical Flask', description: 'Sloped walls prevent splashing during swirling.', example: 'Place over white tile to spot colour change sharply.'},
    ],
    characteristics: [
      'Always tabulate burette readings cleanly: Initial, Final, Titre (cm³) — to 2 decimal places!',
      'EXCLUDE the Rough titre when computing average Vₐ — average only concordant readings!',
      'Keep final calculated molarity to 3 significant figures (e.g. 0.125 mol/dm³).',
    ],
    advantages: [
      'Fast, inexpensive, and remarkably accurate (±0.5% precision) for food, pharmacy, and water-quality testing.',
    ],
    disadvantages: [
      'Subjective colour judgment, parallax errors, or air bubbles inside the burette nozzle skew results.',
    ],
    table: {
      title: 'Best Indicator Selection for Acid–Base Titrations',
      headers: ['Acid Strength', 'Base Strength', 'Example Pair', 'Best Indicator'],
      rows: [
        ['Strong', 'Strong', 'HCl + NaOH', 'Methyl Orange OR Phenolphthalein'],
        ['Strong', 'Weak', 'HCl + Na₂CO₃ or NH₃', 'Methyl Orange (Yellow → Pink/Red)'],
        ['Weak', 'Strong', 'CH₃COOH + NaOH', 'Phenolphthalein (Pink → Colourless)'],
        ['Weak', 'Weak', 'CH₃COOH + NH₃', 'No sharp indicator (use pH meter!)'],
      ],
    },
    diagram: {
      title: 'Proper Acid–Base Titration Setup',
      ascii:
        '      [ Burette: Acid (Cₐ, Vₐ) ] <-- Read bottom meniscus at eye level!\n' +
        '                 |  (remove funnel!)\n' +
        '                 v  (drops)\n' +
        '       / Conical Flask \\\n' +
        '      / Base (Cᵦ, Vᵦ) + \\\n' +
        '     /____Indicator______\\   <-- Swirl continuously over WHITE TILE!',
      description: 'Acid drops steadily from the burette into the pipetted base aliquot swirled over a crisp white tile until permanent colour snap.',
    },
    workedExamples: [
      {
        problem: '25.0 cm³ of 0.100 M Na₂CO₃ requires an average titre of 20.00 cm³ of dilute HCl for complete neutralization. Find: (a) molarity of HCl, and (b) mass concentration (g/dm³). (H=1, Cl=35.5)',
        steps: [
          'Equation: Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂ → nₐ = 2, nᵦ = 1.',
          '(Cₐ × Vₐ) ÷ (Cᵦ × Vᵦ) = nₐ ÷ nᵦ → (Cₐ × 20.0) ÷ (0.100 × 25.0) = 2 ÷ 1.',
          '20 Cₐ = 2 × 2.5 = 5.0 → Cₐ = 5.0 ÷ 20 = 0.250 mol/dm³.',
          'Mass conc = Molarity × Mr(HCl) = 0.250 × 36.5 = 9.13 g/dm³.',
        ],
        answer: '(a) Cₐ = 0.250 mol/dm³; (b) Mass conc = 9.13 g/dm³.',
      },
    ],
    keyPoints: [
      'Always use (CₐVₐ)/(CᵦVᵦ) = nₐ/nᵦ — double-check nₐ and nᵦ from the BALANCED equation!',
      'Conical flask = rinse with DISTILLED WATER only!',
      'Record burette readings to 2 decimal places (e.g. 22.40 cm³).',
      'Exclude rough titre; average concordant values within ±0.20 cm³.',
      'Strong+Weak = Methyl orange; Weak+Strong = Phenolphthalein.',
    ],
    topicSummary:
      'Volumetric analysis combines exact pipetting, burette delivery, proper rinsing, smart indicator choice, and stoichiometric mole ratios (CₐVₐ/CᵦVᵦ = nₐ/nᵦ) to quantify unknown concentrations, molar masses, and percentage purity precisely.',
    practiceQuestions: [
      {question: 'Why must a conical flask be rinsed with distilled water ONLY (never with the alkali)?', answer: 'Droplets of alkali clinging to the wall would add unmeasured extra moles beyond the pipetted 25.0 cm³, ruining the titre reading.'},
      {question: 'Why is phenolphthalein unsuitable for titrating dilute HCl against aqueous NH₃?', answer: 'Equivalence pH sits acidic (~5.2), whereas phenolphthalein changes colour alkaline (~8.2–10); methyl orange matches the acidic equivalence jump accurately.'},
      {question: 'If 25.0 cm³ of 0.20 M NaOH neutralizes 20.00 cm³ of H₂SO₄, calculate the molarity of H₂SO₄.', answer: 'H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O (nₐ=1, nᵦ=2). (Cₐ×20)/(0.20×25) = 1/2 → 20 Cₐ = 2.5 → Cₐ = 0.125 mol/dm³.'},
      {question: 'State two essential checks before starting the first burette titration.', answer: 'Expel any air bubble trapped in the nozzle tip, and remove the pouring funnel from the top of the burette.'},
      {question: 'A student records titres: Rough 23.80, 1st 22.40, 2nd 22.50, 3rd 22.40 cm³. Find the correct average titre.', answer: 'Exclude rough; average concordant (22.40 + 22.50 + 22.40) ÷ 3 = 22.43 cm³.'},
      {question: 'A 5.0 g/dm³ impure NaOH sample has pure molarity 0.100 mol/dm³ (Mr=40). Calculate % purity.', answer: 'Pure conc = 0.100 × 40 = 4.0 g/dm³ → % Purity = (4.0 ÷ 5.0) × 100% = 80.0%.'},
    ],
  },
  {
    id: 'ss2-chemistry-t1-s3',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'chemistry',
    order: 6,
    title: 'Redox Reactions & Oxidation Numbers',
    summary:
      'Complete IUPAC oxidation-number assignment rules, tricky peroxide/hydride exceptions, combining two half-equations cleanly, and redox titrations (Fe²⁺ vs KMnO₄).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Potassium permanganate (KMnO₄) acts as its OWN vivid built-in indicator—turning colourless instantly while oxidizing iron(II) sulphate until a single extra drop tints the flask permanent pale pink! Combining exact oxidation-number rules with half-equations unlocks every advanced redox titration and industrial oxidation equation.',
    definitions: [
      {term: 'Oxidation Number (O.N.)', meaning: 'Theoretical charge assigned to an atom inside a compound or ion assuming shared electrons belong fully to the more electronegative partner.'},
      {term: 'Peroxide Exception', meaning: 'In peroxides (H₂O₂, Na₂O₂, BaO₂), Oxygen carries oxidation number −1 instead of the usual −2!'},
      {term: 'Metal Hydride Exception', meaning: 'When Hydrogen bonds directly to reactive metals (NaH, CaH₂), Hydrogen carries oxidation number −1 instead of +1!'},
      {term: 'Self-Indicating Titration', meaning: 'Redox titration using intensely purple KMnO₄, which needs NO external indicator (endpoint = first faint permanent pink!).'},
      {term: 'Electron Balance', meaning: 'Mandatory condition in every full redox equation: total electrons lost in oxidation MUST equal total electrons gained in reduction.'},
    ],
    formulas: [
      {label: 'Standard MnO₄⁻ / Fe²⁺ Ionic Equation', expression: 'MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O'},
    ],
    sections: [
      {
        heading: 'Priority Hierarchy for Assigning Oxidation Numbers',
        paragraphs: ['Always apply higher rules before lower ones:'],
        bullets: [
          'Free uncombined elements (Na, O₂, S₈, Fe) = 0.',
          'Monatomic ions (Cl⁻ = −1, Al³⁺ = +3) = exact ionic charge.',
          'Group 1 metals (Na, K, Li) = ALWAYS +1; Group 2 (Mg, Ca) = ALWAYS +2; Fluorine (F) = ALWAYS −1!',
          'Hydrogen = +1 normally (−1 in metal hydrides like NaH!).',
          'Oxygen = −2 normally (−1 in peroxides like H₂O₂; +2 in OF₂!).',
          'Sum = 0 for neutral molecules; Sum = ion charge for polyatomic ions (e.g. SO₄²⁻ sums to −2).',
        ],
      },
      {
        heading: 'Combining Two Half-Equations Cleanly',
        paragraphs: ['Example: Acidified KMnO₄ oxidizing Fe²⁺ to Fe³⁺:'],
        bullets: [
          'Reduction: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O',
          'Oxidation: (Fe²⁺ → Fe³⁺ + e⁻) × 5  →  5Fe²⁺ → 5Fe³⁺ + 5e⁻',
          'Add & cancel 5e⁻: MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O (ratio = 1 : 5!).',
        ],
      },
    ],
    typesList: [
      {name: 'Standard Oxygen (−2)', description: 'Almost every oxide/acid/salt.', example: 'H₂O, CO₂, H₂SO₄.'},
      {name: 'Peroxide Oxygen (−1)', description: 'Contains O–O single bond.', example: 'H₂O₂, Na₂O₂.'},
      {name: 'Metal Hydride (−1)', description: 'H attached to electropositive metal.', example: 'NaH, LiH, CaH₂.'},
      {name: 'Redox Titration', description: 'MnO₄⁻ : Fe²⁺ = 1 : 5 mole ratio!', example: 'Self-indicating faint pink endpoint.'},
    ],
    characteristics: [
      'Why acidify KMnO₄ with dilute H₂SO₄ ONLY (NOT HCl or HNO₃)? HCl gets oxidized to Cl₂ gas, and HNO₃ is itself an oxidizing agent interfering with results!',
      'Notice the MnO₄⁻ : Fe²⁺ stoichiometry is 1 : 5 (NOT 1 : 1!) — huge WAEC exam trap!',
    ],
    advantages: [
      'Redox titrations measure exact iron tablet content, vitamin C strength, and bleach strength swiftly.',
    ],
    disadvantages: [
      'Using HCl to acidify KMnO₄ ruins the titre by generating poisonous Cl₂ gas!',
    ],
    table: {
      title: 'Common Oxidation Number Exceptions to Memorize',
      headers: ['Element', 'Normal O.N.', 'Exception Compound', 'Exceptional O.N.'],
      rows: [
        ['Oxygen (O)', '−2', 'H₂O₂ / Na₂O₂ (peroxide)', '−1'],
        ['Oxygen (O)', '−2', 'OF₂ (bonded to F!)', '+2'],
        ['Hydrogen (H)', '+1', 'NaH / CaH₂ (hydride)', '−1'],
        ['Chlorine (Cl)', '−1', 'HClO₃ / KClO₃', '+5'],
      ],
    },
    diagram: {
      title: 'Electron Flow in MnO₄⁻ vs Fe²⁺ Redox Titration',
      ascii:
        '  5 Fe²⁺  ---(loses 5 electrons!)--->  5 Fe³⁺   (Oxidized / Reductant)\n' +
        '                  |\n' +
        '                  v  (5 e- accepted!)\n' +
        '  1 MnO₄⁻ + 8H⁺  -->  1 Mn²⁺ + 4H₂O  (Reduced / Oxidant: purple→clear!)',
      description: 'Five iron(II) ions must donate one electron each to reduce one single purple permanganate ion into colourless Mn²⁺.',
    },
    workedExamples: [
      {
        problem: '25.0 cm³ of Fe²⁺ solution required 20.0 cm³ of 0.020 M acidified KMnO₄ to reach faint permanent pink. Calculate the molarity of Fe²⁺.',
        steps: [
          'Balanced ratio: 1 MnO₄⁻ : 5 Fe²⁺ (n_ox = 1, n_red = 5).',
          'Moles MnO₄⁻ = 0.020 × (20.0 ÷ 1000) = 0.00040 mol.',
          'Moles Fe²⁺ = 5 × 0.00040 = 0.0020 mol.',
          'Molarity Fe²⁺ = 0.0020 ÷ 0.025 = 0.080 mol/dm³.',
        ],
        answer: 'Molarity of Fe²⁺ = 0.080 mol/dm³.',
      },
    ],
    keyPoints: [
      'Oxygen = −1 in peroxides (H₂O₂); Hydrogen = −1 in metal hydrides (NaH).',
      'Always acidify KMnO₄ with dilute H₂SO₄ — NEVER HCl or HNO₃!',
      'KMnO₄ needs NO external indicator (first faint permanent pink endpoint).',
      'Mole ratio MnO₄⁻ : Fe²⁺ = 1 : 5!',
      'Electrons lost MUST always cancel electrons gained.',
    ],
    topicSummary:
      'Priority oxidation-number rules cleanly handle peroxide and hydride exceptions, while electron-balanced half-equations power industrial and self-indicating KMnO₄ redox titrations.',
    practiceQuestions: [
      {question: 'Find the oxidation number of: (a) O in H₂O₂, (b) H in CaH₂, (c) S in S₂O₃²⁻, (d) N in NO₃⁻.', answer: '(a) −1, (b) −1, (c) +2, (d) +5.'},
      {question: 'Why must dilute H₂SO₄—not HCl or HNO₃—be used to acidify KMnO₄ during iron titration?', answer: 'HCl reduces KMnO₄ producing Cl₂ gas; HNO₃ is itself an oxidizing agent that reacts with Fe²⁺—both ruin titration accuracy.'},
      {question: 'Why is NO separate indicator needed when titrating KMnO₄ into FeSO₄?', answer: 'Intense purple KMnO₄ is self-indicating: it turns colourless while reacting, so the very first excess drop paints a permanent pale pink endpoint.'},
      {question: 'Find the oxidation state of Nitrogen in: N₂, NH₃, N₂O, NO, NO₂, and HNO₃.', answer: '0, −3, +1, +2, +4, and +5 respectively.'},
      {question: 'How many moles of Fe²⁺ react completely with 0.04 mol of acidified MnO₄⁻?', answer: 'Ratio 1:5 → 5 × 0.04 = 0.20 mol Fe²⁺.'},
      {question: 'Write the balanced redox equation adding Zn → Zn²⁺ + 2e⁻ and Ag⁺ + e⁻ → Ag.', answer: 'Zn(s) + 2Ag⁺(aq) → Zn²⁺(aq) + 2Ag(s).'},
    ],
  },
  {
    id: 'ss2-chemistry-t1-s4',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'chemistry',
    order: 7,
    title: 'Electrolysis & Faraday’s 1st/2nd Laws',
    summary:
      'Deep quantitative mastery of Faraday’s 1st & 2nd Laws, electrochemical equivalents, gas volumes liberated at STP during electrolysis, and industrial Hall-Héroult aluminium extraction.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every kilowatt-hour of electricity running inside an aluminium smelter obeys exact stoichiometry: knowing current (I), duration (t), and ion charge immediately predicts both the exact kilograms of solid metal AND litres of O₂/H₂/Cl₂ gas generated at STP!',
    definitions: [
      {term: 'Electrochemical Equivalent (Z)', meaning: 'Mass (in grams) of a substance liberated by exactly ONE Coulomb (1 C) of electricity: Z = M ÷ (n × 96,500).'},
      {term: 'Chemical Equivalent', meaning: 'Molar mass divided by ion valency (M ÷ n) — equal to mass liberated by exactly ONE Faraday (96,500 C).'},
      {term: 'Hall–Héroult Process', meaning: 'Industrial electrolytic extraction of Aluminium from purified alumina (Al₂O₃) dissolved in molten cryolite (Na₃AlF₆) at ~950°C.'},
      {term: 'Cryolite (Na₃AlF₆)', meaning: 'Solvent mixed with bauxite alumina lowering its melting point drastically from >2,000°C down to ~950°C, saving immense electricity.'},
      {term: 'Anode Sludge', meaning: 'Valuable insoluble impurities (gold, silver, platinum) falling untouched to the tank bottom during copper electrorefining.'},
    ],
    formulas: [
      {label: 'Gas Volume at STP from Charge Q', expression: 'V(STP) = [Q ÷ (n_e⁻ × 96,500)] × 22.4 dm³'},
      {label: 'Faraday 2nd Law Series Ratio', expression: '(m₁ ÷ E₁) = (m₂ ÷ E₂)   where E = M ÷ n'},
    ],
    sections: [
      {
        heading: 'Faradays Needed Per Mole of Common Gas Products',
        paragraphs: ['Always check the balanced half-equation to count exact electrons per mole of gas molecule:'],
        bullets: [
          'Hydrogen: 2H⁺ + 2e⁻ → H₂(g) → 2 Faradays = 1 mol H₂ (22.4 dm³ STP).',
          'Chlorine: 2Cl⁻ → Cl₂(g) + 2e⁻ → 2 Faradays = 1 mol Cl₂ (22.4 dm³ STP).',
          'Oxygen: 4OH⁻ → O₂(g) + 2H₂O + 4e⁻ → 4 Faradays = 1 mol O₂ (22.4 dm³ STP)!',
        ],
      },
      {
        heading: 'Why Carbon Anodes Burn Away in Aluminium Extraction',
        paragraphs: ['Hot oxygen gas attacks graphite anodes steadily inside the Hall-Héroult cell:'],
        bullets: [
          'At cathode (−): Al³⁺ + 3e⁻ → Al(l) (sinks & tapped off!).',
          'At anode (+): 2O²⁻ → O₂ + 4e⁻, then hot O₂ reacts with carbon: C + O₂ → CO₂↑ → anodes must be replaced periodically!',
        ],
      },
    ],
    typesList: [
      {name: '1 Faraday (96,500 C)', description: 'Deposits 1 mol monovalent metal (Ag, Na).', example: '108 g Ag | 23 g Na.'},
      {name: '2 Faradays (193,000 C)', description: 'Deposits 1 mol divalent metal or H₂/Cl₂.', example: '63.5 g Cu | 22.4 dm³ H₂ | 22.4 dm³ Cl₂.'},
      {name: '3 Faradays (289,500 C)', description: 'Deposits 1 mol trivalent metal.', example: '27 g Al.'},
      {name: '4 Faradays (386,000 C)', description: 'Liberates 1 mol Oxygen gas.', example: '22.4 dm³ O₂ at STP.'},
    ],
    characteristics: [
      'Double current OR double time → strictly doubles deposited mass (m ∝ I·t).',
      'Passing identical charge through CuSO₄, AgNO₃, and AlCl₃ in series yields mole ratio: Ag (6) : Cu (3) : Al (2)!',
    ],
    advantages: [
      'Cryolite cuts aluminium smelting energy bills by over 50%, making aircraft, cables, and cooking pots affordable worldwide.',
    ],
    disadvantages: [
      'Huge carbon-anode CO₂ emissions and high electricity demand limit smelter locations.',
    ],
    table: {
      title: 'Faraday Requirements per Mole & STP Gas Volume',
      headers: ['Product', 'Half-Equation', 'Faradays / mol', 'Mass (or STP Vol) per 1 F'],
      rows: [
        ['Silver (Ag)', 'Ag⁺ + e⁻ → Ag', '1 F', '108 g'],
        ['Copper (Cu)', 'Cu²⁺ + 2e⁻ → Cu', '2 F', '31.75 g'],
        ['Aluminium (Al)', 'Al³⁺ + 3e⁻ → Al', '3 F', '9.0 g'],
        ['Hydrogen (H₂)', '2H⁺ + 2e⁻ → H₂', '2 F', '11.2 dm³ STP'],
        ['Oxygen (O₂)', '4OH⁻ → O₂ + 2H₂O + 4e⁻', '4 F', '5.6 dm³ STP'],
      ],
    },
    diagram: {
      title: 'Two Electrolytic Cells Connected in Series (Faraday’s 2nd Law)',
      ascii:
        '   [+]---[ AgNO₃ Cell ]---[ CuSO₄ Cell ]---[ AlCl₃ Cell ]---[-]\n' +
        '         (Same Q passes through ALL three cells!)\n' +
        '         1 F deposits: 108g Ag | 31.75g Cu | 9.0g Al',
      description: 'Identical charge flowing through series cells deposits masses strictly proportional to equivalent weights (M ÷ n).',
    },
    workedExamples: [
      {
        problem: 'Calculate the volume of Oxygen gas liberated at STP when 10 A passes through acidified water for 193 minutes (1 F = 96,500 C, Molar Vol = 22.4 dm³).',
        steps: [
          'Time t = 193 × 60 = 11,580 s.',
          'Charge Q = I × t = 10 × 11,580 = 115,800 C.',
          'Faradays = 115,800 ÷ 96,500 = 1.2 F.',
          '4 F liberate 1 mol O₂ (22.4 dm³) → 1.2 F liberate (1.2 ÷ 4) × 22.4 = 0.3 × 22.4 = 6.72 dm³.',
        ],
        answer: 'Volume of O₂ at STP = 6.72 dm³.',
      },
    ],
    keyPoints: [
      '1 F liberates: 108 g Ag | 31.75 g Cu | 9 g Al | 11.2 dm³ H₂ | 5.6 dm³ O₂!',
      'Oxygen requires 4 Faradays per mole (NOT 2!).',
      'Cryolite lowers alumina melting point from ~2,050°C to ~950°C.',
      'Series cells obey identical Faradays passed (m₁/E₁ = m₂/E₂).',
      'Carbon anodes slowly burn to CO₂ during Al extraction and need periodic replacement.',
    ],
    topicSummary:
      'Faraday’s quantitative electrolysis laws connect direct electric current straight to deposited masses, STP gas volumes, and electrochemical equivalents—driving Hall–Héroult aluminium smelting and pure copper electrorefining.',
    practiceQuestions: [
      {question: 'How many Faradays of electricity are required to deposit 5.4 g of aluminium (Al=27)?', answer: 'n(Al) = 5.4 ÷ 27 = 0.2 mol. Al³⁺ needs 3 F/mol → 0.2 × 3 = 0.6 F.'},
      {question: 'Calculate the volume of H₂ liberated at STP by passing 1 F through dilute H₂SO₄.', answer: '2 F = 22.4 dm³ → 1 F = 11.2 dm³ H₂ at STP.'},
      {question: 'State TWO reasons why cryolite (Na₃AlF₆) is mixed with Al₂O₃ during aluminium extraction.', answer: 'Lowers melting point drastically (from >2,000°C to ~950°C) saving energy, and improves electrical conductivity of the molten bath.'},
      {question: 'Why must graphite anodes be replaced regularly in the Hall-Héroult cell?', answer: 'Hot liberated oxygen reacts continuously with the carbon anodes forming CO₂ gas, wearing them away.'},
      {question: 'If 2.0 g of H₂ is collected in cell A in series with cell B holding AgNO₃, what mass of Ag deposits? (H=1, Ag=108)', answer: '2.0 g H₂ = 1 mol = 2 F → 2 F deposits 2 mol Ag = 2 × 108 = 216 g Ag.'},
      {question: 'Define electrochemical equivalent (Z) and state its SI unit.', answer: 'Mass of substance liberated by 1 Coulomb of charge (Z = M ÷ nF), expressed in g/C (or kg/C).'},
    ],
  },
  {
    id: 'ss2-chemistry-t1-s5',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'chemistry',
    order: 8,
    title: 'Chemical Equilibrium & Le Chatelier',
    summary:
      'Reversible reactions, dynamic equilibrium, Le Chatelier’s Principle (concentration, temperature, pressure, catalyst), equilibrium constant (Kc/Kp), and Haber/Contact optimization.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Walk up a downward-moving escalator at the exact same speed it moves down and you hover perfectly still—even though both you AND the escalator are moving nonstop! Chemical dynamic equilibrium works identically: forward and reverse reactions run at equal speeds, steered economically by Le Chatelier’s Principle inside giant ammonia and acid factories!',
    definitions: [
      {term: 'Reversible Reaction', meaning: 'A reaction proceeding simultaneously in both forward (→) and reverse (←) directions, written with double arrow ⇌.'},
      {term: 'Dynamic Equilibrium', meaning: 'A closed-system balance where forward rate EQUALS reverse rate and macroscopic concentrations stay constant—yet molecules keep reacting!'},
      {term: 'Le Chatelier’s Principle', meaning: 'If a system in equilibrium is disturbed by a change in concentration, temperature, or pressure, the equilibrium shifts to OPPOSE and counteract that stress.'},
      {term: 'Equilibrium Constant (Kc)', meaning: 'Ratio of equilibrium product concentrations raised to coefficients over reactant concentrations raised to coefficients (depends ONLY on temperature!).'},
      {term: 'Haber Process', meaning: 'Industrial synthesis of ammonia: N₂(g) + 3H₂(g) ⇌ 2NH₃(g) (ΔH = −92 kJ/mol, Fe catalyst, ~450°C, ~200 atm).'},
      {term: 'Contact Process', meaning: 'Industrial oxidation of SO₂ → SO₃ for H₂SO₄ manufacture: 2SO₂(g) + O₂(g) ⇌ 2SO₃(g) (ΔH = −196 kJ/mol, V₂O₅ catalyst, ~450°C, 1–2 atm).'},
    ],
    formulas: [
      {label: 'Equilibrium Constant Expression', expression: 'For aA + bB ⇌ cC + dD :   Kc = ([C]ᶜ [D]ᵈ) ÷ ([A]ᵃ [B]ᵇ)'},
    ],
    sections: [
      {
        heading: 'Mastering All Four Le Chatelier Shifts',
        paragraphs: ['Always ask: "How does the system UNDO what I just changed?"'],
        bullets: [
          '1. Concentration: Adding more reactant shifts RIGHT (uses it up!); removing product shifts RIGHT (makes more!).',
          '2. Pressure (GASES ONLY!): Raising pressure shifts toward FEWER gas moles! (In Haber: 4 mol gas → 2 mol gas, so high pressure pushes RIGHT making more NH₃!)',
          '3. Temperature: Raising T favours the ENDOTHERMIC (+ΔH) direction; cooling favours EXOTHERMIC (−ΔH)!',
          '4. Catalyst: Speeds up BOTH forward and reverse rates EQUALLY — reaches equilibrium FASTER, but does NOT shift position or change yield or Kc!',
        ],
      },
      {
        heading: 'Why Haber Uses Compromise ~450°C Instead of Cold Room Temp',
        paragraphs: ['Exothermic Haber (ΔH = −92 kJ/mol) gets maximum theoretical yield at LOW temperature—so why heat it to 450°C?'],
        bullets: [
          'At cold temperature, reaction rate is terribly SLOW (takes weeks!).',
          '450°C + iron catalyst delivers a smart economic compromise: fast acceptable rate + useful yield (~15–20% per pass, recycling unreacted N₂/H₂!).',
        ],
      },
    ],
    typesList: [
      {name: 'Exothermic Forward (ΔH < 0)', description: 'Raising T shifts LEFT (lowers yield!).', example: 'Haber (NH₃) & Contact (SO₃).'},
      {name: 'Endothermic Forward (ΔH > 0)', description: 'Raising T shifts RIGHT (boosts yield!).', example: 'Steam reforming CH₄ + H₂O ⇌ CO + 3H₂.'},
      {name: 'Equal Gas Moles Both Sides', description: 'Pressure changes have ZERO effect!', example: 'H₂(g) + I₂(g) ⇌ 2HI(g) (2 mol vs 2 mol).'},
      {name: 'Pure Solids / Liquids in Kc', description: 'Omitted from Kc expression (constant activity)!', example: 'CaCO₃(s) ⇌ CaO(s) + CO₂(g) → Kc = [CO₂].'},
    ],
    characteristics: [
      'Equilibrium requires a CLOSED system so no gas escapes.',
      'ONLY Temperature changes the numerical value of Kc — concentration, pressure, and catalysts NEVER change Kc!',
      'At equilibrium, forward rate = reverse rate, NOT equal concentrations of reactants and products!',
    ],
    advantages: [
      'Le Chatelier optimization feeds billions globally via affordable Haber ammonia fertilizers and Contact H₂SO₄.',
    ],
    disadvantages: [
      'Ultra-high pressures (>200 atm) require thick expensive steel walls and heavy compressor power.',
    ],
    table: {
      title: 'Quick Effect Check on Haber Process (N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92 kJ)',
      headers: ['Disturbance Applied', 'Direction Shifted', 'Effect on NH₃ Yield', 'Effect on Kc'],
      rows: [
        ['Add more N₂ or H₂', 'RIGHT (forward)', 'Increases', 'Unchanged'],
        ['Remove NH₃ continuously', 'RIGHT (forward)', 'Increases', 'Unchanged'],
        ['Increase Pressure', 'RIGHT (4 → 2 mol gas)', 'Increases', 'Unchanged'],
        ['Increase Temperature', 'LEFT (endothermic)', 'Decreases', 'DECREASES!'],
        ['Add Iron (Fe) Catalyst', 'NO SHIFT', 'Unchanged (faster!)', 'Unchanged'],
      ],
    },
    diagram: {
      title: 'Dynamic Equilibrium Rate vs Time Graph',
      ascii:
        '   Rate |\n' +
        '        | \\ Forward rate falls\n' +
        '        |  \\_______________________   (EQUILIBRIUM:\n' +
        '        |  /                           Forward = Reverse!)\n' +
        '        | / Reverse rate rises\n' +
        '        +---------------------------> Time',
      description: 'Forward rate drops and reverse rate climbs until both meet smoothly in dynamic equilibrium.',
    },
    workedExamples: [
      {
        problem: 'For N₂O₄(g) [colourless] ⇌ 2NO₂(g) [dark brown] (ΔH = +58 kJ/mol, endothermic), predict what happens to the colour when you: (a) heat the tube, and (b) compress the syringe.',
        steps: [
          '(a) Heating favours endothermic (+ΔH) forward direction → more brown NO₂ forms → turns DARKER brown!',
          '(b) Compressing raises pressure → favours FEWER gas moles (2 → 1 mol, reverse!) → more colourless N₂O₄ → turns PALER!',
        ],
        answer: '(a) Darker brown; (b) Paler / lighter colour.',
      },
    ],
    keyPoints: [
      'Dynamic equilibrium: Forward RATE = Reverse RATE (closed system!).',
      'Higher pressure shifts toward FEWER gas moles.',
      'Higher temperature favours ENDOTHERMIC (+ΔH) direction.',
      'Catalysts speed both directions equally — ZERO shift, ZERO yield boost!',
      'ONLY Temperature changes the value of equilibrium constant Kc!',
    ],
    topicSummary:
      'Le Chatelier’s Principle predicts exactly how reversible dynamic equilibria respond to shifts in concentration, pressure, and temperature, empowering factories like Haber (NH₃) and Contact (H₂SO₄) to balance speed, safety, and economic yield.',
    practiceQuestions: [
      {question: 'State Le Chatelier’s Principle clearly.', answer: 'When a system in dynamic equilibrium experiences a change in concentration, temperature, or pressure, it shifts to oppose and minimize that change.'},
      {question: 'Why does a catalyst NEVER increase the final percentage yield of ammonia in the Haber process?', answer: 'A catalyst lowers activation energy equally for BOTH forward and reverse reactions, speeding equilibrium arrival without changing its position or Kc.'},
      {question: 'Explain why Haber synthesis uses ~450°C rather than a much colder temperature despite being exothermic.', answer: 'Cold temperatures yield very slow reaction rates; 450°C with an iron catalyst offers a profitable compromise between acceptable speed and decent equilibrium yield.'},
      {question: 'State the effect of doubling total pressure on H₂(g) + I₂(g) ⇌ 2HI(g).', answer: 'No shift at all—both sides contain 2 total moles of gas.'},
      {question: 'Write the Kc expression for: CaCO₃(s) ⇌ CaO(s) + CO₂(g).', answer: 'Pure solids are omitted → Kc = [CO₂].'},
      {question: 'Name the ONLY factor capable of changing the numerical value of equilibrium constant Kc.', answer: 'Temperature.'},
    ],
  },
];
