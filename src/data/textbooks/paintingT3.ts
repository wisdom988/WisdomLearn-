import type {ExtraSubjectTopic} from '../../types';

export const PAINTING_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-painting-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'Third Term',
    order: 17,
    title: 'Color Schemes & Workshop Safety',
    summary: 'Safe storage of paints and thinners, flammable cabinets, harmonizing client schemes across multi-room homes, and emergency spill response.',
    readMinutes: 11,
    introduction:
      'A painting workshop stores dozens of flammable solvent drums, sharp scrapers, dust-creating sanders, and expensive colourants. Harmonizing room-to-room transitions visually while keeping storage ventilated and fire-safe marks a true professional.',
    definitions: [
      { term: 'Flammable Storage Cabinet', meaning: 'Grounded metal ventilated cabinet isolating thinners, turpentine, and solvent gloss away from electrical sparks.' },
      { term: 'Flash Point', meaning: 'The lowest liquid temperature where solvent vapours ignite momentarily near a flame or spark.' },
      { term: 'Spill Kit', meaning: 'Absorbent sand, clay granules, nitrile gloves, and sealed recovery bags used to contain tipped paint/thinner drums safely.' },
      { term: 'Sightline Flow', meaning: 'Connecting colours cohesively across open doorways and hallways so a whole house feels unified rather than jarring.' },
      { term: 'Undertone', meaning: 'The subtle underlying warm (yellow/pink) or cool (blue/green) tint hiding inside neutral creams, whites, and greys.' },
      { term: 'CO₂ / Dry Powder Extinguisher', meaning: 'Class B fire extinguishers suitable for burning liquid paint thinners—NEVER throw plain water on oil/solvent fires!' },
    ],
    formulas: [
      { label: 'Class B Fire Rule', expression: 'Solvent Fire → Foam / CO₂ / Dry Powder ONLY (NEVER Water!)', notes: 'Water spreads burning buoyant solvents rapidly across the entire workshop floor!' },
    ],
    notes: [
      'Keep tin lids tightly hammered shut (place a clean rag over rim to prevent splatters) and label leftover custom colour tins with room name and date.',
    ],
    sections: [
      {
        heading: 'Matching Undertones Across Open-Plan Homes',
        paragraphs: [
          'Two whites side by side can clash badly if one leans creamy yellow and the other leans icy blue. Pick one consistent neutral undertone across hallways and ceilings, then weave accent pops organically from room to room.',
        ],
      },
      {
        heading: 'Safe Solvent & Paint Storage Rules',
        paragraphs: [
          'Store heavy 20 L buckets on dry pallets clear of damp floors. Never decant flammable thinners into soft-drink bottles where children could drink them accidentally! Label every secondary container clearly with content name and hazard icon.',
        ],
      },
    ],
    typesList: [
      { name: 'Class B Extinguisher', description: 'Handles petrol, enamel, thinner, and oil-rag fires safely.' },
      { name: 'Sealed Metal Waste Bin', description: 'Foot-operated lid cutting oxygen supply to solvent-damp rags.' },
      { name: 'Eyewash Bottle', description: 'Instant clean saline flush for splashed ammonia/solvent drops.' },
    ],
    characteristics: [
      'Store paint at cool moderate indoor temperatures (~10–30 °C) to prevent frost separation or tin bulging.',
      'Stack drums securely no more than 2–3 high.',
    ],
    advantages: [
      'Clean organized storage prevents expired curdled tins and slashes workshop fire risk.',
    ],
    disadvantages: [
      'Unlabelled thinner bottles pose severe poisoning and ignition hazards.',
    ],
    table: {
      title: 'Workshop Chemical Hazard & Control Summary',
      headers: ['Hazard', 'Risk', 'Required Control'],
      rows: [
        ['Solvent thinners / gloss', 'Fire & toxic vapour', 'Metal cabinet, cross-ventilation, Class B ext.'],
        ['Oily drying rags', 'Spontaneous ignition', 'Dry flat outdoors or sealed metal water bin'],
        ['Spilled thinner on floor', 'Slip & vapour flash', 'Cover with dry sand, sweep safely, air room'],
        ['Unlabelled drink bottles', 'Accidental poisoning', 'Original labelled containers ONLY'],
      ],
    },
    diagram: {
      title: 'Unified Multi-Room Sightline Colour Plan',
      ascii:
        '  [Entry Lobby: Soft Warm Greige (60%)]\n' +
        '       ├──► [Lounge: Same Greige + Navy/Brass accents]\n' +
        '       └──► [Hallway: Same Greige] ──► [Bedroom: Soft Cool Sage]',
      description: 'Repeating a shared neutral undertone lets rooms shift mood calmly without visual clash.',
    },
    workedExamples: [
      {
        problem: 'A spark ignites an open tin of alkyd thinner on a painting bench. Should the apprentice throw a bucket of water over it?',
        steps: [
          'Alkyd thinner is a flammable oil-based liquid lighter than water (Class B fire).',
          'Water sinks beneath burning solvent and splashes flames outward rapidly.',
          'Smother cleanly using a metal lid, fire blanket, CO₂, or dry-powder extinguisher.',
        ],
        answer: 'NO — smother with metal lid/fire blanket or use CO₂ / dry-powder Class B extinguisher.',
      },
    ],
    keyPoints: [
      'NEVER throw water onto burning solvent or oil-paint fires (Class B).',
      'NEVER store thinners inside beverage/water bottles.',
      'Match undertones across rooms for cohesive professional home palettes.',
    ],
    topicSummary: 'Disciplined flammable storage, Class B fire readiness, and cohesive sightline colour planning anchor professional studios.',
    practiceQuestions: [
      { question: 'Why must plain WATER never be thrown onto a burning tin of paint thinner?', options: ['It freezes the brush', 'Thinner floats on water and spreads flaming liquid rapidly', 'It dissolves the floor', 'It stops smoke'], answer: 'Thinner floats on water and spreads flaming liquid rapidly', explanation: 'Class B solvent fires require smothering/CO₂/dry powder.' },
      { question: 'What is the danger of pouring mineral turpentine into an empty soft-drink bottle?', options: ['Changes colour', 'Severe risk of accidental fatal swallowing by children or workers', 'Evaporates instantly', 'Thickens resin'], answer: 'Severe risk of accidental fatal swallowing by children or workers', explanation: 'Always keep chemicals in clearly labelled original containers.' },
      { question: 'The subtle hidden warm or cool hint inside a white or grey paint is called its:', options: ['Flashing', 'Undertone', 'Solvent', 'Viscosity'], answer: 'Undertone', explanation: 'Clashing yellow vs blue whites look mismatched side by side.' },
      { question: 'Which extinguisher type suits flammable liquid thinner fires safely?', options: ['CO₂ or dry powder (Class B)', 'Garden hose water', 'Wet mop', 'Paper fan'], answer: 'CO₂ or dry powder (Class B)', explanation: 'Displaces oxygen or breaks combustion chain safely.' },
      { question: 'If thinner spills across a concrete workshop floor, what is the safest immediate cleanup?', options: ['Ignite to burn off', 'Ventilate room, soak up with dry sand/absorbent, seal safely', 'Sweep with sparky metal broom', 'Leave unguarded'], answer: 'Ventilate room, soak up with dry sand/absorbent, seal safely', explanation: 'Prevents slip hazards and explosive vapour pools.' },
      { question: 'Connecting room colours calmly across open hallways with shared undertones creates:', options: ['Sightline flow', 'Blistering', 'Saponification', 'Metamerism'], answer: 'Sightline flow', explanation: 'Makes entire homes feel larger and intentionally designed.' },
    ],
  },
  {
    id: 'sss-painting-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'Third Term',
    order: 18,
    title: 'Common Paint Defects & Remedies',
    summary: 'Diagnosing blistering, peeling, flaking, chalking, crazing, bleeding, efflorescence, runs/sags, cissing, and flashing—root causes and permanent fixes.',
    readMinutes: 13,
    introduction:
      'Clients call master painters not just to paint new walls, but to rescue peeling, bubbling, mouldy failed rooms. Diagnosing the exact defect stops you from wasting another gallon repeating the same mistake.',
    definitions: [
      { term: 'Blistering', meaning: 'Dome-shaped bubbles lifting paint off walls—caused by trapped moisture vapour or intense solar heat baking wet paint.' },
      { term: 'Peeling / Flaking', meaning: 'Paint lifting off in sheets/chips from dust, wet plaster, missing primer, or slick glossy un-sanded base.' },
      { term: 'Chalking', meaning: 'Fine powdery dust rubbing off weathered exterior coats as UV breaks down cheap/under-dosed binders.' },
      { term: 'Cissing (Fish-Eyes)', meaning: 'Small circular craters where wet paint pulls away from greasy, oily, or silicone-contaminated spots.' },
      { term: 'Bleeding', meaning: 'Underlying tar, ink, wood resin, or dark red dye seeping stubbornly up through fresh light topcoats.' },
      { term: 'Crazing / Alligatoring', meaning: 'Interconnected reptile-skin cracks formed when hard brittle gloss is painted over soft flexible/uncured undercoat.' },
    ],
    formulas: [
      { label: 'Core Defect Cure Principle', expression: 'Identify Defect → Fix Root Cause → Prep Clean → Correct Primer → Recoat', notes: 'Rolling new paint straight over active peeling or grease guarantees instant repeat failure!' },
    ],
    notes: [
      'Cissing/fish-eyes are almost ALWAYS caused by invisible hand oil, furniture polish, or silicone spray on the surface—clean thoroughly with degreaser before repainting!',
    ],
    sections: [
      {
        heading: 'Moisture vs. Adhesion Failures',
        paragraphs: [
          'If bubbles contain damp liquid or expose bare wet plaster underneath, fix the leak/DPC/rain seepage FIRST before repainting. If peeled sheets expose smooth shiny old gloss underneath, the mistake was skipping sanding/keying—abrade dull, prime, and recoat.',
        ],
      },
      {
        heading: 'Blocking Stubborn Bleeding Stains',
        paragraphs: [
          'Water stains on POP ceilings, soot smoke, permanent marker scribbles, and timber knot sap bleed right back through standard water emulsion! Seal those spots FIRST with a shellac or solvent-based stain-blocking primer before repainting.',
        ],
      },
    ],
    typesList: [
      { name: 'Application Defects', description: 'Runs, sags, brush marks, lap stripes, dry spray.' },
      { name: 'Surface / Prep Defects', description: 'Cissing (oil), peeling (dust/no key), bleeding (stains/knots).' },
      { name: 'Weather / Substrate Defects', description: 'Blistering (heat/damp), chalking (UV), efflorescence (salts).' },
    ],
    characteristics: [
      'Every defect leaves a clear physical clue underneath a peeled flake!',
      'Recoat timing rules ("too soon / too late") prevent soft-over-hard alligatoring.',
    ],
    advantages: [
      'Accurate diagnosis wins high-trust rectification contracts effortlessly.',
    ],
    disadvantages: [
      'Guessing without scraping back to inspect the bare layer wastes client money.',
    ],
    table: {
      title: 'Quick Paint Defect Diagnostic Chart',
      headers: ['Defect Seen', 'Root Cause', 'Permanent Remedy'],
      rows: [
        ['Blistering bubbles', 'Trapped damp / blazing hot sun', 'Fix leak, dry, scrape, cool-shade recoat'],
        ['Cissing (fish-eye craters)', 'Grease / wax / silicone spot', 'Degrease with spirit, scuff, recoat'],
        ['Bleeding brown/red stain', 'Soluble ink, soot, sap, water ring', 'Shellac / stain-block primer, then topcoat'],
        ['Alligatoring / crazing', 'Hard gloss over soft wet coat', 'Strip affected coats, prime, respect dry times'],
        ['Chalking powder', 'UV aging / weak binder ratio', 'Scrub dust off, seal binder, quality acrylic'],
      ],
    },
    diagram: {
      title: 'Cissing (Repulsion Crater) vs. Blister (Vapour Bubble)',
      ascii:
        '  CISSING (oil repels paint):   BLISTER (moisture/heat pushes UP):\n' +
        '     ───┐     ┌───                  ___---___\n' +
        '        └──O──┘  (oil drop!)      _/  steam  \\_\n' +
        '     [Substrate]                  [Damp Wall]',
      description: 'Cissing opens inward craters over grease; blisters puff outward domes over damp/heat.',
    },
    workedExamples: [
      {
        problem: 'After a roof leak is repaired, ugly brown water rings keep reappearing even after three coats of white water-based ceiling emulsion. What fixes it?',
        steps: [
          'Water-soluble tannins/dirt dissolve upward into each fresh wet water-based coat (bleeding).',
          'Apply one coat of oil-based or shellac stain-blocking sealer over the dry stain.',
          'Once sealed dry, finish with crisp white ceiling matte emulsion.',
        ],
        answer: 'Seal dry water stains with a stain-blocking shellac/oil primer first, then recoat with white emulsion.',
      },
    ],
    keyPoints: [
      'Grease/silicone causes cissing; trapped damp/sun heat causes blistering.',
      'Stain-block shellac/oil primer stops brown water rings bleeding through emulsion.',
      'Never paint hard brittle topcoats over soft uncured undercoats (alligatoring).',
    ],
    topicSummary: 'Reading physical paint defects pinpoints moisture, oil, UV, or timing causes so repairs hold permanently.',
    practiceQuestions: [
      { question: 'Small round craters where wet paint pulls away from greasy or silicone-contaminated spots are called:', options: ['Chalking', 'Cissing (fish-eyes)', 'Efflorescence', 'Sags'], answer: 'Cissing (fish-eyes)', explanation: 'Low-surface-tension oil repels wet paint films.' },
      { question: 'Which defect resembles reptile-skin cracks caused by hard gloss painted over a still-soft undercoat?', options: ['Flashing', 'Alligatoring / crazing', 'Mist coat', 'Stippling'], answer: 'Alligatoring / crazing', explanation: 'Unequal drying shrinkage splits the rigid outer shell.' },
      { question: 'How do you permanently stop dry brown ceiling water stains from bleeding back through white emulsion?', options: ['Add more water to emulsion', 'Seal with shellac or oil-based stain-blocking primer first', 'Use thicker roller', 'Blow with fan'], answer: 'Seal with shellac or oil-based stain-blocking primer first', explanation: 'Water-based paint alone keeps dissolving soluble brown rings.' },
      { question: 'Peeling flakes that expose smooth shiny old gloss paint underneath prove which mistake?', options: ['Wrong colour', 'Failure to lightly sand/key the old glossy surface', 'Too much thinner', 'Cold weather'], answer: 'Failure to lightly sand/key the old glossy surface', explanation: 'Smooth slick coatings resist mechanical bonding.' },
      { question: 'Vertical downward curtain-like drips on a painted door are called:', options: ['Chalking', 'Runs / sags', 'Blisters', 'Cissing'], answer: 'Runs / sags', explanation: 'Gravity pulls overly thick wet enamel downward.' },
      { question: 'What is the #1 first step before repainting blistered paint on an exterior wall?', options: ['Roll two thick coats directly over bubbles', 'Eliminate the moisture/heat cause and scrape loose paint clean', 'Add chalk', 'Spray oil'], answer: 'Eliminate the moisture/heat cause and scrape loose paint clean', explanation: 'Treating symptoms only guarantees repeat bubbling.' },
    ],
  },
  {
    id: 'sss-painting-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'Third Term',
    order: 19,
    title: 'Scaffolding & Height Safety',
    summary: 'Safe stepladder habits, 3-point contact, mobile rolling towers, locked castors, guardrails, power-line clearance, and avoiding overreaching.',
    readMinutes: 11,
    introduction:
      'Painting high stairwells, ceilings, and exterior gables puts decorators routinely above floor level. Respecting 3-point ladder contact, locked mobile towers, and safe reach limits prevents life-changing falls.',
    definitions: [
      { term: 'Three-Point Contact', meaning: 'Always maintaining two hands + one foot OR two feet + one hand touching a ladder while climbing or descending.' },
      { term: 'Belt-Buckle Rule', meaning: 'Keeping your hips/belt buckle strictly inside the two vertical ladder stiles—never lean far sideways!' },
      { term: 'Mobile Tower Scaffold', meaning: 'Lightweight aluminium wheel-mounted working platform with locking castors and perimeter guardrails for interior painting.' },
      { term: 'Castor Brake', meaning: 'Wheel lock engaged tightly on all four legs BEFORE anyone climbs onto a mobile tower.' },
      { term: 'Outriggers / Stabilizers', meaning: 'Angled side legs widening the tower base footprint to stop tipping on tall slender setups.' },
      { term: 'Overreaching', meaning: 'Stretching far sideways off a ladder top step—the #1 cause of painters sliding ladders sideways!' },
    ],
    formulas: [
      { label: 'Extension Ladder Slope Rule', expression: '4 : 1 Ratio (Base = Height ÷ 4 ≈ 75° angle)', notes: 'Never stand on the top 2–3 rungs of a stepladder or extension ladder!' },
    ],
    notes: [
      'NEVER roll a mobile scaffold across a room while a worker is still standing on top—always descend completely first, check overhead fixtures, and push smoothly from the base!',
    ],
    sections: [
      {
        heading: 'Stairwell & Uneven Ground Painting',
        paragraphs: [
          'Painting tall staircase walls demands adjustable stairwell scaffold kits or purpose-built ladder levelers—never prop one ladder leg on stacks of loose bricks, paint buckets, or textbooks!',
        ],
      },
      {
        heading: 'Overhead Electrical Safety',
        paragraphs: [
          'Keep conductive aluminium extension poles and metal scaffolds at least 3–5 m clear of live overhead distribution wires. Switch off ceiling light circuits at the breaker before washing or removing light switch cover plates with damp cloths.',
        ],
      },
    ],
    typesList: [
      { name: 'Fibreglass Stepladder', description: 'Non-conductive choice safer near electrical fixtures.' },
      { name: 'Telescoping Extension Pole', description: 'Lets painters roll 3.5 m ceilings safely off solid ground.' },
      { name: 'Mobile Aluminium Tower', description: 'Wide sturdy platform ideal for large hall ceilings.' },
    ],
    characteristics: [
      'Keep ladder feet on clean dry level floors free of spilled paint drops.',
      'Hoist heavy 20 L buckets with a rope/hook rather than climbing carrying cans in both hands.',
    ],
    advantages: [
      'Proper mobile towers boost productivity by giving wide two-hand workspace with zero wobbling.',
    ],
    disadvantages: [
      'Skipping castor locks lets rollers roll away abruptly mid-brushstroke.',
    ],
    table: {
      title: 'Height Safety Rules for Painters',
      headers: ['Situation', 'Safe Action', 'Dangerous Habit'],
      rows: [
        ['Reaching corner 1 m sideways', 'Climb down & shift ladder', 'Leaning far past ladder stiles'],
        ['Moving mobile scaffold', 'Worker climbs down first', 'Surfing/pushing tower with rider aloft'],
        ['Near overhead power wires', 'Fibreglass / ≥ 3 m clear', 'Aluminium pole near bare cables'],
        ['Carrying paint up ladder', 'Rope hoist / belt hook (3-pt)', 'Both hands holding buckets'],
      ],
    },
    diagram: {
      title: 'Belt-Buckle Ladder Safety Rule',
      ascii:
        '      ║  (Safe)  ║          ║          ║\n' +
        '      ║   [ o ]  ║          ║   [ o ]──► (TIPPING!)\n' +
        '      ║  /|_|\\   ║          ║          ║\n' +
        '      ║   / \\    ║          (Move ladder instead!)',
      description: 'Keeping your centre of gravity centered between ladder rails stops sideways kick-outs.',
    },
    workedExamples: [
      {
        problem: 'A painter needs to paint a 3.6 m high ceiling in an empty lounge. What is the safest fastest tool choice?',
        steps: [
          'For simple rolling, attach a sturdy telescoping extension pole to roll comfortably from floor level.',
          'For detailed POP cornice cutting-in, use a locked wide mobile tower scaffold (with guardrails) instead of balancing near the top rung of a short stepladder.',
        ],
        answer: 'Extension pole from ground for rolling; locked mobile tower scaffold for high cutting-in.',
      },
    ],
    keyPoints: [
      'Maintain 3-point contact on ladders and obey the belt-buckle reach rule.',
      'Lock ALL four mobile tower castor wheels before climbing—never ride while rolling.',
      'Use fibreglass ladders and keep safe clearance near electrical cables.',
    ],
    topicSummary: 'Three-point climbing, non-conductive ladders, locked towers, and zero overreaching keep decorators safe at every height.',
    practiceQuestions: [
      { question: 'What does "three-point contact" require while climbing or descending a painter’s ladder?', options: ['Three painters holding it', 'Two hands + one foot, or two feet + one hand touching rungs at all times', 'Three coats of paint', 'Standing on top three steps'], answer: 'Two hands + one foot, or two feet + one hand touching rungs at all times', explanation: 'Prevents slips if one limb loses grip.' },
      { question: 'What MUST happen before shifting a mobile tower scaffold across a hallway?', options: ['Hold onto the ceiling fan', 'Every worker descends completely to the floor first', 'Unlock only two wheels', 'Leave heavy tins unbalanced on rail'], answer: 'Every worker descends completely to the floor first', explanation: 'Rolling forces easily tip top-heavy occupied towers.' },
      { question: 'Which ladder material is SAFEST when painting near live electrical lights or distribution panels?', options: ['Bare aluminium', 'Galvanized steel', 'Dry non-conductive fibreglass', 'Wet bamboo'], answer: 'Dry non-conductive fibreglass', explanation: 'Fibreglass insulates against accidental electric shock.' },
      { question: 'What is the "belt-buckle rule" on ladders?', options: ['Wear leather belts only', 'Keep hips/body centered strictly inside the two vertical side stiles', 'Clip ladders to curtains', 'Stand backwards'], answer: 'Keep hips/body centered strictly inside the two vertical side stiles', explanation: 'Overreaching sideways pulls ladders out from underneath.' },
      { question: 'Which safe habit handles a 3.2 m bedroom ceiling roller coat with zero ladder climb?', options: ['Stand on swivel office chair', 'Use a sturdy telescoping extension pole from the floor', 'Stack three paint buckets', 'Climb window bars'], answer: 'Use a sturdy telescoping extension pole from the floor', explanation: 'Faster, steadier, and eliminates fall risk.' },
      { question: 'How many castor wheel brakes on a mobile scaffold must be locked before climbing?', options: ['None', 'Only one front wheel', 'Two diagonal wheels', 'All four wheels'], answer: 'All four wheels', explanation: 'Partial locking allows dangerous pivoting.' },
    ],
  },
  {
    id: 'sss-painting-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'Third Term',
    order: 20,
    title: 'Protecting Furniture & Masking Tape',
    summary: 'Prep room clearing, canvas vs plastic drop cloths, painter’s tape removal timing, scoring sealed edges, and covering switches/floors.',
    readMinutes: 10,
    introduction:
      'Clients judge painters just as harshly on paint specks left on shiny porcelain tiles and sofas as on the walls themselves. Spending 30 minutes taping and sheeting saves 5 hours of razor-scraping mistakes later.',
    definitions: [
      { term: 'Low-Tack Painter’s Tape', meaning: 'Special blue/green/yellow masking tape engineered to peel cleanly for days without ripping wall paint or leaving sticky glue.' },
      { term: 'Drop Cloth (Canvas)', meaning: 'Heavy breathable cotton sheet ideal for walking on floors—absorbs wet drops so shoes do not track footprints!' },
      { term: 'Plastic Sheeting (Thin Poly)', meaning: 'Lightweight waterproof sheet draped over beds, sofas, cabinets, and TVs (slippery on floors!).' },
      { term: 'Pull Angle (45°)', meaning: 'Peeling masking tape back slowly at a low 45° angle while paint is slightly tacky/newly cured for razor-sharp edges.' },
      { term: 'Switch Plate Removal', meaning: 'Unscrewing plastic covers (power OFF!) instead of painting sloppily around switches.' },
      { term: 'Scoring Tape Seam', meaning: 'Lightly running a sharp blade along cured paint-to-tape line before peeling if tape stayed on too long.' },
    ],
    formulas: [
      { label: 'Floor vs. Furniture Sheeting Rule', expression: 'Floors = Heavy Canvas / Corrugated Paper | Furniture = Lightweight Plastic', notes: 'Wet paint on thin plastic floor sheets stays slick for hours and causes slips + shoe tracking!' },
    ],
    notes: [
      'NEVER leave plain cheap beige masking tape baked onto sunny window glass for weeks—UV glues it permanently requiring tedious razor scraping!',
    ],
    sections: [
      {
        heading: 'Getting Razor-Sharp Two-Tone Tape Lines',
        paragraphs: [
          'Press painter’s tape firmly along the clean dry edge using a plastic putty blade so zero gaps exist. For ultra-crisp lines on textured walls, brush a microscopic clear seal of the BASE wall colour along the tape edge first—once dry, apply the accent hue. Peel tape smoothly at 45° while the final coat is just slightly tacky or freshly dry!',
        ],
      },
      {
        heading: 'Room Clearance & Switch Hygiene',
        paragraphs: [
          'Cluster heavy sofas in the room centre wrapped fully under draped plastic sheets. Unscrew door handles and outlet faceplates (turn off breaker!), store screws in labelled small bags, and re-fit everything gleaming clean once paint dries.',
        ],
      },
    ],
    typesList: [
      { name: 'Blue / Green Painter’s Tape', description: 'Clean UV-resistant removal up to 7–14 days.' },
      { name: 'Canvas Drop Cloth', description: 'Slip-safe reusable floor protection absorbing drips.' },
      { name: 'Rosina / Kraft Builder’s Paper', description: 'Taped flat across marble/tile floors for heavy traffic.' },
    ],
    characteristics: [
      'Cheap beige masking tape tears and leaves brittle adhesive residue fast in warm sun.',
      'Re-using dusty drop cloths upside-down marks clean carpets instantly—fold dirty-side IN!',
    ],
    advantages: [
      'Flawless spotless floors and crisp switch edges delight clients and earn referrals.',
    ],
    disadvantages: [
      'Rushing masking leads to messy razor-blade tile scratches and ruined hardwood varnish.',
    ],
    table: {
      title: 'Protection Material Selection',
      headers: ['Item to Protect', 'Best Cover', 'Why'],
      rows: [
        ['Porcelain / wood floor', 'Canvas drop cloth or kraft paper', 'Non-slip & absorbs wet drips'],
        ['Sofas / beds / TVs', 'Thin plastic dust sheet', 'Blocks falling roller mist & dust'],
        ['Window glass / skirtings', 'Blue/green low-tack tape', 'Crisp lines, zero glue residue'],
        ['Door handles / sockets', 'Remove (power off) or wrap snug', 'No messy paint rings'],
      ],
    },
    diagram: {
      title: 'Peeling Painter’s Tape for Crisp Lines',
      ascii:
        '       [Fresh Paint]\n' +
        '    ──────────────────┐   Peel slowly at ~45°\n' +
        '                      \\\\  (while slightly tacky/dry!)\n' +
        '                       \\\\► [Tape]',
      description: 'Low-angle gentle peeling shears a crisp line without tearing cured soft emulsion sheets.',
    },
    workedExamples: [
      {
        problem: 'A decorator lays thin glossy plastic sheets over shiny marble stairs to paint a high stairwell. Why is this hazardous?',
        steps: [
          'Thin plastic slides effortlessly underfoot on smooth marble.',
          'Wet emulsion drips sit on top of plastic without absorbing, turning stairs into a wet ice rink.',
          'Tape heavy breathable canvas drop cloths firmly flat instead.',
        ],
        answer: 'High slip-and-fall hazard plus wet paint tracking; use taped heavy canvas cloths on floors/stairs.',
      },
    ],
    keyPoints: [
      'Use heavy canvas/paper on floors; use light plastic draped over furniture.',
      'Peel low-tack painter’s tape slowly at 45° rather than waiting weeks in sun.',
      'Fold dirty drop cloths paint-side IN after every room.',
    ],
    topicSummary: 'Thoughtful masking, canvas floor protection, removed plates, and timed tape peeling guarantee spotless client handovers.',
    practiceQuestions: [
      { question: 'Why is heavy canvas preferred over thin glossy plastic sheets for protecting tiled floors?', options: ['Canvas is transparent', 'Canvas is slip-resistant and absorbs drips so shoes don’t track wet paint', 'Plastic breaks brushes', 'Canvas costs zero'], answer: 'Canvas is slip-resistant and absorbs drips so shoes don’t track wet paint', explanation: 'Prevents dangerous slips and smeared footprints.' },
      { question: 'At what angle should painter’s tape be pulled back to minimize tearing freshly dried paint edges?', options: ['Straight outward at 90°', 'Slowly back at a low ~45° angle', 'Yank straight up fast', 'Leave on for 6 months'], answer: 'Slowly back at a low ~45° angle', explanation: 'Low shear peels cleanly along the seam.' },
      { question: 'What happens if cheap beige masking tape is left stuck on sunny window glass for weeks?', options: ['Turns blue', 'Sunlight bakes adhesive hard onto glass making removal very difficult', 'Falls off neatly', 'Cleans glass'], answer: 'Sunlight bakes adhesive hard onto glass making removal very difficult', explanation: 'Use UV-rated low-tack painter’s tape and remove promptly.' },
      { question: 'How should dirty canvas drop cloths be folded between rooms?', options: ['Wet dirty-side facing out', 'Paint-side folded cleanly INWARD', 'Crumpled into a wet ball', 'Tossed on sofa'], answer: 'Paint-side folded cleanly INWARD', explanation: 'Keeps clean carpets free of transfer smudges.' },
      { question: 'What is the cleanest safest way to avoid painting over plastic electrical light-switch covers?', options: ['Paint directly over them', 'Switch breaker OFF and unscrew cover plates before rolling', 'Cover with wet tissue', 'Scratch paint off live'], answer: 'Switch breaker OFF and unscrew cover plates before rolling', explanation: 'Power-off removal gives museum-crisp edges.' },
      { question: 'Which trick stops accent wall paint from seeping under tape across slightly bumpy plaster?', options: ['Press loosely', 'Brush a thin clear seal of the BASE wall colour over the tape edge first', 'Dump extra water', 'Peel immediately wet'], answer: 'Brush a thin clear seal of the BASE wall colour over the tape edge first', explanation: 'Micro-seals tiny valleys invisibly before applying dark accent paint.' },
    ],
  },
  {
    id: 'sss-painting-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'Third Term',
    order: 21,
    title: 'Cleaning Brushes, Rollers & Thinners',
    summary: 'Water-based vs oil-based tool cleanup, brush comb & spinner care, hanging bristles straight, reusing settled solvent, and eco-safe disposal.',
    readMinutes: 11,
    introduction:
      'A high-grade brush cared for properly serves cleanly for years; neglected for one evening, it turns into a useless rock-hard club. Smart wash routines also keep toxic solvents completely out of household drains and rivers.',
    definitions: [
      { term: 'Brush Comb', meaning: 'Stiff toothed tool combed gently from ferrule to tips to clear trapped heel paint and straighten bent bristles.' },
      { term: 'Roller Scraper (5-in-1 Tool)', meaning: 'Curved notched blade pulling up to 80% of excess wet paint straight back into the bucket BEFORE washing!' },
      { term: 'Settling & Decanting Thinner', meaning: 'Pouring dirty paint-cleaning thinner into a sealed clear jar; heavy pigment settles overnight so clean clear solvent pours off top for reuse!' },
      { term: 'Brush Keeper / Jacket', meaning: 'Original cardboard sleeve or slotted wrap keeping clean drying bristles aligned flat and straight.' },
      { term: 'Solidifying Leftover Latex', meaning: 'Mixing old unusable water paint with sand, sawdust, or cat litter so it hardens solid before lawful refuse disposal.' },
      { term: 'Two-Bucket Rinse', meaning: 'Washing solvent brushes first in dirty wash jar, then final rinse in clean solvent to cut waste drastically.' },
    ],
    formulas: [
      { label: 'Zero-Drain Waste Rule', expression: 'NEVER Pour Solvents, Thinners, or Oil Paint Down Sinks or Gutters!', notes: 'Solvent vapours explode inside sewers and poison fish and drinking water boreholes!' },
    ],
    notes: [
      'Always spin/squeeze excess water straight out, wrap bristles snugly inside their cardboard jacket, and hang vertically—NEVER stand clean wet brushes upright resting on their tips!',
    ],
    sections: [
      {
        heading: 'Cleaning Water-Based Emulsion Tools',
        paragraphs: [
          'Scrape excess emulsion firmly back into the tin first (saves paint AND cuts rinse water!). Rinse thoroughly under lukewarm soapy water squeezing down from ferrule to tip until run-off runs crystal clear. Spin dry and store flat or hanging.',
        ],
      },
      {
        heading: 'Cleaning Solvent-Based Gloss Tools',
        paragraphs: [
          'Work excess gloss onto scrap newspaper first. Swirl inside Jar #1 (recycled thinner) combing through the heel, wipe dry on rags, swirl briefly in Jar #2 (fresh thinner), wash final oil residue with dish soap and warm water, then hang to dry cleanly.',
        ],
      },
    ],
    typesList: [
      { name: 'Emulsion Wash', description: 'Scrape → warm soapy rinse → comb → dry jacket.' },
      { name: 'Alkyd / Gloss Wash', description: 'Newspaper wipe → 2-jar thinner → dish soap → hang.' },
      { name: 'Recovered Solvent', description: 'Settle pigment 24 hrs → decant clear reusable top layer.' },
    ],
    characteristics: [
      'Curved-heel dried paint destroys bristle flex permanently.',
      'Re-using decanted thinner slashes solvent purchase cost by 60–70%.',
    ],
    advantages: [
      'Extends expensive brush/roller life dramatically and protects Nigerian waterways.',
    ],
    disadvantages: [
      'Leaving brushes soaking upright overnight bends tips permanently crooked.',
    ],
    table: {
      title: 'Quick Paint Tool Cleanup Guide',
      headers: ['Paint Chemistry', 'Primary Rinse', 'Final Conditioning'],
      rows: [
        ['Acrylic / Silk Emulsion', 'Scrape + soapy warm water', 'Comb straight, sleeve, hang'],
        ['Alkyd Gloss / Varnish', '2-jar mineral thinner', 'Dish soap rinse, dry, sleeve'],
        ['2-Pack Epoxy', 'Manufacturer epoxy thinner', 'Clean BEFORE pot life cures!'],
      ],
    },
    diagram: {
      title: 'Recycling Dirty Solvent Thinner',
      ascii:
        '   Day 1 (Cloudy)          Day 2 (Settled Overnight!)\n' +
        '   │~~~~~~~~~~~│           │───────────│ ──► Pour clear top off & REUSE!\n' +
        '   │ muddy mix │           │  CLEAR    │\n' +
        '   │~~~~~~~~~~~│           │▒▒Sludge▒▒▒│ ──► Seal dry & dispose safely',
      description: 'Gravity settles heavy pigment sludge, turning expensive used thinner crystal clear again.',
    },
    workedExamples: [
      {
        problem: 'A student finishes painting gloss trim with a 50 mm brush and plans to throw half a litre of dirty turpentine straight down the backyard gutter. Give the correct alternative.',
        steps: [
          'Turpentine pollutes soil, drains, and groundwater and creates fire vapour risks.',
          'Pour dirty turpentine into a labelled sealed glass/metal jar and let pigment settle overnight.',
          'Pour the clear upper thinner into a clean bottle to reuse next job; solidify sludge with dry sand before sealed waste disposal.',
        ],
        answer: 'Settle pigment in a sealed jar overnight, decant clear thinner for reuse, and solidify sludge safely.',
      },
    ],
    keyPoints: [
      'Scrape 80% of wet paint back into the tin BEFORE rinsing rollers or brushes.',
      'Never stand drying brushes on their bristle tips—hang or lay flat in sleeves.',
      'Recycle dirty thinner by settling and never dump solvents into drains.',
    ],
    topicSummary: 'Scraping first, two-jar solvent recovery, combed drying, and safe solid waste care preserve tools and clean water.',
    practiceQuestions: [
      { question: 'Why should a curved 5-in-1 scraper pull excess wet paint off a roller BEFORE washing in water?', options: ['To bend the core', 'Saves usable paint and prevents thick wash waste going down drains', 'To shrink roller width', 'Changes colour'], answer: 'Saves usable paint and prevents thick wash waste going down drains', explanation: 'Removes most liquid coating right back into the tin.' },
      { question: 'How should freshly washed wet paint brushes be stored while drying?', options: ['Standing hard on bristle tips in a cup', 'Hanging straight down or laid flat wrapped in their original sleeve', 'Baked in oven', 'Tied tightly in knots'], answer: 'Hanging straight down or laid flat wrapped in their original sleeve', explanation: 'Preserves straight crisp chisel tips.' },
      { question: 'How can dirty used mineral thinner be recycled economically in a workshop?', options: ['Filter through coffee cup while hot', 'Let pigment settle overnight in a sealed jar, then pour clear thinner off the top', 'Mix with drinking water', 'Pour straight into drain'], answer: 'Let pigment settle overnight in a sealed jar, then pour clear thinner off the top', explanation: 'Separates reusable clear solvent from settled sludge.' },
      { question: 'What is the safest way to dispose of a small leftover bit of unusable water-based emulsion?', options: ['Dump into street gutter', 'Mix with dry sand/sawdust until completely solid before disposal', 'Pour into toilet', 'Leave uncovered near food'], answer: 'Mix with dry sand/sawdust until completely solid before disposal', explanation: 'Solid waste cannot leak into groundwater.' },
      { question: 'Which tool safely removes dried paint crumbs trapped near a brush’s metal ferrule?', options: ['Brush comb', 'Cold chisel', 'Hammer', 'Plumb bob'], answer: 'Brush comb', explanation: 'Teeth clear packed heel paint without ripping bristles.' },
      { question: 'Why is dish soap + warm water often used AFTER rinsing an oil-paint brush in thinner?', options: ['Turns water to gloss', 'Removes residual oily film so bristles dry soft and supple', 'Hardens steel ferrule', 'Adds fragrance only'], answer: 'Removes residual oily film so bristles dry soft and supple', explanation: 'Prevents sticky stiff bristles during storage.' },
    ],
  },
  {
    id: 'sss-painting-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'Third Term',
    order: 22,
    title: 'Estimating Area & Paint Quantity',
    summary: 'Measuring gross/net room wall areas, deducting doors & windows, coverage rates (m²/L), multi-coat calculations, and rounding to commercial tins.',
    readMinutes: 12,
    introduction:
      'Buying 10 buckets when a flat only needs 6 wastes client funds; running 2 litres short halts painters mid-wall! Quick reliable area arithmetic predicts exact paint drums, primer, and labour hours before starting.',
    definitions: [
      { term: 'Spreading Rate (Coverage)', meaning: 'Square metres covered by 1 litre of paint in ONE coat (commonly ~8–12 m²/L smooth walls; ~4–6 m²/L rough texture).' },
      { term: 'Gross Wall Area', meaning: 'Total room perimeter × ceiling height BEFORE subtracting doors and windows.' },
      { term: 'Net Paintable Area', meaning: 'Gross wall area minus major doors, wardrobes, and window glass openings.' },
      { term: 'Number of Coats', meaning: 'Count primer + undercoat + topcoats separately (usually 1 primer + 2 topcoats for colour changes!).' },
      { term: 'Tin Sizes (Nigeria)', meaning: 'Standard commercial containers: 1 L, 4 L (gallon), and 20 L drum (bucket).' },
      { term: 'Wastage / Allowance', meaning: 'Extra ~10% margin for roller retention, cutting-in, minor surface porosity, and future touch-ups.' },
    ],
    formulas: [
      { label: 'Litres of Paint Formula', expression: 'Litres = (Net Area × Number of Coats) ÷ Spreading Rate (m²/L) × 1.10', notes: 'Add ~10% margin and round UP to practical whole 4 L / 20 L tins!' },
    ],
    notes: [
      'Rough sandcrete blocks or raw textured plaster cut spreading rate nearly in HALF compared to smooth POP-screeded interior walls!',
    ],
    sections: [
      {
        heading: 'Measuring a Room in Under 60 Seconds',
        paragraphs: [
          'Perimeter = 2 × (Length + Width). Multiply by ceiling height for gross wall area. Deduct standard doors (~1.9 m² each) and windows (~1.5–2.0 m²). Remember ceiling area separately (= Length × Width) because ceilings usually use flat white matte rather than wall colour!',
        ],
      },
      {
        heading: 'Accounting for Dramatic Colour Shifts',
        paragraphs: [
          'Changing a bright pale wall to deep navy, or covering dark maroon with crisp cream, often demands an extra coat (3 topcoats instead of 2) or a tinted grey/white undercoat—always factor that into your litre calculation.',
        ],
      },
    ],
    typesList: [
      { name: 'Smooth POP / Plaster', description: '~10–12 m²/L per coat (silk/matte interior).' },
      { name: 'Medium Roller Plaster', description: '~8–10 m²/L per coat.' },
      { name: 'Rough Exterior Render', description: '~5–6 m²/L per coat (thick acrylic/textured).' },
    ],
    characteristics: [
      '20 L drums cost noticeably less per litre than buying five separate 4 L gallons.',
      'Always leave 0.5–1 L labelled reserve for future scuff touch-ups.',
    ],
    advantages: [
      'Exact measurements keep quotations competitive and avoid stalled crews awaiting deliveries.',
    ],
    disadvantages: [
      'Forgetting rough-wall porosity leaves estimates dramatically short outdoors.',
    ],
    table: {
      title: 'Typical Paint Spreading Rates (Single Coat)',
      headers: ['Paint & Surface', 'Approx. m² / Litre', 'For 2 Coats (m²/L)'],
      rows: [
        ['Interior emulsion (smooth wall)', '10 – 12', '5 – 6'],
        ['Exterior masonry (rough wall)', '5 – 6', '2.5 – 3'],
        ['Alkyd gloss on wood/metal', '12 – 14', '6 – 7'],
        ['Primer / Undercoat', '8 – 10', '4 – 5'],
      ],
    },
    diagram: {
      title: 'Step-by-Step Room Paint Calculation',
      ascii:
        '  2 × (L + W) × H  = Gross Wall Area\n' +
        '  − Doors/Windows  = Net Paintable Area (m²)\n' +
        '  × Coats ÷ (m²/L) = Net Litres\n' +
        '  × 1.10 (+10%)    = Round UP to 20 L / 4 L tins!',
      description: 'Four quick multiplications convert room tape readings straight into a purchasing list.',
    },
    workedExamples: [
      {
        problem: 'A bedroom is 5 m × 4 m × 3 m high, with 1 door (2 m²) and 2 windows (1.5 m² each). Find litres of silk emulsion for 2 coats at 10 m²/L (+10% margin).',
        steps: [
          'Perimeter = 2 × (5 + 4) = 18 m → Gross wall area = 18 × 3 = 54 m².',
          'Deduct openings: 2 + (2 × 1.5) = 5 m² → Net wall area = 54 − 5 = 49 m².',
          '2 coats area = 49 × 2 = 98 m².',
          'Base litres = 98 ÷ 10 = 9.8 L → +10% = 10.78 L.',
          'Buy three 4 L gallons (12 L total), leaving ~1.2 L for touch-ups!',
        ],
        answer: '10.8 L calculated → order 3 × 4 L tins (12 L total).',
      },
    ],
    keyPoints: [
      'Always deduct doors & windows, then calculate Ceiling separately (L × W).',
      'Divide (Net Area × Coats) by realistic spreading rate (lower outdoors!).',
      'Add ~10% wastage/touch-up margin and round UP to commercial tin sizes.',
    ],
    topicSummary: 'Accurate room geometry, realistic spreading rates, and commercial tin rounding keep every painting job on budget.',
    practiceQuestions: [
      { question: 'What is the perimeter of a rectangular lounge measuring 6 m long × 4 m wide?', options: ['10 m', '16 m', '20 m', '24 m'], answer: '20 m', explanation: '2 × (6 + 4) = 20 m.' },
      { question: 'A net wall area of 60 m² needs 2 coats at a spreading rate of 10 m²/L (no waste). Litres needed:', options: ['6 L', '10 L', '12 L', '20 L'], answer: '12 L', explanation: '(60 × 2) ÷ 10 = 12 L.' },
      { question: 'How does rough exterior sandcrete render affect paint spreading rate compared to smooth POP interior plaster?', options: ['Doubles coverage', 'Cuts coverage nearly in half (needs more litres/m²)', 'No effect', 'Zero paint absorbed'], answer: 'Cuts coverage nearly in half (needs more litres/m²)', explanation: 'Pores and textured ridges increase true surface area.' },
      { question: 'Which formula gives the area of a flat rectangular ceiling for white matte paint?', options: ['2 × (L + W)', 'L × W', 'L × W × H', 'L ÷ W'], answer: 'L × W', explanation: 'Floor footprint equals flat ceiling area.' },
      { question: 'If calculations yield 14.2 L needed, which Nigerian retail combination minimizes shortage risk economically?', options: ['Three 4 L tins (12 L)', 'Four 4 L tins (16 L) or one 20 L drum', 'One 1 L tin', 'Ten 1 L tins'], answer: 'Four 4 L tins (16 L) or one 20 L drum', explanation: 'Never round DOWN—check bulk 20 L drum price too.' },
      { question: 'Why is an extra 10% allowance normally added after calculating net wall paint litres?', options: ['To spill intentionally', 'For roller absorption, cutting-in, porosity, and touch-up reserve', 'To avoid measuring doors', 'To raise dry time'], answer: 'For roller absorption, cutting-in, porosity, and touch-up reserve', explanation: 'Prevents frustrating mid-wall shortages.' },
    ],
  },
  {
    id: 'sss-painting-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'Third Term',
    order: 23,
    title: 'Quoting Jobs & Client Colour Advice',
    summary: 'Itemized quotes (materials vs labour), site inspection checklists, deposit schedules, colour consultation etiquette, and warranty handovers.',
    readMinutes: 11,
    introduction:
      'Technical skill alone does not build a thriving decorating company. Clear itemized written quotes, honest timelines, helpful lighting-aware colour advice, and spotless final walkthroughs turn one-time clients into lifelong referrals.',
    definitions: [
      { term: 'Site Survey', meaning: 'Pre-quote walkthrough measuring walls, inspecting cracks/damp/mould, access heights, and furniture load.' },
      { term: 'Labour-Only vs. All-In Quote', meaning: 'All-in includes paint, primers, tape, and labour; labour-only covers workmanship while the client buys materials.' },
      { term: 'Payment Milestone', meaning: 'Structured staged payments (e.g., 60% mobilization, 30% mid-work, 10% upon clean sign-off inspection).' },
      { term: 'Written Scope of Work', meaning: 'Exact specification listing room names, paint brand/sheen, coat count, prep steps, and exclusions.' },
      { term: 'Snagging List', meaning: 'Final joint walkthrough identifying tiny missed edge specks for immediate touch-up before handover.' },
      { term: 'Swatch Board', meaning: 'Painted A4 sample panel shown to clients inside the actual room morning and evening before buying 20 L drums.' },
    ],
    formulas: [
      { label: 'Clear Professional Quote Equation', expression: 'Quote = (Paint + Consumables) + (Man-Days × Daily Rate) + Transport/Overhead + Profit', notes: 'Never skip consumables like masking tape, sandpaper, rollers, filler, and drop sheets!' },
    ],
    notes: [
      'Always agree written exclusions clearly (e.g., fixing leaking roofs, heavy furniture removal, or extra dark-to-white third coats).',
    ],
    sections: [
      {
        heading: 'Advising Clients Gently on Colour',
        paragraphs: [
          'Ask how the room is used, who lives there, what curtains/sofa tones stay, and how sunlight enters. Never pick dark intense colours off a tiny paper fan deck alone—paint two coats on an A4 card so the client holds it next to tiles and daylight safely.',
        ],
      },
      {
        heading: 'Handling Hidden Extras Professionally',
        paragraphs: [
          'If stripping old peeling wallpaper exposes cracked wet plaster behind it, pause politely, show photos to the client, and agree a written variation price BEFORE continuing extra work.',
        ],
      },
    ],
    typesList: [
      { name: 'Itemized Quote', description: 'Breaks down prep, rooms, paint brand, coat count, and consumables.' },
      { name: 'Colour Swatch Sign-Off', description: 'Prevents "that looks too blue!" disputes after finishing.' },
      { name: 'Final Snagging Walkthrough', description: 'Joint daylight check ensuring 100% client satisfaction.' },
    ],
    characteristics: [
      'Quoting by exact paint brand/tier protects against unfair comparisons with watered-down quotes.',
      'Leaving labelled leftover touch-up tins impresses every homeowner.',
    ],
    advantages: [
      'Clear paperwork protects both client budget and decorator cash flow.',
    ],
    disadvantages: [
      'Verbal "trust me" agreements trigger bitter disputes over coat counts and cleanups.',
    ],
    table: {
      title: 'Professional Quote Structure Checklist',
      headers: ['Section', 'Must Clearly State', 'Why'],
      rows: [
        ['Scope & Prep', 'Scraping, filling, priming, # coats', 'Sets realistic finish expectations'],
        ['Materials Spec', 'Exact brand, tier, finish, colour codes', 'Avoids cheap paint substitution'],
        ['Timeline & Access', 'Start date, working hrs, drying days', 'Coordinates family/office life'],
        ['Payment Terms', 'Mobilization %, balance on sign-off', 'Protects material cash flow'],
      ],
    },
    diagram: {
      title: 'Client Project Lifecycle',
      ascii:
        '  Site Survey ──► Swatch Sign-Off ──► Written Quote + Deposit\n' +
        '                                              │\n' +
        '  Snagging & Referral ◄── Clean Execution ◄───┘',
      description: 'Formal sign-offs at swatch and handover stages build effortless 5-star trust.',
    },
    workedExamples: [
      {
        problem: 'A client asks for a fast verbal price to paint a 3-bedroom flat "cheaply" without letting you inspect. What is the professional response?',
        steps: [
          'Explain politely that cracked plaster, dampness, height, and current dark colours change labour and primer costs drastically.',
          'Schedule a free 20-minute site survey to measure rooms accurately.',
          'Deliver a crisp itemized written quote showing exact paint brand, coat count, and timeline.',
        ],
        answer: 'Politely decline blind guessing; conduct a brief site survey and issue an itemized written quote.',
      },
    ],
    keyPoints: [
      'Always include consumables (sandpaper, filler, tape, sleeves) in every quote.',
      'Confirm colour choices on large A4 sample cards inside the real room lighting.',
      'Run a joint snagging walkthrough before closing final payment.',
    ],
    topicSummary: 'Transparent written quotes, real-room colour advice, staged payments, and snagging reviews power thriving painting businesses.',
    practiceQuestions: [
      { question: 'Why should a quote list consumables like masking tape, sandpaper, and filler separately?', options: ['To confuse clients', 'Small consumables add significant real job cost and prevent hidden losses', 'Only for big factories', 'They are free'], answer: 'Small consumables add significant real job cost and prevent hidden losses', explanation: 'Forgetting sundries quietly eats profit margin.' },
      { question: 'What is a "snagging list" at the end of a decorating contract?', options: ['A bill for tools', 'Joint final walkthrough noting minor edge specks for touch-up before handover', 'A list of suppliers', 'Paint colour wheel'], answer: 'Joint final walkthrough noting minor edge specks for touch-up before handover', explanation: 'Guarantees spotless sign-off.' },
      { question: 'Why should clients approve a painted A4 card in the actual room rather than a tiny paper strip?', options: ['Cards weigh more', 'Small strips look deceptive under different daylight/bulb hues', 'Cheaper paper', 'Avoids priming'], answer: 'Small strips look deceptive under different daylight/bulb hues', explanation: 'Prevents surprise colour regrets across big walls.' },
      { question: 'What is the main difference between an "all-in" quote and a "labour-only" quote?', options: ['All-in skips ceilings', 'All-in supplies both paint materials and workmanship; labour-only supplies work only', 'Labour-only is always higher', 'No difference'], answer: 'All-in supplies both paint materials and workmanship; labour-only supplies work only', explanation: 'Clarifies who purchases drums and primers.' },
      { question: 'If hidden severe damp plaster is discovered AFTER stripping old paint, the decorator should:', options: ['Hide it quickly', 'Pause, show the client, and agree a written variation before extra repair', 'Quit silently', 'Paint wet'], answer: 'Pause, show the client, and agree a written variation before extra repair', explanation: 'Builds trust and avoids unapproved billing surprises.' },
      { question: 'Why should leftover matching touch-up tins be labelled with room name and date at handover?', options: ['Decoration', 'Makes future minor scuff repairs exact and earns repeat referrals', 'Required by police', 'Stops paint drying'], answer: 'Makes future minor scuff repairs exact and earns repeat referrals', explanation: 'Delights homeowners effortlessly.' },
    ],
  },
  {
    id: 'sss-painting-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-painting',
    term: 'Third Term',
    order: 24,
    title: 'Eco-Friendly Low-VOC Paints',
    summary: 'Understanding VOCs, indoor air quality, zero-VOC acrylics, clay/lime natural paints, anti-bacterial hospital coats, and green career trends.',
    readMinutes: 11,
    introduction:
      'Headaches, dizzy eyes, and lingering "fresh paint smell" inside closed bedrooms come from evaporating volatile organic compounds (VOCs). Modern low- and zero-VOC paints protect families, asthmatic children, and painters while matching traditional durability.',
    definitions: [
      { term: 'VOC (Volatile Organic Compound)', meaning: 'Carbon-based solvents evaporating into indoor air during and after painting, linked to headaches, asthma irritation, and smog.' },
      { term: 'Low-VOC / Zero-VOC Paint', meaning: 'Water-based formulations limiting harmful solvent emission typically to < 50 g/L (low) or < 5 g/L (zero).' },
      { term: 'Indoor Air Quality (IAQ)', meaning: 'Cleanliness and breathability of air inside homes, schools, clinics, and offices.' },
      { term: 'Limewash / Mineral Paint', meaning: 'Traditional breathable natural slaked-lime or silicate coating resisting mould naturally with zero synthetic plastics.' },
      { term: 'Lead-Free & Mercury-Free', meaning: 'Modern regulatory paint standard banning toxic heavy metals that damage children’s developing brains.' },
      { term: 'Green / Eco Certification', meaning: 'Independent testing seals confirming safer low-emission, low-toxin coating chemistry.' },
    ],
    formulas: [
      { label: 'VOC Comparison Scale', expression: 'Oil Gloss (~300–450 g/L)  >>  Standard Emulsion (~50–100 g/L)  >>  Zero-VOC (< 5 g/L)', notes: 'Choosing zero-VOC inside occupied bedrooms and hospitals lets people move back the very same day!' },
    ],
    notes: [
      'Even "zero-VOC" base paints may gain small VOC amounts once dark universal tinting colourants are added—always cross-ventilate freshly painted rooms!',
    ],
    sections: [
      {
        heading: 'Where Low-VOC Coatings Matter Most',
        paragraphs: [
          'Hospitals, maternity wards, nurseries, primary schools, hotels, and air-conditioned offices where windows stay shut benefit dramatically from zero-VOC washable acrylics—zero harsh fume downtime means rooms re-open rapidly and staff suffer zero nausea.',
        ],
      },
      {
        heading: 'Responsible Entrepreneurship in Sustainable Decorating',
        paragraphs: [
          'Eco-conscious Nigerian homeowners and green-certified commercial towers actively pay premium fees for verified lead-free, zero-VOC, heat-reflective cool-roof coatings, plus tidy low-waste brush recovery practices.',
        ],
      },
    ],
    typesList: [
      { name: 'Zero-VOC Acrylic Emulsion', description: 'Safe fast-return interiors for nurseries, clinics, and offices.' },
      { name: 'Natural Lime / Clay Wash', description: 'Ultra-breathable matte heritage aesthetic with natural alkalinity.' },
      { name: 'Cool-Roof Reflective Coat', description: 'White elastomeric solar coating cutting upper-floor heat dramatically.' },
    ],
    characteristics: [
      'Low odour lets hotels repaint guest rooms between morning checkout and evening check-in.',
      'Modern zero-VOC binders now rival older vinyl/alkyd paints in scrubbability.',
    ],
    advantages: [
      'Dramatically safer lungs for painters breathing coatings 40 hours every week.',
      'Zero toxic lead/mercury hazard for toddlers chewing painted window sills.',
    ],
    disadvantages: [
      'Slightly higher upfront tin price (offset by zero fume downtime and longer life).',
    ],
    table: {
      title: 'Traditional Solvent vs. Eco Low-VOC Comparison',
      headers: ['Feature', 'Traditional Alkyd Oil', 'Zero-VOC Water Acrylic'],
      rows: [
        ['Approx. VOC Level', 'High (300–450 g/L)', 'Ultra-low (< 5 g/L)'],
        ['Odour / Re-Entry Time', 'Strong fumes (days)', 'Minimal (same day)'],
        ['Indoor Yellowing', 'Yellows in dim corners', 'Stays true crisp white'],
        ['Tool Cleanup', 'Flammable thinner', 'Soap & warm water'],
      ],
    },
    diagram: {
      title: 'Indoor Air Recovery After Painting',
      ascii:
        '  VOC Fumes\n' +
        '    High |\\  Oil Enamel (lingers days!)\n' +
        '         | \\___\n' +
        '         |     \\_______\n' +
        '    Low  |*. Zero-VOC (fades cleanly in hours!)\n' +
        '         +──────────────────► Time',
      description: 'Low/zero-VOC coatings protect occupants and painters from prolonged off-gassing exposure.',
    },
    workedExamples: [
      {
        problem: 'A children’s clinic needs its waiting room repainted over a single weekend without triggering asthma attacks on Monday morning. Recommend paint & procedure.',
        steps: [
          'Avoid solvent oil gloss or high-VOC strong-odour coatings.',
          'Specify verified lead-free, zero-VOC washable satin acrylic.',
          'Cross-ventilate with open windows and fans continuously throughout painting and 48-hour cure.',
        ],
        answer: 'Lead-free, zero-VOC washable satin acrylic with continuous fan cross-ventilation.',
      },
    ],
    keyPoints: [
      'VOCs evaporate into indoor air causing irritation, headaches, and asthma triggers.',
      'Zero-VOC water acrylics clean with soap/water and allow same-day room return.',
      'Verify lead-free labels everywhere children live, sleep, or study.',
    ],
    topicSummary: 'Eco-friendly zero-VOC, lead-free, breathable mineral, and cool-roof coatings safeguard health and unlock modern green markets.',
    practiceQuestions: [
      { question: 'What does VOC stand for in paint chemistry and indoor air quality?', options: ['Very Oily Colour', 'Volatile Organic Compound', 'Vertical Oxide Coat', 'Vinyl Oil Coating'], answer: 'Volatile Organic Compound', explanation: 'Carbon-based solvents evaporating into breathable air.' },
      { question: 'Which coating is BEST suited for repainting an occupied maternity ward or nursery room?', options: ['High-VOC industrial lacquer', 'Zero-VOC lead-free washable acrylic emulsion', 'Bitumen tar paint', 'Leaded enamel'], answer: 'Zero-VOC lead-free washable acrylic emulsion', explanation: 'Eliminates harsh toxic fumes and heavy metal hazards.' },
      { question: 'Why was lead historically banned from modern household decorative paints?', options: ['It dried too fast', 'It is highly toxic, causing severe brain damage especially in young children', 'It smelled nice', 'It peeled in sun'], answer: 'It is highly toxic, causing severe brain damage especially in young children', explanation: 'Dust/chips ingested by children cause irreversible harm.' },
      { question: 'Even when buying a "zero-VOC" base bucket, what extra step may slightly raise final VOCs?', options: ['Opening the window', 'Adding concentrated universal tinting colourants', 'Stirring slowly', 'Using clean water'], answer: 'Adding concentrated universal tinting colourants', explanation: 'Always check tinted specs and ventilate well anyway.' },
      { question: 'How do white reflective cool-roof coatings benefit Nigerian top-floor apartments?', options: ['Absorb maximum sun heat', 'Reflect solar radiation to lower indoor temperatures and AC costs', 'Cause heavy rust', 'Trap rainwater'], answer: 'Reflect solar radiation to lower indoor temperatures and AC costs', explanation: 'High solar reflectance cuts roof heat transfer.' },
      { question: 'Which traditional natural paint uses slaked lime and breathes naturally with zero plastic resin?', options: ['Epoxy floor coat', 'Limewash / mineral paint', 'Alkyd gloss', 'Spray lacquer'], answer: 'Limewash / mineral paint', explanation: 'High pH naturally deters mould while breathing freely.' },
    ],
  },
];
