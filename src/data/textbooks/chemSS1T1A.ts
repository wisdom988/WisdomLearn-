import type {LessonTopic} from '../../types';

export const CHEM_SS1_T1A_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-chem-1',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'chemistry',
    order: 1,
    title: 'Introduction to Chemistry & Separation Techniques',
    summary:
      'Scope and branches of chemistry, careers, lab safety rules, pure substances vs mixtures, and core physical separation overview (filtration, distillation, chromatography).',
    readMinutes: 17,
    notes: [],
    introduction:
      'From the soap foaming on your hands and the cooking gas lighting your stove to the rust creeping across iron roofing sheets and the paracetamol easing a fever—every material transformation around us is Chemistry! Learning to classify pure substances versus mixtures and separate them safely using physical properties unlocks every lab experiment you will ever perform.',
    definitions: [
      {term: 'Chemistry', meaning: 'The branch of science studying the composition, structure, properties, and chemical transformations of matter.'},
      {term: 'Matter', meaning: 'Anything that has mass and occupies space (exists as solid, liquid, gas, or plasma).'},
      {term: 'Pure Substance', meaning: 'Matter with fixed definite composition and sharp constant melting/boiling points—either an element or a compound.'},
      {term: 'Mixture', meaning: 'Two or more substances combined physically (NOT chemically) in any ratio, keeping their individual properties and separable by physical means.'},
      {term: 'Element', meaning: 'A pure substance composed of only ONE kind of atom that cannot be split into simpler substances by ordinary chemical means (e.g. Iron, Oxygen, Gold).'},
      {term: 'Compound', meaning: 'A pure substance formed when two or more elements combine chemically in a fixed definite ratio by mass (e.g. Water H₂O, Table salt NaCl).'},
      {term: 'Filtrate & Residue', meaning: 'During filtration, the clear liquid passing through filter paper is the filtrate; the insoluble solid trapped on the paper is the residue.'},
      {term: 'Distillate', meaning: 'The pure condensed liquid collected after boiling and cooling vapour during distillation.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Branches of Chemistry, Careers & Lab Safety',
        paragraphs: ['Chemistry branches into specialized fields powering medicine, energy, agriculture, and industry:'],
        bullets: [
          'Branches: Organic (carbon compounds/plastics/fuels), Inorganic (metals, minerals, salts), Physical (energy, rates, gas laws), Analytical (testing drug/water purity), Biochemistry (life chemistry).',
          'Careers: Pharmacist, chemical engineer, petroleum refiner, medical doctor, forensic scientist, food technologist, metallurgist, environmental chemist.',
          'Crucial lab safety: Wear goggles & lab coat; NEVER taste/inhale chemicals directly (waft gently); ALWAYS pour acid slowly INTO water ("AA = Add Acid"), NEVER water into concentrated acid!; tie back hair; know fire extinguisher & eye-wash spots.',
        ],
      },
      {
        heading: 'Separating Mixtures by Physical Property',
        paragraphs: ['Choose the separation method matching the physical difference between components:'],
        bullets: [
          'Insoluble solid + liquid → Filtration (sand + water) or Decantation.',
          'Soluble solid + liquid → Evaporation (salt from brine) or Crystallization (pure heat-sensitive copper(II) sulphate crystals).',
          'Liquid + liquid (miscible, different boiling points) → Simple or Fractional Distillation (ethanol 78°C + water 100°C; crude oil refining!).',
          'Immiscible liquids → Separating funnel (kerosene + water).',
          'Coloured dyes / trace solutes → Paper Chromatography (black ink pigments).',
        ],
      },
    ],
    typesList: [
      {name: 'Homogeneous Mixture', description: 'Uniform single-phase look throughout; components invisible separately.', example: 'Salt solution, air, brass alloy.'},
      {name: 'Heterogeneous Mixture', description: 'Uneven distinct layers or particles visible to the eye.', example: 'Sand + water, garri + water, oil + water.'},
      {name: 'Element', description: 'Single atom type; fixed symbol on Periodic Table.', example: 'Na, Cu, O₂, S, Au.'},
      {name: 'Compound', description: 'Chemically bonded fixed ratio; brand-new properties.', example: 'NaCl (edible salt from toxic Na & poisonous Cl₂!).'},
    ],
    characteristics: [
      'Pure water boils at exactly 100°C and freezes at 0°C at 1 atm; adding salt RAISES boiling point and LOWERS melting point!',
      'Forming a mixture releases/absorbs negligible heat; forming a compound usually absorbs or releases noticeable heat/light.',
      'Alloys like brass (Cu + Zn) and bronze (Cu + Sn) are solid mixtures—NOT compounds.',
    ],
    advantages: [
      'Chemical knowledge turns Nigerian raw resources (crude oil, limestone, iron ore, cassava) into fertilizers, cement, medicines, and fuels.',
      'Sharp melting/boiling tests quickly expose adulterated food, fake drugs, or impure drinking water.',
    ],
    disadvantages: [
      'Misuse of hazardous chemicals creates toxic factory fumes, oil spills, acid rain, and counterfeit unsafe products.',
    ],
    table: {
      title: 'Key Differences: Compound vs Mixture',
      headers: ['Property', 'Compound (e.g. H₂O, FeS)', 'Mixture (e.g. Air, Iron + Sulphur)'],
      rows: [
        ['How Formed', 'Chemical reaction (energy change)', 'Physical mixing (no major heat change)'],
        ['Ratio of Components', 'FIXED definite ratio by mass', 'ANY variable proportion'],
        ['Properties', 'Completely NEW properties', 'Retains original component properties'],
        ['Separation Method', 'Chemical / electrolysis only', 'Simple physical methods (magnet, filter)'],
        ['Melting / Boiling Point', 'Sharp & constant (pure)', 'Broad range (varies with composition)'],
      ],
    },
    diagram: {
      title: 'Basic Filtration Apparatus Separating Sand & Saltwater',
      ascii:
        '      \\ Sand + Water /\n' +
        '       \\  (Funnel)  /\n' +
        '        \\ [Residue]/  <-- Sand trapped on filter paper\n' +
        '         \\________/\n' +
        '             ||\n' +
        '             vv  (clear drops)\n' +
        '        [ Filtrate ]  <-- Saltwater collected below',
      description: 'Filter paper pores block insoluble sand residue while letting dissolved saltwater filtrate flow smoothly through.',
    },
    workedExamples: [
      {
        problem: 'Design a clean 3-step physical laboratory plan to separate a dry mixture of iron filings, table salt (NaCl), and fine river sand.',
        steps: [
          'Step 1 — Magnetic separation: Sweep a bar magnet wrapped in paper over the mixture to lift out magnetic iron filings.',
          'Step 2 — Dissolution & Filtration: Stir remaining salt + sand in warm water; salt dissolves, sand stays insoluble. Filter to collect sand (residue) and clear saltwater (filtrate).',
          'Step 3 — Evaporation: Gently heat the filtrate in an evaporating dish until water boils away, leaving dry white table salt.',
        ],
        answer: '1. Magnet removes iron filings; 2. Add water + filter removes sand; 3. Evaporate filtrate to recover dry salt.',
      },
    ],
    keyPoints: [
      'Always pour Acid INTO Water—NEVER water into concentrated acid!',
      'Pure substances show sharp fixed melting and boiling points; impurities widen the range.',
      'Mixture = physical, variable ratio, retains traits; Compound = chemical, fixed ratio, new traits.',
      'Air is a MIXTURE (mainly N₂ 78%, O₂ 21%, Ar 0.9%, CO₂ 0.04%), NOT a compound.',
      'Purity check: sharp boiling/melting point + single spot on chromatography.',
    ],
    topicSummary:
      'Chemistry explores matter, purity, and material transformations while safe laboratory habits protect every student. Distinguishing pure elements/compounds from mixtures lets scientists isolate useful pure materials cleanly via filtration, evaporation, distillation, funnels, and chromatography.',
    practiceQuestions: [
      {question: 'State four major differences between a compound and a mixture.', answer: 'Compound is chemically combined, has fixed composition, shows brand-new properties, and has a sharp melting/boiling point; mixture is physically mixed, variable ratio, retains original properties, and separates physically.'},
      {question: 'Why must concentrated sulphuric acid ALWAYS be poured slowly into water instead of pouring water into the acid?', answer: 'Dissolving concentrated acid releases huge heat violently; adding small water into dense acid makes it boil and splatter dangerous hot acid straight into your face.'},
      {question: 'Give three scientific reasons why atmospheric air is classified as a mixture and not a compound.', answer: 'Its gas composition varies slightly by location, its gases can be separated physically (fractional distillation of liquid air), and there is no chemical energy change when gases mix.'},
      {question: 'Name the single best separation method for: (a) kerosene mixed with water, (b) pure crystals of CuSO₄ from solution, (c) black ink dyes.', answer: '(a) Separating funnel, (b) Crystallization, (c) Paper chromatography.'},
      {question: 'How would a laboratory chemist quickly check whether a bottle of ethanol is completely pure?', answer: 'Measure its boiling point—pure ethanol boils sharply at exactly 78°C at 1 atm pressure (or run chromatography for a single clean spot).'},
      {question: 'State two negative effects of chemical misuse in society and one career solving it.', answer: 'Oil spills, toxic factory effluents, or fake drugs; solved by environmental chemists, analytical chemists, and quality-control pharmacists.'},
    ],
  },
  {
    id: 'ss1-chem-2',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'chemistry',
    order: 2,
    title: 'Particulate Nature of Matter & Atomic Structure',
    summary:
      'Three states of matter & phase changes, subatomic particles (proton, neutron, electron), atomic number (Z), mass number (A), and simple Bohr shell notation (2, 8, 8).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every gold ring, bucket of river water, and breath of oxygen is built from unimaginably tiny invisible bricks called atoms—so small that over five million fit straight across a single full stop! Understanding how atoms pack their protons, neutrons, and orbiting electrons unlocks the entire Periodic Table and explains why metals conduct electricity while salt shatters.',
    definitions: [
      {term: 'Atom', meaning: 'The smallest indivisible particle of an element that can take part in a chemical reaction while keeping the element’s chemical identity.'},
      {term: 'Proton (p⁺)', meaning: 'A positively charged (+1) subatomic particle inside the atomic nucleus with relative mass 1.'},
      {term: 'Neutron (n⁰)', meaning: 'An electrically neutral (0) subatomic particle inside the nucleus with relative mass 1, stabilizing the positive protons.'},
      {term: 'Electron (e⁻)', meaning: 'A tiny negatively charged (−1) subatomic particle moving rapidly in shells around the nucleus with negligible mass (~1/1840).'},
      {term: 'Atomic Number (Z)', meaning: 'The total number of PROTONS in an atom’s nucleus—uniquely identifies every element (equals electrons in a neutral atom).'},
      {term: 'Mass Number (A)', meaning: 'The total number of PROTONS + NEUTRONS (nucleons) inside an atom’s nucleus: A = Z + N.'},
      {term: 'Molecule', meaning: 'The smallest particle of an element or compound capable of independent free existence (e.g. O₂, H₂O, CO₂).'},
      {term: 'Ion', meaning: 'An electrically charged atom or radical formed by losing electrons (positive cation, e.g. Na⁺) or gaining electrons (negative anion, e.g. Cl⁻).'},
    ],
    formulas: [
      {label: 'Mass Number Equation', expression: 'A = Z + N  (Neutrons N = A − Z)'},
      {label: 'Maximum Electrons per Shell (n)', expression: 'Max electrons = 2n²  (K:2, L:8, M:18, N:32)'},
    ],
    sections: [
      {
        heading: 'Comparing the Three States of Matter',
        paragraphs: ['Particle spacing, attraction force, and kinetic speed explain every state difference:'],
        bullets: [
          'Solid: Tightly packed in fixed lattice; strongest attraction; vibrate in place only; fixed shape & volume; incompressible.',
          'Liquid: Close together yet free to slide past neighbours; moderate attraction; fixed volume but takes container shape; almost incompressible.',
          'Gas: Very far apart moving fast randomly; negligible attraction; NO fixed shape or volume; easily compressed.',
          'Phase changes: Melting (S→L), Boiling/Evaporation (L→G), Freezing (L→S), Condensation (G→L), Sublimation (S→G directly—camphor, dry ice, iodine!).',
        ],
      },
      {
        heading: 'Nucleus Composition & Simple Shell Notation (First 20 Elements)',
        paragraphs: ['Nearly 99.9% of an atom’s mass sits inside its tiny dense positive nucleus, while empty space + shells make up its size:'],
        bullets: [
          'Fill K (1st shell, max 2), L (2nd shell, max 8), M (3rd shell, up to 8 for Z≤20), N (4th shell).',
          'Examples: Carbon (Z=6): 2, 4 | Oxygen (Z=8): 2, 6 | Sodium (Z=11): 2, 8, 1 | Chlorine (Z=17): 2, 8, 7 | Calcium (Z=20): 2, 8, 8, 2.',
          'Outermost shell electrons (valence electrons) dictate EVERY element’s chemical bonding & Periodic Table Group!',
        ],
      },
    ],
    typesList: [
      {name: 'Proton', description: 'Inside nucleus; charge +1; relative mass 1.', example: 'Defines element identity (Z=6 is ALWAYS Carbon!).'},
      {name: 'Neutron', description: 'Inside nucleus; charge 0; relative mass 1.', example: 'Creates different isotopes (e.g. C-12 vs C-14).'},
      {name: 'Electron', description: 'Shells outside nucleus; charge −1; relative mass ≈ 1/1840.', example: 'Lost/gained/shared during chemical reactions.'},
      {name: 'Sublimation', description: 'Solid jumps straight to gas bypassing liquid state.', example: 'Iodine crystals, camphor, naphthalene mothballs, dry ice.'},
    ],
    characteristics: [
      'A neutral atom ALWAYS has equal numbers of protons and electrons (p⁺ = e⁻), so total net charge = 0.',
      'Heating a substance increases kinetic energy of particles—during actual melting or boiling, temperature stays FLAT until phase change finishes (latent heat!).',
      'Cations are SMALLER than their parent atoms (lost outer shell); anions are LARGER (extra electron repulsion).',
    ],
    advantages: [
      'Knowing Z and shell configuration lets you predict instantly whether an element is a metal (1–3 outer e⁻) or non-metal (5–7 outer e⁻).',
    ],
    disadvantages: [
      'Simple 2, 8, 8 Bohr notation stops working cleanly past Calcium (Z=20)—transition metals require s, p, d, f subshells.',
    ],
    table: {
      title: 'Subatomic Particles Summary Table',
      headers: ['Particle', 'Symbol', 'Location', 'Relative Charge', 'Relative Mass'],
      rows: [
        ['Proton', 'p⁺', 'Nucleus', '+1', '1'],
        ['Neutron', 'n⁰', 'Nucleus', '0 (Neutral)', '1'],
        ['Electron', 'e⁻', 'Shells (orbits)', '−1', '1 / 1840 (negligible)'],
      ],
    },
    diagram: {
      title: 'Bohr Shell Diagram of Sodium Atom (²³₁₁Na: 2, 8, 1)',
      ascii:
        '            .-------( e- )-------.\n' +
        '          .´   .--(e-)-(e-)--.    `.\n' +
        '        /    /  [11p+ , 12n0]  \\    \\\n' +
        '       ( e- )   [  Nucleus  ]   ( e- )\n' +
        '        \\    \\  (11 e- total)  /    /\n' +
        '          `.   `--(e-)-(e-)--´    .´\n' +
        '            `---(1 outer e-)-----´   Shell config: 2, 8, 1',
      description: 'Sodium packs 11 protons and 12 neutrons in its nucleus with 11 electrons arranged 2, 8, 1—eager to lose its single outer electron to form Na⁺!',
    },
    workedExamples: [
      {
        problem: 'Find the number of protons, neutrons, and electrons—and write the shell configuration—for: (a) neutral chlorine atom ³⁵₁₇Cl, and (b) chloride ion ³⁵₁₇Cl⁻.',
        steps: [
          'Z = 17 → Protons = 17 in BOTH atom and ion.',
          'Neutrons N = A − Z = 35 − 17 = 18 in BOTH.',
          '(a) Neutral Cl: Electrons = 17 → configuration 2, 8, 7.',
          '(b) Cl⁻ gained 1 extra electron → Electrons = 18 → stable noble-gas configuration 2, 8, 8!',
        ],
        answer: '(a) Cl: 17p⁺, 18n⁰, 17e⁻ (2, 8, 7); (b) Cl⁻: 17p⁺, 18n⁰, 18e⁻ (2, 8, 8).',
      },
    ],
    keyPoints: [
      'A = Z + N → Neutrons = Mass Number − Atomic Number.',
      'Neutral atom: protons = electrons. Cation (+): lost e⁻. Anion (−): gained e⁻.',
      'Sublimation skips liquid state (iodine, camphor, ammonium chloride, dry ice).',
      'Metals have 1–3 outer electrons (lose easily); Non-metals have 5–7 (gain/share).',
      'Nearly all atomic mass resides in the nucleus (protons + neutrons).',
    ],
    topicSummary:
      'Matter exists as vibrating solids, sliding liquids, and fast compressible gases composed of atoms containing dense proton-neutron nuclei surrounded by layered electron shells. Atomic number (Z), mass number (A), and valence electrons unlock periodic trends and chemical reactivity.',
    practiceQuestions: [
      {question: 'Compare solid, liquid, and gas in terms of particle spacing, attraction force, and compressibility.', answer: 'Solid: tightly packed, strongest force, incompressible. Liquid: close & sliding, moderate force, almost incompressible. Gas: very far apart, weakest force, easily compressed.'},
      {question: 'Calculate the protons, neutrons, and electrons in an aluminium ion ²⁷₁₃Al³⁺.', answer: 'Protons = 13, Neutrons = 27 − 13 = 14, Electrons = 13 − 3 = 10 (config 2, 8).'},
      {question: 'Why is the relative atomic mass of an electron usually ignored when finding mass number?', answer: 'Because one electron weighs only ~1/1840 of a proton or neutron—virtually zero compared to nuclear mass.'},
      {question: 'Name three substances that undergo sublimation when warmed gently.', answer: 'Iodine crystals, camphor, dry ice (solid CO₂), naphthalene, or ammonium chloride (NH₄Cl).'},
      {question: 'Why is a neutral oxygen atom chemically reactive while a neutral neon atom (Z=10) is unreactive?', answer: 'Oxygen (2, 6) lacks 2 electrons to complete its octet shell, so it readily bonds; neon (2, 8) already holds a completely filled stable outer octet shell.'},
      {question: 'Define an isotope briefly using carbon as example.', answer: 'Atoms of the same element having the same proton number (Z) but different neutron/mass numbers—e.g. Carbon-12 (6p, 6n) and Carbon-14 (6p, 8n).'},
    ],
  },
  {
    id: 'ss1-chem-3',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'chemistry',
    order: 3,
    title: 'Chemical Bonding & Symbols / Formulae',
    summary:
      'Octet rule, valency, crisscross formula writing, polyatomic radicals (SO₄²⁻, NO₃⁻, CO₃²⁻, NH₄⁺), IUPAC compound naming, and overview of ionic vs covalent bonds.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Why is table salt ALWAYS NaCl (never NaCl₂), why is water ALWAYS H₂O, and why is calcium chloride CaCl₂? Every chemical formula obeys strict mathematical electron-swapping rules called valency and the octet rule—turning chemical formulas and IUPAC names into an effortless puzzle anyone can solve!',
    definitions: [
      {term: 'Valency', meaning: 'The combining power of an element or radical—equal to the number of electrons lost, gained, or shared to attain a stable noble-gas shell.'},
      {term: 'Octet Rule', meaning: 'Atoms tend to lose, gain, or share electrons until their outermost shell holds 8 electrons (or 2 for tiny hydrogen/helium/lithium—duplet rule).'},
      {term: 'Radical (Polyatomic Ion)', meaning: 'A tightly bonded group of atoms carrying a collective electric charge that reacts as one unit—e.g. SO₄²⁻, NO₃⁻, OH⁻, CO₃²⁻, NH₄⁺.'},
      {term: 'Chemical Formula', meaning: 'A symbolic shorthand showing the exact elements and atom ratios combined in one unit of a compound (e.g. CaCO₃, H₂SO₄).'},
      {term: 'Oxidation Number', meaning: 'The apparent electric charge assigned to an atom inside a compound or ion used directly in modern IUPAC naming.'},
      {term: 'Electrovalent (Ionic) Bond', meaning: 'Electrostatic attraction between oppositely charged ions formed by COMPLETE electron transfer from a metal to a non-metal (e.g. NaCl, MgO).'},
      {term: 'Covalent Bond', meaning: 'A chemical bond formed by mutual SHARING of electron pairs between non-metal atoms (e.g. H₂O, CO₂, CH₄).'},
      {term: 'IUPAC Nomenclature', meaning: 'The universal international naming standard using Roman numerals in brackets for variable-oxidation metals—e.g. Iron(III) oxide, Fe₂O₃.'},
    ],
    formulas: [
      {label: 'Crisscross Valency Rule', expression: 'Mˣ + Xʸ  →  MᵧXₓ   (divide subscripts to lowest whole ratio!)'},
    ],
    sections: [
      {
        heading: 'Mastering the Crisscross Formula Method & Radicals',
        paragraphs: ['Always memorize valencies of common radicals and apply brackets whenever a radical multiplies by 2 or more!'],
        bullets: [
          'Valency 1: Na⁺, K⁺, Ag⁺, H⁺, NH₄⁺ | Cl⁻, Br⁻, I⁻, NO₃⁻, OH⁻, HCO₃⁻.',
          'Valency 2: Mg²⁺, Ca²⁺, Zn²⁺, Cu²⁺, Fe²⁺, Pb²⁺ | O²⁻, S²⁻, SO₄²⁻, CO₃²⁻, SO₃²⁻.',
          'Valency 3: Al³⁺, Fe³⁺ | N³⁻, PO₄³⁻.',
          'Crisscross examples: Ca²⁺ + Cl⁻ → CaCl₂ | Al³⁺ + O²⁻ → Al₂O₃ | Ca²⁺ + NO₃⁻ → Ca(NO₃)₂ (brackets required!) | Mg²⁺ + SO₄²⁻ → MgSO₄ (2:2 simplifies to 1:1!).',
        ],
      },
      {
        heading: 'Modern IUPAC Naming Rules (WAEC Standard)',
        paragraphs: ['Transition metals like iron and copper have multiple oxidation numbers—always specify the exact Roman numeral with NO space before bracket:'],
        bullets: [
          'FeCl₂ → Iron(II) chloride | FeCl₃ → Iron(III) chloride.',
          'CuO → Copper(II) oxide | Cu₂O → Copper(I) oxide.',
          'H₂SO₄ → Tetraoxosulphate(VI) acid | HNO₃ → Trioxonitrate(V) acid | H₂CO₃ → Trioxocarbonate(IV) acid.',
          'CaCO₃ → Calcium trioxocarbonate(IV) | KMnO₄ → Potassium tetraoxomanganate(VII).',
        ],
      },
    ],
    typesList: [
      {name: 'Ionic Formula', description: 'Metal cation + non-metal anion / radical; net charge = 0.', example: 'NaCl, CaCO₃, Al₂(SO₄)₃.'},
      {name: 'Covalent Molecular Formula', description: 'Non-metals sharing electron pairs; neutral molecules.', example: 'H₂O, NH₃, CO₂, CH₄.'},
      {name: 'Oxoanion Radical', description: 'Oxygen-rich negative polyatomic ion naming ending in "-ate".', example: 'NO₃⁻ (trioxonitrate(V)), SO₄²⁻ (tetraoxosulphate(VI)).'},
      {name: 'Ammonium Radical', description: 'The ONLY common positive non-metal polyatomic cation.', example: 'NH₄⁺ (forms NH₄Cl, (NH₄)₂SO₄).'},
    ],
    characteristics: [
      'Sum of oxidation numbers in ANY neutral compound ALWAYS equals zero (0).',
      'Always use parentheses around a polyatomic radical when subscript ≥ 2: write Mg(OH)₂ — NEVER MgOH₂!',
      'Seven non-metals exist naturally as diatomic molecules: H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂ ("Have No Fear Of Ice Cold Beer").',
    ],
    advantages: [
      'Crisscross valency lets students write thousands of accurate formulas without rote memorization.',
      'IUPAC naming eliminates old confusing common names worldwide.',
    ],
    disadvantages: [
      'Forgetting to simplify subscripts (writing Mg₂O₂ instead of MgO) or dropping brackets loses exam marks immediately.',
    ],
    table: {
      title: 'High-Yield Radicals & Their Oxidation States / Formulas',
      headers: ['Radical Formula', 'Valency / Charge', 'Common Name', 'IUPAC Name'],
      rows: [
        ['OH⁻', '1 (−1)', 'Hydroxide', 'Hydroxide'],
        ['NO₃⁻', '1 (−1)', 'Nitrate', 'Trioxonitrate(V)'],
        ['NH₄⁺', '1 (+1)', 'Ammonium', 'Ammonium'],
        ['CO₃²⁻', '2 (−2)', 'Carbonate', 'Trioxocarbonate(IV)'],
        ['SO₄²⁻', '2 (−2)', 'Sulphate', 'Tetraoxosulphate(VI)'],
        ['PO₄³⁻', '3 (−3)', 'Phosphate', 'Tetraoxophosphate(V)'],
      ],
    },
    diagram: {
      title: 'Crisscross Method Visual: Aluminium Sulphate',
      ascii:
        '      Al³⁺          SO₄²⁻\n' +
        '        \\          /\n' +
        '         \\        /    (swap magnitudes as subscripts!)\n' +
        '          v      v\n' +
        '       Al₂ (SO₄)₃     [Check: 2(+3) + 3(-2) = +6 - 6 = 0!]',
      description: 'Swapping charge magnitudes yields Al₂(SO₄)₃; brackets protect the SO₄ unit and net charge sums cleanly to zero.',
    },
    workedExamples: [
      {
        problem: 'Find the oxidation number of Sulphur (S) in H₂SO₄ and write its full IUPAC name.',
        steps: [
          'Assign known values: H = +1, O = −2, let S = x.',
          'Neutral molecule sum = 0 → 2(+1) + x + 4(−2) = 0.',
          '2 + x − 8 = 0 → x = +6.',
          'IUPAC name reflects 4 oxygens ("tetraoxo"), sulphur at +6 → Tetraoxosulphate(VI) acid.',
        ],
        answer: 'Oxidation state of S = +6. IUPAC name: Tetraoxosulphate(VI) acid.',
      },
    ],
    keyPoints: [
      'Sum of oxidation states in any neutral compound = 0 (in an ion = ion charge).',
      'Always bracket polyatomic radicals when subscript is 2 or more: Ca(NO₃)₂.',
      'Simplify ratios (Mg₂O₂ → MgO, Pb₂O₄ → PbO₂).',
      'Diatomic gases: H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂.',
      'H₂SO₄ = Tetraoxosulphate(VI) acid; HNO₃ = Trioxonitrate(V) acid.',
    ],
    topicSummary:
      'Chemical symbols, valencies, radicals, and the crisscross rule govern how atoms lock together into neutral formulas following octet stability. Mastering oxidation states and IUPAC naming enables clear, unambiguous global communication in every WAEC and JAMB Chemistry paper.',
    practiceQuestions: [
      {question: 'Write exact chemical formulas for: (a) Calcium hydroxide, (b) Iron(III) oxide, (c) Ammonium sulphate, (d) Copper(II) nitrate.', answer: '(a) Ca(OH)₂, (b) Fe₂O₃, (c) (NH₄)₂SO₄, (d) Cu(NO₃)₂.'},
      {question: 'Calculate the oxidation number of Chromium (Cr) in K₂Cr₂O₇.', answer: '2(+1) + 2x + 7(−2) = 0 → 2 + 2x − 14 = 0 → 2x = +12 → x = +6.'},
      {question: 'Give the full IUPAC name for: (a) Na₂CO₃, (b) KNO₃, (c) FeCl₃.', answer: '(a) Sodium trioxocarbonate(IV), (b) Potassium trioxonitrate(V), (c) Iron(III) chloride.'},
      {question: 'Why are parentheses mandatory in Mg(OH)₂ instead of writing MgOH₂?', answer: 'Without parentheses, the subscript 2 multiplies ONLY hydrogen (1 O and 2 H), giving a wrong non-neutral formula; brackets show two complete OH⁻ ions.'},
      {question: 'Calculate the oxidation number of Nitrogen in NH₄⁺.', answer: 'x + 4(+1) = +1 → x = −3.'},
      {question: 'Distinguish briefly between an ionic bond and a covalent bond.', answer: 'Ionic bonding transfers electrons completely between metal & non-metal creating attracted ions (NaCl); covalent bonding shares electron pairs between non-metals (H₂O).'},
    ],
  },
  {
    id: 'ss1-chemistry-t1-s1',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'chemistry',
    order: 4,
    title: 'Nature of Matter & Scientific Method',
    summary:
      'Physical vs chemical changes, intensive vs extensive properties, steps of the scientific method (observation, hypothesis, controlled experiment, theory vs law), and lab measurements.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Melting ice and burning firewood both involve heat—yet refreeze melted ice and you get water right back, while ash from firewood can NEVER turn back into a tree branch! Distinguishing physical from chemical changes and applying the disciplined scientific method transforms curious guesses into rock-solid discoveries.',
    definitions: [
      {term: 'Physical Change', meaning: 'A reversible change altering physical state, size, or shape WITHOUT forming any new chemical substance (e.g. melting wax, dissolving salt).'},
      {term: 'Chemical Change', meaning: 'An irreversible change producing ONE or MORE completely new chemical substances with different composition and properties (e.g. rusting iron, burning gas).'},
      {term: 'Scientific Method', meaning: 'A systematic problem-solving cycle: Observation → Hypothesis → Controlled Experiment → Analysis → Conclusion → Theory / Law.'},
      {term: 'Hypothesis', meaning: 'A testable, educated prediction proposed to explain an observation BEFORE conducting an experiment.'},
      {term: 'Scientific Theory vs Law', meaning: 'A Law states concisely WHAT always happens (e.g. Boyle’s Law); a Theory explains deeply WHY it happens (e.g. Kinetic Theory).'},
      {term: 'Intensive Property', meaning: 'A property independent of sample size—boiling point, density, colour, refractive index.'},
      {term: 'Extensive Property', meaning: 'A property depending directly on the quantity of matter—mass, volume, length, total heat energy.'},
      {term: 'SI Units', meaning: 'Standard international metric measurement units: mass (kg), volume (m³/dm³), temperature (K), amount (mol), time (s).'},
    ],
    formulas: [
      {label: 'Celsius to Kelvin Conversion', expression: 'T(K) = t(°C) + 273   (e.g. 25°C = 298 K)'},
      {label: 'Density Formula', expression: 'Density (ρ) = Mass ÷ Volume'},
    ],
    sections: [
      {
        heading: 'Signs That Prove a Chemical Change Occurred',
        paragraphs: ['Watch for these unmistakable laboratory clues during any reaction:'],
        bullets: [
          'Gas evolution (effervescence / fizzing bubbles, e.g. acid + limestone).',
          'Permanent colour change (green copper carbonate turning black CuO).',
          'Formation of an insoluble solid precipitate (white AgCl!).',
          'Noticeable heat/light release or cooling (exothermic/endothermic).',
          'Difficult or impossible to reverse by simple cooling or drying.',
        ],
      },
      {
        heading: 'Controlled Experiments: Three Crucial Variables',
        paragraphs: ['A fair test changes ONLY ONE factor at a time:'],
        bullets: [
          'Independent variable: The single factor YOU deliberately change (e.g. temperature).',
          'Dependent variable: The outcome YOU measure (e.g. time to dissolve salt).',
          'Controlled variables: Every other condition kept strictly constant (same water volume, stirring speed, beaker size) + a blank control sample.',
        ],
      },
    ],
    typesList: [
      {name: 'Physical Change', description: 'No new substance; easily reversible; small energy change.', example: 'Freezing water, magnetizing iron, stretching rubber, grinding chalk.'},
      {name: 'Chemical Change', description: 'Brand-new substance; large energy change; mass conserved overall.', example: 'Rusting nails, baking cake, digesting food, burning magnesium.'},
      {name: 'Intensive Property', description: 'Identical for a drop or a swimming pool of pure water.', example: 'Density (1 g/cm³), boiling point (100°C).'},
      {name: 'Extensive Property', description: 'Doubles when you double the sample.', example: 'Mass, volume, length.'},
    ],
    characteristics: [
      'Even in a chemical change, total MASS of reactants equals total MASS of products inside a sealed flask (Law of Conservation of Mass)!',
      'Always record burette/measuring cylinder readings at the BOTTOM of the curved meniscus at exact eye level to prevent parallax error.',
      'Kelvin scale has NO negative temperatures—0 K (−273°C) is absolute zero.',
    ],
    advantages: [
      'Using SI units ensures Nigerian lab results match laboratories in Japan, Germany, and Brazil accurately.',
      'Controlled experiments eliminate false guesses and superstition.',
    ],
    disadvantages: [
      'Parallax error, dirty glassware, or changing two variables at once destroys experimental validity.',
    ],
    table: {
      title: 'Physical Change vs Chemical Change',
      headers: ['Feature', 'Physical Change', 'Chemical Change'],
      rows: [
        ['New Substance?', 'NO new substance formed', 'YES — new substance(s) created'],
        ['Reversibility', 'Usually easily reversible', 'Usually irreversible'],
        ['Heat / Light Change', 'Small (only phase heat)', 'Often large (flame, heat, glow)'],
        ['Chemical Identity', 'Unchanged (still H₂O!)', 'Changed (e.g. 2Mg + O₂ → 2MgO)'],
        ['Examples', 'Melting ice, evaporating brine', 'Burning petrol, souring milk, rusting'],
      ],
    },
    diagram: {
      title: 'The Scientific Method Research Cycle',
      ascii:
        '  [Observation] -> [Question] -> [Hypothesis] -> [Controlled Experiment]\n' +
        '                                                          |\n' +
        '     [Theory / Law] <--(Repeated confirmation)-- [Data & Conclusion]\n' +
        '            ^------------------(Revise if disproved!)------+',
      description: 'Science advances systematically by testing predictions honestly against repeatable evidence.',
    },
    workedExamples: [
      {
        problem: 'Classify each process as physical or chemical AND justify briefly: (a) Dissolving sugar in hot tea, (b) Cooking an egg, (c) Rusting of an iron gate.',
        steps: [
          '(a) Evaporate the tea and sweet sugar crystals return unchanged → Physical.',
          '(b) Heat irreversibly denatures & bonds egg proteins into a new solid texture → Chemical.',
          '(c) Iron combines permanently with oxygen and moisture forming orange-brown Fe₂O₃·xH₂O → Chemical.',
        ],
        answer: '(a) Physical change; (b) Chemical change; (c) Chemical change.',
      },
    ],
    keyPoints: [
      'Physical = NO new substance, reversible; Chemical = NEW substance, irreversible.',
      'Kelvin = °C + 273 (no negative Kelvin!).',
      'Always read water meniscus at eye level (bottom curve) to stop parallax error.',
      'Independent = what you change; Dependent = what you measure; Controlled = kept constant.',
      'Law says WHAT happens; Theory explains WHY.',
    ],
    topicSummary:
      'Recognizing physical versus chemical changes and applying controlled experimentation, SI units, parallax-free readings, and the scientific method forms the rock-solid mindset required for safe, trustworthy chemistry.',
    practiceQuestions: [
      {question: 'State four observable differences between physical and chemical changes.', answer: 'Physical forms no new substance, is easily reversible, involves small heat change, and keeps mass of individual species unchanged; chemical forms new substances, is usually irreversible, releases/absorbs significant energy, and alters composition.'},
      {question: 'Convert: (a) 27°C to Kelvin, and (b) 350 K to °C.', answer: '(a) 27 + 273 = 300 K; (b) 350 − 273 = 77°C.'},
      {question: 'Classify as intensive or extensive: density, mass, boiling point, volume, colour.', answer: 'Intensive: density, boiling point, colour. Extensive: mass, volume.'},
      {question: 'Why must a student read a measuring cylinder strictly at eye level along the bottom of the meniscus?', answer: 'To eliminate parallax reading errors caused by looking downward or upward at an angle.'},
      {question: 'Distinguish clearly between a scientific hypothesis, theory, and law.', answer: 'Hypothesis is a testable educated prediction; Theory is a well-tested explanation of WHY something occurs; Law is a concise summary of WHAT consistently happens.'},
      {question: 'Identify the independent, dependent, and two controlled variables when testing how water temperature affects sugar dissolving time.', answer: 'Independent: water temperature. Dependent: time to completely dissolve. Controlled: mass of sugar, volume of water, stirring speed.'},
    ],
  },
];
