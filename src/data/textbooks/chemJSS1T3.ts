import type {LessonTopic} from '../../types';

export const CHEM_JSS1_T3_TOPICS: LessonTopic[] = [
  {
    id: 'jss1-chemistry-t3-s1',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 1,
    title: 'Acids Around Us (Organic/Mineral)',
    summary: 'Exploring organic natural acids (citric, acetic, lactic) and laboratory mineral acids (HCl, H₂SO₄, HNO₃), properties, safety, and reactions.',
    readMinutes: 12,
    notes: [
      'Acids taste **sour** (never taste lab acids!), turn **BLUE litmus paper RED**, and release **`H⁺` ions** in water!',
      'Safe lab dilution rule: **add ACID slowly to WATER** — never water to acid!',
    ],
    introduction:
      'The tangy zing of **unripe lime, sour vinegar, yoghurt, and car batteries** all come from one fascinating family of substances: **acids**!',
    definitions: [
      {term: 'Acid', meaning: 'Substance that dissolves in water to produce **hydrogen ions (`H⁺`)** and turns **blue litmus red**.'},
      {term: 'Organic Acid', meaning: 'Weak naturally occurring acid found in plants and animals (**citric, ethanoic, lactic, ascorbic**).'},
      {term: 'Mineral (Inorganic) Acid', meaning: 'Strong laboratory/industrial acid (**`HCl`, `H₂SO₄`, `HNO₃`**) — corrosive!'},
    ],
    formulas: [
      {label: 'Classic Acid Reactions Trio', expression: 'Acid + Metal → Salt + H₂↑  |  Acid + Base → Salt + H₂O  |  Acid + Carbonate → Salt + H₂O + CO₂↑', notes: 'Hydrogen gas (`H₂`) pops sharply with a lighted splint!'},
    ],
    sections: [
      {
        heading: 'Three Major Laboratory Mineral Acids',
        paragraphs: [
          '1. **Hydrochloric acid (`HCl`)**: also inside your **stomach** killing germs! 2. **Sulphuric acid (`H₂SO₄`)**: **car batteries** & fertiliser plants. 3. **Nitric acid (`HNO₃`)**: fertiliser & explosive manufacture.',
        ],
      },
    ],
    typesList: [
      {name: 'Organic Acids (Weak)', description: 'Natural food acids, safe in diet.', example: 'Lemon (citric), vinegar (ethanoic), yoghurt (lactic).'},
      {name: 'Mineral Acids (Strong)', description: 'Corrosive lab/industrial acids.', example: 'HCl, H₂SO₄, HNO₃.'},
    ],
    characteristics: [
      'Turn **blue litmus red** (`pH < 7`).',
      'React with reactive metals (Zn, Mg, Fe) to fizz **hydrogen gas (`H₂`)**.',
      'Concentrated acids hold tiny water; dilute acids hold lots of water.',
    ],
    advantages: [
      'Essential for digestion, vitamin C immunity, batteries, and fertiliser manufacture.',
    ],
    disadvantages: [
      'Corrosive strong acids burn skin, blind eyes, and damage clothing permanently.',
    ],
    table: {
      title: 'Common Organic Acids & Natural Sources',
      headers: ['Organic Acid', 'Natural Source'],
      rows: [
        ['Citric acid', 'Oranges, lemons, limes'],
        ['Ethanoic (acetic) acid', 'Vinegar'],
        ['Lactic acid', 'Sour milk, yoghurt'],
        ['Ascorbic acid (Vit C)', 'Guava, pawpaw, mango'],
        ['Tartaric acid', 'Tamarind, grapes'],
      ],
    },
    diagram: {
      title: 'Acid + Metal Gas Pop Test',
      ascii: '  [Zn + dilute HCl] ===fizz===> H2 gas  --(lighted splint)-->  "POP!"',
      description: 'Fizzing hydrogen gas confirms an acid reacting with a reactive metal.',
    },
    workedExamples: [
      {
        problem: 'Give **two safety rules** when handling dilute or concentrated `H₂SO₄` inside a JSS1 lab.',
        steps: [
          'Wear **safety goggles** and never taste or touch with bare fingers.',
          'When diluting, **pour acid slowly into cold water** while stirring — never water into acid!',
        ],
        answer: 'Wear goggles/coat; always add acid slowly to water (never water to acid).',
      },
    ],
    keyPoints: [
      'Acids turn **blue litmus red** (`pH < 7`) and give `H⁺` ions in water.',
      'Organic acids occur naturally in food; mineral acids (`HCl, H₂SO₄, HNO₃`) are strong & corrosive.',
      'Acid + Carbonate → Salt + Water + `CO₂` (turns limewater milky).',
      'Always add acid → water slowly during dilution.',
    ],
    topicSummary: 'From citrus fruits to stomach juice and batteries, acids turn blue litmus red and drive classic fizzing reactions.',
    practiceQuestions: [
      {question: 'Name the three common strong mineral acids used in school laboratories.', answer: 'Hydrochloric acid (HCl), sulphuric acid (H₂SO₄), and nitric acid (HNO₃).'},
      {question: 'Match each organic acid to a food source: citric, lactic, ethanoic.', answer: 'Citric: lemon/orange. Lactic: yoghurt/sour milk. Ethanoic: vinegar.'},
      {question: 'What colour does blue litmus paper turn when dipped in lemon juice?', answer: 'Red.'},
      {question: 'Name the gas released when dilute HCl reacts with (a) zinc metal, (b) limestone (CaCO₃).', answer: '(a) Hydrogen (H₂). (b) Carbon dioxide (CO₂).'},
      {question: 'Why must you NEVER taste unknown laboratory solutions to check if they are acids?', answer: 'Many laboratory acids are dangerously corrosive or poisonous and cause severe internal burns.'},
      {question: 'State the golden rule for safely diluting concentrated sulphuric acid.', answer: 'Slowly add the concentrated acid into a large volume of cold water while stirring — never pour water into acid.'},
    ],
  },
  {
    id: 'jss1-chemistry-t3-s2',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 2,
    title: 'Bases & Alkalis Around Us',
    summary: 'Distinguishing insoluble bases from soluble alkalis (`NaOH, KOH, Ca(OH)₂, NH₃`), slippery feel, litmus colour, and everyday Nigerian household uses.',
    readMinutes: 11,
    notes: [
      '**Every alkali is a base**, yet **NOT every base is an alkali** (an **alkali is a water-SOLUBLE base**)!',
      'Alkalis feel **soapy/slippery**, release **`OH⁻` ions**, and turn **RED litmus paper BLUE**!',
    ],
    introduction:
      'Bar soap, toothpaste, baking soda, wood-ash filtrate, and stomach antacid tablets all belong to the **base & alkali family** — the exact chemical opposites of acids!',
    definitions: [
      {term: 'Base', meaning: 'Metal oxide or hydroxide that **neutralises an acid** to form **salt and water only** (`CuO, MgO, NaOH`).'},
      {term: 'Alkali', meaning: 'A **base that DISSOLVES in water** releasing hydroxide ions (**`OH⁻`**) (`NaOH, KOH, Ca(OH)₂, NH₃(aq)`).'},
    ],
    formulas: [
      {label: 'Four Common Alkalis', expression: 'NaOH (caustic soda)  |  KOH (caustic potash)  |  Ca(OH)₂ (limewater)  |  NH₃(aq) (ammonia)', notes: 'Notice `CuO` and `Fe₂O₃` are **insoluble bases** — NOT alkalis!'},
    ],
    sections: [
      {
        heading: 'Household Uses of Bases & Alkalis',
        paragraphs: [
          '1. **`NaOH` (caustic soda)**: hard bar soap & drain cleaner. 2. **`KOH`**: soft/liquid soap. 3. **`Mg(OH)₂` (milk of magnesia)**: neutralises excess stomach acid! 4. **`Ca(OH)₂` (slaked lime)**: reduces acidic farm soil (*liming*) & whitewash.',
        ],
      },
    ],
    typesList: [
      {name: 'Strong Alkalis', description: 'Corrosive soluble bases (`NaOH, KOH`).', example: 'Soap making (handle carefully!).'},
      {name: 'Weak Alkalis', description: 'Gentle soluble/antacid bases (`NH₃, NaHCO₃, Mg(OH)₂`).', example: 'Toothpaste, window cleaner, antacids.'},
    ],
    characteristics: [
      'Turn **red litmus paper BLUE** (`pH > 7`).',
      'Feel **soapy/slippery** (strong `NaOH` damages skin!).',
      'Taste bitter (check safely via toothpaste/antacid only, never lab chemicals!).',
    ],
    advantages: [
      'Essential for making soap, treating acidic soil, relieving indigestion, and cleaning grease.',
    ],
    disadvantages: [
      'Strong caustic soda (`NaOH`) causes severe blinding eye and skin burns if mishandled.',
    ],
    table: {
      title: 'Acids vs Alkalis Side-by-Side',
      headers: ['Property', 'Acids', 'Alkalis (Soluble Bases)'],
      rows: [
        ['Litmus Change', 'Blue → RED', 'Red → BLUE'],
        ['Ion in Water', 'H⁺', 'OH⁻'],
        ['pH Range', 'Below 7 (0–6.9)', 'Above 7 (7.1–14)'],
        ['Example', 'Lemon, HCl, H₂SO₄', 'Soap, NaOH, Ca(OH)₂'],
      ],
    },
    diagram: {
      title: 'Venn Relationship: Bases vs Alkalis',
      ascii: '  [ ALL BASES (CuO, MgO, ZnO...)  ( ( ALKALIS: NaOH, KOH, NH3 ) ) ]',
      description: 'Alkalis sit completely inside the bigger Base circle — soluble bases only!',
    },
    workedExamples: [
      {
        problem: 'Explain why **`CuO` (copper(II) oxide)** is called a **base** but **NOT an alkali**, whereas **`NaOH`** is both.',
        steps: [
          'Both `CuO` and `NaOH` neutralise acids into salt + water → **both are bases**.',
          'Only **`NaOH` dissolves in water** releasing `OH⁻` → **alkali**! `CuO` is insoluble in water.',
        ],
        answer: 'Both neutralise acids (bases), but only soluble NaOH forms an alkali in water.',
      },
    ],
    keyPoints: [
      'Alkalis = water-soluble bases releasing `OH⁻` ions.',
      'Turn **red litmus BLUE** (`pH > 7`).',
      '`NaOH` makes hard soap; `Mg(OH)₂` relieves acid indigestion; `Ca(OH)₂` limes acidic soil.',
      'All alkalis are bases, but insoluble oxides (`CuO`) are bases only.',
    ],
    topicSummary: 'Bases and water-soluble alkalis neutralise acids, power soap and farming lime, and turn red litmus blue.',
    practiceQuestions: [
      {question: 'State the exact difference between a base and an alkali.', answer: 'A base neutralises acids to form salt + water; an alkali is a water-soluble base producing OH⁻ ions.'},
      {question: 'Give three examples of common alkalis and one insoluble base.', answer: 'Alkalis: NaOH, KOH, Ca(OH)₂, NH₃(aq). Insoluble base: CuO or MgO.'},
      {question: 'What colour does red litmus paper turn inside soapy water?', answer: 'Blue.'},
      {question: 'Why do farmers sprinkle slaked lime (Ca(OH)₂) onto overly acidic soil?', answer: 'To neutralise excess soil acidity so crops absorb nutrients and grow better.'},
      {question: 'Which mild base is used in antacid tablets to soothe stomach heartburn?', answer: 'Magnesium hydroxide (milk of magnesia) or sodium hydrogencarbonate.'},
      {question: 'Which chemical alkali reacts with palm oil to produce hard bar soap?', answer: 'Sodium hydroxide (NaOH / caustic soda).'},
    ],
  },
  {
    id: 'jss1-chemistry-t3-s3',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 3,
    title: 'Indicators & Simple pH Scale',
    summary: 'Using litmus, phenolphthalein, methyl orange, and universal indicator across the 0–14 pH scale (acid < 7, neutral = 7, alkali > 7).',
    readMinutes: 12,
    notes: [
      'pH Scale **`0 → 14`**: **`0–6` = Acidic** (red/orange/yellow) | **`7` = Neutral** (green!) | **`8–14` = Alkaline** (blue/indigo/purple)!',
      'Memorise **Universal Indicator rainbow**: **Strong Acid = RED → Neutral = GREEN → Strong Alkali = VIOLET/PURPLE**!',
    ],
    introduction:
      'Pure water, strong acid, and caustic soda all look identical — **clear colourless liquids**! **Indicators** act as safe colour-changing detectives instantly revealing whether a liquid is **acidic, neutral, or alkaline** and *how strong* it is!',
    definitions: [
      {term: 'Indicator', meaning: 'Dye (natural or synthetic) changing **distinct colour** in acidic vs alkaline solutions (*litmus, hibiscus/red cabbage, methyl orange, phenolphthalein*).'},
      {term: 'pH Scale', meaning: 'Numbered **0 to 14** scale measuring acidity/alkalinity strength.'},
      {term: 'Universal Indicator', meaning: 'Mixed dye giving a full **rainbow of colours** indicating **exact pH strength**, not just acid vs base.'},
    ],
    formulas: [
      {label: 'pH Zones Map', expression: 'pH 0–2 Strong Acid | pH 3–6 Weak Acid | pH 7 NEUTRAL | pH 8–11 Weak Alkali | pH 12–14 Strong Alkali', notes: 'Lower pH = **STRONGER acid**! Higher pH = **STRONGER alkali**!'},
    ],
    sections: [
      {
        heading: 'Natural Indicators You Can Make at Home',
        paragraphs: [
          'Crushed **hibiscus (*zobo*) petals** or **red cabbage juice** change bright red/pink in lemon juice (acid) and bluish-green in soapy water (alkali)!',
        ],
      },
    ],
    typesList: [
      {name: 'Litmus (Lichen Dye)', description: 'Acid = Red; Alkali = Blue (no strength shown!).', example: 'Red/blue paper strips.'},
      {name: 'Methyl Orange', description: 'Acid = Red/Orange; Alkali = Yellow.', example: 'Lab titrations.'},
      {name: 'Phenolphthalein', description: 'Acid/Neutral = Colourless; Alkali = Bright Pink!', example: 'Strong base checks.'},
    ],
    characteristics: [
      'Pure distilled water sits right at **`pH 7` (neutral, green)**.',
      'Litmus stays purple/unchanged in neutral salt or pure water.',
      'Electronic **pH meters** give exact digital readings (e.g., `pH 6.42`).',
    ],
    advantages: [
      'Universal indicator measures exact acidity strength swiftly without tasting anything.',
    ],
    disadvantages: [
      'Coloured liquids (like dark tea or palm oil) hide subtle indicator shifts — use a digital pH probe!',
    ],
    table: {
      title: 'Common Indicator Colour Reference',
      headers: ['Indicator', 'Acidic (<7)', 'Neutral (7)', 'Alkaline (>7)'],
      rows: [
        ['Litmus', 'Red', 'Purple / unchanged', 'Blue'],
        ['Methyl Orange', 'Red / Pink', 'Orange', 'Yellow'],
        ['Phenolphthalein', 'Colourless', 'Colourless', 'Pink'],
        ['Universal Ind.', 'Red / Orange / Yellow', 'Green', 'Blue / Violet'],
      ],
    },
    diagram: {
      title: 'The 0–14 pH Rainbow Scale',
      ascii: '  [0  1  2  3  4  5  6]  [ 7 ]  [8  9  10  11  12  13  14]\n   RED  ORANGE  YELLOW   GREEN   BLUE   INDIGO   PURPLE\n   <--- Stronger Acid    Neut.   Stronger Alkali --->',
      description: 'Stomach acid sits near pH 1–2; pure water at pH 7; caustic soda near pH 13–14.',
    },
    workedExamples: [
      {
        problem: 'Match these four solutions to their likely pH: *(a) Pure water, (b) Battery acid (`H₂SO₄`), (c) Soapy water, (d) Drain cleaner (`NaOH`)* from `{1, 7, 9, 13}`.',
        steps: [
          'Strongest acid (battery) → lowest **`1`**.',
          'Neutral (pure water) → **`7`**.',
          'Mild soap (weak alkali) → **`9`**.',
          'Strong caustic drain cleaner → highest **`13`**.',
        ],
        answer: '(a) 7, (b) 1, (c) 9, (d) 13.',
      },
    ],
    keyPoints: [
      'pH `< 7` acid, `= 7` neutral, `> 7` alkali.',
      'Lower pH means **stronger** acid; higher pH means **stronger** alkali.',
      'Universal indicator measures exact **strength** via green/red/purple rainbow.',
      'Phenolphthalein is colourless in acid and bright pink in alkali.',
    ],
    topicSummary: 'Indicators and the 0–14 pH scale safely measure exact acidity, neutrality, and alkalinity.',
    practiceQuestions: [
      {question: 'State the pH range for acidic, neutral, and alkaline solutions.', answer: 'Acidic: 0 to <7. Neutral: exactly 7. Alkaline: >7 to 14.'},
      {question: 'Explain why Universal Indicator is more informative than plain litmus paper.', answer: 'Litmus only tells acid vs alkali; Universal Indicator shows exact pH strength via a full rainbow of colours.'},
      {question: 'Give the colour of phenolphthalein in (a) dilute HCl, (b) aqueous NaOH.', answer: '(a) Colourless. (b) Bright pink.'},
      {question: 'Which is MORE strongly acidic: lemon juice (pH 2) or orange juice (pH 4)?', answer: 'Lemon juice (pH 2 — lower number means stronger acid).'},
      {question: 'Name one plant pigment you can crush to make a natural home indicator.', answer: 'Hibiscus (zobo) petals or red cabbage leaves.'},
      {question: 'What colour does Universal Indicator turn in pure distilled water?', answer: 'Green (pH 7).'},
    ],
  },
  {
    id: 'jss1-chemistry-t3-s4',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 4,
    title: 'Neutralization & Salts Intro',
    summary: 'Combining acids and bases to form neutral salts + water, everyday neutralisation examples, and naming simple salts (`-chloride, -sulphate, -nitrate`).',
    readMinutes: 11,
    notes: [
      '**Golden Equation**: **`Acid + Base → Salt + Water`** (neutralises sharp pH toward `7`!)!',
      'Salt second name matches the acid: **`HCl → chloride`**, **`H₂SO₄ → sulphate`**, **`HNO₃ → nitrate`**!',
    ],
    introduction:
      'Mix **corrosive hydrochloric acid** and **burning sodium hydroxide** in exact balance — and watch them cancel out completely into **harmless table salt (`NaCl`) and pure water (`H₂O`)**! That magic cancellation is **neutralisation**.',
    definitions: [
      {term: 'Neutralisation', meaning: 'Chemical reaction where an **acid and base cancel each other** forming **salt + water** (`H⁺ + OH⁻ → H₂O`).'},
      {term: 'Salt', meaning: 'Ionic compound formed when the **hydrogen of an acid is replaced by a metal** (or `NH₄⁺`).'},
    ],
    formulas: [
      {label: 'Classic Neutralisation Example', expression: 'HCl(aq) + NaOH(aq)  →  NaCl(aq) + H₂O(l)   + Heat (exothermic!)', notes: 'Always verify the **solution feels slightly warmer** (heat released!).'},
    ],
    sections: [
      {
        heading: 'Four Everyday Neutralisation Helpers',
        paragraphs: [
          '1. **Toothpaste (mild alkali)** cancels **mouth bacteria acid** preventing cavities. 2. **Antacids (`Mg(OH)₂`)** soothe **excess stomach HCl**. 3. **Liming (`Ca(OH)₂`)** balances **acidic soil**. 4. **Baking soda paste** calms acidic **bee stings** (vinegar calms alkaline **wasp stings**!).',
        ],
      },
    ],
    typesList: [
      {name: 'Chloride Salts', description: 'Formed from hydrochloric acid (`HCl`).', example: 'NaCl, ZnCl₂, CaCl₂.'},
      {name: 'Sulphate Salts', description: 'Formed from sulphuric acid (`H₂SO₄`).', example: 'CuSO₄, MgSO₄.'},
      {name: 'Nitrate Salts', description: 'Formed from nitric acid (`HNO₃`).', example: 'KNO₃, NaNO₃.'},
    ],
    characteristics: [
      'First part of salt name comes from the **metal/base**; second part comes from the **acid**.',
      'Neutralisation reactions release gentle heat (**exothermic**).',
      'Equal strong acid + strong base yields **neutral `pH 7`**!',
    ],
    advantages: [
      'Safely treats acidic industrial waste before release into Nigerian rivers.',
    ],
    disadvantages: [
      'Adding too much alkali flips acidic soil/waste excessively alkaline instead of neutral.',
    ],
    table: {
      title: 'Naming Salts From Acid + Base Pairs',
      headers: ['Base / Metal', 'Acid Used', 'Salt Formed'],
      rows: [
        ['Sodium hydroxide', 'Hydrochloric (HCl)', 'Sodium chloride (NaCl)'],
        ['Potassium hydroxide', 'Nitric (HNO₃)', 'Potassium nitrate (KNO₃)'],
        ['Magnesium oxide', 'Sulphuric (H₂SO₄)', 'Magnesium sulphate (MgSO₄)'],
      ],
    },
    diagram: {
      title: 'Cancelling Acid & Alkali Toward pH 7',
      ascii: '  [H+ Acid (pH 1)]  +  [OH- Alkali (pH 13)]  ===>  [Salt + H2O (pH 7 Neutral!)]',
      description: 'Hydrogen ions and hydroxide ions unite into harmless water molecules.',
    },
    workedExamples: [
      {
        problem: 'Name the salt formed when **calcium hydroxide (`Ca(OH)₂`)** neutralises **sulphuric acid (`H₂SO₄`)** and write the word equation.',
        steps: [
          'Metal from base = **Calcium**.',
          'Acid `H₂SO₄` → **sulphate**.',
          'Add `+ water` cleanly.',
        ],
        answer: 'Calcium hydroxide + Sulphuric acid → Calcium sulphate + Water.',
      },
    ],
    keyPoints: [
      'Neutralisation: `Acid + Base → Salt + Water` (exothermic).',
      '`HCl → chloride`, `H₂SO₄ → sulphate`, `HNO₃ → nitrate`.',
      'Toothpaste, antacids, soil liming, and sting pastes apply neutralisation daily.',
      'Exact strong acid + strong base lands right at `pH 7`.',
    ],
    topicSummary: 'Neutralisation turns opposing acids and bases into useful everyday salts and pure harmless water.',
    practiceQuestions: [
      {question: 'Write the general word equation for neutralisation.', answer: 'Acid + Base → Salt + Water.'},
      {question: 'Name the salt produced by reacting potassium hydroxide with hydrochloric acid.', answer: 'Potassium chloride (KCl).'},
      {question: 'Which acid must be used to prepare copper(II) sulphate from copper(II) oxide?', answer: 'Dilute sulphuric acid (H₂SO₄).'},
      {question: 'Explain why brushing with alkaline toothpaste protects teeth after sweet meals.', answer: 'It neutralises the decay-causing acids made by mouth bacteria.'},
      {question: 'A bee sting is acidic. Which safe kitchen substance helps soothe it?', answer: 'A mild alkali such as baking soda (NaHCO₃) paste.'},
      {question: 'State whether the temperature rises or falls during an acid–alkali neutralisation.', answer: 'It rises (exothermic reaction releasing heat).'},
    ],
  },
  {
    id: 'jss1-chemistry-t3-s5',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 5,
    title: 'Metals vs Non-Metals Properties',
    summary: 'Comparing physical properties of metals (lustre, malleability, ductility, conductivity) vs non-metals (brittle, dull, insulators) and uses.',
    readMinutes: 11,
    notes: [
      '**Metals** = shiny, hard, **malleable** (hammer into sheets), **ductile** (pull into wires), **conduct heat & electricity**!',
      'Famous exceptions: **Mercury (`Hg`)** = liquid metal; **Graphite (Carbon)** = conducting non-metal!',
    ],
    introduction:
      'Why are electric cables made of **copper**, cooking pots of **aluminium**, yet saucepan handles wrapped in **plastic or wood**? Contrasting **metals vs non-metals** matches every material to its perfect engineering job!',
    definitions: [
      {term: 'Malleable', meaning: 'Can be hammered or rolled smoothly into **thin flat sheets** without cracking (*aluminium foil, iron sheets*).'},
      {term: 'Ductile', meaning: 'Can be stretched cleanly into **long thin wires** (*copper electrical cables*).'},
      {term: 'Sonorous', meaning: 'Produces a clear **ringing sound** when struck (*school bell, bronze gongs*).'},
      {term: 'Lustrous', meaning: 'Displays a **shiny reflective surface** when freshly cut or polished (*gold, silver*).'},
    ],
    formulas: [
      {label: 'Famous Exceptions Pair', expression: 'Mercury (Hg) = Liquid Metal   |   Bromine (Br₂) = Liquid Non-Metal   |   Graphite = Conducting Non-Metal', notes: 'Teachers LOVE testing these three exceptions on exams!'},
    ],
    sections: [
      {
        heading: 'Matching Metal Properties to Nigerian Uses',
        paragraphs: [
          '**Copper**: ductile + top conductor → **wiring**. **Aluminium**: lightweight + malleable + heat conductor → **pots & roofing sheets**. **Gold/Silver**: shiny + non-corroding → **jewellery**. **Iron/Steel**: super strong → **bridges & rods**.',
        ],
      },
    ],
    typesList: [
      {name: 'Metals', description: 'Left & centre of Periodic Table (~80% of elements!).', example: 'Fe, Cu, Al, Zn, Au, Na.'},
      {name: 'Non-Metals', description: 'Upper right of Periodic Table.', example: 'O, N, C, S, Cl, P, I.'},
    ],
    characteristics: [
      'Solid non-metals (*sulphur, chalk/carbon*) are **brittle** — they shatter when hammered!',
      'Metals generally have **high melting points and densities** (except light soft `Na, K`).',
      'Non-metals make great **thermal/electrical insulators** (keeping pot handles cool!).',
    ],
    advantages: [
      'Metals build strong infrastructure, grids, and machinery; non-metals sustain breathing (`O₂`) and insulation.',
    ],
    disadvantages: [
      'Some reactive metals rust/corrode quickly unless painted or alloyed.',
    ],
    table: {
      title: 'Metals vs Non-Metals Physical Comparison',
      headers: ['Property', 'Metals', 'Non-Metals'],
      rows: [
        ['Appearance', 'Shiny (lustrous)', 'Dull (mostly)'],
        ['Heat & Electricity', 'Good conductors', 'Poor (except graphite)'],
        ['Hammer Test', 'Malleable (bends flat)', 'Brittle (shatters)'],
        ['Wire Test', 'Ductile (draws wires)', 'Non-ductile'],
        ['Sound When Struck', 'Sonorous (rings)', 'Dull thud'],
        ['State at Room Temp', 'Solid (except Hg)', 'Solid, liquid (Br₂), or gas'],
      ],
    },
    diagram: {
      title: 'Malleable vs Brittle Response to Hammering',
      ascii: '  [Metal Sheet]  --(hammer)-->  [=== Thinner Flat Sheet ===] (Malleable!)\n  [Non-Metal]    --(hammer)-->  [ *  *  *  * ]               (Brittle shatter!)',
      description: 'Sliding metallic layers flex smoothly; rigid non-metal bonds snap apart.',
    },
    workedExamples: [
      {
        problem: 'Explain why **aluminium** is ideal for cooking pots while **wood/plastic** fits the handles.',
        steps: [
          '**Aluminium (metal)** is an excellent **heat conductor**, lightweight, malleable, and resists rust.',
          '**Plastic/wood (non-metal insulators)** block heat transfer so hands **never burn**!',
        ],
        answer: 'Aluminium conducts heat quickly to cook food; plastic/wood insulates hands safely from heat.',
      },
    ],
    keyPoints: [
      'Metals = lustrous, malleable, ductile, sonorous, conductive.',
      'Non-metals = dull, brittle, poor conductors/insulators.',
      'Exceptions: Mercury (liquid metal), Bromine (liquid non-metal), Graphite (conductor).',
      'Always match physical property to practical everyday use.',
    ],
    topicSummary: 'Contrasting metallic conductivity and malleability against non-metallic insulation drives smart engineering choices.',
    practiceQuestions: [
      {question: 'Define the terms "malleable" and "ductile" with one metal example each.', answer: 'Malleable: hammered into thin sheets (aluminium/gold). Ductile: drawn into thin wires (copper).'},
      {question: 'State four physical differences between metals and non-metals.', answer: 'Lustre (shiny vs dull), conductivity (good vs poor), hammer test (malleable vs brittle), sound (sonorous vs dull).'},
      {question: 'Name one metal that is liquid at room temperature and one non-metal that conducts electricity.', answer: 'Liquid metal: Mercury (Hg). Conducting non-metal: Graphite (carbon).'},
      {question: 'Why is copper preferred over iron for household electrical wiring?', answer: 'Copper is a much better electrical conductor, very ductile, and resists rusting.'},
      {question: 'Which physical property explains why school bells are made of brass/iron instead of plastic?', answer: 'Sonorousness (metals ring clearly when struck).'},
      {question: 'Give three examples of gaseous non-metals at room temperature.', answer: 'Oxygen (O₂), nitrogen (N₂), hydrogen (H₂), chlorine (Cl₂), helium (He).'},
    ],
  },
  {
    id: 'jss1-chemistry-t3-s6',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 6,
    title: 'Rusting & Corrosion Prevention',
    summary: 'Proving both oxygen and water are required for iron rusting, plus practical barriers (paint, oil/grease, galvanising, tinning, alloying).',
    readMinutes: 11,
    notes: [
      'Rusting requires **BOTH `OXYGEN` AND `WATER` (moisture)**! Remove **either ONE** and rusting stops **100%**!',
      '**Salt** speeds rusting dramatically (why cars rust fast near Lagos ocean air!).',
    ],
    introduction:
      'Leave an iron nail outside in the rain for a week and it flakes bright **reddish-brown rust**! Understanding the **two exact ingredients of rusting** lets engineers protect bridges, roofing sheets, bicycles, and cars for decades.',
    definitions: [
      {term: 'Rusting', meaning: 'Slow chemical corrosion specific to **iron and steel** forming flaky **hydrated iron(III) oxide (`Fe₂O₃·xH₂O`)**.'},
      {term: 'Galvanising', meaning: 'Coating iron/steel cleanly with a protective layer of **zinc** (*corrugated roofing sheets!*).'},
      {term: 'Alloying', meaning: 'Mixing iron with chromium & nickel to create rust-proof **stainless steel**.'},
    ],
    formulas: [
      {label: 'Rusting Word Equation', expression: 'Iron  +  Oxygen  +  Water  →  Hydrated Iron(III) Oxide (Rust)', notes: 'Always reserve the word **"rusting"** strictly for **iron/steel** (other metals *corrode*!).'},
    ],
    sections: [
      {
        heading: 'Classic 3-Test-Tube Rust Proof',
        paragraphs: [
          'Tube A (**air + tap water**) → **RUSTS heavily!** Tube B (**boiled water + oil layer, NO air!**) → **ZERO rust!** Tube C (**dry air + CaCl₂ drying agent, NO water!**) → **ZERO rust!** Proves **both** are essential!',
        ],
      },
    ],
    typesList: [
      {name: 'Painting / Oiling / Greasing', description: 'Blocks both air & water cheaply.', example: 'Gates, bicycle chains, engines.'},
      {name: 'Galvanising (Zinc Coat)', description: 'Protects even when scratched (*sacrificial!*).', example: 'Zinc roofing sheets, buckets.'},
      {name: 'Tin Plating / Electroplating', description: 'Food-safe shiny barrier.', example: 'Tin milk/tomato cans.'},
    ],
    characteristics: [
      'Rust is **soft, porous, and flaky** — it peels away letting fresh iron underneath rot completely!',
      'Aluminium forms a **tight invisible oxide coat** protecting it naturally (why pots last decades!).',
      'Sea salt (`NaCl`) acts as an electrolyte accelerating rusting swiftly.',
    ],
    advantages: [
      'Simple paint or grease maintenance saves billions in bridge and vehicle replacements.',
    ],
    disadvantages: [
      'Unprotected rust weakens iron roofs, car frames, and bridges dangerously.',
    ],
    table: {
      title: '3-Tube Rust Experiment Evidence',
      headers: ['Test Tube', 'Air (O₂)?', 'Water?', 'Result After 1 Week'],
      rows: [
        ['A (Open tap water)', 'YES', 'YES', 'Heavy reddish-brown rust'],
        ['B (Boiled water + oil)', 'NO (sealed out)', 'YES', 'NO rust'],
        ['C (Dry air + CaCl₂)', 'YES', 'NO (dried out)', 'NO rust'],
      ],
    },
    diagram: {
      title: 'Protective Barrier Coating Concept',
      ascii: '   Air (O2) & Water  ---x--->  [ PAINT / ZINC / OIL ]  |  [ IRON ]  (Safe!)',
      description: 'Blocking either oxygen or moisture breaks the rusting triangle completely.',
    },
    workedExamples: [
      {
        problem: 'Explain why a **bicycle chain** is **oiled** rather than painted to stop rusting.',
        steps: [
          'Painting a moving chain cracks and peels off immediately during pedalling.',
          '**Oil/grease** both **blocks moisture/air (stops rust)** AND **reduces friction** smoothly!',
        ],
        answer: 'Oil stays flexible on moving joints, stopping both rust and mechanical friction simultaneously.',
      },
    ],
    keyPoints: [
      'Rusting requires **iron + oxygen + water**.',
      'Saltwater speeds rusting heavily near coastlines.',
      'Prevent by painting, oiling/greasing, plastic coating, galvanising (zinc), tinning, or stainless steel.',
      'Rust is flaky and lets deeper iron continue rotting.',
    ],
    topicSummary: 'Removing either oxygen or moisture halts iron rusting, shielding bridges, roofs, tools, and vehicles.',
    practiceQuestions: [
      {question: 'Name the two essential substances required for iron nails to rust.', answer: 'Oxygen (air) and water (moisture).'},
      {question: 'Give the chemical name of reddish-brown rust.', answer: 'Hydrated iron(III) oxide.'},
      {question: 'Why is boiled water topped with a layer of oil used in Tube B of the rusting test?', answer: 'Boiling drives out dissolved oxygen; the oil layer prevents fresh oxygen from dissolving back in.'},
      {question: 'State the role of anhydrous calcium chloride (CaCl₂) inside Tube C.', answer: 'It acts as a drying agent absorbing water vapour so the air stays completely dry.'},
      {question: 'List four practical methods used to prevent rusting of iron and steel.', answer: 'Painting, oiling/greasing, galvanising (zinc coating), tin plating, electroplating, plastic coating, stainless-steel alloying.'},
      {question: 'Why do cars near coastal Lagos rust faster than identical cars in dry Kano?', answer: 'Humid salty sea breeze provides constant moisture plus dissolved salt accelerating electrochemical rusting.'},
    ],
  },
  {
    id: 'jss1-chemistry-t3-s7',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 7,
    title: 'Fuels & Safe Combustion',
    summary: 'Comparing solid, liquid, and gaseous fuels, complete vs incomplete combustion (`CO` danger!), fire triangle, and home gas safety rules.',
    readMinutes: 11,
    notes: [
      '**Complete combustion** (plenty `O₂`) → **clean blue flame (`CO₂ + H₂O`)**! **Incomplete combustion** (short `O₂`) → **sooty yellow flame + deadly `CO` gas**!',
      'NEVER light a match or flick an electric switch if you **smell leaking cooking gas**!',
    ],
    introduction:
      'From firewood and kerosene to **LPG cooking cylinders, petrol, diesel, and natural gas**, **fuels** release stored chemical energy when burnt in oxygen — warming homes, cooking meals, and powering transport safely when handled right!',
    definitions: [
      {term: 'Fuel', meaning: 'Any substance burnt to release useful **heat and light energy**.'},
      {term: 'Complete Combustion', meaning: 'Burning with **plenty of oxygen**, producing `CO₂`, water, high heat, and a clean blue flame.'},
      {term: 'Incomplete Combustion', meaning: 'Burning with **limited oxygen**, producing **black soot (`C`) and poisonous carbon monoxide (`CO`)**.'},
      {term: 'Fossil Fuels', meaning: 'Non-renewable fuels (**coal, crude oil, natural gas**) formed over millions of years from ancient dead organisms.'},
    ],
    formulas: [
      {label: 'Complete vs Incomplete Equations', expression: 'Complete: Fuel + Plenty O₂ → CO₂ + H₂O + Heat   |   Incomplete: Fuel + Limited O₂ → CO + C (soot) + H₂O', notes: 'Deadly **`CO`** is colourless, odourless, and blocks blood oxygen!'},
    ],
    sections: [
      {
        heading: 'Safe Gas & Kitchen Fire Habits',
        paragraphs: [
          '1. Turn **cylinder regulator OFF** every night after cooking. 2. Check rubber hoses for cracks/leaks using **soapy water** (bubbles flag leaks — **NEVER a lighter!**). 3. If you smell gas: open windows immediately, **zero switches/matches**, exit outside, call help. 4. Keep generators **outdoors away from windows**!',
        ],
      },
    ],
    typesList: [
      {name: 'Solid Fuels', description: 'Firewood, charcoal, coal.', example: 'Smoky; heavy deforestation if overused.'},
      {name: 'Liquid Fuels', description: 'Petrol, diesel, kerosene.', example: 'Transport & backup lamps.'},
      {name: 'Gaseous Fuels', description: 'LPG, natural gas (methane), biogas.', example: 'Cleanest burning, hot blue flame!'},
    ],
    characteristics: [
      'A **yellow/orange cooking flame** blackens pots with **soot** — meaning low oxygen/blocked burner holes!',
      'Clean **blue LPG flame** wastes zero fuel and produces minimal indoor smoke.',
      'Fire requires **Fuel + Oxygen + Heat** (fire triangle).',
    ],
    advantages: [
      'LPG and biogas burn cleanly, cutting smoke inhalation and firewood deforestation.',
    ],
    disadvantages: [
      'Fossil fuels are finite non-renewable resources releasing greenhouse `CO₂`.',
    ],
    table: {
      title: 'Complete vs Incomplete Combustion',
      headers: ['Feature', 'Complete', 'Incomplete'],
      rows: [
        ['Oxygen Supply', 'Plentiful / excess', 'Limited / poor ventilation'],
        ['Flame Colour', 'Hot clean BLUE', 'Sooty YELLOW / orange'],
        ['Main Products', 'CO₂ + H₂O', 'CO (toxic!) + soot (C) + H₂O'],
        ['Pot Bottom', 'Clean', 'Black carbon soot'],
      ],
    },
    diagram: {
      title: 'Safe LPG Leak Check Rule',
      ascii: '  [Smell Gas?] -> [Close Cylinder Valve] -> [Open Windows] -> [NO Sparks/Switches!]',
      description: 'Even flipping a wall light switch can ignite leaked gas sparks instantly.',
    },
    workedExamples: [
      {
        problem: 'Explain **two signs** that a gas cooker burner is undergoing **incomplete combustion** and state the invisible danger produced.',
        steps: [
          'Signs: **yellow flickering flame** + **black soot coating cooking pots**.',
          'Invisible danger: deadly **carbon monoxide (`CO`)** gas!',
        ],
        answer: 'Yellow flame & black soot; danger is poisonous odourless carbon monoxide (CO).',
      },
    ],
    keyPoints: [
      'Complete = plenty O₂, blue flame, CO₂ + H₂O. Incomplete = short O₂, soot + deadly CO.',
      'Test gas hoses safely with soapy water — never flames.',
      'Never run charcoal grills or fuel generators inside closed rooms.',
      'LPG/natural gas burn cleaner than firewood or coal.',
    ],
    topicSummary: 'Clean ventilated combustion harvests fuel energy efficiently while preventing soot, CO poisoning, and kitchen fires.',
    practiceQuestions: [
      {question: 'Give one example each of a solid, liquid, and gaseous fuel.', answer: 'Solid: charcoal/firewood/coal. Liquid: petrol/kerosene/diesel. Gas: LPG/natural gas/biogas.'},
      {question: 'State the main difference in products between complete and incomplete combustion.', answer: 'Complete yields CO₂ and H₂O; incomplete yields toxic carbon monoxide (CO), black soot (C), and H₂O.'},
      {question: 'Why does a gas burner turning pots black need immediate cleaning/ventilation?', answer: 'Black soot proves incomplete combustion producing poisonous carbon monoxide gas and wasting fuel.'},
      {question: 'What is the safe way to test an LPG cooker hose for gas leaks?', answer: 'Brush soapy water along joints and watch for expanding bubbles (never use a match/lighter!).'},
      {question: 'Name the three elements of the fire triangle.', answer: 'Fuel, Oxygen, and Heat.'},
      {question: 'State two actions you MUST take immediately if you smell cooking gas leaking inside a kitchen.', answer: 'Open windows/doors for ventilation, turn off the cylinder valve if safe, and do NOT strike matches or touch electrical switches.'},
    ],
  },
  {
    id: 'jss1-chemistry-t3-s8',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 8,
    title: 'Chemical Waste & Eco Care',
    summary: 'Responsible disposal of lab/household chemicals, battery/e-waste hazards, acid rain basics, plastic recycling, and JSS1 Chemistry capstone review.',
    readMinutes: 11,
    notes: [
      '**NEVER pour spent acids, oil, paint, or batteries straight down drains or bare soil** — they poison rivers and boreholes!',
      'Neutralise dilute waste acids gently before safe approved disposal; **recycle plastics, glass, and metals**!',
    ],
    introduction:
      'Good chemists care just as deeply about **cleaning up safely** as running exciting experiments! Learning **proper chemical waste disposal and eco-care** keeps Nigerian drinking wells, farms, and rivers sparkling for everyone.',
    definitions: [
      {term: 'Chemical Waste', meaning: 'Leftover acids, alkalis, oils, pesticides, expired medicines, paint solvents, or heavy-metal batteries needing safe disposal.'},
      {term: 'Biodegradable vs Non-Biodegradable', meaning: '**Biodegradable** rots naturally (*food scraps, paper, cotton*); **non-biodegradable** persists for centuries (*plastics, glass, nylon*).'},
      {term: 'Acid Rain', meaning: 'Rain acidified by factory/car **`SO₂` and `NOₓ`** gases corroding roofs, statues, crops, and lake fish.'},
    ],
    formulas: [
      {label: 'Green Chemistry Waste Mindset', expression: 'Prevent → Reduce → Recycle → Neutralise Safely → Never Dump in Gutters!', notes: 'Safe disposal protects groundwater feeding local community boreholes!'},
    ],
    sections: [
      {
        heading: 'Three Household Items Never to Throw in Soil/Trash Fires',
        paragraphs: [
          '1. **Used Batteries / Electronics**: leak toxic lead, mercury, cadmium! 2. **Expired Medicines**: poison streams if flushed down toilets — return to pharmacy/health centre. 3. **Engine Oil / Paint Thinners**: one litre can spoil thousands of litres of groundwater!',
        ],
      },
    ],
    typesList: [
      {name: 'Biodegradable Waste', description: 'Composts smoothly into rich soil.', example: 'Yam peels, leaves, cardboard.'},
      {name: 'Non-Biodegradable Waste', description: 'Sort cleanly for recycling.', example: 'PET bottles, cans, nylon, glass.'},
      {name: 'Hazardous Chemical Waste', description: 'Store sealed, label, hand to experts.', example: 'Batteries, pesticides, lab acids.'},
    ],
    characteristics: [
      'Sorting bins (*Organic / Recyclable / General*) cut gutter blockages and flooding.',
      'Open burning of plastics releases toxic black soot and breathing hazards.',
      'Safe lab housekeeping returns clean rinsed glassware to racks every period.',
    ],
    advantages: [
      'Clean environment slashes cholera, flooding, groundwater poisoning, and plastic harm to fish.',
    ],
    disadvantages: [
      'Irresponsible dumping silently contaminates drinking wells miles away.',
    ],
    table: {
      title: 'Safe vs Unsafe Disposal Habits',
      headers: ['Waste Item', 'Unsafe (STOP!)', 'Safe Eco Action'],
      rows: [
        ['Plastic bottles / cans', 'Tossing into street gutters', 'Collect & send to recycling hub'],
        ['Used dry-cell batteries', 'Burning or burying in farm', 'Drop at designated e-waste point'],
        ['Dilute lab acid waste', 'Pouring straight into river', 'Dilute/neutralise per teacher protocol'],
        ['Kitchen food peels', 'Mixing into sealed plastics', 'Compost into organic garden manure!'],
      ],
    },
    diagram: {
      title: 'JSS1 Chemistry Complete Journey Arc',
      ascii: '  [Matter & Symbols] -> [Atoms & Separation] -> [Air & Water] -> [Acids/Salts & Eco Care!]',
      description: 'Every concept equips you to use Chemistry safely and sustainably.',
    },
    workedExamples: [
      {
        problem: 'Give **two reasons** why burning discarded nylon bags and tyres openly behind a school is harmful.',
        steps: [
          'Releases **toxic black smoke, soot, and poisonous gases** causing asthma and lung illness.',
          'Leaves harmful ash contaminating nearby soil and releases greenhouse **`CO₂`**.',
        ],
        answer: 'Produces toxic choking fumes hurting lungs and adds greenhouse CO₂/soil toxins.',
      },
    ],
    keyPoints: [
      'Never dump oils, batteries, pesticides, or strong chemicals down drains or bare soil.',
      'Separate biodegradable compost from recyclable plastics, cans, and glass.',
      'Acid rain forms when `SO₂`/`NOₓ` dissolve in rainwater.',
      'Congratulations on completing **JSS1 Chemistry** — step proudly into JSS2!',
    ],
    topicSummary: 'Responsible waste sorting, recycling, and neutralisation keep Nigerian soil, air, and drinking water clean.',
    practiceQuestions: [
      {question: 'Differentiate between biodegradable and non-biodegradable waste with two examples each.', answer: 'Biodegradable breaks down naturally (food peels, paper, cotton); non-biodegradable persists long-term (plastics, nylon, glass, metal cans).'},
      {question: 'Which gases released from factories and car exhausts cause acid rain?', answer: 'Sulphur dioxide (SO₂) and nitrogen oxides (NOₓ).'},
      {question: 'Why should old dry-cell batteries never be thrown onto open rubbish fires or farm soil?', answer: 'They contain toxic heavy metals (lead, mercury, zinc, cadmium) that contaminate air, soil, and groundwater.'},
      {question: 'State two ways students can reduce plastic waste inside school every week.', answer: 'Carry reusable water bottles/lunchboxes, stop littering gutters, and sort PET bottles for recycling.'},
      {question: 'What is the safest thing to do with kitchen vegetable peels instead of binning them with plastics?', answer: 'Compost them into nutrient-rich organic manure for the school garden.'},
      {question: 'Name one agency in Nigeria responsible for enforcing environmental waste standards.', answer: 'NESREA (National Environmental Standards and Regulations Enforcement Agency).'},
    ],
  },
];
