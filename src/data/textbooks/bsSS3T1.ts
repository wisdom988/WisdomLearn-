import type {LessonTopic} from '../../types';

export const BS_SS3_T1_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-basic-science-t1-s1',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'basic-science',
    order: 2,
    title: 'Electromagnetism & AC Circuits Review',
    summary: 'Reviewing Faraday’s and Lenz’s laws, AC generators, transformers, RMS values, reactance, impedance, and RLC resonance for WAEC/JAMB.',
    readMinutes: 16,
    notes: [
      'Transformers work **ONLY on Alternating Current (AC)** because they rely on continuously changing magnetic flux!',
      'In AC circuits, use **RMS values** (`V_rms = V₀/√2 ≈ 0.707 V₀`) for standard power equations.',
    ],
    introduction:
      'Power stations transmit electricity hundreds of kilometres across Nigeria at **330 kV AC** before stepping down smoothly to **230 V** for homes. Mastering **electromagnetic induction, transformers, and RLC impedance** explains national grids, motors, radios, and power-factor correction.',
    definitions: [
      {term: 'Faraday’s Law of Induction', meaning: 'Magnitude of induced EMF is directly proportional to the **rate of change of magnetic flux linkage** (`E = −N dΦ/dt`).'},
      {term: 'Lenz’s Law', meaning: 'Direction of induced current always **opposes the flux change** producing it (conservation of energy!).'},
      {term: 'Transformer', meaning: 'Mutual-induction device stepping AC voltage up (`N_s > N_p`) or down (`N_s < N_p`) via laminated soft-iron cores.'},
      {term: 'RMS Value', meaning: 'Effective DC-equivalent AC value delivering identical heating power: **`V_rms = V₀ / √2`**.'},
      {term: 'Impedance (Z)', meaning: 'Total opposition to AC flow combining resistance `R`, inductive reactance `X_L`, and capacitive reactance `X_C`.'},
      {term: 'Resonance (RLC)', meaning: 'Condition where **`X_L = X_C`**, minimising impedance (`Z = R`) and **maximising circuit current**.'},
    ],
    formulas: [
      {label: 'Ideal Transformer Equation', expression: 'V_s / V_p = N_s / N_p = I_p / I_s   |   Efficiency η = (V_s I_s / V_p I_p) × 100%', notes: 'Stepping voltage UP lowers current proportionally, slashing `I²R` line heat loss!'},
      {label: 'AC Reactance & Impedance', expression: 'X_L = 2πfL   |   X_C = 1/(2πfC)   |   Z = √(R² + (X_L − X_C)²)', notes: 'Resonant frequency: `f₀ = 1 / (2π√LC)`.'},
    ],
    sections: [
      {
        heading: 'Minimising Energy Loss in Real Transformers',
        paragraphs: [
          '1. **Laminated iron core** cuts **eddy-current** heat losses. 2. **Thick low-resistance copper windings** cut **`I²R` copper loss**. 3. **Soft-iron core** shrinks **hysteresis** loss. 4. **Tight coil winding/E-core** minimises **magnetic flux leakage**.',
        ],
      },
      {
        heading: 'Why High-Voltage AC Transmission Matters',
        paragraphs: [
          'For fixed transmitted power `P = VI`, doubling voltage halves current (`I`). Because power lost as heat in overhead cables equals **`I²R`**, halving current **slashes line loss by 75% (factor of 4)**!',
        ],
      },
    ],
    typesList: [
      {name: 'Step-Up Transformer', description: 'More secondary turns (`N_s > N_p`); raises voltage, lowers current.', example: 'Power-station grid feeder.'},
      {name: 'Step-Down Transformer', description: 'Fewer secondary turns (`N_s < N_p`); lowers voltage, raises current.', example: 'Phone charger, street substation.'},
      {name: 'AC Generator (Alternator)', description: 'Uses **slip rings** to deliver alternating current.', example: 'Kainji hydro turbine.'},
    ],
    characteristics: [
      'Inductors oppose **high-frequency AC** (`X_L ∝ f`); capacitors pass high-frequency AC and block DC (`X_C ∝ 1/f`).',
      'At RLC resonance, voltage and current are strictly **in phase** (power factor `cos φ = 1`).',
      'Fleming’s **Right-Hand Rule** gives induced **generator** current; **Left-Hand Rule** gives **motor** force.',
    ],
    advantages: [
      'AC voltage transforms effortlessly up and down for long-distance efficiency and domestic safety.',
    ],
    disadvantages: [
      'Reactive loads (motors, inductors) lower power factor, forcing utilities to supply higher apparent current.',
    ],
    table: {
      title: 'Step-Up vs Step-Down Transformers',
      headers: ['Feature', 'Step-Up', 'Step-Down'],
      rows: [
        ['Turns Ratio', 'N_s > N_p', 'N_s < N_p'],
        ['Secondary Voltage', 'V_s > V_p', 'V_s < V_p'],
        ['Secondary Current', 'I_s < I_p', 'I_s > I_p'],
        ['Typical Use', 'Grid transmission', 'Home chargers & substations'],
      ],
    },
    diagram: {
      title: 'Laminated-Core Transformer Mutual Induction',
      ascii: '  Primary AC (N_p) ---> || [==== Laminated Iron ====] || ---> Secondary AC (N_s)\n                        ||     Changing Flux Φ      ||',
      description: 'Alternating primary current creates oscillating magnetic flux linked smoothly to secondary windings via soft iron.',
    },
    workedExamples: [
      {
        problem: 'A 90%-efficient transformer steps 240 V down to 12 V to power a 60 W lamp. Calculate (a) secondary current `I_s` and (b) primary current `I_p`.',
        steps: [
          '(a) Output power `P_s = V_s I_s = 60 W` → `I_s = 60 / 12 = 5.0 A`.',
          '(b) `η = P_s / P_p` → `0.90 = 60 / P_p` → `P_p = 66.67 W`.',
          'Primary current: `I_p = P_p / V_p = 66.67 / 240 ≈ 0.28 A`.',
        ],
        answer: '(a) I_s = 5.0 A; (b) I_p ≈ 0.28 A.',
      },
    ],
    keyPoints: [
      'Transformers require AC so magnetic flux changes continuously.',
      'Laminating transformer cores suppresses eddy-current losses.',
      'At RLC resonance, `X_L = X_C`, `Z = R`, and current peaks.',
      'High transmission voltage cuts `I²R` line heating drastically.',
    ],
    topicSummary: 'Faraday-Lenz induction drives alternators, grid transformers, and resonant AC tuning circuits at peak efficiency.',
    practiceQuestions: [
      {question: 'Why does a transformer produce zero steady output when connected to a car battery (DC)?', answer: 'DC creates a constant (unchanging) magnetic flux; by Faraday’s law, EMF is induced only when magnetic flux changes continuously.'},
      {question: 'An AC mains supply has peak voltage 325 V. Calculate its RMS voltage.', answer: 'V_rms = 325 / √2 ≈ 229.8 V (≈ 230 V).'},
      {question: 'Calculate the total impedance of a series circuit with R = 3 Ω, X_L = 10 Ω, and X_C = 6 Ω.', answer: 'Z = √(3² + (10−6)²) = √(9 + 16) = √25 = 5 Ω.'},
      {question: 'State two ways eddy-current and copper losses are minimised inside power transformers.', answer: 'Eddy currents: use thin laminated iron sheets insulated from each other. Copper loss: use thick, low-resistance copper wire windings.'},
      {question: 'What physical quantity equals zero difference when a series RLC circuit hits resonance?', answer: 'Net reactance (X_L − X_C = 0), making impedance equal purely to resistance R.'},
      {question: 'By what factor does overhead cable heating loss decrease if transmission voltage increases 10× for the same power?', answer: 'Current drops 10×, so I²R loss drops by 10² = 100× (to 1% of original loss)!'},
    ],
  },
  {
    id: 'ss3-basic-science-t1-s2',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'basic-science',
    order: 3,
    title: 'Modern Physics: Quantum & Nuclear',
    summary: 'Photoelectric effect, Einstein’s equation, Bohr energy levels, X-rays, radioactivity (α, β, γ), half-life decay, fission, fusion, and safety.',
    readMinutes: 16,
    notes: [
      'Higher light **intensity** ejects MORE photoelectrons per second; higher **frequency** gives each electron MORE kinetic energy!',
      'Alpha (`⁴₂He`) cuts atomic number by 2 and mass by 4; Beta (`⁰₋₁e`) raises atomic number by 1 with unchanged mass.',
    ],
    introduction:
      'Early 20th-century experiments shattered classical physics: light behaves like discrete energy packets (**photons**), electrons jump across sharp atomic energy stairs, and unstable nuclei liberate colossal energy powering both **cancer radiotherapy** and the **Sun**.',
    definitions: [
      {term: 'Photoelectric Effect', meaning: 'Emission of electrons from a metal surface struck by light above its **threshold frequency (`f₀`)**.'},
      {term: 'Work Function (φ)', meaning: 'Minimum photon energy needed to free an electron from a metal surface (`φ = hf₀`).'},
      {term: 'Radioactivity', meaning: 'Spontaneous random disintegration of unstable atomic nuclei emitting **α, β, or γ** radiation.'},
      {term: 'Half-Life (T½)', meaning: 'Time taken for **half** of the radioactive nuclei (or activity) in a sample to decay.'},
      {term: 'Nuclear Fission vs Fusion', meaning: '**Fission** splits heavy nuclei (e.g., `²³⁵U`) releasing energy; **Fusion** joins light hydrogen nuclei at extreme heat (stars/Sun).'},
      {term: 'Mass Defect & Binding Energy', meaning: 'Tiny mass lost during nuclear assembly converted directly into huge energy via **`E = Δmc²`**.'},
    ],
    formulas: [
      {label: 'Einstein’s Photoelectric Equation', expression: 'hf = φ + ½mv²_max   (where φ = hf₀)', notes: '`h = 6.63 × 10⁻³⁴ J·s`; `1 eV = 1.6 × 10⁻¹⁹ J`.'},
      {label: 'Radioactive Half-Life Decay', expression: 'N = N₀ × (½)ⁿ   where n = t / T½', notes: 'After 1, 2, 3 half-lives: 50%, 25%, 12.5% remain!'},
    ],
    sections: [
      {
        heading: 'Comparing Alpha (α), Beta (β), and Gamma (γ)',
        paragraphs: [
          '**Alpha (α)**: Heavy `+2` helium nucleus (`⁴₂He`), **very high ionisation**, stopped by paper/skin (~5 cm air). **Beta (β)**: Fast `−1` electron (`⁰₋₁e`), moderate ionisation, stopped by few mm aluminium. **Gamma (γ)**: High-frequency EM wave (zero mass/charge), weak ionisation, **highest penetration** (needs thick lead/concrete).',
        ],
      },
      {
        heading: 'Medical, Industrial & Dating Uses',
        paragraphs: [
          'Cobalt-60 gamma beams treat tumours; Carbon-14 (`T½ ≈ 5,730 yrs`) dates ancient artefacts; Iodine-131 monitors thyroid disease; X-rays diagnose bone fractures inside hospitals.',
        ],
      },
    ],
    typesList: [
      {name: 'Alpha Decay', description: 'Parent loses 2 protons + 2 neutrons.', example: '²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He.'},
      {name: 'Beta-Minus Decay', description: 'Neutron converts to proton + fast electron.', example: '¹⁴₆C → ¹⁴₇N + ⁰₋₁e.'},
      {name: 'Gamma Emission', description: 'Excited nucleus releases pure EM photon.', example: 'Unchanged A and Z.'},
    ],
    characteristics: [
      'Radioactive decay rate is **unaffected by temperature, pressure, or chemical bonding**.',
      'Energy levels in atoms are **quantised** (`E₂ − E₁ = hf`), creating crisp line emission spectra.',
      'Radiation badges (dosimeters) and lead aprons shield hospital staff.',
    ],
    advantages: [
      'Nuclear reactors supply high-density baseload power without direct CO₂ emissions.',
      'Radioisotopes power precise cancer therapy, food sterilisation, and pipeline leak detection.',
    ],
    disadvantages: [
      'Ionising radiation damages DNA causing cancer; spent nuclear fuel stays hazardous for millennia.',
    ],
    table: {
      title: 'Properties of α, β, and γ Radiations',
      headers: ['Property', 'Alpha (α)', 'Beta (β)', 'Gamma (γ)'],
      rows: [
        ['Identity', '⁴₂He nucleus', 'Fast electron ⁰₋₁e', 'EM wave (photon)'],
        ['Charge', '+2', '−1', '0'],
        ['Penetration', 'Lowest (paper)', 'Medium (~3 mm Al)', 'Highest (thick Pb/concrete)'],
        ['Ionising Power', 'Highest', 'Moderate', 'Lowest'],
      ],
    },
    diagram: {
      title: 'Penetrating Power Barrier Test',
      ascii: '  Alpha (α) ---->| [Paper]   (stopped!)\n  Beta  (β) ------------>| [Aluminium]  (stopped!)\n  Gamma (γ) ---------------------->| [Thick Lead] (attenuated!)',
      description: 'Lighter, uncharged radiations travel furthest through matter before shedding energy.',
    },
    workedExamples: [
      {
        problem: 'A radioactive isotope has a half-life of 6 hours. Starting with 80 g, calculate the mass remaining after 24 hours.',
        steps: [
          'Number of half-lives `n = 24 / 6 = 4`.',
          'Remaining mass `N = 80 × (½)⁴ = 80 / 16 = 5 g`.',
          'Check step by step: 80 → 40 (6h) → 20 (12h) → 10 (18h) → **5 g** (24h).',
        ],
        answer: '5 g remains after 24 hours.',
      },
    ],
    keyPoints: [
      'Photoelectric emission requires frequency ≥ threshold `f₀` regardless of brightness.',
      'Check conservation of both mass number (A) and atomic number (Z) in nuclear equations.',
      'Half-life decays exponentially: `N = N₀(½)^(t/T½)`.',
      'Fission splits heavy uranium; fusion merges light hydrogen nuclei inside stars.',
    ],
    topicSummary: 'Quantum photons explain atomic spectra and solar cells, while nuclear stability laws guide safe medicine, dating, and energy.',
    practiceQuestions: [
      {question: 'Why can dim violet light eject electrons from a metal surface while bright red light ejects none?', answer: 'Violet light has frequency above threshold f₀ (each photon carries enough energy hf > φ), whereas red light photons carry insufficient energy regardless of intensity.'},
      {question: 'Balance the alpha decay equation: ²²⁶₈₈Ra → ? + ⁴₂He.', answer: '²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He (radon-222).'},
      {question: 'A sample drops from 640 counts/s to 40 counts/s in 12 minutes. Find its half-life.', answer: '640 → 320 → 160 → 80 → 40 takes 4 half-lives. T½ = 12 / 4 = 3 minutes.'},
      {question: 'State two practical differences between nuclear fission and nuclear fusion.', answer: 'Fission splits heavy nuclei (e.g., U-235) in controlled reactors; fusion joins light nuclei (H isotopes) at extreme heat inside stars with cleaner waste and higher energy per kg.'},
      {question: 'Which radiation is deflected most in an electric field and in which direction?', answer: 'Beta particles (β⁻) deflect MOST because they have far smaller mass than alpha particles; they curve toward the positive (+) plate.'},
      {question: 'List three strict safety precautions when handling radioactive sources in a school lab.', answer: 'Use long tongs (distance), minimise exposure time, keep sources inside lead-lined boxes when unused, and never eat/drink nearby.'},
    ],
  },
  {
    id: 'ss3-basic-science-t1-s3',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'basic-science',
    order: 4,
    title: 'Semiconductors & Digital Electronics',
    summary: 'Intrinsic vs doped semiconductors (p/n-type), p-n junction diodes, rectification, LEDs, transistors as switches, and digital logic gates.',
    readMinutes: 15,
    notes: [
      'A **diode** conducts ONLY when **forward-biased** (`p` positive, `n` negative) — turning AC into DC (**rectification**)!',
      'Memorise **AND, OR, NOT, NAND, NOR** truth tables — guaranteed JAMB/WAEC quick marks.',
    ],
    introduction:
      'Every smartphone, solar panel, LED bulb, ATM, and laptop runs on sculpted **silicon crystals**. By deliberately adding tiny impurity atoms (**doping**), engineers create **diodes, transistors, and logic gates** that think in binary zeros and ones.',
    definitions: [
      {term: 'Semiconductor', meaning: 'Material (e.g., **Silicon, Germanium**) with conductivity between conductors and insulators, rising strongly when heated.'},
      {term: 'Doping', meaning: 'Adding controlled trace impurities to pure silicon to boost conductivity.'},
      {term: 'n-type vs p-type', meaning: '**n-type** adds Group 5 donor atoms (extra **free electrons**); **p-type** adds Group 3 acceptor atoms (mobile positive **holes**).'},
      {term: 'p–n Junction Diode', meaning: 'One-way electronic valve conducting in **forward bias** and blocking current in **reverse bias**.'},
      {term: 'Rectification', meaning: 'Converting alternating current (**AC**) into direct current (**DC**) using diodes (half-wave or full-wave bridge).'},
      {term: 'Logic Gate', meaning: 'Electronic circuit performing Boolean algebra decisions on binary inputs (`0` LOW / `1` HIGH).'},
    ],
    formulas: [
      {label: 'Boolean Gate Expressions', expression: 'AND: A·B   |   OR: A+B   |   NOT: Ā   |   NAND: (A·B)̅   |   NOR: (A+B)̅', notes: 'NAND and NOR are **universal gates** capable of building any digital circuit!'},
      {label: 'Transistor Current Relation', expression: 'I_E = I_B + I_C   |   Current Gain β = I_C / I_B', notes: 'Tiny base current `I_B` switches or amplifies a much larger collector current `I_C`.'},
    ],
    sections: [
      {
        heading: 'Diodes, LEDs & Phone Chargers',
        paragraphs: [
          'Your phone charger steps 230 V AC down, passes it through a **4-diode bridge rectifier** (full-wave DC), and smooths ripples with a **capacitor**! **LEDs (Light-Emitting Diodes)** emit coloured light efficiently when forward-biased with a protective series resistor.',
        ],
      },
      {
        heading: 'How Temperature Affects Semiconductors vs Metals',
        paragraphs: [
          'Heating a **metal** raises lattice vibration, scattering free electrons → **resistance INCREASES**. Heating a **semiconductor** frees vastly more electron–hole pairs → **resistance DECREASES** (principle of NTC thermistors!).',
        ],
      },
    ],
    typesList: [
      {name: 'AND Gate', description: 'Output is 1 ONLY when ALL inputs are 1.', example: 'Safety lock + Start button.'},
      {name: 'OR Gate', description: 'Output is 1 when ANY input is 1.', example: 'Front or back doorbell.'},
      {name: 'NOT Gate (Inverter)', description: 'Flips input: 0 → 1, 1 → 0.', example: 'Darkness night-light sensor.'},
      {name: 'NAND / NOR Gate', description: 'Inverted AND / Inverted OR.', example: 'CPU flash memory cells.'},
    ],
    characteristics: [
      'Silicon diode turns on above ~**0.7 V** forward bias (Germanium ~0.3 V).',
      'Transistors operate either as ultra-fast **digital switches** or **analogue signal amplifiers**.',
      'Smoothing capacitors placed in parallel shrink pulsating DC ripple voltage.',
    ],
    advantages: [
      'Tiny, durable, low-power solid-state chips run billions of logic operations per second.',
    ],
    disadvantages: [
      'Static shock and overheating destroy delicate microchips unless protected.',
    ],
    table: {
      title: 'Truth Tables for Core 2-Input Logic Gates',
      headers: ['A', 'B', 'AND', 'OR', 'NAND', 'NOR'],
      rows: [
        ['0', '0', '0', '0', '1', '1'],
        ['0', '1', '0', '1', '1', '0'],
        ['1', '0', '0', '1', '1', '0'],
        ['1', '1', '1', '1', '0', '0'],
      ],
    },
    diagram: {
      title: 'Diode Symbol & Full-Wave Rectification Flow',
      ascii: '  Anode (+) ---|>|--- Cathode (-)   [Conducts left -> right ONLY!]\n  AC In (~) -> [4-Diode Bridge] -> [Smoothing Capacitor] -> Steady DC Out (=)',
      description: 'Arrows in diode symbols point along conventional forward current direction.',
    },
    workedExamples: [
      {
        problem: 'Evaluate the output `Y` of a logic circuit feeding `A = 1, B = 0` into an **OR gate**, whose output then enters a **NOT gate**.',
        steps: [
          'OR gate: `A + B = 1 OR 0 = 1`.',
          'NOT gate inverts `1` → **`0`**.',
          'Note: `OR` followed by `NOT` is identical to a single **`NOR` gate**!',
        ],
        answer: 'Output Y = 0.',
      },
    ],
    keyPoints: [
      'Group 5 doping → n-type (electrons); Group 3 doping → p-type (holes).',
      'Diodes conduct in forward bias and convert AC → DC (rectification).',
      'Semiconductor resistance **drops** as temperature increases (opposite of metals).',
      'Transistors amplify tiny base currents or act as high-speed binary switches.',
    ],
    topicSummary: 'Doped silicon junctions power rectifiers, LEDs, amplifiers, and binary logic chips underpinning modern computing.',
    practiceQuestions: [
      {question: 'Name the two majority charge carriers in n-type and p-type semiconductors respectively.', answer: 'n-type: free electrons. p-type: positive holes.'},
      {question: 'Explain why increasing temperature reduces the electrical resistance of pure silicon but increases that of copper.', answer: 'In silicon, heat releases far more mobile electron–hole charge carriers, outweighing scattering. In copper, free electron count stays fixed while stronger atom vibrations scatter electrons more.'},
      {question: 'Which element group from the periodic table is used to dope silicon into p-type semiconductor? Give an example.', answer: 'Group 3 (trivalent elements), e.g., Boron (B), Aluminium (Al), or Gallium (Ga).'},
      {question: 'State the role of a capacitor placed across the output of a bridge rectifier circuit.', answer: 'To act as a smoothing filter that stores charge during voltage peaks and discharges during troughs, flattening pulsating DC.'},
      {question: 'Complete the output of a 2-input NAND gate for inputs (1,1) and (1,0).', answer: 'For (1,1): 0. For (1,0): 1.'},
      {question: 'Give two everyday functions of a bipolar junction transistor.', answer: '1) Electronic switch (turning relays, LEDs, logic bits ON/OFF); 2) Signal amplifier (audio speakers, radios, microphones).'},
    ],
  },
  {
    id: 'ss3-basic-science-t1-s4',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'basic-science',
    order: 5,
    title: 'Transition Metals & Electrochemistry',
    summary: 'd-block properties (coloured ions, catalysts, variable oxidation states), electrochemical cells, standard electrode potentials, and Faraday’s laws.',
    readMinutes: 16,
    notes: [
      '**OIL RIG**: **O**xidation **I**s **L**oss of electrons (ANODE); **R**eduction **I**s **G**ain of electrons (CATHODE)!',
      'Faraday constant **`F = 96,500 C/mol`** (`Q = I × t`).',
    ],
    introduction:
      'From **brilliant blue `CuSO₄` and green `Fe²⁺` salts** to the **iron catalyst in Haber tanks** and **lithium smartphone batteries**, transition metals and **electrochemistry** turn electron transfer directly into colour, catalysts, electroplating, and portable voltage.',
    definitions: [
      {term: 'Transition Metal', meaning: 'd-block element (e.g., Fe, Cu, Cr, Mn, Zn excluded strictly) forming ions with **partially filled d-orbitals**.'},
      {term: 'Galvanic (Voltaic) Cell', meaning: 'Spontaneous redox cell turning **chemical energy → electrical energy** (e.g., Daniell cell, car battery).'},
      {term: 'Electrolytic Cell', meaning: 'Non-spontaneous cell using **external DC electricity → chemical change** (e.g., electroplating, aluminium extraction).'},
      {term: 'Faraday’s First Law', meaning: 'Mass of element deposited or liberated during electrolysis is directly proportional to total charge passed (**`m ∝ Q = It`**).'},
      {term: 'Salt Bridge', meaning: 'U-tube containing inert electrolyte (`KNO₃`/`KCl`) maintaining electrical neutrality and completing the internal circuit in a voltaic cell.'},
    ],
    formulas: [
      {label: 'Standard Cell EMF', expression: 'E°_cell = E°_cathode (reduction) − E°_anode (oxidation)', notes: 'Positive `E°_cell > 0` indicates a **spontaneous** reaction!'},
      {label: 'Faraday Quantitative Electrolysis', expression: 'Q = I × t   |   m = (Q × M) / (n × F)', notes: '`n` = electrons transferred per ion (e.g., `2` for `Cu²⁺ + 2e⁻ → Cu`); `F = 96,500 C/mol`.'},
    ],
    sections: [
      {
        heading: 'Four Signature Properties of Transition Elements',
        paragraphs: [
          '1. **Variable oxidation states** (`Fe²⁺/Fe³⁺`, `Mn²⁺` to `Mn⁷⁺`). 2. **Coloured aqueous ions & complexes** (`Cu²⁺` blue, `Cr³⁺` green, `MnO₄⁻` purple). 3. **Catalytic activity** (`Fe` Haber, `V₂O₅` Contact, `Ni` hydrogenation). 4. **High melting points, density, and complex-ion formation** (`[Cu(NH₃)₄]²⁺`).',
        ],
      },
      {
        heading: 'Selective Discharge at Electrodes',
        paragraphs: [
          'During aqueous electrolysis, ions compete according to **position in electrochemical series** (lower discharged first), **concentration** (conc. `Cl⁻` beats `OH⁻`), and **electrode material** (active copper anode dissolves to plate pure copper onto cathode!).',
        ],
      },
    ],
    typesList: [
      {name: 'Electroplating', description: 'Object to plate = Cathode; plating metal = Anode.', example: 'Silver-plating spoons, chrome bumpers.'},
      {name: 'Anodising / Galvanising', description: 'Protecting steel from rust using zinc coating.', example: 'Corrugated roofing sheets.'},
      {name: 'Dry Cell & Lead-Acid', description: 'Primary (non-rechargeable) vs secondary (rechargeable).', example: 'Torch battery vs car battery.'},
    ],
    characteristics: [
      'Zinc (`Zn`) has a completely full `3d¹⁰` shell in both atom and `Zn²⁺` ion, so it forms **white/colourless** compounds.',
      'Oxidation **ALWAYS occurs at the anode** in both galvanic and electrolytic cells!',
      '1 Faraday (`96,500 C`) deposits 1 mole of singly charged ions (`Ag⁺`), ½ mole of `Cu²⁺`, or ⅓ mole of `Al³⁺`.',
    ],
    advantages: [
      'Electrolysis refines 99.99% pure copper and extracts reactive metals (Na, Al) unextractable by carbon.',
    ],
    disadvantages: [
      'Corrosion (rusting of iron) and improper disposal of battery heavy metals cost billions annually.',
    ],
    table: {
      title: 'Galvanic (Voltaic) vs Electrolytic Cells',
      headers: ['Feature', 'Galvanic Cell', 'Electrolytic Cell'],
      rows: [
        ['Energy Conversion', 'Chemical → Electrical', 'Electrical → Chemical'],
        ['Spontaneity', 'Spontaneous (E° > 0)', 'Driven by external DC power'],
        ['Anode Charge / Reaction', 'Negative (−) / Oxidation', 'Positive (+) / Oxidation'],
        ['Cathode Charge / Reaction', 'Positive (+) / Reduction', 'Negative (−) / Reduction'],
      ],
    },
    diagram: {
      title: 'Daniell Voltaic Cell Flow (Zn | Zn²⁺ || Cu²⁺ | Cu)',
      ascii: '  [Zn Anode (−)] --- e- ---> [Voltmeter] --- e- ---> [Cu Cathode (+)]\n    ZnSO4(aq)  <==== [Salt Bridge (KNO3)] ====>   CuSO4(aq)',
      description: 'Electrons travel externally from reactive zinc anode to less reactive copper cathode.',
    },
    workedExamples: [
      {
        problem: 'A current of 2.0 A flows through aqueous `CuSO₄` for 965 seconds. Calculate the mass of copper deposited at the cathode (`Cu = 64`, `F = 96,500 C/mol`).',
        steps: [
          'Charge `Q = I × t = 2.0 × 965 = 1,930 C`.',
          'Moles of electrons `= Q / F = 1930 / 96500 = 0.02 mol e⁻`.',
          'Cathode: `Cu²⁺ + 2e⁻ → Cu` (`2 mol e⁻` deposits `1 mol Cu = 64 g`).',
          'Mass of Cu `= (0.02 / 2) × 64 = 0.01 × 64 = 0.64 g`.',
        ],
        answer: '0.64 g of copper deposited.',
      },
    ],
    keyPoints: [
      'Transition metals show coloured ions, variable valency, complex ions, and catalytic power.',
      'Oxidation always occurs at the anode; reduction always occurs at the cathode.',
      'Salt bridges maintain ionic neutrality without letting electrolytes mix directly.',
      'Use `Q = It` and `n = electrons/ion` to solve Faraday electrolysis problems rapidly.',
    ],
    topicSummary: 'Transition chemistry and electron-transfer cells govern industrial catalysis, pure metal refining, batteries, and rust prevention.',
    practiceQuestions: [
      {question: 'List three typical properties distinguishing transition metals from Group 1 alkali metals.', answer: 'Much higher melting points/hardness/density, coloured aqueous ions, variable oxidation states, complex-ion formation, and catalytic activity.'},
      {question: 'Why are zinc compounds generally white or colourless unlike copper(II) or iron(III) compounds?', answer: 'Zn²⁺ has a completely filled 3d¹⁰ subshell, preventing d–d electron transitions that absorb visible light.'},
      {question: 'Given E°(Cu²⁺/Cu) = +0.34 V and E°(Zn²⁺/Zn) = −0.76 V, calculate E°_cell for the Daniell cell.', answer: 'E°_cell = E°_cathode − E°_anode = +0.34 − (−0.76) = +1.10 V.'},
      {question: 'During silver-plating of a brass spoon, state which object is made the cathode and which electrolyte is used.', answer: 'Brass spoon = cathode (−); pure silver rod = anode (+); soluble silver salt (e.g., AgNO₃) = electrolyte.'},
      {question: 'Calculate the mass of silver deposited when 0.5 A passes for 1,930 s through AgNO₃ (Ag = 108, F = 96,500 C/mol).', answer: 'Q = 0.5 × 1930 = 965 C → 0.01 mol e⁻. Since Ag⁺ + e⁻ → Ag (n=1), mass = 0.01 × 108 = 1.08 g.'},
      {question: 'What is the main purpose of the salt bridge in a galvanic cell?', answer: 'Completes the internal electrical circuit and supplies counter-ions to maintain electrical neutrality in both half-cells.'},
    ],
  },
  {
    id: 'ss3-basic-science-t1-s5',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'basic-science',
    order: 6,
    title: 'Organic Polymers & Biomolecules',
    summary: 'Addition vs condensation polymerisation, plastics, nylon, carbohydrates, proteins, lipids, hydrolysis, and biodegradable alternatives.',
    readMinutes: 15,
    notes: [
      '**Addition polymerisation** links unsaturated alkenes with **zero byproduct**; **condensation polymerisation** joins bifunctional monomers **releasing small molecules (`H₂O` or `HCl`)**!',
      'Proteins contain **peptide (`–CONH–`)** links; fats/polyesters contain **ester (`–COO–`)** links.',
    ],
    introduction:
      'Life and modern industry both run on giant chain molecules called **macromolecules (polymers)**. Whether examining **starch, cellulose, proteins, and DNA** in your cells or **polythene, PVC, and nylon** in factories, repeating monomer units define every strength, texture, and function.',
    definitions: [
      {term: 'Monomer & Polymer', meaning: 'Small repeating reactive unit (**monomer**) joined covalently in thousands to form a giant chain (**polymer**).'},
      {term: 'Addition Polymerisation', meaning: 'Alkenes (`C=C`) open double bonds linking strictly into one product (e.g., `n C₂H₄ → (–CH₂–CH₂–)ₙ`).'},
      {term: 'Condensation Polymerisation', meaning: 'Monomers bearing two functional groups link together while eliminating a small molecule like **`H₂O`** (e.g., nylon, starch, proteins).'},
      {term: 'Peptide Bond', meaning: 'Amide linkage (`–CO–NH–`) formed between the `–COOH` of one amino acid and `–NH₂` of another.'},
      {term: 'Hydrolysis', meaning: 'Cleaving polymers back into monomers by adding **water** (catalysed by acid or digestive enzymes).'},
    ],
    formulas: [
      {label: 'Ethene → Polythene', expression: 'n CH₂=CH₂ --[heat, P, catalyst]--> (–CH₂–CH₂–)ₙ', notes: '100% atom economy (no small byproduct released).'},
      {label: 'Amino Acids → Dipeptide', expression: 'H₂N–R₁–COOH + H₂N–R₂–COOH ⇌ H₂N–R₁–CONH–R₂–COOH + H₂O', notes: 'Forward = condensation; Reverse = enzymatic hydrolysis in gut.'},
    ],
    sections: [
      {
        heading: 'Natural Biomolecules Inside Living Cells',
        paragraphs: [
          '1. **Carbohydrates**: Monomer = **glucose** → polymers **starch** (plant energy store), **glycogen** (animal store), **cellulose** (rigid plant cell wall). 2. **Proteins**: Monomers = **20 amino acids** linked by peptide bonds (enzymes, haemoglobin, muscles). 3. **Lipids (Fats/Oils)**: **Glycerol + 3 fatty acids** joined by ester bonds.',
        ],
      },
      {
        heading: 'Plastic Pollution & Sustainable Chemistry',
        paragraphs: [
          'Strong unreactive `C–C` backbones make polythene and PVC **non-biodegradable**, clogging Lagos/Nigerian drains and oceans for centuries. Solutions include **PET recycling**, **biodegradable bioplastics (PLA/starch blends)**, and cutting single-use nylon bags.',
        ],
      },
    ],
    typesList: [
      {name: 'Polythene / PVC / PTFE', description: 'Addition polymers from substituted ethene monomers.', example: 'Bags, water pipes, non-stick pans.'},
      {name: 'Nylon (Polyamide)', description: 'Condensation polymer mirroring protein peptide links.', example: 'Ropes, fishing nets, parachutes.'},
      {name: 'Terylene / PET (Polyester)', description: 'Condensation polymer linked by ester groups (`–COO–`).', example: 'Drink bottles, wrinkle-free cloth.'},
    ],
    characteristics: [
      'Natural polymers (starch, silk, rubber, cellulose) break down naturally via enzyme hydrolysis.',
      'Vulcanisation cross-links soft natural rubber chains with **sulphur** for tough heat-resistant car tyres.',
      'Protein denaturation (heat/acid) unfolds 3D shape destroying enzyme activity.',
    ],
    advantages: [
      'Synthetic polymers are lightweight, waterproof, corrosion-proof, and cheap to mould.',
    ],
    disadvantages: [
      'Non-biodegradable plastics choke waterways and release toxic fumes (e.g., HCl/dioxins) when burnt openly.',
    ],
    table: {
      title: 'Addition vs Condensation Polymerisation',
      headers: ['Feature', 'Addition', 'Condensation'],
      rows: [
        ['Monomer Type', 'Unsaturated (`C=C` alkenes)', 'Bifunctional (`–OH`, `–COOH`, `–NH₂`)'],
        ['Byproduct', 'NONE', 'Small molecule lost (`H₂O`, `HCl`)'],
        ['Synthetic Examples', 'Polythene, PVC, polystyrene', 'Nylon, Terylene (PET)'],
        ['Biodegradable?', 'Typically NO (`C–C` inert)', 'Natural ones YES (hydrolysable)'],
      ],
    },
    diagram: {
      title: 'Linking Monomers Into Macromolecules',
      ascii: '  Addition:     [C=C] + [C=C] + [C=C]  -->  -C-C-C-C-C-C-   (no H2O lost)\n  Condensation: [HO-A-OH] + [HOOC-B-COOH] --> [-O-A-OOC-B-] + H2O',
      description: 'Double bonds open in addition chains; functional groups eliminate water in condensation chains.',
    },
    workedExamples: [
      {
        problem: 'Identify the monomer of PVC, classify the polymerisation type, and state why burning PVC waste outdoors is dangerous.',
        steps: [
          'PVC stands for **poly(chloroethene)** → monomer is **chloroethene (vinyl chloride, `CH₂=CHCl`)**.',
          'Contains a `C=C` double bond → **addition polymerisation**.',
          'Open burning produces **toxic acidic hydrogen chloride (`HCl`) gas** and harmful dioxins.',
        ],
        answer: 'Monomer: chloroethene; Type: addition; Danger: emits toxic HCl fumes/dioxins.',
      },
    ],
    keyPoints: [
      'Addition polymerisation gives 100% single product; condensation loses `H₂O`/`HCl`.',
      'Peptide links join amino acids; ester links join fats and polyesters.',
      'Vulcanisation strengthens rubber with sulphur cross-links.',
      'Non-biodegradable plastics require recycling and reduced single-use waste.',
    ],
    topicSummary: 'Macromolecules built from repeating monomers explain both essential nutrition biomolecules and versatile modern plastics.',
    practiceQuestions: [
      {question: 'State two key differences between addition polymerisation and condensation polymerisation.', answer: 'Addition uses unsaturated alkene monomers with zero byproduct; condensation uses bifunctional monomers releasing small molecules like H₂O.'},
      {question: 'Name the natural monomer units of (a) starch and (b) proteins.', answer: '(a) Glucose (α-glucose). (b) Amino acids.'},
      {question: 'Identify the linkage group found in both nylon and natural proteins.', answer: 'Amide / peptide linkage (–CO–NH–).'},
      {question: 'What is vulcanisation of natural rubber and why is it carried out?', answer: 'Heating raw rubber with sulphur to form cross-links between polymer chains, increasing strength, elasticity, and wear/heat resistance for tyres.'},
      {question: 'Explain why polythene carrier bags persist in Nigerian gutters for decades whereas cotton cloth rots quickly.', answer: 'Polythene has unreactive C–C covalent backbones that microbial enzymes cannot hydrolyse; cotton is natural cellulose broken down easily by decomposers.'},
      {question: 'Write the chemical equation for polymerising ethene into polythene.', answer: 'n CH₂=CH₂ → (–CH₂–CH₂–)ₙ (under heat, high pressure, and catalyst).'},
    ],
  },
  {
    id: 'ss3-basic-science-t1-s6',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'basic-science',
    order: 7,
    title: 'Genetics, Inheritance & Evolution',
    summary: 'Connecting DNA structure, protein synthesis, mutation, natural selection, speciation, fossil evidence, and sickle-cell balancing selection.',
    readMinutes: 15,
    notes: [
      'DNA base-pairing rule: **`A–T` (2 H-bonds)** and **`G–C` (3 H-bonds)**; RNA replaces **`T` with `U` (Uracil)**!',
      'Evolution acts on **populations across generations**, NOT individuals wishing to change!',
    ],
    introduction:
      'Every organism carries a four-letter molecular instruction manual (**DNA**). Tiny copying mistakes (**mutations**) fuel variation, while **Charles Darwin’s natural selection** filters which traits thrive across changing climates, predators, and antibiotics—shaping the entire tree of life.',
    definitions: [
      {term: 'DNA Double Helix', meaning: 'Twisted sugar-phosphate ladder paired by nitrogenous bases **A=T** and **G≡C** storing genetic code.'},
      {term: 'Transcription & Translation', meaning: '**Transcription** copies DNA → mRNA inside nucleus; **Translation** reads mRNA codons at **ribosomes** to build proteins.'},
      {term: 'Natural Selection', meaning: 'Mechanism whereby individuals with advantageous heritable traits survive, reproduce more, and pass alleles onward.'},
      {term: 'Speciation', meaning: 'Formation of new distinct species when isolated populations diverge genetically so they can no longer interbreed.'},
      {term: 'Homologous Structures', meaning: 'Anatomical parts sharing **common evolutionary origin** adapted for varied jobs (e.g., human arm, bat wing, whale flipper).'},
    ],
    formulas: [
      {label: 'Central Dogma of Molecular Biology', expression: 'DNA --[Transcription]--> mRNA --[Translation/Ribosome]--> Protein', notes: 'Triplet code: **3 mRNA bases (1 codon)** specify **1 amino acid**.'},
      {label: 'Chargaff’s Base Ratio Rule', expression: '%A = %T   and   %G = %C   (so %A + %G = 50%)', notes: 'Classic JAMB calculation: if `A = 20%`, then `T = 20%`, leaving `60%` split as `G = 30%`, `C = 30%`!'},
    ],
    sections: [
      {
        heading: 'Darwin vs Lamarck',
        paragraphs: [
          '**Lamarck** wrongly proposed that acquired traits (e.g., stretching a neck) pass straight to offspring. **Darwin** rightly showed **pre-existing random variation + differential survival + inheritance** adapts species steadily (e.g., antibiotic-resistant bacteria, insecticide-resistant mosquitoes, Darwin’s finches).',
        ],
      },
      {
        heading: 'Five Major Lines of Evidence for Evolution',
        paragraphs: [
          '1. **Fossil record** (transitional forms in rock strata). 2. **Comparative anatomy** (pentadactyl limb). 3. **Comparative embryology** (similar early vertebrate embryos). 4. **Molecular biochemistry** (shared DNA/cytochrome c sequences). 5. **Geographic distribution** (isolated island species).',
        ],
      },
    ],
    typesList: [
      {name: 'Point Mutation', description: 'Single DNA base substituted, deleted, or inserted.', example: 'Sickle-cell HbA → HbS.'},
      {name: 'Geographic Isolation', description: 'Mountains/rivers split gene pool enabling speciation.', example: 'Island finch beaks.'},
      {name: 'Heterozygote Advantage', description: 'Carriers out-survive both homozygotes in a specific habitat.', example: 'AS trait resisting severe malaria in West Africa.'},
    ],
    characteristics: [
      'Only mutations in **gametes (germ cells)** are inherited by offspring.',
      'Adaptations are relative to current environment—when habitat changes, once-neutral alleles can become vital.',
      'RNA is single-stranded using ribose sugar and Uracil (`U`).',
    ],
    advantages: [
      'Explains emerging drug resistance in malaria/TB, guiding rotating combination therapies.',
    ],
    disadvantages: [
      'Misusing antibiotics accelerates rapid natural selection of superbugs.',
    ],
    table: {
      title: 'DNA vs RNA Comparison',
      headers: ['Feature', 'DNA', 'RNA'],
      rows: [
        ['Strands', 'Double-stranded helix', 'Single-stranded'],
        ['Sugar', 'Deoxyribose', 'Ribose'],
        ['Nitrogen Bases', 'A, T, G, C', 'A, U, G, C (Uracil)'],
        ['Primary Location', 'Nucleus (mostly)', 'Nucleus & Cytoplasm/Ribosomes'],
      ],
    },
    diagram: {
      title: 'Natural Selection Loop',
      ascii: '  [Random Variation] -> [Struggle for Existence] -> [Best Adapted Survive]\n           ^                                                 |\n           +------ [Pass Advantageous Alleles to Offspring] <-+',
      description: 'Across many generations, beneficial alleles rise in frequency inside the population gene pool.',
    },
    workedExamples: [
      {
        problem: 'A double-stranded DNA molecule contains 18% Adenine (A). Calculate the percentage of Cytosine (C), and transcribe the DNA strand `TAC-GGA-CTT` into mRNA.',
        steps: [
          'By Chargaff’s rule: `T = A = 18%`. Together `A + T = 36%`.',
          'Remaining `G + C = 100% − 36% = 64%` → `C = 64% / 2 = 32%`.',
          'Transcribe DNA `TAC-GGA-CTT` (`A→U, T→A, C→G, G→C`): **`AUG-CCU-GAA`**.',
        ],
        answer: 'Cytosine = 32%; mRNA = AUG-CCU-GAA.',
      },
    ],
    keyPoints: [
      'DNA base pairing: `A=T`, `G≡C`; mRNA substitutes `U` for `T`.',
      'Transcription occurs in the nucleus; translation occurs at ribosomes.',
      'Darwinian natural selection relies on variation, heredity, and differential reproduction.',
      'Sickle-cell `AS` persists in malaria zones via heterozygote advantage.',
    ],
    topicSummary: 'DNA mutations create heritable variety, and natural selection continuously shapes species adaptation and evolution.',
    practiceQuestions: [
      {question: 'If a double-stranded DNA sample contains 28% Guanine, find the percentage of Adenine.', answer: 'C = G = 28% (total G+C = 56%). Remaining A+T = 44% → A = 22%.'},
      {question: 'Write the complementary mRNA codon sequence transcribed from DNA template `ATC-GCA-TTG`.', answer: 'UAG-CGU-AAC.'},
      {question: 'Explain why Lamarck’s theory of acquired characteristics is rejected by modern genetics.', answer: 'Changes to body cells during life (e.g., lifting weights, stretching) do not alter gamete DNA and therefore cannot be inherited by offspring.'},
      {question: 'State the role of homologous organs such as the pentadactyl limb in supporting evolution.', answer: 'Similar underlying bone plans across frogs, bats, whales, and humans point to divergence from a shared common vertebrate ancestor.'},
      {question: 'Why does the sickle-cell allele (HbS) stay relatively common in tropical West Africa despite harming SS individuals?', answer: 'Heterozygote advantage: AS carriers enjoy partial protection against deadly Plasmodium falciparum malaria while avoiding severe sickle-cell crises.'},
      {question: 'Distinguish clearly between transcription and translation.', answer: 'Transcription synthesises mRNA from a DNA template inside the nucleus; translation decodes mRNA codons into an amino-acid protein chain at ribosomes.'},
    ],
  },
  {
    id: 'ss3-basic-science-t1-s7',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'basic-science',
    order: 8,
    title: 'Homeostasis & Endocrine Integration',
    summary: 'Coordinating nervous reflexes with endocrine hormones, blood-glucose insulin/glucagon control, thermoregulation, liver homeostasis, and feedback loops.',
    readMinutes: 15,
    notes: [
      '**Nervous control** = ultra-fast electrical impulses, short-lived, targeted; **Endocrine control** = slower chemical hormones via blood, longer-lasting, widespread.',
      '**Insulin** lowers blood glucose (`glucose → glycogen`); **Glucagon** raises blood glucose (`glycogen → glucose`)!',
    ],
    introduction:
      'Whether you sprint in 36 °C afternoon sun or fast until evening, your body keeps **temperature (~37 °C), blood sugar (~90 mg/dL), pH (~7.4), and water balance** tightly steady. This harmony runs on **negative-feedback loops** linking the **brain, skin, liver, pancreas, and endocrine glands**.',
    definitions: [
      {term: 'Homeostasis', meaning: 'Maintenance of a **constant internal environment** despite shifting external conditions.'},
      {term: 'Negative Feedback', meaning: 'Self-correcting mechanism reversing any deviation back toward a normal **set point** (like a room thermostat).'},
      {term: 'Hormone', meaning: 'Chemical messenger secreted directly into the blood by a ductless **endocrine gland**, acting on specific target organs.'},
      {term: 'Insulin & Glucagon', meaning: 'Antagonistic pancreatic hormones (Islets of Langerhans) regulating blood glucose concentration.'},
      {term: 'Vasodilation vs Vasoconstriction', meaning: 'Skin arterioles **widen** in heat (boost radiation cooling) and **narrow** in cold (conserve core heat).'},
    ],
    formulas: [
      {label: 'Glucose Homeostasis Switch', expression: 'High Glucose → Insulin → Glycogen (Liver/Muscle)  |  Low Glucose → Glucagon → Glucose', notes: 'Failure of insulin secretion/response causes **diabetes mellitus**.'},
      {label: 'Synaptic Reflex Arc Path', expression: 'Receptor → Sensory Neurone → Relay (Spinal Cord) → Motor Neurone → Effector', notes: 'Reflexes protect the body instantaneously before conscious pain reaches the brain!'},
    ],
    sections: [
      {
        heading: 'Thermoregulation by the Hypothalamus & Skin',
        paragraphs: [
          'When **too hot**: hypothalamus activates **sweat glands** (evaporative cooling), **vasodilation** of surface arterioles, hairs lie flat, reduced metabolic rate. When **too cold**: **shivering** (muscle heat), **vasoconstriction**, hairs erect (trapping insulating air), zero sweat.',
        ],
      },
      {
        heading: 'Master Endocrine Glands & Emergency Response',
        paragraphs: [
          '**Pituitary** (*master gland*): ADH, TSH, FSH, LH, growth hormone. **Thyroid**: thyroxine (metabolic rate; iodine deficiency → **goitre**). **Adrenal**: **adrenaline** ("fight or flight" — raises heart rate, dilates bronchioles, breaks down glycogen for instant energy!).',
        ],
      },
    ],
    typesList: [
      {name: 'Type 1 Diabetes', description: 'Pancreas fails to produce insulin (autoimmune).', example: 'Requires regular insulin injections.'},
      {name: 'Type 2 Diabetes', description: 'Cells become resistant to insulin.', example: 'Managed via diet, exercise, oral meds.'},
      {name: 'Simple Reflex Arc', description: 'Automatic spinal-cord response bypassing conscious thought.', example: 'Pulling hand off hot pot.'},
    ],
    characteristics: [
      'Liver acts as the body’s main chemical warehouse (deamination, glycogen storage, detoxification, heat generation, bile production).',
      'Hormones travel everywhere in blood yet affect only cells bearing matching **receptor proteins**.',
      'After acting, hormones are broken down by the liver and excreted by kidneys.',
    ],
    advantages: [
      'Negative feedback protects fragile enzymes from denaturing due to heat or pH swings.',
    ],
    disadvantages: [
      'Endocrine failure (diabetes, goitre, dwarfism) disrupts whole-body metabolism seriously.',
    ],
    table: {
      title: 'Nervous System vs Endocrine System',
      headers: ['Feature', 'Nervous Control', 'Endocrine Control'],
      rows: [
        ['Signal Type', 'Electrical impulses (+ neurotransmitters)', 'Chemical hormones'],
        ['Pathway', 'Neurones / nerves', 'Bloodstream'],
        ['Speed', 'Very fast (milliseconds)', 'Slower (seconds to hours)'],
        ['Duration', 'Brief / localised', 'Long-lasting / widespread'],
      ],
    },
    diagram: {
      title: 'Negative Feedback Loop (Blood Glucose)',
      ascii: '  Meal -> [Blood Glucose Rises] -> Pancreas secretes INSULIN\n                                            |\n  [Normal ~90 mg/dL] <--- Liver stores GLYCOGEN <---+\n\n  Fasting -> [Blood Glucose Drops] -> Pancreas secretes GLUCAGON\n                                              |\n  [Normal ~90 mg/dL] <--- Liver releases GLUCOSE <---+',
      description: 'Antagonistic hormone pairs pull deviations smoothly back to the homeostatic set point.',
    },
    workedExamples: [
      {
        problem: 'Compare the physiological changes occurring in a student’s skin on (a) a cold Harmattan morning (14 °C) vs (b) a humid afternoon run (36 °C).',
        steps: [
          '(a) Cold: **vasoconstriction** shifts warm blood deep, sweat stops, hair erects, and skeletal muscles **shiver** to generate heat.',
          '(b) Hot: **vasodilation** pushes warm blood to surface for radiation, **sweat evaporates** absorbing latent heat, hairs flatten.',
        ],
        answer: 'Cold = vasoconstriction + shivering; Hot = vasodilation + evaporative sweating.',
      },
    ],
    keyPoints: [
      'Homeostasis runs on negative feedback returning deviations to a set point.',
      'Insulin decreases blood glucose; glucagon and adrenaline increase blood glucose.',
      'Hypothalamus controls core body temperature via skin blood flow and sweat.',
      'Pituitary acts as master gland; iodine deficiency causes thyroid goitre.',
    ],
    topicSummary: 'Integrated nervous reflexes and negative-feedback hormone loops defend stable temperature, sugar, and internal chemistry.',
    practiceQuestions: [
      {question: 'State three key differences between nervous coordination and hormonal coordination.', answer: 'Nervous uses electrical impulses along neurones (very fast, short-lived, localised). Hormonal uses chemicals in blood (slower, longer-lasting, widespread).'},
      {question: 'Name the two antagonistic hormones produced by the Islets of Langerhans and state each effect on blood sugar.', answer: 'Insulin lowers blood glucose by promoting liver/muscle glycogen storage; glucagon raises blood glucose by converting glycogen back to glucose.'},
      {question: 'Explain why sweating cools the skin effectively during exercise in dry air.', answer: 'Liquid sweat absorbs latent heat of vaporisation directly from the skin surface as it evaporates into water vapour.'},
      {question: 'Identify the deficiency disease caused by lack of iodine in the diet and the gland involved.', answer: 'Goitre (swollen neck/thyroid gland) — cannot synthesise sufficient thyroxine hormone.'},
      {question: 'State three emergency body responses triggered by adrenaline during sudden danger.', answer: 'Faster heartbeat/pulse, wider airways (bronchioles) for extra O₂, rapid breakdown of liver glycogen into blood glucose, dilated pupils, and blood diverted to muscles.'},
      {question: 'Trace the exact pathway of a withdrawal reflex arc when touching a hot iron.', answer: 'Pain receptor (skin) → sensory neurone → relay neurone (spinal cord) → motor neurone → arm flexor muscle (effector pulls hand back).'},
    ],
  },
];
