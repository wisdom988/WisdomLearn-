import type {ExtraSubjectTopic} from '../../types';

export const BUILDING_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-building-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'First Term',
    order: 1,
    title: 'Site Clearance & Foundations',
    summary: 'Stages of building construction, site investigation, clearing vegetation, topsoil removal, and how foundations transfer loads safely to soil.',
    readMinutes: 13,
    introduction:
      'Every safe house, school, or bridge begins long before the first sandcrete block is laid. Preparing the ground properly and selecting a foundation matched to soil strength stops walls from cracking, tilting, or sinking during heavy Nigerian rainy seasons.',
    definitions: [
      { term: 'Site Clearance', meaning: 'Removing bushes, tree roots, boulders, rubbish, and loose organic topsoil prior to construction.' },
      { term: 'Vegetable Soil (Topsoil)', meaning: 'The dark upper 150–300 mm layer containing humus and roots; unsuitable for supporting structural loads.' },
      { term: 'Foundation', meaning: 'The widened lower substructure transferring the dead and live loads of a building safely onto firm subsoil.' },
      { term: 'Bearing Capacity', meaning: 'The maximum load per square metre (kN/m²) a soil can safely carry without shear failure or excessive settlement.' },
      { term: 'Substructure', meaning: 'All parts of a building lying below the finished ground-floor slab, including foundation trenches and plinth walls.' },
      { term: 'Superstructure', meaning: 'All building elements rising above ground-floor level: walls, columns, lintels, doors, windows, and roof.' },
    ],
    formulas: [
      { label: 'Foundation Bearing Stress', expression: 'Stress (kN/m²) = Total Load (kN) ÷ Footing Area (m²)', notes: 'To avoid settlement, applied stress must stay BELOW the safe bearing capacity of the subsoil.' },
    ],
    notes: [
      'Always remove tree roots completely and avoid planting deep-rooted trees too close to shallow strip foundations in clay soils.',
    ],
    sections: [
      {
        heading: 'Why Topsoil Must Always Be Stripped',
        paragraphs: [
          'Vegetable topsoil holds decaying plant fibres, moisture pockets, and ant colonies. If left under floor slabs or footings, it compresses unevenly as organic matter rots, causing sagging tiles, diagonal wall cracks, and dampness rising straight into rooms.',
        ],
      },
      {
        heading: 'Overview of Substructure Sequence',
        paragraphs: [
          'After statutory approvals and site fencing, work proceeds logically: (1) site clearance and topsoil strip, (2) setting out boundaries and trench widths with profile boards, (3) trench excavation and bottom levelling, (4) concrete blinding and strip/pad casting, (5) foundation blockwork up to DPC level, and (6) hardcore filling, damp-proof membrane, and oversite concrete slab.',
        ],
      },
    ],
    typesList: [
      { name: 'Dead Loads', description: 'Permanent self-weight of blocks, concrete slabs, beams, and roofing sheets.' },
      { name: 'Live (Imposed) Loads', description: 'Movable weight of occupants, desks, furniture, tanks, and wind pressure.' },
      { name: 'Natural / Firm Subsoil', description: 'Undisturbed gravel, laterite, stiff clay, or rock ideal for seating foundations.' },
    ],
    characteristics: [
      'Wider footing bases spread heavy wall loads over a larger soil area to lower pressure.',
      'Good drainage around the perimeter prevents water softening clay subsoils.',
    ],
    advantages: [
      'Proper early site prep prevents expensive structural underpinning repairs later.',
      'Smooth cleared access speeds deliveries of sand, granite, cement, and blocks.',
    ],
    disadvantages: [
      'Skipping soil checks on swampy or reclaimed Lagos/Delta sites causes catastrophic tilting.',
    ],
    table: {
      title: 'Typical Approximate Safe Soil Bearing Capacities',
      headers: ['Subsoil Type', 'Approx. Capacity (kN/m²)', 'Foundation Implication'],
      rows: [
        ['Soft marsh / peat', '< 50', 'Piling or raft required after soil test'],
        ['Firm laterite / stiff clay', '150 – 300', 'Suitable for standard strip/pad footings'],
        ['Compact sand & gravel', '200 – 400', 'Strong bearing; keep dry/dewatered'],
        ['Solid unweathered rock', '> 1,000', 'Very high strength; minimal spread needed'],
      ],
    },
    diagram: {
      title: 'Load Transfer from Roof to Firm Subsoil',
      ascii:
        '       /\\  Roof Load\n' +
        '      /  \\\n' +
        '     │    │ Walls (Dead + Live Load)\n' +
        '  ───┴────┴─── Ground Level / DPC\n' +
        '     │    │ Plinth Wall\n' +
        '   ┌─┴────┴─┐ Concrete Footing (widened)\n' +
        '   └────────┘ ↓↓ Pressure spread safely ↓↓\n' +
        '   ========== Firm Subsoil',
      description: 'Widening the concrete base lowers pressure per square metre so subsoil stays stable.',
    },
    workedExamples: [
      {
        problem: 'A wall transmits a total load of 180 kN per metre run onto subsoil with safe bearing capacity 150 kN/m². What minimum strip footing width is required?',
        steps: [
          'Stress = Load ÷ Area → Width = Load per m ÷ Safe Bearing Capacity.',
          'Width = 180 kN/m ÷ 150 kN/m² = 1.2 m.',
        ],
        answer: 'Minimum strip foundation width = 1.20 m.',
      },
    ],
    keyPoints: [
      'Strip 150–300 mm of vegetable topsoil before excavation.',
      'Substructure lies below ground floor; superstructure rises above.',
      'Safe bearing stress must never exceed soil capacity.',
    ],
    topicSummary: 'Sound site clearance and correctly sized foundations carry building loads steadily down to firm subsoil.',
    practiceQuestions: [
      { question: 'Why is dark organic topsoil removed before laying foundations?', options: ['It is too hard to dig', 'It decays and compresses unevenly under structural loads', 'It is too expensive', 'It repels cement'], answer: 'It decays and compresses unevenly under structural loads', explanation: 'Humus and roots rot away, causing settlement cracks.' },
      { question: 'All building elements constructed BELOW ground-floor slab level are called the:', options: ['Superstructure', 'Substructure', 'Parapet', 'Gable'], answer: 'Substructure', explanation: 'Foundations and plinth walls form the substructure.' },
      { question: 'A wall applies 240 kN/m onto soil rated at 120 kN/m². Minimum footing width is:', options: ['0.5 m', '1.0 m', '2.0 m', '3.6 m'], answer: '2.0 m', explanation: '240 ÷ 120 = 2.0 m width.' },
      { question: 'Which load represents the permanent self-weight of blocks, roof trusses, and concrete slabs?', options: ['Dead load', 'Live load', 'Wind load', 'Dynamic load'], answer: 'Dead load', explanation: 'Dead loads stay constant for the life of the building.' },
      { question: 'Which subsoil generally offers the LOWEST bearing capacity?', options: ['Solid rock', 'Compact gravel', 'Soft marsh/peat', 'Firm laterite'], answer: 'Soft marsh/peat', explanation: 'Waterlogged organic soils compress easily and need rafts or piles.' },
      { question: 'What is the main structural job of a foundation footing?', options: ['Decorate the lawn', 'Spread building loads safely onto firm subsoil', 'Hold rainwater', 'Support paint'], answer: 'Spread building loads safely onto firm subsoil', explanation: 'Wider area reduces ground contact pressure.' },
    ],
  },
  {
    id: 'sss-building-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'First Term',
    order: 2,
    title: 'Building Team Roles & Site Safety',
    summary: 'Roles of client, architect, structural engineer, quantity surveyor, builder, artisans, plus essential construction site PPE and safety rules.',
    readMinutes: 12,
    introduction:
      'Constructing a modern school, estate, or office block requires coordinated specialists. Clear accountability prevents collapsed slabs, budget blowouts, and preventable site accidents.',
    definitions: [
      { term: 'Client (Employer)', meaning: 'The individual, company, or government funding and owning the building project.' },
      { term: 'Architect', meaning: 'The lead design professional planning spatial layout, aesthetics, ventilation, daylight, and statutory drawings.' },
      { term: 'Structural Engineer', meaning: 'The engineer sizing beams, columns, slabs, reinforcement bars, and foundations to carry loads safely.' },
      { term: 'Quantity Surveyor (QS)', meaning: 'The cost specialist preparing Bills of Quantities (BoQ), tender estimates, valuations, and budget controls.' },
      { term: 'Builder / Site Manager', meaning: 'The professional managing construction methodology, site workforce, quality checks, schedule, and safety.' },
      { term: 'Clerk of Works', meaning: 'The client’s on-site inspector checking materials, concrete ratios, and workmanship daily against drawings.' },
    ],
    formulas: [
      { label: 'Core Site Safety Hierarchy', expression: 'Eliminate → Substitute → Engineering Control → Admin → PPE', notes: 'Personal protective equipment is your LAST line of defence after hazards are controlled.' },
    ],
    notes: [
      'In Nigeria, regulatory bodies govern building professionals: ARCON (Architects), COREN (Engineers), NIQS (Quantity Surveyors), and CORBON (Builders).',
    ],
    sections: [
      {
        heading: 'Design Team vs. Construction Team',
        paragraphs: [
          'The Design Team (Architect, Structural Engineer, M&E Engineers, Quantity Surveyor) creates drawings, structural calculations, and cost bills before site work begins. The Construction Team (Main Contractor, Registered Builder, Site Foreman, Bricklayers, Carpenters, Iron Benders, Plumbers, Electricians) executes those plans safely on the ground.',
        ],
      },
      {
        heading: 'Mandatory Site Safety Habits',
        paragraphs: [
          'Wear hard hats where overhead work occurs, steel-toe safety boots against protruding nails, high-visibility vests near tipper trucks, gloves when handling blocks/rebar, and goggles during chipping or grinding. Keep walkways free of spilled oil, scrap timber, and unguarded trenches.',
        ],
      },
    ],
    typesList: [
      { name: 'M&E Engineers', description: 'Design plumbing, drainage, air conditioning, solar, and electrical systems.' },
      { name: 'Skilled Artisans', description: 'Masons, carpenters, steel fixers, plumbers, tilers, painters, electricians.' },
      { name: 'Town Planners / Local Authority', description: 'Approve building permits, setbacks, and safety compliance.' },
    ],
    characteristics: [
      'Written variation orders protect budgets whenever a client requests mid-project changes.',
      'Daily toolbox safety talks remind crews of trench, scaffold, and concrete risks.',
    ],
    advantages: [
      'Engaging qualified professionals drastically lowers building collapse risks in Nigeria.',
      'Clear chains of command stop conflicting site instructions.',
    ],
    disadvantages: [
      'Using unapproved plans or unqualified labour leads to cracked structures and regulatory sealing.',
    ],
    table: {
      title: 'Building Team Responsibilities Summary',
      headers: ['Team Member', 'Primary Responsibility', 'Nigerian Council'],
      rows: [
        ['Architect', 'Floor plans, elevations, aesthetics, coordination', 'ARCON'],
        ['Structural Engineer', 'Foundations, slabs, beams, steel sizing', 'COREN'],
        ['Quantity Surveyor', 'Bills of Quantities, cost estimates, valuations', 'NIQS'],
        ['Registered Builder', 'Site execution, buildability, safety & quality', 'CORBON'],
      ],
    },
    diagram: {
      title: 'Standard Building Project Chain',
      ascii:
        '            [ Client / Employer ]\n' +
        '          /                     \\\n' +
        '   [Design Team]            [Construction Team]\n' +
        '   Arch | Eng | QS          Builder | Foreman | Artisans\n' +
        '          \\                     /\n' +
        '            [ Completed Safe Building ]',
      description: 'Design consultants and execution builders report cleanly around the client’s brief.',
    },
    workedExamples: [
      {
        problem: 'A client wants to add a third storey onto a bungalow halfway through blockwork. Who MUST re-calculate the foundation and columns first?',
        steps: [
          'Adding an entire floor increases dead and live loads dramatically.',
          'The Architect updates floor plans/stairs and statutory permit.',
          'The Structural Engineer verifies whether existing footings, columns, and soil can carry the extra storey safely.',
        ],
        answer: 'The Structural Engineer (with revised Architect drawings and local authority re-approval).',
      },
    ],
    keyPoints: [
      'Architect designs space; Engineer calculates strength; QS manages cost; Builder manages execution.',
      'Hard hats, steel-toe boots, gloves, and high-vis vests are standard site PPE.',
      'Never build extra floors onto an approved design without fresh structural calculations.',
    ],
    topicSummary: 'Coordinated professional roles and consistent site safety practices deliver durable, compliant, accident-free buildings.',
    practiceQuestions: [
      { question: 'Which professional prepares the Bill of Quantities (BoQ) and monitors project costs?', options: ['Architect', 'Quantity Surveyor', 'Carpenter', 'Town Planner'], answer: 'Quantity Surveyor', explanation: 'QS specialists measure materials and control construction budgets.' },
      { question: 'Who calculates steel reinforcement sizes for beams, columns, and suspended slabs?', options: ['Interior decorator', 'Structural Engineer', 'Quantity Surveyor', 'Painter'], answer: 'Structural Engineer', explanation: 'Structural engineers ensure load-bearing safety.' },
      { question: 'Which Nigerian body regulates registered Builders?', options: ['CORBON', 'ARCON', 'NIQS', 'NAFDAC'], answer: 'CORBON', explanation: 'Council of Registered Builders of Nigeria.' },
      { question: 'Which PPE item specifically protects feet against protruding nails in formwork timber?', options: ['Cotton cap', 'Steel-toe / puncture-resistant safety boots', 'Sunglasses', 'Earplugs'], answer: 'Steel-toe / puncture-resistant safety boots', explanation: 'Reinforced soles and caps prevent nail punctures and crushing.' },
      { question: 'What is the role of the Clerk of Works on a major building site?', options: ['Driving concrete mixers', 'Inspecting daily materials and workmanship for the client', 'Selling land plots', 'Painting logos'], answer: 'Inspecting daily materials and workmanship for the client', explanation: 'Acts as the client’s independent quality eye on site.' },
      { question: 'Who designs room layout, daylighting, cross-ventilation, and external appearance?', options: ['Architect', 'Iron bender', 'Plumber', 'Scaffolder'], answer: 'Architect', explanation: 'Architects plan functional and aesthetic spaces.' },
    ],
  },
  {
    id: 'sss-building-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'First Term',
    order: 3,
    title: 'Site Selection, Clearing & Soil Tests',
    summary: 'Factors in selecting building land, trial pits, borehole soil tests, water table checks, drainage, and temporary site facilities.',
    readMinutes: 12,
    introduction:
      'Good plots save millions over a building’s lifetime. Checking drainage slope, legal survey titles, proximity to utilities, and subsoil layers via trial pits or boreholes prevents buying flood-prone or weak marshland.',
    definitions: [
      { term: 'Trial Pit', meaning: 'A shallow hand-dug pit (typically 1.5–3 m deep) used on small plots to inspect visible soil strata and water table depth.' },
      { term: 'Borehole Soil Investigation', meaning: 'Machine drilling deeper soil samples for lab testing (SPT, consolidation) required for multi-storey buildings.' },
      { term: 'Water Table', meaning: 'The underground level below which soil pores are completely saturated with groundwater.' },
      { term: 'Setback', meaning: 'Mandatory clear distance left between building walls and plot boundaries or road centre-lines for air, light, and fire safety.' },
      { term: 'Bench Mark (TBM)', meaning: 'A fixed reference peg or point of known height on site used to control all excavation and floor levels.' },
      { term: 'Hoarding', meaning: 'A sturdy temporary fence surrounding a building site to keep passers-by safe and protect materials from theft.' },
    ],
    formulas: [
      { label: 'Plot Coverage Rule Check', expression: 'Coverage % = (Ground Floor Footprint ÷ Total Plot Area) × 100%', notes: 'Respect town planning setbacks and drainage reserves; never cover 100% of a plot.' },
    ],
    notes: [
      'Always visit a prospective plot during peak rainy season (June–September) to observe real flooding, stagnant pools, and soil muddiness.',
    ],
    sections: [
      {
        heading: 'Factors Governing Site Selection',
        paragraphs: [
          'Evaluate access roads for heavy material trucks, electricity and water supply proximity, natural ground slope for stormwater runoff, absence of overhead high-tension lines or pipelines, neighbourhood noise/security, and verified legal title (Certificate of Occupancy or Registered Survey Plan).',
        ],
      },
      {
        heading: 'Simple Field Soil Checks',
        paragraphs: [
          'Roll moist subsoil between your palms: pure gritty sand refuses to form a ball and drains rapidly; silt feels silky and crumbles weakly; stiff clay moulds smoothly into a firm ribbon that shrinks when dry and swells when wet. Laboratory tests confirm exact strength and safe bearing capacity.',
        ],
      },
    ],
    typesList: [
      { name: 'Physical / Visual Walk-Over', description: 'Check tilted fences, cracked nearby walls, termite mounds, flood marks.' },
      { name: 'Trial Pits (Shallow ≤3 m)', description: 'Quick inspection for bungalows and low-rise houses.' },
      { name: 'Geotechnical Boreholes', description: 'Deep sampling for multi-storey blocks, bridges, and swampy land.' },
    ],
    characteristics: [
      'High water tables require dewatering pumps and waterproofing additives in concrete.',
      'Reclaimed refuse dumps release settling methane and must NOT carry shallow footings.',
    ],
    advantages: [
      'Soil tests cost a tiny fraction of construction yet prevent catastrophic foundation failure.',
      'Early temporary sheds keep cement bags elevated off damp earth.',
    ],
    disadvantages: [
      'Skipping boundary beacons leads to costly land encroachment disputes and demolitions.',
    ],
    table: {
      title: 'Site Investigation Methods Compared',
      headers: ['Method', 'Typical Depth', 'Best Application'],
      rows: [
        ['Site Walk-Over', 'Surface only', 'Initial purchase screening & flood check'],
        ['Trial Pit', '1.5 – 3.0 m', 'Single-storey houses, firm dry plots'],
        ['Percussion / Rotary Borehole', '10 – 30+ m', 'Multi-storey buildings, coastal/marsh sites'],
      ],
    },
    diagram: {
      title: 'Typical Trial Pit Soil Profile',
      ascii:
        '   0.0 m ──────────────── Ground Surface\n' +
        '         //// Topsoil (strip!) ////\n' +
        '   0.3 m ────────────────\n' +
        '         :::: Sandy Loam ::::\n' +
        '   1.1 m ────────────────\n' +
        '         #### Firm Laterite #### <- Seat Footing Here\n' +
        '   2.5 m ~~~~~~~~~~~~~~~~ Water Table',
      description: 'Inspecting pit strata reveals exactly how deep footings must reach to hit firm dry subsoil.',
    },
    workedExamples: [
      {
        problem: 'A plot measures 15 m × 30 m (450 m²). A proposed ground-floor footprint is 180 m². Find the percentage plot coverage.',
        steps: [
          'Plot Coverage = (180 ÷ 450) × 100%.',
          '180 ÷ 450 = 0.40 → 40%.',
        ],
        answer: '40% plot coverage (leaving 60% open for setbacks, parking, and drainage).',
      },
    ],
    keyPoints: [
      'Inspect plots during rainy season to catch flooding and high water tables.',
      'Trial pits work for shallow bungalows; boreholes are mandatory for multi-storey builds.',
      'Store cement raised on timber pallets inside dry weatherproof site sheds.',
    ],
    topicSummary: 'Careful site screening, verified boundaries, and honest soil tests build safety and economy into every project.',
    practiceQuestions: [
      { question: 'Which shallow soil check allows direct visual inspection of subsoil strata down to ~2–3 m?', options: ['Roof truss', 'Trial pit', 'Plumb bob', 'DPC membrane'], answer: 'Trial pit', explanation: 'Trial pits expose soil layers for quick field classification.' },
      { question: 'When is the BEST season to inspect land in Nigeria for hidden flooding risks?', options: ['Peak dry harmattan', 'Peak rainy season', 'Only at night', 'During indoor briefing'], answer: 'Peak rainy season', explanation: 'Heavy rainfall reveals natural drainage paths and standing pools.' },
      { question: 'What is the main purpose of perimeter hoarding around a construction site?', options: ['Decoration only', 'Public safety and securing materials', 'Raising water table', 'Replacing structural walls'], answer: 'Public safety and securing materials', explanation: 'Separates hazards and heavy plant from pedestrians.' },
      { question: 'What is the underground depth where soil pores fill completely with water called?', options: ['Setback line', 'Water table', 'Topsoil', 'Datum peg'], answer: 'Water table', explanation: 'High water tables complicate trench excavation.' },
      { question: 'On a 600 m² plot, a 210 m² house footprint gives what plot coverage percentage?', options: ['25%', '35%', '50%', '65%'], answer: '35%', explanation: '(210 ÷ 600) × 100 = 35%.' },
      { question: 'Which soil feels smooth, moulds into firm ribbons, and shrinks/swells with moisture?', options: ['Coarse gravel', 'Clay', 'Clean beach sand', 'Crushed granite'], answer: 'Clay', explanation: 'Plastic clay particles expand when wet and crack when dry.' },
    ],
  },
  {
    id: 'sss-building-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'First Term',
    order: 4,
    title: 'Setting Out a Building Plan',
    summary: 'Transferring architectural dimensions onto the ground using builder’s square, 3-4-5 triangle method, profile boards, sight lines, and diagonal checks.',
    readMinutes: 13,
    introduction:
      'Setting out moves every wall line, corner, and trench width from paper drawings onto cleared earth accurately. Even a 2° error at one corner throws room tiles, roof sheets, and doors hopelessly out of square across a 15 m building.',
    definitions: [
      { term: 'Setting Out', meaning: 'Establishing exact ground positions, corners, and levels of a proposed building using pegs, strings, and profile boards.' },
      { term: 'Building Line', meaning: 'The fixed front reference line established by town planning beyond which the main wall must not project.' },
      { term: 'Profile Board', meaning: 'Horizontal timber board nailed to sturdy stakes set outside excavation trenches to carry taut mason’s string lines.' },
      { term: '3–4–5 Method', meaning: 'Applying Pythagoras’ theorem (3² + 4² = 5²) with measuring tapes to construct an exact 90° corner right angle.' },
      { term: 'Diagonal Check', meaning: 'Measuring both opposite corner diagonals of a rectangular building; equal lengths confirm the layout is truly square.' },
      { term: 'Spirit Level / Dumpy Level', meaning: 'Instruments transferring equal horizontal datum heights across pegs and floor slabs.' },
    ],
    formulas: [
      { label: 'Pythagoras Right-Angle Check', expression: 'a² + b² = c²  (e.g., 3² + 4² = 9 + 16 = 25 = 5²)', notes: 'Larger multiples like 6 m – 8 m – 10 m give even higher corner accuracy on wide sites.' },
    ],
    notes: [
      'Place profile boards at least 1.0–1.5 m BACK from trench edges so diggers do not knock out your string references during excavation.',
    ],
    sections: [
      {
        heading: 'Step-by-Step Setting Out Procedure',
        paragraphs: [
          'Fix the baseline along the front building line using sturdy pegs and taut nylon string. Mark the front wall corners A and B. At corner A, run a 3-4-5 tape triangle (or builder’s square / optical level) to project a crisp 90° side line. Repeat at B. Mark C and D along the required depth, stretch strings onto profile boards, then measure diagonals AC and BD—adjust slightly until AC = BD identically.',
        ],
      },
      {
        heading: 'Marking Trench Widths on Earth',
        paragraphs: [
          'Notch or nail separate marks on profile boards for BOTH the wall centre/face line AND the wider concrete trench edges. Stretch strings down and dust clean white lines of lime, chalk, or ash onto the soil directly under the strings as excavation guides.',
        ],
      },
    ],
    typesList: [
      { name: 'Builder’s Square', description: 'Large timber/steel right-angle frame for quick local 90° checks.' },
      { name: '3–4–5 Tape Triangle', description: 'Reliable manual right-angle setup needing no expensive electronics.' },
      { name: 'Theodolite / Total Station', description: 'Precision optical/laser gear for large estates and multi-storey grids.' },
    ],
    characteristics: [
      'Profile boards survive trench digging so lines can be re-strung instantly for blockwork.',
      'Equal opposite sides alone only prove a parallelogram—equal diagonals prove a rectangle!',
    ],
    advantages: [
      'Eliminates costly tile waste, crooked ceilings, and misaligned doors later.',
    ],
    disadvantages: [
      'Using stretchy cloth tapes or sagging lines introduces cumulative dimensional drift.',
    ],
    table: {
      title: 'Setting-Out Tools & Accuracy Checks',
      headers: ['Tool / Method', 'Purpose', 'Best Scale'],
      rows: [
        ['Profile Boards & Pegs', 'Hold permanent string lines clear of trenches', 'All houses & blocks'],
        ['3–4–5 Tape Method', 'Establish exact 90° right angles', 'Small to medium plots'],
        ['Steel Measuring Tape', 'Accurate non-stretch length marking', 'All sites (prefer over cloth)'],
        ['Dumpy / Auto Level', 'Transfer uniform site datum height', 'Sloped or large sites'],
      ],
    },
    diagram: {
      title: 'Diagonal Check & Profile Boards Layout',
      ascii:
        '      [Profile]           [Profile]\n' +
        '       A ───────────────── B\n' +
        '       │  \\             /  │\n' +
        '       │    \\   AC=BD /    │   <- Equal diagonals\n' +
        '       │      \\     /      │      prove 90° square!\n' +
        '       │        \\ /        │\n' +
        '       D ───────────────── C\n' +
        '      (Extend boards 1.2 m outside trench edge)',
      description: 'Keeping boards outside trenches preserves strings; matching AC and BD confirms perfect squareness.',
    },
    workedExamples: [
      {
        problem: 'A rectangular classroom measures 9 m × 12 m. What exact diagonal distance should be measured if the building is set out square?',
        steps: [
          'Use Pythagoras: Diagonal = √(9² + 12²).',
          '9² + 12² = 81 + 144 = 225.',
          '√225 = 15.0 m.',
        ],
        answer: '15.00 m on both diagonals.',
      },
    ],
    keyPoints: [
      'Equal opposite sides can still be skewed—ALWAYS verify equal diagonals.',
      'Set profile boards ≥ 1.0 m outside trench excavation lines.',
      '3–4–5 (or 6–8–10) gives fast, accurate right angles with a steel tape.',
    ],
    topicSummary: 'Disciplined profile boards, 3-4-5 right angles, and equal diagonal checks ensure dead-square building foundations.',
    practiceQuestions: [
      { question: 'Why is checking BOTH diagonals necessary after measuring all four outer walls of a rectangle?', options: ['To estimate paint', 'Because equal opposite sides could still form a skewed parallelogram', 'To find roof slope', 'To weigh cement'], answer: 'Because equal opposite sides could still form a skewed parallelogram', explanation: 'Equal diagonals guarantee true 90° corners.' },
      { question: 'For a 6 m by 8 m room foundation, what must the exact diagonal measure?', options: ['9 m', '10 m', '12 m', '14 m'], answer: '10 m', explanation: '√(6² + 8²) = √100 = 10 m.' },
      { question: 'Why are timber profile boards positioned 1–1.5 m back outside the marked trench?', options: ['To save timber', 'So excavation does not disturb the string reference pegs', 'For shade', 'To hold rainwater'], answer: 'So excavation does not disturb the string reference pegs', explanation: 'Strings stay intact for footing and blockwork checks.' },
      { question: 'Which measuring tape material resists stretching errors best on sunny sites?', options: ['Cloth tape', 'Steel tape', 'Rubber band', 'Cotton twine'], answer: 'Steel tape', explanation: 'Steel retains stable length under tension.' },
      { question: 'The fixed front reference line preventing buildings from encroaching onto road setbacks is the:', options: ['Plinth line', 'Building line', 'Ridge line', 'Plumb line'], answer: 'Building line', explanation: 'Set by planning regulations.' },
      { question: 'Which optical instrument transfers uniform horizontal height benchmarks across uneven plots?', options: ['Hacksaw', 'Dumpy/Auto level', 'Cold chisel', 'Try square'], answer: 'Dumpy/Auto level', explanation: 'Sight-level telescopes read staff heights accurately.' },
    ],
  },
  {
    id: 'sss-building-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'First Term',
    order: 5,
    title: 'Excavation & Trench Timbering',
    summary: 'Digging foundation trenches, depth/width accuracy, soil collapse hazards, dewatering, and poling board/strut timbering arrangements.',
    readMinutes: 12,
    introduction:
      'Foundation trenches look harmless until saturated or sandy walls suddenly collapse, trapping workers in seconds. Proper excavation depth control, spoil placement, and temporary timber support (timbering) protect lives and keep trench bottoms firm and clean.',
    definitions: [
      { term: 'Trench Timbering (Shoring)', meaning: 'Temporary timber planks, walings, and struts fitted inside deep trenches to prevent soil sides from caving in.' },
      { term: 'Poling Board', meaning: 'Vertical timber boards placed against trench faces to restrain soil.' },
      { term: 'Waling', meaning: 'Horizontal timber beams clamping vertical poling boards together evenly.' },
      { term: 'Strut', meaning: 'Horizontal cross-timber wedged tightly between opposite walings or boards to transfer soil pressure across the trench.' },
      { term: 'Spoil Heap', meaning: 'Excavated earth stacked at least 1.0 m away from trench edges so its weight does not trigger wall collapse.' },
      { term: 'Dewatering', meaning: 'Pumping groundwater or rain out of flooded trenches into safe drainage channels before concreting.' },
    ],
    formulas: [
      { label: 'Spoil Volume Bulking Rule', expression: 'Loose Volume ≈ Bank (Excavated) Volume × 1.25 to 1.35', notes: 'Dug soil expands ~25–35% due to air voids; plan haulage trucks accordingly.' },
    ],
    notes: [
      'Never step or park heavy wheelbarrows right next to open trench rims—keep spoil heaps ≥ 1 m clear and barricade open pits at night.',
    ],
    sections: [
      {
        heading: 'Matching Timbering to Soil Stability',
        paragraphs: [
          'Firm cohesive laterite above ~1.2 m may only need wide-spaced open poling boards and struts. Moderately firm/granular soil needs closer boarding with horizontal walings. Loose running sand or waterlogged trenches require continuous close-boarded timbering (runners) driven tightly side-by-side.',
        ],
      },
      {
        heading: 'Levelling & Protecting Trench Bottoms',
        paragraphs: [
          'Finish the final 50 mm of hand digging just before concrete blinding so rain or drying wind does not soften or crack the natural bearing soil. Never backfill an over-dug trench with loose soft earth—use weak lean concrete blinding to restore level cleanly.',
        ],
      },
    ],
    typesList: [
      { name: 'Firm Soil Timbering', description: 'Open-spaced poling boards paired directly with struts.' },
      { name: 'Moderately Firm Soil', description: 'Vertical poling boards braced along horizontal walings + struts.' },
      { name: 'Loose / Wet Soil', description: 'Continuous close-boarded sheeting preventing flowing sand inflow.' },
    ],
    characteristics: [
      'Always cast blinding/concrete promptly once trench bottom passes inspection.',
      'Step trenches neatly on sloped plots rather than digging needlessly deep at the high end.',
    ],
    advantages: [
      'Timbering prevents fatal trench cave-ins and preserves sharp footing dimensions.',
    ],
    disadvantages: [
      'Improperly wedged struts slip free under rain vibration.',
    ],
    table: {
      title: 'Trench Timbering Components',
      headers: ['Component', 'Orientation', 'Structural Role'],
      rows: [
        ['Poling Board / Sheeting', 'Vertical', 'Touches earth directly; holds back loose soil'],
        ['Waling', 'Horizontal along trench', 'Distributes load across multiple boards'],
        ['Strut', 'Horizontal across width', 'Braces opposite sides against each other'],
        ['Wedge / Folding Wedges', 'Tapered lock', 'Tightens struts firmly without knocking walls'],
      ],
    },
    diagram: {
      title: 'Cross-Section of Timbered Trench',
      ascii:
        '      Ground Level     [Spoil >= 1 m back]\n' +
        '     ──────┐         ┌──────\n' +
        '   Earth   │┃══Strut══┃│  Earth\n' +
        '   Wall -> │┃  Waling ┃│ <- Poling Board\n' +
        '           │┃══Strut══┃│\n' +
        '           └──────────┘  Firm Bottom',
      description: 'Poling boards restrain faces, walings unite loads, and struts balance pressure across opposite banks.',
    },
    workedExamples: [
      {
        problem: 'A strip trench is 20 m long, 0.75 m wide, and 1.2 m deep. Calculate the in-situ (bank) volume of earth dug and the loose spoil volume assuming 30% bulking.',
        steps: [
          'Bank Volume = L × W × D = 20 × 0.75 × 1.2 = 18.0 m³.',
          'Loose Volume = 18.0 × 1.30 = 23.4 m³.',
        ],
        answer: '18.0 m³ bank volume; 23.4 m³ loose spoil volume.',
      },
    ],
    keyPoints: [
      'Keep excavated spoil heaps at least 1.0 m clear of trench rims.',
      'Always use poling boards, walings, and struts in deep, loose, or wet trenches.',
      'Trim over-dug trench bottoms with lean concrete—never loose soil.',
    ],
    topicSummary: 'Accurate trench levels, spoil clearance, dewatering, and proper timbering keep excavation safe and stable.',
    practiceQuestions: [
      { question: 'Which timbering member spans horizontally ACROSS the trench width to brace opposite walls?', options: ['Poling board', 'Strut', 'Lintel', 'Rafter'], answer: 'Strut', explanation: 'Struts transfer opposing horizontal earth pressures safely.' },
      { question: 'How far back from an open trench edge should excavated spoil soil be stacked?', options: ['Directly on the edge', 'At least 1.0 m clear', 'Inside the trench', '10 cm away'], answer: 'At least 1.0 m clear', explanation: 'Extra weight right at the rim triggers wall shear collapse.' },
      { question: 'A trench 10 m long × 0.6 m wide × 1.0 m deep yields what bank volume of earth?', options: ['3 m³', '6 m³', '10 m³', '16 m³'], answer: '6 m³', explanation: '10 × 0.6 × 1.0 = 6.0 m³.' },
      { question: 'What should be done if a trench is accidentally dug 100 mm too deep?', options: ['Fill back with loose dry leaves', 'Level with weak lean concrete blinding', 'Ignore and tilt wall', 'Pour loose sand only'], answer: 'Level with weak lean concrete blinding', explanation: 'Loose backfill settles unequally under building weight.' },
      { question: 'Which soil condition demands continuous close-boarded timbering?', options: ['Solid granite rock', 'Loose running sand or waterlogged ground', 'Dry stiff laterite (0.5 m)', 'Concrete slab'], answer: 'Loose running sand or waterlogged ground', explanation: 'Unconsolidated wet soil flows into open gaps immediately.' },
      { question: 'Why does excavated soil occupy more truck space than the hole it came from?', options: ['Rain dissolves it', 'Bulking—air pockets expand loose soil ~25–35%', 'Truck beds shrink', 'Cement is added'], answer: 'Bulking—air pockets expand loose soil ~25–35%', explanation: 'Breaking compacted subsoil introduces air voids.' },
    ],
  },
  {
    id: 'sss-building-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'First Term',
    order: 6,
    title: 'Foundations: Strip, Pad, Raft & Pile',
    summary: 'Design, selection criteria, and construction details for strip, stepped strip, pad, raft (mat), and deep pile foundations.',
    readMinutes: 13,
    introduction:
      'No single foundation suits every plot. A bungalow on firm Abeokuta laterite thrives on an economical strip footing, whereas a 6-storey apartment block on reclaimed Lagos lagoon sand requires deep reinforced concrete piles reaching firm strata underground.',
    definitions: [
      { term: 'Strip Foundation', meaning: 'A continuous horizontal ribbon of concrete cast under load-bearing walls on firm uniform soils.' },
      { term: 'Stepped Strip Foundation', meaning: 'A strip footing descending in flat steps along sloping ground to keep constant depth below grade without wasting concrete.' },
      { term: 'Pad (Isolated) Foundation', meaning: 'Individual square or rectangular concrete blocks supporting isolated reinforced concrete columns.' },
      { term: 'Raft (Mat) Foundation', meaning: 'A thick reinforced concrete slab covering the ENTIRE building footprint, spreading loads widely over weak or compressible soils.' },
      { term: 'Pile Foundation', meaning: 'Deep concrete, steel, or timber columns driven or bored down through weak upper layers to firm rock/sand or carrying load via skin friction.' },
      { term: 'Ground Beam', meaning: 'Reinforced concrete beam connecting pad footings or pile caps together at ground level to distribute wall loads evenly.' },
    ],
    formulas: [
      { label: 'Strip Footing Projection Rule', expression: 'Concrete Thickness ≥ Wall-to-Edge Projection (for plain concrete)', notes: 'For unreinforced concrete strip footings, thickness ≥ projection prevents diagonal shear cracking (45° load angle).' },
    ],
    notes: [
      'Deep piles are expensive but mandatory where weak peat/clay extends far beyond economical raft or strip depth.',
    ],
    sections: [
      {
        heading: 'Shallow vs. Deep Foundations',
        paragraphs: [
          'Shallow foundations (strip, wide strip, pad, raft) seat within ~1–3 m of ground level where reliable subsoil lies near the surface. Deep foundations (end-bearing piles, friction piles, caissons) bypass soft surface layers completely to engage strong deep strata or cumulative side friction.',
        ],
      },
      {
        heading: 'Choosing the Right Type on Nigerian Plots',
        paragraphs: [
          'Use plain/reinforced strip footings for bungalows and duplexes on dry laterite. Use pad footings + tie/ground beams for framed concrete column buildings. Choose a stiff reinforced raft on soft waterlogged clay or high water-table plots (e.g., coastal suburbs) for 2–4 storeys, and call geotechnical piling rigs for taller structures or marshland.',
        ],
      },
    ],
    typesList: [
      { name: 'Strip & Stepped Strip', description: 'Continuous footing under brick/block load-bearing walls.' },
      { name: 'Pad Foundation', description: 'Isolated reinforced concrete pads carrying single structural columns.' },
      { name: 'Raft Foundation', description: 'Full-footprint mat floating evenly over soft weak soils.' },
      { name: 'Pile Foundation', description: 'Deep driven/bored shafts bridging down to hard strata.' },
    ],
    characteristics: [
      'Stepped foundations overlap vertically by at least the footing thickness to avoid weak joints.',
      'Raft foundations resist differential settlement across variable soil pockets.',
    ],
    advantages: [
      'Matching foundation type to soil optimizes both structural safety and budget.',
    ],
    disadvantages: [
      'Piles need heavy specialized rigs and dynamic load testing; rafts require large rebar quantities.',
    ],
    table: {
      title: 'Selection Guide for Building Foundations',
      headers: ['Foundation Type', 'Soil Suitability', 'Typical Structure'],
      rows: [
        ['Strip Footing', 'Firm dry laterite/clay', 'Bungalows, boundary walls, small blocks'],
        ['Pad + Ground Beam', 'Firm/medium bearing soil', 'Framed column offices, plazas, schools'],
        ['Raft (Mat) Slab', 'Low bearing, soft uniform clay', '2–4 storey flats on marshy plots'],
        ['Pile + Pile Cap', 'Very weak deep silt/peat', 'High-rise towers, bridges, waterfront sites'],
      ],
    },
    diagram: {
      title: 'Four Core Foundation Profiles',
      ascii:
        '  Strip:   _| |_    Pad:    _| |_ (isolated)   Raft: |=========|\n' +
        '          |_____|          |_____|                   (full slab)\n' +
        '  Pile:   [Cap] == ║ ║ == (deep down through soft soil to rock)',
      description: 'Shallow types widen near surface; piles bypass soft strata entirely down to firm ground.',
    },
    workedExamples: [
      {
        problem: 'A 225 mm block wall sits centrally on a 675 mm wide plain concrete strip footing. What minimum concrete thickness satisfies the 45° shear rule?',
        steps: [
          'Projection on each side = (675 − 225) ÷ 2 = 450 ÷ 2 = 225 mm.',
          'Minimum plain concrete thickness = Projection = 225 mm (often rounded safely to 225–250 mm).',
        ],
        answer: 'Minimum concrete thickness = 225 mm.',
      },
    ],
    keyPoints: [
      'Strip = continuous under walls; Pad = under columns; Raft = entire footprint; Pile = deep shafts.',
      'Use stepped strip footings on sloped plots to save excavation and concrete.',
      'Plain concrete strip thickness must be ≥ side projection beyond wall face.',
    ],
    topicSummary: 'Choosing between strip, pad, raft, and pile foundations aligns structural load paths safely with actual ground conditions.',
    practiceQuestions: [
      { question: 'Which foundation spreads loads over the ENTIRE footprint of a building on soft uniform soil?', options: ['Isolated pad', 'Raft (mat) foundation', 'Narrow strip', 'Timber peg'], answer: 'Raft (mat) foundation', explanation: 'Raft slabs float evenly and reduce differential settlement.' },
      { question: 'A continuous ribbon of concrete beneath a load-bearing sandcrete block wall is a:', options: ['Pad footing', 'Strip foundation', 'Pile cap', 'Lintel'], answer: 'Strip foundation', explanation: 'Supports continuous wall lines efficiently.' },
      { question: 'Which foundation type is BEST suited for a 10-storey tower built on deep coastal marshland?', options: ['Plain strip', 'Brick plinth', 'Pile foundation', 'Shallow pad'], answer: 'Pile foundation', explanation: 'Piles transfer heavy loads past soft marsh down to hard strata.' },
      { question: 'Why is a stepped strip foundation chosen on a sloping hill plot?', options: ['To decorate walls', 'To maintain economical constant depth below slope grade', 'To trap water', 'To avoid concrete'], answer: 'To maintain economical constant depth below slope grade', explanation: 'Prevents needlessly deep trenches at the uphill corner.' },
      { question: 'Which individual reinforced block carries a single structural column?', options: ['Pad foundation', 'Strip footing', 'Waling', 'DPC'], answer: 'Pad foundation', explanation: 'Concentrates point load safely over soil.' },
      { question: 'A 225 mm wall rests centrally on an 825 mm wide plain strip. Minimum thickness equals:', options: ['150 mm', '225 mm', '300 mm', '600 mm'], answer: '300 mm', explanation: 'Projection = (825 − 225) ÷ 2 = 300 mm.' },
    ],
  },
  {
    id: 'sss-building-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'First Term',
    order: 7,
    title: 'Concrete Mix Ratios & Curing',
    summary: 'Constituents of concrete, standard nominal mix ratios (1:2:4, 1:3:6), water-cement ratio, slump test, compaction, and curing methods.',
    readMinutes: 14,
    introduction:
      'Concrete is the backbone of modern buildings—fluid enough to mould into any beam or slab, yet hard as stone once hydrated. Getting mix ratios, clean water, vibration, and 7–28 day curing right prevents crumbling honeycombed columns and tragic structural failures.',
    definitions: [
      { term: 'Concrete', meaning: 'A composite stone made of Portland cement (binder), fine aggregate (sharp sand), coarse aggregate (granite/gravel), and clean water.' },
      { term: 'Nominal Mix Ratio', meaning: 'Volumetric proportion written as Cement : Sand : Coarse Aggregate (e.g., 1:2:4 for structural beams/slabs).' },
      { term: 'Water–Cement (w/c) Ratio', meaning: 'Ratio of water mass to cement mass (~0.45–0.55 ideal); excess water weakens concrete drastically and causes shrinkage cracks.' },
      { term: 'Workability (Slump Test)', meaning: 'A cone test measuring how fluid fresh concrete is without segregation or bleeding.' },
      { term: 'Compaction (Vibration)', meaning: 'Expelling trapped air pockets using poker vibrators or tamping rods so concrete stays dense and honeycombing-free.' },
      { term: 'Curing', meaning: 'Keeping freshly cast concrete continuously moist (typically ≥ 7 days) so chemical hydration builds full design strength.' },
    ],
    formulas: [
      { label: 'Concrete Dry-to-Wet Volume Factor', expression: 'Dry Materials Volume ≈ 1.54 × Wet Concrete Volume', notes: 'Fine sand fills voids between granite stones, and water binds paste—dry volume shrinks ~35% when mixed.' },
    ],
    notes: [
      'Never use salty lagoon water, muddy pond water, or dirty oil-tainted water for structural concrete—it corrodes steel rebar rapidly!',
    ],
    sections: [
      {
        heading: 'Standard Nominal Mix Ratios',
        paragraphs: [
          '1:3:6 (Grade ~M10 / lean mix) suits trench blinding and non-structural mass footings. 1:2:4 (Grade ~M15/M20) is standard site nominal mix for reinforced concrete strip footings, ground slabs, lintels, beams, and suspended slabs. 1:1.5:3 (Grade ~M20/M25) delivers higher strength for heavily loaded columns and water tanks.',
        ],
      },
      {
        heading: 'Why Curing Is Non-Negotiable',
        paragraphs: [
          'Concrete does NOT gain strength by "drying out"—it hardens through hydration, a chemical reaction between cement and water. Hot Nigerian sun evaporates surface water within hours, halting hydration early. Covering slabs with wet burlap/hessian sacks, ponding water, or mist-spraying twice daily for at least 7 days (up to 28 days for full strength) can boost final strength by 40–60%.',
        ],
      },
    ],
    typesList: [
      { name: 'Portland Cement', description: 'Active chemical binder reacting with water (store dry off floor).' },
      { name: 'Sharp Sand (Fine Agg.)', description: 'Washed gritty river sand < 4.75 mm; avoid soft plaster sand.' },
      { name: 'Granite / Gravel (Coarse Agg.)', description: 'Clean crushed angular granite (12–20 mm) giving bulk strength.' },
    ],
    characteristics: [
      'Strong in compression (~20–30 MPa+) yet weak in tension—hence steel rebar carries tensile loads.',
      'Reaches ~65% strength by Day 7 and nominal full design strength by Day 28.',
    ],
    advantages: [
      'Fire-resistant, mouldable, durable, and locally sourced across Nigeria.',
    ],
    disadvantages: [
      'Adding extra water on site to make pouring "easier" ruins compressive strength silently.',
    ],
    table: {
      title: 'Common Structural Concrete Mix Ratios',
      headers: ['Nominal Ratio (C:S:G)', 'Typical Strength Class', 'Recommended Building Use'],
      rows: [
        ['1 : 4 : 8', 'Very lean', 'Site blinding / sub-base levelling'],
        ['1 : 3 : 6', 'Mass / lean (~M10)', 'Foundation trench blinding, oversite base'],
        ['1 : 2 : 4', 'Structural (~M15–M20)', 'Slabs, beams, lintels, strip footings'],
        ['1 : 1.5 : 3', 'High-strength (~M20–M25)', 'Columns, water tanks, heavy structural frames'],
      ],
    },
    diagram: {
      title: 'Concrete Strength Gain vs. Curing Time',
      ascii:
        '  Strength %\n' +
        '   100% |                  _______ (28 days Design Strength)\n' +
        '    65% |        ___---""" (7 days cured moist)\n' +
        '    40% |  _--"""  <- Uncured dries early & stays weak!\n' +
        '     0% +──┴────────┴────────┴──────► Days (1 -> 7 -> 28)',
      description: 'Keeping concrete continuously damp for 7–28 days drives hydration to full structural strength.',
    },
    workedExamples: [
      {
        problem: 'A small lintel needs 0.35 m³ of wet concrete using 1:2:4 mix. Calculate the dry volume of cement, sand, and granite required (bulking/shrinkage factor = 1.54).',
        steps: [
          'Total dry volume = 0.35 × 1.54 = 0.539 m³.',
          'Sum of parts = 1 + 2 + 4 = 7.',
          'Cement = (1/7) × 0.539 = 0.077 m³ (~2.2 bags of 50 kg cement, since 1 bag ≈ 0.035 m³).',
          'Sand = (2/7) × 0.539 = 0.154 m³.',
          'Granite = (4/7) × 0.539 = 0.308 m³.',
        ],
        answer: 'Cement ≈ 0.077 m³ (~2.2 bags), Sand ≈ 0.154 m³, Granite ≈ 0.308 m³.',
      },
    ],
    keyPoints: [
      'Concrete hardens by chemical HYDRATION—never by drying out.',
      'Standard structural mix: 1:2:4 (Cement : Sharp Sand : Granite).',
      'Always compact with vibrator/tamping rod and cure moist ≥ 7 days.',
    ],
    topicSummary: 'Accurate batching, controlled water-cement ratio, full compaction, and disciplined moist curing produce safe durable concrete.',
    practiceQuestions: [
      { question: 'In a 1:2:4 concrete mix, what does the "4" represent?', options: ['Water', 'Cement', 'Coarse aggregate (granite/gravel)', 'Plaster sand'], answer: 'Coarse aggregate (granite/gravel)', explanation: 'Ratio order is Cement : Fine Aggregate : Coarse Aggregate.' },
      { question: 'How does adding excessive water beyond the design ratio affect hardened concrete?', options: ['Doubles strength', 'Drastically weakens strength and increases cracking', 'Speeds curing', 'Prevents corrosion'], answer: 'Drastically weakens strength and increases cracking', explanation: 'Evaporated excess water leaves porous honeycombed voids.' },
      { question: 'Why is fresh concrete kept wet (cured) for at least 7 days after pouring?', options: ['To wash off cement', 'To allow continuous chemical hydration for design strength', 'To make it lighter', 'To turn it black'], answer: 'To allow continuous chemical hydration for design strength', explanation: 'Without moisture, cement stops reacting early.' },
      { question: 'Which test measures the workability / consistency of freshly mixed concrete on site?', options: ['Ring test', 'Slump test', 'Tensile bar test', 'Hardness test'], answer: 'Slump test', explanation: 'A 300 mm steel cone measures drop after lifting.' },
      { question: 'Approximately how many days does standard Portland cement concrete take to reach nominal full design strength?', options: ['1 day', '3 days', '10 days', '28 days'], answer: '28 days', explanation: 'Structural design grades reference 28-day cube strength.' },
      { question: 'Which concrete mix ratio is standard for lean trench blinding rather than reinforced beams?', options: ['1:3:6', '1:1:2', '1:1.5:3', '2:1:1'], answer: '1:3:6', explanation: 'Economical lean ratio ideal for blinding and non-structural mass fill.' },
    ],
  },
  {
    id: 'sss-building-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'First Term',
    order: 8,
    title: 'Sandcrete Blocks & Brick Properties',
    summary: 'Hollow vs solid sandcrete block sizes (150 mm, 225 mm), Nigerian NIS standards, burnt clay bricks, compression testing, and proper stacking/curing.',
    readMinutes: 12,
    introduction:
      'Sandcrete blocks form the walls of over 90% of residential and school buildings across Nigeria. Weak, crumbly, over-sanded blocks collapse under roof weight or crack rapidly—inspecting dimensions, mix ratios, curing, and ringing sound prevents buying substandard units.',
    definitions: [
      { term: 'Sandcrete Block', meaning: 'A moulded masonry unit formed from sharp sand, Portland cement (typically 1:6 to 1:8), and minimal water, compacted and cured.' },
      { term: 'Hollow Block', meaning: 'A block with two vertical air cavities reducing self-weight, saving mortar, and improving heat/sound insulation.' },
      { term: 'Solid Block', meaning: 'A dense block with zero cavities used for heavy load-bearing foundation plinths, soakaways, and damp zones.' },
      { term: 'Burnt Clay Brick', meaning: 'Rectangular clay units fired in kilns giving excellent strength, durability, and warm exposed architectural finish.' },
      { term: 'Frog', meaning: 'A shallow rectangular recess pressed into the top bed of a solid brick to key mortar strongly.' },
      { term: 'Water Absorption Test', meaning: 'Measuring how much water a dry block/brick absorbs in 24 hours to check porosity and rain resistance.' },
    ],
    formulas: [
      { label: 'Blocks Required per m² of Wall', expression: '≈ 10 blocks per m² (for 450 × 225 mm face + 10 mm mortar joint)', notes: 'Standard Nigerian block face = 450 mm × 225 mm ≈ 0.10 m²; add ~5–8% breakage/cutting allowance.' },
    ],
    notes: [
      'NIS (Nigerian Industrial Standard) 87 specifies quality targets for load-bearing sandcrete blocks—avoid blocks that crumble when dropped waist-high or scraped with a nail.',
    ],
    sections: [
      {
        heading: 'Standard Nigerian Sandcrete Block Sizes',
        paragraphs: [
          'Two main sizes dominate construction: 9-inch (450 × 225 × 225 mm) hollow blocks for external load-bearing walls and foundation plinths (often filled solid below DPC), and 6-inch (450 × 225 × 150 mm) blocks for non-load-bearing internal partition walls. Always buy blocks cured under water mist for at least 7 days before laying.',
        ],
      },
      {
        heading: 'Quick Site Quality Checks',
        paragraphs: [
          'Check square crisp edges and consistent shell thickness (≥ 35–40 mm for 225 mm hollow blocks). Tap two dry blocks lightly—a firm dense unit yields a crisp ringing tone, while weak sandy blocks sound dull and shed dust. Stack neatly on flat ground away from rain splash.',
        ],
      },
    ],
    typesList: [
      { name: '225 mm (9") Hollow Block', description: 'External walls, gable walls, and load-bearing storey walls.' },
      { name: '150 mm (6") Hollow Block', description: 'Light internal room partitions reducing dead slab loads.' },
      { name: '225 mm Solid / Filled Block', description: 'Foundation substructure plinths, septic tanks, retaining walls.' },
    ],
    characteristics: [
      'Proper sandcrete requires damp-earth consistency when compacted—too wet slumps out of moulds.',
      'Cavities lower heat transfer from hot midday sun into living rooms.',
    ],
    advantages: [
      'Rapid wall erection compared to small bricks (~10 blocks/m² vs ~50–60 bricks/m²).',
      'Readily manufactured locally across every Nigerian state.',
    ],
    disadvantages: [
      'Unregulated roadside makers often weaken mixes past 1:12, causing hazardous brittle walls.',
    ],
    table: {
      title: 'Common Masonry Units Compared',
      headers: ['Unit', 'Standard Size (mm)', 'Approx. Units / m²', 'Best Use'],
      rows: [
        ['9" Hollow Sandcrete', '450 × 225 × 225', '~10', 'External & load-bearing walls'],
        ['6" Hollow Sandcrete', '450 × 225 × 150', '~10', 'Internal partition walls'],
        ['9" Solid Sandcrete', '450 × 225 × 225', '~10', 'Substructure, septic tanks'],
        ['Standard Clay Brick', '215 × 102.5 × 65', '~60', 'Feature facades, arches, furnaces'],
      ],
    },
    diagram: {
      title: 'Standard 9-Inch Hollow Sandcrete Block',
      ascii:
        '       450 mm\n' +
        '   ┌───────────────┐\n' +
        '   │  ┌───┐ ┌───┐  │  225 mm wide\n' +
        '   │  │   │ │   │  │  (Two hollow cores)\n' +
        '   │  └───┘ └───┘  │\n' +
        '   └───────────────┘  Height = 225 mm',
      description: 'Two symmetric air cores reduce weight and heat transfer while maintaining shell bearing strength.',
    },
    workedExamples: [
      {
        problem: 'A room wall is 4.0 m long and 3.0 m high (no openings). Estimate how many standard 450 × 225 mm sandcrete blocks are needed including 5% breakage allowance.',
        steps: [
          'Wall Area = 4.0 × 3.0 = 12.0 m².',
          'Net blocks ≈ 12.0 × 10 = 120 blocks.',
          'Add 5% wastage: 120 × 1.05 = 126 blocks.',
        ],
        answer: 'Order approximately 126 blocks.',
      },
    ],
    keyPoints: [
      '9-inch (225 mm) for external/load-bearing walls; 6-inch (150 mm) for internal partitions.',
      'Roughly 10 standard sandcrete blocks cover 1 m² of wall area.',
      'Always verify crisp edges, ≥ 7-day curing, and ringing sound before accepting delivery.',
    ],
    topicSummary: 'Specifying true dimensions, adequate cement ratios, and proper curing ensures strong durable sandcrete walls.',
    practiceQuestions: [
      { question: 'What is the nominal size of a standard Nigerian 9-inch sandcrete block?', options: ['200 × 100 × 65 mm', '450 × 225 × 225 mm', '600 × 300 × 300 mm', '300 × 150 × 100 mm'], answer: '450 × 225 × 225 mm', explanation: 'Standard length 450 mm, height 225 mm, thickness 225 mm.' },
      { question: 'Which block size is normally chosen for non-load-bearing internal room partitions?', options: ['225 mm solid', '150 mm (6-inch) hollow', '450 mm thick block', 'Burnt refractory brick'], answer: '150 mm (6-inch) hollow', explanation: 'Reduces dead weight on slabs and preserves interior floor space.' },
      { question: 'Approximately how many 450 × 225 mm sandcrete blocks cover 1 m² of wall?', options: ['4', '10', '25', '60'], answer: '10', explanation: 'Each block face plus mortar occupies ~0.10 m².' },
      { question: 'What is the purpose of the hollow cores in a sandcrete block?', options: ['Make walls weaker', 'Reduce weight, save mortar, and insulate heat/sound', 'Store electrical water pipes', 'Hide cracks'], answer: 'Reduce weight, save mortar, and insulate heat/sound', explanation: 'Air cavities lighten handling and lower thermal gain.' },
      { question: 'A 5 m × 3 m solid wall (15 m²) needs roughly how many blocks (excluding waste)?', options: ['75', '100', '150', '300'], answer: '150', explanation: '15 m² × 10 blocks/m² = 150 blocks.' },
      { question: 'What quick site sound suggests a sandcrete block is weak and under-cemented?', options: ['Clear sharp ring', 'Dull thud and crumbling edges', 'High metallic chime', 'No echo'], answer: 'Dull thud and crumbling edges', explanation: 'Poor compaction and low cement produce friable dull blocks.' },
    ],
  },
];
