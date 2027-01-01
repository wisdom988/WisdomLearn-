import type {LessonTopic} from '../../types';

export const CHEM_JSS1_T2_TOPICS: LessonTopic[] = [
  {
    id: 'jss1-chemistry-t2-s1',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 1,
    title: 'Atoms, Molecules & Ions Intro',
    summary: 'Exploring the building blocks of matter: atomic structure (protons, neutrons, electrons), molecules of elements/compounds, and charged ions.',
    readMinutes: 12,
    notes: [
      'Subatomic trio: **Proton (`+1`, nucleus)**, **Neutron (`0`, nucleus)**, **Electron (`−1`, orbiting shells)**!',
      'A neutral atom always has **equal protons and electrons** (`p⁺ = e⁻`)!',
    ],
    introduction:
      'Break a drop of water down smaller and smaller until you reach **one single `H₂O` molecule** — then split it into **two hydrogen atoms and one oxygen atom**! Everything solid, liquid, or gaseous in the universe builds from **atoms, molecules, and ions**.',
    definitions: [
      {term: 'Atom', meaning: 'Smallest particle of an element that can take part in a chemical reaction.'},
      {term: 'Molecule', meaning: 'Two or more atoms **covalently bonded** together moving as one independent unit (`O₂, H₂O, CO₂`).'},
      {term: 'Ion', meaning: '**Charged atom/group** formed by **losing (`+` cation)** or **gaining (`−` anion)** electrons (`Na⁺, Cl⁻`).'},
      {term: 'Mass Number (A)', meaning: 'Total count of **protons + neutrons** sitting inside the tiny nucleus.'},
    ],
    formulas: [
      {label: 'Atom Particle Formulas', expression: 'Protons = Z   |   Neutral Electrons = Z   |   Neutrons = A − Z', notes: 'E.g., Sodium (`²³₁₁Na`): `p = 11`, `e = 11`, `n = 23 − 11 = 12`!'},
    ],
    sections: [
      {
        heading: 'How Ions Get Their Charges',
        paragraphs: [
          'Metals **LOSE electrons** → become **positive cations** (`Na → Na⁺ + e⁻`). Non-metals **GAIN electrons** → become **negative anions** (`Cl + e⁻ → Cl⁻`). Opposite charges attract strongly to build crisp crystals like table salt `NaCl`!',
        ],
      },
    ],
    typesList: [
      {name: 'Diatomic Molecules', description: 'Two identical atoms (`H₂, O₂, N₂, Cl₂`).', example: 'Oxygen gas breathed.'},
      {name: 'Compound Molecules', description: 'Different atoms bonded (`H₂O, CH₄, NH₃`).', example: 'Water, methane.'},
      {name: 'Cations vs Anions', description: 'Positive (`Na⁺, Ca²⁺`) vs Negative (`Cl⁻, O²⁻`).', example: 'Dissolved salt ions.'},
    ],
    characteristics: [
      'Nearly **99.9%** of an atom’s mass sits inside its tiny **nucleus**.',
      'Protons and neutrons have relative mass **`1`**; electrons are tiny (~`1/1840`).',
      'Atoms never gain/lose **protons** during ordinary chemical reactions — only **electrons**!',
    ],
    advantages: [
      'Atomic structure explains every chemical bond, salt crystal, and electric spark.',
    ],
    disadvantages: [
      'Thinking a `+` ion *gained* a proton instead of **losing a negative electron** is a classic trap!',
    ],
    table: {
      title: 'Subatomic Particles Summary',
      headers: ['Particle', 'Location', 'Relative Charge', 'Relative Mass'],
      rows: [
        ['Proton (p⁺)', 'Nucleus', '+1', '1'],
        ['Neutron (n⁰)', 'Nucleus', '0 (neutral)', '1'],
        ['Electron (e⁻)', 'Orbiting shells', '−1', '~1/1840 (negligible)'],
      ],
    },
    diagram: {
      title: 'Simple Atomic Model',
      ascii: '           . - - e- - .\n         /              \\\n        |    [p+  n0]    |   Nucleus = heavy positive core\n         \\    (core)    /    Shells  = fast negative e-\n           \' - - e- - \'',
      description: 'Atoms are mostly empty space surrounding a dense positive proton–neutron nucleus.',
    },
    workedExamples: [
      {
        problem: 'Find the number of protons, neutrons, and electrons in neutral **Carbon-12 (`¹²₆C`)**.',
        steps: [
          'Bottom number `Z = 6` → **6 protons** and **6 electrons**.',
          'Top number `A = 12` → neutrons `= 12 − 6 =` **6 neutrons**.',
        ],
        answer: '6 protons, 6 neutrons, 6 electrons.',
      },
    ],
    keyPoints: [
      'Nucleus holds protons (`+1`) and neutrons (`0`); shells hold electrons (`−1`).',
      'Neutral atom: `protons = electrons`; `neutrons = A − Z`.',
      'Cations (`+`) form by **losing** electrons; anions (`−`) by **gaining** electrons.',
      'Molecules bond 2+ atoms together (`O₂`, `H₂O`).',
    ],
    topicSummary: 'Protons, neutrons, and electrons assemble atoms, bonded molecules, and charged ions forming all matter.',
    practiceQuestions: [
      {question: 'State the location, charge, and relative mass of protons, neutrons, and electrons.', answer: 'Proton: nucleus, +1, mass 1. Neutron: nucleus, 0, mass 1. Electron: shells, −1, negligible (~1/1840).'},
      {question: 'Calculate protons, neutrons, and electrons in neutral ²⁷₁₃Al.', answer: '13 protons, 14 neutrons (27−13), 13 electrons.'},
      {question: 'Differentiate between an atom and a molecule with one example each.', answer: 'Atom is the smallest particle of an element (Fe, He). Molecule is 2+ bonded atoms (O₂, H₂O).'},
      {question: 'How does a sodium atom (Na) become a positively charged sodium ion (Na⁺)?', answer: 'By losing one outer negative electron.'},
      {question: 'Define cation and anion and give one example of each.', answer: 'Cation = positive ion (Na⁺, Mg²⁺). Anion = negative ion (Cl⁻, O²⁻).'},
      {question: 'Why is an uncharged atom always electrically neutral overall?', answer: 'It contains an equal number of positive protons and negative electrons whose charges cancel out.'},
    ],
  },
  {
    id: 'jss1-chemistry-t2-s2',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 2,
    title: 'Compounds & Simple Formulas',
    summary: 'Reading subscripts inside chemical formulas, using valency swap-and-drop to write simple binary compounds, and counting total atoms.',
    readMinutes: 12,
    notes: [
      '**Subscripts** count atoms immediately to their **LEFT** (in `H₂O`: **2 H, 1 O**; in `Ca(OH)₂`: **1 Ca, 2 O, 2 H**)!',
      'Use **valency swap (criss-cross)** to write exact compound formulas cleanly!',
    ],
    introduction:
      'Why is water **`H₂O`** instead of `HO`, and magnesium chloride **`MgCl₂`** instead of `MgCl`? **Valency** (*combining power*) snaps atoms together cleanly in exact whole-number ratios!',
    definitions: [
      {term: 'Chemical Formula', meaning: 'Shorthand showing **which elements** and **exact atom counts** make up a compound.'},
      {term: 'Valency', meaning: 'Combining power of an atom/radical (e.g., `H=1, Na=1, Cl=1, O=2, Mg=2, Ca=2, Al=3`).'},
      {term: 'Subscript vs Coefficient', meaning: '**Subscript** (`H₂`) changes compound ratio; **Coefficient** (`3H₂O`) counts **whole molecules**!'},
    ],
    formulas: [
      {label: 'Criss-Cross Valency Rule', expression: 'Write symbols & valencies → Swap numbers diagonally → Simplify ratio (drop "1"!) ', notes: 'E.g., `Mg(2)` + `Cl(1)` → **`MgCl₂`**! `Mg(2)` + `O(2)` → simplify `2:2` to `1:1` → **`MgO`**!'},
    ],
    sections: [
      {
        heading: 'Counting Atoms Inside Brackets',
        paragraphs: [
          'A subscript **outside brackets multiplies every atom INSIDE**: in **`Ca(OH)₂`**, there is `1 Ca`, `2 O`, and `2 H` (= **5 atoms total**). With a leading coefficient **`2H₂SO₄`**, multiply all subscripts by 2 → `4 H, 2 S, 8 O`!',
        ],
      },
    ],
    typesList: [
      {name: 'Valency 1', description: 'H, Na, K, Cl, OH⁻, NO₃⁻.', example: 'NaCl, HCl, KOH.'},
      {name: 'Valency 2', description: 'O, Mg, Ca, Zn, SO₄²⁻, CO₃²⁻.', example: 'MgO, CaCO₃, H₂SO₄.'},
      {name: 'Valency 3', description: 'Al, N (common), Fe(III).', example: 'AlCl₃, Al₂O₃.'},
    ],
    characteristics: [
      'Never write `1` as a subscript (`H₂O`, NOT `H₂O₁`).',
      'Metals/positive ions always come **first** on the left (`NaCl`, `CaO`).',
      'Binary compounds end in **`-ide`** (*sodium chloride, magnesium oxide*).',
    ],
    advantages: [
      'Criss-cross valency removes blind guessing when writing hundreds of formulas.',
    ],
    disadvantages: [
      'Forgetting to simplify `Mg₂O₂` → `MgO` leaves an incorrect empirical formula.',
    ],
    table: {
      title: 'Common Everyday Compound Formulas',
      headers: ['Common Name', 'Chemical Name', 'Formula'],
      rows: [
        ['Water', 'Dihydrogen monoxide', 'H₂O'],
        ['Table salt', 'Sodium chloride', 'NaCl'],
        ['Limestone / Chalk', 'Calcium carbonate', 'CaCO₃'],
        ['Carbon dioxide', 'Carbon(IV) oxide', 'CO₂'],
        ['Ammonia', 'Nitrogen trihydride', 'NH₃'],
      ],
    },
    diagram: {
      title: 'Criss-Cross Formula Swap (Aluminium Oxide)',
      ascii: '   Al^(3)     O^(2)\n       \\     /\n        \\   /   (swap diagonally!)\n         Al2 O3   ==>  Al2O3',
      description: 'Swapping valencies guarantees total positive and negative charges balance to zero.',
    },
    workedExamples: [
      {
        problem: 'Write the chemical formula of **calcium chloride** and count total atoms in **`Mg(NO₃)₂`**.',
        steps: [
          'Calcium `Ca` (valency `2`) + Chlorine `Cl` (valency `1`) → swap → **`CaCl₂`**.',
          '`Mg(NO₃)₂`: `1 Mg` + `2 × 1 N` (`2`) + `2 × 3 O` (`6`) = **`9 atoms total`**.',
        ],
        answer: 'CaCl₂; 9 atoms total.',
      },
    ],
    keyPoints: [
      'Drop `1` in subscripts; metals always sit first.',
      'Criss-cross valencies and simplify common factors (`2:2 → 1:1`).',
      'Outside bracket subscripts multiply every atom inside.',
      'Binary compound names end in `-ide`.',
    ],
    topicSummary: 'Valency swapping and exact subscript counting turn element symbols into accurate global chemical formulas.',
    practiceQuestions: [
      {question: 'Write formulas for: (a) magnesium oxide, (b) sodium oxide, (c) aluminium chloride.', answer: '(a) MgO, (b) Na₂O, (c) AlCl₃.'},
      {question: 'Count the number of each atom inside CaCO₃ and total atoms.', answer: '1 Ca, 1 C, 3 O → 5 atoms total.'},
      {question: 'How many oxygen atoms are inside 3Ca(OH)₂?', answer: '3 × 2 = 6 oxygen atoms.'},
      {question: 'Name these common compounds: NaCl, CO₂, NH₃, H₂O.', answer: 'Sodium chloride, carbon dioxide, ammonia, water.'},
      {question: 'Why does magnesium oxide write as MgO instead of Mg₂O₂?', answer: 'Ionic formula ratios are simplified to the lowest whole-number ratio (2:2 → 1:1).'},
      {question: 'State the chemical formula of calcium hydroxide formed from Ca (2) and OH (1).', answer: 'Ca(OH)₂ (keep brackets around polyatomic OH!).'},
    ],
  },
  {
    id: 'jss1-chemistry-t2-s3',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 3,
    title: 'Filtration & Decantation',
    summary: 'Separating insoluble solids from liquids using settling/decanting, filter paper funnels, residue vs filtrate, and real waterworks applications.',
    readMinutes: 11,
    notes: [
      '**Residue** = solid trapped **ON** the filter paper! **Filtrate** = clear liquid passing **THROUGH** into the flask!',
      'Both filtration and decantation separate **INSOLUBLE** solids only — **NOT dissolved salt**!',
    ],
    introduction:
      'Have you ever poured muddy stream water through clean cloth or waited for garri particles to settle before pouring off clear top water? Those simple kitchen habits are classic laboratory **decantation and filtration**!',
    definitions: [
      {term: 'Decantation', meaning: 'Gently pouring off clear upper liquid after heavy insoluble solids settle (**sedimentation**).'},
      {term: 'Filtration', meaning: 'Pouring a suspension through **porous filter paper** trapping solid (**residue**) while letting liquid (**filtrate**) pass.'},
      {term: 'Insoluble', meaning: 'Unable to dissolve in a given liquid (e.g., **sand or chalk in water**).'},
    ],
    formulas: [
      {label: 'Salt + Sand Separation Order', expression: 'Dissolve in Water → Filter (keeps Sand residue) → Evaporate Filtrate (gives Salt!)', notes: 'Classic 3-step exam question!'},
    ],
    sections: [
      {
        heading: 'How School & City Waterworks Filter Water',
        paragraphs: [
          'Municipal waterworks pass river water through layered **gravel, coarse sand, and fine sand beds** — trapping mud, leaves, and silt particles cleanly before chlorine disinfection.',
        ],
      },
    ],
    typesList: [
      {name: 'Decantation', description: 'Fast rough pour after heavy settling.', example: 'Rice washing, muddy water.'},
      {name: 'Filtration', description: 'Clean precise separation via filter paper pores.', example: 'Chalk + water, tea strainer.'},
    ],
    characteristics: [
      'Fold filter paper into a clean cone fitting snugly inside a glass funnel.',
      'Pour gently down a **glass stirring rod** so the mixture never splashes or tears wet paper.',
      'Dissolved particles (`Na⁺, Cl⁻`) are far too tiny for filter paper — they slip right through!',
    ],
    advantages: [
      'Fast, inexpensive, zero heating needed, works cleanly at room temperature.',
    ],
    disadvantages: [
      'Cannot separate **dissolved solutes** (like sugar or salt in tea).',
    ],
    table: {
      title: 'Decantation vs Filtration',
      headers: ['Feature', 'Decantation', 'Filtration'],
      rows: [
        ['Best For', 'Heavy fast-settling solids', 'Fine suspended insoluble solids'],
        ['Clarity of Liquid', 'Slightly cloudy sometimes', 'Very clear filtrate'],
        ['Apparatus', 'Beakers + stirring rod', 'Funnel + filter paper + flask'],
      ],
    },
    diagram: {
      title: 'Laboratory Filtration Setup',
      ascii: '     \\ Sand /  <-- Filter Paper (Residue stays here!)\n      \\___/\n        |    <-- Funnel stem\n     [|||||] <-- Clear Liquid (Filtrate collects here!)',
      description: 'Paper pores block large insoluble sand grains while allowing water molecules through.',
    },
    workedExamples: [
      {
        problem: 'Explain why **filtration fails** to turn salty ocean water into fresh drinking water.',
        steps: [
          'Table salt (`NaCl`) is **completely dissolved** into microscopic `Na⁺` and `Cl⁻` ions.',
          'Those ions pass straight through filter paper pores alongside water molecules.',
          'To get fresh water from seawater, use **distillation** instead!',
        ],
        answer: 'Dissolved salt ions are too tiny for filter paper pores and pass right into the filtrate.',
      },
    ],
    keyPoints: [
      'Residue stays on filter paper; filtrate drips through.',
      'Decantation pours off clear top liquid after sedimentation.',
      'Neither separates dissolved solids like salt/sugar from water.',
      'Always stir/pour down a glass rod during filtration.',
    ],
    topicSummary: 'Sedimentation, decantation, and filtration cleanly remove insoluble solids in kitchens, labs, and city waterworks.',
    practiceQuestions: [
      {question: 'Define the terms "residue" and "filtrate" in laboratory filtration.', answer: 'Residue: insoluble solid trapped on the filter paper. Filtrate: clear liquid passing through into the receiving container.'},
      {question: 'Give two everyday home examples of filtration or decantation.', answer: 'Sieving tea leaves/pap (ogi), pouring water off washed rice (decantation), sand-bed water filters.'},
      {question: 'Why must dissolved salt NOT be separated from water using filter paper?', answer: 'Dissolved salt ions pass straight through the pores of filter paper into the filtrate.'},
      {question: 'Outline the steps to obtain pure dry sand from a mixture of sand and table salt.', answer: 'Add water to dissolve salt → filter to trap sand residue → rinse sand with distilled water and dry.'},
      {question: 'What is sedimentation and how does it aid decantation?', answer: 'Allowing heavy insoluble particles to sink to the bottom under gravity so clear liquid above pours off cleanly.'},
      {question: 'Name one common household tool that works using the exact principle of filtration.', answer: 'Tea strainer, flour sieve, cloth pap filter (akamu/ogi), or car air/oil filter.'},
    ],
  },
  {
    id: 'jss1-chemistry-t2-s4',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 4,
    title: 'Evaporation & Crystallization',
    summary: 'Recovering soluble solids from solution via evaporation to dryness vs gentle crystallisation for heat-sensitive salts like copper(II) sulphate.',
    readMinutes: 11,
    notes: [
      '**Evaporation to dryness** works for heat-stable salt (**`NaCl`**); **Crystallisation** grows pure crystals of **heat-sensitive salts** (**`CuSO₄, sugar`**) without charring!',
      'Stop heating **halfway** (at saturation point) and let crystals cool slowly!',
    ],
    introduction:
      'Dissolve a spoonful of salt in water and it vanishes — **NOT destroyed!** Heating off the water (**evaporation**) or cooling a hot saturated solution (**crystallisation**) brings gleaming solid crystals right back!',
    definitions: [
      {term: 'Evaporation', meaning: 'Heating a solution to boil away **all solvent**, leaving solid solute behind.'},
      {term: 'Crystallisation', meaning: 'Forming pure geometric solid crystals by **evaporating partly**, then **cooling a saturated solution**.'},
      {term: 'Saturated Solution', meaning: 'Solution holding the **maximum solute** it can dissolve at that temperature.'},
    ],
    formulas: [
      {label: 'Salt Lake / Evaporating Dish Setup', expression: 'Heat Solution → Solvent Escapes as Vapour → Saturated → Cool Slowly → Pure Crystals!', notes: 'Filter crystals and **pat dry between filter papers** (no baking hot!).'},
    ],
    sections: [
      {
        heading: 'Why Sugar & Blue CuSO₄ Must NOT Be Boiled Dry',
        paragraphs: [
          'Boiling sugar completely dry **burns it into black carbon charcoal**! Boiling blue hydrated `CuSO₄·5H₂O` dry drives away its water of crystallisation turning it **white powder**! Gentle crystallisation keeps pure gleaming blue crystals intact.',
        ],
      },
    ],
    typesList: [
      {name: 'Evaporation to Dryness', description: 'Heat till 100% water leaves.', example: 'Table salt (NaCl) from sea pans.'},
      {name: 'Crystallisation', description: 'Heat to saturation → cool → filter → dry.', example: 'Blue CuSO₄, pure sugar, Epsom salts.'},
    ],
    characteristics: [
      'Slow cooling builds **larger, purer geometric crystals**.',
      'Soluble impurities remain behind in the leftover **mother liquor**.',
      'Water bath heating avoids harsh spitting/scorching.',
    ],
    advantages: [
      'Recovers dissolved solids cleanly with high purity.',
    ],
    disadvantages: [
      'Solvent vapour is **lost to the air** (use distillation if you want to keep the water too!).',
    ],
    table: {
      title: 'Evaporation to Dryness vs Crystallisation',
      headers: ['Feature', 'Evaporation to Dryness', 'Crystallisation'],
      rows: [
        ['Heating', 'Boil completely dry', 'Heat partly to saturation & cool'],
        ['Best For', 'Heat-stable salts (NaCl)', 'Decomposing/hydrated salts (CuSO₄, sugar)'],
        ['Product', 'Dry powder/crust', 'Large pure crystals'],
        ['Purity', 'May trap impurities', 'Very pure (impurities stay in liquid)'],
      ],
    },
    diagram: {
      title: 'Evaporating Dish Over Water Bath',
      ascii: '     \\  Salt Soln  /  <-- Evaporating Dish\n     ( ~~ Water ~~ )  <-- Beaker Water Bath (gentle heat!)\n          / | \\\n           ^^^         <-- Bunsen Flame',
      description: 'Steam from the water bath evaporates solution gently without charring crystals.',
    },
    workedExamples: [
      {
        problem: 'Explain step-by-step how to recover **pure blue crystals of copper(II) sulphate** from its aqueous solution.',
        steps: [
          'Heat gently in an evaporating dish until volume shrinks to ~**half** (test drop on cold glass rod for crystals!).',
          'Remove from flame and allow to **cool slowly undisturbed**.',
          'Filter crystals off, rinse lightly with tiny cold water, and **pat dry between filter papers**.',
        ],
        answer: 'Partial evaporation → slow cooling → filter → pat dry between filter papers.',
      },
    ],
    keyPoints: [
      'Evaporation loses solvent to air; retrieves soluble solids.',
      'Boil dry only for heat-stable solids like `NaCl`.',
      'Use crystallisation for sugar or hydrated salts (`CuSO₄·5H₂O`).',
      'Slow cooling yields large pure crystals.',
    ],
    topicSummary: 'Evaporation and gentle crystallisation recover dissolved solids cleanly while protecting delicate crystal structures.',
    practiceQuestions: [
      {question: 'State the difference between evaporation to dryness and crystallisation.', answer: 'Evaporation removes all solvent by boiling dry; crystallisation concentrates partly, cools slowly to grow pure crystals, and filters them out.'},
      {question: 'Why must sugar solution NEVER be evaporated completely to dryness over a Bunsen flame?', answer: 'Sugar decomposes/chars into black carbon when overheated.'},
      {question: 'Define a saturated solution.', answer: 'A solution that cannot dissolve any more solute at that specific temperature.'},
      {question: 'How does slow cooling affect the size of crystals formed?', answer: 'Slower cooling gives particles time to arrange neatly, producing larger purer crystals.'},
      {question: 'Which method recovers pure table salt from sunny coastal seawater pans?', answer: 'Solar evaporation to dryness.'},
      {question: 'Why is the evaporating solvent lost during simple evaporation?', answer: 'It escapes freely into the atmosphere as vapour instead of being condensed and collected.'},
    ],
  },
  {
    id: 'jss1-chemistry-t2-s5',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 5,
    title: 'Distillation & Separating Funnel',
    summary: 'Separating pure liquid from solution (simple distillation), miscible liquids by boiling point (fractional distillation), and immiscible liquids (separating funnel).',
    readMinutes: 12,
    notes: [
      '**Distillation** = **Boil + Condense** (recovers **PURE liquid**!). **Separating funnel** separates **immiscible liquids** (oil + water) by **density layers**!',
      'In a **Liebig condenser**, **cold water enters the BOTTOM and exits the TOP** (complete full cooling)!',
    ],
    introduction:
      'Want **pure drinking water straight from salty seawater**? Or want to split **crude oil into petrol, kerosene, and diesel**, or pour **water cleanly out beneath palm oil**? Distillation and separating funnels master liquid separations!',
    definitions: [
      {term: 'Simple Distillation', meaning: 'Boiling a solution and condensing vapour cleanly to collect **pure solvent (*distillate*)**.'},
      {term: 'Fractional Distillation', meaning: 'Separating **miscible liquids** with different boiling points using a **fractionating column** (ethanol `78 °C` vs water `100 °C`; crude oil!).'},
      {term: 'Immiscible Liquids', meaning: 'Liquids that **do NOT mix**, forming two sharp layers (**palm oil + water**, kerosene + water).'},
      {term: 'Separating Funnel', meaning: 'Pear-shaped tap funnel draining off the **denser bottom layer** first cleanly.'},
    ],
    formulas: [
      {label: 'Condenser Water Rule', expression: 'Cold Water IN → BOTTOM inlet   |   Warm Water OUT → TOP outlet', notes: 'Guarantees the entire cooling jacket stays **completely filled** with cold water!'},
    ],
    sections: [
      {
        heading: 'Fractional Distillation Powers Nigerian Refineries',
        paragraphs: [
          'Crude oil contains dozens of mixed hydrocarbons. Heating inside tall refinery towers collects low-boiling **LPG & petrol** near the top, **kerosene & diesel** in the middle, and thick **bitumen** for paving roads at the bottom!',
        ],
      },
    ],
    typesList: [
      {name: 'Simple Distillation', description: 'Solvent from dissolved solid.', example: 'Pure water from salty brine.'},
      {name: 'Fractional Distillation', description: 'Two+ miscible liquids (different BPs).', example: 'Ethanol + water; crude oil.'},
      {name: 'Separating Funnel', description: 'Immiscible liquid layers (density).', example: 'Groundnut oil + water.'},
    ],
    characteristics: [
      '**Boiling chips / anti-bumping granules** prevent violent boiling splashes.',
      'Place the **thermometer bulb** right beside the side-arm exit to read exact **vapour boiling point**!',
      'Lower-boiling liquid always distils out **FIRST**.',
    ],
    advantages: [
      'Recovers **100% pure liquid distillate** instead of wasting vapour to air.',
    ],
    disadvantages: [
      'Distilling requires heavy fuel energy (making desalinated seawater costly).',
    ],
    table: {
      title: 'Choosing the Right Liquid Separation Method',
      headers: ['Mixture Type', 'Key Property Difference', 'Method'],
      rows: [
        ['Salt + Water (keep water)', 'Solid non-volatile vs liquid', 'Simple distillation'],
        ['Ethanol (78 °C) + Water (100 °C)', 'Different boiling points (miscible)', 'Fractional distillation'],
        ['Palm Oil + Water', 'Do NOT mix (different densities)', 'Separating funnel'],
      ],
    },
    diagram: {
      title: 'Separating Funnel Layer Separation',
      ascii: '     \\  Oil (less dense)  /  <-- Top layer stays behind!\n      \\==================/\n       \\ Water (denser) /\n        \\_____|__|_____/     <-- Open tap to drain bottom layer!',
      description: 'Close the tap cleanly right as the boundary line reaches the valve.',
    },
    workedExamples: [
      {
        problem: 'In a mixture of **ethanol (`BP = 78 °C`) and water (`BP = 100 °C`)**, which liquid distils over **first** and which apparatus separates them?',
        steps: [
          'Ethanol & water dissolve smoothly (**miscible**) with different boiling points → **Fractional distillation**.',
          'Lower boiling point vaporises first → **Ethanol (`78 °C`)** condenses first.',
        ],
        answer: 'Fractional distillation; ethanol distils over first.',
      },
    ],
    keyPoints: [
      'Simple distillation collects pure solvent (*distillate*) from solution.',
      'Fractional distillation separates miscible liquids by boiling point.',
      'Separating funnel drains denser bottom layer of immiscible liquids.',
      'Liebig condenser cold water enters **BOTTOM**, exits **TOP**.',
    ],
    topicSummary: 'Distillation separates liquids by boiling point while separating funnels split immiscible layers cleanly by density.',
    practiceQuestions: [
      {question: 'Distinguish between miscible and immiscible liquids with one example each.', answer: 'Miscible mix uniformly (ethanol + water); immiscible form separate layers (oil + water).'},
      {question: 'Why does cold water enter a Liebig condenser at the bottom instead of the top?', answer: 'So the entire cooling jacket fills completely without air pockets, ensuring efficient condensation.'},
      {question: 'Name the method used to obtain petrol, kerosene, and diesel from Nigerian crude oil.', answer: 'Fractional distillation.'},
      {question: 'In a separating funnel containing kerosene and water, which layer drains out first and why?', answer: 'Water drains first because water is denser and settles as the bottom layer.'},
      {question: 'State the role of boiling chips (anti-bumping granules) in a distillation flask.', answer: 'Ensure smooth gentle boiling and prevent violent splashing of hot liquid.'},
      {question: 'Which pure liquid collects inside the receiver flask during simple distillation of seawater?', answer: 'Pure distilled water (distillate).'},
    ],
  },
  {
    id: 'jss1-chemistry-t2-s6',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 6,
    title: 'Chromatography & Magnet Separation',
    summary: 'Separating ink dyes/plant pigments by paper chromatography (`Rf` intro), magnetic separation (iron/steel), and sublimation purification.',
    readMinutes: 11,
    notes: [
      'Draw the **chromatography baseline in PENCIL** (graphite!) — **NEVER ink pen**, because ink dissolves and ruins the chart!',
      'Keep the solvent level **BELOW** the sample spots so dyes travel UP cleanly instead of washing out!',
    ],
    introduction:
      'Think black marker ink is just one pure colour? Dip a spotted strip of paper into water or alcohol and watch **blue, yellow, and red rainbow bands** race upward! **Chromatography** and **magnets** solve clever detective separations effortlessly.',
    definitions: [
      {term: 'Paper Chromatography', meaning: 'Separating tiny dissolved mixtures (**inks, food dyes, leaf chlorophyll**) by differing **solubility and adsorption speed** on paper.'},
      {term: 'Magnetic Separation', meaning: 'Pulling **magnetic metals (`Fe, Ni, Co`)** cleanly away from non-magnetic solids (*iron filings + sand/sulphur*).'},
      {term: 'Chromatogram', meaning: 'Finished spotted paper strip showing separated coloured bands.'},
    ],
    formulas: [
      {label: 'Retention Factor (Rf Intro)', expression: 'Rf = Distance Moved by Dye Spot / Distance Moved by Solvent Front', notes: '`Rf` is **ALWAYS ≤ 1** and helps forensic labs identify unknown inks/drugs!'},
    ],
    sections: [
      {
        heading: 'Three Everyday Detective Uses of Chromatography',
        paragraphs: [
          '1. **Forensics**: matching forged ink pens. 2. **Food Safety**: spotting banned toxic food colourings. 3. **Sports Testing**: detecting illegal athlete drugs in urine samples.',
        ],
      },
    ],
    typesList: [
      {name: 'Paper Chromatography', description: 'Separates trace dissolved dyes/pigments.', example: 'Black ink, leaf extracts.'},
      {name: 'Magnetic Separation', description: 'Attracts iron/steel away from non-metals.', example: 'Recycling scrap yards, iron + sand.'},
      {name: 'Sublimation', description: 'Heats subliming solid cleanly out of non-subliming impurity.', example: 'Iodine + sand, camphor + salt.'},
    ],
    characteristics: [
      'Most soluble dye travels **furthest and fastest** up the paper strip.',
      'A **pure substance** produces **ONE single spot** only on a chromatogram.',
      'Non-magnetic metals (aluminium, copper, gold) are **NOT** pulled by magnets.',
    ],
    advantages: [
      'Requires only microscopic drops — ideal for forensic evidence and food testing.',
    ],
    disadvantages: [
      'Cannot produce huge industrial tonnes of liquid or metal like distillation can.',
    ],
    table: {
      title: 'Quick Separation Technique Matcher',
      headers: ['Mixture', 'Best Method'],
      rows: [
        ['Iron filings + Sulphur powder', 'Magnet'],
        ['Colours inside black ink / food dye', 'Paper chromatography'],
        ['Iodine crystals + Sand', 'Sublimation'],
        ['Mud + Water', 'Filtration'],
      ],
    },
    diagram: {
      title: 'Paper Chromatography Setup',
      ascii: '     |  ---- Solvent Front ---  |\n     |       (Red)              |\n     |              (Yellow)    |\n     |   (Blue)                 |\n     |=== x ======== x =========|  <- PENCIL baseline (ABOVE solvent!)\n     |~~~~ Solvent Pool ~~~~~~~~|',
      description: 'Solvent climbs upward by capillary action, dragging more soluble pigments highest.',
    },
    workedExamples: [
      {
        problem: 'A blue dye travels `4.0 cm` from the pencil baseline while the solvent front travels `8.0 cm`. Calculate `Rf`.',
        steps: [
          'Formula: `Rf = Dye Distance / Solvent Distance`.',
          '`Rf = 4.0 / 8.0 = 0.50` (always unitless & ≤ 1!).',
        ],
        answer: 'Rf = 0.50.',
      },
    ],
    keyPoints: [
      'Always draw chromatography baselines in **pencil**, never ink.',
      'Keep solvent **below** the pencil line at the start.',
      'Pure substance = **1 spot**; mixture = **2+ spots**.',
      'Magnets separate magnetic metals (`Fe, Ni, Co`) from sand/sulphur/plastic.',
    ],
    topicSummary: 'Chromatography splits tiny dissolved dyes by solubility while magnets and sublimation pull out iron and volatile solids cleanly.',
    practiceQuestions: [
      {question: 'Why must the starting line in paper chromatography be drawn in pencil rather than ballpoint ink?', answer: 'Graphite pencil is insoluble and stays fixed; ballpoint ink dissolves and runs upward, ruining the results.'},
      {question: 'How many spots appear on a chromatogram of a completely pure single dye?', answer: 'Only one single spot.'},
      {question: 'Why must the initial solvent level sit BELOW the ink dots on the baseline?', answer: 'Otherwise the ink spots dissolve directly down into the pool instead of climbing upward along the paper.'},
      {question: 'Give three magnetic metals separated cleanly by a magnet.', answer: 'Iron (Fe), Nickel (Ni), and Cobalt (Co) (plus steel alloys).'},
      {question: 'How can you separate dry iodine crystals mixed with sand in one simple step?', answer: 'Sublimation — gentle heating turns iodine directly into purple vapour which re-crystallises on a cool surface while sand remains behind.'},
      {question: 'Calculate Rf if a pigment moves 3.0 cm and the solvent moves 10.0 cm.', answer: 'Rf = 3.0 / 10.0 = 0.30.'},
    ],
  },
  {
    id: 'jss1-chemistry-t2-s7',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 7,
    title: 'Air Composition & Properties',
    summary: 'Exact percentages of gases in clean dry air (N₂ 78%, O₂ 21%, Ar ~0.9%, CO₂ 0.04%), oxygen/CO₂ tests, air pressure, and air-pollution control.',
    readMinutes: 12,
    notes: [
      'Clean dry air: **Nitrogen `~78%`**, **Oxygen `~21%`**, **Noble gases (mainly Argon) `~0.9%`**, **Carbon dioxide `~0.04%`** (+ variable water vapour)!',
      'Test for **`O₂`**: **relights a glowing splint**! Test for **`CO₂`**: **turns clear limewater milky**!',
    ],
    introduction:
      'You cannot see, smell, or hold clean **air** — yet every candle flame, soaring bird, breathing lung, and booming car engine depends completely on that invisible **mixture of gases** wrapping around Earth!',
    definitions: [
      {term: 'Air', meaning: 'Invisible physical **mixture** of gases surrounding Earth (atmosphere), having **mass** and exerting **pressure**.'},
      {term: 'Combustion (Burning)', meaning: 'Chemical reaction where fuel reacts rapidly with **oxygen (`O₂`)** releasing heat and light.'},
      {term: 'Air Pollution', meaning: 'Harmful smoke, soot, `CO`, `SO₂`, and dust dirtying air and harming lungs/climate.'},
    ],
    formulas: [
      {label: 'Classic Air Gas Test Trio', expression: 'O₂ → Relights glowing splint  |  CO₂ → Limewater milky  |  Water Vapour → Blue CoCl₂ paper turns PINK!', notes: 'Guaranteed BECE & WAEC recall trio!'},
    ],
    sections: [
      {
        heading: 'Proof Air Is a Mixture (Not a Compound!)',
        paragraphs: [
          '1) Percentage composition varies slightly across cities/forests. 2) Gases separate physically by **fractional distillation of liquid air**. 3) Zero heat/light flash occurs when gases mix. 4) Each gas keeps its own test (`O₂` supports burning!).',
        ],
      },
    ],
    typesList: [
      {name: 'Nitrogen (~78%)', description: 'Dilutes oxygen so fires stay controllable; builds proteins/fertilisers.', example: 'Inert packing gas.'},
      {name: 'Oxygen (~21%)', description: 'Supports respiration, burning, welding, hospital care.', example: 'Active gas in air.'},
      {name: 'CO₂ (~0.04%) & Argon (~0.9%)', description: 'CO₂ feeds plants & fire extinguishers; Argon fills bulbs.', example: 'Trace gases.'},
    ],
    characteristics: [
      'Air has real **mass** (inflated balloon weighs slightly more than flat!) and **exerts pressure**.',
      'Only **`~1/5` (21%)** of air gets used up when candles or copper burn inside a sealed jar.',
      'Carbon monoxide (`CO`) from indoor generators is **odourless and fatally poisonous**!',
    ],
    advantages: [
      'Nitrogen safely tames fierce pure oxygen; ozone screens UV; CO₂ feeds green plants.',
    ],
    disadvantages: [
      'Generator fumes, bush burning, and factory smoke cause asthma and acid rain.',
    ],
    table: {
      title: 'Composition & Key Uses of Clean Dry Air',
      headers: ['Gas', '% Share', 'Main Role / Use'],
      rows: [
        ['Nitrogen (N₂)', '~78%', 'Dilutes O₂; fertiliser (Haber)'],
        ['Oxygen (O₂)', '~21%', 'Respiration, burning, hospitals'],
        ['Argon / Noble Gases', '~0.9%', 'Light bulbs, welding shield'],
        ['Carbon Dioxide (CO₂)', '~0.04%', 'Photosynthesis, fizzy drinks, fire extinguishers'],
      ],
    },
    diagram: {
      title: 'Clean Dry Air Percentage Bar',
      ascii: '  [================ Nitrogen 78% ================][== O2 21% ==][Ar/CO2 ~1%]',
      description: 'Four-fifths of every breath is unreactive nitrogen diluting one-fifth active oxygen.',
    },
    workedExamples: [
      {
        problem: 'Explain **why a burning candle placed inside an inverted glass jar goes out quickly**, and name which gas remains mostly inside.',
        steps: [
          'The flame consumes the trapped **`~21%` oxygen**.',
          'Once oxygen drops low, combustion stops — **`~78%` nitrogen** (plus new `CO₂`) remains!',
        ],
        answer: 'Oxygen runs out inside the jar; unreactive nitrogen (~78%) and CO₂ remain.',
      },
    ],
    keyPoints: [
      'Air = N₂ (~78%), O₂ (~21%), Ar (~0.9%), CO₂ (~0.04%), + water vapour.',
      'O₂ relights a glowing splint; CO₂ turns limewater milky.',
      'Air is a mixture with mass and pressure.',
      'Never run fuel generators indoors — deadly odourless `CO` builds up silently!',
    ],
    topicSummary: 'Earth’s atmospheric air mixture supplies active oxygen, protective nitrogen, and plant-feeding CO₂.',
    practiceQuestions: [
      {question: 'State the approximate percentages of nitrogen, oxygen, and carbon dioxide in clean dry air.', answer: 'Nitrogen ~78%, Oxygen ~21%, Carbon dioxide ~0.04% (Noble gases ~0.9%).'},
      {question: 'Give two experimental proofs that air is a mixture and not a compound.', answer: 'Components separate physically (fractional distillation of liquid air); composition varies slightly; components keep original properties.'},
      {question: 'State the confirmatory lab test for (a) oxygen gas, (b) carbon dioxide gas.', answer: '(a) Relights a glowing wooden splint. (b) Turns clear limewater milky.'},
      {question: 'Name one important industrial use of nitrogen and one of argon.', answer: 'Nitrogen: making ammonia/NPK fertilisers or food packaging. Argon: inert gas inside light bulbs and welding.'},
      {question: 'Why is running a petrol generator inside a closed hallway extremely dangerous?', answer: 'Incomplete combustion emits colourless, odourless, deadly carbon monoxide (CO) that prevents blood from carrying oxygen.'},
      {question: 'State one quick experiment proving that air occupies space or has mass.', answer: 'Weighing a deflated vs inflated balloon on a sensitive balance (inflated is slightly heavier!).'},
    ],
  },
  {
    id: 'jss1-chemistry-t2-s8',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'chemistry',
    order: 8,
    title: 'Water Properties & Safe Drinking',
    summary: 'Physical/chemical tests for pure water, water as universal solvent, temporary vs permanent hardness intro, and multi-stage drinking water purification.',
    readMinutes: 12,
    notes: [
      'Pure water: **colourless, odourless, tasteless, `BP = 100 °C`, `FP = 0 °C`, `pH = 7`, density = `1.0 g/cm³`**!',
      'Chemical test for water: turns **blue cobalt(II) chloride paper PINK** (or white anhydrous `CuSO₄` **BLUE**)!',
    ],
    introduction:
      'Water covers over 70% of Earth — yet **clean safe drinking water** is precious! Understanding water’s remarkable solvent power and **purification steps** protects every Nigerian household from cholera and typhoid.',
    definitions: [
      {term: 'Universal Solvent', meaning: 'Water dissolves more substances (`salts, sugars, gases`) than almost any other liquid.'},
      {term: 'Potable Water', meaning: 'Water completely **safe, clean, and free of harmful germs or toxic chemicals** for drinking.'},
      {term: 'Chlorination', meaning: 'Adding carefully measured trace **chlorine** to kill disease-causing bacteria in municipal water supplies.'},
      {term: 'Hard Water', meaning: 'Water holding dissolved `Ca²⁺`/`Mg²⁺` salts that resist soap lather and form kettle **scale**.'},
    ],
    formulas: [
      {label: 'Town Water Treatment Pipeline', expression: 'Sedimentation (+Alum) → Sand Filtration → Chlorination (kills germs) → Storage → Taps!', notes: 'At home, **boiling** kills harmful germs cleanly!'},
    ],
    sections: [
      {
        heading: 'Testing Purity vs Presence of Water',
        paragraphs: [
          'Chemical tests (`CoCl₂` blue→pink, `CuSO₄` white→blue) prove **water is present** — *NOT* that it is pure! To prove **100% purity**, measure physical constants: sharp **`BP = 100 °C`** and **`FP = 0 °C`**.',
        ],
      },
    ],
    typesList: [
      {name: 'Alum (Coagulation)', description: 'Clumps tiny muddy dust bits together so they sink.', example: 'First tank step.'},
      {name: 'Sand/Gravel Filtration', description: 'Traps settled solid particles.', example: 'Makes water sparkle clear.'},
      {name: 'Chlorination / Boiling', description: 'Destroys invisible microbes.', example: 'Stops cholera & typhoid.'},
    ],
    characteristics: [
      'Water expands slightly when freezing below `4 °C` — why **ice floats** protecting fish beneath frozen lakes!',
      'Boiling removes **temporary hardness** (`HCO₃⁻`) and kills bacteria simultaneously.',
      'Pure distilled water is tasteless — trace harmless minerals give spring water pleasant taste.',
    ],
    advantages: [
      'Safe potable water slashes childhood diarrhoea diseases drastically.',
    ],
    disadvantages: [
      'Clear-looking stream water can still hide millions of invisible **cholera bacteria**!',
    ],
    table: {
      title: 'Presence vs Purity Tests for Water',
      headers: ['Test', 'Result', 'What It Proves'],
      rows: [
        ['Blue CoCl₂ paper', 'Turns PINK', 'Water is present (even if impure!)'],
        ['White anhydrous CuSO₄', 'Turns BLUE', 'Water is present'],
        ['Sharp BP = 100 °C / FP = 0 °C', 'Exact match', 'Water is chemically PURE'],
      ],
    },
    diagram: {
      title: 'Municipal Drinking Water Treatment Stages',
      ascii: '  [River] -> [Alum / Settling] -> [Sand Filter] -> [+ Chlorine] -> [Clean Tap Water!]',
      description: 'Each tank removes a different hazard: large mud → tiny silt → invisible germs.',
    },
    workedExamples: [
      {
        problem: 'A student adds a drop of **clear colourless river water** to white `CuSO₄` powder and it turns **blue**. Is it safe to drink right away? Explain!',
        steps: [
          'White `CuSO₄ → blue` proves **only that water exists** inside the drop.',
          'It does **NOT detect dissolved poisons or invisible bacteria** (cholera/typhoid)!',
          'Filter and **boil/chlorinate** before drinking.',
        ],
        answer: 'No! The test only confirms water is present, not pure or germ-free.',
      },
    ],
    keyPoints: [
      'White `CuSO₄ → blue` & blue `CoCl₂ → pink` test presence of water.',
      'Sharp `100 °C` BP & `0 °C` FP prove purity.',
      'Town treatment order: Alum/Sedimentation → Filtration → Chlorination.',
      'Crystal-clear water can still contain deadly invisible germs — boil or purify!',
    ],
    topicSummary: 'Water dissolves essential life chemistry and stays safe for drinking only after settling, filtration, and disinfection.',
    practiceQuestions: [
      {question: 'State the two chemical tests used to confirm the presence of water.', answer: 'Turns anhydrous white CuSO₄ blue; turns dry blue cobalt(II) chloride (CoCl₂) paper pink.'},
      {question: 'How do you prove chemically/physically that a clear liquid is PURE water?', answer: 'Measure sharp boiling point = 100 °C and freezing point = 0 °C at 1 atm (leaves zero residue on evaporation).'},
      {question: 'Outline the main roles of alum, sand beds, and chlorine in town water treatment.', answer: 'Alum clumps fine mud to settle; sand beds filter suspended solids; chlorine kills harmful bacteria.'},
      {question: 'Explain why water is widely called the "universal solvent".', answer: 'It dissolves a broader variety of ionic and polar substances than almost any other liquid.'},
      {question: 'Give two practical home methods for making well water safe for drinking.', answer: 'Filtering through clean cloth/ceramic filter followed by boiling thoroughly (or proper chlorination drops).'},
      {question: 'State one difference between hard water and soft water when washing with soap.', answer: 'Soft water lathers easily with soap; hard water resists lathering and forms scum due to dissolved Ca²⁺/Mg²⁺ ions.'},
    ],
  },
];
