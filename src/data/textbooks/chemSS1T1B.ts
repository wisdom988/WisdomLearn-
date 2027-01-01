import type {LessonTopic} from '../../types';

export const CHEM_SS1_T1B_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-chemistry-t1-s2',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'chemistry',
    order: 5,
    title: 'Separation Techniques Full Mastery',
    summary:
      'Complete industrial and lab toolkit: sieving, magnetic separation, sublimation, decantation, centrifugation, simple & fractional distillation, chromatography (Rf values), and crystallization.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Port Harcourt and Dangote refineries separate sticky black crude oil into clean petrol, diesel, kerosene, and bitumen worth billions—using the very same fractional distillation principle you perform inside a glass flask on a school bench! Mastering every separation method turns complex mixtures into pure chemicals.',
    definitions: [
      {term: 'Fractional Distillation', meaning: 'Separating two or more miscible liquids with close boiling points using a tall glass-bead fractionating column (e.g. ethanol + water; crude oil fractions).'},
      {term: 'Crystallization', meaning: 'Isolating pure dry crystals from a hot saturated solution by gentle cooling—ideal for heat-sensitive salts like hydrated CuSO₄·5H₂O.'},
      {term: 'Sublimation', meaning: 'Purifying volatile solids (NH₄Cl, I₂, camphor) that vaporize straight from solid to gas and re-deposit pure solid on a cold funnel.'},
      {term: 'Paper Chromatography', meaning: 'Separating tiny dissolved pigments/drugs using differing solubility in a moving solvent (mobile phase) vs attraction to paper (stationary phase).'},
      {term: 'Retention Factor (Rf)', meaning: 'A unique identification ratio in chromatography: Rf = Distance travelled by solute spot ÷ Distance travelled by solvent front (always < 1).'},
      {term: 'Centrifugation', meaning: 'Spinning suspensions at extreme speed so dense solids pack swiftly to the bottom (separating red blood cells from plasma!).'},
      {term: 'Separating Funnel', meaning: 'A pear-shaped tap funnel cleanly draining the denser bottom layer of two immiscible liquids (water below oil/kerosene).'},
      {term: 'Precipitation', meaning: 'Mixing two clear aqueous solutions to form an insoluble solid product separable by filtration (e.g. AgNO₃ + NaCl → AgCl↓).'},
    ],
    formulas: [
      {label: 'Chromatography Rf Value', expression: 'Rf = Distance moved by component spot ÷ Distance moved by solvent front'},
    ],
    sections: [
      {
        heading: 'Simple vs Fractional Distillation & Liebig Condenser',
        paragraphs: ['Always check whether components are miscible liquids AND how close their boiling points lie:'],
        bullets: [
          'Simple distillation: Separates solvent from dissolved solid (pure water from seawater) OR liquids boiling > 25–30°C apart.',
          'Fractional distillation: Mandatory when miscible liquids boil close together (ethanol 78°C + water 100°C)! Glass beads provide huge surface area where higher-boiling vapour condenses repeatedly and drips back.',
          'Liebig condenser tip: ALWAYS connect cold tap water entering at the BOTTOM and exiting at the TOP so the cooling jacket stays completely full!',
        ],
      },
      {
        heading: 'Industrial Applications Across Nigeria',
        paragraphs: ['Classroom separations scale up into massive factories:'],
        bullets: [
          'Fractional distillation of crude oil (petrol, kerosene, diesel, aviation fuel, bitumen).',
          'Fractional distillation of liquid air (−196°C nitrogen, −183°C oxygen for hospital cylinders!).',
          'Evaporation/solar pans producing table salt from sea brine.',
          'Hospital centrifugation separating plasma from red cells; chromatography checking banned drugs in athletes.',
        ],
      },
    ],
    typesList: [
      {name: 'Evaporation to Dryness', description: 'Boils off ALL solvent fast; loses water of crystallization.', example: 'Recovering heat-stable NaCl table salt.'},
      {name: 'Crystallization', description: 'Concentrate partially → cool gently → filter & dry pure crystals.', example: 'CuSO₄·5H₂O (blue crystals) or FeSO₄·7H₂O (green).'},
      {name: 'Sublimation', description: 'Cold inverted funnel re-condenses pure solid sublimate.', example: 'Iodine + sand OR NH₄Cl + NaCl.'},
      {name: 'Chromatography', description: 'Most soluble dye travels furthest UP the paper.', example: 'Testing food colourings, ink forgery, plant chlorophyll.'},
    ],
    characteristics: [
      'Start pencil baseline ALWAYS in graphite PENCIL—never biro ink (ink itself dissolves and ruins the chromatogram!).',
      'Keep solvent level strictly BELOW the pencil baseline so sample spots do not wash away into the beaker.',
      'Rf values are ALWAYS between 0 and 1 with NO units.',
    ],
    advantages: [
      'Chromatography analyzes ultra-tiny forensic drops without destroying large samples.',
      'Fractional distillation yields pure high-value fuels continuously from raw petroleum.',
    ],
    disadvantages: [
      'Evaporation to dryness destroys hydrated crystals and chars sugar into black carbon.',
      'Simple distillation wastes energy and gives impure distillate if boiling points sit close together.',
    ],
    table: {
      title: 'Choosing the Exact Right Separation Technique',
      headers: ['Mixture Example', 'Key Difference Used', 'Best Method'],
      rows: [
        ['Sand + Water', 'Solubility (insoluble solid)', 'Filtration / Decantation'],
        ['Table Salt + Water', 'Heat-stable soluble solid', 'Evaporation to dryness'],
        ['CuSO₄ + Water', 'Heat-sensitive hydrated salt', 'Crystallization'],
        ['Ethanol (78°C) + Water (100°C)', 'Close boiling points (miscible)', 'Fractional distillation'],
        ['Kerosene + Water', 'Immiscible liquids (density)', 'Separating funnel'],
        ['Ammonium chloride + NaCl', 'Sublimation ability', 'Sublimation'],
        ['Black Ink Dyes', 'Solubility & adsorption', 'Paper chromatography'],
      ],
    },
    diagram: {
      title: 'Ascending Paper Chromatography Setup',
      ascii:
        '      [ Glass Lid ]\n' +
        '     |   -------   |  <-- Solvent front (e.g. 10.0 cm)\n' +
        '     |     (o)     |  <-- Blue dye (moved 7.5 cm, Rf=0.75)\n' +
        '     |    (o)      |  <-- Yellow dye (moved 4.0 cm, Rf=0.40)\n' +
        '     |  ---*---    |  <-- PENCIL baseline (above solvent!)\n' +
        '     | ~~~~~~~~~~~ |  <-- Solvent shallow pool',
      description: 'Solvent climbs up paper carrying more soluble components higher; Rf matches known pure reference spots.',
    },
    workedExamples: [
      {
        problem: 'In a chromatography run, the solvent front rises 8.0 cm above the pencil start line. A green ink separates into a yellow spot at 3.2 cm and a blue spot at 6.4 cm. Calculate the Rf value of each dye.',
        steps: [
          'Rf(yellow) = 3.2 ÷ 8.0 = 0.40.',
          'Rf(blue) = 6.4 ÷ 8.0 = 0.80.',
          'Notice blue dye is MORE soluble in the moving solvent than yellow dye.',
        ],
        answer: 'Rf(yellow) = 0.40; Rf(blue) = 0.80.',
      },
    ],
    keyPoints: [
      'Use PENCIL (never ink) for chromatography baseline; keep solvent level BELOW the spot.',
      'Cold water enters Liebig condenser at the BOTTOM and exits at the TOP.',
      'Use Crystallization (NOT dryness!) for hydrated salts (CuSO₄·5H₂O) and sugar.',
      'Rf = spot distance ÷ solvent front distance (unitless, always < 1).',
      'Sublimation separates NH₄Cl, I₂, camphor, or naphthalene from non-volatile solids.',
    ],
    topicSummary:
      'Physical separation methods exploit differences in particle size, magnetism, solubility, volatility, density, or boiling point to recover pure components cleanly from lab beakers to industrial petroleum refineries.',
    practiceQuestions: [
      {question: 'Why must the starting line in paper chromatography be drawn in pencil rather than ballpoint ink?', answer: 'Ballpoint ink contains soluble dyes that would dissolve, climb up the paper, and mix confusingly with the sample spots.'},
      {question: 'Why should cold water enter a Liebig condenser through the LOWER inlet instead of the upper outlet?', answer: 'So the outer jacket fills completely upward pushing out air pockets, guaranteeing maximum continuous cooling contact.'},
      {question: 'Explain why sugar or CuSO₄·5H₂O should be recovered by crystallization instead of evaporation to dryness.', answer: 'Heating to dryness chars sugar into carbon and drives off essential water of crystallization from CuSO₄, ruining its blue crystal structure.'},
      {question: 'State the separation method best for: (a) blood plasma from red cells, (b) oxygen from liquid air, (c) iodine from sodium chloride.', answer: '(a) Centrifugation, (b) Fractional distillation of liquid air, (c) Sublimation.'},
      {question: 'A pigment moves 5.4 cm while the solvent front travels 9.0 cm. Calculate its Rf value.', answer: 'Rf = 5.4 ÷ 9.0 = 0.60.'},
      {question: 'Why is a fractionating column filled with glass beads during ethanol-water distillation?', answer: 'Beads supply large surface area for repeated cooling/condensation so higher-boiling water drops back down while purer lower-boiling ethanol vapour escapes upward.'},
    ],
  },
  {
    id: 'ss1-chemistry-t1-s3',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'chemistry',
    order: 6,
    title: 'Particulate Nature & Atomic Models',
    summary:
      'Historical evolution of atomic models: Dalton (solid sphere), J.J. Thomson (plum pudding & electron), Rutherford (gold foil & nuclear model), Bohr (energy shells), and Chadwick (neutron).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Nobody can peek straight at an atom with an ordinary microscope—yet step-by-step experiments across 130 brilliant years transformed our mental picture from John Dalton’s plain solid billiard ball to Rutherford’s mostly-empty planetary nucleus and Bohr’s quantized energy levels! Each experiment fixed the exact flaw of the model before it.',
    definitions: [
      {term: 'Dalton’s Atomic Theory (1808)', meaning: 'First modern scientific model viewing atoms as tiny indivisible, indestructible solid spheres identical within each element.'},
      {term: 'Cathode Rays', meaning: 'Streams of fast negatively charged electrons travelling in straight lines inside an evacuated discharge tube—used by J.J. Thomson to discover electrons.'},
      {term: 'Plum-Pudding Model', meaning: 'J.J. Thomson’s early model picturing negative electrons embedded evenly inside a soft sphere of positive charge.'},
      {term: 'Alpha (α) Particle', meaning: 'A heavy positively charged helium nucleus (⁴₂He²⁺) fired at ultra-thin gold foil in Rutherford’s classic scattering experiment.'},
      {term: 'Nuclear Model (Rutherford)', meaning: 'Picture showing almost all mass and positive charge squeezed into a tiny central nucleus surrounded mostly by empty space.'},
      {term: 'Energy Level (Shell)', meaning: 'Bohr’s fixed circular orbit where electrons travel smoothly with quantized energy without spiralling inward.'},
      {term: 'Neutron (Chadwick, 1932)', meaning: 'Neutral nuclear particle explaining missing half of atomic mass beyond protons alone.'},
      {term: 'Brownian Motion', meaning: 'Continuous zigzag erratic dancing of pollen grains or smoke specks hit invisibly by moving gas/liquid molecules—direct proof of moving particles!'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Rutherford’s Gold-Foil Experiment: Three Observations & Deductions',
        paragraphs: ['Firing positive alpha particles at gold foil just a few hundred atoms thick stunned Ernest Rutherford ("like firing a cannonball at tissue paper and having it bounce back!"):'],
        bullets: [
          'Observation 1: ~99% passed straight through undeflected → Deduction: An atom is MOSTLY EMPTY SPACE!',
          'Observation 2: A few deflected slightly at small angles → Deduction: Centre holds a concentrated POSITIVE charge repelling positive α-particles.',
          'Observation 3: ~1 in 8,000 bounced straight back → Deduction: Almost ALL atomic mass sits inside an ultra-tiny, super-dense central NUCLEUS!',
        ],
      },
      {
        heading: 'How Later Scientists Refined Dalton’s Theory',
        paragraphs: ['Which parts of Dalton’s 1808 theory turned out TRUE vs MODIFIED?'],
        bullets: [
          'Modified: Atoms are NOT indivisible (contain p⁺, n⁰, e⁻); atoms of the same element are NOT identical in mass (isotopes exist!); atoms can split/merge in nuclear reactions (fission/fusion).',
          'Still valid: Chemical reactions merely rearrange whole atoms without creating or destroying ordinary mass.',
        ],
      },
    ],
    typesList: [
      {name: 'Dalton (1808)', description: 'Solid indivisible billiard-ball sphere.', example: 'Explained simple fixed combining ratios.'},
      {name: 'Thomson (1897)', description: 'Discovered electron via cathode rays; plum-pudding sphere.', example: 'Showed atoms contain smaller negative parts.'},
      {name: 'Rutherford (1911)', description: 'Gold-foil test uncovered tiny dense positive nucleus.', example: 'Overturned plum pudding completely.'},
      {name: 'Bohr (1913) & Chadwick (1932)', description: 'Bohr fixed quantized shells; Chadwick discovered neutrons.', example: 'Solved why electrons do not crash into nucleus.'},
    ],
    characteristics: [
      'Diffusion (perfume spreading across a room) and Brownian motion (dust dancing in sunlight beams) prove molecules move constantly.',
      'Rutherford’s model could not explain why orbiting accelerating electrons didn’t radiate energy and collapse into the nucleus—Bohr solved this with fixed energy shells.',
      'Modern quantum mechanics refines shells into fuzzy 3D probability clouds called orbitals.',
    ],
    advantages: [
      'Each experimental breakthrough refined atomic theory closer to reality, giving rise to electronics, lasers, nuclear medicine, and MRI scanners.',
    ],
    disadvantages: [
      'Early solid-sphere models could not explain electricity, magnetism, light emission spectra, or isotopes.',
    ],
    table: {
      title: 'Evolution of Atomic Models (Timeline Summary)',
      headers: ['Scientist & Year', 'Key Experiment / Tool', 'Major Discovery / Model'],
      rows: [
        ['John Dalton (1808)', 'Combining gas/mass ratios', 'Solid indivisible sphere; element uniqueness'],
        ['J.J. Thomson (1897)', 'Cathode-ray discharge tube', 'Discovered electron (e⁻); plum-pudding model'],
        ['Rutherford (1911)', 'Alpha scattering on gold foil', 'Tiny dense positive nucleus; mostly empty space'],
        ['Niels Bohr (1913)', 'Hydrogen emission spectra', 'Fixed quantized electron energy shells (K, L, M…)'],
        ['James Chadwick (1932)', 'Beryllium α-bombardment', 'Discovered neutral neutron (n⁰)'],
      ],
    },
    diagram: {
      title: 'Rutherford Gold-Foil Alpha-Particle Deflection',
      ascii:
        '  Alpha beam --> ------------> (straight: mostly empty space!)\n' +
        '             --> --------.  o  <-- tiny dense (+) Nucleus\n' +
        '             --> <-------´  ^  (1 in 8,000 bounces right back!)\n' +
        '             --> ------------> (straight through!)',
      description: 'Almost all alpha particles fly straight through empty space while rare head-on hits rebound off the dense positive nucleus.',
    },
    workedExamples: [
      {
        problem: 'Explain TWO experimental discoveries that forced scientists to modify Dalton’s original statement that "all atoms are indivisible and identical within an element".',
        steps: [
          'J.J. Thomson discovered cathode-ray electrons (and Rutherford/Chadwick found protons & neutrons) → atoms ARE divisible into subatomic particles.',
          'Discovery of ISOTOPES (like Cl-35 & Cl-37 or C-12 & C-14) proved atoms of the exact same element can differ in neutron count and mass!',
        ],
        answer: 'Subatomic particles disproved "indivisible", and isotopes disproved "identical mass".',
      },
    ],
    keyPoints: [
      'Order: Dalton → Thomson (e⁻) → Rutherford (nucleus) → Bohr (shells) → Chadwick (n⁰).',
      '99% α-particles passed straight through gold foil = atom is mostly EMPTY space.',
      'Rare rebound proved tiny super-dense positive nucleus.',
      'Isotopes disproved Dalton’s "identical atoms" claim.',
      'Brownian motion & diffusion prove matter particles move constantly.',
    ],
    topicSummary:
      'Atomic theory progressed systematically through landmark experiments—cathode rays, gold-foil scattering, line spectra, and neutron discovery—building our modern layered model of tiny nuclei surrounded by quantized electron shells.',
    practiceQuestions: [
      {question: 'State three major observations from Rutherford’s gold-foil experiment and give the deduction from each.', answer: 'Most α-particles passed straight through (mostly empty space); small angle deflections (positive centre repelling α-particles); tiny fraction bounced straight back (almost all mass concentrated in a very dense nucleus).'},
      {question: 'Which scientist discovered: (a) the electron, (b) the atomic nucleus, (c) quantized shells, and (d) the neutron?', answer: '(a) J.J. Thomson, (b) Ernest Rutherford, (c) Niels Bohr, (d) James Chadwick.'},
      {question: 'State two aspects of Dalton’s 1808 atomic theory that had to be modified by modern physics.', answer: 'Atoms are divisible into subatomic particles (and split in nuclear reactions); atoms of the same element can have different masses (isotopes).'},
      {question: 'What was the main flaw in Rutherford’s planetary model that Bohr’s model corrected?', answer: 'Classical physics predicted orbiting electrons would lose energy and spiral into the nucleus; Bohr proposed fixed non-radiating quantized shells.'},
      {question: 'Give two everyday phenomena providing direct proof of the kinetic/particulate nature of matter.', answer: 'Diffusion (perfume spreading across a room, ink spreading in still water) and Brownian motion (smoke/pollen dancing randomly under air hits).'},
      {question: 'Why did Rutherford choose ultra-thin gold foil rather than thick iron sheet?', answer: 'Gold is extraordinarily malleable so it can be hammered to a few hundred atoms thick, letting alpha particles pass through instead of being completely absorbed.'},
    ],
  },
  {
    id: 'ss1-chemistry-t1-s4',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'chemistry',
    order: 7,
    title: 'Isotopes & Relative Atomic Mass',
    summary:
      'Isotopy, calculating relative atomic mass (RAM / Ar) from percentage abundances, mass spectrometry basics, and medical/industrial/archaeological radioisotopes.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Ever wondered why the Periodic Table lists chlorine’s atomic mass as a weird decimal—35.5—when you obviously cannot have half a proton or half a neutron? The answer is isotopy! Natural chlorine gas is a blend of 75% Chlorine-35 atoms and 25% Chlorine-37 atoms—and their weighted average lands cleanly on 35.5!',
    definitions: [
      {term: 'Isotopy', meaning: 'The existence of atoms of the SAME element having identical proton number (Z) but different mass numbers (A) due to varying neutron counts.'},
      {term: 'Isotopes', meaning: 'Two or more distinct isotopic atoms belonging to the same element—identical chemical properties, slightly different physical properties (e.g. density, rate of diffusion).'},
      {term: 'Relative Atomic Mass (Ar / RAM)', meaning: 'The weighted average mass of one atom of an element compared to 1/12th the mass of one Carbon-12 atom.'},
      {term: 'Relative Molecular Mass (Mr)', meaning: 'The sum of relative atomic masses of ALL atoms inside one molecule or formula unit (e.g. H₂SO₄ = 98).'},
      {term: 'Radioisotope', meaning: 'An unstable isotope whose nucleus emits ionizing radiation (alpha, beta, or gamma rays) to stabilize itself (e.g. C-14, Co-60, I-131).'},
      {term: 'Mass Spectrometer', meaning: 'Precision analytical instrument separating isotopes by mass-to-charge ratio to measure exact masses and percentage abundances.'},
      {term: 'Isobars', meaning: 'Atoms of DIFFERENT elements sharing the same mass number (A) but different atomic numbers (Z)—e.g. ⁴⁰₁₈Ar and ⁴⁰₂₀Ca.'},
      {term: 'Carbon-14 Dating', meaning: 'Archaeological method determining the age of ancient fossils, wood, or bones by measuring remaining radioactive Carbon-14.'},
    ],
    formulas: [
      {label: 'Relative Atomic Mass (Weighted Average)', expression: 'Ar = Σ(mass × % abundance) ÷ 100'},
    ],
    sections: [
      {
        heading: 'Why Isotopes Have IDENTICAL Chemical Properties',
        paragraphs: ['Always remember this top WAEC/JAMB distinction:'],
        bullets: [
          'Chemical reactions depend strictly on ELECTRONS (specifically valence electrons).',
          'Isotopes share the exact same proton count (Z) → SAME electron count → IDENTICAL chemical reactions!',
          'Physical properties dependent on mass (density, melting point, diffusion speed) differ slightly: e.g. heavier Deuterium oxide ("heavy water", D₂O) boils at 101.4°C instead of 100°C.',
        ],
      },
      {
        heading: 'Real-World Uses of Radioisotopes',
        paragraphs: ['Controlled radioactivity powers modern medicine, farming, and archaeology:'],
        bullets: [
          'Cobalt-60 (⁶⁰Co): Gamma radiotherapy killing deep cancerous tumours.',
          'Iodine-131 (¹³¹I): Diagnosing and treating thyroid gland disorders.',
          'Carbon-14 (¹⁴C): Dating ancient bones, mummies, and archaeological wood.',
          'Uranium-235 (²³⁵U): Nuclear power-plant electricity generation.',
          'Industrial pipe leak tracing & sterilizing surgical syringes.',
        ],
      },
    ],
    typesList: [
      {name: 'Chlorine Isotopes', description: '³⁵₁₇Cl (75%) and ³⁷₁₇Cl (25%).', example: 'Weighted average Ar = 35.5.'},
      {name: 'Hydrogen Isotopes', description: 'Protium (¹H), Deuterium (²H), Tritium (³H, radioactive).', example: 'Only element with unique names for its isotopes!'},
      {name: 'Carbon Isotopes', description: '¹²C (98.9%), ¹³C (1.1%), ¹⁴C (radioactive tracer/dating).', example: '¹²C is the global RAM standard.'},
      {name: 'Oxygen Isotopes', description: '¹⁶O (99.76%), ¹⁷O, ¹⁸O.', example: 'Used tracing ancient Earth climate.'},
    ],
    characteristics: [
      'Ar carries NO units—it is a pure relative ratio against 1/12 of a ¹²C atom.',
      'Percentages of all natural isotopes of an element always sum to exactly 100%.',
      'If an element’s Ar sits closest to one isotope (e.g. Copper 63.5 between 63 & 65), that isotope is MORE abundant!',
    ],
    advantages: [
      'Life-saving cancer therapy (Co-60), sterile medical supplies, and accurate fossil dating.',
    ],
    disadvantages: [
      'Unshielded radioisotopes emit ionizing radiation damaging DNA, triggering burns, cancers, and genetic mutations.',
    ],
    table: {
      title: 'Neutron Comparison Across Common Element Isotopes',
      headers: ['Isotope', 'Protons (Z)', 'Mass Number (A)', 'Neutrons (A − Z)', 'Key Fact'],
      rows: [
        ['¹₁H (Protium)', '1', '1', '0', 'NO neutrons at all!'],
        ['²₁H (Deuterium)', '1', '2', '1', 'Forms heavy water D₂O'],
        ['³₁H (Tritium)', '1', '3', '2', 'Radioactive hydrogen'],
        ['³⁵₁₇Cl', '17', '35', '18', '75% natural abundance'],
        ['³⁷₁₇Cl', '17', '37', '20', '25% natural abundance'],
      ],
    },
    diagram: {
      title: 'Weighted Average Scale for Natural Chlorine (Ar = 35.5)',
      ascii:
        '     [ Cl-35 : 75% ]                              [ Cl-37 : 25% ]\n' +
        '  ======(35.0)=======^============================(37.0)======\n' +
        '                     35.5  <-- Balanced much closer to Cl-35!',
      description: 'Because Cl-35 is three times more abundant than Cl-37, the weighted average pulls cleanly to 35.5.',
    },
    workedExamples: [
      {
        problem: 'Natural copper consists of two isotopes: ⁶³Cu and ⁶⁵Cu. Given copper’s relative atomic mass is 63.5, calculate the percentage abundance of each isotope.',
        steps: [
          'Let % of ⁶³Cu = x; then % of ⁶⁵Cu = (100 − x).',
          'Weighted formula: [63x + 65(100 − x)] ÷ 100 = 63.5.',
          'Multiply by 100: 63x + 6500 − 65x = 6350 → −2x = −150 → x = 75%.',
          'Therefore ⁶⁵Cu = 100 − 75 = 25%.',
        ],
        answer: '⁶³Cu = 75% and ⁶⁵Cu = 25%.',
      },
      {
        problem: 'Calculate the Relative Molecular Mass (Mr) of CuSO₄·5H₂O (Cu=63.5, S=32, O=16, H=1).',
        steps: [
          'CuSO₄ = 63.5 + 32 + 4(16) = 159.5.',
          '5H₂O = 5 × [2(1) + 16] = 5 × 18 = 90.',
          'Total Mr = 159.5 + 90 = 249.5.',
        ],
        answer: 'Mr(CuSO₄·5H₂O) = 249.5.',
      },
    ],
    keyPoints: [
      'Isotopes = same Z (protons/electrons), different A (neutrons).',
      'Same electrons → IDENTICAL chemical properties; different mass → slight physical difference.',
      'Ar = Σ(mass × % abundance) ÷ 100 (NO units!).',
      'Protium (¹₁H) is the ONLY ordinary atom with ZERO neutrons.',
      'Uses: Co-60 (cancer), I-131 (thyroid), C-14 (archaeological dating).',
    ],
    topicSummary:
      'Isotopy explains non-integer Periodic Table atomic masses via weighted averages of natural isotopes measured in mass spectrometers. While shared electron configurations give isotopes identical chemical reactions, controlled radioisotopes serve vital roles in medicine, industry, and archaeology.',
    practiceQuestions: [
      {question: 'Why do isotopes of the same element exhibit identical chemical properties yet slightly different densities?', answer: 'Chemical reactivity depends on electron configuration (identical because Z is equal); physical properties like density and diffusion speed depend on atomic mass (which differs due to neutrons).'},
      {question: 'Natural boron contains 20% ¹⁰B and 80% ¹¹B. Calculate the relative atomic mass of boron.', answer: 'Ar = [(10 × 20) + (11 × 80)] ÷ 100 = (200 + 880) ÷ 100 = 10.8.'},
      {question: 'State the exact proton, neutron, and electron counts of ²³⁵₉₂U and ²³⁸₉₂U.', answer: 'Both have 92 protons & 92 electrons; U-235 has 143 neutrons, U-238 has 146 neutrons.'},
      {question: 'Name one radioisotope used in: (a) cancer radiotherapy, (b) dating ancient wood, (c) thyroid imaging.', answer: '(a) Cobalt-60, (b) Carbon-14, (c) Iodine-131.'},
      {question: 'Calculate the relative formula mass (Mr) of Al₂(SO₄)₃ (Al=27, S=32, O=16).', answer: '2(27) + 3[32 + 64] = 54 + 3(96) = 54 + 288 = 342.'},
      {question: 'Why is ¹²C chosen as the modern reference standard for relative atomic masses?', answer: 'It is abundant, solid, easy to handle in mass spectrometers, and gives exact whole-number or convenient masses close to hydrogen = 1.'},
    ],
  },
  {
    id: 'ss1-chemistry-t1-s5',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'chemistry',
    order: 8,
    title: 'Electronic Configuration (s, p, d, f)',
    summary:
      'Orbitals (s, p, d, f) and electron capacities, Aufbau principle (filling order), Pauli exclusion principle, Hund’s rule of maximum multiplicity, and quantum transition-metal exceptions (Cr, Cu).',
    readMinutes: 18,
    notes: [],
    introduction:
      'Why does Potassium (Z=19) drop its 19th electron straight into the 4s subshell BEFORE filling 3d—and why do Chromium and Copper break the textbook rule to stay extra stable? Moving from simple 2,8,8 circles into real 3D s, p, d, f orbitals explains colours of copper salts, magnetism, and the true shape of the Periodic Table!',
    definitions: [
      {term: 'Atomic Orbital', meaning: 'A 3D region of space around an atomic nucleus with maximum (~95%) probability of finding an electron (holds at most 2 electrons).'},
      {term: 'Subshell (s, p, d, f)', meaning: 'Sub-divisions within main shells: s (1 orbital, max 2e⁻), p (3 orbitals, max 6e⁻), d (5 orbitals, max 10e⁻), f (7 orbitals, max 14e⁻).'},
      {term: 'Aufbau Principle', meaning: 'Electrons always occupy the LOWEST available energy subshell FIRST before moving into higher energy subshells (1s → 2s → 2p → 3s → 3p → 4s → 3d…).'},
      {term: 'Pauli Exclusion Principle', meaning: 'No single orbital may hold more than TWO electrons, and those two electrons must have OPPOSITE spins (↑↓).'},
      {term: 'Hund’s Rule', meaning: 'When filling equal-energy degenerate orbitals (e.g. px, py, pz), electrons occupy them SINGLY with parallel spins (↑ ↑ ↑) first before pairing up.'},
      {term: 'Valence Shell', meaning: 'The outermost main principal shell holding electrons participating directly in chemical bonding.'},
      {term: 'Paramagnetic vs Diamagnetic', meaning: 'Paramagnetic atoms hold unpaired electrons attracted gently to magnets; diamagnetic atoms have ALL electrons paired.'},
      {term: 'Half-Filled Stability', meaning: 'Exactly half-filled (d⁵) or completely filled (d¹⁰) d-subshells possess extra stability—explaining Cr (4s¹3d⁵) and Cu (4s¹3d¹⁰)!'},
    ],
    formulas: [
      {label: 'Aufbau Filling Sequence', expression: '1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p → 5s → 4d'},
    ],
    sections: [
      {
        heading: 'Subshell Capacities & Classic Shapes',
        paragraphs: ['Each orbital holds strictly 2 paired electrons maximum:'],
        bullets: [
          's-subshell: Spherical shape, 1 orbital → max 2 electrons.',
          'p-subshell: Dumbbell shape along x, y, z axes, 3 orbitals → max 6 electrons.',
          'd-subshell: Cloverleaf shapes, 5 orbitals → max 10 electrons.',
          'f-subshell: Complex multi-lobed shapes, 7 orbitals → max 14 electrons.',
        ],
      },
      {
        heading: 'The Two Famous Exceptions: Chromium (24) & Copper (29)',
        paragraphs: ['WAEC & JAMB test these two elements relentlessly—memorize them cold!'],
        bullets: [
          'Chromium (Z = 24): Expected [Ar] 4s² 3d⁴ → ACTUAL: [Ar] 4s¹ 3d⁵ (half-filled 3d⁵ gives extra symmetry stability!).',
          'Copper (Z = 29): Expected [Ar] 4s² 3d⁹ → ACTUAL: [Ar] 4s¹ 3d¹⁰ (completely filled 3d¹⁰ gives extra stability!).',
          'Ion trick for transition metals: Always REMOVE 4s electrons FIRST before 3d (e.g. Fe = [Ar] 4s² 3d⁶ → Fe²⁺ = [Ar] 3d⁶; Fe³⁺ = [Ar] 3d⁵!).',
        ],
      },
    ],
    typesList: [
      {name: 's-Block Elements', description: 'Outermost electrons enter s-orbital (Groups 1 & 2).', example: 'Na (3s¹), Mg (3s²), Ca (4s²).'},
      {name: 'p-Block Elements', description: 'Outermost electrons enter p-orbitals (Groups 13–18).', example: 'C (2p²), N (2p³), O (2p⁴), Cl (3p⁵).'},
      {name: 'd-Block (Transition Metals)', description: 'Partially filled d-subshells → coloured ions & catalysts.', example: 'Fe, Cu, Cr, Zn, Mn.'},
      {name: 'Noble Gas Core Shorthand', description: 'Shortens long configurations cleanly.', example: 'K (19) = [Ar] 4s¹  (where [Ar] = 1s² 2s² 2p⁶ 3s² 3p⁶).'},
    ],
    characteristics: [
      'Nitrogen (1s² 2s² 2p³) has THREE unpaired p-electrons (↑ ↑ ↑) by Hund’s Rule!',
      'Oxygen (1s² 2s² 2p⁴) pairs its 4th p-electron leaving TWO unpaired electrons (↑↓ ↑ ↑).',
      'Group number (for s & p blocks) equals outer valence electron count; Period number equals highest shell n.',
    ],
    advantages: [
      's, p, d, f notation accurately predicts magnetic behaviour, coloured transition complexes, and variable oxidation states (e.g. Fe²⁺ vs Fe³⁺).',
    ],
    disadvantages: [
      'Students forgetting the 4s-before-3d filling rule or Cr/Cu exceptions lose quick objective marks.',
    ],
    table: {
      title: 'Subshell Types, Orbitals & Maximum Electron Capacities',
      headers: ['Subshell', 'Number of Orbitals', 'Max Electrons', 'Basic Shape', 'Starts at Shell n'],
      rows: [
        ['s', '1', '2', 'Spherical', 'n = 1 (1s)'],
        ['p', '3 (px, py, pz)', '6', 'Dumbbell', 'n = 2 (2p)'],
        ['d', '5', '10', 'Cloverleaf', 'n = 3 (3d)'],
        ['f', '7', '14', 'Complex', 'n = 4 (4f)'],
      ],
    },
    diagram: {
      title: 'Hund’s Rule Orbital Box Diagram for Nitrogen (Z=7) vs Oxygen (Z=8)',
      ascii:
        '  Nitrogen (2p³):   [ ↑ ] [ ↑ ] [ ↑ ]   (3 unpaired — singly first!)\n' +
        '  Oxygen   (2p⁴):   [↑↓ ] [ ↑ ] [ ↑ ]   (2 unpaired — pairs 4th e-!)\n' +
        '                      px    py    pz',
      description: 'Hund’s rule maximizes unpaired parallel spins inside degenerate p-orbitals before pairing electrons with opposite spins.',
    },
    workedExamples: [
      {
        problem: 'Write the full s, p, d electronic configuration of: (a) Calcium (Z=20), (b) Iron atom (Z=26), and (c) Iron(III) ion Fe³⁺.',
        steps: [
          '(a) Ca (20e⁻): 1s² 2s² 2p⁶ 3s² 3p⁶ 4s².',
          '(b) Fe (26e⁻): 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶.',
          '(c) Fe³⁺ removes 3 electrons—ALWAYS pull 4s² FIRST, then one 3d → 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ (stable half-filled!).',
        ],
        answer: '(a) Ca: [Ar] 4s²; (b) Fe: [Ar] 4s² 3d⁶; (c) Fe³⁺: [Ar] 3d⁵.',
      },
    ],
    keyPoints: [
      'Max electrons: s=2, p=6, d=10, f=14.',
      'Filling order: 1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p.',
      'Pauli = max 2 opposite-spin e⁻ per orbital; Hund = singly first before pairing!',
      'Exceptions: Cr (24) = [Ar] 4s¹ 3d⁵ | Cu (29) = [Ar] 4s¹ 3d¹⁰.',
      'When forming transition metal ions, ALWAYS remove 4s electrons FIRST!',
    ],
    topicSummary:
      'Orbitals (s, p, d, f) governed by Aufbau filling, Pauli’s exclusion limit, and Hund’s rule map every element’s true electronic structure—explaining Period/Group placement, magnetic properties, Cr/Cu stability exceptions, and transition metal ion charges.',
    practiceQuestions: [
      {question: 'State the Aufbau principle, Pauli exclusion principle, and Hund’s rule in one sentence each.', answer: 'Aufbau: electrons fill lowest-energy orbitals first. Pauli: max 2 opposite-spin electrons per orbital. Hund: degenerate orbitals fill singly with parallel spins before pairing.'},
      {question: 'Write the full s, p, d electronic configuration of Chlorine (Z=17) and state its Period and Group.', answer: '1s² 2s² 2p⁶ 3s² 3p⁵ → Period 3 (highest n=3), Group 7/17 (7 outer valence electrons).'},
      {question: 'Explain why Chromium (Z=24) adopts [Ar] 4s¹ 3d⁵ instead of [Ar] 4s² 3d⁴.', answer: 'An exactly half-filled 3d⁵ subshell possesses lower energy and extra exchange-symmetry stability.'},
      {question: 'How many unpaired electrons sit inside a ground-state Oxygen atom (Z=8)? Draw/list 2p occupancy.', answer: '1s² 2s² 2px² 2py¹ 2pz¹ → 2 unpaired electrons.'},
      {question: 'Write the electronic configuration of Cu²⁺ (Z=29).', answer: 'Cu = [Ar] 4s¹ 3d¹⁰ → remove 4s¹ first, then one 3d → Cu²⁺ = [Ar] 3d⁹.'},
      {question: 'Why does the 4s orbital fill BEFORE the 3d orbital?', answer: 'Because 4s sits slightly lower in energy than 3d in empty neutral atoms due to orbital penetration near the nucleus.'},
    ],
  },
];
