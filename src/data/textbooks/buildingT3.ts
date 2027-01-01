import type {ExtraSubjectTopic} from '../../types';

export const BUILDING_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-building-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'Third Term',
    order: 17,
    title: 'Roofing & Drainage',
    summary: 'Gutters, downpipes, flashing at chimneys/parapets, stormwater apron channels, soakaway pits, and preventing erosion around foundations.',
    readMinutes: 12,
    introduction:
      'Tropical Nigerian downpours dump huge torrents off a single house roof in minutes. Without sized gutters, downpipes, watertight flashing, and concrete apron drains, cascading water undermines foundations and floods ground floors.',
    definitions: [
      { term: 'Eaves Gutter', meaning: 'Half-round or box PVC/aluminium channel fixed under roof eaves at a gentle fall to collect runoff.' },
      { term: 'Downpipe', meaning: 'Vertical pipe guiding rainwater cleanly from eaves gutter into surface apron channels or rainwater tanks.' },
      { term: 'Flashing', meaning: 'Corrosion-resistant aluminium/lead strip sealed where a roof sheet meets a parapet wall or chimney to block leaks.' },
      { term: 'Apron (Perimeter Drain)', meaning: 'Concrete walkway sloped gently away from building walls discharging into lined stormwater drains.' },
      { term: 'Gutter Fall (Gradient)', meaning: 'Slight downward slope (~1:200 to 1:400) helping collected rainwater flow briskly toward downpipes without stagnating.' },
      { term: 'Rainwater Harvesting', meaning: 'Directing filtered roof runoff via downpipes into covered storage tanks for washing, flushing, and dry-season gardens.' },
    ],
    formulas: [
      { label: 'Roof Runoff Flow Estimate', expression: 'Q (L/s) ≈ (Rainfall intensity mm/hr × Roof Plan Area m²) ÷ 3,600', notes: 'Intense tropical storms often exceed 75–100 mm/hr—size gutters generously and fit leaf guards.' },
    ],
    notes: [
      'Always install simple wire leaf screens at downpipe inlets so dried mango/palm leaves do not choke pipes and trigger overflow leaks.',
    ],
    sections: [
      {
        heading: 'Where Most Roof Leaks Happen',
        paragraphs: [
          'Over 80% of ceiling stains start NOT in open sheet spans, but at junctions: parapet-wall joints missing stepped flashing, loose ridge caps, unsealed solar-panel brackets, or overflowing gutters backing water into fascia soffits.',
        ],
      },
      {
        heading: 'Keeping Foundation Soil Dry',
        paragraphs: [
          'Discharge downpipes onto splash blocks or paved concrete channels leading away from plinth walls to street storm drains or recharge soakaways—never dump concentrated roof torrents straight into bare soil beside strip footings.',
        ],
      },
    ],
    typesList: [
      { name: 'uPVC Half-Round Gutter', description: 'Lightweight, rustproof, clip-fit brackets for residential homes.' },
      { name: 'Aluminium Box Gutter', description: 'High-capacity seamless look suited for wide schools and halls.' },
      { name: 'Apron Concrete Channel', description: 'External base protection against splash erosion.' },
    ],
    characteristics: [
      'Proper flashing tucks into a chased mortar groove (reglet) AND laps over roof ridges.',
      'Gentle gutter fall stops stagnant mosquito-breeding puddles.',
    ],
    advantages: [
      'Extends foundation lifespan and harvests thousands of litres of free clean water each rainy season.',
    ],
    disadvantages: [
      'Zero gutter maintenance causes mosquito pools, rusted brackets, and stained exterior walls.',
    ],
    table: {
      title: 'Roof Drainage Components & Common Faults',
      headers: ['Component', 'Recommended Detail', 'Prevented Fault'],
      rows: [
        ['Eaves Gutter', 'Fall ~1:200 toward outlet', 'Stagnant pools & mosquitoes'],
        ['Parapet Flashing', 'Embedded into wall + sealant', 'Seepage down interior wall'],
        ['Downpipe Splash Block', 'Discharges ≥ 1.0 m from plinth', 'Foundation washout & cracking'],
        ['Wire Leaf Guard', 'Fits over downpipe shoe', 'Blockage during peak storm'],
      ],
    },
    diagram: {
      title: 'Complete Roof-to-Drain Rainwater Path',
      ascii:
        '      \\\\ Roof Sheet\n' +
        '       \\\\___ [Gutter + Leaf Guard] (1:200 fall)\n' +
        '            ║\n' +
        '            ║ Downpipe\n' +
        '            ╚══► [Splash Block / Apron] ──► Street Drain / Tank',
      description: 'Capturing water continuously from ridge to drain shields walls and foundations from erosion.',
    },
    workedExamples: [
      {
        problem: 'A 100 m² house roof catches a heavy 72 mm/hr storm. Estimate approximate peak runoff entering gutters in litres per second.',
        steps: [
          'Q = (72 × 100) ÷ 3,600 = 7,200 ÷ 3,600 = 2.0 litres/second.',
          'Multiply × 60 s = 120 L/minute rushing into downpipes!',
        ],
        answer: '2.0 L/s (120 L/min) — split across at least two downpipes cleanly.',
      },
    ],
    keyPoints: [
      'Fit flashing wherever sloping roofs butt against vertical walls or chimneys.',
      'Slope gutters gently (~1:200) toward outlets with leaf guards fitted.',
      'Always channel downpipe water well clear of foundation soil.',
    ],
    topicSummary: 'Effective flashing, sized gutters, downpipes, and apron channels protect structures from Nigeria’s intense tropical rainfall.',
    practiceQuestions: [
      { question: 'What metal strip seals the leak-prone joint where a sloping roof meets a vertical parapet wall?', options: ['Hardcore', 'Flashing', 'Wall plate', 'DPC'], answer: 'Flashing', explanation: 'Directs rainwater flowing down walls back onto roof sheets.' },
      { question: 'Why should eaves gutters slope slightly (~1:200) instead of hanging completely flat?', options: ['For decoration', 'To ensure smooth runoff and prevent mosquito-breeding pools', 'To save PVC', 'To slow down rain'], answer: 'To ensure smooth runoff and prevent mosquito-breeding pools', explanation: 'Gravity keeps gutters drained dry after storms.' },
      { question: 'What happens if downpipes discharge water straight onto bare earth against a strip foundation?', options: ['Increases bearing strength', 'Softens and washes out subsoil causing cracks/settlement', 'Saves cement', 'Improves paint'], answer: 'Softens and washes out subsoil causing cracks/settlement', explanation: 'Splash blocks and concrete aprons keep plinth soil firm.' },
      { question: 'At 72 mm/hr rain on a 50 m² roof, peak runoff equals:', options: ['0.5 L/s', '1.0 L/s', '5.0 L/s', '12.0 L/s'], answer: '1.0 L/s', explanation: '(72 × 50) ÷ 3,600 = 1.0 L/s.' },
      { question: 'Which low-cost fitting stops fallen leaves from choking vertical downpipes?', options: ['Spirit level', 'Wire leaf guard/strainer', 'Mortice lock', 'Lintel bar'], answer: 'Wire leaf guard/strainer', explanation: 'Blocks debris before it enters elbows.' },
      { question: 'Redirecting clean roof runoff into covered storage tanks is called:', options: ['Dewatering', 'Rainwater harvesting', 'Blinding', 'Rendering'], answer: 'Rainwater harvesting', explanation: 'Supplies useful non-potable water during dry spells.' },
    ],
  },
  {
    id: 'sss-building-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'Third Term',
    order: 18,
    title: 'Plastering, Rendering & Floor Finishes',
    summary: 'Internal plastering vs external rendering, scratch/float coats, screeding, ceramic/porcelain tiling, terrazzo, POP ceilings, and curing.',
    readMinutes: 12,
    introduction:
      'Finishes turn raw grey sandcrete blocks and rough slabs into hygienic, attractive, weather-sealed rooms. Skipping surface wetting or proper mortar keys leads to hollow drummy plaster and popping floor tiles within months.',
    definitions: [
      { term: 'Plastering', meaning: 'Applying smooth cement-sand (or gypsum) coating to INTERNAL walls and ceilings ready for paint.' },
      { term: 'Rendering', meaning: 'Applying stronger weatherproof cement-sand coating (~1:4–1:5) to EXTERNAL exposed walls.' },
      { term: 'Scratch Key', meaning: 'Comb-like shallow grooves scored into a first coat before drying so the finishing coat locks mechanically.' },
      { term: 'Floor Screed', meaning: 'A 25–40 mm levelled cement-sand topping laid over structural concrete slab to receive tiles, vinyl, or carpet.' },
      { term: 'Terrazzo', meaning: 'Decorative polished floor finish mixing marble/granite chips in tinted cement ground smooth with diamond stones.' },
      { term: 'POP Ceiling', meaning: 'Plaster of Paris gypsum boards/mouldings suspended beneath roofs to insulate heat and conceal cables.' },
    ],
    formulas: [
      { label: 'Ideal Plaster Coat Thickness', expression: 'Internal: 12–15 mm | External render: 15–20 mm (two coats)', notes: 'Applying >20 mm in a single heavy layer sags and develops map-cracking.' },
    ],
    notes: [
      'Always hack smooth concrete beams/columns lightly and dash cement slurry ("spatterdash") before plastering so mortar grips permanently.',
    ],
    sections: [
      {
        heading: 'Preventing Hollow ("Drummy") Plaster & Popped Tiles',
        paragraphs: [
          'Tap finished walls with a knuckle: a solid thud means firm bond; a hollow drum sound reveals debonded plaster trapped over dry dust. Dampen block walls first, cure plaster softly for 3–5 days, and notch adhesive evenly beneath floor tiles with small expansion joints (2–3 mm spacers).',
        ],
      },
      {
        heading: 'Choosing Floor Finishes by Room',
        paragraphs: [
          'Use matte anti-slip ceramic tiles in wet bathrooms/kitchens to stop falls; hard vitrified porcelain tiles in busy lounges/hallways; terrazzo in durable school corridors; and cushioned vinyl or treated wood in calm dry bedrooms.',
        ],
      },
    ],
    typesList: [
      { name: 'External Rendering (1:4–1:5)', description: 'Protects masonry blocks from driving rain and salt.' },
      { name: 'Internal Plaster (1:6)', description: 'Smooth interior substrate for emulsion/silk paint.' },
      { name: 'Porcelain / Ceramic Tiles', description: 'Low-maintenance washable hygienic floors.' },
    ],
    characteristics: [
      'Screeds require clean damp concrete base plus slurry bond to avoid curling edges.',
      'Smooth glazed tiles become dangerously slippery when wet.',
    ],
    advantages: [
      'Well-trowelled finishes make cleaning effortless and boost building value enormously.',
    ],
    disadvantages: [
      'Applying overly rich 1:2 plaster externally creates fine spider-web shrinkage craze cracks.',
    ],
    table: {
      title: 'Common Room Finishes Selection Guide',
      headers: ['Room / Area', 'Recommended Floor', 'Key Reason'],
      rows: [
        ['Bathroom / Kitchen', 'Matte textured ceramic tile', 'Slip-resistant & waterproof'],
        ['Living Room / Lobby', 'Vitrified porcelain / marble', 'Scratch-proof polished elegance'],
        ['School Hallway', 'Terrazzo / hard granite tile', 'Withstands heavy foot abrasion'],
        ['Garage / Workshop', 'Trowelled hardened concrete', 'Oil/impact resistant, low cost'],
      ],
    },
    diagram: {
      title: 'Two-Coat External Wall Rendering Build-Up',
      ascii:
        '   [Block Wall]  -> lightly dampened\n' +
        '   │░░░ 1st Coat (Scratch key, 10 mm, 1:4)\n' +
        '   │▒▒▒ 2nd Coat (Finish smooth, 8 mm, 1:4/1:5)\n' +
        '   │═══ Exterior Weatherproof Paint',
      description: 'Two thin keyed coats resist cracking and sagging far better than one thick slab.',
    },
    workedExamples: [
      {
        problem: 'A bedroom floor measures 4.0 m × 3.5 m. How many boxes of 600 × 600 mm tiles (each box covers 1.44 m²) are needed including 10% cutting waste?',
        steps: [
          'Floor area = 4.0 × 3.5 = 14.0 m².',
          'Add 10% waste: 14.0 × 1.10 = 15.4 m².',
          'Boxes = 15.4 ÷ 1.44 ≈ 10.69 → round UP to 11 whole boxes.',
        ],
        answer: 'Order 11 boxes of tiles.',
      },
    ],
    keyPoints: [
      'Plastering = interior; Rendering = exterior weather coat.',
      'Score scratch keys and dampen surfaces to avoid hollow debonded coats.',
      'Use matte anti-slip tiles inside wet bathrooms and kitchens.',
    ],
    topicSummary: 'Surface keying, controlled thin coats, curing, and room-matched tiles ensure long-lasting crisp interior and exterior finishes.',
    practiceQuestions: [
      { question: 'What distinguishes rendering from plastering in building construction?', options: ['Rendering uses paint only', 'Rendering coats exterior exposed walls; plastering coats interior walls', 'Plastering uses granite boulders', 'They are opposite directions on a roof'], answer: 'Rendering coats exterior exposed walls; plastering coats interior walls', explanation: 'External render uses richer weatherproof cement ratio.' },
      { question: 'Why are grooves scratched into a first plaster coat before applying the final coat?', options: ['To waste mortar', 'To form a mechanical key so the top coat bonds firmly', 'To reduce thickness', 'To speed rain entry'], answer: 'To form a mechanical key so the top coat bonds firmly', explanation: 'Prevents hollow drummy separation.' },
      { question: 'Which floor tile finish is SAFEST for wet shower/bathroom floors?', options: ['High-gloss mirror polish', 'Matte textured anti-slip tile', 'Waxed marble', 'Wet painted wood'], answer: 'Matte textured anti-slip tile', explanation: 'Micro-texture keeps wet grip traction.' },
      { question: 'A 12 m² floor uses 10% extra waste allowance. Total tiled area to order equals:', options: ['12.0 m²', '13.2 m²', '14.4 m²', '22.0 m²'], answer: '13.2 m²', explanation: '12 × 1.10 = 13.2 m².' },
      { question: 'What hollow knuckle-tap sound signals a poorly bonded plaster patch?', options: ['Sharp solid thud', 'Drummy hollow echo', 'Metallic ring', 'No sound'], answer: 'Drummy hollow echo', explanation: 'Air gap formed behind dry un-keyed mortar.' },
      { question: 'Why should smooth concrete columns be hacked and dashed with cement slurry prior to plastering?', options: ['To add beauty', 'Smooth oil-coated concrete otherwise sheds plaster sheets', 'To cool rooms', 'To remove rebar'], answer: 'Smooth oil-coated concrete otherwise sheds plaster sheets', explanation: 'Roughening + spatterdash ensures solid adhesion.' },
    ],
  },
  {
    id: 'sss-building-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'Third Term',
    order: 19,
    title: 'Drainage, Septic Tanks & Soakaways',
    summary: 'Foul vs stormwater drainage, inspection chambers, pipe gradients, septic tank anaerobic digestion, and soakaway pit distance from boreholes.',
    readMinutes: 13,
    introduction:
      'Safe waste disposal protects whole neighbourhoods from cholera, typhoid, and contaminated boreholes. Properly sloped drain pipes, airtight inspection chambers, and correctly distanced septic tanks turn sewage safely back into clear filtered ground moisture.',
    definitions: [
      { term: 'Foul Drainage', meaning: 'Wastewater carrying sewage from toilets (soil water) and baths/sinks (waste/grey water).' },
      { term: 'Stormwater Drainage', meaning: 'Clean rainwater runoff from roofs and paved yards routed separately from sewage.' },
      { term: 'Inspection Chamber (Manhole)', meaning: 'Covered brick/concrete box positioned at bends, junctions, and straight runs enabling rodding access if pipes block.' },
      { term: 'Septic Tank', meaning: 'Two-chamber watertight underground tank where anaerobic bacteria break down solid sewage into settled sludge and clearer liquid effluent.' },
      { term: 'Soakaway Pit', meaning: 'Perforated un-rendered pit filled with broken stones receiving clearer septic tank effluent to percolate safely into subsoil.' },
      { term: 'Water Seal (Trap)', meaning: 'U-bend pipe under sinks/toilets retaining clean water to block foul smelly sewer gases from entering rooms.' },
    ],
    formulas: [
      { label: 'Standard Drain Pipe Slope (100 mm PVC)', expression: 'Gradient ≈ 1 : 40 to 1 : 60 (≈ 20–25 mm fall per metre)', notes: 'Too flat leaves solids stranded; too steep runs water past solids leaving dry blockages!' },
    ],
    notes: [
      'CRITICAL HEALTH RULE: Keep septic tanks and soakaway pits at least 15–30 m away from (and downhill of!) any drinking-water well or borehole.',
    ],
    sections: [
      {
        heading: 'How a Septic Tank Works',
        paragraphs: [
          'Raw toilet sewage enters the FIRST larger chamber (~2/3 volume), where heavy solids sink as sludge and fats/scum float safely at the top. A submerged baffle/T-pipe lets only middle clarified liquid flow into the second chamber for further settling, before discharging gently to the stone-packed soakaway pit.',
        ],
      },
      {
        heading: 'Placement of Inspection Chambers',
        paragraphs: [
          'Fit inspection chambers at every change of pipe direction, every change of gradient, every pipe junction, and every 12–15 m along straight runs so flexible drain rods can clear blockages cleanly without smashing concrete floors.',
        ],
      },
    ],
    typesList: [
      { name: 'Septic Tank (Watertight)', description: 'Screeded solid walls holding anaerobic digestion safely.' },
      { name: 'Soakaway Pit (Pervious)', description: 'Honeycombed openings letting effluent drain into sandy earth.' },
      { name: 'Grease Trap', description: 'Kitchen pipe box catching cooking oil before it clogs soakaways.' },
    ],
    characteristics: [
      'Never connect kitchen oil directly or rainwater roofs straight into a septic tank.',
      'Desludge septic tanks periodically (every 2–5 years) using licensed vacuum tankers.',
    ],
    advantages: [
      'Safe off-grid sewage handling where public municipal sewers are absent.',
    ],
    disadvantages: [
      'Soakaways perform poorly in tight flooded clay soils—drain fields or biodigesters may be required.',
    ],
    table: {
      title: 'Septic Tank vs. Soakaway Pit',
      headers: ['Feature', 'Septic Tank', 'Soakaway Pit'],
      rows: [
        ['Walls / Floor', 'Fully watertight plastered concrete', 'Perforated / honeycombed open bottom'],
        ['Main Process', 'Anaerobic settling & digestion', 'Subsoil filtration & percolation'],
        ['Accepts Rainwater?', 'NEVER (washes out sludge)', 'Separate storm soakaway only'],
        ['Safe Borehole Distance', '≥ 15–30 m downhill', '≥ 15–30 m downhill'],
      ],
    },
    diagram: {
      title: 'Residential Foul Drainage Flow',
      ascii:
        '  WC / Sink ─[Trap]─► [IC] ──(1:40)──► [ Septic Tank: Ch1 | Ch2 ] ──► [Soakaway]\n' +
        '                                     (Watertight / Sludge settles)   (Stone fill / drains)',
      description: 'Traps block smell, inspection chambers clear jams, tanks digest solids, soakaways filter effluent.',
    },
    workedExamples: [
      {
        problem: 'A 100 mm foul drain pipe runs 12 m straight from an inspection chamber to a septic tank at a slope of 1:40. How much lower is the outlet end than the inlet?',
        steps: [
          'Total fall = Distance ÷ Gradient denominator = 12 m ÷ 40 = 0.30 m.',
          '0.30 m = 300 mm lower at the septic tank inlet.',
        ],
        answer: '300 mm (0.30 m) vertical drop.',
      },
    ],
    keyPoints: [
      'Keep septic tanks & soakaways ≥ 15–30 m away and downhill from drinking boreholes.',
      'Slope 100 mm foul pipes at ~1:40 to 1:60 (neither too flat nor overly steep).',
      'Fit inspection chambers at bends, junctions, and straight runs.',
    ],
    topicSummary: 'Properly sloped foul drains, traps, watertight septic tanks, and safe borehole setbacks protect community health.',
    practiceQuestions: [
      { question: 'What is the minimum safe horizontal distance typically kept between a soakaway pit and a drinking borehole?', options: ['1 m', '3 m', '15–30 m (downhill)', 'No limit'], answer: '15–30 m (downhill)', explanation: 'Prevents dangerous faecal bacteria contaminating groundwater.' },
      { question: 'Which fitting under sinks and WCs retains a water seal to block foul sewer gases?', options: ['Trap (U-bend)', 'Elbow', 'Reducer', 'Gate valve'], answer: 'Trap (U-bend)', explanation: 'Standing clean water stops odour rising into rooms.' },
      { question: 'Why should roof rainwater NEVER be routed into a household septic tank?', options: ['Rainwater tastes salty', 'Heavy storm flow flushes undigested sludge into and clogs the soakaway', 'It raises pH too high', 'Pipes shrink'], answer: 'Heavy storm flow flushes undigested sludge into and clogs the soakaway', explanation: 'Destroys settling time and floods the tank.' },
      { question: 'At a 1:40 gradient over an 8 m drain run, the outlet sits how much lower than the inlet?', options: ['50 mm', '100 mm', '200 mm', '400 mm'], answer: '200 mm', explanation: '8,000 mm ÷ 40 = 200 mm drop.' },
      { question: 'Why are septic tank walls plastered watertight while soakaway pit walls have gaps?', options: ['Cost saving only', 'Tanks retain liquid for digestion; soakaways let filtered liquid seep out', 'Soakaways hold concrete', 'Tanks absorb rainwater'], answer: 'Tanks retain liquid for digestion; soakaways let filtered liquid seep out', explanation: 'Opposite hydraulic functions.' },
      { question: 'Where should inspection chambers (manholes) be placed along a building drain run?', options: ['Only under bedrooms', 'At bends, junctions, and straight intervals for rodding', 'Inside roof spaces', 'Next to water tanks'], answer: 'At bends, junctions, and straight intervals for rodding', explanation: 'Gives easy maintenance access for clearing blockages.' },
    ],
  },
  {
    id: 'sss-building-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'Third Term',
    order: 20,
    title: 'Plumbing & Cold-Water Supply Basics',
    summary: 'Overhead tank gravity systems, PPR/uPVC pipes, gate/stop/check valves, pressure testing, and coordinating plumbing sleeves before casting slabs.',
    readMinutes: 12,
    introduction:
      'Clean pressurized water inside kitchens and bathrooms relies on gravity-fed overhead tanks, properly fused PPR or solvent-welded PVC lines, and smart shut-off valves. Testing pipes BEFORE burying them under expensive wall tiles saves disastrous leak excavations.',
    definitions: [
      { term: 'Direct Supply', meaning: 'Mains pipe feeds taps straight from street pressure (rarely steady 24/7 in many towns).' },
      { term: 'Indirect (Overhead Tank) System', meaning: 'Borehole/mains pumps water up to an elevated storage tank feeding taps quietly by steady gravity.' },
      { term: 'PPR Pipe', meaning: 'Polypropylene Random Copolymer heat-fused plastic pipe ideal for hot/cold pressurized interior lines.' },
      { term: 'Non-Return (Check) Valve', meaning: 'A one-way valve preventing stored overhead tank water from flowing backwards down into the borehole.' },
      { term: 'Stopcock / Gate Valve', meaning: 'Isolating valve shutting off water to a whole bathroom or building during repairs.' },
      { term: 'Hydrostatic Head', meaning: 'Water pressure generated purely by vertical height (elevation) of the overhead tank above a tap.' },
    ],
    formulas: [
      { label: 'Gravity Water Pressure Rule', expression: 'P (kPa) ≈ 9.81 × h (metres head)   [≈ 0.1 bar per metre height]', notes: 'Raising a tank 10 m above a shower gives ~1 bar (~100 kPa) comfortable flow pressure.' },
    ],
    notes: [
      'ALWAYS pressure-test concealed PPR/PVC lines with pumped water and hold for 24 hours BEFORE plastering walls or laying floor tiles!',
    ],
    sections: [
      {
        heading: 'Designing Reliable Nigerian Home Water Supply',
        paragraphs: [
          'Combine a sturdy steel/concrete tank stand (raising tank base ≥ 3–5 m above upper-floor showerheads for good flow), float switch protecting borehole pumps from dry running/overflow, and individual isolating valves per bathroom so one leaking tap never shuts down the entire house.',
        ],
      },
      {
        heading: 'Core Pipe Fitting Discipline',
        paragraphs: [
          'Cut PPR ends squarely with shears, heat briefly on clean fusion dies, push straight without twisting, and wait to cool. Wrap PTFE thread tape neatly clockwise onto threaded brass adapters. Always place pipe sleeves through beams/slabs before concrete pouring—never chisel structural beams afterwards!',
        ],
      },
    ],
    typesList: [
      { name: 'PPR Heat-Fused Pipe', description: 'Zero-glue leak-free joints rated for hot & cold water.' },
      { name: 'uPVC Pressure Pipe', description: 'Affordable borehole riser & external yard distribution lines.' },
      { name: 'Multi-Layer / PEX', description: 'Flexible modern tubing reducing elbow fittings.' },
    ],
    characteristics: [
      'Gravity pressure depends solely on vertical height difference—not tank width.',
      'Separate hot and cold lines need insulated spacing inside chases.',
    ],
    advantages: [
      'Overhead storage guarantees steady water supply during power outages.',
    ],
    disadvantages: [
      'Placing an overhead tank too low directly on the concrete roof gives weak dribbling upstairs showers.',
    ],
    table: {
      title: 'Common Plumbing Valves & Roles',
      headers: ['Valve Type', 'Symbol / Action', 'Typical Location'],
      rows: [
        ['Gate / Ball Valve', 'On / off isolation', 'Tank outlet & bathroom branch'],
        ['Non-Return (Check) Valve', 'One-way flow only', 'Pump rising main line'],
        ['Float (Ballcock) Valve', 'Auto-closes when full', 'Inside storage tank / WC cistern'],
        ['Angle Stop Valve', 'Local appliance shut-off', 'Under washbasin / WC supply'],
      ],
    },
    diagram: {
      title: 'Indirect Overhead Tank Gravity System',
      ascii:
        '      [Overhead Tank] ──[Float]── (height h)\n' +
        '         ▲      │ [Gate Valve]\n' +
        '   [Check]      ▼ (Pressure P ≈ 0.1 bar/m)\n' +
        '     │       [Shower / Basin / WC]',
      description: 'Elevation height h drives quiet reliable water flow throughout the home.',
    },
    workedExamples: [
      {
        problem: 'An overhead tank base sits 6.0 m vertically above a ground-floor kitchen tap. Estimate static water pressure at the tap in kPa and bar.',
        steps: [
          'P = ρ × g × h ≈ 9.81 × 6.0 ≈ 58.9 kPa.',
          'Since 100 kPa = 1 bar → 58.9 ÷ 100 ≈ 0.59 bar.',
        ],
        answer: 'Approx. 59 kPa (0.59 bar).',
      },
    ],
    keyPoints: [
      'Pressure-test concealed wall/floor pipes BEFORE plastering or tiling.',
      'Install check valves on borehole risers and shut-off valves per bathroom.',
      'Never chisel structural beams later—embed pipe sleeves before concreting.',
    ],
    topicSummary: 'Proper tank height, fused PPR joints, smart valves, and pre-tile pressure tests keep plumbing dry and dependable.',
    practiceQuestions: [
      { question: 'Which valve prevents overhead tank water from draining backwards down a borehole pump line?', options: ['Angle valve', 'Non-return (check) valve', 'Float valve', 'Mixer tap'], answer: 'Non-return (check) valve', explanation: 'Allows upward pumping only.' },
      { question: 'If a water tank stands 10 m vertically above a tap, approximate static pressure equals:', options: ['0.1 bar', '1.0 bar (~100 kPa)', '5.0 bar', '10.0 bar'], answer: '1.0 bar (~100 kPa)', explanation: 'P ≈ 9.81 × 10 ≈ 98 kPa ≈ 1 bar.' },
      { question: 'Why should concealed PPR pipes be pressure-tested BEFORE tiling or plastering?', options: ['To heat water', 'To catch pinhole leaks before they ruin expensive finishes', 'To clean cement', 'To measure height'], answer: 'To catch pinhole leaks before they ruin expensive finishes', explanation: 'Repairing behind finished marble costs many times more.' },
      { question: 'Which plastic pipe type is joined by thermal heat fusion rather than solvent glue?', options: ['PPR pipe', 'Clay drain pipe', 'Bamboo', 'Paper conduit'], answer: 'PPR pipe', explanation: 'Creates a homogeneous leak-free welded joint.' },
      { question: 'What automatic device inside a storage tank stops water overflowing once full?', options: ['Check valve', 'Float (ballcock) valve / switch', 'Tee reducer', 'Trap'], answer: 'Float (ballcock) valve / switch', explanation: 'Buoyant float cuts flow at top level.' },
      { question: 'Best practice for passing plumbing pipes through concrete beams or slabs is to:', options: ['Hammer large holes later', 'Place PVC sleeves inside formwork BEFORE casting concrete', 'Leave exposed outside windows', 'Cut main steel rebar'], answer: 'Place PVC sleeves inside formwork BEFORE casting concrete', explanation: 'Protects beam strength and rebar cover.' },
    ],
  },
  {
    id: 'sss-building-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'Third Term',
    order: 21,
    title: 'Electrical Conduit Coordination',
    summary: 'First-fix PVC conduits inside block walls and slabs, back-box heights, vertical/horizontal safe cable zones, earthing, and avoiding damp clashes.',
    readMinutes: 11,
    introduction:
      'Builders and electricians must work hand in hand during "first fix" before plastering and slab pours. Placing PVC conduits neatly keeps electrical cables protected, replaceable, dry, and far away from leaking water pipes.',
    definitions: [
      { term: 'First Fix', meaning: 'Installing hidden conduits, back-boxes, plumbing pipes, and door frames BEFORE plastering and painting.' },
      { term: 'Second Fix', meaning: 'Mounting visible sockets, switches, light fixtures, consumer units, and taps AFTER finishes.' },
      { term: 'Conduit', meaning: 'Rigid or flexible flame-retardant PVC/steel tubing protecting insulated electrical wires inside walls and slabs.' },
      { term: 'Patress / Back Box', meaning: 'Recessed steel or PVC box embedded flush with finished plaster holding switches or socket outlets.' },
      { term: 'Safe Cable Zone', meaning: 'Strictly vertical or horizontal paths straight from switches/sockets so future nails/drills never hit hidden diagonal wires.' },
      { term: 'Earthing', meaning: 'Connecting exposed metal parts and socket earth pins to a driven copper rod in moist soil to trip breakers safely during faults.' },
    ],
    formulas: [
      { label: 'Standard Mounting Heights (FFL)', expression: 'Switches: ~1,200–1,350 mm | Sockets: ~300–450 mm (Kitchen: ~1,100 mm)', notes: 'Keep sockets clear of wet sinks/showers (minimum safe horizontal separation).' },
    ],
    notes: [
      'NEVER run electrical conduits diagonally across walls—always go strictly vertically or horizontally along safe zones!',
    ],
    sections: [
      {
        heading: 'Coordinating Slab Conduits & Concrete Casting',
        paragraphs: [
          'Tie 20–25 mm heavy-gauge PVC slab conduits securely BETWEEN upper and lower rebar mats before concrete pouring, sealing box openings with paper/tape so wet cement slurry does not choke tubes. Have an electrician on standby during pouring to watch for crushed pipes under wheelbarrows.',
        ],
      },
      {
        heading: 'Separating Power from Water & Data',
        paragraphs: [
          'Never run un-insulated electricity inside the same wall chase or floor channel directly beside hot/cold water pipes. Keep low-voltage CCTV/internet cables inside separate conduits to avoid electrical hum interference.',
        ],
      },
    ],
    typesList: [
      { name: 'Heavy-Gauge Rigid PVC', description: 'Standard slab & chased wall conduits (20 mm / 25 mm).' },
      { name: 'Surface Trunking', description: 'Neat snap-lid PVC channels for offices/retrofits.' },
      { name: 'Galvanized Steel Conduit', description: 'Mechanical impact protection in workshops/garages.' },
    ],
    characteristics: [
      'Always leave a thin pull-wire inside empty long conduit runs.',
      'Distribution board (DB) mounts away from bathrooms and leaky roofs.',
    ],
    advantages: [
      'Conduits allow dead wires to be pulled out and replaced decades later without smashing plaster.',
    ],
    disadvantages: [
      'Sloppy chasing across load-bearing blocks weakens vertical walls noticeably.',
    ],
    table: {
      title: 'First-Fix Electrical Mounting Standards',
      headers: ['Accessory', 'Typical Height Above FFL', 'Key Safety Rule'],
      rows: [
        ['Light Switch', '1,200 – 1,350 mm', 'Latch/handle side of door'],
        ['General Power Socket', '300 – 450 mm', 'Dry wall, ≥ 300 mm off floor'],
        ['Kitchen Counter Socket', '1,100 – 1,200 mm', 'Clear of direct sink splash'],
        ['Distribution Board (DB)', '1,500 – 1,800 mm', 'Accessible dry hallway, labelled'],
      ],
    },
    diagram: {
      title: 'Safe Wall Conduit Routing Zones',
      ascii:
        '   ── Ceiling Slab Conduit ──\n' +
        '            │  (Vertical ONLY!)\n' +
        '        [Switch]      (NO diagonal shortcut!)\n' +
        '            │\n' +
        '        [Socket] ──── [Socket] (Horizontal straight)',
      description: 'Vertical and horizontal routing protects future carpenters from drilling blind into live cables.',
    },
    workedExamples: [
      {
        problem: 'A mason prepares to plaster a bedroom wall where electrical switches are already set. What quick check prevents hidden box losses?',
        steps: [
          'Stuff damp paper/foam inside back boxes so wet mortar does not fill screw lugs.',
          'Verify face edges sit flush with final plaster line (using screed dots).',
          'Photograph wall conduit routes before plastering for future reference.',
        ],
        answer: 'Protect box interiors, verify flush plaster depth, and photograph routes.',
      },
    ],
    keyPoints: [
      'Route wall conduits ONLY vertically or horizontally—never diagonally.',
      'First fix happens BEFORE plastering; second fix happens AFTER finishes.',
      'Never run power conduits inside wet plumbing chases or crush them during slab pours.',
    ],
    topicSummary: 'Early builder–electrician coordination ensures safe replaceable wiring, clean wall faces, and zero clashes with plumbing.',
    practiceQuestions: [
      { question: 'Why must concealed electrical conduits in walls run ONLY vertically or horizontally?', options: ['To use extra pipe', 'So future drilling avoids hitting unpredictable diagonal live cables', 'To cool wires', 'To stop lightning'], answer: 'So future drilling avoids hitting unpredictable diagonal live cables', explanation: 'Predictable safe zones prevent electrocution.' },
      { question: 'At which building stage are concealed wall conduits and back-boxes installed?', options: ['Second fix (after painting)', 'First fix (before plastering)', 'Roofing stage only', 'Foundation digging'], answer: 'First fix (before plastering)', explanation: 'Hidden services precede plaster and tiles.' },
      { question: 'Typical comfortable mounting height for room light switches above finished floor level is:', options: ['150 mm', '400 mm', '1,200–1,350 mm', '2,500 mm'], answer: '1,200–1,350 mm', explanation: 'Natural hand reach on the door-handle side.' },
      { question: 'Why are conduit box openings taped/plugged during concrete slab pours?', options: ['To stop wind', 'To keep wet cement slurry from choking tubes shut', 'For decoration', 'To trap moisture'], answer: 'To keep wet cement slurry from choking tubes shut', explanation: 'Hardened concrete inside pipes blocks cable pulling permanently.' },
      { question: 'What protects users from electric shock if a live wire touches a metal appliance casing?', options: ['Thick paint', 'Proper copper earthing + circuit breaker/RCD', 'Plastic flooring only', 'Wooden switch'], answer: 'Proper copper earthing + circuit breaker/RCD', explanation: 'Diverts fault current straight to ground and trips breaker fast.' },
      { question: 'Why should data/internet cables run in separate conduits from AC mains power?', options: ['Colour rules only', 'To prevent electromagnetic interference/hum', 'Data melts PVC', 'Easier painting'], answer: 'To prevent electromagnetic interference/hum', explanation: 'Mains fields induce noise on low-voltage signals.' },
    ],
  },
  {
    id: 'sss-building-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'Third Term',
    order: 22,
    title: 'Reading Nigerian Building Drawings',
    summary: 'Site plan, floor plans, elevations, sections, roof plan, door/window schedules, scale ratios (1:50, 1:100), and standard architectural symbols.',
    readMinutes: 12,
    introduction:
      'Every construction trade reads the same set of architectural and structural sheets. Knowing how to navigate floor plans, sections, elevations, scales, and schedules stops costly mis-measurements on site.',
    definitions: [
      { term: 'Site Plan', meaning: 'Top-down drawing showing the plot boundary, setbacks, building footprint, drainage, septic tank, and access road (scale 1:200 or 1:500).' },
      { term: 'Floor Plan', meaning: 'Horizontal cut ~1.2–1.5 m above floor showing walls, doors, windows, room names, stairs, and sanitary fixtures (scale 1:100 or 1:50).' },
      { term: 'Elevation', meaning: 'Flat exterior view showing facade appearance, roof height, window alignment, and finishes (Front, Rear, Left, Right).' },
      { term: 'Cross-Section', meaning: 'Vertical slice through the building exposing foundation depth, slab thickness, ceiling height, stairs, and roof truss layout.' },
      { term: 'Door/Window Schedule', meaning: 'A summary table tagging every opening (e.g., D1, W2) with exact width, height, material, ironmongery, and quantity.' },
      { term: 'Revision Cloud / Date', meaning: 'Highlight showing updated design changes—always build ONLY from the latest "FOR CONSTRUCTION" stamped sheet.' },
    ],
    formulas: [
      { label: 'Reading Scaled Measurements', expression: 'Real Length = Paper Length × Scale Denominator', notes: 'At 1:100, 1 cm on paper = 100 cm = 1.0 m real. Always read printed dimensions first rather than scaling!' },
    ],
    notes: [
      'Never build from an old un-stamped preliminary sketch! Always verify title block date, engineer/architect stamp, and latest revision letter.',
    ],
    sections: [
      {
        heading: 'How Plans, Elevations & Sections Work Together',
        paragraphs: [
          'A floor plan shows horizontal width and length—never vertical height! You MUST cross-check vertical Cross-Sections and Elevations to read lintel height (2.1 m), ceiling height (3.0 m), slab thickness (150 mm), and foundation depth (900–1,200 mm).',
        ],
      },
      {
        heading: 'Essential Symbols to Spot Instantly',
        paragraphs: [
          'A quarter-circle arc marks a hinged door swing direction. Parallel thin lines inside a thick wall indicate a window. Arrows marked "UP" point along rising stair treads. A double-tick dimension chain shows cumulative wall-to-wall centre lengths.',
        ],
      },
    ],
    typesList: [
      { name: 'Architectural Set (A-series)', description: 'Plans, elevations, sections, schedules, finishes.' },
      { name: 'Structural Set (S-series)', description: 'Foundation layout, rebar bending schedules, slab/beam details.' },
      { name: 'M&E Set (M/E-series)', description: 'Plumbing schematics, septic layout, socket & lighting plans.' },
    ],
    characteristics: [
      'Dimensions in Nigerian building drawings are almost universally in millimetres (mm).',
      'Cross-referencing S-series with A-series avoids column clashes inside doorways.',
    ],
    advantages: [
      'Allows builders, QS, and inspectors to price and construct identical visions seamlessly.',
    ],
    disadvantages: [
      'Ignoring revision dates builds outdated window positions that cost thousands to rework.',
    ],
    table: {
      title: 'Standard Building Drawing Scales',
      headers: ['Drawing Type', 'Common Scale', '1 cm on Paper Equals'],
      rows: [
        ['Site Plan', '1 : 200 or 1 : 500', '2 m or 5 m'],
        ['Floor Plan / Elevation', '1 : 100', '1.0 m (1,000 mm)'],
        ['Detailed Room / Kitchen', '1 : 50', '0.5 m (500 mm)'],
        ['Window / Lintel Joinery Detail', '1 : 20 or 1 : 10', '0.2 m or 0.1 m'],
      ],
    },
    diagram: {
      title: 'Which Drawing Answers Which Site Question?',
      ascii:
        '  Plot setback / septic?  ──► Site Plan (1:200)\n' +
        '  Room size / door swing? ──► Floor Plan (1:100)\n' +
        '  Outside facade look?    ──► Elevations (N/S/E/W)\n' +
        '  Footing / ceiling ht?   ──► Section (A–A)',
      description: 'Never rely on one sheet alone—read plan, section, elevation, and schedule together.',
    },
    workedExamples: [
      {
        problem: 'A builder measures a wall on a 1:50 detail drawing (no dimension printed) and reads 8.0 cm. What is the real wall length?',
        steps: [
          'Real length = 8.0 cm × 50 = 400 cm.',
          'Convert to metres: 400 ÷ 100 = 4.0 m (4,000 mm).',
        ],
        answer: '4.0 m (always confirm with printed dimensions when available).',
      },
    ],
    keyPoints: [
      'Floor plans show horizontal layout; sections show vertical heights and depths.',
      'Check the Door/Window Schedule for exact sizes and counts.',
      'Always verify "FOR CONSTRUCTION" stamp and latest revision letter.',
    ],
    topicSummary: 'Fluency across site plans, floor plans, elevations, sections, and schedules prevents costly construction errors.',
    practiceQuestions: [
      { question: 'Which drawing shows a vertical slice exposing foundation depth, slab thickness, and ceiling height?', options: ['Site plan', 'Cross-section', 'Door schedule', 'Roof plan'], answer: 'Cross-section', explanation: 'Floor plans lack vertical heights; sections reveal vertical build-up.' },
      { question: 'At a drawing scale of 1:100, a line measuring 6.5 cm on paper represents what real length?', options: ['0.65 m', '6.5 m', '65 m', '650 m'], answer: '6.5 m', explanation: '6.5 cm × 100 = 650 cm = 6.5 m.' },
      { question: 'Which table on architectural sheets summarizes exact widths, heights, and counts for tags like D1 and W2?', options: ['Title block', 'Door and Window Schedule', 'Site boundary', 'Bar bending list'], answer: 'Door and Window Schedule', explanation: 'Prevents ordering wrong door/window dimensions.' },
      { question: 'What standard measurement unit dominates Nigerian architectural working drawings?', options: ['Inches', 'Millimetres (mm)', 'Yards', 'Kilometres'], answer: 'Millimetres (mm)', explanation: 'Avoids messy decimals during precision layout.' },
      { question: 'A quarter-circle curved arc at a doorway on a floor plan represents:', options: ['A curved wall', 'The door swing path', 'A window sill', 'A drainage pipe'], answer: 'The door swing path', explanation: 'Checks clearance against furniture and switches.' },
      { question: 'Before starting blockwork on site, which drawing stamp MUST be checked?', options: ['Draft sketch', 'Preliminary concept', 'Latest revised "FOR CONSTRUCTION" stamped sheet', 'Marketing brochure'], answer: 'Latest revised "FOR CONSTRUCTION" stamped sheet', explanation: 'Ensures you are not building obsolete dimensions.' },
    ],
  },
  {
    id: 'sss-building-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'Third Term',
    order: 23,
    title: 'Quantity Estimating & Material Bills',
    summary: 'Taking off quantities for excavation, concrete, sandcrete blocks, plaster, paint, and preparing simple priced Bills of Quantities (BoQ).',
    readMinutes: 13,
    introduction:
      'Estimating tells a client honestly how much money and how many bags of cement, truckloads of sand, and blocks a house needs BEFORE breaking ground. Careful take-offs prevent abandoned half-built carcasses running out of funds.',
    definitions: [
      { term: 'Bill of Quantities (BoQ)', meaning: 'A standardized itemized document listing descriptions, units (m³, m², m, No.), quantities, unit rates, and total project cost.' },
      { term: 'Taking Off', meaning: 'Systematically measuring lengths, areas, and volumes directly off working drawings onto dimension paper.' },
      { term: 'Unit Rate', meaning: 'The built-up cost per single unit (e.g., ₦/m³ of concrete) including materials, labour, plant, overhead, and profit.' },
      { term: 'Contingency Sum', meaning: 'A reserve allowance (typically 5–10%) set aside for unforeseen ground issues or minor variations.' },
      { term: 'Preliminaries', meaning: 'General site setup costs such as hoarding, temporary water, site shed, and setting out.' },
      { term: 'Deducting Openings', meaning: 'Subtracting door and window areas from gross wall area before ordering blocks or plaster.' },
    ],
    formulas: [
      { label: 'Net Wall Area Formula', expression: 'Net Area = (Wall Perimeter × Height) − Σ(Door & Window Areas)', notes: 'Multiply Net Area × 10 blocks/m² (+5–8% breakage) for accurate sandcrete ordering.' },
    ],
    notes: [
      'Use centre-line girth method (Perimeter = 2 × (L + W) − 4 × wall thickness at corners? Better: sum centre-lines of all 4 walls!) to avoid double-counting building corners.',
    ],
    sections: [
      {
        heading: 'Standard Measurement Units (SMM)',
        paragraphs: [
          'Excavation and concrete are measured in cubic metres (m³). Walls, slabs, plastering, tiling, and painting are measured in square metres (m²). Skirting, pipes, cables, and guttering are measured in linear metres (m). Doors, sinks, and sockets are counted as Numbers (No.), while steel rebar is measured by weight (tonnes / kg).',
        ],
      },
      {
        heading: 'Practical Quick Check for Blocks & Paint',
        paragraphs: [
          'Always compute net wall area accurately, deduct doors/windows, add ~5–8% wastage for blocks and ~10% for tiles. Standard emulsion paint covers roughly 8–10 m² per litre per coat (so two coats = ~4–5 m²/L).',
        ],
      },
    ],
    typesList: [
      { name: 'Cubic Metres (m³)', description: 'Earthwork, trench concrete, footing volume.' },
      { name: 'Square Metres (m²)', description: 'Blocks, plaster, floor tiles, painting, roofing.' },
      { name: 'Linear Metres (m) / No.', description: 'Pipes, gutters, cables / WCs, doors, sockets.' },
    ],
    characteristics: [
      'Unpriced BoQs let competing contractors quote fairly on identical quantities.',
      'Centre-line method prevents over-counting external wall corners.',
    ],
    advantages: [
      'Stops mid-project financial surprise and controls material theft on site.',
    ],
    disadvantages: [
      'Forgetting to include haulage, scaffolding, and contingency leaves budgets short.',
    ],
    table: {
      title: 'Quick Estimating Rules of Thumb',
      headers: ['Item', 'Approx. Coverage / Factor', 'Standard Waste'],
      rows: [
        ['Sandcrete Blocks (9" / 6")', '~10 blocks per m²', '+5–8%'],
        ['Concrete 1:2:4 (Wet → Dry)', '× 1.54 dry volume factor', '+5%'],
        ['1 Bag Cement (50 kg)', '≈ 0.035 m³ bulk volume', 'Keep dry'],
        ['Wall Paint (2 coats)', '~4.5 m² per litre finished', '+10%'],
      ],
    },
    diagram: {
      title: 'BoQ Pricing Flow',
      ascii:
        '  Drawings ──► Taking Off (m³, m², m, No.)\n' +
        '                     │\n' +
        '                     ▼\n' +
        '  Quantity × Unit Rate (Mat + Lab + Plant + Profit) = Cost\n' +
        '                     │\n' +
        '                     ▼\n' +
        '  + Preliminaries + Contingency (5–10%) = Tender Sum',
      description: 'Structured take-offs convert blueprints directly into defensible project budgets.',
    },
    workedExamples: [
      {
        problem: 'A room has 4 walls totalling 16 m length and 3.0 m height, containing one door (0.9 × 2.1 m) and two windows (1.2 × 1.2 m each). Estimate blocks required (10/m², +5% waste).',
        steps: [
          'Gross wall area = 16 × 3.0 = 48.0 m².',
          'Door area = 0.9 × 2.1 = 1.89 m². Windows = 2 × (1.2 × 1.2) = 2.88 m².',
          'Net wall area = 48.0 − (1.89 + 2.88) = 48.0 − 4.77 = 43.23 m².',
          'Blocks = 43.23 × 10 × 1.05 ≈ 454 blocks.',
        ],
        answer: 'Approx. 454 sandcrete blocks.',
      },
    ],
    keyPoints: [
      'Measure concrete in m³; walls/plaster/tiles/paint in m²; pipes in m; rebar in kg/tonnes.',
      'Always deduct doors and windows before multiplying wall rates.',
      'Include a 5–10% contingency reserve in project budgets.',
    ],
    topicSummary: 'Systematic taking off, wastage factors, and priced BoQs keep building projects honest, funded, and theft-proof.',
    practiceQuestions: [
      { question: 'Which measurement unit is standard for pricing trench excavation and structural concrete?', options: ['Square metres (m²)', 'Cubic metres (m³)', 'Linear metres (m)', 'Litres'], answer: 'Cubic metres (m³)', explanation: 'Length × width × depth gives volume.' },
      { question: 'Why is a 5–10% contingency sum added at the bottom of a Bill of Quantities?', options: ['To double contractor salary', 'To cover unforeseen site conditions and minor variations', 'To pay for paint twice', 'To replace drawings'], answer: 'To cover unforeseen site conditions and minor variations', explanation: 'Protects project cash flow against unexpected rocks/soil.' },
      { question: 'What is the approximate dry bulk volume of one standard 50 kg bag of Portland cement?', options: ['0.005 m³', '0.035 m³', '0.35 m³', '1.0 m³'], answer: '0.035 m³', explanation: 'Standard estimating constant for batching concrete.' },
      { question: 'A 30 m² wall has a 2 m² door opening. Net blockwork area equals:', options: ['20 m²', '28 m²', '30 m²', '32 m²'], answer: '28 m²', explanation: '30 − 2 = 28 m².' },
      { question: 'Which professional specializes in compiling the Bill of Quantities?', options: ['Architect', 'Quantity Surveyor', 'Electrician', 'Bricklayer'], answer: 'Quantity Surveyor', explanation: 'QS consultants quantify and cost construction work.' },
      { question: 'Steel reinforcement bars are normally priced and ordered in a BoQ by:', options: ['Litres', 'Weight (kg or tonnes)', 'Square metres', 'Number of bends only'], answer: 'Weight (kg or tonnes)', explanation: 'Bar diameters vary wildly; mass governs steel cost.' },
    ],
  },
  {
    id: 'sss-building-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-building',
    term: 'Third Term',
    order: 24,
    title: 'Building Defects & Maintenance',
    summary: 'Diagnosing cracks (structural vs shrinkage), spalling concrete, rising damp, roof leaks, termite attack, and planned preventive maintenance.',
    readMinutes: 12,
    introduction:
      'Buildings age continuously under tropical heat, driving rain, soil shifts, and everyday wear. Spotting warning signs early—diagonal step cracks, rusted swelling rebar, or leaking roof valleys—turns costly demolitions into minor preventive repairs.',
    definitions: [
      { term: 'Hairline Shrinkage Crack', meaning: 'Very narrow (<0.5 mm) random map cracks confined strictly to plaster skin; cosmetic and easily filled.' },
      { term: 'Structural Settlement Crack', meaning: 'Wide (>2–5 mm), widening, or diagonal stepped cracks running through blocks/foundations—requires urgent engineer assessment.' },
      { term: 'Concrete Spalling', meaning: 'Flaking chunks of concrete pushed off beams/slabs by rusting expanding steel reinforcement inside.' },
      { term: 'Rising Damp', meaning: 'Moisture wicking past a missing/bridged DPC causing peeling skirts, mould, and salt crystals.' },
      { term: 'Preventive Maintenance', meaning: 'Scheduled routine checks (clearing gutters, repainting, fixing drips) stopping small flaws from becoming disasters.' },
      { term: 'Underpinning', meaning: 'Strengthening or deepening an existing settled foundation safely from underneath.' },
    ],
    formulas: [
      { label: 'Maintenance Cost Rule', expression: 'Routine Care << Emergency Structural Repair', notes: 'Spending 1% per year repainting and clearing drains prevents 50%+ major rebuilds.' },
    ],
    notes: [
      'WARNING: Diagonal widening cracks >3 mm above doors/corners or sagging slabs with spalling rust require immediate evacuation and structural engineer inspection!',
    ],
    sections: [
      {
        heading: 'Diagnosing Common Tropical Building Defects',
        paragraphs: [
          'Distinguish harmless plaster crazing from serious foundation movement by checking width, depth, and whether the crack passes through BOTH sides of the wall. Look for termite mud tubes creeping up timber roof plates and clean gutters before June rains every year.',
        ],
      },
      {
        heading: 'Planned vs. Corrective Maintenance',
        paragraphs: [
          'Planned preventive maintenance inspects roofs, plumbing valves, electrical DB breakers, external render, and drains on a fixed annual calendar. Reactive (corrective) maintenance waits until ceilings fall or pipes burst—costing far more and disrupting occupants.',
        ],
      },
    ],
    typesList: [
      { name: 'Routine Cleaning & Checks', description: 'Gutter flushing, repainting wood, oiling hinges, checking leaks.' },
      { name: 'Structural Repairs', description: 'Spalling rebar treatment, crack stitching, underpinning footings.' },
      { name: 'Termite & Pest Control', description: 'Chemical soil barriers and pressure-treated roof timber.' },
    ],
    characteristics: [
      'Rust occupies ~3–6× the volume of original steel, cracking concrete cover right open.',
      'Monitoring suspect cracks with dated glass tell-tales shows whether movement continues.',
    ],
    advantages: [
      'Regular upkeep doubles functional building life and keeps resale/rental value high.',
    ],
    disadvantages: [
      'Painting repeatedly over active rising damp traps moisture and ruins fresh coats instantly.',
    ],
    table: {
      title: 'Building Defect Diagnosis & Remedy',
      headers: ['Defect Symptom', 'Probable Root Cause', 'Proper Remedy'],
      rows: [
        ['Fine plaster map cracks (<0.5 mm)', 'Fast drying / rich plaster mix', 'Skim fill & repaint'],
        ['Wide diagonal wall cracks', 'Uneven foundation settlement', 'Engineer check + underpinning'],
        ['Chunks falling off beam underside', 'Corroded expanding rebar (spalling)', 'Break loose, treat steel, structural mortar'],
        ['Peeling lower wall paint + white salt', 'Missing or bridged DPC', 'Lower outside soil / inject DPC barrier'],
      ],
    },
    diagram: {
      title: 'Spalling Cycle Inside Damp Reinforced Concrete',
      ascii:
        '  Crack / Low Cover ──► Water + Air reach Rebar\n' +
        '                               │\n' +
        '                               ▼\n' +
        '  Concrete Chunks Pop Off ◄── Steel Rusts & Expands (×5 volume!)',
      description: 'Sealing hairlines and maintaining proper concrete cover breaks the destructive spalling cycle.',
    },
    workedExamples: [
      {
        problem: 'A homeowner notices wet dark streaks and white powdery flakes 300 mm up a living room wall directly next to a raised flower bed outside. What is the fix?',
        steps: [
          'The raised flower bed soil bridges straight across the wall DPC.',
          'Excavate soil back down at least 150 mm BELOW the DPC line.',
          'Apply waterproof render/drainage away from wall; let wall dry before replastering and painting.',
        ],
        answer: 'Lower the outside garden soil ≥ 150 mm below DPC and improve drainage before repainting.',
      },
    ],
    keyPoints: [
      'Treat wide widening diagonal cracks and spalling beams as urgent structural warnings.',
      'Rusting rebar expands drastically and pops off concrete cover.',
      'Fix root moisture causes BEFORE repainting damp walls or ceilings.',
    ],
    topicSummary: 'Accurate defect diagnosis and scheduled preventive care protect safety, comfort, and long-term property value.',
    practiceQuestions: [
      { question: 'What causes concrete spalling (chunks falling off beam undersides exposing rusty bars)?', options: ['Excess paint', 'Water and oxygen rusting steel rebar, which expands and cracks concrete off', 'Too much shade', 'Cool air'], answer: 'Water and oxygen rusting steel rebar, which expands and cracks concrete off', explanation: 'Rust expands several times its original steel volume.' },
      { question: 'Which crack type demands URGENT structural engineer inspection?', options: ['0.2 mm dry plaster hairline', 'Wide widening diagonal crack (>3 mm) running through blocks', 'Tiny paint flake', 'Tile grout scratch'], answer: 'Wide widening diagonal crack (>3 mm) running through blocks', explanation: 'Indicates active foundation movement or structural overload.' },
      { question: 'What mud-like narrow trails along interior wall corners warn of hidden roof timber destruction?', options: ['Condensation streaks', 'Subterranean termite mud tubes', 'Oil stains', 'Efflorescence'], answer: 'Subterranean termite mud tubes', explanation: 'Termites build shielded clay tunnels to reach wood silently.' },
      { question: 'What is the process of strengthening or deepening a failing foundation beneath an existing wall?', options: ['Rendering', 'Underpinning', 'Blinding', 'Screeding'], answer: 'Underpinning', explanation: 'Transfers load safely deeper down onto firm subsoil.' },
      { question: 'Why does simply painting over rising damp fail within weeks?', options: ['Paint dries too hard', 'Trapped moisture pushes fresh paint off until the DPC/drainage cause is fixed', 'Brush was dirty', 'Wrong colour'], answer: 'Trapped moisture pushes fresh paint off until the DPC/drainage cause is fixed', explanation: 'Always eliminate the water source first.' },
      { question: 'Scheduled annual gutter clearing, roof checks, and valve inspections are known as:', options: ['Demolition', 'Preventive maintenance', 'Emergency repair', 'Setting out'], answer: 'Preventive maintenance', explanation: 'Stops small inexpensive issues from turning catastrophic.' },
    ],
  },
];
