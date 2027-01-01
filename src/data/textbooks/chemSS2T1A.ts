import type {LessonTopic} from '../../types';

export const CHEM_SS2_T1A_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-chem-1',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'chemistry',
    order: 1,
    title: 'The Periodic Table & Periodic Trends',
    summary:
      'Modern Periodic Law (Moseley), Periods & Groups (s/p/d/f blocks), atomic radius, ionization energy, electron affinity, electronegativity, and metallic/non-metallic character.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Imagine organizing over 118 wildly different elements—explosive metals, poisonous green gases, sparkling gems, and invisible noble gases—onto ONE single wall chart that predicts every atom’s size, reactivity, and bonding instantly! That genius map is Dmitri Mendeleev and Henry Moseley’s Periodic Table.',
    definitions: [
      {term: 'Periodic Law (Modern)', meaning: 'The physical and chemical properties of elements are a periodic function of their ATOMIC NUMBERS (Z), NOT atomic masses.'},
      {term: 'Period', meaning: 'A horizontal row on the Periodic Table—shows the exact number of occupied electron shells (Period 3 = 3 shells).'},
      {term: 'Group (Family)', meaning: 'A vertical column sharing the exact same outermost valence electron count and similar chemical properties (e.g. Group 1 alkali metals).'},
      {term: 'Atomic Radius', meaning: 'Half the distance between the nuclei of two bonded identical atoms—measures effective atomic size.'},
      {term: 'Ionization Energy (IE)', meaning: 'Minimum energy required to remove ONE mole of outermost electrons from gaseous isolated atoms: X(g) → X⁺(g) + e⁻.'},
      {term: 'Electronegativity', meaning: 'Relative ability of an atom inside a covalent bond to attract shared bonding electrons toward itself (Fluorine = highest!).'},
      {term: 'Electron Affinity', meaning: 'Energy change when one mole of gaseous atoms gains one mole of electrons to form gaseous negative ions: X(g) + e⁻ → X⁻(g).'},
      {term: 'Effective Nuclear Charge', meaning: 'Net positive pull felt by outermost valence electrons after inner shell shielding (screening) subtracts from nuclear charge.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Core Periodic Families to Know Cold',
        paragraphs: ['Elements inside each column react like family siblings:'],
        bullets: [
          'Group 1 (Alkali Metals: Li, Na, K): Soft silvery metals, 1 outer e⁻, float/fizz violently with water forming strong alkalis (reactivity INCREASES down the group!).',
          'Group 2 (Alkaline Earth Metals: Be, Mg, Ca): 2 outer e⁻, less reactive than Group 1.',
          'Group 17 (Halogens: F, Cl, Br, I): 7 outer e⁻, toxic coloured diatomic non-metals (reactivity DECREASES down the group!).',
          'Group 18 (Noble Gases: He, Ne, Ar): Full outer octets/duplets, monatomic, chemically inert.',
          'Transition Metals (d-block): Hard dense metals, high melting points, variable oxidation states, coloured ions, catalytic activity (Fe, Cu, Mn, V).',
        ],
      },
      {
        heading: 'Explaining Trends Across a Period vs Down a Group',
        paragraphs: ['Two simple forces explain every single trend: (1) rising proton pull across a period, and (2) extra shielding shells down a group!'],
        bullets: [
          'ACROSS a Period (left → right): Atomic radius SHRINKS (more protons pull same shell tighter!); Ionization energy, Electron affinity & Electronegativity ALL RISE; Metallic → Non-metallic character.',
          'DOWN a Group (top → bottom): Atomic radius GROWS (extra new shells + strong inner shielding!); Ionization energy, Electron affinity & Electronegativity ALL DROP; Metallic character strengthens!',
        ],
      },
    ],
    typesList: [
      {name: 'Alkali Metals (G1)', description: 'Soft, low-density metals storing under paraffin oil.', example: '2Na + 2H₂O → 2NaOH + H₂↑.'},
      {name: 'Halogens (G17)', description: 'Strong oxidizing agents; more reactive displaces less reactive!', example: 'Cl₂ + 2KBr → 2KCl + Br₂.'},
      {name: 'Noble Gases (G18)', description: 'Unreactive monatomic gases.', example: 'He (balloons), Ne (signs), Ar (bulbs).'},
      {name: 'Metalloids', description: 'Borderline staircase semiconductors.', example: 'Silicon (Si), Germanium (Ge) — computer chips!'},
    ],
    characteristics: [
      'Fluorine (F) is the MOST electronegative element (4.0 on Pauling scale); Caesium/Francium are most electropositive.',
      'Reactivity rises DOWN metals (K > Na > Li) because outer electrons sit farther away and escape easily; reactivity drops DOWN non-metals (F > Cl > Br > I) because smaller atoms attract electrons harder!',
      'Noble gases are excluded from ordinary electronegativity rankings.',
    ],
    advantages: [
      'The Periodic Table predicts properties of undiscovered elements and guides alloy, catalyst, and semiconductor engineering.',
    ],
    disadvantages: [
      'Hydrogen sits awkwardly above Group 1 (1 outer e⁻) yet behaves mostly as a non-metal gas like Group 17.',
    ],
    table: {
      title: 'Summary of Periodic Trends (Across Period & Down Group)',
      headers: ['Property', 'Across Period (L → R)', 'Down Group (Top → Bottom)'],
      rows: [
        ['Atomic Radius (Size)', 'Decreases', 'Increases'],
        ['Ionization Energy', 'Increases', 'Decreases'],
        ['Electronegativity', 'Increases', 'Decreases'],
        ['Electron Affinity', 'Increases (more negative)', 'Decreases'],
        ['Metallic Character', 'Decreases (Metal → Non-metal)', 'Increases'],
      ],
    },
    diagram: {
      title: 'Directional Arrow Map of Periodic Table Trends',
      ascii:
        '       Across Period (Size ↓, IE ↑, EN ↑, Non-metal ↑) --->\n' +
        '   +---------------------------------------------------------+\n' +
        '   | [G1] [G2]         [d-Block Metals]      [G17] [G18]     |\n' +
        '   |  |                                        |             |\n' +
        '   |  v (Down Group: Size ↑, IE ↓, Metal ↑)    v (Reactivity ↓)\n' +
        '   +---------------------------------------------------------+',
      description: 'Across any period, stronger nuclear charge shrinks atoms and boosts electronegativity; down any group, extra shells enlarge atoms and lower ionization energy.',
    },
    workedExamples: [
      {
        problem: 'Explain why Potassium (K, Z=19) reacts far MORE violently with cold water than Sodium (Na, Z=11), even though both have 1 outer electron.',
        steps: [
          'Potassium sits below Sodium in Group 1 → K has 4 shells (2,8,8,1) vs Na’s 3 shells (2,8,1).',
          'K’s single outer electron sits farther from the nucleus and is shielded by more inner shells.',
          'Therefore K has a LOWER ionization energy and loses its outer electron far faster and easier than Na!',
        ],
        answer: 'Potassium has a larger atomic radius, stronger shielding, and lower ionization energy, letting it lose its valence electron far faster than sodium.',
      },
    ],
    keyPoints: [
      'Modern Periodic Law arranges by ATOMIC NUMBER (Z), NOT atomic mass!',
      'Period = number of shells; Group = outer valence electrons.',
      'Across L→R: Size SHRINKS; IE, EA, EN all RISE.',
      'Down Group: Size GROWS; IE, EA, EN all DROP.',
      'Metals get MORE reactive going down; Halogens get LESS reactive going down!',
    ],
    topicSummary:
      'Moseley’s Modern Periodic Law organizes every element by atomic number into shell-based periods and valence-based groups. Nuclear attraction across periods and shielding shells down groups systematically explain atomic size, ionization energy, electronegativity, and contrasting metal/halogen reactivity.',
    practiceQuestions: [
      {question: 'State the Modern Periodic Law and name the scientist who established atomic-number ordering.', answer: 'Properties of elements are a periodic function of their atomic numbers (Henry Moseley).'},
      {question: 'Why does atomic radius DECREASE moving left to right across Period 3 (Na → Cl)?', answer: 'Each element adds one proton to the nucleus while placing electrons into the same 3rd shell; stronger effective nuclear pull draws the shell closer.'},
      {question: 'Explain why chlorine displaces bromine from KBr solution, whereas iodine cannot.', answer: 'Halogen reactivity decreases down Group 17: smaller Cl atoms attract incoming electrons more strongly than larger Br or I atoms.'},
      {question: 'Distinguish between ionization energy and electronegativity.', answer: 'Ionization energy is energy required to completely remove an electron from a gaseous atom; electronegativity is relative pull on shared electrons inside a covalent bond.'},
      {question: 'State three characteristic properties of d-block transition metals.', answer: 'Variable oxidation states, formation of coloured ions/compounds, high melting points/hardness, and strong catalytic activity (e.g. Fe in Haber process).'},
      {question: 'An element X has electronic configuration 2, 8, 6. State its Period, Group, and whether it is a metal or non-metal.', answer: 'Period 3 (3 shells), Group 6/16 (6 outer electrons), non-metal (Sulphur).'},
    ],
  },
  {
    id: 'ss2-chem-2',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'chemistry',
    order: 2,
    title: 'Oxidation–Reduction (Redox) Reactions',
    summary:
      'Four definitions of oxidation/reduction (oxygen, hydrogen, electrons OIL RIG, oxidation number), oxidizing vs reducing agents, half-equations, and balancing redox equations.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Rust eating an iron roof, fireworks flashing overhead, cellular respiration burning glucose, and car batteries starting engines ALL run on one unified chemical partnership: REDOX! One atom hands over electrons while its partner catches them—simultaneously, every single time.',
    definitions: [
      {term: 'Oxidation', meaning: 'Addition of oxygen, removal of hydrogen, LOSS of electrons ("OIL"), OR an INCREASE in oxidation number.'},
      {term: 'Reduction', meaning: 'Removal of oxygen, addition of hydrogen, GAIN of electrons ("RIG"), OR a DECREASE in oxidation number.'},
      {term: 'Redox Reaction', meaning: 'A chemical reaction where oxidation and reduction occur simultaneously (one species loses electrons, another gains them!).'},
      {term: 'Oxidizing Agent (Oxidant)', meaning: 'The electron ACCEPTOR that oxidizes another substance while getting REDUCED itself (e.g. KMnO₄, K₂Cr₂O₇, Cl₂, O₂, conc. HNO₃).'},
      {term: 'Reducing Agent (Reductant)', meaning: 'The electron DONOR that reduces another substance while getting OXIDIZED itself (e.g. H₂, CO, C, H₂S, SO₂, Na, Zn, Fe²⁺).'},
      {term: 'Disproportionation', meaning: 'A special redox reaction where the EXACT same element is simultaneously oxidized AND reduced (e.g. Cl₂ + 2NaOH → NaCl + NaClO + H₂O!).'},
      {term: 'Half-Equation', meaning: 'Separate balanced ionic equation displaying either the oxidation (electrons on right) or reduction (electrons on left) half of a redox reaction.'},
    ],
    formulas: [
      {label: 'OIL RIG Mnemonic', expression: 'Oxidation Is Loss (of e⁻)   |   Reduction Is Gain (of e⁻)'},
      {label: 'Key Colour Tests (Acidified)', expression: 'KMnO₄: Purple → Colourless   |   K₂Cr₂O₇: Orange → Green'},
    ],
    sections: [
      {
        heading: 'Classic Reducing & Oxidizing Agents (Must Memorize!)',
        paragraphs: ['WAEC loves asking you to spot the colour change proving redox occurred:'],
        bullets: [
          'Acidified KMnO₄ (strong oxidant): Purple MnO₄⁻ (+7) reduces to colourless Mn²⁺ (+2)!',
          'Acidified K₂Cr₂O₇ (strong oxidant): Orange Cr₂O₇²⁻ (+6) reduces to green Cr³⁺ (+3)!',
          'KI solution (test for oxidants): Colourless I⁻ (−1) oxidizes to brown iodine I₂ (0) — turns starch blue-black!',
          'SO₂ & H₂S (strong reductants): Decolourize purple KMnO₄ and turn orange K₂Cr₂O₇ green (H₂S deposits yellow sulphur!).',
        ],
      },
      {
        heading: 'Balancing Ionic Redox Half-Equations (Acidic Medium)',
        paragraphs: ['Follow the clean 5-step recipe so atoms AND charges balance 100% every time:'],
        bullets: [
          '1. Balance main atom (not O or H).',
          '2. Balance O by adding H₂O molecules.',
          '3. Balance H by adding H⁺ ions.',
          '4. Balance net electric CHARGE by adding e⁻ to the MORE positive side.',
          '5. Multiply halves so electrons lost = electrons gained, then ADD & cancel!',
        ],
      },
    ],
    typesList: [
      {name: 'Metal Displacement', description: 'More reactive metal transfers e⁻ to less reactive ion.', example: 'Zn + Cu²⁺ → Zn²⁺ + Cu (Zn oxidized, Cu²⁺ reduced).'},
      {name: 'Combustion', description: 'Rapid exothermic oxidation with oxygen.', example: '2Mg + O₂ → 2MgO.'},
      {name: 'Rusting / Corrosion', description: 'Slow oxidation of iron in moist air.', example: '4Fe + 3O₂ + 2xH₂O → 2Fe₂O₃·xH₂O.'},
      {name: 'Disproportionation', description: 'One element rises AND falls in oxidation state.', example: '2H₂O₂ → 2H₂O + O₂ (O: −1 → −2 and 0!).'},
    ],
    characteristics: [
      'A reaction is NOT redox if zero oxidation numbers change (e.g. neutralization H⁺ + OH⁻ → H₂O and precipitation Ag⁺ + Cl⁻ → AgCl!).',
      'Always remember: Oxidizing agent gets REDUCED; Reducing agent gets OXIDIZED.',
      'Free uncombined elements (Na, Fe, O₂, Cl₂, S₈) always have oxidation number = 0.',
    ],
    advantages: [
      'Redox extracts metals from ores (blast furnace iron), powers electric car batteries, bleaches paper, and fuels metabolism.',
    ],
    disadvantages: [
      'Unwanted oxidation rusts bridges, corrodes ships, and turns cooking oils rancid.',
    ],
    table: {
      title: 'All Four Definitions of Oxidation & Reduction Compared',
      headers: ['Basis', 'Oxidation', 'Reduction'],
      rows: [
        ['Oxygen', 'Gain of oxygen', 'Loss of oxygen'],
        ['Hydrogen', 'Loss of hydrogen', 'Gain of hydrogen'],
        ['Electrons (OIL RIG)', 'LOSS of electrons (e⁻ on right)', 'GAIN of electrons (e⁻ on left)'],
        ['Oxidation Number', 'INCREASES (more positive)', 'DECREASES (more negative)'],
      ],
    },
    diagram: {
      title: 'Oxidation Number Line Check',
      ascii:
        '   <----- REDUCTION (gains e-, O.N. drops!) -----\n' +
        '   [ -3 ] [ -2 ] [ -1 ] [ 0 ] [ +1 ] [ +2 ] [ +3 ] [ +7 ]\n' +
        '   ----- OXIDATION (loses e-, O.N. rises!) ----->',
      description: 'Moving right along the oxidation number line is ALWAYS oxidation; moving left is ALWAYS reduction.',
    },
    workedExamples: [
      {
        problem: 'In the reaction: Fe₂O₃(s) + 3CO(g) → 2Fe(s) + 3CO₂(g), identify what is oxidized, what is reduced, the oxidizing agent, and the reducing agent using oxidation numbers.',
        steps: [
          'Fe changes from +3 (in Fe₂O₃) to 0 (in Fe) → DECREASE → REDUCED!',
          'C changes from +2 (in CO) to +4 (in CO₂) → INCREASE → OXIDIZED!',
          'Oxidizing agent (caused oxidation / got reduced) = Fe₂O₃.',
          'Reducing agent (caused reduction / got oxidized) = CO.',
        ],
        answer: 'Oxidized: CO | Reduced: Fe₂O₃ | Oxidizing agent: Fe₂O₃ | Reducing agent: CO.',
      },
      {
        problem: 'Balance the half-equation for purple MnO₄⁻ reducing to Mn²⁺ in acidic medium.',
        steps: [
          'Mn balanced (1 each). Add 4H₂O on right for 4 O: MnO₄⁻ → Mn²⁺ + 4H₂O.',
          'Add 8H⁺ on left for 8 H: MnO₄⁻ + 8H⁺ → Mn²⁺ + 4H₂O.',
          'Check charges: Left = −1 + 8 = +7 | Right = +2. Add 5e⁻ to left!',
        ],
        answer: 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.',
      },
    ],
    keyPoints: [
      'OIL RIG: Oxidation Is Loss of electrons; Reduction Is Gain of electrons.',
      'Oxidizing agent gets REDUCED; Reducing agent gets OXIDIZED.',
      'Neutralization & precipitation are NOT redox (no O.N. changes!).',
      'Purple KMnO₄ → colourless; Orange K₂Cr₂O₇ → green (when reduced).',
      'Balance half-equations: Main atom → H₂O → H⁺ → e⁻!',
    ],
    topicSummary:
      'Redox reactions pair simultaneous electron loss (oxidation) and gain (reduction), tracked effortlessly by oxidation numbers and dramatic reagent colour shifts (KMnO₄, K₂Cr₂O₇, KI). Mastering half-equations unlocks electrochemistry, extraction metallurgy, and corrosion prevention.',
    practiceQuestions: [
      {question: 'State whether each is redox or non-redox: (a) NaOH + HCl → NaCl + H₂O, (b) 2Na + Cl₂ → 2NaCl, (c) AgNO₃ + NaCl → AgCl↓ + NaNO₃.', answer: '(a) Non-redox, (b) Redox (Na 0→+1, Cl 0→−1), (c) Non-redox.'},
      {question: 'In Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s), name the oxidizing agent and write both ionic half-equations.', answer: 'Oxidizing agent: Cu²⁺ (CuSO₄). Oxidation: Zn → Zn²⁺ + 2e⁻. Reduction: Cu²⁺ + 2e⁻ → Cu.'},
      {question: 'State the colour change observed when SO₂ gas is bubbled into acidified: (a) KMnO₄, and (b) K₂Cr₂O₇.', answer: '(a) Purple turns colourless; (b) Orange turns green.'},
      {question: 'What is disproportionation? Give one balanced chemical example.', answer: 'A redox reaction where the same element is both oxidized and reduced—e.g. Cl₂ + 2NaOH → NaCl(−1) + NaClO(+1) + H₂O.'},
      {question: 'Calculate the oxidation number of Mn in MnO₄⁻ and Cr in Cr₂O₇²⁻.', answer: 'Mn: x + 4(−2) = −1 → x = +7. Cr: 2x + 7(−2) = −2 → 2x = +12 → x = +6.'},
      {question: 'Write the balanced half-equation for converting orange Cr₂O₇²⁻ into green Cr³⁺ in acidic medium.', answer: 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O.'},
    ],
  },
  {
    id: 'ss2-chem-3',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'chemistry',
    order: 3,
    title: 'Electrolysis & Faraday’s Laws',
    summary:
      'Electrolytes vs non-electrolytes, preferential discharge rules (ECS, concentration, electrode nature), electroplating, purifying copper, and Faraday’s 1st & 2nd Law calculations.',
    readMinutes: 19,
    notes: [],
    introduction:
      'How do factories turn ordinary brine into chlorine bleach and caustic soda, refine pure copper wires to 99.99%, and coat rusty spoons with gleaming silver? By forcing direct electric current through molten salts or aqueous solutions—ELECTROLYSIS—governed precisely by Michael Faraday’s exact mathematical laws!',
    definitions: [
      {term: 'Electrolysis', meaning: 'Chemical decomposition of an ionic compound in molten state or aqueous solution using direct electric current (DC).'},
      {term: 'Electrolyte vs Non-Electrolyte', meaning: 'Electrolytes conduct electricity via mobile ions and decompose (acids, bases, salts); non-electrolytes hold neutral molecules and do NOT conduct (sugar, ethanol, oil).'},
      {term: 'Anode & Cathode', meaning: 'Anode = POSITIVE electrode where OXIDATION occurs ("An Ox"); Cathode = NEGATIVE electrode where REDUCTION occurs ("Red Cat").'},
      {term: 'Electrochemical Series (ECS)', meaning: 'Ordered ranking of cations and anions showing which ion gets discharged MOST easily at an electrode.'},
      {term: 'Faraday Constant (F)', meaning: 'Total electric charge carried by exactly ONE mole of electrons: 1 F = 96,500 Coulombs (C mol⁻¹).'},
      {term: 'Faraday’s First Law', meaning: 'Mass of substance deposited or liberated at an electrode is directly proportional to total electric charge passed: m = Z·I·t (or m ∝ Q).'},
      {term: 'Faraday’s Second Law', meaning: 'When identical charge passes through different electrolytes in series, masses deposited are proportional to their chemical equivalents (M ÷ n).'},
      {term: 'Electroplating', meaning: 'Coating a cheap metal (object = CATHODE!) with a thin protective layer of silver, gold, or chromium (plating metal = ANODE!).'},
    ],
    formulas: [
      {label: 'Electric Charge', expression: 'Q = I × t   (Q in C, I in Amperes, t in SECONDS!)'},
      {label: 'Faraday’s 1st Law (Moles)', expression: 'n(substance) = Q ÷ (n_e⁻ × 96,500)   →   Mass m = n × M'},
    ],
    sections: [
      {
        heading: 'Three Rules Governing Preferential Ion Discharge',
        paragraphs: ['In aqueous solution, H⁺ and OH⁻ from water compete right alongside salt ions! Check these three rules in order:'],
        bullets: [
          '1. Position in Electrochemical Series: Lower ion discharges first! Cations (easy → hard): Ag⁺ > Cu²⁺ > H⁺ > Fe²⁺ > Zn²⁺ > Na⁺ > K⁺. Anions (easy → hard): OH⁻ > I⁻ > Br⁻ > Cl⁻ > NO₃⁻ > SO₄²⁻.',
          '2. Concentration Effect: Very concentrated halide (e.g. concentrated NaCl brine!) beats OH⁻ and discharges Cl₂ gas at the anode instead of O₂!',
          '3. Nature of Electrode: Active copper anode dissolves itself (Cu → Cu²⁺ + 2e⁻) during CuSO₄ electrolysis instead of OH⁻ making O₂; mercury cathode picks up Na⁺ forming sodium amalgam.',
        ],
      },
      {
        heading: 'Industrial Uses of Electrolysis',
        paragraphs: ['Billion-dollar global industries rely strictly on DC electrolysis:'],
        bullets: [
          'Electroplating: Object to plate = CATHODE; pure coating metal = ANODE; electrolyte = salt of coating metal.',
          'Purifying blister copper: Impure copper = ANODE (dissolves!); pure thin copper = CATHODE (grows pure Cu!); silver/gold drop as valuable anode sludge.',
          'Extracting reactive metals (Al, Na, Mg): Hall-Héroult process extracts aluminium from molten bauxite (Al₂O₃) dissolved in cryolite!',
          'Chlor-alkali industry: Brine yields NaOH + Cl₂ + H₂.',
        ],
      },
    ],
    typesList: [
      {name: 'Dilute H₂SO₄ (Acidified Water)', description: 'Inert Pt electrodes → H₂ at cathode, O₂ at anode.', example: 'Volume ratio H₂ : O₂ = 2 : 1!'},
      {name: 'Concentrated NaCl (Brine)', description: 'H₂ at cathode; Cl₂ at anode (concentration overrides OH⁻!).', example: 'Leaves alkaline NaOH behind in tank.'},
      {name: 'Aqueous CuSO₄ (Copper Electrodes)', description: 'Cu deposits on cathode; Cu anode dissolves evenly.', example: 'Blue colour stays constant! (With Pt electrodes blue fades!)'},
      {name: 'Molten NaCl', description: 'Zero water present → Na metal at cathode, Cl₂ at anode.', example: 'Downs cell sodium extraction.'},
    ],
    characteristics: [
      'ALWAYS remember "PANIC" (Positive Anode, Negative Is Cathode) and "OIL RIG" / "An Ox — Red Cat"!',
      '1 mole of Cu²⁺ needs 2 Faradays (2 × 96,500 C); 1 mole of Al³⁺ needs 3 Faradays; 1 mole of Ag⁺ needs 1 Faraday.',
      'ALWAYS convert time minutes/hours straight into SECONDS (t = mins × 60)!',
    ],
    advantages: [
      'Produces ultra-pure metals (99.99% Cu), corrosion-proof chrome plating, and vital industrial Cl₂/NaOH/Al.',
    ],
    disadvantages: [
      'Demands huge steady electric power—why aluminium smelters sit beside giant hydroelectric dams!',
    ],
    table: {
      title: 'Classic Electrolysis Products Table (Inert Carbon/Pt Electrodes)',
      headers: ['Electrolyte', 'Cathode (−) Product', 'Anode (+) Product', 'Key Observation'],
      rows: [
        ['Molten NaCl', 'Sodium metal (Na)', 'Chlorine gas (Cl₂)', 'No H⁺/OH⁻ competition'],
        ['Concentrated NaCl(aq)', 'Hydrogen (H₂)', 'Chlorine (Cl₂)', 'Solution turns alkaline (NaOH)'],
        ['Acidified Water (dil. H₂SO₄)', 'Hydrogen (2 vol)', 'Oxygen (1 vol)', '2:1 gas volume ratio!'],
        ['Aqueous CuSO₄ (Pt anode)', 'Copper metal (Cu)', 'Oxygen (O₂)', 'Blue colour fades; turns acidic'],
        ['Aqueous CuSO₄ (Cu anode)', 'Copper metal (Cu)', 'Cu anode dissolves', 'Blue colour stays unchanged!'],
      ],
    },
    diagram: {
      title: 'Simple Electroplating Setup (Silver-Plating a Spoon)',
      ascii:
        '            [ DC Battery (+ / -) ]\n' +
        '              |                  |\n' +
        '      (+) ANODE               (-) CATHODE\n' +
        '   [Pure Silver Bar]         [Iron Spoon]\n' +
        '    Ag -> Ag⁺ + e⁻            Ag⁺ + e⁻ -> Ag (coats spoon!)\n' +
        '         ~~~~~~ AgNO₃(aq) electrolyte ~~~~~~',
      description: 'Pure silver anode dissolves steadily to replenish Ag⁺ ions plating cleanly onto the negatively charged iron spoon cathode.',
    },
    workedExamples: [
      {
        problem: 'A steady current of 5.0 A passes through aqueous CuSO₄ solution for 32 minutes 10 seconds. Calculate the mass of copper deposited at the cathode. (Cu = 63.5, 1 F = 96,500 C)',
        steps: [
          'Convert time to seconds: t = (32 × 60) + 10 = 1,920 + 10 = 1,930 s.',
          'Charge Q = I × t = 5.0 × 1,930 = 9,650 C.',
          'Faradays passed = 9,650 ÷ 96,500 = 0.10 F.',
          'Half-equation: Cu²⁺ + 2e⁻ → Cu (2 F deposit 1 mol = 63.5 g).',
          'Mass deposited = (0.10 ÷ 2) × 63.5 = 0.05 × 63.5 = 3.175 g.',
        ],
        answer: 'Mass of copper deposited = 3.175 g.',
      },
    ],
    keyPoints: [
      'PANIC: Positive Anode (Oxidation), Negative Is Cathode (Reduction).',
      '1 Faraday = 96,500 C = 1 mole of electrons (Cu²⁺ needs 2F; Al³⁺ needs 3F; Ag⁺ needs 1F).',
      'ALWAYS convert minutes/hours to SECONDS before using Q = I × t!',
      'In electroplating: Object = CATHODE; Pure plating metal = ANODE.',
      'Dilute H₂SO₄ electrolysis yields H₂ : O₂ = 2 : 1 by volume.',
    ],
    topicSummary:
      'Electrolysis drives non-spontaneous redox reactions with direct current governed by ECS order, concentration, and electrode activity. Faraday’s Laws convert current and time straight into exact deposited masses powering electroplating, refining, and metal extraction.',
    practiceQuestions: [
      {question: 'Define an electrolyte and explain why molten NaCl conducts while solid NaCl does not.', answer: 'A substance conducting electricity via mobile ions while decomposing chemically. Solid NaCl locks ions in a fixed lattice; melting frees mobile Na⁺ and Cl⁻ ions.'},
      {question: 'Why does the blue colour of aqueous CuSO₄ fade with platinum electrodes yet stay unchanged with copper electrodes?', answer: 'With Pt anodes, Cu²⁺ leaves solution without replacement (fades). With active Cu anodes, each deposited Cu atom is instantly replaced by one dissolving from the anode (constant concentration).'},
      {question: 'Calculate the mass of silver deposited when 9,650 C passes through AgNO₃(aq). (Ag=108, F=96,500 C)', answer: 'Ag⁺ + e⁻ → Ag (1 F = 108 g). 9,650 C = 0.1 F → 0.1 × 108 = 10.8 g.'},
      {question: 'Two cells containing CuSO₄ and AgNO₃ are wired in series. If 3.175 g of Cu deposits (Cu=63.5), calculate the mass of Ag deposited (Ag=108).', answer: 'n(Cu) = 3.175÷63.5 = 0.05 mol → charge = 2 × 0.05 = 0.10 F → n(Ag) = 0.10 mol → mass Ag = 0.10 × 108 = 10.8 g.'},
      {question: 'In electroplating a steel key with chromium, state which material serves as: (a) anode, (b) cathode, and (c) electrolyte.', answer: '(a) Pure chromium bar, (b) Steel key, (c) Aqueous chromium salt solution.'},
      {question: 'State the exact gas products at cathode and anode during electrolysis of concentrated NaCl brine with graphite electrodes.', answer: 'Cathode: Hydrogen (H₂); Anode: Chlorine (Cl₂) (concentration beats OH⁻!).'},
    ],
  },
  {
    id: 'ss2-chemistry-t1-s1',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'chemistry',
    order: 4,
    title: 'Periodic Table Trends Full Study',
    summary:
      'Diagonal relationship (Li–Mg, Be–Al, B–Si), oxide nature across Period 3 (basic → amphoteric → acidic), anomalous first-row properties, and halide/alkali reactivity tests.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Why does aluminium oxide (Al₂O₃) dissolve smoothly inside BOTH strong acid AND strong alkali—sitting right between basic Na₂O and acidic SO₃? Looking closer across Period 3 and diagonal pairs uncovers the subtle real-world chemistry separating metals, amphoteric oxides, non-metals, and semiconductors!',
    definitions: [
      {term: 'Basic Oxide', meaning: 'A metallic oxide reacting with acids to form salt and water (e.g. Na₂O, MgO, CaO, K₂O).'},
      {term: 'Acidic Oxide', meaning: 'A non-metallic oxide dissolving in water to form acids or neutralizing alkalis (e.g. CO₂, SO₂, SO₃, P₄O₁₀, NO₂).'},
      {term: 'Amphoteric Oxide', meaning: 'A special borderline oxide reacting with BOTH acids AND strong alkalis to yield salt and water (e.g. Al₂O₃, ZnO, PbO!).'},
      {term: 'Neutral Oxide', meaning: 'A rare non-metal oxide showing neither acidic nor basic behaviour (e.g. CO, NO, N₂O, H₂O!).'},
      {term: 'Diagonal Relationship', meaning: 'Similarity in chemical properties between a Period 2 element and the diagonally lower Period 3 neighbour (Li–Mg, Be–Al, B–Si).'},
      {term: 'First Ionization Exception (B vs Be, O vs N)', meaning: 'Small dips across Period 2 where paired p-electrons (O) or new p-subshell (B) are slightly easier to remove than expected.'},
    ],
    formulas: [
      {label: 'Amphoteric Proof (Al₂O₃)', expression: 'Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O   |   Al₂O₃ + 2NaOH + 3H₂O → 2NaAl(OH)₄'},
    ],
    sections: [
      {
        heading: 'Period 3 Oxides Shift: Basic → Amphoteric → Acidic',
        paragraphs: ['Crossing Period 3 (Na → Cl) shows the textbook transition from ionic metallic solids to covalent acidic gases:'],
        bullets: [
          'Na₂O & MgO: Ionic basic oxides (Na₂O + H₂O → 2NaOH strong alkali, pH 13–14!).',
          'Al₂O₃: Amphoteric! Reacts with both HCl and NaOH.',
          'SiO₂ (quartz/sand): Giant covalent weakly acidic oxide (insoluble in water, reacts with hot NaOH).',
          'P₄O₁₀, SO₂, SO₃, Cl₂O₇: Covalent acidic oxides forming H₃PO₄, H₂SO₃, H₂SO₄, HClO₄!',
        ],
      },
      {
        heading: 'Diagonal Relationship Pairs (ZAP Trick)',
        paragraphs: ['Moving one step right (+nuclear pull) and one step down (+new shell) cancels out—keeping charge/size ratio nearly identical!'],
        bullets: [
          'Li (G1) ≈ Mg (G2): Both form normal oxides & nitrides directly; carbonates decompose on heating!',
          'Be (G2) ≈ Al (G13): Both form amphoteric oxides & covalent chlorides; resist acid via oxide coat!',
          'B (G13) ≈ Si (G14): Both act as hard metalloid semiconductors.',
        ],
      },
    ],
    typesList: [
      {name: 'Basic Oxides', description: 'Most ionic metal oxides.', example: 'Na₂O, K₂O, CaO, MgO, CuO.'},
      {name: 'Amphoteric Oxides', description: 'React with BOTH acid & strong base ("ZAP").', example: 'ZnO, Al₂O₃, PbO (and SnO)!'},
      {name: 'Acidic Oxides', description: 'Non-metal acid anhydrides.', example: 'CO₂, SO₂, SO₃, NO₂, P₄O₁₀.'},
      {name: 'Neutral Oxides', description: 'Ignore both litmus papers.', example: 'CO, NO, N₂O, H₂O.'},
    ],
    characteristics: [
      'Chlorides across Period 3 shift from ionic solids (NaCl pH 7, MgCl₂) → covalent hydrolysing solids/liquids (AlCl₃, SiCl₄, PCl₅ giving steamy HCl fumes!).',
      'Memorize "ZAP" for amphoteric oxides/hydroxides: Zinc, Aluminium, Lead!',
      'Memorize "CO, NO, N₂O, H₂O" for common neutral oxides!',
    ],
    advantages: [
      'Recognizing Period 3 oxide/chloride shifts predicts pH, bonding, and industrial hazards immediately.',
    ],
    disadvantages: [
      'Small subshell dips (O slightly lower IE than N due to paired 2p repulsion) trip up careless students.',
    ],
    table: {
      title: 'Period 3 Elements: Oxides, Bonding & Acid-Base Nature',
      headers: ['Element', 'Oxide', 'Bonding Type', 'Acid-Base Character', 'Reaction w/ Water'],
      rows: [
        ['Na', 'Na₂O', 'Ionic', 'Strongly Basic', 'Forms NaOH (pH 13–14)'],
        ['Mg', 'MgO', 'Ionic', 'Weakly Basic', 'Slightly alkaline Mg(OH)₂'],
        ['Al', 'Al₂O₃', 'Ionic/Covalent mix', 'AMPHOTERIC', 'Insoluble (reacts acid + base!)'],
        ['Si', 'SiO₂', 'Giant Covalent', 'Weakly Acidic', 'Insoluble (sand/quartz)'],
        ['P', 'P₄O₁₀', 'Simple Covalent', 'Acidic', 'Forms H₃PO₄'],
        ['S', 'SO₃ / SO₂', 'Simple Covalent', 'Strongly Acidic', 'Forms H₂SO₄ / H₂SO₃'],
      ],
    },
    diagram: {
      title: 'Oxide Character Sweep Across Period 3',
      ascii:
        '  [ Na₂O ]  [ MgO ]  [ Al₂O₃ ]  [ SiO₂ ]  [ P₄O₁₀ ]  [ SO₃ ]\n' +
        '  <--- BASIC --->   AMPHOTERIC   <--------- ACIDIC --------->',
      description: 'Across Period 3, ionic metallic basic oxides give way to amphoteric Al₂O₃ and covalent non-metal acidic oxides.',
    },
    workedExamples: [
      {
        problem: 'Explain why Oxygen (Z=8) has a slightly LOWER first ionization energy than Nitrogen (Z=7), even though Oxygen lies further right across Period 2.',
        steps: [
          'Nitrogen (1s² 2s² 2p³) holds an exactly half-filled 2p subshell (↑ ↑ ↑) — extra stable!',
          'Oxygen (1s² 2s² 2p⁴) pairs its 4th 2p electron (↑↓ ↑ ↑); mutual electron–electron repulsion inside the paired orbital makes that 4th electron slightly easier to knock out!',
        ],
        answer: 'Pairing repulsion in Oxygen’s 2p⁴ orbital lowers its ionization energy slightly below Nitrogen’s stable half-filled 2p³.',
      },
    ],
    keyPoints: [
      'Period 3 oxides: Na₂O/MgO (Basic) → Al₂O₃ (Amphoteric) → SiO₂/P₄O₁₀/SO₃ (Acidic).',
      'ZAP = Amphoteric oxides/hydroxides (ZnO, Al₂O₃, PbO).',
      'Neutral oxides: CO, NO, N₂O, H₂O.',
      'Diagonal pairs: Li–Mg, Be–Al, B–Si share similar charge/size ratios.',
      'IE dips slightly at Be→B and N→O due to subshell stability/pairing repulsion.',
    ],
    topicSummary:
      'Advanced periodic trends reveal smooth bonding transitions across Period 3 oxides and chlorides, amphoteric ZAP behaviour, diagonal Li–Mg/Be–Al similarities, and subtle quantum ionization dips explained by orbital pairing.',
    practiceQuestions: [
      {question: 'Classify each oxide as basic, acidic, amphoteric, or neutral: (a) ZnO, (b) SO₂, (c) CO, (d) CaO, (e) Al₂O₃.', answer: '(a) Amphoteric, (b) Acidic, (c) Neutral, (d) Basic, (e) Amphoteric.'},
      {question: 'Write two balanced equations proving that zinc oxide (ZnO) is amphoteric.', answer: 'ZnO + 2HCl → ZnCl₂ + H₂O (acts as base); ZnO + 2NaOH + H₂O → Na₂Zn(OH)₄ (acts as acid).'},
      {question: 'What causes the diagonal relationship between Lithium and Magnesium?', answer: 'Moving right adds nuclear pull while moving down adds a shell—cancelling out to give similar charge-to-size ratios (polarizing power).'},
      {question: 'Why does dry solid SiCl₄/liquid SiCl₄ fume heavily in damp air whereas NaCl simply dissolves peacefully?', answer: 'SiCl₄ is covalent and hydrolyses rapidly with moisture liberating steamy HCl gas; NaCl is purely ionic and dissolves cleanly to neutral solution.'},
      {question: 'Name the Period 3 element whose oxide is insoluble sand/quartz with a giant covalent network.', answer: 'Silicon (SiO₂).'},
      {question: 'Why does Boron (Z=5) have slightly lower first ionization energy than Beryllium (Z=4)?', answer: 'Boron removes a higher-energy, slightly more shielded 2p¹ electron rather than Beryllium’s stable full 2s² subshell.'},
    ],
  },
];
