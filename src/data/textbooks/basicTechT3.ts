import type {ExtraSubjectTopic} from '../../types';

export const BASIC_TECH_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-basic-tech-t3-s1',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'Third Term',
    order: 17,
    title: 'Simple Electricity, Energy & Maintenance',
    summary: 'Forms and conservation of energy, renewable vs non-renewable sources in Nigeria, work/energy conversion in machines, and introducing preventive maintenance.',
    readMinutes: 10,
    introduction:
      'Every ceiling fan, generator, solar panel, and car engine transforms **one form of energy into another**! Understanding electricity, renewable Nigerian resources, and routine care keeps machines humming reliably year after year.',
    definitions: [
      { term: 'Energy', meaning: 'The capacity to do physical work (measured in **Joules, J**).' },
      { term: 'Law of Conservation of Energy', meaning: 'Energy can neither be created nor destroyed—only **changed from one form to another**!' },
      { term: 'Renewable Energy', meaning: 'Clean resources replenished naturally: **solar sunlight, wind, hydro dams (Kainji), biomass**.' },
      { term: 'Non-Renewable Energy', meaning: 'Limited fossil fuels depleted once burned: **petrol, diesel, natural gas, coal**.' },
      { term: 'Electric Current', meaning: 'Ordered flow of electrons through copper conductors powering bulbs, TVs, and motors.' },
      { term: 'Maintenance', meaning: 'Cleaning, oiling, tightening, and inspecting tools/machines so they stay safe and last long.' },
    ],
    formulas: [
      { label: 'Electrical Power Equation', expression: 'P = V × I   (Watts = Volts × Amps)', notes: '1 kilowatt (kW) = 1,000 Watts — Nigerian prepaid meters measure **kilowatt-hours (kWh)**!' },
    ],
    notes: [
      'Nigeria enjoys **abundant year-round sunshine**—solar panels convert sunlight directly into silent clean DC electricity with zero petrol fumes!',
    ],
    sections: [
      {
        heading: 'Energy Chains in Everyday Devices',
        paragraphs: [
          'Electric Iron: Electrical → **Heat**. Ceiling Fan: Electrical → **Mechanical (kinetic) + slight heat**. Torchlight Battery: Chemical → Electrical → **Light**. Kainji Hydro Dam: Potential → Kinetic → **Electrical**!',
        ],
      },
      {
        heading: 'Three Main Types of Maintenance',
        paragraphs: [
          '1) **Preventive** (oiling fans before seizing). 2) **Predictive** (listening for odd bearing hums before snapping). 3) **Corrective** (fixing parts after sudden breakdown).',
        ],
      },
    ],
    typesList: [
      { name: 'Hydro Power', description: 'Kainji, Jebba, and Shiroro dams spinning turbines with falling river water.' },
      { name: 'Solar PV', description: 'Rooftop silicon panels generating quiet off-grid electricity.' },
      { name: 'Thermal Gas/Diesel', description: 'Fossil-fuel turbines producing heat then electricity.' },
    ],
    characteristics: [
      'Switch off unused bulbs, ACs, and fans to save prepaid meter units and reduce pollution.',
      'Dust-free cooling vents double the lifespan of motors and laptops.',
    ],
    advantages: [
      'Renewable solar and hydro generate power cleanly without exhausting finite oil reserves.',
    ],
    disadvantages: [
      'Petrol generators release poisonous **carbon monoxide**—never run them indoors!',
    ],
    table: {
      title: 'Common Everyday Energy Conversions',
      headers: ['Device', 'Input Energy', 'Main Useful Output'],
      rows: [
        ['Electric Bulb / LED', 'Electrical', 'Light (+ small heat)'],
        ['Ceiling Fan', 'Electrical', 'Kinetic motion (airflow)'],
        ['Petrol Generator', 'Chemical (fuel)', 'Electrical'],
        ['Solar Panel', 'Radiant Light (Sun)', 'Electrical DC'],
        ['Pressing Iron', 'Electrical', 'Heat'],
      ],
    },
    diagram: {
      title: 'Hydroelectric Power Chain (e.g., Kainji Dam)',
      ascii:
        '   River Water ─► [Turbine Spin] ─► [Generator] ─► [Pylons] ─► Homes!\n' +
        '    (Potential)     (Kinetic)       (Electrical)',
      description: 'Falling water turns giant copper coils inside magnets to generate clean grid electricity.',
    },
    workedExamples: [
      {
        problem: 'A small LED security bulb uses 10 W and stays ON for 10 hours every night. How many units (kWh) of energy does it consume in 30 days?',
        steps: [
          'Daily energy = 10 W × 10 h = 100 Wh = 0.1 kWh/day.',
          'Monthly energy = 0.1 × 30 = 3.0 kWh (just 3 units per month!).',
        ],
        answer: '3.0 kWh (units) per month.',
      },
    ],
    keyPoints: [
      'Energy transforms rather than vanishing (Chemical → Kinetic → Electrical, etc.).',
      'Solar, hydro, and wind are renewable; petrol, diesel, and coal are non-renewable.',
      'Routine preventive maintenance beats expensive emergency breakdowns.',
    ],
    topicSummary: 'Energy transformation, clean renewables, electrical power basics, and preventive care power safe modern Nigerian homes.',
    practiceQuestions: [
      { question: 'Which energy source is RENEWABLE and naturally replenished across Nigeria?', options: ['Petrol', 'Coal', 'Solar sunlight', 'Diesel'], answer: 'Solar sunlight', explanation: 'Never runs out unlike fossil fuels.' },
      { question: 'What useful energy conversion takes place inside a spinning electric ceiling fan?', options: ['Light to sound', 'Electrical energy to mechanical (kinetic) motion', 'Heat to chemical', 'Sound to light'], answer: 'Electrical energy to mechanical (kinetic) motion', explanation: 'Motor magnets rotate the fan blades.' },
      { question: 'Fixing a noisy machine bearing **BEFORE** it breaks down completely is called:', options: ['Corrective maintenance', 'Preventive maintenance', 'Destructive testing', 'Overloading'], answer: 'Preventive maintenance', explanation: 'Saves money and downtime.' },
      { question: 'Calculate electrical power drawn by a 12 V DC bulb carrying a current of 2 A:', options: ['6 W', '14 W', '24 W', '144 W'], answer: '24 W', explanation: 'P = V × I = 12 × 2 = 24 W.' },
      { question: 'Which major Nigerian power station converts falling River Niger water into electricity?', options: ['Kainji Dam', 'Lagos Port', 'Olumo Rock', 'Zuma Rock'], answer: 'Kainji Dam', explanation: 'Nigeria’s iconic hydroelectric dam.' },
      { question: 'Why should petrol generators NEVER be run inside closed rooms or garages?', options: ['Loud echo', 'Exhaust emits invisible deadly carbon monoxide gas', 'Rusts walls', 'Uses extra fuel'], answer: 'Exhaust emits invisible deadly carbon monoxide gas', explanation: 'Carbon monoxide kills silently within minutes.' },
    ],
  },
  {
    id: 'ng-basic-tech-t3-s2',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'Third Term',
    order: 18,
    title: 'Building Construction Foundations',
    summary: 'Clearing sites, setting out right-angled trenches, soil types, strip/pad/raft foundations, DPC damp-proof courses, and plain vs reinforced concrete.',
    readMinutes: 11,
    introduction:
      'Every strong house, school, or skyscraper stands or falls on its **foundation** hidden underground! Digging down to firm soil, squaring corners accurately, and blocking rising dampness stop cracks before the very first wall block is laid.',
    definitions: [
      { term: 'Site Clearing & Setting Out', meaning: 'Removing bushes/topsoil, pegging profiles, and snapping strings to mark exact wall trenches at **90°**.' },
      { term: '3–4–5 Triangle Rule', meaning: 'Measuring **3 m** along one string, **4 m** along the next, and adjusting until the diagonal equals **5 m** → exact **90°** corner!' },
      { term: 'Foundation', meaning: 'Wide concrete base spreading heavy building weight safely onto firm subsoil so walls never sink or crack.' },
      { term: 'DPC (Damp-Proof Course)', meaning: 'Waterproof strip (bitumen/polythene membrane) laid ~150 mm above ground stopping muddy groundwater climbing up walls!' },
      { term: 'Concrete Mix (1:2:4)', meaning: 'Common ratio: **1 part cement : 2 parts sharp sand : 4 parts granite gravel** + clean water.' },
      { term: 'Reinforced Concrete', meaning: 'Concrete poured around steel iron rods (rebars)—concrete resists crushing; **steel resists pulling/bending**!' },
    ],
    formulas: [
      { label: 'Builder’s Exact Right-Angle Test', expression: '3² + 4² = 5²   (9 + 16 = 25)', notes: 'Works at any scale: 3 m / 4 m / 5 m OR 60 cm / 80 cm / 100 cm!' },
    ],
    notes: [
      'Never build foundations on **soft loose topsoil, black clay, or buried refuse dumps**—always excavate down to firm untouched bearing subsoil!',
    ],
    sections: [
      {
        heading: 'Three Common Foundation Types',
        paragraphs: [
          '1) **Strip Foundation**: continuous trench footing for bungalows and fences. 2) **Pad Foundation**: wide square pads carrying heavy steel/concrete columns. 3) **Raft (Mat) Foundation**: single thick reinforced slab floating across soft swampy soils (like parts of Lagos/Rivers!).',
        ],
      },
      {
        heading: 'Curing Concrete Strong',
        paragraphs: [
          'Concrete does NOT harden merely by "drying"—it hardens through a chemical reaction with water! Keep fresh foundations and slabs **moist** for **7+ days** so they gain full rock-like strength.',
        ],
      },
    ],
    typesList: [
      { name: 'Strip Footing', description: 'Most economical continuous base for solid block walls.' },
      { name: 'Pad Footing', description: 'Deep isolated squares supporting framed columns.' },
      { name: 'Raft Foundation', description: 'Heavy spreading mat for soft waterlogged coastal soils.' },
    ],
    characteristics: [
      'Excavate vegetable topsoil (~150 mm) before setting trenches.',
      'Check trench bottoms level before pouring blinding concrete.',
    ],
    advantages: [
      'Solid foundations paired with proper DPC prevent sinking cracks and peeling damp paint.',
    ],
    disadvantages: [
      'Skipping reinforcement or building over mud guarantees costly diagonal wall cracks.',
    ],
    table: {
      title: 'Choosing Foundations by Soil Type',
      headers: ['Soil Condition', 'Recommended Foundation', 'Reason'],
      rows: [
        ['Firm dry sandy/laterite', 'Strip Foundation', 'Simple, strong, cost-effective'],
        ['Framed multi-storey columns', 'Pad / Combined Footing', 'Concentrates column loads safely'],
        ['Soft swampy waterlogged clay', 'Raft (Mat) or Piles', 'Spreads weight widely to avoid sinking'],
      ],
    },
    diagram: {
      title: '3–4–5 Exact Corner Setting-Out',
      ascii:
        '      ●\n' +
        '      │ \\\n' +
        '  3 m │  \\ 5 m Diagonal\n' +
        '      │   \\\n' +
        '   90°└────●\n' +
        '        4 m',
      description: 'When the diagonal reads exactly 5 m, the corner angle is guaranteed dead 90°!',
    },
    workedExamples: [
      {
        problem: 'A mason uses a scaled-up 3–4–5 triangle with side A = 6 m and side B = 8 m. What exact diagonal length proves the house corner stands square at 90°?',
        steps: [
          'Both sides doubled (3×2 = 6 m, 4×2 = 8 m).',
          'Diagonal = 5 × 2 = 10 m  (Check: √(6² + 8²) = √(36 + 64) = √100 = 10 m).',
        ],
        answer: '10.0 m exact diagonal.',
      },
    ],
    keyPoints: [
      'Use the 3–4–5 Pythagoras rule to square building trenches accurately.',
      'Use Raft foundations on soft swampy soils and Strip foundations on firm bungalows.',
      'Lay DPC waterproof barriers to block rising dampness and cure concrete moist!',
    ],
    topicSummary: 'Square setting out, soil-matched foundations, steel reinforcement, and damp-proof courses anchor safe crack-free buildings.',
    practiceQuestions: [
      { question: 'Which foundation type is BEST suited for a house built on soft, swampy, waterlogged soil?', options: ['No foundation', 'Raft (mat) or pile foundation', 'Thin dry sand', 'Timber pallet'], answer: 'Raft (mat) or pile foundation', explanation: 'Spreads heavy weight over a broad area preventing uneven sinking.' },
      { question: 'What is the purpose of a Damp-Proof Course (DPC) laid just above ground level in walls?', options: ['Holds roof rafters', 'Blocks muddy groundwater climbing upward into painted walls', 'Strengthens doors', 'Adds beauty'], answer: 'Blocks muddy groundwater climbing upward into painted walls', explanation: 'Stops peeling paint and damp mould.' },
      { question: 'In the 1:2:4 concrete mix ratio, what does the number "4" represent?', options: ['Water', 'Cement', 'Sharp sand', 'Coarse granite/gravel'], answer: 'Coarse granite/gravel', explanation: '1 cement : 2 sand : 4 coarse aggregate.' },
      { question: 'Why are steel iron bars embedded inside concrete beams and slabs (reinforced concrete)?', options: ['Reduces weight', 'Concrete is weak in tension/pulling, while steel adds strong tensile grip', 'Saves sand', 'Changes colour'], answer: 'Concrete is weak in tension/pulling, while steel adds strong tensile grip', explanation: 'Combined strength resists both crushing and bending.' },
      { question: 'If two perpendicular setting-out strings measure 6 m and 8 m, what diagonal proves exact 90°?', options: ['9 m', '10 m', '12 m', '14 m'], answer: '10 m', explanation: 'Scaled 3–4–5 triangle: 6–8–10.' },
      { question: 'Why must newly poured concrete foundations be sprayed/kept damp for several days?', options: ['Washes cement out', 'Curing water fuels chemical hardening to full rock strength', 'Cools iron', 'Stops mosquitoes'], answer: 'Curing water fuels chemical hardening to full rock strength', explanation: 'Concrete hardens by hydration, not drying.' },
    ],
  },
  {
    id: 'ng-basic-tech-t3-s3',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'Third Term',
    order: 19,
    title: 'Walls, Doors, Windows & Roofing',
    summary: 'Sandcrete block walls, bonding courses, concrete lintels above openings, timber/steel doors & windows, roof types (gable/hip/lean-to), and gutters.',
    readMinutes: 10,
    introduction:
      'Once foundations rise past DPC level, **walls enclose private rooms**, **lintels carry weight safely over doorways**, and **sloped roofs shed fierce tropical rain**! Together they turn an empty plot into a cool secure home.',
    definitions: [
      { term: 'Load-Bearing Wall', meaning: 'Strong thick external/spine wall (typically **9-inch / 225 mm** sandcrete block) carrying heavy roof and upper slab loads.' },
      { term: 'Partition Wall', meaning: 'Lighter internal wall (often **6-inch / 150 mm** block) simply dividing rooms inside.' },
      { term: 'Bonding (Staggered Joints)', meaning: 'Overlapping each block row halfway over joints below—vertical straight seams crack apart immediately!' },
      { term: 'Lintel', meaning: 'Short reinforced concrete or steel beam spanning **OVER** doors and windows so upper blocks never collapse onto frames.' },
      { term: 'Mortar', meaning: 'Cement + sharp sand + water paste bonding blocks cleanly together (typical **1:6** mix).' },
      { term: 'Roof Coverings', meaning: 'Long-span coated aluminium, stone-coated steel tiles, clay tiles, or corrugated sheets screwed to purlins.' },
    ],
    formulas: [
      { label: 'Lintel Bearing Rule', expression: 'Extend Lintel ≥ 150–200 mm Past BOTH Sides of Every Door/Window Opening!', notes: 'Short lintels crack corners diagonally under overhead block weight!' },
    ],
    notes: [
      'Always build **cross-ventilation** windows on opposite walls in Nigerian rooms—warm stale air escapes naturally while cool evening breezes sweep right through!',
    ],
    sections: [
      {
        heading: 'Plastering & Painting Walls',
        paragraphs: [
          'Smooth cement-sand plaster seals rough hollow blocks cleanly against wind-driven rain and termites, preparing a crisp base for primer and weatherproof emulsion or gloss paint.',
        ],
      },
      {
        heading: 'Pitched Roof Geometry',
        paragraphs: [
          'Steep **gable** (2 slopes) and **hip** (4 slopes, best in windy coastal zones!) roofs shed torrential rain cleanly into eaves gutters leading straight down to soakaways/drains rather than eroding wall bases.',
        ],
      },
    ],
    typesList: [
      { name: 'Gable Roof', description: 'Two sloping planes ending at vertical triangular walls.' },
      { name: 'Hip Roof', description: 'Four sloping planes resisting heavy rainstorm winds best.' },
      { name: 'Lean-To (Mono-Pitch)', description: 'Simple single slope for verandas and kitchen extensions.' },
    ],
    characteristics: [
      'Check walls constantly with a **plumb bob / spirit level** so walls rise dead vertical.',
      'Anchor timber roof trusses onto concrete ring beams with galvanized wind straps.',
    ],
    advantages: [
      'Hollow sandcrete blocks keep Nigerian houses cooler and quieter than thin metal sheets.',
    ],
    disadvantages: [
      'Skipping window lintels or using weak dusty mortar leads to sagging frames and jammed doors.',
    ],
    table: {
      title: 'Common Building Superstructure Parts',
      headers: ['Part', 'Main Role', 'Common Material'],
      rows: [
        ['External Wall', 'Strength, privacy, weather shield', '9-inch hollow sandcrete blocks'],
        ['Lintel', 'Carries wall load over openings', 'Reinforced concrete'],
        ['Doors / Windows', 'Entry, security, light, breeze', 'Hardwood, steel, aluminium + glass'],
        ['Roof Trusses & Cover', 'Rain & intense sun shelter', 'Treated timber + aluminium sheets'],
      ],
    },
    diagram: {
      title: 'Cross-Section Over a Door/Window Opening',
      ascii:
        '      [ Upper Blocks ]\n' +
        '   ┌───█████████████───┐  ← RC Lintel (extends past sides!)\n' +
        '   │  ┌─────────────┐  │\n' +
        '   │  │ Window /    │  │  (Staggered block bonding)\n' +
        '   │  │ Door Frame  │  │\n' +
        '   └──┴─────────────┴──┘',
      description: 'Lintels channel heavy overhead block loads safely sideways around window and door frames.',
    },
    workedExamples: [
      {
        problem: 'A mason lays a reinforced concrete lintel over a 1.20 m wide bedroom window. If the lintel must rest at least 0.20 m (200 mm) on solid wall blocks at BOTH ends, find total lintel length.',
        steps: [
          'Total length = 0.20 + 1.20 + 0.20 = 1.60 m.',
        ],
        answer: '1.60 m minimum total lintel length.',
      },
    ],
    keyPoints: [
      'Stagger block joints cleanly every row ("bonding") for solid wall strength.',
      'Span reinforced lintels at least 150–200 mm past both edges of every doorway/window.',
      'Hip roofs shed heavy rain cleanly and stand strongest against tropical storm winds.',
    ],
    topicSummary: 'Bonded blockwork, properly borne lintels, ventilated openings, and strapped pitched roofs create sturdy cool homes.',
    practiceQuestions: [
      { question: 'What is the main structural job of a reinforced concrete LINTEL placed directly above a doorway or window?', options: ['Holds curtains', 'Carries overhead block weight safely sideways so the frame is not crushed', 'Stops rain drops', 'Decoration'], answer: 'Carries overhead block weight safely sideways so the frame is not crushed', explanation: 'Spans across empty openings cleanly.' },
      { question: 'Why must sandcrete block courses overlap halfway across joints underneath ("bonding")?', options: ['Looks colourful', 'Prevents continuous vertical seams that crack walls apart easily', 'Saves mortar', 'Hides pipes'], answer: 'Prevents continuous vertical seams that crack walls apart easily', explanation: 'Interlocks the entire wall into one strong mass.' },
      { question: 'A 0.90 m door requires 0.15 m lintel bearing on each side wall. Total lintel length is:', options: ['0.90 m', '1.05 m', '1.20 m', '1.50 m'], answer: '1.20 m', explanation: '0.15 + 0.90 + 0.15 = 1.20 m.' },
      { question: 'Which pitched roof style slopes downward on ALL FOUR sides for superior wind resistance?', options: ['Mono-pitch', 'Hip roof', 'Gable roof', 'Flat tarp'], answer: 'Hip roof', explanation: 'Deflects storm wind smoothly from every angle.' },
      { question: 'Which block thickness is standard for external load-bearing walls of Nigerian houses?', options: ['2-inch', '9-inch (225 mm)', '1-inch', '3-inch'], answer: '9-inch (225 mm)', explanation: '6-inch is common for lighter non-load partitions.' },
      { question: 'Best window placement for keeping Nigerian bedrooms naturally cool without A/C is:', options: ['Zero windows', 'Cross-ventilation windows placed on opposite walls', 'Tiny high hole only', 'Sealed brick'], answer: 'Cross-ventilation windows placed on opposite walls', explanation: 'Pulls cool air smoothly through the room.' },
    ],
  },
  {
    id: 'ng-basic-tech-t3-s4',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'Third Term',
    order: 20,
    title: 'Domestic Electricity & Wiring Safety',
    summary: 'Series vs parallel home lighting, Ohm’s Law (V=IR), Live/Neutral/Earth wire colour codes, fuses/MCBs, earthing rods, and shock prevention.',
    readMinutes: 11,
    introduction:
      'Every light switch, fan regulator, and TV wall socket runs on **230 V AC**—gentle when respected, **instantaneously fatal** if mishandled! Learning wire colour codes, parallel wiring, MCB breakers, and earthing keeps every student safe at home.',
    definitions: [
      { term: 'Live Wire (Brown / older Red)', meaning: 'Brings hazardous alternating **230 V** power straight into switches and sockets!' },
      { term: 'Neutral Wire (Blue / older Black)', meaning: 'Completes the electrical return loop cleanly back to the supply transformer.' },
      { term: 'Earth Wire (Green / Yellow)', meaning: 'Safety escape wire bonded to metal casings and buried copper rods—trips breakers instantly if a live wire touches metal!' },
      { term: 'MCB / Fuse', meaning: 'Safety cutoff breaking power immediately during overloads or dead shorts before wires overheat and burn walls.' },
      { term: 'Parallel House Wiring', meaning: 'Connects every bulb independently across 230 V so switching ONE bulb OFF leaves the rest shining brightly!' },
      { term: 'Insulator vs Conductor', meaning: 'Copper/aluminium **conduct** current; PVC plastic/rubber/ceramic **block** current.' },
    ],
    formulas: [
      { label: 'Ohm’s Law (Core Electric Equation)', expression: 'V = I × R   (Volts = Amps × Ohms)', notes: 'Always place switches and fuses strictly on the **LIVE (Brown)** wire—never only on Neutral!' },
    ],
    notes: [
      'NEVER plug wet fingers into wall sockets, NEVER overload one cheap extension strip with electric kettles + irons together, and NEVER bypass a tripping breaker with thick wire!',
    ],
    sections: [
      {
        heading: 'Why Homes Wire Bulbs in Parallel (Not Series)',
        paragraphs: [
          'In a **series** string, one burnt bulb kills every lamp in the whole house and splits voltage dimly! In **parallel** wiring, each room gets full **230 V** and switches work completely independently.',
        ],
      },
      {
        heading: 'Three-Pin Plug Safety',
        paragraphs: [
          'The thickest, **longest top pin** on a 13 A Nigerian/UK plug is the **Earth pin**—it enters FIRST to unlock safety socket shutters covering Live and Neutral slots so babies cannot poke nails inside!',
        ],
      },
    ],
    typesList: [
      { name: 'Lighting Circuit (6–10 A)', description: 'Thin 1.5 mm² copper cables feeding LED lamps and ceiling fans.' },
      { name: 'Power Socket Circuit (20–32 A)', description: 'Thicker 2.5 mm²+ cables feeding TVs, fridges, and pressing irons.' },
      { name: 'RCD / Earth Leakage Breaker', description: 'Detects tiny deadly shocks (~30 mA) and trips OFF in milliseconds!' },
    ],
    characteristics: [
      'Tighten copper screw terminals solidly—loose live joints spark hot and melt plastic sockets.',
      'Route house wiring cleanly inside flame-retardant PVC conduits.',
    ],
    advantages: [
      'Proper earthing + MCBs + RCDs prevent almost all deadly shocks and electrical house fires.',
    ],
    disadvantages: [
      'Fake undersized copper-clad cables overheat silently inside walls under AC/iron loads.',
    ],
    table: {
      title: 'Standard Domestic Wire Colour Codes',
      headers: ['Wire', 'Modern IEC Colour', 'Old Colour', 'Role'],
      rows: [
        ['Live (L)', 'Brown', 'Red', 'Supplies 230 V power (Switch/Fuse HERE!)'],
        ['Neutral (N)', 'Blue', 'Black', 'Return path'],
        ['Earth (E)', 'Green / Yellow stripe', 'Green', 'Safety fault path to buried rod'],
      ],
    },
    diagram: {
      title: 'Safe Parallel Home Lighting Circuit',
      ascii:
        '   Live (Brown) ──[MCB]──┬─[Sw1]─[Bulb1]─┐\n' +
        '                          └─[Sw2]─[Bulb2]─┼── Neutral (Blue)',
      description: 'Each bulb switches independently and receives identical full 230 V mains voltage.',
    },
    workedExamples: [
      {
        problem: 'A small heating coil of resistance 46 Ω is connected across a 230 V Nigerian home wall socket. Calculate the current I drawn (I = V ÷ R).',
        steps: [
          'I = V ÷ R = 230 ÷ 46.',
          'I = 5.0 Amps.',
        ],
        answer: '5.0 A current (needs a fuse/breaker slightly above 5 A, e.g., 10 A).',
      },
    ],
    keyPoints: [
      'Brown (Red) = Live; Blue (Black) = Neutral; Green/Yellow = Earth.',
      'Always wire home lights in parallel, with switches and fuses strictly on the LIVE wire.',
      'Never overload sockets or touch energized appliances with wet hands.',
    ],
    topicSummary: 'Parallel home wiring, correct colour codes, Live-side breakers, and solid earthing prevent shocks and electrical fires.',
    practiceQuestions: [
      { question: 'In modern wiring colour codes, which colour identifies the hazardous LIVE wire?', options: ['Blue', 'Brown', 'Green/Yellow', 'White'], answer: 'Brown', explanation: 'Old colour was Red; modern IEC is Brown.' },
      { question: 'Why MUST home lighting fixtures be wired in PARALLEL rather than in series?', options: ['Uses thinner copper', 'One burnt bulb will NOT turn off the rest of the house, and all get full 230 V', 'Stops lightning', 'Brighter Earth wire'], answer: 'One burnt bulb will NOT turn off the rest of the house, and all get full 230 V', explanation: 'Each room switches cleanly independently.' },
      { question: 'On which wire must single-pole wall switches and fuses ALWAYS be connected?', options: ['Earth wire', 'Neutral wire', 'Live wire', 'Any random wire'], answer: 'Live wire', explanation: 'Disconnects dangerous 230 V safely right at the bulb holder.' },
      { question: 'Using Ohm’s Law (V = I × R), find the current drawn by a 20 Ω load across a 100 V DC supply:', options: ['2 A', '5 A', '20 A', '80 A'], answer: '5 A', explanation: '100 ÷ 20 = 5 A.' },
      { question: 'What is the vital job of the green/yellow Earth wire bonded to a metal electric iron case?', options: ['Makes iron hotter', 'Diverts fault current straight to Earth and trips the breaker instead of shocking you', 'Saves meter units', 'Lights indicator'], answer: 'Diverts fault current straight to Earth and trips the breaker instead of shocking you', explanation: 'Prevents lethal metallic casing shocks.' },
      { question: 'Why is the top Earth pin on a standard 13 A plug LONGER than the Live and Neutral pins?', options: ['Decoration', 'Makes earth contact FIRST and pushes open child-safe socket shutters', 'Higher voltage', 'Cheaper brass'], answer: 'Makes earth contact FIRST and pushes open child-safe socket shutters', explanation: 'Essential plug-in safety sequence.' },
    ],
  },
  {
    id: 'ng-basic-tech-t3-s5',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'Third Term',
    order: 21,
    title: 'Simple Electronic Components',
    summary: 'Recognizing and understanding basic circuit symbols and jobs of resistors, capacitors, diodes, LEDs, switches, relays, LDRs, and transistors.',
    readMinutes: 10,
    introduction:
      'Crack open a phone charger, solar lamp, or pocket radio and you’ll meet the exact same friendly family of tiny components working together silently! Learning their symbols turns mysterious green circuit boards into simple logical maps.',
    definitions: [
      { term: 'Resistor', meaning: 'Controls/limits electric current flow (measured in **Ohms, Ω**).' },
      { term: 'Capacitor', meaning: 'Stores small amounts of electrical charge temporarily; smooths DC voltage and blocks steady DC.' },
      { term: 'Diode', meaning: 'One-way electronic valve allowing current straight from **Anode (+)** to **Cathode (−)**.' },
      { term: 'LED (Light-Emitting Diode)', meaning: 'Tiny cool glowing diode used in torches, TV indicators, and energy-saving home bulbs (**longer leg = +**!).' },
      { term: 'Transistor', meaning: 'Three-legged solid-state switch or tiny amplifier boosting weak microphone signals!' },
      { term: 'LDR (Light-Dependent Resistor)', meaning: 'Magic sensor whose resistance drops sharply in bright daylight—powers **automatic solar streetlights**!' },
    ],
    formulas: [
      { label: 'LED Polarity Quick Tip', expression: 'LONGER Leg = Anode (+)   |   Shorter Leg / Flat Rim = Cathode (−)', notes: 'Always protect a bare LED with a small series resistor so high current doesn’t burn it out!' },
    ],
    notes: [
      'Automatic dusk-to-dawn Nigerian streetlights use a tiny **LDR** sensor: when sunset darkness falls, LDR resistance climbs → triggers a transistor switch → streetlights glow ON automatically!',
    ],
    sections: [
      {
        heading: 'How Electron Emission Lights Phones & TVs',
        paragraphs: [
          'Microscopic semiconductor junctions inside LEDs and chips emit light and perform billions of ON/OFF binary decisions every second using tiny cool low-voltage DC (1.5 V–12 V).',
        ],
      },
      {
        heading: 'Reading Basic Schematic Symbols',
        paragraphs: [
          'Zig-zag or rectangle = **Resistor**. Parallel equal bars = **Capacitor**. Triangle hitting a bar = **Diode** (add outgoing arrows = **LED**). Circle with three pins = **Transistor**.',
        ],
      },
    ],
    typesList: [
      { name: 'Passive Parts', description: 'Resistors, capacitors, inductors (require no external control pin).' },
      { name: 'Active Parts', description: 'Diodes, LEDs, transistors, ICs (control or amplify signals).' },
      { name: 'Sensors & Relays', description: 'LDR (light), thermistor (heat), relay (magnetic switch).' },
    ],
    characteristics: [
      'Diodes, LEDs, and electrolytic capacitors care strictly about **+ / − polarity**.',
      'Standard resistors work identically wired either way around.',
    ],
    advantages: [
      'Solid-state electronics consume tiny power, never wear out moving parts, and fit in a pocket.',
    ],
    disadvantages: [
      'Connecting polarized LEDs or electrolytics backwards stops circuits or pops components.',
    ],
    table: {
      title: 'Quick Electronic Component Guide',
      headers: ['Component', 'Main Function', 'Unit / Spec'],
      rows: [
        ['Resistor', 'Limits current flow', 'Ohms (Ω, kΩ, MΩ)'],
        ['Capacitor', 'Stores charge / smooths DC', 'Farads (µF, nF, pF)'],
        ['Diode / LED', 'One-way valve / emits light', 'Forward Vf (0.7 / 2–3 V)'],
        ['Transistor', 'Amplifies / switches signals', 'B, C, E pins (NPN/PNP)'],
        ['LDR', 'Senses brightness / darkness', 'Ω drops in light'],
      ],
    },
    diagram: {
      title: 'Basic Text Schematic Symbols',
      ascii:
        '   Resistor: ──[===]──     Capacitor: ──||──     Diode: ──►|──\n' +
        '   LED:      ──►|──↗↗      Ground:      ⏚        Cell:  ──|│──',
      description: 'Engineers worldwide read identical clean schematic symbols regardless of spoken language.',
    },
    workedExamples: [
      {
        problem: 'Match each simple real-world job to the exact electronic component: (a) Turns solar yard lights ON automatically at night, (b) Turns 230 V AC pulses into one-way DC, (c) Amplifies a quiet mic voice for a speaker.',
        steps: [
          '(a) Light sensor → LDR.',
          '(b) One-way current valve → Diode.',
          '(c) Signal booster → Transistor.',
        ],
        answer: '(a) LDR, (b) Diode, (c) Transistor.',
      },
    ],
    keyPoints: [
      'Resistors limit current (Ω); capacitors store charge (µF); diodes force one-way flow.',
      'LED long leg = Positive (+); short/flat side = Negative (−).',
      'LDR sensors switch automatic solar streetlights ON when darkness falls.',
    ],
    topicSummary: 'Recognizing resistors, capacitors, diodes, LEDs, transistors, and LDRs unlocks simple circuits everywhere.',
    practiceQuestions: [
      { question: 'Which electronic component acts as a ONE-WAY electrical valve permitting current only from Anode to Cathode?', options: ['Resistor', 'Diode', 'Switch', 'Fuse'], answer: 'Diode', explanation: 'Key building block for AC-to-DC rectifiers.' },
      { question: 'On a brand-new LED, which visual clue identifies the POSITIVE (Anode) leg?', options: ['Shorter leg', 'Longer leg', 'Curved top only', 'Red stripe'], answer: 'Longer leg', explanation: 'Short leg / flat plastic rim marks Negative cathode.' },
      { question: 'Which light-sensitive component enables solar streetlamps to turn ON automatically at sunset?', options: ['Fuse', 'LDR (Light-Dependent Resistor)', 'Transformer', 'Speaker'], answer: 'LDR (Light-Dependent Resistor)', explanation: 'Resistance changes dramatically between sunlight and dark.' },
      { question: 'Which standard SI unit measures electrical capacitance on power-smoothing capacitors?', options: ['Ohms (Ω)', 'Amps (A)', 'Farads (F / µF)', 'Watts (W)'], answer: 'Farads (F / µF)', explanation: 'Usually microfarads (µF) in everyday circuits.' },
      { question: 'Which three-legged semiconductor amplifies weak radio/mic signals or acts as a fast electronic switch?', options: ['Transistor', 'Resistor', 'Plug fuse', 'Bulb'], answer: 'Transistor', explanation: 'Core building block inside every computer processor too.' },
      { question: 'Which simple component does NOT care which way round (+ or −) you solder it onto a circuit board?', options: ['LED', 'Electrolytic capacitor', 'Ordinary carbon resistor', 'Silicon diode'], answer: 'Ordinary carbon resistor', explanation: 'Resistors are non-polarized.' },
    ],
  },
  {
    id: 'ng-basic-tech-t3-s6',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'Third Term',
    order: 22,
    title: 'Belt, Chain & Gear Drives',
    summary: 'How rotating motion transfers cleanly across distances in mills, bicycles, and cars: pulley ratios, chain tension, spur/bevel gears, and direction changes.',
    readMinutes: 11,
    introduction:
      'Cassava mills, bicycles, sewing machines, and cars all move power smoothly from **spinning motors to working wheels** using **belts, chains, and meshing gears**! Calculating simple gear ratios reveals how bicycles climb steep hills effortlessly!',
    definitions: [
      { term: 'Belt & Pulley Drive', meaning: 'Flexible rubber V-belt or flat belt linking smooth grooved pulleys across long distances (quiet, absorbs shocks; can **slip**!).' },
      { term: 'Chain & Sprocket Drive', meaning: 'Linked steel chain gripping toothed sprockets—**zero slip!** (bicycles, motorcycles, cassava mills).' },
      { term: 'Gear Drive', meaning: 'Interlocking toothed metal wheels transmitting massive torque accurately across tight shafts.' },
      { term: 'Driver vs Driven', meaning: '**Driver** wheel turns from the motor/pedals; **Driven** wheel receives the spin!' },
      { term: 'Velocity Ratio (VR) / Gear Ratio', meaning: 'Ratio comparing Driver speed to Driven speed: **Driven Teeth ÷ Driver Teeth**!' },
      { term: 'Torque vs Speed Trade-Off', meaning: 'Small driver turning HUGE driven = **SLOW speed, HUGE climbing force (torque)**!' },
    ],
    formulas: [
      { label: 'Gear & Pulley Speed Equation', expression: 'N₁ × T₁ = N₂ × T₂   (Driver RPM × Driver Teeth = Driven RPM × Driven Teeth)', notes: 'Same equation works using **Pulley Diameter D** for belt drives!' },
    ],
    notes: [
      'Two **meshing external gears** spin in **OPPOSITE** directions—adding an **idler gear** in between makes driver and driven spin the **SAME** way!',
    ],
    sections: [
      {
        heading: 'When to Pick Belt vs Chain vs Gear',
        paragraphs: [
          'Use **belts** across wide gaps needing quiet cushioning (car alternator, pepper grinder—belt slips harmlessly if blades jam!). Use **chains** when zero slip matters across medium spans (bicycles!). Use **gears** inside compact sealed oiled gearboxes!',
        ],
      },
      {
        heading: 'Safety Guards on Moving Drives',
        paragraphs: [
          'Spinning belts, chains, and meshing gear teeth crush fingers in milliseconds! Every grinding mill and school lathe MUST keep sheet-metal drive guards bolted firmly closed while running.',
        ],
      },
    ],
    typesList: [
      { name: 'V-Belt & Pulley', description: 'Smooth wedge grip—fans, water pumps, grain mills.' },
      { name: 'Roller Chain & Sprocket', description: 'Zero slip—bicycles, motorcycles (*okada*), conveyors.' },
      { name: 'Spur & Bevel Gears', description: 'Spur = parallel shafts; Bevel = turns motion **90°** around corners!' },
    ],
    characteristics: [
      'Keep motorcycle/bicycle chains clean and lightly oiled (too slack = jumps off; too tight = binds bearings!).',
      'Open-belt drives turn pulleys in the **SAME** direction; crossed-belt drives reverse direction!',
    ],
    advantages: [
      'Gear ratios let modest human legs or small motors pull giant heavy loads smoothly.',
    ],
    disadvantages: [
      'Chains require regular oiling and rust quickly in rain if exposed uncovered.',
    ],
    table: {
      title: 'Belt vs Chain vs Gear Comparison',
      headers: ['Drive Type', 'Can It Slip?', 'Noise / Lubrication', 'Best Example'],
      rows: [
        ['Belt & Pulley', 'Yes (acts as safety fuse)', 'Quiet; dry (no oil!)', 'Pepper mill, car alternator'],
        ['Chain & Sprocket', 'No (positive drive)', 'Moderate; needs chain oil', 'Bicycle, motorcycle'],
        ['Meshing Gears', 'No (exact timing)', 'Compact enclosed oil bath', 'Car gearbox, clocks'],
      ],
    },
    diagram: {
      title: 'Gear Rotation & Ratio',
      ascii:
        '   Driver (10T) ↻  ╳  ↺ Driven (30T)\n' +
        '   (Fast spin)          (3× SLOWER, 3× STRONGER torque!)',
      description: 'Meshing external gears spin opposite ways and trade speed cleanly for turning power.',
    },
    workedExamples: [
      {
        problem: 'A small 20-tooth bicycle front sprocket (Driver) turns at 60 RPM and drives a 40-tooth rear sprocket (Driven). Find the rear wheel speed (RPM).',
        steps: [
          'N₁ × T₁ = N₂ × T₂  →  60 × 20 = N₂ × 40.',
          '1,200 = 40 × N₂  →  N₂ = 1,200 ÷ 40 = 30 RPM.',
        ],
        answer: '30 RPM (half the speed, double the hill-climbing torque!).',
      },
    ],
    keyPoints: [
      'Use N₁ × T₁ = N₂ × T₂ for gears/chains and diameters D for belt pulleys.',
      'Belt drives can slip quietly; chains and gears lock positive zero-slip motion.',
      'Meshing external gears always turn in OPPOSITE directions.',
    ],
    topicSummary: 'Belts, chains, and meshing gears adapt speed, direction, and torque cleanly across machines and vehicles.',
    practiceQuestions: [
      { question: 'Which mechanical drive is famous for quiet shock absorption and slipping harmlessly if a grain mill jams?', options: ['Spur gear', 'Steel chain', 'Rubber belt & pulley drive', 'Welded rod'], answer: 'Rubber belt & pulley drive', explanation: 'Belt acts like a mechanical safety fuse.' },
      { question: 'Two ordinary external spur gears mesh directly tooth-to-tooth. If Gear A spins clockwise, Gear B spins:', options: ['Clockwise too', 'Anticlockwise (opposite)', 'Does not turn', 'Twice speed always'], answer: 'Anticlockwise (opposite)', explanation: 'Direct meshing reverses rotational direction.' },
      { question: 'A 15-tooth driver gear spins at 200 RPM driving a 30-tooth gear. What is the driven gear speed?', options: ['50 RPM', '100 RPM', '200 RPM', '400 RPM'], answer: '100 RPM', explanation: '200 × 15 ÷ 30 = 100 RPM.' },
      { question: 'Which special angled gear type bends rotating shaft motion around a 90° corner (like a hand drill)?', options: ['Flat pulley', 'Bevel gear', 'Chain link', 'Belt'], answer: 'Bevel gear', explanation: 'Conical teeth transfer drive perpendicular.' },
      { question: 'Why should students keep a bicycle chain lightly oiled?', options: ['Makes it stretch', 'Reduces friction wear and stops rainy-season rust', 'Makes it slip', 'Changes colour'], answer: 'Reduces friction wear and stops rainy-season rust', explanation: 'Smoother pedalling and triple chain life.' },
      { question: 'In a crossed-belt pulley layout, the driven pulley rotates in which direction relative to the driver?', options: ['Same direction', 'Opposite direction', 'Stationary', 'Sideways'], answer: 'Opposite direction', explanation: 'Crossing the belt flips rotation cleanly.' },
    ],
  },
  {
    id: 'ng-basic-tech-t3-s7',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'Third Term',
    order: 23,
    title: 'Hydraulic & Pneumatic Machines',
    summary: 'Pascal’s Principle, force multiplication in car jacks and brake pedals, hydraulic fluid (oil) vs pneumatic compressed air, and workshop air-safety rules.',
    readMinutes: 10,
    introduction:
      'How can ONE foot pressing gently on a brake pedal stop a speeding 2-tonne bus—or ONE arm pump a small car jack to lift a Toyota Camry effortlessly? Through the magic of **Pascal’s Principle** powering hydraulic and pneumatic machines!',
    definitions: [
      { term: 'Hydraulics', meaning: 'Transmitting huge force using **incompressible liquid (hydraulic oil/brake fluid)** inside sealed pipes and cylinders.' },
      { term: 'Pneumatics', meaning: 'Using **compressed air** to power fast clean tools (tyre pumps, paint sprayers, bus doors, air nailers).' },
      { term: 'Pascal’s Principle', meaning: 'Pressure applied inside an enclosed fluid transmits **equally in ALL directions**!' },
      { term: 'Pressure Formula', meaning: 'Force divided by cross-sectional Area (**P = F ÷ A**, measured in Pascals, Pa or N/m²).' },
      { term: 'Force Multiplication', meaning: 'Small force on a **tiny piston** builds high pressure that pushes with **MASSIVE force** on a wide piston!' },
      { term: 'Bleed Valve (Air Bubbles)', meaning: 'Purges spongy trapped air out of hydraulic car brakes—air compresses dangerously!' },
    ],
    formulas: [
      { label: 'Pascal’s Hydraulic Lift Equation', expression: 'P = F₁ ÷ A₁ = F₂ ÷ A₂   →   F₂ = F₁ × (A₂ ÷ A₁)', notes: 'If the lifting piston is **10× wider in area**, your hand force multiplies by **10×**!' },
    ],
    notes: [
      'NEVER point a **compressed air blower nozzle** at your classmate’s skin or ears—high-pressure air injected through tiny cuts or ears can cause **fatal injury**!',
    ],
    sections: [
      {
        heading: 'Why Hydraulic Oil Beats Air in Car Brakes',
        paragraphs: [
          'Liquids are **nearly incompressible**: stepping on the brake pedal sends firm instant force straight to all four wheels! Gases (air) squash springy like cushions—which is why trapped air bubbles inside brake lines make pedals feel dangerously **spongy**.',
        ],
      },
      {
        heading: 'Pneumatics in Factories & Clinics',
        paragraphs: [
          'Because clean air exhausts harmlessly back into the room (zero messy oil drips!), **pneumatics** dominate food factories, dentist drills, tyre inflation bays, and automatic closing bus doors!',
        ],
      },
    ],
    typesList: [
      { name: 'Hydraulic Machines', description: 'Car jacks, excavators, disc brakes, forklift lifts.' },
      { name: 'Pneumatic Machines', description: 'Impact tyre wrenches, spray guns, pneumatic doors, bicycle pumps.' },
    ],
    characteristics: [
      'Hydraulic cylinders move smoothly and hold giant static tons rock-steady.',
      'Pneumatic cylinders snap super fast and cleanly with zero oil mess.',
    ],
    advantages: [
      'Tiny flexible hoses route tremendous power smoothly around tight engine corners.',
    ],
    disadvantages: [
      'Tiny pinhole hydraulic leaks lose pressure rapidly and create slippery hazards.',
    ],
    table: {
      title: 'Hydraulic vs Pneumatic Comparison',
      headers: ['Feature', 'Hydraulics', 'Pneumatics'],
      rows: [
        ['Working Fluid', 'Oil / Brake fluid (Liquid)', 'Compressed Air (Gas)'],
        ['Compressibility', 'Nearly incompressible (solid feel)', 'Compressible (springy cushion)'],
        ['Force Capacity', 'Giant heavy loads (tons)', 'Light–medium fast motion'],
        ['Cleanliness', 'Messy if hoses leak', 'Ultra-clean (exhausts air)'],
      ],
    },
    diagram: {
      title: 'Hydraulic Force Multiplier (Pascal’s Lift)',
      ascii:
        '     Small Force F₁             HUGE Lift Force F₂!\n' +
        '          ↓  (A₁)                   ▲  (A₂ = 10 × A₁)\n' +
        '         ┌─┐                     ┌─────┐\n' +
        '         │ │════════Oil══════════│     │  (Equal Pressure P!)\n' +
        '         └─┘                     └─────┘',
      description: 'Equal fluid pressure multiplies lifting force in direct proportion to piston area.',
    },
    workedExamples: [
      {
        problem: 'A mechanic pushes a small hydraulic jack piston (area A₁ = 2 cm²) with force F₁ = 50 N. How much heavy lifting force F₂ pushes upward on the wide car piston (area A₂ = 40 cm²)?',
        steps: [
          'Pressure P = F₁ ÷ A₁ = 50 ÷ 2 = 25 N/cm².',
          'F₂ = P × A₂ = 25 × 40 = 1,000 N (lifts ~100 kg easily!).',
        ],
        answer: '1,000 N lifting force (20× multiplication!).',
      },
    ],
    keyPoints: [
      'Hydraulics use incompressible oil for massive force; pneumatics use compressed air for fast clean action.',
      'Pascal’s Principle: P = F₁/A₁ = F₂/A₂ multiplies hand force across larger pistons.',
      'Never aim high-pressure air nozzles at people’s faces, ears, or bare skin.',
    ],
    topicSummary: 'Pascal’s Principle transforms gentle pushes into effortless heavy lifts in car brakes, jacks, excavators, and clean air tools.',
    practiceQuestions: [
      { question: 'Which working fluid powers **hydraulic** car jacks and excavators?', options: ['Compressed air', 'Incompressible hydraulic oil', 'Steam', 'Dry sand'], answer: 'Incompressible hydraulic oil', explanation: 'Oil resists squeezing for solid steady lifting.' },
      { question: 'Which clean **pneumatic** medium powers tyre air guns, spray painters, and dentist drills?', options: ['Engine oil', 'Compressed air', 'Brake fluid', 'Acid'], answer: 'Compressed air', explanation: 'Exhausts cleanly without messy drips.' },
      { question: 'According to Pascal’s Principle, pushing a small piston with 20 N (area 1 cm²) produces what force on a 25 cm² lifting piston?', options: ['20 N', '45 N', '500 N', '2,500 N'], answer: '500 N', explanation: '20 × (25 ÷ 1) = 500 N.' },
      { question: 'Why do car brakes feel dangerously spongy if tiny air bubbles sneak into hydraulic fluid lines?', options: ['Air rusts tyres', 'Unlike brake oil, trapped air compresses springily under foot pressure', 'Makes oil freeze', 'Adds speed'], answer: 'Unlike brake oil, trapped air compresses springily under foot pressure', explanation: 'Mechanic must bleed air bubbles out.' },
      { question: 'Which workshop safety rule applies strictly to compressed-air blow nozzles?', options: ['Clean eyes with air blast', 'NEVER point high-pressure air nozzles at skin, ears, or classmates', 'Aim at ears for fun', 'Tape valve open'], answer: 'NEVER point high-pressure air nozzles at skin, ears, or classmates', explanation: 'Can cause ruptured eardrums or fatal air embolisms.' },
      { question: 'Why do food-packaging factories love **pneumatic** cylinders over oily hydraulic ones?', options: ['Heavier steel', 'Fast clean motion with zero toxic oil leak contamination on food', 'Lifts mountains', 'Runs without air'], answer: 'Fast clean motion with zero toxic oil leak contamination on food', explanation: 'Safe hygiene around drinks and snacks.' },
    ],
  },
  {
    id: 'ng-basic-tech-t3-s8',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'Third Term',
    order: 24,
    title: 'Preventive Maintenance of Machines',
    summary: 'Daily/weekly/monthly care schedules, lubrication (oils & greases), cleaning dust/rust, tightening loose fasteners, logbooks, and BECE Basic Tech review.',
    readMinutes: 10,
    introduction:
      'Why do some Nigerian generators, sewing machines, and cars run cleanly for **15+ years** while identical ones die in 2 years? One habit: **disciplined preventive maintenance**—small cheap care done on schedule before tiny wear becomes catastrophic failure!',
    definitions: [
      { term: 'Preventive Maintenance', meaning: 'Scheduled routine cleaning, oiling, tightening, and tune-ups preventing breakdowns BEFORE they happen.' },
      { term: 'Corrective Maintenance', meaning: 'Repairing or replacing a broken machine AFTER failure has already stopped work.' },
      { term: 'Predictive Maintenance', meaning: 'Using heat, noise, or vibration checks to catch worn bearings early just before snapping.' },
      { term: 'Lubrication (Oil & Grease)', meaning: 'Thin slippery film separating rubbing metal parts to slash **friction, heat, and wear**!' },
      { term: 'Maintenance Logbook', meaning: 'Simple dated record logging oil changes, filter swaps, belt tensions, and next service due.' },
      { term: 'Rust Control', meaning: 'Keeping steel dry, wiped oily, painted, or galvanized against humid tropical corrosion.' },
    ],
    formulas: [
      { label: 'Core Maintenance Economics', expression: 'Small Scheduled Oil/Filter Care (₦₦)  <<  Full Engine/Motor Breakdown Overhaul (₦₦₦₦₦)!', notes: 'Wait until a fan squeaks or oil turns pitch-black sludge and repair costs jump tenfold!' },
    ],
    notes: [
      'Always **unplug power cords or disconnect battery negative cables** BEFORE opening guards to grease chains, vacuum dust, or tighten nuts!',
    ],
    sections: [
      {
        heading: 'Three-Tier Workshop Care Rhythm',
        paragraphs: [
          '1) **Daily (After Use)**: brush sawdust/filings off, wipe light oil on raw steel, coil cords neatly. 2) **Weekly/Monthly**: inspect loose bolts, belt wear, and grease bearings. 3) **Annual**: deep overhaul, electrical insulation check, repaint rusty guards.',
        ],
      },
      {
        heading: 'Choosing Oil vs Grease',
        paragraphs: [
          'Use **liquid oil** for high-speed enclosed engines, gearboxes, and sewing machines where flow cools parts too. Use **thick sticky grease** on slow heavy wheel bearings, hinges, and open ball joints where oil drips straight off!',
        ],
      },
    ],
    typesList: [
      { name: 'Cleaning & Dust Removal', description: 'Keeps cooling fins open so motors never overheat.' },
      { name: 'Lubrication', description: 'Slashes metal-on-metal friction, squeaks, and heat.' },
      { name: 'Inspection & Tightening', description: 'Stops loose vibrating bolts shearing clean off.' },
    ],
    characteristics: [
      'Keep maintenance logs honest with exact dates, hour readings, and spare part specs.',
      'Dispose used black engine oil safely to recyclers—never pour into gutters or farmland!',
    ],
    advantages: [
      'Dramatically extends machine lifespan, keeps energy bills lower, and protects operator safety.',
    ],
    disadvantages: [
      'Ignoring strange knocking sounds or burnt smells guarantees costly sudden shutdowns.',
    ],
    table: {
      title: 'Oil vs Grease Lubrication Guide',
      headers: ['Lubricant', 'Best Use', 'Example'],
      rows: [
        ['Light Machine Oil', 'Fast enclosed parts & precision tools', 'Sewing machine, hinges, hand plane'],
        ['Engine Oil (SAE)', 'Hot fast pistons & cooling', 'Generator, motorcycle, car'],
        ['Thick Grease', 'Slow heavy pressure / open joints', 'Wheel bearings, gate rollers, jacks'],
      ],
    },
    diagram: {
      title: 'Preventive Maintenance Cycle',
      ascii:
        '   Clean ─► Inspect ─► Lubricate ─► Tighten ─► Log Date\n' +
        '     ▲                                            │\n' +
        '     └──────────── Scheduled Repeat ◄─────────────┘',
      description: 'Consistent small checks keep tools accurate, quiet, and safe for decades.',
    },
    workedExamples: [
      {
        problem: 'A school workshop generator needs fresh engine oil every 100 running hours. If it runs 4 hours per day, 5 days a week, after how many weeks is the next oil change due?',
        steps: [
          'Weekly hours = 4 × 5 = 20 hours/week.',
          'Weeks until change = 100 ÷ 20 = 5 weeks.',
        ],
        answer: 'Every 5 weeks (mark date clearly inside the maintenance logbook!).',
      },
    ],
    keyPoints: [
      'Preventive care (clean, inspect, oil, tighten) costs a fraction of breakdown repairs.',
      'Oil suits fast enclosed engines; thick grease stays put on slow heavy bearings.',
      'Always disconnect power before cleaning or servicing any machine.',
    ],
    topicSummary: 'Scheduled cleaning, right lubrication, fastener checks, and honest logbooks extend machine life safely and economically.',
    practiceQuestions: [
      { question: 'What is the main benefit of applying oil or grease between rubbing metal machine parts?', options: ['Makes metal rust', 'Reduces friction, heat, noise, and wear', 'Adds weight', 'Hardens bolts'], answer: 'Reduces friction, heat, noise, and wear', explanation: 'Thin slippery film prevents direct metal-to-metal grinding.' },
      { question: 'Which lubricant stays put BEST inside slow heavy car wheel bearings and gate rollers?', options: ['Water', 'Thick grease', 'Petrol', 'Cooking juice'], answer: 'Thick grease', explanation: 'Refuses to drip away under pressure.' },
      { question: 'A school generator needs oil changed every 120 hours and runs 3 hours/day for 5 days/week (15 hrs/wk). Service interval in weeks:', options: ['4 weeks', '6 weeks', '8 weeks', '12 weeks'], answer: '8 weeks', explanation: '120 ÷ 15 = 8 weeks.' },
      { question: 'Which safety action is mandatory BEFORE opening a guard to oil a spinning chain drive?', options: ['Speed motor up', 'Unplug / isolate power completely and wait for full stop', 'Wear loose scarf', 'Splash water'], answer: 'Unplug / isolate power completely and wait for full stop', explanation: 'Prevents catastrophic entanglement injuries.' },
      { question: 'Replacing a broken snapped fan belt AFTER the generator overheats and stops is called:', options: ['Preventive maintenance', 'Corrective maintenance', 'Predictive maintenance', 'Lubrication'], answer: 'Corrective maintenance', explanation: 'Reactive fix after breakdown occurs.' },
      { question: 'How should dirty black used engine oil drained during servicing be handled?', options: ['Pour straight into street gutters', 'Dump over vegetable garden', 'Collect safely in sealed drums for licensed oil recyclers', 'Burn in classroom'], answer: 'Collect safely in sealed drums for licensed oil recyclers', explanation: 'Protects soil, streams, and drinking boreholes.' },
    ],
  },
];
