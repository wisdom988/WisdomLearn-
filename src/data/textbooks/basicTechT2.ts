import type {ExtraSubjectTopic} from '../../types';

export const BASIC_TECH_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-basic-tech-t2-s1',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'Second Term',
    order: 9,
    title: 'Drawing Instruments & Woodwork Hand Tools',
    summary: 'Overview connecting precision drawing plans directly to practical woodwork bench tools: measuring, marking, cutting, planing, boring, and holding.',
    readMinutes: 10,
    introduction:
      'Every wooden table, stool, and roof truss begins cleanly on paper before a single saw touches timber! Linking exact **drawing tools** to the five families of **woodwork hand tools** turns sketches into real usable furniture.',
    definitions: [
      { term: 'Measuring Tools', meaning: 'Steel rule, folding rule, and measuring tape checking exact lengths in mm/cm.' },
      { term: 'Marking-Out Tools', meaning: 'Try square, marking gauge, sliding bevel, and marking knife transferring blueprint lines onto wood.' },
      { term: 'Cutting & Shaping Tools', meaning: 'Handsaws (rip, cross-cut, tenon), chisels, and planes removing waste cleanly.' },
      { term: 'Holding & Clamping Devices', meaning: 'Bench vice, G-clamp, F-clamp, and sash cramp gripping wood motionless for safe accurate cuts.' },
      { term: 'Driving Tools', meaning: 'Claw hammer, wooden mallet, screwdrivers, and nail punch driving nails, chisels, and screws.' },
      { term: 'Face Side & Face Edge', meaning: 'The two trued flat reference surfaces marked first on every board so every square/gauge rests identically!' },
    ],
    formulas: [
      { label: 'Classic Woodworker Golden Rule', expression: 'Measure TWICE  →  Mark ONCE (sharp line)  →  Cut ONCE (on the waste side!)', notes: 'You can always trim one millimetre off—you can NEVER glue sawdust back onto a short board!' },
    ],
    notes: [
      'Strike wooden chisels strictly with a **wooden/rubber mallet**—hitting wooden chisel handles with a steel claw hammer splits and mushrooms the handle instantly!',
    ],
    sections: [
      {
        heading: 'From Blueprint to Workshop Bench',
        paragraphs: [
          'First extract exact finished dimensions from your technical drawing (**length × width × thickness**). Add slight planing/sawing allowance (~3–5 mm) before cutting rough stock, then true your face side and face edge square.',
        ],
      },
      {
        heading: 'Why Clamping Matters',
        paragraphs: [
          'Unclamped wood wobbles during sawing and chiselling—ruining joint fits and inviting painful slips into your holding hand. Always lock work firmly inside a bench vice or clamp!',
        ],
      },
    ],
    typesList: [
      { name: 'Try Square', description: 'Checks exact 90° flatness and marks perpendicular cut lines.' },
      { name: 'Bench Vice & G-Clamp', description: 'Secures boards tightly with zero wobble.' },
      { name: 'Claw Hammer vs Mallet', description: 'Steel hammer drives nails; wooden mallet drives chisels safely.' },
    ],
    characteristics: [
      'Always hold steel rules on their narrow edge? No—lay flat for visibility, press zero hook tightly!',
      'Keep sharp chisel bevels facing safely away from hands and body.',
    ],
    advantages: [
      'Right tools work cleanly with light calm pressure rather than risky brute strength.',
    ],
    disadvantages: [
      'Using a screwdriver as a pry bar or chisel ruins both tip and joint.',
    ],
    table: {
      title: 'Five Woodwork Hand Tool Families',
      headers: ['Family', 'Examples', 'Main Job'],
      rows: [
        ['Measuring', 'Tape measure, steel rule', 'Check exact dimensions'],
        ['Marking Out', 'Try square, marking gauge', 'Draw crisp 90° & parallel lines'],
        ['Cutting', 'Tenon saw, jack plane, chisel', 'Saw, smooth, pare waste'],
        ['Holding', 'Bench vice, G-clamp, sash cramp', 'Hold wood rock-steady'],
        ['Driving / Boring', 'Mallet, hammer, hand drill', 'Join wood & drill neat holes'],
      ],
    },
    diagram: {
      title: 'Workshop Workflow Chain',
      ascii:
        '   Drawing Plan ─► Measure ─► Mark (Face Edge) ─► Clamp ─► Cut ─► Assemble',
      description: 'Never skip clamping or marking from one consistent reference edge.',
    },
    workedExamples: [
      {
        problem: 'A student plans to build a small wooden stool leg 450 mm long finished. Should they saw the rough plank at exactly 450 mm right away? Explain.',
        steps: [
          'No! Rough end cuts are often slightly skewed or splintered.',
          'Mark and saw slightly oversized (~458–460 mm), then square both ends accurately to exact 450 mm!',
        ],
        answer: 'Cut ~8–10 mm oversized first, then finish square to 450 mm.',
      },
    ],
    keyPoints: [
      'Follow the golden rule: measure twice, mark crisply, clamp firmly, cut on the waste side.',
      'Strike chisels with wooden mallets—never bare steel hammers.',
      'Keep every try square pressed against the marked face-side and face-edge.',
    ],
    topicSummary: 'Linking crisp paper plans to proper measuring, marking, clamping, cutting, and driving tools delivers safe accurate woodwork.',
    practiceQuestions: [
      { question: 'Which tool is safest for striking the wooden handle of a woodwork mortise chisel?', options: ['Heavy steel sledge', 'Wooden or rubber mallet', 'Claw hammer', 'Steel spanner'], answer: 'Wooden or rubber mallet', explanation: 'Protects wooden chisel handles from splitting apart.' },
      { question: 'Which marking-out tool checks whether a cut board end sits at an exact 90° right angle?', options: ['Tape measure', 'Try square', 'Divider', 'Mallet'], answer: 'Try square', explanation: 'Rigid steel blade set exactly at 90° to the stock.' },
      { question: 'Why should students press try squares strictly against the SAME marked face edge?', options: ['Saves pencil', 'Prevents hidden errors drifting across non-parallel edges', 'Faster painting', 'Looks bright'], answer: 'Prevents hidden errors drifting across non-parallel edges', explanation: 'Guarantees mating joints line up cleanly.' },
      { question: 'Which tool category includes G-clamps, bench vices, and sash cramps?', options: ['Driving tools', 'Boring tools', 'Holding & clamping devices', 'Measuring tools'], answer: 'Holding & clamping devices', explanation: 'Immobilizes workpieces safely while cutting or gluing.' },
      { question: 'A bench hand saw kerf must be kept slightly on which side of the layout line?', options: ['Erase the line completely', 'Waste side', 'Good side', 'Randomly'], answer: 'Waste side', explanation: 'Preserves full exact finished piece dimensions.' },
      { question: 'Roughly how much extra trimming allowance helps true up rough sawn table legs cleanly?', options: ['−10 mm shorter', '0 mm exact', '+5 to +10 mm longer', '+200 mm longer'], answer: '+5 to +10 mm longer', explanation: 'Allows neat square end-trimming.' },
    ],
  },
  {
    id: 'ng-basic-tech-t2-s2',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'Second Term',
    order: 10,
    title: 'Board Practice & Title Blocks',
    summary: 'Taping drawing paper square to boards, uniform border margins, neat standard title blocks, lettering consistency, and standard line types.',
    readMinutes: 10,
    introduction:
      'Clean presentation wins marks instantly in BECE and WAEC technical drawing! Properly squared paper, crisp uniform border margins, neat printed **title blocks**, and balanced lettering make your drawing look published by an architect.',
    definitions: [
      { term: 'Border Line', meaning: 'Uniform neat margin box (typically **10–15 mm** from paper edge, sometimes wider on left for filing) framing the drawing.' },
      { term: 'Title Block', meaning: 'Standard rectangular box pinned at the **bottom-right corner** containing Name, Class, School, Title, Scale, Date, and Drawing No.' },
      { term: 'Single-Stroke Gothic Lettering', meaning: 'Clean uniform uppercase letters (no fancy curls!) drawn smoothly between faint parallel 2H guidelines.' },
      { term: 'Visible Outline', meaning: 'Bold continuous dark **HB** line defining true object edges.' },
      { term: 'Hidden Detail Line', meaning: 'Short equal-length **dashed** line revealing edges hidden behind walls or surfaces.' },
      { term: 'Centre Line', meaning: 'Thin alternating **long-dash / short-dash** line locating centres of circles, holes, and symmetrical objects.' },
    ],
    formulas: [
      { label: 'Essential Board Alignment Check', expression: 'Align Sheet Bottom Edge Parallel to T-Square Blade  →  Tape All 4 Corners Flat!', notes: 'If the paper goes on crooked, EVERY single wall and circle prints tilted across the margin!' },
    ],
    notes: [
      'Always use small pieces of **masking tape**—never strong cellophane Sellotape, which rips the corners of expensive A3/A4 drawing paper when lifting off!',
    ],
    sections: [
      {
        heading: 'Setting Guidelines for Crisp Lettering',
        paragraphs: [
          'Freehand floating text always tilts uphill or shrinks! Lightly rule TWO parallel faint 2H horizontal lines spaced **5–7 mm** apart for titles (3–4 mm for small notes) so every single letter sits tall and straight.',
        ],
      },
      {
        heading: 'Line Hierarchy Creates Instant Clarity',
        paragraphs: [
          'Engineers read drawings fast by contrast: **bold HB outlines** pop forward, while **thin 2H dimension, hatching, and construction lines** whisper cleanly in the background!',
        ],
      },
    ],
    typesList: [
      { name: 'Continuous Thick (HB)', description: 'Visible object outlines and sheet border.' },
      { name: 'Continuous Thin (2H)', description: 'Construction lines, dimension lines, hatching.' },
      { name: 'Short Dashed (Thin)', description: 'Hidden internal holes/edges.' },
      { name: 'Chain Thin (Long–Short)', description: 'Circle centres and symmetry axes.' },
    ],
    characteristics: [
      'Position title block cleanly in the **bottom-right corner** resting flush on the border.',
      'Use standard **mm** dimensions placed cleanly above horizontal dimension lines (avoid crossing lines!).',
    ],
    advantages: [
      'Clean title blocks identify ownership, scale, and revision date effortlessly.',
    ],
    disadvantages: [
      'Smudging palms across soft 2B lines turns neat board sheets grey and unreadable.',
    ],
    table: {
      title: 'Standard Engineering Line Types',
      headers: ['Line Style', 'Weight', 'Primary Meaning'],
      rows: [
        ['──────────────', 'Thick HB', 'Visible solid edge / outline'],
        ['─ ─ ─ ─ ─ ─ ─', 'Thin', 'Hidden unseen edge'],
        ['── ─ ── ─ ──', 'Thin', 'Centre / axis of symmetry'],
        ['──────────────', 'Very thin 2H', 'Dimension / construction line'],
      ],
    },
    diagram: {
      title: 'Standard Drawing Sheet Layout',
      ascii:
        '   ┌─────────────────────────────────────┐\n' +
        '   │  ┌───────────────────────────────┐  │ ← 10–15 mm border\n' +
        '   │  │                               │  │\n' +
        '   │  │       Drawing Workspace       │  │\n' +
        '   │  │                 ┌─────────────┤  │\n' +
        '   │  │                 │ TITLE BLOCK │  │ ← Bottom-Right!\n' +
        '   │  └─────────────────┴─────────────┘  │\n' +
        '   └─────────────────────────────────────┘',
      description: 'Consistent margins and bottom-right title blocks frame every professional drawing.',
    },
    workedExamples: [
      {
        problem: 'List 5 mandatory details that must always appear inside a school technical drawing Title Block.',
        steps: [
          '1. Student Full Name & Class.',
          '2. School Name.',
          '3. Drawing Title (e.g., "Orthographic Block").',
          '4. Scale used (e.g., 1:1 or 1:2).',
          '5. Date (and Sheet/Drawing Number).',
        ],
        answer: 'Name, School/Class, Title, Scale, and Date/Drawing No.',
      },
    ],
    keyPoints: [
      'Align paper squarely using the T-square blade before taping all 4 corners with masking tape.',
      'Place crisp Title Blocks inside the bottom-right border corner.',
      'Distinguish thick HB visible outlines, thin dashed hidden lines, and long-short centre lines.',
    ],
    topicSummary: 'Square taping, uniform margins, neat bottom-right title blocks, and clear line weights produce standout technical drawings.',
    practiceQuestions: [
      { question: 'Where on a standard engineering drawing sheet is the Title Block ALWAYS placed?', options: ['Top-left corner', 'Dead centre', 'Bottom-right corner inside the border', 'Back of sheet'], answer: 'Bottom-right corner inside the border', explanation: 'Easy to read when folded or filed in drawers.' },
      { question: 'Which tape is safest for fixing drawing paper flat onto a wooden board without tearing corners?', options: ['Super glue', 'Masking tape', 'Duct tape', 'Heavy packing tape'], answer: 'Masking tape', explanation: 'Peels cleanly off paper fibres.' },
      { question: 'What does a thin line alternating LONG dash – SHORT dash indicate?', options: ['Border frame', 'Centre line / axis of symmetry', 'Cutting edge', 'Error to erase'], answer: 'Centre line / axis of symmetry', explanation: 'Locates circle centres and symmetrical halves.' },
      { question: 'Short equal-length dashed lines (─ ─ ─) are used to show:', options: ['Visible front corners', 'Hidden internal edges blocked from direct view', 'Student name', 'Fold line'], answer: 'Hidden internal edges blocked from direct view', explanation: 'Shows holes or back grooves cleanly.' },
      { question: 'How do students keep hand-printed uppercase letters completely level and equal height?', options: ['Draw blindfolded', 'Rule two faint parallel 2H horizontal guidelines first', 'Use thick marker', 'Write vertically'], answer: 'Rule two faint parallel 2H horizontal guidelines first', explanation: 'Ensures crisp neat uniform lettering.' },
      { question: 'Which line weight should stand out DARKEST on a finished technical drawing?', options: ['Construction lines', 'Visible solid outlines', 'Dimension arrows', 'Lettering guidelines'], answer: 'Visible solid outlines', explanation: 'Gives immediate shape clarity against background geometry.' },
    ],
  },
  {
    id: 'ng-basic-tech-t2-s3',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'Second Term',
    order: 11,
    title: 'Geometric Construction: Bisecting',
    summary: 'Exact compass-only constructions without measuring: bisecting a straight line, bisecting an angle, erecting perpendiculars, and dividing lines into equal parts.',
    readMinutes: 11,
    introduction:
      'Pure **geometric construction** builds dead-exact midpoints, 90° right angles, and equal divisions using **only a compass and straightedge**—no squinting at rulers or guessing fractions! Surveyors, roof carpenters, and engineers use these timeless tricks daily.',
    definitions: [
      { term: 'Bisect', meaning: 'Cut a line segment or angle cleanly into **two EXACT equal halves**.' },
      { term: 'Perpendicular Bisector', meaning: 'Straight line crossing a segment at **exact 90°** right through its dead midpoint.' },
      { term: 'Vertex', meaning: 'Corner point where two angle rays meet.' },
      { term: 'Construction Arc', meaning: 'Faint light 2H compass arc showing how an exact intersection was derived (**NEVER erase them in exams!**).' },
      { term: 'Equal Line Division', meaning: 'Splitting any awkward line (e.g., 87 mm) cleanly into 5 or 7 identical parts using parallel projection!' },
      { term: 'Tangent / 60° Arc', meaning: 'Keeping exact radius spacing on a circle automatically steps off an exact **60°** chord (hexagon corner!).' },
    ],
    formulas: [
      { label: 'Core Compass Bisector Rule', expression: 'Compass Radius > ½ Line Length  →  Swing Arcs Above & Below from BOTH Ends!', notes: 'If radius ≤ ½ line length, the two arcs never intersect!' },
    ],
    notes: [
      'In BECE and WAEC exams, **NEVER erase your faint 2H construction arcs**—examiners award huge marks strictly for proving you constructed the midpoint/angle properly instead of faking it with a ruler!',
    ],
    sections: [
      {
        heading: 'How to Bisect Any Angle (∠ABC)',
        paragraphs: [
          '1) Set compass needle at vertex **B**; swing an arc cutting arms BA and BC at **P** and **Q**. 2) From **P** and **Q** with equal radius, swing two arcs crossing at **X**. 3) Rule line **B → X**—exact 50/50 split!',
        ],
      },
      {
        heading: 'Constructing Exact 60° & 90° Angles',
        paragraphs: [
          'Draw a base semicircle from O cutting base at A. Keeping the **exact same radius**, step from A cutting the arc at **60°**, step again for **120°**. Bisect the space between 60° and 120° → exact **90° right angle**!',
        ],
      },
    ],
    typesList: [
      { name: 'Bisecting Line AB', description: 'Exact midpoint + 90° perpendicular in two swings.' },
      { name: 'Bisecting Angle ∠ABC', description: 'Splits any angle cleanly into two exact halves.' },
      { name: 'Dividing Line into N Parts', description: 'Draw slanted helper line, step N equal ticks, project parallel!' },
    ],
    characteristics: [
      'Keep compass hinge stiff so radius never slips mid-arc.',
      'Sharp chiselled/conical compass lead hits exact intersections cleanly.',
    ],
    advantages: [
      'Zero ruler rounding error—divides even messy lengths like 93 mm into 7 equal parts accurately.',
    ],
    disadvantages: [
      'Blunt thick pencil points shift intersections by 1–2 mm, spoiling polygon closure.',
    ],
    table: {
      title: 'Quick Compass Angle Steps',
      headers: ['Target Angle', 'Construction Trick'],
      rows: [
        ['60°', 'One compass radius chord stepped along semicircle'],
        ['30°', 'Bisect 60° once'],
        ['90°', 'Bisect between 60° and 120°'],
        ['45°', 'Bisect 90° once'],
        ['15°', 'Bisect 30° once'],
      ],
    },
    diagram: {
      title: 'Perpendicular Bisector of Line AB',
      ascii:
        '          X   (Crossing arcs)\n' +
        '          │\n' +
        '   A ─────┼───── B\n' +
        '          │\n' +
        '          Y   (Join X–Y → Exact 90° & Midpoint!)',
      description: 'Equal arcs swung past halfway from both A and B intersect strictly along the exact midpoint.',
    },
    workedExamples: [
      {
        problem: 'Explain how to construct an exact **30°** angle using only a straightedge and compass (no protractor).',
        steps: [
          '1. Draw baseline OA and swing a convenient arc from O cutting OA at P.',
          '2. Keeping the exact same radius, put needle on P and cut the arc at Q (∠QOA = 60°).',
          '3. Bisect ∠QOA by swinging equal arcs from P and Q meeting at X. Join O→X (∠XOA = 30° exactly!).',
        ],
        answer: 'Construct 60° with same radius chord, then bisect once → 30°.',
      },
    ],
    keyPoints: [
      'Open compass wider than HALF the line length to bisect lines cleanly.',
      'Never erase faint 2H construction arcs—they earn exam marks!',
      'Stepping identical radius along an arc creates 60°; bisecting gives 30°, 90°, 45°, 15°.',
    ],
    topicSummary: 'Compass-only bisecting, perpendiculars, and parallel line division guarantee exact ruler-free geometric accuracy.',
    practiceQuestions: [
      { question: 'To bisect a 100 mm straight line segment cleanly with a compass, the opening MUST be:', options: ['Less than 30 mm', 'Exactly 40 mm', 'Greater than 50 mm (half length)', 'Exactly 25 mm'], answer: 'Greater than 50 mm (half length)', explanation: 'Otherwise arcs from A and B never cross!' },
      { question: 'If you draw a semicircle arc of radius 40 mm and step that EXACT same 40 mm radius from the baseline cut, what angle forms?', options: ['30°', '45°', '60°', '90°'], answer: '60°', explanation: 'Equilateral triangle has all angles equal to 60°.' },
      { question: 'Which angle results immediately when you bisect a constructed 90° right angle ONCE?', options: ['30°', '45°', '60°', '75°'], answer: '45°', explanation: '90° ÷ 2 = 45°.' },
      { question: 'Why should students keep faint 2H compass construction arcs visible on final exam drawings?', options: ['Makes paper heavy', 'Proves true geometric construction method for full examiner marks', 'Hides mistakes', 'Fills blank space'], answer: 'Proves true geometric construction method for full examiner marks', explanation: 'Never erase construction lines.' },
      { question: 'What is the angle between any straight line segment and its perpendicular bisector?', options: ['45°', '60°', '90°', '180°'], answer: '90°', explanation: '"Perpendicular" means right angle.' },
      { question: 'Bisecting between the 60° mark and 120° mark along a semicircle constructs an exact angle of:', options: ['75°', '90°', '105°', '135°'], answer: '90°', explanation: 'Midpoint of 60° and 120° is 90°.' },
    ],
  },
  {
    id: 'ng-basic-tech-t2-s4',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'Second Term',
    order: 12,
    title: 'Woodwork Hand Tools & Care',
    summary: 'Choosing rip, cross-cut, tenon, and coping saws, jack/smoothing planes, bevel-edge/mortise chisels, hand drills, sharpening, and rust prevention.',
    readMinutes: 11,
    introduction:
      'Cutting **along** wood fibres needs different teeth than slicing **across** them! Picking the right saw, tuning a razor-sharp plane blade, and oiling steel after rainy classes make woodwork glide like warm butter.',
    definitions: [
      { term: 'Rip Saw', meaning: 'Coarse chisel-shaped teeth (~4–6 TPI) cutting **ALONG** the wood grain.' },
      { term: 'Cross-Cut Saw', meaning: 'Knife-shaped angled teeth (~8–10 TPI) shearing neatly **ACROSS** the wood grain without tearing.' },
      { term: 'Tenon / Back Saw', meaning: 'Fine rigid brass/steel-backed saw cutting razor-straight precision joint shoulders.' },
      { term: 'Jack Plane vs Smoothing Plane', meaning: '**Jack plane** flattens rough twisted timber; shorter **smoothing plane** leaves glass-smooth finish surfaces.' },
      { term: 'Bevel-Edge vs Mortise Chisel', meaning: '**Bevel-edge** pares light joints & corners; thick heavy **mortise chisel** levers deep rectangular pockets.' },
      { term: 'Coping Saw', meaning: 'Ultra-thin U-framed blade cutting tight internal curves and scrollwork.' },
    ],
    formulas: [
      { label: 'Saw Selection Quick Key', expression: 'Along Grain = RIP  |  Across Grain = CROSS-CUT  |  Joints = TENON  |  Curves = COPING', notes: 'Using a rip saw across delicate grain rips ugly jagged splinters!' },
    ],
    notes: [
      'Always rest metal hand planes **flat on their side** (or atop a thin wooden strip)—setting blades straight onto concrete/grit blunts the razor edge instantly!',
    ],
    sections: [
      {
        heading: 'Safe Chiselling & Sharpening',
        paragraphs: [
          'Always push chisels **AWAY from both hands and body**, gripping the wood solidly in a bench vice! Hone dull blades on an oiled whetstone (~25°–30° angle) until they slice end-grain cleanly without pushing dust.',
        ],
      },
      {
        heading: 'Preventing Workshop Rust',
        paragraphs: [
          'Brush damp sawdust out of plane mouths after class, wipe blades lightly with clean machine oil, hang saws vertically clear of wet floors, and fit plastic edge guards on sharp chisels.',
        ],
      },
    ],
    typesList: [
      { name: 'Rip & Cross-Cut Saws', description: 'Heavy breakdown of long planks.' },
      { name: 'Tenon / Dovetail Saw', description: 'Precision joint cutting inside bench hooks.' },
      { name: 'Jack & Smoothing Planes', description: 'Squaring edges and silky final surfacing.' },
      { name: 'Brace & Bits / Hand Drill', description: 'Boring crisp round dowel and screw holes.' },
    ],
    characteristics: [
      'Set plane blade projection **paper-thin**—deep cuts jam and tear grain violently!',
      'Keep strokes smooth, long, and straight letting sharp teeth do the work.',
    ],
    advantages: [
      'Properly sharpened hand tools leave silky surfaces needing almost zero sandpaper.',
    ],
    disadvantages: [
      'Forcing blunt saws off-line snaps thin teeth and causes dangerous hand slips.',
    ],
    table: {
      title: 'Woodwork Saw Comparison',
      headers: ['Saw Type', 'Teeth Style', 'Best Job'],
      rows: [
        ['Rip Saw', 'Large chisel teeth', 'Cutting lengthwise ALONG grain'],
        ['Cross-Cut Saw', 'Knife bevel teeth', 'Cutting widthwise ACROSS grain'],
        ['Tenon Saw', 'Fine teeth + stiff spine', 'Exact straight tenons & joints'],
        ['Coping Saw', 'Narrow replaceable blade', 'Tight curved shapes'],
      ],
    },
    diagram: {
      title: 'Rip vs Cross-Cut Grain Direction',
      ascii:
        '   Grain lines:  ════════════════\n' +
        '                 ──► Rip Saw (along)\n' +
        '                     │ Cross-Cut Saw (across)',
      description: 'Teeth shape matches fibre direction to leave crisp splinter-free kerfs.',
    },
    workedExamples: [
      {
        problem: 'Match the right tool to each task: (a) Cutting a tight curved S-shape, (b) Flattening a rough warped board, (c) Chopping a deep rectangular lock pocket.',
        steps: [
          '(a) Tight curves → Coping saw.',
          '(b) Flattening rough board → Jack plane.',
          '(c) Deep rectangular pocket → Mortise chisel + wooden mallet.',
        ],
        answer: '(a) Coping saw, (b) Jack plane, (c) Mortise chisel.',
      },
    ],
    keyPoints: [
      'Rip along the grain; cross-cut across the grain; tenon for joints; coping for curves.',
      'Lay planes on their side—never blade-down on bare benches.',
      'Always keep both hands safely behind the razor edge of a moving chisel.',
    ],
    topicSummary: 'Grain-matched saws, thin-set planes, sharp chisels, and light oiling produce accurate effortless woodwork.',
    practiceQuestions: [
      { question: 'Which handsaw is specifically designed for cutting straight lengthways ALONG the wood grain?', options: ['Cross-cut saw', 'Rip saw', 'Coping saw', 'Hacksaw'], answer: 'Rip saw', explanation: 'Chisel-like teeth slice parallel fibres efficiently.' },
      { question: 'Which saw features a rigid stiff spine strip along the top for ultra-straight joint shoulders?', options: ['Rip saw', 'Tenon / back saw', 'Bow saw', 'Coping saw'], answer: 'Tenon / back saw', explanation: 'Stops thin blade flexing mid-cut.' },
      { question: 'Why should a metal smoothing plane be laid gently ON ITS SIDE when resting between strokes?', options: ['Looks neat', 'Protects the delicate razor-sharp blade edge from dulling nicks', 'Cools handle', 'Saves oil'], answer: 'Protects the delicate razor-sharp blade edge from dulling nicks', explanation: 'Avoids steel-on-grit blade chips.' },
      { question: 'Which heavy thick-bladed chisel handles levering out deep rectangular mortise pockets?', options: ['Bevel-edge paring chisel', 'Mortise chisel', 'Screwdriver', 'Cold steel punch'], answer: 'Mortise chisel', explanation: 'Stiff thick shaft resists levering breaks.' },
      { question: 'Which direction should you ALWAYS push a sharp chisel while paring waste wood?', options: ['Toward your thumb', 'Toward your chest', 'Safely AWAY from both hands and body', 'Sideways blindly'], answer: 'Safely AWAY from both hands and body', explanation: 'If it slips, nobody gets stabbed.' },
      { question: 'Which narrow U-framed saw neatly cuts tight curved toy wheels and brackets?', options: ['Rip saw', 'Coping saw', 'Jack plane', 'Try square'], answer: 'Coping saw', explanation: 'Thin blade pivots smoothly through sharp bends.' },
    ],
  },
  {
    id: 'ng-basic-tech-t2-s5',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'Second Term',
    order: 13,
    title: 'Metalwork Hand Tools & Bench Work',
    summary: 'Marking out steel with scribers & centre punches, hacksaw cutting, cross-filing & draw-filing, engineer’s vice, taps/dies, and safe burring cleanup.',
    readMinutes: 11,
    introduction:
      'Wood yields gently to planes—**steel demands precision metalwork tools**! Scribing crisp silver lines, tapping centre-punch dimples so drills stay put, and smooth hacksaw + file strokes turn raw iron bars into crisp brackets and hinges.',
    definitions: [
      { term: 'Scriber', meaning: 'Hardened steel needle scratching crisp razor-thin lines onto blue-chalked metal faces.' },
      { term: 'Centre Punch', meaning: 'Conical steel punch tapped with a ball-pein hammer to dimple hole centres so drill bits never wander!' },
      { term: 'Hacksaw', meaning: 'Rigid frame holding fine high-speed steel blades cutting metal cleanly (**teeth point FORWARD away from handle!**).' },
      { term: 'Engineer’s Bench Vice', meaning: 'Heavy cast-iron clamp bolted solid to steel benches (add soft aluminium/wood jaw pads to protect shiny surfaces!).' },
      { term: 'File (Flat, Half-Round, Round)', meaning: 'Hardened toothed bar smoothing saw marks; cut ONLY on the **forward push stroke**!' },
      { term: 'Cold Chisel & Ball-Pein Hammer', meaning: 'Chisels cut thin rivets/sheet metal; round pein head flattens rivets cleanly.' },
    ],
    formulas: [
      { label: 'Core Metal Cutting Rhythm', expression: 'Steady Push Stroke (~40–50 strokes/min)  |  Teeth Point FORWARD  |  Release Pressure on Return!', notes: 'Dragging hacksaw or file teeth hard backward instantly snaps and blunts them!' },
    ],
    notes: [
      'NEVER blow hot razor-sharp **metal filings** off the bench with your mouth—they blow straight into eyes! Always sweep cleanly with a **hand brush**!',
    ],
    sections: [
      {
        heading: 'Three-Tooth Rule for Thin Metal',
        paragraphs: [
          'Always choose a hacksaw blade fine enough (e.g., 24–32 TPI) so at least **3 teeth touch the metal thickness at all times**—coarse blades snag thin pipes and snap teeth off instantly!',
        ],
      },
      {
        heading: 'Cleaning Loaded Files ("Pinning")',
        paragraphs: [
          'Soft metals like aluminium clog tiny file teeth causing deep scratches ("pinning"). Scrub clogged teeth straight along the diagonal groove using a wire **file card** and rub chalk lightly on teeth before filing soft aluminium!',
        ],
      },
    ],
    typesList: [
      { name: 'Flat / Bastard File', description: 'Heavy rapid removal of rough saw bumps.' },
      { name: 'Half-Round & Round Files', description: 'Smoothing curved slots and enlarging drilled holes.' },
      { name: 'Odd-Leg Caliper / Engineer’s Square', description: 'Marking edges parallel and testing dead 90° corners.' },
    ],
    characteristics: [
      'NEVER use a file without a snug wooden handle—bare sharp tangs stab deep into palms!',
      'Deburr sharp razor edges lightly after every hacksaw cut so fingers stay un-sliced.',
    ],
    advantages: [
      'Simple bench hand tools produce millimetre-accurate metal brackets without power.',
    ],
    disadvantages: [
      'Rushing hacksaws builds friction heat that destroys blade temper rapidly.',
    ],
    table: {
      title: 'Essential Metalwork Bench Tools',
      headers: ['Tool', 'Purpose', 'Safety/Care Rule'],
      rows: [
        ['Scriber', 'Scratch lines on metal', 'Never use as screwdriver/punch'],
        ['Centre Punch', 'Dimple drill starting points', 'Check mushroomed heads'],
        ['Hacksaw', 'Saw metal bars/pipes', 'Teeth forward; ≥3 teeth touching'],
        ['Engineer’s File', 'Smooth & square edges', 'Always fit wooden handle!'],
        ['File Card', 'Clean clogged metal pins', 'Brush along tooth angle'],
      ],
    },
    diagram: {
      title: 'Hacksaw Tooth Direction',
      ascii:
        '   Handle ──[  /│ /│ /│ /│  ]──► Forward Cutting Stroke!\n' +
        '              ↑ Teeth rake forward away from handle',
      description: 'Apply light downward pressure strictly forward; ease off smoothly on the backstroke.',
    },
    workedExamples: [
      {
        problem: 'A student is about to drill a 6 mm hole through a shiny flat mild-steel bar. Name the 3 steps before spinning the drill bit.',
        steps: [
          '1. Mark exact intersecting cross-lines cleanly with a scriber and engineer’s square.',
          '2. Tap a small sharp dimple right on the cross using a **centre punch** + ball-pein hammer.',
          '3. Clamp the steel bar tightly inside a machine/bench vice—never hold spinning metal by bare hand!',
        ],
        answer: 'Scribe, centre-punch dimple, and clamp solidly.',
      },
    ],
    keyPoints: [
      'Mount hacksaw blades with teeth pointing FORWARD and keep ≥3 teeth touching metal.',
      'Files cut forward only and MUST always carry a tight wooden handle.',
      'Use a brush—never your mouth—to clear razor-sharp metal filings.',
    ],
    topicSummary: 'Scribed layout, centre-punch dimples, forward-only hacksawing/filing, and brushed housekeeping make bench metalwork accurate and safe.',
    practiceQuestions: [
      { question: 'Which way MUST hacksaw blade teeth point when mounted inside the frame?', options: ['Backward toward the handle', 'Forward away from the handle', 'Alternating up/down', 'Sideways'], answer: 'Forward away from the handle', explanation: 'Cuts cleanly during the natural forward push stroke.' },
      { question: 'Why is a small dimple tapped with a CENTRE PUNCH before drilling steel?', options: ['Looks shiny', 'Keeps the spinning drill bit tip from slipping/wandering across smooth metal', 'Cools metal', 'Prevents rust'], answer: 'Keeps the spinning drill bit tip from slipping/wandering across smooth metal', explanation: 'Locks hole position accurately.' },
      { question: 'Why is it DANGEROUS to use an engineer’s metal file that has NO wooden handle?', options: ['Slower filing', 'Exposed sharp steel tang can stab straight into the palm if the file jams', 'Rusts quickly', 'Makes noise'], answer: 'Exposed sharp steel tang can stab straight into the palm if the file jams', explanation: 'Strict universal workshop safety rule.' },
      { question: 'How should sharp steel filings be cleared from a metalwork bench after filing?', options: ['Blow strongly with your mouth', 'Swipe with bare palms', 'Sweep gently with a hand bench brush', 'Splash water'], answer: 'Sweep gently with a hand bench brush', explanation: 'Prevents metal splinters entering eyes or skin.' },
      { question: 'Minimum number of hacksaw teeth that should sit in contact with thin pipe walls simultaneously is:', options: ['1 tooth', '2 teeth', '3 teeth', '10 teeth'], answer: '3 teeth', explanation: 'Stops snagging and snapping teeth cleanly off.' },
      { question: 'Which wire-bristled brush clears clogged soft aluminium particles ("pinning") from file teeth?', options: ['Toothbrush', 'File card', 'Paintbrush', 'Steel wool'], answer: 'File card', explanation: 'Designed to sweep diagonal file grooves clean.' },
    ],
  },
  {
    id: 'ng-basic-tech-t2-s6',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'Second Term',
    order: 14,
    title: 'Simple Woodwork Joints',
    summary: 'Introductory bench joints for JSS projects: butt, halving (lap), housing (dado), bridle, mitre, and basic mortise-and-tenon with PVA glue & clamping.',
    readMinutes: 10,
    introduction:
      'Strong stools, picture frames, and bookshelves depend on interlocking corners that refuse to wobble loose! Learning the six classic **simple woodwork joints** equips students to craft heirloom-grade projects right at school.',
    definitions: [
      { term: 'Butt Joint', meaning: 'Simplest square end-to-face joint held solely by nails/screws/dowels (weakest unless reinforced).' },
      { term: 'Halving (Lap) Joint', meaning: 'Half-thickness notched away from both crossing boards so they sit flat and interlock smoothly.' },
      { term: 'Housing (Dado) Joint', meaning: 'Shallow trench cut across a side panel cradling bookcase shelves solidly against heavy books.' },
      { term: 'Mitre Joint', meaning: 'Two **45°** bevelled ends meeting cleanly to form a crisp **90°** picture-frame corner with zero end-grain showing!' },
      { term: 'Mortise & Tenon', meaning: 'Rectangular peg (tenon) locking tightly inside a carved pocket (mortise)—backbone of sturdy chairs & doors.' },
      { term: 'PVA Wood Glue', meaning: 'White interior water-based adhesive forming bonds stronger than the wood fibres themselves when clamped tight!' },
    ],
    formulas: [
      { label: 'Picture Frame Mitre Rule', expression: 'Two 45° Cuts  =  One Crisp 90° Square Corner', notes: 'Add flat splines or staples on heavy picture frames to resist pulling open.' },
    ],
    notes: [
      'Always **dry-fit** every wooden joint BEFORE spreading a single drop of glue! Fixing a tight shoulder calmly beats fighting panic when glue starts setting!',
    ],
    sections: [
      {
        heading: 'Matching Strength to Project Load',
        paragraphs: [
          'Save simple butt joints for light packing crates. Use **mitres** for decorative frames, **housings** for shelves carrying heavy textbooks, **halvings** for light shed frames, and **mortise-and-tenon** for chairs that carry human weight!',
        ],
      },
      {
        heading: 'Clean Clamping & Glue Cleanup',
        paragraphs: [
          'Spread a thin even film of PVA glue inside joints, clamp squarely checking diagonals equal, insert scrap wood pads under metal G-clamp jaws so they never dent timber, and wipe wet squeeze-out with a damp cloth!',
        ],
      },
    ],
    typesList: [
      { name: 'Butt & Rebate', description: 'Quick box/crate corners and drawer bases.' },
      { name: 'Halving (Corner/Cross)', description: 'Flush framing lattices and window braces.' },
      { name: 'Housing (Dado)', description: 'Strong bookcase and cabinet shelf grooves.' },
      { name: 'Mortise & Tenon', description: 'Heavy chair rails, table frames, and doors.' },
    ],
    characteristics: [
      'Mark mating pairs with clear matching pencil letters (**A–A**, **B–B**) before sawing.',
      'Light hand-push fit leaves glue room without splitting side cheeks.',
    ],
    advantages: [
      'Interlocking joints multiply gluing surface area dramatically for wobble-free furniture.',
    ],
    disadvantages: [
      'Plain nailed end-grain butt joints split and wiggle loose rapidly under twisting stress.',
    ],
    table: {
      title: 'Six Simple Woodwork Joints Guide',
      headers: ['Joint', 'Strength Level', 'Ideal School Project'],
      rows: [
        ['Butt Joint', 'Low', 'Simple pencil box / crate'],
        ['Mitre (45°)', 'Low–Moderate', 'Picture frame / mirror trim'],
        ['Halving (Lap)', 'Moderate', 'Crossed pot stand / frame'],
        ['Housing (Dado)', 'High (shear)', 'Bookshelf / wall rack'],
        ['Mortise & Tenon', 'Very High', 'Stool, chair, table leg frame'],
      ],
    },
    diagram: {
      title: 'Cross Halving & 45° Mitre Joints',
      ascii:
        '   Halving:  ───┐ ┌───   (Half removed from each)\n' +
        '                └─┘      = Flush crossing!\n' +
        '   Mitre:    ───╲│  (45° + 45° = 90° neat corner)',
      description: 'Interlocking shoulders add rigidity and hide raw end-grain cleanly.',
    },
    workedExamples: [
      {
        problem: 'A student is making a rectangular bookcase carrying 25 kg of textbooks per shelf. Why is a **housing (dado) joint** far better than simple nails through the sides?',
        steps: [
          'Simple butt nails rely purely on thin nail friction—heavy books pull shelves straight down and tear sides.',
          'A housing trench supports the ENTIRE shelf end solidly on solid side-wall timber below it!',
        ],
        answer: 'Housing joints carry heavy downward shear safely across the full board width.',
      },
    ],
    keyPoints: [
      'Dry-fit joints first before applying PVA glue and clamping.',
      'Two 45° mitres create clean 90° corners hiding ugly end-grain.',
      'Use housing joints for heavy shelves and mortise-and-tenon for chairs/tables.',
    ],
    topicSummary: 'Choosing strong interlocking joints matched to load direction turns student woodwork into sturdy long-lived furniture.',
    practiceQuestions: [
      { question: 'Which joint is formed by cutting two 45° bevelled board ends to meet cleanly at 90° with zero end-grain visible?', options: ['Butt joint', 'Mitre joint', 'Housing joint', 'Halving joint'], answer: 'Mitre joint', explanation: 'Classic decorative corner for picture frames.' },
      { question: 'Which joint cuts a horizontal trench across a bookcase side wall to carry heavy textbook shelves safely?', options: ['Housing (dado) joint', 'Mitre joint', 'Plain butt', 'Glue dot'], answer: 'Housing (dado) joint', explanation: 'Full bottom shoulder resists downward weight.' },
      { question: 'Which strong classic joint uses a rectangular peg fitting tightly inside a chiselled pocket?', options: ['Lap joint', 'Mortise and tenon', 'Butt joint', 'Mitre'], answer: 'Mortise and tenon', explanation: 'Essential strength joint for chairs, tables, and doors.' },
      { question: 'Why place tiny scrap-wood pads between steel G-clamp jaws and smooth soft pine boards?', options: ['Glues stronger', 'Stops hard metal clamp faces leaving ugly permanent dents in soft wood', 'Dries glue faster', 'Adds varnish'], answer: 'Stops hard metal clamp faces leaving ugly permanent dents in soft wood', explanation: 'Spreads clamping pressure cleanly.' },
      { question: 'What crucial check should students ALWAYS perform right BEFORE applying PVA wood glue?', options: ['Paint the board', 'Dry-fit all joint pieces together to verify tight square alignment', 'Soak wood in oil', 'Remove bench vice'], answer: 'Dry-fit all joint pieces together to verify tight square alignment', explanation: 'Prevents crooked glued disasters.' },
      { question: 'Which joint removes exactly HALF the thickness from two crossing flat boards so they interlock flush?', options: ['Butt joint', 'Cross halving (lap) joint', 'Mitre joint', 'Dowel pin'], answer: 'Cross halving (lap) joint', explanation: 'Both boards finish completely level across the face.' },
    ],
  },
  {
    id: 'ng-basic-tech-t2-s7',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'Second Term',
    order: 15,
    title: 'Soldering, Brazing & Riveting',
    summary: 'Joining metals permanently or semi-permanently: soft soldering (tin/lead + flux), hard brazing, pop/solid riveting, and nuts-and-bolts safety.',
    readMinutes: 10,
    introduction:
      'Wood uses glue and nails—**metals** join using **molten filler metals** (soldering & brazing) or **mechanical fasteners** (rivets, bolts, screws)! Knowing which method melts low, which holds heavy heat, and which unbolts later keeps machines easy to repair.',
    definitions: [
      { term: 'Soft Soldering', meaning: 'Joining electrical wires or thin tin sheets using low-melting **tin-alloy solder (<450°C)** + rosin flux.' },
      { term: 'Brazing (Hard Soldering)', meaning: 'Stronger metal joint heated past **450°C** using brass/silver filler rod + borax flux (bicycle frames, AC copper pipes!).' },
      { term: 'Riveting', meaning: 'Permanent mechanical pin clamping overlapping metal sheets tightly (**solid rivets** hammered; **pop rivets** pulled with a rivet gun).' },
      { term: 'Flux', meaning: 'Cleaning chemical clearing invisible metal oxides so molten solder flows smoothly without beading up.' },
      { term: 'Temporary Fasteners', meaning: 'Nuts, bolts, washers, and screws—unscrew cleanly anytime for future servicing!' },
      { term: 'Permanent Joint', meaning: 'Welding, brazing, and riveting—cannot be taken apart without cutting or drilling.' },
    ],
    formulas: [
      { label: 'Temperature Boundary Rule', expression: 'Soft Soldering < 450°C  |  Brazing > 450°C  |  Welding = Melts Base Metal Itself!', notes: 'In soldering & brazing, ONLY the filler metal melts—never the base copper/steel!' },
    ],
    notes: [
      'NEVER hold bare metal work straight against your thigh or face while **pop riveting**—wear **safety goggles** because snapping steel mandrel stems whip out fast!',
    ],
    sections: [
      {
        heading: 'Solid vs Blind (Pop) Rivets',
        paragraphs: [
          'Solid rivets (domed/snap head) need access to BOTH sides of overlapping sheets (buckets, bridges, aircraft skins). **Blind pop rivets** install cleanly from **ONE side only** using a hand rivet gun—super handy on aluminium window frames and gutters!',
        ],
      },
      {
        heading: 'Clean Shiny Soft Solder Joints',
        paragraphs: [
          'Clean metal shiny first with emery cloth, brush flux sparingly, heat the **workpiece** (not just solder wire!), flow thin smooth solder into the gap, and keep parts completely still until shiny bright.',
        ],
      },
    ],
    typesList: [
      { name: 'Soft Soldering', description: 'Electronics circuits, radios, thin copper pipes (<450°C).' },
      { name: 'Brazing', description: 'Stronger high-temp HVAC pipes, steel bicycle joints (>450°C).' },
      { name: 'Pop Riveting', description: 'Fast sheet metal, roofing flashings, aluminium casings.' },
      { name: 'Bolts & Nuts', description: 'Removable engine parts, bicycles, steel gates.' },
    ],
    characteristics: [
      'Clean all oil, paint, and rust completely before soldering or brazing.',
      'Use flat washers under nuts to stop crushing thin metal sheets.',
    ],
    advantages: [
      'Pop rivets fasten thin aluminium sheets rapidly without burning paint or warping metal.',
    ],
    disadvantages: [
      'Soft solder joints crack under heavy mechanical hammering or high engine heat.',
    ],
    table: {
      title: 'Metal Joining Methods Compared',
      headers: ['Method', 'Filler / Temp', 'Permanent?', 'Typical Use'],
      rows: [
        ['Soft Soldering', 'Tin alloy (<450°C)', 'Semi-permanent', 'Wires, radios, circuit boards'],
        ['Brazing', 'Brass/silver (>450°C)', 'Permanent', 'AC copper tubes, bike frames'],
        ['Riveting', 'Metal pin (cold/hot)', 'Permanent', 'Aluminium sheets, aircraft, buckets'],
        ['Nuts & Bolts', 'Threaded steel', 'Temporary (removable)', 'Machines, chairs, car wheels'],
      ],
    },
    diagram: {
      title: 'Lap Joint Riveting',
      ascii:
        '      ╭─╮  ← Domed rivet head\n' +
        '   ═══╪═╪═══  Top metal sheet\n' +
        '   ═══╪═╪═══  Bottom metal sheet\n' +
        '      ╰─╯  ← Clenched tail locks sheets tight!',
      description: 'Deforming the rivet tail clamps overlapping metal sheets firmly without heat.',
    },
    workedExamples: [
      {
        problem: 'Pick the BEST joining method for: (a) Fixing an electrical radio wire, (b) Joining a bicycle wheel axle so tyres stay removable, (c) Fastening thin aluminium sheet corners accessible from one side only.',
        steps: [
          '(a) Conductive low-temp wire bond → Soft soldering.',
          '(b) Must unbolt easily for puncture repairs → Nut & bolt.',
          '(c) One-sided thin sheet → Blind (pop) rivet.',
        ],
        answer: '(a) Soft soldering, (b) Nut & bolt, (c) Pop rivet.',
      },
    ],
    keyPoints: [
      'Soft soldering melts filler <450°C; brazing >450°C; neither melts the base metal.',
      'Flux clears oxide films so molten filler wets bare metal smoothly.',
      'Pop rivets fasten thin metal sheets cleanly from ONE accessible side.',
    ],
    topicSummary: 'Fluxed soldering, strong brazing, fast pop riveting, and removable bolts join metal assemblies safely for every load.',
    practiceQuestions: [
      { question: 'What temperature threshold separates soft soldering from hard brazing?', options: ['100°C', '250°C', '450°C', '1,500°C'], answer: '450°C', explanation: 'Soft solder melts below 450°C; brazing filler above 450°C.' },
      { question: 'Which chemical clears invisible metal oxides so molten solder flows smoothly instead of balling up?', options: ['Water', 'Flux', 'Petrol', 'Chalk'], answer: 'Flux', explanation: 'Prevents dull dry cold joints.' },
      { question: 'Which mechanical fastener neatly clamps thin aluminium sheets when you can ONLY reach ONE side?', options: ['Through bolt', 'Blind (pop) rivet', 'Wood glue', 'Soft solder'], answer: 'Blind (pop) rivet', explanation: 'Pulled tight from the front face with a rivet gun.' },
      { question: 'Why is a bicycle wheel fastened with nuts/bolts instead of welding it permanently onto the fork?', options: ['Looks heavier', 'Allows easy removal for puncture repairs and servicing', 'Stronger than steel', 'Conducts power'], answer: 'Allows easy removal for puncture repairs and servicing', explanation: 'Temporary fasteners simplify maintenance.' },
      { question: 'Which metal joining process actually MELTS the parent base metal pieces themselves together?', options: ['Soft soldering', 'Riveting', 'Fusion welding', 'Brazing'], answer: 'Fusion welding', explanation: 'Soldering and brazing only melt filler alloys.' },
      { question: 'Which everyday repair commonly uses high-strength brazing with copper/silver rods?', options: ['Radio speaker wires', 'Air-conditioner/fridge copper refrigerant pipes', 'Cardboard boxes', 'Wood doors'], answer: 'Air-conditioner/fridge copper refrigerant pipes', explanation: 'Forms leak-proof high-pressure joints.' },
    ],
  },
  {
    id: 'ng-basic-tech-t2-s8',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'Second Term',
    order: 16,
    title: 'Orthographic Projection Intro',
    summary: 'Flattening 3D blocks onto 2D paper views (Front, End/Side, Plan) using projection lines, 45° mitre line transfer, and First-Angle vs Third-Angle basics.',
    readMinutes: 12,
    introduction:
      'A single photograph hides the back, underside, and exact measurements of a machine part! **Orthographic projection** solves this by placing flat straight-on **Front, Side, and Top (Plan)** views aligned cleanly so carpenters and machinists build 3D parts to the exact millimetre!',
    definitions: [
      { term: 'Orthographic Projection', meaning: '2D drawing showing a 3D object from perpendicular straight-on angles (**zero perspective distortion**!).' },
      { term: 'Front Elevation', meaning: 'View looking squarely at the main face of the object (shows **Length × Height**).' },
      { term: 'Plan (Top View)', meaning: 'View looking straight DOWN onto the object from above (shows **Length × Width**).' },
      { term: 'End (Side) Elevation', meaning: 'View looking squarely at the left or right end (shows **Width × Height**).' },
      { term: 'First-Angle Projection (Standard in Nigeria/UK)', meaning: 'Object sits between viewer and paper: **Plan sits BELOW Front**; **Left End sits on RIGHT**!' },
      { term: 'Third-Angle Projection (US)', meaning: 'Paper sits between viewer and object: **Plan sits ABOVE Front**; **Right End sits on RIGHT**!' },
    ],
    formulas: [
      { label: 'Core Alignment Rule (Never Violate!)', expression: 'Plan width ALWAYS aligns directly with Front length!  |  Front height ALWAYS aligns level with End height!', notes: 'Use a faint **45° transfer line** to project exact widths neatly from Plan across into End Elevation!' },
    ],
    notes: [
      'Always include the standard **First-Angle OR Third-Angle projection symbol** inside your Title Block—without it, machinists can accidentally build a mirror-image part backwards!',
    ],
    sections: [
      {
        heading: 'How to Think Like a Camera Box',
        paragraphs: [
          'Imagine standing inside a clear glass cube holding a wooden L-block. Walk squarely in front, trace its flat outline (**Front**). Climb overhead, look straight down (**Plan**). Step sideways (**End**). Unfold the glass box flat!',
        ],
      },
      {
        heading: 'Hidden Detail Dashed Lines',
        paragraphs: [
          'If a hole or step sits invisible behind the solid front wall, do NOT leave it blank—draw crisp **thin short-dashed lines** aligned directly across from where the groove appears on the Plan or End view!',
        ],
      },
    ],
    typesList: [
      { name: 'Front Elevation', description: 'Main face showing Length & Height.' },
      { name: 'Plan View', description: 'Top-down view showing Length & Width.' },
      { name: 'End Elevation', description: 'Side face showing Width & Height.' },
    ],
    characteristics: [
      'Every dimension is projected using faint 2H construction lines—zero guessing!',
      'Space equal clean gaps (~15–20 mm) between Front, Plan, and End views.',
    ],
    advantages: [
      'Zero perspective shrinking lets factories read true exact millimetre sizes off paper.',
    ],
    disadvantages: [
      'Takes practice to visualize 3D shapes mentally from flat 2D projections.',
    ],
    table: {
      title: 'First-Angle vs Third-Angle Layout',
      headers: ['View Position', 'First-Angle (WAEC/Nigeria)', 'Third-Angle'],
      rows: [
        ['Where is the Plan?', 'BELOW Front Elevation', 'ABOVE Front Elevation'],
        ['View from LEFT side sits:', 'On the RIGHT of Front', 'On the LEFT of Front'],
        ['View from RIGHT side sits:', 'On the LEFT of Front', 'On the RIGHT of Front'],
      ],
    },
    diagram: {
      title: 'First-Angle Projection Layout',
      ascii:
        '   ┌──────────┐   ┌──────────┐\n' +
        '   │  FRONT   │──►│ LEFT END │  (Heights align straight!)\n' +
        '   └────┬─────┘   └────▲─────┘\n' +
        '        ▼              │ (45° transfer)\n' +
        '   ┌──────────┐        │\n' +
        '   │   PLAN   ├────────┘        (Below Front!)',
      description: 'Straight projection lines lock Front, Plan, and End views mathematically together.',
    },
    workedExamples: [
      {
        problem: 'A simple rectangular solid block measures **60 mm long × 30 mm wide × 40 mm high**. Give the exact rectangle dimensions drawn for its Front, Plan, and End views.',
        steps: [
          'Front Elevation (Length × Height) = 60 mm × 40 mm.',
          'Plan View (Length × Width) = 60 mm × 30 mm.',
          'End Elevation (Width × Height) = 30 mm × 40 mm.',
        ],
        answer: 'Front: 60×40 mm | Plan: 60×30 mm | End: 30×40 mm.',
      },
    ],
    keyPoints: [
      'Orthographic projection draws perpendicular 2D Front, Plan, and End views with exact lengths.',
      'In First-Angle projection (common in Nigeria), the **Plan sits BELOW the Front**.',
      'Use faint 45° lines to transfer exact Plan widths horizontally into End views.',
    ],
    topicSummary: 'Aligned Front, Plan, and End projections paired with clear projection symbols translate 3D parts flawlessly onto 2D paper.',
    practiceQuestions: [
      { question: 'In FIRST-ANGLE orthographic projection (widely taught in Nigeria), where is the Plan (top view) drawn?', options: ['ABOVE the Front view', 'BELOW the Front view', 'Inside the Title Block', 'On the back page'], answer: 'BELOW the Front view', explanation: 'Object sits between viewer and drawing plane.' },
      { question: 'Which two dimensions of a 3D block appear on its PLAN (top-down) view?', options: ['Height & Width', 'Length & Height', 'Length & Width', 'Volume & Mass'], answer: 'Length & Width', explanation: 'Top view looks down past height.' },
      { question: 'What line angle transfers exact widths neatly from Plan across into End Elevation?', options: ['30°', '45° mitre line', '60°', '75°'], answer: '45° mitre line', explanation: 'Reflects horizontal projection lines cleanly vertical.' },
      { question: 'A solid brick is 80 mm long, 40 mm wide, and 25 mm high. Size of its Front Elevation (L × H) is:', options: ['40 × 25 mm', '80 × 40 mm', '80 × 25 mm', '80 × 80 mm'], answer: '80 × 25 mm', explanation: 'Shows Length and Height.' },
      { question: 'How are internal holes or back grooves hidden behind solid front walls represented in orthographic views?', options: ['Erased completely', 'Thin short-dashed hidden detail lines', 'Red wavy lines', 'Bold triangles'], answer: 'Thin short-dashed hidden detail lines', explanation: 'Alerts builders to unseen internal geometry.' },
      { question: 'Why must a projection symbol ALWAYS sit inside the Title Block?', options: ['Decoration', 'Tells the builder instantly whether First-Angle or Third-Angle layout was used', 'Shows price', 'Replaces scale'], answer: 'Tells the builder instantly whether First-Angle or Third-Angle layout was used', explanation: 'Prevents building reversed mirror-image parts.' },
    ],
  },
];
