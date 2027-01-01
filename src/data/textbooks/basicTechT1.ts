import type {ExtraSubjectTopic} from '../../types';

export const BASIC_TECH_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-basic-tech-t1-s1',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'First Term',
    order: 1,
    title: 'Workshop Safety & Engineering Materials',
    summary: 'How technology shapes Nigerian daily life, workshop accident causes, and classifying wood, metals, ceramics, plastics, and rubber.',
    readMinutes: 10,
    introduction:
      'Basic Technology introduces JSS students to the practical science behind bridges, fans, bicycles, buildings, and phones! Before cutting your first board or filing steel, you must learn to work safely and pick the right engineering material for every job.',
    definitions: [
      { term: 'Technology', meaning: 'Using scientific knowledge, tools, and creativity to solve practical human problems faster and safer.' },
      { term: 'Workshop Safety', meaning: 'Rules, protective gear, and tidy habits that prevent cuts, burns, eye injuries, and electric shocks.' },
      { term: 'Natural Materials', meaning: 'Materials sourced directly from nature: wood, clay, stone, cotton, and natural rubber.' },
      { term: 'Synthetic / Processed Materials', meaning: 'Man-made or refined materials: steel, aluminium, glass, PVC plastic, and cement.' },
      { term: 'Hazard', meaning: 'Any condition or unsafe act capable of causing harm (wet floors, loose sleeves, blunt chisels).' },
      { term: 'Material Properties', meaning: 'Qualities like hardness, toughness, conductivity, elasticity, and water resistance determining where a material works best.' },
    ],
    formulas: [
      { label: 'Core Workshop Rule', expression: 'Safety First  →  Right Tool  →  Clean Bench  →  Sharp Mind!', notes: 'Most school workshop accidents happen from rushing, horseplay, or ignoring safety guards.' },
    ],
    notes: [
      'NEVER wear loose neckties, flapping sleeves, or dangling bracelets near spinning drills or lathes—moving shafts pull loose fabric in faster than you can blink!',
    ],
    sections: [
      {
        heading: 'Why We Group Engineering Materials',
        paragraphs: [
          'Engineers cannot build airplanes out of brittle clay or saucepans out of soft wood! Classifying materials into **wood, metals, ceramics, plastics, and rubber** helps designers match strength, heat resistance, weight, and cost.',
        ],
      },
      {
        heading: 'Technology in Nigerian Communities',
        paragraphs: [
          'From solar boreholes and cassava grinders to reinforced concrete bridges and mobile banking phones, technology turns local effort into reliable progress—creating jobs for technicians, architects, and engineers.',
        ],
      },
    ],
    typesList: [
      { name: 'Wood & Timber', description: 'Warm, renewable, easy to saw—doors, furniture, roofs.' },
      { name: 'Metals', description: 'Strong, hard, conduct electricity/heat—pots, car frames, cables.' },
      { name: 'Ceramics & Glass', description: 'Heat/chemical resistant, brittle—tiles, bulbs, plates.' },
      { name: 'Plastics & Rubber', description: 'Light, waterproof, insulating—buckets, tyres, cable jackets.' },
    ],
    characteristics: [
      'Always keep workshop aisles completely swept clear of wood shavings, oil spills, and tangled cords.',
      'Return every hand tool cleanly to its shadow board after lessons.',
    ],
    advantages: [
      'Learning workshop habits early prepares students smoothly for engineering, medicine, architecture, and trades.',
    ],
    disadvantages: [
      'Horseplay and skipping eye goggles turn simple school practicals into serious eye injuries.',
    ],
    table: {
      title: 'Five Main Engineering Material Families',
      headers: ['Material Family', 'Key Property', 'Everyday Nigerian Example'],
      rows: [
        ['Wood', 'Easy to shape, insulates', 'Classroom desks, roof trusses'],
        ['Metals', 'Strong, conducts heat & power', 'Cooking pots, copper wires, gates'],
        ['Ceramics/Glass', 'Hard, heatproof, brittle', 'Floor tiles, window panes, insulators'],
        ['Plastics', 'Light, moulds easily, rust-free', 'Water tanks, jerrycans, pipework'],
        ['Rubber', 'Elastic, absorbs shock', 'Car tyres, shoe soles, gloves'],
      ],
    },
    diagram: {
      title: 'Engineering Material Family Tree',
      ascii:
        '                 [ Engineering Materials ]\n' +
        '        ┌──────────┼───────────┼──────────┐\n' +
        '     [Wood]     [Metals]   [Ceramics]  [Plastics/Rubber]',
      description: 'Every manufactured object picks materials from one or more of these core groups.',
    },
    workedExamples: [
      {
        problem: 'Choose the BEST engineering material for: (a) electrical wire core, (b) wire outer insulation jacket, (c) shock-absorbing motorcycle tyre.',
        steps: [
          '(a) Conducts electricity cleanly → Copper metal.',
          '(b) Blocks shock & bends flexibly → PVC plastic.',
          '(c) Grips roads and absorbs bumps elastically → Rubber.',
        ],
        answer: '(a) Copper, (b) PVC plastic, (c) Rubber.',
      },
    ],
    keyPoints: [
      'Technology applies science practically to solve everyday human needs.',
      'Prevent accidents by stopping horseplay, tidying spills, and securing loose clothes.',
      'Match wood, metals, ceramics, plastics, and rubber to their unique properties.',
    ],
    topicSummary: 'Safe disciplined workshops and smart material selection form the foundation of all Basic Technology practicals.',
    practiceQuestions: [
      { question: 'Which engineering material family is BEST suited for carrying electrical current inside house cables?', options: ['Wood', 'Metals (copper/aluminium)', 'Ceramics', 'Rubber'], answer: 'Metals (copper/aluminium)', explanation: 'Metals have free electrons conducting current efficiently.' },
      { question: 'Why must students tuck in neckties and roll up loose sleeves inside a workshop?', options: ['Looks stylish', 'Prevents fabric being dragged violently into spinning machines', 'Saves soap', 'Keeps wood dry'], answer: 'Prevents fabric being dragged violently into spinning machines', explanation: 'Loose clothes are a severe entanglement hazard.' },
      { question: 'Which material family is hard, resists intense heat, yet shatters easily if dropped?', options: ['Rubber', 'Softwood', 'Ceramics & glass', 'Copper'], answer: 'Ceramics & glass', explanation: 'Classic brittle heatproof properties.' },
      { question: 'Which of these is a classic NATURAL material rather than synthetic?', options: ['PVC pipe', 'Nylon rope', 'Timber wood', 'Polythene bag'], answer: 'Timber wood', explanation: 'Harvested directly from forest trees.' },
      { question: 'What is the main property making rubber ideal for vehicle tyres and electrician gloves?', options: ['Conducts lightning', 'Elasticity, grip, and electrical insulation', 'Heavy brittleness', 'Melts in rain'], answer: 'Elasticity, grip, and electrical insulation', explanation: 'Absorbs road shocks safely and blocks current.' },
      { question: 'Most accidents in school technology workshops happen primarily because of:', options: ['Too many windows', 'Carelessness, rushing, horseplay, or ignoring safety rules', 'Quiet voices', 'Swept floors'], answer: 'Carelessness, rushing, horseplay, or ignoring safety rules', explanation: 'Nearly all workshop injuries are preventable.' },
    ],
  },
  {
    id: 'ng-basic-tech-t1-s2',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'First Term',
    order: 2,
    title: 'Workshop Safety & Protective Gear',
    summary: 'Personal Protective Equipment (PPE), safe clothing, machine guards, workshop signs, lighting, ventilation, and safe posture when lifting heavy timber.',
    readMinutes: 10,
    introduction:
      'You only have ONE pair of eyes, ten fingers, and two lungs! Personal Protective Equipment (PPE) acts as your final armor whenever flying wood chips, sparks, dust, or heavy falling tools surprise you inside the workshop.',
    definitions: [
      { term: 'PPE (Personal Protective Equipment)', meaning: 'Wearable gear safeguarding specific body parts: goggles, apron, boots, gloves, masks, ear defenders.' },
      { term: 'Safety Goggles', meaning: 'Impact-resistant clear shields guarding eyes from sawdust, splinters, and hot metal sparks.' },
      { term: 'Apron / Overall', meaning: 'Close-fitting heavy cotton coat protecting clothes and skin while eliminating loose flapping ends.' },
      { term: 'Safety Boots', meaning: 'Steel-toe-capped rubber-soled footwear stopping crushed toes and electric shocks.' },
      { term: 'Workshop Safety Sign', meaning: 'Colour-coded notices: **Red** (ban/fire), **Yellow** (warning), **Blue** (mandatory), **Green** (safe/first aid).' },
      { term: 'Unsafe Act vs Unsafe Condition', meaning: 'Act = student fooling around with a chisel; Condition = broken frayed cable or oily floor left unattended.' },
    ],
    formulas: [
      { label: 'Universal Safety Sign Colour Code', expression: 'Red = Stop/Danger  |  Yellow = Warning  |  Blue = MUST Wear  |  Green = Exit / First Aid', notes: 'Learn these four colours—they are standard across factories, hospitals, and workshops worldwide!' },
    ],
    notes: [
      'NEVER wear loose **fabric gloves** while operating spinning drill presses or lathes—a spinning bit catches the glove fabric and twists fingers violently inside!',
    ],
    sections: [
      {
        heading: 'Safe Lifting Technique',
        paragraphs: [
          'When lifting heavy bags or steel bars, keep your **back straight**, stand close, bend your **knees**, grip firmly, and lift smoothly with your strong leg muscles—never bend awkwardly at the waist!',
        ],
      },
      {
        heading: 'Good Ventilation & Lighting',
        paragraphs: [
          'Workshops need open cross-ventilation windows to clear sawdust and paint fumes plus bright shadow-free lighting so saw blades and ruler marks stay crystal-clear.',
        ],
      },
    ],
    typesList: [
      { name: 'Goggles / Face Shield', description: 'Chiselling, grinding, hammering, sawing.' },
      { name: 'Dust Mask / Respirator', description: 'Sanding dry wood, MDF, or sweeping cement dust.' },
      { name: 'Ear Muffs / Plugs', description: 'Noisy power saws, grinders, generators.' },
      { name: 'Insulated / Leather Gloves', description: 'Handling sharp sheet metal or hot welded iron (NOT spinning drills!).' },
    ],
    characteristics: [
      'Check power cords for exposed copper before plugging ANY tool into sockets.',
      'Report damaged tool handles immediately rather than "managing" them.',
    ],
    advantages: [
      'Matching exact PPE to each task dramatically reduces lost school days and permanent injuries.',
    ],
    disadvantages: [
      'Skipping goggles for "just one quick cut" accounts for thousands of preventable eye injuries.',
    ],
    table: {
      title: 'Workshop Safety Sign Colours',
      headers: ['Colour', 'Category', 'Example Sign'],
      rows: [
        ['Red', 'Prohibition / Fire', 'NO SMOKING / Fire Extinguisher'],
        ['Yellow', 'Caution / Hazard', 'High Voltage / Slippery Floor'],
        ['Blue', 'Mandatory Action', 'WEAR SAFETY GOGGLES'],
        ['Green', 'Safe Condition', 'FIRST AID BOX / Emergency Exit'],
      ],
    },
    diagram: {
      title: 'Proper Safety Sign Shapes & Meanings',
      ascii:
        '   [RED Circle /] = Do NOT!       [YELLOW Triangle ▲] = Danger!\n' +
        '   [BLUE Circle ●] = MUST Wear!   [GREEN Square ■]    = Exit / Aid!',
      description: 'Quick shapes and colours communicate danger clearly even from across a noisy hall.',
    },
    workedExamples: [
      {
        problem: 'Identify each item below as an **Unsafe Act** or an **Unsafe Condition**: (a) Oil puddle left near the door, (b) Student running with an open sharp chisel.',
        steps: [
          '(a) A dangerous physical environment state → Unsafe Condition.',
          '(b) A careless human behaviour → Unsafe Act.',
        ],
        answer: '(a) Unsafe Condition  |  (b) Unsafe Act.',
      },
    ],
    keyPoints: [
      'Memorize Red (stop/fire), Yellow (warning), Blue (must wear), Green (exit/first aid).',
      'Bend knees and keep backs straight when lifting heavy workshop items.',
      'Never wear loose gloves near spinning drills or lathes.',
    ],
    topicSummary: 'Proper PPE, clear safety signage, clean well-lit spaces, and disciplined lifting keep every student safe in the workshop.',
    practiceQuestions: [
      { question: 'Which colour safety sign tells workers "YOU MUST wear safety goggles here"?', options: ['Red', 'Yellow', 'Blue', 'Green'], answer: 'Blue', explanation: 'Blue circular signs indicate mandatory PPE actions.' },
      { question: 'A green square sign with a white cross marks the location of the:', options: ['High voltage box', 'First Aid station', 'Fuel drum', 'Scrap bin'], answer: 'First Aid station', explanation: 'Green indicates safe condition and emergency aid.' },
      { question: 'Why should students NOT wear loose cloth gloves while operating a spinning drill press?', options: ['Gets dirty', 'Spinning bit can catch the glove and pull the hand violently in', 'Too expensive', 'Reduces speed'], answer: 'Spinning bit can catch the glove and pull the hand violently in', explanation: 'Keep bare hands safely clamped away from rotating bits.' },
      { question: 'A frayed live electrical cable lying across a damp workshop floor is an example of an:', options: ['Unsafe act', 'Unsafe condition', 'Good ventilation', 'Mandatory sign'], answer: 'Unsafe condition', explanation: 'Physical hazard built into the environment.' },
      { question: 'Which part of the body does the strongest work when lifting a heavy wooden beam safely?', options: ['Lower bent back', 'Neck muscles', 'Bent legs driving upward smoothly', 'One outstretched arm'], answer: 'Bent legs driving upward smoothly', explanation: 'Keeps the spine straight and injury-free.' },
      { question: 'Which PPE specifically guards against flying sharp metal chips when grinding or chiselling?', options: ['Apron alone', 'Safety goggles / face shield', 'Rubber sandals', 'Wristwatch'], answer: 'Safety goggles / face shield', explanation: 'Protects delicate eyes permanently.' },
    ],
  },
  {
    id: 'ng-basic-tech-t1-s3',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'First Term',
    order: 3,
    title: 'First Aid & Workshop Emergencies',
    summary: 'Aims of First Aid, essential school First Aid box items, ABC rescue checks, treating cuts, burns, fainting, and safe electric-shock rescue.',
    readMinutes: 10,
    introduction:
      'When a classmate slices a finger, spills hot solder, or faints from heat, calm smart action during the **first 60 seconds** saves lives and stops minor accidents from turning serious before a doctor arrives!',
    definitions: [
      { term: 'First Aid', meaning: 'Immediate temporary care given to an injured or suddenly ill person right on the spot before professional medical help arrives.' },
      { term: 'First Aid Box', meaning: 'Clean green-crossed kit holding sterile bandages, plasters, antiseptic, gauze, scissors, and gloves—NO expired items!' },
      { term: 'ABC of Resuscitation', meaning: '**A**irway (clear mouth/tilt head), **B**reathing (check chest rise), **C**irculation (pulse / chest compressions).' },
      { term: 'Direct Pressure', meaning: 'Pressing clean sterile gauze firmly straight onto a bleeding cut to slow blood loss and trigger clotting.' },
      { term: 'Shock (Medical)', meaning: 'Sudden dangerous drop in blood flow causing pale cold clammy skin—lay flat, elevate legs slightly, keep warm & calm.' },
      { term: 'Rescue Switch-Off', meaning: 'Cutting mains power FIRST (or using dry wood pole) before ever touching an electrocuted victim!' },
    ],
    formulas: [
      { label: 'Immediate Burn Rule', expression: 'Cool Running Water × 15–20 minutes  (NEVER butter, toothpaste, or oil!)', notes: 'Oils and toothpaste trap painful heat deeper inside the skin and invite nasty infections!' },
    ],
    notes: [
      'NEVER grab an electrocuted victim with bare hands while the circuit is still live—you become the **second victim instantly**! Switch off the breaker or pull them free with dry non-conductive wood/plastic.',
    ],
    sections: [
      {
        heading: 'Handling Minor Bleeding Cuts',
        paragraphs: [
          'Put on clean disposable gloves, rinse clean gently, press sterile gauze firmly over the wound for several minutes, raise the limb gently if bleeding heavily, and cover cleanly with an adhesive plaster or roller bandage.',
        ],
      },
      {
        heading: 'Fainting & Electric Shock Response',
        paragraphs: [
          'If someone faints from standing in heat, loosen tight collars, move to fresh cool shade, lay flat with legs raised ~30 cm on a bag, and let them breathe quietly—never force water into an unconscious person’s mouth!',
        ],
      },
    ],
    typesList: [
      { name: 'Antiseptic (e.g., Chlorhexidine)', description: 'Cleans minor scrapes safely against germs.' },
      { name: 'Sterile Gauze & Bandages', description: 'Controls bleeding and wraps wounds hygienically.' },
      { name: 'Disposable Gloves', description: 'Protects BOTH rescuer and victim from blood infections.' },
      { name: 'Scissors & Tweezers', description: 'Cuts dressings and lifts tiny wood splinters.' },
    ],
    characteristics: [
      'Stay calm, shout loudly for the teacher/adult, and never crowd around an injured victim.',
      'Re-check First Aid boxes monthly so empty bandages and expired items are replaced early.',
    ],
    advantages: [
      'Fast calm First Aid controls heavy bleeding, stops burn depth spreading, and saves lives.',
    ],
    disadvantages: [
      'Wrong folklore remedies (toothpaste on burns, dirty rags on cuts) worsen pain and infection.',
    ],
    table: {
      title: 'Quick Workshop Emergency Guide',
      headers: ['Emergency', 'First Immediate Action', 'Never Do!'],
      rows: [
        ['Electric Shock', 'Switch OFF power / use dry wood', 'Never touch live victim bare-handed'],
        ['Thermal Burn', 'Cool clean running water 15–20 min', 'Never rub oil, butter, or toothpaste'],
        ['Bleeding Cut', 'Gloves + firm sterile gauze pressure', 'Never use dusty dirty cloth'],
        ['Fainting', 'Cool shade, lay flat, raise legs', 'Never pour water into unconscious mouth'],
      ],
    },
    diagram: {
      title: 'Electric Shock Safe Rescue Sequence',
      ascii:
        '   [OFF Breaker!] ─► [Dry Wood Separation] ─► [Check ABC] ─► [Call Help!]',
      description: 'Stop electricity first so the rescuer never joins the casualty.',
    },
    workedExamples: [
      {
        problem: 'A student accidentally grabs a hot soldering iron leaving a red painful blister on the thumb. What exact 3 steps should follow?',
        steps: [
          '1. Hold the burnt thumb under cool (not icy!) clean running tap water for 15–20 minutes.',
          '2. Cover loosely with clean non-fluffy sterile gauze/cling wrap—DO NOT burst the blister!',
          '3. Report immediately to the teacher/school clinic and avoid applying toothpaste or oil.',
        ],
        answer: 'Cool water 15–20 min, sterile loose cover, keep blister intact.',
      },
    ],
    keyPoints: [
      'First Aid preserves life, prevents worsening, and promotes recovery until doctors take over.',
      'Cool burns strictly under running water 15–20 min—never apply oil or toothpaste.',
      'Cut electrical power FIRST before ever touching a shock victim.',
    ],
    topicSummary: 'ABC checks, calm sterile bleeding care, cool-water burn treatment, and safe shock isolation protect classmates during emergencies.',
    practiceQuestions: [
      { question: 'What is the FIRST safe step when seeing someone gripped by a live electric workshop socket?', options: ['Pull them bare-handed immediately', 'Splash water on them', 'Switch OFF mains power or separate with dry wood/plastic', 'Give cold drink'], answer: 'Switch OFF mains power or separate with dry wood/plastic', explanation: 'Protects rescuer from deadly electrocution.' },
      { question: 'Best immediate First Aid treatment for a minor hot-metal burn is:', options: ['Rub thick toothpaste on it', 'Cool clean running water for 15–20 minutes', 'Apply cooking palm oil', 'Burst any blister right away'], answer: 'Cool clean running water for 15–20 minutes', explanation: 'Draws trapped heat safely out of damaged tissue.' },
      { question: 'What does the letter "A" stand for in the life-saving ABC of First Aid?', options: ['Antiseptic', 'Airway (clear & open)', 'Ambulance', 'Alcohol'], answer: 'Airway (clear & open)', explanation: 'Airway, Breathing, Circulation.' },
      { question: 'Why should First Aiders wear disposable gloves before dressing a bleeding cut?', options: ['Keep nails pretty', 'Prevents blood-borne infections transferring between victim and rescuer', 'Makes gauze stick', 'Warms hands'], answer: 'Prevents blood-borne infections transferring between victim and rescuer', explanation: 'Essential hygiene barrier.' },
      { question: 'A classmate faints during afternoon heat. Which action is strictly DANGEROUS?', options: ['Loosen tight shirt collar', 'Move to shaded fresh air', 'Pour water straight into their unconscious mouth', 'Raise legs slightly'], answer: 'Pour water straight into their unconscious mouth', explanation: 'Causes choking and drowning into lungs!' },
      { question: 'What are the three primary goals of First Aid?', options: ['Cure, operate, discharge', 'Preserve life, prevent condition worsening, promote recovery', 'Scold, sweep, hide', 'Bandage every finger'], answer: 'Preserve life, prevent condition worsening, promote recovery', explanation: 'Core universal First Aid mission.' },
    ],
  },
  {
    id: 'ng-basic-tech-t1-s4',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'First Term',
    order: 4,
    title: 'Properties of Wood & Timber',
    summary: 'Cross-section parts of a tree trunk, hardwood vs softwood, Nigerian timber species (Iroko, Mahogany, Obeche), seasoning, defects, and plywood.',
    readMinutes: 11,
    introduction:
      'Nigeria’s lush rainforests gift builders incredible durable hardwoods like **iroko, mahogany, and opepe**! Knowing how trees grow, how seasoning dries sap safely, and how plywood beats solid boards keeps doors straight for generations.',
    definitions: [
      { term: 'Hardwood (Deciduous)', meaning: 'Broad-leaved slow-growing trees yielding dense strong timber (e.g., Iroko, Mahogany, Mansonia, Afara).' },
      { term: 'Softwood (Coniferous)', meaning: 'Needle-leaved fast-growing evergreen trees (e.g., Pine, Cedar, Spruce—lighter & easier to nail).' },
      { term: 'Heartwood vs Sapwood', meaning: 'Dark dense central **heartwood** (strong, rot-resistant) vs pale outer **sapwood** (soft, carries sap, eaten by insects!).' },
      { term: 'Timber Seasoning', meaning: 'Controlled drying removing excess green moisture (air drying or fast kiln drying) to stop warping and rot.' },
      { term: 'Manufactured Boards', meaning: 'Engineered sheets like **Plywood**, **MDF**, and **Particleboard** combining veneers/fibres with strong glue.' },
      { term: 'Timber Defects', meaning: 'Warping, bowing, twisting, knots, checks, and splits caused by poor growth or hurried drying.' },
    ],
    formulas: [
      { label: 'Moisture Content Formula (%)', expression: 'MC (%) = [(Wet Weight − Dry Weight) ÷ Dry Weight] × 100%', notes: 'Well-seasoned furniture wood sits near **10–15% MC**; wet green timber can exceed 50%!' },
    ],
    notes: [
      'Even **balsa** is classed botanically as a **hardwood**—the terms Hardwood vs Softwood describe **leaf/seed type** (broad-leaf vs cone-needle), not always hardness!',
    ],
    sections: [
      {
        heading: 'Parts of a Tree Cross-Section',
        paragraphs: [
          'From outside inward: **Bark** (shields tree) → **Cambium** (growing ring layer) → **Sapwood** (young wet wood) → **Heartwood** (strong mature core) → **Pith** (tiny centre). Growth rings reveal tree age!',
        ],
      },
      {
        heading: 'Why Plywood Never Splits Easily',
        paragraphs: [
          'Plywood glues odd numbers of thin wood veneers (3, 5, 7 ply) with each layer’s grain rotated **90°** across the next—locking strength evenly in BOTH directions!',
        ],
      },
    ],
    typesList: [
      { name: 'Iroko (Odum)', description: 'Ultra-durable termite-resistant structural hardwood for roofs/doors.' },
      { name: 'Mahogany', description: 'Rich reddish furniture and high-class panelled doors.' },
      { name: 'Obeche / Abura', description: 'Light pale easy-carve soft-feeling hardwoods for drawers & ceilings.' },
      { name: 'Marine Plywood', description: 'Boil-water-proof glued plies for wet rooms and concrete formwork.' },
    ],
    characteristics: [
      'Season freshly sawn timber stacked on dry horizontal stickers under shade with good airflow.',
      'Knots weaken beams—keep knot-free straight grain for load-bearing rafters.',
    ],
    advantages: [
      'Timber is renewable, locally available across Nigeria, lightweight, and easy to work with hand tools.',
    ],
    disadvantages: [
      'Unseasoned wet timber shrinks, cracks, and bows badly after doors are hung.',
    ],
    table: {
      title: 'Hardwood vs Softwood Comparison',
      headers: ['Feature', 'Hardwood', 'Softwood'],
      rows: [
        ['Leaves', 'Broad leaves (often shed)', 'Thin needle-like (evergreen)'],
        ['Growth Speed', 'Slow (dense grain)', 'Fast (lighter open grain)'],
        ['Nigerian Examples', 'Iroko, Mahogany, Opepe, Mansonia', 'Pine, Spruce, Cedar (mostly imported)'],
        ['Common Uses', 'Doors, roofs, strong furniture', 'Crates, light framing, paper pulp'],
      ],
    },
    diagram: {
      title: 'Tree Trunk Cross-Section',
      ascii:
        '        ┌─── Bark (protective jacket)\n' +
        '       /  ┌── Sapwood (pale, young)\n' +
        '      (  ( ● ) ) ← Heartwood (dark, strong) + Pith centre\n' +
        '       \\  └── Annual Growth Rings (count age!)',
      description: 'Heartwood forms the toughest, most decay-resistant lumber for permanent construction.',
    },
    workedExamples: [
      {
        problem: 'A wet timber sample weighs 600 g. After oven-drying completely, it weighs 500 g. Calculate its Moisture Content (%).',
        steps: [
          'Water lost = 600 − 500 = 100 g.',
          'MC (%) = (100 ÷ 500) × 100 = 20%.',
        ],
        answer: '20% Moisture Content (needs slightly more drying for indoor furniture!).',
      },
    ],
    keyPoints: [
      'Hardwoods come from broad-leaved trees (Iroko, Mahogany); softwoods from cone/needle trees.',
      'Season wood down to ~10–15% moisture content to prevent warping and cracks.',
      'Plywood alternates grain 90° per odd ply layer for warp-free sheet strength.',
    ],
    topicSummary: 'Tree anatomy, local Nigerian hardwoods, proper seasoning, and cross-grained plywood ensure strong long-lasting woodwork.',
    practiceQuestions: [
      { question: 'Which dark inner zone of a tree trunk yields the strongest, most rot-resistant structural timber?', options: ['Bark', 'Sapwood', 'Heartwood', 'Pith'], answer: 'Heartwood', explanation: 'Dense mature cells naturally resist fungi and insects.' },
      { question: 'Why is newly sawn green timber seasoned before turning it into doors and tables?', options: ['Makes wood heavier', 'Removes excess moisture to stop warping, shrinking, and cracking', 'Adds sap', 'Attracts termites'], answer: 'Removes excess moisture to stop warping, shrinking, and cracking', explanation: 'Stabilizes dimensions cleanly.' },
      { question: 'Compute Moisture Content (%) if a wet plank weighs 460 g and dry weighs 400 g:', options: ['6%', '15%', '20%', '60%'], answer: '15%', explanation: '(60 ÷ 400) × 100 = 15%.' },
      { question: 'Which Nigerian timber species is famous for termite-resistant durable roofing and exterior doors?', options: ['Pine', 'Iroko', 'Paper pulp', 'Balsa'], answer: 'Iroko', explanation: 'Prized local tropical hardwood.' },
      { question: 'Why do plywood sheets contain an odd number of thin layers glued with grains rotated 90°?', options: ['Looks striped', 'Balances stress so the wide sheet resists splitting and warping', 'Burns slower', 'Softer nails'], answer: 'Balances stress so the wide sheet resists splitting and warping', explanation: 'Cross-grain lamination locks movement.' },
      { question: 'Which feature on a plank cross-section lets botanists estimate the approximate age of a felled tree?', options: ['Bark colour', 'Annual growth rings', 'Knots only', 'Saw marks'], answer: 'Annual growth rings', explanation: 'Each ring generally marks one seasonal growth cycle.' },
    ],
  },
  {
    id: 'ng-basic-tech-t1-s5',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'First Term',
    order: 5,
    title: 'Metals: Ferrous & Non-Ferrous',
    summary: 'Distinguishing iron-based ferrous metals (mild steel, cast iron, stainless) from non-ferrous metals (aluminium, copper, brass, zinc) and magnet tests.',
    readMinutes: 11,
    introduction:
      'Bridges, car engines, cooking pots, roofs, and phone circuits all rely on **metals**! Splitting metals into **ferrous (contains iron)** and **non-ferrous (no iron)** instantly tells you which ones rust in rain and which ones cling to a magnet!',
    definitions: [
      { term: 'Ferrous Metals', meaning: 'Metals containing **iron (Fe)**—generally magnetic and prone to red-brown rusting (mild steel, cast iron, tool steel).' },
      { term: 'Non-Ferrous Metals', meaning: 'Metals with **NO iron**—non-magnetic and resist rusting (aluminium, copper, brass, lead, zinc, tin).' },
      { term: 'Alloy', meaning: 'Mixture of two or more elements (e.g., **Steel** = iron + carbon; **Brass** = copper + zinc; **Bronze** = copper + tin).' },
      { term: 'Malleable vs Ductile', meaning: 'Malleable = hammered flat into sheets (roofing aluminium); Ductile = pulled thin into wires (copper cables!).' },
      { term: 'Galvanizing', meaning: 'Coating steel with shiny **zinc** to shield iron against Nigerian rainy-season rust.' },
      { term: 'Stainless Steel', meaning: 'Iron alloyed with **chromium** (+ nickel)—resists rust for sinks, spoons, and surgical tools.' },
    ],
    formulas: [
      { label: 'Quick Workshop Magnet Test', expression: 'Sticks to Magnet  →  Ferrous (Iron/Steel)   |   No Pull  →  Non-Ferrous (Al / Cu / Brass)', notes: 'Exception: some high-grade stainless steels (like sinks) barely stick to magnets!' },
    ],
    notes: [
      'Pure **iron** is soft and rusts quickly; adding tiny controlled **carbon** turns iron into super-strong construction **steel** used in concrete pillars and bridges!',
    ],
    sections: [
      {
        heading: 'How Smelting Extracts Metals from Ore',
        paragraphs: [
          'Metals rarely sit pure in rocks—iron comes from iron ore smelted inside towering **blast furnaces**, while aluminium requires massive electrical smelting from **bauxite ore**.',
        ],
      },
      {
        heading: 'Choosing Metals Smartly',
        paragraphs: [
          'Use **copper** for electricity wires (top affordable conductor), **aluminium** for light aircraft and long-span roofing sheets, **brass** for rust-free keys/plumbing valves, and **cast iron** for rigid heavy engine blocks!',
        ],
      },
    ],
    typesList: [
      { name: 'Mild Steel (Ferrous)', description: 'Low carbon; easy to bend/weld—gates, burglary proofs, rods.' },
      { name: 'Cast Iron (Ferrous)', description: 'High carbon; brittle but rigid—engine blocks, drain covers.' },
      { name: 'Aluminium (Non-Ferrous)', description: 'Featherlight, rustproof—roofing sheets, planes, pots.' },
      { name: 'Copper & Brass (Non-Ferrous)', description: 'Wires (copper); gold-coloured taps/padlocks/gears (brass).' },
    ],
    characteristics: [
      'Paint or galvanize exposed mild steel immediately to keep oxygen and rain off.',
      'Aluminium forms a clear invisible oxide coat automatically defending itself from rust.',
    ],
    advantages: [
      'Alloying tunes exact hardness, springiness, and shine for specialized jobs.',
    ],
    disadvantages: [
      'Unprotected ferrous iron disintegrates rapidly into flaky orange rust near coastal salt air.',
    ],
    table: {
      title: 'Common Metals & Everyday Nigerian Uses',
      headers: ['Metal', 'Group', 'Key Property', 'Typical Use'],
      rows: [
        ['Mild Steel', 'Ferrous', 'Strong, weldable', 'Security gates, rebars'],
        ['Cast Iron', 'Ferrous', 'Hard, rigid, brittle', 'Bench vices, manhole lids'],
        ['Aluminium', 'Non-ferrous', 'Very light, rust-free', 'Long-span roofs, pots, cans'],
        ['Copper', 'Non-ferrous', 'Top conductor', 'Electric cables, coils'],
        ['Brass', 'Non-ferrous alloy', 'Rust-free, shiny', 'Padlocks, pipe valves, keys'],
      ],
    },
    diagram: {
      title: 'Metal Classification Split',
      ascii:
        '                 [ Metals ]\n' +
        '            ┌────────┴─────────┐\n' +
        '        [Ferrous]         [Non-Ferrous]\n' +
        '    (Contains Iron Fe)      (No Iron)\n' +
        '    Mild/Cast/Tool Steel    Al, Cu, Brass, Zn',
      description: 'Iron content separates rust-prone magnetic steels from light corrosion-free non-ferrous metals.',
    },
    workedExamples: [
      {
        problem: 'Match each alloy to its main metal ingredients: (a) Brass, (b) Bronze, (c) Mild Steel.',
        steps: [
          '(a) Brass = Copper + Zinc.',
          '(b) Bronze = Copper + Tin.',
          '(c) Mild Steel = Iron + small Carbon (~0.15–0.3%).',
        ],
        answer: 'Brass (Cu+Zn), Bronze (Cu+Sn), Mild Steel (Fe+C).',
      },
    ],
    keyPoints: [
      'Ferrous metals contain iron (usually magnetic and rust); non-ferrous contain no iron.',
      'Copper conducts power; aluminium resists weight/rust; steel carries heavy structural loads.',
      'Alloys mix metals purposefully (Brass = Cu+Zn; Bronze = Cu+Sn).',
    ],
    topicSummary: 'Separating ferrous steels from rust-free non-ferrous metals and alloys lets engineers match strength, weight, and conductivity.',
    practiceQuestions: [
      { question: 'Which chemical element defines EVERY ferrous metal?', options: ['Copper', 'Aluminium', 'Iron (Fe)', 'Zinc'], answer: 'Iron (Fe)', explanation: 'From Latin "ferrum" meaning iron.' },
      { question: 'Which pair of metals forms the shiny yellow alloy called BRASS?', options: ['Iron + Carbon', 'Copper + Zinc', 'Copper + Tin', 'Aluminium + Lead'], answer: 'Copper + Zinc', explanation: 'Bronze uses tin instead of zinc.' },
      { question: 'Which property explains why copper is easily stretched into long thin house electrical wires?', options: ['Brittleness', 'Ductility', 'Magnetism', 'Hardness'], answer: 'Ductility', explanation: 'Drawn smoothly under tension without snapping.' },
      { question: 'Why is steel sheet coated with shiny zinc (galvanized) for outdoor roofs and buckets?', options: ['Increases weight', 'Protects underlying iron from rusting in rain', 'Conducts lightning', 'Softens steel'], answer: 'Protects underlying iron from rusting in rain', explanation: 'Zinc acts as a sacrificial corrosion shield.' },
      { question: 'Which of these metals is NON-FERROUS and will NOT stick to a simple pocket magnet?', options: ['Mild steel nail', 'Cast iron vice', 'Aluminium roofing sheet', 'Carbon tool blade'], answer: 'Aluminium roofing sheet', explanation: 'Contains zero iron.' },
      { question: 'Which ferrous metal is hard, pours smoothly into moulds for bench vices/engine blocks, yet cracks if struck sharply?', options: ['Copper', 'Cast iron', 'Aluminium', 'Tin'], answer: 'Cast iron', explanation: 'High carbon gives high rigidity but brittleness.' },
    ],
  },
  {
    id: 'ng-basic-tech-t1-s6',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'First Term',
    order: 6,
    title: 'Ceramics, Glass & Plastics',
    summary: 'Clay pottery firing, tiles, glass melting, thermoplastics vs thermosetting plastics, safe recycling, and everyday household applications.',
    readMinutes: 10,
    introduction:
      'From sparkling glass windows and cool clay water pots (*randa*) to unbreakable plastic buckets and wall sockets, non-metallic materials surround every room in Nigeria—each engineered for heat, electricity, or lightweight durability!',
    definitions: [
      { term: 'Ceramics', meaning: 'Hard non-metallic items baked from **clay, sand, and minerals** inside hot kilns (bricks, tiles, porcelain toilets, insulators).' },
      { term: 'Glass', meaning: 'Transparent brittle solid melted from **silica sand, soda ash, and limestone** at intense heat (~1,500°C).' },
      { term: 'Thermoplastic', meaning: 'Plastic that **softens repeatedly when heated** and hardens when cooled—easy to remould & recycle (PVC, nylon, polythene, PET).' },
      { term: 'Thermosetting Plastic', meaning: 'Plastic that **sets permanently hard ONCE** under heat—won’t melt again, chars instead! (Bakelite plugs, pot handles, switches).' },
      { term: 'Brittleness', meaning: 'Tendency to shatter cleanly with little warning bending when dropped sharply (glass, porcelain).' },
      { term: 'Electrical Insulator', meaning: 'Blocks dangerous electricity completely—ideal for ceramic pole insulators and thermoset light switches!' },
    ],
    formulas: [
      { label: 'Two Plastic Families Memory Hook', expression: 'Thermo-PLASTIC = Re-melts like candle wax  |  Thermo-SET = Hard-sets permanently like boiled egg!', notes: 'Wall sockets and frying-pan handles MUST use thermosets so heat never melts them onto your hands!' },
    ],
    notes: [
      'NEVER throw single-use **plastic water sachets and PET bottles** into open gutters—plastics stay unrotted for **hundreds of years**, blocking storm drains and triggering severe street flooding!',
    ],
    sections: [
      {
        heading: 'How Clay Turns Rock-Hard',
        paragraphs: [
          'Soft wet clay moulds easily by hand or potter’s wheel, air-dries gently, and fires inside a scorching kiln. Firing fuses clay grains permanently waterproof into bricks, glossy floor tiles, and traditional cool water jugs!',
        ],
      },
      {
        heading: 'Tempered & Laminated Safety Glass',
        paragraphs: [
          'Car windscreens use **laminated glass** (plastic film holds shards safely during crashes), while shower doors use **tempered glass** (shatters into dull blunt pebbles instead of razor daggers!).',
        ],
      },
    ],
    typesList: [
      { name: 'Porcelain / Ceramic Tiles', description: 'Waterproof scratch-hard floors and pole power insulators.' },
      { name: 'PVC & PET (Thermoplastics)', description: 'Drain pipes, water bottles, flexible cable coats.' },
      { name: 'Bakelite / Melamine (Thermosets)', description: 'Heatproof socket plates, iron handles, durable plates.' },
    ],
    characteristics: [
      'Ceramics resist acids, weathering, and blistering furnace heat.',
      'Plastics are ultra-light and rust-free—ideal for water tanks and packaging.',
    ],
    advantages: [
      'Thermoplastics recycle cleanly into fresh buckets, crates, and synthetic fibres.',
    ],
    disadvantages: [
      'Improperly discarded plastic clogs urban drainage channels across Nigeria.',
    ],
    table: {
      title: 'Thermoplastic vs Thermosetting Plastic',
      headers: ['Feature', 'Thermoplastic', 'Thermosetting Plastic'],
      rows: [
        ['Effect of Re-heating', 'Softens and remelts', 'Stays rigid (chars/burns)'],
        ['Recyclable?', 'Yes — easily remoulded', 'No — permanently cross-linked'],
        ['Heat Resistance', 'Moderate / low', 'Very high'],
        ['Examples', 'PET bottles, PVC pipes, polythene', 'Light switches, kettle handles, epoxy'],
      ],
    },
    diagram: {
      title: 'Heat Behaviour of Both Plastics',
      ascii:
        '   Thermoplastic:  Heat ─► Soft ─► Cool ─► Hard (Repeatable!)\n' +
        '   Thermoset:      Heat ─► Sets PERMANENTLY (One-way bond!)',
      description: 'Cross-linked thermoset chains lock tightly like a boiled egg resisting remelting.',
    },
    workedExamples: [
      {
        problem: 'Explain why a household **electric kettle handle** and **wall socket plate** are made from thermosetting plastic rather than ordinary polythene thermoplastic.',
        steps: [
          'Kettles and heavy electrical plugs generate heat.',
          'Thermoplastic (polythene) would soften, warp, and expose dangerous live pins!',
          'Thermosetting plastic stays rock-hard under high heat and insulates safely.',
        ],
        answer: 'Thermosetting plastic resists heat melting and safely insulates live power.',
      },
    ],
    keyPoints: [
      'Ceramics and glass withstand heat and block electricity, but are brittle.',
      'Thermoplastics remelt and recycle; thermosets lock permanently heat-hard.',
      'Never dump non-biodegradable plastics into drains—sort and recycle!',
    ],
    topicSummary: 'Firing clay, melting silica glass, and separating thermoplastics from thermosets match safe non-metals to modern homes.',
    practiceQuestions: [
      { question: 'Which raw material forms the MAIN ingredient melted to manufacture transparent window glass?', options: ['Wood pulp', 'Silica sand', 'Iron ore', 'Latex sap'], answer: 'Silica sand', explanation: 'Melted with soda ash and limestone.' },
      { question: 'Why are wall plug sockets and pot handles made of THERMOSETTING plastic instead of PET thermoplastic?', options: ['Cheaper to melt', 'Stays permanently rigid under heat without softening or exposing live pins', 'Transparent colour', 'Stretches easily'], answer: 'Stays permanently rigid under heat without softening or exposing live pins', explanation: 'Essential heat and electrical safety.' },
      { question: 'Which plastic type can be reheated, softened, and remoulded repeatedly for recycling?', options: ['Thermosetting plastic', 'Thermoplastic (e.g., PET/PVC)', 'Porcelain', 'Bakelite'], answer: 'Thermoplastic (e.g., PET/PVC)', explanation: 'Compare melting candle wax to a boiled egg.' },
      { question: 'Why are shiny ceramic discs hung between overhead high-voltage cables and steel power pylons?', options: ['Decoration', 'Ceramics are weatherproof electrical insulators stopping current leaking down poles', 'Add weight', 'Reflect moon'], answer: 'Ceramics are weatherproof electrical insulators stopping current leaking down poles', explanation: 'Prevents dangerous pole energization.' },
      { question: 'Which major urban problem in Nigeria worsens drastically when single-use plastics are tossed into gutters?', options: ['Stronger roads', 'Blocked stormwater drains causing severe flooding', 'Cleaner rivers', 'Extra trees'], answer: 'Blocked stormwater drains causing severe flooding', explanation: 'Plastics persist centuries without rotting.' },
      { question: 'Car windscreens use laminated glass primarily so that during a crash:', options: ['Glass turns blue', 'A thin inner plastic film holds cracked shards together instead of flying into faces', 'Costs less', 'Blocks radio'], answer: 'A thin inner plastic film holds cracked shards together instead of flying into faces', explanation: 'Saves lives during collisions.' },
    ],
  },
  {
    id: 'ng-basic-tech-t1-s7',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'First Term',
    order: 7,
    title: 'Rubber & Synthetic Materials',
    summary: 'Tapping natural latex from Nigerian rubber trees (Hevea), vulcanization, synthetic rubber (neoprene/silicone), properties, and industrial applications.',
    readMinutes: 10,
    introduction:
      'Every bicycle tyre, rain boot, shock absorber, football bladder, and rubber band owes its magic bounce to **rubber**! Nigeria’s Edo, Delta, and Cross River plantations tap milky latex sap that science transforms into tough heatproof tyres.',
    definitions: [
      { term: 'Natural Rubber (Latex)', meaning: 'Milky white sap tapped cleanly from bark cuts on *Hevea brasiliensis* rubber trees.' },
      { term: 'Elasticity', meaning: 'Ability to stretch or compress sharply under force and snap straight back to original shape!' },
      { term: 'Vulcanization', meaning: 'Heating raw sticky rubber with **sulphur** to create strong cross-links—making it tough, bouncy, and heatproof for tyres!' },
      { term: 'Synthetic Rubber', meaning: 'Lab-made petroleum elastomers (e.g., **neoprene, nitrile, silicone**) resisting oil, fuel, and extreme weather.' },
      { term: 'Coagulation', meaning: 'Adding gentle acid (like dilute acetic/formic acid) turning liquid latex into solid wet rubber sheets.' },
      { term: 'Shock Absorption', meaning: 'Soaking up harsh jolts and vibrations silently on vehicle mounts, bridges, and shoe soles.' },
    ],
    formulas: [
      { label: 'Vulcanization Equation Concept', expression: 'Soft Sticky Raw Rubber + Sulphur + Heat  ──►  Tough Elastic Vulcanized Tyre Rubber!', notes: 'Discovered by Charles Goodyear—raw rubber melts in hot sun without sulphur vulcanization!' },
    ],
    notes: [
      'Natural rubber swells and weakens quickly when soaked in **petrol or engine oil**—engine fuel hoses and oil gaskets use **synthetic nitrile/neoprene rubber** instead!',
    ],
    sections: [
      {
        heading: 'From Tree Sap to Vehicle Tyre',
        paragraphs: [
          'Tappers slice shallow slanted bark grooves early in cool mornings → collect milky latex cups → coagulate into white slabs → roll & smoke-dry sheets → blend carbon black & **sulphur** → mould/vulcanize into tough treads!',
        ],
      },
      {
        heading: 'Why Carbon Black Is Mixed Into Tyres',
        paragraphs: [
          'Pure rubber is actually pale cream/grey! Adding fine **carbon black** turns tyres jet-black, blocks harsh UV sunlight cracking, and multiplies tread road wear dramatically.',
        ],
      },
    ],
    typesList: [
      { name: 'Natural Latex Rubber', description: 'Gloves, balloons, elastic bands, cushions.' },
      { name: 'Vulcanized Tyre Rubber', description: 'Car, truck, motorcycle, and bicycle tyres.' },
      { name: 'Neoprene / Nitrile (Synthetic)', description: 'Fuel hoses, oil seals, industrial boots.' },
      { name: 'Silicone Rubber', description: 'Heat-resistant baking mats, medical tubes, door seals.' },
    ],
    characteristics: [
      'Completely waterproof and an excellent electrical insulator.',
      'Stores and absorbs vibration energy quietly without metallic clanking.',
    ],
    advantages: [
      'Natural rubber is renewable and supports thriving agricultural plantations in Southern Nigeria.',
    ],
    disadvantages: [
      'Old dumped tyres trap stagnant mosquito rainwater and burn thick toxic black smoke.',
    ],
    table: {
      title: 'Natural vs Synthetic Rubber',
      headers: ['Feature', 'Natural Rubber', 'Synthetic Rubber'],
      rows: [
        ['Source', 'Hevea rubber tree latex', 'Petroleum chemicals'],
        ['Oil / Petrol Resistance', 'Poor (swells/softens)', 'Excellent (nitrile/neoprene)'],
        ['Bounce & Stretch', 'Superb', 'Tailored per grade'],
        ['Common Uses', 'Gloves, bands, mattresses', 'Fuel pipes, O-rings, engine seals'],
      ],
    },
    diagram: {
      title: 'Vulcanization Cross-Linking',
      ascii:
        '   Raw Chains:        ~~~~~   ~~~~~   (Slide apart easily when hot!)\n' +
        '   Vulcanized (+S):   ~~┬~~   ~~┬~~   (Sulphur bridges lock bounce!)',
      description: 'Sulphur bridges lock tangled rubber molecules into tough elastic heatproof networks.',
    },
    workedExamples: [
      {
        problem: 'A mechanic replaces a cracked petrol pipe using an ordinary bicycle inner-tube strip. Why will it fail quickly, and what rubber should be used?',
        steps: [
          'Bicycle tubes use mostly natural rubber, which petrol softens, swells, and splits fast—risking a fiery engine leak!',
          'Use oil-and-fuel-resistant **synthetic nitrile rubber hose** rated specifically for fuel lines.',
        ],
        answer: 'Synthetic nitrile rubber hose resists fuel swelling safely.',
      },
    ],
    keyPoints: [
      'Natural rubber comes from milky Hevea tree latex sap coagulated with weak acid.',
      'Vulcanization heats raw rubber with sulphur to make it tough and heatproof.',
      'Use synthetic nitrile/neoprene rubber near petrol, oils, and extreme heat.',
    ],
    topicSummary: 'Latex harvesting, sulphur vulcanization, and oil-proof synthetics supply elastic, insulated, shock-absorbing parts across industry.',
    practiceQuestions: [
      { question: 'Which chemical element is heated with raw sticky rubber during VULCANIZATION to make tough heatproof tyres?', options: ['Oxygen', 'Sulphur', 'Sodium', 'Gold'], answer: 'Sulphur', explanation: 'Forms elastic cross-links between rubber chains.' },
      { question: 'The milky white sap tapped from the bark of *Hevea* rubber trees is called:', options: ['Resin', 'Latex', 'Tar', 'Glue'], answer: 'Latex', explanation: 'Coagulates into solid raw natural rubber.' },
      { question: 'Which rubber type safely handles car petrol hoses and engine oil seals without swelling?', options: ['Raw unvulcanized latex', 'Balloon rubber', 'Synthetic nitrile / neoprene rubber', 'Eraser rubber'], answer: 'Synthetic nitrile / neoprene rubber', explanation: 'Engineered to resist hydrocarbons.' },
      { question: 'What property allows a stretched rubber band to snap briskly back to its original size?', options: ['Brittleness', 'Elasticity', 'Conductivity', 'Solubility'], answer: 'Elasticity', explanation: 'Reversible deformation under load.' },
      { question: 'Why is fine carbon black mixed into vehicle tyre rubber during manufacturing?', options: ['Makes tyres heavier', 'Blocks UV cracking and multiplies tread durability', 'Conducts static', 'Attracts heat'], answer: 'Blocks UV cracking and multiplies tread durability', explanation: 'Protects tyres on hot Nigerian asphalt.' },
      { question: 'Why should old discarded tyres NOT be left outdoors collecting rainwater?', options: ['Turn purple', 'Breed malaria-carrying mosquitoes in trapped stagnant water', 'Attract rain', 'Rust soil'], answer: 'Breed malaria-carrying mosquitoes in trapped stagnant water', explanation: 'Recycle old tyres into paving mats or playground bumpers!' },
    ],
  },
  {
    id: 'ng-basic-tech-t1-s8',
    levelId: 'jss',
    subjectId: 'ng-basic-tech',
    term: 'First Term',
    order: 8,
    title: 'Technical Drawing Instruments',
    summary: 'Safe handling, naming, and care of drawing boards, T-squares, 45°/30°–60° set squares, compasses, dividers, protractors, French curves, and H/HB/B pencils.',
    readMinutes: 10,
    introduction:
      'Technical drawing is the **universal language of engineers**! A clear crisp blueprint drawn in Lagos can be built identically in Abuja, Kano, or Tokyo—and clean well-kept drawing instruments make every line razor-accurate.',
    definitions: [
      { term: 'Drawing Board & T-Square', meaning: 'Flat smooth board paired with a sliding T-square drawing strictly parallel **horizontal lines**.' },
      { term: 'Set Squares (45° & 30°/60°)', meaning: 'Clear triangles sliding atop the T-square blade to draw exact **vertical** and **30°/45°/60°** angled lines.' },
      { term: 'Compass vs Divider', meaning: '**Compass** holds lead to draw crisp circles/arcs; **Divider** has twin steel points to transfer exact distances evenly.' },
      { term: 'Protractor', meaning: 'Semicircular scale measuring and marking angles accurately from **0° to 180°**.' },
      { term: 'French Curve', meaning: 'Template guiding smooth non-circular organic curves cleanly.' },
      { term: 'Pencil Grades (H, HB, B)', meaning: '**H** = Hard/light (2H construction lines); **HB** = Medium (writing/outlines); **B** = Soft/dark (sketch shading).' },
    ],
    formulas: [
      { label: 'Core Pencil Grade Rule', expression: '2H = Faint Construction Lines   |   HB = Bold Final Outlines & Title Block', notes: 'Never dig deep grooves into paper with hard sharp pencils—light feathers erase spotless!' },
    ],
    notes: [
      'NEVER cut paper with a razor knife along your wooden **T-square edge** or plastic set square—one tiny nick wrecks every straight line forever!',
    ],
    sections: [
      {
        heading: 'Left-Hand Rule for the T-Square',
        paragraphs: [
          'Right-handed students press the T-square **stock tightly against the LEFT ebony edge** of the board, sliding smoothly up and down with the left hand while drawing crisp horizontal lines left-to-right with the right hand.',
        ],
      },
      {
        heading: 'Caring for Your Instruments',
        paragraphs: [
          'Wipe sweaty hands off set squares and plastic scales regularly (prevents smudging grey graphite!), never oil compass hinges too heavily, store boards flat away from rain, and carry drawing sheets rolled inside plastic tubes.',
        ],
      },
    ],
    typesList: [
      { name: '45° Set Square', description: 'Angles: 45°, 45°, 90° (verticals & mitres).' },
      { name: '30°–60° Set Square', description: 'Angles: 30°, 60°, 90° (isometric 3D drawing!).' },
      { name: 'Scale Rule & Eraser Shield', description: 'Protects neighbouring crisp lines when rubbing tiny errors.' },
    ],
    characteristics: [
      'Hold pencils tilted ~60° in the direction of stroke for uniform crisp line weight.',
      'Twist conical-sharpened lead gently while drawing so lines never widen mid-way.',
    ],
    advantages: [
      'Exact instrument combinations quickly build angles like **75°** (45°+30°) and **105°** (60°+45°) without protractors!',
    ],
    disadvantages: [
      'Wobbly warped board edges spoil parallel accuracy across the entire drawing sheet.',
    ],
    table: {
      title: 'Essential Technical Drawing Kit',
      headers: ['Instrument', 'Main Purpose', 'Care Tip'],
      rows: [
        ['T-Square', 'Parallel horizontal lines', 'Never cut against edge'],
        ['Set Squares', 'Verticals & 30/45/60° angles', 'Wipe plastic dust off regularly'],
        ['Compass', 'Circles & arcs', 'Tighten screw hinge; sharp lead'],
        ['Divider', 'Step off equal lengths', 'Guard sharp twin steel points'],
        ['Protractor', 'Any angle 0°–180°', 'Keep flat—don’t bend'],
      ],
    },
    diagram: {
      title: 'Combining Set Squares Atop a T-Square',
      ascii:
        '   Left Edge ║  /│\n' +
        '   [T-Stock] ║ / │ 90° Vertical!\n' +
        '   ──────────╫───┴───────────── T-Square Blade (Horizontal)',
      description: 'Press the T-square stock snugly against the straight board edge so every vertical stands square.',
    },
    workedExamples: [
      {
        problem: 'Using ONLY a T-square plus your 45° and 30°–60° set squares (no protractor!), explain how to draw a 75° angle and a 15° angle.',
        steps: [
          '75° angle: place the 45° edge and 30° edge together side-by-side (45° + 30° = 75°).',
          '15° angle: align the 45° triangle edge minus the 30° edge (45° − 30° = 15°).',
        ],
        answer: '75° = 45° + 30°  |  15° = 45° − 30°.',
      },
    ],
    keyPoints: [
      'Keep T-square stock tight against the board’s straight left working edge.',
      'Use 2H pencils for faint layout lines and HB for bold clean finished outlines.',
      'Never use plastic set squares or T-squares as cutting rulers.',
    ],
    topicSummary: 'Clean boards, snug T-squares, paired set squares, and graded pencils produce neat accurate engineering drawings.',
    practiceQuestions: [
      { question: 'Which drawing instrument slides along the straight board edge to draw strictly parallel horizontal lines?', options: ['Compass', 'Protractor', 'T-square', 'French curve'], answer: 'T-square', explanation: 'Stock seats squarely on the board’s working edge.' },
      { question: 'Which pencil grade is best for drawing light faint construction guidelines that erase cleanly?', options: ['6B', '2B', '2H', 'Wax crayon'], answer: '2H', explanation: 'Hard graphite produces crisp pale lines.' },
      { question: 'Which tool has two sharp steel needle points (no lead) used for transferring exact distances evenly?', options: ['Bow compass', 'Divider', 'Set square', 'Scale rule'], answer: 'Divider', explanation: 'Steps equal intervals without marking graphite.' },
      { question: 'Combine a 45° set square and a 30° set square edge-to-edge atop a T-square to construct an exact angle of:', options: ['55°', '75°', '95°', '120°'], answer: '75°', explanation: '45° + 30° = 75°.' },
      { question: 'Which instrument guides the pencil cleanly along smooth irregular non-circular curves?', options: ['French curve', 'T-square', 'Divider', 'Protractor'], answer: 'French curve', explanation: 'Multiple sweeping radii built into one template.' },
      { question: 'Why must students NEVER slice paper with a blade along a T-square blade edge?', options: ['Blunts the blade only', 'Nicks the straight edge permanently ruining future horizontal lines', 'Changes pencil grade', 'Static sparks'], answer: 'Nicks the straight edge permanently ruining future horizontal lines', explanation: 'Always use a steel safety ruler for cutting.' },
    ],
  },
];
