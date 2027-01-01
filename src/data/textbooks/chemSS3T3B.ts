import type {LessonTopic} from '../../types';

export const CHEM_SS3_T3B_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-chemistry-t3-s2',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 21,
    title: 'WAEC Salt Analysis Practicals',
    summary:
      'Complete WAEC qualitative analysis table mastery: preliminary heating & flame tests, systematic cation tests (NaOH & NH₃ drop/excess), anion tests (CO₃²⁻, SO₄²⁻, Cl⁻, Br⁻, I⁻, NO₃⁻), gas confirmations, and inference wording.',
    readMinutes: 20,
    notes: [],
    introduction:
      'WAEC Qualitative Salt Analysis reads like detective work! You drop three little reagents into a mystery salt solution, watch a white gelatinous precipitate vanish or turn deep royal blue, sniff a pungent gas turning damp red litmus blue—and name the EXACT cations, anions, and chemical compound with 100% certainty!',
    definitions: [
      {term: 'Qualitative Analysis', meaning: 'Laboratory identification of the chemical ions (cations, anions) and gases present in an unknown sample without measuring exact quantities.'},
      {term: 'Precipitate (ppt)', meaning: 'An insoluble solid formed when two clear aqueous solutions react together—noted by colour, texture (gelatinous, chalky, curdy), and solubility in excess reagent.'},
      {term: 'Confirmatory Test', meaning: 'A specific secondary reagent reaction that cleanly separates two ions that gave similar preliminary results (e.g., K₃[Fe(CN)₆], Pb(NO₃)₂, or boiling).'},
      {term: 'Brown Ring Test', meaning: 'Confirmatory test for NO₃⁻: add freshly prepared FeSO₄(aq) to sample, then gently slant-pour conc. H₂SO₄ down the tube wall → brown ring forms at the acid junction!'},
      {term: 'Effervescence', meaning: 'Vigorous bubbling caused by rapid release of a gas from a liquid solution (e.g., CO₂ from carbonates + dilute acid).'},
      {term: 'Gelatinous Precipitate', meaning: 'Jelly-like translucent precipitate typical of metal hydroxides like Al(OH)₃, Zn(OH)₂, and Fe(OH)₃.'},
      {term: 'Amphoteric Distinction', meaning: 'Using excess NH₃(aq) to separate Zn²⁺ (soluble!) from Al³⁺ and Pb²⁺ (insoluble!), after all three dissolved in excess NaOH(aq).'},
      {term: 'Inference', meaning: 'Logical chemical conclusion stated strictly from observed evidence (e.g., "Gas is CO₂ from CO₃²⁻" — NOT "I think it is white").'},
    ],
    formulas: [
      {label: 'Ammonium Gas Confirmation', expression: 'NH₄⁺ + OH⁻ → NH₃↑ + H₂O (warm)', notes: 'Pungent; turns damp red litmus blue!'},
      {label: 'Sulphate Test', expression: 'Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)↓ (white)', notes: 'Insoluble in dil. HCl / dil. HNO₃!'},
      {label: 'Halide Silver Tests', expression: 'Ag⁺ + X⁻ → AgX(s)↓', notes: 'Cl⁻ white, Br⁻ cream, I⁻ yellow.'},
    ],
    sections: [
      {
        heading: 'Cation Flowchart: NaOH(aq) vs NH₃(aq) (Drops & Excess)',
        paragraphs: [
          'Always test BOTH in drops AND in excess, recording exact precipitate colour and whether it dissolves! That 2-reagent grid solves 95% of all WAEC cation unknowns immediately:',
        ],
        bullets: [
          'White ppt soluble in excess NaOH → Al³⁺, Zn²⁺, or Pb²⁺ (ZAP!). Now check excess NH₃: ONLY Zn²⁺ dissolves in excess NH₃! To separate Al³⁺ vs Pb²⁺: add dil. HCl or KI — Pb²⁺ gives white PbCl₂ (soluble hot!) or bright YELLOW PbI₂ ppt; Al³⁺ gives NO ppt!',
          'White chalky ppt INSOLUBLE in excess NaOH → Ca²⁺ (no ppt or faint turbidity with NH₃!).',
          'NO ppt with cold NaOH, BUT warming yields pungent gas turning red litmus blue (and dense white fumes with conc. HCl!) → NH₄⁺!',
          'Pale blue ppt insoluble in excess NaOH → Cu²⁺. In excess NH₃ → dissolves to DEEP ROYAL-BLUE solution [Cu(NH₃)₄]²⁺!',
          'Dirty green ppt insoluble in both → Fe²⁺ (darkens brown on top in air!). Reddish-brown gelatinous ppt insoluble in both → Fe³⁺!',
        ],
      },
      {
        heading: 'Anion & Gas Confirmation Rules (Never Skip the Acid!)',
        paragraphs: [
          'Why MUST you add dilute HCl (or HNO₃) during BaCl₂ sulphate testing? Because BaCO₃ and BaSO₃ are ALSO white precipitates! Adding dil. HCl dissolves BaCO₃ (fizzing CO₂) and BaSO₃ (pungent SO₂), leaving ONLY true BaSO₄ completely insoluble!',
          'Similarly, ALWAYS acidify with dilute HNO₃ before adding AgNO₃ for halides (never acidify with HCl, or you accidentally add fake Cl⁻ ions!).',
        ],
        bullets: [
          'SO₄²⁻: BaCl₂(aq) + dil. HCl → white ppt insoluble in excess acid.',
          'SO₃²⁻: BaCl₂(aq) → white ppt soluble in dil. HCl releasing SO₂ (turns acidified K₂Cr₂O₇ orange → green!).',
          'CO₃²⁻: dil. acid → brisk CO₂ fizzing turning limewater milky (clears with excess CO₂!).',
          'Cl⁻ / Br⁻ / I⁻: dil. HNO₃ + AgNO₃ → Cl⁻ white curdy (dissolves in NH₃), Br⁻ cream, I⁻ yellow (insoluble in NH₃).',
          'NO₃⁻: Brown ring test (fresh FeSO₄ + conc. H₂SO₄ slant-poured down wall) OR warm with NaOH + Al/Devarda’s foil → NH₃↑!',
        ],
      },
    ],
    typesList: [
      {name: 'Coloured Transition Cations', description: 'Spot instantly by solid/solution colour.', example: 'Cu²⁺ (blue), Fe²⁺ (pale green), Fe³⁺ (yellow-brown).'},
      {name: 'ZAP Amphoteric Trio', description: 'All white ppt soluble in excess NaOH.', example: 'Zn²⁺ (soluble in excess NH₃), Pb²⁺ (yellow w/ KI), Al³⁺ (no KI ppt).'},
      {name: 'Acidic/Redox Gases', description: 'Always test with DAMP litmus paper!', example: 'HCl (dense white fumes w/ NH₃), Cl₂ (bleaches litmus), SO₂ (orange K₂Cr₂O₇ → green).'},
    ],
    characteristics: [
      'WAEC marking deducts marks if you forget the word "DAMP" when testing gases with litmus paper ("damp red litmus turns blue").',
      'Always report "Observation" separately from "Inference" — e.g., never write "CO₂ gas evolved" in the Observation column; write "Colourless odourless gas with brisk effervescence turned limewater milky"!',
      'Using fresh FeSO₄ is vital in the brown ring test because aged FeSO₄ oxidizes to yellow Fe³⁺ and fails.',
    ],
    advantages: [
      'Systematic side-by-side NaOH/NH₃ + acid/BaCl₂/AgNO₃ testing identifies any unknown inorganic salt in under 10 minutes.',
    ],
    disadvantages: [
      'Adding HCl before AgNO₃ introduces false chloride ions; skipping acid in the BaCl₂ test confuses CO₃²⁻/SO₃²⁻ with SO₄²⁻.',
    ],
    table: {
      title: 'Quick WAEC Cation Master Matrix (NaOH vs NH₃)',
      headers: ['Cation', 'NaOH (drops → excess)', 'NH₃ (drops → excess)', 'Confirmatory Test'],
      rows: [
        ['Zn²⁺', 'White ppt → dissolves', 'White ppt → dissolves', 'Soluble in BOTH excesses!'],
        ['Pb²⁺', 'White ppt → dissolves', 'White ppt → insoluble', 'KI(aq) → bright yellow PbI₂ ppt'],
        ['Al³⁺', 'White ppt → dissolves', 'White ppt → insoluble', 'KI(aq) → no ppt (confirms Al³⁺)'],
        ['Ca²⁺', 'White ppt → insoluble', 'No ppt / very faint', 'Brick-red flame test'],
        ['Cu²⁺', 'Pale blue → insoluble', 'Pale blue → deep blue soln', 'Deep royal-blue [Cu(NH₃)₄]²⁺'],
        ['Fe²⁺', 'Dirty green → insoluble', 'Dirty green → insoluble', 'Turns brown on standing in air'],
        ['Fe³⁺', 'Red-brown → insoluble', 'Red-brown → insoluble', 'KSCN → blood-red colour!'],
        ['NH₄⁺', 'No ppt; warm → NH₃↑', '—', 'Damp red litmus → blue; HCl white fumes'],
      ],
    },
    diagram: {
      title: 'Decision Tree for White Precipitates Soluble in Excess NaOH',
      ascii:
        '     Unknown + NaOH (excess) -> White ppt DISSOLVES  ==>  { Zn2+, Al3+, Pb2+ }\n' +
        '                                       |\n' +
        '                         Add excess NH3(aq):\n' +
        '                         ├─ DISSOLVES ------------------> Zn2+ (confirmed!)\n' +
        '                         └─ INSOLUBLE -> Add KI(aq):\n' +
        '                              ├─ Bright YELLOW ppt -----> Pb2+ (PbI2)\n' +
        '                              └─ No yellow ppt ---------> Al3+ (confirmed!)',
      description: 'Three crisp sequential reagents (excess NaOH → excess NH₃ → KI) unambiguously separate zinc, lead(II), and aluminium ions every single time.',
    },
    workedExamples: [
      {
        problem: 'A pale-green solid S dissolves in water giving solution S. (i) S + NaOH(aq) gave a dirty-green ppt insoluble in excess. (ii) S + dil. HCl + BaCl₂(aq) gave a white ppt insoluble in excess acid. Identify salt S and write the ionic equation for test (ii).',
        steps: [
          'Dirty-green ppt insoluble in excess NaOH confirms Iron(II) ion, Fe²⁺.',
          'White ppt with BaCl₂ insoluble in dil. HCl confirms Trioxosulphate(VI) / sulphate ion, SO₄²⁻.',
          'Combine cation + anion → Iron(II) tetraoxosulphate(VI), FeSO₄.',
        ],
        answer: 'S = FeSO₄. Ionic equation: Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s).',
      },
    ],
    keyPoints: [
      'Observation = what you SEE/SMELL (colour, fizz, ppt); Inference = what ion/gas it PROVES.',
      'Always use DAMP litmus paper and FRESH FeSO₄ for the nitrate brown ring test.',
      'Never acidify AgNO₃ with HCl; always acidify with dil. HNO₃!',
      'Excess NH₃ separates Zn²⁺ (soluble) from Al³⁺ & Pb²⁺; KI separates Pb²⁺ (yellow ppt) from Al³⁺.',
      'KSCN turns Fe³⁺ blood-red; limewater milky = CO₂; orange K₂Cr₂O₇ → green = SO₂.',
    ],
    topicSummary:
      'Disciplined observation-vs-inference recording, systematic NaOH/NH₃ cation grids, and acidified anion confirmatory tests give you complete mastery over WAEC and NECO Salt Analysis practical exams.',
    practiceQuestions: [
      {question: 'How do you distinguish chemically between Al³⁺ and Pb²⁺ in aqueous solution?', answer: 'Add aqueous potassium iodide (KI) (or dil. HCl): Pb²⁺ gives a bright yellow precipitate of PbI₂ (or white PbCl₂ dissolving when heated); Al³⁺ gives no precipitate.'},
      {question: 'Why must you acidify with dilute HNO₃ rather than dilute HCl before testing for chloride ions with AgNO₃?', answer: 'HCl already contains Cl⁻ ions, which would produce a false white AgCl precipitate even if the sample had no chloride.'},
      {question: 'Describe the brown ring confirmatory test for NO₃⁻ ions.', answer: 'Add freshly prepared FeSO₄ solution to the salt solution, then carefully pour concentrated H₂SO₄ down the inner side of the tilted tube; a brown ring forms at the junction.'},
      {question: 'State the colour change observed when SO₂ gas is bubbled through acidified K₂Cr₂O₇ solution.', answer: 'Orange to green.'},
      {question: 'State what happens when NH₄Cl is warmed with NaOH solution and how the gas is confirmed.', answer: 'Pungent ammonia (NH₃) gas evolves; turns damp red litmus paper blue and gives dense white fumes (NH₄Cl) with concentrated HCl vapour.'},
      {question: 'Why is the white precipitate formed from BaCl₂(aq) + unknown tested with dilute HCl?', answer: 'To confirm SO₄²⁻: BaSO₄ remains insoluble in dil. HCl, whereas BaCO₃ and BaSO₃ dissolve with gas effervescence.'},
    ],
  },
  {
    id: 'ss3-chemistry-t3-s3',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 22,
    title: 'Organic Synthesis Pathways Review',
    summary:
      'Master map linking alkanes, alkenes, alkynes, haloalkanes, alkanols, alkanals, alkanoic acids, esters, amides, benzene, and polymers with exact reagents, catalysts, and temperatures.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Think of organic chemistry as a city subway map! Instead of memorizing 50 isolated equations, ONE connected synthesis flowchart shows how to travel seamlessly from ethene → ethanol → ethanoic acid → ethyl ethanoate, or from ethane → bromoethane → ethanol → ethene → polythene—in two or three effortless stops!',
    definitions: [
      {term: 'Synthesis Route', meaning: 'A planned sequence of step-by-step chemical reactions converting an available starting compound into a desired target molecule.'},
      {term: 'Functional Group Interconversion', meaning: 'Transforming one functional group directly into another (e.g., –OH oxidized to –COOH) without changing the carbon skeleton length.'},
      {term: 'Dehydration', meaning: 'Eliminating a water molecule from an alkanol (using excess conc. H₂SO₄ at 170–180 °C) to produce an alkene.'},
      {term: 'Hydrogenation', meaning: 'Adding H₂ across a C=C or C≡C bond (using Ni or Pt catalyst, ~150 °C) to form a saturated alkane.'},
      {term: 'Hydration', meaning: 'Adding H₂O (steam) across an alkene double bond (H₃PO₄ catalyst, 300 °C, 60 atm) to synthesize an alkanol.'},
      {term: 'Saponification', meaning: 'Alkaline hydrolysis of an ester or fat/oil using hot NaOH(aq) to produce soap (sodium alkanoate) and alcohol/glycerol.'},
      {term: 'Refluxing', meaning: 'Heating a volatile organic reaction flask continuously underneath a vertical water-cooled condenser so vapours condense back without escaping.'},
      {term: 'Distillation (During Oxidation)', meaning: 'Distilling off a volatile alkanal (ethanal) as soon as it forms to prevent further oxidation into an alkanoic acid.'},
    ],
    formulas: [
      {label: 'Alkane → Haloalkane', expression: 'C₂H₆ + Cl₂ → C₂H₅Cl + HCl', notes: 'UV light (free-radical substitution).'},
      {label: 'Alkene → Alkanol', expression: 'C₂H₄ + H₂O → C₂H₅OH', notes: 'H₃PO₄, 300 °C, 60 atm.'},
      {label: 'Alkanol → Alkene', expression: 'C₂H₅OH → C₂H₄ + H₂O', notes: 'Excess conc. H₂SO₄, 170–180 °C.'},
      {label: 'Alkanol → Alkanoic Acid', expression: 'C₂H₅OH + 2[O] → CH₃COOH + H₂O', notes: 'Acidified K₂Cr₂O₇, reflux.'},
    ],
    sections: [
      {
        heading: 'The Core C₂ Organic Hub (Most-Tested WAEC Route)',
        paragraphs: [
          'Nearly every synthesis question revolves around the 2-carbon hub centred on ETHENE (C₂H₄) and ETHANOL (C₂H₅OH). Learn the exact arrow reagents forward AND backward:',
        ],
        bullets: [
          'Ethane (C₂H₆) + Cl₂ (UV) → Chloroethane (C₂H₅Cl) + aq. NaOH (warm) → Ethanol (C₂H₅OH).',
          'Ethene (C₂H₄) + H₂ (Ni, 150 °C) → Ethane; + Br₂ → 1,2-dibromoethane; + H₂O (H₃PO₄) → Ethanol; + n units → Polythene.',
          'Ethanol (C₂H₅OH): excess conc. H₂SO₄ (170 °C) → Ethene; (140 °C, excess ethanol!) → Ethoxyethane (ether!); acidified K₂Cr₂O₇ (distil) → Ethanal; (reflux) → Ethanoic acid.',
          'Ethanoic acid (CH₃COOH) + Ethanol (conc. H₂SO₄, warm) ⇌ Ethyl ethanoate (CH₃COOC₂H₅) + H₂O.',
        ],
      },
      {
        heading: 'Special Temperature & Solvent Switch Traps!',
        paragraphs: [
          'Examiners LOVE testing pairs where changing just ONE condition flips the product completely:',
        ],
        bullets: [
          'Ethanol + conc. H₂SO₄: at 170–180 °C (excess acid) → ETHENE (elimination); at 140 °C (excess ethanol) → ETHOXYETHANE (ether)!',
          'Ethanol + K₂Cr₂O₇/H⁺: immediate DISTILLATION → ethanal; continuous REFLUX → ethanoic acid!',
          'Chloroethane + NaOH: AQUEOUS NaOH (warm) → ethanol (substitution); ALCOHOLIC/ethanolic NaOH (hot) → ethene (elimination)!',
          'Benzene + Cl₂: FeCl₃ catalyst (dark) → chlorobenzene (substitution); UV sunlight (no catalyst) → C₆H₆Cl₆ (addition)!',
        ],
      },
    ],
    typesList: [
      {name: 'Addition Routes', description: 'Open C=C or C≡C bonds.', example: 'C₂H₄ → C₂H₆, C₂H₅OH, C₂H₄Br₂, polythene.'},
      {name: 'Elimination / Dehydration Routes', description: 'Re-create C=C double bonds.', example: 'C₂H₅OH → C₂H₄ (conc. H₂SO₄, 170 °C).'},
      {name: 'Oxidation / Esterification Routes', description: 'Tune oxygen functional groups.', example: '1° Alkanol → Alkanal → Acid → Ester.'},
    ],
    characteristics: [
      'Notice the carbon count stays unchanged unless you add a chain via Friedel–Crafts alkylation, esterification, polymerization, or cyanide extension.',
      'Always state BOTH reagent AND condition (catalyst/temp/solvent) for full synthesis marks!',
    ],
    advantages: [
      'Visualizing one unified map lets you trace unfamiliar multi-step exam conversions calmly in seconds.',
    ],
    disadvantages: [
      'Writing "K₂Cr₂O₇" without "acidified (H⁺)" or writing "NaOH" without specifying "aqueous vs ethanolic" loses crucial exam marks.',
    ],
    table: {
      title: 'Condition-Switch Pairs Examiners Love to Test',
      headers: ['Reactants', 'Condition A → Product A', 'Condition B → Product B'],
      rows: [
        ['C₂H₅OH + conc. H₂SO₄', '170–180 °C (excess acid) → Ethene', '140 °C (excess ethanol) → Ether (C₂H₅OC₂H₅)'],
        ['C₂H₅OH + K₂Cr₂O₇/H⁺', 'Distil immediately → Ethanal', 'Reflux continuously → Ethanoic acid'],
        ['C₂H₅Br + NaOH', 'Aqueous NaOH → Ethanol', 'Ethanolic NaOH (hot) → Ethene'],
        ['C₆H₆ + Cl₂', 'FeCl₃ (dark) → Chlorobenzene', 'UV sunlight → C₆H₆Cl₆ (BHC)'],
        ['C₆H₆ + HNO₃', '50–55 °C → Nitrobenzene', '> 60 °C → Dinitrobenzene'],
      ],
    },
    diagram: {
      title: 'Unified Organic Synthesis Subway Map (C₂ + Aromatic)',
      ascii:
        '                     H2/Ni,150°C\n' +
        '   C2H2 (Ethyne)  --------------->  C2H4 (Ethene)  ------> Polythene\n' +
        '                                     |   ^   \\\n' +
        '                       H2O/H3PO4     v   |    \\--- Br2 --> C2H4Br2\n' +
        '                    (300°C,60atm)  C2H5OH (Ethanol) <--aq.NaOH-- C2H5Cl\n' +
        '                                     |   (170°C H2SO4)\n' +
        '                        K2Cr2O7/H+   v  reflux\n' +
        '                     CH3CHO  --->  CH3COOH  + C2H5OH <==> CH3COOC2H5\n' +
        '                     (distil)      (Acid)                 (Ester)',
      description: 'Ethene and ethanol act as the central interchange connecting alkynes, alkanes, haloalkanes, aldehydes, carboxylic acids, esters, and plastics.',
    },
    workedExamples: [
      {
        problem: 'Design a 3-step laboratory route to convert ethene (C₂H₄) into ethyl ethanoate (CH₃COOC₂H₅), naming reagents and conditions for every step.',
        steps: [
          'Step 1 (Hydration): C₂H₄ + H₂O(steam) → C₂H₅OH (H₃PO₄ catalyst, 300 °C, 60 atm).',
          'Step 2 (Oxidation of half the ethanol): C₂H₅OH + 2[O] → CH₃COOH + H₂O (warm acidified K₂Cr₂O₇ under reflux).',
          'Step 3 (Esterification): react the remaining C₂H₅OH with CH₃COOH + few drops conc. H₂SO₄ (warm) → CH₃COOC₂H₅ + H₂O.',
        ],
        answer: 'Ethene → (steam/H₃PO₄) Ethanol → (split: half refluxed w/ K₂Cr₂O₇/H⁺ → Ethanoic acid) → combine + conc. H₂SO₄, warm → Ethyl ethanoate.',
      },
    ],
    keyPoints: [
      'Always write BOTH reagent AND reaction condition (catalyst, temperature, solvent, reflux/distil).',
      '170 °C gives ethene; 140 °C gives ether (C₂H₅OH + conc. H₂SO₄).',
      'Aqueous NaOH substitutes (→ alcohol); ethanolic NaOH eliminates (→ alkene).',
      'Distil for ethanal; reflux for ethanoic acid.',
      'Acid hydrolysis reverses esterification; hot NaOH gives saponification (soap + alcohol).',
    ],
    topicSummary:
      'Viewing organic chemistry as one connected map—anchored by ethene, ethanol, and benzene—turns seemingly endless functional-group conversions and condition-switch traps into crisp, logical multi-step synthesis routes.',
    practiceQuestions: [
      {question: 'State the reagent and conditions to convert ethanol directly to (a) ethene, and (b) ethanoic acid.', answer: '(a) Excess concentrated H₂SO₄ at 170–180 °C. (b) Acidified K₂Cr₂O₇ (or KMnO₄) heated under reflux.'},
      {question: 'Give the difference in organic product when bromoethane is boiled with aqueous NaOH versus ethanolic NaOH.', answer: 'Aqueous NaOH gives ethanol (substitution). Ethanolic NaOH gives ethene (elimination).'},
      {question: 'Why is a vertical reflux condenser used when oxidizing ethanol to ethanoic acid, instead of distillation?', answer: 'Reflux returns evaporating ethanol and intermediate ethanal straight back into the flask until oxidation completes all the way to ethanoic acid.'},
      {question: 'Outline a 2-step route to make polythene starting from ethanol.', answer: 'Step 1: Dehydrate ethanol with excess conc. H₂SO₄ at 170 °C → ethene. Step 2: Addition-polymerize ethene under high pressure/temp or Ziegler–Natta catalyst → polythene.'},
      {question: 'What reagent and condition convert ethyne into ethane in one or two stages?', answer: 'Hydrogen gas (H₂) over nickel (Ni) catalyst at ~150 °C (via ethene intermediate to ethane).'},
      {question: 'Name the product of warming butyl ethanoate with aqueous NaOH.', answer: 'Sodium ethanoate (CH₃COONa) and butan-1-ol (C₄H₉OH).'},
    ],
  },
  {
    id: 'ss3-chemistry-t3-s4',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 23,
    title: 'WAEC Chemistry Paper I & II Mock',
    summary:
      'High-yield timed mock revision across atomic structure, bonding, gas laws, redox, electrolysis, equilibrium, energetics, metals, non-metals, and organic chemistry—with complete worked solutions.',
    readMinutes: 20,
    notes: [],
    introduction:
      'Rehearsing under real exam pressure turns nervous guessing into calm, automatic points! This curated WAEC Paper I (Objectives) & Paper II (Structured Theory) mock set targets the exact highest-frequency concepts, traps, and multi-mark essay questions appearing year after year.',
    definitions: [
      {term: 'Isotopes', meaning: 'Atoms of the same element sharing equal atomic number (protons) but different mass numbers (neutrons), e.g., ³⁵Cl and ³⁷Cl.'},
      {term: 'Relative Atomic Mass (Aᵣ)', meaning: 'Weighted average mass of an element’s isotopes compared to 1/12th the mass of one Carbon-12 atom.'},
      {term: 'Allotropy', meaning: 'Existence of the same element in two or more physical forms within the same state (e.g., diamond/graphite/fullerenes; rhombic/monoclinic sulphur).'},
      {term: 'Dative (Coordinate) Bond', meaning: 'A covalent bond in which BOTH shared electrons are donated by the SAME atom (e.g., NH₄⁺, H₃O⁺, CO, complex ions).'},
      {term: 'Le Chatelier’s Principle', meaning: 'If an external stress (temp, pressure, conc.) disturbs a system in dynamic equilibrium, the equilibrium shifts to oppose and counteract that change.'},
      {term: 'Standard Enthalpy of Neutralization', meaning: 'Heat released when 1 mole of H₂O forms from reacting an acid and alkali (always ≈ −57.3 kJ/mol for strong acids + strong bases!).'},
      {term: 'Saponification', meaning: 'Alkaline hydrolysis of fats/oils (triglycerides) with hot NaOH/KOH producing soap (fatty-acid salt) and glycerol.'},
      {term: 'Buffering Action', meaning: 'Resistance to significant pH changes when small amounts of acid or alkali are added (weak acid + its salt, e.g., CH₃COOH/CH₃COONa).'},
    ],
    formulas: [
      {label: 'Combined Gas Law', expression: 'P₁V₁ / T₁ = P₂V₂ / T₂', notes: 'Always convert T to Kelvin!'},
      {label: 'Isotopic Aᵣ Formula', expression: 'Aᵣ = Σ (% abundance × isotope mass) / 100', notes: 'e.g., Cl = 35.5.'},
      {label: 'Heat Change Equation', expression: 'Q = m × c × ΔT', notes: 'ΔH = −Q / moles (kJ/mol).'},
    ],
    sections: [
      {
        heading: 'Exam-Day Strategy: How to Hit 80%+ on WAEC Paper I & II',
        paragraphs: [
          'WAEC marks precision, structure, and unit discipline—not rambling paragraphs! Use these battle-tested habits inside the exam hall:',
        ],
        bullets: [
          'State laws cleanly using key phrases (e.g., Boyle’s law: "at constant temperature, volume of a fixed mass of gas is inversely proportional to pressure").',
          'ALWAYS balance chemical equations WITH state symbols (s), (l), (g), (aq) when asked—and check both atom count AND net ionic charge!',
          'Never skip working steps in Paper II calculations: even if the final arithmetic slips, method marks earn 70–80% of the question!',
          'Read negative words twice in Paper I objectives: "EXCEPT", "NOT", "LEAST", "INCORRECT".',
        ],
      },
      {
        heading: 'High-Frequency Theory Questions Rapid Checklist',
        paragraphs: [
          'Double-check these classic repeated WAEC essay themes before walking into the hall:',
        ],
        bullets: [
          'Explain why H₂O is a liquid at room temperature while H₂S is a gas (intermolecular H-bonding in H₂O!).',
          'Explain why graphite conducts electricity while diamond does not (1 delocalized π-electron per sp² carbon vs rigid tetrahedral sp³!).',
          'Explain why ΔH_neutralization of weak acid + strong base is LESS exothermic than −57.3 kJ/mol (some heat is absorbed to ionize the weak acid!).',
          'Explain why NH₃/HCl fountain experiments work (extreme water solubility creates partial vacuum!).',
          'Compare permanent hardness (CaSO₄/MgSO₄ — removed by Na₂CO₃ or ion exchange) vs temporary hardness (Ca(HCO₃)₂ — removed by boiling!).',
        ],
      },
    ],
    typesList: [
      {name: 'Paper I (Objective, 50 Qs)', description: '50 minutes; tests broad recall + fast arithmetic.', example: 'Eliminate 2 wrong distractors immediately.'},
      {name: 'Paper II (Essay/Theory)', description: '2 hours; compulsory Q1 + choose 3 of 4 long questions.', example: 'Show equations, diagrams, units & clear headings.'},
      {name: 'Paper III (Practical)', description: 'Titration + Salt analysis + general practical questions.', example: '2 d.p. burette table + Observation/Inference.'},
    ],
    characteristics: [
      'A classic WAEC Paper II question weaves 3 topics together (e.g., stoichiometry + gas law + redox balancing).',
      'Clear labelled pencil diagrams (Blast Furnace, Daniell cell, lab gas setups) collect easy marks fast.',
    ],
    advantages: [
      'Practising full mock items builds speed, eliminates careless sign/unit errors, and exposes weak chapters before exam day.',
    ],
    disadvantages: [
      'Cramming final answers without checking units or balancing equations costs huge avoidable mark losses.',
    ],
    table: {
      title: 'Top 6 Classic WAEC Chemistry Theory Explanations',
      headers: ['Exam Question', 'Core Scientific Reason', 'Key Keyword to Write'],
      rows: [
        ['H₂O liquid vs H₂S gas', 'Strong intermolecular H-bonds in H₂O', 'Hydrogen bonding'],
        ['Graphite conducts, diamond doesn’t', 'Delocalized π-e⁻ between flat carbon layers', 'Mobile/delocalized electrons'],
        ['Temp. hardness removed by boiling', 'Ca(HCO₃)₂ decomposes to insoluble CaCO₃', 'Thermal decomposition'],
        ['SO₂ bleaches temporarily vs Cl₂ permanently', 'SO₂ reduces dye; Cl₂ oxidizes dye', 'Reduction vs Oxidation'],
        ['NH₃ fountain experiment', 'Extreme solubility causes pressure drop', 'Partial vacuum'],
        ['Weak acid ΔH_neut < 57.3 kJ/mol', 'Energy spent ionizing undissociated acid', 'Ionization energy absorbed'],
      ],
    },
    diagram: {
      title: 'Mock Exam Time Budget (Paper II: 120 Minutes)',
      ascii:
        '   [ 0–10 min ]  Read ALL questions, pick strongest 3 optional Qs\n' +
        '   [10–40 min ]  Compulsory Question 1 (short rapid marks!)\n' +
        '   [40–105 min]  3 chosen Essay Questions (~21 min each)\n' +
        '   [105–120 min] Audit equations, units, sig figs & missed parts!',
      description: 'Dedicated read-through and final 15-minute audit consistently rescue 8–12 careless marks per exam paper.',
    },
    workedExamples: [
      {
        problem: 'MOCK Q (Calculations): Naturally occurring chlorine consists of 75% ³⁵Cl and 25% ³⁷Cl. (a) Calculate Aᵣ of Cl. (b) A gas occupies 400 cm³ at 27 °C and 760 mmHg; find its volume at 127 °C and 1,520 mmHg.',
        steps: [
          '(a) Aᵣ = [(75 × 35) + (25 × 37)] ÷ 100 = (2,625 + 925) ÷ 100 = 3,550 ÷ 100 = 35.5.',
          '(b) Convert T to K: T₁ = 27 + 273 = 300 K; T₂ = 127 + 273 = 400 K.',
          'P₁V₁/T₁ = P₂V₂/T₂ → V₂ = (P₁V₁T₂) ÷ (P₂T₁) = (760 × 400 × 400) ÷ (1,520 × 300).',
          'Simplify: 760/1,520 = ½ → V₂ = (400 × 400) ÷ (2 × 300) = 160,000 ÷ 600 = 266.7 cm³.',
        ],
        answer: '(a) Aᵣ = 35.5; (b) V₂ = 266.7 cm³.',
      },
    ],
    keyPoints: [
      'Always convert °C → K, cm³ → dm³, minutes → seconds before substituting formulas.',
      'Balance both atoms AND electrical charges in half-equations and ionic equations.',
      'Spot bleaching contrast: Cl₂ bleaches permanently (oxidation); SO₂ bleaches temporarily (reduction).',
      'Show every formula and substitution step to secure partial method marks.',
      'Read Paper I negatives ("EXCEPT", "NOT", "FALSE") twice before shading!',
    ],
    topicSummary:
      'Targeted mock rehearsal combines rapid concept recall, crisp textbook keywords, balanced equations, disciplined unit checks, and strict exam timing to unlock top WAEC Paper I, II, and III scores.',
    practiceQuestions: [
      {question: 'State the type of chemical bonds present inside solid ammonium chloride (NH₄Cl).', answer: 'Three types: covalent (N–H), dative/coordinate (H₃N→H⁺), and ionic (NH₄⁺ Cl⁻).'},
      {question: 'Why does SO₂ bleach a wet rose flower only temporarily whereas chlorine bleaches it permanently?', answer: 'SO₂ bleaches by reduction (oxygen in air slowly re-oxidizes the dye back); Cl₂ forms HClO which bleaches permanently by oxidation.'},
      {question: 'Write balanced equations explaining how boiling removes temporary hard water.', answer: 'Ca(HCO₃)₂(aq) → CaCO₃(s)↓ + H₂O(l) + CO₂(g) (precipitates out Ca²⁺ ions as limescale).'},
      {question: 'Name the drying agent used for NH₃ gas and explain why conc. H₂SO₄ CANNOT be used.', answer: 'Quicklime (CaO). Conc. H₂SO₄ is an acid and reacts chemically with alkaline NH₃ forming (NH₄)₂SO₄.'},
      {question: 'Calculate the pH of 0.005 mol/dm³ H₂SO₄ (assume complete dissociation).', answer: 'H₂SO₄ → 2H⁺ + SO₄²⁻ → [H⁺] = 2 × 0.005 = 0.01 = 10⁻² mol/dm³ → pH = −log₁₀(10⁻²) = 2.0.'},
      {question: 'Explain why ethanoic acid (CH₃COOH) is weaker than hydrochloric acid (HCl) of equal molarity.', answer: 'HCl ionizes completely (100%) in water producing high [H⁺]; CH₃COOH ionizes only partially (<1%), yielding far fewer H⁺ ions.'},
    ],
  },
  {
    id: 'ss3-chemistry-t3-s5',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 24,
    title: 'JAMB Chemistry Rapid Revision',
    summary:
      'Ultra-fast UTME CBT drills: separation techniques, gas diffusion (Graham’s law), colligative/solubility rules, shapes of molecules (VSEPR), IUPAC naming shortcuts, periodic exceptions, and rapid mental math.',
    readMinutes: 19,
    notes: [],
    introduction:
      'In JAMB UTME Chemistry, you have less than 60 seconds per question—NO calculator headaches, just sharp concepts, lightning shortcuts, and zero panic! This final SS3 rapid-revision sprint packs the 10 most-repeated JAMB question patterns with instant mental-math tricks so you blaze straight past every trap.',
    definitions: [
      {term: 'Graham’s Law of Diffusion', meaning: 'At constant T and P, the rate of diffusion of a gas is inversely proportional to the square root of its molar mass or vapour density: r₁/r₂ = √(M₂/M₁).'},
      {term: 'Vapour Density (VD)', meaning: 'Ratio of mass of a gas volume to an equal volume of hydrogen gas at same T and P; Molar Mass M = 2 × VD!'},
      {term: 'Hybridization', meaning: 'Mixing atomic orbitals to form identical bond orbitals: sp³ (tetrahedral 109.5°, alkanes), sp² (trigonal planar 120°, alkenes), sp (linear 180°, alkynes).'},
      {term: 'VSEPR Shape Rule', meaning: 'Valence-shell electron pairs repel to maximize separation: CH₄ tetrahedral (109.5°), NH₃ pyramidal (107°), H₂O bent/V-shaped (104.5°), CO₂ linear (180°).'},
      {term: 'Sublimation', meaning: 'Direct phase change from solid to gas without passing through liquid (e.g., iodine, dry ice CO₂, camphor, naphthalene, NH₄Cl).'},
      {term: 'Separating Funnel', meaning: 'Separates two IMMISCIBLE liquids of different densities (e.g., petrol + water, palm oil + water).'},
      {term: 'Efflorescence vs Hygroscopy', meaning: 'Efflorescent loses water of crystallization to air (Na₂CO₃·10H₂O); hygroscopic absorbs moisture without dissolving (conc. H₂SO₄, CuO); deliquescent dissolves into liquid (NaOH, CaCl₂).'},
      {term: 'Faraday Shortcut', meaning: '1 Faraday (96,500 C) ALWAYS deposits 1 mole of monovalent ion (Ag⁺, Na⁺), ½ mole of divalent (Cu²⁺, Zn²⁺), or ⅓ mole of trivalent (Al³⁺)!'},
    ],
    formulas: [
      {label: 'Molar Mass ↔ Vapour Density', expression: 'M = 2 × VD', notes: 'Guaranteed 1 free UTME mark almost every year!'},
      {label: 'Graham’s Diffusion Shortcut', expression: 'r₁ / r₂ = t₂ / t₁ = √(M₂ / M₁)', notes: 'Lighter gas diffuses FASTER (shorter time!).'},
      {label: 'Ion Electrons Check', expression: 'pH + pOH = 14 (at 25 °C)', notes: 'Fast base pH calculation!'},
    ],
    sections: [
      {
        heading: 'Top 6 Instant JAMB UTME Elimination Shortcuts',
        paragraphs: [
          'Use these quick mental rules to solve 80% of UTME Chemistry in under 20 seconds each:',
        ],
        bullets: [
          '1. Separation picks: miscible liquids (ethanol + water) → fractional distillation; immiscible (oil + water) → separating funnel; dyes/ink → chromatography; iodine + NaCl → sublimation; salt from sea water → evaporation/crystallization (if heat-sensitive like CuSO₄·5H₂O!).',
          '2. Gas collection picks: lighter than air (H₂, NH₃) → upward delivery; heavier than air (CO₂, Cl₂, SO₂, HCl) → downward delivery; insoluble in water (H₂, O₂, CH₄, N₂, C₂H₄) → over water!',
          '3. Oxidation number speed check: free elements = 0; H = +1 (except metal hydrides −1); O = −2 (except peroxides −1 like H₂O₂, OF₂ +2); neutral molecule sum = 0.',
          '4. Faraday 1-second trick: to deposit 1 mole of Al → 3 F; 1 mole of Cu → 2 F; 1 mole of Ag → 1 F; 1 mole of H₂ (2H⁺ + 2e⁻) → 2 F; 1 mole of O₂ (4OH⁻) → 4 F!',
          '5. Molecular shapes: BF₃ (trigonal planar, 120°), CO₂/C₂H₂ (linear, 180°), CH₄/NH₄⁺ (tetrahedral, 109.5°), NH₃ (trigonal pyramidal, 107°), H₂O (bent/angular, 104.5°).',
          '6. Gas-density trap: NH₃ (M=17) diffuses faster than HCl (M=36.5), so white NH₄Cl ring forms CLOSER to the HCl end of the tube!',
        ],
      },
      {
        heading: 'Classic Periodic & Chemical Exceptions to Memorize',
        paragraphs: [
          'UTME loves asking the ONE odd element that breaks the textbook pattern:',
        ],
        bullets: [
          'Only liquid metal at room temperature: Mercury (Hg). Only liquid non-metal: Bromine (Br₂).',
          'Hardest natural substance: Diamond (allotrope of C). Non-metal that conducts electricity: Graphite.',
          'Most electronegative element: Fluorine (F). Element with highest first ionization energy: Helium (He).',
          'Acid that etches glass (SiO₂): Hydrofluoric acid (HF)!',
          'Dry-cleaning solvent: CCl₄ / perchloroethene; ripening fruit hormone: Ethene (C₂H₄).',
        ],
      },
    ],
    typesList: [
      {name: 'Separation Methods', description: 'Pick by miscibility, volatility, or solubility.', example: 'Petrol + water → separating funnel; NH₄Cl + NaCl → sublimation.'},
      {name: 'Hybridization & Shapes', description: 'Match σ bonds + lone pairs (steric number).', example: 'sp³ (CH₄), sp² (C₂H₄/BF₃), sp (C₂H₂/CO₂).'},
      {name: 'Salt Hydrolysis pH', description: 'Strong acid + weak base = acidic (<7); weak acid + strong base = alkaline (>7)!', example: 'NH₄Cl (pH<7), Na₂CO₃ (pH>7), NaCl (pH=7).'},
    ],
    characteristics: [
      'A solution of Na₂CO₃ or CH₃COONa turns red litmus BLUE (alkaline hydrolysis); FeCl₃, AlCl₃, or NH₄Cl turns blue litmus RED (acidic hydrolysis)!',
      'Always keep mental square roots ready for Graham’s Law: 4→2, 16→4, 64→8, 100→10 (e.g., O₂=32 vs H₂=2 → ratio 16 → √16 = 4× faster!).',
    ],
    advantages: [
      'High-speed pattern shortcuts save 15+ minutes on the CBT clock for tricky mole or equilibrium questions.',
    ],
    disadvantages: [
      'Jumping too fast on wording like "moles of O₂" vs "moles of O atoms" causes avoidable silly slips.',
    ],
    table: {
      title: 'JAMB High-Yield Salt Hydrolysis & Hybridization Reference',
      headers: ['Compound', 'pH in Water (Hydrolysis)', 'Reason / Parent Acid & Base'],
      rows: [
        ['NaCl, K₂SO₄, NaNO₃', 'pH = 7 (Neutral)', 'Strong acid + Strong base'],
        ['NH₄Cl, FeCl₃, CuSO₄', 'pH < 7 (Acidic)', 'Strong acid + Weak base'],
        ['Na₂CO₃, CH₃COONa, KCN', 'pH > 7 (Alkaline)', 'Weak acid + Strong base'],
        ['CH₄ / C₂H₄ / C₂H₂', 'sp³ / sp² / sp', '109.5° / 120° / 180°'],
        ['NH₃ / H₂O', 'sp³ (pyramidal / bent)', '107° (1 lone pair) / 104.5° (2 lone pairs)'],
      ],
    },
    diagram: {
      title: 'Classic Graham’s Law Tube: NH₃ vs HCl White Ring',
      ascii:
        '   [NH3 (M=17)] ======>                  <== [HCl (M=36.5)]\n' +
        '   |  diffuses FASTER  |   | NH4Cl |     | diffuses SLOWER |\n' +
        '   +-------------------+===| (s)   |=====+-----------------+\n' +
        '                       (closer to HCl end!)',
      description: 'Lighter ammonia molecules (M=17) outrun heavier hydrogen chloride (M=36.5), meeting to form a white NH₄Cl smoke ring markedly closer to the HCl end.',
    },
    workedExamples: [
      {
        problem: 'UTME SPEED DRILL: (1) Gas X has vapour density 22; find its relative molecular mass and suggest its identity. (2) If 50 cm³ of H₂ diffuses in 10 s, how long does 50 cm³ of O₂ take under the same conditions? (H=1, O=16).',
        steps: [
          '(1) M = 2 × VD = 2 × 22 = 44 g/mol → CO₂ (12 + 32 = 44) or C₃H₈ (36 + 8 = 44).',
          '(2) Time ratio t(O₂)/t(H₂) = √[M(O₂)/M(H₂)] = √(32/2) = √16 = 4.',
          't(O₂) = 4 × 10 s = 40 seconds.',
        ],
        answer: '(1) M = 44 g/mol (e.g., CO₂ or propane); (2) 40 seconds.',
      },
    ],
    keyPoints: [
      'M = 2 × VD; heavier gases diffuse slower by √(M₂/M₁).',
      '1 F deposits 1 mol Ag, ½ mol Cu, ⅓ mol Al, ½ mol H₂, ¼ mol O₂!',
      'Hydrolysis: NH₄Cl/CuSO₄ acidic (<7); Na₂CO₃/CH₃COONa alkaline (>7); NaCl neutral (=7).',
      'Shapes: CO₂ linear, BF₃ trigonal planar, CH₄ tetrahedral, NH₃ pyramidal (107°), H₂O bent (104.5°).',
      'Only liquid metal = Hg; only liquid non-metal = Br₂; conducting non-metal = graphite.',
    ],
    topicSummary:
      'Mastering Graham’s diffusion shortcuts, VD = M/2, Faraday mole counts, VSEPR shapes, salt hydrolysis pH, separation methods, and periodic exceptions arms you for speed and accuracy across the entire JAMB UTME Chemistry paper.',
    practiceQuestions: [
      {question: 'An organic compound has vapour density 30 and empirical formula CH₂O. What is its molecular formula? (C=12, H=1, O=16).', answer: 'M = 2 × 30 = 60. Empirical mass CH₂O = 30. n = 60 ÷ 30 = 2 → C₂H₄O₂ (ethanoic acid).'},
      {question: 'How many Faradays are required to liberate 2 moles of oxygen gas (O₂) during electrolysis of water?', answer: '1 mol O₂ requires 4 F (4OH⁻ → 2H₂O + O₂ + 4e⁻). Therefore 2 mol O₂ requires 8 Faradays.'},
      {question: 'Which separating technique isolates pure iodine crystals from a mixture of iodine and table salt?', answer: 'Sublimation (iodine sublimes on warming and re-solidifies on a cool surface; NaCl remains behind).'},
      {question: 'Predict whether aqueous solutions of (a) Na₂CO₃, (b) NH₄NO₃, and (c) KCl have pH < 7, = 7, or > 7.', answer: '(a) pH > 7 (alkaline); (b) pH < 7 (acidic); (c) pH = 7 (neutral).'},
      {question: 'Arrange the bond angles of H₂O, NH₃, CH₄, and C₂H₂ from smallest to largest.', answer: 'H₂O (104.5°) < NH₃ (107°) < CH₄ (109.5°) < C₂H₂ (180°).'},
      {question: 'Explain why hydrogen gas (H₂) is collected by upward delivery in air while CO₂ uses downward delivery.', answer: 'H₂ (M=2) is lighter than air (average M≈29), rising upward; CO₂ (M=44) is denser than air, sinking downward.'},
    ],
  },
];
