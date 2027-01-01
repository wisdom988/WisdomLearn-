import type {ExtraSubjectTopic} from '../../types';

export const WOODWORK_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-woodwork-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'Third Term',
    order: 17,
    title: 'Adhesives & Wood Finishing Overview',
    summary: 'Why wood requires finishing, sealing moisture exchange, preparing wood pores, grain filling, and choosing interior vs exterior coats.',
    readMinutes: 12,
    introduction:
      'Bare timber absorbs spills, fingerprints, dust, and humidity changes immediately. Proper surface finishing seals pores, enriches natural wood figure, guards against scratches, and turns raw workshop builds into lasting commercial furniture.',
    definitions: [
      { term: 'Wood Finishing', meaning: 'Applying protective oils, stains, sealers, polishes, or varnishes to enhance and shield wood surfaces.' },
      { term: 'Grain Filler', meaning: 'A tinted paste worked into open hardwood pores (e.g., mahogany) before applying glossy clear coats.' },
      { term: 'Sanding Sealer', meaning: 'A fast-drying first coat sealing porous timber so final finish builds evenly without sinking.' },
      { term: 'Wood Stain', meaning: 'A dye or pigment liquid altering timber colour while letting natural grain remain visible.' },
      { term: 'Topcoat', meaning: 'The tough outer clear protective layer resisting wear, moisture, and UV fading.' },
      { term: 'Tack Cloth', meaning: 'A slightly sticky cheesecloth used to lift fine dust specks right before applying finish.' },
    ],
    notes: [
      'Always test stains and clear coats on matching scrap offcuts before touching the finished furniture piece.',
    ],
    sections: [
      {
        heading: 'Three Core Steps of Quality Finishing',
        paragraphs: [
          'Flawless finishing always follows: (1) Thorough surface prep and dust removal, (2) Colouring or pore filling (optional stain/grain filler), and (3) Protective build coats lightly abraded between layers for maximum adhesion.',
        ],
      },
      {
        heading: 'Interior vs. Exterior Finish Choices',
        paragraphs: [
          'Indoor tables benefit from tough polyurethane varnish or warm satin oil. Outdoor doors and garden chairs face harsh rain and tropical UV rays—they require flexible marine spar varnish or penetrating exterior deck oils containing UV blockers.',
        ],
      },
    ],
    typesList: [
      { name: 'Penetrating Oils', description: 'Easy-repair matte natural feel (linseed, tung, teak oil).' },
      { name: 'Film-Forming Varnishes', description: 'Durable moisture-blocking skin (polyurethane, spar varnish).' },
      { name: 'Surface Waxes', description: 'Soft hand-rubbed sheen over sealed surfaces.' },
    ],
    characteristics: [
      'Balances natural timber texture against water and stain protection.',
    ],
    advantages: [
      'Extends furniture life, eases wipe-down cleaning, and elevates resale value.',
    ],
    disadvantages: [
      'Applying thick wet coats causes ugly drips, runs, and dust nibs.',
    ],
    table: {
      title: 'Finishing System Stages',
      headers: ['Stage', 'Material Used', 'Purpose'],
      rows: [
        ['Preparation', '120 → 180 → 220 grit sandpaper', 'Erase mill marks and scratches'],
        ['Colouring', 'Wood dye / pigment stain', 'Adjust tone while displaying grain'],
        ['Sealing', 'Sanding sealer / thin shellac', 'Stop uneven blotchy topcoat absorption'],
        ['Protection', '2–3 coats varnish / oil', 'Guard against spills, wear, and UV'],
      ],
    },
    diagram: {
      title: 'Wood Finish Cross-Section',
      ascii:
        '   ════════════════════ Topcoat (Wear & UV Barrier)\n' +
        '   ···················· Sanding Sealer\n' +
        '   ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ Stain & Filled Pores\n' +
        '   ████████████████████ Seasoned Timber Substrate',
      description: 'Layered build of stain, sealer, and clear protective topcoat.',
    },
    workedExamples: [
      {
        problem: 'A dining tabletop measures 1.8 m × 0.9 m. If varnish covers 12 m² per litre and requires 3 coats on the top face, how many litres are needed?',
        steps: [
          'Top area = 1.8 × 0.9 = 1.62 m².',
          'Total coated area (3 coats) = 1.62 × 3 = 4.86 m².',
          'Volume = 4.86 / 12 = 0.405 L (buy 0.5 L tin).',
        ],
        answer: '0.41 L (buy a 500 ml tin).',
      },
    ],
    keyPoints: [
      'Never skip surface preparation; varnish magnifies every hidden scratch.',
      'Use UV-filtering marine varnish outdoors and tough polyurethane indoors.',
      'Always test colour stains on matching scrap offcuts first.',
    ],
    topicSummary: 'Thoughtful finishing seals wood pores, highlights natural grain beauty, and defends against daily wear.',
    practiceQuestions: [
      { question: 'What lifts fine dust specks immediately before varnishing?', options: ['Wet mop', 'Tack cloth', 'Wire brush', 'Hammer'], answer: 'Tack cloth', explanation: 'Lightly tacky cloth traps microscopic dust cleanly.' },
      { question: 'Why fill pores on open-grained mahogany before high-gloss polish?', options: ['To soften wood', 'To create a dead-flat mirror surface free of pits', 'To lower price', 'To remove colour'], answer: 'To create a dead-flat mirror surface free of pits', explanation: 'Paste filler levels deep vessel pores.' },
      { question: 'Which clear coat protects outdoor tropical wooden doors best?', options: ['Interior chalk paint', 'UV-blocking marine spar varnish', 'Candle wax only', 'White glue'], answer: 'UV-blocking marine spar varnish', explanation: 'Flexible resins resist sun and rain expansion.' },
      { question: 'What is the purpose of a sanding sealer coat?', options: ['Strip paint', 'Seal porous timber for even topcoat adhesion', 'Dull sandpaper', 'Glue joints'], answer: 'Seal porous timber for even topcoat adhesion', explanation: 'Prevents patchy sinking of final clear coats.' },
      { question: 'Applying varnish in thick heavy coats typically causes:', options: ['Instant cure', 'Sags, runs, and trapped solvent bubbles', 'Deep matte finish', 'Zero smell'], answer: 'Sags, runs, and trapped solvent bubbles', explanation: 'Thin multiple coats level smoothly.' },
      { question: 'What total area needs coating on a 2 m × 1 m table receiving 2 coats on top only?', options: ['2 m²', '4 m²', '6 m²', '8 m²'], answer: '4 m²', explanation: '2 m² × 2 coats = 4 m².' },
    ],
  },
  {
    id: 'sss-woodwork-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'Third Term',
    order: 18,
    title: 'Sanding & Surface Preparation',
    summary: 'Abrasive mineral grits, progressing systematically from coarse to fine, sanding with the grain, cabinet scrapers, and dust removal.',
    readMinutes: 11,
    introduction:
      'Ninety percent of a fine furniture finish happens before a single brush hits the lid. Sanding systematically through grit progressions removes plane marks and cross-scratches without rounding sharp crisp edges.',
    definitions: [
      { term: 'Grit Number', meaning: 'Rating of abrasive particle fineness; lower numbers (60–80) cut fast, higher numbers (220–400) polish smooth.' },
      { term: 'Cabinet Scraper', meaning: 'A flat flexible steel plate with a tiny turned burr that shaves gossamer-thin curls off tricky grain.' },
      { term: 'Sanding Block', meaning: 'A flat cork or wood pad wrapped in sandpaper to keep surfaces flat and edges crisp.' },
      { term: 'Garnet / Aluminium Oxide', meaning: 'Common natural and synthetic mineral abrasives bonded onto woodworking sandpaper.' },
      { term: 'Whiskering (Raising Grain)', meaning: 'Lightly wiping bare wood with water before final sanding so fuzz pops up and sands away permanently.' },
      { term: 'Cross-Grain Scratch', meaning: 'Visible rough tear lines left when sanding perpendicular to wood fibres.' },
    ],
    notes: [
      'Never skip more than 1–2 grit steps (e.g., 80 → 120 → 180 → 220); jumping straight from 80 to 220 leaves deep hidden grooves.',
    ],
    sections: [
      {
        heading: 'Progressive Grit Workflow',
        paragraphs: [
          'Start with 80–100 grit only to erase machine ripples or stubborn glue drops. Progress to 120, 180, and 220 grit strictly parallel to the grain direction, vacuuming dust between steps so coarse grit particles never scratch fine work.',
        ],
      },
      {
        heading: 'Using Sanding Blocks & Scrapers',
        paragraphs: [
          'Hand-sanding with bare fingertips hollows soft springwood rings while leaving hard ridges proud. Always wrap paper around a cork or hardwood block on flat panels.',
        ],
      },
    ],
    typesList: [
      { name: 'Coarse (60–80 grit)', description: 'Heavy shaping and stripping old thick varnish.' },
      { name: 'Medium (120–150 grit)', description: 'Smoothing rough mill marks and preparing joints.' },
      { name: 'Fine (180–240 grit)', description: 'Pre-finish bare wood smoothness.' },
      { name: 'Extra Fine (320–600 grit)', description: 'Light denibbing between cured varnish coats.' },
    ],
    characteristics: [
      'Aluminium oxide paper lasts longer than cheaper flint paper on tough hardwoods.',
    ],
    advantages: [
      'Removes pencil marks, minor dents, and dried haze cleanly before sealing.',
    ],
    disadvantages: [
      'Sanding across grain creates glaring dark lines the instant stain is applied.',
    ],
    table: {
      title: 'Sandpaper Grit Progression Guide',
      headers: ['Grit Range', 'Classification', 'Typical Workshop Task'],
      rows: [
        ['60 – 80', 'Coarse', 'Stripping old paint, levelling big mismatches'],
        ['120 – 150', 'Medium', 'Erasing saw/machine marks'],
        ['180 – 220', 'Fine', 'Final bare-wood prep before stain/oil'],
        ['320 – 400', 'Extra-Fine', 'Lightly smoothing between varnish coats'],
      ],
    },
    diagram: {
      title: 'Grain Direction Sanding Rule',
      ascii:
        '   Wood Grain:  ═══════════════════\n' +
        '   Correct:     ◄─────────────────► (Parallel to grain)\n' +
        '   Wrong:       ▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲ (Scratches show under stain)',
      description: 'Sand lengthwise along wood fibres to hide scratch lines naturally.',
    },
    workedExamples: [
      {
        problem: 'A student sanded an oak desk with 80 grit and jumped directly to 220 grit. Why did ugly streaks appear after staining?',
        steps: [
          '220 grit is too fine to remove deep 80-grit furrows.',
          'Dark stain pools heavily inside unremoved coarse scratches.',
          'Fix: sand back through 120 → 180 → 220 sequentially.',
        ],
        answer: 'Deep 80-grit scratches remained and trapped dark stain.',
      },
    ],
    keyPoints: [
      'Always sand along the grain direction on bare wood.',
      'Step smoothly through grits (80 → 120 → 180 → 220).',
      'Use flat sanding blocks to avoid dishing out soft grain rings.',
    ],
    topicSummary: 'Systematic grit progression, sanding blocks, and dust removal yield professional stain-ready timber.',
    practiceQuestions: [
      { question: 'Which grit number represents the finest abrasive paper?', options: ['60', '120', '180', '400'], answer: '400', explanation: 'Higher grit means smaller, finer particles.' },
      { question: 'What direction should you sand bare solid timber?', options: ['Circles only', 'Across the grain', 'Parallel along the grain', 'Diagonally'], answer: 'Parallel along the grain', explanation: 'Conceals micro-scratches naturally.' },
      { question: 'Why wrap sandpaper around a cork block on flat doors?', options: ['Saves paper', 'Keeps flat surfaces level and edges crisp', 'Adds colour', 'Reduces dust'], answer: 'Keeps flat surfaces level and edges crisp', explanation: 'Bare fingers create wavy troughs.' },
      { question: 'Which steel hand tool shaves tiny curls off tricky interlocked grain?', options: ['Cabinet scraper', 'Hacksaw', 'Mallet', 'Bradawl'], answer: 'Cabinet scraper', explanation: 'Burnished burr shears wood without tearing.' },
      { question: 'What occurs if you jump straight from 80 grit to 220 grit?', options: ['Mirror gloss', 'Deep coarse scratches stay visible under stain', 'Zero dust', 'Stronger glue'], answer: 'Deep coarse scratches stay visible under stain', explanation: 'Fine grit cannot erase deep grooves efficiently.' },
      { question: 'What is "raising the grain" before final bare-wood sanding?', options: ['Steaming logs', 'Dampening surface to lift fuzzy fibres so final sand cuts them clean', 'Painting white', 'Hammering dents'], answer: 'Dampening surface to lift fuzzy fibres so final sand cuts them clean', explanation: 'Stops water-based finishes turning rough later.' },
    ],
  },
  {
    id: 'sss-woodwork-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'Third Term',
    order: 19,
    title: 'Finishes: Varnish, Lacquer, Polish, Oil',
    summary: 'Comparing French polish (shellac), polyurethane varnish, cellulose lacquer, Danish/tung oil, and paste wax.',
    readMinutes: 13,
    introduction:
      'Every wooden product benefits from a tailored finish: antique musical cabinets glow under hand-rubbed French polish, school desks endure tough polyurethane varnish, and cutting boards need food-safe natural oil.',
    definitions: [
      { term: 'Polyurethane Varnish', meaning: 'A tough synthetic resin finish creating a scratch- and water-resistant clear skin.' },
      { term: 'French Polish (Shellac)', meaning: 'Natural lac-beetle resin dissolved in methylated spirits, applied with a rubber pad for warm gloss.' },
      { term: 'Cellulose Lacquer', meaning: 'A fast-drying sprayable industrial coating ideal for factory furniture lines.' },
      { term: 'Tung / Linseed Oil', meaning: 'Drying plant oils that soak deeply into wood pores and harden inside the surface.' },
      { term: 'Beeswax / Paste Wax', meaning: 'A soft buffing finish imparting smooth silky touch and light sheen.' },
      { term: 'VOC (Volatile Organic Compound)', meaning: 'Solvent vapours released into workshop air as solvent finishes evaporate.' },
    ],
    notes: [
      'Water-based polyurethane dries crystal-clear without yellowing light woods like Obeche and Pine.',
      'Spray lacquer requires explosion-proof extraction and organic-vapour respirators.',
    ],
    sections: [
      {
        heading: 'Penetrating vs. Film-Forming Finishes',
        paragraphs: [
          'Oils soak into wood and cure inside fibres, leaving a warm touchable surface that refreshes easily by rubbing on a fresh cloth coat. Film finishes (varnish, shellac, lacquer) build hard protective plastic-like skins on top of the timber.',
        ],
      },
      {
        heading: 'Applying French Polish',
        paragraphs: [
          'Traditional French polish uses a cotton-wool pad wrapped inside linen ("fad" or rubber) lubricated with drops of shellac and a trace of linseed oil, swept in smooth figure-of-eight motions to build breathtaking depth.',
        ],
      },
    ],
    typesList: [
      { name: 'Oil-Based Polyurethane', description: 'Amber warmth, high durability for tabletops and stairs.' },
      { name: 'Water-Based Acrylic Varnish', description: 'Fast drying, low odour, non-yellowing.' },
      { name: 'Shellac / French Polish', description: 'Repairable classic sheen for antique chests and instruments.' },
    ],
    characteristics: [
      'Varnishes come in matte, satin, semi-gloss, and high-gloss sheens.',
    ],
    advantages: [
      'Oils never peel or crack outdoors; easy wipe-on re-application.',
      'Polyurethane resists hot mugs, water rings, and household cleaners.',
    ],
    disadvantages: [
      'Shellac turns white if alcohol or hot boiling water sits directly on it.',
      'Damaged thick varnish requires sanding/stripping to repair invisibly.',
    ],
    table: {
      title: 'Wood Finishes Comparison',
      headers: ['Finish Type', 'Durability', 'Dry Time', 'Best Application'],
      rows: [
        ['Polyurethane Varnish', 'Very High', '4–12 hrs/coat', 'Dining tables, school desks, doors'],
        ['French Polish (Shellac)', 'Low–Moderate', '15–30 mins', 'Antiques, guitars, decorative chests'],
        ['Cellulose Lacquer', 'High', '10–20 mins', 'Sprayed factory cabinets'],
        ['Natural Oil (Tung/Danish)', 'Moderate (easy fix)', '6–24 hrs', 'Carvings, handles, chopping boards'],
      ],
    },
    diagram: {
      title: 'Finish Protection vs. Natural Feel Spectrum',
      ascii:
        '  [Wax] ──► [Tung Oil] ──► [Shellac] ──► [Lacquer] ──► [Polyurethane]\n' +
        '  ◄── Most Natural Wood Feel          Highest Scratch/Water Barrier ──►',
      description: 'Trade-off between tactile wood feel and rigid surface film protection.',
    },
    workedExamples: [
      {
        problem: 'Choose the best finish for (a) a wooden salad bowl and (b) an exterior front door exposed to tropical rain.',
        steps: [
          '(a) Food contact requires non-toxic penetrating food-safe mineral/tung oil.',
          '(b) Tropical sun & rain need flexible UV-stabilized marine spar varnish.',
        ],
        answer: '(a) Food-safe oil; (b) Exterior marine spar varnish.',
      },
    ],
    keyPoints: [
      'Oil finishes penetrate and refresh easily; film varnishes maximize water/scratch protection.',
      'French polish dissolves in methylated spirits and dislikes spilled alcohol.',
      'Provide strong cross-ventilation when spraying lacquers or solvent varnishes.',
    ],
    topicSummary: 'Matching varnish, lacquer, shellac, or oil to end use guarantees beauty, durability, and easy maintenance.',
    practiceQuestions: [
      { question: 'Which solvent dissolves traditional shellac flakes for French polish?', options: ['Water', 'Methylated spirits (alcohol)', 'Petrol', 'Cooking oil'], answer: 'Methylated spirits (alcohol)', explanation: 'Shellac resin melts readily in alcohol.' },
      { question: 'Which finish is damaged into white rings by spilled alcohol?', options: ['Polyurethane', 'Shellac / French polish', 'Raw linseed oil', 'Epoxy'], answer: 'Shellac / French polish', explanation: 'Alcohol re-softens cured shellac.' },
      { question: 'Which clear finish stays completely non-yellowing over pale woods?', options: ['Amber oil varnish', 'Water-based acrylic varnish', 'Dark creosote', 'Raw linseed oil'], answer: 'Water-based acrylic varnish', explanation: 'Acrylic resins dry crystal clear.' },
      { question: 'Which finish leaves the most repairable natural wood feel on tool handles?', options: ['Thick epoxy', 'Linseed or tung oil', 'Spray gloss enamel', 'Tar'], answer: 'Linseed or tung oil', explanation: 'Wipe-on oil refreshes cleanly without stripping.' },
      { question: 'Cellulose lacquer is typically applied using:', options: ['Trowel', 'HVLP spray gun with extraction', 'Paint roller', 'Sponge mop'], answer: 'HVLP spray gun with extraction', explanation: 'Flashes off far too fast for slow brushing.' },
      { question: 'What does VOC stand for regarding solvent wood finishes?', options: ['Very Old Cedar', 'Volatile Organic Compound', 'Varnish Oil Cure', 'Vertical Oak Cut'], answer: 'Volatile Organic Compound', explanation: 'Evaporating solvents requiring ventilation.' },
    ],
  },
  {
    id: 'sss-woodwork-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'Third Term',
    order: 20,
    title: 'Furniture Design & Cutting Lists',
    summary: 'Ergonomic furniture sizes, working drawings, orthographic views, allowance for saw/plane waste, and compiling cutting lists.',
    readMinutes: 13,
    introduction:
      'Every profitable woodshop starts on paper. Creating scaled working drawings and an accurate cutting list prevents running short of hardwood halfway through a build and eliminates expensive wasted offcuts.',
    definitions: [
      { term: 'Cutting List', meaning: 'A structured schedule detailing exact quantity, rough/finished length, width, thickness, and timber species of every part.' },
      { term: 'Ergonomics', meaning: 'Designing furniture dimensions (seat height, desk depth) to fit comfortable human posture.' },
      { term: 'Working Drawing', meaning: 'Scaled front, end, and plan orthographic views showing all dimensions and joint details.' },
      { term: 'Allowance (Over-size)', meaning: 'Extra length/width/thickness added to rough-cut parts to allow planing and trimming to exact finished size.' },
      { term: 'Nominal vs Finished Size', meaning: 'Rough sawn board size before dressing (PAR) vs exact final thickness after planing.' },
      { term: 'Nesting', meaning: 'Arranging all required shapes tightly on a sheet or plank to minimize waste offcuts.' },
    ],
    notes: [
      'Typical standard allowances: +15 mm on length, +5 mm on width, +3 mm on thickness before final dressing.',
    ],
    sections: [
      {
        heading: 'Standard Ergonomic Furniture Heights',
        paragraphs: [
          'Comfortable adult chair seats sit ~450 mm high, dining tables ~750 mm high, kitchen counters ~900 mm high, and standard interior doors measure ~2,050 mm × 820 mm.',
        ],
      },
      {
        heading: 'Reading & Building a Cutting List',
        paragraphs: [
          'List parts systematically from largest to smallest (legs, rails, tops, shelves). Record grain direction explicitly along the length column so boards never warp across short widths.',
        ],
      },
    ],
    typesList: [
      { name: 'Finished Size Schedule', description: 'Exact dimensions after planing and assembly.' },
      { name: 'Rough Cut / Buying List', description: 'Totals with machining allowances plus 10–15% waste factor.' },
    ],
    characteristics: [
      'Links drawing office directly to workshop saw benches smoothly.',
    ],
    advantages: [
      'Prevents costly timber shortages and enables fast, accurate customer quotations.',
    ],
    disadvantages: [
      'A single typo in quantity or units multiplies across entire furniture batches.',
    ],
    table: {
      title: 'Sample Cutting List: Small Workshop Stool',
      headers: ['Part Name', 'Qty', 'Finished L (mm)', 'W (mm)', 'T (mm)', 'Timber'],
      rows: [
        ['Legs', '4', '430', '40', '40', 'Iroko'],
        ['Top Rails', '4', '280', '60', '20', 'Iroko'],
        ['Lower Stretchers', '4', '280', '35', '20', 'Iroko'],
        ['Seat Top', '1', '340', '340', '25', 'Mahogany'],
      ],
    },
    diagram: {
      title: 'Orthographic Furniture Layout Views',
      ascii:
        '       ┌─────────┐ Plan (Top View)\n' +
        '       └─────────┘\n' +
        '       ┌─────────┐       ┌─────┐\n' +
        '       │  Front  │       │ End │\n' +
        '       │  │   │  │       │ │ │ │\n' +
        '       └──┴───┴──┘       └─┴─┴─┘',
      description: 'First-angle orthographic views present complete hidden and visible joinery dimensions.',
    },
    workedExamples: [
      {
        problem: 'Using the stool cutting list above, calculate total finished length of Iroko needed for the 4 legs if adding 20 mm trimming allowance to each leg.',
        steps: [
          'Each rough leg = 430 mm + 20 mm = 450 mm.',
          '4 legs = 4 × 450 mm = 1,800 mm (1.8 m).',
        ],
        answer: '1.80 m of 40 × 40 mm Iroko.',
      },
    ],
    keyPoints: [
      'Add machining allowances before ordering rough-sawn timber.',
      'Ergonomic standards keep chairs (~450 mm) and tables (~750 mm) comfortable.',
      'Always double-check total part counts and grain directions on cutting lists.',
    ],
    topicSummary: 'Ergonomic drawings and accurate cutting lists eliminate waste, shortages, and guesswork before cutting.',
    practiceQuestions: [
      { question: 'Standard comfortable height for a dining table top is roughly:', options: ['450 mm', '600 mm', '750 mm', '1,200 mm'], answer: '750 mm', explanation: 'Pairs naturally with 450 mm seat height.' },
      { question: 'Why add ~15 mm length allowance to rough-cut parts?', options: ['For paint', 'To allow end-squaring and clean trimming after planing', 'To increase weight', 'For nails'], answer: 'To allow end-squaring and clean trimming after planing', explanation: 'Removes checks and rough sawmill ends.' },
      { question: 'What is "nesting" in sheet layout?', options: ['Drying wood', 'Tightly arranging shapes on a sheet to cut waste', 'Drilling hinges', 'Staining veneer'], answer: 'Tightly arranging shapes on a sheet to cut waste', explanation: 'Maximizes yield per sheet.' },
      { question: 'What does ergonomics consider during furniture design?', options: ['Timber price alone', 'Human body dimensions, posture, and comfort', 'Glue colour', 'Workshop size'], answer: 'Human body dimensions, posture, and comfort', explanation: 'Fits finished furniture comfortably to users.' },
      { question: '5 rails each need 400 mm finished plus 20 mm allowance. Total length needed?', options: ['2.0 m', '2.1 m', '2.5 m', '1.8 m'], answer: '2.1 m', explanation: '5 × 420 mm = 2,100 mm = 2.1 m.' },
      { question: 'Which column prevents accidentally running wood grain sideways?', options: ['Cost', 'Length along grain orientation', 'Screw size', 'Varnish brand'], answer: 'Length along grain orientation', explanation: 'Strength always aligns along length.' },
    ],
  },
  {
    id: 'sss-woodwork-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'Third Term',
    order: 21,
    title: 'Simple Cabinet & Stool Construction',
    summary: 'Assembling frame stools, box carcases, recessed back panels, face frames, and sliding/hinged doors cleanly.',
    readMinutes: 13,
    introduction:
      'Cabinets and stools represent the two primary construction families of woodworking: frame-and-rail leg frames (stools, tables, chairs) and flat panel box carcases (wardrobes, bookshelves, kitchen units).',
    definitions: [
      { term: 'Carcase (Carcass)', meaning: 'The rigid outer structural box (top, bottom, sides, back) of a cabinet.' },
      { term: 'Rail', meaning: 'A horizontal framing piece running between vertical legs or stiles.' },
      { term: 'Stile', meaning: 'A vertical framing member forming the outer edges of a cabinet face frame or panel door.' },
      { term: 'Shelf Pin', meaning: 'A removable metal peg seating into evenly spaced 5 mm holes for adjustable shelving.' },
      { term: 'Plinth (Toe Kick)', meaning: 'A recessed base frame lifting cabinets clear of damp mopped floors.' },
      { term: 'Apron', meaning: 'The horizontal rail band directly beneath a stool seat or tabletop connecting all four legs.' },
    ],
    notes: [
      'A thin 6 mm plywood back screwed into rear rebates stops a tall cabinet box from racking sideways completely.',
    ],
    sections: [
      {
        heading: 'Building a Mortised Workshop Stool',
        paragraphs: [
          'Dry-fit opposite leg-and-rail H-frames first, then join both H-frames using front and rear aprons. Attach the solid seat using elongated wooden buttons or slotted brackets—never tight glue across cross-grain—so seasonal wood expansion never splits the seat.',
        ],
      },
      {
        heading: 'Building Rigid Box Carcases',
        paragraphs: [
          'Join sides, top, and base using housing joints, dowels, or biscuits. Cut a 6 mm rebate along rear edges to capture a square back panel that locks the entire cabinet true.',
        ],
      },
    ],
    typesList: [
      { name: 'Frame-and-Rail (Stool/Table)', description: 'Strong mortised legs joined by aprons and stretchers.' },
      { name: 'Panel Carcase (Cabinet)', description: 'Sheet-good box stabilized by a rebated back panel.' },
    ],
    characteristics: [
      'Buttons/figure-eight fasteners allow tabletop wood to expand freely across grain.',
    ],
    advantages: [
      'Modular carcases simplify large kitchen installations.',
    ],
    disadvantages: [
      'Rigidly gluing solid tabletops across cross-grain aprons guarantees splitting cracks.',
    ],
    table: {
      title: 'Frame vs. Carcase Construction',
      headers: ['Feature', 'Leg-and-Rail Frame', 'Box Carcase'],
      rows: [
        ['Main Materials', 'Solid hardwood rails & legs', 'Plywood, MDF, blockboard panels'],
        ['Key Joint', 'Mortise & tenon', 'Housing, dowel, cam-lock'],
        ['Squareness Lock', 'Stretchers & corner braces', 'Rebated 6 mm back panel'],
        ['Examples', 'Stools, dining tables, chairs', 'Wardrobes, desks, kitchen cabinets'],
      ],
    },
    diagram: {
      title: 'Wooden Button Fastener for Solid Tabletop',
      ascii:
        '   ═══════════ Solid Tabletop (Expands ◄──►) ═══════════\n' +
        '            ┌───────┐\n' +
        '     [Screw]│Button │──► slides inside ◄── Groove in Apron',
      description: 'Wooden buttons hold tops tightly downward while letting cross-grain expand freely.',
    },
    workedExamples: [
      {
        problem: 'A cabinet carcass is 800 mm tall, 600 mm wide, and constructed from 18 mm plywood sides. If shelves sit inside 6 mm deep housings on each side, calculate shelf cut length.',
        steps: [
          'Internal clear span = 600 − (2 × 18) = 564 mm.',
          'Add both housing depths = 564 + (2 × 6) = 576 mm.',
        ],
        answer: '576 mm shelf length.',
      },
    ],
    keyPoints: [
      'Attach solid wood tops with buttons or slotted clips to accommodate seasonal expansion.',
      'Assemble stools as two H-frames before linking with remaining rails.',
      'A rebated back panel prevents tall cabinets from racking sideways.',
    ],
    topicSummary: 'Sound frame and carcase construction techniques create strong, square, long-lasting stools and cabinets.',
    practiceQuestions: [
      { question: 'Why fasten solid wooden stool tops with buttons rather than rigid glue across rails?', options: ['Cheaper', 'Allows cross-grain expansion without splitting', 'Brighter finish', 'Prevents dust'], answer: 'Allows cross-grain expansion without splitting', explanation: 'Wood expands seasonally across its width.' },
      { question: 'What vertical frame members flank a cabinet door?', options: ['Rails', 'Stiles', 'Aprons', 'Plinths'], answer: 'Stiles', explanation: 'Stiles run vertically; rails run horizontally.' },
      { question: 'Which component keeps a tall cabinet box dead square?', options: ['Knob', '6 mm rebated back panel', 'Keyhole', 'Drawer slide'], answer: '6 mm rebated back panel', explanation: 'Acts as a rigid shear diaphragm.' },
      { question: 'What is a toe kick (plinth)?', options: ['Door catch', 'Recessed base raising cabinets above damp floors', 'Top moulding', 'Table apron'], answer: 'Recessed base raising cabinets above damp floors', explanation: 'Protects cabinet sides from mopping water.' },
      { question: 'Outer cabinet width is 500 mm with 18 mm sides. Clear inner width?', options: ['482 mm', '464 mm', '470 mm', '536 mm'], answer: '464 mm', explanation: '500 − 36 = 464 mm.' },
      { question: 'Which joint assembly stages stool legs neatly first?', options: ['One leg at a time', 'Two flat H-frames joined next by connecting rails', 'Top glued first', 'Random clamping'], answer: 'Two flat H-frames joined next by connecting rails', explanation: 'Two flat clamps simplify keeping shoulders square.' },
    ],
  },
  {
    id: 'sss-woodwork-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'Third Term',
    order: 22,
    title: 'Repairing Cracks, Scratches & Hinges',
    summary: 'Steaming dents, patching cracks with dutchmen and colour-matched filler, tightening stripped screw holes, and re-hanging doors.',
    readMinutes: 11,
    introduction:
      'Skilled furniture restoration keeps valuable timber pieces serving decades instead of ending up on scrap heaps. Simple workshop repairs restore loose chairs, scratched dining tables, and sagging wardrobe doors invisibly.',
    definitions: [
      { term: 'Stripped Screw Hole', meaning: 'An enlarged wooden hole where threads no longer grip, repaired by gluing hardwood dowels or toothpicks.' },
      { term: 'Dutchman Patch', meaning: 'A precisely shaped grain-matched wood inlay glued into a damaged knot or chip area.' },
      { term: 'Wax Filler Stick', meaning: 'Tinted hard wax melted gently into minor nail holes or scratches after finishing.' },
      { term: 'Steaming Dents', meaning: 'Placing a damp cloth and hot iron over compressed wood dents to swell fibres back flush.' },
      { term: 'Grain-Matched Plug', meaning: 'A tapered wooden plug cut across a matching offcut hiding recessed screw heads invisibly.' },
    ],
    notes: [
      'Always scrape out old brittle glue thoroughly before re-gluing loose chair mortises—fresh PVA sticks poorly to cured old glue.',
    ],
    sections: [
      {
        heading: 'Structural Repairs & Loose Hinges',
        paragraphs: [
          'Sagging doors almost always stem from stripped hinge screw holes. Drill out the torn wall cleanly, glue in a tight hardwood dowel flush with the face, let cure, and re-drill fresh pilot holes for original hinge positions.',
        ],
      },
      {
        heading: 'Invisible Cosmetic Fixes',
        paragraphs: [
          'Shallow compression dents (where fibres are bruised, not severed) pop back up when steamed with a damp towel and warm iron. For fine finish scratches, blend matching hard wax sticks or wipe-on touch-up markers.',
        ],
      },
    ],
    typesList: [
      { name: 'Hardwood Dowel Plugging', description: 'Permanent structural fix for stripped hinge screws.' },
      { name: 'Steam-Iron Dent Raising', description: 'Swelling crushed fibres back flush without heavy sanding.' },
      { name: 'Sawdust + PVA Paste', description: 'Emergency matching filler for minor non-stained gaps.' },
    ],
    characteristics: [
      'Preserves antique patina while restoring rock-solid function.',
    ],
    advantages: [
      'Far cheaper than replacing entire doors or dining sets.',
    ],
    disadvantages: [
      'Poorly matched fillers stand out sharply under clear varnish.',
    ],
    table: {
      title: 'Common Furniture Repairs Quick Guide',
      headers: ['Damage Type', 'Repair Method', 'Expected Outcome'],
      rows: [
        ['Stripped hinge hole', 'Glue hardwood dowel & re-drill', 'Stronger grip than original wood'],
        ['Bruised compression dent', 'Damp rag + hot iron steam', 'Fibres swell almost completely flat'],
        ['Deep edge chip', 'Grain-matched Dutchman inlay', 'Nearly invisible permanent fix'],
        ['Wobbly chair leg', 'Disassemble, scrape old glue, re-glue', 'Solid rigid frame restored'],
      ],
    },
    diagram: {
      title: 'Stripped Hinge Screw Repair Sequence',
      ascii:
        '  [Loose Hole] ──► [Drill Clean 8 mm] ──► [Glue Hardwood Dowel] ──► [Flush Trim & Pilot Drill]',
      description: 'Restoring stripped threads with solid cross-free dowel stock.',
    },
    workedExamples: [
      {
        problem: 'A dining chair has a wobbly tenon joint containing crusty old animal glue. Why must you chisel off old glue before applying fresh PVA?',
        steps: [
          'Wood glue bonds by penetrating bare clean wood pores.',
          'Layering fresh PVA over dead crusty glue produces a brittle weak film that snaps again quickly.',
        ],
        answer: 'Fresh PVA must grip clean bare timber fibres, not old cured glue.',
      },
    ],
    keyPoints: [
      'Plug stripped hinge holes with glued hardwood dowels before re-drilling.',
      'Steam shallow compression dents up with a damp cloth and hot iron.',
      'Remove old cured glue cleanly before re-gluing loose joints.',
    ],
    topicSummary: 'Targeted furniture restoration fixes loose joints, stripped hinges, dents, and scratches cost-effectively.',
    practiceQuestions: [
      { question: 'Best permanent fix for a stripped wooden hinge screw hole?', options: ['Paper tissue', 'Glued hardwood dowel re-drilled cleanly', 'Chalk dust', 'Tape'], answer: 'Glued hardwood dowel re-drilled cleanly', explanation: 'Provides solid fresh wood grain for threads.' },
      { question: 'How are shallow crushed dents raised on bare timber?', options: ['Soaking in oil', 'Damp cloth with warm household iron', 'Freezing', 'Hitting with mallet'], answer: 'Damp cloth with warm household iron', explanation: 'Steam expands compressed cellulose cells.' },
      { question: 'What is a Dutchman patch?', options: ['Metal hinge', 'Grain-matched wooden inlay patching damage', 'Paper tag', 'Sandpaper'], answer: 'Grain-matched wooden inlay patching damage', explanation: 'Blends damaged zones invisibly.' },
      { question: 'Why scrape old dried glue from a loose chair tenon?', options: ['Saves time', 'New glue needs bare wood pores to achieve full bond', 'Makes wood wet', 'Adds weight'], answer: 'New glue needs bare wood pores to achieve full bond', explanation: 'Glue sticks poorly to dead glue films.' },
      { question: 'What fills minor nail holes cleanly on already varnished wood?', options: ['Coloured hard wax stick', 'Cement mortar', 'Grease', 'Clay'], answer: 'Coloured hard wax stick', explanation: 'Matches tone without sanding topcoats.' },
      { question: 'Fine dust mixed with PVA works best for:', options: ['Large structural cracks', 'Minor tight non-stained gaps', 'Metal repairs', 'Outdoor roofs'], answer: 'Minor tight non-stained gaps', explanation: 'Shrunk paste cannot carry loads and resists stain.' },
    ],
  },
  {
    id: 'sss-woodwork-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'Third Term',
    order: 23,
    title: 'Workshop Maintenance & Blade Care',
    summary: 'Honing chisels and plane irons on diamond/oil stones, sharpening handsaws, rust prevention, machine lubrication, and belt tensioning.',
    readMinutes: 12,
    introduction:
      'Sharp tools are safe, accurate tools. Dull saw teeth burn wood and cause kickback; blunt chisels crush wood fibres and slip. A few minutes of daily tool maintenance protects thousands of naira in workshop investments.',
    definitions: [
      { term: 'Honing', meaning: 'Refining a sharpened cutting edge on a fine oilstone, waterstone, or diamond plate to achieve razor polish.' },
      { term: 'Micro-Bevel', meaning: 'A tiny 30° secondary bevel honed onto a 25° primary bevel to speed sharpening and strengthen the tip.' },
      { term: 'Burr (Wire Edge)', meaning: 'A microscopic rolled ribbon of steel confirming grinding reached the very tip of a blade.' },
      { term: 'Stropping', meaning: 'Pulling a blade backward across a leather strip loaded with polishing compound for mirror keenness.' },
      { term: 'Pitch / Resin Cleaner', meaning: 'Solvent wiping sticky tree sap off circular saw teeth so blades cut cool without burning.' },
      { term: 'Saw Filing', meaning: 'Restoring uniform sharp tooth angles using a slim triangular taper file.' },
    ],
    notes: [
      'Wipe cast-iron machine tables lightly with paste wax (silicone-free) to prevent tropical rust and let timber glide effortlessly.',
    ],
    sections: [
      {
        heading: 'Sharpening Chisels & Plane Blades',
        paragraphs: [
          'Flatten the blade back dead mirror-smooth first. Grind a primary 25° bevel if nicked, then hone a crisp 30° micro-bevel on medium (1,000) and fine (4,000–8,000) stones until a uniform burr forms. Flip flat and remove the burr cleanly.',
        ],
      },
      {
        heading: 'Preventing Machine Rust & Saw Burn',
        paragraphs: [
          'Humid Nigerian coastal air rusts exposed cast-iron tops quickly. Clean resin from blades with citrus or kerosene solvent, wipe dust off lead screws, and apply dry paste wax—never heavy wet motor oil that traps sawdust into gum.',
        ],
      },
    ],
    typesList: [
      { name: 'Oilstone / Diamond Plate', description: 'Durable flat sharpening surfaces keeping bevels straight.' },
      { name: 'Leather Strop', description: 'Final polishing step yielding hair-shaving sharpness.' },
      { name: 'Silicone-Free Paste Wax', description: 'Rust shield and slick glide coating for saw beds.' },
    ],
    characteristics: [
      'Cool blade operation stops dark burn marks on dense hardwoods.',
    ],
    advantages: [
      'Cuts cleanly with half the physical force and dramatically improves safety.',
    ],
    disadvantages: [
      'Neglected dull tools force operators to push harder, causing slips and kickback.',
    ],
    table: {
      title: 'Woodshop Maintenance Schedule',
      headers: ['Interval', 'Maintenance Task', 'Benefit'],
      rows: [
        ['Daily', 'Empty sawdust & wipe bare iron tops', 'Stops rust and fire buildup'],
        ['Weekly', 'Clean resin off saw/router teeth', 'Stops burning and overheating'],
        ['As needed', 'Hone chisels & plane irons', 'Crisp safe cuts'],
        ['Monthly', 'Check drive belts, guards, power cords', 'Prevents sudden breakdowns'],
      ],
    },
    diagram: {
      title: 'Primary Bevel vs. Micro-Bevel Geometry',
      ascii:
        '   Blade Back ──────────────────────────╮\n' +
        '                                       ╱│ ◄── 30° Micro-bevel tip\n' +
        '   25° Primary Bevel ─────────────────╱ │',
      description: 'Honing only the tiny 30° tip restores sharpness in seconds.',
    },
    workedExamples: [
      {
        problem: 'A circular saw leaves black scorch marks along Iroko cuts. Give two immediate checks.',
        steps: [
          '1. Inspect teeth for baked resin/pitch buildup and clean thoroughly.',
          '2. Inspect tooth sharpness and check fence alignment parallel to blade.',
        ],
        answer: 'Baked resin buildup, dull teeth, or misaligned rip fence.',
      },
    ],
    keyPoints: [
      'Sharp edges cut cleanly with minimal force and fewer injuries.',
      'Use a 25° primary bevel with a quick 30° micro-bevel.',
      'Protect cast-iron tops using silicone-free paste wax.',
    ],
    topicSummary: 'Consistent blade honing, resin cleaning, and rust protection keep workshops accurate, safe, and economical.',
    practiceQuestions: [
      { question: 'What microscopic sign proves honing reached the cutting edge tip?', options: ['Rust spot', 'Uniform burr (wire edge)', 'Paint flake', 'Blue smoke'], answer: 'Uniform burr (wire edge)', explanation: 'Removes once flipped flat on fine stone.' },
      { question: 'Why coat cast-iron saw tables with silicone-free paste wax?', options: ['Adds rust', 'Prevents rust and lets boards slide without harming varnish', 'Glues boards', 'Colours wood'], answer: 'Prevents rust and lets boards slide without harming varnish', explanation: 'Silicone ruins future wood finishes (fisheye defects).' },
      { question: 'What causes dark scorch marks on freshly sawn hardwood edges?', options: ['Dry wood', 'Pitch buildup, dull blade, or pinched fence', 'Sharp teeth', 'Clean wax'], answer: 'Pitch buildup, dull blade, or pinched fence', explanation: 'Friction overheats wood fibres.' },
      { question: 'Which final tool polishes a razor bevel using compound on leather?', options: ['File', 'Leather strop', 'Grinder', 'Mallet'], answer: 'Leather strop', explanation: 'Refines microscopic edge teeth cleanly.' },
      { question: 'Which file shapes traditional handsaw teeth?', options: ['Round rat-tail', 'Triangular taper file', 'Flat rasp', 'Chisel'], answer: 'Triangular taper file', explanation: 'Matches V-shaped saw gullets.' },
      { question: 'Why avoid heavy wet grease on woodworking lead screws?', options: ['Too shiny', 'Traps sawdust turning into hard abrasive gum', 'Freezes wood', 'Rusts steel'], answer: 'Traps sawdust turning into hard abrasive gum', explanation: 'Use dry PTFE or light wax instead.' },
    ],
  },
  {
    id: 'sss-woodwork-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'Third Term',
    order: 24,
    title: 'Pricing & Running a Woodshop',
    summary: 'Material costing, labour estimation, overhead allocation, profit markup, customer quotes, and small carpentry business ethics.',
    readMinutes: 12,
    introduction:
      'Master craftsmanship alone does not pay rent. Running a sustainable carpentry or furniture business requires accurate quotations covering timber, hardware, consumables, labour hours, electricity, workshop overhead, and fair profit.',
    definitions: [
      { term: 'Direct Materials', meaning: 'All timber, plywood, glue, screws, hinges, and varnish directly entering a finished order.' },
      { term: 'Waste Allowance', meaning: 'Extra percentage (10–20%) added to timber cost covering saw kerfs, knots, and trimming offcuts.' },
      { term: 'Overhead', meaning: 'Ongoing shop running expenses: rent, generator fuel, power bills, blade sharpening, and tool replacement.' },
      { term: 'Deposit / Retainer', meaning: 'Upfront partial payment (often 50–60%) funding material purchases before construction begins.' },
      { term: 'Profit Margin', meaning: 'Surplus earned above all direct and overhead costs to sustain and grow the business.' },
      { term: 'Quotation', meaning: 'A formal written price estimate stating specifications, timeline, payment terms, and validity period.' },
    ],
    notes: [
      'Record exact hours and timber invoices for every completed job to sharpen future quotes.',
    ],
    sections: [
      {
        heading: 'Building an Honest Furniture Quotation',
        paragraphs: [
          'Total Job Cost = Direct Materials (incl. waste) + Direct Labour (Hours × Hourly Rate) + Overhead Share. Add target profit margin (e.g., 20–35%) to calculate the final client selling price.',
        ],
      },
      {
        heading: 'Client Trust & Repeat Business',
        paragraphs: [
          'Confirm drawings, exact timber species, stain colour, and delivery dates in writing before cutting wood. Honesty on materials—never substituting hidden chipboard where solid Iroko was promised—earns lifelong referrals.',
        ],
      },
    ],
    typesList: [
      { name: 'Custom Joinery Shop', description: 'Bespoke kitchens, staircases, and wardrobes.' },
      { name: 'Batch Production Workshop', description: 'Standardized school desks, pallets, and doors.' },
    ],
    characteristics: [
      'Disciplined bookkeeping separates business cash from personal spending.',
    ],
    advantages: [
      'Strong entrepreneurship opportunities across housing, offices, and interior design in Nigeria.',
    ],
    disadvantages: [
      'Fluctuating timber prices require quoting short validity windows (e.g., 14 days).',
    ],
    table: {
      title: 'Sample Quotation Breakdown (Executive Desk)',
      headers: ['Cost Component', 'Calculation Basis', 'Amount (₦)'],
      rows: [
        ['Timber & Plywood (+15% waste)', 'Direct purchase invoices', '115,000'],
        ['Hardware & Finish', 'Slides, handles, glue, varnish', '25,000'],
        ['Labour (20 hrs @ ₦2,000)', 'Bench & finishing hours', '40,000'],
        ['Shop Overhead (15% of subtotal)', 'Rent, power, blades', '27,000'],
        ['Subtotal Cost', 'Sum of above', '207,000'],
      ],
    },
    diagram: {
      title: 'Woodshop Pricing Pipeline',
      ascii:
        '  [Materials + Waste] + [Labour] + [Overhead] = [Base Cost]\n' +
        '                                                     │\n' +
        '                       [Client Price] ◄── (+ Profit Margin %)',
      description: 'Structured pricing protects workshop profitability on every job.',
    },
    workedExamples: [
      {
        problem: 'Using the desk subtotal cost of ₦207,000 above, calculate the selling price if the woodshop adds a 25% markup for profit.',
        steps: [
          'Profit markup = 0.25 × ₦207,000 = ₦51,750.',
          'Selling Price = ₦207,000 + ₦51,750 = ₦258,750.',
        ],
        answer: '₦258,750.',
      },
    ],
    keyPoints: [
      'Always add 10–20% waste allowance on timber purchases.',
      'Include overhead expenses (rent, power, blades) alongside materials and labour.',
      'Collect written sign-off and material deposit before beginning custom builds.',
    ],
    topicSummary: 'Transparent costing, written quotes, and ethical honesty turn skilled carpentry into a thriving business.',
    practiceQuestions: [
      { question: 'Why add a 10–20% waste allowance to raw timber estimates?', options: ['For extra paint', 'Covers knots, trimming offcuts, and saw kerf', 'Pays rent', 'Boosts speed'], answer: 'Covers knots, trimming offcuts, and saw kerf', explanation: 'Raw boards always contain trimmed waste.' },
      { question: 'Rent, electricity, and blade sharpening belong under which category?', options: ['Direct materials', 'Overhead costs', 'Profit', 'Deposit'], answer: 'Overhead costs', explanation: 'Ongoing expenses shared across all orders.' },
      { question: 'If total job cost is ₦80,000 and markup is 25%, what is the quote price?', options: ['₦90,000', '₦100,000', '₦105,000', '₦120,000'], answer: '₦100,000', explanation: '80,000 × 1.25 = ₦100,000.' },
      { question: 'Why collect an upfront deposit before cutting custom wardrobes?', options: ['Tradition', 'Funds materials and secures buyer commitment', 'Lowers wood density', 'Replaces contract'], answer: 'Funds materials and secures buyer commitment', explanation: 'Custom sizes cannot be resold easily if cancelled.' },
      { question: 'Why give quotations a short validity window (e.g., 14 days)?', options: ['Saves ink', 'Timber and hardware market prices fluctuate', 'Looks strict', 'Hides details'], answer: 'Timber and hardware market prices fluctuate', explanation: 'Protects quotes against sudden supplier spikes.' },
      { question: 'Which ethical practice builds lifelong woodworking referrals?', options: ['Hiding cheap chipboard inside solid quotes', 'Delivering exact promised timber, quality, and deadlines', 'Rushing wet varnish', 'Ignoring warranties'], answer: 'Delivering exact promised timber, quality, and deadlines', explanation: 'Trust drives repeat residential and commercial work.' },
    ],
  },
];
