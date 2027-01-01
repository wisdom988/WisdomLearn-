import type {LessonTopic} from '../../types';

export const BS_JSS1_T3_TOPICS: LessonTopic[] = [
  {
    id: 'jss1-basic-science-t3-s1',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'basic-science',
    order: 4,
    title: 'Simple Machines & Levers',
    summary: 'Overview of simple machines making work easier, the three lever classes (F-L-E), pulleys/ramps/wedges, and safe machine maintenance.',
    readMinutes: 11,
    notes: [
      'A **simple machine** makes work **easier, faster, or safer** by changing force **size or direction**.',
      'Six types: **Lever, Pulley, Inclined plane, Wheel & axle, Wedge, Screw**.',
      'Lever classes (**1-2-3 → F-L-E** middle): 1st = **Fulcrum**, 2nd = **Load**, 3rd = **Effort**.',
    ],
    introduction:
      'Sweeping a compound with a broom, cracking palm kernels with a nutcracker, lifting water from a well with a pulley, or slicing plantain with a kitchen knife — every single chore becomes easier thanks to **simple machines**!',
    definitions: [
      {term: 'Simple Machine', meaning: 'Basic tool with few moving parts that **multiplies force, changes direction, or boosts speed**.'},
      {term: 'Fulcrum', meaning: 'Fixed **turning point (pivot)** of a lever.'},
      {term: 'Mechanical Advantage (MA)', meaning: 'Ratio **Load ÷ Effort** (no unit) showing how well a machine multiplies effort.'},
    ],
    formulas: [
      {label: 'Mechanical Advantage', expression: 'MA = Load (N) / Effort (N)', notes: 'Lubricating rusty pivots lowers friction and keeps real machines efficient!'},
    ],
    sections: [
      {
        heading: 'Identifying Lever Classes Quickly',
        paragraphs: [
          'Always ask: **"What sits strictly in the middle?"** Scissors have the screw (**Fulcrum**) in the middle → 1st class. Wheelbarrow has the sand (**Load**) in the middle → 2nd class. Broom or sugar tongs have your hand push (**Effort**) in the middle → 3rd class.',
        ],
      },
      {
        heading: 'Caring for Everyday Tools & Machines',
        paragraphs: [
          'Oil hinges and chains regularly, wipe moisture dry to stop **rust**, tighten loose bolts, and store sharp wedges (knives, cutlasses) safely out of young children’s reach.',
        ],
      },
    ],
    typesList: [
      {name: '1st Class Lever', description: 'Fulcrum in the middle.', example: 'Seesaw, scissors, pliers, crowbar.'},
      {name: '2nd Class Lever', description: 'Load in the middle.', example: 'Wheelbarrow, nutcracker, bottle opener.'},
      {name: '3rd Class Lever', description: 'Effort in the middle.', example: 'Broom, human forearm, tweezers, tongs.'},
    ],
    characteristics: [
      'Changes magnitude or direction of applied effort.',
      'Reduces physical strain on farmers, mechanics, builders, and cooks.',
      'Real machines need extra effort to overcome **friction**.',
    ],
    advantages: [
      'Saves time and energy while multiplying human strength safely.',
    ],
    disadvantages: [
      'Friction causes heat and wear; smaller effort often requires moving a longer distance.',
    ],
    table: {
      title: 'Six Simple Machines & Everyday Examples',
      headers: ['Machine Type', 'Key Example', 'Main Benefit'],
      rows: [
        ['Lever', 'Crowbar, wheelbarrow, scissors', 'Multiplies force or speed around pivot'],
        ['Pulley', 'Flagpole hoist, well pulley', 'Changes pull direction downward'],
        ['Inclined plane', 'Loading ramp, staircase', 'Smaller effort along longer slope'],
        ['Wheel & axle', 'Steering wheel, water tap, pedal', 'Turns big rim twist into strong axle force'],
        ['Wedge', 'Axe, knife, cutlass', 'Concentrates force to split or cut'],
        ['Screw', 'Bottle cap, wood screw, car jack', 'Holds tightly or lifts heavy vehicles'],
      ],
    },
    diagram: {
      title: 'Quick F-L-E Lever Visual Guide',
      ascii:
        '  1st Class (F):   Effort --- [Fulcrum ^] --- Load     (Scissors)\n' +
        '  2nd Class (L):   [Fulcrum ^] --- Load --- Effort     (Wheelbarrow)\n' +
        '  3rd Class (E):   [Fulcrum ^] --- Effort --- Load     (Tongs / Broom)',
      description: 'Three horizontal lever bars displaying the middle part (Fulcrum, Load, or Effort) for Classes 1, 2, and 3.',
    },
    workedExamples: [
      {
        problem: 'A mason pushes a wheelbarrow carrying 300 N of sand by lifting the handles with only 100 N of force. Find the MA.',
        steps: [
          'Formula: MA = Load ÷ Effort.',
          'MA = 300 ÷ 100 = 3.',
        ],
        answer: 'Mechanical Advantage = 3 (no unit).',
      },
    ],
    keyPoints: [
      'Six simple machines: **lever, pulley, inclined plane, wheel & axle, wedge, screw**.',
      'Remember **1-2-3 → F-L-E** for what sits in the middle.',
      '**MA = Load ÷ Effort** (no unit).',
      'Oil moving joints and dry metal blades to prevent **friction and rust**.',
    ],
    topicSummary: 'Simple machines ease everyday work across six families, with levers classified by F-L-E middle position. Regular oiling, tightening, and rust prevention keep machines safe and efficient.',
    practiceQuestions: [
      {question: 'State the three classes of levers with one example of each.', answer: '1st class: scissors/crowbar; 2nd class: wheelbarrow/nutcracker; 3rd class: tongs/broom.'},
      {question: 'What sits in the middle of a 2nd class lever?', answer: 'The Load.'},
      {question: 'Calculate the MA of a lever that lifts a 500 N stone using 125 N of effort.', answer: 'MA = 500 ÷ 125 = 4.'},
      {question: 'Give two everyday examples of a wheel and axle.', answer: 'Car steering wheel and doorknob (or bicycle pedal, water tap).'},
      {question: 'Why should we oil the hinge of a pair of scissors regularly?', answer: 'To reduce friction, stop rusting, and make cutting smooth.'},
      {question: 'Which simple machine is used to hoist a Nigerian flag up a tall pole?', answer: 'A fixed pulley.'},
    ],
  },
  {
    id: 'jss1-basic-science-t3-s2',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'basic-science',
    order: 5,
    title: 'Light, Shadows & Reflections',
    summary: 'Straight-line travel of light, transparent/translucent/opaque objects, shadow size & eclipses, and everyday mirror reflection.',
    readMinutes: 11,
    notes: [
      'Light travels in **straight lines** from **luminous** sources (Sun, bulbs) and bounces off **non-luminous** objects.',
      'Materials: **Transparent** (clear glass), **Translucent** (frosted glass), **Opaque** (wood/stone — casts shadows!).',
      'Plane mirror reflection obeys **angle of incidence (i) = angle of reflection (r)**.',
    ],
    introduction:
      'Have you noticed how your shadow shrinks short at midday and stretches long every evening? Shadows, sparkling mirror reflections, and dramatic solar eclipses all happen because light refuses to bend around opaque obstacles!',
    definitions: [
      {term: 'Shadow', meaning: 'Dark region formed behind an **opaque object** that blocks straight rays of light.'},
      {term: 'Reflection', meaning: 'Bouncing back of light rays when they strike a smooth surface like a **mirror or calm water**.'},
      {term: 'Eclipse', meaning: 'Natural shadow cast when the **Moon** blocks the Sun (**solar**) or **Earth** shadows the Moon (**lunar**).'},
    ],
    formulas: [
      {label: 'Reflection Law', expression: 'Angle of incidence (i)  =  Angle of reflection (r)', notes: 'Both angles are measured from the **normal (90° line)** to the mirror.'},
    ],
    sections: [
      {
        heading: 'How Shadow Size Changes',
        paragraphs: [
          'Move an opaque puppet **closer to a torch** and its shadow grows **huge** because it blocks a wider cone of spreading rays. Move it closer to the **wall/screen** and the shadow shrinks sharp and small.',
        ],
      },
      {
        heading: 'Everyday Uses of Reflection',
        paragraphs: [
          'Smooth **plane mirrors** show upright, same-size, laterally inverted images for dressing and periscopes. **Rough surfaces** scatter light gently in all directions so you can read books safely without harsh glare.',
        ],
      },
    ],
    typesList: [
      {name: 'Transparent', description: 'Lets almost all light through clearly.', example: 'Clear windowpane, clean air.'},
      {name: 'Translucent', description: 'Lets blurry scattered light through.', example: 'Oiled paper, bathroom frosted glass.'},
      {name: 'Opaque', description: 'Blocks all light — creates umbra/penumbra.', example: 'Brick wall, textbook, human body.'},
    ],
    characteristics: [
      'Light travels cleanly through empty space (**no medium needed**).',
      'Shadows always form on the **side opposite the light source**.',
      'Plane mirror images are **virtual, upright, same size, and left-right flipped**.',
    ],
    advantages: [
      'Light enables vision, photosynthesis, safe driving lights, mirrors, and solar energy.',
    ],
    disadvantages: [
      'Direct sunlight or welding flashes injure eyes — never view a solar eclipse with bare eyes!',
    ],
    table: {
      title: 'Solar Eclipse vs Lunar Eclipse',
      headers: ['Feature', 'Solar Eclipse', 'Lunar Eclipse'],
      rows: [
        ['Alignment', 'Sun — Moon — Earth', 'Sun — Earth — Moon'],
        ['What is shadowed?', 'Earth (small daytime strip)', 'Moon (turns reddish-dark)'],
        ['Time visible', 'Daytime (New Moon)', 'Night-time (Full Moon)'],
        ['Eye safety', 'Use eclipse glasses (never bare eye!)', 'Completely safe with naked eye'],
      ],
    },
    diagram: {
      title: 'Forming a Shadow Behind an Opaque Object',
      ascii:
        '   [ Torch ]  ----->  | Opaque |   [ DARK SHADOW ]\n' +
        '              ----->  |  Book  |   [    UMBRA    ]  | Wall\n' +
        '              ----->  |________|   [_____________]',
      description: 'Straight rays emitted by a torch stopped by an opaque book to project a dark shadow onto a wall behind.',
    },
    workedExamples: [
      {
        problem: 'A ray hits a flat mirror with an angle of incidence of 40°. State the angle of reflection and explain why the image appears sideways flipped.',
        steps: [
          'By the law of reflection: r = i = 40°.',
          'Plane mirrors cause **lateral inversion** (left hand appears as right hand).',
        ],
        answer: 'Angle of reflection = 40°; sideways flip is caused by lateral inversion.',
      },
    ],
    keyPoints: [
      'Light travels in **straight lines** — creating **shadows, eclipses, and pinhole images**.',
      'Only **opaque** objects cast sharp dark shadows.',
      '**∠i = ∠r** measured from the normal on smooth mirrors.',
      'Never stare directly at a **solar eclipse** without certified filters.',
    ],
    topicSummary: 'Light travels straight from luminous sources, forming shadows behind opaque bodies and eclipses in space. Smooth mirrors reflect light with equal angles (i = r), creating virtual, laterally inverted images.',
    practiceQuestions: [
      {question: 'Why do opaque objects cast shadows?', answer: 'Because light travels in straight lines and cannot bend around an opaque object that blocks it.'},
      {question: 'Classify clear glass, tracing paper, and plywood as transparent, translucent, or opaque.', answer: 'Clear glass: transparent; tracing paper: translucent; plywood: opaque.'},
      {question: 'What is the angle of reflection if the angle of incidence is 50°?', answer: '50° (since i = r).'},
      {question: 'State the Sun-Earth-Moon order during a lunar eclipse.', answer: 'Sun → Earth → Moon.'},
      {question: 'When is your outdoor shadow shortest during a sunny day?', answer: 'Around midday (noon), when the Sun sits highest overhead.'},
      {question: 'Why is it unsafe to look straight at a solar eclipse?', answer: 'Intense focused sunlight can permanently burn and damage the retina of the eye.'},
    ],
  },
  {
    id: 'jss1-basic-science-t3-s3',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'basic-science',
    order: 6,
    title: 'Heat Transfer Basics',
    summary: 'Everyday introduction to conduction, convection, and radiation, good conductors vs insulators, thermal expansion, and keeping cool in tropical homes.',
    readMinutes: 11,
    notes: [
      'Heat always flows naturally from **HOTTER → COOLER** regions.',
      'Three modes: **Conduction** (solids), **Convection** (liquids & gases), **Radiation** (waves — no medium needed).',
      'Most solids, liquids, and gases **expand when heated** and **contract when cooled**.',
    ],
    introduction:
      'Why do overhead electric cables sag slightly lower on a scorching Abuja afternoon than on a chilly Harmattan morning? Why do kitchen pots use metal bottoms and wooden handles? **Heat transfer and expansion** answer both in one neat lesson!',
    definitions: [
      {term: 'Conduction', meaning: 'Heat travelling through **solids** (fast in metals like copper & aluminium).'},
      {term: 'Convection', meaning: 'Heat spreading through **liquids/gases** as warm fluid rises and cool fluid sinks.'},
      {term: 'Radiation', meaning: 'Heat travelling as **infrared waves** across air or vacuum (like sunlight reaching Earth).'},
      {term: 'Thermal Expansion', meaning: 'Increase in **size/length** of a substance when heated.'},
    ],
    formulas: [
      {label: 'Surface Radiation Rule', expression: 'Dark/Black = Strong Absorber  |  White/Shiny = Strong Reflector', notes: 'Light-coloured clothing and silvered thermos walls **keep heat out or in**.'},
    ],
    sections: [
      {
        heading: 'Expansion Gaps in Bridges & Railways',
        paragraphs: [
          'Engineers deliberately leave small **expansion gaps** in steel railway tracks, concrete bridges, and slightly slack power lines so hot Nigerian summers never buckle steel or snap cables!',
        ],
      },
      {
        heading: 'Designing Cool Nigerian Homes',
        paragraphs: [
          'Cross-ventilation windows let cool air enter low while warm air exits high (**convection**). Bright/light roofs reflect sunlight (**radiation**), and thick ceilings slow downward heat flow (**insulation**).',
        ],
      },
    ],
    typesList: [
      {name: 'Good Conductors', description: 'Copper, aluminium, iron, steel.', example: 'Cooking pots, pressing iron soleplate.'},
      {name: 'Good Insulators', description: 'Wood, plastic, rubber, wool, trapped air.', example: 'Pot handles, foam coolers, blankets.'},
      {name: 'Radiant Heat', description: 'Needs zero particles to travel.', example: 'Sun warming your skin; campfire warmth.'},
    ],
    characteristics: [
      'Metals conduct rapidly; **air and plastics** insulate well.',
      'Boiling water circulates mainly by **convection currents**.',
      'Thermos flask blocks **all three** modes using a vacuum and silvered walls.',
    ],
    advantages: [
      'Smart use of conductors, insulators, and light colours saves cooking fuel and keeps homes comfortable.',
    ],
    disadvantages: [
      'Uncontrolled thermal expansion cracks glass jars poured with boiling water or warps tight metal rails.',
    ],
    table: {
      title: 'Quick Comparison of Heat Transfer Modes',
      headers: ['Mode', 'Where It Happens', 'Everyday Example'],
      rows: [
        ['Conduction', 'Mainly solid metals', 'Hot soup warming metal spoon handle'],
        ['Convection', 'Liquids & gases', 'Hot air rising above a cooker; sea breeze'],
        ['Radiation', 'Through vacuum or air', 'Sunlight warming a rooftop'],
      ],
    },
    diagram: {
      title: 'All Three Modes in One Boiling Pot',
      ascii:
        '            ~~~ Rising steam & rolling water (CONVECTION)\n' +
        '               [    SOUP POT    ]=== Handle (CONDUCTION)\n' +
        '   Warmth to ->  \\____________/  <- Warmth to face\n' +
        '    side (RAD.)       ^^^^          (RADIATION)\n' +
        '                    [ FLAME ]',
      description: 'Single pot illustration showing conduction into the handle, convection rolling inside the soup, and radiation felt beside the stove.',
    },
    workedExamples: [
      {
        problem: 'Explain why a stuck metal lid on a glass jam jar loosens when dipped briefly in warm water.',
        steps: [
          'Metals expand faster than glass when heated.',
          'The warm metal lid enlarges slightly more than the glass neck, loosening its grip.',
        ],
        answer: 'Thermal expansion widens the metal lid slightly more than the glass, making it easy to unscrew.',
      },
    ],
    keyPoints: [
      'Heat travels **hot → cold** by **conduction (solids), convection (fluids), radiation (waves)**.',
      'Use **conductors** to heat fast; **insulators** to protect hands and keep drinks cool.',
      '**Dark** absorbs heat; **white/shiny** reflects heat.',
      'Leave **expansion gaps** in rails, bridges, and sag in electric wires.',
    ],
    topicSummary: 'Heat moves from warmer to cooler regions by conduction, convection, and radiation. Understanding conductors, insulators, surface colour, and thermal expansion explains cooking utensils, home cooling, thermos flasks, and bridge expansion joints.',
    practiceQuestions: [
      {question: 'Name the three modes of heat transfer.', answer: 'Conduction, convection, and radiation.'},
      {question: 'Give two examples of heat insulators used in the kitchen.', answer: 'Wood and plastic (e.g., saucepan handles, pot mats).'},
      {question: 'Which mode transfers heat from the Sun across space to Earth?', answer: 'Radiation.'},
      {question: 'Why are gaps left between sections of steel railway lines?', answer: 'To give room for thermal expansion during hot weather so tracks do not bend or buckle.'},
      {question: 'Why should rooms have upper ventilators?', answer: 'Warm light air rises and escapes through high vents while cool fresh air enters below (convection).'},
      {question: 'Which cools slower in sunlight: a black-painted tank or a white-painted water tank?', answer: 'White absorbs less solar radiation, so water inside a white tank stays cooler longer.'},
    ],
  },
  {
    id: 'jss1-basic-science-t3-s4',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'basic-science',
    order: 7,
    title: 'Space, Planets & Earth Motion',
    summary: 'Solar system planets in order, Earth’s rotation (day/night, 24 h) vs revolution (seasons/year, 365¼ days), Moon phases, and safe space science.',
    readMinutes: 12,
    notes: [
      'Our **Solar System** centres on the **Sun** (a star) orbited by **8 planets**.',
      'Order: **Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune**.',
      '**Rotation** (24 h spin on tilted axis) → **day & night**; **Revolution** (365¼ days around Sun) → **year & seasons**.',
    ],
    introduction:
      'Wait — why does sunrise greet Nigeria every morning while California sleeps in midnight darkness? Earth is spinning like a gentle top at over 1,600 km/h while simultaneously racing around the Sun once every year!',
    definitions: [
      {term: 'Solar System', meaning: 'The **Sun** together with the **8 planets, moons, asteroids, and comets** orbiting it.'},
      {term: 'Rotation', meaning: 'Earth’s spin on its own **tilted axis (23.5°)** once every **24 hours**, causing **day & night**.'},
      {term: 'Revolution', meaning: 'Earth’s curved orbit around the **Sun** once every **365¼ days (1 year)**, causing **seasons**.'},
      {term: 'Natural Satellite', meaning: 'Object orbiting a planet — Earth’s natural satellite is the **Moon**.'},
    ],
    formulas: [
      {label: 'Planet Order Mnemonic', expression: 'My Very Educated Mother Just Served Us Noodles', notes: 'Mercury • Venus • Earth • Mars • Jupiter • Saturn • Uranus • Neptune.'},
    ],
    sections: [
      {
        heading: 'Rocky Inner Planets vs Giant Outer Planets',
        paragraphs: [
          'The four **inner planets** (Mercury, Venus, Earth, Mars) are small and rocky. The four **outer planets** (Jupiter, Saturn, Uranus, Neptune) are huge gas/ice giants — **Jupiter** is the largest planet, **Saturn** gleams with bright icy rings, and **Earth** is the only known planet supporting life!',
        ],
      },
      {
        heading: 'Seasons in Nigeria & Around the World',
        paragraphs: [
          'Because Earth’s axis tilts by **23.5°**, as Earth orbits the Sun different regions receive more direct sunlight across the year — producing four seasons (spring, summer, autumn, winter) in temperate lands and **wet (rainy) & dry (Harmattan) seasons** across tropical Nigeria.',
        ],
      },
    ],
    typesList: [
      {name: 'Inner Rocky Planets', description: 'Mercury, Venus, Earth, Mars.', example: 'Venus is hottest (thick CO₂); Mars is the Red Planet.'},
      {name: 'Outer Giant Planets', description: 'Jupiter, Saturn, Uranus, Neptune.', example: 'Jupiter (largest); Saturn (famous rings).'},
      {name: 'Phases of the Moon', description: 'Changing sunlit portion seen over **~29.5 days**.', example: 'New Moon → Crescent → First Quarter → Full Moon.'},
    ],
    characteristics: [
      'A **star** (Sun) emits its own light; a **planet** reflects sunlight.',
      'Earth rotates **West → East**, so the Sun appears to rise in the **East** and set in the **West**.',
      'Leap years add **February 29** every 4 years to catch up the extra **¼ day × 4 = 1 day**.',
    ],
    advantages: [
      'Space satellites power Nigerian GPS maps, weather forecasts, banking networks, and TV broadcasts.',
    ],
    disadvantages: [
      'Space junk and extreme cosmic radiation threaten astronauts and orbiting satellites.',
    ],
    table: {
      title: 'Earth’s Two Main Motions',
      headers: ['Motion', 'Path & Duration', 'Main Result'],
      rows: [
        ['Rotation', 'Spins on 23.5° axis (24 hours)', 'Day and night; sunrise/sunset'],
        ['Revolution', 'Orbits the Sun (365¼ days)', 'One year, leap year, seasons'],
      ],
    },
    diagram: {
      title: 'Order of the Eight Planets Around the Sun',
      ascii:
        '  (SUN)  o   O   @   o   (  J  )  -(S)-   o   o\n' +
        '        Mer Ven Ear Mar   Jup     Sat   Ura Nep\n' +
        '       [ Inner Rocky ]   [   Outer Gas/Ice Giants   ]',
      description: 'Schematic solar system strip listing the Sun and eight planets ordered into inner rocky and outer giant groups.',
    },
    workedExamples: [
      {
        problem: 'Explain why Nigeria adds an extra day (29th February) every four years.',
        steps: [
          'One complete revolution of Earth takes **365¼ days**, not 365 exact days.',
          'Over 4 years, the quarter-days add up: ¼ × 4 = **1 full extra day**.',
        ],
        answer: 'To keep our calendar synced with Earth’s true 365¼-day orbit around the Sun.',
      },
    ],
    keyPoints: [
      'Order: **Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune**.',
      '**Rotation (24 h)** → day & night; **Revolution (365¼ days)** → year & seasons.',
      'Earth spins **West → East** (Sun rises East, sets West).',
      'Satellites aid **weather forecasting, GPS, telecoms, and TV**.',
    ],
    topicSummary: 'Our solar system comprises the Sun and eight planets orbiting in gravity’s grip. Earth’s 24-hour rotation brings day and night, while its tilted 365¼-day revolution drives years, leap years, and seasons.',
    practiceQuestions: [
      {question: 'List the eight planets in order from the Sun.', answer: 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.'},
      {question: 'Distinguish between rotation and revolution of the Earth.', answer: 'Rotation is spinning on its own axis (24 h, day/night); revolution is orbiting the Sun (365¼ days, year/seasons).'},
      {question: 'Name the largest planet and the ringed planet.', answer: 'Largest: Jupiter; famous rings: Saturn.'},
      {question: 'Why does the Sun appear to rise in the East and set in the West?', answer: 'Because Earth rotates from West to East.'},
      {question: 'What is the difference between a star and a planet?', answer: 'A star produces its own light and heat (like the Sun), while a planet reflects starlight.'},
      {question: 'Give two ways artificial satellites help daily life in Nigeria.', answer: 'Weather forecasting, phone/internet communication, TV broadcast, or GPS navigation.'},
    ],
  },
  {
    id: 'jss1-basic-science-t3-s5',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'basic-science',
    order: 8,
    title: 'Water Purification & Conservation',
    summary: 'Sources of water, waterborne diseases, household & town purification steps (filtration, boiling, chlorination, distillation), and saving water.',
    readMinutes: 11,
    notes: [
      '**Potable water** is **colourless, odourless, tasteless**, and free of **germs & toxic chemicals**.',
      'Household treatment: **Settling/Alum → Filtration → Boiling (or Chlorination)**.',
      'Boiling kills **harmful germs** (typhoid, cholera, dysentery) — clear water is NOT always safe to drink!',
    ],
    introduction:
      'A sparkling crystal stream can still hide invisible bacteria causing **cholera** or **typhoid fever**! Knowing how to purify drinking water safely — and conserve every precious drop during dry seasons — saves lives across communities.',
    definitions: [
      {term: 'Potable Water', meaning: 'Water that is **clean, pure enough, and completely safe for human drinking**.'},
      {term: 'Coagulation (Alum)', meaning: 'Adding **alum** so tiny muddy particles clump together and sink (**sedimentation**).'},
      {term: 'Chlorination', meaning: 'Adding a tiny controlled dose of **chlorine** to kill disease-causing **microbes**.'},
    ],
    formulas: [
      {label: 'Waterworks Treatment Pipeline', expression: 'Intake -> Coagulation (Alum) -> Sedimentation -> Filtration -> Chlorination -> Storage', notes: 'Wait **after chlorination** or boil briskly for at least **1–3 minutes** before drinking!'},
    ],
    sections: [
      {
        heading: 'Three Easy Home Purification Methods',
        paragraphs: [
          '**Boiling** kills virtually all bacteria, viruses, and parasites safely without chemicals. **Filtration** (clean cloth, ceramic/sand filter) removes mud and worms. **WaterGuard / chlorine drops** disinfect large drums cheaply during emergencies.',
        ],
      },
      {
        heading: 'Simple Water Conservation Habits',
        paragraphs: [
          'Fix dripping taps promptly (one drip wastes thousands of litres a year!), turn off the tap while brushing teeth, harvest **rainwater** in covered tanks, and reuse clean vegetable-rinse water to water garden flowers.',
        ],
      },
    ],
    typesList: [
      {name: 'Natural Water Sources', description: 'Rain, rivers, lakes, springs, wells/boreholes.', example: 'Borehole water is filtered naturally through rock.'},
      {name: 'Filtration + Boiling', description: 'Removes solid dirt THEN kills living microbes.', example: 'Safe home preparation of well water.'},
      {name: 'Distillation', description: 'Boiling + condensing — produces ultra-pure water.', example: 'Lab solutions & car batteries (flat taste for drinking).'},
    ],
    characteristics: [
      'Pure water freezes at **0 °C** and boils at **100 °C**.',
      '**Hard water** resists lathering with soap; **soft water** lathers easily.',
      'Always store treated water in **clean, covered containers** using a ladle — never dip hands inside!',
    ],
    advantages: [
      'Safe water dramatically slashes child mortality from cholera, typhoid, and diarrhoea.',
    ],
    disadvantages: [
      'Boiling requires cooking fuel; too much chlorine gives an unpleasant smell/taste.',
    ],
    table: {
      title: 'Home Water Purification Methods Compared',
      headers: ['Method', 'Removes Dirt/Mud?', 'Kills Germs?', 'Best Use'],
      rows: [
        ['Settling / Alum', 'Yes (heavy silt)', 'No', 'First step for muddy river water'],
        ['Sand / Cloth Filtration', 'Yes', 'Partially/No', 'Clearing suspended particles'],
        ['Boiling', 'No', 'Yes (all germs)', 'Everyday safe home drinking water'],
        ['Chlorination', 'No', 'Yes (bacteria)', 'Town waterworks & emergencies'],
        ['Distillation', 'Yes', 'Yes', 'Laboratories & batteries'],
      ],
    },
    diagram: {
      title: 'Municipal Water Treatment Steps',
      ascii:
        '  [ River ] --> [ + Alum ] --> [ Settle ] --> [ Sand Filter ] --> [ + Chlorine ] --> [ Tap ]\n' +
        '                (clump mud)   (silt sinks)   (clear water)      (kills germs)      (Safe!)',
      description: 'Horizontal pipeline diagram tracing raw river water through alum coagulation, sedimentation, sand filtration, and chlorination to household taps.',
    },
    workedExamples: [
      {
        problem: 'A village collects slightly muddy river water for drinking. Put these steps in the correct order: Boil, Filter, Add alum & settle, Store covered.',
        steps: [
          '1. Add alum & let silt settle to the bottom.',
          '2. Pour carefully and filter out remaining particles.',
          '3. Boil briskly to kill invisible bacteria/parasites.',
          '4. Cool and store in a clean covered vessel.',
        ],
        answer: 'Add alum & settle → Filter → Boil → Cool & store covered.',
      },
    ],
    keyPoints: [
      '**Clear water ≠ safe water** — invisible microbes can still lurk inside.',
      'Town stages: **Alum/Coagulation → Sedimentation → Filtration → Chlorination**.',
      '**Boiling** is the simplest reliable germ-killer at home.',
      'Fix **leaking taps**, harvest rainwater, and store drinking water **covered**.',
    ],
    topicSummary: 'Safe potable water requires removing suspended dirt (alum/settling/filtration) and killing invisible germs (boiling/chlorination). Smart storage and fixing leaks conserve precious clean water for entire communities.',
    practiceQuestions: [
      {question: 'What is potable water?', answer: 'Water that is clean, colourless, odourless, and completely safe for human drinking.'},
      {question: 'State the role of alum in water treatment.', answer: 'It causes tiny suspended mud particles to clump together and settle to the bottom (coagulation).'},
      {question: 'Why does town water receive a tiny dose of chlorine?', answer: 'To kill harmful disease-causing bacteria and germs.'},
      {question: 'Name two waterborne diseases prevented by drinking boiled water.', answer: 'Cholera and typhoid fever (also dysentery).'},
      {question: 'Give two ways students can conserve water at home or school.', answer: 'Turn off taps while brushing teeth/soaping hands and promptly report/repair leaking taps.'},
      {question: 'Why is filtration alone not enough to make river water safe to drink?', answer: 'Microscopic bacteria and viruses pass straight through filter paper/sand; water still needs boiling or chlorination.'},
    ],
  },
  {
    id: 'jss1-basic-science-t3-s6',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'basic-science',
    order: 9,
    title: 'Disease Vectors & Prevention',
    summary: 'How vectors transmit malaria, sleeping sickness, cholera, and river blindness, lifecycle interruption, mosquito control, and community hygiene.',
    readMinutes: 12,
    notes: [
      'A **vector** is a living organism (often an insect/rodent) that **carries and spreads germs** from host to host.',
      'Key Nigerian pairs: **Female Anopheles mosquito → Malaria**; **Housefly → Cholera/Typhoid**; **Tsetse fly → Sleeping sickness**.',
      'Break the **transmission cycle**: sleep under **ITNs (treated nets)**, drain **stagnant water**, cover food!',
    ],
    introduction:
      'One tiny **female Anopheles mosquito** does not cause malaria by itself — it acts as a flying syringe carrying microscopic *Plasmodium* parasites directly into human blood! Stop the **vector**, and you stop the disease before it starts!',
    definitions: [
      {term: 'Vector', meaning: 'Living carrier (e.g. mosquito, fly, rat) that **transfers disease germs** without always falling sick itself.'},
      {term: 'Pathogen', meaning: 'Microscopic germ (virus, bacterium, protozoan) that **actually causes the disease**.'},
      {term: 'Stagnant Water', meaning: 'Still, trapped rainwater in gutters, tins, or tyres where **mosquito larvae breed**.'},
    ],
    formulas: [
      {label: 'Disease Spread Chain', expression: 'Pathogen (Germ)  +  Vector (Carrier)  +  Susceptible Host  =  Disease', notes: 'Remove **any one link** (e.g., wipe out vector breeding) to break the outbreak!'},
    ],
    sections: [
      {
        heading: 'Beating Malaria in Nigeria',
        paragraphs: [
          'Only the **female** Anopheles mosquito drinks blood (to mature eggs). Sleep nightly under **insecticide-treated nets (ITNs)**, fit wire mesh on windows, clear bushes, empty old tyres/tins holding rainwater, and seek rapid **blood testing** instead of guessing drugs when fever hits!',
        ],
      },
      {
        heading: 'Stopping Houseflies & Cockroaches',
        paragraphs: [
          'Houseflies walk from uncovered toilets/refuse heaps straight onto uncovered food, depositing germs for **cholera, typhoid, and dysentery**. Always **cover food**, keep dustbins shut, wash hands with soap, and use clean covered toilets.',
        ],
      },
    ],
    typesList: [
      {name: 'Female Anopheles Mosquito', description: 'Transmits *Plasmodium* (malaria).', example: 'Breeds in still rainwater pools.'},
      {name: 'Housefly', description: 'Mechanical carrier on hairy legs/wings.', example: 'Spreads cholera, typhoid, diarrhoea.'},
      {name: 'Tsetse Fly & Blackfly', description: 'Biting flies in savannah/riverine zones.', example: 'Tsetse → sleeping sickness; Blackfly → river blindness.'},
      {name: 'Rats / Fleas', description: 'Rodent pests contaminating food stores.', example: 'Spreads Lassa fever (Mastomys rat) & plague.'},
    ],
    characteristics: [
      'A **vector** is the *taxi*; a **pathogen** is the *dangerous passenger*!',
      'Mosquito larvae breathe air at water surface — a thin oil film or draining kills them.',
      'Good **environmental sanitation** is cheaper and safer than treating epidemics.',
    ],
    advantages: [
      'Vector control slashes hospital bills, saves lives, and cuts missed school days.',
    ],
    disadvantages: [
      'Indiscriminate heavy pesticide spraying can harm beneficial bees, fish, and contaminate crops.',
    ],
    table: {
      title: 'Common Disease Vectors in Nigeria',
      headers: ['Vector', 'Disease Transmitted', 'Where It Breeds', 'Best Prevention'],
      rows: [
        ['Female Anopheles mosquito', 'Malaria', 'Stagnant clean water', 'ITN nets, drain pools, window screens'],
        ['Aedes mosquito', 'Yellow / Dengue fever', 'Old tyres, cans, flower pots', 'Empty containers, cover drums'],
        ['Housefly', 'Cholera, typhoid, dysentery', 'Refuse dumps, open toilets', 'Cover food & bins, clean toilets'],
        ['Tsetse fly', 'Sleeping sickness', 'Shady riverbanks & bush', 'Clear thick brush, traps, repellent'],
        ['Mastomys rat', 'Lassa fever', 'Unsealed food stores', 'Seal food tight, keep homes tidy'],
      ],
    },
    diagram: {
      title: 'Breaking the Malaria Transmission Cycle',
      ascii:
        '   [ Infected Human ] --(bite)--> [ Female Anopheles ]\n' +
        '           ^                                |\n' +
        '           |        X  USE ITN NET!  X      v\n' +
        '     [ Healthy Child ] <----(bite)---- [ Parasite grows ]',
      description: 'Cycle linking infected host, mosquito vector, and healthy child — showing how sleeping under an ITN net breaks transmission.',
    },
    workedExamples: [
      {
        problem: 'After heavy rain, your school compound has open paint cans holding water and uncovered dustbins attracting flies. Predict two diseases that could spread and give two fixes.',
        steps: [
          'Open cans with stagnant water breed mosquitoes → **malaria / yellow fever**.',
          'Uncovered bins breed houseflies → **cholera / typhoid**.',
          'Fixes: empty/turn cans upside down and put tight lids on bins.',
        ],
        answer: 'Diseases: malaria and cholera. Fixes: empty/clear stagnant containers and tightly cover all refuse bins.',
      },
    ],
    keyPoints: [
      '**Vector** = living carrier; **Pathogen** = germ causing illness.',
      '**Female Anopheles → Malaria**; **Housefly → Cholera/Typhoid**; **Tsetse → Sleeping sickness**.',
      'Rats (**Mastomys**) spread **Lassa fever** — always seal dried food tightly.',
      'Use **ITNs**, clear stagnant water, cover food, and wash hands with soap.',
    ],
    topicSummary: 'Disease vectors such as mosquitoes, houseflies, tsetse flies, blackflies, and rodents spread deadly pathogens. Breaking breeding and biting cycles through ITNs, drainage, covered food, and clean sanitation protects whole communities.',
    practiceQuestions: [
      {question: 'Distinguish between a vector and a pathogen.', answer: 'A pathogen is the microscopic germ causing disease; a vector is the living carrier (like a mosquito) that transfers it.'},
      {question: 'Which specific mosquito transmits malaria?', answer: 'The female Anopheles mosquito.'},
      {question: 'Name two diseases carried mechanically by houseflies.', answer: 'Cholera and typhoid fever (also dysentery).'},
      {question: 'State the vector for (a) sleeping sickness, (b) Lassa fever.', answer: '(a) Tsetse fly; (b) Mastomys rat.'},
      {question: 'Give three practical ways to reduce mosquito breeding around your home.', answer: 'Drain stagnant gutters/puddles, clear bushes around houses, and empty/dispose of old tyres, tins, and bottles.'},
      {question: 'Why should leftover garri, rice, and bread always be kept inside tightly sealed containers?', answer: 'To prevent contamination by houseflies, cockroaches, and rats carrying cholera or Lassa fever.'},
    ],
  },
  {
    id: 'jss1-basic-science-t3-s7',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'basic-science',
    order: 10,
    title: 'Science Projects & Review',
    summary: 'Designing fair-test JSS1 science projects, building a pinhole camera/simple filter, recording accurate lab data, and cross-term revision map.',
    readMinutes: 11,
    notes: [
      'A strong **science project** states a **clear aim, hypothesis, materials, fair-test steps, data table, and honest conclusion**.',
      'Control **all variables except ONE** (independent variable) so results stay scientifically valid.',
      'JSS1 capstone links **Living Things, Cells, Health, Matter, Separation, Energy, Forces, Light, Heat, Space, Water & Vectors**.',
    ],
    introduction:
      'Congratulations on completing your entire **JSS1 Basic Science** journey! Now it is time to step into the shoes of a young Nigerian inventor — turning classroom notes into hands-on projects like a **cardboard pinhole camera**, **sand water filter**, or **solar oven**!',
    definitions: [
      {term: 'Independent Variable', meaning: 'The **one factor you deliberately change** in an experiment (e.g. amount of sunlight).'},
      {term: 'Dependent Variable', meaning: 'The **result you measure** (e.g. seedling height in cm).'},
      {term: 'Controlled Variable', meaning: 'Factors kept **strictly identical** so the test stays fair (soil, pot, water volume).'},
    ],
    formulas: [
      {label: 'Lab Report Structure', expression: 'Title -> Aim -> Hypothesis -> Materials -> Method -> Results -> Conclusion', notes: 'Always include **units** (cm, g, s, °C, N, J) in every data table header!'},
    ],
    sections: [
      {
        heading: 'Three Great Low-Cost JSS1 Projects',
        paragraphs: [
          '1. **Layered Sand-Gravel-Charcoal Filter**: tests how muddy water clears physically (note: still needs boiling!). 2. **Cardboard Pinhole Camera**: proves straight-line light travel with an inverted tracing-paper image. 3. **Bean Germination Fair Test**: compares light vs dark growth across 7 days with neat bar charts.',
        ],
      },
      {
        heading: 'JSS1 Full-Year Quick Review',
        paragraphs: [
          '**Term 1** grounded you in science safety, life processes (MR NIGER D), cells, puberty hygiene, balanced diet, and pollution. **Term 2** built matter, changes, mixtures, separation, energy, renewables, and forces. **Term 3** connected machines, light, heat, planets, clean water, and disease vectors.',
        ],
      },
    ],
    typesList: [
      {name: 'Model Building', description: 'Shows scientific principles physically.', example: 'Pinhole camera, simple circuit torch, solar system mobile.'},
      {name: 'Fair-Test Investigation', description: 'Measures effect of changing one variable.', example: 'Does surface roughness affect toy-car stopping distance?'},
      {name: 'Survey / Field Audit', description: 'Records real community observations safely.', example: 'Mapping school waste bins to propose 3Rs.'},
    ],
    characteristics: [
      'Honest data — never invent or erase unexpected readings.',
      'Neat labelled diagrams drawn in **pencil** with straight ruler lines.',
      'Clear **safety check** completed before heating, cutting, or testing.',
    ],
    advantages: [
      'Hands-on projects build critical thinking, teamwork, creativity, and exam confidence.',
    ],
    disadvantages: [
      'Skipping controls or writing sloppy observations makes conclusions unreliable.',
    ],
    table: {
      title: 'JSS1 Basic Science Year-End Revision Map',
      headers: ['Term', 'Core Themes', 'Signature Formula / Mnemonic'],
      rows: [
        ['First Term', 'Safety, Life, Cells, Puberty, Diet, Pollution', 'MR NIGER D  |  Acid → Water  |  3Rs'],
        ['Second Term', 'Matter, Changes, Mixtures, Energy, Forces', 'W = m × g  |  Renewable vs Fossil'],
        ['Third Term', 'Machines, Light, Heat, Space, Water, Vectors', 'F-L-E  |  ∠i = ∠r  |  MVEMJSUN'],
      ],
    },
    diagram: {
      title: 'Simple Fair-Test Project Blueprint',
      ascii:
        '  [ Aim ] --> [ Change 1 thing ] --> [ Measure result ]\n' +
        '                 (Independent)           (Dependent)\n' +
        '                      |\n' +
        '         Keep ALL other factors EQUAL (Controlled!)\n' +
        '                      v\n' +
        '          [ Table / Chart ] --> [ Honest Conclusion ]',
      description: 'Flowchart illustrating how independent, dependent, and controlled variables connect to produce a trustworthy scientific conclusion.',
    },
    workedExamples: [
      {
        problem: 'A student tests whether hot water dissolves sugar faster than cold water. Name the independent, dependent, and two controlled variables.',
        steps: [
          'Deliberately changed: **water temperature** (hot vs cold).',
          'Measured outcome: **time taken to dissolve completely (seconds)**.',
          'Kept identical: **equal water volume**, **equal mass/size of sugar**, same stirring speed.',
        ],
        answer: 'Independent: temperature; Dependent: dissolving time (s); Controlled: water volume & sugar mass (same stirring).',
      },
    ],
    keyPoints: [
      'Change **ONLY one variable** (independent) for a fair test.',
      'Always label **units** inside data tables and draw diagrams neatly with a **pencil**.',
      'Report what **actually happened** — unexpected results teach science too!',
      'Review **MR NIGER D, F-L-E, ∠i = ∠r, W = m × g, 3Rs, and MVEMJSUN** for JSS1 exams.',
    ],
    topicSummary: 'Successful JSS1 science projects combine safe planning, single-variable fair tests, honest data tables, and clear conclusions — unifying a full year of Biology, Chemistry, Physics, Earth, and Health foundations.',
    practiceQuestions: [
      {question: 'Define independent variable in a science experiment.', answer: 'The one factor the experimenter deliberately changes to test its effect.'},
      {question: 'Why must controlled variables be kept constant?', answer: 'So the test is fair and we know only the independent variable caused any change in the result.'},
      {question: 'List the standard headings of a simple science project report.', answer: 'Title, Aim, Hypothesis, Materials, Method/Procedure, Results/Observations, and Conclusion.'},
      {question: 'A student designs a sand-charcoal filter for muddy water. What extra step is needed before drinking it?', answer: 'Boiling (or chlorination) to kill microscopic germs.'},
      {question: 'In a test comparing plant growth in sun vs shade, name one dependent variable.', answer: 'Height of the plant measured in centimetres (or number of leaves).'},
      {question: 'State the three key safety rules when building electrical or cardboard lab models.', answer: 'Handle scissors/cutters carefully, use low-voltage batteries (never mains sockets!), and keep workspace tidy.'},
    ],
  },
];
