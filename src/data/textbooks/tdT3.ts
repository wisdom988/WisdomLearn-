import type { ExtraSubjectTopic } from '../../types';

export const TD_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-td-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'Third Term',
    order: 17,
    title: 'Machine Fasteners: Bolts, Nuts, Threads',
    summary:
      'Screw-thread terminology (major/minor diameter, pitch, lead, crest, root), BS conventional thread representation (continuous thin root circles & incomplete 3/4 circles), standard proportional drawing of hexagonal bolts, nuts, washers, studs, and rivets in terms of nominal diameter d.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Walk onto any workshop floor or aircraft hangar—almost nothing large is welded solid forever; bridges, engines, and tractors bolt together using standardized ISO Metric Hexagonal Bolts, Nuts, Washers, and Rivets! Instead of painstakingly drawing hundreds of tiny spiral zigzags on every thread, BS engineering rules pack exact proportional formulas (1.5d nut height? No—0.8d nut thickness, 1.5d washer diameter? Wait: Across Corners = 2d, Bolt head = 0.8d, Washer = 2.2d!) into fast, crystal-clear conventional assembly symbols!',
    definitions: [
      { term: 'Major (Nominal) Diameter (d)', meaning: 'Largest outer diameter measured across the thread crests of an external bolt or internal female screw—used as the master proportion unit "d" for standard fastener sketches!' },
      { term: 'Pitch (P) vs Lead', meaning: 'Pitch is the axial distance from one thread crest to the adjacent crest (e.g., M12 × 1.75); Lead equals how far a nut advances in ONE full 360° turn (Lead = P for single-start threads, 2P for double-start).' },
      { term: 'BS Screw Thread Convention', meaning: 'Fast simplified drawing: External male threads draw bold HB outer diameter d with continuous THIN lines for the inner root (~0.8d); End views show a thick full circle + thin broken 3/4 arc!' },
      { term: 'Hexagonal Bolt & Nut Chamfer Curves', meaning: '30° bevelled top edges forming two/three neat circular chamfer arcs across the three visible hexagonal faces (Across Corners = 2d, Across Flats = 1.5d or √3 d).' },
      { term: 'Stud, Set Screw & Rivet', meaning: 'Stud is a headless rod threaded at both ends; Set screw clamps collars; Rivet uses a permanent upset tail head (snap, countersunk, or pan head) for non-removable steel plates.' },
    ],
    formulas: [
      { label: 'Standard Empirical Fastener Proportions (Nominal Dia d)', expression: '• Across Corners (A/C) = 2d    |   Across Flats (A/F) ≈ 1.5d (approx.) or √3·d (exact 1.73d)\n• Bolt Head Thickness = 0.8d (or 0.7d)   |   Hex Nut Thickness = 0.8d (to 1.0d)\n• Washer Outer Dia = 2.2d (thickness = 0.12d to 0.15d)', notes: 'Wait: Verify your syllabus proportion table—WAEC/BS empirical proportions commonly take Nut/Head height ≈ 0.8d (or 1d nut, 0.8d head), A/C = 2d, and Washer = 2.2d!' },
      { label: 'ISO Metric Thread Designation', expression: 'M 16 × 2.0  ──▶  Metric (60° V-thread), Nominal Major Dia d = 16 mm, Pitch = 2.0 mm', notes: 'M denotes 60° ISO Metric thread; coarse pitch is often omitted (e.g., M12).' },
    ],
    sections: [
      {
        heading: 'Thread Conventions: Drawing Male & Female Threads Fast',
        paragraphs: [
          'True spiral helical curves look impressive on book covers, yet drawing sixty tiny saw-tooth V-grooves on a working assembly wastes hours! Under BS 308/8888 rules, draw an EXTERNAL (male) bolt shaft as bold thick HB outer lines spaced diameter d apart, then rule continuous THIN inner root lines (~0.8d) capped cleanly by a 45° chamfer end line—with a thick HB perpendicular boundary showing where the thread stops!',
          'Watch carefully how INTERNAL (female tapped hole) conventions flip! In a sectional view of a tapped hole, the INNER minor bore diameter draws bold thick HB (since you look at solid inner crests!), while the outer major thread bottom draws continuous THIN lines! In End View looking straight down the hole/bolt: external bolts have a full thick circle + broken 3/4 THIN inner circle; internal tapped holes have a full thick inner circle + broken 3/4 THIN outer circle!',
        ],
      },
      {
        heading: 'Drawing a Standard Hexagonal Bolt, Nut, and Washer',
        paragraphs: [
          'When asked to draw an M20 Hexagonal Bolt and Nut across corners (showing THREE faces cleanly!): step 1 — draw a light plan hexagon circumscribing a circle of diameter 2d (40 mm across corners, 20 mm side!) and drop vertical lines down to mark the central 1d face (20 mm) and two flanking 0.5d side faces (10 mm each!).',
          'Step 2 — lay off bolt head height 0.8d (= 16 mm) and nut height 0.8d (or 1d = 20 mm if specified). Step 3 — draw the signature 30° chamfer arcs cleanly: on the middle wide face strike arc radius ~1.4d (or R_mid touching the top edge), on the two narrow side faces strike small bevel arcs of radius ~0.25d touching the 30° chamfer corners, and slip a 2.2d washer (44 mm wide × 3 mm thick) neatly underneath the nut!',
        ],
      },
    ],
    typesList: [
      { name: 'Hexagonal Head Bolt & Nut', description: 'Most universal removable joint; drawn across corners (3 faces) or flats (2 faces).', example: 'M20 × 90 mm structural steel bolt with flat washer.' },
      { name: 'Stud & Castle/Lock Nut', description: 'Threaded both ends—screwed semi-permanently into cast cylinder heads.', example: 'Engine cylinder-head studs taking frequent nut removal.' },
      { name: 'Rivet & Split Pin Fasteners', description: 'Permanent deformed heads (snap/countersunk) or cotter safety pins preventing nut loosening.', example: 'Bridge plate snap rivets & axle slotted castle nut.' },
    ],
    characteristics: [
      'Nominal shaft diameter d governs ALL empirical bolt, nut, and washer proportions.',
      'External BS threads: thick HB outer major crest, thin 2H inner minor root + broken 3/4 inner arc.',
      'Internal tapped threads: thick HB inner bore crest, thin 2H outer root + broken 3/4 outer arc.',
      'When bolted in assembly section, solid bolts, nuts, and washers NEVER receive 45° hatching!',
    ],
    advantages: [
      'BS simplified thread lines draw 10× faster and remain legible even when shrunk to 1:5 scale.',
      'Empirical proportions let drafters sketch balanced M12–M30 fasteners from nominal diameter d alone.',
      'Clear 3-face across-corners bolt heads prevent misreading hexagonal vs square heads.',
    ],
    disadvantages: [
      'Swapping thick vs thin lines between male bolt threads and female tapped holes breaks BS standard.',
      'Forgetting the broken ~1/4 gap on the thin circle makes end-view threads look like concentric rings/washers!',
      'Drawing hexagonal bolts "across flats" instead of "across corners" hides the signature three-face bevel look.',
    ],
    table: {
      title: 'Empirical Proportions & Male/Female BS Thread Line Comparison',
      headers: ['Feature / Component', 'Proportion in Terms of d', 'Male Thread Line Style', 'Female Tapped Hole Style'],
      rows: [
        ['Bolt Head / Nut Width (A/C)', '2.0 d (radius d hexagon)', 'Outer crest = Thick HB', 'Inner bore = Thick HB'],
        ['Head / Nut Thickness', '0.8 d (Head) / 0.8d–1.0d (Nut)', 'Inner root = Thin continuous', 'Outer root = Thin continuous'],
        ['End View Circles', 'Outer d / Inner ≈ 0.8d', 'Outer Thick + Inner 3/4 Thin', 'Inner Thick + Outer 3/4 Thin!'],
        ['Flat Washer Dimensions', 'Dia = 2.2 d; Thick ≈ 0.15 d', 'Unhatched in section!', '—'],
      ],
    },
    diagram: {
      title: 'BS External vs Internal Screw Thread End Views',
      ascii:
        '  EXTERNAL BOLT (End View):         INTERNAL TAPPED HOLE (End View):\n' +
        '      ╭─────────╮ (Thick Full)          ╭─ ─ ─ ─ ╮ (3/4 Thin Outer!)\n' +
        '     │  ╭─────╮  │ (3/4 Thin!)         │  ╭─────╮  │\n' +
        '     │  │  •  │  │                     │  │  •  │  │ (Thick Full Inner!)\n' +
        '     │  ╰──   ╯  │                     │  ╰─────╯  │\n' +
        '      ╰─────────╯                       ╰─ ─ ─ ─ ╯',
      description: 'Note the 3/4 thin broken circle switches from INSIDE (male shaft) to OUTSIDE (female hole).',
    },
    workedExamples: [
      {
        problem: 'Using standard BS empirical fastener proportions based on nominal shaft diameter d = 24 mm (M24), calculate exact drawing sizes for: (a) Across Corners (A/C), (b) Bolt Head Thickness, (c) Standard Nut Thickness, and (d) Washer Diameter.',
        steps: [
          '(a) Across Corners A/C = 2 × d = 2 × 24 = 48 mm.',
          '(b) Bolt Head Thickness = 0.8 × d = 0.8 × 24 = 19.2 mm (~19 mm).',
          '(c) Standard Hex Nut Thickness = 0.8d (or 1.0d if rough-square) → 19.2 mm (up to 24 mm depending on class).',
          '(d) Washer Outer Diameter = 2.2 × d = 2.2 × 24 = 52.8 mm (~53 mm), thickness ≈ 0.15 × 24 = 3.6 mm.',
        ],
        answer: 'A/C = 48 mm; Head ≈ 19 mm; Nut ≈ 19–24 mm; Washer Ø ≈ 53 mm.',
      },
      {
        problem: 'Why does a bolt-and-plate assembly drawing stop hatching right at the steel bolt shank—and draw the bolt shank slightly narrower than the drilled plate hole?',
        steps: [
          '1) BS sectioning forbids hatching solid bolts, studs, and washers lengthwise so they stay instantly distinct.',
          '2) A clearance hole (say Ø 22 mm for an M20 bolt!) leaves clean black gaps flanking the bolt shank so the bolt slides in easily without binding.',
        ],
        answer: 'Bolts remain unhatched lengthwise by BS rule, and clearance holes exceed bolt diameter d by ~1–2 mm.',
      },
    ],
    keyPoints: [
      'Master all bolt, nut, and washer proportions from nominal shaft diameter d (A/C = 2d, Head = 0.8d, Washer = 2.2d).',
      'External BS threads use thick outer crests + continuous thin inner roots (+ 3/4 thin inner arc in end view).',
      'Internal BS tapped holes reverse that: thick inner crests + continuous thin outer roots (+ 3/4 thin outer arc!).',
      'Draw hexagonal bolts Across Corners (3 faces visible: d middle + two 0.5d sides) with neat 30° chamfer arcs.',
      'NEVER hatch solid bolts, nuts, studs, or washers lengthwise in sectional assemblies.',
    ],
    topicSummary:
      'Standard screw-thread conventions and empirical proportions based on nominal diameter d enable rapid, unmistakable representation of hexagonal bolts, nuts, washers, studs, and tapped holes.',
    practiceQuestions: [
      { question: 'What does the code "M20 × 2.5" specify on an engineering assembly drawing?', answer: 'ISO Metric 60° V-thread with 20 mm nominal major diameter and 2.5 mm thread pitch.', explanation: 'M stands for Metric triangular profile.' },
      { question: 'For a bolt of nominal diameter d = 30 mm, calculate Across Corners (A/C) and Washer Outer Diameter.', answer: 'Across Corners = 2(30) = 60 mm; Washer Dia = 2.2(30) = 66 mm.', explanation: 'Empirical proportions ensure wrench clearance and safe bearing load.' },
      { question: 'How is the end view of an INTERNAL female tapped hole drawn under BS 308/8888 rules?', answer: 'A full THICK inner minor-diameter circle enclosed inside a broken 3/4 THIN outer major-diameter circle.', explanation: 'Reverses male external convention cleanly.' },
      { question: 'What is the mechanical difference between a Bolt and a Stud?', answer: 'A Bolt has an integral forged head at one end; a Stud is a headless rod threaded on both ends, screwed directly into a tapped casting.', explanation: 'Studs prevent wear inside delicate aluminium threads.' },
      { question: 'Why is Pitch distinct from Lead on a multi-start worm screw?', answer: 'Pitch is crest-to-crest spacing along the axis, whereas Lead is axial travel per single 360° turn (Lead = number of starts × Pitch).', explanation: 'Double-start screws advance 2P per revolution!' },
      { question: 'How wide are the three visible faces of a hexagonal nut viewed Across Corners (total width 2d)?', answer: 'Middle flat face = d; left and right slanted side faces = 0.5d each (0.5d + d + 0.5d = 2d).', explanation: 'Wait: cos 60° = 0.5 projects the two 60°-slanted flanks cleanly to half-width!' },
    ],
  },
  {
    id: 'sss-td-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'Third Term',
    order: 18,
    title: 'Working & Assembly Drawings',
    summary:
      'Interpreting and compiling multi-component engineering blueprints: Detail (Working) Drawings vs General Assembly (GA) Drawings vs Exploded Pictorial Views, balloon part callouts, structured Bills of Materials (Parts Lists), fits/tolerances (clearance vs interference), and mating assembly logic.',
    readMinutes: 17,
    notes: [],
    introduction:
      'A real car gearbox, bicycle crank hub, or bench vice contains 6 to 20 separate machined parts—bases, sliding jaws, brass bushes, thrust collars, pins, and leadscrews—all fitting together inside tight tolerances! Working & Assembly Drawings coordinate the entire machine: Detail sheets give exact shop dimensions for each separate piece, while an Assembly Drawing snaps every piece cleanly into working position backed up by numbered Balloon Callouts and a clean Parts List!',
    definitions: [
      { term: 'Detail (Working) Drawing', meaning: 'Complete production drawing of ONE single component containing all views, tolerances, surface finishes, and material specs needed to machine that part alone.' },
      { term: 'Assembly Drawing', meaning: 'Sectioned or exterior multiview drawing showing ALL components mated together in exact working relationship, labelled with Balloon Numbers pointing to a Parts List.' },
      { term: 'Parts List (Bill of Materials — BOM)', meaning: 'Structured table attached right above the Title Block listing Item Number, Part Name, Quantity Required, Material (e.g., Mild Steel, Cast Iron, Brass), and Notes.' },
      { term: 'Balloon Callouts (Leaders)', meaning: 'Uniformly sized numbered circles arranged cleanly outside the assembly outline with angled leader lines ending in dots (on surfaces) or arrowheads (on edges)—NEVER crossing one another!' },
      { term: 'Clearance vs Interference Fit', meaning: 'Clearance Fit guarantees shaft diameter stays slightly smaller than hole bore so it slides/spins freely; Interference Fit makes shaft slightly larger than hole for tight press-fitting!' },
    ],
    formulas: [
      { label: 'Mating Clearance & Interference Limit Check', expression: 'Allowance = Minimum Hole Size − Maximum Shaft Size\n• Positive (+) Allowance  ──▶  Clearance Fit (free running / sliding!)\n• Negative (-) Allowance  ──▶  Interference Fit (tight press / shrink fit!)', notes: 'Always check mating sizes on WAEC exploded assembly papers: a Ø 20 shaft pairs with a Ø 20 bore, NEVER a Ø 25 bore!' },
      { label: 'Parts List Standard Column Order (Above Title Block)', expression: '[ ITEM NO. | DESCRIPTION / PART NAME | QTY | MATERIAL | REMARKS ]\n(Number 1 starts from BOTTOM row upward above Title Block, or Top-Down neatly!)', notes: 'Keeping Balloon numbers clockwise (1, 2, 3, 4...) makes assembly reading effortless!' },
    ],
    sections: [
      {
        heading: 'How to Read Exploded Parts & Assemble Them Without Collision',
        paragraphs: [
          'In WAEC Paper III Machine Assembly exams, you receive 5–8 separated (disassembled) individual parts—such as a Cast-Iron Bearing Bracket, Brass Bush, Steel Shaft, Retaining Collar, Taper Pin, and Base Bolts—and must draw an ASSEMBLED Sectional Front Elevation + End Elevation!',
          'Use the Golden Dimension-Matching Strategy BEFORE drawing a single line: write down the mating diameters and widths of EVERY piece! For example: Bracket boss bore = Ø 32 mm → Brass Bush outer dia = Ø 32 mm (press fit right inside that boss!), Bush inner bore = Ø 20 mm → Steel Shaft main journal = Ø 20 mm (slides cleanly right through the bush!), Threaded shaft tail = M16 → Hex Nut = M16! Matching diameters locks every single piece into its exact socket with zero guesswork!',
        ],
      },
      {
        heading: 'Sectioning Assemblies, Parts Lists, and Balloon Discipline',
        paragraphs: [
          'Remember how assembly hatching enforces visual clarity: NEVER hatch solid shafts, bolts, nuts, washers, or taper pins lengthwise! Hatch adjacent cut housings—like the Cast-Iron Bracket vs the Brass Bush seated inside it—at OPPOSITE 45° angles (//// vs \\\\\\\\) so every contact seam shines clearly! Notice also: keep section-view outlines clean by omitting messy hidden dashes inside sectioned areas.',
          'Finish professionally by linking every assembled component cleanly to a Balloon Callout arranged horizontally/vertically in tidy outer rows (zero crossing leader lines!), matching an orderly Parts List anchored flush on top of your bottom-right Title Block specifying Quantity and Material accurately.',
        ],
      },
    ],
    typesList: [
      { name: 'Working Detail Sheet', description: 'One part per frame with full machining tolerances & finish symbols.', example: 'Detail Sheet #3: Brass Bush (Ø32 / Ø20 × 40 mm).' },
      { name: 'Sectional Assembly Drawing', description: 'Mates all parts in working order using opposing 45° hatching.', example: 'Bench Vice or Plummer Block Bearing assembly.' },
      { name: 'Exploded Pictorial Assembly', description: 'Isometric parts separated along axes showing insertion sequence.', example: 'Maintenance spare-parts catalogue illustration.' },
    ],
    characteristics: [
      'Parts mating together ALWAYS share matching nominal diameters and axial step lengths.',
      'Opposing 45° hatching separates distinct touching sectioned components.',
      'Shafts, bolts, pins, and nuts remain unhatched when sliced lengthwise in assemblies.',
      'Parts Lists specify Item No., Name, Quantity (e.g., 2× M12 Bolts), and Engineering Material.',
    ],
    advantages: [
      'Diameter-matching prevents misplacing bushes, spacers, or collars during assembly exams.',
      'Parts Lists let procurement teams order exact steel, brass, and fastener quantities.',
      'Sectioned assembly drawings verify physical clearances and oil lubrication paths before metal is cut.',
    ],
    disadvantages: [
      'Drawing identical 45° hatching across two adjacent components hides the joint between them.',
      'Putting detailed production dimensions on a General Assembly makes it cluttered and unreadable.',
      'Crossing balloon leader lines confuses workshop technicians assembling parts.',
    ],
    table: {
      title: 'Typical Engineering Materials & Parts List Specification',
      headers: ['Typical Part', 'Common Material Spec', 'Assembly Section Rule', 'Fit Against Mating Part'],
      rows: [
        ['Housing / Bracket / Body', 'Cast Iron (CI)', 'Hatched 45° one way (////)', 'Rigid outer frame holding bushes'],
        ['Bearing Bush / Sleeve', 'Phosphor Bronze / Brass', 'Hatched 45° OPPOSITE (\\\\\\\\)', 'Press-fit into bracket; Clearance to shaft'],
        ['Shaft / Spindle / Pin / Bolt', 'Mild Steel (MS)', 'UNHATCHED lengthwise!', 'Clearance running fit inside bush'],
        ['Gasket / Seal Ring', 'Rubber / Fibre', 'Solid dark fill or tight hatch', 'Compressed lightly between flanges'],
      ],
    },
    diagram: {
      title: 'Diameter-Matching Logic Across Mated Assembly Parts',
      ascii:
        '  [Cast Bracket Boss Bore: Ø32]  ◀═(Interference)═▶  [Brass Bush OD: Ø32 / ID: Ø20]\n' +
        '                                                                ▲ (Clearance!)\n' +
        '  [Securing Nut: M16] ◀══ [Threaded Tail: M16] ── [Journal Shaft: Ø20]',
      description: 'Tracing matching nominal diameters automatically locks every disassembled part into its exact slot.',
    },
    workedExamples: [
      {
        problem: 'A plummer-block shaft journal specifies Hole = 25.00 to 25.03 mm and Shaft = 24.96 to 24.99 mm. Calculate Minimum Clearance, Maximum Clearance, and classify the fit.',
        steps: [
          'Minimum Clearance (Tightest condition) = Min Hole − Max Shaft = 25.00 − 24.99 = +0.01 mm.',
          'Maximum Clearance (Loosest condition) = Max Hole − Min Shaft = 25.03 − 24.96 = +0.07 mm.',
          'Since EVERY permissible combination leaves positive air gap (+0.01 to +0.07 mm), the shaft ALWAYS turns freely!',
        ],
        answer: 'Min clearance = +0.01 mm; Max clearance = +0.07 mm → True Clearance (Running) Fit.',
      },
      {
        problem: 'While assembling an exploded Screw Jack, you find: Base Boss Bore = Ø36 mm × 40 mm deep; Collar outer = Ø36 mm × 40 mm long with Ø24 mm threaded bore; Screw Spindle = Ø24 mm square thread × 140 mm long; Base Flange = 4 × Ø11 mm holes. Assemble the parts list specs cleanly.',
        steps: [
          'Collar (Item 2, Brass/Bronze, Qty 1) seats flush inside the Ø36 mm Base Boss (Item 1, Cast Iron, Qty 1).',
          'Spindle (Item 3, Mild Steel, Qty 1, UNHATCHED!) threads directly down inside the Ø24 mm Collar bore.',
          'Four M10 Base Bolts + Nuts (Items 4–5, Qty 4 each) pass cleanly through the Ø11 mm clearance flange holes.',
        ],
        answer: 'Bracket holds Brass Collar; Spindle threads inside Collar unhatched; 4× M10 bolts fit Ø11 holes.',
      },
    ],
    keyPoints: [
      'Detail drawings dimension ONE single piece for fabrication; Assembly drawings show ALL pieces mated together.',
      'Match nominal diameters and step lengths across disassembled components BEFORE drawing.',
      'Hatch adjacent cut assembly walls at OPPOSITE 45° angles—never across seams!',
      'Keep solid shafts, pins, bolts, nuts, and washers unhatched lengthwise.',
      'Always anchor a complete Parts List (Item, Name, Qty, Material) with clean non-crossing Balloon callouts.',
    ],
    topicSummary:
      'Working and Assembly drawings coordinate manufacturing by pairing individual Detail specifications with sectioned Assembly views, diameter-matched fits, opposing hatching, and structured Bills of Materials.',
    practiceQuestions: [
      { question: 'Distinguish a Working Detail Drawing from an Assembly Drawing.', answer: 'A Detail drawing shows full manufacturing dimensions/tolerances for ONE part; an Assembly drawing shows ALL components fitted together with balloon numbers and Parts List.', explanation: 'Assemblies keep only overall/installation dimensions.' },
      { question: 'What information belongs inside the five columns of a standard Parts List (BOM)?', answer: 'Item Number, Part Name/Description, Quantity Required, Material, and Remarks/Standard Ref.', explanation: 'Placed directly above the bottom-right Title Block.' },
      { question: 'Why is a phosphor-bronze bush inside a cast-iron housing hatched in the OPPOSITE 45° direction?', answer: 'Reversing hatching direction separates adjacent components clearly across physical contact seams.', explanation: 'Identical hatching would merge two different metals visually into one casting.' },
      { question: 'How can you verify whether two given dimensions create a Clearance Fit or Interference Fit?', answer: 'Compute Allowance = Min Hole − Max Shaft: positive (+) guarantees Clearance Fit; negative Max Hole − Min Shaft creates Interference Fit.', explanation: 'Always check worst-case limits!' },
      { question: 'What rule governs Balloon Callout leader lines on an assembly view?', answer: 'Leaders must be clean slanted straight lines (not horizontal/vertical) ending in dots/arrowheads, arranged neatly outside without ever crossing.', explanation: 'Orderly clockwise numbering saves assembly errors.' },
      { question: 'Given a Ø 18 mm steel spindle passing through a brass bush of wall thickness 4 mm, what inner bore diameter must the surrounding cast-iron housing have?', answer: 'Bush OD = 18 + 2(4) = 26 mm → Cast-iron housing bore = Ø 26 mm.', explanation: 'Add TWICE the radial wall thickness cleanly to the inner bore diameter!' },
    ],
  },
  {
    id: 'sss-td-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'Third Term',
    order: 19,
    title: 'Architectural Building Plans',
    summary:
      'Reading and drafting Nigerian residential building drawings in standard metric scales (1:50 / 1:100): Foundation & Footing cross-sections (strip footing, concrete slab, hardcore, DPC), Floor Plans (225/150 mm sandcrete walls, doors, windows), Front/Rear Elevations, and Vertical Building Sections (wall plate, king-post roof truss, eaves, ridge).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Drive through any growing Nigerian city from Abuja to Enugu and watch masons and carpenters reading blueprints right on site: every concrete footing, blockwork partition, timber roof rafter, window sill, and damp-proof membrane starts on standardized Architectural Building Plans! Unlike tiny 1:1 machine nuts, building sheets draw at 1:100 (or 1:50 for details) using crisp brick/block wall hatching, door swing arcs, and timber roof-truss symbols!',
    definitions: [
      { term: 'Floor Plan (Horizontal Section ~1.2 m up)', meaning: 'Top-down architectural view cutting horizontally right through all walls, doors, and windows at ~1,200 mm above floor level so room layouts, wall thicknesses, and door swings show cleanly.' },
      { term: 'Damp-Proof Course (DPC) & Hardcore', meaning: 'Waterproof bitumen/polythene layer laid horizontally across block foundations just above ground level to block rising groundwater moisture; sits atop compacted broken stones ("hardcore") under the oversite concrete slab.' },
      { term: 'Strip Foundation (Footing)', meaning: 'Wide plain/reinforced concrete trench base spreading building wall weight safely onto firm subsoil (typically ~600–675 mm wide × 225 mm thick below a 225 mm sandcrete wall).' },
      { term: 'Sandcrete Block Walls (225 mm vs 150 mm)', meaning: 'Standard Nigerian masonry units: 225 mm (9-inch) load-bearing external walls and 150 mm (6-inch) internal partition walls—shaded with clean 45° masonry hatching across cut plans.' },
      { term: 'Gable / Hip Roof Truss Members', meaning: 'Timber framing atop a reinforced concrete ring beam/wall plate: Tie Beam, King Post, Common Rafters, Struts, Purlins, Fascia Board, Soffit Eaves overhang, and Ridge Cap.' },
    ],
    formulas: [
      { label: 'Architectural Metric Scale Conversion (1:100 & 1:50)', expression: '• At 1:100 Scale:  10 mm on Paper = 1,000 mm (1.0 m) Real Building!\n• At 1:50 Scale:   20 mm on Paper = 1,000 mm (1.0 m) Real Building!', notes: 'Wait: Verify 225 mm external wall thickness at 1:50 = 4.5 mm thick on paper (and at 1:100 = 2.25 mm thick!).' },
      { label: 'Ground-to-Ridge Vertical Stack Sequence', expression: 'Firm Subsoil → Strip Footing (675×225) → Block Foundation Wall → Backfill + Hardcore + Oversite Concrete + Screed → DPC → 225 mm Wall (3,000 mm Floor-to-Ceiling) → Lintel → Ring Beam / Wall Plate → Roof Truss!', notes: 'Remember: Door & Window tops sit level under concrete LINTELS (~2,100 mm high) so walls above never crack!' },
    ],
    sections: [
      {
        heading: 'Drafting Clean Floor Plans: Walls, Doors, Windows & Room Flow',
        paragraphs: [
          'Always begin a Floor Plan from the overall building rectangle at Scale 1:100 or 1:50, stepping INWARD by external wall thickness (225 mm = 4.5 mm at 1:50), then laying out internal 150 mm partitions cleanly between living room, bedrooms, kitchen, toilet, and verandah! Break external walls sharply at doorway openings (900 mm bedroom / 1,000 mm entrance / 750 mm WC) and window bays (1,200 mm / 1,800 mm).',
          'Draw EVERY door neatly as a thin rectangle open 90° into the room connected to its jamb by a crisp quarter-circle compass swing arc—always check which way doors hinge (bedroom doors swing inward toward the corner wall to protect privacy!). Draw double-line or triple-line glass sashes inside window openings, and label every room clearly with internal dimensions (e.g. BEDROOM 3,600 × 3,000 mm) and north arrow!',
        ],
      },
      {
        heading: 'Vertical Building Sections: Foundations Through King-Post Roofs',
        paragraphs: [
          'Projecting a Vertical Section A–A straight down from the Floor Plan reveals the hidden vertical anatomy from underground strip footing up to the corrugated aluminium/stone-coated roof ridge! Below the Natural Ground Line (NGL), draw the 675 × 225 mm concrete footing (hatched with little concrete aggregate dots & triangles!), foundation blocks rising past NGL, compacted stone Hardcore (~150–300 mm), 100–150 mm Oversite Concrete slab, Mortar Screed, and black Damp-Proof Course (DPC) blocking capillary dampness!',
          'Rising above the floor screed (~2,800–3,000 mm ceiling height), show cut lintel beams cleanly over window/door slots (sill at 900 mm, lintel top at 2,100 mm), then cap walls with a 225×225 mm reinforced ring beam supporting the timber Wall Plate, Tie Beam, angled Rafters (pitch ~20°–30°), central vertical King Post, diagonal Struts, Purlins, Eaves soffit/fascia gutter, and Ridge Cap!',
        ],
      },
    ],
    typesList: [
      { name: 'Floor Plan & Site Plan', description: 'Shows room layout, 225/150 mm walls, door swings, window sizes, boundary setbacks.', example: '3-Bedroom Bungalow Plan at 1:100.' },
      { name: 'Front / Side Architectural Elevations', description: 'Shows finished exterior appearance: steps, columns, fascia, roof slope, wall height.', example: 'No underground foundation hidden lines shown!' },
      { name: 'Vertical Section A–A & Strip Footing Detail', description: 'Slices roof-to-footing showing concrete, hardcore, DPC, lintels, ceiling, truss.', example: 'Detailed Eaves & Foundation section at 1:20 or 1:50.' },
    ],
    characteristics: [
      'External load-bearing walls measure 225 mm; internal partition walls measure 150 mm.',
      'Doorways draw a 90° door leaf + thin quarter-circle swing arc cleanly.',
      'Exterior Elevations show ONLY ground level upward (never underground concrete footings!).',
      'Section A–A cuts completely from underground Strip Footing through Hardcore/DPC up to Roof Ridge.',
    ],
    advantages: [
      'Standardized 1:100 and 1:50 scales let builders read room spans directly off printed sheets.',
      'Detailed foundation and DPC sections protect buildings against dampness and foundation settlement.',
      'Clear door/window schedules and lintel heights coordinate masons, carpenters, and glazers smoothly.',
    ],
    disadvantages: [
      'Swinging doors outward into narrow corridors or against windows blocks movement and breaks code.',
      'Omitting Hardcore or DPC in wet clay zones leads to crumbling damp plaster.',
      'Drawing underground foundations as solid lines on an exterior Front Elevation confuses builders.',
    ],
    table: {
      title: 'Standard Nigerian Residential Dimension Quick Guide',
      headers: ['Building Element', 'Typical Real Size (mm)', '1:100 Paper Size', '1:50 Paper Size'],
      rows: [
        ['External Sandcrete Wall', '225 mm (9-inch block)', '2.25 mm', '4.5 mm'],
        ['Internal Partition Wall', '150 mm (6-inch block)', '1.5 mm', '3.0 mm'],
        ['Standard Bedroom Door', '900 × 2,100 mm', '9.0 × 21.0 mm', '18.0 × 42.0 mm'],
        ['Floor-to-Ceiling Height', '3,000 mm (3.0 m)', '30.0 mm', '60.0 mm'],
        ['Concrete Strip Footing', '675 wide × 225 deep', '6.75 × 2.25 mm', '13.5 × 4.5 mm'],
      ],
    },
    diagram: {
      title: 'Vertical Foundation-to-Roof Architectural Stack',
      ascii:
        '               /\\ Ridge Cap\n' +
        '              /  \\  Rafters + Purlins + Roof Sheet\n' +
        '       ──────/────\\──────  Wall Plate & Ceiling (3,000 mm)\n' +
        '             │    │  225 mm Sandcrete Wall + Concrete Lintel\n' +
        '   ══════════╧════╧══════  DPC + Floor Screed + Concrete Slab over Hardcore\n' +
        '   ──────────┬────┬──────  Natural Ground Line (NGL)\n' +
        '            ┌┴────┴┐\n' +
        '            └──────┘  Concrete Strip Footing (675 × 225 mm)',
      description: 'Vertical construction hierarchy connecting subsoil strip foundation safely to timber roof framing.',
    },
    workedExamples: [
      {
        problem: 'A classroom wall measures 8.4 metres long, 3.0 metres high, and 225 mm thick. Calculate its exact drawn lengths on paper at Scale 1:50.',
        steps: [
          'Convert metres to millimetres: Length = 8,400 mm; Height = 3,000 mm; Thickness = 225 mm.',
          'Divide every real dimension by 50:',
          'Paper Length = 8,400 ÷ 50 = 168.0 mm; Paper Height = 3,000 ÷ 50 = 60.0 mm; Paper Wall Thickness = 225 ÷ 50 = 4.5 mm.',
        ],
        answer: 'Length = 168 mm, Height = 60 mm, Wall Thickness = 4.5 mm.',
      },
      {
        problem: 'Name the four distinct horizontal layers resting beneath an interior tiled living-room floor above firm earth in a Section A–A detail, starting from bottom upward.',
        steps: [
          'Bottom to top stack: 1) Laterite/earth backfill well rammed → 2) Compacted stone Hardcore (~150 mm) → 3) Oversite Concrete Slab (~100–150 mm) → 4) Cement-sand Screed + Floor Tiles (with DPC waterproofing protecting walls/slab).',
        ],
        answer: 'Earth Backfill → Compacted Hardcore → Oversite Concrete Slab → Mortar Screed / Tiles (with DPC barrier).',
      },
    ],
    keyPoints: [
      'Floor Plans cut horizontally ~1.2 m high showing 225/150 mm walls, windows, and 90° door swing arcs.',
      'Hardcore + Oversite Concrete + DPC prevent capillary groundwater dampness from ruining walls.',
      'At Scale 1:100, 10 mm = 1 metre; at Scale 1:50, 20 mm = 1 metre.',
      'Front/Side Elevations draw from Ground Level upward ONLY—keep footings strictly inside Sections!',
      'Vertical building sections illustrate Strip Footing → Wall → Lintel → Ring Beam → King-Post Roof.',
    ],
    topicSummary:
      'Architectural Building Plans coordinate residential construction through scaled Floor Plans, damp-proof Strip Foundations, exterior Elevations, and structural Sections from footing to roof ridge.',
    practiceQuestions: [
      { question: 'What real distance does 45 mm represent on an architectural floor plan drawn at Scale 1 : 100?', answer: '45 × 100 = 4,500 mm = 4.5 metres.', explanation: 'Multiply paper length cleanly by 100.' },
      { question: 'Explain the function of the Damp-Proof Course (DPC) in building wall construction.', answer: 'A waterproof membrane placed horizontally above ground level to stop groundwater rising via capillary action into plaster and walls.', explanation: 'Prevents flaking paint, mould, and structural damp.' },
      { question: 'What are the standard thicknesses in millimetres for Nigerian external load-bearing vs internal partition sandcrete walls?', answer: '225 mm (9-inch) external walls and 150 mm (6-inch) internal partition walls.', explanation: 'Outer walls support full roof truss weight and weather exposure.' },
      { question: 'List five timber or concrete components visible in a cut Gable Roof truss section.', answer: 'Wall plate, tie beam, king post, rafters, struts, purlins, fascia board, and ridge cap.', explanation: 'Triangulated truss members prevent outward wall spreading.' },
      { question: 'Why is a horizontal reinforced concrete Lintel placed above every window and door opening?', answer: 'To carry the heavy blockwork load safely across the open gap onto the flanking wall piers without sagging or cracking.', explanation: 'Standard lintel soffit sits around 2,100 mm above finished floor.' },
      { question: 'What distinguishes a Building Front Elevation from a Vertical Building Section A–A?', answer: 'Elevation shows the uncut exterior facade above ground only; Section A–A cuts through foundation footings, concrete slab, walls, lintels, and roof timbers.', explanation: 'Sections expose hidden structural layers.' },
    ],
  },
  {
    id: 'sss-td-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'Third Term',
    order: 20,
    title: 'Electrical & Plumbing Symbols',
    summary:
      'Standard BS/IEC architectural installation symbols on Nigerian building plans: electrical symbols (meter, consumer unit/distribution board, 1-way/2-way/intermediate switches, single/twin 13A sockets, ceiling rose/fluorescent lamp, AC/heater spur, earth), plus plumbing symbols (WC, wash hand basin, bath, kitchen sink, shower, stopcock, inspection chamber/manhole, septic tank & soakaway).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Once an architect’s bare Floor Plan shows walls, doors, and windows, two vital building engineers step in before concrete pouring even finishes: the Electrical Engineer and the Plumbing Engineer! Instead of writing twenty paragraphs like "put a twin wall socket 300 mm above floor behind bed", both trades overlay universally standardized graphical symbols cleanly onto the exact same floor plan—keeping lighting circuits, 13A power sockets, water pipes, and sewage drainage spotless and safe!',
    definitions: [
      { term: 'Distribution Board / Consumer Unit (CU)', meaning: 'Main indoor electrical panel housing circuit breakers (MCBs) and RCD earth-leakage protection splitting supply safely into Lighting, Socket, AC, and Cooker radials/rings.' },
      { term: '1-Way vs 2-Way Light Switch', meaning: 'Single-tick circle symbol controlling a lamp from ONE doorway (1-way), vs double-opposite-tick circle allowing staircases/hallways to switch the SAME lamp on/off from TWO ends (2-way)!' },
      { term: '13A Socket Outlet (Single & Switched Twin)', meaning: 'Semicircle touching wall line with radial prong ticks—single or switched twin ("2×") supplying wall appliances via fused rectangular plug tops.' },
      { term: 'Sanitary Appliances (WC, WHB, KS, Bath)', meaning: 'Scaled schematic plan icons drawn inside bathrooms & kitchens: Water Closet (WC), Wash Hand Basin (WHB), Kitchen Sink with drainer (KS), Bath tub, and Floor Drain/Gully.' },
      { term: 'Inspection Chamber (Manhole) & Septic System', meaning: 'Square brick/concrete drainage pit marked at sewer bends/junctions allowing rod cleaning before waste enters the anaerobic Septic Tank and permeable Soakaway Pit.' },
    ],
    formulas: [
      { label: 'Color & Line Pipe/Circuit Conventions', expression: '• Lighting Circuit Switch Link: Curved dashed line connecting Switch → Light Point(s)!\n• Cold Water Supply: Solid thin line / "CW"   |   Soil Waste Drain: Bold solid line → Manhole (IC)!', notes: 'Curved dashed switching wires prevent mistaking ceiling wiring routes for structural room walls!' },
      { label: 'Golden Electrical Switch Placement Rule', expression: 'Place Light Switches STRICTLY on the LATCH/HANDLE side of every doorway (~1.2–1.4 m high)—NEVER hidden BEHIND an open door leaf!', notes: 'Check door swing arc BEFORE placing any switch symbol—if the door opens over the switch, you have to shut the door just to turn on the light!' },
    ],
    sections: [
      {
        heading: 'Standard Electrical Installation Symbols & Smart Room Layout',
        paragraphs: [
          'Every electrical layout begins from outside supply meter → Main Switch → Consumer Unit (drawn as a neat half-shaded rectangle mounted in passage/utility wall, NOT inside wet bathrooms!). Overhead Ceiling Roses / Filament Lamps use a clean crossed circle (⊗), Fluorescent Fittings use a long bar with cross-end ticks, Ceiling Fans show blades/circle marked "CF", and Air Conditioning Spurs use a boxed switch marked "AC" or 20A/30A DP.',
          'Trace curved dashed switch lines cleanly from each 1-way (single hook circle), 2-way (double hook), or 2-gang switch straight to the lamp(s) it controls! Never locate ordinary 13A sockets inside shower zones or directly beside water taps—keep bathroom lighting switches OUTSIDE the bathroom doorway (or use ceiling pull-cord switches inside!).',
        ],
      },
      {
        heading: 'Standard Plumbing & Drainage Symbols on Site Plans',
        paragraphs: [
          'Inside toilets, bathrooms, and kitchens, drafters mark fixtures directly against plumbing/external walls to keep drain runs short and cheap: WC (rounded cistern box + oval bowl), WHB (D-shaped basin + circle waste), Bath (rounded rectangle), Shower Tray (square with diagonal drainage lines to centre trap), and Kitchen Sink (double-compartment rectangle with ribbed drainer lines).',
          'Outside the external wall, trace waste lines cleanly! Soapy "greywater" (bath, basin, sink) enters a Trapped Gully (blocking sewer smell!) before joining foul WC soil waste inside an Inspection Chamber (IC / Manhole) positioned at every pipe bend, diameter change, or junction—routing downward by gravity gradient into the two-chamber Septic Tank and gravel-filled Soakaway Pit strictly downstream and well clear (>15–30 m) of any borehole well!',
        ],
      },
    ],
    typesList: [
      { name: 'Lighting & Control Symbols', description: 'Lamp circle (⊗), fluorescent bar, ceiling fan, 1-way/2-way/pull switches, consumer unit.', example: 'Two 2-way switches at corridor ends sharing one lamp!' },
      { name: 'Power & Safety Symbols', description: '13A single/twin socket, cooker control unit (CCU), AC isolator, earth electrode.', example: 'Switched twin sockets beside study desk and bed.' },
      { name: 'Sanitary & Drainage Symbols', description: 'WC, WHB, bath, KS, stop valve, gully trap, manhole (IC), septic tank, soakaway.', example: '100 mm uPVC foul pipe sloped smoothly into Septic Tank.' },
    ],
    characteristics: [
      'Switches sit cleanly on the handle/latch side of room doors—never tucked behind swung doors.',
      'Curved dashed lines map switch-to-light control logic without cluttering room walls.',
      'WCs connect directly to soil stacks/manholes while basins/sinks drop via trapped gullies.',
      'Inspection Chambers (manholes) sit at every sewer turn, gradient shift, or junction.',
    ],
    advantages: [
      'One standardized floor plan guides electricians and plumbers without wall-chasing conflicts.',
      'Correct door-latch switch layout improves convenience and night safety.',
      'Proper trapped gullies and borehole-to-soakaway separation prevent smelly gases and water contamination.',
    ],
    disadvantages: [
      'Placing wall sockets straight behind swinging doors or over kitchen gas burners risks damage & fire.',
      'Connecting roof rainwater gutters into foul septic tanks floods drainage systems during Nigerian storms!',
      'Drawing pipes at dead-sharp 90° indoor underground corners without a manhole blocks rod clearing forever.',
    ],
    table: {
      title: 'High-Frequency Electrical & Plumbing Architectural Symbols',
      headers: ['Trade', 'Component Name', 'Standard Plan Symbol Description', 'Typical Placement Rule'],
      rows: [
        ['Electrical', 'Filament / LED Ceiling Lamp', 'Crossed circle (⊗) or open circle + ticks', 'Centred cleanly on room ceiling diagonals'],
        ['Electrical', '1-Way / 2-Way Switch', 'Small circle + 1 radial tick (or 2 opposite ticks)', 'Door handle/latch side (~1.35 m height)'],
        ['Electrical', '13A Switched Twin Socket', 'Semicircle against wall with double prong/dot', '300–450 mm above floor (dry rooms only!)'],
        ['Plumbing', 'Water Closet (WC) & WHB', 'Cistern + oval seat (WC); D-basin (WHB)', 'Backed onto external wall near soil manhole'],
        ['Plumbing', 'Inspection Chamber (IC)', 'Square/rectangle with "IC" or diagonal cross', 'Every sewer bend, junction, ≤12–15 m runs'],
      ],
    },
    diagram: {
      title: 'Coordinated Bedroom + En-Suite Services Plan Check',
      ascii:
        '  ┌──────── Bedroom ────────┬── En-Suite ──┐\n' +
        '  │ (Switch sits at LATCH!) │  [WHB]  [WC]─┼──▶ [IC / Manhole] ──▶ [Septic]\n' +
        '  │   ○─ ─ ─ ─▶ (⊗) Lamp    │  [Shower]    │\n' +
        '  └──/ Door ────[Twin 13A]──┴──────────────┘',
      description: 'Latch-side switch control via dashed arc + short external plumbing exit directly through Manhole to Septic.',
    },
    workedExamples: [
      {
        problem: 'Spot THREE building-services design errors in a student’s bungalow plan: (1) Bedroom switch drawn behind the hinged open door; (2) Standard 13A twin socket mounted directly above the bathroom bathtub; (3) Kitchen rainwater gutter drained straight into the closed Septic Tank.',
        steps: [
          'Fix 1: Move the bedroom light switch to the LATCH/OPEN edge of the doorframe so you reach it immediately on entry.',
          'Fix 2: Remove standard 13A sockets from wet bathroom zones completely (install shaver unit or move switches outside!).',
          'Fix 3: Route roof storm/rainwater cleanly to open stormwater drains or a catch-pit—NEVER overload a biological Septic Tank!',
        ],
        answer: 'Move switch to door latch side, ban 13A bathroom wall sockets, and separate stormwater from septic waste.',
      },
      {
        problem: 'Design a safe staircase lighting layout using architectural electrical symbols so both Ground Floor and First Floor residents can switch the landing lamp on and off independently.',
        steps: [
          'Place ONE Ceiling Lamp symbol (⊗) centred over the stair landing.',
          'Place a 2-Way Switch symbol (circle with two opposite ticks) at the bottom of the stairs AND another 2-Way Switch at the top landing.',
          'Link BOTH 2-way switch symbols smoothly to the landing lamp with light curved dashed lines!',
        ],
        answer: 'Two 2-Way switches connected by curved dashed lines to one shared landing lamp symbol.',
      },
    ],
    keyPoints: [
      'Place light switches on the doorway LATCH/handle side—never hidden behind the opened door leaf.',
      'Connect switches to light fittings cleanly using curved dashed wire lines.',
      'Distinguish 1-way (1 tick), 2-way (2 opposite ticks), consumer unit, and 13A socket symbols clearly.',
      'Route bathroom/kitchen drains through trapped gullies and Inspection Chambers (IC) into Septic + Soakaway.',
      'Keep septic tanks/soakaways strictly separate from stormwater drains and far downhill from water boreholes.',
    ],
    topicSummary:
      'Standardized electrical and plumbing plan symbols coordinate safe switches, power outlets, sanitary fixtures, trapped gullies, inspection chambers, and septic drainage across architectural drawings.',
    practiceQuestions: [
      { question: 'Why should a room light switch NEVER be drawn behind the open swing arc of a door?', answer: 'Because entering at night forces you to step inside the dark room and shut the door just to reach the switch.', explanation: 'Always mount switches on the latch/handle side.' },
      { question: 'What type of switch symbol allows a hallway or staircase lamp to be switched from BOTH ends?', answer: 'A 2-Way Switch (circle with two opposite radial ticks), wired in pairs.', explanation: 'Adding a middle station uses an Intermediate Switch.' },
      { question: 'What does "IC" or a crossed square box along an outdoor drainage pipe symbolize?', answer: 'An Inspection Chamber (Manhole) allowing pipe rod cleaning at bends and junctions.', explanation: 'Prevents permanently blocked underground pipes.' },
      { question: 'What is the purpose of a Gully Trap placed where sink and shower pipes meet an outdoor drain?', answer: 'Its water seal blocks foul sewer gases and pests from travelling back indoors into sinks and baths.', explanation: 'Allows water to drain while sealing air upward.' },
      { question: 'Why must stormwater roof drainage NEVER empty into a residential Septic Tank?', answer: 'Heavy tropical downpours wash away anaerobic bacteria and overflow raw sewage onto the compound.', explanation: 'Stormwater belongs in surface gutters or dedicated soak-pits.' },
      { question: 'Draw/describe the difference between a Ceiling Rose (⊗) and a Switched 13A Socket symbol on a plan.', answer: 'A Ceiling Rose/Lamp is a circle containing an X floating centrally in the room; a Switched 13A Socket is a semicircle touching a wall with a radial prong/switch tick.', explanation: 'Wall-mounted vs ceiling-mounted distinction.' },
    ],
  },
  {
    id: 'sss-td-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'Third Term',
    order: 21,
    title: 'Perspective Drawing (1- & 2-Point)',
    summary:
      'True human-eye optical Perspective Drawing (objects appear smaller with distance toward Horizon Line vanishing points): key elements (Station Point SP, Picture Plane PP, Horizon Line HL, Ground Line GL, Vanishing Points VP), constructing exact 1-Point Parallel and 2-Point Angular architectural/machine perspectives from Plan + Front views.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Stand down a straight paved Nigerian highway and look toward the far horizon: parallel road curbs and electric poles visibly shrink and squeeze together toward one distant dot! While Isometric keeps lines parallel forever (so cubes can look subtly rear-heavy), PERSPECTIVE DRAWING mimics real human eyes and camera lenses—converging receding horizontal edges cleanly onto Vanishing Points along the Horizon Line to produce stunning photorealistic architectural renders!',
    definitions: [
      { term: 'Station Point (SP)', meaning: 'Exact 2D plan position of the observer’s eye looking toward the object—shifting SP left/right/closer changes dramatically how much of each wall appears!' },
      { term: 'Picture Plane (PP)', meaning: 'Imaginary vertical glass sheet standing between the observer (SP) and the object onto which sight rays pierce to form the true perspective image.' },
      { term: 'Horizon Line (HL) & Ground Line (GL)', meaning: 'GL is the ground floor edge; HL marks the observer’s exact eye height above GL (worm’s-eye if low, normal human ~1.6 m eye-level, bird’s-eye if HL sits above the roof!).' },
      { term: 'Vanishing Point(s) (VP)', meaning: 'Point(s) sitting strictly ON the Horizon Line where parallel horizontal receding edges appear to meet cleanly at infinity (1 VP for One-Point; VP₁ & VP₂ for Two-Point!).' },
      { term: 'True-Height Line (Line of Heights)', meaning: 'Any vertical edge of the object resting DIRECTLY touching the Picture Plane (PP)—used as the ONLY full 1:1 true-height measuring pole in perspective before receding edges shrink!' },
    ],
    formulas: [
      { label: 'Two-Point Perspective VP Location Rule', expression: 'From SP (in Plan): Draw rays PARALLEL to the object’s Left & Right Plan walls up to hit PP!\nDrop VERTICAL lines straight down from those PP hits onto HL ──▶ Exact VP₁ & VP₂!', notes: 'Wait: Because Left and Right walls meet at 90°, rays from SP parallel to both walls ALWAYS form a clean 90° angle at SP!' },
      { label: 'Sight-Ray Piercing Rule (Golden Projection Loop)', expression: '1) Connect SP straight to each PLAN corner → mark where sight ray crosses PP!\n2) Drop straight VERTICAL down from PP crossing onto converging VP rays below!', notes: 'Every non-PP edge shrinks optically along those two steps—ZERO ruler guessing allowed!' },
    ],
    sections: [
      {
        heading: 'One-Point (Parallel) vs Two-Point (Angular) Perspective Setup',
        paragraphs: [
          'In ONE-POINT PERSPECTIVE, one flat face of a room, street, or cabinet faces squarely PARALLEL to the Picture Plane (PP), while depth rails shoot straight back perpendicularly! Because the front face sits parallel to PP, its horizontal and vertical lines stay strictly horizontal and vertical (no tilt!), while ALL receding depth edges converge toward ONE central Vanishing Point (VP) directly in front of SP on HL!',
          'In TWO-POINT PERSPECTIVE (super popular for external houses and sleek products!), the building’s front corner touches PP obliquely—commonly rotated 30° on one wall and 60° on the other (so neither wall looks equally cramped!). Standing at SP in the Plan, shoot two parallel wall-direction rays (30° and 60°) up to pierce PP, then drop vertically straight onto Horizon Line HL to nail VP₁ (left) and VP₂ (right)!',
        ],
      },
      {
        heading: 'Step-by-Step Two-Point Perspective From Plan + Front Elevation',
        paragraphs: [
          'Setup cleanly from top to bottom on your sheet: Top region = PP horizontal line with Plan of object touching PP at front corner A (plus SP positioned far enough back so the viewing cone stays under ~30°–45° to prevent fisheye distortion!). Middle-bottom region = Horizon Line (HL) + Ground Line (GL) separated by eye height, with Front Elevation sitting beside GL for instant horizontal height transfers!',
          'Step 1: Project true Front Elevation heights horizontally over to the vertical edge touching PP at A—that front corner carries 100% TRUE HEIGHT! Step 2: Run vanishing rays from Top & Bottom of true corner A toward BOTH VP₁ and VP₂! Step 3: Draw sight rays from SP up to EVERY rear Plan corner; wherever each ray slices PP, drop vertically down to trim those VP₁/VP₂ lines cleanly! What remains pops off the paper in effortless 3D depth!',
        ],
      },
    ],
    typesList: [
      { name: 'One-Point (Parallel) Perspective', description: 'Front face parallel to PP; 1 single Vanishing Point on HL.', example: 'Looking straight down an interior corridor or hallway.' },
      { name: 'Two-Point (Angular) Perspective', description: 'Object rotated ~30°/60° to PP; 2 Vanishing Points (VP₁, VP₂) on HL.', example: 'External 3D render of a modern corner house!' },
      { name: 'Eye-Level Variants (Normal/Bird’s/Worm’s)', description: 'Moving HL above object shows roof top (Bird’s); below shows soffits (Worm’s).', example: 'Aerial estate plan uses Bird’s-eye HL.' },
    ],
    characteristics: [
      'ALL receding parallel horizontal lines converge cleanly onto a single Vanishing Point on HL.',
      'Vertical structural edges remain strictly vertical (90°) in BOTH 1-Point and 2-Point perspective!',
      'TRUE heights can ONLY be measured along an edge physically touching the Picture Plane (PP).',
      'Keeping total viewing cone at SP ≤ 30°–45° avoids awkward corner distortion.',
    ],
    advantages: [
      'Produces authentic photorealistic architectural views far richer than flat Isometric boxes.',
      'Allows architects to preview real human eye-level sightlines before laying a single block.',
      'Sight-ray piercing off PP handles complex stepped roofs and overhangs accurately.',
    ],
    disadvantages: [
      'Foreshortened receding walls cannot be measured directly with a scale rule by workshop machinists.',
      'Measuring true heights along a back edge that does NOT touch PP shrinks/overshoots height!',
      'Placing SP too close to the object (<2× width) stretches corner edges wildly ("fisheye effect").',
    ],
    table: {
      title: 'Isometric vs One-Point vs Two-Point Perspective',
      headers: ['Projection Feature', 'Isometric (3D Engineering)', '1-Point Perspective', '2-Point Perspective'],
      rows: [
        ['Parallel Receding Edges', 'Stay parallel forever (30°)', 'Converge to 1 VP on HL', 'Converge to VP₁ & VP₂ on HL'],
        ['Vertical Heights', 'True 1:1 anywhere', 'True ONLY along PP face', 'True ONLY along touching PP edge'],
        ['Distance Effect', 'Zero shrinking with distance', 'Real optical shrinking', 'Real optical shrinking'],
        ['Best Engineering Use', 'Machine parts / piping layouts', 'Room interiors / tunnels', 'Building exteriors / product renders'],
      ],
    },
    diagram: {
      title: 'Two-Point Perspective Plan-to-Eye Ray Architecture',
      ascii:
        '      Plan Corner touching PP ──▶ [A] (True-Height Pole!)\n' +
        '  ───────•─────•───────────────────●───────────•────────── Picture Plane (PP)\n' +
        '        VP₁  (ray hits!)          (A)        VP₂ (ray hits!)\n' +
        '  HL ───●──────────────────────────┼───────────●────────── Horizon Line\n' +
        '                                 / │ \\\n' +
        '  GL ───────────────────────────●──┴──●─────────────────── Ground Line\n' +
        '                               SP (Below PP; 30°/60° rays locate VP₁ & VP₂!)',
      description: 'Rays from SP parallel to walls locate VP₁/VP₂ on PP→HL; rays from SP to Plan corners pierce PP and drop down to trim VP lines.',
    },
    workedExamples: [
      {
        problem: 'A cube sits with its vertical front edge touching the Picture Plane at A, while its left face recedes 30° and right face recedes 60°. Where do VP₁ and VP₂ sit on the Horizon Line if Station Point SP stands 100 mm straight in front of corner A?',
        steps: [
          'From SP (100 mm straight below corner A in Plan), draw a ray up-left at 30° to horizontal PP and a ray up-right at 60° to PP.',
          'Wait: Trigonometry check! Left ray angle from vertical central sight line = 90° − 30° = 60° → hits PP at 100 × tan 60° ≈ 173.2 mm LEFT of A!',
          'Right ray angle from vertical central sight line = 90° − 60° = 30° → hits PP at 100 × tan 30° ≈ 57.7 mm RIGHT of A!',
          'Drop straight vertical lines from both PP intercepts directly down onto the Horizon Line HL to nail VP₁ and VP₂!',
        ],
        answer: 'VP₁ drops 173.2 mm left of A on HL; VP₂ drops 57.7 mm right of A on HL.',
      },
      {
        problem: 'A designer draws an interior bedroom in 1-Point Perspective and puts the Horizon Line at floor level (0 m). How does the room look, and where should HL sit for a standing adult view?',
        steps: [
          'Setting HL on GL gives a "worm’s-eye / ant’s-eye" view looking steeply upward at table undersides and high ceilings.',
          'For natural standing eye level, place HL cleanly 1.5 m to 1.7 m above Ground Line GL!',
        ],
        answer: 'HL at 0 m looks like an ant’s-eye view; set HL at ~1.6 m above GL for natural standing eye level.',
      },
    ],
    keyPoints: [
      'Vanishing Points ALWAYS sit strictly ON the Horizon Line (HL).',
      'True heights can ONLY be transferred along lines touching the Picture Plane (PP).',
      'In 2-Point Perspective, draw rays from SP PARALLEL to each wall in Plan to PP, then drop straight onto HL.',
      'Moving HL above the roof yields a Bird’s-Eye view showing top planes; moving HL lower hides tops.',
      'Place SP at least 2× object width away from PP (~30° viewing cone) to keep corners natural.',
    ],
    topicSummary:
      'Perspective Drawing creates lifelike optical views by projecting SP sight rays onto the Picture Plane and converging receding horizontal edges onto Horizon-Line Vanishing Points.',
    practiceQuestions: [
      { question: 'Where do ALL horizontal vanishing points MUST lie in 1-Point and 2-Point Perspective?', answer: 'Strictly ON the Horizon Line (HL).', explanation: 'Horizon Line represents eye-level infinity.' },
      { question: 'Along which vertical line ONLY may full True Heights from Front Elevation be laid off directly in 2-Point Perspective?', answer: 'Along the vertical edge touching the Picture Plane (PP) — the True-Height Line.', explanation: 'Any edge standing behind or ahead of PP appears optically smaller or larger.' },
      { question: 'How are VP₁ and VP₂ geometrically constructed from Station Point SP in a Plan?', answer: 'Draw lines from SP parallel to the left and right Plan walls up to pierce PP, then project straight vertically down onto HL.', explanation: 'Parallel spatial lines share the same vanishing point.' },
      { question: 'What viewing angle cone at SP is recommended to avoid extreme distortion in architectural renders?', answer: 'Approximately 30° (typically 25°–45° max) by stepping SP back ~2–2.5× object width.', explanation: 'Too close widens angles into fisheye warping.' },
      { question: 'If the Horizon Line sits ABOVE the tallest roof ridge of a 3D house model, what view results?', answer: 'A Bird’s-Eye perspective looking downward onto the roof slopes.', explanation: 'Eye level sits higher than the object.' },
      { question: 'In One-Point Perspective, how do lines parallel to the Picture Plane behave?', answer: 'Horizontals stay strictly horizontal and verticals stay strictly vertical—ONLY perpendicular depth edges converge to the single VP.', explanation: 'No side vanishing tilt occurs on front-parallel walls.' },
    ],
  },
  {
    id: 'sss-td-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'Third Term',
    order: 22,
    title: 'Freehand Technical Sketching',
    summary:
      'Rapid proportion-guided freehand engineering sketching WITHOUT rulers or compasses: ghosting strokes, eye-wrist alignment, crating boxes, the square-diagonals method for smooth freehand circles/ellipses, proportion estimation by visual halving, and clean orthographic/isometric field sketches.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Standing beside a broken factory pump or inspecting a roof site with zero drawing board around, how does a sharp engineer capture a bracket or replacement shaft cleanly in three minutes? Freehand Technical Sketching! Far from sloppy scribbles, disciplined freehand sketching uses light "crating" boxes, visual proportions, wrist-locked arcs, and square-diagonal circle guides so freehand notes look nearly as crisp as instrument plates!',
    definitions: [
      { term: 'Freehand Technical Sketching', meaning: 'Instrument-free graphic communication drawn by eye and pencil ONLY, preserving accurate proportions, BS line hierarchy, and geometric clarity without rulers or compasses.' },
      { term: 'Ghosting (Air-Rehearsing Strokes)', meaning: 'Lightly hovering the pencil back and forth between start and end dots two or three times BEFORE touching paper to lock straight muscle-memory trajectories.' },
      { term: 'Proportional Visual Halving', meaning: 'Splitting bounding rectangles by eye first into halves, quarters, and thirds before filling features—far more accurate than guessing isolated millimetres!' },
      { term: 'Square-and-Diagonals Circle Method', meaning: 'Constructing crisp freehand circles cleanly inside a light square by marking its 4 midpoints AND 4 diagonal dots at ~7/10 (70.7%) of half-diagonal radius!' },
      { term: 'Site / Field Sketch', meaning: 'Clean rapid pictorial or orthographic sketch captured directly alongside measured vernier/tape dimensions right at a workshop bench or building site.' },
    ],
    formulas: [
      { label: 'Eight-Point Freehand Circle Grid Inside Square', expression: '• 4 Axis Midpoints (N, S, E, W) on square edges  +  4 Diagonal Points at ~0.707 × Half-Diagonal!\n(Quick Eye Trick: From corner inward along diagonal, go just UNDER 1/3 — exact gap = (1 - 0.707) ≈ 29.3%!)', notes: 'Connecting 8 smooth dots with four wrist-pivoted quarter arcs beats trying to draw a 360° circle in one stiff finger loop!' },
      { label: '3-Step Proportioned Sketching Workflow', expression: '1) Faint Crating & Halving (Lock overall W:H:D ratios first!)\n2) Block Internal Circles/Slots in Light Strokes (2H/light HB)\n3) Darken Final Crisp Outlines + Arrows + Field Dimensions!', notes: 'Keep your eyes glued on the TARGET destination dot while drawing—NOT on the moving pencil tip!' },
    ],
    sections: [
      {
        heading: 'Straight Lines, Parallel Strokes & Wrist-Pivot Arcs Without Rulers',
        paragraphs: [
          'The secret to arrow-straight freehand lines has NOTHING to do with slow shaky finger drawing! Place two faint dots at your endpoints, plant your wrist lightly, hover and "ghost" twice between dots, fix your EYES strictly on the destination dot, and glide your forearm swiftly in ONE confident faint stroke (pull left-to-right for horizontals, top-to-bottom for verticals—feel free to rotate your pad 45° for awkward angles!).',
          'For large circles or smooth fillets, turn your OWN hand into a living compass! Tuck your fingernail or middle knuckle onto the circle’s centre as a steady pivot, hold the pencil vertical like a compass leg, and spin the PAPER smoothly underneath your stationary hand—it produces startlingly round workshop circles in three seconds flat!',
        ],
      },
      {
        heading: 'Crating Proportions & Capturing Complete Field Sketches',
        paragraphs: [
          'Before sketching a stepped V-block or flanged valve, judge its overall Width-to-Height-to-Depth ratio (say 3 : 2 : 1) and box it in with feather-light crates! Visually mark midpoints and thirds along crate edges so holes sit centred cleanly rather than drifting sideways. Notice how an isometric 30° rhombus with 8 marked dots yields clean freehand isometric ellipses too!',
          'Make sure EVERY field sketch is workshop-complete: check proportions across adjacent views, keep line contrast clear (light crates vs bold finished lines!), add full extension lines, slim arrowheads, and measured vernier/tape numbers cleanly—so a machinist can walk straight to a lathe and turn the part without returning to measure the machine twice!',
        ],
      },
    ],
    typesList: [
      { name: 'Orthographic Workshop Sketch', description: 'Rapid 2D Front/Plan/End sketch on squared or plain pad for immediate lathe/mill work.', example: 'Replacement stepped shaft with vernier dimensions.' },
      { name: 'Isometric Field Pictorial', description: '30°-crated 3D sketch explaining assembly orientation to site crews.', example: 'Pipe bracket clearance sketch behind pump housing.' },
      { name: 'Concept Ideation Thumbnails', description: 'Small rapid multiple variants comparing mechanisms before formal CAD drafting.', example: 'Three hinge latch prototypes sketched side-by-side.' },
    ],
    characteristics: [
      'Drawn purely by hand—ZERO straightedges, set squares, or compasses permitted!',
      'Visual proportions (W:H:D ratios) stay faithful even without exact scale numbers.',
      'Light construction crates frame overall geometry before darkening outlines.',
      'Eyes focus on the end target dot rather than staring closely at the pencil lead.',
    ],
    advantages: [
      'Captures broken parts, repairs, and design brainstorms instantaneously anywhere.',
      'Develops strong visual spatial sense that accelerates formal CAD and board drafting.',
      'Permits effortless clear communication on noisy construction sites or factory floors.',
    ],
    disadvantages: [
      'Slow, tense finger-crawling produces squiggly, hairy lines instead of crisp strokes.',
      'Sketching features out-of-proportion (tiny holes inside giant thick walls) misleads readers.',
      'Omitting critical hidden dashed lines or overall dimensions forces second site trips.',
    ],
    table: {
      title: 'Freehand Stroke & Proportion Technique Guide',
      headers: ['Shape to Sketch', 'Key Physical Technique', 'Target Proportion Guide'],
      rows: [
        ['Long Straight Line', 'Ghost twice, watch TARGET dot, glide forearm', 'Left-to-right or top-down (~light pass first)'],
        ['Exact Circle (8-Point)', 'Box square, mark centre + 4 midpoints + 4 diagonal dots', 'Diagonal dots ~70% out from centre (~30% from corner)'],
        ['Isometric 3D Block', 'Build light 30° crate + halving grid lines first', 'Verify W : H : D ratio before adding slots/chamfers'],
        ['Large Arc / Fillet', 'Pivot pinky/knuckle on centre & rotate paper', 'Smooth wrist arc—darken in one bold sweep'],
      ],
    },
    diagram: {
      title: '8-Point Square-Diagonal Freehand Circle Grid',
      ascii:
        '        ┌─────●─────┐  ◀── 4 Midpoints (N, S, E, W) on Square Edges\n' +
        '        │  •  │  •  │  ◀── 4 Diagonal Dots (~30% inward from each corner!)\n' +
        '        ●─────┼─────●\n' +
        '        │  •  │  •  │\n' +
        '        └─────●─────┘',
      description: 'Marking 4 midpoints + 4 diagonal 70%-radius guide dots turns bumpy ovals into crisp freehand circles.',
    },
    workedExamples: [
      {
        problem: 'You need to sketch a 100 mm × 60 mm rectangular plate bearing a central Ø 40 mm hole purely freehand on blank A4 paper. Describe how proportional halving ensures accuracy without a ruler.',
        steps: [
          'Pick a convenient thumb/finger unit width (say 1 unit = 20 mm visually) so Length = 5 units and Height = 3 units (ratio 5:3).',
          'Lightly box the 5:3 rectangle and draw both corner-to-corner diagonals to nail the exact Centre O!',
          'Note hole diameter 40 mm is TWO-THIRDS of 60 mm height! Mark top/bottom edge gaps of ~1/6 height each to frame a light 40×40 mm inner square, plot 8 circle dots, and glide cleanly around!',
        ],
        answer: 'Box 5:3 outer ratio, cross diagonals for exact centre, and leave 1/6-height top/bottom gaps around the inner 40×40 circle box.',
      },
      {
        problem: 'Why do sketching guides advise "Look at the destination dot, NOT the pencil tip" when drawing freehand lines?',
        steps: [
          'Staring closely at the moving graphite tip makes your wrist over-correct every half-millimetre, creating wavy zigzags.',
          'Locking vision strictly on the target dot directs smooth natural forearm muscle motion straight onto the mark!',
        ],
        answer: 'Destination focus engages smooth forearm steering and eliminates wavy micro-corrections.',
      },
    ],
    keyPoints: [
      'Freehand Technical Sketching uses NO rulers or compasses yet demands clean proportions and BS line contrast.',
      'Ghost strokes lightly, fix eyes on the endpoint dot, and pull smooth confident passes.',
      'Use light Crating and Visual Halving (W:H:D) before drawing small slots and bosses.',
      'Plot circles cleanly inside squares using 4 midpoints + 4 diagonal dots (~70% out from centre).',
      'Always finish workshop sketches with full measured dimensions, extension lines, and slim arrowheads.',
    ],
    topicSummary:
      'Freehand Technical Sketching relies on visual crating proportions, destination-focused forearm strokes, and 8-point square-diagonal circle grids to capture accurate engineering ideas anywhere.',
    practiceQuestions: [
      { question: 'What exact tools are prohibited during a Freehand Technical Sketching exercise?', answer: 'Rulers, straightedges, set squares, and compasses (only pencil, eraser, and paper are used).', explanation: 'Tests hand control and spatial proportion.' },
      { question: 'Explain the "Square-and-Diagonals" method for sketching smooth freehand circles.', answer: 'Sketch a light square, mark its 4 side midpoints, draw both diagonals, mark 4 dots ~70% along each half-diagonal (~30% inward from corners), and join all 8 dots smoothly.', explanation: 'Eliminates flat or egg-shaped circles.' },
      { question: 'Why should you ALWAYS draw a light bounding crate BEFORE sketching internal holes or chamfers?', answer: 'Crating locks accurate global Width-Height-Depth ratios immediately so internal details don’t run off the edge or crowd together.', explanation: 'Errors caught in 2H crates fix effortlessly in seconds.' },
      { question: 'Why is rotating your sketch pad often helpful when drawing slanted freehand lines?', answer: 'It aligns awkward angles cleanly with your forearm’s most natural left-to-right or top-down sweep.', explanation: 'Wrist ergonomics stay smooth and consistent.' },
      { question: 'What fraction of a plate’s 60 mm height lies outside a central Ø 40 mm concentric circle on top and bottom combined?', answer: '20 mm total (= 1/3 height), leaving 10 mm (= 1/6 height) cleanly above and 10 mm below the hole.', explanation: 'Visual fraction checks nail hole sizing without rulers!' },
      { question: 'Should freehand sketches still show hidden dashed lines, centre lines, and neat arrowheads?', answer: 'Yes—BS line hierarchy and complete dimensions remain essential for readable engineering communication.', explanation: 'Freehand means instrument-free, not sloppy!' },
    ],
  },
  {
    id: 'sss-td-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'Third Term',
    order: 23,
    title: 'CAD Software Introduction',
    summary:
      'Computer-Aided Design & Drafting (CAD/CADD) fundamentals (AutoCAD, SolidWorks, FreeCAD, Fusion 360): 2D vector coordinates (Absolute, Relative, Polar), core Draw/Modify commands (LINE, CIRCLE, TRIM, OFFSET, FILLET, MIRROR, ARRAY), Layers & Object Snaps (OSNAP), Model Space 1:1 vs Paper Layout printing, and 2D vs 3D parametric modelling.',
    readMinutes: 16,
    notes: [],
    introduction:
      'For centuries, changing ONE wall dimension on a skyscraper blueprint meant scrubbing out ink across dozens of linen sheets by hand! Today, engineers draft at 100% EXACT full scale on infinite digital canvases using CAD (Computer-Aided Design) software—snapping perfectly onto midpoints and tangents down to 0.0001 mm, organizing dimensions and hatching on toggleable Layers, and spinning 3D parametric solids that compute mass and stress before cutting a single bar of steel!',
    definitions: [
      { term: 'CAD (Computer-Aided Design / Drafting)', meaning: 'Precision computer software (such as AutoCAD, SolidWorks, FreeCAD, Fusion) enabling creation, editing, dimensioning, and 3D simulation of engineering and architectural models.' },
      { term: 'Layers & Object Snaps (OSNAP)', meaning: 'Layers act like transparent stackable overlays separating Outlines, Hidden, Centre, Dimensions, and Hatching cleanly by colour/weight; OSNAP locks cursors magnetically onto exact Endpoints, Midpoints, Centres, and Tangents!' },
      { term: 'Coordinate Entry (Absolute, Relative, Polar)', meaning: 'Exact mathematical placement: Absolute (X,Y from global 0,0), Relative (@dX,dY from last point), and Polar (@Length<Angle from last point, e.g. @50<30)!' },
      { term: 'Core Modify Commands (OFFSET, TRIM, FILLET, MIRROR, ARRAY)', meaning: 'Digital equivalents of manual instruments: OFFSET copies parallel lines/circles at distance d; TRIM clips overhangs cleanly; FILLET blends corners with radius R; MIRROR/ARRAY duplicate symmetrical bolt circles instantly!' },
      { term: 'Model Space (1:1) vs Paper Space (Layout)', meaning: 'Golden CAD workflow: ALWAYS draw the actual machine/building at true 1:1 size in Model Space, then scale viewports cleanly onto A3/A4 Title Blocks inside Paper Layout for printing!' },
    ],
    formulas: [
      { label: 'AutoCAD Vector Coordinate Syntax', expression: '• Absolute (from Origin 0,0):    40,25   (exact X=40, Y=25)\n• Relative (from Last Point):   @60,0   (60 right, 0 up!)\n• Polar (Length & Angle):       @80<45  (80 mm long at 45°!)', notes: 'Wait: The "@" symbol ALWAYS tells CAD "measure from the LAST clicked point instead of origin (0,0)"!' },
      { label: '2D Drafting vs 3D Parametric Solid Modelling', expression: '2D CAD (AutoCAD) = Separate Flat Lines/Views  |  3D CAD (SolidWorks/FreeCAD) = Extruded/Revolved Parametric Solid → Auto-Generates Orthographic & Section Views!', notes: 'In 3D parametric CAD, changing one bolt diameter automatically updates the assembly AND all orthographic drawings simultaneously!' },
    ],
    sections: [
      {
        heading: 'Precision Coordinates, Object Snaps & Core CAD Modify Tools',
        paragraphs: [
          'Never eyeball clicks on screen in CAD—turning ON Object Snaps (OSNAP: Endpoint, Midpoint, Intersection, Centre, Tangent, Perpendicular) ensures lines meet mathematically down to zero gap so hatching ("HATCH") never leaks outside shapes! Couple OSNAP with ORTHO (F8 locks 0°/90°) or POLAR tracking (guides 30°/45°/60°) and exact coordinate typing like "@120<0" or "@45<60".',
          'Watch how CAD transforms slow manual board constructions into 2-second commands: instead of constructing 12 polygon divisions by hand, type POLYGON (sides=6), ARRAY (Polar 8 bolts around a Ø100 pitch circle!), OFFSET (parallel wall 225 mm inward!), FILLET (R15 corner rounding), TRIM (clip crossing excess), and MIRROR (flip symmetrical half across centreline!).',
        ],
      },
      {
        heading: 'Layers, Model Space (1:1) vs Layouts, and 3D CAD Advantages',
        paragraphs: [
          'A hallmark of disciplined CAD drafting is strict LAYER management: assign "01-Outlines" (white/black, 0.50 mm solid), "02-Center" (red, chain long-short), "03-Hidden" (cyan, dashed), "04-Hatch" (grey, 0.18 mm), and "05-Dims" (green). One mouse click can freeze or hide dimensions while exporting laser-cutting profiles cleanly!',
          'Even better, ALWAYS build buildings or pistons at true 1:1 size inside Model Space (a 12-metre bungalow is 12,000 mm long—never shrink manually in Model Space!), then place an A3 Title Block in Paper Space Layout and set a Viewport scale (1:50 or 1:100) so dimensions update cleanly! Upgrading to 3D Parametric CAD lets engineers EXTRUDE sketches, REVOLVE shafts, run interference/clash detection, and export directly to 3D printers or CNC machines (CAM)!',
        ],
      },
    ],
    typesList: [
      { name: '2D Drafting & Annotation (AutoCAD / QCAD)', description: 'High-speed vector layers, floor plans, schematic circuit layouts.', example: 'Architectural Floor Plans + electrical overlays on toggleable layers.' },
      { name: '3D Parametric CAD (SolidWorks / Inventor / FreeCAD)', description: 'Dimension-driven sketches extruded/revolved into solid assemblies.', example: 'Parametric gearbox updating all gears & orthographic sheets automatically.' },
      { name: 'BIM & CAM Integration', description: 'Building Information Modelling (Revit) & CNC toolpath generation.', example: 'Clash-checking plumbing pipes vs steel beams before construction.' },
    ],
    characteristics: [
      'Always draft at true 1:1 real-world size inside CAD Model Space.',
      'OSNAP (Endpoint/Midpoint/Centre/Tangent) prevents tiny microscopic leaks when hatching.',
      '"@" prefix switches coordinate entry from global (0,0) to relative from the last point.',
      'Separate Layers isolate outlines, hidden edges, centrelines, hatching, and text cleanly.',
    ],
    advantages: [
      'Instant error-free copying, mirroring, polar arrays, and non-destructive revision edits.',
      'Unlimited zoom precision, clean cloud sharing, and direct export to CNC / 3D printing.',
      '3D parametric models compute exact volume, mass, centre of gravity, and clash warnings automatically.',
    ],
    disadvantages: [
      'High upfront workstation/licensing costs and electric power/training dependency.',
      'Drafting carelessly without OSNAP or Layers creates messy overlapping lines ("dirty CAD")!',
      'Drawing scaled down in Model Space breaks automatic dimension text and reusable blocks.',
    ],
    table: {
      title: 'Manual Drafting vs Digital CAD Equivalents',
      headers: ['Manual Instrument / Step', 'CAD Command / Tool', 'Instant Advantage'],
      rows: [
        ['Tee-Square + 90° Set Square', 'ORTHO Mode (F8) / POLAR', 'Exact 0°/90°/30°/45° lock automatically'],
        ['Compass Arc / Fillet Blend', 'CIRCLE / FILLET (R) / TAN OSNAP', 'Zero compass wobble; exact R tangency in 1 click'],
        ['Dividers Copying Parallel Line', 'OFFSET (distance d)', 'Draws 225 mm walls or parallel rails instantly'],
        ['Eraser Cleaning Excess Arcs', 'TRIM / EXTEND', 'Clips crisp corners cleanly with zero paper smudges'],
        ['Pencil Grade Changes (2H/H/HB)', 'LAYERS + Lineweight Assignment', 'Controls colour, dash style, and print thickness cleanly'],
      ],
    },
    diagram: {
      title: 'CAD Coordinate Systems: Absolute vs Relative vs Polar',
      ascii:
        '  Start at (10,10) ──▶ Type "@50,0"   ──▶ Moves horizontally RIGHT 50 to (60,10)!\n' +
        '  Then from (60,10)──▶ Type "@40<90"  ──▶ Moves vertically UP 40 at 90° to (60,50)!\n' +
        '  Compare: Typing "50,0" (NO @!) jumps all the way back to Absolute (50,0) from Origin!',
      description: 'The "@" operator anchors coordinates to the last vertex; "<" enters polar length & angle.',
    },
    workedExamples: [
      {
        problem: 'Write the exact sequence of AutoCAD coordinates (starting from Absolute start point `20,20`) to draw a clean 80 mm wide × 50 mm tall rectangle using Relative Cartesian coordinates, finishing with `C` (Close).',
        steps: [
          'Start LINE command → First point: `20,20`',
          'Bottom edge right 80 mm: `@80,0` (now at 100,20)',
          'Right edge upward 50 mm: `@0,50` (now at 100,70)',
          'Top edge leftward 80 mm: `@-80,0` (now at 20,70)',
          'Type `C` (Close) to snap cleanly back to `20,20`!',
        ],
        answer: '`20,20` → `@80,0` → `@0,50` → `@-80,0` → `C`.',
      },
      {
        problem: 'You need 6 equally spaced Ø 10 mm bolt holes arranged cleanly around a circular Pitch Circle Diameter (PCD) of 80 mm. Which THREE CAD commands accomplish this in under 15 seconds?',
        steps: [
          '1) CIRCLE centre O, radius 40 (on Centreline layer) to mark the Ø80 PCD.',
          '2) CIRCLE snapped at Top Quadrant of PCD, radius 5 (Ø10 hole).',
          '3) ARRAY (Polar) around centre O, Items = 6, Fill = 360° → 6 exact holes placed automatically!',
        ],
        answer: 'CIRCLE (for PCD & first hole) + Polar ARRAY (6 items around centre O).',
      },
    ],
    keyPoints: [
      'CAD drafts at 100% true 1:1 size in Model Space; apply print scales strictly inside Paper Space Viewports.',
      'Enable Object Snaps (OSNAP) so lines join with zero gaps for clean hatching and measurements.',
      'Organize Outlines, Hidden, Centrelines, Dimensions, and Hatching on dedicated named Layers.',
      'Prefix `@` for Relative (`@dX,dY`) and Polar (`@Length<Angle`) vector coordinates.',
      'Use TRIM, OFFSET, FILLET, MIRROR, and Polar ARRAY to eliminate tedious repetitive drafting.',
    ],
    topicSummary:
      'CAD systems revolutionize engineering drawing through exact 1:1 Model Space coordinates, Object Snaps, toggleable Layers, fast Modify commands, and 3D parametric modelling.',
    practiceQuestions: [
      { question: 'What is the crucial difference between typing `50,30` vs `@50,30` during an AutoCAD LINE command?', answer: '`50,30` moves to Absolute coordinates from origin (0,0), whereas `@50,30` moves Relative +50 X and +30 Y from the previous clicked point.', explanation: '"@" always means relative to last point.' },
      { question: 'Which CAD tool ensures two line endpoints meet with ZERO microscopic gap so boundary hatching works cleanly?', answer: 'Object Snap (OSNAP—Endpoint, Midpoint, Intersection, etc.).', explanation: 'Eyeballing with a mouse almost always leaves tiny open leaks.' },
      { question: 'Which single command rapidly places 8 uniform bolt holes evenly around a circular flange?', answer: 'Polar ARRAY.', explanation: 'Eliminates manual 45° angular construction lines.' },
      { question: 'Why should an architect ALWAYS draw a 15-metre building at 15,000 mm in Model Space rather than scaling it down to 150 mm while drawing?', answer: 'Keeping Model Space 1:1 preserves exact real dimensions, reusable block sizes, and clean viewport scaling in Paper Space.', explanation: 'Apply 1:100 scale ONLY on the printed Layout viewport.' },
      { question: 'Name two advantages of 3D Parametric CAD (like SolidWorks) over flat 2D drafting.', answer: 'Automatic generation/updating of orthographic & sectional views when a dimension changes, plus automatic mass/volume/clash analysis.', explanation: 'Links 3D solid geometry straight to 2D shop prints.' },
      { question: 'What CAD command rounds an internal 90° bracket corner cleanly to radius R12 mm?', answer: 'FILLET (after setting Radius = 12).', explanation: 'Setting FILLET radius = 0 trims two non-parallel lines cleanly to a sharp corner!' },
    ],
  },
  {
    id: 'sss-td-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'Third Term',
    order: 24,
    title: 'Third Term WAEC TD Practical Prep',
    summary:
      'Complete WAEC/NECO Technical Drawing Paper I (Objectives), Paper II (Geometrical & Engineering/Building Drawing), and Paper III (Special Section: Machine Assembly vs Architectural Building Plans) master strategy, cross-syllabus formula sheet, and fatal-error elimination checklist.',
    readMinutes: 17,
    notes: [],
    introduction:
      'You have now mastered the full 3-year Senior Secondary Technical Drawing curriculum—from holding a Tee-square cleanly and constructing Focus-Directrix conics to reading exploded machine assemblies, architectural building sections, and 2-Point Perspectives! This final capstone brings together Paper I, Paper II, and Paper III strategies so you walk into the exam hall calm, systematic, and ready for an A1.',
    definitions: [
      { term: 'WAEC Paper I (Objective Multiple Choice)', meaning: '50 timed MCQs (~1 hr) testing line conventions, scales, conic eccentricity, 1st/3rd Angle symbols, building/electrical symbols, screw threads, and CAD basics.' },
      { term: 'WAEC Paper II (Plane & Solid Geometry)', meaning: 'Board-drafting practical (~2.5 hrs) covering tangency spanners/hooks, ellipses/cycloids, auxiliary True Shapes, interpenetration curves, surface developments, and isometric/oblique conversion.' },
      { term: 'WAEC Paper III (Building or Engineering Design)', meaning: 'Specialized practical (~2.75 hrs) letting candidates choose EITHER Building Drawing (Floor Plan + Section A–A + Elevations + Services) OR Mechanical Assembly Drawing (Mated Section + Parts List + Details).' },
      { term: 'Cross-Syllabus Projection Check', meaning: 'Universal rule linking every Paper II/III plate: verify Width, Height, and Depth agreement across ALL views before touching an HB darkening pencil!' },
      { term: 'Dimensioning Integrity Rule', meaning: 'Dimensions state TRUE size regardless of scale, keep ~8–10 mm clear of outlines, use slim 3:1 arrowheads, and read strictly upward from bottom or right edge.' },
    ],
    formulas: [
      { label: 'Essential Exam Formula Sheet (Memorize Cleanly!)', expression: '• Eccentricity e = FP / DP   (<1 Ellipse, =1 Parabola, >1 Hyperbola)\n• Scale: RF = Draw ÷ Real (same unit!)   |   LOS = RF × Max Reading\n• Cone Dev Angle θ = (r / L) × 360°   |   Isometric Proj Scale ≈ 0.816\n• Bolt Proportions: A/C = 2d, Head = 0.8d, Washer = 2.2d', notes: 'Wait: Verify EVERY number carefully—confusing cone radius r with diameter D doubles θ illegally!' },
      { label: 'Three Golden Choices in Paper II & III', expression: '1) Pick Paper III Track Early (Building Plans vs Mechanical Assembly — know YOUR strength!)\n2) Footprint-Check FIRST (Will Plan + Front + End clear the Title Block on A2/A3?)\n3) Darken Arcs BEFORE Lines; Hatch Solid Cut ONLY; Keep Shafts/Webs Unhatched!', notes: 'Never waste 20 minutes mid-exam switching Paper III tracks—commit beforehand after practising both!' },
    ],
    sections: [
      {
        heading: 'Mastering Paper I & Paper II: Speed + Geometric Proof',
        paragraphs: [
          'In Paper I (Objectives), 60% of easy points come from quick symbol recognition: spot 1st Angle vs 3rd Angle cone symbols, external vs internal 3/4 thread circles, 1-way vs 2-way electrical switches, eccentricity inequalities, and BS line names (Type A thick vs Type F dashed vs Type G chain)! Do NOT rush 3D projection MCQs—sketch a tiny 10 mm doodle right on your question margins to visualize left vs right!',
          'In Paper II (Geometry), always check whether a question asks for ONE full conic/locus or a combined tangency bracket + Surface Development! Leave ALL faint 2H construction proofs untouched—Thales division ticks, R+r vs R−r tangency rays, ellipse foci F₁/F₂, and auxiliary X₁Y₁ projectors earn vital method marks even if one final corner shifts 1 mm!',
        ],
      },
      {
        heading: 'Paper III Distinction Habits: Building vs Mechanical Assembly',
        paragraphs: [
          'If you pick Building Drawing: know Nigerian 225/150 mm block conventions cold! Watch door swings (swing inward toward bedroom corners, NEVER crash into sinks/switches!), place Concrete Strip Footing + Hardcore + Oversite Concrete + DPC cleanly under walls in Section A–A (and NEVER show underground footings on Exterior Elevations!), label rooms/windows cleanly, and use neat 1:100 or 1:50 scales.',
          'If you pick Mechanical Assembly: run your Diameter-Matching audit across all separated parts FIRST! Check where Bronze Bushes press into Cast Housings (opposite 45° hatching!), keep Shafts, Bolts, Nuts, Washers, Keys, and Lengthwise Webs strictly UNHATCHED, complete a crisp 5-column Parts List with non-crossing Balloons, and seal your Title Block cleanly in single-stroke Gothic lettering!',
        ],
      },
    ],
    typesList: [
      { name: 'Paper I Rapid Symbols & Rules', description: 'Line types, projection symbols, thread end views, building/electrical icons, CAD.', example: '50 timed MCQs in ~60 minutes.' },
      { name: 'Paper II Plane & Solid Geometry', description: 'Tangency blends, loci, scales, auxiliary true shapes, interpenetration & developments.', example: '2.5-hour board practical checking visible 2H method proofs.' },
      { name: 'Paper III Track Choice (Building / Eng.)', description: 'Either full Residential Plan + Section + Elevations OR Mated Mechanical Assembly + BOM.', example: 'Match your fastest practiced track before exam morning!' },
    ],
    characteristics: [
      'Both 1st and 3rd Angle projections keep Front↔Plan widths and Front↔End heights strictly locked.',
      'Visible 2H construction proofs MUST remain unerased across all geometrical constructions.',
      'In assemblies, mating bores/shafts align by matching nominal diameters; solid shafts stay unhatched.',
      'Dimensions read strictly from the bottom edge and right edge, never upside down.',
    ],
    advantages: [
      'Consolidates 24 distinct Technical Drawing chapters into one crystal-clear exam routine.',
      'Pre-choosing Building vs Mechanical track builds blazing speed and confidence in Paper III.',
      'Catching footprint and projection-angle traps early saves entire sheets from redrawing.',
    ],
    disadvantages: [
      'Arriving at the exam with unsharpened compass lead, missing 45°/30° set squares, or broken Tee-square.',
      'Ignoring whether 1st Angle or 3rd Angle was requested flips an entire Paper II/III plate!',
      'Running out of time to darken outlines and fill the Title Block leaves work looking unfinished.',
    ],
    table: {
      title: 'Full 3-Year Technical Drawing Exam Master Review',
      headers: ['Exam Topic Area', 'Must-Know Golden Rule', 'Classic Trap to Avoid'],
      rows: [
        ['Lines & Tangency', 'HB outlines, 2H construction; R+r (ext) / R−r (int); curves FIRST', 'Darkening straight tangents before arcs; erasing 2H proofs'],
        ['Loci & Scales', 'Eccentricity FP/DP; 12-pt conics; Plain/Diag scale "0" 1 block right', 'Putting "0" on extreme left end; fewer than 8–12 conic points'],
        ['Orthographic & Isometric', '1st: Plan below/Left on Right; Iso 4-Centre uses OBTUSE 120° corners', 'Measuring non-isometric slopes directly with protractor!'],
        ['Sections & Developments', '45° 2H hatch cut walls ONLY; Cone θ=(r/L)×360°; seam on shortest edge', 'Hatching hollow bores, bolts, shafts, or lengthwise ribs'],
        ['Building vs Assembly', '225/150 walls, DPC, hardcore; Opp. 45° hatch on mated brass/iron', 'Showing footings on exterior Elevations; mismatched diameters'],
      ],
    },
    diagram: {
      title: 'WAEC Exam Hall Bench Kit & Timing Check',
      ascii:
        '  KIT CHECK: Board + T-Square + 30/60° & 45° Set Squares + Bow Compass + Scale + 2H/H/HB + Tape\n' +
        '  TIME RULE: [0–10 min] Read + Footprint + Border  ──▶  [10–115 min] 2H Construct  ──▶  [Last 35 min] HB + Hatch + Title',
      description: 'Structured practical execution ensuring spotless sheets completed smoothly on time.',
    },
    workedExamples: [
      {
        problem: 'In a rapid Paper I drill, match ALL FOUR items cleanly: (1) Cone fan angle for r=15 mm, L=60 mm; (2) Diagonal scale for metres/dm/cm; (3) Internal tapped hole end view; (4) Architectural 225 mm wall at Scale 1:50.',
        steps: [
          '(1) Cone θ = (15 / 60) × 360° = 90°.',
          '(2) Diagonal scale uses 10 horizontal rows across a 10-subdivision block (via similar triangles).',
          '(3) Internal tapped hole draws a THICK inner circle + 3/4 THIN broken outer circle.',
          '(4) 225 mm ÷ 50 = 4.5 mm drawn thickness on paper.',
        ],
        answer: '(1) 90°; (2) 10 rows × 10 diagonals; (3) Thick inner + 3/4 thin outer; (4) 4.5 mm.',
      },
      {
        problem: 'During Paper II, you finish drawing a truncated cone development and realize your HB pencil smudged faintly across a blank corner. What safe cleanup saves your sheet cleanly?',
        steps: [
          'Dust away loose graphite first with a soft brush (never rub with a finger!).',
          'Use a clean soft white vinyl eraser stroked gently in ONE direction—laying a strip of scrap paper alongside edges you want protected!',
          'Verify all 2H construction lines and Title Block fields before standing up.',
        ],
        answer: 'Brush dust cleanly, erase gently in one direction beside a scrap shield paper, and verify Title Block.',
      },
    ],
    keyPoints: [
      'Pack board, Tee-square, 30°/60° & 45° set squares, sharp compass, 2H/H/HB pencils, soft brush, and masking tape.',
      'Check Units (mm), Scale, Projection Angle (1st vs 3rd), and View Footprint in the first 5 minutes.',
      'Leave ALL crisp 2H construction arcs visible—curves darkened FIRST in HB before straight tangents.',
      'Commit strictly to your stronger Paper III specialization (Building Drawing or Mechanical Assembly).',
      'Audit line hierarchy, unhatched bolts/webs/holes, dimension arrowheads, and Title Block completeness.',
    ],
    topicSummary:
      'Third Term WAEC/NECO Technical Drawing prep unifies precision geometry, multiview/pictorial conversion, building and mechanical conventions, and calm timed execution for top practical scores.',
    practiceQuestions: [
      { question: 'Give the exact thickness in millimetres on an A3 sheet drawn at Scale 1:50 for a 150 mm internal partition wall.', answer: '150 ÷ 50 = 3.0 mm.', explanation: 'Divide real millimetre size by the scale denominator.' },
      { question: 'Where do you find the True Slant Length of a truncated square pyramid if its base edges run 0°/90° in Plan?', answer: 'Rotate one Plan base-corner radius horizontally parallel to XY and project upward to the Apex in Front Elevation.', explanation: 'Base diagonals at 45° foreshorten unless rotated parallel to XY.' },
      { question: 'Name three mechanical parts that MUST remain unhatched when sliced lengthwise in a Paper III Assembly.', answer: 'Solid steel shafts/spindles, bolts/nuts/washers, and thin reinforcing ribs/webs.', explanation: 'Standard BS section convention.' },
      { question: 'Which single change turns a 1st Angle orthographic projection into Third Angle?', answer: 'Plan moves ABOVE Front Elevation, and Left/Right End views stay on the SAME side from which you look.', explanation: 'Update the Title Block cone symbol to match!' },
      { question: 'Before pouring concrete over a floor hardcore bed and walls, what damp barrier is specified in Section A–A?', answer: 'A Damp-Proof Course (DPC) / damp-proof membrane.', explanation: 'Protects masonry from rising soil moisture.' },
      { question: 'In CAD or manual drafting alike, why must every view line up strictly along projection rays or 45° mitres?', answer: 'Because misaligned Width, Height, or Depth turns 3D parts geometrically impossible to manufacture.', explanation: 'True multiview orthogonality guarantees 100% spatial consistency.' },
    ],
  },
];
