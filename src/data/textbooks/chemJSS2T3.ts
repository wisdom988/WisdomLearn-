import type {LessonTopic} from '../../types';

export const CHEM_JSS2_T3_TOPICS: LessonTopic[] = [
  {
    id: 'jss2-chemistry-t3-s1',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 1,
    title: 'Oxides of Carbon (CO₂ & CO)',
    summary: 'Comparing carbon dioxide (limewater test, extinguishers, fizz, greenhouse gas) with deadly carbon monoxide (incomplete combustion, haemoglobin poisoning).',
    readMinutes: 12,
    notes: [
      '**CO₂** (complete combustion): colourless, **denser than air**, **does NOT support burning**, turns **limewater milky**!',
      '**CO** (incomplete combustion, low O₂!): **colourless, odourless, DEADLY POISON** — locks onto **haemoglobin** starving cells of O₂!',
      '**NEVER run a petrol generator indoors** or in a closed balcony — silent **CO kills quickly**!',
    ],
    introduction:
      'One oxygen atom separates **fizzy drink bubbles (CO₂)** from a **silent invisible killer (CO)**! Knowing how each oxide forms, tests, and behaves literally saves lives across Nigerian homes.',
    definitions: [
      {term: 'Complete Combustion', meaning: 'Burning fuel in **plentiful O₂**, giving **CO₂ + H₂O** cleanly.'},
      {term: 'Incomplete Combustion', meaning: 'Burning fuel in **limited O₂**, releasing **toxic CO** + black soot.'},
      {term: 'Carboxyhaemoglobin', meaning: 'Stable compound formed when **CO binds tightly to haemoglobin**, blocking O₂ transport.'},
    ],
    formulas: [
      {label: 'CO₂ Limewater Test', expression: 'Ca(OH)₂(aq) + CO₂(g)  --->  CaCO₃(s)↓ (MILKY!) + H₂O(l)', notes: 'Excess CO₂ clears the milkiness back to colourless **Ca(HCO₃)₂**!'},
    ],
    sections: [
      {
        heading: 'Lab Prep & Uses of Carbon Dioxide (CO₂)',
        paragraphs: [
          'Made cleanly by reacting **marble chips (CaCO₃) + dilute HCl** (collected by **downward delivery** — denser than air!). Used in **fire extinguishers** (blankets O₂), **carbonated soft drinks**, **dry ice refrigeration**, and **plant photosynthesis**.',
        ],
      },
      {
        heading: 'Preventing Carbon Monoxide Tragedy at Home',
        paragraphs: [
          'Always place generators **far outside open windows**, service car exhausts, avoid sleeping with **lit charcoal braziers** in shut rooms, and remember CO gives **no smell or smoke warning**!',
        ],
      },
    ],
    typesList: [
      {name: 'Carbon Dioxide (CO₂)', description: 'Acidic oxide; denser than air; extinguishes flames.', example: 'Turns limewater milky; fizzy drinks.'},
      {name: 'Carbon Monoxide (CO)', description: 'Neutral oxide; poisonous; burns with blue flame.', example: 'Car exhausts, indoor generators.'},
    ],
    characteristics: [
      'Both are **colourless, odourless gases**.',
      '**CO₂** puts out a burning splint; **CO** burns with a blue flame.',
      'Excess **CO₂** drives **global warming** (greenhouse effect).',
    ],
    advantages: [
      'CO₂ drives photosynthesis, fizzy drinks, baking rise, and electrical/oil fire extinguishers.',
    ],
    disadvantages: [
      'CO causes fatal **suffocation poisoning**; rising CO₂ warms Earth’s climate.',
    ],
    table: {
      title: 'CO₂ vs CO Comparison Table',
      headers: ['Property', 'Carbon Dioxide (CO₂)', 'Carbon Monoxide (CO)'],
      rows: [
        ['How formed', 'Complete burning (plenty O₂)', 'Incomplete burning (**low O₂**)'],
        ['Toxicity', 'Non-toxic (suffocates if huge)', '**Extremely poisonous!**'],
        ['Limewater test', 'Turns **milky**', 'No effect'],
        ['Density vs air', 'Denser than air', 'Slightly lighter than air'],
        ['Acidic / Neutral', 'Weakly acidic (forms H₂CO₃)', 'Neutral oxide'],
      ],
    },
    diagram: {
      title: 'CO₂ Lab Generation & Limewater Check',
      ascii:
        '   [ Dilute HCl + CaCO₃ ] === CO₂ ===> [ Clear Limewater ]\n' +
        '       (marble chips)                   TURNS MILKY (CaCO₃↓)',
      description: 'Simple tube delivering CO₂ from acid plus marble chips into limewater turning milky white.',
    },
    workedExamples: [
      {
        problem: 'Explain scientifically why running a petrol generator inside a locked shop is often fatal.',
        steps: [
          'Limited oxygen causes **incomplete combustion**, releasing colourless odourless **CO**.',
          'CO binds tightly to **haemoglobin**, preventing oxygen reaching the brain and heart.',
        ],
        answer: '**CO** from incomplete combustion blocks oxygen transport in haemoglobin, causing fatal suffocation.',
      },
    ],
    keyPoints: [
      '**CO₂**: complete burning, denser than air, **limewater → milky**, fire extinguishers.',
      '**CO**: incomplete burning, **deadly odourless poison** binding **haemoglobin**.',
      'Never run **generators or charcoal fires** in closed rooms!',
      'CO₂ lab prep: **CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂**.',
    ],
    topicSummary: 'CO₂ (complete combustion, acidic, milky limewater test) aids fire safety and drinks yet warms the climate, whereas CO (incomplete combustion) silently poisons blood haemoglobin.',
    practiceQuestions: [
      {question: 'State the chemical test for carbon dioxide gas.', answer: 'Bubble through clear limewater (Ca(OH)₂); it turns milky/cloudy due to CaCO₃.'},
      {question: 'Why is CO₂ used inside fire extinguishers?', answer: 'It is denser than air and does not support combustion, forming a blanket cutting off oxygen.'},
      {question: 'Under what condition does carbon monoxide form?', answer: 'Incomplete combustion of carbon fuels in a limited supply of oxygen.'},
      {question: 'Explain why carbon monoxide is so dangerous to humans.', answer: 'It is colourless and odourless, binding tightly to haemoglobin so blood cannot carry oxygen.'},
      {question: 'Give three everyday uses of CO₂.', answer: 'Fire extinguishers, carbonated soft drinks, and dry ice refrigeration (or baking/photosynthesis).'},
      {question: 'Name the two lab reactants used to prepare CO₂.', answer: 'Marble chips (calcium carbonate, CaCO₃) and dilute hydrochloric acid (HCl).'},
    ],
  },
  {
    id: 'jss2-chemistry-t3-s2',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 2,
    title: 'Hydrogen Preparation & Tests',
    summary: 'Lab prep (Zn + dilute acid), collection over water/upward delivery, the squeaky POP test, properties (lightest gas), and Haber/rocket uses.',
    readMinutes: 11,
    notes: [
      '**Hydrogen (H₂)** is the **lightest known gas** (14× lighter than air!), colourless, odourless, insoluble in water.',
      'Lab prep: **Zinc (Zn) + dilute HCl or H₂SO₄** → **ZnCl₂ + H₂↑**.',
      '**Test for H₂**: a **lighted splint** burns with a **squeaky "POP" sound**!',
    ],
    introduction:
      'Listen for that famous sharp ***"POP!"*** echoing through every Nigerian chemistry lab — that mini explosion announces **hydrogen**, the lightest, cleanest rocket fuel in the entire universe!',
    definitions: [
      {term: 'Upward Delivery', meaning: 'Collecting a gas **lighter than air** by displacing air **downward** out of an inverted jar.'},
      {term: 'Pop Test', meaning: 'Bringing a **lit splint** near a test tube of H₂ — small blue flame + **"pop" sound** confirms H₂.'},
    ],
    formulas: [
      {label: 'Lab Preparation Equation', expression: 'Zn(s) + 2HCl(aq)  --->  ZnCl₂(aq) + H₂(g)', notes: 'Avoid **HNO₃** (oxidises H₂ to water!) and avoid **Na/K** (explosive!)!'},
    ],
    sections: [
      {
        heading: 'How to Collect Hydrogen Safely',
        paragraphs: [
          'Because H₂ is practically **insoluble in water**, collect it neatly **over water** in a trough. If you need it **dry**, pass it through drying agent (conc. H₂SO₄ or fused CaCl₂) and collect by **upward delivery** (inverted jar!).',
        ],
      },
      {
        heading: 'Modern Uses of Hydrogen',
        paragraphs: [
          '1. **Haber process** (making **ammonia NH₃** → crop fertilisers!). 2. **Hardening vegetable oils → margarine** (hydrogenation). 3. **Clean rocket & fuel-cell fuel** (burns to form **pure H₂O only** — zero smoke!).',
        ],
      },
    ],
    typesList: [
      {name: 'Physical Traits', description: 'Lightest gas, colourless, odourless, neutral, insoluble.', example: 'Why air balloons rise (helium replaced H₂ for safety!).'},
      {name: 'Chemical Traits', description: 'Flammable (burns with pale blue flame → H₂O); reducing agent.', example: '2H₂ + O₂ → 2H₂O.'},
    ],
    characteristics: [
      'Always test a **small sample** away from your face before lighting H₂ streams!',
      '**Copper (Cu)** does NOT react with dilute acids — too unreactive!',
      'H₂ replaced by **Helium** in party/weather balloons (non-flammable!).',
    ],
    advantages: [
      'Clean fuel producing **only water vapour** when burnt; vital for fertiliser synthesis.',
    ],
    disadvantages: [
      'Highly **explosive** when mixed with air/oxygen — tricky to store safely.',
    ],
    table: {
      title: 'Quick Gas Test Comparison (H₂ vs O₂ vs CO₂)',
      headers: ['Gas', 'Test Tool', 'Positive Result'],
      rows: [
        ['**Hydrogen (H₂)**', 'Lighted (burning) splint', '**Squeaky "POP" sound**'],
        ['Oxygen (O₂)', 'Glowing splint', 'Relights brightly'],
        ['Carbon dioxide (CO₂)', 'Clear limewater', 'Turns milky'],
      ],
    },
    diagram: {
      title: 'Collecting H₂ Over Water',
      ascii:
        '   [ Thistle funnel + dil. HCl ]           [ Inverted Gas Jar ]\n' +
        '            |                                 /   H₂ gas!  \\\n' +
        '         ( Zn )  ==== delivery tube ====>  ~~~~ water trough ~~~',
      description: 'Lab apparatus reacting zinc with dilute acid and bubbling insoluble hydrogen gas upward into an inverted water-filled jar.',
    },
    workedExamples: [
      {
        problem: 'Explain why copper metal cannot be used with dilute HCl to prepare hydrogen gas.',
        steps: [
          'Only metals **above hydrogen** in the reactivity series displace H₂ from dilute acids.',
          'Copper sits **below hydrogen** → zero reaction!',
        ],
        answer: 'Copper is **less reactive than hydrogen** and cannot displace it from dilute acid.',
      },
    ],
    keyPoints: [
      'Lab prep: **Zn + 2HCl → ZnCl₂ + H₂**.',
      'Test: **lighted splint → squeaky "POP"**.',
      'Lightest gas → collect **over water** or **upward delivery**.',
      'Uses: **ammonia/fertilisers, margarine, rocket fuel**.',
    ],
    topicSummary: 'Hydrogen — the lightest gas — is made safely from zinc and dilute acid, confirmed by a squeaky pop with a lighted splint, and valued in fertilisers, margarine, and clean rocket fuel.',
    practiceQuestions: [
      {question: 'Name the two common lab reagents used to prepare hydrogen.', answer: 'Zinc granules (Zn) and dilute hydrochloric acid (HCl) or dilute sulphuric acid (H₂SO₄).'},
      {question: 'State the chemical test for hydrogen gas.', answer: 'Insert a lighted splint; hydrogen burns with a characteristic squeaky "pop" sound.'},
      {question: 'Why is hydrogen collected over water or by upward delivery?', answer: 'It is almost insoluble in water and much less dense (lighter) than air.'},
      {question: 'Why is helium preferred over hydrogen in party balloons?', answer: 'Helium is light yet non-flammable and unreactive, whereas hydrogen explodes easily in air.'},
      {question: 'Give two industrial uses of hydrogen.', answer: 'Manufacturing ammonia (fertilisers) and hardening vegetable oils into margarine (also rocket fuel).'},
      {question: 'What is the only product formed when pure hydrogen burns in oxygen?', answer: 'Water (2H₂ + O₂ → 2H₂O).'},
    ],
  },
  {
    id: 'jss2-chemistry-t3-s3',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 3,
    title: 'Oxygen Preparation & Tests',
    summary: 'Lab prep from hydrogen peroxide + MnO₂ catalyst (or KClO₃ heating), glowing splint test, neutral oxides, and hospital/welding uses.',
    readMinutes: 11,
    notes: [
      '**Oxygen (O₂)** makes up **~21% of dry air** — essential for **respiration and combustion**!',
      'Cleanest lab prep: **2H₂O₂(aq) —(MnO₂ catalyst)→ 2H₂O(l) + O₂(g)** (NO heating needed!).',
      '**Test for O₂**: **relights a GLOWING splint** brightly!',
    ],
    introduction:
      'Hold a red-hot **glowing wooden splint** over an open jar of pure **oxygen** and *WHOOSH!* — it bursts straight back into bright flame! Oxygen powers every breath, hospital incubator, steel furnace, and welding torch.',
    definitions: [
      {term: 'Catalytic Decomposition', meaning: 'Breaking **H₂O₂** smoothly at room temp using black **MnO₂ catalyst** (reused unchanged!).'},
      {term: 'Combustion', meaning: 'Rapid chemical reaction with **oxygen** releasing **heat and light**.'},
    ],
    formulas: [
      {label: 'Room-Temp Lab Prep', expression: '2H₂O₂(aq)  --(MnO₂)-->  2H₂O(l) + O₂(g)', notes: 'Alternative heat prep: **2KClO₃(s) —(MnO₂, heat)→ 2KCl(s) + 3O₂(g)**.'},
    ],
    sections: [
      {
        heading: 'Properties & Collection of Oxygen',
        paragraphs: [
          'Oxygen is **colourless, odourless, neutral to litmus**, slightly denser than air, and only **slightly soluble in water** (enough for fish gills!). Collect cleanly **over water**.',
        ],
      },
      {
        heading: 'Four Vital Everyday Uses',
        paragraphs: [
          '1. **Medical breathing cylinders** (hospitals, asthma/surgery). 2. **Deep-sea diving & high-altitude aviation** tanks. 3. **Oxy-acetylene torches** (super-hot steel cutting/welding). 4. **Steel-making** furnaces (removing carbon impurities).',
        ],
      },
    ],
    typesList: [
      {name: 'Metal + O₂ → Basic Oxide', description: 'Usually turns damp red litmus blue.', example: '2Mg + O₂ → 2MgO.'},
      {name: 'Non-metal + O₂ → Acidic Oxide', description: 'Usually turns damp blue litmus red.', example: 'S + O₂ → SO₂; C + O₂ → CO₂.'},
    ],
    characteristics: [
      'Does **NOT burn itself** — it **supports combustion** strongly!',
      'Makes up **21%** of air (~1/5th).',
      'Watch test wording: **H₂ = lighted splint**; **O₂ = glowing splint**!',
    ],
    advantages: [
      'Sustains aerobic life, emergency medical care, welding, and aerospace propulsion.',
    ],
    disadvantages: [
      'Pure oxygen makes tiny sparks ignite oil/grease fiercely — keep O₂ valves oil-free!',
    ],
    table: {
      title: 'Two Lab Methods to Prepare Oxygen',
      headers: ['Method', 'Reactants + Catalyst', 'Heating Needed?'],
      rows: [
        ['Method 1 (Best)', 'H₂O₂(aq) + MnO₂', '**No** (fast at room temp)'],
        ['Method 2 (Thermal)', 'KClO₃(s) + MnO₂', 'Yes (gentle heating)'],
      ],
    },
    diagram: {
      title: 'Preparing O₂ From Hydrogen Peroxide',
      ascii:
        '   [ Dropping funnel: H₂O₂ ]\n' +
        '              |\n' +
        '       ( black MnO₂ )  ====>  [ Water trough: O₂ collected! ]\n' +
        '         (catalyst!)           (Check: GLOWING splint relights!)',
      description: 'Room-temperature flask dripping H₂O₂ onto MnO₂ catalyst to bubble pure O₂ into a water trough.',
    },
    workedExamples: [
      {
        problem: 'What is the role of manganese(IV) oxide (MnO₂) in preparing O₂ from H₂O₂?',
        steps: [
          'Without MnO₂, H₂O₂ decomposes very slowly.',
          'MnO₂ speeds up O₂ release and stays chemically **unchanged** at the end.',
        ],
        answer: 'It acts as a **catalyst**, speeding up decomposition without being used up.',
      },
    ],
    keyPoints: [
      'Air contains **~21% O₂** (essential for life & burning).',
      'Best lab prep: **2H₂O₂ —(MnO₂)→ 2H₂O + O₂**.',
      '**Test**: **relights a glowing splint**.',
      'Uses: **hospitals, diving, oxy-acetylene welding, steelmaking**.',
    ],
    topicSummary: 'Oxygen (~21% of air) is prepared cleanly via MnO₂-catalysed breakdown of H₂O₂, confirmed by relighting a glowing splint, and vital for respiration, medicine, and hot welding.',
    practiceQuestions: [
      {question: 'State the chemical test for oxygen gas.', answer: 'A glowing wooden splint relights/rekindles brightly inside oxygen.'},
      {question: 'Write the balanced equation for preparing O₂ from hydrogen peroxide.', answer: '2H₂O₂(aq) --(MnO₂)--> 2H₂O(l) + O₂(g).'},
      {question: 'What percentage of dry air is oxygen?', answer: 'Approximately 21%.'},
      {question: 'Does oxygen burn by itself? Explain.', answer: 'No — oxygen is non-flammable, but it strongly supports the burning of other substances.'},
      {question: 'Give three practical uses of pure oxygen.', answer: 'Hospital breathing support, diving/mountain tanks, and oxy-acetylene welding (or steelmaking).'},
      {question: 'Why must you NEVER smear grease on oxygen cylinder valves?', answer: 'Oil and grease ignite violently/explosively in concentrated pure oxygen.'},
    ],
  },
  {
    id: 'jss2-chemistry-t3-s4',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 4,
    title: 'Reactivity Series of Metals',
    summary: 'Ranking metals from K down to Au, predicting reactions with water/steam/dilute acids, and displacement rules (more reactive kicks out less reactive).',
    readMinutes: 12,
    notes: [
      'Order (most → least reactive): **K > Na > Ca > Mg > Al > [C] > Zn > Fe > Pb > [H] > Cu > Ag > Au**.',
      'Mnemonic: **Please Stop Calling Me A Careless Zebra Instead Try Learning How Copper Saves Gold**!',
      '**Displacement Rule**: a **MORE reactive** metal kicks a **LESS reactive** metal out of its salt solution!',
    ],
    introduction:
      'Drop an iron nail into **blue copper(II) sulphate** and wait 10 minutes — the nail turns **pinkish-copper** while the solution fades **pale green**! Iron just booted copper out of its compound using the **Reactivity Series**!',
    definitions: [
      {term: 'Reactivity Series', meaning: 'League table ranking metals from **most reactive (easy e⁻ loss)** to **least reactive**.'},
      {term: 'Displacement Reaction', meaning: 'Reaction where a **more reactive metal replaces a less reactive metal** from its aqueous salt or oxide.'},
    ],
    formulas: [
      {label: 'Classic Iron–Copper Displacement', expression: 'Fe(s) + CuSO₄(aq) [BLUE]  --->  FeSO₄(aq) [GREEN] + Cu(s) [PINK-BROWN]', notes: 'Reverse (**Cu + FeSO₄**) gives **NO reaction** — copper is weaker!'},
    ],
    sections: [
      {
        heading: 'How Reactivity Predicts Extraction Method',
        paragraphs: [
          'Metals **ABOVE Carbon (K, Na, Ca, Mg, Al)** cling tightly to oxygen → extracted by **ELECTROLYSIS**! Metals **BELOW Carbon (Zn, Fe, Pb)** are easily stripped by **heating with Carbon (smelting)**! Unreactive **Gold (Au)** sits **free/native** in rock!',
        ],
      },
      {
        heading: 'Reactions With Cold Water vs Acids',
        paragraphs: [
          '**K, Na, Ca** react with **cold water** (giving H₂ + hydroxide). **Mg, Zn, Fe** react slowly with **steam** and briskly with **dilute acids**. **Cu, Ag, Au** ignore BOTH water AND dilute HCl!',
        ],
      },
    ],
    typesList: [
      {name: 'Very Reactive (K, Na, Ca)', description: 'Explosive/vigorous with cold water & acids.', example: 'Extracted by electrolysis.'},
      {name: 'Moderately Reactive (Mg, Zn, Fe)', description: 'Displace H₂ from dilute acids.', example: 'Iron extracted by carbon in blast furnace.'},
      {name: 'Unreactive (Cu, Ag, Au)', description: 'Resist corrosion & dilute acids.', example: 'Jewellery, coins, electrical wires.'},
    ],
    characteristics: [
      'Higher up = **loses outer electrons MORE easily**.',
      '**Carbon [C]** and **Hydrogen [H]** act as key reference markers inside the series.',
      'Displacement releases **heat** (exothermic).',
    ],
    advantages: [
      'Predicts corrosion resistance, extraction costs, and galvanising protection (**Zn coats Fe**).',
    ],
    disadvantages: [
      'High-reactivity metals corrode rapidly unless oiled, painted, or galvanised.',
    ],
    table: {
      title: 'Reactivity Series & Reaction Guide',
      headers: ['Metals', 'Cold Water', 'Dilute Acid', 'Extraction Method'],
      rows: [
        ['K, Na, Ca', 'Reacts (H₂ + alkali)', 'Violent!', 'Electrolysis'],
        ['Mg, Al', 'Steam only', 'Brisk fizzing (H₂)', 'Electrolysis'],
        ['Zn, Fe, Pb', 'Slow with steam', 'Steady bubbles (H₂)', 'Heat with **Carbon**'],
        ['Cu, Ag, Au', 'No reaction', 'No reaction', 'Found free / simple heat'],
      ],
    },
    diagram: {
      title: 'Top-to-Bottom Reactivity Ladder',
      ascii:
        '   MOST:   K > Na > Ca > Mg > Al > [C] > Zn > Fe > Pb > [H] > Cu > Ag > Au   :LEAST\n' +
        '           |<-- Electrolysis --->|        |<-- Carbon -->|      |<-- Free -->|',
      description: 'Ordered metal reactivity ladder marking Carbon and Hydrogen benchmarks alongside industrial extraction zones.',
    },
    workedExamples: [
      {
        problem: 'Predict whether a reaction occurs when: (a) Zinc dips into CuSO₄; (b) Copper dips into ZnSO₄.',
        steps: [
          'Check positions: **Zn is ABOVE Cu** in reactivity series.',
          '(a) Zn kicks out Cu → YES (blue fades to colourless ZnSO₄ + brown Cu!).',
          '(b) Cu is BELOW Zn → NO reaction!',
        ],
        answer: '(a) **Yes**: Zn + CuSO₄ → ZnSO₄ + Cu; (b) **No reaction**.',
      },
    ],
    keyPoints: [
      'Series: **K > Na > Ca > Mg > Al > [C] > Zn > Fe > Pb > [H] > Cu > Ag > Au**.',
      '**Higher displaces lower** from aqueous salts.',
      'Only metals **above [H]** displace hydrogen from dilute acids.',
      '**Above [C] → Electrolysis**; **below [C] → Carbon reduction**.',
    ],
    topicSummary: 'The reactivity series ranks metals by electron-loss tendency, predicting acid/water vigour, displacement swaps, corrosion protection, and whether electrolysis or carbon smelting extracts the ore.',
    practiceQuestions: [
      {question: 'Name the most reactive and least reactive common metals in the JSS series.', answer: 'Most reactive: Potassium (K); Least reactive: Gold (Au).'},
      {question: 'Predict the products of: Mg(s) + CuSO₄(aq) → ?', answer: 'MgSO₄(aq) + Cu(s) (magnesium displaces copper).'},
      {question: 'Why does silver jewellery never rust or react with rainwater?', answer: 'Silver sits very low in the reactivity series and resists reaction with air, water, and dilute acids.'},
      {question: 'Which extraction method obtains aluminium vs iron?', answer: 'Aluminium (above C): electrolysis. Iron (below C): reduction with carbon in a blast furnace.'},
      {question: 'Why is zinc used to galvanise iron roofing sheets?', answer: 'Zinc is more reactive than iron, so it sacrifices itself to protect iron from rusting.'},
      {question: 'Does copper react with dilute HCl? Explain.', answer: 'No — copper sits below hydrogen in the reactivity series.'},
    ],
  },
  {
    id: 'jss2-chemistry-t3-s5',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 5,
    title: 'Extraction of Iron Intro',
    summary: 'Raw materials fed into the blast furnace (iron ore haematite, coke, limestone, hot air), key reduction equations, slag removal, and pig iron vs steel.',
    readMinutes: 12,
    notes: [
      'Iron ore **Haematite (Fe₂O₃)** is reduced inside a towering **Blast Furnace** using **coke (C)**, **limestone (CaCO₃)**, and **hot air**.',
      'Main reducing agent: **CO** — **Fe₂O₃ + 3CO → 2Fe + 3CO₂**!',
      '**Limestone** removes sandy impurity (**SiO₂**) as floating **liquid slag (CaSiO₃)**!',
    ],
    introduction:
      'Every bridge beam, railway line, reinforcement rod, and cooking pot started underground as dull reddish rock called **haematite**! Towering **blast furnaces** (like Nigeria’s historic Ajaokuta steel plant) roast ore at **1,500 °C** to pour rivers of glowing liquid **iron**!',
    definitions: [
      {term: 'Haematite', meaning: 'Main iron ore containing **iron(III) oxide (Fe₂O₃)** mixed with sandy rock (**SiO₂**).'},
      {term: 'Coke', meaning: 'Almost pure **carbon** fuel supplying both **heat** and reducing gas **CO**.'},
      {term: 'Slag', meaning: 'Molten **calcium silicate (CaSiO₃)** floating on liquid iron — drained separately for **road-building & cement**!'},
    ],
    formulas: [
      {label: 'Key Reduction Equation', expression: 'Fe₂O₃(s) + 3CO(g)  --->  2Fe(l) + 3CO₂(g)', notes: 'CO forms in two steps: `C + O₂ → CO₂`, then `CO₂ + C → 2CO`!'},
    ],
    sections: [
      {
        heading: 'Three Jobs Inside the Blast Furnace',
        paragraphs: [
          '1. **Coke burns** in hot air blasting from bottom **tuyeres** → creates huge heat & CO₂ → turns into **CO**. 2. **CO reduces Fe₂O₃** into dense **molten iron** sinking to the bottom. 3. **Limestone** breaks down (`CaCO₃ → CaO + CO₂`), then **CaO + SiO₂ → CaSiO₃ (slag)** floating safely on top!',
        ],
      },
      {
        heading: 'From Brittle Pig Iron to Strong Steel',
        paragraphs: [
          'Fresh furnace (**pig/cast**) iron contains ~4% carbon — hard yet **brittle**. Blowing pure oxygen burns excess carbon out, turning iron into tough, versatile **steel** (alloy of Fe + controlled tiny C) for skyscrapers and cars!',
        ],
      },
    ],
    typesList: [
      {name: 'Haematite (Fe₂O₃)', description: 'Source of iron metal.', example: 'Red-brown ore rock.'},
      {name: 'Coke (Carbon)', description: 'Heat source + reducing agent (makes CO).', example: 'Heated coal residue.'},
      {name: 'Limestone (CaCO₃)', description: 'Removes acidic sand impurity (SiO₂).', example: 'Forms useful road slag.'},
    ],
    characteristics: [
      'Continuous operation — ore/coke/limestone fed at **TOP**, hot air blasted at **BOTTOM**.',
      '**Slag floats ABOVE molten iron** (less dense!), protecting hot iron from re-oxidising!',
      'Carbon reduces iron because **Iron sits BELOW Carbon** in reactivity.',
    ],
    advantages: [
      'Produces affordable structural iron & steel driving national roads, bridges, and industry.',
    ],
    disadvantages: [
      'Releases huge **CO₂ emissions** and consumes massive coal/energy reserves.',
    ],
    table: {
      title: 'Blast Furnace Raw Materials & Roles',
      headers: ['Raw Material', 'Chemical Formula', 'Job in Furnace'],
      rows: [
        ['Iron ore (Haematite)', 'Fe₂O₃', 'Provides the iron metal'],
        ['Coke', 'C', 'Burns for heat & produces reducing CO'],
        ['Limestone', 'CaCO₃', 'Removes SiO₂ (sand) as **slag**'],
        ['Hot air', 'O₂ (+ N₂)', 'Burns coke to reach ~1,500 °C'],
      ],
    },
    diagram: {
      title: 'Simplified Blast Furnace Layout',
      ascii:
        '       [ TOP: Feed Fe₂O₃ + Coke + Limestone ]\n' +
        '              \\      Waste gases out    /\n' +
        '               |  Fe₂O₃ + 3CO -> 2Fe   |\n' +
        '               |  CaO + SiO₂ -> Slag   |\n' +
        '     Hot air ->|                       |<- Hot air\n' +
        '               |==== Liquid SLAG ======| (less dense -> road use)\n' +
        '               |==== Molten IRON ======| (dense -> taps out!)',
      description: 'Vertical cross-section of a blast furnace showing top feed, hot-air blasts, floating slag layer, and dense bottom molten iron.',
    },
    workedExamples: [
      {
        problem: 'Explain the exact role of limestone (CaCO₃) inside the blast furnace.',
        steps: [
          'Heat decomposes limestone: CaCO₃ → CaO + CO₂.',
          'Basic CaO reacts with acidic sand impurity (SiO₂) → liquid **slag (CaSiO₃)**, which floats and drains off cleanly!',
        ],
        answer: 'To remove sandy impurity (**SiO₂**) as floating **liquid slag (CaSiO₃)**.',
      },
    ],
    keyPoints: [
      'Feed: **Haematite (Fe₂O₃), Coke (C), Limestone (CaCO₃)** + **hot air**.',
      'Reduction: **Fe₂O₃ + 3CO → 2Fe + 3CO₂**.',
      '**Limestone** removes sand (**SiO₂**) as floating **slag (CaSiO₃)**.',
      'Removing excess carbon turns brittle pig iron into strong **steel**.',
    ],
    topicSummary: 'Iron is extracted continuously in the blast furnace by reducing haematite with carbon monoxide from coke, while limestone removes sandy impurities as floating road-building slag.',
    practiceQuestions: [
      {question: 'Name the three solid raw materials loaded into a blast furnace.', answer: 'Iron ore (haematite), coke (carbon), and limestone (calcium carbonate).'},
      {question: 'Write the balanced equation for the reduction of Fe₂O₃ by CO.', answer: 'Fe₂O₃ + 3CO → 2Fe + 3CO₂.'},
      {question: 'Why does molten slag sit above molten iron at the furnace bottom?', answer: 'Slag is less dense than liquid iron, so it floats on top and shields the iron from air.'},
      {question: 'Give one useful application of blast furnace slag.', answer: 'Making road surfaces (aggregate) and manufacturing cement.'},
      {question: 'Why is raw pig iron converted into steel?', answer: 'Pig iron contains too much carbon and is brittle; lowering carbon yields tough, flexible steel.'},
      {question: 'Name the main iron ore mined for iron extraction.', answer: 'Haematite (Fe₂O₃).'},
    ],
  },
  {
    id: 'jss2-chemistry-t3-s6',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 6,
    title: 'Hydrocarbons: Alkanes Intro',
    summary: 'Hydrocarbons (C and H only), saturated alkanes (single bonds, CₙH₂ₙ₊₂), naming first 4 alkanes (methane–butane), and clean combustion.',
    readMinutes: 12,
    notes: [
      '**Hydrocarbons** contain **ONLY Carbon (C) and Hydrogen (H)** atoms!',
      '**Alkanes** are **saturated** hydrocarbons (only **SINGLE C–C bonds**) obeying **CₙH₂ₙ₊₂**!',
      'First four (**M-E-P-B**): **Methane (CH₄)**, **Ethane (C₂H₆)**, **Propane (C₃H₈)**, **Butane (C₄H₁₀)**.',
    ],
    introduction:
      'Open the knob on a **cooking gas (LPG) cylinder** or watch natural gas power **Egbin Power Station** — you are igniting **alkanes** (**methane, propane, butane**), nature’s simplest energy-packed carbon chains!',
    definitions: [
      {term: 'Hydrocarbon', meaning: 'Organic compound composed **exclusively of carbon and hydrogen** atoms.'},
      {term: 'Alkane', meaning: '**Saturated** hydrocarbon family with **single C–C bonds only** (**CₙH₂ₙ₊₂**).'},
      {term: 'Homologous Series', meaning: 'Chemical family sharing the **same general formula**, differing by **−CH₂−** step by step.'},
    ],
    formulas: [
      {label: 'Alkane General Formula', expression: 'CₙH₂ₙ₊₂', notes: 'Check: **n = 1 → CH₄**; **n = 3 → C₃H₈**; **n = 4 → C₄H₁₀**!'},
      {label: 'Complete Combustion', expression: 'CH₄ + 2O₂  --->  CO₂ + 2H₂O', notes: 'Every alkane burnt in excess O₂ gives **CO₂ + H₂O**!'},
    ],
    sections: [
      {
        heading: 'How Physical Properties Change Going Down the Chain',
        paragraphs: [
          'As **n** grows larger: molecules get heavier → **boiling point rises**! **C₁–C₄** (methane to butane) are **GASES**; **C₅–C₁₆** (petrol/kerosene) are **LIQUIDS**; **C₁₇+** (wax/bitumen) are **SOLIDS**!',
        ],
      },
      {
        heading: 'Why Alkanes Are Called "Saturated"',
        paragraphs: [
          'Carbon forms strictly **4 single bonds** — every bond slot holds as many hydrogen atoms as physically possible, so alkanes are **fairly unreactive** (except **burning** cleanly!).',
        ],
      },
    ],
    typesList: [
      {name: 'Methane (CH₄)', description: '1 carbon — main component of natural gas.', example: 'Domestic gas turbines, biogas.'},
      {name: 'Ethane (C₂H₆)', description: '2 carbons — gas.', example: 'Petrochemical feedstock.'},
      {name: 'Propane (C₃H₈) & Butane (C₄H₁₀)', description: '3 & 4 carbons — bottled LPG.', example: 'Nigerian kitchen cooking gas cylinders!'},
    ],
    characteristics: [
      'Suffix **-ane** always signals **single bonds only**.',
      '**Insoluble in water**; float as lighter fuels.',
      'Burn cleanly with **blue flame** in plentiful oxygen.',
    ],
    advantages: [
      'High energy-per-kilogram fuels powering kitchens, transport, and electricity plants.',
    ],
    disadvantages: [
      'Leaks pose severe explosion risks; burning releases **CO₂** driving climate change.',
    ],
    table: {
      title: 'The First Four Alkanes (CₙH₂ₙ₊₂)',
      headers: ['Name', 'n', 'Formula', 'State at Room Temp', 'Main Use'],
      rows: [
        ['Methane', '1', 'CH₄', 'Gas', 'Natural gas / biogas'],
        ['Ethane', '2', 'C₂H₆', 'Gas', 'Making ethene/plastics'],
        ['Propane', '3', 'C₃H₈', 'Gas', 'LPG cooking fuel'],
        ['Butane', '4', 'C₄H₁₀', 'Gas', 'Bottled cooking gas & lighters'],
      ],
    },
    diagram: {
      title: 'Displayed Formula of Methane & Ethane',
      ascii:
        '       H                 H   H\n' +
        '       |                 |   |\n' +
        '   H — C — H         H — C — C — H\n' +
        '       |                 |   |\n' +
        '       H                 H   H\n' +
        '    Methane (CH₄)     Ethane (C₂H₆)   [Single bonds ONLY!]',
      description: 'Structural stick diagrams displaying four single bonds around every carbon atom in methane and ethane.',
    },
    workedExamples: [
      {
        problem: 'Find the formula of the alkane with 6 carbon atoms (hexane) and name its bond type.',
        steps: [
          'Apply CₙH₂ₙ₊₂ with n = 6.',
          'H = 2(6) + 2 = 14.',
        ],
        answer: '**C₆H₁₄** (saturated — **single C–C bonds only**).',
      },
    ],
    keyPoints: [
      '**Hydrocarbons** = **Carbon + Hydrogen ONLY**.',
      '**Alkanes**: **CₙH₂ₙ₊₂**, saturated (**single bonds only**).',
      'Order: **Methane, Ethane, Propane, Butane** (all gases at room temp!).',
      'Complete burning → **CO₂ + H₂O**.',
    ],
    topicSummary: 'Alkanes are saturated single-bond hydrocarbons (CₙH₂ₙ₊₂) progressing smoothly from gaseous cooking fuels (methane–butane) to liquid fuels and solid waxes.',
    practiceQuestions: [
      {question: 'Define a hydrocarbon.', answer: 'A compound made exclusively of carbon and hydrogen atoms.'},
      {question: 'Write the general formula for alkanes.', answer: 'CₙH₂ₙ₊₂.'},
      {question: 'Name the first four alkanes and write their formulas.', answer: 'Methane (CH₄), Ethane (C₂H₆), Propane (C₃H₈), Butane (C₄H₁₀).'},
      {question: 'What does "saturated" mean in alkane chemistry?', answer: 'Every carbon atom forms only single covalent bonds (holding the maximum possible hydrogen atoms).'},
      {question: 'Write the formula of an alkane containing 8 carbon atoms.', answer: 'C₈H₁₈.'},
      {question: 'Name the two products of complete combustion of propane.', answer: 'Carbon dioxide (CO₂) and water (H₂O).'},
    ],
  },
  {
    id: 'jss2-chemistry-t3-s7',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 7,
    title: 'Crude Oil Refining & Uses',
    summary: 'Origin of Nigerian crude oil, fractional distillation column (boiling-point separation), key fractions from LPG down to bitumen, and oil spill care.',
    readMinutes: 12,
    notes: [
      '**Crude oil (petroleum)** is a thick dark **mixture of hydrocarbons** separated by **FRACTIONAL DISTILLATION** (exploiting **different boiling points**!).',
      '**Short chains (LOW b.p.)** rise to the **TOP** (**LPG, petrol**); **long chains (HIGH b.p.)** condense at the **BOTTOM** (**diesel, lubricating oil, bitumen**)!',
      'Nigeria’s refineries: **Port Harcourt, Warri, Kaduna** (plus Dangote Refinery, Lagos).',
    ],
    introduction:
      'Raw black crude oil poured straight out of Niger Delta wells is useless in a car tank! Inside a towering steel **fractionating column**, heat gently sorts that messy soup into **cooking gas, petrol, jet fuel, diesel, engine oil, and tarred road bitumen**!',
    definitions: [
      {term: 'Fractional Distillation', meaning: 'Separating a mixture of miscible liquids into **fractions** using differences in **boiling points**.'},
      {term: 'Fraction', meaning: 'Group of hydrocarbons sharing a **similar boiling-point range** and carbon-chain length.'},
      {term: 'Petrochemicals', meaning: 'Useful chemicals made from petroleum (**plastics, detergents, nylons, solvents, medicines**).'},
    ],
    formulas: [
      {label: 'Column Height Trend', expression: 'TOP (Cool, ~20 °C): Small chains, low b.p., runny  |  BOTTOM (Hot, ~350 °C): Long chains, high b.p., thick', notes: 'Small top fractions ignite **most easily** (most volatile!).'},
    ],
    sections: [
      {
        heading: 'How the Fractionating Column Works',
        paragraphs: [
          'Crude oil is vaporised in a furnace and piped near the **hot bottom** of a tall column. Hot vapours climb upward through cooler trays — each fraction **condenses** when it reaches the tray matching its **boiling point**! Only **bitumen** stays thick and liquid at the very bottom.',
        ],
      },
      {
        heading: 'Oil Spills & Nigeria’s Environment',
        paragraphs: [
          'Oil slicks float over Niger Delta creeks blocking **oxygen**, smothering mangroves, killing fish, and poisoning drinking water — making pipeline safety and clean-up vital!',
        ],
      },
    ],
    typesList: [
      {name: 'Refinery Gas (LPG)', description: 'Lowest b.p., C₁–C₄.', example: 'Domestic cooking gas cylinders.'},
      {name: 'Petrol (Gasoline) & Kerosene', description: 'Volatile liquid fuels.', example: 'Cars/generators; jet planes/lamps.'},
      {name: 'Diesel & Lubricating Oil', description: 'Heavier, higher b.p. liquids.', example: 'Lorries/buses; engine grease.'},
      {name: 'Bitumen (Residue)', description: 'Thick black solid/semi-solid.', example: 'Road tarring & flat roofing.'},
    ],
    characteristics: [
      'Purely **physical separation** — no chemical bonds broken!',
      'Top → bottom: **chain length ↑, boiling point ↑, viscosity ↑, darkness ↑**.',
      'Volatility and ease of ignition **decrease** going down.',
    ],
    advantages: [
      'Drives transport, aviation, power plants, plastics, fertilisers, and road infrastructure.',
    ],
    disadvantages: [
      'Finite non-renewable resource; oil spills devastate fishing communities; burning fuels drives climate change.',
    ],
    table: {
      title: 'Crude Oil Fractions (Top to Bottom)',
      headers: ['Fraction', 'Position', 'Relative B.P.', 'Everyday Use'],
      rows: [
        ['Refinery gas (LPG)', 'Top', 'Lowest (<40 °C)', 'Cooking & heating gas'],
        ['Petrol (Gasoline)', 'Upper', 'Low (~40–180 °C)', 'Car & generator fuel'],
        ['Kerosene (Paraffin)', 'Mid-upper', 'Medium (~180–250 °C)', 'Aircraft jet fuel, lamps'],
        ['Diesel', 'Mid-lower', 'Higher (~250–340 °C)', 'Trucks, trains, heavy generators'],
        ['Lubricating oil', 'Lower', 'Very high', 'Car engine oil, polishes'],
        ['Bitumen', 'Bottom', 'Highest (>350 °C)', 'Tarring asphalt roads & roofs'],
      ],
    },
    diagram: {
      title: 'Fractionating Column Temperature Gradient',
      ascii:
        '      [ ~25 °C  TOP ]  -->  Refinery Gas (LPG)    [Short, runny]\n' +
        '      [ ~120 °C     ]  -->  Petrol (Cars)\n' +
        '      [ ~220 °C     ]  -->  Kerosene (Jet fuel)\n' +
        '      [ ~300 °C     ]  -->  Diesel (Lorries)\n' +
        '      [ ~350 °C BOT ]  -->  Bitumen (Roads!)      [Long, thick]\n' +
        '           ^--- Heated Crude Oil Vapour IN',
      description: 'Vertical refinery tower marking cooling temperatures from bottom bitumen up to top LPG refinery gas.',
    },
    workedExamples: [
      {
        problem: 'Compare petrol and bitumen in terms of chain length, boiling point, and viscosity.',
        steps: [
          'Petrol exits near the TOP → short chains, low b.p., runny/volatile.',
          'Bitumen stays at the BOTTOM → very long chains, high b.p., thick/sticky.',
        ],
        answer: 'Petrol has **shorter chains, lower b.p., and lower viscosity** than bitumen.',
      },
    ],
    keyPoints: [
      'Separated by **fractional distillation** using **boiling points**.',
      'Order (top → bottom): **LPG → Petrol → Kerosene → Diesel → Lubricating oil → Bitumen**.',
      'Going down: **b.p. ↑, viscosity ↑, flammability ↓**.',
      'Crude oil also supplies **plastics, detergents, and synthetic fibres**.',
    ],
    topicSummary: 'Fractional distillation separates crude oil physically into boiling-point fractions from volatile top gases (LPG, petrol) down to heavy bottom residues (lubricating oil, road bitumen).',
    practiceQuestions: [
      {question: 'Which physical process separates crude oil into useful fractions?', answer: 'Fractional distillation.'},
      {question: 'Which property allows fractions to separate at different heights inside the tower?', answer: 'Differences in their boiling points.'},
      {question: 'List four fractions in order from top (lowest b.p.) to bottom.', answer: 'Refinery gas (LPG), petrol, kerosene, diesel (then lubricating oil, bitumen).'},
      {question: 'State the main use of (a) kerosene, (b) bitumen.', answer: '(a) Jet aircraft fuel / lamps; (b) Tarring roads and waterproofing roofs.'},
      {question: 'How does boiling point change as hydrocarbon chain length increases?', answer: 'Boiling point increases (longer chains need more heat to separate).'},
      {question: 'Give two non-fuel petrochemical products derived from crude oil.', answer: 'Plastics and detergents (or synthetic nylon, paints, solvents).'},
    ],
  },
  {
    id: 'jss2-chemistry-t3-s8',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 8,
    title: 'Air Pollution & Greenhouse Effect',
    summary: 'Major air pollutants (CO, SO₂, NOₓ, particulates, excess CO₂), acid rain formation, ozone layer vs greenhouse effect, and clean-air solutions.',
    readMinutes: 12,
    notes: [
      'Key pollutants: **CO** (poison), **SO₂ & NOₓ** (**acid rain**), **smoke/soot** (asthma), **excess CO₂ & CH₄** (**greenhouse warming**).',
      '**Acid rain** eats **limestone/marble buildings**, kills **fish**, and harms **crops/forests**.',
      'Do NOT confuse **Greenhouse Effect** (excess CO₂ traps heat → warming) with **Ozone Depletion** (CFCs thin UV shield)!',
    ],
    introduction:
      'Every generator exhaust pipe, flaring oil well, and smoky refuse fire pours invisible chemical pollutants into the shared ocean of air we breathe! Knowing the **exact chemistry of each pollutant** helps us keep Nigeria’s skies blue and lungs strong.',
    definitions: [
      {term: 'Acid Rain', meaning: 'Rainwater turned acidic (**pH < 5.6**) when **SO₂ or NOₓ** dissolve in cloud droplets.'},
      {term: 'Greenhouse Effect', meaning: 'Heat-trapping action of **CO₂, CH₄, and water vapour** keeping Earth warm (excess causes **global warming**!).'},
      {term: 'Ozone Layer', meaning: 'High atmospheric **O₃** blanket shielding living skin from harmful **solar UV radiation**.'},
    ],
    formulas: [
      {label: 'Acid Rain Chemistry', expression: 'SO₂ + H₂O -> H₂SO₃ (acidic)   |   NO₂ + H₂O -> HNO₃ (acid rain!)', notes: 'Always separate **CO₂/CH₄ (global warming)** from **SO₂/NOₓ (acid rain)** in exams!'},
    ],
    sections: [
      {
        heading: 'Three Separate Air Problems — Never Mix Them Up!',
        paragraphs: [
          '1. **Global Warming**: excess **CO₂ & CH₄** trap outgoing infrared heat. 2. **Acid Rain**: **SO₂ & NOₓ** from coal/car exhausts dissolve in rain, corroding zinc roofs & stone statues. 3. **Ozone Depletion**: old **CFCs** (fridges/sprays) break down protective high **O₃**, letting UV rays trigger **skin cancer & cataracts**!',
        ],
      },
      {
        heading: 'Practical Clean-Air Solutions for Nigeria',
        paragraphs: [
          'Shift toward **solar mini-grids & hydroelectricity**, fit **catalytic converters** inside car exhausts, stop **open bush/refuse burning**, plant **urban shade trees**, and switch to **CFC-free fridges**.',
        ],
      },
    ],
    typesList: [
      {name: 'Carbon Monoxide (CO)', description: 'Incomplete combustion.', example: 'Binds haemoglobin (fatal indoors!).'},
      {name: 'Sulphur & Nitrogen Oxides (SO₂, NOₓ)', description: 'Coal/fuel burning & car engines.', example: 'Causes **acid rain** & breathing harm.'},
      {name: 'Particulates (Soot/Dust)', description: 'Black smoke & Harmattan haze.', example: 'Triggers asthma & eye irritation.'},
    ],
    characteristics: [
      'Air pollutants travel across borders on winds.',
      '**Catalytic converters** turn deadly CO & NOₓ into safer **CO₂ + N₂**.',
      '**Planting trees** removes CO₂ naturally via photosynthesis.',
    ],
    advantages: [
      'Clean-air policies cut hospital admissions, protect roofs/crops, and slow warming.',
    ],
    disadvantages: [
      'Unchecked pollution spikes asthma, acid corrosion, crop loss, and extreme weather.',
    ],
    table: {
      title: 'Air Pollutants, Effects & Solutions',
      headers: ['Pollutant', 'Main Source', 'Major Harm', 'Fix'],
      rows: [
        ['CO', 'Incomplete engine/gen burning', 'Fatal blood poisoning', 'Ventilation, tuned engines, solar'],
        ['SO₂ / NOₓ', 'Fossil fuels / car exhausts', '**Acid rain**, lung irritation', 'Low-sulphur fuels, catalytic converters'],
        ['Excess CO₂ / CH₄', 'Oil/coal, deforestation, waste', '**Global warming / climate change**', 'Renewables, tree planting'],
        ['CFCs', 'Old fridges / aerosol sprays', '**Ozone layer hole** (UV rays)', 'CFC-free modern coolants'],
      ],
    },
    diagram: {
      title: 'Three Distinct Atmospheric Issues',
      ascii:
        '   [ CO₂, CH₄ ]  --->  Enhanced Greenhouse Effect (Global Warming)\n' +
        '   [ SO₂, NOₓ ]  --->  Dissolve in Clouds (Acid Rain pH < 5.6)\n' +
        '   [   CFCs   ]  --->  Destroy Stratospheric O₃ (More UV Rays)',
      description: 'Three-row chemical summary mapping exact pollutant gases to global warming, acid rain, and ozone depletion.',
    },
    workedExamples: [
      {
        problem: 'Match each gas to its environmental problem: (a) SO₂, (b) CO₂, (c) CFCs.',
        steps: [
          'Match chemical cause directly to effect.',
        ],
        answer: '(a) **Acid rain**; (b) **Global warming / greenhouse effect**; (c) **Ozone layer depletion**.',
      },
    ],
    keyPoints: [
      '**CO₂ / CH₄** → **greenhouse warming**; **SO₂ / NOₓ** → **acid rain**; **CFCs** → **ozone depletion**.',
      '**CO** → fatal haemoglobin poisoning.',
      'Acid rain corrodes **buildings, roofs, lakes, and crops**.',
      'Solutions: **solar/hydro, catalytic converters, trees, stop bush burning**.',
    ],
    topicSummary: 'Air pollution splits clearly into CO poisoning, SO₂/NOₓ acid rain, CO₂/CH₄ global warming, and CFC ozone thinning — tackled with clean renewable energy, catalytic converters, tree planting, and CFC-free appliances.',
    practiceQuestions: [
      {question: 'Name the two main gases responsible for acid rain.', answer: 'Sulphur dioxide (SO₂) and nitrogen oxides (NOₓ / NO₂).'},
      {question: 'State two harmful effects of acid rain.', answer: 'Corrodes limestone/marble buildings and metal roofs; acidifies lakes killing fish and damages crops/trees.'},
      {question: 'Distinguish between the greenhouse effect and ozone depletion.', answer: 'Greenhouse warming is caused by excess CO₂/CH₄ trapping heat; ozone depletion is caused by CFCs thinning the UV-blocking O₃ layer.'},
      {question: 'How do catalytic converters reduce car exhaust pollution?', answer: 'They convert toxic CO and NOₓ into far less harmful CO₂ and N₂ gases.'},
      {question: 'Give two major sources of air pollution in Nigerian cities.', answer: 'Vehicle/generator exhaust fumes and open burning of refuse/bushes.'},
      {question: 'Name two clean actions that cut CO₂ emissions.', answer: 'Switching to solar/hydro renewable energy and planting trees (plus reducing waste/energy use).'},
    ],
  },
];
