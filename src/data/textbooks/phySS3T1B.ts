import type {LessonTopic} from '../../types';

export const PHY_SS3_T1B_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-physics-t1-s2',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'physics',
    order: 5,
    title: 'Electromagnetic Induction & Lenz’s Law',
    summary:
      'Deep dive into magnetic flux (Φ = BA cos θ), Lenz’s energy-conservation proof, eddy-current damping & induction furnaces, self-inductance (L, E = −L dI/dt), and energy stored in an inductor (½LI²).',
    readMinutes: 18,
    notes: [],
    introduction:
      'Drop a strong magnet down a plain copper pipe—instead of plummeting in 0.3 seconds, it drifts eerily downward like a feather in slow motion! Swirling invisible EDDY currents obey Lenz’s law furiously fighting the falling magnet—the exact braking force inside modern high-speed bullet trains!',
    definitions: [
      {term: 'Magnetic Flux (Φ)', meaning: 'Total magnetic field lines passing perpendicularly through an area A: Φ = B A cos θ (SI unit: weber, Wb = T·m²).'},
      {term: 'Flux Linkage (NΦ)', meaning: 'Product of coil turns N and magnetic flux Φ through each turn (unit: Wb-turns).'},
      {term: 'Eddy Currents', meaning: 'Closed looping currents induced inside solid metal sheets/blocks exposed to changing magnetic fields.'},
      {term: 'Self-Inductance (L)', meaning: 'Property of a single coil opposing any change in its OWN current: E = −L(ΔI/Δt) (SI unit: henry, H).'},
      {term: 'Mutual Inductance (M)', meaning: 'Induction of EMF in a neighbouring secondary coil by changing current in a primary coil (basis of transformers & wireless charging!).'},
    ],
    formulas: [
      {label: 'Magnetic Flux', expression: 'Φ = B A cos θ', notes: 'θ between B and area NORMAL!'},
      {label: 'Self-Induced Back EMF', expression: 'E = −L (ΔI / Δt)', notes: 'SI unit of L: henry (H = V·s/A).'},
      {label: 'Energy Stored in Inductor', expression: 'U = ½ L I²', notes: 'Stored inside magnetic field!'},
    ],
    sections: [
      {
        heading: 'Why Lenz’s Law MUST Be True (Energy Conservation Proof)',
        paragraphs: ['Imagine if an induced current HELPED the approaching magnet instead of opposing it: the magnet would shoot faster inside automatically, generating endless free energy out of nothing—violating energy conservation! So nature forces induced poles to REPEL approaching magnets and ATTRACT departing magnets (mechanical work done pushing the magnet becomes electrical energy!).'],
      },
      {
        heading: 'Useful vs Harmful Eddy Currents',
        paragraphs: ['Eddy currents aren’t always villains:'],
        bullets: [
          'Useful: induction cookers & metal-melting furnaces, silent electromagnetic train brakes, airport metal detectors, damping analog meter needles!',
          'Harmful: overheating solid transformer & motor cores (prevented by cutting iron into thin insulated LAMINATIONS!).',
        ],
      },
    ],
    typesList: [
      {name: 'Approaching North Pole', description: 'Coil face becomes NORTH (repels!).', example: 'Must push harder against repulsion.'},
      {name: 'Departing North Pole', description: 'Coil face becomes SOUTH (attracts!).', example: 'Must pull harder against attraction.'},
      {name: 'Self-Induction', description: 'Single coil chokes sudden current spikes.', example: 'Spark when opening switch on heavy motor!'},
    ],
    characteristics: [
      'Cutting a copper disc with radial slots slashes eddy currents dramatically, letting a pendulum swing freely through a magnet!',
    ],
    advantages: [
      'Eddy-current braking stops trains and roller coasters smoothly with ZERO brake-pad wear.',
    ],
    disadvantages: [
      'Unlaminated cores waste massive electrical power as heat; opening inductive circuits sparks switches.',
    ],
    table: {
      title: 'Lenz’s Law Pole Predictor for a Magnet Near a Coil',
      headers: ['Magnet Action', 'Induced Near Coil Face', 'Force Felt'],
      rows: [
        ['North pole pushed IN', 'North (N)', 'Repulsion (opposes entry)'],
        ['North pole pulled OUT', 'South (S)', 'Attraction (opposes exit)'],
        ['South pole pushed IN', 'South (S)', 'Repulsion (opposes entry)'],
        ['South pole pulled OUT', 'North (N)', 'Attraction (opposes exit)'],
      ],
    },
    diagram: {
      title: 'Lenz’s Law: Pushing North Pole Into Coil',
      ascii:
        '   [ S  N ] ===> move in ===>   ( N  | coil |  S )\n' +
        '                                 <-- repels N! (work done -> electrical E!)',
      description: 'Pushing a North pole toward a closed coil induces a North pole facing it—opposing entry and converting your push work straight into current.',
    },
    workedExamples: [
      {
        problem: 'A 200-turn coil experiences a magnetic flux drop from 0.05 Wb to 0.01 Wb in 0.2 s. Find the magnitude of the induced EMF.',
        steps: [
          'Change in flux ΔΦ = 0.05 − 0.01 = 0.04 Wb.',
          '|E| = N × (ΔΦ ÷ Δt) = 200 × (0.04 ÷ 0.2) = 200 × 0.2 = 40.0 V.',
        ],
        answer: 'Induced EMF = 40.0 V.',
      },
      {
        problem: 'Calculate the magnetic energy stored in a 0.4 H inductor carrying a steady current of 5.0 A.',
        steps: [
          'U = ½ L I² = ½ × 0.4 × 5² = 0.2 × 25 = 5.0 J.',
        ],
        answer: 'Stored energy = 5.0 J.',
      },
    ],
    keyPoints: [
      'Φ = BA cos θ (weber, Wb); NΦ = flux linkage.',
      'Lenz’s law upholds conservation of energy (repels incoming, attracts leaving!).',
      'Energy in inductor: U = ½LI²; self-induced EMF E = −L(ΔI/Δt).',
      'Eddy currents cook food & brake trains, but heat transformer cores unless laminated.',
    ],
    topicSummary:
      'Changing magnetic flux linkage drives self- and mutual induction obeying Lenz’s energy-conserving opposition—explaining eddy-current brakes, induction cookers, inductor energy (½LI²), and laminated cores.',
    practiceQuestions: [
      {question: 'Show briefly how Lenz’s law illustrates the principle of conservation of energy.', answer: 'Opposing motion requires mechanical work to push/pull the magnet, which converts cleanly into electrical energy—preventing impossible free energy.'},
      {question: 'Name two practical uses AND one harmful effect of eddy currents.', answer: 'Uses: induction furnaces/cookers, electromagnetic braking. Harmful: heating solid transformer cores.'},
      {question: 'Why does a strong magnet fall very slowly down a vertical copper tube?', answer: 'Falling flux induces swirling eddy currents in the copper whose magnetic field opposes the falling magnet (Lenz’s law).'},
      {question: 'Find the induced EMF across a 2 H inductor if current drops from 6 A to 2 A in 0.1 s.', answer: '|E| = L(ΔI/Δt) = 2 × (4/0.1) = 80 V.'},
      {question: 'State the SI units of magnetic flux (Φ) and self-inductance (L).', answer: 'Flux: weber (Wb); Inductance: henry (H).'},
      {question: 'What is the energy stored in a 0.5 H coil carrying 4 A?', answer: 'U = ½ × 0.5 × 4² = 4.0 J.'},
    ],
  },
  {
    id: 'ss3-physics-t1-s3',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'physics',
    order: 6,
    title: 'Transformers & Grid Power Loss',
    summary:
      'National grid transmission math (P_loss = I²R), why electricity travels at 132 kV / 330 kV instead of 240 V, voltage drop along transmission lines (ΔV = IR), and worked grid-loss comparisons.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Why do giant steel pylons outside Nigerian towns blast electricity overhead at a terrifying 330,000 volts instead of safe 240 volts? Because boosting voltage 1,000× cuts current 1,000×—slashing wasted cable heat loss (I²R) by a jaw-dropping ONE MILLION TIMES!!',
    definitions: [
      {term: 'Transmission Line Loss (I²R)', meaning: 'Wasted Joule heat dissipated inside overhead aluminium/copper power cables: P_loss = I² R_line.'},
      {term: 'Line Voltage Drop (ΔV)', meaning: 'Voltage lost along long cables before reaching homes: ΔV = I R_line (so V_received = V_sent − IR_line!).'},
      {term: 'National Grid', meaning: 'Interconnected network of power stations, step-up pylons, substations, and step-down transformers delivering electricity nationwide.'},
      {term: 'AC Advantage for Grids', meaning: 'AC lets cheap static transformers step voltage up and down effortlessly—impossible with old Edison DC grids!'},
      {term: 'ACSR Conductor', meaning: 'Aluminium Conductor Steel-Reinforced overhead cable wrapping lightweight aluminium strands around a strong steel core to balance low cost, low weight, and tensile strength.'},
    ],
    formulas: [
      {label: 'Current Sent Down Line', expression: 'I = P_transmitted / V_line', notes: 'Higher V → TINY current I!'},
      {label: 'Heat Power Lost in Line', expression: 'P_loss = I² R_line = (P / V)² R_line', notes: 'Inversely proportional to V²!'},
      {label: 'Line Voltage Drop', expression: 'ΔV = I R_line', notes: 'Subtract from V_sent to get home V.'},
    ],
    sections: [
      {
        heading: 'Comparing Low-Voltage vs High-Voltage Power Transmission',
        paragraphs: ['Suppose Kainji must send 10 MW along a 2 Ω cable:'],
        bullets: [
          'At 1,000 V (low V): I = 10,000,000 ÷ 1,000 = 10,000 A → P_loss = (10,000)² × 2 = 200,000,000 W (ENTIRE power lost melting wires!!).',
          'At 100,000 V (100 kV — 100× higher!): I = 100 A → P_loss = 100² × 2 = 20,000 W (10,000× SMALLER loss — 99.8% arrives cleanly!!).',
        ],
      },
      {
        heading: 'Why Overhead Cables Use Aluminium + Steel Core (Not Pure Copper)',
        paragraphs: ['Pure copper is too heavy and costly for huge spans between pylons; aluminium is far lighter and cheaper while a thin central steel strand (ACSR cable!) provides tensile strength against wind and sagging.'],
      },
    ],
    typesList: [
      {name: 'Primary Transmission (330/132 kV)', description: 'Long cross-country steel pylons.', example: 'Kainji/Egbin → major cities.'},
      {name: 'Sub-Transmission (33/11 kV)', description: 'Regional feeder lines.', example: 'City injection substations.'},
      {name: 'Distribution (415/240 V)', description: 'Street concrete poles into homes.', example: '3-phase 415 V; single-phase 240 V!'},
    ],
    characteristics: [
      'NEVER compute cable heat loss using V_sent² / R_line! That uses full transmission voltage instead of cable voltage drop (ΔV = IR)! Always find I first, then P_loss = I²R_line!',
    ],
    advantages: [
      'High-voltage AC slashes wire thickness, copper cost, and wasted I²R heat across entire countries.',
    ],
    disadvantages: [
      '330 kV lines require tall expensive pylons, wide safety clearances, and heavy ceramic/glass insulators.',
    ],
    table: {
      title: 'Effect of Multiplying Transmission Voltage on Power Loss',
      headers: ['Voltage Factor', 'Line Current (I)', 'Heat Loss (I²R)'],
      rows: [
        ['1× (V)', 'I', 'P_loss'],
        ['2× (2V)', 'I / 2', 'P_loss / 4  (75% saved!)'],
        ['10× (10V)', 'I / 10', 'P_loss / 100  (99% saved!)'],
        ['100× (100V)', 'I / 100', 'P_loss / 10,000!'],
      ],
    },
    diagram: {
      title: 'National Grid Step-Up & Step-Down Chain',
      ascii:
        '  [Power Station] -> [Step-Up] ===(330 kV, tiny I!)===> [Step-Down] -> [Homes]\n' +
        '     11–16 kV        transformer   overhead cables      11 kV -> 240 V',
      description: 'Stepping voltage up at the station shrinks current and slashes I²R cable loss across long distances before stepping back down safely for consumers.',
    },
    workedExamples: [
      {
        problem: 'A generator sends 200 kW of power along a transmission line of total resistance 5 Ω. Calculate the power lost as heat if transmitted at: (a) 2,000 V, and (b) 20,000 V.',
        steps: [
          '(a) At 2,000 V: I = 200,000 ÷ 2,000 = 100 A → P_loss = 100² × 5 = 50,000 W (50 kW = 25% wasted!).',
          '(b) At 20,000 V: I = 200,000 ÷ 20,000 = 10 A → P_loss = 10² × 5 = 500 W (0.5 kW = only 0.25% wasted!).',
        ],
        answer: '(a) 50 kW lost; (b) 0.5 kW lost (100× reduction!).',
      },
    ],
    keyPoints: [
      'Always find I = P/V first, then P_loss = I²R_line (NEVER V²/R_line!).',
      'P_loss ∝ 1/V² — raising V by 10× cuts loss by 100×!',
      'AC wins over DC for grids because transformers step AC up/down effortlessly.',
      'Aluminium-core steel-reinforced (ACSR) cables cut weight & sag.',
    ],
    topicSummary:
      'High-voltage AC transmission defeats Joule heating (P_loss = I²R) across national grids, pairing step-up transformers, lightweight ACSR pylons, and local step-down substations safely.',
    practiceQuestions: [
      {question: 'Why is electricity transmitted over long distances at very high voltage instead of 240 V?', answer: 'Higher voltage cuts line current (I = P/V), slashing heat loss (P_loss = I²R) inversely with V² and allowing thinner cheaper cables.'},
      {question: 'Why must students NEVER use P_loss = V_line² / R_line for power-loss calculations?', answer: 'Because V_line is total voltage to the load, NOT the small voltage drop (ΔV = IR) across the cable resistance itself.'},
      {question: 'If transmission voltage triples from V to 3V for the same power, by what factor does line heat loss drop?', answer: '9 times (3² = 9).'},
      {question: 'Calculate the voltage drop along a 4 Ω power cable carrying 5 A.', answer: 'ΔV = IR = 5 × 4 = 20 V.'},
      {question: 'State one major reason AC is preferred over DC for national grid distribution.', answer: 'AC voltage can be stepped up and down efficiently using simple static transformers.'},
      {question: 'Why are tall power cables made from steel-reinforced aluminium instead of pure copper?', answer: 'Aluminium is cheaper and lighter; central steel strands add high tensile strength to stop snapping.'},
    ],
  },
  {
    id: 'ss3-physics-t1-s4',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'physics',
    order: 7,
    title: 'AC Circuits: Reactance & Impedance',
    summary:
      'RMS vs peak AC values (V_rms = V₀/√2), inductive reactance (X_L = 2πfL), capacitive reactance (X_C = 1/2πfC), RLC impedance Z = √(R² + (X_L − X_C)²), resonance, and phase angle.',
    readMinutes: 19,
    notes: [],
    introduction:
      'In DC circuits, only resistors fight electric current. Switch to alternating current (AC) and suddenly inductors choke high frequencies while capacitors block low frequencies—letting one tiny tuning knob lock onto ONE single FM radio station out of hundreds flying through the air!',
    definitions: [
      {term: 'Root-Mean-Square (RMS) Value', meaning: 'Effective DC-equivalent AC value delivering identical heating power: V_rms = V₀ / √2 ≈ 0.707 V₀; I_rms = I₀ / √2! (Mains 230 V is RMS → peak ≈ 325 V!).'},
      {term: 'Inductive Reactance (X_L)', meaning: 'Opposition of an inductor to AC: X_L = ωL = 2πfL (Ω); RISES with frequency f (blocks high f!).'},
      {term: 'Capacitive Reactance (X_C)', meaning: 'Opposition of a capacitor to AC: X_C = 1/(ωC) = 1/(2πfC) (Ω); DROPS with frequency f (blocks DC, passes high f!).'},
      {term: 'Impedance (Z)', meaning: 'Total combined AC opposition of resistor + inductor + capacitor: Z = √[R² + (X_L − X_C)²] (SI unit: ohm, Ω).'},
      {term: 'Resonance (Series RLC)', meaning: 'Exact frequency where X_L = X_C → impedance hits MINIMUM (Z = R) and current spikes to MAXIMUM!'},
    ],
    formulas: [
      {label: 'RMS ↔ Peak Values', expression: 'V_rms = V₀ / √2 ≈ 0.707 V₀   |   I_rms = I₀ / √2', notes: 'Mains "240 V" is RMS!'},
      {label: 'Reactances (Ω)', expression: 'X_L = 2π f L   |   X_C = 1 / (2π f C)', notes: 'L in H, C in F (convert μF!).'},
      {label: 'Series RLC Impedance', expression: 'Z = √[ R² + (X_L − X_C)² ]', notes: 'I_rms = V_rms / Z.'},
      {label: 'Resonant Frequency', expression: 'f₀ = 1 / [ 2π √(L C) ]', notes: 'Occurs when X_L = X_C!'},
    ],
    sections: [
      {
        heading: 'Phase Relationships (Mnemonic: "ELI the ICE man"!)',
        paragraphs: ['Remember phase angles in pure AC components in 2 seconds:'],
        bullets: [
          'Pure Resistor (R): Voltage and Current are IN PHASE (0°).',
          'Pure Inductor (L — "ELI"): Voltage (E) LEADS Current (I) by 90° (π/2)!',
          'Pure Capacitor (C — "ICE"): Current (I) LEADS Voltage (E) by 90° (π/2)!',
          'Net RLC phase angle: tan φ = (X_L − X_C) / R; Power factor = cos φ = R / Z!',
        ],
      },
      {
        heading: 'Series RLC Resonance in Radio Tuning',
        paragraphs: ['Turn a radio dial (changing variable capacitor C!) until f₀ = 1/(2π√LC) matches your favourite FM frequency: X_L and X_C cancel straight out, Z drops to pure R, and current surges massively to isolate that ONE station!'],
      },
    ],
    typesList: [
      {name: 'Pure Resistive Load', description: 'Zero phase lag; dissipates full heat (P = I²R).', example: 'Heater, kettle, incandescent bulb.'},
      {name: 'Inductive Load', description: 'X_L = 2πfL; blocks high f.', example: 'Choke coil, motor windings.'},
      {name: 'Capacitive Load', description: 'X_C = 1/2πfC; blocks DC (f=0 → ∞ Ω!).', example: 'Radio filter & DC-blocking cap.'},
    ],
    characteristics: [
      'Pure inductors and pure capacitors dissipate ZERO true average power (cos 90° = 0!)—they only borrow and return energy each cycle!',
    ],
    advantages: [
      'RLC resonance isolates crystal-clear radio/TV channels cleanly without mechanical switches.',
    ],
    disadvantages: [
      'Low power factor (cos φ < 1) in factory motors wastes higher grid currents without capacitor correction banks.',
    ],
    table: {
      title: 'AC Component Summary: R vs L vs C',
      headers: ['Component', 'Opposition (Ω)', 'Freq Trend (f ↑)', 'Phase ("ELI the ICE man")'],
      rows: [
        ['Resistor (R)', 'R', 'Constant', 'In phase (0°)'],
        ['Inductor (L)', 'X_L = 2πfL', 'Increases (blocks high f)', 'V leads I by 90°'],
        ['Capacitor (C)', 'X_C = 1/(2πfC)', 'Decreases (blocks DC)', 'I leads V by 90°'],
      ],
    },
    diagram: {
      title: 'Impedance Phasor Triangle (Series RLC)',
      ascii:
        '            /|  Z = √(R² + (X_L − X_C)²)\n' +
        '          /  |  X_L − X_C\n' +
        '        /φ   |\n' +
        '       +-----+\n' +
        '          R    (At resonance X_L = X_C -> φ = 0°, Z_min = R!)',
      description: 'Because inductive and capacitive reactances oppose by 180°, they subtract directly before Pythagoras combines them with R.',
    },
    workedExamples: [
      {
        problem: 'A series RLC circuit has R = 30 Ω, X_L = 90 Ω, and X_C = 50 Ω connected to a 100 V (RMS) AC source. Calculate: (a) impedance Z, (b) RMS current, and (c) power factor cos φ.',
        steps: [
          'Net reactance: X_L − X_C = 90 − 50 = 40 Ω.',
          '(a) Z = √(30² + 40²) = √(900 + 1,600) = √2,500 = 50 Ω.',
          '(b) I_rms = V_rms ÷ Z = 100 ÷ 50 = 2.0 A.',
          '(c) Power factor cos φ = R ÷ Z = 30 ÷ 50 = 0.60.',
        ],
        answer: '(a) Z = 50 Ω; (b) I_rms = 2.0 A; (c) cos φ = 0.60.',
      },
    ],
    keyPoints: [
      'V_rms = V₀/√2; X_L = 2πfL; X_C = 1/(2πfC).',
      'Impedance Z = √[R² + (X_L − X_C)²]; NEVER simply add R + X_L + X_C!',
      'At resonance: X_L = X_C → Z = R (min), I = MAX, f₀ = 1/(2π√LC).',
      'True power P = I_rms V_rms cos φ (zero for pure L or C!).',
    ],
    topicSummary:
      'Alternating-current circuits combine resistance and frequency-dependent reactances via impedance phasors—unlocking RMS power calculations, ELI/ICE phase rules, and resonant radio tuning.',
    practiceQuestions: [
      {question: 'A sinusoidal AC supply has peak voltage 340 V. Find its RMS voltage (√2 = 1.414).', answer: 'V_rms = 340 ÷ 1.414 ≈ 240 V.'},
      {question: 'Why does a capacitor block steady DC completely yet allow AC to flow?', answer: 'For DC, f = 0 Hz → X_C = 1/(2π×0×C) = ∞ Ω (infinite opposition). Higher f lowers X_C.'},
      {question: 'State the condition for resonance in a series RLC circuit and its effect on current.', answer: 'X_L = X_C (f₀ = 1/2π√LC). Impedance hits minimum (Z = R), so current peaks at maximum.'},
      {question: 'Find the inductive reactance of a 0.1 H coil at 50 Hz (π = 3.14).', answer: 'X_L = 2 × 3.14 × 50 × 0.1 = 31.4 Ω.'},
      {question: 'Why is the average power absorbed by a pure inductor over one complete cycle zero?', answer: 'Voltage and current are 90° out of phase (cos 90° = 0)—energy stored in one quarter-cycle returns in the next.'},
      {question: 'In a series RL circuit with R = 6 Ω and X_L = 8 Ω, find impedance Z.', answer: 'Z = √(6² + 8²) = 10 Ω.'},
    ],
  },
  {
    id: 'ss3-physics-t1-s5',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'physics',
    order: 8,
    title: 'Capacitance & Stored Energy',
    summary:
      'Capacitance (C = Q/V), parallel-plate factors (C = ε₀εᵣA/d), capacitors in series vs parallel (OPPOSITE to resistors!), energy stored (U = ½CV² = ½QV), and camera-flash/smoothing uses.',
    readMinutes: 17,
    notes: [],
    introduction:
      'A camera flash unleashes a blinding mini-sunburst in a thousandth of a second—far faster than any AA battery could ever discharge! Its secret powerhouse is a tiny CAPACITOR silently hoarding electric charge and dumping it all in one electrifying snap!',
    definitions: [
      {term: 'Capacitor', meaning: 'Two parallel conducting plates separated by an insulating dielectric used to store electric charge and electrostatic energy.'},
      {term: 'Capacitance (C)', meaning: 'Charge stored per unit potential difference across plates: C = Q/V (SI unit: farad, F = 1 C/V; usually μF = 10⁻⁶ F or pF = 10⁻¹² F).'},
      {term: 'Dielectric', meaning: 'Insulating material placed between capacitor plates (e.g., paper, mica, ceramic, plastic) that prevents shorting AND boosts capacitance by factor εᵣ!'},
      {term: 'Dielectric Constant (εᵣ)', meaning: 'Ratio of capacitance with dielectric to capacitance in vacuum (always > 1; air ≈ 1).'},
      {term: 'Time Constant (τ = RC)', meaning: 'Time taken for a charging/discharging capacitor through resistor R to move ~63% toward its target voltage.'},
    ],
    formulas: [
      {label: 'Defining Equation', expression: 'C = Q / V   ⇒   Q = C V', notes: '1 F = 1 C/V (huge unit!).'},
      {label: 'Parallel-Plate Factors', expression: 'C = (ε₀ εᵣ A) / d', notes: 'Larger A, smaller d, higher εᵣ → bigger C!'},
      {label: 'Series vs Parallel (Opposite of R!)', expression: 'Parallel: C = C₁ + C₂  |  Series: 1/C = 1/C₁ + 1/C₂', notes: 'NEVER mix up with resistors!'},
      {label: 'Stored Energy', expression: 'U = ½ C V² = ½ Q V = Q² / (2 C)', notes: 'Half of battery work QV is lost as heat!'},
    ],
    sections: [
      {
        heading: 'Capacitor Combinations (Strictly OPPOSITE to Resistors!)',
        paragraphs: ['Check your intuition: putting plates side-by-side (PARALLEL) adds their plate AREA → BIGGER C! Stacking them end-to-end (SERIES) increases effective plate gap d → SMALLER C!'],
        bullets: [
          'Parallel: same voltage V; charges add (Q = Q₁ + Q₂); C_total = C₁ + C₂.',
          'Series: same charge Q on every plate; voltages add (V = V₁ + V₂); 1/C_total = 1/C₁ + 1/C₂ (two shortcut: C₁C₂/(C₁+C₂)!).',
        ],
      },
      {
        heading: 'Why Does Stored Energy Equal ½QV Instead of QV?',
        paragraphs: ['Because charging builds voltage gradually from 0 up to V! Average voltage during charging is ½V, so area under the Q–V triangle is ½QV = ½CV² (the other ½QV warms the connecting wires!).'],
      },
    ],
    typesList: [
      {name: 'Electrolytic Capacitor', description: 'Huge μF value; POLARIZED (+/− must match!).', example: 'Power-supply AC→DC ripple smoothing.'},
      {name: 'Ceramic / Mica Capacitor', description: 'Small pF–nF; non-polarized.', example: 'Radio circuits & noise filtering.'},
      {name: 'Variable Air Capacitor', description: 'Overlapping metal vanes adjust area A.', example: 'Tuning old AM/FM radios!'},
    ],
    characteristics: [
      'Capacitors store energy inside the ELECTRIC field between plates (inductors store inside magnetic fields!).',
      'Always watch μF (10⁻⁶ F), nF (10⁻⁹ F), and pF (10⁻¹² F) conversions!',
    ],
    advantages: [
      'Releases instantaneous bursts (camera flash, defibrillators), smooths rectified DC, and blocks DC while coupling AC signals.',
    ],
    disadvantages: [
      'Exceeding working voltage rating breaks down the dielectric with a spark; reversing electrolytic polarity can explode the can.',
    ],
    table: {
      title: 'Quick Check: Resistors vs Capacitors',
      headers: ['Rule', 'Resistors (R)', 'Capacitors (C)'],
      rows: [
        ['In Series', 'R₁ + R₂ (larger!)', '1/C₁ + 1/C₂ = 1/C (smaller!)'],
        ['In Parallel', '1/R₁ + 1/R₂ = 1/R (smaller!)', 'C₁ + C₂ (larger!)'],
        ['Energy Action', 'Dissipates heat (I²Rt)', 'Stores energy (½CV²)'],
      ],
    },
    diagram: {
      title: 'Parallel-Plate Capacitor & Stored Energy Triangle',
      ascii:
        '      +   +   +   +   +   (Plate area A)     Q ^     /\n' +
        '     ::: dielectric εᵣ :::  gap d              |   / |\n' +
        '      -   -   -   -   -                        +--/--+-> V\n' +
        '        C = ε₀εᵣ A / d                      Area = ½QV = ½CV²',
      description: 'Opposite charges face each other across dielectric thickness d; area under the Q–V line equals stored electrostatic energy ½QV.',
    },
    workedExamples: [
      {
        problem: 'A 6 μF and a 3 μF capacitor are connected in series across a 12 V battery. Find: (a) equivalent capacitance, (b) charge on each capacitor, and (c) total energy stored.',
        steps: [
          '(a) Series: C_eq = (6 × 3) ÷ (6 + 3) = 18 ÷ 9 = 2.0 μF = 2.0 × 10⁻⁶ F.',
          '(b) Same charge on each in series: Q = C_eq × V = (2×10⁻⁶) × 12 = 2.4 × 10⁻⁵ C (24 μC).',
          '(c) U = ½ C_eq V² = ½ × (2×10⁻⁶) × 144 = 1.44 × 10⁻⁴ J.',
        ],
        answer: '(a) C_eq = 2.0 μF; (b) Q = 24 μC each; (c) U = 1.44 × 10⁻⁴ J.',
      },
    ],
    keyPoints: [
      'C = Q/V = ε₀εᵣA/d; parallel adds C, series lowers C (opposite to R!).',
      'Stored energy U = ½CV² = ½QV = Q²/(2C).',
      'Dielectric boosts capacitance AND prevents sparking breakdown.',
      'Convert μF = 10⁻⁶ F before computing joules!',
    ],
    topicSummary:
      'Capacitors store rapid-release electrostatic energy (½CV²) controlled by plate area, separation, and dielectric permittivity—combining oppositely to resistors in series and parallel networks.',
    practiceQuestions: [
      {question: 'State three ways to increase the capacitance of a parallel-plate capacitor.', answer: 'Increase plate overlap area A, decrease plate separation d, and insert a dielectric with higher permittivity εᵣ.'},
      {question: 'Find the equivalent capacitance of 4 μF and 6 μF capacitors wired in (a) parallel and (b) series.', answer: '(a) 10 μF; (b) (4×6)/(4+6) = 2.4 μF.'},
      {question: 'Calculate the energy stored in a 100 μF capacitor charged to 200 V.', answer: 'U = ½ × (100×10⁻⁶) × 200² = 2.0 J.'},
      {question: 'Explain why a battery does QV of work to charge a capacitor yet only ½QV is stored.', answer: 'The remaining ½QV is dissipated as heat inside connecting-wire/internal resistance.'},
      {question: 'Give three everyday practical uses of capacitors.', answer: 'Camera flash units, smoothing DC power supplies, radio tuning circuits, defibrillators, and power-factor correction.'},
      {question: 'What happens to capacitance if plate gap d is halved and air is replaced with a dielectric of εᵣ = 4?', answer: 'C becomes 4 × 2 = 8 times larger.'},
    ],
  },
];
