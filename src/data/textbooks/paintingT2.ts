import type {ExtraSubjectTopic} from '../../types';

export const PAINTING_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-painting-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'Second Term',
    order: 9,
    title: 'Paint Types & Application Tools',
    summary: 'Matching brushes, foam/microfibre rollers, pads, and trays to emulsion, gloss, varnish, and textured finishes with zero waste.',
    readMinutes: 11,
    introduction:
      'Picking the wrong applicator doubles labour and leaves lint, brush grooves, or sagging drips. Skilled painters match bristles, roller sleeves, paint pads, and extension poles cleanly to every coating.',
    definitions: [
      { term: 'Flat Brush (Wall Brush)', meaning: 'Wide 75–100 mm brush ideal for loading emulsion rapidly across wide smooth panels and fascia boards.' },
      { term: 'Foam Roller', meaning: 'Closed-cell smooth sponge sleeve delivering near-mirror finishes on flat doors and kitchen cabinets.' },
      { term: 'Microfibre Sleeve', meaning: 'Lint-free high-capacity roller holding thick even loads with minimal fine splatter.' },
      { term: 'Paint Pad', meaning: 'Flat flocked applicator gliding crisply along straight window trims and behind narrow pipes.' },
      { term: 'Scuttle / Roller Grid', meaning: 'Deep paint bucket fitted with an angled metal mesh screen letting painters strip excess roller paint evenly.' },
      { term: 'Kettle (Painter’s Pot)', meaning: 'Clean small carry pot holding ~1–2 L while climbing ladders so large heavy 20 L drums stay safely on the floor.' },
    ],
    formulas: [
      { label: 'Rule of Decanting Paint', expression: 'Work from a Clean Small Kettle — NEVER Dip Dirty Brushes in the 20 L Drum', notes: 'Dust and dried crumbs knocked inside the main drum spoil the entire batch!' },
    ],
    notes: [
      'Always wrap wet rollers or brushes tightly in cling film during short lunch breaks—never leave them drying stiff in open air.',
    ],
    sections: [
      {
        heading: 'Pre-Conditioning New Rollers & Brushes',
        paragraphs: [
          'Spin or strip loose fuzz off brand-new fabric rollers using masking tape before dipping into paint. Lightly dampen water-based sleeves with clean water (shaking excess out) so dry core fibres do not grab tacky paint on the very first stroke.',
        ],
      },
      {
        heading: 'Picking Tools for Difficult Zones',
        paragraphs: [
          'Use slender angled radiator/extension brushes behind mounted pipes and A/C conduits, crisp 38–50 mm sash brushes around door architraves, and telescoping poles on high ceilings so ladders shift far less often.',
        ],
      },
    ],
    typesList: [
      { name: '25–50 mm Sash Brush', description: 'Window bars, door frames, skirting boards, ceiling cut-in lines.' },
      { name: '230 mm Microfibre Roller', description: 'Wide interior walls, bedrooms, smooth exterior plaster.' },
      { name: 'Texture Sponge / Loop Roller', description: 'Creates decorative relief ripples in thick textured acrylic.' },
    ],
    characteristics: [
      'A metal roller grid inside a deep scuttle loads faster than shallow flat plastic trays.',
      'High-quality rounded filaments release paint smoothly without tramline ridges.',
    ],
    advantages: [
      'Proper tool matching speeds rooms by 2× and slashes splatter cleanup.',
    ],
    disadvantages: [
      'Cheap foam sleeves dissolve quickly inside strong solvent thinners or lacquers.',
    ],
    table: {
      title: 'Applicator Matching Matrix',
      headers: ['Paint & Surface', 'Best Applicator', 'Avoid Using'],
      rows: [
        ['Silk emulsion on flat walls', 'Microfibre 9–12 mm roller', 'Tiny 25 mm brush'],
        ['Alkyd gloss on flush door', 'Dense foam roller + tip-off brush', 'Long fluffy masonry roller'],
        ['Exterior rough render', '20 mm long-nap roller', 'Flat foam pad'],
        ['Ceiling-wall corner edge', '50 mm angled cutting-in brush', 'Wide 230 mm roller'],
      ],
    },
    diagram: {
      title: 'Decanting Safe Ladder Workflow',
      ascii:
        '  [20 L Main Bucket] (sealed on floor)\n' +
        '         │ pour ~1.5 L\n' +
        '         ▼\n' +
        '  [Painter’s Kettle] (hooked safely) -> Clean dip & zero contamination!',
      description: 'Decanting keeps dust, rust flakes, and dried skin out of expensive main stock.',
    },
    workedExamples: [
      {
        problem: 'A decorator paints a glossy red wooden front door with a fuzzy 18 mm masonry roller. What finish defect appears?',
        steps: [
          'Long thick fibres trap excess oil enamel and leave coarse orange-peel bumps and lint hairs.',
          'Switching to a short dense foam sleeve (lightly tipped off with a fine brush) creates glass-smooth gloss.',
        ],
        answer: 'Coarse bumpy orange-peel texture and trapped lint; switch to dense foam roller + fine brush tip-off.',
      },
    ],
    keyPoints: [
      'Always decant into a clean small kettle rather than dipping straight into 20 L drums.',
      'De-lint new rollers with masking tape before first dip.',
      'Keep separate tool sets for water-based vs solvent-based coatings.',
    ],
    topicSummary: 'Matching brushes, sleeves, foam rollers, and grids cleanly to each paint type ensures fast smooth defect-free finishes.',
    practiceQuestions: [
      { question: 'Why should painters pour small amounts into a separate kettle rather than dipping straight into the main 20 L drum?', options: ['Paint dries faster in kettles', 'Keeps dirt, bristles, and dried skins from contaminating the main stock', 'Changes gloss level', 'Avoids stirring'], answer: 'Keeps dirt, bristles, and dried skins from contaminating the main stock', explanation: 'Preserves clean leftover paint for touch-ups.' },
      { question: 'Which tool achieves the sleekest smooth finish on a flat painted wooden flush door?', options: ['Long-nap masonry roller', 'Dense foam roller (tipped off with fine brush)', 'Steel trowel', 'Broom'], answer: 'Dense foam roller (tipped off with fine brush)', explanation: 'Fine closed-cell foam eliminates coarse stipple marks.' },
      { question: 'How do you quickly remove loose manufacturing lint from a brand-new roller sleeve?', options: ['Wash in petrol', 'Wrap & peel masking tape around the dry sleeve', 'Burn with lighter', 'Soak in acid'], answer: 'Wrap & peel masking tape around the dry sleeve', explanation: 'Lifts stray fibres cleanly before dipping.' },
      { question: 'What is the mesh screen placed inside a painter’s scuttle bucket used for?', options: ['Filtering water only', 'Rolling off excess paint evenly across the sleeve', 'Holding brushes upside down', 'Mixing cement'], answer: 'Rolling off excess paint evenly across the sleeve', explanation: 'Prevents overloaded dripping rollers.' },
      { question: 'Why must you NOT leave water-based emulsion rollers sitting open during a 30-minute break?', options: ['Too bright', 'Paint skins dry hard around fibres, spoiling smooth pickup', 'Attracts magnets', 'Turns red'], answer: 'Paint skins dry hard around fibres, spoiling smooth pickup', explanation: 'Wrap snugly in plastic film to keep air out.' },
      { question: 'Which applicator excels at razor-straight corners where walls meet white POP ceilings?', options: ['50 mm angled cutting-in sash brush', '25 mm masonry roller', 'Wide sponge', 'Scraper blade'], answer: '50 mm angled cutting-in sash brush', explanation: 'Precision chisel edge tracks straight lines effortlessly.' },
    ],
  },
  {
    id: 'sss-painting-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'Second Term',
    order: 10,
    title: 'Brush & Roller Application Technique',
    summary: 'Wet-edge discipline, cutting-in first, the W-pattern rolling technique, cross-brushing & laying off, and avoiding lap marks or runs.',
    readMinutes: 12,
    introduction:
      'Even premium paint looks streaky when rolled randomly over half-dry edges. Mastering cutting-in, the "W" spread pattern, and maintaining a continuous wet edge produces seamless hotel-grade walls.',
    definitions: [
      { term: 'Wet Edge', meaning: 'Joining each freshly rolled/brushed strip directly into paint that is STILL wet so no shiny double-thick overlap line appears.' },
      { term: 'Lap Marks (Flashing)', meaning: 'Visible darker shiny bands created when fresh wet paint overlaps onto an already half-dried section.' },
      { term: 'Cutting In', meaning: 'Carefully brushing crisp narrow borders (~50–75 mm) along ceilings, corners, switches, and skirtings BEFORE rolling the open wall.' },
      { term: 'Laying Off (Tipping Off)', meaning: 'Finishing brushed panels with feather-light single directional strokes using almost-dry bristle tips to erase lap marks.' },
      { term: 'W / M Pattern', meaning: 'Rolling loaded paint diagonally in a large W shape (~1 m²), then filling back evenly vertically top-to-bottom.' },
      { term: 'Boxing a Corner / Shadow Line', meaning: 'Brushing vertical door edges strictly along logical grain/panel sequence so joints stay clean.' },
    ],
    formulas: [
      { label: 'Ideal Room Painting Sequence', expression: '1. Ceiling ──► 2. Wall Cut-In & Roll ──► 3. Doors / Trim / Skirtings', notes: 'Work strictly top-to-bottom so tiny ceiling spatters never ruin finished lower trim!' },
    ],
    notes: [
      'Always finish each rolling pass in the SAME direction (typically straight downward or upward) so subtle roller nap grain reflects light uniformly.',
    ],
    sections: [
      {
        heading: 'How to Cut In Without Masking Tape Bleeding',
        paragraphs: [
          'Load the brush 1/3 deep, set bristles ~15 mm from the corner, fan tips smoothly straight onto the edge line, and glide steadily along the corner keeping wrist relaxed. Immediately roll the adjacent main wall right up near the cut-in line while it is STILL wet—no "picture framing" border line!',
        ],
      },
      {
        heading: 'Applying Gloss Enamel Without Runs or Sags',
        paragraphs: [
          'Apply oil gloss sparingly, brush crosswise to spread evenly, cross-brush vertically to distribute thickness, then feather-tip lightly upward in one clean stroke. Check edges 5 minutes later for sneaky drips gathering along panel mouldings and brush flat immediately.',
        ],
      },
    ],
    typesList: [
      { name: 'Cutting-In Border', description: 'Crisp brush perimeter freeing rollers from hitting ceilings.' },
      { name: 'W-Pattern Spread', description: 'Distributes heavy roller load without puddles or dry gaps.' },
      { name: 'Directional Lay-Off', description: 'Feather-light single sweep eliminating visible texture shifts.' },
    ],
    characteristics: [
      'Stop rolling only at natural room breaks (corners, door frames)—never pause mid-wall!',
      'Moderate even pressure beats squeezing the roller handle flat (which leaves raised wheel ridges).',
    ],
    advantages: [
      'Wet-edge speed eliminates ugly patchy stripes in sunny side-lit rooms.',
    ],
    disadvantages: [
      'Painting directly into midday hot sun dries edges too fast to blend cleanly.',
    ],
    table: {
      title: 'Common Application Mistakes & Fixes',
      headers: ['Defect Seen', 'Root Technique Mistake', 'Immediate Cure'],
      rows: [
        ['Shiny stripe down wall middle', 'Stopped mid-wall; painted wet over dry edge', 'Work wall-to-wall maintaining wet edge'],
        ['Picture-frame border outline', 'Cut in entire room 1 hour before rolling', 'Cut & roll ONE wall at a time'],
        ['Vertical sags / curtains', 'Too much heavy gloss applied at once', 'Spread thinner + inspect 5 min later'],
        ['Raised roller ridge tracks', 'Pressing roller too hard sideways', 'Light even pressure + overlap half width'],
      ],
    },
    diagram: {
      title: 'The "W" Rolling & Blending Pattern',
      ascii:
        '   Step 1: Roll W        Step 2: Fill Horizontal   Step 3: Light Finish\n' +
        '    \\    /\\    /          ═══════════════            │  │  │  │  │\n' +
        '     \\  /  \\  /           ═══════════════            ▼  ▼  ▼  ▼  ▼\n' +
        '      \\/    \\/            (even distribution)       (uniform sheen!)',
      description: 'Unload excess evenly first, spread flat, then finish every strip gently in one direction.',
    },
    workedExamples: [
      {
        problem: 'A painter cuts in all four walls of a bright sunny lounge before taking lunch, then rolls the middle sections afterwards. What appears when dry?',
        steps: [
          'The brushed borders dried completely during lunch.',
          'Rolling fresh wet emulsion over dry border paint double-coats that strip ("picture framing" lap marks).',
          'Fix: Cut in and roll ONE single wall continuously corner-to-corner before stopping.',
        ],
        answer: 'Visible shiny "picture-frame" lap marks around every wall edge.',
      },
    ],
    keyPoints: [
      'Paint top-to-bottom: Ceiling → Walls → Trim/Skirting.',
      'Maintain a continuous wet edge corner-to-corner to prevent lap marks.',
      'Never press rollers dry or hard—keep gentle uniform overlap.',
    ],
    topicSummary: 'Sequence discipline, W-pattern rolling, wet-edge blending, and light laying-off deliver seamless streak-free rooms.',
    practiceQuestions: [
      { question: 'What is the correct top-to-bottom painting order when redecorating a whole room?', options: ['Skirting → Walls → Ceiling', 'Ceiling → Walls → Doors/Skirting', 'Walls → Ceiling → Floors', 'Doors → Floor → Ceiling'], answer: 'Ceiling → Walls → Doors/Skirting', explanation: 'Prevents gravity drips from ruining finished lower surfaces.' },
      { question: 'What causes shiny vertical "lap marks" down the middle of a newly painted wall?', options: ['Too much ventilation', 'Overlapping fresh wet paint onto a partially dried strip', 'Using clean rollers', 'White ceilings'], answer: 'Overlapping fresh wet paint onto a partially dried strip', explanation: 'Double-coated dried overlap reflects light differently.' },
      { question: 'Why should you cut in and roll ONE wall at a time instead of cutting in the entire house first?', options: ['Saves brushes', 'Keeps cut-in border wet so the roller blends seamlessly without picture-framing', 'Makes paint thicker', 'Reduces smell'], answer: 'Keeps cut-in border wet so the roller blends seamlessly without picture-framing', explanation: 'Preserves a continuous wet edge.' },
      { question: 'Why do painters unload roller paint in a large diagonal "W" shape first?', options: ['For fun art', 'To distribute thick initial paint evenly before filling and laying off', 'To dry the wall faster', 'To scrape plaster'], answer: 'To distribute thick initial paint evenly before filling and laying off', explanation: 'Prevents thick globs and dripping lines.' },
      { question: 'What does "laying off" refer to when brushing oil gloss on wooden doors?', options: ['Resting on a scaffold', 'Feather-light single finishing strokes erasing brush overlap marks', 'Stripping old varnish', 'Pouring excess paint'], answer: 'Feather-light single finishing strokes erasing brush overlap marks', explanation: 'Levels wet enamel smoothly.' },
      { question: 'Why do harsh raised vertical ridge marks appear along roller passes?', options: ['Roller is too clean', 'Pressing too hard against the edge of the sleeve', 'Painting too slowly', 'Wrong colour'], answer: 'Pressing too hard against the edge of the sleeve', explanation: 'Excess pressure squeezes beads out past sleeve ends.' },
    ],
  },
  {
    id: 'sss-painting-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'Second Term',
    order: 11,
    title: 'Spray Painting Basics & Airflow',
    summary: 'Air-atomized HVLP vs airless sprayers, spray distance/overlap (50%), gun perpendicular angle, viscosity cups, overspray control, and safety.',
    readMinutes: 12,
    introduction:
      'Spraying delivers showroom glass-smooth finishes on kitchen cabinets, cars, metal gates, and vast commercial warehouses in minutes. Poor gun distance, wrong viscosity, or zero masking leaves foggy overspray everywhere and harms lungs rapidly.',
    definitions: [
      { term: 'HVLP (High Volume Low Pressure)', meaning: 'Compressed-air spray system using high air volume at low nozzle pressure to reduce bounce-back overspray and boost paint transfer.' },
      { term: 'Airless Sprayer', meaning: 'High-pressure piston pump forcing thick un-thinned paint straight through a tiny tip orifice—ideal for vast building walls.' },
      { term: 'Atomization', meaning: 'Breaking liquid paint into a fine misty fan of microscopic droplets for smooth uniform deposition.' },
      { term: 'Overspray', meaning: 'Airborne paint mist drifting away from the target onto neighbouring floors, glass, cars, or lungs.' },
      { term: 'Fan Pattern', meaning: 'The flat oval/vertical spray footprint controlled by gun air cap settings.' },
      { term: 'Dry Spray', meaning: 'Rough dusty finish formed when the gun sits too far away so droplets partially dry mid-air before hitting the wall.' },
    ],
    formulas: [
      { label: 'Core Spray Pass Overlap Rule', expression: '50% Pass Overlap | Distance ≈ 150–250 mm (HVLP) | Perpendicular 90°', notes: 'Trigger ON only AFTER gun starts moving; release BEFORE stopping to eliminate heavy edge blobs!' },
    ],
    notes: [
      'NEVER aim an airless spray gun nozzle near skin or fingers—extreme hydraulic pressure (2,000+ psi) can inject toxic paint straight under skin causing severe medical emergencies!',
    ],
    sections: [
      {
        heading: 'Preventing Arcing & Uneven Stripes',
        paragraphs: [
          'Keep your forearm level moving straight parallel to the surface—never swing your wrist like a windshield wiper! Arcing moves the nozzle closer in the middle (causing wet sagging runs) and farther at edges (causing dry dusty spray).',
        ],
      },
      {
        heading: 'Masking, Straining & Exhaust Safety',
        paragraphs: [
          'Always strain paint through a fine conical mesh filter before filling cups—tiny dried specks jam precision tips immediately. Mask adjacent glass, hinges, and floors fully. Spray indoors only with cross-flow exhaust fans and properly fitted organic vapour cartridge respirators.',
        ],
      },
    ],
    typesList: [
      { name: 'HVLP Gravity Cup Gun', description: 'Fine furniture, cars, doors, metal cabinets, low overspray.' },
      { name: 'Airless Piston Sprayer', description: 'Fast commercial ceilings, school exteriors, large halls.' },
      { name: 'Aerosol Spray Can', description: 'Small touch-ups, bicycle frames, stencils, signage.' },
    ],
    characteristics: [
      'Higher viscosity needs thinning slightly (check Ford/Zahn viscosity cup) for smooth HVLP atomization.',
      '50% overlap ensures every square centimetre receives exactly two half-passes = full wet coat.',
    ],
    advantages: [
      'Zero brush/roller marks; penetrates ornate burglar-proof gate scrolls effortlessly.',
    ],
    disadvantages: [
      'Requires extensive masking prep and stricter breathing/explosion-proof ventilation.',
    ],
    table: {
      title: 'Spray Gun Troubleshooting Guide',
      headers: ['Spray Defect', 'Probable Cause', 'Immediate Adjustment'],
      rows: [
        ['Sagging drips / curtains', 'Gun too close or moving too slow', 'Back off to ~200 mm; move steadier'],
        ['Rough dusty sandpaper feel', 'Gun too far / paint drying mid-air', 'Bring closer & add slight retarder/thinner'],
        ['Heavy spots at ends of stroke', 'Holding trigger while pausing at turn', 'Trigger ON mid-stroke, OFF before turn'],
        ['Sputtering / split fan', 'Dried lump blocking tiny tip', 'Release pressure, clean tip & strain paint'],
      ],
    },
    diagram: {
      title: 'Parallel Gun Travel vs. Wrong Wrist Arcing',
      ascii:
        '  RIGHT (Parallel 90°):   [Gun] ───► ───► ───►   (Equal distance!)\n' +
        '                          ────────────────────\n' +
        '  WRONG (Wrist Arcing):       (Close = Run!)\n' +
        '                        (Far)   \\   |   /  (Far = Dry Dust!)',
      description: 'Sweeping parallel with the whole shoulder/arm gives uniform glass-smooth thickness.',
    },
    workedExamples: [
      {
        problem: 'A cabinet maker sprays glossy white lacquer onto MDF kitchen doors using a sweeping curved wrist motion. What two defects appear?',
        steps: [
          'At the centre of the arc, the nozzle sits too close → thick heavy glossy runs/sags.',
          'At the left/right edges of the arc, the nozzle pulls far away → rough dusty dry spray.',
          'Keep wrist locked at 90° and glide the entire arm parallel across the door.',
        ],
        answer: 'Heavy runs in the middle and rough dusty dry spray near both edges.',
      },
    ],
    keyPoints: [
      'Keep gun strictly 90° perpendicular, ~150–250 mm out, moving parallel with 50% overlap.',
      'Trigger ON after starting stroke and OFF before reversing direction.',
      'Always strain paint, mask widely, and wear a VOC cartridge respirator.',
    ],
    topicSummary: 'Controlled parallel sweeps, 50% overlaps, strained paint, and strict masking/ventilation achieve clean showroom spray finishes.',
    practiceQuestions: [
      { question: 'Why should spray-gun strokes overlap the previous pass by about 50%?', options: ['To double paint wasted', 'To guarantee uniform film thickness without thin striped gaps', 'To slow drying', 'To clean the nozzle'], answer: 'To guarantee uniform film thickness without thin striped gaps', explanation: 'Two half-passes build one consistent wet layer.' },
      { question: 'What happens if a painter swings their wrist in a curve instead of moving parallel to the wall?', options: ['Perfect even finish', 'Wet runs in the centre and rough dry spray at outer ends', 'Less overspray', 'Zero drips'], answer: 'Wet runs in the centre and rough dry spray at outer ends', explanation: 'Varying distance changes both film wetness and atomization.' },
      { question: 'Why must paint ALWAYS be strained through fine mesh before pouring into a spray gun?', options: ['To change colour', 'To catch tiny dried skins/lumps that clog precision nozzle tips', 'To add bubbles', 'To dilute viscosity'], answer: 'To catch tiny dried skins/lumps that clog precision nozzle tips', explanation: 'Even one speck splits the fan pattern.' },
      { question: 'Which extreme hazard applies specifically to high-pressure AIRLESS spray nozzles?', options: ['Cold fingers', 'High-pressure paint injection straight through skin', 'Low noise', 'Water freezing'], answer: 'High-pressure paint injection straight through skin', explanation: 'Keep tip safety guard fitted and never point at body parts.' },
      { question: 'When should the spray trigger be pulled during each horizontal pass?', options: ['Before the gun starts moving', 'Slightly AFTER moving starts, released BEFORE stopping at the end', 'Continuously even while resting', 'Only at corners'], answer: 'Slightly AFTER moving starts, released BEFORE stopping at the end', explanation: 'Prevents thick heavy build-up blobs at turnaround edges.' },
      { question: 'Which system uses high air volume at lower nozzle pressure to cut paint mist bounce-back?', options: ['HVLP', 'Roller tray', 'Open airless blast', 'Dip tank'], answer: 'HVLP', explanation: 'High Volume Low Pressure boosts transfer efficiency.' },
    ],
  },
  {
    id: 'sss-painting-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'Second Term',
    order: 12,
    title: 'Special Effects: Stippling & Faux Finishes',
    summary: 'Decorative paint finishes including stippling, sponging, rag rolling, combing, marbling, wood graining, and accent texture walls.',
    readMinutes: 11,
    introduction:
      'Decorative faux finishes elevate ordinary plastered rooms inside hotels, reception lobbies, and feature lounges using simple scumble glazes, natural sponges, crumpled rags, and graining combs—adding luxury depth at a fraction of real marble cost.',
    definitions: [
      { term: 'Scumble Glaze', meaning: 'Translucent slow-drying medium blended with tinted paint so patterns stay workable ("open time") without setting instantly.' },
      { term: 'Stippling', meaning: 'Dabbing wet glaze rhythmically with a blunt stippling brush to break gloss into delicate uniform pin-dots.' },
      { term: 'Rag Rolling', meaning: 'Rolling a twisted lint-free cotton rag across wet glaze over a dry base coat to lift textured soft clouds.' },
      { term: 'Sponging (On / Off)', meaning: 'Dabbing natural sea sponge randomly to create organic mottled plaster-like depth.' },
      { term: 'Marbling / Graining', meaning: 'Simulating natural stone veins (feather/fine liner) or timber grain (rubber rocker comb) in tinted glazes.' },
      { term: 'Feature Wall', meaning: 'A single highlighted focal wall showcasing rich texture, faux finish, or accent hue without cluttering the whole room.' },
    ],
    formulas: [
      { label: 'Core Faux Glaze Rule', expression: 'Dry Solid Base Coat + Translucent Slow-Drying Glaze Top Layer', notes: 'Letting the base show softly through translucent glaze creates rich 3D visual depth!' },
    ],
    notes: [
      'Always practice your exact glaze ratio and wrist pressure on a 600 × 600 mm scrap board FIRST so your rhythm stays uniform before touching the real wall.',
    ],
    sections: [
      {
        heading: 'Preventing Harsh Start-Stop Lines',
        paragraphs: [
          'Keep twisting/rotating your sponge or rag constantly so identical stamp shapes never repeat awkwardly in rows. Soften working edges gently before moving to the next section—working with a partner (one rolling wet glaze, one texturing right behind) keeps large hotel walls seamless.',
        ],
      },
      {
        heading: 'Durable Protection Over Faux Walls',
        paragraphs: [
          'Once intricate marbling, combing, or metallic stucco glaze cures fully (24–48 hours), seal high-touch corridor walls with a clear matte or satin water-based polyurethane glaze so fingerprints wipe clean harmlessly.',
        ],
      },
    ],
    typesList: [
      { name: 'Sponging & Ragging', description: 'Soft airy organic clouds hiding uneven old walls nicely.' },
      { name: 'Combing & Brushing (Drag)', description: 'Crisp linear linen-like vertical/horizontal stripes.' },
      { name: 'Faux Marbling & Wood Graining', description: 'High-skill artisan stone veining and timber-effect doors.' },
    ],
    characteristics: [
      'Extender/scumble adds ~15–30 minutes open working time in warm Nigerian rooms.',
      'Low-contrast tonal pairs (e.g., cream + warm sand) age far more gracefully than harsh clashes.',
    ],
    advantages: [
      'Turns basic block walls into bespoke art pieces without heavy stone cladding weight.',
    ],
    disadvantages: [
      'Difficult to patch invisibly later if plumbing repairs cut through the wall.',
    ],
    table: {
      title: 'Decorative Faux Finishes Overview',
      headers: ['Technique', 'Tool Used', 'Visual Character'],
      rows: [
        ['Stippling', 'Flat blunt bristle stippler', 'Fine uniform velvety dot grain'],
        ['Sponging', 'Irregular natural sea sponge', 'Airy mottled stone-like cloud'],
        ['Rag Rolling', 'Twisted damp cotton rag', 'Organic crushed-velvet ripple'],
        ['Wood Graining', 'Rubber graining rocker comb', 'Realistic timber rings & knots'],
      ],
    },
    diagram: {
      title: 'Layered Translucent Faux Finish Principle',
      ascii:
        '  [Wall] ──► [Opaque Dry Base Coat] (e.g., Warm Cream)\n' +
        '                     │\n' +
        '                     ▼\n' +
        '           [Translucent Tinted Glaze] (lifted/patterned with sponge/rag)\n' +
        '                     │\n' +
        '                     ▼\n' +
        '           [Optional Clear Protective Topcoat]',
      description: 'Partial reveal of the lighter base through patterned glaze produces tactile 3D illusion.',
    },
    workedExamples: [
      {
        problem: 'A decorator tries rag-rolling a sunny lounge wall using plain fast-drying emulsion with NO glaze extender. It grabs sticky patches instantly. Why?',
        steps: [
          'Plain emulsion skin-dries within 5–10 minutes in warm tropical air.',
          'Once tacky, rags tear paint off down to bare primer instead of lifting gentle glaze clouds.',
          'Blending paint with translucent scumble/glaze extender extends workable open time cleanly.',
        ],
        answer: 'Plain emulsion dries too fast; mix with slow-drying translucent scumble glaze.',
      },
    ],
    keyPoints: [
      'Always slow drying with translucent scumble glaze so patterns blend smoothly.',
      'Rotate sponges and rags continuously to avoid artificial stamped repeats.',
      'Test every faux colour pair on a sample board before painting the real wall.',
    ],
    topicSummary: 'Glaze control, organic tool rotation, and subtle base-to-top contrast create timeless bespoke decorative finishes.',
    practiceQuestions: [
      { question: 'Why is translucent scumble glaze mixed into paint for rag-rolling and sponging?', options: ['To turn paint thick like cement', 'To slow drying (extend open time) and keep finish semi-transparent', 'To block rust', 'To strip old paint'], answer: 'To slow drying (extend open time) and keep finish semi-transparent', explanation: 'Allows soft manipulation and reveals the base coat underneath.' },
      { question: 'Why must a decorator rotate a sea sponge constantly while dabbing a feature wall?', options: ['To dry faster', 'To avoid obvious repetitive stamped patterns', 'To save paint', 'To soften handles'], answer: 'To avoid obvious repetitive stamped patterns', explanation: 'Random angles mimic natural stone variation.' },
      { question: 'Which specialist rubber tool creates realistic timber ring loops over wet glaze?', options: ['Putty knife', 'Wood-graining rocker comb', 'Roller grid', 'Wire brush'], answer: 'Wood-graining rocker comb', explanation: 'Rocking ribbed rubber stretches faux annual wood rings.' },
      { question: 'How is a delicate faux-marble hallway protected from dirty hand smudges?', options: ['Apply raw grease', 'Seal with a clear satin/matte protective topcoat once cured', 'Leave dusty', 'Paint over solid white'], answer: 'Seal with a clear satin/matte protective topcoat once cured', explanation: 'Clear acrylic poly allows damp wipe-downs.' },
      { question: 'What is the safest step BEFORE beginning any custom faux finish on a client’s wall?', options: ['Order 20 buckets blindly', 'Paint a mock-up sample board for technique and client approval', 'Skip base coat', 'Use dark black base'], answer: 'Paint a mock-up sample board for technique and client approval', explanation: 'Verifies visual taste and drying rhythm cheaply.' },
      { question: 'Highlighting one single focal reception wall with texture instead of all four creates a:', options: ['Mist coat', 'Feature wall', 'Parapet', 'Drip bead'], answer: 'Feature wall', explanation: 'Delivers focal drama without visually shrinking the room.' },
    ],
  },
  {
    id: 'sss-painting-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'Second Term',
    order: 13,
    title: 'Sign Writing & Stencilling',
    summary: 'Lettering anatomy, proportional spacing, layout grid lines, pouncing transfers, stencil bridges, and crisp bleeding-free borders.',
    readMinutes: 11,
    introduction:
      'Schools, shops, road directions, and factory safety bays all rely on crisp hand-painted lettering and reusable stencils. Clean proportional spacing and thin stencil "dry-brush" loads prevent smudged unreadable bleeds.',
    definitions: [
      { term: 'Stencil', meaning: 'A rigid cutout sheet (acetate, thin PVC, oilboard) letting paint pass ONLY through cut shapes to repeat logos or letters identically.' },
      { term: 'Bridges (Ties)', meaning: 'Narrow uncut strips linking floating inner islands (inside O, A, B, D, P, R) to the outer stencil frame so centres do not fall out!' },
      { term: 'Optical Spacing (Kerning)', meaning: 'Adjusting visual gap areas evenly between letter pairs (e.g., A and V tuck closer than H and I).' },
      { term: 'Sign-Writer’s Quill / Liner', meaning: 'Long flexible-haired flat/chisel brush holding smooth fluid lettering enamel for crisp curves.' },
      { term: 'Chalk Line / Pounce Pattern', meaning: 'Temporary dust grid transferred through pricked paper outlines guiding exact straight lettering heights.' },
      { term: 'Underside Bleeding', meaning: 'Wet paint creeping sideways beneath loose stencil edges creating fuzzy blurry outlines.' },
    ],
    formulas: [
      { label: 'Bleeding-Free Stencil Rule', expression: 'Offload 80% of Paint on Paper Towel → Almost Dry Stipple Tap Straight Down!', notes: 'Overloaded wet brushes ALWAYS flood under stencil rims—use 2 light dry taps instead!' },
    ],
    notes: [
      'Always anchor stencils flat with low-tack masking tape or repositionable spray mount—never wiggle sheets mid-dab.',
    ],
    sections: [
      {
        heading: 'Setting Up Readable Typography',
        paragraphs: [
          'Draw light pencil/chalk cap-line, waist-line (x-height), and baseline horizontally using a spirit level. Avoid squeezing wide letters unnaturally; leave strong dark-on-light contrast (e.g., deep navy or charcoal on pale yellow/white) for instant street visibility.',
        ],
      },
      {
        heading: 'Designing Clean Stencil Bridges',
        paragraphs: [
          'Letters with enclosed loops (A, B, D, O, P, Q, R, 0, 4, 6, 8, 9) collapse into blank holes unless connected by neat 2–4 mm bridges. After paint dries, hand-touch bridges lightly with a fine liner brush if a solid uninterrupted font is desired.',
        ],
      },
    ],
    typesList: [
      { name: 'Block / Sans-Serif', description: 'Bold clear road signs, bay numbers, school notices.' },
      { name: 'Serif / Script', description: 'Classic ceremonial plaques, hotel names, awards.' },
      { name: 'Multi-Layer Stencil', description: 'Sequential registered plates printing multi-colour logos.' },
    ],
    characteristics: [
      'Optical spacing looks cleaner than rigid equal-millimetre ruler boxes.',
      'Stippling strictly perpendicular (90°) avoids sliding bristles under cut edges.',
    ],
    advantages: [
      'One cut oilboard/acetate stencil reproduces hundreds of identical signs in minutes.',
    ],
    disadvantages: [
      'High-gloss wet brushing sideways instantly blurs stencil detail.',
    ],
    table: {
      title: 'Common Stencilling & Sign Defects',
      headers: ['Defect', 'Cause', 'Fix'],
      rows: [
        ['Fuzzy blurry bleed halo', 'Brush too wet / sliding sideways', 'Offload dry; tap strictly straight down'],
        ['Missing centre of O/A/R', 'Forgot uncut stencil bridges', 'Keep 2–4 mm connecting ties'],
        ['Slanted crooked text line', 'Skipped levelled baseline', 'Snap light chalk/pencil guidelines'],
        ['Hard-to-read faded title', 'Low foreground/background contrast', 'Pair light text on dark (or vice versa)'],
      ],
    },
    diagram: {
      title: 'Stencil Bridge Holding Inner Island of Letter "O"',
      ascii:
        '   ┌───────────────┐\n' +
        '   │    ╔═══╗      │\n' +
        '   │   ║  │  ║     │  <- Top & bottom uncut bridges\n' +
        '   │   ║  O  ║     │     keep the oval island intact!\n' +
        '   │    ╚═══╝      │\n' +
        '   └───────────────┘',
      description: 'Without thin uncut ties, the interior circle drops out leaving only a solid white dot.',
    },
    workedExamples: [
      {
        problem: 'A school painter wants to stencil "ROOM 108" onto twelve doors crisply with zero fuzzy bleeding. What three steps guarantee success?',
        steps: [
          'Level horizontal baseline with light chalk + tape stencil firmly flat.',
          'Blot excess paint off the stencil brush/foam dabber onto scrap towel until nearly dry.',
          'Tap vertically straight down in two light coats, lifting stencil straight up carefully.',
        ],
        answer: 'Level & tape flat, use nearly dry paint, and stipple strictly vertically in two light coats.',
      },
    ],
    keyPoints: [
      'Letters with enclosed loops (A, B, D, O, P, Q, R) require uncut stencil bridges.',
      'Offload 80% of paint before tapping stencils—wet paint always bleeds.',
      'Always establish levelled baselines and strong dark/light colour contrast.',
    ],
    topicSummary: 'Balanced letter spacing, bridges, levelled grids, and dry vertical stippling yield crisp professional signage.',
    practiceQuestions: [
      { question: 'Why must uncut "bridges" be included when cutting stencils for letters like O, A, B, and R?', options: ['For fancy shadows', 'To hold inner floating centres attached to the stencil frame', 'To save paint', 'To soften edges'], answer: 'To hold inner floating centres attached to the stencil frame', explanation: 'Without ties, interior islands drop right out.' },
      { question: 'What is the #1 cause of ugly blurry paint bleeding underneath a stencil?', options: ['Too much masking tape', 'Using an overloaded wet brush and brushing sideways', 'Strong colour contrast', 'Dry room air'], answer: 'Using an overloaded wet brush and brushing sideways', explanation: 'Wet paint wicks under cut rims; always dab nearly dry.' },
      { question: 'Adjusting visual spacing so pairs like "A" and "V" look balanced rather than gappy is called:', options: ['Optical spacing (kerning)', 'Boxing', 'Chasing', 'Knotting'], answer: 'Optical spacing (kerning)', explanation: 'Equal visual white-space beats strict mechanical ruler gaps.' },
      { question: 'Which temporary guide keeps hand-painted signboard letters running dead-horizontal?', options: ['Random freehand eye', 'Levelled chalk/pencil cap-line and baseline', 'Wet roller strip', 'Gloss border'], answer: 'Levelled chalk/pencil cap-line and baseline', explanation: 'Prevents downward drifting across long words.' },
      { question: 'Which colour pairing gives the HIGHEST street readability from afar?', options: ['Pale yellow on white', 'Dark navy or black on bright yellow/white', 'Dark green on black', 'Light pink on grey'], answer: 'Dark navy or black on bright yellow/white', explanation: 'Strong luminance value contrast aids instant recognition.' },
      { question: 'How should a finished stencil be lifted off freshly dabbed paint?', options: ['Slide sideways sharply', 'Lift straight upward cleanly away from the wall', 'Drag downward', 'Peel while scrubbing'], answer: 'Lift straight upward cleanly away from the wall', explanation: 'Avoids smearing wet letter edges.' },
    ],
  },
  {
    id: 'sss-painting-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'Second Term',
    order: 14,
    title: 'Wallpapering & Vinyl Covering',
    summary: 'Paper/vinyl types, pattern repeat matching, sizing walls, plumb-line starting drop, paste-the-wall vs paste-the-paper, smoothing & seam rolling.',
    readMinutes: 12,
    introduction:
      'Modern washable vinyl and non-woven wallpapers deliver crisp geometric textures, fabrics, and murals faster than custom artwork. Starting off a dead-plumb chalk line—never an assumed crooked corner—keeps every seam straight around the room.',
    definitions: [
      { term: 'Wall Sizing (Sealing)', meaning: 'Applying thin diluted adhesive or primer onto bare porous plaster BEFORE hanging wallpaper so dry walls do not grab paste instantly.' },
      { term: 'Plumb Line', meaning: 'A vertical weighted string line guiding the very FIRST strip dead-straight regardless of slightly crooked room corners.' },
      { term: 'Pattern Repeat', meaning: 'The vertical distance (cm) before a printed design repeats identically—determines extra roll waste.' },
      { term: 'Booking', meaning: 'Folding pasted paper strips gently paste-to-paste for 5–10 minutes so paper relaxes and expands evenly BEFORE hanging.' },
      { term: 'Butt Joint', meaning: 'Sliding two adjacent wallpaper edges tightly flush side-by-side WITHOUT overlapping.' },
      { term: 'Seam Roller', meaning: 'Narrow smooth cylinder pressing butt seams gently flat without squeezing shiny glue marks onto faces.' },
    ],
    formulas: [
      { label: 'Quick Standard Roll Area Estimate', expression: 'Standard Euro Roll ≈ 0.53 m × 10.05 m ≈ 5.3 m² gross (~4.0–4.5 m² net)', notes: 'Always verify batch/dye-lot numbers on ALL rolls match identically before cutting!' },
    ],
    notes: [
      'NEVER trust a room corner to be vertically straight—draw a vertical plumb line ~50 cm out from the corner to guide Strip #1!',
    ],
    sections: [
      {
        heading: 'Non-Woven vs. Traditional Paper Hanging',
        paragraphs: [
          'Traditional paper expands when wet and needs "paste-the-paper" + booking time to stop bubbles on the wall. Modern non-woven/vinyl wallpapers stay dimensionally stable—roll paste directly onto the sized wall ("paste-the-wall"), hang dry strip straight off the roll, and trim cleanly!',
        ],
      },
      {
        heading: 'Bubble-Free Smoothing Technique',
        paragraphs: [
          'Using a flexible plastic smoother or soft hanging brush, sweep outward from the centreline toward left/right edges to expel trapped air gently. Wipe any damp paste oozing onto vinyl faces immediately with a clean wrung sponge before it dries glossy.',
        ],
      },
    ],
    typesList: [
      { name: 'Solid Washable Vinyl', description: 'Durable moisture-tolerant choice for lobbies and dining walls.' },
      { name: 'Non-Woven Fleece', description: 'Easy paste-the-wall hang & dry-strip removal years later.' },
      { name: 'Textured Paintable (Anaglypta)', description: 'Embossed relief paper hiding rough old plaster cleanly.' },
    ],
    characteristics: [
      'Always order +1 extra roll from the SAME dye batch number to allow pattern matching.',
      'Sharp fresh snap-off utility blades prevent tearing damp paper edges during trimming.',
    ],
    advantages: [
      'Rich tactile patterns and washable durability install rapidly with minimal mess.',
    ],
    disadvantages: [
      'Poor choice in steamy unventilated showers where condensation lifts edges.',
    ],
    table: {
      title: 'Wallpaper Pattern Match Types',
      headers: ['Symbol / Type', 'Matching Rule', 'Waste Level'],
      rows: [
        ['Free Match', 'No alignment needed between strips', 'Lowest waste (~5%)'],
        ['Straight Match', 'Pattern repeats horizontally at same height', 'Medium waste (~15%)'],
        ['Offset / Drop Match', 'Adjacent strip shifts down half repeat', 'High waste (~20–25%)'],
      ],
    },
    diagram: {
      title: 'Correct Plumb-Line Starting Drop',
      ascii:
        '   Corner (may lean!) │  Plumb Line (dead vertical!)\n' +
        '       │  [Strip 1]   │  [Strip 2]\n' +
        '       │  (trimmed)   │  (butt joint flush!)\n' +
        '       │              │',
      description: 'Hanging Strip 1 along a true plumb line guarantees vertical pattern alignment across all four walls.',
    },
    workedExamples: [
      {
        problem: 'A smooth accent wall measures 4.0 m wide × 2.8 m high (11.2 m²). Using standard rolls covering ~4.2 m² net after pattern matching, how many rolls must be bought?',
        steps: [
          'Rolls = 11.2 ÷ 4.2 = 2.67 rolls.',
          'Round UP to 3 whole rolls (or 4 if pattern repeat is very large) — ALL same batch code!',
        ],
        answer: 'Order 3 whole rolls (same dye batch/lot number).',
      },
    ],
    keyPoints: [
      'ALWAYS start Strip 1 from a vertical plumb line—never trust a room corner.',
      'Check matching dye-lot/batch numbers across every roll BEFORE cutting.',
      'Join adjacent strips with crisp flush butt joints (no overlapping).',
    ],
    topicSummary: 'Wall sizing, matching batches, plumb starts, booking, and clean outward smoothing deliver invisible seamless wallpaper walls.',
    practiceQuestions: [
      { question: 'Why should the VERY FIRST strip of wallpaper align to a vertical plumb line instead of a room corner?', options: ['Corners are darker', 'Plastered corners are rarely dead-vertical, tilting every later strip crooked', 'Saves paste', 'Hides batch numbers'], answer: 'Plastered corners are rarely dead-vertical, tilting every later strip crooked', explanation: 'One lean accumulates horribly across a whole wall.' },
      { question: 'What is "booking" in traditional paste-the-paper wallpapering?', options: ['Buying rolls early', 'Folding pasted strips paste-to-paste briefly so paper expands evenly before hanging', 'Writing numbers', 'Rolling seams flat'], answer: 'Folding pasted strips paste-to-paste briefly so paper expands evenly before hanging', explanation: 'Prevents ugly bubbling wrinkles on the wall.' },
      { question: 'Why must all wallpaper rolls for a room share the exact same batch/dye-lot number?', options: ['Same length', 'Prevents subtle colour shade differences between adjacent strips', 'Same glue brand', 'Faster shipping'], answer: 'Prevents subtle colour shade differences between adjacent strips', explanation: 'Different factory dye runs can vary visibly.' },
      { question: 'When two adjacent wallpaper strips meet tightly edge-to-edge without overlapping, that is a:', options: ['Lap joint', 'Butt joint', 'Mitre joint', 'Scarf joint'], answer: 'Butt joint', explanation: 'Smooth flat seams vanish visually.' },
      { question: 'Which modern wallpaper backing allows fast "paste-the-wall" installation with minimal expansion?', options: ['Newsprint', 'Non-woven fleece', 'Corrugated cardboard', 'Crepe paper'], answer: 'Non-woven fleece', explanation: 'Dimensionally stable dry strips lift off easily later too.' },
      { question: 'Which direction should you sweep a smoothing brush across freshly hung wallpaper?', options: ['Edges inward to centre', 'From the centre OUTWARD toward edges to expel trapped air', 'Circular scrubbing', 'Strictly upward'], answer: 'From the centre OUTWARD toward edges to expel trapped air', explanation: 'Pushes air pockets cleanly out to free borders.' },
    ],
  },
  {
    id: 'sss-painting-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'Second Term',
    order: 15,
    title: 'Glass Cutting & Putty Glazing',
    summary: 'Safety PPE for broken glass, scoring with tungsten/diamond cutters, snapping cleanly, bedding putty, sprig clips, and bevel sealing.',
    readMinutes: 11,
    introduction:
      'Painters and decorators frequently replace cracked window panes inside steel or timber casements before painting frames. A single confident score line, proper gloves, and watertight bevelled linseed putty keep windows rattling-free and dry.',
    definitions: [
      { term: 'Glass Cutter', meaning: 'Small hand wheel (tungsten carbide or diamond) scoring a single crisp continuous fissure across flat glass—it scores, it does NOT saw!' },
      { term: 'Back Putty (Bed Putty)', meaning: 'Thin cushioned bead laid inside the frame rebate BEFORE pressing glass in, keeping pane off hard bare wood/steel.' },
      { term: 'Front / Face Putty', meaning: 'Triangular 45° bevelled putty ribbon sealing glass outer edges against rain, wind, and rattling.' },
      { term: 'Glazing Sprigs / Clips', meaning: 'Tiny triangular metal pins holding glass securely inside the frame BEFORE face putty cures.' },
      { term: 'Rebate', meaning: 'The L-shaped step groove cut around a window sash perimeter receiving glass panes.' },
      { term: 'Annealed vs. Tempered Glass', meaning: 'Standard flat annealed glass cuts cleanly; tempered safety glass SHATTERS into cubes and can NEVER be cut!' },
    ],
    formulas: [
      { label: 'Glass Cutting Sizing Clearance', expression: 'Glass Size = Rebate Tight Opening − 3 mm (width & height)', notes: 'Leaves ~1.5 mm expansion/cushion gap around every side so heat expansion never cracks the pane!' },
    ],
    notes: [
      'Always wear thick cut-resistant leather gloves and safety glasses. NEVER run a glass cutter BACK AND FORTH twice over the same line—it ruins the wheel and splinters the cut!',
    ],
    sections: [
      {
        heading: 'Scoring & Snapping Flat Glass Cleanly',
        paragraphs: [
          'Wipe dust off glass cleanly. Dip cutter wheel in light kerosene/paraffin oil to lubricate. Hold straightedge firmly, press with steady even pressure making ONE crisp continuous singing score edge-to-edge, align score directly over a padded table edge or wooden dowel, and snap swiftly downward.',
        ],
      },
      {
        heading: 'Glazing & Painting Putty Properly',
        paragraphs: [
          'Prime bare timber rebates first so dry wood does not suck oil out of fresh putty. Lay back putty, press glass gently until ~2 mm bed remains, insert glazing sprigs/clips, press neat 45° face putty smoothly stopping ~1–2 mm short of sight-line, wait for putty to skin firm (7–14 days), then paint OVER the bevel slightly onto glass (~1–2 mm) to seal rain out permanently!',
        ],
      },
    ],
    typesList: [
      { name: 'Wood Casement Glazing', description: 'Linseed oil putty + triangular metal sprigs on primed rebate.' },
      { name: 'Steel Window Glazing', description: 'Metal casement putty (harder faster cure) + wire spring clips.' },
      { name: 'Silicone / Bead Glazing', description: 'Modern aluminium frames using rubber gaskets or neutral silicone.' },
    ],
    characteristics: [
      'Tempered/toughened shower/car glass explodes instantly if touched by a cutter.',
      'Sight-line putty painting overlap (1–2 mm onto glass) seals moisture away from wood.',
    ],
    advantages: [
      'Replaces broken panes cheaply in minutes without purchasing whole new window sashes.',
    ],
    disadvantages: [
      'Leaving fresh putty unpainted lets tropical sun dry, shrink, and crack it loose rapidly.',
    ],
    table: {
      title: 'Window Glazing Safety & Material Rules',
      headers: ['Step', 'Correct Practice', 'Avoid'],
      rows: [
        ['Glass Clearance', 'Trim ~3 mm smaller than tight frame', 'Forcing tight edge-to-edge glass'],
        ['Scoring Pass', 'ONE lubricated continuous stroke', 'Sawing back-and-forth repeatedly'],
        ['Before Puttying Wood', 'Prime bare rebate first', 'Pressing putty onto raw dry timber'],
        ['Weather Seal Painting', 'Lap paint 1–2 mm onto glass face', 'Leaving bare exposed putty unpainted'],
      ],
    },
    diagram: {
      title: 'Cross-Section of Putty-Glazed Window Rebate',
      ascii:
        '      Outside (Rain!)   │  Inside\n' +
        '      Face Putty (45°)  │   Wood Sash Frame\n' +
        '             \\____      │\n' +
        '             [Glass]════╡ <- Rebate + Back Putty bed\n' +
        '             [Sprig]    │   (Lap paint 2 mm over putty onto glass!)',
      description: 'Back putty cushions vibration; sprigs retain the pane; painted face putty blocks tropical rain.',
    },
    workedExamples: [
      {
        problem: 'A wooden window rebate measures exactly 600 mm × 450 mm tight inside. What glass pane dimensions should be cut?',
        steps: [
          'Allow ~3 mm total clearance across width and height (~1.5 mm per edge) for frame expansion and putty bedding.',
          'Width = 600 − 3 = 597 mm.',
          'Height = 450 − 3 = 447 mm.',
        ],
        answer: '597 mm × 447 mm.',
      },
    ],
    keyPoints: [
      'Score flat glass ONCE continuously with steady pressure—never saw back and forth.',
      'Never attempt to cut tempered/toughened safety glass.',
      'Cut glass ~3 mm smaller than tight rebate and lap paint 1–2 mm onto glass over skinned putty.',
    ],
    topicSummary: 'Lubricated single scores, cushioned putty beds, glazing sprigs, and overlapping weather paint yield safe leak-free windows.',
    practiceQuestions: [
      { question: 'Why must a glass cutter be drawn ONCE smoothly rather than back-and-forth over the same line?', options: ['Saves oil', 'Double-scoring ruins the cutter wheel and leaves ragged splintered cracks', 'Glass heats up too fast', 'Makes thicker glass'], answer: 'Double-scoring ruins the cutter wheel and leaves ragged splintered cracks', explanation: 'One continuous micro-fissure snaps straight and crisp.' },
      { question: 'What happens if you try to score and snap TEMPERED safety glass?', options: ['Cuts extra cleanly', 'It shatters explosively into tiny cubes', 'Turns opaque', 'Bends safely'], answer: 'It shatters explosively into tiny cubes', explanation: 'Internal stress prevents any post-tempering cutting.' },
      { question: 'Why is a replacement glass pane cut ~3 mm smaller than the tight window rebate opening?', options: ['To look rustic', 'To allow thermal expansion and prevent binding cracks', 'To save putty', 'To let wind inside'], answer: 'To let thermal expansion and prevent binding cracks', explanation: 'Tight glass cracks from sun expansion or frame swelling.' },
      { question: 'What tiny metal pins hold a new glass pane in place inside timber before face putty hardens?', options: ['Bolts', 'Glazing sprigs', 'Roofing nails', 'Hinges'], answer: 'Glazing sprigs', explanation: 'Keep glass locked against wind push.' },
      { question: 'Why should wooden window rebates be primed BEFORE pressing linseed oil putty inside?', options: ['Adds shine', 'Stops raw dry wood sucking oil straight out of putty causing cracks', 'Softens timber', 'Cleans glass'], answer: 'Stops raw dry wood sucking oil straight out of putty causing cracks', explanation: 'Maintains flexible weather-tight putty curing.' },
      { question: 'How far beyond the cured bevelled face putty should exterior paint slightly overlap?', options: ['1–2 mm onto the glass edge', '20 mm across the centre', 'Stop 10 mm short', 'Never paint putty'], answer: '1–2 mm onto the glass edge', explanation: 'Seals the glass-to-putty hairline permanently against rain.' },
    ],
  },
  {
    id: 'sss-painting-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'Second Term',
    order: 16,
    title: 'Exterior Weatherproof Painting',
    summary: 'Choosing UV/anti-fungal masonry coatings, reading Nigerian sun/rain weather windows, avoiding blistering heat, and scaffold sequencing.',
    readMinutes: 12,
    introduction:
      'Outside walls endure relentless equatorial UV rays, Harmattan dust storms, coastal salt mist, and monsoon rainfall. Timing paint away from peak midday scorching sun and incoming showers doubles coating life.',
    definitions: [
      { term: 'Chalking Resistance', meaning: 'Ability of exterior binders (pure acrylic/silicone) to resist UV breakdown into dusty chalk.' },
      { term: 'Algae / Mildew Resistance', meaning: 'Anti-fungal formulation blocking green/black streaks on humid shaded north/back walls.' },
      { term: 'Breathability (Vapour Permeability)', meaning: 'Allowing tiny trapped wall moisture vapours to escape safely WITHOUT blocking liquid sideways rain.' },
      { term: 'Weather Window', meaning: 'Safe dry period (typically ≥ 2–4 hrs dry after rolling, moderate temp 15–32 °C) before rain or dew settles.' },
      { term: 'Dew Point / Evening Condensation', meaning: 'Damp air cooling onto walls at dusk causing wet paint to dull, streak, or lose adhesion.' },
      { term: 'Heat Blistering', meaning: 'Rapidly baking wet paint on scorching afternoon sun walls, trapping boiling steam pockets underneath.' },
    ],
    formulas: [
      { label: 'Chasing the Shade Rule', expression: 'Paint East Walls in Afternoon • Paint West Walls in Morning', notes: 'Following shade keeps wall temperatures cool so wet edges blend cleanly without blistering!' },
    ],
    notes: [
      'Always plan exterior walls from the TOP parapet/roof gable downward in vertical drops matched to scaffold lifts so drips never mark completed lower ground walls.',
    ],
    sections: [
      {
        heading: 'Harmattan Dust & Rainy-Season Precautions',
        paragraphs: [
          'During dry dusty Harmattan winds (Dec–Feb), hose-wash or wipe powdery red dust off walls the day before coating so fresh paint does not roll straight onto loose dirt. During rainy season (Jun–Sep), watch dark clouds closely and stop painting early afternoon so coats cure rain-fast well before evening storms.',
        ],
      },
      {
        heading: 'Elastomeric & Textured Exterior Shields',
        paragraphs: [
          'Pure 100% acrylic weatherproof or flexible elastomeric coatings stretch slightly across tiny thermal expansion cracks (<0.5 mm) where stiff rigid paints split open and drink driving rain straight inside rooms.',
        ],
      },
    ],
    typesList: [
      { name: 'Pure Acrylic Masonry Paint', description: 'Top UV colour retention & breathable rain resistance.' },
      { name: 'Textured Shield Coating', description: 'Hides rough sandcrete blocks & fills fine craze cracks.' },
      { name: 'Silicone-Modified Facade Coat', description: 'Self-cleaning hydrophobic beads shedding red mud splatter.' },
    ],
    characteristics: [
      'Lighter exterior colours reflect solar heat, lowering interior bedroom temperatures noticeably.',
      'Deep reds, dark blues, and bright oranges fade faster outdoors under harsh UV rays.',
    ],
    advantages: [
      'Reflective quality exterior coats cut AC electricity bills and shield concrete rebar from damp.',
    ],
    disadvantages: [
      'Painting scorching 50 °C concrete blocks at 1:00 PM causes instant skinning and poor grip.',
    ],
    table: {
      title: 'Outdoor Environmental Threats & Painter Responses',
      headers: ['Climate Factor', 'Effect on Paint', 'Smart Response'],
      rows: [
        ['Midday harsh sun', 'Fast dry, lap marks, blisters', 'Follow shade (paint cool sides)'],
        ['Harmattan red dust', 'Poor bond & dirty streaks', 'Wash/brush dust off before priming'],
        ['Incoming rainstorm', 'Washes wet emulsion streaks', 'Allow ≥ 3–4 hrs rain-free cure'],
        ['Coastal salt humidity', 'Steel rust & algae growth', 'Zinc primer + anti-fungal acrylic'],
      ],
    },
    diagram: {
      title: 'Chasing the Shade Exterior Painting Clock',
      ascii:
        '   Morning (8–11 AM)  ──► Paint WEST & SOUTH Walls (in shade!)\n' +
        '   Afternoon (2–5 PM) ──► Paint EAST Walls (sun moved away!)\n' +
        '   (Stop early enough for coats to dry rain-safe before dusk!)',
      description: 'Painting shaded cool elevations prevents heat blistering and fast-dry lap stripes.',
    },
    workedExamples: [
      {
        problem: 'A painter applies dark red emulsion to a west-facing concrete fence at 3:00 PM in blazing 40 °C sun. Bubbles appear an hour later. Why?',
        steps: [
          'Scorching concrete heats dark wet paint rapidly, boiling surface skin shut while trapped moisture underneath turns to vapour.',
          'Vapour pushes outward forming blisters.',
          'Paint west-facing walls in the cool morning shade instead.',
        ],
        answer: 'Solar heat blistering; paint west-facing walls during cool morning shade.',
      },
    ],
    keyPoints: [
      'Chase the shade: paint cool walls, never scorching sun-baked concrete.',
      'Wash off Harmattan dust and allow full dry time before priming.',
      'Use breathable UV- and algae-resistant exterior acrylic or textured paint.',
    ],
    topicSummary: 'Smart climate timing, dust/mould prep, and UV-tough breathable coatings keep Nigerian building exteriors vibrant and dry.',
    practiceQuestions: [
      { question: 'Why should painters avoid applying paint onto scorching midday sun-baked exterior walls?', options: ['Too bright to see white', 'Rapid heating causes lap marks, premature skinning, and steam blistering', 'Saves too much paint', 'Attracts flies'], answer: 'Rapid heating causes lap marks, premature skinning, and steam blistering', explanation: 'Follow the shade around the building.' },
      { question: 'During dusty Harmattan months, what MUST be done right before painting an exterior wall?', options: ['Apply extra water only to paint', 'Wash or brush loose red dust completely off the facade and let dry', 'Paint thicker', 'Skip primer'], answer: 'Wash or brush loose red dust completely off the facade and let dry', explanation: 'Dust acts as a bond-breaker causing early peeling.' },
      { question: 'Which exterior paint colour family reflects MORE solar heat, helping keep tropical rooms cooler?', options: ['Jet black', 'Deep espresso brown', 'Light off-whites, pale creams, and soft sand', 'Dark navy'], answer: 'Light off-whites, pale creams, and soft sand', explanation: 'High solar reflectance lowers wall surface temperatures.' },
      { question: 'When is the ideal time to paint a WEST-facing Nigerian exterior wall?', options: ['3:00 PM direct blazing sun', 'Cool morning shade', 'During a downpour', 'Right at sunset mist'], answer: 'Cool morning shade', explanation: 'West facades stay cool until midday.' },
      { question: 'Why must exterior masonry paint be "breathable" (vapour permeable)?', options: ['So ants breathe', 'Allows trace trapped moisture vapour out without letting liquid rain in', 'Stops drying forever', 'Makes paint glow'], answer: 'Allows trace trapped moisture vapour out without letting liquid rain in', explanation: 'Prevents bubbling blisters from behind the coat.' },
      { question: 'Which property protects exterior walls from green algae in humid rainy states?', options: ['Sugar additive', 'Anti-fungal / biocide formulation', 'Excess water', 'Interior matte chalk'], answer: 'Anti-fungal / biocide formulation', explanation: 'Suppresses fungal/algae colonization.' },
    ],
  },
];
