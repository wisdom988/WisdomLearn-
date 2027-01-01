import type {ExtraSubjectTopic} from '../../types';

export const WOODWORK_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-woodwork-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'Second Term',
    order: 9,
    title: 'Saws: Rip, Crosscut, Tenon & Coping',
    summary: 'Tooth geometry of rip vs crosscut handsaws, precision backsaws, curve-cutting coping saws, and kerf control.',
    readMinutes: 12,
    introduction:
      'Every woodworking cut behaves differently depending on whether teeth slice across fibres or chisel along them. Using the correct hand saw tooth shape makes cuts faster, cleaner, and far less tiring.',
    definitions: [
      { term: 'Rip Saw', meaning: 'A coarse hand saw with chisel-shaped teeth designed to cut parallel to wood grain.' },
      { term: 'Crosscut Saw', meaning: 'A hand saw with knife-bevelled fleam teeth designed to slice cleanly across wood grain.' },
      { term: 'Tenon Saw (Backsaw)', meaning: 'A fine-toothed short saw stiffened with a brass or steel spine for exact joinery cuts.' },
      { term: 'Coping Saw', meaning: 'A deep U-frame saw holding a narrow replaceable blade for tight internal curves and scrollwork.' },
      { term: 'Kerf', meaning: 'The narrow slot width carved out of the timber by the thickness and set of saw teeth.' },
      { term: 'Set', meaning: 'Alternating slight outward bending of saw teeth so the blade moves freely without binding in wood.' },
    ],
    notes: [
      'Always saw on the waste side of your knife line so final joints fit tightly.',
      'Higher TPI (teeth per inch) produces smoother edges but cuts more slowly.',
    ],
    sections: [
      {
        heading: 'How Tooth Geometry Matches Wood Grain',
        paragraphs: [
          'Rip teeth act like a row of tiny vertical chisels scooping out long wood shavings with minimal side bevel. Crosscut teeth are filed at sharp bevel angles like twin rows of tiny knife points that sever tough side-by-side fibres cleanly before dislodging the chip.',
        ],
      },
      {
        heading: 'Sawing Posture & Accuracy',
        paragraphs: [
          'Align your eye, shoulder, elbow, and saw blade in one vertical plane. Use gentle starting pull strokes guided by your thumb knuckle, let the weight of the saw cut downward, and ease off pressure on the final strokes to prevent exit tear-out.',
        ],
      },
    ],
    typesList: [
      { name: 'Rip Saw (4–6 TPI)', description: 'Rapid cuts lengthwise down solid planks.' },
      { name: 'Crosscut Saw (8–10 TPI)', description: 'Cutting boards across grain to rough length.' },
      { name: 'Tenon & Dovetail Saws (12–16 TPI)', description: 'Stiff-backed saws for crisp joint cheeks and shoulders.' },
      { name: 'Coping & Bow Saws', description: 'Narrow blades for curved shapes and fretwork.' },
    ],
    characteristics: [
      'Saw teeth alternate outward (left/right set) to cut a kerf wider than the blade plate.',
      'Hardpoint disposable blades stay sharp long; traditional blades can be re-filed.',
    ],
    advantages: [
      'Zero electricity needed and quiet precision for custom hand-cut joinery.',
      'Low setup time for single quick cuts.',
    ],
    disadvantages: [
      'Manual sawing across thick hardwood requires steady stamina and technique.',
    ],
    table: {
      title: 'Woodworking Hand Saws Guide',
      headers: ['Saw Type', 'Typical TPI', 'Cut Direction', 'Best Use'],
      rows: [
        ['Rip Saw', '4 – 6', 'Along grain', 'Resawing thick boards lengthwise'],
        ['Crosscut Saw', '8 – 10', 'Across grain', 'Cutting planks to rough length'],
        ['Tenon Saw', '12 – 14', 'Across/along fine', 'Joint shoulders, cheeks, mitres'],
        ['Coping Saw', '15 – 24', 'Tight curves', 'Interior scrolls & scribed mouldings'],
      ],
    },
    diagram: {
      title: 'Rip vs. Crosscut Tooth Action',
      ascii:
        '  Rip Tooth (Chisel):       Crosscut Tooth (Knife):\n' +
        '    │╲   │╲   │╲              ╱╲   ╱╲   ╱╲\n' +
        '    │ ╲  │ ╲  │ ╲            ╱  ╲ ╱  ╲ ╱  ╲\n' +
        '  (Scoops along grain)      (Slices across fibres)',
      description: 'Rip teeth chisel forward; crosscut teeth sever fibres cleanly on alternating bevels.',
    },
    workedExamples: [
      {
        problem: 'A 1,200 mm plank must be crosscut into 4 equal shelf lengths. If each saw kerf wastes 2 mm, calculate the exact length of each shelf.',
        steps: [
          'Number of cuts needed for 4 pieces = 3 cuts.',
          'Total kerf loss = 3 × 2 mm = 6 mm.',
          'Remaining usable length = 1,200 − 6 = 1,194 mm.',
          'Each shelf = 1,194 / 4 = 298.5 mm.',
        ],
        answer: '298.5 mm each.',
      },
    ],
    keyPoints: [
      'Rip saws cut along grain; crosscut saws cut across grain.',
      'Saw teeth are set outward slightly to stop the blade from binding.',
      'Cut on the waste side of your scribed knife line.',
    ],
    topicSummary: 'Matching saw tooth geometry, TPI, and stance to grain direction yields clean, effortless cuts.',
    practiceQuestions: [
      { question: 'Which saw is designed with chisel-like teeth for cutting along the grain?', options: ['Rip saw', 'Coping saw', 'Crosscut saw', 'Hacksaw'], answer: 'Rip saw', explanation: 'Rip teeth scoop lengthwise shavings efficiently.' },
      { question: 'What is the purpose of saw tooth "set"?', options: ['To decorate the blade', 'To widen the kerf slightly so the plate does not bind', 'To soften wood', 'To rust-proof teeth'], answer: 'To widen the kerf slightly so the plate does not bind', explanation: 'Alternating set creates clearance for the blade body.' },
      { question: 'Why does a tenon saw carry a heavy brass or steel back spine?', options: ['For balance only', 'To keep the thin blade rigid for straight joinery cuts', 'To measure angles', 'To hold spare pins'], answer: 'To keep the thin blade rigid for straight joinery cuts', explanation: 'The stiff spine stops thin blades flexing.' },
      { question: 'Which saw cuts tight interior circular scrollwork?', options: ['Rip saw', 'Coping saw', 'Panel saw', 'Log saw'], answer: 'Coping saw', explanation: 'Its narrow removable blade threads through pilot holes.' },
      { question: 'How many saw cuts separate one board into 5 pieces?', options: ['3', '4', '5', '6'], answer: '4', explanation: 'n pieces require n − 1 cuts.' },
      { question: 'On which side of a layout line must you cut?', options: ['Dead centre', 'The waste side', '10 mm inside good piece', 'Randomly'], answer: 'The waste side', explanation: 'Keeping the line ensures exact finished dimensions.' },
    ],
  },
  {
    id: 'sss-woodwork-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'Second Term',
    order: 10,
    title: 'Planes: Jack, Smoothing & Block',
    summary: 'Anatomy of a bench plane, blade setting, flattening with a jack plane, final smoothing, and end-grain trimming.',
    readMinutes: 12,
    introduction:
      'A well-tuned hand plane turns rough sawn timber into flat, glass-smooth surfaces without sanding dust. Mastering blade depth, cap-iron setup, and grain direction separates confident cabinetmakers from frustrated beginners.',
    definitions: [
      { term: 'Jack Plane (No. 5)', meaning: 'A medium-length versatile bench plane used for initial flattening and trueing boards.' },
      { term: 'Smoothing Plane (No. 4)', meaning: 'A short bench plane taking paper-thin final shavings for a glossy surface.' },
      { term: 'Block Plane', meaning: 'A compact low-angle one-handed plane built specifically for end-grain and chamfers.' },
      { term: 'Try/Jointer Plane (No. 7)', meaning: 'A long heavy plane engineered to straighten long edges dead flat for glue-ups.' },
      { term: 'Cap Iron (Chipbreaker)', meaning: 'A curved plate screwed atop the blade that curls and breaks shavings to prevent grain tear-out.' },
      { term: 'Sole', meaning: 'The flat bottom casting surface of a plane that rides across the timber.' },
    ],
    notes: [
      'If the plane tears fibres up ("tear-out"), reverse the board and plane in the opposite direction—with the grain.',
      'Lay planes down on their sides on the bench to protect the razor edge from hitting stray nails or dust.',
    ],
    sections: [
      {
        heading: 'Parts & Tuning of a Bailey-Style Bench Plane',
        paragraphs: [
          'Key parts include cast-iron sole, frog, cutting iron (blade), cap iron, lever cap, depth adjustment wheel, and lateral adjustment lever. Set the cap iron ~0.5–1 mm back from the cutting edge for smoothing hardwoods cleanly.',
        ],
      },
      {
        heading: 'Planing True & Checking with Winding Sticks',
        paragraphs: [
          'Apply downward pressure at the toe (front knob) entering the stroke, balanced pressure mid-board, and shift pressure to the heel exiting the stroke so ends stay crisp rather than rounded. Check twist using twin winding sticks across opposite ends.',
        ],
      },
    ],
    typesList: [
      { name: 'Jack Plane', description: 'First flattening plane bridging rough stock removal and truing.' },
      { name: 'Smoothing Plane', description: 'Final whisper-thin passes before finishing.' },
      { name: 'Low-Angle Block Plane', description: '12° bed angle slicing tough end-grain cleanly.' },
      { name: 'Rebate / Shoulder Plane', description: 'Open-sided planes cutting crisp steps and tenon shoulders.' },
    ],
    characteristics: [
      'Produces translucent ribbon shavings when properly honed and adjusted.',
      'Requires flat sole and tight mouth opening for difficult interlocked grain.',
    ],
    advantages: [
      'Leaves gleaming sheared wood cells far cleaner than sandpaper scratches.',
      'Zero airborne silica or MDF-like sanding dust.',
    ],
    disadvantages: [
      'Blades need frequent honing on oilstones or diamond plates.',
      'Interlocked tropical grain demands very tight mouth and sharp angle.',
    ],
    table: {
      title: 'Common Hand Planes & Bed Lengths',
      headers: ['Plane Name', 'Typical Size', 'Approx. Length', 'Primary Purpose'],
      rows: [
        ['Block Plane', 'Low-angle', '160 mm', 'End-grain, chamfers, small trim'],
        ['Smoothing Plane', 'No. 4', '245 mm', 'Final smooth surface finishing'],
        ['Jack Plane', 'No. 5', '355 mm', 'General flattening & dimensioning'],
        ['Jointer Plane', 'No. 7', '560 mm', 'Straightening long edges for panel joints'],
      ],
    },
    diagram: {
      title: 'Bench Plane Assembly Cross-Section',
      ascii:
        '      [Lever Cap]   [Blade + Cap Iron]    [Tote Handle]\n' +
        '            ╲          ╱                    ╭──╮\n' +
        '  [Knob]  ───╲────────╱─────────────────────┴──╯\n' +
        '  ═══╩════════┴──[Mouth]══════════════════════════ Sole',
      description: 'Lateral lever aligns the blade parallel to the mouth; depth wheel controls shaving thickness.',
    },
    workedExamples: [
      {
        problem: 'A plank is 28 mm thick and needs 4 mm removed evenly to reach 24 mm. If a jack plane removes 0.25 mm per full pass, how many passes are required?',
        steps: [
          'Passes = Total depth / Removal per pass.',
          'Passes = 4 / 0.25 = 16 passes.',
        ],
        answer: '16 full-length passes.',
      },
    ],
    keyPoints: [
      'Plane downhill with the grain to prevent tear-out.',
      'Use a long jointer plane for straight glue edges and a short No. 4 for final smoothing.',
      'Rest bench planes on their sides when not cutting.',
    ],
    topicSummary: 'Choosing and tuning the right hand plane creates flat, crisp, glass-smooth surfaces with minimal sanding.',
    practiceQuestions: [
      { question: 'Which plane is longest and built for trueing straight edge joints?', options: ['Block plane', 'Smoothing plane', 'Jointer plane (No. 7)', 'Spokeshave'], answer: 'Jointer plane (No. 7)', explanation: 'Long soles bridge low spots without dipping.' },
      { question: 'What is the purpose of the cap iron (chipbreaker)?', options: ['To hold pencils', 'To curl and snap wood shavings preventing tear-out', 'To oil the sole', 'To widen the mouth'], answer: 'To curl and snap wood shavings preventing tear-out', explanation: 'It bends fibres sharply before splits run forward.' },
      { question: 'Which plane excels at trimming tough end-grain one-handed?', options: ['Jack plane', 'Low-angle block plane', 'Jointer plane', 'Plough plane'], answer: 'Low-angle block plane', explanation: 'Low bed angle slices end-grain fibres cleanly.' },
      { question: 'If tearing occurs along a planed face, what is the first fix?', options: ['Hit it with a hammer', 'Reverse the board direction and plane with the grain', 'Pour water on blade', 'Loosen lever cap'], answer: 'Reverse the board direction and plane with the grain', explanation: 'Planing opposite grain slopes shears rather than lifts fibres.' },
      { question: 'How should a tuned hand plane be placed on a workbench?', options: ['Blade down on concrete', 'Resting neatly on its side', 'Upside down on nails', 'Hanging by blade'], answer: 'Resting neatly on its side', explanation: 'Side storage shields the sharp edge from nicks.' },
      { question: 'How many 0.2 mm passes remove 2 mm of stock?', options: ['5', '10', '15', '20'], answer: '10', explanation: '2 / 0.2 = 10 passes.' },
    ],
  },
  {
    id: 'sss-woodwork-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'Second Term',
    order: 11,
    title: 'Chisels, Mallets & Boring Tools',
    summary: 'Firmer, bevel-edge, and mortise chisels, beech mallets, twist bits, brad-point bits, and safe paring habits.',
    readMinutes: 12,
    introduction:
      'Saws rough out the shape of a joint, while chisels and boring tools clean out crisp inner corners, deep mortise pockets, and accurate dowel holes. Always keep both hands behind the razor edge of a chisel.',
    definitions: [
      { term: 'Bevel-Edge Chisel', meaning: 'A slim-sided paring chisel designed to reach inside acute corners like dovetails.' },
      { term: 'Mortise Chisel', meaning: 'A thick, stiff-bladed chisel engineered to withstand heavy mallet blows when chopping deep holes.' },
      { term: 'Carpenter’s Mallet', meaning: 'A heavy hardwood mallet used to strike wooden chisel handles without splitting them.' },
      { term: 'Brad-Point Bit', meaning: 'A wood drill bit featuring a centre spur and twin cutting lips that score clean round holes.' },
      { term: 'Forstner Bit', meaning: 'A flat-bottomed boring bit producing wide, accurate, splinter-free blind holes for concealed hinges.' },
      { term: 'Paring', meaning: 'Shaving thin wood slices smoothly by hand pressure alone without a mallet.' },
    ],
    notes: [
      'Never hit a wooden chisel handle with a steel claw hammer—use a wooden mallet or rubber-faced hammer.',
      'Clamp scrap backing wood behind boards when drilling through-holes to prevent ugly exit blowout.',
    ],
    sections: [
      {
        heading: 'Selecting Chisels & Chopping Safety',
        paragraphs: [
          'Keep cutting edges honed razor-sharp at 25° primary bevel (30° micro-bevel). Sharp chisels cut predictably with light control; dull chisels demand excessive force and slip unpredictably.',
        ],
      },
      {
        heading: 'Drilling Clean Holes in Wood',
        paragraphs: [
          'Brad-point bits locate exact pencil crosshairs without wandering. Spade bits bore large rough holes in framing joists rapidly. Countersink bits recess screw heads flush with board faces.',
        ],
      },
    ],
    typesList: [
      { name: 'Bevel-Edge Chisel', description: 'Everyday cabinetmaking, paring tenon cheeks and dovetails.' },
      { name: 'Mortise Chisel', description: 'Deep chopping with a heavy rectangular cross-section.' },
      { name: 'Forstner & Hole Saw Bits', description: 'Wide blind recesses (35 mm cup hinges) and cable grommets.' },
    ],
    characteristics: [
      'Hardened high-carbon or chrome-vanadium steel blades hold keen edges.',
      'Angled mallet faces deliver square impact directly onto chisel handles.',
    ],
    advantages: [
      'Produces square recessed shoulders impossible with round drills alone.',
      'Forstner bits drill flat-bottomed pockets cleanly at any angle.',
    ],
    disadvantages: [
      'Slipped chisels cause deep cuts if hands stray ahead of the cutting edge.',
    ],
    table: {
      title: 'Wood Boring Bits Comparison',
      headers: ['Bit Type', 'Hole Quality', 'Typical Diameter', 'Best Use'],
      rows: [
        ['Brad-Point Bit', 'Very clean & accurate', '3 – 12 mm', 'Dowel joints & pilot holes'],
        ['Forstner Bit', 'Flat-bottomed & crisp', '15 – 50 mm', 'Kitchen cup hinges & blind holes'],
        ['Spade (Flat) Bit', 'Rough edges', '10 – 38 mm', 'Rough framing wire passages'],
        ['Countersink Bit', 'Conical recess', '6 – 16 mm', 'Flush seating of countersunk screws'],
      ],
    },
    diagram: {
      title: 'Correct Back-to-Front Chopping Approach',
      ascii:
        '  Halfway from Face 1 ──► [■■■■■■] ◄── Finish from Face 2\n' +
        '  (Prevents exit splintering on through-mortises)',
      description: 'Chopping halfway from each side guarantees crisp edges on both visible faces.',
    },
    workedExamples: [
      {
        problem: 'A hinge cup requires a 12 mm deep hole drilled into an 18 mm thick door. How much solid wood remains behind the hinge cup?',
        steps: [
          'Remaining thickness = 18 mm − 12 mm = 6 mm.',
        ],
        answer: '6 mm of solid door thickness remains.',
      },
    ],
    keyPoints: [
      'Keep both hands behind a chisel’s cutting edge at all times.',
      'Strike wooden chisel handles only with a hardwood mallet.',
      'Use scrap backing blocks or drill halfway from both sides to eliminate tear-out.',
    ],
    topicSummary: 'Proper chisels, mallets, and specialized drill bits yield razor-clean mortises and splinter-free holes.',
    practiceQuestions: [
      { question: 'Which chisel reaches cleanly into tight dovetail corners?', options: ['Bevel-edge chisel', 'Cold chisel', 'Bolster chisel', 'Brick chisel'], answer: 'Bevel-edge chisel', explanation: 'Slanted side edges fit acute dovetail angles.' },
      { question: 'Why strike wood-handled chisels with a hardwood mallet?', options: ['Quieter sound', 'Prevents mushrooming or splitting the wooden handle', 'Lighter weight', 'Costs more'], answer: 'Prevents mushrooming or splitting the wooden handle', explanation: 'Wood absorbs shock gently.' },
      { question: 'Which bit drills a flat-bottomed 35 mm hole for cabinet cup hinges?', options: ['Spade bit', 'Forstner bit', 'Mason bit', 'Twist steel bit'], answer: 'Forstner bit', explanation: 'Forstner rims shear smooth flat pockets.' },
      { question: 'Where must both hands stay when paring wood with a chisel?', options: ['One holding ahead of edge', 'Both strictly behind the cutting edge', 'On the workpiece edge', 'Anywhere comfortable'], answer: 'Both strictly behind the cutting edge', explanation: 'Prevents accidental stabbing if chisel slips.' },
      { question: 'What stops tear-out when drilling a through-hole?', options: ['High pressure push', 'Clamping scrap backing behind the board', 'Blunt bit', 'Dry hammering'], answer: 'Clamping scrap backing behind the board', explanation: 'Sacrificial backing supports exiting wood fibres.' },
      { question: 'Typical primary grinding angle for a woodworking chisel is:', options: ['5°', '25°', '60°', '85°'], answer: '25°', explanation: '25° primary with a 30° micro-bevel balances sharpness and edge life.' },
    ],
  },
  {
    id: 'sss-woodwork-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'Second Term',
    order: 12,
    title: 'Basic Wood Joints (Butt, Halving, Mitre)',
    summary: 'Carcase, frame, and corner joints: butt, rebated, half-lap/halving, housing/dado, bridle, and reinforced mitre joints.',
    readMinutes: 13,
    introduction:
      'Strong woodworking joints turn simple boards into rigid tables, bookshelves, boxes, and picture frames. Simple joints like butt, halving, housing, and mitre form the essential stepping stones before complex mortise-and-tenon work.',
    definitions: [
      { term: 'Butt Joint', meaning: 'Simplest joint where one board end meets another squarely without interlocking cuts.' },
      { term: 'Halving (Half-Lap) Joint', meaning: 'Two members recessed to half their thickness each so they interlock flush.' },
      { term: 'Housing (Dado) Joint', meaning: 'A rectangular trench cut across a side panel receiving the full end of a shelf.' },
      { term: 'Mitre Joint', meaning: 'Two members cut at equal opposite angles (typically 45°) forming a neat hidden corner.' },
      { term: 'Rebate (Rabbet) Joint', meaning: 'An L-shaped step cut along a board edge to hold drawer bottoms or cabinet backs.' },
      { term: 'Long-Grain Glue Bond', meaning: 'The strongest wood glue joint where fibres run parallel along both mating faces.' },
    ],
    notes: [
      'Pure end-grain butt joints are weak because glue soaks into open pores like straws; always reinforce with screws, dowels, or splines.',
      'Mitre joints hide ugly end-grain on picture frames and trim mouldings.',
    ],
    sections: [
      {
        heading: 'Choosing Basic Structural Joints',
        paragraphs: [
          'Use half-lap (halving) joints for flush timber cross-frames, mirror brackets, and lightweight garden gates—they deliver generous long-grain glue area. Use housing joints to support heavy library shelves against downward load.',
        ],
      },
      {
        heading: 'Strengthening Mitre & Butt Corners',
        paragraphs: [
          'A mitred picture frame looks clean from the front yet pops open easily under knock loads. Inserting glued hardwood splines, loose biscuits, or V-nails dramatically boosts corner resistance.',
        ],
      },
    ],
    typesList: [
      { name: 'Tee & Cross Halving', description: 'Flush overlapping frame joints offering broad gluing surface.' },
      { name: 'Stopped & Through Housing', description: 'Cabinet shelf support preventing sagging or pulling loose.' },
      { name: 'Splined Mitre', description: 'Picture-frame corner hiding end-grain with added diagonal strength.' },
    ],
    characteristics: [
      'Quick to mark out and execute using basic saws and chisels.',
      'Good visual neatness when shoulders fit tightly.',
    ],
    advantages: [
      'Halving joints lay flush without protruding faces.',
      'Housing joints locate shelves accurately before clamping.',
    ],
    disadvantages: [
      'Unreinforced butt and mitre joints break easily under racking loads.',
    ],
    table: {
      title: 'Basic Wood Joints Strength & Uses',
      headers: ['Joint Name', 'Cut Shape', 'Strength Rating', 'Common Use'],
      rows: [
        ['Butt Joint', 'Flat 90° contact', 'Low (needs fasteners)', 'Simple crates, nail-framed boxes'],
        ['Half-Lap (Halving)', 'Half thickness each', 'Medium–High', 'Cross frames, gate braces, stands'],
        ['Housing (Dado)', 'Slot across face', 'High vertical load', 'Bookshelves, wardrobe dividers'],
        ['Mitre (45°)', 'Bevelled corner', 'Low (boost w/ spline)', 'Picture frames, door architraves'],
      ],
    },
    diagram: {
      title: 'Cross Halving Joint Interlock',
      ascii:
        '   ┌─────┐   ┌─────┐         ┌───────────┐\n' +
        '   │     │   │  ▼  │   ──►   │   FLUSH   │\n' +
        '  ─┴──┬──┴───┴──┬──┴─        │   CROSS   │\n' +
        '      └─────────┘            └───────────┘',
      description: 'Each board loses exactly half its depth so both surfaces finish completely flush.',
    },
    workedExamples: [
      {
        problem: 'Two 40 mm thick timbers are joined using a cross-halving joint. How deep should each shoulder notch be cut?',
        steps: [
          'For a flush fit, cut exactly half of total thickness.',
          'Depth = 40 mm / 2 = 20 mm on each member.',
        ],
        answer: '20 mm deep on each piece.',
      },
    ],
    keyPoints: [
      'Half-lap joints interlock flush and give large long-grain glue area.',
      'Housing joints carry vertical shelf loads reliably.',
      'Always reinforce end-grain butt and mitre joints with dowels, splines, or fasteners.',
    ],
    topicSummary: 'Basic framing, shelf, and trim joints balance speed, neatness, and mechanical joint strength.',
    practiceQuestions: [
      { question: 'Which joint hides exposed end-grain on picture frames?', options: ['Butt joint', 'Mitre joint', 'Cross halving', 'Dado joint'], answer: 'Mitre joint', explanation: '45° bevels conceal end-grain cleanly.' },
      { question: 'What joint forms a trench across a side wall to carry a bookshelf?', options: ['Rebate', 'Housing (dado)', 'Mitre', 'Scarf'], answer: 'Housing (dado)', explanation: 'Trench shoulders take downward shelf weight.' },
      { question: 'On 36 mm timber, how deep is each notch of a flush halving joint?', options: ['9 mm', '12 mm', '18 mm', '24 mm'], answer: '18 mm', explanation: 'Half of 36 mm equals 18 mm.' },
      { question: 'Why are plain end-grain butt joints weak with glue alone?', options: ['Glue evaporates', 'Open end-grain pores starve the joint of adhesive', 'Wood melts', 'Air leaks out'], answer: 'Open end-grain pores starve the joint of adhesive', explanation: 'End-grain absorbs glue instead of forming a surface film.' },
      { question: 'Which joint uses an L-shaped edge step to recess cabinet backs?', options: ['Rebate (rabbet)', 'Dovetail', 'Bridle', 'Scarf'], answer: 'Rebate (rabbet)', explanation: 'Rebates seat back panels neatly flush.' },
      { question: 'What adds diagonal strength to a 45° mitre corner?', options: ['Soap', 'Hardwood splines', 'Chalk', 'Talc'], answer: 'Hardwood splines', explanation: 'Splines bridge long-grain across the mitre line.' },
    ],
  },
  {
    id: 'sss-woodwork-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'Second Term',
    order: 13,
    title: 'Mortise-and-Tenon & Dovetail Joints',
    summary: 'Precision structural frame joints (through, stub, wedged, haunched mortise-and-tenon) and interlocking drawer dovetails.',
    readMinutes: 14,
    introduction:
      'Mortise-and-tenon and dovetail joints are the hallmarks of heirloom furniture making. Tables, chairs, doors, and heavily loaded drawers survive generations because these interlocking geometries resist pulling, twisting, and racking forces naturally.',
    definitions: [
      { term: 'Mortise', meaning: 'A rectangular socket or hole chopped cleanly into a timber rail or leg.' },
      { term: 'Tenon', meaning: 'A projecting tongue shaped to fit snugly inside a matching mortise.' },
      { term: 'Haunched Tenon', meaning: 'A tenon featuring a small stepped stub that stops door rails from twisting in grooves.' },
      { term: 'Through Dovetail', meaning: 'Interlocking wedge-shaped pins and tails visible on both sides of a box corner.' },
      { term: 'Lapped (Half-Blind) Dovetail', meaning: 'A drawer-front dovetail hidden from the front face while resisting pulling force.' },
      { term: 'One-Third Rule', meaning: 'Proportion rule setting tenon thickness equal to roughly one-third of timber thickness.' },
    ],
    notes: [
      'Classic dovetail slopes use 1:6 in softwoods and 1:8 in dense hardwoods.',
      'A dry test-fit before gluing checks shoulders sit tight with zero rocking or forced gaps.',
    ],
    sections: [
      {
        heading: 'Proportional Layout of Mortise & Tenon',
        paragraphs: [
          'Making a tenon too thick weakens the mortise cheeks; making it too thin weakens the tenon itself. Following the one-third rule balances both parts symmetrically.',
        ],
      },
      {
        heading: 'Why Dovetails Resist Drawer Pulls',
        paragraphs: [
          'Every time a drawer slides open, pulling force tries to yank the drawer front off the side panels. Angled flared tails mechanically lock behind matching pins so the joint cannot pull apart even if glue weakens.',
        ],
      },
    ],
    typesList: [
      { name: 'Through & Wedged M&T', description: 'Wedges spread tenon ends in flared mortises for unbreakable bench legs.' },
      { name: 'Stub / Blind M&T', description: 'Tenon stops inside a blind mortise to hide end-grain neatly on chair legs.' },
      { name: 'Half-Blind Dovetail', description: 'Hidden front grain with mechanical pull-resistance for quality drawers.' },
    ],
    characteristics: [
      'Mechanical self-locking strength even under continuous cyclic load.',
      'Generous side-grain glue contact along cheeks.',
    ],
    advantages: [
      'Longest-lasting framing and drawer joints in traditional furniture.',
      'Adds visual craftsmanship prestige to exposed hardwood corners.',
    ],
    disadvantages: [
      'Demands accurate layout, careful chiselling, and longer build time.',
    ],
    table: {
      title: 'Dovetail Slope & Joint Proportions',
      headers: ['Joint Parameter', 'Standard Guideline', 'Reason'],
      rows: [
        ['Tenon thickness', '1/3 of timber thickness', 'Balances strength of cheeks and tenon'],
        ['Hardwood dovetail slope', '1 : 8 (~7°)', 'Resists pulling without snapping brittle short-grain'],
        ['Softwood dovetail slope', '1 : 6 (~9.5°)', 'Provides stronger wedge grip in softer wood'],
      ],
    },
    diagram: {
      title: 'Mortise-and-Tenon Interlock',
      ascii:
        '   ┌───────┐         ┌────────┐\n' +
        '   │  ┌─┐  │         │  ┌──┐  │\n' +
        '   │  │ │  │   ◄──   ├──┤  │  │  (1/3 thickness tenon)\n' +
        '   │  └─┘  │         │  └──┘  │\n' +
        '   └───────┘         └────────┘\n' +
        '    Mortise            Tenon',
      description: 'The projecting tenon locks inside the mortise socket to resist racking and torsion.',
    },
    workedExamples: [
      {
        problem: 'A chair leg measures 45 mm thick. Using the one-third rule, calculate the ideal tenon thickness and resulting cheek thickness on each side.',
        steps: [
          'Tenon thickness = 45 / 3 = 15 mm.',
          'Each outer cheek = (45 − 15) / 2 = 15 mm.',
        ],
        answer: '15 mm tenon with two 15 mm cheeks.',
      },
    ],
    keyPoints: [
      'Cut tenons to one-third of rail thickness for balanced cheek strength.',
      'Dovetails mechanically resist drawer pull-out forces.',
      'Use 1:8 slope for hardwoods and 1:6 slope for softwoods.',
    ],
    topicSummary: 'Interlocking mortise-and-tenon and dovetail joints provide heirloom structural strength and mechanical resistance.',
    practiceQuestions: [
      { question: 'By the one-third rule, what tenon thickness suits a 36 mm thick rail?', options: ['6 mm', '12 mm', '18 mm', '24 mm'], answer: '12 mm', explanation: '36 / 3 = 12 mm.' },
      { question: 'Which joint hides end-grain at the front of a strong drawer?', options: ['Butt joint', 'Half-blind dovetail', 'Through halving', 'Simple nail'], answer: 'Half-blind dovetail', explanation: 'Pin tails stop inside the front board.' },
      { question: 'What slope angle ratio is standard for hardwood dovetails?', options: ['1 : 2', '1 : 4', '1 : 8', '1 : 20'], answer: '1 : 8', explanation: 'Gentle angle prevents brittle edge chipping.' },
      { question: 'What extra stub prevents panel rails from twisting inside door stiles?', options: ['Haunch', 'Spline', 'Shim', 'Dowel'], answer: 'Haunch', explanation: 'Haunched tenons fill outer panel grooves.' },
      { question: 'Which joint best builds sturdy dining table leg aprons?', options: ['Plain mitre', 'Mortise-and-tenon', 'Edge butt', 'Tape'], answer: 'Mortise-and-tenon', explanation: 'Large side-grain glue area resists racking.' },
      { question: 'Why should joints be dry-fitted before spreading glue?', options: ['To dry wood', 'To check tight shoulders and squareness calmly before glue sets', 'To waste time', 'To dull blades'], answer: 'To check tight shoulders and squareness calmly before glue sets', explanation: 'Wet glue allows little adjustment time.' },
    ],
  },
  {
    id: 'sss-woodwork-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'Second Term',
    order: 14,
    title: 'Glues, Nails, Screws & Fittings',
    summary: 'Wood adhesives (PVA, epoxy, polyurethane), wire/panel nails, wood screws, pilot holes, and hinges/ironmongery.',
    readMinutes: 12,
    introduction:
      'Strong adhesives, properly sized screws, and reliable metal hinges convert raw joinery into working furniture. Knowing the open time, moisture rating, and pilot-hole size stops split edges and jammed cabinet doors.',
    definitions: [
      { term: 'PVA Glue', meaning: 'Polyvinyl Acetate white or yellow wood glue; strong, safe, water-based adhesive for indoor furniture.' },
      { term: 'Epoxy Adhesive', meaning: 'A two-part resin-and-hardener glue capable of gap filling and waterproof bonding.' },
      { term: 'Pilot Hole', meaning: 'A pre-drilled guide hole sized slightly smaller than a screw thread core to stop timber splitting.' },
      { term: 'Clearance Hole', meaning: 'A hole drilled through the upper board matching screw shank diameter so threads pull the lower piece tightly.' },
      { term: 'Dovetail / Butt Hinge', meaning: 'A folding metal pivot joining doors or lids to frames.' },
      { term: 'Open Time', meaning: 'The working period after spreading glue before pieces must be clamped together.' },
    ],
    notes: [
      'Use D3/D4 exterior-rated PVA or epoxy for outdoor doors and kitchen worktops.',
      'Rub dry soap or beeswax onto steel screw threads to ease driving into dense hardwoods like Iroko.',
    ],
    sections: [
      {
        heading: 'Adhesive Selection',
        paragraphs: [
          'PVA cures clear and cleans easily with a damp rag while wet, delivering bonds stronger than the surrounding wood across tight long-grain joints. Polyurethane foams slightly for damp timber, while two-part epoxy bridges loose gaps and bonds metal inserts.',
        ],
      },
      {
        heading: 'Nails, Screws & Hardware',
        paragraphs: [
          'Wire nails grip quickly in rough carpentry, oval brads hide neatly inside trim, and screws provide far greater pull-out strength plus easy disassembly. Concealed Euro cup hinges allow three-way adjustment on modern wardrobes.',
        ],
      },
    ],
    typesList: [
      { name: 'PVA (D2 Indoor / D3–D4 Exterior)', description: 'Everyday cabinet and panel adhesive.' },
      { name: 'Contact Adhesive (Evostik)', description: 'Instant-bond glue for attaching Formica/HPL laminates.' },
      { name: 'Flat-Head & Round-Head Screws', description: 'Countersunk flush vs proud decorative clamping.' },
    ],
    characteristics: [
      'Proper clamping pressure expels air and creates thin continuous glue lines.',
      'Screws require clearance hole + pilot hole + countersink for flush professional finish.',
    ],
    advantages: [
      'Modern wood glues outperform nails in long-term racking durability.',
      'Adjustable concealed hinges simplify site installation.',
    ],
    disadvantages: [
      'Squeezed-out dried PVA blocks wood stain absorption if not wiped clean.',
    ],
    table: {
      title: 'Common Woodworking Adhesives',
      headers: ['Adhesive', 'Water Resistance', 'Gap Filling', 'Typical Use'],
      rows: [
        ['Standard PVA', 'Low (indoor)', 'Poor', 'Indoor chairs, tables, frames'],
        ['Exterior PVA (D3/D4)', 'High', 'Poor', 'Doors, windows, kitchen trim'],
        ['Contact Cement', 'Moderate', 'Poor', 'HPL laminates & leather veneers'],
        ['Two-Part Epoxy', 'Waterproof', 'Excellent', 'Outdoor repairs, metal-to-wood'],
      ],
    },
    diagram: {
      title: 'Three-Stage Wood Screw Drilling',
      ascii:
        '   ┌──────╲   ╱──────┐ ◄── Countersink (fits screw head)\n' +
        '   │       │ │       │ ◄── Clearance hole (top board)\n' +
        '  ─┴───────┴─┴───────┴─\n' +
        '           │ │         ◄── Narrow Pilot hole (bottom board)\n' +
        '           └─┘',
      description: 'Clearance hole lets the upper board slide tightly against the threaded lower board.',
    },
    workedExamples: [
      {
        problem: 'A screw has a shank diameter of 5 mm and a root (core) diameter of 3.2 mm. Specify the correct clearance and pilot drill sizes.',
        steps: [
          'Clearance hole in upper board matches outer shank = 5.0 mm.',
          'Pilot hole in hardwood lower board matches core ≈ 3.2 mm.',
        ],
        answer: '5.0 mm clearance hole; 3.2 mm pilot hole.',
      },
    ],
    keyPoints: [
      'Always wipe squeezed-out PVA glue before it dries to avoid blotchy stain marks.',
      'Drill clearance and pilot holes before screwing dense hardwoods.',
      'Select D3/D4 glue or epoxy for outdoor or damp exposures.',
    ],
    topicSummary: 'Proper adhesives, drilled screw joints, and durable ironmongery deliver long-lasting furniture assembly.',
    practiceQuestions: [
      { question: 'Which adhesive is ideal for gluing Formica laminates flat onto plywood?', options: ['Standard white PVA', 'Contact adhesive', 'Flour paste', 'Oil paint'], answer: 'Contact adhesive', explanation: 'Coated on both faces, it bonds instantaneously on contact.' },
      { question: 'Which wood glue handles gap-filling repairs and waterproof metal-wood bonds?', options: ['Two-part epoxy', 'Paper glue', 'Starch', 'D2 PVA'], answer: 'Two-part epoxy', explanation: 'Resin-hardener cures rigidly without shrinking.' },
      { question: 'Why drill a clearance hole in the top timber board?', options: ['For airflow', 'So screw threads pull both boards tightly without jacking apart', 'To weaken wood', 'For nail entry'], answer: 'So screw threads pull both boards tightly without jacking apart', explanation: 'Threads bite solely into the lower piece.' },
      { question: 'What happens if dried PVA squeeze-out remains on timber before staining?', options: ['Turns darker', 'Blocks stain creating light blotchy patches', 'Adds gloss', 'Kills termites'], answer: 'Blocks stain creating light blotchy patches', explanation: 'Sealed PVA repels penetrating wood stains.' },
      { question: 'What aids driving screws smoothly into tough Iroko?', options: ['Water', 'Dry bar soap or beeswax on threads', 'Fine sand', 'Cold vinegar'], answer: 'Dry bar soap or beeswax on threads', explanation: 'Wax lubricates threads and cuts friction.' },
      { question: 'What rating denotes moisture-resistant PVA for exterior joinery?', options: ['D1', 'D2', 'D3 / D4', 'A1'], answer: 'D3 / D4', explanation: 'European EN 204 waterproof wood glue classes.' },
    ],
  },
  {
    id: 'sss-woodwork-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'Second Term',
    order: 15,
    title: 'Wood Turning & Power Tools Intro',
    summary: 'Wood lathe parts, spindle vs faceplate turning, handheld power tools (jigsaw, circular saw, router, orbital sander), and safety.',
    readMinutes: 13,
    introduction:
      'Power tools and wood lathes multiply speed and repeatability in modern workshops. Turning table legs on a lathe or cutting decorative mouldings with a router requires understanding cutter speed, feed direction, and safe cord management.',
    definitions: [
      { term: 'Wood Lathe', meaning: 'A machine spinning timber rapidly between centres so sharp gouges shape round bowls, spindles, and legs.' },
      { term: 'Spindle Turning', meaning: 'Turning timber mounted lengthwise between headstock and tailstock for legs, balusters, and handles.' },
      { term: 'Faceplate Turning', meaning: 'Mounting wide short blanks flat on a screwed disc to hollow bowls and platters.' },
      { term: 'Router', meaning: 'A high-speed rotary power tool using shaped bits to cut edge profiles, grooves, and hinges.' },
      { term: 'Jigsaw', meaning: 'A reciprocating narrow-blade saw built to cut curves and interior cutouts in sheet boards.' },
      { term: 'Climb Cutting', meaning: 'Feeding timber in the same direction a cutter spins—risky because it can grab and yank the tool.' },
    ],
    notes: [
      'Always feed handheld routers against bit rotation so teeth bite smoothly under operator control.',
      'Check tool rest clearance (≤3 mm from workpiece) by hand-spinning the lathe before switching power on.',
    ],
    sections: [
      {
        heading: 'Lathe Safety & Core Turning Operations',
        paragraphs: [
          'Spindle gouges rough square blanks into smooth cylinders, skew chisels shave fine beading, and parting tools size diameters cleanly. Always remove chuck keys immediately and wear a full-face shield.',
        ],
      },
      {
        heading: 'Essential Handheld Power Tools',
        paragraphs: [
          'Cordless drill-drivers handle holes and screws everywhere; circular saws rip sheet goods rapidly along straight guides; random-orbit sanders eliminate swirl marks quickly prior to varnishing.',
        ],
      },
    ],
    typesList: [
      { name: 'Spindle Gouge & Skew Chisel', description: 'Primary cutting edges for decorative turned legs.' },
      { name: 'Plunge Router', description: 'Precise grooving, mortising, and rounded edge chamfers.' },
      { name: 'Random-Orbit Sander', description: 'Swirl-free rapid smoothing through progressive grits.' },
    ],
    characteristics: [
      'High RPM demands sharp bits and secure workpiece clamping.',
      'Always unplug or remove batteries before swapping blades or bits.',
    ],
    advantages: [
      'Dramatically cuts production time on repeating curves, grooves, and cylindrical parts.',
    ],
    disadvantages: [
      'Higher noise, dust output, and severe injury risk if mishandled.',
    ],
    table: {
      title: 'Common Woodworking Power Tools',
      headers: ['Power Tool', 'Primary Operation', 'Key Safety Rule'],
      rows: [
        ['Wood Lathe', 'Round legs, bowls, tool handles', 'Full-face shield; spin blank by hand first'],
        ['Circular Saw', 'Straight crosscuts & rips', 'Support sheet well; retracting guard clear'],
        ['Plunge Router', 'Grooves, rebates, profiles', 'Feed against cutter rotation direction'],
        ['Jigsaw', 'Curved sheet cuts', 'Clamp sheet flat; blade clears underside'],
      ],
    },
    diagram: {
      title: 'Main Parts of a Wood Lathe',
      ascii:
        '  [Headstock/Motor]──►[Drive Spur]═[Timber Blank]═[Live Centre]◄──[Tailstock]\n' +
        '                            ▲  [Tool Rest] (≤3 mm gap)\n' +
        '  ══════════════════════════╧════════════════════════════ Lathe Bed',
      description: 'Timber spins firmly clamped between headstock drive spur and tailstock live centre.',
    },
    workedExamples: [
      {
        problem: 'A lathe blank has diameter 150 mm (big bowl). Should spindle speed be set high (2,500 rpm) or low (600 rpm) when roughing out?',
        steps: [
          'Large diameters have very high rim speed: v = π × D × N.',
          'At 600 rpm: v ≈ 3.14 × 0.15 × 10 = 4.7 m/s (safe).',
          'At 2,500 rpm: imbalance causes violent vibration.',
        ],
        answer: 'Low speed (~600 rpm) during roughing out.',
      },
    ],
    keyPoints: [
      'Use low lathe speeds for large-diameter or out-of-balance blanks.',
      'Disconnect power/battery before changing any cutter bit or blade.',
      'Feed routers against cutter rotation to avoid dangerous grabs.',
    ],
    topicSummary: 'Wood lathes and handheld power tools boost workshop speed when combined with strict clamping and speed discipline.',
    practiceQuestions: [
      { question: 'Which turning setup makes deep salad bowls and round plates?', options: ['Spindle turning', 'Faceplate turning', 'Router milling', 'Jigsawing'], answer: 'Faceplate turning', explanation: 'Bowl blanks mount flat onto a screwed faceplate.' },
      { question: 'What maximum gap should sit between the lathe tool rest and wood blank?', options: ['50 mm', '25 mm', '3 mm', '100 mm'], answer: '3 mm', explanation: 'Tight gap prevents gouges wedging downward.' },
      { question: 'Always perform what action BEFORE changing a router bit or saw blade?', options: ['Increase speed', 'Unplug tool or remove battery pack', 'Apply varnish', 'Blow dust'], answer: 'Unplug tool or remove battery pack', explanation: 'Prevents accidental startup injuries.' },
      { question: 'Why wear a full-face shield during wood turning?', options: ['Stops glare', 'Guards face if a split blank flies off spinning centres', 'Blocks paint', 'Reduces noise'], answer: 'Guards face if a split blank flies off spinning centres', explanation: 'Exploding wood chunks hit at high speed.' },
      { question: 'Which tool excels at smooth curved cutouts in plywood?', options: ['Jigsaw', 'Jointer plane', 'Sash clamp', 'Marking gauge'], answer: 'Jigsaw', explanation: 'Narrow reciprocating blades navigate tight curves.' },
      { question: 'What happens if you climb-cut aggressively with a handheld router?', options: ['Cleaner polish', 'Tool grabs and lunges out of control', 'Stops spinning', 'Lowers heat'], answer: 'Tool grabs and lunges out of control', explanation: 'Always feed opposite the bit’s cutting sweep.' },
    ],
  },
  {
    id: 'sss-woodwork-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'Second Term',
    order: 16,
    title: 'Second Term Woodworking Project Planning',
    summary: 'Integrating layout, sawing, planing, mortising, gluing, and squareness checks into complete workshop projects.',
    readMinutes: 11,
    introduction:
      'Joining individual skills together—marking, sawing, planing, chiselling, and clamping—turns practice pieces into useful real furniture such as a small wooden stool, bookshelf, or tool caddy.',
    definitions: [
      { term: 'Job Plan', meaning: 'A step-by-step written sequence listing operations, tools, and checks needed to build a project.' },
      { term: 'Trial Assembly (Dry Fit)', meaning: 'Assembling every joint without glue first to verify fit, order of clamping, and squareness.' },
      { term: 'Racking', meaning: 'Sideways parallelogram distortion of a rectangular frame caused by loose joints or missing braces.' },
      { term: 'Winding Sticks', meaning: 'Twin perfectly straight strips placed across a board’s ends to reveal subtle spiral twist.' },
      { term: 'Flush', meaning: 'Two adjoining surfaces lying in the exact same flat plane with zero step.' },
      { term: 'Caul', meaning: 'A rigid scrap strip placed between clamps and panels to spread pressure evenly.' },
    ],
    notes: [
      'Always complete inside sanding and hard-to-reach corners before gluing a cabinet carcass together.',
    ],
    sections: [
      {
        heading: 'Logical Build Sequence',
        paragraphs: [
          'Good workshops follow a strict sequence: (1) Prepare stock to length, width, and thickness, (2) Mark face side/edge and layout lines, (3) Cut all mortises before tenons, (4) Dry-fit and trim tight shoulders, (5) Pre-sand inside faces, (6) Glue and clamp checking equal diagonals.',
        ],
      },
      {
        heading: 'Troubleshooting Out-of-Square Glue-Ups',
        paragraphs: [
          'If one diagonal measures longer than the other, shift a single sash clamp slightly across the long diagonal and tighten lightly until both diagonal measurements read equal, then leave undisturbed until adhesive cures fully.',
        ],
      },
    ],
    typesList: [
      { name: 'Pre-Glue Preparation', description: 'Staging clamps, cauls, wet rag, and mallet within arm’s reach.' },
      { name: 'Post-Glue Cleanup', description: 'Wiping wet squeeze-out immediately or shaving half-cured bead neatly.' },
    ],
    characteristics: [
      'Reduces panic and rushed mistakes once fast-setting wood glue starts curing.',
    ],
    advantages: [
      'Guarantees tight shoulders, square corners, and repeatable build quality.',
    ],
    disadvantages: [
      'Skipping dry-fit tests often locks permanent gaps inside cured frames.',
    ],
    table: {
      title: 'Standard Furniture Assembly Sequence',
      headers: ['Step', 'Operation', 'Verification Check'],
      rows: [
        ['1', 'Stock preparation', 'Check thickness, width, winding-stick flatness'],
        ['2', 'Marking out', 'Knife lines from face side & face edge'],
        ['3', 'Joint cutting', 'Mortises chopped first, then tenons fitted'],
        ['4', 'Dry fit & pre-sand', 'No gaps; inside faces smooth to 180 grit'],
        ['5', 'Glue-up & cure', 'Equal diagonals; zero dried glue drips'],
      ],
    },
    diagram: {
      title: 'Correcting a Racked Frame During Clamp-Up',
      ascii:
        '   ┌─────────────┐\n' +
        '   │╲     A     ╱│    If Diagonal A > Diagonal B:\n' +
        '   │  ╲       ╱  │    Place diagonal clamp across A\n' +
        '   │    ╲   ╱    │    and tighten lightly until A = B.\n' +
        '   └─────────────┘',
      description: 'Diagonal clamping aligns a racked rectangular frame dead square.',
    },
    workedExamples: [
      {
        problem: 'During glue-up of a 600 × 900 mm bookcase, diagonal A = 1,088 mm and diagonal B = 1,075 mm. Which corner pair must be pulled inward?',
        steps: [
          'Diagonal A (1,088 mm) is 13 mm longer than diagonal B.',
          'Pull the corners of diagonal A gently inward until both read ~1,082 mm.',
        ],
        answer: 'Diagonal A corners (long diagonal).',
      },
    ],
    keyPoints: [
      'Cut mortises before fitting matching tenons to them.',
      'Pre-sand internal surfaces before final glue-up.',
      'Stage clamps and check equal diagonals during every carcass assembly.',
    ],
    topicSummary: 'Disciplined job planning, dry fitting, and diagonal squareness checks make complete builds effortless.',
    practiceQuestions: [
      { question: 'Which joint part should traditionally be cut first?', options: ['Tenon cheeks', 'Mortise socket', 'Sandpaper strip', 'Final varnish'], answer: 'Mortise socket', explanation: 'It is easier to pare a tenon to fit a fixed mortise width.' },
      { question: 'Why pre-sand inside cabinet faces before gluing?', options: ['Faster glue drying', 'Corners become hard to reach cleanly once assembled', 'Removes moisture', 'Blunts chisels'], answer: 'Corners become hard to reach cleanly once assembled', explanation: 'Flat boards sand easily without cross-grain scratches.' },
      { question: 'What tool checks a wide tabletop board for spiral twist?', options: ['Winding sticks', 'Mallet', 'Spade bit', 'Sash clamp'], answer: 'Winding sticks', explanation: 'Sighting across twin sticks exaggerates any twist.' },
      { question: 'Diagonal A measures 906 mm and B measures 896 mm. What should you do?', options: ['Add water', 'Clamp lightly across diagonal A until A = B', 'Cut off legs', 'Wait overnight'], answer: 'Clamp lightly across diagonal A until A = B', explanation: 'Compressing the long diagonal squares corners.' },
      { question: 'What is the purpose of a wooden caul during clamping?', options: ['Measures angle', 'Spreads clamp force evenly across panel width', 'Holds pencils', 'Marks grain'], answer: 'Spreads clamp force evenly across panel width', explanation: 'Prevents bowing and bruised faces.' },
      { question: 'What must be staged before opening a glue bottle?', options: ['Paintbrush', 'All clamps, scrap pads, damp rag, and square', 'Sanding dust', 'Spare blades'], answer: 'All clamps, scrap pads, damp rag, and square', explanation: 'Eliminates scrambling before open time expires.' },
    ],
  },
];
