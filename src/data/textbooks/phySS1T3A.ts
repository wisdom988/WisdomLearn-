import type {LessonTopic} from '../../types';

export const PHY_SS1_T3A_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-phy-7',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'physics',
    order: 17,
    title: 'Electrostatics (Static Electricity)',
    summary:
      'Origin of static charges by friction, law of electrostatics, conductors vs insulators, charging by friction/contact/induction, Coulomb’s law intro, and lightning conductors.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Comb dry hair on a crisp harmattan morning and watch tiny bits of paper leap straight upward! That playful spark shares the exact same physics as towering thunderstorm lightning bolts carrying millions of volts across the sky!',
    definitions: [
      {term: 'Electrostatics', meaning: 'Study of stationary electric charges at rest and the attractive or repulsive forces between them.'},
      {term: 'Law of Electrostatics', meaning: 'Like electric charges repel each other (+ repels +, − repels −); unlike charges attract (+ attracts −).'},
      {term: 'Charging by Friction', meaning: 'Transfer of loose outer electrons from one insulator to another during rubbing (never protons!).'},
      {term: 'Charging by Induction', meaning: 'Charging a conductor without direct contact by bringing a charged rod close, earthing briefly, removing the earth, then removing the rod.'},
      {term: 'Point Action (Corona Discharge)', meaning: 'Sharp metallic points concentrate electric charge intensely, ionizing nearby air to leak charge away safely (basis of lightning rods!).'},
      {term: 'Coulomb’s Law', meaning: 'Force between two point charges is proportional to the product of their charges and inversely proportional to the square of their separation: F = k q₁q₂ / r².'},
    ],
    formulas: [
      {label: 'Coulomb’s Law', expression: 'F = k q₁ q₂ / r²', notes: 'k = 1/(4πε₀) ≈ 9 × 10⁹ N·m²/C².'},
      {label: 'Electric Field Strength', expression: 'E = F / q = k q / r²', notes: 'SI unit: N/C (or V/m).'},
      {label: 'Charge Quantization', expression: 'Q = n e', notes: 'e = 1.6 × 10⁻¹⁹ C (electron charge).'},
    ],
    sections: [
      {
        heading: 'Always Electrons Moving — NEVER Protons!',
        paragraphs: ['Protons sit locked deep inside atomic nuclei! Objects become positively charged ONLY by LOSING electrons, and negatively charged ONLY by GAINING electrons!'],
        bullets: [
          'Glass rod rubbed with silk → glass loses e⁻ → glass (+), silk (−).',
          'Ebonite/plastic rod rubbed with fur/wool → plastic gains e⁻ → plastic (−), fur (+).',
          'A charged object can attract a neutral piece of paper via temporary INDUCED polarization inside the paper!',
        ],
      },
      {
        heading: 'How a Lightning Conductor Protects Tall Buildings',
        paragraphs: ['A pointed thick copper rod mounted above the highest roof connects straight down into a buried copper plate in damp soil. Charged storm clouds induce opposite charge on the spikes; strong electric field at the sharp points silently leaks neutralizing ions into the air (point action)—and if lightning strikes anyway, current channels safely into Earth bypassing walls and wires!'],
      },
    ],
    typesList: [
      {name: 'Friction Charging', description: 'Rubbing two insulators transfers electrons.', example: 'Plastic comb + dry hair.'},
      {name: 'Contact Charging', description: 'Direct touch shares same-sign charge.', example: 'Touching neutral sphere with charged rod.'},
      {name: 'Induction Charging', description: 'No contact; gives OPPOSITE-sign charge!', example: 'Rod near insulated sphere + brief earthing.'},
    ],
    characteristics: [
      'True test for charge is REPULSION (because attraction also happens with neutral objects via induction!).',
      'Inside a hollow metallic cage (Faraday cage / car body), electric field is ZERO—safe during lightning!',
    ],
    advantages: [
      'Electrostatics powers photocopiers, laser printers, spray-painting cars evenly, and chimney precipitators removing fly ash.',
    ],
    disadvantages: [
      'Fuel-tanker sparks ignite petrol vapour (prevented by earthing straps!); lightning damages unguarded roofs.',
    ],
    table: {
      title: 'Charging by Contact vs Charging by Induction',
      headers: ['Feature', 'By Contact', 'By Induction'],
      rows: [
        ['Physical Touch Needed?', 'Yes', 'No (held nearby only)'],
        ['Sign of Resulting Charge', 'SAME sign as charging rod', 'OPPOSITE sign to charging rod'],
        ['Earthing Required?', 'No', 'Yes (to drain repelled charge)'],
      ],
    },
    diagram: {
      title: 'Charging an Insulated Metal Sphere Positively by Induction',
      ascii:
        '  1. (-) Rod near  2. Earth (+) side  3. Break Earth   4. Remove Rod\n' +
        '  (-) [ + | - ]    (-) [ + | --]-->E  (-) [ +   + ]       [ + + + ]\n' +
        '     (polarized)     (e- leave!)        (trapped!)     (uniformly +)',
      description: 'Bringing a negative rod close drives electrons to Earth; removing the earth BEFORE pulling the rod away traps a permanent positive charge.',
    },
    workedExamples: [
      {
        problem: 'Two point charges of +2 μC and +6 μC sit 0.3 m apart in air. Calculate the repulsive electrostatic force between them. (k = 9 × 10⁹ N·m²/C²).',
        steps: [
          'Convert microcoulombs: q₁ = 2×10⁻⁶ C, q₂ = 6×10⁻⁶ C, r = 0.3 m → r² = 0.09 m².',
          'F = (9×10⁹ × 2×10⁻⁶ × 6×10⁻⁶) ÷ 0.09.',
          'Numerator = 108 × 10⁻³ = 0.108 → F = 0.108 ÷ 0.09 = 1.2 N.',
        ],
        answer: 'F = 1.2 N (repulsive).',
      },
    ],
    keyPoints: [
      'Like charges repel; unlike attract. Repulsion is the ONLY sure test for charge!',
      'Positive charge = loss of electrons; negative charge = gain of electrons.',
      'Doubling separation cuts electrostatic force to ¼ (inverse-square law!).',
      'Lightning rods use sharp copper spikes (point action) + thick earth strip.',
    ],
    topicSummary:
      'Stationary charges arise strictly from electron transfer, obey Coulomb’s inverse-square law, transfer via friction/contact/induction, and power technologies from photocopiers to building lightning conductors.',
    practiceQuestions: [
      {question: 'Explain why repulsion, NOT attraction, is the only conclusive test for whether an object carries electric charge.', answer: 'A charged rod attracts both oppositely charged objects AND uncharged neutral objects (via induction), but repels only a like-charged object.'},
      {question: 'Why does a fuel tanker drag a conducting chain or use earthing cables while unloading petrol?', answer: 'To discharge static electricity built up by fuel friction safely to Earth, preventing sparks that could ignite petrol vapour.'},
      {question: 'Explain the role of the sharp pointed tip of a lightning conductor.', answer: 'Sharp points concentrate charge density strongly (point action), ionizing air to leak neutralizing charges silently toward storm clouds.'},
      {question: 'If two charges are moved twice as far apart, how does the force between them change?', answer: 'It drops to one-quarter (¼) of its original value (F ∝ 1/r²).'},
      {question: 'State the sign of charge left on a plastic pen rubbed with wool.', answer: 'Negative (gains electrons from wool).'},
      {question: 'How many electrons carry a total charge of −1.6 C? (e = 1.6×10⁻¹⁹ C).', answer: 'n = Q/e = 1.6 ÷ (1.6×10⁻¹⁹) = 1.0 × 10¹⁹ electrons.'},
    ],
  },
  {
    id: 'ss1-phy-8',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'physics',
    order: 18,
    title: 'Current Electricity & Ohm’s Law',
    summary:
      'Electric current (I = Q/t), potential difference (V = W/Q), Ohm’s Law (V = IR), resistors in series and parallel, electrical power/energy (P = IV, E = IVt), and kilowatt-hour (kWh) electricity bills.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Flip a wall switch and ceiling fans spin, phone chargers hum, and bulbs flood the room instantly! Current electricity puts moving electrons to work along closed conducting loops governed by one legendary equation: V = I R (Ohm’s Law)!',
    definitions: [
      {term: 'Electric Current (I)', meaning: 'Rate of flow of electric charge past a point: I = Q/t (SI unit: ampere, A = 1 C/s); measured by an ammeter connected in SERIES.'},
      {term: 'Potential Difference (V)', meaning: 'Work done per unit charge moving between two points in a circuit: V = W/Q (SI unit: volt, V = 1 J/C); measured by a voltmeter in PARALLEL.'},
      {term: 'Ohm’s Law', meaning: 'At constant temperature and physical conditions, current through a metallic conductor is directly proportional to potential difference across it: V = IR.'},
      {term: 'Resistance (R)', meaning: 'Opposition offered by a conductor to electric current flow: R = V/I = ρl/A (SI unit: ohm, Ω).'},
      {term: 'Resistivity (ρ)', meaning: 'Intrinsic material resistance property independent of wire shape: ρ = RA/l (SI unit: Ω·m).'},
      {term: 'Kilowatt-Hour (kWh)', meaning: 'Commercial billing unit of electrical energy: 1 kWh = 1,000 W × 3,600 s = 3.6 × 10⁶ J.'},
    ],
    formulas: [
      {label: 'Current & Charge', expression: 'I = Q / t', notes: 'Q = It (coulombs).'},
      {label: 'Ohm’s Law', expression: 'V = I × R', notes: 'R in Ω, I in A, V in V.'},
      {label: 'Series vs Parallel Resistors', expression: 'Series: R = R₁+R₂   |   Parallel: 1/R = 1/R₁ + 1/R₂', notes: 'Two parallel shortcut: R = (R₁R₂)/(R₁+R₂)!'},
      {label: 'Electrical Power', expression: 'P = I V = I² R = V² / R', notes: 'Energy E = P × t.'},
    ],
    sections: [
      {
        heading: 'Series vs Parallel Circuits (Homes Use Parallel!)',
        paragraphs: ['Remember these rock-solid circuit rules:'],
        bullets: [
          'Series: SAME current flows everywhere (I = I₁ = I₂); voltages add (V = V₁ + V₂); total R rises; if ONE bulb blows, ALL go dark!',
          'Parallel: SAME voltage across every branch (V = V₁ = V₂); currents add (I = I₁ + I₂); total R drops BELOW the smallest resistor; if ONE bulb blows, ALL others stay brightly lit!',
        ],
      },
      {
        heading: 'Factors Affecting Wire Resistance (R = ρl/A)',
        paragraphs: ['Four physical factors set any wire’s resistance: (1) length l (longer → higher R), (2) cross-sectional area A (thicker → lower R), (3) material resistivity ρ (copper tiny, nichrome huge!), (4) temperature (metals: hotter → higher R!).'],
      },
    ],
    typesList: [
      {name: 'Ammeter', description: 'Low resistance, wired strictly in SERIES.', example: 'Measures current (A).'},
      {name: 'Voltmeter', description: 'Very high resistance, wired in PARALLEL.', example: 'Measures voltage/p.d. (V).'},
      {name: 'Fuse / Circuit Breaker', description: 'Safety weak link wired on the LIVE wire.', example: 'Melts if current exceeds safe rating.'},
    ],
    characteristics: [
      'Conventional current flows from (+) to (−) outside the battery; actual electrons flow from (−) to (+).',
      'Always wire home lamps, TVs, and fridges in PARALLEL so each gets full 220–240 V independently.',
    ],
    advantages: [
      'Parallel wiring lets appliances switch on/off independently without dimming neighbours.',
    ],
    disadvantages: [
      'Overloading parallel multi-sockets heats wires (I²R) and risks electrical fires without proper fuses.',
    ],
    table: {
      title: 'Series vs Parallel Resistors Summary',
      headers: ['Rule', 'Series Connection', 'Parallel Connection'],
      rows: [
        ['Current (I)', 'Identical everywhere', 'Splits across branches (I₁ + I₂)'],
        ['Voltage (V)', 'Splits across loads (V₁ + V₂)', 'Identical across all branches'],
        ['Effective R', 'Increases (R₁ + R₂)', 'Decreases (smaller than smallest R!)'],
        ['One Bulb Blows', 'Whole circuit stops', 'Other branches stay ON!'],
      ],
    },
    diagram: {
      title: 'Simple Parallel Circuit With Ammeter & Voltmeter',
      ascii:
        '      +---[ 12 V Battery ]---(A)---+\n' +
        '      |                            |\n' +
        '      +----[ R1 = 6 Ω ]------------+\n' +
        '      +----[ R2 = 3 Ω ]------------+\n' +
        '      |        \\--(V)--/           |\n' +
        '   R_p = (6×3)/(6+3) = 2 Ω  |  I_total = 12/2 = 6 A!',
      description: 'Ammeter reads total series current (6 A); voltmeter wired parallel reads 12 V across both branches (2 A through 6 Ω, 4 A through 3 Ω).',
    },
    workedExamples: [
      {
        problem: 'Calculate the monthly electricity bill (30 days) for running a 2.0 kW water heater 2 hours daily and four 50 W bulbs 5 hours daily at ₦100 per kWh.',
        steps: [
          'Heater daily energy = 2.0 kW × 2 h = 4.0 kWh/day.',
          'Bulbs total power = 4 × 50 W = 200 W = 0.2 kW → daily = 0.2 × 5 = 1.0 kWh/day.',
          'Total daily = 4.0 + 1.0 = 5.0 kWh/day → 30 days = 5.0 × 30 = 150 kWh.',
          'Cost = 150 kWh × ₦100 = ₦15,000.',
        ],
        answer: 'Total energy = 150 kWh; Bill = ₦15,000.',
      },
      {
        problem: 'A 6 Ω and a 3 Ω resistor in parallel are connected in series with a 2 Ω resistor across a 12 V supply. Find total resistance and total current.',
        steps: [
          'Parallel pair: R_p = (6 × 3) ÷ (6 + 3) = 18 ÷ 9 = 2 Ω.',
          'Total resistance: R_total = R_p + 2 Ω = 2 + 2 = 4 Ω.',
          'Total current: I = V ÷ R = 12 ÷ 4 = 3.0 A.',
        ],
        answer: 'R_total = 4.0 Ω; I = 3.0 A.',
      },
    ],
    keyPoints: [
      'Ohm’s Law: V = IR (at constant temperature!).',
      'Ammeter = SERIES (low R); Voltmeter = PARALLEL (high R).',
      'Parallel shortcut for 2 resistors: R = (R₁R₂)/(R₁+R₂).',
      '1 kWh = 3.6 × 10⁶ J; P = IV = I²R = V²/R.',
    ],
    topicSummary:
      'Ohm’s Law (V = IR), series/parallel combination rules, resistivity (ρl/A), and power billing (kWh) underpin every practical circuit, safety fuse, and household electrical installation.',
    practiceQuestions: [
      {question: 'State Ohm’s Law and name one condition required for it to hold.', answer: 'V ∝ I (V = IR) across a metallic conductor, provided temperature and physical conditions remain constant.'},
      {question: 'Calculate the charge flowing when 2.5 A runs for 4 minutes.', answer: 'Q = I × t = 2.5 × (4 × 60) = 600 C.'},
      {question: 'Find the combined resistance of three 12 Ω resistors connected in (a) series, and (b) parallel.', answer: '(a) 36 Ω; (b) 1/R = 3/12 = 1/4 → R = 4 Ω.'},
      {question: 'Why are household appliances connected in parallel instead of series?', answer: 'Each gets full mains voltage, operates independently, and failure of one does not shut off the others.'},
      {question: 'Why is a fuse always connected to the LIVE wire?', answer: 'So if it melts during an overload, the appliance is completely disconnected from dangerous high live voltage.'},
      {question: 'How many joules equal 1 kWh?', answer: '1,000 J/s × 3,600 s = 3.6 × 10⁶ J.'},
    ],
  },
  {
    id: 'ss1-phy-9',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'physics',
    order: 19,
    title: 'Particulate Nature of Matter & Pressure in Fluids',
    summary:
      'Kinetic model of solids/liquids/gases, Brownian motion, diffusion, density & relative density, solid pressure (P = F/A), liquid pressure (P = ρgh), Pascal’s principle & hydraulic press, and barometers.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Push your bare thumb gently on a steel drawing pin—the broad flat head feels mild, yet the needle-sharp point pierces cardboard instantly! Pressure explains why snowshoes stay on top of snow, why dams are thickest at the bottom, and how a gentle foot tap on a brake pedal stops a 2-tonne car!',
    definitions: [
      {term: 'Brownian Motion', meaning: 'Haphazard zigzag motion of microscopic smoke or pollen grains bombarded unequally by invisible fast-moving fluid molecules.'},
      {term: 'Pressure (P)', meaning: 'Normal (perpendicular) force acting per unit surface area: P = F/A (SI unit: pascal, Pa = 1 N/m²).'},
      {term: 'Hydrostatic Liquid Pressure', meaning: 'Pressure at depth h inside a fluid of density ρ: P = ρgh (increases linearly with depth, independent of vessel shape!).'},
      {term: 'Pascal’s Principle', meaning: 'Pressure applied at any point to an enclosed incompressible fluid is transmitted equally and undiminished in every direction.'},
      {term: 'Density (ρ) & Relative Density', meaning: 'Density = mass ÷ volume (kg/m³). Relative density = density of substance ÷ density of water (no unit!).'},
      {term: 'Atmospheric Pressure', meaning: 'Pressure exerted by the weight of Earth’s air column (~1.01 × 10⁵ Pa ≈ 760 mmHg at sea level), measured by a mercury barometer.'},
    ],
    formulas: [
      {label: 'Solid Pressure', expression: 'P = F / A', notes: 'Smaller area A → HUGE pressure!'},
      {label: 'Liquid Pressure', expression: 'P = ρ g h', notes: 'ρ in kg/m³, h = depth below surface (m).'},
      {label: 'Hydraulic Press (Pascal)', expression: 'F₁ / A₁ = F₂ / A₂', notes: 'Small input force lifts huge car!'},
      {label: 'Density', expression: 'ρ = m / V', notes: 'Water: 1,000 kg/m³ = 1 g/cm³.'},
    ],
    sections: [
      {
        heading: 'Three States of Matter & Evidence for Moving Particles',
        paragraphs: ['Brownian motion (smoke cell under microscope), diffusion (perfume spreading across a room), and osmosis all prove matter consists of tiny molecules in continuous random motion! Solids hold fixed vibrating lattices; liquids slide freely with fixed volume; gases zoom independently filling any container.'],
      },
      {
        heading: 'Properties of Fluid Pressure & Hydraulic Machines',
        paragraphs: ['Liquid pressure acts equally in ALL directions at the same depth, depends strictly on ρ, g, and h (NOT container width or shape!), and drives thick-walled dam bases. Pascal’s principle powers hydraulic car brakes, garage car lifts, and barber chairs—multiplying a tiny finger force into tonnes of lifting force!'],
      },
    ],
    typesList: [
      {name: 'Mercury Barometer', description: 'Vertical glass tube showing ~760 mmHg sea-level air pressure.', example: '1 atm ≈ 1.013 × 10⁵ Pa.'},
      {name: 'U-Tube Manometer', description: 'Compares gas supply pressure against atmospheric pressure.', example: 'ΔP = ρgh difference between arms.'},
      {name: 'Hydraulic Press / Brake', description: 'Multiplies force using incompressible oil.', example: 'F₂ = F₁ × (A₂ / A₁).'},
    ],
    characteristics: [
      'Higher altitude = less air column overhead → lower atmospheric pressure (barometer drops!).',
      'Archimedes’ principle: an object immersed in a fluid experiences upward buoyant thrust equal to the weight of fluid displaced!',
    ],
    advantages: [
      'Hydraulic systems deliver enormous smooth mechanical advantage in brakes, cranes, and earthmovers.',
    ],
    disadvantages: [
      'Air bubbles trapped inside hydraulic brake lines compress easily, causing dangerous brake failure ("bleeding" removes air!).',
    ],
    table: {
      title: 'Quick Comparison: States of Matter (Particle Model)',
      headers: ['Property', 'Solid', 'Liquid', 'Gas'],
      rows: [
        ['Particle Spacing', 'Tightly packed', 'Close, slight gaps', 'Very far apart'],
        ['Shape & Volume', 'Fixed shape & volume', 'Fixed vol., takes shape', 'No fixed shape or volume'],
        ['Particle Motion', 'Vibrate in place', 'Slide past neighbours', 'Fast random straight motion'],
        ['Compressibility', 'Incompressible', 'Virtually incompressible', 'Highly compressible'],
      ],
    },
    diagram: {
      title: 'Hydraulic Car Lift (Pascal’s Principle)',
      ascii:
        '      F1 = 50 N\n' +
        '         v\n' +
        '      [==|==]  (A1 = 2 cm²)          [====== Car W = ? ======]\n' +
        '      |  |                           |        A2 = 200 cm²   |\n' +
        '      |  +===========================+                       |\n' +
        '      +---------- incompressible oil ------------------------+\n' +
        '       P = 50/2 = 25 N/cm² everywhere -> F2 = 25 × 200 = 5,000 N!',
      description: 'Equal pressure transmitted throughout enclosed oil turns a 50 N push on a small piston into a 5,000 N lifting force on a 100× larger piston.',
    },
    workedExamples: [
      {
        problem: 'Calculate the water pressure at the bottom of a swimming pool 3.0 m deep (density of water = 1,000 kg/m³, g = 10 m/s²).',
        steps: [
          'Apply P = ρ g h = 1,000 × 10 × 3.0 = 30,000 Pa = 30 kPa.',
        ],
        answer: 'Gauge pressure = 30,000 Pa (30 kPa).',
      },
      {
        problem: 'A hydraulic jack has a small piston of area 5 cm² and a large piston of area 250 cm². What force must be pushed on the small piston to lift a 10,000 N vehicle?',
        steps: [
          'Apply F₁/A₁ = F₂/A₂ → F₁ = F₂ × (A₁/A₂) = 10,000 × (5 ÷ 250).',
          'F₁ = 10,000 ÷ 50 = 200 N.',
        ],
        answer: 'F₁ = 200 N.',
      },
    ],
    keyPoints: [
      'Brownian motion proves fluid molecules are constantly moving and colliding randomly.',
      'P = F/A (solids); P = ρgh (fluids — independent of container width!).',
      'Hydraulic press: F₁/A₁ = F₂/A₂ (incompressible liquid transmits pressure equally!).',
      'Standard atmospheric pressure ≈ 760 mmHg ≈ 1.01 × 10⁵ Pa.',
    ],
    topicSummary:
      'Brownian motion confirms the kinetic particle model, while pressure links force per area in solids (F/A) to depth-dependent fluid pressure (ρgh), atmospheric barometers, and Pascal hydraulic force multiplication.',
    practiceQuestions: [
      {question: 'Why are concrete water-storage dams built much thicker at the bottom than at the top?', answer: 'Liquid pressure increases with depth (P = ρgh), so the base must withstand far greater horizontal water force.'},
      {question: 'Why does a sharp knife slice tomatoes much easier than a blunt knife with the same push?', answer: 'Smaller contact area drastically increases pressure (P = F/A).'},
      {question: 'What does Brownian motion prove about air or water molecules?', answer: 'That molecules are in continuous, rapid, random motion colliding with suspended particles.'},
      {question: 'Find the pressure exerted by a 600 N person standing on two shoes of total area 0.04 m².', answer: 'P = 600 ÷ 0.04 = 15,000 Pa (15 kPa).'},
      {question: 'Why is mercury used in barometers instead of water?', answer: 'Mercury is 13.6× denser than water, needing only a 0.76 m tube instead of an impractical ~10.3 m water column!'},
      {question: 'Why must air be bled out of hydraulic car brakes?', answer: 'Air is compressible and absorbs pedal force instead of transmitting full pressure cleanly to brake pads.'},
    ],
  },
  {
    id: 'ss1-physics-t3-s1',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'physics',
    order: 20,
    title: 'Electrostatics & Gold-Leaf Electroscope',
    summary:
      'Structure and operation of a gold-leaf electroscope, detecting charge, identifying charge sign, distinguishing conductors vs insulators, electrophorus, and Faraday’s ice-pail charge distribution.',
    readMinutes: 16,
    notes: [],
    introduction:
      'How do physicists see invisible static charge with ZERO batteries or digital meters? Enter the delicate gold-leaf electroscope—two whisper-thin strips of gold foil that flare apart like magic wings the instant electric charge approaches!',
    definitions: [
      {term: 'Gold-Leaf Electroscope', meaning: 'Sensitive instrument with a brass cap, rod, insulating plug, and thin gold leaf inside a glass case used to detect, test sign, and compare static charges.'},
      {term: 'Divergence', meaning: 'Opening apart of the gold leaf away from the brass stem caused by mutual repulsion of identical electric charges.'},
      {term: 'Electrostatic Shielding', meaning: 'Blocking external electric fields inside a hollow closed metal conductor (e.g., Faraday cage or car body).'},
      {term: 'Surface Charge Density', meaning: 'Quantity of electric charge packed per unit surface area (σ = Q/A); highest on sharp pointed tips!'},
      {term: 'Electrophorus', meaning: 'Simple electrostatic plate device used to generate repeated small static charges by induction.'},
    ],
    formulas: [
      {label: 'Surface Charge Density', expression: 'σ = Q / A', notes: 'SI unit: C/m² (highest at sharp points!).'},
    ],
    sections: [
      {
        heading: 'Three Classic Uses of a Gold-Leaf Electroscope',
        paragraphs: ['Every single WAEC practical question asks one of these three tests:'],
        bullets: [
          '1. Detecting charge: bring test body near neutral cap → leaf DIVERGES if charged (stays closed if uncharged!).',
          '2. Testing sign of charge: pre-charge electroscope (say POSITIVE). Bring unknown rod close → FURTHER divergence = POSITIVE (same sign confirmed!); COLLAPSE/drop = NEGATIVE OR NEUTRAL! (Only FURTHER divergence proves exact sign!)',
          '3. Conductor vs Insulator: touch charged cap with rod → rapid total leaf collapse = good conductor (metal/human); slow/no drop = good insulator (plastic/glass/dry wood).',
        ],
      },
      {
        heading: 'Where Does Charge Sit on a Hollow Metal Conductor?',
        paragraphs: ['Michael Faraday’s famous ice-pail experiment proved ALL excess static charge resides STRICTLY on the OUTER surface of a hollow conductor—zero charge sits inside the hollow cavity!'],
      },
    ],
    typesList: [
      {name: 'Testing Charge Presence', description: 'Neutral electroscope diverges for either + or −.', example: 'Cannot tell + from − alone.'},
      {name: 'Testing Exact Charge Sign', description: 'Pre-charged electroscope.', example: 'Increased divergence = LIKE charge!'},
      {name: 'Testing Conductivity', description: 'Speed of leaf discharge when touched.', example: 'Fast collapse = conductor.'},
    ],
    characteristics: [
      'A dry case (sometimes with silica gel inside!) stops humid air leaking static charge off the gold leaf.',
      'On pear-shaped conductors, charge crowds most densely at the sharp narrow end (point action).',
    ],
    advantages: [
      'Detects micro-charges instantaneously without requiring electric current or power supplies.',
    ],
    disadvantages: [
      'Humid tropical air rapidly discharges electroscopes, making experiments unreliable during heavy rain.',
    ],
    table: {
      title: 'Interpreting a Positively Charged Gold-Leaf Electroscope',
      headers: ['Object Brought Near Cap', 'Leaf Response', 'Conclusion'],
      rows: [
        ['Positively charged rod', 'Diverges FURTHER', 'DEFINITELY positive (+)'],
        ['Negatively charged rod', 'Collapses inward', 'Negative (−) OR neutral'],
        ['Neutral metal/hand', 'Slight collapse', 'Induced opposite charge draws leaf down'],
        ['Touches cap w/ copper wire', 'Instant full collapse', 'Good conductor (earthed!)'],
      ],
    },
    diagram: {
      title: 'Gold-Leaf Electroscope Structure',
      ascii:
        '      [=== Brass Cap ===]\n' +
        '             | |  <-- Insulating Plug (ebonite)\n' +
        '       +-----|-|-----+\n' +
        '       |     | |     |  (Glass window case)\n' +
        '       |     | \\     |  <-- Thin Gold Leaf diverges!\n' +
        '       |     |  \\    |\n' +
        '       +-------------+  (Earthed metal base)',
      description: 'When like charges flow down the brass rod, the thin gold leaf repels strongly away from the vertical metal plate.',
    },
    workedExamples: [
      {
        problem: 'A negatively charged plastic rod is brought near the cap of a negatively charged electroscope. State and explain what happens to the leaf.',
        steps: [
          'The negative rod repels even more free electrons from the brass cap downward into the stem and leaf.',
          'Extra negative charge builds on both leaf and stem → stronger mutual repulsion!',
        ],
        answer: 'The gold leaf diverges further apart, confirming the rod carries the same negative charge.',
      },
    ],
    keyPoints: [
      'Only INCREASED divergence on a pre-charged electroscope proves exact charge sign!',
      'Charge resides ONLY on the OUTER surface of a hollow conductor (Faraday cage).',
      'Sharp tips carry the highest charge density (σ = Q/A).',
      'Conductors collapse a charged leaf instantly when touched; insulators do not.',
    ],
    topicSummary:
      'The gold-leaf electroscope detects static charges, determines exact sign through further divergence, separates conductors from insulators, and confirms charge distribution strictly on outer conducting surfaces.',
    practiceQuestions: [
      {question: 'State the three main laboratory uses of a gold-leaf electroscope.', answer: 'Detecting charge, determining the sign of a charge, and testing whether a material is a conductor or insulator.'},
      {question: 'A positively charged electroscope’s leaf collapses slightly when a rod approaches. Does that prove the rod is negative?', answer: 'No—a neutral conductor/object also causes slight collapse via induction! Only FURTHER divergence confirms identical sign.'},
      {question: 'Why is the brass rod fitted through an insulating plug?', answer: 'To prevent static charge from leaking away through the metal casing to Earth.'},
      {question: 'Where does excess static charge reside on a charged hollow metal sphere?', answer: 'Entirely on its OUTER surface (zero charge inside).'},
      {question: 'Why is electrostatic shielding useful for cars in lightning storms?', answer: 'Metal outer panels guide lightning safely around the outside while keeping the interior electric field zero.'},
      {question: 'Where is charge density greatest on a pear-shaped conductor?', answer: 'At the sharpest, most pointed end.'},
    ],
  },
];
