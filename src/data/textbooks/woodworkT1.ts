import type {ExtraSubjectTopic} from '../../types';

export const WOODWORK_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-woodwork-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'First Term',
    order: 1,
    title: 'Timber Growth, Conversion & Seasoning Overview',
    summary: 'How living trees form usable timber, felling principles, sawmilling conversion methods, and reducing moisture content before workshop use.',
    readMinutes: 14,
    introduction:
      'Every wooden table, roof truss, door frame, or classroom desk starts life as a living forest tree. To transform a wet log into stable, durable engineering timber, woodworkers must understand how trees grow, how logs are sawn into boards (conversion), and how excess sap is dried out (seasoning) to stop warping and decay.',
    definitions: [
      { term: 'Timber', meaning: 'Wood from felled trees that has been sawn, seasoned, and prepared for building or furniture making.' },
      { term: 'Conversion', meaning: 'The sawmilling process of cutting a round tree log into flat planks, boards, and scantlings.' },
      { term: 'Seasoning', meaning: 'The controlled removal of excess moisture from freshly sawn timber until it matches the surrounding air.' },
      { term: 'Heartwood', meaning: 'The dense, darker, non-living inner core of a tree trunk that provides strength and natural decay resistance.' },
      { term: 'Sapwood', meaning: 'The lighter, softer outer wood layer that conducts water and dissolved minerals from roots to leaves.' },
      { term: 'Moisture Content (MC)', meaning: 'The weight of water inside timber expressed as a percentage of its oven-dry weight.' },
    ],
    formulas: [
      { label: 'Moisture Content Formula', expression: 'MC (%) = [(Wet Weight − Dry Weight) / Dry Weight] × 100', notes: 'Furniture timber typically requires 10–14% MC for indoor stability.' },
    ],
    notes: [
      'Quarter-sawn boards shrink less across their width and resist cupping better than plain-sawn boards.',
      'Nigerian tropical forests supply valuable hardwoods including Iroko, Mahogany, Obeche, Mansonia, and Teak.',
    ],
    sections: [
      {
        heading: 'From Forest Log to Workshop Board',
        paragraphs: [
          'A tree trunk grows outward each season as the cambium layer deposits new xylem cells. Because freshly felled timber is saturated with sap and free water, using green wood directly in furniture guarantees shrinkage cracks, stuck drawers, and twisted tabletops.',
          'Conversion takes place at a sawmill using bandsaws or circular head-rigs. The two main cutting patterns are through-and-through (plain/slash) sawing for high yield and quarter (radial) sawing for high stability and decorative figure.',
        ],
      },
      {
        heading: 'Why Seasoning Comes Before Joinery',
        paragraphs: [
          'As wood dries below its fibre saturation point (~28% MC), cell walls shrink—most noticeably along the growth rings (tangential direction). Proper air or kiln seasoning brings moisture down to equilibrium with indoor air so mortise-and-tenon joints stay tight for decades.',
        ],
      },
    ],
    typesList: [
      { name: 'Through-and-Through Sawing', description: 'Parallel straight cuts through the log producing wide planks with minimal waste.' },
      { name: 'Quarter Sawing', description: 'Cuts made roughly perpendicular to growth rings for maximum dimensional stability.' },
      { name: 'Tangential Sawing', description: 'Boards cut tangent to annual rings to showcase bold flame-like grain figures.' },
    ],
    characteristics: [
      'Anisotropic material: strength and shrinkage differ along, radially, and tangentially to grain.',
      'Naturally renewable when sourced from sustainably managed plantations.',
      'Good strength-to-weight ratio and excellent thermal insulation properties.',
    ],
    advantages: [
      'Easy to cut, shape, glue, and fasten with basic hand or power tools.',
      'Aesthetic warmth and natural grain appeal unmatched by synthetic plastics.',
      'Environmentally low embodied carbon when replanted responsibly.',
    ],
    disadvantages: [
      'Absorbs and loses moisture seasonally, causing swelling or shrinkage if unsealed.',
      'Combustible and vulnerable to fungal rot or termite attack when damp.',
    ],
    table: {
      title: 'Comparison of Timber Conversion Methods',
      headers: ['Method', 'Grain Orientation', 'Waste Level', 'Stability & Best Use'],
      rows: [
        ['Through-and-Through', 'Mostly tangential on outer boards', 'Low (high yield)', 'Moderate; general carpentry & wide planks'],
        ['Quarter Sawing', 'Radial (rings at 60°–90°)', 'Higher (extra turning)', 'High; flooring, musical instruments, fine cabinets'],
        ['Boxed-Heart Sawing', 'Cuts around weak pith core', 'Moderate', 'Good; structural beams and heavy posts'],
      ],
    },
    diagram: {
      title: 'Cross-Section of a Tree Trunk',
      ascii:
        '        ╭─────── Outer Bark (Protection) ───────╮\n' +
        '       ╱  ╭───── Cambium (Growth Layer) ─────╮  ╲\n' +
        '      │  ╱  ╭─── Sapwood (Conducts Sap) ──╮  ╲  │\n' +
        '      │ │  ╱  ╭─ Heartwood (Strong Core) ─╮  ╲ │ │\n' +
        '      │ │ │   │          ● Pith           │   │ │ │\n' +
        '      │ │  ╲  ╰───────────────────────────╯  ╱ │ │\n' +
        '       ╲  ╰─────────────────────────────────╯  ╱\n' +
        '        ╰─────────────────────────────────────╯',
      description: 'Concentric growth layers moving inward from protective bark to central pith.',
    },
    workedExamples: [
      {
        problem: 'A sample block of Iroko weighs 620 g when freshly sawn and 500 g after oven drying. Calculate its moisture content.',
        steps: [
          'Formula: MC (%) = [(Wet Weight − Dry Weight) / Dry Weight] × 100.',
          'Water weight = 620 g − 500 g = 120 g.',
          'MC (%) = (120 / 500) × 100 = 24%.',
        ],
        answer: '24% moisture content (still needs further seasoning for indoor furniture).',
      },
    ],
    keyPoints: [
      'Timber conversion turns round logs into flat planks and beams.',
      'Seasoning lowers moisture content to match service conditions and prevents warping.',
      'Heartwood is denser, darker, and more decay-resistant than sapwood.',
      'Quarter-sawn boards exhibit the highest dimensional stability.',
    ],
    topicSummary: 'Tree structure, sawmilling conversion patterns, and moisture-content seasoning prepare raw logs for reliable woodworking.',
    practiceQuestions: [
      { question: 'What is timber conversion?', options: ['Painting finished chairs', 'Sawing round logs into planks and boards', 'Gluing plywood sheets', 'Applying wood preservative'], answer: 'Sawing round logs into planks and boards', explanation: 'Conversion is the primary sawmilling step.' },
      { question: 'Which inner region of a tree trunk provides maximum strength and decay resistance?', options: ['Outer bark', 'Cambium', 'Heartwood', 'Bast'], answer: 'Heartwood', explanation: 'Heartwood cells are solidified with resins and tannins.' },
      { question: 'A board weighs 575 g wet and 500 g dry. What is its moisture content?', options: ['12%', '15%', '20%', '25%'], answer: '15%', explanation: '(75 / 500) × 100 = 15%.' },
      { question: 'Which conversion method yields the most dimensionally stable boards?', options: ['Quarter sawing', 'Through-and-through sawing', 'Slabbing', 'Chipping'], answer: 'Quarter sawing', explanation: 'Radial cuts shrink evenly across thickness and width.' },
      { question: 'What is the thin active layer responsible for producing new wood growth?', options: ['Pith', 'Heartwood', 'Cambium', 'Outer bark'], answer: 'Cambium', explanation: 'The cambium divides each season to add wood and bark.' },
      { question: 'Why is green unseasoned timber unsuitable for fine cabinet joints?', options: ['It is too light', 'It shrinks and warps as it dries', 'It cannot be sawn', 'It resists glue permanently'], answer: 'It shrinks and warps as it dries', explanation: 'Moisture loss causes joints to loosen and panels to crack.' },
    ],
  },
  {
    id: 'sss-woodwork-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'First Term',
    order: 2,
    title: 'Timber Growth, Felling & Structure',
    summary: 'Anatomy of exogenous trees, growth rings, medullary rays, best felling seasons, and log handling.',
    readMinutes: 12,
    introduction:
      'Understanding the cellular structure of a tree explains why timber splits easily along the grain yet resists breaking across it. Knowing when and how trees are felled also safeguards log quality before sawmilling.',
    definitions: [
      { term: 'Exogenous Tree', meaning: 'A tree that grows outward in concentric rings each year, supplying commercial timber.' },
      { term: 'Endogenous Tree', meaning: 'A tree growing inward (e.g., palm and bamboo) lacking true annual rings.' },
      { term: 'Annual Ring', meaning: 'One distinct concentric ring formed by fast early-season growth and dense late-season growth.' },
      { term: 'Medullary Rays', meaning: 'Horizontal food-transport ribbons running radially from pith toward bark, creating decorative silver grain.' },
      { term: 'Felling', meaning: 'The controlled cutting down of mature forest trees for timber production.' },
      { term: 'Bast (Phloem)', meaning: 'The inner bark layer carrying manufactured food sugars from leaves down to the roots.' },
    ],
    notes: [
      'Tropical trees often show less sharp annual rings than temperate pines because growing seasons last longer.',
      'End-grain of freshly felled logs should be coated with wax or paint to prevent rapid end-splitting.',
    ],
    sections: [
      {
        heading: 'Parts of a Tree Trunk & Grain Structure',
        paragraphs: [
          'From outside in, a timber log consists of outer bark, bast (inner bark), cambium, sapwood, heartwood, and pith. Medullary rays radiate like bicycle spokes, binding growth rings together and reflecting light nicely on quarter-sawn oak or mahogany.',
        ],
      },
      {
        heading: 'Felling Principles & Log Protection',
        paragraphs: [
          'Trees should be felled at full maturity when growth slows and sap activity is lowest (often dry season in Nigeria) to minimize fungal staining. Directional wedge notching ensures the tree falls safely without shattering adjacent saplings or splitting the trunk.',
        ],
      },
    ],
    typesList: [
      { name: 'Exogenous (Broadleaf & Conifer)', description: 'Produces true solid lumber for furniture and structures.' },
      { name: 'Endogenous (Palm & Bamboo)', description: 'Fibrous stems useful for poles, thatch, and woven mats rather than sawn planks.' },
    ],
    characteristics: [
      'High tensile strength along longitudinal cellulose fibres.',
      'Rapid water loss from exposed end-grain compared to side faces.',
    ],
    advantages: [
      'Correct felling season reduces insect attack and fungal blue-stain.',
      'Sustainable selective felling preserves forest regeneration.',
    ],
    disadvantages: [
      'Improper felling angles cause severe heart shakes and broken logs.',
      'Unsealed log ends dry too quickly and split deeply.',
    ],
    table: {
      title: 'Functions of Major Tree Trunk Layers',
      headers: ['Layer', 'Position', 'Primary Biological Function'],
      rows: [
        ['Outer Bark', 'Outermost skin', 'Shields trunk against fire, pests, and bumps'],
        ['Bast (Phloem)', 'Just inside outer bark', 'Transports sugars from leaves to roots'],
        ['Cambium', 'Microscopic ring', 'Produces new sapwood and bark cells'],
        ['Sapwood', 'Outer active wood', 'Carries water and minerals upward'],
        ['Heartwood', 'Inner mature core', 'Provides rigid mechanical support'],
      ],
    },
    diagram: {
      title: 'Directional Felling Notch & Back Cut',
      ascii:
        '      Direction of Fall ──►\n' +
        '              │  │\n' +
        '   Back Cut ──┼──╲    ◄── Wedge Notch (Face Cut)\n' +
        '              │   ╲\n' +
        '          [Hinge Wood]',
      description: 'An angled face notch and horizontal back cut leave a thin hinge guiding the trunk safely to the ground.',
    },
    workedExamples: [
      {
        problem: 'A cross-section of a felled plantation teak log shows 24 distinct annual growth rings. Estimate its age at felling.',
        steps: [
          'In exogenous trees with distinct seasonal growth, each complete ring equals 1 year.',
          'Counted rings = 24.',
        ],
        answer: 'Approximately 24 years old.',
      },
    ],
    keyPoints: [
      'Commercial timber comes from exogenous trees that grow outward.',
      'Always fell trees at maturity during lower-sap periods and seal exposed log ends.',
      'Directional wedge notches control fall path and protect log integrity.',
    ],
    topicSummary: 'Structural anatomy of timber trees and safe directional felling prepare logs for minimal defects.',
    practiceQuestions: [
      { question: 'Which layer carries manufactured food downward from leaves?', options: ['Heartwood', 'Bast (phloem)', 'Pith', 'Medullary ray'], answer: 'Bast (phloem)', explanation: 'Phloem distributes sugars produced by photosynthesis.' },
      { question: 'Palm and bamboo belong to which tree classification?', options: ['Exogenous', 'Endogenous', 'Conifers', 'Deciduous hardwoods'], answer: 'Endogenous', explanation: 'They grow inward without concentric timber rings.' },
      { question: 'Why are freshly felled log ends sealed with paint or wax?', options: ['For decoration', 'To slow rapid end-grain drying and prevent splits', 'To speed up fungal decay', 'To make saws dull'], answer: 'To slow rapid end-grain drying and prevent splits', explanation: 'End-grain loses moisture far faster than side faces.' },
      { question: 'What is the purpose of the thin strip of uncut hinge wood during felling?', options: ['To trap termites', 'To steer the falling tree cleanly along the intended path', 'To increase moisture', 'To dull the chainsaw'], answer: 'To steer the falling tree cleanly along the intended path', explanation: 'The hinge prevents twisting and uncontrolled kickback.' },
      { question: 'Medullary rays run in which direction inside a log?', options: ['Vertically upward', 'Radially from pith toward bark', 'Spirally around bark', 'Diagonally downward'], answer: 'Radially from pith toward bark', explanation: 'They transport nutrients horizontally across growth rings.' },
      { question: 'A tree with 18 clear annual rings is roughly how old?', options: ['9 years', '18 years', '36 years', '6 years'], answer: '18 years', explanation: 'Each annual ring represents one growing year.' },
    ],
  },
  {
    id: 'sss-woodwork-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'First Term',
    order: 3,
    title: 'Hardwoods vs Softwoods in Nigeria',
    summary: 'Botanical classification, cell structure, density differences, and common Nigerian timber species with workshop uses.',
    readMinutes: 13,
    introduction:
      'In woodwork, "hardwood" and "softwood" describe botanical seed structure rather than literal hardness alone. Knowing Nigerian species like Iroko, Mahogany, Obeche, Mansonia, and Pine helps you select the right wood for structural roofs, carved doors, or lightweight mouldings.',
    definitions: [
      { term: 'Hardwood', meaning: 'Timber from broad-leaved angiosperm trees (mostly deciduous or tropical evergreens) with vessel pores.' },
      { term: 'Softwood', meaning: 'Timber from needle-leaved cone-bearing gymnosperm trees (conifers) without open pores.' },
      { term: 'Density', meaning: 'Mass per unit volume of seasoned timber (kg/m³), influencing strength and weight.' },
      { term: 'Durable Timber', meaning: 'Wood naturally resistant to termite and fungal attack (e.g., Iroko, Opepe, Teak).' },
      { term: 'Grain', meaning: 'The longitudinal alignment and direction of wood fibres relative to the board edge.' },
      { term: 'Workability', meaning: 'How easily a timber can be sawn, planed, chiselled, and sanded without tearing out.' },
    ],
    notes: [
      'Obeche is botanically a hardwood yet lighter and softer than many softwood pines.',
      'Iroko is widely nicknamed "African Teak" because of its outdoor weather resistance.',
    ],
    sections: [
      {
        heading: 'Botanical & Cellular Differences',
        paragraphs: [
          'Hardwoods contain wide open vessels (pores) that show up as tiny pits or streaks on planed surfaces, giving distinct grain patterns. Softwoods are built mainly of long narrow tracheid cells, making them generally straight-grained, lighter, and easy to nail.',
        ],
      },
      {
        heading: 'Key Nigerian Timber Species',
        paragraphs: [
          'Iroko and Opepe excel in heavy exterior doors, bridges, and marine pilings. Mahogany and Mansonia are prized for fine cabinetmaking, wardrobes, and panelling. Obeche and Afara serve for light joinery, drawing boards, and plywood cores.',
        ],
      },
    ],
    typesList: [
      { name: 'Iroko (Milicia excelsa)', description: 'Golden-brown, very durable hardwood for doors, windows, and outdoor benches.' },
      { name: 'African Mahogany (Khaya ivorensis)', description: 'Reddish-brown decorative hardwood for fine furniture and panelling.' },
      { name: 'Obeche (Triplochiton scleroxylon)', description: 'Creamy, soft, lightweight hardwood ideal for mouldings and plywood.' },
      { name: 'Pine / Spruce (Imported Softwood)', description: 'Straight-grained conifer timber for roof framing, crates, and light carpentry.' },
    ],
    characteristics: [
      'Hardwoods grow more slowly and usually feature tighter, richer grain figures.',
      'Softwoods grow quickly in straight plantations, keeping construction prices lower.',
    ],
    advantages: [
      'Hardwoods deliver superior wear resistance, carving crispness, and lifespan.',
      'Softwoods offer lightweight, affordable framing and easy nailing.',
    ],
    disadvantages: [
      'Dense hardwoods blunt blades faster and require pre-drilling before screwing.',
      'Untreated softwoods decay quickly in damp tropical soil.',
    ],
    table: {
      title: 'Hardwoods vs. Softwoods Comparison',
      headers: ['Feature', 'Hardwood (Angiosperm)', 'Softwood (Gymnosperm)'],
      rows: [
        ['Leaves', 'Broad flat leaves', 'Needle-like leaves'],
        ['Seeds', 'Enclosed inside fruits/pods', 'Exposed inside cones'],
        ['Cell Pores', 'Present (visible vessel pores)', 'Absent (non-porous tracheids)'],
        ['Nigerian Examples', 'Iroko, Mahogany, Mansonia, Obeche', 'Imported Pine, Cedar, Spruce'],
      ],
    },
    diagram: {
      title: 'Microscopic End-Grain Pore Pattern',
      ascii:
        '  Hardwood (Porous):       Softwood (Non-Porous):\n' +
        '  ┌──────────────────┐     ┌──────────────────┐\n' +
        '  │ ○  •  ○  •  ○  • │     │ ││││││││││││││││ │\n' +
        '  │ •  ○  •  ○  •  ○ │     │ ││││││││││││││││ │\n' +
        '  └──────────────────┘     └──────────────────┘',
      description: 'Hardwoods show open vessel pores in cross-section, whereas softwoods display uniform narrow cells.',
    },
    workedExamples: [
      {
        problem: 'Calculate the weight of an Iroko beam measuring 3 m × 0.15 m × 0.10 m if seasoned Iroko density is 660 kg/m³.',
        steps: [
          'Volume = 3 × 0.15 × 0.10 = 0.045 m³.',
          'Mass = Density × Volume = 660 × 0.045 = 29.7 kg.',
        ],
        answer: '29.7 kg.',
      },
    ],
    keyPoints: [
      'Hardwood/softwood refers to botanical tree class, not strictly hardness.',
      'Iroko, Teak, and Opepe provide high natural resistance to decay and termites.',
      'Pre-drill screw holes in dense hardwoods to prevent splitting.',
    ],
    topicSummary: 'Comparing botanical structure and Nigerian species guides smart, economical timber selection.',
    practiceQuestions: [
      { question: 'Botanically, hardwoods come from trees with:', options: ['Needle leaves and cones', 'Broad leaves and enclosed seeds', 'Hollow stems', 'No roots'], answer: 'Broad leaves and enclosed seeds', explanation: 'Hardwoods are angiosperms.' },
      { question: 'Which Nigerian hardwood is renowned for exterior durability and called African Teak?', options: ['Obeche', 'Iroko', 'Balsa', 'Pine'], answer: 'Iroko', explanation: 'Iroko naturally resists weather and decay.' },
      { question: 'Why is Obeche notable among hardwoods?', options: ['It sinks in water', 'It is unusually soft and lightweight', 'It is toxic to cut', 'It only grows in snow'], answer: 'It is unusually soft and lightweight', explanation: 'Obeche illustrates that botanical hardwood does not always mean heavy.' },
      { question: 'Which timber cell feature distinguishes hardwoods under a magnifying glass?', options: ['Absence of growth rings', 'Open vessel pores', 'Plastic strands', 'Metallic crystals'], answer: 'Open vessel pores', explanation: 'Hardwoods are porous woods.' },
      { question: 'What is the mass of 0.05 m³ of Mahogany at density 540 kg/m³?', options: ['18 kg', '27 kg', '54 kg', '10.8 kg'], answer: '27 kg', explanation: '540 × 0.05 = 27 kg.' },
      { question: 'Which timber choice is best for heavy-duty exterior window frames?', options: ['Untreated Obeche', 'Seasoned Iroko', 'Soft cardboard', 'Balsa wood'], answer: 'Seasoned Iroko', explanation: 'Iroko handles rain and sun without rapid rot.' },
    ],
  },
  {
    id: 'sss-woodwork-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'First Term',
    order: 4,
    title: 'Timber Seasoning (Air vs Kiln)',
    summary: 'Natural air drying stacks, sticker spacing, forced-air kilns, equilibrium moisture content, and avoiding drying stresses.',
    readMinutes: 12,
    introduction:
      'Seasoning is the patient bridge between sawmill and workbench. Whether timber is stacked outdoors under a roof (air seasoning) or dried in a heated chamber (kiln seasoning), controlling temperature, humidity, and airflow prevents checking and case-hardening.',
    definitions: [
      { term: 'Air Seasoning', meaning: 'Drying stacked timber naturally outdoors under a ventilated shade roof.' },
      { term: 'Kiln Seasoning', meaning: 'Rapidly drying timber inside a closed chamber with controlled heat, steam humidity, and fans.' },
      { term: 'Stickers', meaning: 'Dry uniform narrow wood strips placed between stacked boards to allow even airflow.' },
      { term: 'Equilibrium Moisture Content (EMC)', meaning: 'The moisture level at which timber neither gains nor loses water to surrounding air.' },
      { term: 'Case-Hardening', meaning: 'A drying defect where the outer shell dries and sets while the inner core stays wet and stressed.' },
      { term: 'End-Check', meaning: 'Small splits at the end of a board caused by overly rapid moisture evaporation.' },
    ],
    notes: [
      'Air seasoning in Nigeria typically dries 25 mm boards to ~15–18% MC in 6–12 months.',
      'Stack stickers must align vertically directly above concrete plinths to prevent board sagging.',
    ],
    sections: [
      {
        heading: 'Setting Up an Air-Seasoning Stack',
        paragraphs: [
          'Foundation piers raise the bottom layer at least 300 mm above weed-free ground to block rising damp and termites. A sloped waterproof roof shades the pile from direct sun and rain while leaving sides open for breezes.',
        ],
      },
      {
        heading: 'Kiln Seasoning Schedules',
        paragraphs: [
          'Modern kilns circulate warm moist air over timber stacks using fans. Early stages keep humidity high so board interiors dry alongside surfaces. Steam conditioning at the end relieves internal stresses.',
        ],
      },
    ],
    typesList: [
      { name: 'Air Seasoning', description: 'Low-cost natural drying suitable for construction lumber.' },
      { name: 'Progressive / Compartment Kiln', description: 'Precision indoor drying down to 8–12% MC for furniture and export.' },
      { name: 'Solar Kiln', description: 'Affordable hybrid greenhouse kiln powered by tropical sunshine.' },
    ],
    characteristics: [
      'Eliminates fungal staining risk once moisture drops below 20%.',
      'Increases timber strength, stiffness, and screw-holding power.',
    ],
    advantages: [
      'Kiln seasoning kills wood-boring insect larvae and reaches low MC in weeks.',
      'Air seasoning requires zero fuel cost and uses simple yards.',
    ],
    disadvantages: [
      'Air seasoning ties up yard space for months and cannot dry below ambient outdoor humidity.',
      'Kiln seasoning demands heavy capital and skilled operators to avoid honeycombing.',
    ],
    table: {
      title: 'Air Seasoning vs. Kiln Seasoning',
      headers: ['Feature', 'Air Seasoning', 'Kiln Seasoning'],
      rows: [
        ['Drying Time (25 mm board)', '6 – 12 months', '1 – 3 weeks'],
        ['Minimum Final MC', '14% – 18%', '6% – 12%'],
        ['Pest Eradication', 'Does not guarantee larvae kill', 'High heat sterilizes borers & fungi'],
        ['Equipment Cost', 'Very low', 'High (boilers, fans, controls)'],
      ],
    },
    diagram: {
      title: 'Air Seasoning Stack Side View',
      ascii:
        '      _______________________________ (Sloped Roof)\n' +
        '      [=========]  Board Layer 3\n' +
        '       ■       ■   Stickers (aligned vertically)\n' +
        '      [=========]  Board Layer 2\n' +
        '       ■       ■   Stickers\n' +
        '      [=========]  Board Layer 1\n' +
        '     ┌───┐   ┌───┐ Concrete Piers (≥300 mm clearance)\n' +
        '  ═══╧═══╧═══╧═══╧══════════════════ Dry Level Ground',
      description: 'Vertically aligned stickers keep boards straight while air flows freely through every gap.',
    },
    workedExamples: [
      {
        problem: 'A kiln load of Obeche starts at 40% MC with an estimated dry weight of 1,000 kg. How many kilograms of water must be removed to reach 12% MC?',
        steps: [
          'Initial water = 0.40 × 1,000 = 400 kg.',
          'Target water = 0.12 × 1,000 = 120 kg.',
          'Water removed = 400 − 120 = 280 kg.',
        ],
        answer: '280 kg of water.',
      },
    ],
    keyPoints: [
      'Align stickers vertically directly over solid support piers.',
      'Kiln seasoning reaches lower moisture content rapidly and kills insect larvae.',
      'Below 20% moisture content, wood-rotting fungi cannot thrive.',
    ],
    topicSummary: 'Controlled air or kiln seasoning stabilizes timber dimensions, boosts strength, and protects against decay.',
    practiceQuestions: [
      { question: 'Why are narrow stickers placed between stacked boards?', options: ['To decorate the yard', 'To promote even air circulation and keep boards flat', 'To attract termites', 'To block sunlight completely'], answer: 'To promote even air circulation and keep boards flat', explanation: 'Air passes between every layer of timber.' },
      { question: 'How high should the bottom of an air-seasoning stack sit above ground?', options: ['Touching the soil', 'At least 300 mm on piers', '50 mm in mud', '3 meters underground'], answer: 'At least 300 mm on piers', explanation: 'Clearance prevents rising damp and insect entry.' },
      { question: 'Which defect occurs when outer surfaces dry hard while the core stays wet?', options: ['Cupping', 'Case-hardening', 'Wane', 'Knot rot'], answer: 'Case-hardening', explanation: 'Uneven drying locks tension inside the board.' },
      { question: 'Which seasoning method reliably sterilizes wood-boring beetle larvae?', options: ['Pond soaking', 'Kiln seasoning', 'Open stacking', 'End painting'], answer: 'Kiln seasoning', explanation: 'Controlled kiln heat kills pests inside the wood.' },
      { question: 'Below roughly what MC do wood-decay fungi stop growing?', options: ['50%', '35%', '20%', '5%'], answer: '20%', explanation: 'Dry wood below 20% MC lacks free moisture needed by rot fungi.' },
      { question: 'How much water must leave 500 kg dry-weight timber drying from 30% to 10% MC?', options: ['50 kg', '100 kg', '150 kg', '200 kg'], answer: '100 kg', explanation: '(0.30 − 0.10) × 500 = 100 kg.' },
    ],
  },
  {
    id: 'sss-woodwork-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'First Term',
    order: 5,
    title: 'Timber Defects & Preservation',
    summary: 'Natural and seasoning defects (knots, shakes, cupping, bowing), fungal rot, termite protection, and preservative treatment.',
    readMinutes: 13,
    introduction:
      'No tree grows perfectly straight and defect-free. Recognizing knots, shakes, warping, dry rot, and subterranean termites lets woodworkers cut out weak sections and apply chemical preservatives to extend service life outdoors.',
    definitions: [
      { term: 'Knot', meaning: 'The cross-section of a branch embedded inside the tree trunk, weakening bending strength.' },
      { term: 'Shake', meaning: 'A longitudinal split along the grain caused by storm stress, lightning, or drying tension.' },
      { term: 'Cupping', meaning: 'Curvature across the width of a plain-sawn board away from the heart centre.' },
      { term: 'Dry Rot', meaning: 'A destructive fungal decay (Serpula lacrymans) that turns damp unventilated timber brittle and crumbly.' },
      { term: 'Wood Preservative', meaning: 'A toxic-to-pest chemical barrier (copper-based, oil-borne, or borate) protecting wood from rot and termites.' },
      { term: 'Pressure Impregnation', meaning: 'Forcing liquid preservatives deep into wood cells inside a sealed vacuum-pressure cylinder.' },
    ],
    notes: [
      'Always remove dead/loose knots from load-bearing joists before assembly.',
      'Creosote and CCA/ACQ pressure-treated timber last decades in fence posts and utility poles.',
    ],
    sections: [
      {
        heading: 'Natural vs. Seasoning Defects',
        paragraphs: [
          'Natural defects include knots, heart shakes, star shakes, cup shakes, and wane (bark left on board edge). Seasoning defects include bowing (lengthwise curve), springing (sideways curve), twisting (spiral distortion), and cupping.',
        ],
      },
      {
        heading: 'Preservation Application Methods',
        paragraphs: [
          'Surface brushing and spraying protect only shallow skin layers and need periodic re-coating. Hot-and-cold open-tank steeping and industrial vacuum-pressure impregnation drive preservative deeply into sapwood cells.',
        ],
      },
    ],
    typesList: [
      { name: 'Tar-Oil Preservatives (Creosote)', description: 'Dark water-repellent coating for sleepers, poles, and exterior fences.' },
      { name: 'Water-Borne Preservatives (Copper/Borate)', description: 'Clean, paintable treatments for roof trusses and structural framing.' },
      { name: 'Organic Solvent Preservatives', description: 'Low-swelling brush-on liquids ideal for finished window frames.' },
    ],
    characteristics: [
      'Fungi require moisture (>20%), oxygen, warmth, and food (cellulose) to grow.',
      'Eliminating any one fungal requirement halts decay.',
    ],
    advantages: [
      'Preservative treatment multiplies outdoor timber lifespan by 4–10×.',
      'Early defect sorting prevents structural beam failure.',
    ],
    disadvantages: [
      'Many heavy-duty preservatives are hazardous to skin and waterways if spilled.',
      'Wet-rot and termite repairs add costly replacement expense.',
    ],
    table: {
      title: 'Common Timber Warping Defects',
      headers: ['Defect', 'Shape of Distortion', 'Main Cause'],
      rows: [
        ['Cupping', 'Trough-curve across board width', 'Differential tangential shrinkage across growth rings'],
        ['Bowing', 'Curve along face length', 'Widely spaced stickers during storage'],
        ['Springing (Crook)', 'Edgewise curve sideways', 'Uneven internal grain tension'],
        ['Twisting (Wind)', 'Spiral propeller warp', 'Interlocked or sloping grain drying unevenly'],
      ],
    },
    diagram: {
      title: 'Four Timber Warping Profiles',
      ascii:
        '  Cupping:  ╰────╯       Bowing:  ⌒⌒⌒\n' +
        '  Twisting: ╲═╱          Shakes:  ─╪─  (splits along rings/core)',
      description: 'Visual profiles of common drying distortions.',
    },
    workedExamples: [
      {
        problem: 'A carpenter buys 20 boards at ₦6,000 each, and 15% of board length must be discarded to trim out dead knots and end-splits. Calculate the effective cost of the lost wood.',
        steps: [
          'Total spend = 20 × ₦6,000 = ₦120,000.',
          'Waste fraction = 0.15 × ₦120,000 = ₦18,000.',
        ],
        answer: '₦18,000 worth of timber trimmed as defect waste.',
      },
    ],
    keyPoints: [
      'Separate natural growth defects (knots, shakes) from seasoning defects (warps, checks).',
      'Fungal decay halts when timber stays dry below 20% moisture.',
      'Pressure impregnation gives the deepest, longest-lasting outdoor preservation.',
    ],
    topicSummary: 'Identifying defects and applying correct preservatives protect safety, strength, and service life.',
    practiceQuestions: [
      { question: 'Which defect appears as a curve across the width of a board?', options: ['Bowing', 'Cupping', 'Springing', 'Wane'], answer: 'Cupping', explanation: 'Tangential shrinkage pulls outer edges away from the heart.' },
      { question: 'Which preservative method penetrates deepest into wood cells?', options: ['Light brushing', 'Vacuum-pressure impregnation', 'Quick spraying', 'Surface wiping'], answer: 'Vacuum-pressure impregnation', explanation: 'Sealed pressure cylinders drive chemical deep inside.' },
      { question: 'What is "wane" on sawn timber?', options: ['Fungal blue stain', 'Original curved bark edge left on a board', 'Termite dust', 'Loose nail'], answer: 'Original curved bark edge left on a board', explanation: 'Wane occurs when slabs are cut too close to trunk exterior.' },
      { question: 'Which four conditions allow wood-decay fungi to grow?', options: ['Light, cold, dry, wind', 'Moisture, air, warmth, wood food', 'Oil, salt, paint, sand', 'Darkness, dry, ice, metal'], answer: 'Moisture, air, warmth, wood food', explanation: 'Removing moisture stops fungal rot.' },
      { question: 'Which wood preservative leaves surfaces clean and paintable for roof trusses?', options: ['Engine oil', 'Water-borne copper/borate preservative', 'Thick bitumen', 'Fuel diesel'], answer: 'Water-borne copper/borate preservative', explanation: 'It bonds to cellulose and accepts paint once dry.' },
      { question: 'A board bends lengthwise like a banana along its flat face. What defect is this?', options: ['Bowing', 'Cupping', 'Heart shake', 'Pith check'], answer: 'Bowing', explanation: 'Poor sticker support causes facewise bowing.' },
    ],
  },
  {
    id: 'sss-woodwork-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'First Term',
    order: 6,
    title: 'Manufactured Boards (Plywood, MDF)',
    summary: 'Cross-grained veneers, plywood, blockboard, chipboard, hardboard, and MDF sheets for modern cabinetry.',
    readMinutes: 12,
    introduction:
      'Solid timber moves seasonally and comes in limited board widths. Engineered wood panels like plywood, blockboard, chipboard, and MDF supply wide, flat, dimensionally stable sheets ideal for wardrobes, kitchens, shuttering, and curved furniture.',
    definitions: [
      { term: 'Veneer', meaning: 'A thin sheet of wood sliced or peeled from a rotating log.' },
      { term: 'Plywood', meaning: 'An odd number of thin veneers glued together with adjacent grain directions at 90°.' },
      { term: 'MDF (Medium-Density Fibreboard)', meaning: 'A smooth dense panel pressed from fine wood fibres and synthetic resin.' },
      { term: 'Chipboard (Particleboard)', meaning: 'A board formed by hot-pressing wood shavings and sawdust with resin binder.' },
      { term: 'Blockboard', meaning: 'A panel with a core of glued narrow softwood strips sandwiched between cross-banded veneers.' },
      { term: 'Hardboard', meaning: 'A thin high-density fibreboard smooth on one side and mesh-textured on the other.' },
    ],
    notes: [
      'Plywood always uses an odd number of plies (3, 5, 7) so stresses balance symmetrically around the centre.',
      'Wear a P2/N95 dust respirator whenever cutting or sanding MDF due to fine formaldehyde resin dust.',
    ],
    sections: [
      {
        heading: 'How Engineered Sheets Stay Flat',
        paragraphs: [
          'Cross-banding adjacent plywood veneers at right angles cancels out seasonal shrinkage and splitting in either direction. Standard sheets measure 1,220 mm × 2,440 mm (4 ft × 8 ft), speeding up large-panel carpentry.',
        ],
      },
      {
        heading: 'Choosing the Right Sheet Material',
        paragraphs: [
          'Marine plywood uses waterproof phenolic glue for boats and damp formwork. Blockboard spans wide wardrobe doors without sagging. MDF paints to a flawless mirror finish for modern kitchen cabinets.',
        ],
      },
    ],
    typesList: [
      { name: 'Plywood (3, 5, 7-ply)', description: 'Strong cross-grained sheet for structural floors, furniture backs, and concrete formwork.' },
      { name: 'MDF', description: 'Ultra-smooth grainless sheet for sprayed doors, speaker boxes, and CNC routing.' },
      { name: 'Chipboard / Melamine Board', description: 'Economical laminated sheet for budget office desks and wardrobe boxes.' },
      { name: 'Blockboard', description: 'Stiff lightweight core sheet ideal for long shelving and flush doors.' },
    ],
    characteristics: [
      'Available in large uniform 1,220 × 2,440 mm panels.',
      'Virtually free of knots, warps, and seasonal movement.',
    ],
    advantages: [
      'Makes efficient use of small logs, offcuts, and sawmill residue.',
      'Predictable strength and fast cabinet fabrication.',
    ],
    disadvantages: [
      'Standard MDF and chipboard swell badly when soaked by water.',
      'Exposed particle edges crumble easily unless covered with edge-banding or lipping.',
    ],
    table: {
      title: 'Manufactured Boards Quick Reference',
      headers: ['Board Type', 'Core Structure', 'Water Resistance', 'Best Application'],
      rows: [
        ['Marine Plywood', 'Odd layers of hardwood veneers', 'High (WBP glue)', 'Boats, exterior signage, concrete shuttering'],
        ['Blockboard', 'Solid narrow timber strips', 'Low–Moderate', 'Long shelves, flush doors'],
        ['MDF', 'Fine compressed wood fibres', 'Low (swells)', 'Painted cabinet doors, trim mouldings'],
        ['Chipboard', 'Coarse wood chips & resin', 'Low', 'Melamine flat-pack desks, subfloors'],
      ],
    },
    diagram: {
      title: 'Cross-Grained 5-Ply Plywood Construction',
      ascii:
        '  Ply 1 (Face):   ══════════► (Grain 0°)\n' +
        '  Ply 2:          ║║║║║║║║║║  (Grain 90°)\n' +
        '  Ply 3 (Core):   ══════════► (Grain 0°)\n' +
        '  Ply 4:          ║║║║║║║║║║  (Grain 90°)\n' +
        '  Ply 5 (Back):   ══════════► (Grain 0°)',
      description: 'Balanced odd-numbered plies alternate grain direction at 90° to prevent warping.',
    },
    workedExamples: [
      {
        problem: 'How many standard 1.22 m × 2.44 m plywood sheets are needed to cover a flat stage floor measuring 6.1 m × 4.88 m?',
        steps: [
          'Stage area = 6.1 × 4.88 = 29.768 m².',
          'Area of 1 sheet = 1.22 × 2.44 = 2.9768 m².',
          'Sheets required = 29.768 / 2.9768 = 10 sheets.',
        ],
        answer: '10 standard plywood sheets.',
      },
    ],
    keyPoints: [
      'Plywood uses odd numbers of cross-banded veneers for balanced flatness.',
      'MDF provides smooth painted edges but demands respiratory dust protection.',
      'Use WBP/marine-grade glue panels anywhere moisture exposure occurs.',
    ],
    topicSummary: 'Manufactured boards offer wide, stable, eco-efficient alternatives to solid timber in modern workshops.',
    practiceQuestions: [
      { question: 'Why does plywood always contain an odd number of plies?', options: ['To reduce weight', 'To balance shrinkage stresses evenly on both faces', 'To lower glue cost', 'To cut faster'], answer: 'To balance shrinkage stresses evenly on both faces', explanation: 'Odd plies keep both outer grains aligned identically.' },
      { question: 'What is the standard metric size of a commercial plywood sheet?', options: ['500 × 1,000 mm', '1,220 × 2,440 mm', '2,000 × 4,000 mm', '600 × 600 mm'], answer: '1,220 × 2,440 mm', explanation: 'Equivalent to 4 ft × 8 ft.' },
      { question: 'Which manufactured board paints smoothest for CNC-routed cabinet doors?', options: ['Chipboard', 'MDF', 'Hardboard', 'Raw shuttering ply'], answer: 'MDF', explanation: 'MDF contains fine uniform fibres with zero grain voids.' },
      { question: 'Which board uses a solid core of glued softwood strips?', options: ['Plywood', 'MDF', 'Blockboard', 'Chipboard'], answer: 'Blockboard', explanation: 'Strip cores keep blockboard rigid over long door spans.' },
      { question: 'Which PPE is mandatory when machining or sanding MDF?', options: ['Welding helmet', 'Dust respirator mask', 'Rubber boots only', 'Cotton apron only'], answer: 'Dust respirator mask', explanation: 'Fine MDF dust contains resin binders harmful to lungs.' },
      { question: 'What does WBP stand for on exterior plywood stamps?', options: ['Wood Board Polish', 'Weather and Boil Proof', 'Wide Bent Ply', 'Water-Based Paint'], answer: 'Weather and Boil Proof', explanation: 'Phenolic WBP glue resists prolonged moisture.' },
    ],
  },
  {
    id: 'sss-woodwork-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'First Term',
    order: 7,
    title: 'Workshop Safety & Dust Protection',
    summary: 'Safe workshop layout, PPE selection, wood dust hazards, machine guarding, kickback prevention, and fire readiness.',
    readMinutes: 11,
    introduction:
      'Woodworking blends sharp edge tools, spinning high-speed blades, flammable finishes, and fine airborne dust. A disciplined safety culture prevents amputations, eye injuries, asthma, and workshop fires.',
    definitions: [
      { term: 'Kickback', meaning: 'Sudden violent ejection of a workpiece backward from a spinning saw blade when pinched.' },
      { term: 'Push Stick', meaning: 'A sacrificial wooden handle guiding narrow timber past circular saw blades safely.' },
      { term: 'Riving Knife', meaning: 'A curved steel blade positioned directly behind a circular saw blade to prevent wood pinching.' },
      { term: 'Local Exhaust Ventilation (LEV)', meaning: 'A dust collector system capturing sawdust right at the machine cutting head.' },
      { term: 'PPE', meaning: 'Personal Protective Equipment: safety glasses, ear defenders, dust masks, steel-toe boots.' },
      { term: 'Spontaneous Combustion', meaning: 'Self-ignition of crumpled oil-soaked finishing rags generating exothermic heat.' },
    ],
    notes: [
      'Never wear loose sleeves, neckties, dangling jewellery, or cotton gloves around spinning saw or lathe spindles.',
      'Store oil-soaked rags flat to dry outdoors or sealed in a metal fire-safe bin filled with water.',
    ],
    sections: [
      {
        heading: 'Preventing Machine Injuries & Kickback',
        paragraphs: [
          'Always verify blade guards, riving knives, and emergency stop buttons before switching on machines. Stand slightly to the side of the blade line—never directly behind—and keep hands at least 150 mm from cutting edges using push sticks.',
        ],
      },
      {
        heading: 'Dust Extraction & Fire Control',
        paragraphs: [
          'Fine hardwood dust causes sinus irritation, asthma, and long-term nasal cancer. Connect every sander, planer, and table saw to dust extraction, sweep up shavings regularly, and keep dry-powder or CO₂ extinguishers accessible.',
        ],
      },
    ],
    typesList: [
      { name: 'Eye & Face Protection', description: 'Wrap-around safety goggles guarding against flying wood splinters.' },
      { name: 'Hearing Protection', description: 'Ear muffs/plugs reducing noise from planers and routers above 85 dB.' },
      { name: 'Respiratory Protection', description: 'P2/N95 masks filtering fine wood and MDF dust.' },
    ],
    characteristics: [
      'Uncluttered non-slip floor aisles free of trailing power cables.',
      'Bright even lighting eliminating shadows over blades and chisels.',
    ],
    advantages: [
      'Prevents severe permanent physical injuries and costly downtime.',
      'Cleaner air produces higher-quality varnish and paint finishes.',
    ],
    disadvantages: [
      'Dust extraction units require routine bag emptying and filter cleaning.',
    ],
    table: {
      title: 'Woodshop Hazards & Engineering Controls',
      headers: ['Hazard', 'Risk', 'Required Control'],
      rows: [
        ['Circular saw pinch', 'Kickback strike', 'Riving knife + push stick + side stance'],
        ['Fine MDF/hardwood dust', 'Respiratory disease', 'LEV dust extractor + P2/N95 mask'],
        ['Oily finishing rags', 'Workshop fire', 'Metal water-filled rag bin'],
        ['Loud planer noise', 'Hearing loss', 'Ear defenders above 85 dB'],
      ],
    },
    diagram: {
      title: 'Table Saw Guarding Essentials',
      ascii:
        '     [Crown Guard over blade]\n' +
        '        ╱╲  │ [Riving Knife]\n' +
        '  ────[═══]─┴──── Saw Table ◄── [Push Stick guides wood]',
      description: 'The riving knife splits the kerf open behind the blade to eliminate kickback pinch.',
    },
    workedExamples: [
      {
        problem: 'A thicknesser runs at 94 dB. If safe unprotected exposure halves for every 3 dB above 85 dB (8 hours at 85 dB), calculate safe daily exposure without ear muffs.',
        steps: [
          'Excess = 94 − 85 = 9 dB → 3 halving steps (9 / 3 = 3).',
          '8 h → 4 h (88 dB) → 2 h (91 dB) → 1 h (94 dB).',
        ],
        answer: '1 hour maximum without hearing protection (always wear ear defenders).',
      },
    ],
    keyPoints: [
      'Use push sticks and riving knives on table saws to stop kickback and protect fingers.',
      'Never wear loose clothing or gloves near rotating cutters.',
      'Dispose of oil-soaked rags properly to prevent spontaneous combustion.',
    ],
    topicSummary: 'Machine guards, dust control, PPE, and rag storage keep woodworking shops safe and productive.',
    practiceQuestions: [
      { question: 'What device sits behind a circular saw blade to stop timber pinching?', options: ['Push stick', 'Riving knife', 'Mitre gauge', 'Marking gauge'], answer: 'Riving knife', explanation: 'It holds the saw kerf open to prevent kickback.' },
      { question: 'Why should loose gloves NOT be worn near spinning lathe chucks?', options: ['They get dusty', 'They can snag and pull hands into the machine', 'They reduce grip', 'They cause static'], answer: 'They can snag and pull hands into the machine', explanation: 'Rotating spindles wrap fabric instantly.' },
      { question: 'Which hazard arises from crumpled linseed-oil rags left in a heap?', options: ['Freezing', 'Spontaneous combustion fire', 'Termites', 'Rust'], answer: 'Spontaneous combustion fire', explanation: 'Drying oil oxidizes exothermically inside insulated heaps.' },
      { question: 'What does LEV stand for?', options: ['Light Electric Valve', 'Local Exhaust Ventilation', 'Low Energy Voltage', 'Large Edge Vice'], answer: 'Local Exhaust Ventilation', explanation: 'LEV captures wood dust right at the source.' },
      { question: 'Where should you stand while feeding timber through a table saw?', options: ['Directly behind the blade', 'Slightly to the side out of kickback line', 'Behind the fence leaning over blade', 'Kneeling below the table'], answer: 'Slightly to the side out of kickback line', explanation: 'Stepping aside keeps your torso clear of ejected strips.' },
      { question: 'What fire extinguisher type is safest around live electrical woodwork machines?', options: ['Water hose', 'CO₂ or dry chemical powder', 'Wet blanket', 'Oil sand'], answer: 'CO₂ or dry chemical powder', explanation: 'Non-conductive extinguishers prevent electrocution.' },
    ],
  },
  {
    id: 'sss-woodwork-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-woodwork',
    term: 'First Term',
    order: 8,
    title: 'Measuring, Marking & Holding Tools',
    summary: 'Steel rules, try squares, marking gauges, sliding bevels, carpenter’s benches, bench vices, and F/G-clamps.',
    readMinutes: 12,
    introduction:
      'Accurate joints begin long before a saw touches wood. The classic workshop maxim—"measure twice, cut once"—relies on reliable layout tools to scribe crisp guidelines and rigid holding devices to keep workpieces rock-steady.',
    definitions: [
      { term: 'Try Square', meaning: 'An L-shaped tool with a brass-faced stock and steel blade used to mark and check exact 90° angles.' },
      { term: 'Marking Gauge', meaning: 'A sliding-stock tool fitted with a sharp steel spur to scribe lines parallel to a board edge.' },
      { term: 'Mortise Gauge', meaning: 'A double-spur gauge scribing two parallel lines simultaneously for mortise-and-tenon widths.' },
      { term: 'Sliding Bevel', meaning: 'An adjustable angle tool transferring arbitrary angles between workpieces.' },
      { term: 'Face Side & Face Edge', meaning: 'The first flat, straight reference surfaces planed square to one another and marked with pencil symbols.' },
      { term: 'Sash Clamp', meaning: 'A long bar clamp applying even horizontal pressure when gluing wide panels or frames.' },
    ],
    notes: [
      'Knife lines cut clean fibres and prevent splintering better than blunt carpenter pencils.',
      'Hold the stock of a try square or marking gauge firmly pressed against the marked face edge.',
    ],
    sections: [
      {
        heading: 'Setting Out Accurate Reference Lines',
        paragraphs: [
          'Always establish a true face side and face edge first, marking them with standard witness marks. Measure every dimension from those exact reference faces so minor saw variations never accumulate across a cabinet.',
        ],
      },
      {
        heading: 'Workholding & Clamping',
        paragraphs: [
          'Bench vices grip boards during sawing and planing; bench dogs and holdfasts secure wide surfaces. Use scrap timber pads under steel clamp jaws so softwoods are never bruised or dented during glue-ups.',
        ],
      },
    ],
    typesList: [
      { name: 'Steel Tape & Rule', description: 'Measuring overall board lengths, widths, and diagonal squareness.' },
      { name: 'Try Square & Combination Square', description: 'Checking 90° and 45° corners cleanly.' },
      { name: 'G-Clamp / F-Clamp / Sash Clamp', description: 'Holding joints rigidly under gluing pressure.' },
    ],
    characteristics: [
      'Precision steel blades remain true if never dropped on concrete.',
      'Brass wear plates protect wooden try-square stocks.',
    ],
    advantages: [
      'Accurate scribing produces tight, gap-free mortise and dovetail joints.',
      'Solid clamping frees both hands for safe tool control.',
    ],
    disadvantages: [
      'Dropped squares lose 90° accuracy and ruin entire furniture runs.',
      'Over-tightened sash clamps bow thin panel boards.',
    ],
    table: {
      title: 'Common Layout & Holding Tools',
      headers: ['Tool', 'Primary Use', 'Care Tip'],
      rows: [
        ['Try Square', 'Mark & test 90° lines', 'Never drop; test periodically by flip-marking'],
        ['Marking Gauge', 'Scribe line parallel to edge', 'Keep spur needle-sharp and wedge tight'],
        ['Mortise Gauge', 'Scribe twin parallel lines', 'Set pins exactly to chisel width'],
        ['Sash Clamp', 'Pull wide frames/doors shut', 'Use scrap pads to prevent jaw dents'],
      ],
    },
    diagram: {
      title: 'Testing a Try Square for True 90°',
      ascii:
        '   Step 1: Draw line along straight edge\n' +
        '   Step 2: Flip square left-to-right & redraw\n' +
        '   [Two lines coincide = TRUE 90°]   [Lines diverge = OUT OF SQUARE]',
      description: 'The quick flip test verifies whether a try square remains accurately 90°.',
    },
    workedExamples: [
      {
        problem: 'A cabinet frame is 800 mm wide and 600 mm high. What should both diagonal measurements equal if the frame is perfectly square?',
        steps: [
          'Use Pythagoras theorem: d = √(800² + 600²).',
          'd = √(640,000 + 360,000) = √1,000,000 = 1,000 mm.',
        ],
        answer: 'Both diagonals must measure exactly 1,000 mm.',
      },
    ],
    keyPoints: [
      'Always gauge and square from true, marked face side and face edge.',
      'Use scrap wood cauls beneath clamp jaws to avoid denting workpieces.',
      'Equal diagonal measurements guarantee rectangular frames are perfectly square.',
    ],
    topicSummary: 'Mastering measuring, marking, and clamping tools ensures crisp, square woodworking projects.',
    practiceQuestions: [
      { question: 'Which tool scribes two parallel lines at once for a mortise?', options: ['Try square', 'Mortise gauge', 'Sliding bevel', 'Sash clamp'], answer: 'Mortise gauge', explanation: 'It has twin steel spurs adjusted to chisel width.' },
      { question: 'What is the quickest check to confirm a cabinet frame is square?', options: ['Weighing it', 'Comparing both corner-to-corner diagonals', 'Shaking it', 'Sanding edges'], answer: 'Comparing both corner-to-corner diagonals', explanation: 'Equal diagonals verify four 90° corners.' },
      { question: 'A frame is 300 mm × 400 mm. What is its true diagonal?', options: ['450 mm', '500 mm', '600 mm', '700 mm'], answer: '500 mm', explanation: '3-4-5 right triangle gives √(300²+400²) = 500 mm.' },
      { question: 'Why place scrap pads under steel clamp jaws?', options: ['To boost friction', 'To stop jaws denting soft timber faces', 'To dry glue faster', 'To lengthen clamp'], answer: 'To stop jaws denting soft timber faces', explanation: 'Pads spread clamping pressure harmlessly.' },
      { question: 'Which tool transfers an unusual 37° angle repeatedly?', options: ['Try square', 'Sliding bevel', 'Marking gauge', 'G-clamp'], answer: 'Sliding bevel', explanation: 'Its pivoting blade locks at any required angle.' },
      { question: 'Why scribe joint shoulders with a marking knife rather than a thick pencil?', options: ['Faster', 'Severs clean fibres for exact saw placement', 'Cheaper', 'Brighter colour'], answer: 'Severs clean fibres for exact saw placement', explanation: 'Knife walls guide saws without splintering.' },
    ],
  },
];
