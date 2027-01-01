import type {ExtraSubjectTopic} from '../../types';

export const WELDING_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-welding-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'Third Term',
    order: 17,
    title: 'Welding Joints & Fabrication',
    summary: 'Multi-pass weld build-up (root, hot, fill, cap), gusset plates, bracing triangles, box girders, and sequence discipline for heavy structures.',
    readMinutes: 12,
    introduction:
      'Thick steel beams, water-tank towers, and trailer chassis cannot be welded safely in a single hurried pass. Stacking clean root, fill, and cap passes plus adding triangular gusset plates transfers immense structural loads cleanly.',
    definitions: [
      { term: 'Multi-Pass Weld', meaning: 'Filling deep thick V-grooves in layered stages: Root Pass → Hot/Fill Passes → smooth Cap Pass.' },
      { term: 'Root Pass', meaning: 'The very first deep bead bridging the bottom gap fusing both plate roots solidly together.' },
      { term: 'Cap Pass', meaning: 'Final outer neat slightly crowned layer (~1–2 mm reinforcement) sealing the groove smoothly flush.' },
      { term: 'Gusset Plate', meaning: 'Triangular/flat steel plate bolted or welded at truss corners distributing brace loads across wide weld lengths.' },
      { term: 'Stiffener Rib', meaning: 'Flat vertical bar welded inside I-beams or tank walls preventing thin steel buckling under load.' },
      { term: 'Inter-Pass Temperature', meaning: 'Allowing previous hot layers to cool down slightly (without dropping below min preheat) before running next pass.' },
    ],
    formulas: [
      { label: 'Multi-Pass Thickness Guideline', expression: 'Plate > 6–8 mm: Use Bevelled Root + Fill + Cap Passes', notes: 'Clean slag 100% after EVERY single pass before starting the next!' },
    ],
    notes: [
      'Avoid stacking weld seams tightly across all four faces at one exact cross-section—stagger splices where possible for stronger structural beams.',
    ],
    sections: [
      {
        heading: 'Staggering Joints & Bracing Tank Stands',
        paragraphs: [
          'A tall steel overhead water-tank tower relies on diagonal X-bracing welded into gusset corners so wind or sloshing water cannot rack rectangular legs sideways. Always carry legs down onto wide welded steel base plates bolted cleanly to concrete footings.',
        ],
      },
      {
        heading: 'Avoiding Over-Reinforced Cap Passes',
        paragraphs: [
          'Piling up an oversized tall mountain cap wastes rod and creates sharp stress notches at weld toes where fatigue cracks begin. Keep final reinforcement low, smooth, and feathered cleanly into base plate edges (~1–2 mm high).',
        ],
      },
    ],
    typesList: [
      { name: 'Root + Fill + Cap', description: 'Sequential thick-plate pressure/bridge butt weld buildup.' },
      { name: 'Corner Gussets', description: 'Prevent truss joint tearing under heavy roof/tank weight.' },
      { name: 'Web Stiffeners', description: 'Stop slender steel beam webs wrinkling under point loads.' },
    ],
    characteristics: [
      'Every pass leaves a slightly cleaner wider surface until final neat cap ripples finish flat.',
      'Chipped clean corners between passes stop trapped black slag ribbons.',
    ],
    advantages: [
      'Multi-pass welding refines grain structure in earlier layers through reheating!',
    ],
    disadvantages: [
      'Skipping slag cleaning between passes hides dangerous void cavities deep inside structural joints.',
    ],
    table: {
      title: 'Multi-Pass Thick Butt Weld Sequence',
      headers: ['Pass Layer', 'Purpose', 'Key Check'],
      rows: [
        ['1. Root Pass', 'Full bottom-gap fusion', 'Clean key-hole penetration'],
        ['2. Fill Pass(es)', 'Build groove depth evenly', 'Chip 100% slag between passes'],
        ['3. Cap Pass', 'Final neat low-crown cover', 'Smooth toe blend, zero undercut'],
      ],
    },
    diagram: {
      title: 'Layered Multi-Pass V-Groove Cross-Section',
      ascii:
        '      ___Cap___     (Pass 3 & 4 — smooth low crown)\n' +
        '    \\  Fill 2  /\n' +
        '     \\  Root  /     (Pass 1 — full bottom fusion!)\n' +
        '   ═══┴──────┴═══   (Thick >8 mm Bevelled Steel)',
      description: 'Each layer fuses cleanly to both side walls and the thoroughly cleaned layer beneath.',
    },
    workedExamples: [
      {
        problem: 'A fabricator designs a 4 m tall steel tower supporting a full 2,000-litre water tank (2 tonnes!). What three structural steel features prevent collapse?',
        steps: [
          '1. Diagonal X-bracing across all four sides turning rectangles into stiff triangles.',
          '2. Gusset plates at leg joints increasing weld length.',
          '3. Wide welded base plates anchor-bolted into concrete pad footings.',
        ],
        answer: 'Diagonal X-bracing, corner gusset plates, and anchored wide base plates on concrete footings.',
      },
    ],
    keyPoints: [
      'Build thick bevelled welds in clean Root → Fill → Cap passes.',
      'Always triangulate tall steel tank stands with diagonal cross-bracing.',
      'Keep final cap reinforcement smooth and low (1–2 mm)—not tall lumpy mounds.',
    ],
    topicSummary: 'Multi-pass discipline, gussets, stiffeners, and diagonal bracing turn simple bars into safe heavy-load structures.',
    practiceQuestions: [
      { question: 'What is the very first bead placed at the bottom of a thick bevelled V-groove butt weld?', options: ['Cap pass', 'Root pass', 'Paint seal', 'Tack cap'], answer: 'Root pass', explanation: 'Fuses the bottom edges together completely before filling.' },
      { question: 'What triangular steel plate reinforces truss corners and lengthens weld grip?', options: ['Base cap', 'Gusset plate', 'Slag shield', 'Washer'], answer: 'Gusset plate', explanation: 'Prevents concentrated tearing at intersecting braces.' },
      { question: 'Why is diagonal X-bracing vital on a tall steel overhead water-tank tower?', options: ['Decoration only', 'Triangulates legs to resist wind sway and lateral collapse', 'Reduces water weight', 'Holds paint'], answer: 'Triangulates legs to resist wind sway and lateral collapse', explanation: 'Unbraced rectangular towers fold sideways like hinges.' },
      { question: 'Ideal height of final cap reinforcement above flush plate level on a strong butt weld is:', options: ['0 mm hollow dip', '1–2 mm smooth slight crown', '12 mm sharp ridge', '25 mm mound'], answer: '1–2 mm smooth slight crown', explanation: 'Excessive tall mounds create fatigue stress notches.' },
      { question: 'What MUST occur between EVERY pass of a multi-pass stick weld?', options: ['Soak in water', 'Chip and wire-brush ALL slag clean', 'Paint red-oxide', 'Apply grease'], answer: 'Chip and wire-brush ALL slag clean', explanation: 'Stops weak trapped slag inclusions.' },
      { question: 'How does welding a flat stiffener rib inside an I-beam web improve structural capacity?', options: ['Lowers melting point', 'Stops thin web steel buckling sideways under heavy point loads', 'Cuts beam length', 'Softens flanges'], answer: 'Stops thin web steel buckling sideways under heavy point loads', explanation: 'Boosts shear/compression stability cleanly.' },
    ],
  },
  {
    id: 'sss-welding-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'Third Term',
    order: 18,
    title: 'Common Weld Defects & Causes',
    summary: 'Diagnosing porosity, slag inclusion, undercut, overlap, lack of fusion/penetration, cracks, spatter, and burn-through—prevention and repair.',
    readMinutes: 13,
    introduction:
      'A shiny painted weld can hide fatal inner cracks or Swiss-cheese gas pores! Learning to spot surface and internal defects teaches every welder to adjust heat, speed, angle, and cleanliness immediately.',
    definitions: [
      { term: 'Porosity', meaning: 'Small gas bubble pinholes trapped inside/on weld beads—caused by wind, damp rods, oil, rust, or too long an arc.' },
      { term: 'Undercut', meaning: 'A gouged-out groove melted along the weld edge toe weakening effective plate thickness—usually too high amps or fast travel.' },
      { term: 'Overlap (Cold Lap)', meaning: 'Excess weld metal rolling flat over un-melted steel edge without fusing—usually too low amps or slow travel.' },
      { term: 'Slag Inclusion', meaning: 'Trapped dark glassy flux pockets inside welds from poor inter-pass chipping or wrong rod angle.' },
      { term: 'Lack of Penetration', meaning: 'Failure of weld metal to reach full bottom depth of the joint root—weak snap point under load.' },
      { term: 'Cracking (Hot / Cold)', meaning: 'The MOST dangerous linear fracture defect caused by high carbon, wet hydrogen, restraint, or rapid water quenching.' },
    ],
    formulas: [
      { label: 'Core Defect Severity Rule', expression: 'Cracks & Lack of Fusion = ZERO Tolerance (Always Grind Out & Re-Weld!)', notes: 'Surface spatter looks ugly, whereas cracks grow silently until sudden catastrophic snap!' },
    ],
    notes: [
      'Never simply weld a pretty cap right over a visible crack—grind completely down to sound clean steel past both crack tips first!',
    ],
    sections: [
      {
        heading: 'Balancing Heat, Arc Length & Speed',
        paragraphs: [
          'Too HIGH current creates undercut, heavy spatter, and burn-through holes. Too LOW current causes sticking rods, cold overlap, and poor penetration. Too LONG an arc sucks air into the pool creating instant porosity. Steady short arc + crisp speed solves 80% of everyday faults.',
        ],
      },
      {
        heading: 'Removing Moisture & Contamination',
        paragraphs: [
          'Always wire-brush rust, paint, grease, and oil shiny bright before striking. Store electrodes dry and shield MIG/TIG arcs from fans and open doors.',
        ],
      },
    ],
    typesList: [
      { name: 'Porosity (Gas Holes)', description: 'Oil, damp rods, rust, wind, or long arc.' },
      { name: 'Undercut (Toe Groove)', description: 'Excess amps, erratic weave, steep wrong angle.' },
      { name: 'Cracks (Most Severe)', description: 'Hydrogen, high carbon, rapid cool, tight restraint.' },
    ],
    characteristics: [
      'Undercut acts like a notch tearing sheet steel right alongside the weld bead.',
      'Burn-through drops holes right out the bottom of thin pipe walls.',
    ],
    advantages: [
      'Catching defects early during practice builds reliable certified inspection-ready habits.',
    ],
    disadvantages: [
      'Grinding and re-welding defective joints triples labour and electrode cost.',
    ],
    table: {
      title: 'Common Weld Defect Diagnostic Matrix',
      headers: ['Defect Seen', 'Top Likely Cause', 'Corrective Fix'],
      rows: [
        ['Pinholes (Porosity)', 'Oil, rust, damp rod, wind, long arc', 'Clean bare steel, dry rod, shorten arc'],
        ['Groove at toe (Undercut)', 'Amps too high / moving too fast', 'Lower amps slightly, pause briefly at toes'],
        ['Lumpy un-fused roll (Overlap)', 'Amps too low / moving too slow', 'Raise amps, tighten speed & angle'],
        ['Burn-through hole', 'Too hot / huge root gap', 'Drop amps, use smaller rod or tight fit-up'],
        ['Line fracture (Crack)', 'High C, wet rod, rapid quench', 'Grind out fully, preheat, dry low-H₂ rod'],
      ],
    },
    diagram: {
      title: 'Undercut vs. Overlap Profiles',
      ascii:
        '  UNDERCUT (Weak Groove!):      OVERLAP (Un-fused Roll!):\n' +
        '       /‾‾‾‾\\                       /‾‾‾‾‾‾\\\n' +
        '  ═══__│    │__═══             ═══(________)═══\n' +
        '   (Amps too HIGH!)             (Amps too LOW!)',
      description: 'An ideal bead melts smoothly flush into base plate toes with zero gouge and zero overhang.',
    },
    workedExamples: [
      {
        problem: 'A welder finds neat-looking beads riddled with tiny dark holes (porosity) after welding a painted old fuel-drum bracket outside in brisk wind. Give 2 causes and fixes.',
        steps: [
          '1. Old paint/oil burns creating gas bubbles → grind bare shiny steel first.',
          '2. Brisk wind blows shield gas/vapor away → set up wind screen (and shorten arc length to ~2 mm).',
          'Note: NEVER weld/cut ANY drum that held petrol/diesel/flammable vapour without professional purging—explosive fatal hazard!',
        ],
        answer: 'Grind steel clean (never weld unpurged fuel drums!), block wind, dry rods, and shorten arc length.',
      },
    ],
    keyPoints: [
      'Cracks are the most severe weld defect—always grind out past both ends and re-weld.',
      'Porosity = contamination/moisture/wind/long arc.',
      'Undercut = too hot/fast; Overlap = too cold/slow.',
    ],
    topicSummary: 'Recognizing porosity, undercut, overlap, slag pockets, and cracks lets welders fix root parameters permanently.',
    practiceQuestions: [
      { question: 'Small clustered gas-bubble pinholes inside a weld bead are known as:', options: ['Undercut', 'Porosity', 'Overlap', 'Spatter'], answer: 'Porosity', explanation: 'Trapped gas from oil, rust, moisture, wind, or long arc.' },
      { question: 'Which defect appears as a melted-out groove along the base metal edge next to the weld?', options: ['Undercut', 'Overlap', 'Inclusion', 'Crown'], answer: 'Undercut', explanation: 'Reduces plate thickness and acts as a crack starter.' },
      { question: 'Which weld defect is universally considered MOST severe with zero tolerance in structures?', options: ['Light spatter specks', 'Cracking', 'Slight excess cap', 'Dark soot tint'], answer: 'Cracking', explanation: 'Sharp crack tips propagate violently under load.' },
      { question: 'Un-fused weld metal drooping over base steel without melting into the toe is called:', options: ['Overlap (cold lap)', 'Burn-through', 'Porosity', 'Keyhole'], answer: 'Overlap (cold lap)', explanation: 'Typical when amperage is too low or travel too sluggish.' },
      { question: 'How must a visible crack in a structural bracket weld be repaired properly?', options: ['Paint thick enamel over it', 'Weld straight over the top surface', 'Grind completely down to sound steel past both crack tips, then re-weld', 'Hammer flat cold'], answer: 'Grind completely down to sound steel past both crack tips, then re-weld', explanation: 'Otherwise the hidden crack spreads straight back upward.' },
      { question: 'Which extreme hazard warns against cutting/welding old empty petrol or solvent drums?', options: ['Soft steel', 'Residual vapours explode violently when ignited', 'Too much slag', 'Rust dust'], answer: 'Residual vapours explode violently when ignited', explanation: 'Even "empty" drums trap explosive vapour mixtures.' },
    ],
  },
  {
    id: 'sss-welding-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'Third Term',
    order: 19,
    title: 'Simple Weld Inspection & Testing',
    summary: 'Non-destructive testing (VT visual, dye penetrant, magnetic particle, ultrasonic, X-ray) vs destructive bend/nick-break tests.',
    readMinutes: 12,
    introduction:
      'Bridges, oil pipelines, and overhead water towers cannot wait for a crack to fail in service! Weld inspection verifies both outer neatness and hidden inner soundness using non-destructive (NDT) and destructive test coupons.',
    definitions: [
      { term: 'Visual Testing (VT)', meaning: 'First essential NDT check inspecting bead uniformity, fillet leg size, cracks, porosity, undercut, and alignment with gauges.' },
      { term: 'Non-Destructive Testing (NDT)', meaning: 'Inspection methods checking welds cleanly WITHOUT damaging the finished useful part.' },
      { term: 'Dye Penetrant Test (PT)', meaning: 'Spraying vivid red dye over cleaned steel, wiping excess, and dusting white developer to pull invisible surface cracks brightly into view.' },
      { term: 'Ultrasonic / Radiographic (UT/RT)', meaning: 'High-tech sound waves or X-ray film revealing buried internal voids, cracks, and slag inside thick pipelines.' },
      { term: 'Destructive Testing', meaning: 'Bending, pulling, or snapping practice sample coupons to prove a welder’s technique & machine settings hold full load.' },
      { term: 'Fillet Weld Gauge', meaning: 'Pocket metal template measuring leg length, throat thickness, and undercut depth accurately.' },
    ],
    formulas: [
      { label: 'Core Inspection Rule', expression: 'VT (Visual) Always Comes FIRST — Never Hide Rough Welds Under Paint Before Inspection!', notes: 'Inspect bare wire-brushed steel before primer covers surface pinholes or hairlines.' },
    ],
    notes: [
      'Dye penetrant (PT) works on non-magnetic stainless/aluminium too—whereas Magnetic Particle (MT) works ONLY on magnetic ferrous steels!',
    ],
    sections: [
      {
        heading: 'Low-Cost Shop Tests Every Fabricator Can Use',
        paragraphs: [
          'For water/fuel tanks: fill completely with water (hydrostatic leak check) or brush soapy water over welds under gentle low air pressure to spot weeping pinholes instantly. For student skill checks: clamp a welded flat strip in a vice and hammer-bend 90°–180° (guided bend test) checking for opening root cracks!',
        ],
      },
      {
        heading: 'NDT vs. Destructive Qualification',
        paragraphs: [
          'Real bridge girders get NDT (VT, PT, MT, UT, RT) so finished steel stays intact. Before welding the real bridge, welders pass destructive bend/tensile tests on scrap coupon plates to earn official certification.',
        ],
      },
    ],
    typesList: [
      { name: 'VT (Visual Inspection)', description: 'Fastest, cheapest check catching 70%+ of surface issues.' },
      { name: 'PT (Dye Penetrant)', description: 'Spots hairlines on stainless, aluminium, and mild steel.' },
      { name: 'MT (Magnetic Particle)', description: 'Fast field crack check on ferromagnetic steel only.' },
      { name: 'RT / UT (X-Ray / Ultrasound)', description: 'Sees deep buried defects inside oil pipelines & vessels.' },
    ],
    characteristics: [
      'Always wire-brush slag and spatter clean before visual or penetrant inspection.',
      'Radiographic (X-ray) testing emits dangerous radiation requiring cleared safety barriers.',
    ],
    advantages: [
      'NDT guarantees zero hidden flaws on critical safety-bearing steel.',
    ],
    disadvantages: [
      'UT/RT equipment is costly and requires certified NDT Level II operators.',
    ],
    table: {
      title: 'Common Weld Inspection Methods Compared',
      headers: ['Method', 'Type', 'Finds Which Defects?'],
      rows: [
        ['Visual (VT)', 'NDT', 'Undercut, size, surface cracks, overlap'],
        ['Dye Penetrant (PT)', 'NDT', 'Hairline SURFACE cracks (all non-porous metals)'],
        ['Magnetic Particle (MT)', 'NDT', 'Surface & near-surface (magnetic steel ONLY)'],
        ['Ultrasonic / X-Ray', 'NDT', 'Hidden INTERNAL slag, pores & cracks'],
        ['Guided Bend Test', 'Destructive', 'Root fusion & ductility on sample coupons'],
      ],
    },
    diagram: {
      title: 'Three-Step Dye Penetrant (PT) Crack Check',
      ascii:
        '   1. Clean & Spray Red Dye ──► 2. Wipe Surface Clean ──► 3. White Developer\n' +
        '      (seeps into crack!)          (dye stays inside!)       (bleeds bright RED line!)',
      description: 'Capillary pull draws hidden trapped dye straight out onto white powder developer.',
    },
    workedExamples: [
      {
        problem: 'A shop builds a stainless steel drinking-water tank and wants to check seams for invisible pinhole leaks and hairline surface cracks without cutting the tank. Name two safe tests.',
        steps: [
          'Stainless steel (304) is non-magnetic so Magnetic Particle (MT) will NOT work.',
          '1. Visual Testing (VT) + Dye Penetrant (PT) reveals hairline surface cracks cleanly.',
          '2. Hydrostatic water-fill leak test checks every seam visibly for weeping drips.',
        ],
        answer: 'Dye Penetrant (PT) + Hydrostatic water-fill leak test (plus Visual VT).',
      },
    ],
    keyPoints: [
      'Always perform Visual Testing (VT) on clean un-painted welds FIRST.',
      'MT works on magnetic steels only; PT works on stainless, aluminium, and steel.',
      'Hydrostatic water-fill tests confirm tanks are watertight before delivery.',
    ],
    topicSummary: 'Combining sharp visual checks, dye penetrant, leak tests, and NDT/bend tests assures safe reliable welds.',
    practiceQuestions: [
      { question: 'Which weld inspection method should ALWAYS be performed first on clean un-painted steel?', options: ['X-Ray', 'Visual Testing (VT)', 'Guided bend', 'Hammer destruction'], answer: 'Visual Testing (VT)', explanation: 'Quickly catches undercut, size, and surface cracks cheaply.' },
      { question: 'Which NDT method uses red dye and white developer powder to expose tiny hairline surface cracks?', options: ['Magnetic particle', 'Dye penetrant test (PT)', 'Ultrasonic', 'Hydrostatic'], answer: 'Dye penetrant test (PT)', explanation: 'Works on both magnetic and non-magnetic metals.' },
      { question: 'Why will Magnetic Particle (MT) testing NOT work on a 304 stainless steel or aluminium weld?', options: ['Too shiny', 'Neither metal is strongly magnetic', 'Too cold', 'Wrong thickness'], answer: 'Neither metal is strongly magnetic', explanation: 'Magnetic fields require ferromagnetic alloys.' },
      { question: 'Which NDT method detects buried INTERNAL slag pockets deep inside thick oil pipelines?', options: ['Ruler', 'Visual only', 'Ultrasonic (UT) or Radiographic X-Ray (RT)', 'Paint brush'], answer: 'Ultrasonic (UT) or Radiographic X-Ray (RT)', explanation: 'Penetrates solid steel to map interior cavities.' },
      { question: 'How is a destructive guided bend test normally used in welding certification?', options: ['On the real finished bridge girder', 'On scrap practice coupon strips to prove ductility and full root fusion', 'On paint cans', 'On gas bottles'], answer: 'On scrap practice coupon strips to prove ductility and full root fusion', explanation: 'Verifies welder skill without damaging final structures.' },
      { question: 'What simple shop test verifies a newly welded diesel/water storage tank has zero pinhole leaks?', options: ['Hydrostatic water-fill test', 'Spark test', 'Magnet test', 'File card test'], answer: 'Hydrostatic water-fill test', explanation: 'Filled water visibly weeps through even microscopic holes.' },
    ],
  },
  {
    id: 'sss-welding-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'Third Term',
    order: 20,
    title: 'Pipe Cutting & Fit-Up Intro',
    summary: 'Wrap-around pipe markers, bevelled pipe ends, 90° T-saddle/fish-mouth cope cuts, hi-lo alignment checks, tacking clock positions, and pipe safety.',
    readMinutes: 12,
    introduction:
      'Oil, gas, water, and structural handrails all join round pipes end-to-end or at 90° saddles. Clean square wrap-around markings, matched inner edges (zero hi-lo), and four spaced tacks make round joints strong and leak-free.',
    definitions: [
      { term: 'Wrap-Around Tape', meaning: 'Flexible heat-resistant strip wrapped snugly around a pipe to mark a perfectly square 360° circumference cut line.' },
      { term: 'Fish-Mouth (Saddle / Cope)', meaning: 'Curved U-shaped cutout trimmed into the end of one pipe so it hugs smoothly against the round side of another pipe at 90°.' },
      { term: 'Hi-Lo (Internal Misalignment)', meaning: 'Step mismatch between two abutting pipe walls—creates weak spots and blocks smooth fluid flow!' },
      { term: 'Root Gap & Land', meaning: 'Even ~2–3 mm gap and flat ~1.5–2 mm bevel nose (land) giving complete internal penetration.' },
      { term: 'Clock-Face Tacking', meaning: 'Placing 4 small balanced tacks at 12, 6, 3, and 9 o’clock checking alignment after every tack.' },
      { term: 'Pipe Stand / Roller V-Block', meaning: 'Sturdy V-cradle letting welders rotate horizontal pipes smoothly while welding comfortably on top (1G rolled!).' },
    ],
    formulas: [
      { label: 'Pipe Schedule / Wall Rule', expression: 'Check Matching OD AND Wall Thickness Before Welding Butt Pipes', notes: 'Welding thick Schedule 80 pipe straight to thin Schedule 40 leaves severe internal hi-lo!' },
    ],
    notes: [
      'Always weld the bottom (6 o’clock) slightly upward toward 3/9 and finish neatly at 12 o’clock on fixed horizontal pipes—overlapping start/stops cleanly!',
    ],
    sections: [
      {
        heading: 'Marking Square Cuts Around Round Pipe',
        paragraphs: [
          'Freehand eyes always spiral off crooked on round cylinders! Wrap a stiff paper collar or flexible wrap-around tape snugly until overlapping edges sit dead flush together, then trace crisp soapstone right around the edge.',
        ],
      },
      {
        heading: 'Tack-Welding & Feathering Tacks',
        paragraphs: [
          'Spacer wires (e.g., 2.5 mm bare rod bent into gap) hold uniform root gap while placing four equal tacks at 12–6–3–9 o’clock. Before running the root pass, feather/grind both sloped ends of each tack thin like a knife ramp so the root bead melts smoothly right through with zero cold lump!',
        ],
      },
    ],
    typesList: [
      { name: 'End-to-End Butt (V-Bevel)', description: 'Long water/oil pipelines & structural columns.' },
      { name: '90° Saddle (Fish-Mouth)', description: 'Handrails, tubular trusses, roll cages.' },
      { name: '45° Mitred Elbow', description: 'Two 22.5° cuts joining sharply for quick exhaust/duct bends.' },
    ],
    characteristics: [
      'Feathering tack ends eliminates buried root discontinuities.',
      'Pipe clamping rollers let small shop pipes spin safely in the easy flat position.',
    ],
    advantages: [
      'Tight uniform root fit-up makes smooth watertight internal penetration effortless.',
    ],
    disadvantages: [
      'Crooked pipe cuts create wide variable gaps that burn through on one side and lack fusion on the other.',
    ],
    table: {
      title: 'Pipe Fit-Up Quality Checklist',
      headers: ['Check Item', 'Standard Target', 'Prevented Fault'],
      rows: [
        ['End Cut Squareness', 'Wrap-around flush line', 'Uneven wide/narrow root gaps'],
        ['Hi-Lo Mismatch', '≤ 1.5 mm (near flush)', 'Weak step notch & flow block'],
        ['Tacking Pattern', '12, 6, 3, 9 o’clock balanced', 'Angled crooked pipe bend'],
        ['Tack Ends Before Root', 'Ground thin (feathered)', 'Cold start-stop leaks'],
      ],
    },
    diagram: {
      title: 'Clock-Face Pipe Tack Positions & V-Bevel',
      ascii:
        '           [12]\n' +
        '        ╭───────╮       Pipe 1   Pipe 2\n' +
        '   [9]  │   O   │  [3]    ═══\\   /═══\n' +
        '        ╰───────╯             │ │  <- 2–3 mm root gap\n' +
        '           [6]             (Zero Hi-Lo step!)',
      description: 'Opposite tacking holds gap and straightness steady before continuous root welding.',
    },
    workedExamples: [
      {
        problem: 'A fabricator tacks a 2-inch round handrail pipe straight end-on to another round upright tube without curving the end. What gap appears?',
        steps: [
          'A flat square cut touches only the crown ridge of the round upright while leaving huge triangular side gaps.',
          'Cutting a curved fish-mouth (saddle/cope) contour wraps tightly around the full upright circumference for clean strong sealing.',
        ],
        answer: 'Large weak crescent side gaps; notch a curved fish-mouth saddle cut first.',
      },
    ],
    keyPoints: [
      'Use a wrap-around strip (or flush paper collar) to mark square cuts on round pipes.',
      'Check zero hi-lo wall mismatch and tack balanced at 12, 6, 3, and 9 o’clock.',
      'Feather-grind tack ends thin before welding continuous root passes.',
    ],
    topicSummary: 'Square wrap-around marking, fish-mouth copes, balanced tacking, and feathered starts make pipe joints strong and watertight.',
    practiceQuestions: [
      { question: 'What tool wraps snugly around a round pipe to mark a perfectly square 360° cut line?', options: ['Try square alone', 'Wrap-around marking tape (or flush paper collar)', 'Plumb bob', 'Wire card'], answer: 'Wrap-around marking tape (or flush paper collar)', explanation: 'Overlapping flush edges guarantee true perpendicular alignment.' },
      { question: 'What is the curved cutout joining one round pipe tightly at 90° onto the side of another called?', options: ['Mitre flange', 'Fish-mouth (saddle/cope) cut', 'Edge seam', 'Lap weld'], answer: 'Fish-mouth (saddle/cope) cut', explanation: 'Matches the curved host cylinder evenly with minimal gap.' },
      { question: 'What does "Hi-Lo" mean during pipe butt fit-up?', options: ['High/low voltage', 'Internal wall step mismatch between misaligned pipe ends', 'Hot/cold metal', 'Paint sheen'], answer: 'Internal wall step mismatch between misaligned pipe ends', explanation: 'Weakens root fusion and disturbs fluid flow.' },
      { question: 'Why are the ends of pipe tack welds ground thin ("feathered") prior to running the root pass?', options: ['For shine', 'To blend smoothly so the root pass melts cleanly right through with zero cold lap', 'To shorten pipe', 'To cool steel'], answer: 'To blend smoothly so the root pass melts cleanly right through with zero cold lap', explanation: 'Removes thick blunt start barriers.' },
      { question: 'Which balanced clock-face order tacks round butt pipes straight without tilting?', options: ['1, 2, 3, 4 o’clock', '12, 6, 3, 9 o’clock', '12 o’clock only', '6 and 7 only'], answer: '12, 6, 3, 9 o’clock', explanation: 'Opposite pairs balance shrinkage evenly.' },
      { question: 'Cutting two 22.5° bevels on a pipe produces what total elbow angle when rotated together?', options: ['22.5°', '45°', '90°', '180°'], answer: '45°', explanation: '22.5° + 22.5° = 45° bend.' },
    ],
  },
  {
    id: 'sss-welding-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'Third Term',
    order: 21,
    title: 'Welding Symbols on Blueprints',
    summary: 'Decoding AWS/ISO reference line, arrow side vs other side, fillet/groove symbols, weld-all-around circle, field flag, leg size, and pitch.',
    readMinutes: 12,
    introduction:
      'Instead of cluttering steel drawings with long paragraphs, engineers draw one compact standardized welding symbol! Knowing the "arrow side vs other side" rule prevents welding the wrong side of an entire truss batch.',
    definitions: [
      { term: 'Reference Line', meaning: 'The horizontal backbone line of every welding symbol—ALL geometry data hangs ABOVE or BELOW it.' },
      { term: 'Arrow Side', meaning: 'Symbols placed BELOW the horizontal reference line mean weld on the SIDE the arrow tip touches!' },
      { term: 'Other Side', meaning: 'Symbols placed ABOVE the horizontal reference line mean weld on the OPPOSITE hidden face!' },
      { term: 'Weld-All-Around Symbol', meaning: 'A small open circle at the arrow-reference bend commanding a continuous seal weld around the full perimeter.' },
      { term: 'Field Weld Flag', meaning: 'A small triangular flag at the bend indicating the weld must be made ON SITE (not inside the shop!).' },
      { term: 'Tail', meaning: 'Optional V-fork at the rear end holding special notes (e.g., process "SMAW", rod "E7018", NDT note).' },
    ],
    formulas: [
      { label: 'Core AWS Arrow-Side Memory Aid', expression: 'BELOW Line = ARROW Side  |  ABOVE Line = OTHER Side  |  BOTH = Both Sides!', notes: 'Fillet triangle vertical leg ALWAYS sits on the LEFT side regardless of arrow direction!' },
    ],
    notes: [
      'Numbers to the LEFT of the fillet triangle specify Leg Size (e.g., 6 = 6 mm fillet); numbers to the RIGHT specify Length–Pitch (e.g., 50–150 = 50 mm welds spaced 150 mm centre-to-centre!).',
    ],
    sections: [
      {
        heading: 'Reading Intermittent (Stitch) Numbers Cleanly',
        paragraphs: [
          'A symbol reading `6  △  50–150` below the reference line translates precisely to: "On the arrow side, lay a 6 mm equal-leg fillet weld in 50 mm long stitches spaced 150 mm apart centre-to-centre." Clear, compact, and universally understood worldwide!',
        ],
      },
      {
        heading: 'Shop vs. Field Assembly Planning',
        paragraphs: [
          'Spotting the little triangular field-weld flag saves huge headaches—those joints wait until the steel frame is craned upright at the building site (bring generator, PPE, rods, and weather screen!).',
        ],
      },
    ],
    typesList: [
      { name: 'Fillet Triangle (△)', description: 'Tee, lap, and corner triangular weld beads.' },
      { name: 'V-Groove (V)', description: 'Full/partial penetration butt joint bevel.' },
      { name: 'Circle (○) & Flag (⚑)', description: 'Weld-all-around perimeter & on-site field weld.' },
    ],
    characteristics: [
      'Vertical leg of fillet triangle ALWAYS points left.',
      'Tail is omitted whenever no extra process note is required.',
    ],
    advantages: [
      'Eliminates language barriers across international oil, marine, and building drawings.',
    ],
    disadvantages: [
      'Flipping "above" vs "below" silently puts structural welds on the wrong beam face.',
    ],
    table: {
      title: 'Quick AWS Welding Symbol Decoder',
      headers: ['Symbol / Position', 'Meaning', 'Example'],
      rows: [
        ['Below Reference Line', 'Arrow side (touched face)', 'Weld near side'],
        ['Above Reference Line', 'Other side (opposite face)', 'Weld far side'],
        ['Open Circle at Bend', 'Weld all around', 'Seal base of pipe post'],
        ['Triangular Flag at Bend', 'Field / site weld', 'Bolt & weld on roof site'],
        ['6 △ 50–150', '6 mm fillet, 50 mm long @ 150 c/c', 'Intermittent stiffener'],
      ],
    },
    diagram: {
      title: 'Standard AWS Welding Symbol Anatomy',
      ascii:
        '                [Other Side ▲]   ⚑ (Field Flag)\n' +
        '   [Tail: E7018] ───────────────○──────────────► [Arrow points to joint!]\n' +
        '                [Arrow Side ▼]  (Circle = All-Around)',
      description: 'Read left-to-right: Leg size LEFT of shape, Length–Pitch RIGHT of shape, process in tail.',
    },
    workedExamples: [
      {
        problem: 'A blueprint shows `8  △  75–200` BELOW the reference line, with a small circle at the bend. Decode it.',
        steps: [
          'BELOW line → Arrow side (touched edge).',
          '△ → Fillet weld.',
          '8 → 8 mm fillet leg size.',
          '75–200 → 75 mm long stitch welds spaced 200 mm centre-to-centre.',
          'Circle → Note: if continuous all-around is specified, continuous 8 mm fillet all around perimeter (pitch applies to intermittent lengths).',
        ],
        answer: 'Arrow-side 8 mm fillet weld (75 mm welds at 200 mm centres; circle indicates perimeter all-around where applicable).',
      },
    ],
    keyPoints: [
      'Below line = Arrow side; Above line = Other side; Both = Both sides.',
      'Open circle at bend = Weld all around; Flag = Field/site weld.',
      'Size sits LEFT of the weld symbol; Length–Pitch sits RIGHT.',
    ],
    topicSummary: 'Fluency with AWS reference lines, triangles, circles, flags, and stitch numbers translates blueprints straight into accurate steelwork.',
    practiceQuestions: [
      { question: 'In AWS welding symbols, a fillet triangle placed BELOW the reference line means weld on the:', options: ['Other (far) side', 'Arrow (touched) side', 'Inside the pipe only', 'Top roof only'], answer: 'Arrow (touched) side', explanation: 'Below = Arrow side; Above = Other side.' },
      { question: 'What does a small open CIRCLE sitting at the junction between arrow and reference line command?', options: ['Drill a hole', 'Weld all around the continuous perimeter', 'Spot weld once', 'Grind flat'], answer: 'Weld all around the continuous perimeter', explanation: 'Common for sealing round posts and brackets completely.' },
      { question: 'What does a small triangular FLAG at the reference-line bend indicate?', options: ['Reject joint', 'Field weld (performed ON SITE rather than inside workshop)', 'Stainless steel', 'Gas welding only'], answer: 'Field weld (performed ON SITE rather than inside workshop)', explanation: 'Alerts crews to bring portable welding gear to site.' },
      { question: 'Where is the required fillet LEG SIZE printed relative to the triangle symbol?', options: ['To the LEFT of the triangle', 'Inside the tail only', 'Far to the right', 'Under the arrow tip'], answer: 'To the LEFT of the triangle', explanation: 'Size left; Length–Pitch right.' },
      { question: 'Decode `6 △ 50–150` placed on both sides of the reference line:', options: ['50 mm leg weld', '6 mm fillet welds, 50 mm long spaced 150 mm apart on BOTH sides', '150 welds total', '6 cm deep butt'], answer: '6 mm fillet welds, 50 mm long spaced 150 mm apart on BOTH sides', explanation: 'Compact notation for balanced intermittent welds.' },
      { question: 'Where are optional extra instructions like "SMAW" or "E7018" written on a welding symbol?', options: ['Above the arrow', 'Inside the rear tail fork', 'Inside the circle', 'Along the edge'], answer: 'Inside the rear tail fork', explanation: 'Tail holds special process, rod, or inspection notes.' },
    ],
  },
  {
    id: 'sss-welding-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'Third Term',
    order: 22,
    title: 'Rust Prevention & Priming Welds',
    summary: 'Deslagging, spatter chiselling, degreasing weld smoke, immediate red-oxide/zinc priming, coastal protection, and touch-up after site welding.',
    readMinutes: 11,
    introduction:
      'Welded joints almost ALWAYS rust FIRST—even faster than surrounding flat steel! Heat burns off mill scale and transit oil, leaving raw active iron exposed to humid tropical air and acidic flux residues.',
    definitions: [
      { term: 'Weld Spatter', meaning: 'Tiny solidified molten droplets stuck around weld seams; scrape/chisel clean BEFORE painting or they pop rust pimples!' },
      { term: 'Heat Tint / Oxide Scale', meaning: 'Rainbow blue/brown oxide skin flanking stainless welds; remove with pickling paste or stainless brush to prevent pitting rust.' },
      { term: 'Anti-Spatter Spray', meaning: 'Light silicone-free barrier misted beside welds beforehand so stray beads wipe off effortlessly without grinding.' },
      { term: 'Zinc-Rich Cold Galvanizing', meaning: 'High-zinc spray/paint applied to ground weld scars over galvanized pipe to restore sacrificial rust protection!' },
      { term: 'Touch-Up Field Prime', meaning: 'Immediately priming site-welded anchor joints once cool so bare seams do not bleed orange streaks down fresh plaster.' },
      { term: 'Pinholes / Seal Gaps', meaning: 'Microscopic gaps on overlapping lap joints trapping rainwater forever—seal with continuous bead or flexible PU caulk before priming.' },
    ],
    formulas: [
      { label: 'Post-Weld Coating Clock', expression: 'Deslag → Wire Brush → Degrease → Prime Within 2–4 Hours!', notes: 'Bare ground mild steel starts micro-rusting overnight in humid Nigerian workshops!' },
    ],
    notes: [
      'NEVER prime over black slag remnants or dusty grey grinder powder—paint floats loose and flakes away in weeks!',
    ],
    sections: [
      {
        heading: 'Protecting Welds on Galvanized Steel',
        paragraphs: [
          'Welding burns away the factory zinc coat ~25 mm beside every bead, creating a weak bright steel strip that rusts rapidly. Wire-brush white soot clean and spray two generous coats of zinc-rich cold galvanizing compound right over the weld seam!',
        ],
      },
      {
        heading: 'Finishing Crevices & Lap Edges',
        paragraphs: [
          'Stitch-welded outdoor lap joints leave tiny dark crevices sucking rainwater inward by capillary pull. Either seal-weld outdoors completely or run neat paintable exterior polyurethane sealant down un-welded crevices BEFORE topcoat enamel.',
        ],
      },
    ],
    typesList: [
      { name: 'Red-Oxide / Zinc Phosphate', description: 'Reliable low-cost shop primer for mild steel gates & trusses.' },
      { name: 'Cold Galvanizing (Zinc Spray)', description: 'Restores sacrificial defence over welded galvanized pipes.' },
      { name: 'Epoxy + Polyurethane Top', description: 'Heavy coastal marine & industrial water-tank protection.' },
    ],
    characteristics: [
      'Anti-spatter spray MUST be silicone-free if the gate will be painted later (silicone causes fish-eye cissing!).',
      'Clean rounded weld edges hold thicker paint film than razor-sharp burrs.',
    ],
    advantages: [
      'Immediate shop priming keeps finished gates gleaming rust-free for 5–10+ years.',
    ],
    disadvantages: [
      'Rushing outdoors unpainted in rain traps flash rust straight beneath future gloss.',
    ],
    table: {
      title: 'Post-Weld Prep & Coating Steps',
      headers: ['Step', 'Tool / Material', 'Why Critical'],
      rows: [
        ['1. Remove slag & spatter', 'Chipping hammer, scraper', 'Bumps crack paint & start rust'],
        ['2. Wire-brush & degrease', 'Steel brush + solvent rag', 'Removes smoke dust & hand oil'],
        ['3. Seal gaps / sharp edges', 'Seal bead / PU caulk / light bevel', 'Rain pools inside tight crevices'],
        ['4. Prime + 2× Topcoat', 'Red-oxide / Zinc + Enamel', 'Blocks oxygen & tropical rain'],
      ],
    },
    diagram: {
      title: 'Why Sharp Un-Ground Spatter Rusts First',
      ascii:
        '   Paint Film thins over sharp spatter peak! -> Pinpoint Rust!\n' +
        '        ┌───┐\n' +
        '   ─────┴(●)┴─────  (Chisel/scrape spatter flat BEFORE priming!)',
      description: 'Surface tension pulls wet paint thin away from sharp spatter balls and un-chamfered edges.',
    },
    workedExamples: [
      {
        problem: 'A fabricator installs a galvanized roof truss and leaves welded corner gussets bare after grinding zinc off. What happens after one rainy season?',
        steps: [
          'Grinding and arc heat stripped sacrificial zinc right off the weld zone.',
          'Rain corrodes the raw steel seam rapidly, staining ceilings brown and weakening truss bolts.',
          'Fix: Wire-brush immediately and coat with zinc-rich cold galvanizing primer + topcoat.',
        ],
        answer: 'Rapid localized rusting; immediately recoat burnt zones with zinc-rich cold galvanizing spray.',
      },
    ],
    keyPoints: [
      'Chisel spatter and chip slag completely BEFORE priming any weld.',
      'Prime bare steel within 2–4 hours—use zinc-rich cold galv on galvanized welds.',
      'Choose silicone-free anti-spatter spray when parts will be painted.',
    ],
    topicSummary: 'Thorough deslagging, degreasing, cold-galv zinc restoration, and prompt priming keep welded steelwork rust-free.',
    practiceQuestions: [
      { question: 'Why do welded seams typically rust faster than surrounding untouched flat steel if left unpainted?', options: ['Paint sticks better', 'Heat destroys protective oil/scale/zinc leaving raw reactive steel exposed', 'Welds absorb water', 'Too magnetic'], answer: 'Heat destroys protective oil/scale/zinc leaving raw reactive steel exposed', explanation: 'Must be wire-brushed and primed swiftly.' },
      { question: 'Which coating restores sacrificial protection over ground welds on galvanized pipes?', options: ['Plain chalk wash', 'Zinc-rich cold galvanizing compound', 'Motor oil only', 'Water'], answer: 'Zinc-rich cold galvanizing compound', explanation: 'Replaces vaporized factory zinc layer.' },
      { question: 'Why must weld spatter balls be scraped off BEFORE priming a gate?', options: ['They weigh 50 kg', 'Wet paint pulls thin over sharp peaks causing early pinpoint rust pimples', 'Changes steel grade', 'Blocks arc'], answer: 'Wet paint pulls thin over sharp peaks causing early pinpoint rust pimples', explanation: 'Flat clean steel carries uniform paint thickness.' },
      { question: 'Which property is essential when buying anti-spatter spray for gates that will be painted?', options: ['High silicone content', 'Silicone-free formula', 'Heavy motor grease', 'Saltwater base'], answer: 'Silicone-free formula', explanation: 'Silicone ruins paint adhesion with fish-eye cissing craters.' },
      { question: 'How do tiny un-welded crevices on outdoor steel lap joints promote hidden corrosion?', options: ['Blocks oxygen', 'Capillary action traps rain moisture continuously inside', 'Hardens steel', 'Zero effect'], answer: 'Capillary action traps rain moisture continuously inside', explanation: 'Seal-weld outdoors or caulk seams before topcoating.' },
      { question: 'What is the rainbow blue/brown heat oxide flanking fresh stainless welds that must be cleaned off?', options: ['Heat tint (oxide scale)', 'Spatter', 'Slag crust', 'Dross'], answer: 'Heat tint (oxide scale)', explanation: 'Weakens stainless corrosion shield until brushed/pickled clean.' },
    ],
  },
  {
    id: 'sss-welding-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'Third Term',
    order: 23,
    title: 'Maintenance of Welding Machines',
    summary: 'Daily/monthly preventive care for AC transformers, DC inverters, electrode holders, earth clamps, gas hoses/regulators, and safe lockout checks.',
    readMinutes: 11,
    introduction:
      'Welding machines breathe metallic grinding dust all day and endure brutal site voltage swings. Simple 5-minute weekly cleaning and cable checks prevent expensive blown IGBT inverter boards and dangerous electric shocks.',
    definitions: [
      { term: 'AVR / Voltage Protector', meaning: 'Stabilizer/surge relay safeguarding electronic DC inverters from unstable Nigerian mains/generator spikes.' },
      { term: 'Electrode Holder Insulation', meaning: 'Heat-proof bakelite/plastic jaw shrouds preventing live copper bars shocking bare skin or shorting steel benches.' },
      { term: 'Duty Cycle Overheat Trip', meaning: 'Built-in thermal sensor cutting welding output momentarily while the cooling fan protects windings from burning.' },
      { term: 'Compressed Air Blowout', meaning: 'Using clean DRY low-pressure air to blow metallic grinding dust off internal inverter circuit boards monthly.' },
      { term: 'Gas Hose Flash/Crack Check', meaning: 'Flexing red/blue rubber hoses checking for sun cracks, burns, or loose brass crimp clamps before lighting.' },
      { term: 'Lockout / Tagout (LOTO)', meaning: 'Physically unplugging and tagging a faulty machine "DO NOT USE" so no apprentice plugs it in unknowingly!' },
    ],
    formulas: [
      { label: 'Thermal Shutdown Rule', expression: 'When Overheat Light Turns ON: Leave Fan Running — NEVER Switch Power OFF Instantly!', notes: 'Keeping the fan spinning clears internal heat rapidly; cutting power traps oven-hot windings inside!' },
    ],
    notes: [
      'NEVER park an angle grinder spitting metal sparks straight into the cooling intake fan of an open DC inverter welder!',
    ],
    sections: [
      {
        heading: 'Weekly Visual Inspection Checklist',
        paragraphs: [
          'Check input mains plug and cable jacket for melted pins or bare copper. Inspect electrode holder spring tension and insulating jaws. Wire-brush corroded brass earth clamp teeth so current flows cleanly with zero hot glowing resistance. Coil cables loosely off damp concrete floors.',
        ],
      },
      {
        heading: 'Protecting MIG & Gas Rigs',
        paragraphs: [
          'Clear MIG nozzle spatter regularly with nozzle dip gel and trim clogged contact tips cleanly. Store spare gas cylinders capped securely upright inside shaded locked racks; replace cracked sun-baked hoses immediately.',
        ],
      },
    ],
    typesList: [
      { name: 'Daily Care', description: 'Check cables, earth clamp, lens cleanliness, keep away from grinder sparks.' },
      { name: 'Monthly Care', description: 'Unplug, open cover carefully, gently blow dry dust off inverter boards.' },
      { name: 'Fault Tagging (LOTO)', description: 'Tag damaged cords/regulators out of service immediately.' },
    ],
    characteristics: [
      'Grinding dust is electrically conductive iron—silent killer of modern PCB inverters!',
      'Using an inverter on a tiny overloaded generator triggers voltage sag damage.',
    ],
    advantages: [
      'Clean well-cooled machines run reliably for 8–12+ years without surprise mid-job breakdowns.',
    ],
    disadvantages: [
      'Wrapping frayed live cable in wet black tape causes severe shock hazards.',
    ],
    table: {
      title: 'Welding Equipment Preventive Maintenance',
      headers: ['Component', 'Common Failure', 'Preventive Action'],
      rows: [
        ['DC Inverter PCB', 'Shorted by iron grinding dust', 'Blow dry air monthly; aim sparks away'],
        ['Thermal Trip Light', 'Continuous over-duty welding', 'Let fan run to cool; obey duty cycle'],
        ['Earth Clamp Jaws', 'Weak rusty spring / hot glow', 'Brush clean, tighten bolt, replace worn'],
        ['Gas Hoses / Gauges', 'Cracks, leaks, jammed dial', 'Soap check regularly; never oil O₂!'],
      ],
    },
    diagram: {
      title: 'Safe Inverter Spark Separation Rule',
      ascii:
        '   [Grinder Sparks ──►]           [Inverter Intake Fan]\n' +
        '    (Aim AWAY at wall!)           (Clean cool dust-free air!)',
      description: 'Keeping metallic dust out of intake fans doubles electronic welding machine lifespan.',
    },
    workedExamples: [
      {
        problem: 'A DC inverter’s yellow thermal overload warning LED flashes on mid-job. Should the welder unplug it immediately or leave it switched ON idling?',
        steps: [
          'Thermal trip halts welding current automatically while keeping internal cooling fans spinning.',
          'Switching power OFF traps peak heat inside sensitive transistors, accelerating aging.',
          'Leave plugged IN with fan running until LED clears (~5–10 min), then drop amperage slightly or pace rests.',
        ],
        answer: 'Leave machine switched ON idling (not welding) so the cooling fan clears heat safely until the LED resets.',
      },
    ],
    keyPoints: [
      'Aim grinding sparks away from inverter cooling vents and blow dry dust monthly.',
      'Leave fan running when thermal overheat light trips—never yank power off hot.',
      'Tag faulty cords/clamps "DO NOT USE" (LOTO) and never tape bare live copper.',
    ],
    topicSummary: 'Clean cooling air, spark separation, snug cables, surge protection, and LOTO tagging keep shop gear safe and dependable.',
    practiceQuestions: [
      { question: 'Why is aiming angle-grinder sparks toward a DC inverter’s cooling fan destructive?', options: ['Just noisy', 'Conductive iron dust gets sucked onto electronic PCBs causing short circuits', 'Melts paint only', 'Lowers amps slightly'], answer: 'Conductive iron dust gets sucked onto electronic PCBs causing short circuits', explanation: 'Place machines well clear of grinding spray paths.' },
      { question: 'What should you do when a welder’s yellow thermal overload warning light turns ON?', options: ['Unplug immediately', 'Splash cold water on vents', 'Leave power ON idling so the fan cools windings until light clears', 'Kick the casing'], answer: 'Leave power ON idling so the fan cools windings until light clears', explanation: 'Forced airflow cools internal electronics rapidly.' },
      { question: 'What does LOTO (Lockout/Tagout) require when a welding cable has exposed bare copper?', options: ['Wrap in wet tissue', 'Keep welding lightly', 'Unplug and tag "DO NOT USE" until properly repaired/replaced', 'Hide behind bench'], answer: 'Unplug and tag "DO NOT USE" until properly repaired/replaced', explanation: 'Stops other workers suffering electric shocks.' },
      { question: 'How can a DC inverter be protected from unstable power spikes on Nigerian grids/generators?', options: ['Run extra long thin cords', 'Connect via a properly rated AVR / voltage protector', 'Remove earth wire', 'Turn fan off'], answer: 'Connect via a properly rated AVR / voltage protector', explanation: 'Safeguards sensitive rectifier and IGBT circuits.' },
      { question: 'Which maintenance fluid clears dust safely inside an UNPLUGGED inverter chassis?', options: ['Water hose', 'Clean DRY low-pressure compressed air', 'Motor oil spray', 'Salt spray'], answer: 'Clean DRY low-pressure compressed air', explanation: 'Zero moisture or conductive residue.' },
      { question: 'Why should corroded loose brass earth clamps be brushed and tightened promptly?', options: ['Better appearance only', 'Poor contact causes high heat, arcing, and unstable welding current', 'Changes AC to DC', 'Shortens rods'], answer: 'Poor contact causes high heat, arcing, and unstable welding current', explanation: 'Maintains smooth steady arc voltage.' },
    ],
  },
  {
    id: 'sss-welding-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-welding',
    term: 'Third Term',
    order: 24,
    title: 'Fabrication Workshop Costing',
    summary: 'Estimating steel lengths, electrode/disc consumables, power/diesel fuel, shop overheads, labour, fair profit markup, deposits, and Nigerian welding careers.',
    readMinutes: 12,
    introduction:
      'Welders build vital infrastructure from gates and market stalls to offshore rigs! Pricing every bar, electrode packet, diesel litre, labour hour, and fair margin ensures your shop grows sustainably into a thriving engineering business.',
    definitions: [
      { term: 'Cutting List', meaning: 'Itemized breakdown of every steel section, length, thickness, and count rounded UP to whole 6 m bars.' },
      { term: 'Consumables', meaning: 'Items used up directly during jobs: electrodes, cutting/grinding discs, shielding gas, primer, thinner, paint, chalk.' },
      { term: 'Generator / Power Fuel Cost', meaning: 'Realistic hourly diesel/petrol/tariff expense—critical in Nigerian welding shops running high-amp machines!' },
      { term: 'Overhead Allowance', meaning: 'Share of monthly shop rent, machine upkeep, tools, helmet lenses, and supervision spread across every quote.' },
      { term: 'Profit Markup', meaning: 'Planned margin added above total cost to fund upgrades, savings, and business growth.' },
      { term: 'Mobilization Deposit', meaning: 'Upfront payment (typically 60–70%) covering raw steel and consumable purchase prior to cutting.' },
    ],
    formulas: [
      { label: 'Complete Fabrication Quote Formula', expression: 'Quote = (Steel + Consumables + Fuel + Labour + Overhead) × (1 + Profit %)', notes: 'Never forget transport/installation labour, anchor bolts, and site welding generator haulage!' },
    ],
    notes: [
      'Record actual rods and discs spent per standard window guard/gate—real shop history turns every future estimate razor-sharp!',
    ],
    sections: [
      {
        heading: 'Capturing Hidden Consumable Costs',
        paragraphs: [
          'Apprentices often price steel angle iron accurately yet forget 1½ packets of E6013 rods, 4 thin cutting discs, 2 flap discs, red-oxide primer, diesel for 6 hours welding, and pickup van delivery—quietly wiping out their entire profit!',
        ],
      },
      {
        heading: 'High-Growth Nigerian Welding Career Paths',
        paragraphs: [
          'Master all-position SMAW, TIG, and blueprint reading to progress beyond roadside gates into structural steel erection, shipyard fabrication, industrial plant maintenance, ASME/API oil-and-gas pipeline welding, or running your own automated fabrication workshop.',
        ],
      },
    ],
    typesList: [
      { name: 'Direct Steel & Paint', description: 'Whole 6 m bars/sheets, hinges, locks, primer, enamel.' },
      { name: 'Shop Consumables & Fuel', description: 'Rods, discs, Ar/CO₂ gas, generator petrol/diesel.' },
      { name: 'Labour, Overhead & Margin', description: 'Hours × wage + rent/wear + sustainable profit %.' },
    ],
    characteristics: [
      'Include written validity date (e.g., 7–14 days) protecting against sudden steel price jumps.',
      'Reputable shops deliver spotless primed items on schedule with zero excuses.',
    ],
    advantages: [
      'Structured itemized quotes win serious estate, school, and commercial contracts.',
    ],
    disadvantages: [
      'Under-quoting to beat rivals traps workshops in debt and encourages cheap thin steel cuts.',
    ],
    table: {
      title: 'Sample Double Steel Gate Quotation Sheet (Illustrative ₦)',
      headers: ['Cost Line', 'Quantity / Basis', 'Amount (₦)'],
      rows: [
        ['SHS Tubes, Angle & Sheet Metal', 'Verified 6 m lengths + 5% waste', '185,000'],
        ['Hinges, Locks, Primer & Paint', 'Hardware + 2-coat rust shield', '38,000'],
        ['Rods, Discs, Gas & Gen Fuel', 'Direct shop consumables', '27,000'],
        ['Labour & Site Installation', '3 man-days + transport', '55,000'],
        ['Overhead (10%) + Profit (20%)', 'Subtotal ₦305k → +₦30.5k → ×1.2', '402,600'],
      ],
    },
    diagram: {
      title: 'Sustainable Welding Business Cost Cycle',
      ascii:
        '  Site Survey ──► Cutting List (6 m bars + 5% waste)\n' +
        '                        │\n' +
        '                        ▼\n' +
        '  + Consumables + Fuel + Labour + Overhead + Profit = Written Quote\n' +
        '                        │\n' +
        '                        ▼\n' +
        '  60–70% Deposit ──► Build Clean ──► Balance on Delivery!',
      description: 'Capturing every consumable and fuel cost keeps fabrication shops profitable and growing.',
    },
    workedExamples: [
      {
        problem: 'A small fabrication job costs ₦80,000 in steel, ₦15,000 consumables/fuel, ₦25,000 labour, and ₦10,000 overhead. Quote the selling price with a 20% markup.',
        steps: [
          'Total Cost = 80,000 + 15,000 + 25,000 + 10,000 = ₦130,000.',
          'Markup (20%) = 0.20 × 130,000 = ₦26,000.',
          'Selling Price = 130,000 + 26,000 = ₦156,000.',
        ],
        answer: 'Quoted selling price = ₦156,000.',
      },
    ],
    keyPoints: [
      'Always price consumables (rods, discs, gas, diesel) alongside raw steel bars.',
      'Set a clear quote validity window (7–14 days) during fluctuating steel markets.',
      'Collect a 60–70% mobilization deposit before buying steel and cutting.',
    ],
    topicSummary: 'Honest cutting lists, full consumable/fuel accounting, and clear deposits build profitable, respected Nigerian welding businesses.',
    practiceQuestions: [
      { question: 'Which recurring hidden expense MUST be included in Nigerian welding quotes when mains power is unavailable?', options: ['Paint shade name', 'Generator fuel (diesel/petrol) and machine runtime', 'Lunch menu', 'Road name'], answer: 'Generator fuel (diesel/petrol) and machine runtime', explanation: 'High-amp welders consume significant fuel hourly.' },
      { question: 'Why should written fabrication quotations include a short validity period (e.g., 7–14 days)?', options: ['To rush clients unfairly', 'Protects against sudden market spikes in steel bar prices', 'Required by WAEC', 'Avoids priming'], answer: 'Protects against sudden market spikes in steel bar prices', explanation: 'Prevents locked quotes turning unprofitable weeks later.' },
      { question: 'Total steel + consumables + labour + overhead = ₦200,000. At 25% markup, selling price is:', options: ['₦225,000', '₦240,000', '₦250,000', '₦300,000'], answer: '₦250,000', explanation: '200,000 × 1.25 = ₦250,000.' },
      { question: 'Which items belong under "Consumables" on a welding estimate sheet?', options: ['Shop rent', 'Electrodes, cutting discs, flap discs, shielding gas, primer', 'Angle grinder tool body', 'Welding table'], answer: 'Electrodes, cutting discs, flap discs, shielding gas, primer', explanation: 'Items physically consumed up during fabrication.' },
      { question: 'Why do professional workshops request a 60–70% mobilization deposit before starting?', options: ['To stop working early', 'Funds raw steel and consumable purchases safely and confirms client commitment', 'Avoids receipts', 'Skips welding'], answer: 'Funds raw steel and consumable purchases safely and confirms client commitment', explanation: 'Protects shop cash flow.' },
      { question: 'Which high-paying career sector hires certified all-position TIG/pipeline welders in Nigeria?', options: ['Bookshop cashier', 'Oil, gas, marine & offshore engineering sector', 'Dry cleaner', 'Florist'], answer: 'Oil, gas, marine & offshore engineering sector', explanation: 'ASME/API-certified welders earn premium international rates.' },
    ],
  },
];
