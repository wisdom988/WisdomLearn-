import type {LessonTopic} from '../../types';

export const CHEM_SS2_T2A_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-chem-4',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 9,
    title: 'Energy Changes (Thermochemistry)',
    summary:
      'Exothermic vs endothermic reactions, enthalpy changes (ΔH_f, ΔH_c, ΔH_neut, ΔH_sol), energy profile diagrams, bond-energy calculations, and Hess’s Law.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Strike a wooden match and fiery heat warms your fingers—crack a cold-pack pouch on a sprained ankle and it turns icy cold instantly! Every chemical reaction either releases heat into its surroundings (exothermic) or drinks heat inward (endothermic), measurable precisely using calorimeters, bond energies, and Hess’s Law.',
    definitions: [
      {term: 'Exothermic Reaction', meaning: 'A reaction releasing heat energy TO its surroundings, making the container feel warm (ΔH is NEGATIVE, e.g. combustion, neutralization).'},
      {term: 'Endothermic Reaction', meaning: 'A reaction absorbing heat energy FROM its surroundings, making the container feel cold (ΔH is POSITIVE, e.g. photosynthesis, NH₄NO₃ dissolving).'},
      {term: 'Enthalpy Change (ΔH)', meaning: 'Heat energy transferred at constant pressure: ΔH = H(products) − H(reactants), measured in kJ/mol.'},
      {term: 'Activation Energy (Ea)', meaning: 'Minimum initial spark or energy barrier colliding particles MUST overcome to break bonds and start reacting.'},
      {term: 'Standard Enthalpy of Combustion (ΔH°c)', meaning: 'Heat released when 1 mole of a substance burns completely in excess oxygen under standard conditions.'},
      {term: 'Standard Enthalpy of Neutralization', meaning: 'Heat evolved when 1 mole of H⁺ reacts with 1 mole of OH⁻ forming 1 mole of liquid water (~−57.3 kJ/mol for ALL strong acid + strong base pairs!).'},
      {term: 'Hess’s Law', meaning: 'Total enthalpy change for a reaction is ALWAYS identical regardless of whether it occurs in one single step or multiple intermediate steps.'},
      {term: 'Bond Energy', meaning: 'Average energy required to break 1 mole of a specific covalent bond in gaseous state (breaking = endothermic +; forming = exothermic −).'},
    ],
    formulas: [
      {label: 'Calorimetry Heat Formula', expression: 'q = m × c × ΔT   (c_water = 4.18 or 4.2 J·g⁻¹·K⁻¹)'},
      {label: 'Enthalpy from Bond Energies', expression: 'ΔH = Σ(Bonds BROKEN) − Σ(Bonds FORMED)'},
      {label: 'Enthalpy from Formation', expression: 'ΔH°rxn = ΣΔH°f(products) − ΣΔH°f(reactants)'},
    ],
    sections: [
      {
        heading: 'Bond Breaking vs Bond Making (Never Flip This Sign!)',
        paragraphs: ['Think of ripping a magnetic pair apart vs snapping two magnets together:'],
        bullets: [
          'BREAKING chemical bonds REQUIRES putting energy IN → ENDOTHERMIC (+ sign)!',
          'FORMING new chemical bonds RELEASES energy OUT → EXOTHERMIC (− sign)!',
          'If energy released forming bonds > energy needed breaking bonds → overall EXOTHERMIC (−ΔH)!',
        ],
      },
      {
        heading: 'Standard Neutralization Heat (~ −57.3 kJ/mol)',
        paragraphs: ['Why do HCl + NaOH AND HNO₃ + KOH give virtually identical ΔH = −57.3 kJ/mol?'],
        bullets: [
          'Both strong acids and strong bases ionize 100%, so the ONLY reaction occurring is H⁺(aq) + OH⁻(aq) → H₂O(l)!',
          'Weak acids (like CH₃COOH) give LESS heat (~−55 kJ/mol) because a little energy is spent first forcing weak acid molecules to ionize.',
        ],
      },
    ],
    typesList: [
      {name: 'Exothermic (−ΔH)', description: 'Products sit LOWER in energy than reactants; container warms up.', example: 'Combustion, respiration, neutralization, freezing water.'},
      {name: 'Endothermic (+ΔH)', description: 'Products sit HIGHER in energy than reactants; container chills.', example: 'Photosynthesis, thermal decomposition of CaCO₃, melting ice.'},
      {name: 'Heat of Formation (ΔH°f)', description: 'Forming 1 mol compound from standard elements (elements = 0!).', example: 'C(s) + O₂(g) → CO₂(g) (−394 kJ/mol).'},
      {name: 'Calorimetry', description: 'Measuring ΔT in insulated polystyrene cup (cuts heat loss!).', example: 'q = mcΔT → ΔH = −q ÷ n.'},
    ],
    characteristics: [
      'Remember "MEXO" (Making bonds is EXOthermic) and "BEND" (Breaking bonds is ENDothermic)!',
      'ΔH of pure elements in standard states (O₂, N₂, C_graphite, Fe) is defined as exactly zero (0 kJ/mol).',
      'A catalyst lowers Activation Energy (Ea) crest height ONLY — it NEVER changes ΔH!',
    ],
    advantages: [
      'Calorimetry determines fuel energy content (food calories, petrol/LPG efficiency) and designs safe chemical reactors.',
    ],
    disadvantages: [
      'Heat escapes rapidly from uninsulated glass beakers causing low experimental ΔH values unless lagged with polystyrene.',
    ],
    table: {
      title: 'Exothermic vs Endothermic Reactions',
      headers: ['Feature', 'Exothermic Reaction', 'Endothermic Reaction'],
      rows: [
        ['Heat Transfer', 'Releases heat TO surroundings', 'Absorbs heat FROM surroundings'],
        ['Sign of ΔH', 'NEGATIVE (−ΔH)', 'POSITIVE (+ΔH)'],
        ['Temperature Change', 'Thermometer RISES (feels hot)', 'Thermometer DROPS (feels cold)'],
        ['Energy Levels', 'Products < Reactants', 'Products > Reactants'],
        ['Examples', 'Burning wood, HCl + NaOH', 'Photosynthesis, CaCO₃ heating'],
      ],
    },
    diagram: {
      title: 'Exothermic Energy Profile With & Without Catalyst',
      ascii:
        '  Energy |\n' +
        '         |     .---.    <-- Uncatalyzed Ea (high bump!)\n' +
        '         |    / .-. \\   <-- Catalyzed Ea (lower bump!)\n' +
        '         |___/ /   \\ \\___\n' +
        '         | React.   \\    \\     ΔH = NEGATIVE (downward!)\n' +
        '         |           `----[Products]\n' +
        '         +------------------------> Reaction Progress',
      description: 'A catalyst lowers the Ea peak without moving reactants, products, or overall ΔH.',
    },
    workedExamples: [
      {
        problem: 'Using bond energies (H–H = 436, Cl–Cl = 242, H–Cl = 431 kJ/mol), calculate ΔH for: H₂(g) + Cl₂(g) → 2HCl(g).',
        steps: [
          'Bonds broken (reactants): 1(H–H) + 1(Cl–Cl) = 436 + 242 = +678 kJ.',
          'Bonds formed (products): 2(H–Cl) = 2 × 431 = 862 kJ.',
          'ΔH = Broken − Formed = 678 − 862 = −184 kJ/mol (Exothermic!).',
        ],
        answer: 'ΔH = −184 kJ/mol (Exothermic).',
      },
      {
        problem: 'Dissolving 10 g of NH₄NO₃ lowers the temperature of 100 g of water from 25°C to 18°C (c = 4.2 J/g·°C). Calculate heat absorbed (q).',
        steps: [
          'ΔT = 25 − 18 = 7°C (temp fell → endothermic!).',
          'q = m × c × ΔT = 100 × 4.2 × 7 = 2,940 J = 2.94 kJ absorbed.',
        ],
        answer: 'q = +2.94 kJ absorbed (endothermic).',
      },
    ],
    keyPoints: [
      'Exothermic = −ΔH (heats up!); Endothermic = +ΔH (cools down!).',
      'BEND (Breaking = ENDothermic) & MEXO (Making = EXOthermic).',
      'ΔH = Σ(Broken) − Σ(Formed).',
      'q = mcΔT (remember to divide J by 1,000 for kJ!).',
      'Catalysts lower Ea — NEVER change ΔH!',
    ],
    topicSummary:
      'Thermochemistry tracks reaction heat using ΔH, calorimetry (q = mcΔT), bond-energy budgets, and Hess’s Law. Distinguishing exothermic bond-forming heat release from endothermic bond breaking explains everything from rocket fuel to cold packs and photosynthesis.',
    practiceQuestions: [
      {question: 'State whether each is exothermic or endothermic: (a) burning cooking gas, (b) melting ice, (c) neutralizing HCl with NaOH, (d) photosynthesis.', answer: '(a) Exothermic, (b) Endothermic, (c) Exothermic, (d) Endothermic.'},
      {question: 'Explain why all strong acid + strong alkali neutralizations yield nearly −57.3 kJ/mol.', answer: 'Both ionize completely in water, so the net reaction in every case is simply H⁺(aq) + OH⁻(aq) → H₂O(l).'},
      {question: 'Calculate ΔH for N₂ + 3H₂ → 2NH₃ given N≡N = 945, H–H = 436, N–H = 391 kJ/mol.', answer: 'Broken: 945 + 3(436) = 2,253. Formed: 6(391) = 2,346. ΔH = 2,253 − 2,346 = −93 kJ/mol!'},
      {question: 'State Hess’s Law of Constant Heat Summation.', answer: 'Total enthalpy change for a reaction is independent of the route/number of intermediate steps taken between initial reactants and final products.'},
      {question: 'Why does a polystyrene cup give better calorimetry readings than a thin open copper beaker?', answer: 'Polystyrene is a poor heat conductor (good insulator), drastically reducing heat lost to room air.'},
      {question: 'How does adding a catalyst change (a) Activation Energy (Ea), and (b) Enthalpy Change (ΔH)?', answer: '(a) Lowers Ea; (b) Leaves ΔH completely unchanged.'},
    ],
  },
  {
    id: 'ss2-chem-5',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 10,
    title: 'Rates of Reaction & Chemical Equilibrium',
    summary:
      'Measuring reaction rates (gas syringe, mass loss, disappearing cross), 5 factors affecting rate (concentration, temp, surface area, pressure, catalyst/light), and equilibrium graph reading.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Iron rusts quietly over months while gunpowder explodes in a millisecond! Understanding what speeds up or slows down chemical reactions—and how fast reversible systems reach steady equilibrium—lets engineers prevent grain-silo dust explosions, keep food fresh in fridges, and run catalytic converters in cars.',
    definitions: [
      {term: 'Rate of Reaction', meaning: 'Change in concentration (or mass/volume) of a reactant consumed or product formed per unit time: Rate = ΔQuantity ÷ Δt.'},
      {term: 'Effective Collision', meaning: 'A molecular collision having BOTH sufficient kinetic energy (≥ Ea) AND proper geometric orientation to break old bonds and react.'},
      {term: 'Catalyst', meaning: 'A substance that increases reaction rate by providing an alternative pathway with LOWER activation energy without being permanently consumed.'},
      {term: 'Surface Area', meaning: 'Total exposed area of solid reactant—crushing lumps into fine powder exposes vastly more surface particles to collisions!'},
      {term: 'Photochemical Reaction', meaning: 'A reaction driven or accelerated directly by light energy (e.g. photosynthesis, H₂ + Cl₂ explosion, darkening AgBr photo film).'},
      {term: 'Equilibrium Rate', meaning: 'Point on a rate/volume graph where the curve flattens horizontally—reaction finished (if irreversible) OR dynamic equilibrium achieved (if reversible).'},
    ],
    formulas: [
      {label: 'Average Reaction Rate', expression: 'Rate = Δ(Mass or Gas Vol or Conc.) ÷ ΔTime'},
    ],
    sections: [
      {
        heading: 'Three Practical Ways to Measure Reaction Rate in the Lab',
        paragraphs: ['Track ANY changing observable property against a stopwatch:'],
        bullets: [
          'Gas collection (gas syringe or inverted burette): Volume of H₂ (Mg + HCl) or CO₂ (marble + HCl) recorded every 10 seconds.',
          'Mass loss on digital balance: Open cotton-plugged flask loses CO₂ mass continuously as CaCO₃ fizzes with acid.',
          'Disappearing cross (precipitation): Time taken for yellow sulphur precipitate (Na₂S₂O₃ + HCl) to hide a black X drawn beneath the flask (Rate ∝ 1/time!).',
        ],
      },
      {
        heading: 'Five Golden Factors Controlling Reaction Rate',
        paragraphs: ['Every factor works by boosting collision frequency, collision energy, or both:'],
        bullets: [
          '1. Temperature (+10°C roughly DOUBLES rate!): More molecules jump past Ea AND collide faster.',
          '2. Concentration (or Gas Pressure): More particles packed per cm³ → far more frequent collisions!',
          '3. Surface Area (Powder > Granules > Lumps): Exposes far more reactant atoms at once (why flour dust explodes!).',
          '4. Catalyst (e.g. MnO₂ for H₂O₂; Fe for Haber; V₂O₅ for Contact): Cuts Ea barrier steeply.',
          '5. Light (Photochemical): UV snaps Cl–Cl bonds triggering instant methane/H₂ reactions.',
        ],
      },
    ],
    typesList: [
      {name: 'Homogeneous Catalyst', description: 'Same physical phase as reactants.', example: 'NO₂ gas in old lead-chamber H₂SO₄ process.'},
      {name: 'Heterogeneous Catalyst', description: 'Different physical phase (usually solid catalyst + gas reactants).', example: 'Solid Fe in Haber; solid MnO₂ decomposing liquid H₂O₂.'},
      {name: 'Biological Catalyst', description: 'Protein enzymes functioning cleanly near 37°C.', example: 'Amylase, catalase, yeast zymase.'},
      {name: 'Negative Catalyst (Inhibitor)', description: 'Slows down unwanted rapid decay/oxidation.', example: 'Preservatives in food; glycerol slowing H₂O₂ breakdown.'},
    ],
    characteristics: [
      'A steeper initial slope on a Gas Volume vs Time graph means a FASTER reaction rate!',
      'Using powdered CaCO₃ instead of marble chips (SAME mass, excess acid) gives a STEEPER curve — finishing sooner — yet lands on the EXACT SAME final CO₂ volume!',
      'Doubling the limiting reactant mass doubles the FINAL gas volume.',
    ],
    advantages: [
      'Catalysts slash industrial energy bills massively and power vehicle exhaust converters cutting toxic NO/CO.',
    ],
    disadvantages: [
      'Fine coal/flour dust sparks violent underground mine and silo explosions due to gigantic surface area.',
    ],
    table: {
      title: 'How Five Factors Alter Effective Collisions & Rate',
      headers: ['Factor Increased', 'Effect on Rate', 'Main Collision Reason'],
      rows: [
        ['Temperature', 'Increases sharply (~2× per 10°C)', 'More molecules have E ≥ Ea + move faster'],
        ['Concentration', 'Increases', 'More particles per cm³ → higher frequency'],
        ['Pressure (gases)', 'Increases', 'Squeezes gas closer → higher frequency'],
        ['Surface Area (powder)', 'Increases', 'More exposed atoms hit simultaneously'],
        ['Catalyst', 'Increases strongly', 'Lowers Ea via alternate pathway'],
      ],
    },
    diagram: {
      title: 'Effect of Powder vs Lumps on CO₂ Volume vs Time',
      ascii:
        '  Vol CO₂ |\n' +
        '          |    .------------------- [SAME final volume!]\n' +
        '          |   /  .----------------´\n' +
        '          |  / .´   (Powder = STEEPER, finishes first!)\n' +
        '          | /.´     (Lumps  = shallower, slower)\n' +
        '          +---------------------------> Time (s)',
      description: 'Identical mass of powdered vs lump marble yields identical final CO₂ volume—only the initial slope (speed) changes.',
    },
    workedExamples: [
      {
        problem: 'In a disappearing-cross experiment, sodium thiosulphate reacts with HCl. At 25°C the cross disappears in 50 s; at 45°C it disappears in 12.5 s. Compare the reaction rate at 45°C to 25°C.',
        steps: [
          'Rate is inversely proportional to time: Rate ∝ 1/t.',
          'Rate ratio = t(25°C) ÷ t(45°C) = 50 ÷ 12.5 = 4.',
          'Notice +20°C jump (two +10°C rises) multiplied rate by 2 × 2 = 4×!',
        ],
        answer: 'The reaction ran exactly 4 times faster at 45°C than at 25°C.',
      },
    ],
    keyPoints: [
      'Rate = ΔQuantity ÷ Δt (for cross test: Rate = 1 ÷ t).',
      'Steeper slope = faster rate; identical limiting mass = identical final gas height!',
      'Temperature boosts BOTH speed AND fraction exceeding Ea.',
      'Catalysts lower Ea without being used up or changing final yield.',
      'Rough rule: every +10°C rise roughly doubles reaction rate.',
    ],
    topicSummary:
      'Reaction rates depend on how frequently and energetically molecules collide above activation energy—controlled tightly by temperature, concentration, pressure, surface area, light, and catalysts across both industry and everyday kitchens.',
    practiceQuestions: [
      {question: 'State the two conditions required for a molecular collision to be "effective".', answer: 'Colliding particles must possess energy ≥ activation energy (Ea) AND collide in the correct spatial orientation.'},
      {question: 'Explain why food spoils far slower inside a refrigerator (4°C) than on a kitchen table (30°C).', answer: 'Lower temperature lowers bacterial enzyme kinetic energy, sharply reducing effective collision rates driving decay.'},
      {question: 'Explain why powdered zinc reacts faster with excess HCl than an equal mass of zinc granules, yet BOTH produce the exact same volume of H₂.', answer: 'Powder offers far larger surface area so collisions occur faster initially (steeper curve), while identical moles of limiting zinc yield identical final moles/volume of H₂.'},
      {question: 'Give one industrial catalyst example each for: (a) Haber process, (b) Contact process, (c) H₂O₂ decomposition.', answer: '(a) Finely divided iron (Fe), (b) Vanadium(V) oxide (V₂O₅), (c) Manganese(IV) oxide (MnO₂).'},
      {question: 'Name two photochemical reactions driven by sunlight/UV light.', answer: 'Photosynthesis in plants and free-radical chlorination of methane (or H₂ + Cl₂ explosion; AgBr darkening in photography).'},
      {question: 'In a gas syringe test, 48 cm³ of CO₂ forms in 12 seconds. Calculate average reaction rate in cm³/s.', answer: '48 ÷ 12 = 4.0 cm³/s.'},
    ],
  },
  {
    id: 'ss2-chem-6',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 11,
    title: 'Non-Metals: Hydrogen, Oxygen & Halogens',
    summary:
      'Lab preparation, drying, collection, tests, and industrial uses of Hydrogen (pop test), Oxygen (relighting glowing splint), and Halogens (F, Cl, Br, I; bleach & displacement).',
    readMinutes: 18,
    notes: [],
    introduction:
      'Three everyday gas tests echo through every Nigerian chemistry lab: a squeaky "POP!" announces Hydrogen, a bursting glowing splint cheers Oxygen, and stinging greenish-yellow fumes bleaching damp blue litmus warn Chlorine! Meet the essential non-metals powering clean rocket fuel, hospital breathing masks, and safe drinking water.',
    definitions: [
      {term: 'Hydrogen (H₂)', meaning: 'Lightest known element; colourless, odourless, neutral, flammable gas burning with a squeaky pop and pale blue flame to form pure water.'},
      {term: 'Oxygen (O₂)', meaning: 'Colourless, odourless, neutral gas (~21% of air) supporting combustion and respiration; relights a glowing wooden splint.'},
      {term: 'Ozone (O₃)', meaning: 'Pale-blue unstable allotrope of oxygen shielding Earth from harmful UV radiation high inside the stratosphere.'},
      {term: 'Halogens (Group 17)', meaning: '"Salt-formers" (F, Cl, Br, I): toxic coloured diatomic non-metals reacting directly with metals to make ionic salts (e.g. NaCl).'},
      {term: 'Bleaching Action of Chlorine', meaning: 'Chlorine reacts with water forming hypochlorous acid (HOCl), which bleaches dyes permanently by OXIDATION (needs moisture!).'},
      {term: 'Halide Displacement', meaning: 'A MORE reactive halogen displaces a LESS reactive halide ion from aqueous solution (e.g. Cl₂ + 2KBr → 2KCl + Br₂ orange!).'},
    ],
    formulas: [
      {label: 'Lab Prep of Hydrogen', expression: 'Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)↑  (upward delivery)'},
      {label: 'Lab Prep of Oxygen (H₂O₂)', expression: '2H₂O₂(aq) —MnO₂ catalyst→ 2H₂O(l) + O₂(g)↑'},
      {label: 'Chlorine Bleaching Action', expression: 'Cl₂ + H₂O ⇌ HCl + HOCl  (HOCl + Dye → HCl + Colourless)'},
    ],
    sections: [
      {
        heading: 'Lab Preparation, Collection & Tests: H₂ vs O₂ vs Cl₂',
        paragraphs: ['Match gas density & water solubility straight to its collection method:'],
        bullets: [
          'Hydrogen (less dense than air, insoluble): Zn + dil. HCl (or dil. H₂SO₄ — NEVER HNO₃, it’s oxidizing!) → collect over water or upward delivery. Test: lighted splint → squeaky POP!',
          'Oxygen (similar density to air, slightly soluble): Catalytic H₂O₂ + MnO₂ (NO heat!) OR heated KClO₃ + MnO₂ → collect over water. Test: glowing splint → REKINDLES/RELIGHTS!',
          'Chlorine (denser than air, soluble in water): Oxidize conc. HCl using MnO₂ (heat) or KMnO₄ (no heat) → pass through water (removes HCl) + conc. H₂SO₄ (dries!) → downward delivery. Test: damp blue litmus turns RED then BLEACHES WHITE!',
        ],
      },
      {
        heading: 'Hydrogen Uses & Oxides Classification',
        paragraphs: ['Hydrogen powers industry without polluting:'],
        bullets: [
          'Hydrogenation of vegetable oil → margarine (Ni catalyst!).',
          'Haber ammonia synthesis (N₂ + 3H₂ → 2NH₃).',
          'Clean rocket fuel (liquid H₂ + O₂ → water only!).',
        ],
      },
    ],
    typesList: [
      {name: 'Fluorine (F₂)', description: 'Pale yellow gas; most reactive non-metal.', example: 'Used in toothpaste fluoride & Teflon.'},
      {name: 'Chlorine (Cl₂)', description: 'Greenish-yellow toxic gas; strong bleach.', example: 'Water sterilization, PVC plastic, bleach.'},
      {name: 'Bromine (Br₂)', description: 'Only liquid non-metal at room temp; red-brown fumes.', example: 'Test for alkenes (unsaturation!).'},
      {name: 'Iodine (I₂)', description: 'Shiny dark violet solid; sublimes to purple vapour.', example: 'Starch test (blue-black); antiseptic tincture.'},
    ],
    characteristics: [
      'Chlorine bleaches by OXIDATION (permanent!) and ONLY when damp; SO₂ bleaches by REDUCTION (temporary!).',
      'Nitric acid (HNO₃) is NOT used to make H₂ with zinc because HNO₃ oxidizes H₂ straight into water + brown NO₂!',
      'Concentrated H₂SO₄ dries H₂, O₂, and Cl₂ safely.',
    ],
    advantages: [
      'Oxygen keeps hospital patients alive and fuels steel welding; chlorine slashes waterborne cholera globally; H₂ promises zero-carbon fuel.',
    ],
    disadvantages: [
      'Chlorine gas leaks are severely toxic; CFCs destroy the protective stratospheric ozone layer (O₃).',
    ],
    table: {
      title: 'Physical States & Colours of the Halogens (Group 17)',
      headers: ['Halogen', 'State at Room Temp.', 'Colour', 'Reactivity Rank'],
      rows: [
        ['Fluorine (F₂)', 'Gas', 'Pale yellow', '1st (Most reactive!)'],
        ['Chlorine (Cl₂)', 'Gas', 'Greenish-yellow', '2nd'],
        ['Bromine (Br₂)', 'Liquid (ONLY liquid non-metal!)', 'Reddish-brown', '3rd'],
        ['Iodine (I₂)', 'Solid (sublimes!)', 'Shiny dark grey / purple vapour', '4th (Least reactive)'],
      ],
    },
    diagram: {
      title: 'Three Classic Gas Identification Tests',
      ascii:
        '  [ H₂ ]  + lighted splint   -->  Squeaky "POP!"  (burns pale blue)\n' +
        '  [ O₂ ]  + glowing splint   -->  RELIGHTS brightly!\n' +
        '  [ Cl₂ ] + damp blue litmus -->  Turns RED, then BLEACHES WHITE!',
      description: 'Never confuse a lighted splint (H₂ test) with a glowing ember splint (O₂ test).',
    },
    workedExamples: [
      {
        problem: 'Explain why dry chlorine gas does NOT bleach dry coloured cloth, yet bleaches damp coloured cloth white instantly.',
        steps: [
          'Chlorine gas itself is NOT the active bleaching agent.',
          'Water is needed to react: Cl₂ + H₂O ⇌ HCl + HOCl (hypochlorous acid).',
          'Unstable HOCl decomposes releasing nascent [O] oxygen that oxidizes coloured dyes irreversibly to colourless!',
        ],
        answer: 'Chlorine requires moisture to form hypochlorous acid (HOCl), the true oxidizing bleach.',
      },
    ],
    keyPoints: [
      'H₂ = Zn + dil. HCl (never HNO₃!); pop test; used in Haber & margarine.',
      'O₂ = H₂O₂ + MnO₂ catalyst; relights glowing splint.',
      'Cl₂ bleaches permanently by OXIDATION (needs water → HOCl!).',
      'Halogens shift Gas → Liquid (Br₂) → Solid (I₂); reactivity drops down Group 17.',
      'More reactive halogen displaces less reactive halide (Cl₂ beats Br⁻ & I⁻!).',
    ],
    topicSummary:
      'Hydrogen, oxygen, and Group 17 halogens represent vital non-metals whose classic laboratory preparations, drying routes, displacement reactions, and distinctive identification tests power clean fuels, medicine, bleaching, and safe drinking water.',
    practiceQuestions: [
      {question: 'Why is dilute HNO₃ NOT used with zinc to prepare hydrogen gas in the laboratory?', answer: 'HNO₃ is a strong oxidizing agent that immediately oxidizes hydrogen into water while releasing toxic brown NO₂ fumes.'},
      {question: 'State the exact colour and physical state of chlorine, bromine, and iodine at room temperature.', answer: 'Chlorine: greenish-yellow gas; Bromine: reddish-brown liquid; Iodine: shiny dark grey-black solid.'},
      {question: 'Write a balanced equation for chlorine water displacing bromine from aqueous potassium bromide, stating the colour change.', answer: 'Cl₂(g) + 2KBr(aq) → 2KCl(aq) + Br₂(aq) — colourless turns orange/red-brown!'},
      {question: 'Compare bleaching by chlorine against bleaching by sulphur(IV) oxide (SO₂).', answer: 'Chlorine bleaches permanently by oxidation (via HOCl); SO₂ bleaches temporarily by reduction (air re-oxidizes yellow straw/newsprint over time!).'},
      {question: 'How do you confirm an unknown gas jar holds oxygen rather than hydrogen?', answer: 'Insert a glowing splint (O₂ relights it); insert a lighted splint near mouth (H₂ gives a squeaky pop).'},
      {question: 'State two major industrial uses of hydrogen gas.', answer: 'Haber synthesis of ammonia fertilizers and catalytic hydrogenation of vegetable oil to margarine (plus clean rocket fuel).'},
    ],
  },
  {
    id: 'ss2-chemistry-t2-s1',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 12,
    title: 'Rates of Reaction & Collision Theory',
    summary:
      'Maxwell–Boltzmann molecular energy distribution curves, activation energy thresholds, catalytic reaction mechanisms, and order-of-reaction concentration graphs.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Why does raising a beaker’s temperature by just 10°C—merely 3% in Kelvin—almost DOUBLE the speed of a chemical reaction? Not because molecules crash twice as fast, but because the invisible tail of super-energetic molecules jumping past Activation Energy suddenly doubles on the Maxwell–Boltzmann curve!',
    definitions: [
      {term: 'Maxwell–Boltzmann Distribution', meaning: 'Bell-like skewed curve plotting fraction of gas molecules against kinetic energy at a given temperature (area under curve = total molecules).'},
      {term: 'Collision Theory', meaning: 'Kinetic framework stating reaction rate equals frequency of collisions multiplied by fraction exceeding Ea with proper steric orientation.'},
      {term: 'Steric Factor (Orientation)', meaning: 'Geometric requirement that reacting molecules hit at the exact right bond-forming angle.'},
      {term: 'Reaction Mechanism', meaning: 'The actual sequence of elementary single-step collisions transforming reactants into final products.'},
      {term: 'Rate-Determining Step (RDS)', meaning: 'The single SLOWEST step inside a multi-step mechanism that bottlenecks the speed of the whole reaction.'},
      {term: 'Rate Law (Intro)', meaning: 'Empirical equation linking speed to concentrations: Rate = k[A]ᵐ[B]ⁿ (determined strictly by experiment!).'},
    ],
    formulas: [
      {label: 'Rate Constant Equation', expression: 'Rate = k[A]ᵐ[B]ⁿ   (Overall order = m + n)'},
    ],
    sections: [
      {
        heading: 'How Temperature vs Catalyst Reshape the Maxwell–Boltzmann Curve',
        paragraphs: ['Always sketch this cleanly for top WAEC/A-Level style marks:'],
        bullets: [
          'Raising Temperature (T₁ → T₂): Peak shifts RIGHT and flattens slightly LOWER (total area stays IDENTICAL!); shaded area past Ea DOUBLES/TRIPLES sharply!',
          'Adding a Catalyst: The molecular energy curve itself DOES NOT MOVE at all — instead, the vertical Ea fence shifts LEFT toward lower energy, instantly unlocking far more reactive molecules!',
        ],
      },
      {
        heading: 'Quick Check on Reaction Orders (0th, 1st, 2nd)',
        paragraphs: ['See what happens to rate when you DOUBLE [A]:'],
        bullets: [
          'Zero order (Rate = k): Doubling [A] causes ZERO rate change (×1).',
          'First order (Rate = k[A]): Doubling [A] DOUBLES rate (×2).',
          'Second order (Rate = k[A]²): Doubling [A] QUADRUPLES rate (×4)!',
        ],
      },
    ],
    typesList: [
      {name: 'Maxwell–Boltzmann Shift (Heat)', description: 'Curve flattens right; area past fixed Ea doubles.', example: 'Why +10°C roughly doubles rate.'},
      {name: 'Catalyst Shift', description: 'Curve fixed; vertical Ea line shifts LEFT.', example: 'MnO₂ unlocking H₂O₂ breakdown at room temp.'},
      {name: 'Rate-Determining Step', description: 'Slowest elementary step governs total rate.', example: 'Like a single narrow tollgate backing up highway traffic.'},
      {name: 'Zero-Order Step', description: 'Independent of reactant concentration (e.g. saturated enzyme).', example: 'Constant speed until substrate finishes.'},
    ],
    characteristics: [
      'Total area under a Maxwell–Boltzmann curve NEVER changes when heated—it represents the fixed total number of molecules.',
      'Zero molecules have zero energy—the curve always starts cleanly at the origin (0, 0).',
      'Collision speed alone barely rises (+1.7% for +10°C); exponential surge in E ≥ Ea molecules drives the ~100% rate jump!',
    ],
    advantages: [
      'Collision theory explains enzyme specificity, catalyst design, and explosion safety limits rigorously.',
    ],
    disadvantages: [
      'Reaction order exponents (m, n) cannot be guessed blindly from balanced equations—must come from lab rate data.',
    ],
    table: {
      title: 'Effect of Doubling [A] on Reaction Rate by Order',
      headers: ['Order wrt [A]', 'Rate Expression', 'New Rate if [A] × 2', 'Rate vs [A] Graph'],
      rows: [
        ['Zero (0)', 'Rate = k', 'Unchanged (×1)', 'Flat horizontal line'],
        ['First (1)', 'Rate = k[A]', 'Doubles (×2)', 'Straight line through (0,0)'],
        ['Second (2)', 'Rate = k[A]²', 'Quadruples (×4)', 'Steep upward parabola'],
      ],
    },
    diagram: {
      title: 'Maxwell–Boltzmann Curve: Catalyst Lowering Ea Threshold',
      ascii:
        '  No. of |\n' +
        '  Mols   |   .---.\n' +
        '         |  /     \\             |  Ea(un-\n' +
        '         | /       `.   Ea(cat) |  cat.)\n' +
        '         |/          `--|--.____|_______\n' +
        '         +--------------|-------|--------> Kinetic Energy\n' +
        '                  [More mols!]  [Few mols]',
      description: 'Catalysts do not heat molecules—they simply slide the Ea threshold left so vastly more existing molecules react successfully.',
    },
    workedExamples: [
      {
        problem: 'Experimental data shows: doubling [A] doubles rate; doubling [B] quadruples rate. Write the rate law and find overall reaction order.',
        steps: [
          'Doubling [A] → ×2 ⇒ 1st order in A ([A]¹).',
          'Doubling [B] → ×4 (2²) ⇒ 2nd order in B ([B]²).',
          'Overall order = 1 + 2 = 3.',
        ],
        answer: 'Rate = k[A][B]² | Overall order = 3 (third order).',
      },
    ],
    keyPoints: [
      'Heating flattens Maxwell–Boltzmann curve RIGHT (total area constant!).',
      'Catalyst leaves curve unchanged and shifts Ea line LEFT.',
      'Slowest step in a mechanism = Rate-Determining Step (RDS).',
      'Double [A]: 0th→×1, 1st→×2, 2nd→×4!',
      'Orientation matters—even fast collisions fail if wrong ends bump.',
    ],
    topicSummary:
      'Collision theory and Maxwell–Boltzmann energy curves quantify why modest warming or catalysts unleash dramatic rate jumps, while experimental rate laws and slow rate-determining steps expose hidden multi-step reaction mechanisms.',
    practiceQuestions: [
      {question: 'Why does a +10°C temperature rise roughly double reaction speed even though average molecular speed increases by less than 2%?', answer: 'Because the Maxwell–Boltzmann tail shifts right exponentially, roughly doubling the fraction of molecules holding kinetic energy ≥ Ea.'},
      {question: 'Contrast how heating vs adding a catalyst affects the Maxwell–Boltzmann distribution curve.', answer: 'Heating flattens and shifts the curve right (same Ea, more energetic molecules); a catalyst keeps the curve identical while sliding the Ea barrier left.'},
      {question: 'What is meant by the "rate-determining step" in a chemical reaction?', answer: 'The slowest elementary step in a multi-step mechanism, which fixes the maximum overall speed of the entire reaction.'},
      {question: 'If Rate = k[X]²[Y], what happens to the rate if [X] is tripled and [Y] is halved?', answer: '(3)² × (0.5) = 9 × 0.5 = 4.5 times faster.'},
      {question: 'Why does a Maxwell–Boltzmann curve always pass through (0, 0) and never touch the right horizontal axis?', answer: 'Zero molecules hold strictly zero kinetic energy, and theoretically tiny numbers hold arbitrarily high energy.'},
      {question: 'Can reaction orders be read straight off the stoichiometric coefficients of a balanced overall equation? Explain.', answer: 'No—orders depend on the hidden rate-determining step and must be determined experimentally.'},
    ],
  },
];
