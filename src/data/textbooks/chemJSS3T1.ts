import type {LessonTopic} from '../../types';

export const CHEM_JSS3_T1_TOPICS: LessonTopic[] = [
  {
    id: 'jss3-chemistry-t1-s1',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'chemistry',
    order: 2,
    title: 'Atomic Structure & Valency Review',
    summary: 'Compute protons, neutrons, electrons, write K/L/M/N shells (2,8,8,2), identify isotopes, and deduce exact valency for elements 1–20.',
    readMinutes: 12,
    notes: [
      'Atoms contain protons (+1, mass 1), neutrons (0, mass 1) in the nucleus, and electrons (−1, negligible mass) in shells.',
      'Atomic number Z = number of protons (= electrons in a neutral atom).',
      'Mass number A = protons + neutrons ⇒ Neutrons = A − Z.',
      'Shell filling (first 20 elements): max 2 (K), 8 (L), 8 (M), 2 (N).',
      'Valency = electrons lost, gained, or shared to reach a stable full outer shell (Metals 1–3 lose; Non-metals 5–7 gain: valency = 8 − outer e⁻!).',
    ],
    introduction:
      'Every formula in chemistry—H₂O, NaCl, MgO, CaCO₃—is locked in automatically by one tiny number: the atom’s outer electrons! Knowing atomic structure and valency lets you build ANY compound formula without rote guessing.',
    definitions: [
      { term: 'Atomic Number (Z)', meaning: 'The number of protons inside an atom’s nucleus (defines the element!).' },
      { term: 'Mass Number (A)', meaning: 'The total count of protons plus neutrons inside an atom’s nucleus.' },
      { term: 'Isotopes', meaning: 'Atoms of the same element having the same atomic number (protons) but different mass numbers (neutrons), e.g., ¹²C and ¹⁴C.' },
      { term: 'Valency', meaning: 'The combining power of an element, determined by electrons lost, gained, or shared to achieve an octet/duplet.' },
    ],
    formulas: [
      { label: 'Neutron count', expression: 'n = A − Z', notes: 'Mass number minus atomic number.' },
      { label: 'Non-metal valency', expression: 'Valency = 8 − outer electrons', notes: 'E.g., Oxygen (2,6): valency = 8 − 6 = 2.' },
    ],
    sections: [
      {
        heading: 'Using the Swap-and-Drop Valency Rule',
        paragraphs: [
          'Write both symbols with their valencies above (e.g., Al³ and O²), then swap the numbers diagonally downward to get **Al₂O₃**! If both valencies share a factor (like Mg² and O²), simplify to lowest ratio **MgO**!'
        ],
      },
    ],
    typesList: [
      { name: 'Protons (+)', description: 'Mass 1, inside nucleus.', example: 'Defines element identity' },
      { name: 'Neutrons (0)', description: 'Mass 1, inside nucleus.', example: 'Varies in isotopes' },
      { name: 'Electrons (−)', description: 'Mass ≈ 1/1840, shell orbits.', example: 'Controls chemical bonding' },
    ],
    characteristics: [
      'Neutral atoms always have equal protons and electrons.',
      'Isotopes share identical chemical properties (same outer electrons!).',
      'Group 0 noble gases have valency 0 (already full shells).',
    ],
    advantages: [
      'Swap-and-drop valency generates exact compound formulas effortlessly.',
    ],
    disadvantages: [
      'Confusing mass number with atomic number flips neutron counts wrong.',
    ],
    table: {
      title: 'Electron Configuration & Valency Examples',
      headers: ['Element', 'Z', 'Shells', 'Valency', 'Ion Formed'],
      rows: [
        ['Sodium (Na)', '11', '2, 8, 1', '1', 'Na⁺'],
        ['Magnesium (Mg)', '12', '2, 8, 2', '2', 'Mg²⁺'],
        ['Aluminium (Al)', '13', '2, 8, 3', '3', 'Al³⁺'],
        ['Oxygen (O)', '8', '2, 6', '2', 'O²⁻'],
        ['Chlorine (Cl)', '17', '2, 8, 7', '1', 'Cl⁻'],
        ['Argon (Ar)', '18', '2, 8, 8', '0', 'None (stable)'],
      ],
    },
    diagram: {
      title: 'Sodium Atom (Z = 11: 2, 8, 1)',
      ascii:
`          (e⁻)           Outer shell: 1 e⁻ (loses 1 → Na⁺)
       .--------.
      /  (2,8)   \\
     |  [11p,12n] |      Nucleus: 11 protons, 12 neutrons
      \\__________/`,
      description: 'Losing its single outermost electron leaves sodium with a stable full 2, 8 noble-gas configuration.',
    },
    workedExamples: [
      {
        problem: 'Find protons, neutrons, and electrons in ³⁵₁₇Cl.',
        steps: ['Z = 17 → 17p, 17e⁻. Neutrons = 35 − 17 = 18n.'],
        answer: '17 protons, 18 neutrons, 17 electrons.',
      },
      {
        problem: 'Use valency swap to write formulas for (a) magnesium chloride and (b) calcium oxide.',
        steps: ['(a) Mg² Cl¹ → MgCl₂. (b) Ca² O² → simplify 2:2 → CaO.'],
        answer: '(a) MgCl₂; (b) CaO.',
      },
      {
        problem: 'Why do isotopes ¹²₆C and ¹⁴₆C react identically chemically?',
        steps: ['Same proton count (6) = same electrons (2,4).'],
        answer: 'They have identical electron arrangements (2, 4), which determine chemical reactions.',
      },
    ],
    keyPoints: [
      'Neutrons = A − Z.',
      'First 20 shells fill 2, 8, 8, 2.',
      'Non-metal valency = 8 − outer e⁻.',
      'Swap-and-drop valencies and simplify ratios to write compound formulas.',
    ],
    topicSummary: 'Atomic structure and shell electrons directly govern isotopes, ion charges, valencies, and chemical formula writing across the entire chemistry syllabus.',
    practiceQuestions: [
      { question: 'Calculate protons, neutrons, and electrons in ²³₁₁Na.', answer: '11 protons, 12 neutrons, 11 electrons.' },
      { question: 'Write the electron shell configuration of calcium (Z = 20) and state its valency.', answer: '2, 8, 8, 2; valency = 2.' },
      { question: 'Define isotopes with one example.', answer: 'Atoms of the same element with equal proton numbers but different neutron/mass numbers (e.g., ³⁵Cl and ³⁷Cl).' },
      { question: 'Write the chemical formula of aluminium oxide (Al valency 3, O valency 2).', answer: 'Al₂O₃.' },
      { question: 'Why is the valency of neon (2, 8) equal to zero?', answer: 'Its outermost electron shell is completely full, so it does not lose, gain, or share electrons.' },
      { question: 'Find the valency of sulphur (Z = 16).', answer: 'Shells: 2, 8, 6 ⇒ 8 − 6 = 2.' },
    ],
  },
  {
    id: 'jss3-chemistry-t1-s2',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'chemistry',
    order: 3,
    title: 'Writing & Balancing Chemical Equations',
    summary: 'Balance chemical equations by adjusting coefficients ONLY (never subscripts!), add state symbols (s, l, g, aq), and classify reaction types.',
    readMinutes: 12,
    notes: [
      'Law of Conservation of Mass: atoms are neither created nor destroyed — total atoms of each element MUST match on both sides!',
      'Adjust ONLY big front COEFFICIENTS — NEVER change tiny subscript numbers inside formulas (H₂O ≠ H₂O₂)!',
      'Four state symbols: (s) solid, (l) liquid, (g) gas, (aq) aqueous dissolved in water.',
      'Balance metals first, non-metals next, then hydrogen, and oxygen LAST.',
      'Core reaction types: synthesis, decomposition, single displacement, neutralisation, combustion.',
    ],
    introduction:
      'Think of a balanced chemical equation as an exact kitchen recipe where zero atoms can vanish into thin air or pop out of nowhere! Balancing cleanly prepares you for every mole, gas, and titration calculation in senior chemistry.',
    definitions: [
      { term: 'Reactants / Products', meaning: 'Reactants sit on the LEFT (starting substances); products sit on the RIGHT (substances formed).' },
      { term: 'Coefficient', meaning: 'Large number placed IN FRONT of a formula multiplying ALL atoms in that entire molecule.' },
      { term: 'Subscript', meaning: 'Small number tucked inside a formula showing fixed atomic ratios (NEVER change to balance!).' },
    ],
    formulas: [
      { label: 'Balancing golden rule', expression: 'Change COEFFICIENTS ✅  |  NEVER change SUBSCRIPTS ❌', notes: 'E.g., 2H₂O means 4 H and 2 O.' },
    ],
    sections: [
      {
        heading: 'Counting Polyatomic Ions as Single Units',
        paragraphs: [
          'If a group like **(SO₄)** or **(NO₃)** appears intact on both sides of the arrow, balance the whole SO₄²⁻ bundle as ONE unit instead of splitting sulphur and oxygen separately—saves huge time!'
        ],
      },
    ],
    typesList: [
      { name: 'Synthesis (Combination)', description: 'A + B → AB.', example: '2Mg + O₂ → 2MgO' },
      { name: 'Decomposition', description: 'AB → A + B (heat/electricity).', example: 'CaCO₃ → CaO + CO₂' },
      { name: 'Neutralisation', description: 'Acid + Base → Salt + Water.', example: 'HCl + NaOH → NaCl + H₂O' },
      { name: 'Displacement', description: 'More reactive replaces less reactive.', example: 'Zn + CuSO₄ → ZnSO₄ + Cu' },
    ],
    characteristics: [
      'Total mass of reactants = total mass of products in a closed system.',
      'Always finish with smallest whole-number coefficients.',
    ],
    advantages: [
      'Equations predict exact reactant quantities and gas volumes accurately.',
    ],
    disadvantages: [
      'Altering subscripts creates entirely wrong chemicals (e.g., turning water H₂O into toxic peroxide H₂O₂).',
    ],
    table: {
      title: 'State Symbols Reference',
      headers: ['Symbol', 'Meaning', 'Example'],
      rows: [
        ['(s)', 'Solid / precipitate', 'CaCO₃(s), Fe(s)'],
        ['(l)', 'Pure liquid', 'H₂O(l), C₂H₅OH(l)'],
        ['(g)', 'Gas', 'O₂(g), CO₂(g), H₂(g)'],
        ['(aq)', 'Dissolved in water', 'NaCl(aq), HCl(aq)'],
      ],
    },
    diagram: {
      title: 'Balanced Atom Tally: 2H₂ + O₂ → 2H₂O',
      ascii:
`   LEFT (Reactants):  H = 4,  O = 2
   RIGHT (Products):  H = 4,  O = 2    ✓ BALANCED!`,
      description: 'Putting coefficient 2 in front of H₂ and H₂O preserves every single hydrogen and oxygen atom.',
    },
    workedExamples: [
      {
        problem: 'Balance: Fe + O₂ → Fe₂O₃.',
        steps: [
          'Oxygen shows 2 on left vs 3 on right → LCM = 6: put 3 before O₂ and 2 before Fe₂O₃.',
          'Now Fe shows 2 × 2 = 4 on right → put 4 before Fe on left.',
        ],
        answer: '4Fe + 3O₂ → 2Fe₂O₃.',
      },
      {
        problem: 'Balance: Mg(s) + HCl(aq) → MgCl₂(aq) + H₂(g).',
        steps: ['Cl and H each need 2 on left → put 2 before HCl.'],
        answer: 'Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g).',
      },
      {
        problem: 'Balance: CH₄ + O₂ → CO₂ + H₂O.',
        steps: ['C balanced (1). Put 2 before H₂O (gives 4 H). Now O on right = 2 + 2 = 4 → put 2 before O₂.'],
        answer: 'CH₄ + 2O₂ → CO₂ + 2H₂O.',
      },
    ],
    keyPoints: [
      'Adjust ONLY front coefficients — never subscripts.',
      'Order: Metals → Non-metals → H → O last.',
      'Know state symbols: (s), (l), (g), (aq).',
    ],
    topicSummary: 'Balanced equations uphold conservation of mass using front coefficients and state symbols, forming the exact language of all quantitative chemistry.',
    practiceQuestions: [
      { question: 'Why must chemical equations always be balanced?', answer: 'To obey the Law of Conservation of Mass (atoms cannot be created or destroyed in chemical reactions).' },
      { question: 'Balance: N₂ + H₂ → NH₃.', answer: 'N₂ + 3H₂ → 2NH₃.' },
      { question: 'Balance: Na + H₂O → NaOH + H₂.', answer: '2Na + 2H₂O → 2NaOH + H₂.' },
      { question: 'Balance: CaCO₃ + HCl → CaCl₂ + H₂O + CO₂.', answer: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂.' },
      { question: 'What does the state symbol (aq) mean?', answer: 'Aqueous — dissolved in water.' },
      { question: 'Why is changing H₂O to H₂O₂ to balance oxygen wrong?', answer: 'Changing subscripts turns water into a completely different chemical (hydrogen peroxide).' },
    ],
  },
  {
    id: 'jss3-chemistry-t1-s3',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'chemistry',
    order: 4,
    title: 'Periodic Table Trends (Groups I, VII, 0)',
    summary: 'Explain reactivity trends going down Group I alkali metals (more reactive!), Group VII halogens (less reactive!), and inert Group 0 noble gases.',
    readMinutes: 11,
    notes: [
      'Group I (Alkali Metals: Li, Na, K): 1 outer e⁻; reactivity INCREASES down the group (outer e⁻ is farther from nucleus & lost more easily!).',
      'Group VII (Halogens: F, Cl, Br, I): 7 outer e⁻; reactivity DECREASES down the group (harder to pull in an extra e⁻ into a larger atom!).',
      'Group 0 (Noble Gases: He, Ne, Ar): full outer shell → completely inert; boiling points rise going down.',
      'Halogen physical states at room temp: Cl₂ (yellow-green gas), Br₂ (red-brown liquid), I₂ (dark grey solid!).',
    ],
    introduction:
      'Going DOWN Group I makes metals fizz ever more violently in water—yet going DOWN Group VII makes non-metals calmer and LESS reactive! Both opposite trends come from the exact same simple atomic distance rule.',
    definitions: [
      { term: 'Alkali Metals', meaning: 'Soft, low-density Group I metals reacting vigorously with water to form alkaline hydroxides and H₂ gas.' },
      { term: 'Halogens', meaning: 'Diatomic Group VII non-metals ("salt-formers") that react with metals to form halide salts.' },
      { term: 'Displacement Reaction (Halogens)', meaning: 'A more reactive halogen kicks out a less reactive halide from solution (e.g., Cl₂ + 2KBr → 2KCl + Br₂).' },
    ],
    formulas: [
      { label: 'Alkali metal + water', expression: '2Na + 2H₂O → 2NaOH + H₂↑', notes: 'Turns red litmus blue (alkaline!).' },
    ],
    sections: [
      {
        heading: 'Opposite Reactivity Trends Explained Simply',
        paragraphs: [
          'Atoms gain shells going down every group. A **Group I metal** wants to **LOSE** 1 electron—a bigger atom holds that outer electron weakly, so it flies off easily (K > Na > Li!). A **Group VII halogen** wants to **GAIN** 1 electron—a smaller atom pulls the incoming electron tightly close to the nucleus (F > Cl > Br > I!).'
        ],
      },
    ],
    typesList: [
      { name: 'Group I (Li, Na, K)', description: 'Soft metals, stored under oil, float on water.', example: 'K burns with lilac flame on water' },
      { name: 'Group VII (F, Cl, Br, I)', description: 'Gas → liquid → solid down group; colour darkens.', example: 'Chlorine kills water germs' },
      { name: 'Group 0 (He, Ne, Ar)', description: 'Monatomic inert gases.', example: 'Helium balloons, argon bulbs' },
    ],
    characteristics: [
      'Group I reactivity UP ↓ (increases downward); melting point drops downward.',
      'Group VII reactivity DOWN ↓ (decreases downward); boiling point rises downward.',
      'All halogens exist as diatomic molecules (Cl₂, Br₂, I₂).',
    ],
    advantages: [
      'Trends let you predict reactions of rare elements like rubidium or astatine instantly.',
    ],
    disadvantages: [
      'Reversing the trend direction between Group I and Group VII is a classic exam slip.',
    ],
    table: {
      title: 'Comparing Groups I, VII, and 0',
      headers: ['Feature', 'Group I (Alkali)', 'Group VII (Halogens)', 'Group 0 (Noble)'],
      rows: [
        ['Outer electrons', '1', '7', '2 (He) or 8 (full)'],
        ['Reactivity going down', 'INCREASES ↑', 'DECREASES ↓', 'Unreactive throughout'],
        ['How they react', 'Lose 1 e⁻ → M⁺', 'Gain 1 e⁻ → X⁻', 'Do not react'],
        ['Example use', 'Na in streetlights/salt', 'Cl₂ water treatment', 'He balloons, Ar lamps'],
      ],
    },
    diagram: {
      title: 'Opposite Reactivity Arrows',
      ascii:
`   GROUP I (Metals):   Li -> Na -> K   [MORE reactive down! easier to lose e⁻]
   GROUP VII (Non-m):  F  -> Cl -> Br -> I [LESS reactive down! harder to gain e⁻]`,
      description: 'Greater atomic radius helps metals lose electrons faster yet hinders non-metals from attracting electrons.',
    },
    workedExamples: [
      {
        problem: 'Explain why potassium (K) reacts more violently with cold water than sodium (Na).',
        steps: ['K has more shells → outer electron farther from positive nucleus → weaker pull → lost much more easily.'],
        answer: 'Potassium’s outer electron sits further from the nucleus with more shielding, so it is lost far more easily than sodium’s.',
      },
      {
        problem: 'Will bromine water react with potassium chloride solution (KCl)?',
        steps: ['Compare Cl vs Br: chlorine is ABOVE bromine, so Cl is MORE reactive than Br.'],
        answer: 'No reaction — bromine is less reactive than chlorine and cannot displace chloride ions.',
      },
      {
        problem: 'State the room-temperature physical state and colour of Cl₂, Br₂, and I₂.',
        steps: ['Gas → liquid → solid down Group VII.'],
        answer: 'Chlorine: pale yellow-green gas; Bromine: red-brown liquid; Iodine: dark grey-black solid.',
      },
    ],
    keyPoints: [
      'Group I reactivity INCREASES downward (Li < Na < K).',
      'Group VII reactivity DECREASES downward (F > Cl > Br > I).',
      'Halogens get darker and higher-boiling downward (gas → liquid → solid).',
      'Group 0 noble gases are inert due to full outer shells.',
    ],
    topicSummary: 'Atomic size and shell shielding explain why alkali metals turn fiercer down Group I, halogens grow calmer down Group VII, and noble gases stay chemically unreactive.',
    practiceQuestions: [
      { question: 'Why does reactivity increase going down Group I?', answer: 'More electron shells place the single outer electron further from the nucleus, weakening attraction so it is lost more easily.' },
      { question: 'Predict what happens when chlorine gas bubbles into aqueous KI.', answer: 'Chlorine displaces iodine (2KI + Cl₂ → 2KCl + I₂), turning the solution brown.' },
      { question: 'Write the balanced equation for sodium reacting with water.', answer: '2Na + 2H₂O → 2NaOH + H₂.' },
      { question: 'Why are noble gases used inside lightbulbs and weather balloons?', answer: 'Because they are unreactive (full outer shells), so bulbs do not burn out and helium cannot ignite.' },
      { question: 'Arrange F, I, Br, Cl in order of decreasing reactivity.', answer: 'F > Cl > Br > I.' },
      { question: 'Why are alkali metals stored under paraffin oil?', answer: 'To shield them from reacting rapidly with moisture and oxygen in open air.' },
    ],
  },
  {
    id: 'jss3-chemistry-t1-s4',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'chemistry',
    order: 5,
    title: 'Ionic, Covalent & Metallic Bonding',
    summary: 'Contrast electron transfer (ionic), sharing (covalent), and sea-of-delocalised-electrons (metallic) bonding and link them to melting points and conduction.',
    readMinutes: 12,
    notes: [
      'Ionic bond (metal + non-metal): TRANSFER of e⁻ → cations (+) & anions (−) held by strong electrostatic attraction (e.g., NaCl, MgO).',
      'Covalent bond (non-metal + non-metal): SHARING of electron pairs (e.g., H₂O, CO₂, CH₄, O₂).',
      'Metallic bond (metal atoms): positive metal ion lattice bathed in a mobile "sea" of delocalised electrons (e.g., Cu, Fe, Al).',
      'Ionic solids conduct ONLY when molten or dissolved in water (ions free to move!) — NOT when solid.',
      'Simple covalent molecules have low melting points and do NOT conduct electricity.',
    ],
    introduction:
      'Why does table salt shatter into crystals and dissolve in soup, while candle wax melts gently on a spoon, and copper wires bend cleanly to carry electricity? All three physical personalities stem straight from how their atoms bond together!',
    definitions: [
      { term: 'Ionic (Electrovalent) Bond', meaning: 'Strong electrostatic attraction between oppositely charged ions formed by electron transfer from metal to non-metal.' },
      { term: 'Covalent Bond', meaning: 'Strong bond formed when two non-metal atoms share one or more pairs of electrons.' },
      { term: 'Metallic Bond', meaning: 'Attraction between positive metal cations and a surrounding mobile sea of delocalised valence electrons.' },
    ],
    formulas: [
      { label: 'Bond identifier', expression: 'M + NM → Ionic | NM + NM → Covalent | M + M → Metallic', notes: 'Works cleanly for 95% of BECE compounds!' },
    ],
    sections: [
      {
        heading: 'Explaining Melting Points & Electrical Conductivity',
        paragraphs: [
          'Ionic lattices (NaCl) hold huge 3D grids of +/− attractions → **very high melting points**, conduct electricity **ONLY when molten/aqueous** because fixed solid ions cannot move! Simple covalent molecules (H₂O, CO₂) have weak forces *between* molecules → **low melting/boiling points** and **non-conductors**. Metals hold mobile delocalised electrons → **conduct electricity even when solid**, plus bend smoothly (malleable/ductile) because ion layers slide past each other.'
        ],
      },
    ],
    typesList: [
      { name: 'Ionic', description: 'Metal transfers e⁻ to non-metal.', example: 'NaCl, MgO, CaCl₂' },
      { name: 'Covalent', description: 'Non-metals share electron pairs.', example: 'H₂, O₂ (double), N₂ (triple), H₂O, CO₂' },
      { name: 'Metallic', description: 'Positive ions + delocalised electron sea.', example: 'Copper, aluminium, iron, gold' },
    ],
    characteristics: [
      'Solid NaCl does NOT conduct — ions are locked tightly in place.',
      'Molten/aqueous NaCl conducts strongly — mobile ions carry charge.',
      'Double covalent bond shares 2 pairs (4 e⁻); triple shares 3 pairs (6 e⁻).',
    ],
    advantages: [
      'Predicts solubility, conductivity, and hardness directly from element positions.',
    ],
    disadvantages: [
      'Mistaking weak intermolecular forces for breaking strong internal covalent bonds when boiling water.',
    ],
    table: {
      title: 'Bonding Types Master Comparison',
      headers: ['Property', 'Ionic (NaCl)', 'Simple Covalent (H₂O/CO₂)', 'Metallic (Cu/Fe)'],
      rows: [
        ['Elements involved', 'Metal + Non-metal', 'Non-metal + Non-metal', 'Metal atoms only'],
        ['Mechanism', 'Electron transfer', 'Electron sharing', 'Delocalised e⁻ sea'],
        ['Melting point', 'Very high', 'Low (many gases/liquids)', 'Usually high'],
        ['Conducts electricity?', 'Molten/aqueous ONLY', 'No (no free ions/e⁻)', 'Yes (solid AND liquid)'],
      ],
    },
    diagram: {
      title: 'Three Bonding Pictures',
      ascii:
`   IONIC:    [Na⁺] <---> [Cl⁻]     (transferred e⁻)
   COVALENT:   H : O : H           (shared pairs!)
   METALLIC:  (+) e⁻ (+) e⁻ (+)    (mobile sea of e⁻!)`,
      description: 'Electron movement—transferred, shared, or swimming freely—explains conductivity and melting behaviour immediately.',
    },
    workedExamples: [
      {
        problem: 'Explain why solid sodium chloride does NOT light a bulb, yet salt water lights it brightly.',
        steps: ['Solid: ions locked rigidly; Aqueous: ions separate and move freely to electrodes.'],
        answer: 'In solid NaCl, ions are fixed in a rigid lattice and cannot move; dissolving in water frees Na⁺ and Cl⁻ ions to carry electric current.',
      },
      {
        problem: 'Classify the bonding in: (a) MgO, (b) CH₄, (c) Al wire.',
        steps: ['Check metal vs non-metal pairing.'],
        answer: '(a) Ionic; (b) Covalent; (c) Metallic.',
      },
      {
        problem: 'Why can copper be pulled into thin wires (ductile)?',
        steps: ['Positive metal ion layers slide smoothly while delocalised electrons hold them together.'],
        answer: 'Layers of metal cations slide past one another without snapping because the mobile sea of electrons continues attracting them.',
      },
    ],
    keyPoints: [
      'Ionic = transfer (M + NM); Covalent = sharing (NM + NM); Metallic = e⁻ sea.',
      'Ionic conducts ONLY when molten/aqueous.',
      'Boiling covalent liquids breaks weak forces BETWEEN molecules, not covalent bonds.',
    ],
    topicSummary: 'Electron transfer, sharing, and delocalisation create ionic crystals, covalent molecules, and malleable conductive metals with predictable properties.',
    practiceQuestions: [
      { question: 'Define an ionic bond and give two examples.', answer: 'Electrostatic attraction between oppositely charged ions formed by electron transfer from metal to non-metal. Examples: NaCl, MgO.' },
      { question: 'Define a covalent bond and give two examples.', answer: 'Bond formed by sharing pairs of electrons between non-metal atoms. Examples: H₂O, CO₂ (or CH₄, O₂).' },
      { question: 'Why does CO₂ have a much lower boiling point than NaCl?', answer: 'CO₂ has weak intermolecular forces between small covalent molecules, whereas NaCl has very strong electrostatic attractions throughout a giant ionic lattice.' },
      { question: 'Why are metals good conductors of electricity in the solid state?', answer: 'They contain free mobile delocalised electrons that flow carrying charge.' },
      { question: 'What type of covalent bond joins the two atoms inside (a) O₂ and (b) N₂?', answer: '(a) Double covalent bond (2 shared pairs); (b) Triple covalent bond (3 shared pairs).' },
      { question: 'Does sugar water conduct electricity like salt water? Explain.', answer: 'No — sugar is a covalent molecule that dissolves as neutral molecules without forming free ions.' },
    ],
  },
  {
    id: 'jss3-chemistry-t1-s5',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'chemistry',
    order: 6,
    title: 'Mole Concept Intro (RAM & RMM)',
    summary: 'Compute Relative Molecular/Formula Mass (RMM), convert between mass and moles (n = m/M), and understand Avogadro’s number basics.',
    readMinutes: 12,
    notes: [
      'Relative Atomic Mass (Aᵣ / RAM) compares an atom’s mass to 1/12th of a carbon-12 atom (no units!).',
      'Relative Molecular/Formula Mass (Mᵣ / RMM) = SUM of all Aᵣ values inside a formula!',
      '1 mole of ANY substance contains Avogadro’s constant = 6.02 × 10²³ particles.',
      'Core mole formula: moles n = mass (g) ÷ molar mass M (g/mol).',
      'Rearrange: mass = moles × molar mass.',
    ],
    introduction:
      'Atoms are far too tiny to count one by one—just like egg sellers count by the dozen (12), chemists count atoms and molecules by the **MOLE** (6.02 × 10²³)! One simple triangle n = m / M links laboratory grams directly to chemical equations.',
    definitions: [
      { term: 'Mole (mol)', meaning: 'The SI amount of substance containing 6.02 × 10²³ elementary particles (atoms, ions, or molecules).' },
      { term: 'Molar Mass (M)', meaning: 'The mass in grams of exactly 1 mole of a substance (numerically equal to RMM, unit: g/mol).' },
      { term: 'Relative Molecular Mass (Mᵣ)', meaning: 'The sum of the relative atomic masses of all atoms inside one formula unit.' },
    ],
    formulas: [
      { label: 'Moles from mass', expression: 'n = m / M', notes: 'm in grams (g), M in g/mol, n in moles (mol).' },
      { label: 'Mass from moles', expression: 'm = n × M', notes: 'Always multiply subscripts INSIDE brackets properly!' },
    ],
    sections: [
      {
        heading: 'Handling Brackets in RMM Carefully',
        paragraphs: [
          'For **Ca(OH)₂**, the small "2" outside multiplies BOTH O and H: Ca = 40, O = 2 × 16 = 32, H = 2 × 1 = 2 ⇒ total Mᵣ = 40 + 32 + 2 = **74 g/mol**! Always double-check bracket multipliers before calculating moles.'
        ],
      },
    ],
    typesList: [
      { name: 'RMM / Formula Mass', description: 'Sum of all Aᵣ values.', example: 'H₂O = 2(1)+16 = 18 g/mol' },
      { name: 'Avogadro Count', description: '1 mol = 6.02 × 10²³ particles.', example: '12 g of ¹²C = 1 mole' },
    ],
    characteristics: [
      'RMM has NO unit; Molar mass has unit g/mol.',
      'Common Aᵣ values: H=1, C=12, N=14, O=16, Na=23, Mg=24, S=32, Cl=35.5, Ca=40.',
    ],
    advantages: [
      'Connects invisible particle ratios cleanly to weighable lab grams.',
    ],
    disadvantages: [
      'Forgetting bracket multipliers in Ca(OH)₂ or Al₂(SO₄)₃ spoils answers.',
    ],
    table: {
      title: 'Quick Molar Masses (H=1, C=12, O=16, Na=23, S=32, Cl=35.5, Ca=40)',
      headers: ['Formula', 'Calculation', 'Molar Mass (g/mol)'],
      rows: [
        ['H₂O', '2(1) + 16', '18'],
        ['CO₂', '12 + 2(16)', '44'],
        ['NaCl', '23 + 35.5', '58.5'],
        ['H₂SO₄', '2(1) + 32 + 4(16)', '98'],
        ['CaCO₃', '40 + 12 + 3(16)', '100'],
      ],
    },
    diagram: {
      title: 'Mole–Mass Formula Triangle',
      ascii:
`         /\\
        / m\\       m = mass (g)
       /----\\      n = moles (mol)
      / n×M  \\     M = molar mass (g/mol)
     +--------+`,
      description: 'Cover the unknown variable to read n = m/M, m = n×M, or M = m/n immediately.',
    },
    workedExamples: [
      {
        problem: 'Calculate the RMM of Ca(OH)₂ (Ca=40, O=16, H=1).',
        steps: ['40 + 2×(16 + 1) = 40 + 34 = 74.'],
        answer: '74.',
      },
      {
        problem: 'How many moles are present in 22 g of CO₂? (C=12, O=16).',
        steps: ['M(CO₂) = 44 g/mol.', 'n = m / M = 22 / 44 = 0.5 mol.'],
        answer: '0.5 mol.',
      },
      {
        problem: 'Find the mass of 2.5 moles of water (H₂O = 18 g/mol).',
        steps: ['m = n × M = 2.5 × 18 = 45 g.'],
        answer: '45 g.',
      },
    ],
    keyPoints: [
      'n = m / M (g ÷ g/mol = mol).',
      '1 mole = 6.02 × 10²³ particles.',
      'Multiply bracket subscripts carefully (e.g., Ca(OH)₂ = 74).',
    ],
    topicSummary: 'The mole bridges atomic mass and real lab grams using RMM sums and n = m/M—unlocking all quantitative chemistry ahead.',
    practiceQuestions: [
      { question: 'Calculate the RMM of H₂SO₄ (H=1, S=32, O=16).', answer: '2 + 32 + 64 = 98.' },
      { question: 'Calculate the RMM of Mg(NO₃)₂ (Mg=24, N=14, O=16).', answer: '24 + 2×(14 + 48) = 24 + 124 = 148.' },
      { question: 'How many moles are in 50 g of CaCO₃ (M = 100 g/mol)?', answer: '50 / 100 = 0.5 mol.' },
      { question: 'Find the mass of 0.2 mol of NaOH (Na=23, O=16, H=1).', answer: 'M = 40 g/mol; m = 0.2 × 40 = 8 g.' },
      { question: 'State Avogadro’s constant.', answer: '6.02 × 10²³ particles per mole.' },
      { question: 'Why is 1 mol of H₂ (2 g) equal in molecule count to 1 mol of CO₂ (44 g)?', answer: 'Both contain exactly 6.02 × 10²³ molecules; CO₂ molecules are simply 22 times heavier than H₂ molecules.' },
    ],
  },
  {
    id: 'jss3-chemistry-t1-s6',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'chemistry',
    order: 7,
    title: 'Acids, Bases, Salts & pH Mastery',
    summary: 'Master acid/base definitions, indicator colour changes, pH 0–14 scale, classic acid reactions, and neutralisation salt naming.',
    readMinutes: 12,
    notes: [
      'Acids produce H⁺ ions in water (pH < 7, sour, turn blue litmus RED).',
      'Bases/Alkalis produce OH⁻ ions in water (pH > 7, soapy, turn red litmus BLUE).',
      'Neutral substances (pure water, NaCl) have pH = 7.',
      'Three acid reactions: Acid + Base → Salt + H₂O | Acid + Metal → Salt + H₂↑ | Acid + Carbonate → Salt + H₂O + CO₂↑.',
      'Salt naming: HCl → chloride | H₂SO₄ → sulphate | HNO₃ → nitrate.',
    ],
    introduction:
      'From citrus limes and stomach acid to wood-ash soap and table salt, acids, bases, and salts shape everyday chemistry. Three crisp reaction patterns and the pH scale cover nearly every BECE acid–base question!',
    definitions: [
      { term: 'Acid', meaning: 'A substance that yields hydrogen ions (H⁺) as the only positive ion when dissolved in water.' },
      { term: 'Alkali', meaning: 'A water-soluble base producing hydroxide ions (OH⁻) in aqueous solution (e.g., NaOH, KOH, NH₃).' },
      { term: 'Neutralisation', meaning: 'Reaction between an acid and a base producing a salt and water only (H⁺ + OH⁻ → H₂O).' },
      { term: 'Salt', meaning: 'An ionic compound formed when the replaceable H⁺ of an acid is replaced by a metal or NH₄⁺ ion.' },
    ],
    formulas: [
      { label: 'Classic acid reactions', expression: 'Acid + Metal → Salt + H₂  |  Acid + Carbonate → Salt + H₂O + CO₂', notes: 'Pop test = H₂; milky limewater = CO₂!' },
    ],
    sections: [
      {
        heading: 'Indicators & pH Strength',
        paragraphs: [
          'Litmus only tells acid (red) vs alkali (blue), whereas **universal indicator** measures exact strength from **pH 0 (strong acid, red)** through **pH 7 (neutral, green)** to **pH 14 (strong alkali, purple)**. Methyl orange is red in acid, yellow in alkali; phenolphthalein is colourless in acid, pink in alkali.'
        ],
      },
    ],
    typesList: [
      { name: 'Strong Acids (pH 0–2)', description: 'Fully ionise in water.', example: 'HCl, H₂SO₄, HNO₃' },
      { name: 'Weak Acids (pH 4–6)', description: 'Partially ionise.', example: 'Vinegar (ethanoic), lemon juice (citric)' },
      { name: 'Alkalis (pH 8–14)', description: 'Soluble bases.', example: 'NaOH, KOH, limewater Ca(OH)₂' },
    ],
    characteristics: [
      'Every alkali is a base, yet NOT every base is soluble (e.g., CuO is an insoluble base!).',
      'Always pour ACID into WATER slowly (never water into conc. acid!).',
    ],
    advantages: [
      'Neutralisation treats wasp stings, acid soil (liming), and heartburn indigestion.',
    ],
    disadvantages: [
      'Concentrated acids and alkalis cause severe corrosive skin burns.',
    ],
    table: {
      title: 'Indicator Colour Summary',
      headers: ['Indicator', 'In Acid (<7)', 'In Alkali (>7)'],
      rows: [
        ['Litmus', 'Red', 'Blue'],
        ['Methyl orange', 'Red / pink', 'Yellow'],
        ['Phenolphthalein', 'Colourless', 'Bright pink'],
        ['Universal indicator', 'Red / orange / yellow', 'Blue / indigo / violet (7 = green)'],
      ],
    },
    diagram: {
      title: 'The pH Scale (0 to 14)',
      ascii:
`   0 --- 2 --- 4 --- 6 --- [7] --- 8 --- 10 --- 12 --- 14
   Strong  Weak Acid      Neutral    Weak    Strong Alkali
   (Red)   (Yellow)       (Green)   (Blue)     (Purple)`,
      description: 'Each step of 1 pH unit represents a 10-fold shift in H⁺ concentration.',
    },
    workedExamples: [
      {
        problem: 'Name the salt formed and write a balanced equation for dilute sulphuric acid reacting with sodium hydroxide.',
        steps: ['H₂SO₄ makes sulphate salt + water.'],
        answer: 'Sodium sulphate: H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O.',
      },
      {
        problem: 'Which gas is released when dilute HCl reacts with (a) zinc metal and (b) limestone (CaCO₃)? Give each test.',
        steps: ['Metal → H₂; Carbonate → CO₂.'],
        answer: '(a) Hydrogen (lighted splint gives squeaky pop). (b) Carbon dioxide (turns limewater milky).',
      },
      {
        problem: 'Why do Nigerian farmers spread slaked lime (Ca(OH)₂) over overly acidic farmland?',
        steps: ['Base neutralises excess soil acid toward neutral pH ~6.5–7.'],
        answer: 'To neutralise excess soil acidity so crops absorb nutrients effectively.',
      },
    ],
    keyPoints: [
      'Acids = H⁺ (pH < 7, litmus red); Alkalis = OH⁻ (pH > 7, litmus blue).',
      'Acid + Base → Salt + H₂O; + Metal → + H₂; + Carbonate → + H₂O + CO₂.',
      'HCl → chloride; H₂SO₄ → sulphate; HNO₃ → nitrate.',
    ],
    topicSummary: 'Acids, bases, salts, indicators, and the 0–14 pH scale organise everyday chemical reactions, soil care, medicine, and salt synthesis.',
    practiceQuestions: [
      { question: 'Define an acid and an alkali in terms of ions.', answer: 'An acid produces H⁺ ions in water; an alkali is a soluble base producing OH⁻ ions in water.' },
      { question: 'What colour does phenolphthalein turn in (a) dilute HCl and (b) aqueous NaOH?', answer: '(a) Colourless; (b) Pink.' },
      { question: 'Name the salt formed from nitric acid (HNO₃) and potassium hydroxide (KOH).', answer: 'Potassium nitrate (KNO₃).' },
      { question: 'Write the balanced equation for calcium carbonate + hydrochloric acid.', answer: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂.' },
      { question: 'What is the difference between a base and an alkali?', answer: 'A base neutralises acids (e.g., CuO); an alkali is specifically a base that dissolves in water (e.g., NaOH).' },
      { question: 'Why should concentrated sulphuric acid always be added slowly to water, never water to acid?', answer: 'Dilution releases intense heat; adding water to acid can boil and splash corrosive acid onto skin and eyes.' },
    ],
  },
  {
    id: 'jss3-chemistry-t1-s7',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'chemistry',
    order: 8,
    title: 'Gas Laws Intro (Boyle’s & Charles’)',
    summary: 'Apply Boyle’s Law (P₁V₁ = P₂V₂) at constant temperature and Charles’ Law (V₁/T₁ = V₂/T₂) with Kelvin conversion (K = °C + 273).',
    readMinutes: 11,
    notes: [
      'Boyle’s Law (constant T): Pressure × Volume = constant ⇒ P₁V₁ = P₂V₂ (squeeze smaller → higher pressure!).',
      'Charles’ Law (constant P): Volume ∝ Absolute Temperature (KELVIN!) ⇒ V₁ / T₁ = V₂ / T₂.',
      'ALWAYS convert Celsius to Kelvin FIRST: T(K) = θ(°C) + 273!',
      'Absolute zero = 0 K = −273 °C (theoretical temperature where gas particles stop moving).',
    ],
    introduction:
      'Squeeze a sealed syringe plunger and pressure shoots upward (Boyle’s law); leave a balloon in hot sunshine and it swells noticeably (Charles’ law)! One single conversion trick—always turning °C into Kelvin—unlocks every gas-law calculation.',
    definitions: [
      { term: 'Boyle’s Law', meaning: 'At constant temperature, the volume of a fixed mass of gas is inversely proportional to its pressure (P₁V₁ = P₂V₂).' },
      { term: 'Charles’ Law', meaning: 'At constant pressure, the volume of a fixed mass of gas is directly proportional to its Kelvin temperature (V₁/T₁ = V₂/T₂).' },
      { term: 'Absolute Zero (0 K)', meaning: '−273 °C; the lowest possible theoretical temperature where gas volume shrinks ideally to zero.' },
    ],
    formulas: [
      { label: 'Boyle’s Law', expression: 'P₁V₁ = P₂V₂', notes: 'Constant T; keep units matching on both sides.' },
      { label: 'Charles’ Law', expression: 'V₁ / T₁ = V₂ / T₂', notes: 'T MUST be in Kelvin (K = °C + 273)!' },
      { label: 'Celsius to Kelvin', expression: 'T (K) = θ (°C) + 273', notes: 'Using °C directly in Charles’ Law ALWAYS fails!' },
    ],
    sections: [
      {
        heading: 'Why Charles’ Law Demands Kelvin Temperature',
        paragraphs: [
          'If you plug 0 °C into V₁/T₁, you divide by zero—impossible! Shifting the scale by +273 places zero right at true **absolute zero (0 K)** where particle energy reaches minimum, keeping V directly proportional to T cleanly.'
        ],
      },
    ],
    typesList: [
      { name: 'Boyle’s Law (Constant T)', description: 'Inverse P vs V relationship.', example: 'Pumping a bicycle tyre' },
      { name: 'Charles’ Law (Constant P)', description: 'Direct V vs T(K) relationship.', example: 'Hot-air balloon expanding when heated' },
    ],
    characteristics: [
      'Doubling pressure halves volume (at fixed T).',
      'Doubling KELVIN temperature doubles volume (at fixed P).',
      'STP: 0 °C (273 K) and 1 atm (760 mmHg).',
    ],
    advantages: [
      'Explains diving safety, car tyres, LPG tanks, and hot-air balloons accurately.',
    ],
    disadvantages: [
      'Forgetting +273 to convert °C → K is the #1 gas-law exam error.',
    ],
    table: {
      title: 'Boyle’s Law vs Charles’ Law',
      headers: ['Law', 'Held Constant', 'Relationship', 'Formula'],
      rows: [
        ['Boyle’s Law', 'Temperature (T)', 'P inversely ∝ V', 'P₁V₁ = P₂V₂'],
        ['Charles’ Law', 'Pressure (P)', 'V directly ∝ T(K)', 'V₁ / T₁ = V₂ / T₂'],
      ],
    },
    diagram: {
      title: 'Boyle’s Law vs Charles’ Law Visuals',
      ascii:
`   Boyle (T fixed):   P ^ \\____         Charles (P fixed): V ^   /
                           +---> V                           +---> T (K)
                      (Inverse curve!)                   (Line to 0 K!)`,
      description: 'Boyle’s plot drops inversely with volume, whereas Charles’ plot rises straight upward from absolute zero (0 K).',
    },
    workedExamples: [
      {
        problem: 'A gas occupies 400 cm³ at 1 atm. Find its volume at 2 atm (constant temperature).',
        steps: ['P₁V₁ = P₂V₂ ⇒ 1 × 400 = 2 × V₂ ⇒ V₂ = 200 cm³.'],
        answer: '200 cm³.',
      },
      {
        problem: 'A balloon has volume 300 cm³ at 27 °C. Find its volume at 127 °C at constant pressure.',
        steps: ['Convert to K: T₁ = 27+273 = 300 K; T₂ = 127+273 = 400 K.', 'V₂ = 300 × (400 / 300) = 400 cm³.'],
        answer: '400 cm³.',
      },
      {
        problem: 'Convert (a) 0 °C, (b) 100 °C, and (c) −273 °C to Kelvin.',
        steps: ['Add 273 to each Celsius value.'],
        answer: '(a) 273 K; (b) 373 K; (c) 0 K.',
      },
    ],
    keyPoints: [
      'Boyle: P₁V₁ = P₂V₂ (constant T).',
      'Charles: V₁/T₁ = V₂/T₂ (constant P).',
      'ALWAYS convert °C → K (+273) before dividing!',
    ],
    topicSummary: 'Boyle’s and Charles’ laws quantify how pressure, volume, and Kelvin temperature control every real gas—from bicycle pumps to expanding balloons.',
    practiceQuestions: [
      { question: 'State Boyle’s Law and write its equation.', answer: 'At constant temperature, volume of a fixed gas mass varies inversely with pressure: P₁V₁ = P₂V₂.' },
      { question: 'State Charles’ Law and write its equation.', answer: 'At constant pressure, volume of a fixed gas mass varies directly with absolute (Kelvin) temperature: V₁/T₁ = V₂/T₂.' },
      { question: 'A gas has volume 600 cm³ at 2 atm. Find its volume if pressure increases to 3 atm (constant T).', answer: 'V₂ = (2 × 600) / 3 = 400 cm³.' },
      { question: 'Convert 27 °C and 77 °C into Kelvin.', answer: '300 K and 350 K.' },
      { question: '500 cm³ of gas at 250 K is warmed to 500 K at constant pressure. Find the new volume.', answer: 'V₂ = 500 × (500/250) = 1,000 cm³.' },
      { question: 'Why must you NEVER leave temperatures in °C inside Charles’ Law?', answer: 'Because volume is directly proportional only to absolute Kelvin temperature (0 K = −273 °C), not Celsius.' },
    ],
  },
];
