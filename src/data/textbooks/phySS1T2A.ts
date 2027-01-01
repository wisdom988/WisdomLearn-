import type {LessonTopic} from '../../types';

export const PHY_SS1_T2A_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-phy-4',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'physics',
    order: 9,
    title: 'Work, Energy and Power',
    summary:
      'Work done (W = Fs cos θ), kinetic energy (½mv²), gravitational potential energy (mgh), conservation of mechanical energy, power (P = W/t = Fv), and efficiency.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Hold a 50 kg sack of rice completely still on your head for an hour and you feel exhausted—yet in physics you performed ZERO joules of work! Understanding when energy actually transfers, transforms between kinetic and potential forms, and flows as power unlocks all of mechanics.',
    definitions: [
      {term: 'Work (W)', meaning: 'Product of force and the displacement moved in the exact direction of that force: W = F s cos θ (scalar; SI unit: joule, J).'},
      {term: 'Energy', meaning: 'The capacity or ability to do mechanical, thermal, electrical, or chemical work (scalar; SI unit: joule, J).'},
      {term: 'Kinetic Energy (KE)', meaning: 'Energy possessed by a body due to its motion: KE = ½mv².'},
      {term: 'Gravitational Potential Energy (PE)', meaning: 'Stored energy possessed by a body due to its vertical height above a reference level: PE = mgh.'},
      {term: 'Law of Conservation of Energy', meaning: 'Energy can neither be created nor destroyed, only transformed from one form to another—total energy in an isolated system stays constant.'},
      {term: 'Power (P)', meaning: 'Time rate of doing work or transferring energy: P = W/t = E/t = Fv (scalar; SI unit: watt, W = 1 J/s).'},
    ],
    formulas: [
      {label: 'Work Done', expression: 'W = F × s × cos θ', notes: '1 J = 1 N·m. If θ = 90°, W = 0!'},
      {label: 'Kinetic Energy', expression: 'KE = ½ m v²', notes: 'm in kg, v in m/s → J.'},
      {label: 'Potential Energy', expression: 'PE = m g h', notes: 'g ≈ 10 m/s², h in m → J.'},
      {label: 'Power', expression: 'P = W / t = F × v', notes: '1 kW = 1,000 W; 1 hp ≈ 746 W.'},
    ],
    sections: [
      {
        heading: 'Energy Transformation in a Free-Falling Body & Pendulum',
        paragraphs: [
          'Neglecting air drag, total mechanical energy (PE + KE) remains strictly constant throughout any drop or pendulum swing! At the highest point: PE = max (mgh), KE = 0. Halfway down: PE = KE = ½mgh. Just before hitting ground: PE = 0, KE = max (½mv² = mgh → v = √(2gh)!).',
        ],
      },
      {
        heading: 'Renewable vs Non-Renewable Energy Sources',
        paragraphs: ['Modern electricity balances sustainability against output reliability:'],
        bullets: [
          'Renewable: solar, wind, hydroelectricity (Kainji/Shiroro dams), tidal, geothermal, biomass (replenish naturally, low carbon!).',
          'Non-renewable: coal, crude oil/petrol, natural gas, uranium nuclear fuel (finite reserves; fossil fuels emit greenhouse CO₂).',
        ],
      },
    ],
    typesList: [
      {name: 'Mechanical Energy', description: 'Sum of KE + PE.', example: 'Swinging pendulum, flowing waterfall.'},
      {name: 'Chemical Energy', description: 'Stored inside atomic bonds.', example: 'Food, petrol, dry-cell batteries.'},
      {name: 'Elastic Potential Energy', description: 'Stored in stretched/compressed springs.', example: 'E = ½ke² (drawn bowstring).'},
    ],
    characteristics: [
      'If force is perpendicular to motion (carrying a suitcase horizontally, or Earth orbiting the Sun), W = 0 J!',
      'Speed dominates kinetic energy: doubling speed quadruples KE (KE ∝ v²)—why high-speed crashes are far deadlier!',
    ],
    advantages: [
      'Energy conservation solves curved roller-coaster and pendulum speeds effortlessly without needing time or forces.',
    ],
    disadvantages: [
      'Real machines always lose a fraction of input energy to friction and heat, keeping efficiency < 100%.',
    ],
    table: {
      title: 'Comparison: Work vs Energy vs Power',
      headers: ['Quantity', 'Meaning', 'Formula', 'SI Unit'],
      rows: [
        ['Work (W)', 'Energy transferred by force', 'F s cos θ', 'Joule (J)'],
        ['Kinetic Energy (KE)', 'Energy of motion', '½mv²', 'Joule (J)'],
        ['Potential Energy (PE)', 'Stored height energy', 'mgh', 'Joule (J)'],
        ['Power (P)', 'Rate of doing work', 'W/t = Fv', 'Watt (W = J/s)'],
      ],
    },
    diagram: {
      title: 'PE ↔ KE Energy Exchange in a Simple Pendulum',
      ascii:
        '            /|\n' +
        '           / |\n' +
        '    A  o  /  |   o  C   (Max PE = mgh, KE = 0)\n' +
        '        \\    |\n' +
        '         \\   o  B       (PE = 0, Max KE = ½mv²)\n' +
        '   Total Energy = PE + KE = constant (no air drag!)',
      description: 'As the bob swings down from A to B, gravitational potential energy converts completely into kinetic energy, climbing back to potential energy at C.',
    },
    workedExamples: [
      {
        problem: 'A 4 kg coconut falls from rest off a 20 m palm tree. Calculate: (a) PE at the top, (b) KE and speed just before striking the ground (g = 10 m/s²).',
        steps: [
          '(a) PE_top = mgh = 4 × 10 × 20 = 800 J.',
          '(b) By conservation: KE_bottom = PE_top = 800 J.',
          '½mv² = 800 → ½(4)v² = 800 → 2v² = 800 → v² = 400 → v = 20 m/s.',
        ],
        answer: '(a) PE = 800 J; (b) KE = 800 J, v = 20 m/s.',
      },
      {
        problem: 'An electric pump lifts 600 kg of water up a 15 m tank in 30 s. Find the useful power output of the pump (g = 10 m/s²).',
        steps: [
          'Work done W = mgh = 600 × 10 × 15 = 90,000 J.',
          'Power P = W ÷ t = 90,000 ÷ 30 = 3,000 W = 3.0 kW.',
        ],
        answer: 'P = 3,000 W (3.0 kW).',
      },
    ],
    keyPoints: [
      'W = F s cos θ; zero work when displacement is perpendicular (90°) to force!',
      'KE = ½mv² (scales with v²); PE = mgh.',
      'Energy conservation: mgh = ½mv² → v = √(2gh) (independent of mass!).',
      'Power P = W/t = Fv (SI unit: watt, W = J/s).',
    ],
    topicSummary:
      'Work transfers energy through force along displacement, exchanging cleanly between kinetic (½mv²) and potential (mgh) stores while power measures transfer rate in watts.',
    practiceQuestions: [
      {question: 'Why does a student standing motionless holding a 10 kg bag do zero physics work?', answer: 'Displacement s = 0 m, so W = F × 0 = 0 J.'},
      {question: 'Calculate the kinetic energy of a 1,200 kg car moving at 20 m/s.', answer: 'KE = ½ × 1,200 × 20² = 240,000 J (240 kJ).'},
      {question: 'State the law of conservation of energy.', answer: 'Energy cannot be created or destroyed, only converted from one form to another; total energy remains constant.'},
      {question: 'A crane pulls a steel beam upward at constant 2 m/s with tension 5,000 N. Find its power output.', answer: 'P = Fv = 5,000 × 2 = 10,000 W (10 kW).'},
      {question: 'Name two renewable and two non-renewable energy sources in Nigeria.', answer: 'Renewable: solar, hydroelectricity (Kainji). Non-renewable: crude oil, natural gas.'},
      {question: 'A 2 kg ball drops from 5 m height. Find its impact speed (g = 10 m/s²).', answer: 'v = √(2gh) = √(2 × 10 × 5) = √100 = 10 m/s.'},
    ],
  },
  {
    id: 'ss1-phy-5',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'physics',
    order: 10,
    title: 'Heat Energy, Thermal Expansion & Heat Transfer',
    summary:
      'Temperature vs heat energy, thermometric properties, Celsius/Kelvin/Fahrenheit conversions, fixed points, and overview of thermal expansion & heat transfer.',
    readMinutes: 17,
    notes: [],
    introduction:
      'A blazing sparkler shoots sparks at 1,000 °C that barely sting your skin, yet a bath of warm 60 °C water burns painfully! That startling contrast separates TEMPERATURE (average particle speed) from HEAT (total internal thermal energy).',
    definitions: [
      {term: 'Heat Energy', meaning: 'Total internal thermal energy transferred spontaneously from a hotter body to a colder body due to temperature difference (SI unit: joule, J).'},
      {term: 'Temperature', meaning: 'Measure of the degree of hotness or coldness—proportional to average kinetic energy of particles (SI unit: kelvin, K).'},
      {term: 'Lower & Upper Fixed Points', meaning: 'Melting point of pure ice at 1 atm (0 °C / 273 K) and boiling point of pure water at 1 atm (100 °C / 373 K).'},
      {term: 'Thermometric Property', meaning: 'Any physical property changing steadily with temperature (e.g., mercury volume, gas pressure, wire electrical resistance, EMF).'},
      {term: 'Absolute Zero (0 K)', meaning: 'Lowest theoretical temperature (−273 °C) where molecular thermal motion reaches its absolute minimum.'},
      {term: 'Clinical Thermometer', meaning: 'Narrow-range mercury/digital body thermometer (35 °C–42 °C) with a tiny constriction bend keeping the reading steady after removal.'},
    ],
    formulas: [
      {label: 'Celsius ↔ Kelvin', expression: 'T (K) = θ (°C) + 273', notes: 'ΔT in K equals Δθ in °C!'},
      {label: 'Celsius ↔ Fahrenheit', expression: '°F = (9/5)°C + 32', notes: 'Reverse: °C = (5/9)(°F − 32).'},
      {label: 'Unmarked Thermometer Ratio', expression: 'θ / 100 = (L_θ − L₀) / (L₁₀₀ − L₀)', notes: 'L = mercury column length.'},
    ],
    sections: [
      {
        heading: 'Comparing Mercury vs Alcohol Thermometers',
        paragraphs: ['Each liquid shines in specific climates and laboratories:'],
        bullets: [
          'Mercury: high b.p. (357 °C), good conductor (fast reading), shiny & does NOT wet glass—but freezes at −39 °C and is toxic!',
          'Alcohol: very low freezing point (−115 °C, ideal for Arctic/Antarctic weather!), cheap & non-toxic—but boils early at 78 °C, wets glass, needs dye.',
        ],
      },
      {
        heading: 'Why Water Is NEVER Used as a Thermometer Liquid',
        paragraphs: ['Water shows anomalous (irregular) expansion between 0 °C and 4 °C—it CONTRACTS when warmed from 0 °C to 4 °C! It also wets glass, is transparent, freezes at 0 °C, and evaporates easily.'],
      },
    ],
    typesList: [
      {name: 'Liquid-in-Glass', description: 'Volume expansion of Hg or coloured alcohol.', example: 'Lab & clinical thermometers.'},
      {name: 'Resistance / Thermistor', description: 'Electrical resistance shifts with temperature.', example: 'Digital hospital & industrial probes.'},
      {name: 'Thermocouple', description: 'Junction voltage (Seebeck EMF) between two metals.', example: 'Blast furnaces (>1,000 °C), fast response.'},
    ],
    characteristics: [
      'Heat always flows spontaneously from HIGHER temperature to LOWER temperature—never the reverse without work.',
      'A clinical thermometer must NEVER be sterilized in boiling water (100 °C bursts the 42 °C tube!).',
    ],
    advantages: [
      'Standardized Kelvin and Celsius scales let scientists compare thermal measurements globally.',
    ],
    disadvantages: [
      'Broken mercury thermometers release toxic vapour needing careful clean-up.',
    ],
    table: {
      title: 'Mercury vs Alcohol as Thermometric Liquids',
      headers: ['Property', 'Mercury', 'Alcohol'],
      rows: [
        ['Freezing / Boiling Point', '−39 °C / +357 °C', '−115 °C / +78 °C'],
        ['Wets Glass?', 'No (clean convex meniscus)', 'Yes (concave, clings to wall)'],
        ['Visibility', 'Opaque silvery (easy to see)', 'Transparent (must be dyed red)'],
        ['Heat Response', 'Fast (good conductor)', 'Slower (poor conductor)'],
      ],
    },
    diagram: {
      title: 'Clinical Thermometer Key Design Features',
      ascii:
        '   [Bulb]--\\_/~------------------------------------]\n' +
        '    thin   constriction   35°C ... 37°C ... 42°C\n' +
        '    glass  (prevents Hg falling back before reading!)',
      description: 'Thin bulb walls speed up heat conduction while the narrow constriction traps the expanded mercury column until shaken down gently.',
    },
    workedExamples: [
      {
        problem: 'An uncalibrated mercury thermometer reads 4.0 cm in melting ice, 24.0 cm in steam, and 15.0 cm in warm milk. Find the milk’s temperature in °C and K.',
        steps: [
          'Given: L₀ = 4.0 cm, L₁₀₀ = 24.0 cm, L_θ = 15.0 cm.',
          'θ = [(15.0 − 4.0) ÷ (24.0 − 4.0)] × 100 = (11.0 ÷ 20.0) × 100 = 55.0 °C.',
          'Convert to Kelvin: T = 55 + 273 = 328 K.',
        ],
        answer: '55.0 °C (328 K).',
      },
      {
        problem: 'Convert normal human body temperature (37 °C) to Fahrenheit.',
        steps: [
          '°F = (9/5)(37) + 32 = 66.6 + 32 = 98.6 °F.',
        ],
        answer: '98.6 °F.',
      },
    ],
    keyPoints: [
      'Temperature (K) = average kinetic energy; Heat (J) = total thermal energy transferred.',
      'T(K) = θ(°C) + 273; ΔT(K) = Δθ(°C).',
      'Clinical thermometer range: 35–42 °C with constriction bend.',
      'Water is unsuitable for thermometers (anomalous expansion 0–4 °C, wets glass).',
    ],
    topicSummary:
      'Heat measures energy in transit (J) while temperature measures hotness (K/°C), tracked via thermometric properties calibrated cleanly between pure ice (0 °C) and steam (100 °C) fixed points.',
    practiceQuestions: [
      {question: 'State three differences between heat and temperature.', answer: 'Heat is total thermal energy (J, depends on mass); temperature is degree of hotness (K/°C, independent of mass, sets flow direction).'},
      {question: 'Convert −40 °C to Fahrenheit and 300 K to Celsius.', answer: '−40 °C = (9/5)(−40) + 32 = −40 °F! 300 K = 27 °C.'},
      {question: 'Give two reasons why mercury is preferred over water in lab thermometers.', answer: 'Mercury does not wet glass, is shiny/visible, conducts heat fast, and expands uniformly without anomalous behaviour.'},
      {question: 'What is the purpose of the constriction in a clinical thermometer?', answer: 'It stops the mercury thread from slipping back into the bulb before the doctor reads the patient’s temperature.'},
      {question: 'Why is alcohol preferred over mercury in polar weather stations?', answer: 'Alcohol freezes at −115 °C whereas mercury freezes solid at −39 °C.'},
      {question: 'A thermometer length is 3 cm at 0 °C and 23 cm at 100 °C. What temperature corresponds to 9 cm?', answer: '[(9−3)/(23−3)] × 100 = (6/20) × 100 = 30 °C.'},
    ],
  },
  {
    id: 'ss1-phy-6',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'physics',
    order: 11,
    title: 'Elasticity & Hooke’s Law',
    summary:
      'Hooke’s Law (F = ke), elastic limit & yield point, stress, strain, Young’s modulus (E = stress/strain), and elastic potential energy stored in stretched springs (W = ½Fe = ½ke²).',
    readMinutes: 18,
    notes: [],
    introduction:
      'Pull a guitar string, bounce on a mattress, or load cargo on a car suspension coil—within safe limits, every material stretches proportionally and snaps straight back! Pull past its elastic limit, though, and it stretches permanently until SNAP!',
    definitions: [
      {term: 'Elasticity', meaning: 'Property of a solid material to regain its original size and shape completely once the deforming force is removed.'},
      {term: 'Hooke’s Law', meaning: 'Provided the elastic limit is not exceeded, the extension (e) of an elastic wire or spring is directly proportional to the applied force (F): F = ke.'},
      {term: 'Force Constant (k)', meaning: 'Stiffness of a spring—force needed per unit extension: k = F/e (SI unit: N/m).'},
      {term: 'Elastic Limit', meaning: 'Maximum load a material can bear while still returning completely to its original length upon unloading.'},
      {term: 'Tensile Stress', meaning: 'Applied stretching force per unit cross-sectional area: Stress = F/A (SI unit: N/m² or Pa).'},
      {term: 'Tensile Strain', meaning: 'Ratio of extension to original length: Strain = e/l₀ (dimensionless — no unit!).'},
      {term: 'Young’s Modulus (E)', meaning: 'Ratio of tensile stress to tensile strain within the proportional limit: E = (Fl₀)/(Ae) (SI unit: Pa or N/m²).'},
    ],
    formulas: [
      {label: 'Hooke’s Law', expression: 'F = k × e', notes: 'k = spring constant (N/m); e = l − l₀ (m).'},
      {label: 'Young’s Modulus', expression: 'E = Stress / Strain = (F l₀) / (A e)', notes: 'SI unit: N/m² (Pa).'},
      {label: 'Elastic Potential Energy', expression: 'W = ½ F e = ½ k e²', notes: 'Area under Force–Extension graph!'},
    ],
    sections: [
      {
        heading: 'Reading the Force–Extension Graph for a Metal Wire',
        paragraphs: ['Stretching a copper/steel wire until breakage reveals four key zones:'],
        bullets: [
          'O → P (Proportional region): straight line through origin — Hooke’s law holds strictly; slope = k!',
          'P → E (Elastic limit): returns to zero on unloading but curve bends slightly.',
          'Y (Yield point): sudden permanent plastic stretch even with tiny added force.',
          'B (Breaking point): necking occurs and the wire snaps.',
        ],
      },
      {
        heading: 'Springs in Series vs Parallel',
        paragraphs: ['Connecting identical springs changes stiffness dramatically:'],
        bullets: [
          'Series (end-to-end): stretches MORE easily → softer effective k: 1/k_eff = 1/k₁ + 1/k₂.',
          'Parallel (side-by-side): shares the load → stiffer effective k: k_eff = k₁ + k₂!',
        ],
      },
    ],
    typesList: [
      {name: 'Elastic Deformation', description: 'Temporary; recovers original length.', example: 'Car suspension spring under normal load.'},
      {name: 'Plastic Deformation', description: 'Permanent stretch beyond yield point.', example: 'Bent metal spoon or stretched paperclip.'},
    ],
    characteristics: [
      'Higher Young’s modulus means stiffer material (steel E ≈ 2 × 10¹¹ Pa >> rubber!).',
      'Elastic energy equals the TRIANGLE area under the straight F–e graph (½ × F × e), NOT F × e!',
    ],
    advantages: [
      'Hooke’s law powers accurate spring balances, shock absorbers, catapults, and building bridge cables.',
    ],
    disadvantages: [
      'Overloading springs past their elastic limit permanently ruins calibration.',
    ],
    table: {
      title: 'Stress vs Strain vs Young’s Modulus',
      headers: ['Quantity', 'Formula', 'SI Unit', 'Physical Meaning'],
      rows: [
        ['Spring Constant (k)', 'F / e', 'N/m', 'Stiffness of a specific spring'],
        ['Stress (σ)', 'F / A', 'Pa (N/m²)', 'Internal force per unit area'],
        ['Strain (ε)', 'e / l₀', 'None', 'Fractional stretch'],
        ['Young’s Modulus (E)', 'σ / ε = Fl₀/(Ae)', 'Pa (N/m²)', 'Intrinsic stiffness of material'],
      ],
    },
    diagram: {
      title: 'Typical Force–Extension Curve for a Ductile Wire',
      ascii:
        '   F (N)\n' +
        '    ^            Y___   B (breaks)\n' +
        '    |          /E    \\__\n' +
        '    |        /P\n' +
        '    |      /   (straight: F = ke)\n' +
        '    |    /     Area = ½Fe (stored energy)\n' +
        '    +---/--------------------> e (m)',
      description: 'From O to P the wire obeys Hooke’s law linearly; beyond elastic limit E and yield point Y it undergoes permanent plastic deformation until breaking at B.',
    },
    workedExamples: [
      {
        problem: 'A spring of natural length 20 cm stretches to 25 cm when a 10 N weight is hung from it. Find: (a) spring constant k (in N/m), (b) length when 24 N is hung, (c) energy stored at 24 N.',
        steps: [
          'Extension e₁ = 25 − 20 = 5 cm = 0.05 m.',
          '(a) k = F₁ ÷ e₁ = 10 ÷ 0.05 = 200 N/m.',
          '(b) New extension e₂ = F₂ ÷ k = 24 ÷ 200 = 0.12 m = 12 cm → new length = 20 + 12 = 32 cm.',
          '(c) W = ½ke₂² = ½ × 200 × (0.12)² = 100 × 0.0144 = 1.44 J (check: ½ × 24 × 0.12 = 1.44 J!).',
        ],
        answer: '(a) k = 200 N/m; (b) Total length = 32 cm; (c) Energy = 1.44 J.',
      },
    ],
    keyPoints: [
      'Hooke’s Law: F = ke (only up to elastic limit!).',
      'Always use EXTENSION (e = l − l₀), NOT total stretched length!',
      'Stored elastic energy W = ½Fe = ½ke² (triangle area under graph).',
      'Young’s Modulus E = stress/strain = Fl₀/(Ae) (Pa); strain has NO unit.',
    ],
    topicSummary:
      'Within the elastic limit, materials obey Hooke’s Law (F = ke) and store recoverable energy (½ke²), while stress, strain, and Young’s modulus quantify true intrinsic stiffness across engineering materials.',
    practiceQuestions: [
      {question: 'State Hooke’s Law clearly.', answer: 'Provided the elastic limit is not exceeded, the extension of an elastic body is directly proportional to the applied force.'},
      {question: 'A 15 N load stretches a spring by 3 cm. Find the extension for 40 N.', answer: 'k = 15/0.03 = 500 N/m → e = 40/500 = 0.08 m (8 cm).'},
      {question: 'Find the elastic energy stored in a bowstring stretched 0.4 m by a peak force of 150 N.', answer: 'W = ½ × 150 × 0.4 = 30 J.'},
      {question: 'Calculate the strain and stress on a 2 m wire of area 1×10⁻⁶ m² stretched by 1 mm under 200 N.', answer: 'Strain = 0.001/2 = 5×10⁻⁴; Stress = 200/(1×10⁻⁶) = 2×10⁸ Pa.'},
      {question: 'Distinguish between elastic limit and yield point.', answer: 'Elastic limit is the max load for full recovery; yield point is where sudden permanent plastic stretching starts.'},
      {question: 'Two identical springs of k = 100 N/m are hung in parallel. What is the combined spring constant?', answer: 'k_eff = 100 + 100 = 200 N/m.'},
    ],
  },
  {
    id: 'ss1-physics-t2-s1',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'physics',
    order: 12,
    title: 'Thermal Expansion & Linear Expansivity',
    summary:
      'Molecular cause of thermal expansion, linear expansivity (α), area/superficial expansivity (β = 2α), bimetallic strips, railway/bridge expansion gaps, and thermal stress.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Look closely at a long steel bridge or railway line and you will spot finger-wide rubber/steel gaps every few metres! Without those expansion gaps, tropical afternoon heat lengthens steel rails enough to buckle them violently sideways and derail trains!',
    definitions: [
      {term: 'Thermal Expansion', meaning: 'Increase in size (length, area, or volume) of a substance when heated, caused by particles vibrating more vigorously and pushing farther apart.'},
      {term: 'Linear Expansivity (α)', meaning: 'Fractional increase in length per unit original length per kelvin/°C temperature rise: α = Δl / (l₁ Δθ) (SI unit: K⁻¹ or °C⁻¹).'},
      {term: 'Superficial (Area) Expansivity (β)', meaning: 'Fractional increase in surface area per degree rise: β = ΔA / (A₁ Δθ) = 2α.'},
      {term: 'Bimetallic Strip', meaning: 'Two different metal strips (e.g., brass & iron) riveted tightly together; curves toward the LESS-expanding metal when heated.'},
      {term: 'Thermostat', meaning: 'Automatic temperature switch using a bimetallic strip to cut power when an electric iron, fridge, or oven hits target temperature.'},
    ],
    formulas: [
      {label: 'Linear Expansivity', expression: 'α = (l₂ − l₁) / [l₁ (θ₂ − θ₁)]', notes: 'Unit: K⁻¹ (or °C⁻¹).'},
      {label: 'New Length', expression: 'l₂ = l₁ [1 + α(θ₂ − θ₁)]', notes: 'Use consistent length units.'},
      {label: 'Relation α, β, γ', expression: 'β = 2α,   γ = 3α', notes: 'Area = 2α; Cubic/Volume = 3α.'},
    ],
    sections: [
      {
        heading: 'How a Bimetallic Strip Curves (Classic Exam Rule)',
        paragraphs: ['When heated, brass expands MORE than iron (α_brass > α_iron)! So the longer brass strip curves along the OUTSIDE arch, forcing the strip to bend TOWARD iron. When cooled below room temperature, brass shrinks more and bends the opposite way!'],
      },
      {
        heading: 'Everyday Applications & Problems of Solid Expansion',
        paragraphs: ['Engineers both fight and exploit thermal expansion every day:'],
        bullets: [
          'Expansion problems solved: gaps between railway rails, rollers under bridge ends, sagging overhead power cables (tight in harmattan cold, loose in hot sun!), concrete pavement joints.',
          'Clever uses: electric iron thermostats, fire alarms, riveting glowing red-hot steel bolts onto ships, opening stubborn tight metal jar lids using warm water.',
        ],
      },
    ],
    typesList: [
      {name: 'Linear (1D) Expansion', description: 'Rods, wires, railway tracks.', example: 'Δl = α l₁ Δθ.'},
      {name: 'Superficial (2D) Expansion', description: 'Flat metal plates & sheets.', example: 'β ≈ 2α.'},
      {name: 'Cubic (3D) Expansion', description: 'Blocks, flasks & liquids.', example: 'γ ≈ 3α.'},
    ],
    characteristics: [
      'Gases expand FAR more than liquids, and liquids expand far more than solids for the same Δθ.',
      'A hole cut inside a heated metal sheet gets BIGGER (NOT smaller!)—the whole sheet scales up outward uniformly!',
    ],
    advantages: [
      'Powers maintenance-free thermostats, fire alarms, and shrink-fit iron tyres onto wooden wheels.',
    ],
    disadvantages: [
      'Cracks thick glass tumblers when boiling water pours in unevenly (Pyrex resists this due to ultra-low α!), snaps overhead cables, and buckles tracks.',
    ],
    table: {
      title: 'Typical Linear Expansivity Values (α)',
      headers: ['Solid Material', 'α (×10⁻⁶ K⁻¹)', 'Notable Property'],
      rows: [
        ['Invar (Fe–Ni alloy)', '1', 'Almost zero — precision clocks/tapes'],
        ['Pyrex Glass', '3', 'Resists thermal shock cracking'],
        ['Ordinary Glass', '9', 'Cracks easily under sudden boiling water'],
        ['Iron / Steel', '12', 'Used in reinforced concrete (matches concrete!)'],
        ['Brass', '19', 'Expands more than iron in bimetallic strips'],
        ['Aluminium', '24', 'Large expansion (aircraft/cables)'],
      ],
    },
    diagram: {
      title: 'Bimetallic Strip (Brass + Iron) Heated in a Flame',
      ascii:
        '   Room Temp:  [=== Brass ===]     Heated:      .-------.\n' +
        '               [=== Iron  ===]                /  Brass  \\\n' +
        '                                             (   Iron    )  <- bends toward Iron!\n' +
        '                                              \\         /',
      description: 'Brass has higher linear expansivity than iron, so heating makes brass longer along the outer curve and bends the strip toward iron.',
    },
    workedExamples: [
      {
        problem: 'A steel railway rail is 20.0 m long at 15 °C. Calculate its increase in length and final length at 45 °C. (α_steel = 1.2 × 10⁻⁵ K⁻¹).',
        steps: [
          'Δθ = 45 − 15 = 30 °C (30 K).',
          'Δl = α × l₁ × Δθ = (1.2 × 10⁻⁵) × 20.0 × 30.',
          'Δl = 7.2 × 10⁻³ m = 0.0072 m = 7.2 mm.',
          'Final length l₂ = 20.0 + 0.0072 = 20.0072 m.',
        ],
        answer: 'Increase Δl = 7.2 mm; Final length = 20.0072 m.',
      },
    ],
    keyPoints: [
      'α = Δl / (l₁ Δθ); β = 2α; γ = 3α.',
      'Heated bimetallic strip bends TOWARD the metal with smaller α.',
      'Pyrex resists cracking because its α is very tiny.',
      'Steel and concrete share almost equal α, allowing reinforced concrete bridges!',
    ],
    topicSummary:
      'Heating increases molecular vibration, expanding solids quantitatively according to α, β = 2α, and γ = 3α—explaining railway gaps, thermostats, sagging power lines, and crack-resistant Pyrex glass.',
    practiceQuestions: [
      {question: 'Define linear expansivity and state its SI unit.', answer: 'Fractional increase in length per unit original length per degree temperature rise; unit: K⁻¹ (or °C⁻¹).'},
      {question: 'A brass rod of length 1.5 m extends by 0.9 mm when heated by 30 °C. Calculate α_brass.', answer: 'Δl = 9×10⁻⁴ m → α = (9×10⁻⁴) ÷ (1.5 × 30) = 2.0 × 10⁻⁵ K⁻¹.'},
      {question: 'If α for copper is 1.7×10⁻⁵ K⁻¹, find its superficial (β) and cubic (γ) expansivities.', answer: 'β = 3.4 × 10⁻⁵ K⁻¹; γ = 5.1 × 10⁻⁵ K⁻¹.'},
      {question: 'Why are steel bars safe to embed inside concrete slabs despite tropical temperature swings?', answer: 'Steel and concrete have nearly identical linear expansivities, so they expand and contract together without cracking.'},
      {question: 'Which way does an iron–aluminium bimetallic strip bend when heated strongly? (α_Al > α_Fe).', answer: 'Toward iron (aluminium stays on the longer outside curve).'},
      {question: 'Explain why Pyrex glass rarely cracks when boiling water is poured inside it.', answer: 'Pyrex has a very low linear expansivity, minimizing differential stress between hot inner and cool outer glass walls.'},
    ],
  },
];
