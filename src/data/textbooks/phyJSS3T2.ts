import type {LessonTopic} from '../../types';

export const PHY_JSS3_T2_TOPICS: LessonTopic[] = [
  {
    id: 'jss3-physics-t2-s1',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'physics',
    order: 1,
    title: 'Specific Heat Capacity Intro',
    summary:
      'Learn why water heats slower than metals, apply Q = mcΔθ, and solve heat-loss/gain mixture problems using energy conservation.',
    readMinutes: 11,
    notes: [
      'Specific heat capacity (c) is the heat needed to raise 1 kg of a substance by 1 °C (or 1 K).',
      'Formula: Q = m × c × Δθ, where Q is heat energy in joules (J).',
      'Water has a very high c (4,200 J/kg·°C), ideal for car radiators and coastal climate moderation.',
      'Heat lost by hot body = Heat gained by cold body (neglecting losses to air).',
    ],
    introduction:
      'On a hot afternoon in Lagos or Kano, metal car roofs burn your fingers while swimming-pool water stays pleasantly cool. Both received the same sunshine! The difference is specific heat capacity—water absorbs far more heat energy per kilogram for every degree rise in temperature.',
    definitions: [
      {term: 'Heat capacity (C)', meaning: 'Heat required to raise the temperature of an entire object by 1 °C (J/°C).'},
      {term: 'Specific heat capacity (c)', meaning: 'Heat required to raise 1 kg of a substance by 1 °C (J/kg·°C).'},
      {term: 'Temperature change (Δθ)', meaning: 'Difference between final and initial temperatures (θ₂ − θ₁).'},
      {term: 'Calorimeter', meaning: 'Insulated vessel (usually lagged copper/aluminium) used to measure heat transfers accurately.'},
    ],
    formulas: [
      {label: 'Heat energy gained/lost', expression: 'Q = m × c × Δθ', notes: 'Q in J, m in kg, c in J/kg·°C, Δθ in °C.'},
      {label: 'Heat capacity link', expression: 'C = m × c', notes: 'So Q = C × Δθ.'},
      {label: 'Method of mixtures', expression: 'm₁c₁(θ_hot − θ_f) = m₂c₂(θ_f − θ_cold)', notes: 'Conservation of thermal energy.'},
    ],
    sections: [
      {
        heading: 'Why Water’s High Specific Heat Capacity Matters',
        paragraphs: [
          'Water has c = 4,200 J/kg·°C—nearly 10× higher than iron (460 J/kg·°C) and 30× higher than mercury. It acts as an extraordinary thermal sponge.',
        ],
        bullets: [
          'Car radiators pump water through engines to absorb huge waste heat without boiling instantly.',
          'Coastal cities (Lagos, Port Harcourt) have milder day–night temperature swings than inland areas (Sokoto, Maiduguri).',
          'Hot-water bottles stay warm much longer than a heated iron bar of equal mass.',
        ],
      },
      {
        heading: 'Electric Kettle Heating Calculations',
        paragraphs: [
          'When an electric immersion heater warms water for time t, electrical energy supplied (P × t) equals thermal energy gained (mcΔθ), assuming no heat escapes to the surroundings.',
        ],
        bullets: [
          'Always lag calorimeters with cotton wool and cover with a lid to reduce conduction, convection, and evaporation losses.',
          'Stir gently before recording final equilibrium temperature.',
        ],
      },
    ],
    typesList: [
      {name: 'High c Material', description: 'Heats up and cools down slowly; stores lots of heat.', example: 'Water (4,200 J/kg·°C)'},
      {name: 'Low c Material', description: 'Heats up and cools down very rapidly.', example: 'Copper (390 J/kg·°C), aluminium (900 J/kg·°C)'},
    ],
    characteristics: [
      'Q depends on three factors: mass (m), material (c), and temperature jump (Δθ).',
      'Equal energy warms low-c metals far hotter than equal-mass water.',
      'Δθ has the exact same numeric value in °C and in Kelvin (K).',
      'Units must match: convert grams to kg (÷ 1,000) before using c in J/kg·°C.',
    ],
    advantages: [
      'Water makes cheap, safe, high-capacity coolant for engines and power stations.',
      'Method of mixtures determines c cleanly using simple school equipment.',
    ],
    disadvantages: [
      'Cooking pots of water take substantial fuel/electricity to boil.',
      'Real experiments always lose a little heat to air, slightly skewing measured c upward.',
    ],
    table: {
      title: 'Specific Heat Capacities of Common Substances',
      headers: ['Substance', 'c (J/kg·°C)', 'Heating Speed'],
      rows: [
        ['Water', '4,200', 'Very slow'],
        ['Ice', '2,100', 'Moderate'],
        ['Aluminium', '900', 'Fast (cooking pots)'],
        ['Iron / Steel', '460', 'Very fast'],
        ['Copper', '390', 'Extremely fast'],
      ],
    },
    diagram: {
      title: 'Insulated Calorimeter Setup',
      ascii:
        '      [Thermometer]   [Stirrer]\n' +
        '            |             |\n' +
        '       +----+-------------+----+\n' +
        '       |  Lid (stops vapor)    |\n' +
        '       |  +-----------------+  |\n' +
        '       |  |  Copper Cup +   |  | <-- Cotton-wool lagging\n' +
        '       |  |     Liquid      |  |     reduces heat loss\n' +
        '       +--+-----------------+--+',
      description:
        'Lagging prevents heat escaping by conduction/radiation, the lid halts evaporation, and gentle stirring keeps the liquid at uniform temperature.',
    },
    workedExamples: [
      {
        problem: 'How much heat energy is needed to warm 2 kg of water from 25 °C to 75 °C? (c = 4,200 J/kg·°C)',
        steps: [
          'Δθ = 75 − 25 = 50 °C.',
          'Q = mcΔθ = 2 × 4,200 × 50.',
          'Q = 420,000 J = 420 kJ.',
        ],
        answer: '420,000 J (420 kJ).',
      },
      {
        problem: 'A 1,000 W kettle heats 0.5 kg of water from 20 °C to 100 °C. Estimate the minimum time taken (c = 4,200 J/kg·°C).',
        steps: [
          'Q = 0.5 × 4,200 × (100 − 20) = 2,100 × 80 = 168,000 J.',
          'Time t = Q / P = 168,000 ÷ 1,000 = 168 s.',
        ],
        answer: '168 s (2 minutes 48 seconds).',
      },
      {
        problem: 'A 500 g copper block (c = 390 J/kg·°C) gains 3,900 J. Find its temperature rise.',
        steps: [
          'Convert mass: m = 500 g = 0.5 kg.',
          'Δθ = Q / (mc) = 3,900 ÷ (0.5 × 390) = 3,900 ÷ 195 = 20 °C.',
        ],
        answer: '20 °C.',
      },
    ],
    keyPoints: [
      'Q = mcΔθ links energy, mass, material, and temperature change.',
      'Convert grams to kg before using J/kg·°C.',
      'Water’s high c (4,200) cools car engines and moderates sea breezes.',
      'Copper heats quickly due to low c (390).',
      'Lagging and lids minimise heat loss in calorimeter experiments.',
    ],
    topicSummary:
      'Specific heat capacity (c) measures how much heat raises 1 kg of a substance by 1 °C. Using Q = mcΔθ and energy conservation explains car engine cooling, coastal climates, and electric kettle heating times.',
    practiceQuestions: [
      {question: '1. Define specific heat capacity and give its SI unit.', answer: 'The heat required to raise 1 kg of a substance by 1 °C (or 1 K); SI unit is J/kg·°C (or J/kg·K).'},
      {question: '2. Why is water used in car cooling radiators?', answer: 'It has a very high specific heat capacity (4,200 J/kg·°C), so it absorbs large amounts of engine heat with a modest temperature rise.'},
      {question: '3. Calculate Q needed to heat 3 kg of aluminium (c = 900 J/kg·°C) by 10 °C.', answer: 'Q = 3 × 900 × 10 = 27,000 J (27 kJ).'},
      {question: '4. What is the heat capacity of 2 kg of water?', answer: 'C = m × c = 2 × 4,200 = 8,400 J/°C.'},
      {question: '5. State two precautions in a calorimeter experiment.', answer: 'Lag the container with cotton wool/insulation and cover it with a lid while stirring gently.'},
      {question: '6. Equal heat enters 1 kg of water and 1 kg of iron. Which gets hotter?', answer: 'Iron, because its specific heat capacity (460) is much smaller than water’s (4,200).'},
    ],
  },
  {
    id: 'jss3-physics-t2-s2',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'physics',
    order: 2,
    title: 'Latent Heat & Cooling Effects',
    summary:
      'Discover hidden heat absorbed during melting and boiling at constant temperature, Q = mL, and why evaporation cools skin and clay pots.',
    readMinutes: 10,
    notes: [
      'Latent heat changes the state of a substance WITHOUT changing its temperature.',
      'Formula: Q = m × L (Lf for fusion/melting; Lv for vaporisation/boiling).',
      'Energy goes into breaking intermolecular attractions, not raising kinetic energy.',
      'Evaporation causes cooling because the fastest molecules escape, leaving slower cooler ones behind.',
    ],
    introduction:
      'Watch a pot of water on a stove: its temperature climbs to 100 °C and then STOPS rising even though the burner keeps roaring! Where does that extra energy go? It disappears into "hidden" (latent) heat to break molecules free into steam—the same physics that makes sweating cool your body on a humid day.',
    definitions: [
      {term: 'Latent heat', meaning: 'Heat energy absorbed or released during a change of state at constant temperature.'},
      {term: 'Specific latent heat of fusion (Lf)', meaning: 'Heat needed to melt 1 kg of solid into liquid without temperature change (ice ≈ 3.36 × 10⁵ J/kg).'},
      {term: 'Specific latent heat of vaporisation (Lv)', meaning: 'Heat needed to turn 1 kg of liquid into gas without temperature change (water ≈ 2.26 × 10⁶ J/kg).'},
      {term: 'Evaporation', meaning: 'Slow escape of high-energy surface molecules into vapour at ANY temperature below boiling.'},
    ],
    formulas: [
      {label: 'Latent heat energy', expression: 'Q = m × L', notes: 'Q in J, m in kg, L in J/kg.'},
      {label: 'Total heat (melt + warm)', expression: 'Q_total = mLf + mcΔθ', notes: 'Add each flat and sloped stage separately.'},
    ],
    sections: [
      {
        heading: 'Heating Curve Plateaus',
        paragraphs: [
          'On a temperature–time graph as ice warms into steam, sloped sections represent warming (kinetic energy increases, Q = mcΔθ), while flat horizontal plateaus represent melting (0 °C) and boiling (100 °C) where temperature pauses because energy breaks intermolecular bonds (Q = mL).',
        ],
        bullets: [
          'Steam burns are far worse than boiling-water burns at 100 °C because condensing steam releases huge latent heat (2.26 MJ/kg) onto skin.',
          'Lv of water is nearly 7× larger than Lf because turning liquid to gas separates molecules completely.',
        ],
      },
      {
        heading: 'Evaporation and Cooling in Everyday Life',
        paragraphs: [
          'Only the fastest-moving molecules near a liquid surface have enough energy to escape into air. When they leave, the average kinetic energy—and therefore temperature—of the remaining liquid drops.',
        ],
        bullets: [
          'Sweating cools human skin; rubbing spirit on skin feels icy because it evaporates fast.',
          'Traditional Nigerian clay water pots keep drinking water cool by gentle seepage and evaporation through porous walls.',
          'Factors speeding evaporation: higher temperature, wind/draught, larger surface area, lower humidity.',
        ],
      },
    ],
    typesList: [
      {name: 'Fusion (Melting/Freezing)', description: 'Solid ↔ Liquid at melting point (0 °C for pure ice).', example: 'Ice melting in drinks'},
      {name: 'Vaporisation (Boiling)', description: 'Liquid → Gas throughout the liquid at boiling point.', example: 'Kettle boiling at 100 °C'},
      {name: 'Evaporation', description: 'Surface-only escape at any temperature.', example: 'Wet clothes drying on a sunny windy line'},
    ],
    characteristics: [
      'Temperature stays strictly constant during a pure substance’s state change.',
      'Boiling happens throughout the liquid with bubbles; evaporation happens only at the surface.',
      'Increasing external pressure raises water’s boiling point (pressure cookers cook faster).',
      'Adding salt lowers ice’s melting point and slightly raises water’s boiling point.',
    ],
    advantages: [
      'Sweating and clay pots provide natural cooling without electricity.',
      'Refrigerators and AC units pump heat away using volatile refrigerant evaporation.',
    ],
    disadvantages: [
      'Steam at 100 °C causes severe deep burns due to massive latent heat release.',
      'High humidity slows sweat evaporation, making hot weather feel oppressive.',
    ],
    table: {
      title: 'Evaporation vs Boiling',
      headers: ['Feature', 'Evaporation', 'Boiling'],
      rows: [
        ['Temperature', 'Any temperature', 'Fixed boiling point (e.g. 100 °C)'],
        ['Where it occurs', 'Surface only', 'Throughout entire liquid'],
        ['Bubbles formed?', 'No', 'Yes, vigorous bubbles'],
        ['Cooling effect', 'Cools remaining liquid', 'Temperature stays constant'],
      ],
    },
    diagram: {
      title: 'Heating Curve of Ice → Water → Steam',
      ascii:
        ' Temp (°C)|\n' +
        '     100  |                 /----------  Boiling (Q = mLv)\n' +
        '          |               /   (flat!)\n' +
        '          |             / water warming\n' +
        '       0  |  /---------/ (Q = mcΔθ)\n' +
        '          | / Melting (Q = mLf)\n' +
        '          +--------------------------- Time',
      description:
        'Sloped regions raise molecular speed (temperature rises); horizontal plateaus absorb latent heat to weaken or break intermolecular bonds at fixed temperature.',
    },
    workedExamples: [
      {
        problem: 'Calculate the heat needed to melt 2 kg of ice at 0 °C into water at 0 °C. (Lf = 336,000 J/kg)',
        steps: [
          'Use Q = m × Lf.',
          'Q = 2 × 336,000 = 672,000 J (672 kJ).',
        ],
        answer: '672,000 J (672 kJ).',
      },
      {
        problem: 'How much heat turns 0.5 kg of boiling water at 100 °C completely into steam? (Lv = 2,260,000 J/kg)',
        steps: [
          'Use Q = m × Lv.',
          'Q = 0.5 × 2,260,000 = 1,130,000 J (1.13 MJ).',
        ],
        answer: '1,130,000 J (1.13 MJ).',
      },
      {
        problem: 'Why does a wound dabbed with methylated spirit feel very cold?',
        steps: [
          'Spirit is volatile and evaporates rapidly at skin temperature.',
          'Fastest spirit molecules absorb latent heat from your skin to escape as vapour.',
          'Loss of thermal energy makes the skin feel cool.',
        ],
        answer: 'Rapid evaporation draws latent heat away from the skin.',
      },
    ],
    keyPoints: [
      'Q = mL applies when state changes at constant temperature.',
      'Steam burns more severely than 100 °C water because of Lv.',
      'Evaporation causes cooling at any temperature below boiling.',
      'Porous clay pots cool water by continuous evaporation.',
      'Wind, heat, low humidity, and wide surface speed up evaporation.',
    ],
    topicSummary:
      'Latent heat changes matter’s state at fixed temperature by breaking intermolecular bonds (Q = mL). Evaporation selectively removes high-energy surface molecules, producing natural cooling in sweat, drying clothes, clay pots, and refrigerators.',
    practiceQuestions: [
      {question: '1. Why does temperature stay constant while pure ice melts?', answer: 'Incoming heat energy is used as latent heat to break rigid ice bonds rather than speeding up molecules.'},
      {question: '2. Calculate the heat required to vaporise 0.2 kg of water at 100 °C (Lv = 2.26 × 10⁶ J/kg).', answer: 'Q = 0.2 × 2,260,000 = 452,000 J (452 kJ).'},
      {question: '3. Give two differences between evaporation and boiling.', answer: 'Evaporation occurs only at the surface at any temperature without bubbles; boiling happens throughout the liquid at a fixed boiling point with bubbles.'},
      {question: '4. Explain why wet laundry dries fastest on a windy sunny afternoon.', answer: 'Sunlight supplies energy to molecules, and wind blows away humid vapour so faster evaporation continues.'},
      {question: '5. Why is a steam burn more dangerous than a boiling water burn?', answer: 'Steam releases massive extra latent heat of vaporisation when condensing onto cooler skin.'},
      {question: '6. State how a traditional clay pot keeps drinking water cool.', answer: 'Water seeps through microscopic clay pores and evaporates outside, absorbing latent heat from the water inside.'},
    ],
  },
  {
    id: 'jss3-physics-t2-s3',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'physics',
    order: 3,
    title: 'Reflection at Curved Mirrors',
    summary:
      'Distinguish concave and convex mirrors, locate principal focus and focal length (f = r/2), and apply mirror images to everyday tools.',
    readMinutes: 10,
    notes: [
      'Concave mirrors curve inward and converge parallel light rays to a real focus.',
      'Convex mirrors bulge outward and diverge parallel light rays from a virtual focus.',
      'Focal length f = r / 2, where r is the radius of curvature.',
      'Concave mirrors form magnified upright images close up (makeup/shaving); convex mirrors give wide upright views (car side mirrors).',
    ],
    introduction:
      'Stand before a shiny metal spoon: one side shows you shrunk and right-side up; flip it over and you appear upside down! Curved mirrors harness those exact shapes inside car headlights, dentist tools, supermarket security domes, and rear-view mirrors.',
    definitions: [
      {term: 'Concave (converging) mirror', meaning: 'A spherical mirror whose reflecting surface curves inward like a cave.'},
      {term: 'Convex (diverging) mirror', meaning: 'A spherical mirror whose reflecting surface bulges outward.'},
      {term: 'Principal focus (F)', meaning: 'Point on the principal axis where parallel rays meet (real) or appear to diverge from (virtual).'},
      {term: 'Focal length (f)', meaning: 'Distance from the mirror pole (P) to the principal focus (F); f = r / 2.'},
    ],
    formulas: [
      {label: 'Focal length relation', expression: 'f = r / 2', notes: 'r = radius of curvature.'},
      {label: 'Mirror formula', expression: '1/f = 1/u + 1/v', notes: 'u = object distance, v = image distance (Real-Is-Positive sign rule).'},
      {label: 'Linear magnification', expression: 'm = v / u = h_image / h_object', notes: 'm > 1 magnified; m < 1 diminished.'},
    ],
    sections: [
      {
        heading: 'Three Key Ray Rules',
        paragraphs: [
          'Any two of these three rays pinpoint an image neatly on a ray diagram.',
        ],
        bullets: [
          'Ray 1: Parallel to principal axis → reflects through F (concave) or appears to come from F (convex).',
          'Ray 2: Aimed through centre of curvature C → reflects straight back along its own path.',
          'Ray 3: Aimed at pole P → reflects symmetrically at equal angles below/above the axis.',
        ],
      },
      {
        heading: 'Practical Uses in Everyday Life',
        paragraphs: [
          'Choosing concave vs convex depends strictly on whether you need focused magnification or a wide panoramic safety view.',
        ],
        bullets: [
          'Concave: shaving/makeup mirrors (object inside F gives magnified erect view), dentist mirrors, torch/car headlight reflectors, solar cookers.',
          'Convex: vehicle side/rear-view mirrors, shop security mirrors, blind-corner road mirrors (always erect, diminished, wide field of view).',
        ],
      },
    ],
    typesList: [
      {name: 'Concave Mirror', description: 'Converging mirror forming real inverted images (or virtual magnified close up).', example: 'Headlight reflector, dentist mirror'},
      {name: 'Convex Mirror', description: 'Diverging mirror ALWAYS forming virtual, upright, diminished images.', example: 'Car wing mirror, shop security dome'},
    ],
    characteristics: [
      'Both curved mirrors obey the laws of reflection at every point on their surface.',
      'Real images can be projected onto a screen; virtual images cannot.',
      'Convex mirrors offer a wider field of view than flat plane mirrors of the same size.',
      'Focal length equals exactly half the radius of curvature.',
    ],
    advantages: [
      'Convex mirrors reduce dangerous blind spots for drivers.',
      'Concave parabolic reflectors concentrate weak sunlight to cook food cleanly.',
    ],
    disadvantages: [
      'Convex mirrors make approaching cars look farther away than they really are.',
      'Wide spherical mirrors suffer slight blur (spherical aberration) at outer edges.',
    ],
    table: {
      title: 'Concave vs Convex Mirrors',
      headers: ['Feature', 'Concave Mirror', 'Convex Mirror'],
      rows: [
        ['Curve shape', 'Curves inward', 'Bulges outward'],
        ['Effect on parallel rays', 'Converges rays to real F', 'Diverges rays from virtual F'],
        ['Image types', 'Real & inverted (or virtual & magnified inside F)', 'Always virtual, upright, diminished'],
        ['Main uses', 'Shaving, headlights, dentist, solar cooker', 'Car side mirror, road corners, security'],
      ],
    },
    diagram: {
      title: 'Parallel Rays Hitting Curved Mirrors',
      ascii:
        '  Concave (converging)          Convex (diverging)\n' +
        '  =====>  \\                     =====>   /-->\n' +
        '     ----F-)                    -----   | F (virtual)\n' +
        '  =====>  /                     =====>   \\-->',
      description:
        'Concave mirrors bring parallel light together at a real focus F in front; convex mirrors spread light out as if coming from a virtual focus behind.',
    },
    workedExamples: [
      {
        problem: 'A concave mirror has a radius of curvature of 24 cm. What is its focal length?',
        steps: [
          'Use f = r / 2 = 24 / 2 = 12 cm.',
        ],
        answer: '12 cm.',
      },
      {
        problem: 'An object sits 30 cm in front of a concave mirror of focal length 10 cm. Find the image distance and nature.',
        steps: [
          'Use 1/f = 1/u + 1/v → 1/10 = 1/30 + 1/v.',
          '1/v = 1/10 − 1/30 = (3 − 1)/30 = 2/30 = 1/15.',
          'v = +15 cm (positive = real, inverted).',
          'Magnification m = 15/30 = 0.5 (diminished).',
        ],
        answer: 'v = 15 cm in front of mirror; real, inverted, and diminished.',
      },
      {
        problem: 'Why do car side mirrors use convex mirrors instead of plane mirrors?',
        steps: [
          'Convex mirrors curve outward and reflect rays from a much wider angle.',
          'They always produce an upright diminished image with far fewer blind spots.',
        ],
        answer: 'They provide a much wider field of view and always give an upright image.',
      },
    ],
    keyPoints: [
      'f = r / 2 for both concave and convex mirrors.',
      'Concave mirrors converge; convex mirrors diverge.',
      'Convex mirrors ALWAYS give virtual, erect, diminished images.',
      'Object inside F of a concave mirror gives a magnified upright virtual image.',
      'Use mirror formula 1/f = 1/u + 1/v carefully with sign conventions.',
    ],
    topicSummary:
      'Curved mirrors obey reflection laws while reshaping light beams. Concave mirrors converge light for headlights, shaving, and solar cookers; convex mirrors diverge light to create wide-angle upright safety views for drivers and shops.',
    practiceQuestions: [
      {question: '1. Find the focal length of a mirror whose radius of curvature is 18 cm.', answer: 'f = 18 / 2 = 9 cm.'},
      {question: '2. State three properties of any image formed by a convex mirror.', answer: 'Virtual, upright (erect), and diminished.'},
      {question: '3. Where must you hold your face before a concave mirror to see an upright magnified view?', answer: 'Closer than its principal focus (between pole P and focus F).'},
      {question: '4. Give two uses of concave mirrors.', answer: 'Car headlight reflectors, shaving/makeup mirrors, dentist mirrors, or solar cookers.'},
      {question: '5. Distinguish a real image from a virtual image.', answer: 'A real image forms where rays actually meet and can be caught on a screen; a virtual image cannot be caught on a screen.'},
      {question: '6. An object is 20 cm from a concave mirror (f = 10 cm). Find image distance v.', answer: '1/v = 1/10 − 1/20 = 1/20 → v = 20 cm (real, inverted, same size).'},
    ],
  },
  {
    id: 'jss3-physics-t2-s4',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'physics',
    order: 4,
    title: 'Refraction, Snell’s Law & TIR Intro',
    summary:
      'Understand why light bends across glass and water, calculate refractive index using Snell’s Law, and explore total internal reflection in optical fibres.',
    readMinutes: 11,
    notes: [
      'Refraction is the bending of light when it travels from one transparent medium to another of different speed.',
      'Entering a denser medium (air → glass), light slows down and bends TOWARD the normal.',
      'Snell’s Law: refractive index n = sin i / sin r.',
      'Total Internal Reflection (TIR) happens when light moves denser → rarer at an angle greater than critical angle c.',
    ],
    introduction:
      'Dip a straight pencil into a clear cup of water and it appears broken. Look at the floor of a clear pool and it looks shallower than it really is. Both illusions come from refraction—light changing speed and bending across boundaries—and its remarkable cousin, total internal reflection, drives modern high-speed fibre-optic internet.',
    definitions: [
      {term: 'Refraction', meaning: 'Bending of a light ray as it passes obliquely between two media with different optical densities.'},
      {term: 'Refractive index (n)', meaning: 'Ratio of light speed in vacuum/air to its speed in the medium (n = sin i / sin r).'},
      {term: 'Critical angle (c)', meaning: 'Angle of incidence in the denser medium that gives a 90° angle of refraction along the boundary.'},
      {term: 'Total Internal Reflection (TIR)', meaning: 'Complete reflection of light back inside a denser medium when angle of incidence exceeds the critical angle.'},
    ],
    formulas: [
      {label: 'Snell’s Law', expression: 'n = sin i / sin r', notes: 'Angles i and r are ALWAYS measured from the normal line.'},
      {label: 'Depth formula', expression: 'n = Real depth / Apparent depth', notes: 'Water (n ≈ 1.33) makes pools look 3/4 as deep.'},
      {label: 'Critical angle link', expression: 'sin c = 1 / n', notes: 'Glass (n ≈ 1.5) has c ≈ 42°.'},
    ],
    sections: [
      {
        heading: 'Rules of Bending',
        paragraphs: [
          'Think of a car rolling obliquely from smooth tarmac (air) onto thick mud (glass): the first tyre slows down, slewing the car toward the normal.',
        ],
        bullets: [
          'Less dense → denser (air → glass/water): bends TOWARD normal (r < i).',
          'Denser → less dense (glass/water → air): bends AWAY from normal (r > i).',
          'Ray hitting straight along the normal (i = 0°): passes straight through unbent.',
        ],
      },
      {
        heading: 'Two Conditions for Total Internal Reflection (TIR)',
        paragraphs: [
          'When light escapes from glass into air, refraction cannot bend beyond 90°. Past the critical angle (~42° for glass), the boundary turns into a flawless 100% mirror.',
        ],
        bullets: [
          'Condition 1: Light must travel from an optically DENSER medium to a LESS DENSE medium (glass → air).',
          'Condition 2: Angle of incidence i MUST exceed the critical angle c (i > c).',
          'Applications: fibre-optic broadband cables, hospital endoscopes, binoculars/periscope prisms, sparkling diamonds, road mirages.',
        ],
      },
    ],
    typesList: [
      {name: 'Normal Refraction', description: 'Bends light entering/leaving water or glass.', example: 'Apparent bent stick in a bucket'},
      {name: 'Total Internal Reflection', description: '100% trapping of light inside glass or diamond.', example: 'Internet optical fibres'},
      {name: 'Mirage', description: 'Hot road air bends sky light upward like water.', example: 'Shimmering puddles on sunny highways'},
    ],
    characteristics: [
      'Refraction changes speed and wavelength, but frequency stays constant.',
      'Typical refractive indices: air ≈ 1.0, water ≈ 1.33, crown glass ≈ 1.50, diamond ≈ 2.42.',
      'Diamond sparkles brilliantly because its tiny critical angle (~24°) traps light repeatedly.',
      'Optical fibres lose far less signal over long distances than copper wires.',
    ],
    advantages: [
      'Fibre optics deliver ultra-fast internet, cable TV, and phone calls across oceans.',
      'Medical endoscopes let doctors view organs without major surgery.',
    ],
    disadvantages: [
      'Refraction causes spear-fishers to misjudge fish position unless aiming slightly lower.',
      'Broken fibre cables require precision fusion tools to repair.',
    ],
    table: {
      title: 'Refraction vs Total Internal Reflection',
      headers: ['Feature', 'Refraction', 'Total Internal Reflection (TIR)'],
      rows: [
        ['Light direction', 'Either rarer→denser or denser→rarer', 'Strictly denser→rarer ONLY'],
        ['Angle requirement', 'Any angle (0° < i < c)', 'Angle of incidence > critical angle (i > c)'],
        ['Light leaves boundary?', 'Yes, bends into second medium', 'No, 100% reflects back inside'],
        ['Example', 'Shallow pool illusion', 'Optical fibre cable, prism periscope'],
      ],
    },
    diagram: {
      title: 'Light Bending and TIR Inside Glass → Air',
      ascii:
        '       (i < c)                    (i = c)               (i > c: TIR)\n' +
        '  Air    /  (refracts out)     Air ------->         Air  (no ray out!)\n' +
        '  ------+-----                -----+--------       ------+-----\n' +
        '  Glass /                     Glass /              Glass /\\\n' +
        '       (ray)                       (ray)                /  \\ (100% reflected)',
      description:
        'As incidence angle inside glass increases past the critical angle c, the refracted ray grazes the surface and then reflects completely back inside.',
    },
    workedExamples: [
      {
        problem: 'A ray enters glass from air at i = 30° and refracts at r = 19.5°. Find the refractive index of the glass.',
        steps: [
          'sin 30° = 0.500; sin 19.5° ≈ 0.333.',
          'n = sin i / sin r = 0.500 ÷ 0.333 ≈ 1.50.',
        ],
        answer: 'n = 1.50.',
      },
      {
        problem: 'A swimming pool is actually 2.4 m deep. How deep does it appear from directly above? (n_water = 1.33)',
        steps: [
          'Apparent depth = Real depth ÷ n.',
          'Apparent depth = 2.4 ÷ 1.33 ≈ 1.8 m.',
        ],
        answer: 'Approximately 1.8 m.',
      },
      {
        problem: 'Find the critical angle of a glass block with refractive index n = 1.5.',
        steps: [
          'sin c = 1 / n = 1 / 1.5 = 0.667.',
          'Inverse sine: c = sin⁻¹(0.667) ≈ 41.8°.',
        ],
        answer: '≈ 41.8° (~42°).',
      },
    ],
    keyPoints: [
      'Air → glass bends toward normal; glass → air bends away.',
      'Angles i and r are measured from the normal, NEVER the surface.',
      'n = sin i / sin r = Real depth / Apparent depth.',
      'TIR needs denser → rarer AND i > c.',
      'Optical fibres and diamond sparkle rely on TIR.',
    ],
    topicSummary:
      'Refraction bends light as speed shifts across transparent media, quantified by Snell’s Law (n = sin i / sin r). When light exits a denser medium beyond the critical angle, total internal reflection traps 100% of the beam—powering optical fibres, endoscopes, and prism binoculars.',
    practiceQuestions: [
      {question: '1. Define refraction of light.', answer: 'The bending of light rays when passing obliquely from one transparent medium to another of different optical density.'},
      {question: '2. Which way does light bend travelling from air into water?', answer: 'Toward the normal, because water is optically denser and slows light down.'},
      {question: '3. State the two conditions needed for Total Internal Reflection.', answer: 'Light must travel from a denser to a less dense medium, and the angle of incidence must exceed the critical angle.'},
      {question: '4. A pool looks 1.5 m deep when n = 1.33. Find its real depth.', answer: 'Real depth = n × Apparent depth = 1.33 × 1.5 ≈ 2.0 m.'},
      {question: '5. Give two real-world uses of TIR.', answer: 'Optical-fibre internet cables, medical endoscopes, or prism periscopes/binoculars.'},
      {question: '6. State Snell’s Law.', answer: 'The ratio of sine of angle of incidence to sine of angle of refraction is constant (n = sin i / sin r) for a given pair of media.'},
    ],
  },
  {
    id: 'jss3-physics-t2-s5',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'physics',
    order: 5,
    title: 'Converging & Diverging Lenses',
    summary:
      'Compare convex and concave lenses, apply the lens formula and power in dioptres, and link lenses to the human eye, spectacles, and cameras.',
    readMinutes: 10,
    notes: [
      'Convex (converging) lenses are thicker in the middle and bring parallel rays to a real focus.',
      'Concave (diverging) lenses are thinner in the middle and spread rays outward from a virtual focus.',
      'Lens formula: 1/f = 1/u + 1/v; Power P = 1 / f(m) in dioptres (D).',
      'Convex lenses correct long-sightedness (hypermetropia); concave lenses correct short-sightedness (myopia).',
    ],
    introduction:
      'Inside every smartphone camera, classroom projector, microscope, magnifying glass, and pair of eyeglasses sits a carefully curved lens. By refracting light twice—entering and leaving glass—lenses bend rays cleanly to focus crisp images onto retinas or digital sensors.',
    definitions: [
      {term: 'Convex (converging) lens', meaning: 'Lens thicker at its centre than its edges; converges parallel light rays.'},
      {term: 'Concave (diverging) lens', meaning: 'Lens thinner at its centre than its edges; diverges parallel light rays.'},
      {term: 'Optical centre (O)', meaning: 'Geometric centre of a thin lens through which light rays pass unbent.'},
      {term: 'Power of a lens (P)', meaning: 'Reciprocal of focal length in metres (P = 1/f), measured in dioptres (D).'},
    ],
    formulas: [
      {label: 'Thin lens formula', expression: '1/f = 1/u + 1/v', notes: 'f > 0 for convex; f < 0 for concave.'},
      {label: 'Magnification', expression: 'm = v / u = h_i / h_o', notes: 'Ratio of image size to object size.'},
      {label: 'Lens power', expression: 'P = 1 / f (metres)', notes: 'SI unit: dioptre (D = m⁻¹).'},
    ],
    sections: [
      {
        heading: 'How Images Form Through Convex Lenses',
        paragraphs: [
          'A convex lens behaves just like a concave mirror: object far away gives a small real inverted image on a camera sensor; object closer than f gives a huge upright virtual magnifying-glass image.',
        ],
        bullets: [
          'Ray through optical centre O goes straight through undeviated.',
          'Parallel ray refracts through principal focus F on the far side.',
          'Concave lens ALWAYS forms an upright, virtual, diminished image.',
        ],
      },
      {
        heading: 'Correcting Human Eye Defects',
        paragraphs: [
          'A healthy eye focuses distant and near objects sharply onto the retina by changing eye-lens curvature (accommodation).',
        ],
        bullets: [
          'Short-sightedness (Myopia): eyeball too long/lens too strong → distant images focus IN FRONT of retina → corrected with CONCAVE (diverging) spectacles.',
          'Long-sightedness (Hypermetropia): eyeball too short/lens too weak → near images focus BEHIND retina → corrected with CONVEX (converging) spectacles.',
        ],
      },
    ],
    typesList: [
      {name: 'Convex (Converging)', description: 'Thicker at middle; bends light inward.', example: 'Camera, projector, magnifying glass, hypermetropia glasses'},
      {name: 'Concave (Diverging)', description: 'Thinner at middle; spreads light outward.', example: 'Door peephole, myopia glasses'},
    ],
    characteristics: [
      'Real lens images form on the opposite side of the lens from the object.',
      'Shorter focal length means a stronger bending lens with larger dioptre power.',
      'Image formed on both the human retina and a camera sensor is real, inverted, and diminished.',
      'The brain flips the inverted retinal image right-side up automatically.',
    ],
    advantages: [
      'Restores clear vision to millions through simple convex or concave glasses.',
      'Enables microscopes (tiny microbes) and telescopes (distant stars).',
    ],
    disadvantages: [
      'Thick glass lenses show slight rainbow colour fringes (chromatic aberration).',
      'Dropped glass lenses scratch or crack easily if unprotected.',
    ],
    table: {
      title: 'Eye Defects and Corrective Lenses',
      headers: ['Defect', 'Can See Clearly', 'Where Image Focuses', 'Corrective Lens'],
      rows: [
        ['Short-sightedness (Myopia)', 'Near objects only', 'In front of retina', 'Concave (diverging)'],
        ['Long-sightedness (Hypermetropia)', 'Distant objects only', 'Behind retina', 'Convex (converging)'],
      ],
    },
    diagram: {
      title: 'Convex vs Concave Lens Ray Action',
      ascii:
        '  Convex (thicker middle)        Concave (thinner middle)\n' +
        '  =====>  ()  \\                  =====>  )(  /-->\n' +
        '  ----->  ()-->F (real)          ----->  )(  (virtual F behind)\n' +
        '  =====>  ()  /                  =====>  )(  \\-->',
      description:
        'Convex lenses pull parallel light to a sharp real focus on the far side; concave lenses spread rays apart from a virtual focus on the incoming side.',
    },
    workedExamples: [
      {
        problem: 'Find the power of a convex lens with focal length 25 cm.',
        steps: [
          'Convert f to metres: 25 cm = 0.25 m.',
          'P = 1 / f = 1 / 0.25 = +4.0 D.',
        ],
        answer: '+4.0 dioptres (+4.0 D).',
      },
      {
        problem: 'An object stands 30 cm from a convex lens of focal length 15 cm. Find v and magnification.',
        steps: [
          '1/v = 1/f − 1/u = 1/15 − 1/30 = (2 − 1)/30 = 1/30.',
          'v = +30 cm (real, inverted, on opposite side).',
          'm = v / u = 30 / 30 = 1 (same size).',
        ],
        answer: 'v = 30 cm; m = 1 (same size, real, inverted).',
      },
      {
        problem: 'A student at the back of class cannot read the chalkboard clearly but reads her textbook fine. Name her defect and lens needed.',
        steps: [
          'Sees near clearly, distant blurry = short-sightedness (myopia).',
          'Light focuses in front of retina, so diverge rays slightly first.',
        ],
        answer: 'Myopia; corrected with a concave (diverging) lens.',
      },
    ],
    keyPoints: [
      'Convex = thicker middle (converges); Concave = thinner middle (diverges).',
      'Always convert focal length to metres before computing P = 1 / f.',
      'Myopia → concave lens; Hypermetropia → convex lens.',
      'Object inside f of a convex lens works as a magnifying glass.',
      'Retinal and camera images are real, inverted, and diminished.',
    ],
    topicSummary:
      'Thin lenses refract light cleanly to form focused images. Convex lenses converge rays for cameras, magnifying glasses, and long-sighted eyes; concave lenses diverge rays for peepholes and short-sighted eyes, with lens power measured in dioptres (1/f).',
    practiceQuestions: [
      {question: '1. Find the power of a convex lens of focal length 50 cm.', answer: 'f = 0.5 m; P = 1 / 0.5 = +2.0 D.'},
      {question: '2. Which lens always produces an upright diminished virtual image?', answer: 'A concave (diverging) lens.'},
      {question: '3. Which eye defect is corrected using a convex lens?', answer: 'Long-sightedness (hypermetropia).'},
      {question: '4. Give two properties of the image formed on a camera sensor.', answer: 'Real, inverted, and diminished.'},
      {question: '5. A ray passes through the optical centre of a thin lens. What happens to it?', answer: 'It passes straight through without bending (undeviated).'},
      {question: '6. An object is 20 cm from a convex lens of f = 10 cm. Where does the image form?', answer: '1/v = 1/10 − 1/20 = 1/20 → v = 20 cm on the opposite side.'},
    ],
  },
  {
    id: 'jss3-physics-t2-s6',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'physics',
    order: 6,
    title: 'Sound Waves, Resonance & Musical Notes',
    summary:
      'Explore longitudinal sound waves, v = fλ, echoes, pitch vs loudness, resonance, and vibrating strings/air columns in Nigerian instruments.',
    readMinutes: 11,
    notes: [
      'Sound is a longitudinal mechanical wave needing a material medium (solid, liquid, or gas) to travel.',
      'Wave equation: v = f × λ (speed in air ≈ 330–340 m/s; faster in liquids and fastest in solids).',
      'Echo distance formula: d = (v × t) / 2 (dividing by 2 for the round trip).',
      'Pitch depends on frequency; loudness depends on amplitude; quality (timbre) depends on waveform.',
    ],
    introduction:
      'Whether listening to talking drums, a church choir, thunder rolling across rainy skies, or sonar mapping ocean depth, you are experiencing vibrating air molecules reaching your eardrums. Understanding frequency, amplitude, echoes, and resonance links physics directly to music and engineering.',
    definitions: [
      {term: 'Longitudinal wave', meaning: 'Wave whose particle vibrations run parallel to wave travel direction (compressions & rarefactions).'},
      {term: 'Frequency (f)', meaning: 'Number of complete vibrations per second, measured in hertz (Hz).'},
      {term: 'Echo', meaning: 'A distinct reflected sound heard after bouncing off a distant wall, cliff, or seabed.'},
      {term: 'Resonance', meaning: 'Large-amplitude vibration occurring when a driving frequency matches an object’s natural frequency.'},
    ],
    formulas: [
      {label: 'Wave speed equation', expression: 'v = f × λ', notes: 'v in m/s, f in Hz, λ (wavelength) in m.'},
      {label: 'Echo / Sonar distance', expression: 'd = (v × t) / 2', notes: 't is total go-and-return time.'},
      {label: 'Period & Frequency', expression: 'T = 1 / f', notes: 'T in seconds (s).'},
    ],
    sections: [
      {
        heading: 'Properties of Musical Notes',
        paragraphs: [
          'Musical sounds have regular, pleasing waveforms, whereas harsh noise has irregular, jagged waveforms.',
        ],
        bullets: [
          'Pitch: high frequency = shrill high note; low frequency = deep bass note.',
          'Loudness: big amplitude = loud sound; small amplitude = soft sound.',
          'Quality (timbre): lets you tell a flute from a guitar playing the exact same note (different overtones).',
          'Human hearing range: 20 Hz to 20,000 Hz (above 20 kHz = ultrasound used in pregnancy scans and sonar).',
        ],
      },
      {
        heading: 'Echoes, Speed & Resonance',
        paragraphs: [
          'Sound travels fastest in solids (~5,000 m/s in steel) because particles sit packed close together, slower in liquids (~1,500 m/s in water), slowest in gases (~340 m/s in air), and NOT at all in a vacuum.',
          'In music, resonance boosts sound richness inside guitar boxes and talking-drum bodies. In engineering, unwanted resonance can shake bridges violently—so soldiers break step marching across bridges.',
        ],
        bullets: [
          'Auditorium walls use soft curtains and acoustic tiles to absorb echoes (reduce reverberation).',
          'Shortening a guitar string or tightening its tension raises its frequency (higher pitch).',
        ],
      },
    ],
    typesList: [
      {name: 'Stringed Instruments', description: 'Vibrate stretched strings (pitch ↑ with shorter/tighter/thinner wire).', example: 'Guitar, violin, kora'},
      {name: 'Wind Instruments', description: 'Vibrate air columns inside pipes.', example: 'Flute, trumpet, talking pipe'},
      {name: 'Percussion Instruments', description: 'Vibrate stretched membranes or solid bars.', example: 'Talking drum (gangan), xylophone'},
    ],
    characteristics: [
      'Sound cannot travel through outer-space vacuum.',
      'Consists of alternating high-pressure compressions and low-pressure rarefactions.',
      'Speed of sound rises slightly with warmer air temperature.',
      'Minimum wall distance to hear a distinct echo is ~17 m in air.',
    ],
    advantages: [
      'Ultrasound scans unborn babies safely without harmful X-rays.',
      'Ships use sonar echoes to measure ocean depth and spot fish schools.',
    ],
    disadvantages: [
      'Excessive loud noise causes permanent hearing damage and stress.',
      'Destructive resonance can damage machinery or poorly damped structures.',
    ],
    table: {
      title: 'Musical Sound Properties',
      headers: ['Characteristic', 'Controlled By', 'High Value Sounds Like'],
      rows: [
        ['Pitch', 'Frequency (f)', 'High, sharp treble note'],
        ['Loudness', 'Amplitude (A)', 'Loud, powerful sound'],
        ['Quality (Timbre)', 'Waveform / overtones', 'Rich distinct instrument tone'],
      ],
    },
    diagram: {
      title: 'Longitudinal Sound Wave',
      ascii:
        '   |||||  |  |  |  |||||  |  |  |  |||||\n' +
        '     C      R        C      R        C\n' +
        '   |<---- λ (wavelength) ---->|  (motion ===>)',
      description:
        'Air molecules oscillate back and forth parallel to wave travel, forming alternating tight compressions (C) and spread-out rarefactions (R).',
    },
    workedExamples: [
      {
        problem: 'A sound wave travels in air at 340 m/s with frequency 680 Hz. Find its wavelength.',
        steps: [
          'Use λ = v / f.',
          'λ = 340 ÷ 680 = 0.5 m.',
        ],
        answer: '0.5 m.',
      },
      {
        problem: 'A boy claps before a cliff and hears the echo 2 seconds later. Find distance to the cliff (v = 340 m/s).',
        steps: [
          'Use d = (v × t) / 2.',
          'd = (340 × 2) / 2 = 340 m.',
        ],
        answer: '340 m.',
      },
      {
        problem: 'Why do you see lightning flash several seconds before hearing thunder?',
        steps: [
          'Light travels at ~3 × 10⁸ m/s (nearly instant).',
          'Sound travels at only ~340 m/s, arriving noticeably later.',
        ],
        answer: 'Light travels almost a million times faster than sound through air.',
      },
    ],
    keyPoints: [
      'Sound is longitudinal and requires a medium (no sound in vacuum).',
      'v = fλ; echo distance uses d = vt / 2.',
      'Pitch = frequency; Loudness = amplitude.',
      'Human hearing spans 20 Hz to 20,000 Hz.',
      'Resonance amplifies vibrations when driving frequency matches natural frequency.',
    ],
    topicSummary:
      'Sound travels as longitudinal waves fastest in solids and not at all in vacuum. Pitch depends on frequency, loudness on amplitude, and echo/sonar calculations divide round-trip distance by two (d = vt/2).',
    practiceQuestions: [
      {question: '1. Why can astronauts not hear each other talk directly in space?', answer: 'Space is a vacuum containing no air particles, and sound requires a material medium to travel.'},
      {question: '2. What is the human audible frequency range?', answer: '20 Hz to 20,000 Hz (20 kHz).'},
      {question: '3. Find the speed of a wave of frequency 200 Hz and wavelength 1.7 m.', answer: 'v = f × λ = 200 × 1.7 = 340 m/s.'},
      {question: '4. A ship sends sonar down and receives an echo in 4 s (v in water = 1,500 m/s). Find sea depth.', answer: 'd = (1,500 × 4) / 2 = 3,000 m (3 km).'},
      {question: '5. How does tightening a guitar string affect the note heard?', answer: 'It increases frequency and raises the pitch.'},
      {question: '6. State one useful application of ultrasound.', answer: 'Medical prenatal scanning or marine sonar depth measurement.'},
    ],
  },
  {
    id: 'jss3-physics-t2-s7',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'physics',
    order: 7,
    title: 'Electromagnetic Spectrum Overview',
    summary:
      'Order all seven electromagnetic wave bands from radio waves to gamma rays, their common speed c, everyday uses, and radiation safety.',
    readMinutes: 10,
    notes: [
      'Electromagnetic (EM) waves are transverse waves that travel through vacuum at c = 3 × 10⁸ m/s.',
      'Order (long λ → short λ / low f → high f): Radio, Micro, Infrared, Visible, UV, X-rays, Gamma rays.',
      'All EM waves obey c = f × λ and carry energy without needing a material medium.',
      'Shorter wavelengths (UV, X-ray, Gamma) carry higher photon energy and pose ionising health risks.',
    ],
    introduction:
      'Every time you tune a radio, reheat food in a microwave, click a TV remote, snap a photo, or get a dental X-ray, you are using invisible cousins of visible light from the exact same family: the electromagnetic spectrum.',
    definitions: [
      {term: 'Electromagnetic wave', meaning: 'A transverse wave of oscillating electric and magnetic fields that travels through vacuum at light speed.'},
      {term: 'Speed of light (c)', meaning: 'Constant speed of all EM waves in vacuum: c ≈ 3.0 × 10⁸ m/s.'},
      {term: 'Visible spectrum', meaning: 'Narrow band human eyes see: Red, Orange, Yellow, Green, Blue, Indigo, Violet (ROYGBIV).'},
      {term: 'Ionising radiation', meaning: 'High-energy UV, X-ray, or gamma radiation strong enough to damage living cells and DNA.'},
    ],
    formulas: [
      {label: 'EM wave equation', expression: 'c = f × λ', notes: 'c = 3 × 10⁸ m/s; as f rises, λ falls.'},
    ],
    sections: [
      {
        heading: 'Memory Order & Everyday Uses',
        paragraphs: [
          'Remember the order from longest wavelength (lowest energy) to shortest wavelength (highest energy): "Rich Men In Vegas Use X-ray Glasses" (Radio, Micro, Infrared, Visible, Ultraviolet, X-ray, Gamma).',
        ],
        bullets: [
          'Radio waves: AM/FM broadcasting, TV, aircraft communication.',
          'Microwaves: mobile phone links, satellite dishes, microwave ovens.',
          'Infrared (IR): TV remotes, night-vision cameras, electric heaters, radiant warmth.',
          'Visible light: human sight, photography, fibre-optic communication.',
          'Ultraviolet (UV): banknote forgery checks, Vitamin D in skin, sterilising water.',
          'X-rays: imaging broken bones, airport security luggage scanners.',
          'Gamma rays: killing cancer cells (radiotherapy), sterilising surgical instruments.',
        ],
      },
      {
        heading: 'Safety Against Harmful High-Energy Bands',
        paragraphs: [
          'As frequency increases from UV to gamma, waves carry more energy and can damage human tissue.',
        ],
        bullets: [
          'Excess UV causes sunburn, skin cancer, and cataracts (wear sunglasses/shade).',
          'X-ray operators stand behind lead shields to limit repeated exposure.',
          'Gamma sources stay locked in thick lead or concrete containers.',
        ],
      },
    ],
    typesList: [
      {name: 'Non-ionising Low-Energy', description: 'Radio, micro, infrared, visible light.', example: 'Broadcasting, phones, sight, warmth'},
      {name: 'High-Energy Ionising', description: 'UV, X-rays, gamma rays.', example: 'Medical imaging, cancer treatment, sterilisation'},
    ],
    characteristics: [
      'All EM waves are transverse (vibrations perpendicular to travel).',
      'All travel at 3 × 10⁸ m/s in vacuum regardless of frequency.',
      'All obey reflection, refraction, and c = fλ.',
      'Red has the longest visible wavelength; violet has the shortest.',
    ],
    advantages: [
      'Enables global wireless communication, Wi-Fi, and satellite navigation.',
      'Allows non-invasive hospital diagnosis (X-rays) and cancer therapy (gamma).',
    ],
    disadvantages: [
      'Excess UV, X-ray, or gamma radiation damages DNA and causes mutations/cancer.',
      'Unshielded microwave leaks can heat body tissues.',
    ],
    table: {
      title: 'The Seven Electromagnetic Spectrum Bands',
      headers: ['Band', 'Relative λ', 'Main Use', 'Main Hazard'],
      rows: [
        ['Radio', 'Longest', 'Radio/TV broadcasts', 'Negligible'],
        ['Microwave', 'Long', 'Phones, ovens, satellites', 'Internal tissue heating (intense)'],
        ['Infrared', 'Medium-long', 'Remotes, heaters, night vision', 'Skin burns'],
        ['Visible', 'Middle', 'Vision, cameras, fibre optics', 'Very bright glare'],
        ['Ultraviolet', 'Short', 'Sterilising, banknote checks', 'Sunburn, eye damage, skin cancer'],
        ['X-rays', 'Very short', 'Bone/luggage imaging', 'Cell mutation / cancer'],
        ['Gamma rays', 'Shortest', 'Radiotherapy, sterilisation', 'Severe DNA damage'],
      ],
    },
    diagram: {
      title: 'Electromagnetic Spectrum Scale',
      ascii:
        '  Long λ / Low f  --------------------------------------> Short λ / High f\n' +
        '  [Radio] [Micro] [Infrared] [ROYGBIV] [UV] [X-ray] [Gamma]\n' +
        '                                      (increasing danger -->)',
      description:
        'Moving left to right, wavelength shrinks, frequency climbs, and energy/penetrating power increases sharply while vacuum speed remains 3 × 10⁸ m/s.',
    },
    workedExamples: [
      {
        problem: 'A Nigerian FM radio station broadcasts at 100 MHz (1.0 × 10⁸ Hz). Find its wavelength (c = 3 × 10⁸ m/s).',
        steps: [
          'λ = c / f = (3 × 10⁸) ÷ (1.0 × 10⁸) = 3.0 m.',
        ],
        answer: '3.0 m.',
      },
      {
        problem: 'Which travels faster in vacuum: radio waves or gamma rays?',
        steps: [
          'All electromagnetic waves share the exact same speed in vacuum.',
        ],
        answer: 'Neither — both travel at the exact same speed: 3 × 10⁸ m/s.',
      },
      {
        problem: 'Why do X-ray technicians stand behind a lead wall when taking chest X-rays?',
        steps: [
          'X-rays carry high energy and are ionising radiation.',
          'Repeated daily exposure harms cells and raises cancer risk.',
          'Dense lead absorbs stray X-rays effectively.',
        ],
        answer: 'Lead blocks harmful ionising X-rays to protect technicians from cumulative radiation damage.',
      },
    ],
    keyPoints: [
      'Order: Radio → Micro → Infrared → Visible → UV → X-ray → Gamma.',
      'All EM waves are transverse and move at 3 × 10⁸ m/s in vacuum.',
      'c = f × λ links frequency and wavelength inversely.',
      'UV, X-rays, and gamma rays pose ionising radiation risks.',
      'Lead shielding blocks X-rays and gamma rays.',
    ],
    topicSummary:
      'The electromagnetic spectrum groups seven transverse wave bands travelling at 3 × 10⁸ m/s in vacuum. Moving from radio waves to gamma rays decreases wavelength while raising frequency, energy, medical usefulness, and radiation-safety precautions.',
    practiceQuestions: [
      {question: '1. List all seven bands of the EM spectrum in order of decreasing wavelength.', answer: 'Radio, Microwave, Infrared, Visible light, Ultraviolet, X-rays, Gamma rays.'},
      {question: '2. State the common speed of all EM waves in a vacuum.', answer: '3.0 × 10⁸ m/s.'},
      {question: '3. Which EM wave is used in TV remote controls?', answer: 'Infrared radiation.'},
      {question: '4. Find the frequency of a microwave of wavelength 0.03 m.', answer: 'f = c/λ = (3 × 10⁸)/0.03 = 1.0 × 10¹⁰ Hz (10 GHz).'},
      {question: '5. Name one medical use of gamma rays.', answer: 'Destroying cancerous tumours (radiotherapy) or sterilising surgical equipment.'},
      {question: '6. State one hazard of overexposure to ultraviolet rays.', answer: 'Sunburn, skin cancer, or eye cataracts.'},
    ],
  },
  {
    id: 'jss3-physics-t2-s8',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'physics',
    order: 8,
    title: 'Ohm’s Law, Series/Parallel & Meters',
    summary:
      'Apply V = IR, compute equivalent resistance in series and parallel circuits, and connect ammeters and voltmeters accurately.',
    readMinutes: 12,
    notes: [
      'Ohm’s Law: Current (I) is directly proportional to potential difference (V) at constant temperature: V = I × R.',
      'Series: same current through all; R_T = R₁ + R₂ + ...',
      'Parallel: same voltage across each branch; 1/R_T = 1/R₁ + 1/R₂ + ...',
      'Ammeter goes IN SERIES (low R); Voltmeter goes IN PARALLEL (high R).',
    ],
    introduction:
      'Every light bulb, phone charger, and ceiling fan in your home obeys clear circuit rules. Connecting bulbs in parallel ensures that if one bulb burns out, the rest stay bright—and understanding Ohm’s Law keeps current flowing safely without melting wires.',
    definitions: [
      {term: 'Ohm’s Law', meaning: 'At constant temperature, current through a metallic conductor is directly proportional to voltage across it.'},
      {term: 'Resistance (R)', meaning: 'Opposition to flow of electric current, measured in ohms (Ω).'},
      {term: 'Series circuit', meaning: 'Single closed path where identical current flows sequentially through every component.'},
      {term: 'Parallel circuit', meaning: 'Multiple branches sharing the same supply voltage across each component.'},
    ],
    formulas: [
      {label: 'Ohm’s Law', expression: 'V = I × R', notes: 'V in volts (V), I in amperes (A), R in ohms (Ω).'},
      {label: 'Series total resistance', expression: 'R_T = R₁ + R₂', notes: 'Total resistance increases.'},
      {label: 'Parallel total resistance', expression: '1/R_T = 1/R₁ + 1/R₂  (or R₁R₂/(R₁+R₂))', notes: 'Total resistance is SMALLER than smallest branch.'},
    ],
    sections: [
      {
        heading: 'How to Connect Ammeters and Voltmeters',
        paragraphs: [
          'Connecting meters wrongly is one of the commonest lab mistakes—and can blow fuses or ruin meters.',
        ],
        bullets: [
          'Ammeter (measures current, A): always wired IN SERIES so current flows through it; built with very low resistance so it does not weaken the circuit.',
          'Voltmeter (measures voltage/p.d., V): always wired IN PARALLEL across a component; built with very high resistance so almost no current leaks through it.',
        ],
      },
      {
        heading: 'Why Homes Use Parallel Wiring',
        paragraphs: [
          'House sockets and ceiling lamps are wired in parallel across the 220–240 V supply so every appliance gets full voltage and runs independently.',
        ],
        bullets: [
          'If one bulb blows in a parallel room circuit, all other lamps keep shining normally.',
          'Adding extra resistors in series dims bulbs because total resistance rises.',
        ],
      },
    ],
    typesList: [
      {name: 'Ohmic Conductor', description: 'Obeys V = IR at fixed temperature (straight V–I graph).', example: 'Constantan wire, fixed resistor'},
      {name: 'Non-ohmic Device', description: 'Resistance shifts with voltage/heat (curved V–I graph).', example: 'Filament bulb, semiconductor diode'},
    ],
    characteristics: [
      'Series: I is same everywhere; V splits across resistors (V_T = V₁ + V₂).',
      'Parallel: V is same across every branch; I splits across branches (I_T = I₁ + I₂).',
      'Longer or thinner wires have HIGHER resistance.',
      'Heating a metallic wire increases its resistance.',
    ],
    advantages: [
      'Parallel circuits allow independent switching of every home appliance.',
      'Resistors limit excess current to protect delicate LEDs and electronics.',
    ],
    disadvantages: [
      'In a series string of lights, one dead bulb breaks the entire circuit.',
      'Overloading parallel power strips draws dangerously high total current.',
    ],
    table: {
      title: 'Series vs Parallel Circuits Summary',
      headers: ['Quantity', 'Series Circuit', 'Parallel Circuit'],
      rows: [
        ['Current (I)', 'Same everywhere', 'Splits across branches'],
        ['Voltage (V)', 'Shared (V_T = V₁ + V₂)', 'Same across each branch'],
        ['Total Resistance', 'R_T = R₁ + R₂ (larger)', '1/R_T = 1/R₁ + 1/R₂ (smaller)'],
        ['If one bulb blows', 'All go off', 'Others stay ON'],
      ],
    },
    diagram: {
      title: 'Correct Ammeter & Voltmeter Placement',
      ascii:
        '       +---[ Battery ]---+---( A )---+---[ Resistor R ]---+\n' +
        '       |                (ammeter in  |                    |\n' +
        '       |                  series)    +------( V )---------+\n' +
        '       +-----------------------------+  (voltmeter parallel)',
      description:
        'Current flows directly through the low-resistance ammeter in series, while the high-resistance voltmeter bridges across the resistor in parallel.',
    },
    workedExamples: [
      {
        problem: 'A 12 V battery pushes current through a 4 Ω resistor. Find the current.',
        steps: [
          'Use I = V / R = 12 / 4 = 3 A.',
        ],
        answer: '3 A.',
      },
      {
        problem: 'Find the total resistance of 6 Ω and 3 Ω resistors connected (a) in series and (b) in parallel.',
        steps: [
          '(a) Series: R_T = 6 + 3 = 9 Ω.',
          '(b) Parallel: R_T = (6 × 3) / (6 + 3) = 18 / 9 = 2 Ω.',
        ],
        answer: '(a) 9 Ω; (b) 2 Ω.',
      },
      {
        problem: 'Using the parallel answer above (2 Ω) across a 12 V battery, find total current drawn.',
        steps: [
          'I_T = V / R_T = 12 / 2 = 6 A (4 A through 3 Ω + 2 A through 6 Ω).',
        ],
        answer: '6 A.',
      },
    ],
    keyPoints: [
      'V = I × R at constant temperature.',
      'Series adds resistances; parallel drops total resistance below the smallest branch.',
      'Ammeter = series (low R); Voltmeter = parallel (high R).',
      'Houses use parallel wiring so appliances receive full voltage independently.',
      'Resistance grows with wire length and decreases with cross-sectional area.',
    ],
    topicSummary:
      'Ohm’s Law (V = IR) connects voltage, current, and resistance. Series circuits share current and sum resistances, while parallel circuits share full supply voltage—making parallel wiring essential for safe independent home appliances.',
    practiceQuestions: [
      {question: '1. State Ohm’s Law.', answer: 'At constant temperature, current through a metallic conductor is directly proportional to the potential difference across its ends.'},
      {question: '2. Calculate the voltage needed to drive 2.5 A through an 8 Ω resistor.', answer: 'V = I × R = 2.5 × 8 = 20 V.'},
      {question: '3. Find the combined resistance of two 10 Ω resistors in parallel.', answer: 'R_T = (10 × 10)/(10 + 10) = 5 Ω.'},
      {question: '4. How should an ammeter be connected in a circuit?', answer: 'In series with the component whose current is being measured.'},
      {question: '5. Why are home lights wired in parallel instead of series?', answer: 'Each lamp gets full supply voltage, can be switched independently, and remains lit if another lamp burns out.'},
      {question: '6. Does a thick short copper wire have higher or lower resistance than a thin long one?', answer: 'Much lower resistance.'},
    ],
  },
];
