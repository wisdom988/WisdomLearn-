import type {LessonTopic} from '../types';

export const SS_CHEMISTRY_TOPICS: LessonTopic[] = [
  // ===================== SS1 FIRST TERM =====================
  {
    id: 'ss1-chem-1',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'chemistry',
    order: 1,
    title: 'Introduction to Chemistry & Separation Techniques',
    summary: 'Branches of chemistry, scientific method, elements, compounds, mixtures, and laboratory separation methods.',
    readMinutes: 10,
    definitions: [
      {term: 'Element', meaning: 'A pure substance that cannot be split into simpler substances by chemical means.'},
      {term: 'Compound', meaning: 'Two or more elements chemically combined in a fixed ratio (e.g. H₂O, NaCl).'},
      {term: 'Mixture', meaning: 'Two or more substances physically combined in any proportion, easily separated.'},
    ],
    formulas: [
      {label: 'Chromatography Rf', expression: 'Rf = Distance moved by solute / Distance moved by solvent front'},
    ],
    notes: [
      'Fractional distillation separates miscible liquids with close boiling points (e.g., crude oil refining in Port Harcourt/Warri or ethanol + water).',
      'Separating funnel separates immiscible liquids of different densities (e.g., palm oil and water).',
      'Sublimation separates solids that turn directly to gas on heating (e.g., iodine, camphor, ammonium chloride).',
    ],
    workedExamples: [
      {
        problem: 'How would you obtain pure dry salt from a mixture of sand, common salt, and ammonium chloride?',
        steps: [
          'Heat gently to sublime off ammonium chloride (collect on cooled funnel).',
          'Add water to remaining sand + salt; salt dissolves while sand remains insoluble.',
          'Filter to remove sand (residue), then evaporate filtrate to dryness to get pure salt.',
        ],
        answer: 'Sublimation → Dissolution → Filtration → Evaporation',
      },
    ],
    diagram: {
      title: 'Simple Filtration Setup',
      ascii: `     \\  mixture  /
      \\ (filter)/   <-- residue stays on paper
       \\ paper /
         |   |      <-- filtrate drops below
       __|___|__`,
      description: 'Insoluble solids remain on the filter paper as residue while dissolved liquid passes through as filtrate.',
    },
    practiceQuestions: [
      {question: 'Which technique separates crude oil fractions?', answer: 'Fractional distillation', explanation: 'Fractions differ in boiling points.'},
      {question: 'Give one substance that sublimes on heating.', answer: 'Iodine (or ammonium chloride / camphor)', explanation: 'Changes directly from solid to gas.'},
    ],
  },
  {
    id: 'ss1-chem-2',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'chemistry',
    order: 2,
    title: 'Particulate Nature of Matter & Atomic Structure',
    summary: 'Protons, neutrons, electrons, atomic & mass numbers, isotopes, and electronic configuration (first 20 elements).',
    readMinutes: 11,
    definitions: [
      {term: 'Atomic Number (Z)', meaning: 'Number of protons in the nucleus of an atom.'},
      {term: 'Isotopes', meaning: 'Atoms of the same element having equal proton numbers but different neutron (mass) numbers.'},
    ],
    formulas: [
      {label: 'Mass Number', expression: 'A = Protons + Neutrons'},
      {label: 'Shell Capacity', expression: 'Maximum electrons in shell n = 2n²'},
    ],
    notes: [
      'Chlorine exists naturally as ³⁵Cl (75%) and ³⁷Cl (25%), giving a relative atomic mass of 35.5.',
      'First 20 elements fill shells as K=2, L=8, M=8, N=2 (e.g., Sodium Z=11 → 2, 8, 1; Calcium Z=20 → 2, 8, 8, 2).',
    ],
    workedExamples: [
      {
        problem: 'Calculate the relative atomic mass of chlorine given 75% of ³⁵Cl and 25% of ³⁷Cl.',
        steps: ['RAM = (75/100 × 35) + (25/100 × 37) = 26.25 + 9.25 = 35.5.'],
        answer: '35.5',
      },
    ],
    diagram: {
      title: 'Sodium Atom (2, 8, 1)',
      ascii: `        (  )
     ( K:2  L:8 )
    (    [11p]   )  • 1 valence e⁻ (M shell)
     (   12n    )`,
      description: 'Sodium loses its single outermost M-shell electron easily to form Na⁺.',
    },
    practiceQuestions: [
      {question: 'Write the electron configuration of Aluminium (Z = 13).', answer: '2, 8, 3', explanation: 'K=2, L=8, M=3.'},
    ],
  },
  {
    id: 'ss1-chem-3',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'chemistry',
    order: 3,
    title: 'Chemical Bonding & Symbols / Formulae',
    summary: 'Valency, electrovalent (ionic), covalent, coordinate (dative), metallic, and hydrogen bonding.',
    readMinutes: 11,
    definitions: [
      {term: 'Ionic Bond', meaning: 'Electrostatic attraction between oppositely charged ions formed by electron transfer.'},
      {term: 'Covalent Bond', meaning: 'Formed by mutual sharing of electron pairs between non-metal atoms.'},
    ],
    formulas: [
      {label: 'Criss-Cross Formula Rule', expression: 'Swap valencies to get subscripts: Al³⁺ + O²⁻ → Al₂O₃'},
    ],
    notes: [
      'Ionic solids (like NaCl) have high melting points and conduct electricity when molten or dissolved in water.',
      'Covalent compounds (like CH₄, CO₂) generally have low melting points and do not conduct electricity.',
      'Hydrogen bonding gives water its unusually high boiling point (100°C).',
    ],
    workedExamples: [
      {
        problem: 'Write the chemical formula for calcium nitrate.',
        steps: ['Valency of Ca²⁺ = 2; NO₃⁻ = 1.', 'Criss-cross: Ca₁(NO₃)₂ → Ca(NO₃)₂.'],
        answer: 'Ca(NO₃)₂',
      },
    ],
    diagram: {
      title: 'Electron Transfer in NaCl',
      ascii: `Na (2,8,1)  ──1e⁻──►  Cl (2,8,7)
   Na⁺ (2,8)    +     Cl⁻ (2,8,8)  ==> NaCl`,
      description: 'Both atoms achieve stable noble-gas octets after transfer of one electron.',
    },
    practiceQuestions: [
      {question: 'What type of bond holds atoms together inside a water (H₂O) molecule?', answer: 'Covalent bond', explanation: 'Hydrogen and oxygen share electron pairs.'},
    ],
  },
  // ===================== SS1 SECOND TERM =====================
  {
    id: 'ss1-chem-4',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 4,
    title: 'The Mole Concept & Stoichiometry',
    summary: 'Relative molecular mass, Avogadro’s number, molar volume of gases at STP, and reacting mass calculations.',
    readMinutes: 12,
    definitions: [
      {term: 'Mole', meaning: 'Amount of substance containing 6.02 × 10²³ elementary particles (Avogadro constant).'},
      {term: 'Molar Volume', meaning: 'Volume occupied by 1 mole of any gas at STP = 22.4 dm³.'},
    ],
    formulas: [
      {label: 'Moles from Mass', expression: 'n = m / M'},
      {label: 'Moles from Gas Volume (STP)', expression: 'n = V / 22.4 dm³'},
      {label: 'Moles from Solution', expression: 'n = C × V (V in dm³)'},
    ],
    notes: [
      'Always balance the chemical equation BEFORE comparing mole ratios!',
      '1 dm³ = 1 liter = 1,000 cm³.',
    ],
    workedExamples: [
      {
        problem: 'Calculate the mass of 0.5 mol of CaCO₃ (Ca=40, C=12, O=16).',
        steps: ['Molar mass M = 40 + 12 + 3(16) = 100 g/mol.', 'm = n × M = 0.5 × 100 = 50 g.'],
        answer: '50 g',
      },
    ],
    diagram: {
      title: 'Mole Conversion Hub',
      ascii: `Mass (g)  ──÷ M──►  MOLES (n)  ◄──÷ 22.4──  Gas Vol (dm³)
                       │
                    × N_A
                       ▼
                 Particles (6.02×10²³)`,
      description: 'Always convert given data to moles first, apply the balanced equation ratio, then convert to the target unit.',
    },
    practiceQuestions: [
      {question: 'Find the volume of 2 moles of CO₂ at STP.', answer: '44.8 dm³', explanation: '2 × 22.4 = 44.8 dm³.'},
    ],
  },
  {
    id: 'ss1-chem-5',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 5,
    title: 'Acids, Bases and Salts',
    summary: 'Properties, pH scale, indicators, neutralization, acid/basic/normal salts, and efflorescence/deliquescence.',
    readMinutes: 12,
    definitions: [
      {term: 'Acid', meaning: 'Substance that produces hydrogen ions (H⁺) as the only positive ions in aqueous solution.'},
      {term: 'Base / Alkali', meaning: 'A base neutralizes an acid to give salt + water; a soluble base is an alkali (gives OH⁻).'},
      {term: 'Deliquescence', meaning: 'Absorbing so much moisture from air that a solid dissolves into a liquid solution (e.g. NaOH, CaCl₂).'},
    ],
    formulas: [
      {label: 'Neutralization', expression: 'Acid + Base → Salt + Water'},
      {label: 'pH Definition', expression: 'pH = −log₁₀[H⁺]'},
    ],
    notes: [
      'pH < 7 is acidic, pH = 7 is neutral, pH > 7 is alkaline.',
      'Litmus: acid turns blue → red; alkali turns red → blue. Phenolphthalein: colorless in acid, pink in alkali.',
    ],
    workedExamples: [
      {
        problem: 'Find the pH of a 0.001 M HCl solution.',
        steps: ['[H⁺] = 10⁻³ mol/dm³.', 'pH = −log₁₀(10⁻³) = 3.'],
        answer: 'pH = 3',
      },
    ],
    diagram: {
      title: 'The pH Scale (0–14)',
      ascii: `0 ─── Strong Acid ─── 4 ─ Weak ─ 7 ─ Weak ─ 10 ─── Strong Alkali ─── 14
                               Neutral`,
      description: 'Each 1-unit drop in pH means a 10× increase in hydrogen ion concentration.',
    },
    practiceQuestions: [
      {question: 'Name one common salt that shows efflorescence.', answer: 'Washing soda (Na₂CO₃·10H₂O)', explanation: 'Loses water of crystallization to the air.'},
    ],
  },
  {
    id: 'ss1-chem-6',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 6,
    title: 'Gas Laws & Kinetic Theory of Matter',
    summary: 'States of matter, Boyle’s, Charles’, Graham’s diffusion law, and ideal gas equation.',
    readMinutes: 11,
    definitions: [
      {term: 'Graham’s Law', meaning: 'At constant T and P, the rate of diffusion of a gas is inversely proportional to the square root of its molar mass.'},
    ],
    formulas: [
      {label: 'Boyle’s Law', expression: 'P₁V₁ = P₂V₂ (T constant)'},
      {label: 'Charles’ Law', expression: 'V₁/T₁ = V₂/T₂ (P constant)'},
      {label: 'Ideal Gas Eq.', expression: 'PV = nRT'},
      {label: 'Graham’s Law', expression: 'R₁ / R₂ = √(M₂ / M₁)'},
    ],
    notes: [
      'Lighter gases like ammonia (NH₃, M=17) diffuse faster than heavier gases like HCl (M=36.5).',
    ],
    workedExamples: [
      {
        problem: 'Compare diffusion rates of H₂ (M=2) and O₂ (M=32).',
        steps: ['R(H₂)/R(O₂) = √(32/2) = √16 = 4.'],
        answer: 'H₂ diffuses 4 times faster than O₂.',
      },
    ],
    diagram: {
      title: 'Boyle’s Law Inverse Curve',
      ascii: ` P ^ *
   |  *
   |    * *
   +──────────> V   (PV = constant)`,
      description: 'Compressing a gas into half the volume doubles its pressure at constant temperature.',
    },
    practiceQuestions: [
      {question: 'Which diffuses faster: CO₂ (M=44) or CH₄ (M=16)?', answer: 'CH₄ (methane)', explanation: 'Lower molar mass diffuses faster.'},
    ],
  },
  // ===================== SS1 THIRD TERM =====================
  {
    id: 'ss1-chem-7',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 7,
    title: 'Carbon and Its Compounds (Intro)',
    summary: 'Allotropes of carbon (diamond vs graphite), oxides of carbon (CO, CO₂), carbonates, and greenhouse effect.',
    readMinutes: 11,
    definitions: [
      {term: 'Allotropy', meaning: 'Existence of an element in two or more different physical forms in the same physical state.'},
    ],
    formulas: [
      {label: 'Limewater Test for CO₂', expression: 'Ca(OH)₂ + CO₂ → CaCO₃↓ (milky) + H₂O'},
    ],
    notes: [
      'Diamond is giant tetrahedral covalent (hardest natural substance, insulator). Graphite has layered hexagonal sheets with delocalized electrons (soft lubricant, conducts electricity).',
      'Carbon monoxide (CO) is poisonous because it binds irreversibly to hemoglobin forming carboxyhemoglobin.',
    ],
    workedExamples: [
      {
        problem: 'Explain why excess CO₂ turns milky limewater clear again.',
        steps: ['Insoluble CaCO₃ reacts with excess CO₂ and water to form soluble calcium hydrogencarbonate Ca(HCO₃)₂.'],
        answer: 'Soluble Ca(HCO₃)₂ forms.',
      },
    ],
    diagram: {
      title: 'Diamond vs Graphite Bonding',
      ascii: `Diamond: 3D tetrahedral cage (4 bonds/C, rigid)
Graphite: Flat hexagonal sheets stacked loosely (3 bonds/C, 1 free e⁻)`,
      description: 'Free electrons between graphite layers allow electricity to flow; weak layers slide easily as lubricant.',
    },
    practiceQuestions: [
      {question: 'Which allotrope of carbon conducts electricity?', answer: 'Graphite', explanation: 'Contains mobile delocalized electrons.'},
    ],
  },
  {
    id: 'ss1-chem-8',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 8,
    title: 'Water, Hardness & Solubility',
    summary: 'Water purification, temporary vs permanent hardness, soap vs detergents, and solubility curves.',
    readMinutes: 10,
    definitions: [
      {term: 'Hard Water', meaning: 'Water that does not readily form lather with soap due to dissolved Ca²⁺ or Mg²⁺ ions.'},
    ],
    formulas: [
      {label: 'Removing Temporary Hardness', expression: 'Ca(HCO₃)₂ --heat--> CaCO₃↓ + H₂O + CO₂↑'},
    ],
    notes: [
      'Temporary hardness (Ca(HCO₃)₂) is removed by BOILING or slaked lime. Permanent hardness (CaSO₄/MgSO₄) requires washing soda (Na₂CO₃) or ion-exchange resin.',
      'Soapless detergents lather well even in hard water without forming scum.',
    ],
    workedExamples: [
      {
        problem: 'What salt precipitates when temporarily hard water is boiled?',
        steps: ['Heat decomposes soluble calcium hydrogencarbonate into insoluble calcium carbonate (scale inside kettles).'],
        answer: 'Calcium carbonate (CaCO₃)',
      },
    ],
    diagram: {
      title: 'Town Water Treatment Sequence',
      ascii: `Coagulation (Alum) → Sedimentation → Filtration (Sand) → Chlorination`,
      description: 'Alum clumps fine mud particles; chlorine kills harmful bacteria.',
    },
    practiceQuestions: [
      {question: 'Name one ion responsible for water hardness.', answer: 'Ca²⁺ (or Mg²⁺)', explanation: 'Reacts with soap to form insoluble scum.'},
    ],
  },
  {
    id: 'ss1-chem-9',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 9,
    title: 'Introduction to Hydrocarbons & Crude Oil',
    summary: 'Fractional distillation of Nigerian petroleum, alkanes, alkenes, alkynes, cracking, and octane rating.',
    readMinutes: 11,
    definitions: [
      {term: 'Cracking', meaning: 'Breaking large heavy hydrocarbon molecules into smaller, more useful petrol/alkene molecules using heat or catalyst.'},
    ],
    formulas: [
      {label: 'Alkane Series', expression: 'CₙH₂ₙ₊₂   (saturated, single bonds)'},
      {label: 'Alkene Series', expression: 'CₙH₂ₙ     (unsaturated, double bond)'},
      {label: 'Alkyne Series', expression: 'CₙH₂ₙ₋₂   (triple bond)'},
    ],
    notes: [
      'Crude oil fractions from top (coolest, smallest molecules) to bottom: Refinery gas → Petrol → Kerosene → Diesel → Lubricating oil → Bitumen.',
      'Alkenes decolorize bromine water rapidly — the classic test for unsaturation.',
    ],
    workedExamples: [
      {
        problem: 'Classify C₄H₈ and write its name.',
        steps: ['Fits CₙH₂ₙ (n=4, 2n=8). Therefore it is an alkene: Butene.'],
        answer: 'Alkene (Butene)',
      },
    ],
    diagram: {
      title: 'Fractionating Column Temperature Gradient',
      ascii: `  Top (cool, ~40°C)   → Refinery gas, Petrol
  Mid (~200°C)        → Kerosene, Diesel
  Base (hot, ~350°C)  → Heavy oil, Bitumen`,
      description: 'Volatile short-chain hydrocarbons rise highest before condensing.',
    },
    practiceQuestions: [
      {question: 'Give the general formula of alkanes.', answer: 'CₙH₂ₙ₊₂', explanation: 'All carbon-carbon bonds are single.'},
    ],
  },

  // ===================== SS2 FIRST TERM =====================
  {
    id: 'ss2-chem-1',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'chemistry',
    order: 1,
    title: 'The Periodic Table & Periodic Trends',
    summary: 'Periods, groups, alkali metals, halogens, noble gases, ionization energy, atomic radius, and electronegativity.',
    readMinutes: 11,
    definitions: [
      {term: 'Electronegativity', meaning: 'Tendency of an atom in a molecule to attract shared bonding electrons toward itself (highest: Fluorine).'},
    ],
    formulas: [
      {label: 'Across a Period (L → R)', expression: 'Atomic radius ↓ | Ionization energy ↑ | Electronegativity ↑'},
      {label: 'Down a Group (T → B)', expression: 'Atomic radius ↑ | Ionization energy ↓ | Metallic character ↑'},
    ],
    notes: [
      'Group I metals get MORE reactive going down (easier to lose outer electron). Group VII halogens get LESS reactive going down (harder to attract an electron).',
    ],
    workedExamples: [
      {
        problem: 'Between Sodium (Z=11) and Chlorine (Z=17), which has the larger atomic radius?',
        steps: ['Both are in Period 3. Nuclear charge increases across the period, pulling shells tighter toward chlorine.'],
        answer: 'Sodium (Na)',
      },
    ],
    diagram: {
      title: 'Periodic Table Trend Map',
      ascii: `   Atomic Radius ↓   Electronegativity ↑
  ───────────────────────────────────────►
  |  Metals   |  Transition  | Non-metals
  v  Radius ↑ |              | Reactivity (G7) ↓`,
      description: 'Most reactive metals sit bottom-left (Fr/K); most reactive non-metals sit top-right (F).',
    },
    practiceQuestions: [
      {question: 'Which element is the most electronegative?', answer: 'Fluorine (F)', explanation: 'Smallest halogen with strong nuclear pull.'},
    ],
  },
  {
    id: 'ss2-chem-2',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'chemistry',
    order: 2,
    title: 'Oxidation–Reduction (Redox) Reactions',
    summary: 'Oxidation states, OIL RIG electron transfer, oxidizing/reducing agents, and balancing redox equations.',
    readMinutes: 12,
    definitions: [
      {term: 'Oxidation', meaning: 'Loss of electrons, increase in oxidation number, gain of oxygen, or loss of hydrogen.'},
      {term: 'Reduction', meaning: 'Gain of electrons, decrease in oxidation number, loss of oxygen, or gain of hydrogen.'},
    ],
    formulas: [
      {label: 'Memory Aid', expression: 'OIL RIG  (Oxidation Is Loss, Reduction Is Gain of e⁻)'},
    ],
    notes: [
      'Common oxidizing agents: KMnO₄ (purple → colorless), K₂Cr₂O₇ (orange → green), Cl₂, HNO₃.',
      'Common reducing agents: H₂S, SO₂, CO, metals like Zn/Mg.',
    ],
    workedExamples: [
      {
        problem: 'Find the oxidation number of Cr in K₂Cr₂O₇.',
        steps: ['2(+1) + 2x + 7(−2) = 0 ⇒ 2 + 2x − 14 = 0 ⇒ 2x = 12 ⇒ x = +6.'],
        answer: '+6',
      },
    ],
    diagram: {
      title: 'Oxidation Number Line',
      ascii: `  ◄── Reduction (−)       Oxidation (+) ──►
  −3  −2  −1   0   +1   +2   +3   +4`,
      description: 'Moving right indicates electron loss (oxidation); moving left indicates electron gain (reduction).',
    },
    practiceQuestions: [
      {question: 'Find the oxidation state of S in H₂SO₄.', answer: '+6', explanation: '2(1) + x + 4(−2) = 0 ⇒ x = +6.'},
    ],
  },
  {
    id: 'ss2-chem-3',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'chemistry',
    order: 3,
    title: 'Electrolysis & Faraday’s Laws',
    summary: 'Electrolytes, preferential discharge of ions, electroplating, purification of copper, and quantitative electrolysis.',
    readMinutes: 12,
    definitions: [
      {term: 'Faraday Constant (F)', meaning: 'Quantity of electricity carried by 1 mole of electrons = 96,500 Coulombs.'},
    ],
    formulas: [
      {label: 'Charge Passed', expression: 'Q = I × t   (t in seconds!)'},
      {label: 'Mass Deposited', expression: 'm = (M × I × t) / (n × 96,500)'},
    ],
    notes: [
      'Remember AN OX and RED CAT: Oxidation happens at the Anode (+); Reduction happens at the Cathode (−).',
      'Always convert time from minutes or hours into SECONDS before applying Q = It.',
    ],
    workedExamples: [
      {
        problem: 'Calculate the mass of copper (Cu=64) deposited by 2 A flowing for 965 s through CuSO₄.',
        steps: ['Cu²⁺ + 2e⁻ → Cu (n = 2).', 'Q = 2 × 965 = 1930 C.', 'Moles e⁻ = 1930 / 96500 = 0.02 mol.', 'Moles Cu = 0.01 mol ⇒ m = 0.01 × 64 = 0.64 g.'],
        answer: '0.64 g',
      },
    ],
    diagram: {
      title: 'Electrolytic Cell Flow',
      ascii: `   (+) Anode          (−) Cathode
     │   [Anions →]      │
     │   [← Cations]     │
   Oxidation         Reduction (metal plates here)`,
      description: 'Positive ions (cations) migrate to the negative cathode to gain electrons.',
    },
    practiceQuestions: [
      {question: 'Which electrode does copper metal deposit onto during electrolysis of CuSO₄?', answer: 'Cathode (negative electrode)', explanation: 'Cu²⁺ ions are reduced at the cathode.'},
    ],
  },
  // ===================== SS2 SECOND TERM =====================
  {
    id: 'ss2-chem-4',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 4,
    title: 'Energy Changes (Thermochemistry)',
    summary: 'Exothermic vs endothermic reactions, enthalpy ΔH, activation energy, entropy, and Gibbs free energy.',
    readMinutes: 11,
    definitions: [
      {term: 'Exothermic Reaction', meaning: 'Releases heat to surroundings (ΔH is negative, container feels warm).'},
      {term: 'Endothermic Reaction', meaning: 'Absorbs heat from surroundings (ΔH is positive, container feels cold).'},
    ],
    formulas: [
      {label: 'Enthalpy Change', expression: 'ΔH = H_products − H_reactants'},
      {label: 'Gibbs Free Energy', expression: 'ΔG = ΔH − TΔS   (spontaneous if ΔG < 0)'},
    ],
    notes: [
      'A catalyst lowers the activation energy (Eₐ) pathway WITHOUT changing ΔH.',
      'Combustion and neutralization are exothermic; photosynthesis and thermal decomposition are endothermic.',
    ],
    workedExamples: [
      {
        problem: 'If ΔH = −50 kJ/mol, T = 300 K, and ΔS = −0.1 kJ/(K·mol), is the reaction spontaneous?',
        steps: ['ΔG = −50 − (300 × −0.1) = −50 + 30 = −20 kJ/mol.', 'Since ΔG < 0, YES it is spontaneous.'],
        answer: 'Yes (ΔG = −20 kJ/mol)',
      },
    ],
    diagram: {
      title: 'Exothermic Reaction Profile',
      ascii: `Energy ^      .─. Eₐ
       |  ───'   \\
       | R        \\___  ΔH < 0
       |              P
       +────────────────> Progress`,
      description: 'Products sit lower in energy than reactants; the drop equals heat released.',
    },
    practiceQuestions: [
      {question: 'What is the sign of ΔG for a spontaneous reaction?', answer: 'Negative (ΔG < 0)', explanation: 'Thermodynamically favorable reactions decrease free energy.'},
    ],
  },
  {
    id: 'ss2-chem-5',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 5,
    title: 'Rates of Reaction & Chemical Equilibrium',
    summary: 'Collision theory, factors affecting rate, dynamic equilibrium, and Le Chatelier’s principle (Haber & Contact processes).',
    readMinutes: 12,
    definitions: [
      {term: 'Le Chatelier’s Principle', meaning: 'If a system in equilibrium is disturbed, it shifts to oppose and counteract the imposed change.'},
    ],
    formulas: [
      {label: 'Haber Process', expression: 'N₂ + 3H₂ ⇌ 2NH₃   (ΔH = −92 kJ, Fe catalyst)'},
      {label: 'Contact Process', expression: '2SO₂ + O₂ ⇌ 2SO₃   (V₂O₅ catalyst)'},
    ],
    notes: [
      'Rate increases with higher concentration, temperature, surface area (powdered solid), light (photochemical), and catalyst.',
      'A catalyst speeds up BOTH forward and reverse rates equally, so it reaches equilibrium faster without shifting its position.',
    ],
    workedExamples: [
      {
        problem: 'In N₂ + 3H₂ ⇌ 2NH₃ (ΔH = −92 kJ), how does increasing pressure affect ammonia yield?',
        steps: ['Left side has 4 gas moles; right side has 2 gas moles.', 'Higher pressure favors fewer gas moles → shifts RIGHT → more NH₃.'],
        answer: 'Yield of NH₃ increases.',
      },
    ],
    diagram: {
      title: 'Haber Process Balance',
      ascii: `  N₂ + 3H₂  (4 mol gas)  ⇌  2NH₃  (2 mol gas)
  High Pressure ────────────────────► favours RIGHT`,
      description: 'Reducing gas volume relieves the extra pressure.',
    },
    practiceQuestions: [
      {question: 'Name the catalyst used in the Haber process.', answer: 'Finely divided iron (Fe)', explanation: 'Speeds up ammonia synthesis at ~450°C, 200 atm.'},
    ],
  },
  {
    id: 'ss2-chem-6',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'chemistry',
    order: 6,
    title: 'Non-Metals: Hydrogen, Oxygen & Halogens',
    summary: 'Laboratory preparations, properties, oxides, bleaching action of chlorine, and water/ozone.',
    readMinutes: 11,
    definitions: [
      {term: 'Bleaching by Chlorine', meaning: 'Occurs by oxidation in the presence of water (forms HOCl which releases atomic oxygen [O]).'},
    ],
    formulas: [
      {label: 'Lab Prep of O₂', expression: '2H₂O₂ --MnO₂--> 2H₂O + O₂↑'},
      {label: 'Pop Test for H₂', expression: '2H₂ + O₂ → 2H₂O (squeaky pop)'},
    ],
    notes: [
      'Hydrogen is collected by upward delivery (lighter than air). Oxygen relights a glowing splint.',
      'Chlorine bleaches by oxidation (permanent), whereas SO₂ bleaches by reduction (temporary).',
    ],
    workedExamples: [
      {
        problem: 'Why does dry chlorine gas fail to bleach dry litmus paper?',
        steps: ['Chlorine must react with water first: Cl₂ + H₂O → HCl + HOCl. It is HOCl that bleaches.'],
        answer: 'No hypochlorous acid (HOCl) is formed without water.',
      },
    ],
    diagram: {
      title: 'Quick Gas Identification Tests',
      ascii: `H₂  → burning splint gives "pop"
O₂  → relights glowing splint
CO₂ → turns limewater milky
Cl₂ → turns damp blue litmus red, then bleaches white`,
      description: 'Classic WAEC qualitative analysis confirmatory tests.',
    },
    practiceQuestions: [
      {question: 'Which catalyst speeds up decomposition of hydrogen peroxide?', answer: 'Manganese(IV) oxide (MnO₂)', explanation: 'Lowers activation energy at room temperature.'},
    ],
  },
  // ===================== SS2 THIRD TERM =====================
  {
    id: 'ss2-chem-7',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 7,
    title: 'Nitrogen, Sulphur & Their Compounds',
    summary: 'Fountain experiment with NH₃, HNO₃, allotropes of sulphur, SO₂, and properties of H₂SO₄.',
    readMinutes: 11,
    definitions: [
      {term: 'Fountain Experiment', meaning: 'Demonstrates the extreme solubility of ammonia (or HCl) gas in water.'},
    ],
    formulas: [
      {label: 'Lab Prep of NH₃', expression: '2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃↑'},
      {label: 'Dehydrating Action of H₂SO₄', expression: 'C₁₂H₂₂O₁₁ --conc H₂SO₄--> 12C + 11H₂O'},
    ],
    notes: [
      'Ammonia gas is dried with quicklime (CaO), NOT conc H₂SO₄ or CaCl₂ because it reacts with them.',
      'Concentrated H₂SO₄ acts as a strong acid, oxidizing agent, and dehydrating agent (turns sugar black).',
    ],
    workedExamples: [
      {
        problem: 'How do you test for ammonia gas in the lab?',
        steps: ['Bring damp red litmus paper (turns blue) or a glass rod dipped in conc HCl (dense white fumes of NH₄Cl).'],
        answer: 'Dense white fumes with HCl; turns damp red litmus blue.',
      },
    ],
    diagram: {
      title: 'Ammonia Drying Warning',
      ascii: `NH₃ + CaO (quicklime) → DRY NH₃  ✓
NH₃ + H₂SO₄           → (NH₄)₂SO₄ ✗ (reacts!)`,
      description: 'Because NH₃ is alkaline, use only a basic drying agent like CaO.',
    },
    practiceQuestions: [
      {question: 'Which drying agent is used for ammonia gas?', answer: 'Quicklime (CaO)', explanation: 'Acidic drying agents react with alkaline NH₃.'},
    ],
  },
  {
    id: 'ss2-chem-8',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 8,
    title: 'Volumetric Analysis (Titration)',
    summary: 'Standard solutions, molarity, pipette/burette reading, indicator choice, and titration calculations.',
    readMinutes: 12,
    definitions: [
      {term: 'Standard Solution', meaning: 'A solution whose exact concentration is accurately known.'},
      {term: 'End Point', meaning: 'The point where the indicator permanently changes color, signaling complete neutralization.'},
    ],
    formulas: [
      {label: 'Titration Equation', expression: '(C_a × V_a) / (C_b × V_b) = n_a / n_b'},
      {label: 'Mass ↔ Molar Conc.', expression: 'Mass Conc (g/dm³) = Molar Conc (mol/dm³) × Molar Mass'},
    ],
    notes: [
      'Strong acid + strong base → methyl orange or phenolphthalein. Weak acid + strong base → phenolphthalein. Strong acid + weak base → methyl orange.',
      'Always discard the rough titre and average only concordant titres within ±0.10 cm³.',
    ],
    workedExamples: [
      {
        problem: '25 cm³ of 0.1 M NaOH neutralizes 20 cm³ of H₂SO₄. Find the acid concentration.',
        steps: ['2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O (n_a = 1, n_b = 2).', '(C_a × 20)/(0.1 × 25) = 1/2 ⇒ C_a = 2.5 / 40 = 0.0625 mol/dm³.'],
        answer: '0.0625 mol/dm³',
      },
    ],
    diagram: {
      title: 'Burette & Pipette Setup',
      ascii: `  | 0.0 |   Burette holds ACID (record to 2 d.p.)
  | 20.5|
     ▼
  \\_____/   Conical flask holds BASE + 2 drops indicator`,
      description: 'Swirl constantly while adding acid dropwise near the end point.',
    },
    practiceQuestions: [
      {question: 'Which indicator suits ethanoic acid titrated against NaOH?', answer: 'Phenolphthalein', explanation: 'Weak acid + strong base gives alkaline equivalence point.'},
    ],
  },
  {
    id: 'ss2-chem-9',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 9,
    title: 'Qualitative Analysis (Ion Tests)',
    summary: 'Identifying common cations (Ca²⁺, Pb²⁺, Zn²⁺, Al³⁺, Fe²⁺, Fe³⁺, Cu²⁺) and anions (Cl⁻, SO₄²⁻, CO₃²⁻, NO₃⁻).',
    readMinutes: 11,
    definitions: [
      {term: 'Amphoteric Hydroxide', meaning: 'A hydroxide that dissolves in both acids and excess strong alkalis (e.g. Zn(OH)₂, Al(OH)₃, Pb(OH)₂).'},
    ],
    formulas: [
      {label: 'Sulphate Test', expression: 'Ba²⁺ + SO₄²⁻ → BaSO₄↓ (white, insoluble in dil. HCl)'},
    ],
    notes: [
      'NaOH test colors: Fe²⁺ = dirty green ppt; Fe³⁺ = reddish-brown ppt; Cu²⁺ = pale blue ppt (deep blue solution in excess NH₃).',
      'White ppt dissolving in excess NaOH: Pb²⁺, Zn²⁺, Al³⁺. Only Zn²⁺ also dissolves in excess aqueous ammonia!',
    ],
    workedExamples: [
      {
        problem: 'A salt gives a pale blue precipitate with NaOH that dissolves to a deep blue solution in excess NH₃. Identify the cation.',
        steps: ['Pale blue ppt with NaOH points to Cu²⁺. Deep blue tetraammine complex confirms Cu²⁺.'],
        answer: 'Copper(II) ion, Cu²⁺',
      },
    ],
    diagram: {
      title: 'Cation Identification Quick Key (with NaOH)',
      ascii: `White ppt, soluble in excess NaOH:  Zn²⁺ (also sol. in NH₃), Al³⁺, Pb²⁺
Colored ppt:  Fe²⁺ (dirty green) | Fe³⁺ (red-brown) | Cu²⁺ (pale blue)`,
      description: 'Combining NaOH and NH₃ observations separates every common WAEC cation.',
    },
    practiceQuestions: [
      {question: 'Which reagent confirms chloride ions (Cl⁻)?', answer: 'Acidified AgNO₃ solution', explanation: 'Gives white curdy ppt of AgCl soluble in excess NH₃.'},
    ],
  },

  // ===================== SS3 FIRST TERM =====================
  {
    id: 'ss3-chem-1',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'chemistry',
    order: 1,
    title: 'Organic Chemistry: Alkanes, Alkenes & Alkynes',
    summary: 'IUPAC naming, homologous series, isomerism, substitution vs addition reactions, and polymerization.',
    readMinutes: 12,
    definitions: [
      {term: 'Homologous Series', meaning: 'Family of organic compounds with the same functional group, differing by successive −CH₂− units.'},
      {term: 'Isomerism', meaning: 'Same molecular formula but different structural arrangements (e.g. butane & 2-methylpropane).'},
    ],
    formulas: [
      {label: 'Addition to Alkene', expression: 'C₂H₄ + H₂ --Ni--> C₂H₆'},
      {label: 'Substitution in Alkane', expression: 'CH₄ + Cl₂ --UV--> CH₃Cl + HCl'},
    ],
    notes: [
      'Alkanes undergo SUBSTITUTION reactions; alkenes/alkynes undergo ADDITION reactions across double/triple bonds.',
      'Ethyne (C₂H₂) gives a white ppt with ammoniacal AgNO₃ (terminal alkyne test).',
    ],
    workedExamples: [
      {
        problem: 'Name the two structural isomers of C₄H₁₀.',
        steps: ['Straight chain of 4 carbons: butane.', 'Branched chain of 3 carbons with methyl on C-2: 2-methylpropane.'],
        answer: 'Butane and 2-methylpropane',
      },
    ],
    diagram: {
      title: 'Ethene vs Ethane Bond Structure',
      ascii: `  H   H               H   H
   \\ /                |   |
    C=C  (ethene)   H─C───C─H  (ethane)
   / \\                |   |
  H   H               H   H`,
      description: 'The double bond in ethene opens easily during addition and polymerization reactions.',
    },
    practiceQuestions: [
      {question: 'What reaction type converts ethene to ethane?', answer: 'Addition (hydrogenation)', explanation: 'H₂ adds across the C=C double bond.'},
    ],
  },
  {
    id: 'ss3-chem-2',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'chemistry',
    order: 2,
    title: 'Alkanols, Alkanoic Acids & Esters',
    summary: 'Fermentation of palm wine/cassava to ethanol, oxidation of alcohols, esterification, and saponification.',
    readMinutes: 12,
    definitions: [
      {term: 'Esterification', meaning: 'Reversible reaction between an alkanol and an alkanoic acid (with conc. H₂SO₄ catalyst) forming a sweet-smelling ester + water.'},
      {term: 'Saponification', meaning: 'Alkaline hydrolysis of fats/oils (like palm oil) using NaOH/KOH to produce soap and glycerol.'},
    ],
    formulas: [
      {label: 'Fermentation', expression: 'C₆H₁₂O₆ --yeast--> 2C₂H₅OH + 2CO₂↑'},
      {label: 'Esterification', expression: 'RCOOH + R′OH ⇌ RCOOR′ + H₂O'},
    ],
    notes: [
      'Primary alkanols oxidize → alkanals → alkanoic acids (with acidified K₂Cr₂O₇, orange → green).',
      'Local Nigerian soap making uses palm oil boiled with caustic soda or potash from burnt cocoa pods.',
    ],
    workedExamples: [
      {
        problem: 'Name the ester formed from ethanol and ethanoic acid.',
        steps: ['Alcohol gives alkyl part (ethyl); acid gives -oate part (ethanoate).'],
        answer: 'Ethyl ethanoate',
      },
    ],
    diagram: {
      title: 'Functional Group Recognition',
      ascii: `Alkanol:       −OH      (ethanol)
Alkanoic acid: −COOH    (ethanoic acid)
Ester:         −COO−    (ethyl ethanoate)`,
      description: 'Identify the functional group first to predict chemical reactions.',
    },
    practiceQuestions: [
      {question: 'Name the gas released during fermentation of glucose.', answer: 'Carbon(IV) oxide (CO₂)', explanation: 'Yeast enzymes break glucose into ethanol and CO₂.'},
    ],
  },
  {
    id: 'ss3-chem-3',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'chemistry',
    order: 3,
    title: 'Giant Molecules: Carbohydrates, Proteins & Polymers',
    summary: 'Starch, cellulose, amino acids, peptide links, addition vs condensation polymers (polythene, nylon).',
    readMinutes: 10,
    definitions: [
      {term: 'Polymerization', meaning: 'Joining many small monomers into a giant macromolecule (polymer).'},
    ],
    formulas: [
      {label: 'Condensation Link', expression: 'Proteins/Nylon: amide link (−CONH−) | Starch: glycosidic link'},
    ],
    notes: [
      'Addition polymers (polythene, PVC) form with no small molecule lost. Condensation polymers (nylon, proteins, starch) eliminate water or HCl.',
      'Test for starch: iodine turns blue-black. Test for reducing sugars (glucose): Fehling’s/Benedict’s gives brick-red ppt.',
    ],
    workedExamples: [
      {
        problem: 'Distinguish glucose from sucrose in the laboratory.',
        steps: ['Warm with Fehling’s solution: glucose (reducing sugar) forms a brick-red precipitate; sucrose gives no change.'],
        answer: 'Fehling’s / Benedict’s test',
      },
    ],
    diagram: {
      title: 'Monomer to Polymer Chain',
      ascii: `  n(CH₂=CH₂)  ──heat/cat──►  (─CH₂─CH₂─)ₙ   (Polythene)`,
      description: 'Thousands of ethene units link end to end.',
    },
    practiceQuestions: [
      {question: 'Which reagent tests for starch?', answer: 'Iodine solution (turns blue-black)', explanation: 'Forms a blue-black complex with amylose.'},
    ],
  },
  // ===================== SS3 SECOND TERM =====================
  {
    id: 'ss3-chem-4',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 4,
    title: 'Metals & Their Compounds (Extraction)',
    summary: 'Activity series, extraction of Iron (blast furnace), Aluminium (Hall-Héroult), Sodium, and corrosion/rusting prevention.',
    readMinutes: 12,
    definitions: [
      {term: 'Galvanizing', meaning: 'Coating iron with a thin layer of zinc to prevent rusting (sacrificial protection).'},
    ],
    formulas: [
      {label: 'Blast Furnace Reduction', expression: 'Fe₂O₃ + 3CO → 2Fe + 3CO₂'},
      {label: 'Slag Formation', expression: 'CaO + SiO₂ → CaSiO₃'},
    ],
    notes: [
      'Very reactive metals (K, Na, Ca, Mg, Al) are extracted by ELECTROLYSIS of molten ores. Moderately reactive metals (Zn, Fe, Sn, Pb) are reduced using CARBON/CO.',
      'Rusting requires BOTH water and oxygen; salt accelerates it.',
    ],
    workedExamples: [
      {
        problem: 'Why is aluminium not extracted by heating Al₂O₃ with carbon?',
        steps: ['Aluminium is higher than carbon in the activity series; carbon cannot displace it.'],
        answer: 'Aluminium is more reactive than carbon.',
      },
    ],
    diagram: {
      title: 'Metal Extraction by Reactivity',
      ascii: `K  Na  Ca  Mg  Al  ──► Electrolysis
Zn  Fe  Pb  Cu     ──► Reduction with C / CO
Ag  Au             ──► Found native (free)`,
      description: 'Extraction method depends directly on where a metal sits in the electrochemical series.',
    },
    practiceQuestions: [
      {question: 'Name the two conditions essential for iron to rust.', answer: 'Oxygen and water (moisture)', explanation: 'Excluding either prevents rusting.'},
    ],
  },
  {
    id: 'ss3-chem-5',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 5,
    title: 'Electrochemical Cells & Electrode Potentials',
    summary: 'Daniell cell, salt bridge, standard electrode potentials E°, and predicting spontaneity.',
    readMinutes: 10,
    definitions: [
      {term: 'Salt Bridge', meaning: 'Completes the internal circuit and maintains electrical neutrality without mixing solutions.'},
    ],
    formulas: [
      {label: 'Cell e.m.f.', expression: 'E°_cell = E°_cathode − E°_anode'},
    ],
    notes: [
      'In a galvanic (Daniell) cell, zinc is the negative anode (oxidized) and copper is the positive cathode (reduced).',
    ],
    workedExamples: [
      {
        problem: 'Calculate E°_cell for Zn/Zn²⁺ (−0.76 V) coupled with Cu²⁺/Cu (+0.34 V).',
        steps: ['E°_cell = 0.34 − (−0.76) = +1.10 V.'],
        answer: '+1.10 V',
      },
    ],
    diagram: {
      title: 'Daniell Cell Overview',
      ascii: `  Zn | ZnSO₄  ══[salt bridge]══  CuSO₄ | Cu
  Anode (−)                          Cathode (+)
  e⁻ flows left ───────────────────► right`,
      description: 'Electrons travel externally from the more reactive metal (Zn) to the less reactive metal (Cu).',
    },
    practiceQuestions: [
      {question: 'What is the role of the salt bridge in a galvanic cell?', answer: 'Maintains electrical neutrality and completes the circuit.', explanation: 'Allows ions to migrate between half-cells.'},
    ],
  },
  {
    id: 'ss3-chem-6',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 6,
    title: 'Nuclear Chemistry & Radioactivity',
    summary: 'Nuclear stability, alpha/beta emission equations, isotopes in medicine/agriculture, and fission vs fusion.',
    readMinutes: 10,
    definitions: [
      {term: 'Nuclear Transmutation', meaning: 'Changing one element into another via radioactive decay or particle bombardment.'},
    ],
    formulas: [
      {label: 'Alpha Decay', expression: 'ᴬ_Z X → ᴬ⁻⁴_{Z−2} Y + ⁴₂He'},
      {label: 'Beta Decay', expression: 'ᴬ_Z X → ᴬ_{Z+1} Y + ⁰₋₁e'},
    ],
    notes: [
      'Balance BOTH mass numbers (top) and atomic numbers (bottom) on each side of a nuclear equation.',
      'Carbon-14 is used for archaeological dating; Cobalt-60 treats cancer tumors.',
    ],
    workedExamples: [
      {
        problem: 'Complete: ²³⁸₉₂U → ? + ⁴₂He.',
        steps: ['Top: 238 − 4 = 234. Bottom: 92 − 2 = 90 (Thorium, Th).'],
        answer: '²³⁴₉₀Th',
      },
    ],
    diagram: {
      title: 'Nuclear Conservation Rule',
      ascii: `  Σ(Mass numbers left)   =  Σ(Mass numbers right)
  Σ(Atomic numbers left) =  Σ(Atomic numbers right)`,
      description: 'Both nucleons and total charge remain conserved during every decay step.',
    },
    practiceQuestions: [
      {question: 'What happens to atomic number during beta decay?', answer: 'Increases by 1', explanation: 'A neutron turns into a proton + beta electron.'},
    ],
  },
  // ===================== SS3 THIRD TERM =====================
  {
    id: 'ss3-chem-7',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 7,
    title: 'Quantitative Chemical Calculations Review',
    summary: 'Empirical & molecular formulae, percentage composition, percentage yield, and purity.',
    readMinutes: 11,
    definitions: [
      {term: 'Empirical Formula', meaning: 'Simplest whole-number ratio of atoms of each element in a compound.'},
    ],
    formulas: [
      {label: '% Yield', expression: '(Actual yield / Theoretical yield) × 100%'},
      {label: '% Purity', expression: '(Mass of pure substance / Total impure sample) × 100%'},
    ],
    notes: [
      'To find empirical formula: divide each element’s % or mass by its atomic mass → divide all by the smallest result → round cleanly to whole numbers.',
    ],
    workedExamples: [
      {
        problem: 'A hydrocarbon has 80% C and 20% H (Mr = 30). Find its empirical and molecular formula.',
        steps: ['C: 80/12 = 6.67; H: 20/1 = 20.', 'Ratio C:H = 1:3 ⇒ Empirical = CH₃ (mass 15).', 'n = 30/15 = 2 ⇒ Molecular = C₂H₆.'],
        answer: 'EF: CH₃, MF: C₂H₆',
      },
    ],
    diagram: {
      title: 'Empirical → Molecular Formula Ladder',
      ascii: '% Mass ──÷ Ar──► Moles ──÷ smallest──► Ratio (EF) ──× n──► MF',
      description: 'n = Molar Mass (Mr) divided by Empirical Formula Mass.',
    },
    practiceQuestions: [
      {question: 'What is the % of oxygen in H₂O (H=1, O=16)?', answer: '88.9%', explanation: '(16/18) × 100 = 88.9%.'},
    ],
  },
  {
    id: 'ss3-chem-8',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 8,
    title: 'Chemical Industry & Environmental Chemistry',
    summary: 'Heavy vs fine chemicals, Nigerian chemical industries (cement, oil, fertilizers), air/water pollution, and green chemistry.',
    readMinutes: 10,
    definitions: [
      {term: 'Eutrophication', meaning: 'Excessive algal growth in water bodies caused by fertilizer/sewage runoff, depleting dissolved oxygen.'},
    ],
    formulas: [
      {label: 'Acid Rain Formation', expression: 'SO₂ + H₂O → H₂SO₃  (and NO₂ → HNO₃)'},
    ],
    notes: [
      'Heavy chemicals are produced in large tonnage cheaply (H₂SO₄, NaOH, NH₃, cement). Fine chemicals are produced in small pure quantities (drugs, dyes, cosmetics).',
    ],
    workedExamples: [
      {
        problem: 'Give two major greenhouse gases contributing to global warming.',
        steps: ['Carbon(IV) oxide (CO₂) from burning fossil fuels and methane (CH₄) from agriculture/waste.'],
        answer: 'CO₂ and CH₄',
      },
    ],
    diagram: {
      title: 'Industrial Raw Material Chain',
      ascii: `Limestone → Cement / Quicklime
Natural Gas → Urea Fertilizer / Electricity
Crude Oil → Fuels / Plastics / Petrochemicals`,
      description: 'Local Nigerian industries depend directly on abundant natural raw materials.',
    },
    practiceQuestions: [
      {question: 'Which gas mainly causes acid rain?', answer: 'Sulphur(IV) oxide (SO₂) / Nitrogen oxides', explanation: 'Dissolves in rainwater to form acids.'},
    ],
  },
  {
    id: 'ss3-chem-9',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 9,
    title: 'Benzene & Aromatic Compounds',
    summary: 'Structure of benzene (C₆H₆), delocalized π-ring, resonance stability, and electrophilic substitution.',
    readMinutes: 10,
    definitions: [
      {term: 'Aromatic Compound', meaning: 'Contains a planar ring of delocalized electrons, exemplified by benzene (C₆H₆).'},
    ],
    formulas: [
      {label: 'Benzene Ring', expression: 'C₆H₆  (6 C-C bonds of equal intermediate length)'},
    ],
    notes: [
      'Unlike alkenes, benzene does NOT decolorize bromine water easily — it prefers substitution over addition to preserve its stable aromatic ring.',
    ],
    workedExamples: [
      {
        problem: 'Why does benzene resist addition reactions compared to ethene?',
        steps: ['Delocalized electrons give extra resonance stability that addition would break.'],
        answer: 'Stability of the delocalized aromatic ring.',
      },
    ],
    diagram: {
      title: 'Benzene Hexagon with Delocalized Ring',
      ascii: `      ___
     / O \\
     \\___/`,
      description: 'The circle inside the hexagon represents six π-electrons shared equally around all six carbons.',
    },
    practiceQuestions: [
      {question: 'State the molecular formula of benzene.', answer: 'C₆H₆', explanation: 'Cyclic planar ring of six carbons and six hydrogens.'},
    ],
  },
];
