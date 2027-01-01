import type { ExtraSubjectTopic } from '../../types';

export const PHYS_ED_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-phys-ed-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'First Term',
    order: 1,
    title: 'Anatomy of Movement & Training',
    summary: 'Three Anatomical Planes & Axes of Motion, Major Joint Biomechanics (Hinge, Ball-and-Socket, Pivot), Lever Classes I/II/III in Human Athletics, and Scientific Movement Analysis of Running, Throwing & Jumping.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Watch a Nigerian sprinter blast smoothly off starting blocks or a goalkeeper dive cleanly top-corner—every athletic miracle obeys **Human Biomechanics & Leverage**! Understanding how muscles pull bones cleanly across **1st, 2nd, and 3rd Class Levers** inside **Sagittal, Frontal, and Transverse Planes** turns clumsy effort into explosive speed, higher jumps, and injury-free precision.',
    definitions: [
      { term: 'Kinesiology / Biomechanics', meaning: 'Scientific study of human body motion applying mechanical laws (levers, forces, centre of gravity, balance) to optimize athletic technique and slash injury.' },
      { term: 'Three Anatomical Planes', meaning: 'Imaginary 3D slicing planes guiding joint terms: **Sagittal** (splits Left/Right -> forward/back running/squats!), **Frontal/Coronal** (Front/Back -> side star-jumps!), and **Transverse** (Top/Bottom -> spinning twists & discus turns!).' },
      { term: 'Human Levers (Fulcrum, Load, Effort)', meaning: 'Joint = **Fulcrum (F)**, Bone + Gravity/Ball = **Load (L)**, Contracting Muscle Insertion = **Effort (E)**! Remember **"1-2-3 = F-L-E"** (middle element dictates Lever Class!).' },
      { term: 'Agonist vs Antagonist Muscles', meaning: 'Opposing paired teams crossing joints cleanly: **Agonist** (prime mover contracting shorter, e.g., Biceps curling forearm UP) while **Antagonist** relaxes smoothly (Triceps!).' },
      { term: 'Centre of Gravity & Base of Support', meaning: 'Balance point where body mass concentrates equally—wrestlers drop hips LOW and widen stances WIDE to become virtually impossible to topple!' },
    ],
    formulas: [
      { label: 'Universal 1-2-3 Lever Class Mnemonic ("F-L-E in the Middle!")', expression: 'Class 1: F in Middle (Head Nod!)  |  Class 2: L in Middle (Calf Tip-Toe Raise!)  |  Class 3: E in Middle (Bicep Curl / Football Kick!)', notes: 'Almost ALL rapid limb levers in sports (bicep curls, bat swings, sprints) are **3rd Class Speed Levers**!' },
      { label: 'Mechanical Advantage vs Speed Trade-Off', expression: 'Class 2 (Long Effort Arm: Calf Raise) = High Force Advantage!   |   Class 3 (Short Effort Arm: Elbow/Knee) = Blazing High Speed & Range!', notes: 'Muscles pull tiny 2–3 cm yet whip fingertips or cleats rapidly metres per second!' },
    ],
    sections: [
      {
        heading: 'Planes of Motion, Joint Mechanics & Muscle Pair Teamwork',
        paragraphs: [
          'Every track coach speaks cleanly across three geometric **Anatomical Planes**: forward **Flexion/Extension** (bending elbows, pumping thighs up in sprints) sweeps through the **Sagittal Plane**; lateral **Abduction/Adduction** (spreading arms wide sideways in jumping jacks) moves inside the **Frontal Plane**; and rotating torso swings (javelin follow-through, tennis forehand twist) spin inside the **Transverse Plane**!',
          'Watch **Antagonistic Pairs** protect joints smoothly: while your anterior **Quadriceps** fire explosively to extend your knee kicking a football (**Agonist**), posterior **Hamstrings** relax smoothly (**Antagonist**) and brake gently at swing end so tendons never snap! Notice **Ball-and-Socket** shoulders/hips grant sweeping 360° throws, whereas **Hinge** elbows/knees lock sturdy linear power.',
        ],
      },
      {
        heading: 'Mastering Class 1, 2 & 3 Anatomical Levers in Athletics',
        paragraphs: [
          'Use the rock-solid **"F-L-E 1-2-3"** shortcut! **1st Class Lever (Fulcrum in Middle)**: nodding your skull cleanly upward atop your Atlas neck vertebra—posterior neck **Effort** pulls down behind the neck **Fulcrum** lifting chin/face **Load**! **2nd Class Lever (Load in Middle)**: rising smoothly onto tip-toes for a basketball rebound—ball-of-foot floor contact is **Fulcrum** ahead, entire body weight drops downward through the middle ankle **Load**, and mighty Achilles **Effort** pulls upward behind—giving huge mechanical lifting force!',
          '**3rd Class Lever (Effort in Middle)**: the absolute superstar of athletic speed! Whether curling a dumbbell or striking a hockey ball, your elbow/shoulder acts as **Fulcrum**, your muscle attaches right close beside the joint (**Effort in Middle!**), and your distal hand/bat carries the **Load**—trading extra muscular work for blinding swing speed and wide arc sweep!',
        ],
      },
    ],
    typesList: [
      { name: 'Class 1 Balance Lever (F Middle)', description: 'Triceps extension / head-neck balancing atop C1 vertebra.', example: 'Looking upward to catch a high football header.' },
      { name: 'Class 2 Force Advantage Lever (L Middle)', description: 'Ankle plantarflexion lifting full body weight onto toes cleanly.', example: 'Explosive calf push-off starting a sprint or high jump.' },
      { name: 'Class 3 Speed Multiplier Lever (E Middle)', description: 'Most limb swings—Bicep curl, Quadriceps knee kick, Javelin arm whip.', example: 'Hammering a volleyball spike across the net!' },
    ],
    characteristics: [
      'Muscles can ONLY PULL when contracting—never push—hence opposing Antagonistic pairs work across every hinge.',
      'Lowering the body’s Centre of Gravity and widening feet boosts static stability dramatically.',
      'Third-class levers sacrifice force advantage deliberately to deliver blazing end-speed (kicks, punches, throws).',
      'Core stabilizer muscles (**Isometric Fixators**) lock spine/pelvis steadily so limbs whip powerfully against solid anchors.',
    ],
    advantages: [
      'Applying biomechanics turns wasted choppy motion into smooth fluid stride length and speed.',
      'Balancing Agonist + Antagonist strength (e.g., training Hamstrings alongside Quadriceps) cuts sudden muscle-pull tears sharply.',
      'Lowering stance & widening foot base protects boxers, wrestlers, and defenders against tackles.',
    ],
    disadvantages: [
      'Over-developing flashy chest/quad muscles while ignoring back/hamstrings triggers severe joint imbalances and snapped muscles.',
      'Short-effort 3rd-class levers place fierce tensile strain onto tiny tendons (tennis elbow / jumper’s knee!) if overloaded cold.',
      'High narrow stances keep Centre of Gravity vulnerable—making dizzy defenders stumble easily.',
    ],
    table: {
      title: 'Human Anatomical Levers & Movement Planes Summary',
      headers: ['Lever / Plane', 'Middle Component / Motion Split', 'Sporting Example', 'Mechanical Edge'],
      rows: [
        ['1st Class Lever', 'FULCRUM (Joint) in middle', 'Neck nod watching flyball; Triceps press-down', 'Balanced direction / precision'],
        ['2nd Class Lever', 'LOAD (Body Weight) in middle', 'Ankle tip-toe calf raise / block push-off', 'Superior Force Advantage!'],
        ['3rd Class Lever', 'EFFORT (Muscle Pull) in middle', 'Bicep curl, football kick, cricket bat swing', 'Maximum Speed & Distance Range!'],
        ['Sagittal Plane', 'Splits Left / Right -> Forward/Back', '100m sprint stride, sit-up, squat', 'Straight linear propulsion'],
        ['Frontal / Transverse', 'Front/Back split vs Top/Bottom spin', 'Star-jump abduction (Frontal) / Discus spin (Transverse)', 'Lateral guard & rotational torque'],
      ],
    },
    diagram: {
      title: '1-2-3 Lever Memory Triangle (F - L - E in the Middle)',
      ascii:
        '   CLASS 1:  Effort ──── [ FULCRUM ] ──── Load      (Neck Nod / Seesaw)\n' +
        '   CLASS 2:  Fulcrum ─── [  LOAD   ] ──── Effort    (Calf Tip-Toe Raise -> High Force!)\n' +
        '   CLASS 3:  Fulcrum ─── [ EFFORT  ] ──── Load      (Bicep Curl / Kick -> High Speed!)',
      description: 'Identify ONLY what sits between the other two points to classify ANY sporting lever accurately!',
    },
    workedExamples: [
      {
        problem: 'Identify the exact Lever Class, Fulcrum, Effort, and Load when a basketballer rises high onto her toes for a jump-ball tip-off.',
        steps: [
          '1. Ground contact at the **ball of the foot / toes** acts as the fixed pivot -> **Fulcrum (Front)**.',
          '2. Entire downward body weight drops down through the **ankle arch** -> **Load (Middle!)**.',
          '3. Gastrocnemius calf muscle pulls upward via the **Achilles heel tendon** -> **Effort (Back)**.',
        ],
        answer: '**2nd Class Lever** (Load sits strictly between front Toe Fulcrum and rear Achilles Effort), supplying strong upward lifting power!',
      },
      {
        problem: 'Why do wrestling coaches scream **"Bend your knees, drop hips low, and step feet shoulder-wide!"** right before contact?',
        steps: [
          '1. Bending knees drops the wrestler’s **Centre of Gravity** much closer to the mat.',
          '2. Stepping feet wider expands the horizontal **Base of Support**—requiring vastly greater sideways force to tilt their Centre of Gravity outside that base!',
        ],
        answer: 'Lowered Centre of Gravity + Wider Base of Support maximize static stability against opponent takedowns.',
      },
    ],
    keyPoints: [
      'Human movements occur across three Anatomical Planes: Sagittal (forward/back), Frontal (sideways), and Transverse (twisting rotation).',
      'Muscles pull in paired teamwork: Agonists shorten while opposite Antagonists lengthen smoothly across joints.',
      'Use "F-L-E 1-2-3" cleanly: Class 1 = Fulcrum middle, Class 2 = Load middle (Force edge), Class 3 = Effort middle (Speed/Range edge!).',
      'Nearly all dynamic throwing and kicking limb levers work as Class 3 Speed Multipliers.',
      'Lower Centre of Gravity + wider stance maximizes athletic balance and defensive collision stability.',
    ],
    topicSummary:
      'Understanding anatomical planes, antagonistic muscle pairs, biomechanical balance, and Classes 1–3 skeletal levers transforms raw athletic motion into efficient, injury-resilient skill.',
    practiceQuestions: [
      { question: 'Name the three Anatomical Planes of motion and give one exercise performed cleanly inside each.', answer: 'Sagittal (100 m sprint / bicep curl), Frontal (lateral jumping jacks), and Transverse (discus wind-up / torso twist).', explanation: '3D directional coordinate planes.' },
      { question: 'Explain the working relationship between an Agonist and an Antagonist muscle during an elbow bicep curl.', answer: 'Biceps contracts shorter as the Agonist lifting the forearm upward while posterior Triceps relaxes smoothly as the Antagonist permitting motion.', explanation: 'Roles swap lowering smoothly.' },
      { question: 'State the "F-L-E 1-2-3" rule and classify a calf tip-toe raise vs a forearm bicep curl.', answer: 'Middle element defines class (1=Fulcrum, 2=Load, 3=Effort); Calf raise = 2nd Class (Load middle); Bicep curl = 3rd Class (Effort middle).', explanation: 'Instant lever test.' },
      { question: 'Why are 3rd Class Levers so widespread in human throwing, kicking, and racket arms despite low mechanical force advantage?', answer: 'Placing muscle attachment near the joint amplifies small slow contractions into blistering fast hand/foot swing velocities and sweeping distances.', explanation: 'Speed beats pure slow leverage.' },
      { question: 'State two biomechanical adjustments enhancing balance stability for a goalkeeper bracing before a penalty kick.', answer: 'Bend knees lowering Centre of Gravity closer to turf and widen stance expanding the Base of Support.', explanation: 'Fast spring readiness too!' },
      { question: 'Compare Ball-and-Socket joints (shoulder/hip) with Hinge joints (elbow/knee) in movement range.', answer: 'Ball-and-Socket joints permit sweeping multi-directional 360° flexion, abduction & rotation; Hinge joints specialize strictly in sturdy one-plane bending/straightening.', explanation: 'Mobility vs directional stability.' },
    ],
  },
  {
    id: 'sss-phys-ed-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'First Term',
    order: 2,
    title: 'Foundations & Philosophy of PE',
    summary: 'Historical Roots (Spartan Military Drill, Athenian Holistic Kalokagathia, Nigerian Traditional Wrestling/Dambe/Langa to Modern School/University PE), Four Core Domains of PE Objectives, and Olympism Values.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Step far back past plastic whistles and sports uniforms: from joyful traditional **Mgba/Kokowa village wrestling** and festive **Langa** hopping games across ancient Nigerian communities, to Greek Olympic ideals uniting **"A Sound Mind in a Sound Body"**, **Physical Education** is NEVER mere mindless breaktime running! Modern PE educates the **WHOLE student** physically, intellectually, emotionally, and socially.',
    definitions: [
      { term: 'Physical Education (PE)', meaning: 'Planned educational process developing physical skill, fitness, sharp tactical intellect, moral sportsmanship, and social teamwork using purposeful bodily movement activities!' },
      { term: 'Athenian Ideal (Kalokagathia)', meaning: 'Classical Greek educational philosophy uniting bodily grace/gymnastics harmoniously with music, logic, and moral wisdom—producing balanced citizen-scholars!' },
      { term: 'Spartan Model vs Modern PE', meaning: 'Ancient Sparta trained harsh rigid military endurance exclusively for warfare; Modern democratic PE serves boys, girls, and differently abled students equally for lifelong wellness & joy.' },
      { term: 'Four Objectives of PE', meaning: 'Bloom/Bucher holistic pillars: **1. Organic / Physical Development**, **2. Neuromuscular Motor Skill**, **3. Cognitive Tactical Knowledge**, and **4. Affective / Social Sportsmanship**!' },
      { term: 'Olympism Spirit', meaning: 'Modern Olympic values launched by Pierre de Coubertin in 1894 honoring **Excellence, Friendship, Respect**, and fair peaceful international brotherhood.' },
    ],
    formulas: [
      { label: 'Core Difference: Physical Training vs Physical Education', expression: 'Physical Training = Repetitive Muscle Sweat Alone   vs   Physical Education = Muscle + Strategy + Character + Rules + Lifelong Wellness!', notes: 'Educating *THROUGH* the physical rather than merely sculpting muscles!' },
      { label: 'Four Aims of Modern School PE', expression: 'Organic Fitness (Stamina)  +  Motor Skill (Agility)  +  Cognitive (Rules/Health)  +  Social-Emotional (Team Fair Play!)', notes: 'Notice all 4 dimensions carry equal exam weight!' },
    ],
    sections: [
      {
        heading: 'From Nigerian Heritage & Greek Philosophy to Modern Schools',
        paragraphs: [
          'Long before brick schoolyards opened across West Africa, Nigeria possessed vibrant physical culture! Youth built breathtaking agility, balance, courage, and community unity through **Igbo Mgba / Hausa Kokowa traditional wrestling**, acrobatic **Langa** single-leg hopping duels, **Dambe boxing**, canoe paddling races along riverine creeks, and rhythmic cultural dances (**Atilogwu, Bata, Swange**)! Meanwhile overseas, **Athens** celebrated beauty-and-mind harmony while **Germany & Sweden** introduced structured school gymnastics apparatus (**Johann GutsMuths & Per Henrik Ling**).',
          'Modern Physical Education weaves those proud roots into Nigeria’s formal curriculum—championed nationally by pioneers such as **Harding Ekperigin** ("Father of Physical Education in Nigeria") and **Prof. M. O. Ajisafe**—transforming chaotic playground scuffles into inclusive, science-guided athletic development!',
        ],
      },
      {
        heading: 'Beyond Sweat: Cognitive, Social & Olympic Character Building',
        paragraphs: [
          'Why do serious medical and engineering scholars still study PE? Watch a netball match unfold: legs sprint (**Organic Development**), hands whip accurate chest passes (**Neuromuscular Skill**), brains read spatial gaps and clock rules in milliseconds (**Cognitive Strategy**), while tempers obey referees gracefully and congratulate rivals in defeat (**Social-Emotional Character**)!',
          'Equally vital is **Equity & Inclusion**: modern PE philosophy rejects sidelining girls or students with physical differences—adapting drills smartly so EVERY citizen discovers lifelong joy in movement.',
        ],
      },
    ],
    typesList: [
      { name: 'Four Educational PE Domains', description: 'Physical/Organic, Neuromuscular/Motor, Cognitive/Interpretive, and Social/Affective.', example: 'Learning basketball bounce-pass mechanics + off-ball spacing + graceful foul admission.' },
      { name: 'Nigerian Indigenous Physical Culture', description: 'Traditional wrestling (Kokowa/Mgba), Langa hopping, Dambe, canoe regattas, acrobatic masquerade dances.', example: 'Preserving agility & heritage unity at school cultural days.' },
      { name: 'Olympic & National Sports Pioneers', description: 'Baron Pierre de Coubertin (Modern 1896 Olympics) & Nigerian PE fathers (Harding Ekperigin, Jerry Enyeazu).', example: 'Honouring fair play through Olympic oath and anti-doping.' },
    ],
    characteristics: [
      'Physical Education focuses strictly on holistic learning—NOT winning trophies at all unethical costs!',
      'Builds transferable life habits: punctuality, resilience after losses, leadership, and peaceful conflict calm.',
      'Combines scientific kinesiology with accessible mass recreational enjoyment.',
      'Embraces diverse cultural movement forms alongside modern Olympic track and ball sports.',
    ],
    advantages: [
      'Cultivates active citizens resisting sedentary adult obesity, depression, and heart disease.',
      'Turns school inter-house athletics into constructive outlets dissolving ethnic or social cliques.',
      'Trains disciplined ethical athletes ready for clean national & international podium glory.',
    ],
    disadvantages: [
      'Treating school PE periods lightly as "free unstructured football scuffles" cheats non-athletes out of systematic skill instruction!',
      'Win-at-all-costs adult pressure corrupts youth joy into age-cheating, fights, and banned steroid abuse.',
      'Underfunding school tracks, mats, and qualified coaches leaves bright young talents hidden unseen.',
    ],
    table: {
      title: 'Evolution & Objectives of Physical Education Philosophy',
      headers: ['Era / Objective Pillar', 'Core Focus / Champion', 'Lasting Contribution Today'],
      rows: [
        ['Ancient Greece (Athens)', 'Harmonious Body + Intellect (Kalokagathia)', 'Ideal of balanced scholar-athletes & ancient Olympics'],
        ['Pre-Colonial Nigeria', 'Wrestling (Kokowa/Mgba), Langa, Dance, Boat Regattas', 'Community unity, raw agility & indigenous heritage pride'],
        ['European Gymnastics Roots', 'GutsMuths (Germany apparatus) & Ling (Sweden therapeutic)', 'Systematic school safety mats & progressive warm-ups'],
        ['Nigerian Modern PE Pioneers', 'Harding Ekperigin, Prof. M.O. Ajisafe', 'Structured formal curriculum & teacher colleges across Nigeria'],
        ['Four PE Objectives', 'Physical + Motor + Cognitive + Affective/Social', 'Educating the WHOLE mind, character & body simultaneously'],
      ],
    },
    diagram: {
      title: 'Four-Pillar Holistic Goal of Modern PE',
      ascii:
        '                 [ PHYSICAL EDUCATION ]\n' +
        '        ┌───────────┬────────────┬────────────┐\n' +
        '        ▼           ▼            ▼            ▼\n' +
        '    [ORGANIC]    [MOTOR]    [COGNITIVE]  [SOCIAL/AFFECTIVE]\n' +
        '    Heart/Lungs  Agility    Tactics/Rules  Fair Play & Grit',
      description: 'Sports fields double as outdoor classrooms shaping muscles, sharp minds, and noble character.',
    },
    workedExamples: [
      {
        problem: 'A principal cancels PE lessons for SS2 science classes saying: *"Students already sweep compounds every morning—that’s enough exercise; PE just wastes time!"* Refute this using the **Four Objectives of PE**.',
        steps: [
          '1. Sweeping chores offer mild physical effort ONLY—missing systematic **Cardiovascular/Flexibility progressive loading (Organic)**, precision **Sports Motor Skills**, **Cognitive tactical & biomechanical literacy**, and **Team Sportsmanship / Fair Play**!',
          '2. Scientific PE also sharpens classroom alertness, stress release, and lifelong wellness habits boosting academic focus!',
        ],
        answer: 'Random chores lack structured organic intensity, motor skill progression, tactical/health knowledge, and cooperative character formation delivered by real PE.',
      },
      {
        problem: 'Name TWO indigenous traditional Nigerian physical sports and state one core fitness component each builds remarkably.',
        steps: [
          '1. **Kokowa / Mgba (Traditional Wrestling)**: Builds massive core muscular strength, explosive balance stability, and leverage speed.',
          '2. **Langa (Single-Leg Hopping Combat) / Atilogwu Dance**: Builds extraordinary single-leg hopping power, dynamic agility, coordination, and cardiorespiratory stamina!',
        ],
        answer: 'Kokowa/Mgba develops core strength & wrestling balance; Langa/Atilogwu builds dynamic leg power, rhythm, and agility.',
      },
    ],
    keyPoints: [
      'Physical Education educates BOTH body AND mind/character through purposeful guided movement—far richer than mechanical physical drill alone.',
      'Historical roots blend vibrant indigenous Nigerian traditional sports (Kokowa/Mgba, Langa, Regattas), Greek Olympic philosophy, and structured school gymnastics.',
      'Who pioneered formal modern PE in Nigeria? Remember **Harding Ekperigin** ("Father of Nigerian PE") and early teacher-training scholars!',
      'Four pillars govern all PE curricula: Organic Fitness, Neuromuscular Motor Skill, Cognitive Tactical Understanding, and Affective Social Character.',
      'True Olympism prizes Excellence, Friendship, and Respect over dirty cheating or reckless win-at-all-costs aggression.',
    ],
    topicSummary:
      'Rooted in indigenous Nigerian heritage and classical holistic philosophy, modern Physical Education harnesses four interlocking domains to cultivate healthy, intelligent, fair-minded citizens.',
    practiceQuestions: [
      { question: 'Differentiate clearly between "Physical Training" and holistic "Physical Education".', answer: 'Physical Training drills muscular fitness mechanically (often for military/work stamina), whereas Physical Education develops physical fitness alongside motor skills, tactical intellect, health literacy, and ethical social character.', explanation: 'Education through the physical.' },
      { question: 'List the four classical Objectives/Domains of Physical Education.', answer: 'Organic (Physical) Development, Neuromuscular (Motor) Skill, Cognitive (Interpretive) Knowledge, and Social/Affective Character.', explanation: 'Whole-child framework.' },
      { question: 'Contrast ancient Athenian sports philosophy with ancient Spartan training aims.', answer: 'Athenians sought harmonious balance between physical grace, music, and philosophy; Spartans prioritized ruthless military survival endurance almost exclusively.', explanation: 'Holistic education vs military drill.' },
      { question: 'Who is famously honoured as the pioneer "Father of Physical Education in Nigeria", and name two indigenous Nigerian movement traditions?', answer: 'Harding Ekperigin; indigenous traditions include Kokowa/Mgba traditional wrestling and Langa hopping / Dambe / Atilogwu dance.', explanation: 'National PE heritage.' },
      { question: 'State the three core values anchoring modern Olympism.', answer: 'Excellence, Friendship, and Respect.', explanation: 'Pierre de Coubertin Olympic ideal.' },
      { question: 'Give two social-emotional values learned legitimately on school playing pitches.', answer: 'Respecting referee rulings graciously under defeat, and sacrificing personal glory cleanly to assist a better-positioned teammate.', explanation: 'Affective character building.' },
    ],
  },
  {
    id: 'sss-phys-ed-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'First Term',
    order: 3,
    title: 'Skeletal & Muscular Systems',
    summary: 'Axial vs Appendicular Skeleton (206 Bones) & Bone Functions; Joint Classifications (Fibrous Fixed, Cartilaginous Slightly Movable, Six Synovial Freely Movable Types); Slow-Twitch (Type I) vs Fast-Twitch (Type II) Muscle Fibres & Contraction Types.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Think bones are dry chalky dead sticks? Alive inside your living skeleton, red **Bone Marrow** manufactures millions of fresh blood cells every second while sturdy **Calcium Pillars** anchor explosive **Fast-Twitch Muscle Fibres**! Discover why marathoners boast tireless red **Type I Fibres**, why sprinters erupt with bulky white **Type II Fibres**, and how **Six Synovial Joint Geometries** give human bodies astonishing agility.',
    definitions: [
      { term: 'Axial vs Appendicular Skeleton', meaning: 'Axial (80 central core shield bones: Skull, Vertebral Column, Ribcage + Sternum) vs Appendicular (126 limb & girdle bones: Shoulders/Clavicle/Scapula, Arms, Pelvis, Legs!).' },
      { term: 'Synovial Joint', meaning: 'Freely movable athletic joint enclosed in a tough capsule lubricated smoothly by oily **Synovial Fluid** and cushioned with slick glassy **Hyaline Cartilage**—divided into 6 types (Ball-and-Socket, Hinge, Pivot, Saddle, Condyloid, Gliding!).' },
      { term: 'Ligaments vs Tendons', meaning: 'Crucial PE distinction: **Ligaments** strap **Bone-to-Bone** stabilizing joints cleanly (sprain = torn ligament!); **Tendons** anchor **Muscle-to-Bone** transmitting pull cleanly (strain = pulled muscle/tendon!).' },
      { term: 'Type I (Slow-Twitch) vs Type II (Fast-Twitch) Fibres', meaning: 'Type I (Red, rich mitochondria/oxygen) contracts steadily for hours without tiring -> 10,000 m Marathoners! Type II (White/Pink) fires rapid explosive power fatigue-fast -> 100 m Sprinters & Shot-Putters!' },
      { term: 'Isotonic vs Isometric Muscle Contraction', meaning: 'Isotonic = muscle changes length moving a limb (**Concentric** shortening UP / **Eccentric** controlled lowering DOWN!); Isometric = muscle fires hard at ZERO length change (holding steady Wall-Sit or Scrum push!).' },
    ],
    formulas: [
      { label: 'Can’t-Mix Connective Tissue Rule ("L = B-B, T = M-B!")', expression: 'LIGAMENT joins BONE ◀──▶ BONE (Sprain Injury!)   |   TENDON joins MUSCLE ◀──▶ BONE (Strain Injury!)', notes: 'Think **T**endon connects Tough **M**uscle; **L**igament Locks Bone!' },
      { label: 'Muscle Contraction Types Quick Contrast', expression: 'ISOTONIC (Joint Moves!): Concentric Shortens  +  Eccentric Lengthens Braking  |  ISOMETRIC (Zero Joint Angle Move!)', notes: 'Lowering a heavy barbell slowly (**Eccentric**) causes the greatest next-day soreness if untrained!' },
    ],
    sections: [
      {
        heading: 'Skeleton Architecture, Six Bone Functions & Synovial Joints',
        paragraphs: [
          'Your **206 bones** perform six remarkable jobs simultaneously: **Rigid Support**, **Vital Organ Protection** (cranium cradles brain, ribcage shields heart/lungs!), **Movement Levers**, **Mineral Storage** (Calcium & Phosphorus bank!), **Blood Cell Production** (**Haemopoiesis** inside spongy red marrow of sternum/hips/femur!), and **Weight Bearing**. Divide bones cleanly by shape too: **Long Bones** (Femur, Humerus -> giant stride levers!), **Short Bones** (Carpals/Tarsals -> compact wrist/ankle shock absorbers!), **Flat Bones** (Sternum, Scapula, Skull -> shields!), and **Irregular Bones** (Vertebrae!).',
          'Where bones meet, **Joints** dictate range: **Fixed Fibrous Sutures** lock skull plates rigid; **Slightly Movable Cartilaginous Pads** cushion spine vertebrae during heavy landings; while **Freely Movable Synovial Joints** power sports via **Hinge** (elbow/knee), **Ball-and-Socket** (shoulder/hip), **Pivot** (neck C1–C2 shake "No"!), **Saddle** (thumb precision grip!), **Condyloid** (wrist oval flex), and **Gliding** (flat tarsal arches)!',
        ],
      },
      {
        heading: 'Fibre Genetics (Type I vs Type II) & Concentric/Eccentric Action',
        paragraphs: [
          'Why can one schoolmate run smoothly for 45 continuous minutes while another dominates 10-second sprints yet gasps after one lap? Muscle biopsy science spots **Slow-Twitch (Type I)** vs **Fast-Twitch (Type II)** distributions! Type I packs rich dark-red Myoglobin and dense mitochondria burning oxygen steadily cleanly (**Aerobic Endurance**); Type II packs rapid glycogen-burning engines generating massive instant force yet flooding lactic acid quickly (**Anaerobic Power**). Targeted training improves capillary richness and fibre efficiency markedly!',
          'Watch muscular precision during a smooth **Squat**: lowering slowly downward under gravity uses **Eccentric Isotonic** braking by Quadriceps; pausing motionless low at 90° uses **Isometric** hold; blasting powerfully back upright uses **Concentric Isotonic** shortening!',
        ],
      },
    ],
    typesList: [
      { name: 'Axial & Appendicular Skeleton', description: 'Central core Skull/Spine/Ribcage (80) vs mobile Limbs/Shoulder/Pelvic Girdles (126).', example: 'Clavicle collarbone straddling sternum to shoulder blade.' },
      { name: 'Six Synovial Joint Geometries', description: 'Ball-and-Socket, Hinge, Pivot, Saddle, Condyloid, Gliding lubricated cleanly with synovial fluid.', example: 'Thumb Saddle joint letting basketballers palm & spin balls!' },
      { name: 'Muscle Fibre & Contraction Modes', description: 'Type I Endurance vs Type II Power; Concentric, Eccentric, Isometric contractions.', example: 'Plank core training = classic Isometric contraction!' },
    ],
    characteristics: [
      'Synovial joints require light dynamic Warm-Ups to pump thinning fluid cleanly across joint cartilage BEFORE intense sprints.',
      'Red Bone Marrow inside flat ribs/pelvis and long femur ends supplies continuous new red & white blood cells.',
      'Eccentric muscle contractions lower weights smoothly against gravity while lengthening muscles cleanly under tension.',
      'Tendons carry scanty direct blood supply—explaining why Achilles tendon strains heal slowly unless warmed & stretched gently.',
    ],
    advantages: [
      'Weight-bearing exercise (jogging, jumping, squats) stimulates bone osteoblasts to pack denser stronger Calcium preventing adult Osteoporosis!',
      'Strong joint-surrounding ligaments & balanced muscles guard knees against devastating ACL sports tears.',
      'Recognizing Type I vs Type II profiles helps coaches match athletes sensibly between sprints vs distance tracks.',
    ],
    disadvantages: [
      'Sudden jerky sharp twists past normal joint stops stretch/snap **Ligaments** (**Sprains**) taking painful weeks to heal.',
      'Skipping calcium/Vitamin D plus excessive marathon over-training triggers painful hairline shin **Stress Fractures**.',
      'Extreme heavy eccentric drops without gradual conditioning cause intense **DOMS** (Delayed Onset Muscle Soreness) 24–48 hrs later.',
    ],
    table: {
      title: 'Synovial Joints & Muscle Fibre Classification Matrix',
      headers: ['Structure / Type', 'Movement / Metabolic Trait', 'Classic Sporting / Anatomical Example'],
      rows: [
        ['Ball-and-Socket Joint', '360° Flex, Extend, Abduct, Adduct, Circumduct', 'Hip & Shoulder (Cricket bowling / Javelin throw)'],
        ['Hinge Joint', '1-Plane Flexion & Extension only (sturdy!)', 'Knee & Elbow (Football kick / Push-up)'],
        ['Pivot & Saddle Joints', 'Axial twist rotation / Opposable 2-axis grip', 'Atlas-Axis neck "No" turn / Thumb base grip!'],
        ['Type I (Slow-Twitch Red)', 'Rich O₂/Mitochondria; slow contraction, fatigue-proof!', '5,000m / 10,000m track & cross-country runners'],
        ['Type II (Fast-Twitch White)', 'Low O₂, massive explosive force, fatigues rapidly!', '100m sprinters, high jumpers, shot-putters'],
        ['Isometric Contraction', 'High tension with ZERO joint movement', 'Wall-sit, rugby scrum lock, gymnast iron cross'],
      ],
    },
    diagram: {
      title: 'Anatomy Inside a Freely Movable Synovial Knee Joint',
      ascii:
        '      [ FEMUR BONE ]  ◀─ Ligament Straps Bone-to-Bone!\n' +
        '      (Glassy Hyaline Cartilage Cap — Zero Friction!)\n' +
        '   ═══[ SYNOVIAL FLUID CAVITY ]═══ (Lubricating Capsule)\n' +
        '      (Hyaline Cartilage Cushion)\n' +
        '      [ TIBIA BONE ]  ◀─ Patellar Tendon Anchors Muscle-to-Bone!',
      description: 'Cartilage cushions impact while synovial fluid coats surfaces slicker than ice!',
    },
    workedExamples: [
      {
        problem: 'During a rainy football tackle, Musa’s ankle twisted sharply inward tearing outer connective bands holding his fibula onto his talus bone—meanwhile teammate Bala felt a sharp tear along the back of his thigh muscle sprinting. Identify which athlete suffered a **Sprain** vs a **Strain** and name the exact torn structures!',
        steps: [
          '1. Musa tore bone-to-bone ankle stabilizers (**Ligaments**) -> **Ankle Sprain**!',
          '2. Bala tore contractile hamstring muscle/tendon fibres (**Muscle-to-Bone Tendon**) -> **Hamstring Strain**!',
        ],
        answer: 'Musa suffered an ankle **Sprain** (torn Ligament); Bala suffered a hamstring **Strain** (torn Muscle/Tendon).',
      },
      {
        problem: 'Compare the dominant thigh muscle fibre composition of Olympic Marathon gold-medalist endurance runners against 100 m Olympic Sprint champions.',
        steps: [
          '1. Marathoners pack predominantly **Type I (Slow-Twitch Red)** fibres loaded with capillaries, red oxygen-holding Myoglobin, and dense Mitochondria sustaining aerobic power for >2 hours.',
          '2. 100 m Sprinters pack thick **Type II (Fast-Twitch)** fibres firing explosive ATP breakdowns in under 10 seconds despite swift lactic fatigue.',
        ],
        answer: 'Marathoners rely heavily on oxygen-rich fatigue-resistant Type I fibres; Sprinters rely on explosive anaerobic Type II fibres.',
      },
    ],
    keyPoints: [
      '206 bones divide into Axial (80 central shield bones) and Appendicular (126 limb/girdle bones), storing calcium and generating blood cells in red marrow.',
      'Joints classify by mobility: Fixed Fibrous (skull), Slightly Movable Cartilaginous (spine), and 6 Freely Movable Synovial geometries.',
      'Remember **Ligaments join Bone-to-Bone** (Sprain if torn) while **Tendons join Muscle-to-Bone** (Strain if torn).',
      'Type I (Slow-Twitch) sustains long aerobic endurance; Type II (Fast-Twitch) generates brief explosive sprint/throw power.',
      'Distinguish Isotonic movement contractions (Concentric shortening vs Eccentric controlled lengthening) from static Isometric holds.',
    ],
    topicSummary:
      'Harmonizing sturdy bone marrow pillars, lubricated synovial joints, ligament/tendon integrity, and Type I/Type II muscle contractions powers human agility and sports mastery.',
    practiceQuestions: [
      { question: 'Differentiate clearly between the Axial Skeleton and the Appendicular Skeleton with two bone examples each.', answer: 'Axial forms the central body axis (80 bones: Skull, Sternum, Vertebrae, Ribs); Appendicular forms limbs & girdles (126 bones: Femur, Humerus, Clavicle, Pelvis).', explanation: 'Core vs limbs.' },
      { question: 'State five major physiological functions of human bones beyond simply holding shape.', answer: 'Vital organ protection, movement lever support, mineral storage (Calcium/Phosphorus), red/white blood cell production (Haemopoiesis), and shock-bearing.', explanation: 'Living metabolic tissue!' },
      { question: 'Contrast a Ligament with a Tendon, naming the sports injury linked cleanly to each.', answer: 'Ligaments join Bone-to-Bone (injury = Sprain); Tendons attach Muscle-to-Bone (injury = Strain).', explanation: 'L = Bone-Bone; T = Muscle-Bone.' },
      { question: 'Give two structural lubrication/cushion features inside a Synovial Joint capsule protecting bones from grinding.', answer: 'Smooth glassy Hyaline/Articular Cartilage capping bone ends plus oily Synovial Fluid secreted by the inner synovial membrane.', explanation: 'Ultra-low friction glide.' },
      { question: 'Explain why a 10,000 m track athlete needs vastly more Type I Muscle Fibres than a Shot-Put thrower.', answer: 'Type I slow-twitch fibres pack dense mitochondria & oxygen-rich capillaries to burn aerobic energy steadily for 30+ mins without fatiguing, whereas shot-put needs instant explosive Type II burst.', explanation: 'Endurance vs power.' },
      { question: 'Identify whether performing a stationary 60-second **Wall-Sit / Plank** uses Concentric, Eccentric, or Isometric contraction.', answer: 'Isometric Contraction—muscle tension stays high against resistance with zero joint angle change or limb movement.', explanation: 'Equal length static hold.' },
    ],
  },
  {
    id: 'sss-phys-ed-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'First Term',
    order: 4,
    title: 'Circulatory & Respiratory Fitness',
    summary: 'Cardiovascular Training Adaptations (Heart Rate, Stroke Volume, Cardiac Output Q = HR × SV, Resting Bradycardia), Double Circulation Mechanics, Respiratory Mechanics & Oxygen Debt (EPOC / VO2 Max Recovery).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Have you noticed how a trained school cross-country star finishes a 1500 m race smiling cleanly at 160 beats per minute while an untrained classmate hits 195 beats per minute gasping by lap one?! Consistent aerobic running literally **rebuilds your Heart’s muscular Left Ventricle bigger and stronger**—unlocking lower resting heart rate, surging lung **Vital Capacity**, sky-high **VO₂ Max**, and lightning recovery after sprints!',
    definitions: [
      { term: 'Stroke Volume (SV) & Cardiac Output (Q)', meaning: 'Stroke Volume = mL blood squeezed out by the Left Ventricle in ONE single heartbeat (~70 mL rest -> 110+ mL trained!); Cardiac Output (**Q**) = total blood pumped per minute (**Q = HR × SV**).' },
      { term: 'Athletic Resting Bradycardia', meaning: 'Healthy low resting pulse (<60 bpm, often 45–55 bpm!) in well-trained endurance runners because each stronger heartbeat pumps vastly larger Stroke Volume!' },
      { term: 'Tidal Volume & Vital Capacity', meaning: 'Tidal Volume = gentle ~500 mL air breath moved calmly at rest; Vital Capacity = MAXIMUM full volume forcibly exhaled after the deepest possible breath (~4.0–5.5 L)!' },
      { term: 'VO₂ Max (Aerobic Ceiling)', meaning: 'Maximum millilitres of oxygen per kg of body weight an athlete’s lungs, heart, and muscles can take in, deliver, and burn per minute during peak exhaustion!' },
      { term: 'Oxygen Debt (EPOC)', meaning: 'Temporary post-sprint extra deep heavy breathing repaying depleted muscle Phosphocreatine/ATP and clearing accumulated **Lactic Acid** smoothly back to normal after anaerobic bursts!' },
    ],
    formulas: [
      { label: 'Fundamental Cardiac Output Equation', expression: 'Cardiac Output (Q, mL/min)  =  Heart Rate (bpm)  ×  Stroke Volume (mL/beat)', notes: 'Notice how an athlete with SV = 100 mL matches a sedentary person’s 70 mL output at a much calmer pulse (50 vs 71 bpm)!' },
      { label: 'Estimated Age-Based Maximum Heart Rate', expression: 'Max Heart Rate (HRmax)  ≈  220 − Age (Years)  |  Aerobic Training Zone = 65%–85% of HRmax!', notes: 'For a 16-year-old athlete: HRmax ≈ 204 bpm -> sweet aerobic target zone sits smoothly around ~133–173 bpm!' },
    ],
    sections: [
      {
        heading: 'How Heart & Lungs Adapt to Consistent Aerobic Training',
        paragraphs: [
          'Observe the two magical heart pumps working silently inside your chest: the right side pumps deoxygenated blood cleanly straight to lung **Alveoli** to drop off waste CO₂ and load crisp oxygen (**Pulmonary Circuit**), while the ultra-thick muscular **Left Ventricle** drives oxygen-rich blood cleanly throughout working muscles (**Systemic Circuit**)!',
          'Train consistently 4 days weekly for 12 weeks—and stunning long-term adaptations (**Cardiac Hypertrophy**) transform your body! First, the **Left Ventricle stretches larger & stronger**, boosting **Stroke Volume (SV)** markedly; consequently, resting **Heart Rate drops nicely** (**Resting Bradycardia**, saving thousands of beats daily!). Second, blood plasma volume rises, **resting blood pressure drops gently**, capillary webs sprout denser around thighs, and **breathing Vital Capacity** expands via stronger diaphragm & intercostal muscles!',
        ],
      },
      {
        heading: 'Gas Exchange Physics, Anaerobic Threshold & Repaying Oxygen Debt',
        paragraphs: [
          'During intense 400 m sprints, muscles scream for ATP faster than lungs and blood can rush oxygen down (**Anaerobic Glycolysis**)—piling up stinging **Lactic Acid** and racking up an **Oxygen Debt (EPOC — Excess Post-Exercise Oxygen Consumption)**! That’s why sprinters keep huffing deeply for 5–10 minutes AFTER crossing the finish tape: those extra panting breaths rush oxygen inward to convert lactic acid smoothly back into glycogen/CO₂ inside liver & muscles while cooling body heat down cleanly! Notice: faster pulse return toward resting rate within 2 minutes of stopping marks elite **Cardiorespiratory Recovery Fitness**!',
        ],
      },
    ],
    typesList: [
      { name: 'Immediate Exercise Responses', description: 'Elevated HR & SV (jumping Q from 5 L/min -> 25+ L/min!), faster/deeper breathing, blood shunted away from gut to active legs.', example: 'Vasoconstriction slowing stomach digestion during races -> never eat heavy eba 20 mins pre-race!' },
      { name: 'Long-Term Training Adaptations', description: 'Stronger thicker left ventricle, higher SV, lower resting HR, denser muscle capillaries, faster HR recovery.', example: 'Resting pulse dropping cleanly from 78 bpm down to 56 bpm after term fitness!' },
      { name: 'Spirometry Respiratory Volumes', description: 'Tidal Volume (calm rest breath), Vital Capacity (max deep exhale), Residual Volume (trapped non-collapse air).', example: 'Swimmers developing high Vital Capacity & breath efficiency.' },
    ],
    characteristics: [
      'During intense running, **Vascular Shunting** narrows gut blood vessels and widens muscle arterioles up to 85% of total Cardiac Output!',
      'Healthy active **Heart Rate Recovery** drops by ≥ 25–30 bpm within the very first minute after stopping intense effort.',
      'Residual Volume always remains trapped inside lung alveoli (~1.2 L) so wet alveolar membranes NEVER collapse sticky shut.',
      'Smoking tobacco paralyzes airway cleaning cilia and locks poisonous Carbon Monoxide onto haemoglobin—slashing athletic VO₂ Max catastrophically!',
    ],
    advantages: [
      'High VO₂ Max lets football midfielders keep sprinting cleanly deep into the 88th minute while untrained opponents cramp!',
      'Stronger stroke volume & elastic blood vessels slash lifelong adult stroke and heart-attack risk dramatically.',
      'Deep diaphragmatic breathing calms pre-exam jitters by slowing sympathetic heart racing naturally.',
    ],
    disadvantages: [
      'Eating heavy slow-digesting meals 30 mins before intense runs causes painful stomach cramps & vomiting because blood shunts away from digestion!',
      'Over-straining maximal sprints before checking congenital murmurs or sickle-cell dehydration risks collapse.',
      'Airborne urban exhaust fumes and dusty Harmattan soot inflame delicate bronchioles during outdoor runs.',
    ],
    table: {
      title: 'Immediate vs Long-Term Cardiorespiratory Exercise Metrics',
      headers: ['Metric / Volume', 'Untrained Rest -> Peak Sprint', 'Trained Athlete Advantage'],
      rows: [
        ['Resting Heart Rate (HR)', '~72–80 bpm -> Max ~200 bpm', 'Drops smoothly to ~48–60 bpm (Bradycardia!)'],
        ['Stroke Volume (SV)', '~70 mL -> ~110 mL/beat', 'Rises markedly (~95 mL rest -> ~150+ mL peak!)'],
        ['Cardiac Output (Q)', '~5 L/min -> ~22 L/min', 'Surges cleanly beyond 30+ L/min in elites!'],
        ['Breathing Rate & Tidal', '~14 breaths/min (500 mL) -> ~40+ (2.5 L)', 'Deeper efficient Tidal Volume + higher Vital Capacity!'],
        ['Post-Run Recovery', 'Slow noisy panting & dizzy fatigue', 'Sharp rapid pulse & lactic clearance back to baseline!'],
      ],
    },
    diagram: {
      title: 'Double Circulation & Oxygen Debt Repayment Flow',
      ascii:
        '   [ Lungs (Alveoli) ] ──(O₂ Loaded Blood)──▶ [ LEFT HEART (Thick Pump!) ]\n' +
        '          ▲                                             │ (Systemic Artery)\n' +
        '     (CO₂ Out!)                                         ▼\n' +
        '   [ RIGHT HEART ] ◀──────(Venous Return + EPOC)─── [ Working Muscles! ]',
      description: 'Oxygen supply + blood delivery determine ceiling speed; deep breathing post-sprint clears EPOC.',
    },
    workedExamples: [
      {
        problem: 'Compare the Cardiac Output (**Q = HR × SV**) at complete rest for two 17-year-old students: Untrained Student A (**HR = 75 bpm**, **SV = 70 mL**) vs Distance Runner B (**HR = 50 bpm**, **SV = 105 mL**). What surprises you?',
        steps: [
          '1. Student A Output: Q = 75 × 70 = **5,250 mL/min** (5.25 L/min).',
          '2. Runner B Output: Q = 50 × 105 = **5,250 mL/min** (5.25 L/min)!',
          '3. Surprise insight: Runner B delivers the **EXACT SAME 5.25 Litres/minute** effortlessly with **25 fewer beats every single minute**—saving 36,000 beats per day!!',
        ],
        answer: 'Both pump 5.25 L/min at rest, yet trained Runner B’s larger Stroke Volume spares the heart 25 extra beats every minute!',
      },
      {
        problem: 'Calculate the recommended **65%–85% Aerobic Training Heart Rate Zone** cleanly for a healthy 15-year-old student.',
        steps: [
          '1. Estimate Max Heart Rate: HRmax = 220 − 15 = **205 bpm**.',
          '2. Lower aerobic floor (65%): 0.65 × 205 = **~133 bpm**.',
          '3. Upper aerobic ceiling (85%): 0.85 × 205 = **~174 bpm**.',
        ],
        answer: 'Optimal Aerobic Training Zone = **133 to 174 beats per minute**.',
      },
    ],
    keyPoints: [
      'Cardiac Output equals Heart Rate × Stroke Volume (**Q = HR × SV**); aerobic training enlarges left ventricle SV cleanly.',
      'Trained endurance athletes exhibit healthy low resting pulses (**Resting Bradycardia**, <60 bpm) and rapid 1-minute post-race heart rate recovery.',
      'Vascular Shunting redirects up to ~85% of active blood flow away from stomach/gut straight into working muscles during intense runs.',
      'Vital Capacity measures maximal deep forced exhalation; Residual Volume keeps lung alveoli permanently open.',
      'Post-sprint heavy panting repays **Oxygen Debt (EPOC)** clearing lactic acid and rebuilding ATP cleanly.',
    ],
    topicSummary:
      'Consistent aerobic conditioning enlarges stroke volume, deepens lung capacity, elevates VO₂ Max, and speeds post-exercise Oxygen Debt clearance for enduring athletic stamina.',
    practiceQuestions: [
      { question: 'Write the mathematical formula linking Cardiac Output (Q), Heart Rate (HR), and Stroke Volume (SV), including standard units.', answer: 'Q (mL/min or L/min) = HR (beats/min) × SV (mL/beat).', explanation: 'Core cardiovascular equation.' },
      { question: 'Explain what "Athletic Resting Bradycardia" means and why it shows superior fitness rather than disease.', answer: 'A calm resting heart rate below 60 bpm in trained athletes resulting from enlarged heart muscle pumping much higher Stroke Volume per beat.', explanation: 'High-efficiency pump.' },
      { question: 'Why should athletes avoid eating a heavy solid rice-or-fufu meal 25 minutes before a fast race?', answer: 'Vascular shunting cuts digestive blood supply to feed sprinting legs—leaving un-digested heavy food causing painful side stitches, cramps, and nausea.', explanation: 'Leave 2–3 hrs pre-competition.' },
      { question: 'Differentiate between Tidal Volume and Vital Capacity in respiratory physiology.', answer: 'Tidal Volume is calm normal air breathed per cycle at rest (~500 mL); Vital Capacity is maximum air forcibly exhaled after inhaling as deeply as possible (~4–5.5 L).', explanation: 'Rest breath vs max effort.' },
      { question: 'What is "Oxygen Debt" (EPOC) and why do 400 m sprinters continue breathing deeply minutes after stopping?', answer: 'Extra post-exercise oxygen consumption needed to clear built-up lactic acid, recharge muscle ATP/phosphocreatine stores, and restore oxygen balance.', explanation: 'Post-anaerobic recovery.' },
      { question: 'Explain two destructive effects of cigarette smoking on an athlete’s VO₂ Max.', answer: 'Carbon Monoxide locks onto haemoglobin crowding oxygen out, while sticky tar/mucus destroys airway cilia and inflames delicate alveoli—slashing oxygen delivery.', explanation: 'Kills endurance sharply.' },
    ],
  },
  {
    id: 'sss-phys-ed-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'First Term',
    order: 5,
    title: 'Components & Testing of Fitness',
    summary: 'Complete Field Battery Tests Matching Every Health & Skill Component cleanly (Cooper 12-Min Run / Beep Test, Sit-and-Reach, Push-Up/Sit-Up Endurance, Handgrip Dynamometer, Illinois Agility, Stork Stand, Standing Broad Jump, 30 m Sprint & Ruler Drop) + Validity/Safety Rules.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Saying *"Musa feels pretty fast and flexible today"* isn’t sports science—**testing objectively** turns vague guesses into measurable benchmarks! Whether talent-scouting for Nigerian school sports with the **Illinois Agility Cones**, testing hamstring stretch cleanly on a **Sit-and-Reach Box**, or grading heart stamina via **Cooper’s 12-Minute Run**, matching the **EXACT field test to each fitness component** guides smart coaching upgrades.',
    definitions: [
      { term: 'Cooper 12-Minute Run / Multistage Beep Test', meaning: 'Classic objective Cardiorespiratory (Aerobic) Endurance tests measuring total metres jogged smoothly in 12 mins or shuttle levels completed before pacing beeps!' },
      { term: 'Sit-and-Reach Test', meaning: 'Standard Flexibility benchmark measuring hamstring & lower-back stretch distance (cm) reached smoothly forward with straight knees against a calibrated zero-stepped wooden box!' },
      { term: 'Illinois Agility Test & Stork Stand', meaning: 'Illinois Agility times rapid weaving dashes round zig-zag cones; **Stork Stand** times balanced motionless standing on one bare foot with hands on hips and opposite heel against knee!' },
      { term: 'Standing Broad Jump & Vertical Sargent Jump', meaning: 'Standard explosive **Power** tests (= Strength × Speed!) measuring maximum horizontal feet-together leap or maximum overhead wall chalk reach jump!' },
      { term: 'Ruler Drop Reaction & 30 m Dash', meaning: 'Ruler Drop captures neuromuscular visual **Reaction Time** cleanly in cm caught between fingers; **30 m Flying Sprint** isolates pure acceleration & maximum running **Speed**!' },
    ],
    formulas: [
      { label: 'Explosive Power Equation', expression: 'MUSCULAR POWER  =  Maximal Strength  ×  Speed of Contraction  (Tested by Vertical / Broad Jump!)', notes: 'Notice pure slow Weightlifting checks Maximal Strength, whereas jumping high FAST checks Explosive Power!' },
      { label: 'Scientific Testing Golden Rules', expression: 'Standardized Protocol + Proper Warm-Up + Reliable Repeatability + Honest Non-Slip Surface = VALID DATA!', notes: 'Never test exhausted injured kids—record exact baseline Week 1 and re-test Week 8 under identical footwear/surface conditions!' },
    ],
    sections: [
      {
        heading: 'Testing the Five Health-Related Fitness Components Fairly',
        paragraphs: [
          'Match every Health Pillar straight to its clean, low-cost Nigerian school test: **1. Cardiorespiratory Endurance** -> **Cooper 12-Minute Run** around a marked 400 m track (or Harvard Step-Up Pulse Recovery); **2. Muscular Strength** -> **Handgrip Dynamometer** squeeze (kg) or controlled 1-Repetition Maximum; **3. Muscular Endurance** -> **1-Minute Maximum Push-Ups & Curl-Up Sit-Ups** checking rhythmic stamina without pausing!',
          '**4. Flexibility** -> **Sit-and-Reach Box** (keep shoes off and knees locked straight cleanly without bouncing jerkily!); **5. Body Composition** -> **BMI + Waist-to-Hip / Skinfold Caliper Thickness** (recognizing muscular athletes can score slightly high BMI purely from dense healthy muscle rather than fat!).',
        ],
      },
      {
        heading: 'Testing All Six Skill-Related Components for Sport Selection',
        paragraphs: [
          'Unlock tactical talent cleanly across the **6 Skill-Related Pillars**: **1. Agility** (sharp rapid direction swaps at speed -> **Illinois Agility Course** or T-Test); **2. Balance** (**Stork Stand** closed/open eyes for gymnastics/wrestling); **3. Coordination** (**Alternate-Hand Wall Ball Toss** counting 30-second clean catches against a brick wall—gold for goalkeepers & cricket!); **4. Explosive Power** (**Standing Broad Jump / Vertical Jump** for volleyball spikers & basketball rebounders!); **5. Pure Speed** (**30 m Sprint Dash** cleanly stopwatch-timed); and **6. Reaction Time** (**Ruler Drop Test** measuring sprint/table-tennis split-second trigger!).',
        ],
      },
    ],
    typesList: [
      { name: 'Health Fitness Battery', description: 'Cooper 12-Min Run, Handgrip Dynamometer, 1-Min Sit-Up/Push-Up, Sit-and-Reach, Skinfold/BMI.', example: 'Comparing Term 1 vs Term 3 Sit-and-Reach progression.' },
      { name: 'Skill Fitness Battery', description: 'Illinois Agility, Stork Stand Balance, Wall Ball Toss Coordination, Vertical Jump Power, 30 m Speed, Ruler Drop.', example: 'Spotting elite wicket-keepers via 30-sec Wall Toss & Ruler Drop!' },
      { name: 'Pre-Test Screening Rules', description: 'PAR-Q medical check (no fever/asthma flare), dry grip surface, dynamic warm-up first, calibrated stopwatch.', example: 'Checking non-slip trainers before Illinois Agility cone turns!' },
    ],
    characteristics: [
      'True fitness tests isolate ONE specific target fitness trait cleanly (e.g., 30 m keeps sprint short so fatigue doesn’t test endurance instead of speed!).',
      'Always warm up muscles dynamically 8 minutes BEFORE stretching hard on Sit-and-Reach or sprinting 30 m!',
      'Compare a student primarily against THEIR OWN prior baseline + age/sex norms rather than humiliating slower peers.',
      'Re-testing smoothly after 6–8 weeks measures genuine coaching effectiveness objectively.',
    ],
    advantages: [
      'Pinpoints weak links immediately (e.g., blazing fast striker with stiff poor hamstring flexibility prone to tears!).',
      'Motivates students visually via crisp measurable progress graphs across terms.',
      'Guides fair inter-school event placement cleanly based on real measured strengths rather than guesswork.',
    ],
    disadvantages: [
      'Wet grass or slick smooth classroom concrete turns sharp Illinois Agility cone turns into painful ankle sprain traps!',
      'Bouncing violently forward on Sit-and-Reach skews fake high cm scores while risking sudden pulled back ligaments.',
      'Hand-held stopwatches introduce slight ~0.2 s human reaction timing error during ultra-short 30 m sprints.',
    ],
    table: {
      title: 'Complete Physical Fitness Component -> Standard Field Test Map',
      headers: ['Fitness Component', 'Category', 'Standard Field Test Name', 'Measured Unit / Watchout'],
      rows: [
        ['Cardiorespiratory Endurance', 'Health', 'Cooper 12-Minute Run / Beep Test', 'Metres covered / Level reached (steady pace!)'],
        ['Muscular Strength', 'Health', 'Handgrip Dynamometer', 'Kilograms peak squeeze (3 trials best)'],
        ['Muscular Endurance', 'Health', '1-Minute Push-Up / Sit-Up Test', 'Strict clean form repetitions only'],
        ['Flexibility', 'Health', 'Sit-and-Reach Box', 'Centimetres held 2s smoothly (NO knee bend/bounce!)'],
        ['Body Composition', 'Health', 'Skinfold Calipers / Waist-Hip Ratio', 'Millimetres subcutaneous fold / cm ratio'],
        ['Agility', 'Skill', 'Illinois Agility Run', 'Seconds weaving timed cones on dry non-slip floor'],
        ['Balance', 'Skill', 'Stork Stand Test', 'Seconds balanced upright on ball of 1 foot'],
        ['Coordination', 'Skill', 'Alternate Hand Wall Toss (30s)', 'Clean catches from 2 m chalk line'],
        ['Explosive Power', 'Skill', 'Standing Broad / Vertical Jump', 'Centimetres leaped cleanly (Power = Force × Speed)'],
        ['Speed & Reaction Time', 'Skill', '30 m Dash / Ruler Drop Test', 'Seconds sprint / Centimetre catch height'],
      ],
    },
    diagram: {
      title: 'Connecting Component Testing to Targeted Sport Conditioning',
      ascii:
        '   WEEK 1 BASELINE TESTS ──▶ Spot Weaknesses (e.g., Poor Agility / Tight Hamstrings)\n' +
        '                                      │\n' +
        '   WEEK 8 RE-TEST PROGRESS ◀── 6-Week Targeted FITT Drills!',
      description: 'Objective baseline testing turns random sports practice into measurable scientific improvement.',
    },
    workedExamples: [
      {
        problem: 'Match these four school sports roles to the single BEST **Skill-Related Fitness Test** from our battery: (a) 100 m Sprinter leaving blocks on starter’s gun; (b) Football Winger weaving sharply past 3 defenders; (c) High Jumper exploding off take-off board; (d) Table-Tennis / Netball Catcher.',
        steps: [
          '(a) Starter gun split-second trigger -> **Ruler Drop Test (Reaction Time)** + **30 m Dash (Speed)**.',
          '(b) Sharp weaving direction shifts -> **Illinois Agility Test (Agility)**.',
          '(c) Explosive take-off drive -> **Standing Broad / Vertical Jump (Explosive Power)**.',
          '(d) Hand-eye fast ball control -> **Alternate-Hand Wall Toss (Coordination)**.',
        ],
        answer: '(a) Ruler Drop / 30 m Dash; (b) Illinois Agility; (c) Vertical/Broad Jump; (d) Wall Ball Toss.',
      },
      {
        problem: 'Why MUST knees stay **completely straight flat on the floor** (without bent knees or rapid jerking bounces!) during a **Sit-and-Reach Flexibility Test**?',
        steps: [
          '1. Bending knees slackens the long rear **Hamstring** muscles artificially—letting even stiff tight students cheat extra false centimetres forward!',
          '2. Jerky bouncing triggers protective muscle stretch reflexes and risks tearing cold back ligaments; slide slowly smoothly and hold 2 seconds.',
        ],
        answer: 'Straight legs isolate true hamstring & lumbar flexibility cleanly without false cheat centimetres or sudden stretch-reflex tears.',
      },
    ],
    keyPoints: [
      'Objective fitness testing evaluates 5 Health Components (Cooper Run, Handgrip, 1-Min Sit-Up, Sit-and-Reach, Skinfold) and 6 Skill Components.',
      'Skill tests include Illinois Agility, Stork Balance, Wall-Toss Coordination, Broad/Vertical Jump Power, 30 m Speed, and Ruler-Drop Reaction.',
      'Ensure tests stay **Valid & Reliable** via strict protocols, pre-test warm-ups, non-slip dry surfaces, and consistent footwear.',
      'Notice Muscular **Power** combines Strength × Speed (measured via jumping), whereas **Endurance** repeats light contractions smoothly.',
      'Compare re-test gains after 6–8 weeks of FITT training to adjust personalized exercise plans fairly.',
    ],
    topicSummary:
      'Matching standardized field tests accurately across all eleven Health- and Skill-related fitness components enables objective talent identification, injury screening, and measurable conditioning gains.',
    practiceQuestions: [
      { question: 'Name the standard field tests used to evaluate: (a) Flexibility; (b) Aerobic Endurance; (c) Agility; (d) Balance.', answer: '(a) Sit-and-Reach; (b) Cooper 12-Min Run / Beep Test; (c) Illinois Agility Run; (d) Stork Stand Test.', explanation: '4 hallmark PE field tests.' },
      { question: 'Differentiate between Muscular Strength and Explosive Power, naming a test for each.', answer: 'Muscular Strength is maximal force exerted against heavy resistance (Handgrip Dynamometer); Power combines Strength × Speed explosively (Vertical or Standing Broad Jump).', explanation: 'Force vs fast force.' },
      { question: 'Why is a **30 m** Sprint used to test pure Speed rather than a 400 m race?', answer: '30 m isolates pure anaerobic acceleration and top speed cleanly before accumulating fatigue forces Endurance to dominate results.', explanation: 'Test validity.' },
      { question: 'State two pre-test safety rules every coach must verify before running an Illinois Agility cone test.', answer: 'Run an 8-min dynamic warm-up first and inspect floors/turf cleanly dry and grit-free with gripping sports trainers.', explanation: 'Prevents ankle sprains.' },
      { question: 'Why can Body Mass Index (BMI) sometimes misclassify a lean, heavily muscled rugby prop or shot-putter as "overweight"?', answer: 'Dense skeletal muscle weighs vastly more per volume than fat—meaning BMI cannot distinguish healthy muscle mass from unhealthy body fat (unlike Skinfold Calipers).', explanation: 'Use skinfolds/waist ratio too.' },
      { question: 'Which Skill-Related component does the Alternate-Hand Wall Toss test measure cleanly?', answer: 'Hand-Eye Coordination.', explanation: 'Crucial for racket & ball sports.' },
    ],
  },
  {
    id: 'sss-phys-ed-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'First Term',
    order: 6,
    title: 'Warm-Up, Cool-Down & Training Principles',
    summary: 'Physiological Stages of Warm-Up (Pulse Raiser, Dynamic Mobilization, Sport Prep) & Cool-Down; Seven Golden Training Principles (SPORT + FITT: Specificity, Progression, Overload, Reversibility, Tedium, Recovery & Individuality); Training Methods (Continuous, Interval, Fartlek, Circuit, Weight).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Why do Olympic champions jog quietly and stretch dynamically for 20 full minutes *before* a 10-second 100 m sprint—and why do careless weekend footballers snap painful hamstrings five minutes after kickoff? Because cold elastic tendons tear easily without **Structured Warm-Ups**, while random unplanned workouts plateau quickly unless steered cleanly by **SPORT & FITT Scientific Training Principles**!',
    definitions: [
      { term: 'Dynamic Warm-Up vs Static Cool-Down', meaning: 'Warm-Up gradually lifts heart rate, core muscle temperature (~1–2°C warmer!), and joint synovial glide using **Dynamic moving swings** (high knees, leg swings); **Cool-Down** tapers slowly with easy walking + **Static 20–30s holds** post-run!' },
      { term: 'Principle of Progressive Overload', meaning: 'Body tissues grow stronger ONLY when pushed slightly BEYOND their comfortable current habit (**Overload**), gradually stepped upward week by week (**Progression**) without reckless sudden spikes!' },
      { term: 'Specificity & Reversibility ("Use It or Lose It!")', meaning: 'Specificity = train the exact energy system & muscles your sport uses (swimmers swim; sprinters sprint!); Reversibility = fitness fades cleanly back to baseline within weeks if training stops altogether!' },
      { term: 'Fartlek ("Speed Play") Training', meaning: 'Swedish outdoor endurance method blending continuous steady running with playful irregular bursts—fast sprints up hills, slow recovery jogs across grass—building aerobic + anaerobic agility simultaneously!' },
      { term: 'Circuit vs Interval Training', meaning: 'Circuit = rotating through 6–10 timed exercise stations (**never work the exact same muscle back-to-back!**); Interval = structured intense work sprints separated by timed partial recovery walks!' },
    ],
    formulas: [
      { label: 'SPORT-FITT Scientific Coaching Mnemonic', expression: 'S Specificity  |  P Progression  |  O Overload  |  R Reversibility  |  T Tedium-Free Variety  (+ FITT: Freq/Int/Time/Type!)', notes: 'Missing **Variety (Anti-Tedium)** causes mental boredom so young athletes quit halfway through season!' },
      { label: 'Safe Weekly Progression Rule (10% Ceiling)', expression: 'Increase Weekly Mileage / Weight Load by NO MORE Than ~10% Per Week + Schedule 1–2 Full Rest Days!', notes: 'Jumping instantly from 2 km jogs straight into 12 km races fractures shin bones cleanly!' },
    ],
    sections: [
      {
        heading: 'Three-Stage Dynamic Warm-Up & Safe Cool-Down Protocol',
        paragraphs: [
          'Never jump straight from a cold classroom chair into explosive shooting or static painful toe-touches! Walk through **3 Smooth Warm-Up Phases (~12–15 mins)**: **Stage 1 (Pulse Raiser)** — 5 mins gentle jogging, skipping, or side-steps warming core muscles until light sweat glows and synovial fluid thins smoothly inside joints; **Stage 2 (Dynamic Mobility)** — gentle swinging leg kicks, walking lunges, torso twists, and arm circles taking joints smoothly through full range; **Stage 3 (Skill Rehearsal)** — crisp light passes, short 60% acceleration strides, and mental focus!',
          'Reversely at workout end, obey **Cool-Down Discipline**: jog slowly down into calm walking for 4–5 minutes (clearing lactic acid & stopping dizzy **Venous Pooling**!), then perform calm **Static Stretches held softly 20–30 seconds** without bouncing to restore muscle resting length cleanly!',
        ],
      },
      {
        heading: 'Training Principles (SPORT) & Five Proven Conditioning Methods',
        paragraphs: [
          'Smart training blends **SPORT**: tailor workouts strictly to position (**Specificity**—a goalkeeper drills explosive lateral dives, not 15 km marathons!), raise demand gently (**Progressive Overload** via extra reps/speed/sets), dodge stale boredom (**Tedium Prevention**), respect unique genetics/ages (**Individuality**), and guard against detraining (**Reversibility** drops fitness roughly 3× faster than gained!).',
          'Pick the matching conditioning engine cleanly: **Continuous Steady** (20–60 min non-stop steady pace -> builds marathon Aerobic base); **Fartlek** ("Speed Play" mixing uphill charges + easy trots -> ideal for football/hockey!); **Interval Training** (4 × 200 m hard sprints with 90s rest -> builds blazing speed + recovery!); **Circuit Training** (8 stations alternating Legs -> Arms -> Core -> Cardio so arms recover while legs work!); and **Resistance / Weight Training** (High Heavy Weight × Low 4–6 Reps = **Max Strength**; Light Weight × High 15–20 Reps = **Muscular Endurance**!).',
        ],
      },
    ],
    typesList: [
      { name: 'SPORT Training Principles', description: 'Specificity, Progression, Overload, Reversibility, Tedium avoidance (+ Recovery & Individuality).', example: 'Increasing 10 push-ups -> 12 -> 15 cleanly over three weeks (Progressive Overload).' },
      { name: 'Endurance & Speed Engines', description: 'Continuous (steady aerobic), Fartlek (varied pace/terrain speed-play), Interval (work:rest repeats).', example: 'Midfielders using Fartlek across grassy field corners.' },
      { name: 'Strength & Multi-Station Methods', description: 'Circuit Training (alternating non-competing muscle stations) & Resistance Weight Training (Low-Rep Heavy vs High-Rep Light).', example: 'Circuit order: Squats -> Push-Ups -> Plank -> Skipping -> Lunges -> Chin-Ups!' },
    ],
    characteristics: [
      'Dynamic moving stretches belong BEFORE games; sustained still Static Stretches belong AFTER games in Cool-Down!',
      'In Circuit Design, NEVER schedule two identical muscle groups back-to-back (e.g., never Push-Ups directly followed by Triceps Dips!).',
      'Weight Training rule: Heavy Weight (80–90% max) × Low Reps (3–6) builds Strength; Moderate Weight × High Reps (15+) builds Endurance.',
      'True physiological Supercompensation occurs ONLY during rest/nutrition windows *between* hard workouts.',
    ],
    advantages: [
      'Structured warm-ups cut soft-tissue hamstring/groin muscle pull injuries sharply.',
      'Circuit training packs whole-body stamina, strength, and high excitement cleanly into cramped 30-minute school periods!',
      'Preventing tedium via varied Fartlek routes keeps athlete motivation high year-round.',
    ],
    disadvantages: [
      'Doing cold static stretched toe-touches *before* sprinting slightly numbs instant explosive muscle power!',
      'Ignoring rest days and doubling volume abruptly triggers overuse shin splints and stress burnout.',
      'Copying pro heavyweight schedules blindly onto 13-year-old growing skeletons injures delicate growth plates!',
    ],
    table: {
      title: 'Five Sports Training Methods & Targeted Outcomes Matrix',
      headers: ['Training Method', 'Structure / Intensity', 'Primary Fitness Gain', 'Best Matched Athletes'],
      rows: [
        ['Continuous', '20–60 mins non-stop moderate aerobic (~65–75% HRmax)', 'Cardiorespiratory & Muscular Endurance', 'Distance runners, swimmers, cyclists'],
        ['Fartlek ("Speed Play")', 'Continuous run varying fast sprints, hills & jogs playfully', 'Aerobic + Anaerobic pace shifts; beats boredom!', 'Footballers, hockey, basketball midfielders'],
        ['Interval Training', 'High-intensity sprints alternated with timed rest recovery', 'Speed, VO₂ Max & Lactic tolerance', 'Track 200m/400m runners, boxers, tennis'],
        ['Circuit Training', '6–10 timed stations alternating Legs / Arms / Core / Cardio', 'Total all-round Strength-Endurance & fast fun!', 'School classes, military cadets, team squads'],
        ['Weight / Resistance', 'Heavy Low-Rep (4–6) vs Light High-Rep (15–20)', 'Max Strength & Power vs Muscular Endurance', 'Throwers, rugby/weights vs rowers/fit toning'],
      ],
    },
    diagram: {
      title: 'Correct Non-Competing 6-Station Circuit Layout',
      ascii:
        '   [ 1. Squats (Legs) ] ──▶ [ 2. Push-Ups (Chest/Arms) ] ──▶ [ 3. Plank Hold (Core) ]\n' +
        '          ▲                                                         │\n' +
        '   [ 6. Box Step-Ups (Cardio) ] ◀── [ 5. Sit-Ups (Abs) ] ◀── [ 4. Pull-Ups (Back) ]',
      description: 'Alternating lower body, upper body, core, and whole-body cardio prevents local muscle shutdown cleanly.',
    },
    workedExamples: [
      {
        problem: 'Spot the fatal coaching error in this proposed PE Circuit Training order for SS1 students: **Station 1: Push-Ups -> Station 2: Tricep Bench Dips -> Station 3: Overhead Dumbbell Press -> Station 4: Squats**. Fix it smoothly!',
        steps: [
          '1. Error: Stations 1, 2, and 3 ALL hammer the exact same **Triceps / Shoulder / Chest** muscles continuously three stations straight—students collapse exhausted before Station 3!',
          '2. Fix cleanly by alternating body zones: **Push-Ups (Upper Push) -> Squats (Lower Legs) -> Plank (Core) -> Bent-Over Row (Upper Pull) -> Jumping Jacks (Whole-Body Cardio) -> Tricep Dips**!',
        ],
        answer: 'Three consecutive upper-body push stations cause premature local fatigue; interleave Legs, Core, and Back stations evenly between arm drills.',
      },
      {
        problem: 'A brilliant school sprinter broke his collarbone slightly and stopped ALL training for 6 weeks; on return, his 100 m time worsened by a full second and lungs heaved after one warm-up lap! Identify the exact Training Principle shown here.',
        steps: [
          '1. Identify principle: **Reversibility** ("Use it or lose it")—cardiorespiratory capillary density and anaerobic muscle enzymes drop rapidly during enforced inactivity!',
          '2. Smart return plan: Apply cautious **Progression** (rebuild aerobic ease smoothly over 2–3 weeks rather than jumping straight back to peak week pre-injury loads!).',
        ],
        answer: 'Illustrates **Reversibility**; rebuild smoothly via gradual **Progressive Overload** rather than rushing back at full peak intensity.',
      },
    ],
    keyPoints: [
      'Always launch workouts with a 3-stage Warm-Up (Pulse Raiser -> Dynamic Mobility -> Skill Prep) and finish with Cool-Down walking + 20–30s Static Stretches.',
      'Follow **SPORT + FITT**: Specificity, Progression, Overload, Reversibility, Tedium avoidance (+ Frequency, Intensity, Time, Type).',
      'Fartlek ("Speed Play") blends varied pace runs over changing terrain; Interval alternates intense sprints with timed rest.',
      'Circuit designs MUST alternate target muscle regions so upper body recovers smoothly while legs or core work.',
      'Heavy Low-Rep weights build Maximal Strength; Light High-Rep weights build Muscular Endurance.',
    ],
    topicSummary:
      'Disciplined warm-up/cool-down staging paired with SPORT-FITT principles and scientifically matched Continuous, Fartlek, Interval, Circuit, and Resistance methods elevates athletic gains safely.',
    practiceQuestions: [
      { question: 'Name the three sequential stages of a safe effective Athletic Warm-Up.', answer: '1. Gentle Pulse Raiser (e.g., light jog); 2. Dynamic Joint Mobility (moving swings/lunges); 3. Light Sport-Specific Skill Rehearsal.', explanation: 'Primes temp, fluid & nerves.' },
      { question: 'Why should sustained 30-second Static Stretches be scheduled primarily in the Cool-Down rather than cold before sprints?', answer: 'Cool-down static stretching safely restores warm lengthened muscle elasticity post-run, whereas cold heavy static holding before sprinting slightly dulls explosive spring tension.', explanation: 'Dynamic first, static last.' },
      { question: 'Define all five principles represented by the training acronym S-P-O-R-T.', answer: 'Specificity, Progression, Overload, Reversibility, and Tedium avoidance (variety).', explanation: 'Core sports coaching law.' },
      { question: 'Compare "Continuous Training" with "Fartlek Training" in structure and best sport fit.', answer: 'Continuous holds one steady sub-maximal pace nonstop (ideal for marathons/endurance); Fartlek ("speed play") mixes irregular sprints, hill surges, and easy recovery jogs (ideal for football/field games).', explanation: 'Uniform vs varied pace.' },
      { question: 'Design a safe 4-station school Circuit ensuring NO consecutive muscle group overload.', answer: 'Station 1: Bodyweight Squats (Legs) -> Station 2: Modified Push-Ups (Upper Body) -> Station 3: Bicycle Crunches (Core) -> Station 4: Star Jumps / Skipping (Full-body Cardio).', explanation: 'Alternates cleanly.' },
      { question: 'How should a student adjust Repetition count and Weight % when switching from **Maximal Strength** toward **Muscular Endurance** training?', answer: 'Reduce resistance load down to lighter ~40–60% max while increasing repetitions high (~15–25 reps per set cleanly).', explanation: 'Light-and-many builds endurance.' },
    ],
  },
  {
    id: 'sss-phys-ed-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'First Term',
    order: 7,
    title: 'Sports Nutrition & Hydration',
    summary: 'Macronutrient Fuel Mix for Endurance vs Power Athletes, Glycogen Carb-Loading & Pre-/During-/Post-Event Meal Timing, Thermoregulation Sweat Electrolyte Replacement (Preventing Heat Stroke & Hyponatraemia), and Honest Supplement Caution.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Filling an athlete’s stomach with greasy fried meat right before kickoff doesn’t boost strength—it locks sluggish cramps in the gut while legs starve for **Glycogen energy**! Peak Nigerian champions match fuel precisely to physics: high **Complex Carbohydrates** topping up muscle glycogen before endurance runs, crisp **Lean Protein + Carbs inside the 45-minute Post-Game Recovery Window**, and smart **Water + Electrolyte Hydration** conquering tropical afternoon heat.',
    definitions: [
      { term: 'Muscle & Liver Glycogen', meaning: 'Compact stored glucose energy fuel packed cleanly inside muscles & liver from carbohydrate meals—main rapid rocket fuel during intense track/football matches ("Hitting the Wall" happens when glycogen empties!).' },
      { term: 'Carb-Loading (Glycogen Super-Compensation)', meaning: 'Smart pre-race strategy easing training intensity slightly 2–3 days ahead of marathons while eating 65–70% high-carb rice/yam/pasta meals to pack muscles double-full of stored fuel!' },
      { term: 'Pre-Event Meal Timing Rule', meaning: 'Eating a modest, low-fat, low-fibre high-carb meal **2.5 to 4 Hours BEFORE competition** so stomachs empty completely before muscles demand 85% of blood supply!' },
      { term: 'Hydration & Electrolytes (Na⁺, K⁺)', meaning: 'Replacing BOTH pure lost water AND dissolved body salts (Sodium & Potassium) sweated cleanly away during tropical sports—preventing heat cramps, dizziness, and dangerous collapse!' },
      { term: 'Recovery Window (Post-Exercise)', meaning: 'Golden first 30–60 minutes after exhausting sports when thirsty muscles absorb Carbohydrates (to refill glycogen!) + Protein (to repair torn micro-fibres!) fastest!' },
    ],
    formulas: [
      { label: 'Athletic Fuel Split vs Typical Endurance Athlete Plate', expression: 'Endurance Athlete Plate:  ~60–65% Complex Carbs (Fuel!)  |  ~15–20% Lean Protein (Repair!)  |  ~20% Healthy Fats', notes: 'Wait: Even powerlifters still need plenty of Carbs to power intense gym sets—protein builds bricks, carbs run the crane!' },
      { label: 'Dehydration Performance Collapse Fact', expression: 'Losing Just 2% Body Mass in Sweat  ──▶  Drops Aerobic Speed & Sharp Focus by 10%–20% Instantly!', notes: 'Wait: Never wait until dry-mouth thirst screams—drink small cool sips BEFORE, DURING (every 15–20 mins), and AFTER!' },
    ],
    sections: [
      {
        heading: 'Fueling Timing: Before, During & Immediately After Competition',
        paragraphs: [
          'What and *when* athletes eat changes race outcomes decisively! Three to four hours **BEFORE kickoff/track meets**, eat a familiar calm **High-Complex-Carb, Moderate-Protein, Low-Fat/Low-Spice** plate (e.g., plain boiled yam/rice with light tomato egg/fish stew—NO heavy fried akara, gbegiri, greasy suya, or fizzy gassy sodas right before running, since fat & fibre linger 5+ hours sloshing painfully in stomachs!).',
          'For matches lasting over 60 intense minutes under tropical heat, sip diluted **Electrolyte Glucose Drinks** or clean water + orange wedge at halftime! Immediately **AFTER the final whistle (within 45 mins)**, jump cleanly onto recovery fuel: **Chocolate milk / Soymilk + Banana**, or **Rice & Beans + Grilled Fish**, restoring BOTH glycogen energy AND amino acids simultaneously before dinner!',
        ],
      },
      {
        heading: 'Tropical Hydration Science & Navigating Ergogenic Supplements',
        paragraphs: [
          'Under Nigeria’s blazing 34°C inter-house afternoon sun, a hard-working athlete sweats away **1 to 2 Litres per hour** carrying precious **Sodium & Potassium** salts! Check urine colour honestly every morning—**pale clear straw yellow** confirms top hydration, whereas **dark amber-tea urine** warns dehydration *before* heat cramps or fatal **Heat Stroke** (confusion, hot dry skin, >40°C collapse!) strike! Weigh athletes before and after gruelling practices: replenish roughly **1.25–1.5 L fluid per kg lost** over the next few hours.',
          'Finally, approach shiny pricey gym **"Energy/Mass Powders"** calmly with science: real whole beans, eggs, milk, cray-fish, bananas, and oats deliver 100% of needed protein/creatine safety at a fraction of commercial supplement prices—AND unregulated black-market powders occasionally carry hidden banned steroids triggering tragic athlete bans!',
        ],
      },
    ],
    typesList: [
      { name: 'Pre-Event Fuel (3–4 Hrs Prior)', description: 'Familiar high-carb, low-fat, gentle fibre foods digesting cleanly before whistle.', example: 'Boiled rice / oatmeal / ripe banana + soft boiled egg.' },
      { name: 'During-Sport Hydration', description: 'Cool plain water for <60 min matches; clean water + pinch salt/citrus electrolyte sips for >60 min hot tournaments.', example: '200 mL cool water sips every 15–20 mins during long practices.' },
      { name: 'Post-Game Recovery Combo', description: 'Carb + Protein pairing (3:1 or 4:1 ratio) within 45 mins + gradual fluid replacement.', example: 'Cold enriched milk/soymilk + banana + balanced Rice & Beans dinner!' },
    ],
    characteristics: [
      'Carbohydrates (glucose/glycogen) supply the ONLY instant high-speed fuel driving sprints without oxygen bottlenecks.',
      'Protein builds/repairs muscle fibres yet CANNOT safely carry entire energy workloads cleanly.',
      'Pale straw-yellow urine tracks good hydration reliably; dark small urine volume warns serious fluid deficit.',
      'Never experiment with strange unfamiliar spicy street foods or unproven supplement pills on big competition morning!',
    ],
    advantages: [
      'Proper carb loading prevents draining late-game "hitting the wall" collapse in 4th-quarter basketball/88th-min football.',
      'Structured pre-/post-game hydration slashes painful calf heat cramps and dangerous sunstroke emergencies cleanly.',
      'Whole-food Nigerian sports diets beat expensive mystery supplements financially AND protect clean drug-free eligibility.',
    ],
    disadvantages: [
      'Chugging massive plain water blindly ONLY without replacing sweat salt over 4-hr tropical marathons risks dangerous blood-sodium dilution (**Hyponatraemia**)!',
      'Eating high-fat fried meat pies or beans-and-oil 30 mins pre-race invites painful nausea and slow bloated legs.',
      'Relying strictly on high-sugar sodas minutes before tip-off triggers rebound reactive blood sugar dip ("sugar crash") 25 mins later!',
    ],
    table: {
      title: 'Sports Nutrition Timing & Hydration Action Matrix',
      headers: ['Window', 'Exact Nutritional Goal', 'Smart Nigerian Food / Fluid Choice', 'Avoid Strictly!'],
      rows: [
        ['2–3 Days Pre-Marathon', 'Maximize muscle glycogen stores', 'High-carb yam, rice, garri, sweet potato + moderate exercise taper', 'Sudden starvation dieting!'],
        ['3–4 Hrs Pre-Match', 'Steady energy, completely emptied stomach!', 'Boiled yam/rice, plain oats, banana, boiled egg, clean water', 'Greasy suya, deep-fried puff-puff, heavy spicy oil stews'],
        ['During (>60 Min Hot Play)', 'Replace sweat water + Na⁺/K⁺ electrolytes', 'Cool clean water sips + light oral/citrus glucose electrolyte drink', 'Fizzy carbonated cola or thick concentrated syrup'],
        ['Within 45 Mins Post-Play', 'Refill depleted glycogen + repair muscles', 'Cold soymilk/yogurt + banana, OR Moi-Moi/Rice & Fish + water', 'Waiting 4 hrs starving or bingeing sugary candy only'],
      ],
    },
    diagram: {
      title: 'Athlete’s 24-Hour Fuel & Hydration Timeline',
      ascii:
        '  [-3.5 Hrs] High-Carb/Low-Fat Meal  ──▶  [DURING] Sip Cool Water / Electrolytes\n' +
        '                                                    │\n' +
        '  [DINNER] Balanced Whole Meal  ◀──  [+30 Mins] Carb + Protein Recovery + Rehydrate!',
      description: 'Smart meal timing matches gut blood-flow shifts rather than fighting stomach cramps.',
    },
    workedExamples: [
      {
        problem: 'Before an afternoon 1500 m heat, Ngozi drinks 1 litre of cold sugary fizzy cola AND eats two oily meat-pies just 30 minutes before stepping onto the track! Predict THREE miserable physiological troubles she will suffer mid-race.',
        steps: [
          '1. **Stomach Bloating & Stitch**: Heavy pastry fat delays stomach emptying while carbonation bubbles expand uncomfortably during bouncing sprints!',
          '2. **Vascular Shunt Nausea**: Leg muscles steal blood flow straight out of her full gut, leaving churning cramps & vomiting risk!',
          '3. **Sugar Crash / Osmotic Tummy**: Hyper-concentrated sugary cola irritates gut fluid balance rapidly.',
        ],
        answer: 'Gas bloating, heavy-fat stomach cramps from blood shunting, and post-spike energy fatigue; switch to light carbs 3+ hrs earlier + plain water sips.',
      },
      {
        problem: 'During a sweltering 3-hour dry-season football camp, Kola weighed **62.0 kg** before training and **60.4 kg** immediately afterward! Calculate his net sweat fluid loss and minimum rehydration volume required over the next evening.',
        steps: [
          '1. Body mass sweat loss = 62.0 kg − 60.4 kg = **1.6 kg** (~1.6 Litres of pure sweat water!).',
          '2. Standard rehydration replaces **1.25 to 1.5×** acute sweat loss (accounting for ongoing urine output!) -> `1.6 × 1.5 = 2.4 Litres`!',
        ],
        answer: 'Lost 1.6 L sweat -> drink **~2.0 to 2.4 Litres** steadily with light salty meals/electrolytes over evening recovery.',
      },
    ],
    keyPoints: [
      'Carbohydrates (stored as Muscle/Liver Glycogen) serve as primary high-speed athletic fuel; Proteins rebuild damaged tissues.',
      'Time pre-event high-carb, low-fat meals **2.5–4 hours before competition** so stomachs clear smoothly before intense sprints.',
      'Losing just 2% body weight in sweat sharply degrades focus and endurance—monitor pale straw urine and drink before/during/after.',
      'For >60-min fierce tropical matches, replenish BOTH water AND electrolytes (Sodium/Potassium) rather than huge plain water alone.',
      'Maximize the 45-minute Post-Game Recovery Window with a Carb + Protein pairing and whole natural foods over pricey unregulated supplements.',
    ],
    topicSummary:
      'Strategic carbohydrate timing, lean post-exercise protein recovery, and heat-smart electrolyte hydration prevent cramps, exhaustion collapse, and premature fatigue in active athletes.',
    practiceQuestions: [
      { question: 'Why is Muscle Glycogen vital for footballers and 1500 m track athletes?', answer: 'Glycogen is rapid-access glucose fuel packed inside muscles powering both brisk aerobic runs and high-speed sprints without lagging behind fat metabolism.', explanation: 'Depletion causes sudden fatigue.' },
      { question: 'State the ideal timing and macronutrient profile of an athlete’s Pre-Competition Meal.', answer: 'Eaten 2.5 to 4 hours prior; rich in familiar Complex Carbohydrates, moderate Lean Protein, and strictly LOW in heavy fats, oils, and tough spices.', explanation: 'Digests completely cleanly.' },
      { question: 'How can any student athlete check daily morning hydration status effortlessly without lab equipment?', answer: 'Check morning Urine Colour—pale clear straw yellow indicates good hydration, while dark strong amber yellow signals dehydration requiring immediate extra fluids.', explanation: 'Simple urine colour gauge.' },
      { question: 'Why should marathon runners drinking continuously during a hot 3-hour race replace Electrolytes (Sodium) alongside water?', answer: 'Heavy sweating drains sodium salt fast; drinking vast pure plain water alone dilutes blood sodium dangerously (**Hyponatraemia**) and triggers severe muscle cramps.', explanation: 'Water + salt synergy.' },
      { question: 'Give one practical affordable Nigerian post-match Recovery Snack delivering both Carbs and Protein within 45 minutes.', answer: 'Cold enriched milk/soymilk blended with ripe banana, OR boiled egg/fish sandwich with fresh orange slices.', explanation: 'Rebuilds tissue & refills glycogen.' },
      { question: 'State two cautions athletes must observe regarding commercial flashy gym "protein/energy supplement powders".', answer: 'First, whole natural meals provide identical nutrients far more safely/cheaply; second, poorly regulated supplements occasionally hide undisclosed banned stimulants risking failed doping bans.', explanation: 'Strict liability on athletes.' },
    ],
  },
  {
    id: 'sss-phys-ed-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-phys-ed',
    term: 'First Term',
    order: 8,
    title: 'Posture, Body Composition & Health',
    summary: 'Somatotypes (Ectomorph, Mesomorph, Endomorph) & Sports Matching; Healthy Body Composition vs BMI Limitations (Subcutaneous vs Visceral Fat); Ergonomic Postural Habits & Sedentary Lifestyle Prevention.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Compare a towering slender basketball centre, a compact muscular gymnast, and a broad heavy rugby prop—none of them looks defective! Nature crafts human builds cleanly across three classic **Somatotypes (Ectomorph, Mesomorph, Endomorph)** while distinguishing healthy athletic muscle from dangerous hidden **Visceral Fat**! Understanding **Body Composition, Somatotypes & Postural Stewardship** helps every young person appreciate their unique build while keeping organs vital.',
    definitions: [
      { term: 'Body Composition', meaning: 'Relative percentages splitting human body weight cleanly into **Lean Body Mass** (muscle, bone, organs, water) versus **Essential + Storage Body Fat**!' },
      { term: 'Somatotypes (Sheldon’s Three Builds)', meaning: 'Natural inherited frame tendencies (scored 1–7): **Ectomorph** (tall lean narrow frame -> distance runners/high jump!), **Mesomorph** (broad muscular athletic V-frame -> sprinters/football/swimming!), and **Endomorph** (rounder softer pear/stocky mass -> heavy shot-put/judo anchors!).' },
      { term: 'Visceral vs Subcutaneous Fat', meaning: 'Subcutaneous fat sits gently just beneath skin; **Visceral Fat** packs deeply around liver & heart arteries inside abdominal bellies—driving dangerous hypertension, Type-2 Diabetes, and heart disease!' },
      { term: 'BMI vs Waist-to-Height / Skinfold Checks', meaning: 'Body Mass Index (`kg ÷ m²`) screens broad weight quickly yet CANNOT distinguish heavy athlete muscle from fat—hence sports scientists pair BMI with Waist Circumference & **Skinfold Calipers**!' },
      { term: 'Essential Fat Ceiling', meaning: 'Minimum protective internal fat cushioning nerves, kidneys, and healthy menstrual hormones (~3–5% men, ~10–12% women)—starving fat below essential floors harms health seriously!' },
    ],
    formulas: [
      { label: 'Body Mass Index (BMI) Screening Equation', expression: 'BMI  =  Weight (kg)  ÷  [ Height (m) × Height (m) ]   (Healthy Adult Screening Range ≈ 18.5 to 24.9 kg/m²)', notes: 'Always cross-check athletic heavyweights with Waist Circumference (< Half Height!) so muscle isn’t mislabelled obese!' },
      { label: 'Simple Waist-to-Height Visceral Health Guard', expression: 'Keep Your Natural Waist Circumference  <  HALF Your Standing Height!   (e.g., 170 cm Tall -> Keep Waist < 85 cm!)', notes: 'Even thin-limbed people hiding pot-bellies carry hidden visceral risk caught fast by this clean tape check!' },
    ],
    sections: [
      {
        heading: 'Celebrating Somatotypes & Measuring True Body Composition',
        paragraphs: [
          'Every healthy body blends parts of **Ectomorph**, **Mesomorph**, and **Endomorph** rather than fitting just one rigid box! Notice how elite Olympic sports sort builds naturally: tall narrow low-weight **Ectomorphs** soar effortlessly over **High Jump bars** and glide efficiently across **Marathons**; broad-shouldered **Mesomorphs** explode fast across **100 m sprints, boxing, swimming, and gymnastics**; while heavy stocky **Endomorph-Mesomorph hybrids** command massive unbudgeable momentum in **Shot-Put, Sumo/Heavyweight Wrestling, and Rugby Scrums**!',
          'Even better, distinguish **Total Weight** sharply from **Healthy Body Composition**! Two 80 kg men at 1.75 m share an identical BMI of **26.1**—yet Man #1 packs **11% lean muscle-champion fat**, while Man #2 carries **32% soft visceral belly fat** around weak muscles! That’s why coaches squeeze **Skinfold Calipers** (triceps, scapula, suprailiac, thigh), measure **Waist Circumference**, or read **Bioelectrical Impedance** rather than worshiping bare bathroom scales blindly!',
        ],
      },
      {
        heading: 'Defeating Sedentary Disease & Honouring Healthy Body Image',
        paragraphs: [
          'Modern urban youth spend scary hours slumped motionless over screens and desks—driving surging childhood obesity AND painful hunched **Text-Neck Postures**! Fight back simply without starvation fads: break every 45 mins of sitting with brisk 3-minute standing stretches, swap sugary sodas for plain water/fresh fruit, walk briskly daily, and keep core back/ab muscles toned to uphold clean vertical posture!',
          'Equally crucial is rejecting dangerous **Crash Starvation Diets or Anorexia/Bulimia Eating Traps** chasing fake magazine filters: crushing body fat below **Essential Fat** shuts down female menstrual periods, weakens brittle **Osteoporotic bones** (**Female Athlete Triad**!), and starves heart muscle cleanly. Aim for strong capable performance, cheerful posture, and balanced whole foods!',
        ],
      },
    ],
    typesList: [
      { name: 'Sheldon Somatotype Profiles', description: 'Ectomorph (linear slender), Mesomorph (muscular sturdy wedge), Endomorph (rounded heavy stocky frame).', example: 'Matching slender Ectomorphs into distance running / high jump / volleyball reach!' },
      { name: 'Composition Assessment Tools', description: 'Skinfold Calipers, Waist Circumference (< ½ Height), Hydrostatic underwater weighing, Bioelectrical Impedance.', example: 'Skinfold tracking healthy fat loss alongside rising lean muscle!' },
      { name: 'Posture & Healthy Weight Balance', description: 'Energy-In (Food) == Energy-Out (BMR + Activity) + Core abdominal/erector-spinae postural strength.', example: 'Daily brisk walking + plank core work + whole-food Nigerian plates.' },
    ],
    characteristics: [
      'True Somatotype reflects bone frame genetics, yet disciplined exercise & diet shift muscularity and fat markedly.',
      'Healthy active women naturally carry higher Essential Fat (~10–12%) than men (~3–5%) to protect hormones and childbirth.',
      'Abdominal **Visceral Fat** poses dramatically higher cardiovascular risk than smooth lower-hip fat.',
      'Regular balanced core posture exercises keep elderly lungs expanding freely and prevent chronic back discs.',
    ],
    advantages: [
      'Somatotype awareness guides youths straight toward sports matching natural frames so confidence blooms early!',
      'Measuring Skinfolds & Waist ratios tracks real muscle gain during weight training even when scales hold steady.',
      'Balanced nutrition + steady activity eliminate reckless crash-diet fatigue and disordered eating.',
    ],
    disadvantages: [
      'Obsessing exclusively over raw scale numbers causes discouraging quits when beginner athletes gain healthy dense muscle!',
      'Media body-shaming pushes vulnerable teenagers into hazardous detox laxatives, diet pills, or starvation.',
      'Extreme sedentary screen lifestyles foster stiff hips, slumped posture, and early insulin resistance.',
    ],
    table: {
      title: 'Three Classic Somatotypes & Body Composition Diagnostics',
      headers: ['Profile / Tool', 'Key Structural / Measurement Feature', 'Optimal Sports Fit / Key Caution'],
      rows: [
        ['Ectomorph', 'Long lean limbs, narrow shoulders/hips, fast metabolism', 'Marathon, High Jump, Basketball Wing, Badminton'],
        ['Mesomorph', 'Broad shoulders, narrow waist, natural muscle mass gain', '100 m Sprint, Football, Swimming, Gymnastics, Boxing'],
        ['Endomorph', 'Wider hips/waist, rounded heavier build, slower burn', 'Shot-Put, Heavyweight Wrestling, Rugby Front Prop!'],
        ['BMI (Weight ÷ Ht²)', 'Fast population check; healthy 18.5–24.9', 'Misclassifies dense muscular athletes unless waist checked!'],
        ['Waist-to-Height / Skinfold', 'Pinpoint subcutaneous & risky visceral belly fat cleanly', 'Keep natural waist strictly BELOW Half Height!'],
      ],
    },
    diagram: {
      title: 'Three-Way Body Mass Split (Lean vs Essential vs Storage)',
      ascii:
        '   ┌───────────────────────────────────────────────────────────┐\n' +
        '   │  LEAN BODY MASS (75–85%: Muscle + Bone + Organs + Water!) │\n' +
        '   ├─────────────────────────────────────┬─────────────────────┤\n' +
        '   │  ESSENTIAL FAT (3–5% M / 10–12% F)  │ SAFE STORAGE FAT    │\n' +
        '   │   (NEVER Drop Below This Survival!) │ (Energy Reserve)    │\n' +
        '   └─────────────────────────────────────┴─────────────────────┘',
      description: 'Health focuses on shedding *excess storage fat* gently while protecting vital Lean Mass & Essential Fat!',
    },
    workedExamples: [
      {
        problem: 'Compute the BMI of a sturdy Mesomorph 1.80 m tall rugby forward weighing **81.0 kg** (`BMI = Weight ÷ Height²`), AND explain why his coach ALSO measures his **84 cm Waist** before calling him unhealthy!',
        steps: [
          '1. Compute BMI = 81.0 ÷ (1.80 × 1.80) = 81.0 ÷ 3.24 = **25.0 kg/m²** (right on the "Overweight" border!).',
          '2. Apply Waist-to-Height Check: Half of 180 cm height = **90 cm**! Since his 84 cm waist sits well **below 90 cm**, his extra mass clearly comes from heavy **Lean Skeletal Muscle**, NOT harmful visceral belly fat!',
        ],
        answer: 'BMI = 25.0 kg/m², yet an 84 cm waist (<90 cm ceiling!) confirms healthy dense muscular build rather than obesity.',
      },
      {
        problem: 'Explain the danger of the **"Female Athlete Triad"** when obsessive distance runners slash calories drastically below daily burn to chase extreme thinness.',
        steps: [
          '1. Severe chronic calorie & fat deficit drains estrogen hormone production (**Amenorrhoea** — missing menstrual periods!).',
          '2. Falling estrogen + poor calcium strips minerals rapidly out of bones—creating fragile premature **Osteoporosis & Stress Fractures** during simple runs!',
        ],
        answer: 'Under-fueling triggers Low Energy Availability -> Amenorrhoea (lost periods) -> Premature Bone Osteoporosis/Fractures.',
      },
    ],
    keyPoints: [
      'Body Composition divides mass cleanly into Lean Tissue (muscle, bone, organs, water), vital Essential Fat, and modifiable Storage Fat.',
      'Humans inherit blends across 3 classic Somatotypes: Ectomorph (slender linear), Mesomorph (muscular sturdy), and Endomorph (broad stocky)—each thriving in specific sports!',
      'Keep Abdominal Visceral Fat low (Waist < Half Standing Height!) to guard fiercely against hypertension, diabetes, and stroke.',
      'Use Skinfold Calipers and Waist measurements alongside BMI so muscular athletes are never misjudged unfairly.',
      'Reject extreme crash starvation diets preserving Essential Fat and bone density alongside active daily posture habits.',
    ],
    topicSummary:
      'Understanding Somatotypes, healthy Lean-vs-Fat composition metrics, and balanced energy/posture habits guides students toward sports matching their frames and sustainable lifelong health.',
    practiceQuestions: [
      { question: 'Differentiate between Lean Body Mass and Essential Body Fat.', answer: 'Lean Body Mass comprises muscle, bone, organs, and water; Essential Body Fat is the non-negotiable ~3–5% (male) / ~10–12% (female) fat protecting nerves, organs, and healthy hormones.', explanation: 'Never starve essential fat.' },
      { question: 'Identify the three Sheldon Somatotypes and pair each with one ideal Olympic or team sport.', answer: 'Ectomorph (slender tall -> Marathon/High Jump), Mesomorph (muscular broad-shoulder -> Sprinting/Swimming/Football), Endomorph (heavier rounded -> Shot-Put/Heavyweight Wrestling).', explanation: 'Frame matches biomechanics.' },
      { question: 'Why is Visceral Fat packed deep inside the abdomen considered far riskier medically than thin hip fat?', answer: 'Metabolically active visceral fat wraps organs releasing inflammatory signals driving insulin resistance, Type-2 Diabetes, hypertension, and heart attack risk.', explanation: 'Watch waist circumference.' },
      { question: 'State the quick Waist-to-Height rule indicating safe abdominal fat levels for teenagers and adults.', answer: 'Keep natural Waist Circumference strictly LESS than HALF of your standing Height.', explanation: 'Simple zero-cost health check.' },
      { question: 'Calculate BMI for an athlete weighing 68 kg at 1.70 m height and interpret it.', answer: '68 ÷ (1.70 × 1.70) = 68 ÷ 2.89 ≈ 23.5 kg/m² (comfortably inside healthy 18.5–24.9 range).', explanation: 'Metric BMI math.' },
      { question: 'Describe the three linked health breakdowns inside the "Female Athlete Triad".', answer: 'Low Energy Availability (extreme dieting/over-training) -> Menstrual Disruption (Amenorrhoea) -> Low Bone Mineral Density / Osteoporosis Stress Fractures.', explanation: 'Fuel heavily enough to train safely!' },
    ],
  },
];
