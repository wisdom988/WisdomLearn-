import type {LessonTopic} from '../../types';

export const CHEM_SS1_T2A_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-chem-4',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 9,
    title: 'The Mole Concept & Stoichiometry',
    summary:
      'Avogadro’s constant (6.02 × 10²³), molar mass, molar volume at STP (22.4 dm³), concentration (mol/dm³ and g/dm³), percentage composition, and mole-ratio calculations.',
    readMinutes: 19,
    notes: [],
    introduction:
      'You buy eggs by the dozen (12) and printing paper by the ream (500)—so how do chemists count invisibly tiny atoms? They count by the MOLE: one giant bundle holding 6.02 × 10²³ particles! Mastering the mole bridge lets you convert grams on a digital balance straight into exact volumes of gas, reacting particles, and safe titration concentrations.',
    definitions: [
      {term: 'Mole (mol)', meaning: 'The SI unit of amount of substance containing exactly Avogadro’s number (6.02 × 10²³) of elementary particles—atoms, molecules, or ions.'},
      {term: 'Avogadro’s Constant (NA)', meaning: 'The fixed number of particles in exactly 1 mole of any substance: 6.02 × 10²³ mol⁻¹.'},
      {term: 'Molar Mass (M)', meaning: 'The mass of 1 mole of a substance expressed in g/mol—numerically equal to its relative atomic or molecular mass (e.g. CO₂ = 44 g/mol).'},
      {term: 'Molar Gas Volume at STP', meaning: 'The fixed volume occupied by 1 mole of ANY ideal gas at standard temperature (0°C / 273 K) and pressure (1 atm): 22.4 dm³ (22,400 cm³).'},
      {term: 'Molar Concentration (Molarity, C)', meaning: 'Number of moles of solute dissolved inside 1 dm³ (1,000 cm³ / 1 litre) of solution: C = n ÷ V(dm³).'},
      {term: 'Mass Concentration', meaning: 'Mass of solute in grams dissolved per 1 dm³ of solution (g/dm³) = Molarity × Molar Mass.'},
      {term: 'Percentage Composition', meaning: 'Percentage by mass contributed by each element inside a compound: [(Mass of element in 1 mol) ÷ Molar mass] × 100%.'},
      {term: 'Standard Solution', meaning: 'A solution whose exact molar concentration is accurately known—prepared using a volumetric flask.'},
    ],
    formulas: [
      {label: 'Moles from Mass', expression: 'n = m ÷ M   (m in g, M in g/mol)'},
      {label: 'Moles from Gas Volume (STP)', expression: 'n = V ÷ 22.4 dm³   (or V_cm³ ÷ 22,400)'},
      {label: 'Moles from Solution', expression: 'n = C × V(dm³)   =  (C × V_cm³) ÷ 1000'},
      {label: 'Mass & Molar Concentration', expression: 'Conc (g/dm³) = Molarity (mol/dm³) × Molar Mass (g/mol)'},
      {label: 'Particle Count', expression: 'Number of particles = n × 6.02 × 10²³'},
    ],
    sections: [
      {
        heading: 'The Golden Three-Step Mole Map',
        paragraphs: ['Almost every WAEC/JAMB calculation obeys one universal three-step road:'],
        bullets: [
          'Step 1: Convert whatever you are GIVEN (mass, gas volume, or C×V) INTO moles (n) of known substance.',
          'Step 2: Use the BALANCED equation coefficients (mole ratio) to jump from moles of known → moles of target!',
          'Step 3: Convert target moles (n) BACK into the unit asked (grams, dm³ gas, particles, or mol/dm³).',
        ],
      },
      {
        heading: 'Dilution Law (Preparing Safer Weak Solutions)',
        paragraphs: ['Adding pure water dilutes concentration WITHOUT changing total moles of solute:'],
        bullets: [
          'C₁V₁ = C₂V₂ — works for any matching volume unit (both cm³ or both dm³)!',
          'Remember: volume of WATER to add = V₂ − V₁ (NOT simply V₂!).',
        ],
      },
    ],
    typesList: [
      {name: 'Mass ↔ Moles', description: 'Use n = m ÷ M (digital balance link).', example: '11 g of CO₂ = 11 ÷ 44 = 0.25 mol.'},
      {name: 'Volume at STP ↔ Moles', description: 'Use n = V ÷ 22.4 dm³ (all gases equal volume!).', example: '5.6 dm³ O₂ at STP = 5.6 ÷ 22.4 = 0.25 mol.'},
      {name: 'Solution Conc. ↔ Moles', description: 'Use n = C × V(dm³) (titration calculations!).', example: '250 cm³ of 0.4 M NaOH = 0.4 × 0.25 = 0.1 mol.'},
      {name: 'Particles ↔ Moles', description: 'Use N = n × 6.02 × 10²³.', example: '0.5 mol H₂O holds 3.01 × 10²³ molecules.'},
    ],
    characteristics: [
      'Always watch volume units: 1 dm³ = 1 Litre = 1,000 cm³! Dividing cm³ by 1,000 converts to dm³.',
      '1 mole of H₂ gas (2 g) and 1 mole of CO₂ gas (44 g) occupy the EXACT SAME 22.4 dm³ volume at STP!',
      '1 mole of O₂ molecules contains 2 moles of O ATOMS (1.204 × 10²⁴ atoms).',
    ],
    advantages: [
      'The mole bridges invisible atomic math seamlessly to everyday laboratory balances and industrial reactor tons.',
    ],
    disadvantages: [
      'Forgetting to convert cm³ → dm³ or skipping balancing the equation invalidates the entire calculation.',
    ],
    table: {
      title: 'Quick Mole Conversion Formulas Summary',
      headers: ['Given Quantity', 'Formula to Find Moles (n)', 'Unit Watch-Out'],
      rows: [
        ['Mass (m)', 'n = m ÷ M', 'Mass in grams (g); M in g/mol'],
        ['Gas volume at STP', 'n = V ÷ 22.4', 'V must be in dm³ (divide cm³ by 1,000)'],
        ['Aqueous solution', 'n = C × V', 'C in mol/dm³; V in dm³'],
        ['Number of particles', 'n = N ÷ (6.02 × 10²³)', 'Watch atoms vs molecules!'],
      ],
    },
    diagram: {
      title: 'The Central Mole Hub Diagram',
      ascii:
        '      [Mass (g)] <----(× M / ÷ M)----> [   MOLES (n)   ] <---(÷ 6.02e23)---> [Particles]\n' +
        '                                       /               \\\n' +
        '                             (×/÷ 22.4 dm³)          (C × V)\n' +
        '                                    /                     \\\n' +
        '                        [Gas Vol at STP]          [Solution Vol & Conc]',
      description: 'Every stoichiometric quantity converts smoothly through the central mole hub (n).',
    },
    workedExamples: [
      {
        problem: 'Calculate the volume of CO₂ gas produced at STP when 25 g of calcium carbonate (CaCO₃) reacts completely with excess dilute HCl. (Ca=40, C=12, O=16, Molar Vol=22.4 dm³)',
        steps: [
          'Balanced equation: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑ (ratio 1 : 1!).',
          'Molar mass of CaCO₃ = 40 + 12 + 3(16) = 100 g/mol.',
          'Moles CaCO₃ = 25 ÷ 100 = 0.25 mol.',
          'By 1:1 mole ratio → Moles CO₂ = 0.25 mol.',
          'Volume CO₂ at STP = 0.25 × 22.4 = 5.6 dm³.',
        ],
        answer: 'Volume of CO₂ liberated at STP = 5.6 dm³ (5,600 cm³).',
      },
      {
        problem: 'Calculate the percentage composition of Oxygen in H₂SO₄ (H=1, S=32, O=16).',
        steps: [
          'Molar mass H₂SO₄ = 2(1) + 32 + 4(16) = 98 g/mol.',
          'Mass of Oxygen in 1 mol = 4 × 16 = 64 g.',
          '% Oxygen = (64 ÷ 98) × 100% = 65.3%.',
        ],
        answer: '% Oxygen = 65.3%.',
      },
    ],
    keyPoints: [
      '1 mol = 6.02 × 10²³ particles = Molar Mass (g) = 22.4 dm³ gas at STP.',
      '1 dm³ = 1,000 cm³ = 1 Litre.',
      'Dilution: C₁V₁ = C₂V₂ (water added = V₂ − V₁).',
      'Always BALANCE the chemical equation before applying mole ratios!',
      'Conc (g/dm³) = Molarity (mol/dm³) × Molar Mass.',
    ],
    topicSummary:
      'The mole concept unites atomic counts, digital-balance mass, STP gas volumes, and solution molarities through one coherent conversion hub—making quantitative predictions, titrations, dilution recipes, and percentage composition exact.',
    practiceQuestions: [
      {question: 'How many moles and molecules are present in 8.8 g of CO₂ (C=12, O=16, NA=6.02×10²³)?', answer: 'M(CO₂) = 44 g/mol → n = 8.8 ÷ 44 = 0.20 mol → Molecules = 0.20 × 6.02 × 10²³ = 1.204 × 10²³ molecules.'},
      {question: 'Find the mass of NaOH needed to prepare 500 cm³ of 0.2 mol/dm³ NaOH solution (Na=23, O=16, H=1).', answer: 'M(NaOH) = 40 g/mol. V = 0.5 dm³ → n = 0.2 × 0.5 = 0.1 mol → mass = 0.1 × 40 = 4.0 g.'},
      {question: 'What volume of 2.0 M HCl is needed to make 250 cm³ of 0.4 M HCl, and how much distilled water must be added?', answer: 'C₁V₁ = C₂V₂ → 2.0 × V₁ = 0.4 × 250 → V₁ = 50 cm³ of 2.0 M acid. Water added = 250 − 50 = 200 cm³.'},
      {question: 'Calculate the volume occupied by 14 g of nitrogen gas (N₂) at STP (N=14).', answer: 'M(N₂) = 28 g/mol → n = 14 ÷ 28 = 0.5 mol → V = 0.5 × 22.4 = 11.2 dm³.'},
      {question: 'Find the percentage of Nitrogen in NH₄NO₃ fertilizer (N=14, H=1, O=16).', answer: 'Mr = 14 + 4 + 14 + 48 = 80. Two N atoms = 28 g → (28 ÷ 80) × 100% = 35%.'},
      {question: 'Convert a 4.9 g/dm³ H₂SO₄ solution into molarity (mol/dm³). (H=1, S=32, O=16)', answer: 'Mr = 98 → Molarity = 4.9 ÷ 98 = 0.05 mol/dm³.'},
    ],
  },
  {
    id: 'ss1-chem-5',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 10,
    title: 'Acids, Bases and Salts',
    summary:
      'Arrhenius/Brønsted-Lowry definitions, strong vs weak, basicity, physical & chemical reactions, pH scale (0–14), indicators table, neutralization, and everyday Nigerian applications.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Sour unripe oranges and lime juice contain citric acid, wood ash and bar soap feel slippery from alkaline bases, and mixing dangerous HCl with caustic NaOH magically creates harmless salty water (NaCl + H₂O)! Understanding acids, bases, salts, and the pH scale illuminates digestion, soil liming, tooth decay, and chemical titration.',
    definitions: [
      {term: 'Acid', meaning: 'A substance producing hydrogen/hydroxonium ions (H⁺ / H₃O⁺) as the ONLY positive ion in water (Arrhenius), or a proton (H⁺) donor (Brønsted-Lowry).'},
      {term: 'Base', meaning: 'A metallic oxide or hydroxide that neutralizes an acid to yield salt and water only (a proton acceptor).'},
      {term: 'Alkali', meaning: 'A water-SOLUBLE base yielding hydroxide ions (OH⁻) as the ONLY negative ion in aqueous solution (e.g. NaOH, KOH, NH₃·H₂O).'},
      {term: 'Basicity of an Acid', meaning: 'The number of replaceable H⁺ ions per molecule of acid in water (HCl = 1 monobasic; H₂SO₄ = 2 dibasic; H₃PO₄ = 3 tribasic).'},
      {term: 'Strong Acid / Base', meaning: 'One that ionizes COMPLETELY (100%) in water producing very high H⁺/OH⁻ concentration (e.g. HCl, H₂SO₄, HNO₃, NaOH, KOH).'},
      {term: 'Weak Acid / Base', meaning: 'One that ionizes only PARTIALLY in water (e.g. ethanoic/vinegar CH₃COOH, citric acid, carbonic acid H₂CO₃, aqueous NH₃).'},
      {term: 'pH Scale', meaning: 'A logarithmic 0–14 scale measuring acidity/alkalinity: pH < 7 acidic, pH = 7 neutral, pH > 7 alkaline (pH = −log₁₀[H⁺]).'},
      {term: 'Neutralization', meaning: 'Reaction between an acid and a base yielding a salt and water only: H⁺(aq) + OH⁻(aq) → H₂O(l).'},
    ],
    formulas: [
      {label: 'pH Definition', expression: 'pH = −log₁₀[H⁺]   |   pH + pOH = 14 (at 25°C)'},
      {label: 'Core Acid Reactions', expression: 'Acid + Base → Salt + Water | Acid + Metal → Salt + H₂↑ | Acid + CO₃²⁻ → Salt + H₂O + CO₂↑'},
    ],
    sections: [
      {
        heading: 'Three Hallmark Reactions of Dilute Acids',
        paragraphs: ['Remember these classic reaction patterns for every exam equation:'],
        bullets: [
          '1. Acid + Reactive Metal (above H in series: Mg, Zn, Fe) → Salt + Hydrogen gas (pops a lighted splint!): Zn + 2HCl → ZnCl₂ + H₂↑.',
          '2. Acid + Carbonate/Hydrogencarbonate → Salt + Water + CO₂ gas (turns limewater milky!): CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑.',
          '3. Acid + Base/Alkali → Salt + Water only (exothermic neutralization!): H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O.',
          'Note: Unreactive copper (Cu), silver (Ag), and gold (Au) do NOT displace hydrogen gas from dilute HCl or H₂SO₄!',
        ],
      },
      {
        heading: 'Everyday Uses & pH Balance',
        paragraphs: ['Chemistry regulates health, farming, and kitchens directly:'],
        bullets: [
          'Stomach HCl (~pH 1.5–2) digests protein; excess acid (heartburn) is neutralized by weak alkaline antacids like Milk of Magnesia, Mg(OH)₂.',
          'Bee stings (acidic) soothe with baking soda; wasp stings (alkaline) soothe with vinegar.',
          'Acidic farm soils (pH < 5.5) are neutralized with agricultural lime (CaCO₃ / Ca(OH)₂).',
          'Fluoride alkaline toothpaste neutralizes mouth acids protecting tooth enamel from decay.',
        ],
      },
    ],
    typesList: [
      {name: 'Organic vs Mineral Acids', description: 'Organic = natural weak plant/animal acids; Mineral = strong lab/industrial acids.', example: 'Citric/ethanoic/lactic vs HCl/H₂SO₄/HNO₃.'},
      {name: 'All Alkalis Are Bases', description: 'Only SOLUBLE bases are alkalis—NOT every base dissolves!', example: 'NaOH & KOH are alkalis; CuO & Fe(OH)₃ are insoluble bases only.'},
      {name: 'Basicity Classes', description: 'Monobasic (1 H⁺), Dibasic (2 H⁺), Tribasic (3 H⁺).', example: 'HCl (1), H₂SO₄ (2), H₃PO₄ (3) — CH₃COOH is MONOBASIC (1 replaceable H)!'},
      {name: 'Salt Formation', description: 'Replaces acid H⁺ partially (acid salt) or completely (normal salt).', example: 'NaHSO₄ (acid salt) vs Na₂SO₄ (normal salt).'},
    ],
    characteristics: [
      'Acids taste sour, turn BLUE litmus RED, corrode metals, and conduct electricity (electrolytes!).',
      'Alkalis feel soapy/slippery, taste bitter, turn RED litmus BLUE, and react with ammonium salts releasing pungent NH₃ gas!',
      'Each 1-unit drop on the pH scale means 10× MORE acidic (pH 2 is 100× more acidic than pH 4!).',
    ],
    advantages: [
      'Industrial acids & bases power soap making (NaOH saponification), car batteries (H₂SO₄), fertilizers, plastics, and clean water treatment.',
    ],
    disadvantages: [
      'Strong concentrated acids/alkalis cause severe skin burns and blindness; acid rain dissolves limestone buildings and kills lake fish.',
    ],
    table: {
      title: 'Acid-Base Indicator Colour Changes (Memorize for Titration!)',
      headers: ['Indicator', 'Colour in ACID', 'Colour in NEUTRAL', 'Colour in ALKALI'],
      rows: [
        ['Litmus', 'Red', 'Purple', 'Blue'],
        ['Methyl Orange', 'Red / Pink', 'Orange', 'Yellow'],
        ['Phenolphthalein', 'Colourless', 'Colourless', 'Bright Pink / Red'],
        ['Universal Indicator', 'Red / Orange / Yellow', 'Green (pH 7)', 'Blue / Violet'],
      ],
    },
    diagram: {
      title: 'The pH Scale (0 to 14)',
      ascii:
        '  [0]=====[3]=====[5]=====[7]=====[9]=====[11]=====[14]\n' +
        '  HCl   Lemon   Rain    Pure    Baking   Soap     NaOH\n' +
        '  <--- STRONGLY ACIDIC   H₂O    STRONGLY ALKALINE --->\n' +
        '      (High H⁺ ions)   (Neutral)   (High OH⁻ ions)',
      description: 'pH values below 7 indicate acidic H⁺ dominance; 7 is neutral pure water; above 7 indicates alkaline OH⁻ dominance.',
    },
    workedExamples: [
      {
        problem: 'Calculate the exact pH of a 0.001 mol/dm³ dilute HCl solution (strong monobasic acid — completely ionized).',
        steps: [
          'HCl ionizes 100% → [H⁺] = 0.001 = 1 × 10⁻³ mol/dm³.',
          'pH = −log₁₀(10⁻³) = 3.0.',
        ],
        answer: 'pH = 3.0 (strongly acidic).',
      },
      {
        problem: 'Why is ethanoic acid (CH₃COOH) strictly MONOBASIC despite holding four hydrogen atoms per molecule?',
        steps: [
          'Three hydrogens sit tightly locked in covalent C–H bonds inside the methyl (–CH₃) group and NEVER ionize in water.',
          'Only the ONE hydrogen attached to oxygen (–COOH) detaches as H⁺!',
        ],
        answer: 'Only 1 hydrogen (the –COOH proton) is ionizable in water, making CH₃COOH monobasic.',
      },
    ],
    keyPoints: [
      'Acids turn BLUE litmus RED; Alkalis turn RED litmus BLUE.',
      'All alkalis are bases, NOT all bases are alkalis (alkali = water-soluble base).',
      'Ethanoic acid (CH₃COOH) is MONOBASIC (only 1 replaceable H⁺!).',
      'Methyl orange = Red/Yellow; Phenolphthalein = Colourless/Pink.',
      'pH = −log₁₀[H⁺] — shifting 1 pH step = 10× strength jump!',
    ],
    topicSummary:
      'Acids (proton donors/H⁺ makers), bases (oxides/hydroxides), soluble alkalis (OH⁻ makers), and salts drive reactions across digestion, soil care, soap manufacture, and acid-base titrations—measured precisely using the 0–14 pH scale and sharp colour indicators.',
    practiceQuestions: [
      {question: 'State the distinction between a base and an alkali, giving two examples of each.', answer: 'A base is any metallic oxide/hydroxide neutralizing acid (CuO, Fe(OH)₃); an alkali is specifically a water-SOLUBLE base releasing OH⁻ ions (NaOH, KOH). All alkalis are bases.'},
      {question: 'Distinguish between a STRONG acid and a CONCENTRATED acid.', answer: 'Strong means degree of ionization (ionizes 100%, e.g. HCl); concentrated means high amount of acid dissolved in small volume of water (you can have dilute HCl or concentrated vinegar!).'},
      {question: 'State the exact colour of methyl orange and phenolphthalein inside dilute NaOH.', answer: 'Methyl orange turns yellow; phenolphthalein turns bright pink.'},
      {question: 'Write balanced equations for dilute H₂SO₄ reacting with: (a) Zn metal, (b) Na₂CO₃, (c) NaOH.', answer: '(a) Zn + H₂SO₄ → ZnSO₄ + H₂↑; (b) Na₂CO₃ + H₂SO₄ → Na₂SO₄ + H₂O + CO₂↑; (c) 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O.'},
      {question: 'Calculate the pH of 0.01 M H₂SO₄ (assume complete ionization).', answer: 'H₂SO₄ is dibasic → [H⁺] = 2 × 0.01 = 0.02 M → pH = −log₁₀(0.02) ≈ 1.70.'},
      {question: 'Why does magnesium ribbon fizz rapidly in dilute HCl while copper wire does NOT react at all?', answer: 'Magnesium sits ABOVE hydrogen in the activity series so it displaces H⁺ as H₂ gas; copper sits BELOW hydrogen and cannot displace H⁺.'},
    ],
  },
  {
    id: 'ss1-chem-6',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 11,
    title: 'Gas Laws & Kinetic Theory of Matter',
    summary:
      'Postulates of the kinetic theory of gases, pressure/temperature/volume relationships, Boyle’s Law, Charles’ Law, Pressure Law, Ideal Gas concept, and Graham’s Law of Diffusion.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Why does an over-pumped bicycle tyre burst on blazing hot asphalt, and why does a perfume spray reach the back row of a quiet room in seconds? Because trillions of invisible gas molecules zip around constantly colliding with container walls—obeying crisp mathematical gas laws powered by temperature and pressure!',
    definitions: [
      {term: 'Kinetic Theory of Gases', meaning: 'Model treating gases as tiny elastic particles in constant random straight-line motion colliding with zero energy loss and negligible volume.'},
      {term: 'Boyle’s Law', meaning: 'At constant temperature, the volume of a fixed mass of gas is INVERSELY proportional to its pressure: P₁V₁ = P₂V₂.'},
      {term: 'Charles’ Law', meaning: 'At constant pressure, the volume of a fixed mass of gas is DIRECTLY proportional to its ABSOLUTE (Kelvin) temperature: V₁/T₁ = V₂/T₂.'},
      {term: 'Pressure Law (Gay-Lussac)', meaning: 'At constant volume, pressure of a fixed mass of gas is DIRECTLY proportional to Kelvin temperature: P₁/T₁ = P₂/T₂.'},
      {term: 'Absolute Zero (0 K / −273°C)', meaning: 'The lowest theoretical temperature where molecular motion stops completely and ideal gas volume extrapolates to zero.'},
      {term: 'STP (Standard Temp & Pressure)', meaning: 'Global reference state: T = 273 K (0°C) and P = 1 atm (760 mmHg / 101.3 kPa).'},
      {term: 'Diffusion', meaning: 'Spontaneous spreading of gas molecules from higher concentration to lower concentration until evenly mixed.'},
      {term: 'Graham’s Law of Diffusion', meaning: 'At constant T and P, the rate of diffusion of a gas is inversely proportional to the square root of its vapour density or molar mass: R₁/R₂ = √(M₂/M₁).'},
    ],
    formulas: [
      {label: 'Boyle’s Law (Constant T)', expression: 'P₁V₁ = P₂V₂'},
      {label: 'Charles’ Law (Constant P)', expression: 'V₁ / T₁ = V₂ / T₂   (T MUST be in Kelvin!)'},
      {label: 'General Gas Equation', expression: '(P₁V₁) / T₁ = (P₂V₂) / T₂'},
      {label: 'Graham’s Diffusion Ratio', expression: 'R₁ / R₂ = √(M₂ / M₁)   =  t₂ / t₁'},
    ],
    sections: [
      {
        heading: 'Core Assumptions of an Ideal Gas (and Where Real Gases Deviate)',
        paragraphs: ['Real gases (like CO₂ and NH₃) behave close to "ideal" gases ONLY at HIGH temperature and LOW pressure:'],
        bullets: [
          'Assumptions: Negligible molecular volume compared to container; zero intermolecular attraction/repulsion; perfectly elastic collisions; average kinetic energy ∝ Kelvin temperature!',
          'Why real gases deviate at LOW T & HIGH P: Molecules squeeze close together so their own volume matters AND intermolecular attractions pull them inward toward liquefaction!',
        ],
      },
      {
        heading: 'Everyday Applications of Gas Laws',
        paragraphs: ['Gas laws explain daily physics around us:'],
        bullets: [
          'Boyle’s Law: Squeezing a syringe plunger compresses trapped air; scuba divers risk lung expansion rising too fast.',
          'Charles’ Law: Warm air rises in hot-air balloons; flattened ping-pong balls pop round inside hot water!',
          'Pressure Law: Car tyres rise in pressure on hot afternoon drives; aerosol spray cans explode in fire!',
          'Graham’s Law: Light H₂ (M=2) and NH₃ (M=17) diffuse FAR faster than heavy HCl (M=36.5) or Cl₂ (M=71)!',
        ],
      },
    ],
    typesList: [
      {name: 'Boyle’s Law', description: 'Constant T → P × V = constant (hyperbola curve).', example: 'Halving volume doubles pressure.'},
      {name: 'Charles’ Law', description: 'Constant P → V ÷ T = constant (straight line through 0 K).', example: 'Doubling Kelvin T doubles gas volume.'},
      {name: 'Pressure Law', description: 'Constant V → P ÷ T = constant.', example: 'Heating sealed can spikes internal pressure.'},
      {name: 'Graham’s Law', description: 'Light gases race faster than heavy gases.', example: 'White NH₄Cl ring forms CLOSER to HCl end in a glass tube!'},
    ],
    characteristics: [
      'NEVER plug °C straight into Charles’ or General Gas equations—ALWAYS add 273 to get Kelvin first!',
      'At constant T, doubling pressure slashes gas volume strictly in HALF.',
      'In a diffusion tube of NH₃ (M=17) vs HCl (M=36.5), NH₃ travels faster so the white smoke ring forms closer to HCl.',
    ],
    advantages: [
      'Gas equations power car engines, oxygen cylinders, refrigeration, LPG cooking tanks, and weather balloons safely.',
    ],
    disadvantages: [
      'Ignoring pressure/temperature limits causes deadly cylinder explosions and diver decompression sickness.',
    ],
    table: {
      title: 'Summary Comparison of Fundamental Gas Laws',
      headers: ['Gas Law', 'Constant Variable', 'Relationship', 'Equation'],
      rows: [
        ['Boyle’s Law', 'Temperature (T)', 'V ∝ 1/P (inverse)', 'P₁V₁ = P₂V₂'],
        ['Charles’ Law', 'Pressure (P)', 'V ∝ T (direct, K)', 'V₁/T₁ = V₂/T₂'],
        ['Pressure Law', 'Volume (V)', 'P ∝ T (direct, K)', 'P₁/T₁ = P₂/T₂'],
        ['Graham’s Law', 'T & P', 'Rate ∝ 1/√M', 'R₁/R₂ = √(M₂/M₁)'],
      ],
    },
    diagram: {
      title: 'Graham’s Law Tube: NH₃ vs HCl Diffusion Meeting Point',
      ascii:
        '  [NH₃ cotton (M=17)] ================> |NH₄Cl| <==== [HCl cotton (M=36.5)]\n' +
        '       (Faster lighter gas!)           (white ring)     (Slower heavier gas!)',
      description: 'Lighter ammonia diffuses roughly 1.46× faster than HCl, so the white solid NH₄Cl ring appears noticeably nearer the HCl end.',
    },
    workedExamples: [
      {
        problem: 'A gas occupies 400 cm³ at 27°C and 760 mmHg. Find its volume at 127°C and 800 mmHg.',
        steps: [
          'Convert T to Kelvin: T₁ = 27 + 273 = 300 K; T₂ = 127 + 273 = 400 K.',
          'General Gas Law: (P₁V₁)/T₁ = (P₂V₂)/T₂ → V₂ = (P₁ × V₁ × T₂) ÷ (T₁ × P₂).',
          'V₂ = (760 × 400 × 400) ÷ (300 × 800) = 121,600,000 ÷ 240,000 = 506.7 cm³.',
        ],
        answer: 'New volume V₂ = 506.7 cm³.',
      },
      {
        problem: 'Calculate how many times faster Hydrogen (H₂, M=2) diffuses compared to Oxygen (O₂, M=32).',
        steps: [
          'R(H₂) / R(O₂) = √(M_O₂ ÷ M_H₂) = √(32 ÷ 2) = √16 = 4.',
        ],
        answer: 'Hydrogen diffuses exactly 4 times faster than oxygen.',
      },
    ],
    keyPoints: [
      'ALWAYS convert °C to Kelvin (K = °C + 273) BEFORE solving any gas law!',
      'Boyle = P₁V₁ = P₂V₂ (T constant); Charles = V₁/T₁ = V₂/T₂ (P constant).',
      'Real gases act ideal at HIGH temperature and LOW pressure.',
      'Graham’s Law: lighter molar mass → faster diffusion (NH₃ beats HCl!).',
      'STP = 273 K and 760 mmHg (1 atm).',
    ],
    topicSummary:
      'Kinetic theory portrays gases as fast, elastic particles generating pressure via wall collisions. Boyle’s, Charles’, Pressure, and Graham’s laws capture exact mathematical links between pressure, volume, Kelvin temperature, and diffusion speed.',
    practiceQuestions: [
      {question: 'State Boyle’s Law and explain it using the kinetic theory of gases.', answer: 'At constant T, P ∝ 1/V. Shrinking container volume packs gas molecules closer together so they hit the walls far more frequently per second, raising pressure.'},
      {question: 'A gas has volume 600 cm³ at 1 atm. Find its volume at 3 atm if temperature remains constant.', answer: 'P₁V₁ = P₂V₂ → 1 × 600 = 3 × V₂ → V₂ = 200 cm³.'},
      {question: 'Why must Celsius temperatures ALWAYS be converted to Kelvin in Charles’ Law problems?', answer: 'Because Celsius has an arbitrary zero (water’s freezing point) and negative values—only Kelvin starts at true zero molecular kinetic energy.'},
      {question: 'Under what two conditions do real gases behave most like ideal gases?', answer: 'High temperature and low pressure.'},
      {question: 'A gas takes 40 s to diffuse through a pin-hole; oxygen (M=32) takes 20 s under identical conditions. Find the gas’s molar mass.', answer: 't₁/t₂ = √(M₁/M₂) → 40/20 = √(M₁/32) → 2 = √(M₁/32) → 4 = M₁/32 → M₁ = 128 g/mol.'},
      {question: 'Why do aerosol cans warn "DO NOT INCINERATE even when empty"?', answer: 'Residual pressurized gas obeys Pressure Law (P ∝ T): heating sealed fixed volume spikes internal pressure violently until the metal bursts.'},
    ],
  },
  {
    id: 'ss1-chemistry-t2-s1',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 12,
    title: 'Chemical Equations & Stoichiometry',
    summary:
      'Balancing equations systematically, state symbols (s, l, g, aq), ionic net equations (spectator ions), limiting reactants, and percentage yield calculations.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Atoms never vanish into thin air—they simply switch partners! A balanced chemical equation is chemistry’s exact accounting ledger, showing precisely how many atoms enter and leave a reaction so factories never waste costly raw chemicals and lab yields hit peak efficiency.',
    definitions: [
      {term: 'Balanced Chemical Equation', meaning: 'A symbolic reaction equation obeying conservation of mass: equal numbers of every element’s atoms and equal net charge on BOTH sides.'},
      {term: 'Stoichiometric Coefficient', meaning: 'The whole number written IN FRONT of a formula (e.g. the 2 in 2H₂O) scaling molecules/moles—NEVER alter subscripts inside formulas!'},
      {term: 'State Symbols', meaning: 'Bracketed letters after formulas indicating physical phase: (s) solid, (l) liquid, (g) gas, (aq) aqueous dissolved in water.'},
      {term: 'Ionic Equation', meaning: 'A streamlined equation displaying ONLY the reacting ions and solid/liquid/gas products after cancelling unchanged spectator ions.'},
      {term: 'Spectator Ion', meaning: 'A soluble aqueous ion present identically on BOTH left and right sides that does NOT participate in the chemical change (e.g. Na⁺, NO₃⁻).'},
      {term: 'Limiting Reactant (Reagent)', meaning: 'The reactant completely used up FIRST in a chemical reaction, fixing the maximum possible amount of product formed.'},
      {term: 'Excess Reactant', meaning: 'The reactant left over unreacted after the limiting reactant runs out completely.'},
      {term: 'Percentage Yield', meaning: 'Efficiency ratio comparing actual weighed lab product to calculated theoretical maximum: % Yield = (Actual ÷ Theoretical) × 100%.'},
    ],
    formulas: [
      {label: 'Percentage Yield', expression: '% Yield = (Actual Yield ÷ Theoretical Yield) × 100%'},
    ],
    sections: [
      {
        heading: 'Rules for Writing Balanced & Net Ionic Equations',
        paragraphs: ['Never get stuck balancing tough equations—follow the MINOH priority order (Metals → Non-metals → Oxygen → Hydrogen):'],
        bullets: [
          'NEVER change chemical subscripts (changing H₂O to H₂O₂ creates poison hydrogen peroxide instead of water!).',
          'For net ionic equations: split ONLY strong soluble (aq) electrolytes into ions; leave (s) precipitates, (l) pure water, and (g) gases WHOLE.',
          'Cancel identical spectator ions appearing on both sides: e.g. NaOH + HCl → NaCl + H₂O cancels Na⁺ & Cl⁻ → H⁺(aq) + OH⁻(aq) → H₂O(l)!',
        ],
      },
      {
        heading: 'Finding Limiting Reactant & Why Yield Is Rarely 100%',
        paragraphs: ['Real chemical plants lose tiny amounts during transfer, side reactions, and incomplete conversion:'],
        bullets: [
          'Limiting check: Divide moles of EACH reactant by its own balanced equation coefficient → the SMALLER number is the limiting reactant!',
          'Why % yield < 100%: reversible equilibrium, loss during filtration/pouring, impure starting reagents, or competing side reactions.',
        ],
      },
    ],
    typesList: [
      {name: 'Synthesis / Combination', description: 'Two simple substances join into ONE compound.', example: '2Mg(s) + O₂(g) → 2MgO(s).'},
      {name: 'Decomposition', description: 'One compound breaks down into simpler products.', example: 'CaCO₃(s) —heat→ CaO(s) + CO₂(g).'},
      {name: 'Single Displacement', description: 'More reactive element replaces less reactive one.', example: 'Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s).'},
      {name: 'Double Displacement / Precip.', description: 'Two aqueous salts swap ions yielding solid precipitate.', example: 'AgNO₃(aq) + NaCl(aq) → AgCl(s)↓ + NaNO₃(aq).'},
    ],
    characteristics: [
      'Both atoms AND net electrical charge must balance on both sides of any ionic equation.',
      'All neutralization reactions between strong acids and alkalis share the EXACT same net ionic equation: H⁺ + OH⁻ → H₂O.',
      'Fractional coefficients (like ½O₂) may help temporarily—always clear fractions to lowest whole integers.',
    ],
    advantages: [
      'Limiting-reactant calculations save Nigerian factories millions in raw feedstocks and minimize hazardous waste.',
    ],
    disadvantages: [
      'Ignoring stoichiometry causes incomplete burning (toxic CO instead of CO₂) or dangerous runaway excess reagents.',
    ],
    table: {
      title: 'Quick Reference: Common Reaction Types & Net Ionic Forms',
      headers: ['Reaction Type', 'Example Full Equation', 'Net Ionic Essence'],
      rows: [
        ['Neutralization', 'HCl + NaOH → NaCl + H₂O', 'H⁺(aq) + OH⁻(aq) → H₂O(l)'],
        ['Silver Chloride Precip.', 'AgNO₃ + NaCl → AgCl↓ + NaNO₃', 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)'],
        ['Barium Sulphate Precip.', 'BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl', 'Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)'],
        ['Zinc + Acid', 'Zn + 2HCl → ZnCl₂ + H₂↑', 'Zn(s) + 2H⁺(aq) → Zn²⁺(aq) + H₂(g)'],
      ],
    },
    diagram: {
      title: 'Balancing Logic: Iron + Oxygen → Iron(III) Oxide',
      ascii:
        '  Unbalanced:   Fe  +  O₂   -->  Fe₂O₃    (O: 2 vs 3 -> LCM = 6!)\n' +
        '  Balance O:    Fe  + 3O₂   --> 2Fe₂O₃    (O: 6 vs 6!)\n' +
        '  Balance Fe:  4Fe  + 3O₂   --> 2Fe₂O₃    (Fe: 4 vs 4, O: 6 vs 6  ✓)',
      description: 'Find the least common multiple (6) for oxygen first, then adjust the uncombined metal coefficient.',
    },
    workedExamples: [
      {
        problem: 'In a lab, 10 g of CaCO₃ heated strongly yields 4.76 g of CaO. Calculate the percentage yield of CaO (Ca=40, C=12, O=16).',
        steps: [
          'Equation: CaCO₃ → CaO + CO₂ (1 : 1).',
          'M(CaCO₃) = 100 g/mol; M(CaO) = 56 g/mol.',
          'Theoretical yield of CaO from 10 g CaCO₃ = (10 ÷ 100) × 56 = 5.60 g.',
          '% Yield = (4.76 ÷ 5.60) × 100% = 85.0%.',
        ],
        answer: 'Percentage yield = 85.0%.',
      },
      {
        problem: 'Identify the limiting reactant when 2.0 mol of H₂ reacts with 2.0 mol of O₂: 2H₂ + O₂ → 2H₂O.',
        steps: [
          'Divide moles by coefficient: H₂ → 2.0 ÷ 2 = 1.0 | O₂ → 2.0 ÷ 1 = 2.0.',
          'Smaller ratio = H₂ (1.0) → H₂ is limiting; O₂ has 1.0 mol left in excess!',
        ],
        answer: 'Limiting reactant = H₂ (forms 2.0 mol H₂O; 1.0 mol O₂ remains unreacted).',
      },
    ],
    keyPoints: [
      'Balance by adjusting front COEFFICIENTS only—NEVER subscripts!',
      'State symbols: (s), (l), (g), (aq).',
      'Cancel aqueous spectator ions to reveal the clean net ionic equation.',
      'Limiting reactant = SMALLEST (moles ÷ coefficient) ratio.',
      '% Yield = (Actual ÷ Theoretical) × 100%.',
    ],
    topicSummary:
      'Balanced equations enforce conservation of mass and charge across synthesis, decomposition, displacement, and precipitation reactions. Net ionic forms, limiting-reagent ratios, and percentage yield measure real chemical efficiency accurately.',
    practiceQuestions: [
      {question: 'Balance cleanly with state symbols: Fe₂O₃(s) + CO(g) → Fe(s) + CO₂(g).', answer: 'Fe₂O₃(s) + 3CO(g) → 2Fe(s) + 3CO₂(g).'},
      {question: 'Write the net ionic equation for aqueous BaCl₂ reacting with aqueous Na₂SO₄, naming spectator ions.', answer: 'Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s). Spectator ions: Na⁺ and Cl⁻.'},
      {question: 'Why must you NEVER alter subscripts inside chemical formulas when balancing an equation?', answer: 'Changing subscripts creates completely different chemical substances (e.g. turning harmless H₂O into toxic H₂O₂).'},
      {question: 'If 4 mol of N₂ reacts with 6 mol of H₂ (N₂ + 3H₂ → 2NH₃), which gas is limiting and how many moles of NH₃ form?', answer: 'N₂: 4÷1=4; H₂: 6÷3=2 → H₂ is limiting! 6 mol H₂ yields 4 mol NH₃ (2 mol N₂ left excess).'},
      {question: 'Give three practical reasons why laboratory percentage yields rarely reach 100%.', answer: 'Product left on filter paper/beakers, competing side reactions, incomplete reversible reactions, or impure starting chemicals.'},
      {question: 'A theoretical calculation expects 20 g of CuSO₄ crystals, but a student weighs 16.4 g. Find percentage yield.', answer: '(16.4 ÷ 20) × 100% = 82.0%.'},
    ],
  },
];
