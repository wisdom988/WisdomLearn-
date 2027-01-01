import type { ExtraSubjectTopic } from '../../types';

export const TD_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-td-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'Second Term',
    order: 9,
    title: 'Orthographic Projection (1st & 3rd Angle)',
    summary:
      'Multiview orthographic projection principles using glass-box / four-quadrant planes (VP, HP, AVP), comparing First Angle (European/BS—object between observer & plane) vs Third Angle (American—plane between observer & object), projection symbols, and transferring depth cleanly with a 45° mitre line.',
    readMinutes: 17,
    notes: [],
    introduction:
      'How can a flat sheet of paper communicate the exact height, width, depth, and internal screw threads of a 3D car engine block with ZERO perspective distortion? The answer is ORTHOGRAPHIC PROJECTION—looking straight perpendicularly (90° rays) at a part from the Front, Top (Plan), and Side (End Elevation) and unfolding those flat views strictly onto standardized grid coordinates!',
    definitions: [
      { term: 'Orthographic Projection', meaning: 'Multiview 2D engineering drawing representing 3D objects accurately using parallel projection rays striking horizontal and vertical viewing planes at exact 90°.' },
      { term: 'First Angle Projection (BS / European)', meaning: 'Object sits inside Quadrant I BETWEEN the viewer and the projection plane: Front Elevation sits ABOVE Plan, and looking from LEFT projects onto the RIGHT side!' },
      { term: 'Third Angle Projection (American / ANSI)', meaning: 'Glass-box plane sits BETWEEN the viewer and the object inside Quadrant III: Plan sits ABOVE Front Elevation, and viewing from LEFT draws directly on the LEFT!' },
      { term: '45° Mitre Projection Line', meaning: 'Diagonal line drawn from the corner junction of Front/Plan/End sectors to bounce exact depth measurements cleanly from Plan into End Elevation without measuring twice!' },
      { term: 'Projection Symbol (Truncated Cone)', meaning: 'Mandatory two-view cone emblem inside the Title Block proving 1st Angle (big end facing small circle on left? Wait—big circle-face toward side shows end!) vs 3rd Angle cleanly.' },
    ],
    formulas: [
      { label: 'View Alignment Lock Rules', expression: 'Front Elevation & Plan: MUST share exact VERTICAL projection lines (Same WIDTH!)\nFront & End Elevation: MUST share exact HORIZONTAL projection lines (Same HEIGHT!)\nPlan & End Elevation: Depth transfers via 45° MITRE LINE!', notes: 'NEVER place Front, Plan, and End misaligned! Every corner must line up cleanly along 2H projection rays.' },
      { label: 'Quick Projection Rule Memory Hook', expression: '1st Angle ("Project THROUGH object"): Plan sits BELOW Front; Left End sits on RIGHT!\n3rd Angle ("Draw where you LOOK"): Plan sits ABOVE Front; Left End sits on LEFT!', notes: 'Always verify which side arrow F/X points to in exam diagrams before locking left/right End placement!' },
    ],
    sections: [
      {
        heading: 'First Angle vs Third Angle Projection Unpacked Clearly',
        paragraphs: [
          'Picture intersecting a Vertical Plane (VP) and Horizontal Plane (HP) into four quadrants. In FIRST ANGLE PROJECTION (traditional Nigerian/British Standard), the object floats inside Quadrant I right between your eyes and the walls! Looking straight at the Front projects onto the back VP; looking straight down from the Top pushes the Plan onto the floor HP underneath—which swings down 90°, placing PLAN DIRECTLY BELOW FRONT! Similarly, looking from the LEFT pushes the Left End view across onto the RIGHT wall!',
          'In THIRD ANGLE PROJECTION, imagine enclosing the part inside a transparent glass cube and tracing onto the glass right in front of your face! When the glass box unfolds open toward you, Top Plan sits directly ABOVE Front, Left End sits cleanly on the LEFT of Front, and Right End sits directly on the RIGHT of Front. Both systems draw identical individual views—ONLY their relative positions and hidden-line orientations flip!',
        ],
      },
      {
        heading: 'Constructing Clean Orthographic Views Using the 45° Mitre Line',
        paragraphs: [
          'Start every orthographic drawing by dividing your paper softly with perpendicular XY and X₁Y₁ axes leaving balanced ~20 mm gutters from the axes so dimensions fit neatly! Draw the view containing circles or curved profiles FIRST—for example, if the Front Elevation shows circular holes and fillets, draw Front first and drop faint vertical 2H rays straight down (for 1st Angle) or up (for 3rd Angle) to lock every Plan width effortlessly.',
          'Now rule a 45° diagonal line upward/downward from the axes cross-junction! Every horizontal depth edge on your Plan bounces cleanly off that 45° mitre line straight up/down into the End Elevation, automatically locking depth without touching a scale ruler twice! Finally, check every recessed slot or unseen bore and trace dashed H lines accurately.',
        ],
      },
    ],
    typesList: [
      { name: 'Front Elevation (F.E.)', description: 'Main face along primary viewing arrow showing Height × Width.', example: 'Drawn directly aligned with Plan and End.' },
      { name: 'Plan (Top View)', description: 'View looking vertically downward showing Width × Depth.', example: 'Shows circular bore plan or top chamfer slots.' },
      { name: 'End / Side Elevation (E.E.)', description: 'View looking from left or right showing Height × Depth.', example: 'Shows side ribs, step thickness, and slots.' },
    ],
    characteristics: [
      'Front Elevation and Plan MUST share identical overall Width aligned vertically.',
      'Front Elevation and End Elevation MUST share identical overall Height aligned horizontally.',
      'Hidden details invisible from a viewing direction use uniform thin dashed H lines.',
      'Every orthographic sheet MUST display the official truncated-cone Projection Symbol.',
    ],
    advantages: [
      'Preserves true 1:1 geometric lengths, hole diameters, and angles without perspective foreshortening.',
      'Eliminates guesswork on complex internal holes, keyways, and step depths.',
      'Transferring depths via 45° mitre line eliminates cumulative measuring mistakes.',
    ],
    disadvantages: [
      'Confusing 1st Angle and 3rd Angle positions flips Left/Right and Top/Bottom views upside down.',
      'Beginners struggle to visualize 3D depth immediately from three flat orthographic views.',
      'Omitting hidden dashed edges turns solid blocks ambiguous.',
    ],
    table: {
      title: 'First Angle vs Third Angle Projection Comparison',
      headers: ['Comparison Feature', 'First Angle Projection (BS)', 'Third Angle Projection (ANSI)'],
      rows: [
        ['Arrangement Order', 'Observer → Object → Plane', 'Observer → Plane → Object (Glass Box)'],
        ['Position of Plan (Top)', 'Directly BELOW Front Elevation', 'Directly ABOVE Front Elevation'],
        ['Position of Left Side View', 'Drawn on RIGHT of Front', 'Drawn on LEFT of Front'],
        ['Position of Right Side View', 'Drawn on LEFT of Front', 'Drawn on RIGHT of Front'],
        ['Symbol Arrangement', 'Cone side + smaller circle INSIDE on RIGHT (looking from left)', 'Small circle INSIDE on LEFT next to cone side on right'],
      ],
    },
    diagram: {
      title: 'View Grid Layout: 1st Angle vs 3rd Angle',
      ascii:
        '  FIRST ANGLE:                           THIRD ANGLE:\n' +
        '  [FRONT ELEVATION] │ [LEFT END VIEW]    [    PLAN     ]\n' +
        '  ──────────────────┼───────────         ──────────────┼───────────────\n' +
        '  [     PLAN      ] │  (45° Mitre)       [LEFT END VIEW] │ [FRONT ELEV.]',
      description: 'Side-by-side spatial layout of First and Third Angle projection quadrants.',
    },
    workedExamples: [
      {
        problem: 'A stepped cast-iron block measures 80 mm wide, 50 mm deep, and 60 mm high. Viewed along arrow F facing the 80 mm side, you must draw Front, Plan, and End Elevation from the RIGHT in FIRST ANGLE projection. Place every view cleanly around the axes.',
        steps: [
          'First Angle rules: Plan drops straight BELOW Front Elevation (80 × 50 mm).',
          'Viewing End from the RIGHT projects straight across onto the LEFT side of Front Elevation (50 × 60 mm)!',
          'Draw a 45° mitre line inside the bottom-left quadrant below the Left End / left of Plan to bounce the 50 mm Plan depth straight up into the End Elevation.',
        ],
        answer: 'Top-Right: Front (80×60); Bottom-Right: Plan (80×50); Top-Left: Right End View (50×60).',
      },
      {
        problem: 'Spot the fatal alignment flaw if a student’s Front Elevation draws a cylinder 44 mm tall, Plan sits aligned below, yet their End Elevation measures 46 mm tall.',
        steps: [
          'Front and End Elevations MUST share identical vertical heights projected horizontally across using the Tee-square.',
          'Any height mismatch (44 mm vs 46 mm) violates orthographic parallelism immediately.',
        ],
        answer: 'Unprojected height mismatch; ALWAYS project heights straight across from Front to End using the Tee-square.',
      },
    ],
    keyPoints: [
      'First Angle: Plan BELOW Front; Left End goes RIGHT; Right End goes LEFT.',
      'Third Angle: Plan ABOVE Front; Left End stays LEFT; Right End stays RIGHT.',
      'Project Width vertically (Front ↔ Plan), Height horizontally (Front ↔ End), and Depth via 45° mitre!',
      'Always include the truncated-cone Projection Symbol in your Title Block.',
      'Mark invisible concealed internal edges cleanly with uniform dashed lines.',
    ],
    topicSummary:
      'Orthographic projection converts 3D solids into true-length multiview drawings aligned strictly along First or Third Angle projection planes.',
    practiceQuestions: [
      { question: 'In First Angle projection, where is the Plan drawn relative to the Front Elevation?', answer: 'Directly BELOW the Front Elevation.', explanation: 'Top views project downward through the object onto the Horizontal Plane underneath.' },
      { question: 'In Third Angle projection, if you look at the RIGHT side of an object, where do you draw that End Elevation?', answer: 'Directly to the RIGHT of the Front Elevation.', explanation: 'Third Angle places each view on the same side from which you look.' },
      { question: 'Which two dimensions are identical between the Front Elevation and the Plan?', answer: 'Width (left-to-right horizontal span).', explanation: 'Vertical projection rays lock width cleanly between Front and Plan.' },
      { question: 'What is the geometric role of the 45° mitre line?', answer: 'To transfer Depth accurately between the Plan and the End Elevation without manual re-measuring.', explanation: 'Reflects horizontal depth rays vertically (or vice versa).' },
      { question: 'How are hidden internal holes or recessed grooves shown on an orthographic view?', answer: 'Using uniform short thin dashed lines.', explanation: 'Reveals internal slots clearly without cutting open the part.' },
      { question: 'Why is orthographic projection preferred over isometric drawing on workshop manufacturing blueprints?', answer: 'Every face lies parallel to the sheet, preserving true lengths and circular bores without 30° distortion.', explanation: 'Machinists read exact true dimensions directly off orthogonal views.' },
    ],
  },
  {
    id: 'sss-td-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'Second Term',
    order: 10,
    title: 'Isometric Drawing & Isometric Circles',
    summary:
      'Constructing 30° isometric 3D solids from orthographic views, true-length isometric drawing vs √(2/3) ≈ 0.816 isometric scale projection, plotting non-isometric slopes via offset boxing, and the Four-Centre Approximation Method for isometric circles and arcs.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Three flat orthographic rectangles are awesome for engineers, yet hard for clients or builders to picture quickly! Isometric Drawing tilts an object cleanly upward by 30° on both left and right axes so three faces appear simultaneously in one crisp, measurable 3D picture—turning plain squares into tilted diamonds and true circles into clean isometric ellipses via the magical Four-Centre Method!',
    definitions: [
      { term: 'Isometric Axes', meaning: 'Three axes radiating 120° apart from the lowest front corner: one strictly Vertical (90° height) and two receding left and right at exact 30° above horizontal.' },
      { term: 'Isometric Lines vs Non-Isometric Lines', meaning: 'Isometric lines run strictly parallel to the 30°/90° axes and are measured true length; Non-isometric lines (slopes/chamfers) slant off-axis and MUST be plotted by locating their endpoints inside a rectangular crate!' },
      { term: 'Isometric Scale vs Isometric Drawing', meaning: 'True Isometric Projection shrinks axis lengths by √(2/3) ≈ 0.816 (constructed with 45° true line vs 30° isometric line); everyday Isometric Drawing uses FULL 1:1 true lengths directly.' },
      { term: 'Four-Centre Isometric Circle', meaning: 'Clean compass construction drawing an isometric ellipse inside ANY isometric square (rhombus) of side D using only TWO radii centred at the obtuse corners and midpoint joins—no French curve needed!' },
      { term: 'Lowest Corner (Origin)', meaning: 'Designated reference point on an orthographic diagram marking which front-bottom edge faces straight toward the viewer at the base of the three isometric axes.' },
    ],
    formulas: [
      { label: 'Isometric Scale Ratio (When Explicitly Requested)', expression: 'Isometric Length = True Length × (cos 45° / cos 30°) = True Length × 0.8165', notes: 'Wait: Unless an exam explicitly asks for "ISOMETRIC PROJECTION using an isometric scale", draw Isometric Drawings directly with TRUE 1:1 lengths!' },
      { label: 'Four-Centre Ellipse Setup Inside Rhombus ABCD', expression: 'Join Obtuse Corners B & D straight to OPPOSITE side midpoints (M₁, M₂, M₃, M₄)\n• Big Arcs (R_big):  Centred at B & D across long gap\n• Small Arcs (R_small): Centred at internal crosses P & Q across tight ends!', notes: 'Wait: Works identically on ALL THREE faces (Top, Left 30°, and Right 30°)—and for corner fillets, you only need ONE centre!' },
    ],
    sections: [
      {
        heading: 'Boxing-In Solids, Non-Isometric Slopes, and Isometric Scale',
        paragraphs: [
          'Always enclose a complex stepped block inside a faint 2H rectangular "Isometric Crate" (Width × Depth × Height) built at 30° left, 30° right, and 90° vertical—NEVER guess free angles! To draw a diagonal chamfer or pitched roof edge (a non-isometric line!), NEVER measure the sloped angle directly with a protractor in 3D: measure X and Y along the isometric crate edges first, locate both endpoints, then connect them straight!',
          'Watch carefully if an exam specifies "Isometric Projection" rather than "Isometric Drawing": draw a horizontal ray, step off a 45° line (True Length ticks) and a 30° line above it; drop vertical ticks straight from the 45° line down onto the 30° line to capture exact 81.6% foreshortened isometric distances.',
        ],
      },
      {
        heading: 'Mastering the Four-Centre Method for Isometric Circles',
        paragraphs: [
          'A circle drawn on a tilted 30° face or flat top face NEVER looks round—it compresses into an ellipse! Rather than guessing 12 points with a French curve, enclose the diameter D inside a light 2H isometric rhombus ABCD using your 30° set square. Spot the TWO widest ("obtuse", 120°) corners—let’s call them B and D!',
          'From obtuse corner B, draw lines to the MIDPOINTS of the two opposite sides; from obtuse corner D, draw lines to the MIDPOINTS of its two opposite sides. Notice two things instantly: 1) Centred at B and D, swing wide arcs smoothly joining those opposite midpoints; 2) Where those four midpoint rays cross inside at P and Q, swing crisp tight arcs closing both ends cleanly! For holes or thick discs, slide those FOUR centres straight back along the cylinder depth axis by thickness T and re-strike the rear rim curves!',
        ],
      },
    ],
    typesList: [
      { name: '30°-30° Full-Size Isometric Drawing', description: 'Standard 3D pictorial drawn 1:1 along 30° left, 30° right, and vertical axes.', example: 'Machine blocks, V-blocks, wooden joints.' },
      { name: 'Crate Method for Slopes & Pyramids', description: 'Locates sloped roofs and hexagonal pyramids via rectangular X-Y coordinates.', example: 'Hexagonal prism built inside rectangular base box.' },
      { name: 'Four-Centre Isometric Arcs', description: 'Draws holes, cylinders, and rounded boss ends using pure compass arcs.', example: 'Pipe flanges and rounded shaft collars.' },
    ],
    characteristics: [
      'Receding ground edges ALWAYS tilt at exact 30° left and right above horizontal.',
      'Vertical edges remain strictly perpendicular (90°)—never tilted.',
      'Hidden dashed lines are normally OMITTED in isometric views unless essential to locate a feature.',
      'Always orient the specified "Lowest Point" at the front bottom intersection of the three axes.',
    ],
    advantages: [
      'Gives clients, builders, and exam markers instant 3D visualization in one single drawing.',
      'Every line parallel to the three axes stays directly measurable (unlike perspective!).',
      'Four-Centre ellipses look crisp, geometric, and seamless without wobbly French-curve kinks.',
    ],
    disadvantages: [
      'Slightly distorts long cubes visually so the rear corner can feel awkwardly tall ("isometric illusion").',
      'Using acute (60°) corners instead of obtuse (120°) corners in the Four-Centre method draws the ellipse backwards!',
      'Measuring angled non-isometric slopes directly with a protractor ruins 3D geometry.',
    ],
    table: {
      title: 'Isometric Construction Quick Reference',
      headers: ['Feature in Orthographic', 'Isometric Equivalent', 'Construction Rule'],
      rows: [
        ['Horizontal & Depth edges', '30° left & 30° right edges', 'Set square resting straight on Tee-square'],
        ['Vertical heights', 'Vertical 90° edges', 'True height (or ×0.816 if isometric scale)'],
        ['Sloped / Inclined edges', 'Non-isometric line', 'Locate start & end along 30°/90° crate edges, then join!'],
        ['Circular holes / Cylinders', 'Isometric Ellipse', 'Four-Centre method inside D×D rhombus (from 120° corners!)'],
      ],
    },
    diagram: {
      title: 'Isometric Axes & Four-Centre Obtuse-Corner Rule',
      ascii:
        '          Vertical (90°)                     D (120° Obtuse Corner)\n' +
        '               │                            /   \\  <-- Rays to opposite midpoints\n' +
        '               │                           A     C     mark intersections P & Q!\n' +
        '        30°  \\ │ /  30°                     \\   /\n' +
        '       ─────── ● ───────                     B (120° Obtuse Corner)',
      description: 'Isometric axes split 30°/90°/30°; Four-Centre ellipse rays always launch from the two 120° obtuse rhombus corners.',
    },
    workedExamples: [
      {
        problem: 'A circular boss has diameter D = 60 mm protruding 25 mm outward horizontally to the right face. Describe how to locate the front and rear arc centres cleanly using the Four-Centre method.',
        steps: [
          'Build a 60 × 60 mm vertical right-facing isometric rhombus (vertical height 60 mm, 30° right width 60 mm).',
          'Identify the two obtuse 120° corners (top-left and bottom-right on that tilted rhombus) and draw rays to the four opposite side midpoints.',
          'Draw the full front ellipse using those 4 centres (2 obtuse corners + 2 internal intersections).',
          'Project ONLY the centres visible on the back silhouette edge 25 mm backward along the 30°-left axis and strike the rear rounded rim with the SAME compass radii!',
        ],
        answer: 'Construct front 4-centre ellipse inside 60×60 mm rhombus, then shift visible outer centres back 25 mm along 30° left.',
      },
      {
        problem: 'Compute the Isometric Projection length of a 100 mm vertical column when explicitly asked to draw using an Isometric Scale.',
        steps: [
          'Isometric scale ratio = √(2/3) = cos 45° / cos 30° ≈ 0.8165.',
          'Isometric Length = 100 mm × 0.8165 = 81.65 mm (≈ 81.6 mm).',
        ],
        answer: '81.6 mm (compared to 100 mm in standard full-size Isometric Drawing).',
      },
    ],
    keyPoints: [
      'Isometric axes slant at 30° left, 30° right, and 90° vertical above horizontal.',
      'ALWAYS locate non-isometric slopes and curves by boxing inside a 2H isometric crate.',
      'In the Four-Centre method, draw rays strictly from the two OBTUSE (120°) rhombus corners.',
      'Slide arc centres parallel to the cylinder axis by depth T to draw thick cylindrical rims effortlessly.',
      'Use full 1:1 lengths for Isometric Drawing; apply 0.816 scale ONLY when "Isometric Projection" is requested.',
    ],
    topicSummary:
      'Isometric drawing builds crisp 3D engineering views along 30°/90°/30° axes using rectangular crating for slopes and the Four-Centre compass construction for isometric circles.',
    practiceQuestions: [
      { question: 'What angles do the three isometric axes make with a horizontal reference line?', answer: '30° left, 30° right, and 90° straight vertical (separated by 120° between each pair).', explanation: 'Easily drawn using ONLY the 30°/60° set square on a Tee-square.' },
      { question: 'In the Four-Centre isometric circle construction, from WHICH two corners of the isometric square are rays drawn to opposite midpoints?', answer: 'The two OBTUSE (120°) corners.', explanation: 'Rays from obtuse corners hit opposite midpoints symmetrically to yield accurate tangent arcs.' },
      { question: 'How must an inclined wedge surface (non-isometric line) be constructed on an isometric block?', answer: 'Measure its start and end X, Y, Z coordinates along the 30°/90° crate edges and join those points directly.', explanation: 'True 3D slant angles do NOT equal orthographic angles!' },
      { question: 'Distinguish Isometric Drawing from true Isometric Projection.', answer: 'Isometric Drawing uses full 1:1 true lengths; Isometric Projection foreshortens all axis dimensions by ~0.816 (√2/3).', explanation: 'Use 1:1 unless the question specifies an isometric scale.' },
      { question: 'Are hidden dashed lines normally shown on pictorial isometric views?', answer: 'No—omit hidden lines on isometric views unless specifically needed to clarify a hidden cut.', explanation: 'Excess dashed lines turn 3D pictorial drawings visually cluttered.' },
      { question: 'Why is the "Crate Method" essential when drawing an isometric hexagonal prism?', answer: 'Because hexagonal 120° sides become non-isometric in 3D, so enclosing the plan in a rectangle maps all 6 vertices cleanly.', explanation: 'Box vertices locate exact corners along 30° axes.' },
    ],
  },
  {
    id: 'sss-td-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'Second Term',
    order: 11,
    title: 'Oblique Projection (Cavalier/Cabinet)',
    summary:
      'Constructing Oblique 3D pictorial drawings with one face parallel to the picture plane (true circle front face!) and receding depth axes (30°, 45°, or 60°), contrasting Cavalier (1:1 depth) vs Cabinet (1/2 depth), and smart front-face selection to minimize circle distortion.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Imagine drawing a mechanical camshaft or gear assembly studded with six different circular holes—constructing six Four-Centre isometric ellipses would take forever! Oblique Projection offers a brilliant pictorial shortcut: lay the trickiest circular face FLAT parallel to the drawing sheet (so EVERY front circle is drawn cleanly with a single compass!), then project depth edges straight backward at 45°!',
    definitions: [
      { term: 'Oblique Projection', meaning: '3D pictorial method keeping the Front Face strictly parallel to the projection plane (true 1:1 widths, heights, and true circles!) while depth lines recede at an oblique angle (commonly 45°).' },
      { term: 'Cavalier Oblique Projection', meaning: 'Oblique drawing using FULL 1:1 depth along the receding 45° axis—fast to construct, though deep cubes can look unnaturally stretched backward.' },
      { term: 'Cabinet Oblique Projection', meaning: 'Realistic oblique drawing shrinking receding depth lengths to ONE-HALF (1/2) true depth along the 45° axis—named after furniture cabinetmakers because proportions look natural to the eye!' },
      { term: 'Receding Axis (Depth Angle)', meaning: 'Parallel slanted projection axis trailing backward/upward (most commonly 45°, occasionally 30° or 60°) carrying depth measurements.' },
      { term: 'Longer-Side / Complex-Face Rule', meaning: 'Golden selection principle placing circular arcs, curves, or irregular profiles on the Front Face and placing long straight depths along the shorter/receding axis.' },
    ],
    formulas: [
      { label: 'Cavalier vs Cabinet Depth Rule', expression: 'Cavalier Depth Drawn = 1.0 × True Depth   |   Cabinet Depth Drawn = 0.5 × True Depth\n(Front Height and Width ALWAYS stay 1.0 × True Size in BOTH!)', notes: 'Wait: Even in Cabinet oblique, circles on the FRONT face stay 100% full-size—ONLY the 45° receding depth halves!' },
      { label: '45° Centre-Shift Trick for Cylindrical Shafts', expression: '1) Draw Front circle (centre O₁) full radius R with compass.\n2) Step along 45° by depth d (or d/2) to mark rear centre O₂.\n3) Strike rear circular edge with SAME true compass radius R and join 45° tangents!', notes: 'Zero ellipse approximations needed when cylinders face straight front!' },
    ],
    sections: [
      {
        heading: 'Cavalier vs Cabinet Oblique: Avoiding the Stretched-Cube Illusion',
        paragraphs: [
          'Take a plain 60 × 60 × 60 mm wooden cube. If you draw a 60 × 60 mm flat front square and project its depth back 60 mm at 45° (Cavalier Projection), our human eye sees that diagonal 60 mm as much longer than a real cube should look—making a perfect cube appear like an elongated rectangular bar!',
          'To fix this distortion, Cabinetmakers halved the receding 45° depth to 30 mm (½ × 60 mm)—creating Cabinet Oblique Projection! Because foreshortening depth by 50% mimics natural visual perspective, cabinets, machine frames, and long beams look pleasingly realistic while still keeping the front face 100% measurable.',
        ],
      },
      {
        heading: 'Smart Face Orientation & Circles on Side/Top Faces',
        paragraphs: [
          'Golden rule of Oblique drafting: ALWAYS point the face with the MOST circles, curves, or complex slots straight toward the viewer! Why? Because every circle on the Front Face draws effortlessly with one compass sweep! Even a complex stepped gear flange facing front requires zero ellipses—simply shift each circle’s centre along 45° by its depth step and strike identical circular arcs!',
          'What if a minor circular hole or boss sits on the TOP or SIDE slanted face instead of the Front? Enclose that circle inside an oblique parallelogram (square in front, ½ depth along 45°), plot 8–12 coordinate offsets along the front edge and 45° depth (halving 45° coordinates in Cabinet!), and trace cleanly with a French curve.',
        ],
      },
    ],
    typesList: [
      { name: 'Cavalier Oblique (Full Depth)', description: '1:1 receding depth at 45° (or 30°/60°); zero depth math.', example: 'Quick rough sketches and shallow plates.' },
      { name: 'Cabinet Oblique (Half Depth)', description: '1/2 receding depth at 45°; balanced lifelike look.', example: 'Joinery furniture, cabinets, deep machine beds.' },
      { name: 'Stepped Front-Circle Solids', description: 'Coaxial discs, pipe collars, and flanged pulleys drawn directly with compass!', example: 'Stepped pulley shaft facing front.' },
    ],
    characteristics: [
      'Front elevation edges remain strictly horizontal (0°) and vertical (90°) at true 1:1 scale.',
      'Front circles are drawn as TRUE circles with a compass—never ellipses!',
      'Receding axis uses 45° (standard set square) carrying 1× depth (Cavalier) or ½× depth (Cabinet).',
      'Always orient irregular/circular faces toward the Front and longest straight depths receding.',
    ],
    advantages: [
      'Significantly faster than Isometric whenever an object contains front-facing circles or curved brackets.',
      'Cabinet ½-depth foreshortening yields very natural-looking furniture and mechanical illustrations.',
      'Requires only the 45° set square resting on the Tee-square for receding lines.',
    ],
    disadvantages: [
      'Cavalier full-depth looks awkwardly elongated on deep cubes or beams.',
      'Drawing a circle on the Top or Side oblique face is much more distorted than on the Front face.',
      'Less standardized than Orthographic for multi-face precision manufacturing.',
    ],
    table: {
      title: 'Isometric vs Cavalier vs Cabinet Pictorial Comparison',
      headers: ['Feature', 'Isometric Drawing', 'Cavalier Oblique', 'Cabinet Oblique'],
      rows: [
        ['Front Face Tilt', 'Tilted 30° left & right', 'Flat horizontal/vertical (0°/90°)', 'Flat horizontal/vertical (0°/90°)'],
        ['Receding Axis Angle', '30° on both sides', 'Usually 45° (or 30°/60°)', 'Usually 45°'],
        ['Depth Axis Length', 'Full 1:1 (or 0.816 proj.)', 'Full 1.0 × True Depth', 'Half 0.5 × True Depth!'],
        ['Circles on Front Face', 'Four-Centre Ellipse', 'TRUE CIRCLE (Compass!)', 'TRUE CIRCLE (Compass!)'],
      ],
    },
    diagram: {
      title: 'Cavalier (1:1) vs Cabinet (1/2 Depth) 40 mm Cube',
      ascii:
        '  CAVALIER (Depth = 40 mm):           CABINET (Depth = 20 mm):\n' +
        '       ┌────────┐                          ┌────────┐\n' +
        '      /        /│ 40 mm                   /        /│ 20 mm!\n' +
        '     ┌────────┐ │  (Looks stretched!)    ┌────────┐ │  (Looks true cube!)\n' +
        '     │ 40×40  │/                         │ 40×40  │/\n' +
        '     └────────┘                          └────────┘',
      description: 'Halving receding depth along 45° in Cabinet projection eliminates Cavalier elongation.',
    },
    workedExamples: [
      {
        problem: 'A cylindrical flange (Ø 50 mm, thickness 20 mm) carries a concentric shaft protruding forward (Ø 24 mm, length 44 mm). Sketch its key layout in Cabinet Oblique projection (45° receding to the right).',
        steps: [
          'Place the circular axis perpendicular to the paper so BOTH circles are true compass circles!',
          'Draw the Ø 24 mm shaft front circle at origin O₁ (radius 12 mm).',
          'Step BACKWARD along 45° up-right by Cabinet depth ½ × 44 = 22 mm to mark step O₂; draw Ø 24 rear arc AND full Ø 50 mm flange front circle (radius 25 mm) around O₂!',
          'Step BACKWARD another ½ × 20 = 10 mm along 45° to O₃ and draw the rear flange arc (radius 25 mm), joining 45° tangents cleanly!',
        ],
        answer: 'True front compass circles at centres spaced 22 mm and 10 mm along the 45° axis.',
      },
      {
        problem: 'Why should a rectangular L-bracket with two Ø 18 mm holes through its vertical plate be drawn with the L-profile facing front rather than sideways in Oblique?',
        steps: [
          'Facing the L-profile + holes straight front lets you draw all fillets and both Ø 18 mm holes with true compass circles and exact 90° edges.',
          'Receding thickness uses simple 45° parallel lines with zero distorted ellipses!',
        ],
        answer: 'Orienting curved/drilled faces forward eliminates slanted circle distortion and speeds layout vastly.',
      },
    ],
    keyPoints: [
      'Oblique Front Faces stay flat (0° horizontal, 90° vertical) at true 1:1 scale.',
      'Circles on the Front Face are drawn directly with a compass as true circles.',
      'Cavalier draws 100% receding depth; Cabinet halves receding depth (50%) for realistic proportions.',
      'Always orient the most circular or curved face toward the Front of an oblique view.',
      'Use 45° set square cleanly on the Tee-square for all receding parallel depth edges.',
    ],
    topicSummary:
      'Oblique projection pairs an undistorted true-shape Front Face with 45° receding depth edges—using full depth in Cavalier or half depth in lifelike Cabinet drawings.',
    practiceQuestions: [
      { question: 'What exact fraction of true depth is plotted along the receding axis in Cabinet Oblique projection?', answer: 'One-half (1/2 or 0.5) of true depth.', explanation: 'Compensates for eye perspective so cubes appear properly proportioned.' },
      { question: 'A machine block is 120 mm × 60 mm × 50 mm with a curved arch on its 120 × 60 face. Which face should sit parallel to the front picture plane in Oblique?', answer: 'The 120 × 60 mm arched face.', explanation: 'Keeps circular arches undistorted and pushes the flat 50 mm thickness onto the 45° axis.' },
      { question: 'Which single set square constructs the standard Oblique receding axis cleanly?', answer: 'The 45° set square (though 30° or 60° may be specified occasionally).', explanation: '45° offers balanced visibility of both Top and Side surfaces.' },
      { question: 'State one major advantage of Oblique projection over Isometric drawing for a circular pipe flange.', answer: 'Circles parallel to the Front Face are drawn quickly as true compass circles without Four-Centre ellipse steps.', explanation: 'Saves time and ensures exact circularity.' },
      { question: 'In Cavalier Oblique, how long is a 70 mm deep bar drawn along the 45° axis?', answer: 'Full 70 mm (1:1).', explanation: 'Cavalier uses full unshortened depth.' },
      { question: 'How must dimensions along the receding axis of a Cabinet drawing still be labelled on the finished print?', answer: 'Label the TRUE real-world dimension (e.g., "60 mm", NOT the drawn 30 mm)!', explanation: 'Dimensions always state true manufactured sizes regardless of pictorial foreshortening.' },
    ],
  },
  {
    id: 'sss-td-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'Second Term',
    order: 12,
    title: 'Auxiliary Views & True Shapes',
    summary:
      'Projecting First and Second Auxiliary Elevations/Plans off inclined X₁Y₁ ground lines to uncover True Shapes of oblique faces, True Lengths of skewed lines (rotation/trapezium method), and true dihedral angles between planes.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Look at a slanted roof truss, an inclined pipe flange, or a sliced hexagonal prism: in standard Front, Plan, and End views, that slanted circular hole shrinks into a confusing oval! Why? Because it tilts away from ALL standard projection walls! To machine or cut that slanted surface accurately, drafters erect an Auxiliary Viewing Plane strictly parallel to the slope—projecting perpendicular 90° rays straight out to reveal its razor-exact TRUE SHAPE!',
    definitions: [
      { term: 'Auxiliary View', meaning: 'Extra orthographic projection cast onto an auxiliary plane (X₁Y₁) positioned at an arbitrary angle (usually parallel or perpendicular to an inclined face) to show True Shape or True Length.' },
      { term: 'True Shape (of an Inclined Face)', meaning: 'Actual undistorted outline and angles of a slanted surface, seen ONLY when your line of sight strikes that surface at exact 90°.' },
      { term: 'Auxiliary Elevation vs Auxiliary Plan', meaning: 'Auxiliary Elevation projects off the PLAN (carrying Height dimensions from Front Elevation); Auxiliary Plan projects off the FRONT ELEVATION (carrying Depth dimensions from Plan!).' },
      { term: 'True Length (TL) of an Oblique Line', meaning: 'Actual 3D span of a line skewed to BOTH horizontal and vertical planes, found either via Auxiliary view or by rotating one end parallel to XY ("cone rotation").' },
      { term: 'Reference Datum Line (X₁Y₁)', meaning: 'Secondary axis drawn parallel to an inclined edge or viewing angle from which all transferred heights or depths are stepped cleanly onto perpendicular projectors.' },
    ],
    formulas: [
      { label: 'Two-Back-View Dimension Transfer Law', expression: '• Projecting off FRONT Elevation → Step DEPTHS measured from PLAN!\n• Projecting off PLAN → Step HEIGHTS measured from FRONT ELEVATION!', notes: 'Wait: ALWAYS measure perpendicular distances from the view TWO steps back (skip the immediate parent view)!' },
      { label: 'True Shape Projection Angle', expression: 'To get True Shape of Slope AB: Draw X₁Y₁ PARALLEL to edge view AB, then project 90° rays off AB!', notes: 'Projecting perpendicular to an edge view automatically strikes the flat face straight at 90°!' },
    ],
    sections: [
      {
        heading: 'Finding True Shapes of Cut Prisms, Cylinders & Inclined Plates',
        paragraphs: [
          'Suppose a square or hexagonal prism stands upright on HP, and a saw slices its top diagonally at 35°! Looking down in the Plan shows a distorted compressed cut; looking from the Front shows only a straight slanted line AB. How do you verify the exact shape of that saw cut (a true ellipse on a cut cylinder, or elongated hexagon on a cut prism)?',
          'Step 1: Draw a light 2H auxiliary ground line X₁Y₁ strictly PARALLEL to the cut edge AB (out in clear space above/beside the cut). Step 2: Project 90° rays straight out from EVERY corner or numbered generator tick along AB crossing X₁Y₁. Step 3: Set dividers on the PLAN to pick each point’s exact perpendicular depth away from a centreline or XY datum, and transfer those identical depths perpendicularly outward from X₁Y₁ along each matching ray! Connect the plotted corners to reveal the exact True Shape!',
        ],
      },
      {
        heading: 'Finding True Length & True Inclination of Skew Lines',
        paragraphs: [
          'A guy-wire bracing an aerial mast slants forward AND sideways, so neither its Front length nor its Plan length equals the true wire length! Drafters solve this two ultra-clean ways: 1) Auxiliary Method—draw X₁Y₁ parallel to Plan ab, project 90° rays from a and b, step off Front heights H_a and H_b above X₁Y₁ to read True Length A₁B₁ AND its exact angle θ to the ground!',
          '2) Rotation Method—stick your compass needle at Plan point a, swing Plan segment ab horizontally flat parallel to XY (call it b′), drop vertically up onto the Front height level of b—joining Front a′ to b₁′ gives the exact True Length in seconds right inside the existing views!',
        ],
      },
    ],
    typesList: [
      { name: 'Primary Auxiliary Elevation', description: 'Projects off Plan at angle θ; takes Heights from Front Elevation.', example: 'Rotated side view of a 3D hexagonal prism at 45°.' },
      { name: 'Primary Auxiliary Plan (True Shape)', description: 'Projects perpendicular off slanted Front edge; takes Depths from Plan.', example: 'True elliptical shape of a chamfered pipe end.' },
      { name: 'Rotation Method for True Length', description: 'Swings one view horizontal to align parallel to the other plane.', example: 'True slant edge length of a square pyramid.' },
    ],
    characteristics: [
      'Projectors between any parent view and its auxiliary view ALWAYS cross X₁Y₁ at 90°.',
      'True Shape requires the auxiliary plane X₁Y₁ to sit strictly PARALLEL to an edge view of the inclined face.',
      'Transferred distances ALWAYS come from TWO views back along the chain (skip one view!).',
      'Auxiliary views of cut cylinders produce true ellipses across curved cut edges.',
    ],
    advantages: [
      'Reveals exact flat patterns and true hole diameters on angled structural gussets.',
      'Eliminates slow 3D trigonometry when finding real bracing cable lengths and angles.',
      'Essential prerequisite for laying out accurate sheet-metal Surface Developments.',
    ],
    disadvantages: [
      'Stepping dimensions from the immediate parent view instead of TWO views back ruins geometry.',
      'Slanted construction projectors crowd nearby views if X₁Y₁ is squeezed too close.',
      'Plotting fewer than 8–12 generator rays on a sliced cone/cylinder makes the curved True Shape lumpy.',
    ],
    table: {
      title: 'Auxiliary View Dimension Transfer Rulebook',
      headers: ['What You Want', 'Which View You Project From', 'Where Distances Come From', 'Angle of X₁Y₁'],
      rows: [
        ['True Shape of cut cylinder face', 'Front Elevation (showing cut edge)', 'Perpendicular Depths from PLAN', 'Parallel to the slanted cut edge'],
        ['Auxiliary Elevation of angled block', 'PLAN (along given arrow angle)', 'Vertical Heights from FRONT ELEV.', 'Perpendicular to viewing arrow'],
        ['True Length of skewed pipe AB', 'PLAN segment ab (or Front a′b′)', 'Heights from Front (or Depths from Plan)', 'Parallel to Plan segment ab'],
      ],
    },
    diagram: {
      title: 'True Shape Projection Off Sliced Cylinder Edge',
      ascii:
        '          X₁ ───────────────────── Y₁ (Parallel to slanted cut AB!)\n' +
        '              /   /   /   /   /  ◀── 90° Projectors + Depths copied from PLAN!\n' +
        '             A ────── Cut ─── B  (Front Elevation cut edge)\n' +
        '             │                 │\n' +
        '            [Plan Circle below provides half-widths d₁, d₂...]',
      description: 'Projecting perpendicular from cut edge AB and transferring widths from the Plan yields the exact True Shape ellipse.',
    },
    workedExamples: [
      {
        problem: 'A cylinder of diameter 50 mm standing upright on HP is sliced cleanly at 45° across its top. Describe how to verify BOTH the minor axis and major axis of the resulting True Shape ellipse.',
        steps: [
          'Minor Axis (across width): Perpendicular to the cut edge in the Plan, the full diameter width stays unchanged = 50 mm.',
          'Major Axis (along cut slope AB): In Front Elevation, a 45° slice spans horizontal width 50 mm → cut length AB = 50 / cos 45° = 50 × 1.414 ≈ 70.7 mm.',
          'When projected perpendicular off AB with Plan widths transferred, you obtain a true ellipse of Major Axis 70.7 mm × Minor Axis 50.0 mm!',
        ],
        answer: 'True Shape is an ellipse with Major Axis ≈ 70.7 mm and Minor Axis = 50.0 mm.',
      },
      {
        problem: 'A guy wire runs from ground point A (height 0, plan origin) to pole top B, located 40 mm right and 30 mm forward in Plan, and 120 mm high in Front Elevation. Find its True Length cleanly.',
        steps: [
          'In Plan, horizontal distance ab = √(40² + 30²) = √(1600 + 900) = 50 mm.',
          'Rotate ab flat onto XY (50 mm horizontal) and project up to Front height 120 mm.',
          'By Pythagoras / Auxiliary triangle: True Length = √(50² + 120²) = √(2500 + 14400) = √16900 = 130 mm!',
        ],
        answer: 'Exact True Length = 130 mm.',
      },
    ],
    keyPoints: [
      'Projectors MUST strike the auxiliary ground line X₁Y₁ at exact 90°.',
      'To see True Shape of an inclined surface, set X₁Y₁ strictly PARALLEL to its edge view.',
      'Always measure depths/heights from TWO views back along the orthographic chain.',
      'Any oblique cylinder cut yields a True Shape ellipse whose minor axis equals cylinder diameter.',
      'Rotating a skew line horizontal in Plan reveals True Length directly in Front Elevation.',
    ],
    topicSummary:
      'Auxiliary projections and rotation constructions uncover exact True Shapes of slanted faces and True Lengths of skewed spatial lines cleanly.',
    practiceQuestions: [
      { question: 'If you project an Auxiliary Plan perpendicular off an inclined edge in the Front Elevation, which view provides the measurements stepped off X₁Y₁?', answer: 'The standard PLAN (two views back from the new Auxiliary view).', explanation: 'Front supplies height/edge angle; Plan supplies front-to-back depth.' },
      { question: 'Where must X₁Y₁ be positioned relative to a sloped surface’s edge view to reveal its True Shape?', answer: 'Strictly PARALLEL to that sloped edge view.', explanation: '90° rays from a parallel line hit the face straight perpendicularly.' },
      { question: 'What exact True Shape appears when a right circular cylinder is sliced across by a plane tilted at 30° to its base?', answer: 'A true ellipse (minor axis = cylinder diameter, major axis = D / cos 30°).', explanation: 'Circular cross-sections stretch along the slope direction.' },
      { question: 'Why is rotating a line parallel to XY useful when finding True Length?', answer: 'Any line parallel to a projection plane reveals its true full length directly in the adjacent view.', explanation: 'Eliminates foreshortening instantly without drawing a separate X₁Y₁.' },
      { question: 'What angle do auxiliary projection rays ALWAYS make with the X₁Y₁ reference line?', answer: '90° (strictly perpendicular).', explanation: 'All orthographic/auxiliary projection systems use perpendicular sight rays.' },
      { question: 'If an inclined triangle’s Plan area is smaller than its real metal plate size, why did it shrink?', answer: 'Tilted planes project foreshortened in standard top/front views until viewed orthogonally via an Auxiliary plane.', explanation: 'Only parallel faces display 100% true area.' },
    ],
  },
  {
    id: 'sss-td-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'Second Term',
    order: 13,
    title: 'Sectioning & Hatching Conventions',
    summary:
      'Cutting-plane slice representation exposing hidden internal details cleanly: full, half, offset/stepped, revolved, removed, and partial sections, strict 45° 2H hatching rules, materials hatching patterns, and standard "do-not-section" rules for shafts, ribs/webs, bolts, and ball bearings.',
    readMinutes: 16,
    notes: [],
    introduction:
      'When an engine cylinder head or gearbox housing hides dozens of internal oil passages, step bores, and keyways, plastering thirty overlapping hidden dashed lines across the Front Elevation creates an unreadable mess! Instead, engineers slice right through the object with an imaginary glass saw—removing the front half cleanly and shading ONLY the cut solid metal with crisp 45° hatching lines so every internal pocket jumps into focus!',
    definitions: [
      { term: 'Cutting Plane (Section Line A–A)', meaning: 'Chain thin line thickened strictly at both ends and bends, carrying bold arrows showing which half stays while you look straight inside the cut face.' },
      { term: 'Section Hatching (Cross-Hatching)', meaning: 'Uniformly spaced (~2–3 mm apart) continuous thin 2H lines drawn cleanly at 45° ONLY across solid material actually touched by the imaginary saw—NEVER across hollow holes or air gaps!' },
      { term: 'Full Section vs Half Section', meaning: 'Full Section cuts completely across the entire part; Half Section cuts ONE-QUARTER away along symmetric axes so half the view shows exterior shape and the other half reveals the inside!' },
      { term: 'Revolved & Removed Sections', meaning: 'Cross-section of an I-beam, crane hook, or spoke rotated 90° right in place (Revolved) or placed separately outside the main view (Removed) to expose thickness.' },
      { term: 'Unsectioned Features (Webs, Shafts, Bolts)', meaning: 'Standard BS convention FORBIDDING lengthwise hatching across solid shafts, bolts, nuts, rivets, keys, ball bearings, and thin reinforcing webs/ribs so parts never look weirdly thicker than they are!' },
    ],
    formulas: [
      { label: 'Two-Part Assembly Hatching Contrast Rule', expression: 'Part 1 = 45° Right-Up  ( ////// )    |    Adjacent Touching Part 2 = 45° Left-Up ( \\\\\\\\\\\\ )\n(Third part = tighter spacing or 30°/60°! NEVER run identical hatching across a seam!)', notes: 'Reversing 45° tilt immediately tells machinists where one bolted steel part ends and the next begins!' },
      { label: 'Section Integrity Check', expression: 'Saw Hits Solid Wall ──▶ HATCH AT 45°!   |   Saw Crosses Empty Bore/Space ──▶ LEAVE BLANK!\nVisible Edges BEHIND Cut Plane ──▶ DRAW SOLID HB! (Omit hidden lines unless crucial!)', notes: 'Remember: the back wall of a cut circular hole shows as a SOLID visible HB line inside the blank gap!' },
    ],
    sections: [
      {
        heading: 'Cutting Planes, Full vs Half Sections, and 45° Hatching Discipline',
        paragraphs: [
          'Always begin by drawing the Cutting Plane clearly across the parent view (e.g., Plan) using a chain line with thickened ends and arrows labelled "A — A" (pointing toward the back kept piece!). On the sectioned Elevation, ask yourself at every region: "Did the saw blade touch metal here?" Wherever solid metal was cut, shade evenly with light 2H lines angled 45° spaced ~2–3 mm apart (1.5 mm for thin walls, 3–4 mm for large blocks!).',
          'In a HALF SECTION (super common for symmetrical pulleys, pistons, and wheel hubs), cut away just the front-right (or front-bottom) quarter! Notice the boundary separating the un-sectioned outside half from the sectioned inside half is ALWAYS the thin chain CENTRELINE—never draw a thick solid cut border down the symmetry axis!',
        ],
      },
      {
        heading: 'Essential BS Exceptions: Ribs, Shafts, Bolts, and Assemblies',
        paragraphs: [
          'One famous exam trap tests whether you know what NEVER to section lengthwise! Even when a cutting plane runs straight along the axis of a solid steel bolt, nut, shaft, cotter pin, ball bearing, or spoke/web rib, leave those components UNHATCHED in full exterior view! Why? Because hatching a 6 mm reinforcing web along its length tricks readers into thinking the entire bracket is a massive solid wall!',
          'Watch two more smart rules: 1) Omit hidden dashed lines inside already-sectioned halves (since sectioning already exposed internal bores!); 2) If a cutting plane runs ACROSS (perpendicular to) a spoke or beam, hatch it normally—ONLY lengthwise slicing leaves shafts/webs unhatched!',
        ],
      },
    ],
    typesList: [
      { name: 'Full & Offset Sections', description: 'Cuts straight (or steps 90° to catch off-line holes!) across full width.', example: 'Section A–A stepped through bolt holes and central bore.' },
      { name: 'Half Section', description: 'Shows 50% exterior and 50% internal cut divided by a centreline.', example: 'Symmetrical flanged valve body or cast wheel.' },
      { name: 'Revolved / Removed / Local Break', description: 'Exposes local keyways or cross-sections cleanly with wavy freehand break lines.', example: 'Cross-section of crane hook arm.' },
    ],
    characteristics: [
      'Hatching lines sit cleanly at 45° (except where part boundary already slopes 45°, then shift to 30°/60°).',
      'Hollow air spaces and interior hole voids are NEVER hatched.',
      'Visible back edges behind the cut plane MUST appear as solid HB lines.',
      'Solid shafts, fasteners, bearings, and webs cut lengthwise remain UNHATCHED.',
    ],
    advantages: [
      'Eliminates tangled hidden dashed lines on complicated multi-bore housings.',
      'Reversing 45° hatch angles distinguishes mated assembly components effortlessly.',
      'Half-sectioning packs outside appearance AND internal structure into one single view.',
    ],
    disadvantages: [
      'Hatching across hollow bores or forgetting the back rim curve behind a cut hole loses instant marks.',
      'Drawing messy freehand uneven hatch spacing ruins neat presentation.',
      'Mistakenly hatching a lengthwise thin web makes a bracket look solid and heavy.',
    ],
    table: {
      title: 'Standard Section Types & Hatching Rules Summary',
      headers: ['Section Type', 'When Used', 'Key Drawing Rule'],
      rows: [
        ['Full Section', 'Non-symmetrical or intricate internal parts', 'Whole front half removed; cut edges hatched 45°'],
        ['Half Section', 'Symmetrical cylinders, pulleys, valves', 'Centreline divides outside half from hatched inside half'],
        ['Offset (Stepped) Section', 'Holes/slots NOT lying on one straight line', 'Cutting plane bends 90° (do NOT draw bend edge inside section!)'],
        ['Shafts, Bolts, Webs (Lengthwise)', 'Assemblies with solid fasteners & ribs', 'Leave UNHATCHED even if cutting plane passes through!'],
      ],
    },
    diagram: {
      title: 'Full Section Exposure of a Hollow Bush',
      ascii:
        '     UNSECTIONED (Ambiguous Dashes):       FULL SECTION A–A (Crystal Clear!):\n' +
        '     ┌───┬───────────┬───┐                 ┌───┬───────────┬───┐\n' +
        '     │   ┆   BORE    ┆   │                 │///│   BORE    │///│  ◀── 45° Hatch ONLY walls!\n' +
        '     │   ┆ (Hidden)  ┆   │                 │///│ (Empty!)  │///│      Leave bore BLANK!\n' +
        '     └───┴───────────┴───┘                 └───┴───────────┴───┘',
      description: 'Hatching highlights solid cut walls at 45° while leaving empty internal bores clean white with solid back edges.',
    },
    workedExamples: [
      {
        problem: 'In a Sectioned Assembly of a Pulley keyed onto a solid Steel Shaft held by a Hexagonal Nut, list which parts MUST be hatched at 45° and which stay unhatched when sliced straight down the shaft axis.',
        steps: [
          'Cast-iron Pulley hub/rim: hollow cut walls → HATCHED at 45° (e.g. //////).',
          'Solid Steel Shaft & Hexagonal Nut sliced lengthwise: solid fasteners/shafts → NEVER HATCHED (drawn cleanly outside!).',
          'Pulley reinforcing spoke/rib sliced lengthwise along axis → LEFT UNHATCHED by BS convention!',
        ],
        answer: 'Hatch ONLY the cut pulley walls; leave the solid shaft, nut, key, and lengthwise web unhatched.',
      },
      {
        problem: 'Why is an imaginary cutting plane allowed to step 90° (Offset Section) without drawing a vertical line in the final Section View where the step occurred?',
        steps: [
          'Because the 90° step is strictly an imaginary jump in the saw path to pick up multiple non-aligned holes in ONE single view.',
          'Drawing a phantom vertical crease in the section view would trick machinists into milling a fake step on a flat internal wall!',
        ],
        answer: 'Do NOT draw imaginary offset-bend edges inside the finished section view.',
      },
    ],
    keyPoints: [
      'Section hatching uses thin, crisp, evenly spaced (~2–3 mm) 45° lines across cut solid metal ONLY.',
      'Reverse 45° hatch direction on adjacent touching assembly components.',
      'NEVER hatch empty holes/bores, and ALWAYS draw solid visible back edges behind the cut.',
      'Leave solid shafts, bolts, nuts, keys, ball bearings, and lengthwise ribs/webs UNHATCHED.',
      'In a Half Section, the symmetry centreline—not a solid line—divides outer view from cut interior.',
    ],
    topicSummary:
      'Sectioning and 45° hatching conventions cleanly expose concealed internal bores, threads, and assemblies while keeping shafts, fasteners, and webs unobstructed.',
    practiceQuestions: [
      { question: 'At what angle and pencil grade should standard metallic section hatching be drawn?', answer: '45° to horizontal using a sharp, light 2H (or H) pencil spaced uniformly ~2–3 mm apart.', explanation: 'Keeps hatching light enough not to overpower dark HB cut outlines.' },
      { question: 'Name four engineering items that are NEVER hatched when cut lengthwise along their axis.', answer: 'Solid shafts, bolts/nuts, rivets/keys, and thin reinforcing ribs/webs (also ball bearings).', explanation: 'Prevents misreading solid fasteners or thin webs as massive walls.' },
      { question: 'How do you visually separate two adjoining brass and steel bushes in one sectional assembly?', answer: 'Tilt hatching 45° upward-right on one component and 45° upward-left (opposite!) on the adjacent component.', explanation: 'Contrast clearly marks physical seams between mated parts.' },
      { question: 'In a Half Section of a symmetrical wheel hub, what line type separates the un-sectioned half from the sectioned half?', answer: 'A thin chain centreline (axis of symmetry).', explanation: 'Because the separation lies purely along the imaginary cut centreline.' },
      { question: 'Should hidden dashed lines normally be included inside a sectioned view?', answer: 'No—omit hidden dashed details unless urgently needed, as sectioning itself replaces them cleanly.', explanation: 'Keeps the exposed cross-section uncluttered.' },
      { question: 'When should hatching angle shift away from 45° to 30° or 60°?', answer: 'Whenever main outlines of the part itself already slope at 45° (to prevent parallel blending).', explanation: 'Hatching must clearly cross boundary walls.' },
    ],
  },
  {
    id: 'sss-td-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'Second Term',
    order: 14,
    title: 'Interpenetration of Solids',
    summary:
      'Plotting exact 3D intersection curves where pipes, prisms, cylinders, and cones meet squarely or at oblique angles: generator-line intersection for cylindrical tee/angle joints, prism corner piercing points, and auxiliary cutting-plane techniques.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Welded exhaust manifolds, T-junction drainage pipes, pitched roof dormer vents, and sheet-metal hopper chutes ALL share one vital engineering challenge: where two 3D pipes or ducts crash into one another, the seam is rarely a flat straight line—it bends into a saddle-shaped 3D Curve of Intersection! Plotting that exact intersection curve lets fabricators cut templates that fit tightly with zero welding gaps!',
    definitions: [
      { term: 'Line / Curve of Interpenetration', meaning: 'The 3D seam path formed along the outer surfaces where one intersecting solid (branch) penetrates into another solid (main trunk).' },
      { term: 'Generator Lines (Elements)', meaning: 'Straight surface lines running lengthwise down a cylinder or cone wall (commonly 12 evenly spaced 30° rays in end view) used to locate discrete piercing points.' },
      { term: 'Equal-Diameter Tee Junction Rule', meaning: 'Classic geometric identity: when two cylinders of IDENTICAL diameter intersect squarely at 90°, their curved seam projects flat in Front Elevation as TWO straight 45° V-lines!' },
      { term: 'Branch Pipe vs Main Pipe', meaning: 'The intersecting side tube entering into the larger trunk cylinder/prism; when branch diameter is smaller than main trunk, the curve bows toward the trunk edge without reaching top-to-bottom.' },
      { term: 'Piercing Corners (Prism Meets Prism)', meaning: 'Sharp seam kinks formed wherever each flat edge of an entering prism punches through a flat wall of the main prism—joined by straight line segments!' },
    ],
    formulas: [
      { label: 'Two-Step Generator Intersection Tracker', expression: '1) Number 12 points (0–11) around the Branch end-view circle.\n2) Trace each generator across PLAN (hitting Main circle edge!) AND straight across FRONT Elevation!', notes: 'Where Generator k in Plan hits Main cylinder wall, drop/raise vertically to intersect Generator k in Front Elevation—plot all 12 points cleanly!' },
      { label: 'Key Symmetry Quick Check', expression: '• Equal Diameters (90° Tee):   V-shaped 45° straight lines in Front!\n• Smaller Branch (90° Tee):    Smooth U-curve bending toward branch centre!\n• Prism-to-Prism:               Straight-segmented zigzag linking piercing corners!', notes: 'Wait: NEVER draw curved seams between two flat-walled prisms—flat planes ALWAYS intersect along straight segments!' },
    ],
    sections: [
      {
        heading: 'Cylinder-to-Cylinder Tee & Inclined Pipe Joints',
        paragraphs: [
          'Suppose a horizontal branch cylinder (Ø 40 mm) joins a larger upright vertical main cylinder (Ø 60 mm) squarely at 90°. Start cleanly by drawing BOTH the Front Elevation and Plan, PLUS a tiny half-circle End Profile right on the end of the branch cylinder in Front AND Plan! Divide that Ø 40 mm semicircle into 6 equal 30° wedges (points 1, 2, 3, 4, 5, 6, 7).',
          'Project generators 1..7 horizontally across the Front branch tube—and simultaneously project their matching Plan widths horizontally along the Plan branch until each generator strikes the Ø 60 mm circular plan wall of the main upright trunk! At each exact strike point on the main Plan circle, shoot straight UPWARD into Front Elevation to intersect the matching generator line! Connect points 1–7 smoothly using a French curve to reveal the crisp saddle curve!',
        ],
      },
      {
        heading: 'Intersecting Prisms, Offset Pipes, and Cone-to-Cylinder Joints',
        paragraphs: [
          'When a square or hexagonal prism penetrates another prism, you do NOT need 12 generators—you ONLY track the branch’s CORNER edges AND the trunk’s vertical corners where faces turn! Notice a clever catch: if an edge of the vertical trunk passes INSIDE the cut of the branch, that corner creates a sharp turning "key point" inside the seam where the straight edge folds from front wall onto side wall!',
          'When two pipes meet OBLIQUELY (say at 60° instead of 90°) or OFFSET off-centre, the exact same Plan-hit → vertical-rise → Front-generator intersection works cleanly without changing a single law—making the entire curve unsymmetrical on front vs back!',
        ],
      },
    ],
    typesList: [
      { name: 'Right-Angle Tee Cylinders', description: 'Smaller branch into larger trunk produces symmetric curved saddle.', example: 'Ø 40 pipe welded into Ø 60 upright header.' },
      { name: 'Equal-Diameter Cylinders (90°)', description: 'Special case where curved saddle flattens into clean 45° V-lines!', example: 'Two Ø 50 mm pipes forming a neat mitre T.' },
      { name: 'Prism-into-Prism / Cone Joints', description: 'Corner-edge piercing gives straight zigzag seams; cone joints use horizontal slice circles!', example: 'Square duct entering hexagonal chimney.' },
    ],
    characteristics: [
      'Every curved cylinder seam requires plotting matched pairs from Plan/End into Front Elevation.',
      'Intersection between two flat-faced prisms consists STRICTLY of straight segments.',
      'Equal-diameter cylinders intersecting at 90° yield flat V-shaped 45° seams in Front Elevation.',
      'Turning points MUST be plotted whenever a trunk ridge strikes inside a branch profile.',
    ],
    advantages: [
      'Pinpoints exact metal cut boundaries before rolling or cutting costly steel plates.',
      'Identifies hidden vs visible seam arcs cleanly across both front and back faces.',
      'Feeds exact generator lengths straight into Surface Development templates.',
    ],
    disadvantages: [
      'Forgetting to orient the branch end semicircle consistently (vertical height in Front vs horizontal depth in Plan) flips the entire curve inside out!',
      'Connecting prism-to-prism seams with curved arcs instead of straight lines violates geometry.',
      'Ignoring offset trunk corners misses sharp kinks in off-centre joints.',
    ],
    table: {
      title: 'Interpenetration Seam Shapes by Solid Pair',
      headers: ['Main Trunk', 'Intersecting Branch', 'Angle & Size', 'Seam Shape in Front View'],
      rows: [
        ['Cylinder', 'Cylinder', '90°, Equal Diameters', 'Two crisp straight 45° V-lines'],
        ['Large Cylinder', 'Smaller Cylinder', '90°, Coplanar axes', 'Smooth symmetric U-shaped curve'],
        ['Cylinder', 'Cylinder (Offset)', '90° or Angled, Off-centre', 'Asymmetric front vs rear curves (show dashed rear!)'],
        ['Flat Prism', 'Flat Prism', 'Any angle', 'Straight-line polygonal segments connecting piercing points'],
      ],
    },
    diagram: {
      title: 'Plan-Strike → Front-Rise Generator Matching',
      ascii:
        '  FRONT:  ──(4)─────●──  ◀── Generator 4 meets Vertical Rise from Plan!\n' +
        '                    ▲\n' +
        '                    │ (Project straight UP where Plan Gen 4 hits Main Circle!)\n' +
        '  PLAN:   ──(4)─────•── Main Circle Wall',
      description: 'Every intersection dot comes from crossing the same numbered generator horizontally in Front with its vertical projection up from the Plan trunk wall.',
    },
    workedExamples: [
      {
        problem: 'Two vertical/horizontal steel pipes both have exact outer diameter 50 mm and join squarely at 90° with intersecting centrelines. Describe the Front Elevation appearance of their seam and verify why.',
        steps: [
          'Because both cylinders share radius R = 25 mm and meet at 90°, at height y above centreline (equal to Plan offset x), both pipes share the exact distance √(R² − y²) to the seam!',
          'That means the horizontal x-coordinate from centreline equals vertical y-coordinate above centreline at EVERY point: x = y → an exact 45° straight line on left and right meeting at the axis!',
        ],
        answer: 'Two straight 45° diagonal lines forming a clean symmetric "V" pointing down to the axis intersection.',
      },
      {
        problem: 'A square-section chute penetrates horizontally into a vertical square chimney rotated 45° (diamond plan). Why can you NOT simply connect the 4 corner dots of the chute straight together in Front Elevation?',
        steps: [
          'Because the front vertical corner ridge of the diamond chimney punches right through the top and bottom faces of the horizontal chute!',
          'You MUST locate those extra ridge-piercing points in Front Elevation before joining straight seam segments—otherwise your straight lines cut illegally across the solid corner!',
        ],
        answer: 'Must include extra intermediate piercing points where the chimney’s 45° vertical corner ridges strike the chute’s flat faces.',
      },
    ],
    keyPoints: [
      'Always orient branch end-view diameters consistently: vertical offsets in Front, depth offsets in Plan.',
      'Number generators 1..7 symmetrically across the semicircle to prevent mismatched intersections.',
      'Equal-diameter 90° cylinder tee seams appear cleanly as straight 45° V-lines.',
      'Flat-faced prisms ALWAYS intersect along straight segments connecting piercing corners & trunk ridges.',
      'Keep hidden rear-side intersection curves cleanly dashed if offset pipes do not overlap front/back.',
    ],
    topicSummary:
      'Interpenetration constructions track matched numbered generator lines across orthographic views to plot exact 3D curves and piercing corners where solids join.',
    practiceQuestions: [
      { question: 'What exact shape appears in Front Elevation when two equal-diameter cylinders join squarely at 90°?', answer: 'Two straight lines angled at 45° forming a clean V-shape.', explanation: 'Height equals horizontal depth identically along both equal-radius walls.' },
      { question: 'How many generator lines are typically projected around a half-circle end profile for smooth cylinder tee seams?', answer: '7 generators (dividing 180° cleanly into six 30° wedges).', explanation: 'Front and back mirror symmetrically unless pipes are offset.' },
      { question: 'Why must flat-faced intersecting prisms NEVER display curved seam lines?', answer: 'Because the intersection of two flat planes in 3D space is strictly a straight line.', explanation: 'Curves only arise when at least one intersecting surface is curved.' },
      { question: 'Where do you project vertically UPWARD from the Plan when plotting a cylinder tee curve?', answer: 'From the exact points where each numbered branch generator strikes the outer Plan circle of the main trunk.', explanation: 'Marks the true 3D entry point around the trunk curvature.' },
      { question: 'What extra points must be tracked carefully in Prism-to-Prism intersections besides branch corners?', answer: 'Any corner ridge of the MAIN prism falling inside the span of the branch profile.', explanation: 'Forms critical turning vertices on the seam.' },
      { question: 'What practical trade relies directly on interpenetration curves and templates?', answer: 'Sheet-metal fabrication, ductwork, boiler making, and exhaust pipe welding.', explanation: 'Cut patterns guarantee tight seamless welded joints.' },
    ],
  },
  {
    id: 'sss-td-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'Second Term',
    order: 15,
    title: 'Surface Developments (Sheet Metal)',
    summary:
      'Unfolding flat 2D sheet-metal patterns accurately for prisms, cylinders (Parallel-Line method), pyramids, and cones (Radial-Line method), plus irregular hoppers and transition pieces (Triangulation using true lengths), with weld/seam allowances.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Ever flattened a cardboard cereal box or cut apart a paper cone cup along one side and laid it flat on a table? What lies completely flat before you is its SURFACE DEVELOPMENT! Every grain silo funnel, air-conditioning duct, tin can, and roof exhaust hood in industry starts as a flat sheet of steel cut precisely from a Parallel-Line, Radial-Line, or Triangulation development—making sure the cut seam sits along the SHORTEST edge to save welding rod and metal!',
    definitions: [
      { term: 'Surface Development', meaning: 'Full unfolded flat 2D pattern showing EVERY face of a 3D hollow container in True Size and Shape so sheet metal can be cut, bent, or rolled into shape.' },
      { term: 'Parallel-Line Development', meaning: 'Pattern method used strictly for PRISMS and CYLINDERS whose sides stay parallel: unroll perimeter (sum of sides or πD) horizontally and drop true vertical heights down onto each numbered generator!' },
      { term: 'Radial-Line Development', meaning: 'Pattern method used for PYRAMIDS and CONES converging toward an Apex: swing an arc of True Slant Length L around apex O, stepping off base edges (or subtended cone sector angle θ = (r / L) × 360°)!' },
      { term: 'Triangulation Method', meaning: 'Universal development method breaking warped or awkward Transition Pieces (e.g., square-to-round pipe adaptors) into flat triangles measured entirely by TRUE LENGTHS!' },
      { term: 'Seam Placement Rule', meaning: 'Best practice placing the open cutting joint along the SHORTEST vertical or slant edge of a truncated solid to minimize welding/soldering cost and distortion.' },
    ],
    formulas: [
      { label: 'Cylinder Track & Cone Sector Angle Formulas', expression: '• Cylinder Unrolled Width = π × D    (divide into 12 equal strips cleanly)\n• Cone Development Sector Angle θ  =  (Base Radius r ÷ Slant Height L) × 360°', notes: 'Wait: Verify θ! A cone of r = 30 mm and slant L = 90 mm unrolls into an exact (30/90)×360° = 120° fan! Zero cumulative compass stepping errors!' },
      { label: 'Checking True Slant Length on Pyramids!', expression: 'NEVER use an angled Front slant edge unless that edge runs parallel to XY in the PLAN!\nAlways swing Plan corner-to-apex horizontal first to find TRUE Slant Length L!', notes: 'Classic exam mistake #1: swinging the foreshortened Front pyramid edge instead of its True Slant Length!' },
    ],
    sections: [
      {
        heading: 'Parallel-Line Development (Truncated Prisms & Cylinders)',
        paragraphs: [
          'Suppose an upright cylinder of diameter D = 42 mm is cut diagonally across the top at 30°. To unfold its flat steel wrapper: step 1 — choose the SHORTEST vertical edge (say point 0 on the left) as your seam so both outer ends of the flat sheet match identically and weld quickly! Draw a horizontal stretch-out line of exact length πD = (22/7)×42 = 132 mm, divided into 12 equal 11 mm generator stations numbered 0–1–2...11–0.',
          'Step 2 — simply project horizontal 2H guide rays straight rightward from the cut-top intersections 0..6 of the Front Elevation directly across onto matching numbered vertical columns in your stretch-out! Connect the smooth S-shaped sine curve with a French curve—that flat wrapper rolls up into a dead-accurate angled pipe!',
        ],
      },
      {
        heading: 'Radial-Line Development (Cones & Pyramids) & Triangulation',
        paragraphs: [
          'For a Right Circular Cone (base radius r, true slant height L from Front Elevation outline): compute θ = (r / L) × 360°, draw fan sector O–0–0 spanning θ with compass radius L, and split that fan arc cleanly into 12 sectors! Any oblique slice across the cone MUST first be projected horizontally straight out to the OUTER slant boundary of the Front Elevation before swinging its concentric cut radius onto the matching numbered radial rays inside your fan!',
          'For a Square Pyramid whose corners slant away from the viewing plane: NEVER grab the apparent Front edge directly! Rotate ONE base corner in Plan horizontally parallel to XY and project up to Apex to capture True Slant Length L first, swing arc radius L, and step true base chord widths cleanly around! For square-to-round hoppers (no single apex!), subdivide each quadrant into triangles and find EVERY leg’s true length via a quick right-angle True Length Diagram!',
        ],
      },
    ],
    typesList: [
      { name: 'Parallel-Line (Prisms / Cylinders)', description: 'Horizontal perimeter stretch-out + horizontal height rays.', example: 'Angled stove pipe elbow & hexagonal bin.' },
      { name: 'Radial-Line (Pyramids / Cones)', description: 'Circular fan around apex using True Slant Length L.', example: 'Truncated conical funnel & hexagonal spire.' },
      { name: 'Triangulation (Transition Hoods)', description: 'Chains flat true-length triangles across non-converging ends.', example: 'Square-to-round HVAC duct adaptor.' },
    ],
    characteristics: [
      'Unfolded seams are placed at the SHORTEST vertical or slant height whenever possible.',
      'Parallel-line developments preserve true base edge widths and πD circumference.',
      'Radial-line cone cut heights MUST transfer horizontally to the TRUE outer slant edge before swinging arcs.',
      'Fold bends on prisms are shown by light continuous lines (or dashed bend lines) inside the outline.',
    ],
    advantages: [
      'Eliminates wasted steel plates by computing exact flat blank sizes beforehand.',
      'Cone formula θ = (r/L)×360° prevents slight compass stepping drift across 12 chords.',
      'Handles complex industrial duct adaptors cleanly via Triangulation.',
    ],
    disadvantages: [
      'Swinging a foreshortened pyramid edge instead of True Slant Length makes the pattern fold up too flat!',
      'Using an interior cone ray height directly instead of swinging from the true outer slant edge warps truncated cone cuts.',
      'Forgetting whether True Shape lids (top/bottom caps) are included drops completion marks.',
    ],
    table: {
      title: 'Choosing the Exact Sheet-Metal Development Method',
      headers: ['3D Solid Geometry', 'Required Method', 'Key Geometric Length Used'],
      rows: [
        ['Cube, Prism, Cylinder (Parallel walls)', 'Parallel-Line', 'True edge perimeter or πD; heights parallel to axis'],
        ['Right Cone', 'Radial-Line', 'True slant edge L; sector angle θ = (r/L) × 360°'],
        ['Square / Hexagonal Pyramid', 'Radial-Line', 'True Slant Length L (found by rotating Plan corner horizontal!)'],
        ['Square-to-Round / Oblique Hopper', 'Triangulation', 'True Length Diagram combining Plan spans & Front heights'],
      ],
    },
    diagram: {
      title: 'Cone Fan Angle & Truncation Projection Rule',
      ascii:
        '      O (Apex)                       O (Development Apex)\n' +
        '     /│\\                           /   \\\n' +
        '    •─┼─\\  <-- Project Cut OUT     L  θ°  (θ = r/L × 360°)\n' +
        '   /  │  \\     to True Outer Edge /     \\\n' +
        '  ───r┴────    BEFORE swinging!   ╰───────╯ (12 equal chords)',
      description: 'Truncated cone heights must project horizontally to the outer Front generator before swinging onto numbered radial rays.',
    },
    workedExamples: [
      {
        problem: 'A right circular cone has base radius r = 25 mm and True Slant Height L = 100 mm. Calculate the exact included angle θ of its flat fan development.',
        steps: [
          'Sector arc length must match base circumference 2πr: θ / 360° = (2πr) / (2πL) = r / L.',
          'θ = (25 / 100) × 360° = 0.25 × 360° = 90.0°!',
          'Draw a crisp 90° right-angle fan of radius 100 mm and divide the 90° arc cleanly into 12 equal 7.5° steps (or bisect 90°→45°→22.5°, trisect 30°)!',
        ],
        answer: 'Exact development sector angle θ = 90° with radius L = 100 mm.',
      },
      {
        problem: 'A square pyramid of base side 40 mm stands upright with its Plan edges angled 45° (a diamond Plan!). Why does the outer visible slant edge in Front Elevation already equal the TRUE Slant Length—whereas if the base sat square 0°/90° it would NOT?',
        steps: [
          'When base sits diamond at 45°, two opposite diagonal base corners sit aligned strictly horizontally parallel to XY in the Plan!',
          'Any pyramid edge lying parallel to XY in Plan projects directly at 100% True Slant Length in Front Elevation!',
          'Conversely, when base sides sit 0°/90°, all four corners slant forward/backward 45° out of XY, foreshortening the Front slant edges until rotated!',
        ],
        answer: 'Edges parallel to XY in Plan display True Length directly in Front Elevation; slanted Plan edges foreshorten.',
      },
    ],
    keyPoints: [
      'Prisms & Cylinders unwrap via Parallel-Line development (circumference = πD).',
      'Pyramids & Cones unwrap via Radial-Line development using True Slant Length L.',
      'Cone fan angle obeys θ = (r / L) × 360° cleanly without arc-chord drift.',
      'Project truncated cone cuts horizontally onto the OUTER slant line before swinging development arcs.',
      'Always slice developments along the shortest edge and keep bend lines light inside.',
    ],
    topicSummary:
      'Surface Developments unfold 3D prisms, cylinders, pyramids, cones, and hoppers cleanly onto flat sheet metal using Parallel-Line, Radial-Line, and Triangulation methods.',
    practiceQuestions: [
      { question: 'Calculate the fan sector angle for developing a cone of base diameter 60 mm and slant height 90 mm.', answer: 'r = 30 mm; θ = (30 / 90) × 360° = 120°.', explanation: 'Always use RADIUS r (half diameter), not diameter D, inside r/L × 360°!' },
      { question: 'Which edge should normally be chosen as the open cutting seam when unfolding a truncated pipe?', answer: 'The SHORTEST vertical seam edge.', explanation: 'Minimizes material waste, welding length, and distortion.' },
      { question: 'Which development method transforms a square-to-round ventilation adaptor into a flat steel pattern?', answer: 'Triangulation.', explanation: 'Because sides neither stay parallel nor meet at a single apex.' },
      { question: 'Why can you NOT directly swing the Front slant edge of a 0°/90° square pyramid to draw its development?', answer: 'Because its corners slope forward/backward relative to the vertical plane, foreshortening the edge length.', explanation: 'Rotate one Plan radial edge parallel to XY first to measure True Slant Length.' },
      { question: 'If a cylinder of diameter 35 mm is unrolled via Parallel-Line development, what is the exact width of its stretch-out rectangle (π = 22/7)?', answer: 'π × 35 = (22/7) × 35 = 110 mm.', explanation: 'Rectangle width equals base circumference.' },
      { question: 'Before swinging cut-edge points on a truncated cone development, where must those heights be projected horizontally in Front Elevation?', answer: 'Straight outward to the TRUE OUTER SLANT GENERATOR line.', explanation: 'Interior rays are foreshortened toward the viewer.' },
    ],
  },
  {
    id: 'sss-td-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-td',
    term: 'Second Term',
    order: 16,
    title: 'Second Term Engineering Drawing Exam',
    summary:
      'Timed Second Term synthesis combining Orthographic conversion, 3D Isometric/Cabinet translation, Half/Full Sectioning with unhatched shafts, Auxiliary True Shapes, and Interpenetration/Development checks in realistic WAEC Paper 2/3 exam drills.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Welcome to your Second Term Engineering Drawing Simulation! In WAEC and NECO Paper II & III exams, spatial questions rarely test isolated definitions—they hand you a pictorial cast-iron bracket and ask for a Sectioned First-Angle Front Elevation, Plan, and Auxiliary True Shape, OR give three flat views and require a full Isometric conversion with Four-Centre holes! Let us sharpen your reading speed, projection checks, and time discipline.',
    definitions: [
      { term: 'Orthographic-to-Pictorial Conversion', meaning: 'Translating two or three flat 2D views (Front, Plan, End) mentally into a solid 3D Isometric or Cabinet Oblique block starting from its specified Lowest Point.' },
      { term: 'Pictorial-to-Orthographic + Sectioning', meaning: 'Reading a 3D bracket to draw full aligned multiviews while slicing cleanly across a specified Section Plane A–A with uniform 45° 2H hatching.' },
      { term: 'Lowest Point Anchor', meaning: 'Boldly labelled corner X or Y on a given 3D diagram telling you which exact edge must sit at the front-bottom origin of your Isometric axes.' },
      { term: 'Paper Timing Budget (WAEC Practical)', meaning: 'Smart allocation: 5 min reading arrow/lowest-point/unit rules → 10 min border & 2H layout → 65% main construction → 20% HB darkening, hatching, arrowheads & title block check.' },
      { term: 'Cross-View Dimension Verification', meaning: 'Confirming Width (Front = Plan), Height (Front = End), and Depth (Plan = End via 45° mitre) agree down to 0.5 mm before darkening.' },
    ],
    formulas: [
      { label: 'Pre-Exam Quick Decision Matrix', expression: '• Pictorial with Front Circles? → Check if OBLIQUE (compass!) or ISOMETRIC (4-Centre!)\n• Section A–A Requested? → Draw Section Line + Arrows on Plan; HATCH SOLID CUT ONLY at 45°!\n• "Draw True Shape of Cut"? → Set X₁Y₁ PARALLEL to cut edge + pull Depths from PLAN!', notes: 'Always read whether 1ST ANGLE or 3RD ANGLE is stated BEFORE sketching any boxes!' },
      { label: 'Hidden Detail & Hatching Final Check', expression: 'Non-Sectioned View ──▶ Keep ALL hidden bores DASHED!\nSectioned View     ──▶ OMIT dashed edges inside cut; keep visible back hole walls SOLID HB!', notes: 'Double-check that NO lengthwise bolt, shaft, or thin web got accidentally hatched!' },
    ],
    sections: [
      {
        heading: 'Translating Pictorial Castings Into Sectioned Orthographic Views',
        paragraphs: [
          'Always scan the given 3D casting for three things before touching your compass: 1) Total Length, Total Depth, Total Height so you know your exact paper footprint; 2) Which direction Arrow F points (Front Elevation) and whether First or Third Angle is requested; 3) Where Cutting Plane A–A passes!',
          'Watch the golden WAEC casting trap: suppose a central boss sits inside a recessed base pocket flanked by two triangular stiffening webs/ribs, and Cutting Plane A–A slices straight down the middle lengthwise! Hatch the cast base wall and round boss collar cleanly at 45°—yet leave the central bore BLANK (drawing its solid back rim curve!) and leave the lengthwise triangular stiffening webs UNHATCHED!',
        ],
      },
      {
        heading: 'Converting Flat Orthographic Blueprints Into Crisp 3D Isometric',
        paragraphs: [
          'Reading 2D blueprints backward into 3D takes systematic pairing: trace EVERY rectangle or circle on Front Elevation across into Plan to see whether it sticks OUT as a cylindrical boss, drops IN as a blind slot, or slopes back diagonally as a chamfered rib!',
          'Build your light 2H rectangular isometric crate FIRST at the stated "Lowest Corner X", carve away recessed notches top-down, build Four-Centre isometric ellipses strictly inside D×D rhombuses along the 120° obtuse corners, and ONLY THEN darken visible front outlines in HB—omitting hidden dashed lines cleanly!',
        ],
      },
    ],
    typesList: [
      { name: 'Angle Verification Sweep', description: 'Verify 1st vs 3rd Angle placement + projection symbol BEFORE drawing.', example: '1st Angle: Plan below Front; Right End on Left.' },
      { name: 'Boss + Bore + Web Casting Check', description: 'Distinguish protruding collars, hollow holes, and unhatched ribs quickly.', example: 'Half-section symmetrical pulley bearing housing.' },
      { name: 'Auxiliary / Development Integration', description: 'Combine Front cut view with X₁Y₁ True Shape or Parallel-Line cut wrap.', example: 'Truncated hexagonal chimney pattern + true lid.' },
    ],
    characteristics: [
      'Front, Plan, and End dimensions stay locked by 2H rays and 45° mitre line.',
      'Sectioned views draw back bore arcs solid HB and omit redundant internal dashes.',
      'Isometric Four-Centre ellipses ALWAYS launch rays from the two 120° obtuse corners.',
      'Developments of truncated pipes place the cut seam along the shortest side edge.',
    ],
    advantages: [
      'Timed exam integration blends multiview geometry, 3D visualization, and sectioning effortlessly.',
      'Prevents costly mistakes such as drawing Third Angle layouts when First Angle was asked.',
      'Builds smooth exam pace finishing full plates comfortably with time to audit.',
    ],
    disadvantages: [
      'Rushing straight into HB outlines without crating causes views to collide into the Title Block.',
      'Confusing protruding bosses vs hollowed pockets flips 3D steps upside down.',
      'Omitting section arrows or title block projection symbol costs easy standardized marks.',
    ],
    table: {
      title: 'Second Term Exam Failure-Proof Diagnostics',
      headers: ['Question Prompt', 'Required Action', 'Biggest Exam Trap to Dodge'],
      rows: [
        ['"Draw in First Angle Projection"', 'Plan BELOW Front; Right View LEFT of Front', 'Do NOT draw Third Angle glass-box positions!'],
        ['"Sectional Front Elevation on A–A"', 'Hatch cut walls 45°; leave bores blank & ribs unhatched', 'Do NOT hatch across hollow holes or lengthwise webs!'],
        ['"Isometric view, X lowest"', 'Build 30°/90°/30° crate starting at corner X', 'Do NOT measure non-isometric slopes by protractor!'],
        ['"True Shape of the inclined cut"', 'Set X₁Y₁ parallel to cut; copy Plan widths', 'Do NOT copy Front heights—copy Plan depths!'],
      ],
    },
    diagram: {
      title: 'Exam Plate Reading → Crate → Output Loop',
      ascii:
        '  [Read Arrow F + Projection + Section A–A]  ──▶  [Check Footprint on A3 Sheet]\n' +
        '                     │                                        │\n' +
        '                     ▼                                        ▼\n' +
        '  [Draw 2H Views / Mitre / 4-Centre / Hatch]  ──▶  [HB Curves First -> Lines -> Title Block]',
      description: 'Structured timed engineering exam workflow avoiding layout collisions and projection flips.',
    },
    workedExamples: [
      {
        problem: 'On an A3 paper (420 × 297 mm, 10 mm border = 400 × 277 mm workspace), you must draw First Angle Front (110×70), Plan (110×60), and End View (60×70) with 25 mm gaps between axes and views. Verify if everything fits neatly clear of a 150×45 mm Title Block bottom-right.',
        steps: [
          'Total Horizontal Span = End Width (60) + Gap (25) + Front Width (110) = 195 mm easily inside 400 mm width!',
          'Total Vertical Span = Front Height (70) + Gap (25) + Plan Depth (60) = 155 mm easily above 277 mm height!',
          'Since Front & Plan sit slightly left-of-centre (~x = 60 to 255 mm) and Title Block sits far bottom-right (x = 260 to 410 mm), ZERO overlap occurs!',
        ],
        answer: 'Total block uses 195 × 155 mm; shifting X₁Y₁ left of x = 250 mm leaves the Title Block 100% clear.',
      },
      {
        problem: 'Spot TWO projection mistakes in a student’s Half-Sectioned Third Angle drawing of a flanged sleeve: (a) Plan sits below Front Elevation; (b) Both left and right halves of the Front Elevation are hatched 45°.',
        steps: [
          'Fix (a): In Third Angle projection, Plan MUST sit directly ABOVE Front Elevation!',
          'Fix (b): In a Half Section, ONLY ONE side of the centreline is sectioned and hatched; the opposite side stays an exterior unhatched view!',
        ],
        answer: '(a) Move Plan ABOVE Front for Third Angle; (b) Hatch ONLY one half across the symmetry centreline.',
      },
    ],
    keyPoints: [
      'Verify First Angle vs Third Angle layout and view footprint BEFORE drawing axes.',
      'Project Width (Front↔Plan), Height (Front↔End), and Depth (Plan↔End via 45° mitre).',
      'Leave hollow holes unhatched, draw visible back edges HB, and never hatch lengthwise webs or shafts.',
      'Always orient complex circles flat in Oblique or build Four-Centre rhombuses in Isometric.',
      'Use Parallel-Line for prisms/cylinders, Radial-Line for pyramids/cones, and X₁Y₁ parallel to cuts for True Shapes.',
    ],
    topicSummary:
      'Second Term Engineering Drawing integration sharpens multiview orthographic alignment, 3D Isometric/Cabinet conversion, clean BS sectioning, auxiliary True Shapes, and timed exam execution.',
    practiceQuestions: [
      { question: 'What is the very first calculation to make before placing axes on an A3 orthographic exam sheet?', answer: 'Sum Total Width + Gap + End Width and Total Height + Gap + Plan Depth to confirm everything fits clear of the bottom-right Title Block.', explanation: 'Prevents half-finished drawings crashing right across title boxes.' },
      { question: 'In First Angle projection, where must the Left End Elevation be positioned relative to Front Elevation?', answer: 'To the RIGHT of the Front Elevation.', explanation: 'Observer looks from left, projecting through the part onto the right wall.' },
      { question: 'If a stepped casting contains a thin vertical triangular web supporting a round boss, how is that web treated when cut lengthwise down its symmetry plane?', answer: 'Left UNHATCHED in solid outline by BS sectioning convention.', explanation: 'Distinguishes thin stiffeners from solid thick bulkheads.' },
      { question: 'How do you transfer depth cleanly from Plan into End Elevation without setting dividers 10 times?', answer: 'Project horizontally to a 45° mitre line and shoot vertically straight into the End view.', explanation: 'Maintains exact 1:1 depth consistency automatically.' },
      { question: 'Which face MUST face directly forward when sketching a multi-holed curved bracket in Cabinet Oblique?', answer: 'The curved/holed face (parallel to the sheet so compass circles stay true!).', explanation: 'Minimizes distortion and construction steps.' },
      { question: 'Where do rays start in the Four-Centre isometric circle construction?', answer: 'At the two OBTUSE (120°) corners of the bounding isometric rhombus.', explanation: 'Produces symmetrical long and short tangent arcs.' },
    ],
  },
];
