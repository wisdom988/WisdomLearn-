import type {LessonTopic} from '../../types';

export const CHEM_SS3_T1A_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-chem-1',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'chemistry',
    order: 1,
    title: 'Organic Chemistry: Alkanes, Alkenes & Alkynes',
    summary:
      'Homologous series, IUPAC naming, isomerism, saturated vs unsaturated hydrocarbons, laboratory preparation, combustion, substitution, addition, and chemical tests for ethene and ethyne.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Over 90% of all known chemical compounds are carbon-based organic molecules—from natural cooking gas (methane) and fruit-ripening hormones (ethene) to welding torch fuel (ethyne). Understanding how carbon catenates into chains and rings unlocks the entire chemistry of fuels, plastics, medicines, and living tissues.',
    definitions: [
      {term: 'Hydrocarbon', meaning: 'An organic compound composed exclusively of hydrogen and carbon atoms (e.g., CH₄, C₂H₄, C₂H₂).'},
      {term: 'Catenation', meaning: 'The unique ability of carbon atoms to form long stable chains, branched chains, and rings by covalent bonding with one another.'},
      {term: 'Homologous Series', meaning: 'A family of organic compounds sharing the same general formula, functional group, similar chemical properties, and a -CH₂- mass step of 14 g/mol between successive members.'},
      {term: 'Saturated Hydrocarbon', meaning: 'A hydrocarbon containing only carbon–carbon single (C–C) covalent bonds (alkanes), so no more atoms can be added.'},
      {term: 'Unsaturated Hydrocarbon', meaning: 'A hydrocarbon containing at least one double (C=C, alkenes) or triple (C≡C, alkynes) bond that readily undergoes addition reactions.'},
      {term: 'Structural Isomerism', meaning: 'Existence of compounds with the exact same molecular formula but different structural arrangements of atoms (e.g., butane and 2-methylpropane, both C₄H₁₀).'},
      {term: 'Substitution Reaction', meaning: 'A reaction typical of alkanes where one atom (e.g., H) is replaced by another atom or group (e.g., Cl) under UV light.'},
      {term: 'Addition Reaction', meaning: 'A reaction typical of alkenes and alkynes where atoms add directly across double or triple bonds to form a more saturated molecule.'},
    ],
    formulas: [
      {label: 'Alkane General Formula', expression: 'CₙH₂ₙ₊₂', notes: 'Saturated; suffix -ane (n = 1, 2, 3…).'},
      {label: 'Alkene General Formula', expression: 'CₙH₂ₙ', notes: 'One C=C double bond; suffix -ene (n ≥ 2).'},
      {label: 'Alkyne General Formula', expression: 'CₙH₂ₙ₋₂', notes: 'One C≡C triple bond; suffix -yne (n ≥ 2).'},
      {label: 'Dehydration of Ethanol to Ethene', expression: 'C₂H₅OH → C₂H₄ + H₂O', notes: 'Conc. H₂SO₄ at 170–180 °C.'},
      {label: 'Lab Preparation of Ethyne', expression: 'CaC₂ + 2H₂O → Ca(OH)₂ + C₂H₂↑', notes: 'Calcium dicarbide + cold water.'},
    ],
    sections: [
      {
        heading: 'Homologous Series & Physical Trends',
        paragraphs: [
          'As carbon chain length (n) increases down alkanes, alkenes, or alkynes, Van der Waals intermolecular forces strengthen steadily. Boiling point, melting point, viscosity, and density rise smoothly, while flammability and volatility decrease.',
          'For alkanes: C₁–C₄ (methane to butane) are gases at room temperature; C₅–C₁₇ are liquids (petrol, kerosene, diesel); C₁₈ and above are waxy solids (paraffin wax, Vaseline).',
        ],
        bullets: [
          'Every successive member differs by one -CH₂- unit (molar mass +14 g/mol).',
          'IUPAC naming rule: find the longest continuous carbon chain, number from the end nearest the double/triple bond or substituent branch, then name prefixes alphabetically.',
        ],
      },
      {
        heading: 'Key Laboratory Preparations & Reactions',
        paragraphs: [
          'Methane is prepared in the lab by heating anhydrous sodium ethanoate with soda lime (NaOH + CaO): CH₃COONa + NaOH → CH₄↑ + Na₂CO₃ (CaO prevents NaOH from absorbing moisture and attacking the glass).',
          'Alkanes burn with a clean blue flame in excess oxygen (CH₄ + 2O₂ → CO₂ + 2H₂O), but undergo photochemical substitution with chlorine in UV sunlight producing CH₃Cl → CH₂Cl₂ → CHCl₃ → CCl₄.',
          'Alkenes (ethene) burn with a slightly smoky yellow flame and undergo addition with H₂ (Ni catalyst, 150 °C → ethane), Br₂ (decolourizes reddish-brown bromine water!), HCl, steam (H₃PO₄ catalyst → ethanol), and polymerize into polythene.',
          'Alkynes (ethyne) burn with a very sooty luminous flame because of their high carbon-to-hydrogen ratio (92.3% C). With oxygen in an oxy-acetylene torch, ethyne produces a 3,000 °C flame for welding and cutting steel.',
        ],
        bullets: [
          'Unsaturation test: both ethene and ethyne decolourize reddish-brown Br₂/H₂O and purple acidified KMnO₄ solution.',
          'Distinguishing terminal alkynes (ethyne) from alkenes (ethene): ethyne gives a yellow-white precipitate with ammoniacal AgNO₃ (silver dicarbide) and a brick-red precipitate with ammoniacal CuCl (copper(I) dicarbide); ethene gives NO precipitate!',
        ],
      },
    ],
    typesList: [
      {name: 'Alkanes (Paraffins)', description: 'Unreactive saturated hydrocarbons with sp³ carbon atoms (bond angle 109.5°).', example: 'Methane (CH₄), Propane (C₃H₈), Octane (C₈H₁₈).'},
      {name: 'Alkenes (Olefins)', description: 'Planar unsaturated hydrocarbons with C=C sp² bond (bond angle 120°).', example: 'Ethene (C₂H₄), Propene (C₃H₆), But-1-ene (C₄H₈).'},
      {name: 'Alkynes', description: 'Linear unsaturated hydrocarbons with C≡C sp bond (bond angle 180°).', example: 'Ethyne (C₂H₂), Propyne (C₃H₄).'},
    ],
    characteristics: [
      'Organic hydrocarbons are non-polar, insoluble in water, and soluble in organic solvents like benzene or tetrachloromethane.',
      'Boiling points increase with molar mass, while chain branching lowers boiling point by reducing surface contact.',
      'Complete combustion always produces CO₂ and H₂O; incomplete combustion yields poisonous CO and black soot (C).',
    ],
    advantages: [
      'Clean-burning alkanes provide reliable domestic and transport fuels (LPG, petrol, CNG).',
      'Ethene serves as the foundational petrochemical feedstock for polythene, ethanol, PVC, and fruit ripening.',
      'Ethyne fuels high-temperature oxy-acetylene metal welding and cutting.',
    ],
    disadvantages: [
      'Fossil hydrocarbon combustion releases greenhouse CO₂ and toxic CO/soot causing climate change and respiratory illness.',
      'Lower hydrocarbons are highly flammable and explosive when mixed with air.',
    ],
    causes: [
      'High C:H ratio in unsaturated hydrocarbons (ethyne = 12:1 by mass) causes incomplete combustion in air, forming soot.',
    ],
    effects: [
      'Unburnt soot causes respiratory smog; CO binds irreversibly to haemoglobin forming carboxyhaemoglobin, preventing oxygen transport.',
    ],
    table: {
      title: 'Comparison of Alkanes, Alkenes, and Alkynes',
      headers: ['Feature', 'Alkanes', 'Alkenes', 'Alkynes'],
      rows: [
        ['General Formula', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ', 'CₙH₂ₙ₋₂'],
        ['Bond Type / Geometry', 'C–C (Tetrahedral, 109.5°)', 'C=C (Trigonal planar, 120°)', 'C≡C (Linear, 180°)'],
        ['Main Reaction Type', 'Substitution (UV light)', 'Addition & Polymerization', 'Addition & Acidic H replacement'],
        ['Bromine Water Test', 'No change (stays brown)', 'Decolourizes rapidly', 'Decolourizes rapidly'],
        ['Ammoniacal AgNO₃', 'No precipitate', 'No precipitate', 'Yellow-white ppt (ethyne)'],
        ['Flame in Air', 'Clean blue / non-sooty', 'Luminous, slightly smoky', 'Very smoky / sooty flame'],
      ],
    },
    diagram: {
      title: 'Molecular Structures & Lab Test Flow (C₂ Series)',
      ascii:
        '  Ethane (C2H6)      Ethene (C2H4)        Ethyne (C2H2)\n' +
        '    H   H               H   H\n' +
        '    |   |                \\ /\n' +
        '  H-C---C-H              C=C            H-C===C-H\n' +
        '    |   |                / \\\n' +
        '    H   H               H   H            (linear, 180°)\n\n' +
        '  Test: Unknown gas + Br2(aq)\n' +
        '    ├─ Stays reddish-brown ----------> Alkane (saturated)\n' +
        '    └─ Decolourizes + amm. AgNO3:\n' +
        '         ├─ No ppt ------------------> Alkene (e.g. C2H4)\n' +
        '         └─ Yellow-white ppt --------> Terminal Alkyne (C2H2)',
      description: 'Bond multiplicity increases from single (C₂H₆) to double (C₂H₄) to triple (C₂H₂), shortening bond length and increasing unsaturation reactivity.',
    },
    workedExamples: [
      {
        problem: 'A hydrocarbon X has relative molecular mass 42 and contains 85.7% carbon and 14.3% hydrogen by mass. (a) Determine its molecular formula. (b) State its homologous series and draw its IUPAC name. (C = 12, H = 1).',
        steps: [
          'Mass of C in 1 mol = 0.857 × 42 = 36 g → 36 ÷ 12 = 3 C atoms.',
          'Mass of H in 1 mol = 0.143 × 42 = 6 g → 6 ÷ 1 = 6 H atoms.',
          'Molecular formula = C₃H₆, which fits CₙH₂ₙ (n = 3).',
          'Since it is an acyclic hydrocarbon with one double bond, it is an alkene: propene (CH₂=CH–CH₃).',
        ],
        answer: 'Molecular formula: C₃H₆; Homologous series: Alkenes; Name: Propene.',
      },
      {
        problem: 'Calculate the volume of oxygen (at STP) required for the complete combustion of 20 cm³ of ethyne (C₂H₂) according to: 2C₂H₂(g) + 5O₂(g) → 4CO₂(g) + 2H₂O(g).',
        steps: [
          'From Gay-Lussac’s law, mole ratio = gas volume ratio.',
          '2 volumes C₂H₂ react with 5 volumes O₂ (ratio 1 : 2.5).',
          'For 20 cm³ C₂H₂: O₂ needed = 20 × (5/2) = 50 cm³.',
        ],
        answer: '50 cm³ of oxygen gas.',
      },
    ],
    keyPoints: [
      'Alkanes (CₙH₂ₙ₊₂) undergo substitution; alkenes (CₙH₂ₙ) and alkynes (CₙH₂ₙ₋₂) undergo addition.',
      'Bromine water & acidified KMnO₄ test for unsaturation (double or triple bonds).',
      'Only terminal alkynes (like ethyne) give a precipitate with ammoniacal AgNO₃ or CuCl.',
      'Successive members of a homologous series differ by -CH₂- (14 g/mol).',
      'Chain branching lowers the boiling point of structural isomers.',
    ],
    topicSummary:
      'Hydrocarbons divide into saturated alkanes and unsaturated alkenes/alkynes, linked by homologous formulas and physical trends. Chemical tests with bromine water, KMnO₄, and ammoniacal metal salts cleanly distinguish all three families.',
    practiceQuestions: [
      {question: 'State four characteristics of a homologous series.', answer: 'Same general formula; same functional group/similar chemical properties; successive members differ by -CH₂- (14 g/mol); gradual change in physical properties (e.g. boiling point rises with molar mass).'},
      {question: 'Write a balanced equation for the laboratory preparation of ethyne from calcium dicarbide.', answer: 'CaC₂(s) + 2H₂O(l) → Ca(OH)₂(aq) + C₂H₂(g).'},
      {question: 'Why does ethyne burn with a much more sooty flame than ethane in air?', answer: 'Ethyne has a much higher percentage of carbon by mass (92.3% vs 80.0%), so air supply is insufficient for complete oxidation, leaving unburnt carbon (soot).'},
      {question: 'How would you chemically distinguish between ethene gas and ethyne gas in the laboratory?', answer: 'Bubble each through ammoniacal silver trioxonitrate(V) (or ammoniacal copper(I) chloride). Ethyne forms a yellow-white (or brick-red) precipitate; ethene shows no reaction.'},
      {question: 'Name the two structural isomers of butane (C₄H₁₀) and state which has the lower boiling point.', answer: 'Butane (straight chain) and 2-methylpropane (branched). 2-methylpropane has the lower boiling point due to smaller surface area and weaker Van der Waals forces.'},
      {question: 'State the reagent and condition required to convert ethane to chloroethane.', answer: 'Chlorine gas (Cl₂) in the presence of diffused ultraviolet (UV) sunlight.'},
    ],
  },
  {
    id: 'ss3-chem-2',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'chemistry',
    order: 2,
    title: 'Alkanols, Alkanoic Acids & Esters',
    summary:
      'Functional groups (–OH, –COOH, –COO–), fermentation and hydration routes to ethanol, hydrogen bonding, oxidation of primary/secondary/tertiary alkanols, esterification, and industrial uses.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Oxygen-containing organic compounds give us everything from hospital antiseptics (ethanol) and sour culinary vinegar (ethanoic acid) to the sweet scents of pineapples, bananas, and perfumes (esters). Because oxygen is highly electronegative, these families form polar bonds and hydrogen bridges that dramatically transform their boiling points and solubility.',
    definitions: [
      {term: 'Alkanol (Alcohol)', meaning: 'An organic compound containing one or more hydroxyl (–OH) functional groups attached to a saturated carbon atom (general formula CₙH₂ₙ₊₁OH).'},
      {term: 'Alkanoic Acid (Carboxylic Acid)', meaning: 'An organic acid characterized by the carboxyl (–COOH) functional group (general formula CₙH₂ₙ₊₁COOH).'},
      {term: 'Ester', meaning: 'A sweet-smelling covalent compound formed by the condensation reaction between an alkanol and an alkanoic acid (functional group –COO–).'},
      {term: 'Esterification', meaning: 'A reversible condensation reaction between an alkanoic acid and an alkanol in the presence of concentrated H₂SO₄ catalyst, producing an ester and water.'},
      {term: 'Fermentation', meaning: 'Anaerobic enzyme-catalyzed breakdown of sugars (e.g., glucose) by yeast (zymase) into ethanol and carbon(IV) oxide.'},
      {term: 'Hydrogen Bonding', meaning: 'Strong dipole–dipole attraction between a hydrogen atom bonded to O, N, or F and a lone pair on a nearby electronegative atom.'},
      {term: 'Primary Alkanol', meaning: 'An alkanol whose –OH carbon is bonded to at most one other carbon atom (e.g., ethanol, CH₃CH₂OH).'},
      {term: 'Hydrolysis of Ester', meaning: 'Breaking an ester back into an alkanol and alkanoic acid (acidic) or soap salt (alkaline/saponification) using water or NaOH.'},
    ],
    formulas: [
      {label: 'Fermentation of Glucose', expression: 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂↑', notes: 'Zymase enzyme (yeast), 25–35 °C, anaerobic.'},
      {label: 'Catalytic Hydration of Ethene', expression: 'C₂H₄ + H₂O ⇌ C₂H₅OH', notes: 'H₃PO₄ catalyst, 300 °C, 60 atm.'},
      {label: 'Esterification', expression: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O', notes: 'Conc. H₂SO₄ catalyst, warm.'},
      {label: 'Acid + Carbonate Test', expression: '2CH₃COOH + Na₂CO₃ → 2CH₃COONa + CO₂↑ + H₂O', notes: 'Effervescence confirms –COOH.'},
    ],
    sections: [
      {
        heading: 'Properties & Oxidation of Alkanols',
        paragraphs: [
          'Unlike hydrocarbons of similar mass, alkanols are water-soluble (for C₁–C₄) and have unusually high boiling points because of intermolecular hydrogen bonding between –OH groups. Ethanol (Mᵣ = 46) boils at 78 °C, whereas propane (Mᵣ = 44) boils at −42 °C!',
          'Alkanols are classified by how many carbon atoms attach to the carbon bearing –OH. Warm acidified K₂Cr₂O₇ (orange → green) or KMnO₄ (purple → colourless) sharply distinguishes them.',
        ],
        bullets: [
          'Primary alkanol (e.g., ethanol): oxidizes first to an alkanal (ethanal), then with excess oxidant to an alkanoic acid (ethanoic acid).',
          'Secondary alkanol (e.g., propan-2-ol): oxidizes only to an alkanone (propanone), with no further easy oxidation.',
          'Tertiary alkanol (e.g., 2-methylpropan-2-ol): resists oxidation—K₂Cr₂O₇ stays orange!',
          'Reaction with sodium metal: 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑ (gentle effervescence of H₂ gas).',
        ],
      },
      {
        heading: 'Alkanoic Acids, Esterification & Real-World Esters',
        paragraphs: [
          'Alkanoic acids form strong hydrogen-bonded dimers in liquid/vapour phases, giving them even higher boiling points than comparable alkanols. They are weak acids that turn blue litmus red, react slowly with reactive metals, neutralize bases, and release CO₂ from NaHCO₃/Na₂CO₃.',
          'When ethanoic acid is warmed with ethanol and a few drops of conc. H₂SO₄ (catalyst and dehydrating agent shifting equilibrium right), ethyl ethanoate (CH₃COOC₂H₅) forms with a fruity scent. Notice in naming esters: alkyl group from the alkanol comes FIRST, alkanoate from the acid comes SECOND.',
        ],
        bullets: [
          'Ethyl ethanoate (nail-polish solvent, pear/fruity scent).',
          'Pentyl ethanoate (banana flavouring); ethyl butanoate (pineapple aroma).',
          'Concentrated H₂SO₄ serves two roles: (1) catalyst, (2) absorbs water to push reversible equilibrium toward more ester.',
        ],
      },
    ],
    typesList: [
      {name: 'Monohydric Alkanols', description: 'One –OH group.', example: 'Methanol (CH₃OH), Ethanol (C₂H₅OH).'},
      {name: 'Dihydric & Trihydric Alkanols', description: 'Two or three –OH groups.', example: 'Ethane-1,2-diol (antifreeze), Propane-1,2,3-triol (glycerol).'},
      {name: 'Monocarboxylic & Dicarboxylic Acids', description: 'One or two –COOH groups.', example: 'Ethanoic acid (vinegar), Ethanedioic acid (oxalic acid).'},
    ],
    characteristics: [
      'Lower alkanols and alkanoic acids (C₁–C₄) dissolve completely in water via hydrogen bonding; solubility drops as the hydrophobic alkyl chain lengthens.',
      'Esters lack an –OH hydrogen for H-bonding, so they are volatile, insoluble in water, and boil lower than their parent acids/alkanols.',
      'Yeast fermentation stops naturally at ~14–15% ethanol because higher alcohol concentrations kill yeast enzymes; fractional distillation concentrates it further.',
    ],
    advantages: [
      'Ethanol is a renewable biofuel (gasohol), antiseptic, laboratory solvent, and pharmaceutical base.',
      'Food-grade esters safely mimic natural fruit aromas and dissolve lacquers and paints.',
    ],
    disadvantages: [
      'Methanol is highly toxic—even tiny amounts damage the optic nerve causing blindness or death.',
      'Excess ethanol intake causes liver cirrhosis, addiction, and impaired motor coordination.',
    ],
    table: {
      title: 'Summary of Functional Groups: Alkanols, Acids & Esters',
      headers: ['Family', 'Functional Group', 'Oxidation (K₂Cr₂O₇)', 'NaHCO₃ Test', 'Boiling Point (similar Mᵣ)'],
      rows: [
        ['Alkanol (Primary)', '–OH', 'Turns orange → green', 'No effervescence', 'High (H-bonding)'],
        ['Alkanoic Acid', '–COOH', 'Resists mild oxidation', 'Rapid CO₂ fizzing', 'Highest (H-bonded dimers)'],
        ['Ester', '–COO–', 'No colour change', 'No effervescence', 'Moderate/Low (no H-bond)'],
      ],
    },
    diagram: {
      title: 'Esterification Bond-Making & Oxidation Ladder',
      ascii:
        '  O                        O\n' +
        '  ||                       ||\n' +
        '  CH3-C-OH  +  H-O-C2H5  <===>  CH3-C-O-C2H5  +  H2O\n' +
        '  (Acid)       (Alkanol)        (Ethyl ethanoate) (Water)\n' +
        '          \\___conc. H2SO4___/\n\n' +
        '  Primary Alkanol --[O]--> Alkanal --[O]--> Alkanoic Acid\n' +
        '  CH3CH2OH                 CH3CHO           CH3COOH\n' +
        '  (1° alcohol)             (aldehyde)       (carboxylic acid)',
      description: 'Conc. H₂SO₄ removes H from the alcohol and OH from the acid to form water and link the ester bond; oxidation converts primary alcohols via aldehydes into carboxylic acids.',
    },
    workedExamples: [
      {
        problem: 'Name the ester formed from propanoic acid and methanol, and write the balanced equation.',
        steps: [
          'The alkanol part (methanol) supplies the alkyl prefix: "methyl".',
          'The acid part (propanoic acid) supplies the alkanoate suffix: "propanoate".',
          'Combine acid + alkanol → ester + water.',
        ],
        answer: 'Methyl propanoate. Equation: C₂H₅COOH + CH₃OH ⇌ C₂H₅COOCH₃ + H₂O.',
      },
      {
        problem: 'An organic liquid L turns orange acidified K₂Cr₂O₇ green upon warming and liberates hydrogen with sodium metal, yet gives no fizzing with Na₂CO₃. Identify the functional group and explain the results.',
        steps: [
          'No fizzing with Na₂CO₃ rules out carboxylic acid (–COOH).',
          'H₂ evolution with sodium indicates an active –OH group (alkanol).',
          'Colour change of K₂Cr₂O₇ (orange → green) rules out a tertiary alkanol, confirming primary or secondary.',
        ],
        answer: 'L is a primary or secondary alkanol (functional group: –OH).',
      },
    ],
    keyPoints: [
      'Hydrogen bonding gives alkanols and alkanoic acids much higher boiling points than hydrocarbons.',
      'Acidified K₂Cr₂O₇ oxidizes 1° alkanols → alkanals → alkanoic acids, and 2° alkanols → alkanones; 3° resist oxidation.',
      'Esters form reversibly from acid + alkanol with conc. H₂SO₄ as catalyst AND dehydrating agent.',
      'Naming rule: [alkanol alkyl] [acid alkanoate] (e.g., propyl ethanoate).',
      'Fermentation uses yeast zymase at 25–35 °C anaerobically; stops near 15% ethanol.',
    ],
    topicSummary:
      'Polar hydroxyl, carboxyl, and ester functional groups govern solubility, boiling point, and reactivity across organic chemistry. Controlled oxidation links alkanols to acids, while reversible esterification produces sweet-smelling industrial solvents and food flavourings.',
    practiceQuestions: [
      {question: 'State the two industrial methods of manufacturing ethanol and compare their feedstock renewability.', answer: 'Fermentation of starch/sugar crops (renewable, batch, impure ~15% needing distillation) and catalytic hydration of ethene from crude oil (non-renewable, continuous, pure product).'},
      {question: 'Give two functions of concentrated H₂SO₄ in esterification.', answer: 'Acts as a catalyst to speed up the forward reaction and as a dehydrating agent removing water to shift equilibrium toward greater ester yield.'},
      {question: 'Write a chemical test that distinguishes ethanoic acid from ethanol.', answer: 'Add NaHCO₃ (or Na₂CO₃) solution. Ethanoic acid produces brisk effervescence of CO₂ (turning limewater milky); ethanol gives no fizzing.'},
      {question: 'Why does ethanol (Mᵣ = 46) have a much higher boiling point (78 °C) than methoxymethane (Mᵣ = 46, b.p. −24 °C)?', answer: 'Ethanol molecules form strong intermolecular hydrogen bonds via their –OH groups, whereas methoxymethane has only weaker dipole–dipole attractions.'},
      {question: 'State the products of warming propyl ethanoate with excess aqueous NaOH.', answer: 'Sodium ethanoate (CH₃COONa) and propan-1-ol (C₃H₇OH) — alkaline hydrolysis (saponification).'},
      {question: 'Why is the yeast fermentation flask fitted with a limewater airlock instead of an open stopper?', answer: 'To prevent air (oxygen) from entering—which would oxidize ethanol to ethanoic acid—while letting CO₂ escape and proving fermentation via milky limewater.'},
    ],
  },
  {
    id: 'ss3-chem-3',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'chemistry',
    order: 3,
    title: 'Giant Molecules: Carbohydrates, Proteins & Polymers',
    summary:
      'Monomers and polymers, addition vs condensation polymerization, starch/cellulose/glucose classifications, peptide bonds in proteins, hydrolysis, and environmental impacts of plastics.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Look around any room: cotton shirts, wooden desks, food starch, hair keratin, PVC water pipes, nylon ropes, and plastic bottles are ALL giant molecules (macromolecules) constructed by snapping thousands of tiny repeating units called monomers into enormous chains!',
    definitions: [
      {term: 'Macromolecule', meaning: 'A giant molecule with a very high relative molecular mass (thousands to millions), built from many repeating structural units.'},
      {term: 'Polymer', meaning: 'A long-chain giant molecule made by chemically linking numerous identical or different small molecules called monomers.'},
      {term: 'Polymerization', meaning: 'The chemical process of joining many small monomer molecules together to form a giant polymer chain.'},
      {term: 'Addition Polymerization', meaning: 'Joining unsaturated monomers (containing C=C double bonds) together without losing any small byproduct molecule (e.g., ethene → polythene).'},
      {term: 'Condensation Polymerization', meaning: 'Joining bifunctional monomers with the simultaneous elimination of a small molecule such as water (H₂O) or HCl (e.g., nylon, Terylene, proteins, starch).'},
      {term: 'Carbohydrate', meaning: 'Natural organic compound of C, H, and O (generally Cₓ(H₂O)ᵧ) including sugars, starch, and cellulose serving as energy stores and structural support.'},
      {term: 'Peptide Bond (Amide Link)', meaning: 'The covalent –CONH– linkage formed when the –COOH group of one amino acid condenses with the –NH₂ group of another, releasing water.'},
      {term: 'Thermoplastic vs Thermoset', meaning: 'Thermoplastics soften reversibly on heating and can be remoulded (polythene, PVC); thermosets cross-link permanently and char without softening (Bakelite).'},
    ],
    formulas: [
      {label: 'Formation of Polythene', expression: 'n(CH₂=CH₂) → (–CH₂–CH₂–)ₙ', notes: 'High pressure/temperature or Ziegler-Natta catalyst.'},
      {label: 'Glucose Formation / Starch Hydrolysis', expression: '(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆', notes: 'Dilute HCl + heat, or amylase enzyme.'},
      {label: 'Reducing Sugar General Formula', expression: 'C₆H₁₂O₆', notes: 'Glucose and fructose are structural isomers.'},
    ],
    sections: [
      {
        heading: 'Natural Giant Molecules: Carbohydrates & Proteins',
        paragraphs: [
          'Carbohydrates are grouped by molecular size: monosaccharides (glucose, fructose — C₆H₁₂O₆), disaccharides (sucrose, maltose, lactose — C₁₂H₂₂O₁₁), and polysaccharides (starch, glycogen, cellulose — (C₆H₁₀O₅)ₙ). Glucose, fructose, maltose, and lactose are reducing sugars (give a brick-red ppt with warm Fehling’s or Benedict’s solution); sucrose is a non-reducing sugar until hydrolyzed with dilute HCl.',
          'Proteins are natural condensation polyamides built from 20 different α-amino acids containing both –NH₂ and –COOH groups linked by peptide (–CONH–) bonds. Boiling with dilute HCl hydrolyzes proteins back into amino acids, which can be separated and identified by paper chromatography (using ninhydrin locator).',
        ],
        bullets: [
          'Iodine test: starch gives a deep blue-black colour; cellulose and simple sugars do NOT.',
          'Biuret test: proteins give a violet/purple colour with NaOH + dilute CuSO₄.',
          'Xanthoproteic test: proteins turn yellow with warm conc. HNO₃ (deepening to orange with excess NH₃).',
          'Dehydration test: conc. H₂SO₄ chars sucrose/starch to black spongy carbon by stripping out H₂O elements.',
        ],
      },
      {
        heading: 'Synthetic Polymers: Addition vs Condensation',
        paragraphs: [
          'Addition polymers grow solely by opening C=C double bonds: polythene (bags), polypropene (crates/ropes), polychloroethene / PVC (pipes/wire insulation), poly(tetrafluoroethene) / PTFE/Teflon (non-stick cookware), and poly(phenylethene) / polystyrene (packaging foam).',
          'Condensation polymers lose H₂O (or HCl) at each step: Nylon-6,6 (a synthetic polyamide made from hexane-1,6-diamine + hexanedioic acid — same –CONH– link as proteins!) and Terylene / PET (a polyester made from benzene-1,4-dicarboxylic acid + ethane-1,2-diol — same –COO– ester link as fats!).',
        ],
        bullets: [
          'Nylon resists abrasion and rotting (fishing nets, parachutes, tyres).',
          'Terylene resists creasing and absorbs little water (shirt blends, plastic drinks bottles).',
        ],
      },
    ],
    typesList: [
      {name: 'Natural Addition Polymer', description: 'Polyisoprene chains in latex sap.', example: 'Natural rubber (vulcanized with sulphur cross-links for car tyres).'},
      {name: 'Natural Condensation Polymers', description: 'Biological macromolecules.', example: 'Starch, cellulose, glycogen, proteins, DNA.'},
      {name: 'Synthetic Addition Polymers', description: 'From alkenes; no byproduct.', example: 'Polythene, PVC, PTFE (Teflon), Polystyrene.'},
      {name: 'Synthetic Condensation Polymers', description: 'Two monomers + H₂O/HCl loss.', example: 'Nylon-6,6 (polyamide), Terylene/PET (polyester), Bakelite (thermoset).'},
    ],
    characteristics: [
      'Thermoplastics have linear chains with weak intermolecular forces → soften on heating, recyclable.',
      'Thermosets have rigid covalent cross-links between chains → heat-resistant electrical sockets (Bakelite), cannot be remoulded.',
      'Vulcanization heats natural rubber with ~3–5% sulphur to introduce –S–S– bridges, making tyres hard, elastic, and heat-stable.',
    ],
    advantages: [
      'Synthetic plastics are lightweight, waterproof, corrosion-proof, cheap to mould, and strong electrical insulators.',
      'Proteins and carbohydrates sustain all biological energy, enzyme catalysis, and structural tissue growth.',
    ],
    disadvantages: [
      'Most addition polymers are non-biodegradable, clogging drains, harming marine wildlife, and persisting in landfills for centuries.',
      'Burning PVC or polystyrene emits toxic HCl fumes, soot, and dioxins.',
    ],
    causes: [
      'Strong unreactive C–C backbone bonds in polythene/PVC resist bacterial enzyme breakdown.',
    ],
    effects: [
      'Flooding from blocked urban gutters, microplastic bioaccumulation, and toxic air pollution from open plastic burning.',
    ],
    table: {
      title: 'Addition vs Condensation Polymerization',
      headers: ['Feature', 'Addition Polymerization', 'Condensation Polymerization'],
      rows: [
        ['Monomer Requirement', 'Unsaturated (C=C double bond)', 'Two functional groups (e.g. –OH, –COOH, –NH₂)'],
        ['Small Byproduct Lost?', 'None (100% atom economy)', 'Yes (usually H₂O or HCl)'],
        ['Examples (Synthetic)', 'Polythene, PVC, Teflon, Polystyrene', 'Nylon-6,6, Terylene (PET), Bakelite'],
        ['Examples (Natural)', 'Natural rubber (polyisoprene)', 'Starch, Cellulose, Proteins'],
        ['Biodegradability', 'Very low (persistent pollution)', 'Natural ones biodegradable; some polyesters recyclable'],
      ],
    },
    diagram: {
      title: 'Comparison of Linkage Bonds in Giant Molecules',
      ascii:
        '  Polythene (C-C):        -[CH2 - CH2]-[CH2 - CH2]-\n' +
        '  Polyamide / Protein:    -[CO - R - NH]-[CO - R - NH]-   (peptide/amide link)\n' +
        '  Polyester / Terylene:   -[CO - R - O]-[CO - R - O]-     (ester link)\n' +
        '  Polysaccharide (Starch): -[C6H10O5] - O - [C6H10O5]-    (glycosidic link)',
      description: 'Addition polymers form pure carbon–carbon chains, whereas condensation polymers link monomers through amide, ester, or glycosidic oxygen/nitrogen bridges.',
    },
    workedExamples: [
      {
        problem: 'Draw the repeating unit of the addition polymer formed from propene (CH₂=CH–CH₃) and name the polymer.',
        steps: [
          'Break the C=C double bond into a single C–C bond.',
          'Extend open bonding arms outward from both double-bond carbons.',
          'Keep the –CH₃ group attached to the second carbon as a side branch.',
        ],
        answer: 'Polypropene; repeating unit: –[CH₂–CH(CH₃)]–.',
      },
      {
        problem: 'Explain why starch gives a positive brick-red Fehling’s test ONLY AFTER boiling with dilute HCl followed by neutralization with NaOH.',
        steps: [
          'Starch is a huge polysaccharide with very few free reducing aldehyde ends.',
          'Boiling with dilute HCl hydrolyzes glycosidic bonds, breaking starch into glucose (reducing sugar).',
          'NaOH neutralizes excess HCl because Fehling’s reagent only reacts in alkaline medium.',
        ],
        answer: 'Acid hydrolysis breaks non-reducing starch into glucose; NaOH restores the alkaline medium needed for Fehling’s test.',
      },
    ],
    keyPoints: [
      'Addition polymers (polythene, PVC, PTFE) form with NO byproduct; condensation polymers (nylon, Terylene, proteins) eliminate H₂O/HCl.',
      'Starch = blue-black with iodine; reducing sugars = brick-red with Fehling’s/Benedict’s; proteins = violet with Biuret.',
      'Sucrose is a non-reducing disaccharide until acid-hydrolyzed to glucose + fructose.',
      'Thermoplastics soften on heating; thermosets (Bakelite) cross-link permanently.',
      'Vulcanization cross-links rubber with sulphur for strength and elasticity.',
    ],
    topicSummary:
      'Giant molecules—natural starch, cellulose, and proteins alongside synthetic polythene, PVC, nylon, and Terylene—are built by addition or condensation polymerization. Functional linkages determine their biodegradability, heat response, and laboratory identification tests.',
    practiceQuestions: [
      {question: 'Distinguish clearly between addition and condensation polymerization with one example each.', answer: 'Addition joins unsaturated monomers with no byproduct (e.g., ethene → polythene). Condensation joins bifunctional monomers while eliminating small molecules like H₂O (e.g., nylon-6,6 or starch).'},
      {question: 'Name the monomer of PVC and give two common uses of PVC.', answer: 'Chloroethene (vinyl chloride, CH₂=CHCl). Uses: water pipes, electrical cable insulation, artificial leather.'},
      {question: 'State the chemical link shared by both nylon-6,6 and natural proteins.', answer: 'The amide (peptide) linkage: –CONH–.'},
      {question: 'Explain the difference between thermoplastic and thermosetting plastics with one example of each.', answer: 'Thermoplastics soften when heated and can be reshaped (e.g., polythene). Thermosets undergo permanent cross-linking when moulded and do not soften on reheating (e.g., Bakelite).'},
      {question: 'Describe the chemical tests that confirm starch and protein separately in a food sample.', answer: 'Starch: add iodine solution → deep blue-black colour. Protein: add NaOH then dilute CuSO₄ (Biuret test) → violet/purple colour.'},
      {question: 'Why does burning PVC pose a greater environmental hazard than burning pure polythene?', answer: 'PVC contains chlorine atoms, so combustion releases corrosive, toxic hydrogen chloride (HCl) gas and dangerous dioxins alongside soot.'},
    ],
  },
  {
    id: 'ss3-chemistry-t1-s1',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'chemistry',
    order: 4,
    title: 'Metals: Extraction of Al, Fe, Sn, Cu',
    summary:
      'Mineral ores, the reactivity series rule for extraction (electrolysis vs carbon reduction), Hall–Héroult process for aluminium, Blast Furnace for iron, tin smelting, copper roasting/refining, and alloys.',
    readMinutes: 20,
    notes: [],
    introduction:
      'Almost every metal we rely on—steel bridges, aircraft bodies, copper cables, and food-tin coatings—starts buried underground as rocky mineral ores. Extracting pure metal means overcoming the chemical bonds holding metal ions to oxygen or sulphur, using a method strictly dictated by each metal’s position in the electrochemical reactivity series!',
    definitions: [
      {term: 'Ore', meaning: 'A naturally occurring rock or mineral deposit containing a sufficiently high percentage of a metal compound to make extraction economically profitable.'},
      {term: 'Gangue', meaning: 'Unwanted earthy impurities (sand, clay, rock) mixed inside mined mineral ores.'},
      {term: 'Smelting', meaning: 'Extracting a metal from its ore by heating with a reducing agent (usually carbon/CO) inside a furnace above the metal’s melting point.'},
      {term: 'Slag', meaning: 'Molten glassy waste (e.g., calcium trioxosilicate(IV), CaSiO₃) formed when limestone flux reacts with acidic silica impurities, floating on top of molten iron.'},
      {term: 'Cryolite (Na₃AlF₆)', meaning: 'A fluoride flux added to bauxite in the Hall–Héroult cell to lower molten Al₂O₃’s melting point from ~2,050 °C to ~950 °C and boost conductivity.'},
      {term: 'Roasting', meaning: 'Heating a sulphide ore strongly in excess air to convert it into an oxide (e.g., 2Cu₂S + 3O₂ → 2Cu₂O + 2SO₂↑).'},
      {term: 'Flux', meaning: 'A substance (e.g., limestone, CaCO₃) added to a furnace to react with high-melting gangue impurities and form an easily removable liquid slag.'},
      {term: 'Alloy', meaning: 'A homogeneous solid mixture of a metal with one or more other metals or carbon, engineered for greater strength, hardness, or corrosion resistance.'},
    ],
    formulas: [
      {label: 'Iron Reduction in Blast Furnace', expression: 'Fe₂O₃(s) + 3CO(g) → 2Fe(l) + 3CO₂(g)', notes: 'Main reducing agent is carbon monoxide (CO).'},
      {label: 'Slag Formation', expression: 'CaO(s) + SiO₂(s) → CaSiO₃(l)', notes: 'Limestone decomposes: CaCO₃ → CaO + CO₂.'},
      {label: 'Hall–Héroult Cathode', expression: 'Al³⁺(l) + 3e⁻ → Al(l)', notes: 'Molten Al sinks to bottom of cell.'},
      {label: 'Tin Smelting', expression: 'SnO₂(s) + 2C(s) → Sn(l) + 2CO(g)', notes: 'Cassiterite ore reduced with coke.'},
    ],
    sections: [
      {
        heading: 'Aluminium (Al) — Hall–Héroult Electrolytic Process',
        paragraphs: [
          'Aluminium sits high above carbon in the reactivity series, so carbon cannot reduce Al₂O₃. First, impure bauxite (Al₂O₃·2H₂O) is purified by digesting in hot NaOH (Bayer process), leaving insoluble red-mud Fe₂O₃ behind, precipitating Al(OH)₃, and calcining to pure alumina (Al₂O₃).',
          'Pure alumina is dissolved in molten cryolite (Na₃AlF₆) at ~950 °C in a steel cell lined with carbon (cathode). Hanging graphite blocks serve as anodes. At the cathode, Al³⁺ ions gain electrons to form liquid Al tapped from the floor. At the anode, O²⁻ ions form O₂, which immediately burns the hot carbon anodes into CO₂—so the anodes MUST be replaced regularly!',
        ],
      },
      {
        heading: 'Iron (Fe) — The Blast Furnace',
        paragraphs: [
          'Haematite (Fe₂O₃), coke (C), and limestone (CaCO₃) are fed into the top of a tall Blast Furnace while preheated air blasts in near the bottom (tuyeres).',
          'Step 1: C + O₂ → CO₂ (strongly exothermic, heats furnace to ~1,900 °C). Step 2: CO₂ + C → 2CO (generates the active reducing gas). Step 3: Fe₂O₃ + 3CO → 2Fe + 3CO₂. Step 4: CaCO₃ → CaO + CO₂, then CaO + SiO₂ → CaSiO₃ (molten slag floats above denser molten pig iron and protects it from re-oxidation!).',
        ],
        bullets: [
          'Pig iron (~4% C) is brittle; refining it by blowing oxygen into a Basic Oxygen Converter removes excess C/S/P to make versatile steel.',
        ],
      },
      {
        heading: 'Tin (Sn) and Copper (Cu) Extraction & Refining',
        paragraphs: [
          'Tin (cassiterite, SnO₂ — famously mined in Jos Plateau, Nigeria) is concentrated by gravity washing/magnetic separation, roasted to remove S/As impurities, and smelted with coke and limestone in a reverberatory furnace: SnO₂ + 2C → Sn + 2CO.',
          'Copper (copper pyrites, CuFeS₂, or chalcocite, Cu₂S) is concentrated by froth flotation, roasted partially to Cu₂O/Cu₂S, and smelted until blister copper forms (~98% pure). Because electrical wiring requires 99.99% pure Cu, blister copper is purified by ELECTROLYTIC REFINING: impure Cu is the ANODE, pure thin Cu is the CATHODE, and acidified CuSO₄(aq) is the electrolyte! Precious Ag/Au fall beneath the anode as "anode slime".',
        ],
      },
    ],
    typesList: [
      {name: 'Electrolysis of Molten Ore', description: 'For reactive metals above carbon (K, Na, Ca, Mg, Al).', example: 'Hall–Héroult process for Al from bauxite.'},
      {name: 'Chemical Reduction with C/CO', description: 'For moderate metals below carbon (Zn, Fe, Sn, Pb).', example: 'Blast Furnace for Fe; reverberatory furnace for Sn.'},
      {name: 'Thermal Decomposition / Roasting + Refining', description: 'For low-reactivity metals (Cu, Hg, Ag, Au).', example: 'Roasting Cu₂S → blister Cu → electrolytic refining.'},
    ],
    characteristics: [
      'Aluminium resists corrosion despite high reactivity because a tough, invisible self-healing Al₂O₃ oxide skin seals the surface (thickened artificially by anodizing).',
      'Tin is non-toxic and corrosion-resistant, making it ideal for tin-plating steel food cans and making solder (Sn + Pb) or bronze (Cu + Sn).',
    ],
    advantages: [
      'Alloying boosts strength, hardness, and rust protection (e.g., stainless steel = Fe + Cr + Ni; duralumin = Al + Cu + Mg + Mn for aircraft).',
      'Electrolytic refining yields 99.99% conductivity-grade copper and recovers valuable gold/silver anode sludge.',
    ],
    disadvantages: [
      'Hall–Héroult extraction consumes enormous electricity—recycling scrap aluminium saves ~95% of that energy!',
      'Roasting sulphide ores releases SO₂ causing acid rain; smelting dumps slag heaps and greenhouse CO₂.',
    ],
    table: {
      title: 'Extraction Summary for Al, Fe, Sn, and Cu',
      headers: ['Metal', 'Main Ore', 'Extraction Method', 'Reducing Agent / Key Additive', 'Important Alloy / Use'],
      rows: [
        ['Aluminium (Al)', 'Bauxite (Al₂O₃·2H₂O)', 'Electrolysis (Hall–Héroult)', 'Electricity + Cryolite (Na₃AlF₆)', 'Duralumin (aircraft), cables'],
        ['Iron (Fe)', 'Haematite (Fe₂O₃)', 'Blast Furnace smelting', 'CO (from coke) + CaCO₃ flux', 'Steel, stainless steel (Fe+Cr+Ni)'],
        ['Tin (Sn)', 'Cassiterite (SnO₂)', 'Reverberatory smelting', 'Coke (C) + Limestone', 'Bronze (Cu+Sn), solder, food cans'],
        ['Copper (Cu)', 'Chalcopyrite (CuFeS₂)', 'Roasting + Electrolytic refining', 'Air/O₂ + CuSO₄ electrolyte', 'Brass (Cu+Zn), electrical wiring'],
      ],
    },
    diagram: {
      title: 'Simplified Blast Furnace Zones',
      ascii:
        '      Fe2O3 + Coke (C) + CaCO3   (charge hopper)\n' +
        '            \\         /\n' +
        '          |  Zone 400-700 °C  | -> Fe2O3 + 3CO -> 2Fe + 3CO2\n' +
        '          |  Zone 900-1200 °C | -> CaCO3 -> CaO + CO2; CaO+SiO2 -> CaSiO3\n' +
        '  Hot Air |  Zone 1500-1900°C | -> C + O2 -> CO2; CO2 + C -> 2CO\n' +
        '  =======>|                   |<======= Hot Air\n' +
        '          | ~~~ Molten Slag ~~| -> tapped upper outlet\n' +
        '          | ### Molten Iron ##| -> tapped bottom outlet',
      description: 'Temperature increases downward in the Blast Furnace. Molten calcium silicate slag floats on top of liquid iron, shielding it from air oxidation.',
    },
    workedExamples: [
      {
        problem: 'Explain clearly why carbon anodes in the Hall–Héroult aluminium cell must be replaced periodically.',
        steps: [
          'At the anode, oxide ions oxidize: 2O²⁻ → O₂ + 4e⁻.',
          'The cell runs at ~950 °C, well above carbon’s ignition temperature.',
          'Hot O₂ immediately burns the graphite anodes: C(s) + O₂(g) → CO₂(g), wearing them away.',
        ],
        answer: 'Oxygen discharged at the hot anode (~950 °C) continuously reacts with carbon to form CO₂ gas, burning the anodes away.',
      },
      {
        problem: 'What mass of pure iron can theoretically be extracted from 320 g of haematite (Fe₂O₃)? (Fe = 56, O = 16).',
        steps: [
          'Molar mass of Fe₂O₃ = (2×56) + (3×16) = 112 + 48 = 160 g/mol.',
          'Moles of Fe₂O₃ = 320 ÷ 160 = 2.0 mol.',
          'From formula, 1 mol Fe₂O₃ yields 2 mol Fe → 2.0 × 2 = 4.0 mol Fe.',
          'Mass of Fe = 4.0 × 56 = 224 g.',
        ],
        answer: '224 g of pure iron.',
      },
    ],
    keyPoints: [
      'Above carbon (Al): extract by electrolysis of molten ore. Below carbon (Fe, Sn): reduce with C/CO.',
      'Cryolite lowers Al₂O₃ melting point from ~2,050 °C to ~950 °C and raises electrical conductivity.',
      'Limestone removes acidic SiO₂ in the Blast Furnace as floating liquid CaSiO₃ slag.',
      'Impure blister copper is refined by electrolysis using impure Cu anode, pure Cu cathode, and CuSO₄(aq).',
      'Aluminium resists rust due to its self-sealing oxide layer (Al₂O₃).',
    ],
    topicSummary:
      'Industrial metal extraction matches ore chemistry to reactivity: electrolysis with cryolite produces aluminium, coke/CO smelting reduces iron and tin ores with slag removal, and roasting followed by electrolytic refining yields ultra-pure copper.',
    practiceQuestions: [
      {question: 'Name the chief ore of aluminium and state two functions of molten cryolite in its extraction.', answer: 'Bauxite (Al₂O₃·2H₂O). Cryolite lowers the melting point of alumina (from ~2,050 °C to ~950 °C) and increases electrical conductivity.'},
      {question: 'Write balanced equations showing how limestone removes sandy impurities (SiO₂) inside the Blast Furnace.', answer: 'CaCO₃(s) → CaO(s) + CO₂(g); then CaO(s) + SiO₂(s) → CaSiO₃(l) (molten slag).'},
      {question: 'Explain why iron is extracted by carbon reduction while aluminium requires electrolysis.', answer: 'Iron is below carbon in the reactivity series so carbon/CO displaces it from Fe₂O₃. Aluminium is above carbon, holding oxygen too strongly for carbon to reduce it.'},
      {question: 'Describe the setup used for electrolytic refining of blister copper.', answer: 'Anode: thick slab of impure blister copper; Cathode: thin strip of pure copper; Electrolyte: acidified aqueous CuSO₄. Pure copper deposits on the cathode while precious metals drop as anode slime.'},
      {question: 'Why does aluminium resist corrosion even though it is more reactive than iron?', answer: 'It immediately forms a thin, tough, impervious layer of aluminium oxide (Al₂O₃) that adheres tightly and blocks further attack by air or water.'},
      {question: 'Name the principal ore of tin mined in Nigeria and write its smelting equation with coke.', answer: 'Cassiterite (SnO₂). Equation: SnO₂(s) + 2C(s) → Sn(l) + 2CO(g).'},
    ],
  },
];
