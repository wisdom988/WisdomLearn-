import type {LessonTopic} from '../../types';

export const BS_SS3_T3_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-basic-science-t3-s1',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'basic-science',
    order: 1,
    title: 'WAEC Mixed Science Objective Mock 1',
    summary: 'Full-syllabus WAEC objective review drill spanning Physics mechanics/electricity, Chemistry bonding/acids/redox, and Biology cells/ecology/genetics.',
    readMinutes: 15,
    notes: [
      'Aim for **≥ 85% accuracy under 50 seconds per objective question** across mixed science topics.',
      'Always eliminate obviously wrong-unit or opposite-sign distractors first.',
    ],
    introduction:
      'Practice under realistic mixed-paper pressure builds calm confidence before WAEC Paper 1! **Objective Mock 1** weaves together classic recurring concepts from **Physics, Chemistry, and Biology**—complete with explanations so every mistake becomes a permanent gain.',
    definitions: [
      {term: 'Vector vs Scalar', meaning: '**Vectors** carry magnitude + direction (velocity, force, momentum, displacement); **scalars** carry magnitude only (speed, mass, energy, time).'},
      {term: 'Isotopes', meaning: 'Atoms of the same element sharing equal **proton number (Z)** but differing **neutron/mass numbers (A)**.'},
      {term: 'Osmosis vs Diffusion', meaning: '**Osmosis** moves **water** across a **semi-permeable membrane** down a water potential gradient; **diffusion** moves any fluid particles down a concentration gradient.'},
    ],
    formulas: [
      {label: 'Mock 1 High-Yield Formula Trio', expression: 'P = F/A (Pa)  |  n = m/M = CV  |  KE = ½mv²', notes: 'Pressure in solids grows when contact area shrinks (sharp knives cut cleanly!).'},
      {label: 'Wave & Transformer Fast Check', expression: 'v = fλ   |   V_s/V_p = N_s/N_p', notes: 'Frequency stays **constant** when light enters glass—only speed & wavelength drop!'},
    ],
    sections: [
      {
        heading: 'Diagnostic Error-Tagging Method',
        paragraphs: [
          'After completing any mock paper, tag each missed item as: **(A) Formula/Memory Gap**, **(B) Unit/Arithmetic Slip**, or **(C) Misread Stem (`NOT/EXCEPT`)**. Fixing just your top 2 recurring tags raises final scores faster than re-reading whole chapters blindly!',
        ],
      },
      {
        heading: 'High-Frequency WAEC Objective Hotspots',
        paragraphs: [
          'Check: **alkali metals** (soft, float on water, react violently with `H₂`), **halogen displacement** (`Cl₂` displaces `Br⁻` and `I⁻`), **mammalian dentition**, **parasitic vs saprophytic nutrition**, and **latent heat** flat curves.',
        ],
      },
    ],
    typesList: [
      {name: 'Physics Hotspot', description: 'Refraction, vectors, latent heat, transformers, gas laws.', example: 'P₁V₁ = P₂V₂.'},
      {name: 'Chemistry Hotspot', description: 'Electronic configuration, periodic trends, electrolysis, functional groups.', example: '2,8,8,1 → Potassium.'},
      {name: 'Biology Hotspot', description: 'Food tests, blood vessels, hormones, Mendel ratios, soil/ecology.', example: 'Xylem moves water up.'},
    ],
    characteristics: [
      'Balanced study reviews weak subjects first while energy is sharpest.',
      'Re-solve missed questions 48 hours later from blank paper without peeking.',
      'Watch unit pairs (`cm` with `cm/s`, `m` with `m/s`, `g` with `g/cm³`).',
    ],
    advantages: [
      'Simulated mixed mocks train rapid topic switching mirroring real WAEC examination halls.',
    ],
    disadvantages: [
      'Checking answer keys immediately without attempting first gives false mastery.',
    ],
    table: {
      title: 'Quick Mock 1 Recall Anchors',
      headers: ['Subject', 'Classic Question Clue', 'Instant Answer Anchor'],
      rows: [
        ['Physics', 'Light moves air → glass; unchanged?', 'Frequency stays constant!'],
        ['Chemistry', 'Bonding in NaCl vs CH₄?', 'Ionic (transfer) vs Covalent (sharing)'],
        ['Biology', 'Tissue transporting sugars in plants?', 'Phloem (translocation)'],
      ],
    },
    diagram: {
      title: 'Mock Review Improvement Cycle',
      ascii: '  [Timed Attempt] -> [Mark Strictly] -> [Tag A/B/C Errors] -> [48h Retest]',
      description: 'Targeted retesting turns every mock slip into permanent exam mastery.',
    },
    workedExamples: [
      {
        problem: 'Mock Sample: Which of the following changes when sound travels from air into water: (a) frequency, (b) wavelength, (c) speed, (d) both b and c?',
        steps: [
          'Wave frequency is locked strictly by the **vibrating source**—it never changes across media.',
          'Sound travels **faster in denser/stiffer water** (~1,500 m/s vs ~340 m/s in air).',
          'Since `v = fλ` and `f` stays constant, **both speed AND wavelength increase**!',
        ],
        answer: '(d) Both wavelength and speed change (frequency stays constant).',
      },
    ],
    keyPoints: [
      'Frequency stays constant across refraction boundaries for both light and sound.',
      'Isotopes share proton number and chemical properties but differ in mass.',
      'Xylem carries water/minerals upward; phloem translocates sugars bidirectionally.',
      'Tag every mock mistake as Gap, Unit Slip, or Misread to improve fastest.',
    ],
    topicSummary: 'Mock 1 reinforces speed, careful stem reading, and core Physics–Chemistry–Biology recall under exam conditions.',
    practiceQuestions: [
      {question: 'An object weighs 60 N on Earth (g = 10 N/kg). Calculate its mass and its weight on the Moon (g_moon = 1.6 N/kg).', answer: 'Mass = 60/10 = 6 kg (unchanged everywhere). Moon weight = 6 × 1.6 = 9.6 N.'},
      {question: 'Give the electronic configuration (shell format) of chlorine (Z = 17) and predict its valency.', answer: '2, 8, 7. Needs 1 electron to fill outer octet → valency = 1 (forms Cl⁻).'},
      {question: 'Which enzyme in human saliva starts breaking down cooked starch into maltose?', answer: 'Salivary amylase (ptyalin).'},
      {question: 'Explain why halogen reactivity decreases down Group 7 (F → Cl → Br → I).', answer: 'Atomic radius and shielding increase down the group, weakening nuclear attraction for gaining one extra outer electron.'},
      {question: 'Calculate the pressure exerted by a 400 N crate resting on a base area of 0.5 m².', answer: 'P = F / A = 400 / 0.5 = 800 Pa (N/m²).'},
      {question: 'Name the blood vessel carrying nutrient-rich blood from the small intestine directly to the liver.', answer: 'Hepatic portal vein.'},
    ],
  },
  {
    id: 'ss3-basic-science-t3-s2',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'basic-science',
    order: 2,
    title: 'WAEC Mixed Science Objective Mock 2',
    summary: 'Second full-syllabus objective drill covering radioactivity, AC circuits, qualitative tests, organic chemistry, homeostasis, and evolution.',
    readMinutes: 15,
    notes: [
      'Watch **exception clues** (`amphoteric`, `monotremes`, `inert gases`, `noble metals`).',
      'Always double-check signs in lens/mirror (`+v` real, `−v` virtual) and redox equations.',
    ],
    introduction:
      '**Objective Mock 2** ramps up difficulty with second-year and SS3 favourites: **nuclear half-life, diodes, saponification, esterification, kidney osmoregulation, and natural selection**—helping you lock in distinction-level accuracy.',
    definitions: [
      {term: 'Amphoteric Substance', meaning: 'Reacts with **both acids and strong alkalis** (e.g., `ZnO`, `Al₂O₃`, `PbO`, amino acids).'},
      {term: 'Isomers', meaning: 'Organic compounds sharing the **same molecular formula** but differing **structural arrangements** (e.g., butane & 2-methylpropane).'},
      {term: 'Deamination', meaning: 'Liver breakdown of excess amino acids removing `–NH₂` as ammonia → converted to safer **urea**.'},
    ],
    formulas: [
      {label: 'Mock 2 Power Trio', expression: 'N = N₀(½)^(t/T½)  |  (C_A V_A)/(C_B V_B) = n_A/n_B  |  %A = %T, %G = %C', notes: 'Verify `n_A/n_B` directly from the balanced equation first!'},
      {label: 'Electrical Cost & Efficiency', expression: 'kWh = kW × h   |   η = (Useful Output / Total Input) × 100%', notes: 'Efficiency is **always ≤ 100%** because of friction/heat loss!'},
    ],
    sections: [
      {
        heading: 'Fast Organic Functional Group Spotter',
        paragraphs: [
          '**`–OH`** = alkanol (ethanol, reacts w/ Na → H₂). **`–COOH`** = alkanoic acid (turns blue litmus red, fizzes w/ NaHCO₃). **`–COO–`** = ester (fruity aroma). **`C=C`** = alkene (decolourises `Br₂` water!).',
        ],
      },
      {
        heading: 'Mock 2 Biology Rapid Scan',
        paragraphs: [
          'Remember: **Insulin** ↓ blood sugar; **Glucagon** ↑ blood sugar. **ADH** ↑ water reabsorption. **Oestrogen** rebuilds endometrium; **Progesterone** maintains it. **LH** triggers ovulation (~Day 14).',
        ],
      },
    ],
    typesList: [
      {name: 'Organic Chemistry Drill', description: 'Homologous series, isomerism, cracking, fermentation, esters.', example: 'C_n H_{2n+2} = alkane.'},
      {name: 'Modern Physics Drill', description: 'Diodes, logic gates, alpha/beta decay, transformers.', example: 'β⁻ raises Z by +1.'},
      {name: 'Ecology & Genetics Drill', description: 'Eutrophication, BOD, sickle-cell AS×AS, DNA base ratios.', example: 'A–T, G–C.'},
    ],
    characteristics: [
      'Always verify conservation of **charge and mass** on both sides of nuclear reactions.',
      'In aqueous NaOH cation checks, `Zn²⁺/Al³⁺/Pb²⁺` dissolve in excess; `Ca²⁺` stays white insoluble.',
      'No machine exceeds 100% efficiency under conservation of energy.',
    ],
    advantages: [
      'Builds muscle memory on upper-level SS3 topics that differentiate Grade A1 from C6.',
    ],
    disadvantages: [
      'Guessing impulsively without eliminating distractors hurts mock diagnostic accuracy.',
    ],
    table: {
      title: 'Mock 2 Functional Group Quick Tests',
      headers: ['Group', 'Formula', 'Diagnostic Test'],
      rows: [
        ['Alkene', 'C=C', 'Decolourises orange Br₂ water'],
        ['Alkanol', '–OH', 'Fizzes H₂ with Na metal; esterifies with acid'],
        ['Alkanoic Acid', '–COOH', 'Effervesces CO₂ with Na₂CO₃ / NaHCO₃'],
      ],
    },
    diagram: {
      title: 'Mock 2 Decision Flow for Hard Questions',
      ascii: '  [Read Stem Twice] -> [Flag NOT/EXCEPT] -> [Cross Out 2 Bad Choices] -> [Verify Units]',
      description: 'Structured elimination pushes accuracy above 75% even on unfamiliar twists.',
    },
    workedExamples: [
      {
        problem: 'Mock Sample: A substance X gives a dirty-green precipitate with NaOH(aq) and a white precipitate with acidified BaCl₂(aq). Identify X.',
        steps: [
          'Dirty-green ppt with NaOH (insoluble in excess) → **`Fe²⁺` (Iron(II)) ion**.',
          'White ppt with acidified `BaCl₂` → **`SO₄²⁻` (sulphate) ion**.',
          'Combine → **Iron(II) sulphate (`FeSO₄`)**.',
        ],
        answer: 'Iron(II) sulphate (FeSO₄).',
      },
    ],
    keyPoints: [
      'Alkenes decolourise bromine water; alkanoic acids fizz CO₂ with carbonates.',
      'Alpha drops Z by 2, A by 4; Beta-minus raises Z by 1, A unchanged.',
      'Fe²⁺ = dirty green ppt; Fe³⁺ = red-brown ppt; Cu²⁺ = blue ppt (deep blue in excess NH₃).',
      'Always audit units and `NOT/EXCEPT` wording before final choice.',
    ],
    topicSummary: 'Mock 2 cements SS3 distinction topics spanning organic tests, nuclear decays, diodes, ions, hormones, and ecology.',
    practiceQuestions: [
      {question: 'Write the general molecular formulas of alkanes, alkenes, and alkynes.', answer: 'Alkanes: C_n H_{2n+2}. Alkenes: C_n H_{2n}. Alkynes: C_n H_{2n−2}.'},
      {question: 'Balance the beta-minus decay: ¹⁴₆C → ? + ⁰₋₁e.', answer: '¹⁴₆C → ¹⁴₇N + ⁰₋₁e (nitrogen-14).'},
      {question: 'Which enzyme and microorganism carry out anaerobic fermentation of glucose into ethanol?', answer: 'Yeast secreting the enzyme zymase.'},
      {question: 'A 2-input OR gate receives A = 0, B = 1, then feeds into a NOT gate. State the final output.', answer: '0 OR 1 = 1 → NOT 1 = 0.'},
      {question: 'Give the IUPAC name of CH₃COOCH₂CH₃ formed from ethanoic acid and ethanol.', answer: 'Ethyl ethanoate.'},
      {question: 'State the probability of obtaining an AA child when an AS carrier marries an SS individual.', answer: '0% (offspring are 50% AS and 50% SS).'},
    ],
  },
  {
    id: 'ss3-basic-science-t3-s3',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'basic-science',
    order: 3,
    title: 'JAMB Integrated Science Rapid Review',
    summary: 'Ultra-concise JAMB UTME CBT revision digest spotlighting recurring high-yield concepts across Physics, Chemistry, and Biology.',
    readMinutes: 14,
    notes: [
      'JAMB awards **400 total marks** (4 subjects × 100); speed + calm focus across **180 questions in 120 minutes** (~40 s each) wins admission!',
      'Memorise **exact colour changes, SI units, organ functions, and hormone pairs**—zero essay fluff.',
    ],
    introduction:
      'UTME CBT rewards **broad syllabus coverage and razor-sharp instant recall**. This rapid-review sprint condenses the highest-frequency **JAMB Physics, Chemistry, and Biology bullets** onto one crisp revision board for final-week polishing.',
    definitions: [
      {term: 'Hard Water', meaning: 'Water containing dissolved **`Ca²⁺` or `Mg²⁺` ions** resisting soap lather (temporary = `HCO₃⁻` removed by boiling; permanent = `SO₄²⁻/Cl⁻` removed by washing soda/ion exchange).'},
      {term: 'Allotropy', meaning: 'Existence of an element in two or more physical forms in the same state (e.g., **diamond & graphite** for carbon; rhombic & monoclinic sulphur).'},
      {term: 'Parthenocarpy / Epigeal vs Hypogeal', meaning: '**Epigeal germination** lifts cotyledons above soil (cowpea/bean); **hypogeal** leaves cotyledons underground (maize).'},
    ],
    formulas: [
      {label: 'JAMB Lightning Physics', expression: 'S = ut + ½at²  |  V = E − Ir  |  f₀ = 1/(2π√LC)  |  PV = nRT  |  1/f = 1/u + 1/v', notes: 'Always check **ratio questions** (`R ∝ l/A`, `KE ∝ v²`, `T ∝ √l`) first!'},
      {label: 'JAMB Lightning Chemistry', expression: 'Ideal Gas: 22.4 dm³ (STP)  |  pH + pOH = 14  |  Faraday: 96,500 C/mol', notes: 'Avogadro’s number `N_A = 6.02 × 10²³ mol⁻¹`.'},
    ],
    sections: [
      {
        heading: '10 Instant Biology Facts JAMB Repeats Constantly',
        paragraphs: [
          'Mitochondria = ATP powerhouse. Ribosomes = protein synthesis. Lysosomes = intracellular digestion. Chloroplasts = photosynthesis. **Cockroach/grasshopper** = incomplete metamorphosis (egg→nymph→adult); **butterfly/housefly/mosquito** = complete metamorphosis (egg→larva→pupa→adult). **Amoeba** uses contractile vacuole for osmoregulation.',
        ],
      },
      {
        heading: '10 Instant Chemistry & Physics Flash Facts',
        paragraphs: [
          'Noble gases (`He, Ne, Ar`) are monatomic and inert. **Diamond** = hardest tetrahedral insulator; **Graphite** = slippery layered conductor. **Sound** requires a material medium (zero in vacuum) and is longitudinal; **light** is transverse EM. **Virtual erect images** form from concave lenses, plane mirrors, and convex mirrors.',
        ],
      },
    ],
    typesList: [
      {name: 'Complete Metamorphosis', description: '4 stages: egg → larva → pupa → adult.', example: 'Mosquito, housefly, butterfly.'},
      {name: 'Incomplete Metamorphosis', description: '3 stages: egg → nymph → adult.', example: 'Grasshopper, cockroach, termite.'},
      {name: 'Water Hardness Removal', description: 'Boiling fixes temporary ONLY; `Na₂CO₃` fixes both.', example: 'Ca(HCO₃)₂ → CaCO₃↓ + H₂O + CO₂.'},
    ],
    characteristics: [
      'Never leave a CBT question blank when there is **no negative marking** in UTME!',
      'Use `A, B, C, D` keyboard shortcuts smoothly after checking which buttons work cleanly.',
      'Start with your **strongest subject** first to build momentum and spare time for tougher calculations.',
    ],
    advantages: [
      'High-speed flash facts recover dozens of instant 10-second marks on CBT day.',
    ],
    disadvantages: [
      'Relying only on cramming without understanding misses slightly reworded stems.',
    ],
    table: {
      title: 'JAMB Must-Know Allotropes & Germination',
      headers: ['Concept', 'Form A', 'Form B'],
      rows: [
        ['Carbon Allotropes', 'Diamond (3D tetrahedral, insulator)', 'Graphite (layers, conductor)'],
        ['Seed Germination', 'Epigeal (cotyledons above: bean)', 'Hypogeal (below soil: maize)'],
        ['Metamorphosis', 'Complete (4 stages: butterfly)', 'Incomplete (3 stages: locust)'],
      ],
    },
    diagram: {
      title: 'CBT 120-Minute Time Budget (4 Subjects)',
      ascii: '  [English: 30m] -> [Strongest Sci: 25m] -> [2nd Sci: 30m] -> [Math/Hardest: 30m] -> [Review: 5m]',
      description: 'Leaves deliberate buffer time to review skipped/flagged calculation items.',
    },
    workedExamples: [
      {
        problem: 'JAMB Flash Drill: Calculate the relative molecular mass of `Ca(OH)₂` and identify the gas causing temporary hardness removal precipitate when boiled (`Ca=40, O=16, H=1`).',
        steps: [
          '`M[Ca(OH)₂] = 40 + 2(16 + 1) = 40 + 34 = 74 g/mol`.',
          'Boiling `Ca(HCO₃)₂(aq) → CaCO₃(s)↓ + H₂O(l) + CO₂(g)` drives off **`CO₂` gas**.',
        ],
        answer: '74 g/mol; CO₂ gas released (white kettle scale = CaCO₃).',
      },
    ],
    keyPoints: [
      'Temporary hardness (`HCO₃⁻`) boils away; permanent (`SO₄²⁻/Cl⁻`) requires `Na₂CO₃` or ion exchange.',
      'Graphite conducts due to delocalised π-electrons between carbon layers.',
      'Bean = epigeal germination; maize = hypogeal germination.',
      'UTME has zero negative marking — attempt every single item before time expires.',
    ],
    topicSummary: 'Ultra-crisp facts, periodic trends, metamorphosis types, and disciplined CBT pacing push JAMB UTME scores past 300+.',
    practiceQuestions: [
      {question: 'Name the organelle responsible for osmoregulation inside freshwater Amoeba.', answer: 'Contractile vacuole.'},
      {question: 'State the chemical name of the reagent used to remove BOTH temporary and permanent water hardness.', answer: 'Washing soda — sodium carbonate (Na₂CO₃).'},
      {question: 'Why does graphite conduct electricity whereas diamond does not?', answer: 'Each carbon in graphite bonds to 3 others leaving 1 free delocalised electron per atom; diamond uses all 4 outer electrons in rigid covalent bonds.'},
      {question: 'Distinguish between longitudinal and transverse waves with one example each.', answer: 'Longitudinal particles vibrate parallel to wave travel (e.g., sound); transverse vibrate perpendicular (e.g., light/EM waves, water ripples).'},
      {question: 'List the four sequential stages of complete metamorphosis in a mosquito.', answer: 'Egg → Larva → Pupa → Adult (imago).'},
      {question: 'What is the mass of 0.5 mole of H₂SO₄ (H=1, S=32, O=16)?', answer: 'Molar mass = 2 + 32 + 64 = 98 g/mol → 0.5 × 98 = 49 g.'},
    ],
  },
  {
    id: 'ss3-basic-science-t3-s4',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'basic-science',
    order: 4,
    title: 'Laboratory Safety & Specimen Guide',
    summary: 'GHS hazard pictograms, chemical dilution safety (acid into water!), emergency first aid, eye-wash/fire extinguishers, and biological specimen handling.',
    readMinutes: 13,
    notes: [
      '**Golden Dilution Rule**: **ALWAYS add Acid → Water slowly** (*"Do as you oughta, add acid to water"*), NEVER water to conc. acid (violent boiling splash!).',
      'Label every chemical bottle clearly and wear **safety goggles + lab coat + closed shoes**.',
    ],
    introduction:
      'No exam grade is worth an injury. Every competent scientist masters **GHS hazard symbols, fire-extinguisher classes, emergency spill protocols, and safe biological dissection/specimen handling** before lighting a single Bunsen burner.',
    definitions: [
      {term: 'GHS Hazard Pictogram', meaning: 'International red-diamond icon flagging **flammable, corrosive, toxic, oxidising, explosive, or biohazard** chemicals.'},
      {term: 'Fume Cupboard', meaning: 'Ventilated enclosed booth removing poisonous/irritant gases (`Cl₂, SO₂, H₂S, NO₂, conc. HCl`) safely away from lungs.'},
      {term: 'Fire Triangle', meaning: 'Three essentials sustaining fire: **Fuel + Oxygen + Heat** — removing ANY one extinguishes the blaze immediately!'},
      {term: 'Class B / Electrical Fire', meaning: 'Never throw **WATER** on petrol/oil or live electrical fires — use **CO₂ or dry-powder extinguishers**!'},
    ],
    formulas: [
      {label: 'Acid Dilution Safety Rule', expression: 'Conc. Acid  --(slowly, stir)-->  Large Cold Water   [SAFE!]', notes: 'Exothermic heat spreads safely through the large mass of water.'},
      {label: 'Common Dilution Equation', expression: 'C₁V₁ = C₂V₂', notes: 'Calculates exact stock volume `V₁` needed to prepare diluted solution `C₂V₂`.'},
    ],
    sections: [
      {
        heading: 'Immediate Lab First-Aid Actions',
        paragraphs: [
          '1. **Acid/Alkali splash on skin or eye**: Flush immediately under running clean water for **15–20 minutes** and report to teacher. 2. **Minor thermal burn**: Cool gently under running cool tap water (NO butter, toothpaste, or oil!). 3. **Broken glass**: Sweep carefully with brush & dustpan into sharps bin—never bare hands.',
        ],
      },
      {
        heading: 'Safe Specimen & Microscope Handling',
        paragraphs: [
          'Carry microscopes upright using **both hands** (arm + base). Focus upward with coarse knob first **while looking from the side** so lenses never smash glass slides! Wash hands thoroughly with soap after handling biological specimens, soil, or microbes.',
        ],
      },
    ],
    typesList: [
      {name: 'CO₂ / Dry Powder Extinguisher', description: 'Safe for electrical & flammable-liquid fires.', example: 'Petrol spill, socket spark.'},
      {name: 'Water / Foam Extinguisher', description: 'For wood, paper, cloth (Class A solids).', example: 'Never on live circuits!'},
      {name: 'Sand Bucket / Fire Blanket', description: 'Smothers small bench fires or burning clothing safely.', example: 'Wrap person flat & roll.'},
    ],
    characteristics: [
      'Never taste, smell directly (waft gently instead!), or eat/drink inside laboratories.',
      'Point heated test tubes **away from yourself and classmates**.',
      'Store reactive alkali metals (Na, K) safely submerged **under paraffin oil**; keep white phosphorus **under water**.',
    ],
    advantages: [
      'Preventive safety habits keep school science labs calm, productive, and accident-free.',
    ],
    disadvantages: [
      'Careless mouth-pipetting, horseplay, or unlabelled reagent bottles cause severe preventable burns.',
    ],
    table: {
      title: 'Key Chemical Storage & Fire Rules',
      headers: ['Hazard / Material', 'Safe Storage / Action'],
      rows: [
        ['Sodium / Potassium (Na, K)', 'Under paraffin oil (blocks air & water)'],
        ['Conc. H₂SO₄ / Acids', 'Acid added slowly to cold water; wear goggles'],
        ['Live Electrical Fire', 'Switch off mains; use CO₂/dry powder (NEVER water)'],
        ['Toxic Gases (Cl₂, H₂S)', 'Prepare strictly inside fume cupboard'],
      ],
    },
    diagram: {
      title: 'The Fire Triangle (Remove One Side to Extinguish)',
      ascii: '            HEAT (cool w/ water)\n             /  \\\n            /    \\\n     FUEL  /______\\  OXYGEN (smother w/ CO2 / blanket)',
      description: 'Every fire extinguisher breaks at least one leg of fuel, heat, or oxygen.',
    },
    workedExamples: [
      {
        problem: 'A bench bottle of ethanol catches fire right beside an electrical socket. Explain step-by-step how to respond safely.',
        steps: [
          'Alert teacher/class and switch off the main power breaker if safe.',
          '**NEVER splash water** (ethanol floats/spreads burning liquid AND risks electrocution).',
          'Smother flames using a **CO₂ / dry-powder extinguisher, fire blanket, or sand bucket**.',
        ],
        answer: 'Cut power if safe and extinguish with CO₂, dry powder, fire blanket, or sand—never water.',
      },
    ],
    keyPoints: [
      'Always pour concentrated acid into water slowly while stirring.',
      'Never use water on electrical or petrol/oil fires.',
      'Store Na/K under paraffin oil; use fume cupboards for `Cl₂, SO₂, H₂S`.',
      'Carry microscopes with two hands and flush chemical splashes for 15+ minutes.',
    ],
    topicSummary: 'Disciplined PPE, proper chemical handling, and fire/first-aid readiness protect every scientist in the laboratory.',
    practiceQuestions: [
      {question: 'Explain why you must always add concentrated sulphuric acid to water rather than water to concentrated acid.', answer: 'Dilution is strongly exothermic. Adding small drops of acid into large water disperses heat safely; adding water onto acid causes violent boiling and corrosive splashes.'},
      {question: 'Why are sodium and potassium stored under paraffin oil in school chemistry labs?', answer: 'To shield them from atmospheric oxygen and moisture, with which they react vigorously and ignite.'},
      {question: 'Give two reasons why water must NOT be thrown onto a burning petrol spill beside a live wall socket.', answer: '1) Petrol is less dense than water and floats while spreading fire; 2) Tap water conducts electricity, risking fatal electrocution.'},
      {question: 'Describe the correct first-aid step if dilute acid splashes onto a student’s forearm.', answer: 'Immediately rinse continuously under running clean tap water for at least 15–20 minutes, remove contaminated clothing carefully, and seek medical attention.'},
      {question: 'Name three toxic laboratory gases that must strictly be prepared inside a fume cupboard.', answer: 'Chlorine (Cl₂), hydrogen sulphide (H₂S), sulphur dioxide (SO₂), or nitrogen dioxide (NO₂).'},
      {question: 'State the safe rule for smelling a gaseous product evolved inside a test tube.', answer: 'Never inhale directly above the tube mouth; hold the tube slightly away and gently waft vapours toward your nose with one hand.'},
    ],
  },
  {
    id: 'ss3-basic-science-t3-s5',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'basic-science',
    order: 5,
    title: 'Formula Sheet Mastery (Units & Symbols)',
    summary: 'Complete SI base/derived units, dimensional consistency checks, prefixes, constants, and unified Physics–Chemistry–Biology formula bank.',
    readMinutes: 14,
    notes: [
      'Memorising a **symbol without its SI unit** loses half your power! Always pair **`E = Joules (J)`**, **`P = Watts (W)`**, **`F = Newtons (N)`**, **`p = Pa`**.',
      'Check **fundamental SI base units**: **m, kg, s, A, K, mol, cd**.',
    ],
    introduction:
      'Think of this chapter as your **master pocket reference card**. Before walking into any final Physics, Chemistry, or Integrated Science exam, review the **7 SI base units, common derived units, prefixes, physical constants, and master equations** below.',
    definitions: [
      {term: 'SI Base Units (7)', meaning: 'Length (**m**), Mass (**kg**), Time (**s**), Current (**A**), Temperature (**K**), Amount (**mol**), Luminous intensity (**cd**).'},
      {term: 'Derived Unit', meaning: 'Combination of base units (e.g., Force `1 N = 1 kg·m/s²`; Energy `1 J = 1 N·m = 1 kg·m²/s²`).'},
      {term: 'Dimensional Analysis', meaning: 'Checking that units on Left-Hand Side **exactly equal** units on Right-Hand Side to catch algebra mistakes instantly.'},
    ],
    formulas: [
      {label: 'Physics Mechanics & Waves', expression: 'v = s/t  |  a = (v−u)/t  |  F = ma  |  p = mv  |  P = W/t = Fv  |  v = fλ', notes: 'Check prefixes: `n(10⁻⁹), μ(10⁻⁶), m(10⁻³), c(10⁻²), k(10³), M(10⁶), G(10⁹)`.'},
      {label: 'Chemistry & Biology Formulas', expression: 'n = m/M = CV = V/22.4  |  PV = nRT  |  m = Q·M/(nF)  |  Mag = I/O  |  BOD = DO₁−DO₅', notes: '`1 dm³ = 1 L = 1,000 cm³ = 10⁻³ m³`.'},
    ],
    sections: [
      {
        heading: 'Electricity & Modern Physics Quick Card',
        paragraphs: [
          '`Q = It` (**C**), `V = W/Q = IR` (**V**), `P = VI = I²R = V²/R` (**W**), `E = VIt` (**J**), `F = BIL sinθ` (**N**), `V_s/V_p = N_s/N_p`, `hf = φ + KE_max`, `E = mc²`, `N = N₀(½)^(t/T½)`.',
        ],
      },
      {
        heading: 'Tricky Unit Pairs Examiners Test',
        paragraphs: [
          '1. **Power vs Energy**: Watts (`J/s`) vs Joules (`J`) or `kWh`. 2. **Pressure**: `Pa` (`N/m²`), NOT `N`! 3. **Specific Heat Capacity**: `J/(kg·K)` (NOT `J/kg`!). 4. **Momentum vs Impulse**: `kg·m/s = N·s` (dimensionally identical!).',
        ],
      },
    ],
    typesList: [
      {name: 'Length / Area / Volume', description: 'm, m², m³ (`1 m² = 10⁴ cm²`, `1 m³ = 10⁶ cm³`).', example: 'Huge trap in density & pressure!'},
      {name: 'Force / Pressure / Energy', description: 'N, Pa (N/m²), J (N·m).', example: 'Power = J/s = Watt.'},
      {name: 'Charge / Voltage / Resistance', description: 'C, V (J/C), Ω (V/A).', example: 'Magnetic flux density = Tesla (T).'},
    ],
    characteristics: [
      'Always write units in singular upright Roman symbols (`5 m`, `20 kg`, `10 s` — never `5ms` when you mean `5 m s`!).',
      'Watch out: `°C` differs from `K` by `+273`, yet **temperature difference `Δθ`** is identical in both °C and K!',
      'Using dimensional checks spots swapped formulas (`s = vt` vs `v/t`) in 2 seconds.',
    ],
    advantages: [
      'One clean master sheet speeds pre-exam warmups enormously.',
    ],
    disadvantages: [
      'Confusing symbols (`p` momentum vs `P` power vs `ρ` density) ruins hurried algebraic steps.',
    ],
    table: {
      title: 'Derived SI Quantities & Equivalent Base Units',
      headers: ['Quantity', 'SI Unit', 'Symbol', 'Base Unit Equivalent'],
      rows: [
        ['Force', 'Newton', 'N', 'kg·m/s²'],
        ['Energy / Work', 'Joule', 'J', 'kg·m²/s² (N·m)'],
        ['Power', 'Watt', 'W', 'kg·m²/s³ (J/s)'],
        ['Pressure', 'Pascal', 'Pa', 'kg/(m·s²) (N/m²)'],
        ['Frequency', 'Hertz', 'Hz', 's⁻¹'],
      ],
    },
    diagram: {
      title: 'Metric Prefix Staircase (Jump ×1,000 per Major Step)',
      ascii: '  Giga (10^9) -> Mega (10^6) -> kilo (10^3) -> [BASE] -> milli (10^-3) -> micro (10^-6) -> nano (10^-9)',
      description: 'Moving right multiplies by 1,000 (smaller units = bigger number); moving left divides by 1,000.',
    },
    workedExamples: [
      {
        problem: 'Verify by units whether `KE = ½mv²` and `PE = mgh` represent the exact same physical quantity (energy).',
        steps: [
          '`KE` units: `kg × (m/s)² = kg·m²/s² = Joule (J)`.',
          '`PE` units: `kg × (m/s²) × m = kg·m²/s² = Joule (J)`.',
          'Both match identically → **dimensionally consistent!**',
        ],
        answer: 'Both reduce to kg·m²/s² = Joules (J).',
      },
    ],
    keyPoints: [
      'Know all 7 SI base units (`m, kg, s, A, K, mol, cd`).',
      '1 kWh = `3.6 × 10⁶ J`; 1 dm³ = `1,000 cm³`; 1 m² = `10,000 cm²`.',
      'Momentum (`kg·m/s`) and Impulse (`N·s`) share identical dimensions.',
      'Check formula dimensions whenever uncertain under pressure.',
    ],
    topicSummary: 'Fluency across SI base units, prefixes, symbols, and master equations eliminates careless errors across all sciences.',
    practiceQuestions: [
      {question: 'List the seven SI base units and their standard symbols.', answer: 'Metre (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol), candela (cd).'},
      {question: 'Express the Pascal (Pa) strictly in terms of fundamental SI base units.', answer: 'Pa = N/m² = (kg·m/s²)/m² = kg·m⁻¹·s⁻².'},
      {question: 'Convert 4.5 kW to Watts and 250 cm³ to dm³.', answer: '4.5 kW = 4,500 W. 250 cm³ = 0.250 dm³.'},
      {question: 'Prove that momentum (kg·m/s) and impulse (N·s) share identical units.', answer: 'N·s = (kg·m/s²) × s = kg·m/s — exact match.'},
      {question: 'What is the SI unit of electric charge and how does it relate to ampere and second?', answer: 'Coulomb (C); 1 C = 1 A × 1 s (Q = It).'},
      {question: 'State the numeric value of Avogadro’s constant and the Faraday constant.', answer: 'Avogadro: 6.02 × 10²³ mol⁻¹. Faraday: 96,500 C/mol.'},
    ],
  },
  {
    id: 'ss3-basic-science-t3-s6',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'basic-science',
    order: 6,
    title: 'Key Definitions Rapid Flash Review',
    summary: 'High-precision exam-ready definitions of the top 25 cross-science terms examiners grade strictly for exact keyword phrases.',
    readMinutes: 13,
    notes: [
      'A **2-mark definition** requires the **exact operational condition** (e.g., Boyle’s Law MUST say *"at constant temperature"* and *"fixed mass of gas"*!).',
      'Missing one mandatory qualifier drops a 2-mark answer straight to 1 or 0!',
    ],
    introduction:
      'Examiners award definition marks with a strict **keyword checklist**. This flash review locks down the exact **mandatory phrases** across Physics, Chemistry, and Biology so you never lose easy theory marks to loose everyday wording.',
    definitions: [
      {term: 'Diffusion / Osmosis', meaning: 'Net movement of particles (**diffusion**) or **water molecules across a semi-permeable membrane** (**osmosis**) from higher to lower concentration/water potential.'},
      {term: 'Catalyst', meaning: 'Substance increasing reaction rate by providing a **lower activation-energy pathway** without being **chemically consumed**.'},
      {term: 'Electrolysis', meaning: 'Chemical decomposition of a **molten or aqueous electrolyte** by passing **direct electric current (DC)**.'},
      {term: 'Specific Latent Heat', meaning: 'Heat required to change state of **unit mass (1 kg)** of substance **without change in temperature**.'},
      {term: 'Homeostasis', meaning: 'Regulation maintaining a **constant internal body environment** despite external changes.'},
    ],
    formulas: [
      {label: 'Definition Keyword Test', expression: 'What is it?  +  Mechanism / Formula  +  Exact Condition (fixed mass / constant T / unit mass!)', notes: 'Check all 3 boxes before moving on from every "Define..." question!'},
      {label: 'Must-Say Conditions', expression: 'Ohm: constant T  |  Boyle: constant T  |  Charles: constant P  |  STP: 0 °C, 1 atm', notes: 'Omitting conditions is the #1 reason students lose half-marks!'},
    ],
    sections: [
      {
        heading: 'Physics Exact Qualifiers',
        paragraphs: [
          '**Inertia**: reluctance to change state of rest/motion. **Resonance**: forced frequency matches natural frequency → max amplitude. **Critical angle**: incidence angle in denser medium giving **`90°` refraction**. **Half-life**: time for **half** of radioactive nuclei to decay.',
        ],
      },
      {
        heading: 'Chemistry & Biology Exact Qualifiers',
        paragraphs: [
          '**Electronegativity**: ability to attract shared bonding electrons. **Isomers**: **same molecular formula**, different structures. **Ecosystem**: interacting **biotic + abiotic** components in a habitat. **Transpiration**: loss of **water vapour** from **aerial plant parts (stomata)**.',
        ],
      },
    ],
    typesList: [
      {name: 'Physics Laws', description: 'Ohm, Hooke, Boyle, Charles, Faraday, Lenz, Newton 1–3.', example: 'Always quote condition first.'},
      {name: 'Chemistry Concepts', description: 'Isotope, allotrope, isomer, mole, pH, oxidation, polymer.', example: 'State "in terms of electrons" for redox!'},
      {name: 'Biology Processes', description: 'Photosynthesis, respiration, mitosis, meiosis, excretion, pollination.', example: 'Never swap excretion & egestion.'},
    ],
    characteristics: [
      'Short, crisp, exact definitions outperform long rambling paragraphs.',
      'Underline or keep bold core keywords crisp in your handwritten script.',
      'Practise flash cards aloud by covering the right-hand meanings.',
    ],
    advantages: [
      'Securing full definition marks gives an instant confident cushion in Paper 2 theory.',
    ],
    disadvantages: [
      'Circular definitions (e.g., "gravity is gravitational pull") earn zero marks!',
    ],
    table: {
      title: 'Common Vague Phrases vs Full-Mark Qualifiers',
      headers: ['Term', 'Incomplete (loses marks)', 'Full-Mark Keyword'],
      rows: [
        ['Osmosis', '"Water moves through membrane"', '"Across a **semi-permeable** membrane"'],
        ['Hooke’s Law', '"Extension ∝ force"', '"Within the **elastic limit**"'],
        ['Isotopes', '"Same element, diff weight"', '"Same **proton number**, diff **neutron number**"'],
        ['Photosynthesis', '"Plants make food in sun"', '"Light + chlorophyll converts **CO₂ + H₂O → glucose + O₂**"'],
      ],
    },
    diagram: {
      title: '3-Box Definition Grading Check',
      ascii: '  [Core Concept] + [Condition / Limit] + [SI Unit or Example] = Full 2/2 Marks!',
      description: 'Never leave a law definition naked without its boundary condition.',
    },
    workedExamples: [
      {
        problem: 'Upgrade this weak student answer into a full-mark WAEC definition: "Ohm’s law says voltage equals current times resistance."',
        steps: [
          'Add the missing physical condition: **at constant temperature (and physical conditions)**.',
          'State the true proportionality clearly: **current** flowing through a metallic conductor is directly proportional to **potential difference** across its ends (`V = IR`).',
        ],
        answer: '"At constant temperature, the current through a metallic conductor is directly proportional to the potential difference across its ends (I ∝ V)."',
      },
    ],
    keyPoints: [
      'Always include boundary conditions ("elastic limit", "constant T", "fixed mass").',
      'Osmosis ALWAYS specifies water + semi-permeable membrane.',
      'Catalysts lower activation energy without being consumed.',
      'Avoid circular wording inside every exam definition.',
    ],
    topicSummary: 'Locking down exact mandatory keywords turns theory definitions into effortless guaranteed full marks.',
    practiceQuestions: [
      {question: 'State the missing essential phrase in: "Boyle’s law says pressure is inversely proportional to volume."', answer: 'For a fixed mass of gas at constant temperature.'},
      {question: 'Define isotopes clearly using subatomic particle terms.', answer: 'Atoms of the same element having the same number of protons (atomic number) but different numbers of neutrons (mass numbers).'},
      {question: 'Define specific heat capacity and state its SI unit.', answer: 'Quantity of heat energy needed to raise the temperature of 1 kg of a substance by 1 K (or 1 °C). Unit: J/(kg·K).'},
      {question: 'Define catalyst accurately in terms of energy.', answer: 'A substance that increases the rate of a chemical reaction by offering an alternative pathway of lower activation energy without being permanently changed.'},
      {question: 'Define transpiration accurately.', answer: 'Loss of water vapour from the aerial parts of a plant (mainly through leaf stomata) to the atmosphere.'},
      {question: 'Define critical angle in geometric optics.', answer: 'The angle of incidence in an optically denser medium for which the angle of refraction in the less dense medium equals exactly 90°.'},
    ],
  },
  {
    id: 'ss3-basic-science-t3-s7',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'basic-science',
    order: 7,
    title: 'Exam Stress & Time Management Tips',
    summary: 'Evidence-based study timetables, active recall, spaced repetition, sleep/nutrition habits, exam-hall calm techniques, and question-order strategy.',
    readMinutes: 12,
    notes: [
      '**Active recall** (testing yourself from memory) beats passive re-reading by **3×**!',
      'Never sacrifice **7–8 hours of sleep** the night before an exam—sleep consolidates memory and stops silly slips.',
    ],
    introduction:
      'Many brilliant students know every formula yet underperform from **panic, poor sleep, or running out of time** on the last two essay questions. Winning exam strategy treats **your brain like a high-performance athlete**—combining smart revision, calm focus, and airtight pacing.',
    definitions: [
      {term: 'Active Recall', meaning: 'Closing the textbook and forcing your brain to retrieve formulas, diagrams, or definitions from blank paper.'},
      {term: 'Spaced Repetition', meaning: 'Reviewing topics at expanding intervals (Day 1 → Day 3 → Day 7 → Day 21) to lock knowledge into long-term memory.'},
      {term: 'Pomodoro Cycle', meaning: 'Focused **25–45 min deep study** paired with a crisp **5–10 min screen-free break**.'},
      {term: 'Box Breathing (4-4-4-4)', meaning: 'Inhale 4 s → hold 4 s → exhale 4 s → hold 4 s; resets heart rate and lowers acute exam anxiety in 60 seconds.'},
    ],
    formulas: [
      {label: 'Essay Paper Time Allocation', expression: 'Minutes per Mark = (Total Paper Min − 10 min Read/Check) / Total Marks', notes: 'E.g., 120 min − 10 min = 110 min for 100 marks → ~**1.1 min per mark** (~11 min for a 10-mark Q!).'},
      {label: 'Study Effectiveness Ratio', expression: 'Past Questions & Blank-Sheet Recall  >>  Highlighting & Passive Re-reading', notes: 'Spend **70% practising**, **30% reading notes**.'},
    ],
    sections: [
      {
        heading: 'Night-Before & Morning Exam Protocol',
        paragraphs: [
          'Pack **ID/slip, pens, sharpened HB pencils, ruler, eraser, approved calculator** the evening before. Stop heavy cramming by ~8–9 PM, sleep cleanly, eat a steady balanced breakfast (avoid pure sugar spikes!), and arrive 30 minutes early—**away from panicked hallway gossip!**',
        ],
      },
      {
        heading: 'What to Do If Your Mind Suddenly Goes Blank',
        paragraphs: [
          'Pause for 30 seconds, run two cycles of **4-4-4-4 box breathing**, skip to an easier question immediately to trigger confidence, and jot related units/keywords in rough margin—memory cues unlock the rest cleanly.',
        ],
      },
    ],
    typesList: [
      {name: 'Pomodoro Focus Blocks', description: 'Phone in another room; single-task deep work.', example: '40 min solve + 10 min stretch.'},
      {name: 'Error Notebook', description: 'Pocket log of formulas & concepts missed in mocks.', example: 'Review 10 min every morning.'},
      {name: 'Time-Check Anchors', description: 'Halfway mark clock check during every exam.', example: '60 min elapsed → ≥ 50% done.'},
    ],
    characteristics: [
      'Start every paper by reading **rubric instructions** (*"Answer ANY 4 of 6"* — never waste time answering extra!).',
      'Leave blank space under unfinished parts so you can append points neatly later.',
      'Drink steady water; dehydration quietly degrades attention and arithmetic accuracy.',
    ],
    advantages: [
      'Calm, disciplined pacing lets you showcase 100% of what you truly studied.',
    ],
    disadvantages: [
      'All-night cramming ruins working memory and multiplies unit and sign blunders.',
    ],
    table: {
      title: 'Passive Habits vs High-Performance Habits',
      headers: ['Replace This (Low Yield)', 'With This (High Yield)'],
      rows: [
        ['Re-reading highlighted pages 5×', 'Closing book & writing from memory'],
        ['Studying 6 hours straight w/ phone', '40-min phone-free blocks + walks'],
        ['All-night cram before exam', 'Early pack + 7–8 hrs solid sleep'],
        ['Spending 25 min stuck on Q1', 'Flag, move on, finish full paper'],
      ],
    },
    diagram: {
      title: '70 / 30 Exam Revision Split',
      ascii: '  [  70% Active Recall / Past Papers / Diagrams  |  30% Reading  ]',
      description: 'Retrieval practice builds strong durable neural paths under timed stress.',
    },
    workedExamples: [
      {
        problem: 'A Physics theory paper lasts 90 minutes and requires answering 5 questions worth 15 marks each (75 marks total). Plan your exact time budget.',
        steps: [
          'Reserve **5 min** reading/picking the best 5 questions + **10 min** final unit/sign check = **75 min writing**.',
          'Each 15-mark question gets `75 / 5 = 15 minutes` strictly!',
          'Watch clock milestones: Q1 done @20m, Q2 @35m, Q3 @50m, Q4 @65m, Q5 @80m, Review 80–90m.',
        ],
        answer: '5m pick + 15m per question + 10m final check.',
      },
    ],
    keyPoints: [
      '70% active recall / past questions outperforms passive re-reading dramatically.',
      'Use strict per-question minute budgets so no easy final question goes blank.',
      'Protect sleep, water, breakfast, and phone-free focus blocks.',
      'Use 4-4-4-4 box breathing if panic hits mid-exam.',
    ],
    topicSummary: 'Smart active revision, balanced rest, and strict clock discipline turn hard work into peak exam performance.',
    practiceQuestions: [
      {question: 'State the difference between passive re-reading and active recall, and explain which works better.', answer: 'Passive re-reading reviews open notes; active recall tests retrieval with notes closed. Active recall builds far stronger durable exam memory.'},
      {question: 'Explain why skipping an extra hour of cramming to get 7–8 hours of sleep before an exam improves scores.', answer: 'Sleep consolidates memory traces and sharpens working memory, focus, and arithmetic accuracy, slashing careless mistakes.'},
      {question: 'Describe the 4-4-4-4 box breathing technique for calming exam anxiety.', answer: 'Inhale slowly for 4 seconds, hold for 4 s, exhale smoothly for 4 s, hold empty for 4 s—repeat 2–4 cycles to slow heart rate and clear panic.'},
      {question: 'In a 2-hour (120 min) exam requiring 4 equal essays, how many minutes should you spend per essay leaving 12 min for planning/checking?', answer: '(120 − 12) / 4 = 108 / 4 = 27 minutes per essay.'},
      {question: 'Why should you avoid discussing hard past questions right outside the exam hall minutes before entering?', answer: 'Hallway rumours and panic trigger stress hormones that cloud recall and undermine calm confidence.'},
      {question: 'What is the very first thing you should check upon turning over a written theory paper?', answer: 'Read the rubric instructions carefully (total number of questions required, compulsory sections, and mark allocations) before picking your order.'},
    ],
  },
  {
    id: 'ss3-basic-science-t3-s8',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'basic-science',
    order: 8,
    title: 'SS3 Final Science Readiness Check',
    summary: 'Capstone senior-secondary science audit covering core laws, mastery checklist across Biology/Chemistry/Physics, and launch readiness into university STEM.',
    readMinutes: 14,
    notes: [
      'Congratulations—reaching the final chapter of **SS3 Basic Science** completes the entire **SSS Integrated Science curriculum!**',
      'Use this readiness scorecard to verify mastery across **all 6 foundational pillars** before sitting WAEC, NECO, and JAMB.',
    ],
    introduction:
      'Every formula, lab test, diagram, and essay from **JSS1 through SS3** builds one unified worldview: **nature obeys testable mathematical laws, matter transforms conservatively, and living systems adapt dynamically**. Complete this final audit to step into your exams calm, sharp, and fully prepared.',
    definitions: [
      {term: 'Scientific Literacy', meaning: 'Ability to evaluate claims critically using evidence, controlled tests, peer-reviewed consensus, and quantitative reasoning.'},
      {term: 'Cross-Disciplinary Mastery', meaning: 'Linking Physics energy/fields, Chemistry bonding/stoichiometry, and Biology cells/genetics seamlessly to solve real Nigerian challenges.'},
    ],
    formulas: [
      {label: '6-Pillar Capstone Check', expression: 'Mechanics · Electricity/Modern · Matter/Redox · Organic/Analysis · Cells/Genetics · Ecology/Health', notes: 'Rate each pillar 1–5; polish any pillar below 4 before exam week!'},
      {label: 'Final Exam Day Mantra', expression: 'Read Slowly · Convert to SI · State Formula · Show Workings · Add Units · Stay Calm!', notes: 'These 6 habits alone safeguard 15–20 extra marks per paper.'},
    ],
    sections: [
      {
        heading: 'From Secondary School Into Nigerian STEM & Health Careers',
        paragraphs: [
          'Your SSS science foundation unlocks **Medicine, Pharmacy, Engineering, Computer Science, Renewable Energy, Architecture, Biotechnology, Environmental Science, and Agriculture**. Curiosity, honest data habits, and steady problem-solving will serve you long after every exam hall closes!',
        ],
      },
      {
        heading: 'Final 7-Day Pre-Exam Countdown Plan',
        paragraphs: [
          '**Days 7–5**: Full timed past papers (Physics/Chem/Bio). **Days 4–3**: Re-drill weak error-notebook topics + biological diagrams. **Day 2**: Formula/SI-unit sheet + definition flash cards. **Day 1**: Light scan only, pack stationery, eat well, sleep early!',
        ],
      },
    ],
    typesList: [
      {name: 'Physics Audit', description: 'SUVAT, moments, lenses, gas laws, circuits, transformers, nuclear decay.', example: 'Check units & vector signs.'},
      {name: 'Chemistry Audit', description: 'Moles, titrations, cation/anion tests, electrochemistry, organic reactions.', example: 'Check balanced equations.'},
      {name: 'Biology Audit', description: 'Cells, enzymes, heart/nephron, hormones, Mendel genetics, DNA, ecology.', example: 'Check clean HB pencil diagrams.'},
    ],
    characteristics: [
      'True readiness feels quiet and steady—knowing where your marks come from and how to pace every paper.',
      'Honesty about weak spots 7 days early turns liabilities into strengths.',
      'Every scientific career starts with the exact fundamentals you just mastered.',
    ],
    advantages: [
      'Complete SSS mastery delivers distinction results across WAEC, NECO, JAMB, and Post-UTME.',
    ],
    disadvantages: [
      'Skipping final formula/diagram polish allows avoidable silly losses on familiar topics.',
    ],
    table: {
      title: 'Final 6-Pillar Readiness Audit Table',
      headers: ['Pillar', 'Key Proof Skill', 'Status Target'],
      rows: [
        ['1. Mechanics & Thermal', 'Solve projectiles, moments, gas laws in K', 'Confident'],
        ['2. Waves, Fields & AC', 'Solve lenses, transformers, diodes, half-life', 'Confident'],
        ['3. Stoichiometry & Analysis', 'Run titration ratio + cation/anion IDs', 'Confident'],
        ['4. Organic & Electrochem', 'Name isomers/esters + Faraday electrolysis', 'Confident'],
        ['5. Life Systems & Genetics', 'Explain ADH/insulin + Punnett + DNA→mRNA', 'Confident'],
        ['6. Ecology, Safety & Ethics', 'Interpret BOD/food webs + lab safety/ethics', 'Confident'],
      ],
    },
    diagram: {
      title: 'Complete SSS Science Mastery Arc',
      ascii: '  [SS1 Foundations] ---> [SS2 Analysis & Systems] ---> [SS3 Mastery & Exams] ---> [STEM Careers!]',
      description: 'Three years of steady scientific inquiry culminating in total exam readiness.',
    },
    workedExamples: [
      {
        problem: 'Final Capstone Trio: (a) Power of a 240 V heater drawing 5 A; (b) Moles in 11.2 dm³ of O₂ at STP; (c) Phenotypic ratio of `Tt × Tt`.',
        steps: [
          '(a) `P = VI = 240 × 5 = 1,200 W (1.2 kW)`.',
          '(b) `n = V / 22.4 = 11.2 / 22.4 = 0.50 mol`.',
          '(c) `Tt × Tt` → **`3 tall : 1 short`** (genotype `1:2:1`).',
        ],
        answer: '(a) 1,200 W; (b) 0.50 mol; (c) 3 tall : 1 short.',
      },
    ],
    keyPoints: [
      'Follow the 6-habit rule: Read → SI Convert → Formula → Workings → Units → Calm.',
      'Complete a 7-day countdown shifting from full mocks to light flash review.',
      'Every pillar across Physics, Chemistry, and Biology interlocks cleanly.',
      'Step into WAEC, NECO, and JAMB with confidence and steady focus!',
    ],
    topicSummary: 'SS3 Final Readiness certifies complete senior-secondary science mastery across theory, calculations, labs, ethics, and exam strategy.',
    practiceQuestions: [
      {question: 'Find the resistance of a lamp rated 60 W on a 120 V supply.', answer: 'R = V²/P = 14,400 / 60 = 240 Ω.'},
      {question: 'Calculate the volume occupied by 0.25 mole of CO₂ at STP.', answer: 'V = 0.25 × 22.4 = 5.6 dm³.'},
      {question: 'Give the exact test distinguishing Cu²⁺ from Fe²⁺ ions using excess NH₃(aq).', answer: 'Cu²⁺ forms a deep royal-blue solution in excess NH₃; Fe²⁺ forms an insoluble dirty-green precipitate.'},
      {question: 'State the role of the placenta during mammalian pregnancy.', answer: 'Exchanges oxygen, glucose, amino acids, and antibodies from mother to foetus and removes CO₂/urea without direct blood mixing.'},
      {question: 'If a sample of half-life 5 days starts at 160 g, how much remains after 15 days?', answer: '15 / 5 = 3 half-lives → 160 × (½)³ = 20 g.'},
      {question: 'Name one way you can personally reduce your carbon footprint and promote science ethics in school.', answer: 'Switch off unused lights/use LEDs/plant trees to cut energy emissions; report lab results honestly without copying or falsifying data.'},
    ],
  },
];
