import type {LessonTopic} from '../../types';

export const PHY_SS3_T1A_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-phy-1',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'physics',
    order: 1,
    title: 'Electromagnetic Waves & Electric Fields',
    summary:
      'Complete EM spectrum (Radio → Gamma), shared vacuum speed (c = 3×10⁸ m/s), production/detection/uses of each band, electric potential (V = kq/r), and work done moving charge (W = qV).',
    readMinutes: 19,
    notes: [],
    introduction:
      'Your phone’s 4G/5G signal, your TV remote’s invisible infrared beam, hospital X-ray scans, and blazing noon sunshine are ALL members of the exact same royal family: ELECTROMAGNETIC WAVES—racing side by side across empty space at 300,000 km every single second!',
    definitions: [
      {term: 'Electromagnetic (EM) Wave', meaning: 'Self-propagating transverse wave of mutually perpendicular oscillating electric (E) and magnetic (B) fields travelling through vacuum at c = 3.0 × 10⁸ m/s.'},
      {term: 'Electromagnetic Spectrum', meaning: 'Continuous band of all EM waves arranged by wavelength or frequency: Radio, Microwave, Infrared, Visible, Ultraviolet, X-rays, Gamma rays.'},
      {term: 'Electric Potential (V)', meaning: 'Work done per unit positive charge brought from infinity to a point in an electric field: V = kq / r (scalar; SI unit: volt, V = J/C).'},
      {term: 'Potential Difference (ΔV)', meaning: 'Work done moving 1 coulomb between two points: W = q ΔV (also used in electron-volts: 1 eV = 1.6 × 10⁻¹⁹ J!).'},
      {term: 'Equipotential Surface', meaning: 'Surface on which electric potential is identical everywhere—zero work done moving charge along it, and field lines meet it at 90°!'},
    ],
    formulas: [
      {label: 'EM Wave Speed in Vacuum', expression: 'c = f λ = 3.0 × 10⁸ m/s', notes: 'SAME speed for ALL EM bands!'},
      {label: 'Electric Potential (Point Charge)', expression: 'V = k q / r   (k = 9 × 10⁹ N·m²/C²)', notes: 'SCALAR — include +/− sign of q!'},
      {label: 'Work & Electron-Volt', expression: 'W = q V   |   1 eV = 1.6 × 10⁻¹⁹ J', notes: 'Energy of e⁻ accelerated across 1 V.'},
    ],
    sections: [
      {
        heading: 'Memorize the EM Spectrum Order (Raging Martians Invaded Venus Using X-ray Guns)',
        paragraphs: ['From LONGEST wavelength / LOWEST frequency to SHORTEST wavelength / HIGHEST frequency & energy:'],
        bullets: [
          '1. Radio waves (>1 m): TV/FM radio, Bluetooth, telecoms (aerials!).',
          '2. Microwaves (mm–cm): satellite links, radar, microwave cooking (heats water dipoles!).',
          '3. Infrared (IR): heat lamps, TV remotes, night-vision goggles, thermal cameras.',
          '4. Visible light (400–700 nm): human sight, photosynthesis, fibre optics (Red longest, Violet shortest!).',
          '5. Ultraviolet (UV): bank-note checks, Vitamin D in skin, water sterilization (overexposure → skin cancer!).',
          '6. X-rays: airport baggage scans, broken-bone radiography (stopped by bone/lead!).',
          '7. Gamma (γ) rays: cancer radiotherapy, surgical sterilization (highest energy & penetration!).',
        ],
      },
      {
        heading: 'Key Contrast: Electric Field (E) vs Electric Potential (V)',
        paragraphs: ['E = kq/r² is a VECTOR (inverse square, drops fast!); V = kq/r is a SCALAR (inverse linear, simply add +/− numbers algebraically!). Between uniform parallel plates, E = V/d.'],
      },
    ],
    typesList: [
      {name: 'Non-Ionizing EM Bands', description: 'Radio, Microwave, IR, Visible.', example: 'Safe low photon energy (heating/comms).'},
      {name: 'Ionizing EM Bands', description: 'High-energy UV, X-rays, Gamma.', example: 'Can knock electrons off DNA → mutations/cancer!'},
    ],
    characteristics: [
      'ALL EM waves are transverse, carry NO electric charge (undeflected by E/B fields!), can be polarized, and travel at 3.0×10⁸ m/s in vacuum.',
      'Higher frequency = shorter wavelength = HIGHER photon energy (E = hf!).',
    ],
    advantages: [
      'Powers wireless internet, medical imaging, remote sensing, clean solar electricity, and astronomy across invisible wavelengths.',
    ],
    disadvantages: [
      'Overexposure to ionizing UV, X-rays, and γ-rays causes sunburn, cataracts, DNA damage, and cancer.',
    ],
    table: {
      title: 'EM Spectrum Summary: Order, Source, Detector & Uses',
      headers: ['Band', 'Wavelength Trend', 'Typical Source', 'Key Use'],
      rows: [
        ['Radio', 'Longest (> 1 m)', 'Oscillating antenna circuit', 'Radio/TV broadcast'],
        ['Microwave', 'cm – mm', 'Magnetron / Klystron', 'Cooking, radar, satellite'],
        ['Infrared', 'μm – mm', 'Hot objects / Sun / LED', 'TV remote, thermal imaging'],
        ['Visible', '400 – 700 nm', 'Sun, lamps, lasers', 'Vision, fibre optics'],
        ['Ultraviolet', '10 – 400 nm', 'Mercury lamp, Sun', 'Currency check, sterilization'],
        ['X-ray', '0.01 – 10 nm', 'Fast e⁻ hitting metal target', 'Bone X-rays, security scan'],
        ['Gamma (γ)', 'Shortest (< 0.01 nm)', 'Radioactive nuclear decay', 'Cancer radiotherapy'],
      ],
    },
    diagram: {
      title: 'Oscillating E and B Fields of a Propagating EM Wave',
      ascii:
        '      E (vertical)   ^   /\\      /\\      /\\\n' +
        '                     |  /  \\    /  \\    /  \\---> c (3×10⁸ m/s)\n' +
        '                     | /    \\  /    \\  /\n' +
        '      B (into page)  x       \\/      \\/',
      description: 'Electric (E) and magnetic (B) fields oscillate in phase at 90° to each other AND 90° to the direction of propagation.',
    },
    workedExamples: [
      {
        problem: 'An electron is accelerated from rest across a potential difference of 2,000 V. Calculate its kinetic energy in (a) eV, (b) joules, and (c) its final speed. (e = 1.6×10⁻¹⁹ C, m_e = 9.1×10⁻³¹ kg).',
        steps: [
          '(a) KE = 1 e × 2,000 V = 2,000 eV.',
          '(b) KE = qV = 1.6×10⁻¹⁹ × 2,000 = 3.2 × 10⁻¹⁶ J.',
          '(c) ½mv² = 3.2×10⁻¹⁶ → v² = (6.4×10⁻¹⁶) ÷ (9.1×10⁻³¹) ≈ 7.03×10¹⁴ → v ≈ 2.65 × 10⁷ m/s!',
        ],
        answer: '(a) 2,000 eV; (b) 3.2 × 10⁻¹⁶ J; (c) v ≈ 2.65 × 10⁷ m/s.',
      },
    ],
    keyPoints: [
      'Order (long λ → short λ): Radio, Microwave, IR, Visible, UV, X-ray, Gamma.',
      'All travel in vacuum at 3.0 × 10⁸ m/s; all are transverse & neutral.',
      'V = kq/r (scalar!); W = qV; 1 eV = 1.6 × 10⁻¹⁹ J.',
      'Equipotential lines sit strictly perpendicular (90°) to electric field lines.',
    ],
    topicSummary:
      'The EM spectrum spans radio waves to gamma rays at shared vacuum speed c = 3×10⁸ m/s, while scalar electric potential (V = kq/r) and work (W = qV) quantify electrostatic energy and electron acceleration.',
    practiceQuestions: [
      {question: 'Arrange in order of INCREASING frequency: UV, Radio, Gamma, Infrared, Visible.', answer: 'Radio < Infrared < Visible < UV < Gamma.'},
      {question: 'State three properties shared by ALL electromagnetic waves.', answer: 'Transverse, travel at 3.0×10⁸ m/s in vacuum, require no medium, carry no charge (plus can be polarized).'},
      {question: 'Find the frequency of green visible light of wavelength 500 nm (5 × 10⁻⁷ m).', answer: 'f = c/λ = (3×10⁸)/(5×10⁻⁷) = 6.0 × 10¹⁴ Hz.'},
      {question: 'Calculate the electric potential 0.3 m away from a +4 μC point charge (k = 9×10⁹).', answer: 'V = (9×10⁹ × 4×10⁻⁶)/0.3 = 1.2 × 10⁵ V (120 kV).'},
      {question: 'How much work is done moving a 2 C charge across a 12 V potential difference?', answer: 'W = qV = 2 × 12 = 24 J.'},
      {question: 'Which EM radiation checks fake currency notes and which sterilizes surgical blades?', answer: 'Currency: Ultraviolet (UV). Sterilization: Gamma rays (or UV).'},
    ],
  },
  {
    id: 'ss3-phy-2',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'physics',
    order: 2,
    title: 'Magnetic Fields & Electromagnetism',
    summary:
      'Hard vs soft magnetic materials, magnetization/demagnetization, Earth’s magnetism (declination, dip), Oersted’s effect & Right-Hand Grip Rule, solenoids, and electromagnets (bell, relay).',
    readMinutes: 18,
    notes: [],
    introduction:
      'Pass electric current through a plain coil of copper wire wrapped around an iron nail—suddenly it picks up heavy steel bolts; flip the switch OFF and they crash straight down! That discovery by Hans Christian Ørsted launched electric bells, loudspeakers, scrapyard cranes, and magnetic levitation trains!',
    definitions: [
      {term: 'Magnetic Material (Soft vs Hard)', meaning: 'Soft iron magnetizes and demagnetizes easily (electromagnets, transformer cores!); hard steel keeps magnetism permanently (compass needles, bar magnets!).'},
      {term: 'Right-Hand Grip Rule', meaning: 'Grip a straight wire with right thumb pointing along conventional current (+→−); curled fingers show the circular magnetic field direction!'},
      {term: 'Solenoid', meaning: 'Long cylindrical coil of insulated wire producing a strong uniform bar-magnet-like field inside when carrying current.'},
      {term: 'Magnetic Dip (Inclination)', meaning: 'Angle made by a freely pivoted dip needle with the horizontal due to Earth’s tilted field (0° at magnetic equator, 90° at magnetic poles!).'},
      {term: 'Magnetic Declination', meaning: 'Horizontal angle between geographic True North and Magnetic North shown by a compass.'},
    ],
    formulas: [
      {label: 'Solenoid Field Strength (Concept)', expression: 'B ∝ μ n I', notes: 'Raise B: more turns/m, higher I, soft-iron core!'},
    ],
    sections: [
      {
        heading: 'How to Make & Destroy Magnets',
        paragraphs: ['Aligning magnetic domains creates magnets; scrambling them destroys magnetism!'],
        bullets: [
          'Magnetizing: electrical DC solenoid method (strongest!), single/double stroking with bar magnet, induction.',
          'Demagnetizing: passing slowly withdrawn AC current (best!), heating past Curie temperature (red hot!), hammering/dropping roughly.',
          'Storing magnets: use soft-iron "keepers" across pairs (N beside S) to complete magnetic loops and prevent self-demagnetization!',
        ],
      },
      {
        heading: 'Electromagnets: Bell, Relay & Scrapyard Crane',
        paragraphs: ['Electromagnets beat permanent magnets in industry because you can switch magnetism ON/OFF instantaneously AND tune its strength via current! A soft-iron core ensures instant drop-off the millisecond power turns off (hard steel would stay stuck!).'],
      },
    ],
    typesList: [
      {name: 'Soft Iron', description: 'Easy to magnetize & lose magnetism fast.', example: 'Transformer cores, electric bells, relays.'},
      {name: 'Hard Steel / Alnico', description: 'Hard to magnetize, keeps field permanently.', example: 'Compass needles, speaker magnets.'},
    ],
    characteristics: [
      'A straight current-carrying wire creates concentric circular magnetic field lines centred on the wire.',
      'In a solenoid, curl right fingers along current direction → thumb points straight to the NORTH pole!',
    ],
    advantages: [
      'Electromagnets lift multi-tonne scrap steel effortlessly and let low-voltage switches control high-power starter circuits safely (relays!).',
    ],
    disadvantages: [
      'Electromagnets consume continuous electricity and stop holding loads if power fails.',
    ],
    table: {
      title: 'Soft Iron vs Hard Steel (Magnetic Properties)',
      headers: ['Property', 'Soft Iron', 'Hard Steel'],
      rows: [
        ['Ease of Magnetization', 'Very easy', 'Difficult'],
        ['Retentivity (Stays Magnetized?)', 'Poor (temporary!)', 'High (permanent!)'],
        ['Hysteresis Energy Loss', 'Low', 'High'],
        ['Best Application', 'Electromagnets, relays, transformers', 'Bar magnets, compass needles'],
      ],
    },
    diagram: {
      title: 'Solenoid Magnetic Field & Right-Hand Rule',
      ascii:
        '      +---/\\/\\/\\/\\/\\/\\/---+       (Right fingers curl w/ I ->\n' +
        '    S |  ===soft iron===  | N      Thumb points to N pole!)\n' +
        '      +---(DC Battery)----+\n' +
        '         Inside: uniform straight field S -> N!',
      description: 'Wrapping insulated wire around a soft-iron core multiplies field strength dramatically while turning magnetism cleanly on and off.',
    },
    workedExamples: [
      {
        problem: 'Explain three practical ways to double or boost the lifting power of an electromagnet crane lifting scrap cars.',
        steps: [
          '1. Increase the electric current (I) flowing through the coil.',
          '2. Wind MORE turns of insulated copper wire per unit length (n).',
          '3. Insert a soft-iron core inside the solenoid (dramatically concentrates magnetic flux!).',
        ],
        answer: 'Increase current I, increase coil turns per metre, and use a soft-iron core.',
      },
    ],
    keyPoints: [
      'Soft iron = temporary (electromagnets/transformers); Hard steel = permanent magnets.',
      'Right-hand grip rule finds B around straight wires AND N pole of solenoids.',
      'Demagnetize best by withdrawing from an AC solenoid (also heating or hammering).',
      'Angle of dip = 0° at magnetic equator, 90° at magnetic poles.',
    ],
    topicSummary:
      'Moving charge creates magnetic fields shaped by solenoids and soft-iron cores into controllable electromagnets—complemented by Earth’s dip/declination geometry and clean AC demagnetization.',
    practiceQuestions: [
      {question: 'State why soft iron, NOT steel, is used for the core of an electric bell or transformer.', answer: 'Soft iron gains and loses magnetism instantly when current switches on/off (and wastes less hysteresis heat); steel stays permanently magnetized.'},
      {question: 'Give three methods of demagnetizing a permanent bar magnet.', answer: 'Withdrawing slowly from an AC solenoid, heating strongly past Curie temperature, and hammering/dropping repeatedly.'},
      {question: 'State the angle of dip (inclination) at (a) the magnetic equator and (b) the magnetic pole.', answer: '(a) 0° (horizontal); (b) 90° (vertical).'},
      {question: 'How do soft-iron keepers protect paired bar magnets in storage?', answer: 'Placed across opposite poles (N–S), they form closed magnetic loops preventing poles from gradually weakening each other.'},
      {question: 'State three ways to increase the strength of an electromagnet.', answer: 'Increase current, increase number of wire turns, and insert a soft-iron core.'},
      {question: 'What is magnetic declination?', answer: 'The horizontal angle between geographic True North and Magnetic North at a location.'},
    ],
  },
  {
    id: 'ss3-phy-3',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'physics',
    order: 3,
    title: 'Electromagnetic Induction & Transformers',
    summary:
      'Faraday’s & Lenz’s laws, AC vs DC generators (slip rings vs split-ring commutator!), mutual induction, transformer equation (V_s/V_p = N_s/N_p), and eddy currents.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Spin a copper coil between two magnets and out pours electricity lighting ENTIRE cities from Kainji Dam! Michael Faraday’s 1831 discovery—that CHANGING magnetic flux induces voltage—created generators, induction cookers, wireless chargers, and national power transformers!',
    definitions: [
      {term: 'Electromagnetic Induction', meaning: 'Generation of an EMF (and current in a closed circuit) whenever magnetic flux linking a conductor CHANGES.'},
      {term: 'Faraday’s Law', meaning: 'Magnitude of induced EMF is directly proportional to the time rate of change of magnetic flux linkage: E = −N (dΦ/dt).'},
      {term: 'Lenz’s Law', meaning: 'Direction of an induced current ALWAYS opposes the change producing it (direct consequence of conservation of energy!).'},
      {term: 'Slip Rings vs Split-Ring Commutator', meaning: 'AC generator uses two complete SLIP RINGS (output reverses every half-turn); DC generator uses a split-ring commutator (keeps output flowing one direction!).'},
      {term: 'Transformer', meaning: 'Static mutual-induction device operating strictly on AC to step voltage UP (N_s > N_p) or DOWN (N_s < N_p).'},
    ],
    formulas: [
      {label: 'Faraday’s Law', expression: 'E = −N (ΔΦ / Δt)   |   Motional: E = B l v', notes: 'Minus sign = Lenz’s law!'},
      {label: 'Transformer Voltage/Turns', expression: 'V_s / V_p = N_s / N_p = I_p / I_s (ideal!)', notes: 'Step-up voltage LOWERS current!'},
      {label: 'Transformer Efficiency', expression: 'η = (P_out / P_in) × 100% = (I_s V_s / I_p V_p) × 100%', notes: 'Always < 100% in real coils.'},
    ],
    sections: [
      {
        heading: 'AC Generator vs DC Generator (One Part Difference!)',
        paragraphs: ['Both spin a rectangular coil inside a magnetic field (Fleming’s RIGHT-hand rule for generators!): ONLY the ring assembly changes! Two continuous SLIP rings deliver alternating sinusoidal AC; one split-ring COMMUTATOR flips connections every half-turn to yield pulsing one-way DC!'],
      },
      {
        heading: 'Four Ways Engineers Cut Transformer Energy Losses',
        paragraphs: ['Real power transformers achieve ~95–99% efficiency by defeating four exact losses:'],
        bullets: [
          '1. Laminated soft-iron core (thin insulated sheets!) → blocks wasteful swirling EDDY CURRENTS!',
          '2. Soft-iron core (not steel!) → cuts HYSTERESIS magnetization heat loss!',
          '3. Thick low-resistance copper wire → cuts I²R heating (copper loss)!',
          '4. Tightly wound coils on shared closed core → cuts FLUX LEAKAGE!',
        ],
      },
    ],
    typesList: [
      {name: 'Step-Up Transformer', description: 'N_s > N_p → V_s > V_p, I_s < I_p.', example: 'Power stations boost 11 kV → 330 kV for grid!'},
      {name: 'Step-Down Transformer', description: 'N_s < N_p → V_s < V_p, I_s > I_p.', example: 'Street pole drops 11 kV → 240 V home; phone charger!'},
    ],
    characteristics: [
      'A transformer CANNOT work on steady DC battery input (constant flux → ΔΦ/Δt = 0 → zero induced secondary voltage!).',
      'Holding a magnet completely STILL inside a coil induces ZERO current—motion or changing flux is mandatory!',
    ],
    advantages: [
      'High-voltage step-up transmission slashes grid line heat loss (P_loss = I²R) dramatically across hundreds of kilometres.',
    ],
    disadvantages: [
      'Transformers only function with AC and still shed slight heat requiring oil-cooling fins on large substations.',
    ],
    table: {
      title: 'Step-Up vs Step-Down Transformer Comparison',
      headers: ['Feature', 'Step-Up Transformer', 'Step-Down Transformer'],
      rows: [
        ['Turns Ratio', 'N_s > N_p', 'N_s < N_p'],
        ['Voltage Output', 'V_s > V_p (higher!)', 'V_s < V_p (lower!)'],
        ['Current Output', 'I_s < I_p (lower!)', 'I_s > I_p (higher!)'],
        ['Main Location', 'Power generating station', 'Town substations & phone chargers'],
      ],
    },
    diagram: {
      title: 'Simple Iron-Core Transformer',
      ascii:
        '      Primary (N_p)      Laminated Soft-Iron Core     Secondary (N_s)\n' +
        '      AC IN ~~~(   )===+==========================+===(   )~~~ AC OUT\n' +
        '        V_p    (   )===|   (changing flux Φ!)     |===(   )   V_s\n' +
        '               (   )===+==========================+===(   )\n' +
        '                       V_s / V_p = N_s / N_p',
      description: 'Alternating primary current creates changing magnetic flux inside the laminated soft-iron ring, inducing AC voltage proportional to secondary turns N_s.',
    },
    workedExamples: [
      {
        problem: 'A transformer has 1,000 primary turns and 100 secondary turns. Connected to 240 V AC mains, it delivers 4.0 A to a heater at 90% efficiency. Find: (a) secondary voltage, (b) output power, and (c) primary current.',
        steps: [
          '(a) V_s = V_p × (N_s/N_p) = 240 × (100/1,000) = 24.0 V.',
          '(b) P_out = I_s × V_s = 4.0 × 24.0 = 96.0 W.',
          '(c) Efficiency: 0.90 = P_out / P_in → P_in = 96.0 ÷ 0.90 = 106.7 W → I_p = P_in ÷ V_p = 106.7 ÷ 240 ≈ 0.44 A.',
        ],
        answer: '(a) V_s = 24.0 V; (b) P_out = 96.0 W; (c) I_p ≈ 0.44 A.',
      },
    ],
    keyPoints: [
      'Faraday: E = −NΔΦ/Δt; Lenz: induced current opposes change (energy conservation!).',
      'AC generator = slip rings; DC generator = split-ring commutator.',
      'Transformer works strictly on AC (V_s/V_p = N_s/N_p).',
      'Laminated soft-iron core slashes eddy currents & hysteresis loss.',
    ],
    topicSummary:
      'Faraday’s and Lenz’s laws govern both mechanical AC/DC generators and mutual-induction transformers—stepping AC voltages high for low-loss grid transmission and back down safely for home appliances.',
    practiceQuestions: [
      {question: 'State Faraday’s law and Lenz’s law of electromagnetic induction.', answer: 'Faraday: induced EMF ∝ rate of change of magnetic flux linkage. Lenz: induced current direction opposes the change causing it.'},
      {question: 'Why does a transformer fail to operate on steady DC voltage?', answer: 'DC creates steady unchanging flux (ΔΦ/Δt = 0), so zero EMF is induced in the secondary coil.'},
      {question: 'State the exact structural difference between an AC generator and a DC generator.', answer: 'AC generator uses two continuous slip rings; DC generator uses a split-ring commutator.'},
      {question: 'Why is a transformer core laminated into thin insulated iron sheets?', answer: 'To interrupt and minimize swirling eddy currents, slashing wasted heat loss.'},
      {question: 'An ideal step-up transformer turns 20 V into 200 V. If primary has 50 turns, find secondary turns.', answer: 'N_s = 50 × (200/20) = 500 turns.'},
      {question: 'Which hand rule predicts induced current direction in a generator vs motor force?', answer: 'Generator: Fleming’s RIGHT-hand rule. Motor: Fleming’s LEFT-hand rule.'},
    ],
  },
  {
    id: 'ss3-physics-t1-s1',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'physics',
    order: 4,
    title: 'Magnetic Fields & Force on Conductors',
    summary:
      'Force on current-carrying wire (F = BIL sin θ), Fleming’s Left-Hand Rule (motor effect), Lorentz force on moving charge (F = qvB sin θ), DC electric motor, and moving-coil galvanometer.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Why does a ceiling fan spin the instant you flip the switch? Why do cosmic rays bend into dazzling polar auroras above Norway? Every single time moving electric charge cuts across a magnetic field, a sideways magnetic push (Fleming’s Left-Hand Rule!) springs into action!',
    definitions: [
      {term: 'Magnetic Flux Density (B)', meaning: 'Strength of a magnetic field—force per unit current per unit length on a perpendicular wire: B = F/(IL) (SI unit: tesla, T = N/(A·m)).'},
      {term: 'Fleming’s Left-Hand Rule', meaning: 'Thumb = Motion/Force (F), First finger = Field (B, N→S), seCond finger = conventional Current (I, +→−) held mutually perpendicular!'},
      {term: 'Lorentz Magnetic Force', meaning: 'Sideways force on a charge q moving at speed v at angle θ to B: F = qvB sin θ (zero when moving parallel θ = 0°!).'},
      {term: 'DC Electric Motor', meaning: 'Device converting electrical energy into rotational mechanical energy via torque on a current-carrying coil (with split-ring commutator flipping I every half-turn!).'},
      {term: 'Moving-Coil Galvanometer', meaning: 'Ultra-sensitive current detector converted to AMMETER by a low-R parallel shunt, or VOLTMETER by a high-R series multiplier!'},
    ],
    formulas: [
      {label: 'Force on Wire', expression: 'F = B I L sin θ', notes: 'Max F when θ = 90°; zero when parallel!'},
      {label: 'Force on Moving Charge', expression: 'F = q v B sin θ', notes: 'Curves charge in circle: r = mv / (qB)!'},
      {label: 'Shunt (→ Ammeter)', expression: 'R_s = (I_g R_g) / (I − I_g)', notes: 'Tiny R wired in PARALLEL!'},
      {label: 'Multiplier (→ Voltmeter)', expression: 'R_m = (V / I_g) − R_g', notes: 'Huge R wired in SERIES!'},
    ],
    sections: [
      {
        heading: 'Converting a Galvanometer → Ammeter vs Voltmeter (Top WAEC Question!)',
        paragraphs: ['Remember the two crisp formulas and wiring rules:'],
        bullets: [
          'To measure LARGE current (AMMETER): bypass most current around the delicate coil using a VERY LOW resistance SHUNT wired in PARALLEL!',
          'To measure HIGH voltage (VOLTMETER): limit current entering the coil using a VERY HIGH resistance MULTIPLIER wired in SERIES!',
        ],
      },
      {
        heading: 'How a Simple DC Motor Keeps Spinning One Way',
        paragraphs: ['Left side pushes UP, right side pushes DOWN → torque turns the coil! After 180°, the split-ring commutator reverses current inside the coil so the left side now pushes UP again—delivering continuous smooth rotation!'],
      },
    ],
    typesList: [
      {name: 'Ammeter Conversion', description: 'Low-R shunt in PARALLEL.', example: 'Keeps total meter resistance tiny!'},
      {name: 'Voltmeter Conversion', description: 'High-R multiplier in SERIES.', example: 'Keeps drawn current near zero!'},
      {name: 'Parallel Wires Rule', description: 'Same current dir = ATTRACT; opposite = REPEL!', example: 'Defines the ampere!'},
    ],
    characteristics: [
      'A charge moving parallel to magnetic field lines (θ = 0° or 180°) feels ZERO magnetic force!',
      'Because magnetic force is always perpendicular to velocity, a magnetic field changes a charge’s DIRECTION — never its SPEED or KE!',
    ],
    advantages: [
      'Electric motors run fans, pumps, EVs, trains, hard drives, and blenders cleanly at high efficiency.',
    ],
    disadvantages: [
      'Brushed DC commutators spark and wear down gradually (modern brushless motors replace brushes electronically).',
    ],
    table: {
      title: 'Ammeter vs Voltmeter Galvanometer Conversion',
      headers: ['Target Meter', 'Added Resistor Name', 'Resistor Size', 'Connection to Coil'],
      rows: [
        ['Ammeter (large I)', 'Shunt (R_s)', 'Very LOW (≪ R_g)', 'PARALLEL'],
        ['Voltmeter (high V)', 'Multiplier (R_m)', 'Very HIGH (≫ R_g)', 'SERIES'],
      ],
    },
    diagram: {
      title: 'Galvanometer Conversions (Shunt vs Multiplier)',
      ascii:
        '   AMMETER (Parallel Shunt):        VOLTMETER (Series Multiplier):\n' +
        '      +---[ Coil R_g ]---+            ---[ Coil R_g ]---[ High R_m ]---\n' +
        '   ---+                  +---            (limits current to I_g!)\n' +
        '      +---[ Low R_s  ]---+',
      description: 'A tiny parallel shunt diverts excess current to build an ammeter; a huge series multiplier drops excess voltage to build a voltmeter.',
    },
    workedExamples: [
      {
        problem: 'A galvanometer has internal resistance 10 Ω and full-scale deflection current 0.01 A (10 mA). Calculate the resistance needed to convert it into: (a) a 0–1 A ammeter, and (b) a 0–10 V voltmeter.',
        steps: [
          '(a) Shunt (parallel): R_s = (I_g R_g) ÷ (I − I_g) = (0.01 × 10) ÷ (1 − 0.01) = 0.1 ÷ 0.99 ≈ 0.101 Ω.',
          '(b) Multiplier (series): R_m = (V ÷ I_g) − R_g = (10 ÷ 0.01) − 10 = 1,000 − 10 = 990 Ω.',
        ],
        answer: '(a) 0.101 Ω shunt in parallel; (b) 990 Ω multiplier in series.',
      },
      {
        problem: 'A straight wire 0.5 m long carries 4 A perpendicular to a uniform 0.8 T magnetic field. Calculate the magnetic force on the wire.',
        steps: [
          'F = B I L sin 90° = 0.8 × 4 × 0.5 × 1 = 1.6 N.',
        ],
        answer: 'F = 1.6 N.',
      },
    ],
    keyPoints: [
      'F = BIL sin θ (wire); F = qvB sin θ (charge — zero if parallel!).',
      'Fleming’s LEFT-hand rule = Motors (FBI: Force, B-field, Current!).',
      'Ammeter = tiny shunt PARALLEL; Voltmeter = huge multiplier SERIES.',
      'Parallel wires: same current ATTRACT; opposite current REPEL!',
    ],
    topicSummary:
      'Moving charges and wires inside magnetic fields experience perpendicular Lorentz forces (BIL sin θ, qvB sin θ), powering DC motors, loudspeakers, particle cyclotrons, and galvanometer-to-ammeter/voltmeter conversions.',
    practiceQuestions: [
      {question: 'State what each finger represents in Fleming’s Left-Hand Rule.', answer: 'Thumb = Force/Motion; First finger = Magnetic field (N→S); Second finger = Conventional current (+→−).'},
      {question: 'How do you convert a moving-coil galvanometer into (a) an ammeter and (b) a voltmeter?', answer: '(a) Connect a low-resistance shunt in parallel; (b) Connect a high-resistance multiplier in series.'},
      {question: 'An electron enters a uniform magnetic field strictly parallel to the field lines. What force acts on it?', answer: 'Zero (sin 0° = 0).'},
      {question: 'Do two parallel wires carrying electric current in the SAME direction attract or repel each other?', answer: 'They ATTRACT each other.'},
      {question: 'Calculate the force on a 2 m conductor carrying 3 A at 30° to a 0.5 T field (sin 30° = 0.5).', answer: 'F = 0.5 × 3 × 2 × 0.5 = 1.5 N.'},
      {question: 'Why does a magnetic force NEVER increase the kinetic energy of a free moving proton?', answer: 'Because the force acts permanently at 90° to velocity, doing zero mechanical work.'},
    ],
  },
];
