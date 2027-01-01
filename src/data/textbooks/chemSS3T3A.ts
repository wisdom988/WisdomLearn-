import type {LessonTopic} from '../../types';

export const CHEM_SS3_T3A_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-chem-7',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 17,
    title: 'Quantitative Chemical Calculations Review',
    summary:
      'Integrated WAEC/JAMB stoichiometry toolkit: mole bridge, limiting reagent, % yield & % purity, empirical vs molecular formula, ideal gas / molar volume, back-titration, and Faraday’s laws.',
    readMinutes: 20,
    notes: [],
    introduction:
      'More than one-third of all marks on WAEC Paper II and JAMB Chemistry come from stoichiometry calculations! Once you realize every single formula—mass, gas volume, molarity, Faraday’s coulombs, and empirical percentage—passes through ONE central hub called THE MOLE, seemingly hard multi-step problems collapse into simple 3-line arithmetic!',
    definitions: [
      {term: 'Mole (n)', meaning: 'SI amount of substance containing exactly 6.02 × 10²³ elementary particles (Avogadro’s constant, N_A).'},
      {term: 'Limiting Reagent', meaning: 'The reactant completely consumed FIRST in a chemical reaction, strictly capping the maximum quantity of product that can form.'},
      {term: 'Percentage Yield', meaning: '(Actual experimental yield ÷ Theoretical calculated yield) × 100%; always ≤ 100% due to side reactions, loss, or incomplete conversion.'},
      {term: 'Percentage Purity', meaning: '(Mass of pure active substance ÷ Total mass of impure sample) × 100%.'},
      {term: 'Empirical Formula', meaning: 'Simplest whole-number atomic ratio of elements in a compound (e.g., CH₂O for glucose C₆H₁₂O₆).'},
      {term: 'Molar Volume (V_m)', meaning: 'Volume occupied by 1 mole of ANY ideal gas: 22.4 dm³ at STP (273 K, 1 atm) and ~24.0 dm³ at RTP (298 K, 1 atm).'},
      {term: 'Back Titration', meaning: 'Indirect titration reacting an insoluble solid or volatile sample with a known excess of acid/base, then titrating the leftover excess to calculate the sample.'},
      {term: 'Water of Crystallization', meaning: 'Fixed stoichiometric moles of H₂O trapped inside hydrated crystal lattices (e.g., CuSO₄·5H₂O, Na₂CO₃·xH₂O), found by mass-loss heating or titration.'},
    ],
    formulas: [
      {label: 'Mole Hub Equations', expression: 'n = m/M = cV(dm³) = V_gas/22.4 = N/(6.02×10²³)', notes: 'Always convert cm³ to dm³ by dividing by 1,000!'},
      {label: 'Titration Equation', expression: 'CₐVₐ / C_bV_b = nₐ / n_b', notes: 'nₐ, n_b are balanced equation coefficients.'},
      {label: 'Faraday’s First Law', expression: 'm = (M × I × t) / (z × 96,500)', notes: 'I in amps, t in seconds, z = ion charge.'},
      {label: 'Ideal Gas Equation', expression: 'PV = nRT', notes: 'R = 0.0821 atm·dm³/(mol·K) or 8.314 J/(mol·K).'},
    ],
    sections: [
      {
        heading: 'The Five-Step Universal Stoichiometry Blueprint',
        paragraphs: [
          'Never jump straight from grams of reactant to grams of product! Follow this failsafe five-step sequence every single time:',
        ],
        bullets: [
          'Step 1: Write and BALANCE the chemical equation cleanly.',
          'Step 2: Convert the given quantity (mass, cm³ solution, gas volume, or coulombs Q = It) into MOLES (n).',
          'Step 3: If two reactants are given, divide each mole value by its equation coefficient—the SMALLEST result is the limiting reagent!',
          'Step 4: Multiply moles of limiting reagent by the stoichiometric mole ratio (desired ÷ given) to find target moles.',
          'Step 5: Convert target moles back into the requested unit (g, dm³, mol/dm³, or % purity/yield).',
        ],
      },
      {
        heading: 'Common Exam Traps to Dodge',
        paragraphs: [
          'Always double-check unit conversions before hitting your calculator: minutes → seconds (×60), cm³ → dm³ (÷1,000), °C → K (+273), kg → g (×1,000). Remember diatomic gases (H₂, O₂, N₂, Cl₂) have molar masses of 2, 32, 28, and 71 g/mol—NOT single-atom masses!',
          'When computing empirical formula ratios, NEVER round 1.5 up to 2 or 1.33 down to 1! Multiply ALL numbers by 2 (for .5) or 3 (for .33/.67) to reach clean whole integers.',
        ],
      },
    ],
    typesList: [
      {name: 'Limiting & Excess Problems', description: 'Compare n ÷ coefficient for both reactants.', example: 'Calculate leftover mass of excess reagent too.'},
      {name: 'Empirical → Molecular Formula', description: 'Find n = (Molar Mass) ÷ (Empirical Formula Mass).', example: 'CH₂O (30) → C₆H₁₂O₆ (180), n = 6.'},
      {name: 'Hydration (xH₂O) & % Purity', description: 'Compare mass lost on heating vs anhydrous salt.', example: 'Find x in Na₂CO₃·xH₂O.'},
    ],
    characteristics: [
      'A balanced equation shows ratios of MOLES (and gas volumes by Gay-Lussac’s law)—NEVER ratios of grams!',
      'In dilution calculations, moles stay constant: C₁V₁ = C₂V₂ (V in matching units on both sides).',
    ],
    advantages: [
      'The mole hub unifies solid, liquid, gas, solution, and electrolytic calculations under one repeatable habit.',
    ],
    disadvantages: [
      'One early rounding mistake or forgotten diatomic formula (e.g., O = 16 instead of O₂ = 32) cascades through the entire answer.',
    ],
    table: {
      title: 'Quick Conversion Cheat Sheet Around the Mole',
      headers: ['Starting Data', 'Formula to Find Moles (n)', 'Unit Warning'],
      rows: [
        ['Mass of pure solid/liquid (g)', 'n = m ÷ M', 'Use diatomic M for H₂, O₂, N₂, Cl₂'],
        ['Solution concentration & vol.', 'n = c × V', 'V MUST be in dm³ (cm³ ÷ 1,000)'],
        ['Gas volume at STP', 'n = V ÷ 22.4 dm³', 'At RTP use 24.0 dm³'],
        ['Gas P, V, T (non-STP)', 'n = PV ÷ (RT)', 'T MUST be in Kelvin (°C + 273)'],
        ['Electrolysis current & time', 'n(e⁻) = (I × t) ÷ 96,500', 't MUST be in seconds (min × 60)'],
        ['Number of particles', 'n = N ÷ (6.02 × 10²³)', 'Watch atoms vs molecules wording!'],
      ],
    },
    diagram: {
      title: 'The Central Mole Hub Diagram',
      ascii:
        '      Mass (g)                 Gas Volume (STP)\n' +
        '       |  ÷M                        |  ÷22.4 dm³\n' +
        '       v                            v\n' +
        '    [==========>  MOLES (n)  <==========] ---> ×(b/a) ---> Target Moles\n' +
        '       ^                            ^\n' +
        '       |  c×V(dm³)                  |  (I×t)/(z×96500)\n' +
        '    Solution Conc.              Electrolysis (Q)',
      description: 'Convert any given laboratory measurement straight into moles, cross the balanced-equation ratio bridge, and convert out to the target unit.',
    },
    workedExamples: [
      {
        problem: '10.0 g of impure limestone (CaCO₃) reacts with excess dilute HCl to give 1.792 dm³ of CO₂ at STP. Calculate the percentage purity of the limestone. (Ca=40, C=12, O=16, V_m=22.4 dm³).',
        steps: [
          'Equation: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂ (ratio CaCO₃ : CO₂ = 1 : 1).',
          'Moles CO₂ = 1.792 ÷ 22.4 = 0.080 mol.',
          'Moles pure CaCO₃ = 0.080 mol.',
          'Molar mass CaCO₃ = 40 + 12 + 48 = 100 g/mol → Mass pure = 0.080 × 100 = 8.0 g.',
          '% Purity = (8.0 ÷ 10.0) × 100% = 80.0%.',
        ],
        answer: '80.0% pure CaCO₃.',
      },
      {
        problem: 'A steady current of 2.0 A is passed through CuSO₄(aq) for 19 min 18 s. Calculate the mass of copper deposited on the cathode. (Cu = 64, F = 96,500 C/mol).',
        steps: [
          'Convert time to seconds: (19 × 60) + 18 = 1,140 + 18 = 1,158 s.',
          'Charge Q = I × t = 2.0 × 1,158 = 2,316 C.',
          'Moles of electrons = 2,316 ÷ 96,500 = 0.024 mol e⁻.',
          'Cu²⁺ + 2e⁻ → Cu (z = 2): moles Cu = 0.024 ÷ 2 = 0.012 mol.',
          'Mass Cu = 0.012 × 64 = 0.768 g.',
        ],
        answer: '0.768 g of copper.',
      },
    ],
    keyPoints: [
      'Everything routes through THE MOLE (n) — never use mass ratios straight from equations!',
      'Divide cm³ by 1,000 → dm³; add 273 to °C → K; multiply min by 60 → seconds.',
      'Limiting reagent gives the smallest (moles ÷ stoichiometric coefficient).',
      'Never round empirical ratios of .5 or .33—multiply all ratios by 2 or 3 instead.',
      '% Yield = (actual ÷ theoretical) × 100%; % Purity = (pure ÷ impure sample) × 100%.',
    ],
    topicSummary:
      'Routing mass, molarity, gas volume, particles, and electrolytic charge through the central mole hub—combined with careful unit conversion and limiting-reagent checks—solves virtually every quantitative problem across WAEC, NECO, and JAMB Chemistry.',
    practiceQuestions: [
      {question: 'Calculate the volume of 2.0 mol/dm³ H₂SO₄ needed to prepare 500 cm³ of 0.25 mol/dm³ H₂SO₄.', answer: 'C₁V₁ = C₂V₂ → V₁ = (0.25 × 500) ÷ 2.0 = 62.5 cm³ (diluted to 500 cm³ with distilled water).'},
      {question: 'What is the empirical formula of a compound containing 40.0% C, 6.7% H, and 53.3% O by mass? (C=12, H=1, O=16).', answer: 'C: 40/12 = 3.33; H: 6.7/1 = 6.7; O: 53.3/16 = 3.33. Divide by 3.33 → 1 : 2 : 1 → CH₂O.'},
      {question: '4.6 g of sodium reacts with excess water. What volume of H₂ gas is produced at STP? (Na = 23, V_m = 22.4 dm³).', answer: '2Na + 2H₂O → 2NaOH + H₂. n(Na) = 4.6/23 = 0.2 mol → n(H₂) = 0.1 mol → V = 0.1 × 22.4 = 2.24 dm³.'},
      {question: 'If 6.0 g of Mg ribbon (excess O₂) produces 8.5 g of MgO instead of theoretical 10.0 g, calculate % yield.', answer: '% Yield = (8.5 ÷ 10.0) × 100% = 85.0%.'},
      {question: 'Find x in CuSO₄·xH₂O if heating 25.0 g of blue crystals leaves 16.0 g of white anhydrous CuSO₄. (Cu=64, S=32, O=16, H=1).', answer: 'n(CuSO₄) = 16/160 = 0.10 mol; mass H₂O = 9.0 g → n(H₂O) = 9/18 = 0.50 mol. Ratio 0.50/0.10 = 5 → CuSO₄·5H₂O.'},
      {question: 'Why must temperature always be converted to Kelvin (K) in gas law calculations?', answer: 'Gas volume and pressure are directly proportional to absolute temperature starting from absolute zero (0 K = −273 °C), avoiding zero or negative ratios.'},
    ],
  },
  {
    id: 'ss3-chem-8',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 18,
    title: 'Chemical Industry & Environmental Chemistry',
    summary:
      'Fine vs heavy chemicals, raw-material siting factors (Nigeria examples), greenhouse effect, ozone depletion (CFCs), acid rain, eutrophication, water pollution, and green chemistry principles.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Modern chemistry feeds billions, cures infections, purifies drinking water, and builds cities—yet careless industrial waste turns rivers green, corrodes marble monuments, warms Earth’s climate, and punches holes in the protective ozone shield! This chapter pairs industrial economics with responsible green environmental chemistry.',
    definitions: [
      {term: 'Heavy Chemicals', meaning: 'Bulk essential chemicals manufactured in millions of tonnes cheaply at lower purity (e.g., H₂SO₄, NH₃, NaOH, Cl₂, CaCO₃, cement).'},
      {term: 'Fine Chemicals', meaning: 'High-purity, specialized chemicals produced in small quantities at high unit cost (e.g., pharmaceuticals, perfumes, lab reagents, dyes).'},
      {term: 'Biotechnology', meaning: 'Using living organisms or enzymes industrially to manufacture goods cleanly (e.g., yeast fermentation, biogas, antibiotics, insulin).'},
      {term: 'Greenhouse Effect', meaning: 'Natural trapping of outgoing infrared heat radiation by gases like CO₂, CH₄, and H₂O vapour; excess emissions cause global warming.'},
      {term: 'Acid Rain', meaning: 'Rainfall with pH < 5.6 formed when industrial SO₂ and NOₓ gases dissolve and oxidize in cloud water into H₂SO₄ and HNO₃.'},
      {term: 'Ozone Layer Depletion', meaning: 'Catalytic destruction of stratospheric O₃ (which shields Earth from harmful UV-B rays) by chlorine free radicals released from CFCs.'},
      {term: 'Eutrophication', meaning: 'Excessive algal bloom in lakes/rivers triggered by fertilizer/sewage nitrates & phosphates, followed by bacterial decay that strips O₂ and kills fish.'},
      {term: 'Biochemical Oxygen Demand (BOD)', meaning: 'Amount of dissolved oxygen consumed by microorganisms breaking down organic waste in water; HIGH BOD signals heavy pollution.'},
    ],
    formulas: [
      {label: 'Acid Rain Formation (SO₂)', expression: 'SO₂ + ½O₂ + H₂O → H₂SO₄(aq)', notes: 'Lowers rain pH below 5.6.'},
      {label: 'Ozone Destruction Cycle (CFC)', expression: 'Cl• + O₃ → ClO• + O₂;  ClO• + O• → Cl• + O₂', notes: 'One Cl• destroys ~100,000 O₃ molecules!'},
      {label: 'Catalytic Converter Action', expression: '2NO + 2CO → N₂ + 2CO₂', notes: 'Pt/Pd/Rh removes toxic NO & CO.'},
    ],
    sections: [
      {
        heading: 'Siting Chemical Industries & Nigerian Case Studies',
        paragraphs: [
          'Engineers weigh six practical factors before building a chemical factory: nearness to raw materials (cuts heavy transport costs!), reliable cheap power/fuel (e.g., natural gas or hydro), abundant clean water (cooling & solvent), skilled/unskilled labour, transport links (ports/rail/roads), and proximity to consumer markets.',
        ],
        bullets: [
          'Cement plants (Ewekoro, Obajana, Ashaka): sited straight on limestone quarries!',
          'Petrochemicals & fertilizers (Port Harcourt/Eleme, Warri, Indorama): near Niger Delta crude oil & natural gas pipelines.',
          'Tin smelting (Jos Plateau): beside cassiterite SnO₂ deposits.',
          'Chemical industry division: heavy chemicals (H₂SO₄, fertilizers, cement) vs fine chemicals (antibiotics, analytical reagents, cosmetics).',
        ],
      },
      {
        heading: 'Major Air & Water Pollution Threats and Green Fixes',
        paragraphs: [
          'Every environmental issue links a clear chemical cause to a practical solution: flue-gas desulphurization (scrubbing SO₂ with wet CaCO₃ slurry) stops acid rain; catalytic converters turn poisonous CO/NO into harmless CO₂/N₂; banning CFC aerosols (Montreal Protocol) lets the ozone shield recover gradually!',
          'In water systems, sewage treatment removes suspended solids, aerates organic waste to cut BOD, and chlorinates microbes—while precision fertilizer dosing prevents nitrate runoff and eutrophication.',
        ],
      },
    ],
    typesList: [
      {name: 'Atmospheric Pollutants', description: 'Gases & particulates altering air/climate.', example: 'CO₂/CH₄ (warming), SO₂/NO₂ (acid rain), CO (toxic), CFCs (ozone).'},
      {name: 'Water Pollutants', description: 'Nutrients, sewage, oil & heavy metals.', example: 'Nitrates/phosphates (eutrophication), Pb²⁺/Hg²⁺ (poisoning).'},
      {name: 'Solid / Land Waste', description: 'Non-biodegradable plastics & mining tailings.', example: 'Polythene drain blockage, cyanide/slag heaps.'},
    ],
    characteristics: [
      'Unpolluted rain is slightly acidic (~pH 5.6) naturally due to dissolved atmospheric CO₂ (H₂CO₃); acid rain drops to pH 3.0–4.5.',
      'Stratospheric ozone (O₃) is beneficial UV protection; ground-level tropospheric ozone is a harmful photochemical smog pollutant!',
      'High BOD means dirty, oxygen-starved water; low BOD means clean healthy water.',
    ],
    advantages: [
      'Chemical industries supply fertilizers preventing famine, medicines saving millions, clean plastics, cement, and purified water.',
      'Green chemistry redesigns reactions to reduce toxic solvents, energy use, and hazardous waste at the source.',
    ],
    disadvantages: [
      'Unregulated factories contaminate rivers with heavy metals, cause respiratory smog, destroy coral/forests via acid rain, and drive climate extremes.',
    ],
    table: {
      title: 'Major Environmental Pollutants, Effects & Control Measures',
      headers: ['Pollutant', 'Main Source', 'Primary Environmental Effect', 'Chemical / Policy Remedy'],
      rows: [
        ['CO₂ & CH₄', 'Fossil fuels, cattle, flares', 'Global warming / sea-level rise', 'Renewables, reforestation, stop flaring'],
        ['SO₂ & NOₓ', 'Coal plants, smelting, cars', 'Acid rain (corrodes stone, kills fish)', 'Limestone scrubbers & catalytic converters'],
        ['CFCs (Freons)', 'Old fridges, AC, aerosols', 'Stratospheric ozone depletion → UV skin cancer', 'Montreal Protocol → HFC/natural refrigerants'],
        ['NO₃⁻ / PO₄³⁻', 'Fertilizer runoff, detergents', 'Eutrophication → algal bloom → fish death', 'Phosphate-free soaps, buffer planting'],
        ['CO (carbon monoxide)', 'Incomplete combustion', 'Binds haemoglobin → fatal suffocation', 'Good ventilation, catalytic converters'],
      ],
    },
    diagram: {
      title: 'Chain of Eutrophication in a Polluted Lake',
      ascii:
        '   Fertilizer/Sewage Runoff (NO3-, PO4³-) --> Massive Algal Bloom (green mat)\n' +
        '                                                    |\n' +
        '                                                    v (blocks sunlight)\n' +
        '   Fish & Aquatic Life Die <-- O2 Depleted <-- Aerobic Bacteria Decay Dead Plants\n' +
        '   (Anaerobic, HIGH BOD!)',
      description: 'Excess nutrients spark runaway algae growth that shades submerged plants; bacterial decomposition of dying algae strips dissolved oxygen, suffocating fish.',
    },
    workedExamples: [
      {
        problem: 'Distinguish between "heavy chemicals" and "fine chemicals", giving two Nigerian-relevant examples of each.',
        steps: [
          'Compare scale of manufacture, purity level, and price per kilogram.',
          'Heavy chemicals: huge tonnage, lower industrial purity, low cost per kg (e.g., H₂SO₄, cement, NaOH, NH₃).',
          'Fine chemicals: small batch volume, ultra-high purity, high cost per kg (e.g., paracetamol/antibiotics, analytical lab reagents, perfumes).',
        ],
        answer: 'Heavy: bulk cheap essentials (H₂SO₄, cement/NH₃). Fine: small-batch high-purity specialties (pharmaceuticals, perfumes/reagents).',
      },
    ],
    keyPoints: [
      'Heavy chemicals = high tonnage, cheap (H₂SO₄, NH₃, NaOH); Fine chemicals = small volume, pure, costly (drugs, dyes).',
      'Clean rain is pH ~5.6; acid rain (SO₂/NOₓ) has pH < 5.6.',
      'One chlorine radical from CFCs destroys thousands of UV-blocking O₃ molecules.',
      'High BOD = heavy organic water pollution; eutrophication strips dissolved oxygen.',
      'Siting factors: raw materials, power, water, transport, labour, and market.',
    ],
    topicSummary:
      'Sustainable chemical industry pairs smart raw-material siting with clean engineering—scrubbing SO₂/NOₓ, phasing out CFCs, cutting eutrophication, monitoring BOD, and advancing green chemistry to protect both economy and ecosystem.',
    practiceQuestions: [
      {question: 'State four major economic factors considered when siting a cement or fertilizer factory.', answer: 'Proximity to raw materials, reliable energy/fuel source, abundant water supply, transport network (plus labour and nearby market).'},
      {question: 'Why is natural unpolluted rainwater slightly acidic (pH ~5.6), and which industrial gases drive it lower into acid rain?', answer: 'Atmospheric CO₂ dissolves forming weak carbonic acid (H₂CO₃). Industrial SO₂ and NOₓ form strong H₂SO₄ and HNO₃, lowering pH below 5.6.'},
      {question: 'Explain why CFCs remain dangerous to the ozone layer for decades after release.', answer: 'They are ultra-stable near ground level and drift up into the stratosphere, where UV light splits out Cl• free radicals that catalytically destroy ~100,000 O₃ molecules each.'},
      {question: 'What does a VERY HIGH BOD reading tell an environmental scientist about a river sample?', answer: 'It indicates heavy organic/sewage pollution—microbes are rapidly consuming dissolved oxygen, putting fish and aquatic life at risk of suffocation.'},
      {question: 'Write a balanced chemical equation showing how a car’s catalytic converter neutralizes NO and CO gases.', answer: '2NO(g) + 2CO(g) → N₂(g) + 2CO₂(g) (over Pt/Pd/Rh catalyst).'},
      {question: 'Explain why the same gas—ozone (O₃)—is called a "shield" high in the atmosphere yet a "pollutant" at street level.', answer: 'Stratospheric ozone absorbs harmful UV-B solar radiation; ground-level ozone irritates human lungs, damages crops, and drives photochemical smog.'},
    ],
  },
  {
    id: 'ss3-chem-9',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 19,
    title: 'Benzene & Aromatic Compounds',
    summary:
      'Key aromatic derivatives (toluene, phenol, aniline/phenylamine, benzoic acid, nitrobenzene), ring-activation & ortho/para vs meta directing effects, side-chain oxidation, azo dyes, and medicinal chemistry.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Attach ONE simple functional group to a flat benzene ring and you unlock a treasure chest of everyday chemistry: add –OH to get antiseptic phenol; add –CH₃ to get solvent toluene (and TNT!); add –COOH to get food-preservative benzoic acid; add –NH₂ to get aniline textile dyes; tweak a ring acid and you invent ASPIRIN!',
    definitions: [
      {term: 'Methylbenzene (Toluene)', meaning: 'Benzene with one –CH₃ group (C₆H₅CH₃); safer aromatic solvent whose side chain oxidizes easily to benzoic acid.'},
      {term: 'Phenol (C₆H₅OH)', meaning: 'An aromatic compound where an –OH group bonds directly to the benzene ring; weakly acidic and strongly activates the ring toward substitution.'},
      {term: 'Phenylamine (Aniline)', meaning: 'Aromatic primary amine (C₆H₅NH₂) formed by reducing nitrobenzene with Sn + conc. HCl; key precursor of azo dyes.'},
      {term: 'Benzoic Acid (C₆H₅COOH)', meaning: 'White crystalline aromatic carboxylic acid (sodium benzoate preserves soft drinks) formed by vigorous oxidation of alkylbenzenes.'},
      {term: 'Activating (Ortho/Para) Group', meaning: 'Electron-donating substituent (e.g., –OH, –NH₂, –CH₃) that speeds up electrophilic substitution and directs new groups to positions 2 and 4.'},
      {term: 'Deactivating (Meta) Group', meaning: 'Electron-withdrawing substituent (e.g., –NO₂, –COOH, –CHO) that slows ring attack and directs new groups mainly to position 3 (meta).'},
      {term: 'Diazonium Salt', meaning: 'Unstable cold-kept intermediate (C₆H₅N₂⁺Cl⁻, <5 °C) formed from aniline + HNO₂/HCl, coupled with phenol to synthesize bright azo dyes.'},
      {term: 'Azo Linkage (–N=N–)', meaning: 'Conjugated double-nitrogen bridge joining two benzene rings to absorb visible light and create vibrant synthetic textile dyes.'},
    ],
    formulas: [
      {label: 'Nitrobenzene Reduction', expression: 'C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O', notes: 'Tin (Sn) + conc. HCl, heat, then NaOH.'},
      {label: 'Phenol + Bromine Water', expression: 'C₆H₅OH + 3Br₂(aq) → C₆H₂Br₃OH↓ + 3HBr', notes: 'Instant white ppt (2,4,6-tribromophenol)!'},
      {label: 'Side-Chain Oxidation', expression: 'C₆H₅CH₃ + 3[O] → C₆H₅COOH + H₂O', notes: 'Hot alkaline KMnO₄, then acidify.'},
    ],
    sections: [
      {
        heading: 'How Substituents Transform the Benzene Ring',
        paragraphs: [
          'Compare pure benzene vs phenol with bromine water! Benzene ignores cold Br₂(aq) completely and needs a FeBr₃ catalyst; phenol INSTANTLY decolourizes Br₂(aq) forming a chunky WHITE precipitate of 2,4,6-tribromophenol with NO catalyst needed! Why? Oxygen’s lone pairs donate electron density straight into the π-ring, dramatically activating positions 2, 4, and 6!',
          'Similarly, phenol is a WEAK acid (reacts with NaOH and Na, turning blue litmus slightly red—unlike neutral ethanol!) because delocalizing the negative charge of the phenoxide ion (C₆H₅O⁻) over the ring stabilizes it. Yet phenol is TOO weak to fizz with Na₂CO₃ (unlike benzoic acid!).',
        ],
        bullets: [
          'Acidity ranking: Benzoic acid (fizzes w/ Na₂CO₃) > Phenol (dissolves in NaOH only) > Ethanol (neutral; reacts only with Na metal!).',
          'Basicity ranking: Ethylamine (CH₃CH₂NH₂) > NH₃ > Aniline (C₆H₅NH₂, weaker base because N lone pair delocalizes into benzene ring!).',
        ],
      },
      {
        heading: 'Important Derivatives & Dye Synthesis',
        paragraphs: [
          'Nitrating toluene (methylbenzene) with hot fuming HNO₃/H₂SO₄ yields the famous high explosive TNT (2,4,6-trinitrotoluene). Treating cold aniline (< 5 °C) with NaNO₂ + HCl yields benzenediazonium chloride; coupling that with alkaline phenol precipitates bright yellow/orange azo dye!',
          'Salicylic acid + ethanoic anhydride synthesizes aspirin (acetylsalicylic acid)—one of medicine’s most important painkillers and blood-clot preventers.',
        ],
      },
    ],
    typesList: [
      {name: 'Ortho/Para Directors (2, 4)', description: 'Electron-donating activators (except halogens, which deactivate slightly yet still direct o/p).', example: '–OH, –NH₂, –CH₃, –OCH₃.'},
      {name: 'Meta Directors (3)', description: 'Electron-withdrawing deactivators.', example: '–NO₂, –COOH, –CHO, –CN, –SO₃H.'},
    ],
    characteristics: [
      'Even a tiny ring substituent completely alters acid/base strength via electron delocalization.',
      'Diazonium coupling MUST be kept cold (0–5 °C) or the salt decomposes releasing N₂ gas and forming phenol.',
      'Aniline turns brown slowly in air due to surface oxidation; FeCl₃ gives a violet colour test with phenol!',
    ],
    advantages: [
      'Aromatic derivatives power modern healthcare (aspirin, paracetamol), food safety (sodium benzoate), antiseptics, and brilliant colourfast azo dyes.',
    ],
    disadvantages: [
      'Phenol causes severe chemical burns; aniline vapour is toxic (interferes with blood oxygen transport); some historical azo dyes are restricted carcinogens.',
    ],
    table: {
      title: 'Quick Comparison of Common Aromatic Derivatives',
      headers: ['Compound', 'Formula', 'Diagnostic Test', 'Litmus / Acid-Base'],
      rows: [
        ['Toluene', 'C₆H₅CH₃', 'Hot KMnO₄ → white benzoic acid', 'Neutral'],
        ['Phenol', 'C₆H₅OH', 'Br₂(aq) → white ppt; FeCl₃ → violet', 'Very weak acid (NaOH only)'],
        ['Aniline', 'C₆H₅NH₂', 'Cold NaNO₂/HCl + phenol → orange azo dye', 'Weak base'],
        ['Benzoic Acid', 'C₆H₅COOH', 'Brisk CO₂ fizz with Na₂CO₃', 'Weak acid (stronger than phenol)'],
      ],
    },
    diagram: {
      title: 'Ring Positions (Ortho, Meta, Para) Relative to Group X',
      ascii:
        '            X  (pos 1)\n' +
        '            |\n' +
        '         /-----\\\n' +
        '  (6) o-|       |-o (2)    ortho (2,6) & para (4):  -OH, -NH2, -CH3\n' +
        '  (5) m-|   O   |-m (3)    meta (3,5):              -NO2, -COOH, -CHO\n' +
        '         \\-----/\n' +
        '            |\n' +
        '            p  (pos 4)',
      description: 'Electron-donating substituents activate the ring and steer new electrophiles to ortho (2,6) and para (4) carbons; electron-withdrawing groups steer to meta (3,5).',
    },
    workedExamples: [
      {
        problem: 'Explain chemically how you would separate and identify a mixture of phenol, benzoic acid, and toluene in the laboratory.',
        steps: [
          'Shake with aqueous NaHCO₃: ONLY benzoic acid (strongest acid) dissolves as sodium benzoate (fizzes CO₂!). Recover it by acidifying the aqueous layer.',
          'Shake remaining organic layer with aqueous NaOH: phenol dissolves as sodium phenoxide (verify with FeCl₃ → violet!). Recover by acidifying.',
          'Toluene stays unchanged in the neutral organic layer (verify by oxidizing with hot KMnO₄ → benzoic acid).',
        ],
        answer: 'Sequential acid–base extraction: NaHCO₃ pulls out benzoic acid; NaOH pulls out phenol; toluene remains neutral.',
      },
    ],
    keyPoints: [
      'Acidity: Benzoic acid > Phenol > Ethanol. Basicity: Alkylamine > NH₃ > Aniline.',
      'Phenol gives an instant white ppt (2,4,6-tribromophenol) with Br₂(aq) and a violet colour with FeCl₃.',
      '–OH, –NH₂, –CH₃ are ortho/para activating directors; –NO₂, –COOH are meta deactivating directors.',
      'Keep diazotization reactions at 0–5 °C to prevent N₂ loss before coupling into bright azo dyes.',
      'Sodium benzoate preserves soft drinks; TNT is 2,4,6-trinitrotoluene.',
    ],
    topicSummary:
      'Attaching functional groups to benzene tunes acidity, basicity, reactivity, and directing orientation—connecting aromatic chemistry directly to antiseptics, food preservatives, medicines like aspirin, explosives, and vibrant azo dyes.',
    practiceQuestions: [
      {question: 'Compare the reaction of bromine water with pure benzene versus aqueous phenol.', answer: 'Pure benzene shows no reaction with cold Br₂(aq) without a FeBr₃ catalyst; phenol reacts instantly giving a white precipitate of 2,4,6-tribromophenol.'},
      {question: 'Explain why phenol is more acidic than ethanol, yet weaker than benzoic acid.', answer: 'In phenoxide (C₆H₅O⁻), the negative charge delocalizes partially into the aromatic ring (more stable than ethoxide), though less strongly than across two oxygens in benzoate (C₆H₅COO⁻).'},
      {question: 'State the reagents and temperature needed to convert aniline into a diazonium salt.', answer: 'Sodium trioxonitrate(III) (NaNO₂) + dilute/conc. HCl (generating HNO₂ in situ), cooled to 0–5 °C.'},
      {question: 'Classify –CH₃, –OH, –NO₂, and –COOH as either ortho/para directors or meta directors.', answer: 'Ortho/para: –CH₃, –OH. Meta: –NO₂, –COOH.'},
      {question: 'Why is phenylamine (aniline) a weaker base than ethylamine (CH₃CH₂NH₂)?', answer: 'The lone pair on aniline’s nitrogen overlaps and delocalizes into the benzene π-ring, making it less available to accept a proton (H⁺).'},
      {question: 'Name one commercial use each for benzoic acid (or its salt), phenol, and TNT.', answer: 'Sodium benzoate: food/drink preservative; phenol: antiseptics/Bakelite plastics; TNT: mining/industrial explosive.'},
    ],
  },
  {
    id: 'ss3-chemistry-t3-s1',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 20,
    title: 'WAEC Titration Practical Mastery',
    summary:
      'Burette & pipette handling, meniscus reading, rinsing rules, concordant titre table design, choosing indicators (methyl orange vs phenolphthalein), error minimization, and full worked WAEC Paper III titration calculation.',
    readMinutes: 19,
    notes: [],
    introduction:
      'WAEC Paper III Chemistry Practical is the EASIEST "free A" in science—IF you know exact titration technique, rinsing etiquette, indicator choice, significant-figure rules, and concordant averaging! Losing marks to a missing unit or an un-rinsed burette is totally avoidable once you master this practical playbook.',
    definitions: [
      {term: 'Concordant Titres', meaning: 'At least two rough-excluded burette readings that agree within ±0.20 cm³ (ideally ±0.10 cm³), averaged to find the exact titre volume.'},
      {term: 'End Point', meaning: 'Exact moment during titration when the chosen indicator produces its permanent sharp colour change (e.g., yellow → orange for methyl orange).'},
      {term: 'Equivalence Point', meaning: 'Stoichiometric point where chemically equivalent moles of acid and base have completely neutralized each other.'},
      {term: 'Meniscus', meaning: 'Curved surface of liquid inside a glass tube; read the BOTTOM of the curve at EYE LEVEL for colourless/pale liquids to prevent parallax error.'},
      {term: 'Standard Solution', meaning: 'A solution of precisely known molar concentration (commonly prepared in a volumetric flask from a primary standard like anhydrous Na₂CO₃).'},
      {term: 'Primary Standard', meaning: 'A pure, non-hygroscopic, stable solid with high molar mass (e.g., anhydrous Na₂CO₃ or oxalic acid) weighed directly to make exact solutions.'},
      {term: 'Back-Titration', meaning: 'Adding known excess standard reagent to a sample, then titrating the remaining unreacted excess against a second standard solution.'},
      {term: 'Parallax Error', meaning: 'Incorrect burette/pipette reading caused by viewing the meniscus from above or below eye level instead of horizontally.'},
    ],
    formulas: [
      {label: 'Average Titre Rule', expression: 'V_avg = (Titre 1 + Titre 2 [+ Titre 3]) / n', notes: 'Exclude the rough titre unless it matches closely!'},
      {label: 'Volumetric Equation', expression: 'CₐVₐ / C_bV_b = nₐ / n_b', notes: 'Keep Vₐ and V_b both in cm³ (units cancel!).'},
      {label: 'Mass Concentration', expression: 'Conc (g/dm³) = Molarity (mol/dm³) × Molar Mass (g/mol)', notes: 'Always quote answers to 3 significant figures!'},
    ],
    sections: [
      {
        heading: 'Golden Glassware Rinsing & Practical Technique Rules',
        paragraphs: [
          'WAEC examiners ALWAYS test whether you know what to rinse each piece of glassware with—getting the conical flask wrong ruins your entire experiment!',
        ],
        bullets: [
          'Burette: rinse with distilled water, THEN rinse with the ACID/TITRANT going inside it! Clamp vertically, remove the funnel before reading, fill to a clear mark, ensure NO air bubble hides below the tap.',
          'Pipette (25.0 cm³ or 20.0 cm³): rinse with distilled water, THEN rinse with the BASE/ALIQUOT going inside it! Touch tip gently to flask wall—NEVER blow out the tiny drop remaining in the tip (calibrated to stay!).',
          'Conical flask: rinse with DISTILLED WATER ONLY! NEVER rinse with the base/aliquot, otherwise extra unmeasured moles contaminate the titration!',
          'White tile underneath the conical flask makes the first faint end-point colour change unmistakable!',
        ],
      },
      {
        heading: 'Choosing the Exact Right Indicator',
        paragraphs: [
          'Always match the indicator’s pH transition range to the steep jump on the titration curve:',
        ],
        bullets: [
          'Strong Acid + Strong Base (HCl + NaOH): EITHER methyl orange OR phenolphthalein works cleanly!',
          'Strong Acid + Weak Base (HCl + Na₂CO₃ or NH₃): USE METHYL ORANGE (changes yellow → faint orange/pink around pH 3.1–4.4)!',
          'Weak Acid + Strong Base (CH₃COOH / oxalic acid + NaOH): USE PHENOLPHTHALEIN (changes colourless → faint permanent pink around pH 8.3–10.0)!',
          'Weak Acid + Weak Base: NO suitable simple indicator (use a pH meter!).',
          'Note: Add ONLY 2–3 drops of indicator—indicators are weak acids/bases themselves and excess drops shift the titre!',
        ],
      },
    ],
    typesList: [
      {name: 'Acid–Base Titration', description: 'Neutralization (methyl orange / phenolphthalein).', example: 'HCl vs Na₂CO₃ (1 mol Na₂CO₃ : 2 mol HCl!).'},
      {name: 'Redox Titration (KMnO₄)', description: 'Self-indicating (purple → faint permanent pink); NO indicator needed!', example: 'KMnO₄ vs acidified FeSO₄ or oxalic acid (warm to 60 °C).'},
      {name: 'Iodometric Titration', description: 'Uses fresh starch indicator near end point (blue-black → colourless).', example: 'I₂ vs Na₂S₂O₃ (sodium thiosulphate).'},
    ],
    characteristics: [
      'Always record ALL burette readings to EXACTLY TWO DECIMAL PLACES ending in .00 or .05 (e.g., 24.30 cm³, NOT 24.3 cm³)!',
      'KMnO₄ is dark purple—read the TOP (upper meniscus) carefully because the bottom is invisible.',
      'Why is NaOH NOT a primary standard? Because NaOH pellets are deliquescent (absorb moisture) and absorb CO₂ from the air forming Na₂CO₃!',
    ],
    advantages: [
      'Achieving ±0.10 cm³ concordance with clean 2-decimal tables virtually guarantees full practical marks on WAEC Paper III.',
    ],
    disadvantages: [
      'Omitting units, writing 1 decimal place (23.4 instead of 23.40), forgetting to remove the funnel, or leaving an air bubble costs heavy penalty marks.',
    ],
    table: {
      title: 'WAEC Standard Burette Table Format (Correct 2 Decimal Places)',
      headers: ['Reading (cm³)', 'Rough', '1st Titre', '2nd Titre', '3rd Titre'],
      rows: [
        ['Final burette reading', '24.60', '24.10', '48.15', '24.05'],
        ['Initial burette reading', '0.00', '0.00', '24.10', '0.00'],
        ['Volume of A used (cm³)', '24.60', '24.10', '24.05', '24.05'],
      ],
    },
    diagram: {
      title: 'Proper Eye-Level Titration Setup',
      ascii:
        '      [ Burette ] <--- fill, remove funnel, zero air bubbles!\n' +
        '          |  |  <--- Eye level at BOTTOM of meniscus\n' +
        '          |  |\n' +
        '          +--o (tap)\n' +
        '           .\n' +
        '         /   \\   Conical flask (rinsed w/ distilled H2O ONLY)\n' +
        '        / ~ ~ \\  (swirl continuously; wash walls w/ distilled H2O)\n' +
        '       ========\n' +
        '      [White Tile]',
      description: 'Swirl constantly while adding drops near end point, wash splashing droplets gently down inner flask walls with distilled water (adds zero extra moles!), and read the bottom meniscus horizontally.',
    },
    workedExamples: [
      {
        problem: 'Solution A contains 0.100 mol/dm³ HCl. Solution B contains 10.6 g/dm³ of impure Na₂CO₃. Using the concordant titres above (V_avg = 24.07 cm³) with 25.0 cm³ of B, find: (a) molarity of pure Na₂CO₃, (b) % purity of B. (Na=23, C=12, O=16).',
        steps: [
          'Equation: 2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂ (nₐ = 2, n_b = 1).',
          'Check average of concordant 1st, 2nd, 3rd: (24.10 + 24.05 + 24.05) ÷ 3 = 72.20 ÷ 3 = 24.07 cm³.',
          'Apply CₐVₐ / C_bV_b = 2/1 → (0.100 × 24.07) ÷ (C_b × 25.0) = 2.',
          'C_b = (0.100 × 24.07) ÷ (2 × 25.0) = 0.0481 mol/dm³.',
          'Mass conc. of pure Na₂CO₃ = 0.0481 × 106 = 5.10 g/dm³ → % purity = (5.10 ÷ 10.6) × 100% = 48.1%.',
        ],
        answer: '(a) 0.0481 mol/dm³; (b) 48.1% pure Na₂CO₃.',
      },
    ],
    keyPoints: [
      'Rinse burette with titrant, pipette with base, conical flask with DISTILLED WATER ONLY!',
      'Record ALL burette readings to 2 decimal places (.00 or .05) and average concordant titres (±0.20 cm³).',
      'Strong acid + weak base → methyl orange. Weak acid + strong base → phenolphthalein. KMnO₄ → self-indicator.',
      'Washing splashed drops inside the conical flask with distilled water does NOT change the titre!',
      'Present final calculations clearly to 3 significant figures with exact units (mol/dm³, g/dm³, %).',
    ],
    topicSummary:
      'Disciplined glassware rinsing, exact indicator selection, parallax-free two-decimal burette tables, concordant averaging, and 3-significant-figure stoichiometry turn WAEC Titration Practicals into guaranteed high-scoring marks.',
    practiceQuestions: [
      {question: 'State what liquid should be used for the final rinse of (a) burette, (b) pipette, and (c) conical flask.', answer: '(a) Acid/titrant; (b) Base/aliquot; (c) Distilled water only.'},
      {question: 'Which indicator is best for titrating ethanoic acid against NaOH, and what is the end-point colour change?', answer: 'Phenolphthalein: colourless to faint permanent pink (adding NaOH to acid).'},
      {question: 'Why does washing the inner wall of the conical flask with a squirt of distilled water during titration NOT affect the final answer?', answer: 'Adding distilled water dilutes the solution slightly without adding or removing any moles of acid or base.'},
      {question: 'Why must you NEVER blow out the tiny drop remaining at the tip of a calibrated glass pipette?', answer: 'The pipette is calibrated specifically to deliver 25.0 cm³ while retaining that small capillary drop.'},
      {question: 'Explain why solid NaOH pellets cannot be used directly as a primary standard.', answer: 'NaOH is deliquescent (absorbs water vapour) and reacts rapidly with atmospheric CO₂ to form Na₂CO₃, so its true mass cannot be weighed accurately.'},
      {question: 'Why is NO separate indicator needed when titrating acidified Fe²⁺ with KMnO₄?', answer: 'KMnO₄ is self-indicating: purple MnO₄⁻ turns colourless Mn²⁺ until the first single excess drop turns the flask faint permanent pink.'},
    ],
  },
];
