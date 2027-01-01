import type {ExtraSubjectTopic} from '../../types';

export const PRINTING_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-printing-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'First Term',
    order: 1,
    title: 'Print Processes & Typography',
    summary: 'Overview of relief, planographic, intaglio, stencil, and digital print methods alongside fundamental typography rules and legibility.',
    readMinutes: 12,
    introduction:
      'Books, newspapers, bank notes, NAFDAC food labels, billboards, and school shirts are all produced by printing craft! Matching the right print process and clear legible typefaces communicates information powerfully at low unit cost.',
    definitions: [
      { term: 'Relief Printing (Letterpress/Flexo)', meaning: 'Printing from RAISED inked surfaces pressing against paper or packaging film (like a rubber stamp).' },
      { term: 'Planographic (Offset Lithography)', meaning: 'Printing from a FLAT plate where image areas accept oily ink and blank areas repel ink using water.' },
      { term: 'Intaglio (Gravure)', meaning: 'Ink fills RECESSED engraved microscopic wells transferred under immense pressure (currency notes, glossy magazines).' },
      { term: 'Stencil (Screen Printing)', meaning: 'Pushing thick ink through open mesh holes onto T-shirts, plastic bags, or ceramic mugs.' },
      { term: 'Typography', meaning: 'The art and craft of selecting, sizing, spacing, and arranging printed letterforms for effortless reading.' },
      { term: 'Digital Printing', meaning: 'Direct laser/inkjet reproduction from computer files needing zero physical plates—ideal for short urgent runs.' },
    ],
    formulas: [
      { label: 'Core Four Print Surface Rule', expression: 'Raised = Relief | Flat = Planographic | Sunken = Intaglio | Mesh Hole = Stencil', notes: 'Every classic industrial press falls into one of these four physical ink-transfer principles!' },
    ],
    notes: [
      'Use clean readable body fonts (9–11 pt) for textbooks and limit any poster or flyer to at most 2–3 complementary font families!',
    ],
    sections: [
      {
        heading: 'How Process Choice Follows Run Volume',
        paragraphs: [
          'For 1 to 200 invitations or flyers, digital laser printing wins instantly because setup cost is nearly zero. For 5,000+ textbooks, brochures, or cartons, offset lithography drops cost per copy sharply once plates are mounted.',
        ],
      },
      {
        heading: 'Readability First in Typography',
        paragraphs: [
          'Serif typefaces (tiny edge feet, e.g., Times/Georgia) guide eyes smoothly across long printed book lines. Clean Sans-Serif fonts (Arial/Inter/Helvetica) punch sharply on billboards, app screens, road signs, and headlines.',
        ],
      },
    ],
    typesList: [
      { name: 'Offset Lithography', description: 'Books, calendars, flyers, school exam papers.' },
      { name: 'Flexography & Gravure', description: 'Biscuit wrappers, sachets, cereal boxes, bank notes.' },
      { name: 'Screen Printing (Silkscreen)', description: 'School jerseys, promo tote bags, signage plaques.' },
    ],
    characteristics: [
      'All four traditional processes rely on clean image-vs-non-image separation.',
      'Good visual hierarchy puts Headline largest, Subhead medium, and Body text calm and crisp.',
    ],
    advantages: [
      'Printing multiplies identical accurate knowledge across millions of copies economically.',
    ],
    disadvantages: [
      'Cluttering designs with six noisy script fonts destroys readability instantly.',
    ],
    table: {
      title: 'Major Printing Processes Comparison',
      headers: ['Process', 'Image Surface', 'Common Nigerian Example'],
      rows: [
        ['Letterpress / Flexo', 'Raised (Relief)', 'Water sachets, biscuit cartons, rubber stamps'],
        ['Offset Lithography', 'Flat (Planographic)', 'Textbooks, magazines, wedding cards, newspapers'],
        ['Gravure / Intaglio', 'Recessed (Sunken)', 'Naira banknotes, security stamps, glossy packs'],
        ['Screen Printing', 'Open Mesh Stencil', 'T-shirts, umbrellas, plastic shopping bags'],
        ['Digital (Laser/Inkjet)', 'Plate-less electronic', 'Short-run flyers, ID cards, thesis reports'],
      ],
    },
    diagram: {
      title: 'Cross-Section of the Four Ink Surfaces',
      ascii:
        '  RELIEF (Raised):   _██_██_    PLANOGRAPHIC (Flat): ──▓▓── (oil/water)\n' +
        '  INTAGLIO (Sunken): ‾⊔‾⊔‾    SCREEN (Mesh Holes): ══░══░══',
      description: 'Ink sits on raised crests, chemical-flat zones, sunken pits, or open stencil pores.',
    },
    workedExamples: [
      {
        problem: 'A school principal needs 20 urgently updated graduation programmes by 4:00 PM today AND 10,000 branded exercise book covers next month. Match the best process to each.',
        steps: [
          '20 urgent programmes: Digital laser printing (zero plate setup, instant turnaround).',
          '10,000 book covers: Offset lithography (tiny unit cost per cover at high volume).',
        ],
        answer: 'Digital laser for 20 programmes; Offset lithography for 10,000 covers.',
      },
    ],
    keyPoints: [
      'Raised = Relief; Flat = Planographic; Sunken = Intaglio; Open Mesh = Screen.',
      'Digital wins short urgent runs; offset wins thousands of copies.',
      'Keep typography simple: max 2–3 fonts per layout with strong hierarchy.',
    ],
    topicSummary: 'Matching relief, offset, intaglio, screen, or digital processes with disciplined typography delivers clear cost-effective print.',
    practiceQuestions: [
      { question: 'Which print process transfers ink from a completely FLAT plate using oil-and-water repulsion?', options: ['Gravure', 'Letterpress', 'Offset lithography (Planographic)', 'Screen printing'], answer: 'Offset lithography (Planographic)', explanation: 'Image zones repel water and accept oily ink.' },
      { question: 'Naira banknotes use raised tactile security printing produced by which recessed-plate process?', options: ['Intaglio', 'Silkscreen', 'Inkjet', 'Flexo'], answer: 'Intaglio', explanation: 'Heavy pressure pushes paper into deep ink-filled engraved grooves.' },
      { question: 'Which printing method is BEST suited for 500 branded cotton school sports T-shirts?', options: ['Offset web press', 'Screen printing (silkscreen)', 'Gravure cylinder', 'Photocopy'], answer: 'Screen printing (silkscreen)', explanation: 'Pushes thick opaque ink cleanly onto textured textiles.' },
      { question: 'For printing ONLY 25 urgent conference booklets within two hours, which process is cheapest and fastest?', options: ['Offset lithography', 'Gravure', 'Digital laser printing', 'Letterpress'], answer: 'Digital laser printing', explanation: 'Needs zero plate-making setup.' },
      { question: 'Which font family features tiny decorative end strokes ideal for guiding eyes along long printed book pages?', options: ['Serif', 'Sans-serif', 'Dingbat', 'Pixel'], answer: 'Serif', explanation: 'Traditional horizontal flow eases prolonged reading.' },
      { question: 'Maximum number of different font families recommended on a clean balanced flyer or poster is:', options: ['1 only always', '2–3 complementary fonts', '7–8 decorative fonts', '12 fonts'], answer: '2–3 complementary fonts', explanation: 'Too many styles create chaotic unreadable clutter.' },
    ],
  },
  {
    id: 'sss-printing-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'First Term',
    order: 2,
    title: 'History & Evolution of Printing',
    summary: 'From woodblock printing, Bi Sheng movable clay type, Gutenberg’s metal press, lithography, and Nigerian missionary presses to modern CTP & digital.',
    readMinutes: 10,
    introduction:
      'Printing sparked global education, science, and modern democracy by replacing slow hand-copied books with rapid mechanical presses. Knowing this evolution connects traditional craftsmanship to today’s computer-to-plate studios.',
    definitions: [
      { term: 'Woodblock Printing', meaning: 'Carving entire reversed pages onto wooden blocks—originated in ancient China (~200–600 CE).' },
      { term: 'Movable Type', meaning: 'Individual reusable letter blocks rearranged for every new page—first clay type by Bi Sheng (~1040 CE), perfected in metal alloy by Johannes Gutenberg (~1440s).' },
      { term: 'Lithography', meaning: 'Flat-stone oil-and-water printing invented by Alois Senefelder in 1796—ancestor of modern offset presses.' },
      { term: 'Linotype / Phototypesetting', meaning: 'Mechanized keyboard metal casting (1886) later replaced by optical film typesetting (1950s–80s).' },
      { term: 'Desktop Publishing (DTP)', meaning: 'Designing full pages on personal computers (1980s+) sending PDFs straight to laser plates.' },
      { term: 'Computer-to-Plate (CTP)', meaning: 'Lasers etching print plates directly from digital PDF files, skipping old film negatives completely.' },
    ],
    formulas: [
      { label: 'Core Print Speed Leap', expression: 'Hand Scribes (months/book) → Gutenberg (100s/day) → Web Offset (50,000+/hr)', notes: 'Each leap slashed book prices dramatically and spread literacy worldwide!' },
    ],
    notes: [
      'In Nigeria, early missionary presses (such as Calabar in 1846 and Rev. Henry Townsend’s Iwe Irohin in Abeokuta in 1859) launched Nigeria’s proud publishing and newspaper tradition!',
    ],
    sections: [
      {
        heading: 'Gutenberg & the Knowledge Explosion',
        paragraphs: [
          'Gutenberg combined three existing ideas into one revolution: durable lead-tin-antimony alloy movable type, oil-based tacky ink that clung evenly to metal, and a converted wine-screw wooden press applying flat uniform pressure.',
        ],
      },
      {
        heading: 'Milestones of Printing in Nigeria',
        paragraphs: [
          'In 1859, the first Nigerian newspaper, *Iwe Irohin*, rolled off the Abeokuta press in Yoruba (later English), teaching thousands to read. Today, vibrant commercial presses across Lagos (Shomolu, Mushin, Ikeja), Ibadan, Abuja, Onitsha, and Kano power textbooks, packaging, and newspapers.',
        ],
      },
    ],
    typesList: [
      { name: 'Hand & Woodblock Era', description: 'Slow unique carved blocks; high artistic value.' },
      { name: 'Mechanical Metal Press Era', description: 'Gutenberg screw press, steam cylinder, rotary presses.' },
      { name: 'Digital & CTP Era', description: 'Laser plates, wide-format vinyl banners, print-on-demand.' },
    ],
    characteristics: [
      'Every era lowered setup time, boosted sharpness, and multiplied output speed.',
      'Physical press principles (ink balance, registration, proof reading) remain timeless!',
    ],
    advantages: [
      'Print-on-demand lets Nigerian authors publish single textbook copies without warehouse risk.',
    ],
    disadvantages: [
      'Rapid digital shift demands constant upskilling in PDF prepress and colour management.',
    ],
    table: {
      title: 'Key Historical Milestones in Printing',
      headers: ['Date / Era', 'Innovator / Landmark', 'Breakthrough'],
      rows: [
        ['~1040 CE', 'Bi Sheng (China)', 'First movable clay/ceramic type'],
        ['~1440s', 'Johannes Gutenberg (Germany)', 'Metal movable type + oil ink + screw press'],
        ['1796', 'Alois Senefelder (Germany)', 'Lithography (oil-water repulsion)'],
        ['1859', 'Iwe Irohin (Abeokuta, Nigeria)', 'Nigeria’s first newspaper press'],
        ['1990s–Present', 'DTP, CTP & Digital Inkjet', 'Zero film; direct PDF-to-plate/paper'],
      ],
    },
    diagram: {
      title: 'Evolution Timeline of Print Technology',
      ascii:
        '  Woodblock ──► Movable Metal Type ──► Lithography ──► Offset ──► CTP / Digital\n' +
        '   (~600 CE)        (1440s)              (1796)        (1904)      (1990s+)',
      description: 'Printing moved steadily from carved solid blocks to direct digital pixel output.',
    },
    workedExamples: [
      {
        problem: 'Why was Gutenberg’s metal movable type dramatically more practical than carved wooden page blocks?',
        steps: [
          'A carved woodblock printed ONLY one single fixed book page and cracked quickly.',
          'Durable metal individual letter pieces could be washed, sorted, and re-assembled into ANY new book endlessly.',
        ],
        answer: 'Individual alloy letters were durable, reusable, and infinitely re-arrangeable for new titles.',
      },
    ],
    keyPoints: [
      'Bi Sheng pioneered clay movable type; Gutenberg perfected metal movable type + oil ink press.',
      'Iwe Irohin (Abeokuta, 1859) launched newspaper printing in Nigeria.',
      'Modern CTP writes digital PDFs directly onto offset plates with lasers.',
    ],
    topicSummary: 'Tracing print from woodblocks and Iwe Irohin to modern CTP highlights how speed and literacy evolved together.',
    practiceQuestions: [
      { question: 'Which historical figure perfected durable metal movable type and the screw printing press in Europe (~1440s)?', options: ['Alois Senefelder', 'Johannes Gutenberg', 'Bi Sheng', 'Isaac Newton'], answer: 'Johannes Gutenberg', explanation: 'Combined alloy type, oil ink, and uniform screw press.' },
      { question: 'Which groundbreaking newspaper printed in Abeokuta in 1859 pioneered Nigerian journalism?', options: ['Daily Graphic', 'Iwe Irohin', 'Lagos Times 1960', 'Punch'], answer: 'Iwe Irohin', explanation: 'Printed initially in Yoruba by Henry Townsend’s mission press.' },
      { question: 'Who invented flat-surface oil-and-water lithography in 1796?', options: ['Alois Senefelder', 'Thomas Edison', 'Bi Sheng', 'Gutenberg'], answer: 'Alois Senefelder', explanation: 'Discovered greasy crayon repels water on Bavarian limestone.' },
      { question: 'What does CTP stand for in modern offset printing plants?', options: ['Colour Transfer Paint', 'Computer-to-Plate', 'Cardboard Trim Press', 'Clean Type Paper'], answer: 'Computer-to-Plate', explanation: 'Lasers image PDFs straight onto aluminium offset plates.' },
      { question: 'Who created the earliest known movable ceramic/clay type around 1040 CE?', options: ['Bi Sheng (China)', 'Gutenberg', 'Da Vinci', 'Pasteur'], answer: 'Bi Sheng (China)', explanation: 'Invented individual reusable characters centuries before Europe.' },
      { question: 'What major advantage did Desktop Publishing (DTP) bring to Nigerian commercial printers?', options: ['Slower layout', 'Designing complete pages rapidly on computers before printing', 'Heavier lead blocks', 'No proofreading needed'], answer: 'Designing complete pages rapidly on computers before printing', explanation: 'Replaced tedious manual hot-metal and glue paste-up.' },
    ],
  },
  {
    id: 'sss-printing-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'First Term',
    order: 3,
    title: 'Pre-Press, Press & Post-Press Stages',
    summary: 'Complete print production workflow from client brief, preflight, imposition & plating to press registration, folding, binding, and dispatch.',
    readMinutes: 12,
    introduction:
      'Printing a crisp textbook involves far more than hitting "Print"! Every professional plant follows three tight departments—Pre-Press, Press, and Post-Press—where a single skipped check spoils 5,000 sheets instantly.',
    definitions: [
      { term: 'Pre-Press', meaning: 'Everything BEFORE ink touches paper: design, typesetting, proofreading, preflight check, colour separation, imposition, and plate making.' },
      { term: 'Press (Production)', meaning: 'Actual printing transfer onto paper/substrate while controlling ink density, water balance, and colour registration.' },
      { term: 'Post-Press (Finishing)', meaning: 'Everything AFTER printing: cutting, creasing, folding, collating, binding, laminating, embossing, and packing.' },
      { term: 'Preflight Check', meaning: 'Automated/manual check verifying fonts embedded, images ≥ 300 DPI, CMYK colours, and 3 mm bleed BEFORE plating.' },
      { term: 'Imposition', meaning: 'Arranging multiple book pages cleverly on one big press sheet so once folded and trimmed, pages read 1, 2, 3, 4 in order!' },
      { term: 'Signature', meaning: 'One large printed sheet folded down into a neat 8-, 16-, or 32-page book section ready for binding.' },
    ],
    formulas: [
      { label: 'Core Print Workflow Sequence', expression: 'Brief → Pre-Press (Design/Proof/Plate) → Press (Print) → Post-Press (Cut/Bind)', notes: 'Catching a typo in Pre-Press costs ₦0; catching it after Post-Press costs the entire print run!' },
    ],
    notes: [
      'Always collect a SIGNED colour proof ("pass-for-press" dummy) from the client BEFORE exposing plates or running 10,000 sheets!',
    ],
    sections: [
      {
        heading: 'Why Bleed & Crop Marks Matter in Pre-Press',
        paragraphs: [
          'Guillotine blades can shift ±0.5–1 mm when trimming tall stacks of paper. Extending background colours/photos **3 mm past the trim edge** (bleed) ensures zero ugly thin white slivers ever show along cut flyer borders!',
        ],
      },
      {
        heading: 'Ensuring Sharp Registration on Press',
        paragraphs: [
          'Full-colour offset prints Cyan, Magenta, Yellow, and Black sequentially. Press operators check tiny crosshair **registration marks** along sheet margins using a magnifying loupe—misaligned marks produce blurry double-vision text and photos!',
        ],
      },
    ],
    typesList: [
      { name: 'Pre-Press', description: 'Typeset, proof, preflight, bleed, imposition, CTP plating.' },
      { name: 'Pressroom', description: 'Make-ready, colour balance, register check, drying.' },
      { name: 'Post-Press / Bindery', description: 'Trim, fold, stitch/glue, laminate, foil stamp, box.' },
    ],
    characteristics: [
      'Let wet offset ink sheets dry/cure with anti-set-off spray powder before heavy guillotine clamping!',
      'A folded blank paper dummy ("folding dummy") verifies imposition page numbers flawlessly.',
    ],
    advantages: [
      'Clear department hand-offs eliminate expensive spoiled paper stacks.',
    ],
    disadvantages: [
      'Skipping preflight sends low-res RGB files straight to press yielding dull fuzzy prints.',
    ],
    table: {
      title: 'The Three Print Production Departments',
      headers: ['Stage', 'Core Tasks', 'Critical Gate Check'],
      rows: [
        ['Pre-Press', 'Design, proofread, CMYK, bleed, impose', 'Signed proof + preflight OK'],
        ['Press', 'Mount plates, ink balance, print run', 'Loupe registration & colour match'],
        ['Post-Press', 'Trim, fold, bind, laminate, pack', 'Flush trims, upright page order'],
      ],
    },
    diagram: {
      title: 'End-to-End Print Production Flow',
      ascii:
        '  [Client PDF] ──► PRE-PRESS (Preflight + Impose + Plate)\n' +
        '                          │\n' +
        '                          ▼\n' +
        '                   PRESS (Ink + Register + Dry)\n' +
        '                          │\n' +
        '                          ▼\n' +
        '                   POST-PRESS (Cut + Fold + Bind) ──► Dispatch!',
      description: 'Each stage verifies quality strictly BEFORE handing stacks downstream.',
    },
    workedExamples: [
      {
        problem: 'A graphic designer sends an A5 flyer (148 × 210 mm) with a solid blue background ending EXACTLY at 148 × 210 mm (zero bleed). What happens after guillotine cutting?',
        steps: [
          'Stack guillotine blades shift slightly (~0.5 mm) during heavy trimming.',
          'Without extra blue ink extending beyond trim, raw white paper peeks unevenly along flyer borders.',
          'Always export PDF with 3 mm bleed on all four sides (154 × 216 mm total) + crop marks.',
        ],
        answer: 'Thin ugly white border slivers; always extend background artwork 3 mm past every trim edge (bleed).',
      },
    ],
    keyPoints: [
      'Add 3 mm bleed past trim edges so guillotines never leave white slivers.',
      'Pre-Press catches typos and RGB/low-DPI errors cheaply BEFORE plating.',
      'Use loupe magnifying checks on registration crosshairs during multi-colour runs.',
    ],
    topicSummary: 'Tight coordination across Pre-Press, Press, and Post-Press delivers sharp, error-free, neatly bound print jobs.',
    practiceQuestions: [
      { question: 'Why is an extra 3 mm "bleed" added around flyer backgrounds extending past the final cut line?', options: ['To waste ink', 'Prevents thin white unprinted slivers if the guillotine blade shifts slightly', 'Makes paper heavier', 'Helps ink dry faster'], answer: 'Prevents thin white unprinted slivers if the guillotine blade shifts slightly', explanation: 'Guarantees ink runs seamlessly right off every trimmed edge.' },
      { question: 'Arranging book pages cleverly on one big press sheet so they read sequentially after folding is called:', options: ['Preflight', 'Imposition', 'Binding', 'Rasterizing'], answer: 'Imposition', explanation: 'Produces correctly ordered 8-, 16-, or 32-page signatures.' },
      { question: 'Which department handles laminating, folding, stitching, and trimming AFTER ink dries?', options: ['Pre-Press', 'Pressroom', 'Post-Press (Bindery/Finishing)', 'Typesetting'], answer: 'Post-Press (Bindery/Finishing)', explanation: 'Converts flat printed sheets into finished books/boxes.' },
      { question: 'What happens if a 4-colour offset press runs out of registration?', options: ['Extra crisp text', 'Blurry double-vision colour halos around photos and small text', 'Brighter white paper', 'Zero effect'], answer: 'Blurry double-vision colour halos around photos and small text', explanation: 'CMYK plates must align identically over tiny crosshairs.' },
      { question: 'What automated Pre-Press check verifies fonts, 300 DPI images, CMYK mode, and bleed BEFORE making plates?', options: ['Preflight', 'Collation', 'Saddle stitching', 'Trimming'], answer: 'Preflight', explanation: 'Prevents costly pressroom stoppages.' },
      { question: 'Why must freshly printed offset sheets rest briefly with light anti-set-off spray before stacking high?', options: ['To change colours', 'Stops wet ink transferring ("setting off") onto the back of the sheet above', 'To soften paper', 'To shrink margins'], answer: 'Stops wet ink transferring ("setting off") onto the back of the sheet above', explanation: 'Allows ink film to skin cleanly.' },
    ],
  },
  {
    id: 'sss-printing-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'First Term',
    order: 4,
    title: 'Typography: Fonts, Size & Spacing',
    summary: 'Anatomical parts (baseline, x-height, ascender, descender), point sizing, leading, tracking, kerning, alignment, and orphan/widow fixes.',
    readMinutes: 12,
    introduction:
      'Tiny adjustments in spacing between lines and letters transform cramped tiring walls of text into effortless magazine pages. Knowing points, leading, kerning, and ragged-right alignment instantly elevates every school booklet.',
    definitions: [
      { term: 'Point (pt)', meaning: 'Standard typographic height unit (1 inch = 72 pt; ~0.353 mm per pt) used for font size and line spacing.' },
      { term: 'Leading (Line Spacing)', meaning: 'Vertical baseline-to-baseline distance between lines of text (ideal body leading ≈ 120–145% of font size).' },
      { term: 'Tracking', meaning: 'Uniformly tightening or loosening letter spacing across an ENTIRE word or paragraph.' },
      { term: 'Kerning', meaning: 'Manually adjusting space strictly between TWO awkward neighbouring letters (like A–V or T–o).' },
      { term: 'Baseline / Ascender / Descender', meaning: 'Baseline = invisible line text sits on; Ascenders rise tall (b, d, h); Descenders drop below (g, j, p, y).' },
      { term: 'Widow / Orphan', meaning: 'A lone awkward single line stranded at the top of a new page (widow) or lone word dangling at a paragraph end (orphan).' },
    ],
    formulas: [
      { label: 'Ideal Book Body Leading Rule', expression: 'Leading ≈ 1.2× to 1.45× Font Size  (e.g., 10 pt text → 12–14.5 pt leading)', notes: 'Cramped 10/10 pt text exhausts eyes; generous airy lines keep readers absorbed effortlessly!' },
    ],
    notes: [
      'Avoid setting ENTIRE paragraphs in ALL-CAPS—blocks of equal-height rectangles erase familiar word shapes and cut reading speed sharply!',
    ],
    sections: [
      {
        heading: 'Optimal Reading Measure (Line Length)',
        paragraphs: [
          'Very wide textbook lines tire neck muscles jumping back to the left margin; very narrow newspaper slivers chop sentences unnaturally. Aim for **45–75 characters per line** (~9–12 words) for effortless flow.',
        ],
      },
      {
        heading: 'Left-Aligned vs. Justified Text',
        paragraphs: [
          'Left-aligned (ragged right) keeps clean natural word spaces—ideal for flyers, brochures, and narrow columns. Fully justified text builds crisp straight book edges yet needs proper hyphenation to avoid ugly white "rivers" gaping between words!',
        ],
      },
    ],
    typesList: [
      { name: 'Body Copy (9–11 pt)', description: 'Calm crisp readable type for books and reports.' },
      { name: 'Headlines (18–48+ pt)', description: 'Bold clear anchors pulling eyes immediately.' },
      { name: 'Captions / Footnotes (7–8.5 pt)', description: 'Compact supporting info beneath photos/tables.' },
    ],
    characteristics: [
      'Two fonts sharing the same point size (e.g., 10 pt) can look visibly different if one has a larger x-height!',
      'Avoid distorting fonts horizontally or vertically by dragging boxes disproportionately.',
    ],
    advantages: [
      'Balanced typography communicates authority, warmth, and trust before readers finish sentence one.',
    ],
    disadvantages: [
      'Tight zero-margin text boxes feel suffocating and amateurish.',
    ],
    table: {
      title: 'Kerning vs. Tracking vs. Leading',
      headers: ['Term', 'Direction', 'Applies To'],
      rows: [
        ['Kerning', 'Horizontal gap', 'One SPECIFIC pair of letters (e.g., W–A)'],
        ['Tracking', 'Horizontal gap', 'Uniform across a whole line/word/block'],
        ['Leading', 'Vertical spacing', 'Baseline to baseline between lines'],
      ],
    },
    diagram: {
      title: 'Basic Letter Anatomy Lines',
      ascii:
        '   ── Ascender Line ───  h   b   d\n' +
        '   ── Cap / x-Height ──  x   a   e   o\n' +
        '   ── Baseline ────────  ───────────── (letters sit here!)\n' +
        '   ── Descender Line ──  g   p   y   q',
      description: 'Generous vertical leading prevents upper descenders (y/g) crashing into lower ascenders (h/b).',
    },
    workedExamples: [
      {
        problem: 'A school magazine uses 11 pt body text inside a 2-column layout. Recommend clean readable leading.',
        steps: [
          'Multiply by 1.25 to 1.40 for crisp airy reading comfort.',
          '11 × 1.25 = 13.75 pt; 11 × 1.40 = 15.4 pt.',
          'Setting 11 pt / 14 pt (or 14.5 pt) reads effortlessly without cramped lines.',
        ],
        answer: '14 pt to 15 pt leading (written "11/14 pt").',
      },
    ],
    keyPoints: [
      '72 points = 1 inch. Ideal body leading ≈ 1.2×–1.45× font size.',
      'Kerning tweaks ONE letter pair; Tracking tweaks a WHOLE word/block; Leading is vertical line gap.',
      'Avoid setting long paragraphs in ALL-CAPS or stretching fonts unnaturally.',
    ],
    topicSummary: 'Controlled font sizing, vertical leading, optical kerning, and comfortable line length make printed pages a joy to read.',
    practiceQuestions: [
      { question: 'How many typographic points equal exactly 1 inch?', options: ['12 pt', '36 pt', '72 pt', '100 pt'], answer: '72 pt', explanation: 'Standard international digital/print point measure.' },
      { question: 'What term describes vertical baseline-to-baseline distance between lines of body text?', options: ['Kerning', 'Tracking', 'Leading', 'Bleed'], answer: 'Leading', explanation: 'Named after thin lead metal strips placed between rows.' },
      { question: 'Fine-tuning horizontal space specifically between the two letters "A" and "V" is called:', options: ['Kerning', 'Leading', 'Imposition', 'Preflight'], answer: 'Kerning', explanation: 'Tracking affects entire blocks; kerning adjusts pairs.' },
      { question: 'Recommended body-text leading for crisp readable 10 pt textbook paragraphs is:', options: ['8 pt', '10 pt', '12.5–14.5 pt', '28 pt'], answer: '12.5–14.5 pt', explanation: '120–145% prevents descenders touching ascenders.' },
      { question: 'Why should long body paragraphs NEVER be typed entirely in ALL-CAPS?', options: ['Uses less paper', 'Removes distinctive word shapes and slows reading speed sharply', 'Increases contrast', 'Needs special ink'], answer: 'Removes distinctive word shapes and slows reading speed sharply', explanation: 'Reserve ALL-CAPS for short crisp labels or tiny headings.' },
      { question: 'The invisible horizontal reference line upon which capital and lowercase letters rest is the:', options: ['Ascender', 'Baseline', 'Descender', 'Grid gutter'], answer: 'Baseline', explanation: 'Descenders like g, j, p, q, y drop beneath the baseline.' },
    ],
  },
  {
    id: 'sss-printing-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'First Term',
    order: 5,
    title: 'Page Layout, Margins & Grids',
    summary: 'Book margins (head, foot, outer, binding gutter), column grids, white space, rule of thirds, visual hierarchy, and page numbering (folios).',
    readMinutes: 11,
    introduction:
      'Strong grids silently hold chaotic photos, sidebars, captions, and headings together into crisp authoritative layouts. Leaving generous white space and extra inner binding margins stops words disappearing into book spines!',
    definitions: [
      { term: 'Gutter (Inside Margin)', meaning: 'Extra blank space along a book’s inner binding edge so glue or staples never swallow text!' },
      { term: 'Column Grid', meaning: 'Invisible vertical guide columns (2-, 3-, 4-, or 12-column) aligning photos, headings, and text cleanly.' },
      { term: 'White Space (Negative Space)', meaning: 'Intentional unprinted breathing room around elements guiding eyes peacefully toward key messages.' },
      { term: 'Visual Hierarchy', meaning: 'Arranging scale, weight, and colour so readers spot Title #1, Key Info #2, and Details #3 instantly.' },
      { term: 'Folio & Running Head', meaning: 'Consistent page number (folio) and tiny chapter header sitting in top/bottom margins.' },
      { term: 'Spread', meaning: 'Two facing pages (left verso + right recto) designed together as one unified visual canvas.' },
    ],
    formulas: [
      { label: 'Classic Book Margin Balance', expression: 'Inner (Gutter) ≥ Outer | Bottom (Foot) slightly LARGER than Top (Head)', notes: 'Slightly taller bottom margins give pages a grounded visual pedestal so text never slips downward!' },
    ],
    notes: [
      'Always design facing pages in SPREADS—page 1 sits alone on the RIGHT (recto), even pages sit on the LEFT (verso), and odd pages ALWAYS sit on the RIGHT!',
    ],
    sections: [
      {
        heading: 'Designing With the Power of White Space',
        paragraphs: [
          'Beginners panic at blank paper and cram clipart into every corner! Professional designers keep 30–40% airy white space around headlines and photos—making expensive brochures look calm, premium, and instantly scannable.',
        ],
      },
      {
        heading: 'Binding Margin Allowance',
        paragraphs: [
          'A thick 200-page perfect-bound textbook pinches tight inside the spine. Add an extra 5–10 mm to the inside gutter margin so readers never have to crack the spine flat just to read the first word of each line.',
        ],
      },
    ],
    typesList: [
      { name: 'Single-Column Grid', description: 'Novels, essays, academic journals.' },
      { name: '2- or 3-Column Grid', description: 'Textbooks, brochures, school newsletters.' },
      { name: 'Modular Grid', description: 'Newspapers, magazines, product catalogues.' },
    ],
    characteristics: [
      'Left-hand pages are ALWAYS even numbers (2, 4, 6); right-hand pages are ALWAYS odd (1, 3, 5).',
      'Snap every photo edge and text box precisely onto grid guides—never leave 2 mm wobbles!',
    ],
    advantages: [
      'Reusable master pages cut layout production time across 200-page textbooks dramatically.',
    ],
    disadvantages: [
      'Tiny cramped margins risk guillotine blades chopping off page numbers.',
    ],
    table: {
      title: 'Standard Book Margin Terms',
      headers: ['Margin Side', 'Position', 'Special Rule'],
      rows: [
        ['Inside (Gutter)', 'Along binding spine', 'Widen extra for thick glue/spiral binds'],
        ['Outside (Fore-Edge)', 'Outer trimmed edge', 'Room for thumbs while holding book'],
        ['Top (Head)', 'Above body text', 'Holds running chapter title'],
        ['Bottom (Foot)', 'Below body text', 'Slightly taller; holds folio number'],
      ],
    },
    diagram: {
      title: 'Facing Book Spread (Even Left / Odd Right)',
      ascii:
        '   ┌──────────────┬──────────────┐\n' +
        '   │  [Margin]    │    [Margin]  │\n' +
        '   │  Verso (p.2) │ Recto (p.3)  │  <- Extra Gutter gap\n' +
        '   │   [Text]     │     [Text]   │     along centre spine!\n' +
        '   └──────────────┴──────────────┘',
      description: 'Odd pages always open on the right; inner gutter prevents glue swallowing words.',
    },
    workedExamples: [
      {
        problem: 'A spiral-bound school workbook places page text only 5 mm from the left punch edge. What happens after binding?',
        steps: [
          'Spiral/comb punch machines chew ~8–10 mm deep rectangular holes along the binding margin!',
          'Text sitting 5 mm from the edge gets punched cleanly right out of the paper.',
          'Always leave at least 18–22 mm inner gutter margin for spiral or thick perfect binding.',
        ],
        answer: 'Punch holes chop directly through text; widen inside gutter margin to ~18–22 mm.',
      },
    ],
    keyPoints: [
      'Right-hand pages (recto) are always ODD; left-hand pages (verso) are always EVEN.',
      'Widen the inside gutter margin so glue/spirals never eat words.',
      'Embrace white space—never cram text or clipart into every margin.',
    ],
    topicSummary: 'Consistent grids, generous gutter margins, balanced white space, and facing-spread planning yield clean publication design.',
    practiceQuestions: [
      { question: 'What is the extra inner margin left along a book spine so binding glue/spirals do not swallow text?', options: ['Bleed', 'Gutter margin', 'Tracking', 'Folio'], answer: 'Gutter margin', explanation: 'Protects inner lines from deep punch holes or tight folds.' },
      { question: 'In standard book pagination, right-hand pages (recto) always carry which page numbers?', options: ['Even (2, 4, 6)', 'Odd (1, 3, 5)', 'Multiples of 10', 'Random'], answer: 'Odd (1, 3, 5)', explanation: 'Page 1 opens alone on the right side.' },
      { question: 'What is the intentional empty breathing space left around headlines and images on a page?', options: ['Dead error', 'White space (negative space)', 'Overprint', 'Crop gap'], answer: 'White space (negative space)', explanation: 'Improves calm visual hierarchy and reading focus.' },
      { question: 'Two facing open pages viewed side-by-side in magazine design are called a:', options: ['Bleed', 'Spread', 'Plate', 'Proof'], answer: 'Spread', explanation: 'Allows balanced left-right layout coordination.' },
      { question: 'What tiny consistent element inside margins displays the page number?', options: ['Kerning', 'Folio', 'Slug', 'Gutter'], answer: 'Folio', explanation: 'Keeps readers oriented across multi-page publications.' },
      { question: 'Why should bottom (foot) book margins usually be slightly taller than top margins?', options: ['Save ink', 'Prevents visual sagging and gives space for page numbers/thumbs', 'Fits glue', 'Hides bleed'], answer: 'Prevents visual sagging and gives space for page numbers/thumbs', explanation: 'Creates a stable grounded visual frame.' },
    ],
  },
  {
    id: 'sss-printing-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'First Term',
    order: 6,
    title: 'Image Resolution (DPI vs PPI)',
    summary: 'Raster pixels vs infinite vector graphics, 72 PPI web vs 300 DPI print clarity, calculating maximum safe print size, and avoiding pixelated enlargements.',
    readMinutes: 12,
    introduction:
      'A logo downloaded straight off WhatsApp looks crisp on a phone screen—yet explodes into ugly jagged Minecraft blocks when printed onto a 1-metre banner! Checking pixel counts and choosing vector artwork saves expensive ruined print runs.',
    definitions: [
      { term: 'PPI (Pixels Per Inch)', meaning: 'Digital screen image density counting tiny square coloured pixels packed per inch of display.' },
      { term: 'DPI (Dots Per Inch)', meaning: 'Physical printer dot density spraying tiny ink droplets per inch on paper (standard commercial print = 300 DPI!).' },
      { term: 'Raster (Bitmap) Image', meaning: 'Pixel-grid image (JPEG, PNG, TIFF)—photos; blurs/pixelates immediately if enlarged past native pixel count!' },
      { term: 'Vector Graphic', meaning: 'Math-defined lines & curves (SVG, EPS, AI, CDR, PDF text)—scales infinitely huge from stamp to billboard RAZOR SHARP!' },
      { term: 'Pixelation', meaning: 'Visible blocky stair-step squares when a low-resolution web image is stretched too big for printing.' },
      { term: 'Viewing Distance Rule', meaning: 'Close-up magazines need 300 DPI; distant 6 m roadside billboards stay crisp at ~30–72 DPI!' },
    ],
    formulas: [
      { label: 'Max Crisp Print Width (Inches)', expression: 'Print Width (in) = Image Pixel Width ÷ Target DPI (300)', notes: 'Example: A 1,500 px wide photo prints crisply at 300 DPI up to ONLY 1,500 ÷ 300 = 5 inches wide!' },
    ],
    notes: [
      'NEVER enlarge a tiny 400 px web photo inside Photoshop expecting real detail to magically appear—ask the client for the original camera file or clean vector logo!',
    ],
    sections: [
      {
        heading: 'Raster Photos vs. Vector Logos',
        paragraphs: [
          'Always build school crests, brand logos, icons, and text as **Vector** shapes (CorelDRAW/Illustrator/PDF curves) so a single master file prints identically crisp on business cards AND massive auditorium banners. Use high-res **Raster** JPEG/TIFF exclusively for real photographs.',
        ],
      },
      {
        heading: 'Why WhatsApp Images Ruin Flyers',
        paragraphs: [
          'Messaging apps compress photos aggressively down to tiny web resolution (~72–96 PPI) losing 80% of sharpness! Transfer print assets via email attachment, Google Drive, USB flash drive, or WhatsApp "Send as Document" to preserve full 300 DPI pixels.',
        ],
      },
    ],
    typesList: [
      { name: 'Vector (.AI, .SVG, .CDR, .PDF)', description: 'Logos, typography, diagrams — infinite crispness.' },
      { name: 'Raster Print (.TIFF, high-res .JPG)', description: 'Photos saved at 300 DPI CMYK for flyers & books.' },
      { name: 'Raster Web (.PNG, .WebP)', description: 'Websites & slides only (usually 72–150 PPI).' },
    ],
    characteristics: [
      'Line-art black-and-white drawings look sharpest at 600–1,200 DPI bitmap.',
      'Always inspect placed PDFs zoomed to 100% actual print size before sending to press.',
    ],
    advantages: [
      'Checking pixel math upfront eliminates pixelated disappointing client prints.',
    ],
    disadvantages: [
      'Upsampling tiny web graphics adds blurry mush, never real crisp detail.',
    ],
    table: {
      title: 'Target Print Resolution by Final Viewing Distance',
      headers: ['Product', 'Viewing Distance', 'Ideal Resolution'],
      rows: [
        ['Flyer / Textbook / Magazine', 'Arm’s length (~30 cm)', '300 DPI'],
        ['Indoor Poster (A2–A1)', '1 – 2 metres', '150 – 200 DPI'],
        ['Outdoor Flex Billboard', '5 – 20+ metres', '30 – 72 DPI'],
        ['Vector Logo / Text', 'Any distance', 'Infinite (math curves)'],
      ],
    },
    diagram: {
      title: 'Vector vs. Enlarged Low-Res Raster',
      ascii:
        '  VECTOR (scales infinitely!):    LOW-RES RASTER (enlarged!):\n' +
        '       /\\                              ██\n' +
        '      /  \\    (Razor smooth!)        ██████   (Jagged stairs!)\n' +
        '     /____\\                        ██████████',
      description: 'Vector math redraws razor edges at any size; stretched raster grids expose chunky squares.',
    },
    workedExamples: [
      {
        problem: 'A client sends a 900 × 600 pixel photo to print across an A4 flyer width (8.3 inches). Calculate its actual print DPI and judge quality.',
        steps: [
          'Actual DPI = Pixel Width ÷ Print Width = 900 ÷ 8.3 ≈ 108 DPI.',
          '108 DPI is far below the 300 DPI flyer standard → visibly soft and blocky!',
          'Request a photo ≥ 2,490 px wide (8.3 × 300) for sharp magazine-grade print.',
        ],
        answer: '~108 DPI (too low for A4 hand-held flyer; request ≥ 2,490 px wide original).',
      },
    ],
    keyPoints: [
      'Standard commercial hand-held print requires 300 DPI at actual print size.',
      'Always use Vector files for logos, icons, and text—never pixelated screenshots.',
      'Avoid compressed messaging photos; send print images "as Document" or original Drive link.',
    ],
    topicSummary: 'Vector logos, 300 DPI photos, and quick pixel math guarantee razor-sharp prints from business cards to billboards.',
    practiceQuestions: [
      { question: 'What is the industry standard image resolution for crisp magazines, books, and hand-held flyers?', options: ['36 DPI', '72 DPI', '300 DPI', '1,200 DPI'], answer: '300 DPI', explanation: 'Close arm’s-length viewing resolves fine halftone dots.' },
      { question: 'Which graphic format scales from a tiny stamp to a giant stadium banner with ZERO blur?', options: ['Compressed JPEG', 'Low-res screenshot', 'Vector graphic (SVG/EPS/AI curves)', 'GIF animation'], answer: 'Vector graphic (SVG/EPS/AI curves)', explanation: 'Defined by mathematical paths rather than fixed pixel grids.' },
      { question: 'A 1,200 px wide photo prints crisply at 300 DPI up to what maximum width?', options: ['2 inches', '4 inches', '8 inches', '12 inches'], answer: '4 inches', explanation: '1,200 ÷ 300 = 4.0 inches.' },
      { question: 'Why do compressed photos forwarded casually on chat apps print blurry on A4 posters?', options: ['Too bright', 'Apps strip resolution and compress pixels down sharply for screen speed', 'Wrong paper colour', 'Too heavy'], answer: 'Apps strip resolution and compress pixels down sharply for screen speed', explanation: 'Transfer originals as Document/Drive/USB files.' },
      { question: 'Why can a huge roadside flex billboard look sharp printed at only 35–50 DPI?', options: ['Cheap paint', 'Viewers stand far away (5–20 m), so large dots blend smoothly', 'Billboards use no ink', 'Sunlight sharpens dots'], answer: 'Viewers stand far away (5–20 m), so large dots blend smoothly', explanation: 'Required resolution decreases as viewing distance grows.' },
      { question: 'What happens visually when you stretch a tiny 200 px raster logo to cover an entire poster?', options: ['Gets sharper automatically', 'Becomes jagged blocky pixelated squares', 'Turns into vector', 'Converts to CMYK'], answer: 'Becomes jagged blocky pixelated squares', explanation: 'No new true detail exists inside low-res pixels.' },
    ],
  },
  {
    id: 'sss-printing-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'First Term',
    order: 7,
    title: 'Colour Modes: RGB vs CMYK',
    summary: 'Additive light (RGB) vs subtractive ink (CMYK), why bright neon blues turn dull in print, Pantone spot inks, and rich black vs pure 100% K text.',
    readMinutes: 12,
    introduction:
      'Every printer has heard: "Why did my glowing neon green screen design come out muddy flat on paper?!" Glowing phone pixels MIX light (RGB), whereas physical paper ABSORBS light using four process inks (CMYK).',
    definitions: [
      { term: 'RGB (Additive Light)', meaning: 'Red, Green, Blue light emitted by monitors, TVs, and phone screens (all 3 maxed = pure WHITE!).' },
      { term: 'CMYK (Subtractive Ink)', meaning: 'Cyan, Magenta, Yellow, Key/Black inks printed onto paper (combining inks absorbs light → darker!).' },
      { term: 'Gamut', meaning: 'Total range of colours a device can produce; RGB screens show a WIDER bright neon gamut than CMYK ink!' },
      { term: 'Spot Colour (Pantone)', meaning: 'Pre-mixed single custom solid ink (e.g., exact bank brand orange or metallic gold) printed on its own dedicated plate.' },
      { term: 'Pure Black (100% K)', meaning: 'Using ONLY black plate for small body text so zero colour-plate misregistration blurs crisp letters!' },
      { term: 'Rich Black', meaning: 'Blending ~C40 M30 Y30 K100 ONLY on large solid black banners/backgrounds for deep velvety darkness.' },
    ],
    formulas: [
      { label: 'Core Mode Rule', expression: 'Screens & Web = RGB  |  Commercial Paper Printing = CMYK (or Pantone Spot)', notes: 'Always convert artwork to CMYK early so you see realistic printable shades BEFORE approving!' },
    ],
    notes: [
      'NEVER set small 9–12 pt body text in 4-colour Registration/Rich Black—tiny slight plate shift blurs words into rainbow halos! Use strictly **0/0/0/100 K**!',
    ],
    sections: [
      {
        heading: 'Why Neon Screen Colours Turn Dull in Print',
        paragraphs: [
          'Phones literally shoot bright glowing backlight straight into your eyes. Paper can only bounce ambient room light off white cellulose—it can never emit neon light! Converting neon RGB blues/greens straight to CMYK clips them onto duller earthy ink equivalents.',
        ],
      },
      {
        heading: 'When to Pay Extra for Pantone Spot Ink',
        paragraphs: [
          'Banks, airlines, and telecom brands (like MTN yellow or GTCO orange) demand 100% identical shade on EVERY box worldwide. Spot inks eliminate CMYK dot mixing variance completely and even print shimmering metallics (gold/silver) impossible in CMYK!',
        ],
      },
    ],
    typesList: [
      { name: 'RGB Mode', description: 'Websites, social media, LED TVs, digital ads.' },
      { name: 'CMYK Process', description: 'Full-colour photos, magazines, brochures, packaging.' },
      { name: 'Pantone Spot Ink', description: 'Exact brand logos, metallic gold/silver, neon ink.' },
    ],
    characteristics: [
      'Halftone CMYK screens print tiny angled dot rosettes so eyes blend 4 inks into millions of hues.',
      'Total Ink Limit (TIL) stays ≤ 280–300% so wet sheets never smudge or stick together.',
    ],
    advantages: [
      'Early CMYK soft-proofing prevents awkward client shock on delivery day.',
    ],
    disadvantages: [
      'CMYK cannot print true bright fluorescent neon or shiny mirror gold without spot inks.',
    ],
    table: {
      title: 'RGB vs. CMYK vs. Spot Ink Comparison',
      headers: ['Feature', 'RGB', 'CMYK', 'Pantone Spot'],
      rows: [
        ['Physics', 'Additive light', 'Subtractive ink', 'Solid pre-mixed ink'],
        ['Medium', 'Screens / monitors', 'Paper / cartons', 'Exact brand plates'],
        ['All Combined =', 'Pure White', 'Dark muddy brown/K', 'Single custom shade'],
        ['Best Text Setting', 'Any RGB', '100% K ONLY', 'Single crisp plate'],
      ],
    },
    diagram: {
      title: 'Additive Light (RGB) vs. Subtractive Ink (CMYK)',
      ascii:
        '  RGB (Screens):  R + G + B Light  ──► BRIGHT WHITE\n' +
        '  CMYK (Paper):   C + M + Y Ink    ──► DARK (add K for crisp Black!)',
      description: 'Light adds energy upward toward white; pigment absorbs light downward toward dark.',
    },
    workedExamples: [
      {
        problem: 'A small 9 pt black textbook paragraph printed slightly fuzzy with red and blue fringes around every letter. What Pre-Press colour mistake happened?',
        steps: [
          'The text was left in RGB black or 4-colour "Rich Black" (using C+M+Y+K plates).',
          'Even 0.1 mm mechanical shift between four press plates leaves colour fringes around tiny text!',
          'Set all small black text strictly to pure 100% K (C=0, M=0, Y=0, K=100).',
        ],
        answer: 'Text used 4-colour black instead of single-plate pure 100% K.',
      },
    ],
    keyPoints: [
      'Screens = RGB (additive light); Print = CMYK (subtractive ink).',
      'Always set small black body text to pure 100% K—never 4-colour rich black.',
      'Use Pantone spot ink for exact corporate brand hues and metallics.',
    ],
    topicSummary: 'Converting to CMYK early, printing crisp 100% K text, and specifying Pantone spot inks keeps printed colours faithful.',
    practiceQuestions: [
      { question: 'Which colour mode MUST commercial full-colour brochure files be prepared in before offset printing?', options: ['RGB', 'CMYK', 'HSB only', 'Blacklight'], answer: 'CMYK', explanation: 'Cyan, Magenta, Yellow, and Black match physical press plates.' },
      { question: 'Why does a glowing neon blue logo on a phone screen often look slightly duller printed on paper?', options: ['Printer ran out of ink', 'RGB light displays a wider brighter gamut than reflected CMYK paper ink', 'Paper turned yellow', 'Font was too small'], answer: 'RGB light displays a wider brighter gamut than reflected CMYK paper ink', explanation: 'Paper reflects ambient room light instead of glowing directly.' },
      { question: 'In CMYK, what does the letter "K" stand for?', options: ['Kelvin', 'Key (Black plate)', 'Kerning', 'Kilo'], answer: 'Key (Black plate)', explanation: 'The black plate keys alignment and anchors crisp contrast.' },
      { question: 'Which colour mix should ALL small 10 pt black textbook body text strictly use?', options: ['C40 M30 Y30 K100', 'C100 M100 Y100 K100', 'Pure 100% K ONLY (0/0/0/100)', 'RGB 0/0/0'], answer: 'Pure 100% K ONLY (0/0/0/100)', explanation: 'Single plate eliminates fuzzy multi-plate colour halos.' },
      { question: 'When should a bank or beverage brand pay extra for a Pantone SPOT ink plate?', options: ['When printing cheap drafts', 'To achieve 100% exact consistent brand colour or metallic gold/silver', 'For screen websites', 'To blur edges'], answer: 'To achieve 100% exact consistent brand colour or metallic gold/silver', explanation: 'Pre-mixed ink removes dot-blend shade shifts.' },
      { question: 'Mixing maximum Red + Green + Blue light together on a monitor produces:', options: ['Jet Black', 'Pure White', 'Muddy Brown', 'Dark Grey'], answer: 'Pure White', explanation: 'RGB is additive light mixing.' },
    ],
  },
  {
    id: 'sss-printing-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-printing',
    term: 'First Term',
    order: 8,
    title: 'Paper Sizes (A0–A5) & Weights (GSM)',
    summary: 'ISO A-series halving geometry (A0 to A5), GSM paper weight ratings, coated vs uncoated stocks, grain direction, and Nigerian print uses.',
    readMinutes: 12,
    introduction:
      'Every printer orders paper by two numbers: **size** (A3, A4, A5) and **weight/thickness** (70 GSM, 150 GSM, 300 GSM). Knowing ISO halving math and grain direction stops cracked book folds and wasted sheet trims!',
    definitions: [
      { term: 'ISO A-Series (√2 Ratio)', meaning: 'Every A-size sheet (1 : 1.414) folds EXACTLY in half lengthwise into the next smaller size with zero wasted trim!' },
      { term: 'A4 Standard Sheet', meaning: '210 mm × 297 mm — universal Nigerian office, school exam, and textbook size.' },
      { term: 'GSM (g/m²)', meaning: 'Grams per Square Metre measuring paper weight/density (higher GSM = thicker, stiffer card).' },
      { term: 'Uncoated (Bond) Paper', meaning: 'Absorbent natural feel ideal for writing with biros/pencils (office letterheads, exercise books, 70–100 GSM).' },
      { term: 'Coated (Art / Gloss / Matte)', meaning: 'Smooth clay-coated surface making colour photos pop razor-vivid (flyers, magazines, covers, 135–300+ GSM).' },
      { term: 'Paper Grain Direction', meaning: 'Alignment of wood cellulose fibres; ALWAYS fold books parallel to the grain to avoid jagged cracking spines!' },
    ],
    formulas: [
      { label: 'ISO A-Series Exact Halving Rule', expression: 'A0 (1 m²) → ÷2 = A1 → ÷2 = A2 → ÷2 = A3 → ÷2 = A4 → ÷2 = A5', notes: 'Wait—check dimensions: A3 (297×420) folds in half cleanly into TWO A4 sheets (210×297)!' },
    ],
    notes: [
      'Higher GSM ALWAYS feels sturdier, yet check creasing: cards above ~200 GSM must be scored/creased FIRST before folding or ink cracks along the white spine!',
    ],
    sections: [
      {
        heading: 'Matching GSM Stock to Nigerian Print Jobs',
        paragraphs: [
          'Use 60–80 GSM bond for everyday exercise books, invoices, and exam scripts. Choose 115–150 GSM gloss/matte art paper for vivid flyers, posters, and magazine pages. Pick 250–350 GSM art card for crisp business cards, book covers, certificates, and food cartons.',
        ],
      },
      {
        heading: 'Testing Paper Grain Direction Quickly',
        paragraphs: [
          'Fold a blank test strip lightly both ways: folding WITH the grain bends smoothly and flat; folding ACROSS the grain resists stiffly and cracks jaggedly. Always align textbook spines parallel to paper grain so pages lie open effortlessly!',
        ],
      },
    ],
    typesList: [
      { name: 'Newsprint (45–55 GSM)', description: 'Low-cost daily newspapers (yellows quickly in sun).' },
      { name: 'Bond / Offset Uncoated (70–100 GSM)', description: 'Writable office paper, receipts, textbooks.' },
      { name: 'Art Paper / Art Card (135–350 GSM)', description: 'Glossy magazines, flyers, business cards, covers.' },
    ],
    characteristics: [
      'One A0 sheet has an exact mathematical surface area of 1.0 m² (841 × 1,189 mm).',
      'Always store reams wrapped flat off damp concrete floors to prevent wavy curled edges.',
    ],
    advantages: [
      'ISO A-series lets designers scale an A4 poster smoothly up to A3 or down to A5 with zero cropping!',
    ],
    disadvantages: [
      'Coated glossy paper smears wet biro pen ink—never use gloss art paper for school write-in workbooks!',
    ],
    table: {
      title: 'ISO Paper Sizes (A0–A5) & Common Uses',
      headers: ['Size', 'Dimensions (mm)', 'Typical Nigerian Use'],
      rows: [
        ['A0', '841 × 1,189', 'Master press sheet (1 m²), large maps'],
        ['A1 / A2', '594×841 / 420×594', 'Wall charts, architectural plans, posters'],
        ['A3', '297 × 420', 'Menus, tabloid spreads, wide certificates'],
        ['A4', '210 × 297', 'Textbooks, exam sheets, letterheads'],
        ['A5', '148 × 210', 'Flyers, jotters, novels, invitation cards'],
      ],
    },
    diagram: {
      title: 'ISO A-Series Halving Progression',
      ascii:
        '   ┌────────────┬────────────┐\n' +
        '   │            │     A2     │  Every fold cuts exact\n' +
        '   │     A1     ├──────┬─────┤  area in HALF keeping\n' +
        '   │            │  A3  │ A4  │  1 : 1.414 shape!\n' +
        '   └────────────┴──────┴─┬───┘  (A5 = half of A4)',
      description: 'Sixteen A4 sheets tile seamlessly inside one single A0 sheet with zero waste.',
    },
    workedExamples: [
      {
        problem: 'A printer receives large A2 press sheets (420 × 594 mm) to print A5 handbills (148 × 210 mm). How many A5 handbills fit cleanly on ONE A2 sheet (ignoring grip margin)?',
        steps: [
          'A2 ÷ 2 = 2 × A3.',
          '2 × A3 ÷ 2 = 4 × A4.',
          '4 × A4 ÷ 2 = 8 × A5 handbills per A2 sheet!',
        ],
        answer: '8 A5 handbills per single A2 sheet.',
      },
    ],
    keyPoints: [
      'A4 = 210 × 297 mm; each smaller A-size halves the exact area of the previous.',
      'GSM = grams per square metre (higher = thicker/stiffer).',
      'Always score thick cards (>200 GSM) before folding and keep book spines parallel to grain.',
    ],
    topicSummary: 'Fluency with ISO halving sizes, GSM weights, coated vs writable stocks, and grain direction avoids wasted sheets and cracked folds.',
    practiceQuestions: [
      { question: 'What are the exact standard ISO dimensions of an A4 sheet of paper?', options: ['148 × 210 mm', '210 × 297 mm', '297 × 420 mm', '420 × 594 mm'], answer: '210 × 297 mm', explanation: 'Standard Nigerian letter, exam, and textbook size.' },
      { question: 'How many A4 sheets can be cut cleanly from ONE single A2 sheet?', options: ['2', '4', '8', '16'], answer: '4', explanation: 'A2 → 2 × A3 → 4 × A4.' },
      { question: 'What does the paper weight measurement "GSM" stand for?', options: ['Gloss Sheet Measure', 'Grams per Square Metre', 'Grain Size Millimetre', 'Grey Scale Mode'], answer: 'Grams per Square Metre', explanation: 'Measures paper density/thickness consistently across sizes.' },
      { question: 'Which paper stock is BEST for crisp school business cards and rigid book covers?', options: ['45 GSM newsprint', '70 GSM bond', '300 GSM coated art card', 'Tissue paper'], answer: '300 GSM coated art card', explanation: 'Thick stiff card resists bending and displays vivid CMYK.' },
      { question: 'Why should students’ write-in workbooks use uncoated bond paper rather than shiny gloss art paper?', options: ['Gloss tears easier', 'Ballpoint/pencil ink smears and refuses to grip glossy clay coatings', 'Gloss is invisible', 'Bond costs 10× more'], answer: 'Ballpoint/pencil ink smears and refuses to grip glossy clay coatings', explanation: 'Uncoated fibres absorb ink cleanly.' },
      { question: 'What happens if thick 300 GSM printed art card is folded hard WITHOUT scoring/creasing first?', options: ['Smooth invisible bend', 'Ink and fibres crack sharply exposing ugly jagged white lines', 'Turns into A4', 'Self-laminates'], answer: 'Ink and fibres crack sharply exposing ugly jagged white lines', explanation: 'Creasing pre-compresses fibres smoothly along the hinge.' },
    ],
  },
];
