import type { ExtraSubjectTopic } from '../../types';

export const TD_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-td-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'First Term',
    order: 1,
    title: 'Drawing Instruments & Standards (BS)',
    summary:
      'Essential Technical Drawing tools (drawing board, Tee-square, 30°/60° and 45° set squares, compass, dividers, French curves, pencil grades 2H–HB), standard ISO/BS A-series paper sizes, and BS 308/8888 line hierarchy conventions.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every bridge, smartphone casing, and factory gearbox in the world started out on a clean sheet of paper governed by one universal graphic language—Technical Drawing! Unlike freehand sketching, engineering drawing obeys strict British Standard (BS 308 / BS 8888) line weights, paper proportions, and precision instruments so a design drawn in Lagos can be manufactured down to the exact millimetre anywhere on Earth.',
    definitions: [
      { term: 'Tee-Square (T-Square)', meaning: 'T-shaped straightedge whose stock slides snugly against the left edge of the drawing board to guide crisp parallel horizontal lines and support set squares.' },
      { term: 'Set Squares (30°/60° & 45°)', meaning: 'Transparent right-angled triangles rested on the Tee-square blade to construct vertical lines and exact multiples of 15°, 30°, 45°, 60°, and 75°.' },
      { term: 'Pencil Grades (2H, H, HB)', meaning: 'Graphite hardness codes: hard 2H/3H pencils draw faint crisp construction lines; medium H draws medium hidden/centre lines; softer HB darkens bold final outlines and lettering.' },
      { term: 'BS Line Hierarchy (Line Types)', meaning: 'Standardized line styles communicating meaning instantly: thick continuous (visible outlines), thin continuous (construction/dimension/hatching), thin short dashes (hidden detail), and chain thin (centre lines).' },
      { term: 'ISO A-Series Paper Sizes (A0–A4)', meaning: 'Metric sheets sharing a constant aspect ratio of 1 : √2, where cutting any sheet in half across its long side produces the next smaller size (A2 = half A1, A3 = 420×297 mm, A4 = 297×210 mm).' },
    ],
    formulas: [
      { label: 'ISO Paper Halving Rule (A0 = 1 m²)', expression: 'A1 = A0 ÷ 2  (841 × 594 mm)  |  A2 = 594 × 420 mm  |  A3 = 420 × 297 mm  |  A4 = 297 × 210 mm', notes: 'Each step halves the longer dimension while preserving the exact √2 : 1 proportion!' },
      { label: 'Combined Set-Square Angle Combinations', expression: '30° + 45° = 75°  |  60° - 45° = 15°  |  45° + 60° = 105°  |  60° + 90° = 150°', notes: 'Stacking both set squares on the Tee-square yields EVERY 15° multiple instantly!' },
    ],
    sections: [
      {
        heading: 'Setting Up the Drawing Board and Using Instruments Properly',
        paragraphs: [
          'Always wipe dust off your drawing board, clamp your A2 or A3 paper cleanly using masking tape at the corners AFTER squaring its bottom edge parallel to the Tee-square blade! Right-handed drafters hold the Tee-square stock firmly against the LEFT board edge—never draw vertical lines along the Tee-square itself, because its stock slips; rest a clean 30°/60° or 45° set square flush on the Tee-square blade and draw upwards.',
          'Keep your compass needle point slightly protruding just past the sharpened chisel-shaped 2H/H compass lead, and never press hard during construction arcs. Store French curves and protractors flat so bevelled edges stay free of nicks.',
        ],
      },
      {
        heading: 'BS 308 / BS 8888 Line Conventions and Line Hierarchy',
        paragraphs: [
          'In WAEC Technical Drawing practicals, line contrast separates distinction candidates from average ones immediately! Visible component outlines MUST stand out clearly in thick continuous HB (~0.5–0.7 mm), while construction circles, extension lines, and projection rays remain feather-light 2H (~0.18–0.25 mm)—visible up close yet never competing with the final object.',
          'Every internal concealed hole or edge is drawn using uniform short thin dashes (Type E/F dashed line), while axes of symmetry, gear pitch circles, and cylindrical centrelines use alternating long-dash and short-dash chain thin lines (long-short-long). Dimension lines end in crisp narrow filled arrowheads (~3:1 length-to-width ratio) touching extension lines cleanly.',
        ],
      },
    ],
    typesList: [
      { name: 'Thick Continuous Line (Type A)', description: 'Dark HB line marking visible outlines and border frames.', example: 'Outer profile of a bracket or shaft.' },
      { name: 'Thin Chain Line (Type G)', description: 'Long-short-long light strokes showing axes and symmetry.', example: 'Centreline running through a drilled cylinder.' },
      { name: 'Thin Dashed Line (Type F)', description: 'Even ~3 mm dashes with 1 mm gaps revealing concealed internal edges.', example: 'Hidden groove behind a machine block.' },
    ],
    characteristics: [
      'A-series drawing paper maintains a strict 1 : √2 side ratio across A0 through A4.',
      'Tee-square stock always stays flush against the straight reference edge of the drawing board.',
      'Construction lines (2H) remain faint and un-erased unless distracting, proving geometric method.',
      'Hidden details NEVER take arrowheads; centre lines extend ~2–3 mm past circle edges.',
    ],
    advantages: [
      'Universal BS/ISO standards prevent misreading of blueprints between designers and machinists.',
      'Proper pencil grading keeps paper spotless without smudgy graphite dust.',
      'Stacking set squares constructs 15°, 75°, and 105° faster and cleaner than measuring by protractor.',
    ],
    disadvantages: [
      'Drawing with one dull HB pencil throughout blurs construction lines with final outlines.',
      'Slanting the compass leg wobbles large-radius arcs and ruins tangency accuracy.',
      'Using drawing pins instead of masking tape damages the board edge and snags the Tee-square.',
    ],
    table: {
      title: 'Standard BS Line Conventions & Pencil Grades',
      headers: ['Line Style', 'Pencil Grade', 'Typical Width', 'Engineering Application'],
      rows: [
        ['Continuous Thick', 'HB', '0.5–0.7 mm', 'Visible outlines, borders, title block frame'],
        ['Continuous Thin', '2H', '0.2–0.25 mm', 'Construction arcs, dimension/extension lines, hatching'],
        ['Dashed Thin', 'H', '0.25–0.35 mm', 'Hidden internal edges & blind holes'],
        ['Chain Thin (Long-Short)', '2H / H', '0.25 mm', 'Axes of symmetry, bolt circle centres, pitch lines'],
        ['Cutting Plane (Chain Ends Thick)', 'HB / H', '0.5 ends / 0.25', 'Location and direction arrows of sectional views'],
      ],
    },
    diagram: {
      title: 'Set-Square Combination & Line Types',
      ascii:
        '  Visible Outline (HB) : ─────────────────────────────\n' +
        '  Hidden Edge (H)      : ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─\n' +
        '  Centre Line (2H/H)   : ───── ─ ───── ─ ───── ─ ─────\n' +
        '  Construction (2H)    : ............................. (very faint!)',
      description: 'Visual comparison of standard BS line hierarchy required on every engineering drawing sheet.',
    },
    workedExamples: [
      {
        problem: 'A drafting office orders A1 sheets (594 × 841 mm) and wants to cut one A1 sheet cleanly into identical A3 drawing sheets. How many A3 sheets are obtained and what are their exact millimetre dimensions?',
        steps: [
          'Halving A1 once across its 841 mm side gives two A2 sheets of 594 × 420 mm.',
          'Halving each A2 sheet across its 594 mm side gives two A3 sheets of 420 × 297 mm.',
          'Total A3 sheets from one A1 sheet = 2 × 2 = 4 sheets.',
        ],
        answer: '4 A3 sheets, each measuring 420 mm × 297 mm.',
      },
      {
        problem: 'Explain how to construct an exact 75° line upward to the right from a horizontal base line using ONLY your Tee-square and two set squares (no protractor).',
        steps: [
          'Rest the Tee-square firmly flat horizontally below the vertex.',
          'Place the 45° set square edge along the Tee-square blade.',
          'Slide the 30°/60° set square cleanly onto the sloped 45° hypotenuse so its 30° corner adds directly onto 45°: 45° + 30° = 75°!',
        ],
        answer: 'Combine 45° + 30° edges resting directly on the horizontal Tee-square blade.',
      },
    ],
    keyPoints: [
      'Use 2H for faint construction lines, H for hidden/centre lines, and HB for dark final outlines.',
      'Align A2/A3 sheet edges with the Tee-square and secure corners cleanly with masking tape.',
      'ISO paper sizes maintain 1 : √2 ratio; every size halves the previous area (A3 = 420 × 297 mm).',
      'Never trace freehand arcs when a compass or French curve is specified.',
      'Consistent BS line weights turn simple geometry into industrial-grade engineering drawings.',
    ],
    topicSummary:
      'Technical Drawing relies on accurate instruments (board, Tee-square, set squares, graded pencils), standardized ISO paper sheets, and strict BS line hierarchy to communicate designs unambiguously.',
    practiceQuestions: [
      { question: 'Which pencil grade is best suited for bold visible final outlines vs faint construction lines?', answer: 'HB for bold visible outlines; 2H (or 3H) for faint construction lines.', explanation: 'Harder leads draw sharp faint construction lines without smudging.' },
      { question: 'State the standard dimensions in millimetres of an A3 and an A4 drawing sheet.', answer: 'A3 = 420 × 297 mm; A4 = 297 × 210 mm.', explanation: 'Each step halves the previous longer side.' },
      { question: 'What is the purpose of a thin chain (long-short-long) line on a cylindrical part drawing?', answer: 'To mark centrelines, axes of symmetry, or pitch circles.', explanation: 'Chain thin lines distinguish symmetry axes from hidden edges (short dashes).' },
      { question: 'How can you construct a 15° angle above horizontal using only set squares and a Tee-square?', answer: 'Subtract 45° from 60° by placing the 60° edge of one set square against the 45° edge (60° − 45° = 15°).', explanation: 'Set-square differences/sums generate every 15° increment accurately.' },
      { question: 'Why should masking tape—not metal thumbtacks—be used to fasten drawing paper?', answer: 'Masking tape lies flat so the Tee-square blade and set squares glide smoothly without snagging or puncturing the board.', explanation: 'Pin holes ruin smooth wooden board surfaces.' },
      { question: 'What ratio defines a standard neat dimension arrowhead in BS 308/8888?', answer: 'Approximately 3 : 1 (length three times width), slender and neatly filled.', explanation: 'Stubby wide triangles look clumsy and obscure nearby dimensions.' },
    ],
  },
  {
    id: 'sss-td-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'First Term',
    order: 2,
    title: 'Lettering, Title Blocks & Bordering',
    summary:
      'Constructing clean page borders and margin spacing, designing standardized engineering title blocks (scale, projection symbol, date, unit, sheet number), and executing vertical/inclined Single-Stroke Gothic block lettering between light guidelines.',
    readMinutes: 15,
    notes: [],
    introduction:
      'A brilliant engineering drawing with sloppy handwriting looks amateurish—and misread "3" vs "8" dimensions can ruin thousands of manufactured metal brackets! Technical lettering is NOT cursive penmanship; every letter and numeral follows crisp, single-stroke Gothic proportions anchored between razor-light parallel guidelines inside a crisp border and standardized title block.',
    definitions: [
      { term: 'Border Line & Margins', meaning: 'Dark HB rectangular frame bounding the usable drawing area, typically set 10–15 mm inside trimmed paper edges (wider 20 mm left margin when sheets are filed/bound).' },
      { term: 'Title Block', meaning: 'Structured bottom-right rectangular box displaying candidate/drafter name, school/firm, drawing title, scale (e.g. 1:1, 1:5), projection symbol, unit (mm), date, and sheet number.' },
      { term: 'Single-Stroke Gothic Lettering', meaning: 'Uniform-thickness sans-serif capital letters without decorative serifs or curls, either strictly vertical (90°) or slanted neatly forward at ~75°.' },
      { term: 'Guidelines (Construction Lines)', meaning: 'Very light continuous 2H parallel lines guiding uniform uppercase height (typically 5–7 mm for titles, 3–3.5 mm for notes) and inter-line spacing.' },
      { term: 'Arrowheads & Leader Lines', meaning: 'Slanted straight lines pointing from notes directly to a specific surface or hole, terminating in a solid slender 3:1 arrowhead or dot.' },
    ],
    formulas: [
      { label: 'Standard Letter Proportion Ratio', expression: 'Normal Width ≈ (5/7) × Height   |   Word Gap ≈ Height (h)   |   Row Gap ≈ (3/5) × h', notes: 'Wait: Narrow letters I takes minimal width, while wide M and W expand cleanly to ~6/7 or 1× height!' },
      { label: 'Standard A3 Margin Rule (WAEC Style)', expression: 'Left Binding Margin = 20 mm   |   Top / Right / Bottom Margins = 10 mm each', notes: 'Check candidate paper instructions first: many WAEC sheets specify uniform 10–15 mm margins around all four edges.' },
    ],
    sections: [
      {
        heading: 'Setting Up Page Borders and Standardized Title Blocks',
        paragraphs: [
          'Before drawing a single circle, always frame your sheet cleanly using a 2H construction grid measured from the paper edges (commonly 10 mm top/right/bottom and 15–20 mm left) and darken the finished rectangle crisply with an HB pencil using your Tee-square and set square so corners meet cleanly without crossing.',
          'Anchor your Title Block flush into the bottom-right corner of the border (typically ~150–180 mm wide × 40–55 mm tall subdivided into neat rows). Every complete industrial and exam title block carries six mandatory fields: Drawing Title, Candidate Name/Number, Scale (e.g. FULL SIZE 1:1 or 1:2), Dimensional Unit (ALL DIMENSIONS IN mm), Angle of Projection Symbol (1st or 3rd), and Date.',
        ],
      },
      {
        heading: 'Mastering Upright and 75° Inclined Gothic Lettering',
        paragraphs: [
          'Good lettering depends 90% on parallel guidelines and steady stroke rhythm! Rule feather-light 2H top and bottom guidelines (5 mm apart for headings, 3 mm for small dimensions) along your Tee-square BEFORE writing a single word. Never try to draw letters thicker by painting back and forth—use ONE confident, uniform HB stroke.',
          'Maintain consistent spacing by eyeing equal white AREA between adjacent letters (bring A and V closer slightly, give I and H tidy breathing room) and leaving roughly one letter-height gap between whole words. Never mix upright 90° and slanted 75° lettering inside the same sheet!',
        ],
      },
    ],
    typesList: [
      { name: 'Vertical Single-Stroke Gothic', description: 'Crisp 90° upright capitals favored on architectural & WAEC exam sheets.', example: 'TITLE: SUPPORT BRACKET  |  SCALE 1:1' },
      { name: 'Inclined (~75°) Gothic Lettering', description: 'Forward-slanted at 75° (easily guided with combined 45°+30° set squares!).', example: 'ALL DIMENSIONS IN MILLIMETRES' },
      { name: 'Fraction & Dimension Numerals', description: 'Full-height integers with clear crisp strokes preventing 3/5/8 confusion.', example: 'Ø 24  |  R 12  |  145 mm' },
    ],
    characteristics: [
      'All lettering on engineering sheets uses uniform-thickness uppercase strokes (or standardized lower-case notes).',
      'Faint 2H guidelines ALWAYS bracket top and bottom letter heights evenly.',
      'Title blocks sit strictly in the bottom-right corner inside the border frame.',
      'Never underline engineering notes or let letter tails crash across object outlines.',
    ],
    advantages: [
      'Uniform lettering immediately signals discipline and makes micro-filmed/photocopied plans readable.',
      'Standardized title blocks tell builders scale, units, and projection at a single glance.',
      '75° guide ticks ruled via 30°+45° set squares keep slanted capitals effortlessly parallel.',
    ],
    disadvantages: [
      'Omitting 2H guidelines creates wavy, uneven uppercase heights that drop presentation marks.',
      'Mixing upright and slanted fonts on one sheet breaks visual consistency.',
      'Forgetting to state "ALL DIMENSIONS IN mm" can cause 10× or 25.4× machining errors.',
    ],
    table: {
      title: 'Recommended BS 308 Lettering Heights (mm)',
      headers: ['Sheet Feature', 'Recommended Height', 'Pencil Grade', 'Notes'],
      rows: [
        ['Main Drawing Title / Heading', '7 mm (or 6 mm)', 'HB', 'Inside bottom-right title block or section headers'],
        ['Subtitles & Section Labels', '5 mm', 'HB', 'e.g. "SECTION A-A", "PLAN", "FRONT ELEVATION"'],
        ['Dimensions & General Notes', '3.5 mm (or 3 mm)', 'H / HB', 'Aligned readable from bottom or right edge'],
        ['Guidelines (top & bottom)', '— (0.2 mm faint)', '2H', 'Kept light; DO NOT erase if neat'],
      ],
    },
    diagram: {
      title: 'Bottom-Right Title Block & Border Layout',
      ascii:
        '  ┌──────────────────────────────────────────────────────┐ 10 mm margin\n' +
        '  │                                                      │\n' +
        '  │               [MAIN DRAWING WORKSPACE]               │\n' +
        '  │                            ┌─────────────────────────┤\n' +
        '  │                            │ TITLE: MACHINED BLOCK   │\n' +
        '  │                            ├──────────┬──────────────┤\n' +
        '  │                            │ SCALE 1:1│ UNIT: mm     │\n' +
        '  │                            ├──────────┼──────────────┤\n' +
        '  │                            │ PROJ: 1ST│ NAME / DATE  │\n' +
        '  └────────────────────────────┴──────────┴──────────────┘',
      description: 'Standard layout placing the subdivided title block flush inside the lower-right corner of the border.',
    },
    workedExamples: [
      {
        problem: 'Design the layout spacing for two stacked lines of 5 mm upright Gothic titles inside the title block row whose total height is 18 mm.',
        steps: [
          'Allocate balanced top and bottom margins inside the 18 mm cell and a neat gap between the two rows.',
          '2.5 mm top space + 5 mm line 1 + 3 mm inter-line gap + 5 mm line 2 + 2.5 mm bottom space = 18.0 mm total!',
          'Rule four ultra-light 2H horizontal lines at 2.5, 7.5, 10.5, and 15.5 mm from the top border.',
        ],
        answer: 'Guidelines at 2.5 mm, 7.5 mm (Line 1), 10.5 mm, and 15.5 mm (Line 2) cleanly centre both 5 mm rows.',
      },
      {
        problem: 'A student draws a gearbox shaft 50 mm long on an A3 sheet, labels it "50" without units, and omits the scale box. State two critical workshop risks caused by these omissions.',
        steps: [
          'Risk 1 (Unit Confusion): Without "ALL DIMENSIONS IN mm", a foreign workshop might read "50" as 50 cm or 50 inches.',
          'Risk 2 (Scale Confusion): Without "SCALE 1:1" (or 1:2), an inspector measuring with a ruler cannot tell if a reduced view represents half size or full size.',
        ],
        answer: 'Risks unit misinterpretation (mm vs cm/in) and impossible physical size verification.',
      },
    ],
    keyPoints: [
      'Draw crisp HB borders ~10 mm from sheet edges (20 mm left if bound for filing).',
      'Always rule faint 2H parallel top and bottom guidelines before writing ANY lettering.',
      'Use uniform single-stroke Gothic capitals—upright (90°) or inclined (75°), never mixed.',
      'Title blocks sit bottom-right and state Title, Name, Scale, Units (mm), Date, and Projection.',
      'Maintain balanced visual gaps between letters and ~1 letter-height space between words.',
    ],
    topicSummary:
      'Clean page borders, well-structured title blocks, and guideline-anchored single-stroke Gothic lettering make technical drawings crisp, standardized, and workshop-safe.',
    practiceQuestions: [
      { question: 'Where on a standard engineering drawing sheet is the Title Block ALWAYS located?', answer: 'Flush in the bottom-right corner inside the border frame.', explanation: 'Keeps key metadata immediately visible even when blueprints are folded or stacked.' },
      { question: 'List five essential items every technical drawing Title Block must state.', answer: 'Drawing Title, Scale, Unit (e.g., mm), Projection Symbol/Method, and Drafter Name/Date.', explanation: 'Prevents misreading size, origin, and view arrangement.' },
      { question: 'What exact angle is standard for inclined single-stroke Gothic lettering?', answer: '75° clockwise from horizontal (easily guided with 45° + 30° set squares).', explanation: 'Matches natural forward slant while remaining crisp and uniform.' },
      { question: 'Why must faint 2H guidelines ALWAYS be ruled before lettering?', answer: 'To guarantee consistent uppercase heights and perfectly straight horizontal text alignment.', explanation: 'Freehand unguided text visibly slopes and varies in size.' },
      { question: 'What width ratio should word spacing roughly equal compared to letter height (h)?', answer: 'Approximately equal to the letter height h (roughly one wide letter space like O or H).', explanation: 'Prevents adjacent words from visually blurring together.' },
      { question: 'Why is the left border margin often widened to 20 mm while top/right/bottom stay 10 mm?', answer: 'To leave safe punching and binding space when drawings are clipped into folio folders.', explanation: 'Protects main geometry from punch holes.' },
    ],
  },
  {
    id: 'sss-td-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'First Term',
    order: 3,
    title: 'Geometrical Constructions (Angles/Lines)',
    summary:
      'Compass-and-straightedge plane geometry: bisecting lines and angles, erecting perpendiculars at/from points, dividing straight lines into any equal or proportional ratio parts, and constructing regular polygons (triangle to octagon) inside circles or on a base.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Forget guessing with a plastic protractor—true mechanical precision starts with just a sharp compass and straightedge! Whether dividing a 97 mm shaft cleanly into 7 equal bolt intervals without messy decimal rounding, constructing an exact 67.5° chamfer, or laying out a 7-sided heptagon gear blank, Thales-style parallel projection and compass bisection solve it cleanly every time.',
    definitions: [
      { term: 'Perpendicular Bisector', meaning: 'Line cutting a segment AB cleanly at 90° through its exact midpoint using two intersecting equal arcs of radius greater than ½AB centred at A and B.' },
      { term: 'Line Division by Proportional Ray', meaning: 'Geometric method dividing any segment AB into n equal parts (even n = 7 or 11!) by stepping n equal compass ticks along an acute ray from A and projecting parallels back from step n to B.' },
      { term: 'Angle Bisection', meaning: 'Dividing any given angle ∠AOB accurately into two equal halves by striking an initial arc across both arms and intersecting equal arcs from those two points.' },
      { term: 'Regular Polygon', meaning: 'Closed straight-sided figure having ALL sides equal and ALL interior angles equal (e.g., equilateral triangle 60°, square 90°, pentagon 108°, hexagon 120°, octagon 135°).' },
      { term: 'Universal Polygon Method (4–6 Rule)', meaning: 'Classic compass construction building ANY n-sided regular polygon on a given base AB: point 4 (circle centred on perpendicular bisector using 45° line) fits a square, point 6 (arc radius AB) fits a hexagon, and midpoint 5 gives the pentagon centre!' },
    ],
    formulas: [
      { label: 'Regular n-Gon Angles Formula', expression: 'Exterior Angle = 360° / n   |   Interior Angle = 180° - (360° / n) = [(n - 2) × 180°] / n', notes: 'Wait: For hexagon (n=6): Ext = 60°, Int = 120°. For octagon (n=8): Ext = 45°, Int = 135°!' },
      { label: 'Hexagon Across Corners vs Across Flats', expression: 'Hexagon Side Length = Circumradius R   |   Across Corners (A/C) = 2R   |   Across Flats (A/F) = √3 · R ≈ 1.732 R', notes: 'Vital for nut/bolt heads! A 60° set square builds an exact nut profile fast.' },
    ],
    sections: [
      {
        heading: 'Exact Line Division and Compass Angle Construction',
        paragraphs: [
          'Suppose a blueprint asks you to divide an awkward 113 mm plate evenly into 7 bays. Dividing 113 ÷ 7 = 16.1428 mm by ruler invites cumulative error! Instead, draw ANY convenient acute ray AC (~30° below AB), step off 7 equal arbitrary compass marks (1, 2, 3, 4, 5, 6, 7) along AC, join point 7 straight to B, then slide your set square against your straightedge to rule exact lines parallel to 7B through points 6, 5, 4, 3, 2, and 1 onto AB!',
          'Similarly, swinging ONE fixed compass radius R from an origin marks off 60° cleanly—Wait: bisecting 60° gives 30°, bisecting 30° gives 15°! Erecting 60° + 60° = 120° and bisecting between 60° and 120° gives exact 90°, which bisects into 45°, 22.5°, or sums to 75° (60° + 15°) and 105° (90° + 15°)!',
        ],
      },
      {
        heading: 'Universal Construction of Regular Polygons (Inscribed & Base)',
        paragraphs: [
          'To draw a regular polygon on a GIVEN BASE AB (say side 45 mm): construct the perpendicular bisector of AB upward, draw a 45° diagonal from A to cut the bisector at Point 4 (the square’s circumcircle centre!), and strike an arc radius AB from A (or B) to cut the bisector at Point 6 (the hexagon’s circumcircle centre!). Bisect segment 4–6 cleanly to locate Point 5 (the pentagon’s centre!), then step that exact spacing (4–5 or 5–6) upward along the bisector to find centres 7 (heptagon), 8 (octagon), and beyond! Set your compass from centre n to A, draw the circumcircle, and step side AB around cleanly.',
          'For an inscribed polygon inside a GIVEN CIRCLE diameter AB: divide diameter AB into n equal parts using the ray method, strike arcs radius AB from A and B to cross at P outside, draw a line from P through division tick 2 ONLY onto the opposite arc C—chord AC equals the exact n-gon side!',
        ],
      },
    ],
    typesList: [
      { name: 'Thales Parallel Line Division', description: 'Splits any segment into equal or weighted ratios (e.g., 2:3:5) with zero arithmetic error.', example: 'Step 2+3+5 = 10 ticks on ray, connect 10 to B.' },
      { name: '60°-Based Compass Angles', description: 'Exact multiples/halves of 60° and 90° without protractor slip.', example: '90°, 60°, 45°, 30°, 15°, 75°, 105°, 135°.' },
      { name: 'Point-4 / Point-6 Polygon Scale', description: 'Produces pentagon (5), hexagon (6), heptagon (7), octagon (8) on one base.', example: 'Step distance 5–6 upward above 6 to mark 7 and 8.' },
    ],
    characteristics: [
      'Leave ALL faint 2H construction arcs and rays visible to prove geometric accuracy.',
      'Sliding set square on a second straightedge keeps parallel division rays dead accurate.',
      'Every regular polygon’s vertices lie on one single circumscribing circle.',
      'In a hexagon, every side length equals the radius of its circumscribed circle!',
    ],
    advantages: [
      'Eliminates cumulative ruler rounding error when dividing odd lengths like 97 mm into 7 parts.',
      'Universal 4-5-6-7-8 method builds ANY polygon on a fixed edge with one compass setting per circle.',
      'Forms the bedrock of gear layouts, bolt heads, trusses, and scales.',
    ],
    disadvantages: [
      'Even slight compass hinge wobble misaligns final polygon closure on the last side.',
      'Sliding set squares carelessly without anchoring the base straightedge twists parallel lines.',
      'In the general circle-division method, projecting through tick 3 instead of tick 2 ruins the polygon!',
    ],
    table: {
      title: 'Regular Polygons Summary (n = 3 to 8)',
      headers: ['Polygon', 'Sides (n)', 'Exterior Angle', 'Interior Angle', 'Fastest Construction'],
      rows: [
        ['Equilateral Triangle', '3', '120°', '60°', 'Compass radius = side from both ends'],
        ['Square', '4', '90°', '90°', 'Perpendiculars + radius = side'],
        ['Pentagon', '5', '72°', '108°', 'Point 5 (midpoint of 4–6) or 72° steps'],
        ['Hexagon', '6', '60°', '120°', 'Step radius R six times around circle!'],
        ['Heptagon', '7', '51.43°', '128.57°', 'Point 7 above 6, or circle-diameter ray'],
        ['Octagon', '8', '45°', '135°', 'Square + 45° corners or Point 8'],
      ],
    },
    diagram: {
      title: 'Point 4–5–6–7–8 Universal Base Polygon Centres',
      ascii:
        '            | (Perpendicular Bisector of AB)\n' +
        '            8  (Octagon centre: step = 5–6)\n' +
        '            7  (Heptagon centre)\n' +
        '            6  (Arc radius AB from A cuts bisector)\n' +
        '            5  (Exact midpoint of 4–6: Pentagon centre)\n' +
        '            4  (45° ray from A cuts bisector: Square centre)\n' +
        '     A ─────┴───── B',
      description: 'Vertical locus of circumcircle centres along the perpendicular bisector of base AB.',
    },
    workedExamples: [
      {
        problem: 'Explain how to divide a 92 mm line AB into the exact proportional ratio 2 : 3 : 4 cleanly without calculating decimals.',
        steps: [
          'Total parts = 2 + 3 + 4 = 9.',
          'Draw an acute ray AC from A and step off 9 equal arbitrary compass arcs numbered 1 through 9.',
          'Join tick 9 straight to B, then construct lines parallel to 9B passing through ticks 2 (=2) and 5 (=2+3).',
          'Those two intersections split AB into exact lengths in ratio 2 : 3 : 4!',
        ],
        answer: 'Step 9 ticks on ray AC, join 9 to B, and draw parallels from ticks 2 and 5 onto AB.',
      },
      {
        problem: 'Calculate the interior angle and Across-Flats (A/F) width of a regular hexagonal nut whose side length is 20 mm.',
        steps: [
          'For n = 6, Exterior angle = 360° / 6 = 60° → Interior angle = 180° − 60° = 120°.',
          'Circumradius R equals side length = 20 mm, so Across Corners = 2(20) = 40 mm.',
          'Across Flats (wrench jaw opening) = √3 × R = 1.732 × 20 = 34.64 mm.',
        ],
        answer: 'Interior angle = 120°; Across Flats ≈ 34.6 mm.',
      },
    ],
    keyPoints: [
      'Use Thales parallel projection to divide ANY segment into n equal or proportional parts.',
      'Compass radius swung along its own arc cuts exact 60° slices—bisect repeatedly for 30°, 15°, 45°, 75°.',
      'Inside a circle, the hexagon side equals the radius exactly.',
      'Along a base’s perpendicular bisector, Point 5 lies midway between Point 4 (45°) and Point 6 (radius AB).',
      'Always keep faint 2H construction arcs crisp and visible for full method marks.',
    ],
    topicSummary:
      'Plane geometrical constructions turn basic compass arcs and sliding set-square parallels into exact angles, proportional segment divisions, and precision regular polygons.',
    practiceQuestions: [
      { question: 'What total equal compass ticks do you step off on an auxiliary ray to divide segment PQ in the ratio 3 : 5?', answer: '3 + 5 = 8 equal ticks (joining tick 8 to Q and drawing a parallel through tick 3).', explanation: 'Summing ratio parts splits the ray into uniform segments cleanly.' },
      { question: 'In the universal base-polygon construction, how are Points 4 and 6 located on the perpendicular bisector of AB?', answer: 'Point 4 is where a 45° line from A (or B) meets the bisector; Point 6 is where an arc of radius AB centred at A meets the bisector.', explanation: 'Bisecting 4–6 locates Point 5 (pentagon), and stepping 5–6 upward gives Points 7, 8, etc.' },
      { question: 'Find the interior and exterior angle of a regular octagon (n = 8).', answer: 'Exterior angle = 360°/8 = 45°; Interior angle = 180° − 45° = 135°.', explanation: 'Exterior and interior angles at every vertex sum to 180°.' },
      { question: 'How do you find the circumcentre of a regular hexagon given only its circumcircle?', answer: 'It is the circle centre itself; step the circle radius 6 times straight around the circumference!', explanation: 'Six equilateral triangles meet at the hexagon centre.' },
      { question: 'Why is sliding a set square along a stationary ruler better than eyeing parallels visually?', answer: 'It guarantees geometrically uniform slope angles down to sub-millimetre tolerances.', explanation: 'True geometric division relies on strictly parallel transversal lines.' },
      { question: 'Through which numbered division on a circle’s diameter AB do you project from apex P in the universal inscribed polygon method?', answer: 'Always through division tick 2 from end A.', explanation: 'Chord from A to where ray P–2 crosses the opposite arc equals the exact side for ANY n-gon.' },
    ],
  },
  {
    id: 'sss-td-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'First Term',
    order: 4,
    title: 'Scales: Plain & Diagonal Scales',
    summary:
      'Representative Fraction (RF) calculations, designing linear Plain Scales (reading two units e.g. metres and decimetres) and precision Diagonal Scales (reading three decimal/fractional units e.g. metres, decimetres, centimetres via similar triangles), plus reading target distances accurately.',
    readMinutes: 17,
    notes: [],
    introduction:
      'You obviously cannot draw a 40-metre Nigerian warehouse full size on an A3 sheet—nor can you fit a 4 mm watch gear on paper at 1:1 without shrinking or zooming proportionally! Engineering Scales let drafters shrink buildings cleanly (1:100) or enlarge micro-parts (10:1) while letting anyone read dimensions down to two or three exact units directly off a custom drawn scale bar.',
    definitions: [
      { term: 'Representative Fraction (RF)', meaning: 'Dimensionless scale ratio comparing Drawing Length to Actual Object Length in the SAME unit: RF = (Length on Drawing) ÷ (Actual Length on Ground).' },
      { term: 'Scale of Reduction vs Enlargement', meaning: 'Reduction scale has RF < 1 (e.g. 1:50 for houses); Full Size has RF = 1 (1:1); Enlargement scale has RF > 1 (e.g. 5:1 for watch gears).' },
      { term: 'Plain Scale', meaning: 'Bar scale subdivided into primary main units (right of zero) and ONE subdivided unit to the left of zero, measuring up to TWO consecutive units (e.g. metres & decimetres, or km & hectometres).' },
      { term: 'Diagonal Scale', meaning: 'Enhanced rectangular scale using horizontal parallel rows and slanted diagonals (similar triangles!) to split the sub-unit even further—reading THREE consecutive units (e.g. 3.47 m = 3 m, 4 dm, 7 cm!).' },
      { term: 'Length of Scale (LOS)', meaning: 'Actual physical length drawn on the paper: LOS = RF × Maximum Distance to be measured by the scale.' },
    ],
    formulas: [
      { label: 'Core Scale Equations (Use Identical Units!)', expression: 'RF = (Drawing Distance) / (Actual Distance)    [convert BOTH to cm or mm!]\nLength of Scale (LOS) = RF × Max Capacity', notes: 'Wait: NEVER divide cm by km without converting! Remember 1 km = 100,000 cm; 1 m = 100 cm!' },
      { label: 'Diagonal Scale Subdivision Mechanics', expression: 'Main Divisions (Right of 0) + Sub-divisions (Left of 0) + Horizontal Rows (Vertical axis)\nReading Point: [Main Mark Right of 0] ◄─── span ───► [Sub-column k, Row r]', notes: 'Using 10 diagonal steps × 10 vertical rows divides each primary unit cleanly into 100 equal parts!' },
    ],
    sections: [
      {
        heading: 'Computing RF and Drawing a Clean Plain Scale',
        paragraphs: [
          'Suppose a map represents 4 km using an 8 cm segment, and you must construct a Plain Scale reading kilometres and hectometres up to 6 km. Step 1: Convert BOTH lengths to cm: RF = 8 cm / (4 × 100,000 cm) = 1 / 50,000 (1:50,000). Step 2: Length of Scale (LOS) for 6 km max = (1/50,000) × (6 × 100,000 cm) = 12 cm!',
          'Step 3: Draw a 12 cm base line, divide it into 6 equal 2 cm primary units, and label ZERO (0) at the END of the FIRST block—so markings run 1 (left) ← 0 → 1, 2, 3, 4, 5 km! Why place 0 on the second tick instead of the left edge? Because placing 0 inside lets you subdivide ONLY the leftmost block into 10 sub-parts (hectometres) so your dividers can span e.g. 3.4 km in ONE single pick-up from 3 km across 0 to tick 4 left!',
        ],
      },
      {
        heading: 'How Diagonal Scales Unlock Three-Unit Precision',
        paragraphs: [
          'When you need three units—such as metres, decimetres, and centimetres (e.g. 2.68 m)—ten sub-ticks on a 2 cm plain block sit only 2 mm apart, leaving zero room to split 2 mm into ten 0.2 mm centimetres! The genius Diagonal Scale fixes this using Similar Triangles.',
          'Above the Plain Scale sub-block (left of 0), build 10 evenly spaced horizontal rows upward (~3 mm each, total 30 mm high). Now draw slanted diagonals joining bottom tick 0 to TOP tick 1, bottom 1 to TOP 2, up to bottom 9 to TOP 10! At row 8 upward, similar triangles guarantee the diagonal has shifted exactly 8/10 of one sub-unit! To mark 2.68 m cleanly, place one divider leg on Vertical Line 2 m at Row 8, and the other leg where Diagonal 6 crosses Row 8!',
        ],
      },
    ],
    typesList: [
      { name: 'Plain Scale (2 Units)', description: 'Reads primary unit + 1 subdivision left of zero.', example: 'Metres and decimetres (e.g. 4.7 m).' },
      { name: 'Diagonal Scale (3 Units)', description: 'Adds vertical grid rows + slanted lines via similar triangles.', example: 'Metres, decimetres, centimetres (e.g. 3.64 m).' },
      { name: 'Vernier / Scale of Chords', description: 'Specialized angular or sliding scales (Scale of Chords measures angles via arcs!).', example: 'Direct mechanical layout without protractor.' },
    ],
    characteristics: [
      'RF is ALWAYS written as a unitless ratio (1:50, not "1 cm:50 m").',
      'Tick ZERO sits one primary unit right of the scale’s left edge.',
      'Left sub-division numbers increase LEFTWARDS away from 0 (0, 2, 4, 6, 8, 10).',
      'Main primary numbers increase RIGHTWARDS from 0 (0, 1, 2, 3, 4...).',
    ],
    advantages: [
      'Lets builders read scaled measurements directly with dividers—even if blueprints shrink/enlarge during printing!',
      'Diagonal scales achieve 0.01-unit precision comfortably without crowding micro-ticks.',
      'Works effortlessly across metric (10×10) and imperial (12 in/ft, 3 ft/yd) unit systems.',
    ],
    disadvantages: [
      'Starting numbering at 0 on the extreme left edge breaks single-step divider measurement.',
      'Connecting bottom tick 0 straight vertical instead of diagonally to top tick 1 voids the third digit.',
      'Forgetting unit conversions when computing RF produces wrong Length of Scale.',
    ],
    table: {
      title: 'Plain Scale vs Diagonal Scale Comparison',
      headers: ['Feature', 'Plain Scale', 'Diagonal Scale'],
      rows: [
        ['Precision / Units Read', 'Two consecutive units (e.g. m, dm)', 'Three consecutive units (e.g. m, dm, cm)'],
        ['Geometric Principle', 'Direct linear subdivision', 'Similar triangles via slanted diagonals & rows'],
        ['Typical Height', 'Single strip (~8–10 mm high)', 'Multi-row box (~30–40 mm high)'],
        ['Best Application', 'Maps, architectural plans (1:50–1:100k)', 'Precision mechanical / civil layout (3 digits)'],
      ],
    },
    diagram: {
      title: 'Anatomy of a Diagonal Scale Reading 2.64 m',
      ascii:
        '  Cm 10 ─────────────────────────────── (Row 10)\n' +
        '      │ \\  \\  \\  \\  \\  \\  \\  \\  \\  \\  │\n' +
        '    4 ├───•────────────────────────•──┤  <── Pick 2.64 m along Row 4!\n' +
        '      │   (Diag 6, Row 4)      (Line 2, Row 4)\n' +
        '    0 └───┴──┴──┴──┴──┴──┴──┴──┴──┴──┴──┴──────────┴──────────┴──\n' +
        '     10   6          dm              0          1          2  Metres',
      description: 'Similar triangles shift each diagonal 0.1 sub-unit per row; reading sits horizontally along the third-digit row (4 cm) between Diagonal 6 dm and Main Line 2 m.',
    },
    workedExamples: [
      {
        problem: 'A rectangular factory floor measures 50 m × 30 m, represented on a drawing as 25 cm × 15 cm. Compute the RF and the exact Length of Scale required to construct a diagonal scale reading metres, decimetres, and centimetres up to 40 metres.',
        steps: [
          'Match units cleanly: Actual 50 m = 50 × 100 = 5,000 cm.',
          'RF = Drawing Length ÷ Actual Length = 25 cm ÷ 5,000 cm = 1 / 200 (1:200).',
          'Check width too: 15 cm / 3,000 cm = 1 / 200 (consistent!).',
          'Length of Scale (LOS) = RF × Max Capacity = (1 / 200) × (40 × 100 cm) = 4,000 / 200 = 20 cm!',
          'Divide the 20 cm LOS into 4 main blocks (5 cm each = 10 m each? Wait: 4 blocks × 10 m = 40 m, OR better: make 8 blocks of 2.5 cm = 5 m, OR draw max 40 m as 4 tens = 40 m if 1 m steps needed wait: to read metres-dm-cm directly, 1 block = 1 m requires 40 blocks—too tiny! Wait: 4 blocks × 10 m reads tens-metres-dm, OR if LOS represents 4 m wait: for 40 m in 1:200, 1 m = 0.5 cm! So 10 m block = 5 cm → 10 subdivisions of 5 mm = 1 m each, 10 vertical rows = 1 dm each!).',
        ],
        answer: 'RF = 1 : 200; Length of Scale = 20.0 cm (divided into 4 main blocks of 10 m, sub-divided into 1 m and 0.1 m/1 dm!).',
      },
      {
        problem: 'On a diagonal scale marked in yards (main), feet (3 diagonals), and inches (12 horizontal rows), how do you pick off 2 yd 2 ft 9 in?',
        steps: [
          'Locate Horizontal Row 9 (representing 9 inches upward from base line 0).',
          'Place right divider point where Main Line 2 yd meets Row 9.',
          'Place left divider point where Diagonal 2 ft (slanted from bottom 2 ft to top 3 ft) intersects Row 9.',
        ],
        answer: 'Span horizontally along Row 9 (inches) from Diagonal 2 ft to Main Vertical 2 yd.',
      },
    ],
    keyPoints: [
      'Always convert drawing and real lengths into the SAME unit before computing RF.',
      'Length of Scale (LOS) = RF × Maximum Reading Capacity.',
      'Place ZERO after the first primary block so subdivisions extend leftward from 0.',
      'Plain scales read 2 units; Diagonal scales use similar triangles to read 3 units.',
      'Always label RF clearly centered right beneath your finished scale bar!',
    ],
    topicSummary:
      'Representative Fractions convert true dimensions into clean drawing lengths, letting Plain Scales read two units linearly and Diagonal Scales resolve three units via similar triangles.',
    practiceQuestions: [
      { question: 'Calculate the RF if an actual distance of 25 metres is shown as 5 cm on paper.', answer: 'RF = 5 cm / (25 × 100 cm) = 5 / 2,500 = 1 : 500.', explanation: 'Convert metres to centimetres first so units cancel cleanly.' },
      { question: 'Find the Length of Scale needed to measure up to 60 m at RF = 1 : 400.', answer: 'LOS = (1/400) × 6,000 cm = 15 cm.', explanation: '60 m equals 6,000 cm; multiply by RF directly.' },
      { question: 'Why is the "0" tick placed one division from the left end rather than at the extreme edge of a Plain/Diagonal scale?', answer: 'So subdivisions sit strictly left of 0, allowing combined whole + fractional distances (e.g., 3.4 m) to be measured in one divider span across 0.', explanation: 'Eliminates manual addition of two separate spans.' },
      { question: 'How many horizontal rows are required in the vertical column of a Diagonal scale reading metres, decimetres, and centimetres?', answer: '10 equal horizontal rows (since 1 decimetre = 10 centimetres).', explanation: 'Rows always match the conversion factor between the 2nd and 3rd units.' },
      { question: 'Distinguish a Reduction scale (RF < 1) from an Enlargement scale (RF > 1) with examples.', answer: 'Reduction (e.g., 1:100) shrinks large houses/bridges to fit paper; Enlargement (e.g., 5:1) magnifies tiny screws/gears for visibility.', explanation: 'Compare numerator (drawing) to denominator (actual).' },
      { question: 'What geometric theorem guarantees that Diagonal scales split intervals proportionally across rows?', answer: 'The Similar Triangles theorem.', explanation: 'Horizontal parallels cut equal fractional intercepts inside each diagonal triangle.' },
    ],
  },
  {
    id: 'sss-td-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'First Term',
    order: 5,
    title: 'Loci: Ellipse, Parabola, Hyperbola',
    summary:
      'Conic sections from cutting cones, eccentricity e = FP/DP (<1 ellipse, =1 parabola, >1 hyperbola), constructing ellipses (concentric circles, intersecting arcs, rectangular/trammel methods), parabolas (tangent/rectangle/focus-directrix), hyperbolas, plus cycloids and involutes.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Planetary orbits, satellite dishes, cooling towers, bridge arches, and gear-tooth curves all obey one magical geometric concept: the LOCUS—the path traced by a moving point obeying a strict mathematical rule! By slicing a double cone at tilting angles or moving a point relative to a Focus and Directrix, Technical Drawing builds sleek ellipses, parabolas, hyperbolas, cycloids, and involutes without calculus!',
    definitions: [
      { term: 'Locus', meaning: 'The exact smooth curve or straight path traced by a point moving under a specified geometric constraint (e.g., fixed sum of distances, or rolling circle).' },
      { term: 'Eccentricity (e) = FP / DP', meaning: 'Conic ratio dividing Distance from Focus (FP) by perpendicular Distance from Directrix (DP): Ellipse e < 1; Parabola e = 1; Hyperbola e > 1.' },
      { term: 'Ellipse', meaning: 'Closed oval conic (e < 1) where the sum of distances from any point P on the curve to two foci F₁ and F₂ stays constant and equal to the Major Axis AB (F₁P + F₂P = AB).' },
      { term: 'Parabola', meaning: 'Open symmetric conic (e = 1) where every point lies equidistant from Focus F and Directrix DD (FP = DP)—perfect for focusing parallel radio waves!' },
      { term: 'Cycloid & Involute', meaning: 'Cycloid is the arch traced by a rim point on a circle rolling straight without slipping (circumference πD); Involute is the spiral traced by unwinding a taut string off a circle or polygon.' },
    ],
    formulas: [
      { label: 'Ellipse Focus Location (F₁ & F₂)', expression: 'Distance from Centre O to F₁ or F₂ = √(a² - b²)  [where a = ½ Major Axis, b = ½ Minor Axis]\nGeometric Shortcut: Swing compass radius ½ Major Axis (OA) from Minor end C to cut Major Axis at F₁ & F₂!', notes: 'Wait: No square-root calculator needed in TD! Striking radius OA from minor vertex C nails F₁ & F₂ geometrically!' },
      { label: 'Cycloid Rolling Length & Eccentricity', expression: 'Base Length of Cycloid (1 rev) = π × D    |    Eccentricity e = Distance to Focus ÷ Distance to Directrix', notes: 'Always draw tangents & normals to any conic cleanly by bisecting focal angles or dropping a 90° ray at F!' },
    ],
    sections: [
      {
        heading: 'Three Top Methods to Draw a Smooth True Ellipse',
        paragraphs: [
          'Method 1 — Concentric Circles (Auxiliary Circles): Draw TWO concentric circles centred at O—one of diameter AB (Major Axis) and one of diameter CD (Minor Axis). Divide both circles into 12 radial 30° sectors using your 30°/60° set square! From each outer radial hit, drop a vertical line; from each inner radial hit, draw a horizontal line—where they cross sits an exact ellipse point! Sketch smoothly with a French curve.',
          'Method 2 — Intersecting Arcs (Focal Method): Locate F₁ and F₂ by swinging radius ½AB from minor top C. Mark arbitrary ticks 1, 2, 3 between F₁ and O. Set compass to A-1, strike arcs from F₁ and F₂; then set compass to B-1, intersect those arcs! Method 3 — Trammel Method / Rectangular Box: Very fast for isometric plates and perspective arches!',
        ],
      },
      {
        heading: 'Constructing Parabolas, Hyperbolas, Cycloids & Involutes',
        paragraphs: [
          'Parabola in a Rectangle (Span W, Height H): Divide half-width into 4 equal parts along base and height into 4 equal parts up each side. Draw vertical rays from base ticks and converge side ticks straight to the top Vertex V—matching intersection pairs (1 with 1, 2 with 2...) trace a dead-accurate parabolic arch! For Focus-Directrix conics (any e such as 3/4, 1/1, or 3/2), measure FP : DP directly along vertical ordinates using a tilted ratio triangle at V.',
          'Cycloid: Roll a circle of diameter D through 12 positions along a tangent line of length πD (step πD ÷ 12 each tick!). As circle centre moves C₁..C₁₂ horizontally, swing fixed circle radius R onto the horizontal level line corresponding to each rim height (1..12) to capture the smooth cycloid hump! Involute: Step 12 tangents off the circle, marking arc lengths n × (πD/12) along tangent n.',
        ],
      },
    ],
    typesList: [
      { name: 'Ellipse (e < 1)', description: 'Section tilted shallowly across both walls of a cone; two foci.', example: 'Pipe flanges seen obliquely; elliptical arch.' },
      { name: 'Parabola (e = 1)', description: 'Cut parallel to cone slant generator; equidistant FP = DP.', example: 'Satellite reflector dish; suspension cable.' },
      { name: 'Hyperbola (e > 1) & Mechanical Loci', description: 'Two open branches (e > 1); Cycloid (rolling) & Involute (unwinding).', example: 'Involute spur gear tooth flanks.' },
    ],
    characteristics: [
      'A true ellipse is symmetric across BOTH its Major Axis and Minor Axis.',
      'In a Focus-Directrix construction, the tangent at P meets the directrix at T such that ∠PFT = 90°!',
      'Wait: An ellipse normal ALWAYS bisects the interior focal angle ∠F₁PF₂!',
      'One full revolution of a cycloid covers base length πD cleanly.',
    ],
    advantages: [
      'Replaces blind trial-and-error curves with exact mathematically smooth points.',
      'French curves trace continuous, kink-free profiles between 12 plotted points.',
      'Focus-directrix construction builds ellipse, parabola, and hyperbola using ONE unified diagram!',
    ],
    disadvantages: [
      'Plotting fewer than 8–12 points flattens the sharp curve near Major Axis ends A and B.',
      'Measuring πD inaccurately slips the cycloid touchdown short or past the end.',
      'Forgetting to orient French curves smoothly across 3 consecutive dots creates bumpy corners.',
    ],
    table: {
      title: 'Conic Sections & Eccentricity Master Classification',
      headers: ['Curve Name', 'Cone Cut Angle', 'Eccentricity (e = FP/DP)', 'Key Construction Methods'],
      rows: [
        ['Circle', 'Parallel to base (0°)', 'e = 0', 'Single fixed radius R from centre'],
        ['Ellipse', 'Less than cone generator angle', 'e < 1 (e.g. 2/3, 3/4)', 'Concentric circles, Intersecting arcs, Rectangle, Focus-Directrix'],
        ['Parabola', 'Parallel to cone generator', 'e = 1 (FP = DP)', 'Rectangle/Ordinates, Tangent triangle, Focus-Directrix'],
        ['Hyperbola', 'Steeper than generator (cuts double cone)', 'e > 1 (e.g. 3/2, 5/4)', 'Asymptote-point, Transverse-foci arcs, Focus-Directrix'],
      ],
    },
    diagram: {
      title: 'Concentric-Circles Ellipse Construction Concept',
      ascii:
        '         Outer Circle (Major Dia AB)\n' +
        '              /   |\n' +
        '             *    ▼  Drop Vertical\n' +
        '     Inner  /   ───•  <── Exact Ellipse Point!\n' +
        '    Circle * ───▶\n' +
        '          O ─────────────── A (Major Axis)',
      description: 'Each 30° radial line hits inner (minor) and outer (major) circles; projecting horizontally from inner and vertically from outer locates the ellipse point.',
    },
    workedExamples: [
      {
        problem: 'An ellipse has Major Axis AB = 120 mm and Minor Axis CD = 80 mm. Find the exact distance between its two Foci F₁ and F₂ geometrically AND numerically.',
        steps: [
          'Half-axes: a = 120/2 = 60 mm, b = 80/2 = 40 mm.',
          'Geometrically: Open compass to 60 mm (a), place needle on minor peak C, and swing arcs cutting Major Axis AB on left and right at F₁ and F₂.',
          'Numerically: OF₁ = √(60² − 40²) = √(3600 − 1600) = √2000 ≈ 44.72 mm → Total F₁F₂ = 2 × 44.72 ≈ 89.4 mm.',
        ],
        answer: 'Each focus lies ~44.7 mm from centre O; F₁F₂ ≈ 89.4 mm.',
      },
      {
        problem: 'Calculate the base rolling length needed to plot ONE complete cycloid arch for a roller circle of diameter D = 49 mm (take π = 22/7).',
        steps: [
          'Base length equals circumference = π × D = (22/7) × 49 mm = 22 × 7 = 154 mm.',
          'Divide 154 mm into 12 equal rolling steps via Thales parallel ray projection so circle centres C₁..C₁₂ match the 12 angular points cleanly.',
        ],
        answer: 'Total horizontal rolling track = 154 mm (stepped into 12 equal divisions).',
      },
    ],
    keyPoints: [
      'Eccentricity e = FP/DP classifies Ellipse (<1), Parabola (=1), and Hyperbola (>1).',
      'Locate ellipse foci geometrically by swinging ½ Major Axis from Minor end C onto AB.',
      'Concentric-circles, Intersecting-arcs, and Rectangle methods build clean ellipses.',
      'Normal at any ellipse point bisects focal angle ∠F₁PF₂; tangent runs 90° to the normal.',
      'Cycloids roll over track πD; Involutes unwind taut tangent lengths around a base circle.',
    ],
    topicSummary:
      'Conic sections and mechanical loci let engineers construct exact ellipses, parabolas, hyperbolas, cycloids, and involutes through clean geometric projections and eccentricity ratios.',
    practiceQuestions: [
      { question: 'Classify curves with eccentricities: (a) e = 0.75, (b) e = 1.0, (c) e = 1.4.', answer: '(a) Ellipse (<1), (b) Parabola (=1), (c) Hyperbola (>1).', explanation: 'Eccentricity FP/DP uniquely identifies each conic.' },
      { question: 'In the Concentric Circles method, which circle gives the vertical coordinate and which gives the horizontal coordinate?', answer: 'Vertical lines drop from the OUTER (Major) circle; horizontal lines project from the INNER (Minor) circle.', explanation: 'Keeps x stretched by a and y compressed by b cleanly.' },
      { question: 'How do you construct a true Normal and Tangent at a point P on a parabola or ellipse using its focus?', answer: 'For an ellipse, bisect ∠F₁PF₂ to get the Normal, then draw 90° for the Tangent; for a parabola, connect F to P, find mirror angle to horizontal axis (or draw ∠PFT = 90° to directrix!).', explanation: 'Reflective law of conics links foci directly to tangents.' },
      { question: 'What total track length corresponds to one complete turn of an involute unwinding off a 35 mm circle (π = 22/7)?', answer: 'π × 35 = 110 mm.', explanation: 'String length unwrapped equals circumference πD.' },
      { question: 'Why is the Intersecting-Arcs (Foci) ellipse method useful even when drawing outdoors on a large garden lawn?', answer: 'Pinning stakes at F₁ and F₂ with a loop of taut string of length AB + F₁F₂ traces a huge smooth ellipse effortlessly!', explanation: 'F₁P + F₂P remains strictly constant at every point.' },
      { question: 'What practical machine parts rely directly on the Involute curve?', answer: 'Modern involute spur, helical, and bevel gear teeth.', explanation: 'Involute profiles transmit smooth constant angular velocity without jamming.' },
    ],
  },
  {
    id: 'sss-td-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'First Term',
    order: 6,
    title: 'Tangency & Blending Arcs',
    summary:
      'Constructing clean geometric tangents from points and between two circles (external direct & internal transverse common tangents), plus smooth blending fillet arcs tangent externally (R + r) and internally (R − r) to lines and arcs—and always marking Points of Tangency!',
    readMinutes: 17,
    notes: [],
    introduction:
      'Look closely at a car spanner, a bicycle crank arm, or a forged steel hook: there are zero jagged kinks where straight necks meet round bosses! Instead, smooth "blending arcs" glide seamlessly from flat edge into curve into another curve. The secret behind every clean spanner, hook, and gasket drawing in WAEC is pure Tangency Centre arithmetic: ADD radii (R + r) when arcs kiss externally, and SUBTRACT radii (R − r) when one arc wraps inside another!',
    definitions: [
      { term: 'Point of Tangency (T)', meaning: 'Exact single point where a straight line touches a circle (at 90° to the radius) OR where two arcs touch smoothly—ALWAYS sitting right on the straight line joining their centres!' },
      { term: 'External (Direct) Common Tangent', meaning: 'Straight line touching TWO circles on the SAME side without crossing between them, constructed using an auxiliary concentric circle of radius (R − r) inside the larger circle.' },
      { term: 'Internal (Transverse) Common Tangent', meaning: 'Crossed belt-style tangent passing BETWEEN two circles on opposite sides, constructed using an auxiliary circle of radius (R + r) around the larger circle.' },
      { term: 'External Blending Arc (Add Radii)', meaning: 'Fillet arc of radius r curving OUTSIDE two given circles of radii R₁ and R₂: centre sits at distance (R₁ + r) from C₁ and (R₂ + r) from C₂.' },
      { term: 'Internal Blending Arc (Subtract Radii)', meaning: 'Large sweeping arc of radius R ENCLOSING two smaller circles of radii r₁ and r₂: centre sits at distance (R − r₁) from C₁ and (R − r₂) from C₂.' },
    ],
    formulas: [
      { label: 'Universal Blending Centre Distance Rules', expression: '• Arc OUTSIDE Circle C (external touch):   Centre Distance = R_circle + R_arc\n• Arc ENCLOSING Circle C (internal touch): Centre Distance = R_arc - R_circle\n• Arc tangent to a STRAIGHT LINE:          Offset line parallel at distance R_arc!', notes: 'Wait: ALWAYS join the found arc centre straight to C₁ and C₂ BEFORE inking dark HB lines—those lines mark exact Points of Tangency T₁ and T₂ so arcs never overshoot or leave gaps!' },
      { label: 'Common Tangents to Circles O₁ (R) & O₂ (r)', expression: 'Direct (External) Tangent:   Draw auxiliary circle on O₁ radius (R - r)\nTransverse (Internal) Tangent: Draw auxiliary circle on O₁ radius (R + r)', notes: 'Always draw the Thales semicircle on diameter O₁O₂ to find the exact 90° touch point on the auxiliary circle!' },
    ],
    sections: [
      {
        heading: 'Constructing External and Internal Common Tangents',
        paragraphs: [
          'Suppose pulley O₁ (radius R = 35 mm) and pulley O₂ (radius r = 15 mm) sit 80 mm apart. To draw an open belt (External Direct Common Tangent): bisect O₁O₂ and draw a light semicircle on diameter O₁O₂. Around O₁, draw an auxiliary circle of radius (R − r) = 35 − 15 = 20 mm. Where this 20 mm circle crosses the semicircle at K, draw ray O₁K straight out to the rim of O₁ at T₁! Draw O₂T₂ parallel to O₁T₁—join T₁T₂ cleanly in dark HB!',
          'To draw a crossed belt (Internal Transverse Tangent): keep the EXACT same semicircle on O₁O₂, but draw the auxiliary circle around O₁ with radius (R + r) = 35 + 15 = 50 mm! Join centre O₁ to intersection K (giving T₁ right on O₁’s rim), then draw O₂T₂ parallel in the OPPOSITE direction below O₁O₂—join T₁T₂!',
        ],
      },
      {
        heading: 'Blending Arcs in Spanners, Hooks, and Levers',
        paragraphs: [
          'When blending a curved hook or crank handle, read every circle’s touch type carefully! If a fillet arc of radius 20 mm touches a straight vertical edge AND touches an existing boss of radius 25 mm externally: draw a 2H construction line parallel to the straight edge at 20 mm offset, swing an arc radius (25 + 20) = 45 mm from the boss centre to cut that offset line—BINGO, exact centre found!',
          'If a sweeping outer curve of radius 90 mm ENCLOSES both the 25 mm and 15 mm end bosses inside itself (like a sleek bottle opener spine): swing (90 − 25) = 65 mm from boss 1 and (90 − 15) = 75 mm from boss 2! Always draw light centre-to-centre rays through T₁ and T₂ so you know EXACTLY where the dark HB arc starts and stops cleanly.',
        ],
      },
    ],
    typesList: [
      { name: 'Tangent from Point P to Circle O', description: 'Join PO, draw semicircle on PO to cross rim at T; ∠OTP = 90° (Thales theorem!).', example: 'Never eyeball a ruler tangent without Thales semicircle!' },
      { name: 'Line-to-Line / Line-to-Circle Fillet', description: 'Parallel lines offset by r meet at arc centre O_arc.', example: 'Rounded corner on a gasket or L-bracket.' },
      { name: 'Two-Circle Blend (R+r or R−r)', description: 'Add radii for convex saddle fillets; subtract radii for enclosing bridge arcs.', example: 'Spanner neck & pulley bracket curves.' },
    ],
    characteristics: [
      'True tangents ALWAYS stand 90° to the radius at Point of Tangency T.',
      'Exact Point of Tangency between two tangent arcs ALWAYS lies along the straight line connecting their two centres.',
      'External touch uses (R + r); internal enclosing touch uses (R − r).',
      'Always mark tiny cross-ticks or normal lines at T₁ and T₂ before darkening HB curves.',
    ],
    advantages: [
      'Produces smooth, kink-free engineering contours without steps or flat spots.',
      'Prevents stress cracks at sharp internal corners in real cast or forged steel parts.',
      'Teaches clean geometric reasoning tested in every WAEC Section A tangency plate.',
    ],
    disadvantages: [
      'Mixing up (R + r) and (R − r) shifts the centre way off and causes disconnected arcs.',
      'Darkening HB outlines BEFORE locating Points of Tangency almost always leaves unsightly overlaps.',
      'Trying to fit a blending arc whose diameter is smaller than the gap between two bosses is geometrically impossible (arcs won’t intersect!).',
    ],
    table: {
      title: 'Tangency & Blending Radius Decision Table',
      headers: ['Geometric Case', 'Circle Centre Swing Radius', 'Straight-Line Offset', 'Where Is Touch Point T?'],
      rows: [
        ['Direct Common Tangent', 'Aux. circle (R − r) on bigger circle', '—', 'Ray O₁K out to rim; O₂T₂ ∥ O₁T₁'],
        ['Transverse Common Tangent', 'Aux. circle (R + r) on bigger circle', '—', 'O₁K on rim; O₂T₂ opposite parallel'],
        ['Fillet Arc Touching Outside Circle', 'O_circle ± arc = R + r', 'Offset line by +r', 'Line joining O_circle to O_arc'],
        ['Bridge Arc Enclosing Two Circles', 'O_circle = R_bridge − r_boss', 'Offset inside by R_bridge', 'Extend ray O_bridge → O_boss to rim!'],
      ],
    },
    diagram: {
      title: 'Adding vs Subtracting Radii at Tangent Centres',
      ascii:
        '  EXTERNAL TOUCH (Add):             INTERNAL ENCLOSING (Subtract):\n' +
        '   [C₁] ─── R₁ ───•── r ──[O_arc]    [O_big] ──── (R - r₁) ────[C₁]── r₁ ──•\n' +
        '                  ▲ Point T₁                                             ▲ Point T₁',
      description: 'Touch point T always sits on the straight line connecting the centres of the two touching circles.',
    },
    workedExamples: [
      {
        problem: 'Two circular bosses have centres A and B placed 90 mm apart, with radii 25 mm (at A) and 15 mm (at B). Locate the centres of: (a) a small neck fillet of radius 30 mm touching BOTH bosses externally, and (b) a sweeping spine arc of radius 100 mm enclosing BOTH bosses internally.',
        steps: [
          '(a) External touch adds radii: swing (25 + 30) = 55 mm from A, and (15 + 30) = 45 mm from B. Where the 55 mm and 45 mm arcs cross gives the fillet centre (draw rays to A and B to mark T₁ and T₂!).',
          '(b) Internal enclosing touch subtracts radii: swing (100 − 25) = 75 mm from A, and (100 − 15) = 85 mm from B. Extend lines from that intersection THROUGH A and B out to their outer rims to mark T₃ and T₄!',
        ],
        answer: '(a) Radii 55 mm from A & 45 mm from B; (b) Radii 75 mm from A & 85 mm from B.',
      },
      {
        problem: 'Check whether an external blending arc of radius 12 mm can bridge two parallel-level circles of radii 20 mm and 18 mm whose centres stand 70 mm apart.',
        steps: [
          'Swing distances would be (20 + 12) = 32 mm and (18 + 12) = 30 mm.',
          'Check triangle inequality against centre gap 70 mm: 32 + 30 = 62 mm < 70 mm!',
          'Because 62 mm falls 8 mm short of 70 mm, the two construction arcs will NEVER meet!',
        ],
        answer: 'Impossible! Minimum blending radius needed exceeds (70 − 20 − 18)/2 = 16 mm.',
      },
    ],
    keyPoints: [
      'True Point of Tangency between two circles ALWAYS lies along the straight line joining their centres.',
      'External blending fillet centres lie at distance (R_boss + R_arc).',
      'Internal enclosing bridge centres lie at distance (R_bridge − R_boss).',
      'Use auxiliary circles (R − r) for direct common tangents and (R + r) for crossed transverse tangents.',
      'Locate every Point of Tangency FIRST in light 2H before darkening final HB arcs!',
    ],
    topicSummary:
      'Tangency geometry ensures smooth transitions between lines and circles through (R − r) and (R + r) common tangents, blending-centre arithmetic, and exact Thales Points of Tangency.',
    practiceQuestions: [
      { question: 'What auxiliary circle radius is drawn around the larger circle (R) to construct an EXTERNAL (direct) common tangent with circle (r)?', answer: 'Radius = R − r.', explanation: 'Shrinking r to a point lets us run a simple tangent to the (R − r) circle first.' },
      { question: 'An enclosing arc of radius 80 mm wraps smoothly around the outside of two circles of radii 22 mm and 14 mm. What radii do you swing from their centres?', answer: '80 − 22 = 58 mm and 80 − 14 = 66 mm.', explanation: 'Internal enclosing tangency subtracts each boss radius from the large bridge radius.' },
      { question: 'What happens if the sum of (R₁ + r) and (R₂ + r) is less than the centre-to-centre spacing D?', answer: 'The construction arcs cannot intersect, so no real external blending arc of radius r exists.', explanation: 'Triangle inequality requires the sum of both swing radii to exceed or equal D.' },
      { question: 'How do you find the exact Point of Tangency of a straight line drawn from outside point P to circle O?', answer: 'Bisect PO, draw a semicircle on diameter PO, and mark where it cuts the circle rim (∠OTP = 90°).', explanation: 'Angle in a semicircle is always a right angle.' },
      { question: 'Why should you NEVER guess where a blending arc meets a boss without drawing the centre-to-centre ray?', answer: 'Guessing creates visible bumps or gaps; only the line of centres locates the true continuous tangent point.', explanation: 'Collinear centres and touch points guarantee identical slope across the seam.' },
      { question: 'How do you locate the centre of a 15 mm radius fillet rounded cleanly inside a 90° square corner?', answer: 'Offset both perpendicular edges inward by 15 mm; their intersection is the exact arc centre.', explanation: 'Every point 15 mm from both legs touches both edges cleanly.' },
    ],
  },
  {
    id: 'sss-td-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'First Term',
    order: 7,
    title: 'Areas & Enlargement/Reduction',
    summary:
      'Constructing equal-area transformations geometrically without calculators (triangles on same base between parallels, reducing any irregular n-sided polygon to an equivalent triangle and rectangle/square via mean proportional), plus proportional linear and area Enlargement/Reduction from radial poles.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Can you reshape an awkward 6-sided farm plot cleanly into one simple square of the EXACT same area using just a compass and straightedge—or enlarge an irregular mechanical template cleanly so its side length grows in ratio 5 : 3 (or area doubles cleanly)? Welcome to Geometric Area Transformation & Radial Similitude, where triangles gliding between parallel rails and Thales semicircles replace tedious trigonometry!',
    definitions: [
      { term: 'Triangles on Same Base & Parallels', meaning: 'Foundational Euclidean theorem: any two triangles sharing base AB with vertices on the SAME parallel line CD have equal height h and therefore IDENTICAL area (½ × AB × h).' },
      { term: 'Polygon-to-Triangle Reduction', meaning: 'Systematic vertex-elimination steps clipping off one corner after another along diagonal parallels until an n-sided polygon reduces cleanly into ONE equal-area triangle!' },
      { term: 'Mean Proportional (√(L × H))', meaning: 'Geometric construction finding the exact square side s = √(L × H) from a rectangle of length L and height H by placing L and H end-to-end as a semicircle diameter and erecting a perpendicular at their join!' },
      { term: 'Linear Enlargement / Reduction', meaning: 'Scaling every side of a figure proportionally by ratio p : q along radial rays projected outward or inward from a chosen Pole (vertex or internal centre), keeping every parallel angle identical.' },
      { term: 'Area Scaling Law (Square Ratio)', meaning: 'When all linear dimensions scale by factor k, surface AREA scales by k²—meaning to DOUBLE an area geometrically, linear sides scale by √2!' },
    ],
    formulas: [
      { label: 'Rectangle (L × H) to Exact Square (s × s)', expression: 'Extend base L by height H:  Join diameter D = L + H  →  Draw Semicircle  →  Vertical at L–H join = s = √(L · H)', notes: 'Proof from Right-Triangle Altitude Theorem: h² = L × H, so square of side s matches rectangle area L × H identically!' },
      { label: 'Radial Pole Scaling Ratio (p : q)', expression: 'Linear Scale Factor k = p / q   |   Area Scale Factor = (p / q)²', notes: 'Wait: If asked to reduce a triangle to HALF its AREA, construct side length multiplied by √(1/2) ≈ 0.707 (using a 45° triangle / mean proportional), NOT 0.5!' },
    ],
    sections: [
      {
        heading: 'Transforming Irregular Polygons to Equal Triangles & Squares',
        paragraphs: [
          'Suppose land surveyors map an irregular pentagonal plot ABCDE and want one equal-area square! Step 1 (Clip Vertex E): Draw diagonal AD, then draw a line through E PARALLEL to AD down to hit the extended base BA produced at E₁! Because triangles AED and AE₁D share base AD between parallels, swapping E to E₁ eliminates one corner with ZERO change in total area!',
          'Repeat on the other side: draw diagonal BD, rule a line through C parallel to BD to meet AB produced at C₁—voilà, pentagon ABCDE collapses into one single equal-area triangle E₁DC₁! Step 2 (Triangle to Rectangle): Bisect height h of triangle E₁DC₁ so area = base × (½h). Step 3 (Rectangle to Square): Place base and ½h end-to-end, draw a semicircle, and raise the vertical at the junction to read the exact square side s!',
        ],
      },
      {
        heading: 'Proportional Enlargement & Reduction (Linear vs Area)',
        paragraphs: [
          'To enlarge or reduce ANY polygon ABCDE linearly in ratio say 5 : 3 cleanly: pick corner A as the radial pole, draw long rays from A straight through B, C, D, and E. Below AB, use a quick proportional ray with 5 equal ticks; join tick 3 straight to B, and rule a parallel through tick 5 to find expanded B′ on ray AB! Now slide your set square to construct B′C′ parallel to BC (cutting ray AC at C′), C′D′ ∥ CD, and D′E′ ∥ DE.',
          'Watch carefully for exam wording: "Enlarge in the LINEAR ratio 3:2" expands every edge by 3/2 (= 1.5× length, 2.25× area!). Conversely, "Reduce in the AREA ratio 1:2" means you must scale linear edges by √(1/2) = 1/√2 using a mean-proportional semicircle between 1 whole length and ½ length before constructing parallels!',
        ],
      },
    ],
    typesList: [
      { name: 'Parallel-Rail Vertex Clipping', description: 'Collapses hexagon → pentagon → quad → triangle with identical area.', example: 'Swap corner E along parallel to diagonal AD.' },
      { name: 'Semicircle Mean Proportional', description: 'Turns any rectangle (b × h) directly into equal-area square side s = √(bh).', example: 'No decimal square-root guesswork needed!' },
      { name: 'Radial Ray Enlargement / Reduction', description: 'Projects parallel edges outward (>1) or inward (<1) from one corner pole.', example: 'Scale polygon edges in exact ratio 5:3 or 3:5.' },
    ],
    characteristics: [
      'Moving a triangle’s apex parallel to its base preserves area 100% identically.',
      'Mean proportional altitude inside a semicircle of diameter (a + b) equals √(ab).',
      'All enlarged/reduced polygons stay mathematically similar with identical interior angles.',
      'Read exam prompts closely to separate LINEAR ratio from AREA ratio!',
    ],
    advantages: [
      'Transforms irregular multi-corner shapes into simple measurable squares cleanly.',
      'Enlarges or reduces awkward curves and odd shapes symmetrically from one pole.',
      'Demonstrates visual proof of area scaling without electronic calculators.',
    ],
    disadvantages: [
      'Drawing the parallel clipping line from the WRONG corner (e.g. D instead of E) alters area.',
      'Applying area ratio 1:2 directly as linear ½ shrinks area to 1/4 instead of 1/2!',
      'Steep acute ray crossings blur intersection vertices if ray angle is too shallow (<20°).',
    ],
    table: {
      title: 'Step-by-Step Area & Scaling Transformations',
      headers: ['Starting Shape', 'Target Shape', 'Geometric Key Step', 'Area Preserved?'],
      rows: [
        ['5-sided Polygon ABCDE', 'Equal-Area Triangle', 'Parallel from outer corners to inner diagonals onto base line', 'YES (100% equal)'],
        ['Triangle (base b, height h)', 'Equal-Area Rectangle', 'Rectangle with same base b and half height (½h)', 'YES (b × ½h)'],
        ['Rectangle (L × H)', 'Equal-Area Square', 'Semicircle on (L + H); vertical at join = side s', 'YES (s² = LH)'],
        ['Polygon scaled k linearly', 'Similar Polygon', 'Project radial rays from pole A; draw parallel sides', 'Area scales by k²'],
      ],
    },
    diagram: {
      title: 'Semicircle Mean Proportional (Rectangle → Square)',
      ascii:
        '            _.-""""-._\n' +
        '          .\'     |    \'.       Vertical altitude s = √(L × H)\n' +
        '         /       | s    \\      Area(Square s²) = Area(Rect L × H)!\n' +
        '        ●────────┴───────●\n' +
        '        ◄── L ──►◄── H ──►',
      description: 'Joining rectangle length L and height H on one diameter creates right-triangle altitude s = √(LH) cleanly.',
    },
    workedExamples: [
      {
        problem: 'A rectangle measures 80 mm long by 20 mm wide. Use the mean-proportional construction to find the exact side length of an equal-area square, and verify by calculation.',
        steps: [
          'Draw horizontal base segment XY = 80 + 20 = 100 mm, marking junction J at 80 mm from X.',
          'Bisect XY at M (50 mm from X) and draw a semicircle of radius 50 mm across XY.',
          'Raise a vertical at junction J upward to strike the semicircle arc at K.',
          'Check algebraically: JK = √(80 × 20) = √1600 = 40 mm → Square area = 40² = 1,600 mm²!',
        ],
        answer: 'Exact equal-area square side = 40.0 mm.',
      },
      {
        problem: 'An L-shaped metal plate has area 3,600 mm². If a draftsman linearly reduces ALL edges in the ratio 2 : 3, what is the exact area of the reduced plate?',
        steps: [
          'Linear scale factor k = 2 / 3.',
          'Area scale factor = k² = (2/3)² = 4 / 9.',
          'Reduced Area = (4 / 9) × 3,600 = 4 × 400 = 1,600 mm².',
        ],
        answer: '1,600 mm² (4/9 of the original area).',
      },
    ],
    keyPoints: [
      'Moving any triangle corner along a line parallel to its opposite base keeps area constant.',
      'Repeatedly clipping polygon corners via diagonal parallels collapses ANY n-gon to one triangle.',
      'Draw a semicircle on diameter (L + H) and raise a perpendicular at the join to get square side √(LH).',
      'Radial scaling from one pole preserves angles by keeping every new edge parallel to the original.',
      'Area scales as the SQUARE of linear scale factor: k².',
    ],
    topicSummary:
      'Parallel vertex clipping, semicircle mean-proportional squares, and radial pole projection transform areas accurately and scale arbitrary engineering shapes proportionally.',
    practiceQuestions: [
      { question: 'Why do two triangles sharing base AB with vertices on a parallel line always have equal area?', answer: 'Because perpendicular height h between parallel lines is identical, giving identical ½ × base × h.', explanation: 'This theorem underpins polygon-to-triangle area reduction.' },
      { question: 'Find the side of a square equal in area to a triangle of base 90 mm and height 40 mm.', answer: 'Area = ½(90)(40) = 1,800 mm²; Square side s = √1800 ≈ 42.43 mm (or construct mean proportional of 90 & 20!).', explanation: 'Converting triangle to rectangle (90 × 20) first prepares the semicircle construction.' },
      { question: 'A polygon’s perimeter is enlarged in the linear ratio 5 : 2. By what factor does its AREA grow?', answer: '(5/2)² = 25/4 = 6.25 times original area.', explanation: 'Area always scales with the square of linear ratio.' },
      { question: 'To reduce a triangle to 1/4 of its original area, what linear edge ratio should you construct?', answer: '√(1/4) = 1 : 2 (half linear edges!).', explanation: '(1/2)² = 1/4 area.' },
      { question: 'In radial scaling from pole A, how must every new side B′C′ relate to original side BC?', answer: 'Strictly parallel to BC (B′C′ ∥ BC).', explanation: 'Parallel sides ensure true mathematical similarity.' },
      { question: 'Which geometric step converts a 75 mm × 35 mm rectangle into an equal-area square?', answer: 'Draw a semicircle on diameter 75 + 35 = 110 mm and raise a perpendicular at the 75/35 junction.', explanation: 'Semicircle chord altitude satisfies s² = 75 × 35.' },
    ],
  },
  {
    id: 'sss-td-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'First Term',
    order: 8,
    title: 'First Term Drawing Folio Check',
    summary:
      'Systematic quality audit of First Term Technical Drawing folios: checking BS line weight hierarchy, border/title block completeness, tangency touch-point verification, conic smoothness, RF/scale accuracy, and timed exam-bench habits.',
    readMinutes: 15,
    notes: [],
    introduction:
      'In WAEC and school practicals, an examiner sees the quality of your sheet in three seconds flat—long before pulling out a scale ruler! A crisp border, spotless paper, unmistakable contrast between faint 2H arcs and dark HB curves, zero smudged compass holes, and clearly marked Points of Tangency separate an "A1" folio from sloppy lost marks. Let us run a rigorous industrial-grade audit across everything covered in Term 1!',
    definitions: [
      { term: 'Folio Audit', meaning: 'Structured pre-submission inspection checking geometric accuracy, BS line contrast, border/title block fields, paper cleanliness, and required construction proofs.' },
      { term: 'Line Weight Contrast Ratio', meaning: 'Visual hierarchy ensuring thick HB final outlines (~0.6 mm) pop cleanly above faint 2H construction grids (~0.2 mm) without erasing construction arcs.' },
      { term: 'Dimensional Accuracy Tolerance', meaning: 'Acceptable workshop/exam precision on drawn lengths and angles—typically within ±0.5 mm and ±0.5° using sharp chisel-dressed pencil leads.' },
      { term: 'Method Proof Visibility', meaning: 'Examiner rule requiring faint construction arcs (bisectors, Thales semicircles, ray ticks, tangent normals) to remain cleanly visible rather than erased away.' },
      { term: 'Paper Hygiene', meaning: 'Practices keeping drawing paper crisp and white: dusting graphite shavings away with a soft brush (never bare palms!), wiping Tee-square underside, and sharpening pencils away from the board.' },
    ],
    formulas: [
      { label: '5-Minute Pre-Submission Folio Audit', expression: '1) Border & Title Block Complete? (Name, Scale, Unit mm, Date)\n2) Line Contrast Crisp? (2H faint vs HB bold vs H dashed/chain)\n3) Method Arcs Left Visible? (Thales ticks, R±r centres, Foci)\n4) Tangents Meet Smoothly at Marked T? (Zero bumps/overshoots!)\n5) Clean Sheet? (Zero fingerprints, zero stray smudges)', notes: 'Wait: NEVER erase valid 2H construction lines! Examiners award explicit method marks for bisectors, focal swings, and proportional ticks.' },
      { label: 'Key Term 1 Quick Verification Checks', expression: 'RF Check: same units?   |   Polygon Check: all sides close evenly?\nEllipse Check: symmetric across Major & Minor axes?   |   Tangency: T on centre line?', notes: 'Check polygon closure BEFORE darkening all 6–8 sides in HB!' },
    ],
    sections: [
      {
        heading: 'Catching the Five Costliest First Term Practical Mistakes',
        paragraphs: [
          'Mistake #1 — Using ONE medium pencil for everything! If construction arcs and final outlines share equal darkness, your drawing looks like a confusing spiderweb. Always dedicate 2H strictly for setup and arcs, saving sharp HB purely for final profiles and border/title text.',
          'Mistake #2 — Erasing construction proofs! Many conscientious students scrub out ray divisions, semicircles, or R+r tangency centres thinking it looks "cleaner", throwing away 30–40% of method marks! Keep 2H marks whisper-light instead of erasing them. Mistake #3 — Unmarked Points of Tangency causing visible steps where arcs join straight edges. Mistake #4 — Smudging sheets by dragging dirty palms or dusty Tee-squares across dark HB lines; always work top-to-bottom and darken outlines LAST!',
        ],
      },
      {
        heading: 'Exam-Bench Timing & Clean Drafting Workflow',
        paragraphs: [
          'Follow the golden Three-Phase Drafting Sequence on every plate: Phase 1 (Layout & 2H Skeleton — 25% time): border, title block grid, main axes, and faint 2H construction proofs. Phase 2 (Verify & Mark Key Points — 50% time): plot ellipse/cycloid points lightly, locate tangent centres and exact touch points T₁, T₂, T₃, and check polygon closure!',
          'Phase 3 (Inking/Darkening in HB & Dimensions — 25% time): brush off loose dust, darken outlines smoothly from top downward (and curves BEFORE straight tangent segments—it is far easier to steer a straight ruler smoothly onto an existing HB arc than to coax a compass arc precisely onto two inked straight lines!), add crisp 3:1 arrowheads, fill single-stroke Gothic title lettering, and finish clean!',
        ],
      },
    ],
    typesList: [
      { name: 'Darken Curves FIRST Rule', description: 'Ink compass arcs and French-curve profiles cleanly BEFORE connecting straight tangent segments.', example: 'Steer set square smoothly to kiss HB pulley circles at T₁ and T₂.' },
      { name: '2H vs HB Hierarchy Audit', description: 'Every hidden line dashed, every centre line chained, every construction ray feather-light.', example: 'Hold sheet at arm’s length: final shape must pop out instantly!' },
      { name: 'Closing Verification Check', description: 'Test polygon last side, scale LOS total, and RF unit consistency before finishing.', example: 'Confirm A3 hexagon closing side matches 40.0 mm within ±0.5 mm.' },
    ],
    characteristics: [
      'Curves and fillets are ALWAYS darkened BEFORE straight tangent legs.',
      'Valid 2H construction proofs remain faintly visible and never scrubbed out.',
      'Working top-to-bottom prevents dragging the Tee-square over fresh dark HB lines.',
      'Complete title blocks never omit Scale or Unit (mm).',
    ],
    advantages: [
      'Eliminates 90% of careless presentation deductions on WAEC/NECO folios.',
      'Darkening arcs before straight lines produces razor-smooth tangency seams.',
      'Consistent top-down workflow finishes complex plates well within exam time limits.',
    ],
    disadvantages: [
      'Darkening outlines too early causes smeared graphite streaks whenever set squares slide over them.',
      'Sharpening compass lead directly above the drawing board sprinkles black specks onto paper.',
      'Rounding compass points with blunt tips punches wide craters into the paper at arc centres.',
    ],
    table: {
      title: 'First Term Folio Inspection Scorecard Checklist',
      headers: ['Inspection Criterion', 'Distinction Standard (A1)', 'Common Pitfall to Fix'],
      rows: [
        ['Border & Title Block', 'Crisp 10 mm frame, 2H letter guides, Scale & mm shown', 'Crooked corners, unguided sloppy text, missing RF/scale'],
        ['Line Hierarchy', 'Bold HB outlines; faint 2H construction; neat dashed/chain', 'Uniform grey lines everywhere; heavy erased construction scars'],
        ['Geometrical Constructions', 'Ray divisions, polygon closure, bisectors cleanly visible', 'Protractor guesses or erased construction rays'],
        ['Scales & Loci', 'Exact LOS, 0 placed 1 block inside; smooth 12-point conics', '0 on left edge; flat bumpy curves missing intermediate dots'],
        ['Tangency & Neatness', 'Arcs inked BEFORE tangents; marked T₁/T₂; spotless paper', 'Visible kinks/overshoots at seams; smeared graphite palms'],
      ],
    },
    diagram: {
      title: 'Golden 3-Stage Drafting Sequence',
      ascii:
        '  [Stage 1: Faint 2H Setup] ──▶ [Stage 2: Verify Closure & Mark T] ──▶ [Stage 3: Darken HB]\n' +
        '    (Border, Axes, Rays)         (Test Last Side / Foci / Centres)     (Arcs FIRST -> Lines -> Text)',
      description: 'Top-down three-stage workflow guaranteeing spotless sheets and seamless tangencies.',
    },
    workedExamples: [
      {
        problem: 'A candidate inks two parallel straight walls of a spanner neck FIRST in dark HB, then tries to fit a 15 mm blending fillet arc inside them with a compass—and leaves a 1 mm gap. How could the 3-stage workflow have prevented this?',
        steps: [
          'First construct the exact centre by offsetting both walls +15 mm in faint 2H and marking T₁ and T₂ cleanly.',
          'Second, ink the 15 mm circular fillet arc FIRST in dark HB strictly between T₁ and T₂.',
          'Third, slide the straightedge up cleanly to meet the exact HB arc ends at T₁ and T₂—guaranteed zero gap!',
        ],
        answer: 'Locate T₁/T₂ in 2H, darken the fillet arc FIRST in HB, then join straight lines onto the arc.',
      },
      {
        problem: 'Spot THREE critical errors on a submitted sheet: (1) Faint arcs erased clean away; (2) Scale bar numbered 0–1–2–3 starting at extreme left edge; (3) "75 mm" and "25 mm" mixed with upright and slanted lettering inside the title block.',
        steps: [
          'Error 1: Erased construction proofs lose method marks—keep 2H rays faint instead.',
          'Error 2: Plain scale tick "0" must sit 1 primary block right of the left edge so subdivisions sit left of 0.',
          'Error 3: Never mix 90° upright and 75° inclined lettering styles on one sheet.',
        ],
        answer: 'Keep faint 2H construction arcs, move "0" one unit right on the scale, and unify Gothic lettering slant.',
      },
    ],
    keyPoints: [
      'Always darken arcs and circles BEFORE joining straight tangent lines in HB.',
      'NEVER erase clean faint 2H construction lines—they earn essential method marks.',
      'Use a clean sheet or soft brush under your palm and work top-to-bottom to prevent smudges.',
      'Check every scale bar for unit-matched RF and correct "0" offset placement.',
      'Run the 5-point Folio Audit before submitting any Technical Drawing plate.',
    ],
    topicSummary:
      'Disciplined drafting habits—three-stage layout, curves-before-lines darkening, visible 2H construction proofs, and spotless paper handling—elevate First Term folios to industrial standard.',
    practiceQuestions: [
      { question: 'Which should ALWAYS be darkened first in HB: curved blending arcs or straight tangent lines?', answer: 'Curved blending arcs FIRST, then straight tangent lines joining smoothly onto them.', explanation: 'Sliding a straightedge to kiss an arc edge is far easier than steering a compass onto two lines.' },
      { question: 'Why should a student NEVER erase faint 2H geometric construction arcs after finishing an ellipse or polygon?', answer: 'Examiners require visible construction lines as proof of genuine geometrical method rather than guesswork.', explanation: 'Keep them clean and faint (~2H), never scrub them out.' },
      { question: 'State two workshop habits that keep white A2/A3 sheets spotless over a 3-hour exam.', answer: 'Work from top to bottom darkening outlines last, and brush off graphite crumbs with a soft duster—never wipe with sweaty palms.', explanation: 'Wiping with palms smears HB dust permanently across paper pores.' },
      { question: 'How can you verify quickly that a drawn regular heptagon or octagon is accurate BEFORE darkening it?', answer: 'Check with dividers that the final 7th or 8th stepped chord meets starting point A cleanly within ±0.5 mm.', explanation: 'Cumulative error shows up immediately on the closing chord.' },
      { question: 'What is the very first thing to verify inside any Title Block before handing in a drawing?', answer: 'Confirm Title, Candidate Name, Scale, Unit (mm), Projection Method, and Date are filled in neat single-stroke Gothic text.', explanation: 'Incomplete metadata stalls blueprint approval.' },
      { question: 'Why must pencil sharpening NEVER be performed directly over the drawing paper?', answer: 'Loose fine graphite dust settles into paper fibres and smears black streaks under the Tee-square.', explanation: 'Sharpen off to the side and wipe lead tips cleanly on scrap paper.' },
    ],
  },
];
