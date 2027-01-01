import type {LessonTopic} from '../../types';

export const CHEM_JSS2_T2_TOPICS: LessonTopic[] = [
  {
    id: 'jss2-chemistry-t2-s1',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 1,
    title: 'Chemical Bonding: Ionic Bonds',
    summary: 'Electron transfer from metals to non-metals, cation/anion formation, electrostatic attraction in NaCl and MgO, and ionic solid properties.',
    readMinutes: 12,
    notes: [
      '**Ionic (electrovalent) bond**: **complete TRANSFER of electron(s)** from a **METAL → NON-METAL**!',
      '**Metals LOSE** outer e⁻ → **positive CATION (+)**; **Non-metals GAIN** e⁻ → **negative ANION (−)**.',
      'Opposite charges pull together via **strong electrostatic forces** forming giant **crystalline lattices** (e.g. **NaCl, MgO**)!',
    ],
    introduction:
      'Sodium explodes in water and chlorine kills on contact — yet when sodium generously **donates 1 outer electron** to chlorine, BOTH snap into peaceful octets (`2,8` and `2,8,8`) forming crunchy **table salt (NaCl)**!',
    definitions: [
      {term: 'Ionic Bond', meaning: '**Electrostatic attraction** between oppositely charged **ions** formed by **electron transfer**.'},
      {term: 'Cation / Anion', meaning: '**Cation (+)** = electron-losing metal ion; **Anion (−)** = electron-gaining non-metal ion.'},
      {term: 'Crystal Lattice', meaning: 'Giant regular 3D repeating pattern of alternating **+ and − ions**.'},
    ],
    formulas: [
      {label: 'Electron Transfer in NaCl', expression: 'Na (2,8,1)  +  Cl (2,8,7)  --->  Na⁺ (2,8)  +  Cl⁻ (2,8,8)', notes: 'Memory aid: **LEO** (*Lose Electrons = Oxidation/Positive*); **Cat**ions are **Paws-itive** (+)!'},
    ],
    sections: [
      {
        heading: 'Four Classic Properties of Ionic Compounds',
        paragraphs: [
          '1. **Hard crystalline solids** with **HIGH melting & boiling points** (strong electrostatic bonds!). 2. Mostly **soluble in water**. 3. Do **NOT conduct electricity when SOLID** (ions are locked in place!). 4. **DO conduct electricity when MOLTEN or DISSOLVED (aq)** because ions become **free to move**!',
        ],
      },
      {
        heading: 'Example: Magnesium Chloride (MgCl₂)',
        paragraphs: [
          '**Mg (2,8,2)** needs to lose **2 electrons**, while each **Cl (2,8,7)** accepts only **1** — so **1 Mg atom feeds 2 Cl atoms**, producing **Mg²⁺ + 2Cl⁻ = MgCl₂**!',
        ],
      },
    ],
    typesList: [
      {name: 'NaCl (1:1 transfer)', description: '1 electron moves Na → Cl.', example: 'Table salt (m.p. 801 °C).'},
      {name: 'MgO (2:2 transfer)', description: '2 electrons move Mg → O.', example: 'Very high m.p. (2,852 °C — Mg²⁺ & O²⁻ pull strongly!).'},
      {name: 'CaCl₂ / MgCl₂ (1:2)', description: '1 metal atom feeds 2 non-metal atoms.', example: 'Two Cl⁻ anions balance one Mg²⁺ cation.'},
    ],
    characteristics: [
      'Formed strictly between **metal + non-metal**.',
      'Conducts **ONLY when molten or aqueous** — NEVER solid!',
      'Brittle crystals shatter when hammered (like-charges line up and repel!).',
    ],
    advantages: [
      'Supplies essential electrolytes (Na⁺, K⁺, Ca²⁺), baking soda, fertilisers, and glass materials.',
    ],
    disadvantages: [
      'Brittle under sharp impact; molten salts require huge furnace energy.',
    ],
    table: {
      title: 'Formation of Common Ionic Compounds',
      headers: ['Compound', 'Electron Donor (Metal)', 'Electron Receiver (Non-metal)', 'Ions Formed'],
      rows: [
        ['NaCl', 'Na (2,8,1) loses 1 e⁻', 'Cl (2,8,7) gains 1 e⁻', 'Na⁺ and Cl⁻'],
        ['MgO', 'Mg (2,8,2) loses 2 e⁻', 'O (2,6) gains 2 e⁻', 'Mg²⁺ and O²⁻'],
        ['MgCl₂', 'Mg loses 2 e⁻', 'Two Cl gain 1 e⁻ each', 'Mg²⁺ and 2Cl⁻'],
        ['K₂O', 'Two K lose 1 e⁻ each', 'O gains 2 e⁻', '2K⁺ and O²⁻'],
      ],
    },
    diagram: {
      title: 'Dot-and-Cross Transfer: Na -> Cl',
      ascii:
        '   Na (2,8,1)  --[ 1 e- ]-->  Cl (2,8,7)\n' +
        '       ===>   [ Na ]⁺ (2,8)   [ Cl ]⁻ (2,8,8)\n' +
        '              Strong electrostatic attraction!',
      description: 'Electron-transfer sketch moving sodium’s single outer electron to chlorine, yielding oppositely charged Na⁺ and Cl⁻ octet ions.',
    },
    workedExamples: [
      {
        problem: 'Explain why solid sodium chloride does NOT light a bulb in a circuit, whereas salty water DOES.',
        steps: [
          'In **solid NaCl**, Na⁺ and Cl⁻ ions are **fixed tightly** inside a lattice and cannot move.',
          'When **dissolved in water**, ions break **free to move** and carry electric charge!',
        ],
        answer: 'Solid ions are locked in place; aqueous ions are **free to move and conduct electricity**.',
      },
    ],
    keyPoints: [
      '**Ionic bond** = **electron transfer** (**metal → non-metal**).',
      '**Cation (+)** loses electrons; **Anion (−)** gains electrons.',
      '**High m.p./b.p.**, usually water-soluble, **crystalline & brittle**.',
      'Conducts electricity **ONLY when molten or aqueous** (mobile ions!).',
    ],
    topicSummary: 'Ionic bonding transfers electrons from metals to non-metals, creating oppositely charged ions locked in high-melting crystal lattices that conduct electricity once molten or dissolved.',
    practiceQuestions: [
      {question: 'Define an ionic (electrovalent) bond.', answer: 'The strong electrostatic attraction between positive and negative ions formed by the transfer of electrons from a metal to a non-metal.'},
      {question: 'What charge ion does Magnesium (2, 8, 2) form?', answer: 'Mg²⁺ (loses 2 outer electrons).'},
      {question: 'State two properties of ionic compounds.', answer: 'High melting/boiling points and conduct electricity when molten or dissolved in water (also crystalline, brittle, usually soluble in water).'},
      {question: 'Why does molten NaCl conduct electricity?', answer: 'Its Na⁺ and Cl⁻ ions are free to move and carry electric charge.'},
      {question: 'How many chlorine atoms react with one calcium atom (2, 8, 8, 2)?', answer: 'Two chlorine atoms, forming CaCl₂.'},
      {question: 'Distinguish between a cation and an anion.', answer: 'A cation is a positively charged ion (formed by losing electrons); an anion is negatively charged (formed by gaining electrons).'},
    ],
  },
  {
    id: 'jss2-chemistry-t2-s2',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 2,
    title: 'Chemical Bonding: Covalent Bonds',
    summary: 'Electron sharing between non-metals (H₂, Cl₂, H₂O, CH₄, O₂, N₂), single/double/triple bonds, and contrasting covalent vs ionic properties.',
    readMinutes: 12,
    notes: [
      '**Covalent bond**: **SHARING of electron pair(s)** between **two NON-METAL atoms**!',
      '1 shared pair = **single bond (H–H)** | 2 pairs = **double bond (O=O)** | 3 pairs = **triple bond (N≡N)**.',
      'Simple covalent molecules (**H₂O, CO₂, CH₄**): **LOW melting/boiling points**, **DO NOT conduct electricity**!',
    ],
    introduction:
      'What happens when **two non-metals** meet and **NEITHER** wants to give up electrons? They compromise — they **share pairs of outer electrons** so both atoms feel complete! That peaceful partnership builds **water, oxygen, DNA, and plastics**!',
    definitions: [
      {term: 'Covalent Bond', meaning: 'Shared **pair(s) of outer electrons** between **non-metal atoms**.'},
      {term: 'Molecule', meaning: 'Neutral group of two or more **covalently bonded atoms** (e.g. H₂O, CO₂, O₂).'},
      {term: 'Intermolecular Force', meaning: '**Weak pull** between separate small molecules — easily broken at low heat!'},
    ],
    formulas: [
      {label: 'Famous Covalent Bonds', expression: 'H—H (single)   |   O=O (double)   |   N≡N (triple)', notes: 'Each straight line represents **ONE shared pair (2 electrons)**!'},
    ],
    sections: [
      {
        heading: 'Why Water & CO₂ Have Low Boiling Points',
        paragraphs: [
          'The covalent bonds *inside* an H₂O molecule are super strong, **BUT** boiling only snaps the **weak forces BETWEEN separate molecules** — taking very little heat energy!',
        ],
      },
      {
        heading: 'Why Covalent Molecules Don’t Conduct Electricity',
        paragraphs: [
          'Simple covalent substances contain **neutral molecules** — **NO free ions** and **NO delocalised electrons** — so pure distilled water, sugar, oil, and wax are electrical **insulators**!',
        ],
      },
    ],
    typesList: [
      {name: 'Single Covalent (1 pair)', description: '2 electrons shared.', example: 'H₂, Cl₂, HCl, CH₄, H₂O.'},
      {name: 'Double Covalent (2 pairs)', description: '4 electrons shared.', example: 'O₂ (O=O), CO₂ (O=C=O).'},
      {name: 'Triple Covalent (3 pairs)', description: '6 electrons shared.', example: 'N₂ (N≡N — super strong & unreactive!).'},
    ],
    characteristics: [
      'Formed between **non-metal + non-metal**.',
      'Often **gases, liquids, or soft low-melting solids** at room temp.',
      'Usually **insoluble in water** (soluble in petrol/ethanol — except sugar/ethanol/HCl!).',
    ],
    advantages: [
      'Forms water, breathable oxygen, proteins, medicines, fuels, and plastics.',
    ],
    disadvantages: [
      'Simple covalent fuels (petrol, LPG) evaporate quickly and ignite easily.',
    ],
    table: {
      title: 'Ionic vs Simple Covalent Compounds',
      headers: ['Property', 'Ionic (e.g. NaCl)', 'Simple Covalent (e.g. CH₄, CO₂)'],
      rows: [
        ['Elements involved', 'Metal + Non-metal', 'Non-metal + Non-metal'],
        ['Bond mechanism', '**Transfer** of electrons', '**Sharing** of electrons'],
        ['Melting / Boiling point', '**High** (strong lattice)', '**Low** (weak intermolecular forces)'],
        ['Electrical conductivity', 'Yes (molten / aqueous)', '**No** (no free ions/electrons)'],
        ['Water solubility', 'Mostly soluble', 'Mostly insoluble (except sugar/HCl)'],
      ],
    },
    diagram: {
      title: 'Shared Pairs in H₂, H₂O, and O₂',
      ascii:
        '   Hydrogen (H₂):   H : H        ==>  H—H   (1 shared pair)\n' +
        '   Water (H₂O):     H : O : H    ==>  H—O—H (2 single bonds)\n' +
        '   Oxygen (O₂):     O :: O       ==>  O=O   (1 double bond)',
      description: 'Dot-pair and line-bond sketches illustrating single bonds in H₂ and H₂O and a double bond in O₂.',
    },
    workedExamples: [
      {
        problem: 'Classify each as ionic or covalent and predict conductivity: (a) CaO, (b) CH₄ (methane), (c) KBr.',
        steps: [
          '(a) Metal (Ca) + non-metal (O) → Ionic (conducts molten/aq).',
          '(b) Non-metal (C) + non-metal (H) → Covalent (non-conductor).',
          '(c) Metal (K) + non-metal (Br) → Ionic (conducts molten/aq).',
        ],
        answer: '(a) Ionic; (b) Covalent; (c) Ionic.',
      },
    ],
    keyPoints: [
      '**Covalent bond** = **sharing electron pair(s)** (**non-metal + non-metal**).',
      'Single (`—`, 2e⁻), Double (`=`, 4e⁻), Triple (`≡`, 6e⁻).',
      '**Low m.p./b.p.** due to weak **intermolecular forces**.',
      '**No free ions** → simple covalent molecules are **non-conductors**.',
    ],
    topicSummary: 'Covalent bonding joins non-metal atoms by sharing single, double, or triple electron pairs, producing low-melting, electrically insulating simple molecules.',
    practiceQuestions: [
      {question: 'Define a covalent bond.', answer: 'A chemical bond formed by the sharing of one or more pairs of outer electrons between non-metal atoms.'},
      {question: 'How many shared electron pairs exist in N₂ (N≡N)?', answer: 'Three shared pairs (6 electrons total — a triple bond).'},
      {question: 'Why do simple covalent gases like CO₂ have very low boiling points?', answer: 'Only weak intermolecular forces hold separate molecules together, so little heat separates them.'},
      {question: 'State two differences between ionic and covalent compounds.', answer: 'Ionic compounds transfer electrons (metal + non-metal) and have high m.p./conduct molten; covalent share electrons (non-metals) and have low m.p./do not conduct.'},
      {question: 'Give two examples of covalent molecules.', answer: 'Water (H₂O) and methane (CH₄) (also CO₂, O₂, H₂, Cl₂).'},
      {question: 'Why does pure sugar dissolved in pure water NOT conduct electricity?', answer: 'Sugar is a covalent molecule that stays neutral in water without forming free charged ions.'},
    ],
  },
  {
    id: 'jss2-chemistry-t2-s3',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 3,
    title: 'Acids, Bases & Salts Deep Dive',
    summary: 'H⁺ vs OH⁻ definitions, pH scale (0–14) & universal indicator colours, strong vs weak acids/bases, and the 3 classic acid reactions.',
    readMinutes: 13,
    notes: [
      '**Acids** produce **H⁺ ions** in water (**pH < 7**, blue litmus → **RED**).',
      '**Alkalis** (soluble bases) produce **OH⁻ ions** in water (**pH > 7**, red litmus → **BLUE**).',
      '**Neutralization**: **Acid + Base → Salt + Water** (**pH = 7**).',
    ],
    introduction:
      'Sharp **lime juice**, stinging **ant bites**, slippery **black soap**, and table **salt** are all linked by the chemistry of **H⁺ and OH⁻ ions**! Let us master the **pH scale** and the **three golden acid reactions**.',
    definitions: [
      {term: 'Acid', meaning: 'Substance producing **hydrogen ions (H⁺)** in aqueous solution (**HCl, H₂SO₄, HNO₃**).'},
      {term: 'Base / Alkali', meaning: '**Base** = metal oxide/hydroxide neutralising acids; **Alkali** = **water-soluble base** releasing **OH⁻** (**NaOH, KOH, NH₃**).'},
      {term: 'pH Scale', meaning: '0–14 acidity scale: **0–6 acidic**, **7 neutral**, **8–14 alkaline**.'},
    ],
    formulas: [
      {label: 'Three Classic Acid Reactions', expression: 'Acid + Metal -> Salt + H₂ | Acid + Base -> Salt + H₂O | Acid + Carbonate -> Salt + H₂O + CO₂', notes: 'Memorise all three equations — tested every single year!'},
    ],
    sections: [
      {
        heading: 'Strong vs Weak Acids',
        paragraphs: [
          '**Strong acids** (**HCl, H₂SO₄, HNO₃**) ionise **completely** (pH 0–2, corrosive!). **Weak acids** (**citric acid** in oranges, **ethanoic acid** in vinegar) ionise **partially** (pH 3–6, safe in food!).',
        ],
      },
      {
        heading: 'Everyday Neutralization in Nigeria',
        paragraphs: [
          'Farmers add **slaked lime (Ca(OH)₂)** to sweeten overly acidic soil. **Antacid tablets** (Mg(OH)₂) soothe excess stomach acid (indigestion). **Fluoride toothpaste** (mildly alkaline) neutralises plaque acid on teeth!',
        ],
      },
    ],
    typesList: [
      {name: 'Mineral Acids (Strong)', description: 'HCl, H₂SO₄, HNO₃.', example: 'Car batteries (H₂SO₄), lab reagents.'},
      {name: 'Organic Acids (Weak)', description: 'Natural plant/food acids.', example: 'Citric (lime), acetic (vinegar), tartaric.'},
      {name: 'Normal / Acidic Salts', description: 'Formed replacing H⁺ with metal/NH₄⁺.', example: 'NaCl, MgSO₄, CuSO₄.'},
    ],
    characteristics: [
      'Acids taste **sour** (lab: NEVER taste!), react with metals to fizz **H₂**.',
      'Alkalis feel **soapy/slippery**, turn red litmus **BLUE**.',
      'All **alkalis are bases**, **NOT all bases are alkalis** (e.g. CuO is an insoluble base!).',
    ],
    advantages: [
      'Neutralization saves acidic farmland, treats heartburn, and safely cleans chemical spills.',
    ],
    disadvantages: [
      'Strong mineral acids and caustic soda (NaOH) cause severe flesh burns and blind eyes.',
    ],
    table: {
      title: 'Indicators & pH Colour Guide',
      headers: ['Indicator', 'Acidic (pH < 7)', 'Neutral (pH 7)', 'Alkaline (pH > 7)'],
      rows: [
        ['Litmus', '**Red**', 'Purple', '**Blue**'],
        ['Methyl orange', 'Red / Pink', 'Orange', 'Yellow'],
        ['Phenolphthalein', 'Colourless', 'Colourless', 'Pink'],
        ['Universal indicator', 'Red (0–2) / Orange-Yellow (3–6)', '**Green (7)**', 'Blue (8–11) / Purple (12–14)'],
      ],
    },
    diagram: {
      title: 'The pH Scale (0 to 14)',
      ascii:
        '   0   1   2   3   4   5   6   7   8   9  10  11  12  13  14\n' +
        '   |<---- Strong -- Weak --->| N |<--- Weak -- Strong ---->\n' +
        '     HCl/H₂SO₄    Lemon/Vinegar  H₂O  Soap/NH₃    NaOH/Bleach',
      description: 'Horizontal pH scale from strong red acids (0) through neutral green water (7) to strong purple alkalis (14).',
    },
    workedExamples: [
      {
        problem: 'Write a balanced equation for dilute hydrochloric acid reacting with calcium carbonate (marble chips).',
        steps: [
          'Acid + Carbonate → Salt + Water + CO₂.',
          'HCl + CaCO₃ → CaCl₂ + H₂O + CO₂.',
          'Balance Cl & H by putting 2 before HCl.',
        ],
        answer: '**2HCl(aq) + CaCO₃(s) → CaCl₂(aq) + H₂O(l) + CO₂(g)**.',
      },
    ],
    keyPoints: [
      'Acids = **H⁺** (pH < 7); Alkalis = **OH⁻** (pH > 7); Neutral = **pH 7**.',
      '**Metal → H₂**; **Base → Water**; **Carbonate → Water + CO₂**.',
      'All alkalis are bases, NOT all bases dissolve in water.',
      'Use **lime** for acidic soil and **antacids** for stomach acid.',
    ],
    topicSummary: 'Acids (H⁺, pH < 7) and bases/alkalis (OH⁻, pH > 7) are tracked via indicators and pH, neutralizing cleanly into salts and water while reacting distinctly with metals and carbonates.',
    practiceQuestions: [
      {question: 'Distinguish between a base and an alkali.', answer: 'A base neutralises acids; an alkali is a water-soluble base that releases OH⁻ ions.'},
      {question: 'What colour does Universal Indicator turn in (a) HCl, (b) pure water, (c) NaOH?', answer: '(a) Red; (b) Green; (c) Blue/Purple.'},
      {question: 'Write the word equation for Acid + Metal.', answer: 'Acid + Metal → Salt + Hydrogen gas.'},
      {question: 'Which gas fizzes off when acid reacts with calcium carbonate?', answer: 'Carbon dioxide (CO₂ — turns limewater milky).'},
      {question: 'Give one real-world use of neutralization in Nigerian farming.', answer: 'Adding slaked lime (calcium hydroxide) to reduce excess acidity in soil.'},
      {question: 'Name two strong mineral acids used in school labs.', answer: 'Hydrochloric acid (HCl) and sulphuric acid (H₂SO₄) (or nitric acid HNO₃).'},
    ],
  },
  {
    id: 'jss2-chemistry-t2-s4',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 4,
    title: 'Salt Preparation Methods',
    summary: 'Choosing the right method to prepare pure dry salts: excess insoluble base/metal, titration (for Na/K/NH₄ salts), and precipitation (for insoluble salts).',
    readMinutes: 12,
    notes: [
      '**Three salt-making routes** depend on **SOLUBILITY**!',
      '1. **Insoluble salt** (e.g. BaSO₄, AgCl) → **Precipitation** (*mix 2 soluble salts → filter → wash → dry!*).',
      '2. **Soluble salt of Na/K/NH₄** → **Titration** (acid + alkali + indicator!). 3. **Other soluble salts** (CuSO₄, ZnSO₄) → **Excess insoluble solid + acid**!',
    ],
    introduction:
      'Want bright blue **copper(II) sulphate crystals** or pure snowy **barium sulphate**? You cannot pick random chemicals blindly — one clever **solubility decision tree** tells chemists the exact winning recipe every time!',
    definitions: [
      {term: 'Titration', meaning: 'Controlled neutralization mixing **exact measured volumes** of acid and soluble alkali using an **indicator**.'},
      {term: 'Precipitation', meaning: 'Mixing two **aqueous soluble salts** to form an **insoluble solid (precipitate)**.'},
      {term: 'Crystallisation', meaning: 'Gently evaporating a solution to **saturation**, cooling so pure **crystals** grow, then drying with filter paper.'},
    ],
    formulas: [
      {label: 'Salt Solubility Golden Keys', expression: 'ALL Na⁺, K⁺, NH₄⁺ & NO₃⁻ are SOLUBLE  |  AgCl, PbCl₂, BaSO₄, PbSO₄, CaSO₄ are INSOLUBLE', notes: 'Most **carbonates (CO₃²⁻)** are insoluble EXCEPT Na, K, NH₄!'},
    ],
    sections: [
      {
        heading: 'Making Blue CuSO₄ Crystals (Excess Base Method)',
        paragraphs: [
          'Warm dilute **H₂SO₄** and add **EXCESS black CuO powder** until unreacted solid remains (**proves ALL acid is used up!**). **Filter** out excess CuO, gently heat blue filtrate to **concentrate**, cool to grow **crystals**, blot dry!',
        ],
      },
      {
        heading: 'Why Titration Repeats Without Indicator',
        paragraphs: [
          'Run titration once WITH indicator to record exact volume needed, **then repeat identically WITHOUT indicator** so your pure NaCl crystals are **not stained pink or yellow**!',
        ],
      },
    ],
    typesList: [
      {name: 'Precipitation', description: 'Soluble + Soluble → Insoluble salt ↓.', example: 'AgNO₃(aq) + NaCl(aq) → AgCl(s)↓ + NaNO₃(aq).'},
      {name: 'Excess Solid + Acid', description: 'Metal / Oxide / Carbonate + Acid.', example: 'Zn + H₂SO₄ → ZnSO₄; CuO + H₂SO₄ → CuSO₄.'},
      {name: 'Titration (Alkali + Acid)', description: 'Strictly for **Na, K, NH₄** salts.', example: 'NaOH + HCl → NaCl + H₂O.'},
    ],
    characteristics: [
      'Never react **Na or K metals** directly with acid — **EXPLOSIVE**!',
      'Adding **excess solid** guarantees zero leftover unreacted acid.',
      'Wash precipitates with **distilled water** before drying.',
    ],
    advantages: [
      'Produces ultra-pure medicines, fertilisers, laboratory crystals, and photographic salts.',
    ],
    disadvantages: [
      'Evaporating hydrated crystals completely to dryness drives off water and destroys nice blue crystals (*CuSO₄ turns white!*).',
    ],
    table: {
      title: 'Choosing the Right Salt Preparation Route',
      headers: ['Target Salt', 'Solubility', 'Best Method', 'Example Reactants'],
      rows: [
        ['Barium sulphate (BaSO₄)', 'Insoluble', '**Precipitation**', 'BaCl₂(aq) + Na₂SO₄(aq)'],
        ['Sodium chloride (NaCl)', 'Soluble (Group I)', '**Titration**', 'NaOH(aq) + HCl(aq)'],
        ['Copper(II) sulphate', 'Soluble', '**Excess insoluble base**', 'CuO(s) + H₂SO₄(aq)'],
        ['Zinc chloride (ZnCl₂)', 'Soluble', '**Excess metal**', 'Zn(s) + HCl(aq)'],
      ],
    },
    diagram: {
      title: 'Salt Preparation Decision Tree',
      ascii:
        '            Is the salt SOLUBLE in water?\n' +
        '              /                    \\\n' +
        '            NO                     YES\n' +
        '            |                       |\n' +
        '     [ PRECIPITATION ]       Contains Na+, K+, or NH4+?\n' +
        '    (Filter, wash, dry)        /             \\\n' +
        '                             YES              NO\n' +
        '                              |                |\n' +
        '                       [ TITRATION ]   [ EXCESS SOLID + ACID ]\n' +
        '                       (Acid + Alkali)  (Filter & crystallise)',
      description: 'Three-branch flowchart choosing precipitation, titration, or excess solid + acid based on salt solubility and cation.',
    },
    workedExamples: [
      {
        problem: 'Why do we add EXCESS copper(II) oxide to warm sulphuric acid when making CuSO₄?',
        steps: [
          'Adding excess solid guarantees **every single molecule of acid reacts**.',
          'Since CuO is insoluble, the unused excess is effortlessly removed by **filtration**!',
        ],
        answer: 'To ensure **all the acid is completely neutralised**; excess CuO is simply filtered off.',
      },
    ],
    keyPoints: [
      '**Insoluble salt** → **Precipitation** (filter, wash, dry).',
      '**Na / K / NH₄ soluble salt** → **Titration** (acid + alkali).',
      '**Other soluble salt** → **Excess insoluble base/carbonate/metal + acid**.',
      'All **NO₃⁻, Na⁺, K⁺, NH₄⁺** salts are water-soluble.',
    ],
    topicSummary: 'Pure salt synthesis follows solubility: precipitation isolates insoluble salts, titration makes Group I/ammonium salts safely, and excess insoluble base/metal + acid builds all other soluble crystals.',
    practiceQuestions: [
      {question: 'Which method prepares insoluble silver chloride (AgCl)?', answer: 'Precipitation (mixing two soluble salts such as AgNO₃ and NaCl, then filtering, washing, and drying).'},
      {question: 'Which method safely prepares soluble potassium nitrate (KNO₃)?', answer: 'Titration (using KOH alkali and HNO₃ acid).'},
      {question: 'Why must potassium metal NEVER be added directly to dilute acid?', answer: 'Group I potassium reacts violently/explosively with acid.'},
      {question: 'Name two salts that are insoluble in water.', answer: 'Silver chloride (AgCl) and barium sulphate (BaSO₄) (also PbSO₄, CaCO₃).'},
      {question: 'In titration, why do we repeat the reaction without indicator after finding exact volumes?', answer: 'To obtain a pure uncontaminated salt free from indicator dye.'},
      {question: 'Why are crystals cooled gently rather than boiled completely dry?', answer: 'Gentle cooling forms large pure crystals and preserves water of crystallisation.'},
    ],
  },
  {
    id: 'jss2-chemistry-t2-s5',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 5,
    title: 'Rates of Reaction Factors',
    summary: 'Collision theory basics and the five factors controlling reaction speed: temperature, concentration, surface area (particle size), pressure, and catalysts.',
    readMinutes: 12,
    notes: [
      '**Collision theory**: reactions happen when particles **collide with enough energy (activation energy)**!',
      '5 rate boosters: **↑ Temperature**, **↑ Concentration**, **↑ Surface Area (powder!)**, **↑ Pressure (gases)**, **Catalyst**.',
      'A **catalyst** speeds up a reaction **without being used up** (lowers **activation energy**!).',
    ],
    introduction:
      'Why does **powdered sugar** dissolve instantly while a cube sits stubbornly in tea? Why does **food spoil fast in Lagos heat** yet stay fresh inside a fridge? One simple idea — **how often particles bump hard** — explains every reaction speed in the universe!',
    definitions: [
      {term: 'Rate of Reaction', meaning: 'How **fast** reactants are used up or products form (**change ÷ time**).'},
      {term: 'Activation Energy', meaning: 'Minimum **energy hurdle** colliding particles need in order to react.'},
      {term: 'Catalyst', meaning: 'Substance that **speeds up** a reaction by lowering activation energy while staying **chemically unchanged**.'},
    ],
    formulas: [
      {label: 'Average Rate Formula', expression: 'Rate = Volume of gas (or mass lost)  ÷  Time taken (s)', notes: 'Units: **cm³/s** or **g/s** — **steepest curve = FASTEST rate!**'},
    ],
    sections: [
      {
        heading: 'How Each of the 5 Factors Works',
        paragraphs: [
          '**Temperature ↑**: particles move **faster** → **more frequent AND harder collisions**. **Concentration ↑**: more particles packed per cm³ → more bumps per second. **Powder vs lumps**: crushing **increases exposed surface area**. **Pressure ↑** (gases only): squeezes gas particles closer. **Catalyst** (e.g. **MnO₂** in H₂O₂ breakdown): gives an **easier pathway** with lower activation energy!',
        ],
      },
      {
        heading: 'Reading a Gas-Volume vs Time Graph',
        paragraphs: [
          'Every reaction starts **steepest** (reactants most concentrated), curves flatter as reactants run out, and goes **completely flat (horizontal)** the instant the reaction **stops**! Same mass of reactant → **same final gas volume**, just reached **earlier** when faster!',
        ],
      },
    ],
    typesList: [
      {name: 'Fast Reactions', description: 'Fireworks, acid + magnesium, explosions.', example: 'Completed in seconds.'},
      {name: 'Slow Reactions', description: 'Rusting iron, rock weathering, fermenting wine.', example: 'Takes days to years.'},
      {name: 'Catalysts', description: 'Chemical & biological (enzymes!).', example: 'MnO₂ for O₂; Iron for NH₃.'},
    ],
    characteristics: [
      'A catalyst changes **speed ONLY** — NOT final product amount!',
      'Crushing big marble chips → **faster CO₂**, **same total CO₂** (if same mass!).',
      'Reactions stop once the **limiting reactant** runs out.',
    ],
    advantages: [
      'Industrial catalysts save massive fuel bills making fertilisers, soaps, and fuels.',
    ],
    disadvantages: [
      'Fine flour/coal dust has huge surface area — can cause deadly factory **dust explosions**!',
    ],
    table: {
      title: 'Five Factors Affecting Reaction Rate',
      headers: ['Factor Changed', 'Effect on Collisions', 'Rate Effect'],
      rows: [
        ['Higher Temperature', 'Faster + more energetic hits', 'Faster ↑'],
        ['Higher Concentration', 'More particles per unit volume', 'Faster ↑'],
        ['Smaller pieces (Powder)', 'Larger exposed surface area', 'Faster ↑'],
        ['Higher Gas Pressure', 'Gas molecules crowded closer', 'Faster ↑'],
        ['Add Catalyst', 'Lowers **activation energy**', 'Faster ↑ (reused!)'],
      ],
    },
    diagram: {
      title: 'Gas Volume vs Time Curve (Powder vs Lumps)',
      ascii:
        '   Vol\n' +
        '    |        .--------  (Powder: steep, finishes FIRST)\n' +
        '    |       /    .----  (Lumps: gentler, finishes LATER)\n' +
        '    |      /   /\n' +
        '    |     /  /          SAME final height (equal mass!)\n' +
        '    +--------------------> Time',
      description: 'Dual reaction-rate curves comparing steep fast powder reaction versus slower lumps reaching an identical plateau.',
    },
    workedExamples: [
      {
        problem: 'In an experiment, 60 cm³ of CO₂ is produced in 15 seconds. Calculate the average reaction rate.',
        steps: [
          'Rate = Volume ÷ Time = 60 cm³ ÷ 15 s = 4 cm³/s.',
        ],
        answer: '**4 cm³/s**.',
      },
    ],
    keyPoints: [
      'Particles must collide with **≥ activation energy**.',
      'Boost rate: **↑ temp, ↑ conc, powder (surface area), ↑ pressure, catalyst**.',
      '**Catalyst** lowers activation energy and is **NOT used up**.',
      'Graph **steepness = rate**; **flat line = reaction finished**.',
    ],
    topicSummary: 'Reaction rates depend on collision frequency and energy — accelerated by higher temperature, concentration, surface area, pressure, or reusable catalysts that lower activation energy.',
    practiceQuestions: [
      {question: 'Name the five main factors affecting the rate of a chemical reaction.', answer: 'Temperature, concentration, surface area (particle size), gas pressure, and catalysts.'},
      {question: 'Define a catalyst.', answer: 'A substance that speeds up a chemical reaction by lowering activation energy without being chemically used up.'},
      {question: 'Why does powdered CaCO₃ fizz faster with acid than one big lump of equal mass?', answer: 'Powder has a far larger exposed surface area, causing more frequent collisions per second.'},
      {question: 'If you double the temperature, does a reaction produce double the final gas?', answer: 'No — it only produces the SAME total amount of gas in less time (faster rate).'},
      {question: 'Name the catalyst used to speed up O₂ release from hydrogen peroxide.', answer: 'Manganese(IV) oxide (MnO₂).'},
      {question: '80 cm³ of H₂ collects in 20 s. Find the average rate.', answer: '80 ÷ 20 = 4 cm³/s.'},
    ],
  },
  {
    id: 'jss2-chemistry-t2-s6',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 6,
    title: 'Exothermic vs Endothermic Reactions',
    summary: 'Separating heat-releasing exothermic processes (combustion, neutralization) from heat-absorbing endothermic ones (cold packs, photosynthesis) via thermometer shifts.',
    readMinutes: 11,
    notes: [
      '**EXothermic**: heat **EXITS** to surroundings → **thermometer temperature RISES (+ΔT)** (*burning, neutralization, respiration*).',
      '**ENdothermic**: heat **ENters** from surroundings → **thermometer temperature DROPS (−ΔT)** (*photosynthesis, instant cold packs, thermal decomposition*).',
      'Easy word trick: **EX = EXit (hot)**; **EN = ENter (cold)**!',
    ],
    introduction:
      'Strike a match and warmth rushes straight to your fingers (**exothermic**). Crack a sports **instant cold pack** and the bag turns icy cold in seconds (**endothermic**)! Every chemical reaction either **pays out heat** or **absorbs heat**.',
    definitions: [
      {term: 'Exothermic Reaction', meaning: 'Reaction that **releases heat energy** to its surroundings, **raising temperature**.'},
      {term: 'Endothermic Reaction', meaning: 'Reaction that **absorbs heat energy** from its surroundings, **lowering temperature**.'},
    ],
    formulas: [
      {label: 'Thermometer Sign Test', expression: 'Temp RISES (T_final > T_start) -> EXOTHERMIC  |  Temp DROPS (T_final < T_start) -> ENDOTHERMIC', notes: 'Measured cleanly inside an **insulated polystyrene cup** to stop heat loss!'},
    ],
    sections: [
      {
        heading: 'Bond Breaking vs Bond Making',
        paragraphs: [
          '**Breaking** old chemical bonds **absorbs energy** (endothermic). **Making** new bonds **releases energy** (exothermic). Whichever is larger decides the overall reaction sign!',
        ],
      },
      {
        heading: 'Familiar Examples Around Us',
        paragraphs: [
          '**Exothermic**: burning petrol/gas, acid + alkali neutralization, respiration, concrete setting, rusting. **Endothermic**: **photosynthesis**, baking bread, dissolving **ammonium nitrate** in water (cold pack!), heating **CaCO₃** (thermal decomposition).',
        ],
      },
    ],
    typesList: [
      {name: 'Exothermic (Heat Out)', description: 'Feels warm/hot; ΔT positive.', example: 'Combustion, neutralization, hand-warmer packs.'},
      {name: 'Endothermic (Heat In)', description: 'Feels cool/cold; ΔT negative.', example: 'Photosynthesis, NH₄NO₃ + water, ice melting.'},
    ],
    characteristics: [
      'In **exothermic**, products hold **LESS stored energy** than reactants.',
      'In **endothermic**, products hold **MORE stored energy** than reactants.',
      'Use a **polystyrene cup + lid** in lab tests for accurate temperature changes.',
    ],
    advantages: [
      'Exothermic fuels heat homes and run engines; endothermic packs treat sprained ankles instantly.',
    ],
    disadvantages: [
      'Runaway exothermic reactions risk fires and thermal explosions if uncooled.',
    ],
    table: {
      title: 'Exothermic vs Endothermic Comparison',
      headers: ['Feature', 'Exothermic', 'Endothermic'],
      rows: [
        ['Heat flow', 'OUT to surroundings', 'IN from surroundings'],
        ['Thermometer reading', '**Rises** (gets hotter)', '**Falls** (gets colder)'],
        ['Product vs reactant energy', 'Products LOWER', 'Products HIGHER'],
        ['Examples', 'Burning, neutralization, respiration', 'Photosynthesis, cold pack, CaCO₃ heating'],
      ],
    },
    diagram: {
      title: 'Energy Level Comparison',
      ascii:
        '   EXOTHERMIC (heat out):         ENDOTHERMIC (heat in):\n' +
        '    [Reactants]                      [Products]\n' +
        '         \\ (gives heat)                  ^\n' +
        '          v                              | (absorbs heat)\n' +
        '         [Products]                  [Reactants]',
      description: 'Energy-step diagrams showing exothermic reactions dropping in stored energy and endothermic reactions rising.',
    },
    workedExamples: [
      {
        problem: 'A student adds solid ammonium chloride to 20 cm³ of water at 26 °C. The thermometer drops to 19 °C. Classify the change and calculate ΔT.',
        steps: [
          'Temperature fell from 26 °C → 19 °C (heat absorbed from water).',
          'Change = 26 − 19 = 7 °C drop.',
        ],
        answer: '**Endothermic** process (temperature dropped by **7 °C**).',
      },
    ],
    keyPoints: [
      '**EXothermic** = heat **EXits** → **temperature RISES**.',
      '**ENdothermic** = heat **ENters** → **temperature DROPS**.',
      'Burning & neutralization = **exothermic**; photosynthesis & cold packs = **endothermic**.',
      'Measure with a **polystyrene cup** to minimise heat leaks.',
    ],
    topicSummary: 'Exothermic reactions release energy raising surrounding temperature (combustion, neutralization), whereas endothermic reactions absorb energy lowering temperature (photosynthesis, cold packs).',
    practiceQuestions: [
      {question: 'Define exothermic and endothermic reactions.', answer: 'Exothermic releases heat to surroundings (temp rises); endothermic absorbs heat from surroundings (temp falls).'},
      {question: 'Is acid + alkali neutralization exothermic or endothermic?', answer: 'Exothermic (the solution gets noticeably warmer).'},
      {question: 'Is photosynthesis exothermic or endothermic? Explain.', answer: 'Endothermic, because green leaves absorb sunlight energy to convert CO₂ and water into glucose.'},
      {question: 'Water starts at 25 °C and rises to 34 °C after adding a chemical. Classify it.', answer: 'Exothermic (+9 °C rise).'},
      {question: 'Why do labs prefer polystyrene cups over glass beakers for heat-change tests?', answer: 'Polystyrene is a strong thermal insulator, preventing heat escaping or entering during measurement.'},
      {question: 'Give one everyday practical use of an endothermic process.', answer: 'Instant sports cold packs (ammonium nitrate dissolving in water) to soothe sprains.'},
    ],
  },
  {
    id: 'jss2-chemistry-t2-s7',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 7,
    title: 'Water Hardness & Softening',
    summary: 'Hard vs soft water (soap scum test), dissolved Ca²⁺/Mg²⁺ ions, temporary vs permanent hardness, softening methods, and real pros/cons.',
    readMinutes: 11,
    notes: [
      '**Soft water** lathers easily with soap; **Hard water** resists lathering and forms white **SCUM**!',
      'Caused by dissolved **Ca²⁺** and **Mg²⁺** ions picked up from limestone/gypsum rocks.',
      '**Temporary hardness** (`HCO₃⁻`) → removed by **BOILING**! **Permanent hardness** (`SO₄²⁻/Cl⁻`) → **washing soda (Na₂CO₃)** or **ion exchange / distillation**!',
    ],
    introduction:
      'Have you noticed how rainwater makes fluffy foam instantly with tiny soap, while some borehole waters leave stubborn flaky white **scum** and **crusty kettles**? That is **hard water** — caused by tiny dissolved calcium and magnesium salts!',
    definitions: [
      {term: 'Hard Water', meaning: 'Water containing dissolved **Ca²⁺ or Mg²⁺ ions** that fails to lather easily with soap.'},
      {term: 'Temporary Hardness', meaning: 'Hardness from **calcium/magnesium hydrogencarbonate** (`Ca(HCO₃)₂`) — removed simply by **boiling**.'},
      {term: 'Permanent Hardness', meaning: 'Hardness from **CaSO₄ / MgSO₄ / chlorides** — **NOT removed by boiling**!'},
    ],
    formulas: [
      {label: 'Boiling Temporary Hardness', expression: 'Ca(HCO₃)₂(aq)  --(heat)-->  CaCO₃(s)↓ (scale!) + H₂O(l) + CO₂(g)', notes: 'That insoluble **CaCO₃** forms white **furring/scale** inside kettles!'},
    ],
    sections: [
      {
        heading: 'How to Soften Permanent Hardness',
        paragraphs: [
          '1. Add **washing soda (Na₂CO₃)** — precipitates Ca²⁺/Mg²⁺ out as insoluble carbonates. 2. **Ion-exchange resin** swaps Ca²⁺/Mg²⁺ cleanly for harmless **Na⁺** ions. 3. **Distillation** removes ALL dissolved ions (expensive for whole towns!).',
        ],
      },
      {
        heading: 'Surprisingly, Hard Water Has Health Benefits!',
        paragraphs: [
          'Dissolved **Ca²⁺** builds **strong bones and teeth**, reduces heart-disease risk slightly, and **tastes fresher** than flat distilled water!',
        ],
      },
    ],
    typesList: [
      {name: 'Soft Water', description: 'Low Ca²⁺/Mg²⁺; instant rich lather.', example: 'Rainwater, distilled water.'},
      {name: 'Temporary Hard', description: 'Contains Ca(HCO₃)₂ / Mg(HCO₃)₂.', example: 'Softened by **boiling** or slaked lime.'},
      {name: 'Permanent Hard', description: 'Contains CaSO₄ / MgSO₄.', example: 'Softened by **Na₂CO₃** or ion exchange.'},
    ],
    characteristics: [
      'Both temporary & permanent hardness are softened by **washing soda, ion exchange, or distillation**.',
      '**Boiling** fixes **ONLY temporary** hardness.',
      'Test hardness using equal drops of **liquid soap** and shaking equally.',
    ],
    advantages: [
      'Hard water supplies calcium for **bones/teeth**, improves taste, and coats old lead pipes slightly.',
    ],
    disadvantages: [
      'Wastes soap forming **scum**, ruins stained white clothes, and blocks kettles/boilers with **limescale**!',
    ],
    table: {
      title: 'Temporary vs Permanent Water Hardness',
      headers: ['Feature', 'Temporary Hardness', 'Permanent Hardness'],
      rows: [
        ['Dissolved salt', 'Ca(HCO₃)₂ / Mg(HCO₃)₂', 'CaSO₄ / MgSO₄ / CaCl₂'],
        ['Removed by boiling?', '**YES**', '**NO**'],
        ['Removed by Na₂CO₃?', 'YES', 'YES'],
        ['Removed by ion exchange?', 'YES', 'YES'],
      ],
    },
    diagram: {
      title: 'Soap Shake Test: Soft vs Hard Water',
      ascii:
        '   [ Tube A: Soft ]      [ Tube B: Hard ]\n' +
        '    ~~~~ LATHER ~~~~       .. white SCUM ..\n' +
        '    | clear water  |       | cloudy water |\n' +
        '    (Easy foam ✓)          (Wastes soap!)',
      description: 'Side-by-side test tubes comparing tall fluffy soap lather in soft water against flaky white scum in hard water.',
    },
    workedExamples: [
      {
        problem: 'A borehole water sample still forms scum AFTER boiling and cooling. What type of hardness is it and how can you soften it?',
        steps: [
          'Boiling removes temporary hardness only.',
          'Scum persisting after boiling proves **permanent hardness**.',
        ],
        answer: '**Permanent hardness** — soften using **washing soda (Na₂CO₃)**, **ion exchange**, or **distillation**.',
      },
    ],
    keyPoints: [
      'Hardness = dissolved **Ca²⁺ / Mg²⁺** ions resisting soap lather.',
      '**Temporary** (`HCO₃⁻`) → **boiling** softens it.',
      '**Permanent** (`SO₄²⁻/Cl⁻`) → **Na₂CO₃, ion exchange, or distillation**.',
      'Pro: **strong bones/teeth**; Con: **soap scum & kettle limescale**.',
    ],
    topicSummary: 'Hard water owes its scum and kettle scale to dissolved Ca²⁺ and Mg²⁺ salts — temporary hardness clears on boiling, permanent hardness requires washing soda, ion exchange, or distillation.',
    practiceQuestions: [
      {question: 'Name the two dissolved metal ions responsible for water hardness.', answer: 'Calcium (Ca²⁺) and magnesium (Mg²⁺) ions.'},
      {question: 'How can you test in the lab whether water is hard or soft?', answer: 'Shake equal volumes with soap solution: soft water lathers easily, while hard water forms scum and little lather.'},
      {question: 'Distinguish between temporary and permanent hardness.', answer: 'Temporary hardness (hydrogencarbonates) is removed by boiling; permanent hardness (sulphates/chlorides) is not removed by boiling.'},
      {question: 'Name two methods that remove permanent hardness.', answer: 'Adding washing soda (Na₂CO₃) and ion-exchange resin (or distillation).'},
      {question: 'State one advantage of drinking hard water.', answer: 'Provides dissolved calcium for strong bones and teeth (also pleasant taste).'},
      {question: 'What is the white deposit formed inside kettles boiled with temporary hard water?', answer: 'Calcium carbonate (limescale / furring).'},
    ],
  },
  {
    id: 'jss2-chemistry-t2-s8',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 8,
    title: 'Carbon Forms (Diamond & Graphite)',
    summary: 'Allotropes of carbon: contrasting giant covalent structures, bonding (4 vs 3 bonds), hardness, electrical conductivity, and real-world uses.',
    readMinutes: 11,
    notes: [
      '**Allotropes** = **different structural forms** of the **SAME element** in the same physical state!',
      '**Diamond**: each C forms **4 strong bonds** (**tetrahedral**) → **HARDEST natural substance**, **NO conductivity**!',
      '**Graphite**: each C forms **3 bonds** in **slippery hexagonal layers** with **1 free delocalised electron** → **SOFT/lubricant**, **CONDUCTS electricity**!',
    ],
    introduction:
      'Hold a sparkling **diamond ring** beside your humble **HB pencil lead** — unbelievably, **both are 100% pure CARBON atoms!** Only how those atoms link together turns soft dark writing lead into the hardest crystal on Earth!',
    definitions: [
      {term: 'Allotropes', meaning: 'Different structural arrangements of the **same element** in the same state (**diamond & graphite**).'},
      {term: 'Delocalised Electron', meaning: 'Free-moving outer electron sliding **between graphite layers**, allowing **electricity to flow**.'},
    ],
    formulas: [
      {label: 'Carbon Bonding Contrast', expression: 'Diamond: 4 bonds/C (rigid 3D, insulator)   |   Graphite: 3 bonds/C (layers + free e-, conductor!)', notes: 'Both burn in pure oxygen to give the **EXACT same gas**: **C + O₂ → CO₂**!'},
    ],
    sections: [
      {
        heading: 'Why Graphite Is Slippery & Conductive',
        paragraphs: [
          'Weak forces sit between graphite’s flat hexagonal sheets — so layers **slide right off onto paper** when you write (or grease hot machinery!). Meanwhile, each carbon’s **4th unused electron** glides freely across sheets, making graphite a rare **non-metal conductor** used for **battery & electrolysis electrodes**!',
        ],
      },
      {
        heading: 'Amorphous Carbon Forms',
        paragraphs: [
          'Charcoal, soot (carbon black), and coke are non-crystalline (**amorphous**) carbon used for **cooking fuel, water/air filters (activated charcoal), and iron extraction**.',
        ],
      },
    ],
    typesList: [
      {name: 'Diamond', description: '4 bonds per C; rigid tetrahedral 3D lattice.', example: 'Jewellery, glass cutters, oil-rig drill bits.'},
      {name: 'Graphite', description: '3 bonds per C; flat sheets + free electrons.', example: 'Pencil leads, dry lubricant, electrodes.'},
      {name: 'Fullerenes / Charcoal', description: 'Cage/nanotube & porous carbon forms.', example: 'Water purifiers, printing ink, tyres.'},
    ],
    characteristics: [
      'Both have **VERY HIGH melting points** (>3,500 °C — giant covalent structures!).',
      'Both are **insoluble in water**.',
      'Only **graphite conducts electricity** (diamond locks ALL 4 outer e⁻ in bonds).',
    ],
    advantages: [
      'Diamond cuts steel/rock effortlessly; graphite lubricates scorching engines without burning like oil.',
    ],
    disadvantages: [
      'Diamond is extremely expensive; graphite flakes easily under pressure.',
    ],
    table: {
      title: 'Diamond vs Graphite Side-by-Side',
      headers: ['Property', 'Diamond', 'Graphite'],
      rows: [
        ['Bonds per C atom', '**4** (tetrahedral 3D)', '**3** (hexagonal layers)'],
        ['Appearance', 'Clear, sparkling crystal', 'Dark grey, shiny/opaque'],
        ['Hardness', '**Hardest** natural material', 'Soft, slippery (layers slide)'],
        ['Conducts electricity?', '**NO** (no free electrons)', '**YES** (delocalised electrons!)'],
        ['Main uses', 'Jewellery, drills, glass cutters', 'Pencils, electrodes, lubricants'],
      ],
    },
    diagram: {
      title: 'Diamond 3D Mesh vs Graphite Layers',
      ascii:
        '   DIAMOND (4 bonds, rigid):       GRAPHITE (3 bonds, sheets):\n' +
        '          C                         === C-C-C-C ===   (strong)\n' +
        '        / | \\                       ... weak gap ...  (free e-!)\n' +
        '       C--C--C                      === C-C-C-C ===   (slides!)',
      description: 'Structural contrast showing diamond’s interlocked 3D lattice versus graphite’s slippery stacked hexagonal sheets.',
    },
    workedExamples: [
      {
        problem: 'How can a chemist prove cleanly that BOTH diamond and graphite are made of pure carbon?',
        steps: [
          'Burn equal masses of each strongly in **excess pure oxygen**.',
          'Both burn completely leaving zero ash and give **only CO₂ gas** (turns limewater milky!).',
        ],
        answer: 'Burn both in excess pure O₂ — each produces **ONLY CO₂** (equal mass for equal sample!).',
      },
    ],
    keyPoints: [
      '**Allotropes** = same element, different structures (**diamond & graphite**).',
      '**Diamond**: **4 bonds**, hardest, **insulator** (drills, jewellery).',
      '**Graphite**: **3 bonds**, slippery layers, **conductor** (electrodes, pencils).',
      'Both are **giant covalent** with **very high melting points**.',
    ],
    topicSummary: 'Carbon’s allotropes prove structure controls properties: diamond’s 4-bonded 3D lattice creates unmatched hardness and insulation, while graphite’s 3-bonded layers slide smoothly and conduct electricity.',
    practiceQuestions: [
      {question: 'Define allotropes.', answer: 'Different structural forms of the same element existing in the same physical state.'},
      {question: 'Why does graphite conduct electricity while diamond does not?', answer: 'Each carbon in graphite bonds to only 3 others, leaving 1 free delocalised electron per atom; diamond uses all 4 outer electrons in tight bonds.'},
      {question: 'Why is graphite used as a dry lubricant and in pencils?', answer: 'Only weak forces hold its hexagonal layers together, allowing layers to slide off easily.'},
      {question: 'State two industrial uses of diamond.', answer: 'Glass cutters and rock/oil-drilling bits (also jewellery).'},
      {question: 'Why do both diamond and graphite have very high melting points?', answer: 'Both are giant covalent structures requiring huge energy to break strong C–C bonds.'},
      {question: 'What gas forms when pure graphite burns completely in excess oxygen?', answer: 'Carbon dioxide (CO₂).'},
    ],
  },
];
