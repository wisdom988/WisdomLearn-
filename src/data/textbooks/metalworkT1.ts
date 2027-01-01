import type {ExtraSubjectTopic} from '../../types';

export const METALWORK_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-metalwork-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'First Term',
    order: 1,
    title: 'Ferrous & Non-Ferrous Metals Overview',
    summary: 'Classification of engineering metals, iron-based vs non-iron alloys, mechanical properties, and industrial uses in Nigeria.',
    readMinutes: 13,
    introduction:
      'From highway bridges and cooking pots to aircraft frames and electrical cables, metalwork relies on selecting the right alloy for the load, heat, and corrosion environment. Metals split into two grand families: ferrous (iron-bearing) and non-ferrous (iron-free).',
    definitions: [
      { term: 'Ferrous Metal', meaning: 'Any metal or alloy containing iron as its principal element (e.g., steel, cast iron).' },
      { term: 'Non-Ferrous Metal', meaning: 'Any metal containing little or no iron (e.g., aluminium, copper, brass, bronze, zinc).' },
      { term: 'Alloy', meaning: 'A mixture of two or more elements (at least one metal) engineered to improve strength or corrosion resistance.' },
      { term: 'Ductility', meaning: 'The ability of a metal to be drawn out into thin wires without breaking.' },
      { term: 'Malleability', meaning: 'The ability of a metal to be hammered or rolled into thin flat sheets without cracking.' },
      { term: 'Toughness', meaning: 'Resistance to sudden impact or shock loading without shattering.' },
    ],
    notes: [
      'A simple workshop magnet test separates most ferrous metals (magnetic) from non-ferrous metals (non-magnetic).',
    ],
    sections: [
      {
        heading: 'Core Mechanical Properties',
        paragraphs: [
          'Engineers compare metals using hardness (scratch/wear resistance), toughness (impact absorption), tensile strength (pulling resistance), brittleness (shattering easily), elasticity, and conductivity. Matching property to job prevents catastrophic part failure.',
        ],
      },
      {
        heading: 'Everyday Nigerian Industrial Examples',
        paragraphs: [
          'Mild steel bars reinforce concrete buildings; cast iron forms sturdy engine blocks and lathe beds; aluminium shapes lightweight roofing sheets and cookware; copper carries domestic electrical power smoothly.',
        ],
      },
    ],
    typesList: [
      { name: 'Ferrous Metals', description: 'Low/medium/high carbon steel, stainless steel, cast iron.' },
      { name: 'Non-Ferrous Metals', description: 'Copper, aluminium, brass (Cu+Zn), bronze (Cu+Sn), lead, tin.' },
    ],
    characteristics: [
      'High electrical and thermal conductivity compared to wood and plastics.',
      'Lustrous metallic finish when freshly filed or polished.',
    ],
    advantages: [
      'Far stronger and stiffer than timber for heavy structural spans.',
      '100% recyclable repeatedly with minimal property loss.',
    ],
    disadvantages: [
      'Most ferrous metals rust rapidly in humid coastal air unless painted or galvanized.',
      'Higher density and specialized machining/welding requirements.',
    ],
    table: {
      title: 'Ferrous vs. Non-Ferrous Comparison',
      headers: ['Property', 'Ferrous Metals', 'Non-Ferrous Metals'],
      rows: [
        ['Iron Content', 'High (main base)', 'None / negligible'],
        ['Magnetic Test', 'Mostly magnetic (except some stainless)', 'Non-magnetic'],
        ['Rust Resistance', 'Poor unless alloyed/coated', 'Generally excellent'],
        ['Examples', 'Mild steel, cast iron, tool steel', 'Aluminium, copper, brass, bronze'],
      ],
    },
    diagram: {
      title: 'Engineering Metals Classification Tree',
      ascii:
        '                 [Engineering Metals]\n' +
        '                ╱                    ╲\n' +
        '          [Ferrous]              [Non-Ferrous]\n' +
        '      ┌───────┼───────┐         ┌──────┼──────┐\n' +
        '   Mild   Tool/Alloy Cast     Alum. Copper  Brass/\n' +
        '   Steel    Steel    Iron                   Bronze',
      description: 'Branching overview separating iron-bearing alloys from non-ferrous metals.',
    },
    workedExamples: [
      {
        problem: 'A 120 kg steel bar contains 0.4% carbon. Calculate the mass of pure carbon in the bar.',
        steps: [
          'Mass of carbon = 0.4% × 120 kg = 0.004 × 120 = 0.48 kg (480 g).',
        ],
        answer: '0.48 kg (480 g) of carbon.',
      },
    ],
    keyPoints: [
      'Ferrous metals contain iron and are generally magnetic and prone to rust.',
      'Non-ferrous metals contain no iron and naturally resist red rust.',
      'Alloys combine base elements to tune hardness, weight, and corrosion life.',
    ],
    topicSummary: 'Distinguishing ferrous from non-ferrous metals guides smart alloy choice across manufacturing and repair.',
    practiceQuestions: [
      { question: 'Which metal family contains iron as its primary element?', options: ['Non-ferrous', 'Ferrous', 'Plastics', 'Ceramics'], answer: 'Ferrous', explanation: 'Derived from Latin ferrum (iron).' },
      { question: 'Which property allows copper to be pulled into thin electrical wire?', options: ['Brittleness', 'Ductility', 'Hardness', 'Porosity'], answer: 'Ductility', explanation: 'Ductile metals stretch without snapping.' },
      { question: 'Brass is an alloy of copper mixed with:', options: ['Iron', 'Zinc', 'Aluminium', 'Lead'], answer: 'Zinc', explanation: 'Bronze uses tin; brass uses zinc.' },
      { question: 'Which quick workshop check separates mild steel from aluminium?', options: ['Smell test', 'Magnet test', 'Water test', 'Chalk test'], answer: 'Magnet test', explanation: 'Mild steel is attracted strongly to magnets.' },
      { question: 'Calculate carbon mass in 200 kg of 0.25% mild steel.', options: ['0.5 kg', '2.5 kg', '5.0 kg', '0.25 kg'], answer: '0.5 kg', explanation: '0.0025 × 200 = 0.5 kg.' },
      { question: 'Which property means resistance to shattering under sudden impact?', options: ['Brittleness', 'Toughness', 'Softness', 'Lustre'], answer: 'Toughness', explanation: 'Tough steels absorb shock safely.' },
    ],
  },
  {
    id: 'sss-metalwork-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'First Term',
    order: 2,
    title: 'Workshop Safety & PPE Rules',
    summary: 'Sharp metal burrs, flying lathe swarf, hot-work burns, eye goggles, lifting posture, and safe machine shop conduct.',
    readMinutes: 11,
    introduction:
      'Metalworking shops combine razor-sharp steel shavings (swarf), spinning chucks, extreme forging/welding heat, and heavy iron bars. Strict discipline prevents permanent eye injuries, deep lacerations, and entanglement accidents.',
    definitions: [
      { term: 'Swarf', meaning: 'Sharp curled metal shavings produced by drilling, milling, or lathe turning.' },
      { term: 'Burr', meaning: 'A jagged razor-sharp lip raised along freshly sawn or drilled metal edges.' },
      { term: 'Steel-Toe Boots', meaning: 'Safety footwear with reinforced toes shielding feet from dropped heavy bars.' },
      { term: 'Chuck Key', meaning: 'A T-shaped wrench used to tighten lathe or drill chucks—must NEVER be left inserted.' },
      { term: 'Coolant (Cutting Fluid)', meaning: 'Liquid reducing heat and friction between cutting tool and workpiece.' },
      { term: 'First Aid Box', meaning: 'Stocked emergency kit for minor cuts, burns, and eye-wash flushing.' },
    ],
    notes: [
      'Always clear sharp swarf with a brush or hooked rod—NEVER with bare hands or compressed air.',
      'Deburr every cut metal edge immediately with a smooth file before carrying.',
    ],
    sections: [
      {
        heading: 'Personal Habits & Machine Shop Attire',
        paragraphs: [
          'Button up overalls, tie back long hair, remove watches/rings, and wear clear impact-rated safety goggles continuously. Keep floor walkways clear of slippery oil spills to prevent nasty falls against machines.',
        ],
      },
      {
        heading: 'Hot-Work & Heavy Lifting Safety',
        paragraphs: [
          'Treat every metal piece near a forge or welding bench as hot until tested cautiously with the back of a hand or tongs. Bend knees with straight back when lifting heavy steel stock, requesting team lifts above 25 kg.',
        ],
      },
    ],
    typesList: [
      { name: 'Impact Safety Goggles', description: 'Non-negotiable barrier against flying chips and broken drill bits.' },
      { name: 'Heat-Resistant Leather Gloves', description: 'For handling hot forgings/sheet metal (NOT spinning spindles).' },
      { name: 'Apron & Steel-Toe Boots', description: 'Shielding torso from sparks and toes from dropped billets.' },
    ],
    characteristics: [
      'Colour-coded floor lanes mark machine safety zones clearly.',
    ],
    advantages: [
      'Eliminates preventable eye damage, amputations, and workshop fires.',
    ],
    disadvantages: [
      'Ignoring simple rules like removing chuck keys creates instant fatal projectile hazards.',
    ],
    table: {
      title: 'Metalshop Hazards & Safe Practices',
      headers: ['Hazard', 'Potential Injury', 'Safe Procedure'],
      rows: [
        ['Unremoved chuck key', 'High-velocity projectile strike', 'Never let go of key until removed'],
        ['Sharp curly swarf', 'Deep hand cuts', 'Use bristle brush & chip hook'],
        ['Oil puddle on floor', 'Slip & machine collision', 'Wipe immediately with absorbent sawdust'],
        ['Flying drill chips', 'Permanent blindness', 'Wear safety goggles continuously'],
      ],
    },
    diagram: {
      title: 'Safe Lifting Posture',
      ascii:
        '   Wrong: Rounded back, straight legs (spinal strain)\n' +
        '   Right: Straight back, bent knees, load hugged close to chest',
      description: 'Use powerful leg muscles—never spinal discs—to lift heavy iron bars.',
    },
    workedExamples: [
      {
        problem: 'A machine shop experiences 1 slipped fall on spilled cutting oil every month. List two immediate engineering/housekeeping actions.',
        steps: [
          '1. Repair leaking splash shields/trays and mop drips promptly.',
          '2. Apply oil-absorbent granules and fit non-slip rubber duckboards beside machines.',
        ],
        answer: 'Fix leak splash trays, wipe spills immediately, and lay non-slip mats.',
      },
    ],
    keyPoints: [
      'Safety goggles are mandatory inside every operating metalwork shop.',
      'Clear metal swarf with a brush—never bare fingers.',
      'Never leave a chuck key unattended inside a drill or lathe chuck.',
    ],
    topicSummary: 'Constant PPE use, clean floors, and machine respect eliminate the vast majority of metalshop injuries.',
    practiceQuestions: [
      { question: 'What tool safely removes sharp curled lathe swarf?', options: ['Bare fingers', 'Hand brush or chip hook', 'Wet towel', 'Compressed mouth air'], answer: 'Hand brush or chip hook', explanation: 'Metal ribbons slice skin deeply.' },
      { question: 'What must NEVER be left seated inside a machine chuck?', options: ['Workpiece', 'Chuck key', 'Grease nipple', 'Bolt head'], answer: 'Chuck key', explanation: 'Launches like a missile when started.' },
      { question: 'Why wear steel-toe boots in a fabrication bay?', options: ['Warmth', 'Shield toes from dropped steel bars and offcuts', 'Faster running', 'Style'], answer: 'Shield toes from dropped steel bars and offcuts', explanation: 'Prevents crush fractures.' },
      { question: 'When should heavy leather gloves NOT be worn?', options: ['Handling hot iron with tongs', 'Moving jagged sheet metal', 'Operating a spinning drill press or lathe', 'Carrying rebar'], answer: 'Operating a spinning drill press or lathe', explanation: 'Gloves snag rotating cutters and drag hands in.' },
      { question: 'What removes sharp dangerous burrs from newly sawn bars?', options: ['Soap', 'Quick pass with a smooth file', 'Oil rag', 'Water dip'], answer: 'Quick pass with a smooth file', explanation: 'Chamfers razor edges safely.' },
      { question: 'Proper posture when lifting heavy steel stock uses:', options: ['Curved back', 'Bent knees and straight back', 'One outstretched arm', 'Jerking twist'], answer: 'Bent knees and straight back', explanation: 'Protects lower spine discs.' },
    ],
  },
  {
    id: 'sss-metalwork-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'First Term',
    order: 3,
    title: 'Ferrous Metals (Steel, Cast Iron)',
    summary: 'Carbon content effects across low, medium, and high carbon steels, stainless steel, cast iron, and wrought iron.',
    readMinutes: 13,
    introduction:
      'Small changes in carbon percentage transform soft bendable mild steel into rock-hard razor chisels or rigid cast-iron engine blocks. Understanding ferrous grades lets machinists select the exact steel needed.',
    definitions: [
      { term: 'Mild Steel (Low-Carbon)', meaning: 'Steel with 0.05–0.30% carbon; ductile, weldable, inexpensive, used for gates and rebar.' },
      { term: 'Medium-Carbon Steel', meaning: 'Steel with 0.30–0.60% carbon; stronger and tougher, used for axles, gears, and rails.' },
      { term: 'High-Carbon (Tool) Steel', meaning: 'Steel with 0.60–1.5% carbon; hardenable by heat treatment for chisels, files, and blades.' },
      { term: 'Cast Iron', meaning: 'Iron containing 2.0–4.0% carbon; very brittle, high compressive strength, easily poured into moulds.' },
      { term: 'Stainless Steel', meaning: 'Corrosion-resistant steel alloyed with ≥10.5% chromium forming a self-healing oxide film.' },
      { term: 'Wrought Iron', meaning: 'Nearly pure fibrous iron containing fine slag threads; ductile and traditional for ornate gates.' },
    ],
    notes: [
      'Higher carbon increases hardness and strength while lowering ductility and weldability.',
    ],
    sections: [
      {
        heading: 'How Carbon Shapes Steel Properties',
        paragraphs: [
          'Pure iron is relatively soft. Adding carbon forms hard iron-carbide phases inside the crystal lattice. Above ~0.35% carbon, steel responds visibly to quench hardening, making it ideal for cutting tools and springs.',
        ],
      },
      {
        heading: 'Cast Iron & Stainless Steel',
        paragraphs: [
          'Grey cast iron dampens vibration naturally, making it unbeatable for machine bases, bench vices, and car brake discs. Chromium in stainless steel prevents red rust permanently in kitchens and hospitals.',
        ],
      },
    ],
    typesList: [
      { name: 'Mild Steel', description: 'Window frames, gates, bolts, vehicle body panels.' },
      { name: 'High-Carbon Tool Steel', description: 'Hacksaw blades, cold chisels, files, drill bits.' },
      { name: 'Grey Cast Iron', description: 'Lathe beds, vices, manhole covers, engine blocks.' },
      { name: 'Stainless Steel (304/316)', description: 'Sinks, surgical tools, food-processing tanks.' },
    ],
    characteristics: [
      'Wide range from flexible wire rods to ultra-hard files.',
    ],
    advantages: [
      'Cost-effective strength and huge global availability.',
    ],
    disadvantages: [
      'Cast iron cracks easily if struck sharply with a steel hammer.',
    ],
    table: {
      title: 'Carbon Content Across Ferrous Metals',
      headers: ['Metal', 'Approx. Carbon %', 'Hardenable?', 'Common Applications'],
      rows: [
        ['Mild Steel', '0.05 – 0.30%', 'No (case-harden only)', 'Gates, rebar, sheets, pipes'],
        ['Medium-Carbon Steel', '0.30 – 0.60%', 'Yes (moderate)', 'Axles, crankshafts, railway rails'],
        ['High-Carbon Steel', '0.60 – 1.50%', 'Yes (high)', 'Files, chisels, punches, springs'],
        ['Cast Iron', '2.0 – 4.0%', 'Very hard/brittle', 'Vices, lathe beds, engine blocks'],
      ],
    },
    diagram: {
      title: 'Carbon Content Trend Chart',
      ascii:
        '   Carbon %:  0.1% ────────► 0.5% ────────► 1.2% ────────► 3.5%\n' +
        '   Hardness:  Low ────────────────────────────────────────► Very High\n' +
        '   Ductility: High ───────────────────────────────────────► Brittle',
      description: 'Raising carbon boosts hardness and strength while reducing ductility and weldability.',
    },
    workedExamples: [
      {
        problem: 'A blacksmith wants to forge a cold chisel that cuts mild steel. Should the bar be 0.15% mild steel or 0.85% high-carbon steel?',
        steps: [
          'Cold chisels need high hardness through quench-and-temper heat treatment.',
          '0.15% mild steel lacks sufficient carbon to harden.',
          '0.85% high-carbon tool steel hardens reliably.',
        ],
        answer: '0.85% high-carbon tool steel.',
      },
    ],
    keyPoints: [
      'Carbon content dictates steel hardness, ductility, and heat-treatability.',
      'Stainless steel resists rust thanks to chromium (≥10.5%).',
      'Grey cast iron excels under compression and vibration damping.',
    ],
    topicSummary: 'Carbon and chromium tailoring yields ferrous alloys spanning soft rebar to razor-sharp tool steels.',
    practiceQuestions: [
      { question: 'Which element primarily prevents red rust in stainless steel?', options: ['Carbon', 'Chromium', 'Sulfur', 'Lead'], answer: 'Chromium', explanation: 'Forms a thin passive oxide barrier.' },
      { question: 'Approximate carbon content of cast iron is:', options: ['0.05%', '0.25%', '0.8%', '2.0 – 4.0%'], answer: '2.0 – 4.0%', explanation: 'High carbon gives cast iron brittleness and low melt point.' },
      { question: 'Which ferrous metal is best for making a workshop file or cold chisel?', options: ['Mild steel', 'High-carbon tool steel', 'Grey cast iron', 'Wrought iron'], answer: 'High-carbon tool steel', explanation: 'Holds sharp edges after hardening.' },
      { question: 'Why is grey cast iron used for heavy lathe beds and vices?', options: ['High bendability', 'Great compressive strength & vibration damping', 'Rust-proof', 'Lightweight'], answer: 'Great compressive strength & vibration damping', explanation: 'Graphite flakes absorb machining chatter.' },
      { question: 'Which steel welds and bends easiest for house security gates?', options: ['Mild steel', 'High-carbon steel', 'Cast iron', 'Tool steel'], answer: 'Mild steel', explanation: 'Low carbon prevents brittle weld cracking.' },
      { question: 'Increasing carbon in plain steel generally causes ductility to:', options: ['Increase', 'Decrease', 'Stay constant', 'Turn magnetic off'], answer: 'Decrease', explanation: 'Hard carbides restrict crystal sliding.' },
    ],
  },
  {
    id: 'sss-metalwork-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'First Term',
    order: 4,
    title: 'Non-Ferrous Metals (Al, Cu, Brass)',
    summary: 'Properties and uses of aluminium, copper, brass, bronze, tin, lead, and zinc across electrical, plumbing, and building jobs.',
    readMinutes: 12,
    introduction:
      'Whenever weight, electrical conductivity, low friction, or rust immunity matters most, engineers switch from steel to non-ferrous metals—led by aluminium, copper, brass, and bronze.',
    definitions: [
      { term: 'Aluminium', meaning: 'Lightweight silver-white metal (~2.7 g/cm³) naturally shielded by a clear oxide skin.' },
      { term: 'Copper', meaning: 'Reddish-brown metal offering outstanding electrical/thermal conductivity and ductility.' },
      { term: 'Brass', meaning: 'Golden yellow alloy of copper (~60–70%) and zinc (~30–40%); easy to machine and corrosion-resistant.' },
      { term: 'Bronze', meaning: 'Warm brownish alloy of copper and tin (often ~88% Cu, 12% Sn); low friction for bushings and bearings.' },
      { term: 'Galvanizing Zinc', meaning: 'Bluish-white metal used mainly as sacrificial protective coating on steel roofing sheets.' },
      { term: 'Work Hardening', meaning: 'Stiffening and strengthening of copper/brass when hammered or bent cold.' },
    ],
    notes: [
      'Copper is annealed (softened) by heating red-hot and quenching in water—the opposite of hardening steel!',
    ],
    sections: [
      {
        heading: 'Electrical & Thermal Champions',
        paragraphs: [
          'Copper carries building wiring, motor windings, and plumbing pipes. Aluminium—one-third the weight of steel—forms overhead power cables, long-span roofing sheets, window frames, and aircraft skins.',
        ],
      },
      {
        heading: 'Engineering Alloys: Brass vs. Bronze',
        paragraphs: [
          'Brass machines crisply into electrical plug pins, padlock bodies, taps, and musical horns. Tougher bronze excels in sleeve bearings, ship propellers, and heavy bells because of low metal-to-metal sliding friction.',
        ],
      },
    ],
    typesList: [
      { name: 'Aluminium & Duralumin', description: 'Lightweight frames, cookware, ladders, aerospace panels.' },
      { name: 'Copper', description: 'Cables, transformer coils, refrigeration tubing.' },
      { name: 'Brass & Bronze', description: 'Valves, locks, electrical terminals, gears, bearings.' },
    ],
    characteristics: [
      'Non-magnetic and naturally immune to iron-oxide red rust.',
    ],
    advantages: [
      'Easy cold forming, high heat dissipation, and attractive lasting appearance.',
    ],
    disadvantages: [
      'Generally more expensive per kilogram than plain mild steel.',
    ],
    table: {
      title: 'Key Non-Ferrous Metals & Alloys',
      headers: ['Metal / Alloy', 'Composition', 'Key Property', 'Typical Uses'],
      rows: [
        ['Aluminium', 'Pure Al / alloy', 'Lightweight, corrosion-resistant', 'Roofing, cables, window frames'],
        ['Copper', 'Pure Cu', 'Top electrical conductor', 'Wires, coils, AC pipes'],
        ['Brass', 'Cu + Zinc', 'Free-machining, golden', 'Padlocks, plug pins, taps'],
        ['Bronze', 'Cu + Tin', 'Low sliding friction', 'Bearings, bushings, marine fittings'],
      ],
    },
    diagram: {
      title: 'Density Comparison (Equal 1 m³ Cubes)',
      ascii:
        '  Aluminium: [███] ~2,700 kg\n' +
        '  Steel:     [████████] ~7,850 kg\n' +
        '  Copper:    [█████████] ~8,960 kg',
      description: 'Aluminium weighs roughly one-third as much as steel for the same volume.',
    },
    workedExamples: [
      {
        problem: 'A brass valve weighs 500 g and contains 65% copper and 35% zinc. Calculate the mass of each metal.',
        steps: [
          'Copper = 0.65 × 500 = 325 g.',
          'Zinc = 0.35 × 500 = 175 g.',
        ],
        answer: '325 g copper and 175 g zinc.',
      },
    ],
    keyPoints: [
      'Brass = copper + zinc; Bronze = copper + tin.',
      'Aluminium is ~1/3 the density of steel and resists atmospheric corrosion.',
      'Copper anneals by heating dull-red and quenching in water.',
    ],
    topicSummary: 'Lightweight aluminium, conductive copper, and durable brass/bronze fill vital roles beyond steel.',
    practiceQuestions: [
      { question: 'Bronze is primarily composed of copper and:', options: ['Zinc', 'Tin', 'Iron', 'Carbon'], answer: 'Tin', explanation: 'Tin hardens copper into low-friction bearing bronze.' },
      { question: 'Which metal weighs roughly one-third as much as steel?', options: ['Copper', 'Aluminium', 'Lead', 'Brass'], answer: 'Aluminium', explanation: 'Al density ≈ 2.7 g/cm³ vs steel ≈ 7.85 g/cm³.' },
      { question: 'Which metal dominates domestic electrical cables and motor windings?', options: ['Lead', 'Copper', 'Tin', 'Zinc'], answer: 'Copper', explanation: 'Top conductivity and flexibility.' },
      { question: 'How is work-hardened copper softened (annealed) in a workshop?', options: ['Frozen', 'Heated red-hot and quenched in water', 'Painted', 'Hammered harder'], answer: 'Heated red-hot and quenched in water', explanation: 'Recrystallizes copper grains soft again.' },
      { question: 'Which alloy suits brass padlock pins and household water taps?', options: ['Cast iron', 'Brass', 'Tool steel', 'Zinc foil'], answer: 'Brass', explanation: 'Resists water corrosion and machines cleanly.' },
      { question: 'In 400 g of 70/30 brass, how much zinc is present?', options: ['120 g', '280 g', '200 g', '100 g'], answer: '120 g', explanation: '0.30 × 400 = 120 g.' },
    ],
  },
  {
    id: 'sss-metalwork-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'First Term',
    order: 5,
    title: 'Heat Treatment Basics',
    summary: 'Annealing, normalizing, hardening, tempering colours, and case hardening to tailor steel toughness and hardness.',
    readMinutes: 13,
    introduction:
      'Heating and cooling steel at controlled rates rearranges its microscopic crystal grains—turning brittle quenched files tougher, softening machined blanks for easy drilling, or hardening only the outer skin of mild steel gears.',
    definitions: [
      { term: 'Annealing', meaning: 'Heating steel to critical red heat and cooling very slowly (in furnace or ash) to make it dead soft.' },
      { term: 'Normalizing', meaning: 'Heating steel above critical temperature and cooling in still air to refine grain size and relieve internal stress.' },
      { term: 'Hardening', meaning: 'Heating carbon steel red-hot then quenching rapidly in water or oil to lock maximum hardness.' },
      { term: 'Tempering', meaning: 'Re-heating hardened steel gently to a specific oxide colour to reduce brittleness and restore toughness.' },
      { term: 'Case Hardening', meaning: 'Adding carbon to the outer surface skin of mild steel so the outside becomes hard while the core stays tough.' },
      { term: 'Quenching', meaning: 'Plunging hot metal rapidly into water, brine, or oil to arrest grain changes.' },
    ],
    notes: [
      'Always temper a newly hardened chisel immediately—untempered quenched steel shatters like glass on first hammer blow.',
    ],
    sections: [
      {
        heading: 'The Four Classic Processes',
        paragraphs: [
          'Annealing softens; normalizing relieves forging stresses; hardening locks brittle martensite; tempering trades a tiny drop in hardness for huge gain in impact toughness.',
        ],
      },
      {
        heading: 'Reading Oxide Tempering Colours',
        paragraphs: [
          'On polished bare tool steel heated slowly, a thin oxide film shifts from pale straw (~230°C, hard razor/scriber tips) to brown-purple (~270°C, cold chisels) to deep blue (~300°C, flexible springs and screwdrivers).',
        ],
      },
    ],
    typesList: [
      { name: 'Full Annealing', description: 'Slow furnace/ash cool for effortless drilling and bending.' },
      { name: 'Quench Hardening + Tempering', description: 'Used on blades, punches, hammers, and chisels.' },
      { name: 'Pack/Flame Case Hardening', description: 'Hard wear-resistant skin over tough mild-steel core.' },
    ],
    characteristics: [
      'Applies only to steels with ≥0.35% carbon (or carburized mild steel skin).',
    ],
    advantages: [
      'Tailors one alloy grade to wildly different industrial wear or shock needs.',
    ],
    disadvantages: [
      'Over-quenching crooked parts causes cracking or warping.',
    ],
    table: {
      title: 'Tempering Colours & Tool Uses',
      headers: ['Oxide Colour', 'Approx. Temp (°C)', 'Ideal Tool Application'],
      rows: [
        ['Pale Straw', '220 – 235°C', 'Scrapers, lathe cutters, scribers'],
        ['Dark Straw / Brown', '245 – 260°C', 'Taps, dies, twist drills'],
        ['Purple', '275 – 285°C', 'Cold chisels, centre punches'],
        ['Blue', '295 – 315°C', 'Springs, screwdrivers, wood saws'],
      ],
    },
    diagram: {
      title: 'Hardening Cooling Rates',
      ascii:
        '  Fastest Cool (Hardest):  [Brine/Water] ─► [Oil] ─► [Still Air] ─► [Ash/Furnace]\n' +
        '                                                     (Normalizing)    (Annealing)',
      description: 'Faster cooling yields harder, more brittle crystal structures.',
    },
    workedExamples: [
      {
        problem: 'A machinist heats a polished hardened cold chisel until a purple oxide band reaches the cutting edge, then immediately quenches it. Why?',
        steps: [
          'Purple (~280°C) is the ideal temper balance for impact chisels.',
          'Quenching instantly halts heat flow so the tip stays purple rather than overheating soft blue.',
        ],
        answer: 'To lock toughness/hardness right at the purple temper (~280°C).',
      },
    ],
    keyPoints: [
      'Annealing = slow cool (soft); Normalizing = air cool (refined grain).',
      'Always temper hardened steel before striking it.',
      'Case hardening leaves mild steel with a hard skin and tough core.',
    ],
    topicSummary: 'Controlled heating and cooling customize steel crystal structure for softness, wear life, or shock toughness.',
    practiceQuestions: [
      { question: 'Which process cools heated steel very slowly inside ash or furnace?', options: ['Hardening', 'Annealing', 'Case hardening', 'Quenching'], answer: 'Annealing', explanation: 'Produces maximum softness for machining.' },
      { question: 'Why must hardened high-carbon steel be tempered?', options: ['To melt it', 'To reduce extreme brittleness and add toughness', 'To add rust', 'To soften completely'], answer: 'To reduce extreme brittleness and add toughness', explanation: 'Prevents shattering on impact.' },
      { question: 'Which tempering colour matches flexible springs and screwdrivers?', options: ['Pale straw', 'Blue (~300°C)', 'White hot', 'Silver'], answer: 'Blue (~300°C)', explanation: 'Higher temper temperature yields springy toughness.' },
      { question: 'Cooling medium for normalizing steel is:', options: ['Ice brine', 'Still air', 'Engine oil', 'Cold water'], answer: 'Still air', explanation: 'Moderate air cool refines forging grain.' },
      { question: 'How do engineers harden the outer surface of a mild steel gear?', options: ['Painting', 'Case hardening (carburizing)', 'Freezing', 'Normalizing'], answer: 'Case hardening (carburizing)', explanation: 'Diffuses carbon into outer skin only.' },
      { question: 'Which cooling liquid quenches steel fastest?', options: ['Still air', 'Oil', 'Water / Brine', 'Dry ash'], answer: 'Water / Brine', explanation: 'Highest heat extraction rate.' },
    ],
  },
  {
    id: 'sss-metalwork-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'First Term',
    order: 6,
    title: 'Measuring & Marking-Out Tools',
    summary: 'Vernier calipers, micrometers, steel rules, scribers, centre punches, odd-leg calipers, and engineer’s try squares.',
    readMinutes: 13,
    introduction:
      'Machining metal parts to fit bearings or shafts leaves zero margin for rough guesses. Mastering vernier calipers (0.02 mm), micrometers (0.01 mm), and sharp scribers ensures shafts slide together with precision.',
    definitions: [
      { term: 'Vernier Caliper', meaning: 'A sliding precision gauge measuring outside, inside, and depth dimensions to 0.02 mm.' },
      { term: 'Micrometer Screw Gauge', meaning: 'A precision threaded frame measuring small diameters/thicknesses down to 0.01 mm.' },
      { term: 'Scriber', meaning: 'A needle-hardened steel pen scratching crisp visible layout lines on metal surfaces.' },
      { term: 'Centre Punch', meaning: 'A stout 90° conical punch marking small dimples so drill bits start squarely without wandering.' },
      { term: 'Engineer’s Blue', meaning: 'Fast-drying blue layout dye brushed on bare steel so fine scribed lines stand out sharply.' },
      { term: 'Odd-Leg (Jenny) Caliper', meaning: 'One bent leg rides a bar edge while the pointed leg scribes parallel lines.' },
    ],
    notes: [
      'Always clean micrometer anvils gently with paper before checking zero reading.',
    ],
    sections: [
      {
        heading: 'Reading Precision Gauges',
        paragraphs: [
          'On a metric micrometer (0.5 mm pitch), read main sleeve millimetres, check if a half-millimetre tick is exposed, then add the aligned thimble line × 0.01 mm. Use the ratchet stop so squeezing pressure stays identical every time.',
        ],
      },
      {
        heading: 'Marking Out Step-by-Step',
        paragraphs: [
          'Coat bright steel with marking blue, clamp flat against an angle plate on a surface table, scribe datum lines using a height gauge or scriber, and pop-mark intersections with a dot/centre punch before drilling.',
        ],
      },
    ],
    typesList: [
      { name: 'Steel Rule & Try Square', description: 'Basic lengths and 90° edge checks (~0.5 mm accuracy).' },
      { name: 'Vernier Caliper', description: 'Outside/inside/depth readings (~0.02 mm accuracy).' },
      { name: 'Outside Micrometer', description: 'Shafts, wire gauges, sheet thickness (~0.01 mm accuracy).' },
    ],
    characteristics: [
      'Hardened stainless measuring jaws resist abrasion wear.',
    ],
    advantages: [
      'Eliminates sloppy shafts, loose press fits, and rejected machined parts.',
    ],
    disadvantages: [
      'Dropping precision micrometers destroys spindle alignment permanently.',
    ],
    table: {
      title: 'Precision Metalwork Measuring Tools',
      headers: ['Tool', 'Typical Accuracy', 'Measurement Type'],
      rows: [
        ['Steel Rule', '0.5 mm', 'Linear lengths, rough layout'],
        ['Vernier Caliper', '0.02 mm', 'External, internal bores, step depths'],
        ['Micrometer', '0.01 mm', 'Shaft diameters, thin sheet thickness'],
        ['Feeler Gauge', '0.02 mm leaves', 'Tiny clearances & valve gaps'],
      ],
    },
    diagram: {
      title: 'Reading a Metric Micrometer',
      ascii:
        '   Sleeve Scale: 0  5  10  11  12  |  Thimble\n' +
        '                     ┴ (12.5 mm)   |  ── 28 (0.28 mm)\n' +
        '   Total Reading = 12.50 + 0.28 = 12.78 mm',
      description: 'Add sleeve reading (whole + 0.5 mm mark) to aligned thimble hundredths.',
    },
    workedExamples: [
      {
        problem: 'A micrometer shows 14 full mm marks plus an exposed 0.5 mm mark on the sleeve, and line 32 aligns on the thimble. Calculate the reading.',
        steps: [
          'Sleeve = 14.00 + 0.50 = 14.50 mm.',
          'Thimble = 32 × 0.01 = 0.32 mm.',
          'Total = 14.50 + 0.32 = 14.82 mm.',
        ],
        answer: '14.82 mm.',
      },
    ],
    keyPoints: [
      'Micrometers read accurately to 0.01 mm using the ratchet stop for equal pressure.',
      'Centre punch drill intersections so bits never skate off line.',
      'Apply engineer’s blue dye to expose fine scribed layout lines clearly.',
    ],
    topicSummary: 'Precision measurement and sharp layout marking prevent scrapped parts during drilling and machining.',
    practiceQuestions: [
      { question: 'What accuracy does a standard metric outside micrometer read?', options: ['1.0 mm', '0.5 mm', '0.01 mm', '2.0 mm'], answer: '0.01 mm', explanation: '50 thimble divisions over 0.5 mm pitch.' },
      { question: 'Which caliper type measures outside width, bore diameter, AND depth?', options: ['Odd-leg caliper', 'Vernier caliper', 'Divider', 'Spring compass'], answer: 'Vernier caliper', explanation: 'Combines main jaws, inner nibs, and depth tail.' },
      { question: 'Why strike a centre punch dimple before drilling steel?', options: ['Softens metal', 'Guides drill tip cleanly without skating', 'Cleans oil', 'Marks length'], answer: 'Guides drill tip cleanly without skating', explanation: 'Seats the chisel edge on exact crosshair.' },
      { question: 'A micrometer sleeve reads 7.5 mm and thimble reads 16. Final reading?', options: ['7.16 mm', '7.66 mm', '8.66 mm', '7.516 mm'], answer: '7.66 mm', explanation: '7.50 + 0.16 = 7.66 mm.' },
      { question: 'Which tool scratches sharp lines directly onto steel?', options: ['Chalk stick', 'Scriber', 'Lead pencil', 'Mallet'], answer: 'Scriber', explanation: 'Hardened carbide/steel needle point.' },
      { question: 'What prevents over-tightening a micrometer spindle?', options: ['Locking nut', 'Ratchet stop', 'Anvil pad', 'Thimble scale'], answer: 'Ratchet stop', explanation: 'Clicks softly at uniform light torque.' },
    ],
  },
  {
    id: 'sss-metalwork-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'First Term',
    order: 7,
    title: 'Bench Vice, Files & Filing Technique',
    summary: 'Vice heights, file cuts (bastard, second, smooth), cross/draw filing, pinning prevention, and carding.',
    readMinutes: 12,
    introduction:
      'Filing shapes keys, squares shoulders, removes burrs, and achieves dead-flat faces by hand. Good posture, correct file cut selection, and cleaning clogged teeth (pinning) double speed and finish quality.',
    definitions: [
      { term: 'Engineer’s Bench Vice', meaning: 'A cast-iron clamping jaw bolted to the bench holding metal rigidly during sawing and filing.' },
      { term: 'Bastard Cut File', meaning: 'A coarse-toothed file removing metal rapidly on initial rough shaping.' },
      { term: 'Smooth Cut File', meaning: 'A fine-toothed file delivering flat, polished surfaces ready for emery cloth.' },
      { term: 'Draw Filing', meaning: 'Holding a file sideways with both hands and pulling smoothly along an edge to flatten high spots.' },
      { term: 'Pinning', meaning: 'Tiny metal chips wedged inside file teeth that gouge deep scratches into the workpiece.' },
      { term: 'File Card', meaning: 'A fine wire brush used to scrub jammed metal pins cleanly out of file teeth.' },
    ],
    notes: [
      'Never use a file without a securely fitted wooden handle—an exposed pointed tang can stab your palm badly.',
      'Chalking a smooth file helps stop aluminium and mild steel chips from pinning.',
    ],
    sections: [
      {
        heading: 'Forward-Stroke Filing Technique',
        paragraphs: [
          'File teeth cut ONLY on the forward push stroke. Press downward smoothly pushing forward, then release pressure on the return stroke so teeth stay sharp instead of rubbing flat. Maintain proper bench vice height roughly level with your bent elbow.',
        ],
      },
      {
        heading: 'File Cross-Section Shapes',
        paragraphs: [
          'Flat/hand files shape exterior planes; square files cut keyways and rectangular corners; round (rat-tail) files enlarge holes; half-round files tackle curved interior sweeps; triangular files sharpen 60° corners.',
        ],
      },
    ],
    typesList: [
      { name: 'Single-Cut File', description: 'Parallel rows ideal for finishing soft metals & sharpening edges.' },
      { name: 'Double-Cut File', description: 'Crisscross rows removing steel rapidly in roughing work.' },
      { name: 'Needle Files', description: 'Tiny precision files for locks, jewellery, and instrument parts.' },
    ],
    characteristics: [
      'High-carbon steel hardened brittle—never strike files like hammers or pry bars.',
    ],
    advantages: [
      'Achieves sub-millimetre flatness without expensive milling machines.',
    ],
    disadvantages: [
      'Rocking elbows produce rounded convex edges rather than true flat planes.',
    ],
    table: {
      title: 'Standard File Cuts & Grades',
      headers: ['File Grade', 'Tooth Coarseness', 'Primary Purpose'],
      rows: [
        ['Bastard Cut', 'Coarse', 'Rapid stock removal'],
        ['Second Cut', 'Medium', 'Bringing near finished size'],
        ['Smooth Cut', 'Fine', 'Final finish & deburring'],
        ['Dead Smooth', 'Very fine', 'Precision mating & polishing'],
      ],
    },
    diagram: {
      title: 'File Push-Stroke Balance',
      ascii:
        '   Left Hand (Guide/Pressure)         Right Hand (Push Handle)\n' +
        '            ▼                                  ──►\n' +
        '   [══════ File Body ══════] ──► (Cut forward ONLY; lift lightly back)',
      description: 'Uniform two-hand stance stops rounded convex edges during flat filing.',
    },
    workedExamples: [
      {
        problem: 'A student notices deep stray scratches appearing while smooth-filing aluminium. What happened and how do you fix it?',
        steps: [
          'Soft aluminium chips clogged teeth ("pinning").',
          'Scrub teeth along the cut diagonal with a file card and rub dry chalk across teeth before resuming.',
        ],
        answer: 'Pinning—clean with file card and chalk the file.',
      },
    ],
    keyPoints: [
      'Always fit a solid handle on every file tang before use.',
      'Apply pressure strictly on the forward cutting stroke.',
      'Clean pinned teeth promptly using a wire file card.',
    ],
    topicSummary: 'Proper file selection, elbow stance, and tooth care create flat, crisp metal surfaces by hand.',
    practiceQuestions: [
      { question: 'Why must a file NEVER be pushed without a fitted wooden handle?', options: ['Too heavy', 'The sharp pointed tang can puncture your palm', 'Cuts slowly', 'Causes rust'], answer: 'The sharp pointed tang can puncture your palm', explanation: 'If the tip catches, the tang drives directly backward.' },
      { question: 'Which side of a filing stroke removes metal?', options: ['Pull back only', 'Forward push stroke only', 'Sideways twist', 'Downward drop'], answer: 'Forward push stroke only', explanation: 'Tooth rake faces forward.' },
      { question: 'What is "pinning" in bench filing?', options: ['Dropping vice', 'Metal chips jammed between teeth causing scratches', 'Marking holes', 'Hanging files'], answer: 'Metal chips jammed between teeth causing scratches', explanation: 'Cleared by brushing with a file card.' },
      { question: 'Which file grade gives rapid initial material removal?', options: ['Dead smooth', 'Smooth', 'Bastard cut', 'Polishing pad'], answer: 'Bastard cut', explanation: 'Coarsest everyday workshop grade.' },
      { question: 'Which filing method pulls the file sideways along an edge for mirror flatness?', options: ['Cross filing', 'Draw filing', 'Rough chopping', 'Honing'], answer: 'Draw filing', explanation: 'Both hands grip ends and slide perpendicularly.' },
      { question: 'Which file enlarges circular drilled holes?', options: ['Square file', 'Round (rat-tail) file', 'Flat file', 'Triangular file'], answer: 'Round (rat-tail) file', explanation: 'Tapered circular body matches curved bores.' },
    ],
  },
  {
    id: 'sss-metalwork-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'First Term',
    order: 8,
    title: 'Hacksaws, Cold Chisels & Snips',
    summary: 'Hacksaw blade TPI selection, mounting direction, cold chisel cutting, tin snips for sheet metal, and edge safety.',
    readMinutes: 12,
    introduction:
      'Before steel reaches a bench vice for precision filing, it must be cut to size cleanly using hacksaws for bars/pipes, cold chisels for shearing heavy plate or rivets, and aviation/tin snips for thin sheet metal.',
    definitions: [
      { term: 'Hacksaw', meaning: 'A steel bow frame holding a tensioned narrow replaceable blade for sawing metal stock.' },
      { term: 'Three-Tooth Rule', meaning: 'Always have at least 3 saw teeth touching metal thickness simultaneously to prevent stripped teeth.' },
      { term: 'Cold Chisel', meaning: 'A hardened tool-steel bar struck with a ball-pein hammer to shear cold metal, bolts, or rivet heads.' },
      { term: 'Tin Snips', meaning: 'Heavy shear-action scissors built to cut thin sheet steel, brass, or aluminium without tearing.' },
      { term: 'Mushroomed Head', meaning: 'A battered, curled steel flange formed atop old cold chisels—grind smooth before flying shards split off.' },
      { term: 'Aviation Snips', meaning: 'Compound-leverage sheet shears colour-coded for straight (yellow), left-curve (red), or right-curve (green) cuts.' },
    ],
    notes: [
      'Always fit hacksaw blade teeth pointing FORWARD away from the handle—they cut on the push stroke.',
      'Wear leather gloves when handling freshly snipped galvanized roofing or sheet steel edges.',
    ],
    sections: [
      {
        heading: 'Choosing Hacksaw Blades Correctly',
        paragraphs: [
          'Use coarse 14–18 TPI blades for thick solid mild-steel bars and aluminium. Switch to fine 24–32 TPI blades for thin-walled conduit tubing and sheet metal so at least three teeth always engage.',
        ],
      },
      {
        heading: 'Safe Cold Chiselling',
        paragraphs: [
          'Hold a cold chisel firm with cutting edge angled at the shearing line and watch the blade edge—not the top head—while striking squarely with a ball-pein hammer. Place a safety chip guard screen ahead of the vice when shearing rivet heads.',
        ],
      },
    ],
    typesList: [
      { name: 'Flat Cold Chisel', description: 'Chopping rivets, thin sheet, and splitting seized nuts.' },
      { name: 'Cross-Cut & Diamond Chisels', description: 'Cutting narrow keyway slots and sharp internal V-grooves.' },
      { name: 'Straight & Curved Tin Snips', description: 'Cutting thin ducting and galvanized sheet layouts cleanly.' },
    ],
    characteristics: [
      'High-speed bi-metal hacksaw blades flex without shattering unexpectedly.',
    ],
    advantages: [
      'Clean low-heat manual cuts with zero electricity or spark hazard.',
    ],
    disadvantages: [
      'Over-tightened hacksaw frames twist frames; loose blades wander crookedly.',
    ],
    table: {
      title: 'Hacksaw Blade TPI Selection Guide',
      headers: ['Teeth Per Inch', 'Stock Thickness / Type', 'Reason'],
      rows: [
        ['14 – 18 TPI', 'Thick solid steel / aluminium bars', 'Large gullets clear heavy chips fast'],
        ['24 TPI', 'Medium steel angle iron & pipe', 'General workshop versatility'],
        ['32 TPI', 'Thin conduit, tubing, sheet metal', 'Satisfies 3-tooth rule without snagging'],
      ],
    },
    diagram: {
      title: 'Three-Tooth Rule on Thin Tubing',
      ascii:
        '   Coarse Blade (Bad):    ▲      ▲      ▲  (1 tooth catches & snaps)\n' +
        '                          │Wall│\n' +
        '   Fine 32 TPI (Good):   ▲▲▲▲▲▲▲▲▲▲▲▲▲▲   (≥3 teeth engage smoothly)',
      description: 'Fine pitch teeth bridge thin walls cleanly without ripping out.',
    },
    workedExamples: [
      {
        problem: 'You need to cut a thin steel exhaust pipe with wall thickness 2.0 mm. Calculate the maximum tooth pitch allowed by the three-tooth rule and choose a blade (18, 24, or 32 TPI).',
        steps: [
          'Max pitch = 2.0 mm / 3 = 0.67 mm.',
          '25.4 mm / 32 TPI = 0.79 mm (closest and safest fine blade).',
        ],
        answer: 'Select a 32 TPI fine-tooth blade.',
      },
    ],
    keyPoints: [
      'Mount hacksaw teeth pointing forward away from the handle.',
      'Apply the 3-tooth rule: fine 32 TPI for thin pipe, coarse 18 TPI for thick bars.',
      'Always grind mushroomed flanges off cold chisel heads to prevent flying shrapnel.',
    ],
    topicSummary: 'Proper hacksaw pitch, chisel care, and sheet snips deliver crisp, safe manual metal cuts.',
    practiceQuestions: [
      { question: 'Which way must hacksaw teeth point when fitted into the frame?', options: ['Toward the handle', 'Forward away from handle', 'Upward into bow', 'Sideways'], answer: 'Forward away from handle', explanation: 'Hacksaws cut on the forward push stroke.' },
      { question: 'Which blade pitch best cuts thin steel electrical conduit?', options: ['14 TPI', '18 TPI', '32 TPI', '6 TPI'], answer: '32 TPI', explanation: 'Satisfies the 3-tooth rule on thin walls.' },
      { question: 'Why grind off mushroomed flanges atop cold chisels?', options: ['Better look', 'Shards can fracture and strike eyes like shrapnel', 'Lighter weight', 'Softer strike'], answer: 'Shards can fracture and strike eyes like shrapnel', explanation: 'Work-hardened curled rims shatter easily.' },
      { question: 'What colour handle typically identifies straight-cutting aviation snips?', options: ['Red', 'Green', 'Yellow', 'Black'], answer: 'Yellow', explanation: 'Red = left curve, Green = right curve, Yellow = straight.' },
      { question: 'Where should eyes focus while hitting a cold chisel with a hammer?', options: ['The hammer head', 'The chisel cutting edge', 'The floor', 'The vice handle'], answer: 'The chisel cutting edge', explanation: 'Controls exact cut placement.' },
      { question: 'Which chisel cuts narrow keyway slots in steel shafts?', options: ['Flat chisel', 'Cross-cut chisel', 'Wood firmer chisel', 'Brick bolster'], answer: 'Cross-cut chisel', explanation: 'Narrow forged blade clears slots cleanly.' },
    ],
  },
];
