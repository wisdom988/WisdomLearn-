import type {ExtraSubjectTopic} from '../../types';

export const CARPENTRY_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-carpentry-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'Third Term',
    order: 17,
    title: 'Site Safety & Tool Care',
    summary: 'PPE, safe scaffold/ladder erection, power-saw kickback prevention, dust extraction, blade sharpening, and oil maintenance on building sites.',
    readMinutes: 10,
    introduction:
      'Active construction sites pack razor-sharp blades, flying hardwood splinters, tall open roofs, and live extension cables. Disciplined carpenters protect eyes, lungs, hands, and backs every day while keeping tools sharp and dependable.',
    definitions: [
      { term: 'Kickback', meaning: 'Violent sudden backward throw of timber toward the operator when a saw blade pinches or binds mid-cut.' },
      { term: 'Riving Knife', meaning: 'Thin steel blade guard directly behind a circular saw preventing kerfs closing and pinching the blade.' },
      { term: '4-to-1 Ladder Rule', meaning: 'Place the base of a leaning ladder 1 m out for every 4 m of vertical height (~75° safe angle).' },
      { term: 'Hardwood Dust Hazard', meaning: 'Fine exotic sawdust (iroko, mahogany, MDF) irritates lungs and eyes—wear P2/N95 respirators!' },
      { term: 'Honing / Stropping', meaning: 'Polishing chisels and plane irons on oiled whetstones to a keen mirror edge that cuts effortlessly.' },
      { term: 'Lockout / Unplugging', meaning: 'Always pull the power plug completely before changing saw blades, router bits, or planer knives.' },
    ],
    formulas: [
      { label: 'Safe Leaning Ladder Ratio', expression: 'Base Distance = Height ÷ 4   (4 : 1 Rule  ≈ 75°)', notes: 'Always tie ladders at the top and extend at least 1 m above the landing step!' },
    ],
    notes: [
      'A DULL chisel or blunt saw blade is far MORE dangerous than a sharp one—forcing dull tools causes sudden violent slips right into your supporting hand!',
    ],
    sections: [
      {
        heading: 'Site Power Tool Discipline',
        paragraphs: [
          'Route extension cables cleanly overhead or out of puddles, plug into RCD earth-leakage protection breakers, keep BOTH hands on heavy circular saws, and NEVER wedge or remove spring-loaded safety blade guards!',
        ],
      },
      {
        heading: 'Routine Tool Storage & Rust Prevention',
        paragraphs: [
          'Brush sawdust off motor vents, wipe steel saw plates and chisels with a light film of machine oil after humid rainy shifts, store planes resting on their sides or a thin strip, and keep edge guards fitted inside toolboxes.',
        ],
      },
    ],
    typesList: [
      { name: 'Safety Goggles & Ear Muffs', description: 'Essential around circular saws, routers, and hammers.' },
      { name: 'Safety Harness & Hard Hat', description: 'Mandatory on roof trusses above 2 m height.' },
      { name: 'P2/N95 Dust Mask', description: 'Protects lungs during MDF, plywood, and hardwood sanding.' },
      { name: 'Steel-Toe Boots', description: 'Defends feet from falling timber beams and protruding nails.' },
    ],
    characteristics: [
      'Check scaffolds for solid guardrails, toe boards, and cross-bracing before climbing.',
      'Denail scrap formwork boards immediately to stop foot punctures.',
    ],
    advantages: [
      'Sharp well-kept tools produce cleaner joints with half the effort and fewer injuries.',
    ],
    disadvantages: [
      'Shortcuts like climbing unstable stacked blocks cause severe falls every year.',
    ],
    table: {
      title: 'Site Hazard & Required Control',
      headers: ['Hazard', 'Primary Risk', 'Essential Protection'],
      rows: [
        ['High roof truss work', 'Fatal fall', 'Secured scaffold + safety harness'],
        ['Circular saw cutting', 'Kickback / amputation', 'Guard + riving knife + push stick'],
        ['MDF / Iroko sanding', 'Asthma & nasal cancer', 'N95/P2 respirator + open airflow'],
        ['Protruding scrap nails', 'Tetanus puncture', 'Bend/pull nails + steel-sole boots'],
      ],
    },
    diagram: {
      title: '4-to-1 Safe Ladder Angle',
      ascii:
        '        ┌─ Roof Edge (extend ladder ≥ 1 m above)\n' +
        '        │ /\n' +
        '    4 m │/  ≈ 75° Safe Angle\n' +
        '        │\n' +
        '        └─┴─ 1 m base out!',
      description: 'Four units vertical rise for one unit base setback prevents slipping backward.',
    },
    workedExamples: [
      {
        problem: 'A carpenter leans a ladder against an eaves wall plate 3.6 m above level ground. Using the 4:1 rule, how far from the wall should the ladder feet sit?',
        steps: [
          'Base setback = Height ÷ 4 = 3.6 ÷ 4.',
          'Base setback = 0.9 m from the wall.',
        ],
        answer: '0.9 m away from the wall base.',
      },
    ],
    keyPoints: [
      'Follow the 4-to-1 leaning ladder rule and extend 1 m past landing edges.',
      'Always unplug power tools before touching blades or bits.',
      'Never defeat circular saw guards; wear masks for fine hardwood and MDF dust.',
    ],
    topicSummary: 'Consistent PPE, safe ladders, sharp guarded tools, and oiled rust-free care prevent injuries and extend tool life.',
    practiceQuestions: [
      { question: 'Using the 4-to-1 ladder rule for a 4.8 m high roof edge, the ladder feet sit how far from the wall?', options: ['0.6 m', '1.2 m', '2.4 m', '4.8 m'], answer: '1.2 m', explanation: '4.8 ÷ 4 = 1.2 m.' },
      { question: 'What violent hazard happens when a spinning circular saw blade gets pinched inside closing timber?', options: ['Over-oiling', 'Kickback', 'Feathering', 'Chamfering'], answer: 'Kickback', explanation: 'Throws the blade or wood backward sharply.' },
      { question: 'Why is a blunt chisel or dull plane blade considered MORE dangerous than a razor-sharp one?', options: ['Rusts faster', 'Requires heavy pushing force that slips uncontrollably into hands', 'Costs more', 'Heavier steel'], answer: 'Requires heavy pushing force that slips uncontrollably into hands', explanation: 'Sharp tools slice predictably under gentle control.' },
      { question: 'Before changing a router bit or circular saw blade, the FIRST action is:', options: ['Wear gloves', 'Unplug the power cable completely', 'Oil the timber', 'Sweep dust'], answer: 'Unplug the power cable completely', explanation: 'Prevents accidental startup.' },
      { question: 'Which wood product generates especially hazardous fine glue-dust requiring a P2/N95 respirator?', options: ['Fresh palm frond', 'MDF (Medium Density Fibreboard)', 'Wet bamboo', 'Plain cardboard'], answer: 'MDF (Medium Density Fibreboard)', explanation: 'Fine particles and formaldehyde dust irritate lungs deeply.' },
      { question: 'Why should carpenters wipe steel handsaw plates lightly with machine oil after humid site work?', options: ['Makes blade heavier', 'Prevents surface rust pitting', 'Repels nails', 'Polishes paint'], answer: 'Prevents surface rust pitting', explanation: 'Oil seals bare steel from moisture.' },
    ],
  },
  {
    id: 'sss-carpentry-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'Third Term',
    order: 18,
    title: 'Built-In Wardrobes & Kitchen Units',
    summary: 'Designing modular MDF/HDF/plywood carcasses, ergonomic kitchen triangle spacing, edge banding, concealed Euro hinges, and moisture toe-kicks.',
    readMinutes: 12,
    introduction:
      'Custom fitted kitchens and floor-to-ceiling wardrobes represent the fastest-growing high-income carpentry niche in Nigerian cities! Clean modular dimensions, sealed edges, and smooth concealed hardware make built-ins feel international-grade.',
    definitions: [
      { term: 'Carcass', meaning: 'The structural box shell (sides, top, bottom, shelves, back) before doors and drawers are mounted.' },
      { term: 'Edge Banding', meaning: 'PVC or veneer strip hot-melted along exposed raw board edges sealing out steam, chips, and moisture.' },
      { term: 'Plinth / Toe-Kick', meaning: 'Recessed ~100 mm bottom base lifting kitchen cabinets clear of mop water and giving toes standing space.' },
      { term: 'Concealed (Cup / Euro) Hinge', meaning: 'Spring-loaded 3D-adjustable hinge drilled inside a 35 mm cup hidden completely when cabinet doors close.' },
      { term: 'Work Triangle', meaning: 'Ergonomic path connecting Sink, Cooker, and Fridge inside efficient kitchens.' },
      { term: 'Soft-Close Runner', meaning: 'Full-extension ball-bearing drawer slide that glides shut quietly without slamming.' },
    ],
    formulas: [
      { label: 'Standard Ergonomic Kitchen Dimensions', expression: 'Base Unit H ≈ 860–900 mm  |  Depth ≈ 600 mm  |  Counter-to-Wall Gap ≈ 500–600 mm', notes: 'Wardrobe internal depth should be ≥ 580–600 mm so coat hangers clear closed doors comfortably!' },
    ],
    notes: [
      'Use waterproof **marine plywood** or high-grade **moisture-resistant HDF/WPC** beneath kitchen sinks—cheap particleboard swells to mush after the very first plumbing leak!',
    ],
    sections: [
      {
        heading: 'Modular Sheet Layout (Cutting Optimization)',
        paragraphs: [
          'Standard laminated boards measure 1,220 × 2,440 mm (4 × 8 ft). Group matching panel heights on cutting diagrams first—accounting for 3–4 mm saw kerf losses—to squeeze maximum cabinets out of every sheet.',
        ],
      },
      {
        heading: 'Scribbling Against Crooked Walls',
        paragraphs: [
          'Plastered walls are rarely 100% straight or vertical. Leave narrow end filler strips scribed smoothly against uneven room corners so doors open clear without scraping painted plaster!',
        ],
      },
    ],
    typesList: [
      { name: 'Base Cabinets', description: 'Heavy floor-standing modules supporting granite/quartz worktops.' },
      { name: 'Wall Cabinets', description: '300–350 mm deep overhead storage bolted straight to solid blocks.' },
      { name: 'Hinged / Sliding Wardrobe', description: 'Sliding doors save floor swing space in compact Nigerian bedrooms.' },
    ],
    characteristics: [
      'Use 35 mm Forstner bit at precise 22.5 mm setback for neat Euro cup hinges.',
      'Install adjustable plastic feet under carcasses before snapping waterproof toe-kicks in place.',
    ],
    advantages: [
      'Maximizes every corner of modern apartments with sleek dust-free enclosed storage.',
    ],
    disadvantages: [
      'Poor edge-banding lets kitchen steam peel laminate skins within months.',
    ],
    table: {
      title: 'Standard Built-In Dimensions',
      headers: ['Unit Type', 'Typical Depth', 'Typical Height'],
      rows: [
        ['Kitchen Base Unit', '600 mm (worktop)', '860–900 mm'],
        ['Kitchen Wall Unit', '300–350 mm', '700–900 mm'],
        ['Bedroom Wardrobe', '580–620 mm', '2,100–2,400 mm'],
        ['Drawer Toe-Kick Plinth', 'Recessed ~50 mm', '100 mm'],
      ],
    },
    diagram: {
      title: 'Kitchen Side Elevation',
      ascii:
        '   ┌──────┐\n' +
        '   │ Wall │  320mm deep\n' +
        '   └──────┘\n' +
        '     ↕ 550mm splashback gap\n' +
        '   ┌───────────┐  ← Worktop (900mm high)\n' +
        '   │ Base Unit │  600mm deep\n' +
        '   └─┬───────┬─┘  ← 100mm recessed Toe-kick',
      description: 'Ergonomic splashback gap and recessed toe-kick make cooking comfortable and mop-safe.',
    },
    workedExamples: [
      {
        problem: 'A bedroom wall is 2,460 mm wide and fits 4 equal wardrobe doors (allowing 2 mm gap at each end and 3 mm between neighbouring doors). Find the exact width of each door.',
        steps: [
          'Total gaps = 2 end gaps (2 × 2 = 4 mm) + 3 middle gaps (3 × 3 = 9 mm) = 13 mm.',
          'Net door width = 2,460 − 13 = 2,447 mm.',
          'Each door = 2,447 ÷ 4 ≈ 611.75 mm (say 612 mm each, re-checking gaps).',
        ],
        answer: 'Approx. 612 mm per door (adjust middle gap slightly to ~2.5 mm).',
      },
    ],
    keyPoints: [
      'Specify moisture-resistant WPC/marine plywood beneath kitchen sinks.',
      'Seal EVERY cut edge tightly with PVC edge banding against steam.',
      'Use ≥580 mm internal depth on wardrobes so coat hangers fit freely.',
    ],
    topicSummary: 'Modular carcasses, moisture-safe sink bases, sealed edge banding, and 3D concealed Euro hinges deliver high-value modern interiors.',
    practiceQuestions: [
      { question: 'What is the minimum practical internal depth of a bedroom wardrobe so standard coat hangers hang straight?', options: ['300 mm', '400 mm', '580–600 mm', '900 mm'], answer: '580–600 mm', explanation: 'Standard hangers span ~420–450 mm plus sleeve width.' },
      { question: 'Which drill bit diameter cuts the clean pocket for modern concealed European cup hinges?', options: ['10 mm', '20 mm', '35 mm Forstner bit', '50 mm hole saw'], answer: '35 mm Forstner bit', explanation: 'Standard Euro hinge cup size.' },
      { question: 'Why is a recessed 100 mm plinth (toe-kick) built beneath kitchen base cabinets?', options: ['Hides wires', 'Gives foot clearance while standing and keeps wood clear of floor mop water', 'Reduces height', 'Saves hinges'], answer: 'Gives foot clearance while standing and keeps wood clear of floor mop water', explanation: 'Essential for comfort and cabinet life.' },
      { question: 'Which board material is BEST for a kitchen sink base unit exposed to possible pipe leaks?', options: ['Thin cardboard', 'Raw particleboard', 'Waterproof WPC or marine plywood', 'Untreated softwood'], answer: 'Waterproof WPC or marine plywood', explanation: 'Will not swell apart if damp.' },
      { question: 'Why apply hot-melt PVC edge banding around raw laminated board cuts?', options: ['Bright shine only', 'Seals exposed cores against steam, chips, and moisture swelling', 'Strengthens hinges', 'Lightens board'], answer: 'Seals exposed cores against steam, chips, and moisture swelling', explanation: 'Protects vulnerable board edges.' },
      { question: 'Standard countertop height of ergonomic kitchen base units above finished floor is roughly:', options: ['600 mm', '750 mm', '860–900 mm', '1,150 mm'], answer: '860–900 mm', explanation: 'Matches natural chopping and washing posture.' },
    ],
  },
  {
    id: 'sss-carpentry-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'Third Term',
    order: 19,
    title: 'Temporary Site Structures & Sheds',
    summary: 'Constructing secure site offices, cement stores, hoardings, guardhouses, and dry elevated timber racks fast for reuse across projects.',
    readMinutes: 10,
    introduction:
      'Before laying the first foundation block, carpenters build the site’s working village: lockable tool & cement stores, shaded site offices, and perimeter safety hoardings. Smart knock-down bolting lets you dismantle and reuse every panel on the next project!',
    definitions: [
      { term: 'Site Hoarding', meaning: 'Tall solid perimeter barrier (~2.0–2.4 m) separating active building danger zones from public walkways.' },
      { term: 'Cement Store Pallet', meaning: 'Raised slatted wooden floor lifting cement bags ≥150 mm off damp ground to stop premature hardening.' },
      { term: 'Knock-Down Panel', meaning: 'Standardized bolted wall frame panel designed to unscrew cleanly and relocate between construction sites.' },
      { term: 'Stud Framing', meaning: 'Vertical timber wall uprights spaced ~600 mm centres tied top and bottom by horizontal plates.' },
      { term: 'Temporary Gantry', meaning: 'Protected overhead covered walkway allowing safe pedestrian flow beneath street-front construction.' },
      { term: 'Corner Diagonal Brace', meaning: 'Angled timber strut locking stud frames squarely so wind gusts cannot rack sheds sideways.' },
    ],
    formulas: [
      { label: 'Raised Cement Storage Rule', expression: 'Floor Clearance ≥ 150 mm  |  Wall Gap ≥ 300 mm  |  Max Stack = 10 bags high', notes: 'Protects bags from ground dampness and avoids bottom bags compacting solid!' },
    ],
    notes: [
      'Always face site hoarding posts firmly braced inside the site boundary—strong Harmattan/rainstorm gusts turn solid tall fences into giant sails!',
    ],
    sections: [
      {
        heading: 'Watertight Cheap Roofs & Dry Floors',
        paragraphs: [
          'Pitch temporary sheds steadily (10–15° minimum) using reusable corrugated zinc/aluminium sheets overhanging walls 400 mm to shed driving rain. Dig shallow stormwater runoff channels around shed perimeters so puddles never wash indoors.',
        ],
      },
      {
        heading: 'Designing for Reuse',
        paragraphs: [
          'Coach-bolt panel corners instead of hammering 4-inch nails flat—when the project finishes, unbolt cleanly in hours, transport stacked panels flat, and save hundreds of thousands of naira on the next job.',
        ],
      },
    ],
    typesList: [
      { name: 'Site Cement & Tool Store', description: 'Raised dry slatted floor + strong padlock steel hasp.' },
      { name: 'Perimeter Safety Hoarding', description: 'Braced 2.4 m plywood/zinc panels guarding the public.' },
      { name: 'Portable Site Office', description: 'Insulated cross-ventilated room for drawings and meetings.' },
    ],
    characteristics: [
      'Embed hoarding posts ≥600 mm deep with rear raking struts resisting wind thrust.',
      'Mark clear danger signage and emergency assembly points on gate hoardings.',
    ],
    advantages: [
      'Reusable modular sheds pay for themselves across just 2–3 construction projects.',
    ],
    disadvantages: [
      'Unbraced hoardings collapse easily onto parked cars or pedestrians in heavy storms.',
    ],
    table: {
      title: 'Temporary Site Structure Checklist',
      headers: ['Structure', 'Critical Feature', 'Primary Threat'],
      rows: [
        ['Cement Store', 'Raised slatted rack (≥150 mm)', 'Ground dampness & condensation'],
        ['Tool Shed', 'Hidden bolt hinges + steel hasp', 'Site theft'],
        ['Hoarding Fence', 'Deep posts + rear wind braces', 'Storm wind gusts'],
        ['Timber Rack', 'Flat level stickers under roof', 'Warping & rain rot'],
      ],
    },
    diagram: {
      title: 'Wind-Braced Hoarding Elevation (Side)',
      ascii:
        '   ││ Plywood/Zinc (2.4m)\n' +
        '   ││\\  Rear raking strut\n' +
        '   ││ \\ \n' +
        ' ══╧╧══╧══ Ground Line\n' +
        '   ││   (Stake anchored)',
      description: 'Diagonal rear bracing stops tall solid hoardings blowing flat in tropical squalls.',
    },
    workedExamples: [
      {
        problem: 'A straight site boundary requires 24.0 m of perimeter hoarding built from 2.4 m long × 1.2 m wide plywood sheets stood vertically (1.2 m per bay). How many sheets are needed?',
        steps: [
          'Bays = 24.0 ÷ 1.2 = 20 vertical plywood sheets.',
        ],
        answer: '20 sheets of 1.2 × 2.4 m plywood.',
      },
    ],
    keyPoints: [
      'Raise cement bags ≥150 mm above damp floors on slatted wooden pallets.',
      'Brace tall solid hoardings with rear raking struts against storm winds.',
      'Coach-bolt knock-down shed panels for effortless reuse across sites.',
    ],
    topicSummary: 'Raised dry stores, wind-braced hoardings, and bolted modular panels protect materials, tools, and pedestrians cost-effectively.',
    practiceQuestions: [
      { question: 'Why should stacked cement bags inside a temporary site store rest on raised slatted timber pallets?', options: ['Looks tidy', 'Prevents ground dampness hardening the cement prematurely', 'Repels snakes', 'Lighter bags'], answer: 'Prevents ground dampness hardening the cement prematurely', explanation: 'Cement absorbs moisture directly from bare earth/concrete.' },
      { question: 'Why add diagonal rear raking struts behind a 2.4 m tall solid site hoarding?', options: ['Decoration', 'Stops strong storm winds pushing the fence over onto pedestrians', 'Carries cables', 'Saves plywood'], answer: 'Stops strong storm winds pushing the fence over onto pedestrians', explanation: 'Resists lateral wind sail loads.' },
      { question: 'What is the maximum recommended height for safe dry stacking of cement bags?', options: ['4 bags', '10 bags', '25 bags', '40 bags'], answer: '10 bags', explanation: 'Prevents lower bags warehouse-setting solid under pressure.' },
      { question: 'Why bolt modular site office wall panels together instead of hammering bent nails?', options: ['Cheaper wood', 'Allows fast clean dismantling and reuse on future sites', 'Waterproofs walls', 'Quieter doors'], answer: 'Allows fast clean dismantling and reuse on future sites', explanation: 'Saves major material cost over multiple projects.' },
      { question: 'A 18.0 m front boundary uses 1.2 m wide vertical hoarding sheets. Total sheets needed:', options: ['12', '15', '18', '20'], answer: '15', explanation: '18 ÷ 1.2 = 15 sheets.' },
      { question: 'Which timber orientation keeps long stored roof boards straight inside a site shed rack?', options: ['Leaning steeply against damp wall', 'Stacked flat horizontally on evenly spaced dry level bearers', 'Piled vertically outdoors', 'Half buried'], answer: 'Stacked flat horizontally on evenly spaced dry level bearers', explanation: 'Prevents bowing and fungal staining.' },
    ],
  },
  {
    id: 'sss-carpentry-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'Third Term',
    order: 20,
    title: 'Timber Finishing & Weather Protection',
    summary: 'Sealing outdoor joinery against rain, UV fading, fungi, and termites: preservatives, primers, oils, polyurethane varnish, and sanding grit progression.',
    readMinutes: 11,
    introduction:
      'Tropical sun blasts outdoor doors with harsh UV rays while driving rain cycles swell and shrink bare wood every season. Correct sanding, penetrating preservative soaking, and multi-coat sealing multiply timber lifespan dramatically!',
    definitions: [
      { term: 'Wood Preservative (Anti-Termite)', meaning: 'Penetrating chemical treatment soaking deeply into fibres to kill boring beetles, termites, and fungal rot.' },
      { term: 'End-Grain Sealer', meaning: 'Thick coat sealing cut board ends—the fastest capillary highway drinking up ground and rain moisture!' },
      { term: 'Sanding Grit Progression', meaning: 'Stepping smoothly from coarse (80) → medium (120) → fine (180–220) along the grain—never skipping jumps!' },
      { term: 'Sanding Sealer', meaning: 'Fast-drying base coat filling open timber pores cleanly before final lacquer or glossy varnish.' },
      { term: 'Exterior Spar / Marine Varnish', meaning: 'Flexible UV-blocking finish stretching gently with outdoor sun expansion without cracking or flaking.' },
      { term: 'De-nibbing', meaning: 'Ultra-light hand sanding (320 grit) between dry varnish coats to slice dust specks glass-smooth.' },
    ],
    formulas: [
      { label: 'Universal Sanding Sequence', expression: '80 (level)  →  120 (smooth)  →  180 (finish prep)  →  320 (de-nib between coats)', notes: 'Always sand STRICTLY ALONG the wood grain—cross-grain scratches shout out loud under varnish!' },
    ],
    notes: [
      'Always seal cut bottom edges of exterior doors AND top edges too—rainwater wicks straight up unsealed end grain and rots the door silently from inside!',
    ],
    sections: [
      {
        heading: 'Preserving Structural vs Decorative Timber',
        paragraphs: [
          'Brush or soak hidden roof trusses and wall plates liberally with clear/tinted anti-termite wood preservative before hoisting. On showcase doors and stairs, choose exterior UV-rated satin/gloss polyurethane or natural penetrating teak/tung oil.',
        ],
      },
      {
        heading: 'Humidity & Dust-Free Varnishing',
        paragraphs: [
          'Wipe dust with a tack cloth right before brushing. Apply 3 thin even coats along the grain rather than 1 thick runny puddle—thin coats cure harder, dry faster, and never sag into ugly drips!',
        ],
      },
    ],
    typesList: [
      { name: 'Anti-Termite Oil/Preservative', description: 'Hidden roof frames, fascias, and floor joists.' },
      { name: 'Penetrating Wood Oil (Teak/Linseed)', description: 'Easy-renew outdoor decks; never flakes or peels.' },
      { name: 'UV Marine / Spar Varnish', description: 'Rich glossy film protecting front entrance doors.' },
      { name: 'Exterior Gloss Paint System', description: 'Wood primer + undercoat + 2 weatherproof gloss topcoats.' },
    ],
    characteristics: [
      'Ensure timber moisture is dry (~12–15%) before trapping it under glossy film coats.',
      'Renew sun-exposed front doors lightly every 2–3 years before raw grey wood appears.',
    ],
    advantages: [
      'Three thin varnished coats keep mahogany glowing richly for years against heavy storms.',
    ],
    disadvantages: [
      'Stiff interior varnish cracks and peels rapidly outdoors under intense UV radiation.',
    ],
    table: {
      title: 'Finish Selection Guide',
      headers: ['Location', 'Recommended System', 'Key Strength'],
      rows: [
        ['Hidden roof trusses', 'Anti-termite preservative', 'Blocks insects & fungal rot'],
        ['Exterior front door', 'Stain + 3 coats UV marine varnish', 'Flexes & blocks harsh sunlight'],
        ['Outdoor timber deck', 'Penetrating teak oil', 'Recoat fast without stripping'],
        ['Indoor furniture/wardrobe', 'Sanding sealer + PU lacquer', 'Smooth hard scratch shield'],
      ],
    },
    diagram: {
      title: 'Multi-Coat Exterior Door Protection',
      ascii:
        '   Wood ──> [Preservative] ──> [Sealer] ──> [UV Varnish ×3]\n' +
        '              ↑ Must soak cut BOTTOM & TOP end-grain!',
      description: 'End-grain absorbs up to 10× more water than flat faces; seal every edge before hanging.',
    },
    workedExamples: [
      {
        problem: 'A solid entrance door measures 0.90 m × 2.10 m. Calculate total area for 3 varnish coats on BOTH front and back faces (ignore thin edges; coverage = 12 m²/litre).',
        steps: [
          'Two faces = 2 × (0.90 × 2.10) = 3.78 m².',
          'Total coated area (3 coats) = 3.78 × 3 = 11.34 m².',
          'Litres needed = 11.34 ÷ 12 ≈ 0.95 L → buy 1.0 litre tin.',
        ],
        answer: 'One 1-litre tin covers all 3 coats neatly.',
      },
    ],
    keyPoints: [
      'Seal cut bottom and top end-grain on every exterior door before hanging.',
      'Step sanding grits smoothly (80 → 120 → 180) strictly ALONG the wood grain.',
      'Use flexible UV marine varnish outdoors and apply thin coats with 320-grit de-nibbing.',
    ],
    topicSummary: 'Proper end-grain sealing, progressive sanding, anti-termite soaking, and flexible UV finishes shield timber from Nigerian weather.',
    practiceQuestions: [
      { question: 'Which part of a wooden exterior door absorbs rainwater FASTEST if left unsealed?', options: ['Metal lock', 'Cut bottom and top end-grain', 'Flat centre panel', 'Brass hinges'], answer: 'Cut bottom and top end-grain', explanation: 'Open capillary tubes wick moisture directly inside.' },
      { question: 'Which sanding direction prevents ugly visible scratches under glossy varnish?', options: ['Circular swirls', 'Strictly along the wood grain', 'Perpendicular across the grain', 'Diagonal zig-zags'], answer: 'Strictly along the wood grain', explanation: 'Micro-grooves blend naturally with timber fibres.' },
      { question: 'What is the purpose of lightly rubbing 320-grit paper between dry varnish coats?', options: ['Removes all varnish', 'De-nibs dust specks for a silky mechanical key before the next coat', 'Bleaches colour', 'Softens knots'], answer: 'De-nibs dust specks for a silky mechanical key before the next coat', explanation: 'Yields a mirror-smooth final layer.' },
      { question: 'Why does standard interior brittle varnish peel quickly on a sunny front entrance door?', options: ['Too oily', 'Intense UV rays and heat movement crack rigid interior films', 'Attracts ants', 'Too thin'], answer: 'Intense UV rays and heat movement crack rigid interior films', explanation: 'Outdoor doors need flexible UV spar/marine varnish.' },
      { question: 'Correct sanding grit progression from rough planed board to varnish prep is:', options: ['220 → 80 → 120', '80 → 120 → 180', '180 → 60 → 100', '320 → 40 → 80'], answer: '80 → 120 → 180', explanation: 'Coarse to fine removes previous scratch marks evenly.' },
      { question: 'Before hoisting sawn structural trusses onto a roof, carpenters treat them with:', options: ['Cooking oil', 'Anti-termite penetrating wood preservative', 'Emulsion wall paint', 'Plain water'], answer: 'Anti-termite penetrating wood preservative', explanation: 'Protects hidden roof timber from silent insect attack.' },
    ],
  },
  {
    id: 'sss-carpentry-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'Third Term',
    order: 21,
    title: 'Reading Carpentry Blueprints',
    summary: 'Interpreting architectural floor plans, door/window schedules, roof framing plans, elevations, sections, scales (1:50, 1:100), and dimension symbols.',
    readMinutes: 11,
    introduction:
      'Every major site relies on accurate blueprints instead of guesswork. Being able to pull exact door swings, ceiling heights, truss spans, and joinery section cuts directly from architectural drawings wins respect—and bigger contracts!',
    definitions: [
      { term: 'Scale (e.g., 1:50 or 1:100)', meaning: 'Ratio shrinking real building size onto paper (at 1:100, 1 cm on paper = 100 cm = 1.0 m real).' },
      { term: 'Floor Plan', meaning: 'Horizontal slice looking downward (~1.2 m up) showing rooms, walls, door swing arcs, and window marks.' },
      { term: 'Door & Window Schedule', meaning: 'Reference table listing exact ID codes (D1, D2, W1), widths, heights, frame materials, and quantities.' },
      { term: 'Section View', meaning: 'Vertical slice cutting straight through foundation, floor, lintels, ceiling, and roof trusses showing true heights.' },
      { term: 'Elevation', meaning: 'Flat exterior view (Front, Rear, Left, Right) displaying roof slopes, fascia, steps, and exterior trims.' },
      { term: 'Datum / Finished Floor Level (FFL)', meaning: 'Reference elevation marked ±0.000 from which all sill, lintel, ceiling, and ridge heights measure.' },
    ],
    formulas: [
      { label: 'Reading Scaled Drawings', expression: 'Real Length = Paper Measurement × Scale Factor', notes: 'Always trust WRITTEN numeric dimensions over scaling directly with a ruler—prints often shrink slightly!' },
    ],
    notes: [
      'Watch door swing arcs on floor plans closely so hinges sit on the RIGHT side—doors should open inward toward blank walls without colliding with switches!',
    ],
    sections: [
      {
        heading: 'Matching D1/W1 Codes to the Schedule',
        paragraphs: [
          'Rather than cluttering plans with giant text, architects label every opening D1, D2, W1, etc. Always verify the exact door frame thickness, leaf width, and height inside the Schedule before cutting timber!',
        ],
      },
      {
        heading: 'Extracting Roof Details',
        paragraphs: [
          'Combine the Roof Plan (hip/gable valleys, overhangs, ridges) with Cross-Section AA (rafter pitch angle, ceiling height, tie-beam span, fascia detail) to price and fabricate trusses cleanly off-site.',
        ],
      },
    ],
    typesList: [
      { name: 'Plan (1:100)', description: 'Room layout, wall axes, door swings.' },
      { name: 'Section (1:50)', description: 'Truss heights, ceiling level, lintels.' },
      { name: 'Joinery Detail (1:10 / 1:5)', description: 'Exact cabinet rebates, mouldings, and frame profiles.' },
    ],
    characteristics: [
      'Dimensions on modern Nigerian drawings are expressed in millimetres (mm).',
      'Dashed hidden lines on plans show overhead roof eaves or lintel projections.',
    ],
    advantages: [
      'Reading blueprints catches clashes before costly timber gets cut wrong.',
    ],
    disadvantages: [
      'Ignoring revision dates risks building off outdated superseded prints.',
    ],
    table: {
      title: 'Common Architectural Plan Symbols',
      headers: ['Symbol / Code', 'Meaning for Carpenter'],
      rows: [
        ['Quarter-circle arc', 'Door swing direction & hinge side'],
        ['D1 / D2 / W1', 'Cross-reference ID in Door/Window Schedule'],
        ['FFL', 'Finished Floor Level datum reference'],
        ['Dashed outline', 'Overhead roof eaves, ceiling beam, or canopy'],
        ['CH / CLG 3,000', 'Ceiling height = 3,000 mm (3.0 m) above FFL'],
      ],
    },
    diagram: {
      title: 'Reading Scale 1:50',
      ascii:
        '   On Paper:   |──── 60 mm ────|\n' +
        '   Scale 1:50: 60 × 50 = 3,000 mm = 3.0 m Real Room Width!',
      description: 'Multiply paper millimetres by the scale factor—always verify against printed numbers.',
    },
    workedExamples: [
      {
        problem: 'A room wall measures 85 mm on a 1:50 architectural plan (no printed dimension visible). Estimate its real wall length in metres.',
        steps: [
          'Real length = 85 mm × 50 = 4,250 mm.',
          'Convert to metres: 4,250 ÷ 1,000 = 4.25 m.',
        ],
        answer: '4.25 m (always confirm on site before cutting).',
      },
    ],
    keyPoints: [
      'Always trust printed numeric dimensions over ruler-scaled prints.',
      'Check the Door/Window Schedule for exact sizes and revision dates.',
      'Cross-check floor plan swing arcs with light switches and room furniture.',
    ],
    topicSummary: 'Mastering scales, FFL datums, section cuts, and opening schedules prevents costly cutting mistakes on construction sites.',
    practiceQuestions: [
      { question: 'At a scale of 1:100, a wall drawn 45 mm long on paper represents what real distance?', options: ['0.45 m', '4.5 m', '45 m', '450 m'], answer: '4.5 m', explanation: '45 × 100 = 4,500 mm = 4.5 m.' },
      { question: 'Which drawing element shows exact door types, frame sizes, quantities, and materials in table form?', options: ['Site layout', 'Door & Window Schedule', 'Elevation view', 'Roof plan'], answer: 'Door & Window Schedule', explanation: 'Matches D1/D2/W1 labels on the floor plan.' },
      { question: 'Which view slices vertically through the building to expose ceiling height and roof truss geometry?', options: ['Floor plan', 'Cross-Section view', 'Front elevation', 'Title block'], answer: 'Cross-Section view', explanation: 'Shows true internal heights and construction layers.' },
      { question: 'Why should carpenters trust WRITTEN dimensions rather than scaling directly with a ruler?', options: ['Rulers fade', 'Photocopied/printed sheets often shrink slightly out of exact scale', 'Faster math', 'Shows nails'], answer: 'Photocopied/printed sheets often shrink slightly out of exact scale', explanation: 'Prevent cumulative layout errors.' },
      { question: 'On an architectural floor plan, a quarter-circle arc attached to a doorway indicates:', options: ['Window glass', 'Door swing arc and hinge side', 'Electrical duct', 'Floor slope'], answer: 'Door swing arc and hinge side', explanation: 'Prevents hanging doors swinging backwards.' },
      { question: 'What does the abbreviation FFL represent on carpentry drawings?', options: ['Frame Fastening Limit', 'Finished Floor Level datum', 'Flat Fascia Length', 'First Fix Line'], answer: 'Finished Floor Level datum', explanation: 'Baseline height for sills, doors, and ceilings.' },
    ],
  },
  {
    id: 'sss-carpentry-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'Third Term',
    order: 22,
    title: 'Estimating Timber & Nail Quantities',
    summary: 'Taking off structural roof timber lengths, board feet / cubic metres, plywood sheets, nail weights, waste allowances, and preparing honest quotes.',
    readMinutes: 12,
    introduction:
      'Under-quoting timber bankrupts contractors mid-roof; wild over-quoting loses clients to competitors. Systematic material take-offs, realistic cutting-waste buffers, and clear written labour estimates turn carpentry into a profitable business.',
    definitions: [
      { term: 'Take-Off (Bill of Quantities)', meaning: 'Line-by-line itemized list measuring exact lengths, sheets, hardware, and fasteners needed from drawings.' },
      { term: 'Cutting Waste Allowance', meaning: 'Extra buffer (typically 10–15% on roofs/floors; 5–10% on standard panels) covering off-cuts and defects.' },
      { term: 'Standard Nigerian Timber Length', meaning: 'Market sawn hardwood planks commonly sell in 12 ft (~3.6 m) standard lengths.' },
      { term: 'Linear Metre / Piece Count', meaning: 'Measuring narrow runs (purlins, architraves, skirting) directly by total run length divided by market length.' },
      { term: 'Hardware Schedule', meaning: 'Counting hinges, locks, hurricane straps, bolts, and nails per room/truss cleanly.' },
      { term: 'Labour + Profit Margin', meaning: 'Adding realistic workshop/site wages, transport, wear-and-tear, and fair net profit atop raw materials.' },
    ],
    formulas: [
      { label: 'Timber Volume Formula (m³)', expression: 'Volume = Thickness (m) × Width (m) × Length (m) × Quantity', notes: 'Convert 50×150 mm planks into metres: 0.05 × 0.15 × 3.6 = 0.027 m³ per standard length!' },
    ],
    notes: [
      'Always separate **Materials Estimate** (receipts visible to client) from **Workmanship / Labour Fee**—protects you smoothly if market timber prices spike overnight!',
    ],
    sections: [
      {
        heading: 'Calculating Market 12 ft (3.6 m) Lengths',
        paragraphs: [
          'Always round fractional pieces **UP** to whole standard market planks! Remember a 2.1 m rafter off-cut leaving 1.5 m left over may only serve short noggins, not another 2.1 m rafter—think physically about off-cut reuse!',
        ],
      },
      {
        heading: 'Estimating Nails & Fasteners',
        paragraphs: [
          'Typical roof framing budgets roughly 1.5–2 kg of 3-inch and 4-inch wire nails per truss (or ~10–15% extra bag weight), plus concrete nails, coach bolts, and galvanized hurricane straps per wall plate.',
        ],
      },
    ],
    typesList: [
      { name: 'Rough Carcassing Take-Off', description: 'Wall plates, rafters, tie beams, purlins, ceiling noggins.' },
      { name: 'Joinery / Finish Take-Off', description: 'Frames, door leaves, hinges, locks, architraves, varnish.' },
      { name: 'Site Preliminaries', description: 'Delivery truck hire, scaffolding, anti-termite chemical, power.' },
    ],
    characteristics: [
      'Check physical timber straightness and dry quality at the sawmill BEFORE loading.',
      'Date-limit written quotes (e.g., valid 14 days) during inflationary markets.',
    ],
    advantages: [
      'Itemized professional quotes build instant client trust and avoid payment disputes.',
    ],
    disadvantages: [
      'Forgetting transport, nails, preservatives, and sanding disks eats straight into your profit.',
    ],
    table: {
      title: 'Typical Waste Allowance Rules',
      headers: ['Work Item', 'Waste Factor', 'Reason'],
      rows: [
        ['Straight Purlins / Skirting', '8–10%', 'Simple end-butt cuts'],
        ['Hip / Valley Roof Framing', '12–15%', 'Heavy diagonal angle off-cuts'],
        ['Ceiling Boards / Plywood', '10%', 'Irregular room edge trims'],
        ['Hardware (Locks / Hinges)', 'Exact + 0–2 spares', 'Exact discrete count'],
      ],
    },
    diagram: {
      title: 'Total Quote Build-Up',
      ascii:
        '   Materials (Timber + Waste + Hardware)\n' +
        ' + Preservative / Varnish / Nails\n' +
        ' + Transport / Offloading\n' +
        ' + Skilled Labour + Helper Wages\n' +
        ' + Profit & Risk Margin\n' +
        ' ─────────────────────────────────\n' +
        ' = Final Clear Client Quote!',
      description: 'Never quote timber cost × 1 without transport, fasteners, waste, and workshop overhead.',
    },
    workedExamples: [
      {
        problem: 'A simple gable roof needs 100 linear metres of 50 × 75 mm purlins sold in 3.6 m market lengths. Allowing 10% cutting waste, how many lengths should be bought?',
        steps: [
          'Total length with waste = 100 × 1.10 = 110 m.',
          'Pieces = 110 ÷ 3.6 = 30.56 pieces.',
          'Round UP to whole planks = 31 market lengths.',
        ],
        answer: '31 standard 3.6 m lengths of 50 × 75 mm purlin.',
      },
    ],
    keyPoints: [
      'Add 10–15% cutting waste on timber and always round market planks UP.',
      'Calculate timber volume in m³ cleanly by converting millimetres to metres first.',
      'Include transport, nails, anti-termite chemical, and clear validity dates on quotes.',
    ],
    topicSummary: 'Accurate take-offs, waste allowances, off-cut awareness, and transparent quoting protect profit and build client trust.',
    practiceQuestions: [
      { question: 'Calculate the volume in m³ of one standard 50 mm × 100 mm × 3.6 m hardwood plank:', options: ['0.0018 m³', '0.018 m³', '0.18 m³', '1.8 m³'], answer: '0.018 m³', explanation: '0.05 × 0.10 × 3.6 = 0.018 m³.' },
      { question: 'Which roof type normally requires the HIGHEST timber cutting-waste allowance (~15%)?', options: ['Simple straight purlins', 'Complex hip and valley roofs', 'Flat shed roof', 'Fence rails'], answer: 'Complex hip and valley roofs', explanation: 'Many sloped diagonal cheek off-cuts.' },
      { question: 'You need 42.0 m of skirting sold in 3.6 m lengths (no waste). How many whole lengths must you purchase?', options: ['11', '12', '13', '14'], answer: '12', explanation: '42 ÷ 3.6 = 11.67 → round UP to 12.' },
      { question: 'Why should carpenters separate Material Costs from Labour Fees and put a 14-day validity date on quotes?', options: ['Confuses client', 'Protects against sudden market timber price inflation', 'Avoids paying helpers', 'Reduces nails'], answer: 'Protects against sudden market timber price inflation', explanation: 'Keeps estimates transparent and sustainable.' },
      { question: 'Which item is commonly FORGOTTEN in beginner quotes, silently destroying profit?', options: ['Main doors', 'Transport, nails, anti-termite oil, and sanding discs', 'Room width', 'Roof height'], answer: 'Transport, nails, anti-termite oil, and sanding discs', explanation: 'Consumables add up fast across jobs.' },
      { question: 'Typical market standard length for sawn hardwood planks in Nigerian timber markets is around:', options: ['1.2 m (4 ft)', '3.6 m (12 ft)', '8.0 m (26 ft)', '10.0 m (33 ft)'], answer: '3.6 m (12 ft)', explanation: 'Common 12-foot milled plank standard.' },
    ],
  },
  {
    id: 'sss-carpentry-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'Third Term',
    order: 23,
    title: 'Maintenance & Termite Repair',
    summary: 'Spotting silent termite mud tubes and fungal rot early, splicing damaged rafters/jambs, easing stuck swollen doors, and tightening sagging hinges.',
    readMinutes: 10,
    introduction:
      'Repairing and upgrading older Nigerian homes generates steady year-round income! Learning to spot subterranean termites, fix damp rotten door bottoms, and splice solid timber keeps buildings standing decades longer.',
    definitions: [
      { term: 'Subterranean Termite Mud Tube', meaning: 'Pencil-thick earthen tunnels built up foundations and walls hiding moisture-loving wood-eating termites.' },
      { term: 'Wet Rot / Dry Rot', meaning: 'Fungal decay softening wet poorly ventilated timber into crumbly dark fibrous powder.' },
      { term: 'Scarf / Sister Repair', meaning: 'Bolting a strong new treated beam tightly alongside (sistering) a cracked or weakened roof rafter.' },
      { term: 'Dutchman / Splice Patch', meaning: 'Cutting out rotten jamb/door bases cleanly and gluing/dowelling a matching dry hardwood replacement block.' },
      { term: 'Stripped Screw Repair', meaning: 'Plugging oversized worn hinge holes solidly with glued hardwood dowels or toothpicks before re-driving screws.' },
      { term: 'Easing a Stuck Door', meaning: 'Identifying tight rub marks, lightly planing high spots, and immediately re-sealing bare wood.' },
    ],
    formulas: [
      { label: 'Core Rule of Timber Repair', expression: 'Fix the WATER LEAK / TERMITE PATH FIRST  →  THEN Replace Wood!', notes: 'Installing fresh wood next to an active roof leak or termite nest simply feeds them a brand-new meal!' },
    ],
    notes: [
      'Poke suspicious hollow-sounding architraves and skirting boards gently with a screwdriver—intact thin paint shells often hide completely hollow eaten timber inside!',
    ],
    sections: [
      {
        heading: 'Erasing Termite Infestations Safely',
        paragraphs: [
          'Trace mud tubes right back to soil contact, break tunnels, treat perimeter ground trenching and adjacent timber with approved termiticide, remove heavily hollowed wood far away to destroy, and replace using pressure-treated hardwood!',
        ],
      },
      {
        heading: 'Quick Fixes for Common Home Calls',
        paragraphs: [
          'Fix sagging doors by tightening loose top hinges (swap one short screw for a long 75 mm screw biting straight into solid backing!). Fix swelling doors only slightly after verifying whether moisture or loose hinges caused the rub.',
        ],
      },
    ],
    typesList: [
      { name: 'Sistering Rafters', description: 'Reinforces cracked roof beams quickly without ripping ceilings off.' },
      { name: 'Hardwood Dowel Plug', description: 'Restores rock-solid grip inside stripped hinge screw holes.' },
      { name: 'Bottom Jamb Splice', description: 'Replaces rotted damp external door-frame feet cleanly.' },
    ],
    characteristics: [
      'Cut back past visibly rotten fibres into solid bright dry wood before splicing.',
      'Re-seal freshly planed edges immediately to block fresh rainy-season swelling.',
    ],
    advantages: [
      'Targeted structural repairs cost a fraction of tearing out entire roofs or frames.',
    ],
    disadvantages: [
      'Painting straight over soft rotten wood hides structural decay until dangerous collapse.',
    ],
    table: {
      title: 'Common Defect Diagnosis & Repair',
      headers: ['Symptom', 'Likely Cause', 'Best First Fix'],
      rows: [
        ['Earthy tunnels on wall', 'Subterranean termites', 'Trace/treat source + replace hollowed timber'],
        ['Top door corner rubs lock jamb', 'Sagging loose top hinge', 'Drive long screw + dowel stripped hole'],
        ['Crumbly dark base on jamb', 'Rain splash / wet rot', 'Cut to sound wood + hardwood splice + seal'],
        ['Bouncing cracked attic rafter', 'Overload / rot', 'Bolt treated sister rafter overlapping ≥600 mm'],
      ],
    },
    diagram: {
      title: 'Sistering a Weakened Roof Rafter',
      ascii:
        '   ──[ New Treated Sister Beam ]──\n' +
        '     ●       ●   × Crack   ●       ●  ← Bolts + washers\n' +
        '   ═══════════╳═════════════════════  Old Rafter',
      description: 'Bolting a matching beam spanning well past both sides of the crack restores full strength.',
    },
    workedExamples: [
      {
        problem: 'A damaged rafter has a cracked 400 mm section in the middle. If a treated sister beam must overlap at least 600 mm of sound timber on BOTH sides of the crack, what minimum length of sister timber is needed?',
        steps: [
          'Length = Left overlap + Crack + Right overlap.',
          'Length = 600 + 400 + 600 = 1,600 mm (1.6 m).',
        ],
        answer: 'Minimum 1.6 m treated sister timber.',
      },
    ],
    keyPoints: [
      'Always eliminate the water leak or termite nest BEFORE installing fresh timber.',
      'Use glued hardwood dowels to rebuild stripped hinge screw holes.',
      'Bolt treated sister rafters well past damaged zones (~600 mm each side).',
    ],
    topicSummary: 'Root-cause termite/moisture fixes, solid dowel repairs, bottom splices, and sistered beams restore ageing woodwork safely.',
    practiceQuestions: [
      { question: 'What is the unmistakable warning sign of subterranean termites attacking indoor wooden door frames?', options: ['Glossy paint', 'Pencil-thick earthy mud tubes climbing walls/skirting', 'White dust only', 'Tight hinges'], answer: 'Pencil-thick earthy mud tubes climbing walls/skirting', explanation: 'Termites shield themselves from dry air inside mud tunnels.' },
      { question: 'Before replacing a rotten leaking roof purlin with brand-new wood, the FIRST mandatory step is:', options: ['Apply varnish', 'Fix the active roof leak letting water in', 'Hang heavier sheets', 'Sand paint'], answer: 'Fix the active roof leak letting water in', explanation: 'Unfixed leaks rapidly rot new timber too.' },
      { question: 'How do skilled carpenters repair a stripped hinge screw hole that spins freely without tightening?', options: ['Wrap in wet tissue', 'Glue a tight hardwood dowel plug in the hole, flush-cut, then re-drill pilot', 'Hammer nails sideways', 'Ignore it'], answer: 'Glue a tight hardwood dowel plug in the hole, flush-cut, then re-drill pilot', explanation: 'Restores strong fresh hardwood fibres.' },
      { question: 'Bolting a sound new treated beam tightly alongside a cracked rafter is called:', options: ['Mitreing', 'Sistering', 'Planing', 'Housing'], answer: 'Sistering', explanation: 'Shares structural bending loads safely.' },
      { question: 'A door sags slightly so its top lock corner scrapes the jamb. What simple fix often pulls it square again?', options: ['Cut top off first', 'Drive one long 75 mm screw through the top hinge into solid frame backing', 'Oil the lock', 'Remove middle hinge'], answer: 'Drive one long 75 mm screw through the top hinge into solid frame backing', explanation: 'Pulls the sagging hinge leaf firmly back into line.' },
      { question: 'When easing a sticking door by planing its tight wooden edge, what must you do immediately afterward?', options: ['Wet it with water', 'Re-seal/prime the raw planed wood edge', 'Add extra glue', 'Remove hinges'], answer: 'Re-seal/prime the raw planed wood edge', explanation: 'Stops rapid moisture reabsorption next wet season.' },
    ],
  },
  {
    id: 'sss-carpentry-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'Third Term',
    order: 24,
    title: 'Self-Employment in Carpentry',
    summary: 'Starting a profitable carpentry workshop or mobile contracting service: startup tools, niche selection, contracts, milestone payments, branding, and apprentice ethics.',
    readMinutes: 11,
    introduction:
      'Every estate, school, office, and family home in Nigeria needs skilled, trustworthy carpenters. Turning technical mastery into a respected, honest business lets you create lasting wealth and train the next generation of artisans!',
    definitions: [
      { term: 'Niche Specialization', meaning: 'Focusing deeply on high-margin markets like fitted kitchens, solid doors, roof trusses, or bespoke interiors.' },
      { term: 'Milestone Payment Schedule', meaning: 'Staged contracts protecting both client and artisan (e.g., 60% mobilization, 30% mid-progress, 10% final handover).' },
      { term: 'Written Scope of Work', meaning: 'Simple signed agreement detailing exact wood species, dimensions, finish colour, hardware, delivery date, and exclusions.' },
      { term: 'Cash-Flow Discipline', meaning: 'Keeping material deposits STRICTLY separated from personal spending so jobs never stall halfway.' },
      { term: 'Portfolio', meaning: 'Clean smartphone photos showing crisp before/after kitchens, doors, ceilings, and neat roof frames.' },
      { term: 'Apprenticeship Ethics', meaning: 'Teaching trainees honestly, paying stipends fairly, maintaining safe habits, and delivering punctual work.' },
    ],
    formulas: [
      { label: 'Basic Job Profitability Equation', expression: 'Net Profit = Contract Price − (Materials + Transport + Labour + Overhead)', notes: 'Always price overhead (electricity, blade sharpening, workshop rent, tool wear) inside every job!' },
    ],
    notes: [
      'A punctual carpenter who delivers EXACTLY the wood species promised and answers phone calls reliably beats 90% of competitors automatically!',
    ],
    sections: [
      {
        heading: 'Starting Lean & Growing Smart',
        paragraphs: [
          'You do not need a giant factory on Day 1! Begin with dependable core tools (circular saw, cordless drill, jig saw, sharp chisels, levels, clamps), partner with local panel-cutting/edge-banding mills for big kitchens, and reinvest early profits into better machines.',
        ],
      },
      {
        heading: 'Reputation, Referrals & Digital Visibility',
        paragraphs: [
          'Photograph every finished project in bright natural light before leaving the room. Post crisp honest work on WhatsApp Business/Instagram, hand clients clean invoices, and ask happy homeowners for referrals to their estates.',
        ],
      },
    ],
    typesList: [
      { name: 'Site Contracting', description: 'Roofing, formwork, ceilings, and estate door-hanging teams.' },
      { name: 'Modular Kitchen & Wardrobe Studio', description: 'High-demand urban fitted furniture fabrication.' },
      { name: 'Hardwood Doors & Maintenance', description: 'Steady residential repairs and custom mahogany doors.' },
    ],
    characteristics: [
      'Deliver written receipts for every client deposit and variation order.',
      'Clean up sawdust completely before calling the homeowner to inspect.',
    ],
    advantages: [
      'Low startup barrier with continuous demand across booming Nigerian cities.',
    ],
    disadvantages: [
      'Poor cash separation and missed delivery promises quickly destroy referrals.',
    ],
    table: {
      title: 'Typical Fair Staged Contract Terms',
      headers: ['Milestone', 'Share', 'Trigger'],
      rows: [
        ['Mobilization Deposit', '50–60%', 'Signed quote; buys core timber & hardware'],
        ['Mid-Progress / Delivery', '30%', 'Frames/carcasses assembled & delivered to site'],
        ['Final Sign-Off', '10–20%', 'Doors adjusted, wiped clean & client satisfied'],
      ],
    },
    diagram: {
      title: 'Sustainable Carpentry Business Cycle',
      ascii:
        '   Honest Quote ─> Deposit ─> Quality Build ─> Clean Handover\n' +
        '        ▲                                             │\n' +
        '        └─────── Word-of-Mouth Estate Referrals <─────┘',
      description: 'Reliability and clean finishing turn every single job into your next three referrals.',
    },
    workedExamples: [
      {
        problem: 'A fitted wardrobe contract is ₦600,000. Materials cost ₦340,000, transport/consumables ₦40,000, helper wages ₦70,000, and workshop overhead ₦30,000. Calculate Net Profit and Profit Margin (%).',
        steps: [
          'Total costs = 340,000 + 40,000 + 70,000 + 30,000 = ₦480,000.',
          'Net Profit = 600,000 − 480,000 = ₦120,000.',
          'Margin = (120,000 ÷ 600,000) × 100 = 20%.',
        ],
        answer: '₦120,000 net profit (20% margin).',
      },
    ],
    keyPoints: [
      'Separate client material deposits strictly from personal living cash.',
      'Use clear written scopes naming wood species, finishes, timelines, and milestones.',
      'Sweep spotless, deliver on time, and build a crisp photo portfolio for referrals.',
    ],
    topicSummary: 'Clear contracts, honest material discipline, lean tool growth, and punctual clean delivery build lasting carpentry enterprises.',
    practiceQuestions: [
      { question: 'Why should client mobilization deposits NEVER be mixed into personal daily spending money?', options: ['Hard to count', 'Draining material funds stalls jobs mid-way and destroys reputation', 'Bank fees', 'Attracts tax'], answer: 'Draining material funds stalls jobs mid-way and destroys reputation', explanation: 'Cash-flow discipline keeps every project moving.' },
      { question: 'Which agreement protects BOTH carpenter and client against misunderstandings over wood type or paint colour?', options: ['Verbal promise', 'Signed written scope of work listing exact species, sizes, and finishes', 'Handshake only', 'Text sticker'], answer: 'Signed written scope of work listing exact species, sizes, and finishes', explanation: 'Creates crystal-clear shared expectations.' },
      { question: 'A ₦400,000 door contract costs ₦300,000 total (materials + labour + transport). Net profit is:', options: ['₦50,000', '₦100,000', '₦150,000', '₦300,000'], answer: '₦100,000', explanation: '400,000 − 300,000 = ₦100,000.' },
      { question: 'Smart beginners starting a modern kitchen-cabinet business WITHOUT buying giant saws often:', options: ['Give up', 'Outsource precision board-cutting and edge-banding to commercial panel mills', 'Cut with handsaws only', 'Use cardboard'], answer: 'Outsource precision board-cutting and edge-banding to commercial panel mills', explanation: 'Gives factory accuracy with minimal upfront capital.' },
      { question: 'What simple final habit leaves homeowners thrilled to recommend you across their whole estate?', options: ['Leaving nails everywhere', 'Sweeping sawdust spotless and wiping fingerprints off before handover', 'Demanding extra tip', 'Delaying delivery'], answer: 'Sweeping sawdust spotless and wiping fingerprints off before handover', explanation: 'First impression at handover drives referrals.' },
      { question: 'In staged carpentry contracts, when is the final 10–20% balance normally released?', options: ['Before cutting wood', 'Only after installation is complete, adjusted, and inspected cleanly', 'One year later', 'Never'], answer: 'Only after installation is complete, adjusted, and inspected cleanly', explanation: 'Aligns client confidence with quality completion.' },
    ],
  },
];
