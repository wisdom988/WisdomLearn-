import type {LessonTopic} from '../../types';

export const PHY_JSS1_T1_TOPICS: LessonTopic[] = [
  {
    id: 'jss1-physics-t1-s1',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'physics',
    order: 2,
    title: 'Introduction to Physics & Scope',
    summary: 'Exploring what Physics studies (matter, energy, forces, motion), major branches, Nigerian real-world applications, and STEM careers.',
    readMinutes: 11,
    notes: [
      '**Physics** studies **matter, energy, and how they interact** — answering *HOW* and *WHY* the universe works!',
      'Major branches: **Mechanics, Heat, Light/Optics, Sound, Electricity/Magnetism, Modern Physics**.',
    ],
    introduction:
      'How do aeroplanes soar above clouds, solar panels charge phones, echoes bounce off hills, and light bulbs brighten rooms? Every single miracle of technology runs on **Physics** — the fundamental science of motion, force, and energy!',
    definitions: [
      {term: 'Physics', meaning: 'Branch of science investigating **matter, energy, forces, space, time, and their interactions**.'},
      {term: 'Mechanics', meaning: 'Branch studying **forces, motion, speed, work, and machines**.'},
      {term: 'Optics & Acoustics', meaning: '**Optics** studies light/lenses; **Acoustics** studies sound waves.'},
    ],
    formulas: [
      {label: 'Physics Core Triangle', expression: 'Matter  <--->  Forces  <--->  Energy', notes: 'Physics turns observations into clean predictive **equations and SI units**.'},
    ],
    sections: [
      {
        heading: 'Physics All Around Nigeria',
        paragraphs: [
          'Kainji hydroelectric turbines, smartphone antennas, solar mini-grids, car brakes, hospital X-ray scanners, eyeglasses, and ceiling fans all apply core Physics principles every single second!',
        ],
      },
    ],
    typesList: [
      {name: 'Mechanics', description: 'Motion, gravity, levers, pulleys.', example: 'Buses, bridges, cranes.'},
      {name: 'Heat & Waves', description: 'Temperature, sound, light, mirrors.', example: 'Flasks, cameras, music.'},
      {name: 'Electricity & Modern', description: 'Circuits, magnets, solar, atoms.', example: 'Phones, grid power, X-rays.'},
    ],
    characteristics: [
      'Physics relies heavily on **accurate measurement** and **mathematics**.',
      'Laws discovered in a school lab apply equally on Mars and distant stars!',
      'Physics underpins Engineering, Aviation, Robotics, Medicine, and Architecture.',
    ],
    advantages: [
      'Drives modern transport, clean electricity, telecoms, and life-saving diagnostics.',
    ],
    disadvantages: [
      'Poor engineering or careless misuse of nuclear/electrical power creates severe hazards.',
    ],
    table: {
      title: 'Branches of Physics & Everyday Examples',
      headers: ['Branch', 'Focus', 'Everyday Device'],
      rows: [
        ['Mechanics', 'Force & motion', 'Car brakes, see-saw, lift'],
        ['Thermal / Heat', 'Heat & temperature', 'Thermos flask, fridge, engine'],
        ['Optics / Light', 'Light & lenses', 'Spectacles, camera, mirror'],
        ['Electricity', 'Charge & magnetism', 'Fan, bulb, solar panel, phone'],
      ],
    },
    diagram: {
      title: 'Physics Connecting Everyday Careers',
      ascii: '  [PHYSICS] ---> Civil/Electrical Engineering | Aviation | Medicine/Radiology | Telecoms/IT',
      description: 'Every major technical profession rests on foundational Physics mastery.',
    },
    workedExamples: [
      {
        problem: 'Match each Nigerian device to its **branch of Physics**: *(a) eye glasses, (b) ceiling fan motor, (c) car radiator, (d) school drum.*',
        steps: [
          'Glasses bend light → **Optics**.',
          'Fan turns electricity into spinning magnets → **Electricity & Magnetism**.',
          'Radiator cools hot engine → **Heat / Thermal Physics**.',
          'Drum vibrates air → **Sound / Acoustics**.',
        ],
        answer: '(a) Optics, (b) Electricity/Magnetism, (c) Heat, (d) Sound.',
      },
    ],
    keyPoints: [
      'Physics investigates matter, energy, forces, and their interactions.',
      'Six key branches: Mechanics, Heat, Light, Sound, Electricity/Magnetism, Modern Physics.',
      'Accurate measurement and SI units anchor every Physics law.',
      'Strong Physics opens Engineering, Aviation, Medical Physics, and Tech careers.',
    ],
    topicSummary: 'Physics reveals the mathematical laws connecting matter, force, and energy behind modern technology.',
    practiceQuestions: [
      {question: 'Define Physics clearly.', answer: 'The branch of science that studies matter, energy, forces, and the interactions between them.'},
      {question: 'Name four major branches of Physics.', answer: 'Mechanics, Heat (Thermal), Optics (Light), Sound (Acoustics), Electricity & Magnetism, Modern Physics.'},
      {question: 'Match each to a branch of Physics: (a) electric iron, (b) microscope, (c) bicycle brakes.', answer: '(a) Electricity & Heat, (b) Optics/Light, (c) Mechanics.'},
      {question: 'Give three career paths that rely strongly on Physics.', answer: 'Electrical/mechanical/civil engineer, pilot, medical radiologist, telecom engineer, physicist, architect.'},
      {question: 'State one way Physics helps Nigerian healthcare.', answer: 'X-ray machines, ultrasound/MRI scanners, laser eye surgery, and clean solar power for rural clinics.'},
      {question: 'Why does Physics use Mathematics extensively?', answer: 'To express laws precisely, make exact predictions, and calculate engineering values reliably.'},
    ],
  },
  {
    id: 'jss1-physics-t1-s2',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'physics',
    order: 3,
    title: 'Measurement & SI Units',
    summary: 'Distinguishing fundamental (base) vs derived quantities, memorising SI units & symbols, and applying metric prefixes cleanly.',
    readMinutes: 12,
    notes: [
      'Fundamental trio to master first: **Length = metre (`m`)**, **Mass = kilogram (`kg`)**, **Time = second (`s`)**, **Temp = kelvin (`K`)**, **Current = ampere (`A`)**!',
      'A physical measurement **ALWAYS needs BOTH a number AND a unit** (`5 m`, NEVER bare `5`!)!',
    ],
    introduction:
      'Saying *"The classroom is 8 long"* means nothing — `8` metres? `8` steps? `8` kilometres? Using the universal **SI (International System) units** ensures engineers in Abuja, London, and Tokyo build parts that fit perfectly!',
    definitions: [
      {term: 'Fundamental (Base) Quantity', meaning: 'Independent basic quantity **not built from others** (`length, mass, time, temperature, electric current, amount, luminous intensity`).'},
      {term: 'Derived Quantity', meaning: 'Quantity built by **combining base quantities** (`area = m²`, `volume = m³`, `speed = m/s`, `density = kg/m³`, `force = N`).'},
      {term: 'SI Unit', meaning: 'Globally agreed standard unit of measurement (*Système International*).'},
    ],
    formulas: [
      {label: 'Classic Derived Examples', expression: 'Area = L×W (m²)  |  Speed = d/t (m/s)  |  Density = m/V (kg/m³)  |  Force = m×a (N)', notes: 'Check **`kg`** (NOT gram!) is the official SI unit of **mass**!'},
    ],
    sections: [
      {
        heading: 'Common Prefixes Made Easy',
        paragraphs: [
          '**`kilo` (k) = `1,000`** (`1 km = 1,000 m`). **`centi` (c) = `1/100`** (`100 cm = 1 m`). **`milli` (m) = `1/1,000`** (`1,000 mm = 1 m`). **`Mega` (M) = `1,000,000`**.',
        ],
      },
    ],
    typesList: [
      {name: 'Fundamental Quantities', description: 'Length (m), Mass (kg), Time (s), Temp (K), Current (A).', example: 'Base building blocks.'},
      {name: 'Derived Quantities', description: 'Area, volume, speed, density, force, power.', example: 'Combined from base units.'},
    ],
    characteristics: [
      'Unit symbols stay **singular and unpunctuated** (`10 kg`, NOT `10 kgs.`!).',
      'Proper-name units use **capital symbol** (`N` Newton, `J` Joule, `W` Watt, `A` Ampere).',
      'Never drop units inside final Physics answers.',
    ],
    advantages: [
      'Global SI standard eliminates dangerous spacecraft and medicine conversion blunders.',
    ],
    disadvantages: [
      'Mixing `cm` with `m` inside one formula ruins answers by factors of 100 or 10,000!',
    ],
    table: {
      title: 'Key Fundamental Quantities & SI Units',
      headers: ['Quantity', 'SI Unit', 'Symbol'],
      rows: [
        ['Length', 'metre', 'm'],
        ['Mass', 'kilogram', 'kg'],
        ['Time', 'second', 's'],
        ['Temperature', 'kelvin', 'K'],
        ['Electric Current', 'ampere', 'A'],
      ],
    },
    diagram: {
      title: 'Building Derived Units From Base Units',
      ascii: '  [Length: m]  ÷  [Time: s]  ===>  [Speed: m/s]\n  [Length: m]  ×  [Length: m] ===> [Area:  m^2]',
      description: 'Derived quantities combine fundamental quantities mathematically.',
    },
    workedExamples: [
      {
        problem: 'Classify each as **fundamental or derived**: *(a) mass, (b) area, (c) time, (d) speed*, and state its SI unit.',
        steps: [
          '(a) **Fundamental** — `kg`.',
          '(b) **Derived** (`m × m`) — `m²`.',
          '(c) **Fundamental** — `s`.',
          '(d) **Derived** (`m ÷ s`) — `m/s`.',
        ],
        answer: 'Mass (fund, kg), Area (der, m²), Time (fund, s), Speed (der, m/s).',
      },
    ],
    keyPoints: [
      'Every measurement needs a number + exact SI unit.',
      'Official SI mass unit is **kilogram (`kg`)**, not gram.',
      'Derived units combine base units (`m², m³, m/s, kg/m³`).',
      'Never add plural `-s` to SI symbols (`5 m`, NOT `5 ms`).',
    ],
    topicSummary: 'Fundamental and derived SI units give science one exact, universal measurement language.',
    practiceQuestions: [
      {question: 'State the SI unit and symbol for: length, mass, time, and temperature.', answer: 'Metre (m), kilogram (kg), second (s), kelvin (K).'},
      {question: 'Distinguish between fundamental and derived quantities with two examples each.', answer: 'Fundamental stand alone (length, mass, time); derived combine base units (area, speed, density, force).'},
      {question: 'Convert 2.5 km to metres and 450 g to kilograms.', answer: '2,500 m; 0.45 kg.'},
      {question: 'Why is the official SI symbol for 15 kilograms written "15 kg" rather than "15 kgs."?', answer: 'SI unit symbols never take plural "s" or full stops.'},
      {question: 'Give the derived SI unit of (a) volume, (b) speed, (c) density.', answer: '(a) m³, (b) m/s, (c) kg/m³.'},
      {question: 'Explain why writing only "24" as an exam answer for length is wrong.', answer: 'Without a unit (mm, cm, m, km), the physical size is completely meaningless.'},
    ],
  },
  {
    id: 'jss1-physics-t1-s3',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'physics',
    order: 4,
    title: 'Length, Area & Volume Measuring',
    summary: 'Using metre rules, tape rules, measuring cylinders, and water-displacement method for irregular solids cleanly without parallax.',
    readMinutes: 12,
    notes: [
      'Read rulers & liquid meniscus **straight at `90°` eye level** to kill **parallax error**!',
      'Irregular stone volume = **`V₂ − V₁`** (**displacement method** in a measuring cylinder)!',
    ],
    introduction:
      'Finding the length of a desk takes one ruler — yet how do you measure the exact volume of a **bumpy granite stone**? Using **Archimedes’ water displacement**, Physics measures *any* tricky shape cleanly in seconds!',
    definitions: [
      {term: 'Metre Rule / Tape Rule', meaning: 'Length tools reading down to **`1 mm (0.1 cm)`** (tape bends around curved waists/trees!).'},
      {term: 'Parallax Error', meaning: 'False reading caused by viewing a scale marker from a **slanted angle** instead of perpendicularly.'},
      {term: 'Displacement Method', meaning: 'Submerging an insoluble irregular solid in water and subtracting **`V_final − V_initial`**.'},
    ],
    formulas: [
      {label: 'Regular & Irregular Volume', expression: 'Cuboid: V = L×W×H   |   Irregular Solid: V = V₂ − V₁   |   1 mL = 1 cm³', notes: 'Always tie the stone gently on a thin string so zero water splashes out!'},
    ],
    sections: [
      {
        heading: 'Zero-End Check on Worn Wooden Rulers',
        paragraphs: [
          'If a ruler’s `0` end is chipped, start at **`1.0 cm`** cleanly and **subtract `1.0 cm`** from your final reading! E.g., starts `1.0`, ends `14.6` → true length = **`13.6 cm`**.',
        ],
      },
    ],
    typesList: [
      {name: 'Regular Solids', description: 'Measure sides & apply formula (`L×W×H`).', example: 'Bricks, boxes, cubes.'},
      {name: 'Irregular Solids', description: 'Water displacement (`V₂ − V₁`).', example: 'Stones, keys, shells.'},
      {name: 'Liquids', description: 'Measuring cylinder (read bottom of meniscus!).', example: 'Water, kerosene.'},
    ],
    characteristics: [
      'Lower stones gently down tilted cylinders to avoid splashing water drops.',
      'Estimate **irregular leaf area** by tracing onto **1 cm² grid paper** and counting full + ≥½ squares!',
      '`1 litre = 1,000 mL = 1,000 cm³`.',
    ],
    advantages: [
      'Displacement measures bumpy stones, coins, and keys with zero complicated calculus.',
    ],
    disadvantages: [
      'Water displacement fails for solids that **float** (unless weighted) or **dissolve** (sugar/salt)!',
    ],
    table: {
      title: 'Picking the Best Measuring Instrument',
      headers: ['Object to Measure', 'Best Tool'],
      rows: [
        ['Length of exercise book', '30 cm ruler / metre rule'],
        ['Waist or tree circumference', 'Flexible tape rule'],
        ['Volume of milk / oil', 'Measuring cylinder'],
        ['Volume of bumpy stone', 'Cylinder + water displacement'],
      ],
    },
    diagram: {
      title: 'Water Displacement Method for a Stone',
      ascii: '   |  40  |         |  55  |  <-- V2 = 55 cm3\n   |~~~~~~|   +     |~~~~~~|\n   |  V1  | (stone) | (OO) |  <-- Stone Volume = 55 - 40 = 15 cm3!',
      description: 'The water level jumps upward by the exact volume occupied by the submerged stone.',
    },
    workedExamples: [
      {
        problem: 'Water sits at `35 cm³` in a cylinder. After gently lowering a brass key inside, the meniscus rises to `47 cm³`. Find the key’s volume.',
        steps: [
          '`V_key = V₂ − V₁`.',
          '`47 − 35 = 12 cm³` (which equals `12 mL`).',
        ],
        answer: '12 cm³.',
      },
    ],
    keyPoints: [
      'Eliminate parallax by reading scales strictly perpendicular at eye level.',
      'Subtract starting mark if measuring from a worn ruler’s `1.0 cm` mark.',
      'Irregular solid volume = `V₂ − V₁` (only for sinking insoluble solids).',
      '`1 mL = 1 cm³`; `1 L = 1,000 cm³`.',
    ],
    topicSummary: 'Proper rulers, grid tracing, meniscus reading, and displacement measure every shape accurately.',
    practiceQuestions: [
      {question: 'A pencil sits from the 2.0 cm mark to the 16.5 cm mark on a metre rule. What is its true length?', answer: '16.5 − 2.0 = 14.5 cm.'},
      {question: 'Define parallax error and state how to avoid it.', answer: 'Apparent shift in reading when viewed at an angle; avoid by keeping eye directly perpendicular to the mark/meniscus.'},
      {question: 'A stone drops into 50 cm³ of water, lifting the level to 68 cm³. Find its volume.', answer: '68 − 50 = 18 cm³.'},
      {question: 'Why can you NOT use plain water displacement directly to find the volume of a sugar cube?', answer: 'Sugar dissolves in water, changing the liquid volume falsely.'},
      {question: 'How would you estimate the area of an irregular hibiscus leaf?', answer: 'Trace its outline onto 1 cm² graph paper and count all full squares plus squares at least half covered.'},
      {question: 'Convert 2.5 L into cm³.', answer: '2.5 × 1,000 = 2,500 cm³.'},
    ],
  },
  {
    id: 'jss1-physics-t1-s4',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'physics',
    order: 5,
    title: 'Mass, Weight & Density Intro',
    summary: 'Separating mass (kg, constant) from weight (N = mg, gravity-dependent) and calculating density (`ρ = m/V`) predicting floating vs sinking.',
    readMinutes: 12,
    notes: [
      '**Mass (`kg`)** stays **CONSTANT everywhere** (Earth & Moon)! **Weight (`N = mg`)** **changes with gravity**!',
      '**Density = Mass ÷ Volume** (`water = 1.0 g/cm³ = 1,000 kg/m³`): **lighter floats, denser sinks**!',
    ],
    introduction:
      'Why does a tiny **iron nail sink** instantly while a giant **plastic bottle floats**, and why do astronauts bounce effortlessly on the Moon? Comparing **mass, weight, and density** answers both mysteries with crisp beauty!',
    definitions: [
      {term: 'Mass (m)', meaning: 'Quantity of **matter** inside an object (**scalar**, unit **`kg`**, measured on **beam/digital balance**).'},
      {term: 'Weight (W)', meaning: '**Gravitational pull** acting on mass (**vector**, unit **Newton `N`**, measured on **spring balance**).'},
      {term: 'Density (ρ)', meaning: '**Mass per unit volume** (**`ρ = m / V`**, unit **`g/cm³`** or **`kg/m³`**).'},
    ],
    formulas: [
      {label: 'Weight & Density Equations', expression: 'W = m × g  (g ≈ 10 N/kg on Earth)   |   ρ = m / V   |   1 g/cm³ = 1,000 kg/m³', notes: 'Cover the variable you want inside the `m / (ρ × V)` triangle!'},
    ],
    sections: [
      {
        heading: 'Floating vs Sinking Rule',
        paragraphs: [
          'Pure water density = **`1.0 g/cm³`**. Wood (`~0.6`), ice (`~0.92`), and palm oil (`~0.9`) **FLOAT**! Iron (`~7.9`), glass (`~2.5`), and gold (`~19.3`) **SINK**!',
        ],
      },
    ],
    typesList: [
      {name: 'Mass Tools', description: 'Beam balance, lever balance, electronic top-pan.', example: 'Reads grams / kg.'},
      {name: 'Weight Tools', description: 'Spring balance / Newton meter.', example: 'Reads Newtons (N).'},
    ],
    characteristics: [
      'A `60 kg` student has mass **`60 kg`** on both Earth & Moon — weight drops from **`600 N`** on Earth to **`~96 N`** on Moon!',
      'Cutting a gold bar in half leaves its **density completely unchanged** (same material!).',
      'Watch unit pairs: `g` with `cm³` → `g/cm³`; `kg` with `m³` → `kg/m³`.',
    ],
    advantages: [
      'Density identifies pure metals (fake gold test!) and designs floating ships.',
    ],
    disadvantages: [
      'Everyday speech wrongly says *"my weight is 50 kg"* — scientifically `50 kg` is **mass**!',
    ],
    table: {
      title: 'Mass vs Weight Comparison',
      headers: ['Feature', 'Mass', 'Weight'],
      rows: [
        ['Meaning', 'Amount of matter', 'Pull of gravity on matter'],
        ['SI Unit', 'kilogram (kg)', 'Newton (N)'],
        ['Instrument', 'Beam / digital balance', 'Spring balance'],
        ['Changes on Moon?', 'NO (stays constant!)', 'YES (~⅙ of Earth)'],
      ],
    },
    diagram: {
      title: 'Density Formula Triangle',
      ascii: '            /   \\\n           /  m  \\\n          /-------\\\n         / ρ  |  V \\\n        /_____|_____\\   m = ρ×V | ρ = m/V | V = m/ρ',
      description: 'Match mass in g with volume in cm³, OR kg with m³.',
    },
    workedExamples: [
      {
        problem: 'A wooden block of mass `120 g` has volume `200 cm³`. Calculate (a) its density, (b) whether it floats in water (`1.0 g/cm³`).',
        steps: [
          '`ρ = m / V = 120 / 200 = 0.60 g/cm³` (`= 600 kg/m³`).',
          'Since `0.60 < 1.0`, it is **less dense than water → FLOATS!**',
        ],
        answer: '(a) 0.60 g/cm³; (b) Floats in water.',
      },
    ],
    keyPoints: [
      'Mass (`kg`, constant) uses beam balance; Weight (`N = mg`, varies) uses spring balance.',
      '`Density = mass / volume` (`1 g/cm³ = 1,000 kg/m³`).',
      'Objects less dense than water (`<1.0 g/cm³`) float; denser sink.',
      'Density stays identical for any piece of the same pure material.',
    ],
    topicSummary: 'Separating constant mass from gravity-driven weight and calculating density predicts floating, sinking, and purity.',
    practiceQuestions: [
      {question: 'State four differences between mass and weight.', answer: 'Definition (matter vs gravity pull), unit (kg vs N), instrument (beam vs spring balance), location (constant vs varies).'},
      {question: 'Calculate the Earth weight of a 12 kg bag of garri (g = 10 N/kg).', answer: 'W = 12 × 10 = 120 N.'},
      {question: 'A stone of mass 90 g has volume 30 cm³. Find its density in g/cm³ and kg/m³.', answer: 'ρ = 90/30 = 3.0 g/cm³ = 3,000 kg/m³.'},
      {question: 'Will a cube of density 0.85 g/cm³ float or sink in pure water? Explain.', answer: 'Float, because its density (0.85) is less than water’s density (1.0 g/cm³).'},
      {question: 'If an astronaut takes a 5 kg tool to the Moon, what is its mass on the Moon?', answer: 'Still 5 kg (mass never changes with gravity).'},
      {question: 'If a pure iron bar is sawed cleanly in half, what happens to its density?', answer: 'It stays exactly the same (density depends on material, not chunk size).'},
    ],
  },
  {
    id: 'jss1-physics-t1-s5',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'physics',
    order: 6,
    title: 'States of Matter (Physical View)',
    summary: 'Connecting kinetic particle motion, Brownian motion, cohesion/adhesion, surface tension, capillarity, and thermal expansion across solids/liquids/gases.',
    readMinutes: 12,
    notes: [
      '**Cohesion** = attraction between **LIKE** molecules (water→water); **Adhesion** = attraction between **DIFFERENT** molecules (water→glass)!',
      '**Capillarity** lifts lamp oil up wicks and water up narrow xylem stems!',
    ],
    introduction:
      'How do **pond skaters walk on water**, why do **rail tracks leave tiny gap spaces**, and why does **smoke wiggle randomly** in sunlight? Physical properties of matter all spring straight from microscopic **molecular forces & motion**!',
    definitions: [
      {term: 'Brownian Motion', meaning: 'Random zig-zag jiggling of smoke/pollen specks bombarded invisibly by fast moving air/water molecules.'},
      {term: 'Surface Tension', meaning: 'Elastic *skin-like* effect across a liquid surface caused by inward **cohesive forces** (*insect walking on pond, round droplets*).'},
      {term: 'Cohesion vs Adhesion', meaning: '**Cohesion** pulls matching molecules together; **Adhesion** sticks molecules to *different* walls (*chalk sticking to blackboard!*).'},
      {term: 'Capillarity', meaning: 'Spontaneous rise or fall of liquid inside **very narrow tubes** (*lamp wick, blotting paper, tree stems*).'},
    ],
    formulas: [
      {label: 'Meniscus Shape Clue', expression: 'Adhesion > Cohesion → Concave U-curve (Water!)   |   Cohesion > Adhesion → Convex dome (Mercury!)', notes: 'Classic Physics practical diagram!'},
    ],
    sections: [
      {
        heading: 'Thermal Expansion in Everyday Engineering',
        paragraphs: [
          'Solids, liquids, and gases **expand when heated**! Bridges include **expansion joints**, railway lines leave **small gaps**, and overhead electric cables sag slightly — preventing buckling on scorching afternoons or snapping in chilly Harmattan nights!',
        ],
      },
    ],
    typesList: [
      {name: 'Surface Tension', description: 'Floating needle, spherical raindrops.', example: 'Broken easily by adding soap!'},
      {name: 'Capillarity', description: 'Wicks drawing kerosene, towels drying hands.', example: 'Narrower tube → higher rise!'},
      {name: 'Brownian Motion', description: 'Direct visible proof molecules move nonstop!', example: 'Smoke cell under microscope.'},
    ],
    characteristics: [
      'Gases expand **far more** than liquids; liquids expand more than solids.',
      'Adding soap/detergent **reduces water surface tension**, helping water clean greasy cloth!',
      'Bimetallic strips bend on heating — powering thermostats in electric irons.',
    ],
    advantages: [
      'Capillarity waters tall trees; bimetallic strips regulate electric iron temperature safely.',
    ],
    disadvantages: [
      'Unallowed thermal expansion buckles steel rails and cracks hot glass tumblers!',
    ],
    table: {
      title: 'Water vs Mercury Inside a Glass Tube',
      headers: ['Liquid', 'Dominant Force', 'Meniscus Shape', 'Capillary Action'],
      rows: [
        ['Water', 'Adhesion > Cohesion', 'Concave (curves down)', 'Rises up narrow glass'],
        ['Mercury', 'Cohesion > Adhesion', 'Convex (domes up)', 'Depressed slightly'],
      ],
    },
    diagram: {
      title: 'Expansion Gap Preventing Rail Buckling',
      ascii: '  [===== Rail 1 =====]  ||  [===== Rail 2 =====]\n                        ^ tiny gap absorbs hot-day growth!',
      description: 'Without gaps, hot summer steel bends sideways violently causing derailments.',
    },
    workedExamples: [
      {
        problem: 'Explain why a **razor blade or paperclip can float gently on still water** yet sinks immediately if a drop of **liquid soap** touches the water.',
        steps: [
          'Still water’s **surface tension** acts like a stretched elastic film supporting the light blade.',
          'Soap breaks cohesive attraction, **slashing surface tension** → blade **sinks instantly!**',
        ],
        answer: 'Surface tension holds the blade up; soap weakens cohesion and collapses surface tension.',
      },
    ],
    keyPoints: [
      'Brownian motion proves gas/liquid molecules move randomly non-stop.',
      'Cohesion = like molecules; Adhesion = unlike molecules.',
      'Surface tension shrinks with soap/heat; capillarity drives wicks & towels.',
      'Expansion gaps protect bridges, rails, and power cables from temperature swings.',
    ],
    topicSummary: 'Molecular motion and cohesion/adhesion explain Brownian zig-zags, surface tension, capillarity, and thermal expansion.',
    practiceQuestions: [
      {question: 'Define Brownian motion and state what it proves about matter.', answer: 'Random zig-zag motion of visible specks hit by invisible air/liquid molecules; proves molecules move constantly.'},
      {question: 'Distinguish between cohesive and adhesive forces with one everyday example each.', answer: 'Cohesion joins like molecules (water drops sticking together); adhesion joins unlike molecules (water wetting glass, paint on wall).'},
      {question: 'Why does water form a concave meniscus in glass while mercury forms a convex dome?', answer: 'Water adhesion to glass exceeds cohesion; mercury cohesion exceeds adhesion to glass.'},
      {question: 'Give two everyday examples of capillarity.', answer: 'Kerosene rising up a lantern wick, water soaking into a towel/blotting paper, or sap climbing plant stems.'},
      {question: 'Why are small gaps left between concrete slabs on bridges and steel railway tracks?', answer: 'To allow safe expansion on hot sunny days without buckling or cracking.'},
      {question: 'How does adding soap help water clean oily clothes better?', answer: 'Soap lowers water’s surface tension so water spreads deeply into fabric fibres.'},
    ],
  },
  {
    id: 'jss1-physics-t1-s6',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'physics',
    order: 7,
    title: 'Time Measurement & Clocks',
    summary: 'Measuring time intervals in SI seconds (`s`), reading analogue/digital clocks & stopwatches, and simple pendulum period (`T = t/N`).',
    readMinutes: 11,
    notes: [
      'Official SI unit of time is the **second (`s`)** — **`1 min = 60 s`**, **`1 hour = 3,600 s`**, **`1 day = 86,400 s`**!',
      'To find accurate **pendulum period `T`**, time **`20` swings** and divide: **`T = Total time / 20`**!',
    ],
    introduction:
      'Race sprints, school bells, heartbeats, and falling stones all depend on **exact time measurement** — from ancient sundials and swinging pendulums to modern digital stopwatches and atomic clocks accurate to a billionth of a second!',
    definitions: [
      {term: 'Second (s)', meaning: 'Base SI unit of time.'},
      {term: 'Simple Pendulum', meaning: 'Small heavy **bob** suspended on a light inextensible string swinging smoothly back-and-forth.'},
      {term: 'One Complete Oscillation', meaning: 'Full **there-and-back** swing returning to the starting side (e.g., `A → B → A`).'},
      {term: 'Period (T)', meaning: 'Time taken for **one complete oscillation** (`T = t / N`, unit **`s`**).'},
    ],
    formulas: [
      {label: 'Pendulum Period & Time Conversions', expression: 'T = t / N   |   1 h = 60 min = 3,600 s', notes: 'Timing 20 swings divides human reaction-time error by **20×**!'},
    ],
    sections: [
      {
        heading: 'What Actually Changes a Pendulum’s Period?',
        paragraphs: [
          'Only **LENGTH** of the string changes period (longer string = **slower swing / larger `T`**!). Changing **bob mass** or slight swing width makes **virtually ZERO difference**!',
        ],
      },
    ],
    typesList: [
      {name: 'Analogue / Digital Clocks', description: 'Everyday wall/wrist timing.', example: '12-h vs 24-h format.'},
      {name: 'Stopwatch / Timer', description: 'Precision lab & sprint timing (`0.01 s`).', example: '100 m dash, pendulum lab.'},
      {name: 'Atomic Clock', description: 'Ultra-precise modern global standard.', example: 'GPS satellites.'},
    ],
    characteristics: [
      'Start counting **"zero"** on release — count **"1"** only when the bob returns to the start side!',
      'Keep pendulum swing angle **small (`<10°`)** for smooth regular timing.',
      'Convert `24-hour` time easily: `14:30 = 2:30 PM`.',
    ],
    advantages: [
      'Timing multiple oscillations cancels human stopwatch start/stop slips dramatically.',
    ],
    disadvantages: [
      'Counting half-swings (`A→B`) instead of full cycles (`A→B→A`) cuts your measured period wrongly in **half**!',
    ],
    table: {
      title: 'Standard Time Conversion Reference',
      headers: ['Unit', 'Equivalent'],
      rows: [
        ['1 minute', '60 seconds (s)'],
        ['1 hour', '60 min = 3,600 s'],
        ['1 day', '24 hours = 86,400 s'],
        ['1 week', '7 days'],
      ],
    },
    diagram: {
      title: 'One Complete Pendulum Oscillation',
      ascii: '        /  |  \\\n       /   |   \\\n      A    O    B      Full cycle = A -> O -> B -> O -> A!',
      description: 'Swinging from left extreme A across to B and back to A equals ONE complete period T.',
    },
    workedExamples: [
      {
        problem: 'A student times **`20` complete oscillations** of a simple pendulum at `32.0 s`. Calculate its **period `T`**.',
        steps: [
          'Formula: `T = t / N`.',
          '`T = 32.0 / 20 = 1.60 s`.',
        ],
        answer: 'T = 1.60 s.',
      },
    ],
    keyPoints: [
      'SI unit of time is the second (`s`); `1 h = 3,600 s`.',
      'One oscillation is a full round-trip (`A → B → A`).',
      'Period `T = t / N`; always time multiple swings (e.g., 20) to slash error.',
      'Only string **length** (not bob mass!) alters pendulum period.',
    ],
    topicSummary: 'Consistent stopwatches, SI second conversions, and multi-swing pendulum timing anchor accurate motion physics.',
    practiceQuestions: [
      {question: 'Convert 2 hours 15 minutes into seconds.', answer: '(2×3,600) + (15×60) = 7,200 + 900 = 8,100 s.'},
      {question: 'Define the period (T) of a simple pendulum.', answer: 'The time taken for one complete back-and-forth oscillation.'},
      {question: 'A pendulum completes 10 full swings in 18.0 s. Calculate its period.', answer: 'T = 18.0 / 10 = 1.80 s.'},
      {question: 'Why do students time 20 swings instead of just 1 swing?', answer: 'To reduce percentage error caused by human stopwatch reaction time.'},
      {question: 'If you replace a steel bob with a heavier brass bob on the exact same length string, how does T change?', answer: 'It stays essentially unchanged (period depends on length, not bob mass!).'},
      {question: 'Convert 16:45 (24-hour clock) into standard 12-hour PM time.', answer: '4:45 PM.'},
    ],
  },
  {
    id: 'jss1-physics-t1-s7',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'physics',
    order: 8,
    title: 'Lab Safety & Scientific Errors',
    summary: 'Physics laboratory safety rules (electricity, optics, weights) and mastering accuracy, precision, zero error, parallax error, and repeat averaging.',
    readMinutes: 11,
    notes: [
      'Never touch **electrical circuits with wet hands**, look directly at the **Sun through lenses**, or drop heavy weights on toes!',
      'Always take **repeat readings and calculate the mean** to reduce **random errors**!',
    ],
    introduction:
      'Safe hands keep every lab fun — and honest careful measuring keeps every number trustworthy! Combining **smart Physics safety habits** with **error awareness** prepares you for top practical scores from JSS1 straight through WAEC.',
    definitions: [
      {term: 'Zero Error', meaning: 'Consistent bias where an instrument needle/scale fails to read **`0`** before measuring begins.'},
      {term: 'Parallax Error', meaning: 'Reading error from viewing pointers/scales off-angle rather than perpendicularly.'},
      {term: 'Human Reaction Error', meaning: 'Slight random delay (~0.2 s) between eyes seeing an event and fingers pressing a stopwatch.'},
      {term: 'Average (Mean)', meaning: 'Sum of repeated trials divided by number of trials (`improves reliability!`).'},
    ],
    formulas: [
      {label: 'True Reading & Mean Formula', expression: 'True = Observed − Zero Error   |   Mean = (x₁ + x₂ + x₃) / 3', notes: 'Discard a wild outlier only after repeating and confirming the mistake!'},
    ],
    sections: [
      {
        heading: 'Four Essential Physics Lab Safety Rules',
        paragraphs: [
          '1. **Dry hands** near sockets/batteries; switch power OFF before rewiring. 2. **Never stare at sunlight** through mirrors/convex lenses (blinds retina instantly!). 3. Keep walkways clear of bags and swinging pendulums. 4. Handle hot water/glass with heat-safe tongs.',
        ],
      },
    ],
    typesList: [
      {name: 'Systematic / Zero Error', description: 'Same offset every trial (calibrate/subtract!).', example: 'Spring balance starts at +0.5 N.'},
      {name: 'Random Error', description: 'Scattered above/below true value (repeat & average!).', example: 'Stopwatch reaction time.'},
      {name: 'Parallax Error', description: 'Angled eye viewpoint (view perpendicularly!).', example: 'Reading metre rule sideways.'},
    ],
    characteristics: [
      'Never force stiff knobs or over-stretch delicate springs past their elastic limit.',
      'Report anomalies honestly — never invent pretty fake lab numbers.',
      'Record raw measurements in neat **tables with units inside headers**.',
    ],
    advantages: [
      'Safety + honest error checks build reliable experimental results with zero injuries.',
    ],
    disadvantages: [
      'Ignoring a `+1 mm` zero error shifts every single trial wrongly.',
    ],
    table: {
      title: 'Common Lab Errors & How to Fix Them',
      headers: ['Error', 'Type', 'Simple Fix'],
      rows: [
        ['Zero error on balance', 'Systematic', 'Reset to zero or subtract offset'],
        ['Parallax on ruler', 'Viewing error', 'Keep eye strictly straight (90°)'],
        ['Reaction time on stopwatch', 'Random', 'Time 20 swings & take mean'],
      ],
    },
    diagram: {
      title: 'Safe Physics Bench Checklist',
      ascii: '  [Dry Hands] + [Switch OFF to Rewire] + [Eye Perpendicular] + [3 Trials Mean] = Safe & Accurate!',
      description: 'Combining safety discipline with repeat readings earns top practical grades.',
    },
    workedExamples: [
      {
        problem: 'A spring balance reads **`0.4 N`** even with nothing hanging on it. When a block hangs, it reads **`4.9 N`**. Find the true weight.',
        steps: [
          'Zero error = **`+0.4 N`**.',
          'True weight = `Observed − Zero Error = 4.9 − 0.4 = 4.5 N`.',
        ],
        answer: '4.5 N.',
      },
    ],
    keyPoints: [
      'Always keep hands dry around electricity and never stare at the Sun through lenses.',
      'Subtract zero error from observed readings (`True = Obs − Zero`).',
      'Read scales straight at `90°` to prevent parallax error.',
      'Repeat trials and average to shrink random errors.',
    ],
    topicSummary: 'Safety habits, zero-error corrections, perpendicular readings, and repeat averaging produce trustworthy Physics results.',
    practiceQuestions: [
      {question: 'State three essential safety rules inside a school Physics laboratory.', answer: 'Dry hands near electricity, switch off before changing circuits, never view the Sun through lenses/mirrors, clear bags from aisles.'},
      {question: 'A ruler is chipped at zero so students begin measuring at 1.0 cm and read 12.4 cm. What is the true length?', answer: '12.4 − 1.0 = 11.4 cm.'},
      {question: 'A student records three pendulum times: 16.2 s, 16.0 s, and 16.4 s. Calculate the mean time.', answer: '(16.2 + 16.0 + 16.4) / 3 = 16.2 s.'},
      {question: 'Explain why you must NEVER aim a convex magnifying lens at the Sun toward someone’s eye.', answer: 'It concentrates sunlight rays sharply to a hot focus, causing severe permanent eye burns or blindness.'},
      {question: 'Differentiate between zero error and parallax error.', answer: 'Zero error: instrument fails to read 0 before starting. Parallax error: false reading from looking at a scale at an angle.'},
      {question: 'Why does repeating an experiment three times and averaging improve reliability?', answer: 'Random fluctuations above and below the true value partially cancel each other out.'},
    ],
  },
];
