import type {LessonTopic} from '../../types';

export const BS_JSS2_T3_TOPICS: LessonTopic[] = [
  {
    id: 'jss2-basic-science-t3-s1',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'basic-science',
    order: 4,
    title: 'Sound Energy, Pitch & Echoes',
    summary: 'Understand how vibrations produce sound, how media affect sound speed, link pitch and loudness to wave properties, and solve echo problems.',
    readMinutes: 10,
    notes: [
      'Sound is produced by vibrating objects and travels as a longitudinal mechanical wave through solids, liquids, and gases.',
      'Sound CANNOT travel through a vacuum (empty space).',
      'Speed order: solids (fastest, ~5,000 m/s) > liquids (~1,500 m/s) > gases (~340 m/s in air).',
      'Pitch depends on frequency (vibrations/sec); loudness depends on amplitude (size of vibration).',
      'Echo = reflected sound off a distant hard surface; distance d = (v × t) / 2.',
    ],
    introduction:
      'Every talking drum, school bell, flute, and barking dog starts with one single action: something vibrating rapidly! Understanding how those vibrations move through air, bounce off walls as echoes, and reach your eardrum turns music and acoustics into clear science.',
    definitions: [
      { term: 'Sound Energy', meaning: 'A form of mechanical wave energy produced by vibrating bodies and detected by the ear.' },
      { term: 'Pitch', meaning: 'The highness or lowness of a sound note, determined by its frequency (Hz).' },
      { term: 'Loudness', meaning: 'How strong or faint a sound seems, determined by the amplitude of the vibration.' },
      { term: 'Echo', meaning: 'A repeated sound heard when sound waves reflect off a hard, distant surface.' },
      { term: 'Noise Pollution', meaning: 'Unwanted, excessively loud or harsh sound that disturbs comfort and harms hearing.' },
    ],
    formulas: [
      { label: 'Echo distance', expression: 'd = (v × t) / 2', notes: 'Divide by 2 because sound travels to the wall AND back to the listener.' },
      { label: 'Wave speed', expression: 'v = distance / time', notes: 'In air at room temperature, v ≈ 340 m/s.' },
    ],
    sections: [
      {
        heading: 'How Vibrations Reach Our Ears',
        paragraphs: [
          'When a drumskin is struck, it vibrates rapidly back and forth, squeezing nearby air layers together and pulling them apart. Those pulses travel through air into your outer ear, vibrate the thin eardrum, pass across three tiny middle-ear bones, and stimulate the cochlea nerves sending signals straight to your brain.',
          'Tight, short, thin guitar strings vibrate rapidly to give HIGH-pitched shrill notes; loose, long, thick strings vibrate slowly to give LOW bass notes.'
        ],
      },
      {
        heading: 'Echoes, Acoustics & Protecting Your Hearing',
        paragraphs: [
          'Hard flat walls bounce sound back as echoes; soft porous curtains, carpets, and ceiling tiles absorb sound to keep halls clear. Long-term exposure to booming generators, loudspeakers, or earphones at full volume permanently damages delicate inner-ear hair cells—keep earphone volumes moderate and wear ear protection near loud machinery.'
        ],
      },
    ],
    typesList: [
      { name: 'Musical Sound', description: 'Regular, pleasant periodic vibrations.', example: 'Flute melody, piano chord, talking drum rhythm' },
      { name: 'Noise', description: 'Irregular, unpleasant jarring vibrations.', example: 'Traffic horns, grinding mills, unmuffled generators' },
      { name: 'Echo', description: 'Clear reflection from a hard wall ≥ 17 m away.', example: 'Shouting inside a valley or large empty hall' },
    ],
    characteristics: [
      'Needs a material medium — completely silent in outer space.',
      'Travels fastest in solids, slower in liquids, slowest in air.',
      'Higher frequency = higher pitch; larger amplitude = louder sound.',
      'Ear drum converts air vibrations into mechanical vibrations.',
      'Soft materials absorb sound; hard flat walls reflect echoes.',
    ],
    advantages: [
      'Enables speech, warning sirens, music, medical ultrasound, and ship SONAR.',
      'Echo timing estimates distances to cliffs and ocean floors.',
    ],
    disadvantages: [
      'Excess noise pollution causes headaches, stress, poor sleep, and permanent hearing loss.',
      'Reverberation blurs speech in bare concrete halls.',
    ],
    table: {
      title: 'Speed of Sound Across Different Media',
      headers: ['Medium', 'Approx. Speed (m/s)', 'Why?'],
      rows: [
        ['Vacuum (Space)', '0 m/s', 'No particles to carry vibrations'],
        ['Air (Gas)', '~340 m/s', 'Particles very far apart'],
        ['Water (Liquid)', '~1,500 m/s', 'Particles much closer together'],
        ['Steel (Solid)', '~5,000 m/s', 'Particles tightly bonded in fixed lattice'],
      ],
    },
    diagram: {
      title: 'Echo Reflection Off a Distant Wall',
      ascii:
`   [Student claps]  ----(sound out)---->  | Wall
                    <---(echo back)-----  | (hard flat)
               <--------- d ------------->
         Total distance = 2d = v × t`,
      description: 'An echo travels twice the distance between listener and wall, so divide v × t by 2 to find the wall distance d.',
    },
    workedExamples: [
      {
        problem: 'A girl claps facing a school block and hears the echo 0.8 s later. Find the distance to the wall (v_sound = 340 m/s).',
        steps: [
          'Echo travels to wall and back ⇒ d = (v × t) / 2.',
          'd = (340 × 0.8) / 2 = 272 / 2 = 136 m.',
        ],
        answer: '136 m.',
      },
      {
        problem: 'How can a guitarist make a note sound (a) higher in pitch and (b) louder?',
        steps: [
          '(a) Higher pitch needs higher frequency → press shorter string, tighten tension, or use a thinner string.',
          '(b) Louder sound needs larger amplitude → pluck the string harder.',
        ],
        answer: '(a) Tighten or shorten the string (higher frequency); (b) Pluck it harder (larger amplitude).',
      },
      {
        problem: 'Why do railway workers sometimes press an ear close to steel rails to detect an approaching train?',
        steps: [
          'Sound travels through solid steel (~5,000 m/s) roughly 15 times faster than through air (~340 m/s).',
          'So rail vibrations warn them well before the horn sound arrives through air.',
        ],
        answer: 'Sound travels ~15× faster in solid steel than in air, giving an earlier warning.',
      },
    ],
    keyPoints: [
      'Sound comes from vibrations and needs a medium (zero speed in vacuum).',
      'Speed: solid > liquid > gas.',
      'Pitch = frequency; Loudness = amplitude.',
      'Echo distance: d = (v × t) / 2.',
    ],
    topicSummary: 'Vibrating objects launch longitudinal sound waves fastest through solids and never through a vacuum. Pitch tracks frequency, loudness tracks amplitude, and echo reflections measure distance while soft materials tame noisy halls.',
    practiceQuestions: [
      { question: 'How is sound produced, and why can it not travel through a vacuum?', answer: 'Sound is produced by vibrating objects. It needs material particles to pass the vibrations along, so it cannot cross an empty vacuum.' },
      { question: 'Arrange air, steel, and water in order of increasing speed of sound.', answer: 'Air (~340 m/s) < Water (~1,500 m/s) < Steel (~5,000 m/s).' },
      { question: 'Distinguish between pitch and loudness.', answer: 'Pitch is how high or low a sound is (controlled by frequency); loudness is how strong or quiet a sound is (controlled by amplitude).' },
      { question: 'A child shouts across a field and hears an echo 1.0 s later. Taking v = 340 m/s, find the distance to the wall.', answer: 'd = (340 × 1.0) / 2 = 170 m.' },
      { question: 'Give two ways to reduce echoes inside a noisy assembly hall.', answer: 'Hang heavy curtains/drapes, fit acoustic ceiling tiles, or place carpets/cushioned seating to absorb sound.' },
      { question: 'State two harmful effects of prolonged noise pollution.', answer: 'Permanent hearing loss/eardrum damage and stress, headaches, or disturbed sleep.' },
    ],
  },
  {
    id: 'jss2-basic-science-t3-s2',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'basic-science',
    order: 5,
    title: 'Magnetism & Electromagnets',
    summary: 'Test magnetic vs non-magnetic substances, map poles and compasses, and build practical temporary electromagnets.',
    readMinutes: 10,
    notes: [
      'A magnet attracts only magnetic materials: iron, steel, nickel, and cobalt.',
      'Like poles repel (N–N, S–S); unlike poles attract (N–S).',
      'Repulsion is the only SURE test that an object is itself a magnet.',
      'Magnetic field lines run outside a magnet from North to South and never cross.',
      'Passing current through a wire coil wrapped around soft iron makes a strong switchable electromagnet.',
    ],
    introduction:
      'A tiny compass needle reliably guides sailors across oceans, while gigantic electromagnets hoist wrecked cars straight off scrapyards. Magnetism pairs naturally with electricity to power doorbells, speakers, electric fans, and hospital scanners.',
    definitions: [
      { term: 'Magnetic Material', meaning: 'Any substance strongly attracted by a magnet (iron, steel, nickel, cobalt).' },
      { term: 'Non-Magnetic Material', meaning: 'Any substance unaffected by magnets (copper, aluminium, wood, plastic, glass).' },
      { term: 'Magnetic Poles', meaning: 'The two ends (North and South) of a magnet where magnetic pull is strongest.' },
      { term: 'Electromagnet', meaning: 'A temporary magnet made by sending electric current through a coil wound around a soft iron core.' },
    ],
    formulas: [
      { label: 'Law of poles', expression: 'N–N & S–S repel  |  N–S attract', notes: 'Strongest force always sits right at the two poles.' },
      { label: 'Boosting electromagnets', expression: 'More coil turns + Higher current + Soft iron core', notes: 'Opening the switch turns the magnet off instantly.' },
    ],
    sections: [
      {
        heading: 'Properties, Care & Compasses',
        paragraphs: [
          'Hang a bar magnet freely by a thread and it always settles pointing roughly North–South because Earth behaves like a giant magnet. Store bar magnets in pairs with opposite poles beside iron keepers to stop them weakening; avoid dropping, hammering, or heating them red-hot, which scrambles their tiny internal magnetic domains.'
        ],
      },
      {
        heading: 'Electromagnets in Everyday Tools',
        paragraphs: [
          'Wrap insulated copper wire around a soft iron nail and touch both ends to a dry cell: the nail picks up office pins instantly and drops them the moment a wire disconnects. Because soft iron loses magnetism immediately, electromagnets are ideal inside electric bells, circuit breakers, scrapyard cranes, and speakers.'
        ],
      },
    ],
    typesList: [
      { name: 'Permanent Magnet (Steel)', description: 'Keeps magnetism long-term with no power source.', example: 'Compass needles, cupboard latches, fridge magnets' },
      { name: 'Temporary Electromagnet (Soft Iron)', description: 'Switched ON/OFF using electric current.', example: 'Electric doorbells, cranes, relays, buzzers' },
    ],
    characteristics: [
      'Every broken piece of a magnet still forms a new complete N and S pair.',
      'Field lines point N → S outside, closest near the poles, never cross.',
      'Steel stays magnetised; soft iron demagnetises immediately when current stops.',
      'Heating or hammering destroys permanent magnetism.',
    ],
    advantages: [
      'Electromagnets allow hands-free lifting and instant release of heavy steel scrap.',
      'Used inside compasses for navigation and separating iron filings from sand/sulphur.',
    ],
    disadvantages: [
      'Magnets erase older magnetic stripe ATM cards if stored too closely.',
      'Electromagnets stop working whenever electric power fails.',
    ],
    table: {
      title: 'Permanent Magnet vs Electromagnet',
      headers: ['Feature', 'Permanent Magnet', 'Electromagnet'],
      rows: [
        ['Core metal', 'Hard steel / Alnico', 'Soft iron'],
        ['Needs electricity?', 'No', 'Yes (DC coil current)'],
        ['Switch ON/OFF?', 'No (always magnetised)', 'Yes (instant ON/OFF)'],
        ['Adjustable strength?', 'Fixed strength', 'Yes (change current or turns)'],
      ],
    },
    diagram: {
      title: 'Coil Electromagnet Picking Up Pins',
      ascii:
`       +-----[ Cell ]-----+
       |                  |
       +---(((((((((((----+
           [soft iron]
              * * *  (steel pins stick while closed!)`,
      description: 'Current passing through the insulated copper coil magnetises the soft iron bar; opening the circuit immediately releases all attached pins.',
    },
    workedExamples: [
      {
        problem: 'You have a mixture of sand and iron filings. How can you separate them rapidly without water?',
        steps: [
          'Iron is strongly magnetic while sand is non-magnetic.',
          'Wrap a bar magnet inside a thin plastic sheet and stir through the mixture.',
          'Iron filings cling cleanly to the plastic; pull off the magnet over a tray to drop them.',
        ],
        answer: 'Use a magnet (covered in plastic/paper) to attract all iron filings away from the non-magnetic sand.',
      },
      {
        problem: 'State three actions that can accidentally demagnetise (ruin) a school bar magnet.',
        steps: [
          'Dropping or hammering it repeatedly.',
          'Heating it strongly in a Bunsen flame.',
          'Leaving it near a strong alternating current (AC) coil.',
        ],
        answer: 'Hammering/dropping repeatedly, strong heating, or passing an AC demagnetising field.',
      },
      {
        problem: 'Why do electric doorbells use a soft iron core rather than a steel rod?',
        steps: [
          'A doorbell hammer must pull rapidly and release repeatedly to chime.',
          'Soft iron loses magnetism instantly when the circuit breaks, letting the spring pull the hammer back.',
        ],
        answer: 'Soft iron rapidly magnetises and demagnetises so the bell hammer vibrates cleanly.',
      },
    ],
    keyPoints: [
      'Magnetic metals: iron, steel, nickel, cobalt (NOT copper or aluminium!).',
      'Repulsion is the only certain test of a magnet.',
      'Field lines point N → S outside the magnet.',
      'Stronger electromagnet = more current, more turns, soft iron core.',
    ],
    topicSummary: 'Magnets attract iron, steel, nickel, and cobalt with N→S fields and opposite-pole attraction. Wrapping coils around soft iron turns electricity into controllable electromagnets vital to modern cranes, bells, and relays.',
    practiceQuestions: [
      { question: 'Name four magnetic materials and two non-magnetic metals.', answer: 'Magnetic: iron, steel, nickel, cobalt. Non-magnetic: copper, aluminium (or brass/gold).' },
      { question: 'State the basic law of magnetic poles.', answer: 'Like magnetic poles repel each other (N–N, S–S) and unlike poles attract each other (N–S).' },
      { question: 'Give three ways to increase the strength of an electromagnet.', answer: 'Increase electric current, add more turns to the wire coil, and use a soft iron core.' },
      { question: 'Why is repulsion the only sure test that a metal rod is a magnet?', answer: 'Because a magnet attracts unmagnetised iron or steel too; only another magnet can repel its pole.' },
      { question: 'Give two ways to care for permanent bar magnets properly.', answer: 'Store them in pairs with iron keepers across opposite poles, and avoid dropping or heating them.' },
      { question: 'State three everyday devices that use electromagnets.', answer: 'Electric doorbells, scrapyard lifting cranes, loudspeakers (or relays/circuit breakers).' },
    ],
  },
  {
    id: 'jss2-basic-science-t3-s3',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'basic-science',
    order: 6,
    title: 'Simple Electricity & Ohm’s Law',
    summary: 'Build basic electric circuits, distinguish series vs parallel wiring, apply V = IR, and follow household electrical safety rules.',
    readMinutes: 11,
    notes: [
      'An electric circuit needs a complete closed loop: cell/battery (source), conducting wires, switch, and load (bulb/resistor).',
      'Current (I, amps) is measured in SERIES by an ammeter; voltage (V, volts) is measured in PARALLEL by a voltmeter.',
      'Ohm’s Law: V = I × R (resistance R is measured in ohms, Ω).',
      'Homes use PARALLEL circuits so every appliance gets full mains voltage and operates independently.',
      'Electrical safety: never touch switches with wet hands, replace damaged wires, and always use correct fuses on the live wire.',
    ],
    introduction:
      'Flip a wall switch and a ceiling fan spins immediately; unplug one charger and the TV stays on. Simple circuit rules—closed loops, series vs parallel connections, and Ohm’s law—explain both how electricity lights up our homes and how to handle it safely.',
    definitions: [
      { term: 'Electric Circuit', meaning: 'A complete closed conducting pathway allowing electric current to flow from source through load and back.' },
      { term: 'Conductor', meaning: 'Material allowing easy flow of electric charge (copper, aluminium, salt water).' },
      { term: 'Insulator', meaning: 'Material blocking electric charge flow (plastic, dry wood, rubber, glass).' },
      { term: 'Ohm’s Law', meaning: 'At constant temperature, current through a conductor is proportional to voltage across it (V = I × R).' },
      { term: 'Fuse', meaning: 'A thin safety wire placed in the live wire that melts and breaks the circuit during excessive current.' },
    ],
    formulas: [
      { label: 'Ohm’s Law', expression: 'V = I × R', notes: 'Also I = V / R and R = V / I.' },
      { label: 'Series resistance', expression: 'R_T = R₁ + R₂', notes: 'Total resistance increases.' },
      { label: 'Parallel resistance (2 identical)', expression: 'R_T = R / 2', notes: 'Adding parallel branches always lowers total resistance.' },
    ],
    sections: [
      {
        heading: 'Circuit Symbols, Ammeters & Voltmeters',
        paragraphs: [
          'Always draw clean straight rectangular lines with standard symbols for cells, switches, lamps, resistors, ammeters (A), and voltmeters (V). Open switches break the loop so current stops immediately; closed switches complete the loop so current flows.',
          'Wire ammeters inline (in series) to read flowing current, and bridge voltmeters across components (in parallel) to read voltage drop.'
        ],
      },
      {
        heading: 'Golden Rules of Household Electrical Safety',
        paragraphs: [
          'Water conducts electricity dangerously when mixed with body salts—never operate switches, irons, or phone chargers with wet hands. Avoid overloading one socket strip with irons, kettles, and heaters at the same time. Never replace a blown fuse with a thick nail or copper wire, which defeats fire protection entirely!'
        ],
      },
    ],
    typesList: [
      { name: 'Closed Circuit', description: 'Unbroken path; lamp lights brightly.', example: 'Wall switch pressed ON' },
      { name: 'Open Circuit', description: 'Broken path or open switch; zero current flows.', example: 'Switched-off lamp or blown bulb filament' },
      { name: 'Series vs Parallel', description: 'Single loop (shared V) vs multi-branch (equal V).', example: 'Fuse in series; room sockets in parallel' },
    ],
    characteristics: [
      'Copper is chosen for wires because it is an excellent, affordable conductor.',
      'PVC plastic coats cables safely as a flexible insulator.',
      'Parallel circuits keep working even if one lamp blows.',
      'Fuses and switches belong strictly on the LIVE wire.',
    ],
    advantages: [
      'Ohm’s Law allows accurate troubleshooting of batteries, lamps, and appliances.',
      'Correct earthing and fuses prevent electrocution and house fires.',
    ],
    disadvantages: [
      'Short circuits bypass loads and cause instant overheating and sparks.',
      'Bare frayed cables pose lethal shock hazards.',
    ],
    table: {
      title: 'Conductors vs Insulators & Electrical Units',
      headers: ['Quantity / Item', 'Unit / Type', 'Role in Circuit'],
      rows: [
        ['Current (I)', 'Ampere (A)', 'Rate of charge flow (ammeter in series)'],
        ['Voltage (V)', 'Volt (V)', 'Energy push per charge (voltmeter in parallel)'],
        ['Resistance (R)', 'Ohm (Ω)', 'Opposition to current flow'],
        ['Copper wire', 'Conductor', 'Carries current smoothly'],
        ['PVC plastic coating', 'Insulator', 'Stops current leaking out to hands'],
      ],
    },
    diagram: {
      title: 'Simple Torch Circuit with Meters',
      ascii:
`       +----[ 6 V Cell ]----+
       |                    |
      (A)  (in series)      |
       |                    |
       +----[ 3 Ω Bulb ]----+
              |       |
              +--(V)--+  (in parallel)
       Current I = 6 / 3 = 2 A`,
      description: 'The ammeter sits inline inside the single loop measuring 2 A while the voltmeter bridges across the bulb measuring 6 V.',
    },
    workedExamples: [
      {
        problem: 'A 12 V battery connects across a 4 Ω lamp. Calculate the current flowing.',
        steps: [
          'Apply Ohm’s Law: I = V / R.',
          'Substitute: I = 12 / 4 = 3 A.',
        ],
        answer: '3 A.',
      },
      {
        problem: 'A resistor carries 2 A when connected to a 10 V supply. Find its resistance.',
        steps: [
          'Apply R = V / I = 10 / 2 = 5 Ω.',
        ],
        answer: '5 Ω.',
      },
      {
        problem: 'Why is it very dangerous to replace a blown 5 A fuse with a thick steel nail?',
        steps: [
          'A thick nail will NOT melt even under huge overload currents.',
          'Wires inside the wall overheat, melt insulation, and ignite an electrical house fire.',
        ],
        answer: 'The nail cannot melt during a fault, allowing overheating cables to cause fire or electrocution.',
      },
    ],
    keyPoints: [
      'Ohm’s Law: V = I × R (I in A, V in V, R in Ω).',
      'Ammeter = SERIES; Voltmeter = PARALLEL.',
      'Homes use PARALLEL wiring for independent rooms and full voltage.',
      'Never use wet hands near mains electricity or bypass fuses with nails.',
    ],
    topicSummary: 'Simple closed circuits let voltage drive current through resistance according to Ohm’s law (V = IR). Understanding series/parallel layouts, conductors, insulators, and fuse safety protects both equipment and lives.',
    practiceQuestions: [
      { question: 'State Ohm’s Law and write its mathematical equation.', answer: 'At constant temperature, current is directly proportional to potential difference: V = I × R.' },
      { question: 'Calculate the voltage across a 6 Ω resistor carrying a current of 2.5 A.', answer: 'V = 2.5 × 6 = 15 V.' },
      { question: 'Give three good electrical conductors and three good insulators.', answer: 'Conductors: copper, aluminium, silver (or iron). Insulators: plastic, rubber, dry wood (or glass).' },
      { question: 'Why are house sockets wired in parallel instead of series?', answer: 'So each socket receives full mains voltage and switching off or blowing one device does not cut off the others.' },
      { question: 'What is the function of a fuse in a plug?', answer: 'It melts and breaks the circuit automatically if current exceeds a safe limit, preventing overheating and fire.' },
      { question: 'State two safety precautions when using household electrical appliances.', answer: 'Never touch switches/plugs with wet hands, and never overload one socket or use frayed damaged cables.' },
    ],
  },
  {
    id: 'jss2-basic-science-t3-s4',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'basic-science',
    order: 7,
    title: 'Crude Oil, Petrochemicals & Refining',
    summary: 'Trace fractional distillation of Nigerian crude oil into LPG, petrol, kerosene, diesel, and bitumen, plus petrochemical products and spill impacts.',
    readMinutes: 12,
    notes: [
      'Crude oil (petroleum) is a dark sticky mixture of hydrocarbons formed over millions of years from buried ancient marine organisms.',
      'Refining separates crude oil by FRACTIONAL DISTILLATION using different boiling points inside a tall fractionating tower.',
      'Tower order (TOP/coolest → BOTTOM/hottest): Refinery gas (LPG) → Petrol → Kerosene → Diesel → Lubricating oil → Bitumen.',
      'Petrochemicals are industrial products made from refined oil/gas: plastics, nylon, detergents, fertilisers, paints, and synthetic rubber.',
      'Economic importance: major Nigerian export revenue (Port Harcourt, Warri, Kaduna refineries); environmental risk: oil spills and flaring.',
    ],
    introduction:
      'Nigeria’s economy relies heavily on crude oil pumped from the Niger Delta, yet raw black crude straight from the ground cannot run a single car or cook a pot of rice! Refining separates that mixture into everyday fuels and turns leftovers into plastics, paints, medicines, and detergents.',
    definitions: [
      { term: 'Crude Oil (Petroleum)', meaning: 'A naturally occurring dark liquid fossil fuel mixture made mostly of hydrocarbon compounds.' },
      { term: 'Fractional Distillation', meaning: 'Separating a mixture of miscible liquids into fractions based on differences in their boiling points.' },
      { term: 'Petrochemicals', meaning: 'Chemical products derived from petroleum and natural gas (e.g., plastics, detergents, synthetic fibres, cosmetics).' },
      { term: 'Bitumen', meaning: 'The thick, black, highest-boiling residue from crude oil used for tarring asphalt roads and waterproofing roofs.' },
      { term: 'Hydrocarbon', meaning: 'A chemical compound containing ONLY hydrogen and carbon atoms.' },
    ],
    formulas: [
      { label: 'Boiling point trend', expression: 'Top of tower: small molecules, LOW b.p.  →  Bottom: big molecules, HIGH b.p.', notes: 'LPG comes off at the cool top; sticky bitumen drains off the hot bottom.' },
    ],
    sections: [
      {
        heading: 'How Fractional Distillation Works',
        paragraphs: [
          'Raw crude oil is heated in a furnace to roughly 400 °C and piped into the bottom of a tall steel fractionating tower that is HOT at the base and COOL at the top. Light short-chain hydrocarbons rise high before condensing (LPG cooking gas and petrol); medium chains condense halfway up (kerosene for stoves/jet fuel, diesel for lorries and generators); heavy thick residues stay right at the base (lubricating oils and road bitumen).'
        ],
      },
      {
        heading: 'Petrochemicals & Protecting the Niger Delta',
        paragraphs: [
          'Beyond fuels, Nigeria’s petrochemical plants produce polyethylene for water sachets and bowls, PVC for water pipes, detergents, insecticides, paints, and synthetic textiles. However, poorly managed oil spills coat mangrove creeks, kill fish, poison drinking water, and ruin farmland—while gas flaring wastes energy and pollutes air. Clean pipelines, strict monitoring, and renewable solar/hydro diversification protect Nigeria’s future.'
        ],
      },
    ],
    typesList: [
      { name: 'Refinery Gas (LPG)', description: 'Lightest fraction collected at top; clean burning.', example: 'Domestic cooking gas cylinders' },
      { name: 'Petrol (PMS)', description: 'Volatile, ignites easily.', example: 'Cars, motorcycles, small generators' },
      { name: 'Kerosene (DPK / Jet Fuel)', description: 'Medium boiling fraction.', example: 'Aircraft jet turbines, lamps, stoves' },
      { name: 'Diesel (AGO) & Bitumen', description: 'Heavy high-boiling fuel and bottom sticky residue.', example: 'Trucks/ships (diesel); road tarring (bitumen)' },
    ],
    characteristics: [
      'Crude oil is a MIXTURE (not a single compound), separated physically by boiling points.',
      'Small hydrocarbon molecules = lower boiling point, runnier, ignite more easily.',
      'Large hydrocarbon molecules = higher boiling point, thicker/stickier, darker.',
      'Non-renewable fossil fuel formed over millions of years.',
    ],
    advantages: [
      'Major source of foreign exchange, transport fuels, and cooking energy in Nigeria.',
      'Petrochemicals provide affordable plastics, pipes, paints, medicines, and fertilisers.',
    ],
    disadvantages: [
      'Oil spills destroy fishing livelihoods, farmland, and Niger Delta ecosystems.',
      'Burning fossil fuels releases CO₂ driving climate change and acid rain.',
      'Non-renewable supply will eventually run out—requiring solar and hydro alternatives.',
    ],
    table: {
      title: 'Major Crude Oil Fractions (Top to Bottom of Tower)',
      headers: ['Fraction', 'Boiling Point Range', 'Main Use'],
      rows: [
        ['Refinery gas (LPG)', 'Lowest (< 40 °C)', 'Cooking gas & heating'],
        ['Petrol (Gasoline)', '40–175 °C', 'Car & motorcycle engines'],
        ['Kerosene', '175–250 °C', 'Jet aircraft fuel & stoves'],
        ['Diesel oil', '250–350 °C', 'Lorries, buses, heavy generators'],
        ['Lubricating oil', '350–400 °C', 'Engine oil, grease, wax'],
        ['Bitumen', 'Highest (> 400 °C)', 'Tarring roads & roofing felt'],
      ],
    },
    diagram: {
      title: 'Fractionating Tower (Cool Top → Hot Bottom)',
      ascii:
`          [  Refinery Gas / LPG  ]  < 40 °C (Top, cool)
          [  Petrol (cars)       ]
          [  Kerosene (jets)     ]
          [  Diesel (lorries)    ]
          [  Lubricating oil     ]
  Crude ->[  Bitumen (roads)     ]  > 400 °C (Bottom, hot)`,
      description: 'Lighter low-boiling fractions float up and condense near the cool top, while heavier thick fractions condense lower down or drain off the hot base.',
    },
    workedExamples: [
      {
        problem: 'Explain why petrol is collected near the TOP of a fractionating tower whereas bitumen is collected at the very BOTTOM.',
        steps: [
          'Petrol contains small hydrocarbon molecules with a LOW boiling point, so it stays as vapour high up the cool tower before condensing.',
          'Bitumen contains huge molecules with a very HIGH boiling point, so it stays liquid and drains off the hot base.',
        ],
        answer: 'Petrol has a low boiling point (rises high to condense), while bitumen has a very high boiling point (remains at the hot bottom).',
      },
      {
        problem: 'Name four non-fuel everyday household products made from petrochemicals.',
        steps: [
          'Think of plastics, fibres, cleaning products, and building coatings derived from oil/gas.',
        ],
        answer: 'Plastic buckets/chairs, PVC water pipes, synthetic detergents, and paints (also nylon, fertilisers, cosmetics).',
      },
      {
        problem: 'State two negative environmental effects of crude oil spills in riverine communities.',
        steps: [
          'Floating oil slicks block oxygen from entering water, suffocating fish and aquatic plants.',
          'Oil contaminates soil and drinking wells, harming farming and community health.',
        ],
        answer: 'Kills fish/destroys mangrove habitats and contaminates farmland and drinking water sources.',
      },
    ],
    keyPoints: [
      'Crude oil is separated by FRACTIONAL DISTILLATION based on boiling points.',
      'Top → Bottom: LPG, Petrol, Kerosene, Diesel, Lubricating oil, Bitumen.',
      'Petrochemicals produce plastics, nylon, paints, detergents, and fertilisers.',
      'Oil spills and gas flaring harm ecosystems; Nigeria needs cleaner energy alongside refining.',
    ],
    topicSummary: 'Fractional distillation separates raw crude oil by boiling point into essential transport fuels, cooking gas, lubricants, and road bitumen—while petrochemicals yield plastics and detergents. Balancing oil wealth with strict environmental protection is vital.',
    practiceQuestions: [
      { question: 'What is crude oil and what process is used to refine it?', answer: 'Crude oil is a dark mixture of naturally occurring hydrocarbons. It is refined by fractional distillation based on boiling point differences.' },
      { question: 'List four fractions obtained from crude oil in order from lowest to highest boiling point.', answer: 'Refinery gas (LPG), petrol, kerosene, diesel (followed by lubricating oil and bitumen).' },
      { question: 'State one major use for (a) kerosene, (b) diesel, and (c) bitumen.', answer: '(a) Jet fuel/stoves; (b) Lorries/heavy generators; (c) Tarring roads and waterproofing roofs.' },
      { question: 'Define petrochemicals and give three examples.', answer: 'Chemical products derived from petroleum or natural gas. Examples: plastics, detergents, synthetic fibres (nylon), paints, fertilisers.' },
      { question: 'Name two Nigerian cities where crude oil refineries are located.', answer: 'Port Harcourt, Warri, or Kaduna (plus private Lekki/Dangote refinery in Lagos).' },
      { question: 'State two harmful effects of oil spills and gas flaring on communities.', answer: 'Water/soil contamination killing fish and crops (spills), plus air pollution, acid rain, and greenhouse warming (flaring).' },
    ],
  },
  {
    id: 'jss2-basic-science-t3-s5',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'basic-science',
    order: 8,
    title: 'Information & Comm. Tech (ICT)',
    summary: 'Identify ICT gadgets and communication tools, explain internet benefits and online safety, and compare old vs modern communication.',
    readMinutes: 10,
    notes: [
      'ICT (Information and Communication Technology) covers all tools used to create, store, process, and share information electronically.',
      'Core ICT gadgets: computer, smartphone, tablet, television, radio, scanner, printer, and GPS.',
      'Communication shifted from town criers/drums/letters → telegraph/landline → GSM phones, email, video calls, and satellite internet.',
      'Internet benefits: instant research, online learning, e-banking, telemedicine, and global business.',
      'Digital safety: strong passwords, never sharing PINs/OTPs, spotting scams/phishing, and avoiding cyberbullying.',
    ],
    introduction:
      'Decades ago, sending news from Enugu to Sokoto took weeks by road; today a crisp video call connects Lagos to London in less than a second! ICT powers modern schools, hospitals, banks, farming weather alerts, and careers—making responsible digital literacy essential for every Nigerian student.',
    definitions: [
      { term: 'ICT', meaning: 'Information and Communication Technology — electronic tools and networks for creating, storing, processing, and transmitting information.' },
      { term: 'Internet', meaning: 'A vast worldwide network connecting millions of computers and mobile devices so they can share information instantly.' },
      { term: 'Cyberbullying', meaning: 'Using phones, messaging apps, or social media to harass, threaten, humiliate, or spread rumours about someone.' },
      { term: 'Phishing / Online Scam', meaning: 'Fake messages or websites trying to trick users into revealing passwords, bank PINs, or OTP codes.' },
      { term: 'Digital Footprint', meaning: 'The permanent trail of posts, photos, and messages a person leaves behind online.' },
    ],
    formulas: [
      { label: 'ICT data flow', expression: 'Input (keyboard/mic) → Processing (CPU) → Storage (SSD) → Output (screen/speaker)', notes: 'Core cycle inside every phone and computer.' },
    ],
    sections: [
      {
        heading: 'How ICT Transformed Daily Life in Nigeria',
        paragraphs: [
          'Schools use e-libraries, offline learning apps, and projectors to clarify hard science concepts. Banks deliver instant transfers and mobile alerts without long queues. Doctors consult specialists remotely using telemedicine, and farmers check satellite rainfall forecasts before planting crops.'
        ],
      },
      {
        heading: 'Using the Internet Safely and Responsibly',
        paragraphs: [
          'Never share passwords, BVN, ATM PINs, or one-time passcodes (OTPs) with anyone calling or texting claiming to be bank staff. Verify news before forwarding WhatsApp broadcasts to stop misinformation. Respect others online, protect personal privacy (home address, school routine), and balance screen time with reading, outdoor sports, and sleep.'
        ],
      },
    ],
    typesList: [
      { name: 'Hardware Gadgets', description: 'Physical electronic devices you can touch.', example: 'Laptop, smartphone, printer, router, smart TV' },
      { name: 'Software / Apps', description: 'Programs telling hardware what tasks to run.', example: 'Word processor, web browser, educational apps, antivirus' },
      { name: 'Transmission Channels', description: 'Paths carrying signals across distances.', example: 'Fibre-optic cables, Wi-Fi, 4G/5G masts, satellites' },
    ],
    characteristics: [
      'Fast, accurate, high-storage, and global reach.',
      'Replaces slow manual paper handling with instant digital workflows.',
      'Connects voice, text, images, and live video in one single device.',
      'Requires cybersecurity awareness and responsible ethics.',
    ],
    advantages: [
      'Instant access to textbooks, global research, and remote learning.',
      'Creates modern tech jobs (software engineering, design, networking, fintech).',
      'Saves travel time via e-banking, email, and video conferencing.',
    ],
    disadvantages: [
      'Fraudsters exploit careless users with scams and identity theft.',
      'Excessive screen scrolling causes eye strain, poor sleep, and lower exam focus.',
      'Unverified social media spreads harmful fake news rapidly.',
    ],
    table: {
      title: 'Old vs Modern Communication Methods',
      headers: ['Method', 'Speed', 'Reach / Cost', 'Examples'],
      rows: [
        ['Traditional / Old', 'Slow (hours to weeks)', 'Short range or high travel effort', 'Town criers, talking drums, posted letters'],
        ['Modern ICT', 'Instant (seconds)', 'Worldwide at very low cost per message', 'GSM calls, email, WhatsApp, satellite video'],
      ],
    },
    diagram: {
      title: 'Basic ICT System Cycle',
      ascii:
`   [INPUT] ---> [PROCESSING] ---> [OUTPUT]
   keyboard      CPU/phone        screen/speaker
                     ↕
                 [STORAGE]
                (SSD / SD card)`,
      description: 'Every ICT gadget takes raw input, processes it inside the CPU, saves copies in storage, and delivers readable output.',
    },
    workedExamples: [
      {
        problem: 'A strange SMS says "Your bank account is blocked, send your 6-digit OTP to unlock it." What should you do?',
        steps: [
          'Real banks NEVER ask customers for PINs, passwords, or OTP codes via SMS or phone.',
          'This is a phishing scam attempting to steal funds.',
          'Delete/block the number and alert a parent or the bank using its official number.',
        ],
        answer: 'Do NOT reply or share the OTP — delete/block the scammer and inform a parent or bank branch.',
      },
      {
        problem: 'Give three positive ways a JSS2 student can use a smartphone for academic success.',
        steps: [
          'Use offline textbooks, dictionaries, and educational quizzes.',
          'Join moderated study groups to clarify difficult homework steps.',
          'Watch short science demonstrations to visualise abstract concepts.',
        ],
        answer: 'Offline textbook apps, educational dictionaries/quizzes, and supervised science demos.',
      },
      {
        problem: 'Why should you keep strong unique passwords and update software regularly?',
        steps: [
          'Simple passwords (like "123456") are cracked in seconds.',
          'Software updates patch security holes that hackers otherwise exploit.',
        ],
        answer: 'To block unauthorised account access and patch known security vulnerabilities.',
      },
    ],
    keyPoints: [
      'ICT = creating, storing, processing, and sharing information electronically.',
      'Core cycle: Input → Process → Output (+ Storage).',
      'Never share passwords, PINs, or OTPs with strangers.',
      'Verify online news and balance screen time with real-world study and rest.',
    ],
    topicSummary: 'ICT has revolutionised education, banking, healthcare, and communication across Nigeria. Pairing technical skills with strong online safety, fact-checking, and balanced screen habits turns technology into a lifelong superpower.',
    practiceQuestions: [
      { question: 'What does ICT stand for?', answer: 'Information and Communication Technology.' },
      { question: 'List five examples of modern ICT gadgets.', answer: 'Computer/laptop, smartphone, tablet, scanner, printer (or radio, television, GPS, router).' },
      { question: 'State two advantages of modern email over traditional posted letters.', answer: 'Email arrives instantly worldwide at minimal cost and easily attaches photos or documents.' },
      { question: 'Define phishing and give one way to protect yourself against it.', answer: 'A scam tricking people into revealing passwords, PINs, or OTPs via fake messages. Never share OTPs/PINs and verify sender authenticity.' },
      { question: 'What are the four main stages of the computer data-processing cycle?', answer: 'Input, Processing, Storage, and Output.' },
      { question: 'State two negative effects of excessive unsupervised smartphone use on students.', answer: 'Eye strain/sleep loss, distraction from homework, and exposure to cyberbullying or misinformation.' },
    ],
  },
  {
    id: 'jss2-basic-science-t3-s6',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'basic-science',
    order: 9,
    title: 'Skill Acquisition & Self-Reliance',
    summary: 'Explore practical vocational and digital skills, explain how skill acquisition fights unemployment, and build habits for self-reliance.',
    readMinutes: 10,
    notes: [
      'Skill acquisition is the deliberate learning and regular practice of a practical, technical, or creative ability.',
      'Main categories: Vocational/Craft (tailoring, carpentry, plumbing, baking), Technical/Repair (solar, phone/auto repair), Digital (coding, graphic design), and Agricultural (poultry, fish farming).',
      'Self-reliance means earning an honest living independently using one’s own skills instead of waiting solely for white-collar jobs.',
      'Acquiring skills reduces unemployment, poverty, crime, and rural-to-urban migration.',
      'Success requires discipline, honesty, quality workmanship, customer care, and continuous learning.',
    ],
    introduction:
      'Academic certificates open doors, yet practical skills let you build a door yourself! Across Nigeria, skilled solar technicians, bakers, tailors, software developers, fish farmers, and auto mechanics create thriving businesses, employ others, and stay financially independent in any economy.',
    definitions: [
      { term: 'Skill Acquisition', meaning: 'The process of learning, practising, and mastering a practical ability that solves real problems or creates value.' },
      { term: 'Self-Reliance', meaning: 'The ability to depend on one’s own skills, effort, and judgement to support oneself and contribute to society.' },
      { term: 'Entrepreneurship', meaning: 'Identifying a community need and organising resources to launch and grow a value-creating business.' },
      { term: 'Apprenticeship', meaning: 'Hands-on training under an experienced master craftsperson or technician to learn a trade thoroughly.' },
    ],
    formulas: [
      { label: 'Path to mastery', expression: 'Interest + Training + Daily Practice + Integrity = Reliable Income', notes: 'Quality reputation brings repeat customers faster than loud advertising.' },
    ],
    sections: [
      {
        heading: 'Examples of High-Demand Skills for Young Nigerians',
        paragraphs: [
          'Traditional hands-on trades remain timeless: electrical wiring, plumbing, fashion design, catering/baking, barbing/hairstyling, shoe-making, and carpentry. Emerging modern skills add huge value: solar panel installation, smartphone repair, graphic design, video editing, web development, digital marketing, and smart poultry/catfish farming.'
        ],
      },
      {
        heading: 'Why Skill Acquisition Matters to the Nation',
        paragraphs: [
          'When young people master useful trades, youth unemployment drops sharply, fewer people drift into fraud or crime, local goods replace expensive imports, and skilled artisans employ apprentices—multiplying wealth across entire communities.'
        ],
      },
    ],
    typesList: [
      { name: 'Vocational / Artisan Skills', description: 'Hands-on craft making useful everyday items.', example: 'Tailoring, catering, carpentry, bead making, shoe cobbling' },
      { name: 'Technical / Maintenance', description: 'Installing and repairing machines and power systems.', example: 'Solar tech, AC/fridge repair, plumbing, phone repair' },
      { name: 'Digital / Creative Skills', description: 'Computer-based value creation for global clients.', example: 'Graphic design, coding, video editing, photography' },
      { name: 'Agribusiness Skills', description: 'Modern food production and processing.', example: 'Poultry, snail/fish farming, garri/oil processing' },
    ],
    characteristics: [
      'Practical skills improve steadily with repetition and mentorship.',
      'Combines nicely with school subjects (Science + Solar tech; Maths + Coding/Accounts).',
      'Builds self-confidence, pride, and honest independence.',
      'Requires patience, honesty, punctuality, and good savings habits.',
    ],
    advantages: [
      'Provides steady income alongside or after schooling.',
      'Reduces unemployment, idleness, and poverty in communities.',
      'Turns learners into employers who train others.',
    ],
    disadvantages: [
      'Cutting corners or poor quality destroys customer trust quickly.',
      'Skipping financial literacy (record-keeping & saving) causes profitable trades to fail.',
    ],
    table: {
      title: 'Linking School Subjects to Practical Careers',
      headers: ['School Subject', 'Matching Practical Skill', 'Service Provided'],
      rows: [
        ['Basic Science / Physics', 'Solar & electrical installation', 'Backup home/office power'],
        ['Mathematics / ICT', 'Web design & bookkeeping', 'Apps, sites & business accounts'],
        ['Biology / Agric', 'Fish & poultry farming', 'Fresh local protein supply'],
        ['Home Economics / Art', 'Catering, baking & fashion', 'Events, uniforms & bespoke clothing'],
      ],
    },
    diagram: {
      title: 'From Learning a Skill to Self-Reliance',
      ascii:
`   [Pick Skill] -> [Train / Apprentice] -> [Serve Customers]
                                                  |
                         [Self-Reliant] <-- [Save & Reinvest]`,
      description: 'Consistent practice builds reputation; reinvesting honest earnings grows a side skill into a sustainable business.',
    },
    workedExamples: [
      {
        problem: 'A JSS2 pupil wants to earn pocket money ethically during long holidays without disrupting schoolwork. Suggest a practical plan.',
        steps: [
          'Choose a safe beginner skill matching interest (e.g., liquid soap making, phone screen guard fitting, graphic flyers, or baking chin-chin).',
          'Train carefully under a parent or mentor during holidays.',
          'Keep simple income-and-cost notes and save part of every profit.',
        ],
        answer: 'Learn a low-cost holiday craft (soap making, baking, or basic design) under supervision, price fairly, and save profits.',
      },
      {
        problem: 'Explain three ways widespread youth skill acquisition lowers crime rates.',
        steps: [
          'Productive training fills idle time positively.',
          'Honest earnings remove desperation that tempts youth toward theft or fraud.',
          'Skilled citizens feel proud, respected, and invested in their community.',
        ],
        answer: 'Eliminates idleness, provides legitimate income, and builds community pride and stability.',
      },
      {
        problem: 'Why is keeping written income-and-expense records essential even for a small barbershop?',
        steps: [
          'Records show exact daily profit after paying blades, fuel, and rent.',
          'Prevents spending business capital accidentally and guides saving for new equipment.',
        ],
        answer: 'Tracks true profit, stops accidental loss of capital, and supports saving for growth.',
      },
    ],
    keyPoints: [
      'Skill acquisition pairs hands-on mastery with classroom education.',
      'Self-reliance creates jobs, reduces poverty, and lowers crime.',
      'Combine vocational, technical, digital, or agribusiness skills with integrity.',
      'Record-keeping, quality work, and saving sustain every trade.',
    ],
    topicSummary: 'Acquiring practical vocational, technical, digital, or agricultural skills transforms students into self-reliant problem-solvers who build honest incomes, uplift communities, and strengthen the national economy.',
    practiceQuestions: [
      { question: 'Define skill acquisition and self-reliance.', answer: 'Skill acquisition is learning and mastering a practical ability through training and practice; self-reliance is supporting oneself independently using one’s own skills and effort.' },
      { question: 'Give four examples of vocational or technical skills suitable for young people.', answer: 'Tailoring, baking/catering, solar installation, smartphone repair (also carpentry, plumbing, coding, fish farming).' },
      { question: 'State three benefits of skill acquisition to a community.', answer: 'Reduces unemployment, lowers poverty and crime, and supplies needed local goods and services.' },
      { question: 'Why should academic students still learn at least one practical or digital skill?', answer: 'Because practical skills provide extra income security, entrepreneurship opportunities, and adaptability in a changing job market.' },
      { question: 'Mention three personal qualities needed to succeed in a trade or small business.', answer: 'Honesty/integrity, punctuality, patience, quality craftsmanship, and disciplined saving.' },
      { question: 'How does pairing school subjects with practical skills help career choice?', answer: 'Classroom science, maths, and ICT provide theory that makes mastering trades like solar engineering, software design, or agribusiness much faster and stronger.' },
    ],
  },
  {
    id: 'jss2-basic-science-t3-s7',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'basic-science',
    order: 10,
    title: 'Environmental Care & Recycling',
    summary: 'Apply the 3 Rs (Reduce, Reuse, Recycle), distinguish biodegradable from non-biodegradable waste, and curb pollution and flooding.',
    readMinutes: 10,
    notes: [
      'Biodegradable waste rots naturally via bacteria/fungi (food scraps, leaves, paper); non-biodegradable waste persists for centuries (plastics, glass, metal cans, nylon).',
      'The 3 Rs of waste management: REDUCE (use less), REUSE (use again), RECYCLE (remake into new items).',
      'Clogged gutters filled with plastic bottles and sachets are a leading cause of urban flooding in Nigerian cities.',
      'Burning plastics releases toxic fumes harming lungs and polluting air.',
      'Composting kitchen waste turns organic scraps into rich free fertiliser for school gardens.',
    ],
    introduction:
      'One discarded pure-water sachet washed into a gutter seems harmless—until millions of sachets block the drainage channel and flood an entire street during heavy rain! Caring for our environment through the 3 Rs keeps our towns cleaner, healthier, and safer from flooding.',
    definitions: [
      { term: 'Biodegradable Waste', meaning: 'Organic material that breaks down naturally into harmless soil nutrients via decomposers.' },
      { term: 'Non-Biodegradable Waste', meaning: 'Synthetic material (plastic, nylon, glass, metal) that microbes cannot decompose quickly, persisting for decades or centuries.' },
      { term: 'Recycling', meaning: 'Collecting, sorting, and reprocessing used waste materials into brand-new useful products.' },
      { term: 'Composting', meaning: 'Allowing organic food peels and plant scraps to decay safely into rich natural manure.' },
      { term: 'Pollution', meaning: 'Introduction of harmful substances or energy into land, air, or water, making them unsafe for living things.' },
    ],
    formulas: [
      { label: 'Waste hierarchy (best first!)', expression: '1. REDUCE  >  2. REUSE  >  3. RECYCLE  >  Landfill', notes: 'Stopping waste before it starts saves the most energy and money.' },
    ],
    sections: [
      {
        heading: 'Mastering the 3 Rs at Home and School',
        paragraphs: [
          'REDUCE means cutting needless single-use waste—carry a cloth shopping bag and refillable water bottle instead of buying ten nylon bags and plastic sachets daily. REUSE gives items a second life without remaking them—turn glass jars into spice containers or donate outgrown uniforms.',
          'RECYCLE processes sorted waste inside factories—crushed PET plastic bottles become paving bricks or polyester cloth, scrap aluminium cans melt into new cans using 95% less energy than fresh ore, and waste paper returns as cardboard cartons.'
        ],
      },
      {
        heading: 'Fighting Flooding, Air Pollution & Soil Damage',
        paragraphs: [
          'Never dump refuse inside roadside drains during rains. Separate wet organic scraps (for compost heaps behind school farms) from dry recyclables (plastics, cans, glass). Avoid open burning of tyres and plastic bags, which releases choking poisonous smoke that triggers asthma and damages the ozone/atmosphere. Planting trees shades compounds, cleans CO₂ from air, and anchors soil against gully erosion.'
        ],
      },
    ],
    typesList: [
      { name: 'Biodegradable Waste', description: 'Decays safely via microbes; great for compost.', example: 'Yam peels, fallen leaves, leftover food, cotton, paper' },
      { name: 'Non-Biodegradable Waste', description: 'Persists for centuries; sort for recycling.', example: 'Plastic bottles, nylon sachets, tyres, glass, aluminium cans' },
      { name: 'Hazardous / E-Waste', description: 'Contains toxic lead/mercury; never burn or bury casually.', example: 'Old batteries, cracked CFL bulbs, broken phones' },
    ],
    characteristics: [
      'Sorting waste at the source (home/classroom) makes recycling far easier and cleaner.',
      'Aluminium and glass can be recycled repeatedly with no loss of quality.',
      'Reduce sits FIRST in the 3 Rs because making less waste costs zero energy.',
      'Trees absorb CO₂, prevent soil erosion, and cool urban neighbourhoods.',
    ],
    advantages: [
      'Cleaner drains cut urban flooding and malaria mosquito breeding sites.',
      'Recycling creates local green jobs (bottle collection, composting, plastic paving).',
      'Saves raw natural resources and keeps drinking water cleaner.',
    ],
    disadvantages: [
      'Mixing wet food scraps with dry paper ruins recyclability.',
      'Open dumping and burning contaminate air, groundwater, and farmland.',
    ],
    table: {
      title: 'Biodegradable vs Non-Biodegradable Waste',
      headers: ['Feature', 'Biodegradable', 'Non-Biodegradable'],
      rows: [
        ['Broken down by microbes?', 'Yes (weeks to months)', 'No (lasts decades to centuries)'],
        ['Examples', 'Food peels, leaves, wood, paper', 'Plastics, nylon, glass, metal cans'],
        ['Best disposal', 'Composting into garden manure', 'Reuse or sort for recycling'],
        ['Flood/health risk if dumped', 'Attracts flies/rats temporarily', 'Permanently clogs drains & chokes soil'],
      ],
    },
    diagram: {
      title: 'The 3 Rs Waste Management Pyramid',
      ascii:
`          [  REDUCE  ]  (Best: create less waste!)
        [    REUSE    ] (Use items again directly)
      [     RECYCLE     ] (Remake into new items)
    [  SAFE LANDFILL  ]   (Last resort only)`,
      description: 'Always prioritise reducing consumption first, then reusing items directly, then recycling sorted materials before sending anything to landfill.',
    },
    workedExamples: [
      {
        problem: 'A school compound throws out hundreds of plastic water bottles and yam peels from the kitchen every week. Suggest a clean action plan.',
        steps: [
          'Separate waste into two labelled bins: Organic (yam peels/scraps) and Recyclables (plastic bottles/cans).',
          'Compost the organic scraps into free manure for the school agric garden.',
          'Bundle clean plastic bottles for local recycling collectors—and encourage pupils to carry reusable water flasks.',
        ],
        answer: 'Sort into two bins: compost organic peels for the garden, send plastic bottles for recycling, and promote reusable water bottles.',
      },
      {
        problem: 'Give two reasons why open burning of nylon bags and tyres is dangerous.',
        steps: [
          'Burning plastics releases toxic poisonous gases and thick black soot that damage lungs and trigger asthma.',
          'The smoke pollutes air and contributes greenhouse gases to climate warming.',
        ],
        answer: 'Releases toxic choking fumes harmful to human lungs and pollutes the atmosphere with soot and greenhouse gases.',
      },
      {
        problem: 'Why does recycling aluminium cans save much more energy than mining new aluminium from rock?',
        steps: [
          'Extracting pure aluminium from bauxite ore needs massive electricity.',
          'Simply melting clean recycled cans requires only about 5% of that energy.',
        ],
        answer: 'Melting scrap aluminium skips energy-heavy ore extraction, saving up to 95% of energy.',
      },
    ],
    keyPoints: [
      '3 Rs in priority order: REDUCE → REUSE → RECYCLE.',
      'Biodegradable = rots naturally (compost); Non-biodegradable = persists (recycle!).',
      'Plastic-clogged drains drive severe urban flooding and mosquito breeding.',
      'Never burn plastics or dump refuse inside gutters.',
    ],
    topicSummary: 'Responsible waste care protects public health, stops urban flooding, and conserves natural resources. Sorting biodegradable scraps into compost while applying Reduce, Reuse, and Recycle keeps schools and cities clean and sustainable.',
    practiceQuestions: [
      { question: 'Explain the meaning of the 3 Rs in environmental management.', answer: 'Reduce (create less waste), Reuse (use items again for the same or new purpose), and Recycle (reprocess waste into new products).' },
      { question: 'Distinguish between biodegradable and non-biodegradable waste with two examples of each.', answer: 'Biodegradable waste breaks down naturally via microbes (food scraps, leaves); non-biodegradable waste does not (plastic bottles, nylon bags, glass).' },
      { question: 'Why should plastic sachets and bottles never be thrown into roadside gutters?', answer: 'They block water flow during rainfall, causing severe flooding and leaving stagnant puddles where malaria mosquitoes breed.' },
      { question: 'Give two benefits of composting organic kitchen waste.', answer: 'It shrinks household garbage volume and creates free, nutrient-rich natural fertiliser for crops and gardens.' },
      { question: 'Why is burning plastic waste in open backyards harmful?', answer: 'It releases toxic fumes and black soot that irritate lungs, worsen asthma, and pollute the air.' },
      { question: 'State two ways planting trees helps care for the local environment.', answer: 'Trees absorb carbon dioxide and provide shade, and their roots bind soil tightly to prevent erosion and flooding.' },
    ],
  },
];
