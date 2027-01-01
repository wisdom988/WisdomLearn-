import type {LessonTopic} from '../../types';

export const PHY_JSS1_T3_TOPICS: LessonTopic[] = [
  {
    id: 'jss1-physics-t3-s1',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'physics',
    order: 1,
    title: 'Temperature & Thermometers',
    summary: 'Understanding degree of hotness/coldness, Celsius & Kelvin scales, liquid-in-glass thermometers (clinical vs laboratory), and safe reading.',
    readMinutes: 12,
    notes: [
      '**Temperature** measures the **degree of hotness or coldness** of a body (average particle kinetic energy).',
      'Measured using a **thermometer**; common unit is **degrees Celsius (°C)**, SI unit is **Kelvin (K)**.',
      'Fixed points of pure water (at sea level): **0 °C (freezing/ice point)** and **100 °C (boiling/steam point)**.',
    ],
    introduction:
      'Touching a metal chair and a wooden desk in the same classroom tricks your hand into thinking the metal is colder — even though both are at **room temperature**! That is why science relies on **thermometers** for accurate, unbiased temperature readings.',
    definitions: [
      {term: 'Temperature', meaning: 'Measure of the **degree of hotness or coldness** of an object, independent of its size.'},
      {term: 'Thermometer', meaning: 'Instrument using a physical property (like **thermal expansion of liquid**) to measure temperature.'},
      {term: 'Constriction (Kink)', meaning: 'Narrow bend in a **clinical thermometer** that keeps the liquid reading steady after removal from the patient.'},
    ],
    formulas: [
      {label: 'Celsius to Kelvin', expression: 'K = °C + 273', notes: 'Pure ice melts at **273 K**; water boils at **373 K**; **0 K** = absolute zero.'},
    ],
    sections: [
      {
        heading: 'Clinical vs Laboratory Thermometer',
        paragraphs: [
          'A **clinical thermometer** measures human body temperature between **35 °C and 42 °C** (normal body = **37 °C**) and includes a narrow **constriction** so the reading does not drop while the nurse reads it. A **laboratory thermometer** spans **−10 °C to 110 °C** with no constriction, so it must be read **while the bulb stays in the liquid**.',
        ],
      },
      {
        heading: 'Mercury vs Coloured Alcohol',
        paragraphs: [
          'Mercury expands evenly and stays liquid up to 357 °C, but it is **toxic** if spilled. Coloured alcohol is safer, cheaper, and measures very cold temperatures (down to −115 °C), though it boils before water (78 °C). Today, **digital thermometers** are widely preferred for fast, safe readings.',
        ],
      },
    ],
    typesList: [
      {name: 'Clinical Thermometer', description: 'Range 35–42 °C with kink/constriction.', example: 'Checking fever in hospital or home.'},
      {name: 'Laboratory Thermometer', description: 'Range −10–110 °C without constriction.', example: 'Measuring boiling water in school lab.'},
      {name: 'Digital / Infrared', description: 'Electronic sensor display, mercury-free.', example: 'Non-contact forehead fever scanner.'},
    ],
    characteristics: [
      'Read at **eye level** perpendicular to the scale to prevent **parallax error**.',
      'Lower fixed point: melting pure ice = **0 °C**.',
      'Upper fixed point: steam over boiling pure water = **100 °C**.',
    ],
    advantages: [
      'Gives accurate, objective measurements that human skin cannot detect reliably.',
    ],
    disadvantages: [
      'Glass mercury thermometers break easily and release poisonous vapour.',
    ],
    table: {
      title: 'Clinical vs Laboratory Thermometer',
      headers: ['Feature', 'Clinical Thermometer', 'Laboratory Thermometer'],
      rows: [
        ['Scale range', '35 °C to 42 °C', '−10 °C to 110 °C'],
        ['Has constriction (kink)?', 'Yes', 'No'],
        ['When to read?', 'After removing from mouth/armpit', 'While bulb remains immersed'],
        ['Resetting', 'Shake gently downward (liquid)', 'Liquid drops automatically on cooling'],
      ],
    },
    diagram: {
      title: 'Structure of a Clinical Liquid-in-Glass Thermometer',
      ascii:
        '     [Bulb]===X===== 35  36  37* 38  39  40  41  42 °C ===)\n' +
        '     liquid  kink   <---- Narrow capillary tube ----->\n' +
        '                    (*37 °C = Normal human body temperature)',
      description: 'Cross-section of a clinical thermometer showing the bulb, constriction (kink), narrow bore, and 35–42 °C scale.',
    },
    workedExamples: [
      {
        problem: 'Convert (a) 27 °C and (b) 100 °C into Kelvin.',
        steps: [
          'Formula: K = °C + 273',
          '(a) 27 + 273 = 300 K.',
          '(b) 100 + 273 = 373 K.',
        ],
        answer: '(a) 300 K; (b) 373 K.',
      },
    ],
    keyPoints: [
      'Temperature = **degree of hotness/coldness** (SI unit: **Kelvin, K**).',
      'Formula: **K = °C + 273**.',
      'Normal human body temperature = **37 °C (310 K)**.',
      'Clinical thermometer has a **kink**; lab thermometer does not.',
    ],
    topicSummary: 'Temperature measures hotness/coldness objectively using thermometers calibrated on Celsius (°C) and Kelvin (K = °C + 273). Clinical thermometers hold readings with a kink across 35–42 °C, while lab thermometers span −10–110 °C.',
    practiceQuestions: [
      {question: 'Define temperature and state its SI unit.', answer: 'Temperature is the degree of hotness or coldness of a body; its SI unit is the Kelvin (K).'},
      {question: 'What is the function of the constriction in a clinical thermometer?', answer: 'It stops the liquid thread from falling back into the bulb so the reading can be checked accurately after removal.'},
      {question: 'State the lower and upper fixed points of water on the Celsius scale.', answer: '0 °C (melting pure ice) and 100 °C (boiling pure water at standard pressure).'},
      {question: 'Convert 37 °C (body temperature) to Kelvin.', answer: '37 + 273 = 310 K.'},
      {question: 'Why must you avoid shaking a laboratory thermometer like a clinical one?', answer: 'A lab thermometer has no constriction and is read while still in the substance; shaking is unnecessary and risks breakage.'},
      {question: 'Give one advantage of alcohol over mercury in thermometers.', answer: 'Alcohol is non-toxic and can measure much lower temperatures without freezing.'},
    ],
  },
  {
    id: 'jss1-physics-t3-s2',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'physics',
    order: 2,
    title: 'Heat vs Temperature',
    summary: 'Clearly separating total thermal energy (heat, in joules) from average hotness (temperature, in °C/K) with everyday cup-vs-bucket examples.',
    readMinutes: 11,
    notes: [
      '**Heat** is a form of **energy** that flows from a hotter body to a cooler body — SI unit: **joule (J)**.',
      '**Temperature** measures **how hot or cold** a body is (average particle kinetic energy) — unit: **°C or K**.',
      'Heat **depends on mass**; temperature **does NOT depend on mass**.',
    ],
    introduction:
      'Which contains **more heat energy**: a steaming teacup of boiling water at 100 °C or a large swimming pool of warm water at 30 °C? Surprisingly, the swimming pool! It has trillions more water molecules moving around. Understanding **heat vs temperature** clears up this classic Physics puzzle forever.',
    definitions: [
      {term: 'Heat (Thermal Energy)', meaning: 'Energy transferred due to a **temperature difference**, measured in **joules (J)**.'},
      {term: 'Temperature', meaning: 'Measure of **average kinetic energy per particle**, controlling the **direction of heat flow**.'},
      {term: 'Thermal Equilibrium', meaning: 'State reached when two touching bodies share the **same temperature** and net heat flow stops.'},
    ],
    formulas: [
      {label: 'Direction of Natural Heat Flow', expression: 'Hot Body (High T)  --->  Cool Body (Low T)', notes: 'Continues until both reach the **exact same temperature**.'},
    ],
    sections: [
      {
        heading: 'Three Factors Determining Heat Energy',
        paragraphs: [
          'The heat stored or lost by an object depends on (1) its **mass**, (2) its **temperature change**, and (3) the **material** it is made from (for example, water absorbs far more heat than the same mass of iron).',
        ],
      },
      {
        heading: 'Why Sparks Rarely Burn Deeply',
        paragraphs: [
          'A tiny firework spark burns at over 1,000 °C (very high **temperature**), yet it has almost no mass, so it carries very little **heat energy** and cools harmlessly on contact. A pot of warm oil, with huge mass, carries far more dangerous heat!',
        ],
      },
    ],
    typesList: [
      {name: 'Heat (Energy in Transit)', description: 'Total energy transferred across a boundary.', example: 'Heat flowing from stove flame into soup pot.'},
      {name: 'Temperature (Intensity)', description: 'How fast individual particles vibrate on average.', example: '37 °C body reading vs 100 °C boiling point.'},
    ],
    characteristics: [
      'Heat always flows spontaneously from **higher temperature to lower temperature**.',
      'Doubling the mass of water at the same temperature **doubles its heat energy** but leaves temperature unchanged.',
      'Temperature is measured with a **thermometer**; heat is calculated or measured with a **calorimeter**.',
    ],
    advantages: [
      'Distinguishing heat from temperature prevents burns and helps engineers design cookers, fridges, and radiators.',
    ],
    disadvantages: [
      'Confusing the two leads to wrong assumptions about heating times and fire safety.',
    ],
    table: {
      title: 'Heat vs Temperature at a Glance',
      headers: ['Feature', 'Heat', 'Temperature'],
      rows: [
        ['Meaning', 'Total thermal energy flowing', 'Degree of hotness or coldness'],
        ['SI unit', 'Joule (J)', 'Kelvin (K) [common: °C]'],
        ['Depends on mass?', 'Yes (larger mass = more heat)', 'No (independent of mass)'],
        ['Measuring tool', 'Calorimeter / calculation', 'Thermometer'],
        ['Role in transfer', 'The energy that moves', 'Determines direction of flow'],
      ],
    },
    diagram: {
      title: 'Cup vs Bucket at the Same Temperature',
      ascii:
        '   [ Cup: 80 °C ]        [ Bucket: 80 °C ]\n' +
        '    Small mass             10× larger mass\n' +
        '    Less heat energy       10× MORE heat energy\n' +
        '    Same temperature!      Same temperature!',
      description: 'Visual comparison showing identical temperature (80 °C) in a cup and bucket, while the bucket holds ten times more heat energy.',
    },
    workedExamples: [
      {
        problem: 'A beaker holds 100 g of water at 70 °C and a kettle holds 2,000 g of water at 70 °C. Compare their temperatures and heat energies.',
        steps: [
          'Both are at 70 °C → same temperature (equal average particle speed).',
          'Kettle mass is 2,000 ÷ 100 = 20 times greater.',
          'Therefore, the kettle holds 20 times more heat energy.',
        ],
        answer: 'Equal temperature (70 °C); the kettle contains 20× more heat energy.',
      },
    ],
    keyPoints: [
      '**Heat** = energy in **joules (J)**; **Temperature** = hotness in **°C or K**.',
      'Heat flows naturally from **hotter to cooler** until equilibrium.',
      'Heat **depends on mass**; temperature **does not**.',
      'Higher temperature shows which way heat flows, **not** total energy stored.',
    ],
    topicSummary: 'Heat is thermal energy measured in joules that flows from hotter to cooler objects and depends on mass, whereas temperature (°C/K) measures average hotness and sets the direction of flow.',
    practiceQuestions: [
      {question: 'State two differences between heat and temperature.', answer: 'Heat is total thermal energy measured in joules and depends on mass; temperature is degree of hotness measured in °C/K and does not depend on mass.'},
      {question: 'Which direction does heat flow naturally?', answer: 'From a region of higher temperature to a region of lower temperature.'},
      {question: 'What is thermal equilibrium?', answer: 'The state when two bodies in contact reach the same temperature and net heat transfer stops.'},
      {question: 'Why does a spark at 900 °C cause less burn than hot soup at 85 °C?', answer: 'The spark has tiny mass and therefore very little heat energy, whereas the soup holds a large amount of heat energy.'},
      {question: 'Does a full bucket of 60 °C water take longer to boil than a cup of 60 °C water?', answer: 'Yes, because it has much more mass and therefore needs far more heat energy.'},
      {question: 'State the SI units of heat and temperature.', answer: 'Heat: joule (J); Temperature: kelvin (K).'},
    ],
  },
  {
    id: 'jss1-physics-t3-s3',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'physics',
    order: 3,
    title: 'Conduction, Convection, Radiation',
    summary: 'Three modes of heat transfer across solids, fluids, and vacuum, conductors vs insulators, sea/land breeze, and thermos flask design.',
    readMinutes: 13,
    notes: [
      '**Conduction**: Heat moves through **solids** by particle vibration without particles travelling (best in **metals**).',
      '**Convection**: Heat moves through **liquids & gases** via rising warm currents and sinking cool currents.',
      '**Radiation**: Heat travels as **infrared waves** needing **NO medium** (crosses a vacuum like sunlight!).',
    ],
    introduction:
      'Heat leaves a cooking pot in three totally different ways: the **metal handle** burns your hand (**conduction**), rising **boiling soup** circulates heat upward (**convection**), and standing beside the stove warms your face (**radiation**)!',
    definitions: [
      {term: 'Conduction', meaning: 'Transfer of heat through a **stationary solid** from hot to cool end.'},
      {term: 'Convection', meaning: 'Transfer of heat through **fluids (liquids/gases)** by actual movement of warmer, less-dense fluid.'},
      {term: 'Radiation', meaning: 'Transfer of heat by **electromagnetic (infrared) waves** without needing matter.'},
      {term: 'Insulator', meaning: 'Poor conductor of heat (wood, plastic, wool, trapped air) used to slow heat flow.'},
    ],
    formulas: [
      {label: 'Best Absorbers / Emitters', expression: 'Dull Black  >>  Shiny Silver', notes: '**Dull black** surfaces absorb/emit radiation rapidly; **shiny/white** surfaces reflect it.'},
    ],
    sections: [
      {
        heading: 'Convection Currents in Nature',
        paragraphs: [
          'During a hot sunny day along Lagos or Port Harcourt beaches, land heats faster than the sea. Warm air over land rises, pulling cool air in from the ocean (**sea breeze**). At night, land cools faster, so warm sea air rises and cool land air drifts seaward (**land breeze**).',
        ],
      },
      {
        heading: 'How a Thermos (Vacuum) Flask Beats All Three Modes',
        paragraphs: [
          'The **vacuum gap** blocks conduction and convection; **silvered glass walls** reflect radiation back inward; and a **plastic stopper/base** stops conduction at the lid and bottom.',
        ],
      },
    ],
    typesList: [
      {name: 'Conduction (Solids)', description: 'Metals (copper, aluminium) conduct quickly.', example: 'Aluminium cooking pot base heating soup.'},
      {name: 'Convection (Fluids)', description: 'Hot fluid rises, cool fluid sinks.', example: 'Air-conditioner mounted high; kettle heating from bottom.'},
      {name: 'Radiation (Vacuum/Air)', description: 'Travels straight at speed of light.', example: 'Sun warming Earth across empty space.'},
    ],
    characteristics: [
      'Conduction and convection **need a material medium**; radiation **does not**.',
      'Boiling water is heated mainly by **convection** because water conducts poorly.',
      'White roofs and light clothing stay cooler by **reflecting solar radiation**.',
    ],
    advantages: [
      'Good conductors cook food quickly; good insulators protect hands (wooden pot handles) and keep drinks hot/cold.',
    ],
    disadvantages: [
      'Unwanted heat loss raises fuel costs and makes tropical rooms uncomfortably hot.',
    ],
    table: {
      title: 'Three Modes of Heat Transfer',
      headers: ['Mode', 'Main Medium', 'Needs Matter?', 'Everyday Example'],
      rows: [
        ['Conduction', 'Solids (especially metals)', 'Yes', 'Metal spoon getting hot in tea'],
        ['Convection', 'Liquids & gases (fluids)', 'Yes', 'Sea breeze, rising smoke, boiling water'],
        ['Radiation', 'Vacuum or transparent air', 'No', 'Sunlight, warmth beside charcoal fire'],
      ],
    },
    diagram: {
      title: 'Sea Breeze (Daytime Convection Current)',
      ascii:
        '       <---- Cool air returns high up ----\n' +
        '      |                                   ^\n' +
        '      v                                   |  Warm air rises\n' +
        '   ~~~~ SEA (Cooler) ~~~~>  Sea breeze  [ LAND (Hotter) ]\n' +
        '                         (surface wind)',
      description: 'Daytime coastal convection loop showing warm air rising over heated land while cooler denser air glides inward from the sea.',
    },
    workedExamples: [
      {
        problem: 'Explain why a frying pan has an aluminium base but a plastic handle.',
        steps: [
          'Aluminium is a good heat conductor, transferring flame heat quickly to cook food.',
          'Plastic is a thermal insulator, blocking conduction so the cook’s hand stays safe from burns.',
        ],
        answer: 'Aluminium conducts heat efficiently to food; plastic insulates the hand from heat.',
      },
    ],
    keyPoints: [
      '**Conduction** = solids (metals best); **Convection** = fluids (rising/sinking); **Radiation** = waves (no medium).',
      '**Dull black** absorbs/radiates strongly; **shiny white/silver** reflects heat.',
      'Thermos flask uses **vacuum** (stops conduction/convection) + **silver walls** (stops radiation).',
      'Sea breeze blows from sea → land during the **day**.',
    ],
    topicSummary: 'Heat travels by conduction in solids, convection currents in fluids, and radiation across air or vacuum. Surface colour, insulators, and vacuum flasks control heat transfer in everyday life.',
    practiceQuestions: [
      {question: 'Name the three methods of heat transfer.', answer: 'Conduction, convection, and radiation.'},
      {question: 'Which heat transfer method works through the vacuum of space?', answer: 'Radiation.'},
      {question: 'Why are air-conditioners installed near the ceiling instead of the floor?', answer: 'Cool air is denser and sinks downward, pushing warm air up to be cooled — creating an efficient convection loop.'},
      {question: 'Why do people prefer wearing white clothes in hot sunny weather?', answer: 'White surfaces reflect most solar radiation and absorb less heat than dark clothes.'},
      {question: 'Explain how a thermos flask keeps tea hot for hours.', answer: 'The vacuum stops conduction and convection, silvered walls reflect heat radiation back inside, and the plastic stopper insulates the opening.'},
      {question: 'Differentiate between a heat conductor and an insulator with one example each.', answer: 'A conductor lets heat pass easily (e.g., copper/aluminium); an insulator blocks heat flow (e.g., wood/plastic).'},
    ],
  },
  {
    id: 'jss1-physics-t3-s4',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'physics',
    order: 4,
    title: 'Sources & Properties of Light',
    summary: 'Luminous vs non-luminous bodies, rectilinear propagation of light, transparent/translucent/opaque media, pinhole camera, and shadows/eclipses.',
    readMinutes: 12,
    notes: [
      '**Light** is a form of energy travelling in **straight lines** (**rectilinear propagation**) at **3 × 10⁸ m/s** in vacuum.',
      '**Luminous** objects make their own light (Sun, candle); **non-luminous** reflect light (Moon, book, humans).',
      'Shadows and pinhole cameras prove that light travels in **straight lines**.',
    ],
    introduction:
      'Every shadow stretching across the school assembly ground, every bright crescent of the Moon, and every sharp eclipse tells the same remarkable story: light races outward in **perfectly straight rays** at nearly 300,000 km every single second!',
    definitions: [
      {term: 'Luminous Object', meaning: 'Produces and emits its **own light** (e.g. Sun, stars, glowing bulb, firefly).'},
      {term: 'Non-Luminous Object', meaning: 'Cannot make its own light; seen only by **reflecting light** (e.g. Moon, chair, mirror).'},
      {term: 'Rectilinear Propagation', meaning: 'The property that light travels in **straight lines** through a uniform medium.'},
      {term: 'Umbra & Penumbra', meaning: '**Umbra** = dark central full shadow; **Penumbra** = lighter fuzzy outer shadow.'},
    ],
    formulas: [
      {label: 'Speed of Light in Vacuum', expression: 'c = 3.0 × 10⁸ m/s', notes: 'Light takes only **~8 minutes** to travel from the Sun to Earth!'},
    ],
    sections: [
      {
        heading: 'Transparent, Translucent & Opaque Materials',
        paragraphs: [
          '**Transparent** materials (clear glass, clean water, air) let almost all light pass cleanly. **Translucent** materials (frosted glass, oiled paper, thin cloth) scatter light so shapes look blurry. **Opaque** materials (wood, brick, metal) block light completely and cast sharp shadows.',
        ],
      },
      {
        heading: 'Pinhole Camera & Eclipses',
        paragraphs: [
          'A **pinhole camera** produces a real, **inverted (upside-down)** image because rays from top and bottom cross straight through the tiny hole. Similarly, **solar eclipses** happen when the Moon passes between Sun and Earth, while **lunar eclipses** happen when Earth sits between Sun and Moon.',
        ],
      },
    ],
    typesList: [
      {name: 'Natural Luminous', description: 'Sun, stars, lightning, glow-worms.', example: 'Sun (Earth’s main light source).'},
      {name: 'Artificial Luminous', description: 'Man-made lamps, torches, candles, phone screens.', example: 'LED streetlamp.'},
      {name: 'Ray & Beam', description: 'A **ray** is a single line with arrow; a **beam** is a bundle of rays (parallel, converging, diverging).', example: 'Car headlight (diverging beam).'},
    ],
    characteristics: [
      'Travels in **straight lines** in air/vacuum.',
      'Does **not** need a medium — crosses empty space easily.',
      'Can be **reflected**, **refracted**, and **absorbed**.',
    ],
    advantages: [
      'Enables human vision, plant photosynthesis, solar power, cameras, and fibre-optic internet.',
    ],
    disadvantages: [
      'Staring directly at the Sun or welding arcs permanently damages the eye’s retina.',
    ],
    table: {
      title: 'Optical Media Comparison',
      headers: ['Material Type', 'Light Transmission', 'Clear Image Seen?', 'Examples'],
      rows: [
        ['Transparent', 'Allows almost all light', 'Yes', 'Clear glass, clean air, pure water'],
        ['Translucent', 'Allows partial scattered light', 'No (blurry)', 'Frosted glass, tracing paper'],
        ['Opaque', 'Blocks all light (casts shadow)', 'No', 'Wood, wall, aluminium sheet'],
      ],
    },
    diagram: {
      title: 'Pinhole Camera Ray Diagram (Inverted Image)',
      ascii:
        '     Top of candle (^)   \\             (Screen)\n' +
        '                          \\  [pinhole]  |\n' +
        '                           X---- o -----|   <- upside-down\n' +
        '                          /             |      image (v)\n' +
        '     Base of candle (v)  /              |',
      description: 'Straight rays crossing through a tiny pinhole create an inverted real image on the opposite screen.',
    },
    workedExamples: [
      {
        problem: 'Explain why we see the Moon shining brightly at night even though it is non-luminous.',
        steps: [
          'The Moon produces no light of its own.',
          'Sunlight strikes the Moon’s rocky surface and reflects toward Earth.',
        ],
        answer: 'We see reflected sunlight bouncing off the Moon’s surface.',
      },
    ],
    keyPoints: [
      'Light travels in **straight lines** at **3 × 10⁸ m/s**.',
      '**Luminous**: emits own light; **Non-luminous**: reflects light.',
      'Transparent, translucent, and opaque classify how materials transmit light.',
      'Shadows, eclipses, and inverted **pinhole images** prove straight-line travel.',
    ],
    topicSummary: 'Light travels straight at 3 × 10⁸ m/s from luminous sources and reflects off non-luminous objects. Transparent, translucent, and opaque media control transmission, while straight rays create shadows, eclipses, and inverted pinhole images.',
    practiceQuestions: [
      {question: 'State the difference between luminous and non-luminous objects with one example each.', answer: 'Luminous objects make their own light (e.g., Sun); non-luminous objects only reflect light (e.g., Moon/book).'},
      {question: 'What is meant by rectilinear propagation of light?', answer: 'It means light travels in straight lines in a uniform medium.'},
      {question: 'Give two everyday evidences that light travels in straight lines.', answer: 'Formation of shadows/eclipses and inverted images inside a pinhole camera.'},
      {question: 'Describe the image formed by a pinhole camera.', answer: 'It is real and inverted (upside-down).'},
      {question: 'Differentiate between umbra and penumbra.', answer: 'Umbra is the darkest full shadow receiving no light; penumbra is the lighter partial shadow.'},
      {question: 'Arrange Earth, Sun, and Moon for a solar eclipse.', answer: 'Sun → Moon → Earth (Moon blocks sunlight reaching Earth).'},
    ],
  },
  {
    id: 'jss1-physics-t3-s5',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'physics',
    order: 5,
    title: 'Plane Mirrors & Reflection',
    summary: 'Laws of reflection (i = r), measuring angles from the normal, characteristics of plane mirror images, lateral inversion, and periscopes.',
    readMinutes: 12,
    notes: [
      '**Reflection** is the bouncing back of light when it strikes a smooth shiny surface like a mirror.',
      '**Law of Reflection**: **Angle of incidence (i) = Angle of reflection (r)** (both measured from the **NORMAL**!).',
      'Plane mirror image: **upright, virtual, same size, same distance behind, laterally inverted**.',
    ],
    introduction:
      'Every morning you stand before a **plane (flat) mirror** to check your uniform. Hold up your right hand and the "person" inside waves back with their left hand! Optical physics explains both this swap and how submarines peek above ocean waves using periscopes.',
    definitions: [
      {term: 'Incident & Reflected Ray', meaning: '**Incident ray** hits the mirror; **reflected ray** bounces off it.'},
      {term: 'Normal', meaning: 'Imaginary line drawn at **90° (perpendicular)** to the mirror at the point of incidence.'},
      {term: 'Lateral Inversion', meaning: 'Side-to-side reversal in a plane mirror (left appears right, right appears left).'},
      {term: 'Virtual Image', meaning: 'An image that appears behind the mirror and **cannot be caught on a screen**.'},
    ],
    formulas: [
      {label: 'First Law of Reflection', expression: '∠i  =  ∠r', notes: 'Angles measured between ray and **normal** — NOT the mirror surface!'},
    ],
    sections: [
      {
        heading: 'Two Laws of Reflection',
        paragraphs: [
          '1. The incident ray, reflected ray, and normal at the point of incidence all lie in the **same plane**. 2. The **angle of incidence (i)** equals the **angle of reflection (r)**.',
        ],
      },
      {
        heading: 'Why "AMBULANCE" Is Printed Backwards',
        paragraphs: [
          'Because plane mirrors cause **lateral inversion**, painting the word reversed on the front bonnet lets drivers ahead read **"AMBULANCE"** properly in their rear-view mirrors and quickly give way!',
        ],
      },
    ],
    typesList: [
      {name: 'Regular (Specular) Reflection', description: 'Parallel rays reflect cleanly off smooth mirrors.', example: 'Clear reflection in calm water or glass mirror.'},
      {name: 'Diffuse (Irregular) Reflection', description: 'Rough paper scatters rays in many directions.', example: 'Why you can read a printed textbook page from any angle.'},
      {name: 'Periscope', description: 'Two plane mirrors angled at **45°**.', example: 'Seeing over a high wall or from a submarine.'},
    ],
    characteristics: [
      'Same size as object (magnification = 1).',
      'Image distance behind mirror = object distance in front.',
      'Upright (erect), **virtual**, and **laterally inverted**.',
    ],
    advantages: [
      'Essential for grooming, periscopes, rear-view mirrors, kaleidoscopes, and optical instruments.',
    ],
    disadvantages: [
      'Strong reflected glare off mirrors or wet roads can briefly blind drivers.',
    ],
    table: {
      title: 'Five Properties of a Plane Mirror Image',
      headers: ['Property', 'Plane Mirror Result'],
      rows: [
        ['Orientation', 'Upright (erect)'],
        ['Nature', 'Virtual (cannot form on a screen)'],
        ['Size', 'Same size as the object'],
        ['Distance', 'Same distance behind mirror as object is in front'],
        ['Sideways flip', 'Laterally inverted (left ↔ right)'],
      ],
    },
    diagram: {
      title: 'Reflection Law at a Plane Mirror',
      ascii:
        '            Incident Ray    Normal (90°)    Reflected Ray\n' +
        '                  \\             |             /\n' +
        '                   \\     i      |      r     /\n' +
        '                    \\           |           /\n' +
        '          ===========\\==========+==========/========== Mirror\n' +
        '          (Angle i = Angle r, measured from the NORMAL)',
      description: 'Flat mirror reflection diagram highlighting the perpendicular normal line and equal incidence and reflection angles.',
    },
    workedExamples: [
      {
        problem: 'A light ray hits a plane mirror making an angle of 35° WITH THE MIRROR SURFACE. Find the angle of incidence and angle of reflection.',
        steps: [
          'Normal makes 90° with the mirror surface.',
          'Angle of incidence i = 90° − 35° = 55°.',
          'By law of reflection, r = i = 55°.',
        ],
        answer: 'Angle of incidence = 55°; Angle of reflection = 55°.',
      },
      {
        problem: 'A girl stands 2.5 m in front of a wall mirror. How far is she from her image?',
        steps: [
          'Image sits 2.5 m behind the mirror.',
          'Total distance = 2.5 m + 2.5 m = 5.0 m.',
        ],
        answer: '5.0 m from her image.',
      },
    ],
    keyPoints: [
      'Always measure angles **i** and **r** from the **normal (90°)**.',
      '**∠i = ∠r** (First Law of Reflection).',
      'Plane mirror image: **virtual, upright, same size, same distance, laterally inverted**.',
      'Simple **periscope** uses two plane mirrors set at **45°**.',
    ],
    topicSummary: 'Reflection bounces light off smooth surfaces with equal angles of incidence and reflection measured from the normal. Plane mirrors produce upright, virtual, equal-sized, laterally inverted images behind the glass.',
    practiceQuestions: [
      {question: 'State the two laws of reflection.', answer: '1. Incident ray, reflected ray, and normal lie in the same plane. 2. Angle of incidence equals angle of reflection (i = r).'},
      {question: 'A ray strikes a mirror at 20° to its surface. What is the angle of reflection?', answer: 'i = 90° − 20° = 70°, so r = 70°.'},
      {question: 'List four properties of the image formed in a plane mirror.', answer: 'Upright, virtual, same size as object, same distance behind mirror (also laterally inverted).'},
      {question: 'What is lateral inversion?', answer: 'The left-right reversal of an image seen in a plane mirror.'},
      {question: 'At what angle are the two mirrors tilted inside a simple periscope?', answer: '45° to the horizontal.'},
      {question: 'If you step 1 m closer to a mirror, how much closer do you get to your image?', answer: '2 m closer (1 m from your body plus 1 m from your image).'},
    ],
  },
  {
    id: 'jss1-physics-t3-s6',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'physics',
    order: 6,
    title: 'Magnets, Poles & Earth Compass',
    summary: 'Magnetic vs non-magnetic materials, North/South pole laws, magnetic fields, why compass needles point North, and magnet care.',
    readMinutes: 12,
    notes: [
      'A **magnet** attracts **magnetic materials** (iron, steel, nickel, cobalt) — NOT copper, wood, or plastic.',
      'Every magnet has two poles (**North** & **South**): **Like poles REPEL; unlike poles ATTRACT**.',
      'A freely suspended magnet aligns roughly **North–South** because **Earth behaves like a giant magnet**.',
    ],
    introduction:
      'Long before GPS satellites orbited Earth, sailors crossed oceans using a tiny swinging needle — the **magnetic compass**! That humble needle aligns with Earth’s invisible magnetic shield, which also guards our planet from harmful solar particles.',
    definitions: [
      {term: 'Magnetic Material', meaning: 'Substance strongly attracted by a magnet (**iron, steel, nickel, cobalt**).'},
      {term: 'Magnetic Poles', meaning: 'The two ends (North and South) where magnetic pull is **strongest**.'},
      {term: 'Magnetic Field', meaning: 'The invisible region around a magnet where magnetic force can be detected.'},
    ],
    formulas: [
      {label: 'Law of Magnetism', expression: 'N ↔ N : REPEL   |   S ↔ S : REPEL   |   N ↔ S : ATTRACT', notes: '**Repulsion** is the ONLY sure test to prove an object is already a magnet!'},
    ],
    sections: [
      {
        heading: 'How to Care for Bar Magnets',
        paragraphs: [
          'Dropping, hammering, or heating a magnet strongly scrambles its tiny internal magnetic regions (domains) and weakens it. Store bar magnets in **pairs with opposite poles side-by-side** using soft-iron **keepers** across the ends.',
        ],
      },
      {
        heading: 'Earth as a Giant Compass Magnet',
        paragraphs: [
          'Because opposite poles attract, the **North-seeking pole** of a compass needle points toward geographic North — meaning Earth’s geographic North actually behaves like a magnetic **South** pole!',
        ],
      },
    ],
    typesList: [
      {name: 'Bar & Horseshoe Magnets', description: 'Permanent steel magnets retaining magnetism long-term.', example: 'School lab bar magnet; fridge latch.'},
      {name: 'Soft Iron (Temporary)', description: 'Magnetises quickly but loses magnetism when field stops.', example: 'Core of an electromagnet / crane.'},
      {name: 'Magnetic Compass', description: 'Light pivoted needle pointing geographic North.', example: 'Hiker navigation and ship steering.'},
    ],
    characteristics: [
      'Magnetic force is strongest at the **poles**, weakest at the middle.',
      'Field lines run from **North → South** outside the magnet and never cross.',
      'Cutting a magnet in half creates **two smaller complete magnets**, each with both N and S poles.',
    ],
    advantages: [
      'Powers speakers, electric motors, generators, fridge seals, MRI scanners, and compass navigation.',
    ],
    disadvantages: [
      'Strong magnets can damage magnetic stripe ATM cards and older hard drives.',
    ],
    table: {
      title: 'Magnetic vs Non-Magnetic Materials',
      headers: ['Magnetic Materials (Attracted)', 'Non-Magnetic Materials (Not Attracted)'],
      rows: [
        ['Iron', 'Copper'],
        ['Steel', 'Aluminium'],
        ['Nickel', 'Wood & paper'],
        ['Cobalt', 'Plastic, glass, brass, rubber'],
      ],
    },
    diagram: {
      title: 'Bar Magnet Field Lines & Pole Interaction',
      ascii:
        '         .-------.                   Attraction:  [ N | S ]  --> <--  [ N | S ]\n' +
        '      .-' + "'" + '         ' + "'" + '-. \n' +
        '    --> [ N  |  S ] -->              Repulsion:   [ S | N ]  <-- -->  [ N | S ]\n' +
        '      ' + "'" + '-._     _.-' + "'" + '\n' +
        '         ' + "'" + '-----' + "'" + '     (Field lines point N ---> S outside)',
      description: 'Magnetic field loops emerging from North and entering South, alongside opposite-pole attraction and like-pole repulsion.',
    },
    workedExamples: [
      {
        problem: 'A metal bar is attracted to the North pole of a known magnet. Does this prove the bar is a magnet?',
        steps: [
          'Unmagnetised iron or steel is also attracted by ANY pole of a magnet.',
          'Test the other pole: only if one end REPELS the known magnet is the bar definitely a magnet.',
        ],
        answer: 'No! Attraction happens with plain iron too; **repulsion** is the only sure test for a magnet.',
      },
    ],
    keyPoints: [
      'Magnetic metals: **iron, steel, nickel, cobalt**.',
      '**Like poles repel; unlike poles attract** — repulsion is the **sure test**.',
      'Free compass needle aligns **N–S** with Earth’s magnetic field.',
      'Protect magnets from **hammering, dropping, and heating**; store with **keepers**.',
    ],
    topicSummary: 'Magnets attract iron, steel, nickel, and cobalt, strongest at their North and South poles. Like poles repel and unlike attract, allowing compasses to align with Earth’s magnetic field.',
    practiceQuestions: [
      {question: 'Name the four common magnetic metals.', answer: 'Iron, steel, nickel, and cobalt.'},
      {question: 'State the basic law of magnetic poles.', answer: 'Like poles repel each other (N–N, S–S), while unlike poles attract (N–S).'},
      {question: 'Why is repulsion called the only sure test for magnetism?', answer: 'Because a known magnet attracts both opposite poles AND unmagnetised magnetic metals, but only another magnet can repel.'},
      {question: 'Give three ways a bar magnet can lose its magnetism.', answer: 'Heating strongly, hammering repeatedly, or dropping it on a hard floor.'},
      {question: 'If you break a bar magnet in half, do you isolate a lone North pole?', answer: 'No. Both halves immediately become complete magnets, each having its own North and South pole.'},
      {question: 'Why does a freely hanging compass needle point toward geographic North?', answer: 'Because Earth behaves like a giant magnet whose field aligns the compass needle roughly North–South.'},
    ],
  },
  {
    id: 'jss1-physics-t3-s7',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'physics',
    order: 7,
    title: 'Simple Electric Circuit Safety',
    summary: 'Closed vs open circuits, standard circuit symbols, conductors vs insulators, fuses/earthing, and vital home electrical safety rules.',
    readMinutes: 13,
    notes: [
      'Electric current flows ONLY around a **complete (closed) conducting loop** from cell **+** to **−**.',
      'Basic components: **Cell/Battery, Connecting wires, Switch, Bulb/Load, Fuse**.',
      'Never touch plugs with **wet hands**, overload sockets, or poke metal objects into outlets!',
    ],
    introduction:
      'Electricity lights our classrooms, spins fans, cools food, and charges phones — yet carelessness with mains electricity can cause fatal **electric shocks** or house **fires**. Knowing how a simple circuit works helps you harness electricity safely.',
    definitions: [
      {term: 'Electric Circuit', meaning: 'A **complete closed loop** of conducting path allowing electric current to flow.'},
      {term: 'Conductor', meaning: 'Material allowing electric current to pass easily (e.g. **copper, aluminium, salt water**).'},
      {term: 'Insulator', meaning: 'Material blocking electric current (e.g. **plastic, rubber, dry wood, glass**).'},
      {term: 'Fuse', meaning: 'Safety thin wire designed to **melt and break the circuit** when current becomes dangerously large.'},
    ],
    formulas: [
      {label: 'Closed Switch Rule', expression: 'Closed Switch = Complete Loop = Current Flows', notes: 'An **open switch** introduces an air gap (insulator) and stops the bulb.'},
    ],
    sections: [
      {
        heading: 'Core Home Safety Devices',
        paragraphs: [
          'Modern Nigerian homes protect wires with **fuses** or **circuit breakers (MCBs)** that snap off automatically during a short circuit or overload. Three-pin plugs include an **earth wire** (green/yellow) giving stray current a safe route to ground instead of through your body.',
        ],
      },
      {
        heading: 'Five Golden Electrical Safety Rules',
        paragraphs: [
          'Keep switches and sockets completely **dry**; replace **frayed/peeling cables** immediately; never daisy-chain too many high-power appliances into one extension box; unplug irons before leaving the room; and switch off the **main breaker** before any repair.',
        ],
      },
    ],
    typesList: [
      {name: 'Series Circuit', description: 'Single loop; if one bulb blows, all go out.', example: 'Simple torch circuit.'},
      {name: 'Parallel Circuit', description: 'Separate branches; each appliance works independently.', example: 'Room lights and wall sockets in a house.'},
      {name: 'Short Circuit', description: 'Low-resistance accidental path causing huge current/heat.', example: 'Bare live and neutral wires touching.'},
    ],
    characteristics: [
      'Copper wires carry current inside; **PVC plastic** coats the outside for safety.',
      'Pure dry air is an insulator; **wet skin** lowers body resistance dramatically.',
      'A **fuse** is always connected on the **live wire**.',
    ],
    advantages: [
      'Safe circuits deliver reliable, clean power for lighting, ICT, and appliances.',
    ],
    disadvantages: [
      'Faulty insulation, water contact, or bypassed fuses risk electrocution and fire.',
    ],
    table: {
      title: 'Standard Circuit Symbols & Roles',
      headers: ['Component', 'Simple Symbol', 'Function in Circuit'],
      rows: [
        ['Cell', '—| |— (long +, short −)', 'Supplies electrical energy (push/voltage)'],
        ['Switch', '—/ —', 'Opens (stops) or closes (starts) current'],
        ['Bulb (Lamp)', '—(×)—', 'Converts electrical energy into light & heat'],
        ['Fuse', '—[===]—', 'Melts to stop dangerous excess current'],
        ['Connecting wire', '————', 'Provides low-resistance copper path'],
      ],
    },
    diagram: {
      title: 'Simple Closed Torch Circuit',
      ascii:
        '       +-----[ Switch: CLOSED ]-----+\n' +
        '       |                            |\n' +
        '    [+ Cell -]                   (  X  )  Bulb GLOWS\n' +
        '       |                            |\n' +
        '       +-----------[ Fuse ]---------+',
      description: 'Complete closed series loop connecting a cell, closed switch, protective fuse, and glowing lamp.',
    },
    workedExamples: [
      {
        problem: 'A student builds a torch circuit with a good cell and bulb, yet the bulb stays dark. Suggest three checks.',
        steps: [
          '1. Check if the switch is closed and wires touch bare metal tightly (no plastic trapped inside clips).',
          '2. Check if the bulb filament is broken (blown).',
          '3. Check if the cell is flat or inserted backward in series.',
        ],
        answer: 'Inspect loose/open contacts, blown bulb filament, and dead/reversed battery.',
      },
    ],
    keyPoints: [
      'Current needs a **closed conducting loop** to flow.',
      '**Conductors**: copper, aluminium; **Insulators**: rubber, PVC plastic, dry wood.',
      '**Fuse** melts to stop overheating/fire during excess current.',
      'Never handle switches or plugs with **wet hands** or use frayed cables.',
    ],
    topicSummary: 'Electric current flows only through a complete closed loop of conductors. Insulating coatings, fuses, circuit breakers, and earth wires work with strict safety habits to prevent shocks and electrical fires.',
    practiceQuestions: [
      {question: 'What is required for electric current to light a bulb in a circuit?', answer: 'A complete closed conducting loop connected to an energy source (cell/battery) with no air gaps.'},
      {question: 'Give two examples of electrical conductors and two insulators.', answer: 'Conductors: copper, aluminium. Insulators: plastic (PVC), rubber (or dry wood).'},
      {question: 'Why are electrical wires coated in PVC plastic?', answer: 'PVC is an insulator that prevents electric shocks and stops bare wires from touching (short-circuiting).'},
      {question: 'How does a fuse protect a home appliance?', answer: 'Its thin wire melts and breaks the circuit automatically if current rises above a safe limit.'},
      {question: 'Why is it dangerous to touch an electric switch with wet hands?', answer: 'Water containing dissolved salts conducts electricity well and lowers skin resistance, risking severe electric shock.'},
      {question: 'What happens to a working torch bulb if you replace a short piece of wire with a wooden toothpick?', answer: 'The bulb goes off because wood is an insulator and breaks the circuit.'},
    ],
  },
  {
    id: 'jss1-physics-t3-s8',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'physics',
    order: 8,
    title: 'Sound Waves & Echoes Intro',
    summary: 'How vibrating sources produce sound, why sound needs a medium (no sound in vacuum), speed in solids/liquids/air, echoes, and hearing safety.',
    readMinutes: 12,
    notes: [
      '**Sound** is produced by **vibrating objects** and travels as **longitudinal waves**.',
      'Sound **NEEDS a material medium** (solid, liquid, or gas) — it **cannot travel through a vacuum**!',
      'Speed of sound: **Solids (fastest) > Liquids > Gases (~340 m/s in air)**.',
    ],
    introduction:
      'Pluck a guitar string, tap a talking drum, or place two fingers gently on your throat while humming — you feel the **vibration** immediately! Every voice, song, thunderclap, and **echo** bouncing off Olumo Rock starts with something vibrating back and forth.',
    definitions: [
      {term: 'Sound', meaning: 'Form of energy caused by **vibrations** that travels as compressions and rarefactions through matter.'},
      {term: 'Pitch', meaning: 'How **high or low** a sound is — depends on **frequency** (fast vibrations = high pitch).'},
      {term: 'Loudness', meaning: 'How **strong or soft** a sound is — depends on **amplitude** (big vibrations = loud).'},
      {term: 'Echo', meaning: 'A **reflected sound** heard clearly after bouncing off a distant hard surface.'},
    ],
    formulas: [
      {label: 'Echo Distance Formula', expression: 'd = (v × t) / 2', notes: 'Divide by **2** because sound travels **to the wall AND back**! (In air, **v ≈ 340 m/s**).'},
    ],
    sections: [
      {
        heading: 'Why Astronauts Use Radios on the Moon',
        paragraphs: [
          'The classic **bell-jar experiment** proves that when air is pumped out of a jar containing a ringing bell, you still see the hammer hitting — yet the sound vanishes! Because space and the Moon lack air, astronauts speak by radio waves.',
        ],
      },
      {
        heading: 'Echoes & Acoustic Absorbers',
        paragraphs: [
          'Hard, smooth walls (cliffs, empty halls) reflect sound strongly to create **echoes**. Cinemas and recording studios line walls with **soft carpets, curtains, and foam** to absorb sound and prevent messy echoes (reverberation).',
        ],
      },
    ],
    typesList: [
      {name: 'High Pitch vs Low Pitch', description: 'High frequency (whistle) vs low frequency (bass drum).', example: 'Bird chirp vs lion roar.'},
      {name: 'Echo Navigation (SONAR)', description: 'Bats, dolphins, and ships time echoes to locate objects.', example: 'Measuring ocean depth safely.'},
      {name: 'Noise Pollution', description: 'Unwanted loud sounds above safe limits.', example: 'Generators, sirens, earphones at max volume.'},
    ],
    characteristics: [
      'Needs a **medium** — travels **zero distance in vacuum**.',
      'Travels **fastest in solids** (e.g. steel ~5,000 m/s), slower in water (~1,500 m/s), slowest in air (~340 m/s).',
      'Light (**300,000,000 m/s**) beats sound (**340 m/s**) easily — that is why you **see lightning before hearing thunder**!',
    ],
    advantages: [
      'Enables speech, music, warning sirens, ultrasound medical scans, and ocean depth mapping.',
    ],
    disadvantages: [
      'Prolonged loud noise damages delicate inner-ear hairs, causing permanent hearing loss.',
    ],
    table: {
      title: 'Speed of Sound Across States of Matter',
      headers: ['Medium', 'Approximate Speed', 'Why?'],
      rows: [
        ['Air (gas, ~20 °C)', '~340 m/s', 'Particles far apart; slow passing of vibrations'],
        ['Water (liquid)', '~1,500 m/s', 'Particles closer together than gas'],
        ['Steel / Iron (solid)', '~5,000 m/s', 'Particles tightly packed; instant vibration transfer'],
        ['Vacuum (empty space)', '0 m/s (NO sound)', 'No particles to vibrate!'],
      ],
    },
    diagram: {
      title: 'Echo Reflection Off a Distant Cliff',
      ascii:
        '   [ Shout! ]  ---- Sound travels distance d ---->  | CLIFF |\n' +
        '               <--- Echo returns distance d ------  | WALL  |\n' +
        '         Total distance = 2d = v × t   =>   d = (v × t) / 2',
      description: 'Schematic showing the round-trip path of sound from a speaker to a hard cliff and back as an echo.',
    },
    workedExamples: [
      {
        problem: 'A boy claps near a tall hill and hears the echo 2 seconds later (speed of sound = 340 m/s). How far away is the hill?',
        steps: [
          'Sound travels to the hill AND back in 2 s → total distance = v × t.',
          'd = (v × t) ÷ 2 = (340 × 2) ÷ 2 = 340 m.',
        ],
        answer: 'Distance to the hill = 340 m.',
      },
      {
        problem: 'A pupil counts 3 seconds between seeing a lightning flash and hearing thunder. Roughly how far away did lightning strike?',
        steps: [
          'Light arrives almost instantly; sound takes 3 s.',
          'd = v × t = 340 × 3 = 1,020 m (~1 km).',
        ],
        answer: 'Approximately 1,020 m (about 1 km) away.',
      },
    ],
    keyPoints: [
      'Sound comes from **vibrations** and **cannot travel in vacuum**.',
      'Speed order: **Solid > Liquid > Gas (~340 m/s in air)**.',
      '**Echo distance = (v × t) ÷ 2** (round trip!).',
      'See lightning before thunder because **light is nearly a million times faster**.',
    ],
    topicSummary: 'Sound is produced by vibrations and travels through solids, liquids, and gases (never vacuum), fastest in solids. Echoes are reflected sounds used in distance calculations (d = vt/2) and SONAR, while soft materials absorb unwanted reverberation.',
    practiceQuestions: [
      {question: 'How is sound produced?', answer: 'By vibrating objects transferring mechanical waves through a medium.'},
      {question: 'Why cannot sound travel through outer space?', answer: 'Space is a vacuum with no material particles to vibrate and carry the sound wave.'},
      {question: 'In which state of matter does sound travel fastest: solid, liquid, or gas?', answer: 'Solids, because particles are closely packed together.'},
      {question: 'Why do we see a lightning flash before hearing its thunder?', answer: 'Light travels much faster (~3 × 10⁸ m/s) than sound (~340 m/s in air).'},
      {question: 'An echo returns 4 s after shouting at a wall (v = 340 m/s). Find the distance to the wall.', answer: 'd = (340 × 4) ÷ 2 = 680 m.'},
      {question: 'State two ways cinemas reduce unwanted echoes.', answer: 'Covering walls with soft acoustic foam/curtains and laying thick carpets on the floor.'},
    ],
  },
];
