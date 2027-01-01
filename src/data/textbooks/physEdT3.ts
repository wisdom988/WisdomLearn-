import type { ExtraSubjectTopic } from '../../types';

export const PHYS_ED_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-phys-ed-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'Third Term',
    order: 17,
    title: 'Team Sports & Officiating',
    summary: 'Principles of Invasion, Net/Wall & Fielding Team Sports, Referee/Umpire Jurisdiction, Hand Signals, Sportsmanship & Conflict De-escalation.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every thrilling match—from Inter-House Football to school Hockey, Basketball, and Cricket—collapses into chaos the moment rules blur or tempers flare! Studying **Team Sports & Officiating** uncovers shared tactical concepts (**creating width, triangle support, zone vs man-to-man defence**) alongside the integrity, crisp whistle tone, and unbiased composure every great referee brings onto the arena.',
    definitions: [
      { term: 'Invasion Team Sports', meaning: 'Shared-field contests where teams invade opponent territory simultaneously to score on guarded targets (e.g., Football, Basketball, Handball, Hockey, Rugby).' },
      { term: 'Striking / Fielding Sports', meaning: 'Alternating attack-and-fielding games scoring runs by batting balls cleanly past positioned fielders (e.g., Cricket, Baseball, Softball).' },
      { term: 'Sports Officiating', meaning: 'Impartial enforcement of a sport’s governing rules by certified referees, umpires, touch judges, and table scorers to guarantee safety and fair competition.' },
      { term: 'Advantage Rule', meaning: 'Smart officiating judgment allowing play to flow continuously after a foul whenever stopping for a whistle would hurt the fouled attacking team more than letting play proceed.' },
      { term: 'Sportsmanship / Fair Play', meaning: 'Respecting opponents, obeying official calls gracefully without dissent, helping fallen rivals, and playing strictly clean without cheating or match-fixing.' },
    ],
    formulas: [
      { label: 'Core Attacking Triangle Rule (All Invasion Sports)', expression: 'Ball Carrier  +  Support Left  +  Support Right/Deep  =  Instant Unstoppable Passing Options!', notes: 'Never crowd directly on top of your own teammate holding the ball—stretch spaces wide!' },
      { label: 'Referee Credibility Triad', expression: 'Optimal Sightline Angle  +  Consistent Standards  +  Decisive Calm Signals  =  Zero Match Chaos', notes: 'Wait half a second to judge true Advantage before blowing reflexively!' },
    ],
    sections: [
      {
        heading: 'Shared Tactical Principles Across Invasion & Fielding Games',
        paragraphs: [
          'Though shapes and balls change between Football, Basketball, Handball, and Field Hockey, **attacking strategy** stays remarkably unified: **Penetration** (breaking forward past defenders), **Width & Depth** (stretching defenders sideways and deep so gaps open between them), **Support Triangles** (giving the ball carrier two easy passes immediately), and **Mobility** (swapping spots sharply off the ball).',
          'Conversely, **defending together** flips the script cleanly: **Pressure** the ball without diving in recklessly, **Cover** behind the pressing defender, **Compactness** closing central lanes, and deciding cleanly between **Man-to-Man Marking** (tight individual accountability) vs **Zone Defence** (protecting high-value spaces!).',
        ],
      },
      {
        heading: 'Qualities, Positioning & Conflict Handling of Effective Officials',
        paragraphs: [
          'A sharp referee or umpire stays invisible when play runs smoothly—yet holds iron clarity under pressure! Key traits include **fitness to keep pace near play**, **diagonal positioning** (keeping players between referee and touch/assistant judge rather than blocking passing lanes!), **crisp audible whistle blasts** (short sharp stop vs long final whistle), and unmistakable **standard arm signals** communicated straight to players and scorers’ tables.',
          'Whenever angry players surround an official, great referees **never shout back or grab shirts**: step back one calm pace to widen vision, address **ONLY the team captain** respectfully, warn dissent clearly with a Yellow Card/Technical Foul, and keep safety supreme!',
        ],
      },
    ],
    typesList: [
      { name: 'Invasion Games', description: 'Shared contested territory aiming at opponent goals/hoops under time clocks.', example: 'Football, Basketball, Handball, Field Hockey.' },
      { name: 'Net / Wall Games', description: 'Divided territory sending balls/shuttles past defenders into open space.', example: 'Volleyball, Badminton, Table Tennis, Squash.' },
      { name: 'Striking & Fielding Games', description: 'Hitting delivered balls into safe gaps and sprinting between safe bases/wickets.', example: 'Cricket (11v11), Baseball/Softball (9v9).' },
    ],
    characteristics: [
      'A good referee moves diagonally along the pitch so play stays neatly framed between Referee and Assistant Referee.',
      'Captain-only communication strips chaotic group protests down to calm accountable dialogue.',
      'Applying Advantage well keeps matches exciting—yet never hesitate to pull back if promised advantage vanishes within 1–2 seconds!',
      'Pre-game equipment, footwear stud, and jewellery safety checks prevent severe lacerations before kickoff.',
    ],
    advantages: [
      'Learning shared invasion principles accelerates pickup of brand-new team sports swiftly.',
      'Fair, firm officiating shields creative skilled players from cynical intimidating fouls.',
      'Respectful sportsmanship after bitter losses builds lifelong character admired far beyond sports.',
    ],
    disadvantages: [
      'Inconsistent whistle standards (calling soft fouls early then ignoring heavy tackles later) infuriate teams quickly.',
      'Referees running slowly far behind play miss off-the-ball elbows and shirt pulls.',
      'Allowing verbal abuse toward young school umpires drives talented officials out of sport completely.',
    ],
    table: {
      title: 'Tactical Roles & Officiating Jurisdiction Across Sports',
      headers: ['Sport', 'Primary Officials', 'Defensive System Choice', 'Advantage Application'],
      rows: [
        ['Football', '1 Referee, 2 Assistants, 1 Fourth Official', 'Zonal back-four + pressing trigger', 'Two arms forward “Play on!”; pulls back if lost cleanly'],
        ['Basketball', 'Crew Chief + 1–2 Umpires + Table Scorers', 'Man-to-Man vs 2-3 Zone Defence', 'No play-on advantage—fouls whistle instantly except clear basket continuation!'],
        ['Volleyball', '1st Ref (stand), 2nd Ref (floor), Line Judges', '3-Front blockers + 3-Back diggers', 'Flow continues automatically up to 3 touches unless fault occurs'],
        ['Hockey', '2 Co-Equal Umpires sharing halves', 'Half-court press + Zonal circle guard', 'Arms swept smoothly forward letting breakaways roll cleanly'],
      ],
    },
    diagram: {
      title: 'Football Diagonal Referee Positioning & Passing Triangle',
      ascii:
        '  [AR1]────────────────────── Top Touchline ──────────────────────┐\n' +
        '    \\               (Referee runs Diagonal SW ◀─▶ NE!)            │\n' +
        '     \\     [Ball] ──▶ [Support A]   (Passing Triangle!)           │\n' +
        '      \\       └─────▶ [Support B]                                 │\n' +
        '  └────────────────────────── Bottom Touchline ────────────────[AR2]',
      description: 'Classic diagonal system keeping both Assistant Referees checking offside lines cleanly while the Referee frames play from opposite angles.',
    },
    workedExamples: [
      {
        problem: 'In a tense school football semifinal, a trailing defender grabs the striker’s shirt briefly at midfield, yet the striker shrugs free cleanly into a clear 1-on-1 break on goal! Should the referee blow immediately or play Advantage?',
        steps: [
          'Stopping immediately for a midfield free kick helps the fouling defender reset his entire wall!',
          'Sweep BOTH arms confidently forward shouting “Play on — Advantage!” and watch carefully; if the striker shoots, let it stand (cautioning the defender later at the next stoppage if reckless!).',
        ],
        answer: 'Apply Advantage decisively (“Play on!”) so the striker finishes his 1-on-1 attack cleanly; deal with any caution at next dead ball.',
      },
      {
        problem: 'A player explodes loudly into an apprentice student umpire’s face after a tight basketball out-of-bounds call, surrounded by five yelling teammates. Demonstrate calm officiating protocol.',
        steps: [
          'Blow once crisply to freeze play and hold ball/clock calmly.',
          'Take one smooth step backward out of arm’s reach; raise hand signalling everyone back except the **Captain**.',
          'Issue an official **Technical Foul** cleanly for disrespectful dissent, restore order calmly, and shoot technical free throws.',
        ],
        answer: 'Step back calmly, demand team-only space addressing solely the Captain, enforce Technical Foul cleanly without yelling back, and resume safely.',
      },
    ],
    keyPoints: [
      'Invasion sports all share core principles: width, penetration, support triangles, and compact defensive cover.',
      'Officials enforce fairness via consistent rule judgment, crisp signals, and optimal diagonal sightlines.',
      'Smart Advantage lets attackers keep earned momentum rather than rewarding cynical mid-pitch fouls.',
      'Never tolerate referee abuse or violent retaliation—address only captains calmly and issue appropriate cards.',
      'True sportsmanship shines brightest when winning humbly and losing with genuine grace.',
    ],
    topicSummary: 'Team sports thrive on coordinated attack/defence triangles combined with fit, unbiased, calm officiating that enforces rules consistently while protecting player safety and fair play.',
    practiceQuestions: [
      { question: 'Classify Football, Badminton, Cricket, and Basketball into Invasion, Net/Wall, or Striking/Fielding.', answer: 'Football & Basketball = Invasion; Badminton = Net/Wall; Cricket = Striking/Fielding.', explanation: 'Categorization mirrors shared spatial objectives.' },
      { question: 'Explain the Advantage Rule in Football and state when it should NOT be applied.', answer: 'Allowing play to continue when fouling stop would penalize the attacking team; DO NOT apply Advantage on violent dangerous fouls or inside crowded pressure traps with zero clear gain.', explanation: 'Safety and true tactical benefit always override speed.' },
      { question: 'Why do Football referees patrol along a diagonal path across the pitch?', answer: 'It maintains clean sightlines alongside opposite Assistant Referees so nearly every corner of the field sits between two pairs of eyes.', explanation: 'Prevents blind spots around crowded penalty boxes.' },
      { question: 'Compare Man-to-Man vs. Zone Defence cleanly.', answer: 'Man-to-Man assigns each defender to shadow one specific opponent; Zone guards designated high-threat court/pitch areas regardless of attacker swaps.', explanation: 'Zones counter dominant individual drivers cleanly.' },
      { question: 'List four traits of an outstanding sports official.', answer: 'Impartial integrity, deep rule knowledge, physical fitness to stay near play, and calm decisive communication.', explanation: 'All four sustain trust from both teams.' },
      { question: 'What is the proper first step when handling heated player protests mid-match?', answer: 'Freeze play safely, step back slightly, speak strictly to the Team Captain alone, and apply caution/technical rules consistently without arguing emotionally.', explanation: 'De-escalates mob pressure immediately.' },
    ],
  },
  {
    id: 'sss-phys-ed-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'Third Term',
    order: 18,
    title: 'Sports Injuries & Prevention (RICE)',
    summary: 'Acute vs Overuse Injuries (Sprain, Strain, Fracture, Dislocation, Concussion), Immediate P.R.I.C.E. Protocol, Harm-Avoidance (No HARM!) & Injury Prevention.',
    readMinutes: 16,
    notes: [],
    introduction:
      'One awkward ankle twist on bumpy grass or a mistimed head clash during a corner kick shouldn’t turn a promising school athlete into a permanent sideline spectator! Knowing the sharp line between **Sprains (ligaments)** and **Strains (muscles/tendons)**, applying immediate **P.R.I.C.E.**, avoiding **H.A.R.M.**, and spotting red-flag **Concussions** protects lifelong athletic joints cleanly.',
    definitions: [
      { term: 'Sprain', meaning: 'Overstretching or tearing of a **LIGAMENT**—the tough fibrous band connecting **bone to bone** across a joint (most famously lateral ankle ligaments!).' },
      { term: 'Strain', meaning: 'Overstretching or tearing of a **MUSCLE** or **TENDON** (which connects muscle to bone)—such as a sudden explosive hamstring pull mid-sprint.' },
      { term: 'Dislocation vs. Fracture', meaning: 'Dislocation: bone ends pop completely out of their normal joint socket (visible deformity!); Fracture: partial or complete crack/break inside a bone shaft.' },
      { term: 'P.R.I.C.E. Protocol', meaning: 'First 48–72 hours acute soft-tissue care: **P**rotection, **R**est, **I**ce (15–20 min wrapped in damp towel), **C**ompression (firm non-cutting elastic bandage), **E**levation (above heart level).' },
      { term: 'Concussion', meaning: 'Traumatic brain injury caused by a blow or violent jolt to head/body shaking the brain inside the skull—causing dizziness, confusion, headache, memory gaps, or blurred vision (even WITHOUT passing out!).' },
    ],
    formulas: [
      { label: 'Acute First-Aid Gold Rule', expression: 'Apply  P.R.I.C.E.   +   Zero  H.A.R.M. (No Heat · No Alcohol · No Running · No Vigorous Massage in First 48h!)', notes: 'Rubbing hot deep-heat balm or violently pulling a fresh sprained ankle balloons bleeding & swelling rapidly!' },
      { label: 'Concussion Golden Rule', expression: 'When in Doubt  ──▶  SIT THEM OUT!  (ZERO Same-Day Return to Play!)', notes: 'A second head knock before a first concussion heals risks fatal Second-Impact brain swelling!' },
    ],
    sections: [
      {
        heading: 'Distinguishing Acute Trauma vs. Chronic Overuse & P.R.I.C.E.',
        paragraphs: [
          'Sports injuries split cleanly into **Acute traumatic injuries** (sudden rolling ankle **sprain**, torn **hamstring strain**, broken collarbone **fracture**, popped shoulder **dislocation**) and sneaky **Overuse injuries** (gradual **shin splints**, patellar jumper’s knee, Achilles tendinitis from slamming hard tarmac daily in worn-out flat shoes!).',
          'For acute soft-tissue sprains and strains, the first **48 hours** demand immediate **P.R.I.C.E.**: **Protect** from weight bearing, **Rest** completely, **Ice** wrapped safely inside a damp cloth (never bare frostbite ice straight on skin!) for **15–20 minutes** every 2–3 hours, wrap gently with **Compression** bandage from toes upward, and **Elevate** comfortably above heart height! Crucially skip **H.A.R.M.** (**H**eat packs/hot balms, **A**lcohol, **R**unning tests, rough deep **M**assage) during acute bleeding!',
        ],
      },
      {
        heading: 'Never Reset Dislocations Yourself + Concussion Safety & Prevention',
        paragraphs: [
          'Amateur teammates often try yanking a popped shoulder or twisted ankle bone back into place on the pitch—**STOP!** Pulling blindly pinches brachial nerves or tears arteries permanently; immobilize comfortably in a sling/splint right as found and rush to a hospital X-ray! Likewise, ANY athlete showing concussion signs (**dazed blank stare, slurred speech, headache, nausea, repeating questions, balance wobble**) comes off **immediately** without exception and waits for medical clearance via graduated return-to-play days later.',
          'Prevention beats every crutch: dynamic **10–15 minute warm-ups**, balanced hamstring/quadriceps strength, replacing bald smooth-soled trainers, level stone-free pitches, mandatory **shin guards/mouthguards**, and gradual 10%-per-week training progression slash injury rates massively!',
        ],
      },
    ],
    typesList: [
      { name: 'Joint & Bone Trauma', description: 'Sprains (ligament bone-bone), Dislocations (socket pop), Closed vs Open Fractures.', example: 'Open/compound fracture poking broken bone tip through torn skin = urgent sterile hospital emergency!' },
      { name: 'Muscle & Tendon Injuries', description: 'Pulled calf/hamstring strains, muscle cramps (dehydration/electrolyte fatigue), contusions (“dead leg”).', example: 'Sudden mid-100m sharp stab behind upper thigh = Grade 2 hamstring strain.' },
      { name: 'Overuse & Head Trauma', description: 'Shin splints, stress fractures, blisters, plus acute Concussion head blows.', example: 'Goalkeeper dizzy after knee strike to temple must exit instantly!' },
    ],
    characteristics: [
      'Sprain = Ligament (Bone-to-Bone); Strain = Muscle/Tendon (Muscle-to-Bone)—“T” in sTrain reminds you of Tendon!',
      'Wait 48–72 hours before gentle warm contrast/rehab stretching—NEVER apply hot balm onto fresh purple swelling!',
      'Only ~10% of sports concussions involve complete knockout fainting; most remain awake yet foggy!',
      'Graduated warm-ups raise muscle temperature and synovial joint lubrication cleanly before explosive sprints.',
    ],
    advantages: [
      'Immediate P.R.I.C.E. shrinks bruising, swelling, and total recovery weeks substantially.',
      'Strict “If in doubt, sit them out” concussion policing saves teen athletes from lifelong brain injury.',
      'Pre-season shin guards, proper footwear grip, and level turf keep key players healthy through tournament finals.',
    ],
    disadvantages: [
      'Amateur “bone-setter” yanking on dislocated joints crushes blood vessels and nerves.',
      'Spraying freezing ethyl chloride to force an injured sprained star back onto pitch tears ligaments completely!',
      'Running 20 km suddenly on worn concrete-thin soles guarantees shin splints and stress fractures.',
    ],
    table: {
      title: 'Common Athletic Injuries: Tissue, Clues & Immediate Safe Response',
      headers: ['Injury', 'Damaged Structure', 'Hallmark Clue', 'First Aid / Red Line'],
      rows: [
        ['Ankle Sprain', 'Ligament (bone-to-bone)', 'Sudden roll, local joint swell/bruise', 'Immediate P.R.I.C.E.; zero H.A.R.M. 48 hrs!'],
        ['Hamstring Strain', 'Muscle / Tendon fibres', 'Sharp snap mid-sprint, tender belly', 'Stop race immediately + P.R.I.C.E.; gentle stretch later'],
        ['Dislocation', 'Joint surfaces forced apart', 'Visibly crooked shoulder/finger, locked', 'Immobilize in sling AS FOUND; hospital X-ray (NO yanking!)'],
        ['Open Fracture', 'Broken bone piercing skin', 'Visible bone/bleeding, extreme pain', 'Cover cleanly without pushing bone back; emergency EMS'],
        ['Concussion', 'Shaken brain inside skull', 'Dazed look, headache, balance sway, memory fog', 'Remove from play IMMEDIATELY; zero same-day return; doctor check'],
      ],
    },
    diagram: {
      title: '48-Hour Soft-Tissue Rule: P.R.I.C.E. YES vs. H.A.R.M. NO',
      ascii:
        '  FIRST 48 HOURS AFTER SPRAIN / STRAIN:\n' +
        '  DO [P.R.I.C.E.]                     AVOID [H.A.R.M.]\n' +
        '  • Protect (Crutch / Splint)         ✗ Heat (No hot balm / hot bath!)\n' +
        '  • Rest (Stop match cleanly!)        ✗ Alcohol (Dilates bleeding vessels)\n' +
        '  • Ice (15–20 min via damp cloth)    ✗ Running ("Run it off" tears more!)\n' +
        '  • Compression + Elevate > Heart     ✗ Massage (Rough rubbing bursts clots)',
      description: 'Side-by-side pitchside card guiding coaches through safe early soft-tissue care while blocking harmful old habits.',
    },
    workedExamples: [
      {
        problem: 'A midfield star lands awkwardly twisting his right ankle; a spectator immediately offers hot menthol rub and says “rub it hard with hot water and jog it off!” Evaluate using P.R.I.C.E. & H.A.R.M.',
        steps: [
          'Hot water/hot balm (**H**eat), jogging (**R**unning), and rough rubbing (**M**assage) make up 3 of the 4 forbidden **H.A.R.M.** actions during fresh bleeding!',
          'Applying heat dilates torn ankle capillaries, doubling purple swelling and delaying return by weeks.',
          'Correct: Halt immediately, wrap cloth-covered **Ice** (15–20 min), apply gentle **Compression** wrap, **Elevate** ankle above chest, and **Protect** weight.',
        ],
        answer: 'Reject heat, jogging, and vigorous massage completely! Apply strict P.R.I.C.E. for 48 hours and assess weight-bearing cleanly.',
      },
      {
        problem: 'While contesting a high header, two defenders clash foreheads; Player A stays awake, walks upright, yet smiles vaguely asking “Wait, who are we playing today?” Should he stay on the pitch for the last 8 minutes?',
        steps: [
          'Memory confusion (“who are we playing?”) after a head impact is a classic sign of acute **Concussion**—loss of consciousness is NOT required!',
          'Leaving a concussed player on Risks catastrophic Second-Impact Syndrome if another ball or elbow hits him.',
        ],
        answer: 'NO—substitute him off immediately, monitor closely with an adult/nurse, bar same-day return, and clear medically before training.',
      },
    ],
    keyPoints: [
      'Sprains tear bone-to-bone ligaments; Strains tear muscle-to-bone muscles/tendons.',
      'Apply P.R.I.C.E. strictly during the first 48 hours and ban H.A.R.M. (Heat, Alcohol, Running, Massage).',
      'Never yank dislocated joints or crooked broken bones straight on the field—splint cleanly and seek X-rays.',
      'Any athlete showing confusion, dizziness, or balance wobble after head impact exits immediately (“Sit them out!”).',
      'Warm-ups, proper footwear grip, protective pads, and smooth level turf stop injuries before whistles blow.',
    ],
    topicSummary: 'Effective sports medicine pairs thorough warm-ups and protective gear with immediate pitchside P.R.I.C.E. care, strict avoidance of H.A.R.M., gentle immobilization of fractures/dislocations, and zero-compromise concussion removal.',
    practiceQuestions: [
      { question: 'Differentiate cleanly between a Sprain and a Strain.', answer: 'A Sprain stretches or tears a ligament (connecting bone to bone); a Strain stretches or tears a muscle or tendon (muscle to bone).', explanation: 'Memory tip: sTrain affects Tendon/muscle.' },
      { question: 'Spell out every letter in P.R.I.C.E. and H.A.R.M.', answer: 'P.R.I.C.E. = Protection, Rest, Ice, Compression, Elevation; H.A.R.M. = Heat, Alcohol, Running, Massage.', explanation: 'P.R.I.C.E. controls acute swelling; H.A.R.M. worsens acute bleeding.' },
      { question: 'Why should ice NEVER be pressed bare directly onto sprained skin for an hour?', answer: 'Bare frozen ice can cause skin frostbite burns and nerve damage; wrap ice in a damp towel for 15–20 minutes max per session.', explanation: 'Safe interval cooling constricts bleeding cleanly.' },
      { question: 'Can a footballer suffer a serious Concussion without ever getting knocked unconscious?', answer: 'Yes—about 90% of concussions occur WITHOUT loss of consciousness, showing dizziness, confusion, headache, or blurred vision instead.', explanation: 'Confusion alone mandates instant permanent match exit.' },
      { question: 'Why is yanking a dislocated shoulder back into place on the sports field dangerous?', answer: 'Blind pulling can tear surrounding arteries, pinch axillary nerves, or snap unseen joint-rim fractures.', explanation: 'Sling comfortably as found and go straight for medical X-ray.' },
      { question: 'Name three practical ways schools prevent overuse injuries like shin splints.', answer: 'Graded 10% weekly training jumps, cushioned athletic footwear, warm-up stretches, and running on forgiving grass/tracks instead of hard tarmac.', explanation: 'Impact absorption spares bone periosteum.' },
    ],
  },
  {
    id: 'sss-phys-ed-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'Third Term',
    order: 19,
    title: 'Doping, Ethics & Fair Play',
    summary: 'WADA Prohibited Substances (Anabolic Steroids, EPO/Blood Doping, Stimulants, Diuretics), Health Ruins, TUE Exceptions & Olympic Spirit of Sport.',
    readMinutes: 16,
    notes: [],
    introduction:
      'True champions sweat years on hot tracks—cheaters hunt toxic shortcuts inside syringe vials! Across global sport, **WADA (World Anti-Doping Agency)** battles banned performance enhancers like **Anabolic Steroids**, **EPO blood doping**, **Beta-blockers**, and **Diuretics**. Discovering both why doping steals competitors’ fair medals AND how it wrecks young hearts, livers, and fertility locks in proud **Clean Sport** values!',
    definitions: [
      { term: 'Doping (Anti-Doping Rule Violation)', meaning: 'Presence, use, attempted use, tampering, trafficking, or evasion of prohibited performance-enhancing substances or methods listed on WADA’s Prohibited List.' },
      { term: 'WADA (World Anti-Doping Agency)', meaning: 'Independent global organization harmonizing anti-doping testing, accredited laboratories, athlete whereabouts rules, and bans across Olympic and national federations.' },
      { term: 'Anabolic-Androgenic Steroids (AAS)', meaning: 'Synthetic hormones mimicking testosterone used illegally to force abnormal muscle bulk and sprint power—at grave cost to liver, heart, and reproductive organs.' },
      { term: 'EPO & Blood Doping', meaning: 'Injecting synthetic Erythropoietin (EPO) or stored own blood bags to pack excess red blood cells into endurance runners—thickening blood into dangerous sludge!' },
      { term: 'TUE (Therapeutic Use Exemption)', meaning: 'Official pre-approved medical license permitting an athlete with documented genuine illness (e.g., severe asthma inhaler or insulin diabetes) to take an otherwise regulated medication cleanly.' },
    ],
    formulas: [
      { label: 'Strict Liability Rule (Every Athlete Beware!)', expression: 'Athlete = 100% Personally Responsible for EVERY Substance Inside Their Own Body!', notes: 'Even if a coach slipped something into your water bottle or an unlabelled herbal tonic—you STILL face ban if you don’t verify!' },
      { label: 'EPO Blood Sludge Danger', expression: 'Excess Red Blood Cells (Haematocrit > 55%+)  →  Syrup-Thick Blood  →  Overnight Sleeping Heart Failure / Stroke!', notes: 'Endurance cheats died silently in sleep because slow resting pulse couldn’t pump thick blood!' },
    ],
    sections: [
      {
        heading: 'Major Banned Drug Classes & Terrible Medical Consequences',
        paragraphs: [
          'Different sports tempt different cheats, each carrying brutal organ price tags: **Anabolic Steroids** tempt sprinters, throwers, and weightlifters with rapid mass, yet trigger **liver tumours, explosive heart enlargement, severe acne, stunted teen bone growth (early epiphyseal plate fusion!), male breast enlargement/shrunken testes, and permanent female voice deepening/facial hair**!',
          '**Stimulants** (*amphetamines, ephedrine*) mask exhaustion so athletes push past deadly **heatstroke**; **EPO & Blood Doping** boost oxygen delivery for marathoners while thickening blood toward lethal clots and strokes; **Diuretics** help boxers drop rapid fake water weight AND hide steroids via urine dilution (still 100% banned as masking agents!); while **Beta-Blockers** artificially steady trembling hands in archery and shooting.',
        ],
      },
      {
        heading: 'Testing Procedures, TUE Protections & Checking Supplements Safely',
        paragraphs: [
          'Under **WADA’s Strict Liability**, crying “my coach gave me those vitamins!” never excuses a positive urine A/B sample test. Yet clean athletes with genuine medical needs—such as asthma or Type 1 diabetes—stay completely protected through a **Therapeutic Use Exemption (TUE)** certified by doctors BEFORE competition!',
          'Similarly, shady online “natural herbal testosterone boosters” or gym protein tubs frequently harbour hidden unlisted steroids that ruin whole Olympic careers overnight. Checking clean certified batches, sleeping well, fuelling naturally on real Nigerian proteins and grains, and respecting **the Spirit of Sport** guard both lifelong health and unstained gold medals!',
        ],
      },
    ],
    typesList: [
      { name: 'Anabolic Agents & Peptide Hormones', description: 'Synthetic testosterone/HGH forcing rapid muscle hypertrophy and repair.', example: 'Nandrolone, stanozolol—cause severe liver cysts, aggression (“roid rage”), and infertility.' },
      { name: 'EPO & Blood Manipulation', description: 'Artificially elevating red blood cell oxygen capacity for distance running/cycling.', example: 'Erythropoietin injections or hidden autologous blood transfusions.' },
      { name: 'Masking Agents & Stimulants', description: 'Diuretics flushing urine rapidly to hide drugs/cut weight; CNS stimulants masking fatal fatigue.', example: 'Furosemide (diuretic), amphetamines, high-dose ephedrine.' },
    ],
    characteristics: [
      'A substance enters WADA’s Prohibited List if it meets 2 of 3 criteria: enhances performance, harms athlete health, or violates the Spirit of Sport.',
      'Refusing or tampering with a doping control urine/blood test draws the SAME multi-year ban as testing positive!',
      'Athletes hold strict right to request **Sample B** backup confirmation testing if Sample A flags positive.',
      'Clean Fair Play rejects match-fixing, age cheating (“over-age passport fraud”), and bribery alongside drug doping.',
    ],
    advantages: [
      'Out-of-competition random drug testing preserves honest, level playing fields globally.',
      'TUE permits chronically ill clean athletes (e.g., asthmatics) to compete safely without breaking rules.',
      'Clean natural strength builds durable tendons alongside muscle—whereas steroid muscles snap tendons violently!',
    ],
    disadvantages: [
      'Unregulated roadside gym “body-building shakes” silently destroy unsuspecting teens’ careers and kidneys.',
      'Age cheating in youth school tournaments steals deserved scholarships from real-age kids and kills sporting spirit.',
      'Stigma and silence tempt desperate injured stars toward black-market quick fixes.',
    ],
    table: {
      title: 'WADA Banned Classes, Target Sports & Toxic Health Price',
      headers: ['Class', 'Target Sports', 'Intended Cheat Gain', 'Severe Health Harm'],
      rows: [
        ['Anabolic Steroids', 'Sprints, Throws, Weightlifting', 'Unnatural muscle bulk & strength', 'Liver failure, shrunken testes, fused teen growth plates, heart attack'],
        ['EPO / Blood Doping', 'Marathon, 10,000 m, Cycling', 'Extra red cells carrying more O₂', 'Thick viscous blood → stroke, pulmonary clot, sudden heart arrest'],
        ['Diuretics', 'Boxing, Judo, Wrestling', 'Drop rapid water weight & mask urine', 'Severe dehydration cramps, kidney failure, fainting'],
        ['Stimulants', 'Football, Boxing, Track', 'Alertness, delay pain fatigue', 'Overheating heatstroke collapse, arrhythmia, addiction'],
        ['Beta-Blockers', 'Archery, Riflery, Shooting', 'Slow heart rate & steady shaking hands', 'Dangerous low blood pressure, asthma tightening'],
      ],
    },
    diagram: {
      title: 'Clean Sport Shield: TUE vs. Strict Liability Trap',
      ascii:
        '  GENUINE ILLNESS (e.g. Asthma/Diabetes) ──▶ Apply Medical TUE Early ──▶ COMPETE CLEAN!\n' +
        '  MYSTERY COACH PILLS / SHADY SUPPLEMENTS ──▶ Strict Liability Trap! ──▶ 4-Year BAN + Harm!',
      description: 'Decision contrast between lawful medical Therapeutic Use Exemptions and careless supplement contamination.',
    },
    workedExamples: [
      {
        problem: 'A promising 17-year-old SS2 shot-putter gets offered a shiny unlabelled pill from an older club friend promising “instant 2-metre boost and huge biceps before Nationals.” Give THREE medical and sporting reasons to dump it immediately.',
        steps: [
          '1. **Stunted Height**: Illegal androgenic steroids fuse adolescent bone growth plates prematurely, cutting off adult height permanently.',
          '2. **Heart & Liver Toxicity**: Risks liver tumours, testicular shrinkage/hormone crash, and tendon rupture.',
          '3. **Strict Liability Ban**: Testing positive brings a multi-year WADA competition ban shaming school and family.',
        ],
        answer: 'Refuse immediately: teen steroids stunt adult growth plates permanently, damage liver/heart/fertility, and trigger multi-year WADA bans under Strict Liability.',
      },
      {
        problem: 'A national 400 m runner diagnosed legally with moderate exercise-induced asthma needs a regulated salbutamol/corticosteroid inhaler safely before Championships. What process protects her?',
        steps: [
          'She has a genuine clinical condition requiring controlled medicine rather than cheating.',
          'Her sports physician submits diagnostic lung tests for an official **Therapeutic Use Exemption (TUE)** ahead of competition.',
        ],
        answer: 'Obtain an official WADA/National Anti-Doping **Therapeutic Use Exemption (TUE)** backed by clinical asthma tests before competing.',
      },
    ],
    keyPoints: [
      'WADA regulates banned performance-enhancing substances globally to protect health and honest Fair Play.',
      'Strict Liability holds EVERY athlete 100% accountable for whatever enters their body—never swallow unlabelled pills.',
      'Anabolic steroids ruin liver, heart, fertility, and teen growth plates; EPO thickens blood toward fatal clots.',
      'Athletes with real illnesses obtain official TUE permissions rather than hiding treatments.',
      'True sports ethics condemns age cheating, match bribery, and steroid shortcuts equally.',
    ],
    topicSummary: 'Clean sport ethics rejects performance-enhancing drugs (steroids, EPO, stimulants, diuretics, beta-blockers) and age/match fraud alike—safeguarding lifelong athlete organs, honest medals, and TUE-protected medical dignity.',
    practiceQuestions: [
      { question: 'What three criteria guide WADA when placing a drug on the Prohibited List?', answer: 'Meets at least 2 of 3: enhances sport performance, poses health risk to athlete, or violates the Spirit of Sport.', explanation: 'Protects safety, fairness, and integrity together.' },
      { question: 'Explain the “Strict Liability” principle in anti-doping rules.', answer: 'Athletes are strictly responsible for any banned substance detected inside their sample, regardless of intent or who handed it to them.', explanation: 'Makes verifying every medicine and supplement mandatory.' },
      { question: 'State three severe long-term side effects of Anabolic Steroid abuse in teenagers.', answer: 'Premature fusion of bone growth plates (stunted height), liver toxicity/tumours, cardiovascular enlargement, and reproductive hormone damage.', explanation: 'Adolescent endocrine systems suffer extreme permanent harm.' },
      { question: 'Why are Diuretics banned even though they don’t build muscle or speed directly?', answer: 'They flush urine swiftly to dilute/mask other illegal steroids and let combat athletes cheat weight classes temporarily.', explanation: 'Also provoke dangerous dehydration cramps.' },
      { question: 'What is a TUE, and why does it keep sport fair for asthmatic athletes?', answer: 'Therapeutic Use Exemption; authorizes medically necessary treatment documented by doctors without unfair competitive advantage.', explanation: 'Balances clinical health rights with clean competition.' },
      { question: 'Name two common non-drug forms of sporting dishonesty harming youth athletics.', answer: 'Age falsification (over-age athletes in youth tiers) and match-fixing/bribery.', explanation: 'Fair play covers honesty both off and on the field.' },
    ],
  },
  {
    id: 'sss-phys-ed-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'Third Term',
    order: 20,
    title: 'Tournament Organisation (Knockout/League)',
    summary: 'Single/Double Knockout Brackets, Bye Placement (2ⁿ Power Rule), Round-Robin League Schedules (Cyclic Rotation), Seeding & Match-Count Formulas.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Imagine organizing a thrilling 10-house Inter-School Football Championship across ONE single sunny Saturday—versus a 6-team State Academic League over ten clean Saturdays! Choosing between **Knockout (Elimination)** and **League (Round-Robin)** formats, placing exact **Byes** via powers of two, and seeding strong favourites so they don’t clash in Round 1 separates master Sports Prefects from scheduling headaches!',
    definitions: [
      { term: 'Knockout (Single Elimination) Tournament', meaning: 'Fast bracket format where losing even ONE match eliminates a team immediately until a single undefeated champion emerges.' },
      { term: 'League (Round-Robin) Tournament', meaning: 'Fair cumulative format where EVERY team plays EVERY other team once (Single League) or twice home-and-away (Double League) accumulating points (3 win, 1 draw, 0 loss).' },
      { term: 'Bye', meaning: 'Free pass advancing a team automatically past Round 1 without playing whenever total teams N is NOT a clean power of 2 (2, 4, 8, 16, 32).' },
      { term: 'Seeding', meaning: 'Placing top-ranked defending champions deliberately into opposite bracket halves/quarters so elite contenders meet in semifinals/finals rather than crashing out Round 1.' },
      { term: 'Combination / Group-to-Knockout Format', meaning: 'Hybrid tournament (used by FIFA World Cup and AFCON!) starting with small fair group leagues before advancing top 2 teams per group into high-stakes knockout finals.' },
    ],
    formulas: [
      { label: 'Total Matches Formula', expression: 'Single Knockout = (N − 1) Matches   |   Single League = N(N − 1) ÷ 2 Matches   |   Double League = N(N − 1)', notes: 'Notice how fast Knockout finishes: 16 teams need ONLY 15 matches total, whereas Double League needs 240!' },
      { label: 'Power-of-Two Bye Formula', expression: 'Number of Byes  =  Next Power of 2 (≥ N)  −  N', notes: 'E.g., for N = 11 teams, next power of 2 is 16  →  16 − 11 = 5 Byes distributed cleanly across Upper & Lower halves!' },
    ],
    sections: [
      {
        heading: 'Knockout Fixtures: Powers of Two, Exact Byes & Smart Seeding',
        paragraphs: [
          'A clean single-elimination bracket works smoothly in Round 2 onward ONLY when the remaining team count hits an exact **power of 2** (**4, 8, 16, 32**)! Whenever **N** differs (say **N = 10 teams**), we calculate total **Byes** against the next higher power of 2 (**16 − 10 = 6 Byes**). Round 1 matches involve only the remaining **10 − 6 = 4 teams** playing **2 matches**, leaving **2 winners + 6 bye teams = 8 tidy teams** for crisp Quarterfinals!',
          'Always split teams evenly into **Upper Half** and **Lower Half** (if N is odd, Upper Half gets $(N+1)/2$, Lower Half gets $(N-1)/2$; Byes flip slightly giving Lower Half one extra bye if odd!). Standard classic Bye placement order starts: **1. Bottom of Lower Half → 2. Top of Upper Half → 3. Top of Lower Half → 4. Bottom of Upper Half**, placing **#1 and #2 Seeded Champions** on those very top/bottom Bye slots so they meet ONLY in the Championship Final!',
        ],
      },
      {
        heading: 'Round-Robin League Scheduling & Tie-Breaker Rules',
        paragraphs: [
          '**League** scheduling gives EVERY school team maximum playing experience because one lucky goal or rainy afternoon never wipes them out early! Using the **Cyclic Method** for **N teams**, fix Team 1 permanently (or insert a “BYE” dummy if N is odd!) and rotate every other number one step clockwise each round so zero repeat matches occur until everyone meets everyone once: total matches = **$N(N-1)/2$**.',
          'Whenever two league rivals tie on identical points (**Win = 3, Draw = 1, Loss = 0**), clean pre-published rules break deadlocks smoothly via **Goal Difference (GF − GA)**, **Goals Scored (GF)**, and **Head-to-Head** result!',
        ],
      },
    ],
    typesList: [
      { name: 'Single Knockout', description: 'Lose once = exit; fewest matches (N − 1); rapid single-weekend completion.', example: '16-team Governor’s Day Cup wrapped cleanly in 15 matches.' },
      { name: 'Single / Double League', description: 'Every team plays all others once or twice; truest champion emerges across consistency.', example: '6-school State League = 6×5/2 = 15 Single matches (or 30 Home & Away).' },
      { name: 'Group + Knockout Hybrid', description: 'Pools of 4 play mini-leagues before top-2 advance to quarterfinals/finals.', example: 'AFCON (24 nations in 6 groups → Round of 16 → Final).' },
    ],
    characteristics: [
      'Single Knockout total matches ALWAYS equals exactly (N − 1)—since N − 1 teams must lose once to leave 1 champion!',
      'Number of Rounds in Knockout equals the exponent of the next Power of 2 (e.g., 16 = 2⁴ → 4 Rounds!).',
      'In Cyclic League fixtures with an odd number of teams (e.g., 7), add a dummy “BYE” slot making 8 so each team rests once cleanly.',
      'Seeding eliminates unfair early collisions between the two strongest school houses.',
    ],
    advantages: [
      'Knockout minimizes venue costs, referee fees, and missed school hours.',
      'League guarantees every student team plays full matches regardless of one slow start.',
      'Group-plus-Knockout captures BOTH fair multi-match testing AND thrilling final drama.',
    ],
    disadvantages: [
      'Single Knockout can crown an undeserving lucky team if a top favourite hits sudden injury or rain.',
      'Full Double Leagues drag over months, risking fatigue or abandoned end-of-season dead rubbers.',
      'Unseeded random draws let #1 and #2 clash Round 1 while weaker teams glide to soft semifinals.',
    ],
    table: {
      title: 'Tournament Fixtures Formula Quick-Sheet',
      headers: ['Teams (N)', 'Knockout Matches (N−1)', 'Next Power of 2', 'Knockout Byes', 'Single League Matches N(N−1)/2'],
      rows: [
        ['6 Teams', '5 Matches', '8 (3 Rounds)', '2 Byes', '15 Matches'],
        ['8 Teams', '7 Matches', '8 (3 Rounds)', '0 Byes', '28 Matches'],
        ['11 Teams', '10 Matches', '16 (4 Rounds)', '5 Byes', '55 Matches'],
        ['16 Teams', '15 Matches', '16 (4 Rounds)', '0 Byes', '120 Matches'],
      ],
    },
    diagram: {
      title: '6-Team Knockout Bracket with 2 Seeded Byes',
      ascii:
        '  UPPER HALF:  1 [Seed #1] ──────────────────┐  (BYE!) ──▶ SF 1\n' +
        '               2                             ├─┐            │\n' +
        '               3                             ├─┘ (QF Winner)┘\n' +
        '  ───────────────────────────────────────────────────────────── [CHAMPION!]\n' +
        '  LOWER HALF:  4                             ├─┐            │\n' +
        '               5                             ├─┘ (QF Winner)┐\n' +
        '               6 [Seed #2] ──────────────────┘  (BYE!) ──▶ SF 2',
      description: 'Clean 6-team bracket granting 2 byes (8 − 6 = 2) symmetrically to Seed #1 (top) and Seed #2 (bottom) across 5 total matches.',
    },
    workedExamples: [
      {
        problem: 'A zonal sports director invites 13 Secondary Schools for a Single Knockout Basketball Trophy. Calculate: (a) Total matches, (b) Number of Byes, (c) Teams playing in Round 1, and (d) Total Rounds.',
        steps: [
          '(a) Single Knockout Matches = N − 1 = 13 − 1 = 12 matches.',
          '(b) Next Power of 2 ≥ 13 is 16 (= 2⁴)  →  Byes = 16 − 13 = 3 Byes.',
          '(c) Round 1 playing teams = Total − Byes = 13 − 3 = 10 teams (playing 5 Round-1 matches!).',
          '(d) Rounds = log₂(16) = 4 Rounds (Round 1 → Quarterfinals of 8 → Semifinals of 4 → Final of 2).',
        ],
        answer: '12 total matches, 3 Byes, 10 teams (5 matches) in Round 1, across 4 total rounds.',
      },
      {
        problem: 'How many total matches are needed if 8 school teams play a Single Round-Robin League vs. a Double Home-and-Away League?',
        steps: [
          'Single League = N(N − 1) ÷ 2 = 8 × 7 ÷ 2 = 28 matches.',
          'Double League (every pair meets twice) = N(N − 1) = 8 × 7 = 56 matches.',
        ],
        answer: '28 matches for Single League; 56 matches for Double League.',
      },
    ],
    keyPoints: [
      'Single Knockout finishes N teams fast in (N − 1) matches; Single League takes N(N − 1)/2 matches.',
      'Calculate Byes by subtracting N from the next Power of 2 (2, 4, 8, 16, 32).',
      'Always seed #1 and #2 favorites onto opposite halves so they cannot knock each other out prematurely.',
      'Cyclic round-robin tables fix Team 1 (or dummy BYE for odd N) and rotate remaining teams clockwise.',
      'Publish tie-breaker hierarchy (Points → Goal Difference → Goals For → Head-to-Head) BEFORE kickoff!',
    ],
    topicSummary: 'Sound tournament organization selects Knockout for rapid elimination, League for fair sustained consistency, or Group-to-Knockout hybrids—using exact Bye powers of two, smart seeding, and cyclic schedules.',
    practiceQuestions: [
      { question: 'Calculate total matches in a 20-team Single Knockout tournament.', answer: '19 matches (N − 1 = 20 − 1).', explanation: 'Every non-champion loses exactly once.' },
      { question: 'How many Byes are given in an 11-team Knockout tournament, and how many matches occur in Round 1?', answer: '5 Byes (16 − 11 = 5); remaining 6 teams play 3 matches in Round 1.', explanation: '3 R1 winners + 5 Byes = 8 exact Quarterfinalists.' },
      { question: 'Compute total matches in a 9-team Single League championship.', answer: '36 matches (9 × 8 ÷ 2).', explanation: 'Each team plays 8 distinct opponents.' },
      { question: 'Why is Seeding essential when setting Knockout brackets?', answer: 'It separates the highest-ranked top favourites into opposite bracket halves so the best teams clash in later finals rather than Round 1.', explanation: 'Preserves thrilling finals and accurate runner-up places.' },
      { question: 'State one major advantage and one drawback of Round-Robin Leagues compared with Knockout.', answer: 'Advantage: true consistent champion + maximum games for all teams; Drawback: requires many more matches, venues, and weeks.', explanation: 'Scheduling budget dictates format choice.' },
      { question: 'What standard tie-breakers resolve two League teams locked on identical points?', answer: 'Goal Difference (GF − GA), followed by Goals Scored (GF), then Head-to-Head match results.', explanation: 'Pre-announced rules avoid post-season disputes.' },
    ],
  },
  {
    id: 'sss-phys-ed-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'Third Term',
    order: 21,
    title: 'Recreation, Leisure & Camping',
    summary: 'Leisure vs Work Balance, Active vs Passive Recreation, Outdoor Camping Site Selection, Leave No Trace Principles & Wilderness Safety.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Life is NOT merely endless exam prep and factory shifts! **Leisure** gives free time after work; **Recreation** fills that free window with refreshing, voluntary, joyful movement—whether an evening community badminton rally, hiking **Obudu / Idanre hills**, or pitching shaded **camping tents** safely! Discovering clean outdoor skills revitalizes stressed minds while teaching lifelong environmental stewardship.',
    definitions: [
      { term: 'Leisure', meaning: 'Discretionary unobligated free hours remaining once paid work, schooling, essential sleep, eating, and daily household chores are complete.' },
      { term: 'Recreation', meaning: 'Voluntary, enjoyable, socially constructive activity chosen freely during leisure time that refreshes body, mind, and spirit without harm.' },
      { term: 'Active vs. Passive Recreation', meaning: 'Active involves physical movement/creative participation (hiking, cycling, swimming, gardening); Passive involves calm relaxation/observation (reading poetry, chess, watching live concerts).' },
      { term: 'Camping / Outdoor Education', meaning: 'Living temporarily outdoors in tents/shelters to develop teamwork, map-compass navigation, campcraft cooking, nature appreciation, and self-reliance.' },
      { term: 'Leave No Trace Principles', meaning: 'Seven environmental ethics rules ensuring campers pack out ALL litter, respect wildlife, stay on durable trails, extinguish fires cold, and leave nature spotless.' },
    ],
    formulas: [
      { label: 'Healthy Camp Tent Siting Formula', expression: 'Flat High Well-Drained Ground  +  Clear of Dead Overhanging Branches (“Widowmakers”)  +  ≥ 60 m Away from River Flash-Flood Banks', notes: 'Pitch tent doorways AWAY from prevailing wind and NEVER camp right inside dry riverbeds!' },
      { label: 'Campfire Safety Rule', expression: 'Clear 3 m Ring of Dry Leaves  +  Water/Sand Bucket Standby  +  Drench & Stir Cold Before Leaving!', notes: 'If ashes still feel too warm to touch gently with back of hand, the fire is NOT out!' },
    ],
    sections: [
      {
        heading: 'Balancing Active & Passive Recreation for Whole-Person Health',
        paragraphs: [
          'Modern smartphones seduce teenagers into five daily hours of passive scrolling—leaving eyes strained, backs stiff, and sleep disrupted! Genuine **Recreation** restores energetic balance cleanly: **Active Recreation** (community park jogs, five-a-side evening football, swimming, hill hiking, traditional dancing) burns excess calories and flushes stress cortisol, while wholesome **Passive Recreation** (reading novels, painting, chess clubs, acoustic music) calms racing nerves safely without degenerating into destructive vice or screen addiction.',
          'Crucially, true recreation NEVER harms health or breaks laws—vandalism, reckless street racing, and substance bingeing are NOT healthy recreation!',
        ],
      },
      {
        heading: 'Practical Campcraft: Tent Siting, Hygiene & Wilderness Leave-No-Trace',
        paragraphs: [
          'Safe outdoor **Camping** starts with checklist discipline BEFORE leaving town: inspected waterproof tents, groundsheet tarps, torches, clean water purifiers, first-aid snake/burn kit, compass/map, and weather-layered clothing. On arrival, **site selection saves lives**: choose slightly elevated level turf shaded gently from afternoon sun—**NEVER directly underneath dead overhanging tree branches** that snap in night storms, **NEVER inside dry river valleys** prone to sudden upstream flash floods, and **at least 60 m downhill** for temporary covered cat-hole latrines away from streams!',
          'Practice strict **Leave No Trace** habits: burn nothing plastic, pack every sweet wrapper and tin back out to town bins, respect wildlife silently from afar, and drench cooking embers completely cold with water and soil!',
        ],
      },
    ],
    typesList: [
      { name: 'Outdoor Active Recreation', description: 'Hiking, cycling, canoeing, camping, trail orientation, bird-watching treks.', example: 'School geography & PE weekend hike up Olumo Rock or Idanre steps.' },
      { name: 'Indoor / Community Recreation', description: 'Table tennis, badminton, cultural storytelling, chess, community choir/theatre.', example: 'Evening neighbourhood badminton club building intergenerational friendship.' },
      { name: 'Wilderness Campcraft Skills', description: 'Knot tying (reef, bowline, clove hitch), tent pitching, compass bearings, water boiling.', example: 'Using a Bowline rescue loop knot that never jams tight under load!' },
    ],
    characteristics: [
      'True recreation is ALWAYS voluntary, non-commercial at core, refreshing, and socially wholesome.',
      'Never pitch tents at the lowest bowl of a valley where night rain turns beds into muddy ponds.',
      'Dig tent storm-trenches sparingly ONLY if needed—never scar delicate meadow turf unnecessarily.',
      'Pack out ALL non-biodegradable foil, plastics, and tins (“Pack it in, pack it out!”).',
    ],
    advantages: [
      'Breaks chronic academic burnout and anxiety rapidly through sunlight and peer camaraderie.',
      'Camping cultivates practical leadership, knot craft, cooking independence, and environmental care.',
      'Vibrant public parks and youth sports clubs reduce juvenile crime and boredom.',
    ],
    disadvantages: [
      'Pitching tents inside dry riverbeds or beneath rotten tree limbs invites night storm fatalities.',
      'Careless campfires ignite devastating dry-season savannah bushfires.',
      'Excessive passive sofa gaming replaces healthy active peer recreation quietly.',
    ],
    table: {
      title: 'Camping Hazards vs. Safe Wilderness Standard Practices',
      headers: ['Camp Area', 'Dangerous Rookie Mistake', 'Safe Outdoor Standard'],
      rows: [
        ['Tent Site', 'Dry sandy streambed or under dead branches', 'Elevated flat clear ground ≥60 m clear of flood banks'],
        ['Drinking Water', 'Drinking clear mountain stream water raw', 'Rolling boil 1 min or chlorine tablet + clean bottle'],
        ['Campfire', 'Dry brush ring left smouldering overnight', 'Bare soil ring + water standby; drench & stir cold'],
        ['Waste / Latrine', 'Burying plastics or defecating near riverbank', 'Pack plastics out; dig shallow 15 cm cat-hole ≥60 m from water'],
      ],
    },
    diagram: {
      title: 'Safe Triangle Campsite Layout',
      ascii:
        '          [HIGHER UPWIND: Sleeping Tents]  (Safe from cooking smoke & embers!)\n' +
        '                  /                 \\\n' +
        '                 /  >= 30 m clean   \\\n' +
        '                ▼     separation     ▼\n' +
        '    [DOWNWIND: Fire / Kitchen] ──── [DOWNSTREAM ≥60 m: Covered Cat-Hole Latrine]\n' +
        '                    ▲ Water Stream Drawn UPSTREAM from Camp!',
      description: 'Wind-and-water triangle keeping sleeping tents clear of sparks/smoke and keeping sanitation far downstream from clean water points.',
    },
    workedExamples: [
      {
        problem: 'A scout troop arrives tired at sunset beside a calm dry sandy creek bed shaded under huge dead mahogany limbs and proposes pitching all four tents right there on the soft flat sand. Identify TWO lethal hazards.',
        steps: [
          '1. **Flash Flood Risk**: Heavy unseen rain 15 km upstream can turn a bone-dry sandy creek into a roaring waist-deep torrent overnight!',
          '2. **Widowmaker Limbs**: Dead overhanging branches snap silently under gusty winds straight onto sleeping tents.',
        ],
        answer: 'Move immediately onto firm, slightly elevated open turf well above the creek’s high-water mark and completely clear of dead overhead branches.',
      },
      {
        problem: 'Students divide their weekend leisure into 7 hours of smartphone videos vs 90 minutes of twilight volleyball, reading a novel, and stretching. Compare Active vs Passive value.',
        steps: [
          '7 straight hours of passive screen glare adds neck slouch, eye strain, and sleep disruption.',
          'Combining 90 minutes of active volleyball with calm screen-free reading balances physical fitness and mental recovery cleanly.',
        ],
        answer: 'Blend active outdoor play (volleyball/walks) with purposeful restorative passive hobbies (reading/chess) rather than passive screen overload.',
      },
    ],
    keyPoints: [
      'Leisure is unobligated free time; Recreation fills it cleanly with refreshing, voluntary, constructive pursuits.',
      'Balance active outdoor recreation (sports, hiking, camping) with restful screen-free hobbies.',
      'Site camp tents on flat well-drained high ground clear of dead branches and flash-flood creek beds.',
      'Separate sleeping tents upwind from cooking fires, draw water upstream, and keep latrines ≥60 m away.',
      'Obey Leave No Trace: pack out all plastics/tins and drench fires cold before departing.',
    ],
    topicSummary: 'Wholesome recreation and careful wilderness camping restore stressed minds, build outdoor survival resilience, and preserve unspoiled natural landscapes through smart site selection and Leave No Trace ethics.',
    practiceQuestions: [
      { question: 'Distinguish cleanly between Leisure and Recreation.', answer: 'Leisure is free unobligated time left after work/duties; Recreation is the voluntary refreshing activity done during that free time.', explanation: 'Good recreation leaves the mind/body healthier afterward.' },
      { question: 'Give two examples each of Active and Passive recreation.', answer: 'Active: hiking, swimming, football; Passive: reading novels, playing chess, acoustic music listening.', explanation: 'Healthy lifestyles blend both smoothly.' },
      { question: 'List three critical site-selection checks before pitching a camp tent.', answer: 'Flat well-drained higher ground, clear of dead overhanging tree limbs, and safe distance above river flood lines.', explanation: 'Prevents flooded beds, falling limbs, and flash floods.' },
      { question: 'Why should tents sit UPWIND from the camp cooking stove/fire?', answer: 'So prevailing winds carry acrid smoke and flying hot sparks away from flammable nylon tent walls.', explanation: 'Protects sleeping campers from burns and smoke inhalation.' },
      { question: 'State three core Leave No Trace principles for Nigerian school excursions.', answer: 'Pack out all litter/plastics cleanly, extinguish campfires dead cold, and stay on durable paths without harming trees/wildlife.', explanation: 'Leaves natural parks spotless for next visitors.' },
      { question: 'How do you verify safely that a campfire is completely extinguished before breaking camp?', answer: 'Drench with water, stir ashes into wet mud, and hold the back of your hand close to confirm zero radiating heat remains.', explanation: 'Buried dry coals can re-ignite bushfires hours later.' },
    ],
  },
  {
    id: 'sss-phys-ed-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'Third Term',
    order: 22,
    title: 'Traditional Nigerian Sports Heritage',
    summary: 'Indigenous Games & Combat Heritage (Dambe, Kokawa, Langa, Ayo Olopon, Abula, Arin) — Rules, Fitness Benefits, Preservation & Modernization.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Long before European football boots landed along Atlantic ports, vibrant indigenous games echoed across Nigerian courtyards, harvest squares, and emir palaces! From thunderous **Dambe** boxing and **Kokawa** wrestling to tactical **Ayo Olopon** seed-counting, hopping **Langa**, and homegrown **Abula** volley-bats, preserving Nigeria’s traditional sports celebrates living athletic heritage while forging fierce agility and community unity.',
    definitions: [
      { term: 'Dambe', meaning: 'Traditional Northern Nigerian combat boxing where athletes wrap one primary striking fist tightly inside cloth and knotted cord (“spear”) while holding the open lead hand outward as a “shield.”' },
      { term: 'Kokawa / Mgba / Ijakadi', meaning: 'Indigenous traditional wrestling styles across Hausa (*Kokawa*), Igbo (*Mgba*), and Yoruba (*Ijakadi*) communities testing balance, core grip, and takedown throw technique without biting or gouging.' },
      { term: 'Langa', meaning: 'Unique Northern Nigerian one-leg hopping balance game where contestants grip one ankle behind them and use shoulder charges inside a marked arena to knock opponents off balance.' },
      { term: 'Ayo Olopon (Oware / Mancala)', meaning: 'Classic carved-wood two-row (12-pit, 48-seed) strategic board game sharpening rapid mental arithmetic, foresight, and tactical counting.' },
      { term: 'Abula', meaning: 'Modern indigenous Nigerian team net sport invented by Elias Yusuf in 1984—combining volleyball court rotation with flat wooden rackets striking a volley ball across a high net!' },
    ],
    formulas: [
      { label: 'Classic Dambe Guard & Bout Win', expression: 'Front Lead Hand ("Garkuwa" Shield)  +  Cord-Wrapped Striking Fist ("Mashi" Spear)  →  Knock Opponent Hand/Knee/Body Down!', notes: 'Zero hitting on the ground—clean single knee or palm touch ends the round respectfully!' },
      { label: 'Ayo Olopon Setup Invariant', expression: '2 Rows × 6 Pits × 4 Seeds per Pit  =  48 Total Seeds  (Capture Pit Counting 2 or 3!)', notes: 'Top mental-math training disguised as joyful village courtyard play!' },
    ],
    sections: [
      {
        heading: 'Combat, Agility & Indigenous Net Traditions Across Nigeria',
        paragraphs: [
          'Traditional Nigerian sports celebrate diverse regional strengths while building fierce athleticism: **Kokawa / Mgba** traditional wrestling stages joyful harvest-festival bouts accompanied by talking drums where victory belongs purely to whoever lifts or grounds the opponent’s shoulders/back cleanly—building explosive hip power and respect between champions! **Dambe** trains lightning footwork and range judgment using one wrapped “spear” fist and open defensive “shield” over three intense short rounds.',
          'Meanwhile, **Langa** tests extraordinary single-leg hopping stability and shoulder impact balance as young men hop cleanly inside circles trying to force rivals’ lifted foot down! In **1984**, Nigerian innovator Elias Yusuf birthed **Abula**—four-a-side players gripping **wooden bats** across a **2.44 m net** executing three hits per side cleanly, blending indigenous creativity with modern Olympic court precision!',
        ],
      },
      {
        heading: 'Cognitive Games, Safety Modernization & National Sports Festivals',
        paragraphs: [
          'Brain games thrive right beside physical feats: **Ayo Olopon** demands planning four moves ahead mentally while counting captures of 2 or 3 seeds swiftly under cheerful spectator banter; while **Bojuboju** (hide-and-seek), **Suwe** (hopscotch balance), and **Arin** rhythmic team games build childhood spatial awareness without needing pricey foreign imports.',
          'Including **Dambe, Kokawa, Ayo, Langa, and Abula** officially inside Nigeria’s **National Sports Festival** alongside standardized weight classes, padded rings, mouthguards, and certified referees ensures cultural treasures flourish safely for future generations!',
        ],
      },
    ],
    typesList: [
      { name: 'Traditional Combat & Wrestling', description: 'Dambe (cord-wrapped boxing), Kokawa / Mgba / Ijakadi (traditional wrestling).', example: 'Clean hip-toss takedown winning an Igbo New Yam festival *Mgba* bout.' },
      { name: 'Agility, Balance & Court Games', description: 'Langa (one-leg hop battle), Suwe, Canoe Regatta racing, and Abula (wooden paddle net game).', example: 'Four-player Abula team spiking cleanly with wooden paddles!' },
      { name: 'Board & Strategic Mind Games', description: 'Ayo Olopon (Oware/Mancala), Drafts, and Ncho—building rapid foresight & arithmetic.', example: 'Capturing a chain of 2- and 3-seed opposing pits in Ayo!' },
    ],
    characteristics: [
      'Traditional music (drummers, praise flutes) energizes rhythm, bravery, and communal spectacle.',
      'True indigenous wrestling forbids gouging eyes, punching, or hitting a fallen opponent.',
      'Abula stands out as an officially codified modern Nigerian sport invented in 1984.',
      'Equipment remains wonderfully accessible—carved wood boards, woven palm balls, or smooth river pebbles.',
    ],
    advantages: [
      'Preserves proud Nigerian cultural identity, music, and cross-ethnic unity at National Sports Festivals.',
      'Zero costly imported arenas needed—builds elite balance, leg power, and quick mental calculation everywhere.',
      'Modernized safety pads, weight divisions, and mouthguards protect youth combat competitors.',
    ],
    disadvantages: [
      'Unregulated bare street Dambe bouts without padded gloves or medical ringside doctors risk hand fractures or head blows.',
      'Screen games risk making urban youths forget rich indigenous games like Ayo and Suwe.',
      'Lack of standardized uniform rules historically hindered smooth international expansion.',
    ],
    table: {
      title: 'Famous Traditional & Indigenous Nigerian Sports Heritage',
      headers: ['Sport / Game', 'Region / Origin', 'Primary Skill / Equipment', 'Modern Status'],
      rows: [
        ['Dambe', 'Northern Nigeria', 'Wrapped “spear” fist + open shield hand; 3 rounds', 'National Sports Festival & pro leagues'],
        ['Kokawa / Mgba / Ijakadi', 'Nationwide', 'Balance, grip, clean hip/leg throws', 'Standardized weight classes & wrestling mats'],
        ['Langa', 'Northern Nigeria', 'Single-leg hopping stability + shoulder bumps', 'School youth festivals & National Sports Festival'],
        ['Ayo Olopon', 'Southwest / Nationwide', 'Carved 12-pit board + 48 seeds; math foresight', 'International Mind-Sports & Nigerian Festivals'],
        ['Abula', 'Invented Nigeria (1984)', '4v4 wooden paddles striking volley ball over net', 'Codified national court game in schools & NSF'],
      ],
    },
    diagram: {
      title: 'Ayo Olopon Board Starting Setup (48 Seeds)',
      ascii:
        '  OPPONENT ROW:   [4]  [4]  [4]  [4]  [4]  [4]   (Collects into End Store)\n' +
        '  YOUR ROW:       [4]  [4]  [4]  [4]  [4]  [4]   (Sow counter-clockwise!)\n' +
        '  Goal: Sow seeds pit-by-pit; last seed landing on opp. pit leaving 2 or 3 CAPTURES!',
      description: 'Twelve-pit Ayo Olopon starting seed geometry teaching strategic counting and arithmetic capture rules.',
    },
    workedExamples: [
      {
        problem: 'In a tight Ayo Olopon match, your 5th pit holds 7 seeds, and sowing counter-clockwise drops the 7th final seed into your opponent’s 6th pit which previously held 2 seeds (making 3), preceded by their 5th pit holding 2 seeds! How many seeds do you capture?',
        steps: [
          'Final seed lands in opponent’s Pit #6 (2 + 1 = 3 seeds) → valid capture of 3!',
          'Moving backward consecutively along opponent’s row, Pit #5 holds 2 seeds → ALSO a valid continuous capture of 2!',
          'Total legal capture = 3 + 2 = 5 seeds scooped into your store!',
        ],
        answer: 'Capture 5 seeds continuously (both the 3-seed end pit and unbroken adjacent 2-seed pit)!',
      },
      {
        problem: 'A traditional sports organizer wants to include Youth Dambe and Kokawa safely inside an Inter-School Festival. Suggest THREE modern safety upgrades that preserve authentic heritage.',
        steps: [
          '1. Introduce strict **weight and age divisions** so giant seniors never crush smaller juniors.',
          '2. Mandate protective **padded wraps/gloves, mouthguards, and foam floor mats**.',
          '3. Station certified neutral referees and a pitchside First Aid/medic team with instant stop authority.',
        ],
        answer: 'Match age/weight classes fairly, require soft mats + mouthguards/padded wraps, and enforce certified referees + medics.',
      },
    ],
    keyPoints: [
      'Traditional Nigerian games span combat (Dambe, Kokawa/Mgba), balance (Langa), court paddles (Abula), and mind strategy (Ayo).',
      'Abula was invented right in Nigeria (1984) blending 4v4 wooden bats with net-court rotation.',
      'Ayo Olopon strengthens rapid mental math, memory, and forward tactical calculation.',
      'Traditional sports reinforce ethnic pride, drum music harmony, and accessible grassroots fitness.',
      'Standardizing weight classes, padded mats, mouthguards, and neutral referees secures their safe modern future.',
    ],
    topicSummary: 'Traditional Nigerian sports heritage preserves combat agility, balance mastery, homegrown innovations like Abula, and sharp strategic thinking like Ayo—thriving brightly inside modernized National Sports Festivals.',
    practiceQuestions: [
      { question: 'Explain the “Spear” and “Shield” roles of a Dambe boxer’s two hands.', answer: 'The cord-wrapped striking fist acts as the “spear” (mashi); the open lead hand defends and gauges distance as the “shield” (garkuwa).', explanation: 'Only the wrapped spear hand delivers punches.' },
      { question: 'What is Langa, and what physical fitness component does it test most intensely?', answer: 'A traditional hopping game inside an arena gripping one ankle; tests single-leg balance, explosive ankle stability, and core coordination.', explanation: 'Dropping the lifted foot loses the round.' },
      { question: 'Name the three cultural Nigerian words for traditional wrestling across Hausa, Igbo, and Yoruba.', answer: 'Kokawa (Hausa), Mgba (Igbo), and Ijakadi (Yoruba).', explanation: 'Celebrates shared harvest agility nationwide.' },
      { question: 'How many pits and total seeds start a standard game of Ayo Olopon?', answer: '12 pits (two rows of 6) with 4 seeds per pit = 48 seeds total.', explanation: 'Players capture opposing pits left at exactly 2 or 3 seeds.' },
      { question: 'Describe Abula briefly and state its origin.', answer: 'A Nigerian 4-a-side court sport invented by Elias Yusuf in 1984 where players use flat wooden bats to hit a ball over a high net.', explanation: 'Combines volleyball strategy with indigenous wooden rackets.' },
      { question: 'Give two reasons why traditional sports belong inside Nigerian secondary school PE.', answer: 'Builds accessible low-cost fitness/mental sharpness while preserving proud national cultural heritage.', explanation: 'Connects history directly with active wellness.' },
    ],
  },
  {
    id: 'sss-phys-ed-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'Third Term',
    order: 23,
    title: 'Adapted PE for All Abilities',
    summary: 'Inclusive Physical Education, STEP Modification Framework (Space, Task, Equipment, People), Paralympics, Wheelchair Sports & Disability Dignity.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Physical fitness and the thrill of sinking a game-winning shot belong to **EVERY** student—never solely able-bodied sprinters! **Adapted Physical Education (APE)** modifies rules, spaces, or equipment creatively—like bell-filled footballs for blind athletes or wheelchair basketball—ensuring peers with physical, visual, hearing, or intellectual impairments thrive side by side in joy and dignity.',
    definitions: [
      { term: 'Adapted Physical Education (APE)', meaning: 'Individualized, inclusive physical education programme modifying tasks, equipment, rules, and playing spaces so learners of all abilities participate safely and meaningfully.' },
      { term: 'Inclusive PE vs. Segregated Exclusions', meaning: 'Adapting mainstream school classes thoughtfully so students with disabilities learn, compete, and socialize alongside peers rather than sitting idle under trees keeping score.' },
      { term: 'STEP Adaptation Framework', meaning: 'Four creative levers teachers tweak smoothly: **S**pace (court size/zones), **T**ask (rules/points/tempo), **E**quipment (lighter/larger/audible balls), **P**eople (buddies, guide runners, team sizes).' },
      { term: 'Paralympics & Deaflympics', meaning: 'Premier elite global multi-sport competitions governed by IPC/ICSD where para-athletes (wheelchair track, blind 5-a-side football, sitting volleyball, para-powerlifting) win world gold!' },
      { term: 'Visual / Auditory Cueing', meaning: 'Replacing spoken-only commands or silent whistles with bright waving start flags/flashes for Deaf athletes and tethered elbow guides or audible bell-balls for blind athletes.' },
    ],
    formulas: [
      { label: 'Inclusive Teacher Toolkit (S.T.E.P.)', expression: 'Adjust SPACE  ·  Tweak TASK Rules  ·  Swap EQUIPMENT  ·  Balance PEOPLE / Guides', notes: 'Small smart tweaks unlock full participation without watering down real challenge!' },
      { label: 'Person-First Respect Principle', expression: 'Focus on ABILITY & PERSON First ("Athlete with Visual Impairment"), NEVER Pity or Slurs!', notes: 'Nigeria’s Paralympic powerlifters regularly outperform able-bodied medal counts worldwide!' },
    ],
    sections: [
      {
        heading: 'How the S.T.E.P. Framework Adapts Every School Sport Cleanly',
        paragraphs: [
          'Sitting a student using crutches or glasses permanently on the bench as “the official timekeeper” steals their basic right to movement! Using the **S.T.E.P. framework**, clever PE educators transform any lesson within sixty seconds: adjust **Space** (shorten shuttle lines or play **Sitting Volleyball** on a smaller court with lowered 1.15 m net so ALL classmates—wheelchair and walking alike—play fairly from seated floor position!); adjust **Task** (allow two bounces in Wheelchair Tennis or seated passing lanes before stealing!).',
          'Adjust **Equipment** (swap hard leather footballs for softer larger foam balls, brightly coloured neon cones against grass, or jingling bell-inserted **Goalball/Blind Football** balls!); and adjust **People** (pair a tethered **guide runner** silently pacing beside a visually impaired sprinter using a light wrist cord!).',
        ],
      },
      {
        heading: 'Nigerian Paralympic Pride, Classification & Zero Stigma',
        paragraphs: [
          'Nigeria shines brightly across global Paralympic arenas—especially in **Para-Powerlifting**, wheelchair athletics, and para-table tennis—proving impairment never diminishes elite discipline! Fair para-sport relies on transparent **Classification** systems grouping competitors with comparable functional ability so races stay fiercely competitive.',
          'Meanwhile, respecting peers means **asking politely before pushing anyone’s wheelchair** (never grab handles abruptly like luggage!), keeping walkways smooth with ramps, speaking clearly facing Deaf teammates rather than shouting behind their backs, and celebrating genuine effort equally.',
        ],
      },
    ],
    typesList: [
      { name: 'Blind / Visually Impaired Adaptations', description: 'Tethered guide runners (who NEVER cross finish tape ahead of the runner!), Goalball, and audible bell-balls.', example: 'Quiet spectators mandatory during Blind 5-a-side Football so players track ball bells!' },
      { name: 'Mobility & Wheelchair Sports', description: 'Sitting Volleyball, Wheelchair Basketball (two pushes max before dribble/pass!), Para-Powerlifting.', example: 'Whole SS class playing Seated Volleyball together at equal hip level!' },
      { name: 'Hearing Impaired Adaptations', description: 'Visual flags, strobe starting lights, clear face-to-face gestures before drills begin.', example: 'Track starter flashing bright strobe lights alongside gun for Deaf sprinters.' },
    ],
    characteristics: [
      'A guide runner accompanying a blind sprinter MUST let the blind athlete cross the finish plane FIRST—or suffer disqualification!',
      'Wheelchair athletes maintain independence—always ask before lifting or pushing their chair.',
      'Lowering a volleyball net for **Sitting Volleyball** turns the whole class into equal teammates instantly.',
      'Medical checkups clear unstable neck/atlantoaxial risks gently before acrobatic tumbling in select syndromes.',
    ],
    advantages: [
      'Builds genuine peer empathy, zero-bullying friendship, and lifelong inclusive school culture.',
      'Improves balance, cardio endurance, mental mood, and muscular strength for learners of every ability.',
      'Nurtures future national Paralympic champions directly from school sports fields.',
    ],
    disadvantages: [
      'Making disabled learners sit idle as eternal “water boys” wastes school fitness years cruelly.',
      'Loud chaotic gym halls drown out audible bell-balls needed by visually impaired players.',
      'Missing wheelchair ramps and smooth court doorways physically locks talented youths outside gyms.',
    ],
    table: {
      title: 'S.T.E.P. Adaptations Across Specific Impairment Needs',
      headers: ['Learner Need', 'S (Space)', 'T (Task)', 'E (Equipment)', 'P (People)'],
      rows: [
        ['Visual Impairment', 'Tactile taped boundary ropes', 'Quiet crowd rules; audible callouts', 'Bell/rattle ball + neon high-contrast cones', 'Paired tethered guide runner'],
        ['Hearing Impairment', 'Clear sightline huddle circle', 'Visual hand/flag signals instead of whistle alone', 'Strobe light start + bright waving flags', 'Face player directly when demonstrating'],
        ['Lower-Limb Mobility', 'Smooth tarmac; lowered net (1.15 m)', '2-bounce tennis; Sitting Volleyball', 'Sports wheelchair, foam/velcro bats', 'Equal seated play for whole class!'],
        ['Asthma / Fatigue', 'Shaded rest zones near sidelines', 'Short high-quality intervals + pacing', 'Rescue inhaler kept court-side accessible', 'Self-paced partner station rotation'],
      ],
    },
    diagram: {
      title: 'The S.T.E.P. Inclusion Engine',
      ascii:
        '               ┌─────────── [S] SPACE (Zones, Net Height, Ramps) ───────────┐\n' +
        '               ▼                                                              ▼\n' +
        '  [T] TASK (2 Bounces, Seated Rules) ◀── INCLUSIVE PE! ──▶ [E] EQUIPMENT (Bells, Bright Cones)\n' +
        '               ▲                                                              ▲\n' +
        '               └─────────── [P] PEOPLE (Guide Runners, Whole-Class Parity) ────┘',
      description: 'Four adjustable adaptation dials enabling every student to thrive safely in mainstream Physical Education.',
    },
    workedExamples: [
      {
        problem: 'A newly enrolled SS2 student uses crutches due to mild lower-limb weakness and sits quietly on the sideline while classmates play Badminton. Apply S.T.E.P. to include her meaningfully WITHOUT reducing fun.',
        steps: [
          'S (Space): Use a compact front court or seated half-court zone.',
          'T (Task): Play enthusiastic **Seated Badminton** or **Sitting Volleyball** where EVERYONE sits on flat mats, OR allow one controlled floor bounce in seated singles!',
          'E (Equipment): Slightly lighter featherweight racket or slightly bigger slow shuttle if helpful.',
          'P (People): Whole-class partner doubles rotation so she competes equally rather than feeling singled out!',
        ],
        answer: 'Run a 15-minute Seated Volleyball or half-court doubles rotation using S.T.E.P. where everyone competes on equal terms!',
      },
      {
        problem: 'During a tethered 100 m sprint, an excited sighted guide runner forgets the golden finish rule and leans his chest 10 cm AHEAD of his blind sprinter partner across the line! Official ruling?',
        steps: [
          'Under IPC Para-Athletics rules, the guide provides pacing and direction—NEVER pulls the runner forward and MUST cross the finish line **behind** (never ahead of) the blind athlete!',
        ],
        answer: 'Automatic DISQUALIFICATION! The visually impaired athlete must cross the finish plane first with zero forward pulling on the tether.',
      },
    ],
    keyPoints: [
      'Adapted PE uses S.T.E.P. (Space, Task, Equipment, People) so every student exercises with dignity and challenge.',
      'Never relegate students with disabilities to lifelong bench spectatorship—adapt rules creatively so everyone participates.',
      'Use strobe flags/face-to-face signs for Deaf players and quiet gyms + bell-balls + tethered guides for blind athletes.',
      'Never pull ahead of a blind partner at the finish tape, and always ask politely before touching a wheelchair.',
      'Nigeria’s world-beating Para-Powerlifters prove athletic excellence knows zero physical barrier.',
    ],
    topicSummary: 'Adapted Physical Education guarantees every learner joyful access to fitness and fair sport through S.T.E.P. adaptations, accessible spaces, respectful etiquette, and proud celebration of Paralympic talent.',
    practiceQuestions: [
      { question: 'What does each letter in the S.T.E.P. adaptation framework stand for?', answer: 'Space, Task, Equipment, and People.', explanation: 'Practical toolkit modifying lessons smoothly without isolating anyone.' },
      { question: 'Why must spectators stay completely quiet during Blind 5-a-side Football and Goalball?', answer: 'Players rely strictly on listening to tiny jingling bells inside the ball and coach/goalie audio cues to locate play.', explanation: 'Crowd cheering drowns out directional sound.' },
      { question: 'State one firm courtesy rule before helping someone using a manual wheelchair.', answer: 'Always ASK the user politely first rather than grabbing handles or pushing unannounced.', explanation: 'A wheelchair acts as personal space and extension of body.' },
      { question: 'How does Sitting Volleyball make a mixed-ability class instantly equal?', answer: 'Everyone sits on the floor playing over a lowered 1.15 m net, putting wheelchair users and walking peers on identical mobility footing.', explanation: 'Builds hilarious teamwork and intense upper-body speed.' },
      { question: 'What rule governs the finish line between a blind sprinter and their tethered guide runner?', answer: 'The blind athlete MUST cross the finish plane ahead of the guide, and the tether must stay loose (never pulling forward!).', explanation: 'Prevents unfair towing acceleration.' },
      { question: 'Name one sports adaptation specifically helpful for Deaf track sprinters.', answer: 'Using flashing starting strobe lights or crisp visual starter flags synchronized with the gun.', explanation: 'Removes auditory start disadvantage cleanly.' },
    ],
  },
  {
    id: 'sss-phys-ed-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'Third Term',
    order: 24,
    title: 'Careers in Sports & Fitness',
    summary: 'Expanding Career Pathways Beyond Playing: Coaching, Sports Medicine/Physiotherapy, Sports Journalism, Facility Management, Officiating & Sports Law/Business.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Only a tiny fraction of teenage athletes ever lift World Cup trophies as full-time strikers—yet the multi-billion-naira global **Sports & Fitness Ecosystem** employs millions of thriving professionals OFF the pitch! From **Sports Physiotherapists**, **Strength Coaches**, and **Broadcast Journalists** to **Sports Facility Engineers, Nutritionists, and Agents**, pairing passion for sport with solid academics opens limitless lifelong careers.',
    definitions: [
      { term: 'Exercise Physiologist / S&C Coach', meaning: 'Trained sports scientist designing periodized strength, speed, stamina, and VO₂ conditioning programmes while preventing overtraining injury.' },
      { term: 'Sports Physiotherapist / Athletic Trainer', meaning: 'Licensed clinician rehabilitating sprains, ACL tears, and surgeries back toward peak return-to-play readiness through targeted joint strength.' },
      { term: 'Sports Journalist / Broadcaster', meaning: 'Writer, live radio/TV commentator, analyst, or digital producer capturing authentic match tactics, player stories, and real-time sports statistics.' },
      { term: 'Sports Administrator / Agent', meaning: 'Business, marketing, and legal specialist managing stadium operations, club budgets, sponsorships, tournament fixtures, and ethical athlete contracts.' },
      { term: 'NIS (National Institute for Sports)', meaning: 'Nigeria’s premier federal academy (Surulere, Lagos) certifying professional coaches, sports administrators, and fitness instructors alongside university Human Kinetics / PHE degrees.' },
    ],
    formulas: [
      { label: 'Dual-Career Student Rule', expression: 'Athletic Skill / Passion  +  Academic Degree / Certification (STEM, Law, Business, Media)  =  Lifelong Security!', notes: 'Even pro playing careers end around age 33–38—education powers the next 40 career years!' },
      { label: 'Sports Value Chain Trio', expression: 'Performance & Health (Coaches, Physios)  +  Management & Law (Agents, Stadium Ops)  +  Media & Tech (Analysts, Broadcast)', notes: 'Every major match needs ~30 off-field professionals for every 22 players on turf!' },
    ],
    sections: [
      {
        heading: 'Clinical, Coaching & Fitness Science Pathways',
        paragraphs: [
          'Love Biology, Chemistry, and fixing bodies back to peak sprint form? **Sports Medicine Doctors, Sports Physiotherapists, Sports Nutritionists, and Exercise Physiologists** keep superstars healthy—calculating fluid electrolytes, rehabilitating torn knees, and prescribing safe hypertrophy workouts. Meanwhile, certified **Fitness Trainers & Corporate Wellness Directors** run thriving commercial gyms, group aerobics classes, and healthy workplace campaigns battling urban obesity and hypertension!',
          'Alternatively, tactical thinkers step onto touchlines as **Certified Coaches & Sports Psychologists**, earning licenses through Nigeria’s **National Institute for Sports (NIS)** or CAF/World Athletics coaching pathways to guide talent from grassroots academies onto world stages.',
        ],
      },
      {
        heading: 'Sports Business, Law, Officiating & Digital Analytics Careers',
        paragraphs: [
          'Even students who love Economics, Government, Computer Studies, or English shine inside sports! **Sports Marketing Directors** negotiate jersey sponsorships and ticketing revenues; **Sports Lawyers & FIFA-Licensed Agents** protect naive young players from exploitative foreign contracts; **Stadium & Event Managers** run security, floodlights, turf maintenance, and crowd logistics cleanly; while **Data Analysts & Esports/Video Analysts** slice match GPS heatmaps to unlock tactical victories!',
          'Crucially, **NEVER neglect WAEC/JAMB academics chasing a shaky gamble on one football trial**—dual-career excellence keeps both pro dreams AND lucrative university careers wide open!',
        ],
      },
    ],
    typesList: [
      { name: 'Performance & Medical Careers', description: 'Athletic Coaches, S&C Specialists, Sports Physiotherapists, Sports Nutritionists, Team Doctors.', example: 'Physiotherapist guiding a sprinter safely back 6 months post-hamstring tear.' },
      { name: 'Management, Law & Officiating', description: 'Club Directors, FIFA/FIBA Match Officials, Sports Lawyers, Event & Turf Managers.', example: 'Sports Lawyer auditing transparent transfer royalties for a young footballer.' },
      { name: 'Media, Tech & Personal Fitness', description: 'Broadcast Analysts, Photojournalists, Commercial Gym Owners, GPS Match Data Scientists.', example: 'Running an evidence-based community fitness & aerobics wellness studio.' },
    ],
    characteristics: [
      'Playing careers typically span only 10–15 peak years; sports business, medical, and coaching careers span 40+ years!',
      'Credible coaching and personal training require verified anatomy/first-aid/biomechanics training—never fake Instagram advice.',
      'Bilingual communication, digital video editing, and statistical literacy multiply job offers across sports media.',
      'Nigeria’s universities offer B.Sc./B.Ed. Human Kinetics & Health Education alongside NIS Lagos coaching diplomas.',
    ],
    advantages: [
      'Transforms genuine love of sport into stable lifelong income across dozens of STEM, business, and media fields.',
      'Expanding Nigerian preventive fitness studios create self-employed entrepreneurship right at community level.',
      'Dual-career planning shields young athletes from poverty or fraud if sudden knee injuries cut playing short.',
    ],
    disadvantages: [
      'Dropping out of school at 15 chasing unverified street “football agents” exposes teens to trafficking scams.',
      'Practising sports therapy or nutrition without proper licensing invites severe client injury lawsuits.',
      'Volatile freelance early stages demand disciplined saving and continuous certification updates.',
    ],
    table: {
      title: 'Mapping School Subject Strengths to Thriving Sports Careers',
      headers: ['Favourite School Subjects', 'Sports Career Match', 'Training / Credential Path', 'Core Daily Impact'],
      rows: [
        ['Biology, Chemistry, PE', 'Sports Physiotherapist / Nutritionist', 'B.PT / B.Sc. Human Kinetics / Nutrition', 'Rehabilitate injuries & tailor athlete fuelling'],
        ['Physics, Maths, Computer', 'Biomechanist / GPS Match Data Analyst', 'Sports Science / Data Analytics degree', 'Refine jump angles, sprint data & tactical heatmaps'],
        ['Commerce, Accounting, Govt', 'Sports Marketer / Agent / Club Manager', 'Business/Law degree + Federation license', 'Manage sponsorships, stadiums & fair contracts'],
        ['English, Literature, ICT', 'Sports Broadcaster / Match Journalist', 'Mass Comm / Journalism + Match IQ', 'Live commentary, tactical features & podcasts'],
        ['Physical Ed + Leadership', 'Certified Coach / FIFA-FIBA Referee', 'NIS Diploma + CAF/World Athletics badges', 'Develop youth squads or officiate global finals'],
      ],
    },
    diagram: {
      title: 'The Multi-Spoke Sports & Fitness Career Wheel',
      ascii:
        '       [Physiotherapy & Medicine]          [Coaching & NIS Fitness]\n' +
        '                      \\                        /\n' +
        '  [Journalism & Media] ──▶  SPORTS & FITNESS  ◀── [Sports Law & Agents]\n' +
        '                      /       ECOSYSTEM!       \\\n' +
        '         [Data & Tech Analytics]        [Facility Ops & Officiating]',
      description: 'Ecosystem map illustrating six thriving off-field professional pillars supporting every matchday athlete.',
    },
    workedExamples: [
      {
        problem: 'A talented SS3 basketball guard suffers a second serious knee ligament tear that ends her hopes of playing professionally abroad, yet she excels in Biology and loves sport deeply. Recommend two rewarding sports careers and first academic steps.',
        steps: [
          'Her lived injury recovery experience plus strong Biology fit clinical and performance support roles seamlessly.',
          'Path 1: **Sports Physiotherapist** (study University B.PT Physiotherapy → specialize in orthopaedic athletic rehab).',
          'Path 2: **Exercise Physiologist / Certified Coach** (B.Sc. Human Kinetics / NIS Basketball Coaching diploma).',
        ],
        answer: 'Pursue **Sports Physiotherapy** or **Exercise Science / Certified Coaching** via JAMB Biology/Chemistry entry—keeping her lifelong passion alive cleanly.',
      },
      {
        problem: 'An unverified “talent scout” demands ₦250,000 upfront cash telling a talented 16-year-old boy to quit WAEC exams immediately for a guaranteed European contract. Spot the danger and advise safely.',
        steps: [
          'Legitimate clubs and licensed agents NEVER demand huge upfront cash fees from poor schoolboys or tell minors to abandon secondary exams!',
          'FIFA/NFF protect minors strictly against unlicensed trafficking.',
          'Safe path: Complete WAEC/NECO exams faithfully while showcasing inside accredited school/state academies.',
        ],
        answer: 'Classic fake-agent scam! Refuse upfront payments, never drop out of school, and insist all trials occur openly through verified parents and licensed club channels.',
      },
    ],
    keyPoints: [
      'Sports careers extend far beyond active playing into Physiotherapy, Coaching, Media, Management, Law, and Analytics.',
      'Dual-career commitment—excelling in academics alongside sports—protects long-term financial security past retirement or injury.',
      'Nigeria’s NIS (Lagos) and University Human Kinetics/Physiotherapy programmes supply accredited professional pathways.',
      'Beware fake sports scouts charging upfront cash or urging minors to quit secondary school.',
      'Rising demand for qualified gym trainers and wellness educators rewards entrepreneurship directly.',
    ],
    topicSummary: 'Combining sports passion with academic expertise in science, business, media, or law unlocks resilient lifelong careers across coaching, physiotherapy, officiating, facility management, and sports journalism.',
    practiceQuestions: [
      { question: 'Name five thriving sports careers that do NOT involve playing professionally on the field.', answer: 'Sports Physiotherapist, Athletic Coach, Sports Broadcaster/Journalist, Sports Lawyer/Agent, and Facility/Event Manager (or Nutritionist/Match Analyst).', explanation: 'Off-field roles span healthcare, media, tech, and commerce.' },
      { question: 'What does NIS stand for in Nigerian sports, and what role does it play?', answer: 'National Institute for Sports (Lagos); trains and certifies professional coaches, fitness instructors, and sports administrators.', explanation: 'Sets national coaching standards alongside universities.' },
      { question: 'Why should teenage school athletes maintain strong WAEC/NECO grades alongside football or track?', answer: 'Because even top pro playing careers end in mid-30s (or earlier from injury), while education unlocks 40-year post-playing careers and guards against scams.', explanation: 'Dual-career mindset creates true security.' },
      { question: 'Which secondary school subjects best prepare someone aiming to become a Sports Physiotherapist?', answer: 'Biology, Chemistry, Physics, English, and Physical/Health Education.', explanation: 'Standard health-science university entry requirements.' },
      { question: 'Spot two unmistakable warning signs of a fraudulent fake “football agent.”', answer: 'Demanding large upfront cash payments from minors/parents and urging students to abandon school exams immediately.', explanation: 'Legitimate FIFA-licensed agents earn commissions AFTER legal pro contracts, never scamming schoolboys upfront.' },
      { question: 'How does growing public health awareness create jobs for certified fitness trainers?', answer: 'Rising urban sedentary habits drive adults toward structured commercial gyms, aerobics studios, and corporate wellness coaching to fight obesity and hypertension.', explanation: 'Preventive wellness is a booming entrepreneurship field.' },
    ],
  },
];
