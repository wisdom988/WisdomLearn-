import type {ExtraSubjectTopic} from '../../types';

export const CARPENTRY_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-carpentry-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'First Term',
    order: 1,
    title: 'Roof Trusses & Timber Framing',
    summary: 'Role of structural timber framing on building sites, load transfer via king-post and Fink trusses, bracing, and wall-plate anchoring.',
    readMinutes: 12,
    introduction:
      'Carpentry raises the strong wooden skeleton that holds up roofs, ceilings, floors, and concrete slabs on Nigerian building sites. Understanding truss triangulation and hurricane-strap anchoring keeps roofs solidly planted through fierce tropical squalls.',
    definitions: [
      { term: 'Roof Truss', meaning: 'A prefabricated triangular timber framework carrying roof covering loads smoothly across wide spans without central pillars.' },
      { term: 'Rafter (Top Chord)', meaning: 'Inclined side timbers sloping from ridge to eaves under compression and bending.' },
      { term: 'Tie Beam (Bottom Chord)', meaning: 'Horizontal base timber carrying tension to stop outer masonry walls splaying outward.' },
      { term: 'Web / Strut', meaning: 'Internal diagonal or vertical braces dividing a truss into rigid non-deforming triangles.' },
      { term: 'Wall Plate', meaning: 'Continuous horizontal timber anchored along wall tops spreading truss loads uniformly.' },
      { term: 'Purlin', meaning: 'Horizontal timber runs fixed across rafters to carry long-span aluminium or stone-coated roofing sheets.' },
    ],
    formulas: [
      { label: 'Core Structural Truss Shape', expression: 'Triangle = Inherently Rigid Frame  |  Rectangle = Needs Diagonal Bracing!', notes: 'Adding diagonal bracing struts inside wide roofs eliminates sagging and wind racking!' },
    ],
    notes: [
      'Always anchor roof trusses and wall plates down into reinforced concrete ring beams with galvanized metal hurricane straps—plain toenails pull straight out during strong storms!',
    ],
    sections: [
      {
        heading: 'Site-Built vs. Prefabricated Gang-Nail Trusses',
        paragraphs: [
          'Traditional Nigerian site carpenters cut and bolt king-post or queen-post trusses directly from sawn hardwood (e.g., 2×4, 2×6, 2×8 inches). Modern estates increasingly use factory gang-nail trusses engineered accurately with steel connector plates for rapid lifting and less timber waste.',
        ],
      },
      {
        heading: 'Preventing Sagging Ridges',
        paragraphs: [
          'Space trusses uniformly (typically 900–1,200 mm centres), install continuous longitudinal ridge/binder bracing running perpendicular between trusses, and keep purlins straight and properly spaced (600–900 mm) beneath roofing sheets.',
        ],
      },
    ],
    typesList: [
      { name: 'King-Post Truss', description: 'Central vertical post + 2 diagonal struts (spans up to ~6–8 m).' },
      { name: 'Queen-Post Truss', description: 'Two vertical posts freeing wider spans (~8–12 m).' },
      { name: 'Fink (W-Web) Truss', description: 'Efficient factory triangulated pattern for modern homes.' },
    ],
    characteristics: [
      'Treat structural roof timber against termites and fungal rot BEFORE lifting overhead!',
      'Cut tight birdsmouth notches seated squarely on horizontal wall plates.',
    ],
    advantages: [
      'Timber framing builds quickly using locally available hardwoods and simple hand/power tools.',
    ],
    disadvantages: [
      'Untreated soft/sapwood timber invites silent subterranean termite destruction within years.',
    ],
    table: {
      title: 'Common Structural Timber Roof Sizes (Nigeria)',
      headers: ['Member', 'Common Local Size', 'Primary Stress'],
      rows: [
        ['Wall Plate', '50 × 100 mm (2"×4") or 75 × 100', 'Bearing distribution'],
        ['Rafter / Tie Beam', '50 × 150 mm (2"×6") or 50 × 100', 'Compression / Tension'],
        ['Purlin', '50 × 75 mm (2"×3")', 'Sheet support bending'],
        ['Ceiling Noggin', '50 × 50 mm (2"×2")', 'Supports POP/PVC ceiling'],
      ],
    },
    diagram: {
      title: 'Birdsmouth Seat & King-Post Truss',
      ascii:
        '            /\\  Ridge\n' +
        '           /│ \\       (Purlins sit atop rafters)\n' +
        '          /\\│/ \\      <- Struts triangulate!\n' +
        '         /__│___\\  Tie Beam (tension)\n' +
        '       [Wall Plate]  (Strap into ring beam!)',
      description: 'Internal struts transfer roof loads cleanly down to strapped masonry bearings.',
    },
    workedExamples: [
      {
        problem: 'A gable roof is 12.0 m long and uses timber trusses spaced 1.2 m apart centre-to-centre (including both gable ends). How many trusses are needed?',
        steps: [
          'Spaces = 12.0 ÷ 1.2 = 10 spaces.',
          'Trusses = Spaces + 1 = 10 + 1 = 11 trusses total.',
        ],
        answer: '11 timber trusses total.',
      },
    ],
    keyPoints: [
      'Triangles resist deformation naturally; always triangulate and brace trusses laterally.',
      'Strap wall plates solidly into RC ring beams to resist storm wind uplift.',
      'Use anti-termite treated structural hardwood before closing ceilings.',
    ],
    topicSummary: 'Triangulated roof trusses, tight birdsmouth joints, lateral bracing, and wind-strap anchors build safe long-lived roofs.',
    practiceQuestions: [
      { question: 'Why is the triangle the fundamental geometric shape used in timber roof trusses?', options: ['Cheaper paint', 'Naturally rigid and refuses to deform under load without buckling', 'Lighter wood', 'Easier to burn'], answer: 'Naturally rigid and refuses to deform under load without buckling', explanation: 'Unlike rectangles, triangle angles cannot collapse sideways.' },
      { question: 'Which horizontal member runs across rafters directly beneath long-span aluminium sheets?', options: ['Purlin', 'Wall plate', 'Tie beam', 'Noggin'], answer: 'Purlin', explanation: 'Roofing sheets fasten straight down into purlins.' },
      { question: 'Why must wall plates be anchored down into concrete ring beams with steel hurricane straps?', options: ['Decoration', 'Prevents strong rainstorm wind uplift tearing the roof off', 'Holds ceiling tiles', 'Stops termites'], answer: 'Prevents strong rainstorm wind uplift tearing the roof off', explanation: 'Plain nails pull out easily under upward wind suction.' },
      { question: 'A 9.0 m long roof spaces trusses at 1.0 m centres (including both ends). Total trusses needed:', options: ['8', '9', '10', '11'], answer: '10', explanation: '(9 ÷ 1) + 1 = 10 trusses.' },
      { question: 'What notch cut into the underside of a sloped rafter seats it squarely onto the horizontal wall plate?', options: ['Dovetail', 'Birdsmouth cut', 'Mitre bevel', 'Rabbet'], answer: 'Birdsmouth cut', explanation: 'Creates a crisp horizontal bearing shoulder.' },
      { question: 'Which stress dominates the bottom horizontal tie beam of a simple pitched roof truss?', options: ['Tension (pulling apart)', 'Pure twisting', 'Hydrostatic pressure', 'Shear only'], answer: 'Tension (pulling apart)', explanation: 'Resists outward thrust of sloped rafters.' },
    ],
  },
  {
    id: 'sss-carpentry-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'First Term',
    order: 2,
    title: 'Carpentry vs Joinery Scope',
    summary: 'Distinguishing structural site carpentry (first-fix roofs, formwork, floors) from precision bench joinery (doors, stairs, cabinets, wardrobes).',
    readMinutes: 10,
    introduction:
      'Though people often mix the two words, **carpentry** builds the rough heavy timber bones on site, while **joinery** crafts precision smooth doors, window sashes, kitchen units, and staircases inside a clean workshop!',
    definitions: [
      { term: 'Carpentry (Site / Structural)', meaning: 'First-fix heavy outdoor structural timberwork: roof trusses, concrete formwork, stud framing, joists, sheds.' },
      { term: 'Joinery (Bench / Finish)', meaning: 'Precision indoor workshop fabrication: panelled doors, windows, kitchen cabinets, built-in wardrobes, stairs, trim.' },
      { term: 'First-Fix Carpentry', meaning: 'Rough timber framing installed BEFORE plastering (roofs, door linings, floor joists, concrete shuttering).' },
      { term: 'Second-Fix Carpentry/Joinery', meaning: 'Precision finished woodwork mounted AFTER plastering & floors (hanging doors, architraves, skirting, wardrobes).' },
      { term: 'Shop-Fitted Joinery', meaning: 'Items crafted inside workshops with clamps/routers and screwed cleanly into finished rooms on site.' },
      { term: 'Tolerances', meaning: 'Carpentry works within ~±2–5 mm; fine joinery demands crisp ±0.5 mm glue-tight joints!' },
    ],
    formulas: [
      { label: 'Classic Trade Memory Distinction', expression: 'Carpenters Build WITH Site Nails/Bolts | Joiners Build WITH Bench Glue/Joints!', notes: 'Both trades partner continuously from foundation formwork straight to final gleaming wardrobe!' },
    ],
    notes: [
      'Never install fine polished kitchen cabinets or solid mahogany doors before wet plastering and tiling finish—moisture warps joinery immediately!',
    ],
    sections: [
      {
        heading: 'Where Both Trades Meet on Nigerian Projects',
        paragraphs: [
          'During substructure and slab pours, **carpenters** build watertight braced plywood/plank formwork for columns, lintels, beams, and stairs. Months later—once walls are plastered and painted—**joiners** deliver crisp flush doors, brass handles, TV consoles, and wardrobes.',
        ],
      },
      {
        heading: 'Shared Core Professionalism',
        paragraphs: [
          'Both rely on reading architectural/structural drawings accurately, minimizing expensive hardwood waste, keeping cutting blades razor-sharp, and verifying level, square, and plumb constantly.',
        ],
      },
    ],
    typesList: [
      { name: 'Rough Site Carpentry', description: 'Formwork, roof framing, decking joists, site hoardings.' },
      { name: 'Finish Second-Fix', description: 'Door hanging, skirting boards, ceiling cornices, locks.' },
      { name: 'Architectural Joinery', description: 'Panelled doors, curved staircases, built-in kitchens.' },
    ],
    characteristics: [
      'Joinery workshops stay clean, dry, and dust-extracted to protect glue lines.',
      'Site carpentry adapts daily to weather, heights, and concrete pours.',
    ],
    advantages: [
      'Mastering BOTH structural framing and fine joinery doubles year-round employment.',
    ],
    disadvantages: [
      'Using rough site-framing accuracy on cabinet doors creates ugly uneven crooked gaps.',
    ],
    table: {
      title: 'Carpentry vs. Joinery Side-by-Side',
      headers: ['Feature', 'Carpentry', 'Joinery'],
      rows: [
        ['Primary Workspace', 'Outdoor construction site', 'Indoor equipped workshop'],
        ['Typical Products', 'Roofs, formwork, sheds, joists', 'Doors, wardrobes, stairs, cabinets'],
        ['Fastening Style', 'Nails, bolts, hurricane straps', 'Mortise/tenon, dowels, glue, screws'],
        ['Building Phase', 'First fix (structural)', 'Second fix / finish'],
      ],
    },
    diagram: {
      title: 'Project Timeline: First-Fix vs. Second-Fix',
      ascii:
        '  Foundation/Slab (Formwork) ─► Roof Trusses ─► [Plaster/Tile!] ─► Doors/Cabinets\n' +
        '  ◄──────── CARPENTRY (First Fix) ──────────►                    ◄── JOINERY ──►',
      description: 'Keeping fine joinery off wet messy sites preserves sharp edges and tight moisture stability.',
    },
    workedExamples: [
      {
        problem: 'A building contractor schedules installing polished MDF kitchen cabinets BEFORE the floor tiler and plasterer finish wet work. Advise the client.',
        steps: [
          'Wet plaster humidity and floor wash water swell MDF/plywood edges permanently.',
          'Dust, cement drops, and ladders scratch smooth veneer fronts badly.',
          'Hold joinery inside the dry workshop until wet trades complete and rooms dry cleanly.',
        ],
        answer: 'Delay cabinet installation until plastering, tiling, and primer coats finish and dry completely.',
      },
    ],
    keyPoints: [
      'Carpentry = heavy structural first-fix on site; Joinery = precision second-fix from workshops.',
      'Never install fine doors or wardrobes during wet plastering/concreting phases.',
      'Carpentry nails/bolts big spans; joinery glues/mortises tight millimetre fits.',
    ],
    topicSummary: 'Separating rough structural carpentry from precision bench joinery keeps timelines logical and finishes spotless.',
    practiceQuestions: [
      { question: 'Which task belongs primarily to structural site CARPENTRY rather than bench joinery?', options: ['Building curved panelled oak cabinets', 'Constructing concrete column formwork & roof trusses', 'Varnishing desk drawers', 'Fitting brass mortice locks'], answer: 'Constructing concrete column formwork & roof trusses', explanation: 'Heavy outdoor structural first-fix work.' },
      { question: 'When should fine polished doors, skirting boards, and kitchen cabinets ideally be installed?', options: ['Before roof sheets go on', 'During concrete slab casting', 'At second-fix AFTER wet plastering and floor tiling dry cleanly', 'During trench digging'], answer: 'At second-fix AFTER wet plastering and floor tiling dry cleanly', explanation: 'Protects expensive wood from swelling and cement stains.' },
      { question: 'Which trade typically works inside an indoor equipped workshop producing glued tight-tolerance fittings?', options: ['Joiner', 'Excavator', 'Scaffolder', 'Bricklayer'], answer: 'Joiner', explanation: 'Joinery targets ±0.5 mm precision furniture/doors/stairs.' },
      { question: 'Which fastening combination characterizes heavy structural carpentry on site?', options: ['Wood glue only', 'Nails, carriage bolts, coach screws, and metal hurricane straps', 'Masking tape', 'Double-sided foam'], answer: 'Nails, carriage bolts, coach screws, and metal hurricane straps', explanation: 'Designed for heavy wind and dead-load shear.' },
      { question: 'Door linings placed into block walls before plastering represent which phase?', options: ['First fix', 'Demolition', 'Painting', 'Snagging'], answer: 'First fix', explanation: 'Sets square plaster-edge frames ahead of finish doors.' },
      { question: 'Why is keeping site-built carpentry timber dry less demanding than fine indoor joinery?', options: ['Roofs never feel wind', 'Rough framing allows wider tolerances and air movement; cabinets shrink/bind tightly if wet', 'Joinery uses iron', 'No difference'], answer: 'Rough framing allows wider tolerances and air movement; cabinets shrink/bind tightly if wet', explanation: 'Precision drawers jam rapidly from tiny moisture swells.' },
    ],
  },
  {
    id: 'sss-carpentry-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'First Term',
    order: 3,
    title: 'Workshop & Site Safety Practices',
    summary: 'Eye/ear/dust PPE, push sticks, circular saw kickback safety, removing stray nails from shuttering lumber, and wood-dust fire control.',
    readMinutes: 11,
    introduction:
      'Power saws spin razor teeth at 4,000+ RPM and used formwork planks hide hundreds of rusty bent nails. Respecting push sticks, riving knives, dust masks, and nail-free lumber stops life-altering injuries instantaneously.',
    definitions: [
      { term: 'Push Stick', meaning: 'Notched wooden stick feeding narrow strips past spinning table-saw blades so fingers never near teeth!' },
      { term: 'Kickback', meaning: 'Violent backward launch of a board pinched between spinning saw teeth and fence—stand slightly to the SIDE!' },
      { term: 'Riving Knife', meaning: 'Thin steel fin directly behind a circular saw blade keeping the cut kerf spread open so pinched wood cannot kick back.' },
      { term: 'Denailing', meaning: 'Pulling or bending flat EVERY protruding nail immediately when stripping concrete formwork timber.' },
      { term: 'Wood-Dust Respirator', meaning: 'N95/P2 mask filtering fine irritating/carcinogenic hardwood sawdust (e.g., iroko/mahogany/MDF!).' },
      { term: 'Zero Loose Wear Rule', meaning: 'Tuck shirts, tie long hair, remove watches, rings, and dangling sleeves around rotating shafts and blades!' },
    ],
    formulas: [
      { label: 'Core Machine Blade Safety Rule', expression: 'Never Freehand Cross-Cut + Always Keep Guard & Riving Knife ON + Use Push Stick!', notes: 'Set circular saw blade depth just ~3–5 mm below board thickness—minimizes exposed spinning teeth!' },
    ],
    notes: [
      'Fine MDF and iroko sawdust trigger severe respiratory asthma and nasal irritation—ALWAYS sweep/vacuum dust and wear an N95/P2 dust mask!',
    ],
    sections: [
      {
        heading: 'Site Formwork Nail Hygiene',
        paragraphs: [
          'The single most common Nigerian building-site injury is stepping straight onto a rusty upturned nail protruding from stripped concrete shuttering planks! Stack stripped boards neatly ONLY after knocking nails completely flat or pulling them clear.',
        ],
      },
      {
        heading: 'Portable Circular Saw Safety',
        paragraphs: [
          'Clamp boards firmly across two sawhorses (never rest a board on your knee!). Keep BOTH hands on handles, never pin back the spring-loaded lower blade guard, and unplug the cord before swapping blades or checking jams.',
        ],
      },
    ],
    typesList: [
      { name: 'Eye & Ear PPE', description: 'Wrap-around safety glasses + ear muffs near planers/saws.' },
      { name: 'Respiratory & Foot PPE', description: 'P2/N95 dust mask + steel-toe puncture-sole boots.' },
      { name: 'Saw Safety Hardware', description: 'Blade guard, riving knife, anti-kickback pawls, push stick.' },
    ],
    characteristics: [
      'Stand slightly left/right of the spinning blade path so kickback misses your chest.',
      'Sharp blades cut cooler, smoother, and kick back far less than dull smoky teeth!',
    ],
    advantages: [
      'Clean swept dust-free floors eliminate both slip falls and spontaneous sawdust fires.',
    ],
    disadvantages: [
      'Wearing loose cotton gloves near spinning drills/saws pulls fingers straight into teeth!',
    ],
    table: {
      title: 'Critical Carpentry Hazard & Prevention Table',
      headers: ['Hazard', 'Risk', 'Required Control'],
      rows: [
        ['Table saw pinch', 'Violent kickback / cut fingers', 'Riving knife + push stick + stand aside'],
        ['Stripped formwork nails', 'Deep puncture / tetanus', 'Denail immediately & puncture-proof boots'],
        ['MDF / iroko sawdust', 'Asthma & nasal toxicity', 'N95/P2 mask + dust extraction'],
        ['Gloves near rotary blade', 'Pulls hand into teeth!', 'NO loose gloves on spinning saws/drills'],
      ],
    },
    diagram: {
      title: 'Safe Circular Saw Blade Depth & Stance',
      ascii:
        '   [Saw Shoe] ───────►  (Board supported on sawhorses!)\n' +
        '   ──────────────────\n' +
        '       \\_/  <- Only ~3–5 mm tooth depth below bottom face!',
      description: 'Shallow blade exposure lowers kickback leverage and keeps hands safely beneath minimal risk.',
    },
    workedExamples: [
      {
        problem: 'A carpenter cuts a narrow 30 mm hardwood trim strip on a table saw wearing baggy work gloves and resting fingers 4 cm from the teeth. Identify 2 urgent fixes.',
        steps: [
          '1. Remove loose baggy gloves near rotating saw blades (risk of snagging hand into teeth).',
          '2. Use a notched wooden **push stick** keeping fingers ≥ 15 cm clear of blade while standing slightly aside from kickback path.',
        ],
        answer: 'Remove loose gloves around spinning blades and feed narrow stock using a wooden push stick.',
      },
    ],
    keyPoints: [
      'Always keep blade guards, riving knives, and push sticks active on saws.',
      'NEVER wear loose gloves, rings, or baggy sleeves near spinning blades.',
      'Denail stripped concrete formwork planks immediately and wear puncture-proof boots.',
    ],
    topicSummary: 'Guard-on sawing, push sticks, fine-dust respirators, no spinning-tool gloves, and immediate denailing prevent serious injuries.',
    practiceQuestions: [
      { question: 'What is the purpose of the thin steel riving knife behind a table or circular saw blade?', options: ['Sharpens teeth', 'Keeps the cut kerf open so wood cannot pinch and kick back violently', 'Blows sawdust away', 'Measures depth'], answer: 'Keeps the cut kerf open so wood cannot pinch and kick back violently', explanation: 'Primary defence against dangerous kickback.' },
      { question: 'What tool MUST feed narrow thin timber strips safely past a spinning table-saw blade?', options: ['Bare thumb', 'Notched wooden push stick', 'Baggy cloth glove', 'Steel hammer'], answer: 'Notched wooden push stick', explanation: 'Sacrificial wood keeps hands well away from teeth.' },
      { question: 'Why should loose gloves NOT be worn when operating spinning drills, lathes, or circular saws?', options: ['Too hot', 'Rotating teeth can snag fabric and yank hands violently into the blade', 'Drops sawdust', 'Wears down handle'], answer: 'Rotating teeth can snag fabric and yank hands violently into the blade', explanation: 'Reserve gloves for rough manual timber handling.' },
      { question: 'What immediate site step eliminates nail-puncture injuries after stripping concrete formwork planks?', options: ['Stacking planks upside-down', 'Pulling out or hammering flat EVERY protruding nail immediately', 'Painting nails red', 'Covering with sand'], answer: 'Pulling out or hammering flat EVERY protruding nail immediately', explanation: 'Sharp rusty nails pierce ordinary trainers effortlessly.' },
      { question: 'Why is fine MDF and hardwood (iroko) dust dangerous without a P2/N95 respirator?', options: ['Just smells bad', 'Triggers severe asthma, lung irritation, and long-term nasal harm', 'Makes timber wet', 'Blinds saw blades'], answer: 'Triggers severe asthma, lung irritation, and long-term nasal harm', explanation: 'Microscopic resin/hardwood fibres penetrate deep into lungs.' },
      { question: 'How far beneath the underside of a timber plank should a portable circular saw blade protrude?', options: ['Full 60 mm max depth', 'Only ~3–5 mm (one tooth gullet) below bottom face', '0 mm flush', '30 mm minimum'], answer: 'Only ~3–5 mm (one tooth gullet) below bottom face', explanation: 'Reduces exposed spinning steel and cuts cleaner.' },
    ],
  },
  {
    id: 'sss-carpentry-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'First Term',
    order: 4,
    title: 'Nigerian Timber Species & Uses',
    summary: 'Hardwoods vs softwoods, classic Nigerian timbers (Iroko, Mahogany, Obeche, Mansonia, Afara, Opepe, Teak), engineered boards (plywood, MDF, HDF).',
    readMinutes: 12,
    introduction:
      'Nigeria’s forests supply world-renowned durable hardwoods! Matching termite-resistant **Opepe** or **Iroko** to outdoor roofs/gates while saving soft **Obeche** for drawer interiors prevents warped furniture and wasted Naira.',
    definitions: [
      { term: 'Hardwood (Deciduous)', meaning: 'Broad-leaved flowering trees (Iroko, Mahogany, Teak, Oak)—dense, strong, generally darker, varied grain.' },
      { term: 'Softwood (Coniferous)', meaning: 'Needle-leaved evergreen trees (Pine, Spruce, Cedar)—faster growing, straight grain, lighter for framing/formwork.' },
      { term: 'Heartwood vs. Sapwood', meaning: 'Heartwood = dense dark mature inner core (termite/rot resistant!); Sapwood = pale outer living rings (soft, rots easily!).' },
      { term: 'Plywood (Marine / WBP)', meaning: 'Odd-number cross-grained veneer sheets glued perpendicular for immense flatness and wet resistance.' },
      { term: 'MDF / HDF', meaning: 'Medium/High-Density Fibreboard pressed smoothly from fine wood dust + resin—great painted cabinets, swells in standing water!' },
      { term: 'Particleboard / Chipboard', meaning: 'Low-cost melamine-faced wood chips for flat-pack wardrobes; weak screw grip if wet.' },
    ],
    formulas: [
      { label: 'Core Plywood Layer Rule', expression: 'Odd Number of Cross-Laminated Plies (3, 5, 7, 9) = Balanced Warp-Free Sheet!', notes: 'Alternating grain at 90° cancels swelling stress symmetrically across both outer faces!' },
    ],
    notes: [
      'Always ask timber yards to verify straight mature **heartwood**—avoid pale soggy sapwood strips in structural roof trusses and exterior doors!',
    ],
    sections: [
      {
        heading: 'Iconic Nigerian Timbers at a Glance',
        paragraphs: [
          '**Iroko** (African teak): golden-brown, super tough, termite/weather resistant—top choice for exterior doors, staircases, windows. **Opepe**: dense heavy orange-brown hardwood thriving even in wet bridges and marine docks. **Mahogany (Khaya)**: warm reddish polish ideal for fine dining tables & executive panels. **Obeche / Afara**: pale lightweight easy-to-carve wood perfect for interior mouldings, drawers, and flush-door cores.',
        ],
      },
      {
        heading: 'Choosing Engineered Sheet Materials',
        paragraphs: [
          'Use **Marine / WBP Plywood** for concrete formwork, boat benches, and kitchen sink bases. Use smooth **MDF** for sprayed modern kitchen fronts and POP-style painted trims (never outdoor rain!). Keep edge-banding sealed tight on melamine **HDF/chipboard** wardrobes.',
        ],
      },
    ],
    typesList: [
      { name: 'Iroko & Opepe', description: 'Heavy outdoor structural beams, exterior doors, docks, trusses.' },
      { name: 'Mahogany & Mansonia', description: 'Prestige interior furniture, staircases, decorative joinery.' },
      { name: 'Obeche & White Afara', description: 'Lightweight internal trim, framing, drawer boxes, plywood core.' },
    ],
    characteristics: [
      'Heartwood lasts decades outdoors; pale sapwood invites borers and fungus swiftly.',
      'MDF cuts zero wood grain splinters—excellent under smooth satin spray paint.',
    ],
    advantages: [
      'Cross-grained plywood never splits when nailed near edges like solid planks!',
    ],
    disadvantages: [
      'Standard MDF swells permanently like cardboard when soaked on wet kitchen floors.',
    ],
    table: {
      title: 'Key Nigerian Timbers & Best Trade Applications',
      headers: ['Timber Species', 'Key Quality', 'Best Nigerian Use'],
      rows: [
        ['Iroko', 'Termite & weather resistant', 'Exterior doors, frames, roofs, stairs'],
        ['Opepe', 'Ultra-dense, wet-rot proof', 'Bridges, marine pilings, heavy trusses'],
        ['Mahogany', 'Rich reddish fine grain', 'Executive furniture, wall panelling'],
        ['Obeche / Afara', 'Light, pale, easy working', 'Drawers, coffins, light mouldings'],
        ['Marine Plywood', 'Waterproof cross-laminated', 'Concrete shuttering, wet cabinets'],
      ],
    },
    diagram: {
      title: 'Cross-Section of Tree Trunk & Plywood Cross-Grain',
      ascii:
        '    Tree Trunk:            Plywood (3-Ply Balance):\n' +
        '     (( Bark ))              [── Grain 0° ──]\n' +
        '    ( Sapwood ) (pale)       [│  Grain 90° │] (Cancels warp!)\n' +
        '     [Heartwood] (STRONG!)   [── Grain 0° ──]',
      description: 'Heartwood carries natural decay oils; cross-layered plywood stays flat in all humidity.',
    },
    workedExamples: [
      {
        problem: 'A client needs timber for an external rain-exposed porch staircase in Port Harcourt AND inexpensive smooth shelves inside a dry office. Pick smart materials.',
        steps: [
          'Humid rain-exposed stairs demand decay/termite-proof hardwood: **Iroko** or **Opepe** heartwood.',
          'Dry painted interior shelves look ultra-smooth at lower cost using sealed **MDF** or laminated **plywood**.',
        ],
        answer: 'Iroko/Opepe heartwood for the wet outdoor stair; plywood or painted MDF for dry interior shelves.',
      },
    ],
    keyPoints: [
      'Heartwood is dense, dark, and rot-resistant; pale sapwood decays fast.',
      'Iroko & Opepe shine outdoors; Mahogany shines in fine furniture; Obeche suits light interiors.',
      'Plywood uses odd cross-grained plies to stay flat; keep MDF away from standing water.',
    ],
    topicSummary: 'Matching Nigerian hardwoods, softwoods, and cross-laminated boards to climate and load ensures enduring structures.',
    practiceQuestions: [
      { question: 'Which Nigerian hardwood is renowned for natural resistance to termites and wet outdoor exposure?', options: ['Obeche', 'Iroko (or Opepe)', 'Soft balsa', 'Untreated chipboard'], answer: 'Iroko (or Opepe)', explanation: 'Dense extractives shield heartwood from rot and pests.' },
      { question: 'Which inner portion of a mature tree trunk is stronger, darker, and far more decay-resistant?', options: ['Outer bark', 'Cambium', 'Heartwood', 'Pale sapwood'], answer: 'Heartwood', explanation: 'Sapwood holds sugary sap attracting fungi and borers.' },
      { question: 'Why is plywood ALWAYS built with an odd number of plies (3, 5, 7) laid with alternating 90° grain?', options: ['Looks striped', 'Balances shrinking forces equally so sheets stay flat without warping', 'Saves glue only', 'Easier to burn'], answer: 'Balances shrinking forces equally so sheets stay flat without warping', explanation: 'Cross-lamination boosts split resistance dramatically.' },
      { question: 'Which lightweight pale Nigerian timber works effortlessly for drawers, mouldings, and flush-door cores?', options: ['Opepe', 'Obeche / White Afara', 'Ironwood', 'Teak'], answer: 'Obeche / White Afara', explanation: 'Low density cuts and nails smoothly inside dry interiors.' },
      { question: 'Which engineered board MUST NOT be exposed to standing kitchen sink leaks or rain?', options: ['Marine WBP plywood', 'Standard unsealed MDF', 'Treated iroko', 'Opepe beam'], answer: 'Standard unsealed MDF', explanation: 'Compressed wood fibres swell permanently like wet sponge.' },
      { question: 'Which hardwood is prized for warm reddish-brown polished dining tables and executive panelling?', options: ['Mahogany', 'Bamboo', 'Cardboard', 'Spruce'], answer: 'Mahogany', explanation: 'Takes rich stain and mirror varnish magnificently.' },
    ],
  },
  {
    id: 'sss-carpentry-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'First Term',
    order: 5,
    title: 'Seasoning, Defects & Treatment',
    summary: 'Air vs kiln seasoning, moisture content % (MC), timber defects (cup, bow, twist, crook, knots, shakes), and termite/fungal preservative treatment.',
    readMinutes: 12,
    introduction:
      'Green wet timber straight off a sawmill shrinks unevenly as it dries inside a hot Nigerian house—splitting gleaming cabinet doors wide open! Proper seasoning down to equilibrium moisture content (~10–14%) and termite treatment lock timber stable.',
    definitions: [
      { term: 'Seasoning', meaning: 'Controlled drying of freshly sawn green timber to reduce moisture content evenly without severe cracking or warping.' },
      { term: 'Moisture Content (MC %)', meaning: 'Percentage of water weight inside wood relative to its oven-dry wood mass.' },
      { term: 'Air Seasoning', meaning: 'Stacking planks outdoors under shade with horizontal spacing sticks (**stickers**) allowing gentle breeze drying over months.' },
      { term: 'Kiln Seasoning', meaning: 'Rapid computer-controlled drying inside heated steam-balanced chambers reaching ~8–12% MC within days.' },
      { term: 'Cup / Bow / Twist / Crook', meaning: 'Classic drying warps: Cup = curled across width; Bow = bent lengthwise flat; Twist = propeller spiral; Crook = side curve.' },
      { term: 'Check / Shake / Knot', meaning: 'Checks = shallow end splits; Shakes = deep ring/heart splits; Knots = buried branch scars weakening tension beams.' },
    ],
    formulas: [
      { label: 'Moisture Content Formula', expression: 'MC % = [(Wet Weight − Oven-Dry Weight) ÷ Oven-Dry Weight] × 100%', notes: 'Target MC: Exterior framing ~15–18% | Indoor furniture & doors ~10–14%!' },
    ],
    notes: [
      'NEVER stack wet green planks flat directly on damp soil—ALWAYS raise on concrete bearers with vertical-aligned **stickers** so air passes between every layer!',
    ],
    sections: [
      {
        heading: 'Preventing End-Grain Splits',
        paragraphs: [
          'Water escapes 10× faster out exposed cut end-grain than side faces, causing jagged **end checks**. Seal fresh sawn plank ends with melted wax, thick paint, or emulsion sealer to slow end drying evenly!',
        ],
      },
      {
        heading: 'Termite & Fungal Preservation',
        paragraphs: [
          'Dry rot fungi thrive above ~20% MC. Before fitting hidden Nigerian roof trusses, brush, soak, or pressure-treat (CCA/borate) timber thoroughly with approved wood preservative—paying special extra attention to fresh saw-cut ends!',
        ],
      },
    ],
    typesList: [
      { name: 'Air Seasoning', description: 'Low-cost shaded breeze drying (takes 6–18 months).' },
      { name: 'Kiln Seasoning', description: 'Fast precise low-MC drying ideal for fine export joinery.' },
      { name: 'Pressure Treatment', description: 'Deep chemical forcing protecting outdoor posts & trusses.' },
    ],
    characteristics: [
      'Wood shrinks MOST tangentially (around rings), moderately radially, and almost ZERO lengthwise!',
      'Store dry joinery timber flat indoors away from open rain doors.',
    ],
    advantages: [
      'Well-seasoned timber stays straight, holds glue tightly, takes crisp varnish, and resists rot.',
    ],
    disadvantages: [
      'Building doors from wet un-seasoned planks guarantees gaping shrunk panels after one Harmattan!',
    ],
    table: {
      title: 'Common Timber Warp & Natural Defects',
      headers: ['Defect Name', 'Visual Shape', 'Impact / Action'],
      rows: [
        ['Cupping', 'Curved trough across plank width', 'Plane flat or resaw narrower'],
        ['Bowing', 'Bent arc along flat face', 'Unfit for straight door stiles'],
        ['Twist (Wind)', 'Spiral propeller end-to-end', 'Reject for precision frames'],
        ['Loose Knot', 'Dark falling branch scar', 'Avoid inside beam tension edge!'],
        ['End Check', 'Radial crack at plank end', 'Seal ends & trim back clear'],
      ],
    },
    diagram: {
      title: 'Proper Air-Seasoning Sticker Stack',
      ascii:
        '      [Weighted Roof Shade — keeps rain & hot sun off!]\n' +
        '      ═════════════════════════  Plank Layer 3\n' +
        '        []       []       []     <- Stickers aligned vertically!\n' +
        '      ═════════════════════════  Plank Layer 2\n' +
        '      ▲▲▲ Air Flows Evenly ▲▲▲   (Raised >=300 mm off ground!)',
      description: 'Vertically stacked stickers support weight straight down, preventing sagging bows while airing every face.',
    },
    workedExamples: [
      {
        problem: 'A wood sample weighs 600 g fresh and drops to 500 g after complete oven drying. Calculate its original Moisture Content (MC %).',
        steps: [
          'Water lost = 600 − 500 = 100 g.',
          'MC % = (100 ÷ 500) × 100% = 20%.',
        ],
        answer: '20% moisture content (needs further seasoning before indoor furniture!).',
      },
    ],
    keyPoints: [
      'MC % = [(Wet − Dry) ÷ Dry] × 100%. Indoor joinery targets ~10–14% MC.',
      'Align seasoning stickers vertically on raised shaded stacks to prevent warping.',
      'Seal end-grain against checks and re-treat fresh cut ends with wood preservative.',
    ],
    topicSummary: 'Controlled seasoning, defect rejection, and termite preservation guarantee flat crack-free durable woodwork.',
    practiceQuestions: [
      { question: 'A timber block weighs 960 g wet and 800 g oven-dry. Calculate its original moisture content (MC %).', options: ['16%', '20%', '25%', '80%'], answer: '20%', explanation: '[(960 − 800) ÷ 800] × 100 = 160/800 × 100 = 20%.' },
      { question: 'What is the purpose of placing thin spacer sticks ("stickers") between layers in an air-seasoning stack?', options: ['Add fragrance', 'Allow even airflow between every plank to prevent mould and speed uniform drying', 'Keep boards glued', 'Hide knots'], answer: 'Allow even airflow between every plank to prevent mould and speed uniform drying', explanation: 'Align stickers vertically above ground bearers.' },
      { question: 'Which timber warp defect twists a board spirally like a propeller from end to end?', options: ['Cupping', 'Checking', 'Twist (wind)', 'Knot'], answer: 'Twist (wind)', explanation: 'Very hard to straighten cleanly for door stiles.' },
      { question: 'Why is kiln seasoning generally preferred over outdoor air seasoning for fine indoor furniture?', options: ['Always cheaper', 'Reaches lower precise 8–12% MC rapidly without fungal staining', 'Makes wood wetter', 'Skips preservatives'], answer: 'Reaches lower precise 8–12% MC rapidly without fungal staining', explanation: 'Controlled heat/humidity prevents Harmattan shrinkage cracks.' },
      { question: 'Why should carpenters brush paint/wax onto fresh cut log or plank ends during drying?', options: ['Decoration', 'End-grain loses water much faster causing splitting checks', 'Attract beetles', 'Stop sawing'], answer: 'End-grain loses water much faster causing splitting checks', explanation: 'Slows evaporation to match side faces.' },
      { question: 'Where must large structural knots NEVER sit on a loaded horizontal timber floor beam?', options: ['Near the neutral middle', 'On the bottom tensile edge where bending pulls fibres apart', 'Near top end', 'Anywhere is fine'], answer: 'On the bottom tensile edge where bending pulls fibres apart', explanation: 'Interrupts continuous wood fibres causing sudden snap.' },
    ],
  },
  {
    id: 'sss-carpentry-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'First Term',
    order: 6,
    title: 'Measuring & Setting-Out Tools',
    summary: 'Carpenter’s tape, folding rule, try & combination squares, sliding bevel, marking gauge, chalk line, spirit level, plumb bob, and water level.',
    readMinutes: 11,
    introduction:
      'Every crisp mortise, level staircase, and dead-square roof rafter begins with clean accurate marking. Learning the water-level hose, chalk line, sliding bevel, and marking gauge lets site carpenters work with millimetre confidence even without lasers.',
    definitions: [
      { term: 'Try Square / Combination Square', meaning: 'Checks exact 90° edges and 45° mitres across door stiles, beams, and sheet corners.' },
      { term: 'Sliding Bevel', meaning: 'Adjustable angle-transfer blade copying awkward roof pitch angles identically onto dozens of rafters!' },
      { term: 'Marking Gauge / Mortise Gauge', meaning: 'Spur-tipped fence scribing razor-fine parallel lines for tenon cheeks and cabinet grooves.' },
      { term: 'Chalk Line (Snap Line)', meaning: 'Powder-coated string snapped taut across long 8 m floors or roof sheets to draw instant razor-straight guides.' },
      { term: 'Clear Water Level Hose', meaning: 'Simple transparent water-filled tube transferring exact identical horizontal heights around blind room corners using gravity!' },
      { term: 'Spirit Level & Plumb Bob', meaning: 'Bubble vials and weighted strings verifying true horizontal (level) and true vertical (plumb).' },
    ],
    formulas: [
      { label: 'Classic Site Water-Level Law', expression: 'Water Meniscus Always Finds Exact Equal Height in Both Ends of One Open Tube!', notes: 'Just expel ALL trapped air bubbles from the hose first—works cleanly around walls where laser beams get blocked!' },
    ],
    notes: [
      'Always mark timber with ONE sharp flat carpenter’s pencil (or fine marking knife on joinery!)—thick blunt crayons hide ±2 mm drift!',
    ],
    sections: [
      {
        heading: 'Marking Face Side & Face Edge First',
        paragraphs: [
          'Before cutting ANY joinery frame, plane two adjacent reference faces dead-flat and 90° square, marking them with traditional pencil symbols (**Face Side** loop + **Face Edge** V). Always press try squares and marking gauges strictly against those two master faces!',
        ],
      },
      {
        heading: 'Testing a Spirit Level for Accuracy',
        paragraphs: [
          'Never trust a dropped site spirit level blindly! Hold it on a wall and read the bubble, then flip it 180° end-for-end on the exact same mark—if the bubble shifts away from centre, discard or recalibrate immediately!',
        ],
      },
    ],
    typesList: [
      { name: 'Chalk Line & Steel Tape', description: 'Long rapid roof sheeting, floor joist, and deck layout.' },
      { name: 'Sliding Bevel & Framing Square', description: 'Accurate rafter pitches, birdsmouth notches, stair stringers.' },
      { name: 'Marking Knife & Gauge', description: 'Zero-width crisp chisel shoulders in fine bench joinery.' },
    ],
    characteristics: [
      'Use a sliding hook end on steel tapes—its slight 1 mm wobble compensates automatically for inside vs outside reads!',
      'Store wooden try squares off wet concrete so moisture never bows blades crooked.',
    ],
    advantages: [
      'Clear water-level hoses cost almost nothing yet beat short spirit levels over 20 m spans.',
    ],
    disadvantages: [
      'One trapped air bubble inside a water hose throws room height marks off by centimetres!',
    ],
    table: {
      title: 'Essential Carpentry Setting-Out Tools',
      headers: ['Tool', 'Primary Check / Mark', 'Best Location'],
      rows: [
        ['Try / Combo Square', '90° square & 45° mitre', 'Doors, beams, trims'],
        ['Sliding Bevel', 'Copies ANY odd roof/stair angle', 'Rafters, hip cuts, stairs'],
        ['Chalk Snap Line', 'Long straight straightedge line', 'Floors, plywood cuts, roofs'],
        ['Water Level Hose', 'Transfers height around corners', 'Ceilings, suspended floors'],
      ],
    },
    diagram: {
      title: 'Face Side & Face Edge Reference Symbols',
      ascii:
        '       ┌────────────┐\n' +
        '       │     @      │  <- Face Side (reference #1)\n' +
        '       ├────────────┤\n' +
        '       │     V      │  <- Face Edge (90° to Face Side!)\n' +
        '       └────────────┘  (Hold gauges strictly here!)',
      description: 'Referencing every joint off two master flat faces prevents compounding angle errors.',
    },
    workedExamples: [
      {
        problem: 'A ceiling carpenter suspects his 1.2 m spirit level was bent after falling off a scaffold. How can he test it in 10 seconds on site?',
        steps: [
          'Hold the level flat against a sturdy wall, centre the bubble, and draw a crisp pencil line.',
          'Flip the level **180° end-for-end** directly along the exact same line.',
          'If the bubble still centres identically, it is accurate; if it shifts off-centre, reject it!',
        ],
        answer: 'Run the 180° end-for-end flip test on a single pencil reference line.',
      },
    ],
    keyPoints: [
      'Reference every joint square and gauge off marked Face Side and Face Edge.',
      'Expel ALL air bubbles from transparent water-level hoses before reading heights.',
      'Verify spirit levels regularly using the 180° flip test.',
    ],
    topicSummary: 'Accurate squares, sliding bevels, chalk lines, marking gauges, and bubble-free water levels guarantee true square builds.',
    practiceQuestions: [
      { question: 'Which adjustable tool copies custom roof pitch angles accurately across twenty identical rafters?', options: ['Marking gauge', 'Sliding bevel', 'Chalk line', 'Plumb bob'], answer: 'Sliding bevel', explanation: 'Lockable pivoting blade transfers any non-90° angle identically.' },
      { question: 'What is the tiny intentional 1 mm looseness on the metal hook end of a steel tape measure designed for?', options: ['Cheap factory defect', 'Automatically compensates hook thickness between inside and outside measurements', 'Cuts fingers', 'Locks blade shut'], answer: 'Automatically compensates hook thickness between inside and outside measurements', explanation: 'Never hammer the hook rivet tight!' },
      { question: 'How can a carpenter check whether a dropped spirit level still reads truly horizontal?', options: ['Weigh it', 'Draw a line with bubble centred, then flip level 180° on the exact same line', 'Pour water over it', 'Measure length'], answer: 'Draw a line with bubble centred, then flip level 180° on the exact same line', explanation: 'Any bubble shift proves the vial is bent out of calibration.' },
      { question: 'What MUST be removed from a clear water-level hose so both ends show true equal heights?', options: ['Water', 'Trapped air bubbles', 'Colour dye', 'Cap lid while reading'], answer: 'Trapped air bubbles', explanation: 'Bubbles break continuous fluid pressure balance.' },
      { question: 'Why does a fine joiner register try squares strictly against marked Face Side and Face Edge surfaces?', options: ['Saves pencil lead', 'Prevents hidden slight timber twists ruining tight mortise shoulders', 'Warms wood', 'Easier painting'], answer: 'Prevents hidden slight timber twists ruining tight mortise shoulders', explanation: 'Two true reference faces lock every cut perpendicular.' },
      { question: 'Which tool rapidly marks a crisp 6-metre straight cutting line across a large plywood subfloor?', options: ['Compass', 'Chalk snap line', 'Try square alone', 'Bevel chisel'], answer: 'Chalk snap line', explanation: 'Taut dusted string snaps razor straight over long spans.' },
    ],
  },
  {
    id: 'sss-carpentry-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'First Term',
    order: 7,
    title: 'Sawing, Planing & Chiselling Skills',
    summary: 'Rip vs crosscut handsaws, tenon/back saws, jack & smoothing planes, bevel-edge chisels, cutting to the waste side, and razor honing.',
    readMinutes: 12,
    introduction:
      'Sharp hand tools whisper effortlessly through hardwood leaving mirror-smooth joints requiring zero messy putty! Cutting cleanly on the **waste side** of pencil lines and paring gently with bevelled chisels defines master craftsmanship.',
    definitions: [
      { term: 'Rip Saw vs. Crosscut Saw', meaning: 'Rip cuts WITH the grain (chisel teeth ~4–6 TPI); Crosscut slices ACROSS grain (knife-point teeth ~7–10 TPI).' },
      { term: 'Tenon / Back Saw', meaning: 'Fine-toothed (~12–15 TPI) stiff-backed saw delivering dead-straight tight joinery shoulders.' },
      { term: 'Jack Plane vs. Smoothing Plane', meaning: 'Jack plane (#5) flattens long warped edges; Smoothing plane (#4) shaves glossy tissue-thin finish passes!' },
      { term: 'Cutting on the Waste Side', meaning: 'Keeping the saw kerf strictly OUTSIDE the drawn line so your finished piece never turns out 2 mm too short!' },
      { term: 'Bevel-Edge Chisel', meaning: 'Keen narrow wedge blade (mallet-driven for chopping OR two-hand pushed for fine paring) cutting clean mortises and recesses.' },
      { term: 'Honing / Oilstone', meaning: 'Micro-polishing tool bevels (~25–30° grind + fine hone) so edges slice fibres silently instead of crushing.' },
    ],
    formulas: [
      { label: 'Universal Hand Tool Safety Law', expression: 'Keep BOTH Hands BEHIND the Cutting Edge of Every Chisel & Utility Knife!', notes: 'Clamp work solidly in a vice—never brace small wood with your left palm directly in front of a chisel!' },
    ],
    notes: [
      'Always plane **with the grain** (uphill direction of fibres!)—planing against grain rips ugly chunky tear-out pits across hardwood boards!',
    ],
    sections: [
      {
        heading: 'Starting a Saw Cut Cleanly',
        paragraphs: [
          'Rest thumb knuckle gently against the blade side above teeth, draw **backward lightly** 2–3 times to carve a crisp starter kerf, then switch to smooth full rhythmic strokes without leaning heavy weight downward. Let the sharp teeth slice straight down the waste edge!',
        ],
      },
      {
        heading: 'Chiselling Mortises & Hinge Recesses',
        paragraphs: [
          'Outline hinge recesses sharply with a utility knife first to sever outer surface fibres cleanly. Make light spaced relief cuts straight across, then hold the bevel flat face downward gently paring thin shavings flat—never lever forcefully against fragile lip edges!',
        ],
      },
    ],
    typesList: [
      { name: 'Crosscut / Rip Handsaws', description: 'Rapid framing lumber breakdown on site.' },
      { name: 'Tenon / Coping Saws', description: 'Crisp joinery shoulders & tight scroll curves.' },
      { name: 'Planes (#4 / #5 / Block)', description: 'Trims edges flush, eases sharp door corners cleanly.' },
    ],
    characteristics: [
      'Skew-planing slightly diagonally shears tough interlocked African hardwoods cleaner.',
      'Retract plane irons gently before setting tools flat on steel benches (lay on side!).',
    ],
    advantages: [
      'Razor-sharp hand planes leave silkier pores for varnish than dusty sandpaper alone.',
    ],
    disadvantages: [
      'Using dull chisels forces heavy leaning pressure that slips violently into hands!',
    ],
    table: {
      title: 'Quick Comparison of Common Carpentry Saws',
      headers: ['Saw Type', 'Tooth Style / TPI', 'Best Cut'],
      rows: [
        ['Rip Saw', 'Chisel teeth (~4–6 TPI)', 'Fast cut ALONG (with) wood grain'],
        ['Crosscut Saw', 'Knife-bevel (~7–10 TPI)', 'Clean cut ACROSS wood grain'],
        ['Tenon / Back Saw', 'Fine stiff spine (12–15 TPI)', 'Exact shoulders, mitres, tenons'],
        ['Coping Saw', 'Ultra-thin narrow blade', 'Tight curves & skirting scribed joints'],
      ],
    },
    diagram: {
      title: 'Sawing Correctly on the WASTE Side of the Line',
      ascii:
        '   ┌───────────────────┬───┐\n' +
        '   │  GOOD PIECE       │X  │  <- Keep saw kerf INSIDE waste (X)!\n' +
        '   └───────────────────┴───┘     (Half pencil line stays visible!)',
      description: 'Never saw directly down the centre or good side—blade kerf (~1.5 mm) shrinks parts short.',
    },
    workedExamples: [
      {
        problem: 'A carpenter trims a solid mahogany board lengthwise with a plane and sees rough jagged torn chunks lifting up. What simple fix cures it instantly?',
        steps: [
          'The plane iron is slicing *against* climbing wood fibres (catching like petting a cat backwards!).',
          'Flip the board **end-for-end** so the plane glides downhill *with* the grain, and tighten the blade depth slightly finer.',
        ],
        answer: 'Reverse planing direction (turn board end-for-end) to cut downhill WITH the grain at a shallower cut.',
      },
    ],
    keyPoints: [
      'Cut strictly on the WASTE side of lines; start handsaws with 2–3 gentle pull strokes.',
      'Keep BOTH hands behind every chisel edge; clamp timber tightly.',
      'Plane downhill WITH the grain and lay resting hand planes sideways (or on a wood strip).',
    ],
    topicSummary: 'Grain awareness, waste-side sawing, sharp bevel honing, and two-hands-behind chiselling turn wood into crisp joinery.',
    practiceQuestions: [
      { question: 'Which handsaw tooth style cuts FASTEST parallel (along) the length of wood grain?', options: ['Coping saw', 'Rip saw (~4–6 TPI chisel teeth)', 'Hacksaw 32 TPI', 'Fret saw'], answer: 'Rip saw (~4–6 TPI chisel teeth)', explanation: 'Chisel edges scoop long fibres cleanly like tiny planes.' },
      { question: 'Why must carpenters always cut on the WASTE side of a measured pencil mark?', options: ['Easier grip', 'So the blade kerf (~1–2 mm) does not shorten the finished good piece', 'Saves ink', 'Better smell'], answer: 'So the blade kerf (~1–2 mm) does not shorten the finished good piece', explanation: 'Leaves exact final dimension intact.' },
      { question: 'What is the #1 personal safety rule when paring wood with a sharp bevel-edge chisel?', options: ['Hold wood directly in front of blade', 'Keep BOTH hands strictly behind the cutting edge at all times', 'Chisel toward your chest', 'Use dull edges only'], answer: 'Keep BOTH hands strictly behind the cutting edge at all times', explanation: 'Prevents severe severed tendons if the blade slips suddenly.' },
      { question: 'If a hand plane tears rough jagged chunks out of hardwood, what quick fix usually solves it immediately?', options: ['Hammer blade deeper', 'Flip the board end-for-end to plane downhill WITH the grain', 'Wet with petrol', 'Sand backwards'], answer: 'Flip the board end-for-end to plane downhill WITH the grain', explanation: 'Prevents catching lifting fibre tips.' },
      { question: 'Which stiff-backed fine saw creates crisp precise cheeks and shoulders for mortise-and-tenon joints?', options: ['Rip handsaw', 'Tenon / back saw', 'Chain saw', 'Bow saw'], answer: 'Tenon / back saw', explanation: 'Metal spine stops blade flexing crooked mid-cut.' },
      { question: 'Why do joiners set a sharp hand plane resting slightly on its side on a concrete/steel bench?', options: ['Saves oil', 'Protects the protruding razor blade edge from chipping on hard grit', 'Cools iron', 'Required by WAEC'], answer: 'Protects the protruding razor blade edge from chipping on hard grit', explanation: 'Preserves keen cutting edge longer.' },
    ],
  },
  {
    id: 'sss-carpentry-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-carpentry',
    term: 'First Term',
    order: 8,
    title: 'Fasteners: Nails, Screws, Bolts & Plates',
    summary: 'Wire/concrete/roofing nails, wood screws & pilot holes, carriage/hex bolts, washers, hurricane straps, gang-nail plates, and avoiding splits.',
    readMinutes: 12,
    introduction:
      'Strong timber roofs and heirloom furniture fail right at their **connectors** when builders use weak tiny nails, forget washers on bolted trusses, or drive fat screws into dry hardwood without pilot holes!',
    definitions: [
      { term: 'Common Wire Nail', meaning: 'General framing steel nail held mainly by friction (skew/dovetail nailing boosts pull-out grip).' },
      { term: 'Concrete (Masonry) Nail', meaning: 'Fluted ultra-hard steel nail resisting bending when fixing door frames/battens into block walls.' },
      { term: 'Pilot & Clearance Hole', meaning: 'Drilling a narrow shaft guide in hardwood BEFORE driving screws so wood never splits wide open!' },
      { term: 'Coach / Carriage Bolt', meaning: 'Rounded domed-head bolt with square neck under head locking tight against timber while tightening nut & wide washer!' },
      { term: 'Washer (Flat)', meaning: 'Wide metal disc placed under bolt heads/nuts stopping steel from crushing soft timber fibres inward.' },
      { term: 'Hurricane Strap / Joist Hanger', meaning: 'Galvanized steel connector brackets resisting fierce wind uplift and heavy floor shear!' },
    ],
    formulas: [
      { label: 'Rule of Nail Length Selection', expression: 'Nail Length ≈ 2.5× to 3× Thickness of the Top Board Being Fixed!', notes: 'Example: Nailing a 25 mm (1") fascia plank needs ~65–75 mm (2.5"–3") nails for deep grip!' },
    ],
    notes: [
      'Always wear safety glasses when hammering hardened **concrete nails**—brittle shafts can shatter sharp steel shards sideways if hit crooked!',
    ],
    sections: [
      {
        heading: 'Nails vs. Screws vs. Bolts',
        paragraphs: [
          'Nails handle **shear** (sideways load) flexibly and drive swiftly for roofs and concrete shuttering. Wood screws offer superior **pull-out withdrawal** grip and clean disassembly for cabinets, hinges, and beds. Bolts with wide washers anchor heavy structural king-post trusses, tank decks, and bridges.',
        ],
      },
      {
        heading: 'Preventing Timber End Splitting',
        paragraphs: [
          'Never line nails up straight along one single grain fibre! Stagger nails diagonally slightly, blunt sharp tips gently with one light hammer tap on hardwood ends, and always drill pilot holes for screws in dense Nigerian Iroko/Mahogany.',
        ],
      },
    ],
    typesList: [
      { name: 'Roofing Nails (Rubber Washer)', description: 'Twisted shank gripping purlins tightly; seals sheet crests.' },
      { name: 'Countersunk Wood Screws', description: 'Crisp flush hinges, cabinet frames, removable trims.' },
      { name: 'Galvanized Truss Plates / Straps', description: 'Tie beams, rafters, wall plates, and floor joists securely.' },
    ],
    characteristics: [
      'Exterior coastal fasteners should be **galvanized or stainless** to avoid black rust streaks bleeding down iroko!',
      'Dovetail (angled) nailing resists pull-out better than straight vertical driving.',
    ],
    advantages: [
      'Wide steel washers prevent bolted truss joints from loosening as wood dries and settles.',
    ],
    disadvantages: [
      'Driving dry screws directly into dense hardwood snaps brass/steel screw heads flush inside timber!',
    ],
    table: {
      title: 'Timber Fastener Selection Matrix',
      headers: ['Fastener', 'Main Strength', 'Best Carpentry Use'],
      rows: [
        ['Wire Nail (3"–4")', 'Shear & fast speed', 'Roof trusses, concrete formwork'],
        ['Twisted Roofing Nail', 'Uplift grip + waterproof seal', 'Corrugated aluminium crests'],
        ['Wood Screw (countersunk)', 'Strong pull-out & removable', 'Hinges, locks, kitchen cabinets'],
        ['Hex / Carriage Bolt + Washer', 'Heavy structural tension/shear', 'Main roof trusses, outdoor decks'],
        ['Hurricane Strap / Plate', 'Wind uplift lock', 'Wall plate ↔ ring beam anchor'],
      ],
    },
    diagram: {
      title: 'Clearance vs. Pilot Hole for Tight Wood Screw Joint',
      ascii:
        '   ┌───────[Clearance Hole]────────┐  <- Top board slips freely!\n' +
        '   ───────────[Pilot Hole]──────────  <- Bottom grips screw threads tight!\n' +
        '             (Tight clamping! No split!)',
      description: 'Drilling clearance in the top board lets the screw pull both pieces tightly flush with zero gap.',
    },
    workedExamples: [
      {
        problem: 'A carpenter must nail 25 mm thick timber fascia boards solidly onto rafter ends. Recommend ideal nail length.',
        steps: [
          'Rule of thumb: 2.5× to 3× top board thickness.',
          '25 mm × 2.5 = 62.5 mm; 25 mm × 3 = 75 mm.',
          'Choose ~65–75 mm (2.5"–3") galvanized wire nails (staggered to avoid splitting!).',
        ],
        answer: '65 mm to 75 mm (2.5"–3") galvanized nails.',
      },
    ],
    keyPoints: [
      'Nail length ≈ 2.5×–3× top board thickness; stagger nails off the same grain line.',
      'Always drill pilot holes before driving screws into hard Nigerian iroko/mahogany.',
      'Fit wide flat washers under every bolt head/nut and use galvanized steel outdoors.',
    ],
    topicSummary: 'Choosing proper nails, screws, bolts, washers, and galvanized wind straps prevents splits, rust streaks, and roof failures.',
    practiceQuestions: [
      { question: 'What nail length is generally recommended to secure a 25 mm thick wooden board solidly into framing?', options: ['25 mm', '35 mm', '65–75 mm (2.5×–3× thickness)', '150 mm'], answer: '65–75 mm (2.5×–3× thickness)', explanation: 'Ensures deep holding grip inside receiving timber.' },
      { question: 'Why MUST wide flat steel washers sit underneath nuts and bolt heads on timber trusses?', options: ['Decoration', 'Spreads crushing pressure so bolts do not sink into soft wood fibres', 'Prevents magnetism', 'Makes bolt longer'], answer: 'Spreads crushing pressure so bolts do not sink into soft wood fibres', explanation: 'Keeps structural bolted joints permanently tight.' },
      { question: 'Why do carpenters drill a small pilot hole before screwing into dense Nigerian iroko or mahogany?', options: ['Uses extra glue', 'Prevents splitting the board and snapping screw heads cleanly off', 'Makes screw loose', 'Removes colour'], answer: 'Prevents splitting the board and snapping screw heads cleanly off', explanation: 'Relieves wedging pressure inside dense fibres.' },
      { question: 'Which galvanized metal bracket anchors timber roof wall plates directly into ring beams against storms?', options: ['Panel pin', 'Hurricane strap', 'Hinge pin', 'Dowels'], answer: 'Hurricane strap', explanation: 'Resists upward storm wind suction dramatically.' },
      { question: 'Why should carpenters always wear safety glasses while hammering hardened fluted concrete nails?', options: ['Dusty wood', 'Brittle hardened steel can shatter sharp flying chips if struck crooked', 'Too bright', 'Heavy hammer'], answer: 'Brittle hardened steel can shatter sharp flying chips if struck crooked', explanation: 'Prevents severe permanent eye injuries.' },
      { question: 'How does staggering two nails diagonally instead of inline along a board end protect the wood?', options: ['Stronger colour', 'Avoids splitting the plank along a single continuous weak grain line', 'Faster paint', 'Saves nails'], answer: 'Avoids splitting the plank along a single continuous weak grain line', explanation: 'Spreads wedge forces across separate fibres.' },
    ],
  },
];
