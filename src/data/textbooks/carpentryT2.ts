import type {ExtraSubjectTopic} from '../../types';

export const CARPENTRY_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-carpentry-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'Second Term',
    order: 9,
    title: 'Doors, Windows & Frames',
    summary: 'Architectural anatomy of timber doors, casement/sliding windows, structural frame rebates, weather drips, and Nigerian hardwood choices.',
    readMinutes: 12,
    introduction:
      'External doors and windows defend Nigerian buildings against driving monsoon rain, dust, insects, and intruders while inviting cool airflow and daylight inside. Precision frame construction ensures leaves hang square without jamming or leaking.',
    definitions: [
      { term: 'Door Frame (Casing)', meaning: 'Heavy outer structural timber (typically 50 × 100 or 50 × 150 mm) built into masonry openings to carry heavy external doors.' },
      { term: 'Jamb', meaning: 'The two vertical side posts of a door or window frame.' },
      { term: 'Head / Lintel Member', meaning: 'The horizontal top frame member uniting both jambs.' },
      { term: 'Sill / Threshold', meaning: 'The sloped bottom horizontal member shedding rainwater cleanly outside.' },
      { term: 'Rebate', meaning: 'A recessed step cut along jambs and heads so the closed door or window leaf seats snugly to block draughts and rain.' },
      { term: 'Throating (Drip Groove)', meaning: 'Narrow underside groove under window sills forcing rainwater to drip clear instead of soaking underneath into the wall.' },
    ],
    formulas: [
      { label: 'Standard Nigerian Room Door Size', expression: 'Width ≈ 750–900 mm (2.5–3 ft)  |  Height ≈ 2,050–2,100 mm (6.8–7 ft)', notes: 'Entrance doors are typically 900 mm wide; bathroom/toilet doors 680–750 mm.' },
    ],
    notes: [
      'Always slope window sills outward (~10–15°) with a drip throat groove underneath so tropical rain never wicks back into plastered blockwork!',
    ],
    sections: [
      {
        heading: 'Solid Panelled vs Flush vs Ledged Doors',
        paragraphs: [
          'Solid mahogany, iroko, or mansonia panelled doors suit entrances for durability and security. Hollow-core flush doors fit dry interior bedrooms cheaply, while ledged-and-braced doors suit utility stores and garden gates.',
        ],
      },
      {
        heading: 'Frames vs Linings',
        paragraphs: [
          'External doors need thick rebated solid frames (with lugs/anchors built into blocks). Internal lightweight doors use thinner flat door linings topped with nailed door stops and decorative architraves covering the wall-frame gap.',
        ],
      },
    ],
    typesList: [
      { name: 'Panelled Door', description: 'Stiles + rails framing raised solid wood panels (high security & prestige).' },
      { name: 'Flush Door', description: 'Smooth plywood/HDF skins glued over a lightweight honeycomb/timber core.' },
      { name: 'Casement Window', description: 'Side-hung hinged sash opening outward for maximum cross-ventilation.' },
      { name: 'Louvre / Sliding Window', description: 'Adjusts breeze or saves swing space along walkways.' },
    ],
    characteristics: [
      'Door frames must stand strictly plumb in both axes and square at the head.',
      'Add a weather bar and horn extensions on frames anchored into concrete blocks.',
    ],
    advantages: [
      'Properly weathered hardwood frames last decades and insulate rooms acoustically.',
    ],
    disadvantages: [
      'Poorly seasoned timber warps rapidly during alternating Harmattan dryness and wet seasons.',
    ],
    table: {
      title: 'Frame vs Lining Comparison',
      headers: ['Feature', 'Solid Door Frame', 'Internal Door Lining'],
      rows: [
        ['Location', 'External entrances & heavy doors', 'Dry interior rooms'],
        ['Typical Thickness', '50–75 mm × 100–150 mm', '32–38 mm × wall width'],
        ['Rebate Method', 'Solid machined rebate', 'Flat board + planted door stop'],
        ['Anchoring', 'Metal lugs / expansion bolts', 'Foam / nails / wood plugs'],
      ],
    },
    diagram: {
      title: 'External Door Frame Anatomy',
      ascii:
        '   ┌─────── Head (with horns) ───────┐\n' +
        '   │  ┌───────────────────────────┐  │\n' +
        '   │  │   Rebate seats leaf       │  │ Jamb\n' +
        '   │  │                           │  │\n' +
        '   │  │   [Horn anchors into      │  │\n' +
        '   │  │    concrete blockwork]    │  │\n' +
        '   └──┴─────── Threshold ─────────┴──┘',
      description: 'Horns project into blockwork joints and rebates block rainwater and light.',
    },
    workedExamples: [
      {
        problem: 'A mason prepares a blockwork opening for a 900 mm wide × 2,100 mm high door leaf housed in a 50 mm thick solid frame (2 jambs + 1 head, plus 10 mm fitting clearance). What rough opening size is needed?',
        steps: [
          'Width = leaf 900 + left jamb 50 + right jamb 50 + clearance 10 = 1,010 mm.',
          'Height = leaf 2,100 + head 50 + floor/top clearance 10 = 2,160 mm (allow extra if sill present).',
        ],
        answer: '1,010 mm wide × 2,160 mm high rough opening.',
      },
    ],
    keyPoints: [
      'Solid hardwood frames carry heavy external doors; linings carry lighter internal doors.',
      'Slope window sills outward and cut underside throating grooves to shed rain.',
      'Check both diagonals equal before bracing frames into blockwork.',
    ],
    topicSummary: 'Rebated frames, weathered sills, proper clearances, and seasoned hardwoods keep doors and windows square and watertight.',
    practiceQuestions: [
      { question: 'What is the main purpose of a throating (drip groove) under an external window sill?', options: ['Hold putty', 'Stop rainwater running underneath into the wall', 'Reduce glass weight', 'Fix mosquito nets'], answer: 'Stop rainwater running underneath into the wall', explanation: 'Breaks surface tension so water drops cleanly outside.' },
      { question: 'Which timber door type is built from stiles and rails holding solid raised wooden panels?', options: ['Flush door', 'Panelled door', 'Louver door', 'Accordion door'], answer: 'Panelled door', explanation: 'Strongest and best suited for entrance security.' },
      { question: 'The recessed step inside a frame where the closed door leaf rests snugly is called a:', options: ['Horn', 'Rebate', 'Tenon', 'Kerf'], answer: 'Rebate', explanation: 'Blocks wind, light, and driving rain.' },
      { question: 'Why are projecting horns left at the ends of a solid door frame head during site fixing?', options: ['Decoration', 'Built into blockwork mortar joints to anchor the frame firmly', 'To hang locks', 'Prevent rot'], answer: 'Built into blockwork mortar joints to anchor the frame firmly', explanation: 'Holds the frame tight against slam shocks.' },
      { question: 'Opening width for an 850 mm door leaf in 50 mm jambs with 10 mm total clearance is:', options: ['900 mm', '910 mm', '950 mm', '960 mm'], answer: '960 mm', explanation: '850 + 50 + 50 + 10 = 960 mm.' },
      { question: 'Which window type hinges vertically on the side and swings outward for full airflow?', options: ['Fixed light', 'Casement window', 'Sliding window', 'Awning louver'], answer: 'Casement window', explanation: 'Casement sashes catch cross-breezes effectively.' },
    ],
  },
  {
    id: 'sss-carpentry-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'Second Term',
    order: 10,
    title: 'Traditional Timber Joints',
    summary: 'Marking, cutting, and fitting mortise-and-tenon, halving, bridle, housing, scarf, and birdsmouth carpentry joints cleanly.',
    readMinutes: 12,
    introduction:
      'Strong timber structures depend on tight-fitting interlocking joints rather than trusting glue or nails alone. When shoulders seat squarely and fibres interlock, forces pass smoothly from one beam into the next.',
    definitions: [
      { term: 'Mortise & Tenon', meaning: 'A rectangular peg (tenon) fitting tightly into a chiselled socket (mortise); backbone of doors, frames, and tables.' },
      { term: 'Halving (Lap) Joint', meaning: 'Half the thickness removed from both timbers so they interlock flush where they cross or meet at corners.' },
      { term: 'Bridle Joint', meaning: 'Open-ended slot-and-tongue joint commonly used on lightweight truss apexes and corner frames.' },
      { term: 'Housing (Dado) Joint', meaning: 'A trench routed across a board face holding shelves or stair treads solidly against downward shear.' },
      { term: 'Scarf Joint', meaning: 'Sloped overlapping splice uniting two wall plates or purlins end-to-end continuously along one axis.' },
      { term: 'Haunched Tenon', meaning: 'A short shoulder stub retained at the edge of a tenon to prevent rail twisting inside door corner stiles.' },
    ],
    formulas: [
      { label: 'Classic Mortise & Tenon Proportion', expression: 'Tenon Thickness ≈ 1/3 × Timber Thickness', notes: 'Leaves equal 1/3 strong cheeks on both sides of the mortise wall so it never splits!' },
    ],
    notes: [
      'Always saw strictly on the WASTE side of your gauge line—if you saw away the pencil/knife line itself, the joint turns out sloppy and loose!',
    ],
    sections: [
      {
        heading: 'Marking Out Accurately',
        paragraphs: [
          'Face-mark and face-edge every board first with a pencil tick. Keep the stock of your mortise gauge and try square firmly pressed against those reference faces so every line matches seamlessly.',
        ],
      },
      {
        heading: 'Lengthening vs Framing Joints',
        paragraphs: [
          'Site carpenters use scarf and lapped butt joints to lengthen wall plates and purlins over long walls, while bench joiners rely on wedged mortise-and-tenon, bridle, and dovetail joints for frames and drawers.',
        ],
      },
    ],
    typesList: [
      { name: 'Haunched Mortise & Tenon', description: 'Top/bottom corners of solid panelled doors.' },
      { name: 'Cross Halving Joint', description: 'Flushed X-crossing braces and mid-frame dividers.' },
      { name: 'Through Housing Joint', description: 'Bookcase shelves and stair stringer treads.' },
      { name: 'Scarf / Splayed Splice', description: 'Long wall plates and continuous ridge boards.' },
    ],
    characteristics: [
      'Tight hand-push fit leaves room for thin adhesive without splitting cheeks.',
      'Sharp chisels pare shoulders crisp at 90°.',
    ],
    advantages: [
      'Mechanical interlock carries heavy loads even if nails loosen or wood shrinks slightly.',
    ],
    disadvantages: [
      'Takes more skill and marking time than raw butt-and-nail carpentry.',
    ],
    table: {
      title: 'Common Carpentry & Joinery Joints',
      headers: ['Joint Name', 'Primary Strength', 'Typical Use'],
      rows: [
        ['Mortise & Tenon', 'Bending & twisting', 'Doors, windows, chair legs'],
        ['Halving (Lap)', 'Flush framing', 'Shed frames, crossed braces'],
        ['Housing (Dado)', 'Downward shear', 'Shelving, stair stringers'],
        ['Scarf Joint', 'Continuous lengthening', 'Wall plates, long rafters'],
        ['Birdsmouth', 'Bearing on wall plate', 'Sloped rafters'],
      ],
    },
    diagram: {
      title: '1/3 Mortise & Tenon Rule',
      ascii:
        '   ┌───┐  Cheek = 1/3 T\n' +
        '   │███│  Tenon = 1/3 T  ──┐\n' +
        '   └───┘  Cheek = 1/3 T    ├─[  Mortise Socket ]\n' +
        '   Total Thickness = T     ┘',
      description: 'Equal one-third cheeks preserve maximum resistance against splitting.',
    },
    workedExamples: [
      {
        problem: 'You are cutting a mortise-and-tenon joint on a 45 mm thick mahogany door stile. Calculate the ideal tenon thickness and each mortise cheek width.',
        steps: [
          'Tenon thickness = 45 ÷ 3 = 15 mm.',
          'Remaining timber for both cheeks = 45 − 15 = 30 mm.',
          'Each cheek width = 30 ÷ 2 = 15 mm.',
        ],
        answer: '15 mm tenon with two 15 mm cheeks.',
      },
    ],
    keyPoints: [
      'Use the 1/3 timber thickness rule for balanced mortise-and-tenon joints.',
      'Always hold try square and gauge stock against marked face-side/face-edge.',
      'Saw on the waste side of every layout line for tight hand-push fits.',
    ],
    topicSummary: 'Properly proportioned interlocking joints transmit structural loads cleanly and outlast simple nailed butt joints.',
    practiceQuestions: [
      { question: 'According to the classic rule, tenon thickness should be approximately what fraction of timber thickness?', options: ['1/6', '1/3', '1/2', '3/4'], answer: '1/3', explanation: 'Leaves equal 1/3 cheeks on both sides.' },
      { question: 'Which joint is best suited for joining two wall plates end-to-end to form one continuous long run?', options: ['Dovetail', 'Scarf (splice) joint', 'Birdsmouth', 'Housing'], answer: 'Scarf (splice) joint', explanation: 'Overlapping sloped faces distribute loads across the joint.' },
      { question: 'A trench cut across a side board to carry a solid shelf is called a:', options: ['Bridle joint', 'Housing (dado) joint', 'Mitre joint', 'Scarf joint'], answer: 'Housing (dado) joint', explanation: 'Resists heavy downward shear loads.' },
      { question: 'Why should a short haunch be kept on the corner tenon of a panelled door?', options: ['Saves timber', 'Prevents the top/bottom rail from twisting or pulling out of square', 'Easier to paint', 'Hides hinges'], answer: 'Prevents the top/bottom rail from twisting or pulling out of square', explanation: 'Adds extra shoulder resistance inside the stile.' },
      { question: 'On a 60 mm thick frame post, the standard mortise chisel width is closest to:', options: ['10 mm', '20 mm', '30 mm', '40 mm'], answer: '20 mm', explanation: '60 ÷ 3 = 20 mm.' },
      { question: 'When sawing a tenon cheek, where should the saw kerf sit?', options: ['On the good side of the line', 'Directly erasing the entire line', 'Strictly on the waste side', '10 mm away'], answer: 'Strictly on the waste side', explanation: 'Prevents an undersized loose fit.' },
    ],
  },
  {
    id: 'sss-carpentry-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'Second Term',
    order: 11,
    title: 'Roof Framing: Pitched & Hip Roofs',
    summary: 'Laying out gable, hip, lean-to, and valley roofs: ridge boards, common rafters, hip rafters, jack rafters, pitch, and overhang.',
    readMinutes: 13,
    introduction:
      'Tropical rain demands steep, reliable roof pitches that shed water fast without leaking beneath overlaps. Mastering pitched and hip roof geometry lets carpenters cut common, hip, and jack rafters accurately on the ground before lifting.',
    definitions: [
      { term: 'Span', meaning: 'Total horizontal distance between the outer edges of opposite load-bearing walls.' },
      { term: 'Rise', meaning: 'Vertical height from the wall-plate top straight up to the roof ridge apex.' },
      { term: 'Run', meaning: 'Half the span (horizontal distance from wall plate to centre line directly under the ridge).' },
      { term: 'Pitch', meaning: 'Slope angle of the roof, expressed as degrees or ratio (Rise ÷ Span).' },
      { term: 'Hip Rafter', meaning: 'Long diagonal rafter sloping from the ridge end out to the external 90° building corner.' },
      { term: 'Jack Rafter', meaning: 'Shortened rafter running parallel to common rafters and meeting a hip or valley rafter at a compound cheek cut.' },
    ],
    formulas: [
      { label: 'Common Rafter Length (Pythagoras)', expression: 'L = √(Run² + Rise²) + Overhang Length', notes: 'Always deduct half the ridge-board thickness from the horizontal run before calculating!' },
    ],
    notes: [
      'A classic Nigerian pitched roof runs around 25°–35° slope—steep enough to shed torrential downpours swiftly while reducing storm wind suction.',
    ],
    sections: [
      {
        heading: 'Gable vs Hip Roofs',
        paragraphs: [
          'Gable roofs carry two sloping planes ending at vertical triangular masonry walls—simpler and cheaper to frame. Hip roofs slope downward on all four sides, adding stronger wind resistance and deep rain shade around walls.',
        ],
      },
      {
        heading: 'Setting Out a Pattern Rafter',
        paragraphs: [
          'Cut and test ONE common rafter first (ridge plumb cut, birdsmouth seat cut, and eaves overhang tail). Once it sits tight in place, use it as a master template to trace every remaining common rafter cleanly.',
        ],
      },
    ],
    typesList: [
      { name: 'Lean-To (Mono-Pitch)', description: 'Single slope ideal for verandas, kitchens, and extensions.' },
      { name: 'Gable Roof', description: 'Two opposing planes meeting at a straight ridge.' },
      { name: 'Hip Roof', description: 'Four sloped planes wrapping safely against storms.' },
      { name: 'Valley Roof', description: 'L-shaped junction meeting inward where flashing channels rain.' },
    ],
    characteristics: [
      'Ridge board must run dead level and straight along the full building length.',
      'Hip rafters sit at 45° in plan view and carry steeper length calculations than common rafters.',
    ],
    advantages: [
      'Hip roofs deflect hurricane-force winds cleanly from every compass direction.',
    ],
    disadvantages: [
      'Hip and valley framing generates more angled off-cuts and requires skilled bevel math.',
    ],
    table: {
      title: 'Roof Members & Cutting Angles',
      headers: ['Member', 'Location', 'Key Cuts'],
      rows: [
        ['Common Rafter', 'Wall plate → ridge board', 'Plumb cut + birdsmouth'],
        ['Hip Rafter', 'External corner → ridge end', 'Double cheek + deeper birdsmouth'],
        ['Valley Rafter', 'Internal corner → ridge', 'Receives heavy water runoff'],
        ['Jack Rafter', 'Wall plate → hip rafter', 'Plumb + 45° side cheek cut'],
      ],
    },
    diagram: {
      title: 'Gable Roof Triangle (Span, Run, Rise)',
      ascii:
        '            /\\  Ridge\n' +
        '           /│ \\  Common Rafter = L\n' +
        '          / │h \\   (h = Rise)\n' +
        '   ______/__│___\\______\n' +
        '   |<-Run->|<-Run->|\n' +
        '   |<---- Span ---->|',
      description: 'Right-angled triangle formed by Run, Rise, and Common Rafter length.',
    },
    workedExamples: [
      {
        problem: 'A small store has a clear wall span of 8.0 m and a roof rise of 3.0 m (ignoring overhang and ridge thickness). Find the common rafter line length.',
        steps: [
          'Run = Span ÷ 2 = 8.0 ÷ 2 = 4.0 m.',
          'L = √(Run² + Rise²) = √(4.0² + 3.0²) = √(16 + 9) = √25.',
          'L = 5.0 m.',
        ],
        answer: '5.0 m common rafter length (plus eaves overhang).',
      },
    ],
    keyPoints: [
      'Run equals half the Span on symmetrical gable/hip roofs.',
      'Use Pythagoras theorem on Run and Rise to find exact rafter lengths.',
      'Always test a single pattern rafter before mass-cutting the rest.',
    ],
    topicSummary: 'Roof pitch, Run–Rise–Span geometry, and accurate pattern-rafter templates keep pitched and hip roofs strong and watertight.',
    practiceQuestions: [
      { question: 'If a symmetrical gable building has a span of 10.0 m, what is its horizontal Run?', options: ['2.5 m', '5.0 m', '7.5 m', '10.0 m'], answer: '5.0 m', explanation: 'Run = Span ÷ 2.' },
      { question: 'Which short rafter runs from the wall plate up to meet a diagonal hip rafter?', options: ['Ridge board', 'Purlin', 'Jack rafter', 'Collar tie'], answer: 'Jack rafter', explanation: 'Steps down evenly along hip ends.' },
      { question: 'Calculate the common rafter length for Run = 6 m and Rise = 8 m (no overhang):', options: ['10 m', '12 m', '14 m', '9.5 m'], answer: '10 m', explanation: '√(36 + 64) = √100 = 10 m.' },
      { question: 'Which roof type slopes downward on all four sides for superior wind resistance?', options: ['Mono-pitch', 'Hip roof', 'Gable roof', 'Flat parapet'], answer: 'Hip roof', explanation: 'Eliminates flat vertical gable walls catching wind.' },
      { question: 'The inward trough formed where two L-shaped roof wings meet is called a:', options: ['Hip', 'Ridge', 'Valley', 'Fascia'], answer: 'Valley', explanation: 'Valleys concentrate rainwater and need wide flashing.' },
      { question: 'Why cut and fit ONE master pattern rafter first before cutting 30 rafters?', options: ['Uses less petrol', 'Verifies plumb cut and birdsmouth seat match real site walls before wasting timber', 'Makes nails shine', 'Avoids ridge board'], answer: 'Verifies plumb cut and birdsmouth seat match real site walls before wasting timber', explanation: 'Prevents repeating an error across the entire roof.' },
    ],
  },
  {
    id: 'sss-carpentry-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'Second Term',
    order: 12,
    title: 'Ceiling Framing & Boarding',
    summary: 'Setting out level timber ceiling grids, noggins, binders, shadow gaps, and installing PVC, asbestos-free fibre-cement, plywood, or gypsum ceiling sheets.',
    readMinutes: 10,
    introduction:
      'A crisp dead-flat ceiling seals dusty rafters overhead, slows heat radiating down from scorching aluminium sheets, and frames lights and fans cleanly. Sagging or wavy ceilings ruin the look of even the finest room!',
    definitions: [
      { term: 'Ceiling Joist', meaning: 'Main timber run spanning room width (usually 50 × 100 or 50 × 75 mm) carrying sheet weight.' },
      { term: 'Noggin (Strutting)', meaning: 'Short 50 × 50 mm timber cross-pieces nailed at 600–1,200 mm intervals linking joists to form a tight rigid square grid.' },
      { term: 'Ceiling Binder / Hanger', meaning: 'Vertical timber strap tied from roof rafters down to long joists to prevent mid-room sagging.' },
      { term: 'Cornice / Cove', meaning: 'Decorative moulding concealing the joint line between vertical plastered wall and horizontal ceiling.' },
      { term: 'Water-Tube Level', meaning: 'Clear plastic hose filled with water transferring an exact level datum line onto all four room walls simultaneously.' },
      { term: 'Hatch (Manhole Access)', meaning: 'Removable framed access panel (~600 × 600 mm) allowing electricians and roofers inside the attic.' },
    ],
    formulas: [
      { label: 'Grid Centre Matching Rule', expression: 'Typical Sheet = 1,200 × 2,400 mm  →  Grid Centres = 600 mm × 600 mm (or 600 × 1,200)', notes: 'Every sheet edge MUST land squarely on the centreline of a solid timber noggin!' },
    ],
    notes: [
      'Ban old asbestos ceiling sheets—use modern PVC strips, gypsum boards, plywood, POP, or fibre-cement sheets with dust masks when cutting.',
    ],
    sections: [
      {
        heading: 'Striking a Dead-Level Datum Line',
        paragraphs: [
          'Never measure ceiling height downward from uneven rafters or upward from sloping screeds! Mark one datum point, transfer it around all four walls with a clear water-tube level or laser, and snap crisp blue chalk lines.',
        ],
      },
      {
        heading: 'Staggering Joints & Expansion',
        paragraphs: [
          'Stagger end joints of boards like brickwork rather than running four corners into one weak cross. Leave a tiny expansion gap (~2–3 mm) on timber/fibre boards and attach ceiling fans directly to dedicated heavy joists—never raw sheet material!',
        ],
      },
    ],
    typesList: [
      { name: 'PVC Ceiling Strips', description: 'Moisture-proof, termite-proof tongue-and-groove panels popular in bathrooms/homes.' },
      { name: 'Gypsum / Plasterboard', description: 'Smooth taped/skimmed seamless modern interior finish.' },
      { name: 'Fibre-Cement Board', description: 'Durable non-asbestos exterior soffit and corridor sheets.' },
      { name: 'Acoustic / Suspended Tile', description: 'Modular metal T-grid tiles for offices and classrooms.' },
    ],
    characteristics: [
      'Secure every noggin with flush undersides using a taut builder string line.',
      'Mount ceiling fans and chandeliers onto reinforced steel brackets bolted through solid joists.',
    ],
    advantages: [
      'Creates a cooler, quieter thermal barrier reducing afternoon heat inside Nigerian rooms.',
    ],
    disadvantages: [
      'Leaking roofs quickly stain gypsum/plywood boards unless repaired promptly.',
    ],
    table: {
      title: 'Ceiling Sheet Material Comparison',
      headers: ['Material', 'Water Resistance', 'Best Room'],
      rows: [
        ['PVC Panels', 'Excellent', 'Bathrooms, kitchens, verandas'],
        ['Gypsum Board', 'Low (use MR board)', 'Dry bedrooms, living rooms'],
        ['Fibre-Cement', 'High', 'External eaves soffits'],
        ['Plywood (Marine)', 'Moderate', 'Low-cost durable interiors'],
      ],
    },
    diagram: {
      title: 'Ceiling Noggin Grid (Plan View)',
      ascii:
        '   ├──600mm──┼──600mm──┼──600mm──┤  Main Joist\n' +
        '   │ Noggin  │         │         │\n' +
        '   ├─────────┼─────────┼─────────┤  (All edges rest on wood)\n' +
        '   │  Sheet  │         │         │\n' +
        '   │  Edge   │  [Fan]  │         │  ← Extra solid blocking',
      description: 'Every sheet edge and heavy ceiling fan lands squarely on timber framing.',
    },
    workedExamples: [
      {
        problem: 'A hall ceiling measures 6.0 m × 4.8 m. Using 1.2 m × 2.4 m boards (area = 2.88 m²), how many boards are needed including 10% cutting wastage?',
        steps: [
          'Ceiling area = 6.0 × 4.8 = 28.8 m².',
          'Exact boards = 28.8 ÷ 2.88 = 10 boards.',
          'Add 10% waste = 10 × 1.10 = 11 boards.',
        ],
        answer: '11 ceiling boards.',
      },
    ],
    keyPoints: [
      'Snap level datum lines around all four walls with a water-tube level or laser.',
      'Align timber noggins exactly to sheet dimensions (600 mm centres).',
      'Always bolt ceiling fans straight onto reinforced solid framing.',
    ],
    topicSummary: 'Level datum lines, rigid 600 mm noggin grids, proper hangers, and safe fan blocking create smooth sagging-free ceilings.',
    practiceQuestions: [
      { question: 'Which simple tool transfers an accurate level mark around all four walls of a large room?', options: ['Wood rasp', 'Clear water-tube level', 'Plumb bob alone', 'Try square'], answer: 'Clear water-tube level', explanation: 'Water surfaces naturally rest at identical horizontal level.' },
      { question: 'Where should a heavy electric ceiling fan be mounted?', options: ['Directly on thin gypsum sheet', 'Onto a reinforced solid timber joist/steel bracket above', 'Glued to cornice', 'Nailed to PVC strip'], answer: 'Onto a reinforced solid timber joist/steel bracket above', explanation: 'Prevents dangerous fan collapse.' },
      { question: 'A 4.8 m × 3.6 m bedroom uses 1.2 m × 2.4 m ceiling boards (no waste). Exact boards required:', options: ['4', '6', '8', '10'], answer: '6', explanation: 'Area 17.28 ÷ 2.88 = 6 boards.' },
      { question: 'Which ceiling sheet type handles damp bathroom steam without swelling or rotting?', options: ['Untreated hardboard', 'PVC tongue-and-groove panels', 'Standard gypsum', 'Cardboard tile'], answer: 'PVC tongue-and-groove panels', explanation: 'Plastic PVC resists humidity and termites completely.' },
      { question: 'Why build a 600 × 600 mm hinged attic hatch into the ceiling?', options: ['Adds light', 'Allows safe access for roof leak checks and electrical repairs', 'Reduces cost', 'Holds paint'], answer: 'Allows safe access for roof leak checks and electrical repairs', explanation: 'Avoids smashing boards during future maintenance.' },
      { question: 'Vertical timber straps tying long ceiling joists upward to strong roof rafters are called:', options: ['Binders / hangers', 'Fascia boards', 'Architraves', 'Skirting'], answer: 'Binders / hangers', explanation: 'Eliminate mid-span sagging.' },
    ],
  },
  {
    id: 'sss-carpentry-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'Second Term',
    order: 13,
    title: 'Timber Floors & Staircase Basics',
    summary: 'Suspended timber floor joists, herringbone strutting, tongue-and-groove boards, and ergonomic staircase rise/going geometry.',
    readMinutes: 12,
    introduction:
      'Though concrete slabs dominate ground floors in Nigeria, timber floors brighten lofts, stages, and acoustic halls, while precision staircases unite floors safely. Even one uneven step height makes people stumble every single day!',
    definitions: [
      { term: 'Floor Joist', meaning: 'Deep narrow structural beam (e.g., 50 × 200 mm) stood on edge across supports to maximize bending strength.' },
      { term: 'Herringbone Strutting', meaning: 'Criss-cross X-braces nailed between floor joists mid-span to stop twisting and floor bounce.' },
      { term: 'Riser (R)', meaning: 'Vertical board height between two consecutive stair treads.' },
      { term: 'Going / Tread (G)', meaning: 'Horizontal step depth available for the human foot (excluding projecting nosing).' },
      { term: 'Stringer', meaning: 'Heavy angled side beam supporting all stair treads and risers cleanly from floor to landing.' },
      { term: 'Headroom', meaning: 'Minimum vertical clearance measured straight up from the pitch line to any ceiling edge (~2.0 m minimum).' },
    ],
    formulas: [
      { label: 'Comfort Staircase Rule', expression: '2R + G = 550 mm to 700 mm  (Ideal ≈ 600–630 mm)', notes: 'Riser R ≈ 150–180 mm max; Going G ≈ 250–300 mm min. ALL risers in a flight MUST be identical!' },
    ],
    notes: [
      'Always lay deep joists vertically on their narrow edge (depth resists bending by the cube of height, d³!).',
    ],
    sections: [
      {
        heading: 'Tongue-and-Groove Boarding',
        paragraphs: [
          'Interlocking T&G planks stop draughts and dust falling through floor joints and distribute furniture loads smoothly across adjacent boards. Cramp boards tightly before skew-nailing through tongues for hidden fasteners.',
        ],
      },
      {
        heading: 'Dividing Total Stair Height Equally',
        paragraphs: [
          'Measure exact finished-floor to finished-floor height first. Divide by target riser (~170 mm), round to the nearest whole number of risers, then divide exact total height by that integer so every single step is equal to the millimetre!',
        ],
      },
    ],
    typesList: [
      { name: 'Straight Flight Stair', description: 'Simple single direct climb between floors.' },
      { name: 'Quarter-Turn / Half-Turn', description: 'Breaks climb with flat rest landings to fit compact hallways.' },
      { name: 'Open-Riser Stair', description: 'Modern floating treads (check child safety gaps ≤100 mm!).' },
    ],
    characteristics: [
      'Handrail height sits comfortably around 900–1,000 mm above step pitch line.',
      'Balusters must never allow gaps wider than ~100 mm so small children cannot slip through.',
    ],
    advantages: [
      'Well-proportioned timber floors feel warm, springy, and acoustically pleasant.',
    ],
    disadvantages: [
      'Uneven floor sub-supports cause squeaking boards over time.',
    ],
    table: {
      title: 'Typical Ergonomic Stair Standards',
      headers: ['Parameter', 'Safe Residential Range', 'Why It Matters'],
      rows: [
        ['Riser Height (R)', '150–180 mm', 'Prevents knee strain & tripping'],
        ['Going Depth (G)', '250–300 mm', 'Gives full heel-to-ball foot landing'],
        ['Handrail Height', '900–1,000 mm', 'Safe steady hand balance'],
        ['Baluster Gap', '≤ 100 mm', 'Stops young children squeezing through'],
      ],
    },
    diagram: {
      title: 'Stair Riser, Going & Nosing',
      ascii:
        '      ________  ← Tread / Going (G)\n' +
        '     │          |\n' +
        '   R │          |  Nosing overhangs ~20mm\n' +
        '     └──────┐   |\n' +
        '            │ R │  ← Riser (vertical)\n' +
        '            └───┘',
      description: 'Consistent Riser (R) and Going (G) keep natural walking rhythm safe.',
    },
    workedExamples: [
      {
        problem: 'Floor-to-floor finished height is 3,060 mm. Find the number of equal risers (target ~170 mm) and exact riser height, plus a comfortable Going depth (2R + G = 620 mm).',
        steps: [
          'Number of risers = 3,060 ÷ 170 = 18 risers exactly.',
          'Exact riser R = 3,060 ÷ 18 = 170 mm each.',
          'Going G = 620 − 2(170) = 620 − 340 = 280 mm.',
        ],
        answer: '18 equal risers of 170 mm with 280 mm going.',
      },
    ],
    keyPoints: [
      'Always orient floor joists on edge to maximize bending stiffness.',
      'Use 2R + G ≈ 600–630 mm for safe comfortable stairs.',
      'Never vary riser heights along a flight—even 10 mm variation causes trips.',
    ],
    topicSummary: 'Stiff edge-set joists, strutting, and strict 2R + G stair proportioning build silent floors and trip-free staircases.',
    practiceQuestions: [
      { question: 'Why are rectangular timber floor joists placed standing on their narrow edge?', options: ['Saves nails', 'Greater vertical depth dramatically increases bending stiffness', 'Easier painting', 'Hides dust'], answer: 'Greater vertical depth dramatically increases bending stiffness', explanation: 'Stiffness rises sharply with beam depth.' },
      { question: 'For a stair riser R = 175 mm using 2R + G = 630 mm, what is the going G?', options: ['250 mm', '260 mm', '280 mm', '300 mm'], answer: '280 mm', explanation: '630 − 350 = 280 mm.' },
      { question: 'Criss-cross X-braces nailed mid-span between joists to stop twisting and bounce are called:', options: ['Architraves', 'Herringbone strutting', 'Birdsmouth', 'Noggins'], answer: 'Herringbone strutting', explanation: 'Shares point loads between neighbouring joists.' },
      { question: 'What is the maximum safe gap between vertical stair balustrade bars for child safety?', options: ['50 mm', '100 mm', '200 mm', '300 mm'], answer: '100 mm', explanation: 'Prevents toddlers slipping or getting heads trapped.' },
      { question: 'Floor-to-floor height is 2,880 mm with 16 equal risers. Each riser height is:', options: ['160 mm', '170 mm', '180 mm', '190 mm'], answer: '180 mm', explanation: '2,880 ÷ 16 = 180 mm.' },
      { question: 'The angled heavy side board supporting stair treads and risers is called a:', options: ['Stringer', 'Purlin', 'Lintel', 'Binder'], answer: 'Stringer', explanation: 'Forms the structural spine of a timber stair.' },
    ],
  },
  {
    id: 'sss-carpentry-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'Second Term',
    order: 14,
    title: 'Door & Window Frames (Linings)',
    summary: 'Installing internal door linings cleanly after plastering: packing shims plumb, checking diagonals, planting door stops, and mitring crisp architraves.',
    readMinutes: 10,
    introduction:
      'Second-fix carpenters enter finished rooms right after plastering and tiling to mount internal linings, architraves, and skirting. Crisp 45° mitred trim conceals ugly wall gaps and turns raw openings into clean modern interiors.',
    definitions: [
      { term: 'Door Lining', meaning: 'Flat finished timber boards (equal in width to plastered wall thickness) forming internal doorway sides and head.' },
      { term: 'Packing / Shims', meaning: 'Thin wooden or plastic wedges tapped behind jambs to plumb frames tightly inside slightly uneven blockwork.' },
      { term: 'Door Stop', meaning: 'Narrow timber strip (~12 × 38 mm) nailed around the inside lining perimeter for the closed door leaf to strike against.' },
      { term: 'Architrave', meaning: 'Decorative moulded trim fixed around both doorway faces hiding the junction between plaster wall and lining.' },
      { term: 'Quirk / Margin', meaning: 'Neat ~4–6 mm step-back showing cleanly between the inner lining edge and outer architrave trim.' },
      { term: 'Skirting Board', meaning: 'Horizontal wall-base board protecting plaster from mop bumps and finishing the tile-to-wall joint cleanly.' },
    ],
    formulas: [
      { label: 'Diagonal Squareness Test', expression: 'Diagonal AC = Diagonal BD', notes: 'Equal cross-measurements guarantee all four corners stand at exact 90°!' },
    ],
    notes: [
      'Always hold BOTH top and bottom floor finish thickness in mind before nailing linings—cutting jambs too short leaves ugly floating gaps above tiles!',
    ],
    sections: [
      {
        heading: 'Plumbing & Fixing Without Bowing',
        paragraphs: [
          'Fix the hinge jamb plumb FIRST using a long spirit level and paired opposing wedges behind every fixing point. Only tighten screws after verifying wedges keep the jamb dead straight so tightening never bends the board inward!',
        ],
      },
      {
        heading: 'Crisp Architrave Mitres',
        paragraphs: [
          'Set a sharp 45° mitre saw or mitre box accurately, glue corner faces lightly with wood glue, pin neatly with lost-head panel pins, punch slightly beneath the surface, and fill cleanly before painting.',
        ],
      },
    ],
    typesList: [
      { name: 'Flat Square-Edge Architrave', description: 'Clean modern minimalist trim line.' },
      { name: 'Chamfered / Pencil-Round', description: 'Soft edge resisting chips along busy corridors.' },
      { name: 'Ogee Moulded', description: 'Classic curved luxury finish for formal living rooms.' },
    ],
    characteristics: [
      'Keep uniform 4–6 mm reveal margin all along jambs and head.',
      'Use temporary horizontal spacer battens across top, middle, and bottom while foaming/fixing.',
    ],
    advantages: [
      'Planted door stops let carpenters adjust close fit even if a door leaf sits slightly twisted.',
    ],
    disadvantages: [
      'Thin MDF architraves swell rapidly if mop water pools along bathroom door bases.',
    ],
    table: {
      title: 'Fixing Sequence Checklist',
      headers: ['Step', 'Action', 'Verification Tool'],
      rows: [
        ['1', 'Assemble head & jambs square', 'Tape measure diagonals AC = BD'],
        ['2', 'Plumb hinge jamb with shims', '1.8 m Spirit level'],
        ['3', 'Space lock jamb parallel', 'Exact width spacer battens'],
        ['4', 'Fix planted door stop', 'Check closed door flush'],
        ['5', 'Glue & pin 45° architrave', 'Equal 5 mm margin gauge'],
      ],
    },
    diagram: {
      title: 'Cross-Section of Door Lining & Architrave',
      ascii:
        '   [Architrave]┐  ┌─ Plastered Block Wall\n' +
        '        5mm→ ┌─┴──┴──┐\n' +
        '   [Stop]██  │Lining │  ← Flush with plaster\n' +
        '             └──┬──┬─┘\n' +
        '   [Architrave]┘  └',
      description: 'Clean margin reveal hides wall-to-wood gaps smoothly on both faces.',
    },
    workedExamples: [
      {
        problem: 'An internal doorway takes a 760 mm wide × 2,040 mm high door. Estimate the total linear metres of 75 mm wide architrave needed for BOTH sides of the doorway (allow 10% for 45° mitres).',
        steps: [
          'One side: 2 jamb lengths (2 × 2.04 m) + 1 head (0.76 m) = 4.84 m.',
          'Both sides: 2 × 4.84 = 9.68 m.',
          'Add 10% mitre waste ≈ 9.68 × 1.10 = 10.65 m (order ~11 m).',
        ],
        answer: 'Approximately 11 linear metres of architrave.',
      },
    ],
    keyPoints: [
      'Always plumb the hinge jamb first using paired wedges and a long spirit level.',
      'Check diagonals equal and brace parallel widths before expanding foam or tightening.',
      'Maintain a neat 4–6 mm margin reveal when pinning architraves.',
    ],
    topicSummary: 'Plumb wedging, diagonal square checks, adjustable door stops, and tight 45° mitred architraves deliver showroom-grade doorways.',
    practiceQuestions: [
      { question: 'What is the main purpose of an architrave around a door lining?', options: ['Carries wall weight', 'Hides the unsightly joint between plastered wall and timber lining', 'Holds deadbolts', 'Stops termites'], answer: 'Hides the unsightly joint between plastered wall and timber lining', explanation: 'Creates a crisp decorative finish.' },
      { question: 'Why insert paired opposing wedges behind a door jamb before driving screws tight?', options: ['Saves glue', 'Prevents the screw from pulling and bowing the straight jamb crooked', 'Blocks paint', 'Reduces height'], answer: 'Prevents the screw from pulling and bowing the straight jamb crooked', explanation: 'Solid backing keeps the frame dead plumb.' },
      { question: 'Which joint angle neatly connects upright architraves to the horizontal top piece?', options: ['30°', '45° mitre', '60°', '75°'], answer: '45° mitre', explanation: 'Two 45° cuts form a crisp 90° corner.' },
      { question: 'Checking that Diagonal AC equals Diagonal BD verifies:', options: ['Wood moisture', 'Exact 90° squareness', 'Timber hardness', 'Paint adhesion'], answer: 'Exact 90° squareness', explanation: 'Rectangle diagonals are equal only when corners are right angles.' },
      { question: 'Why is the internal door-stop strip nailed AFTER hanging the door leaf?', options: ['Easier transport', 'Lets the door rest dead flush along the face even if slightly bowed', 'Costs less', 'Required by locks'], answer: 'Lets the door rest dead flush along the face even if slightly bowed', explanation: 'Guarantees a rattle-free close.' },
      { question: 'What small reveal distance is normally kept between lining inside edge and architrave?', options: ['0 mm', '4–6 mm', '25 mm', '50 mm'], answer: '4–6 mm', explanation: 'Creates a clean intentional shadow line.' },
    ],
  },
  {
    id: 'sss-carpentry-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'Second Term',
    order: 15,
    title: 'Hanging Doors & Installing Locks',
    summary: 'Shooting door edges for smooth clearance, chopping flush butt hinges, fitting mortise locks, cylindrical latches, and strike plates accurately.',
    readMinutes: 11,
    introduction:
      'A well-hung door swings effortlessly on one finger, shuts with a satisfying quiet click, and leaves even penny-thick shadow gaps all around. Learning clean hinge housing and lock mortising marks a skilled finish carpenter.',
    definitions: [
      { term: 'Butt Hinge', meaning: 'Two flat metal leaves joined by a central pin; recessed flush into both door edge and frame jamb.' },
      { term: 'Shooting a Door', meaning: 'Planing edges slightly bevelled (~2° leading edge) so the door clears tightly without rubbing the frame.' },
      { term: 'Leading Edge Clearance', meaning: 'Neat ~2–3 mm gap along top, lock edge, and hinge edge; ~8–10 mm above floor tiles (higher over thick rugs).' },
      { term: 'Mortise Lock', meaning: 'Security lock case housed inside a deep chiselled pocket carved into the door lock edge.' },
      { term: 'Keep / Strike Plate', meaning: 'Metal plate screwed into the door jamb receiving the latch tongue and deadbolt smoothly.' },
      { term: 'Backset', meaning: 'Distance from door lock edge straight back to the centre of the handle spindle or keyhole (typically 45–60 mm).' },
    ],
    formulas: [
      { label: 'Classic 3-Hinge Layout Rule', expression: 'Top ≈ 150 mm down  |  Bottom ≈ 200–225 mm up  |  Centre = Midpoint (Heavy Doors)', notes: 'Heavy solid mahogany doors always take THREE hinges to prevent sagging and warping!' },
    ],
    notes: [
      'Never hang a door lock upside-down—check latch bevel direction so the angled curve strikes the jamb plate smoothly when closing!',
    ],
    sections: [
      {
        heading: 'Chopping Crisp Hinge Recesses',
        paragraphs: [
          'Knife around the hinge leaf directly against the door edge, gauge exact leaf thickness, make light cross-cuts with a sharp bevel-edge chisel, and pare flat. If recessed too deep, the door becomes "hinge-bound" and springs back open!',
        ],
      },
      {
        heading: 'Fitting Locks Without Splitting Stiles',
        paragraphs: [
          'Centre the lock mortise directly inside the solid stile thickness using spade bits matching case width. Clear remaining chips with a mortise chisel, test-slide the case gently, and drill spindle/cylinder holes from BOTH sides so exit veneers never splinter!',
        ],
      },
    ],
    typesList: [
      { name: 'Butt Hinge (Ball-Bearing)', description: 'Heavy smooth bearing hinge ideal for solid mahogany entrances.' },
      { name: 'Mortise Sashlock', description: 'Combines spring latch + key-operated deadbolt inside one door edge.' },
      { name: 'Cylindrical / Tubular Latch', description: 'Fast drilled lock popular for internal bedroom/toilet doors.' },
    ],
    characteristics: [
      'Slightly bevel the lock edge inward (~2°) so the inner corner clears the stop cleanly.',
      'Pre-drill hinge screw pilot holes and rub dry soap on steel screws so heads never shear off in hardwood.',
    ],
    advantages: [
      'Recessed hinges and centred strike plates resist rattling and forced prying.',
    ],
    disadvantages: [
      'Chiselling mortise pockets oversized leaves flimsy thin side cheeks around the lock.',
    ],
    table: {
      title: 'Standard Door Clearances & Hardware Checks',
      headers: ['Location', 'Ideal Gap / Dimension', 'Consequence If Wrong'],
      rows: [
        ['Top & Sides', '2–3 mm even', 'Sticks in rainy humidity'],
        ['Bottom (tiles)', '8–10 mm', 'Scrapes floor / traps dirt'],
        ['Hinge Recess Depth', 'Exact leaf thickness', 'Too deep = hinge-bound bounce'],
        ['Lock Backset', '45 / 57 / 60 mm', 'Handle rubs door frame stop'],
      ],
    },
    diagram: {
      title: 'Hinge Positions & Leading-Edge Bevel',
      ascii:
        '   ┌────────────────┐\n' +
        '   ├─ 150 mm  Hinge │\n' +
        '   │                │\n' +
        '   ├─ Centre  Hinge │  ← Use 3 on heavy doors!\n' +
        '   │           [O]  │  ← Lock height ≈ 950–1,000 mm\n' +
        '   ├─ 225 mm  Hinge │\n' +
        '   └────────────────┘',
      description: 'Three evenly spaced hinges resist sagging on heavy solid hardwood doors.',
    },
    workedExamples: [
      {
        problem: 'A door leaf measures 2,050 mm high. You set the top hinge top edge 150 mm from the top and the bottom hinge bottom edge 200 mm from the floor. Each hinge is 100 mm tall. Where is the exact centre of the middle hinge?',
        steps: [
          'Top hinge centre = 150 + 50 = 200 mm from top.',
          'Bottom hinge centre = 2,050 − 200 − 50 = 1,800 mm from top.',
          'Middle hinge centre = (200 + 1,800) ÷ 2 = 1,000 mm from top.',
        ],
        answer: '1,000 mm down from the top edge.',
      },
    ],
    keyPoints: [
      'Recess butt hinges exactly flush with wood face—never deeper (hinge-bound).',
      'Always drill lock spindle holes halfway from BOTH sides to prevent splinter blow-out.',
      'Soap screws and pre-drill pilot holes when driving into dense Nigerian hardwoods.',
    ],
    topicSummary: 'Even clearances, flush-chiselled hinges, centred lock mortises, and aligned strike plates make doors swing silently and latch cleanly.',
    practiceQuestions: [
      { question: 'What happens if a butt hinge recess is chiselled TOO DEEP into a door edge?', options: ['Door swings faster', 'Door becomes hinge-bound and springs open away from the latch', 'Paint dries quicker', 'Lock jams upside down'], answer: 'Door becomes hinge-bound and springs open away from the latch', explanation: 'Leaves squeeze together before the door reaches the stop.' },
      { question: 'What is the ideal even clearance gap along the top and sides of an interior wooden door?', options: ['0 mm', '2–3 mm', '12 mm', '20 mm'], answer: '2–3 mm', explanation: 'Allows free swinging even during humid swelling.' },
      { question: 'Why should carpenters drill lock spindle/key holes halfway from each door face?', options: ['Saves battery', 'Prevents ugly splinter tear-out on the exit veneer face', 'Makes lock stronger', 'Cools bit'], answer: 'Prevents ugly splinter tear-out on the exit veneer face', explanation: 'Clean exit cuts on both sides.' },
      { question: 'The distance from the door lock edge to the centre of the handle spindle is called the:', options: ['Rabbet', 'Backset', 'Margin', 'Kerf'], answer: 'Backset', explanation: 'Determines knuckle clearance against the door frame.' },
      { question: 'How many butt hinges should be installed on a heavy solid mahogany entrance door?', options: ['1', '2', '3', '6'], answer: '3', explanation: 'Supports weight safely and keeps the tall stile straight.' },
      { question: 'Standard comfortable height of a door handle above finished floor level is about:', options: ['500 mm', '950–1,000 mm', '1,400 mm', '1,700 mm'], answer: '950–1,000 mm', explanation: 'Matches natural standing elbow/hand height.' },
    ],
  },
  {
    id: 'sss-carpentry-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'Second Term',
    order: 16,
    title: 'Formwork (Shuttering) for Concrete',
    summary: 'Designing strong braced timber and plywood moulds for concrete columns, lintels, beams, and slabs, release oil, ties, and safe stripping times.',
    readMinutes: 12,
    introduction:
      'Every reinforced concrete column, beam, and decked slab in Nigeria starts life poured liquid inside a wooden mould built by site carpenters! Wet concrete weighs over 2.4 tonnes per cubic metre—weak shuttering bursts violently mid-pour.',
    definitions: [
      { term: 'Formwork / Shuttering', meaning: 'Temporary rigid mould supporting fresh wet concrete until it cures strong enough to carry its own load.' },
      { term: 'Falsework / Acrow Props', meaning: 'Vertical adjustable steel or sturdy timber bamboo props carrying decked slab shuttering overhead.' },
      { term: 'Soffit Formwork', meaning: 'Horizontal underside deck boarding supporting beams and suspended floor slabs.' },
      { term: 'Form Release Oil', meaning: 'Light oil brushed inside plywood before pouring so concrete strips cleanly without sticking or honeycombing.' },
      { term: 'Yokes / Clamps & Tie Rods', meaning: 'Horizontal collars and threaded rods holding tall column boxes tight against outward liquid concrete pressure.' },
      { term: 'Striking (Stripping)', meaning: 'Carefully dismantling shuttering strictly AFTER required curing days—never rushing early!' },
    ],
    formulas: [
      { label: 'Wet Concrete Weight Pressure', expression: 'Density ≈ 2,400 kg/m³  (≈ 24 kN/m³)', notes: 'Hydrostatic pressure increases toward the bottom of tall columns—always space lower yokes CLOSER together!' },
    ],
    notes: [
      'NEVER strike slab soffit props early! Premature removal causes deadly decking collapse—consult the structural engineer before removing load-bearing props.',
    ],
    sections: [
      {
        heading: 'Tight Leak-Free Joints',
        paragraphs: [
          'If gaps open between shutter boards, rich cement slurry leaks straight out during vibration leaving weak crumbly gravel pockets called **honeycombing**. Seal joints tightly with plywood strips, chamfer fillets, or tape.',
        ],
      },
      {
        heading: 'Safe Striking Times (General Guide)',
        paragraphs: [
          'Vertical non-load-bearing sides (columns, beam sides, wall sides) may strip carefully after ~24–48 hours. Load-bearing beam soffits and suspended slab decks typically stay propped 14–28 days depending on span and cement grade!',
        ],
      },
    ],
    typesList: [
      { name: 'Column Box Shuttering', description: 'Four boarded faces belted tightly with closely spaced lower clamps.' },
      { name: 'Beam Box Shuttering', description: 'U-shaped channel propped underneath with strong ledgers and struts.' },
      { name: 'Decking / Slab Shuttering', description: 'Marine plywood sheets supported on close timber joists and Acrow props.' },
    ],
    characteristics: [
      'Place small triangular fillet strips in column corners to create crisp chamfered edges.',
      'Stand vertical props on wide sole boards resting on solid ground—never soft mud!',
    ],
    advantages: [
      'Marine/film-faced plywood can be cleaned, oiled, and reused 5–10+ pours cleanly.',
    ],
    disadvantages: [
      'Poor bracing allows bulging crooked walls and dangerous collapse under vibrators.',
    ],
    table: {
      title: 'Typical Formwork Stripping Times (Ordinary Portland Cement)',
      headers: ['Concrete Element', 'Minimum Typical Days', 'Reason'],
      rows: [
        ['Column / Beam vertical sides', '1–2 days (24–48 hrs)', 'No vertical dead load'],
        ['Slab soffit (short span)', '7–14 days', 'Props often kept back-propped'],
        ['Beam soffit / long spans', '14–21+ days', 'Carries heavy self-weight bending'],
        ['Cantilevers / heavy slabs', 'Up to 28 days', 'Requires near full concrete strength'],
      ],
    },
    diagram: {
      title: 'Column Formwork Clamping Pressure',
      ascii:
        '   ┌───────┐   Wide yoke spacing (top: low pressure)\n' +
        '   ╞═══════╡\n' +
        '   │ Wet   │\n' +
        '   ╞═══════╡   Medium spacing\n' +
        '   ╞═══════╡\n' +
        '   ╞═══════╡   Close yoke spacing (bottom: HIGH pressure!)\n' +
        '   └───┴───┘',
      description: 'Hydrostatic pressure increases downward, demanding tighter clamps near the base.',
    },
    workedExamples: [
      {
        problem: 'Estimate the weight of wet concrete filling a single column formwork box measuring 0.30 m × 0.30 m × 3.0 m high (wet density = 2,400 kg/m³).',
        steps: [
          'Volume = 0.30 × 0.30 × 3.0 = 0.27 m³.',
          'Mass = Volume × Density = 0.27 × 2,400 = 648 kg.',
        ],
        answer: '648 kg of wet concrete inside one small column!',
      },
    ],
    keyPoints: [
      'Wet concrete weighs ~2,400 kg/m³—brace and clamp bottom column yokes tightly.',
      'Brush release oil lightly and seal joints to avoid slurry leaks and honeycombing.',
      'Keep vertical props on wide sole boards and never strike slab decks prematurely.',
    ],
    topicSummary: 'Rigid leak-free moulds, close lower clamps, solid sole-plate propping, and safe curing strip times produce strong true concrete structures.',
    practiceQuestions: [
      { question: 'Why must column clamps (yokes) be spaced much closer near the BOTTOM of a tall column box?', options: ['Easier to reach', 'Wet concrete exerts highest outward hydrostatic pressure at the bottom', 'Stops rain', 'Saves wood'], answer: 'Wet concrete exerts highest outward hydrostatic pressure at the bottom', explanation: 'Fluid pressure increases linearly with depth.' },
      { question: 'What weak crumbly defect forms when cement slurry leaks out through wide shuttering gaps?', options: ['Efflorescence', 'Honeycombing', 'Spalling', 'Carbonation'], answer: 'Honeycombing', explanation: 'Leaves bare gravel pockets with low strength.' },
      { question: 'Why is light form release oil brushed onto plywood shutter faces before pouring concrete?', options: ['Hardens concrete', 'Allows clean stripping without tearing concrete faces', 'Colours the wall', 'Prevents termites'], answer: 'Allows clean stripping without tearing concrete faces', explanation: 'Also keeps plywood reusable longer.' },
      { question: 'Approximate weight of 1.0 m³ of fresh wet reinforced concrete is:', options: ['500 kg', '1,000 kg', '2,400 kg', '5,000 kg'], answer: '2,400 kg', explanation: 'Over two metric tonnes per cubic metre!' },
      { question: 'Which formwork element can safely be stripped earliest (~24–48 hours)?', options: ['Vertical column sides', 'Long-span beam soffit', 'Cantilever balcony deck', 'Transfer slab'], answer: 'Vertical column sides', explanation: 'They carry no vertical dead load.' },
      { question: 'What should vertical props ALWAYS rest on when standing over soft earth?', options: ['Broken tiles', 'Wide solid timber sole boards distributing the load', 'Empty paint cans', 'Sand mounds'], answer: 'Wide solid timber sole boards distributing the load', explanation: 'Prevents props sinking mid-pour and triggering collapse.' },
    ],
  },
];
