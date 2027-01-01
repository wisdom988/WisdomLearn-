import type {ExtraSubjectTopic} from '../../types';

export const PAINTING_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-painting-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'First Term',
    order: 1,
    title: 'Surface Preparation & Primers',
    summary: 'Why 80% of paint life depends on cleaning, sanding, filling, dusting, and choosing masonry, wood, or metal primers accurately.',
    readMinutes: 12,
    introduction:
      'Even the most expensive gloss or satin emulsion peels within months if rolled onto chalky plaster, greasy steel, or damp masonry. Thorough surface preparation and matched primers lock every topcoat securely for years.',
    definitions: [
      { term: 'Substrate', meaning: 'The underlying surface being coated—such as plastered blockwork, bare hardwood, mild steel, or POP ceiling.' },
      { term: 'Primer', meaning: 'The first sealing coat formulated to bond firmly to bare substrate, block suction/rust, and grip topcoats.' },
      { term: 'Undercoat', meaning: 'An intermediate high-opacity coat bridging primer and final gloss to hide dark colours and build smooth film.' },
      { term: 'Keying (Abrading)', meaning: 'Lightly sanding glossy old paint so micro-scratches let new paint anchor mechanically.' },
      { term: 'Knotting', meaning: 'Sealing resinous knots in softwood timber with shellac varnish so sticky sap never bleeds dark rings through top paint.' },
      { term: 'Putty / Wall Filler', meaning: 'Paste compound filling nail holes, dents, and hairline cracks smooth prior to sanding and priming.' },
    ],
    formulas: [
      { label: 'Standard Coating System Stack', expression: 'Clean Prep → Primer (1) → Undercoat (1) → Topcoat (2)', notes: 'Skipping primer on raw plaster or bare steel invites peeling, uneven sheen, and early rust.' },
    ],
    notes: [
      'Always allow fresh cement-sand plaster to cure and dry thoroughly (typically 2–4 weeks) before applying oil-based or non-breathable acrylic coats.',
    ],
    sections: [
      {
        heading: 'Matching Primer to Substrate',
        paragraphs: [
          'Bare porous plaster requires alkali-resistant masonry primer or diluted mist-coat emulsion so chalky dust does not rob binder. Bare wood needs pink/white wood primer (plus knotting on resin knots) to seal grain suction. Bare mild steel demands red-oxide or zinc-phosphate anti-rust primer immediately after wire-brushing mill scale and degreasing.',
        ],
      },
      {
        heading: 'Cleaning & Sanding Workflow',
        paragraphs: [
          'Brush away cobwebs, scrape loose flaking paint, wash grease/oil with detergent or white spirit, patch holes with filler, sand flat along the grain/wall, and wipe completely dust-free with a damp tack cloth before opening any paint tin.',
        ],
      },
    ],
    typesList: [
      { name: 'Alkali-Resistant Primer', description: 'Blocks lime burn on fresh alkaline cement plaster and render.' },
      { name: 'Red-Oxide / Zinc Primer', description: 'Inhibits rust on gates, railings, steel doors, and roof flashings.' },
      { name: 'Wood Primer + Knotting', description: 'Seals porous grain and suppresses resin bleeding.' },
    ],
    characteristics: [
      'Clean dry dust-free surfaces feel firm and never leave chalky powder on your palm.',
      'Smooth feathered sanding hides repair patches invisibly under gloss light.',
    ],
    advantages: [
      'Extends exterior repaint cycles by 3–5 years and cuts wasted topcoat litres.',
    ],
    disadvantages: [
      'Poor prep shows every bump magnified once shiny silk or gloss paint dries.',
    ],
    table: {
      title: 'Substrate-to-Primer Matching Guide',
      headers: ['Bare Substrate', 'Prep Action', 'Required Primer'],
      rows: [
        ['New cement plaster', 'Dry 3 weeks, dust off', 'Alkali-resistant / mist coat'],
        ['Bare timber / wood', 'Sand smooth, knot seal', 'Wood primer'],
        ['Mild steel gate', 'Wire-brush, degrease', 'Red-oxide / zinc-chromate'],
        ['Glossy old painted door', 'Wash, abrade to dull', 'Undercoat before new gloss'],
      ],
    },
    diagram: {
      title: 'Four-Stage Protective Paint System',
      ascii:
        '  [Bare Substrate] ──► Sand / Degrease / Dust-free\n' +
        '         │\n' +
        '         ▼\n' +
        '  [Primer Coat]    ──► Seals pores & blocks rust/alkali\n' +
        '         │\n' +
        '         ▼\n' +
        '  [Undercoat]      ──► Smooth opacity & builds depth\n' +
        '         │\n' +
        '         ▼\n' +
        '  [2× Topcoats]    ──► Final colour, gloss & UV weather shield',
      description: 'Each layer performs a dedicated adhesion, sealing, or weathering role.',
    },
    workedExamples: [
      {
        problem: 'A painter applies bright yellow gloss directly over a brand-new bare steel gate without primer. Within 4 months orange blisters erupt. Why?',
        steps: [
          'Gloss enamel lacks rust-inhibiting pigments and adhesion agents for bare steel.',
          'Trace moisture and oxygen crept through microscopic pinholes, rusting the steel underneath.',
          'Fix: Strip/wire-brush rust, degrease, apply zinc/red-oxide primer, undercoat, then two gloss coats.',
        ],
        answer: 'Missing anti-corrosive metal primer (and degreasing) allowed under-film rust blistering.',
      },
    ],
    keyPoints: [
      'Surface preparation accounts for most of a paint job’s durability.',
      'Always match primer chemistry to plaster, timber, or bare steel.',
      'Never paint over wet plaster, grease, dust, or loose peeling flakes.',
    ],
    topicSummary: 'Clean abrasion, dust removal, filling, and matched primers lay the foundation for smooth long-lasting coatings.',
    practiceQuestions: [
      { question: 'Why is fresh cement-sand plaster coated with alkali-resistant primer before top painting?', options: ['To add heavy weight', 'To prevent alkaline lime burn from bleaching or peeling topcoats', 'To make plaster wet', 'To darken cracks'], answer: 'To prevent alkaline lime burn from bleaching or peeling topcoats', explanation: 'Fresh cement is strongly alkaline until cured and sealed.' },
      { question: 'What is the purpose of "knotting" solution on bare softwood timber?', options: ['To create knots', 'To seal resinous knots so sticky sap does not bleed stains through paint', 'To soften wood', 'To strip old gloss'], answer: 'To seal resinous knots so sticky sap does not bleed stains through paint', explanation: 'Shellac blocks resin migration into oil or emulsion paint.' },
      { question: 'Why must old shiny gloss paint be lightly sanded before recoating?', options: ['To thin the wood', 'To create microscopic scratches (key) so new paint adheres securely', 'To remove colour completely', 'To warm the door'], answer: 'To create microscopic scratches (key) so new paint adheres securely', explanation: 'Smooth glossy films cause new coats to peel off in sheets.' },
      { question: 'Which primer is designed specifically for bare mild steel burglar-proof gates?', options: ['White chalk wash', 'Red-oxide or zinc-phosphate primer', 'Diluted starch', 'Varnish oil'], answer: 'Red-oxide or zinc-phosphate primer', explanation: 'Contains active corrosion inhibitors.' },
      { question: 'In the complete coating stack, which coat sits directly BETWEEN primer and final topcoat?', options: ['Stripper', 'Undercoat', 'Filler paste', 'Thinner'], answer: 'Undercoat', explanation: 'Undercoat builds opacity and smooth level finish.' },
      { question: 'Before applying paint, what must be wiped off freshly sanded wood or walls?', options: ['Fine sanding dust', 'Good grain', 'Dry primer', 'Solid nails'], answer: 'Fine sanding dust', explanation: 'Loose dust traps air and prevents film bonding.' },
    ],
  },
  {
    id: 'sss-painting-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'First Term',
    order: 2,
    title: 'Scope, Tools & PPE Safety',
    summary: 'Role of the painter & decorator, brushes, rollers, scrapers, drop cloths, respirators, solvent fire hazards, and workshop hygiene.',
    readMinutes: 11,
    introduction:
      'Painting protects buildings from rain, sun, and rust while transforming dull spaces into calm homes, classrooms, and offices. Knowing proper hand tools and protecting lungs, eyes, and skin from toxic solvents keeps tradespeople healthy for decades.',
    definitions: [
      { term: 'Painting & Decorating', meaning: 'Applying protective coatings, decorative finishes, wallpapers, signs, and colour treatments to buildings and fixtures.' },
      { term: 'Dust Sheet / Drop Cloth', meaning: 'Canvas or thick plastic cover protecting floors, tiles, and furniture from drips and splatters.' },
      { term: 'Paint Scraper / Stripping Knife', meaning: 'Flexible flat steel blade used to lift loose flaking paint and apply wall filler.' },
      { term: 'VOC Respirator', meaning: 'A sealed cartridge face mask filtering volatile organic solvent vapours during oil/spray painting.' },
      { term: 'Spontaneous Combustion', meaning: 'Oil-soaked cotton rags self-heating inside closed bins and bursting into fire without a spark.' },
      { term: 'SDS (Safety Data Sheet)', meaning: 'Manufacturer guide detailing chemical hazards, ventilation needs, and first aid for every paint/thinner.' },
    ],
    formulas: [
      { label: 'Essential Painter PPE Checklist', expression: 'Safety Glasses + Dust/VOC Mask + Nitrile Gloves + Coveralls + Boots', notes: 'Simple cloth masks block sanding dust ONLY—they do NOT filter solvent vapours or spray fumes!' },
    ],
    notes: [
      'Spread linseed-oil or alkyd-thinner soaked rags flat outdoors to dry OR submerge them in a sealed metal water bucket—NEVER stuff them in a warm corner pile!',
    ],
    sections: [
      {
        heading: 'Core Hand Tools & Quality Distinctions',
        paragraphs: [
          'Keep separate brushes for water-based emulsions (synthetic nylon/polyester bristles) and oil/solvent paints (natural bristle or mixed flagged filaments). Pair rollers with matching nap length: short nap (4–6 mm) for smooth wood/doors, medium nap (9–12 mm) for smooth plastered walls, and long nap (18–25 mm) for rough exterior rendered blocks.',
        ],
      },
      {
        heading: 'Lead, Dust & Solvent Ventilation Safety',
        paragraphs: [
          'Always cross-ventilate rooms with open windows and fans when applying oil enamel, lacquer, or thinners. Avoid dry-scraping old flaking pre-1980s paint that may contain toxic lead—wet-sand gently wearing a P2/N95 respirator and wash hands thoroughly before eating.',
        ],
      },
    ],
    typesList: [
      { name: 'Synthetic Brush (Nylon/Poly)', description: 'Holds shape cleanly in water-based emulsion paints.' },
      { name: 'Cutting-In Sash Brush (angled)', description: 'Sharp crisp corners where wall meets ceiling or door frame.' },
      { name: 'Extension Pole & Roller Tray', description: 'Speeds ceiling/wall work safely from ground level without wobbling stools.' },
    ],
    characteristics: [
      'Good brushes hold paint cleanly without shedding loose bristles onto wet walls.',
      'Solvent thinners are highly flammable—keep sparks, cigarettes, and open cookers strictly out.',
    ],
    advantages: [
      'Professional tools cut job time in half and leave zero messy splatter on tiles.',
    ],
    disadvantages: [
      'Using cheap rollers leaves fuzzy lint and uneven orange-peel stipple.',
    ],
    table: {
      title: 'Roller Nap Length Selection Guide',
      headers: ['Roller Nap / Pile', 'Surface Type', 'Resulting Finish'],
      rows: [
        ['Short (4–6 mm)', 'Smooth flush doors, cabinets', 'Sleek near-spray gloss'],
        ['Medium (9–12 mm)', 'Standard plastered interior walls', 'Even light stipple'],
        ['Long (18–25 mm)', 'Rough external render / brick', 'Reaches deep pits quickly'],
      ],
    },
    diagram: {
      title: 'Proper Paint Brush Anatomy',
      ascii:
        '   [==== Handle ====][ Ferrule ][[[ Bristles / Tips ]]]\n' +
        '      (grip)           (metal)   (flagged fine tips hold paint)',
      description: 'Dip only the bottom third of bristles to keep the metal ferrule clean and paint free.',
    },
    workedExamples: [
      {
        problem: 'A student finishes cleaning gloss enamel brushes with turpentine-soaked cotton rags and drops them in a cardboard waste bin. What danger exists?',
        steps: [
          'Drying alkyd oils/solvents oxidize exothermically (releasing heat).',
          'Inside a crumpled insulated pile, heat builds up until self-ignition (spontaneous combustion).',
          'Safe fix: Spread rags flat outdoors on concrete away from sun/sparks, or seal in a metal water-filled fire tin.',
        ],
        answer: 'High fire risk from spontaneous combustion; store flat outdoors or in a sealed metal water bin.',
      },
    ],
    keyPoints: [
      'Cloth dust masks do NOT filter volatile solvent vapours—use a charcoal VOC respirator.',
      'Match roller nap length to wall smoothness (short = smooth, long = rough).',
      'Dispose of oily solvent rags safely to prevent spontaneous fires.',
    ],
    topicSummary: 'Proper brush/roller selection, thorough room masking, ventilation, and PPE protect both finish quality and painter health.',
    practiceQuestions: [
      { question: 'Which bristle type holds its stiffness best inside water-based emulsion paints?', options: ['Untreated cotton', 'Synthetic nylon/polyester bristle', 'Cardboard', 'Paper strip'], answer: 'Synthetic nylon/polyester bristle', explanation: 'Water swells natural animal bristles, making them floppy.' },
      { question: 'Which roller nap length suits a rough exterior sandcrete render wall?', options: ['2 mm foam', '4 mm short nap', '18–25 mm long nap', 'Steel wire'], answer: '18–25 mm long nap', explanation: 'Deep pile reaches into textured valleys cleanly.' },
      { question: 'What fire hazard occurs if oil-soaked rags are stuffed tightly inside an open cardboard box?', options: ['Freezing', 'Spontaneous combustion from oxidation heat buildup', 'Rusting', 'Water condensation'], answer: 'Spontaneous combustion from oxidation heat buildup', explanation: 'Always dry oily rags flat outdoors or submerge in metal water bins.' },
      { question: 'Why is a plain dust mask inadequate when spray-painting solvent-based lacquer?', options: ['Too heavy', 'It traps solid particles only, NOT toxic organic vapour gases', 'It blocks vision', 'It dissolves glass'], answer: 'It traps solid particles only, NOT toxic organic vapour gases', explanation: 'Organic vapour cartridge respirators are required.' },
      { question: 'What is the angled brush designed for crisp clean edges along ceilings and skirtings called?', options: ['Cutting-in sash brush', 'Masonry trowel', 'Wire card', 'Roller sleeve'], answer: 'Cutting-in sash brush', explanation: 'Bevelled bristles draw sharp straight lines cleanly.' },
      { question: 'How deep into a tin should paint brush bristles ideally be dipped?', options: ['All the way over the wooden handle', 'About one-third of bristle length', 'Only 1 mm', 'Past the metal ferrule'], answer: 'About one-third of bristle length', explanation: 'Prevents dried paint clogging the heel and ferrule.' },
    ],
  },
  {
    id: 'sss-painting-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'First Term',
    order: 3,
    title: 'Types of Paints & Coatings',
    summary: 'Emulsion (matte/silk/textured), alkyd gloss enamel, satin, epoxy, primers, clear varnishes, stains, and cementitious exterior coatings.',
    readMinutes: 12,
    introduction:
      'Every coating answers a different environment: washable silk emulsion shrugs off sticky fingerprints in hallways, UV-tough textured paint shields exterior facades from Lagos rain, and oil gloss armours metal security gates.',
    definitions: [
      { term: 'Emulsion Paint (Water-Based)', meaning: 'Acrylic/vinyl polymer droplets suspended in water; fast drying, low odour, easy soap-and-water cleanup.' },
      { term: 'Gloss Enamel (Oil/Alkyd)', meaning: 'Solvent-based hard shiny coating ideal for timber doors, frames, metal gates, and exterior railings.' },
      { term: 'Textured / Sand Finish', meaning: 'Thick exterior acrylic coating containing fine marble/silica grit bridging tiny plaster hairlines.' },
      { term: 'Satin / Eggshell', meaning: 'Mid-sheen washable interior coating reflecting soft gentle light without harsh glare.' },
      { term: 'Epoxy Coating', meaning: 'Two-pack chemical-cured ultra-tough coating for garage floors, factories, and water tanks.' },
      { term: 'Varnish & Wood Stain', meaning: 'Translucent coatings enhancing natural timber grain while sealing out water and UV rays.' },
    ],
    formulas: [
      { label: 'Rule of Gloss vs. Imperfections', expression: 'Higher Gloss = Easier to Wipe Clean, BUT Shows Wall Bumps Strongly', notes: 'Matte hides minor plaster waves on ceilings; silk/semi-gloss wipes cleanly in kitchens & kids’ rooms.' },
    ],
    notes: [
      'Avoid cheap un-washable chalky whitewash on interior lower walls—it rubs straight onto uniforms and stains instantly.',
    ],
    sections: [
      {
        heading: 'Water-Based vs. Solvent-Based Coatings',
        paragraphs: [
          'Water-based (acrylic/latex) emulsions dry in 1–2 hours, stay flexible against sunlight fading, emit low odour, and never yellow indoors. Solvent-based alkyds dry slower (6–12 hours), produce rock-hard shiny gloss films resistant to scuffing, yet emit strong fumes and require mineral spirits/turpentine for cleanup.',
        ],
      },
      {
        heading: 'Exterior Weather-Shield Coatings',
        paragraphs: [
          'Nigerian exterior walls battle intense UV radiation plus torrential humid rain. Choose breathable exterior acrylic masonry or anti-fungal weatherproof textured paint resisting algae streaks and hairline rain entry.',
        ],
      },
    ],
    typesList: [
      { name: 'Matte Emulsion', description: 'Non-reflective velvet look hiding ceiling unevenness cleanly.' },
      { name: 'Silk / Satin Acrylic', description: 'Soft sheen, scrubbable with damp sponge in corridors/kitchens.' },
      { name: 'Alkyd Gloss Enamel', description: 'Mirror-hard oil shield for metal gates, grilles, wood trim.' },
      { name: 'Clear Polyurethane Varnish', description: 'Transparent protective coat highlighting rich mahogany/iroko grain.' },
    ],
    characteristics: [
      'Matte scatters light diffusely; gloss reflects sharp mirror-like highlights.',
      'Two-pack epoxies require exact hardener-to-base mixing ratio and limited pot life.',
    ],
    advantages: [
      'Matching sheen and resin type delivers maximum beauty and minimal scrubbing upkeep.',
    ],
    disadvantages: [
      'Applying rigid interior matte paint outdoors leads to rapid chalking, fading, and black mould.',
    ],
    table: {
      title: 'Choosing the Right Coating by Location',
      headers: ['Location / Item', 'Recommended Paint', 'Cleanup Solvent'],
      rows: [
        ['POP / Room Ceiling', 'Flat Matte Emulsion', 'Water'],
        ['Living Room / Corridor', 'Washable Silk / Satin Emulsion', 'Water'],
        ['Steel Gate / Window Guard', 'Red-oxide + Alkyd Gloss', 'Thinner / Turpentine'],
        ['Exterior Plaster Wall', 'Textured / Exterior Acrylic', 'Water'],
        ['Hardwood Door (natural look)', 'Clear Exterior Varnish', 'Thinner (or water poly)'],
      ],
    },
    diagram: {
      title: 'Paint Sheen Spectrum (Left = Hides Bumps | Right = Washable)',
      ascii:
        '  Flat Matte ── Eggshell ── Satin / Silk ── Semi-Gloss ── Full Gloss\n' +
        '  (Ceilings)                (Walls/Trim)                (Gates/Doors)',
      description: 'As sheen increases from left to right, wipeability rises while plaster flaws become more visible.',
    },
    workedExamples: [
      {
        problem: 'A school principal wants corridor walls that students lean on daily to wipe clean easily with soapy water without showing blinding glare. Which finish fits best?',
        steps: [
          'Flat matte scuffs and absorbs dirty fingerprints permanently.',
          'Full mirror gloss magnifies every tiny blockwork wave under harsh light.',
          'Washable Silk / Satin acrylic emulsion resists wiping while casting soft gentle sheen.',
        ],
        answer: 'Washable Silk / Satin acrylic emulsion.',
      },
    ],
    keyPoints: [
      'Use Matte for ceilings, Silk/Satin for washable walls, Gloss for trim/metal gates.',
      'Water-based emulsions clean with water; oil gloss requires mineral thinner.',
      'Always use exterior anti-fungal weatherproof coatings on outside walls.',
    ],
    topicSummary: 'Understanding water-based, oil-based, textured, epoxy, and clear coatings matches every building surface to the ideal shield.',
    practiceQuestions: [
      { question: 'Which paint finish hides slight ceiling plaster waviness BEST by scattering light softly?', options: ['Full gloss enamel', 'Flat matte emulsion', 'Mirror epoxy', 'Chrome lacquer'], answer: 'Flat matte emulsion', explanation: 'Low sheen minimizes harsh shadow reflections.' },
      { question: 'Which solvent cleans brushes used in traditional oil-based alkyd gloss enamel?', options: ['Plain cold water', 'Turpentine / mineral thinner', 'Cooking oil', 'Saltwater'], answer: 'Turpentine / mineral thinner', explanation: 'Water cannot dissolve cured or wet alkyd oil resins.' },
      { question: 'Why is textured acrylic paint popular on Nigerian exterior walls?', options: ['It dissolves in rain', 'It bridges fine plaster hairlines and resists harsh weather', 'It costs zero', 'It turns yellow inside'], answer: 'It bridges fine plaster hairlines and resists harsh weather', explanation: 'Thick flexible film + silica grit seals exterior masonry.' },
      { question: 'Which transparent coating preserves natural mahogany wood grain while blocking moisture?', options: ['Red-oxide primer', 'Clear varnish', 'Matte chalk wash', 'Cement slurry'], answer: 'Clear varnish', explanation: 'Contains no opaque colour pigments.' },
      { question: 'Two-pack epoxy coatings are prized especially for:', options: ['Soft paper posters', 'Chemical- and abrasion-resistant concrete garage/factory floors', 'Temporary chalking', 'Watering gardens'], answer: 'Chemical- and abrasion-resistant concrete garage/factory floors', explanation: 'Cross-linked resin cures rock hard.' },
      { question: 'Compared to alkyd oil paints, water-based acrylic emulsions generally offer:', options: ['Stronger toxic fumes', 'Faster drying, low odour, and soap-and-water cleanup', 'Slower 24-hour dry', 'Severe indoor yellowing'], answer: 'Faster drying, low odour, and soap-and-water cleanup', explanation: 'Safer and more convenient for interior rooms.' },
    ],
  },
  {
    id: 'sss-painting-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'First Term',
    order: 4,
    title: 'Paint Ingredients & Properties',
    summary: 'Roles of binder (resin), pigment, extender/filler, solvent (vehicle), and performance additives plus storage/stirring discipline.',
    readMinutes: 11,
    introduction:
      'Every tin of paint is an engineered liquid recipe containing four core ingredients plus precision additives. Knowing what each ingredient does helps painters diagnose thin coverage, chalking, slow drying, and settling immediately.',
    definitions: [
      { term: 'Binder (Resin)', meaning: 'The film-forming glue (acrylic, vinyl, alkyd, epoxy) holding pigment locked onto the wall after drying.' },
      { term: 'Pigment', meaning: 'Fine insoluble powder delivering colour AND hiding power (opacity), e.g., titanium dioxide (TiO₂) for crisp white.' },
      { term: 'Solvent (Vehicle)', meaning: 'Water or organic thinner keeping paint fluid inside the tin and during brushing, then evaporating away.' },
      { term: 'Extender (Filler)', meaning: 'Low-cost minerals (calcium carbonate/whiting, talc) adjusting sheen, sanding ease, and film build.' },
      { term: 'Additives', meaning: 'Trace chemicals (<2%) adding anti-fungal protection, anti-foaming, flow levelling, or UV resistance.' },
      { term: 'Opacity (Hiding Power)', meaning: 'Ability of a thin dried paint film to completely mask dark colours underneath.' },
    ],
    formulas: [
      { label: 'Core Paint Composition', expression: 'Paint = Binder + Pigment + Extender + Solvent + Additives', notes: 'Cheaper watered-down paints skimp on expensive binder and TiO₂ pigment, leading to chalking and 4-coat work!' },
    ],
    notes: [
      'Always stir paint thoroughly UP from the bottom with a flat wooden paddle—never shake gloss fiercely (creates air bubbles) and never dilute past manufacturer limits!',
    ],
    sections: [
      {
        heading: 'How Paint Dries / Cures',
        paragraphs: [
          'Water-based emulsions dry by water evaporation followed by polymer particles fusing together (coalescence) into one tough film. Solvent alkyd enamels dry in two stages: solvent evaporates first, then oxygen reacts slowly with oil molecules (oxidation cross-linking) hardening the film over days.',
        ],
      },
      {
        heading: 'Why Over-Thinning Ruins Paint',
        paragraphs: [
          'Adding excessive water or thinner lowers binder concentration below the critical pigment volume level. Once dried, powdery pigment chalks straight off onto fingers, sheen turns patchy, and rain strips exterior walls in one season.',
        ],
      },
    ],
    typesList: [
      { name: 'Titanium Dioxide (TiO₂)', description: 'Brightest durable white hiding pigment in quality coatings.' },
      { name: 'Acrylic Resin Binder', description: 'UV-stable flexible binder outperforming vinyl outdoors.' },
      { name: 'Biocide / Fungicide Additive', description: 'Stops green algae & black mould on damp shaded Nigerian walls.' },
    ],
    characteristics: [
      'Higher volume solids generally means better single-coat hiding and longer durability.',
      'Pigments settle naturally at the tin bottom during storage—re-disperse completely before brushing.',
    ],
    advantages: [
      'Modern low-VOC additives deliver anti-mould protection without harsh mercury/lead toxins.',
    ],
    disadvantages: [
      'Replacing binder with cheap chalk extender turns exterior walls powdery within months.',
    ],
    table: {
      title: 'The Four Core Paint Constituents',
      headers: ['Ingredient', 'Main Function', 'Symptom If Missing/Low'],
      rows: [
        ['Binder (Resin)', 'Glues pigment & builds tough film', 'Chalking, peeling, poor washability'],
        ['Pigment', 'Colour, opacity & UV shielding', 'Streaky see-through poor coverage'],
        ['Solvent / Water', 'Fluid application viscosity', 'Too thick, heavy brush drag marks'],
        ['Extender / Additive', 'Flow, anti-mould, sheen control', 'Mould spots, foam pinholes, sagging'],
      ],
    },
    diagram: {
      title: 'Liquid Paint Drying into Solid Film',
      ascii:
        '  WET TIN:  [Solvent + Binder + Pigment + Additives]\n' +
        '                   │\n' +
        '                   ▼ (Evaporation / Oxidation)\n' +
        '  DRY WALL: [Solid Tough Binder Film locking Pigments tight!]',
      description: 'The solvent escapes into the air; only non-volatile binder, pigment, and extenders stay on the wall.',
    },
    workedExamples: [
      {
        problem: 'A client buys cheap bucket emulsion marked "value economy" and complains white powder rubs off the wall onto dark shirts. Which ingredient was skimped?',
        steps: [
          'Pigment must stay locked inside a continuous resin/binder matrix.',
          'When binder is under-dosed relative to cheap chalk extender/pigment, particles sit unbound on the surface (chalking).',
          'Choosing a higher-binder quality acrylic emulsion solves the fault.',
        ],
        answer: 'Binder (resin) content was too low relative to chalk extender/pigment.',
      },
    ],
    keyPoints: [
      'Binder glues the film; pigment gives colour/opacity; solvent carries it fluidly.',
      'Never over-thin paint past the tin label limit (~5–10% max).',
      'Always stir thoroughly from bottom up before pouring into trays.',
    ],
    topicSummary: 'Understanding binders, pigments, solvents, extenders, and additives lets painters judge quality beyond bucket price.',
    practiceQuestions: [
      { question: 'Which paint ingredient acts as the film-forming glue locking pigment securely to the wall?', options: ['Solvent', 'Binder (resin)', 'Water only', 'Thinner'], answer: 'Binder (resin)', explanation: 'Without enough resin, dried pigment chalks off as dust.' },
      { question: 'What is the main role of the solvent (water or mineral spirit) in paint?', options: ['Gives colour opacity', 'Keeps paint fluid for application then evaporates away', 'Prevents rust forever', 'Hardens plaster'], answer: 'Keeps paint fluid for application then evaporates away', explanation: 'Carrier liquid controls viscosity during brushing/rolling.' },
      { question: 'Which white pigment is prized globally for bright durable hiding power (opacity)?', options: ['Table salt', 'Titanium dioxide (TiO₂)', 'Chalk dust', 'Lead carbonate'], answer: 'Titanium dioxide (TiO₂)', explanation: 'High refractive index gives exceptional coverage.' },
      { question: 'Why do cheap exterior walls turn dusty and rub powder onto clothes shortly after drying?', options: ['Too much binder', 'Low binder ratio / excess chalk extender (chalking)', 'Wrong brush size', 'Cold weather'], answer: 'Low binder ratio / excess chalk extender (chalking)', explanation: 'Unbound pigment particles detach loosely.' },
      { question: 'Which additive prevents black mould and green algae on damp shaded Nigerian facades?', options: ['Extra water', 'Fungicide / biocide additive', 'Sugar', 'Turpentine'], answer: 'Fungicide / biocide additive', explanation: 'Inhibits fungal spores growing on humid masonry.' },
      { question: 'How does oil-based alkyd gloss differ in drying from water-based emulsion?', options: ['Freezes solid', 'Solvent evaporates then oil oxidizes with oxygen over hours/days', 'Never dries', 'Cures only underwater'], answer: 'Solvent evaporates then oil oxidizes with oxygen over hours/days', explanation: 'Oxidative cross-linking creates a tough glossy shell.' },
    ],
  },
  {
    id: 'sss-painting-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'First Term',
    order: 5,
    title: 'Colour Wheel, Schemes & Moods',
    summary: 'Primary, secondary, and tertiary colours; hue, value, chroma; complementary/analogous/triadic harmonies; and room mood psychology.',
    readMinutes: 12,
    introduction:
      'Colour transforms how large, cool, energetic, or restful a room feels without moving a single block wall. Using the classic 12-hue colour wheel keeps interiors balanced and harmonious instead of visually chaotic.',
    definitions: [
      { term: 'Primary Colours (Paint)', meaning: 'Red, Yellow, and Blue — pure base hues that cannot be mixed from other pigments.' },
      { term: 'Secondary Colours', meaning: 'Orange (R+Y), Green (Y+B), and Violet/Purple (B+R) created by mixing two primaries equally.' },
      { term: 'Hue / Value / Chroma', meaning: 'Hue = colour name; Value = lightness or darkness (tint/shade); Chroma = vividness vs greyed muteness.' },
      { term: 'Tint / Shade / Tone', meaning: 'Tint = Hue + White; Shade = Hue + Black; Tone = Hue + Grey.' },
      { term: 'Complementary Scheme', meaning: 'Two colours sitting directly opposite on the wheel (e.g., Blue & Orange) delivering bold energetic contrast.' },
      { term: 'Analogous Scheme', meaning: 'Three neighbouring hues side-by-side on the wheel (e.g., Blue, Blue-Green, Green) creating calm unity.' },
    ],
    formulas: [
      { label: 'Classic 60–30–10 Interior Balance', expression: '60% Dominant (Walls) + 30% Secondary (Furniture) + 10% Accent (Pillows/Trim)', notes: 'Avoids overwhelming rooms with loud competing colours.' },
    ],
    notes: [
      'Always test paint swatches on the actual wall under BOTH morning daylight and evening LED light—fluorescent and warm bulbs shift undertones noticeably!',
    ],
    sections: [
      {
        heading: 'Warm vs. Cool Colours in Tropical Climates',
        paragraphs: [
          'Warm hues (red, orange, terracotta, golden yellow) feel lively, cozy, and advancing—great for dining areas and shaded north rooms. Cool hues (blue, teal, mint green, soft grey) feel serene, airy, and visually receding—ideal for hot sunny Nigerian bedrooms, clinics, and compact offices.',
        ],
      },
      {
        heading: 'Colour Harmonies Made Simple',
        paragraphs: [
          'Monochromatic uses tints and shades of ONE hue for sleek sophistication. Analogous blends neighbours smoothly. Complementary creates punchy contrast best reserved for brand logos or small accent cushions rather than all four walls.',
        ],
      },
    ],
    typesList: [
      { name: 'Monochromatic', description: 'Single hue lightened/darkened (e.g., sky blue, navy, ice blue).' },
      { name: 'Analogous', description: 'Adjacent hues creating effortless restful flow.' },
      { name: 'Triadic', description: 'Three equally spaced hues forming a triangle (vibrant playrooms).' },
    ],
    characteristics: [
      'Light tints make cramped hallways feel taller and brighter while reflecting daylight.',
      'Dark shades absorb light and make large echoing halls feel intimate and warm.',
    ],
    advantages: [
      'Smart colour choices reduce daytime lighting energy and elevate client mood immediately.',
    ],
    disadvantages: [
      'Using bright saturated neon red on tiny hot bedrooms increases agitation and heat perception.',
    ],
    table: {
      title: 'Room Colour Mood Psychology Guide',
      headers: ['Colour Family', 'Psychological Effect', 'Ideal Building Space'],
      rows: [
        ['Soft Blues / Teals', 'Calm, cool, trustworthy', 'Bedrooms, hospitals, banks'],
        ['Fresh Greens', 'Restful, natural, balanced', 'Classrooms, clinics, living rooms'],
        ['Warm Yellows / Creams', 'Cheerful, welcoming, bright', 'Kitchens, hallways, foyers'],
        ['Neutral Greys / Off-Whites', 'Spacious, timeless backdrop', 'Offices, galleries, ceilings'],
      ],
    },
    diagram: {
      title: 'Simplified 6-Hue Colour Wheel (Opposites = Complementary)',
      ascii:
        '            [Yellow]\n' +
        '        Green      Orange\n' +
        '            \\  /\\  /\n' +
        '             \\/  \\/\n' +
        '        Blue        Red\n' +
        '            [Violet]\n' +
        '  (Opposite pairs: Red↔Green | Blue↔Orange | Yellow↔Violet)',
      description: 'Neighbours harmonize calmly; opposites pop sharply with high visual contrast.',
    },
    workedExamples: [
      {
        problem: 'A small window-lit west-facing Lagos bedroom feels hot and cramped. Suggest a 60–30–10 palette using a cool analogous or calm scheme.',
        steps: [
          '60% Dominant walls: Pale airy off-white or soft mist green (reflects heat & widens walls).',
          '30% Secondary bedding/curtains: Calm sage or slate blue.',
          '10% Accent cushions/art: Warm sand or soft terracotta pop.',
        ],
        answer: '60% soft off-white/mist, 30% cool sage/slate blue, 10% warm sand/terracotta accent.',
      },
    ],
    keyPoints: [
      'Tint = Hue + White; Shade = Hue + Black; Tone = Hue + Grey.',
      'Follow 60–30–10 proportion for harmonious room schemes.',
      'Cool light colours visually enlarge small hot tropical spaces.',
    ],
    topicSummary: 'Mastering the colour wheel, tints/shades, and 60–30–10 balance lets painters design uplifting, climate-smart interiors.',
    practiceQuestions: [
      { question: 'Adding pure WHITE pigment to a pure hue creates a:', options: ['Shade', 'Tint', 'Tone', 'Secondary colour'], answer: 'Tint', explanation: 'Tint lightens value; shade adds black; tone adds grey.' },
      { question: 'Which pair forms a bold COMPLEMENTARY scheme opposite each other on the colour wheel?', options: ['Blue and Green', 'Red and Orange', 'Blue and Orange', 'Yellow and Yellow-Green'], answer: 'Blue and Orange', explanation: 'Opposite hues give maximum vivid contrast.' },
      { question: 'Using the 60–30–10 interior design rule, which percentage covers dominant walls?', options: ['10%', '30%', '60%', '100%'], answer: '60%', explanation: '60% main backdrop, 30% secondary, 10% accent pops.' },
      { question: 'Which hues help a tiny, sunlit tropical bedroom feel cooler and visually larger?', options: ['Deep black & crimson', 'Bright neon orange', 'Pale cool blues, soft mint, and off-whites', 'Dark chocolate brown'], answer: 'Pale cool blues, soft mint, and off-whites', explanation: 'Light cool hues reflect light and recede visually.' },
      { question: 'Which secondary colour results from mixing equal parts Blue and Yellow pigment?', options: ['Orange', 'Green', 'Violet', 'Brown'], answer: 'Green', explanation: 'Standard subtractive pigment mixing rule.' },
      { question: 'Three neighbouring colours side-by-side on the colour wheel form which harmony?', options: ['Triadic', 'Analogous', 'Complementary', 'Split-primary'], answer: 'Analogous', explanation: 'Shared undertones create smooth serene unity.' },
    ],
  },
  {
    id: 'sss-painting-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'First Term',
    order: 6,
    title: 'Colour Mixing & Matching Accurately',
    summary: 'Subtractive pigment mixing, tinting strength, wet-to-dry colour shift, neutralizing overly bright hues, batch boxing, and formula logging.',
    readMinutes: 11,
    introduction:
      'Running half a bucket short during a living-room coat exposes poor mixing instantly. Adding tinters drop by drop, understanding wet-to-dry darkening, and "boxing" multiple tins together guarantees seamless uniform colour wall to wall.',
    definitions: [
      { term: 'Subtractive Mixing', meaning: 'Pigment mixing where combined pigments absorb more light wavelengths, getting progressively darker/muted.' },
      { term: 'Tinting Strength', meaning: 'How powerfully a concentrated stainer changes base white (black/blue/red tinters dominate yellow rapidly).' },
      { term: 'Boxing Paint', meaning: 'Pouring ALL tins of the same colour into one larger clean drum and stirring together so subtle batch differences vanish.' },
      { term: 'Metamerism', meaning: 'When two colour swatches match identically under daylight yet look noticeably different under yellow LED bulbs.' },
      { term: 'Drawdown / Dry-Down Test', meaning: 'Painting a small dry sample card and letting it fully dry before approving—wet emulsion looks lighter than dry!' },
      { term: 'Neutralizing (Muting)', meaning: 'Adding a tiny trace of a colour’s opposite (complement) to tone down harsh loud brightness cleanly.' },
    ],
    formulas: [
      { label: 'Safe Tinting Golden Rule', expression: 'Always Add DARK Tinter Slowly INTO LIGHT Base — Never Reverse!', notes: 'Adding white to fix an overly dark red wastes ten times more paint than sneaking red into white!' },
    ],
    notes: [
      'Record exact spoonfuls/mL ratios on paper immediately when mixing custom colours so future touch-ups match effortlessly.',
    ],
    sections: [
      {
        heading: 'Wet-to-Dry Shift & Neutralizing Loud Colours',
        paragraphs: [
          'Water-based emulsions dry noticeably slightly darker and richer once milky water evaporates—never reject or tweak a custom mix while still wet! If a yellow looks too neon loud, add a pin-drop of violet (its complement) rather than black, which muddies yellow green.',
        ],
      },
      {
        heading: 'Using Compatible Bases Only',
        paragraphs: [
          'Never stir oil-based colourants into water-based emulsion, or water tinters into oil gloss—incompatible resins curdle into useless lumps. Use universal machine colourants or chemistry-matched stainers.',
        ],
      },
    ],
    typesList: [
      { name: 'Factory Machine Tinting', description: 'Computer-dosed exact recipes reproducible years later.' },
      { name: 'Manual Site Stainers', description: 'Hand-dosed oxide/universal concentrates for custom touch-ups.' },
      { name: 'Batch Boxing', description: 'Blending multiple 20 L buckets together before rolling.' },
    ],
    characteristics: [
      'Phthalo blue and carbon black have extreme tinting strength—add literally one drop at a time.',
      'Stirring upward from the bottom prevents settled dark pigment streaks.',
    ],
    advantages: [
      'Accurate formula logging lets clients repaint damaged patches years later seamlessly.',
    ],
    disadvantages: [
      'Guessing colour ratios without a dry-down sample wastes entire drums.',
    ],
    table: {
      title: 'Quick Pigment Adjustment Guide',
      headers: ['Problem Observed', 'Adjusting Fix', 'Caution'],
      rows: [
        ['Too pale / washed out', 'Add tiny drop of matching tinter', 'Let dry-down swatch confirm'],
        ['Too bright / neon loud', 'Tiny dot of opposite complement', 'Avoid heavy black muddiness'],
        ['Slight shade shift across 2 tins', 'Box both tins in one big bucket', 'Always mix enough for whole wall'],
        ['Colour differs at night', 'Check under room LED bulb', 'Prevents metamerism surprise'],
      ],
    },
    diagram: {
      title: 'Safe Custom Tinting Workflow',
      ascii:
        '  [Light Base] ◄── Drop-by-drop Dark Tinter\n' +
        '       │\n' +
        '       ▼ Stir thoroughly + Drawdown sample\n' +
        '  [Let Dry 20 min] ──► Check under Daylight & Room Bulb ──► Log Recipe!',
      description: 'Controlled tiny additions and dried test swatches eliminate costly batch ruins.',
    },
    workedExamples: [
      {
        problem: 'A painter mixes bright sky blue using 4 L white + 10 mL blue tinter, then runs out and guesses on the final corner wall. What mistake happened?',
        steps: [
          'Two separate un-boxed batches rarely match visually along a flat wall.',
          'Always compute total litres + 10% spare first and BOX the entire wall batch in one drum.',
          'If touching up later, repaint corner-to-corner rather than spotting mid-wall.',
        ],
        answer: 'Un-boxed guessed batches show visible colour lines; always mix/box enough for an entire wall plus 10% reserve.',
      },
    ],
    keyPoints: [
      'Add DARK tinter slowly into LIGHT base—never dump white into dark.',
      'Always wait for emulsion swatches to DRY before judging the final match.',
      'Box multiple tins of the same colour together before rolling large walls.',
    ],
    topicSummary: 'Disciplined tinting, dry-down testing, compatibility checks, and boxing guarantee seamless repeatable colours.',
    practiceQuestions: [
      { question: 'Why should dark tinter ALWAYS be added slowly into light base paint rather than adding white into dark?', options: ['White weighs less', 'Tiny amounts of dark rapidly overpower light, preventing wasted gallons', 'Light dries slower', 'Dark floats on top'], answer: 'Tiny amounts of dark rapidly overpower light, preventing wasted gallons', explanation: 'Fixing an over-dark batch requires huge volumes of white.' },
      { question: 'What is "boxing" paint before starting a large open living-room wall?', options: ['Packing tins in cardboard', 'Pouring all tins of the same colour into one big bucket and mixing uniformly', 'Applying with a box', 'Painting square shapes'], answer: 'Pouring all tins of the same colour into one big bucket and mixing uniformly', explanation: 'Eliminates subtle factory tint shifts between cans.' },
      { question: 'When two paints match outdoors in sunlight yet look slightly different under room LEDs, that is called:', options: ['Chalking', 'Metamerism', 'Crazing', 'Blistering'], answer: 'Metamerism', explanation: 'Pigment spectral reflection changes across light sources.' },
      { question: 'Why must a wet emulsion colour sample be left to dry completely before client sign-off?', options: ['To stop smell', 'Wet emulsion dries noticeably darker/richer as water evaporates', 'To soften wood', 'To lower gloss'], answer: 'Wet emulsion dries noticeably darker/richer as water evaporates', explanation: 'Judging wet sheen misleads shade approval.' },
      { question: 'How can an overly loud neon orange paint be muted subtly without turning muddy black?', options: ['Add water', 'Add a tiny trace of its opposite complement (blue)', 'Add oil', 'Shake harder'], answer: 'Add a tiny trace of its opposite complement (blue)', explanation: 'Complementary pigments neutralize brightness into rich earth tones.' },
      { question: 'What happens if oil-based colourant is stirred straight into water-based emulsion?', options: ['Brighter gloss', 'Resins clash/curdle causing lumps and ruined finish', 'Dries in 2 seconds', 'Zero effect'], answer: 'Resins clash/curdle causing lumps and ruined finish', explanation: 'Always match tinter chemistry to paint base.' },
    ],
  },
  {
    id: 'sss-painting-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'First Term',
    order: 7,
    title: 'Surface Prep: Plaster & Masonry',
    summary: 'Curing checks, removing efflorescence and algae, crack chasing and flexible filling, mist coats on porous plaster, and sanding POP smooth.',
    readMinutes: 12,
    introduction:
      'Plaster, concrete, and rendered blockwork dominate Nigerian construction. Preparing porous alkaline masonry cleanly stops peeling bubbles, powdery efflorescence stains, and ugly black algae creeping back through new paint.',
    definitions: [
      { term: 'Efflorescence', meaning: 'White fluffy mineral salt crystals pushed out onto drying masonry by migrating moisture.' },
      { term: 'Mist Coat', meaning: 'A thin diluted first coat of matte emulsion (~10–20% water) soaking into thirsty bare plaster to lock dust down.' },
      { term: 'V-Groove Chasing', meaning: 'Widening narrow plaster cracks slightly into a clean V-shape so filler locks deeply rather than skimming weakly over top.' },
      { term: 'Algae / Fungus Wash', meaning: 'Bleach or biocide fungicidal wash killing dark green/black spores BEFORE exterior repainting.' },
      { term: 'Skim Coating (Screeding)', meaning: 'Trowelling a razor-thin POP/wall-putty paste smoothly across rough walls to achieve mirror-flat silk emulsion bases.' },
      { term: 'Moisture Meter', meaning: 'Pin/pad gauge confirming plaster is truly dry before sealing with paint.' },
    ],
    formulas: [
      { label: 'Simple Plastic Sheet Moisture Test', expression: 'Tape 50×50 cm clear polythene tightly on wall for 24 hrs', notes: 'Condensation or dark patch underneath means the wall is still TOO DAMP to paint!' },
    ],
    notes: [
      'Brush efflorescence salts off DRY with a stiff bristle brush—NEVER wash them with extra water, which drives soluble salts right back inside the wall!',
    ],
    sections: [
      {
        heading: 'Preparing Exterior Mouldy Walls',
        paragraphs: [
          'Painting straight over dark green algae simply feeds fungi beneath fresh paint. Apply diluted fungicidal wash, wait 24 hours to kill roots, scrub clean with stiff brush and hose water, let dry completely in sunshine, then coat with exterior anti-fungal primer + topcoats.',
        ],
      },
      {
        heading: 'POP Screeding & Filling Best Practice',
        paragraphs: [
          'In Nigeria, decorators commonly apply 2–3 thin coats of white POP/wall putty ("screeding") across plastered walls before silk/satin painting. Sand smoothly using fine 180–240 grit paper under angled side light to reveal ridges, then ALWAYS seal porous white putty with primer/mist coat so topcoats do not flash patchy!',
        ],
      },
    ],
    typesList: [
      { name: 'Dry Brushing', description: 'Safe removal of chalk, cobwebs, and white efflorescence salts.' },
      { name: 'Fungicidal Wash', description: 'Sterilizes humid exterior masonry spores prior to painting.' },
      { name: 'Acrylic Elastomeric Filler', description: 'Flexes cleanly inside hairline outdoor expansion cracks.' },
    ],
    characteristics: [
      'Un-primed dry filler patches absorb sheen unevenly, leaving dull blotches ("flashing").',
      'New mortar alkalinity burns ordinary oil paints into soapy chalk.',
    ],
    advantages: [
      'Clean damp-free masonry prep multiplies exterior coating lifespan dramatically.',
    ],
    disadvantages: [
      'Painting over damp trapped plaster forces immediate blistering within weeks.',
    ],
    table: {
      title: 'Masonry Problem-to-Prep Solution Matrix',
      headers: ['Wall Condition', 'Prep Step Required', 'Primer Choice'],
      rows: [
        ['Brand-new bare plaster', 'Cure 3 weeks + mist coat', 'Alkali-resistant / diluted matte'],
        ['White salty efflorescence', 'Fix damp + dry-brush salts', 'Breathable masonry sealer'],
        ['Green/black exterior algae', 'Biocide wash + rinse + dry', 'Exterior anti-fungal primer'],
        ['Hairline plaster cracks', 'V-groove + flexible filler + sand', 'Spot-prime filled areas'],
      ],
    },
    diagram: {
      title: 'V-Groove Crack Repair Detail',
      ascii:
        '   WRONG (skimmed flat):     RIGHT (chased V-groove):\n' +
        '     ───[thin filler]───        ───\\\\filler//───\n' +
        '           | crack                    \\\\ /\n' +
        '   (Pops open immediately!)     (Deep mechanical lock!)',
      description: 'Widening fine cracks into a shallow V lets filler anchor securely deep inside.',
    },
    workedExamples: [
      {
        problem: 'A decorator wants to check whether a newly plastered bathroom wall is dry enough to paint using only household items. How?',
        steps: [
          'Tape a 50 × 50 cm clear plastic sheet flat onto the plaster sealing all four edges with masking tape.',
          'Wait 24 hours.',
          'Check inside plastic: droplets or darkened damp plaster mean WAIT longer for curing; completely dry means ready to prime.',
        ],
        answer: 'Run the 24-hour taped clear plastic sheet condensation test.',
      },
    ],
    keyPoints: [
      'Dry-brush white efflorescence salts—never scrub them back in with water.',
      'Spot-prime all filled/screeded patches so silk paint never dries patchy.',
      'Kill exterior algae/mould completely BEFORE applying new coats.',
    ],
    topicSummary: 'Confirming dryness, killing mould, dry-brushing salts, V-grooving cracks, and mist-coating yield flawless masonry finishes.',
    practiceQuestions: [
      { question: 'How should white powdery efflorescence salt crystals be removed from a dry wall before painting?', options: ['Soaked heavily with hose water', 'Dry-brushed off with a stiff bristle brush (after fixing damp source)', 'Painted over wet', 'Covered in cooking oil'], answer: 'Dry-brushed off with a stiff bristle brush (after fixing damp source)', explanation: 'Extra water dissolves salts straight back into masonry pores.' },
      { question: 'What does water condensation trapped inside a taped clear plastic sheet test tell the painter?', options: ['Paint colour is wrong', 'The plaster is still too damp to seal with paint', 'The wall needs more water', 'It is ready for gloss'], answer: 'The plaster is still too damp to seal with paint', explanation: 'Wait until moisture dries down fully.' },
      { question: 'Why is a hairline crack widened into a shallow V-groove before filling?', options: ['To weaken the wall', 'So filler bonds deeply inside instead of flaking weakly off the surface', 'To double paint used', 'For decoration'], answer: 'So filler bonds deeply inside instead of flaking weakly off the surface', explanation: 'Creates thick mechanical key.' },
      { question: 'What happens if bright silk emulsion is rolled directly onto un-primed white POP filler patches?', options: ['Uniform mirror shine', 'Patchy dull blotches ("flashing") due to uneven suction', 'Faster drying', 'Zero effect'], answer: 'Patchy dull blotches ("flashing") due to uneven suction', explanation: 'Filler sucks binder faster than surrounding painted wall.' },
      { question: 'Before repainting an exterior wall covered in black/green algae, you must FIRST:', options: ['Roll two thick coats directly over mould', 'Apply biocide/fungicidal wash, scrub clean, rinse, and dry', 'Apply linseed oil', 'Sand with 40 grit only'], answer: 'Apply biocide/fungicidal wash, scrub clean, rinse, and dry', explanation: 'Painting over living spores allows regrowth underneath.' },
      { question: 'What is a diluted first emulsion coat soaked into thirsty bare plaster called?', options: ['Mist coat', 'Knotting', 'Glaze', 'Varnish'], answer: 'Mist coat', explanation: 'Seals porous dust gently so topcoats grip firmly.' },
    ],
  },
  {
    id: 'sss-painting-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'First Term',
    order: 8,
    title: 'Surface Prep: Wood & Metal',
    summary: 'Grain sanding, stopping, knotting, oil/grease removal, mill-scale wire brushing, rust converters, and immediate priming before flash rust.',
    readMinutes: 12,
    introduction:
      'Wood swells and bleeds sticky resin; bare steel rusts within hours in coastal humidity. Mastering grain-aligned wood prep and spotless degreased steel prep protects expensive hardwood doors and welded gates permanently.',
    definitions: [
      { term: 'Sanding With the Grain', meaning: 'Moving sandpaper strictly parallel to wood fibres—cross-grain sanding leaves ugly scratches glaring under gloss or varnish.' },
      { term: 'Stopping (Wood Filling)', meaning: 'Pressing linseed putty or wood filler flush into recessed nail holes and joints after priming.' },
      { term: 'Mill Scale', meaning: 'Hard bluish-black iron oxide crust formed on hot-rolled steel bars; must be ground/wire-brushed off before priming.' },
      { term: 'Degreasing', meaning: 'Wiping invisible fabrication oils and sweaty handprints off steel/aluminium using thinner or mild detergent.' },
      { term: 'Flash Rust', meaning: 'Light orange surface rust forming on freshly wire-brushed bare steel left unpainted overnight in humid air.' },
      { term: 'Etch Primer', meaning: 'Special mildly acidic zinc/phosphoric primer biting cleanly onto slick galvanized zinc sheets or aluminium frames.' },
    ],
    formulas: [
      { label: 'Bare Steel Clock Rule', expression: 'Prime Freshly Wire-Brushed Steel Within 2–4 Hours', notes: 'Wait until next morning in Lagos/Port Harcourt humidity and invisible flash rust already weakens adhesion!' },
    ],
    notes: [
      'NEVER put plain red-oxide paint directly onto shiny new galvanized sheets or aluminium—it peels off in sheets! Always use self-etch or calcium-plumbate primer.',
    ],
    sections: [
      {
        heading: 'Preparing Bare Timber & Previously Gloss-Painted Doors',
        paragraphs: [
          'Punch proud nail heads slightly below surface with a nail punch. Sand smoothly along the grain (120 → 180 grit), vacuum/wipe dust, brush knotting over amber knots, apply thin wood primer, fill nail holes flush with stopping paste, sand lightly again, then apply undercoat and gloss.',
        ],
      },
      {
        heading: 'Preparing Ferrous vs. Non-Ferrous Metals',
        paragraphs: [
          'For mild steel gates: scrape weld slag, wire-brush flaky rust & mill scale, wipe thoroughly with clean solvent rags to lift machine oil, apply red-oxide or zinc-rich primer immediately. For smooth aluminium or galvanized steel: wash oil, lightly scuff with fine Scotch-Brite pad, apply dedicated etch primer before topcoating.',
        ],
      },
    ],
    typesList: [
      { name: 'Wire Cup Brush / Abrasive Disc', description: 'Rapid removal of heavy rust scale on fabricated steel.' },
      { name: 'Rust Converter (Tannic/Phosphoric)', description: 'Chemically turns tight light iron oxide into stable black base.' },
      { name: 'Sandpaper Block (Cork/Rubber)', description: 'Keeps pressure flat without rounding crisp timber edges.' },
    ],
    characteristics: [
      'Cross-grain scratches magnify sharply under clear varnish and dark gloss.',
      'Solvent rags turn dirty grey quickly—keep flipping to a clean rag face when degreasing.',
    ],
    advantages: [
      'Immediate priming locks out humid tropical air before flash rust starts.',
    ],
    disadvantages: [
      'Painting over slick protective transit oil on new steel pipes causes total peeling.',
    ],
    table: {
      title: 'Wood vs. Steel vs. Galvanized Prep Comparison',
      headers: ['Material', 'Key Hazard', 'Special Primer Required'],
      rows: [
        ['Softwood / Hardwood', 'Grain rise, resin knots', 'Knotting + Wood primer'],
        ['Bare Mild Steel', 'Mill scale, oil, flash rust', 'Red-oxide / Zinc-phosphate'],
        ['Galvanized / Aluminium', 'Slick smooth non-porous skin', 'Self-etch / non-ferrous primer'],
      ],
    },
    diagram: {
      title: 'Wood Door Prep Sequence',
      ascii:
        '  Punch Nails ──► Sand WITH Grain ──► Knotting on Knots\n' +
        '                                             │\n' +
        '  Gloss Topcoat ◄── Undercoat ◄── Stop Holes ◄── Wood Primer',
      description: 'Filling nail holes AFTER primer stops dry wood sucking oil straight out of putty.',
    },
    workedExamples: [
      {
        problem: 'A fabricator delivers brand-new shiny galvanized window louvres and a painter coats them straight with regular gloss paint. Two months later rain strips it off. Why?',
        steps: [
          'Galvanized zinc reacts weakly with standard alkyd oil (saponification) and has a slick low-adhesion finish.',
          'Clean/degrease, lightly scuff, apply dedicated self-etch or zinc-compatible primer FIRST.',
          'Follow with undercoat and weatherproof enamel.',
        ],
        answer: 'Galvanized zinc requires degreasing and a special etch/non-ferrous primer before gloss.',
      },
    ],
    keyPoints: [
      'Always sand wood WITH the grain using a flat sanding block.',
      'Prime freshly wire-brushed bare steel within 2–4 hours to prevent flash rust.',
      'Use self-etch primer on smooth galvanized sheets and aluminium frames.',
    ],
    topicSummary: 'Grain-respecting timber prep, oil-free degreasing, swift steel priming, and etch primers secure durable wood and metal finishes.',
    practiceQuestions: [
      { question: 'Why should sandpaper ALWAYS move parallel to (with) the wood grain?', options: ['Wears paper slower', 'Cross-grain scratches show prominently under varnish and gloss', 'Removes knots faster', 'Saves primer'], answer: 'Cross-grain scratches show prominently under varnish and gloss', explanation: 'Scratches slicing across fibres trap stain and light.' },
      { question: 'What is "flash rust" on freshly ground bare mild steel?', options: ['Instant shiny chrome', 'Thin orange rust forming rapidly in humid air if left un-primed', 'Weld slag', 'Paint blister'], answer: 'Thin orange rust forming rapidly in humid air if left un-primed', explanation: 'Prime bare cleaned steel within hours.' },
      { question: 'Which primer is specially formulated to grip smooth galvanized zinc or aluminium sheets?', options: ['Pink wood primer', 'Self-etch / non-ferrous primer', 'Lime wash', 'POP paste'], answer: 'Self-etch / non-ferrous primer', explanation: 'Standard alkyd/red-oxide peels off bare zinc rapidly.' },
      { question: 'When should recessed nail holes in bare timber ideally be filled with putty stopping?', options: ['After top gloss dries', 'AFTER applying the wood primer coat', 'Before sanding wood', 'Never'], answer: 'AFTER applying the wood primer coat', explanation: 'Sealed timber does not suck oil out of the putty.' },
      { question: 'Why must brand-new mild steel square pipes be wiped with thinner/degreaser prior to priming?', options: ['To cool them down', 'Manufacturers coat bare steel in thin anti-rust transit oil preventing paint adhesion', 'To change metal colour', 'To sharpen edges'], answer: 'Manufacturers coat bare steel in thin anti-rust transit oil preventing paint adhesion', explanation: 'Paint slides right off oily steel.' },
      { question: 'Hard bluish oxide crust formed during hot steel rolling that must be brushed off before painting is:', options: ['Efflorescence', 'Mill scale', 'Knotting', 'Emulsion'], answer: 'Mill scale', explanation: 'Flakes off later carrying top paint with it.' },
    ],
  },
];
