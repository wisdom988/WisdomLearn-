import type {ExtraSubjectTopic} from '../../types';

export const PRINTING_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-printing-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'Second Term',
    order: 9,
    title: 'Paper Sizes & Layout',
    summary: 'Gripper margins on press sheets, work-and-turn imposition, matching sheet sizes (RA/SRA oversized stock), and clean bleeds on A-series layouts.',
    readMinutes: 11,
    introduction:
      'Press grippers need roughly 10–15 mm along one leading edge just to pull sheets through spinning rollers—you CANNOT print there! Knowing oversized SRA paper stocks lets bleed-edge A4 posters finish true full 210 × 297 mm.',
    definitions: [
      { term: 'SRA / RA Paper Sizes', meaning: 'Slightly oversized ISO press sheets (e.g., SRA3 = 320 × 450 mm) holding bleed, crop marks, and colour bars around A3/A4 jobs!' },
      { term: 'Gripper Margin', meaning: 'Unprintable ~10–15 mm strip along the sheet lead edge grabbed by mechanical press fingers.' },
      { term: 'Crop / Trim Marks', meaning: 'Fine hairline corner ticks telling the guillotine operator precisely where to slice.' },
      { term: 'Colour Control Bar', meaning: 'Tiny row of CMYK/solid patches printed off the trim edge so pressmen verify uniform ink density.' },
      { term: 'Work-and-Turn Imposition', meaning: 'Printing front AND back of a flyer side-by-side on one side, then flipping sideways using the SAME plate!' },
      { term: 'Gutter (Layout Step)', meaning: 'Narrow margin between tiled cards ("2-up", "4-up") giving blades room to slice cleanly.' },
    ],
    formulas: [
      { label: 'Why SRA Beats Plain A-Size on Press', expression: 'A3 = 297 × 420 mm  |  SRA3 = 320 × 450 mm (+23 mm × +30 mm margin!)', notes: 'That tiny extra border carries full 3 mm bleeds, crop marks, AND gripper fingers cleanly!' },
    ],
    notes: [
      'Always keep critical phone numbers, logos, and text at least 5–8 mm INSIDE the trim line ("safe zone") so no knife ever clips letters!',
    ],
    sections: [
      {
        heading: 'Nesting ("N-Up") Business Cards Economically',
        paragraphs: [
          'Standard Nigerian business cards measure ~85 × 55 mm (or 90 × 50 mm). Tiling 20–24 cards tightly ("24-up") across one SRA3 press sheet slashes both press clicks and card waste dramatically!',
        ],
      },
      {
        heading: 'Safe Zone vs. Trim vs. Bleed',
        paragraphs: [
          'Visualize three nested boxes on every design file: Outer **Bleed** (+3 mm ink run-off), Middle **Trim** (exact final cut edge), Inner **Safe Margin** (−5 mm minimum breathing space protecting headlines and contacts).',
        ],
      },
    ],
    typesList: [
      { name: 'Bleed Box (+3 mm)', description: 'Background photos/colours run all the way out.' },
      { name: 'Trim Box (Final Size)', description: 'Target finished dimension (e.g., A4 = 210 × 297).' },
      { name: 'Safe Zone (−5 to 8 mm)', description: 'All critical text, logos, QR codes stay strictly inside.' },
    ],
    characteristics: [
      'Work-and-turn saves HALF the cost of printing plates on short double-sided jobs!',
      'Always check grain direction across gang-run book covers.',
    ],
    advantages: [
      'SRA stock guarantees true full-bleed final A-sizes with zero shrunk borders.',
    ],
    disadvantages: [
      'Printing A4 bleed artwork straight onto bare A4 sheets shrinks the finished page noticeably!',
    ],
    table: {
      title: 'Oversized Press Stock vs. Finished A-Size',
      headers: ['Finished Size', 'Dimensions (mm)', 'Oversized SRA Sheet'],
      rows: [
        ['A4', '210 × 297', 'SRA4 (225 × 320 mm)'],
        ['A3', '297 × 420', 'SRA3 (320 × 450 mm)'],
        ['A2', '420 × 594', 'SRA2 (450 × 640 mm)'],
      ],
    },
    diagram: {
      title: 'Three Nested Layout Safety Boxes',
      ascii:
        '  ┌─────────────────────────────┐  <- Bleed (+3 mm ink edge)\n' +
        '  │ ┌─────────────────────────┐ │  <- Trim (Final cut size)\n' +
        '  │ │ ┌─────────────────────┐ │ │  <- Safe Zone (text INSIDE!)\n' +
        '  │ │ │   Logo & Phone #    │ │ │\n' +
        '  │ │ └─────────────────────┘ │ │\n' +
        '  │ └─────────────────────────┘ │\n' +
        '  └─────────────────────────────┘',
      description: 'Three disciplined margins protect typography and eliminate white trim slivers.',
    },
    workedExamples: [
      {
        problem: 'A digital print shop wants to print a full-bleed A3 poster (297 × 420 mm). Should they load A3 paper or SRA3 paper (320 × 450 mm)?',
        steps: [
          'Full-bleed A3 needs 3 mm extra ink all around (303 × 426 mm) plus crop marks and gripper room.',
          'Plain A3 paper cannot hold extra marks outside 297 × 420 mm.',
          'Loading SRA3 (320 × 450 mm) gives clean room to trim right down to exact full-bleed A3!',
        ],
        answer: 'Load oversized SRA3 (320 × 450 mm), then trim along crop marks to true A3.',
      },
    ],
    keyPoints: [
      'Use SRA oversized sheets to leave room for bleeds, crop marks, and grippers.',
      'Keep important text/logos ≥ 5–8 mm inside the trim line (safe zone).',
      'Work-and-turn imposition halves plate costs on two-sided jobs.',
    ],
    topicSummary: 'Combining SRA stock, gripper margins, trim/bleed/safe boxes, and N-up tiling maximizes sheet yield and crisp accuracy.',
    practiceQuestions: [
      { question: 'Why do commercial offset printers buy slightly oversized SRA3 sheets instead of exact A3 paper for A3 posters?', options: ['Cheaper paper', 'Leaves extra border room for 3 mm bleeds, crop marks, colour bars, and gripper fingers', 'Brighter ink', 'Thicker card'], answer: 'Leaves extra border room for 3 mm bleeds, crop marks, colour bars, and gripper fingers', explanation: 'Allows exact trimming right down to full-bleed 297 × 420 mm.' },
      { question: 'What is the unprintable narrow edge where mechanical press fingers grab and pull each sheet?', options: ['Folio', 'Gripper margin', 'Gutter', 'Bleed'], answer: 'Gripper margin', explanation: 'Typically 10–15 mm along the leading edge.' },
      { question: 'What minimum safe margin keeps vital phone numbers and logos safely away from guillotine knife shifts?', options: ['0 mm flush', '1 mm', '5–8 mm inside trim line', '40 mm'], answer: '5–8 mm inside trim line', explanation: 'Prevents accidental clipped lettering.' },
      { question: 'Which imposition trick prints front and back side-by-side on one plate, then flips sheets sideways?', options: ['Work-and-turn', 'Letterpress', 'Intaglio', 'Dry dusting'], answer: 'Work-and-turn', explanation: 'Saves half the plating expense on short double-sided runs.' },
      { question: 'Fine hairline corner ticks telling the guillotine operator where to slice finished flyers are:', options: ['Crop / trim marks', 'Registration crosshairs', 'Grid gutters', 'Proof bars'], answer: 'Crop / trim marks', explanation: 'Aligns blades accurately outside finished artwork.' },
      { question: 'Tiling 20 identical business cards across one big press sheet to cut waste is called:', options: ['Step-and-repeat ("N-up") layout', 'Bleed cropping', 'Kerning', 'Binding'], answer: 'Step-and-repeat ("N-up") layout', explanation: 'Slashes printing cost per finished card.' },
    ],
  },
  {
    id: 'sss-printing-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'Second Term',
    order: 10,
    title: 'Letterpress (Relief) Principles',
    summary: 'Raised metal/polymer relief plates, ink rollers, impression bite, numbering machines, die-cutting, creasing, and blind debossing.',
    readMinutes: 11,
    introduction:
      'Though offset replaced letterpress for everyday newspapers, relief presses thrive today creating luxury tactile wedding invitations, crisp receipt book numbering, carton die-cutting, and deep foil stamping!',
    definitions: [
      { term: 'Relief Surface', meaning: 'Image areas raised sharply higher than blank background so ink rollers touch ONLY raised crests.' },
      { term: 'Platen Press', meaning: 'Flat clamshell press (e.g., classic Heidelberg Windmill) pressing flat raised type straight onto paper sheets.' },
      { term: 'Make-Ready / Packing', meaning: 'Adding thin sheets beneath the cylinder/platen to achieve crisp even impression bite across every letter.' },
      { term: 'Numbering Box', meaning: 'Mechanical relief wheels automatically incrementing serial numbers (0001, 0002…) on invoices & tickets!' },
      { term: 'Die-Cutting & Creasing', meaning: 'Steel-rule blades mounted in plywood slicing custom carton flaps or scoring clean box folds.' },
      { term: 'Debossing / Foil Stamping', meaning: 'Pressing deep recessed shapes or heated metallic gold/silver foil directly into thick card.' },
    ],
    formulas: [
      { label: 'Core Letterpress Rule', expression: 'Image Height > Non-Image Height (Type-High ≈ 23.3 mm standard metal)', notes: 'Exact uniform height ensures crisp even bite without punching holes through back sheets!' },
    ],
    notes: [
      'Classic reversed ("mirror-image") relief plates print forward onto paper—always double-check left/right reversal before mounting!',
    ],
    sections: [
      {
        heading: 'Why Printers Still Love Relief Presses',
        paragraphs: [
          'Modern offset cannot cut box windows, stamp metallic gold certificates, perforate tear-out raffle tickets, or impress tactile cotton invitations. Classic letterpress platen machines handle all four jobs swiftly and profitably!',
        ],
      },
      {
        heading: 'Perforation vs. Scoring Rules',
        paragraphs: [
          'Swap ink rollers off a platen press and insert sharp steel-rule dies: cutting rules slice completely through cartons, creasing rules blunt-press clean fold hinges, and dashed perforating rules punch easy tear-off receipt stubs.',
        ],
      },
    ],
    typesList: [
      { name: 'Numbering & Perforation', description: 'Serial invoices, bank tellers, raffle books.' },
      { name: 'Die-Cutting & Creasing', description: 'Pizza boxes, perfume cartons, pocket folders.' },
      { name: 'Hot Foil & Blind Deboss', description: 'Luxury awards, Bible covers, certificate seals.' },
    ],
    characteristics: [
      'Light tactile bite feels elegant; extreme heavy punching leaves ugly bruised ridges on the reverse page.',
      'Oil-based dense letterpress inks require careful roller wash-up with safe press solvents.',
    ],
    advantages: [
      'Unrivalled crisp luxury feel, precision numbering, and custom packaging die cuts.',
    ],
    disadvantages: [
      'Slow setup make-ready and poor fit for large high-res photo posters compared to offset.',
    ],
    table: {
      title: 'Modern Commercial Uses of Relief / Platen Presses',
      headers: ['Operation', 'Die / Tool Used', 'Finished Product'],
      rows: [
        ['Sequential Numbering', 'Auto-stepping metal wheel', 'Receipt books, waybills, tickets'],
        ['Perforating', 'Dashed steel blade rule', 'Tear-off payment stubs'],
        ['Die-Cutting / Creasing', 'Wood-block steel-rule die', 'Drug cartons, fast-food boxes'],
        ['Hot Foil Stamping', 'Heated brass die + gold roll', 'Certificates, book spines, seals'],
      ],
    },
    diagram: {
      title: 'Raised Relief Ink Transfer (Mirror → Forward)',
      ascii:
        '   [Roller coats RAISED tops ONLY!]\n' +
        '       ██   ██    ██      <- Raised reversed image\n' +
        '   ────┴────┴─────┴────\n' +
        '      ▼ Pressure Bite\n' +
        '   [=== Paper Sheet ===]  -> Forward crisp tactile print!',
      description: 'Only elevated crests receive ink; recessed gutters stay completely clean and un-inked.',
    },
    workedExamples: [
      {
        problem: 'A Nigerian publisher prints 2,000 numbered school fee receipt books with tear-off student stubs. Which classic platen operations finish them?',
        steps: [
          '1. Offset prints the crisp logos/lines fast.',
          '2. Letterpress platen runs sequential metal numbering boxes (0001–2000) + dashed steel perforating rule cleanly in one pass!',
        ],
        answer: 'Offset body printing followed by letterpress sequential numbering and perforation.',
      },
    ],
    keyPoints: [
      'Letterpress uses RAISED reversed plates inked on top crests only.',
      'Today it powers die-cutting, creasing, perforating, hot foil, and receipt numbering.',
      'Tune make-ready packing carefully to avoid harsh bruised impressions.',
    ],
    topicSummary: 'Classic relief letterpress endures as the powerhouse for numbering, perforation, foil stamping, and custom carton die-cutting.',
    practiceQuestions: [
      { question: 'Why must letters on a traditional letterpress relief plate be carved/cast as a mirror image?', options: ['Saves lead', 'Direct contact pressing reverses left-right back to readable forward text', 'Easier rolling', 'Prevents smudges'], answer: 'Direct contact pressing reverses left-right back to readable forward text', explanation: 'Unlike offset rubber blankets, relief presses directly onto paper.' },
      { question: 'Which finishing job uses a dashed steel-rule blade to make tear-off invoice stubs?', options: ['Foil stamping', 'Perforation', 'Halftoning', 'Lamination'], answer: 'Perforation', explanation: 'Tiny alternating cuts tear cleanly straight along the line.' },
      { question: 'What presses heated metallic gold or silver film onto school certificates and Bible covers?', options: ['Inkjet spray', 'Hot foil stamping', 'Gravure roller', 'Screen mesh'], answer: 'Hot foil stamping', explanation: 'Heated brass relief dies fuse metallic foil cleanly onto card.' },
      { question: 'Which device mounted on a platen press prints 0001, 0002, 0003 automatically onto tickets?', options: ['Registration loupe', 'Mechanical numbering box', 'Paper jogger', 'Ink knife'], answer: 'Mechanical numbering box', explanation: 'Each press cycle clicks the counter forward by one.' },
      { question: 'What adjustment adds thin packing sheets beneath a platen so every letter prints evenly without heavy punching?', options: ['Make-ready', 'Preflight', 'Booking', 'Trimming'], answer: 'Make-ready', explanation: 'Levels subtle height differences across the forme.' },
      { question: 'Slicing custom medicine cartons and folding hinges on a platen press uses a:', options: ['Water roller', 'Steel-rule die (cut & crease)', 'Silkscreen frame', 'Laser beam'], answer: 'Steel-rule die (cut & crease)', explanation: 'Sharp rules cut flaps; blunt rules crease clean folds.' },
    ],
  },
  {
    id: 'sss-printing-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'Second Term',
    order: 11,
    title: 'Offset Lithography Fundamentals',
    summary: 'Three-cylinder offset principle (plate, blanket, impression), ink–water balance, fountain solution, halftones, and why images stay right-reading.',
    readMinutes: 13,
    introduction:
      'Offset lithography prints most of the world’s textbooks, brochures, magazines, and labels! Transferring oily ink softly through a resilient rubber blanket gives razor-sharp photos even on slightly textured paper at huge speed.',
    definitions: [
      { term: 'Three-Cylinder System', meaning: 'Plate Cylinder (aluminium plate) → Blanket Cylinder (soft rubber) → Impression Cylinder (smooth steel backing paper).' },
      { term: 'Offset (Indirect) Transfer', meaning: 'Ink transfers from plate to rubber blanket FIRST, then onto paper—never direct metal-to-paper!' },
      { term: 'Fountain (Dampening) Solution', meaning: 'Weak acidic water mix keeping blank non-image plate areas wet so oily ink refuses to stick there.' },
      { term: 'Ink–Water Balance', meaning: 'Delicate running harmony: too little water causes dirty background scumming; too much water washes weak pale ink!' },
      { term: 'Rubber Blanket', meaning: 'Elastic cylinder wrap hugging microscopic paper bumps smoothly and doubling fragile plate life.' },
      { term: 'Right-Reading Plate', meaning: 'Because image flips TWICE (plate → blanket → paper), offset plates read normally forward!' },
    ],
    formulas: [
      { label: 'Double-Flip Image Rule', expression: 'Plate (Right-Reading) → Blanket (Reversed) → Paper (Right-Reading!)', notes: 'Two transfers cancel reversal cleanly AND cushion delicate aluminium plates!' },
    ],
    notes: [
      'Always keep fountain solution pH balanced (~4.8–5.5) and clean roller nip pressures monthly—poor ink-water balance causes washed-out grey blacks!',
    ],
    sections: [
      {
        heading: 'Sheet-Fed vs. Web Offset Presses',
        paragraphs: [
          'Sheet-fed offset feeds individual cut stacks (perfect for textbooks, flyers, posters, cartons). Web offset feeds massive continuous paper rolls racing through drying ovens at 30,000–60,000+ impressions/hour—built for national newspapers and massive catalogues!',
        ],
      },
      {
        heading: 'Diagnosing Two Classic Offset Faults',
        paragraphs: [
          'If blank white paper margins turn tinted with oily smudge (**scumming**), dampening water is too low or plate desensitizing weakened. If solid blues look watery, speckled, and grey (**emulsification**), excess water is flooding into the ink rollers!',
        ],
      },
    ],
    typesList: [
      { name: 'Single-Colour Sheet-Fed', description: 'Affordable exercise books, forms, letterheads (e.g., GTO).' },
      { name: '4-Colour (CMYK) Sheet-Fed', description: 'Full-colour magazines, brochures, packaging runs.' },
      { name: 'Web Offset Press', description: 'High-speed daily newspapers & huge textbook runs.' },
    ],
    characteristics: [
      'Rubber blanket prints clean crisp dots even across rougher uncoated book stock.',
      'Aluminium plates stay sharp for tens of thousands of impressions without smashing paper.',
    ],
    advantages: [
      'Exceptional photo fidelity, high speed, and tiny cost per unit past ~1,000 copies.',
    ],
    disadvantages: [
      'High setup/plate cost makes tiny runs (<200 copies) uneconomical vs digital.',
    ],
    table: {
      title: 'The Three Offset Press Cylinders',
      headers: ['Cylinder', 'Surface Material', 'Role'],
      rows: [
        ['Plate Cylinder', 'Aluminium (laser-imaged)', 'Holds ink (image) vs water (blank)'],
        ['Blanket Cylinder', 'Compressible rubber', 'Receives & softens ink transfer to paper'],
        ['Impression Cylinder', 'Hard polished steel', 'Presses paper snugly against blanket'],
      ],
    },
    diagram: {
      title: 'Offset Three-Cylinder Print Path',
      ascii:
        '      [Water + Ink Rollers]\n' +
        '              │\n' +
        '        ( PLATE CYL. )   <- Right-reading aluminium\n' +
        '              │  ink transfers!\n' +
        '       ( BLANKET CYL. )  <- Soft rubber (reversed)\n' +
        '      ────────┼────────►  [Paper Sheet moves straight!]\n' +
        '     ( IMPRESSION CYL. ) <- Steel backing pressure',
      description: 'Soft intermediate rubber cushions printing pressure, sharpens dots, and preserves plate life.',
    },
    workedExamples: [
      {
        problem: 'During an offset textbook run, blank white margins suddenly start picking up dirty light blue ink smudges ("scumming"). What adjustment comes FIRST?',
        steps: [
          'Scumming happens when non-image blank plate areas dry out and lose their protective water shield.',
          'Gradually increase fountain dampening water feed slightly (or verify pH/conductivity), clean blanket, and pull fresh test sheets.',
        ],
        answer: 'Slightly increase dampening fountain water balance (and wipe blanket clean) to stop scumming.',
      },
    ],
    keyPoints: [
      'Offset runs on oil-and-water repulsion across Plate → Blanket → Impression cylinders.',
      'Too little water = dirty scumming; too much water = washed-out grey ink.',
      'Sheet-fed suits books/flyers; Web offset suits giant newspaper rolls.',
    ],
    topicSummary: 'Balanced ink–water chemistry and soft blanket offset cylinders power fast, crisp, affordable mass publishing.',
    practiceQuestions: [
      { question: 'What intermediate cylinder makes offset lithography "indirect" printing rather than direct metal-to-paper?', options: ['Drying cylinder', 'Rubber blanket cylinder', 'Plate roller', 'Impression pin'], answer: 'Rubber blanket cylinder', explanation: 'Blanket receives ink from plate and hugs textured paper smoothly.' },
      { question: 'What fault appears as dirty oily ink tint smudging blank white margins when water feed is TOO LOW?', options: ['Pixelation', 'Scumming (toning)', 'Embossing', 'Kerning'], answer: 'Scumming (toning)', explanation: 'Dry non-image zones accept greasy ink.' },
      { question: 'Why is the image on an aluminium offset plate RIGHT-READING rather than mirror-reversed?', options: ['Laser error', 'Image flips once onto the blanket and flips back right-reading onto paper', 'Ink is transparent', 'Plates spin backwards'], answer: 'Image flips once onto the blanket and flips back right-reading onto paper', explanation: 'Double transfer restores forward readability.' },
      { question: 'Which chemical principle separates image from blank areas on a flat lithographic plate?', options: ['Magnetism', 'Oil (ink) and water repel each other', 'Static electricity', 'Acid boiling'], answer: 'Oil (ink) and water repel each other', explanation: 'Oily ink adheres only to hydrophobic image areas.' },
      { question: 'Which offset press type feeds massive continuous rolls of newsprint for daily national newspapers?', options: ['Platen clamshell', 'Web offset press', 'Single hand press', 'Screen bed'], answer: 'Web offset press', explanation: 'Prints tens of thousands of folded copies per hour.' },
      { question: 'What happens to solid printed colours if TOO MUCH fountain water floods into offset ink rollers?', options: ['Deep rich velvet gloss', 'Pale washed-out grey mottled colour (emulsification)', 'Dries in 1 second', 'Zero change'], answer: 'Pale washed-out grey mottled colour (emulsification)', explanation: 'Water dilutes ink tack and film strength.' },
    ],
  },
  {
    id: 'sss-printing-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'Second Term',
    order: 12,
    title: 'Screen Printing (Silkscreen)',
    summary: 'Mesh frames & count ratings, photo-emulsion stencil coating, UV exposure washout, squeegee angle/stroke, plastisol vs water inks, and curing.',
    readMinutes: 12,
    introduction:
      'Screen printing powers school sports kits, event T-shirts, branded umbrellas, plastic buckets, and crisp metal warning signs! Pushing thick vibrant ink straight through mesh creates bold opaque pops even on jet-black cotton!',
    definitions: [
      { term: 'Mesh Frame', meaning: 'Tautly stretched polyester/nylon screen fabric mounted over a wooden or rigid aluminium frame.' },
      { term: 'Mesh Count', meaning: 'Number of woven threads per inch (e.g., 110–156 for thick white textile inks; 230–305 for fine halftones/paper!).' },
      { term: 'Photo Emulsion', meaning: 'Light-sensitive liquid coating poured thinly onto the mesh, dried in dark, and exposed under a black film positive.' },
      { term: 'Squeegee', meaning: 'Wooden/aluminium-handled firm rubber blade pushing ink cleanly across mesh holes onto the garment.' },
      { term: 'Off-Contact Gap', meaning: 'Small ~2–3 mm lift keeping the mesh floating slightly off the shirt so it snaps cleanly away after squeegee passes!' },
      { term: 'Plastisol vs. Water-Based Ink', meaning: 'Plastisol stays wet indefinitely on screen until heat-cured (~160 °C); water-based feels soft and air-dries quickly.' },
    ],
    formulas: [
      { label: 'Mesh Count Selection Rule', expression: 'Low Count (110–156): Thick White/Cotton | High Count (230–305): Fine Detail/Plastic/Paper', notes: 'Finer threads let less ink pass—sharp edges without blotching!' },
    ],
    notes: [
      'Always heat-cure plastisol T-shirt prints fully (~160 °C for 60 s via flash/conveyor dryer)—under-cured plastisol washes right off in the very first laundry cycle!',
    ],
    sections: [
      {
        heading: 'How Photo-Emulsion Stencil Exposure Works',
        paragraphs: [
          'Coat screen thinly in dim yellow safe-light and dry horizontally flat. Place opaque black printed film artwork directly atop the glass vacuum table, press screen flat, and blast UV lamp. Light hardens blank areas solidly while black artwork blocks UV—hose water gently washes ONLY the soft unexposed image holes wide open!',
        ],
      },
      {
        heading: 'Clean Squeegee Pull Habit',
        paragraphs: [
          'First **flood** the open mesh gently with light zero-pressure ink. Lower screen to 2–3 mm off-contact, angle squeegee ~70–75°, pull smoothly with firm even pressure pushing ink cleanly through, lift screen swiftly so ink never smears!',
        ],
      },
    ],
    typesList: [
      { name: 'Textile (T-Shirts / Hoodies)', description: '110–160 mesh, plastisol or soft discharge water ink.' },
      { name: 'Flat Posters / Stickers', description: '230–305 mesh, crisp opaque UV or solvent vinyl inks.' },
      { name: 'Cylindrical (Mugs / Bottles)', description: 'Curved rotary jig printing round logos seamlessly.' },
    ],
    characteristics: [
      'Thick ink deposit pops vibrantly even on black, navy, or red cotton jerseys.',
      'Reclaiming stencil emulsion with remover lets one aluminium frame serve hundreds of jobs.',
    ],
    advantages: [
      'Prints onto virtually ANY flat/curved material: fabric, wood, glass, plastic, metal, cartons!',
    ],
    disadvantages: [
      'Each single colour requires its own separate exposed screen and alignment registration.',
    ],
    table: {
      title: 'Screen Printing Mesh & Ink Guide',
      headers: ['Substrate / Effect', 'Ideal Mesh Count', 'Key Ink / Cure'],
      rows: [
        ['Bold white text on black shirt', '110 – 156 mesh', 'Opaque plastisol, cure ~160 °C'],
        ['Fine shirt detail / multi-colour', '195 – 230 mesh', 'Plastisol / soft water-based'],
        ['Flat vinyl stickers / paper', '230 – 305 mesh', 'Solvent / UV-cured ink'],
      ],
    },
    diagram: {
      title: 'Screen Printing Off-Contact Snap Action',
      ascii:
        '      [Squeegee ~75°] ──► (pushes ink down!)\n' +
        '   ═══[Mesh Frame]═══   (2–3 mm off-contact gap!)\n' +
        '   ──────────────────   (Shirt / Garment flat on platen)',
      description: 'Only the narrow line beneath the moving squeegee touches fabric, giving crisp smudge-free edges.',
    },
    workedExamples: [
      {
        problem: 'A student screen-prints 50 school jerseys using plastisol ink and air-dries them on a sunny clothesline overnight. After one wash, the logo flakes off. Why?',
        steps: [
          'Plastisol is a PVC-resin ink that NEVER dries by simple air evaporation!',
          'It must be heated cleanly throughout the ink layer to ~160 °C (flash dryer, heat press, or tunnel dryer) to gel and fuse into cotton fibres.',
        ],
        answer: 'Plastisol never air-dries; it requires heat curing at ~160 °C to fuse permanently.',
      },
    ],
    keyPoints: [
      'Low mesh (110–156) passes thick opaque ink; high mesh (230–305) holds fine detail.',
      'Maintain a 2–3 mm off-contact gap so mesh snaps crisply off wet garments.',
      'Heat-cure plastisol inks fully (~160 °C) or prints wash straight out.',
    ],
    topicSummary: 'Screen printing pairs photo-emulsion stencils, matched mesh counts, off-contact pulls, and proper curing across nearly any surface.',
    practiceQuestions: [
      { question: 'Which printing process deposits the thickest boldest opaque white logo onto a dark black cotton T-shirt?', options: ['Offset lithography', 'Screen printing (silkscreen)', 'Laser office printer', 'Gravure'], answer: 'Screen printing (silkscreen)', explanation: 'Thick ink sits visibly on top of fabric fibres.' },
      { question: 'Why is a small 2–3 mm "off-contact" gap kept between the screen mesh and the flat T-shirt platen?', options: ['To waste ink', 'So the mesh snaps cleanly away after squeegee passes without smearing wet ink', 'To dry slower', 'To cool fabric'], answer: 'So the mesh snaps cleanly away after squeegee passes without smearing wet ink', explanation: 'Flat touching drags blurry edges.' },
      { question: 'Which mesh count range passes thick opaque white textile ink easiest onto cotton jerseys?', options: ['500 ultra-fine mesh', '305 fine mesh', '110–156 coarser mesh', 'Solid sheet metal'], answer: '110–156 coarser mesh', explanation: 'Wider holes push dense pigment smoothly.' },
      { question: 'Why must plastisol T-shirt prints be heat-cured (~160 °C) rather than simply hung on a clothesline?', options: ['Air turns them green', 'Plastisol fuses chemically only with heat; it never air-dries', 'Shrinks shirt size', 'Removes cotton'], answer: 'Plastisol fuses chemically only with heat; it never air-dries', explanation: 'Under-cured plastisol flakes right off in the wash.' },
      { question: 'Which tool pushes ink evenly across open screen mesh holes?', options: ['Rubber squeegee', 'Palette knife', 'Steel file', 'Putty trowel'], answer: 'Rubber squeegee', explanation: 'Firm bevelled polyurethane edge clears stencil cleanly.' },
      { question: 'During UV photo-emulsion exposure, what happens to areas covered by the OPAQUE BLACK film design?', options: ['Hardens permanently', 'Stays soft and washes open with water to form the printable stencil', 'Burns black', 'Melts frame'], answer: 'Stays soft and washes open with water to form the printable stencil', explanation: 'Blocked UV prevents cross-linking only where artwork sits.' },
    ],
  },
  {
    id: 'sss-printing-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'Second Term',
    order: 13,
    title: 'Flexography & Gravure Overview',
    summary: 'Flexible rubber/polymer relief (flexo) for packaging/labels vs ultra-durable engraved cylinder (gravure) for high-volume magazines and sachets.',
    readMinutes: 11,
    introduction:
      'Look at any biscuit wrapper, sachet-water pouch, milk carton, or shampoo label in a Nigerian supermarket—nearly ALL were printed on giant high-speed continuous-roll **flexographic** or **rotogravure** presses!',
    definitions: [
      { term: 'Flexography (Flexo)', meaning: 'High-speed rotary relief printing using flexible rubber/photopolymer plates and fast-drying fluid inks for packaging & labels.' },
      { term: 'Anilox Roller', meaning: 'Precision laser-engraved micro-cell steel/ceramic roller metering exact thin ink volume onto flexo plates.' },
      { term: 'Rotogravure (Gravure)', meaning: 'Intaglio rotary process transferring fast liquid ink from microscopic engraved copper-plated steel cylinders.' },
      { term: 'Doctor Blade', meaning: 'Flexible thin steel blade wiping excess ink cleanly off the blank surface of a spinning gravure cylinder.' },
      { term: 'Web Substrate', meaning: 'Continuous roll of plastic film (poly/BOPP), foil, corrugated board, or tissue fed smoothly through packaging presses.' },
      { term: 'Cylinder Engraving Cost', meaning: 'Expensive upfront etched metal cylinders justified only by massive million-unit continuous runs.' },
    ],
    formulas: [
      { label: 'Packaging Press Economics', expression: 'Small–Med Bags/Cartons = Flexo  |  Millions of Identical Wrappers = Gravure', notes: 'Flexo plates swap fast & cheaply; gravure cylinders last millions of impressions at flawless speed!' },
    ],
    notes: [
      'Both flexo and gravure use fast-drying liquid solvent/water/UV inks—essential because non-absorbent plastic biscuit films cannot soak ink like paper!',
    ],
    sections: [
      {
        heading: 'Why Plastic Bags Need Flexo or Gravure',
        paragraphs: [
          'Standard oily offset inks dry too slowly and smear off slippery polythene pure-water sachets and foil candy wrappers. Flexo and gravure run blazing-fast low-viscosity inks paired with instant hot-air tunnels or UV lamps.',
        ],
      },
      {
        heading: 'Anilox vs. Doctor Blade Roles',
        paragraphs: [
          'Flexo controls ink thickness using an **anilox** roller covered in millions of microscopic cups wiped clean by a doctor blade. Gravure engraves the image ITSELF straight into cylinder cells, wiping flat lands bare before pressing onto paper/film.',
        ],
      },
    ],
    typesList: [
      { name: 'Flexographic Press', description: 'Pure-water sachets, shipping cartons, self-adhesive labels, tissue.' },
      { name: 'Rotogravure Press', description: 'Instant noodle packs, glossy mega-catalogues, laminate foils, wallpaper.' },
    ],
    characteristics: [
      'Flexo prints effortlessly onto bumpy soft corrugated cardboard without crushing flutes!',
      'Gravure yields astonishing silky photo consistency from impression #1 to #5,000,000.',
    ],
    advantages: [
      'Ultra-high continuous web speeds keep grocery wrapper costs down to kobo per pack.',
    ],
    disadvantages: [
      'Gravure cylinders take days and big budgets to engrave—never economical for small runs.',
    ],
    table: {
      title: 'Flexography vs. Rotogravure Comparison',
      headers: ['Feature', 'Flexography (Flexo)', 'Rotogravure (Gravure)'],
      rows: [
        ['Principle', 'Raised flexible polymer relief', 'Recessed engraved cylinder (intaglio)'],
        ['Image Carrier Cost', 'Low–Moderate (polymer plate)', 'Very High (copper/chrome cylinder)'],
        ['Key Metering Part', 'Anilox roller', 'Doctor blade wiping cylinder'],
        ['Ideal Run Volume', '10,000 – 500,000+', '500,000 – tens of millions'],
      ],
    },
    diagram: {
      title: 'Gravure Cylinder + Doctor Blade Action',
      ascii:
        '            [Doctor Blade] (wipes flat top clean!)\n' +
        '                \\│/\n' +
        '   ──► ( ▓▓▓ Engraved Cells holding liquid ink ▓▓▓ )\n' +
        '   ═══════════════════════════════════════════════ [Plastic Film Web]',
      description: 'Only ink trapped inside sunken microscopic engraved cells transfers cleanly onto racing packaging film.',
    },
    workedExamples: [
      {
        problem: 'A food manufacturer orders 10 million identical instant-noodle foil wrappers every month for a year. Which process gives lowest cost and top sharpness?',
        steps: [
          '10 million monthly wrappers absorb the high upfront copper cylinder engraving cost easily.',
          'Rotogravure delivers unmatched high-speed consistency across millions of non-absorbent foil pouches.',
        ],
        answer: 'Rotogravure (intaglio rotary packaging press).',
      },
    ],
    keyPoints: [
      'Flexo = flexible raised relief plates + anilox roller (boxes, labels, bags).',
      'Gravure = sunken engraved cylinders + doctor blade (millions of foil packs).',
      'Both rely on fast-drying liquid inks suited to non-absorbent plastic films.',
    ],
    topicSummary: 'Flexography and rotogravure drive high-speed continuous-roll food, label, and corrugated packaging worldwide.',
    practiceQuestions: [
      { question: 'Which raised-plate rotary process uses flexible rubber/polymer plates ideal for corrugated cartons and water sachets?', options: ['Gravure', 'Flexography (Flexo)', 'Screen printing', 'Letterpress hand platen'], answer: 'Flexography (Flexo)', explanation: 'Soft plates conform smoothly to bumpy cardboard and films.' },
      { question: 'What laser-engraved metering roller controls exact thin ink amounts on a flexographic press?', options: ['Anilox roller', 'Impression drum', 'Blanket roller', 'Folio wheel'], answer: 'Anilox roller', explanation: 'Microscopic cups carry identical ink volume per revolution.' },
      { question: 'What thin flexible steel blade scrapes excess ink clean off the blank lands of a gravure cylinder?', options: ['Squeegee', 'Doctor blade', 'Scraper knife', 'Putty rule'], answer: 'Doctor blade', explanation: 'Leaves liquid ink strictly inside recessed image cells.' },
      { question: 'Why is rotogravure ONLY economical for very huge print runs (hundreds of thousands to millions)?', options: ['Slow drying', 'Engraving copper-chrome steel cylinders is very expensive upfront', 'Blurry photos', 'Manual cranking'], answer: 'Engraving copper-chrome steel cylinders is very expensive upfront', explanation: 'Huge volume divides fixed cylinder cost cleanly.' },
      { question: 'Why do flexo and gravure rely on fast-drying liquid inks instead of thick oily offset inks?', options: ['Plastic films and foil absorb zero oil, so fast evaporation/UV curing prevents smudging', 'Cheaper colours', 'Better smell', 'Lower speed'], answer: 'Plastic films and foil absorb zero oil, so fast evaporation/UV curing prevents smudging', explanation: 'Essential at continuous high web speeds.' },
      { question: 'Which corrugated packaging benefit comes specifically from soft FLEXO relief plates?', options: ['Zero ink needed', 'Prints cleanly without crushing fragile inner cardboard flutes', 'Cuts wood', 'Replaces glue'], answer: 'Prints cleanly without crushing fragile inner cardboard flutes', explanation: 'Low kiss-impression keeps box stacking strength high.' },
    ],
  },
  {
    id: 'sss-printing-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'Second Term',
    order: 14,
    title: 'Digital & Laser/Inkjet Printing',
    summary: 'Electrophotographic laser toner vs piezoelectric/thermal inkjet, wide-format flex banners, SAV vinyl, variable data printing (VDP), and maintenance.',
    readMinutes: 12,
    introduction:
      'Digital printing lets Nigerian print hubs deliver 50 thesis copies, personalized exam badges with unique QR codes, or giant 10 m outdoor SAV/flex banners straight from a PDF in minutes—zero aluminium plates needed!',
    definitions: [
      { term: 'Digital Printing', meaning: 'Plate-less printing imaging each individual sheet straight from computer data (toner laser or liquid inkjet).' },
      { term: 'Laser / Toner Printing', meaning: 'Static electric charge transfers dry plastic powder toner onto paper, baked permanently by a hot fuser roller.' },
      { term: 'Inkjet Printing', meaning: 'Microscopic nozzles spraying precise liquid ink droplets (dye, pigment, eco-solvent, UV-curable) directly onto stock.' },
      { term: 'Variable Data Printing (VDP)', meaning: 'Changing text, names, barcodes, or photos uniquely on EVERY single printed copy in one seamless run (ID cards, exam slips!).' },
      { term: 'Flex Banner / SAV Vinyl', meaning: 'Heavy outdoor PVC flex sheeting & Self-Adhesive Vinyl printed with waterproof eco-solvent/UV wide-format inkjets.' },
      { term: 'Nozzle Check / Cleaning', meaning: 'Daily test print confirming no clogged inkjet heads produce missing white horizontal band stripes.' },
    ],
    formulas: [
      { label: 'Variable Data Advantage', expression: 'Offset: 10,000 Identical Copies | Digital: 10,000 Unique Named Certificates!', notes: 'Zero plate setup turns personalization and print-on-demand books effortlessly profitable.' },
    ],
    notes: [
      'Always choose **eco-solvent or UV inkjet** for outdoor banners and car branding—indoor water-based dye prints fade and run instantly in rain and Nigerian sun!',
    ],
    sections: [
      {
        heading: 'Laser Production Presses vs. Wide-Format Inkjets',
        paragraphs: [
          'Commercial toner presses (e.g., Xerox/Konica/Canon) dominate fast A3+/SRA3 flyers, school handbooks, business cards, and ID sheets. Wide-format roll-to-roll inkjets (1.8 m–3.2 m wide) print street billboards, roll-up banners, frosted window films, and vehicle wraps.',
        ],
      },
      {
        heading: 'Keeping Inkjet Printheads Healthy',
        paragraphs: [
          'Never shut wide-format solvent inkjets off dry for weeks—dried pigment plugs microscopic nozzles permanently! Run daily nozzle checks, park heads capped over damp wiper pads, and protect machines from power cuts with sturdy UPS + AVR stabilizers.',
        ],
      },
    ],
    typesList: [
      { name: 'Dry-Toner Laser Press', description: 'Crisp fast booklets, flyers, cards, VDP certificates.' },
      { name: 'Eco-Solvent / UV Wide-Format', description: 'Waterproof outdoor billboards, flex banners, car wraps.' },
      { name: 'Dye-Sublimation Inkjet', description: 'Transfers vibrant art onto polyester mugs, jerseys, pillows.' },
    ],
    characteristics: [
      'Instant drying off laser fusers means zero powder wait before guillotining!',
      'Each digital click costs roughly the same whether printing 10 copies or 10,000.',
    ],
    advantages: [
      'Zero plate waste, ultra-fast turnaround, easy short-run edits, and full personalization.',
    ],
    disadvantages: [
      'Unit cost loses to offset lithography past ~1,000–2,000 identical copies.',
    ],
    table: {
      title: 'Digital Print Technologies Compared',
      headers: ['Technology', 'Ink Type', 'Best Product'],
      rows: [
        ['Laser Production', 'Dry powder toner (heat fused)', 'Flyers, thesis, VDP IDs, cards'],
        ['Eco-Solvent Wide Format', 'Waterproof outdoor ink', 'Flex banners, SAV stickers, signage'],
        ['UV-Curable Flatbed', 'Instant LED-cured ink', 'Acrylic plaques, phones, rigid boards'],
        ['Dye-Sublimation', 'Heat-gas dye ink', 'Custom mugs, polyester sports kits'],
      ],
    },
    diagram: {
      title: 'Laser Toner Electrophotographic Cycle',
      ascii:
        '  Charge Drum ──► Laser Writes PDF ──► Toner Clings\n' +
        '                                            │\n' +
        '  Crisp Dry Sheet ◄── Hot Fuser Bakes ◄── Paper Transfer',
      description: 'Controlled static charge deposits dry toner which melts permanently under heated fuser rollers.',
    },
    workedExamples: [
      {
        problem: 'A university needs 800 graduation certificates where EVERY certificate prints a different student name, serial code, and passport photo. Which process fits best?',
        steps: [
          'Offset lithography cannot change name/photo per sheet without making 800 costly plates!',
          'Digital laser printing with Variable Data Printing (VDP) merges the Excel list straight into one seamless run effortlessly.',
        ],
        answer: 'Digital laser production press using Variable Data Printing (VDP).',
      },
    ],
    keyPoints: [
      'Variable Data Printing (VDP) personalizes every single sheet in one digital run.',
      'Use eco-solvent or UV inks—NOT water dye—for outdoor banners and rain.',
      'Run daily nozzle checks and protect wide-format printers with UPS/AVR power.',
    ],
    topicSummary: 'Plate-less laser, eco-solvent, UV, and VDP systems deliver rapid, customized, weatherproof short-run printing.',
    practiceQuestions: [
      { question: 'Which digital capability allows printing unique student names and barcodes on EVERY sheet in a single press run?', options: ['Offset registration', 'Variable Data Printing (VDP)', 'Die-cutting', 'Saddle stitching'], answer: 'Variable Data Printing (VDP)', explanation: 'Merges spreadsheet fields dynamically straight into PDF output.' },
      { question: 'Which wide-format ink type withstands Nigerian rain and sunlight on outdoor flex billboards?', options: ['Indoor water-based dye ink', 'Eco-solvent or UV-curable ink', 'Chalk ink', 'Highlight marker'], answer: 'Eco-solvent or UV-curable ink', explanation: 'Water dye runs and fades in days outdoors.' },
      { question: 'How does a commercial laser printer permanently lock dry toner powder onto paper?', options: ['Air-drying overnight', 'Heat and pressure inside a hot fuser roller', 'Soaking in water', 'Screen mesh'], answer: 'Heat and pressure inside a hot fuser roller', explanation: 'Melts plastic resin particles straight into fibres.' },
      { question: 'What annoying visual defect indicates clogged nozzles on a wide-format inkjet printer?', options: ['Paper curling', 'Missing thin white horizontal band lines across solid colours', 'Extra thick card', 'Deep debossing'], answer: 'Missing thin white horizontal band lines across solid colours', explanation: 'Always run a quick nozzle check first every morning.' },
      { question: 'At what rough volume does offset lithography usually beat digital printing on price per identical flyer?', options: ['5 copies', '25 copies', 'Above ~1,000–2,000 identical copies', 'Never'], answer: 'Above ~1,000–2,000 identical copies', explanation: 'Offset amortizes setup plates sharply at higher quantities.' },
      { question: 'Which digital print method embeds vibrant designs permanently into polyester mugs and sports jerseys using heat?', options: ['Dye-sublimation', 'Letterpress', 'Blind debossing', 'Fountain damping'], answer: 'Dye-sublimation', explanation: 'Heat turns ink straight to gas bonding with polymer fibres.' },
    ],
  },
  {
    id: 'sss-printing-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'Second Term',
    order: 15,
    title: 'Printing Inks, Solvents & Drying',
    summary: 'Ink ingredients (pigment, vehicle, additive), ink drying mechanisms (absorption, oxidation, evaporation, UV cure), tack, and preventing set-off.',
    readMinutes: 11,
    introduction:
      'Ink isn’t just coloured water! Matching paste vs liquid ink chemistry and drying mechanism to coated paper, raw newsprint, or plastic film prevents wet smeared stacks and blocked rollers.',
    definitions: [
      { term: 'Pigment & Vehicle', meaning: 'Pigment gives colour/opacity; Vehicle (oil, resin, solvent, water) carries ink across rollers and binds dry.' },
      { term: 'Set-Off', meaning: 'Wet ink on a printed sheet smudging off onto the blank underside of the sheet stacked directly on top!' },
      { term: 'Anti-Set-Off Spray Powder', meaning: 'Microscopic starch dust misted gently between offset sheets creating tiny air cushions while wet ink dries.' },
      { term: 'Absorption Drying', meaning: 'Liquid newsprint/uncoated ink soaking immediately into porous paper fibres.' },
      { term: 'Oxidation Drying', meaning: 'Oil/vegetable-based sheet-fed offset ink reacting with room oxygen over hours to cure hard.' },
      { term: 'UV Curing', meaning: 'Special photo-initiator ink hardening INSTANTLY (0.1 s!) under ultraviolet LED/arc lamps with zero smell.' },
    ],
    formulas: [
      { label: 'Core Ink-to-Stock Match', expression: 'Porous Paper = Absorption/Oxidation  |  Plastic/Foil = Evaporation/UV Cure!', notes: 'Non-absorbent plastic cannot soak oil ink—always match ink drying mechanism to substrate!' },
    ],
    notes: [
      'Always scrape a flat skin neatly off opened offset ink cans and lay wax/oil barrier paper flat atop unused ink to stop hard wasteful crusts!',
    ],
    sections: [
      {
        heading: 'Tack & Viscosity Differences',
        paragraphs: [
          'Offset & letterpress use thick sticky **paste inks** resisting dilution across steel rollers. Too high tack rips weak paper coatings ("picking"). Flexo & gravure use runny **fluid inks** metered accurately through micro-cells.',
        ],
      },
      {
        heading: 'Preventing Blocking & Set-Off',
        paragraphs: [
          'Avoid running heavy 350% solid dark ink coverage without anti-set-off spray or small rack lifts! Keep delivery stacks shallow until coated art cards cure dry—heavy weight squeezes wet ink layers into glued bricks ("blocking").',
        ],
      },
    ],
    typesList: [
      { name: 'Soy / Vegetable Offset Ink', description: 'Eco-friendly lower-VOC sheet-fed paper printing.' },
      { name: 'Solvent / Water Flexo Ink', description: 'Fast evaporation drying on plastic film & cartons.' },
      { name: 'UV-Curable Ink', description: 'Instant zero-smudge cure on rigid PVC, glass, glossy card.' },
    ],
    characteristics: [
      'Keep ink storage lids sealed tight in cool dry rooms to prevent skinning.',
      'Transparent process CMYK inks overlay optically; opaque white covers dark substrates.',
    ],
    advantages: [
      'UV inks eliminate dry-waiting delays, letting shops cut and fold sheets seconds after printing!',
    ],
    disadvantages: [
      'Too much ink drier additive actually softens or glazes rubber offset rollers!',
    ],
    table: {
      title: 'The Four Primary Ink Drying Mechanisms',
      headers: ['Drying Method', 'How It Hardens', 'Common Ink / Surface'],
      rows: [
        ['Absorption', 'Soaks into raw fibres', 'Newsprint, uncoated book bond'],
        ['Oxidation', 'Reacts slowly with air O₂', 'Coated sheet-fed offset'],
        ['Evaporation', 'Solvent/water escapes as vapour', 'Flexo, gravure, eco-solvent'],
        ['UV Curing', 'Instant cross-link under UV light', 'Gloss labels, acrylic, cartons'],
      ],
    },
    diagram: {
      title: 'How Anti-Set-Off Powder Stops Sheet Smudging',
      ascii:
        '   ┌──────────── Sheet 2 ────────────┐\n' +
        '       •  •  •  (tiny starch gap!)  •\n' +
        '   └──────────── Sheet 1 ────────────┘  <- Wet ink stays untouched!',
      description: 'Invisible cornstarch spheres allow oxygen in while keeping wet undersides from touching.',
    },
    workedExamples: [
      {
        problem: 'A printer stacks 2,000 freshly printed glossy dark-navy offset flyers in one heavy 1-metre pile without spray powder. Next morning pages are glued solidly together. Explain why.',
        steps: [
          'Heavy dark ink needs hours of oxygen exposure to oxidize dry on non-porous gloss art paper.',
          'Stack weight squeezed wet ink sheets airtight together causing set-off and blocking.',
          'Fix: Mist light anti-set-off spray powder, deliver in smaller shallow racks (~250 sheets), and allow full drying before trimming.',
        ],
        answer: 'Set-off / blocking from missing spray powder and overly heavy wet stack pressure.',
      },
    ],
    keyPoints: [
      'Offset uses thick sticky paste inks; flexo/gravure use runny fluid inks.',
      'Set-off transfers wet ink onto the sheet above—prevent with light spray powder & shallow stacks.',
      'UV curing hardens ink in fractions of a second onto paper or plastic.',
    ],
    topicSummary: 'Matching ink viscosity and drying mechanism to every substrate prevents smudging, picking, and wasted press stacks.',
    practiceQuestions: [
      { question: 'What defect occurs when wet ink smears off onto the clean back of the sheet stacked directly above?', options: ['Kerning', 'Set-off', 'Pixelation', 'Bleed'], answer: 'Set-off', explanation: 'Prevented by anti-set-off powder and smaller wet stacks.' },
      { question: 'Which drying mechanism hardens ink almost INSTANTLY on rigid plastics and glossy labels using special lamps?', options: ['Air absorption', 'UV curing', 'Water soaking', 'Slow oxidation'], answer: 'UV curing', explanation: 'Photo-initiators cross-link instantly under UV energy.' },
      { question: 'Why is excess "tack" (stickiness) harmful when running coated offset paper?', options: ['Makes sheets too bright', 'Tears tiny paper surface fibres loose ("picking") leaving white specks', 'Stops ink drying', 'Cools plates'], answer: 'Tears tiny paper surface fibres loose ("picking") leaving white specks', explanation: 'Adjust tack or temperature to match weaker paper stocks.' },
      { question: 'By which main drying process does newspaper ink set rapidly on rough uncoated newsprint?', options: ['UV lamps', 'Absorption into porous paper fibres', 'Freezing', 'Baking in kiln'], answer: 'Absorption into porous paper fibres', explanation: 'Raw cellulose wicks liquid ink away instantly.' },
      { question: 'What keeps air off unused paste ink inside an open offset tin to prevent wasteful dry crusts?', options: ['Pouring tap water over lid', 'Smoothing flat + laying wax/oiled barrier sheet snugly on top', 'Mixing in sand', 'Leaving open outdoors'], answer: 'Smoothing flat + laying wax/oiled barrier sheet snugly on top', explanation: 'Blocks oxygen from starting premature oxidation.' },
      { question: 'Compared to thick paste offset inks, flexographic and gravure inks are:', options: ['Solid powder', 'Fast-drying fluid liquid inks', 'Clay paste', 'Hard wax blocks'], answer: 'Fast-drying fluid liquid inks', explanation: 'Essential for high-speed micro-cell transfer onto plastic film.' },
    ],
  },
  {
    id: 'sss-printing-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'Second Term',
    order: 16,
    title: 'Proofreading & Error Checking',
    summary: 'Soft vs hard-copy wet proofs, standard proofreader marks, spelling/phone/price verification, client sign-off forms, and avoiding costly reprints.',
    readMinutes: 11,
    introduction:
      'One transposed digit inside a wedding date or bank account number turns 1,000 gleaming flyers into useless scrap paper! Systematic proofreading and a written client sign-off protect both reputation and profit.',
    definitions: [
      { term: 'Soft Proof', meaning: 'Digital PDF viewed on a calibrated screen for fast typo, layout, and content checks.' },
      { term: 'Hard Proof / Wet Proof', meaning: 'Physical printed sample sheet verifying exact margins, folded imposition order, readability, and real colour.' },
      { term: 'Pass-for-Press Sign-Off', meaning: 'Dated client signature explicitly approving final artwork BEFORE plates are etched or stacks run.' },
      { term: 'Proofreader’s Marks', meaning: 'Compact standardized margin symbols (e.g., ^ insert, ₰ delete, # space, tr transpose, caps uppercase).' },
      { term: 'Placeholder Text ("Lorem Ipsum")', meaning: 'Dummy sample text used while drafting layouts—must NEVER slip unnoticed into real final print!' },
      { term: 'Folding Dummy', meaning: 'Trimmed folded blank/mini test booklet proving NO pages print upside-down or shuffled!' },
    ],
    formulas: [
      { label: 'Double-Check High-Risk Zone List', expression: 'Headlines • Dates • Phone Numbers • Account # • Prices • Names • Web Links!', notes: 'Typos hide easiest inside giant bold display headlines because spell-checkers often skip ALL-CAPS!' },
    ],
    notes: [
      'Read printed proofs OUT LOUD backwards or line-by-line with a second fresh pair of eyes—your brain autocorrects your own writing silently!',
    ],
    sections: [
      {
        heading: 'Three Checks Every Printer Runs Before Plating',
        paragraphs: [
          '1. **Copy Check**: names, phone numbers (count 11 digits in Nigeria!), addresses, bank details, dates vs days of week. 2. **Technical Check**: 300 DPI images, 3 mm bleed, embedded fonts, CMYK. 3. **Physical Check**: print an actual-size sample to verify tiny fonts are readable and folded book pages sit right-side-up.',
        ],
      },
      {
        heading: 'Handling Post-Sign-Off Errors Professionally',
        paragraphs: [
          'If a client signed off a misspelled phone number after warning checks, liability is clear and polite reprint options stay fair. If the printer skipped proofing and swapped an old PDF, own the error promptly and reprint cleanly.',
        ],
      },
    ],
    typesList: [
      { name: 'Screen Spell & Fact Check', description: 'First fast digital sweep fixing obvious copy slips.' },
      { name: 'Printed Hard Proof', description: 'Catches giant headline typos & tiny unreadable text.' },
      { name: 'Signed Pass-for-Press', description: 'Final legal approval unlocking plate exposure.' },
    ],
    characteristics: [
      'ALWAYS check ALL-CAPS headlines letter by letter—most word processors ignore caps typos!',
      'Confirm day-of-week matches real calendar date (e.g., "Saturday, 14th June").',
    ],
    advantages: [
      'Five disciplined minutes of proofreading routinely saves hundreds of thousands of Naira.',
    ],
    disadvantages: [
      'Rushing "just print it fast!" guarantees embarrassing reprint bills.',
    ],
    table: {
      title: 'Common Standardized Proofreading Marks',
      headers: ['Symbol / Note', 'Meaning', 'Action'],
      rows: [
        ['^ (caret)', 'Insert missing text', 'Add word/letter written above'],
        ['tr', 'Transpose', 'Swap two flipped letters/words'],
        ['#', 'Insert space', 'Separate jammed words'],
        ['stet', 'Let it stand', 'Ignore marked edit; keep original'],
        ['lc / CAPS', 'Lower / Upper case', 'Match requested capitalization'],
      ],
    },
    diagram: {
      title: 'Safe Sign-Off Gate Before Mass Printing',
      ascii:
        '  [Draft PDF] ──► Fresh Eyes + 11-digit Phone Check + Folding Dummy\n' +
        '                          │\n' +
        '                          ▼\n' +
        '                 [CLIENT SIGNED PROOF]\n' +
        '                          │\n' +
        '                          ▼\n' +
        '                 [Etch Plates & Print Run!]',
      description: 'Never expose a single press plate without signed final proof approval.',
    },
    workedExamples: [
      {
        problem: 'A graphic designer rushes an urgent church flyer. Where are the 4 deadliest places printers check FIRST before approving the run?',
        steps: [
          '1. Huge headline spelling (brains skim large text blindly).',
          '2. Event date matching actual weekday on calendar.',
          '3. Exact phone number digit count (11 digits in Nigeria) & bank account number.',
          '4. Venue address & guest speaker spelling.',
        ],
        answer: 'Headlines, calendar date/day match, phone/account numbers, and names/venue.',
      },
    ],
    keyPoints: [
      'Verify EVERY date, 11-digit phone number, account number, and ALL-CAPS headline.',
      'Print a hard proof / folding dummy to confirm readability and upright page order.',
      'NEVER start mass printing without a dated client "pass-for-press" sign-off.',
    ],
    topicSummary: 'Fresh-eye proofreading, high-risk fact checks, folding dummies, and signed proofs eliminate expensive spoiled runs.',
    practiceQuestions: [
      { question: 'Why should an unrelated second person proofread artwork BEFORE exposing offset plates?', options: ['Saves ink', 'Original designers mentally autocorrect their own typos without seeing them', 'Changes RGB to CMYK', 'Faster folding'], answer: 'Original designers mentally autocorrect their own typos without seeing them', explanation: 'Fresh eyes catch missing letters and flipped digits immediately.' },
      { question: 'What is the Latin proofreading instruction "stet" written beside a crossed-out word?', options: ['Delete completely', 'Ignore the edit — let the original word stand unchanged', 'Make bold red', 'Swap words'], answer: 'Ignore the edit — let the original word stand unchanged', explanation: 'Reverses an earlier pencil correction cleanly.' },
      { question: 'What does the proofreader mark "tr" command a typesetter to do?', options: ['Trim paper', 'Transpose (swap) two reversed letters or words', 'Track wider', 'Change font'], answer: 'Transpose (swap) two reversed letters or words', explanation: 'Fixes common slips like "teh" → "the".' },
      { question: 'Why is a dated client "pass-for-press" signature vital prior to running 5,000 brochures?', options: ['To collect taxes', 'Documents explicit client approval of text, prices, and layout before ink hits paper', 'Replaces paper', 'Required by CorelDRAW'], answer: 'Documents explicit client approval of text, prices, and layout before ink hits paper', explanation: 'Protects both parties fairly against disputes.' },
      { question: 'Why do typos hide surprisingly often inside giant bold ALL-CAPS flyer headlines?', options: ['Fonts shrink automatically', 'Spell-checkers frequently skip uppercase words and eyes scan shapes quickly', 'Black ink hides letters', 'CMYK deletes vowels'], answer: 'Spell-checkers frequently skip uppercase words and eyes scan shapes quickly', explanation: 'Read every display headline letter by letter slowly.' },
      { question: 'What simple test proves NO pages in a 16-page imposed signature will print upside-down?', options: ['Weighing paper', 'Folding a miniature numbered paper dummy before plating', 'Checking GSM only', 'Sniffing ink'], answer: 'Folding a miniature numbered paper dummy before plating', explanation: 'Instantly catches flipped backs or shuffled page numbers.' },
    ],
  },
];
