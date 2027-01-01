import type {ExtraSubjectTopic} from '../../types';

export const METALWORK_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-metalwork-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'Second Term',
    order: 9,
    title: 'Drilling, Countersinking & Reaming',
    summary: 'Pillar drill anatomy, twist drill geometry, RPM speed calculations, cutting fluids, countersinking, and precision reaming.',
    readMinutes: 13,
    introduction:
      'Drilling puts accurate holes into metal stock cleanly. Using the wrong spindle speed burns expensive drill bits instantly, while skipping a pilot clamp can spin sharp steel plates dangerously around the column.',
    definitions: [
      { term: 'Twist Drill', meaning: 'A helical fluted cutting tool made of HSS (High-Speed Steel) for drilling round holes in metal.' },
      { term: 'Cutting Speed (V)', meaning: 'The surface speed of a tool’s outer edge moving over metal, measured in metres per minute (m/min).' },
      { term: 'Reamer', meaning: 'A multi-fluted finishing cutter enlarging a slightly undersized hole to exact round tolerance and smooth finish.' },
      { term: 'Countersinking', meaning: 'Bevelling a hole entrance to 90° so flat-head screws sit completely flush.' },
      { term: 'Counterboring', meaning: 'Cutting a flat-bottomed cylindrical step recess so socket-head cap screws sit below the surface.' },
      { term: 'Machine Vice', meaning: 'A bolted steel clamp anchoring workpieces rigidly to a drill press table.' },
    ],
    formulas: [
      { label: 'Drill Spindle Speed (RPM)', expression: 'N = (1000 × V) / (π × D)', notes: 'V = cutting speed (m/min); D = drill diameter (mm). Big drills run SLOW; small drills run FAST.' },
    ],
    notes: [
      'Always clamp workpieces securely in a machine vice—NEVER hold spinning steel by hand on a pillar drill.',
    ],
    sections: [
      {
        heading: 'Twist Drill Geometry & Fluids',
        paragraphs: [
          'Standard HSS drills carry a 118° included point angle for general mild steel and aluminium. Use soluble oil emulsion or cutting oil to carry heat away, flush swarf up flutes, and double tool life.',
        ],
      },
      {
        heading: 'Finishing Holes with Reamers',
        paragraphs: [
          'Drilled holes often measure slightly triangular or oversized. Drill ~0.2–0.3 mm undersize first, drop RPM to roughly one-third drilling speed, and advance a straight/helical reamer smoothly without reversing rotation.',
        ],
      },
    ],
    typesList: [
      { name: 'Parallel Shank Drill (≤13 mm)', description: 'Grips inside standard 3-jaw keyed chucks.' },
      { name: 'Morse Taper Drill (>13 mm)', description: 'Locks directly into pillar drill spindle tapers.' },
      { name: 'Hand & Machine Reamers', description: 'Produce mirror-smooth exact bearing or dowel bores.' },
    ],
    characteristics: ['Large diameters require low RPM; tiny bits demand high RPM.'],
    advantages: ['Reaming achieves sub-0.02 mm bore roundness without a lathe.'],
    disadvantages: ['Reversing a reamer backward inside a hole instantly chips delicate cutting lands.'],
    table: {
      title: 'Typical HSS Cutting Speeds (Mild Drilling)',
      headers: ['Metal Type', 'Approx. V (m/min)', 'Recommended Coolant'],
      rows: [
        ['Mild Steel', '25 – 30', 'Soluble cutting oil'],
        ['Cast Iron', '18 – 22', 'Dry (light air blast)'],
        ['Brass', '45 – 60', 'Dry / light paraffin'],
        ['Aluminium', '60 – 90', 'Paraffin / soluble oil'],
      ],
    },
    diagram: {
      title: 'Countersink vs. Counterbore Hole Profiles',
      ascii:
        '   Countersink (90°):    Counterbore (Flat Step):\n' +
        '     ╲       ╱              │         │\n' +
        '      │     │               └──│   │──┘\n' +
        '      │     │                  │   │',
      description: 'Countersinks seat conical heads; counterbores seat cylindrical Allen heads.',
    },
    workedExamples: [
      {
        problem: 'Calculate spindle speed (RPM) to drill a 10 mm hole in mild steel at V = 30 m/min (π = 3.14).',
        steps: ['N = (1000 × 30) / (3.14 × 10) = 30,000 / 31.4 ≈ 955 rpm.'],
        answer: 'Approximately 955 rpm.',
      },
    ],
    keyPoints: [
      'Big drills spin slowly; small drills spin fast.',
      'Always anchor metal stock inside a clamped machine vice.',
      'Never run a reamer backward inside a finished bore.',
    ],
    topicSummary: 'Proper spindle RPM, rigid clamping, coolants, and reaming create clean exact holes safely.',
    practiceQuestions: [
      { question: 'Standard included point angle on a general-purpose HSS twist drill is:', options: ['45°', '90°', '118°', '160°'], answer: '118°', explanation: 'Balances rake strength for mild steel.' },
      { question: 'Which hole profile seats a flat conical screw head flush?', options: ['Reamed bore', 'Countersink', 'Counterbore', 'Slot'], answer: 'Countersink', explanation: 'Matches standard 90° screw cones.' },
      { question: 'Compared to small 3 mm drills, a large 25 mm drill must spin:', options: ['Much faster', 'Much slower', 'Identically', 'Backward'], answer: 'Much slower', explanation: 'Outer rim velocity rises with diameter.' },
      { question: 'What tool finishes an undersized drilled hole to exact smooth size?', options: ['Punch', 'Reamer', 'Rasp', 'File'], answer: 'Reamer', explanation: 'Multi-flute edges shave 0.2 mm cleanly.' },
      { question: 'How should thin steel plate be secured during pillar drilling?', options: ['Bare left hand', 'Rigidly clamped machine vice', 'Balanced on rag', 'Held with tongs'], answer: 'Rigidly clamped machine vice', explanation: 'Prevents spinning blade hazard.' },
      { question: 'Find RPM for a 20 mm drill at V = 31.4 m/min.', options: ['250 rpm', '500 rpm', '1,000 rpm', '2,000 rpm'], answer: '500 rpm', explanation: '(1000 × 31.4) / (3.14 × 20) = 500 rpm.' },
    ],
  },
  {
    id: 'sss-metalwork-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'Second Term',
    order: 10,
    title: 'Tapping & Die Threading',
    summary: 'ISO metric thread cutting with taper/second/plug taps, tapping drill size formula, external dies, and preventing snapped taps.',
    readMinutes: 12,
    introduction:
      'Cutting internal threads with taps and external threads with dies lets machinists assemble strong bolted machines, repair stripped engine threads, and build custom threaded shafts right at the bench.',
    definitions: [
      { term: 'Tap', meaning: 'A hardened fluted cutter slicing internal female screw threads inside a drilled hole.' },
      { term: 'Stock & Die', meaning: 'A circular cutting nut clamped in a twin-handle stock slicing external male threads on a rod.' },
      { term: 'Taper Tap', meaning: 'First tap in a 3-piece set with ~8 chamfered threads for easy straight alignment.' },
      { term: 'Plug (Bottoming) Tap', meaning: 'Final tap with almost no chamfer to cut full threads right to the bottom of blind holes.' },
      { term: 'Tapping Drill Size (TDS)', meaning: 'Exact undersized hole drilled before tapping: Major Diameter − Pitch.' },
      { term: 'Pitch', meaning: 'Distance measured parallel to axis between two adjacent thread crests (mm).' },
    ],
    formulas: [
      { label: 'Metric Tapping Drill Size', expression: 'TDS = D − P', notes: 'D = nominal bolt diameter (mm); P = thread pitch (mm).' },
    ],
    notes: ['Turn taps forward half a turn, then reverse a quarter turn to snap off curled swarf chips cleanly.'],
    sections: [
      {
        heading: 'Three-Tap Internal Threading Sequence',
        paragraphs: [
          'Always start squarely using the taper tap with tapping oil. Follow with the second (intermediate) tap, and finish blind holes with the plug/bottoming tap.',
        ],
      },
      {
        heading: 'External Threading with Split Circular Dies',
        paragraphs: [
          'Chamfer the steel rod end slightly at 45° so the die catches easily. Open the split die adjustment screw on the first pass, test nut fit, and tighten slightly for a snug smooth final pass.',
        ],
      },
    ],
    typesList: [
      { name: 'Taper Tap', description: 'Easy straight entry at hole mouth.' },
      { name: 'Second (Intermediate) Tap', description: 'Deepens full thread form.' },
      { name: 'Plug (Bottoming) Tap', description: 'Finishes threads inside blind holes.' },
    ],
    characteristics: ['Taps are extremely hard and brittle—sideways leverage snaps them instantly.'],
    advantages: ['Creates reliable reusable threaded joints directly inside solid metal plates.'],
    disadvantages: ['Extracting a snapped hardened tap inside steel is slow and difficult.'],
    table: {
      title: 'Common ISO Metric Coarse Tapping Drill Sizes',
      headers: ['Thread Size', 'Pitch P (mm)', 'TDS = D − P (mm)'],
      rows: [
        ['M6', '1.00', '5.0 mm'],
        ['M8', '1.25', '6.8 mm (6.75)'],
        ['M10', '1.50', '8.5 mm'],
        ['M12', '1.75', '10.2 mm (10.25)'],
      ],
    },
    diagram: {
      title: 'Three-Tap Set Profile Comparison',
      ascii:
        '  Taper:       /▓▓▓▓▓  (~8 chamfered threads)\n' +
        '  Second:      /▓▓▓▓▓  (~4 chamfered threads)\n' +
        '  Plug/Bottom: |▓▓▓▓▓  (~1–2 chamfered threads)',
      description: 'Progressive chamfers let each tap deepen the thread cleanly without binding.',
    },
    workedExamples: [
      {
        problem: 'Calculate the required tapping drill size for an M10 × 1.5 internal thread.',
        steps: ['TDS = D − P = 10 − 1.5 = 8.5 mm.'],
        answer: '8.5 mm drill bit.',
      },
    ],
    keyPoints: [
      'Metric tapping drill size = nominal diameter minus pitch (D − P).',
      'Advance half a turn and reverse a quarter turn to break swarf chips.',
      'Chamfer rod ends before starting external dies.',
    ],
    topicSummary: 'Exact drill sizing, lubrication, and chip-breaking turns cut crisp internal and external threads.',
    practiceQuestions: [
      { question: 'What tapping drill size is needed for M12 × 1.75?', options: ['10.25 mm', '11.0 mm', '9.5 mm', '12.0 mm'], answer: '10.25 mm', explanation: '12 − 1.75 = 10.25 mm.' },
      { question: 'Why reverse a tap roughly 1/4 turn every half turn forward?', options: ['To loosen vice', 'To break off trapped swarf chips cleanly', 'To cool oil', 'To slow work'], answer: 'To break off trapped swarf chips cleanly', explanation: 'Unbroken chips jam flutes and snap taps.' },
      { question: 'Which tap begins threading squarely at the mouth of a drilled hole?', options: ['Plug tap', 'Bottoming tap', 'Taper tap', 'Die nut'], answer: 'Taper tap', explanation: 'Long chamfer aligns the axis straight.' },
      { question: 'Which tool cuts external male threads on a solid steel rod?', options: ['Reamer', 'Split circular die', 'Centre punch', 'Scriber'], answer: 'Split circular die', explanation: 'Held inside a twin-handled die stock.' },
      { question: 'What eases die start onto the end of a round bar?', options: ['Blunt square edge', '45° chamfer filed on bar tip', 'Dry chalk', 'Paint'], answer: '45° chamfer filed on bar tip', explanation: 'Guides cutting teeth smoothly.' },
      { question: 'For M6 × 1.0 thread, what drill size is required?', options: ['4.0 mm', '5.0 mm', '5.5 mm', '6.0 mm'], answer: '5.0 mm', explanation: '6 − 1.0 = 5.0 mm.' },
    ],
  },
  {
    id: 'sss-metalwork-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'Second Term',
    order: 11,
    title: 'Sheet Metal Folding & Bending',
    summary: 'Bend allowance, folding bars, box-and-pan brakes, wired edges, grooved seams, and springback control.',
    readMinutes: 12,
    introduction:
      'Thin sheet metal gains extraordinary stiffness when bent into channels, trays, toolboxes, and air ducts. Neat pattern development, safe folded hems, and accurate folding allowances ensure lids snap together cleanly.',
    definitions: [
      { term: 'Hem (Folded Edge)', meaning: 'A narrow sheet edge folded flat back onto itself to eliminate sharp edges and boost rigidity.' },
      { term: 'Wired Edge', meaning: 'Sheet rolled smoothly around a stiff steel wire for strong rims on buckets and funnels.' },
      { term: 'Springback', meaning: 'Slight elastic unwinding of a bent sheet back toward flat once forming pressure releases.' },
      { term: 'Folding Bars', meaning: 'Twin heavy steel bars clamped along a bend line inside a vice for crisp straight bends.' },
      { term: 'Grooved Seam', meaning: 'Interlocking folded hook edges locked tightly with a grooving punch to join cylindrical ducts.' },
      { term: 'Box-and-Pan Brake', meaning: 'A sheet bending machine with removable fingers allowing four-sided box trays.' },
    ],
    notes: ['Always use a soft wooden or rawhide mallet when dressing sharp sheet folds cleanly.'],
    sections: [
      {
        heading: 'Stiffening Sheet Metal Edges',
        paragraphs: [
          'Bare cut steel sheets slice hands dangerously and flop flexibly. Adding a single hem, double hem, or wired edge turns thin 0.8 mm sheet into safe, stiff commercial hardware.',
        ],
      },
      {
        heading: 'Over-Bending for Springback',
        paragraphs: [
          'Because metals retain slight elasticity, bending strictly to 90° often relaxes back to 92°–94°. Bend slightly past 90° (e.g., 93°) so elastic recovery stops right on dead square.',
        ],
      },
    ],
    typesList: [
      { name: 'Single & Double Hem', description: 'Safe folded rims for toolboxes and trays.' },
      { name: 'Wired Edge', description: 'Circular heavy rim stiffener for buckets/funnels.' },
      { name: 'Grooved & Knocked-Up Seams', description: 'Leak-resistant mechanical joints without solder.' },
    ],
    characteristics: ['Cold working boosts local corner strength along bend lines.'],
    advantages: ['Produces ultra-light rigid enclosures with minimal raw metal.'],
    disadvantages: ['Tight zero-radius bends crack brittle alloys like hard aluminium.'],
    table: {
      title: 'Common Sheet Metal Seams & Edges',
      headers: ['Joint / Edge', 'Purpose', 'Example Product'],
      rows: [
        ['Safe Hem', 'Hide razor edge + stiffen', 'Tool trays, dustpans'],
        ['Wired Edge', 'Heavy tubular rim strength', 'Buckets, watering cans'],
        ['Grooved Seam', 'Join cylinder edges without welding', 'Air ducts, stove pipes'],
        ['Knocked-Up Seam', 'Seal flat bottom onto tube', 'Oil cans, metal boxes'],
      ],
    },
    diagram: {
      title: 'Safe Hem & Grooved Seam Profiles',
      ascii:
        '  Safe Single Hem:  ╔═══════   (Folded flat back)\n' +
        '  Grooved Seam:     ══╦══      (Twin hooks locked flush)\n' +
        '                      ╩',
      description: 'Interlocking folded sheet rims remove sharp hazards and add strength.',
    },
    workedExamples: [
      {
        problem: 'A galvanized dustpan side measures 120 mm flat height. Add a 6 mm single safe hem along the top edge. Calculate blank height.',
        steps: ['Blank height = 120 + 6 = 126 mm.'],
        answer: '126 mm blank height.',
      },
    ],
    keyPoints: [
      'Always fold hems or wire rims to eliminate hazardous bare sheet edges.',
      'Slightly over-bend past 90° to cancel elastic springback.',
      'Strike folded sheet joints using wood or rawhide mallets.',
    ],
    topicSummary: 'Controlled folding, hems, seams, and springback allowances transform floppy sheet into rigid products.',
    practiceQuestions: [
      { question: 'Why fold a hem along exposed sheet metal rims?', options: ['Adds rust', 'Removes sharp razor edge and stiffens panel', 'Lowers weight', 'Hides solder'], answer: 'Removes sharp razor edge and stiffens panel', explanation: 'Creates a safe rounded doubled rim.' },
      { question: 'What is elastic springback in sheet bending?', options: ['Cracking', 'Slight relaxing backward once bending force stops', 'Rusting', 'Overheating'], answer: 'Slight relaxing backward once bending force stops', explanation: 'Metals spring slightly open after forming.' },
      { question: 'Which hammer dresses sharp sheet folds without leaving dents?', options: ['Sledgehammer', 'Wooden or rawhide mallet', 'Pointed pick', 'Cold chisel'], answer: 'Wooden or rawhide mallet', explanation: 'Soft faces protect galvanized coatings.' },
      { question: 'Which seam locks two edges of a sheet-metal air duct?', options: ['Butt weld', 'Grooved seam', 'Simple tape', 'Dado'], answer: 'Grooved seam', explanation: 'Interlocking hooks flattened by grooving punch.' },
      { question: 'Which machine bends all four upward sides of a sheet metal tray?', options: ['Lathe', 'Box-and-pan brake', 'Pillar drill', 'Grinder'], answer: 'Box-and-pan brake', explanation: 'Removable finger clamps clear earlier side walls.' },
      { question: 'A cylinder seam wraps steel around a stiff rim rod. Name it:', options: ['Lap joint', 'Wired edge', 'Double bevel', 'Mitre'], answer: 'Wired edge', explanation: 'Prevents bucket rim denting.' },
    ],
  },
  {
    id: 'sss-metalwork-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'Second Term',
    order: 12,
    title: 'Riveting & Mechanical Fastening',
    summary: 'Solid vs blind (pop) rivets, rivet head shapes, diameter rules, riveting sequence, and bolted locking devices.',
    readMinutes: 12,
    introduction:
      'Solid and blind pop rivets remain essential for joining thin aluminium sheets and dissimilar metals permanently without heat distortion.',
    definitions: [
      { term: 'Solid Rivet', meaning: 'A smooth ductile metal pin inserted through aligned holes and upset with a hammer and snap.' },
      { term: 'Pop (Blind) Rivet', meaning: 'A hollow tubular rivet pulled shut from one side only using a hand riveter when rear access is blocked.' },
      { term: 'Rivet Set & Snap', meaning: 'Hardened forming punches that pull sheets tight and shape a neat dome on solid rivet tails.' },
      { term: 'Pitch', meaning: 'Centre-to-centre distance between neighbouring rivets along one seam line.' },
      { term: 'Spring Washer', meaning: 'A split helical steel ring resisting bolt loosening under engine or machine vibration.' },
      { term: 'Edge Distance', meaning: 'Minimum gap from rivet hole centre to plate edge (typically 1.5 × D) stopping sheet tear-out.' },
    ],
    notes: ['Match rivet material to sheet material to prevent galvanic corrosion.'],
    sections: [
      {
        heading: 'Setting a Solid Rivet Cleanly',
        paragraphs: [
          'For strong solid lap joints, allow protruding shank length ≈ 1.5 × rivet diameter beyond plate surface. Set sheets tight with a rivet set, flatten tail squarely, then finish a crisp dome using a cupped rivet snap.',
        ],
      },
      {
        heading: 'Preventing Vibration Loosening on Bolts',
        paragraphs: [
          'Ordinary nuts vibrate loose quickly on generators and bikes. Lock fasteners safely using spring washers, nylon-insert locknuts (Nyloc), castle nuts with split cotter pins, or twin jam nuts.',
        ],
      },
    ],
    typesList: [
      { name: 'Snap (Round) Head Rivet', description: 'Classic structural steel & boiler joint.' },
      { name: 'Countersunk Rivet', description: 'Aerodynamic flush aircraft skins.' },
      { name: 'Pop (Blind) Rivet', description: 'Fast one-sided sheet duct & box assembly.' },
    ],
    characteristics: ['Permanent joint without melting heat or warpage.'],
    advantages: ['Joins dissimilar metals easily; pop rivets install from one side.'],
    disadvantages: ['Requires drilling/grinding to disassemble.'],
    table: {
      title: 'Solid Rivet vs. Blind Pop Rivet',
      headers: ['Feature', 'Solid Rivet', 'Blind Pop Rivet'],
      rows: [
        ['Access Needed', 'Both front & rear faces', 'Front face only'],
        ['Shear Strength', 'Very high (heavy structure)', 'Moderate (light sheet)'],
        ['Tool Used', 'Hammer, set, dolly, snap', 'Hand/pneumatic pop riveter'],
      ],
    },
    diagram: {
      title: 'Solid Rivet Sizing Proportions',
      ascii:
        '      [Snap Head]        [Protrusion ≈ 1.5 × D]\n' +
        '      ╭───╮              │   │\n' +
        '  ════╧═══╧════  Plates  ╘═══╛\n' +
        '      │ D │   ◄── Edge distance ≥ 1.5 × D',
      description: 'Proper tail projection forms a full dome without starving or splitting.',
    },
    workedExamples: [
      {
        problem: 'Two 4 mm plates joined with a 6 mm solid rivet. Calculate total rivet length (protrusion = 1.5 × D).',
        steps: ['Grip = 4+4 = 8 mm; Tail = 1.5×6 = 9 mm; Total = 17 mm.'],
        answer: '17 mm rivet length.',
      },
    ],
    keyPoints: [
      'Blind pop rivets require access from only one side.',
      'Match rivet alloy to base sheets to avoid galvanic rust.',
      'Use split pins, Nyloc nuts, or spring washers wherever vibration exists.',
    ],
    topicSummary: 'Solid rivets, pop rivets, and anti-vibration nut locking deliver safe mechanical joints without heat warp.',
    practiceQuestions: [
      { question: 'Which rivet installs when only the front side is accessible?', options: ['Solid snap rivet', 'Blind (pop) rivet', 'Hot boiler rivet', 'Threaded stud'], answer: 'Blind (pop) rivet', explanation: 'Pulling mandrel flares hidden rear sleeve.' },
      { question: 'Recommended tail protrusion for upsetting a snap-head solid rivet:', options: ['0.5 × D', '1.5 × D', '5.0 × D', '0.1 × D'], answer: '1.5 × D', explanation: 'Supplies exact metal volume for a neat dome.' },
      { question: 'Minimum safe edge distance from rivet hole centre to plate rim:', options: ['0.5 × D', '1.5 × D', '4.0 × D', '0 mm'], answer: '1.5 × D', explanation: 'Prevents tearing out the edge.' },
      { question: 'Why use aluminium rivets on aluminium sheets?', options: ['Cheaper', 'Prevents galvanic corrosion', 'Stronger than steel', 'Easy paint'], answer: 'Prevents galvanic corrosion', explanation: 'Stops electrochemical pitting.' },
      { question: 'Which nut locks directly with a split steel cotter pin?', options: ['Wing nut', 'Castle nut', 'Square nut', 'Cap nut'], answer: 'Castle nut', explanation: 'Slots align pin through drilled bolt.' },
      { question: 'Two 3 mm plates with 4 mm rivet need length:', options: ['6 mm', '10 mm', '12 mm', '18 mm'], answer: '12 mm', explanation: '(3+3) + (1.5 × 4) = 12 mm.' },
    ],
  },
  {
    id: 'sss-metalwork-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'Second Term',
    order: 13,
    title: 'Soft Soldering & Hard Brazing',
    summary: 'Capillary joining below vs above 450°C, tin-lead/lead-free solders, copper soldering irons, brazing fluxes, and sweat joints.',
    readMinutes: 13,
    introduction:
      'Soldering and brazing unite metals cleanly by melting a filler alloy into tight gaps without melting the parent metals themselves.',
    definitions: [
      { term: 'Soft Soldering', meaning: 'Joining metals below 450°C using low-melt tin alloys (~183–230°C).' },
      { term: 'Hard Brazing', meaning: 'Joining strong metals above 450°C using brass/silver filler rods and borax flux.' },
      { term: 'Capillary Action', meaning: 'Surface-tension draw pulling molten filler smoothly inside tight mating gaps.' },
      { term: 'Flux', meaning: 'Chemical agent stripping surface oxides during heating so molten filler wets bare metal.' },
      { term: 'Tinning', meaning: 'Coating a clean hot soldering iron tip with a shiny bright film of solder before working.' },
      { term: 'Cold Joint', meaning: 'Dull cracked high-resistance solder joint caused by insufficient heat or premature movement.' },
    ],
    notes: ['Clean bright metal + fresh flux + proper temperature = instant shiny capillary flow.'],
    sections: [
      {
        heading: 'Soft Soldering Electrical & Sheet Joints',
        paragraphs: [
          'Always heat the joint metals—NOT just the solder wire—so molten solder flows evenly via capillary action. Use rosin-core flux on electronics and wash off acid fluxes after heavy sheet metal jobs.',
        ],
      },
      {
        heading: 'Hard Brazing Strength',
        paragraphs: [
          'Using an oxy-acetylene or propane torch with borax flux paste, brazing draws brass or silver-alloy filler between clean steel tubes or copper pipes, yielding leak-proof joints far stronger than soft solder.',
        ],
      },
    ],
    typesList: [
      { name: 'Soft Solder', description: 'Electronics PCBs, tin-plate funnels, gutters (<450°C).' },
      { name: 'Silver Brazing', description: 'Air-conditioning copper lines & refrigeration valves.' },
      { name: 'Bronze Brazing', description: 'Heavy steel frame repairs & cast-iron brazing.' },
    ],
    characteristics: ['Base metals stay completely solid throughout the process.'],
    advantages: ['Joins dissimilar metals easily with minimal heat distortion.'],
    disadvantages: ['Soft solder cannot support heavy structural loads or high temperatures.'],
    table: {
      title: 'Soft Soldering vs. Hard Brazing',
      headers: ['Parameter', 'Soft Soldering', 'Hard Brazing'],
      rows: [
        ['Threshold Temp', 'Below 450°C', 'Above 450°C (~650–900°C)'],
        ['Filler Alloy', 'Tin-lead / Lead-free tin', 'Brass / Silver-copper alloys'],
        ['Flux Type', 'Rosin / Zinc chloride', 'Borax / Fluoride paste'],
        ['Joint Strength', 'Low', 'High (pressure pipes, frames)'],
      ],
    },
    diagram: {
      title: 'Capillary Action Inside Sweat Pipe Joint',
      ascii:
        '   [Torch Heat] ──► [Copper Tube]\n' +
        '   [Molten Solder/Braze] ──► drawn tightly into narrow ring gap',
      description: 'Surface tension pulls molten filler deeply through uniform 0.05–0.15 mm clearances.',
    },
    workedExamples: [
      {
        problem: 'Why must a high-pressure AC copper coil use silver brazing instead of soft solder?',
        steps: ['AC coils endure high gas pressure, thermal cycling, and vibration where soft solder fails.'],
        answer: 'High pressure, heat, and vibration require high-strength silver brazing.',
      },
    ],
    keyPoints: [
      'Soldering happens below 450°C; brazing happens above 450°C.',
      'Flux chemically removes oxides so molten filler wets bare metal.',
      'Capillary action draws filler inside clean tight mating gaps.',
    ],
    topicSummary: 'Cleanliness, flux, and proper heat produce bright, leak-proof soldered and brazed joints.',
    practiceQuestions: [
      { question: 'Temperature dividing line between soft soldering and hard brazing:', options: ['100°C', '250°C', '450°C', '1,000°C'], answer: '450°C', explanation: 'Standard threshold.' },
      { question: 'Purpose of flux during heating?', options: ['Adds weight', 'Prevents & dissolves surface oxides so filler flows', 'Cools metal', 'Hardens steel'], answer: 'Prevents & dissolves surface oxides so filler flows', explanation: 'Oxide skin blocks solder wetting.' },
      { question: 'Force pulling molten solder inside narrow tight gaps:', options: ['Gravity alone', 'Capillary action', 'Magnetism', 'Friction'], answer: 'Capillary action', explanation: 'Surface tension draws liquid into tight clearance.' },
      { question: 'Common flux for high-temperature brass brazing:', options: ['Rosin', 'Borax', 'Plain water', 'Grease'], answer: 'Borax', explanation: 'Shields hot red steel/copper.' },
      { question: 'Why coat a soldering iron tip bright silver before working?', options: ['Tinning transfers heat efficiently', 'Prevents bending', 'Stops sparks', 'Decoration'], answer: 'Tinning transfers heat efficiently', explanation: 'Wet solder bridges air gaps.' },
      { question: 'What causes a dull grainy weak solder joint?', options: ['Clean copper', 'Moving parts before solidifying (cold joint)', 'Sharp tip', 'Fresh rosin'], answer: 'Moving parts before solidifying (cold joint)', explanation: 'Disturbs crystallization.' },
    ],
  },
  {
    id: 'sss-metalwork-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'Second Term',
    order: 14,
    title: 'Arc & Gas Welding Introduction',
    summary: 'Fusion welding overview comparing Shielded Metal Arc Welding (MMAW/Stick) and Oxy-Acetylene gas welding safely.',
    readMinutes: 13,
    introduction:
      'Fusion welding melts parent metals together so they coalesce into one solid continuous bar upon cooling.',
    definitions: [
      { term: 'Fusion Welding', meaning: 'Joining metals permanently by melting edges together, usually with a matching filler rod.' },
      { term: 'Arc Welding (MMAW)', meaning: 'Electric arc struck between a flux-coated electrode and grounded workpiece.' },
      { term: 'Slag', meaning: 'Hard glassy crust formed from melted electrode flux protecting cooling hot weld metal from air.' },
      { term: 'Oxy-Acetylene Flame', meaning: 'Intense ~3,100°C flame burning acetylene gas mixed with pure cylinder oxygen.' },
      { term: 'Arc Eye', meaning: 'Painful UV burn of eye corneas from viewing an exposed welding arc without shade glass.' },
      { term: 'Weld Pool', meaning: 'Molten puddle of fused parent and filler metal advancing along the joint.' },
    ],
    notes: ['ALWAYS wear a Shade 10–12 welding helmet and warn bystanders before striking an arc.'],
    sections: [
      {
        heading: 'Arc Welding Essentials',
        paragraphs: ['Electric arcs exceed 5,000°C. Coated electrodes release shielding gas and liquid slag protecting the molten weld pool.'],
      },
      {
        heading: 'Oxy-Acetylene Neutral Flame',
        paragraphs: ['Equal oxygen and acetylene produce a crisp inner blue neutral cone ideal for mild steel.'],
      },
    ],
    typesList: [
      { name: 'Shielded Metal Arc (Stick)', description: 'Outdoor gates, frames, structural beams.' },
      { name: 'Oxy-Acetylene Gas', description: 'Thin sheet welding, brazing, and flame cutting thick plate.' },
    ],
    characteristics: ['Permanent metallurgical bonds equal in strength to parent plate.'],
    advantages: ['Fast leak-proof structural assembly replacing heavy bolted plates.'],
    disadvantages: ['Intense UV rays, toxic fumes, spatter burns, and thermal warping.'],
    table: {
      title: 'Arc Welding vs. Gas Welding',
      headers: ['Feature', 'Electric Arc (MMAW)', 'Oxy-Acetylene Gas'],
      rows: [
        ['Heat Source', 'Electric arc (~5,000°C)', 'Oxygen + acetylene flame (~3,100°C)'],
        ['Electricity Needed?', 'Yes', 'No (portable gas cylinders)'],
        ['Best Thickness', 'Medium to thick plate', 'Thin sheet, brazing & cutting'],
        ['Eye Protection', 'Shade 10–12 dark helmet', 'Shade 4–5 tinted goggles'],
      ],
    },
    diagram: {
      title: 'Stick Arc Welding Cross-Section',
      ascii:
        '     [Electrode Core + Flux Coating]\n' +
        '                │  ◄── Shielding Gas Cloud\n' +
        '                ⚡  Arc (~5,000°C)\n' +
        '   ═════════[Slag][Molten Pool]═════════ Base Steel',
      description: 'Coated flux protects molten steel from air while depositing protective cooling slag.',
    },
    workedExamples: [
      {
        problem: 'Identify the hard glassy layer chipped off a fresh stick weld bead and state why it formed.',
        steps: ['Melted flux floats atop molten steel to block oxygen and cools into glassy slag.'],
        answer: 'Slag—chip clean with a chipping hammer and wire brush.',
      },
    ],
    keyPoints: [
      'Fusion welding melts base metals together into one continuous joint.',
      'Chip away all slag before running second passes or painting.',
      'Protect eyes strictly against invisible UV arc radiation.',
    ],
    topicSummary: 'Understanding arc and gas fundamentals launches safe, strong structural metal joining.',
    practiceQuestions: [
      { question: 'Dark glassy crust left atop a cooling stick weld:', options: ['Rust', 'Slag', 'Solder', 'Oil'], answer: 'Slag', explanation: 'Solidified protective flux.' },
      { question: 'Eye burn from looking at bare welding arcs:', options: ['Dry eye', 'Arc eye (UV flash)', 'Stye', 'Strain'], answer: 'Arc eye (UV flash)', explanation: 'Ultraviolet light blisters cornea.' },
      { question: 'Preferred oxy-acetylene flame for mild steel:', options: ['Oxidizing', 'Neutral flame', 'Carburizing', 'Yellow soot'], answer: 'Neutral flame', explanation: 'Balanced O₂:C₂H₂ avoids embrittlement.' },
      { question: 'Welding process running without electricity:', options: ['MMAW stick', 'TIG', 'Oxy-acetylene gas', 'MIG'], answer: 'Oxy-acetylene gas', explanation: 'Uses compressed gas cylinders.' },
      { question: 'Shade darkness required on a stick welding helmet:', options: ['Shade 2', 'Shade 4', 'Shade 10–12', 'Clear glass'], answer: 'Shade 10–12', explanation: 'Blocks intense arc brightness and UV.' },
      { question: 'Fusion welding differs from brazing because it:', options: ['Uses glue', 'Melts the base parent metals together', 'Uses rivets', 'Needs no heat'], answer: 'Melts the base parent metals together', explanation: 'Creates a continuous cast bond.' },
    ],
  },
  {
    id: 'sss-metalwork-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'Second Term',
    order: 15,
    title: 'Lathe Machine Parts & Safety',
    summary: 'Centre lathe anatomy (headstock, tailstock, bed, carriage, leadscrew), basic facing/turning operations, and chuck safety.',
    readMinutes: 13,
    introduction:
      'Known as the "mother of all machine tools", the centre lathe rotates cylindrical steel bars against rigid cutting bits to manufacture precision shafts, bushings, pulleys, and threaded bolts.',
    definitions: [
      { term: 'Headstock', meaning: 'Left end housing gearbox, spindle bearings, and motor driving the chuck.' },
      { term: 'Tailstock', meaning: 'Right sliding assembly supporting long shafts with a live centre or holding drill chucks.' },
      { term: 'Carriage (Saddle)', meaning: 'Assembly sliding along bed ways holding cross-slide, compound rest, and tool post.' },
      { term: 'Facing', meaning: 'Cutting across the flat end face of a spinning bar to make it true and square.' },
      { term: 'Parallel Turning', meaning: 'Moving the cutting tool lengthwise along the bed to reduce bar diameter evenly.' },
      { term: 'Knurling', meaning: 'Pressing diamond-patterned rollers against spinning metal to form non-slip hand grips.' },
    ],
    notes: ['NEVER wrap hands around a spinning bar with emery cloth—use a backing stick.'],
    sections: [
      {
        heading: 'Core Lathe Operations',
        paragraphs: ['Facing squares bar ends; parallel turning sizes diameters; boring enlarges bores concentrically; screw-cutting drives synchronized threads via the leadscrew.'],
      },
      {
        heading: 'Golden Lathe Safety Checks',
        paragraphs: ['Set tool bit tip precisely on centre height, lock work firmly, remove chuck key immediately, pull down chuck guard shield, and wear goggles.'],
      },
    ],
    typesList: [
      { name: '3-Jaw Self-Centring Chuck', description: 'Automatically centres round or hexagonal bars quickly.' },
      { name: '4-Jaw Independent Chuck', description: 'Grips square, rectangular, or off-centre eccentric stock.' },
    ],
    characteristics: ['Rigid cast-iron bed ways preserve sub-0.02 mm alignment.'],
    advantages: ['Versatile one-machine factory for cylindrical engineering parts.'],
    disadvantages: ['High entanglement hazard for loose hair, sleeves, or chuck keys.'],
    table: {
      title: 'Centre Lathe Main Parts',
      headers: ['Part', 'Location', 'Primary Function'],
      rows: [
        ['Headstock', 'Left end of bed', 'Houses drive gears, spindle & chuck'],
        ['Bed Ways', 'Main iron base', 'Precision rails guiding carriage & tailstock'],
        ['Carriage & Cross-slide', 'Middle rails', 'Moves cutting bit in X and Z axes'],
        ['Tailstock', 'Right end of bed', 'Supports long bars or holds drill bits'],
        ['Leadscrew', 'Front horizontal bar', 'Drives synchronized thread cutting'],
      ],
    },
    diagram: {
      title: 'Centre Lathe Layout',
      ascii:
        '  [Headstock]──►[Chuck]═(Workpiece)═►[Live Centre]◄──[Tailstock]\n' +
        '                     [Tool Post / Cross-slide]\n' +
        '  ═══════════════════════[Leadscrew]════════════════════ Bed',
      description: 'Carriage translates tool post along bed ways parallel or perpendicular to workpiece axis.',
    },
    workedExamples: [
      {
        problem: 'A round steel bar measures 42 mm diameter and is turned to 36 mm. Calculate radial depth removed.',
        steps: ['(42 − 36) / 2 = 3 mm radial depth.'],
        answer: '3 mm radial cut depth total.',
      },
    ],
    keyPoints: [
      '3-jaw chucks centre round stock automatically; 4-jaw holds irregular shapes.',
      'Remove the chuck key instantly before releasing it from your hand.',
      'Align cutting tool tip exactly to centre axis height.',
    ],
    topicSummary: 'Mastering lathe anatomy, facing, turning, and chuck safety produces precision cylindrical parts.',
    practiceQuestions: [
      { question: 'Which chuck grips square or irregular blocks?', options: ['3-jaw chuck', '4-jaw independent chuck', 'Drill chuck', 'Collet'], answer: '4-jaw independent chuck', explanation: 'Each jaw adjusts separately.' },
      { question: 'Operation flattening the end face of a round bar:', options: ['Parting', 'Facing', 'Knurling', 'Tapping'], answer: 'Facing', explanation: 'Tool feeds inward across end axis.' },
      { question: 'Operation pressing diamond grip patterns onto handles:', options: ['Facing', 'Knurling', 'Reaming', 'Boring'], answer: 'Knurling', explanation: 'Cold-forms raised grip ridges.' },
      { question: 'Turning 50 mm bar to 44 mm removes radial depth:', options: ['6 mm', '3 mm', '12 mm', '2 mm'], answer: '3 mm', explanation: '(50 − 44) / 2 = 3 mm.' },
      { question: 'Sliding assembly supporting long shafts on the right:', options: ['Headstock', 'Tailstock', 'Cross-slide', 'Leadscrew'], answer: 'Tailstock', explanation: 'Holds live/dead centres and drills.' },
      { question: 'Why position bit tip on centre height?', options: ['Cleaner noise', 'Prevents rubbing underneath or digging above centre', 'Faster paint', 'Saves oil'], answer: 'Prevents rubbing underneath or digging above centre', explanation: 'Correct geometry maintains clearance.' },
    ],
  },
  {
    id: 'sss-metalwork-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'Second Term',
    order: 16,
    title: 'Second Term Bench & Sheet Review',
    summary: 'Integrating drilling, tapping, sheet metal bends, riveting, brazing, and lathe setup in fabrication tasks.',
    readMinutes: 11,
    introduction:
      'Real metalwork products combine sheared sheet metal, safe hems, pop rivets, hinged lids, and brazed corners into sturdy assemblies.',
    definitions: [
      { term: 'Process Sequence', meaning: 'Logical step order completing operations accurately without blocking later access.' },
      { term: 'Tolerance', meaning: 'Permissible upper and lower dimension variation within which mating parts still fit properly.' },
      { term: 'Sub-Assembly', meaning: 'Smaller joined component completed individually before attaching to the main frame.' },
      { term: 'Burr Check', meaning: 'Inspecting all holes and edges clean before riveting, bending, or painting.' },
      { term: 'Dry Fit', meaning: 'Testing alignment of drilled holes, rivets, or pins before permanent fastening.' },
      { term: 'Clearance', meaning: 'Intentional tiny gap allowing doors, lids, or shafts to move smoothly without jamming.' },
    ],
    notes: ['Drill holes and punch markings while sheets lie flat before bending.'],
    sections: [
      {
        heading: 'Sequencing Multi-Skill Jobs',
        paragraphs: ['Always cut & deburr first, mark & drill flat second, fold hems & bends third, then fasten sub-assemblies and inspect tolerances.'],
      },
      {
        heading: 'Quality Checks Before Sign-Off',
        paragraphs: ['Verify dimensions against blueprint tolerances, test moving clearances freely, and confirm zero jagged burrs remain.'],
      },
    ],
    typesList: [
      { name: 'Flat Pattern First', description: 'Mark and drill accurately before folding.' },
      { name: 'Final Inspection', description: 'Check squareness, burr removal, and thread fit.' },
    ],
    characteristics: ['Cuts rework and scrapped sheets dramatically.'],
    advantages: ['Produces neat, reliable commercial-grade workshop projects.'],
    disadvantages: ['Bending out of sequence often blocks folding bars on later flanges.'],
    table: {
      title: 'Sheet Metal Toolbox Build Sequence',
      headers: ['Order', 'Task', 'Why First/Last?'],
      rows: [
        ['1', 'Cut flat pattern + deburr', 'Safe clean flat edges'],
        ['2', 'Mark & drill hinge/rivet holes', 'Easy flat drilling'],
        ['3', 'Fold safe hems then side bends', 'Prevent trapped fold jaws'],
        ['4', 'Rivet corners & install handle', 'Lock rigid box shape'],
      ],
    },
    diagram: {
      title: 'Fabrication Inspection Flow',
      ascii: '  [Mark Flat] ──► [Drill & Deburr] ──► [Bend] ──► [Fasten] ──► [QC Check]',
      description: 'Orderly fabrication flow avoids inaccessible corners and crooked holes.',
    },
    workedExamples: [
      {
        problem: 'A shaft drawing specifies Ø25.00 ± 0.05 mm. Check (a) 25.03 mm and (b) 24.92 mm.',
        steps: ['Allowed range: 24.95–25.05 mm. (a) inside → PASS; (b) undersize → REJECT.'],
        answer: '(a) PASS; (b) REJECT.',
      },
    ],
    keyPoints: [
      'Mark and drill flat sheets BEFORE folding bends.',
      'Deburr every drilled hole prior to mating plates.',
      'Compare measured sizes against blueprint tolerances objectively.',
    ],
    topicSummary: 'Disciplined job sequencing and tolerance inspection unite benchwork, sheetwork, and fastening reliably.',
    practiceQuestions: [
      { question: 'Why drill rivet holes before bending boxes?', options: ['Harder later', 'Flat sheets drill accurately and safely', 'Saves paint', 'Reduces noise'], answer: 'Flat sheets drill accurately and safely', explanation: 'Folded walls interfere with vice clamping.' },
      { question: 'Part specified 40.0 ± 0.2 mm passes between:', options: ['39.0 – 41.0 mm', '39.8 – 40.2 mm', '39.9 – 40.1 mm', '40.0 – 40.4 mm'], answer: '39.8 – 40.2 mm', explanation: 'Add/subtract 0.2 mm.' },
      { question: 'What is "clearance" between mating parts?', options: ['Scrap pile', 'Intentional small gap letting parts move freely', 'Sharp burr', 'Mistake'], answer: 'Intentional small gap letting parts move freely', explanation: 'Stops binding.' },
      { question: 'Why deburr mating plates before riveting?', options: ['Faster hammer', 'Burrs hold plates apart causing loose joints', 'Shiny finish', 'Adds weight'], answer: 'Burrs hold plates apart causing loose joints', explanation: 'Faces must clamp flush.' },
      { question: 'Edge treatment removing sharp cuts on a toolbox rim:', options: ['Saw kerf', 'Safe folded hem', 'Sharp notch', 'Glue line'], answer: 'Safe folded hem', explanation: 'Folds raw edge inside smoothly.' },
      { question: 'Measured shaft reads 19.96 mm vs Ø20.0 ± 0.05 mm. Result?', options: ['PASS', 'REJECT', 'Remake', 'Reheat'], answer: 'PASS', explanation: 'Inside 19.95–20.05 mm.' },
    ],
  },
];
