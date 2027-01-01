import type {LessonTopic} from '../../types';

export const CHEM_SS3_T1B_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-chemistry-t1-s2',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'chemistry',
    order: 5,
    title: 'Transition Metals & Coordination',
    summary:
      'First-row d-block elements (Sc–Zn), electronic configurations (Cr/Cu exceptions), variable oxidation states, coloured ions, catalytic activity, paramagnetism, ligands, and complex ion geometry.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Ruby gemstones, deep blue copper(II) sulphate crystals, purple potassium permanganate, green chlorophyll, and red blood haemoglobin all owe their vibrant colours and biological magic to transition metals and their coordinated complex ions!',
    definitions: [
      {term: 'Transition Element', meaning: 'A d-block element that forms at least one stable ion with a partially filled d-subshell (note: Sc³⁺ is d⁰ and Zn²⁺ is d¹⁰, so Zn is often excluded from strict transition metal status).'},
      {term: 'Complex Ion', meaning: 'A central metal atom or ion covalently linked via dative (coordinate) bonds to surrounding molecules or anions called ligands (e.g., [Cu(NH₃)₄]²⁺).'},
      {term: 'Ligand', meaning: 'An ion or neutral molecule possessing at least one lone pair of electrons donated to form a coordinate bond with a central metal ion (e.g., H₂O, NH₃, Cl⁻, CN⁻).'},
      {term: 'Coordination Number', meaning: 'The total number of coordinate (dative) bonds formed directly between ligands and the central metal ion (commonly 4 or 6).'},
      {term: 'Paramagnetism', meaning: 'Weak attraction into a magnetic field caused by the presence of one or more unpaired electrons in d-orbitals.'},
      {term: 'Diamagnetism', meaning: 'Weak repulsion from a magnetic field when all electrons in an atom or ion are paired (e.g., Zn²⁺, d¹⁰).'},
      {term: 'd–d Transition', meaning: 'Absorption of visible light photons promoting an electron between split lower- and higher-energy d-orbitals, giving transition complexes their complementary colour.'},
      {term: 'Heterogeneous Catalyst', meaning: 'A catalyst in a different phase from the reactants (usually solid transition metal providing active adsorption sites for gases).'},
    ],
    formulas: [
      {label: 'Chromium Configuration (Exception)', expression: 'Cr (Z=24): [Ar] 3d⁵ 4s¹', notes: 'Half-filled d⁵ offers extra stability.'},
      {label: 'Copper Configuration (Exception)', expression: 'Cu (Z=29): [Ar] 3d¹⁰ 4s¹', notes: 'Full d¹⁰ subshell offers extra stability.'},
      {label: 'Schweitzer’s Complex Ion', expression: 'Cu(OH)₂(s) + 4NH₃(aq) → [Cu(NH₃)₄]²⁺(aq) + 2OH⁻', notes: 'Deep royal-blue solution.'},
    ],
    sections: [
      {
        heading: 'Four Classic Properties of Transition Metals',
        paragraphs: [
          'Because the 3d and 4s subshells sit extremely close in energy, transition metals readily lose different numbers of electrons, giving rise to their signature textbook traits.',
        ],
        bullets: [
          'Variable oxidation states: e.g., Fe (+2 pale green, +3 yellow-brown), Mn (+2 very pale pink, +4 black MnO₂, +6 green, +7 purple MnO₄⁻), Cr (+3 green, +6 orange Cr₂O₇²⁻).',
          'Coloured ions & compounds: partially filled d-orbitals split into energy levels; absorbing specific visible wavelengths leaves the complementary colour transmitted!',
          'Catalytic activity: Fe in Haber process (NH₃), V₂O₅ in Contact process (H₂SO₄), Ni in hydrogenation of oils, MnO₂ in H₂O₂ decomposition, Pt/Rh in catalytic converters.',
          'Complex formation & high physical strength: small highly charged ions attract lone-pair ligands strongly; delocalized 3d + 4s electrons create strong metallic bonding → high melting points, hardness, and density.',
        ],
      },
      {
        heading: 'Coordination Chemistry & Shapes of Complex Ions',
        paragraphs: [
          'Ligands can be monodentate (1 donor atom: H₂O, NH₃, Cl⁻, CN⁻), bidentate (2 donors: ethane-1,2-diamine, oxalate C₂O₄²⁻), or polydentate (EDTA⁴⁻, which chelates metal ions with 6 bonds!).',
          'Notice how to calculate coordination number and metal oxidation state inside a complex: in [Fe(CN)₆]³⁻, six monodentate CN⁻ ligands give coordination number 6, and since each CN⁻ is −1, Fe has oxidation state +3 because (+3) + 6(−1) = −3.',
        ],
        bullets: [
          'Coordination number 6 → Octahedral shape (90° bond angles), e.g., [Fe(H₂O)₆]²⁺, [Cu(H₂O)₆]²⁺.',
          'Coordination number 4 → Tetrahedral (109.5°, e.g., [CuCl₄]²⁻ yellow-green, [CoCl₄]²⁻ blue) OR square planar (90°, e.g., [Pt(NH₃)₂Cl₂] cisplatin!).',
          'Coordination number 2 → Linear (180°, e.g., [Ag(NH₃)₂]⁺ Tollens’ reagent!).',
        ],
      },
    ],
    typesList: [
      {name: 'Monodentate Ligands', description: 'Donate 1 lone pair each.', example: 'H₂O (aqua), NH₃ (ammine), Cl⁻ (chloro), CN⁻ (cyano).'},
      {name: 'Bidentate / Polydentate (Chelating)', description: 'Grab metal ion like a claw with ≥2 donor pairs.', example: 'Oxalate (C₂O₄²⁻), EDTA⁴⁻ (used in water hardness titration).'},
      {name: 'Cationic vs Anionic Complexes', description: 'Net positive or negative charge on bracketed sphere.', example: '[Cu(NH₃)₄]²⁺ (cationic), [Fe(CN)₆]⁴⁻ (anionic).'},
    ],
    characteristics: [
      'Sc³⁺ (3d⁰) and Zn²⁺ (3d¹⁰) are colourless and diamagnetic because no d–d electronic transitions are possible!',
      'When forming ions, transition metals ALWAYS lose their 4s electrons BEFORE their 3d electrons (e.g., Fe²⁺ is [Ar] 3d⁶, NOT 3d⁴4s²).',
      'Paramagnetism strength rises with unpaired electron count (peaks at Mn²⁺/Fe³⁺ with 5 unpaired 3d electrons).',
    ],
    advantages: [
      'Industrial transition-metal catalysts drastically slash energy costs and speed up ammonia, sulphuric acid, and margarine production.',
      'Biological complexes power life: Fe²⁺ in haemoglobin binds O₂; Co in Vitamin B₁₂; Pt complex cisplatin treats cancers.',
    ],
    disadvantages: [
      'Heavy transition-metal ions (Cr⁶⁺, Cu²⁺, Hg²⁺, Cd²⁺) are toxic water pollutants if discharged untreated.',
      'Many transition-metal compounds require costly mining and refining.',
    ],
    table: {
      title: 'Common First-Row Transition Metal Ion Colours & Configurations',
      headers: ['Ion', '3d Configuration', 'Unpaired e⁻', 'Aqueous Colour', 'Magnetic Behaviour'],
      rows: [
        ['Sc³⁺', '3d⁰', '0', 'Colourless', 'Diamagnetic'],
        ['Cr³⁺', '3d³', '3', 'Green / Violet', 'Paramagnetic'],
        ['Mn²⁺', '3d⁵', '5', 'Very pale pink', 'Strongly paramagnetic'],
        ['Fe²⁺ / Fe³⁺', '3d⁶ / 3d⁵', '4 / 5', 'Pale green / Yellow-brown', 'Paramagnetic'],
        ['Cu²⁺', '3d⁹', '1', 'Sky blue', 'Paramagnetic'],
        ['Zn²⁺', '3d¹⁰', '0', 'Colourless', 'Diamagnetic'],
      ],
    },
    diagram: {
      title: 'Octahedral vs Square Planar / Linear Complex Geometry',
      ascii:
        '       L                                     L\n' +
        '       |                 L     L             |\n' +
        '   L - M - L              \\   /           L--M--L (linear, CN=2)\n' +
        '      /|\\                   M\n' +
        '     L | L                /   \\          [Cu(NH3)4]2+ = deep blue\n' +
        '       L                 L     L         [Fe(CN)6]3-  = Coord No. 6\n' +
        '  Octahedral (CN=6)   Square Planar (CN=4)',
      description: 'Ligands donate lone pairs along axes toward the central metal ion via coordinate bonds; coordination number fixes complex ion geometry.',
    },
    workedExamples: [
      {
        problem: 'For the complex ion [Fe(CN)₆]⁴⁻, determine: (a) the coordination number of iron, (b) the oxidation state of iron, and (c) its IUPAC shape name.',
        steps: [
          'There are 6 monodentate CN⁻ ligands → Coordination number = 6.',
          'Let oxidation state of Fe be x. Each CN⁻ carries −1 charge.',
          'x + 6(−1) = −4 → x = +2 (Iron(II)).',
          'Coordination number 6 around a central metal ion gives octahedral geometry.',
        ],
        answer: '(a) 6; (b) +2 (hexacyanoferrate(II) ion); (c) Octahedral.',
      },
      {
        problem: 'Explain why aqueous ZnSO₄ is colourless whereas aqueous CuSO₄ is sky blue.',
        steps: [
          'Write ion configurations: Zn²⁺ = [Ar] 3d¹⁰ (completely full d-subshell); Cu²⁺ = [Ar] 3d⁹ (partially filled d-subshell).',
          'In Cu²⁺, visible red-orange light promotes a 3d electron to a higher split d-orbital, leaving complementary sky-blue light transmitted.',
          'In Zn²⁺, all 3d orbitals are completely full—no d–d electron transition can occur, so no visible light is absorbed.',
        ],
        answer: 'Cu²⁺ has a partially filled 3d⁹ subshell permitting visible d–d light absorption; Zn²⁺ has a full 3d¹⁰ subshell preventing d–d transitions.',
      },
    ],
    keyPoints: [
      'Transition metals lose 4s electrons BEFORE 3d electrons when forming cations.',
      'Exceptions: Cr = [Ar] 3d⁵ 4s¹ and Cu = [Ar] 3d¹⁰ 4s¹ (half/full d stability).',
      'Four classic traits: variable oxidation states, coloured ions, catalysts, complex ions.',
      'Zn²⁺ (3d¹⁰) and Sc³⁺ (3d⁰) are colourless and diamagnetic.',
      'CN⁻, NH₃, H₂O, and Cl⁻ donate lone pairs as ligands forming dative bonds.',
    ],
    topicSummary:
      'Close 3d and 4s orbital energies give transition metals variable oxidation states, catalytic power, paramagnetism, coloured ions via d–d transitions, and coordinate complexes with defined octahedral, tetrahedral, square planar, or linear shapes.',
    practiceQuestions: [
      {question: 'Write the full electron configurations (or [Ar] shorthand) of Cr (Z=24), Fe²⁺ (Z=26), and Cu⁺ (Z=29).', answer: 'Cr: [Ar] 3d⁵4s¹; Fe²⁺: [Ar] 3d⁶; Cu⁺: [Ar] 3d¹⁰.'},
      {question: 'Why is zinc (Zn) often NOT considered a typical transition element?', answer: 'Both the Zn atom (3d¹⁰4s²) and its only common ion Zn²⁺ (3d¹⁰) have completely filled d-subshells—hence it forms colourless compounds and shows only one oxidation state (+2).'},
      {question: 'State the catalyst used in (a) the Haber process, (b) the Contact process, and (c) hydrogenation of alkenes.', answer: '(a) Finely divided iron (Fe); (b) Vanadium(V) oxide (V₂O₅); (c) Nickel (Ni).'},
      {question: 'Define the term "ligand" and state the coordination number of copper in [Cu(NH₃)₄(H₂O)₂]²⁺.', answer: 'A ligand is an ion or molecule that donates a lone pair to form a dative bond with a central metal ion. Coordination number = 4 + 2 = 6.'},
      {question: 'What colour change is observed when excess aqueous ammonia is added to pale-blue CuSO₄(aq)?', answer: 'First a pale-blue precipitate of Cu(OH)₂ forms, which dissolves in excess NH₃ to give a deep royal-blue solution of [Cu(NH₃)₄]²⁺.'},
      {question: 'Why do transition metals generally have higher melting points and densities than Group 1 alkali metals?', answer: 'They have smaller atomic radii and contribute both 4s and 3d electrons to the metallic sea, creating far stronger metallic bonding and tighter crystal packing.'},
    ],
  },
  {
    id: 'ss3-chemistry-t1-s3',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'chemistry',
    order: 6,
    title: 'Alkaline Earth & Alkali Metals',
    summary:
      'Groups 1 (Li, Na, K) and 2 (Be, Mg, Ca, Ba): physical softness/density, flame test colours, reactions with water/oxygen/halogens, solubility & thermal stability of carbonates/nitrates, and Solvay process.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Drop a tiny sliver of potassium on water and it bursts into a lilac flame! Toss calcium into a beaker and creamy white limewater bubbles steadily. Groups 1 and 2 form the s-block—the most violently reactive metals in chemistry, shaping everything from table salt and baking soda to bone calcium and cement.',
    definitions: [
      {term: 'Alkali Metals (Group 1)', meaning: 'Soft, silvery, low-density s-block metals (Li, Na, K, Rb, Cs) with one outer s-electron that always exhibit a +1 oxidation state.'},
      {term: 'Alkaline Earth Metals (Group 2)', meaning: 'Harder, denser silvery metals (Be, Mg, Ca, Sr, Ba) with two outer s-electrons exhibiting a +2 oxidation state.'},
      {term: 'Flame Test', meaning: 'Qualitative diagnostic test where metal ions excited in a non-luminous Bunsen flame emit characteristic visible wavelengths as electrons drop back down.'},
      {term: 'Thermal Decomposition', meaning: 'Breaking down a chemical compound into simpler substances using heat alone (e.g., CaCO₃ → CaO + CO₂).'},
      {term: 'Solvay Process', meaning: 'Industrial process converting brine (NaCl), ammonia, and limestone (CaCO₃) into sodium trioxocarbonate(IV) (washing soda, Na₂CO₃).'},
      {term: 'Hard Water', meaning: 'Water containing dissolved Ca²⁺ or Mg²⁺ ions that react with soap to form insoluble scum instead of lather.'},
      {term: 'Deliquescence', meaning: 'Absorption of moisture from the air until a solid dissolves completely in the absorbed water (e.g., NaOH pellets, CaCl₂).'},
      {term: 'Efflorescence', meaning: 'Spontaneous loss of water of crystallization by a hydrated crystal exposed to dry air (e.g., Na₂CO₃·10H₂O crumbling to powder).'},
    ],
    formulas: [
      {label: 'Group 1 + Cold Water', expression: '2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g)', notes: 'Strongly exothermic; forms alkaline solution.'},
      {label: 'Group 2 + Cold Water', expression: 'Ca(s) + 2H₂O(l) → Ca(OH)₂(aq) + H₂(g)', notes: 'Mg reacts very slowly in cold water, fast in steam.'},
      {label: 'Solvay Key Step', expression: 'NaCl + NH₃ + CO₂ + H₂O → NaHCO₃↓ + NH₄Cl', notes: 'Heating NaHCO₃ yields Na₂CO₃.'},
      {label: 'Group 1 Nitrate Heating', expression: '2NaNO₃(s) → 2NaNO₂(s) + O₂(g)', notes: 'Except LiNO₃ which behaves like Group 2!'},
    ],
    sections: [
      {
        heading: 'Comparing Group 1 vs Group 2 Reactivity & Thermal Stability',
        paragraphs: [
          'Group 1 metals have lower ionization energy than Group 2 (only 1 electron to remove vs 2) and weaker metallic bonding (1 delocalized e⁻ per atom vs 2). Therefore Na is far softer, lower melting, and much more reactive than Mg.',
          'Thermal stability of carbonates and nitrates INCREASES down BOTH groups! Smaller, higher-charge cations (like Li⁺ or Mg²⁺) polarize and distort large CO₃²⁻/NO₃⁻ electron clouds strongly, making them split easily with heat. Na₂CO₃ and K₂CO₃ do NOT decompose on ordinary Bunsen heating; CaCO₃ decomposes strongly into CaO + CO₂.',
        ],
        bullets: [
          'Nitrate heating: NaNO₃/KNO₃ → nitrite + O₂ ONLY (no brown NO₂!). All Group 2 nitrates (plus LiNO₃) → metal oxide + brown NO₂↑ + O₂↑!',
          'Hydroxide solubility: Group 2 hydroxides get MORE soluble down the group (Mg(OH)₂ milky paste → Ca(OH)₂ limewater → Ba(OH)₂ soluble).',
          'Sulphate solubility: Group 2 sulphates get LESS soluble down the group (MgSO₄ soluble → CaSO₄ sparingly soluble → BaSO₄ completely insoluble white ppt used to test SO₄²⁻!).',
        ],
      },
      {
        heading: 'Important Industrial Compounds',
        paragraphs: [
          'Sodium hydroxide (caustic soda, NaOH) is manufactured by electrolysis of brine in a diaphragm/membrane cell—used in soap-making, paper, and bauxite refining. Sodium trioxocarbonate(IV) (washing soda, Na₂CO₃) is made via the Solvay process (recycling NH₃ gas by heating NH₄Cl with Ca(OH)₂!)—used in glass-making and water softening.',
          'Calcium oxide (quicklime, CaO) treats acidic soils and neutralizes furnace silica; calcium hydroxide (slaked lime, Ca(OH)₂) forms limewater to test CO₂; calcium sulphate (gypsum → Plaster of Paris, CaSO₄·½H₂O) sets orthopaedic casts.',
        ],
      },
    ],
    typesList: [
      {name: 'Alkali Metals (Group 1)', description: 'Stored under paraffin oil to stop reaction with air/water.', example: 'Li (red flame), Na (golden yellow), K (lilac).'},
      {name: 'Alkaline Earth Metals (Group 2)', description: 'Form protective surface oxides; less violently reactive.', example: 'Mg (dazzling white), Ca (brick-red), Ba (apple-green).'},
      {name: 'Diagonal Relationship', description: 'Li closely mimics Mg due to similar charge-to-size ratio.', example: 'Both Li₂CO₃ and MgCO₃ decompose on heating to oxide + CO₂.'},
    ],
    characteristics: [
      'Group 1 metals float on water (Li, Na, K have densities < 1 g/cm³) and can be cut easily with a knife.',
      'Reactivity rises down both groups as atomic radius increases and ionization energy falls.',
      'Most Group 1 compounds are white crystalline solids and completely soluble in water.',
    ],
    advantages: [
      'NaOH, Na₂CO₃, NaHCO₃, and CaO are among the cheapest, highest-volume industrial chemicals worldwide.',
      'Flame tests offer rapid, unmistakable cation identification in seconds.',
    ],
    disadvantages: [
      'K and Na ignite violently upon contact with water or moist skin, causing severe caustic burns.',
      'Solvay process produces waste CaCl₂ liquor if not carefully recycled or managed.',
    ],
    table: {
      title: 'Group 1 (Alkali) vs Group 2 (Alkaline Earth) Metals',
      headers: ['Property', 'Group 1 (Li, Na, K)', 'Group 2 (Be, Mg, Ca, Ba)'],
      rows: [
        ['Valence e⁻ / Ion Charge', '1 e⁻ / M⁺', '2 e⁻ / M²⁺'],
        ['Hardness & Melting Point', 'Very soft; low m.p. (< 180 °C)', 'Harder; much higher m.p. (> 650 °C)'],
        ['Carbonate Heating', 'Stable (except Li₂CO₃)', 'Decomposes → MO + CO₂'],
        ['Nitrate Heating', '→ MNO₂ + O₂ (except LiNO₃)', '→ MO + NO₂(brown) + O₂'],
        ['Sulphate Solubility', 'All readily soluble', 'Decreases down group (BaSO₄ insoluble)'],
        ['Flame Colours', 'Li red, Na yellow, K lilac', 'Ca brick-red, Sr crimson, Ba apple-green'],
      ],
    },
    diagram: {
      title: 'Solubility Flip Trend Down Group 2',
      ascii:
        '  DOWN GROUP 2:  Mg  --->  Ca  --->  Sr  --->  Ba\n' +
        '  OH- Solubility:  LOW  ----------------------> HIGH   (Ba(OH)2 soluble)\n' +
        '  SO4²- Solubility: HIGH ---------------------> LOW    (BaSO4 insoluble ppt!)\n' +
        '  CO3²- Stability: LOW  ----------------------> HIGH   (harder to decompose)',
      description: 'Going down Group 2, hydroxides become more soluble while sulphates become less soluble; larger cations also stabilize carbonate and nitrate anions against heat.',
    },
    workedExamples: [
      {
        problem: 'A white solid X gives a brick-red flame test. Heating X strongly gives a white residue and a brown gas that turns blue litmus red plus a gas that relights a glowing splint. Identify X and write the balanced equation.',
        steps: [
          'Brick-red flame test confirms calcium ion (Ca²⁺).',
          'Brown acidic gas = NO₂; relighting glowing splint = O₂ → indicates a nitrate(V) salt decomposing completely.',
          'Therefore X is calcium trioxonitrate(V), Ca(NO₃)₂.',
        ],
        answer: 'X = Ca(NO₃)₂. Equation: 2Ca(NO₃)₂(s) → 2CaO(s) + 4NO₂(g) + O₂(g).',
      },
    ],
    keyPoints: [
      'Group 1 metals (Na/K) are stored under oil; flame colours: Li red, Na yellow, K lilac, Ca brick-red, Ba apple-green.',
      'Thermal stability of CO₃²⁻ and NO₃⁻ increases down both groups; Na₂CO₃ is heat-stable.',
      'NaNO₃/KNO₃ yield nitrite + O₂; Group 2 nitrates yield oxide + NO₂ (brown) + O₂.',
      'In Group 2: hydroxides get MORE soluble down the group, sulphates get LESS soluble (BaSO₄ = insoluble white ppt).',
      'Solvay process makes Na₂CO₃ from brine, limestone, and recycled NH₃.',
    ],
    topicSummary:
      'Low ionization energies make s-block Groups 1 and 2 powerful reducing agents producing alkaline hydroxides and diagnostic flame colours. Cation charge density cleanly governs metallic hardness, solubility trends, and thermal decomposition patterns.',
    practiceQuestions: [
      {question: 'Why are sodium and potassium stored under liquid paraffin oil rather than in open jars?', answer: 'They react rapidly with oxygen and moisture in the air to tarnish or ignite, whereas paraffin oil excludes both air and water.'},
      {question: 'Compare the thermal decomposition products of KNO₃ and Mg(NO₃)₂.', answer: '2KNO₃ → 2KNO₂ + O₂ (nitrite + oxygen only). 2Mg(NO₃)₂ → 2MgO + 4NO₂ + O₂ (oxide + brown nitrogen dioxide + oxygen).'},
      {question: 'State the flame test colours for sodium, potassium, calcium, and barium ions.', answer: 'Na⁺: golden yellow; K⁺: lilac; Ca²⁺: brick-red; Ba²⁺: apple-green.'},
      {question: 'Explain why barium sulphate (BaSO₄) is safe to swallow as a "barium meal" for X-rays despite barium ions being toxic.', answer: 'BaSO₄ is virtually insoluble in water and stomach acid, so toxic free Ba²⁺ ions cannot dissolve or be absorbed into the bloodstream.'},
      {question: 'Name the raw materials of the Solvay process and state the industrial product.', answer: 'Brine (NaCl), limestone (CaCO₃), and recycled ammonia (NH₃) producing sodium trioxocarbonate(IV) (washing soda, Na₂CO₃).'},
      {question: 'What is meant by a "diagonal relationship"? Give one chemical similarity between Li and Mg.', answer: 'A similarity between an element and the diagonally lower-right element in the next period due to comparable charge density. Both Li₂CO₃ and MgCO₃ decompose on heating to oxide + CO₂.'},
    ],
  },
  {
    id: 'ss3-chemistry-t1-s4',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'chemistry',
    order: 7,
    title: 'Electrochemical Cells & E°cell',
    summary:
      'Galvanic (voltaic) vs electrolytic cells, Daniell cell structure, salt bridge function, Standard Hydrogen Electrode (SHE), calculating E°cell, spontaneity prediction, and commercial batteries.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Every smartphone, torchlight, and car starter converts stored spontaneous chemical energy directly into electrical current using a galvanic electrochemical cell. Using Standard Electrode Potentials (E°), chemists can predict both the EXACT voltage of any battery and whether ANY redox reaction will occur spontaneously before touching a single test tube!',
    definitions: [
      {term: 'Electrochemical (Galvanic) Cell', meaning: 'A device that generates electrical energy from a spontaneous redox reaction (e.g., Daniell cell, dry cell, car battery).'},
      {term: 'Standard Electrode Potential (E°)', meaning: 'Voltage of a half-cell measured against the Standard Hydrogen Electrode (0.00 V) at 298 K (25 °C), 1 atm gas pressure, and 1.0 mol/dm³ ion concentration.'},
      {term: 'Standard Hydrogen Electrode (SHE)', meaning: 'Reference half-cell assigned E° = 0.00 V: platinum foil bathed in H₂ gas (1 atm) dipping into 1.0 mol/dm³ H⁺(aq) at 298 K.'},
      {term: 'Salt Bridge', meaning: 'An inverted U-tube or porous strip soaked in inert electrolyte (e.g., KNO₃ or KCl) that completes the internal circuit and maintains electrical neutrality by migrating ions.'},
      {term: 'Electromotive Force (E°cell)', meaning: 'Maximum potential difference between cathode and anode under standard conditions: E°cell = E°(cathode/reduction) − E°(anode/oxidation).'},
      {term: 'Cell Notation', meaning: 'Shorthand line diagram placing oxidation anode on the LEFT and reduction cathode on the RIGHT, separated by || (salt bridge).'},
      {term: 'Secondary Cell', meaning: 'A rechargeable electrochemical cell whose redox reaction can be reversed by external charging current (e.g., lead-acid car battery, Li-ion).'},
      {term: 'Anode vs Cathode (Galvanic)', meaning: 'In a galvanic cell: Anode is NEGATIVE (−, oxidation happens); Cathode is POSITIVE (+, reduction happens).'},
    ],
    formulas: [
      {label: 'Cell EMF Equation', expression: 'E°cell = E°(cathode) − E°(anode)', notes: 'Or E°(more positive) − E°(more negative).'},
      {label: 'Spontaneity Criterion', expression: 'E°cell > 0  ⇔  ΔG° < 0 (spontaneous)', notes: 'Negative E°cell means non-spontaneous!'},
      {label: 'Gibbs–EMF Link', expression: 'ΔG° = −nFE°cell', notes: 'F = 96,500 C/mol; n = moles of e⁻ transferred.'},
      {label: 'Daniell Cell Notation', expression: 'Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)', notes: 'Left = anode (ox), Right = cathode (red).'},
    ],
    sections: [
      {
        heading: 'How the Daniell Cell Works (Classic WAEC Diagram)',
        paragraphs: [
          'Connect a zinc rod dipping in 1 M ZnSO₄ (E° = −0.76 V) to a copper rod dipping in 1 M CuSO₄ (E° = +0.34 V). Because copper has the MORE positive E°, Cu²⁺ pulls electrons from zinc through the external wire!',
          'ANODE (−, Oxidation): Zn(s) → Zn²⁺(aq) + 2e⁻ (zinc strip dissolves/gets lighter). CATHODE (+, Reduction): Cu²⁺(aq) + 2e⁻ → Cu(s) (copper strip thickens, blue colour fades). Overall: Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s); E°cell = +0.34 − (−0.76) = +1.10 V!',
        ],
        bullets: [
          'Electrons flow strictly through the EXTERNAL WIRE (from anode → cathode).',
          'Ions migrate through the SALT BRIDGE (K⁺ to cathode beaker, NO₃⁻ to anode beaker) — NEVER electrons!',
        ],
      },
      {
        heading: 'Commercial Batteries: Primary vs Secondary vs Fuel Cells',
        paragraphs: [
          'Leclanché dry cell (non-rechargeable, 1.5 V): Zn case anode, graphite rod cathode surrounded by MnO₂ (depolarizer removing H₂ gas) and NH₄Cl/ZnCl₂ paste. Lead-acid car battery (rechargeable, 6 × 2 V = 12 V): Pb anode, PbO₂ cathode, dilute H₂SO₄ electrolyte (discharging drops acid density; recharging restores it!).',
          'Hydrogen–oxygen fuel cell continuously feeds H₂ (anode) and O₂ (cathode) over porous electrodes: 2H₂ + O₂ → 2H₂O, generating clean electricity with zero greenhouse exhaust!',
        ],
      },
    ],
    typesList: [
      {name: 'Primary Cells (Non-rechargeable)', description: 'Cannot be reversed once reactants exhaust.', example: 'Leclanché dry cell (1.5 V), alkaline battery.'},
      {name: 'Secondary Cells (Rechargeable)', description: 'Reversed by passing DC charging current.', example: 'Lead-acid accumulator (12 V), Lithium-ion phone battery.'},
      {name: 'Fuel Cells', description: 'Continuous fuel & oxidant feed; never runs flat.', example: 'H₂–O₂ PEM fuel cell (spacecraft & hydrogen buses).'},
    ],
    characteristics: [
      'Remember AN OX and RED CAT: Oxidation ALWAYS happens at the Anode, Reduction ALWAYS at the Cathode—in BOTH galvanic AND electrolytic cells! Only the +/- charge sign flips.',
      'More NEGATIVE E° = stronger reducing agent (gives e⁻ easily, e.g., K, Mg, Zn). More POSITIVE E° = stronger oxidizing agent (accepts e⁻ easily, e.g., Cl₂, F₂, MnO₄⁻).',
    ],
    advantages: [
      'Portable galvanic batteries power electronics, vehicles, and medical implants.',
      'Fuel cells operate at high efficiency (~60%+) with pure water as the only emission.',
    ],
    disadvantages: [
      'Lead-acid batteries are heavy and contain toxic lead and corrosive sulphuric acid.',
      'Leclanché dry cells suffer polarization (H₂ buildup) and leak corrosive paste if left flat.',
    ],
    table: {
      title: 'Galvanic (Voltaic) Cell vs Electrolytic Cell',
      headers: ['Feature', 'Galvanic / Electrochemical Cell', 'Electrolytic Cell'],
      rows: [
        ['Energy Conversion', 'Chemical → Electrical', 'Electrical → Chemical'],
        ['Spontaneity', 'Spontaneous (E°cell > 0)', 'Non-spontaneous (needs DC battery)'],
        ['Anode (Oxidation)', 'NEGATIVE (−) electrode', 'POSITIVE (+) electrode'],
        ['Cathode (Reduction)', 'POSITIVE (+) electrode', 'NEGATIVE (−) electrode'],
        ['Example', 'Daniell cell, car battery', 'Electroplating, Brine/Al₂O₃ electrolysis'],
      ],
    },
    diagram: {
      title: 'The Daniell Cell (Zn–Cu Galvanic Cell, +1.10 V)',
      ascii:
        '            e- flow ---->   ( V )   <---- conventional I\n' +
        '          +--------------[ 1.10 V ]--------------+\n' +
        '          |                                      |\n' +
        '       [ Zn ] (-)     === Salt Bridge ===     [ Cu ] (+)\n' +
        '       (Anode)          (KNO3 in agar)        (Cathode)\n' +
        '    |           |       NO3-<-  ->K+        |           |\n' +
        '    | ZnSO4(aq) |                           | CuSO4(aq) |\n' +
        '    +-----------+                           +-----------+\n' +
        '   Zn -> Zn2+ + 2e-                        Cu2+ + 2e- -> Cu',
      description: 'Electrons travel externally from the zinc anode (−) to the copper cathode (+); KNO₃ ions migrate through the salt bridge to balance charge in both half-cells.',
    },
    workedExamples: [
      {
        problem: 'Given: Mg²⁺/Mg (E° = −2.37 V) and Ag⁺/Ag (E° = +0.80 V). (a) Write cell notation. (b) Write the overall balanced equation. (c) Calculate E°cell and predict spontaneity.',
        steps: [
          'More positive E° (+0.80 V, Ag) is cathode (reduction); more negative (−2.37 V, Mg) is anode (oxidation).',
          'Balance electrons: Mg → Mg²⁺ + 2e⁻ and 2Ag⁺ + 2e⁻ → 2Ag.',
          'Note: DO NOT double E° when multiplying Ag equation by 2! E° is an intensive property.',
          'E°cell = E°(cathode) − E°(anode) = +0.80 − (−2.37) = +3.17 V (> 0 → spontaneous!).',
        ],
        answer: '(a) Mg(s) | Mg²⁺(aq) || Ag⁺(aq) | Ag(s); (b) Mg + 2Ag⁺ → Mg²⁺ + 2Ag; (c) +3.17 V (spontaneous).',
      },
    ],
    keyPoints: [
      'Always use E°cell = E°(cathode) − E°(anode); NEVER multiply E° values by stoichiometric coefficients!',
      'Positive E°cell means spontaneous forward reaction (ΔG° < 0).',
      'Salt bridge completes the circuit and keeps both half-cells electrically neutral via ion migration.',
      'AN OX (anode = oxidation) and RED CAT (cathode = reduction) hold universally.',
      'MnO₂ acts as the depolarizer in the Leclanché dry cell to oxidize H₂ gas into water.',
    ],
    topicSummary:
      'Standard electrode potentials measured against the SHE (+0.00 V) let chemists construct galvanic cells, assign anode/cathode roles, compute exact cell voltage, and predict redox spontaneity—powering everything from dry cells to rechargeable accumulators and fuel cells.',
    practiceQuestions: [
      {question: 'State the three standard conditions required when measuring E° against the Standard Hydrogen Electrode.', answer: 'Temperature 298 K (25 °C), gas pressure 1 atm (101.3 kPa), and ion concentration 1.0 mol/dm³.'},
      {question: 'State two functions of the salt bridge in a Daniell cell.', answer: 'Completes the internal electrical circuit between half-cells and maintains electrical neutrality by allowing ions (e.g., K⁺ and NO₃⁻) to migrate into the solutions.'},
      {question: 'Given E°(Fe²⁺/Fe) = −0.44 V and E°(Cu²⁺/Cu) = +0.34 V, can copper metal displace Fe²⁺ from FeSO₄ solution?', answer: 'No. For Cu + Fe²⁺ → Cu²⁺ + Fe, E°cell = −0.44 − (+0.34) = −0.78 V (< 0), so it is non-spontaneous.'},
      {question: 'Why must you NEVER multiply E° by 2 when doubling a half-equation to balance electrons?', answer: 'E° is an intensive property (energy per unit charge, J/C = V)—doubling both moles of energy and moles of electrons leaves the ratio unchanged.'},
      {question: 'What is the role of manganese(IV) oxide (MnO₂) inside a Leclanché dry cell?', answer: 'Depolarizer: it oxidizes hydrogen gas produced at the carbon cathode to water, preventing polarization and maintaining steady voltage.'},
      {question: 'Compare the polarity of the anode in a galvanic cell versus an electrolytic cell.', answer: 'Galvanic cell: anode is NEGATIVE (−). Electrolytic cell: anode is POSITIVE (+). Oxidation occurs at the anode in both.'},
    ],
  },
  {
    id: 'ss3-chemistry-t1-s5',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'chemistry',
    order: 8,
    title: 'Chemical Kinetics & Equilibria Drills',
    summary:
      'Rate laws, reaction order, half-life patterns, activation energy & Arrhenius concept, Kc/Kp equilibrium expressions, ICE tables, Le Chatelier stress drills, and Haber/Contact optimization.',
    readMinutes: 20,
    notes: [],
    introduction:
      'Knowing a reaction is possible isn’t enough in industry—you need to know HOW FAST it runs (kinetics) and HOW FAR it goes before balancing out (equilibrium)! This SS3 problem-solving drill chapter trains you step by step on exam-favourite rate-law tables, ICE calculations, and industrial yield tradeoffs.',
    definitions: [
      {term: 'Rate Law (Rate Equation)', meaning: 'An experimentally determined equation linking reaction rate to molar concentrations of reactants raised to specific powers: Rate = k[A]ˣ[B]ʸ.'},
      {term: 'Rate Constant (k)', meaning: 'Proportionality constant in a rate law that depends strictly on temperature and catalyst—NEVER on reactant concentration.'},
      {term: 'Order of Reaction', meaning: 'The exponent on a reactant’s concentration in the rate law; overall order is the sum of all exponents (x + y).'},
      {term: 'Equilibrium Constant (Kc)', meaning: 'Ratio of product molar concentrations to reactant molar concentrations at dynamic equilibrium, each raised to its balanced stoichiometric power.'},
      {term: 'Reaction Quotient (Q)', meaning: 'Same concentration ratio as Kc measured at ANY non-equilibrium moment: Q < Kc shifts RIGHT, Q > Kc shifts LEFT.'},
      {term: 'Dynamic Equilibrium', meaning: 'Reversible closed-system state where forward rate equals reverse rate, so macroscopic concentrations stay constant.'},
      {term: 'ICE Table', meaning: 'Organized Initial–Change–Equilibrium bookkeeping grid used to solve equilibrium concentrations and Kc values without arithmetic errors.'},
      {term: 'Optimum Industrial Condition', meaning: 'Practical compromise of temperature, pressure, and catalyst balancing acceptable equilibrium yield against fast reaction rate and low plant cost.'},
    ],
    formulas: [
      {label: 'General Rate Law', expression: 'Rate = k[A]ˣ[B]ʸ', notes: 'Exponents x, y MUST come from experiment data!'},
      {label: 'Equilibrium Constant Kc', expression: 'Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ)', notes: 'Omit pure solids (s) and pure liquids (l)!'},
      {label: 'First-Order Half-Life', expression: 't½ = 0.693 / k', notes: 'Constant half-life independent of [A]₀.'},
      {label: 'Kp vs Kc Link', expression: 'Kp = Kc(RT)^Δn', notes: 'Δn = (moles gas products) − (moles gas reactants).'},
    ],
    sections: [
      {
        heading: 'Deducing Reaction Order from Initial-Rate Tables',
        paragraphs: [
          'Always compare two experiments where ONLY ONE reactant concentration changes while all others stay constant:',
        ],
        bullets: [
          'Double [A] → Rate unchanged (×1): 0th order (Rate ∝ [A]⁰).',
          'Double [A] → Rate doubles (×2): 1st order (Rate ∝ [A]¹).',
          'Double [A] → Rate quadruples (×4 = 2²): 2nd order (Rate ∝ [A]²).',
          'Never guess rate-law exponents from the balanced chemical equation unless told the reaction is a single elementary step!',
        ],
      },
      {
        heading: 'Industrial Equilibrium Tradeoffs: Haber & Contact Processes',
        paragraphs: [
          'Both processes are exothermic forward reactions that decrease gas moles (Haber: N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92 kJ/mol, 4 → 2 mol; Contact: 2SO₂ + O₂ ⇌ 2SO₃, ΔH = −197 kJ/mol, 3 → 2 mol).',
          'By Le Chatelier’s Principle, LOW temperature maximizes yield—but makes the rate painfully slow! High pressure raises yield—but demands ultra-thick expensive pipes. Industry compromises with moderate temperature (~450 °C), catalysts (Fe for Haber; V₂O₅ for Contact), and workable pressure (200 atm for Haber; ~1–2 atm for Contact because yield is already >98%!).',
        ],
      },
    ],
    typesList: [
      {name: 'Zero-Order Kinetics', description: 'Rate is constant regardless of [A].', example: 'Units of k = mol·dm⁻³·s⁻¹.'},
      {name: 'First-Order Kinetics', description: 'Rate directly proportional to [A]; constant t½.', example: 'Units of k = s⁻¹ (e.g. radioactive decay).'},
      {name: 'Second-Order Kinetics', description: 'Rate proportional to [A]² or [A][B].', example: 'Units of k = dm³·mol⁻¹·s⁻¹.'},
    ],
    characteristics: [
      'Kc changes ONLY when TEMPERATURE changes! Changing concentration, pressure, or adding a catalyst leaves Kc strictly unchanged.',
      'A catalyst speeds BOTH forward and reverse rates equally—it shortens time to reach equilibrium without shifting equilibrium position or yield.',
      'Pure solids (s) and pure liquids (l) are omitted from Kc and Kp expressions because their effective concentrations remain constant.',
    ],
    advantages: [
      'ICE tables eliminate sign and coefficient mistakes in WAEC/JAMB equilibrium calculations.',
      'Rate-law analysis exposes the slow rate-determining step inside complex multi-step mechanisms.',
    ],
    disadvantages: [
      'Confusing kinetics (how fast) with equilibrium (how far) is the #1 error costing exam marks.',
    ],
    table: {
      title: 'Quick Effect Matrix: Stress vs Rate, Equilibrium & Kc',
      headers: ['Change Applied', 'Effect on Rate', 'Equilibrium Shift (Exothermic, Δn < 0)', 'Effect on Kc'],
      rows: [
        ['Increase Temperature', 'Increases sharply', 'Shifts LEFT (endothermic side)', 'Decreases'],
        ['Increase Pressure (gases)', 'Increases', 'Shifts RIGHT (fewer gas moles)', 'No change'],
        ['Add Catalyst', 'Increases both fwd/rev equally', 'No shift (same yield faster)', 'No change'],
        ['Remove Product', 'Slows reverse rate', 'Shifts RIGHT (more product)', 'No change'],
      ],
    },
    diagram: {
      title: 'Energy Profile: Rate Barrier (Ea) vs Equilibrium Heat (ΔH)',
      ascii:
        '  Energy\n' +
        '    ^          ..uncatalyzed peak\n' +
        '    |         /  \\            Ea controls RATE (lowered by catalyst)\n' +
        '    |        /    \\           ΔH controls EQUILIBRIUM (unchanged!)\n' +
        '    |  R ---/---*  \\          * = catalyzed pathway\n' +
        '    |           |   \\____ P\n' +
        '    |           |<-- ΔH < 0 (exothermic)\n' +
        '    +---------------------> Reaction Coordinate',
      description: 'A catalyst lowers activation energy (Ea) to speed both forward and reverse reactions equally, leaving the enthalpy difference (ΔH) and equilibrium yield unchanged.',
    },
    workedExamples: [
      {
        problem: 'For 2A + B → C, initial-rate data gives: Exp 1: [A]=0.1, [B]=0.1, Rate=2×10⁻³; Exp 2: [A]=0.2, [B]=0.1, Rate=8×10⁻³; Exp 3: [A]=0.2, [B]=0.2, Rate=1.6×10⁻². Find the rate law, overall order, and k with units.',
        steps: [
          'Compare Exp 1 & 2 ([B] constant): [A] doubles (×2), Rate ×4 (= 2²) → order in A = 2.',
          'Compare Exp 2 & 3 ([A] constant): [B] doubles (×2), Rate doubles (×2) → order in B = 1.',
          'Rate law: Rate = k[A]²[B]; overall order = 2 + 1 = 3.',
          'From Exp 1: k = (2×10⁻³) ÷ [(0.1)² × (0.1)] = 2×10⁻³ ÷ 1×10⁻³ = 2.0 dm⁶·mol⁻²·s⁻¹.',
        ],
        answer: 'Rate = k[A]²[B]; overall order = 3; k = 2.0 dm⁶·mol⁻²·s⁻¹.',
      },
      {
        problem: 'Initially 2.0 mol of HI is placed in a 1.0 dm³ flask at 700 K. At equilibrium, 0.4 mol of H₂ is present for: 2HI(g) ⇌ H₂(g) + I₂(g). Calculate Kc.',
        steps: [
          'ICE setup (in mol/dm³ since V = 1.0 dm³):',
          'I: [HI]=2.0, [H₂]=0, [I₂]=0.',
          'C: [HI] − 2x, [H₂] + x, [I₂] + x. Given [H₂]eq = x = 0.4.',
          'E: [HI]=2.0 − 0.8 = 1.2; [H₂]=0.4; [I₂]=0.4.',
          'Kc = ([H₂][I₂]) ÷ [HI]² = (0.4 × 0.4) ÷ (1.2)² = 0.16 ÷ 1.44 = 0.111 (no units since Δn = 0).',
        ],
        answer: 'Kc = 0.111 (dimensionless).',
      },
    ],
    keyPoints: [
      'Rate laws and reaction orders MUST be determined experimentally, not from balanced coefficients.',
      'Only TEMPERATURE changes Kc (or Kp); catalysts never change equilibrium position or Kc.',
      'Omit pure solids (s) and pure liquids (l) from Kc expressions.',
      'Overall reaction order determines the units of rate constant k.',
      'Haber (450 °C, 200 atm, Fe) and Contact (450 °C, 1–2 atm, V₂O₅) balance yield against rate and cost.',
    ],
    topicSummary:
      'Mastering rate-law tables, unit consistency for k, ICE equilibrium bookkeeping, and Le Chatelier tradeoffs turns SS3 kinetics and equilibrium questions into predictable, high-scoring arithmetic.',
    practiceQuestions: [
      {question: 'State the single factor that changes the numerical value of the equilibrium constant Kc.', answer: 'Temperature only.'},
      {question: 'Write the Kc expression for CaCO₃(s) ⇌ CaO(s) + CO₂(g) and explain why two species are omitted.', answer: 'Kc = [CO₂]. Pure solids CaCO₃(s) and CaO(s) are omitted because their molar densities/concentrations are constant.'},
      {question: 'For a first-order reaction with k = 0.0231 s⁻¹, calculate its half-life (t½).', answer: 't½ = 0.693 ÷ 0.0231 = 30.0 s.'},
      {question: 'Explain why the Contact process operates at only ~1–2 atm rather than 200 atm even though Δn < 0.', answer: 'At 450 °C and ~1–2 atm with V₂O₅ catalyst, SO₂ conversion already exceeds 98%, so building expensive high-pressure reactors would waste money for tiny extra gain.'},
      {question: 'If Q > Kc for a reversible reaction, which way must the reaction shift to reach equilibrium?', answer: 'It shifts LEFT (reverse direction), converting excess products back into reactants until Q = Kc.'},
      {question: 'What are the units of the rate constant k for a 2nd-order reaction?', answer: 'dm³·mol⁻¹·s⁻¹ (or L·mol⁻¹·s⁻¹).'},
    ],
  },
];
