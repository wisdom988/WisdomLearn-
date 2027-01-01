import type {LessonTopic} from '../../types';

export const BS_SS1_T1_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-basic-science-t1-s1',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'basic-science',
    order: 2,
    title: 'Measurement, Error & Scientific Method',
    summary: 'Mastering SI base and derived units, measuring instruments, precision vs accuracy, systematic/random errors, and the stages of scientific inquiry.',
    readMinutes: 14,
    notes: ['Always record both a numerical value AND its SI unit—a bare number like "25" is scientifically meaningless.'],
    introduction:
      'Modern science relies on careful **measurement** and repeatable **experimentation** rather than guesswork. Whether weighing salt in a Lagos laboratory, timing a falling ball, or verifying a medicine dose, scientists communicate using universal **SI units** and honest **error analysis**.',
    definitions: [
      {term: 'SI Units', meaning: 'International System of Units standardized worldwide (e.g., metre, kilogram, second, kelvin, ampere, mole, candela).'},
      {term: 'Accuracy', meaning: 'How close a measured value sits to the **true or accepted value**.'},
      {term: 'Precision', meaning: 'How closely repeated measurements **agree with one another** (even if offset by a faulty scale).'},
      {term: 'Systematic Error', meaning: 'Consistent repeatable bias pushing readings in one direction (e.g., zero error on a balance or bent ruler tip).'},
      {term: 'Random Error', meaning: 'Unpredictable scatter above and below the true value caused by reaction timing, drafts, or slight parallax.'},
      {term: 'Hypothesis', meaning: 'A testable, falsifiable prediction proposed to explain an observation before running an experiment.'},
    ],
    formulas: [
      {label: 'Percentage Error', expression: '% Error = (|Measured − True| / True) × 100%', notes: 'Smaller percentage error signals higher experimental accuracy.'},
      {label: 'Mean (Average) Value', expression: 'x̄ = (x₁ + x₂ + … + xₙ) / n', notes: 'Taking multiple readings and averaging cuts down random error.'},
    ],
    sections: [
      {
        heading: 'Stages of the Scientific Method',
        paragraphs: ['Scientists investigate problems systematically through six linked steps:'],
        bullets: [
          'Observation: Noticing a curious pattern or question in nature.',
          'Hypothesis: Framing a clear testable statement predicting an outcome.',
          'Experimentation: Testing one independent variable while keeping control variables constant.',
          'Data Collection & Analysis: Recording measurements honestly in tables and graphs.',
          'Conclusion: Accepting, refining, or rejecting the hypothesis based on evidence.',
          'Communication / Peer Review: Publishing results so other labs can verify and repeat.',
        ],
      },
      {
        heading: 'Choosing the Right Laboratory Instrument',
        paragraphs: ['Match tool resolution to object size: use a **metre rule** (0.1 cm) for desks, **Vernier calipers** (0.01 cm) for pipe diameters, **micrometer screw gauge** (0.001 cm) for wire thickness, and **digital balance** for mass.'],
      },
    ],
    typesList: [
      {name: 'Fundamental (Base) Quantities', description: 'Independent quantities defining all others.', example: 'Length (m), Mass (kg), Time (s), Temp (K), Current (A).'},
      {name: 'Derived Quantities', description: 'Combinations of base quantities.', example: 'Speed (m/s), Area (m²), Density (kg/m³), Force (N).'},
      {name: 'Parallax Error', description: 'Reading a scale at a slanted eye angle instead of straight level.', example: 'Read liquid meniscus flat at eye level.'},
      {name: 'Zero Error', description: 'Instrument pointer failing to rest at exact 0 before measurement.', example: 'Subtract +0.2 mm zero error from final reading.'},
    ],
    characteristics: [
      'Controlled experiments change only ONE independent variable at a time.',
      'Repeated trials lower random error and expose wild outliers.',
      'SI prefixes (kilo, centi, milli, micro) scale values cleanly in powers of 10.',
    ],
    advantages: [
      'Universal SI units allow scientists across continents to share exact recipes and data.',
      'Honest uncertainty reporting prevents faulty engineering bridges and wrong doses.',
    ],
    disadvantages: [
      'Human reaction time limits manual stopwatch precision (~0.2 s).',
      'Systematic zero errors remain hidden unless instruments are calibrated regularly.',
    ],
    table: {
      title: 'Common SI Base Quantities & Measuring Tools',
      headers: ['Quantity', 'SI Unit (Symbol)', 'Typical Instrument'],
      rows: [
        ['Length', 'metre (m)', 'Metre rule, Vernier calipers, micrometer'],
        ['Mass', 'kilogram (kg)', 'Beam / digital electronic balance'],
        ['Time', 'second (s)', 'Stopwatch / digital timer'],
        ['Temperature', 'kelvin (K)', 'Liquid-in-glass / digital thermometer'],
        ['Electric Current', 'ampere (A)', 'Ammeter'],
      ],
    },
    diagram: {
      title: 'Accuracy vs Precision Dartboard',
      ascii: 'Low Acc / High Prec     High Acc / High Prec\n   ( ooo )                 (  *  )\n   (     )                 ( ooo )\nTight cluster off-centre   Tight cluster on bullseye',
      description: 'Precision measures tightness of repeated readings; accuracy measures closeness to the true target.',
    },
    workedExamples: [
      {
        problem: 'A student measures the boiling point of pure water at 1 atm as 98.5 °C instead of 100.0 °C. Calculate the percentage error.',
        steps: [
          'Absolute error = |98.5 − 100.0| = 1.5 °C.',
          '% Error = (1.5 / 100.0) × 100% = 1.5%.',
        ],
        answer: 'Percentage error = 1.5%.',
      },
    ],
    keyPoints: [
      'Always state both magnitude and SI unit for physical readings.',
      'Read scales straight on (level with meniscus) to eliminate parallax error.',
      'Repeat trials and average readings to reduce random errors; calibrate to fix systematic errors.',
    ],
    topicSummary: 'Accurate SI measurement, calibrated error checks, and controlled scientific testing form the reliable backbone of every science discipline.',
    practiceQuestions: [
      {question: 'Distinguish between accuracy and precision in laboratory measurements.', answer: 'Accuracy is closeness to the true accepted value; precision is how closely repeated measurements agree with one another.'},
      {question: 'State the SI base unit and symbol for mass, temperature, and electric current.', answer: 'Mass: kilogram (kg); Temperature: kelvin (K); Electric current: ampere (A).'},
      {question: 'A length measured as 19.6 cm has a true value of 20.0 cm. Calculate the percentage error.', answer: '(|19.6 − 20.0| / 20.0) × 100% = (0.4 / 20.0) × 100% = 2.0%.'},
      {question: 'What causes parallax error and how is it prevented?', answer: 'Viewing a scale or liquid meniscus from an angle; prevent by keeping eyes directly perpendicular/level with the mark.'},
      {question: 'Give one example of a systematic error and one of a random error.', answer: 'Systematic: unzeroed digital balance (+0.3 g offset). Random: slight human reaction delay pressing a stopwatch.'},
      {question: 'Why must a controlled experiment vary only one independent variable at a time?', answer: 'So any observed change in the dependent variable can be confidently attributed strictly to that single tested factor.'},
    ],
  },
  {
    id: 'ss1-basic-science-t1-s2',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'basic-science',
    order: 3,
    title: 'Atomic Structure & Periodic Trends',
    summary: 'Exploring protons, neutrons, electrons, isotopes, electron shells (2,8,8), atomic/mass numbers, and trends across groups and periods.',
    readMinutes: 15,
    notes: ['Atomic number (Z) uniquely defines an element—changing Z changes the element itself!'],
    introduction:
      'Every drop of river water, grain of iron ore, and breath of oxygen consists of unimaginably tiny building blocks called **atoms**. Inside each atom sits a dense positively charged **nucleus** ringed by rapidly moving **electrons** arranged in neat shells that dictate chemical reactivity.',
    definitions: [
      {term: 'Atom', meaning: 'Smallest electrically neutral particle of an element that retains its chemical properties.'},
      {term: 'Atomic Number (Z)', meaning: 'Number of **protons** in the nucleus (equal to electrons in a neutral atom).'},
      {term: 'Mass Number (A)', meaning: 'Sum of **protons + neutrons** inside the atomic nucleus (A = Z + N).'},
      {term: 'Isotopes', meaning: 'Atoms of the same element sharing the same **proton number (Z)** but different **neutron numbers (A)**.'},
      {term: 'Valence Electrons', meaning: 'Electrons sitting in the **outermost shell**, governing bonding and valency.'},
      {term: 'Periodic Law', meaning: 'Properties of elements recur periodically when arranged in order of increasing **atomic number**.'},
    ],
    formulas: [
      {label: 'Neutron Count', expression: 'N = A − Z', notes: 'Subtract atomic number (Z) from mass number (A).'},
      {label: 'Maximum Electrons per Shell', expression: '2n²  (Shell 1 = 2, Shell 2 = 8, Shell 3 = 18)', notes: 'For elements 1–20, simple shell filling follows 2, 8, 8, 2.'},
    ],
    sections: [
      {
        heading: 'Subatomic Particles Compared',
        paragraphs: ['Protons (+1, mass 1) and neutrons (0, mass 1) sit packed inside the tiny nucleus, accounting for >99.9% of atomic mass, while tiny electrons (−1, mass ≈ 1/1836) orbit in vast outer energy shells.'],
      },
      {
        heading: 'Key Trends Across the Periodic Table',
        paragraphs: ['Moving **left → right across a Period**: atomic radius **decreases** (stronger nuclear pull), metallic character decreases, and electronegativity increases. Moving **top → bottom down a Group**: extra shells increase atomic radius; Group I metals get **more reactive** while Group VII halogens get **less reactive**.'],
      },
    ],
    typesList: [
      {name: 'Group I — Alkali Metals', description: 'Soft reactive metals with 1 valence electron (form +1 ions).', example: 'Li, Na, K.'},
      {name: 'Group VII — Halogens', description: 'Reactive non-metals with 7 valence electrons (form −1 ions).', example: 'F, Cl, Br, I.'},
      {name: 'Group 0 — Noble Gases', description: 'Unreactive monatomic gases with completely full outer shells.', example: 'He, Ne, Ar.'},
      {name: 'Isotopes', description: 'Same chemical behaviour, slightly different physical mass.', example: '³⁵Cl and ³⁷Cl; ¹²C and ¹⁴C.'},
    ],
    characteristics: [
      'Neutral atoms always have equal counts of protons and electrons.',
      'Elements in the same **Group** share the same valence electron count and chemical family traits.',
      'Elements in the same **Period** share the same number of occupied electron shells.',
    ],
    advantages: [
      'Periodic trends let chemists predict reactivity of unfamiliar elements instantly.',
      'Radioactive isotopes aid cancer therapy, sterilization, and archaeological dating.',
    ],
    disadvantages: [
      'Simple 2,8,8 rules stop working strictly above calcium (Z = 20) where d-orbitals start filling.',
    ],
    table: {
      title: 'Three Fundamental Subatomic Particles',
      headers: ['Particle', 'Location', 'Relative Charge', 'Relative Mass'],
      rows: [
        ['Proton', 'Nucleus', '+1', '1'],
        ['Neutron', 'Nucleus', '0 (neutral)', '1'],
        ['Electron', 'Outer shells', '−1', '1/1836 (negligible)'],
      ],
    },
    diagram: {
      title: 'Bohr Shell Diagram for Sodium (Z = 11: 2, 8, 1)',
      ascii: '            . - ~ ~ - .\n        , \'   (e-)    \' ,\n      ,   (  [11p+]  )   ,\n     ,    (  [12n⁰]  )    ,\n      ,  2 inner, 8 mid  ,\n        \' ,  1 outer   , \'\n            \' - , , - \'',
      description: 'Sodium holds 2 electrons in K-shell, 8 in L-shell, and 1 loosely bound valence electron in M-shell.',
    },
    workedExamples: [
      {
        problem: 'Chlorine has atomic number 17 and mass number 35. Find its protons, neutrons, electrons, shell configuration, group, and period.',
        steps: [
          'Protons = Z = 17; neutral Electrons = 17.',
          'Neutrons = A − Z = 35 − 17 = 18.',
          'Electron shells = 2, 8, 7 → 3 shells (**Period 3**), 7 outer electrons (**Group VII**).',
        ],
        answer: '17p, 18n, 17e; configuration 2,8,7; Period 3, Group VII (Halogen).',
      },
    ],
    keyPoints: [
      'Atomic number Z = protons; Mass number A = protons + neutrons.',
      'Same Group = same outer electrons; same Period = same number of shells.',
      'Group I metals get more reactive down the group; Group VII halogens get less reactive.',
    ],
    topicSummary: 'Atomic structure and periodic shell patterns explain why elements behave, react, and group cleanly across the Periodic Table.',
    practiceQuestions: [
      {question: 'An atom has Z = 12 and A = 24. State its protons, neutrons, electrons, and shell arrangement.', answer: '12 protons, 12 neutrons, 12 electrons; shell arrangement 2, 8, 2 (Magnesium: Period 3, Group II).'},
      {question: 'Define isotopes and give one example.', answer: 'Atoms of the same element with equal proton numbers but different neutron/mass numbers, e.g., Carbon-12 and Carbon-14.'},
      {question: 'Why are noble gases (Group 0) chemically unreactive?', answer: 'Their outermost electron shells are completely full (duplet for He, octet for others), so they rarely gain, lose, or share electrons.'},
      {question: 'How does atomic radius change moving left to right across Period 3?', answer: 'It decreases because nuclear charge rises while electrons enter the same shell, pulling electrons closer.'},
      {question: 'Which is more reactive: Potassium (Z=19) or Sodium (Z=11)? Explain why.', answer: 'Potassium, because its single outer electron sits further from the nucleus with more inner shielding, so it is lost far more easily.'},
      {question: 'Find the mass number of an atom containing 15 protons and 16 neutrons.', answer: 'A = Z + N = 15 + 16 = 31 (Phosphorus-31).'},
    ],
  },
  {
    id: 'ss1-basic-science-t1-s3',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'basic-science',
    order: 4,
    title: 'Chemical Bonding & Everyday Compounds',
    summary: 'Distinguishing ionic, covalent, and metallic bonds and linking bonding type directly to melting point, solubility, and electrical conductivity.',
    readMinutes: 14,
    notes: ['Atoms bond purely to attain a stable full outer electron shell (noble-gas octet/duplet)!'],
    introduction:
      'Why does table salt (**NaCl**) dissolve easily in soup and conduct electricity when melted, whereas cooking oil and plastic never conduct? The answer lies inside **chemical bonding**—how atoms **transfer, share, or pool** their outer electrons.',
    definitions: [
      {term: 'Chemical Bond', meaning: 'Strong electrostatic attraction holding atoms or ions together inside a compound or element.'},
      {term: 'Ionic (Electrovalent) Bond', meaning: 'Complete **transfer** of electrons from a metal to a non-metal forming oppositely charged ions.'},
      {term: 'Covalent Bond', meaning: '**Mutual sharing** of pairs of valence electrons between non-metal atoms.'},
      {term: 'Metallic Bond', meaning: 'Attraction between fixed positive metal ions and a **mobile "sea" of delocalized electrons**.'},
      {term: 'Hydrogen Bond', meaning: 'Special strong dipole attraction between H (bonded to F, O, or N) giving water its high boiling point.'},
    ],
    formulas: [
      {label: 'Ionic Formula Criss-Cross', expression: 'Mg²⁺  +  2Cl⁻  →  MgCl₂', notes: 'Total positive charge MUST cancel total negative charge to zero.'},
    ],
    sections: [
      {
        heading: 'How Bonding Controls Everyday Properties',
        paragraphs: ['Strong ionic lattices (NaCl, CaO) demand huge heat to break → **high melting points**, brittle crystals, conduct electricity ONLY when **molten or aqueous**. Simple covalent molecules (H₂O, CO₂, CH₄) have weak forces between molecules → **low melting points**, gases/liquids, generally **non-conductors**.'],
      },
      {
        heading: 'Why Metals Bend and Conduct Electricity',
        paragraphs: ['Because metallic ions slide smoothly past one another inside the mobile electron sea, copper wires bend cleanly without shattering (**malleable/ductile**) and carry electricity effortlessly.'],
      },
    ],
    typesList: [
      {name: 'Ionic Compounds', description: 'Metal + non-metal electrostatic crystal lattice.', example: 'NaCl, MgO, CaCO₃.'},
      {name: 'Covalent Molecules', description: 'Non-metal + non-metal shared electron pairs.', example: 'H₂O, O₂, CO₂, CH₄.'},
      {name: 'Giant Covalent Networks', description: 'Millions of atoms covalently locked in 3D lattices.', example: 'Diamond (hardest), Graphite (conducts), SiO₂ (sand).'},
      {name: 'Metallic Solids', description: 'Positive cations bathed in delocalized electrons.', example: 'Iron, Copper, Aluminium.'},
    ],
    characteristics: [
      'Electrons are transferred in ionic bonds, shared in covalent bonds, delocalized in metals.',
      'Neutral compounds always carry zero net electrical charge.',
      'Double covalent bonds share 4 electrons (O=O); triple bonds share 6 (N≡N).',
    ],
    advantages: [
      'Ionic salts supply vital electrolytes for nerve and muscle signals.',
      'Covalent plastics, fuels, and medicines shape modern life.',
    ],
    disadvantages: [
      'Solid ionic crystals shatter easily when hammered because like charges align and repel.',
    ],
    table: {
      title: 'Ionic vs Covalent vs Metallic Compounds',
      headers: ['Property', 'Ionic', 'Simple Covalent', 'Metallic'],
      rows: [
        ['Bonding', 'Electron transfer (metal + non-metal)', 'Electron sharing (non-metals)', 'Sea of delocalized electrons'],
        ['Melting Point', 'Very high', 'Low (often gas/liquid)', 'Generally high'],
        ['Conducts Solid?', 'No (ions locked)', 'No', 'Yes (free electrons)'],
        ['Conducts Molten/Aq?', 'Yes (mobile ions)', 'No (except acids)', 'Yes'],
        ['Water Solubility', 'Usually soluble', 'Usually insoluble', 'Insoluble'],
      ],
    },
    diagram: {
      title: 'Ionic Electron Transfer (Na + Cl → NaCl)',
      ascii: '  Na (2,8,1)  --[1 e-]-->  Cl (2,8,7)\n     |                         |\n  Na⁺ (2,8)   [Electrostatic]  Cl⁻ (2,8,8)',
      description: 'Sodium loses 1 electron to reach octet; chlorine gains 1 electron, and opposite charges attract strongly.',
    },
    workedExamples: [
      {
        problem: 'Write the chemical formula for the ionic compound formed between Aluminium (Al³⁺) and Oxygen (O²⁻).',
        steps: [
          'Write ion charges: Al³⁺ and O²⁻.',
          'Find least common charge multiple = 6 → need 2 × Al³⁺ (+6) and 3 × O²⁻ (−6).',
          'Criss-cross charges to subscripts: **Al₂O₃**.',
        ],
        answer: 'Al₂O₃ (Aluminium oxide).',
      },
    ],
    keyPoints: [
      'Ionic bonds transfer electrons; covalent bonds share pairs; metallic bonds share a sea of electrons.',
      'Ionic solids conduct only when molten or dissolved in water (mobile ions).',
      'Graphite is the rare non-metal covalent solid that conducts electricity via free π-electrons.',
    ],
    topicSummary: 'Electron transfer, sharing, and delocalization create distinct chemical bonds explaining melting points, solubility, and conductivity.',
    practiceQuestions: [
      {question: 'State the difference between ionic and covalent bonding.', answer: 'Ionic bonding transfers electrons from metal to non-metal forming ions; covalent bonding shares electron pairs between non-metal atoms.'},
      {question: 'Why does solid NaCl NOT conduct electricity while molten NaCl does?', answer: 'In solid NaCl, ions are locked inside the crystal lattice; when molten, Na⁺ and Cl⁻ ions move freely to carry charge.'},
      {question: 'Write the formula of calcium chloride (Ca²⁺ and Cl⁻) and name its bond type.', answer: 'CaCl₂ — ionic (electrovalent) bond.'},
      {question: 'Explain why metals like copper are both malleable and good electrical conductors.', answer: 'Delocalized electrons carry electric charge freely, and metal cation layers slide smoothly without breaking metallic bonds.'},
      {question: 'Why does water have a much higher boiling point than methane (CH₄) despite similar molar mass?', answer: 'Water forms strong intermolecular hydrogen bonds between molecules, needing extra heat energy to separate.'},
      {question: 'Name one giant covalent substance that conducts electricity and explain why.', answer: 'Graphite, because each carbon bonds to only 3 others, leaving 1 delocalized mobile electron per atom.'},
    ],
  },
  {
    id: 'ss1-basic-science-t1-s4',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'basic-science',
    order: 5,
    title: 'Cell Biology & Transport Mechanisms',
    summary: 'Examining eukaryotic organelles, plant vs animal cells, and membrane transport via diffusion, osmosis, active transport, plasmolysis, and turgor.',
    readMinutes: 15,
    notes: ['Diffusion and osmosis are passive (ZERO ATP energy needed); active transport requires ATP energy!'],
    introduction:
      'Every living organism runs inside tiny membrane-bound factories called **cells**. Cells constantly pull in oxygen, water, and nutrients while pushing out wastes through **selective membranes**—keeping plant leaves crisp and human red blood cells safely balanced.',
    definitions: [
      {term: 'Selectively Permeable Membrane', meaning: 'Plasma membrane permitting tiny molecules like water to pass easily while controlling larger solutes.'},
      {term: 'Diffusion', meaning: 'Passive net movement of particles from **higher to lower concentration** down a gradient.'},
      {term: 'Osmosis', meaning: 'Passive movement of **water molecules** from dilute (high water potential) to concentrated solution across a semi-permeable membrane.'},
      {term: 'Active Transport', meaning: 'Pumping ions/glucose **against** a concentration gradient (low → high) using cellular **ATP energy**.'},
      {term: 'Plasmolysis', meaning: 'Shrinking of plant cell cytoplasm away from its rigid wall in a strong hypertonic salt/sugar solution.'},
      {term: 'Haemolysis', meaning: 'Bursting of animal red blood cells placed in pure distilled water (no cell wall!).'},
    ],
    formulas: [
      {label: 'Osmosis Direction Rule', expression: 'Water moves:  Dilute (Hypotonic)  →  Concentrated (Hypertonic)', notes: 'Equal concentration on both sides = Isotonic (zero net flow).'},
    ],
    sections: [
      {
        heading: 'Core Eukaryotic Organelles',
        paragraphs: ['The **nucleus** stores DNA; **mitochondria** perform aerobic respiration generating ATP; **ribosomes** assemble proteins; **chloroplasts** (plants) drive photosynthesis; and the **cell wall** (cellulose in plants) prevents bursting.'],
      },
      {
        heading: 'Why Plant Stems Stand Upright',
        paragraphs: ['Water enters plant root hairs by **osmosis**, filling large central vacuoles so cells turn **turgid**—giving soft stems crisp mechanical support! When soil dries, plasmolysis wilts leaves.'],
      },
    ],
    typesList: [
      {name: 'Diffusion', description: 'Gas exchange in lungs & scent spreading across rooms.', example: 'O₂ entering blood across alveoli.'},
      {name: 'Osmosis', description: 'Pure water movement across selectively permeable membranes.', example: 'Roots absorbing soil water.'},
      {name: 'Active Transport', description: 'ATP-powered uphill ion uptake.', example: 'Root hairs pumping mineral salts from dilute soil.'},
      {name: 'Prokaryotic vs Eukaryotic', description: 'Bacteria lack membrane-bound nuclei; plants/animals have true nuclei.', example: 'E. coli vs human cheek cell.'},
    ],
    characteristics: [
      'Higher temperature and larger surface area speed up diffusion rapidly.',
      'Cell walls stop plant cells bursting in hypotonic pure water.',
      'Animal cells rely on kidney/osmoregulation to prevent bursting or crenation.',
    ],
    advantages: [
      'Passive diffusion saves enormous cellular ATP energy.',
      'Active transport lets cells hoard scarce minerals even against gradients.',
    ],
    disadvantages: [
      'Salty irrigation water draws water out of crop roots by osmosis, killing plants.',
    ],
    table: {
      title: 'Plant Cell vs Animal Cell Comparison',
      headers: ['Structure', 'Plant Cell', 'Animal Cell'],
      rows: [
        ['Cell Wall', 'Present (cellulose)', 'Absent'],
        ['Chloroplasts', 'Present (in green parts)', 'Absent'],
        ['Vacuole', 'One large central sap vacuole', 'Small temporary or absent'],
        ['Stored Food', 'Starch grains', 'Glycogen granules'],
        ['In Pure Water', 'Becomes firm/turgid', 'Swells & bursts (haemolysis)'],
      ],
    },
    diagram: {
      title: 'Osmosis in a Plant Cell',
      ascii: 'Pure Water (Hypotonic)      Strong Salt (Hypertonic)\n  [========WALL========]      [========WALL========]\n  [ (  FULL VACUOLE  ) ]      [   >(shrunk)<       ]\n       TURGID (Firm)            PLASMOLYSED (Wilted)',
      description: 'Rigid cellulose walls hold pressure cleanly in pure water, while hypertonic solutions pull cytoplasm inward.',
    },
    workedExamples: [
      {
        problem: 'A student places raw peeled potato strips into (A) distilled water and (B) 15% salt solution for 40 minutes. Predict the mass and texture change of each.',
        steps: [
          'In **distilled water (A)**: water potential is higher outside → water enters cells by osmosis → strip gains mass and turns **firm/turgid**.',
          'In **15% salt (B)**: water potential is higher inside cells → water exits cells → strip loses mass and turns **soft/flaccid**.',
        ],
        answer: 'Strip A gains mass (turgid); Strip B loses mass (flaccid/plasmolysed).',
      },
    ],
    keyPoints: [
      'Mitochondria release ATP energy; chloroplasts make glucose; nucleus holds DNA.',
      'Osmosis moves water passively from dilute to concentrated solutions.',
      'Active transport moves substances against a gradient using ATP energy.',
    ],
    topicSummary: 'Cells coordinate vital organelles and balance water/solutes continuously through diffusion, osmosis, and ATP-driven active transport.',
    practiceQuestions: [
      {question: 'State two differences between osmosis and active transport.', answer: 'Osmosis moves only water passively down a gradient with no ATP; active transport moves ions/solutes against a gradient requiring ATP energy.'},
      {question: 'Why do red blood cells burst in pure water while onion cells do not?', answer: 'Onion cells have a strong rigid cellulose cell wall resisting pressure; red blood cells lack a cell wall and rupture (haemolysis).'},
      {question: 'State the functions of: (a) mitochondrion, (b) ribosome, (c) chloroplast.', answer: '(a) Aerobic respiration / ATP release; (b) Protein synthesis; (c) Photosynthesis.'},
      {question: 'What happens to a plant cell placed in strong salt solution?', answer: 'Water leaves the vacuole by osmosis and the cytoplasm shrinks away from the cell wall (plasmolysis).'},
      {question: 'How do plant root hair cells absorb scarce nitrate ions even when soil concentration is lower than inside the root?', answer: 'By active transport using ATP energy from cell respiration.'},
      {question: 'Name two factors that increase the rate of diffusion.', answer: 'Higher temperature, steeper concentration gradient, larger surface area, or shorter diffusion distance.'},
    ],
  },
  {
    id: 'ss1-basic-science-t1-s5',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'basic-science',
    order: 6,
    title: 'Enzymes, Digestion & Balanced Diet',
    summary: 'Connecting biological enzyme catalysts (lock-and-key, pH/temp effects) with human digestion, absorption in villi, and balanced nutrition.',
    readMinutes: 15,
    notes: ['Boiling permanently **denatures** enzymes—never say enzymes are "killed" because they are protein molecules, not living cells!'],
    introduction:
      'A plate of rice, beans, and palm oil cannot enter your bloodstream whole—it must be chopped chemically into **glucose, amino acids, and fatty acids** inside the gut by specialized biological catalysts called **enzymes**.',
    definitions: [
      {term: 'Enzyme', meaning: 'Protein **biological catalyst** speeding up chemical reactions without being permanently used up.'},
      {term: 'Active Site', meaning: 'Specifically shaped pocket on an enzyme matching its substrate like a **lock and key**.'},
      {term: 'Denaturation', meaning: 'Irreversible unfolding of an enzyme’s active site caused by **excessive heat or extreme pH**.'},
      {term: 'Peristalsis', meaning: 'Rhythmic muscular waves squeezing food steadily forward down the oesophagus and intestines.'},
      {term: 'Villi', meaning: 'Millions of finger-like folds lining the small intestine creating huge surface area for absorbing digested nutrients.'},
      {term: 'Balanced Diet', meaning: 'Daily meals containing carbohydrates, proteins, lipids, vitamins, minerals, fibre, and water in correct proportions.'},
    ],
    formulas: [
      {label: 'Core Digestive Breakdown Equations', expression: 'Starch --(Amylase)--> Maltose/Glucose  |  Protein --(Pepsin/Trypsin)--> Amino Acids  |  Lipid --(Lipase)--> Fatty Acids + Glycerol', notes: 'Bile emulsifies large fat droplets physically so lipase works faster!'},
    ],
    sections: [
      {
        heading: 'Enzyme Activity: Temperature & pH',
        paragraphs: ['Human enzymes peak near **37 °C (optimum)**. Too cold slows molecular collisions; above ~45–60 °C heat breaks shape irreversibly (**denaturation**). **Pepsin** prefers acidic stomach pH (~2); **Amylase/Trypsin** prefer neutral-alkaline pH (~7–8).'],
      },
      {
        heading: 'From Mouth to Villus Absorption',
        paragraphs: ['Chewing + salivary amylase start starch breakdown → stomach HCl activates pepsin & kills bacteria → pancreas & bile finish digestion inside duodenum → **villi** absorb glucose/amino acids into blood capillaries and fatty acids into **lacteals**.'],
      },
    ],
    typesList: [
      {name: 'Amylase (Carbohydrase)', description: 'Breaks starch into simple sugars.', example: 'Saliva & pancreatic juice.'},
      {name: 'Pepsin & Trypsin (Proteases)', description: 'Digest proteins into peptides and amino acids.', example: 'Stomach (pepsin, pH 2); duodenum (trypsin, pH 8).'},
      {name: 'Lipase', description: 'Splits emulsified fats into fatty acids + glycerol.', example: 'Pancreas into small intestine.'},
      {name: 'Food Tests', description: 'Reagents confirming key nutrients.', example: 'Iodine (starch → blue-black); Biuret (protein → purple).'},
    ],
    characteristics: [
      'Enzymes are highly **specific**—one enzyme fits one substrate shape.',
      'Enzymes remain unchanged after catalysing millions of reactions.',
      'Bile is NOT an enzyme—it emulsifies lipids and neutralizes stomach acid.',
    ],
    advantages: [
      'Enzymes let digestion happen rapidly at gentle body temperature (37 °C).',
      'Villi lining increases absorptive surface area massively for full energy harvest.',
    ],
    disadvantages: [
      'Unbalanced low-protein or low-vitamin diets cause kwashiorkor, scurvy, or rickets.',
    ],
    table: {
      title: 'Key Human Digestive Enzymes',
      headers: ['Enzyme', 'Secreted Where', 'Substrate → Product', 'Optimum pH'],
      rows: [
        ['Salivary Amylase', 'Mouth', 'Starch → Maltose', '~7 (neutral)'],
        ['Pepsin', 'Stomach', 'Protein → Peptides', '~2 (acidic)'],
        ['Trypsin', 'Pancreas (duodenum)', 'Peptides → Amino acids', '~8 (alkaline)'],
        ['Lipase', 'Pancreas (duodenum)', 'Emulsified lipids → Fatty acids + glycerol', '~8 (alkaline)'],
      ],
    },
    diagram: {
      title: 'Lock-and-Key Enzyme Model',
      ascii: ' [Substrate]  +  [Enzyme active site]  -->  [E-S Complex]\n                                                 |\n                                                 v\n                  [Products Released]  +  [Unchanged Enzyme]',
      description: 'Only the matching substrate fits the active site pocket, speeding breakdown while leaving the enzyme reusable.',
    },
    workedExamples: [
      {
        problem: 'A student tests a boiled starch + amylase mixture with iodine solution and it turns **blue-black**. Explain what happened.',
        steps: [
          'Boiling denatured the protein **amylase**, permanently distorting its active site.',
          'Therefore, amylase **could not break down the starch**, so intact starch stayed present and reacted blue-black with iodine.',
        ],
        answer: 'High heat denatured amylase, leaving starch undigested so iodine turned blue-black.',
      },
    ],
    keyPoints: [
      'Enzymes are reusable protein catalysts sensitive to temperature and pH.',
      'Bile emulsifies fats physically (not an enzyme) and neutralizes stomach acid.',
      'Small-intestine villi maximize surface area for absorbing digested nutrients.',
    ],
    topicSummary: 'Enzymes power rapid digestion at 37 °C, transforming balanced whole meals into absorbable building blocks inside small-intestine villi.',
    practiceQuestions: [
      {question: 'Why does boiling stop salivary amylase from digesting starch?', answer: 'Boiling denatures the protein enzyme, permanently altering its active site shape so starch can no longer bind.'},
      {question: 'State the role of bile in fat digestion.', answer: 'Bile physically emulsifies large fat globules into tiny droplets (increasing surface area for lipase) and neutralizes acidic chyme.'},
      {question: 'List three adaptations of small-intestine villi for efficient absorption.', answer: 'Large surface area, one-cell-thick epithelium for short diffusion path, and rich capillary/lacteal network maintaining a steep gradient.'},
      {question: 'Which reagent tests for (a) starch and (b) protein? State positive colours.', answer: '(a) Iodine solution → blue-black; (b) Biuret reagent → violet/purple.'},
      {question: 'Why does pepsin stop working when chyme enters the alkaline duodenum?', answer: 'Pepsin’s optimum pH is strongly acidic (~pH 2); alkaline pH denatures its active site.'},
      {question: 'Give the end products of complete carbohydrate, protein, and lipid digestion.', answer: 'Glucose (simple sugars), amino acids, and fatty acids + glycerol respectively.'},
    ],
  },
  {
    id: 'ss1-basic-science-t1-s6',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'basic-science',
    order: 7,
    title: 'Forces, Motion & Newton’s Laws',
    summary: 'Linking speed, velocity, acceleration, friction, and Newton’s three laws of motion with step-by-step force calculations and free-body thinking.',
    readMinutes: 15,
    notes: ['Weight (N) is a **vector force** pulling downward (`W = mg`); Mass (kg) is a **scalar** staying identical on Earth and Moon!'],
    introduction:
      'From a football curving toward the net to a Lagos BRT bus braking smoothly at a stop, every push, pull, slide, and orbit obeys **Newton’s three laws of motion**.',
    definitions: [
      {term: 'Force', meaning: 'Any push or pull changing an object’s speed, direction, or shape (SI unit: **Newton, N**).'},
      {term: 'Velocity', meaning: 'Rate of change of displacement in a **specific direction** (vector, m/s).'},
      {term: 'Acceleration', meaning: 'Rate of change of velocity per second (a = (v − u)/t, unit **m/s²**).'},
      {term: 'Inertia', meaning: 'Tendency of any mass to **resist changes** in its current rest or uniform motion.'},
      {term: 'Friction', meaning: 'Contact force opposing relative motion between touching surfaces.'},
      {term: 'Weight', meaning: 'Gravitational pull acting on a mass (**W = mg**, unit N).'},
    ],
    formulas: [
      {label: 'Newton’s Second Law', expression: 'F_net = m × a', notes: '1 N gives a 1 kg mass an acceleration of 1 m/s².'},
      {label: 'Acceleration & Weight', expression: 'a = (v − u) / t   |   W = m × g  (g ≈ 10 m/s² or 9.8 m/s²)', notes: 'Always convert km/h to m/s by dividing by 3.6!'},
    ],
    sections: [
      {
        heading: 'Newton’s Three Laws Clearly Stated',
        paragraphs: ['**1st Law (Inertia)**: bodies stay at rest or steady velocity unless an unbalanced force acts. **2nd Law**: F_net = ma. **3rd Law**: every action force has an **equal and opposite reaction** acting on a DIFFERENT body.'],
      },
      {
        heading: 'Helpful vs Harmful Friction',
        paragraphs: ['Friction lets shoes grip floors and car brakes halt buses safely—yet wastes energy as heat inside engine pistons (reduced using **oil, grease, and ball bearings**).'],
      },
    ],
    typesList: [
      {name: 'Contact Forces', description: 'Friction, tension, normal reaction, air resistance.', example: 'Braking bicycle pads.'},
      {name: 'Non-Contact (Field) Forces', description: 'Gravity, electrostatic, magnetic forces acting at a distance.', example: 'Earth pulling apples.'},
      {name: 'Scalar Quantities', description: 'Magnitude only.', example: 'Distance, speed, mass, time.'},
      {name: 'Vector Quantities', description: 'Magnitude + direction.', example: 'Displacement, velocity, force, acceleration.'},
    ],
    characteristics: [
      'Balanced forces produce zero acceleration (stationary OR constant velocity!).',
      'Seatbelts protect passengers directly against Newton’s First Law (inertia).',
      'Action-reaction pairs always act simultaneously on two separate bodies.',
    ],
    advantages: [
      'Newton’s laws predict bridge loads, car braking distances, and rocket launches accurately.',
    ],
    disadvantages: [
      'Excess friction wears down tyres, shoe soles, and moving machine gears.',
    ],
    table: {
      title: 'Mass vs Weight Comparison',
      headers: ['Feature', 'Mass', 'Weight'],
      rows: [
        ['Definition', 'Amount of matter', 'Gravitational pull on mass (mg)'],
        ['SI Unit', 'kilogram (kg)', 'newton (N)'],
        ['Scalar / Vector', 'Scalar', 'Vector (toward planet centre)'],
        ['Changes on Moon?', 'No (constant everywhere)', 'Yes (~1/6 of Earth weight)'],
        ['Instrument', 'Beam / digital balance', 'Spring balance'],
      ],
    },
    diagram: {
      title: 'Net Force on a Moving Box',
      ascii: '  Friction (15 N) <--- [ 5 kg ] ---> Engine Push (35 N)\n  Net Force = 35 − 15 = 20 N right  =>  a = 20 / 5 = 4 m/s²',
      description: 'Acceleration always depends on the NET (unbalanced) force divided by total mass.',
    },
    workedExamples: [
      {
        problem: 'A 1,200 kg car accelerates from rest (0 m/s) to 20 m/s in 8 seconds. Calculate (a) acceleration, and (b) net driving force.',
        steps: [
          'a = (v − u) / t = (20 − 0) / 8 = **2.5 m/s²**.',
          'F_net = m × a = 1,200 kg × 2.5 m/s² = **3,000 N**.',
        ],
        answer: '(a) a = 2.5 m/s²; (b) Net force = 3,000 N.',
      },
    ],
    keyPoints: [
      'F_net = ma connects resultant force, mass, and acceleration.',
      'Mass (kg) stays constant everywhere; Weight (N = mg) varies with gravity.',
      'Balanced forces mean zero acceleration (either rest or constant velocity).',
    ],
    topicSummary: 'Newton’s three laws and clear force-vector balance explain motion, inertia, braking friction, and weight across everyday physics.',
    practiceQuestions: [
      {question: 'State Newton’s First Law of Motion and explain why passengers jerk forward when a bus brakes suddenly.', answer: 'A body remains at rest or uniform motion unless acted on by a net force; passengers’ upper bodies keep moving forward due to inertia until seatbelts stop them.'},
      {question: 'Calculate the weight of a 60 kg student on Earth (g = 10 m/s²) and on the Moon (g = 1.6 m/s²).', answer: 'Earth: W = 60 × 10 = 600 N. Moon: W = 60 × 1.6 = 96 N. (Mass remains 60 kg both places.)'},
      {question: 'A 4 kg box experiences 28 N right and 8 N friction left. Find its acceleration.', answer: 'F_net = 28 − 8 = 20 N right; a = F/m = 20 / 4 = 5 m/s² right.'},
      {question: 'List two ways engineers reduce unwanted friction inside machines.', answer: 'Applying lubricating oil/grease, installing ball bearings, polishing surfaces, or streamlining shapes.'},
      {question: 'Why does a rocket move upward when pushing hot exhaust gases downward?', answer: 'By Newton’s Third Law: the downward force on exhaust creates an equal and opposite upward reaction force on the rocket.'},
      {question: 'Convert 72 km/h into m/s.', answer: '72 ÷ 3.6 = 20 m/s.'},
    ],
  },
  {
    id: 'ss1-basic-science-t1-s7',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'basic-science',
    order: 8,
    title: 'Work, Energy, Power & Renewables',
    summary: 'Calculating mechanical work, kinetic/potential energy, power, efficiency, and comparing Nigeria’s fossil and renewable energy transitions.',
    readMinutes: 14,
    notes: ['Carrying a heavy school bag horizontally at constant speed does **ZERO physics work against gravity** because force is perpendicular to motion!'],
    introduction:
      'Every bright classroom bulb, moving elevator, and spinning solar pump runs on **energy conversion**. Physics defines **work, energy, and power** precisely so engineers can design cleaner, more efficient **renewable power systems**.',
    definitions: [
      {term: 'Work Done', meaning: 'Product of force and distance moved **in the direction of the force** (W = F × d, unit **Joule, J**).'},
      {term: 'Energy', meaning: 'Capacity to do work (unit **Joule, J**).'},
      {term: 'Kinetic Energy (KE)', meaning: 'Energy possessed by a moving mass (**KE = ½mv²**).'},
      {term: 'Gravitational Potential Energy (PE)', meaning: 'Stored position energy above a reference level (**PE = mgh**).'},
      {term: 'Power', meaning: 'Rate of doing work or transferring energy (**P = W/t**, unit **Watt, W = J/s**).'},
      {term: 'Efficiency', meaning: 'Percentage of input energy converted into **useful output** rather than wasted heat/sound.'},
    ],
    formulas: [
      {label: 'Work, Energy & Power Trio', expression: 'W = F × d   |   KE = ½mv²   |   PE = mgh   |   P = W / t', notes: '1 kW = 1,000 W; 1 MJ = 1,000,000 J.'},
      {label: 'Efficiency (%)', expression: 'Efficiency = (Useful Energy Output / Total Energy Input) × 100%', notes: 'No real machine exceeds 100% efficiency due to friction/heat loss!'},
    ],
    sections: [
      {
        heading: 'Law of Conservation of Energy',
        paragraphs: ['Energy is **never created or destroyed**—it only transforms between forms (chemical → thermal → kinetic → electrical), with total energy remaining constant.'],
      },
      {
        heading: 'Nigeria’s Shift Toward Renewable Energy',
        paragraphs: ['Nigeria harnesses **hydroelectric dams** (Kainji, Jebba, Shiroro) plus rapidly expanding **solar PV** panels ideal for year-round sunshine, reducing polluting diesel generator smoke and fuel expenses.'],
      },
    ],
    typesList: [
      {name: 'Renewable Sources', description: 'Replenished naturally without running out.', example: 'Solar, Hydro, Wind, Biomass, Geothermal.'},
      {name: 'Non-Renewable Sources', description: 'Finite reserves depleting over time and emitting CO₂.', example: 'Crude oil, Natural gas, Coal, Nuclear uranium.'},
      {name: 'Kinetic vs Potential', description: 'Motion energy vs stored height/elastic/chemical energy.', example: 'Rolling stone vs dam water high behind Kainji.'},
    ],
    characteristics: [
      'Higher power means performing the same work in **less time**.',
      'Doubling speed **quadruples** kinetic energy (KE ∝ v²)!',
      'LED bulbs achieve far higher lighting efficiency than old filament bulbs.',
    ],
    advantages: [
      'Solar and hydro power generate zero running smoke or greenhouse gases.',
      'Lower long-term operating cost after initial panel/turbine installation.',
    ],
    disadvantages: [
      'Solar panels pause output at night unless paired with batteries.',
      'Fossil fuel combustion worsens urban air pollution and climate warming.',
    ],
    table: {
      title: 'Renewable vs Non-Renewable Energy',
      headers: ['Feature', 'Renewable (Solar / Hydro / Wind)', 'Non-Renewable (Coal / Oil / Gas)'],
      rows: [
        ['Supply', 'Continuously replenished', 'Finite — will run out'],
        ['Air Pollution', 'Zero / minimal operating emissions', 'High CO₂ & soot emissions'],
        ['Reliability', 'Weather-dependent (needs storage)', 'On-demand continuous output'],
        ['Nigeria Example', 'Kainji Dam, solar mini-grids', 'Gas turbines, petrol generators'],
      ],
    },
    diagram: {
      title: 'Energy Transformations in a Hydro Dam',
      ascii: '[Water behind Dam] -> [Falling Water] -> [Spinning Turbine] -> [Grid]\n   (High PE)            (High KE)         (Mech KE)         (Electrical)',
      description: 'Gravity converts stored reservoir height into kinetic flow and finally clean household electricity.',
    },
    workedExamples: [
      {
        problem: 'A water pump lifts 200 kg of water up 15 m to a rooftop tank in 20 s (g = 10 m/s²). Calculate (a) work done, and (b) useful power output.',
        steps: [
          'Weight F = mg = 200 × 10 = **2,000 N**.',
          'Work W = F × d = 2,000 × 15 = **30,000 J (30 kJ)**.',
          'Power P = W / t = 30,000 / 20 = **1,500 W (1.5 kW)**.',
        ],
        answer: '(a) Work = 30,000 J; (b) Power = 1,500 W (1.5 kW).',
      },
    ],
    keyPoints: [
      'Work = F × d; Power = W / t; KE = ½mv²; PE = mgh.',
      'Energy is conserved — total output always equals useful output plus wasted heat/sound.',
      'Solar and hydro power offer Nigeria clean sustainable alternatives to diesel generators.',
    ],
    topicSummary: 'Work, energy transformations, power ratings, and efficiency guide cleaner renewable energy choices for homes and industry.',
    practiceQuestions: [
      {question: 'Find the kinetic energy of a 2 kg ball moving at 6 m/s.', answer: 'KE = ½mv² = ½ × 2 × 6² = 1 × 36 = 36 J.'},
      {question: 'Calculate the gravitational potential energy gained when lifting a 10 kg bag by 4 m (g = 10 m/s²).', answer: 'PE = mgh = 10 × 10 × 4 = 400 J.'},
      {question: 'An electric motor uses 500 J of electrical energy and delivers 350 J of useful mechanical work. Find its efficiency.', answer: 'Efficiency = (350 / 500) × 100% = 70%.'},
      {question: 'State the Law of Conservation of Energy.', answer: 'Energy can neither be created nor destroyed, only transformed from one form to another.'},
      {question: 'Give two advantages of solar PV over petrol generators in Nigerian schools.', answer: 'Silent operation with zero exhaust fumes, free sunlight fuel, and much lower recurring operating costs.'},
      {question: 'Why does doubling a car’s speed quadruple its braking distance?', answer: 'Because kinetic energy depends on speed squared (KE = ½mv²), so 2v requires 4× more work to stop.'},
    ],
  },
];
