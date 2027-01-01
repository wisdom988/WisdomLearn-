import type {LessonTopic} from '../../types';

export const BS_JSS3_T2_TOPICS: LessonTopic[] = [
  {
    id: 'jss3-basic-science-t2-s1',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'basic-science',
    order: 3,
    title: 'Light Energy: Mirrors & Lenses',
    summary:
      'Review how light travels in straight lines, reflects in plane and curved mirrors, refracts through lenses, and splits into a rainbow spectrum.',
    readMinutes: 10,
    notes: [
      'Light is a form of energy travelling in straight lines through vacuum at ~3 × 10⁸ m/s.',
      'Reflection obeys: angle of incidence (i) = angle of reflection (r).',
      'Plane mirrors form upright, virtual, laterally inverted, same-size images.',
      'Refraction bends light across transparent materials (glass prisms, lenses, eye cornea).',
    ],
    introduction:
      'Without light energy, plants could not make food, eyes could not see colours, and solar panels could not charge phones. Whether checking your uniform in a plane mirror, reading through eyeglasses, or admiring a rainbow after rain, simple rules of reflection and refraction are always at work.',
    definitions: [
      {term: 'Reflection', meaning: 'Bouncing back of light rays when they strike a polished opaque surface such as a mirror.'},
      {term: 'Refraction', meaning: 'Bending of light rays when crossing from one transparent medium (air) into another (glass/water).'},
      {term: 'Dispersion', meaning: 'Splitting of white light into seven colours (ROYGBIV) using a triangular glass prism.'},
      {term: 'Lateral inversion', meaning: 'Left-right reversal of an image seen in a flat plane mirror.'},
    ],
    formulas: [
      {label: 'Law of reflection', expression: 'i = r', notes: 'Both angles measured from the normal line.'},
      {label: 'Number of images (two mirrors)', expression: 'N = (360° / θ) − 1', notes: 'θ is the angle between two flat mirrors.'},
    ],
    sections: [
      {
        heading: 'Mirrors: Plane, Concave & Convex',
        paragraphs: [
          'Mirrors redirect light smoothly without absorbing most of it. Each mirror shape serves a unique daily purpose.',
        ],
        bullets: [
          'Plane mirror: dressing mirrors, periscopes (two mirrors at 45°), kaleidoscopes.',
          'Concave mirror (curves inward): focuses light for torches, headlights, solar cookers, and shaving magnification.',
          'Convex mirror (bulges outward): car side mirrors and shop security domes for wide upright views.',
        ],
      },
      {
        heading: 'Lenses and Colour Spectrum',
        paragraphs: [
          'Curved glass lenses bend light into cameras, microscopes, spectacles, and the human eye. Convex lenses converge rays to help long-sighted people; concave lenses diverge rays for short-sighted people.',
          'When white sunlight enters a glass prism or falling raindrops, violet bends most and red bends least—revealing ROYGBIV (Red, Orange, Yellow, Green, Blue, Indigo, Violet).',
        ],
      },
    ],
    typesList: [
      {name: 'Transparent Material', description: 'Transmits light clearly so objects are seen sharply.', example: 'Clean glass, pure water, air'},
      {name: 'Translucent Material', description: 'Lets partial scattered light through (blurry).', example: 'Frosted glass, oiled paper'},
      {name: 'Opaque Material', description: 'Blocks light completely and casts shadows.', example: 'Wood, concrete wall, metal sheet'},
    ],
    characteristics: [
      'Rectilinear propagation explains sharp shadows and pinhole cameras.',
      'Image in a plane mirror lies as far behind as the object stands in front.',
      'Red bends least; violet bends most in a prism.',
    ],
    advantages: [
      'Optical mirrors and lenses power eyeglasses, cameras, solar heaters, and microscopes.',
    ],
    disadvantages: [
      'Glare from intense sunlight or mirrors can harm sensitive retinas.',
    ],
    table: {
      title: 'Quick Guide to Mirrors & Lenses',
      headers: ['Optical Device', 'Action on Parallel Rays', 'Key Image / Use'],
      rows: [
        ['Plane mirror', 'Reflects parallel', 'Same-size, upright, laterally inverted'],
        ['Concave mirror', 'Converges', 'Headlights, shaving, solar cooker'],
        ['Convex mirror', 'Diverges', 'Wide upright car side-view'],
        ['Convex lens', 'Converges', 'Camera, magnifying glass, long sight'],
        ['Concave lens', 'Diverges', 'Peephole, short sight (myopia)'],
      ],
    },
    diagram: {
      title: 'White Light Dispersion Through a Prism',
      ascii:
        '                 /\\\n' +
        '  White light ==/  \\==> Red (bends least)\n' +
        '               /    \\=> Orange / Yellow / Green / Blue\n' +
        '              /______\\> Violet (bends most)',
      description:
        'A glass prism bends different colours of sunlight by slightly different angles, separating white light into the rainbow band ROYGBIV.',
    },
    workedExamples: [
      {
        problem: 'A ray hits a plane mirror making an angle of 35° with the mirror surface. Find the angle of reflection.',
        steps: [
          'Angle of incidence is measured from the NORMAL (90° to surface).',
          'i = 90° − 35° = 55°.',
          'By law of reflection: r = i = 55°.',
        ],
        answer: '55°.',
      },
      {
        problem: 'How many images appear between two plane mirrors inclined at 90°?',
        steps: [
          'N = (360° / 90°) − 1 = 4 − 1 = 3 images.',
        ],
        answer: '3 images.',
      },
      {
        problem: 'Why is the word AMBULANCE printed backwards on the front of emergency vans?',
        steps: [
          'Plane rear-view mirrors reverse images left-to-right (lateral inversion).',
          'Reversed letters appear forward and readable immediately to drivers ahead.',
        ],
        answer: 'So lateral inversion in drivers’ rear-view mirrors reads AMBULANCE normally.',
      },
    ],
    keyPoints: [
      'Light travels in straight lines; i = r on mirrors.',
      'Plane mirror images are virtual, upright, same size, laterally inverted.',
      'Concave mirrors converge; convex mirrors give wide views.',
      'Convex lenses fix long sight; concave lenses fix short sight.',
      'Prisms split white light into ROYGBIV.',
    ],
    topicSummary:
      'Light travels straight at high speed, reflects symmetrically off mirrors, refracts through curved lenses and eyes, and disperses into seven rainbow colours in prisms—forming the basis of cameras, glasses, and everyday vision.',
    practiceQuestions: [
      {question: '1. State the two laws of reflection.', answer: 'The incident ray, reflected ray, and normal lie in one plane; and angle of incidence equals angle of reflection (i = r).'},
      {question: '2. Give three properties of an image in a plane mirror.', answer: 'Virtual, upright, same size as object, laterally inverted, and equal distance behind the mirror.'},
      {question: '3. Which device splits white light into ROYGBIV?', answer: 'A triangular glass prism.'},
      {question: '4. Find the number of images between two mirrors inclined at 60°.', answer: 'N = (360/60) − 1 = 5 images.'},
      {question: '5. Which colour bends most during dispersion in glass?', answer: 'Violet.'},
      {question: '6. Which lens corrects short-sightedness?', answer: 'A concave (diverging) lens.'},
    ],
  },
  {
    id: 'jss3-basic-science-t2-s2',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'basic-science',
    order: 4,
    title: 'Sound Energy & Hearing Mechanism',
    summary:
      'Trace how vibrations travel as sound waves, bounce as echoes, and pass through outer, middle, and inner ear parts to reach the brain.',
    readMinutes: 10,
    notes: [
      'All sound is produced by vibrating objects and travels through solids, liquids, and gases—NOT vacuum.',
      'Sound travels fastest in solids, slower in liquids, slowest in air (~340 m/s).',
      'Echoes are reflected sounds used in sonar, bats, and auditorium acoustic design.',
      'The human ear converts air vibrations into nerve impulses via eardrum, ossicles, and cochlea.',
    ],
    introduction:
      'From a talking drum across the compound to a teacher’s voice in class, every sound begins as a rapid vibration. Inside your head sits one of nature’s finest biological microphones—the human ear—turning tiny air ripples into speech, warning signals, and music in milliseconds.',
    definitions: [
      {term: 'Vibration', meaning: 'Rapid back-and-forth motion that generates sound waves.'},
      {term: 'Echo', meaning: 'Reflected sound bouncing off a hard wall, hill, or seabed.'},
      {term: 'Cochlea', meaning: 'Spiral fluid-filled tube in the inner ear that turns vibrations into nerve signals.'},
      {term: 'Noise pollution', meaning: 'Unwanted, loud, harsh sound that disturbs comfort, sleep, or hearing.'},
    ],
    formulas: [
      {label: 'Echo distance', expression: 'd = (Speed × Time) / 2', notes: 'Divided by 2 because sound travels to wall and back.'},
    ],
    sections: [
      {
        heading: 'Parts of the Human Ear & Hearing Path',
        paragraphs: [
          'Sound journeys neatly across three regions of the ear before your brain interprets meaning.',
        ],
        bullets: [
          'Outer ear: pinna funnels sound down the ear canal to strike the eardrum (tympanic membrane).',
          'Middle ear: three tiny bones—hammer, anvil, stirrup (ossicles)—amplify vibrations. Eustachian tube balances air pressure.',
          'Inner ear: cochlea converts vibrations into electrical impulses sent along the auditory nerve to the brain. Semicircular canals control body balance.',
        ],
      },
      {
        heading: 'Protecting Ears & Controlling Noise',
        paragraphs: [
          'Loud generators, blaring speakers, and poking sharp cotton swabs into ear canals cause permanent deafness.',
        ],
        bullets: [
          'Never insert sharp sticks or pins to clean earwax (eardrums tear easily).',
          'Keep earphone volume moderate; use ear defenders near loud mills/factories.',
          'Soft curtains and carpets absorb echoes inside halls and cinemas.',
        ],
      },
    ],
    typesList: [
      {name: 'Musical Sound', description: 'Regular, pleasant periodic vibrations.', example: 'Flute, choir, talking drum'},
      {name: 'Noise', description: 'Irregular, harsh, unpleasant sound.', example: 'Honking traffic, heavy grinding mill'},
    ],
    characteristics: [
      'Needs a material medium (cannot cross empty space).',
      'Higher frequency = higher pitch; larger amplitude = louder sound.',
      'Soft porous materials absorb echoes; hard smooth walls reflect them.',
    ],
    advantages: [
      'Enables spoken communication, early hazard alerts (sirens), and ship sonar.',
    ],
    disadvantages: [
      'Long-term loud noise causes stress, poor sleep, and irreversible hearing loss.',
    ],
    table: {
      title: 'Three Main Regions of the Human Ear',
      headers: ['Region', 'Key Structures', 'Main Function'],
      rows: [
        ['Outer ear', 'Pinna, ear canal, eardrum', 'Collects waves & vibrates eardrum'],
        ['Middle ear', 'Hammer, anvil, stirrup, Eustachian tube', 'Amplifies vibrations & balances pressure'],
        ['Inner ear', 'Cochlea, semicircular canals, auditory nerve', 'Sends sound signals to brain & aids balance'],
      ],
    },
    diagram: {
      title: 'Pathway of Sound in the Ear',
      ascii:
        '  [Pinna] -> [Ear canal] -> [Eardrum] -> [Ossicles: H-A-S] -> [Cochlea] -> [Auditory Nerve] -> [Brain]',
      description:
        'Air pressure waves vibrate the eardrum, tiny bones boost the motion, and cochlea hair cells convert it into brain-readable electrical signals.',
    },
    workedExamples: [
      {
        problem: 'A clap echoes back from a school hall wall after 0.4 s (speed of sound = 340 m/s). How far away is the wall?',
        steps: [
          'd = (v × t) / 2 = (340 × 0.4) / 2 = 136 / 2 = 68 m.',
        ],
        answer: '68 m.',
      },
      {
        problem: 'Which part of the ear helps you stay upright while walking without falling?',
        steps: [
          'Fluid inside the inner ear’s semicircular canals tracks head tilting.',
        ],
        answer: 'Semicircular canals (in the inner ear).',
      },
      {
        problem: 'Why do empty tiled rooms echo more than furnished carpeted rooms?',
        steps: [
          'Hard bare tiles reflect sound waves sharply.',
          'Curtains, sofas, and carpets absorb sound energy, stopping echoes.',
        ],
        answer: 'Hard smooth surfaces reflect sound; soft furnishings absorb it.',
      },
    ],
    keyPoints: [
      'Sound comes from vibrations and cannot travel through vacuum.',
      'Fastest in solids, slowest in gases.',
      'Ossicles (hammer, anvil, stirrup) amplify eardrum vibrations.',
      'Cochlea sends hearing signals; semicircular canals control balance.',
      'Protect eardrums from loud noise and sharp objects.',
    ],
    topicSummary:
      'Vibrations travel through solids, liquids, and gases as sound waves. The human ear funnels them through pinna, eardrum, ossicles, and cochlea to the brain, while healthy noise habits preserve hearing for life.',
    practiceQuestions: [
      {question: '1. In which state of matter does sound travel fastest?', answer: 'Solids.'},
      {question: '2. Name the three tiny bones in the middle ear.', answer: 'Hammer (malleus), anvil (incus), and stirrup (stapes).'},
      {question: '3. State the function of the Eustachian tube.', answer: 'It equalises air pressure on both sides of the eardrum.'},
      {question: '4. Find cliff distance if an echo returns in 3 s (v = 340 m/s).', answer: 'd = (340 × 3) / 2 = 510 m.'},
      {question: '5. Give two ways to care for the human ear.', answer: 'Avoid poking sharp objects into the ear canal and limit exposure to dangerously loud music/noise.'},
      {question: '6. Which inner ear part sends impulses to the brain?', answer: 'The cochlea via the auditory nerve.'},
    ],
  },
  {
    id: 'jss3-basic-science-t2-s3',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'basic-science',
    order: 5,
    title: 'Magnetism & Electromagnets',
    summary:
      'Review magnetic poles, magnetic vs non-magnetic materials, compass navigation, and building temporary electromagnets.',
    readMinutes: 9,
    notes: [
      'Magnets attract magnetic metals: iron, steel, nickel, and cobalt (NOT copper, brass, aluminium, or wood).',
      'Like poles repel (N–N, S–S); unlike poles attract (N–S).',
      'A freely suspended bar magnet always aligns North–South because of Earth’s magnetic field.',
      'Electromagnets switch ON/OFF using current around a soft-iron core.',
    ],
    introduction:
      'Magnets keep refrigerator doors shut, guide ships and hikers with compasses, hold electric doorbells ringing, and turn motors inside fans and blenders. Understanding poles, attraction, and electromagnets links everyday hardware directly to modern electrical tech.',
    definitions: [
      {term: 'Magnetic material', meaning: 'Substance strongly attracted by a magnet (iron, steel, nickel, cobalt).'},
      {term: 'Magnetic poles', meaning: 'Ends of a magnet (North and South) where magnetic pull is strongest.'},
      {term: 'Compass', meaning: 'Small pivoted magnetised needle pointing toward Earth’s magnetic North pole.'},
      {term: 'Electromagnet', meaning: 'Temporary magnet made by passing DC through a coil wrapped around soft iron.'},
    ],
    formulas: [
      {label: 'Basic pole rule', expression: 'Like poles REPEL  |  Unlike poles ATTRACT', notes: 'Repulsion is the only sure test for a true magnet.'},
    ],
    sections: [
      {
        heading: 'How to Care for & Test a Magnet',
        paragraphs: [
          'Two objects attracting could simply be a magnet pulling an unmagnetised iron nail! Only repulsion proves BOTH items are true magnets.',
        ],
        bullets: [
          'Protect bar magnets by storing in pairs with soft-iron keepers across opposite poles.',
          'Never drop, hammer, or heat a magnet red-hot—it scrambles internal alignment (demagnetisation).',
        ],
      },
      {
        heading: 'Electromagnets in Everyday Tech',
        paragraphs: [
          'Wrapping insulated copper wire around an iron nail connected to a battery creates an instant electromagnet. Strength grows with more coil turns, stronger current, and a soft-iron core.',
        ],
        bullets: [
          'Used in scrapyard cranes, electric bells, loudspeakers, MRI hospital scanners, and circuit breakers.',
        ],
      },
    ],
    typesList: [
      {name: 'Natural Magnet', description: 'Naturally magnetic iron ore.', example: 'Lodestone (magnetite)'},
      {name: 'Permanent Magnet', description: 'Retains magnetism long-term (hard steel).', example: 'Compass needle, speaker magnet'},
      {name: 'Temporary Electromagnet', description: 'Magnetic only while electricity flows (soft iron).', example: 'Electric bell, relay, crane'},
    ],
    characteristics: [
      'A magnet always has BOTH North and South poles—breaking it creates two smaller magnets.',
      'Field lines point N → S outside the magnet.',
      'Earth’s North geographical pole acts like a magnetic South pole attracting compass North tips.',
    ],
    advantages: [
      'Electromagnets allow remote ON/OFF lifting of heavy steel scrap and fast switching in relays.',
    ],
    disadvantages: [
      'Strong magnets can damage old magnetic-strip ATM cards if pressed against them.',
    ],
    table: {
      title: 'Magnetic vs Non-Magnetic Materials',
      headers: ['Magnetic (Attracted)', 'Non-Magnetic (Not Attracted)'],
      rows: [
        ['Iron, Steel', 'Copper, Aluminium, Brass'],
        ['Nickel, Cobalt', 'Wood, Plastic, Glass, Paper'],
      ],
    },
    diagram: {
      title: 'Simple Nail Electromagnet',
      ascii:
        '   [+]---[Battery]---[-]\n' +
        '    |                  |\n' +
        '    +===/\\/\\/\\/\\/\\/\\===+   (insulated copper wire)\n' +
        '       [Soft-Iron Nail]  --> attracts paperclips when ON!',
      description:
        'Electric current looping around the soft-iron nail turns it into a strong temporary magnet that drops the clips immediately when disconnected.',
    },
    workedExamples: [
      {
        problem: 'How can you prove beyond doubt that an unmarked metal bar is a permanent magnet and not plain iron?',
        steps: [
          'Bring a known North pole close to one end, then the other end of the bar.',
          'Plain iron attracts BOTH ends; a magnet ATTRACTS one end and REPELS the other.',
        ],
        answer: 'Test for repulsion—only a true magnet can repel another magnet pole.',
      },
      {
        problem: 'Why does a fridge magnet stick to a steel door but fail to stick to an aluminium window frame?',
        steps: [
          'Steel contains iron (magnetic).',
          'Aluminium is a non-magnetic metal.',
        ],
        answer: 'Steel is magnetic; aluminium is non-magnetic.',
      },
      {
        problem: 'Give two ways to make a homemade nail electromagnet stronger.',
        steps: [
          'Wrap more turns of insulated copper wire closely around the nail.',
          'Add a second battery cell in series to boost current.',
        ],
        answer: 'Increase coil turns and increase electric current.',
      },
    ],
    keyPoints: [
      'Only iron, steel, nickel, and cobalt are common magnetic materials.',
      'Repulsion is the only sure test of magnetism.',
      'Never heat or hammer magnets—use iron keepers in storage.',
      'More turns + higher current + soft-iron core = stronger electromagnet.',
      'Suspended bar magnet aligns North–South.',
    ],
    topicSummary:
      'Magnets attract iron, steel, nickel, and cobalt with strong N/S poles where likes repel and unlikes attract. Temporary electromagnets using soft iron and coiled current drive bells, cranes, relays, and modern electronics.',
    practiceQuestions: [
      {question: '1. Name three magnetic elements/materials.', answer: 'Iron, steel, nickel, and cobalt.'},
      {question: '2. State the surest test to identify a magnet.', answer: 'Repulsion between like poles.'},
      {question: '3. Give two ways a permanent magnet can lose its magnetism.', answer: 'Heating strongly, hammering/dropping repeatedly, or storing carelessly with like poles together.'},
      {question: '4. What happens if you snap a bar magnet into two halves?', answer: 'Each half becomes a complete smaller magnet with its own North and South poles.'},
      {question: '5. State two uses of electromagnets.', answer: 'Electric doorbells, scrapyard cranes, loudspeakers, or circuit breakers.'},
      {question: '6. Which way does a freely swinging compass needle point?', answer: 'Roughly North–South.'},
    ],
  },
  {
    id: 'jss3-basic-science-t2-s4',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'basic-science',
    order: 6,
    title: 'Electrical Energy & Home Safety',
    summary:
      'Review simple series/parallel circuits, energy meter reading, circuit protection (fuses/earthing), and emergency shock response.',
    readMinutes: 10,
    notes: [
      'Electricity needs a complete closed conducting path from supply through load and back.',
      'Homes wire lamps and sockets in parallel so every appliance gets full voltage independently.',
      'Fuses, circuit breakers, and earthing protect lives and prevent electrical fires.',
      'NEVER touch an electrocution victim while power is still switched ON!',
    ],
    introduction:
      'Electricity powers lights, refrigerators, fans, phones, and water pumps—yet careless wiring makes it a deadly hazard. Understanding simple circuits, earthing, fuses, and safe emergency steps protects your whole household every single day.',
    definitions: [
      {term: 'Conductor', meaning: 'Material allowing electric current to flow easily (copper, aluminium, salt water).'},
      {term: 'Insulator', meaning: 'Material blocking electric current flow (rubber, PVC, dry wood, glass).'},
      {term: 'Short circuit', meaning: 'Accidental low-resistance path between live and neutral wires causing huge heating current.'},
      {term: 'Earthing', meaning: 'Connecting metal appliance frames directly to ground so stray fault current flows safely away.'},
    ],
    formulas: [
      {label: 'Bill calculation', expression: 'Cost = kW × Hours × Rate per kWh', notes: 'Convert watts to kW by dividing by 1,000.'},
    ],
    sections: [
      {
        heading: 'Safety Devices Protecting Your Home',
        paragraphs: [
          'Every properly wired Nigerian building pairs multiple layers of safety so one fault never turns fatal.',
        ],
        bullets: [
          'Fuse & MCB (circuit breaker): break live power automatically when overload or short circuit occurs.',
          'PVC insulation: wraps live copper conductors to prevent bare contact.',
          'Earth wire (green/yellow): safely directs leaking current to the ground rod.',
          'Voltage stabiliser / surge protector: shields TVs and fridges from sudden power spikes.',
        ],
      },
      {
        heading: 'Electric Shock First Aid',
        paragraphs: [
          'If someone collapses touching a faulty appliance, act fast but protect yourself first so there are not two victims.',
        ],
        bullets: [
          '1. Immediately switch OFF the main breaker/socket (do NOT grab the person bare-handed!).',
          '2. If switch cannot be reached, push the wire aside using a DRY wooden broom or plastic chair.',
          '3. Call emergency medical help; check breathing and keep victim warm/flat.',
        ],
      },
    ],
    typesList: [
      {name: 'Series Connection', description: 'One path; one blown bulb turns everything off.', example: 'Simple torch cells'},
      {name: 'Parallel Connection', description: 'Separate branches with equal full voltage.', example: 'House room lighting & sockets'},
    ],
    characteristics: [
      'Wet skin conducts electricity much better than dry skin—keep sockets away from bathrooms.',
      'Overloading sockets with irons/heaters melts plugs and causes sparks.',
      'Replace frayed cables immediately rather than wrapping loosely in cellophane.',
    ],
    advantages: [
      'Safe parallel wiring plus MCBs deliver clean convenient power to every room.',
    ],
    disadvantages: [
      'Illegal tampering ("bypassing meters") creates deadly shock and fire risks.',
    ],
    table: {
      title: 'Safe vs Unsafe Home Electrical Habits',
      headers: ['Unsafe Habit (Danger)', 'Safe Habit (Protection)'],
      rows: [
        ['Touching switches with wet hands', 'Dry hands thoroughly before touching'],
        ['Replacing blown fuse with thick nail', 'Install exact rated cartridge fuse / MCB'],
        ['Plugging 4 high-heat appliances in one strip', 'Spread heavy loads across wall sockets'],
        ['Running frayed/peeling cords under rugs', 'Repair or replace damaged cables promptly'],
      ],
    },
    diagram: {
      title: 'Simple Protected Home Appliance Loop',
      ascii:
        '  [Live 230V] -> [Switch] -> [Fuse/MCB] -> [Metal Kettle] -> [Neutral 0V]\n' +
        '                                                 |\n' +
        '                                           [Earth ===> Ground]',
      description:
        'Both switch and fuse sit on the live wire; the earth wire grounds the metal body so any internal loose wire trips the fuse immediately instead of shocking the user.',
    },
    workedExamples: [
      {
        problem: 'A 100 W ceiling fan runs 8 hours daily for 5 days at ₦80/kWh. Compute the electricity cost.',
        steps: [
          'Convert power: 100 W = 0.1 kW.',
          'Total hours = 8 × 5 = 40 h.',
          'Units = 0.1 × 40 = 4 kWh.',
          'Cost = 4 × ₦80 = ₦320.',
        ],
        answer: '₦320.',
      },
      {
        problem: 'Why should you pull a plug out by its plastic body rather than yanking the cord?',
        steps: [
          'Yanking the cord loosens live/neutral wires inside the plug terminals.',
          'Loose strands touch and cause short circuits, sparks, or live shocks.',
        ],
        answer: 'Yanking damages internal cable connections and exposes bare live wires.',
      },
      {
        problem: 'State the very first action if you see a sibling getting shocked by a washing machine.',
        steps: [
          'Touching the sibling directly passes current into your body too.',
          'Cut off power at the wall switch or main distribution board immediately.',
        ],
        answer: 'Turn off the main power switch immediately without touching the victim.',
      },
    ],
    keyPoints: [
      'Copper conducts; PVC/rubber insulates.',
      'Parallel circuits power every home independently.',
      'Switch + fuse always belong on the Live wire.',
      'Earthing prevents metal casings from becoming live.',
      'Always cut power FIRST before rescuing a shock victim.',
    ],
    topicSummary:
      'Safe home electricity combines parallel wiring, copper conductors wrapped in PVC insulation, live-side fuses/MCBs, and reliable earthing. Dry hands, undamaged cords, and smart first-aid responses keep households safe from shock and fire.',
    practiceQuestions: [
      {question: '1. Distinguish a conductor from an insulator with two examples each.', answer: 'Conductors allow current (copper, aluminium); insulators block current (rubber, PVC, dry wood).'},
      {question: '2. What is a short circuit?', answer: 'An accidental low-resistance connection between live and neutral wires allowing dangerously high current to flow.'},
      {question: '3. Give the main purpose of an earth wire.', answer: 'To safely channel leaking fault current from metal appliance casings into the ground and blow the fuse.'},
      {question: '4. Find the cost of running a 2 kW cooker for 3 hours at ₦90/kWh.', answer: '2 × 3 × ₦90 = ₦540.'},
      {question: '5. Why must switches NOT be placed inside wet shower stalls?', answer: 'Water lowers skin resistance and conducts current, greatly increasing risk of fatal electrocution.'},
      {question: '6. State two steps to take when rescuing an electrocution victim.', answer: 'Switch off the main supply first (or separate wire with dry wood/plastic), then call medical help and check breathing.'},
    ],
  },
  {
    id: 'jss3-basic-science-t2-s5',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'basic-science',
    order: 7,
    title: 'Radioactivity Intro & Safety',
    summary:
      'Introduce unstable atomic nuclei, alpha/beta/gamma rays, helpful medical and agricultural uses, and radiation safety precautions.',
    readMinutes: 9,
    notes: [
      'Radioactivity is the spontaneous breakdown of unstable nuclei emitting α, β, or γ rays.',
      'Penetrating power: Alpha (stopped by paper) < Beta (aluminium) < Gamma (thick lead/concrete).',
      'Peaceful uses include cancer therapy, sterilising syringes, food preservation, and crop breeding.',
      'Keep exposure safe via time limits, distance (tongs), and lead shielding.',
    ],
    introduction:
      'Most atoms around us—like carbon in pencils and oxygen in air—are completely stable. A few rare elements such as uranium and radium hold unstable nuclei that release invisible rays spontaneously. Used carefully, radioactivity fights cancer and saves crops; handled recklessly, it damages living cells.',
    definitions: [
      {term: 'Radioactive element', meaning: 'Element whose unstable atoms spontaneously emit α, β, or γ radiation (e.g., uranium, radium).'},
      {term: 'Radioisotope', meaning: 'Radioactive version of an element used in medicine, farming, or dating (e.g., Cobalt-60, Carbon-14).'},
      {term: 'Radiation shield', meaning: 'Dense barrier such as lead or thick concrete used to absorb harmful penetrating rays.'},
    ],
    formulas: [
      {label: 'Three safety principles', expression: 'Less TIME  +  More DISTANCE  +  Lead SHIELDING', notes: 'ALARA: As Low As Reasonably Achievable.'},
    ],
    sections: [
      {
        heading: 'Three Types of Radioactive Emissions',
        paragraphs: [
          'Unstable atoms stabilise themselves by shooting out particles or high-energy rays.',
        ],
        bullets: [
          'Alpha (α): heavy particle (+2); blocked by paper or outer skin; dangerous if swallowed/inhaled.',
          'Beta (β): light fast electron (−1); blocked by thin aluminium sheet.',
          'Gamma (γ): invisible high-energy wave (no charge/mass); needs thick lead or concrete to block.',
        ],
      },
      {
        heading: 'Beneficial Applications vs Hazards',
        paragraphs: [
          'Radioactive tools serve hospitals, farms, and factories worldwide when properly regulated.',
        ],
        bullets: [
          'Medicine: Cobalt-60 kills cancer tumours; iodine tracers diagnose thyroid issues; sterilises bandages/syringes.',
          'Agriculture: controlled gamma rays kill pest insects and extend shelf life of stored tubers/grains.',
          'Hazards: genetic mutations, radiation burns, leukaemia, hair loss, birth defects, and long-lived waste.',
        ],
      },
    ],
    typesList: [
      {name: 'Natural Radioactivity', description: 'Occurs spontaneously in rocks/earth elements.', example: 'Uranium, thorium, radium'},
      {name: 'Artificial Radioisotopes', description: 'Produced in labs/reactors for targeted medicine.', example: 'Cobalt-60, Iodine-131'},
    ],
    characteristics: [
      'Invisible, odourless, silent—detected by Geiger–Müller (GM) counters or film badges.',
      'Not stopped by boiling, freezing, or dissolving.',
      'Marked everywhere with the yellow-and-black trefoil warning symbol.',
    ],
    advantages: [
      'Non-surgical cancer therapy, germ-free medical supplies, and pest control.',
    ],
    disadvantages: [
      'Severe cell/DNA damage from unshielded exposure or nuclear accidents.',
    ],
    table: {
      title: 'Quick Comparison of α, β, and γ Rays',
      headers: ['Ray', 'Blocked By', 'Hazard Level Outside Body'],
      rows: [
        ['Alpha (α)', 'Paper / skin', 'Low outside (very high if swallowed)'],
        ['Beta (β)', 'Thin aluminium (~5 mm)', 'Moderate skin/eye hazard'],
        ['Gamma (γ)', 'Thick lead / concrete', 'Very high penetrating hazard'],
      ],
    },
    diagram: {
      title: 'Shielding Barriers',
      ascii:
        '  Source -> α | Paper\n' +
        '         -> β --------| Aluminium\n' +
        '         -> γ -----------------| Lead / Concrete Wall',
      description:
        'Gamma rays require dense thick lead walls, whereas paper stops alpha particles completely.',
    },
    workedExamples: [
      {
        problem: 'Why do hospital radiology workers wear small film badges on their coats?',
        steps: [
          'Radiation is invisible and unfelt.',
          'Badges darken according to total radiation received so workers stay below safe limits.',
        ],
        answer: 'To monitor cumulative radiation exposure and keep staff safe.',
      },
      {
        problem: 'Which type of radiation is used to sterilise sealed plastic syringes?',
        steps: [
          'Gamma rays pass right through sealed plastic packets and kill all hidden bacteria without melting the plastic.',
        ],
        answer: 'Gamma (γ) radiation.',
      },
      {
        problem: 'Name the three golden rules of radiation protection.',
        steps: [
          'Keep exposure short, stand far away (use tongs), and place lead shielding between you and the source.',
        ],
        answer: 'Minimise time, maximise distance, and use shielding.',
      },
    ],
    keyPoints: [
      'α = paper; β = aluminium; γ = thick lead/concrete.',
      'Cobalt-60 treats cancer; Carbon-14 dates ancient fossils.',
      'GM tubes detect invisible radioactivity.',
      'Always respect the yellow/black trefoil warning sign.',
      'Time, distance, and shielding prevent radiation injury.',
    ],
    topicSummary:
      'Radioactivity emits alpha, beta, and gamma rays from unstable atomic nuclei. Strict shielding, monitoring badges, and safe handling let medicine, agriculture, and archaeology benefit while preventing severe cell damage.',
    practiceQuestions: [
      {question: '1. Define radioactivity.', answer: 'Spontaneous emission of alpha, beta, or gamma radiation from unstable atomic nuclei.'},
      {question: '2. Name two naturally radioactive elements.', answer: 'Uranium, radium, or thorium.'},
      {question: '3. Which material stops gamma rays safely?', answer: 'Thick lead or thick concrete.'},
      {question: '4. Give two peaceful uses of radioactivity.', answer: 'Cancer treatment (radiotherapy), sterilising medical tools, or dating archaeological artefacts.'},
      {question: '5. State two harmful effects of excess radiation exposure.', answer: 'Radiation burns, DNA mutation, cancer/leukaemia, or genetic defects.'},
      {question: '6. Mention the instrument used to detect radioactive rays.', answer: 'Geiger–Müller (GM) counter (or photographic film badge).'},
    ],
  },
  {
    id: 'jss3-basic-science-t2-s6',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'basic-science',
    order: 8,
    title: 'Ethical Issues in Science & Tech',
    summary:
      'Weigh right vs wrong in applying science and technology—weapons, privacy, medical ethics, pollution, and responsible digital citizenship.',
    readMinutes: 9,
    notes: [
      'Science itself is neutral; human choices make its applications beneficial or harmful.',
      'Ethics asks whether a scientific action respects human life, fairness, privacy, and nature.',
      'Key ethical debates: weapons of war, AI/social media misinformation, cloning, animal testing, and industrial pollution.',
      'Responsible scientists obey honesty, informed consent, safety, and environmental care.',
    ],
    introduction:
      'The very same internet connecting Nigerian students to free textbooks can spread scams and cyberbullying. The very same chemistry making life-saving antibiotics can pollute creeks or create explosives. Ethics guides society to steer powerful science toward healing, fairness, and human dignity.',
    definitions: [
      {term: 'Ethics', meaning: 'Moral principles guiding right and wrong conduct in research, medicine, and technology use.'},
      {term: 'Right application', meaning: 'Using scientific knowledge to save lives, reduce poverty, educate, and protect Earth.'},
      {term: 'Wrong application', meaning: 'Misusing science for harm, deceit, warfare, cheating, or environmental destruction.'},
      {term: 'Cyberethics', meaning: 'Honest, safe, respectful behaviour online (protecting privacy, avoiding scams/plagiarism).'},
    ],
    formulas: [
      {label: 'Ethical decision check', expression: 'Safe? + Honest? + Fair? + Protects Nature?', notes: 'Apply before sharing data or launching tech.'},
    ],
    sections: [
      {
        heading: 'Examples of Good vs Harmful Science Uses',
        paragraphs: [
          'Every breakthrough demands thoughtful rules before widespread use.',
        ],
        bullets: [
          'Medicine: vaccines save millions; counterfeit fake drugs kill unsuspecting patients.',
          'Nuclear energy: cancer therapy vs destructive nuclear bombs.',
          'Internet & phones: online learning & mobile banking vs cyberfraud, privacy leaks, and exam malpractice.',
          'Biotechnology: disease-resistant crops vs reckless ecosystem tampering without testing.',
        ],
      },
      {
        heading: 'Honesty & Digital Citizenship for Students',
        paragraphs: [
          'Ethical science starts right inside the school laboratory and on your phone screen.',
        ],
        bullets: [
          'Record real experimental measurements honestly—never fabricate lab results.',
          'Credit sources instead of plagiarising essays or code.',
          'Verify health/news messages before forwarding rumours on chat apps.',
        ],
      },
    ],
    typesList: [
      {name: 'Medical Ethics', description: 'Informed consent, patient privacy, safe tested drugs.', example: 'Clinical trials approved before public release'},
      {name: 'Environmental Ethics', description: 'Preventing oil spills, dumping, and deforestation.', example: 'Treating factory waste before river discharge'},
      {name: 'Digital Ethics', description: 'Respecting privacy, truth, and intellectual property online.', example: 'No hacking, phishing, or cyberbullying'},
    ],
    characteristics: [
      'Moral values must advance alongside technical skill.',
      'Laws, regulatory bodies (NAFDAC, NCC, NESREA), and peer review enforce ethics.',
      'Transparency builds public trust in science and vaccines.',
    ],
    advantages: [
      'Ethical guidelines prevent avoidable human suffering, fraud, and ecological disaster.',
    ],
    disadvantages: [
      'Ignoring ethics erodes trust in technology and creates global conflict.',
    ],
    table: {
      title: 'Beneficial vs Harmful Applications of Technology',
      headers: ['Field', 'Right / Ethical Use', 'Wrong / Unethical Use'],
      rows: [
        ['Chemistry', 'Medicines, clean water treatment', 'Chemical weapons, fake street pills'],
        ['Internet / ICT', 'Learning, telemedicine, banking', 'Online fraud, cyberbullying, piracy'],
        ['Nuclear science', 'Cancer radiotherapy, dating fossils', 'Atomic bombs, careless waste dumping'],
        ['Genetics', 'Drought-tolerant maize, medical cures', 'Unsafe unregulated human experiments'],
      ],
    },
    diagram: {
      title: 'Balance of Power and Responsibility',
      ascii:
        '      [Scientific Power]  =====>  must balance with  <=====  [Moral Ethics]\n' +
        '                                      |\n' +
        '                       [Safe, Fair, Sustainable Progress]',
      description:
        'Technology accelerates human capability; strong ethical standards ensure that capability uplifts rather than harms communities.',
    },
    workedExamples: [
      {
        problem: 'A student adjusts a wrong lab reading so it matches the textbook answer. Why is this unethical?',
        steps: [
          'Science relies on truthful evidence.',
          'Faking data hides real mistakes and destroys scientific integrity.',
          'Honest reporting lets teachers correct setup errors properly.',
        ],
        answer: 'It is scientific dishonesty (data fabrication) and violates research integrity.',
      },
      {
        problem: 'Give two ethical rules before forwarding a viral medical cure message on social media.',
        steps: [
          'Check whether credible health bodies (e.g., WHO, NCDC, NAFDAC) verify it.',
          'Never spread unverified claims that could convince sick people to skip real treatment.',
        ],
        answer: 'Verify from trusted medical sources and refuse to spread unconfirmed health rumours.',
      },
      {
        problem: 'Why must factories obey environmental ethics even when dumping raw waste looks cheaper?',
        steps: [
          'Raw waste poisons rivers used by downstream villages for drinking and fishing.',
          'Human health and ecosystem survival outweigh short-term extra profit.',
        ],
        answer: 'Short-term profit never justifies harming community health and destroying shared waterways.',
      },
    ],
    keyPoints: [
      'Science is neutral; human intent decides good vs harm.',
      'Honesty in lab work and exams builds genuine competence.',
      'Never spread fake news, counterfeit drugs, or cyber scams.',
      'Protect nature and vulnerable people when designing technology.',
      'NAFDAC, NCC, and NESREA help enforce ethical standards in Nigeria.',
    ],
    topicSummary:
      'Ethics directs powerful scientific and digital tools toward human welfare, fairness, privacy, and sustainability. Honesty in labs, verifying online claims, banning fake drugs, and caring for ecosystems make progress safe for all.',
    practiceQuestions: [
      {question: '1. What is meant by ethics in science and technology?', answer: 'Moral principles that guide right and wrong choices when inventing, testing, and using science and technology.'},
      {question: '2. Give two examples of right applications of science.', answer: 'Developing vaccines/medicines, purifying water, solar power, or online education.'},
      {question: '3. Give two examples of wrong applications of technology.', answer: 'Cyberfraud, manufacturing chemical/nuclear weapons, counterfeit drugs, or dumping toxic waste.'},
      {question: '4. Why is fabricating experiment readings wrong?', answer: 'It destroys scientific honesty and prevents learning from real physical errors.'},
      {question: '5. State one Nigerian agency that helps protect citizens from unethical food/drug practices.', answer: 'NAFDAC (also NCC for telecoms/digital, NESREA for environment).'},
      {question: '6. Name one way students can practise good digital citizenship daily.', answer: 'Avoid cyberbullying/plagiarism, protect passwords, and verify information before sharing.'},
    ],
  },
  {
    id: 'jss3-basic-science-t2-s7',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'basic-science',
    order: 9,
    title: 'Metabolism & Human Systems Review',
    summary:
      'Connect digestion, absorption, circulation, respiration, and excretion to see how human organ systems team up to sustain life.',
    readMinutes: 10,
    notes: [
      'Metabolism is the sum of all chemical reactions in the body: anabolism (building up) and catabolism (breaking down).',
      'Digestion turns large insoluble food into tiny soluble nutrients absorbed through small-intestine villi.',
      'Heart and blood transport oxygen, glucose, hormones, and wastes everywhere.',
      'Kidneys, lungs, and skin excrete metabolic wastes (urea, CO₂, excess water/salts).',
    ],
    introduction:
      'After eating a plate of jollof rice and beans, your body seamlessly breaks it down, delivers fuel to every muscle cell, burns it with inhaled oxygen for energy, and clears out wastes—all without you consciously thinking! Seeing how these organ systems collaborate ties all of JSS Biology and Basic Science together.',
    definitions: [
      {term: 'Metabolism', meaning: 'Total sum of chemical processes inside living cells keeping an organism alive.'},
      {term: 'Anabolism', meaning: 'Building larger complex molecules from smaller ones (e.g., amino acids → muscle protein).'},
      {term: 'Catabolism', meaning: 'Breaking down large food molecules to release energy (e.g., cell respiration).'},
      {term: 'Excretion', meaning: 'Removal of toxic metabolic wastes made inside cells (urea, CO₂), NOT undigested faeces.'},
    ],
    formulas: [
      {label: 'Aerobic cellular respiration', expression: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy (ATP)', notes: 'Occurs inside cell mitochondria.'},
    ],
    sections: [
      {
        heading: 'How Five Major Organ Systems Work Together',
        paragraphs: [
          'No organ system survives alone; every meal depends on smooth teamwork.',
        ],
        bullets: [
          'Digestive system: amylase (carbs → glucose), protease (protein → amino acids), lipase (fats → fatty acids + glycerol); absorbed via villi in ileum.',
          'Respiratory system: alveoli swap inhaled O₂ into blood and exhale waste CO₂.',
          'Circulatory system: four-chambered heart pumps oxygenated blood via arteries and returns deoxygenated blood via veins.',
          'Excretory system: kidneys filter urea + excess water/salts as urine; lungs excrete CO₂; skin sweats water/salts.',
        ],
      },
      {
        heading: 'Maintaining Healthy Metabolic Balance',
        paragraphs: [
          'Good habits keep all systems humming smoothly into adulthood.',
        ],
        bullets: [
          'Eat balanced meals (carbs, protein, healthy fats, vitamins, minerals, fibre, clean water).',
          'Exercise regularly to strengthen heart muscle and lung capacity.',
          'Drink plenty of clean water daily to help kidneys flush urea cleanly.',
        ],
      },
    ],
    typesList: [
      {name: 'Anabolic Process', description: 'Requires energy to build tissues and store fuel.', example: 'Growth, bone repair, protein synthesis'},
      {name: 'Catabolic Process', description: 'Breaks bonds to release usable energy.', example: 'Respiration, digestion'},
    ],
    characteristics: [
      'Arteries carry blood AWAY from heart (thick walls); veins carry blood BACK to heart (valves).',
      'Excretion removes chemical wastes (urea/CO₂); egestion removes undigested food (faeces).',
      'Homeostasis keeps body temperature (~37 °C) and blood sugar steady.',
    ],
    advantages: [
      'Integrated systems allow fast adaptation during running, studying, or healing wounds.',
    ],
    disadvantages: [
      'Failure in one organ (e.g., blocked artery or damaged kidney) strains the entire body.',
    ],
    table: {
      title: 'Food Digestion End-Products & Key Excretory Organs',
      headers: ['Food Class', 'Digestion End-Product', 'Excretory Organ', 'Waste Removed'],
      rows: [
        ['Carbohydrates', 'Glucose', 'Lungs', 'CO₂ & water vapour'],
        ['Proteins', 'Amino acids', 'Kidneys', 'Urea, excess water & salts'],
        ['Fats / Oils', 'Fatty acids & glycerol', 'Skin', 'Sweat (water, salts, trace urea)'],
      ],
    },
    diagram: {
      title: 'Teamwork of Human Systems',
      ascii:
        '  [Food] -> [Digestive] --glucose--> [Heart/Blood] <--O₂-- [Lungs]\n' +
        '                                          |\n' +
        '  [Kidneys / Skin / Lungs] <--wastes-- [Body Cells: ATP Energy!]',
      description:
        'Blood acts as the highway delivering absorbed glucose and lung oxygen to cells while collecting CO₂ and urea for safe removal.',
    },
    workedExamples: [
      {
        problem: 'Explain why passing faeces is NOT considered excretion in biology.',
        steps: [
          'Excretion removes toxic wastes produced BY chemical reactions inside living cells (like urea and CO₂).',
          'Faeces is simply undigested roughage passing straight out of the gut without entering body cells.',
        ],
        answer: 'It is egestion (removal of undigested food), not metabolic waste produced inside cells.',
      },
      {
        problem: 'Name the tiny finger-like projections in the small intestine that speed nutrient absorption.',
        steps: [
          'They dramatically increase internal surface area and carry rich blood capillaries.',
        ],
        answer: 'Villi (singular: villus).',
      },
      {
        problem: 'Why does your breathing rate and pulse jump during a 100 m sprint?',
        steps: [
          'Leg muscles need extra ATP energy rapidly.',
          'Faster heart pumping and breathing deliver more O₂ and glucose while clearing CO₂ quickly.',
        ],
        answer: 'To supply extra oxygen and glucose to working muscles and remove extra CO₂ fast.',
      },
    ],
    keyPoints: [
      'Metabolism = anabolism (build) + catabolism (break down).',
      'End-products: glucose, amino acids, fatty acids + glycerol.',
      'Arteries leave heart; veins return blood using valves.',
      'Excretion (kidneys/lungs/skin) differs from egestion (faeces).',
      'Respiration releases energy inside mitochondria.',
    ],
    topicSummary:
      'Metabolism powers life through integrated digestion, gas exchange, circulation, and excretion. Balanced nutrition, hydration, and regular exercise keep every human organ system functioning harmoniously.',
    practiceQuestions: [
      {question: '1. Define metabolism and name its two branches.', answer: 'Total chemical reactions in living cells; divided into anabolism (building up) and catabolism (breaking down).'},
      {question: '2. What is the final digested product of protein?', answer: 'Amino acids.'},
      {question: '3. State the word equation for aerobic respiration.', answer: 'Glucose + Oxygen → Carbon(IV) oxide + Water + Energy (ATP).'},
      {question: '4. Give two differences between arteries and veins.', answer: 'Arteries carry blood away from the heart with thick muscular walls and no valves (mostly); veins return blood with thinner walls and valves to prevent backflow.'},
      {question: '5. Name the three main human excretory organs.', answer: 'Kidneys, lungs, and skin.'},
      {question: '6. State one reason why drinking clean water daily helps metabolism.', answer: 'It dissolves nutrients for transport, regulates body heat, and helps kidneys flush urea safely.'},
    ],
  },
];
