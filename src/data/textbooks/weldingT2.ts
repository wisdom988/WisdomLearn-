import type {ExtraSubjectTopic} from '../../types';

export const WELDING_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-welding-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'Second Term',
    order: 9,
    title: 'Arc vs Oxy-Acetylene Gas Welding',
    summary: 'Comparing heat sources, portability, thickness range, distortion, cost, and workshop selection between electric arc and oxy-acetylene.',
    readMinutes: 11,
    introduction:
      'Every fabrication shop balances electric arc welders against oxy-acetylene gas sets. Knowing which heat source matches sheet thickness, power availability, and brazing repairs saves money and avoids ruined warped parts.',
    definitions: [
      { term: 'Electric Arc Welding (SMAW)', meaning: 'High-concentration electrical plasma (~5,000 °C) melting thick steel fast with minimal wide heat spread.' },
      { term: 'Oxy-Acetylene Gas Welding', meaning: 'Chemical combustion flame (~3,100 °C) burning acetylene in pure oxygen; slower gentler heat great for brazing and thin sheet.' },
      { term: 'Heat Concentration', meaning: 'Arc focuses intense narrow heat giving small HAZ; gas heats a broad soft zone warping thin flat panels unless managed carefully.' },
      { term: 'Brazing / Bronze Welding', meaning: 'Joining metals below base melting point using brass/bronze filler rod and flux—oxy-acetylene excels here!' },
      { term: 'Off-Grid Portability', meaning: 'Gas cylinders work completely without electricity or generators, ideal for remote farms or site cuts.' },
      { term: 'Cylinder Chain Security', meaning: 'Locking oxygen and acetylene bottles strictly upright in a sturdy chained trolley to stop explosive valve shears.' },
    ],
    formulas: [
      { label: 'Flame vs. Arc Peak Temperature', expression: 'Oxy-Acetylene ≈ 3,100 °C  |  Electric Arc ≈ 5,000–6,000 °C', notes: 'Higher arc temperature melts thick structural plates dramatically faster with lower warping!' },
    ],
    notes: [
      'NEVER grease or oil oxygen cylinder valves or gauges! Pure compressed oxygen ignites oil/grease spontaneously with violent explosion!',
    ],
    sections: [
      {
        heading: 'When Arc Wins vs. When Gas Wins',
        paragraphs: [
          'Electric arc welding dominates gates, trusses, pipelines, frames, and steel >3 mm thick—cheaper consumables, faster travel, stronger penetration, and far less wide distortion. Oxy-acetylene wins for brazing copper AC pipes, loosening seized rusted bolts, flame-straightening bent plates, thick plate demolition cutting, and off-grid repairs.',
        ],
      },
      {
        heading: 'Safe Gas Equipment Essentials',
        paragraphs: [
          'Always mount flashback arrestors on BOTH regulator outlets and torches. Remember hose threads: Oxygen = Right-Hand thread (blue/green/black hose); Acetylene/Fuel = Left-Hand notched thread (red/maroon hose) so hoses can never be accidentally swapped!',
        ],
      },
    ],
    typesList: [
      { name: 'Electric Arc (SMAW)', description: 'Fast structural steel fabrication & outdoor windy site welds.' },
      { name: 'Oxy-Acetylene Welding', description: 'Copper brazing, heating/bending, delicate auto exhaust patches.' },
      { name: 'Oxy-Fuel Flame Cutting', description: 'Effortlessly cuts thick 50–100 mm carbon steel scrap.' },
    ],
    characteristics: [
      'Acetylene cylinders sit filled with porous mass + acetone—NEVER lay them flat while using!',
      'Oxygen handles right-hand threads; fuel gas uses left-hand notched brass nuts.',
    ],
    advantages: [
      'Owning both processes gives any Nigerian metal shop complete fabrication, cutting, and repair versatility.',
    ],
    disadvantages: [
      'Acetylene is unstable above 15 psi (1 bar) gauge—never exceed safe regulator working pressure!',
    ],
    table: {
      title: 'Arc Welding vs. Oxy-Acetylene Gas Welding',
      headers: ['Feature', 'Electric Arc (SMAW)', 'Oxy-Acetylene Gas'],
      rows: [
        ['Heat Source Temp', '~5,000–6,000 °C', '~3,100 °C'],
        ['Speed on 6 mm Steel', 'Very fast', 'Slow'],
        ['Needs Electricity?', 'Yes (grid / generator)', 'NO (cylinders only)'],
        ['Brazing / Copper Pipe', 'Poor', 'Excellent'],
        ['Warping / HAZ Width', 'Narrow / moderate', 'Wide heat spread'],
      ],
    },
    diagram: {
      title: 'Gas Hose Colour & Thread Safety Rule',
      ascii:
        '  [O₂ Cylinder]   ──(Right-Hand Nut / Blue-Black)──► [Flashback] ──► [Torch]\n' +
        '  [C₂H₂ Acetylene]──(Left-Hand NOTCHED / Red Hose)──► [Flashback] ──► [Torch]',
      description: 'Opposite threads and flashback arrestors prevent explosive gas mix-ups inside hoses.',
    },
    workedExamples: [
      {
        problem: 'A mechanic must braze a cracked brass radiator pipe on a remote farm with NO electricity. Which setup should he bring?',
        steps: [
          'Electric arc welding needs mains/generator power and destroys thin brass.',
          'Oxy-acetylene gas works off-grid with gentle controllable heat ideal for silver/brass brazing.',
        ],
        answer: 'Portable oxy-acetylene gas set (with chained cylinders, flashback arrestors, and Shade 5 goggles).',
      },
    ],
    keyPoints: [
      'NEVER oil or grease oxygen cylinder valves, regulators, or threads.',
      'Acetylene = Red hose, LEFT-hand notched nut, max ~15 psi (1 bar) working pressure.',
      'Use flashback arrestors on every oxy-fuel rig and keep cylinders chained upright.',
    ],
    topicSummary: 'Electric arc leads fast structural fabrication while oxy-acetylene excels at brazing, heating, cutting, and off-grid work.',
    practiceQuestions: [
      { question: 'Why must oil or grease NEVER touch oxygen cylinder valves or fittings?', options: ['Slows gas flow', 'Pure oxygen reacts explosively with petroleum oil/grease', 'Stains brass', 'Freezes hoses'], answer: 'Pure oxygen reacts explosively with petroleum oil/grease', explanation: 'Causes instant catastrophic ignition.' },
      { question: 'Which hose thread type identifies combustible acetylene fuel gas fittings?', options: ['Right-hand plain nut', 'Left-hand notched nut', 'Plastic clip', 'Smooth bayonet'], answer: 'Left-hand notched nut', explanation: 'Stops accidental swapping with oxygen lines.' },
      { question: 'Why is electric arc generally faster than oxy-acetylene on 8 mm structural mild steel?', options: ['Arc flame is ~5,000+ °C giving far tighter heat focus and penetration', 'Arc uses less metal', 'Gas cools steel', 'Arc needs no gloves'], answer: 'Arc flame is ~5,000+ °C giving far tighter heat focus and penetration', explanation: 'Faster melt speed cuts distortion dramatically.' },
      { question: 'Which safety device stops a torch flame from racing backward inside gas hoses to explode cylinders?', options: ['Steel ruler', 'Flashback arrestor', 'Soapstone', 'Choke valve'], answer: 'Flashback arrestor', explanation: 'Mandatory at both regulator and torch ends.' },
      { question: 'What is the safe maximum gauge pressure for acetylene gas working lines?', options: ['15 psi (~1 bar)', '60 psi', '150 psi', '300 psi'], answer: '15 psi (~1 bar)', explanation: 'Free acetylene becomes explosively unstable above 15 psi.' },
      { question: 'Why must acetylene cylinders always be stored and used UPRIGHT?', options: ['Easier to roll', 'Laying flat lets liquid acetone leak out into regulators and hoses', 'Saves floor space', 'Keeps gas cooler'], answer: 'Laying flat lets liquid acetone leak out into regulators and hoses', explanation: 'Keep chained upright at all times.' },
    ],
  },
  {
    id: 'sss-welding-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'Second Term',
    order: 10,
    title: 'MMAW (Stick) Electrode Selection',
    summary: 'Decoding AWS E6010, E6011, E6013, E7018 codes; diameter-to-amperage sizing; damp low-hydrogen rod baking ovens; and drag vs whip technique.',
    readMinutes: 13,
    introduction:
      'Picking the wrong welding rod causes brittle cracks or endless slag sticking. Four simple digits—like E6013 or E7018—tell you tensile strength, usable positions, coating chemistry, and ideal polarity immediately.',
    definitions: [
      { term: 'E6013 (Rutile Rod)', meaning: 'Easy-striking all-position mild-steel rod popular for gates, thin pipes, and beginner sheet fabrication (AC/DC).' },
      { term: 'E7018 (Low-Hydrogen)', meaning: 'High-strength (70 ksi) structural/bridge/pressure-vessel electrode giving tough crack-free welds (keep bone DRY!).' },
      { term: 'E6010 / E6011 (Cellulosic)', meaning: 'Deep-digging penetrating rod blasting right through light rust/paint for root pipeline passes.' },
      { term: 'Tensile Strength Digits', meaning: 'First two digits (e.g., "60" = 60,000 psi; "70" = 70,000 psi) indicating minimum weld metal strength.' },
      { term: 'Position Digit (3rd)', meaning: '"1" = ALL positions (Flat/Hor/Vert/OH); "2" = Flat & Horizontal fillet ONLY.' },
      { term: 'Rod Oven / Quiver', meaning: 'Heated dry storage box keeping low-hydrogen E7018 moisture-free to prevent deadly hydrogen cracking.' },
    ],
    formulas: [
      { label: 'Quick Mild Steel Amperage Rule', expression: 'Amps ≈ 30–40 × Electrode Diameter (mm)', notes: 'Example: 2.5 mm rod ≈ 75–100 A | 3.2 mm rod ≈ 100–130 A | 4.0 mm rod ≈ 140–170 A.' },
    ],
    notes: [
      'Low-hydrogen E7018 absorbs humid Nigerian air like a sponge! Once opened, keep unused rods inside a sealed heated rod oven (~120 °C) or dry airtight tube!',
    ],
    sections: [
      {
        heading: 'Decoding the Four-Digit AWS Code',
        paragraphs: [
          'Take E7018: E = Electrode (arc). 70 = 70,000 psi minimum tensile strength. 1 = All welding positions. 8 = Low-hydrogen iron-powder flux coating (DCEP or special AC). Easy to read on ANY box in the world!',
        ],
      },
      {
        heading: 'Matching Rod Diameter to Plate Thickness',
        paragraphs: [
          'Never exceed plate thickness with rod diameter! Thin 1.5–2 mm square pipe uses 1.6 mm or 2.0 mm rods (40–65 A) to avoid blowing holes. General 3–6 mm frames love 2.5 mm or 3.2 mm rods. Heavy 10 mm+ girders use 3.2 mm root + 4.0 mm fill passes.',
        ],
      },
    ],
    typesList: [
      { name: 'E6013 (2.5 / 3.2 mm)', description: 'Everyday burglar-proof gates, grilles, doors, general fabrication.' },
      { name: 'E7018 (3.2 / 4.0 mm)', description: 'Structural steel columns, lifting lugs, cranes, thick load joints.' },
      { name: 'E6010 / E6011', description: 'Deep root penetration on dirty field steel & cross-country pipelines.' },
    ],
    characteristics: [
      'E6013 runs with smooth light drag angle (~15° backhand) and peels slag effortlessly.',
      'Re-striking E7018 requires snapping off the delicate glass-like flux tip cleanly first.',
    ],
    advantages: [
      'Stick rods need zero bulky shielding-gas cylinders—work outdoors even in windy Harmattan!',
    ],
    disadvantages: [
      'Damp stored electrodes cause wild spatter, gas pores, and delayed hydrogen cracking.',
    ],
    table: {
      title: 'Common Stick Electrode Quick Reference',
      headers: ['AWS Code', 'Strength (psi)', 'Positions', 'Best Application'],
      rows: [
        ['E6010', '60,000', 'All (1)', 'Pipeline roots, rusty outdoor steel (DC+)'],
        ['E6013', '60,000', 'All (1)', 'Light frames, gates, thin pipes (AC/DC)'],
        ['E7018', '70,000', 'All (1)', 'Heavy structural steel, bridges (keep dry!)'],
        ['E7024', '70,000', 'Flat/Hor (2)', 'Ultra-fast flat bench fillets (iron powder)'],
      ],
    },
    diagram: {
      title: 'Decoding Electrode E – 70 – 1 – 8',
      ascii:
        '    E     70     1     8\n' +
        '    │     │      │     └──► Flux Type (Low-H₂ iron powder)\n' +
        '    │     │      └────────► Position (1 = ALL, 2 = Flat/Hor)\n' +
        '    │     └───────────────► Min. Tensile Strength (70 ksi)\n' +
        '    └─────────────────────► Electric Arc Electrode',
      description: 'Every stamped code reveals strength, positions, and coating chemistry instantly.',
    },
    workedExamples: [
      {
        problem: 'Estimate a starting amperage range for welding 5 mm mild steel plate with a 3.2 mm E6013 electrode.',
        steps: [
          'Rule of thumb: 30 to 40 A per mm of core diameter.',
          'Lower end: 30 × 3.2 = 96 A.',
          'Upper end: 40 × 3.2 = 128 A.',
          'Start right around 105–115 A on scrap steel and fine-tune by sound and puddle flatness.',
        ],
        answer: 'Approx. 96–128 A (ideal start ~110 A).',
      },
    ],
    keyPoints: [
      'First two digits = tensile strength (ksi); 3rd digit 1 = All positions, 2 = Flat/Hor.',
      'Quick amp rule: ~30–40 × rod diameter in mm.',
      'Store low-hydrogen E7018 rods completely dry inside heated ovens or sealed tubes.',
    ],
    topicSummary: 'Reading AWS electrode codes, matching diameter to thickness, and keeping rods dry guarantees strong clean stick welds.',
    practiceQuestions: [
      { question: 'In AWS electrode code E7018, what does the "70" represent?', options: ['70 amps', '70,000 psi minimum tensile strength', '70° tilt angle', '70 mm length'], answer: '70,000 psi minimum tensile strength', explanation: 'First two digits state strength in thousands of psi.' },
      { question: 'What does the 3rd digit "2" mean in electrode code E7024?', options: ['Overhead only', 'Flat and Horizontal fillet positions ONLY', 'Vertical only', 'Underwater only'], answer: 'Flat and Horizontal fillet positions ONLY', explanation: '1 = All positions; 2 = Flat/Horizontal.' },
      { question: 'Approximate starting amperage for a 2.5 mm E6013 electrode (using 30–40 A/mm) is:', options: ['25–35 A', '75–100 A', '180–220 A', '300 A'], answer: '75–100 A', explanation: '30×2.5=75 A; 40×2.5=100 A.' },
      { question: 'Why must low-hydrogen E7018 rods be kept strictly dry inside heated storage ovens?', options: ['Wet rods are too heavy', 'Moisture injects hydrogen gas causing porosity and delayed brittle cracking', 'Paint washes off', 'Lowers voltage'], answer: 'Moisture injects hydrogen gas causing porosity and delayed brittle cracking', explanation: 'Critical for high-strength structural welds.' },
      { question: 'Which electrode is MOST popular for everyday Nigerian gates, grilles, and thin frames?', options: ['E6013', 'Cast nickel', 'Bare copper wire', 'Aluminium rod'], answer: 'E6013', explanation: 'Easy re-striking, smooth slag peel, runs on AC & DC.' },
      { question: 'Which rod excels at deep root penetration through slight rust on pipelines?', options: ['E6010', 'E7024', 'Pure tin solder', 'Graphite stick'], answer: 'E6010', explanation: 'Cellulosic flux digs fiercely into the root gap.' },
    ],
  },
  {
    id: 'sss-welding-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'Second Term',
    order: 11,
    title: 'Oxy-Acetylene Gas Welding & Flames',
    summary: 'Lighting/shutdown sequence, Neutral vs Carburizing vs Oxidizing flames, filler rods, leftward vs rightward technique, and leak checking.',
    readMinutes: 12,
    introduction:
      'Flame chemistry transforms a gas weld instantly! A crisp Neutral flame yields clean strong mild-steel welds, while an accidental excess-oxygen flame burns steel weak and bubbly.',
    definitions: [
      { term: 'Neutral Flame (~1:1 O₂:C₂H₂)', meaning: 'Balanced flame with a crisp rounded bright white inner cone—standard for mild steel, stainless, and copper!' },
      { term: 'Carburizing (Reducing) Flame', meaning: 'Excess acetylene showing a long glowing whitish "feather" past the inner cone; adds carbon (hardfacing, aluminium).' },
      { term: 'Oxidizing Flame', meaning: 'Excess oxygen with a short sharp hissing pointed cone; burns mild steel porous/brittle (used mainly for brass brazing!).' },
      { term: 'Friction Spark Lighter', meaning: 'Safe flint igniter—NEVER use disposable plastic butane lighters or matches near gas torches!' },
      { term: 'Soap-Bubble Leak Test', meaning: 'Brushing mild soapy water onto regulator joints and valves to detect leaks safely—NEVER use an open flame!' },
      { term: 'Cracking Cylinder Valve', meaning: 'Opening & closing a bare cylinder valve momentarily (pointed clear!) before attaching gauges to blow dust grit out.' },
    ],
    formulas: [
      { label: 'Flame Adjustment Visual Key', expression: 'Start Rich Acetylene → Slowly Add Oxygen Until Feather Just Vanishes = NEUTRAL!', notes: 'Always light acetylene FIRST, turn off ACETYLENE FIRST when shutting down!' },
    ],
    notes: [
      'Always purge hoses briefly, use a flint spark lighter (never matches), and close cylinder valves + bleed hoses dry at the end of every shift!',
    ],
    sections: [
      {
        heading: 'Safe Lighting & Shutdown Sequence',
        paragraphs: [
          'Open cylinder valves slowly (acetylene ½ turn only so it shuts fast in emergency!). Light slight acetylene with spark lighter until black soot stops flying. Open torch oxygen gently until inner feather collapses neatly into a rounded bright inner cone (Neutral). To shut down: close ACETYLENE valve first (stops soot/popping), then oxygen, then close main bottles and bleed hose pressure.',
        ],
      },
      {
        heading: 'Leftward (Forehand) vs. Rightward (Backhand)',
        paragraphs: [
          'Leftward welding (right-to-left for right-handers) points the flame forward preheating thin plates (<3 mm) smoothly. Rightward welding pushes flame backward onto the completed bead, shielding thicker plates (>5 mm) slowly for sound deep penetration.',
        ],
      },
    ],
    typesList: [
      { name: 'Neutral Flame', description: 'Crisp single inner cone (~3,100 °C) — 90% of steel jobs.' },
      { name: 'Carburizing Flame', description: '3-zone flame with acetylene feather — hardfacing & lead.' },
      { name: 'Oxidizing Flame', description: 'Loud fierce tiny cone — brass welding/brazing only.' },
    ],
    characteristics: [
      'A neutral flame burns quietly without harsh roaring or floating black soot flakes.',
      'Dip filler rod smoothly into the molten puddle edge—never drip molten drops mid-air!',
    ],
    advantages: [
      'Visual cone shapes act as an instant built-in gas ratio meter.',
    ],
    disadvantages: [
      'Improper flame ratio ruins steel weld strength quietly inside clean-looking beads.',
    ],
    table: {
      title: 'The Three Oxy-Acetylene Flames',
      headers: ['Flame Type', 'Gas Balance', 'Inner Cone Look', 'Typical Use'],
      rows: [
        ['Neutral', 'Equal O₂ & C₂H₂', 'Crisp rounded bright white cone', 'Mild steel, stainless, copper'],
        ['Carburizing', 'Excess Acetylene', 'Glowing pale feather tip', 'Hardfacing, some nickel/Al'],
        ['Oxidizing', 'Excess Oxygen', 'Short sharp roaring blue cone', 'Brass/bronze brazing'],
      ],
    },
    diagram: {
      title: 'Visual Profiles of Oxy-Acetylene Flames',
      ascii:
        '  NEUTRAL:      [Tip]==> (Rounded Cone)  (Outer Envelope) -> Mild Steel!\n' +
        '  CARBURIZING:  [Tip]==> (Cone)(Feather~~)                 -> Hardfacing\n' +
        '  OXIDIZING:    [Tip]==> (Short Sharp Cone!) HISS!         -> Brass ONLY',
      description: 'Fine-tuning oxygen until the white feather disappears locks in a clean neutral flame.',
    },
    workedExamples: [
      {
        problem: 'A student lights an oxy-acetylene torch and sees thick black smoke flakes floating across the workshop before adjusting oxygen. Why, and what fixes it?',
        steps: [
          'Pure unmixed acetylene lacks enough oxygen to burn carbon cleanly, releasing soot.',
          'Open the acetylene valve slightly further just until soot fades away from the tip, then crack open the torch oxygen valve gradually until the white feather shrinks exactly onto a crisp neutral inner cone.',
        ],
        answer: 'Insufficient gas flow/oxygen; advance acetylene slightly until soot stops, then add oxygen to reach a neutral flame.',
      },
    ],
    keyPoints: [
      'Light with a flint spark lighter—never matches or plastic lighters.',
      'Leak-test fittings with soapy water ONLY—never an open flame.',
      'Neutral flame suits mild steel; oxidizing weakens steel with brittle bubbles.',
    ],
    topicSummary: 'Clean lighting habits, soap leak checks, and balanced neutral flames keep gas welding safe and metallurgically sound.',
    practiceQuestions: [
      { question: 'Which oxy-acetylene flame has a single crisp rounded white inner cone and is standard for mild steel?', options: ['Oxidizing flame', 'Neutral flame', 'Carburizing flame', 'Sooty yellow flame'], answer: 'Neutral flame', explanation: 'Balanced ~1:1 ratio neither burns nor carburizes steel.' },
      { question: 'What is the ONLY safe tool for checking suspected gas leaks on torch hoses and regulator nuts?', options: ['Lit matchstick', 'Soap-and-water solution (bubbles)', 'Lighter flame', 'Hot electrode'], answer: 'Soap-and-water solution (bubbles)', explanation: 'Open flames detonate escaped gas instantly.' },
      { question: 'Why is an acetylene cylinder valve opened only about half a turn during use?', options: ['Slows heating', 'Allows instant emergency shut-off in a flashback crisis', 'Saves brass threads', 'Lowers flame temp'], answer: 'Allows instant emergency shut-off in a flashback crisis', explanation: 'Never wind acetylene wide open like oxygen.' },
      { question: 'Which visual clue shows a CARBURIZING (excess acetylene) flame?', options: ['Short roaring blue cone', 'Extra pale whitish feather extending past the inner cone', 'No flame at all', 'Green sparks'], answer: 'Extra pale whitish feather extending past the inner cone', explanation: 'Excess unburned carbon glows briefly in the feather.' },
      { question: 'Which igniter should ALWAYS be used to light an oxy-acetylene torch?', options: ['Friction flint spark lighter', 'Plastic pocket butane lighter', 'Wooden matchstick', 'Hot cigarette'], answer: 'Friction flint spark lighter', explanation: 'Keeps fingers safe clear of ignition flash.' },
      { question: 'What happens if mild steel is accidentally welded using a strong OXIDIZING flame?', options: ['Ultra-strong ductile joint', 'Steel burns weak, foaming, and brittle from trapped oxides', 'Turns into stainless', 'Zero effect'], answer: 'Steel burns weak, foaming, and brittle from trapped oxides', explanation: 'Oxidizing flames suit brass brazing—not steel welding.' },
    ],
  },
  {
    id: 'sss-welding-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'Second Term',
    order: 12,
    title: 'TIG & MIG Welding Overview',
    summary: 'Semi-automatic MIG/MAG wire-feed systems vs precision TIG (non-consumable tungsten) welding, shielding gases (CO₂/Argon), and trade applications.',
    readMinutes: 12,
    introduction:
      'Modern car factories, food-grade stainless dairies, and aluminium boat builders rely heavily on MIG and TIG welding. Replacing flux-coated rods with continuous gas shields produces spotless zero-slag welds at remarkable speed or surgical precision.',
    definitions: [
      { term: 'MIG / MAG (GMAW)', meaning: 'Gas Metal Arc Welding feeding a continuous solid wire spool automatically through a gun bathed in shielding gas.' },
      { term: 'TIG (GTAW)', meaning: 'Gas Tungsten Arc Welding striking a precision arc off a non-consumable tungsten tip while hand-feeding bare filler rod inside pure argon.' },
      { term: 'MIG vs. MAG Gas', meaning: 'MIG uses INERT gas (Argon/Helium for aluminium); MAG uses ACTIVE gas mix (Argon+CO₂ or 100% CO₂ for mild steel).' },
      { term: 'Flux-Core (FCAW)', meaning: 'Hollow wire spool packed with flux core—runs smoothly outdoors in wind WITHOUT gas bottles!' },
      { term: 'Tungsten Electrode', meaning: 'Ultra-high-melting (~3,422 °C) pointed needle conducting TIG arc without melting into the weld puddle.' },
      { term: 'Draft Shielding Rule', meaning: 'Block fan gusts and open garage wind during gas MIG/TIG—wind blows shield gas away causing Swiss-cheese porosity!' },
    ],
    formulas: [
      { label: 'Core Difference Rule', expression: 'SMAW = Stick Flux | MIG = Auto Wire + Gas | TIG = Manual Rod + Tungsten + Argon', notes: 'Speed ranks: MIG (fastest) > SMAW > TIG (slowest, highest visual precision).' },
    ],
    notes: [
      'Always grind MIG/TIG base steel shiny bright—gas shielding CANNOT tolerate heavy paint, thick mill scale, or oil like stick E6010 does!',
    ],
    sections: [
      {
        heading: 'Choosing Between Stick, MIG, and TIG',
        paragraphs: [
          'Use Stick (SMAW) on windy outdoor construction sites and rusty heavy steel. Use MIG/MAG inside enclosed workshops for fast clean car-body panels, furniture frames, and production runs (zero slag chipping!). Use TIG for ultra-clean thin stainless milk tanks, aircraft aluminium, bicycle frames, and sanitary pipework.',
        ],
      },
      {
        heading: 'TIG Tungsten Contamination Habit',
        paragraphs: [
          'Never dip the red-hot sharpened tungsten tip into the molten steel pool or touch it with filler rod—metal sticks instantly and sends the arc flaring wild. Re-grind a clean lengthwise cone before resuming.',
        ],
      },
    ],
    typesList: [
      { name: 'MIG / MAG (GMAW)', description: 'Point-and-pull fast wire feed; minimal cleanup; thin-to-thick.' },
      { name: 'TIG (GTAW)', description: 'Surgical control, zero spatter, best for stainless & aluminium.' },
      { name: 'Flux-Core Wire (FCAW-S)', description: 'Self-shielded gasless wire ideal for breezy Nigerian rooftops.' },
    ],
    characteristics: [
      'Pure Argon shields aluminium & titanium; 75% Ar / 25% CO₂ ("C25") gives smooth crisp mild-steel MIG.',
      'Zero slag means multi-pass MIG and TIG run faster with fewer trapped inclusions.',
    ],
    advantages: [
      'Showroom spatter-free aesthetics on visible handrails, kitchens, and vehicle exhausts.',
    ],
    disadvantages: [
      'Drafty breeze ruins gas coverage instantly; higher upfront cylinder/machine cost than stick boxes.',
    ],
    table: {
      title: 'SMAW vs. MIG/MAG vs. TIG Comparison',
      headers: ['Feature', 'Stick (SMAW)', 'MIG/MAG (GMAW)', 'TIG (GTAW)'],
      rows: [
        ['Shielding', 'Flux coat + slag', 'Gas bottle (Ar/CO₂)', 'Pure Argon bottle'],
        ['Outdoor Wind OK?', 'Yes — excellent', 'Poor (use flux-core)', 'Very poor (indoor)'],
        ['Cleanest Finish?', 'Needs slag chip', 'Very clean / fast', 'Museum spotless'],
        ['Learning Curve', 'Moderate', 'Easiest to start', 'Highest skill'],
      ],
    },
    diagram: {
      title: 'Continuous Gas-Shielded Torch Comparison',
      ascii:
        '  MIG GUN:  [Auto Wire Feed ==►] + [Ar/CO₂ Gas] -> Fast Production!\n' +
        '  TIG TORCH:[Pointed Tungsten  ] + [Pure Argon] + [Hand Rod] -> Precision!',
      description: 'MIG automates filler feed for speed; TIG separates arc and filler for total fine control.',
    },
    workedExamples: [
      {
        problem: 'A fabricator must weld gleaming food-grade 304 stainless steel milk tank pipes inside an enclosed clean room. Which process wins?',
        steps: [
          'Food piping demands zero slag pockets, zero spatter traps, and ultra-clean corrosion resistance.',
          'TIG welding with pure argon shield gas and 308L filler delivers smooth sanitary surgical beads.',
        ],
        answer: 'TIG (GTAW) welding using pure argon shielding gas and matching stainless filler rod.',
      },
    ],
    keyPoints: [
      'MIG/MAG uses continuous spooled wire; TIG uses non-consumable tungsten + hand filler rod.',
      'Guard gas-shielded welds strictly from wind/fans to prevent porous bubbles.',
      'Pure argon suits aluminium and stainless; Ar/CO₂ suits clean mild-steel MAG.',
    ],
    topicSummary: 'Knowing when to switch between Stick, MIG, Flux-Core, and TIG matches every shop job to optimal speed and cleanliness.',
    practiceQuestions: [
      { question: 'Which welding process uses a non-consumable pointed tungsten electrode with pure argon gas?', options: ['Stick SMAW', 'Oxy-acetylene', 'TIG (GTAW)', 'Flux-core wire'], answer: 'TIG (GTAW)', explanation: 'Tungsten holds the arc while filler rod is fed separately.' },
      { question: 'Why do MIG and TIG welds fail with bubbly porosity if done outside in strong breeze?', options: ['Steel cools too fast', 'Wind blows away the protective shielding gas cloud', 'Wire melts backward', 'Torch gets cold'], answer: 'Wind blows away the protective shielding gas cloud', explanation: 'Oxygen and nitrogen flood the bare molten pool.' },
      { question: 'Which process is generally EASIEST to learn and FASTEST for clean repetitive steel shop frames?', options: ['TIG', 'MIG/MAG (GMAW)', 'Oxy-gas', 'Forge hammer'], answer: 'MIG/MAG (GMAW)', explanation: 'Automatic wire feed plus zero slag chipping speeds output.' },
      { question: 'What shielding gas is standard for TIG welding stainless steel and aluminium?', options: ['Compressed air', 'Pure oxygen', 'Pure Argon', 'Acetylene'], answer: 'Pure Argon', explanation: 'Inert argon stops reactive alloy oxidation.' },
      { question: 'Which variation allows MIG-style spooled wire welding OUTDOORS in wind without a gas bottle?', options: ['Self-shielded Flux-Core (FCAW-S)', 'Bare solid steel wire', 'Tungsten AC', 'Pure CO₂'], answer: 'Self-shielded Flux-Core (FCAW-S)', explanation: 'Hollow core flux generates its own shielding smoke.' },
      { question: 'Which surface condition must MIG/TIG base metal have BEFORE welding?', options: ['Painted red-oxide', 'Oily and rusty', 'Ground clean shiny bright metal', 'Wet with water'], answer: 'Ground clean shiny bright metal', explanation: 'Gas shields cannot burn off heavy rust or oil cleanly.' },
    ],
  },
  {
    id: 'sss-welding-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'Second Term',
    order: 13,
    title: 'Controlling Distortion & Warping',
    summary: 'Thermal expansion & contraction physics, angular bowing, clamping jigs, strong tacking, balanced alternate welding, and back-step sequencing.',
    readMinutes: 12,
    introduction:
      'Welded steel ALWAYS shrinks slightly as glowing orange metal cools back to room temperature. Ignoring shrinkage twists flat steel doors into bananas that refuse to latch—smart sequencing keeps frames flat as glass!',
    definitions: [
      { term: 'Thermal Distortion', meaning: 'Warping, bowing, or twisting of fabricated metal caused by uneven localized heating and cooling shrinkage.' },
      { term: 'Shrinkage Pull', meaning: 'As hot molten weld beads contract while cooling, they pull attached plates violently toward the welded side!' },
      { term: 'Skip / Intermittent Welding', meaning: 'Laying short spaced beads alternating along a long seam instead of one continuous overheating pass.' },
      { term: 'Back-Step Welding', meaning: 'Dividing a long seam into short segments welded backward into the start of the prior bead to balance stress.' },
      { term: 'Strongback / Clamping Jig', meaning: 'Heavy rigid bar or steel welding table clamping thin parts dead-flat until welds cool fully.' },
      { term: 'Pre-Setting', meaning: 'Tilting a Tee bracket slightly (~1–2°) AWAY from the weld side beforehand so cooling pull draws it back exactly to 90°!' },
    ],
    formulas: [
      { label: 'Core Distortion Prevention Trio', expression: 'Minimize Heat + Balance Both Sides + Clamp / Back-Step!', notes: 'Over-welding thick fat fillets wastes expensive rods AND multiplies ugly warping!' },
    ],
    notes: [
      'NEVER unclamp a thin welded frame while it is still screaming hot—let heat equalize and cool slowly clamped flat first!',
    ],
    sections: [
      {
        heading: 'How to Weld Long Security Gates Completely Flat',
        paragraphs: [
          'Clamp outer frame flat on a level steel bench checking diagonals. Tack symmetrically at opposite corners first, then mid-rails alternating left-right, top-bottom. Run short balanced stitch beads on opposite faces rather than welding the ENTIRE front side completely before flipping over!',
        ],
      },
      {
        heading: 'Avoid Over-Welding',
        paragraphs: [
          'Specify exact required fillet size: doubling fillet leg length quadruples molten weld metal volume AND shrinkage force! Use higher travel speed and snug tight fit-up gaps to keep heat input minimal.',
        ],
      },
    ],
    typesList: [
      { name: 'Angular Distortion', description: 'Flat Tee/butt edges curl upward like open wings.' },
      { name: 'Longitudinal Bowing', description: 'Long narrow channel curves like a banana.' },
      { name: 'Buckling (Thin Sheet)', description: 'Wavy oil-canning ripples across thin cabinet skins.' },
    ],
    characteristics: [
      'Stainless steel distorts ~50% more dramatically than mild steel due to high thermal expansion.',
      'Symmetry cancels pulling forces: Front-weld pulls UP, Back-weld pulls DOWN back straight!',
    ],
    advantages: [
      'Balanced sequencing eliminates tedious sledgehammer straightening after assembly.',
    ],
    disadvantages: [
      'Heavy rigid clamping locks internal residual stress into thick parts if un-balanced.',
    ],
    table: {
      title: 'Proven Anti-Distortion Techniques',
      headers: ['Technique', 'How It Works', 'Best Job'],
      rows: [
        ['Balanced Alternating', 'Flip & weld opposite sides equally', 'Box frames, gates, I-beams'],
        ['Back-Step / Skip Stitch', 'Short separated cooled segments', 'Long thin sheet seams, tanks'],
        ['Rigid Clamping / Tack', 'Holds flat until cooled cold', 'Flat doors, sheet tables'],
        ['Pre-Setting (1–2°)', 'Tilt opposite weld pull beforehand', 'Single-side stiffener brackets'],
      ],
    },
    diagram: {
      title: 'Back-Step Sequence vs. Continuous Distortion',
      ascii:
        '  Back-Step Direction (overall seam L→R, each short pass R→L):\n' +
        '    [ ◄──3── ][ ◄──2── ][ ◄──1── ]   (Shrinkage cancels out!)\n' +
        '  Pre-Set Tee:\n' +
        '     \\ (tilt 2° back)  ──(weld pulls!)──►  │ (exact 90°!)',
      description: 'Controlled opposing short steps prevent heat piling up ahead of one long creeping bead.',
    },
    workedExamples: [
      {
        problem: 'An apprentice welds one ENTIRE side of a 2 m steel burglar-proof gate continuously before flipping to weld the back. What happens?',
        steps: [
          'Continuous one-sided cooling contraction bows the entire gate severely concave toward the welded front face.',
          'Better method: Tack evenly both sides, clamp flat, and alternate short stitch welds side-to-side/front-to-back allowing cool-down balance.',
        ],
        answer: 'Severe banana-shaped bowing toward the front welded face; weld short alternating balanced passes instead.',
      },
    ],
    keyPoints: [
      'Cooling weld metal always pulls parts TOWARD the welded side.',
      'Balance welding front-to-back and never over-weld oversized beads.',
      'Use back-step/skip passes and keep clamped flat until cool.',
    ],
    topicSummary: 'Balanced passes, minimal heat, clamping, back-stepping, and pre-setting keep welded fabrications razor-straight.',
    practiceQuestions: [
      { question: 'In which direction does a cooling single-sided weld bead pull a steel Tee bracket?', options: ['Away from the weld', 'Directly TOWARD the welded side', 'Straight downward only', 'Zero pull'], answer: 'Directly TOWARD the welded side', explanation: 'Thermal shrinkage contracts hot molten metal inward.' },
      { question: 'Which welding sequence minimizes heat buildup and warping along a long thin sheet seam?', options: ['One blazing continuous slow pass', 'Skip / back-step short alternating segments', 'Double amperage', 'Water quench instantly'], answer: 'Skip / back-step short alternating segments', explanation: 'Distributes cooling stress evenly along the length.' },
      { question: 'Why should thin welded metal frames stay clamped on the bench until cooled?', options: ['To collect rust', 'Removing clamps hot lets uneven contraction twist parts out of flat', 'For nicer sparks', 'Saves electrodes'], answer: 'Removing clamps hot lets uneven contraction twist parts out of flat', explanation: 'Equalizing temp while restrained holds geometry true.' },
      { question: 'Tilting a bracket ~2° opposite a single-sided fillet weld before welding is called:', options: ['Arc blow', 'Pre-setting', 'Mitring', 'Slagging'], answer: 'Pre-setting', explanation: 'Shrinkage pulls the tilted plate straight up to exact 90°.' },
      { question: 'How does doubling a fillet weld leg size unnecessarily affect thermal distortion?', options: ['Cuts warping in half', 'Quadruples molten area and drastically worsens warping', 'No change', 'Strengthens clamps'], answer: 'Quadruples molten area and drastically worsens warping', explanation: 'Always weld the smallest safe design leg size.' },
      { question: 'Which steel family expands and distorts MOST when welded carelessly?', options: ['Cast iron', 'Stainless steel (austenitic)', 'Mild steel', 'High-carbon tool steel'], answer: 'Stainless steel (austenitic)', explanation: 'Higher coefficient of thermal expansion (~50% above mild steel).' },
    ],
  },
  {
    id: 'sss-welding-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'Second Term',
    order: 14,
    title: 'Sheet Metal Development & Rolling',
    summary: 'Flat pattern stretch-outs for cylinders, cones, elbows, and boxes; bend allowance; slip rollers; folding brakes; and edge seaming.',
    readMinutes: 12,
    introduction:
      'Every cylindrical diesel tank, square HVAC duct, or conical funnel begins life as a FLAT sheet of metal. Developing accurate flat patterns before cutting saves expensive sheets and yields tight circular seams.',
    definitions: [
      { term: 'Pattern Development', meaning: 'Drawing the exact unfolded 2D flat shape of a 3D hollow cylinder, box, hopper, or cone before cutting sheet metal.' },
      { term: 'Stretch-Out Length', meaning: 'Flat circumference of a rolled cylinder calculated along the neutral mid-thickness diameter: L = π × D_mean.' },
      { term: 'Slip Roll Machine', meaning: 'Three-roller hand/power bender curving flat sheets smoothly into cylinders, tanks, and pipe sleeves.' },
      { term: 'Box & Pan Brake (Folder)', meaning: 'Clamping finger brake folding crisp straight 90° walls for toolboxes, trays, and cabinets.' },
      { term: 'Allowance / Seam Overlap', meaning: 'Extra narrow strip added onto flat pattern edges for spot-welded lap seams, folded locks, or wired hems.' },
      { term: 'Hem / Safe Edge', meaning: 'Folding raw razor-sharp sheet edges completely back 180° to stiffen panels and stop sliced fingers!' },
    ],
    formulas: [
      { label: 'Cylinder Flat Pattern Length', expression: 'Flat Length (L) = π × (Inside Diameter + Sheet Thickness)', notes: 'Using the MEAN diameter (neutral axis) ensures the rolled cylinder matches exact required size!' },
    ],
    notes: [
      'Always pre-bend ("pre-roll") the first 30 mm of both flat edges slightly before rolling a cylinder—otherwise the finished welded joint shows a flat peaked ridge!',
    ],
    sections: [
      {
        heading: 'Safe Rolled Edges & Stiffening Ribs',
        paragraphs: [
          'Thin sheet metal (0.6–1.6 mm) cuts like a razor and wobbles weakly when wide. Adding folded 180° safe hems along open box lips, wired edges, or shallow diagonal cross-creases multiplies stiffness instantly without buying thicker heavy plate.',
        ],
      },
      {
        heading: 'Developing Simple Cones & Boxes',
        paragraphs: [
          'A rectangular open box unfolds cleanly into a central floor plus 4 hinged side flaps minus tiny corner reliefs. A cone unfolds into a circular sector wedge whose radius equals the cone’s true slant height!',
        ],
      },
    ],
    typesList: [
      { name: 'Cylinder (Parallel Line)', description: 'Rectangle = Height × (π × D_mean).' },
      { name: 'Cone / Funnel (Radial Line)', description: 'Circular pie sector based on true slant length.' },
      { name: 'Square-to-Round Hopper', description: 'Triangulation layout for grain mills & dust chutes.' },
    ],
    characteristics: [
      'Keep fingers strictly clear of turning steel slip-roll pinch lines!',
      'Light spot/tack seams spaced evenly hold rolled seam ends flush before welding.',
    ],
    advantages: [
      'Accurate mathematical flat patterns eliminate trial-and-error wasted sheet.',
    ],
    disadvantages: [
      'Using inside diameter instead of mean diameter on thick 6 mm rolled plate leaves tanks noticeably short!',
    ],
    table: {
      title: 'Sheet Metal Development Formulas Quick Guide',
      headers: ['3D Shape', 'Unfolded 2D Shape', 'Key Stretch-Out Formula'],
      rows: [
        ['Hollow Cylinder', 'Rectangle', 'L = π × D_mean ; W = Height'],
        ['Open Rectangular Box', 'Cross (+) shape', 'Base + 4 Side Walls + hems'],
        ['Simple Cone / Funnel', 'Circular Sector', 'Radius = Slant Ht ; Arc = π × D'],
      ],
    },
    diagram: {
      title: 'Cylinder Unfolded into Flat Pattern',
      ascii:
        '      Rolled Tank (Dia D)         Flat Sheet Pattern\n' +
        '           ╭───╮               ┌────────────────────────┐\n' +
        '           │   │ H    <===>    │                        │ H\n' +
        '           ╰───╯               └────────────────────────┘\n' +
        '                               ◄──  L = π × D_mean  ──►',
      description: 'Measure along the sheet mid-thickness so rolled outer stretch matches inner compression.',
    },
    workedExamples: [
      {
        problem: 'A fabricator rolls a cylindrical water drum of 500 mm inside diameter from 4 mm thick steel plate (height 800 mm). Calculate exact flat sheet dimensions (π = 3.14).',
        steps: [
          'Mean diameter D_mean = Inside Dia + Thickness = 500 + 4 = 504 mm.',
          'Flat Length L = 3.14 × 504 = 1,582.56 mm (≈ 1,583 mm).',
          'Width (height) = 800 mm.',
        ],
        answer: 'Cut flat sheet 1,583 mm × 800 mm.',
      },
    ],
    keyPoints: [
      'Cylinder flat stretch-out = π × (Inside Dia + Thickness) along the neutral axis.',
      'Pre-bend flat sheet ends slightly before slip rolling to avoid flat seam ridges.',
      'Fold 180° hems on thin sheet rims for safe non-sharp stiffness.',
    ],
    topicSummary: 'Mean-diameter pattern math, pre-rolling, slip rollers, and safe hems produce accurate clean tanks and enclosures.',
    practiceQuestions: [
      { question: 'Which formula gives the flat pattern length for rolling a thick cylinder accurately?', options: ['D × H', 'π × (Inside Diameter + Plate Thickness)', '2 × D', 'R² × π'], answer: 'π × (Inside Diameter + Plate Thickness)', explanation: 'Neutral mid-thickness axis neither stretches nor compresses.' },
      { question: 'What machine uses three steel rollers to curve flat sheets smoothly into cylinders?', options: ['Guillotine', 'Slip roll machine', 'Bench grinder', 'Pillar drill'], answer: 'Slip roll machine', explanation: 'Adjustable rear pinch roller controls cylinder radius.' },
      { question: 'Why is a razor-sharp thin sheet rim folded 180° flat back onto itself (hem)?', options: ['To trap rust', 'Creates a safe non-sharp edge and adds rigid stiffness', 'Reduces metal size', 'Prepares for oxy-cutting'], answer: 'Creates a safe non-sharp edge and adds rigid stiffness', explanation: 'Doubles rim thickness against dents and cuts.' },
      { question: 'For a 100 mm mean-diameter thin cylinder (π = 3.14), the flat circumference equals:', options: ['157 mm', '314 mm', '628 mm', '1,000 mm'], answer: '314 mm', explanation: '3.14 × 100 = 314 mm.' },
      { question: 'Why should both leading edges of a sheet be pre-curved slightly before rolling?', options: ['To dull edges', 'Prevents an ugly flat peaked ridge at the seam joint', 'Saves power', 'Thins the plate'], answer: 'Prevents an ugly flat peaked ridge at the seam joint', explanation: 'Straight un-bent flats stay beyond roller contact otherwise.' },
      { question: 'What flat 2D shape results from unrolling a simple circular funnel cone?', options: ['Square', 'Circular pie sector', 'Long rectangle', 'Hexagon'], answer: 'Circular pie sector', explanation: 'Radius equals true slant height.' },
    ],
  },
  {
    id: 'sss-welding-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'Second Term',
    order: 15,
    title: 'Grinding, Slag Removal & Edge Prep',
    summary: 'Angle grinder safety guards, disc types (cutting vs grinding vs flap), kickback control, chipping hammers, and dressing welds flush cleanly.',
    readMinutes: 11,
    introduction:
      'Angle grinders shape more steel and cause more preventable hand/eye injuries than any other shop tool! Picking the exact rated disc, locking the guard, wearing a full face shield, and controlling spark direction turns grinding into crisp safe finishing.',
    definitions: [
      { term: 'Cutting Disc (1.0–1.6 mm)', meaning: 'Ultra-thin flat disc designed strictly for straight vertical slicing—NEVER grind sideways with a cutting wheel!' },
      { term: 'Grinding Disc (6 mm)', meaning: 'Thick depressed-centre abrasive wheel angled ~15–30° for heavy weld bead shaping and bevel prep.' },
      { term: 'Flap Disc (40–120 grit)', meaning: 'Overlapping coated abrasive petals blending flush gate seams smoothly ready for primer without deep gouging.' },
      { term: 'Kickback Zone', meaning: 'Upper-right wheel quadrant pinching inside a kerf and flinging the spinning grinder violently back at the operator.' },
      { term: 'Disc Expiry Date', meaning: 'Three-year shelf life stamped on the metal centre ring—expired resinoid discs absorb humidity and burst!' },
      { term: 'Flush Dressing', meaning: 'Smoothing a visible gate weld flat with surrounding square bar without thinning the structural base pipe wall.' },
    ],
    formulas: [
      { label: 'Two-Hand Angle Grinder Rule', expression: 'Side Handle ON + Safety Guard ON + Full Face Shield + Two-Hand Grip!', notes: 'NEVER remove a grinder guard to fit an oversized disc—exploded discs travel at 80 m/s!' },
    ],
    notes: [
      'Always unplug or remove battery BEFORE changing ANY grinding/cutting disc—accidental trigger bumps slice fingers instantaneously!',
    ],
    sections: [
      {
        heading: 'Grinding Angle & Disc Hygiene',
        paragraphs: [
          'Hold a 6 mm grinding wheel at ~20–30° off the plate (flatter angles gouge deep circular ruts!). Switch to a 60- or 80-grit flap disc for silky smooth door/gate faces. Watch spark shower direction—never aim glowing sparks straight at glass windows, petrol cans, gas hoses, or your own legs!',
        ],
      },
      {
        heading: 'Clean Inter-Pass Slag Removal',
        paragraphs: [
          'On multi-pass structural stick welds, chip EVERY flake of black flux slag out of corners with a pointed chipping hammer and scrub bright with a stiff wire brush before laying Pass #2—trapped slag creates hidden internal weak pockets!',
        ],
      },
    ],
    typesList: [
      { name: '1 mm Thin Cut-Off Wheel', description: 'Fast clean straight slicing of pipes and rods.' },
      { name: '6 mm Depressed Grinding Disc', description: 'Heavy weld bevels, rust scale, and high crowns.' },
      { name: 'Zirconia Flap Disc', description: 'Smooth cosmetic weld blending ready for primer.' },
    ],
    characteristics: [
      'Check disc RPM rating exceeds grinder spindle RPM BEFORE spinning.',
      'Hold grinder firmly so sparks shoot downward away from chest/face.',
    ],
    advantages: [
      'Flap discs finish visible gates faster and smoother with fewer gouges than hard grinding rocks.',
    ],
    disadvantages: [
      'Side-loading a thin 1 mm cutting disc shatters it explosively within seconds.',
    ],
    table: {
      title: 'Angle Grinder Disc Safety Comparison',
      headers: ['Disc Type', 'Thickness', 'Allowed Angle / Task'],
      rows: [
        ['Cutting Wheel', '1.0 – 1.6 mm', '90° straight cuts ONLY (never side-grind!)'],
        ['Grinding Wheel', '6.0 mm', '15–30° heavy weld shaping & bevelling'],
        ['Flap Disc', 'Layered petals', '10–20° smooth blending & paint prep'],
        ['Wire Cup Brush', 'Twisted steel', 'Cleaning rust, paint & loose weld slag'],
      ],
    },
    diagram: {
      title: 'Correct Grinding Disc Angle (~20–30°)',
      ascii:
        '      [Grinder] \\\n' +
        '                 \\ (6 mm Disc ~20–30°)\n' +
        '   ══════════[Weld]══►  (Sparks shot safely clear!)',
      description: 'Controlled shallow angle cuts smoothly without carving deep crescent gouges into sound pipe walls.',
    },
    workedExamples: [
      {
        problem: 'A fabricator tries to save time by flattening a rough raised weld bead using the FLAT SIDE of a 1 mm cutting disc. What danger occurs?',
        steps: [
          'Thin 1 mm cutting discs lack side-reinforcing fibreglass strength against bending loads.',
          'Lateral grinding pressure snaps/explodes spinning discs at ~80 m/s toward eyes and face.',
          'Switch immediately to a thick 6 mm grinding wheel or flap disc!',
        ],
        answer: 'High risk of explosive disc shattering; use a 6 mm grinding disc or flap disc.',
      },
    ],
    keyPoints: [
      'NEVER remove the grinder guard or side-grind with a thin cutting disc.',
      'Unplug before changing discs and check disc RPM + expiry date.',
      'Chip and brush ALL slag between multi-pass stick beads.',
    ],
    topicSummary: 'Respecting disc ratings, guards, safe spark paths, and crisp inter-pass slag removal ensures clean safe finishing.',
    practiceQuestions: [
      { question: 'Why must a thin 1.0 mm cutting wheel NEVER be used sideways to grind flat a weld bead?', options: ['Leaves too smooth a polish', 'Lateral pressure shatters thin wheels explosively', 'Lowers RPM', 'Stops sparks'], answer: 'Lateral pressure shatters thin wheels explosively', explanation: 'Use a thick 6 mm grinding wheel or flap disc instead.' },
      { question: 'What is the FIRST safety action before loosening the flange nut to change an angle grinder disc?', options: ['Hold trigger locked', 'Unplug the mains cord (or remove battery)', 'Wet the disc', 'Remove safety guard'], answer: 'Unplug the mains cord (or remove battery)', explanation: 'Prevents accidental start-up lacerations.' },
      { question: 'Which wheel gives the smoothest blemish-free finish blending visible gate welds prior to painting?', options: ['Concrete diamond blade', '60/80-grit flap disc', 'Cold chisel', '1 mm cut-off disc'], answer: '60/80-grit flap disc', explanation: 'Flexible abrasive petals feather seams seamlessly.' },
      { question: 'Why must black glassy slag be completely chipped & brushed off before running Pass #2 on a multi-pass weld?', options: ['For nicer smell', 'Prevent trapped slag inclusions weakening the inner joint', 'Cool steel faster', 'Stop rust immediately'], answer: 'Prevent trapped slag inclusions weakening the inner joint', explanation: 'Slag cannot carry tensile load.' },
      { question: 'Which protective gear pair is essential when operating a high-speed angle grinder?', options: ['Sunglasses only', 'Full face shield OVER safety glasses + ear plugs + gloves', 'Nylon shirt + flip flops', 'Dark welding helmet only'], answer: 'Full face shield OVER safety glasses + ear plugs + gloves', explanation: 'Double eye/face protection stops shattered grit & hot sparks.' },
      { question: 'What happens if a disc rated max 8,500 RPM is mounted onto an 11,000 RPM small grinder?', options: ['Runs smoother', 'Centrifugal force can burst the disc dangerously', 'Zero effect', 'Cuts twice as cool'], answer: 'Centrifugal force can burst the disc dangerously', explanation: 'Disc max RPM must ALWAYS meet or exceed machine spindle RPM.' },
    ],
  },
  {
    id: 'sss-welding-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'Second Term',
    order: 16,
    title: 'Gate, Window Guard & Frame Assembly',
    summary: 'Step-by-step fabrication of Nigerian burglar-proof window guards, hinged steel doors, square frames, weld hinges, drainage weep gaps, and site fitting.',
    readMinutes: 12,
    introduction:
      'Burglar-proof window guards, sliding gates, and elevated water-tank stands provide steady daily revenue for thousands of Nigerian fabrication shops. Applying jigs, seal welds, accurate hinge pins, and clean priming separates heirloom work from crooked rusting frames.',
    definitions: [
      { term: 'Outer Frame (Box)', meaning: 'Perimeter frame made from angle iron or square hollow section (SHS) anchored firmly into blockwork.' },
      { term: 'Pickets / Infill Bars', meaning: 'Vertical/horizontal solid square or round bars spaced narrowly (≤ 120–150 mm) so intruders cannot squeeze through.' },
      { term: 'Weld-On Barrel Hinge', meaning: 'Heavy cylindrical pin hinge welded carefully coaxial (aligned along ONE straight line!) so heavy gates swing effortlessly.' },
      { term: 'Sealing Hollow Pipe Ends', meaning: 'Welding flat end caps or 45° mitres on open SHS tubes so rain cannot collect inside and rust bars from within.' },
      { term: 'Assembly Jig / Spacer Blocks', meaning: 'Matching wood/steel scrap spacers slipped between infill bars so EVERY gap reads identically without re-measuring!' },
      { term: 'Holdfast / Anchor Lug', meaning: 'Welded bent flat-bar ears embedded deep inside concrete/block jambs anchoring frames rigidly into walls.' },
    ],
    formulas: [
      { label: 'Equal Bar Spacing Formula', expression: 'Gap = [Inner Frame Width − (N × Bar Width)] ÷ (N + 1)', notes: 'Always verify gap width stays ≤ 125–150 mm for child fall-safety and intruder deterrence!' },
    ],
    notes: [
      'Align both or all three barrel hinges along ONE clamped straight angle-iron bar before tack-welding—misaligned hinges bind and snap!',
    ],
    sections: [
      {
        heading: 'Preventing Hidden Internal Gate Rust',
        paragraphs: [
          'Rain entering open top corners of hollow square gate rails traps stagnant water inside—within two rainy seasons rust eats the bottom bar completely hollow! Seal all top pipe ends tightly with flat cap plates or crisp closed 45° mitre welds, and drill tiny 4 mm drain holes underneath bottom corners.',
        ],
      },
      {
        heading: 'Site Measurement Tolerance',
        paragraphs: [
          'Never assume a plastered window opening is perfectly square! Measure TOP, MIDDLE, and BOTTOM widths plus LEFT and RIGHT heights, build your frame ~5–10 mm smaller than the narrowest opening so it slides cleanly inside for masonry grouting or wedge anchoring.',
        ],
      },
    ],
    typesList: [
      { name: 'Window Burglar Proof', description: 'Solid 12–16 mm bar grid anchored with holdfast lugs.' },
      { name: 'Double Swing Steel Gate', description: 'SHS outer chassis + coaxial barrel hinges + central drop bolt.' },
      { name: 'Overhead Tank Stand', description: 'Braced angle-iron tower carrying heavy 1–5 ton water loads.' },
    ],
    characteristics: [
      'Use identical scrap spacer blocks to lay out picket spacing cleanly in seconds.',
      'Wire-brush slag, degrease oil, and apply red-oxide/zinc primer immediately inside shop before rain exposure.',
    ],
    advantages: [
      'Neat aligned bars, smooth quiet hinges, and rust-sealed tubes earn premium estate contracts.',
    ],
    disadvantages: [
      'Skipping drain seals or welding crooked hinges turns simple installs into angry callbacks.',
    ],
    table: {
      title: 'Gate & Window Guard Quality Checklist',
      headers: ['Check Item', 'Target Standard', 'Why'],
      rows: [
        ['Frame Diagonals', 'AC = BD (±1–2 mm)', 'Smooth latch closure & clean reveal'],
        ['Picket Gap Spacing', '≤ 125–150 mm uniform', 'Security & child safety'],
        ['Hinge Alignment', 'Clamped on 1 straight bar', 'Silent effortless gate swing'],
        ['Hollow Pipe Ends', 'Fully sealed + bottom drain', 'Stops unseen inside-out rusting'],
      ],
    },
    diagram: {
      title: 'Coaxial Barrel Hinge Alignment Trick',
      ascii:
        '   ┌───────────[Frame]───────────┐\n' +
        '   │  [Hinge 1]  ║ (straight    │\n' +
        '   │             ║  guide bar!) │\n' +
        '   │  [Hinge 2]  ║              │\n' +
        '   └────────────────────────────┘',
      description: 'Tacking hinges against one clamped straight steel bar guarantees smooth binding-free rotation.',
    },
    workedExamples: [
      {
        problem: 'A window guard frame has an inside clear width of 960 mm and holds 5 vertical 16 mm square bars. Find the exact equal clear gap between bars.',
        steps: [
          'Total bar width = 5 × 16 = 80 mm.',
          'Remaining air space = 960 − 80 = 880 mm.',
          'Number of gaps = N + 1 = 6 gaps.',
          'Each gap = 880 ÷ 6 ≈ 146.7 mm.',
        ],
        answer: 'Approx. 147 mm equal gap (cut spacer jig ~147 mm!).',
      },
    ],
    keyPoints: [
      'Gap formula: [Inner Width − (N × Bar Width)] ÷ (N + 1).',
      'Always align weld-on barrel hinges straight along a clamped guide bar.',
      'Seal top hollow pipe ends tightly and prime steel immediately inside the shop.',
    ],
    topicSummary: 'Accurate site measuring, equal spacer jigs, coaxial hinges, and water-sealed pipe ends define professional Nigerian gate fabrication.',
    practiceQuestions: [
      { question: 'Why should all open top ends of hollow square gate pipes be welded completely sealed?', options: ['Adds light weight', 'Prevents rainwater trapping inside and rusting bars hollow from within', 'Speeds painting only', 'Improves magnetism'], answer: 'Prevents rainwater trapping inside and rusting bars hollow from within', explanation: 'Hidden internal corrosion ruins gates silently.' },
      { question: 'An inside gate width of 800 mm holds 4 vertical 20 mm bars equally spaced. Clear gap equals:', options: ['120 mm', '144 mm', '160 mm', '180 mm'], answer: '144 mm', explanation: '[800 − (4 × 20)] ÷ 5 = 720 ÷ 5 = 144 mm.' },
      { question: 'How do skilled fabricators guarantee two or three weld-on hinges swing smoothly without binding?', options: ['Weld by eye randomly', 'Clamp all hinges straight against one rigid angle-iron bar before tacking', 'Heat hinges bright red', 'Bend gate pins'], answer: 'Clamp all hinges straight against one rigid angle-iron bar before tacking', explanation: 'Keeps hinge rotation axes strictly coaxial.' },
      { question: 'Why should a fabricator measure a plastered window opening at TOP, MIDDLE, and BOTTOM before building?', options: ['To waste tape', 'Masonry walls are often slightly uneven; build slightly under the narrowest width', 'To find depth only', 'Required for glass'], answer: 'Masonry walls are often slightly uneven; build slightly under the narrowest width', explanation: 'Prevents frames wedging outside crooked jambs.' },
      { question: 'What welded flat-bar tabs anchor a steel window guard solidly into concrete block jambs?', options: ['Holdfast / anchor lugs', 'Spacers', 'Gaskets', 'Mitre caps'], answer: 'Holdfast / anchor lugs', explanation: 'Embedded lugs stop thieves prying frames free.' },
      { question: 'How does using identical scrap spacer blocks improve picket welding efficiency?', options: ['Makes bars heavier', 'Guarantees exact uniform gaps without slow repeated ruler checks', 'Cools electrode', 'Prevents sparks'], answer: 'Guarantees exact uniform gaps without slow repeated ruler checks', explanation: 'Classic workshop jig speed-up.' },
    ],
  },
];
