import type {ExtraSubjectTopic} from '../../types';

export const WELDING_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-welding-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'First Term',
    order: 1,
    title: 'Welding Safety & Arc Basics',
    summary: 'Fundamentals of fusion welding, electric arc formation, heat zones, PPE essentials, workshop fire rules, and welding booth ventilation.',
    readMinutes: 13,
    introduction:
      'Welding fuses separate steel parts permanently into one unbroken piece strong enough for bridges, oil pipelines, gates, and ship hulls. Respecting intense UV light, molten metal sparks, fumes, and electric shock keeps every welder safe and sharp.',
    definitions: [
      { term: 'Fusion Welding', meaning: 'Joining metals permanently by melting the mating edges together—with or without filler metal—to solidify into one continuous bead.' },
      { term: 'Electric Arc', meaning: 'A sustained high-temperature (~3,500–6,000 °C) luminous discharge jumping across a tiny air gap between electrode tip and grounded metal.' },
      { term: 'Weld Pool (Puddle)', meaning: 'The small molten pool of liquid base and filler metal directly beneath the moving arc.' },
      { term: 'Slag', meaning: 'Hard glassy protective crust formed from melted electrode flux shielding hot cooling metal from air oxygen.' },
      { term: 'Arc Eye (Flash Burn)', meaning: 'Painful UV burn of the eye’s cornea caused by looking at a live welding arc without a shaded helmet.' },
      { term: 'Duty Cycle', meaning: 'Percentage of a 10-minute period a welding machine can operate safely at a given amperage without overheating.' },
    ],
    formulas: [
      { label: 'Basic Arc Heat Relationship', expression: 'Heat Input ∝ (Voltage × Current) ÷ Travel Speed', notes: 'Moving too slowly dumps excessive heat causing burn-through; moving too fast causes weak shallow fusion.' },
    ],
    notes: [
      'ALWAYS call out "EYES!" or "STRIKING!" and pull down welding booth curtains BEFORE striking an arc so bystanders never suffer painful arc flash!',
    ],
    sections: [
      {
        heading: 'How the Shielded Metal Arc Works',
        paragraphs: [
          'A step-down welding transformer or inverter drops dangerous high mains voltage to low open-circuit voltage (~50–80 V) and delivers high current (40–250+ A). Touching and lifting the flux-coated electrode tip slightly (~2–3 mm) ignites a blazing plasma arc melting both steel plates and core wire while flux gas shields oxygen out.',
        ],
      },
      {
        heading: 'Essential Welding Shop Discipline',
        paragraphs: [
          'Keep floors completely dry (water conducts current!), check electrode holder cables for bare copper cuts, store gas cylinders chained upright, clear flammable rags/petrol ≥ 10 m away, and keep a dry-powder/CO₂ fire extinguisher within instant reach.',
        ],
      },
    ],
    typesList: [
      { name: 'MMAW / SMAW (Stick Arc)', description: 'Versatile rugged outdoor process using flux-coated rods.' },
      { name: 'Oxy-Acetylene Gas Welding', description: 'Fuel-gas flame ideal for brazing, thin sheet, and cutting.' },
      { name: 'MIG / MAG & TIG', description: 'Shielding-gas precision welding for clean thin steel, stainless & aluminium.' },
    ],
    characteristics: [
      'A proper arc sounds like bacon sizzling steadily—never loud popping sputters.',
      'Chipping cold slag releases razor-sharp hot flakes—wear clear safety glasses UNDER your helmet!',
    ],
    advantages: [
      'Lighter, stronger, watertight joints compared to heavy overlapping riveted plates.',
    ],
    disadvantages: [
      'High residual heat distorts thin plates and creates serious UV/fume hazards.',
    ],
    table: {
      title: 'Basic Welding Machine Controls & Arc Effects',
      headers: ['Setting / Error', 'Arc Behaviour', 'Resulting Weld'],
      rows: [
        ['Amps too LOW', 'Sticks constantly, weak hiss', 'High lumpy weak bead, poor fusion'],
        ['Amps JUST RIGHT', 'Steady crisp frying sound', 'Smooth flat ripple, deep fusion'],
        ['Amps too HIGH', 'Fierce roar, heavy spatter', 'Burn-through holes, deep undercut'],
        ['Arc gap too LONG', 'Erratic flame flare', 'Porosity bubbles, excessive spatter'],
      ],
    },
    diagram: {
      title: 'Shielded Metal Arc Welding (SMAW) Zone',
      ascii:
        '       [Electrode Holder]\n' +
        '              │  Core Wire + Flux Coat\n' +
        '              ▼\n' +
        '           (((ARC)))  ~5,000 °C + Shield Gas Cloud\n' +
        '   ──[Slag]──[Molten Pool]──\n' +
        '   ══════════════════════════  Base Steel Plate + Earth Clamp!',
      description: 'Flux vaporizes to shield the molten pool from oxygen while hardening as protective slag behind it.',
    },
    workedExamples: [
      {
        problem: 'A welding inverter is rated at 60% duty cycle at 160 A. How many minutes out of every 10-minute window can it weld continuously at 160 A safely?',
        steps: [
          '60% of 10 minutes = 0.60 × 10 = 6 minutes continuous welding.',
          'Remaining 4 minutes must be cool-down rest (fan running) to prevent winding burnout.',
        ],
        answer: '6 minutes welding, followed by 4 minutes cooling per 10-minute cycle.',
      },
    ],
    keyPoints: [
      'Never look at a live arc unprotected—even brief reflections cause severe arc eye.',
      'Steady sizzling arc sound indicates balanced current and ~2–3 mm arc gap.',
      'Always wear clear safety glasses underneath your shaded helmet when chipping slag.',
    ],
    topicSummary: 'Controlled arc heat, flux shielding, dry grounded circuits, and disciplined eye/fire safety anchor every welding shop.',
    practiceQuestions: [
      { question: 'What is the painful corneal eye burn caused by viewing an unshielded welding arc?', options: ['Frostbite', 'Arc eye (flash burn)', 'Glare strain only', 'Cataract scratch'], answer: 'Arc eye (flash burn)', explanation: 'Intense UV radiation burns the cornea surface within seconds.' },
      { question: 'What shields the molten weld pool from atmospheric oxygen during stick (SMAW) welding?', options: ['Clean water', 'Vaporized flux gases and molten slag crust', 'Painting oil', 'Compressed sand'], answer: 'Vaporized flux gases and molten slag crust', explanation: 'Oxygen causes brittle porous welds.' },
      { question: 'A machine rated 40% duty cycle at 150 A may weld continuously for how long per 10 minutes?', options: ['2 min', '4 min', '6 min', '10 min'], answer: '4 min', explanation: '40% × 10 min = 4 min welding + 6 min cooling.' },
      { question: 'Which sound indicates balanced amperage and correct short arc length?', options: ['Loud crackling explosions', 'Steady smooth bacon-sizzling sound', 'Total silence', 'Whistling beep'], answer: 'Steady smooth bacon-sizzling sound', explanation: 'Consistent crisp transfer gives clean ripple penetration.' },
      { question: 'Why must clear safety glasses be worn underneath a welding helmet?', options: ['To magnify tiny holes', 'To protect eyes from flying hot slag shards after flipping the helmet up', 'To tint white light', 'To look stylish'], answer: 'To protect eyes from flying hot slag shards after flipping the helmet up', explanation: 'Cooling slag pops explosively off fresh beads.' },
      { question: 'What happens if the earth (work) clamp is loose or painted over rusty steel?', options: ['Stronger arc', 'Erratic sputtering arc and poor heat transfer', 'Lower power bill', 'Brighter shield gas'], answer: 'Erratic sputtering arc and poor heat transfer', explanation: 'Clean bare metal-to-clamp contact completes the circuit cleanly.' },
    ],
  },
  {
    id: 'sss-welding-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'First Term',
    order: 2,
    title: 'Welding Safety, Eye Flash & Fumes',
    summary: 'Choosing filter lens shades (Shade 10–12), auto-darkening helmets, toxic fumes (zinc galvanizing!), leather PPE, electric shock & burn first aid.',
    readMinutes: 12,
    introduction:
      'Welding concentrates extreme UV light, infrared heat, spatter, and vaporized metal fumes inches from the operator’s face. Wearing properly rated PPE turns an unforgiving hazard zone into a safe lifelong trade.',
    definitions: [
      { term: 'Filter Lens Shade Number', meaning: 'Darkness rating protecting eyes from arc glare: Shade 9–10 for light stick amps; Shade 11–12 for heavy high-amp welding.' },
      { term: 'Auto-Darkening Helmet', meaning: 'Helmet sensor switching instantaneously (<0.1 ms) from clear viewing shade (~3–4) to dark filter (9–13) when an arc strikes.' },
      { term: 'Metal Fume Fever', meaning: 'Flu-like illness (chills, fever, nausea) triggered by inhaling toxic white zinc-oxide fumes while welding galvanized steel!' },
      { term: 'Gauntlet Gloves', meaning: 'Long heavy chrome-leather gloves shielding hands AND forearms from UV sunburn and hot metal drops.' },
      { term: 'Leather Apron & Spats', meaning: 'Heavy leather torso/boot shields stopping sparks rolling into trouser cuffs or laces.' },
      { term: 'Fume Extraction', meaning: 'Local exhaust hoods or cross-breeze fans pulling smoke plumes away from the welder’s breathing zone.' },
    ],
    formulas: [
      { label: 'Head Position Fume Rule', expression: 'Keep Head to the SIDE of the Rising Smoke Plume — Never Directly Over It!', notes: 'Rising heat carries invisible chromium, manganese, and zinc oxides straight into your lungs.' },
    ],
    notes: [
      'NEVER wear polyester, nylon, or loose frayed shirts while welding—melting synthetic fabric fuses violently to skin! Wear heavy 100% cotton/wool + leather!',
    ],
    sections: [
      {
        heading: 'Welding Galvanized & Painted Steel Safely',
        paragraphs: [
          'Always grind galvanized zinc coating and paint back at least 25–50 mm away from weld edges before striking an arc. If unavoidable, weld outdoors with forced side-wind extraction and a proper P100/particulate welding respirator to stop zinc metal fume fever.',
        ],
      },
      {
        heading: 'First Aid for Arc Eye & Minor Thermal Burns',
        paragraphs: [
          'For minor skin burns, cool gently under clean running cool water for 10–20 minutes (no toothpaste, grease, or ice!). For suspected arc eye ("sand in the eyes" pain hours later), stay in a dark room, avoid rubbing eyes, place cool damp cloth over closed lids, and seek prompt medical eye drops.',
        ],
      },
    ],
    typesList: [
      { name: 'Shade 5 Goggles', description: 'Oxy-acetylene gas welding & flame cutting ONLY (NOT electric arc!).' },
      { name: 'Shade 10–12 Arc Helmet', description: 'Full-face shield protecting skin AND eyes from intense UV.' },
      { name: 'Respirator (P2/P3/N95)', description: 'Fits smoothly beneath helmet when welding confined or galvanized steel.' },
    ],
    characteristics: [
      'Exposed bare neck or wrists get blistering UV "sunburn" after only 10 minutes of arc welding.',
      'Always wear trouser legs OUTSIDE boot tops—never tucked inside where sparks drop onto socks!',
    ],
    advantages: [
      'Auto-darkening helmets boost accuracy by letting welders see exact start points before striking.',
    ],
    disadvantages: [
      'Low-cost cracked glass filters leak deadly invisible UV radiation right past dark dye.',
    ],
    table: {
      title: 'PPE Selection Matrix for Welding Processes',
      headers: ['Process', 'Minimum Eye Protection', 'Key Extra Hazard'],
      rows: [
        ['Oxy-Acetylene Gas Weld/Cut', 'Shade 5 gas goggles', 'Flashback & cylinder tips'],
        ['Stick Arc (60–150 A)', 'Shade 10 full-face helmet', 'Slag spatter & UV skin burn'],
        ['Heavy Stick / MIG (150–300 A)', 'Shade 11–12 helmet', 'Intense IR heat & loud noise'],
        ['Galvanized Steel Welding', 'Helmet + P100 fume respirator', 'Toxic zinc oxide fume fever'],
      ],
    },
    diagram: {
      title: 'Safe Breathing Zone vs. Rising Fume Plume',
      ascii:
        '       (TOXIC PLUME rises straight up!)\n' +
        '              ▲▲▲\n' +
        '    [Face] ◄──▲▲▲    (Side-wind blows smoke AWAY!)\n' +
        '   (Side!)   [ARC]\n' +
        '            ═══════',
      description: 'Leaning right over the puddle concentrates heavy metal smoke directly under the helmet.',
    },
    workedExamples: [
      {
        problem: 'A fabricator wears dark sunglasses and a synthetic nylon football jersey while tack-welding a galvanized steel frame in a closed corner shop. List FOUR severe violations.',
        steps: [
          '1. Sunglasses lack UV shade rating → instant arc eye burn.',
          '2. Nylon jersey melts violently into skin from one hot spark.',
          '3. Welding galvanized zinc unground in a closed room → toxic metal fume fever.',
          '4. Missing heavy leather gauntlet gloves, apron, and side ventilation.',
        ],
        answer: 'No Shade 10+ helmet, flammable nylon shirt, unground zinc fumes with zero ventilation, and missing leather gloves/apron.',
      },
    ],
    keyPoints: [
      'Never use Shade 5 gas goggles for electric arc welding—use Shade 10–12 full helmet.',
      'Grind off zinc galvanizing/paint before welding to stop toxic metal fume fever.',
      'Wear 100% cotton/leather clothing and tuck trousers OVER boot tops.',
    ],
    topicSummary: 'Proper filter shades, leather barriers, fume positioning, and zero synthetics protect welders’ eyes, lungs, and skin.',
    practiceQuestions: [
      { question: 'Which toxic illness results from inhaling white zinc-oxide fumes while welding galvanized steel?', options: ['Tetanus', 'Metal fume fever', 'Hypothermia', 'Dehydration'], answer: 'Metal fume fever', explanation: 'Grind zinc coating off edges and ventilate outdoors.' },
      { question: 'Why must synthetic fabrics like nylon or polyester NEVER be worn during welding?', options: ['They fade in sun', 'Hot sparks melt plastic fibres directly into skin causing severe burns', 'Too heavy', 'They absorb rust'], answer: 'Hot sparks melt plastic fibres directly into skin causing severe burns', explanation: 'Always choose heavy natural cotton or leather.' },
      { question: 'Why are trousers worn OVER welding boot tops instead of tucked inside?', options: ['Fashion', 'So falling hot sparks slide harmlessly down onto the floor instead of inside boots', 'Better balance', 'Cooler ankles'], answer: 'So falling hot sparks slide harmlessly down onto the floor instead of inside boots', explanation: 'Trapped sparks cause deep ankle burns fast.' },
      { question: 'Can dark Shade 5 oxy-acetylene gas goggles be used safely for electric stick arc welding?', options: ['Yes anytime', 'NO — electric arcs emit far brighter UV requiring Shade 10–12 full-face helmet', 'Only at night', 'Yes with sunglasses'], answer: 'NO — electric arcs emit far brighter UV requiring Shade 10–12 full-face helmet', explanation: 'Under-shaded lenses cause painful arc eye.' },
      { question: 'Best immediate first aid for a minor localized hot-metal skin burn is:', options: ['Rub toothpaste on it', 'Cool under clean running water for 10–20 minutes', 'Wrap in oily rag', 'Pop blisters immediately'], answer: 'Cool under clean running water for 10–20 minutes', explanation: 'Dissipates deep heat quickly without infection.' },
      { question: 'Where should the welder’s face sit relative to the rising smoke plume?', options: ['Directly inside the plume', 'To the side so fumes rise clear of the breathing zone', 'Pressing chin on steel', 'Behind the earth clamp'], answer: 'To the side so fumes rise clear of the breathing zone', explanation: 'Reduces inhaled heavy metal oxide exposure.' },
    ],
  },
  {
    id: 'sss-welding-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'First Term',
    order: 3,
    title: 'Ferrous/Non-Ferrous Fabrication Metals',
    summary: 'Weldability of mild steel, medium/high-carbon steel, stainless steel, cast iron, aluminium, and copper plus magnet/spark identification.',
    readMinutes: 12,
    introduction:
      'Every metal behaves differently under a 5,000 °C welding arc. Mild steel welds effortlessly straight off the rack, whereas cast iron cracks violently without preheat and aluminium hides a melting-point oxide skin.',
    definitions: [
      { term: 'Ferrous Metals', meaning: 'Iron-based alloys (mild steel, carbon steel, cast iron, stainless steel)—generally magnetic except austenitic stainless (304).' },
      { term: 'Non-Ferrous Metals', meaning: 'Metals containing little/no iron (aluminium, copper, brass, bronze)—always non-magnetic and rust-free.' },
      { term: 'Weldability', meaning: 'How easily a metal joins cleanly without cracking, porosity, or severe loss of strength.' },
      { term: 'Carbon Equivalent / Cracking', meaning: 'Higher carbon content hardens rapidly on cooling, causing brittle weld cracks unless preheated.' },
      { term: 'Oxide Layer (Al₂O₃)', meaning: 'Invisible tough skin on aluminium melting at ~2,050 °C while raw aluminium beneath melts at ~660 °C!' },
      { term: 'Spark Test', meaning: 'Touching unknown steel briefly to a grinder wheel to estimate carbon content from spark length and star bursts.' },
    ],
    formulas: [
      { label: 'Carbon vs. Weldability Rule', expression: 'Mild Steel (<0.25% C): Easy | Medium/High C (>0.4%): Preheat + Slow Cool', notes: 'Never quench hot welded structural steel in cold water—it creates brittle glass-like cracks!' },
    ],
    notes: [
      'Use a simple pocket magnet first: non-magnetic shiny sheet could be aluminium or 304 stainless steel—verify weight and spark before picking electrodes!',
    ],
    sections: [
      {
        heading: 'Identifying Unknown Scrap Metals',
        paragraphs: [
          'Mild steel yields long bright straw-yellow spark streamers with few forks. High-carbon tool steel sprays shorter dense sparks packed with bright bursting stars. Cast iron produces dull red-orange feathery bursts. Aluminium and brass emit zero grinding sparks and stay light or golden-yellow.',
        ],
      },
      {
        heading: 'Why Aluminium & Cast Iron Are Tricky',
        paragraphs: [
          'Cast iron is brittle and expands unevenly—weld short beads with nickel rods using preheat and slow ash cooling. Aluminium conducts heat rapidly away and forms stubborn oxide skin—brush clean with a dedicated stainless brush and use AC TIG or spool-gun MIG with pure argon.',
        ],
      },
    ],
    typesList: [
      { name: 'Mild / Low-Carbon Steel', description: 'Gates, trusses, tanks, window guards—easiest weldability.' },
      { name: 'Stainless Steel (304/316)', description: 'Food tanks, kitchen counters—resists rust; match 308/316 rod.' },
      { name: 'Aluminium Alloys', description: 'Lightweight frames, truck bodies, boats—needs argon shielding.' },
    ],
    characteristics: [
      'Stainless steel expands ~50% more than mild steel—use extra tack welds to control warping.',
      'Never contaminate stainless steel with carbon-steel wire brushes (causes rust spots!).',
    ],
    advantages: [
      'Matching exact filler rod chemistry prevents brittle cracked weld joints.',
    ],
    disadvantages: [
      'Trying to stick-weld thin aluminium with cheap mild steel rods fails catastrophically.',
    ],
    table: {
      title: 'Common Fabrication Metals Weldability Chart',
      headers: ['Metal', 'Magnet Test', 'Melting Point (°C)', 'Weldability / Tip'],
      rows: [
        ['Mild Steel (<0.25% C)', 'Strong pull', '~1,500', 'Excellent — E6013 / E7018'],
        ['Cast Iron', 'Strong pull', '~1,150–1,200', 'Hard — preheat + nickel rod'],
        ['Stainless (304)', 'Non-magnetic', '~1,400', 'Good — E308L + stainless brush'],
        ['Aluminium', 'Non-magnetic', '~660 (oxide 2,050!)', 'AC TIG / MIG + pure argon'],
      ],
    },
    diagram: {
      title: 'Aluminium Oxide Layer Challenge',
      ascii:
        '   === Thin Tough Al₂O₃ Oxide (melts @ 2,050 °C!) ===\n' +
        '   ░░░ Soft Bare Aluminium Metal (melts @ 660 °C!) ░░░\n' +
        '   (Must mechanically brush & clean electrically with AC TIG!)',
      description: 'Without cleaning oxide away, molten metal collapses inside a sagging un-fused crust.',
    },
    workedExamples: [
      {
        problem: 'A mechanic tries to patch a cracked cast-iron engine block quickly with regular mild-steel E6013 rods and pours water over the bead to cool it. What happens?',
        steps: [
          'Cast iron holds ~3% carbon and zero ductility.',
          'Rapid water quenching turns the heat-affected zone glass-hard and snaps wide cracks immediately.',
          'Proper method: Stop-drill crack ends, preheat evenly, weld short beads with nickel rod, peen gently, and cool slowly inside dry sand/blanket.',
        ],
        answer: 'Severe cracking along the weld edge from brittle hardened cast iron.',
      },
    ],
    keyPoints: [
      'Mild steel (<0.25% C) is the easiest most forgiving metal to weld.',
      'NEVER quench hot structural welds in cold water.',
      'Use dedicated stainless wire brushes on stainless steel and aluminium to prevent contamination.',
    ],
    topicSummary: 'Recognizing ferrous vs non-ferrous alloys lets fabricators match filler rods, preheat, and shielding gases cleanly.',
    practiceQuestions: [
      { question: 'Which common structural metal offers the EASIEST weldability with standard E6013 electrodes?', options: ['Cast iron', 'Low-carbon mild steel (<0.25% C)', 'High-carbon spring steel', 'Brass'], answer: 'Low-carbon mild steel (<0.25% C)', explanation: 'Low carbon stays ductile when cooling naturally.' },
      { question: 'Why is welding aluminium much trickier than welding mild steel?', options: ['It rusts rapidly red', 'Its thin surface oxide melts at ~2,050 °C while raw metal melts at ~660 °C', 'It is magnetic', 'Too heavy'], answer: 'Its thin surface oxide melts at ~2,050 °C while raw metal melts at ~660 °C', explanation: 'Requires thorough cleaning and AC argon shielding.' },
      { question: 'What happens if a hot welded medium-carbon steel bracket is plunged straight into cold water?', options: ['Gets stronger and flexible', 'Cracks become likely from rapid hardening and thermal shock', 'Turns stainless', 'Zero effect'], answer: 'Cracks become likely from rapid hardening and thermal shock', explanation: 'Allow welded parts to cool slowly in air.' },
      { question: 'Which quick workshop test helps distinguish high-carbon tool steel from mild steel?', options: ['Colour test only', 'Grinder spark test (star bursts)', 'Taste test', 'Floating in oil'], answer: 'Grinder spark test (star bursts)', explanation: 'Higher carbon explodes into bright branching spark stars.' },
      { question: 'Why should a regular mild-steel wire brush NOT be used to clean stainless steel welds?', options: ['Too soft', 'Embedded iron particles cause unsightly rust stains on stainless', 'Melts brush instantly', 'Wrong shape'], answer: 'Embedded iron particles cause unsightly rust stains on stainless', explanation: 'Always dedicate separate stainless-bristle brushes.' },
      { question: 'Which of these metals is NON-FERROUS and non-magnetic?', options: ['Mild steel angle iron', 'Cast iron vice', 'Aluminium sheet', 'Carbon steel rod'], answer: 'Aluminium sheet', explanation: 'Contains no iron base.' },
    ],
  },
  {
    id: 'sss-welding-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'First Term',
    order: 4,
    title: 'Measuring, Layout & Marking Out',
    summary: 'Steel rules, chalk lines, engineer’s squares, centre punches, scribers, soapstone markers, angle mitres (45°), and checking diagonal squareness.',
    readMinutes: 11,
    introduction:
      'Measure twice, cut once—because steel cannot be stretched back if cut 10 mm short! Crisp heat-resistant soapstone markings, true 90° squares, and equal diagonal checks turn frames, gates, and tank stands dead-square before a single final weld runs.',
    definitions: [
      { term: 'Soapstone / French Chalk', meaning: 'White mineral stick leaving heat-resistant visible lines on dark mill-scale steel even right next to cutting torches.' },
      { term: 'Scriber', meaning: 'Hardened sharp steel needle scratching fine permanent layout lines onto bright sheet metal.' },
      { term: 'Engineer’s Try Square', meaning: 'Precision L-shaped steel square verifying exact 90° edges across pipes and cut gussets.' },
      { term: 'Mitre Angle (45°)', meaning: 'Half-angle cut joining two corner bars cleanly into a neat sealed 90° picture-frame corner.' },
      { term: 'Diagonal Check', meaning: 'Measuring opposite corner-to-corner distances of a tacked frame; equal measurements prove true squareness!' },
      { term: 'Kerf Allowance', meaning: 'Width of metal vanished into sawdust/sparks by a hacksaw (~1 mm), chop saw (~2–3 mm), or plasma cutter.' },
    ],
    formulas: [
      { label: 'Diagonal Squareness Formula', expression: 'AC = BD = √(Length² + Width²)', notes: 'ALWAYS check frame diagonals AFTER tack-welding and BEFORE running full permanent welds!' },
    ],
    notes: [
      'Avoid thick wax carpenter pencils near cutting torches—heat melts them instantly into invisible smears; use soapstone or fine scribed witness dots!',
    ],
    sections: [
      {
        heading: 'Marking Repeated Parts Accurately',
        paragraphs: [
          'When cutting 20 identical gate pickets, avoid measuring Piece #1 → using it to trace #2 → using #2 to trace #3 (cumulative error grows rapidly!). Measure every piece from ONE master reference length or clamp a rigid stop-block onto the chop-saw bed.',
        ],
      },
      {
        heading: 'Tack-Weld & Square Workflow',
        paragraphs: [
          'Clamp frame members flat on a level welding table. Put tiny single tack welds at outside corners ONLY. Check diagonals AC and BD with a steel tape; gently tap the longer diagonal corner inward with a soft mallet until AC = BD, then tack inside faces securely.',
        ],
      },
    ],
    typesList: [
      { name: 'Steel Tape & Rule', description: 'Non-stretch accurate linear reading in mm.' },
      { name: 'Combination Square', description: 'Marks both 90° square lines and 45° mitres effortlessly.' },
      { name: 'Dividers / Trammel', description: 'Scribes large circular tank lids and bolt-hole pitch circles.' },
    ],
    characteristics: [
      'Measure from the 100 mm mark on worn tapes rather than a bent hook rivet.',
      'Light witness punch dots keep lines visible even after grinding dust.',
    ],
    advantages: [
      'Accurate fit-up leaves tiny even root gaps that weld 3× faster and stronger.',
    ],
    disadvantages: [
      'Wide sloppy flame-cut gaps waste heaps of expensive electrodes and distort gates wildly.',
    ],
    table: {
      title: 'Common Welding Layout Tools',
      headers: ['Tool', 'Surface Used On', 'Key Advantage'],
      rows: [
        ['Soapstone Marker', 'Dark hot-rolled steel / pipe', 'Resists high flame/arc heat'],
        ['Hardened Scriber', 'Bright sheet metal layout', 'Razor-fine ±0.5 mm accuracy'],
        ['Combination Square', 'Bars, SHS pipe, angle iron', 'Instant 90° & 45° checks'],
        ['Steel Tape', 'Full door/gate frame diagonals', 'Confirms exact squareness'],
      ],
    },
    diagram: {
      title: 'Stop-Block Cut & 45° Corner Mitre Check',
      ascii:
        '     45°\\      /45°   (Total 90° corner!)\n' +
        '     ┌───┴────┴───┐\n' +
        '     │  AC == BD  │   <- Check diagonals BEFORE full weld!\n' +
        '     └────────────┘',
      description: 'Two clean 45° cuts seal square hollow pipes neatly so rainwater cannot enter open tube ends.',
    },
    workedExamples: [
      {
        problem: 'A fabricator tacks a rectangular security gate measuring 1,200 mm wide × 1,600 mm high. What diagonal length confirms the frame is dead-square?',
        steps: [
          'D = √(1,200² + 1,600²).',
          'Using 3–4–5 ratio (×400): 3×400=1,200; 4×400=1,600 → 5×400 = 2,000 mm.',
        ],
        answer: 'Both diagonals must measure exactly 2,000 mm (2.00 m).',
      },
    ],
    keyPoints: [
      'Use soapstone for hot/dark steel cutting lines; use scribers for precision sheet layout.',
      'Check equal frame diagonals AFTER tacking and BEFORE full welding.',
      'Use a single fixed stop-block for batch cutting to eliminate cumulative error.',
    ],
    topicSummary: 'Heat-resistant marking, 45° mitres, stop-blocks, and equal diagonal checks ensure tight strong welded assemblies.',
    practiceQuestions: [
      { question: 'Which marker creates heat-resistant visible lines on dark steel near oxy-fuel torches?', options: ['Wax crayon', 'Soapstone (French chalk)', 'Watercolour pen', 'Soft chalk dust'], answer: 'Soapstone (French chalk)', explanation: 'Withstands intense heat without melting or burning off.' },
      { question: 'Why should fabricators measure BOTH diagonals after tack-welding a rectangular frame?', options: ['To weigh steel', 'Equal diagonals verify true 90° squareness before final permanent welds', 'To count bars', 'To find volume'], answer: 'Equal diagonals verify true 90° squareness before final permanent welds', explanation: 'Fixing twisted frames AFTER full welding requires cutting apart.' },
      { question: 'A rectangular frame is 900 mm × 1,200 mm. Exact diagonal length when square is:', options: ['1,350 mm', '1,500 mm', '1,800 mm', '2,100 mm'], answer: '1,500 mm', explanation: '3–4–5 multiple (×300): 1,500 mm.' },
      { question: 'What is the main advantage of clamping a rigid stop-block when cutting 15 identical gate bars?', options: ['Sharper blade', 'Eliminates cumulative measurement drift across pieces', 'Zero sparks', 'Saves electricity'], answer: 'Eliminates cumulative measurement drift across pieces', explanation: 'Every bar references one fixed master length.' },
      { question: 'Two bars cut at what matching angle meet cleanly to form a closed 90° mitred box corner?', options: ['30°', '45°', '60°', '90°'], answer: '45°', explanation: '45° + 45° = 90° with sealed hollow ends.' },
      { question: 'Why do wide uneven cut gaps hurt welded fabrication quality?', options: ['Stronger welds', 'Waste filler rods, trap slag, and cause heavy shrinkage distortion', 'Cooler table', 'Faster painting'], answer: 'Waste filler rods, trap slag, and cause heavy shrinkage distortion', explanation: 'Tight fit-up makes strong fast distortion-free welds.' },
    ],
  },
  {
    id: 'sss-welding-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'First Term',
    order: 5,
    title: 'Cutting: Hacksaw, Shear & Oxy-Fuel',
    summary: 'Comparing cold cutting (hacksaw, abrasive chop saw, tin snips, guillotine) vs thermal cutting (oxy-acetylene torch, plasma), plus kerf and burr removal.',
    readMinutes: 12,
    introduction:
      'Every welded structure starts by cutting raw 6 m bars and flat plates accurately to size. Choosing the right cutting tool saves hours of grinding, controls spark hazards, and leaves crisp square edges ready for tight weld fit-up.',
    definitions: [
      { term: 'Abrasive Chop Saw', meaning: 'High-speed thin cut-off wheel slicing square hollow pipes, angle iron, and solid bar swiftly.' },
      { term: 'Guillotine / Bench Shear', meaning: 'Long heavy mechanical blade shearing flat sheet metal cleanly with zero sparks or heat warp.' },
      { term: 'Oxy-Fuel Cutting Torch', meaning: 'Thermal torch heating mild steel to bright red ignition (~900 °C) then blasting pure oxygen jet to oxidize and blow molten iron away.' },
      { term: 'Plasma Cutter', meaning: 'Superheated ionized compressed-air jet cutting mild steel, stainless, AND aluminium cleanly at high speed.' },
      { term: 'Dross / Burr', meaning: 'Sharp raised metal ridge left beneath sheared or torch-cut plates—grind/file clean before handling!' },
      { term: 'Heat-Affected Zone (HAZ)', meaning: 'Metal margin beside a torch cut hardened or discoloured by extreme cutting heat.' },
    ],
    formulas: [
      { label: 'Oxy-Fuel Cutting Condition', expression: 'Oxy-Acetylene Cuts Mild/Carbon Steel — NOT Stainless or Aluminium!', notes: 'Stainless & aluminium oxides refuse to burn away in an oxygen jet; use plasma or mechanical shear instead!' },
    ],
    notes: [
      'Always let abrasive chop-saw wheels drop smoothly under light steady pressure—forcing sideways twists can explode thin wheels dangerously!',
    ],
    sections: [
      {
        heading: 'How Oxy-Acetylene Cutting Actually Works',
        paragraphs: [
          'Contrary to common belief, oxy-fuel cutting does NOT simply melt steel—it BURNS iron chemically! Outer preheat flames warm steel to bright cherry (~900 °C). Pressing the cutting-oxygen lever blasts high-pressure pure O₂, rapidly oxidizing iron into liquid iron-oxide slag blown straight out the bottom kerf.',
        ],
      },
      {
        heading: 'Cold vs. Thermal Edge Preparation',
        paragraphs: [
          'Mechanical shears and hacksaws create zero heat distortion or hardened edges—perfect for thin sheet panels. After oxy-fuel cutting thick plates, chip clinging bottom dross slag off and lightly grind smooth so clean shiny metal enters the weld puddle.',
        ],
      },
    ],
    typesList: [
      { name: 'Tin Snips / Guillotine', description: 'Zero-spark clean sheet cutting up to ~3 mm mild steel.' },
      { name: 'Hacksaw / Cold Bandsaw', description: 'Accurate square low-noise cuts on solid bar & pipes.' },
      { name: 'Oxy-Fuel Torch', description: 'Thick mild steel plates (6–100+ mm) & site demolition.' },
      { name: 'Plasma Cutter', description: 'Fast clean curve cuts on steel, stainless, AND aluminium.' },
    ],
    characteristics: [
      'Hacksaw blades cut ONLY on the forward push stroke (18–24 TPI mild steel; 32 TPI thin pipe).',
      'Always clamp work rigidly so blades never bind and snap.',
    ],
    advantages: [
      'Thermal cutting handles curved thick steel gussets impossible with manual hacksaws.',
    ],
    disadvantages: [
      'Abrasive chop saws scatter heavy shower sparks—clear flammable rags far away.',
    ],
    table: {
      title: 'Steel Cutting Methods Comparison',
      headers: ['Method', 'Best Thickness', 'Cuts Aluminium/Stainless?'],
      rows: [
        ['Hacksaw / Tin Snips', 'Thin sheet – 25 mm', 'Yes (spark-free)'],
        ['Abrasive Chop Saw', 'Pipes / angle iron', 'No (clogs / contaminates)'],
        ['Oxy-Acetylene Torch', '6 – 100+ mm mild steel', 'NO (iron oxidation only)'],
        ['Plasma Cutter', '1 – 25+ mm', 'YES (all conductive metals)'],
      ],
    },
    diagram: {
      title: 'Oxy-Fuel Cutting Kerf Action',
      ascii:
        '      [Torch Nozzle]\n' +
        '     Preheat  │  O₂ Jet (pure!)\n' +
        '      Flames  ▼\n' +
        '    ══════════ │ ══════════  Mild Steel Plate\n' +
        '               ▼ (Liquid Oxide Slag + Dross blown clear!)',
      description: 'Preheat flame triggers ignition; central oxygen jet oxidizes steel rapidly through the full plate.',
    },
    workedExamples: [
      {
        problem: 'A fabricator needs curved ornamental brackets cut from 8 mm stainless steel plate. Should he pick an oxy-acetylene cutting torch or a plasma cutter?',
        steps: [
          'Stainless steel contains chromium creating high-melting chromium oxide that stops oxy-fuel burning.',
          'Plasma cutting melts and blasts ANY electrically conductive metal cleanly regardless of oxide chemistry.',
        ],
        answer: 'Plasma cutter (oxy-fuel cutting works only on carbon/mild steel).',
      },
    ],
    keyPoints: [
      'Oxy-fuel cutting oxidizes iron—it cuts mild/carbon steel, NOT stainless or aluminium.',
      'Plasma cutters slice steel, stainless, and aluminium rapidly.',
      'Always remove sharp burrs and bottom dross slag cleanly before welding.',
    ],
    topicSummary: 'Matching hacksaws, shears, chop saws, oxy-fuel, and plasma cutters to thickness and alloy gives crisp safe prep edges.',
    practiceQuestions: [
      { question: 'Which metal can NOT be cleanly cut using a standard oxy-acetylene cutting torch?', options: ['Mild steel plate', 'Carbon steel beam', 'Aluminium sheet', 'Low-alloy steel angle'], answer: 'Aluminium sheet', explanation: 'Refractory aluminium oxide prevents iron-style oxygen burning.' },
      { question: 'Which thermal process smoothly slices mild steel, stainless steel, AND aluminium?', options: ['Oxy-fuel torch', 'Plasma cutter', 'Hand file', 'Putty knife'], answer: 'Plasma cutter', explanation: 'Ionized high-temp arc blows away any conductive molten alloy.' },
      { question: 'What sharp raised slag ridge hangs underneath a torch-cut steel plate and must be chipped off?', options: ['Flashing', 'Dross', 'Undercut', 'Flux'], answer: 'Dross', explanation: 'Solidified oxide beads interfere with clean weld fit-up.' },
      { question: 'Which cutting method cuts flat sheet metal up to ~3 mm cleanly with ZERO heat or sparks?', options: ['Abrasive chop saw', 'Guillotine / mechanical shear', 'Oxy-acetylene torch', 'Plasma arc'], answer: 'Guillotine / mechanical shear', explanation: 'Cold shearing creates zero HAZ warping.' },
      { question: 'What chemical mechanism allows an oxy-fuel torch to slice straight through thick steel?', options: ['Pure boiling water', 'Rapid oxidation (burning) of heated iron by a pure oxygen jet', 'Laser magnetism', 'Acid dissolving'], answer: 'Rapid oxidation (burning) of heated iron by a pure oxygen jet', explanation: 'Cutting lever releases pure high-pressure O₂.' },
      { question: 'Which blade pitch suits cutting thin-walled hollow square steel tubing by hand hacksaw?', options: ['6 TPI coarse', '14 TPI', '32 TPI fine', 'Wood rip teeth'], answer: '32 TPI fine', explanation: 'Keeps ≥3 teeth contacting thin walls so teeth do not snag and strip.' },
    ],
  },
  {
    id: 'sss-welding-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'First Term',
    order: 6,
    title: 'Basic Weld Joints (Butt, Lap, Tee)',
    summary: 'Five fundamental AWS/ISO weld joints (Butt, Lap, Tee, Corner, Edge), fillet vs groove welds, root gap, bevelling, and weld toe geometry.',
    readMinutes: 12,
    introduction:
      'Every complex bridge girder, water tank, or burglar-proof gate breaks down into just FIVE simple weld joint shapes. Preparing clean mating edges (square vs V-bevel) gives full load-bearing strength with minimal distortion.',
    definitions: [
      { term: 'Butt Joint', meaning: 'Two plates placed flat edge-to-edge in the same plane; strongest neat profile when fully penetrated.' },
      { term: 'Lap Joint', meaning: 'One plate overlapping slightly atop the other—easy fit-up, common for sheet metal tanks and patch plates.' },
      { term: 'Tee (T) Joint', meaning: 'One plate meeting another perpendicular at 90° forming a "T", joined with triangular fillet welds.' },
      { term: 'Corner Joint', meaning: 'Two edges meeting at 90° L-shape forming frame boxes, cabinets, and rectangular tanks.' },
      { term: 'Edge Joint', meaning: 'Two parallel plates lying side-by-side welded along their flush end edges (low load capacity).' },
      { term: 'Fillet vs. Groove Weld', meaning: 'Fillet = triangular cross-section joining right-angle/lap faces; Groove = fills prepared V/U channel between butt edges.' },
    ],
    formulas: [
      { label: 'Fillet Weld Throat Thickness', expression: 'Effective Throat (t) ≈ 0.707 × Leg Length (z)', notes: 'For a 6 mm equal-leg fillet weld, true narrowest load throat ≈ 0.707 × 6 = 4.24 mm!' },
    ],
    notes: [
      'On thick steel (>6 mm), square butt edges prevent full arc penetration—grind a 60° V-bevel leaving a ~2 mm root face and ~2 mm root gap!',
    ],
    sections: [
      {
        heading: 'Choosing the Right Joint for Load Strength',
        paragraphs: [
          'Double-sided full-penetration butt joints carry heavy tension and fatigue best with zero sharp notch corners. Fillet welds on Tee and Lap joints require no costly bevelling and assemble rapidly on site—remember to weld both sides when resisting bending leverage!',
        ],
      },
      {
        heading: 'Importance of Root Gap & Cleanliness',
        paragraphs: [
          'Leave a controlled small gap (~1–2 mm on thick plates) so molten weld metal penetrates right to the bottom root face. Grind away paint, rust, and oil 25 mm back from both sides so gas bubbles (porosity) never ruin strength.',
        ],
      },
    ],
    typesList: [
      { name: 'Square / V-Groove Butt', description: 'In-line pipes, tank shells, pressure vessels.' },
      { name: 'Fillet Tee Joint', description: 'Brackets, stiffener ribs, base plates, trusses.' },
      { name: 'Lap Joint', description: 'Sheet patching, roof overlaps, easy alignment.' },
    ],
    characteristics: [
      'Concave or flat smooth fillets handle fatigue better than lumpy bulging convex beads.',
      'Edge joints carry light sealing loads only—never high structural tension.',
    ],
    advantages: [
      'Five universal geometries cover virtually every fabricated steel object on earth.',
    ],
    disadvantages: [
      'Single-sided Tee joints snap easily if bent away from the welded side.',
    ],
    table: {
      title: 'The Five Fundamental Weld Joints',
      headers: ['Joint Type', 'Plate Alignment', 'Typical Weld Used'],
      rows: [
        ['Butt', 'Coplanar edge-to-edge (180°)', 'Square or V-groove'],
        ['Tee (T)', 'Perpendicular (90°)', 'Single or double fillet'],
        ['Lap', 'Overlapping parallel', 'Fillet along overlap edge(s)'],
        ['Corner', 'L-shaped edges (90°)', 'Outside groove / inside fillet'],
        ['Edge', 'Side-by-side flush', 'Light seal weld (low load)'],
      ],
    },
    diagram: {
      title: 'Five Basic Weld Joint Shapes',
      ascii:
        '   BUTT:  ──┼──     LAP:   ────┐       TEE:    │\n' +
        '                          └────             ─┴─\n' +
        '   CORNER: ┌──      EDGE:  ══ (side-by-side flush)',
      description: 'Groove welds fill in-line butt gaps; triangular fillets weld intersecting lap/tee surfaces.',
    },
    workedExamples: [
      {
        problem: 'Calculate the theoretical throat thickness (t) of an equal-leg 8 mm fillet weld connecting a heavy beam base plate.',
        steps: [
          't = 0.707 × leg length (z).',
          't = 0.707 × 8 mm = 5.66 mm.',
        ],
        answer: 'Approx. 5.66 mm effective throat thickness.',
      },
    ],
    keyPoints: [
      'Memorize the 5 joints: Butt, Lap, Tee, Corner, and Edge.',
      'Effective fillet throat = 0.707 × Leg Length.',
      'Bevel butt plates thicker than ~6 mm so weld metal penetrates fully to the root.',
    ],
    topicSummary: 'Proper joint selection, edge bevelling, clean gaps, and correct throat sizing determine structural weld strength.',
    practiceQuestions: [
      { question: 'Which joint aligns two steel plates perpendicular to each other like the letter "T"?', options: ['Butt joint', 'Lap joint', 'Tee joint', 'Edge joint'], answer: 'Tee joint', explanation: 'Joined with triangular fillet welds along the intersection.' },
      { question: 'Calculate the theoretical throat thickness of a 10 mm equal-leg fillet weld.', options: ['5.0 mm', '7.07 mm', '10.0 mm', '14.1 mm'], answer: '7.07 mm', explanation: '0.707 × 10 mm = 7.07 mm.' },
      { question: 'Why are plates thicker than ~6 mm ground into a V-bevel before butt welding?', options: ['To waste steel', 'To allow full molten penetration right down to the bottom root', 'To lower strength', 'For decoration'], answer: 'To allow full molten penetration right down to the bottom root', explanation: 'Square thick butts leave weak un-welded inner centres.' },
      { question: 'Which weld joint overlaps one plate face slightly atop the other?', options: ['Butt', 'Lap', 'Corner', 'Edge'], answer: 'Lap', explanation: 'Easy alignment for sheet patches and tanks.' },
      { question: 'Which basic joint has the LOWEST load capacity and serves mainly for light sealing?', options: ['Full-penetration butt', 'Double-fillet tee', 'Edge joint', 'Heavy V-groove corner'], answer: 'Edge joint', explanation: 'Minimal throat resists tearing leverage poorly.' },
      { question: 'What happens if a single-sided Tee joint is bent toward the un-welded rear side?', options: ['Stronger hold', 'Acts like a pry lever snapping the weld rapidly', 'Becomes a butt joint', 'Zero stress'], answer: 'Acts like a pry lever snapping the weld rapidly', explanation: 'Weld both sides or use full penetration on loaded tees.' },
    ],
  },
  {
    id: 'sss-welding-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'First Term',
    order: 7,
    title: 'Welding Positions (Flat, Hor., Vert., OH)',
    summary: 'ISO/AWS position codes (1G/1F Flat, 2G/2F Horizontal, 3G/3F Vertical, 4G/4F Overhead) and gravity control techniques.',
    readMinutes: 11,
    introduction:
      'Gravity loves pulling liquid steel downward! Welding flat on a workbench feels easy, while running an overhead weld upside-down beneath a trailer demands tighter arc gaps, lower amperage, and faster rod manipulation so molten metal freezes instantly instead of dripping onto your helmet.',
    definitions: [
      { term: 'Flat Position (1G / 1F)', meaning: 'Welding straight down onto the top horizontal face—easiest and fastest with maximum weld deposition.' },
      { term: 'Horizontal Position (2G / 2F)', meaning: 'Weld seam runs horizontally along a vertical wall/plate face; gravity pulls liquid slightly toward lower edge.' },
      { term: 'Vertical Position (3G / 3F)', meaning: 'Weld runs straight vertically UP (deep penetration) or DOWN (fast thin sheet).' },
      { term: 'Overhead Position (4G / 4F)', meaning: 'Welding upside-down from underneath—hardest position demanding lowest safe current and tightest arc!' },
      { term: 'G vs. F Suffix', meaning: 'G = Groove weld (butt); F = Fillet weld (tee/lap/corner).' },
      { term: 'Whip & Pause / Weave', meaning: 'Controlled side-to-side or slight stepped rod motion allowing molten shelves to cool slightly in vertical/overhead passes.' },
    ],
    formulas: [
      { label: 'Gravity Amp Adjustment Rule', expression: 'Reduce Amperage ~10–15% for Vertical-Up & Overhead vs Flat!', notes: 'Keeping the weld pool smaller lets surface tension overpower gravity so puddles freeze cleanly overhead.' },
    ],
    notes: [
      'Always rotate and reposition loose frames onto a workbench so you can weld FLAT (1G/1F) whenever physically possible—better quality, faster speed, zero neck strain!',
    ],
    sections: [
      {
        heading: 'Vertical-Up vs. Vertical-Down',
        paragraphs: [
          'Vertical-UP (bottom to top) preheats slightly ahead and builds strong deep-penetration structural fillets on thick steel (>3 mm). Vertical-DOWN (top to bottom) runs fast keeping a tiny thin bead ideal for thin sheet steel (1–2 mm) without burning holes—avoid vert-down for heavy structural beams using ordinary rods unless specified (e.g., E6010 pipelines).',
        ],
      },
      {
        heading: 'Mastering Overhead Safety & Control',
        paragraphs: [
          'Hold a razor-tight short arc (~1.5–2 mm), angle electrode slightly forward, drop current ~10–15%, stand slightly off to the side—never directly under dripping sparks!—and wear buttoned leather collar, cap, and ear plugs.',
        ],
      },
    ],
    typesList: [
      { name: '1G / 1F (Flat)', description: 'Highest speed, easiest learning, gravity helps fill pool.' },
      { name: '2G / 2F (Horizontal)', description: 'Hold rod slightly lower (~40° from bottom plate) to prevent undercut.' },
      { name: '3G / 3F (Vertical)', description: 'Structural thick steel → weld UP; thin sheet → weld DOWN.' },
      { name: '4G / 4F (Overhead)', description: 'Hardest; small pool, tight arc, full head/ear protection.' },
    ],
    characteristics: [
      'Surface tension holds small liquid beads safely upside-down overhead.',
      'Large glowing oversized pools ALWAYS sag or fall out of position.',
    ],
    advantages: [
      'All-position welding ability unlocks oil-pipeline, shipyard, and structural site jobs.',
    ],
    disadvantages: [
      'Overhead welding triples fatigue and spatter burn risk.',
    ],
    table: {
      title: 'AWS / Standard Welding Position Codes',
      headers: ['Code', 'Position Name', 'Relative Difficulty'],
      rows: [
        ['1G / 1F', 'Flat (Downhand)', 'Easiest (best deposition)'],
        ['2G / 2F', 'Horizontal', 'Moderate (watch lower sag)'],
        ['3G / 3F', 'Vertical (Up / Down)', 'Challenging (gravity fight)'],
        ['4G / 4F', 'Overhead (Upside-down)', 'Hardest (smallest puddle)'],
      ],
    },
    diagram: {
      title: 'Four Plate Welding Positions',
      ascii:
        '   1G Flat:      ═══▼═══       2G Horiz.:   ║ ──► (across wall)\n' +
        '   3G Vertical:  ║ ▲ (UP!)     4G Overhead: ═══▲═══ (underneath!)',
      description: 'As position progresses 1 → 4, gravity demands tighter arcs and lower amperage.',
    },
    workedExamples: [
      {
        problem: 'A fabricator normally welds 6 mm Tee joints flat (1F) at 110 A. He must weld the exact same steel overhead (4F) under a roof beam. Adjust current and technique.',
        steps: [
          'Drop current ~10–15%: ~95–100 A keeps the molten pool small and fast-freezing.',
          'Hold a very tight short arc (~1.5–2 mm) so arc force pushes metal up into the root.',
          'Wear skull cap, ear plugs, full leather sleeves, and stand clear of drop path.',
        ],
        answer: 'Reduce amperage to ~95–100 A, hold tight short arc, make small fast-freezing beads with full spark PPE.',
      },
    ],
    keyPoints: [
      'Always weld FLAT (1G/1F) when work can be safely positioned on a bench.',
      'Code G = Groove (butt); F = Fillet (tee/lap/corner); 4G/4F = Overhead.',
      'Reduce amperage ~10–15% for vertical-up and overhead to beat gravity.',
    ],
    topicSummary: 'Understanding position codes and taming gravity through amperage and short-arc control enables strong all-position welds.',
    practiceQuestions: [
      { question: 'Which AWS welding position code represents a flat (downhand) fillet weld?', options: ['1F', '2G', '3F', '4G'], answer: '1F', explanation: '1 = Flat; F = Fillet.' },
      { question: 'Which welding position is universally the HARDEST due to gravity pulling molten metal downward?', options: ['1G Flat', '2F Horizontal', '3F Vertical down', '4G/4F Overhead'], answer: '4G/4F Overhead', explanation: 'Requires small fast-freezing pools and tight short arcs.' },
      { question: 'How should amperage generally be adjusted when switching from Flat (1F) to Overhead (4F) on the same plate?', options: ['Doubled', 'Increased 30%', 'Reduced ~10–15%', 'No change needed'], answer: 'Reduced ~10–15%', explanation: 'Smaller cooler puddles freeze fast via surface tension.' },
      { question: 'Why is Vertical-UP generally preferred over Vertical-DOWN for thick structural beams (>5 mm)?', options: ['Faster speed only', 'Gives deeper penetration and thicker strong throat build-up', 'Uses zero electricity', 'Zero sparks'], answer: 'Gives deeper penetration and thicker strong throat build-up', explanation: 'Downward passes run too thin on heavy joints.' },
      { question: 'In the code "3G", what does the letter "G" indicate?', options: ['Gas only', 'Groove (butt) weld', 'Galvanized steel', 'Ground clamp'], answer: 'Groove (butt) weld', explanation: 'G = Groove; F = Fillet.' },
      { question: 'Which physical force lets a tiny molten weld pool hang briefly upside-down without dripping off?', options: ['Magnetism', 'Surface tension (+ arc force)', 'Wind pressure', 'Paint viscosity'], answer: 'Surface tension (+ arc force)', explanation: 'Hold small bead and short arc so metal solidifies instantly.' },
    ],
  },
  {
    id: 'sss-welding-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'First Term',
    order: 8,
    title: 'Arc Welding Equipment & Polarity',
    summary: 'Transformer AC vs inverter DC machines, cables, electrode holders, earth clamps, DCEP (reverse) vs DCEN (straight) polarity, and maintenance.',
    readMinutes: 12,
    introduction:
      'Choosing AC vs DC and hooking cables up to the right positive/negative terminals transforms arc smoothness, heat distribution, and penetration dramatically. Matching machine polarity to each electrode stops wild spatter instantly.',
    definitions: [
      { term: 'AC Transformer Welder', meaning: 'Rugged heavy copper/iron machine outputting alternating current (polarity flips 50×/s); low cost, handles basic E6013 well.' },
      { term: 'DC Inverter Welder', meaning: 'Compact lightweight electronic machine outputting smooth direct current—superior arc stability, portable, energy-efficient.' },
      { term: 'DCEP (Reverse Polarity)', meaning: 'Electrode cable in POSITIVE (+), Earth clamp in NEGATIVE (−): pushes ~70% of heat into electrode/deep penetration.' },
      { term: 'DCEN (Straight Polarity)', meaning: 'Electrode cable in NEGATIVE (−), Earth clamp in POSITIVE (+): pushes ~70% heat into workpiece—fast shallow thin-sheet welds.' },
      { term: 'Arc Blow', meaning: 'Annoying magnetic pull deflecting a DC arc sideways near plate ends/corners (AC eliminates arc blow!).' },
      { term: 'Chipping Hammer & Wire Brush', meaning: 'Essential post-weld hand tools knocking cold flux slag free and polishing bright clean metal.' },
    ],
    formulas: [
      { label: 'DC Heat Split Rule', expression: '~2/3 Heat Goes to the POSITIVE (+) Terminal Side in DC Welding', notes: 'Wait—check electrode box label! E7018 & E6010 normally run DCEP (+); E6013 runs AC or either DC polarity.' },
    ],
    notes: [
      'Always keep earth clamp connected directly to the workpiece (never through rusty hinges or car bearings—current damages bearings silently!).',
    ],
    sections: [
      {
        heading: 'AC vs. DC Inverter Machines in Nigeria',
        paragraphs: [
          'Traditional oil/air-cooled AC boxes survive brutal site voltage spikes but weigh 30–60 kg and cannot weld many specialty rods smoothly. Modern DC inverters weigh 4–8 kg, run comfortably on portable generators (with voltage protection), start arcs effortlessly, and weld stainless/low-hydrogen E7018 cleanly.',
        ],
      },
      {
        heading: 'Cable Sizing & Connection Care',
        paragraphs: [
          'Inspect rubber insulation weekly—never wrap frayed live cable with household PVC tape (replace or use proper rated lug sleeves). Tighten twist-lock Dinse connectors firmly so loose joints never overheat and melt plugs.',
        ],
      },
    ],
    typesList: [
      { name: 'DCEP (Electrode +)', description: 'Deep penetration; standard for E6010, E7018, and most stick rods.' },
      { name: 'DCEN (Electrode −)', description: 'Shallower melting; ideal for thin sheet steel & DC TIG.' },
      { name: 'AC (Alternating)', description: 'Zero arc blow; rugged workshop transformer standard for E6013.' },
    ],
    characteristics: [
      'Keep welding inverter cooling vents dust-free by blowing dry compressed air monthly.',
      'Coil cables loosely—never yank machines across shop floors by the leads.',
    ],
    advantages: [
      'DC inverters offer buttery stable starts and crisp stainless/structural capability.',
    ],
    disadvantages: [
      'Cheap unshielded inverters fail quickly on unstable dirty generator surges without AVR protection.',
    ],
    table: {
      title: 'Polarity Settings Comparison (DC Stick)',
      headers: ['Polarity', 'Electrode Plug', 'Work Clamp', 'Typical Effect / Use'],
      rows: [
        ['DCEP (Reverse)', 'Positive (+)', 'Negative (−)', 'Deep penetration (E6010, E7018)'],
        ['DCEN (Straight)', 'Negative (−)', 'Positive (+)', 'High rod melt, shallow (thin sheet)'],
        ['AC', 'No +/− needed', 'Interchangeable', 'Zero arc blow (general E6013)'],
      ],
    },
    diagram: {
      title: 'DCEP (Reverse Polarity) Hook-Up',
      ascii:
        '   ┌───────────────────┐\n' +
        '   │  DC Welder        │\n' +
        '   │   (+)       (−)   │\n' +
        '   └───┼──────────┼────┘\n' +
        '       │          │\n' +
        '   [Holder]   [Earth Clamp] ──► Clean Bare Steel!',
      description: 'Swapping (+) and (−) Dinse plugs flips heat focus instantly between electrode and base plate.',
    },
    workedExamples: [
      {
        problem: 'A welder plugs a TIG torch (DCEN required) into the POSITIVE (+) terminal by mistake. What happens immediately?',
        steps: [
          'DCEP directs ~70% of arc heat straight into the delicate pointed tungsten electrode!',
          'The tungsten tip melts into a glowing useless ball within 1 second.',
          'Swap cables so the TIG torch sits on NEGATIVE (−) (DCEN) and work clamp on POSITIVE (+).',
        ],
        answer: 'Overheated melted tungsten tip; correct immediately to DCEN (torch on Negative −).',
      },
    ],
    keyPoints: [
      'DCEP = Electrode (+), Earth (−): standard deep penetration for E7018/E6010.',
      'DCEN = Electrode (−), Earth (+): standard for thin sheet & DC TIG.',
      'Never attach earth clamps through wheel bearings or painted rusty joints.',
    ],
    topicSummary: 'Understanding AC vs DC inverters, DCEP/DCEN heat balance, and safe cable upkeep unlocks peak welding performance.',
    practiceQuestions: [
      { question: 'In DCEP (reverse polarity) stick welding, which terminal holds the electrode holder cable?', options: ['Positive (+)', 'Negative (−)', 'Earth ground pin', 'Neutral AC'], answer: 'Positive (+)', explanation: 'Electrode Positive delivers deeper strong penetration.' },
      { question: 'Which polarity is normally required for DC TIG welding of mild/stainless steel to keep the tungsten tip cool?', options: ['DCEP (Electrode +)', 'DCEN (Electrode −)', 'AC only', 'No earth clamp'], answer: 'DCEN (Electrode −)', explanation: 'Concentrates ~70% heat into the steel workpiece instead of tungsten.' },
      { question: 'What is the main advantage of AC welding over DC when welding deep inside corners of thick steel plates?', options: ['Lighter machine weight', 'Eliminates magnetic arc blow deflection', 'Higher sparks', 'Brighter UV'], answer: 'Eliminates magnetic arc blow deflection', explanation: 'Alternating direction cancels static magnetic drift.' },
      { question: 'Why should an earth clamp NEVER be attached across vehicle wheel bearings?', options: ['Weak grip', 'Welding current arcs across grease races ruining steel balls', 'Too loud', 'Melts paint only'], answer: 'Welding current arcs across grease races ruining steel balls', explanation: 'Always clamp directly onto bare frame steel near the weld.' },
      { question: 'What is the safest maintenance step for dusty DC inverter cooling vents?', options: ['Spray water inside', 'Blow gently with clean dry compressed air (power unplugged)', 'Seal vents with tape', 'Pour motor oil'], answer: 'Blow gently with clean dry compressed air (power unplugged)', explanation: 'Conductive grinding dust shorts sensitive circuit boards.' },
      { question: 'What do loose Dinse cable plug connections cause during high-amp welding?', options: ['Cooler cables', 'Overheating, voltage drop, and melted sockets', 'Stronger penetration', 'Quieter arc'], answer: 'Overheating, voltage drop, and melted sockets', explanation: 'High contact resistance dissipates fierce I²R heat.' },
    ],
  },
];
