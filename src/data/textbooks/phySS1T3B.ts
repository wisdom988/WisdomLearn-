import type {LessonTopic} from '../../types';

export const PHY_SS1_T3B_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-physics-t3-s2',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'physics',
    order: 21,
    title: 'Fields: Gravitational, Electric, Magnetic',
    summary:
      'Concept of a physical force field, gravitational field strength (g = F/m), electric field lines & strength (E = F/q), magnetic field patterns & neutral points, and vector comparison.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Earth tugs the Moon across 384,000 km of empty vacuum with zero ropes! Magnets snap iron paperclips through cardboard! Physics explains invisible action-at-a-distance using FORCE FIELDS—mapped neatly by imaginary field lines showing strength and direction everywhere in space.',
    definitions: [
      {term: 'Force Field', meaning: 'A region of space around a mass, charge, or magnet where another test body experiences a non-contact force.'},
      {term: 'Gravitational Field Strength (g)', meaning: 'Gravitational force exerted per unit mass at a point: g = F/m (SI unit: N/kg or m/s²; ~9.8–10 N/kg on Earth).'},
      {term: 'Electric Field Strength (E)', meaning: 'Force experienced per unit positive test charge at a point: E = F/q (SI unit: N/C or V/m).'},
      {term: 'Magnetic Field Lines', meaning: 'Closed imaginary curves showing the direction a free North pole would move (run N → S outside a magnet, S → N inside).'},
      {term: 'Neutral Point', meaning: 'Point in a combined magnetic/electric field where two opposing fields cancel completely to ZERO net force.'},
    ],
    formulas: [
      {label: 'Gravitational Field Strength', expression: 'g = F / m = G M / r²', notes: 'Unit: N/kg (always attractive!).'},
      {label: 'Electric Field Strength', expression: 'E = F / q = V / d', notes: 'Uniform parallel plates: E = V/d!'},
    ],
    sections: [
      {
        heading: 'Golden Rules for Drawing Field Lines',
        paragraphs: ['Every valid field-line sketch follows four universal textbook rules:'],
        bullets: [
          '1. Field lines NEVER cross each other (otherwise a test body would face two directions at once!).',
          '2. Closely packed lines = STRONG field; widely spaced lines = WEAK field.',
          '3. Gravitational lines point strictly inward toward mass (ONLY attractive!).',
          '4. Electric lines leave (+) and enter (−); magnetic lines run N → S outside magnets and form CLOSED loops!',
        ],
      },
      {
        heading: 'Mapping Two Bar Magnets (Attraction vs Repulsion)',
        paragraphs: ['Place two North poles facing each other → field lines bend apart leaving an empty X-shaped NEUTRAL POINT directly between them! Face a North pole against a South pole → straight parallel field lines bridge cleanly across (strong uniform field!).'],
      },
    ],
    typesList: [
      {name: 'Gravitational Field', description: 'Acts on ALL masses; always attractive.', example: 'Keeps planets & satellites in orbit.'},
      {name: 'Electric Field', description: 'Acts on electric charges; attracts OR repels.', example: 'Between charged capacitor plates (E = V/d).'},
      {name: 'Magnetic Field', description: 'Acts on moving charges & ferromagnetic metals (Fe, Ni, Co).', example: 'Earth’s magnetosphere shielding compass needles.'},
    ],
    characteristics: [
      'Gravity is by far the weakest of the three yet dominates galaxies because masses never cancel (no negative mass!).',
      'Earth acts like a giant bar magnet with its magnetic South pole sitting near the geographic North Pole!',
    ],
    advantages: [
      'Compass navigation, electric motors, loudspeakers, MRI scanners, and planetary satellite orbits all depend on engineered fields.',
    ],
    disadvantages: [
      'Strong stray magnetic fields wipe credit-card strips and disturb sensitive compasses.',
    ],
    table: {
      title: 'Side-by-Side Comparison: Gravitational, Electric & Magnetic Fields',
      headers: ['Feature', 'Gravitational', 'Electric', 'Magnetic'],
      rows: [
        ['Source', 'Mass (m)', 'Charge (q)', 'Magnetic pole / current'],
        ['Attract or Repel?', 'Attract ONLY', 'Attract AND repel', 'Attract AND repel'],
        ['Field Line Direction', 'Always toward mass', '(+) → (−)', 'N → S (closed loops!)'],
        ['Can Be Shielded?', 'NO', 'YES (Faraday cage)', 'YES (soft iron ring)'],
      ],
    },
    diagram: {
      title: 'Opposing Poles (N–N Neutral Point) vs Unlike Poles (N–S)',
      ascii:
        '   N ===>  X  <=== N       (X = neutral point: zero field!)\n' +
        '   N ------------> S       (strong uniform attraction)',
      description: 'Like poles push field lines away leaving a zero-field neutral point; unlike poles join directly with dense straight lines.',
    },
    workedExamples: [
      {
        problem: 'Two parallel metal plates are placed 0.02 m apart across a 500 V DC supply. Calculate the uniform electric field strength E between them and the force on an electron (e = 1.6 × 10⁻¹⁹ C).',
        steps: [
          'E = V ÷ d = 500 ÷ 0.02 = 25,000 V/m (or 2.5 × 10⁴ N/C).',
          'Force F = qE = (1.6 × 10⁻¹⁹) × (2.5 × 10⁴) = 4.0 × 10⁻¹⁵ N.',
        ],
        answer: 'E = 2.5 × 10⁴ V/m; F = 4.0 × 10⁻¹⁵ N.',
      },
    ],
    keyPoints: [
      'Field lines never cross; closer lines = stronger field.',
      'Gravity attracts only (no shielding); Electric & Magnetic attract and repel.',
      'Uniform plate electric field: E = V/d.',
      'Magnetic lines always form closed loops (N → S outside magnet).',
    ],
    topicSummary:
      'Force fields map non-contact interactions cleanly across empty space—unifying gravitational attraction (g = F/m), electric force (E = F/q = V/d), and closed-loop magnetic fields with neutral points.',
    practiceQuestions: [
      {question: 'Explain why two field lines can never cross each other.', answer: 'Crossing would imply two different force directions at the exact same point, which is physically impossible.'},
      {question: 'State two key differences between gravitational and electric fields.', answer: 'Gravity attracts only and cannot be shielded; electric fields attract and repel and can be shielded by a hollow metal cage.'},
      {question: 'Calculate the electric field strength between plates 5 cm apart at 200 V.', answer: 'E = 200 ÷ 0.05 = 4,000 V/m.'},
      {question: 'Define a magnetic neutral point.', answer: 'A point where two or more magnetic fields cancel equally in opposite directions, yielding zero net magnetic force.'},
      {question: 'Which way do magnetic field lines run outside a bar magnet?', answer: 'From the North (N) pole to the South (S) pole.'},
      {question: 'Name three ferromagnetic metals strongly attracted by magnets.', answer: 'Iron (Fe), Nickel (Ni), and Cobalt (Co).'},
    ],
  },
  {
    id: 'ss1-physics-t3-s3',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'physics',
    order: 22,
    title: 'Current Electricity & EMF vs PD',
    summary:
      'Electromotive force (E) vs terminal potential difference (V), internal resistance (r), lost volts (Ir), open-circuit vs closed-circuit readings, and E = I(R + r).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Ever notice a car’s headlights dim slightly the instant you turn the ignition key? A battery stamped "12 V" rarely delivers all 12 V under heavy load—its own internal chemicals swallow a few "lost volts" through internal resistance!',
    definitions: [
      {term: 'Electromotive Force (EMF, E)', meaning: 'Total work done per coulomb by a cell driving charge around the ENTIRE circuit (including inside the cell)—equals voltmeter reading on OPEN circuit (I = 0).'},
      {term: 'Terminal Potential Difference (V)', meaning: 'Energy per coulomb delivered across the EXTERNAL load only when current flows (V = IR < E whenever I > 0!).'},
      {term: 'Internal Resistance (r)', meaning: 'Electrical resistance offered by a cell’s own electrolyte and electrodes to current passing through it (Ω).'},
      {term: 'Lost Volts (v = Ir)', meaning: 'Voltage drop wasted inside the battery itself due to internal resistance: Lost Volts = E − V = Ir.'},
      {term: 'Short Circuit', meaning: 'Accidental near-zero external resistance path (R ≈ 0) drawing dangerously huge current I = E/r, overheating the battery!'},
    ],
    formulas: [
      {label: 'Full Circuit Equation', expression: 'E = I (R + r) = V + I r', notes: 'V = IR (terminal p.d.); Ir = lost volts.'},
      {label: 'Internal Resistance', expression: 'r = (E − V) / I', notes: 'Slope of V vs I graph = −r!'},
    ],
    sections: [
      {
        heading: 'Comparing EMF vs Terminal Potential Difference',
        paragraphs: ['When a battery sits unplugged (open switch, I = 0), Lost Volts = 0 → V = E! The instant current flows through a headlamp or starter motor, Ir steals voltage inside the battery so V drops strictly below E!'],
      },
      {
        heading: 'Finding E and r From a V–I Graph',
        paragraphs: ['Plot terminal p.d. (V on y-axis) against current (I on x-axis): from V = E − Ir (y = c + mx), the y-intercept gives EMF (E) and the negative slope (−r) gives internal resistance (r)!'],
      },
    ],
    typesList: [
      {name: 'Primary Cell', description: 'Non-rechargeable; higher internal resistance.', example: 'Leclanché dry cell (1.5 V).'},
      {name: 'Secondary Accumulator', description: 'Rechargeable; VERY LOW internal resistance!', example: 'Car lead-acid battery (12 V, delivers 100+ A!).'},
    ],
    characteristics: [
      'Cells in series add EMF (E_total = E₁ + E₂) AND add internal resistance (r_total = r₁ + r₂).',
      'Identical cells in parallel keep the SAME EMF (E) while slashing internal resistance (r/n) for longer life!',
    ],
    advantages: [
      'Low internal resistance lets car batteries crank massive starter motors safely.',
    ],
    disadvantages: [
      'Aging dry cells develop high internal resistance, wasting energy as internal heat even before voltage drops.',
    ],
    table: {
      title: 'EMF (E) vs Terminal Potential Difference (V)',
      headers: ['Feature', 'EMF (E)', 'Terminal PD (V)'],
      rows: [
        ['Circuit Condition', 'Open circuit (I = 0)', 'Closed circuit (current flowing)'],
        ['Region Covered', 'Entire circuit (external + internal)', 'External load resistor R only'],
        ['Relative Size', 'Always ≥ V', 'V = E − Ir (< E under load)'],
        ['SI Unit', 'Volt (V)', 'Volt (V)'],
      ],
    },
    diagram: {
      title: 'Real Cell Modeled as Ideal EMF + Internal Resistor r',
      ascii:
        '      +---[ E | r ]---+\n' +
        '      |  (real cell)  |---> I\n' +
        '      +---[  Load R ]-+\n' +
        '      V = IR = E - Ir   (Lost volts = Ir)',
      description: 'Every real cell contains an internal resistor r in series with its chemical EMF; heavy load current raises Ir and dims the external voltage V.',
    },
    workedExamples: [
      {
        problem: 'A battery of EMF 12 V and internal resistance 1 Ω drives a 5 Ω lamp. Calculate: (a) current I, (b) terminal p.d. V, and (c) lost volts.',
        steps: [
          '(a) I = E ÷ (R + r) = 12 ÷ (5 + 1) = 12 ÷ 6 = 2.0 A.',
          '(b) Terminal p.d. V = I R = 2.0 × 5 = 10.0 V.',
          '(c) Lost volts = I r = 2.0 × 1 = 2.0 V (check: 10 + 2 = 12 V!).',
        ],
        answer: '(a) I = 2.0 A; (b) V = 10.0 V; (c) Lost volts = 2.0 V.',
      },
    ],
    keyPoints: [
      'E = I(R + r) = V + Ir; Lost volts = Ir.',
      'Open circuit (I = 0) → V = E.',
      'On a V vs I graph: y-intercept = E; gradient = −r.',
      'Car batteries have ultra-low r so they can supply huge starter currents.',
    ],
    topicSummary:
      'Internal resistance separates a cell’s true open-circuit EMF (E) from its loaded terminal voltage (V = E − Ir), explaining dimming car lights, short-circuit heating, and straight-line V–I cell testing.',
    practiceQuestions: [
      {question: 'Distinguish between EMF and terminal potential difference.', answer: 'EMF is total work per coulomb driving charge around the full circuit (I = 0); terminal p.d. is work per coulomb across the external load when current flows.'},
      {question: 'A 1.5 V dry cell delivers 0.5 A through a 2.5 Ω resistor. Find its internal resistance r.', answer: 'r = (E − IR)/I = (1.5 − 1.25)/0.5 = 0.5 Ω.'},
      {question: 'Why do car headlights dim briefly when the starter motor engages?', answer: 'The starter draws a very large current, making lost volts (Ir) spike inside the battery and temporarily lowering terminal voltage V.'},
      {question: 'What do the y-intercept and slope of a V against I graph represent?', answer: 'y-intercept = EMF (E); gradient = −r (negative internal resistance).'},
      {question: 'Why is connecting dry cells in parallel useful for long-running torches?', answer: 'Total internal resistance drops (r/n) and battery capacity/lifespan increases while voltage stays steady.'},
      {question: 'Find the maximum short-circuit current of a 6 V battery with r = 0.5 Ω.', answer: 'I_max = E/r = 6 ÷ 0.5 = 12 A.'},
    ],
  },
  {
    id: 'ss1-physics-t3-s4',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'physics',
    order: 23,
    title: 'Ohmic vs Non-Ohmic Conductors',
    summary:
      'I–V characteristic graphs for ohmic resistors, filament lamps, semiconductor diodes, thermistors, LDRs, and electrolytes; temperature effects on metals vs semiconductors.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Plot current (I) against voltage (V) for a cool copper wire and you get a razor-straight diagonal line—try the exact same experiment on a glowing lightbulb filament or a silicon diode and the line bends wildly! Knowing those I–V fingerprints lets electronics engineers spot components instantly!',
    definitions: [
      {term: 'Ohmic Conductor', meaning: 'Any conductor obeying Ohm’s law strictly—its I–V graph is a straight line through the origin (constant R at constant T, e.g., constantan/nichrome).'},
      {term: 'Non-Ohmic Conductor', meaning: 'A component whose resistance changes with voltage, current, temperature, or direction—producing a CURVED I–V graph (e.g., filament lamp, diode, thermistor, gas discharge tube).'},
      {term: 'Filament Lamp', meaning: 'Thin tungsten wire that heats intensely as current grows; hotter atoms vibrate harder, raising resistance and flattening the I–V curve!'},
      {term: 'Semiconductor Diode', meaning: 'One-way electronic valve conducting freely in FORWARD bias (> ~0.7 V for silicon) and blocking current in REVERSE bias.'},
      {term: 'Thermistor (NTC)', meaning: 'Temperature-sensitive resistor whose resistance DROPS sharply as temperature rises (used in fire alarms & thermostats).'},
      {term: 'LDR (Light-Dependent Resistor)', meaning: 'Photoresistor whose resistance DROPS sharply when bright light hits it (used in automatic street lamps).'},
    ],
    formulas: [
      {label: 'Resistance at Any Point on I–V Graph', expression: 'R = V / I (NOT 1/tangent slope!)', notes: 'Always read coordinates V and I directly!'},
    ],
    sections: [
      {
        heading: 'Metals vs Semiconductors When Heated (Classic Exam Trap!)',
        paragraphs: ['Heating has exact OPPOSITE effects on metals versus semiconductors:'],
        bullets: [
          'Metals (Cu, W, Fe): hotter → atoms vibrate violently → obstruct free e⁻ → Resistance INCREASES!',
          'Semiconductors (Si, Ge, NTC thermistors): hotter → frees WAY more charge carriers → Resistance DECREASES!',
        ],
      },
      {
        heading: 'Reading Four Classic I–V Curve Shapes',
        paragraphs: ['Spot each component instantly from its graph: (1) Straight through origin → ohmic resistor (slope = 1/R); (2) S-curve bending flatter at high V → filament lamp (R rises as it glows!); (3) Flat at 0 left, sharp spike up right past 0.7 V → diode; (4) Straight line NOT hitting origin → electrolyte (needs decomposition voltage first!).'],
      },
    ],
    typesList: [
      {name: 'Ohmic Resistors', description: 'Constant R; linear I–V through origin.', example: 'Constantan wire, fixed carbon resistors.'},
      {name: 'Filament Bulb', description: 'Heats up → R rises → curve flattens.', example: 'Incandescent tungsten bulb.'},
      {name: 'Diode / LED', description: 'One-way current flow only.', example: 'AC→DC phone charger rectifiers.'},
    ],
    characteristics: [
      'A straight I–V graph passing through (0,0) confirms Ohm’s law; steeper slope = SMALLER resistance (since I/V = 1/R!).',
    ],
    advantages: [
      'Non-ohmic diodes, thermistors, and LDRs enable smart automation, rectifiers, automatic night lights, and overload protection.',
    ],
    disadvantages: [
      'Filament bulbs waste ~90% of electrical energy as heat instead of visible light.',
    ],
    table: {
      title: 'I–V Behaviour of Common Electrical Components',
      headers: ['Component', 'I–V Graph Shape', 'Obeys Ohm’s Law?', 'Effect of Heating'],
      rows: [
        ['Fixed Metal Resistor (const T)', 'Straight line through (0,0)', 'YES (Ohmic)', 'R increases'],
        ['Tungsten Filament Lamp', 'Bends flatter at high V', 'NO', 'R increases strongly'],
        ['Silicon Diode', '0 reverse; steep spike >0.7 V', 'NO', 'Threshold drops slightly'],
        ['NTC Thermistor', 'Steeper curve when warm', 'NO', 'R DROPS sharply!'],
        ['Electrolyte (dil. acid)', 'Starts after back-EMF V₀', 'NO', 'R drops (faster ions)'],
      ],
    },
    diagram: {
      title: 'Four Signature I–V Graphs Side by Side',
      ascii:
        '    I ^        /     I ^    .---     I ^       |      I ^       /\n' +
        '      |      /         |  .\'           |       |        |     /\n' +
        '      +----/---> V     +./------> V    +--0.7--+-> V    +--V0/--> V\n' +
        '     Ohmic Resistor   Filament Lamp     Si Diode       Electrolyte',
      description: 'Ohmic conductors produce straight lines through zero; non-ohmic lamps flatten, diodes block reverse voltage, and electrolytes wait for threshold EMF.',
    },
    workedExamples: [
      {
        problem: 'A filament bulb draws 0.2 A at 2 V and 0.4 A at 8 V. Calculate its resistance at each voltage and state whether it is ohmic.',
        steps: [
          'At 2 V: R₁ = 2 ÷ 0.2 = 10 Ω.',
          'At 8 V: R₂ = 8 ÷ 0.4 = 20 Ω.',
          'Resistance doubled from 10 Ω to 20 Ω as the filament heated up!',
        ],
        answer: '10 Ω at 2 V and 20 Ω at 8 V → NON-OHMIC conductor.',
      },
    ],
    keyPoints: [
      'Ohmic = straight I–V through origin (slope = 1/R).',
      'Heating RAISES resistance in metals, LOWERS resistance in semiconductors/thermistors!',
      'Diode conducts one way only (forward bias > 0.7 V for Si).',
      'LDR resistance falls in bright light (streetlamp sensor!).',
    ],
    topicSummary:
      'Comparing linear ohmic resistors with curved filament lamps, one-way diodes, NTC thermistors, LDRs, and electrolytes reveals how temperature, light, and polarity reshape real electronic circuits.',
    practiceQuestions: [
      {question: 'Distinguish between an ohmic and a non-ohmic conductor with two examples of each.', answer: 'Ohmic obeys V = IR linearly (constantan, fixed resistor). Non-ohmic shows curved I–V (filament lamp, diode, thermistor).'},
      {question: 'Explain why the resistance of a glowing tungsten bulb increases as voltage rises.', answer: 'Higher current heats the filament, making lattice atoms vibrate harder and scatter electrons more often.'},
      {question: 'Contrast how heating affects a copper wire versus an NTC thermistor.', answer: 'Copper resistance increases; NTC thermistor resistance decreases sharply.'},
      {question: 'Name one practical everyday use of (a) an LDR and (b) a silicon diode.', answer: '(a) Automatic dusk-to-dawn streetlights; (b) converting AC to DC (rectification) in chargers.'},
      {question: 'On an I against V graph (I on y-axis), which wire has HIGHER resistance: steep line or shallow line?', answer: 'Shallow line (slope = 1/R, so lower slope = higher R).'},
      {question: 'At a point (V = 6 V, I = 1.5 A) on a curved I–V graph, find the resistance.', answer: 'R = V/I = 6 ÷ 1.5 = 4.0 Ω.'},
    ],
  },
  {
    id: 'ss1-physics-t3-s5',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'physics',
    order: 24,
    title: 'Nuclear Energy & Solar Energy Intro',
    summary:
      'Renewable solar photovoltaic panels & solar heaters, nuclear fission vs fusion overview, clean energy transition in Nigeria, and environmental tradeoffs.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Nigeria receives blazing equatorial sunshine nearly all year round—enough free solar power striking the Sahara and Savanna every single hour to run the entire nation! Comparing solar power against nuclear fission and fusion closes SS1 Physics with the future of clean global energy.',
    definitions: [
      {term: 'Solar Energy', meaning: 'Radiant electromagnetic light and infrared heat emitted continuously by nuclear fusion inside the Sun.'},
      {term: 'Photovoltaic (Solar) Cell', meaning: 'Semiconductor wafer (usually silicon) converting sunlight photons directly into DC electricity via the photovoltaic effect.'},
      {term: 'Solar Collector / Heater', meaning: 'Blackened copper-pipe panel absorbing solar infrared heat to warm domestic water without electricity.'},
      {term: 'Nuclear Fission', meaning: 'Splitting a heavy nucleus (like Uranium-235) into smaller nuclei using a neutron, releasing vast heat energy.'},
      {term: 'Nuclear Fusion', meaning: 'Fusing light hydrogen nuclei into helium at extreme star-core temperatures with massive clean energy release.'},
      {term: 'Inverter', meaning: 'Electronic unit converting DC battery/solar-panel voltage into standard 220–240 V AC household power.'},
    ],
    formulas: [
      {label: 'Solar Panel Efficiency', expression: 'η = (Useful Electrical Output / Solar Input) × 100%', notes: 'Typical silicon panels: ~18–22%.'},
      {label: 'Einstein Energy Relation', expression: 'E = Δm c²', notes: 'c = 3.0 × 10⁸ m/s.'},
    ],
    sections: [
      {
        heading: 'How Solar Home Systems Work in Nigeria',
        paragraphs: ['Modern rooftop solar rigs chain four clean components together: Solar Panel (light → DC) → Charge Controller (protects battery!) → Deep-Cycle / Lithium Battery (stores energy for night!) → Inverter (DC → 230 V AC for fans, TVs, and fridges!).'],
      },
      {
        heading: 'Comparing Solar vs Nuclear Power Generation',
        paragraphs: ['Both cut carbon emissions dramatically compared to diesel generators and coal plants, yet each brings distinct strengths: solar scales cleanly from tiny phone chargers to mini-grids across rural Nigeria with zero waste, while nuclear fission delivers giant steady 24/7 baseload electricity needing tiny fuel mass—but demands rigorous safety and radioactive waste burial!'],
      },
    ],
    typesList: [
      {name: 'Solar Photovoltaic (PV)', description: 'Sunlight → DC electricity directly.', example: 'Rooftop solar kits, streetlamps, calculators.'},
      {name: 'Solar Thermal', description: 'Sunlight → direct hot water/steam.', example: 'Black-painted rooftop water heaters.'},
      {name: 'Nuclear Fission Power', description: 'U-235 split → steam turbine → AC grid.', example: 'High-output baseload stations.'},
    ],
    characteristics: [
      'Both solar and nuclear produce ZERO CO₂ during normal electricity generation.',
      'Solar panels are silent, modular, and have no moving wear parts.',
    ],
    advantages: [
      'Solar energy is free, inexhaustible, quiet, and ends reliance on noisy petrol/diesel generators in Nigeria.',
      'Nuclear fission generates continuous massive power regardless of weather or darkness.',
    ],
    disadvantages: [
      'Solar panels produce zero power at night (needing costly batteries) and drop output on rainy/harmattan dusty days.',
      'Nuclear fission plants cost billions to build and generate dangerous long-lived radioactive waste.',
    ],
    table: {
      title: 'Solar Energy vs Nuclear Energy Comparison',
      headers: ['Feature', 'Solar Energy (PV)', 'Nuclear Fission'],
      rows: [
        ['Energy Source', 'Sunlight (renewable)', 'Uranium-235 (finite)'],
        ['24/7 Reliability', 'Daytime only (needs batteries)', 'Continuous 24/7 baseload'],
        ['CO₂ Emissions', 'Zero during operation', 'Zero during operation'],
        ['Hazardous Waste', 'Minimal (battery recycling)', 'High-level radioactive waste'],
        ['Small-Scale Use', 'Easy (homes, lamps, phones)', 'Large national plants only'],
      ],
    },
    diagram: {
      title: 'Home Solar Power System Flow',
      ascii:
        '  [Sunlight] -> [Solar Panel] -> [Charge Ctrl] -> [Battery Store]\n' +
        '                   (DC)                              |\n' +
        '                                                     v\n' +
        '               [Home Lights / TV] <---(230V AC)--- [Inverter]',
      description: 'Solar panels harvest DC power stored in batteries through a charge controller; an inverter converts DC to standard 230 V AC for appliances.',
    },
    workedExamples: [
      {
        problem: 'A rooftop solar array of area 4 m² receives sunlight intensity of 800 W/m². If panel efficiency is 20%, calculate the useful electrical power output.',
        steps: [
          'Total solar input power = 4 m² × 800 W/m² = 3,200 W.',
          'Useful output = 0.20 × 3,200 W = 640 W.',
        ],
        answer: 'Useful electrical output = 640 W.',
      },
    ],
    keyPoints: [
      'Solar PV converts photons directly into DC electricity (inverter makes 230 V AC).',
      'Solar heaters use blackened pipes to maximize infrared absorption.',
      'Fission splits heavy U-235; fusion joins light H isotopes (powers the Sun!).',
      'Both solar and nuclear emit zero CO₂ during active power generation.',
    ],
    topicSummary:
      'Solar photovoltaics and nuclear fission/fusion represent major low-carbon alternatives to fossil fuels—solar shining for decentralized clean electricity in sunny Nigeria, and nuclear supplying compact 24/7 baseload power.',
    practiceQuestions: [
      {question: 'State the energy conversion taking place inside (a) a solar PV cell, and (b) a solar water heater.', answer: '(a) Light/solar → electrical energy; (b) Solar/infrared → thermal (heat) energy.'},
      {question: 'State the function of the inverter and charge controller in a home solar setup.', answer: 'Charge controller prevents battery overcharging/damage; inverter converts DC to 230 V AC.'},
      {question: 'Give two advantages and two limitations of solar power in Nigeria.', answer: 'Advantages: abundant free sunlight, silent/zero smoke. Limitations: high battery/initial cost, no generation at night (dust/rain cuts output).'},
      {question: 'Distinguish between nuclear fission and nuclear fusion.', answer: 'Fission splits heavy nuclei (e.g., U-235); fusion combines light nuclei (e.g., H → He inside the Sun).'},
      {question: 'Why are solar thermal water-heater pipes painted dull black?', answer: 'Dull black surfaces are the best absorbers of solar infrared radiation.'},
      {question: 'Find the power output of a 1,000 W-input solar panel operating at 18% efficiency.', answer: '0.18 × 1,000 W = 180 W.'},
    ],
  },
];
