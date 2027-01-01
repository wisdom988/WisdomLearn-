import type {ExtraSubjectTopic} from '../../types';

export const PRINTING_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-printing-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'Third Term',
    order: 17,
    title: 'Inks, Binding & Press Safety',
    summary: 'Safety guards on ink rollers and guillotines, pressroom ergonomics, choosing saddle-stitch vs perfect vs case binding, and fire hygiene.',
    readMinutes: 11,
    introduction:
      'Pressrooms unite spinning high-torque ink rollers, razor-sharp hydraulic guillotines, and flammable blanket washes. Pairing safe nip guards with strong appropriate binding keeps staff uninjured and textbooks lasting years.',
    definitions: [
      { term: 'Nip Point', meaning: 'The crushing pinch gap where two spinning press rollers meet—NEVER wipe rollers while spinning!' },
      { term: 'Two-Hand Guillotine Safety', meaning: 'Paper cutters requiring BOTH hands to hold spaced start buttons simultaneously so fingers cannot sit beneath the falling blade.' },
      { term: 'Saddle Stitching', meaning: 'Folding sheets over a metal ridge and driving 2 wire staples cleanly through the spine (best ≤ 64 pages).' },
      { term: 'Perfect Binding', meaning: 'Roughening folded/stacked spine edges and gluing a flat wrap-around card cover (novels, textbooks, phone books).' },
      { term: 'Case (Hardcover) Binding', meaning: 'Sewn text blocks glued into stiff cloth/board outer cases with endpapers—longest-lasting prestige binding.' },
      { term: 'Solvent Wash-Up Safety', meaning: 'Low-odour high-flash-point blanket wash used with nitrile gloves and closed metal fire-safe oily-rag bins.' },
    ],
    formulas: [
      { label: 'Saddle-Stitch Page Rule', expression: 'Total Page Count MUST Be a Multiple of 4 (e.g., 8, 12, 16, 20, 24… 64)!', notes: 'Each folded A4 sheet inside an A5 booklet creates 4 printed sides (2 front + 2 back)!' },
    ],
    notes: [
      'ALWAYS stop and lock out spinning offset cylinders BEFORE wiping ink hickeys or clearing jammed sheets—NEVER reach inside a moving nip!',
    ],
    sections: [
      {
        heading: 'Preventing Paper Cuts & Guillotine Disasters',
        paragraphs: [
          'Keep photoelectric light curtains and two-hand switches enabled on powered guillotines—never bypass them with tape or blocks! Use a wooden pushing block behind final tiny strips and never let assistants hold stacks while someone else presses "cut".',
        ],
      },
      {
        heading: 'Choosing the Right Binding for Student Books',
        paragraphs: [
          'Thin school magazines and programmes (8–64 pp) look sleek and open flat using saddle-stitching. Thick 150–400 page revision guides need perfect binding (preferably PUR glue or sewn spines so pages never pop loose!). Study workbooks love spiral/Wire-O binding so pages fold 360° flat on desks.',
        ],
      },
    ],
    typesList: [
      { name: 'Saddle-Stitch (Stapled)', description: 'Magazines, booklets, event programmes (multiple of 4 pp).' },
      { name: 'Perfect Bound (Glued Spine)', description: 'Paperback textbooks, novels, journals (flat printed spine).' },
      { name: 'Spiral / Wire-O Coil', description: 'Workbooks, calendars, manuals (lays 360° flat!).' },
    ],
    characteristics: [
      'Keep blanket wash rags in closed foot-pedal metal waste bins away from heaters.',
      'Check spine thickness carefully from exact paper GSM × page count before designing book covers.',
    ],
    advantages: [
      'Matching binding strength to page count prevents loose pages falling out mid-semester.',
    ],
    disadvantages: [
      'Saddle-stitching overly thick 120-page booklets causes severe "creep" where inner pages bulge outward.',
    ],
    table: {
      title: 'Binding Methods Quick Selection Chart',
      headers: ['Method', 'Best Page Count', 'Key Strength'],
      rows: [
        ['Saddle-Stitch', '8 – 64 pages', 'Fastest, cheapest, lies open flat'],
        ['Perfect (EVA/PUR Glue)', '48 – 500+ pages', 'Clean printable square spine'],
        ['Spiral / Comb / Wire-O', '12 – 250 pages', 'Folds 360° flat for writing/cooking'],
        ['Hardcover Case Bound', '100 – 1,000+ pages', 'Heirloom durability (library/bibles)'],
      ],
    },
    diagram: {
      title: 'Two-Hand Guillotine Safety Principle',
      ascii:
        '     [  Heavy Falling Blade  ]\n' +
        '     [  Light Safety Curtain ]\n' +
        '   ┌───────────────────────────┐\n' +
        '   │  [Btn L]         [Btn R]  │ <- Hold BOTH hands safely clear!\n' +
        '   └───────────────────────────┘',
      description: 'Both operator hands stay outside the cutting path whenever the powered knife descends.',
    },
    workedExamples: [
      {
        problem: 'A school designs a saddle-stitched prize-giving programme containing 26 pages of content. Can it be saddle-stitched cleanly as-is?',
        steps: [
          'Every folded sheet holds 4 pages, so saddle-stitch totals must be multiples of 4.',
          '26 is NOT divisible by 4 (nearest valid multiple above is 28 pages).',
          'Add 2 neat notes/sponsor/autograph pages to reach 28 exact pages (7 folded sheets).',
        ],
        answer: 'No — adjust cleanly to 28 pages (7 folded sheets × 4 pages).',
      },
    ],
    keyPoints: [
      'Never reach into spinning press roller nips or bypass guillotine two-hand safety switches.',
      'Saddle-stitched booklets MUST always be multiples of 4 pages.',
      'Keep solvent-soaked wash rags sealed in fire-safe metal bins.',
    ],
    topicSummary: 'Safety guards on rollers and guillotines paired with properly matched bindings keep pressrooms safe and books durable.',
    practiceQuestions: [
      { question: 'Why must a saddle-stitched booklet ALWAYS contain a total page count divisible by 4?', options: ['Tradition only', 'Each folded sheet creates 4 printed pages (2 front + 2 back)', 'Staples come in fours', 'Paper shrinks'], answer: 'Each folded sheet creates 4 printed pages (2 front + 2 back)', explanation: 'Incomplete sheets leave awkward loose single flaps.' },
      { question: 'Why do powered paper guillotines require holding BOTH spaced buttons simultaneously to drop the blade?', options: ['Uses less electricity', 'Keeps BOTH operator hands physically clear of the falling knife', 'Makes straighter cuts', 'Cuts slower'], answer: 'Keeps BOTH operator hands physically clear of the falling knife', explanation: 'Never tape or bypass either switch.' },
      { question: 'Which binding method lets a student workbook fold 360° flat backwards on a desk?', options: ['Perfect bound glue', 'Spiral / Wire-O coil', 'Saddle-stitch', 'Hardcover sewn'], answer: 'Spiral / Wire-O coil', explanation: 'Ideal for note-taking, lab manuals, and recipe books.' },
      { question: 'What is the crushing pinch hazard where two spinning ink rollers meet?', options: ['Gutter', 'Nip point', 'Folio', 'Bleed'], answer: 'Nip point', explanation: 'Always halt and lock out presses before cleaning rollers.' },
      { question: 'Which binding produces a neat flat printable square spine suitable for 250-page paperback textbooks?', options: ['Staple corner', 'Perfect binding', 'Saddle-stitch', 'Rubber band'], answer: 'Perfect binding', explanation: 'Milled spines bond solidly into wrap-around card covers.' },
      { question: 'Where should solvent-soaked pressroom blanket-wash rags be discarded?', options: ['Open cardboard box', 'Under paper pallets', 'Sealed foot-pedal metal waste bin', 'Inside heater'], answer: 'Sealed foot-pedal metal waste bin', explanation: 'Prevents spontaneous ignition fires.' },
    ],
  },
  {
    id: 'sss-printing-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'Third Term',
    order: 18,
    title: 'Binding: Saddle-Stitch, Perfect & Spiral',
    summary: 'Step-by-step bindery workflows: spine width calculation, signature gathering/collation, spine milling, hot-melt EVA vs PUR glue, and Wire-O sizing.',
    readMinutes: 12,
    introduction:
      'Printing flat crisp signatures is only half the book—clean bindery assembly turns loose piles into handsome textbooks whose pages stay firmly glued open after hundreds of student reads!',
    definitions: [
      { term: 'Collating / Gathering', meaning: 'Stacking folded book signatures sequentially (1, 2, 3…) checking tiny black stair-step marks along folded spines!' },
      { term: 'Collating Mark', meaning: 'Small stepped black bars stepped diagonally down signature folds; any missing or flipped section breaks the staircase visibly!' },
      { term: 'Creep (Shingling)', meaning: 'In thick saddle-stitched booklets, inner folded pages push slightly farther outward past the outer cover edge—trimmed flush afterward!' },
      { term: 'Spine Milling / Notching', meaning: 'Roughening glued book spines with teeth so molten EVA/PUR glue penetrates deeply into every single page fibre.' },
      { term: 'PUR Glue', meaning: 'Polyurethane Reactive binding adhesive—vastly stronger, more flexible, and heat-resistant than standard cheap EVA hot-melt.' },
      { term: 'Three-Knife Trimmer', meaning: 'Finishing cutter trimming head, foot, and fore-edge cleanly in one crisp pass leaving zero deckled folds.' },
    ],
    formulas: [
      { label: 'Approx. Paperback Spine Thickness', expression: 'Spine (mm) ≈ (Leaf Count) × (Single Sheet Thickness mm) + Cover Allowance', notes: 'Leaf count = Total Pages ÷ 2! Always verify with a real folded dummy stack pressed tightly!' },
    ],
    notes: [
      'Use **PUR glue** on glossy coated art-paper catalogues and heavy textbooks—standard cheap hot-melt EVA cracks loose rapidly off smooth coated paper!',
    ],
    sections: [
      {
        heading: 'Comparing EVA vs. PUR Hot-Melt Glue',
        paragraphs: [
          'Standard EVA glue melts fast and suits economical uncoated novels. However, in hot tropical shipping vans or smooth glossy magazine stock, EVA turns brittle and snaps pages free. PUR cures chemically into ultra-flexible rubbery bonds holding glossy stock rock-solid even when opened completely flat!',
        ],
      },
      {
        heading: 'Preventing Missing or Duplicate Signatures',
        paragraphs: [
          'Print tiny stepped **collating marks** along every signature’s folded spine edge. When gathered properly, all marks descend smoothly like stairs: one break, gap, or repeated step exposes a shuffled or doubled chapter instantaneously!',
        ],
      },
    ],
    typesList: [
      { name: 'Saddle-Stitching', description: 'Inset nested folded signatures + 2 wire staples + 3-side trim.' },
      { name: 'Perfect Binding', description: 'Gather side-by-side + mill spine + EVA/PUR glue + cover nip.' },
      { name: 'Plastic Comb / Wire-O', description: 'Punch spine holes + insert coil loop (ideal low-volume).' },
    ],
    characteristics: [
      'Keep paper grain strictly PARALLEL to the book spine so covers never curl stiffly.',
      'Score thick perfect-bound cover hinges (~6 mm off spine) so front covers swing open cleanly without tearing glue!',
    ],
    advantages: [
      'PUR binding lets thick gloss books open remarkably flat with zero popping sheets.',
    ],
    disadvantages: [
      'Forgotten spine creasing peels laminated covers off glued hinges quickly.',
    ],
    table: {
      title: 'Standard EVA vs. PUR Bookbinding Glues',
      headers: ['Feature', 'EVA Hot-Melt', 'PUR Adhesive'],
      rows: [
        ['Bond Strength', 'Good on uncoated bond', 'Extremely strong (even gloss!)'],
        ['Lay-Flat Opening', 'Stiff', 'Flexible — opens wide'],
        ['Heat Resistance', 'Softens in hot vans', 'High tropical heat stability'],
        ['Curing Time', 'Minutes (fast)', '12–24 hrs full moisture cure'],
      ],
    },
    diagram: {
      title: 'Diagonal Collating Check Marks on Book Spine',
      ascii:
        '   Sig1 │█   │\n' +
        '   Sig2 │ █  │   <- Unbroken stair-step confirms ALL\n' +
        '   Sig3 │  █ │      signatures present & upright!\n' +
        '   Sig4 │   █│',
      description: 'One missing or upside-down signature visibly breaks the diagonal spine stripe.',
    },
    workedExamples: [
      {
        problem: 'Estimate the spine thickness of a 200-page textbook printed on 80 GSM bond paper (single sheet caliper ≈ 0.10 mm).',
        steps: [
          'Number of physical leaves (sheets) = 200 pages ÷ 2 = 100 leaves.',
          'Inner block thickness = 100 × 0.10 mm = 10.0 mm.',
          'Add ~0.5–1.0 mm for 250–300 GSM cover + glue → Spine ≈ 10.5–11.0 mm.',
        ],
        answer: 'Approx. 10.5–11 mm spine width (always verify against an actual compressed dummy!).',
      },
    ],
    keyPoints: [
      'Leaves = Total Pages ÷ 2 when calculating paperback spine thickness.',
      'Use PUR glue for glossy coated stocks and hot tropical climates.',
      'Diagonal spine collating marks catch missing/upside-down sections instantaneously.',
    ],
    topicSummary: 'Collating marks, spine milling, PUR vs EVA glue choice, and accurate spine math yield durable tight bindings.',
    practiceQuestions: [
      { question: 'How many physical paper leaves make up a 160-page textbook?', options: ['40', '80', '160', '320'], answer: '80', explanation: 'Each physical leaf carries 2 printed pages (front & back).' },
      { question: 'Which perfect-binding adhesive is strongly preferred for glossy coated art paper and hot tropical climates?', options: ['School starch', 'PUR adhesive', 'Masking tape', 'Water paste'], answer: 'PUR adhesive', explanation: 'Resists heat softening and bonds ultra-tightly to smooth coatings.' },
      { question: 'What is the purpose of stepped black collating marks printed along signature folded spines?', options: ['Decoration', 'Exposes missing, duplicated, or flipped sections instantly when gathering', 'Staple guides', 'Bleed trims'], answer: 'Exposes missing, duplicated, or flipped sections instantly when gathering', explanation: 'Breaks the smooth diagonal staircase immediately.' },
      { question: 'Why must thick perfect-bound spines be milled/notched slightly before applying glue?', options: ['To shorten pages', 'Allows liquid adhesive to grip deep into exposed paper fibres', 'To remove colour', 'To soften covers'], answer: 'Allows liquid adhesive to grip deep into exposed paper fibres', explanation: 'Flat sealed folds peel right out without milling.' },
      { question: 'In thick saddle-stitched booklets, inner folded pages creeping slightly outward past cover edges is called:', options: ['Scumming', 'Creep (shingling)', 'Tracking', 'Picking'], answer: 'Creep (shingling)', explanation: 'Software compensation + final 3-knife trim keeps fore-edges flush.' },
      { question: 'If 1 leaf of 80 GSM paper measures 0.10 mm thick, what is the inner block thickness of 240 pages?', options: ['12 mm', '24 mm', '6 mm', '48 mm'], answer: '12 mm', explanation: '(240 ÷ 2) = 120 leaves × 0.10 mm = 12.0 mm.' },
    ],
  },
  {
    id: 'sss-printing-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'Third Term',
    order: 19,
    title: 'Cutting, Folding & Finishing',
    summary: 'Paper jogging, guillotine programming, fold types (half, tri-fold/letter, gate, Z-fold), lamination (gloss vs matte), spot UV, and embossing.',
    readMinutes: 11,
    introduction:
      'Finishing is where printed flat sheets transform into tactile memorable brochures, gleaming menus, and crisp business cards. Accurate folding panels, bubble-free lamination, and subtle Spot UV turn ordinary flyers into premium brands.',
    definitions: [
      { term: 'Jogging', meaning: 'Aligning loose paper sheets neatly flush against corner side-lays (using air/vibration table) BEFORE cutting or folding.' },
      { term: 'Tri-Fold (Roll/Letter Fold)', meaning: 'Folding an A4 brochure into 3 panels where the tucked INNER flap is ~2–3 mm narrower so it closes completely flat!' },
      { term: 'Z-Fold (Accordion)', meaning: 'Three equal zig-zag panels ideal for pocket maps and event timetables.' },
      { term: 'Lamination (Gloss / Matte)', meaning: 'Heat-bonding thin plastic film onto covers/cards shielding against water, oil, dirt, and spine tearing.' },
      { term: 'Spot UV Varnish', meaning: 'Applying clear glossy liquid varnish selectively ONLY over a logo or title atop soft velvet matte lamination!' },
      { term: 'Creasing vs. Scoring', meaning: 'Creasing compresses a smooth channel without slicing fibres; scoring shallowly cuts outer fibres—creasing prevents cracked dark ink!' },
    ],
    formulas: [
      { label: 'A4 Tri-Fold Exact Panel Math (297 mm wide)', expression: 'Inner Tuck = 97 mm  |  Centre = 100 mm  |  Outer Cover = 100 mm  (Sum = 297!)', notes: 'Making all 3 panels equal (99/99/99) causes the inner flap to buckle and refuse to close flat!' },
    ],
    notes: [
      'Always allow fresh offset ink to cure ~24 hours before thermal lamination—trapped solvent/oil fumes bubble laminated plastic films later!',
    ],
    sections: [
      {
        heading: 'Gloss vs. Matte Lamination Choice',
        paragraphs: [
          'Gloss lamination amplifies vibrant vivid food photos and menu colours while wiping clean effortlessly. Matte (or soft-touch) lamination suppresses glare, feels velvety and executive on luxury business cards, and pairs dramatically with crisp glossy **Spot UV** accents!',
        ],
      },
      {
        heading: 'Guillotine Knife Care',
        paragraphs: [
          'A dull nicked guillotine blade drags fine scratch lines down trimmed card edges and squeezes ink marks onto backs. Change blades promptly when ragged whiskers appear, and never cut wet ink or staples!',
        ],
      },
    ],
    typesList: [
      { name: 'Half-Fold (Bi-Fold)', description: 'Simple greeting cards, A4→A5 menus (4 pages).' },
      { name: 'Tri-Fold (Roll Fold)', description: 'Brochures (97 / 100 / 100 mm tucked flat).' },
      { name: 'Gatefold / Z-Fold', description: 'Maps, tourist guides, dramatic product reveals.' },
    ],
    characteristics: [
      'Matte lamination slightly dulls deep dark ink saturation—compensate mildly during prepress.',
      'Spot UV pops sharpest when applied selectively over logos contrasting matte backgrounds.',
    ],
    advantages: [
      'Laminated covers resist sweaty hands, spilled tea, and rainy bus commutes for years.',
    ],
    disadvantages: [
      'Cutting straight across staples shatters expensive steel guillotine blades instantly.',
    ],
    table: {
      title: 'Common Post-Press Finishing Enhancements',
      headers: ['Finish', 'Visual / Tactile Effect', 'Typical Product'],
      rows: [
        ['Gloss Lamination', 'Bright shiny protective film', 'Menus, flyers, book covers'],
        ['Matte Lamination', 'Smooth non-glare velvet feel', 'Corporate reports, business cards'],
        ['Spot UV', 'Raised clear shine ONLY on logo', 'Luxury invitations, covers'],
        ['Blind Emboss / Deboss', 'Raised / sunken 3D pressed shape', 'Certificates, hotel stationery'],
      ],
    },
    diagram: {
      title: 'A4 Tri-Fold (Roll Fold) Panel Widths',
      ascii:
        '   ┌──────────┬──────────┬─────────┐\n' +
        '   │  100 mm  │  100 mm  │  97 mm  │  <- Narrow flap tucks INSIDE cleanly!\n' +
        '   │  Front   │  Centre  │  Inner  │\n' +
        '   └──────────┴──────────┴─────────┘  Total = 297 mm',
      description: 'Shaving 2–3 mm off the tucked inner panel prevents ugly bowing wrinkles.',
    },
    workedExamples: [
      {
        problem: 'A student designs a 297 mm wide A4 tri-fold brochure with three equal 99 mm panels. When folded closed, the front cover bulges open awkwardly. Why?',
        steps: [
          'Cardstock thickness pushes the tucked flap slightly toward the outer hinge fold.',
          'At equal 99 mm widths, the inner panel hits the fold valley and buckles.',
          'Set panel widths to 97 mm (inner tucked) / 100 mm / 100 mm (total 297 mm).',
        ],
        answer: 'Inner tuck panel was too wide; shrink inner flap by 2–3 mm (97 / 100 / 100 mm).',
      },
    ],
    keyPoints: [
      'On A4 tri-folds, keep the inner tucked flap 2–3 mm narrower (97 / 100 / 100 mm).',
      'Wait ~24 hrs after offset printing before heat-laminating to prevent bubbling.',
      'Spot UV creates striking contrast strictly over matte lamination.',
    ],
    topicSummary: 'Accurate jogging, asymmetric tri-folds, smooth creasing, lamination, and Spot UV turn printed sheets into heirloom products.',
    practiceQuestions: [
      { question: 'Why is the inner tucked flap of an A4 roll/tri-fold brochure designed 2–3 mm narrower (97 mm) than the outer panels (100 mm)?', options: ['Printer mistake', 'Allows paper thickness to tuck neatly inside without buckling the front cover', 'Saves huge money', 'Hides bleed'], answer: 'Allows paper thickness to tuck neatly inside without buckling the front cover', explanation: 'Guarantees completely flat crisp folded brochures.' },
      { question: 'What post-press finish applies shiny clear gloss selectively ONLY over a logo atop a soft matte laminated card?', options: ['Half-fold', 'Spot UV varnish', 'Perforation', 'Jogging'], answer: 'Spot UV varnish', explanation: 'Contrast between matte background and glossy highlights feels premium.' },
      { question: 'Why should freshly offset-printed coated sheets dry ~24 hours before thermal lamination?', options: ['To cool down', 'Un-cured oil/solvent vapours otherwise lift bubbles beneath laminated plastic', 'To fade ink', 'Saves power'], answer: 'Un-cured oil/solvent vapours otherwise lift bubbles beneath laminated plastic', explanation: 'Ensures permanent smooth adhesion.' },
      { question: 'Aligning loose paper sheets neatly square against a straight corner stop before cutting is called:', options: ['Jogging', 'Creep', 'Imposition', 'Kerning'], answer: 'Jogging', explanation: 'Prevents skewed diagonal cuts across tall stacks.' },
      { question: 'Which fold style zig-zags into three equal panels like an accordion for pocket campus maps?', options: ['Gate fold', 'Z-fold (accordion fold)', 'Half fold', 'Roll fold'], answer: 'Z-fold (accordion fold)', explanation: 'Opens effortlessly flat both directions.' },
      { question: 'What happens if a guillotine operator accidentally trims through hidden metal wire staples?', options: ['Sharpens blade', 'Chips/destroys the precision steel guillotine knife immediately', 'Cleans ink', 'Zero harm'], answer: 'Chips/destroys the precision steel guillotine knife immediately', explanation: 'Remove staples completely before placing stacks on cutters.' },
    ],
  },
  {
    id: 'sss-printing-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'Third Term',
    order: 20,
    title: 'Pressroom Safety & Waste Recycling',
    summary: 'Noise/hearing care, lifting heavy paper pallets ergonomically, chemical ventilation, recycling trim offcuts, vegetable inks, and e-waste toner care.',
    readMinutes: 10,
    introduction:
      'High-speed offset presses roar above safe hearing levels, pallets of A1 paper weigh hundreds of kilos, and guillotines generate mountains of white trim strips! Smart safety and recycling turn waste into savings and keep crews healthy.',
    definitions: [
      { term: 'Hearing Protection (Ear Muffs)', meaning: 'Worn whenever noisy offset/folding machines exceed safe ~85 dB over an 8-hour shift.' },
      { term: 'Safe Lifting Ergonomics', meaning: 'Bending knees, keeping back straight, and splitting heavy 500-sheet reams—use pallet jacks for whole loads!' },
      { term: 'Trim Offcut Recycling', meaning: 'Collecting clean white guillotine trim strips separately for local pulp mills, note pads, and school scratchbooks!' },
      { term: 'Aluminium Plate Recycling', meaning: 'Used offset CTP plates are 100% recyclable high-grade scrap aluminium—revenue stream for print houses!' },
      { term: 'Vegetable / Soy-Based Inks', meaning: 'Low-VOC renewable printing inks releasing far fewer harsh fumes and easing paper de-inking.' },
      { term: 'Spent Toner Cartridge Care', meaning: 'Returning or recycling empty cartridges instead of cracking toxic fine carbon dust open into trash bins.' },
    ],
    formulas: [
      { label: 'Core Printshop Waste Hierarchy', expression: 'Prevent Spoilage → Reuse Offcuts (Pads!) → Recycle Paper/Al Plates → Safe Disposal', notes: 'Cutting make-ready waste sheets saves money directly AND shrinks landfill volume!' },
    ],
    notes: [
      'Avoid stacking tall pallets of smooth glossy coated paper carelessly—they slide like ice packs without cross-wrapping or anti-slip sheets!',
    ],
    sections: [
      {
        heading: 'Turning Pressroom Waste Into Bonus Revenue',
        paragraphs: [
          'Nigerian print houses routinely bundle wide clean guillotine offcuts straight into glued memo notepads or sell white trim bales to paper mills, while selling spent aluminium offset plates back to metal recyclers!',
        ],
      },
      {
        heading: 'Air Quality & Ergonomic Hygiene',
        paragraphs: [
          'Keep anti-set-off spray hoods clean and avoid eating sandwiches at ink-stained press consoles—always scrub ink/solvents off hands with proper industrial hand cleaner before meals.',
        ],
      },
    ],
    typesList: [
      { name: 'Noise & Back Safety', description: 'Ear protection >85 dB; pallet trucks for heavy stacks.' },
      { name: 'Clean Offcut Reuse', description: 'Turn spare white borders into school jotters & receipt pads.' },
      { name: 'Aluminium Plate Scrap', description: 'Sell spent CTP plates directly to certified recyclers.' },
    ],
    characteristics: [
      'Mixed coloured/laminated plastic scraps contaminate pure white recyclable paper bales—sort separately!',
      'Pressroom floors stay oil-free to eliminate nasty slip injuries near moving rollers.',
    ],
    advantages: [
      'Recycling cuts material disposal fees while funding tea/welfare funds or shop bonuses.',
    ],
    disadvantages: [
      'Ignoring ear protection causes permanent painless noise-induced hearing loss over years.',
    ],
    table: {
      title: 'Printshop Waste Streams & Safe Handling',
      headers: ['Waste Material', 'Hazard If Mishandled', 'Smart Reuse / Disposal'],
      rows: [
        ['Clean white trim strips', 'Wasted money / landfill', 'Glue into memo pads / pulp bale'],
        ['Used aluminium CTP plates', 'Sharp cut edges', 'Stack neatly → metal recycler'],
        ['Oily blanket wash rags', 'Spontaneous fire risk', 'Closed metal fire bin → licensed pickup'],
        ['Empty laser toner units', 'Breathable fine powder', 'Refill / vendor return programme'],
      ],
    },
    diagram: {
      title: 'Zero-Waste Printshop Sorting Flow',
      ascii:
        '  [White Offcuts]   ──► Memo Pads / Pulp Mills\n' +
        '  [Used Al Plates]  ──► Aluminium Recyclers (Cash!)\n' +
        '  [Oily Wash Rags]  ──► Closed Fire-Safe Metal Bin',
      description: 'Sorting clean paper, metal plates, and chemical rags keeps shops clean, safe, and profitable.',
    },
    workedExamples: [
      {
        problem: 'A print shop finishes trimming 5,000 A4 magazines leaving clean 100 × 297 mm white side strips plus 40 spent aluminium offset plates. What is the smartest plan?',
        steps: [
          'Keep clean un-laminated white strips separate from glossy foil scrap → pad-glue into branded memo pads for free client gifts or sell to pulp mills.',
          'Bundle flat sharp aluminium plates safely → sell to licensed scrap aluminium recyclers.',
        ],
        answer: 'Turn clean white strips into memo pads/bales and recycle used aluminium plates for revenue.',
      },
    ],
    keyPoints: [
      'Protect hearing above ~85 dB and lift heavy reams with knees bent (use pallet jacks).',
      'Sort pure white paper offcuts separately from laminated plastic scraps.',
      'Recycle spent aluminium offset plates and seal solvent rags safely.',
    ],
    topicSummary: 'Ergonomic lifting, hearing care, sorted paper/plate recycling, and low-VOC inks keep printshops healthy and sustainable.',
    practiceQuestions: [
      { question: 'Why should pure clean white paper trim strips be separated from plastic-laminated scraps?', options: ['Better colour', 'Plastic film contaminates pure paper pulp recycling streams', 'Saves staples', 'Dries faster'], answer: 'Plastic film contaminates pure paper pulp recycling streams', explanation: 'Clean un-laminated offcuts yield high recyclable pulp value.' },
      { question: 'Which spent pressroom material is 100% recyclable high-value metal scrap?', options: ['Wet cardboard', 'Used aluminium offset CTP plates', 'Carbon dust', 'Ink skin'], answer: 'Used aluminium offset CTP plates', explanation: 'Provides extra revenue and slashes landfill waste.' },
      { question: 'At roughly what continuous sound level in noisy pressrooms should hearing protection (ear muffs/plugs) be worn?', options: ['30 dB', '50 dB', '85 dB and above', '150 dB only'], answer: '85 dB and above', explanation: 'Long shifts above 85 dB cause permanent gradual hearing loss.' },
      { question: 'What ergonomic habit protects printers’ backs when lifting heavy paper pallets?', options: ['Twist waist sharply', 'Split stacks smaller, bend knees keeping back straight, use pallet jacks', 'Yank fast one-handed', 'Carry on neck'], answer: 'Split stacks smaller, bend knees keeping back straight, use pallet jacks', explanation: 'Prevents severe lumbar disc injuries.' },
      { question: 'Why are soy/vegetable-based offset inks gaining popularity over petroleum inks?', options: ['Zero colour', 'Lower toxic VOC emissions and easier paper de-inking during recycling', 'Never dry', 'Heavier weight'], answer: 'Lower toxic VOC emissions and easier paper de-inking during recycling', explanation: 'Safer pressroom air and greener lifecycle.' },
      { question: 'Why must dirty oily blanket-wash solvent NEVER be dumped down street gutters?', options: ['Stains asphalt only', 'Explosive vapours and toxic pollution contaminate soil and boreholes', 'Freezes water', 'Attracts birds'], answer: 'Explosive vapours and toxic pollution contaminate soil and boreholes', explanation: 'Collect spent solvents safely for authorized disposal.' },
    ],
  },
  {
    id: 'sss-printing-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'Third Term',
    order: 21,
    title: 'Quality Control & Print Defects',
    summary: 'Using magnifying loupes, inspecting colour bars, spotting hickeys, ghosting, slurring, picking, dot gain, moiré patterns, and batch sampling.',
    readMinutes: 12,
    introduction:
      'High-end brands reject whole cartons if skin tones turn green or text blurs slightly! Checking sample sheets periodically under balanced daylight with a 10× magnifying loupe catches drifting defects before 5,000 sheets spoil.',
    definitions: [
      { term: 'Linen Tester (10× Loupe)', meaning: 'Pocket magnifying glass inspecting tiny CMYK halftone dot sharpness and crosshair registration lines.' },
      { term: 'Hickey', meaning: 'Tiny printed circular donut speck (solid dot ringed by white halo) caused by a stray dust flake or dried ink skin on the plate.' },
      { term: 'Dot Gain', meaning: 'Wet ink spreading slightly on absorbent paper making mid-tone photos look darker/heavier than the screen proof.' },
      { term: 'Ghosting', meaning: 'Faint pale shadow repetition of a bold headline/box appearing elsewhere on the same sheet due to ink starvation.' },
      { term: 'Moiré Pattern', meaning: 'Ugly distracting wavy plaid/fish-scale interference pattern from clashing halftone screen angles!' },
      { term: 'Pull-Sheet Sampling', meaning: 'Pulling 1 inspection sheet every 250–500 impressions to verify colour, register, and cleanliness stay constant.' },
    ],
    formulas: [
      { label: 'Balanced Standard Viewing Light', expression: 'Inspect Print Colours Under D50 (~5,000 K Daylight Booth) — Not Yellow Bulbs!', notes: 'Warm indoor bulbs hide subtle yellow/green ink cast shifts completely!' },
    ],
    notes: [
      'Spot-check the **first good sheet**, then every **250–500 sheets**, keeping approved signed reference right beside the console!',
    ],
    sections: [
      {
        heading: 'Fast Pressroom Defect Fixes',
        paragraphs: [
          'See **hickeys** (white-ringed specks)? Stop press, pick dust/dried crust off blanket gently, keep clean anti-skin habits. See **slurring** (smudged oval dots)? Tighten loose blanket tension or drop excessive impression pressure. See **picking** (tiny white paper tears)? Lower ink tack slightly or switch smoother stronger stock.',
        ],
      },
      {
        heading: 'Preventing Ugly Moiré Interference',
        paragraphs: [
          'CMYK screens rotate at exact fixed angles (e.g., C 15°, M 75°, Y 0°, K 45°). Scanning an ALREADY printed magazine photo without descreening creates jarring wavy moiré ripples—always source original continuous-tone digital photos!',
        ],
      },
    ],
    typesList: [
      { name: 'Dust / Ink Defects', description: 'Hickeys (donut specks), scumming, set-off smudging.' },
      { name: 'Mechanical Defects', description: 'Misregistration, slurring, doubling, skewed trims.' },
      { name: 'Colour / Screening', description: 'Dot gain, ghosting, wavy moiré patterns.' },
    ],
    characteristics: [
      'Always hold printed sheets flat under even D50 lighting beside the signed proof.',
      'Checking printed registration crosshairs with a 10× loupe takes only 3 seconds!',
    ],
    advantages: [
      'Catching defects at sheet #250 saves 4,750 expensive sheets from the shredder.',
    ],
    disadvantages: [
      'Wait until job completion to look inside boxes → total financial wipeout!',
    ],
    table: {
      title: 'Quick Print Defect Diagnostic Guide',
      headers: ['Defect Name', 'Visual Clue', 'Root Cause'],
      rows: [
        ['Hickey', 'Dark speck ringed by white halo', 'Dust flake / dry ink skin on blanket'],
        ['Misregistration', 'Colour halos around fine edges', 'Shifted plate / loose sheet feed'],
        ['Dot Gain', 'Photos darker & muddier than proof', 'Ink spread on absorbent paper'],
        ['Ghosting', 'Faint repeated pale box image', 'Roller ink starvation on heavy solids'],
        ['Moiré', 'Wavy plaid interference ripples', 'Clashing screen angles / rescanned print'],
      ],
    },
    diagram: {
      title: 'Print Inspection Magnifier Loupe Check',
      ascii:
        '   Registration Mark:   (+)  <- Crisp single cross = PERFECT!\n' +
        '                        (‡)  <- Double colour cross = ADJUST!\n' +
        '   Hickey Defect:       (●)  <- Stray dust crumb stops ink ring',
      description: 'Ten-times loupe checks turn invisible micro-flaws crystal clear immediately.',
    },
    workedExamples: [
      {
        problem: 'Halfway through printing 4,000 food labels, tiny white-ringed dark specks suddenly appear in the same spot on every sheet. Diagnose and cure.',
        steps: [
          'Identical spot repeating every sheet = classic **hickey** stuck on plate or rubber blanket!',
          'Safely stop press, inspect cylinder/blanket at matching spot, wipe away stray dust crumb or dried ink crust with clean damp lint-free cloth.',
          'Restart and verify clean test sheet.',
        ],
        answer: 'Hickey caused by stuck dust/dried ink skin on plate or blanket; safely stop press and clean spot.',
      },
    ],
    keyPoints: [
      'Pull inspection sheets every 250–500 impressions and check with a 10× loupe.',
      'Hickey = donut speck from dust; Moiré = wavy angle clash; Ghosting = ink starvation.',
      'Compare finished colour under neutral D50 daylight beside the signed proof.',
    ],
    topicSummary: 'Loupe checks, D50 daylight comparisons, and periodic pull-sheet sampling keep large print runs razor-sharp.',
    practiceQuestions: [
      { question: 'What tiny circular defect shows a dark dot surrounded by a blank white halo repeating in the same spot?', options: ['Moiré', 'Hickey', 'Ghosting', 'Dot gain'], answer: 'Hickey', explanation: 'Caused by a stray speck of dust or dry ink skin on blanket/plate.' },
      { question: 'What wavy plaid interference pattern appears when scanning an already-printed magazine photo without descreening?', options: ['Scumming', 'Moiré pattern', 'Set-off', 'Kerning'], answer: 'Moiré pattern', explanation: 'Conflicting halftone dot grids clash visually.' },
      { question: 'Which pocket optical tool checks crisp registration crosshairs and halftone dot shape on press sheets?', options: ['Chalk line', '10× Linen tester (magnifying loupe)', 'Try square', 'Wire card'], answer: '10× Linen tester (magnifying loupe)', explanation: 'Exposes tiny plate misalignments instantaneously.' },
      { question: 'What happens when wet ink spreads outward slightly inside porous uncoated stock making photos look darker?', options: ['Dot gain', 'Hickey', 'Picking', 'Bleed'], answer: 'Dot gain', explanation: 'Compensated gently during prepress colour profiling.' },
      { question: 'Which lighting standard reveals TRUE neutral print colours without warm yellow bulb deception?', options: ['Dim candlelight', 'D50 (~5,000 K) neutral daylight viewing booth', 'Neon purple lamp', 'Orange streetlamp'], answer: 'D50 (~5,000 K) neutral daylight viewing booth', explanation: 'Global graphic-arts colour match standard.' },
      { question: 'How often should an offset press operator pull a random sheet to inspect during a long 5,000-sheet run?', options: ['Never until finished', 'Sheet #1 only', 'Every ~250–500 impressions', 'Every 10,000 sheets'], answer: 'Every ~250–500 impressions', explanation: 'Catches drifting water/ink shifts early before massive waste.' },
    ],
  },
  {
    id: 'sss-printing-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'Third Term',
    order: 22,
    title: 'Costing & Estimating Print Jobs',
    summary: 'Calculating press sheets needed (N-up + make-ready spoilage), CTP plate fees, ink/lamination/binding rates, power/overhead, and fair markup.',
    readMinutes: 12,
    introduction:
      'Estimating print jobs accurately prevents costly under-bidding! Remembering oversized press sheet math, extra make-ready test sheets, plate counts, and bindery finishing guarantees every contract earns reliable profit.',
    definitions: [
      { term: 'Make-Ready / Spoilage Allowance', meaning: 'Extra blank press sheets (typically 5–10% or +50–150 sheets) sacrificed aligning ink, colour, and folds BEFORE good run counts!' },
      { term: 'Impressions', meaning: 'Total sheet passes through press (double-sided job on 500 sheets = 1,000 impressions!).' },
      { term: 'Plate Count (CMYK)', meaning: 'Number of aluminium CTP plates needed: 4 plates (one-sided) or 8 plates (double-sided sheetwise!).' },
      { term: 'Ream', meaning: 'Standard commercial paper bundle of 500 flat sheets.' },
      { term: 'Unit Cost Per Copy', meaning: 'Total job price divided by total finished quantity—falls sharply at higher offset runs!' },
      { term: 'Outsourced Finishing', meaning: 'Including realistic external fees if laminating, foil stamping, or die-cutting leaves your shop.' },
    ],
    formulas: [
      { label: 'Press Sheets Required Formula', expression: 'Press Sheets = (Qty ÷ N-Up) + Make-Ready Spoilage Sheets', notes: 'Convert total Press Sheets ÷ 500 to find exact Reams of stock to buy!' },
    ],
    notes: [
      'Double-check whether a 2-sided job needs **8 plates** (sheetwise: different front/back) or **4 plates** (work-and-turn on larger sheet!)—that difference saves big money!',
    ],
    sections: [
      {
        heading: 'Six Core Cost Buckets in Every Print Quote',
        paragraphs: [
          '1. **Pre-Press**: design/typesetting, proofing, CTP plates. 2. **Stock**: paper/card reams + spoilage. 3. **Press Run**: impressions, ink, generator/power. 4. **Post-Press**: cut, fold, bind, laminate, Spot UV, numbering. 5. **Packing & Delivery**. 6. **Overhead + Profit Margin**.',
        ],
      },
      {
        heading: 'Why Small Quantities Look "Expensive Per Piece"',
        paragraphs: [
          'Clients often ask why 500 flyers cost ₦80 each while 2,000 cost only ₦35 each! Fixed setup costs (4 plates, wash-up, make-ready sheets) stay identical regardless of run length—more copies simply spread fixed cost thinner.',
        ],
      },
    ],
    typesList: [
      { name: 'Fixed Setup Costs', description: 'Design, proof, plates, make-ready sheets, wash-up.' },
      { name: 'Variable Run Costs', description: 'Paper stock, ink, laminate film, binding wire/glue.' },
      { name: 'Margin & Validity', description: 'Overhead + profit % + 7–14 day quote expiry.' },
    ],
    characteristics: [
      'One standard ream always contains exactly 500 sheets.',
      'Always quote two quantity options (e.g., 1,000 vs 2,500) so clients see bulk savings immediately!',
    ],
    advantages: [
      'Clear itemized estimates win school, corporate, and publishing contracts smoothly.',
    ],
    disadvantages: [
      'Forgetting make-ready spoilage leaves delivered counts 150 books short of contract!',
    ],
    table: {
      title: 'Sample Print Job Cost Worksheet (2,000 A5 Flyers, 4-up on A3)',
      headers: ['Cost Item', 'Basis', 'Note'],
      rows: [
        ['A3 Press Sheets', '2,000 ÷ 4 = 500 net (+100 waste)', '600 sheets total (1.2 reams)'],
        ['CTP Plates (CMYK)', '4 plates (1-sided) / 8 (2-sided)', 'Fixed setup cost'],
        ['Press + Ink + Power', 'Impressions + generator fuel', 'Variable run cost'],
        ['Trimming & Packing', 'Guillotine + shrink boxes', 'Post-press finish'],
      ],
    },
    diagram: {
      title: 'Why Unit Price Drops as Quantity Rises',
      ascii:
        '  Cost/Copy\n' +
        '    High |\\  (Fixed Plates + Make-Ready split over few copies!)\n' +
        '         | \\__\n' +
        '    Low  |    ‾‾‾‾‾‾‾‾‾ (Bulk volume spreads setup super thin!)\n' +
        '         +──────────────────► Quantity (100 → 1,000 → 10,000)',
      description: 'Offset shines brightest once setup costs divide across thousands of identical prints.',
    },
    workedExamples: [
      {
        problem: 'A client orders 4,000 A5 flyers printed 4-up on A3 sheets. Allowing 10% make-ready spoilage, how many total A3 press sheets must be pulled from stock?',
        steps: [
          'Net A3 sheets = 4,000 ÷ 4 = 1,000 sheets.',
          'Add 10% spoilage = 1,000 × 1.10 = 1,100 A3 sheets (2.2 reams).',
        ],
        answer: '1,100 A3 press sheets (order 2.5 or 3 full reams keeping spares).',
      },
    ],
    keyPoints: [
      'One commercial ream of paper = 500 flat sheets.',
      'Always add make-ready spoilage sheets (5–10% or +50–150) BEFORE ordering stock.',
      'Fixed setup costs (plates, make-ready) explain why unit costs drop sharply on bigger runs.',
    ],
    topicSummary: 'Accurate N-up sheet math, spoilage allowances, plate counts, and finishing fees build profitable print estimates.',
    practiceQuestions: [
      { question: 'How many flat sheets of paper are inside one standard commercial REAM?', options: ['100', '250', '500', '1,000'], answer: '500', explanation: 'Universal international paper packaging unit.' },
      { question: 'Why must extra "make-ready" spoilage sheets always be added when ordering stock for offset runs?', options: ['For gift wrapping', 'Some sheets get consumed aligning colour, water, registration, and folds before good copies start', 'To inflate reams', 'To hide typos'], answer: 'Some sheets get consumed aligning colour, water, registration, and folds before good copies start', explanation: 'Prevents short deliveries below client order count.' },
      { question: 'Printing 2,400 A5 flyers fitted 4-up onto SRA3 sheets requires how many NET press sheets (before waste)?', options: ['400', '600', '1,200', '2,400'], answer: '600', explanation: '2,400 ÷ 4 = 600 sheets.' },
      { question: 'How many aluminium CTP plates are normally required for a full-colour (CMYK) double-sided sheetwise job?', options: ['2', '4', '8', '16'], answer: '8', explanation: '4 plates for front (CMYK) + 4 plates for back (CMYK).' },
      { question: 'Why does the unit cost per flyer fall sharply when printing 5,000 instead of 500 on an offset press?', options: ['Paper turns free', 'Fixed setup costs (plates, make-ready) divide across 10× more copies', 'Ink disappears', 'Tax drops to zero'], answer: 'Fixed setup costs (plates, make-ready) divide across 10× more copies', explanation: 'Classic economies of scale.' },
      { question: 'What is total press IMPRESSIONS for running 1,000 sheets printed on BOTH front and back?', options: ['500', '1,000', '2,000', '4,000'], answer: '2,000', explanation: '1,000 front passes + 1,000 back passes = 2,000 impressions.' },
    ],
  },
  {
    id: 'sss-printing-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'Third Term',
    order: 23,
    title: 'Copyright & Ethical Publishing',
    summary: 'Nigerian Copyright Act basics, ISBN book numbers, piracy risks, font/stock-photo licensing, defamation/fake IDs, and ethical printer responsibility.',
    readMinutes: 11,
    introduction:
      'Printers hold immense legal trust! Reproducing pirated textbooks, forging banknotes/certificates, or printing defamatory leaflets destroys businesses and triggers harsh criminal penalties under Nigerian law.',
    definitions: [
      { term: 'Copyright', meaning: 'Legal protection granting authors, artists, and publishers exclusive rights over copying, selling, and adapting their original work.' },
      { term: 'Book Piracy', meaning: 'Illegally copying and selling copyrighted textbooks/novels without author permission—robs creators and breaks the law!' },
      { term: 'ISBN', meaning: 'International Standard Book Number (13 digits) uniquely identifying every published book edition worldwide (issued in Nigeria via National Library).' },
      { term: 'Royalty / Licensing', meaning: 'Fair fee paid to authors, photographers, or font designers for legal permission to publish their work.' },
      { term: 'Public Domain / Creative Commons', meaning: 'Works free to share/use legally according to clear owner license conditions (e.g., attribution).' },
      { term: 'Forgery / Counterfeiting', meaning: 'Illegal printing of fake currency, university transcripts, IDs, or fake NAFDAC drug labels—serious federal crime!' },
    ],
    formulas: [
      { label: 'Ethical Printshop Golden Test', expression: 'Own It? Licensed It? Permission Letter? Legal Purpose? → ONLY THEN Print!', notes: 'Politely refuse suspicious un-verified certificates, seals, currency scans, or pirated textbook PDFs!' },
    ],
    notes: [
      'In Nigeria, the **Nigerian Copyright Commission (NCC)** enforces anti-piracy laws, and the **National Library of Nigeria** issues official ISBNs and ISSNs.',
    ],
    sections: [
      {
        heading: 'Font, Photo & Stock Asset Ethics',
        paragraphs: [
          'Pulling watermarked photos straight off Google Images exposes both printer and client to lawsuits! Always use properly purchased stock photos, original client photography, or verified free-for-commercial-use licenses.',
        ],
      },
      {
        heading: 'Refusing Counterfeit & Harmful Jobs',
        paragraphs: [
          'Verify official letterheads before printing security receipts, exam scripts, event wristbands, or branded medicine labels. Printing counterfeit drug packaging endangers innocent Nigerian lives directly!',
        ],
      },
    ],
    typesList: [
      { name: 'Copyright & ISBN', description: 'Protects original books, art, photos, music scores.' },
      { name: 'Commercial Asset Licenses', description: 'Legal rights for fonts, icons, vectors, photography.' },
      { name: 'Security Print Verification', description: 'Stops fake IDs, fake labels, and stolen trademarks.' },
    ],
    characteristics: [
      'ISBN = Books (13 digits); ISSN = Magazines/Journals/Newspapers (8 digits).',
      'Always keep written client ownership indemnity clauses on quotation forms.',
    ],
    advantages: [
      'Ethical reputable print houses win long-term bank, government, and publisher contracts!',
    ],
    disadvantages: [
      'One illegal piracy raid shuts presses down permanently with seized machinery and court fines.',
    ],
    table: {
      title: 'Key Publishing Identifiers & Nigerian Bodies',
      headers: ['Identifier / Body', 'Purpose', 'Applies To'],
      rows: [
        ['ISBN (13 digits)', 'Unique global book edition code', 'Textbooks, novels, monographs'],
        ['ISSN (8 digits)', 'Unique serial periodical code', 'Magazines, newspapers, journals'],
        ['NCC', 'Enforces copyright & fights piracy', 'Nigeria creative/print industries'],
        ['National Library', 'Issues ISBN/ISSN & legal deposit', 'All Nigerian publishers'],
      ],
    },
    diagram: {
      title: 'Legal Check Before Accepting Any Print File',
      ascii:
        '  [Incoming Job] ──► Original / Licensed? ──► NO ──► Politely Refuse!\n' +
        '                            │\n' +
        '                           YES (Verified Client/Author)\n' +
        '                            ▼\n' +
        '                    [Sign Proof & Print Ethically!]',
      description: 'Saying no to pirated or forged orders protects staff, equipment, and reputation.',
    },
    workedExamples: [
      {
        problem: 'A walk-in customer asks your shop to photocopy and bind 300 copies of a bestselling WAEC Chemistry textbook to sell cheaply outside a school. What should you do?',
        steps: [
          'Mass-copying and selling a copyrighted textbook without publisher permission is **book piracy** (criminal offence under the Nigerian Copyright Act).',
          'Politely decline the order and explain the law; offer instead to print original school worksheets or custom notebooks written by teachers.',
        ],
        answer: 'Politely refuse — unauthorized mass reproduction of copyrighted books is illegal piracy.',
      },
    ],
    keyPoints: [
      'Mass-copying textbooks without permission is illegal piracy enforced by the NCC.',
      'ISBN identifies books (13 digits); ISSN identifies serial magazines/journals.',
      'Never print forged certificates, IDs, trademarks, or counterfeit drug labels.',
    ],
    topicSummary: 'Respecting copyright, ISBN registration, licensed assets, and anti-counterfeit integrity builds lasting trusted presses.',
    practiceQuestions: [
      { question: 'Which unique 13-digit number identifies a published book edition worldwide (issued in Nigeria by the National Library)?', options: ['ISSN', 'ISBN', 'GSM', 'DPI'], answer: 'ISBN', explanation: 'International Standard Book Number tracks titles globally.' },
      { question: 'Which Nigerian agency enforces copyright laws and investigates illegal book piracy?', options: ['FRSC', 'Nigerian Copyright Commission (NCC)', 'COREN', 'NEMA'], answer: 'Nigerian Copyright Commission (NCC)', explanation: 'Protects authors, artists, and legitimate publishers.' },
      { question: 'What is the ethical and legal risk of pulling random copyrighted photos off Google for a commercial billboard?', options: ['Zero risk', 'Copyright infringement lawsuits and loss of client trust', 'Brighter ink', 'Higher DPI'], answer: 'Copyright infringement lawsuits and loss of client trust', explanation: 'Always use original, licensed, or commercial-free images.' },
      { question: 'Which code identifies recurring serial publications like magazines and academic journals?', options: ['ISBN', 'ISSN', 'EAN-8 only', 'CMYK'], answer: 'ISSN', explanation: 'International Standard Serial Number (8 digits).' },
      { question: 'What MUST a responsible printshop do if asked to reproduce fake university transcripts or counterfeit drug labels?', options: ['Charge double price', 'Print quietly at night', 'Refuse immediately — forgery is a serious crime risking lives', 'Blur the watermark'], answer: 'Refuse immediately — forgery is a serious crime risking lives', explanation: 'Counterfeiting destroys integrity and triggers arrest.' },
      { question: 'Content whose creator expressly permits free commercial reuse without fees is typically licensed as:', options: ['Public Domain / CC-0', 'Pirated', 'Counterfeit', 'Top Secret'], answer: 'Public Domain / CC-0', explanation: 'Always double-check exact attribution requirements.' },
    ],
  },
  {
    id: 'sss-printing-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'Third Term',
    order: 24,
    title: 'Modern Print Business Opportunities',
    summary: 'Packaging boom, custom merch/screen printing, digital print-on-demand, book publishing, wide-format signage, online orders, and Nigerian careers.',
    readMinutes: 11,
    introduction:
      'Far from dying out in the digital age, **packaging, signage, branded merch, labels, and print-on-demand books** are booming across Nigeria’s growing e-commerce, food, and creative economy!',
    definitions: [
      { term: 'Print-on-Demand (POD)', meaning: 'Printing single or tiny batches of books ONLY after a customer orders—eliminates giant unsold warehouse stacks!' },
      { term: 'Custom Packaging & Labels', meaning: 'Food pouches, soap cartons, cosmetics stickers, and courier mailer boxes powering Nigerian SME brands.' },
      { term: 'Branding & Merchandise', meaning: 'Screen-printed T-shirts, heat-pressed hoodies, dye-sub mugs, tote bags, and event roll-up banners.' },
      { term: 'Web-to-Print', meaning: 'Online portals where clients upload PDFs, pay digitally, and pick up finished flyers effortlessly.' },
      { term: 'Wide-Format Signage', meaning: '3D acrylic lit signboards, shopfront vinyl wraps, event backdrops, and reflective road signs.' },
      { term: 'Niche Specialization', meaning: 'Focusing deeply on one high-value market (e.g., luxury wedding suites or NAFDAC-ready food labels) instead of fighting price wars.' },
    ],
    formulas: [
      { label: 'Print Entrepreneur Success Formula', expression: 'Quality Proofing + Fast Delivery + Niche Focus + Repeat B2B Clients = Growth!', notes: 'One loyal bakery or school ordering monthly beats 100 one-off stressed flyers!' },
    ],
    notes: [
      'Students can start tiny with ZERO giant offset press—partner with trade wholesalers ("print brokering") while building design, client, and finishing skills first!',
    ],
    sections: [
      {
        heading: 'Where Print Demand Keeps Rising Fastest in Nigeria',
        paragraphs: [
          'Every new restaurant needs kraft delivery bags and branded cups; every online boutique needs thank-you cards and custom boxes; every skincare/spice startup needs crisp waterproof NAFDAC-compliant bottle labels; and every school orders ID cards, badges, uniforms, and yearbooks annually!',
        ],
      },
      {
        heading: 'Career & Study Pathways',
        paragraphs: [
          'Combine SSS Printing Craft Practice with Visual Arts, ICT, and Marketing to enter Polytechnics (ND/HND Printing Technology—e.g., Yabatech!), Universities (Graphic Design/Industrial Design), packaging multinationals, prepress studios, or launch your own digital print & branding hub.',
        ],
      },
    ],
    typesList: [
      { name: 'Food & SME Packaging', description: 'Cartons, stickers, labels, branded delivery bags.' },
      { name: 'Apparel & Merch Studio', description: 'Screen print, DTF transfers, sublimation mugs/jerseys.' },
      { name: 'Digital Hub & Signage', description: 'Cards, books POD, acrylic LED signs, car wraps.' },
    ],
    characteristics: [
      'DTF (Direct-to-Film) transfers let tiny shops decorate any cotton/poly shirt vividly.',
      'Reputation for honest deadlines wins lucrative corporate/agency retainers.',
    ],
    advantages: [
      'Low barrier to enter as a graphic designer / print broker, scaling up smoothly into equipment ownership.',
    ],
    disadvantages: [
      'Competing solely on cheapest price triggers razor-thin margins and burnt-out crews.',
    ],
    table: {
      title: 'High-Demand Print Business Niches in Nigeria',
      headers: ['Niche Market', 'Starter Gear Needed', 'Repeat Buyers'],
      rows: [
        ['Bottle Labels & Stickers', 'Vector design + roll cutter/partner', 'Food, soap & drink SMEs'],
        ['Branded Tees & Jerseys', 'Heat press + DTF / screen frame', 'Schools, churches, events'],
        ['ID Cards & School Yearbooks', 'Design PC + laser/PVC card printer', 'Schools, banks, NGOs'],
        ['Wide-Format Signage', 'Plotter + vinyl / eco-solvent', 'Shops, pharmacies, estates'],
      ],
    },
    diagram: {
      title: 'Low-Capital Growth Ladder for Print Entrepreneurs',
      ascii:
        '  Graphic Design + Proofing Skills\n' +
        '              │\n' +
        '              ▼\n' +
        '  Print Brokering (outsource press, keep quality margin!)\n' +
        '              │\n' +
        '              ▼\n' +
        '  Own Studio (Heat press / Digital / Packaging Finishing!)',
      description: 'You do not need millions upfront to launch a profitable ethical printing brand.',
    },
    workedExamples: [
      {
        problem: 'A young graduate has strong CorelDRAW/Illustrator skills and modest savings, wanting recurring monthly income without buying a costly offset machine. Suggest a smart niche.',
        steps: [
          'Target small food/skincare SMEs needing crisp waterproof product labels, stickers, and branded delivery bags.',
          'Deliver spotless preflighted files, manage proofs and wholesale press partners ("print brokering"), and guarantee on-time delivery.',
        ],
        answer: 'SME product packaging/label design + print brokering for recurring monthly re-orders.',
      },
    ],
    keyPoints: [
      'Packaging, product labels, signage, merch, and print-on-demand are booming across Nigeria.',
      'Print brokering lets skilled designers launch immediately with minimal capital.',
      'Reliability, proofing accuracy, and repeat B2B niches beat cut-throat price wars.',
    ],
    topicSummary: 'Combining sharp prepress craft with fast-growing packaging, merch, and POD niches unlocks resilient creative careers.',
    practiceQuestions: [
      { question: 'What is "Print-on-Demand" (POD) in modern book publishing?', options: ['Printing 50,000 copies upfront blindly', 'Printing books strictly as single or small orders arrive—eliminating warehouse risk', 'Using handwritten ink', 'Printing without ink'], answer: 'Printing books strictly as single or small orders arrive—eliminating warehouse risk', explanation: 'Empowers independent Nigerian authors economically.' },
      { question: 'Which print sector is expanding FASTEST alongside Nigerian e-commerce, snacks, and cosmetics startups?', options: ['Telegraph strips', 'Custom product labels, cartons, and branded delivery packaging', 'Carbon copy typewriters', 'Blank chalkboards'], answer: 'Custom product labels, cartons, and branded delivery packaging', explanation: 'Every retail product needs compliant attractive packaging.' },
      { question: 'What is "print brokering" for a young designer starting with limited funds?', options: ['Stealing machines', 'Designing, proofing, and coordinating client orders through partner commercial presses for a margin', 'Copying illegal textbooks', 'Selling old rags'], answer: 'Designing, proofing, and coordinating client orders through partner commercial presses for a margin', explanation: 'Low-capital route to launch and build loyal accounts.' },
      { question: 'Why is picking a focused niche (e.g., luxury wedding suites or food labels) stronger than under-cutting every price?', options: ['Less work always', 'Builds deep expertise, higher margins, and loyal repeat referrals', 'Avoids proofs', 'Removes quality rules'], answer: 'Builds deep expertise, higher margins, and loyal repeat referrals', explanation: 'Value and reliability win over cheapest bids.' },
      { question: 'Which famous Nigerian polytechnic pioneered ND/HND Printing Technology training?', options: ['Yaba College of Technology (Yabatech)', 'NNPC', 'CBN', 'NAFDAC'], answer: 'Yaba College of Technology (Yabatech)', explanation: 'Produces skilled Nigerian printing technologists and managers.' },
      { question: 'What online ordering model lets customers upload print-ready PDFs, pay digitally, and track dispatch?', options: ['Letterpress manual', 'Web-to-Print portal', 'Woodblock carving', 'Cold paste-up'], answer: 'Web-to-Print portal', explanation: 'Streamlines repeat corporate orders cleanly.' },
    ],
  },
];
