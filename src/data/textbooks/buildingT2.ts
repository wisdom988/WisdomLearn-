import type {ExtraSubjectTopic} from '../../types';

export const BUILDING_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-building-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'Second Term',
    order: 9,
    title: 'Concrete, Mortar & Block Laying',
    summary: 'Mortar mix ratios, brick/block bonding rules (stretcher, Flemish, English), plumbing, levelling, and clean pointing techniques.',
    readMinutes: 13,
    introduction:
      'Mortar holds individual blocks together as one continuous structural wall while sealing out rain and wind. Staggered bonding prevents vertical crack paths from running straight through walls from roof to footing.',
    definitions: [
      { term: 'Mortar', meaning: 'A workable paste of cement, soft/sharp sand, and clean water used to bed blocks and bricks or plaster walls.' },
      { term: 'Stretcher Bond', meaning: 'Laying every block/brick lengthwise overlapping half a unit over the course below—standard for 150/225 mm block walls.' },
      { term: 'English Bond', meaning: 'Alternating entire courses of headers and stretchers; produces exceptionally strong load-bearing brick walls.' },
      { term: 'Flemish Bond', meaning: 'Alternating header and stretcher units inside EVERY course for a balanced decorative brick appearance.' },
      { term: 'Perpend (Vertical Joint)', meaning: 'The vertical mortar joint between adjacent blocks; must be staggered cleanly across consecutive courses.' },
      { term: 'Plumb Bob / Spirit Level', meaning: 'Tools ensuring walls stand dead-vertical (plumb) and courses run dead-horizontal (level).' },
    ],
    formulas: [
      { label: 'Standard Mortar Joint Thickness', expression: '10 mm to 12 mm uniform bed & perpend joints', notes: 'Thicker joints waste cement and shrink excessively; thin dry joints bond weakly.' },
    ],
    notes: [
      'Pre-wet dry dusty sandcrete blocks lightly before laying so they do not suck hydration water rapidly out of fresh mortar.',
    ],
    sections: [
      {
        heading: 'Golden Rules of Block Laying',
        paragraphs: [
          'Start every corner (quoin) first, raising 3–4 stepped courses plumb with a spirit level and gauge rod so every course matches exact height. Stretch a taut builder’s line between corner blocks to keep intermediate infill courses straight and true without bulging.',
        ],
      },
      {
        heading: 'Common Mortar Ratios',
        paragraphs: [
          'Use 1:4 cement-to-sand mortar for foundation blockwork below DPC and heavy load-bearing walls. Use 1:5 or 1:6 for standard superstructure sandcrete blockwork, internal plastering, and external rendering.',
        ],
      },
    ],
    typesList: [
      { name: 'Stretcher Bond', description: 'Standard running half-lap pattern for Nigerian sandcrete blocks.' },
      { name: 'English Bond', description: 'Strongest solid brick wall bond (alternating header/stretcher courses).' },
      { name: 'Flemish Bond', description: 'Attractive exposed brick wall pattern (header/stretcher per course).' },
    ],
    characteristics: [
      'Every vertical perpend joint must break cleanly over the centre of the block below.',
      'Re-mix mortar only within ~1.5–2 hours of adding water—discard partially set stiff mortar.',
    ],
    advantages: [
      'Proper bonding distributes point roof loads diagonally through many units instead of cracking straight down.',
    ],
    disadvantages: [
      'Skipping cross-joints ("buttering" only outer shells) lowers wall strength and lets rain penetrate.',
    ],
    table: {
      title: 'Standard Mortar Mix Ratios by Application',
      headers: ['Application', 'Cement : Sand Ratio', 'Key Reason'],
      rows: [
        ['Below DPC / Substructure', '1 : 4', 'High damp resistance & ground load strength'],
        ['Superstructure Blockwork', '1 : 6', 'Good bond without excessive shrinkage cracks'],
        ['External Rendering', '1 : 4 or 1 : 5', 'Dense weather-resistant rain shield'],
        ['Internal Plastering', '1 : 6', 'Smooth economical finish inside dry rooms'],
      ],
    },
    diagram: {
      title: 'Stretcher Bond Half-Lap Stagger',
      ascii:
        '  Course 3: [ Block ][ Block ][ Block ]\n' +
        '  Course 2: [Hf][ Block ][ Block ][Hf]   <- No continuous vertical joints!\n' +
        '  Course 1: [ Block ][ Block ][ Block ]',
      description: 'Half-block quoins offset consecutive vertical joints cleanly by half a block length.',
    },
    workedExamples: [
      {
        problem: 'A mason lays 10 courses of 225 mm high blocks using 12 mm horizontal mortar bed joints. What total height does the wall reach?',
        steps: [
          'Height per course = 225 + 12 = 237 mm.',
          '10 courses × 237 mm = 2,370 mm = 2.37 m.',
        ],
        answer: '2.37 m total height.',
      },
    ],
    keyPoints: [
      'Always stagger vertical perpends—never stack joints directly above each other.',
      'Plumb corners first, then stretch tight string lines between them.',
      'Never retemper stiff mortar that has already started setting (>2 hours old).',
    ],
    topicSummary: 'Consistent 10–12 mm mortar joints, true plumb lines, and staggered bonding create strong crack-resistant masonry walls.',
    practiceQuestions: [
      { question: 'Which brick bond alternates header and stretcher units inside EVERY course for decorative strength?', options: ['Stretcher bond', 'Flemish bond', 'Running bond', 'Stack bond'], answer: 'Flemish bond', explanation: 'Each row alternates headers and stretchers symmetrically.' },
      { question: 'Why must vertical mortar joints (perpends) be staggered across adjacent courses?', options: ['To waste mortar', 'To prevent straight vertical crack paths and spread loads', 'To speed drying', 'To look crooked'], answer: 'To prevent straight vertical crack paths and spread loads', explanation: 'Bonding interlocks adjacent masonry units.' },
      { question: 'What is the ideal mortar joint thickness for standard sandcrete blockwork?', options: ['1 mm', '10–12 mm', '35 mm', '50 mm'], answer: '10–12 mm', explanation: 'Balances solid bedding against drying shrinkage.' },
      { question: 'Why should dusty dry blocks be lightly dampened before laying?', options: ['To cool hands', 'To stop them sucking hydration water rapidly from fresh mortar', 'To reduce weight', 'To dissolve cement'], answer: 'To stop them sucking hydration water rapidly from fresh mortar', explanation: 'Prevents premature dry weak joints.' },
      { question: 'Which tool checks whether a rising corner wall stands truly vertical?', options: ['Mason trowel', 'Plumb bob or spirit level', 'Steel tape', 'Bolster chisel'], answer: 'Plumb bob or spirit level', explanation: 'Gravity reference verifies exact 90° verticality.' },
      { question: 'Which mortar ratio best suits external wall work below DPC exposed to damp soil?', options: ['1 : 12', '1 : 10', '1 : 4', '1 : 8'], answer: '1 : 4', explanation: 'Richer cement mix resists moisture and sulphate attack.' },
    ],
  },
  {
    id: 'sss-building-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'Second Term',
    order: 10,
    title: 'Walls: Load-Bearing vs Partition',
    summary: 'Structural functions of load-bearing, non-load-bearing partition, cavity, retaining, and parapet walls plus thermal/acoustic comfort.',
    readMinutes: 11,
    introduction:
      'Not every wall carries a floor slab or roof. Knowing which walls carry structural weight stops renovations from accidentally knocking out vital supports and triggering sudden collapse.',
    definitions: [
      { term: 'Load-Bearing Wall', meaning: 'A structural wall carrying dead and live loads from upper floors, beams, and roof down to the foundation.' },
      { term: 'Partition Wall', meaning: 'An internal non-load-bearing divider separating rooms while supporting only its own weight.' },
      { term: 'Cavity Wall', meaning: 'Two parallel masonry leaves separated by an air/insulation gap tied together with metal wall ties to stop rain penetration.' },
      { term: 'Retaining Wall', meaning: 'A heavy reinforced concrete or thick masonry wall resisting lateral earth pressure on sloping plots.' },
      { term: 'Parapet Wall', meaning: 'A low protective wall rising above flat roof slabs or balconies for safety and rain flashing.' },
      { term: 'Weep Hole', meaning: 'Small open drainage gaps near the base of retaining/cavity walls allowing trapped groundwater pressure to escape.' },
    ],
    formulas: [
      { label: 'Typical Wall Thickness Guide', expression: 'Load-bearing: ≥225 mm | Internal partition: 100–150 mm', notes: 'Always confirm structural drawings before chasing grooves or cutting door openings in any wall.' },
    ],
    notes: [
      'Never demolish or cut wide archways through an existing wall until a structural engineer verifies whether it is load-bearing.',
    ],
    sections: [
      {
        heading: 'Functions Beyond Support',
        paragraphs: [
          'Good walls also provide weather resistance against driving tropical rain, thermal comfort against scorching afternoon sun, acoustic privacy between bedrooms/classrooms, fire containment between flats, and physical security.',
        ],
      },
      {
        heading: 'Preventing Retaining Wall Failure',
        paragraphs: [
          'Waterlogged soil behind a retaining wall multiplies sideways pressure dramatically. Installing sloped weep holes lined with crushed gravel backfill drains rainwater harmlessly before hydrostatic pressure overturns or slides the wall.',
        ],
      },
    ],
    typesList: [
      { name: 'Load-Bearing Wall', description: '225 mm solid/hollow masonry supporting roof trusses or slabs.' },
      { name: 'Partition Wall', description: '150 mm block, drywall gypsum, timber stud, or glass divider.' },
      { name: 'Retaining Wall', description: 'Cantilever RC or battered stone wall stabilizing hillsides.' },
    ],
    characteristics: [
      'Cavity walls keep interior plaster dry even in torrential sideways storms.',
      'Light partition walls reduce dead load on upper suspended floor slabs.',
    ],
    advantages: [
      'Non-load-bearing partitions allow easy future office or classroom layout changes.',
    ],
    disadvantages: [
      'Load-bearing walls restrict wide open-plan floor alterations without steel/RC beams.',
    ],
    table: {
      title: 'Load-Bearing vs. Non-Load-Bearing Partition Walls',
      headers: ['Feature', 'Load-Bearing Wall', 'Partition Wall'],
      rows: [
        ['Carries Roof/Slab?', 'Yes — critical support', 'No — self-weight only'],
        ['Typical Nigerian Thickness', '225 mm (9-inch)', '150 mm (6-inch) or drywall'],
        ['Foundation Need', 'Dedicated strip footing', 'Rests on floor slab'],
        ['Safe to Demolish?', 'ONLY with engineer beam design', 'Generally yes (re-route wires)'],
      ],
    },
    diagram: {
      title: 'Retaining Wall Drainage Principle',
      ascii:
        '   Soil + Rain    │\\\\\n' +
        '   [Gravel Fill]  │ \\\\   Retaining Wall\n' +
        '   (relieves P) ->│==\\\\  == Weep Hole (drains water!)\n' +
        '                  └───┴── Ground Slab',
      description: 'Gravel backfill and weep holes bleed off trapped water pressure safely.',
    },
    workedExamples: [
      {
        problem: 'A homeowner wants to knock down a 225 mm central wall supporting upstairs concrete slab joists to create a bigger lounge. What is required?',
        steps: [
          'The 225 mm central wall carries upper slab dead/live loads.',
          'Consult a structural engineer to design an RC or steel lintel/transfer beam with supporting piers.',
          'Install temporary Acrow props tightly before carefully removing blocks.',
        ],
        answer: 'Engineer-designed transfer beam + temporary propping before demolition.',
      },
    ],
    keyPoints: [
      'Load-bearing walls carry floor/roof weight; partitions only divide space.',
      'Weep holes drain hydrostatic pressure behind retaining walls.',
      'Never chase deep electrical pipes horizontally across thin load-bearing walls.',
    ],
    topicSummary: 'Recognizing wall structural roles protects building stability, dry interiors, and safe future renovations.',
    practiceQuestions: [
      { question: 'Which wall type resists lateral pressure from retained soil on a sloping site?', options: ['Partition wall', 'Retaining wall', 'Parapet wall', 'Curtain wall'], answer: 'Retaining wall', explanation: 'Heavy battered or RC walls hold back earth slopes.' },
      { question: 'What is the purpose of weep holes near the base of a retaining wall?', options: ['Allow ventilation for ants', 'Drain trapped groundwater to reduce hydrostatic pressure', 'Anchor doors', 'Save cement'], answer: 'Drain trapped groundwater to reduce hydrostatic pressure', explanation: 'Water buildup can overturn un-drained walls.' },
      { question: 'Which block size is typically used for internal non-load-bearing partitions?', options: ['150 mm (6-inch)', '300 mm solid', '450 mm RC wall', '600 mm stone'], answer: '150 mm (6-inch)', explanation: 'Lighter weight saves slab steel and floor space.' },
      { question: 'A low protective wall built above a flat concrete roof perimeter is called a:', options: ['Plinth', 'Parapet wall', 'Sleeper wall', 'Wing wall'], answer: 'Parapet wall', explanation: 'Prevents falls and shelters roof waterproofing.' },
      { question: 'What bridges rain across a cavity wall if builders drop wet mortar onto wall ties?', options: ['Air gap', 'Moisture bridge causing damp patches inside', 'Thermal gain', 'Stronger bond'], answer: 'Moisture bridge causing damp patches inside', explanation: 'Keep cavity ties clean so water drips downward safely.' },
      { question: 'Before demolishing any internal wall during renovation, you should first verify:', options: ['Paint colour', 'Whether it is load-bearing', 'Window lock brand', 'Tile price'], answer: 'Whether it is load-bearing', explanation: 'Removing a bearing wall without a beam risks slab collapse.' },
    ],
  },
  {
    id: 'sss-building-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'Second Term',
    order: 11,
    title: 'Damp-Proof Courses (DPC) & Floors',
    summary: 'Rising damp causes, horizontal DPC & DPM placement, hardcore filling, blinding, oversite concrete slabs, and suspended ground floors.',
    readMinutes: 12,
    introduction:
      'Peeling wall paint, white powdery salts, and musty smells near baseboards all signal rising damp. A continuous horizontal damp-proof course (DPC) and plastic damp-proof membrane (DPM) break capillary suction permanently.',
    definitions: [
      { term: 'Rising Damp', meaning: 'Groundwater pulled upward through tiny pores in masonry walls via capillary action.' },
      { term: 'Damp-Proof Course (DPC)', meaning: 'A narrow impervious strip (bituminous felt, thick polythene, slate, or waterproof mortar) bedded horizontally inside walls ≥ 150 mm above outside ground.' },
      { term: 'Damp-Proof Membrane (DPM)', meaning: 'A continuous wide heavy-duty polythene sheet (e.g., 1,000–1,200 gauge) laid under the entire oversite concrete floor slab.' },
      { term: 'Hardcore', meaning: 'Compacted crushed stones or broken granite boulders (150–300 mm) laid under ground slabs to stabilize base and break capillary rise.' },
      { term: 'Blinding', meaning: 'A thin layer of fine sand (25–50 mm) spread over hardcore so sharp stones cannot puncture the plastic DPM.' },
      { term: 'Efflorescence', meaning: 'White salty crystals left on drying plaster surfaces after groundwater evaporates.' },
    ],
    formulas: [
      { label: 'Minimum External DPC Clearance', expression: 'DPC Height ≥ 150 mm above finished external ground level', notes: 'Prevents rain splashback from bridging past the DPC straight into interior plaster.' },
    ],
    notes: [
      'Always lap adjacent DPM polythene sheets by at least 150–300 mm and tape/seal edges continuously UP to join the wall DPC.',
    ],
    sections: [
      {
        heading: 'Anatomy of a Solid Ground Floor Slab',
        paragraphs: [
          'From bottom up: (1) compacted natural firm subsoil (topsoil stripped), (2) 150–300 mm well-rammed hardcore, (3) 25–50 mm sand blinding, (4) continuous polythene DPM turned up against walls to meet DPC, (5) 100–150 mm oversite concrete (1:2:4, often with BRC wire mesh), and (6) 25–40 mm cement-sand screed ready for tiles or terrazzo.',
        ],
      },
      {
        heading: 'Common DPC Bridging Mistakes',
        paragraphs: [
          'If external soil piles up higher than the DPC, or if plaster rendering bridges continuously straight over the DPC edge down to the mud, water bypasses the barrier completely. Leave a crisp recessed drip/stop above external grade.',
        ],
      },
    ],
    typesList: [
      { name: 'Flexible DPC (Bitumen felt / PVC)', description: 'Economical rolls bedded inside mortar joints on standard homes.' },
      { name: 'Semi-Rigid (Mastic asphalt)', description: 'Jointless waterproof layer for basements and tanked floors.' },
      { name: 'Rigid (Engineering bricks / slate)', description: 'Very durable traditional rising-damp break in wet zones.' },
    ],
    characteristics: [
      'DPC blocks vertical capillary flow; DPM blocks damp beneath the floor slab.',
      'Tying DPM upward into wall DPC forms one unbroken waterproof tray.',
    ],
    advantages: [
      'Eliminates rotting timber skirting, blistering paint, and mouldy indoor air.',
    ],
    disadvantages: [
      'One torn plastic corner over sharp granite lets damp soak through an entire living room floor.',
    ],
    table: {
      title: 'Solid Ground Floor Layers (Bottom to Top)',
      headers: ['Layer', 'Typical Thickness', 'Primary Purpose'],
      rows: [
        ['Hardcore (crushed rock)', '150 – 300 mm', 'Firm load base & breaks capillary rise'],
        ['Sand Blinding', '25 – 50 mm', 'Cushions & prevents puncturing DPM'],
        ['Polythene DPM', '≥ 1,000 gauge', 'Impervious vapour/moisture sheet'],
        ['Oversite Concrete (1:2:4)', '100 – 150 mm', 'Structural floor slab'],
        ['Floor Screed / Tiles', '25 – 40 mm', 'Smooth level finished walking surface'],
      ],
    },
    diagram: {
      title: 'Continuous DPM-to-DPC Moisture Barrier',
      ascii:
        '       Wall\n' +
        '       │  │\n' +
        '   ────┼══╪── Internal Screed / Slab\n' +
        '       │  │\n' +
        '       │░░│══ DPC (>=150 mm above outside grade!)\n' +
        '   ====╧══╧== Polythene DPM (lapped over Sand Blinding)\n' +
        '   :::::::::: Hardcore Stone Fill',
      description: 'Turning DPM upward to meet DPC creates an unbroken barrier stopping rising groundwater.',
    },
    workedExamples: [
      {
        problem: 'A mason lays a floor DPM directly onto jagged crushed granite hardcore with no sand blinding. What failure is likely?',
        steps: [
          'Wheelbarrow wheels and workers’ boots press the thin polythene hard onto sharp granite edges.',
          'Punctures allow groundwater vapour to rise into the slab, lifting vinyl/wood tiles and causing damp stains.',
          'Spreading 25–50 mm sand blinding cushions the plastic safely.',
        ],
        answer: 'Punctured DPM causing rising floor damp and tile/paint failure.',
      },
    ],
    keyPoints: [
      'Position DPC at least 150 mm above finished external ground level.',
      'Always lay sand blinding between jagged hardcore and polythene DPM.',
      'Never let garden soil or external plaster bridge past the DPC edge.',
    ],
    topicSummary: 'Continuous DPC/DPM detailing and layered hardcore/blinding protect floors and lower walls permanently from rising damp.',
    practiceQuestions: [
      { question: 'What is the minimum recommended height of a horizontal DPC above finished outside ground level?', options: ['0 mm (flush)', '50 mm', '150 mm', '900 mm'], answer: '150 mm', explanation: 'Prevents rain splashback from wetting wall plaster above DPC.' },
      { question: 'Why is fine sand blinding spread on top of hardcore before laying polythene DPM?', options: ['To decorate stones', 'To protect the plastic sheet from punctures by sharp rocks', 'To replace concrete', 'To drain rain away faster'], answer: 'To protect the plastic sheet from punctures by sharp rocks', explanation: 'Even tiny tears let moisture creep upward.' },
      { question: 'What physical force pulls groundwater upward through tiny masonry wall pores?', options: ['Gravity', 'Capillary action', 'Magnetism', 'Thermal radiation'], answer: 'Capillary action', explanation: 'Narrow interconnected pores wick water upward against gravity.' },
      { question: 'White powdery salt crystals appearing on damp lower wall plaster are called:', options: ['Efflorescence', 'Honeycombing', 'Spalling', 'Carbonation'], answer: 'Efflorescence', explanation: 'Dissolved salts crystallize as damp water evaporates.' },
      { question: 'What happens if external garden soil is later heaped higher than the wall DPC?', options: ['Stronger wall', 'Water bridges over the DPC causing interior rising damp', 'Cooler rooms', 'Zero effect'], answer: 'Water bridges over the DPC causing interior rising damp', explanation: 'Soil bypasses the waterproof horizontal barrier.' },
      { question: 'By how much should adjacent heavy polythene DPM sheets overlap?', options: ['10 mm', '50 mm', '150–300 mm', '1,500 mm'], answer: '150–300 mm', explanation: 'Generous lapped & taped seams stay watertight.' },
    ],
  },
  {
    id: 'sss-building-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'Second Term',
    order: 12,
    title: 'Lintels, Arches & Openings',
    summary: 'Structural bridging over door/window openings: reinforced concrete lintels, steel bearings, concrete cover, arch terminology, and timber formwork.',
    readMinutes: 12,
    introduction:
      'Every doorway and window cuts a gap right through a load-bearing wall. Lintels and arches act like miniature bridges carrying overhead blockwork and roof loads cleanly outward onto sturdy side piers.',
    definitions: [
      { term: 'Lintel', meaning: 'A horizontal structural beam (usually RC, steel, or timber) spanning across the top of a door or window opening.' },
      { term: 'Bearing Length', meaning: 'The minimum distance each end of a lintel rests on solid wall masonry (typically 150–225 mm per side).' },
      { term: 'Reinforcement Cover', meaning: 'The clear thickness of concrete (20–25 mm) protecting steel rebars inside lintels from rusting and fire.' },
      { term: 'Sill (Cill)', meaning: 'A sloped weatherproof ledge at the bottom of a window throwing rainwater clear of the wall below.' },
      { term: 'Keystone', meaning: 'The central wedge-shaped stone or brick at the crown of a curved masonry arch locking all voussoirs in compression.' },
      { term: 'Jamb / Reveal', meaning: 'The vertical side edges flanking a door or window opening.' },
    ],
    formulas: [
      { label: 'Total Lintel Length', expression: 'Length = Clear Opening Span + (2 × End Bearing)', notes: 'Example: 1,200 mm window + 2 × 150 mm = 1,500 mm total lintel length.' },
    ],
    notes: [
      'Tension occurs at the BOTTOM of a simply supported lintel—therefore main heavy steel rebars ALWAYS sit near the bottom face (with 20–25 mm concrete cover).',
    ],
    sections: [
      {
        heading: 'Reinforced Concrete Lintels vs. Chain Beams',
        paragraphs: [
          'Individual precast or cast-in-situ RC lintels span narrow doors/windows economically. In many Nigerian homes, builders cast a continuous perimeter ring/chain lintel beam linking ALL window heads together—this dramatically improves earthquake/wind resistance and stops diagonal corner cracking across weak soils.',
        ],
      },
      {
        heading: 'How Masonry Arches Carry Load',
        paragraphs: [
          'Unlike bending lintels, curved arches convert vertical wall load into pure compression thrust pushed downward along wedge bricks (voussoirs) to heavy side abutments. Arches need temporary curved wooden frames (centres) until mortar cures.',
        ],
      },
    ],
    typesList: [
      { name: 'RC Lintel (1:2:4)', description: 'Standard concrete + ribbed steel rebar (Y10/Y12 + stirrups).' },
      { name: 'Continuous Chain Lintel', description: 'Ties all walls rigidly around entire floor perimeter.' },
      { name: 'Semi-Circular / Segmental Arch', description: 'Decorative curved masonry span requiring strong end piers.' },
    ],
    characteristics: [
      'Stirrups (links) hold main bars aligned and resist vertical shear cracks near supports.',
      'Window sills include a subtle underside drip throat so water falls free of plaster.',
    ],
    advantages: [
      'Prevents jammed door frames and cracking window glass from sagging overhead blockwork.',
    ],
    disadvantages: [
      'Placing rebar accidentally near the top instead of bottom lets a lintel snap under light weight.',
    ],
    table: {
      title: 'Key Elements of an Opening',
      headers: ['Element', 'Position', 'Main Job'],
      rows: [
        ['Lintel', 'Top (head) of opening', 'Carries wall/slab load across gap'],
        ['End Bearing', 'Rested on each jamb', 'Transfers shear down into side piers'],
        ['Window Sill', 'Bottom of window', 'Sheds rainwater away from wall'],
        ['Stirrups (Links)', 'Wrapped around main rebar', 'Resists diagonal shear near ends'],
      ],
    },
    diagram: {
      title: 'Simply Supported RC Lintel Section',
      ascii:
        '       ┌──────────────────────────────────┐\n' +
        '       │  o  (top hanger bars)         o  │\n' +
        '       │  [stirrup]                       │\n' +
        '       │  ●  (MAIN tension bars!)      ●  │ <- 20–25 mm cover\n' +
        '    ───┴──────┴──────────────────┴────────┴───\n' +
        '     150 mm      Opening Span     150 mm\n' +
        '     Bearing                      Bearing',
      description: 'Main tensile steel sits near the bottom where sagging bends the beam apart.',
    },
    workedExamples: [
      {
        problem: 'A bedroom doorway has a clear opening width of 900 mm. Using 200 mm bearing at each end, calculate the total lintel length required.',
        steps: [
          'Total length = Span + (2 × Bearing).',
          '900 + (2 × 200) = 900 + 400 = 1,300 mm (1.30 m).',
        ],
        answer: '1,300 mm (1.30 m).',
      },
    ],
    keyPoints: [
      'Always place main tension steel near the BOTTOM of simply supported lintels.',
      'Provide 20–25 mm concrete cover so steel never rusts and spalls concrete.',
      'Ensure 150–225 mm solid bearing at each jamb end.',
    ],
    topicSummary: 'Properly reinforced lintels, adequate bearings, and sloped sills keep openings square, dry, and structurally safe.',
    practiceQuestions: [
      { question: 'Where must the MAIN tension steel reinforcement sit inside a simply supported concrete lintel?', options: ['Near the top edge', 'Near the bottom edge (with 20–25 mm cover)', 'Outside the concrete', 'On the vertical face only'], answer: 'Near the bottom edge (with 20–25 mm cover)', explanation: 'Gravity bends the lower face in tension while compressing the top.' },
      { question: 'A window opening is 1,500 mm wide with 150 mm end bearing on each side. Total lintel length is:', options: ['1,500 mm', '1,650 mm', '1,800 mm', '2,100 mm'], answer: '1,800 mm', explanation: '1,500 + 150 + 150 = 1,800 mm.' },
      { question: 'What is the wedge-shaped central stone at the very top of a curved masonry arch called?', options: ['Keystone', 'Plinth', 'Cill', 'Purlin'], answer: 'Keystone', explanation: 'Locks left and right arch halves tightly together in compression.' },
      { question: 'Why is concrete cover (20–25 mm) required around steel rebars inside lintels?', options: ['To reduce weight', 'To protect steel from moisture rusting and fire heat', 'To save granite', 'To speed stripping'], answer: 'To protect steel from moisture rusting and fire heat', explanation: 'Exposed steel rusts, expands, and spalls off concrete.' },
      { question: 'What structural role do steel stirrups (links) perform inside beams and lintels?', options: ['Coloring concrete', 'Resisting diagonal shear cracks and holding main bars in cage position', 'Replacing sand', 'Draining water'], answer: 'Resisting diagonal shear cracks and holding main bars in cage position', explanation: 'Shear stresses peak near support bearings.' },
      { question: 'Why do external window sills slope gently downward away from the glass?', options: ['Decoration only', 'To throw rainwater clear of the wall plaster', 'To catch dust', 'To raise room height'], answer: 'To throw rainwater clear of the wall plaster', explanation: 'Prevents ugly staining and damp seepage under frames.' },
    ],
  },
  {
    id: 'sss-building-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'Second Term',
    order: 13,
    title: 'Scaffolding & Working at Heights',
    summary: 'Independent tied vs putlog scaffolds, bamboo vs tubular steel frames, guardrails, toe boards, sole plates, and safe inspection tags.',
    readMinutes: 12,
    introduction:
      'Falls from height remain the leading cause of fatal building site injuries worldwide. Stable, well-braced scaffolding with guardrails, toe boards, and solid sole plates turns high wall plastering and roofing into calm safe work.',
    definitions: [
      { term: 'Standard', meaning: 'A vertical scaffold tube transferring working platform load downward onto base/sole plates.' },
      { term: 'Ledger', meaning: 'A horizontal tube tied lengthwise along standards to support putlogs or transoms.' },
      { term: 'Transom / Putlog', meaning: 'Short horizontal tubes running across the scaffold width to carry decking planks.' },
      { term: 'Cross Bracing (Diagonal)', meaning: 'Inclined tubes forming triangles to stop the scaffold swaying or collapsing sideways.' },
      { term: 'Guardrail & Toe Board', meaning: 'Upper safety rail (~0.95–1.1 m) stopping worker falls plus vertical bottom kick-board (~150 mm) stopping dropped hammers/blocks.' },
      { term: 'Sole Plate', meaning: 'Wide sturdy timber board placed beneath base plates on soft soil to prevent sinking.' },
    ],
    formulas: [
      { label: 'Rule of Safe Ladder Angle', expression: '4 : 1 Ratio (1 m out at base for every 4 m rise ≈ 75°)', notes: 'Too steep tips backward; too flat slides out at the bottom.' },
    ],
    notes: [
      'Never rest ladder rungs or scaffold standards directly on loose stacked sandcrete blocks or oil drums—blocks crush suddenly!',
    ],
    sections: [
      {
        heading: 'Independent Tied vs. Putlog Scaffolds',
        paragraphs: [
          'Putlog scaffolds use ONE outer row of vertical standards while inner ends rest directly inside holes left in rising brickwork—light but unusable on glass/concrete frames. Independent tied scaffolds stand on TWO full rows of standards linked firmly back into the building wall with ties—far safer and ideal for heavy multi-storey work.',
        ],
      },
      {
        heading: 'Daily Pre-Climb Scaffold Check',
        paragraphs: [
          'Check level sole plates, plumb standards, locked couplers, full tight boarding with zero trap gaps, intact top guardrail + mid-rail + toe board, safe ladder access tied at the top, and dry debris-free platforms.',
        ],
      },
    ],
    typesList: [
      { name: 'Tubular Steel / H-Frame', description: 'Strong, reusable, fireproof, engineered load ratings.' },
      { name: 'Bamboo Scaffold', description: 'Common low-cost option locally; requires skilled lashing & short span checks.' },
      { name: 'Mobile Rolling Tower', description: 'Lockable wheel scaffold for quick interior painting/ceilings.' },
    ],
    characteristics: [
      'Diagonal braces turn weak rectangles into rigid non-swaying triangles.',
      'Never climb outside scaffold cross-braces—use an internal tied access ladder.',
    ],
    advantages: [
      'Protects both workers on the platform AND pedestrians walking below.',
    ],
    disadvantages: [
      'Overloading one deck bay with stacked pallets of cement blocks causes sudden buckling.',
    ],
    table: {
      title: 'Key Scaffold Safety Requirements',
      headers: ['Component', 'Height / Rule', 'Safety Function'],
      rows: [
        ['Top Guardrail', '~950–1,100 mm above deck', 'Stops workers falling backwards'],
        ['Toe Board', '≥ 150 mm high edge', 'Stops tools/blocks kicking off onto heads'],
        ['Ladder Slope', '4 : 1 (~75°)', 'Prevents tipping or slipping out'],
        ['Sole Plate', 'Under base on earth', 'Spreads vertical load on soft ground'],
      ],
    },
    diagram: {
      title: 'Safe Scaffold Frame Elements',
      ascii:
        '      ║  Guardrail (~1 m)  ║\n' +
        '      ║────────────────────║  <- Mid-rail\n' +
        '     [Toe]═══════════════[Toe] <- Deck Planks\n' +
        '      ║   \\     Ledger  /  ║\n' +
        '      ║    \\  Bracing  /   ║  <- Diagonal triangles\n' +
        '     [Base]──────────[Base]\n' +
        '    [==== Sole Plate ====]    <- Wide timber on soil',
      description: 'Bracing prevents sway; rails and toe boards protect both aloft and below.',
    },
    workedExamples: [
      {
        problem: 'A mason props a ladder against a 6.0 m high eave. Using the 4:1 safe ladder rule, how far from the wall base should the feet sit?',
        steps: [
          'Base distance = Vertical Height ÷ 4.',
          '6.0 ÷ 4 = 1.5 m out from the wall.',
          'Also extend the ladder top ~1 m above the landing edge for safe grip.',
        ],
        answer: '1.5 m away from the wall base.',
      },
    ],
    keyPoints: [
      'Follow the 4:1 ladder angle rule (~75°) and tie ladders at the top.',
      'Every working deck needs top guardrail, mid-rail, toe board, and solid sole plates.',
      'Never stand scaffold legs on loose sandcrete blocks or stacked buckets.',
    ],
    topicSummary: 'Properly braced scaffolds, safe ladder angles, and daily checks eliminate preventable height fatalities.',
    practiceQuestions: [
      { question: 'Using the 4:1 ladder safety rule, a ladder reaching 8 m up a wall must stand how far out at the base?', options: ['1 m', '2 m', '4 m', '8 m'], answer: '2 m', explanation: '8 ÷ 4 = 2.0 m horizontal distance.' },
      { question: 'What is the purpose of a vertical toe board fitted along the edge of a scaffold platform?', options: ['Decoration', 'Prevent tools and blocks from being kicked onto workers below', 'Drain rain', 'Hold ladders'], answer: 'Prevent tools and blocks from being kicked onto workers below', explanation: 'Stops falling-object injuries.' },
      { question: 'Which scaffold component stops the vertical frame from swaying sideways like a hinge?', options: ['Sole plate', 'Diagonal cross bracing', 'Toe board', 'Paint'], answer: 'Diagonal cross bracing', explanation: 'Triangulation creates rigid lateral stability.' },
      { question: 'Why are timber sole plates laid under steel base plates on soil?', options: ['Save steel', 'Spread load so standards do not sink into soft earth', 'Prevent lightning', 'Raise height by 1 m'], answer: 'Spread load so standards do not sink into soft earth', explanation: 'Prevents uneven settlement and tilting.' },
      { question: 'Which vertical tube carries the downward load of the scaffold straight to the ground?', options: ['Ledger', 'Putlog', 'Standard', 'Guardrail'], answer: 'Standard', explanation: 'Standards are the upright load-bearing columns.' },
      { question: 'Why should loose sandcrete blocks NEVER be used to prop scaffold legs?', options: ['Too heavy', 'They crack and crumble suddenly under concentrated load', 'Wrong colour', 'Too smooth'], answer: 'They crack and crumble suddenly under concentrated load', explanation: 'Hollow blocks are not designed for point wheel/tube loads.' },
    ],
  },
  {
    id: 'sss-building-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'Second Term',
    order: 14,
    title: 'Doors, Windows & Ironmongery',
    summary: 'Flush, panelled, security steel doors; casement, sliding, projected windows; standard dimensions; hinges, mortice locks, and natural ventilation.',
    readMinutes: 12,
    introduction:
      'Doors and windows regulate security, daylight, airflow, privacy, and rain protection. Choosing the right frame material, opening swing, and sturdy ironmongery keeps tropical Nigerian homes bright, cool, and secure.',
    definitions: [
      { term: 'Flush Door', meaning: 'A smooth flat door faced with plywood/HDF over a hollow or solid timber core; ideal for dry interiors.' },
      { term: 'Panelled Door', meaning: 'Traditional hardwood frame of stiles and rails holding recessed or raised solid panels; durable for entrances.' },
      { term: 'Casement Window', meaning: 'Side-hung hinged window opening outward/inward to catch up to 100% breeze ventilation.' },
      { term: 'Sliding Window', meaning: 'Glass panes gliding horizontally on tracks—saves space near walkways but opens only ~50% area for airflow.' },
      { term: 'Ironmongery', meaning: 'Metal fittings attached to doors and windows: butt hinges, mortice locks, deadbolts, handles, stays, and door closers.' },
      { term: 'Burglar Proof (Grille)', meaning: 'Welded mild steel security bars fitted across window openings to deter break-ins.' },
    ],
    formulas: [
      { label: 'Natural Ventilation Opening Rule', expression: 'Openable Window Area ≥ 10–15% of Room Floor Area', notes: 'Cross-ventilation (openings on opposite/adjacent walls) cools tropical rooms far better than one-wall windows.' },
    ],
    notes: [
      'Hang external bedroom/living doors with three sturdy 100 mm butt hinges (not two) so heavy hardwood or steel leaves never sag over time.',
    ],
    sections: [
      {
        heading: 'Standard Nigerian Door Sizes',
        paragraphs: [
          'Typical single internal room doors measure 900 × 2,100 mm (750–800 mm for bathrooms/stores). Main double front entrance doors often measure 1,200–1,500 × 2,100 mm to pass sofas and beds easily. Always check door swing direction so leaves open against a corner wall without blocking switches or toilets.',
        ],
      },
      {
        heading: 'Matching Windows to Climate & Security',
        paragraphs: [
          'Aluminium sliding windows resist warping and need zero repainting, while top-hung projected windows stay cracked open during light tropical rain without soaking curtains. Fit rubber weather seals to stop Harmattan dust entering rooms.',
        ],
      },
    ],
    typesList: [
      { name: 'Steel Security Door', description: 'Multi-point locking core for exterior entry security.' },
      { name: 'Hardwood Panelled Door', description: 'Weather-tough classic look for porches and offices.' },
      { name: 'Hollow-Core Flush Door', description: 'Lightweight budget choice for dry indoor bedrooms.' },
    ],
    characteristics: [
      'Stiles are vertical frame edges; top, middle (lock), and bottom rails run horizontally.',
      'Mortice locks fit cleanly INSIDE a chiselled pocket rather than protruding on the surface.',
    ],
    advantages: [
      'Well-placed opposite windows cut daytime fan and lighting electricity bills.',
    ],
    disadvantages: [
      'Hollow plywood flush doors swell and delaminate quickly inside wet bathrooms.',
    ],
    table: {
      title: 'Common Window Types Compared',
      headers: ['Window Type', 'Airflow Opening', 'Rain Protection', 'Best Use'],
      rows: [
        ['Side-Hung Casement', '~100% open area', 'Poor when wide open', 'Bedrooms needing max breeze'],
        ['Horizontal Sliding', '~50% open area', 'Good seal when shut', 'Walkways, tight corridors'],
        ['Top-Hung Projected', '~35–50% directed', 'Very good in light rain', 'Offices, kitchens, schools'],
        ['Louvered Blades', '~85% controllable', 'Good angled drip', 'Stairwells, toilets, utility'],
      ],
    },
    diagram: {
      title: 'Parts of a Traditional Panelled Door',
      ascii:
        '   ┌───────────────────┐  <- Top Rail\n' +
        '   │  ┌─────────────┐  │\n' +
        '   │  │ Upper Panel │  │  Stile (vertical)\n' +
        '   │  └─────────────┘  │\n' +
        '   ├──[Lock]───────────┤  <- Lock (Middle) Rail\n' +
        '   │  ┌─────────────┐  │\n' +
        '   │  │ Lower Panel │  │\n' +
        '   └──┴─────────────┴──┘  <- Bottom Rail',
      description: 'Mortise-and-tenoned stiles and rails frame decorative solid panels solidly.',
    },
    workedExamples: [
      {
        problem: 'A classroom floor measures 6 m × 8 m (48 m²). Using the 12% daylight/ventilation rule, what minimum total openable window area is recommended?',
        steps: [
          'Minimum openable area = 0.12 × 48 m² = 5.76 m².',
          'Spread across opposite walls (e.g., 4 windows × 1.5 m² each = 6.0 m² openable).',
        ],
        answer: 'At least 5.76 m² total openable window area across opposite walls.',
      },
    ],
    keyPoints: [
      'Use 3 sturdy butt hinges on heavy solid/security doors.',
      'Sliding windows open only 50%; casements open nearly 100% for breeze.',
      'Never install untreated hollow flush doors in wet bathroom zones.',
    ],
    topicSummary: 'Selecting climate-smart doors, windows, and solid ironmongery delivers secure, breezy, durable Nigerian interiors.',
    practiceQuestions: [
      { question: 'Which window style allows nearly 100% of its frame opening to catch natural breeze?', options: ['Sliding window', 'Fixed glass pane', 'Side-hung casement window', 'Glass block wall'], answer: 'Side-hung casement window', explanation: 'The full sash swings clear of the frame.' },
      { question: 'Which type of door is NOT suitable for wet steamy bathrooms due to swelling/delamination?', options: ['uPVC door', 'Solid treated hardwood door', 'Hollow plywood flush door', 'Aluminium glass door'], answer: 'Hollow plywood flush door', explanation: 'Steam softens veneer glue rapidly.' },
      { question: 'What is the collective building term for hinges, locks, handles, stays, and door closers?', options: ['Aggregate', 'Ironmongery', 'Joinery', 'Blinding'], answer: 'Ironmongery', explanation: 'Hardware fittings attached to doors and windows.' },
      { question: 'The vertical outer framing members of a panelled timber door are called:', options: ['Rails', 'Stiles', 'Mullions', 'Purlins'], answer: 'Stiles', explanation: 'Stiles run vertically; rails run horizontally.' },
      { question: 'Standard height of most residential single interior doorways in Nigeria is:', options: ['1,500 mm', '1,800 mm', '2,100 mm', '3,200 mm'], answer: '2,100 mm', explanation: '900 × 2,100 mm is the standard bedroom door.' },
      { question: 'A 40 m² room requires ≥ 10% openable window area. Minimum openable area equals:', options: ['2 m²', '4 m²', '8 m²', '10 m²'], answer: '4 m²', explanation: '0.10 × 40 m² = 4.0 m².' },
    ],
  },
  {
    id: 'sss-building-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'Second Term',
    order: 15,
    title: 'Roofing Structures & Trusses',
    summary: 'Flat vs pitched roofs (gable, hip, lean-to), wall plates, rafters, purlins, tie beams, trusses, overhang eaves, and long-span aluminium sheets.',
    readMinutes: 13,
    introduction:
      'A building’s roof sheds intense Nigerian rainfall, reflects fierce solar heat, and ties the upper walls rigidly together against storm gusts. Triangular roof trusses span wide classrooms and halls without needing bulky middle pillars.',
    definitions: [
      { term: 'Wall Plate', meaning: 'Horizontal timber beam anchored along the top of walls to spread rafter loads evenly.' },
      { term: 'Tie Beam', meaning: 'The horizontal bottom chord of a roof truss carrying tension to stop outer walls pushing outward.' },
      { term: 'Rafter', meaning: 'Inclined structural members running from ridge down to wall plate/eaves carrying roof sheets.' },
      { term: 'Purlin', meaning: 'Horizontal beams laid across rafters to support roofing sheets directly.' },
      { term: 'Fascia Board', meaning: 'Vertical finishing plank closing off rafter ends at the eaves to block birds/rain and hold gutters.' },
      { term: 'Roof Pitch', meaning: 'The slope angle of a roof (ratio of vertical rise to horizontal span/run) ensuring rapid rainwater shedding.' },
    ],
    formulas: [
      { label: 'Roof Pitch Ratio', expression: 'Pitch = Rise ÷ Total Span  (or slope tan θ = Rise ÷ Half-Span)', notes: 'Long-span aluminium sheets require ≥ 10°–15° pitch; clay tiles need steeper ≥ 25°–35°.' },
    ],
    notes: [
      'Always anchor roof wall plates and trusses down into the ring beam/blockwork with galvanized steel straps so heavy rainstorm gusts cannot lift the roof off!',
    ],
    sections: [
      {
        heading: 'Gable vs. Hip vs. Flat Roofs',
        paragraphs: [
          'Gable roofs slope on two opposite sides leaving triangular end walls—simple and affordable. Hip roofs slope on ALL four sides, deflecting storm winds far better in coastal or open plains. Flat RC roofs offer usable rooftop tanks/terraces but demand flawless waterproofing membranes and slight falls (≥ 1:60) to outlets.',
        ],
      },
      {
        heading: 'Preventing Leaks at Sheet Overlaps',
        paragraphs: [
          'Install aluminium sheets starting from the leeward (away from storm wind) side upward, overlapping side corrugations cleanly by 1.5–2 ribs and driving rubber-washered roofing nails through the TOP crest (ridge)—never the trough where rainwater flows!',
        ],
      },
    ],
    typesList: [
      { name: 'Lean-To / Mono-Pitch', description: 'Single sloping plane ideal for verandas, sheds, and extensions.' },
      { name: 'Gable (Double-Pitch)', description: 'Two sloping faces meeting at a central ridge.' },
      { name: 'Hip Roof', description: 'Four sloping planes; superior wind stability and classic profile.' },
    ],
    characteristics: [
      'Overhanging eaves (600–900 mm) shade walls from hot sun and throw rain clear of windows.',
      'Truss triangulation prevents sagging without heavy steel I-beams.',
    ],
    advantages: [
      'Long-span corrugated/stone-coated sheets eliminate horizontal mid-roof leak joints.',
    ],
    disadvantages: [
      'Nailing sheets inside water troughs guarantees chronic ceiling leaks.',
    ],
    table: {
      title: 'Key Timber Roof Truss Members',
      headers: ['Member', 'Stress Type', 'Location / Role'],
      rows: [
        ['Rafter (Top Chord)', 'Compression + Bending', 'Slopes from ridge to eave'],
        ['Tie Beam (Bottom)', 'Tension', 'Prevents walls spreading apart'],
        ['Strut / Web', 'Compression / Tension', 'Braces long rafters inside triangle'],
        ['Purlin', 'Bending', 'Runs sideways holding metal sheets'],
      ],
    },
    diagram: {
      title: 'Simple Triangular King-Post Roof Truss',
      ascii:
        '            /\\  Ridge\n' +
        '   Rafter  /│ \\  Rafter (with Purlins atop)\n' +
        '          / │  \\  <- King Post (centre)\n' +
        '         /\\ │ / \\\n' +
        '        /__\\│/___\\ Tie Beam (Tension!)\n' +
        '      [Wall Plate]  [Wall Plate]',
      description: 'Internal struts turn wide spans into stiff non-deforming triangles.',
    },
    workedExamples: [
      {
        problem: 'A gable roof spans 8.0 m total width with a vertical ridge height (rise) of 2.0 m above wall plates. Find its rise-to-span pitch ratio.',
        steps: [
          'Pitch ratio = Rise ÷ Span = 2.0 ÷ 8.0 = 1 : 4 (or 0.25).',
          'Note: Half-span = 4.0 m → tan θ = 2 / 4 = 0.50 → slope angle ≈ 26.6°.',
        ],
        answer: '1:4 pitch (approx. 26.6° slope).',
      },
    ],
    keyPoints: [
      'Fix roofing nails on TOP crests with rubber washers—never in water troughs.',
      'Strap wall plates securely into masonry/ring beam against wind uplift.',
      'Hip roofs outperform gable roofs in high-wind storm zones.',
    ],
    topicSummary: 'Triangular trusses, strapped wall plates, proper pitch, and crest-fixed sheets keep roofs dry and storm-proof.',
    practiceQuestions: [
      { question: 'Where must roofing nails/screws with rubber washers be driven through corrugated sheets?', options: ['In the bottom water trough', 'Through the raised top crest (ridge)', 'Randomly along edges', 'Through the ceiling board'], answer: 'Through the raised top crest (ridge)', explanation: 'Rainwater flows down troughs, so nails there leak rapidly.' },
      { question: 'Which horizontal truss member sits in TENSION preventing walls from splaying outward?', options: ['Ridge board', 'Tie beam', 'Fascia board', 'Purlin'], answer: 'Tie beam', explanation: 'Holds opposite feet of the rafters tightly inward.' },
      { question: 'Which pitched roof slopes downward on ALL four sides for strong storm-wind resistance?', options: ['Lean-to roof', 'Gable roof', 'Hip roof', 'Mono-pitch'], answer: 'Hip roof', explanation: 'No exposed flat gable end catches gust uplift.' },
      { question: 'What finishing board closes off rafter ends neatly along the eaves overhang?', options: ['Wall plate', 'Fascia board', 'Sole plate', 'Tie rod'], answer: 'Fascia board', explanation: 'Supports gutters and keeps birds/pests out.' },
      { question: 'A 10 m wide gable roof rises 2.5 m high. Its pitch ratio (Rise : Span) is:', options: ['1 : 2', '1 : 4', '1 : 5', '1 : 10'], answer: '1 : 4', explanation: '2.5 ÷ 10 = 1 : 4.' },
      { question: 'Which horizontal beams run lengthwise across rafters directly under roofing sheets?', options: ['Struts', 'Purlins', 'Lintels', 'Stiles'], answer: 'Purlins', explanation: 'Sheets screw directly down into purlins.' },
    ],
  },
  {
    id: 'sss-building-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'Second Term',
    order: 16,
    title: 'Staircases: Rise, Going & Handrails',
    summary: 'Stair anatomy (riser, tread, going, landing, flight), comfort proportion formula (2R + G), headroom clearance, and balustrade safety rules.',
    readMinutes: 12,
    introduction:
      'Staircases bridge storeys safely thousands of times a day. Making steps too steep, uneven by even 10 mm, or missing solid handrails turns a routine climb into a severe tripping hazard.',
    definitions: [
      { term: 'Riser (R)', meaning: 'The vertical height of a single step (typically 150–175 mm domestic comfort).' },
      { term: 'Going (G)', meaning: 'The horizontal distance between consecutive riser faces (typically 250–300 mm).' },
      { term: 'Tread', meaning: 'The horizontal flat walking surface where the foot steps (equals going + small nosing).' },
      { term: 'Flight', meaning: 'An unbroken continuous run of steps between floors or landings (max ~12–16 steps comfortably).' },
      { term: 'Landing', meaning: 'A flat horizontal rest platform breaking long flights or changing direction (e.g., half-turn dog-leg stair).' },
      { term: 'Headroom', meaning: 'Clear vertical height measured above the pitch line (minimum 2.0 m so tall users never bump heads).' },
    ],
    formulas: [
      { label: 'Stair Comfort Proportion Rule', expression: '2R + G = 550 mm to 700 mm  (ideal ≈ 600–630 mm)', notes: 'R = uniform riser height; G = uniform going. Never vary riser heights mid-flight!' },
    ],
    notes: [
      'If a floor-to-floor rise equals 3,000 mm, divide evenly so EVERY single step is identical (e.g., 18 risers × 166.7 mm)—even one odd step causes falls!',
    ],
    sections: [
      {
        heading: 'Common Staircase Layouts',
        paragraphs: [
          'Straight flights are simple and cheap where hallways are long. Quarter-turn (L-shaped) stairs tuck snugly into room corners. Dog-leg (half-turn 180°) stairs fold cleanly inside compact vertical stairwells in Nigerian duplexes and multi-storey offices. Keep clear stair width ≥ 900 mm (≥ 1,200 mm for public schools).',
        ],
      },
      {
        heading: 'Handrail & Balustrade Safety',
        paragraphs: [
          'Provide continuous sturdy handrails ~900 mm high above the pitch line. Space vertical balusters closer than 100 mm apart so small children cannot slip or trap their heads between bars.',
        ],
      },
    ],
    typesList: [
      { name: 'Straight Flight', description: 'Unbroken climb in one direction; simplest formwork.' },
      { name: 'Dog-Leg (Half-Turn)', description: 'Two opposite flights separated by a 180° landing.' },
      { name: 'Spiral / Helical', description: 'Compact sculptural steel/RC stair saving tight floor space.' },
    ],
    characteristics: [
      'Minimum clear headroom = 2.0 m above step nosing line.',
      'RC staircases act like inclined slabs (waist thickness ~150 mm) spanning landing-to-landing.',
    ],
    advantages: [
      'Uniform risers matching 2R + G rhythm let people climb smoothly even in dim light.',
    ],
    disadvantages: [
      'Wedge-shaped winder steps narrow dangerously at the inner handrail.',
    ],
    table: {
      title: 'Standard Staircase Dimensions',
      headers: ['Parameter', 'Domestic Range', 'Safety Limit / Target'],
      rows: [
        ['Riser (R)', '150 – 175 mm', 'Max ~200 mm; uniform across flight'],
        ['Going (G)', '250 – 300 mm', 'Min ~220–250 mm for full shoe grip'],
        ['Comfort Check (2R+G)', '600 – 630 mm ideal', 'Keep within 550 – 700 mm'],
        ['Clear Headroom', '≥ 2,000 mm', 'Mandatory vertical clearance'],
        ['Baluster Gap', '≤ 100 mm', 'Prevents child head entrapment'],
      ],
    },
    diagram: {
      title: 'Stair Step Geometry',
      ascii:
        '               ┌────── Going (G) ────►\n' +
        '               │  Tread  ┌──────────\n' +
        '      Riser (R)│         │\n' +
        '               └─────────┘\n' +
        '   Pitch Line connects nosings (Headroom >= 2.0 m above!)',
      description: 'Number of goings in one flight always equals (Number of Risers − 1).',
    },
    workedExamples: [
      {
        problem: 'Floor-to-floor height is 3,060 mm. Design uniform risers near 170 mm and choose a matching going satisfying 2R + G ≈ 620 mm.',
        steps: [
          'Number of risers = 3,060 ÷ 170 = 18 exact risers.',
          'Exact R = 170 mm.',
          'Using 2R + G = 620: G = 620 − (2 × 170) = 620 − 340 = 280 mm.',
          'Horizontal run (if straight) = (18 − 1) × 280 = 17 × 280 = 4,760 mm (4.76 m).',
        ],
        answer: '18 risers @ 170 mm; 17 goings @ 280 mm (check: 2×170+280 = 620 mm).',
      },
    ],
    keyPoints: [
      'Every riser in a flight MUST be identical in height.',
      'Check stair rhythm with 2R + G = 550–700 mm (~620 mm sweet spot).',
      'Minimum headroom = 2.0 m; handrail ≈ 900 mm high; baluster spacing ≤ 100 mm.',
    ],
    topicSummary: 'Consistent riser-going geometry, clear headroom, and child-safe handrails make multi-storey stairs effortless and safe.',
    practiceQuestions: [
      { question: 'Which formula verifies comfortable step proportions on a residential staircase?', options: ['R × G = 500', '2R + G = 550–700 mm', 'R + 2G = 300', 'R ÷ G = 10'], answer: '2R + G = 550–700 mm', explanation: 'Balances vertical step lift with horizontal stride.' },
      { question: 'A floor-to-floor height of 2,880 mm uses 18 equal risers. Each riser measures:', options: ['140 mm', '160 mm', '180 mm', '200 mm'], answer: '160 mm', explanation: '2,880 ÷ 18 = 160 mm.' },
      { question: 'What is the minimum vertical clear headroom recommended above any stair pitch line?', options: ['1.2 m', '1.5 m', '2.0 m', '3.5 m'], answer: '2.0 m', explanation: 'Allows tall adults to walk safely without ducking.' },
      { question: 'Why should vertical gaps between staircase balusters be kept ≤ 100 mm?', options: ['To block airflow', 'To stop young children slipping through or trapping their heads', 'To save steel', 'To match brick size'], answer: 'To stop young children slipping through or trapping their heads', explanation: 'Standard child-safety building regulation.' },
      { question: 'If a single straight flight has 12 risers, how many horizontal goings (treads) does it contain?', options: ['10', '11', '12', '13'], answer: '11', explanation: 'Top landing acts as the 12th tread surface (G = R − 1).' },
      { question: 'A staircase making a 180° reverse turn via an intermediate flat landing is called a:', options: ['Straight flight', 'Dog-leg (half-turn) stair', 'Spiral ladder', 'Ramp'], answer: 'Dog-leg (half-turn) stair', explanation: 'Compact layout common in duplexes and apartments.' },
    ],
  },
];
