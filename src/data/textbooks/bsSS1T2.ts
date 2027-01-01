import type {LessonTopic} from '../../types';

export const BS_SS1_T2_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-basic-science-t2-s1',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'basic-science',
    order: 1,
    title: 'Thermal Physics & Phase Changes',
    summary: 'Distinguishing heat from temperature, conduction/convection/radiation transfer, thermal expansion, specific heat capacity, and latent heat during phase changes.',
    readMinutes: 15,
    notes: ['During melting or boiling, **temperature stays completely CONSTANT** while absorbed heat breaks intermolecular bonds!'],
    introduction:
      'Why does a metal spoon burn your fingers inside hot pepper soup while a wooden ladle stays cool? **Thermal physics** explains how heat moves, expands bridges, boils kettles, and cools your skin through sweating.',
    definitions: [
      {term: 'Temperature', meaning: 'Measure of average kinetic energy of particles (SI unit: **kelvin, K**; also °C).'},
      {term: 'Heat (Thermal Energy)', meaning: 'Energy flowing spontaneously from a **hotter body to a cooler body** (unit: **Joule, J**).'},
      {term: 'Conduction', meaning: 'Heat transfer through vibrating particles in solids with no bulk flow (fastest in metals).'},
      {term: 'Convection', meaning: 'Heat transfer by bulk circulation of **liquids and gases** driven by density differences.'},
      {term: 'Radiation', meaning: 'Heat transfer by **infrared electromagnetic waves**—needs NO medium (travels through vacuum of space!).'},
      {term: 'Latent Heat', meaning: 'Hidden heat absorbed or released during a **change of state** with **zero temperature change**.'},
    ],
    formulas: [
      {label: 'Sensible Heat Equation', expression: 'Q = m × c × ΔT', notes: 'c = specific heat capacity (water ≈ 4,200 J/kg·K).'},
      {label: 'Latent Heat & Kelvin Conversion', expression: 'Q = m × L   |   T(K) = t(°C) + 273', notes: 'Use L_f for melting/freezing and L_v for boiling/condensing.'},
    ],
    sections: [
      {
        heading: 'Preventing Real-World Expansion Damage',
        paragraphs: ['Solids expand when heated—engineers leave **expansion gaps** in railway rails and bridges, sag overhead power cables slightly so winter cold won’t snap them, and use **bimetallic strips** inside electric iron thermostats.'],
      },
      {
        heading: 'How a Thermos (Vacuum) Flask Beats All 3 Heat Transfers',
        paragraphs: ['The **vacuum wall** blocks conduction & convection; **silvered shiny surfaces** reflect radiation; and the **insulated plastic stopper** stops rising hot air currents!'],
      },
    ],
    typesList: [
      {name: 'Conduction', description: 'Solids pass vibrations atom-to-atom.', example: 'Heating steel frying pan handle.'},
      {name: 'Convection', description: 'Warm less-dense fluid rises; cool sinks.', example: 'Sea breeze & AC vents placed high.'},
      {name: 'Radiation', description: 'Infrared waves across empty space.', example: 'Sunlight warming Earth.'},
      {name: 'Phase Changes', description: 'Solid ↔ Liquid ↔ Gas at fixed melting/boiling plateaus.', example: 'Ice melting at 0 °C.'},
    ],
    characteristics: [
      'Dull black surfaces absorb and radiate heat best; shiny silver reflects best.',
      'Evaporation causes cooling because fastest energetic molecules escape first.',
      'Water has a huge specific heat capacity, moderating coastal climates.',
    ],
    advantages: [
      'Thermos flasks and insulating roofs keep drinks hot or rooms cool cheaply.',
      'Bimetallic thermostats prevent overheating in irons and kettles.',
    ],
    disadvantages: [
      'Uncontrolled thermal expansion buckles bridges and cracks glass jars.',
    ],
    table: {
      title: 'Three Heat Transfer Modes',
      headers: ['Mode', 'Medium Needed?', 'How Heat Moves', 'Everyday Example'],
      rows: [
        ['Conduction', 'Yes (mostly solids)', 'Particle vibration + free electrons', 'Metal spoon warming in tea'],
        ['Convection', 'Yes (fluids only)', 'Warm rising / cool sinking currents', 'Boiling water pot, sea breeze'],
        ['Radiation', 'NO (works in vacuum)', 'Infrared EM waves', 'Sun heating roof sheets'],
      ],
    },
    diagram: {
      title: 'Heating Curve of Water (Flat Phase Plateaus)',
      ascii: 'Temp (°C)\n 100 |            /----------  (Boiling: Latent heat Lv)\n     |           /\n   0 |   /------/              (Melting: Latent heat Lf)\n     +------------------------> Heat Added (Q)',
      description: 'Flat horizontal shelves show latent heat breaking bonds without raising thermometer temperature.',
    },
    workedExamples: [
      {
        problem: 'How much heat energy warms 2 kg of water from 25 °C to 75 °C? (c = 4,200 J/kg·°C).',
        steps: [
          'ΔT = 75 − 25 = **50 °C**.',
          'Q = m × c × ΔT = 2 × 4,200 × 50 = **420,000 J (420 kJ)**.',
        ],
        answer: 'Q = 420,000 J (420 kJ).',
      },
    ],
    keyPoints: [
      'Q = mcΔT applies when temperature changes; Q = mL applies on flat phase-change plateaus.',
      'Conduction (solids), Convection (fluids), Radiation (vacuum infrared).',
      'Black matte surfaces absorb/emit well; shiny silver reflects radiation.',
    ],
    topicSummary: 'Heat transfer modes, thermal expansion, specific heat, and latent heat explain everyday cooking, cooling, climates, and thermos insulation.',
    practiceQuestions: [
      {question: 'Convert 27 °C and 100 °C to kelvin (K).', answer: '27 + 273 = 300 K; 100 + 273 = 373 K.'},
      {question: 'Why does the temperature of boiling water stay constant at 100 °C even while heating continues?', answer: 'Added heat supplies latent heat of vaporization to break intermolecular attractions instead of raising kinetic energy.'},
      {question: 'Calculate the heat needed to melt 0.5 kg of ice at 0 °C (Lf = 336,000 J/kg).', answer: 'Q = mL = 0.5 × 336,000 = 168,000 J (168 kJ).'},
      {question: 'Why are houses in hot sunny regions often painted white or light cream?', answer: 'Light shiny surfaces reflect radiant infrared heat instead of absorbing it, keeping rooms cooler.'},
      {question: 'Explain why air conditioners are mounted near the top of a room wall.', answer: 'Cool air is denser and sinks downward, pushing warm air up to be cooled in a smooth convection loop.'},
      {question: 'How does a vacuum flask minimize conduction, convection, and radiation?', answer: 'Vacuum stops conduction & convection; silvered walls reflect radiation; insulating lid stops rising air loss.'},
    ],
  },
  {
    id: 'ss1-basic-science-t2-s2',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'basic-science',
    order: 2,
    title: 'Waves, Light, Sound & EM Spectrum',
    summary: 'Connecting wave speed, wavelength, and frequency with sound echoes, reflection/refraction of light, and practical uses across the electromagnetic spectrum.',
    readMinutes: 15,
    notes: ['Sound needs a **material medium** (cannot travel through space!); light and all EM waves travel at **3 × 10⁸ m/s** in vacuum!'],
    introduction:
      'Every phone call, rainbow, hospital X-ray, and guitar chord travels as a **wave**—transferring **energy and information** across space without transporting matter permanently.',
    definitions: [
      {term: 'Wave', meaning: 'Disturbance transferring energy through a medium or space without net movement of matter.'},
      {term: 'Transverse Wave', meaning: 'Oscillations are **perpendicular** to wave travel direction (light, water ripples, EM waves).'},
      {term: 'Longitudinal Wave', meaning: 'Oscillations are **parallel** to wave travel via compressions & rarefactions (sound).'},
      {term: 'Wavelength (λ)', meaning: 'Distance between two consecutive identical points (crest to crest, unit **m**).'},
      {term: 'Frequency (f)', meaning: 'Number of complete wave cycles passing per second (unit **Hertz, Hz**).'},
      {term: 'Refraction', meaning: 'Bending of a light ray as it changes speed passing obliquely into a new medium (air → glass).'},
    ],
    formulas: [
      {label: 'Universal Wave Equation', expression: 'v = f × λ', notes: 'Speed (m/s) = Frequency (Hz) × Wavelength (m).'},
      {label: 'Echo Distance Formula', expression: 'd = (v × t) / 2', notes: 'Divide total round-trip time by 2 because sound travels out AND back!'},
    ],
    sections: [
      {
        heading: 'The Electromagnetic (EM) Spectrum (Longest λ → Shortest λ)',
        paragraphs: ['**Radio → Microwave → Infrared → Visible Light → Ultraviolet → X-rays → Gamma rays**. Frequency and energy **rise** moving right—X-rays and gamma rays ionize DNA if over-exposed!'],
      },
      {
        heading: 'Pitch, Loudness & Reflection of Light',
        paragraphs: ['In **sound**: higher **frequency** = higher **pitch**; larger **amplitude** = louder volume. In **light**: **angle of incidence (i) = angle of reflection (r)** on smooth mirrors.'],
      },
    ],
    typesList: [
      {name: 'Radio & Microwaves', description: 'Broadcasting, Wi-Fi, radar, cooking ovens.', example: 'FM radio & satellite TV.'},
      {name: 'Infrared & Visible', description: 'Remote controls, thermal cameras, human vision.', example: 'Colours ROYGBIV.'},
      {name: 'Ultraviolet (UV)', description: 'Sterilizing water, Vitamin D, bank-note checks (sunburn risk!).', example: 'Sunlight UV.'},
      {name: 'X-rays & Gamma', description: 'Bone imaging & cancer radiotherapy (lead shielding!).', example: 'Hospital fracture scan.'},
    ],
    characteristics: [
      'All EM waves are transverse and move at c = 3 × 10⁸ m/s in vacuum.',
      'Sound travels fastest in **solids**, slower in liquids, slowest in gases.',
      'Visible spectrum runs Red (longest λ) → Violet (shortest λ).',
    ],
    advantages: [
      'EM waves enable global mobile communication, fibre-optics, and medical scans.',
      'Ultrasound safely images unborn babies with zero ionizing radiation.',
    ],
    disadvantages: [
      'Excess UV, X-ray, and gamma exposure damages living DNA cells.',
      'Loud noise >85 dB causes permanent hearing loss.',
    ],
    table: {
      title: 'Sound Waves vs Light Waves',
      headers: ['Property', 'Sound', 'Light'],
      rows: [
        ['Wave Type', 'Longitudinal', 'Transverse (EM)'],
        ['Needs Medium?', 'Yes (no vacuum!)', 'No (travels in space)'],
        ['Speed in Air', '~340 m/s', '3 × 10⁸ m/s'],
        ['Human Detection', 'Ears (20 Hz–20 kHz)', 'Eyes (400–700 nm)'],
      ],
    },
    diagram: {
      title: 'Transverse Wave Anatomy',
      ascii: '        Crest (λ)         Crest\n          .--.              .--.\n  -------/----\\------------/----\\---> Travel\n               \'--\'    \'--\'\n              Trough   (Amplitude = midline to crest)',
      description: 'Wavelength spans crest to crest; amplitude controls energy/loudness or brightness.',
    },
    workedExamples: [
      {
        problem: 'A wave has frequency 500 Hz and wavelength 0.68 m. (a) Calculate wave speed. (b) If an echo returns after 2.0 s, find distance to the cliff.',
        steps: [
          'v = f × λ = 500 × 0.68 = **340 m/s**.',
          'd = (v × t) / 2 = (340 × 2.0) / 2 = **340 m**.',
        ],
        answer: '(a) Speed = 340 m/s; (b) Distance to cliff = 340 m.',
      },
    ],
    keyPoints: [
      'v = fλ applies to ALL waves; use d = vt/2 for echoes.',
      'EM order: Radio → Micro → IR → Visible → UV → X-ray → Gamma.',
      'Frequency controls sound pitch; amplitude controls loudness.',
    ],
    topicSummary: 'Wave equations, sound mechanics, light reflection/refraction, and EM spectrum bands connect acoustics, optics, telecom, and medicine.',
    practiceQuestions: [
      {question: 'State the difference between transverse and longitudinal waves with one example each.', answer: 'Transverse vibrations are perpendicular to travel (light/water); longitudinal vibrations are parallel to travel (sound).'},
      {question: 'A sound wave travels at 340 m/s with frequency 170 Hz. Find its wavelength.', answer: 'λ = v / f = 340 / 170 = 2.0 m.'},
      {question: 'Why do we see lightning flashes several seconds before hearing thunder?', answer: 'Light travels ~3×10⁸ m/s (almost instant), whereas sound travels only ~340 m/s.'},
      {question: 'State the Law of Reflection.', answer: 'The angle of incidence equals the angle of reflection, and incident ray, reflected ray, and normal all lie in one plane.'},
      {question: 'Which EM band has: (a) longest wavelength, (b) highest penetrating energy?', answer: '(a) Radio waves; (b) Gamma rays.'},
      {question: 'Why can astronauts NOT hear explosions directly outside their spacecraft?', answer: 'Space is a near vacuum containing no particles to transmit longitudinal sound waves.'},
    ],
  },
  {
    id: 'ss1-basic-science-t2-s3',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'basic-science',
    order: 3,
    title: 'Electricity, Circuits & Safety',
    summary: 'Mastering Ohm’s Law, series vs parallel circuits, electrical power/cost (kWh), fuses, circuit breakers, and safe three-pin earthing.',
    readMinutes: 15,
    notes: ['Always connect an **Ammeter in SERIES** and a **Voltmeter in PARALLEL** across the tested component!'],
    introduction:
      'Electricity lights homes, charges phones, and drives factories—yet a single damaged cord or bypassed fuse can spark deadly shocks or house fires. Mastering **Ohm’s Law and circuit safety** makes electricity a safe servant.',
    definitions: [
      {term: 'Electric Current (I)', meaning: 'Rate of flow of electric charge around a closed loop (SI unit: **Ampere, A**).'},
      {term: 'Voltage / p.d. (V)', meaning: 'Energy transferred per unit charge between two points (SI unit: **Volt, V**).'},
      {term: 'Resistance (R)', meaning: 'Opposition slowing electric current flow (SI unit: **Ohm, Ω**).'},
      {term: 'Ohm’s Law', meaning: 'At constant temperature, current through a metallic conductor is directly proportional to p.d. (**V = IR**).'},
      {term: 'Fuse / MCB', meaning: 'Safety weak-link wire (or breaker) melting/tripping rapidly to cut **excess overcurrent**.'},
      {term: 'Earthing', meaning: 'Green-yellow safety wire routing stray fault current safely into the ground so casings never shock users.'},
    ],
    formulas: [
      {label: 'Ohm’s Law & Power', expression: 'V = I × R   |   P = V × I = I²R = V²/R', notes: 'Energy billed (kWh) = Power (kW) × Time (hours).'},
      {label: 'Resistors Combined', expression: 'Series: R_T = R₁ + R₂   |   Parallel: 1/R_T = 1/R₁ + 1/R₂', notes: 'Parallel house wiring lets every bulb run at full voltage independently!'},
    ],
    sections: [
      {
        heading: 'Why Homes Use Parallel Wiring',
        paragraphs: ['In a **parallel circuit**, every lamp/socket receives full mains voltage (~230 V), and if one bulb blows, the rest stay brightly lit! Switches and fuses ALWAYS sit on the **LIVE (brown)** wire.'],
      },
      {
        heading: 'Three-Pin Plug Colour Code (Standard)',
        paragraphs: ['**Brown = Live** (carries voltage, fused); **Blue = Neutral** (completes return loop); **Green/Yellow = Earth** (safety path to ground for metal appliances).'],
      },
    ],
    typesList: [
      {name: 'Series Circuit', description: 'One single path; same current everywhere; voltages add.', example: 'Simple torch cells.'},
      {name: 'Parallel Circuit', description: 'Multiple branches; same voltage across branches; currents add.', example: 'House lighting & sockets.'},
      {name: 'Direct Current (DC)', description: 'Flows steadily in one direction.', example: 'Batteries & solar panels.'},
      {name: 'Alternating Current (AC)', description: 'Reverses direction periodically (50 Hz in Nigeria).', example: 'National grid mains.'},
    ],
    characteristics: [
      'Higher wire length raises resistance; thicker wire lowers resistance.',
      'Parallel total resistance is always **smaller** than the smallest branch resistor.',
      'Wet hands drastically slash skin resistance, worsening shock lethality.',
    ],
    advantages: [
      'Circuit breakers (MCBs) reset instantly without replacing burnt fuse wire.',
      'Earthing prevents fatal shocks from damaged washing machines or irons.',
    ],
    disadvantages: [
      'Overloading one extension socket heats cables rapidly, risking electrical fire.',
    ],
    table: {
      title: 'Series vs Parallel Circuits',
      headers: ['Feature', 'Series', 'Parallel'],
      rows: [
        ['Current Paths', 'Single loop', 'Multiple branches'],
        ['Current (I)', 'Same everywhere', 'Splits across branches'],
        ['Voltage (V)', 'Shares among loads', 'Full supply voltage on each'],
        ['One Bulb Blows', 'ALL go off!', 'Others stay ON'],
      ],
    },
    diagram: {
      title: 'Simple Ohm’s Law Test Circuit',
      ascii: '   +--[ Battery ]---[ Switch ]---(A)---+\n   |                                   |\n   +--------------[ R ]----------------+\n                  --(V)-- (in parallel)',
      description: 'Ammeter reads total current inside the loop; voltmeter samples p.d. across resistor R.',
    },
    workedExamples: [
      {
        problem: 'Two resistors (6 Ω and 3 Ω) are connected in parallel across a 12 V battery. Find (a) total resistance, (b) total current, and (c) power.',
        steps: [
          '1/R_T = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 → **R_T = 2 Ω**.',
          'I = V / R_T = 12 / 2 = **6 A**.',
          'P = V × I = 12 × 6 = **72 W**.',
        ],
        answer: '(a) R_T = 2 Ω; (b) I = 6 A; (c) P = 72 W.',
      },
    ],
    keyPoints: [
      'V = IR and P = VI govern basic circuit calculations.',
      'Homes wire appliances in parallel with switches/fuses strictly on the Live wire.',
      'Earthing + dry hands + proper fuse ratings stop shocks and fires.',
    ],
    topicSummary: 'Ohm’s Law, parallel wiring, power billing, fuses, and earthing explain safe, efficient home and laboratory electricity.',
    practiceQuestions: [
      {question: 'State Ohm’s Law and calculate current through a 10 Ω lamp at 20 V.', answer: 'V ∝ I at constant temp (V = IR). I = V/R = 20/10 = 2 A.'},
      {question: 'Calculate the electricity cost of running a 2 kW heater for 5 hours at ₦100 per kWh.', answer: 'Energy = 2 × 5 = 10 kWh; Cost = 10 × ₦100 = ₦1,000.'},
      {question: 'Why are household lights wired in parallel instead of series?', answer: 'Each gets full mains voltage, and if one fails the rest continue working independently.'},
      {question: 'Which wire inside a 3-pin plug MUST hold the fuse and switch? State its colour.', answer: 'The Live wire (brown).'},
      {question: 'Find the total resistance of 4 Ω and 6 Ω resistors in (a) series and (b) parallel.', answer: '(a) 4 + 6 = 10 Ω. (b) (4×6)/(4+6) = 24/10 = 2.4 Ω.'},
      {question: 'How does the Earth wire protect users of a metal electric kettle?', answer: 'If the live wire touches the casing, earth conducts huge fault current safely to ground, blowing the fuse immediately.'},
    ],
  },
  {
    id: 'ss1-basic-science-t2-s4',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'basic-science',
    order: 4,
    title: 'Magnetism & Induction Basics',
    summary: 'Exploring magnetic poles, field lines, soft vs hard magnetic materials, electromagnets, and Faraday’s electromagnetic induction principle.',
    readMinutes: 14,
    notes: ['Magnetic field lines ALWAYS exit **North (N)** and enter **South (S)** outside a magnet—never crossing!'],
    introduction:
      'Without **magnetism and electromagnetic induction**, there would be **no generators, no electric motors, no doorbells, no loudspeakers, and no transformers**! Electricity and magnetism act as two linked halves of one grand force.',
    definitions: [
      {term: 'Magnetic Field', meaning: 'Region around a magnet or current-carrying wire where magnetic materials experience a force.'},
      {term: 'Law of Poles', meaning: '**Like poles repel** (N–N, S–S); **unlike poles attract** (N–S).'},
      {term: 'Electromagnet', meaning: 'Temporary magnet made by passing electric current through a coil wrapped around a **soft-iron core**.'},
      {term: 'Electromagnetic Induction', meaning: 'Generating an induced **voltage/current** whenever a conductor **cuts magnetic field lines** (Faraday’s principle).'},
      {term: 'Soft Iron vs Steel', meaning: '**Soft iron** magnetizes & demagnetizes easily (electromagnets); **steel** holds permanent magnetism.'},
    ],
    formulas: [
      {label: 'Strengthening an Electromagnet', expression: 'Increase Current (I)  |  Add More Coil Turns (N)  |  Insert Soft-Iron Core', notes: 'Cutting off current instantly drops magnetic grip—perfect for scrapyard cranes!'},
    ],
    sections: [
      {
        heading: 'How to Make and Destroy Magnets',
        paragraphs: ['Magnetize steel by **stroking** or placing inside a **DC solenoid**. Demagnetize by **heating red-hot**, **hammering**, or passing an **AC coil while slowly withdrawing**.'],
      },
      {
        heading: 'Faraday’s Induction Powers the World',
        paragraphs: ['Moving a magnet **faster** into a coil, using a **stronger magnet**, or adding **more turns** increases induced voltage—the exact principle inside every **Kainji Dam turbine generator**!'],
      },
    ],
    typesList: [
      {name: 'Ferromagnetic Materials', description: 'Strongly attracted to magnets.', example: 'Iron, Steel, Nickel, Cobalt.'},
      {name: 'Non-Magnetic Materials', description: 'Not attracted to magnets.', example: 'Copper, Aluminium, Wood, Plastic, Glass.'},
      {name: 'Electric Motor', description: 'Electrical energy → Kinetic rotation.', example: 'Ceiling fan, blender.'},
      {name: 'Generator (Dynamo)', description: 'Kinetic rotation → Electrical energy via induction.', example: 'Hydro turbines, bike dynamo.'},
    ],
    characteristics: [
      'Breaking a bar magnet yields two smaller magnets—each still has BOTH N and S poles.',
      'Field lines crowd tightly near poles where magnetic force is strongest.',
      'Earth itself behaves like a giant tilted bar magnet guiding compasses.',
    ],
    advantages: [
      'Electromagnets switch ON/OFF instantly for cranes, bells, and relays.',
      'Induction drives almost all global electricity generation.',
    ],
    disadvantages: [
      'Strong magnets erase magnetic strips or disturb sensitive mechanical watches.',
    ],
    table: {
      title: 'Soft Iron vs Steel in Magnetism',
      headers: ['Property', 'Soft Iron', 'Steel'],
      rows: [
        ['Magnetizes Easily?', 'Yes (very fast)', 'Harder to magnetize'],
        ['Holds Magnetism?', 'No (temporary)', 'Yes (permanent)'],
        ['Best Application', 'Electromagnets, transformer cores', 'Permanent bar magnets, compass needles'],
      ],
    },
    diagram: {
      title: 'Bar Magnet Field Lines',
      ascii: '        .--------->---------.\n      /      .----->----.     \\\n  [  S   ]  (             )  [  N  ]\n      \\      \'-----<----\'     /\n        \'---------<---------\'\n  (Outside magnet: lines always flow N -> S)',
      description: 'Dense curved loops near both poles show strongest magnetic attraction and repulsion.',
    },
    workedExamples: [
      {
        problem: 'How can an engineer make a weak electromagnet crane lift heavier steel scrap without buying a bigger iron bar?',
        steps: [
          'Increase the **electric current (I)** supplied to the solenoid coil.',
          'Wrap **more turns of insulated copper wire (N)** tightly around the soft-iron core.',
        ],
        answer: 'Increase coil current and/or wind more turns of wire around the soft-iron core.',
      },
    ],
    keyPoints: [
      'Like poles repel, unlike poles attract; lines run N → S outside magnets.',
      'Soft iron makes temporary electromagnets; steel makes permanent magnets.',
      'Moving magnets inside coils induce voltage/current (Faraday’s induction).',
    ],
    topicSummary: 'Magnetic fields, electromagnets, and electromagnetic induction power motors, speakers, cranes, and Nigeria’s turbine generators.',
    practiceQuestions: [
      {question: 'State the three classic ways to demagnetize a permanent magnet.', answer: 'Heating above Curie temperature, hammering repeatedly while aligned E–W, or withdrawing slowly from an AC solenoid.'},
      {question: 'Why is soft iron preferred over steel in an electric bell electromagnet?', answer: 'Soft iron loses magnetism instantly when current stops so the clapper springs back cleanly for repeated ringing.'},
      {question: 'List three factors that increase the voltage induced in a coil.', answer: 'Moving magnet/coil faster, using a stronger magnet, and increasing the number of coil turns.'},
      {question: 'Explain why repulsion—NOT attraction—is the only sure test for a magnet.', answer: 'A magnet attracts both an opposite pole AND unmagnetized iron, whereas repulsion only occurs between two real like poles.'},
      {question: 'State the main energy conversion inside (a) a motor and (b) a generator.', answer: '(a) Electrical → Kinetic; (b) Kinetic → Electrical.'},
      {question: 'Name three magnetic elements besides iron.', answer: 'Nickel, cobalt (and steel alloy of iron/carbon).'},
    ],
  },
  {
    id: 'ss1-basic-science-t2-s5',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'basic-science',
    order: 5,
    title: 'Acids, Bases, Salts & Titration',
    summary: 'Connecting Arrhenius/pH chemistry, indicators, neutralization equations, salt preparation, and volumetric acid–base titration steps.',
    readMinutes: 15,
    notes: ['Remember **BAAN**: **B**ase turns red litmus **Blue**; **A**cid turns blue litmus **Red**; **pH 7** is exact neutral!'],
    introduction:
      'From sour lime juice and car-battery **sulphuric acid** to soapy **caustic soda** and table **salt**, acid–base chemistry runs farms, stomachs, water treatment plants, and soap factories everywhere.',
    definitions: [
      {term: 'Acid', meaning: 'Substance releasing **H⁺ (hydrogen) ions** in water (pH < 7; sour; turns blue litmus red).'},
      {term: 'Base / Alkali', meaning: 'Base neutralizes acid; an **alkali** is a **water-soluble base** releasing **OH⁻ ions** (pH > 7; soapy).'},
      {term: 'Salt', meaning: 'Ionic compound formed when replaceable **H⁺ of an acid** is replaced by a **metal or NH₄⁺ ion**.'},
      {term: 'Neutralization', meaning: 'Reaction of an acid with a base forming **Salt + Water** (releases heat — exothermic!).'},
      {term: 'Titration', meaning: 'Volumetric lab method measuring the exact acid volume needed to neutralize a known alkali volume.'},
      {term: 'pH Scale', meaning: 'Logarithmic scale from **0 (strongly acidic)** through **7 (neutral)** to **14 (strongly alkaline)**.'},
    ],
    formulas: [
      {label: 'Classic Neutralization Equation', expression: 'Acid  +  Base  →  Salt  +  Water   (H⁺ + OH⁻ → H₂O)', notes: 'Acid + Carbonate → Salt + Water + CO₂!' },
      {label: 'Titration Formula', expression: '(C_a × V_a) / n_a  =  (C_b × V_b) / n_b', notes: 'n_a and n_b are balanced equation mole ratios.'},
    ],
    sections: [
      {
        heading: 'Running a Clean Titration',
        paragraphs: ['Measure alkali accurately with a **pipette** into a **conical flask**, add 2–3 drops of **indicator** (methyl orange or phenolphthalein), slowly drip acid from a **burette** swirling continuously until the sharp **end-point colour change** arrives, and repeat to get concordant readings (±0.1 cm³).'],
      },
      {
        heading: 'Three Main Ways to Prepare Salts',
        paragraphs: ['1) **Titration** (soluble Na/K/NH₄ salts). 2) **Excess insoluble base/metal + acid** then filter & crystallize (CuSO₄, ZnSO₄). 3) **Precipitation** (mixing two soluble salts to filter an insoluble salt like BaSO₄ or AgCl).'],
      },
    ],
    typesList: [
      {name: 'Strong vs Weak Acids', description: 'Complete ionization (HCl, H₂SO₄, HNO₃) vs partial ionization (ethanoic/citric acid).', example: 'Battery acid vs vinegar.'},
      {name: 'Indicators', description: 'Dyes flipping colour across pH thresholds.', example: 'Phenolphthalein (pink base → colourless acid).'},
      {name: 'Salt Types', description: 'Normal (NaCl), Acid (NaHSO₄), Basic, Double (alum).', example: 'Baking soda NaHCO₃.'},
    ],
    characteristics: [
      'Acids react with reactive metals (Zn, Mg) liberating flammable **H₂ gas**.',
      'Neutralization releases heat (temperature rises slightly).',
      'Always add **acid slowly into water** (NEVER water into conc. acid!).',
    ],
    advantages: [
      'Neutralization cures acidic stomach pain (antacids) and liming repairs acidic farmland soil.',
    ],
    disadvantages: [
      'Acid rain (SO₂/NOₓ) corrodes limestone roofs, soils, and lake ecosystems.',
    ],
    table: {
      title: 'Common Indicators & Colour Changes',
      headers: ['Indicator', 'Acidic Colour', 'Neutral', 'Alkaline Colour'],
      rows: [
        ['Litmus', 'Red', 'Purple', 'Blue'],
        ['Methyl Orange', 'Red / Pink', 'Orange', 'Yellow'],
        ['Phenolphthalein', 'Colourless', 'Colourless', 'Pink / Magenta'],
      ],
    },
    diagram: {
      title: 'Volumetric Titration Setup',
      ascii: '   [  Burette (Acid)  ]\n          |  (dropwise)\n          v\n    /  Conical  \\\n   /__Alkali+Ind_\\  (White tile beneath for crisp end-point!)',
      description: 'Swirl steadily over a white tile so the exact single-drop end-point colour shift stands out vividly.',
    },
    workedExamples: [
      {
        problem: '25.0 cm³ of 0.10 mol/dm³ NaOH is completely neutralized by 20.0 cm³ of HCl (`HCl + NaOH → NaCl + H₂O`). Find concentration of HCl.',
        steps: [
          'Ratio n_a : n_b = 1 : 1.',
          'C_a = (C_b × V_b) / V_a = (0.10 × 25.0) / 20.0 = **0.125 mol/dm³**.',
        ],
        answer: 'Concentration of HCl = 0.125 mol/dm³.',
      },
    ],
    keyPoints: [
      'Acids (pH < 7) yield H⁺; alkalis (pH > 7) yield OH⁻; Acid + Base → Salt + Water.',
      'Always pour concentrated acid gently into water while stirring.',
      'Titration formula: (C_a V_a)/n_a = (C_b V_b)/n_b.',
    ],
    topicSummary: 'Acids, bases, pH indicators, salt preparation, and titration calculations power analytical labs, agriculture, and industry.',
    practiceQuestions: [
      {question: 'Write a balanced chemical equation for sulphuric acid reacting with sodium hydroxide.', answer: 'H₂SO₄(aq) + 2NaOH(aq) → Na₂SO₄(aq) + 2H₂O(l).'},
      {question: 'State the difference between a base and an alkali.', answer: 'All alkalis are bases that dissolve in water producing OH⁻ ions; some bases (e.g., CuO) are insoluble in water.'},
      {question: '25 cm³ of 0.2 M NaOH neutralizes 25 cm³ of H₂SO₄ (`H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O`). Find molarity of H₂SO₄.', answer: '(C_a×25)/1 = (0.2×25)/2 → C_a = 0.10 mol/dm³.'},
      {question: 'Why must a white tile be placed under the conical flask during titration?', answer: 'To provide clear background contrast so the exact faint end-point colour change is spotted immediately.'},
      {question: 'Why do farmers spread slaked lime (Ca(OH)₂) on overly acidic soils?', answer: 'To neutralize excess soil acidity and raise pH into a healthy crop-growing range.'},
      {question: 'Which gas is evolved when dilute HCl reacts with calcium carbonate (CaCO₃)? How is it tested?', answer: 'Carbon dioxide (CO₂); turns clear limewater milky.'},
    ],
  },
  {
    id: 'ss1-basic-science-t2-s6',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'basic-science',
    order: 6,
    title: 'Carbon, Crude Oil & Polymers',
    summary: 'Connecting diamond vs graphite allotropes, fractional distillation of Nigerian crude oil, cracking, and natural vs synthetic polymers.',
    readMinutes: 14,
    notes: ['Carbon forms millions of compounds because of **catenation** — linking stably to itself in long chains and rings!'],
    introduction:
      'Every plastic chair, nylon jersey, fuel tank of petrol, pencil core, and sparkling diamond shares one versatile element: **carbon**. Separating **Nigerian crude oil** unlocks fuels and chemical feedstocks shaping the entire modern economy.',
    definitions: [
      {term: 'Allotropes', meaning: 'Different structural forms of the **same element** in the same physical state (**diamond & graphite**).'},
      {term: 'Fractional Distillation', meaning: 'Separating crude oil mixtures by **different boiling-point ranges** inside a tall fractionating column.'},
      {term: 'Hydrocarbon', meaning: 'Organic compound made strictly of **carbon and hydrogen** atoms only.'},
      {term: 'Cracking', meaning: 'Breaking heavy long-chain alkanes into **valuable shorter petrol fuels and reactive alkenes** using heat/catalyst.'},
      {term: 'Polymerization', meaning: 'Linking thousands of tiny repeating **monomers** together into giant chain **polymers**.'},
      {term: 'Homologous Series', meaning: 'Organic family sharing a general formula (Alkanes: CₙH₂ₙ₊₂; Alkenes: CₙH₂ₙ).'},
    ],
    formulas: [
      {label: 'Polymerization Example', expression: 'n(CH₂=CH₂) [Ethene]  →  −(CH₂−CH₂)ₙ− [Polyethene]', notes: 'Alkenes contain C=C double bonds letting them open up and link rapidly!'},
    ],
    sections: [
      {
        heading: 'Fractions From Top (Coolest) to Bottom (Hottest)',
        paragraphs: ['**Refinery gas** (LPG cooking gas) → **Petrol/Gasoline** (cars) → **Kerosene** (jet fuel) → **Diesel** (trucks) → **Lubricating oil** → **Bitumen** (road tarring, heaviest residue at bottom!).'],
      },
      {
        heading: 'Combustion & Environmental Caution',
        paragraphs: ['Complete combustion yields **CO₂ + H₂O**. Incomplete combustion inside poorly tuned generators releases deadly odourless **carbon monoxide (CO)** binding haemoglobin tightly!'],
      },
    ],
    typesList: [
      {name: 'Diamond', description: 'Each C bonded tetrahedrally to 4 others; hardest; insulator.', example: 'Glass cutters, drills.'},
      {name: 'Graphite', description: 'Hexagonal layers with free electrons; soft slippery conductor.', example: 'Pencil leads, electrodes.'},
      {name: 'Natural Polymers', description: 'Biological macromolecules.', example: 'Starch, cellulose, proteins, rubber.'},
      {name: 'Synthetic Polymers', description: 'Man-made plastics & fibres.', example: 'Polyethene, PVC, nylon.'},
    ],
    characteristics: [
      'Higher carbon chain length raises boiling point and viscosity.',
      'Plastics resist rust and decay—great for pipes, terrible for street litter!',
      'Catalytic cracking turns low-demand heavy oil into high-demand petrol.',
    ],
    advantages: [
      'Crude oil fractions fuel transport, cooking, tarmac roads, and plastics.',
      'Lightweight PVC and polyethene replace heavier costly metals safely.',
    ],
    disadvantages: [
      'Non-biodegradable plastics choke drains and oil spills harm Niger Delta fisheries.',
      'Incomplete combustion releases lethal CO gas.',
    ],
    table: {
      title: 'Diamond vs Graphite Allotropes',
      headers: ['Property', 'Diamond', 'Graphite'],
      rows: [
        ['Bonds per Carbon', '4 (3D tetrahedral)', '3 (flat hexagonal layers)'],
        ['Hardness', 'Hardest natural substance', 'Soft & slippery (layers slide)'],
        ['Conducts Electricity?', 'No (zero free electrons)', 'Yes (1 mobile e⁻/atom)'],
        ['Uses', 'Cutting drills, jewellery', 'Pencils, lubricants, battery rods'],
      ],
    },
    diagram: {
      title: 'Crude Oil Fractionating Column',
      ascii: '  [COOL ~25°C]   -> Refinery gas (LPG)\n                -> Petrol (Gasoline)\n                -> Kerosene / Jet fuel\n                -> Diesel oil\n  [HOT ~350°C]  -> Bitumen (Roads)',
      description: 'Light short molecules rise highest before condensing; heavy long chains settle at the hot bottom.',
    },
    workedExamples: [
      {
        problem: 'A heavy alkane `C₁₀H₂₂` undergoes cracking to yield one molecule of `C₆H₁₄` (hexane) and one alkene. Identify the alkene.',
        steps: [
          'Conserve atoms on both sides: C left = 10 − 6 = **4**; H left = 22 − 14 = **8**.',
          'Formula = **C₄H₈** (follows alkene formula CₙH₂ₙ → **butene**).',
        ],
        answer: 'C₄H₈ (butene).',
      },
    ],
    keyPoints: [
      'Diamond (4 bonds, hard insulator) and Graphite (3 bonds, soft conductor) are carbon allotropes.',
      'Fractional distillation separates crude oil by boiling point; cracking creates extra petrol & alkenes.',
      'Never run petrol generators indoors due to lethal colourless carbon monoxide (CO).',
    ],
    topicSummary: 'Carbon’s bonding versatility connects allotropes, Nigerian crude refining, catalytic cracking, and everyday polymers.',
    practiceQuestions: [
      {question: 'Why does graphite conduct electricity whereas diamond does not?', answer: 'Graphite carbon atoms form 3 bonds leaving 1 delocalized electron per atom; diamond uses all 4 outer electrons in tight covalent bonds.'},
      {question: 'Define fractional distillation of crude oil.', answer: 'Separating crude oil into fractions of similar boiling-point ranges inside a tall fractionating column.'},
      {question: 'Arrange in order of INCREASING boiling point: bitumen, petrol, diesel, refinery gas.', answer: 'Refinery gas < petrol < diesel < bitumen.'},
      {question: 'Why is running a generator inside a closed room fatally dangerous?', answer: 'Incomplete combustion produces odourless carbon monoxide (CO), binding haemoglobin permanently and blocking oxygen transport.'},
      {question: 'Distinguish between a monomer and a polymer with an example.', answer: 'A monomer is a tiny repeating unit (ethene); a polymer is a giant chain of linked monomers (polyethene).'},
      {question: 'State the general formulas for alkanes and alkenes.', answer: 'Alkanes: CₙH₂ₙ₊₂; Alkenes: CₙH₂ₙ.'},
    ],
  },
  {
    id: 'ss1-basic-science-t2-s7',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'basic-science',
    order: 7,
    title: 'Human Systems & Homeostasis',
    summary: 'Connecting circulatory, respiratory, excretory, and nervous systems with negative-feedback homeostasis keeping temperature and glucose steady.',
    readMinutes: 15,
    notes: ['Homeostasis is **dynamic balance**—tiny sensor adjustments continuously keep internal conditions near optimal set points!'],
    introduction:
      'Step from icy air conditioning into scorching afternoon Lagos sun and your inner body temperature stays calmly right near **37 °C**. That remarkable coordination links your **blood, lungs, kidneys, nerves, and hormones** through **homeostasis**.',
    definitions: [
      {term: 'Homeostasis', meaning: 'Maintenance of a **constant internal environment** (temp, blood sugar, water/salts, pH) despite external shifts.'},
      {term: 'Negative Feedback', meaning: 'Control loop reversing any drift back toward normal (too hot → sweat cools; too high glucose → insulin lowers).'},
      {term: 'Double Circulation', meaning: 'Human heart pumps blood twice per circuit: **right side → lungs**; **left side → whole body**.'},
      {term: 'Osmoregulation', meaning: 'Kidneys balancing internal blood water and salt levels via hormone **ADH**.'},
      {term: 'Insulin & Glucagon', meaning: 'Pancreatic hormones regulating blood glucose (**insulin lowers**, **glucagon raises**).'},
      {term: 'Reflex Action', meaning: 'Instant automatic involuntary protective response bypassing conscious thought (e.g., pulling hand from hot pot).'},
    ],
    formulas: [
      {label: 'Negative Feedback Loop', expression: 'Stimulus (Drift)  →  Receptor  →  Control Centre (Brain/Pancreas)  →  Effector  →  Restores Normal', notes: 'Works just like an electric iron thermostat!'},
    ],
    sections: [
      {
        heading: 'Thermoregulation on Hot vs Cold Days',
        paragraphs: ['When **too hot**: sweat glands release sweat (**evaporative cooling**), surface arterioles **vasodilate** to radiate heat, hairs lie flat. When **too cold**: muscles **shiver** generating heat, vessels **vasoconstrict** conserving core warmth, hairs stand trapping warm air.'],
      },
      {
        heading: 'Heart Chambers & Arteries vs Veins',
        paragraphs: ['The **left ventricle** has the thickest muscular wall because it pumps oxygenated blood across the entire body! **Arteries** carry high-pressure blood away from heart; **veins** carry low-pressure blood back using **valves** to prevent backflow.'],
      },
    ],
    typesList: [
      {name: 'Circulatory System', description: 'Heart, vessels, blood moving O₂, glucose, urea, hormones.', example: 'Red cells carry O₂ via haemoglobin.'},
      {name: 'Respiratory System', description: 'Lungs & alveoli exchanging O₂ into blood and CO₂ out.', example: 'Millions of thin moist alveoli.'},
      {name: 'Excretory System', description: 'Kidneys filtering urea & balancing water (ADH).', example: 'Nephrons producing urine.'},
      {name: 'Nervous & Endocrine', description: 'Fast electrical nerve impulses vs slower lasting blood hormones.', example: 'Reflex arc vs insulin.'},
    ],
    characteristics: [
      'Optimum human core temperature stays tightly near **37 °C** so enzymes work cleanly.',
      'Capillaries have 1-cell-thick walls allowing rapid exchange.',
      'Blood glucose control prevents diabetic coma or fainting.',
    ],
    advantages: [
      'Keeps enzyme reactions steady across changing weather and exercise.',
      'Fast reflex arcs prevent severe burns and falls.',
    ],
    disadvantages: [
      'Failed insulin causes diabetes mellitus; failed kidneys need dialysis.',
    ],
    table: {
      title: 'Arteries vs Veins vs Capillaries',
      headers: ['Vessel', 'Direction', 'Wall Thickness', 'Valves?'],
      rows: [
        ['Artery', 'Away from heart', 'Thick elastic & muscular', 'No (high pressure)'],
        ['Vein', 'Toward heart', 'Thinner, wider lumen', 'Yes (stops backflow)'],
        ['Capillary', 'Connects art ↔ vein', 'One cell thick', 'No'],
      ],
    },
    diagram: {
      title: 'Blood Glucose Negative Feedback',
      ascii: 'Meal -> High Glucose -> [Pancreas: INSULIN] -> Liver stores glycogen -> Normal!\nFast -> Low Glucose  -> [Pancreas: GLUCAGON]-> Liver releases glucose-> Normal!',
      description: 'Opposite pancreatic hormones hold blood glucose smoothly inside a healthy tight window.',
    },
    workedExamples: [
      {
        problem: 'After a sprint under midday sun, a runner drinks very little water and sweats heavily. Explain how the kidneys adjust urine volume via ADH.',
        steps: [
          'Blood becomes slightly **concentrated** (low water potential).',
          'Pituitary gland releases **MORE ADH** into the blood.',
          'Kidney collecting ducts reabsorb **more water back into blood**, producing a small volume of **dark concentrated urine**.',
        ],
        answer: 'More ADH is released → kidneys reabsorb more water → small volume of concentrated urine.',
      },
    ],
    keyPoints: [
      'Homeostasis preserves constant temp (37 °C), glucose, and water balance via negative feedback.',
      'Left ventricle wall is thickest to pump blood around the entire body.',
      'Insulin lowers blood glucose; glucagon raises it; ADH conserves water in kidneys.',
    ],
    topicSummary: 'Coordinated organ systems and negative-feedback loops protect enzyme chemistry and survival despite constant environmental change.',
    practiceQuestions: [
      {question: 'Define homeostasis and name three conditions kept constant in humans.', answer: 'Maintenance of a stable internal environment; e.g., body temperature (~37 °C), blood glucose, and blood water/salt balance.'},
      {question: 'Explain why the left ventricle wall of the heart is thicker than the right ventricle.', answer: 'It must pump oxygenated blood at high pressure throughout the entire body, whereas the right ventricle pumps only a short distance to the lungs.'},
      {question: 'Describe two skin responses that cool the body during strenuous exercise.', answer: 'Sweating (evaporation removes heat) and vasodilation (widened surface vessels radiate more heat out).'},
      {question: 'Compare nervous control and hormonal control (speed and duration).', answer: 'Nervous: ultra-fast electrical impulses, short-lived, localized. Hormonal: slower chemical blood messengers, longer-lasting, widespread.'},
      {question: 'State the roles of insulin and glucagon.', answer: 'Insulin lowers high blood glucose by triggering glycogen storage; glucagon raises low glucose by converting glycogen back to glucose.'},
      {question: 'Why do veins possess valves while arteries generally do not?', answer: 'Veins carry low-pressure blood back toward the heart against gravity, so valves prevent backward pooling.'},
    ],
  },
  {
    id: 'ss1-basic-science-t2-s8',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'basic-science',
    order: 8,
    title: 'Genetics & Biotechnology Intro',
    summary: 'Exploring DNA, genes, chromosomes, Mendel’s monohybrid crosses, genotype/phenotype, blood groups, and everyday biotechnology in food and medicine.',
    readMinutes: 14,
    notes: ['A **dominant** allele masks a **recessive** allele whenever both appear together (`Tt` looks Tall!).'],
    introduction:
      'Why do you share your mother’s dimples or your father’s blood group—and how do labs brew **insulin for diabetics** inside tiny bacteria? The answers live inside the twisted ladder of **DNA and genetics**.',
    definitions: [
      {term: 'DNA', meaning: 'Double-helix molecule carrying inherited genetic instructions coded inside four bases (**A, T, C, G**).'},
      {term: 'Gene', meaning: 'Specific segment of DNA coding for one protein or inherited trait.'},
      {term: 'Allele', meaning: 'Alternative version of the same gene (e.g., **T** tall vs **t** short; **A, B, O** blood).'},
      {term: 'Genotype vs Phenotype', meaning: '**Genotype** = actual allele pair (e.g., `Tt` or `AS`). **Phenotype** = visible/expressed trait (Tall).'},
      {term: 'Homozygous / Heterozygous', meaning: 'Identical alleles (`TT`, `tt`) vs different alleles (`Tt`, `AS`).'},
      {term: 'Biotechnology', meaning: 'Using living cells, yeast, bacteria, or DNA tools to produce useful foods, vaccines, or medicines.'},
    ],
    formulas: [
      {label: 'Classic Monohybrid Ratio (`Tt × Tt`)', expression: 'Genotypes: 1 TT : 2 Tt : 1 tt   |   Phenotypes: 3 Tall : 1 Short', notes: 'Always draw a neat 2×2 **Punnett square** to avoid skipping gametes!'},
    ],
    sections: [
      {
        heading: 'DNA Base Pairing & Sickle Cell Awareness',
        paragraphs: ['In DNA, **A pairs strictly with T**, and **C pairs with G**. Understanding human **genotypes (AA, AS, SS)** helps families make informed caring choices reducing sickle cell crises.'],
      },
      {
        heading: 'Everyday Biotechnology Around Us',
        paragraphs: ['Traditional biotech powers **yoghurt, bread yeast rising, ogi/pap fermentation, and palm wine**. Modern biotech creates **recombinant human insulin**, rapid **vaccines**, and **pest-resistant crops**.'],
      },
    ],
    typesList: [
      {name: 'Traditional Biotech', description: 'Fermentation using yeast & helpful bacteria.', example: 'Bread, garri, yoghurt.'},
      {name: 'Medical Biotech', description: 'Recombinant DNA producing pure medicines.', example: 'Insulin, vaccines, gene therapy.'},
      {name: 'Agricultural Biotech', description: 'Selective breeding & improved hardy crop varieties.', example: 'Vitamin-A enriched cassava.'},
    ],
    characteristics: [
      'Humans hold **46 chromosomes (23 pairs)** in normal body cells; gametes hold **23**.',
      'Recessive traits (`tt` or `ss`) express ONLY when homozygous.',
      'Environment + genes together shape height, health, and traits.',
    ],
    advantages: [
      'Genetic counselling prevents heartbreaking inherited illnesses.',
      'Biotech insulin and improved crops save millions of lives globally.',
    ],
    disadvantages: [
      'Misuse of genetic privacy or poorly tested GMOs raises ethical debates.',
    ],
    table: {
      title: 'Genotype vs Phenotype Quick Examples',
      headers: ['Allele Pair (Genotype)', 'Zygosity', 'Visible Trait (Phenotype)'],
      rows: [
        ['TT', 'Homozygous dominant', 'Tall plant'],
        ['Tt', 'Heterozygous', 'Tall plant (T masks t)'],
        ['tt', 'Homozygous recessive', 'Short plant'],
        ['AS', 'Heterozygous carrier', 'Normal daily blood (trait)'],
        ['SS', 'Homozygous recessive', 'Sickle cell disorder'],
      ],
    },
    diagram: {
      title: 'Punnett Square for `AS × AS` Cross',
      ascii: '        A       S\n     +-----+-----+\n   A | AA  | AS  |\n     +-----+-----+\n   S | AS  | SS  |\n     +-----+-----+\n  Ratios: 25% AA | 50% AS | 25% SS (each child independently!)',
      description: 'Each pregnancy carries an independent 25% probability of AA, 50% AS, and 25% SS.',
    },
    workedExamples: [
      {
        problem: 'Two heterozygous tall pea plants (`Tt × Tt`) are crossed. Determine genotype ratio, phenotype ratio, and % short offspring.',
        steps: [
          'Gametes from each parent: **T** and **t**.',
          'Punnett outcomes: **TT, Tt, Tt, tt**.',
          'Genotype ratio = **1 TT : 2 Tt : 1 tt**. Phenotype = **3 Tall : 1 Short** → **25% short**.',
        ],
        answer: '1:2:1 genotypes; 3 Tall : 1 Short; 25% short.',
      },
    ],
    keyPoints: [
      'DNA bases pair A–T and C–G inside genes carried on 23 human chromosome pairs.',
      'Dominant alleles mask recessive ones in heterozygotes; Punnett squares calculate ratios cleanly.',
      'Biotechnology spans traditional fermentation (bread/yoghurt) to modern insulin & vaccines.',
    ],
    topicSummary: 'DNA genetics explains inheritance patterns and informs both responsible family genotype awareness and life-saving modern biotechnology.',
    practiceQuestions: [
      {question: 'Distinguish between genotype and phenotype with one example.', answer: 'Genotype is the genetic allele makeup (e.g., Tt); phenotype is the observable trait produced (e.g., Tall stem).'},
      {question: 'If one parent is AA and the other is AS, what are the possible child genotypes and percentages?', answer: '50% AA and 50% AS (0% chance of SS).'},
      {question: 'How many chromosomes are inside (a) a human skin cell and (b) a sperm/egg gamete?', answer: '(a) 46 (23 pairs, diploid); (b) 23 (haploid).'},
      {question: 'Give two examples of traditional biotechnology and two of modern biotechnology.', answer: 'Traditional: bread baking (yeast) & yoghurt fermentation. Modern: recombinant human insulin & engineered vaccines.'},
      {question: 'Which DNA base pairs with Adenine (A) and which with Cytosine (C)?', answer: 'A pairs with Thymine (T); C pairs with Guanine (G).'},
      {question: 'Cross a homozygous tall plant (TT) with a short plant (tt). State the F₁ genotype and phenotype.', answer: '100% Tt (all heterozygous Tall).'},
    ],
  },
];
